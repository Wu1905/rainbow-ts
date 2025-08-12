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

app.addContentTypeParser('application/octet-stream', { parseAs: 'buffer' }, (req, body, done) => {
  done(null, body);
});

app.register(fastifyCors);
// app.register(fastifyHelmet);
app.register(fastifyMultipart);
