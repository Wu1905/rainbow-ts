import type { Config } from 'jest';

const config: Config = {
  // 使用 ts-jest 预设
  preset: 'ts-jest',

  // 测试环境，对于 Node.js 后端项目，请使用 'node'
  testEnvironment: 'node',

  // Jest 应该搜索测试文件的根目录
  rootDir: '.',

  // 模块路径别名，这非常重要！让 Jest 能够解析像 '@/base/utils/logger-utils' 这样的路径
  // 需要与你的 tsconfig.json 中的 paths 配置保持一致
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1'
  },

  // 匹配测试文件的模式
  testMatch: [
    '**/__tests__/**/*.test.ts', // 匹配 __tests__ 文件夹下的 .test.ts 文件
    '**/?(*.)+(spec|test).ts'    // 匹配 .spec.ts 或 .test.ts 文件
  ],

  // 在每个测试文件执行前运行的脚本（可选，但对于设置全局 mock 很有用）
  // setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],

  // 清除每个测试之间的模拟调用，确保测试隔离
  clearMocks: true,

  // 收集代码覆盖率信息
  collectCoverage: true,
  coverageDirectory: 'coverage',
  coverageProvider: 'v8',
};

export default config;