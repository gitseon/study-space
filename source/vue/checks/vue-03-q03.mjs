// 문항 vue-03-q03 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nconst a = null\nconst b = 0\nconst c = false\nconst d = { n: 1 }\n</script>\n<template>\n  <p>[{{ a }}][{{ b }}][{{ c }}]</p>\n  <p>{{ d }}</p>\n</template>"
}

export default async function (h) {
  const C = await h.loadSfc(F['T.vue'], 'T')
  const { el } = await h.mount(C)
  return [...el.querySelectorAll('p')].map((p) => h.text(p))
}
