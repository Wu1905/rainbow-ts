import { ShallowCachMap } from "./cache-utils";

// 创建一个全局缓存实例，用于处理应用级别的锁和临时数据
export const appCache = new ShallowCachMap(60 * 60 * 6); // 默认6小时过期