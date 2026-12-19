// 문항 vue-01-q05 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nimport { ref } from 'vue'\nconst names = ref([])\n</script>\n<template>\n  <input type=\"checkbox\"\n    value=\"Alice\" v-model=\"names\" />\n  <input type=\"checkbox\"\n    value=\"Bella\" v-model=\"names\" />\n  <p>{{ names.join(',') }}</p>\n</template>"
}

export default async function (h) {
  const C = await h.loadSfc(F['T.vue'], 'T')
  const { el } = await h.mount(C)
  const boxes = el.querySelectorAll('input')
  await h.toggle(boxes[1])
  await h.toggle(boxes[0])
  return { p: h.text(el.querySelector('p')) }
}
