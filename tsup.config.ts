import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts', "src/timer.ts"],     // 你的主入口
  format: ['esm', 'cjs'],      // 同时输出 ESM 和 CommonJS
  outDir: 'dist',              // 输出目录
  dts: false,
  splitting: false,            // 后端不建议使用代码分割
  sourcemap: true,             // 可选：输出 sourcemap
  clean: true,                 // 清除 dist 目录
  shims: true,                 // 可选：polyfill node 的 __dirname 等
  skipNodeModulesBundle: true  // 跳过 node_modules 打包
})
