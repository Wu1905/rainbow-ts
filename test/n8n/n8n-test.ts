import { request } from 'undici';
import pLimit from 'p-limit';

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function runLoadTest(config: {
  url: string;
  durationSeconds: number;
  requestsPerSecond: number;
  requestInit?: {
    body?: string;
    headers?: Record<string, string>;
  };
}) {
  const { url, durationSeconds, requestsPerSecond, requestInit } = config;

  let successCount = 0;
  let failCount = 0;
  let totalTime = 0;
  let minTime = Infinity;
  let maxTime = 0;

  const totalRequests = durationSeconds * requestsPerSecond;
  const limit = pLimit(requestsPerSecond); // 限制最大并发为每秒数

  console.log(`🚀 开始压测: ${url}`);
  console.log(`持续时间: ${durationSeconds}s，每秒请求: ${requestsPerSecond}`);
  console.log(`总请求数: ${totalRequests}`);
  console.log('===================================');

  const allTasks: Promise<void>[] = [];

  for (let sec = 0; sec < durationSeconds; sec++) {
    for (let i = 0; i < requestsPerSecond; i++) {
      const task = limit(async () => {
        const start = Date.now();
        try {
          const res = await request(url, {
            method: 'POST',
            body: requestInit?.body || "",
            headers: {
              'Content-Type': 'application/json',
              ...(requestInit?.headers || {}),
            },
          });

          const ms = Date.now() - start;
          if (res.statusCode >= 200 && res.statusCode < 300) {
            successCount++;
            totalTime += ms;
            minTime = Math.min(minTime, ms);
            maxTime = Math.max(maxTime, ms);
          } else {
            failCount++;
          }
        } catch (err) {
          console.log('请求失败err:' + err)
          failCount++;
        }
      });

      allTasks.push(task);
    }

    await sleep(1000); // 等待当前秒完成，再进行下一秒
  }

  await Promise.all(allTasks); // 等所有任务完成

  const total = successCount + failCount;
  const avgTime = successCount ? totalTime / successCount : 0;

  console.log('\n✅ 压测完成！');
  console.log(`总请求数: ${total}`);
  console.log(`成功数:   ${successCount}`);
  console.log(`失败数:   ${failCount}`);
  console.log(`平均响应: ${avgTime.toFixed(2)} ms`);
  console.log(`最快响应: ${minTime === Infinity ? 0 : minTime} ms`);
  console.log(`最慢响应: ${maxTime} ms`);
  console.log('===================================');
}



export async function n8nStressTest() {
  // const url = 'http://192.168.31.23:5678/webhook/a211954b-984e-4416-8bdd-b16e64ff0c04';
  const url = 'http://192.168.31.201:4001/sms/test';
  const durationSeconds = 5; // 每阶段压测持续时间（建议调小以加快测试）
  const minRPS = 1000;
  const step = 1000;
  const maxRPS = 10000;

  for (let rps = minRPS; rps <= maxRPS; rps += step) {
    console.log(`\n===============开始 ${rps} RPS 压测===============`);
    await sleep(1000); // 每阶段间隔 1 秒
    await runLoadTest({
      url,
      durationSeconds,
      requestsPerSecond: rps,
      requestInit: {
        body: JSON.stringify({ test: `n8n step load test ${rps}rps` }),
      },
    });
  }

  console.log('\n🎉 所有阶段压测完成');
}
