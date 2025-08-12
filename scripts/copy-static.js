const fs = require('fs');
const path = require('path');
const fg = require('fast-glob');

async function copyStatic() {
  // 拷贝 src 下的 js/css/html/json/txt 到 dist/src
  fs.cpSync(path.resolve(__dirname, '../src'), path.resolve(__dirname, '../dist/src'), {
    recursive: true,
    filter: (src) => /\.(js|css|html|json|txt)$/.test(src),
    force: true
  });

  // 拷贝 .env* 到 dist
  const srcDir = path.resolve(__dirname, '../');
  const distDir = path.resolve(__dirname, '../dist');
  
  const envFiles = await fg('.env*', { cwd: srcDir, dot: true });
  for (const file of envFiles) {
    fs.copyFileSync(path.join(srcDir, file), path.join(distDir, file));
  }

  // 拷贝 https 目录
  // fs.cpSync(path.resolve(__dirname, '../https'), path.resolve(__dirname, '../dist/https'), { recursive: true, force: true });

  // 拷贝 res 目录
  // fs.cpSync(path.resolve(__dirname, '../res'), path.resolve(__dirname, '../dist/res'), { recursive: true, force: true });
}

copyStatic().catch(console.error);
