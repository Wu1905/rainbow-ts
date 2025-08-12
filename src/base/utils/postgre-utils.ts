import { PrismaClient } from '@/generated/prisma'
import { Pool } from 'pg'; // 导入 pg Pool
import { logger } from '@/base/utils/logger-utils';
export const daoUtils = new PrismaClient()

// 创建一个底层的 pg 连接池。Prisma 内部也使用类似的东西，
// 但为了能直接操作流，我们自己创建一个连接池实例。
// 确保这里的连接参数与你的 DATABASE_URL 环境变量一致。
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

pool.on('error', (err) => {
  logger.error(err, 'Unexpected error on idle client in pg pool');
});

/**
 * 借用一个底层的 pg 客户端连接来执行需要流式操作或其他底层功能的回调。
 * 这个函数会自动处理连接的获取和释放。
 * @param callback 一个接收 pg 客户端实例并返回 Promise 的函数。
 */
export async function withPgClient<T>(callback: (client: import('pg').PoolClient) => Promise<T>): Promise<T> {
  const client = await pool.connect();
  try {
    return await callback(client);
  } finally {
    client.release();
  }
}