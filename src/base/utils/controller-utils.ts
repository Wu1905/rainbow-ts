import Fastify from 'fastify';
import fastifyCors from '@fastify/cors';
import fastifyMultipart from '@fastify/multipart';
import fastifyHelmet from '@fastify/helmet';
import { logger } from '@/base/utils/logger-utils';

export const app = Fastify({
  logger: false,
  serializerOpts: {
    bigint: true // 自动转成字符串
  }
});

// 记录请求日志（log4js）
app.addHook('onRequest', (request, reply, done) => {
  (request as any).startTime = process.hrtime(); // 高精度时间
  done();
});

app.addHook('onResponse', (request, reply, done) => {
  const diff = process.hrtime((request as any).startTime);
  const timeInMs = diff[0] * 1000 + diff[1] / 1e6; // 转成毫秒
  logger.info(`${request.method} ${request.url} - ${timeInMs.toFixed(3)} ms`);
  done();
});

app.addContentTypeParser('text/plain', { parseAs: 'string' }, (req, body, done) => {
  done(null, body);
});

// 1. 我们为 'application/octet-stream' 添加一个解析器来避免 415 错误。
// 2. 这个解析器是一个“空操作”。它不读取流（`payload`），而是立即调用 `done(null, null)`。
//    这告诉 Fastify：“我已经处理了这个 body，结果是 null”，从而阻止 Fastify 
//    自己去读取和缓冲流。
// 3. 这样，原始的请求流 `request.raw` (在 Fastify v3 中是 `req.raw`) 就保持完整，
//    可以在我们的路由处理器中安全地使用。
app.addContentTypeParser('application/octet-stream', (req, payload, done) => {
  // 不消耗 payload (流)，直接告诉 Fastify 我们处理完了
  done(null, null); 
});

app.register(fastifyCors);
// app.register(fastifyHelmet);
app.register(fastifyMultipart);
