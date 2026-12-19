## question: vue-01-q01
```json
{
  "title": "마운트 대상 요소와 앱의 시작 지점",
  "topics": [
    "foundation"
  ],
  "tags": [
    "app-entry"
  ],
  "group": "foundation",
  "type": "mc",
  "revision": 1,
  "sourceRefs": [
    "VUE-L01 SPA와 Vite p.41-42"
  ],
  "difficulty": 1,
  "verification": "run",
  "correctChoiceId": "a"
}
```
### stem
Vite로 만든 Vue 프로젝트의 진입 파일이 다음과 같다. `index.html`의 `<body>`에는 `<div id="app"></div>`가 있다. 이 코드가 실행될 때 `App.vue`의 화면이 그려지는 위치는?

```js
import { createApp } from 'vue'
import App from './App.vue'

createApp(App).mount('#app')
```
### choice: a
`index.html`에서 `id`가 `app`인 `div` 요소의 안쪽
### choice: b
`index.html`의 `<head>` 안쪽에 새로 만든 요소
### choice: c
`src/assets` 폴더에 있는 정적 HTML 파일의 안쪽
### choice: d
`vite.config.js`에 적어 둔 루트 요소의 안쪽

## question: vue-01-q02
```json
{
  "title": "scoped 스타일이 자식 컴포넌트에 미치는 범위",
  "topics": [
    "foundation"
  ],
  "tags": [
    "sfc-structure"
  ],
  "group": "foundation",
  "type": "mc",
  "revision": 1,
  "sourceRefs": [
    "VUE-L04 SFC 구성 p.9",
    "VUE-L04 SFC 구성 p.21"
  ],
  "difficulty": 2,
  "verification": "run",
  "correctChoiceId": "b"
}
```
### stem
다음 부모 `App.vue`의 `<style scoped>`에 있는 `div` 규칙이 적용되는 범위는? 자식 `Child.vue`의 템플릿은 `div` 안에 `div`가 하나 더 있는 구조이다.

```vue
<script setup>
import Child from './Child.vue'
</script>
<template>
  <div>
    <Child />
  </div>
</template>
<style scoped>
div {
  color: blue;
}
</style>
```

```vue
<template>
  <div>
    <div>내용</div>
  </div>
</template>
```
### choice: a
`App`의 `div`에만 적용되고 `Child`의 `div`에는 적용되지 않는다
### choice: b
`App`의 `div`와 `Child`의 바깥쪽 `div`에만 적용된다
### choice: c
`App`과 `Child`의 모든 `div`에 적용된다
### choice: d
`Child`의 두 `div`에만 적용되고 `App`의 `div`에는 적용되지 않는다

## question: vue-01-q03
```json
{
  "title": "템플릿 보간식으로 쓸 수 있는 표현",
  "topics": [
    "template"
  ],
  "tags": [
    "interpolation-binding"
  ],
  "group": "template",
  "type": "mc",
  "revision": 1,
  "sourceRefs": [
    "VUE-L02 템플릿 문법 p.13"
  ],
  "difficulty": 2,
  "verification": "run",
  "correctChoiceId": "c"
}
```
### stem
`<script setup>`에서 `const message = ref('Hi')`와 `const ok = ref(true)`를 선언했다. 템플릿의 `<p>` 안에 다음 보간식을 각각 넣었을 때 오류 없이 `Hi`를 화면에 출력하는 것은?
### choice: a
`{{ if (ok) { message } }}`
### choice: b
`{{ let text = message }}`
### choice: c
`{{ ok ? message : 'NO' }}`
### choice: d
`{{ message.value }}`

## question: vue-01-q04
```json
{
  "title": "이벤트 전파를 막는 수식어",
  "topics": [
    "template"
  ],
  "tags": [
    "event-handling"
  ],
  "group": "template",
  "type": "mc",
  "revision": 1,
  "sourceRefs": [
    "VUE-L02 이벤트 처리 p.31"
  ],
  "difficulty": 2,
  "verification": "run",
  "correctChoiceId": "b"
}
```
### stem
다음 컴포넌트에서 사용자가 `go` 버튼을 한 번 누르고 화면이 갱신된 직후 `<p>`에 표시되는 내용은?

```vue
<script setup>
import { ref } from 'vue'
const log = ref([])
</script>
<template>
  <div @click="log.push('div')">
    <button
      @click.stop="log.push('btn')"
    >
      go
    </button>
  </div>
  <p>{{ log.join(',') }}</p>
</template>
```
### choice: a
`div`만 표시된다
### choice: b
`btn`만 표시된다
### choice: c
`btn,div`가 표시된다
### choice: d
`div,btn`이 표시된다

## question: vue-01-q05
```json
{
  "title": "체크박스 배열 바인딩의 값 순서",
  "topics": [
    "template"
  ],
  "tags": [
    "v-model-form"
  ],
  "group": "template",
  "type": "mc",
  "revision": 1,
  "sourceRefs": [
    "VUE-L02 폼 입력 바인딩 p.39"
  ],
  "difficulty": 2,
  "verification": "run",
  "correctChoiceId": "b"
}
```
### stem
다음 컴포넌트에서 사용자가 `Bella` 체크박스를 먼저 선택하고 이어서 `Alice` 체크박스를 선택했다. 화면이 갱신된 뒤 `<p>`에 표시되는 내용은?

```vue
<script setup>
import { ref } from 'vue'
const names = ref([])
</script>
<template>
  <input type="checkbox"
    value="Alice" v-model="names" />
  <input type="checkbox"
    value="Bella" v-model="names" />
  <p>{{ names.join(',') }}</p>
</template>
```
### choice: a
`Alice,Bella`가 표시된다
### choice: b
`Bella,Alice`가 표시된다
### choice: c
`Bella`만 표시된다
### choice: d
`Alice`만 표시된다

## question: vue-01-q06
```json
{
  "title": "인자 없는 v-bind의 렌더링 결과",
  "topics": [
    "template"
  ],
  "tags": [
    "directive-choice"
  ],
  "group": "template",
  "type": "mc",
  "revision": 1,
  "sourceRefs": [
    "VUE-L02 동적 데이터 바인딩 p.19"
  ],
  "difficulty": 2,
  "verification": "run",
  "correctChoiceId": "a"
}
```
### stem
다음 컴포넌트가 렌더링한 `div`의 HTML로 알맞은 것은?

```vue
<script setup>
import { ref } from 'vue'
const attrs = ref({
  id: 'box',
  title: 'hello'
})
</script>
<template>
  <div v-bind="attrs">A</div>
</template>
```
### choice: a
`<div id="box" title="hello">A</div>`
### choice: b
`<div attrs="[object Object]">A</div>`
### choice: c
`<div id="attrs" title="attrs">A</div>`
### choice: d
`<div v-bind="attrs">A</div>`

## question: vue-01-q07
```json
{
  "title": "객체 안에 담긴 ref의 템플릿 풀림",
  "topics": [
    "reactivity"
  ],
  "tags": [
    "ref-reactive"
  ],
  "group": "reactivity",
  "type": "mc",
  "revision": 1,
  "sourceRefs": [
    "VUE-L01 반응성과 ref p.22-23"
  ],
  "difficulty": 3,
  "verification": "run",
  "correctChoiceId": "a"
}
```
### stem
다음 컴포넌트가 화면에 표시하는 `<p>`의 내용은? Vue 3.5를 기준으로 한다.

```vue
<script setup>
import { ref } from 'vue'
const cart = { count: ref(1) }
</script>
<template>
  <p>{{ cart.count + 1 }}</p>
</template>
```
### choice: a
`[object Object]1`이 표시된다
### choice: b
ref 값이 풀려 `2`가 표시된다
### choice: c
숫자가 아니어서 `NaN`이 표시된다
### choice: d
`count`의 값 그대로 `1`이 표시된다

## question: vue-01-q08
```json
{
  "title": "계산 속성의 캐시와 재계산 횟수",
  "topics": [
    "reactivity"
  ],
  "tags": [
    "computed-cache"
  ],
  "group": "reactivity",
  "type": "mc",
  "revision": 1,
  "sourceRefs": [
    "VUE-L03 계산 속성 p.7-8"
  ],
  "difficulty": 3,
  "verification": "run",
  "correctChoiceId": "c"
}
```
### stem
다음 컴포넌트를 마운트한 뒤 `o` 버튼을 한 번 누르고 화면 갱신을 기다린 다음 `n` 버튼을 한 번 누르고 다시 기다렸다. 콘솔에 `compute`가 출력된 총 횟수는?

```vue
<script setup>
import { ref, computed } from 'vue'
const n = ref(1)
const other = ref(0)
const double = computed(() => {
  console.log('compute')
  return n.value * 2
})
</script>
<template>
  <p>{{ double }} / {{ double }}</p>
  <button @click="other++">o</button>
  <button @click="n++">n</button>
</template>
```
### choice: a
처음 한 번뿐이다. 값은 처음 계산한 뒤 고정된다
### choice: b
세 번이다. 버튼을 누를 때마다 다시 계산된다
### choice: c
처음 렌더링 때 한 번과 `n`이 바뀐 뒤 한 번을 합쳐 두 번이다
### choice: d
네 번이다. 템플릿에서 쓴 곳마다 계산된다

## question: vue-01-q09
```json
{
  "title": "watch의 immediate 옵션과 콜백 인자",
  "topics": [
    "reactivity"
  ],
  "tags": [
    "watch-effect"
  ],
  "group": "reactivity",
  "type": "mc",
  "revision": 1,
  "sourceRefs": [
    "VUE-L03 감시자 p.29-34"
  ],
  "difficulty": 3,
  "verification": "run",
  "correctChoiceId": "d"
}
```
### stem
다음 컴포넌트를 마운트한 직후 `+` 버튼을 한 번 눌렀고 화면 갱신까지 기다렸다. `<p>`에 표시되는 내용은? `${o}`는 이전 값이고 `${n}`은 새 값이다.

```vue
<script setup>
import { ref, watch } from 'vue'
const count = ref(0)
const log = ref([])
watch(count, (n, o) => {
  log.value.push(`${o}->${n}`)
}, { immediate: true })
function inc() {
  count.value++
  count.value++
}
</script>
<template>
  <button @click="inc">+</button>
  <p>{{ log.join(' ') }}</p>
</template>
```
### choice: a
`undefined->0 0->1 1->2`
### choice: b
`undefined->0 0->1`
### choice: c
`undefined->0 1->2`
### choice: d
`undefined->0 0->2`

## question: vue-01-q10
```json
{
  "title": "key로 식별한 목록의 DOM 재사용",
  "topics": [
    "reactivity"
  ],
  "tags": [
    "list-render-key"
  ],
  "group": "reactivity",
  "type": "mc",
  "revision": 1,
  "sourceRefs": [
    "VUE-L03 목록 렌더링 p.21-22"
  ],
  "difficulty": 3,
  "verification": "run",
  "correctChoiceId": "a"
}
```
### stem
다음 컴포넌트에서 `A` 줄의 입력칸에 `x`를 입력한 뒤 `add` 버튼을 눌렀다. 화면 갱신이 끝났을 때 `x`가 들어 있는 입력칸이 속한 줄은?

```vue
<script setup>
import { ref } from 'vue'
const items = ref([
  { id: 1, name: 'A' },
  { id: 2, name: 'B' }
])
function addFirst() {
  items.value.unshift(
    { id: 3, name: 'C' }
  )
}
</script>
<template>
  <ul>
    <li
      v-for="item in items"
      :key="item.id"
    >
      {{ item.name }}
      <input />
    </li>
  </ul>
  <button @click="addFirst">
    add
  </button>
</template>
```
### choice: a
`A` 줄이며 이제 두 번째 줄이다
### choice: b
`C` 줄이며 새로 생긴 맨 앞 줄이다
### choice: c
`B` 줄이며 맨 아래 줄이다
### choice: d
어느 줄에도 없으며 입력칸이 모두 새로 만들어진다

## question: vue-01-q11
```json
{
  "title": "자식이 props를 직접 바꾸려 할 때",
  "topics": [
    "component"
  ],
  "tags": [
    "props-oneway"
  ],
  "group": "component",
  "type": "mc",
  "revision": 1,
  "sourceRefs": [
    "VUE-L04 props p.27"
  ],
  "difficulty": 2,
  "verification": "run",
  "correctChoiceId": "b"
}
```
### stem
다음 두 컴포넌트에서 사용자가 버튼을 한 번 눌렀다. 개발 모드에서 일어나는 일로 알맞은 것은?

```vue
<script setup>
import { ref } from 'vue'
import Child from './Child.vue'
const n = ref(1)
</script>
<template>
  <Child :count="n" />
</template>
```

```vue
<script setup>
const props = defineProps(['count'])
function up() {
  props.count++
}
</script>
<template>
  <button @click="up">
    {{ count }}
  </button>
</template>
```
### choice: a
버튼의 값이 `2`가 되고 부모의 `n`도 `2`가 된다
### choice: b
버튼의 값은 `1` 그대로이고 읽기 전용이라는 경고가 출력된다
### choice: c
버튼의 값만 `2`가 되고 부모의 `n`은 `1`로 남는다
### choice: d
아무 일도 없고 경고도 출력되지 않는다

## question: vue-01-q12
```json
{
  "title": "자식이 보낸 이벤트 값을 부모가 처리하는 흐름",
  "topics": [
    "component"
  ],
  "tags": [
    "emit-event"
  ],
  "group": "component",
  "type": "mc",
  "revision": 1,
  "sourceRefs": [
    "VUE-L04 이벤트 p.37-39",
    "VUE-L04 props p.27"
  ],
  "difficulty": 2,
  "verification": "run",
  "correctChoiceId": "d"
}
```
### stem
다음 두 컴포넌트에서 사용자가 `+` 버튼을 두 번 눌렀다. 화면이 갱신된 뒤 `<p>`에 표시되는 값은?

```vue
<script setup>
import { ref } from 'vue'
import Step from './Step.vue'
const total = ref(0)
</script>
<template>
  <Step
    :size="3"
    @add="total += $event"
  />
  <p>{{ total }}</p>
</template>
```

```vue
<script setup>
defineProps(['size'])
const emit = defineEmits(['add'])
</script>
<template>
  <button @click="emit('add', size)">
    +
  </button>
</template>
```
### choice: a
`0`이 유지된다. 이벤트가 부모 상태를 바꾸지 못한다
### choice: b
`3`이 표시된다. 두 번째 이벤트는 무시된다
### choice: c
`2`가 표시된다. 이벤트는 횟수만 전달한다
### choice: d
`6`이 표시된다. 보낸 값을 부모가 더한다

## question: vue-01-q13
```json
{
  "title": "provide한 ref를 하위에서 inject할 때",
  "topics": [
    "component"
  ],
  "tags": [
    "provide-inject"
  ],
  "group": "component",
  "type": "mc",
  "revision": 1,
  "sourceRefs": [
    "VUE-L05 provide와 inject p.8-11"
  ],
  "difficulty": 2,
  "verification": "run",
  "correctChoiceId": "b"
}
```
### stem
`App`은 `Mid`를 렌더링하고 `Mid`는 `<Deep />`만 렌더링한다. 아래 `App`과 `Deep`에서 사용자가 `en` 버튼을 누른 뒤 화면이 갱신되었을 때 `Deep`의 `<p>`에 표시되는 값은?

```vue
<script setup>
import { ref, provide } from 'vue'
import Mid from './Mid.vue'
const lang = ref('ko')
provide('lang', lang)
</script>
<template>
  <button @click="lang = 'en'">
    en
  </button>
  <Mid />
</template>
```

```vue
<script setup>
import { inject } from 'vue'
const lang = inject('lang')
</script>
<template>
  <p>{{ lang }}</p>
</template>
```
### choice: a
`ko`로 남는다. `inject`는 값의 복사본을 받는다
### choice: b
`en`으로 바뀐다. 주입받은 값이 같은 `ref`이다
### choice: c
`ko`로 남는다. 중간 컴포넌트가 props로 받지 않았다
### choice: d
아무것도 표시되지 않는다. 중간 컴포넌트에서 주입이 끊긴다

## question: vue-01-q14
```json
{
  "title": "슬롯 내용이 계산되는 범위",
  "topics": [
    "component"
  ],
  "tags": [
    "slot-scope"
  ],
  "group": "component",
  "type": "mc",
  "revision": 1,
  "sourceRefs": [
    "VUE-L05 슬롯 p.16-18"
  ],
  "difficulty": 3,
  "verification": "run",
  "correctChoiceId": "b"
}
```
### stem
다음 두 컴포넌트에서 `Card`의 `<div>`에 화면에 표시되는 값은?

```vue
<script setup>
const label = 'child'
</script>
<template>
  <div><slot /></div>
</template>
```

```vue
<script setup>
import Card from './Card.vue'
const label = 'parent'
</script>
<template>
  <Card>{{ label }}</Card>
</template>
```
### choice: a
`child`이며 슬롯이 놓인 자식의 변수를 쓴다
### choice: b
`parent`이며 슬롯 내용은 부모 범위에서 계산된다
### choice: c
`parent child`이며 두 컴포넌트의 값이 함께 나온다
### choice: d
아무것도 표시되지 않으며 슬롯에서는 변수를 쓸 수 없다

## question: vue-01-q15
```json
{
  "title": "경로 파라미터와 쿼리의 값",
  "topics": [
    "router"
  ],
  "tags": [
    "params-query"
  ],
  "group": "router",
  "type": "mc",
  "revision": 1,
  "sourceRefs": [
    "VUE-L06 라우트 설정 p.21-22"
  ],
  "difficulty": 2,
  "verification": "run",
  "correctChoiceId": "d"
}
```
### stem
다음 라우트 설정에서 `router.push` 이동이 끝난 뒤 현재 경로 정보의 `route.params.id`와 `route.query.tab` 값은?

```js
const routes = [
  {
    path: '/user/:id',
    component: View
  }
]

router.push('/user/7?tab=info')
```
### choice: a
`7`은 숫자이고 `'info'`는 문자열이다
### choice: b
`'7'`은 문자열이고 `tab`은 `undefined`이다
### choice: c
`'info'`와 `'7'`이 서로 바뀐다
### choice: d
`'7'`과 `'info'` 모두 문자열이다

## question: vue-01-q16
```json
{
  "title": "전역 가드가 반환한 위치로의 이동",
  "topics": [
    "router"
  ],
  "tags": [
    "navigation-guard"
  ],
  "group": "router",
  "type": "mc",
  "revision": 1,
  "sourceRefs": [
    "VUE-L06 내비게이션 가드 p.33-37"
  ],
  "difficulty": 3,
  "verification": "run",
  "correctChoiceId": "c"
}
```
### stem
경로 `/`(이름 `home`)와 `/login`(이름 `login`)과 `/user/:id`(이름 `user`, `meta: { needAuth: true }`)가 등록되어 있고 `loggedIn`은 `false`이다. 현재 경로가 `/`일 때 다음 가드가 설치된 라우터에서 `await router.push('/user/1')`가 끝난 뒤 현재 경로는?

```js
router.beforeEach((to) => {
  if (to.meta.needAuth && !loggedIn) {
    return { name: 'login' }
  }
})
```
### choice: a
`/`에 머물며 가드가 이동을 취소한다
### choice: b
`/user/1`이며 `meta`는 이동에 영향을 주지 않는다
### choice: c
`/login`이며 가드가 반환한 위치로 이동한다
### choice: d
`/login?redirect=/user/1`이 된다

## question: vue-01-q17
```json
{
  "title": "중첩 라우트에서 일치한 경로 기록",
  "topics": [
    "router"
  ],
  "tags": [
    "route-config"
  ],
  "group": "router",
  "type": "mc",
  "revision": 1,
  "sourceRefs": [
    "VUE-L06 라우트 설정 p.25-26"
  ],
  "difficulty": 3,
  "verification": "run",
  "correctChoiceId": "d"
}
```
### stem
다음 라우트 설정에서 `/admin/users`로 이동했을 때 현재 경로 정보의 `route.matched`에 들어 있는 각 항목의 `name`을 순서대로 나열한 것은?

```js
const routes = [
  {
    path: '/admin',
    name: 'admin',
    component: Admin,
    children: [
      {
        path: 'users',
        name: 'users',
        component: Users
      }
    ]
  }
]
```
### choice: a
`['users', 'admin']`이며 자식 라우트가 먼저이다
### choice: b
`['users']`이며 자식 라우트만 일치한다
### choice: c
`['admin']`이며 부모 라우트만 일치한다
### choice: d
`['admin', 'users']`이며 부모 라우트가 먼저이다

## question: vue-01-q18
```json
{
  "title": "axios 인스턴스의 기본 주소와 쿼리 조합",
  "topics": [
    "async"
  ],
  "tags": [
    "axios-request"
  ],
  "group": "async",
  "type": "mc",
  "revision": 1,
  "sourceRefs": [
    "VUE-L07 Axios 요청 p.8-11"
  ],
  "difficulty": 2,
  "verification": "run",
  "correctChoiceId": "a"
}
```
### stem
다음 코드가 실제로 요청하는 최종 URL은?

```js
const api = axios.create({
  baseURL: 'http://localhost:8080/api'
})

api.get('/users', {
  params: { page: 2 }
})
```
### choice: a
`http://localhost:8080/api/users?page=2`
### choice: b
`http://localhost:8080/users?page=2`
### choice: c
`http://localhost:8080/api/users/page/2`
### choice: d
`http://localhost:8080/api?users=page&2`

## question: vue-01-q19
```json
{
  "title": "composable 호출마다 만들어지는 상태",
  "topics": [
    "async"
  ],
  "tags": [
    "composable-reuse"
  ],
  "group": "async",
  "type": "mc",
  "revision": 1,
  "sourceRefs": [
    "VUE-L07 composable p.19-22"
  ],
  "difficulty": 3,
  "verification": "run",
  "correctChoiceId": "a"
}
```
### stem
컴포넌트 `A`와 `B`가 각각 `const { count, inc } = useCounter()`를 호출해 `count`를 화면에 표시하고 버튼에 `inc`를 연결했다. `A`의 버튼을 두 번 누른 뒤 `A`와 `B`에 표시되는 값은?

```js
import { ref } from 'vue'

export function useCounter() {
  const count = ref(0)
  const inc = () => count.value++
  return { count, inc }
}
```
### choice: a
`A`는 `2`이고 `B`는 `0`이다. 호출마다 새 상태를 만든다
### choice: b
`A`와 `B` 모두 `2`이다. 같은 함수라 상태를 공유한다
### choice: c
`A`와 `B` 모두 `0`이다. 구조 분해하면 반응성이 사라진다
### choice: d
`A`는 `2`이고 `B`는 `1`이다. 호출한 횟수만큼 더해진다

## question: vue-01-q20
```json
{
  "title": "여러 컴포넌트가 공유하는 스토어 상태",
  "topics": [
    "store"
  ],
  "tags": [
    "local-vs-shared"
  ],
  "group": "store",
  "type": "mc",
  "revision": 1,
  "sourceRefs": [
    "VUE-L09 Pinia p.12-17",
    "VUE-L09 상태 관리 p.7-8"
  ],
  "difficulty": 2,
  "verification": "run",
  "correctChoiceId": "b"
}
```
### stem
컴포넌트 `A`와 `B`가 각각 `const store = useCounterStore()`로 스토어를 가져와 `store.count`를 화면에 표시한다. 앱에는 `app.use(createPinia())`가 설치되어 있다. `A`에서 `store.increment()`를 한 번 호출하고 화면이 갱신된 뒤 `B`에 표시되는 값은?

```js
import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useCounterStore =
  defineStore('counter', () => {
    const count = ref(0)
    function increment() {
      count.value++
    }
    return { count, increment }
  })
```
### choice: a
`0`이 표시된다. 컴포넌트마다 스토어가 따로 만들어진다
### choice: b
`1`이 표시된다. 같은 스토어 인스턴스를 공유한다
### choice: c
`0`이 표시된다. `B`가 다시 마운트되어야 갱신된다
### choice: d
오류가 난다. 한 번에 한 컴포넌트만 스토어를 쓸 수 있다

## question: vue-01-q21
```json
{
  "title": "스토어 상태를 구조 분해할 때의 반응성",
  "topics": [
    "store"
  ],
  "tags": [
    "store-reactivity"
  ],
  "group": "store",
  "type": "mc",
  "revision": 1,
  "sourceRefs": [
    "VUE-L09 Pinia p.13"
  ],
  "difficulty": 3,
  "verification": "run",
  "correctChoiceId": "c"
}
```
### stem
초깃값이 `0`인 `count`와 이를 `1` 올리는 `increment`를 가진 Setup 스토어가 있다. 다음 코드를 실행한 직후 `count`와 `store.count`의 값은?

```js
const store = useCounterStore()
const { count } = store

store.increment()
```
### choice: a
`count`와 `store.count`가 모두 `1`이 된다
### choice: b
`count`는 `1`이고 `store.count`는 `0`이 된다
### choice: c
`count`는 `0`이고 `store.count`는 `1`이다
### choice: d
`count`와 `store.count`가 모두 `0`으로 남는다

## question: vue-01-q22
```json
{
  "title": "소스에서 import하지 않는 정적 파일의 폴더",
  "topics": [
    "foundation"
  ],
  "tags": [
    "spa-vite"
  ],
  "group": "foundation",
  "type": "short",
  "revision": 1,
  "sourceRefs": [
    "VUE-L01 SPA와 Vite p.38",
    "https://vite.dev/guide/assets"
  ],
  "difficulty": 1,
  "verification": "review",
  "acceptedAnswers": [
    "public"
  ],
  "normalization": "caseFold"
}
```
### stem
Vite 프로젝트에는 소스 코드에서 `import`하지 않고 `/icon.png`처럼 루트 기준 절대 경로로 참조하는 정적 파일을 두는 폴더가 있다. 이 파일은 빌드 때 가공되지 않고 이름도 바뀌지 않는다. 이 폴더의 이름을 쓰시오.

## question: vue-01-q23
```json
{
  "title": "입력 공백을 제거하는 v-model 수식어",
  "topics": [
    "template"
  ],
  "tags": [
    "v-model-form"
  ],
  "group": "template",
  "type": "short",
  "revision": 1,
  "sourceRefs": [
    "VUE-L02 폼 입력 바인딩 p.38"
  ],
  "difficulty": 2,
  "verification": "run",
  "acceptedAnswers": [
    "trim",
    ".trim"
  ],
  "normalization": "caseFold"
}
```
### stem
`<input v-model.___="name" />`처럼 `v-model` 뒤에 붙여 입력값 앞뒤의 공백을 제거해 상태에 저장하게 하는 수식어의 이름을 쓰시오. 점은 붙이지 않아도 된다.

## question: vue-01-q24
```json
{
  "title": "문자열을 HTML로 해석하는 디렉티브",
  "topics": [
    "template"
  ],
  "tags": [
    "interpolation-binding"
  ],
  "group": "template",
  "type": "short",
  "revision": 1,
  "sourceRefs": [
    "VUE-L02 템플릿 문법 p.11"
  ],
  "difficulty": 1,
  "verification": "run",
  "acceptedAnswers": [
    "v-html"
  ],
  "normalization": "caseFold"
}
```
### stem
`{{ }}` 보간식은 문자열을 텍스트로 출력한다. 문자열 안의 태그를 HTML로 해석해 요소 안에 넣고 싶을 때 쓰는 디렉티브의 이름을 쓰시오.

## question: vue-01-q25
```json
{
  "title": "조건과 관계없이 DOM에 남는 조건부 표시",
  "topics": [
    "reactivity"
  ],
  "tags": [
    "conditional-render"
  ],
  "group": "reactivity",
  "type": "short",
  "revision": 1,
  "sourceRefs": [
    "VUE-L03 조건 렌더링 p.15-16"
  ],
  "difficulty": 2,
  "verification": "run",
  "acceptedAnswers": [
    "v-show"
  ],
  "normalization": "caseFold"
}
```
### stem
조건 값이 거짓이어도 요소를 DOM에 렌더링해 두고 CSS `display` 값만 바꾸어 보이거나 숨기는 디렉티브의 이름을 쓰시오.

## question: vue-01-q26
```json
{
  "title": "DOM이 붙은 직후 실행하는 생명주기 훅",
  "topics": [
    "reactivity"
  ],
  "tags": [
    "lifecycle-hooks"
  ],
  "group": "reactivity",
  "type": "short",
  "revision": 1,
  "sourceRefs": [
    "VUE-L03 생명주기 p.37-40"
  ],
  "difficulty": 1,
  "verification": "run",
  "acceptedAnswers": [
    "onMounted"
  ],
  "normalization": "trim"
}
```
### stem
`<script setup>`에서 컴포넌트의 DOM이 만들어져 화면에 붙은 직후 한 번 실행할 콜백을 등록하는 Composition API 함수의 이름을 쓰시오. API 이름이므로 대소문자를 구분한다.

## question: vue-01-q27
```json
{
  "title": "이름 있는 슬롯의 줄임 표기",
  "topics": [
    "component"
  ],
  "tags": [
    "slot-scope"
  ],
  "group": "component",
  "type": "short",
  "revision": 1,
  "sourceRefs": [
    "VUE-L05 슬롯 p.19",
    "VUE-L02 디렉티브 p.4"
  ],
  "difficulty": 1,
  "verification": "run",
  "acceptedAnswers": [
    "#"
  ],
  "normalization": "trim"
}
```
### stem
이름 있는 슬롯에 내용을 넣을 때 `<template v-slot:header>`는 `v-slot:`을 줄여 `<template ___header>`로도 쓸 수 있다. 빈칸에 들어갈 기호 한 글자를 쓰시오.

## question: vue-01-q28
```json
{
  "title": "경로에 맞는 컴포넌트가 그려질 자리",
  "topics": [
    "router"
  ],
  "tags": [
    "router-link-view"
  ],
  "group": "router",
  "type": "short",
  "revision": 1,
  "sourceRefs": [
    "VUE-L06 라우트 설정 p.13-14"
  ],
  "difficulty": 1,
  "verification": "run",
  "acceptedAnswers": [
    "RouterView",
    "router-view"
  ],
  "normalization": "caseFold"
}
```
### stem
`<RouterLink to="/about">`을 누르면 `/about`에 대응하는 컴포넌트가 화면에 그려진다. vue-router가 제공하며 그 컴포넌트가 그려질 자리를 템플릿에서 정하는 컴포넌트의 이름을 쓰시오.

## question: vue-01-q29
```json
{
  "title": "클라이언트에 노출되는 환경 변수의 접두사",
  "topics": [
    "async"
  ],
  "tags": [
    "env-variable"
  ],
  "group": "async",
  "type": "short",
  "revision": 1,
  "sourceRefs": [
    "VUE-L08 프로젝트 구성 p.11",
    "https://vite.dev/guide/env-and-mode"
  ],
  "difficulty": 2,
  "verification": "review",
  "acceptedAnswers": [
    "VITE_",
    "VITE"
  ],
  "normalization": "trim"
}
```
### stem
Vite 프로젝트의 `.env` 파일에 적은 변수를 `import.meta.env`로 브라우저 코드에서 읽으려면 변수 이름이 특정 접두사로 시작해야 한다. 그 접두사를 쓰시오.

## question: vue-01-q30
```json
{
  "title": "Option 스토어에서 computed에 해당하는 속성",
  "topics": [
    "store"
  ],
  "tags": [
    "pinia-state-action"
  ],
  "group": "store",
  "type": "short",
  "revision": 1,
  "sourceRefs": [
    "VUE-L09 Pinia p.15"
  ],
  "difficulty": 1,
  "verification": "run",
  "acceptedAnswers": [
    "getters"
  ],
  "normalization": "caseFold"
}
```
### stem
Pinia의 Option 스토어 정의 객체는 `state`, `actions`와 함께 다른 속성을 쓴다. Setup 스토어에서 `computed()`로 만드는 값에 해당하는 이 속성의 이름을 쓰시오.

## question: vue-01-q31
```json
{
  "title": "자식의 수량 변경 요청부터 합계 갱신까지",
  "topics": [
    "component"
  ],
  "tags": [
    "emit-event",
    "props-oneway"
  ],
  "group": "component",
  "type": "essay",
  "revision": 1,
  "sourceRefs": [
    "VUE-L04 이벤트 p.37-39",
    "VUE-L04 props p.27"
  ],
  "difficulty": 3,
  "verification": "run",
  "rubric": [
    {
      "id": "r0",
      "criterion": "자식의 클릭 핸들러가 `emit('change-qty', id, 새 수량)`으로 변경 요청을 이벤트로 보낸다고 서술한다",
      "points": 2
    },
    {
      "id": "r1",
      "criterion": "부모가 `@change-qty`로 받은 `setQty`에서 해당 항목을 찾아 `qty`를 바꾼다고 서술한다",
      "points": 2
    },
    {
      "id": "r2",
      "criterion": "`total`이 `items`에 의존하는 계산 속성이어서 수량 변경으로 다시 계산된다고 서술한다",
      "points": 2
    },
    {
      "id": "r3",
      "criterion": "새 합계 `3000`이 화면에 반영되고 자식에는 바뀐 `item`이 props로 다시 전달된다고 서술한다",
      "points": 2
    },
    {
      "id": "r4",
      "criterion": "`props`는 읽기 전용이며 데이터는 부모에서 자식으로만 흐르므로 변경은 부모가 맡아야 한다고 서술한다",
      "points": 2
    }
  ],
  "modelAnswer": "**(1)** 자식의 `plus`가 호출되어 `emit('change-qty', 1, 2)`로 항목 번호와 새 수량을 부모에게 이벤트로 보낸다. 자식은 값을 바꾸지 않고 요청만 한다.\n\n**(2)** 부모는 `@change-qty`에 연결된 `setQty`로 이벤트를 받아 `items`에서 `id`가 `1`인 항목을 찾아 `qty`를 `2`로 바꾼다.\n\n**(3)** `total`은 `items`의 값에 의존하는 계산 속성이라 `qty`가 바뀌면 다시 계산되어 `1000 * 2 + 500 * 2`인 `3000`이 된다. 템플릿이 다시 렌더링되어 `합계 3000`이 표시되고 첫 자식에도 바뀐 `item`이 props로 전달된다.\n\n**이유:** `props`는 부모에서 자식으로만 흐르는 읽기 전용 데이터라 자식이 직접 바꾸면 데이터 흐름을 추적하기 어렵다. 그래서 변경 책임은 상태를 가진 부모에게 두고 자식은 이벤트로 요청한다."
}
```
### stem
다음은 장바구니 화면의 부모와 자식 컴포넌트이다. 처음 화면은 `합계 2000`이다. 사용자가 `id`가 `1`인 항목의 `+` 버튼을 한 번 눌렀다. 클릭부터 화면의 합계가 바뀔 때까지의 과정을 (1) 자식 컴포넌트가 한 일 (2) 부모 컴포넌트가 한 일 (3) 합계가 다시 계산되어 화면에 반영되는 과정의 순서로 설명하시오. 이어서 자식이 `props.item.qty++`처럼 값을 직접 바꾸지 않고 이벤트를 보내도록 만드는 이유를 한 문장으로 쓰시오.

```vue
<script setup>
import { ref, computed } from 'vue'
import CartItem from './CartItem.vue'
const items = ref([
  { id: 1, price: 1000, qty: 1 },
  { id: 2, price: 500, qty: 2 }
])
const total = computed(() => {
  let sum = 0
  for (const it of items.value) {
    sum += it.price * it.qty
  }
  return sum
})
function setQty(id, qty) {
  const it = items.value.find(
    (x) => x.id === id
  )
  it.qty = qty
}
</script>
<template>
  <CartItem
    v-for="it in items"
    :key="it.id"
    :item="it"
    @change-qty="setQty"
  />
  <p>합계 {{ total }}</p>
</template>
```

```vue
<script setup>
const props = defineProps(['item'])
const emit = defineEmits([
  'change-qty'
])
function plus() {
  emit('change-qty', props.item.id,
    props.item.qty + 1)
}
</script>
<template>
  <button @click="plus">+</button>
</template>
```

## question: vue-01-q32
```json
{
  "title": "목록에서 선택한 ID가 상세 요청과 화면에 반영되는 과정",
  "topics": [
    "integration"
  ],
  "tags": [
    "list-detail-flow"
  ],
  "group": "integration",
  "type": "essay",
  "revision": 1,
  "sourceRefs": [
    "VUE-L06 라우트 설정 p.19-24",
    "VUE-L07 Axios 요청 p.11"
  ],
  "difficulty": 3,
  "verification": "run",
  "rubric": [
    {
      "id": "r0",
      "criterion": "링크가 이름이 `detail`인 라우트로 `params.id`에 `12`를 주어 이동을 요청하고 주소가 `/products/12`가 된다고 서술한다",
      "points": 2
    },
    {
      "id": "r1",
      "criterion": "라우터가 `/products/:id`에 일치하는 `ProductDetail`을 표시하며 `route.params.id`가 문자열 `'12'`라고 서술한다",
      "points": 2
    },
    {
      "id": "r2",
      "criterion": "`immediate: true` 감시자가 컴포넌트가 만들어질 때 바로 실행되고 `id` 값으로 요청한다고 서술한다",
      "points": 2
    },
    {
      "id": "r3",
      "criterion": "서버로 나가는 요청 주소가 `/api/products/12`라고 서술한다",
      "points": 2
    },
    {
      "id": "r4",
      "criterion": "응답 전에는 `product`가 `null`이라 이름이 보이지 않고 응답 뒤 `product.value`가 설정되어 `v-if`가 참이 되어 이름이 표시된다고 서술한다",
      "points": 2
    }
  ],
  "modelAnswer": "**(1)** 링크는 이름이 `detail`인 라우트로 `params: { id: 12 }`를 주어 이동을 요청한다. 라우터는 경로 `/products/:id`에 값을 채워 주소가 `/products/12`가 된다.\n\n**(2)** 라우터가 이 경로에 일치하는 `ProductDetail`을 경로에 맞는 컴포넌트를 표시하는 자리에 그린다. 이 컴포넌트에서 `useRoute()`로 읽은 `route.params.id`는 문자열 `'12'`이다.\n\n**(3)** `watch`의 `immediate: true` 때문에 컴포넌트가 만들어질 때 바로 콜백이 실행되어 `axios.get('/api/products/12')`로 서버에 요청한다.\n\n**(4)** 응답이 오기 전에는 `product`가 `null`이라 `v-if` 조건이 거짓이어서 이름이 보이지 않는다. 응답이 오면 `product.value`에 데이터가 담기고 `v-if`가 참이 되어 `마우스`가 표시된다.\n\n**참고:** 같은 상세 컴포넌트에서 다른 상품으로 이동하면 컴포넌트가 재사용되므로 `route.params.id`를 감시해야 다시 요청한다."
}
```
### stem
다음은 상품 목록과 상세 화면이다. `/products`에서 사용자가 `마우스` 링크를 눌렀다. 클릭부터 상세 화면에 이름이 표시될 때까지를 순서대로 설명하시오. 이동하는 경로, 상세 컴포넌트가 읽는 파라미터의 값, 서버로 나가는 요청 주소, 상태가 바뀌어 화면이 갱신되는 과정을 모두 포함해야 한다. `App.vue`에는 경로에 맞는 컴포넌트를 표시하는 자리가 있다고 가정한다.

```js
const routes = [
  {
    path: '/products',
    name: 'list',
    component: ProductList
  },
  {
    path: '/products/:id',
    name: 'detail',
    component: ProductDetail
  }
]
```

```vue
<script setup>
const products = [
  { id: 11, name: '키보드' },
  { id: 12, name: '마우스' }
]
</script>
<template>
  <RouterLink
    v-for="p in products"
    :key="p.id"
    :to="{
      name: 'detail',
      params: { id: p.id }
    }"
  >
    {{ p.name }}
  </RouterLink>
</template>
```

```vue
<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'
const route = useRoute()
const product = ref(null)
watch(
  () => route.params.id,
  async (id) => {
    const res = await axios.get(
      `/api/products/${id}`
    )
    product.value = res.data
  },
  { immediate: true }
)
</script>
<template>
  <p v-if="product">
    {{ product.name }}
  </p>
</template>
```
