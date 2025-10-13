import { Prisma } from '@/generated/prisma';
import { daoUtils, withPgClient } from '@/base/utils/postgre-utils';
import { generateId } from '@/base/utils/snowid-utils';
import { logger } from '@/base/utils/logger-utils';
import fs from 'fs';
import readline from 'readline';
import copy from 'pg-copy-streams';
import { withHeartbeat } from '@/base/utils/time-utils';
import { CompletionCallback } from '@/types/rainbow/dao';

/**
 * @function processAndSaveAidData
 * @version 6.0 (最终版 - 切换后离线处理 + 回调报告)
 *
 * @description
 * 采用“切换后离线处理”策略，以极致的性能和近乎零的停机时间，原子性地替换大规模CSV数据。
 * 此方法的核心是先构建一个全新的“影子表”，通过一次快速的表重命名操作上线，然后将旧表在后台异步地转换为归档数据。
 * 最终的处理结果（包含详细统计数据）通过一个回调函数异步发送。
 *
 * @param {string} csvFilePath - 包含新数据的本地 CSV 文件路径。
 * @param {string} source - 数据源标识，用于筛选、标记和命名归档表。
 * @param {string} country - 国家标识，用于筛选需要替换的数据范围。
 * @param {CompletionCallback} onComplete - 一个在后台归档任务全部完成后被调用的回调函数，用于发送最终的统计报告。
 *
 * @returns {Promise<{message: string, initialModelDataCount: number, preArchiveCount: number, upsertedCount: number}>} 
 *          一个Promise，在原子切换成功后立即resolve。返回的对象包含一个确认消息和一些初步的统计数据，
 *          表示任务已在后台启动。完整的统计数据将通过`onComplete`回调异步处理。
 *
 * @throws {Error} 如果在数据准备或原子切换等同步阶段发生错误，将抛出异常并尝试回滚创建的临时表。
 */
export async function processAndSaveAidData(
  csvFilePath: string,
  source: string = 'AID1',
  country = "MX",
  onComplete: CompletionCallback
) {
  // --- 初始化：为本次运行生成唯一ID和各种表名 ---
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

  // 创建一个带上下文的日志记录器，方便追踪
  const log = (message: string, extra: Record<string, any> = {}) => {
    logger.info({ '数据源': source, '运行ID': runId, ...extra }, message);
  };

  // --- 预检查：在所有操作开始前，获取主表的初始状态 ---
  const initialCountResult: any[] = await daoUtils.$queryRaw`SELECT count(*)::int FROM model_data;`;
  const initialModelDataCount = initialCountResult[0].count;
  log(`检测到处理前 model_data 表总行数为: ${initialModelDataCount}`);

  let csvRowCount = 0; // 用于统计CSV文件的有效数据行数

  try {
    // ===================================================================================
    // 阶段一：数据加载 (将CSV高效载入数据库临时表)
    // ===================================================================================
    log('阶段一：创建上传数据暂存表并从CSV加载数据...', { '表名': uploadStagingTable });
    // 创建一个没有索引的临时表，以最大化COPY性能
    await daoUtils.$executeRawUnsafe(`CREATE TABLE "${uploadStagingTable}" (LIKE model_data);`);

    console.time(`数据源 ${source} 的流式COPY耗时`);
    await withPgClient(async (client) => {
      const startTime = Date.now();
      let dbRowCount = 0; // 记录插入到数据库的总行数（可能多于CSV行数，因为一行CSV可能产生多行数据）

      // 设置流： file -> readline -> copyStream -> database
      const copyStream = client.query(copy.from(`COPY "${uploadStagingTable}" FROM STDIN WITH (FORMAT text, DELIMITER E'\\t')`));
      const fileStream = fs.createReadStream(csvFilePath);
      const rl = readline.createInterface({ input: fileStream, crlfDelay: Infinity });

      // 使用Promise统一处理所有流的错误和完成事件，确保健壮性
      const streamPromise = new Promise<void>((resolve, reject) => {
        copyStream.on('finish', resolve);
        copyStream.on('error', (err) => reject(new Error(`[数据库流错误] ${err.message}`)));
        fileStream.on('error', (err) => reject(new Error(`[文件流错误] ${err.message}`)));
        rl.on('error', (err) => reject(new Error(`[行读取错误] ${err.message}`)));
      });

      let isFirstLine = true;
      const columnIndexMap: { [key: string]: number } = {};
      let dataColumns: { headerName: string, index: number }[] = [];

      // 逐行异步读取CSV文件
      for await (const line of rl) {
        // 第一行作为表头处理
        if (isFirstLine) {
          isFirstLine = false;
          const headers = line.split(',').map(h => h.trim());
          const lowerCaseHeaders = headers.map(h => h.toLowerCase());

          // 查找关键列和动态数据列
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

          if (dataColumns.length === 0) throw new Error("CSV文件中未找到任何可作为model_type的数据列。");
          continue;
        }

        if (!line.trim()) continue; // 跳过空行

        csvRowCount++; // 统计有效CSV行数

        // 将CSV行解析并转换为数据库的TSV格式
        const values = line.split(',').map(v => v.trim());
        const idCardValue = values[columnIndexMap.id_card];
        if (!idCardValue) continue; // id_card是必须的

        const phoneValue = columnIndexMap.phone !== undefined ? values[columnIndexMap.phone] : '';
        const nameValue = columnIndexMap.name !== undefined ? values[columnIndexMap.name] : '';
        const now = new Date().toISOString();
        let rowsBatch = '';

        // 将宽表（CSV）转换为长表（数据库结构）
        for (const dataColumn of dataColumns) {
          const modelType = dataColumn.headerName;
          const dataValue = values[dataColumn.index];
          if (!dataValue) continue;

          const rowId = generateId().toString();
          rowsBatch += [rowId, country, idCardValue, phoneValue, nameValue, modelType, dataValue, now, source].join('\t') + '\n';
          dbRowCount++;
        }

        // 写入COPY流，并处理背压
        if (rowsBatch.length > 0 && !copyStream.write(rowsBatch)) {
          await new Promise(resolve => copyStream.once('drain', resolve));
        }
      }

      copyStream.end();
      await streamPromise;

      const elapsedTime = (Date.now() - startTime) / 1000;
      log('阶段一：CSV 数据已成功加载至上传暂存表。', { 'CSV有效行数': csvRowCount, '转换后数据库行数': dbRowCount, '耗时(秒)': elapsedTime.toFixed(2) });
    });
    console.timeEnd(`数据源 ${source} 的流式COPY耗时`);

    // ===================================================================================
    // 阶段二：离线构建 (在不影响主表的情况下，准备好新的数据)
    // ===================================================================================
    log('阶段二：开始构建新的影子主数据表...', { '影子表名': dataNewTable });
    console.time(`数据源 ${source} 的离线准备总耗时`);

    // 创建影子表，其结构（包括索引、主键等）与主表完全相同
    await daoUtils.$executeRawUnsafe(`CREATE TABLE "${dataNewTable}" (LIKE model_data INCLUDING ALL);`);

    // 步骤 2.1: 复制不受本次替换影响的数据 (冷数据)
    log('  - 正在复制不受影响的数据...');
    await withHeartbeat(daoUtils.$executeRaw`
      INSERT INTO ${Prisma.raw(`"${dataNewTable}"`)} SELECT * FROM model_data WHERE source != ${source} OR country != ${country};
    `, 30000, () => log('  - 仍在复制不受影响的数据...'));

    // 步骤 2.2: 从暂存表合并新数据 (热数据)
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

    // 步骤 2.3: 在切换前，精确计算将要被归档的记录数
    const result: any[] = await daoUtils.$queryRaw`SELECT count(*)::int FROM model_data WHERE source = ${source} AND country = ${country};`;
    const preArchiveCount = result[0].count;
    log('阶段二：新的影子主数据表构建成功。', { '合并记录数': upsertedCount, '待归档数': preArchiveCount });
    console.timeEnd(`数据源 ${source} 的离线准备总耗时`);

    // ===================================================================================
    // 阶段三：原子切换 (瞬间完成，服务无感知)
    // ===================================================================================
    log('阶段三：开始对 model_data 表进行原子切换...');
    console.time(`数据源 ${source} 的原子切换耗时`);
    await daoUtils.$transaction(async (tx) => {
      // 独占锁定，确保切换的绝对原子性
      await tx.$executeRawUnsafe(`LOCK TABLE model_data IN ACCESS EXCLUSIVE MODE;`);
      // 核心操作：重命名表
      await tx.$executeRawUnsafe(`ALTER TABLE model_data RENAME TO "${dataOldTable}";`);
      await tx.$executeRawUnsafe(`ALTER TABLE "${dataNewTable}" RENAME TO model_data;`);
    }, {
      timeout: 5 * 60 * 1000 // 设置一个宽裕的超时
    });
    console.timeEnd(`数据源 ${source} 的原子切换耗时`);
    log('阶段三：原子切换成功完成，服务已切换至新数据。');

    // ===================================================================================
    // 阶段四：异步归档与清理 (后台执行，不阻塞主流程)
    // ===================================================================================
    log(`阶段四：启动异步后台任务处理旧表...`, { '旧表': dataOldTable, '目标归档表': runSpecificArchiveTable });
    (async () => {
      let finalArchivedCount = 0;
      try {
        log(`[后台任务] 开始处理旧表: ${dataOldTable}`);

        // 步骤 4.1: 从下线的旧表中，删除所有不需要归档的数据
        log(`[后台任务] 从 ${dataOldTable} 清理非归档数据...`);
        await daoUtils.$executeRaw`DELETE FROM ${Prisma.raw(`"${dataOldTable}"`)} WHERE source != ${source} OR country != ${country};`;

        // 步骤 4.2: 统计清理后的行数，这就是最终的归档数
        const rowsToArchiveResult: any[] = await daoUtils.$queryRaw`SELECT count(*)::int FROM ${Prisma.raw(`"${dataOldTable}"`)}`;
        finalArchivedCount = rowsToArchiveResult[0].count;
        log(`[后台任务] 确认最终归档行数为: ${finalArchivedCount}`);

        // 步骤 4.3: 直接将清理后的旧表重命名为最终的归档表
        log(`[后台任务] 将旧表 ${dataOldTable} 重命名为最终归档表 ${runSpecificArchiveTable}...`);
        await daoUtils.$executeRawUnsafe(`ALTER TABLE "${dataOldTable}" RENAME TO "${runSpecificArchiveTable}";`);

        log(`[后台任务] 异步原地归档成功完成。最终归档表: ${runSpecificArchiveTable}`);

      } catch (err) {
        logger.error({ '错误': err, '表名': dataOldTable }, `[后台任务] 异步原地归档失败，旧数据可能保留在表 ${dataOldTable} 中，需要手动检查并将其重命名为 ${runSpecificArchiveTable}。`);
      } finally {
        // 步骤 4.4: 无论后台任务成功与否，都调用回调函数发送最终报告
        await onComplete({
          csvRowCount,
          initialModelDataCount,
          upsertedCount,
          finalArchivedCount, // 这个值在成功时是实际归档数，失败时是0
        });
      }
    })();

    // 主流程在启动后台任务后立即返回，告知调用方任务已接收
    return {
      message: "Task accepted and running in background.",
      initialModelDataCount,
      preArchiveCount,
      upsertedCount
    };
  } catch (error) {
    logger.error({ '错误': error, '运行ID': runId }, `处理过程中发生严重错误。正在尝试回滚...`);
    // 如果在同步阶段失败，清理掉可能已创建的影子表
    await daoUtils.$executeRawUnsafe(`DROP TABLE IF EXISTS "${dataNewTable}";`);
    throw error;
  } finally {
    // 最终清理：确保无论成功或失败，都删除上传暂存表
    log('最终清理：正在删除上传数据暂存表...', { '表名': uploadStagingTable });
    try {
      await daoUtils.$executeRawUnsafe(`DROP TABLE IF EXISTS "${uploadStagingTable}";`);
      log('最终清理：成功删除上传数据暂存表。', { '表名': uploadStagingTable });
    } catch (cleanupError) {
      logger.error({ '错误': cleanupError, '表名': uploadStagingTable }, '最终清理阶段删除上传暂存表时发生错误。');
    }
  }
}