import moment from "moment-timezone";
import { logger } from "./logger-utils";

moment.tz.setDefault("Asia/Shanghai")

/**
 * 格式化当前时间字符串
 * @param format - 格式，默认为 "YYYY-MM-DD HH:mm:ss"
 * @param timeZone - 时区偏移，默认为 8 (UTC+8)
 * @returns 格式化后的时间字符串
 */
export function nowStr(format: string = "YYYY-MM-DD HH:mm:ss", timeZone?: number) {
  return moment().utcOffset(typeof (timeZone) === "number" ? timeZone : 8).format(format)
}

/**
 * 执行一个长时间运行的 Promise，并在其执行期间定期打印心跳日志。
 * 这对于监控那些不提供中间进度的长时间数据库查询等异步任务非常有用。
 * 
 * @param longPromise - 要执行的长时间运行的 Promise。
 * @param intervalMs - 打印心跳日志的间隔时间（毫秒）。
 * @param taskName - 在日志中显示的任务名称。
 * @returns 返回与 `longPromise` 相同的结果。
 */
/**
 * 执行一个长时间运行的 Promise，并在其执行期间定期打印心跳日志。
 * 这个版本使用 setInterval 和 clearInterval 来确保心跳在 Promise 完成（无论成功或失败）后
 * 能够被可靠地清除，从而避免资源泄漏和“僵尸”循环。
 * 
 * @param longPromise - 要执行的长时间运行的 Promise。
 * @param intervalMs - 打印心跳日志的间隔时间（毫秒）。
 * @param taskName - 在日志中显示的任务名称。
 * @returns 返回与 `longPromise` 相同的结果。
 */
export async function withHeartbeat<T>(
  longPromise: Promise<T>,
  intervalMs: number,
  taskName: string
): Promise<T> {
  // 启动一个每隔 intervalMs 打印一次日志的定时器
  const heartbeatTimer = setInterval(() => {
    logger.info({ task: taskName }, `Task is still running, please wait... (Heartbeat)`);
  }, intervalMs);

  try {
    // 等待核心任务完成
    return await longPromise;
  } finally {
    // 无论 longPromise 是成功 (resolve) 还是失败 (reject)，
    // finally 块都会执行，确保我们清除了定时器。
    clearInterval(heartbeatTimer);
  }
}