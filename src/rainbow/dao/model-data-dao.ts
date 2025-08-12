import { daoUtils, withPgClient } from '@/base/utils/postgre-utils';
import { generateId } from '@/base/utils/snowid-utils';
import { logger } from '@/base/utils/logger-utils';
import fs from 'fs';
import readline from 'readline';
import copy from 'pg-copy-streams';

/**
 * 完整处理 AID 数据文件的数据库操作。
 * 
 * 该函数采用暂存表（Staging Table）和【流式 COPY FROM STDIN】的最佳实践模式，
 * 以实现最高性能和最低的服务器资源（CPU, 内存, 磁盘I/O）占用。
 * 
 * 流程分解:
 * 1.  **阶段一 (非事务性 - 数据加载):**
 *     a. 在数据库中创建一个临时的、唯一的暂存表。
 *     b. 逐行读取本地 CSV 文件。
 *     c. 在内存中实时将每行 CSV 数据转换为三行 TSV 格式的数据。
 *     d. 将转换后的数据直接通过流式 `COPY FROM STDIN` 命令灌入暂存表，
 *        全程无中间文件落盘，并自动处理背压。
 * 2.  **阶段二 (事务性 - 原子操作):**
 *     a. 启动一个短小精悍的数据库事务。
 *     b. 在事务内，归档 `model_data` 表中 `source = 'AID'` 的旧数据。
 *     c. 删除这些已归档的旧数据。
 *     d. 从暂存表中将新数据合并（Upsert）到 `model_data` 主表。
 * 3.  **清理阶段:**
 *     a. 使用 `finally` 块确保无论成功或失败，创建的暂存表都会被删除。
 *
 * @param csvFilePath - 包含新数据的本地 CSV 文件路径。
 * @returns 一个 Promise，解析为一个包含各项操作影响行数的对象。
 */
export async function processAndSaveAidData(csvFilePath: string) {
  // 为本次操作生成一个唯一的暂存表名，以避免并发操作时发生冲突
  const stagingTableName = `model_data_staging_${generateId()}`;
  const stagingTableIdentifier = `"${stagingTableName}"`;

  try {
    // --- 阶段一：数据准备与流式加载 (非事务性) ---

    // 1. 创建暂存表
    logger.info({ table: stagingTableName }, 'Creating staging table...');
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
      );
    `);
    logger.info({ table: stagingTableName }, 'Staging table created successfully.');

    // 2. 使用 COPY FROM STDIN 流式导入数据到暂存表
    await withPgClient(async (client) => {
      logger.info({ table: stagingTableName }, 'Starting stream COPY FROM STDIN...');
      console.time('Stream COPY to staging table');

      const copyStream = client.query(copy.from(`COPY ${stagingTableIdentifier} FROM STDIN WITH (FORMAT text, DELIMITER E'\\t')`));
      const fileStream = fs.createReadStream(csvFilePath);
      const rl = readline.createInterface({ input: fileStream, crlfDelay: Infinity });

      const streamPromise = new Promise<void>((resolve, reject) => {
        copyStream.on('finish', resolve);
        copyStream.on('error', reject);
        fileStream.on('error', reject);
        rl.on('error', reject);
      });

      let isFirstLine = true;
      let lineCount = 0;
      for await (const line of rl) {
        if (isFirstLine) { isFirstLine = false; continue; }
        if (!line.trim()) continue;

        lineCount++;
        const [md5, p1, p2, p3] = line.split(',').map(v => v.trim());
        if (!md5) continue;

        const now = new Date().toISOString();
        const source = 'AID';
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

      logger.info({ table: stagingTableName, csvLines: lineCount, dbRows: lineCount * 3 }, 'Stream COPY FROM STDIN completed.');
      console.timeEnd('Stream COPY to staging table');
    });

    // --- 阶段二：原子性数据库操作 (事务性) ---

    logger.info('Starting atomic database transaction for archive, delete, and upsert...');
    console.time('Atomic DB transaction');
    const result = await daoUtils.$transaction(async (tx) => {
      // a. 归档
      const archivedCount = await tx.$executeRaw`
        INSERT INTO model_data_archive (id, country, id_card, phone, name, model_type, data_value, upload_time, source, archive_time)
        SELECT id, country, id_card, phone, name, model_type, data_value, upload_time, source, NOW()
        FROM model_data WHERE source = 'AID' ON CONFLICT (id) DO NOTHING;
      `;
      logger.info({ count: archivedCount }, 'Archived records within transaction.');

      // b. 删除
      const deletedCount = await tx.$executeRaw`DELETE FROM model_data WHERE source = 'AID'`;
      logger.info({ count: deletedCount }, 'Deleted old records within transaction.');

      // c. 从暂存表合并数据
      const upsertedCount = await tx.$executeRawUnsafe(`
        INSERT INTO model_data (id, country, id_card, phone, name, model_type, data_value, upload_time, source)
        SELECT id, country, id_card, phone, name, model_type, data_value, upload_time, source
        FROM ${stagingTableIdentifier}
        ON CONFLICT (country, id_card, model_type) DO UPDATE SET
          data_value = EXCLUDED.data_value,
          upload_time = EXCLUDED.upload_time,
          phone = EXCLUDED.phone,
          name = EXCLUDED.name;
      `);
      logger.info({ count: upsertedCount }, 'Upserted records from staging table within transaction.');

      return { archivedCount, deletedCount, upsertedCount };
    }, {
      maxWait: 5000,
      timeout: 5 * 60 * 1000 // 5分钟超时，对于纯DB操作来说足够了
    });
    console.timeEnd('Atomic DB transaction');
    logger.info({ result }, 'Atomic database transaction completed.');

    return result;

  } finally {
    // --- 清理阶段 ---
    // 无论前面的步骤成功还是失败，都确保删除暂存表
    logger.info({ table: stagingTableName }, 'Cleaning up staging table...');
    await daoUtils.$executeRawUnsafe(`DROP TABLE IF EXISTS ${stagingTableIdentifier};`);
    logger.info({ table: stagingTableName }, 'Staging table cleaned up.');
  }
}