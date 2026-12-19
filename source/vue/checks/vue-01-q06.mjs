// 문항 vue-01-q06 revision 2의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nconst a = ''\nconst b = 0\nconst c = null\nconst d = 'false'\n</script>\n<template>\n  <button :disabled=\"a\">A</button>\n  <button :disabled=\"b\">B</button>\n  <button :disabled=\"c\">C</button>\n  <button :disabled=\"d\">D</button>\n</template>"
}

export default async function (h) {
  const C = await h.loadSfc(F['T.vue'], 'T')
  const { el } = await h.mount(C)
  return [...el.querySelectorAll('button')].map((b) => b.disabled)
}
