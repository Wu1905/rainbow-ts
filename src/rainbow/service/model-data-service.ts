import { sendFeishuNotify } from '@/base/utils/feishu-util';
import { logger } from '@/base/utils/logger-utils';
import { safeToString } from '@/base/utils/string-utils';
import { nowStr } from '@/base/utils/time-utils';
import { processAndSaveAidData } from '@/rainbow/dao/model-data-dao';

/**
 * 接收文件路径并调用 DAO 层来处理和保存数据。
 * @param csvFilePath - 本地 CSV 文件路径。
 */
export async function processAidDataFile(csvFilePath: string) {
  const source = 'AID1';
  try {
    const result = await processAndSaveAidData(csvFilePath);
    logger.info({ result, source }, 'DAO-level data processing transaction completed successfully.');
    // 可以在成功时也发送一个通知（可选）
    await sendFeishuNotify({
      "详情": "数据源导入任务成功完成。",
      "归档记录数": result.archivedCount,
      "删除记录数": result.deletedCount,
      "更新/插入记录数": result.upsertedCount,
      "完成时间": nowStr(),
    }, `数据源${source}导入成功通知`);
    return result;
  } catch (error) {
    try {
      await sendFeishuNotify({
        "告警级别": "严重 P0",
        "服务模块": "rainbow-ts (AID数据导入)",
        "错误摘要": "后台处理CSV文件并存入数据库时发生严重错误。",
        "文件名": csvFilePath,
        "时间": nowStr(),
        "错误详情": safeToString(error),
      }, `【严重告警】数据源${source}导入任务失败`);
    } catch (feishuError) {
      // 如果连飞书通知都失败了，只能在日志里记录一下
      logger.error({ source }, 'Failed to send Feishu notification after a primary error.', feishuError);
    }
    logger.error({ source }, 'Failed to process AID1 data file at DAO level.', error);
    // 向上抛出错误，以便 Controller 可以捕获并处理
    throw error;
  }
}