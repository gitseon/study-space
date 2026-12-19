// 문항 vue-03-q24 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nimport { ref } from 'vue'\nconst agree = ref('N')\n</script>\n<template>\n  <input\n    type=\"checkbox\"\n    v-model=\"agree\"\n    true-value=\"Y\"\n    false-value=\"N\"\n  />\n  <p>{{ agree }}</p>\n</template>"
}

export default async function (h) {
  const C = await h.loadSfc(F['T.vue'], 'T')
  const { el } = await h.mount(C)
  const start = h.text(el.querySelector('p'))
  await h.toggle(el.querySelector('input'))
  const checked = h.text(el.querySelector('p'))
  await h.toggle(el.querySelector('input'))
  return { start, checked, unchecked: h.text(el.querySelector('p')) }
}
