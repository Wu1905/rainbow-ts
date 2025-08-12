

export function regDemo1() {
  const reg = "(?<extension>\\w+),(?<msgId>\\w+),(?<mobile>\\w+),(?<status>\\w+),(?<time>\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}),(?<price>\\d+(?:\\.\\d+)?)"
  const dataStr = "123,2,1762532xxxx,DELIVRD,2021-12-23 01:02:03,0.2|123,2,17862532xxxx,DELIVRD,2021-12-23 01:02:03,0.1"
  const matchers = [...dataStr.matchAll(new RegExp(reg, "g"))]
  const data = matchers.map(m => m.groups)
  console.log(data)
}