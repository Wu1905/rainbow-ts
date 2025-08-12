import path from "path"
import fs from "fs"
export const proPath = process.cwd()
require('dotenv').config({ path: path.join(proPath, ".env") });
// 判断配置文件是否存在
console.log(`当前环境:${process.env.NODE_ENV}`)
let envPath = path.join(proPath, `.env.${process.env.NODE_ENV}`)
if (fs.existsSync(envPath)) {
  require('dotenv').config({ path: envPath });
} else {
  console.log(`当前环境的配置文件不存在,正在加载.env.base`)
  require('dotenv').config({ path: path.join(proPath, `.env.base`) });
}
if (!process.env.HTTPS_DIR) {
  process.env.HTTPS_DIR = path.join(proPath, `https`)
}