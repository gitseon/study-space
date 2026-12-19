## question: vue-03-q01
```json
{
  "title": "마운트 뒤에 설치한 라우터",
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
    "VUE-L06 라우트 설정 p.13-14",
    "VUE-L01 SPA와 Vite p.41-42"
  ],
  "difficulty": 3,
  "verification": "run",
  "correctChoiceId": "b"
}
```
### stem
다음 `main.js`를 실행했다. `App.vue`는 `<RouterView />`만 가지고 있고 `router.js`는 `/`에 `Home`을 등록하며 접속 주소는 `/`이다. 화면과 콘솔의 결과로 알맞은 것은?

```js
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

const app = createApp(App)
app.mount('#app')
app.use(router)
```
### choice: a
`Home`이 정상 표시되며 `use`는 `mount` 뒤에 호출해도 이미 그려진 화면에 소급 적용된다
### choice: b
`RouterView`를 찾지 못해 비며 `use`를 `mount` 앞에 둬야 한다
### choice: c
오류로 앱 전체가 멈추며 `mount`가 `use`보다 먼저 호출되면 예외가 던져진다
### choice: d
`Home`이 한 번 더 렌더링된 뒤 표시되며 경로가 바뀌면 갱신된다

## question: vue-03-q02
```json
{
  "title": "루트가 둘인 컴포넌트에 전달한 class",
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
  "difficulty": 3,
  "verification": "run",
  "correctChoiceId": "c"
}
```
### stem
다음 부모 `App.vue`와 자식 `Card.vue`를 실행했다. 자식의 템플릿은 최상위 요소가 `<h1>`과 `<p>` 두 개이다. `class="big"`는 어떻게 되는가?

```vue
<script setup>
import Card from './Card.vue'
</script>
<template>
  <Card class="big" />
</template>
```

```vue
<template>
  <h1>제목</h1>
  <p>내용</p>
</template>
```
### choice: a
`<h1>`에만 `class`가 붙으며 첫 번째 루트가 속성을 받는다
### choice: b
`<h1>`과 `<p>` 두 요소 모두에 `class`가 붙는다
### choice: c
`class`가 어느 요소에도 붙지 않고 경고가 나온다
### choice: d
`<div>` 래퍼가 자동으로 만들어져 그곳에 `class`가 붙는다

## question: vue-03-q03
```json
{
  "title": "보간식이 값을 글자로 바꾸는 방식",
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
    "VUE-L02 템플릿 문법 p.11"
  ],
  "difficulty": 3,
  "verification": "run",
  "correctChoiceId": "a"
}
```
### stem
다음 컴포넌트가 렌더링하는 두 `<p>`의 내용으로 알맞은 것은? 공백은 무시하고 비교한다.

```vue
<script setup>
const a = null
const b = 0
const c = false
const d = { n: 1 }
</script>
<template>
  <p>[{{ a }}][{{ b }}][{{ c }}]</p>
  <p>{{ d }}</p>
</template>
```
### choice: a
`[][0][false]`와 JSON 모양 `{ "n": 1 }`이 표시된다
### choice: b
`[null][0][false]`와 `[object Object]`가 표시된다
### choice: c
`[][][]`와 빈 줄이 표시되며 거짓 값은 모두 숨겨진다
### choice: d
`[][0][]`와 따옴표 없는 `{ n: 1 }`이 표시된다

## question: vue-03-q04
```json
{
  "title": "자기 자신을 눌렀을 때만 실행하는 수식어",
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
  "difficulty": 3,
  "verification": "run",
  "correctChoiceId": "c"
}
```
### stem
다음 컴포넌트에서 `안쪽` 버튼을 한 번 누른 뒤 `div`에서 버튼이 아닌 곳을 한 번 눌렀다. 화면이 갱신된 뒤 `<p>`에 표시되는 내용과 이유로 알맞은 것은?

```vue
<script setup>
import { ref } from 'vue'
const n = ref(0)
</script>
<template>
  <div @click.self="n++">
    <button>안쪽</button>
  </div>
  <p>{{ n }}</p>
</template>
```
### choice: a
`2`가 표시되며 클릭이 위로 퍼져 두 번 모두 실행된다
### choice: b
`0`이 표시되며 `.self`가 붙으면 어떤 클릭에도 실행되지 않는다
### choice: c
`1`이 표시되며 `.self`는 대상이 `div` 자신일 때만 실행한다
### choice: d
`1`이 표시되며 `.self`는 안쪽 버튼의 클릭만 센다

## question: vue-03-q05
```json
{
  "title": "option 값이 문자열인지 숫자인지의 차이",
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
  "difficulty": 3,
  "verification": "run",
  "correctChoiceId": "b"
}
```
### stem
다음 컴포넌트에서 사용자가 `M`을 선택하고 이어서 `S`를 선택했다. 각 선택 직후 `<p>`에 표시되는 내용을 순서대로 나열한 것은?

```vue
<script setup>
import { ref } from 'vue'
const size = ref('')
</script>
<template>
  <select v-model="size">
    <option :value="1">S</option>
    <option value="2">M</option>
  </select>
  <p>{{ typeof size }}</p>
</template>
```
### choice: a
`string`에 이어 `string`이 표시되며 값은 항상 문자열이다
### choice: b
`string`에 이어 `number`가 표시되며 타입이 그대로 유지된다
### choice: c
`number`에 이어 `number`가 표시되며 숫자처럼 보이면 숫자가 된다
### choice: d
`number`에 이어 `string`이 표시되며 먼저 고른 항목만 숫자이다

## question: vue-03-q06
```json
{
  "title": "활성 항목만 반복하려는 v-for와 v-if",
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
    "VUE-L02 디렉티브 p.4",
    "VUE-L03 조건 렌더링 p.15-16",
    "VUE-L03 목록 렌더링 p.21-22"
  ],
  "difficulty": 3,
  "verification": "run",
  "correctChoiceId": "d"
}
```
### stem
다음 컴포넌트는 활성 사용자만 목록으로 보여 주려고 한 `<li>`에 `v-for`와 `v-if`를 함께 썼다. 렌더링 중 오류가 난다. 원인과 알맞은 수정을 함께 고른 것은?

```vue
<script setup>
const users = [
  { name: 'A', active: true },
  { name: 'B', active: false }
]
</script>
<template>
  <ul>
    <li
      v-for="u in users"
      v-if="u.active"
      :key="u.name"
    >
      {{ u.name }}
    </li>
  </ul>
</template>
```
### choice: a
`v-for`가 먼저 평가되지만 `key`가 부족해서이므로 `key`를 하나 더 추가한다
### choice: b
`v-if`와 `v-for`는 같은 요소에 쓸 수 없으므로 `v-else`로 바꾼다
### choice: c
`u.active`가 불리언이 아니라서 `Boolean(u.active)`로 바꾸면 된다
### choice: d
`v-if`가 `v-for`보다 먼저 평가되어 `u`가 없으므로 `computed`로 걸러 낸 배열을 반복한다

## question: vue-03-q07
```json
{
  "title": "반응형 객체 변수를 통째로 바꾼 초기화",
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
  "correctChoiceId": "b"
}
```
### stem
다음 컴포넌트에서 초기화 버튼을 한 번 눌렀다. 화면이 갱신된 뒤 `<p>`에 표시되는 내용과 이유로 알맞은 것은?

```vue
<script setup>
import { reactive } from 'vue'
let state = reactive({ n: 0 })
function reset() {
  state = reactive({ n: 5 })
}
</script>
<template>
  <button @click="reset">
    초기화
  </button>
  <p>{{ state.n }}</p>
</template>
```
### choice: a
`5`가 표시되며 새로 만든 `reactive`도 템플릿과 자동으로 연결된다
### choice: b
`0`이 유지되며 변수 재대입은 추적되지 않는다
### choice: c
`5`가 표시되며 `let`으로 선언한 변수는 반응형이 된다
### choice: d
`0`이 유지되며 `reactive`는 함수 안에서 다시 만들 수 없다

## question: vue-03-q08
```json
{
  "title": "의존 값이 없는 계산 속성의 캐시",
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
  "correctChoiceId": "a"
}
```
### stem
다음 컴포넌트를 마운트하고 시간이 충분히 지난 뒤 버튼을 눌러 다시 렌더링했다. 이때 `<p>`의 값은 처음과 어떠한가?

```vue
<script setup>
import { ref, computed } from 'vue'
const n = ref(0)
const t = computed(() => Date.now())
</script>
<template>
  <button @click="n++">
    {{ n }}
  </button>
  <p>{{ t }}</p>
</template>
```
### choice: a
처음과 같으며 의존 값이 없어 다시 계산하지 않는다
### choice: b
달라지며 렌더링할 때마다 `computed`가 다시 계산된다
### choice: c
달라지며 시간이 흐르면 `computed`의 캐시가 만료된다
### choice: d
오류가 발생하며 `computed`에서는 `Date.now()`를 쓸 수 없다

## question: vue-03-q09
```json
{
  "title": "객체 안쪽 변경을 놓치는 ref 감시자",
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
다음 컴포넌트에서 `+` 버튼을 한 번 눌렀다. 화면이 갱신된 뒤 `<p>`에 표시되는 내용과 알맞은 수정을 함께 고른 것은?

```vue
<script setup>
import { ref, watch } from 'vue'
const user = ref({ age: 20 })
const calls = ref(0)
watch(user, () => {
  calls.value++
})
function older() {
  user.value.age++
}
</script>
<template>
  <button @click="older">+</button>
  <p>{{ calls }}</p>
</template>
```
### choice: a
`1`이 표시되며 `watch`는 객체 안쪽 변경도 기본 설정으로 감시한다
### choice: b
`0`이 유지되며 `ref`는 `watch`의 감시 대상으로 쓸 수 없는 값이다
### choice: c
`1`이 표시되며 `user.value`가 새 객체로 바뀌어서 실행된다
### choice: d
`0`이 유지되며 안쪽 변경까지 감시하려면 `{ deep: true }`를 준다

## question: vue-03-q10
```json
{
  "title": "await 뒤에서 등록한 생명주기 훅",
  "topics": [
    "reactivity"
  ],
  "tags": [
    "lifecycle-hooks"
  ],
  "group": "reactivity",
  "type": "mc",
  "revision": 2,
  "sourceRefs": [
    "VUE-L03 생명주기 p.37-40",
    "https://vuejs.org/api/composition-api-lifecycle.html"
  ],
  "difficulty": 3,
  "verification": "run",
  "correctChoiceId": "c"
}
```
### stem
다음 컴포저블을 `<script setup>`에서 호출하고 컴포넌트를 마운트했다. 충분히 기다린 뒤의 결과로 알맞은 것은?

```js
import { onMounted } from 'vue'

export async function useData() {
  await Promise.resolve()
  onMounted(() => {
    console.log('ready')
  })
}
```

```vue
<script setup>
import { useData } from './useData.js'
useData()
</script>
<template>
  <p>화면</p>
</template>
```
### choice: a
`ready`가 마운트 직후 출력되며 `await`가 끝나면 훅이 등록된다
### choice: b
`ready`가 두 번 출력되며 컴포저블과 컴포넌트가 각각 훅을 등록한다
### choice: c
`ready`는 출력되지 않으며 `await` 뒤라서 경고가 나온다
### choice: d
오류가 나며 `onMounted`는 컴포저블 안에서 쓸 수 없다

## question: vue-03-q11
```json
{
  "title": "값 없이 쓴 Boolean prop",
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
  "difficulty": 3,
  "verification": "run",
  "correctChoiceId": "d"
}
```
### stem
다음 `Flag`는 `on`을 `Boolean` 타입으로 선언했다. 부모가 `<Flag on />`과 `<Flag />`를 차례로 렌더링할 때 두 `<p>`에 표시되는 내용으로 알맞은 것은?

```vue
<script setup>
defineProps({ on: Boolean })
</script>
<template>
  <p>[{{ on }}]</p>
</template>
```

```vue
<script setup>
import Flag from './Flag.vue'
</script>
<template>
  <Flag on />
  <Flag />
</template>
```
### choice: a
`[]`와 `[]`가 표시되며 값 없는 속성은 빈 문자열이 되고 둘째는 `undefined`이다
### choice: b
`[true]`와 `[]`가 표시되며 둘째는 값을 받지 못해 `undefined`가 된다
### choice: c
오류가 나며 `Boolean` prop은 `true`나 `false` 값을 반드시 적어야 한다
### choice: d
`[true]`와 `[false]`가 표시되며 값이 없는 둘째도 `false`이다

## question: vue-03-q12
```json
{
  "title": "선언하지 않은 click 이벤트의 중복 실행",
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
    "VUE-L04 이벤트 p.37-39"
  ],
  "difficulty": 3,
  "verification": "run",
  "correctChoiceId": "c"
}
```
### stem
다음 두 컴포넌트에서 사용자가 `확인` 버튼을 한 번 눌렀다. 자식은 `emits`를 선언하지 않고 `$emit('click')`을 호출한다. 화면이 갱신된 뒤 `<p>`에 표시되는 내용과 이유로 알맞은 것은?

```vue
<script setup>
import { ref } from 'vue'
import Key from './Key.vue'
const n = ref(0)
</script>
<template>
  <Key @click="n++" />
  <p>{{ n }}</p>
</template>
```

```vue
<template>
  <button @click="$emit('click')">
    확인
  </button>
</template>
```
### choice: a
`1`이 표시되며 `$emit`이 호출된 횟수만큼만 실행된다
### choice: b
`0`이 표시되며 `click`은 `$emit`으로 보낼 수 없는 예약된 이름이다
### choice: c
`2`가 표시되며 선언하지 않은 `click`은 네이티브 리스너로도 붙는다
### choice: d
`1`이 표시되며 부모의 `@click`은 자식이 보낸 이벤트만 듣는다

## question: vue-03-q13
```json
{
  "title": "ref가 아닌 값을 제공한 provide",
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
  "difficulty": 3,
  "verification": "run",
  "correctChoiceId": "d"
}
```
### stem
다음 두 컴포넌트에서 사용자가 `en` 버튼을 한 번 눌렀다. 화면이 갱신된 뒤 `Deep`의 `<p>`에 표시되는 내용과 이유로 알맞은 것은?

```vue
<script setup>
import { ref, provide } from 'vue'
import Deep from './Deep.vue'
const lang = ref('ko')
provide('lang', lang.value)
</script>
<template>
  <button @click="lang = 'en'">
    en
  </button>
  <Deep />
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
`en`으로 바뀌며 `provide`한 값은 항상 반응형이다
### choice: b
`ko`가 유지되며 `provide`는 `ref`를 받을 수 없다
### choice: c
`en`으로 바뀌며 `inject`가 호출될 때마다 새 값을 읽는다
### choice: d
`ko`가 유지되며 `lang.value`를 넘겨 `ref`가 아닌 글자가 제공되었다

## question: vue-03-q14
```json
{
  "title": "전달하지 않은 슬롯에 따른 조건 렌더링",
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
  "correctChoiceId": "a"
}
```
### stem
다음 `Card`는 `title` 슬롯이 전달된 경우에만 `<h1>`을 그린다. 부모가 `<Card>본문</Card>`처럼 기본 슬롯만 채웠을 때 렌더링 결과로 알맞은 것은?

```vue
<template>
  <section>
    <h1 v-if="$slots.title">
      <slot name="title" />
    </h1>
    <slot />
  </section>
</template>
```

```vue
<script setup>
import Card from './Card.vue'
</script>
<template>
  <Card>본문</Card>
</template>
```
### choice: a
`<h1>` 없이 `본문`만 있고 `$slots.title`이 없어서이다
### choice: b
빈 `<h1>`이 만들어지고 그 뒤에 `본문`이 이어진다
### choice: c
`<h1>`에 기본 내용이 채워지고 그 뒤에 `본문`이 이어진다
### choice: d
오류가 나며 전달하지 않은 슬롯은 `$slots`에서 읽을 수 없다

## question: vue-03-q15
```json
{
  "title": "하위 경로에서 링크가 받는 활성 클래스",
  "topics": [
    "router"
  ],
  "tags": [
    "router-link-view"
  ],
  "group": "router",
  "type": "mc",
  "revision": 1,
  "sourceRefs": [
    "VUE-L06 라우트 설정 p.13-14"
  ],
  "difficulty": 3,
  "verification": "run",
  "correctChoiceId": "d"
}
```
### stem
라우트 `/users`의 자식으로 `:id` 라우트가 등록되어 있고 현재 경로가 `/users/1`이다. 다음 컴포넌트의 두 링크가 받는 활성 클래스로 알맞은 것은?

```vue
<template>
  <RouterLink to="/users">
    목록
  </RouterLink>
  <RouterLink to="/users/1">
    상세
  </RouterLink>
</template>
```
### choice: a
`목록`은 활성 클래스가 없고 `상세`만 `router-link-exact-active`를 가진다
### choice: b
두 링크 모두 `router-link-exact-active`를 가진다
### choice: c
`목록`은 `router-link-exact-active`만, `상세`는 `router-link-active`만 가진다
### choice: d
`목록`은 `router-link-active`만, `상세`는 `active`와 `exact-active` 모두 가진다

## question: vue-03-q16
```json
{
  "title": "파라미터만 바뀌는 이동에서 재사용되는 컴포넌트",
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
  "difficulty": 3,
  "verification": "run",
  "correctChoiceId": "b"
}
```
### stem
라우트 `/user/:id`에 다음 컴포넌트가 연결되어 있다. `/user/1`로 이동한 뒤 이어서 `/user/2`로 이동하고 화면이 갱신되었다. 콘솔 출력과 `<p>`의 내용으로 알맞은 것은?

```vue
<script setup>
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
const route = useRoute()
onMounted(() => {
  console.log(route.params.id)
})
</script>
<template>
  <p>{{ route.params.id }}</p>
</template>
```
### choice: a
콘솔에 `1`과 `2`가 차례로 출력되고 `<p>`는 `2`로 바뀐다
### choice: b
콘솔에는 `1`만 출력되고 `<p>`는 `2`로 바뀐다
### choice: c
콘솔에는 `1`만 출력되고 `<p>`도 `1`로 남아 갱신되지 않는다
### choice: d
컴포넌트가 새로 만들어져 콘솔에 `2`만 출력되고 `<p>`는 `2`가 된다

## question: vue-03-q17
```json
{
  "title": "로그인 경로까지 막아 반복되는 가드",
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
  "correctChoiceId": "d"
}
```
### stem
경로 `/`, `/a`, `/login`(이름 `login`)이 등록되어 있고 `loggedIn`은 `false`이다. 현재 경로가 `/`일 때 다음 가드가 설치된 라우터에서 `router.push('/a')`를 호출했다. 결과로 알맞은 것은?

```js
router.beforeEach((to) => {
  if (!loggedIn) {
    return { name: 'login' }
  }
})
```
### choice: a
`/login`으로 이동하며 가드는 `login` 경로로의 이동에서는 실행되지 않는다
### choice: b
`/a`로 이동하며 가드가 반환한 위치는 이동에 반영되지 않는다
### choice: c
`/login`으로 이동하지만 주소에 `redirect` 쿼리가 자동으로 붙는다
### choice: d
무한 리다이렉션으로 이동이 실패하며 `to.name !== 'login'` 조건이 필요하다

## question: vue-03-q18
```json
{
  "title": "v-if와 v-show로 숨긴 컴포넌트의 마운트",
  "topics": [
    "compare"
  ],
  "tags": [
    "v-if-vs-show"
  ],
  "group": "compare",
  "type": "mc",
  "revision": 2,
  "sourceRefs": [
    "VUE-L03 조건 렌더링 p.15-16",
    "https://vuejs.org/guide/essentials/conditional.html#v-if-vs-v-show"
  ],
  "difficulty": 3,
  "verification": "run",
  "correctChoiceId": "a"
}
```
### stem
다음 앱을 처음 열었을 때 `<i>`로 그려진 요소의 상태와 버튼을 세 번 눌러 `show`를 `true`, `false`, `true`로 바꾸는 동안 `onMounted`가 콘솔에 출력한 이름의 순서로 알맞은 것은?

```vue
<script setup>
import { ref } from 'vue'
import Tag from './Tag.vue'
const show = ref(false)
</script>
<template>
  <button @click="show = !show">
    t
  </button>
  <Tag v-if="show" name="if" />
  <Tag v-show="show" name="show" />
</template>
```

```vue
<script setup>
import { onMounted } from 'vue'
const props = defineProps(['name'])
onMounted(() => {
  console.log(props.name)
})
</script>
<template>
  <i>{{ name }}</i>
</template>
```
### choice: a
처음에는 `show`만 숨겨진 채 DOM에 있고 출력은 `show`, `if`, `if` 순서이다
### choice: b
처음에는 둘 다 DOM에 없고 출력은 `if`, `show`, `if`, `show` 순서이다
### choice: c
처음에는 `if`만 DOM에 있고 출력은 `if`, `if` 순서이다
### choice: d
처음에는 `show`만 숨겨진 채 DOM에 있고 출력은 `show`, `show`, `if`, `if` 순서이다

## question: vue-03-q19
```json
{
  "title": "원시 값을 reactive로 감싼 카운터",
  "topics": [
    "compare"
  ],
  "tags": [
    "ref-vs-reactive"
  ],
  "group": "compare",
  "type": "mc",
  "revision": 2,
  "sourceRefs": [
    "VUE-L01 반응성과 ref p.22-23",
    "https://vuejs.org/guide/essentials/reactivity-fundamentals.html#limitations-of-reactive"
  ],
  "difficulty": 2,
  "verification": "run",
  "correctChoiceId": "c"
}
```
### stem
다음 컴포넌트에서 버튼을 한 번 누른 뒤 `<p>`에 보이는 값과 개발 모드 콘솔의 내용으로 알맞은 것은?

```vue
<script setup>
import { reactive } from 'vue'
let count = reactive(0)
function inc() {
  count++
}
</script>
<template>
  <button @click="inc">+</button>
  <p>{{ count }}</p>
</template>
```
### choice: a
`1`로 바뀐다. `reactive`가 숫자도 프록시로 감싸서 변경을 추적한다
### choice: b
`NaN`이 된다. 숫자를 감싼 반응형 객체에 `++`를 적용했기 때문이다
### choice: c
`0` 그대로이고 원시 값은 반응형이 못 된다는 경고가 나온다. 원시 값은 `ref`를 쓴다
### choice: d
`TypeError`가 난다. `let`으로 선언한 변수는 반응형으로 쓸 수 없다

## question: vue-03-q20
```json
{
  "title": "화살표 함수로 만든 Option 스토어 액션",
  "topics": [
    "store"
  ],
  "tags": [
    "pinia-state-action"
  ],
  "group": "store",
  "type": "mc",
  "revision": 1,
  "sourceRefs": [
    "VUE-L09 Pinia p.15"
  ],
  "difficulty": 3,
  "verification": "run",
  "correctChoiceId": "a"
}
```
### stem
다음 Option 스토어를 만든 뒤 `useCount().inc()`를 호출했다. 결과로 알맞은 것은?

```js
import { defineStore } from 'pinia'

export const useCount =
  defineStore('count', {
    state: () => ({ n: 0 }),
    actions: {
      inc: () => {
        this.n++
      }
    }
  })
```
### choice: a
`this`가 없어 `TypeError`가 난다
### choice: b
`n`이 `1`이 되며 화살표 함수에서도 `this`는 스토어를 가리킨다
### choice: c
`n`이 `0`으로 남으며 오류 없이 아무 일도 하지 않는다
### choice: d
`n`이 `1`이 되지만 `this`를 쓴 것에 대한 경고가 출력된다

## question: vue-03-q21
```json
{
  "title": "컴포넌트 수명과 상태 수명의 차이",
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
    "VUE-L09 상태 관리 p.7-8",
    "VUE-L09 Pinia p.12-17"
  ],
  "difficulty": 3,
  "verification": "run",
  "correctChoiceId": "d"
}
```
### stem
다음 `Local`은 컴포넌트의 `ref`를, `Shared`는 Pinia 스토어를 쓴다. 두 버튼을 각각 한 번씩 눌러 `1`로 만든 뒤 토글 버튼을 두 번 눌러 컴포넌트를 껐다 다시 켰다. 다시 나타난 두 버튼의 값으로 알맞은 것은?

```vue
<script setup>
import { ref } from 'vue'
const n = ref(0)
</script>
<template>
  <button class="l" @click="n++">
    {{ n }}
  </button>
</template>
```

```vue
<script setup>
import { useCount } from './count.js'
const store = useCount()
</script>
<template>
  <button
    class="s"
    @click="store.n++"
  >
    {{ store.n }}
  </button>
</template>
```

```vue
<script setup>
import { ref } from 'vue'
import Local from './Local.vue'
import Shared from './Shared.vue'
const show = ref(true)
</script>
<template>
  <button
    class="t"
    @click="show = !show"
  >
    toggle
  </button>
  <template v-if="show">
    <Local />
    <Shared />
  </template>
</template>
```
### choice: a
둘 다 `1`이며 `v-if`는 컴포넌트의 지역 상태까지 보존한다
### choice: b
둘 다 `0`이며 컴포넌트가 사라지면 스토어도 함께 초기화된다
### choice: c
`Local`은 `1`이고 `Shared`는 `0`이며 지역 상태만 보존된다
### choice: d
`Local`은 `0`이고 `Shared`는 `1`이며 스토어만 컴포넌트 수명과 무관하다

## question: vue-03-q22
```json
{
  "title": "빈 HTML에 JavaScript로 화면을 그리는 렌더링 방식",
  "topics": [
    "foundation"
  ],
  "tags": [
    "spa-csr"
  ],
  "group": "foundation",
  "type": "short",
  "revision": 2,
  "sourceRefs": [
    "VUE-L01 SPA와 Vite p.38",
    "https://vuejs.org/guide/extras/ways-of-using-vue.html"
  ],
  "difficulty": 1,
  "verification": "run",
  "acceptedAnswers": [
    "CSR",
    "클라이언트 사이드 렌더링",
    "클라이언트사이드렌더링"
  ],
  "normalization": "caseFold"
}
```
### stem
Vue 앱을 배포하면 서버는 `<div id="app"></div>`만 든 HTML과 JavaScript 파일을 보내고 브라우저가 JavaScript를 실행해 이 요소 안에 화면을 만든다. 이렇게 브라우저에서 화면을 그리는 방식을 가리키는 영문 약어(세 글자)를 쓰시오.

## question: vue-03-q23
```json
{
  "title": "한 번만 렌더링하는 디렉티브",
  "topics": [
    "template"
  ],
  "tags": [
    "directive-choice"
  ],
  "group": "template",
  "type": "short",
  "revision": 1,
  "sourceRefs": [
    "VUE-L02 디렉티브 p.4"
  ],
  "difficulty": 2,
  "verification": "run",
  "acceptedAnswers": [
    "v-once",
    "once"
  ],
  "normalization": "caseFold"
}
```
### stem
`<p ___>{{ n }}</p>`처럼 요소를 처음 한 번만 렌더링하고 이후 `n`이 바뀌어도 갱신하지 않게 하는 디렉티브의 이름을 쓰시오. `v-`를 포함해 써도 된다.

## question: vue-03-q24
```json
{
  "title": "체크 상태에 대응하는 값을 정하는 속성",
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
    "true-value",
    ":true-value"
  ],
  "normalization": "caseFold"
}
```
### stem
체크박스에 `v-model`을 쓰면 기본으로 `true`와 `false`가 저장된다. `<input type="checkbox" v-model="agree" ___="Y" false-value="N" />`처럼 체크되었을 때 저장할 값을 정하는 속성의 이름을 쓰시오.

## question: vue-03-q25
```json
{
  "title": "reactive 객체의 속성을 ref로 바꾸는 함수",
  "topics": [
    "reactivity"
  ],
  "tags": [
    "ref-reactive"
  ],
  "group": "reactivity",
  "type": "short",
  "revision": 1,
  "sourceRefs": [
    "VUE-L01 반응성과 ref p.22-23"
  ],
  "difficulty": 2,
  "verification": "run",
  "acceptedAnswers": [
    "toRefs"
  ],
  "normalization": "trim"
}
```
### stem
`reactive` 객체 `state`의 속성을 `const { count } = ___(state)`처럼 구조 분해해도 반응성이 유지되도록 각 속성을 `ref`로 바꿔 주는 Vue 함수의 이름을 쓰시오. API 이름이므로 대소문자를 구분한다.

## question: vue-03-q26
```json
{
  "title": "의존 값을 자동 추적하며 즉시 실행하는 감시 함수",
  "topics": [
    "reactivity"
  ],
  "tags": [
    "watch-effect"
  ],
  "group": "reactivity",
  "type": "short",
  "revision": 1,
  "sourceRefs": [
    "VUE-L03 감시자 p.29-34"
  ],
  "difficulty": 2,
  "verification": "run",
  "acceptedAnswers": [
    "watchEffect"
  ],
  "normalization": "trim"
}
```
### stem
콜백 안에서 읽은 반응형 값을 자동으로 추적하고 등록하는 즉시 콜백을 한 번 실행한 뒤 그 값이 바뀔 때마다 다시 실행하는 Vue 함수의 이름을 쓰시오. API 이름이므로 대소문자를 구분한다.

## question: vue-03-q27
```json
{
  "title": "보낼 이벤트를 선언하는 컴파일러 매크로",
  "topics": [
    "component"
  ],
  "tags": [
    "emit-event"
  ],
  "group": "component",
  "type": "short",
  "revision": 1,
  "sourceRefs": [
    "VUE-L04 이벤트 p.37-39"
  ],
  "difficulty": 2,
  "verification": "run",
  "acceptedAnswers": [
    "defineEmits"
  ],
  "normalization": "trim"
}
```
### stem
`<script setup>`에서 `const emit = ___(['go'])`처럼 자식이 부모에게 보낼 이벤트 이름을 선언하고 `emit` 함수를 얻는 컴파일러 매크로의 이름을 쓰시오. 이 매크로는 `import` 없이 쓴다. API 이름이므로 대소문자를 구분한다.

## question: vue-03-q28
```json
{
  "title": "router.back()과 같은 go의 인자",
  "topics": [
    "router"
  ],
  "tags": [
    "route-config"
  ],
  "group": "router",
  "type": "short",
  "revision": 1,
  "sourceRefs": [
    "VUE-L06 라우터 이동 p.21-22"
  ],
  "difficulty": 2,
  "verification": "run",
  "acceptedAnswers": [
    "-1"
  ],
  "normalization": "trim"
}
```
### stem
`router.go(___)`는 방문 기록에서 한 단계 뒤로 이동하는 `router.back()`과 같은 동작을 한다. 빈칸에 들어갈 정수를 쓰시오.

## question: vue-03-q29
```json
{
  "title": "원시 값을 담는 반응형 API",
  "topics": [
    "compare"
  ],
  "tags": [
    "ref-vs-reactive"
  ],
  "group": "compare",
  "type": "short",
  "revision": 2,
  "sourceRefs": [
    "VUE-L01 반응성과 ref p.22-23",
    "https://vuejs.org/guide/essentials/reactivity-fundamentals.html#ref"
  ],
  "difficulty": 1,
  "verification": "run",
  "acceptedAnswers": [
    "ref",
    "ref()"
  ],
  "normalization": "trim"
}
```
### stem
`const count = ___(0)`처럼 숫자 같은 원시 값도 담을 수 있고 스크립트에서 `.value`로 읽고 쓰는 반응형 API의 이름을 쓰시오.

## question: vue-03-q30
```json
{
  "title": "앱에 설치할 Pinia 인스턴스를 만드는 함수",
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
    "VUE-L09 Pinia p.12-17"
  ],
  "difficulty": 1,
  "verification": "run",
  "acceptedAnswers": [
    "createPinia"
  ],
  "normalization": "trim"
}
```
### stem
`app.use(___())`처럼 앱에 스토어를 쓸 수 있게 설치하려고 Pinia 인스턴스를 만드는 함수의 이름을 쓰시오. API 이름이므로 대소문자를 구분한다.

## question: vue-03-q31
```json
{
  "title": "쓰지 않는 값을 하위로 넘기는 두 방법의 비교",
  "topics": [
    "component"
  ],
  "tags": [
    "props-oneway",
    "provide-inject"
  ],
  "group": "component",
  "type": "essay",
  "revision": 1,
  "sourceRefs": [
    "VUE-L05 provide와 inject p.8-11",
    "VUE-L04 props p.27"
  ],
  "difficulty": 3,
  "verification": "run",
  "rubric": [
    {
      "id": "r0",
      "criterion": "현재는 `App`이 `Mid`에 props로 넘기고 `Mid`가 다시 `Deep`에 넘기는 단계별 전달이며 값이 바뀌면 각 단계의 props가 갱신되어 화면이 바뀐다고 서술한다",
      "points": 2
    },
    {
      "id": "r1",
      "criterion": "`App`에서 `provide('theme', theme)`로 제공하고 `Deep`에서 `inject('theme')`로 받으면 `Mid`의 전달 코드를 지울 수 있다고 서술한다",
      "points": 2
    },
    {
      "id": "r2",
      "criterion": "반응성을 유지하려면 `theme.value`가 아니라 `ref` 자체를 제공해야 한다고 서술한다",
      "points": 2
    },
    {
      "id": "r3",
      "criterion": "props는 데이터 출처와 흐름이 코드에 드러나 추적과 재사용이 쉽지만 층이 깊으면 중간 컴포넌트가 번거롭다고 서술하고 `provide/inject`는 중간 코드가 줄지만 출처가 암시적이라 추적이 어렵다고 서술한다",
      "points": 2
    },
    {
      "id": "r4",
      "criterion": "가까운 부모와 자식 사이나 컴포넌트 계약을 분명히 해야 하면 props를, 여러 층 아래 다수의 자손이 공통으로 쓰는 값이면 `provide/inject`를 고른다는 기준을 서술한다",
      "points": 2
    }
  ],
  "modelAnswer": "**(1)** 값은 `App`의 `theme` → `Mid`의 props → `Deep`의 props 순으로 단계마다 전달된다. `dark` 버튼이 `theme`을 바꾸면 `App`이 다시 렌더링되어 `Mid`에 새 값이 내려가고 `Mid`가 다시 `Deep`에 내려보내 `Deep`의 `<p>`가 `dark`로 바뀐다.\n\n**(2)** `App`에서 `provide('theme', theme)`를 호출하고 `Deep`에서 `const theme = inject('theme')`로 받는다. `Mid`는 `theme`을 몰라도 되어 props 선언과 전달이 사라진다. 이때 `theme.value`가 아니라 `ref` 자체를 제공해야 `Deep`이 같은 `ref`를 읽어 버튼을 누르면 `dark`로 갱신된다.\n\n**(3)** props 방식은 흐름이 코드에 그대로 드러나 추적하기 쉽고 컴포넌트의 입력이 분명하지만 중간 컴포넌트가 쓰지 않는 값도 선언하고 넘겨야 한다. `provide/inject`는 중간 컴포넌트가 깨끗해지지만 값이 어디서 오는지 코드만 봐서는 알기 어렵고 제공자와 소비자가 키 이름으로 느슨하게 묶인다.\n\n**(4)** 한두 단계 안에서 전달하거나 컴포넌트의 입력을 분명히 해야 하면 props를 고른다. 테마나 언어처럼 여러 층 아래의 많은 자손이 공통으로 쓰는 값이면 `provide/inject`를 고르되 바꾸는 쪽은 제공자가 함수로 내려주어 책임을 분명히 한다."
}
```
### stem
다음 `App`은 `theme`을 가지고 있고 `Mid`는 이 값을 쓰지 않은 채 `Deep`에 그대로 넘기기만 한다. (1) 현재 방식에서 값이 `App`에서 `Deep`까지 전달되는 흐름과 `dark` 버튼을 눌렀을 때 화면이 갱신되는 과정 (2) `provide`와 `inject`로 바꾸는 방법과 버튼을 눌러도 `Deep`이 갱신되려면 무엇을 제공해야 하는지 (3) 두 방법 각각의 장점과 단점 (4) 어떤 상황에서 어느 쪽을 고를지를 순서대로 설명하시오.

```vue
<script setup>
import { ref } from 'vue'
import Mid from './Mid.vue'
const theme = ref('light')
</script>
<template>
  <button @click="theme = 'dark'">
    dark
  </button>
  <Mid :theme="theme" />
</template>
```

```vue
<script setup>
import Deep from './Deep.vue'
defineProps(['theme'])
</script>
<template>
  <Deep :theme="theme" />
</template>
```

```vue
<script setup>
defineProps(['theme'])
</script>
<template>
  <p>{{ theme }}</p>
</template>
```

## question: vue-03-q32
```json
{
  "title": "화면 이동 뒤에도 유지할 필터와 화면별 입력값의 위치",
  "topics": [
    "integration"
  ],
  "tags": [
    "state-placement"
  ],
  "group": "integration",
  "type": "essay",
  "revision": 1,
  "sourceRefs": [
    "VUE-L09 상태 관리 p.7-8",
    "VUE-L09 Pinia p.12-17",
    "VUE-L06 라우트 설정 p.19-24"
  ],
  "difficulty": 3,
  "verification": "run",
  "rubric": [
    {
      "id": "r0",
      "criterion": "다른 경로로 이동하면 목록 컴포넌트가 제거되어 `setup`의 지역 `ref`인 `filter`도 함께 사라지고 돌아오면 초깃값으로 새로 만들어진다고 서술한다",
      "points": 2
    },
    {
      "id": "r1",
      "criterion": "필터는 화면을 떠났다 돌아와도 남아야 하므로 컴포넌트 수명과 무관한 Pinia 스토어에 둔다고 서술한다. 주소의 쿼리에 두는 방식도 근거가 있으면 허용한다",
      "points": 2
    },
    {
      "id": "r2",
      "criterion": "메모는 상세 화면 안에서만 쓰고 벗어나면 버려도 되므로 컴포넌트의 지역 `ref`로 두는 것이 알맞다고 서술한다",
      "points": 2
    },
    {
      "id": "r3",
      "criterion": "목록이 스토어의 `filter`를 `v-model` 등으로 읽고 바꾸며 돌아오면 같은 스토어 값을 다시 읽어 입력칸과 걸러진 목록이 복원된다고 서술한다",
      "points": 2
    },
    {
      "id": "r4",
      "criterion": "값을 어디에 둘지는 얼마나 넓은 범위에서 공유하고 얼마나 오래 유지해야 하는지로 정하며 모든 상태를 스토어에 넣지 않는다는 기준을 서술한다",
      "points": 2
    }
  ],
  "modelAnswer": "**(1)** 라우터가 `/`에서 `/detail/...`로 이동하면 목록 컴포넌트가 제거되고 `setup`에서 만든 지역 `ref`인 `filter`도 함께 사라진다. `목록`으로 돌아오면 컴포넌트가 새로 만들어져 `filter`가 빈 문자열에서 다시 시작한다. 상세의 `memo`도 같은 이유로 매번 비어 있다.\n\n**(2)** 필터는 화면을 떠났다 돌아와도 남아야 하는 값이므로 컴포넌트 수명과 무관한 Pinia 스토어에 둔다. 목록과 다른 화면이 함께 읽을 수도 있다. 주소의 쿼리에 담으면 새로 고침과 공유에도 남지만 이 문제에서는 스토어가 단순하다.\n\n**(3)** 메모는 상세 화면 안에서만 쓰고 벗어나면 버려도 된다고 정했으므로 컴포넌트의 지역 `ref`로 둔다. 스토어에 올리면 필요 없이 앱 전체에 남아 다른 상품의 메모와 섞이는 문제도 생긴다.\n\n**(4)** 고친 뒤에는 목록의 입력칸이 스토어의 `filter`와 `v-model`로 연결된다. `키`를 입력하고 상세로 갔다가 돌아오면 목록이 새로 만들어져도 스토어에서 `키`를 읽어 입력칸과 걸러진 목록이 복원된다. `memo`는 상세가 제거될 때 사라져 다시 들어오면 비어 있다.\n\n**기준:** 여러 화면이 공유하거나 화면을 벗어나도 유지해야 하는 값만 스토어에 두고 한 화면 안에서 끝나는 값은 지역 상태로 둔다."
}
```
### stem
다음 상품 목록과 상세 화면에서 사용자가 목록의 입력칸에 `키`를 입력해 목록을 걸러 본 뒤 상품을 눌러 상세로 갔다가 `목록` 링크로 돌아오면 입력칸이 비어 있고 목록도 처음 상태이다. 상세의 메모(`memo`)에 쓴 글도 목록으로 갔다 오면 없어진다. 팀은 필터는 돌아왔을 때 유지하고 메모는 상세 화면을 벗어나면 버려도 된다고 정했다. (1) 지금 필터가 사라지는 이유 (2) 필터를 어디에 두어야 하고 왜 그런지 (3) 메모를 어디에 두어야 하고 왜 그런지 (4) 고친 뒤 목록 → 상세 → 목록으로 이동할 때 두 값이 어떻게 되는지를 순서대로 설명하시오. `App.vue`에는 경로에 맞는 컴포넌트를 표시하는 자리가 있다고 가정한다.

```vue
<script setup>
import { ref, computed } from 'vue'
const filter = ref('')
const all = ['키보드', '마우스']
const shown = computed(() =>
  all.filter(
    (n) => n.includes(filter.value)
  )
)
</script>
<template>
  <input v-model="filter" />
  <RouterLink
    v-for="n in shown"
    :key="n"
    :to="'/detail/' + n"
  >
    {{ n }}
  </RouterLink>
</template>
```

```vue
<script setup>
import { ref } from 'vue'
const memo = ref('')
</script>
<template>
  <textarea v-model="memo" />
  <RouterLink to="/">
    목록
  </RouterLink>
</template>
```
