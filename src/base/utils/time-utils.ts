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
export async function withHeartbeat<T>(
  longPromise: Promise<T>,
  intervalMs: number,
  taskName: string
): Promise<T> {
  // 心跳函数，它会打印日志，然后返回一个在 intervalMs 后才 resolve 的 Promise
  const heartbeat = async (): Promise<never> => {
    // 打印日志
    logger.info({ task: taskName }, `Task is still running, please wait... (Heartbeat)`);
    // 等待指定间隔
    await new Promise(resolve => setTimeout(resolve, intervalMs));
    // 再次调用自身，形成循环，但通过 Promise.race 控制
    return heartbeat();
  };

  // 使用 Promise.race 来竞争 longPromise 和 heartbeat
  // 如果 longPromise 先完成，race会带着结果返回，心跳循环自然终止。
  // 如果 heartbeat 先完成，它会打印日志并再次发起竞争。
  return Promise.race([longPromise, heartbeat()]);
}