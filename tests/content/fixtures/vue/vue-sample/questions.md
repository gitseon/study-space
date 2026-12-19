## question: vue-sample-q01
```json
{
  "title": "클릭 뒤 화면에 보이는 값",
  "topics": ["template"],
  "tags": ["event-handling"],
  "group": "template",
  "type": "mc",
  "revision": 1,
  "sourceRefs": ["VUE-L02 이벤트 처리 p.1"],
  "difficulty": 1,
  "verification": "run",
  "correctChoiceId": "b"
}
```
### stem
다음 컴포넌트에서 버튼을 두 번 누른 직후 `<p>`에 보이는 값은?

```vue
<script setup>
import { ref } from 'vue'
const count = ref(0)
</script>
<template>
  <button @click="count++">+</button>
  <p>{{ count }}</p>
</template>
```
### choice: a
0
### choice: b
2
### choice: c
1
### choice: d
화면에 아무것도 나오지 않는다

## question: vue-sample-q02
```json
{
  "title": "이벤트 단축 표기",
  "topics": ["template"],
  "tags": ["event-handling"],
  "group": "template",
  "type": "short",
  "revision": 1,
  "sourceRefs": ["VUE-L02 이벤트 처리 p.1"],
  "difficulty": 1,
  "verification": "review",
  "acceptedAnswers": ["@", "v-on:"],
  "normalization": "trim"
}
```
### stem
`v-on:click` 디렉티브를 줄여 쓸 때 `v-on:` 대신 쓰는 한 글자 기호는?

## question: vue-sample-q03
```json
{
  "title": "자식 값 변경 요청의 흐름",
  "topics": ["component"],
  "tags": ["emit-event"],
  "group": "component",
  "type": "essay",
  "revision": 1,
  "sourceRefs": ["VUE-L04 이벤트 p.1"],
  "difficulty": 3,
  "verification": "review",
  "modelAnswer": "자식이 emit으로 이벤트를 보내고 부모가 처리해 상태를 바꾼 뒤 props로 다시 내려준다.",
  "rubric": [
    {"id": "r1", "points": 2, "criterion": "자식이 이벤트로 요청한다"},
    {"id": "r2", "points": 3, "criterion": "부모가 상태를 바꾼다"}
  ]
}
```
### stem
자식이 부모의 값을 바꾸고 싶을 때 거치는 흐름을 설명하시오.
