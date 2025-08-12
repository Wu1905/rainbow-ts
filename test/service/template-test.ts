import { renderTemplate } from "@/base/utils/template-utils";

export function test1() {
  const result = renderTemplate(`[{{each $data}}
  {
    "msg": "{{ $value.desc }}",
    "phone": "{{ $value.phone }}",
    "status": {{ $value.status == '0' ? 1 : 0 }},
    "msgId": "{{ $value.uid }}"
  }{{if $index !== ($data.length - 1)}},{{/if}}{{/each}}
]`, [{
    "appkey": "huoguo",
    "desc": "DELIVRD",
    "phone": "15200000006",
    "report_time": "2018-03-15 01:01:46",
    "status": "0",
    "uid": "4HArMqgZ1rpqJkgg"
  }])

  console.log(result)
  console.log(JSON.parse(result))

}