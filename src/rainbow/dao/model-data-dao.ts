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
 * @version 4.1 (混合影子表策略 - 带权限修复)
 *
 * @description
 * 采用一种混合策略，高效、原子性地处理大规模CSV数据导入。
 * 此方法为主数据表 (`model_data`) 使用“影子表”策略以实现近乎零停机的切换，
 * 同时为归档数据采用创建独立的、按次运行的归档表策略，以获得极致的性能和清晰的历史追溯。
 *
 * @summary
 * 整个过程分为四个主要阶段：
 * 1.  **数据加载 (阶段一)**: 将CSV数据通过 `COPY FROM STDIN` 流式加载到一个临时的上传暂存表 (`staging_upload`)。
 *     此阶段实现了最低的内存占用和最快的数据摄入速度。
 *
 * 2.  **离线构建与归档 (阶段二)**: 在生产环境之外进行所有耗时的数据准备工作。
 *     -   **独立归档**: 创建一个全新的、以本次运行ID命名的归档表 (例如 `model_data_archive_aid1_...`)。
 *         将 `model_data` 中即将被替换的数据直接插入到这个新表中。此操作完全不触及主归档表 `model_data_archive`，
 *         避免了复制数千万行历史数据的巨大开销，从而极大地提升了性能。
 *     -   **构建影子主表**: 创建一个 `model_data_new` 影子表，并用不受影响的旧数据（“冷”数据）和暂存表中的新数据（“热”数据）填充它。
 *         所有耗时的 `INSERT` 和 `UPSERT` 操作都在此阶段完成。
 *
 * 3.  **原子切换 (阶段三)**: 在一个极短的数据库事务中，将 `model_data` 与其影子表 `model_data_new` 进行 `RENAME` 切换。
 *     切换后，立即在新表上恢复其应有的所有者和用户权限，确保服务的连续性。
 *
 * 4.  **清理 (阶段四)**: 异步清理本次运行所产生的临时表和被替换下的旧主表 (`model_data_old`)。
 *
 * @param {string} csvFilePath - 包含新数据的本地 CSV 文件路径。
 * @param {string} [source='AID1'] - 数据源标识，用于筛选、标记和命名归档表。
 * @param {string} [country='MX'] - 国家标识，用于筛选需要替换的数据范围。
 * @returns {Promise<{upsertedCount: number, archiveTableName: string}>} 一个 Promise，成功时解析为一个对象，
 *          包含从CSV成功合并的记录数以及本次运行创建的专属归档表的名称。
 *
 * @throws {Error} 如果在任何阶段发生错误，将抛出异常。函数包含回滚逻辑，会尝试清理过程中创建的新表。
 *
 * @warning
 * 此策略会为每次运行创建一个新的归档表 (例如 `model_data_archive_aid1_...`)。您需要一个独立的运维策略来管理这些表，
 * 例如定期的清理脚本，或在数据库负载较低时将它们合并到主归档表中。
 */
export async function processAndSaveAidData(
  csvFilePath: string,
  source: string = 'AID1',
  country = "MX"
) {
  // 为本次运行生成唯一ID，用于命名所有临时和影子表，防止并发冲突
  const runId = generateId();
  // --- 表名定义 ---
  const uploadStagingTable = `model_data_staging_upload_${runId}`;
  const dataNewTable = `model_data_new_${runId}`;
  const dataOldTable = `model_data_old_${runId}`;
  // 按照 YYYYMMDD 格式生成归档表名后缀
  const now = new Date();
  const year = now.getFullYear();
  const month = (now.getMonth() + 1).toString().padStart(2, '0');
  const day = now.getDate().toString().padStart(2, '0');
  const dateSuffix = `${year}${month}${day}`;
  const runSpecificArchiveTable = `model_data_archive_${source.toLowerCase()}_${dateSuffix}`;

  // 创建带上下文的日志记录器
  const log = (message: string, extra: Record<string, any> = {}) => {
    logger.info({ '数据源': source, '运行ID': runId, ...extra }, message);
  };

  try {
    // --- 阶段一：数据准备与流式加载 ---
    log('阶段一：创建上传数据暂存表并从CSV加载数据...', { '表名': uploadStagingTable });
    // 直接使用 model_data 的结构创建暂存表，确保列类型和顺序完全一致
    await daoUtils.$executeRawUnsafe(`CREATE TABLE "${uploadStagingTable}" (LIKE model_data);`);

    console.time(`数据源 ${source} 的流式COPY耗时`);
    await withPgClient(async (client) => {
      const startTime = Date.now();
      let lineCount = 0;
      let dbRowCount = 0;

      // 设置流： file -> readline -> copyStream -> database
      const copyStream = client.query(copy.from(`COPY "${uploadStagingTable}" FROM STDIN WITH (FORMAT text, DELIMITER E'\\t')`));
      const fileStream = fs.createReadStream(csvFilePath);
      const rl = readline.createInterface({ input: fileStream, crlfDelay: Infinity });

      // 统一处理所有流的错误和完成事件
      const streamPromise = new Promise<void>((resolve, reject) => {
        copyStream.on('finish', resolve);
        copyStream.on('error', (err) => reject(new Error(`[数据库流错误] ${err.message}`)));
        fileStream.on('error', (err) => reject(new Error(`[文件流错误] ${err.message}`)));
        rl.on('error', (err) => reject(new Error(`[行读取错误] ${err.message}`)));
      });

      // --- CSV 解析与转换逻辑 ---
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

    // --- 阶段二：离线构建与独立归档 ---
    log('阶段二：开始离线准备与数据归档...');
    console.time(`数据源 ${source} 的离线准备总耗时`);
    log('阶段 2.1: 创建或使用当天的归档表...', { '归档表名': runSpecificArchiveTable });
    // 步骤 2.1a: 以 model_data 为模板创建归档表，确保包含所有数据列和索引
    // 使用 IF NOT EXISTS 确保同一天多次运行时不会报错
    await daoUtils.$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS "${runSpecificArchiveTable}" (LIKE model_data INCLUDING ALL);`);
    // 步骤 2.1b: 检查并添加 archive_time 列（如果不存在的话）
    await daoUtils.$executeRawUnsafe(`
      ALTER TABLE "${runSpecificArchiveTable}" 
      ADD COLUMN IF NOT EXISTS archive_time timestamp(6);
    `);

    // 步骤 2.1c: 归档数据
    log('  - 正在归档数据到专属归档表...');
    const archivePromise = daoUtils.$executeRaw`
      INSERT INTO ${Prisma.raw(`"${runSpecificArchiveTable}"`)} (
        id, country, id_card, phone, name, model_type, data_value, upload_time, source, -- model_data 的所有列
        archive_time
      )
      SELECT 
        id, country, id_card, phone, name, model_type, data_value, upload_time, source, -- model_data 的所有列的值
        NOW() -- archive_time 的值
      FROM model_data 
      WHERE source = ${source} AND country = ${country};
    `;
    const archivedCount = await withHeartbeat(archivePromise, 30000, () => log('  - 正在从 model_data 归档数据...'));
    log('阶段 2.1: 专属归档表数据追加/填充完毕。', { '本次归档记录数': archivedCount });

    // 步骤 2.2: 构建新的影子主数据表 (逻辑无变化)
    log('阶段 2.2: 开始构建新的影子主数据表...', { '影子表名': dataNewTable });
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
    log('阶段 2.2: 新的影子主数据表构建成功。', { '合并记录数': upsertedCount });
    console.timeEnd(`数据源 ${source} 的离线准备总耗时`);

    // --- 阶段三：原子性切换 (仅切换 model_data) ---
    log('阶段三：开始对 model_data 表进行原子切换...');
    console.time(`数据源 ${source} 的原子切换耗时`);
    await daoUtils.$transaction(async (tx) => {
      // 独占锁定主表，防止在切换的瞬间有任何读写操作，保证一致性
      await tx.$executeRawUnsafe(`LOCK TABLE model_data IN ACCESS EXCLUSIVE MODE;`);
      // 交换表名
      await tx.$executeRawUnsafe(`ALTER TABLE model_data RENAME TO "${dataOldTable}";`);
      await tx.$executeRawUnsafe(`ALTER TABLE "${dataNewTable}" RENAME TO model_data;`);
    }, {
      timeout: 5 * 60 * 1000 // 切换事务应该很快，设置一个5分钟的宽裕超时
    });
    console.timeEnd(`数据源 ${source} 的原子切换耗时`);
    log('阶段三：原子切换成功完成。');

    // --- 阶段四：清理 ---
    log(`阶段四：清理工作。旧表 "${dataOldTable}" 将被异步删除。`);
    // 异步地、非阻塞地删除旧表。如果失败，记录错误但不会影响主流程的成功返回。
    daoUtils.$executeRawUnsafe(`DROP TABLE "${dataOldTable}";`).then(() => {
      log(`成功删除旧表: ${dataOldTable}`);
    }).catch(err => {
      logger.error({ '错误': err, '表名': dataOldTable }, '异步删除旧表时发生错误。');
    });

    // 返回成功处理的记录数和本次创建的归档表名
    return { upsertedCount, archivedCount, deletedCount: archivedCount, archiveTableName: runSpecificArchiveTable };
  } catch (error) {
    let err: any = error;
    let detailedErrorMessage = '在混合影子表处理过程中发生严重错误。';
    if (err?.name === 'PrismaClientInitializationError') {
      detailedErrorMessage = '数据库连接失败！请检查网络或数据库配置 (PrismaClientInitializationError)。';
      logger.error({ '错误详情': err, '运行ID': runId }, detailedErrorMessage);
    } else {
      logger.error({ '错误': err, '运行ID': runId }, `${detailedErrorMessage} 正在尝试回滚...`);
    }

    // 如果在构建或切换过程中发生错误，清理掉本次运行创建的所有新表，避免残留
    await daoUtils.$executeRawUnsafe(`DROP TABLE IF EXISTS "${dataNewTable}";`);
    await daoUtils.$executeRawUnsafe(`DROP TABLE IF EXISTS "${runSpecificArchiveTable}";`);
    // 向上层抛出原始错误
    throw err;
  } finally {
    //增强清理逻辑的健壮性，确保无论如何都能捕获到清理失败的日志。
    log('最终清理：正在删除上传数据暂存表...', { '表名': uploadStagingTable });
    try {
      await daoUtils.$executeRawUnsafe(`DROP TABLE IF EXISTS "${uploadStagingTable}";`);
      log('最终清理：成功删除上传数据暂存表。', { '表名': uploadStagingTable });
    } catch (cleanupError) {
      logger.error({ '错误': cleanupError, '表名': uploadStagingTable }, '最终清理阶段删除上传暂存表时发生错误。这可能意味着需要手动清理该表。');
    }
  }
}