// 문항 vue-03-q26 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T": "x"
}

export default async function (h) {
  const { ref, watchEffect, nextTick } = h.Vue
  const n = ref(0)
  const seen = []
  watchEffect(() => {
    seen.push(n.value)
  })
  const first = [...seen]
  n.value = 1
  await nextTick()
  return { first, all: seen }
}
