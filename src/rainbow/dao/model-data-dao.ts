import { daoUtils } from '@/base/utils/postgre-utils';
import fs from 'fs';
import { pipeline } from 'stream/promises';
import readline from 'readline';
import { generateId } from '@/base/utils/snowid-utils';
import path from 'path';
import { logger } from '@/base/utils/logger-utils';

/**
 * 完整处理 AID 数据文件的数据库操作。
 * 这个函数会启动一个事务，完成数据归档、删除、通过 COPY 命令批量导入，
 * 以及最终合并（Upsert）到主表的全过程。
 * @param csvFilePath - 包含新数据的本地 CSV 文件路径。
 * @returns 一个包含各项操作影响行数的对象。
 */
export async function processAndSaveAidData(csvFilePath: string) {
  // 使用 daoUtils 启动一个长时间运行的事务
  return daoUtils.$transaction(
    async (tx) => {
      console.time('Transaction total');

      // 1. 归档：将 'AID' 源的现有数据移至归档表
      console.time('Archive data');
      const archivedCount = await tx.$executeRaw`
        INSERT INTO model_data_archive (id, country, id_card, phone, name, model_type, data_value, upload_time, source, archive_time)
        SELECT id, country, id_card, phone, name, model_type, data_value, upload_time, source, NOW()
        FROM model_data
        WHERE source = 'AID'
        ON CONFLICT (id) DO NOTHING;
      `;
      logger.info({ count: archivedCount }, `Archived records.`);
      console.timeEnd('Archive data');

      // 2. 删除：从主表中删除已归档的 'AID' 源数据
      console.time('Delete archived data');
      const deletedCount = await tx.$executeRaw`DELETE FROM model_data WHERE source = 'AID'`;
      logger.info({ count: deletedCount }, `Deleted old records.`);
      console.timeEnd('Delete archived data');

      // 3. 创建临时表
      console.time('Create temp table');
      await tx.$executeRaw`
        CREATE TEMP TABLE model_data_new (
          id varchar(32) NOT NULL,
          country varchar(100) NOT NULL,
          id_card varchar(50) NOT NULL,
          phone varchar(32),
          name varchar(100),
          model_type varchar(100) NOT NULL,
          data_value varchar(100),
          upload_time timestamp(6) NOT NULL,
          source varchar(32)
        ) ON COMMIT DROP;
      `;
      console.timeEnd('Create temp table');
      
      // 4. 流式处理 CSV -> TSV
      console.time('Transform CSV to TSV');
      const tsvFilePath = csvFilePath + '.tsv';
      const inputStream = fs.createReadStream(csvFilePath);
      const outputStream = fs.createWriteStream(tsvFilePath);
      const rl = readline.createInterface({ input: inputStream, crlfDelay: Infinity });

      let isFirstLine = true;
      for await (const line of rl) {
        if (isFirstLine) {
          isFirstLine = false; continue;
        }
        if (!line.trim()) continue;
        const [md5, p1, p2, p3] = line.split(',').map(v => v.trim());
        if (!md5) continue;
        const now = new Date().toISOString();
        const source = 'AID';
        const country = 'MX';
        const rows = [
          [generateId().toString(), country, md5, '', '', 'p1', p1 || '', now, source].join('\t'),
          [generateId().toString(), country, md5, '', '', 'p2', p2 || '', now, source].join('\t'),
          [generateId().toString(), country, md5, '', '', 'p3', p3 || '', now, source].join('\t'),
        ].join('\n') + '\n';
        outputStream.write(rows);
      }
      outputStream.end();
      await new Promise<void>((resolve) => outputStream.on('finish', () => resolve()));
      console.timeEnd('Transform CSV to TSV');

      // 5. COPY 命令批量导入
      console.time('Bulk COPY to temp table');
      const copyQuery = `COPY model_data_new FROM '${path.resolve(tsvFilePath)}' WITH (FORMAT text, DELIMITER E'\\t')`;
      await tx.$executeRawUnsafe(copyQuery);
      console.timeEnd('Bulk COPY to temp table');
      fs.unlinkSync(tsvFilePath);

      // 6. 合并数据
      console.time('Upsert from temp table');
      const upsertedCount = await tx.$executeRaw`
        INSERT INTO model_data (id, country, id_card, phone, name, model_type, data_value, upload_time, source)
        SELECT id, country, id_card, phone, name, model_type, data_value, upload_time, source
        FROM model_data_new
        ON CONFLICT (id_card, model_type) DO UPDATE SET
          data_value = EXCLUDED.data_value,
          upload_time = EXCLUDED.upload_time,
          phone = EXCLUDED.phone,
          name = EXCLUDED.name,
          country = EXCLUDED.country;
      `;
      logger.info({ count: upsertedCount }, `Upserted records into main table.`);
      console.timeEnd('Upsert from temp table');
      
      console.timeEnd('Transaction total');
      return { archivedCount, deletedCount, upsertedCount };
    },
    {
      maxWait: 5000,
      timeout: 30 * 60 * 1000, // 30 分钟
    }
  );
}