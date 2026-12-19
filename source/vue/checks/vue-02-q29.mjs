// 문항 vue-02-q29 revision 2의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T": "x"
}

export default async function (h) {
  const { ref, computed } = h.Vue
  const a = ref(1)
  let runs = 0
  const doubled = computed(() => {
    runs++
    return a.value * 2
  })
  void doubled.value
  void doubled.value
  const same = runs
  a.value = 2
  void doubled.value
  return { same, afterChange: runs }
}
