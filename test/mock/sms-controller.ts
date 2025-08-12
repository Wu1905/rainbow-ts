import { app } from "@/base/utils/controller-utils";
import { logger } from "@/base/utils/logger-utils";
import { nowStr } from "@/base/utils/time-utils";
import { BusiCode } from "@/sms/constant/sms-constant";
import { insertSmsRecord } from "@test/dao/sms-record-dao";
/**
 * 业务系统的回调接口
 */
app.post<{
  Body: Record<string, any>,
}>('/sms/shanying', async (req, res) => {
  logger.info(`[${nowStr()}] [shanying 测试回调] ${JSON.stringify(req.body)}`)
  // 解析请求体中的数据
  const raw = req.body
  if (!raw?.result_list || !Array.isArray(raw.result_list)) {
    logger.error("result_list is not array")
    return "0"
  }
  for (const item of raw.result_list) {
    const phone = item.mobile
    const success = item.arrival_status === "ARRIVAL_SUCCESS";
    const other = item
    await insertSmsRecord("ShanYing", phone, success, other)
  }
  return "0"
})

app.post('/sms/yimiao', {
  config: {
    rawBody: true
  }, handler: async (req, res) => {
    logger.info(`[${nowStr()}] [yimiao 测试回调] ${req.body}`)

    const ct = req.headers['content-type'] || ""
    let raw: string;
    if (ct.startsWith("text/plain")) {
      if (typeof (req.body) !== "string") {
        logger.error("/sms/yimiao 请求体不是字符串: %s", req.body)
        return "0"
      }
      raw = req.body
    } else if (ct.startsWith("application/octet-stream")) {
      if (!Buffer.isBuffer(req.body)) {
        logger.error("/sms/yimiao 请求体不是buffer: %s", req.body)
        return "0"
      }
      raw = req.body.toString("utf-8")
    } else {
      logger.error("/sms/yimiao 请求体无法解析")
      return "0"
    }
    const arr = raw.split("|")
    if (arr.length === 0) {
      logger.error("/sms/yimiao 请求体不是字符串: %s", raw)
      return "0"
    }
    for (const item of arr) {
      const properties = item.split(",")
      const phone = properties[2]
      const success = properties[3] === "DELIVRD"
      const other = {
        body: item
      }
      try {
        await insertSmsRecord("YiMiao", phone, success, other)
      }catch(err){
        logger.error("/sms/yimiao 插入失败: %s", err)
      }
    }
    return "0"
  }
})

/**
 * 业务系统的回调接口
 */
app.post<{
  Body: Record<string, any>,
}>('/sms/busiCb', async (req, res) => {
  return {
    code: BusiCode.SUCCESS,
    msg: "OK"
  }
})
