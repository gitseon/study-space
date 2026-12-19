## question: vue-02-q01
```json
{
  "title": "라우터 화면이 비는 앱 진입 파일의 원인",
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
  "difficulty": 2,
  "verification": "run",
  "correctChoiceId": "a"
}
```
### stem
다음 `main.js`로 앱을 실행하니 `App.vue`의 다른 내용은 보이지만 `<RouterLink>`와 `<RouterView>`가 있어야 할 자리가 비어 있고 콘솔에 컴포넌트를 찾지 못했다는 경고가 나온다. `router.js`에는 `/`와 `Home`이 등록되어 있고 `index.html`에는 `div#app`이 있다. 원인으로 알맞은 것은?

```js
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

createApp(App).mount('#app')
```
### choice: a
`use(router)`를 호출하지 않아 라우터가 앱에 설치되지 않았다
### choice: b
`App.vue`의 `<RouterView />`를 `<script setup>`에서 `import`하지 않았다
### choice: c
`mount('#app')`의 선택자가 `index.html`의 요소와 달라 마운트에 실패했다
### choice: d
`router.js`에 라우트가 하나도 정의되지 않아 보여 줄 화면이 없다

## question: vue-02-q02
```json
{
  "title": "가져온 이름과 다르게 쓴 컴포넌트 태그",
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
  "correctChoiceId": "a"
}
```
### stem
다음 `App.vue`를 실행했더니 저장 버튼이 나타나지 않고 콘솔에 컴포넌트를 찾지 못했다는 경고가 나온다. `MyButton.vue`의 템플릿은 `<button><slot /></button>`이다. 원인으로 알맞은 것은?

```vue
<script setup>
import MyButton from './MyButton.vue'
</script>
<template>
  <MyBtn>저장</MyBtn>
</template>
```
### choice: a
`import`한 `MyButton`과 다른 `MyBtn`을 써서 알 수 없는 요소가 된다
### choice: b
`<script setup>`에서 `import`한 컴포넌트는 `components` 옵션에 등록해야 쓸 수 있다
### choice: c
`MyButton.vue`에 `<script>`가 없어 컴포넌트로 가져올 수 없다
### choice: d
컴포넌트 태그 안에 글자를 넣을 수 없어 `props`로만 전달해야 한다

## question: vue-02-q03
```json
{
  "title": "속성에 변수를 넣지 못한 링크",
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
    "VUE-L02 동적 데이터 바인딩 p.19",
    "VUE-L02 템플릿 문법 p.11"
  ],
  "difficulty": 1,
  "verification": "run",
  "correctChoiceId": "d"
}
```
### stem
다음 컴포넌트에서 `소개` 링크를 눌렀는데 `/about`으로 이동하지 않는다. 렌더링된 `<a>`의 `href`와 알맞은 수정을 함께 고른 것은?

```vue
<script setup>
const link = '/about'
</script>
<template>
  <a href="link">소개</a>
</template>
```
### choice: a
`href`가 `/about`이며 링크 이동은 다른 원인으로 막혀 있다
### choice: b
`href`가 글자 그대로 `link`이며 `href="{{ link }}"`로 고친다
### choice: c
`href`가 없으며 `link`를 `ref`로 감싸야 속성이 생긴다
### choice: d
`href`가 글자 그대로 `link`이며 `:href="link"`로 고친다

## question: vue-02-q04
```json
{
  "title": "폼 제출 때 화면이 새로 고쳐지는 원인",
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
  "correctChoiceId": "c"
}
```
### stem
다음 컴포넌트에서 저장 버튼을 누르면 `save`는 실행되지만 이어서 페이지가 새로 고쳐진다. 원인과 수정으로 알맞은 것은?

```vue
<script setup>
function save() {
  console.log('save')
}
</script>
<template>
  <form @submit="save">
    <button>저장</button>
  </form>
</template>
```
### choice: a
`@submit`은 버튼의 `click`에만 반응하므로 `@click`으로 바꿔야 한다
### choice: b
`.stop` 수식어로 이벤트 전파를 멈추면 새로 고침이 막힌다
### choice: c
`submit`의 기본 동작이 막히지 않아서이며 `@submit.prevent`로 고친다
### choice: d
`save`를 `ref`로 감싸야 핸들러가 정상적으로 끝난다

## question: vue-02-q05
```json
{
  "title": "입력값에 1을 더했는데 이어 붙는 결과",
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
  "correctChoiceId": "d"
}
```
### stem
다음 컴포넌트에서 사용자가 입력칸에 `2`를 입력했다. 화면이 갱신된 뒤 `<p>`에 표시되는 내용과 그 이유로 알맞은 것은?

```vue
<script setup>
import { ref, computed } from 'vue'
const qty = ref('')
const next = computed(
  () => qty.value + 1
)
</script>
<template>
  <input v-model="qty" />
  <p>{{ next }}</p>
</template>
```
### choice: a
`3`이 표시되며 입력한 `2`가 숫자로 저장되어 1과 더해진다
### choice: b
`NaN`이 표시되며 처음 값이 빈 문자열이라 숫자로 바꾸는 데 실패한다
### choice: c
`2`가 표시되며 `computed`는 `+ 1`을 무시한다
### choice: d
`21`이 표시되며 입력값이 문자열이라 `+`가 글자를 이어 붙인다

## question: vue-02-q06
```json
{
  "title": "토글하면 입력값이 사라지는 조건 지시어",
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
    "VUE-L02 동적 데이터 바인딩 p.19",
    "VUE-L03 조건 렌더링 p.15-16"
  ],
  "difficulty": 2,
  "verification": "run",
  "correctChoiceId": "a"
}
```
### stem
다음 컴포넌트에서 입력칸에 `abc`를 입력한 뒤 토글 버튼을 두 번 눌러 입력칸을 닫았다 다시 열었다. 입력칸의 값과 알맞은 수정을 함께 고른 것은?

```vue
<script setup>
import { ref } from 'vue'
const open = ref(true)
</script>
<template>
  <button @click="open = !open">
    토글
  </button>
  <input v-if="open" />
</template>
```
### choice: a
값이 비어 있으며 요소가 새로 만들어지므로 `v-show`로 바꾼다
### choice: b
값이 `abc`로 유지되며 `v-if`는 요소를 숨기기만 한다
### choice: c
값이 비어 있으며 `ref`를 `reactive`로 바꾸면 값이 유지된다
### choice: d
값이 비어 있으며 `v-show`로 바꾸어도 요소가 새로 만들어져 같다

## question: vue-02-q07
```json
{
  "title": "ref 객체를 조건에 쓴 저장 함수",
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
  "difficulty": 2,
  "verification": "run",
  "correctChoiceId": "c"
}
```
### stem
다음 컴포넌트에서 `ok`는 `false`이다. 저장 버튼을 한 번 눌렀을 때 `<p>`에 표시되는 내용과 이유로 알맞은 것은?

```vue
<script setup>
import { ref } from 'vue'
const ok = ref(false)
const saved = ref(0)
function save() {
  if (!ok) return
  saved.value++
}
</script>
<template>
  <button @click="save">
    저장
  </button>
  <p>{{ saved }}</p>
</template>
```
### choice: a
`0`이 유지되며 `ref`는 안에 든 `false`로 평가되어 저장이 막힌다
### choice: b
`0`이 유지되며 `saved.value++`는 이벤트 핸들러에서 쓸 수 없다
### choice: c
`1`이 표시되며 `ok`는 `ref`라 `!ok`가 항상 거짓이다
### choice: d
오류가 발생하며 `ref`는 `if` 조건에 쓸 수 없는 값이다

## question: vue-02-q08
```json
{
  "title": "계산 속성에 값을 대입한 초기화 버튼",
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
  "difficulty": 2,
  "verification": "run",
  "correctChoiceId": "b"
}
```
### stem
다음 컴포넌트에서 초기화 버튼을 한 번 눌렀을 때 일어나는 일로 알맞은 것은?

```vue
<script setup>
import { ref, computed } from 'vue'
const n = ref(1)
const double = computed(
  () => n.value * 2
)
function reset() {
  double.value = 0
}
</script>
<template>
  <button @click="reset">
    초기화
  </button>
  <p>{{ double }}</p>
</template>
```
### choice: a
`<p>`가 `0`으로 바뀌고 원본 `n`도 함께 `0`이 된다
### choice: b
읽기 전용 경고가 나오고 `<p>`는 `2`로 남는다
### choice: c
`<p>`만 `0`으로 바뀌고 원본 `n`은 `1`로 남는다
### choice: d
오류가 던져져 앱 전체가 더 이상 동작하지 않는다

## question: vue-02-q09
```json
{
  "title": "값을 그대로 넘겨 반응하지 않는 감시자",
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
  "correctChoiceId": "b"
}
```
### stem
다음 컴포넌트에서 입력칸에 `a`를 입력한 뒤 화면이 갱신되었다. `<p>`에 표시되는 내용과 이유로 알맞은 것은?

```vue
<script setup>
import { reactive, watch } from 'vue'
const form = reactive({
  name: '',
  log: 0
})
watch(form.name, () => {
  form.log++
})
</script>
<template>
  <input v-model="form.name" />
  <p>{{ form.log }}</p>
</template>
```
### choice: a
`1`이 표시되며 `watch`는 값이 바뀔 때마다 콜백을 실행해 증가시킨다
### choice: b
`0`이 유지되며 `form.name`은 값이므로 게터로 바꿔야 한다
### choice: c
`0`이 유지되며 `watch`의 콜백 안에서는 상태를 바꿀 수 없기 때문이다
### choice: d
`0`이 유지되며 `reactive` 객체의 속성은 어떤 방식으로도 감시할 수 없어서이다

## question: vue-02-q10
```json
{
  "title": "마운트 전후의 템플릿 ref 값",
  "topics": [
    "reactivity"
  ],
  "tags": [
    "lifecycle-hooks"
  ],
  "group": "reactivity",
  "type": "mc",
  "revision": 1,
  "sourceRefs": [
    "VUE-L03 생명주기 p.37-40"
  ],
  "difficulty": 2,
  "verification": "run",
  "correctChoiceId": "a"
}
```
### stem
다음 컴포넌트를 마운트했을 때 콘솔에 출력되는 값을 순서대로 나열한 것은?

```vue
<script setup>
import { ref, onMounted } from 'vue'
const box = ref(null)
console.log(box.value)
onMounted(() => {
  console.log(box.value.tagName)
})
</script>
<template>
  <p ref="box">hi</p>
</template>
```
### choice: a
`null`에 이어 `P`가 출력되며 `setup`이 실행될 때는 DOM 요소가 아직 없기 때문이다
### choice: b
`P`에 이어 `P`가 출력되며 `ref` 변수는 처음부터 요소를 가리킨다
### choice: c
`null`에 이어 `null`이 출력되며 템플릿 ref는 `reactive`로만 연결된다
### choice: d
오류로 아무것도 출력되지 않으며 `ref`는 `onMounted` 안에서만 선언할 수 있다

## question: vue-02-q11
```json
{
  "title": "객체 props 내부를 바꾼 자식",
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
  "correctChoiceId": "a"
}
```
### stem
다음 두 컴포넌트에서 사용자가 `완료` 버튼을 한 번 눌렀다. 개발 모드에서 일어나는 일로 알맞은 것은?

```vue
<script setup>
import { reactive } from 'vue'
import Row from './Row.vue'
const todo = reactive({ done: false })
</script>
<template>
  <Row :todo="todo" />
  <p>{{ todo.done }}</p>
</template>
```

```vue
<script setup>
const props = defineProps(['todo'])
function finish() {
  props.todo.done = true
}
</script>
<template>
  <button @click="finish">
    완료
  </button>
</template>
```
### choice: a
부모의 `<p>`가 `true`가 되고 경고는 없으며 객체 내부가 직접 바뀐다
### choice: b
부모의 `<p>`는 `false`로 남고 읽기 전용이라는 경고가 출력된다
### choice: c
부모의 `<p>`가 `true`가 되고 읽기 전용 경고도 함께 출력된다
### choice: d
부모의 `<p>`는 `false`로 남고 경고도 없으며 자식이 받은 값은 복사본이다

## question: vue-02-q12
```json
{
  "title": "검증에 실패한 emit 이벤트의 처리",
  "topics": [
    "component"
  ],
  "tags": [
    "emit-event"
  ],
  "group": "component",
  "type": "mc",
  "revision": 2,
  "sourceRefs": [
    "VUE-L04 이벤트 p.37-39",
    "https://vuejs.org/guide/components/events.html#events-validation"
  ],
  "difficulty": 3,
  "verification": "run",
  "correctChoiceId": "d"
}
```
### stem
다음 자식 컴포넌트는 `add` 이벤트에 `n > 0`일 때만 `true`를 돌려주는 검증 함수를 선언했다. 버튼을 한 번 눌렀을 때 일어나는 일로 알맞은 것은?

```vue
<script setup>
import { ref } from 'vue'
import Add from './Add.vue'
const log = ref([])
</script>
<template>
  <Add @add="(n) => log.push(n)" />
  <p>{{ log.join(',') }}</p>
</template>
```

```vue
<script setup>
const emit = defineEmits({
  add: (n) => n > 0
})
</script>
<template>
  <button @click="emit('add', -1)">
    +
  </button>
</template>
```
### choice: a
검증에 실패한 이벤트는 발생하지 않아서 `<p>`는 계속 비어 있다
### choice: b
검증 함수가 예외를 던져 컴포넌트 렌더링이 중단된다
### choice: c
실패한 인자가 `0`으로 바뀌어 `<p>`에 `0`이 나온다
### choice: d
경고가 나오지만 부모 핸들러는 실행되어 `<p>`에 `-1`이 나온다

## question: vue-02-q13
```json
{
  "title": "형제 컴포넌트에서 주입을 받지 못하는 원인",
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
  "correctChoiceId": "b"
}
```
### stem
다음 `App`은 `Side`와 `Main`을 나란히 렌더링한다. `Side`는 `provide('theme', 'dark')`를 호출하고 `Main`은 `inject('theme')`를 호출한다. `Main`의 `<p>`에 표시되는 내용과 이유로 알맞은 것은?

```vue
<script setup>
import Side from './Side.vue'
import Main from './Main.vue'
</script>
<template>
  <Side />
  <Main />
</template>
```

```vue
<script setup>
import { provide } from 'vue'
provide('theme', 'dark')
</script>
<template>
  <aside>메뉴</aside>
</template>
```

```vue
<script setup>
import { inject } from 'vue'
const theme = inject('theme')
</script>
<template>
  <p>[{{ theme }}]</p>
</template>
```
### choice: a
`[dark]`가 표시되며 같은 부모 아래의 컴포넌트는 서로 `provide`한 값을 받는다
### choice: b
`[]`로 비어 있고 경고가 나오며 `provide`한 값은 자손에게만 전달된다
### choice: c
`[dark]`가 표시되며 `provide`한 값은 앱 전체에 등록된다
### choice: d
`[]`로 비어 있으며 `inject`는 `ref`로 감싼 값만 받을 수 있다

## question: vue-02-q14
```json
{
  "title": "슬롯 속성을 구조 분해하지 않은 부모",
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
  "correctChoiceId": "c"
}
```
### stem
다음 두 컴포넌트에서 `List`의 `<li>`에 이름 `A`가 표시되기를 기대했지만 `[]`처럼 비어 있다. 원인으로 알맞은 것은?

```vue
<script setup>
const items = [{ name: 'A' }]
</script>
<template>
  <ul>
    <li
      v-for="it in items"
      :key="it.name"
    >
      <slot :item="it" />
    </li>
  </ul>
</template>
```

```vue
<script setup>
import List from './List.vue'
</script>
<template>
  <List>
    <template #default="item">
      [{{ item.name }}]
    </template>
  </List>
</template>
```
### choice: a
슬롯 속성은 부모에서 `defineProps(['item'])`로만 읽을 수 있다
### choice: b
`v-for`와 `<slot>`은 함께 쓸 수 없어 슬롯이 렌더링되지 않는다
### choice: c
`#default="item"`의 `item`은 슬롯 속성 객체 전체이므로 `{ item }`으로 구조 분해해야 한다
### choice: d
`#default`는 자식이 `<slot name="default">`로 이름을 정해야 동작한다

## question: vue-02-q15
```json
{
  "title": "파라미터 이름이 다른 라우트",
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
  "difficulty": 2,
  "verification": "run",
  "correctChoiceId": "b"
}
```
### stem
다음 라우트 설정과 `UserView`에서 `/user/7`로 이동했다. `<p>`에 표시되는 내용과 이유로 알맞은 것은?

```js
const routes = [
  {
    path: '/user/:userId',
    component: UserView
  }
]
```

```vue
<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()
</script>
<template>
  <p>[{{ route.params.id }}]</p>
</template>
```
### choice: a
`[7]`이 표시되며 파라미터 이름은 읽을 때 `id`처럼 앞부분만 써도 된다
### choice: b
`[]`로 비어 있으며 `params.userId`로 읽어야 한다
### choice: c
`[:userId]`가 표시되며 콜론과 함께 적은 이름이 값으로 그대로 들어온다
### choice: d
`[/user/7]`이 표시되며 `params`는 이동한 경로 전체를 담는 문자열이다

## question: vue-02-q16
```json
{
  "title": "path와 함께 쓴 params가 버려지는 이동",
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
  "correctChoiceId": "a"
}
```
### stem
라우트 `/search`가 등록되어 있고 `Search` 컴포넌트는 `route.query.q`를 읽어 보여 준다. 다음 코드로 이동한 뒤 `<p>`에 표시되는 내용과 알맞은 수정을 함께 고른 것은?

```js
router.push({
  path: '/search',
  params: { q: 'vue' }
})
```

```vue
<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()
</script>
<template>
  <p>[{{ route.query.q }}]</p>
</template>
```
### choice: a
`[]`로 비어 있으며 경로에 없는 `params`는 버려지므로 `query: { q: 'vue' }`로 고친다
### choice: b
`[vue]`가 표시되며 `params`의 값은 자동으로 `query`에도 담긴다
### choice: c
`[vue]`가 표시되며 `path`와 `params`를 함께 쓰면 `params`가 쿼리 문자열이 된다
### choice: d
`[]`로 비어 있으며 `path` 대신 `name`을 쓰면 `params`가 `query`로 바뀐다

## question: vue-02-q17
```json
{
  "title": "next를 부르지 않아 멈추는 가드",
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
현재 경로가 `/`일 때 다음 전역 가드가 설치된 라우터에서 `/about`으로 `router.push('/about')`를 호출했다. 잠시 뒤의 상태로 알맞은 것은?

```js
router.beforeEach(
  (to, from, next) => {
    if (to.path === '/admin') {
      next('/login')
    }
  }
)
```
### choice: a
`/about`으로 이동하며 가드가 `next`를 호출하지 않으면 통과로 본다
### choice: b
`/login`으로 이동하며 가드는 조건과 상관없이 `next('/login')`을 호출한다
### choice: c
이동이 끝나지 않고 `/`에 머문다. 조건이 거짓이면 `next()`가 없다
### choice: d
오류가 던져져 `push`가 거부되며 현재 경로는 `/`로 남는다

## question: vue-02-q18
```json
{
  "title": "watch 콜백이 받는 이전 값과 실행 횟수",
  "topics": [
    "compare"
  ],
  "tags": [
    "computed-vs-watch"
  ],
  "group": "compare",
  "type": "mc",
  "revision": 2,
  "sourceRefs": [
    "VUE-L03 감시자 p.29-34",
    "https://vuejs.org/guide/essentials/watchers.html"
  ],
  "difficulty": 3,
  "verification": "run",
  "correctChoiceId": "d"
}
```
### stem
다음 컴포넌트에서 버튼을 한 번 눌렀다. 화면이 갱신된 뒤 `<p>`에 보이는 내용과 이유로 알맞은 것은?

```vue
<script setup>
import { ref, watch } from 'vue'
const a = ref(1)
const log = ref([])
watch(a, (n, o) => {
  log.value.push(o + '->' + n)
})
function up() {
  a.value = 2
  a.value = 3
}
</script>
<template>
  <button @click="up">+</button>
  <p>{{ log.join(' ') }}</p>
</template>
```
### choice: a
`1->2 2->3`이 차례로 기록된다. 값이 바뀔 때마다 콜백이 즉시 실행된다
### choice: b
`2->3`만 한 번 기록된다. 이전 값은 직전에 대입한 값이다
### choice: c
아무것도 기록되지 않는다. `immediate: true`가 있어야 실행된다
### choice: d
`1->3`만 한 번 기록된다. 감시자는 갱신 전에 한 번 모아 실행되며 이전 값과 새 값을 받는다

## question: vue-02-q19
```json
{
  "title": "부모가 받지 않은 emit 이벤트의 결과",
  "topics": [
    "compare"
  ],
  "tags": [
    "props-vs-emit"
  ],
  "group": "compare",
  "type": "mc",
  "revision": 2,
  "sourceRefs": [
    "VUE-L04 props p.27",
    "VUE-L04 이벤트 p.37-39"
  ],
  "difficulty": 2,
  "verification": "run",
  "correctChoiceId": "d"
}
```
### stem
다음 부모와 자식에서 버튼을 한 번 눌렀다. 이후 `<p>`와 버튼 글자로 알맞은 것은?

```vue
<script setup>
import { ref } from 'vue'
import Box from './Box.vue'
const n = ref(0)
</script>
<template>
  <Box :count="n" />
  <p>{{ n }}</p>
</template>
```

```vue
<script setup>
defineProps(['count'])
const emit = defineEmits(['update'])
</script>
<template>
  <button @click="emit('update', 5)">
    {{ count }}
  </button>
</template>
```
### choice: a
둘 다 `5`이다. `emit`으로 보낸 값이 props에 자동으로 반영되어 갱신된다
### choice: b
`<p>`는 `0`이고 버튼 글자는 `5`이다. 자식 화면에서만 값이 바뀐다
### choice: c
`<p>`는 `5`이고 버튼 글자는 `0`이다. 부모만 값이 바뀐다
### choice: d
둘 다 `0`이다. 자식은 알리기만 하고 부모가 `@update`로 받아 바꿔야 한다

## question: vue-02-q20
```json
{
  "title": "반환하지 않은 상태가 보이지 않는 스토어",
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
  "difficulty": 2,
  "verification": "run",
  "correctChoiceId": "c"
}
```
### stem
다음 스토어와 컴포넌트에서 `담기` 버튼을 한 번 눌렀다. 화면이 갱신된 뒤 `<p>`에 표시되는 내용과 이유로 알맞은 것은?

```js
import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useCart =
  defineStore('cart', () => {
    const count = ref(0)
    function add() {
      count.value++
    }
    return { add }
  })
```

```vue
<script setup>
import { useCart } from './cart.js'
const store = useCart()
</script>
<template>
  <button @click="store.add()">
    담기
  </button>
  <p>[{{ store.count }}]</p>
</template>
```
### choice: a
`[1]`이 표시되며 `add`가 `count`를 바꾸므로 화면에도 반영된다
### choice: b
`[0]`이 표시되며 스토어는 초깃값만 보여 주고 갱신하지 않는다
### choice: c
`[]`로 비어 있으며 `count`를 `return`하지 않았다
### choice: d
오류가 발생하며 스토어를 만드는 것부터 실패한다

## question: vue-02-q21
```json
{
  "title": "각자 선언해 공유되지 않는 장바구니 상태",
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
  "difficulty": 2,
  "verification": "run",
  "correctChoiceId": "d"
}
```
### stem
다음 `List`와 `Cart`는 같은 이름의 `cart`를 각각 선언했다. `List`의 `담기` 버튼을 한 번 눌렀을 때 `Cart`의 `<p>`에 표시되는 내용과 이유로 알맞은 것은?

```vue
<script setup>
import { ref } from 'vue'
const cart = ref([])
</script>
<template>
  <button @click="cart.push('A')">
    담기
  </button>
</template>
```

```vue
<script setup>
import { ref } from 'vue'
const cart = ref([])
</script>
<template>
  <p>[{{ cart.length }}]</p>
</template>
```
### choice: a
`[1]`이 표시되며 같은 이름의 `ref`는 앱 안에서 하나로 합쳐진다
### choice: b
`[1]`이 표시되며 형제 컴포넌트의 `ref`는 `provide` 없이도 공유된다
### choice: c
`[0]`이 표시되며 `ref`를 `reactive`로 바꾸면 공유된다
### choice: d
`[0]`이 표시되며 컴포넌트마다 따로 만든 `ref`라 공유되지 않으므로 스토어로 올려야 한다

## question: vue-02-q22
```json
{
  "title": "최상위 변수를 템플릿에 노출하는 script 속성",
  "topics": [
    "foundation"
  ],
  "tags": [
    "sfc-structure"
  ],
  "group": "foundation",
  "type": "short",
  "revision": 1,
  "sourceRefs": [
    "VUE-L04 SFC 구성 p.9"
  ],
  "difficulty": 1,
  "verification": "run",
  "acceptedAnswers": [
    "setup"
  ],
  "normalization": "caseFold"
}
```
### stem
단일 파일 컴포넌트에서 `<script ___>`처럼 `<script>` 태그에 붙이면 최상위에서 선언한 변수와 `import`한 컴포넌트가 별도의 등록이나 `return` 없이 템플릿에서 바로 쓰인다. 빈칸에 들어갈 속성의 이름을 쓰시오.

## question: vue-02-q23
```json
{
  "title": "엔터 키에만 반응하는 키 수식어",
  "topics": [
    "template"
  ],
  "tags": [
    "event-handling"
  ],
  "group": "template",
  "type": "short",
  "revision": 1,
  "sourceRefs": [
    "VUE-L02 이벤트 처리 p.31"
  ],
  "difficulty": 1,
  "verification": "run",
  "acceptedAnswers": [
    "enter",
    ".enter"
  ],
  "normalization": "caseFold"
}
```
### stem
`<input @keyup.___="send" />`에서 `Enter` 키를 눌러 손을 뗄 때만 `send`가 실행되도록 하는 키 수식어의 이름을 쓰시오. 점은 붙이지 않아도 된다.

## question: vue-02-q24
```json
{
  "title": "change 이벤트 때 갱신하는 v-model 수식어",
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
    "lazy",
    ".lazy"
  ],
  "normalization": "caseFold"
}
```
### stem
`<input v-model.___="name" />`은 글자를 입력할 때마다가 아니라 입력이 끝나 `change` 이벤트가 발생할 때 `name`을 갱신한다. 빈칸에 들어갈 수식어의 이름을 쓰시오. 점은 붙이지 않아도 된다.

## question: vue-02-q25
```json
{
  "title": "두 번째 조건을 검사하는 디렉티브",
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
  "difficulty": 1,
  "verification": "run",
  "acceptedAnswers": [
    "v-else-if",
    "else-if"
  ],
  "normalization": "caseFold"
}
```
### stem
`v-if`로 시작한 조건 블록에서 `v-else` 앞에 또 다른 조건을 검사하려고 쓰는 디렉티브의 이름을 쓰시오. `v-`를 포함해 써도 된다.

## question: vue-02-q26
```json
{
  "title": "컴포넌트가 제거된 뒤 실행하는 생명주기 훅",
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
  "difficulty": 2,
  "verification": "run",
  "acceptedAnswers": [
    "onUnmounted"
  ],
  "normalization": "trim"
}
```
### stem
컴포넌트가 DOM에서 제거된 뒤에 실행할 콜백을 등록하며 타이머나 이벤트 리스너를 정리할 때 쓰는 Composition API 함수의 이름을 쓰시오. API 이름이므로 대소문자를 구분한다.

## question: vue-02-q27
```json
{
  "title": "슬롯에 이름을 붙이는 속성",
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
    "VUE-L05 슬롯 p.16-18"
  ],
  "difficulty": 1,
  "verification": "run",
  "acceptedAnswers": [
    "name"
  ],
  "normalization": "caseFold"
}
```
### stem
자식 컴포넌트에서 `<slot ___="header" />`처럼 슬롯에 이름을 붙이면 부모가 `<template #header>`로 그 자리에 내용을 넣을 수 있다. 빈칸에 들어갈 속성의 이름을 쓰시오.

## question: vue-02-q28
```json
{
  "title": "경로를 다른 경로로 자동 이동시키는 설정",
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
    "VUE-L06 라우트 설정 p.25-26"
  ],
  "difficulty": 2,
  "verification": "run",
  "acceptedAnswers": [
    "redirect"
  ],
  "normalization": "caseFold"
}
```
### stem
다음 라우트에서 `/`로 이동하면 주소가 자동으로 `/home`으로 바뀌도록 `path` 옆에 쓰는 라우트 설정 속성의 이름을 쓰시오.

```js
const routes = [
  {
    path: '/',
    ___: '/home'
  },
  { path: '/home', component: Home }
]
```

## question: vue-02-q29
```json
{
  "title": "computed가 결과를 다시 쓰는 특성",
  "topics": [
    "compare"
  ],
  "tags": [
    "computed-vs-watch"
  ],
  "group": "compare",
  "type": "short",
  "revision": 2,
  "sourceRefs": [
    "VUE-L03 계산 속성 p.7-8",
    "https://vuejs.org/guide/essentials/computed.html#computed-caching-vs-methods"
  ],
  "difficulty": 1,
  "verification": "run",
  "acceptedAnswers": [
    "캐싱",
    "캐시",
    "caching",
    "cache"
  ],
  "normalization": "caseFold"
}
```
### stem
`computed`는 의존하는 값이 바뀌지 않으면 계산 함수를 다시 실행하지 않고 이전 결과를 그대로 돌려준다. 이렇게 계산한 결과를 저장해 두었다가 다시 쓰는 `computed`의 특성을 가리키는 말을 쓰시오.

## question: vue-02-q30
```json
{
  "title": "구조 분해해도 반응성을 유지하는 Pinia 함수",
  "topics": [
    "store"
  ],
  "tags": [
    "store-reactivity"
  ],
  "group": "store",
  "type": "short",
  "revision": 1,
  "sourceRefs": [
    "VUE-L09 Pinia p.13"
  ],
  "difficulty": 2,
  "verification": "run",
  "acceptedAnswers": [
    "storeToRefs"
  ],
  "normalization": "trim"
}
```
### stem
스토어의 상태를 `const { count } = store`처럼 구조 분해하면 반응성이 사라진다. 반응성을 유지하며 `ref`로 꺼내 쓰려고 `const { count } = ___(store)`처럼 쓰는 Pinia 함수의 이름을 쓰시오. API 이름이므로 대소문자를 구분한다.

## question: vue-02-q31
```json
{
  "title": "자식이 부모의 값을 직접 바꾸려는 코드의 수정",
  "topics": [
    "component"
  ],
  "tags": [
    "props-oneway",
    "emit-event"
  ],
  "group": "component",
  "type": "essay",
  "revision": 1,
  "sourceRefs": [
    "VUE-L04 props p.27",
    "VUE-L04 이벤트 p.37-39"
  ],
  "difficulty": 3,
  "verification": "run",
  "rubric": [
    {
      "id": "r0",
      "criterion": "`props.title`에 값을 대입했으므로 props가 읽기 전용이라는 경고가 나오며 부모의 `title`은 바뀌지 않는다고 서술한다",
      "points": 2
    },
    {
      "id": "r1",
      "criterion": "props는 부모에서 자식으로만 흐르는 읽기 전용 데이터이고 값을 소유한 부모만 바꿀 수 있다고 원인을 서술한다",
      "points": 2
    },
    {
      "id": "r2",
      "criterion": "자식이 `defineEmits`로 `update:title` 같은 이벤트를 선언하고 입력값을 담아 `emit`하도록 고친다고 서술한다",
      "points": 2
    },
    {
      "id": "r3",
      "criterion": "부모가 그 이벤트를 받아 `title`을 바꾼다고 서술한다. `@update:title`로 대입하거나 `v-model:title`을 쓰는 방식 모두 허용한다",
      "points": 2
    },
    {
      "id": "r4",
      "criterion": "부모의 `title`이 바뀌면 `<p>`가 다시 렌더링되고 새 값이 props로 내려가 입력칸에도 반영된다고 흐름을 서술한다",
      "points": 2
    }
  ],
  "modelAnswer": "**(1)** 자식이 `props.title = ...`로 prop에 값을 넣으면 개발 모드에서 `Set operation on key \"title\" failed: target is readonly` 경고가 나온다. props는 읽기 전용이라 대입이 실패하고 부모의 `title`은 그대로이므로 `<p>`는 `안녕`이다.\n\n**(2)** 원인은 props가 부모에서 자식으로만 흐르는 단방향 데이터이고 값의 소유자는 부모라는 점이다. 자식은 값을 직접 바꾸지 않고 `defineEmits(['update:title'])`로 이벤트를 선언해 입력할 때 `emit('update:title', e.target.value)`로 새 값을 요청한다.\n\n**(3)** 부모는 이벤트를 받아 자신의 상태를 바꾼다. `<TitleBox :title=\"title\" @update:title=\"title = $event\" />`로 쓰거나 같은 뜻의 `v-model:title=\"title\"`로 줄여 쓴다.\n\n**(4)** 입력하면 자식이 `update:title`을 보내고 부모가 `title`을 바꾼다. 상태가 바뀌어 부모가 다시 렌더링되면 `<p>`가 새 글자를 표시하고 바뀐 값이 `title` prop으로 내려가 입력칸도 같은 값을 보여 준다."
}
```
### stem
다음은 제목을 편집하는 부모와 자식 컴포넌트이다. 사용자가 입력칸에 글자를 입력했는데 부모의 `<p>`는 `안녕` 그대로이고 콘솔에 경고가 나온다. (1) 어떤 경고가 나오고 왜 부모의 값이 바뀌지 않는지 (2) 자식 컴포넌트를 어떻게 고칠지 (3) 부모 컴포넌트를 어떻게 고칠지 (4) 고친 뒤 입력한 글자가 `<p>`와 입력칸에 반영되는 흐름을 순서대로 설명하시오.

```vue
<script setup>
import { ref } from 'vue'
import TitleBox from './TitleBox.vue'
const title = ref('안녕')
</script>
<template>
  <TitleBox :title="title" />
  <p>{{ title }}</p>
</template>
```

```vue
<script setup>
const props = defineProps(['title'])
function change(e) {
  props.title = e.target.value
}
</script>
<template>
  <input
    :value="props.title"
    @input="change"
  />
</template>
```

## question: vue-02-q32
```json
{
  "title": "모달의 열림 상태로 비교하는 props와 emit",
  "topics": [
    "integration"
  ],
  "tags": [
    "data-flow-compare"
  ],
  "group": "integration",
  "type": "essay",
  "revision": 2,
  "sourceRefs": [
    "VUE-L04 props p.27",
    "VUE-L04 이벤트 p.37-39",
    "https://vuejs.org/guide/components/events.html"
  ],
  "difficulty": 3,
  "verification": "run",
  "rubric": [
    {
      "id": "r0",
      "criterion": "props는 부모에서 자식으로 내려가는 방향이고 emit은 자식에서 부모로 올라가는 방향이라고 서술한다",
      "points": 2
    },
    {
      "id": "r1",
      "criterion": "자식은 받은 props를 읽기만 하고 직접 바꿀 수 없으며 emit은 변경을 요청하거나 알릴 뿐이고 상태를 실제로 바꾸는 주체는 값을 가진 부모라고 서술한다",
      "points": 2
    },
    {
      "id": "r2",
      "criterion": "`닫기` 클릭으로 자식이 `close` 이벤트를 `emit`하고 부모의 `@close` 핸들러가 `open`을 `false`로 바꾼다고 서술한다",
      "points": 2
    },
    {
      "id": "r3",
      "criterion": "바뀐 `open`이 props로 다시 내려가 자식의 `v-if`가 거짓이 되어 모달이 사라진다고 서술한다",
      "points": 2
    },
    {
      "id": "r4",
      "criterion": "자식이 props를 직접 바꾸면 경고가 나오고 값이 바뀌지 않으며 데이터 흐름이 한 방향이어야 상태 변경 위치를 추적할 수 있다고 이유를 서술한다",
      "points": 2
    }
  ],
  "modelAnswer": "**(1)** props는 부모에서 자식으로 내려가는 방향이다. emit은 자식에서 부모로 이벤트를 올려보내는 방향이다.\n\n**(2)** 자식은 받은 props를 읽기만 하며 대입하면 경고가 나오고 값이 바뀌지 않는다. 자식은 emit으로 변경을 요청하고 알릴 뿐이며 `open`이라는 상태를 실제로 바꾸는 것은 그 값을 가진 부모이다.\n\n**(3)** 사용자가 `닫기`를 누르면 자식이 `close` 이벤트를 `emit`한다. 부모의 `@close` 핸들러가 실행되어 `open`을 `false`로 바꾼다. 바뀐 값이 `open` props로 다시 내려가 자식의 `v-if=\"open\"`이 거짓이 되고 모달이 사라진다.\n\n**(4)** 자식이 `open`을 직접 바꾸려 하면 읽기 전용 경고가 나오고 값도 바뀌지 않는다. 값이 위에서 아래로만 흐르고 변경은 소유한 부모에서만 일어나야 어디서 상태가 바뀌었는지 추적할 수 있다.\n\n**기준:** 값은 props로 내리고 변경 요청은 emit으로 올리며 바꾸는 것은 부모이다."
}
```
### stem
다음 부모는 모달의 열림 상태 `open`을 갖고 자식 `Modal`은 닫기 버튼을 가진다. (1) props와 emit이 데이터를 전달하는 방향을 비교하고 (2) 전달받은 데이터의 수정 권한과 상태 변경 주체를 기준으로 비교한 뒤 (3) `닫기`를 눌렀을 때 `open`이 바뀌어 모달이 사라지기까지의 흐름을 순서대로 쓰고 (4) 자식이 `open`을 직접 바꾸면 안 되는 이유를 서술하시오.

```vue
<script setup>
import { ref } from 'vue'
import Modal from './Modal.vue'
const open = ref(true)
</script>
<template>
  <Modal
    :open="open"
    @close="open = false"
  />
</template>
```

```vue
<script setup>
defineProps(['open'])
defineEmits(['close'])
</script>
<template>
  <div v-if="open">
    <button @click="$emit('close')">
      닫기
    </button>
  </div>
</template>
```
