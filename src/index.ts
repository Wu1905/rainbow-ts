import "@/base/utils/env"
import { logger } from "@/base/utils/logger-utils"
import { globalScheduler } from "./base/timer/global-timer";
// 重要组件
import "@/app"

async function init() {
  process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  });

  // 30分钟执行一次
  globalScheduler.setInterval(() => {
    logger.info("定时器执行")
  }, 30 * 60 * 1000)
}

init().then()
logger.info("rainbow-ts start")