// 문항 vue-03-q25 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T": "x"
}

export default async function (h) {
  const { reactive, isRef, toRefs } = h.Vue
  const state = reactive({ count: 0 })
  const { count } = toRefs(state)
  state.count++
  return { isRef: isRef(count), value: count.value }
}
