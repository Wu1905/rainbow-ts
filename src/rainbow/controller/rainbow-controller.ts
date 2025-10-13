import { app } from "@/base/utils/controller-utils";
import { AppError } from "@/base/error/app-error";
import { logger } from "@/base/utils/logger-utils";
import { processAidDataFile } from "@/rainbow/service/model-data-service";
import { appCache } from "@/base/utils/app-cache";
import fs from 'fs';
import os from 'os';
import path from 'path';
import { pipeline } from 'stream/promises';
import { FastifyRequest, FastifyReply } from 'fastify';
import { Readable } from "stream";

// 幂等性锁的 Key
const AID_PROCESS_LOCK_KEY = 'lock:process-aid-data';
const LOCK_DURATION_SECONDS = 24 * 60 * 60;
// 我们需要告诉 Fastify 不要自动解析这个路由的 body
// 而是把原始的请求流暴露给我们
const routeOptions = {
  // 不解析 body，这样我们可以直接访问 request.raw (Node.js 的 http.IncomingMessage)
  // 或者在 Fastify v4+ 中，request 本身就是流
  // 但为了明确，我们关闭 bodyParser
  bodyLimit: 500 * 1024 * 1024, // 设置一个合理的 body 大小限制，比如 500MB
};

type LockInfo = {
  startTime: number;
  expireTime: number;
};

// --- 正确的实现 ---
app.post('/rainbow/process-aid-data', routeOptions, async (request: FastifyRequest, reply: FastifyReply) => {
  // 1. 检查幂等性锁
  const lockInfo = appCache.get(AID_PROCESS_LOCK_KEY) as LockInfo | undefined;
  if (lockInfo) {
    const remainingSeconds = Math.round((lockInfo.expireTime - Date.now()) / 1000);
    if (remainingSeconds > 0) {
      const hours = Math.floor(remainingSeconds / 3600);
      const minutes = Math.floor((remainingSeconds % 3600) / 60);
      const seconds = remainingSeconds % 60;
      const remainingTimeStr = `${hours}小时${minutes}分钟${seconds}秒`;
      const message = `任务正在处理中，请在 ${remainingTimeStr} 后再试。`;
      logger.warn(`请求被拒绝，任务锁定中，剩余时间: ${remainingTimeStr}`);
      throw new AppError(message, { code: 429 });
    }
  }

  // 2. 立即设置锁, 24小时
  // 在缓存中存储更详细的锁信息，以便计算剩余时间
  appCache.set(AID_PROCESS_LOCK_KEY, {
    startTime: Date.now(),
    expireTime: Date.now() + LOCK_DURATION_SECONDS * 1000
  }, LOCK_DURATION_SECONDS);
  logger.info('Acquired lock for AID1 data processing.');

  let tempFilePath: string | null = null;

  try {
    // 3. 将请求体流直接写入临时文件
    // request 对象本身就是一个可读流
    tempFilePath = path.join(os.tmpdir(), `aid-upload-${Date.now()}.csv`);
    logger.info(`接收到CSV文件, 正在临时输入到临时文件: ${tempFilePath}`);

    // 使用 pipeline 来安全地处理流，并处理背压
    await pipeline(
      request.raw,
      fs.createWriteStream(tempFilePath)
    );

    logger.info(`Successfully saved request body to ${tempFilePath}`);

    // 4. 调用 Service 层处理文件
    // 注意：这里的 processAidDataFile 是异步的，但是我们不 await 它
    // 我们立即返回响应，让它在后台处理。这对于长任务是最佳实践。
    processAidDataFile(tempFilePath)
      .then(result => {
        logger.info('Background AID1 data processing completed successfully.', result);
        // 成功后，锁会自然过期，无需手动删除
      })
      .catch(error => {
        // 如果后台任务失败，我们释放锁，以便重试
        logger.error('Background AID1 data processing failed. Releasing lock.', { error: error.message });
        appCache.delete(AID_PROCESS_LOCK_KEY);
      })
      .finally(() => {
        // 后台任务完成后，清理临时文件
        if (tempFilePath && fs.existsSync(tempFilePath)) {
          fs.unlink(tempFilePath, (err) => { // 使用异步 unlink
            if (err) logger.error(`Failed to clean up temporary file: ${tempFilePath}`, err);
            else logger.info(`Cleaned up temporary file: ${tempFilePath}`);
          });
        }
      });

    // 5. 立即返回响应给客户端
    // 告诉客户端请求已收到，正在后台处理
    return reply.code(202).send({
      message: '正在处理请求.'
    });

  } catch (error: any) {
    // 这个 catch 块主要捕获流处理或锁设置阶段的错误
    logger.error(error, 'An error occurred during initial request handling (file saving). Releasing lock.');
    appCache.delete(AID_PROCESS_LOCK_KEY);

    // 清理可能已创建的临时文件
    if (tempFilePath && fs.existsSync(tempFilePath)) {
      fs.unlinkSync(tempFilePath);
      logger.info({ tempFile: tempFilePath }, `Cleaned up partially saved temporary file.`);
    }

    throw new AppError(error.message || 'An internal server error occurred during request handling.', {
      code: error.code || 500,
      cause: error
    });
  }
});