import { RequestOptions } from '@/types/base/utils/request-utils';
import { request } from 'undici'; // 假设你用的是 undici
import { logger } from '@/base/utils/logger-utils';

export async function httpReq(url: string, options: RequestOptions = {}) {
  const method = options.method || 'GET';
  const headers = options.headers || {};
  const retry = options.retry ?? 0;
  const retryDelay = options.retryDelay ?? 500;

  // 处理 URL 查询参数
  if (options.params) {
    const urlObj = new URL(url);
    for (const [key, value] of Object.entries(options.params)) {
      if (value !== undefined && value !== null) {
        urlObj.searchParams.set(key, String(value));
      }
    }
    url = urlObj.toString();
  }

  let body: string | undefined;

  if (options.data !== undefined && options.data !== null) {
    const contentType = headers['Content-Type']?.toLowerCase() || 'application/json';

    if (typeof options.data === 'string') {
      // 字符串直接作为 body，不再编码
      body = options.data;
    } else if (contentType.includes('application/x-www-form-urlencoded')) {
      let formData = {}
      for (const [key, value] of Object.entries(options.data)) {
        formData[key] = typeof (value) === 'object' ? JSON.stringify(value) : String(value)
      }
      body = new URLSearchParams(formData).toString();
    } else if (contentType.includes('application/json')) {
      body = JSON.stringify(options.data);
    } else {
      // 默认兜底为 JSON
      body = JSON.stringify(options.data);
      headers['Content-Type'] = 'application/json';
    }

    headers['Content-Length'] = Buffer.byteLength(body).toString();
    if (!headers['Content-Type']) {
      headers['Content-Type'] = 'application/json'; // fallback
    }
  }

  let attempt = 0
  while (true) {
    try {
      const { statusCode, body: resBody } = await request(url, {
        method,
        headers,
        body,
      });
      const text = await resBody.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch {
        data = text;
      }
      if (statusCode >= 200 && statusCode < 300) {
        return { status: statusCode, data };
      } else {
        throw { status: statusCode, data };
      }
    } catch (err) {
      if (attempt < retry) {
        logger.warn("请求失败,url:%s,当前重试剩余次数:%s,正在重试... ", url, retry - attempt);
        await new Promise(resolve => setTimeout(resolve, retryDelay));
        attempt++;
      } else {
        throw err;
      }
    }
  }
}