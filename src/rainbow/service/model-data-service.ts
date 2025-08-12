import { logger } from '@/base/utils/logger-utils';
import { processAndSaveAidData } from '@/rainbow/dao/model-data-dao';

/**
 * 接收文件路径并调用 DAO 层来处理和保存数据。
 * @param csvFilePath - 本地 CSV 文件路径。
 */
export async function processAidDataFile(csvFilePath: string) {
  try {
    const result = await processAndSaveAidData(csvFilePath);
    logger.info({ result }, 'DAO-level data processing transaction completed successfully.');
    return result;
  } catch (error) {
    logger.error('Failed to process AID data file at DAO level.', error);
    // 向上抛出错误，以便 Controller 可以捕获并处理
    throw error;
  }
}