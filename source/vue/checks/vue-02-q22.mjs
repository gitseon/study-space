// 문항 vue-02-q22 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nconst msg = 'hi'\n</script>\n<template>\n  <p>{{ msg }}</p>\n</template>"
}

export default async function (h) {
  const C = await h.loadSfc(F['T.vue'], 'T')
  const { el } = await h.mount(C)
  return { text: h.text(el) }
}
