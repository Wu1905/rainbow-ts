import { daoUtils } from '@/base/utils/postgre-utils';
import { generateId } from '@/base/utils/snowid-utils';
import { logger } from '@/base/utils/logger-utils';
import os from 'os';
import fs from 'fs';
import path from 'path';
import readline from 'readline';

/**
 * 完整处理 AID 数据文件的数据库操作。
 * 采用【分块处理】和暂存表模式优化性能和磁盘空间占用。
 * @param csvFilePath - 本地 CSV 文件路径。
 * @returns 一个包含各项操作影响行数的对象。
 */
export async function processAndSaveAidData(csvFilePath: string) {
  const stagingTableName = `model_data_staging_${generateId()}`;
  const stagingTableIdentifier = `"${stagingTableName}"`;

  try {
    // 阶段一：数据准备（非事务性）
    // 1. 创建暂存表
    await daoUtils.$executeRawUnsafe(`
      CREATE TABLE ${stagingTableIdentifier} (
        id varchar(32) NOT NULL, country varchar(100) NOT NULL, id_card varchar(50) NOT NULL,
        phone varchar(32), name varchar(100), model_type varchar(100) NOT NULL,
        data_value varchar(100), upload_time timestamp(6) NOT NULL, source varchar(32)
      );
    `);

    // 2. 分块流式处理 CSV -> TSV 并导入
    const CHUNK_SIZE_LINES = 100000; // 每次处理10万行CSV
    let lineCounter = 0;
    let chunkCounter = 0;
    let tempTsvLines: string[] = [];

    const rl = readline.createInterface({ input: fs.createReadStream(csvFilePath), crlfDelay: Infinity });

    let isFirstLine = true;
    for await (const line of rl) {
      if (isFirstLine) { isFirstLine = false; continue; }
      if (!line.trim()) continue;

      const [md5, p1, p2, p3] = line.split(',').map(v => v.trim());
      if (!md5) continue;

      const now = new Date().toISOString();
      const source = 'AID';
      const country = 'MX';

      // 实时生成三行 TSV 数据并暂存到内存数组
      tempTsvLines.push([generateId().toString(), country, md5, '', '', 'p1', p1 || '', now, source].join('\t'));
      tempTsvLines.push([generateId().toString(), country, md5, '', '', 'p2', p2 || '', now, source].join('\t'));
      tempTsvLines.push([generateId().toString(), country, md5, '', '', 'p3', p3 || '', now, source].join('\t'));

      lineCounter++;

      // 当内存中的行数达到阈值时，写入临时文件并执行 COPY
      if (lineCounter >= CHUNK_SIZE_LINES) {
        await processChunk(tempTsvLines, stagingTableIdentifier, ++chunkCounter);
        // 重置计数器和缓存
        tempTsvLines = [];
        lineCounter = 0;
      }
    }

    // 处理最后一批不足 CHUNK_SIZE_LINES 的数据
    if (tempTsvLines.length > 0) {
      await processChunk(tempTsvLines, stagingTableIdentifier, ++chunkCounter);
    }

    // 阶段二：原子性操作（事务性）
    console.time('Atomic DB transaction');
    const result = await daoUtils.$transaction(
      async (tx) => {
        const archivedCount = await tx.$executeRaw`
          INSERT INTO model_data_archive (id, country, id_card, phone, name, model_type, data_value, upload_time, source, archive_time)
          SELECT id, country, id_card, phone, name, model_type, data_value, upload_time, source, NOW()
          FROM model_data WHERE source = 'AID' ON CONFLICT (id) DO NOTHING;
        `;
        const deletedCount = await tx.$executeRaw`DELETE FROM model_data WHERE source = 'AID'`;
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
        return { archivedCount, deletedCount, upsertedCount };
      },
      { timeout: 5 * 60 * 1000 }
    );
    console.timeEnd('Atomic DB transaction');
    return result;

  } finally {
    // 清理阶段
    await daoUtils.$executeRawUnsafe(`DROP TABLE IF EXISTS ${stagingTableIdentifier};`);
    logger.info({ table: stagingTableName }, `Cleaned up staging table.`);
  }
}

/**
 * 辅助函数：处理单个数据块（写入临时文件 -> COPY -> 删除文件）
 * @param lines - TSV 格式的行数据数组
 * @param tableName - 目标暂存表名
 * @param chunkIndex - 当前块的索引（用于日志）
 */
async function processChunk(lines: string[], tableName: string, chunkIndex: number) {
  const tsvFilePath = path.join(os.tmpdir(), `staging-chunk-${chunkIndex}-${Date.now()}.tsv`);
  console.time(`Process chunk ${chunkIndex}`);
  try {
    // 将内存中的数据写入一个小的临时文件
    await fs.promises.writeFile(tsvFilePath, lines.join('\n'));

    // 执行 COPY
    const copyQuery = `COPY ${tableName} FROM '${path.resolve(tsvFilePath)}' WITH (FORMAT text, DELIMITER E'\\t')`;
    await daoUtils.$executeRawUnsafe(copyQuery);

    logger.info({ chunk: chunkIndex, lines: lines.length / 3 }, `Successfully processed and copied data chunk.`);
  } finally {
    // 确保删除这个小的临时文件
    await fs.promises.unlink(tsvFilePath);
    console.timeEnd(`Process chunk ${chunkIndex}`);
  }
}