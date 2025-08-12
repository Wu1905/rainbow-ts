import path from "path"
process.env.LOG_PATH = path.join(__dirname, "../logs/test.log")
import "@/base/utils/env"
import { regDemo1 } from "./service/reg-test";
import { logger } from "@/base/utils/logger-utils";

// 重要组件
import "@test/app"

async function init() {
  process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  });

  // regDemo1()
}

init().then()
logger.info("test app ok.")