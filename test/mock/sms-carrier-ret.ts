import { app } from "@/base/utils/controller-utils"
import { logger } from "@/base/utils/logger-utils"
import { generateRandomString } from "@/base/utils/random-utils"
import { httpReq } from "@/base/utils/request-utils"
import { nowStr } from "@/base/utils/time-utils"
import { QpsMonitor } from "@/base/utils/statistics-utils"

const monitor = new QpsMonitor()
/**
 * 悦城接口mock
 */
app.post<{
  Body: Record<string, any>,
}>('/sms/YueCheng', async (req, res) => {
  monitor.addRequest()
  const uid = generateRandomString()
  res.send(JSON.stringify({
    "code": "00000",
    "desc": "提交成功",
    "result": [
      {
        "status": "00000",
        "phone": req.body.phone,
        "desc": "提交成功",
        "uid": uid
      }
    ]
  }))
  // 30% 的概率成功
  logger.info("[发送短信mock接口] [qps %s] 接收到请求:%s,生成uid:%s", monitor.getQps(), JSON.stringify(req.body), uid)
  setTimeout(() => {
    const randBit = Math.random() >= 0.3 ? 0 : 2
    logger.info("[发送短信mock接口] 正在假装回调,生成uid:%s, mock是否成功:%s", uid, randBit === 0)
    // 调用回调接口
    httpReq(req.body.callbackUrl, {
      method: 'POST',
      data: [
        {
          "appkey": "test",
          "desc": "DELIVRD",
          "phone": req.body.phone,
          "report_time": nowStr("YYYY-MM-DD HH:mm:ss"),
          "status": randBit + "",
          "uid": uid
        }
      ]
    }).then().catch(err => {
      logger.info(err)
    })
  }, 2000)
})

/**
 * 创瑞接口mock
 */
app.register(async (routeScopedApp) => {
  await routeScopedApp.register(import("@fastify/formbody"))
  routeScopedApp.post<{
    Body: Record<string, any>,
  }>("/sms/ChuangRui", async (req, res) => {
    monitor.addRequest()
    const uid = generateRandomString()
    res.send(JSON.stringify({
      "code": "0",
      "msg": "SUCCESS",
      "batchId": uid
    }))
    // 30% 的概率成功
    logger.info("[发送短信mock接口] [qps %s] 接收到请求:%s,生成uid:%s", monitor.getQps(), JSON.stringify(req.body), uid)
    setTimeout(() => {
      const randBit = Math.random() >= 0.3 ? 0 : 2
      logger.info("[发送短信mock接口] 正在假装回调,生成uid:%s, mock是否成功:%s", uid, randBit === 0)
      let phone = ""
      if (req.body?.data) {
        req.body.data = JSON.parse(req.body?.data)
        phone = Object.keys(req.body?.data)[0]
      }
      // 调用回调接口
      httpReq(req.body?.callbackUrl, {
        method: 'POST',
        data: {
          "smUuid": generateRandomString(),
          "mobile": phone,
          "batchId": uid,
          "deliverResult": randBit === 0 ? "DELIVRD" : "",
          "deliverTime": nowStr("YYYY-MM-DD HH:mm:ss")
        }
      }).then().catch(err => {
        logger.info(err)
      })
    }, 2000)
  })
})

app.post<{
  Body: Record<string, any>,
}>('/sms/ShanYing', async (req, res) => {
  monitor.addRequest()
  const uid = generateRandomString()
  res.send(JSON.stringify({
    "success": true,
    "reason_code": "",
    "reason_desc": "",
    "data": {
      "task_id": generateRandomString(),
      "result_list": [
        {
          mobile: req.body.mobile,
          message_id: uid,
        }
      ],
    }
  }))
  // 30% 的概率成功
  logger.info("[发送短信mock接口] [qps %s] 接收到请求:%s,生成uid:%s", monitor.getQps(), JSON.stringify(req.body), uid)
  setTimeout(() => {
    const randBit = Math.random() >= 0.3 ? 0 : 2
    logger.info("[发送短信mock接口] 正在假装回调,生成uid:%s, mock是否成功:%s", uid, randBit === 0)
    // 调用回调接口
    httpReq(req.body.callbackUrl, {
      method: 'POST',
      data: {
        "task_id": 5306681483707679839,
        "result_list": [
          {
            "mobile": req.body.mobile,
            "message_id": uid,
            "arrival_status": randBit === 0 ? "ARRIVAL_SUCCESS" : "ARRIVAL_FAIL",
            "error": "错误描述",
            "arrival_time": nowStr("YYYY-MM-DD HH:mm:ss")
          }
        ]
      }
    }
    ).then().catch(err => {
      logger.info(err)
    })
  }, 2000)
})

/**
 * 一淼短信mock
 */
app.register(async (routeScopedApp) => {
  await routeScopedApp.register(import("@fastify/formbody"))
  routeScopedApp.post<{
    Body: Record<string, any>,
  }>("/sms/YiMiao", async (req, res) => {
    monitor.addRequest()
    const uid = generateRandomString()
    const black = Math.random() >= 0.9 ? true : false
    const mobile = req.body.params.split(",")[0]
    if (black) {
      logger.info("[发送短信mock接口] [qps %s] 接收到请求:%s,生成uid:%s,模拟黑名单", monitor.getQps(), JSON.stringify(req.body), uid)
      res.send(JSON.stringify({
        code: 0,
        msg: "success",
        msg_id: uid,
        failed_dat: {
          [mobile]: "WL:CWHM"
        }
      }))
    } else {
      res.send(JSON.stringify({
        code: 0,
        msg: "success",
        msg_id: uid,
      }))
      // 30% 的概率成功
      logger.info("[发送短信mock接口] [qps %s] 接收到请求:%s,生成uid:%s", monitor.getQps(), JSON.stringify(req.body), uid)
      setTimeout(() => {
        const randBit = Math.random() >= 0.3 ? 0 : 2
        logger.info("[发送短信mock接口] 正在假装回调,生成uid:%s, mock是否成功:%s", uid, randBit === 0)
        // 调用回调接口
        httpReq(req.body.callbackUrl, {
          method: 'POST',
          data: `1234,${uid},${mobile},DELIVRD,${nowStr("YYYY-MM-DD HH:mm:ss")},0.1`,
          headers: {
            "Content-Type": "text/plain"
          }
        }).then().catch(err => {
          logger.info(err)
        })
      }, 2000)
    }
  })
})