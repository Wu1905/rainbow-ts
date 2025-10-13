import { Prisma } from '@/generated/prisma';
import { daoUtils, withPgClient } from '@/base/utils/postgre-utils';
import { generateId } from '@/base/utils/snowid-utils';
import { logger } from '@/base/utils/logger-utils';
import fs from 'fs';
import readline from 'readline';
import copy from 'pg-copy-streams';
import { withHeartbeat } from '@/base/utils/time-utils';

/**
 * @function processAndSaveAidData
 * @version 5.0 (终极优化版 - 切换后离线处理策略)
 *
 * @description
 * 采用“切换后离线处理”（Post-Rename-Offline-Processing）策略，以极致的性能和近乎零的停机时间，
 * 原子性地替换大规模CSV数据。此方法将旧的主数据表直接下线，然后在后台异步将其转换为归档表。
 *
 * @summary
 * 整个过程分为四个主要阶段：
 * 1.  **数据加载 (阶段一)**: 将CSV数据通过 `COPY FROM STDIN` 流式加载到一个临时的上传暂存表 (`staging_upload`)。
 *     此阶段实现了最低的内存占用和最快的数据摄入速度。
 *
 * 2.  **离线构建 (阶段二)**: 在生产环境之外构建新的主数据表。
 *     -   创建一个 `model_data_new` 影子表。
 *     -   将 `model_data` 中不受影响的旧数据（“冷”数据）和暂存表中的新数据（“热”数据）填充到影子表中。
 *     -   在切换前，预先计算出将要被归档的记录数。
 *
 * 3.  **原子切换 (阶段三)**: 在一个极短的数据库事务中，完成新旧表的重命名。
 *     -   `model_data` 被重命名为 `model_data_old`，不再被线上服务访问。
 *     -   `model_data_new` 被重命名为 `model_data`，正式上线提供服务。
 *     -   此过程几乎是瞬时的。函数在此阶段成功后会立即返回。
 *
 * 4.  **异步归档与清理 (阶段四)**:
 *     -   主流程会**异步地**、**非阻塞地**在后台处理 `model_data_old` 表。
 *     -   **清理**: 从 `model_data_old` 中删除所有不需要归档的数据。
 *     -   **改造**: 为 `model_data_old` 添加 `archive_time` 列并填充时间。
 *     -   **归档**: 将处理完成的 `model_data_old` 重命名为最终的归档表。
 *
 * @param {string} csvFilePath - 包含新数据的本地 CSV 文件路径。
 * @param {string} [source='AID1'] - 数据源标识。
 * @param {string} [country='MX'] - 国家标识。
 * @returns {Promise<{upsertedCount: number, archivedCount: number, deletedCount: number, archiveTableName: string}>} 一个Promise，
 *          成功时解析为一个包含处理结果的对象。
 *
 * @throws {Error} 如果在同步阶段发生错误，将抛出异常并尝试回滚。
 */
export async function processAndSaveAidData(
  csvFilePath: string,
  source: string = 'AID1',
  country = "MX"
) {
  const runId = generateId();
  const uploadStagingTable = `model_data_staging_upload_${runId}`;
  const dataNewTable = `model_data_new_${runId}`;
  const dataOldTable = `model_data_old_${runId}`;
  const now = new Date();
  const year = now.getFullYear();
  const month = (now.getMonth() + 1).toString().padStart(2, '0');
  const day = now.getDate().toString().padStart(2, '0');
  const dateSuffix = `${year}${month}${day}`;
  const runSpecificArchiveTable = `model_data_archive_${source.toLowerCase()}_${dateSuffix}`;

  const log = (message: string, extra: Record<string, any> = {}) => {
    logger.info({ '数据源': source, '运行ID': runId, ...extra }, message);
  };

  try {
    // --- 阶段一：数据准备与流式加载 ---
    log('阶段一：创建上传数据暂存表并从CSV加载数据...', { '表名': uploadStagingTable });
    await daoUtils.$executeRawUnsafe(`CREATE TABLE "${uploadStagingTable}" (LIKE model_data);`);

    console.time(`数据源 ${source} 的流式COPY耗时`);
    await withPgClient(async (client) => {
      const startTime = Date.now();
      let lineCount = 0;
      let dbRowCount = 0;
      const copyStream = client.query(copy.from(`COPY "${uploadStagingTable}" FROM STDIN WITH (FORMAT text, DELIMITER E'\\t')`));
      const fileStream = fs.createReadStream(csvFilePath);
      const rl = readline.createInterface({ input: fileStream, crlfDelay: Infinity });
      const streamPromise = new Promise<void>((resolve, reject) => {
        copyStream.on('finish', resolve);
        copyStream.on('error', (err) => reject(new Error(`[数据库流错误] ${err.message}`)));
        fileStream.on('error', (err) => reject(new Error(`[文件流错误] ${err.message}`)));
        rl.on('error', (err) => reject(new Error(`[行读取错误] ${err.message}`)));
      });

      let isFirstLine = true;
      const columnIndexMap: { [key: string]: number } = {};
      let dataColumns: { headerName: string, index: number }[] = [];

      for await (const line of rl) {
        if (isFirstLine) {
          isFirstLine = false;
          const headers = line.split(',').map(h => h.trim());
          const lowerCaseHeaders = headers.map(h => h.toLowerCase());
          const idCardIndex = lowerCaseHeaders.indexOf('id_card');
          if (idCardIndex === -1) throw new Error("CSV文件缺少必需的表头: 'id_card'");
          columnIndexMap['id_card'] = idCardIndex;
          const phoneIndex = lowerCaseHeaders.indexOf('phone');
          if (phoneIndex !== -1) columnIndexMap['phone'] = phoneIndex;
          const nameIndex = lowerCaseHeaders.indexOf('name');
          if (nameIndex !== -1) columnIndexMap['name'] = nameIndex;
          const reservedHeaders = ['id_card', 'phone', 'name'];
          dataColumns = headers
            .map((header, index) => ({ headerName: header, index }))
            .filter(col => col.headerName !== '' && !reservedHeaders.includes(col.headerName.toLowerCase()));
          if (dataColumns.length === 0) throw new Error("CSV文件中未找到任何数据列 (除id_card, phone, name之外)。");
          continue;
        }

        if (!line.trim()) continue;
        lineCount++;
        const values = line.split(',').map(v => v.trim());
        const idCardValue = values[columnIndexMap.id_card];
        if (!idCardValue) continue;
        const phoneValue = columnIndexMap.phone !== undefined ? values[columnIndexMap.phone] : '';
        const nameValue = columnIndexMap.name !== undefined ? values[columnIndexMap.name] : '';
        const now = new Date().toISOString();
        let rowsBatch = '';

        for (const dataColumn of dataColumns) {
          const modelType = dataColumn.headerName;
          const dataValue = values[dataColumn.index];
          if (!dataValue) continue;
          const rowId = generateId().toString();
          rowsBatch += [rowId, country, idCardValue, phoneValue, nameValue, modelType, dataValue, now, source].join('\t') + '\n';
          dbRowCount++;
        }

        if (rowsBatch.length > 0 && !copyStream.write(rowsBatch)) {
          await new Promise(resolve => copyStream.once('drain', resolve));
        }
      }
      copyStream.end();
      await streamPromise;

      const elapsedTime = (Date.now() - startTime) / 1000;
      log('阶段一：CSV 数据已成功加载至上传暂存表。', { 'CSV行数': lineCount, '数据库行数': dbRowCount, '耗时(秒)': elapsedTime.toFixed(2) });
    });
    console.timeEnd(`数据源 ${source} 的流式COPY耗时`);

    // --- 阶段二：离线构建影子表 ---
    log('阶段二：开始构建新的影子主数据表...', { '影子表名': dataNewTable });
    console.time(`数据源 ${source} 的离线准备总耗时`);

    await daoUtils.$executeRawUnsafe(`CREATE TABLE "${dataNewTable}" (LIKE model_data INCLUDING ALL);`);

    log('  - 正在复制不受影响的数据...');
    await withHeartbeat(daoUtils.$executeRaw`
      INSERT INTO ${Prisma.raw(`"${dataNewTable}"`)} SELECT * FROM model_data WHERE source != ${source} OR country != ${country};
    `, 30000, () => log('  - 仍在复制不受影响的数据...'));

    log('  - 正在从上传暂存表中合并新数据...');
    const upsertPromise = daoUtils.$executeRawUnsafe(`
      INSERT INTO "${dataNewTable}" (id, country, id_card, phone, name, model_type, data_value, upload_time, source)
      SELECT id, country, id_card, phone, name, model_type, data_value, upload_time, source
      FROM "${uploadStagingTable}"
      ON CONFLICT (country, id_card, model_type) DO UPDATE SET
        data_value = EXCLUDED.data_value,
        upload_time = EXCLUDED.upload_time,
        phone = EXCLUDED.phone,
        name = EXCLUDED.name,
        source = EXCLUDED.source;
    `);
    const upsertedCount = await withHeartbeat(upsertPromise, 30000, () => log('  - 仍在合并新数据...'));

    // 在切换前精确计算将被归档的记录数
    log('  - 正在计算将被归档的记录数...');
    const result: any[] = await daoUtils.$queryRaw`SELECT count(*)::int FROM model_data WHERE source = ${source} AND country = ${country};`;
    const archivedCount = result[0].count;
    const deletedCount = archivedCount; // 被归档的记录就是被替换掉的记录

    log('阶段二：新的影子主数据表构建成功。', { '合并记录数': upsertedCount, '待归档数': archivedCount });
    console.timeEnd(`数据源 ${source} 的离线准备总耗时`);

    // --- 阶段三：原子性切换 ---
    log('阶段三：开始对 model_data 表进行原子切换...');
    console.time(`数据源 ${source} 的原子切换耗时`);
    await daoUtils.$transaction(async (tx) => {
      await tx.$executeRawUnsafe(`LOCK TABLE model_data IN ACCESS EXCLUSIVE MODE;`);
      await tx.$executeRawUnsafe(`ALTER TABLE model_data RENAME TO "${dataOldTable}";`);
      await tx.$executeRawUnsafe(`ALTER TABLE "${dataNewTable}" RENAME TO model_data;`);
    }, {
      timeout: 5 * 60 * 1000
    });
    console.timeEnd(`数据源 ${source} 的原子切换耗时`);
    log('阶段三：原子切换成功完成，服务已切换至新数据。');

    // --- 阶段四：异步归档与清理 ---
    // 将归档操作改为异步后台处理，主流程立即返回
    log(`阶段四：启动异步后台任务处理旧表...`, { '旧表': dataOldTable, '目标归档表': runSpecificArchiveTable });
    (async () => {
      try {
        log(`[后台任务] 开始处理旧表: ${dataOldTable}`);

        // 步骤 4.1: 从旧表中删除不需要归档的数据
        log(`[后台任务] 从 ${dataOldTable} 中删除非归档数据...`);
        const deleteUseless = await daoUtils.$executeRawUnsafe(`DELETE FROM "${dataOldTable}" WHERE source != '${source}' OR country != '${country}';`);
        log(`[后台任务] 已从 ${dataOldTable} 中删除 ${deleteUseless} 行非归档数据。`);

        // 步骤 4.2: 确保归档表存在并修复结构
        log(`[后台任务] 准备最终归档表: ${runSpecificArchiveTable}`);
        await daoUtils.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "${runSpecificArchiveTable}" (LIKE model_data_archive INCLUDING ALL);`);

        // 步骤 4.3: 将旧表处理过的数据插入最终归档表
        log(`[后台任务] 将 ${dataOldTable} 中的数据插入归档表 ${runSpecificArchiveTable}...`);
        await daoUtils.$executeRawUnsafe(`
          INSERT INTO "${runSpecificArchiveTable}" (id, country, id_card, phone, name, model_type, data_value, upload_time, source, archive_time)
          SELECT id, country, id_card, phone, name, model_type, data_value, upload_time, source, NOW()
          FROM "${dataOldTable}";
        `);

        // 步骤 4.4: 删除临时的旧表
        log(`[后台任务] 删除临时旧表: ${dataOldTable}`);
        await daoUtils.$executeRawUnsafe(`DROP TABLE "${dataOldTable}";`);

        log(`[后台任务] 异步归档成功完成。最终归档表: ${runSpecificArchiveTable}`);
      } catch (err) {
        logger.error({ '错误': err, '表名': dataOldTable }, '[后台任务] 异步归档旧表时发生严重错误，需要手动介入检查和清理。');
      }
    })();

    return { upsertedCount, archivedCount, deletedCount, archiveTableName: runSpecificArchiveTable };

  } catch (error) {
    let err: any = error;
    logger.error({ '错误': err, '运行ID': runId }, `处理过程中发生严重错误。正在尝试回滚...`);
    // 尝试清理本次运行创建的新表
    await daoUtils.$executeRawUnsafe(`DROP TABLE IF EXISTS "${dataNewTable}";`);
    throw err;
  } finally {
    log('最终清理：正在删除上传数据暂存表...', { '表名': uploadStagingTable });
    try {
      await daoUtils.$executeRawUnsafe(`DROP TABLE IF EXISTS "${uploadStagingTable}";`);
      log('最终清理：成功删除上传数据暂存表。', { '表名': uploadStagingTable });
    } catch (cleanupError) {
      logger.error({ '错误': cleanupError, '表名': uploadStagingTable }, '最终清理阶段删除上传暂存表时发生错误。');
    }
  }
}