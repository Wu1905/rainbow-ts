import { sendFeishuNotify } from '@/base/utils/feishu-util';
import { logger } from '@/base/utils/logger-utils';
import { safeToString } from '@/base/utils/string-utils';
import { nowStr } from '@/base/utils/time-utils';
import { processAndSaveAidData } from '@/rainbow/dao/model-data-dao';

/**
 * 接收文件路径并调用 DAO 层来处理和保存数据。
 * 此函数作为协调者，负责：
 * 1. 记录整个流程的开始时间，以便计算总耗时。
 * 2. 定义一个回调函数 `sendCompletionReport`，该函数将在后台任务完成后被 DAO 层调用，用于发送包含最终统计数据的成功通知。
 * 3. 调用 DAO 层的 `processAndSaveAidData` 方法，并传入文件路径和回调函数。
 * 4. 捕获在数据处理同步阶段（原子切换完成前）发生的任何严重错误，并发送失败告警。
 * 
 * @param {string} csvFilePath - 待处理的本地 CSV 文件路径。
 * @returns {Promise<any>} DAO 层快速返回的初步结果，表示任务已成功启动。
 * @throws {Error} 如果在 DAO 同步处理阶段发生错误，则会向上抛出异常。
 */
export async function processAidDataFile(csvFilePath: string) {
  const source = 'AID1';
  const country = "MX";
  // 记录整个流程的起始时间点
  const startTime = Date.now();

  /**
   * 定义一个回调函数，此函数将被传递给 DAO 层，
   * 并在后台异步任务（归档、清理）完成后被调用。
   * @param {CompletionStats} stats - 由 DAO 层收集并传入的最终统计数据。
   */
  const sendCompletionReport = async (stats: {
    csvRowCount: number,
    initialModelDataCount: number,
    upsertedCount: number,
    finalArchivedCount: number,
  }) => {
    // 计算从开始到后台任务完成的总耗时
    const totalDuration = ((Date.now() - startTime) / 1000).toFixed(2);
    const reportTitle = `数据源[${source}]导入成功`;

    try {
      await sendFeishuNotify({
        "任务名称": `数据源[${source}]导入`,
        "状态": "✅ 成功",
        "CSV文件总行数": stats.csvRowCount,
        "处理前主表总行数": stats.initialModelDataCount,
        "更新/插入行数": stats.upsertedCount,
        "最终归档行数": stats.finalArchivedCount,
        "完成总耗时(秒)": totalDuration,
        "完成时间": nowStr(),
      }, reportTitle);
      logger.info({ source, stats, totalDuration }, '成功发送任务完成的飞书通知');
    } catch (feishuError) {
      logger.error({ source, error: feishuError }, '发送任务完成的飞书通知失败');
    }
  };

  try {
    // 调用 DAO 层核心处理逻辑，并传入回调函数
    // processAndSaveAidData 会在原子切换后立即返回，不会等待后台任务
    const initialResult = await processAndSaveAidData(csvFilePath, source, country, sendCompletionReport);

    logger.info({ result: initialResult, source }, 'DAO层数据处理任务已成功启动，正在后台执行归档和清理...');

    // 立即返回初步结果，表示HTTP请求已处理完毕
    return initialResult;

  } catch (error) {
    // 这个 catch 块只会在同步阶段（文件加载、影子表构建、原子切换）失败时触发
    const durationSoFar = ((Date.now() - startTime) / 1000).toFixed(2);
    const errorTitle = `【严重告警】数据源[${source}]导入任务失败`;

    logger.error({ source, error, durationSoFar }, '处理AID数据文件时发生严重错误，任务已终止');

    try {
      // 发送紧急失败告警
      await sendFeishuNotify({
        "告警级别": "P0 - 严重",
        "服务模块": "rainbow-ts (AID数据导入)",
        "错误摘要": "处理CSV文件时发生严重错误，任务已终止。",
        "文件名": csvFilePath,
        "已运行时长(秒)": durationSoFar,
        "发生时间": nowStr(),
        "错误详情": safeToString(error),
      }, errorTitle);
    } catch (feishuError) {
      // 如果连失败通知都发不出去，记录日志是最后的保障
      logger.error({ source, error: feishuError }, '发送任务失败告警的飞书通知时也发生错误');
    }

    // 将原始错误向上抛出，以便上层（如controller）可以捕获并进行适当的HTTP响应
    throw error;
  }
}