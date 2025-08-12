import { execSync } from 'child_process';

const map = new Set<number>()

/**
 * 等待 Redis（或任意 TCP 服务）在指定超时时间内准备就绪。
 * 
 * 功能：
 * - 以指定间隔循环尝试 TCP 连接目标主机和端口。
 * - 每次连接设置超时时间，避免长时间挂起。
 * - 在总超时时间内，如果连接成功立即 resolve，否则抛出启动超时错误。
 * - 可用于在服务启动期间等待依赖服务（如 Redis、MySQL、Kafka 等）就绪。
 * 
 * @param host         目标服务的主机地址（如 '127.0.0.1'）
 * @param port         目标服务的端口号（如 6379）
 * @param timeout      总超时时间（单位 ms，默认 10000），在该时间内如果无法连接将报错
 * @param checkInterval 每次检测失败后的重试间隔（单位 ms，默认 500）
 * @param connectTimeout 单次 TCP 连接的超时时间（单位 ms，默认 2000）
 * @param serverName    用于错误提示的服务名称（可选，默认 '服务'）
 * 
 * @returns Promise<void> 连接成功时 resolve，否则在超时后 reject 抛出错误
 */
export function waitForTcpServerReadySync({
  host = '127.0.0.1',
  port,
  timeout = 10000,
  checkInterval = 500,
  serverName = '服务',
}: {
  host?: string;
  port: number;
  timeout?: number;
  checkInterval?: number;
  serverName?: string;
}): void {
  if (map.has(port)) return;
  const start = Date.now();
  while (true) {
    try {
      execSync(`bash -c "</dev/tcp/${host}/${port}"`, { stdio: 'ignore' });
      break;
    } catch (err) {
      if (Date.now() - start >= timeout) {
        throw new Error(`${serverName} 启动超时（${timeout}ms）`);
      }
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, checkInterval);
    }
  }
  map.add(port);
}
