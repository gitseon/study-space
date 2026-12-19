## question: vue-01-q01
### solution
정답 근거: `createApp(App)`이 앱 인스턴스를 만들고 `mount('#app')`이 선택자에 맞는 첫 요소를 찾아 그 안쪽에 `App`의 렌더 결과를 넣는다. 풀이: `index.html`의 `id`가 `app`인 `div`가 그 요소이므로 화면은 그 안에서 시작한다. 흔한 실수: `main.js`와 `index.html`을 서로 다른 앱으로 생각하는 것이다. 둘은 `div#app`으로 이어진다.
### choice-explanation: a
`mount`의 인자는 CSS 선택자이고 `#app`은 `id`가 `app`인 요소를 고른다. 앱의 루트 컴포넌트 `App`이 그 요소의 안쪽을 채운다.
### choice-explanation: b
`<head>`는 문서 정보를 담는 영역이며 `mount`는 그곳을 대상으로 삼지 않는다.
### choice-explanation: c
`mount`는 파일이 아니라 현재 문서의 DOM 요소를 대상으로 한다.
### choice-explanation: d
마운트 위치는 `mount`의 인자로 정해지며 Vite 설정 파일은 이를 지정하지 않는다.

## question: vue-01-q02
### solution
정답 근거: `scoped`를 쓰면 Vue가 그 컴포넌트가 만든 요소에 `data-v-` 범위 속성을 붙이고 CSS 선택자에도 같은 속성을 더한다. 자식 컴포넌트의 루트 요소에는 부모의 범위 속성도 함께 붙는다. 풀이: 렌더링된 세 `div` 가운데 `App`의 `div`와 `Child`의 바깥쪽 `div`가 부모의 범위 속성을 가지고 안쪽 `div`는 갖지 않는다. 주의점: 자식 컴포넌트 전체에 스타일이 미친다고 생각하기 쉽지만 닿는 것은 루트 요소까지이다.
### choice-explanation: a
자식 컴포넌트의 루트 요소는 부모의 범위 속성을 함께 받으므로 `Child`의 바깥쪽 `div`에도 적용된다.
### choice-explanation: b
`scoped`는 부모의 규칙이 자식 컴포넌트의 루트 요소에도 미치도록 두고 자식 내부의 다른 요소에는 미치지 않게 한다. 실행해 보면 부모의 범위 속성이 앞의 두 `div`에만 붙는다.
### choice-explanation: c
자식 내부의 안쪽 `div`는 부모의 범위 속성을 받지 않아 적용되지 않는다.
### choice-explanation: d
`scoped` 스타일은 선언한 컴포넌트의 요소에 우선 적용되므로 `App`의 `div`에 적용된다.

## question: vue-01-q03
### solution
정답 근거: 보간식 안에는 값 하나로 계산되는 표현식만 쓸 수 있다. 풀이: 삼항 연산식은 표현식이므로 통과하고 나머지 두 보간식은 문장이어서 컴파일 오류가 난다. `message.value`는 오류는 없지만 문자열의 `value` 속성이 없어 빈 값이 된다. 흔한 실수: 스크립트에서 쓰던 `.value`를 템플릿에서도 붙이는 것이다.
### choice-explanation: a
`if`는 문장이어서 표현식 자리에 쓸 수 없고 컴파일 오류가 난다.
### choice-explanation: b
변수 선언도 문장이므로 보간식에 쓸 수 없고 컴파일 오류가 난다.
### choice-explanation: c
보간식에는 값으로 계산되는 JavaScript 표현식 하나를 쓸 수 있다. 삼항 연산자는 표현식이고 `ok`가 참이므로 `message`의 값 `Hi`가 출력된다.
### choice-explanation: d
템플릿에서는 최상위 `ref`가 자동으로 풀려 있어 `message`가 곧 문자열이다. `.value`를 붙이면 빈 값이 출력되어 `Hi`가 나오지 않는다.

## question: vue-01-q04
### solution
정답 근거: 클릭 이벤트는 대상 요소에서 부모 방향으로 전파된다. `@click.stop`은 이벤트 전파를 멈춘다. 풀이: 버튼 핸들러가 `btn`을 기록한 뒤 전파가 멈춰 `div` 핸들러는 실행되지 않는다. 흔한 실수: 수식어를 무시하고 전파 순서만 생각해 `btn,div`를 고르는 것이다.
### choice-explanation: a
버튼의 핸들러는 `.stop`이 있어도 실행되므로 `btn`이 기록된다.
### choice-explanation: b
`.stop`은 `stopPropagation()`을 호출해 이벤트가 부모 요소로 올라가지 않게 한다. 그래서 버튼의 핸들러만 실행된다.
### choice-explanation: c
`.stop` 때문에 이벤트가 `div`까지 올라가지 않아 `div` 핸들러는 실행되지 않는다.
### choice-explanation: d
이벤트는 안쪽 요소에서 바깥쪽으로 전파되므로 `div`가 먼저일 수 없고 `.stop`이 있어 `div`는 아예 실행되지 않는다.

## question: vue-01-q05
### solution
정답 근거: 같은 배열 `names`에 `v-model`로 연결된 체크박스는 선택할 때 그 `value`를 배열에 추가하고 해제할 때 뺀다. 풀이: `Bella`가 먼저 들어가고 `Alice`가 뒤에 들어가 배열은 `['Bella', 'Alice']`이며 `join(',')`의 결과는 `Bella,Alice`이다. 주의점: 단일 체크박스는 `true`나 `false`를 저장하지만 같은 배열에 묶으면 값의 목록이 된다.
### choice-explanation: a
배열의 순서는 템플릿에 놓인 순서가 아니라 선택한 순서를 따른다.
### choice-explanation: b
체크박스에 배열을 `v-model`로 묶으면 선택한 항목의 `value`가 배열에 선택한 순서대로 추가된다.
### choice-explanation: c
두 번째 선택도 같은 배열에 추가되므로 `Alice`도 함께 들어 있다.
### choice-explanation: d
나중에 선택한 값이 앞의 값을 덮어쓰지 않고 배열에 이어 붙는다.

## question: vue-01-q06
### solution
정답 근거: `disabled` 같은 불리언 속성에서 Vue는 바인딩 값이 참이거나 빈 문자열이면 속성을 붙이고 `false`, `null`, `undefined`, `0` 같은 거짓 값이면 속성을 뺀다. 풀이: `a`는 빈 문자열이라 붙고 `b`는 `0`이라 빠지고 `c`는 `null`이라 빠지며 `d`는 `'false'`라는 비어 있지 않은 문자열이라 참으로 본다. 실행하면 A와 D만 비활성이다. 흔한 실수: 글자 `'false'`를 거짓 값으로 착각하는 것이다.
### choice-explanation: a
불리언 속성은 값이 참이거나 빈 문자열이면 붙는다. `a`는 빈 문자열이고 `d`는 비어 있지 않은 문자열이라 참이므로 둘 다 `disabled`가 붙는다.
### choice-explanation: b
`0`과 `null`은 거짓 값이라 속성이 빠지고 이 두 버튼은 활성 상태이다. 비활성이 되는 버튼을 반대로 고른 것이다.
### choice-explanation: c
빈 문자열도 불리언 속성에서는 붙은 것으로 본다. `disabled=""`처럼 값 없이 쓴 속성과 같다.
### choice-explanation: d
`0`은 거짓 값이라 속성이 빠진다. 숫자라서 값이 있다고 보지 않는다.

## question: vue-01-q07
### solution
정답 근거: 템플릿의 자동 풀림은 `<script setup>`의 최상위에 선언한 `ref`에만 적용된다. 일반 객체의 프로퍼티에 담긴 `ref`는 풀리지 않는다. 풀이: `cart.count`는 `RefImpl` 객체이고 `+` 연산은 이 객체를 `[object Object]`로 바꾼 뒤 `1`을 이어 붙인다. 해결: `cart.count.value + 1`로 쓰거나 `count`를 최상위 `ref`로 꺼내 둔다.
### choice-explanation: a
템플릿에서 자동으로 풀리는 것은 최상위 `ref`뿐이다. `cart.count`는 `ref` 객체 그대로여서 `+ 1`이 문자열 이어 붙이기가 된다.
### choice-explanation: b
`cart`는 `ref`가 아닌 일반 객체이므로 그 안의 `count`는 풀리지 않는다.
### choice-explanation: c
객체와 숫자의 `+`는 객체를 문자열로 바꾸어 잇는 연산이라 `NaN`이 되지 않는다.
### choice-explanation: d
식은 `+ 1`까지 포함해 계산되므로 `1`만 나오지 않는다.

## question: vue-01-q08
### solution
정답 근거: 계산 속성은 의존하는 반응형 값이 바뀔 때만 다시 계산하고 결과를 캐시한다. 풀이: 첫 렌더링에서 `double`을 두 번 읽지만 계산은 한 번이다. `other`는 의존 대상이 아니고 템플릿에도 없으므로 아무 일도 일어나지 않는다. `n`이 바뀌면 캐시가 무효화되어 다시 렌더링하며 한 번 더 계산해 모두 두 번이다. 메서드로 바꾸면 렌더링마다 실행되어 횟수가 달라진다.
### choice-explanation: a
계산 속성도 의존하는 `n`이 바뀌면 다시 계산하므로 한 번에서 끝나지 않는다.
### choice-explanation: b
`other`는 `double`이 의존하지 않고 템플릿에서도 쓰이지 않아 `other` 버튼은 재계산을 일으키지 않는다.
### choice-explanation: c
계산 속성은 의존하는 `n`이 바뀔 때만 다시 계산하고 그 사이에는 캐시를 쓴다. 처음 한 번과 `n`이 바뀐 뒤 한 번이다.
### choice-explanation: d
같은 계산 속성을 여러 곳에서 써도 캐시된 값을 같이 쓰므로 사용한 곳마다 계산하지 않는다.

## question: vue-01-q09
### solution
정답 근거: 감시자는 기본적으로 렌더링 전에 모아서 실행하므로 같은 틱 안의 여러 변경은 한 번의 콜백이 된다. `immediate: true`는 생성 직후에도 콜백을 호출하며 이때 이전 값은 `undefined`이다. 풀이: 마운트 때 `undefined->0`이 기록되고 클릭으로 값이 `2`가 된 뒤 콜백은 이전 호출 시점의 값 `0`과 새 값 `2`로 한 번 실행된다. 주의점: 값이 바뀔 때마다 콜백이 한 번씩 실행된다고 생각하기 쉽다.
### choice-explanation: a
한 번의 동기 실행 안에서 바뀐 값은 하나로 모여 콜백이 한 번만 호출된다.
### choice-explanation: b
두 번째 증가까지 반영한 최종 값 `2`로 콜백이 호출된다.
### choice-explanation: c
콜백의 이전 값은 직전 증가의 결과가 아니라 이전 콜백 호출 때의 값 `0`이다.
### choice-explanation: d
`immediate`로 마운트 때 한 번 실행되며 이전 값은 `undefined`이다. 한 클릭 안의 두 번 증가는 하나로 모여 `0`에서 `2`로 한 번만 콜백이 호출된다.

## question: vue-01-q10
### solution
정답 근거: `v-for`에 고유한 `key`를 주면 Vue는 `key`로 항목을 식별해 같은 항목의 요소를 이동시키고 재사용한다. 풀이: 맨 앞에 `C`가 추가되면 `C`는 새 요소를 만들고 `A`와 `B`의 요소는 한 칸씩 밀려 `x`는 `A` 줄을 따라간다. 흔한 실수: 인덱스를 `key`로 쓰면 요소가 위치에 묶여 `x`가 새 첫 줄에 남는 오동작이 생긴다는 점을 놓치는 것이다.
### choice-explanation: a
`key`가 `item.id`이므로 Vue는 같은 `id`의 DOM 요소를 재사용해 위치만 옮긴다. 입력칸의 입력값도 `A` 줄을 따라간다.
### choice-explanation: b
새 항목은 새 DOM 요소를 만들기 때문에 입력칸이 비어 있다.
### choice-explanation: c
`B` 줄의 입력칸은 처음부터 비어 있었고 목록이 바뀌어도 그대로 비어 있다.
### choice-explanation: d
`key`가 있으므로 기존 요소는 제거되지 않고 재사용된다.

## question: vue-01-q11
### solution
정답 근거: `props`는 부모에서 자식으로 내려가는 단방향 데이터이고 자식에서는 읽기 전용이다. 풀이: `props.count++`는 쓰기 시도이므로 Vue가 `Set operation on key "count" failed: target is readonly` 경고를 출력하고 값은 그대로이다. 올바른 방법: 값을 바꿔야 하면 자식은 이벤트를 보내 부모가 바꾸게 한다.
### choice-explanation: a
자식이 바꾼 값이 부모로 전달되는 흐름은 없다. 데이터는 부모에서 자식으로만 흐른다.
### choice-explanation: b
`props`는 읽기 전용이다. 자식이 값을 바꾸려 하면 개발 모드에서 경고가 나오고 값은 바뀌지 않는다.
### choice-explanation: c
`props`는 읽기 전용이어서 자식에서도 값이 바뀌지 않는다.
### choice-explanation: d
읽기 전용 객체를 바꾸려는 시도는 개발 모드에서 경고로 알려 준다.

## question: vue-01-q12
### solution
정답 근거: 자식은 `emit('add', size)`로 이벤트 이름과 값을 보내고 부모는 `@add` 핸들러에서 그 값을 받는다. 인라인 핸들러에서 첫 인자는 `$event`로 읽는다. 풀이: 첫 클릭에서 `total`은 `0 + 3`으로 `3`이 되고 두 번째 클릭에서 `6`이 된다. 부모의 값을 바꾸는 주체는 자식이 아니라 부모의 핸들러이다.
### choice-explanation: a
부모가 `@add`로 핸들러를 달아 두었으므로 이벤트를 받아 `total`을 바꾼다.
### choice-explanation: b
이벤트는 클릭할 때마다 발신되고 그때마다 핸들러가 실행된다.
### choice-explanation: c
`emit`의 두 번째 인자가 핸들러에 값으로 전달되며 `$event`가 그 값 `3`이다.
### choice-explanation: d
클릭마다 자식이 `size`인 `3`을 `add` 이벤트로 보내고 부모의 핸들러가 `total`에 더한다. 두 번이므로 `6`이다.

## question: vue-01-q13
### solution
정답 근거: `provide`는 상위에서 값을 제공하고 하위 컴포넌트는 깊이와 관계없이 `inject`로 받는다. 반응형 값인 `ref`를 그대로 제공하면 하위에서도 같은 `ref`를 읽는다. 풀이: 버튼이 `lang`을 `en`으로 바꾸면 `Deep`의 `<p>`가 `en`으로 갱신된다. 주의점: `provide('lang', lang.value)`처럼 값을 꺼내 제공하면 그 순간의 문자열만 전달되어 이후 변경을 따라가지 못한다.
### choice-explanation: a
`ref`를 제공하면 복사본이 아니라 같은 반응형 참조를 받는다.
### choice-explanation: b
`provide`가 `ref` 자체를 내려 주었으므로 `inject`한 값도 같은 `ref`이다. 값이 바뀌면 `Deep`도 다시 렌더링한다.
### choice-explanation: c
`provide`와 `inject`는 중간 컴포넌트를 거치지 않고 하위 어디서나 값을 읽게 해 준다.
### choice-explanation: d
주입은 상위 컴포넌트 체인을 따라 찾으므로 중간에 `Mid`가 있어도 값을 찾는다.

## question: vue-01-q14
### solution
정답 근거: 슬롯 내용은 부모 템플릿에서 작성되므로 부모 범위의 데이터에 접근한다. 자식의 데이터는 `v-slot`으로 슬롯 props를 전달받을 때만 쓸 수 있다. 풀이: `Card` 안에서 `<slot />`이 놓인 자리에 부모가 계산한 `parent`가 들어간다. 흔한 실수: 렌더링되는 위치가 자식 안이라는 이유로 자식 범위라고 생각하는 것이다.
### choice-explanation: a
자식이 슬롯을 렌더링하더라도 내용의 변수는 자식 범위에서 찾지 않는다.
### choice-explanation: b
슬롯에 넣은 내용은 그 템플릿을 작성한 부모 컴포넌트에 속한다. 그래서 부모의 `label`이 쓰인다.
### choice-explanation: c
슬롯 내용에는 부모의 `{{ label }}` 하나만 있으므로 값은 하나만 표시된다.
### choice-explanation: d
부모 범위의 변수는 슬롯 내용에서도 보간식으로 쓸 수 있다.

## question: vue-01-q15
### solution
정답 근거: `/user/:id`의 `:id` 부분은 `route.params.id`에 그리고 `?` 뒤의 `tab=info`는 `route.query.tab`에 문자열로 들어간다. 풀이: 주소 `/user/7?tab=info`에서 `params.id`는 `'7'`이고 `query.tab`은 `'info'`이다. 흔한 실수: `7`을 숫자로 가정하고 `===`로 비교하는 것이다.
### choice-explanation: a
경로 파라미터는 숫자로 변환되지 않고 문자열로 전달된다.
### choice-explanation: b
`?tab=info`는 `query`에 들어 있어 `route.query.tab`은 `'info'`이다.
### choice-explanation: c
`:id`는 `params`에 `?tab=info`는 `query`에 들어가므로 둘이 바뀌지 않는다.
### choice-explanation: d
경로의 `:id`는 `params`에 쿼리 문자열의 `tab`은 `query`에 들어가며 둘 다 문자열이다.

## question: vue-01-q16
### solution
정답 근거: 내비게이션 흐름은 전역 `beforeEach`에서 시작해 라우트 설정의 `beforeEnter`와 전역 `beforeResolve`를 지나 이동이 확정된 뒤 전역 `afterEach`로 끝난다. 풀이: `/`에서 `/a`로 가면 `each` → `enter` → `resolve` → `after`가 순서대로 기록된다. 실행해도 같은 순서가 나온다. 주의점: 떠나는 컴포넌트의 `beforeRouteLeave`는 이 모든 것보다 먼저이고 `afterEach`는 이동을 막지 못한다.
### choice-explanation: a
라우트 단위 `beforeEnter`가 전역 `beforeEach`보다 먼저 실행되지는 않는다. 전역 가드가 가장 먼저이다.
### choice-explanation: b
`beforeResolve`는 라우트의 `beforeEnter`와 비동기 컴포넌트 처리가 끝난 뒤에 실행된다.
### choice-explanation: c
전역 `beforeEach`가 먼저 실행되고 라우트의 `beforeEnter`와 전역 `beforeResolve`가 차례로 실행된 뒤 이동이 확정되어 `afterEach`가 실행된다.
### choice-explanation: d
`afterEach`는 이동이 확정된 뒤에 실행되므로 `beforeResolve`보다 앞설 수 없다.

## question: vue-01-q17
### solution
정답 근거: `children`은 부모 경로 아래에 이어지는 중첩 라우트이고 현재 경로에 일치한 라우트 기록을 바깥쪽부터 `matched` 배열에 담는다. 풀이: 전체 경로 `/admin/users`는 부모 `admin`과 자식 `users`가 함께 일치하여 `['admin', 'users']`이다. 주의점: 자식의 `path`에 `/`로 시작하는 절대 경로를 쓰면 부모 경로 아래가 아닌 최상위 경로가 된다.
### choice-explanation: a
`matched`는 부모에서 자식 순서이다.
### choice-explanation: b
자식 경로가 일치하면 이를 품은 부모 라우트 기록도 함께 포함된다.
### choice-explanation: c
`/admin/users`는 자식 `users`까지 일치하므로 자식 기록도 들어 있다.
### choice-explanation: d
중첩 라우트는 부모와 자식 기록이 함께 일치하며 `matched`는 바깥쪽 부모부터 안쪽 자식 순서로 담긴다.

## question: vue-01-q18
### solution
정답 근거: props는 부모가 소유한 값이라 자식은 읽기만 한다. 변경은 자식이 `emit`으로 요청하고 부모가 핸들러에서 자기 상태를 바꾼다. 풀이: A는 `props.count++`가 읽기 전용 경고와 함께 무시되어 `0`이 유지된다. B를 누르면 부모의 `@add`가 `n++`를 실행해 `1`이 되고 새 값이 props로 내려와 `<span>`도 `1`이 된다. 실행으로 A 뒤 `0`과 `0`, B 뒤 `1`과 `1`을 확인했다. 흔한 실수: 자식의 직접 대입이 부모 값까지 바꾼다고 생각하는 것이다.
### choice-explanation: a
props는 자식이 읽기만 하는 값이라 A의 대입은 경고와 함께 무시된다. 값을 바꾸는 것은 부모이므로 B의 `emit`을 받은 부모가 `n`을 1로 올리고 그 값이 props로 내려온다.
### choice-explanation: b
A의 `props.count++`는 대입이 막혀 값이 바뀌지 않는다. 올리는 것은 B뿐이다.
### choice-explanation: c
자식에는 props를 따로 고치는 복사본이 없다. `<span>`은 부모가 내려준 값을 그대로 보여 주므로 `<p>`와 같다.
### choice-explanation: d
이벤트 자체가 상태를 바꾸지는 않지만 부모가 `@add`로 받아 `n++`를 실행한다. 그래서 B 뒤에는 `1`이 된다.

## question: vue-01-q19
### solution
정답 근거: `computed`는 다른 값에서 파생한 값을 읽는 시점에 계산해 돌려주고 `watch`는 감시 대상이 바뀐 뒤에 콜백을 실행해 부수 효과를 낸다. 풀이: 처음에는 `doubled`가 `2`이고 `copy`는 초깃값 `0`이므로 `2/0`이다. 버튼을 눌러 `a`가 `3`이 되면 `doubled`는 `6`이고 `watch`가 `copy`를 `6`으로 바꿔 `6/6`이 된다. 실행으로 `2/0`과 `6/6`을 확인했다. 주의점: 파생 값을 `watch`로 채우면 처음 값이 비는 문제가 생기므로 `computed`로 만든다.
### choice-explanation: a
`computed`는 읽을 때 계산해 처음부터 `2`이다. `watch`는 `a`가 바뀐 뒤에만 콜백을 실행하므로 처음 `copy`는 `0`이고 버튼을 누르면 `6`이 된다.
### choice-explanation: b
`watch`는 등록할 때 콜백을 실행하지 않는다. `immediate: true`를 주어야 처음에도 실행된다.
### choice-explanation: c
`a`가 바뀌면 `watch` 콜백이 실행되어 `copy`도 `6`으로 갱신된다. 감시자도 변경에는 반응한다.
### choice-explanation: d
`computed`는 처음 읽을 때 `a.value * 2`를 계산하므로 처음부터 `2`이다.

## question: vue-01-q20
### solution
정답 근거: `defineStore`가 돌려준 함수를 어디서 호출해도 같은 아이디의 스토어는 활성 Pinia에 하나뿐이다. 풀이: `A`의 `increment`가 `count`를 `1`로 바꾸면 같은 반응형 상태를 읽는 `B`도 `1`을 표시한다. 비교: 여러 컴포넌트가 같은 값을 읽어야 하면 스토어에 두고 한 컴포넌트에서만 쓰는 값은 컴포넌트 안에 둔다.
### choice-explanation: a
컴포넌트마다 따로 만들어지는 것은 composable의 상태이고 스토어는 앱 단위로 하나이다.
### choice-explanation: b
같은 아이디의 스토어는 앱 안에서 하나만 만들어지므로 한 컴포넌트의 변경이 다른 컴포넌트에도 보인다.
### choice-explanation: c
스토어의 상태는 반응형이어서 `B`를 다시 마운트하지 않아도 갱신된다.
### choice-explanation: d
여러 컴포넌트가 같은 스토어를 쓰는 것이 스토어의 목적이다.

## question: vue-01-q21
### solution
정답 근거: 스토어의 상태는 반응형 객체의 프로퍼티이다. 구조 분해하면 값이 단순 숫자로 복사되어 반응성이 사라진다. 풀이: `increment` 뒤 `store.count`는 `1`이고 미리 꺼낸 `count`는 `0`이다. 해결: `storeToRefs(store)`로 꺼내면 반응성이 유지된다. 액션은 구조 분해해도 된다.
### choice-explanation: a
구조 분해한 값은 반응성을 잃은 복사본이므로 `1`로 갱신되지 않는다.
### choice-explanation: b
스토어 객체의 `count`가 갱신되며 복사한 값은 그대로이다. 갱신되는 쪽이 뒤바뀌었다.
### choice-explanation: c
구조 분해로 꺼낸 `count`는 그 순간의 숫자 `0`일 뿐이어서 이후 변경을 따라가지 않는다. 스토어 객체의 `count`는 최신 값 `1`이다.
### choice-explanation: d
`increment`는 스토어의 `count`를 바꾸므로 `store.count`는 `1`이 된다.

## question: vue-01-q22
### solution
정답: h. 허용 표기: `h()`도 정답이며 대소문자는 구분한다. 근거: `h(type, props, children)`는 VNode를 만든다. 템플릿은 컴파일되어 이 VNode를 만드는 렌더 함수가 되고 Vue가 이전 트리와 새 트리를 비교해 바뀐 부분만 DOM에 반영한다. 실행하면 `h('div', { id: 'box' }, '안녕')`의 `type`은 `div`이고 `props.id`는 `box`이다.

## question: vue-01-q23
### solution
정답: trim. 허용 표기: `.trim`도 정답이며 대소문자는 구분하지 않는다. 근거: `v-model.trim`은 입력값의 앞뒤 공백을 제거한 문자열을 상태에 넣는다. 실행해 `  hi  `를 입력하면 `name`이 `hi`가 되고 수식어가 없으면 공백이 그대로 남는다. 비교: `.lazy`는 `change` 이벤트 때 갱신하고 `.number`는 숫자로 바꾼다.

## question: vue-01-q24
### solution
정답: v-html. 허용 표기: 대소문자는 구분하지 않는다. 근거: `v-html`은 값을 HTML로 해석해 요소의 내용으로 넣는다. 실행해 `<b>x</b>` 문자열을 넣으면 보간식은 `&lt;b&gt;x&lt;/b&gt;`로 이스케이프되고 `v-html`은 `<b>x</b>` 요소를 만든다. 주의점: 사용자 입력을 `v-html`에 넣으면 스크립트 삽입 공격에 노출된다.

## question: vue-01-q25
### solution
정답: v-show. 허용 표기: 대소문자는 구분하지 않는다. 근거: `v-show`는 요소를 항상 렌더링하고 조건이 거짓이면 `display: none`을 준다. 실행해 조건이 `false`일 때 요소가 DOM에 있고 `display`가 `none`임을 확인했다. 비교: `v-if`는 조건이 거짓이면 요소를 만들지 않는다. 자주 전환하면 `v-show`가 유리하다.

## question: vue-01-q26
### solution
정답: onMounted. 허용 표기: 대소문자를 구분하며 앞뒤 공백만 무시한다. 근거: `onMounted`에 등록한 콜백은 컴포넌트가 마운트되어 DOM이 만들어진 뒤에 실행된다. 실행해 `setup` 본문이 먼저 실행되고 이어서 콜백이 호출되며 그 시점에 요소가 DOM에 있음을 확인했다. 주의점: `setup` 본문은 DOM이 만들어지기 전에 실행된다.

## question: vue-01-q27
### solution
정답: #. 허용 표기: 기호 한 글자만 인정하며 앞뒤 공백은 무시한다. 근거: `v-slot:header`의 줄임 표기는 `#header`이다. 실행해 두 표기가 같은 결과를 렌더링함을 확인했다. 비교: `v-bind:`는 `:`로 `v-on:`은 `@`로 줄이며 `v-slot:`만 `#`을 쓴다.

## question: vue-01-q28
### solution
정답: RouterView. 허용 표기: `router-view`도 정답이며 대소문자는 구분하지 않는다. 근거: `RouterView`는 현재 경로에 대응하는 컴포넌트를 그 자리에 렌더링하고 `RouterLink`는 이동을 요청하는 링크이다. 실행해 `/about`으로 이동하면 `RouterView`가 놓인 `main` 안에 해당 컴포넌트가 표시됨을 확인했다. 주의점: 이 자리가 없으면 이동해도 화면에 컴포넌트가 나타나지 않는다.

## question: vue-01-q29
### solution
정답: readonly. 허용 표기: `read-only`와 `read only`도 정답이며 대소문자는 구분하지 않는다. 근거: props는 읽기 전용으로 전달되어 대입하면 `Set operation on key "count" failed: target is readonly` 경고가 나오고 값은 그대로이다. 값의 주인은 부모라서 바꾸려면 `emit`으로 요청한다. 실행하면 대입 뒤에도 값이 `1`로 남는다.

## question: vue-01-q30
### solution
정답: getters. 허용 표기: 대소문자는 구분하지 않는다. 근거: Option 스토어의 `getters`는 `state`로부터 계산한 읽기 전용 값을 정의하며 Setup 스토어의 `computed()`에 해당한다. 같은 방식으로 `actions`는 Setup 스토어의 함수에 해당한다. 실행해 `state.count`가 `2`일 때 `double`이 `4`임을 확인했다.

## question: vue-01-q31
### solution
채점 방법: 다섯 기준을 각각 2점으로 채점한다. 기준마다 핵심어가 있으면 2점 방향이 다르거나 일부만 맞으면 1점 없으면 0점이다. 누락 예시: 자식이 `props.item.qty`를 직접 바꾼다고 쓴 답안은 기준 r0과 r4를 받지 못한다. 합계가 `computed`라서 다시 계산된다는 설명이 없으면 r2를 받지 못한다. 모범답안을 열어 본 것은 정답으로 기록되지 않는다.

## question: vue-01-q32
### solution
채점 방법: 다섯 기준을 각각 2점으로 채점한다. 기준마다 핵심어가 있으면 2점 일부만 맞으면 1점 없으면 0점이다. 누락 예시: 처음 합계가 `0`인 이유를 `watch`가 느리다고만 쓰고 등록할 때 실행하지 않는다는 설명이 없으면 r0을 받지 못한다. `computed`로 고치면서 처음 합계를 쓰지 않으면 r1을 일부만 받는다. 캐싱을 쓰지 않고 성능이 좋다고만 쓰면 r4를 받지 못한다. 모범답안을 열어 본 것은 정답으로 기록되지 않는다.
