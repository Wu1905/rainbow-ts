import { httpReq } from "@/base/utils/request-utils"
import { logger } from '@/base/utils/logger-utils';

/**
 * 发送飞书通知
 * @returns
 */
export async function sendFeishuNotify(
  req: Record<string, any>,
  title: string,
  url?: string
): Promise<{
  code: number;
  message: string;
}> {
  const result = Object.keys(req).reduce((acc, key) => {
    const value = req[key];
    return acc + `**${key}: **${value}\n`;
  }, '');
  const sendDate = {
    msg_type: 'interactive',
    card: {
      elements: [
        {
          tag: 'div',
          text: {
            content: result,
            tag: 'lark_md',
          },
        },
      ],
      header: {
        title: {
          content: title,
          tag: 'plain_text',
        },
      },
    },
  };
  url = url || process.env.FEISHU_SERVER || "";
  if (!url) {
    throw new Error("飞书通知地址为空")
  }
  logger.info(`飞书通知入参,sendDate---${JSON.stringify(sendDate)},url---${url}`);
  const res = await httpReq(url, {
    data: sendDate,
  });
  return res.data;
}
