import "@/base/utils/env"
import { logger } from "@/base/utils/logger-utils"
// 重要组件
import "@/app"
// 事件初始化
import "@/sms/event/sms-task"

async function init() {
  process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  });
}

init().then()
logger.info("sms ready")