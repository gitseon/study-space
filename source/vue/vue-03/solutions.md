## question: vue-03-q01
### solution
정답 근거: 앱이 처음 렌더링되는 `mount` 시점에 `RouterView`가 전역 컴포넌트로 등록되어 있어야 한다. 풀이: `mount` 뒤에 `use(router)`를 호출하면 `Failed to resolve component: RouterView` 경고가 나오고 `<routerview>` 요소만 남는다. `use`를 `mount` 앞으로 옮기면 `Home`이 표시된다. 주의점: 플러그인 설치는 항상 마운트 전에 끝낸다.
### choice-explanation: a
플러그인은 이미 렌더링된 화면에 소급 적용되지 않는다. 실행해 보면 `Home`이 나타나지 않는다.
### choice-explanation: b
`mount`가 먼저 실행되면 그 시점의 렌더링에서 `RouterView`가 아직 등록되지 않아 알 수 없는 요소가 된다. 플러그인은 `mount` 앞에서 설치해야 한다.
### choice-explanation: c
순서가 어긋나도 예외는 던져지지 않고 경고만 출력되며 해당 컴포넌트만 비어 있다.
### choice-explanation: d
해석에 실패한 컴포넌트는 이후에 경로가 바뀌어도 다시 해석되지 않는다. 화면은 비어 있는 채로 남는다.

## question: vue-03-q02
### solution
정답 근거: 부모가 자식에게 넘긴 `class`, `style`, 이벤트 같은 속성은 자식의 단일 루트 요소에 자동으로 붙는다. 풀이: 루트가 `<h1>`과 `<p>`로 둘이어서 자동 전달이 되지 않고 `Extraneous non-props attributes` 경고가 나오며 두 요소 모두 `class`가 없다. 고치려면 루트를 하나로 감싸거나 원하는 요소에 `v-bind="$attrs"`를 직접 붙인다.
### choice-explanation: a
루트가 여럿일 때 첫 번째 요소가 속성을 대신 받는 규칙은 없다. 속성은 어떤 요소에도 붙지 않는다.
### choice-explanation: b
속성은 여러 요소에 복사되지 않는다. 두 루트 중 어느 쪽에도 자동으로 붙지 않는다.
### choice-explanation: c
부모가 넘긴 `class`는 루트 요소가 하나일 때만 자동으로 붙는다. 루트가 둘이면 어디에 붙일지 정할 수 없어 경고가 나오고 속성이 버려진다.
### choice-explanation: d
Vue는 래퍼 요소를 자동으로 만들지 않는다. 루트를 하나로 감싸는 것은 작성자가 직접 해야 한다.

## question: vue-03-q03
### solution
정답 근거: 보간식은 값을 `toDisplayString`으로 바꾼다. `null`과 `undefined`는 빈 문자열, 객체와 배열은 `JSON.stringify`, 나머지는 `String`으로 변환한다. 풀이: `a`는 빈 문자열, `b`는 `0`, `c`는 `false`이고 `d`는 `{ "n": 1 }` 모양이다. 주의점: 조건식처럼 거짓 값을 숨겨 주는 것이 아니므로 `0`이 나오면 `v-if`로 따로 처리한다.
### choice-explanation: a
보간식은 `null`과 `undefined`를 빈 문자열로, `0`과 `false`는 그대로 글자로 바꾸고 객체는 `JSON.stringify`로 보기 좋게 출력한다.
### choice-explanation: b
`null`은 글자 `null`이 아니라 빈 문자열이 되며 객체도 `[object Object]`가 아니라 JSON으로 출력된다.
### choice-explanation: c
`0`과 `false`는 거짓 값이어도 글자 `0`과 `false`로 출력된다. 객체도 빈 줄이 아니다.
### choice-explanation: d
`false`는 빈 문자열이 아니라 `false`로 출력되고 객체의 키는 JSON 규칙에 따라 따옴표로 감싸진다.

## question: vue-03-q04
### solution
정답 근거: `.self` 수식어는 `event.target === event.currentTarget`일 때만 핸들러를 실행한다. 풀이: 버튼 클릭은 `div`로 퍼지지만 대상이 버튼이라 `n`이 그대로 `0`이고 `div`의 빈 곳을 누르면 `1`이 된다. 비교: `.stop`은 퍼지는 것을 막고 `.self`는 퍼져 온 이벤트를 무시한다.
### choice-explanation: a
버튼 클릭은 `div`까지 퍼지지만 `.self` 때문에 대상이 버튼이면 실행되지 않는다.
### choice-explanation: b
`div` 자신이 대상인 클릭에는 정상적으로 실행된다. 그래서 값은 `0`이 아니다.
### choice-explanation: c
`.self`가 붙으면 `event.target`이 그 요소 자신일 때만 핸들러가 실행된다. 버튼 클릭은 `div`까지 퍼져도 대상이 버튼이라 무시되고 빈 곳 클릭만 센다.
### choice-explanation: d
`.self`는 안쪽 요소가 아니라 이 요소 자신이 대상일 때를 센다. 센 것은 빈 곳 클릭이다.

## question: vue-03-q05
### solution
정답 근거: `option`의 `value="..."`는 문자열이고 `:value="..."`는 표현식의 결과 타입을 그대로 `v-model`에 전달한다. 풀이: `M`은 `"2"`이므로 `string`, `S`는 `1`이므로 `number`이다. 주의점: 숫자로 비교하려면 `:value`로 바인딩하거나 `v-model.number`를 쓴다.
### choice-explanation: a
`:value`로 바인딩한 값은 문자열로 바뀌지 않고 원래 타입을 유지하므로 `S`를 선택하면 `number`이다.
### choice-explanation: b
`value="2"`는 문자열이고 `:value="1"`은 숫자 `1`을 바인딩하므로 선택한 `option`의 값 타입이 그대로 `size`에 담긴다.
### choice-explanation: c
`value="2"`처럼 글자로 적은 값은 숫자로 바뀌지 않아 `M`을 선택하면 `string`이다.
### choice-explanation: d
타입은 선택 순서와 무관하며 `option`을 어떻게 적었는지에 따라 정해진다. 순서가 반대이다.

## question: vue-03-q06
### solution
정답 근거: Vue 3에서는 같은 요소에 `v-if`와 `v-for`가 함께 있으면 `v-if`가 먼저 평가된다. 풀이: `u`가 아직 없는 상태에서 `u.active`를 읽어 `Cannot read properties of undefined` 오류가 난다. `const actives = computed(() => users.filter((u) => u.active))`로 걸러 낸 뒤 `v-for="u in actives"`로 반복하면 `A`만 표시된다. 주의점: 조건이 반복 변수에 의존하면 반드시 배열을 먼저 거른다.
### choice-explanation: a
오류의 원인은 평가 순서이며 `key`는 이미 지정되어 있다. `key`를 더해도 오류는 그대로이다.
### choice-explanation: b
같은 요소에 쓸 수 있으며 순서와 우선순위가 문제이다. `v-else`는 앞의 `v-if`가 있어야 쓸 수 있어 해결책이 아니다.
### choice-explanation: c
값의 타입이 아니라 `u`가 정의되기 전에 읽는 것이 원인이다. 형 변환으로는 해결되지 않는다.
### choice-explanation: d
Vue 3에서 같은 요소의 `v-if`는 `v-for`보다 우선한다. 반복 변수 `u`가 아직 없는 상태로 `u.active`를 읽어 오류가 나므로 조건에 맞는 항목만 담은 배열을 만들어 `v-for`에 쓴다.

## question: vue-03-q07
### solution
정답 근거: `reactive`가 반환한 객체는 반응형이지만 그 객체를 담은 일반 변수는 반응형이 아니므로 재대입은 추적되지 않는다. 풀이: 클릭 후에도 템플릿은 이전 객체의 `n`을 읽어 `0`이다. `Object.assign(state, { n: 5 })`로 같은 객체의 속성을 바꾸거나 `ref`에 담고 `.value`를 바꾸면 `5`가 표시된다.
### choice-explanation: a
연결은 객체 단위로 이루어지며 변수가 새 객체를 가리키는 것은 알려지지 않는다. 템플릿은 이전 객체를 읽는 상태로 남는다.
### choice-explanation: b
`reactive`는 객체의 속성 접근을 추적할 뿐 `state` 변수 자체는 반응형이 아니다. 새 객체를 대입해도 템플릿은 이를 알지 못한다. 속성을 바꾸거나 `ref`를 쓴다.
### choice-explanation: c
`let`과 `const`는 반응성과 무관하다. 변수를 반응형으로 만드는 것은 `ref` 같은 API이다.
### choice-explanation: d
함수 안에서도 `reactive`를 만들 수 있다. 새 객체를 만들어도 화면이 갱신되지 않는 것이 문제이다.

## question: vue-03-q08
### solution
정답 근거: `computed`는 의존한 반응형 값이 바뀌기 전에는 마지막 결과를 재사용한다. 풀이: `t`는 반응형 의존이 없어 처음에 계산한 `Date.now()` 값이 고정된다. 버튼을 눌러 `n`이 바뀌어 다시 렌더링되어도 `t`는 같다. 비교: 매번 현재 시각이 필요하면 함수로 호출해야 한다.
### choice-explanation: a
`computed`는 안에서 읽은 반응형 값이 바뀔 때만 다시 계산한다. `Date.now()`는 반응형이 아니므로 처음 계산한 값이 계속 쓰인다.
### choice-explanation: b
`computed`는 렌더링 횟수와 상관없이 캐시를 쓰며 의존하는 반응형 값이 바뀔 때만 다시 계산한다.
### choice-explanation: c
`computed`의 캐시에는 시간 기반 만료가 없다. 무효화는 의존 값의 변화로만 일어난다.
### choice-explanation: d
`computed` 안에서도 일반 함수를 호출할 수 있다. 다만 시간의 흐름은 추적되지 않는다.

## question: vue-03-q09
### solution
정답 근거: `watch(ref)`는 `.value`의 교체를 감시하고 안쪽 속성 변경은 `deep: true`일 때 감시한다. 풀이: `user.value.age++`는 같은 객체의 속성만 바꾸므로 콜백이 실행되지 않아 `calls`는 `0`이다. `watch(user, cb, { deep: true })`로 고치면 `1`이 된다. 비교: `reactive` 객체를 직접 감시하면 기본이 깊은 감시이다.
### choice-explanation: a
`ref`가 가진 객체의 안쪽 변경은 `deep` 없이는 감시되지 않는다. `reactive` 객체를 직접 감시할 때만 기본이 깊은 감시이다.
### choice-explanation: b
`ref`는 `watch`의 대표적인 감시 대상이다. 문제는 안쪽 변경을 놓친다는 점이다.
### choice-explanation: c
`age++`는 객체를 바꾸지 않고 같은 객체의 속성만 바꾸므로 `.value`의 변경이 아니다.
### choice-explanation: d
`ref`를 감시하면 `.value`가 다른 객체로 바뀔 때만 실행된다. `user.value.age++`처럼 안쪽 속성을 바꾸는 변경은 `deep: true` 옵션이 있어야 감시한다.

## question: vue-03-q10
### solution
정답 근거: `onMounted` 같은 훅은 `setup`이 동기적으로 실행되는 동안 호출해야 현재 컴포넌트에 연결된다. 풀이: `await Promise.resolve()` 뒤에서는 활성 컴포넌트가 없어 `onMounted is called when there is no active component instance` 경고가 나오고 `ready`는 출력되지 않는다. `await` 앞으로 훅 등록을 옮기면 `ready`가 출력된다.
### choice-explanation: a
`await` 뒤에는 컴포넌트와의 연결이 끊겨 있어 훅이 등록되지 않는다. 출력되지 않는다.
### choice-explanation: b
훅은 컴포넌트마다 등록되며 이 코드에서는 등록 자체가 실패한다. 출력은 없다.
### choice-explanation: c
훅은 `setup`이 동기적으로 실행되는 동안에만 현재 컴포넌트에 등록된다. `await`로 기다린 뒤에는 활성 컴포넌트가 없어 `onMounted`가 등록되지 않고 경고가 난다.
### choice-explanation: d
컴포저블 안에서 `onMounted`를 쓰는 것은 일반적인 방식이다. 문제는 호출 시점이 `await` 뒤라는 점이다.

## question: vue-03-q11
### solution
정답 근거: `Boolean`으로 선언한 prop은 값 없이 쓴 속성을 `true`로, 생략한 속성을 `false`로 변환한다. 풀이: 첫 `<Flag on />`은 `[true]`이고 `<Flag />`는 `[false]`이다. 비교: 타입 없이 `defineProps(['on'])`로 선언하면 값 없는 속성은 빈 문자열이고 생략하면 `undefined`이다.
### choice-explanation: a
그런 결과는 타입을 선언하지 않았을 때이다. `Boolean`으로 선언하면 첫째는 `true`로 변환된다.
### choice-explanation: b
`Boolean` prop은 생략하면 `undefined`가 아니라 `false`가 된다. 둘째는 `[false]`이다.
### choice-explanation: c
값 없이 속성만 적어도 `true`로 해석되는 것이 `Boolean` prop의 규칙이다. 오류가 나지 않는다.
### choice-explanation: d
`Boolean` prop은 속성만 적으면 `true`가 되고 아예 적지 않으면 `undefined`가 아니라 `false`로 처리된다.

## question: vue-03-q12
### solution
정답 근거: `emits` 옵션에 선언한 이벤트는 컴포넌트 이벤트로만 처리되고 선언하지 않으면 부모의 리스너가 루트 요소에 네이티브 리스너로도 전달된다. 풀이: 버튼 클릭 한 번에 네이티브 리스너가 한 번, `$emit('click')`이 한 번 핸들러를 호출해 `n`이 `2`가 된다. `defineEmits(['click'])`로 선언하면 `1`이 된다.
### choice-explanation: a
네이티브 리스너가 따로 붙어 있어 `$emit`과 별개로 한 번 더 실행된다.
### choice-explanation: b
`click`도 `emit`할 수 있는 이름이다. 선언 여부에 따라 중복 실행이 생길 뿐이다.
### choice-explanation: c
`emits`에 선언하지 않은 이벤트는 부모의 `@click`이 자식 루트 요소의 네이티브 클릭 리스너로도 전달된다. 클릭 한 번에 네이티브 리스너와 `$emit` 호출이 각각 핸들러를 실행한다.
### choice-explanation: d
선언하지 않은 이벤트에서는 `@click`이 네이티브 클릭도 듣는다. 그래서 두 번 실행된다.

## question: vue-03-q13
### solution
정답 근거: `provide(key, value)`는 `value`를 그대로 전달하며 `ref`를 넘겨야 자손이 같은 `ref`를 읽어 변화를 따라간다. 풀이: `lang.value`는 글자 `ko`라 `Deep`의 `lang`은 바뀌지 않는다. `provide('lang', lang)`으로 고치면 `en`으로 갱신된다. 주의점: 값을 바꾸는 쪽도 제공자가 함수로 내려주는 편이 책임이 분명하다.
### choice-explanation: a
제공된 값이 반응형인지는 어떤 값을 넘겼는지에 달려 있다. 글자를 넘기면 반응성이 없다.
### choice-explanation: b
`ref`를 `provide`할 수 있고 오히려 그렇게 해야 반응성이 유지된다.
### choice-explanation: c
`inject`는 컴포넌트가 만들어질 때 한 번 값을 받아 올 뿐 다시 읽지 않는다.
### choice-explanation: d
`provide`는 받은 값을 그대로 전달한다. `lang.value`는 이미 글자 `ko`여서 이후 `lang`이 바뀌어도 `Deep`은 알 수 없다. 반응성을 유지하려면 `ref` 자체를 `provide`한다.

## question: vue-03-q14
### solution
정답 근거: `$slots`에는 부모가 전달한 슬롯만 들어 있으므로 `v-if="$slots.title"`로 선택적으로 렌더링할 수 있다. 풀이: 부모가 기본 슬롯만 채워 `$slots.title`이 없어 `<h1>`은 만들어지지 않고 `section`에는 `본문`만 남는다. 활용: 제목이 없을 때 여백도 만들지 않으려면 이 방식을 쓴다.
### choice-explanation: a
자식은 `$slots`에서 부모가 어떤 슬롯을 채웠는지 알 수 있다. `title`을 채우지 않아 `$slots.title`이 `undefined`이므로 `<h1>`이 만들어지지 않는다.
### choice-explanation: b
`v-if`가 거짓이면 `<h1>`은 렌더링되지 않는다. 빈 요소도 남지 않는다.
### choice-explanation: c
`<slot name="title" />`에는 폴백 내용이 없고 `<h1>` 자체가 만들어지지 않는다.
### choice-explanation: d
`$slots`는 전달된 슬롯만 가진 객체이며 없는 슬롯은 `undefined`로 읽을 수 있고 오류가 나지 않는다.

## question: vue-03-q15
### solution
정답 근거: `RouterLink`는 링크의 라우트가 현재 경로에 일치한 라우트 중에 있으면 `router-link-active`를, 정확히 같은 라우트이면 `router-link-exact-active`도 붙인다. 풀이: `/users/1`에 일치한 라우트는 부모 `/users`와 자식이므로 `목록`에 `active`가 붙고 `상세`는 `active`와 `exact-active`가 모두 붙는다. 활용: 메뉴에서 정확한 현재 항목만 강조하려면 `exact-active`를 쓴다.
### choice-explanation: a
`/users`는 `/users/1`과 일치한 부모 라우트이므로 `목록`도 `router-link-active`를 가진다.
### choice-explanation: b
정확히 일치하는 링크는 현재 경로와 같은 `상세`뿐이다. `목록`에는 붙지 않는다.
### choice-explanation: c
정확히 일치하는 쪽이 `exact-active`를 가지며 `상세`는 두 클래스를 모두 가진다. 클래스가 서로 바뀌었다.
### choice-explanation: d
`router-link-active`는 링크의 라우트가 현재 경로에 일치한 라우트 중에 있으면 붙고 부모도 포함된다. `router-link-exact-active`는 정확히 같은 라우트일 때만 붙어 `상세`에만 있다.

## question: vue-03-q16
### solution
정답 근거: 같은 라우트 레코드를 쓰는 이동은 컴포넌트를 재사용하므로 생명주기 훅이 다시 호출되지 않는다. 풀이: `onMounted`는 `/user/1`에서만 `1`을 출력하고 `route.params.id`는 반응형이라 `<p>`가 `2`로 바뀐다. 파라미터 변화에 맞춰 일을 하려면 `watch(() => route.params.id, ...)`를 쓴다.
### choice-explanation: a
컴포넌트가 새로 만들어지지 않으므로 `onMounted`는 두 번째 이동에서 다시 실행되지 않는다.
### choice-explanation: b
같은 라우트의 파라미터만 바뀌면 컴포넌트가 재사용되어 `onMounted`는 한 번만 실행된다. `route.params`는 반응형이어서 `<p>`는 갱신된다.
### choice-explanation: c
`route.params`는 반응형이어서 템플릿의 `<p>`는 `2`로 갱신된다. 갱신되지 않는 것은 `onMounted` 안의 코드이다.
### choice-explanation: d
파라미터만 바뀌는 이동에서는 컴포넌트가 새로 만들어지지 않아 `1`이 출력된다.

## question: vue-03-q17
### solution
정답 근거: 전역 가드는 리다이렉트로 시작된 이동에서도 다시 실행된다. 풀이: `/login`으로 보내는 이동에서도 `loggedIn`이 거짓이라 또 `login`으로 보내 반복이 이어지고 라우터가 `Infinite redirect in navigation guard` 오류로 `push`를 거부해 현재 경로는 `/`에 남는다. `to.name !== 'login'`을 조건에 더해 로그인 경로는 통과시킨다.
### choice-explanation: a
전역 가드는 모든 이동에서 실행된다. `/login`으로의 이동에서도 다시 실행되어 반복이 일어난다.
### choice-explanation: b
가드가 위치를 반환하면 이동이 그 위치로 바뀐다. 반환값은 무시되지 않는다.
### choice-explanation: c
쿼리는 자동으로 붙지 않으며 작성자가 반환값에 직접 넣어야 한다. 이 코드에서는 `/login`에 도달하지도 못한다.
### choice-explanation: d
`/login`으로 보내도 그 이동에서 가드가 다시 실행되어 같은 곳으로 돌려보내는 일이 끝없이 반복된다. 로그인 경로는 가드의 대상에서 제외해야 한다.

## question: vue-03-q18
### solution
정답 근거: `v-if`는 조건이 거짓이면 요소와 컴포넌트를 만들지 않고 참이 될 때마다 새로 만든다. `v-show`는 처음부터 요소를 만들어 두고 CSS `display`만 바꾼다. 풀이: 처음에 `show`만 마운트되어 `show`가 출력되고 숨김 상태이다. 한 번 누르면 `if`가 마운트되어 출력되고 다시 누르면 `if`가 제거되며 세 번째에 새로 마운트되어 `if`가 다시 출력된다. 실행으로 `show,if,if`와 처음 DOM 상태를 확인했다. 선택: 자주 켜고 끄면 `v-show`, 거의 바뀌지 않으면 `v-if`가 알맞다.
### choice-explanation: a
`v-show`는 거짓이어도 요소를 만들어 `display: none`으로 숨기므로 처음에 한 번 마운트된다. `v-if`는 참이 될 때마다 새로 만들어 두 번 마운트된다.
### choice-explanation: b
`v-show`는 거짓이어도 DOM에 있다. 켜고 끌 때 새로 마운트하지도 않는다.
### choice-explanation: c
처음 값이 `false`이므로 `v-if` 요소는 만들어지지 않는다. 반대로 `v-show` 요소가 DOM에 있다.
### choice-explanation: d
`v-show`는 한 번 마운트된 뒤 `display`만 바꾸므로 `show`는 한 번만 출력된다.

## question: vue-03-q19
### solution
정답 근거: `reactive()`는 객체 타입만 반응형으로 만든다. 숫자 같은 원시 값을 넘기면 값을 그대로 돌려주고 `value cannot be made reactive` 경고를 낸다. 풀이: `count`는 그냥 숫자 `0`이라 `count++`로 값이 바뀌어도 화면을 갱신할 방법이 없어 `<p>`는 `0`으로 남는다. 고치려면 `const count = ref(0)`로 만들고 `count.value++`로 바꾼다. 실행하면 원본은 `0`과 경고이고 고친 코드는 `1`이다. 흔한 실수: `reactive`가 `ref`처럼 모든 값을 감싼다고 생각하는 것이다.
### choice-explanation: a
프록시는 객체에만 만들 수 있다. 숫자 `0`은 프록시가 되지 않고 그대로이다.
### choice-explanation: b
숫자는 객체로 감싸지지 않아 `count`는 그냥 `0`이다. `++`도 정상 동작하지만 화면에 반영되지 않을 뿐이다.
### choice-explanation: c
`reactive`는 객체만 반응형으로 만들고 숫자는 그대로 돌려주며 경고한다. 그래서 `count++`는 일반 변수의 변경이라 화면이 다시 그려지지 않는다.
### choice-explanation: d
예외는 발생하지 않는다. `let` 변수도 `<script setup>`에서 템플릿에 쓸 수 있다. 다만 반응형이 아니다.

## question: vue-03-q20
### solution
정답 근거: Option 스토어의 액션은 호출될 때 `this`가 스토어로 바인딩되는 일반 함수여야 한다. 풀이: 화살표 함수 `inc`는 `this`가 모듈 수준의 `undefined`여서 `this.n++`에서 `TypeError`가 난다. `inc() { this.n++ }`처럼 메서드로 쓰면 `n`이 `1`이 된다. 주의점: 액션과 게터에서 `this`를 쓰면 화살표 함수를 피한다.
### choice-explanation: a
화살표 함수는 자기만의 `this`를 갖지 않아 모듈의 `this`인 `undefined`를 참조한다. 액션에서 스토어를 가리키려면 일반 함수로 써야 한다.
### choice-explanation: b
화살표 함수는 `this`를 바인딩하지 않으므로 스토어를 가리키지 않는다. 호출하면 오류가 난다.
### choice-explanation: c
`undefined`의 속성을 읽는 코드이므로 조용히 넘어가지 않고 `TypeError`가 던져진다.
### choice-explanation: d
경고가 아니라 오류가 던져지고 값도 바뀌지 않는다.

## question: vue-03-q21
### solution
정답 근거: 컴포넌트의 지역 상태는 컴포넌트 인스턴스와 수명이 같고 Pinia 스토어의 상태는 앱이 살아 있는 동안 유지된다. 풀이: 토글로 컴포넌트를 제거했다 다시 만들면 `Local`은 새 `ref`가 `0`에서 시작하고 `Shared`는 스토어의 `1`을 그대로 읽는다. 선택 기준: 화면을 떠났다 돌아와도 남겨야 하는 값은 스토어에 둔다.
### choice-explanation: a
`v-if`가 거짓이면 컴포넌트는 제거되며 지역 상태도 함께 사라진다. 보존되는 것은 스토어의 상태뿐이다.
### choice-explanation: b
스토어는 컴포넌트가 아니라 앱에 속하므로 컴포넌트가 사라져도 초기화되지 않는다.
### choice-explanation: c
보존되는 쪽이 반대이다. 지역 상태는 컴포넌트와 함께 사라지고 스토어가 값을 유지한다.
### choice-explanation: d
`v-if`로 컴포넌트를 제거하면 `setup`의 지역 `ref`는 함께 사라지고 다시 켜면 초깃값으로 새로 만들어진다. 스토어는 앱 수준에 있어 컴포넌트의 수명과 무관하게 값을 유지한다.

## question: vue-03-q22
### solution
정답: CSR. 허용 표기: `클라이언트 사이드 렌더링`도 정답이며 영문은 대소문자를 구분하지 않는다. 근거: CSR(Client-Side Rendering)은 브라우저가 JavaScript로 화면을 만드는 방식이다. 처음 받은 HTML은 비어 있고 `mount` 뒤에 `#app` 안이 채워진다. 실행하면 `mount` 전에는 빈 요소이고 뒤에는 `<h1>`이 들어 있다. 비교: 서버가 완성된 HTML을 보내는 방식은 SSR이다. SPA는 이 방식으로 화면 전환까지 브라우저에서 처리한다.

## question: vue-03-q23
### solution
정답: v-once. 허용 표기: `once`도 정답이며 대소문자는 구분하지 않는다. 근거: `v-once`가 붙은 요소는 처음 렌더링한 내용을 그대로 두고 이후 갱신을 건너뛴다. 실행해 버튼을 누르면 `v-once`가 없는 `<span>`은 `1`이 되고 `<p>`는 `0`으로 남는다. 주의점: 바뀌지 않는 큰 정적 내용에만 쓴다.

## question: vue-03-q24
### solution
정답: true-value. 허용 표기: `:true-value`도 정답이며 대소문자는 구분하지 않는다. 근거: `true-value`와 `false-value`는 체크 상태에 따라 `v-model`에 저장할 값을 바꾼다. 실행해 체크하면 `agree`가 `Y`가 되고 해제하면 `N`이 된다.

## question: vue-03-q25
### solution
정답: toRefs. 허용 표기: 앞뒤 공백은 무시하며 대소문자는 구분한다. 근거: `toRefs(state)`는 각 속성이 원본과 연결된 `ref`인 객체를 돌려준다. 실행해 `state.count`를 바꾸면 꺼낸 `count.value`도 같은 값이 된다. 비교: 속성 하나만 바꿀 때는 `toRef(state, 'count')`를 쓴다.

## question: vue-03-q26
### solution
정답: watchEffect. 허용 표기: 앞뒤 공백은 무시하며 대소문자는 구분한다. 근거: `watchEffect`는 감시 대상을 따로 적지 않고 콜백이 읽은 반응형 값을 의존으로 삼으며 등록 시점에 즉시 실행한다. 실행하면 처음에 한 번, 값이 바뀐 뒤 한 번 더 실행된다. 비교: `watch`는 감시 대상을 지정하며 기본적으로 즉시 실행하지 않는다.

## question: vue-03-q27
### solution
정답: defineEmits. 허용 표기: 앞뒤 공백은 무시하며 대소문자는 구분한다. 근거: `defineEmits`는 컴포넌트가 내보내는 이벤트를 선언하고 `emit` 함수를 반환한다. 실행해 버튼을 누르면 부모의 `@go` 핸들러가 한 번 실행된다. 비교: 받는 값은 `defineProps`로 선언한다.

## question: vue-03-q28
### solution
정답: -1. 허용 표기: 앞뒤 공백은 무시한다. 근거: `router.go(n)`은 기록에서 `n`만큼 이동하며 음수는 뒤로, 양수는 앞으로 이동한다. 실행해 `/a`, `/b`로 이동한 뒤 `go(-1)`을 호출하면 `/a`로 돌아온다. 비교: `router.forward()`는 `go(1)`과 같다.

## question: vue-03-q29
### solution
정답: ref. 허용 표기: `ref()`도 정답이며 대소문자는 구분한다. 근거: `ref(값)`는 `.value`를 가진 객체를 돌려주고 원시 값과 객체를 모두 담는다. 템플릿에서는 최상위 `ref`가 자동으로 풀려 `.value`를 쓰지 않는다. 비교: `reactive()`는 객체만 반응형으로 만든다. 실행하면 `ref(0)`의 `.value`는 `0`이고 `isRef`는 참이다.

## question: vue-03-q30
### solution
정답: createPinia. 허용 표기: 앞뒤 공백은 무시하며 대소문자는 구분한다. 근거: `createPinia()`가 만든 인스턴스를 `app.use`로 설치해야 컴포넌트에서 `defineStore`로 만든 스토어를 쓸 수 있다. 실행하면 인스턴스를 활성화한 뒤 스토어의 초기 상태를 읽을 수 있다. 비교: `defineStore`는 스토어 하나를 정의하는 함수이다.

## question: vue-03-q31
### solution
채점 방법: 다섯 기준을 각각 2점으로 채점한다. 기준마다 핵심어가 있으면 2점 일부만 맞으면 1점 없으면 0점이다. 누락 예시: `provide('theme', theme.value)`로 제공한다고 쓴 답안은 반응성이 유지되지 않으므로 r2를 받지 못한다. 어느 한쪽의 장점만 쓰고 단점이나 선택 기준이 없으면 r3과 r4를 일부만 받는다. 모범답안을 열어 본 것은 정답으로 기록되지 않는다.

## question: vue-03-q32
### solution
채점 방법: 다섯 기준을 각각 2점으로 채점한다. 기준마다 핵심어가 있으면 2점 일부만 맞으면 1점 없으면 0점이다. 누락 예시: 메모까지 스토어에 둔다고 쓰면서 이유가 없으면 r2와 r4를 받지 못한다. 필터를 스토어에 둔다고만 쓰고 지금 사라지는 원인이 컴포넌트 제거라는 설명이 없으면 r0을 받지 못한다. 모범답안을 열어 본 것은 정답으로 기록되지 않는다.
