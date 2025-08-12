# 简介

调试代码: `node --inspect -r ts-node/register -r tsconfig-paths/register src/index.ts`

# 基础框架
以下采用高性能框架:

1. node 22
2. http框架采用 fastify
3. 数据库采用更加现代化的工具库 prisma
4. 模板框架采用 mustache
5. 日志引擎采用 pino
6. http请求框架使用 undici
