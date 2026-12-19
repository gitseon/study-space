// 문항 vue-03-q29 revision 2의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T": "x"
}

export default async function (h) {
  const r = h.Vue.ref(0)
  r.value++
  return { value: r.value, isRef: h.Vue.isRef(r) }
}
