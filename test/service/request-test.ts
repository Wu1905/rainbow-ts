import { httpReq } from '@/base/utils/request-utils';

async function doRequest(): Promise<number> {
  const start = Date.now();
  const res = await httpReq('http://192.168.31.23:4001/sms/send', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': '*/*',
      'Host': '192.168.31.23:4001',
      'Connection': 'keep-alive',
    },
    data: JSON.stringify({
      taskInfoList: [
        {
          phone: "15712345678",
          country: "CN",
          templateCode: "YiMiao:cuishou:1",
          templateData: {
            name: "某某先生",
            appName: "金融钱包",
            overdueAmount: "1000",
            overdueDay: "12"
          }
        }
      ],
      callbackUrl: "http://localhost:4002/sms/busiCb",
      callbackAuth: {
        headers: {
          Auth: "123456"
        }
      }
    }),
  });
  const end = Date.now();
  const duration = end - start;
  return duration;
}

async function main() {
  const totalRequests = 100;
  const results: Promise<number>[] = [];
  const durations:number[] = []

  for (let i = 0; i < totalRequests; i += 1) {
    // 一批并发执行
    results.push(doRequest());
    const _durations = await Promise.all(results);
    durations.push(..._durations);
  }
  const sum = durations.reduce((a, b) => a + b, 0);
  console.log(`Average response time: ${(sum / durations.length).toFixed(2)} ms`);
}

main().catch(console.error);
