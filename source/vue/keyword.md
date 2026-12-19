1. Vue 기본 구조 및 템플릿 문법 : SPA와 CSR 동작 특징, Virtual DOM 개념, 보간법({{ }}) 작성 제약, `v-bind` 축약 및 불리언 속성 처리, `v-model` 양방향 바인딩 원리, 이벤트 수식어 활용, `ref` 속성을 활용한 DOM 요소 직접 접근
2. 조건부·리스트 렌더링 및 라이프사이클 : `v-if` vs `v-show` 비교, `v-for`의 `:key` 속성 관리, `v-for`와 `v-if` 동시 사용 시 우선순위, Composition API 라이프사이클 훅(`onMounted` 등) 실행 시점 및 등록 규칙
3. 반응형 상태 관리 및 감시자 : `ref()`와 `reactive()` 언래핑 동작, `computed()` 순수 함수 특성 및 캐싱, `watchEffect()` 자동 의존성 추적, `watch()` 중첩 객체 감시 옵션
4. 컴포넌트 통신 및 슬롯 : `defineProps`와 단방향 데이터 흐름, `defineEmits` 이벤트 발생 및 유효성 검사, `Provide`와 `Inject` 계층 간 데이터 주입, Scoped Slot(`v-slot`) 활용
5. Vue Router : 라우트 컴포넌트 렌더링 위치 지정, 현재 라우트 경로 정보 접근, 중첩 라우트(Nested Routes) 경로 설정, 동적 경로(`/users/:id`) 파라미터 변경 감지, 내비게이션 가드(Navigation Guard) 실행 순서
6. Pinia 상태 관리 : Pinia 스토어 정의 및 Setup Store 구성 요소(State, Getters, Actions) 접근 방식, `storeToRefs()`를 활용한 스토어 상태 구조 분해 할당 시 반응성 유지 방법
7. Props vs Emit 비교 (① 데이터 전달 방향, ② 전달받은 데이터의 수정 권한 및 상태 변경 주체)
8. computed vs watch 비교 (① 주된 사용 목적(반환값 유무), ② 결과 값의 캐싱(Caching) 여부)