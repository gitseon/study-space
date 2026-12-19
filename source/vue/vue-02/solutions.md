## question: vue-02-q01
### solution
정답 근거: `createRouter`로 만든 라우터는 `app.use(router)`를 호출해야 앱에 설치되고 그때 `RouterLink`와 `RouterView`가 전역으로 등록된다. 풀이: `main.js`가 `router`를 `import`만 하고 `use`하지 않으므로 두 태그는 등록되지 않은 컴포넌트로 남는다. 고치려면 `createApp(App).use(router).mount('#app')`처럼 `mount` 앞에 설치한다. 주의점: `use`는 `mount`보다 먼저 호출한다.
### choice-explanation: a
라우터는 `app.use(router)`로 앱에 설치해야 `RouterLink`와 `RouterView`가 전역 컴포넌트로 등록된다. `import`만으로는 설치되지 않아 두 태그를 알 수 없는 요소로 처리한다.
### choice-explanation: b
라우터 플러그인을 설치하면 `RouterView`는 전역으로 등록되어 `import` 없이 쓸 수 있다. 빠진 것은 `import`가 아니라 설치이다.
### choice-explanation: c
마운트에 실패했다면 `App.vue`의 다른 내용도 보이지 않는다. 일부만 비어 있으므로 마운트 대상은 맞다.
### choice-explanation: d
`/`와 `Home`이 이미 등록되어 있고 `RouterLink`도 알 수 없는 요소로 처리되므로 라우트 정의가 원인이 아니다.

## question: vue-02-q02
### solution
정답 근거: `<script setup>`에서 템플릿이 쓰는 컴포넌트는 `import`한 식별자이다. 풀이: `MyBtn`은 어디에도 선언되지 않아 Vue가 컴포넌트가 아니라 HTML 요소 `mybtn`으로 만들고 `Failed to resolve component` 경고를 낸다. 고치려면 `<MyButton>`으로 쓰거나 가져오는 이름을 맞춘다. 주의점: 오타는 오류 화면 없이 빈 자리로만 나타나므로 콘솔 경고가 단서이다.
### choice-explanation: a
`<script setup>`에서는 `import`한 이름이 템플릿에서 쓰는 컴포넌트 이름이 된다. `MyBtn`은 가져온 적이 없어 일반 요소로 렌더링되고 경고가 나온다.
### choice-explanation: b
`<script setup>`의 `import`는 별도 등록 없이 템플릿에서 바로 쓸 수 있다. 등록이 필요한 것은 옵션 API의 방식이다.
### choice-explanation: c
템플릿만 있는 단일 파일 컴포넌트도 정상적인 컴포넌트이다. `<script>`는 필수가 아니다.
### choice-explanation: d
태그 안의 내용은 자식의 `<slot />` 자리에 들어간다. 글자를 넣는 것 자체는 오류가 아니다.

## question: vue-02-q03
### solution
정답 근거: 일반 속성 `href="link"`는 문자열 `link`를 그대로 넣고 `:href="link"`는 `link`를 JavaScript 표현식으로 계산한다. 풀이: 실행하면 `href`가 `link`이고 `:href`로 바꾸면 `/about`이 된다. 흔한 실수: 속성에 `{{ }}`를 쓰는 것이다. 보간은 텍스트 위치에서만 동작한다.
### choice-explanation: a
속성에 변수 이름만 적으면 값이 치환되지 않으므로 `href`는 `/about`이 아니다.
### choice-explanation: b
속성 안에서는 `{{ }}` 보간이 동작하지 않는다. 속성에는 `v-bind`를 써야 한다.
### choice-explanation: c
`href`는 글자 `link`로 존재한다. `ref` 여부는 속성 생성과 무관하며 필요한 것은 바인딩이다.
### choice-explanation: d
속성 값은 따옴표 안의 글자가 그대로 쓰인다. 변수를 값으로 넣으려면 `v-bind`의 축약형 `:`를 붙여 표현식으로 만든다.

## question: vue-02-q04
### solution
정답 근거: `.prevent`는 `event.preventDefault()`를 호출하는 이벤트 수식어이다. 풀이: `submit` 이벤트를 취소 가능한 이벤트로 보내 보면 수식어가 없을 때 기본 동작이 막히지 않고 `.prevent`를 붙이면 막힌다. 비교: `.stop`은 전파를 막고 `.prevent`는 기본 동작을 막는다. 두 목적을 구분해서 쓴다.
### choice-explanation: a
`submit` 이벤트는 `form`에서 정상적으로 발생해 `save`도 실행된다. 이벤트 이름이 문제가 아니라 기본 동작이 문제이다.
### choice-explanation: b
`.stop`은 이벤트가 부모로 퍼지는 것을 막을 뿐 브라우저의 기본 동작은 막지 못한다.
### choice-explanation: c
`form`의 `submit` 이벤트는 기본 동작으로 페이지를 이동한다. `.prevent` 수식어는 `event.preventDefault()`를 대신해 이를 막는다.
### choice-explanation: d
함수는 `ref`로 감쌀 필요가 없다. `save`는 이미 실행되고 있다.

## question: vue-02-q05
### solution
정답 근거: `<input>`의 값은 문자열이고 `v-model`은 이를 그대로 저장한다(`type="number"`나 `.number`가 있을 때만 숫자가 된다). 풀이: `'2' + 1`은 문자열 이어 붙이기로 `'21'`이다. `v-model.number`로 고치면 `2 + 1`이어서 `3`이다. 주의점: 숫자로 보이는 입력값도 타입은 문자열이다.
### choice-explanation: a
`type`이 없는 입력칸의 값은 문자열이어서 숫자 덧셈이 되지 않는다. `.number` 수식어가 있어야 숫자로 바뀐다.
### choice-explanation: b
입력 후의 값은 `'2'`이고 문자열 이어 붙이기가 일어난다. `NaN`이 되지 않는다.
### choice-explanation: c
`computed`는 식을 그대로 계산하므로 `+ 1`을 무시하지 않는다.
### choice-explanation: d
`v-model`은 `<input>`의 값을 문자열로 저장하므로 `'2' + 1`은 `'21'`이다. 숫자 계산이 필요하면 `v-model.number`를 쓴다.

## question: vue-02-q06
### solution
정답 근거: `v-if`는 조건이 거짓이면 요소를 제거하고 참이 되면 새로 만들며 `v-show`는 요소를 두고 `display` 값만 바꾼다. 풀이: 실행하면 `v-if`에서는 두 번 토글한 뒤 값이 비고 `v-show`로 바꾸면 `abc`가 남는다. 선택 기준: 자주 바꾸며 입력 상태를 유지해야 하면 `v-show`를 쓴다.
### choice-explanation: a
`v-if`가 거짓이면 요소가 DOM에서 제거되고 다시 참이 되면 새 요소가 만들어져 입력값이 초기화된다. `v-show`는 `display`만 바꾸어 같은 요소를 유지한다.
### choice-explanation: b
`v-if`는 숨기는 것이 아니라 요소를 제거한다. 그래서 새로 만들어진 입력칸은 비어 있다.
### choice-explanation: c
입력칸의 값은 DOM 요소가 가진 값이라 상태의 종류와 무관하게 요소가 새로 만들어지면 사라진다.
### choice-explanation: d
`v-show`는 요소를 만들었다 없애지 않고 `display`만 바꾸므로 입력값이 그대로 남는다.

## question: vue-02-q07
### solution
정답 근거: `<script setup>`의 코드에서 `ref`는 `.value`를 통해서만 안의 값에 접근한다. 풀이: `ok`는 `RefImpl` 객체라 `!ok`가 `false`가 되어 `return`을 건너뛰고 `saved.value++`가 실행된다. `ok.value`로 고치면 `ok`가 `false`일 때 막힌다. 흔한 실수: 템플릿에서는 `.value`가 필요 없어 스크립트에서도 생략하기 쉽다.
### choice-explanation: a
`ref`는 객체이므로 조건식에서 안의 값이 아니라 객체로 평가된다. 자동으로 풀리는 것은 템플릿에서뿐이다.
### choice-explanation: b
`.value` 증가는 핸들러에서 정상적으로 동작한다. 막히는 조건이 아니다.
### choice-explanation: c
스크립트에서 `ref`의 값은 `.value`로 읽는다. `ok` 자체는 객체여서 참으로 평가되고 `!ok`는 거짓이므로 `return`하지 않는다. `ok.value`로 검사해야 한다.
### choice-explanation: d
`ref`는 일반 객체여서 조건식에 써도 오류가 나지 않는다. 다만 항상 참이 된다.

## question: vue-02-q08
### solution
정답 근거: `computed(getter)`는 읽기 전용 ref를 돌려주며 대입하면 `Write operation failed: computed value is readonly` 경고가 난다. 풀이: 버튼을 눌러도 `double`은 `n * 2`인 `2`이다. 고치려면 `n.value`를 바꾸거나 `get`과 `set`을 모두 가진 쓰기 가능한 `computed`를 만든다.
### choice-explanation: a
`computed`에 값을 넣어도 원본 `n`이 바뀌지 않으며 대입 자체가 실패한다.
### choice-explanation: b
getter만 가진 `computed`는 읽기 전용이다. 대입은 경고만 내고 값을 바꾸지 못하므로 값을 바꾸려면 원본 `n`을 바꾸어야 한다.
### choice-explanation: c
읽기 전용 `computed`는 대입을 받아들이지 않아 `<p>`도 바뀌지 않는다.
### choice-explanation: d
대입은 개발 모드에서 경고를 출력할 뿐 예외를 던지지 않고 앱은 계속 동작한다.

## question: vue-02-q09
### solution
정답 근거: `watch(source, callback)`에서 `source`는 `ref`, 반응형 객체, 게터, 또는 이들의 배열이다. 풀이: `form.name`은 실행 시점의 문자열 `''`이라 유효한 감시 대상이 아니어서 `Invalid watch source` 경고가 나오고 `form.log`는 `0`에 머문다. `watch(() => form.name, ...)`로 고치면 입력 뒤 `1`이 된다.
### choice-explanation: a
감시 대상이 올바르지 않아 콜백이 등록되지 않으므로 입력해도 실행되지 않는다.
### choice-explanation: b
`watch`의 첫 인자는 ref, 반응형 객체, 게터 함수여야 한다. `form.name`은 문자열 값이어서 경고가 나오고 감시되지 않으므로 게터로 감싸야 한다.
### choice-explanation: c
콜백 안에서 `ref`를 바꾸는 것은 허용된다. 콜백이 호출되지 않을 뿐이다.
### choice-explanation: d
게터 함수로 감싸면 `reactive` 객체의 속성도 감시할 수 있다.

## question: vue-02-q10
### solution
정답 근거: 컴포넌트는 `setup`을 먼저 실행하고 DOM을 만든 뒤 `onMounted`를 호출한다. 풀이: 첫 `console.log(box.value)`는 `null`, 마운트 뒤 `onMounted`는 요소의 `tagName`인 `P`를 출력한다. 주의점: 템플릿 ref를 읽는 코드는 `onMounted` 이후에 둔다. `setup`에서 `box.value.tagName`을 읽으면 오류가 난다.
### choice-explanation: a
템플릿 ref는 마운트가 끝난 뒤 요소로 채워진다. `setup` 본문에서는 초깃값 `null`이고 `onMounted`에서는 `<p>`의 `tagName`인 `P`가 읽힌다.
### choice-explanation: b
`setup`이 실행되는 시점에는 요소가 만들어지지 않아 `box.value`가 아직 `null`이다.
### choice-explanation: c
`ref="box"`는 같은 이름의 `ref` 변수에 연결되어 마운트 뒤 요소로 채워지므로 `onMounted`에서는 `P`가 읽힌다.
### choice-explanation: d
`ref`는 `setup`에서 선언하는 것이 정상이고 첫 `console.log`는 `null`을 출력한다. 막히는 것은 없다.

## question: vue-02-q11
### solution
정답 근거: `props`는 최상위 속성만 읽기 전용이고 객체 prop의 내부는 부모의 반응형 객체를 그대로 가리킨다. 풀이: `props.todo.done = true`는 경고 없이 부모의 `todo.done`을 바꾸어 `<p>`가 `true`가 된다. 주의점: 오류 신호가 없어 놓치기 쉬우므로 자식은 `emit`으로 변경을 요청하고 부모가 값을 바꾸도록 나눈다.
### choice-explanation: a
`props` 객체 자체는 읽기 전용이지만 그 안의 객체는 부모와 같은 반응형 객체여서 속성을 바꾸면 부모에게 반영된다. 막는 장치가 없어 단방향 흐름을 깨기 쉽다.
### choice-explanation: b
경고가 나오는 것은 `props.todo = ...`처럼 prop 자체를 바꿀 때이다. 안쪽 속성 변경은 경고 없이 통과한다.
### choice-explanation: c
`props.todo.done`은 prop 자체의 대입이 아니므로 경고가 출력되지 않는다.
### choice-explanation: d
객체 prop은 복사되지 않고 같은 반응형 객체를 가리키므로 부모의 화면도 바뀐다.

## question: vue-02-q12
### solution
정답 근거: `defineEmits`에 객체를 넘기면 이벤트별 검증 함수를 둘 수 있고 `false`를 돌려주면 `Invalid event arguments` 경고가 나온다. 이벤트 자체는 막지 않는다. 풀이: `emit('add', -1)`은 `-1 > 0`이 거짓이라 경고가 나오지만 이벤트는 발생해 부모의 핸들러가 `log.push(-1)`을 실행하므로 `<p>`가 `-1`이 된다. 실행으로 `-1`과 경고를 확인했다. 흔한 실수: 검증이 값을 걸러 내거나 예외를 던진다고 생각하는 것이다.
### choice-explanation: a
검증이 이벤트를 막지는 않는다. 경고를 남기고 이벤트는 그대로 전달된다.
### choice-explanation: b
검증 실패는 예외가 아니라 개발 모드 경고로만 알려진다. 화면은 그대로 동작한다.
### choice-explanation: c
Vue는 인자를 고치지 않는다. 보낸 값 `-1`이 그대로 전달된다.
### choice-explanation: d
검증 함수는 잘못된 인자를 알려 주는 용도라서 `false`를 돌려주면 경고만 나온다. 이벤트는 그대로 발생해 부모가 `-1`을 받는다.

## question: vue-02-q13
### solution
정답 근거: `provide`는 현재 컴포넌트의 자손에게 값을 제공하고 `inject`는 조상 가운데 가장 가까운 제공자에서 값을 찾는다. 풀이: `Main`의 조상에는 `theme`을 제공한 컴포넌트가 없어 `injection "theme" not found` 경고와 함께 `undefined`가 된다. 고치려면 공통 조상인 `App`에서 `provide`한다.
### choice-explanation: a
형제 사이에는 주입이 전달되지 않는다. 값은 `provide`한 컴포넌트의 아래로만 내려간다.
### choice-explanation: b
주입은 `provide`한 컴포넌트의 자손에게만 전달된다. `Main`은 `Side`의 형제여서 값을 찾지 못해 `undefined`가 되고 경고가 나온다.
### choice-explanation: c
앱 전체에 제공하려면 `app.provide`를 쓴다. 컴포넌트의 `provide`는 그 컴포넌트의 자손에게만 해당한다.
### choice-explanation: d
일반 문자열도 주입할 수 있다. 비는 이유는 값의 형태가 아니라 `Main`이 제공자의 자손이 아니기 때문이다.

## question: vue-02-q14
### solution
정답 근거: 범위 있는 슬롯에서 자식이 `<slot :item="it" />`로 보낸 속성은 부모의 `v-slot`에 객체로 전달된다. 풀이: `#default="item"`은 그 객체를 `item`에 담으므로 `item.name`은 없는 값이다. `#default="{ item }"`으로 구조 분해하면 `item.name`이 `A`가 되어 `[A]`가 표시된다.
### choice-explanation: a
슬롯 속성은 `v-slot`의 값으로 받으며 `defineProps`는 필요 없다.
### choice-explanation: b
`<slot>`은 `v-for`가 있는 요소의 안쪽에서 정상적으로 반복 렌더링된다. 이 코드에서 `<li>`는 그려지고 있다.
### choice-explanation: c
슬롯 속성은 `:item="it"`처럼 보낸 이름들을 담은 객체 하나로 전달된다. `item`에는 `{ item: { name: 'A' } }`가 들어와 `item.name`이 `undefined`이다.
### choice-explanation: d
이름이 없는 `<slot>`은 기본 이름이 `default`라서 그대로 `#default`와 연결된다.

## question: vue-02-q15
### solution
정답 근거: 라우트의 `:이름` 부분이 `route.params`의 키가 된다. 풀이: 경로가 `/user/:userId`이므로 `route.params`는 `{ userId: '7' }`이고 `route.params.id`는 `undefined`라 빈 값이 출력된다. 경로를 `:id`로 바꾸거나 `route.params.userId`로 읽으면 `7`이 나온다.
### choice-explanation: a
파라미터 이름은 줄여 쓸 수 없다. 정의한 이름 그대로 읽어야 한다.
### choice-explanation: b
`route.params`의 키는 경로에 적은 이름과 같다. `:userId`로 정의했으므로 `id`는 없는 키여서 `undefined`가 되어 빈 값이 출력된다.
### choice-explanation: c
콜론은 파라미터를 뜻하는 표시일 뿐이고 이동한 주소의 `7`이 값으로 들어온다.
### choice-explanation: d
`params`는 경로 전체가 아니라 파라미터 이름과 값의 객체이다. 경로 전체는 `route.path`에 있다.

## question: vue-02-q16
### solution
정답 근거: `router.push`에서 `path`와 함께 준 `params`는 무시되고 `query`만 주소의 쿼리 문자열이 된다. 풀이: 이동 결과는 `/search`이고 `route.query.q`는 `undefined`이다. `query: { q: 'vue' }`로 고치면 주소가 `/search?q=vue`가 되고 `<p>`에 `vue`가 표시된다. 주의점: `params`는 경로의 `:이름` 자리를 채우는 데만 쓴다.
### choice-explanation: a
`path`로 이동할 때 `params`는 무시된다. 쿼리 문자열로 값을 보내려면 `query` 옵션을 써야 하며 그러면 주소가 `/search?q=vue`가 된다.
### choice-explanation: b
`params`와 `query`는 서로 다른 저장소이며 값이 자동으로 복사되지 않는다.
### choice-explanation: c
`params`는 쿼리 문자열이 되지 않는다. `path`와 함께 쓰면 오히려 무시된다.
### choice-explanation: d
`name`으로 이동해도 `params`는 `query`가 되지 않는다. 경로에 정의되지 않은 `params`는 `name`을 써도 버려진다.

## question: vue-02-q17
### solution
정답 근거: `(to, from, next)` 형태의 가드는 모든 분기에서 `next`를 호출해야 이동이 이어진다. 풀이: `/about`은 `if`에 걸리지 않아 `next`가 호출되지 않고 이동은 완료되지 않은 채 대기해 현재 경로가 `/`로 남는다. `else`에서 `next()`를 호출하거나 `return`을 쓰는 방식으로 고친다. 주의점: 대기 상태는 오류 없이 이동만 멈추므로 증상이 모호하다.
### choice-explanation: a
호출하지 않으면 통과가 아니라 이동이 끝나지 않는다. 통과시키려면 `next()`가 필요하다.
### choice-explanation: b
`next('/login')`은 `to.path`가 `/admin`일 때만 호출된다. `/about`에서는 호출되지 않는다.
### choice-explanation: c
`next` 방식의 가드는 어떤 경우에도 `next`를 정확히 한 번 호출해야 이동이 이어진다. `/about`은 조건에 걸리지 않아 `next`가 호출되지 않으므로 이동이 대기한다.
### choice-explanation: d
오류가 던져지지 않고 이동이 완료되지 않은 채 대기한다. 거부되는 것이 아니라 끝나지 않는 상태이다.

## question: vue-02-q18
### solution
정답 근거: `watch`는 감시 대상이 바뀌면 부수 효과를 실행하는 도구이며 `(새 값, 이전 값)`을 받는다. 같은 틱의 여러 변경은 모아서 한 번만 실행한다. 풀이: `up`이 `a`를 `2`로 바꾸고 곧바로 `3`으로 바꾸면 갱신 전에 콜백이 한 번 실행되어 `1->3`이 기록된다. 실행으로 `1->3`을 확인했다. 비교: `computed`는 값을 돌려줄 뿐 변경 이력과 이전 값을 알려 주지 않는다. 흔한 실수: 대입마다 콜백이 실행된다고 생각하는 것이다.
### choice-explanation: a
감시자는 값이 바뀔 때마다 동기로 실행하지 않고 같은 틱의 변경을 모아 한 번만 실행한다.
### choice-explanation: b
이전 값은 직전 대입이 아니라 콜백이 마지막으로 본 값이다. 이번에는 처음 값 `1`이다.
### choice-explanation: c
`immediate`는 등록할 때도 실행하는 옵션이다. 없어도 값이 바뀌면 콜백은 실행된다.
### choice-explanation: d
같은 틱 안에서 `a`를 두 번 바꿔도 콜백은 한 번만 실행된다. 이때 이전 값은 변경 전의 `1`이고 새 값은 마지막 `3`이다. 이전 값을 받는 것은 `computed`에는 없는 `watch`의 성격이다.

## question: vue-02-q19
### solution
정답 근거: 상태의 주인은 부모이고 자식은 `emit`으로 변경을 알린다. 부모가 핸들러를 달아 자기 상태를 바꿔야 값이 달라진다. 풀이: 부모는 `@update`를 달지 않았으므로 `n`은 `0`으로 남고 props `count`도 `0`이다. 핸들러를 `@update="(v) => n = v"`처럼 달면 `<p>`와 버튼 글자가 함께 `5`가 된다. 실행으로 핸들러가 없으면 `0/0`, 있으면 `5/5`를 확인했다. 흔한 실수: 이벤트가 자동으로 상태를 갱신한다고 생각하는 것이다.
### choice-explanation: a
props는 부모의 상태가 바뀌어야 달라진다. `emit`한 값이 자동으로 부모 상태가 되지는 않는다.
### choice-explanation: b
버튼 글자는 props `count`를 그대로 보여 준다. 자식이 값을 따로 들고 있지 않으므로 부모와 같다.
### choice-explanation: c
부모에 `@update` 핸들러가 없어 `n`은 바뀌지 않는다. 핸들러가 있어도 버튼 글자도 함께 `5`가 된다.
### choice-explanation: d
`emit`은 값을 부모에게 알리는 통로일 뿐 부모의 상태를 직접 바꾸지 않는다. 부모가 `@update`를 달지 않았으므로 아무것도 바뀌지 않는다.

## question: vue-02-q20
### solution
정답 근거: Setup 스토어(`defineStore('id', () => { ... })`)는 반환한 속성만 스토어 인스턴스에 노출한다. 풀이: `count`가 반환되지 않아 `store.count`는 `undefined`이다. `return { count, add }`로 고치면 버튼을 누른 뒤 `[1]`이 표시된다. 주의점: 스토어 안에서 쓰는 값이라도 화면과 다른 컴포넌트가 읽어야 하면 반드시 반환한다.
### choice-explanation: a
`add`는 내부의 `count`를 바꾸지만 `count`가 스토어에 노출되지 않아 화면이 읽을 수 없다.
### choice-explanation: b
`store.count`는 존재하지 않아 `0`이 아니라 빈 값이다. 갱신 문제가 아니다.
### choice-explanation: c
Setup 스토어는 `return`한 항목만 스토어의 상태와 액션이 된다. `count`는 반환하지 않아 `store.count`가 `undefined`이다.
### choice-explanation: d
`add`는 반환했으므로 정상적으로 호출된다. 오류 없이 화면만 비어 있다.

## question: vue-02-q21
### solution
정답 근거: `setup` 안에서 만든 상태는 컴포넌트 인스턴스마다 따로 생긴다. 풀이: `List`의 `cart`에만 항목이 들어가고 `Cart`의 `cart`는 비어 있어 `[0]`이다. 두 화면이 같은 장바구니를 보려면 `defineStore`로 만든 스토어에 `cart`를 두고 양쪽이 같은 스토어를 호출한다. 기준: 여러 화면이 함께 읽고 바꾸는 상태는 공용 위치에 둔다.
### choice-explanation: a
이름은 변수 이름일 뿐이며 합쳐지지 않는다. 각 컴포넌트가 자기 `ref`를 가진다.
### choice-explanation: b
형제 사이의 상태는 자동으로 공유되지 않는다. 공유하려면 부모, `provide`, 스토어 같은 방식이 필요하다.
### choice-explanation: c
`reactive`도 컴포넌트 안에서 만들면 지역 상태이다. 만드는 위치가 문제이다.
### choice-explanation: d
각 컴포넌트가 `setup`에서 만든 `ref`는 그 컴포넌트의 지역 상태이다. 둘이 이름이 같아도 서로 다른 객체이므로 화면 사이에서 공유하려면 스토어 같은 공용 위치가 필요하다.

## question: vue-02-q22
### solution
정답: setup. 허용 표기: 대소문자는 구분하지 않는다. 근거: `<script setup>`은 최상위 바인딩을 템플릿에 자동으로 노출하는 컴파일 시점 문법이다. 실행하면 `msg`를 `return`하지 않아도 `<p>`에 `hi`가 표시된다. 비교: 일반 `<script>`에서는 `setup()` 함수가 객체를 반환해야 템플릿이 값을 쓸 수 있다.

## question: vue-02-q23
### solution
정답: enter. 허용 표기: `.enter`도 정답이며 대소문자는 구분하지 않는다. 근거: `.enter` 수식어는 `keyup` 이벤트의 `key`가 `Enter`일 때만 핸들러를 실행한다. 실행해 `Enter`를 보내면 횟수가 `1`이 되고 다른 키는 `0`으로 남는다. 비교: `.esc`와 `.tab`도 같은 방식의 키 수식어이다.

## question: vue-02-q24
### solution
정답: lazy. 허용 표기: `.lazy`도 정답이며 대소문자는 구분하지 않는다. 근거: `v-model.lazy`는 `input` 이벤트 대신 `change` 이벤트에 동기화한다. 실행해 입력 이벤트만 보내면 `name`이 비어 있고 `change` 이벤트를 보내면 입력값이 반영된다. 비교: `.trim`은 공백을 제거하고 `.number`는 숫자로 바꾼다.

## question: vue-02-q25
### solution
정답: v-else-if. 허용 표기: `else-if`도 정답이며 대소문자는 구분하지 않는다. 근거: `v-else-if`는 앞의 `v-if`나 `v-else-if`가 거짓일 때 다음 조건을 검사하며 바로 앞에 `v-if` 요소가 있어야 한다. 실행해 `n`이 `2`이면 `B`만 렌더링된다. 비교: `v-else`는 조건 없이 나머지 경우를 처리한다.

## question: vue-02-q26
### solution
정답: onUnmounted. 허용 표기: 앞뒤 공백은 무시하며 대소문자는 구분한다. 근거: `onUnmounted`는 컴포넌트 인스턴스가 제거된 뒤 호출되고 `onBeforeUnmount`는 제거되기 직전에 호출된다. 실행해 `v-if`로 자식을 제거하면 `bye`가 출력된다. 주의점: 마운트 때 시작한 타이머는 여기서 정리한다.

## question: vue-02-q27
### solution
정답: name. 허용 표기: 대소문자는 구분하지 않는다. 근거: `<slot name="header">`의 `name` 속성이 슬롯의 이름이며 부모의 `#header`가 같은 이름의 슬롯에 연결된다. 실행하면 `<h1>`에 `제목`이 들어간다. 비교: 이름이 없는 슬롯은 기본 이름이 `default`이다.

## question: vue-02-q28
### solution
정답: redirect. 허용 표기: 대소문자는 구분하지 않는다. 근거: `redirect`는 일치한 경로를 다른 경로로 바꾸어 이동시키며 주소창에도 `/home`이 표시된다. 실행하면 `/`로 이동해도 현재 경로가 `/home`이 된다. 비교: `alias`는 주소를 바꾸지 않고 같은 화면을 다른 경로로도 보여 준다.

## question: vue-02-q29
### solution
정답: 캐싱. 허용 표기: `캐시`, `caching`, `cache`도 정답이며 영문은 대소문자를 구분하지 않는다. 근거: `computed`는 의존하는 반응형 값이 바뀔 때만 다시 계산하고 같은 값을 여러 번 읽어도 계산 함수를 한 번만 실행한다. 비교: `watch`는 결과를 저장하지 않고 감시 대상이 바뀔 때마다 콜백을 실행한다. 실행하면 두 번 읽어도 계산 함수는 한 번만 실행된다.

## question: vue-02-q30
### solution
정답: storeToRefs. 허용 표기: 앞뒤 공백은 무시하며 대소문자는 구분한다. 근거: `storeToRefs(store)`는 상태와 게터를 `ref`로 바꾼 객체를 돌려주어 구조 분해해도 스토어와 연결이 유지된다. 실행해 스토어의 값을 바꾸면 꺼낸 `ref`의 `.value`도 따라 바뀐다. 주의점: 액션은 `ref`가 아니므로 스토어에서 직접 구조 분해한다.

## question: vue-02-q31
### solution
채점 방법: 다섯 기준을 각각 2점으로 채점한다. 기준마다 핵심어가 있으면 2점 일부만 맞으면 1점 없으면 0점이다. 누락 예시: 자식에서 `ref`를 새로 만들어 값을 복사하면 된다고만 쓰고 부모에게 알리는 이벤트가 없으면 r2와 r3을 받지 못한다. 부모가 값을 바꾼다는 설명이 있어도 바뀐 값이 props로 다시 내려가는 흐름이 없으면 r4를 받지 못한다. 모범답안을 열어 본 것은 정답으로 기록되지 않는다.

## question: vue-02-q32
### solution
채점 방법: 다섯 기준을 각각 2점으로 채점한다. 기준마다 핵심어가 있으면 2점 일부만 맞으면 1점 없으면 0점이다. 누락 예시: 방향만 쓰고 누가 상태를 바꾸는지가 없으면 r1을 받지 못한다. `emit`이 부모 상태를 직접 바꾼다고 쓰면 r1과 r2를 받지 못한다. `v-if`가 거짓이 되는 과정이 없으면 r3을 일부만 받는다. 모범답안을 열어 본 것은 정답으로 기록되지 않는다.
