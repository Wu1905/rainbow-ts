import { daoUtils, withPgClient } from '@/base/utils/postgre-utils';
import { generateId } from '@/base/utils/snowid-utils';
import { logger } from '@/base/utils/logger-utils';
import fs from 'fs';
import readline from 'readline';
import copy from 'pg-copy-streams';
import { withHeartbeat } from '@/base/utils/time-utils';

/**
 * 完整处理数据文件的数据库操作。
 *
 * 该函数采用暂存表（Staging Table）和【流式 COPY FROM STDIN】的最佳实践模式，
 * 以实现最高性能和最低的服务器资源（CPU, 内存, 磁盘I/O）占用。
 *
 * @param csvFilePath - 包含新数据的本地 CSV 文件路径。
 * @param source - 数据源标识，默认为 'AID1'。此参数将用于筛选、标记和记录数据。
 * @returns 一个 Promise，解析为一个包含各项操作影响行数的对象。
 */
export async function processAndSaveAidData(csvFilePath: string, source: string = 'AID1') {
  // 为本次操作生成一个唯一的暂存表名，以避免并发操作时发生冲突
  const stagingTableName = `model_data_staging_${source}_${generateId()}`;
  const stagingTableIdentifier = `"${stagingTableName}"`;

  // 创建一个带 source 的日志记录器，方便追踪
  const log = (message: string, extra: Record<string, any> = {}) => {
    logger.info({ source, ...extra }, message);
  };

  try {
    // --- 阶段一：数据准备与流式加载 (非事务性) ---
    log('Creating staging table...', { table: stagingTableName });
    await daoUtils.$executeRawUnsafe(`
      CREATE TABLE ${stagingTableIdentifier} (
        id varchar(32) NOT NULL,
        country varchar(100) NOT NULL,
        id_card varchar(50) NOT NULL,
        phone varchar(32),
        name varchar(100),
        model_type varchar(100) NOT NULL,
        data_value varchar(100),
        upload_time timestamp(6) NOT NULL,
        source varchar(32)
      );`);
    log('Staging table created successfully.', { table: stagingTableName });

    await withPgClient(async (client) => {
      log('Starting stream COPY FROM STDIN...', { table: stagingTableName });
      console.time(`Stream COPY to staging table for source: ${source}`);

      const startTime = Date.now();
      let lineCount = 0;
      let progressTimer: NodeJS.Timeout | null = null;

      const copyStream = client.query(copy.from(`COPY ${stagingTableIdentifier} FROM STDIN WITH (FORMAT text, DELIMITER E'\\t')`));
      const fileStream = fs.createReadStream(csvFilePath);
      const rl = readline.createInterface({ input: fileStream, crlfDelay: Infinity });

      const streamPromise = new Promise<void>((resolve, reject) => {
        copyStream.on('finish', resolve);
        copyStream.on('error', reject);
        fileStream.on('error', reject);
        rl.on('error', reject);
      });

      try {
        progressTimer = setInterval(() => {
          const elapsedTime = (Date.now() - startTime) / 1000;
          const rate = (elapsedTime > 0 ? (lineCount / elapsedTime) : 0).toFixed(2);
          log('Data import in progress...', {
            phase: 'Stage 1: Data Loading',
            table: stagingTableName,
            csvLinesProcessed: lineCount,
            dbRowsWritten: lineCount * 3,
            elapsedSeconds: elapsedTime.toFixed(2),
            rateLPS: `${rate} lines/sec`,
          }
          );
        }, 10000);

        let isFirstLine = true;
        for await (const line of rl) {
          if (isFirstLine) { isFirstLine = false; continue; }
          if (!line.trim()) continue;

          lineCount++;
          const [md5, p1, p2, p3] = line.split(',').map(v => v.trim());
          if (!md5) continue;

          const now = new Date().toISOString();
          const country = 'MX';

          const row1 = [generateId().toString(), country, md5, '', '', 'p1', p1 || '', now, source].join('\t') + '\n';
          const row2 = [generateId().toString(), country, md5, '', '', 'p2', p2 || '', now, source].join('\t') + '\n';
          const row3 = [generateId().toString(), country, md5, '', '', 'p3', p3 || '', now, source].join('\t') + '\n';

          if (!copyStream.write(row1 + row2 + row3)) {
            await new Promise(resolve => copyStream.once('drain', resolve));
          }
        }
        copyStream.end();
        await streamPromise;

      } finally {
        if (progressTimer) {
          clearInterval(progressTimer);
        }
      }

      log('Stream COPY FROM STDIN completed.', { table: stagingTableName, csvLines: lineCount, dbRows: lineCount * 3 });
      console.timeEnd(`Stream COPY to staging table for source: ${source}`);
    });

    // --- 阶段二：原子性数据库操作 (事务性) ---
    log('Starting atomic database transaction...', { phase: 'Stage 2: DB Transaction' });
    console.time(`Total DB Transaction for source: ${source}`);
    const result = await daoUtils.$transaction(async (tx) => {
      // a. 归档
      log('Transaction step: Archiving old records...', { phase: 'Stage 2.1: Archiving' });
      console.time(`DB Transaction - Archive for source: ${source}`);
      const archivePromise = tx.$executeRaw`
        INSERT INTO model_data_archive (id, country, id_card, phone, name, model_type, data_value, upload_time, source, archive_time)
        SELECT id, country, id_card, phone, name, model_type, data_value, upload_time, source, NOW()
        FROM model_data WHERE source = ${source} ON CONFLICT (id) DO NOTHING;
      `;
      const archivedCount = await withHeartbeat(archivePromise, 10000, () => {
        log(`Task is still running, please wait... (Heartbeat)`, { task: "Archive old data for source:" });
      });
      console.timeEnd(`DB Transaction - Archive for source: ${source}`);
      log('Transaction step: Archiving completed.', { phase: 'Stage 2.1: Archiving', count: archivedCount });

      // b. 删除
      log('Transaction step: Deleting old records...', { phase: 'Stage 2.2: Deleting' });
      console.time(`DB Transaction - Delete for source: ${source}`);
      const deletePromise = tx.$executeRaw`DELETE FROM model_data WHERE source = ${source}`;
      const deletedCount = await withHeartbeat(deletePromise, 10000, () => {
        log(`Task is still running, please wait... (Heartbeat)`, { task: "Delete old data for source" });
      });
      console.timeEnd(`DB Transaction - Delete for source: ${source}`);
      log('Transaction step: Deleting completed.', { phase: 'Stage 2.2: Deleting', count: deletedCount });

      // c. 从暂存表合并数据
      log('Transaction step: Upserting new records from staging table...', { phase: 'Stage 2.3: Upserting' });
      console.time(`DB Transaction - Upsert for source: ${source}`);
      // 注意：$executeRawUnsafe 不支持参数绑定，所以我们直接拼接，但暂存表名是安全的。
      const upsertPromise = tx.$executeRawUnsafe(`
        INSERT INTO model_data (id, country, id_card, phone, name, model_type, data_value, upload_time, source)
        SELECT id, country, id_card, phone, name, model_type, data_value, upload_time, source
        FROM ${stagingTableIdentifier}
        ON CONFLICT (country, id_card, model_type) DO UPDATE SET
          data_value = EXCLUDED.data_value,
          upload_time = EXCLUDED.upload_time,
          phone = EXCLUDED.phone,
          name = EXCLUDED.name,
          source = EXCLUDED.source;
      `);
      const upsertedCount = await withHeartbeat(upsertPromise, 10000, () => {
        log(`Task is still running, please wait... (Heartbeat)`, { task: "Upsert new data for source" });
      });
      console.timeEnd(`DB Transaction - Upsert for source: ${source}`);
      log('Transaction step: Upserting completed.', { phase: 'Stage 2.3: Upserting', count: upsertedCount });

      return { archivedCount, deletedCount, upsertedCount };
    }, {
      maxWait: 5000,
      timeout: 60 * 60 * 1000 // 30分钟超时
    });
    console.timeEnd(`Total DB Transaction for source: ${source}`);
    log('Atomic database transaction completed successfully.', { result, phase: 'Stage 2: DB Transaction' });

    return result;

  } finally {
    // --- 清理阶段 ---
    log('Cleaning up staging table...', { table: stagingTableName, phase: 'Stage 3: Cleanup' });
    await daoUtils.$executeRawUnsafe(`DROP TABLE IF EXISTS ${stagingTableIdentifier};`);
    log('Staging table cleaned up.', { table: stagingTableName, phase: 'Stage 3: Cleanup' });
  }
}