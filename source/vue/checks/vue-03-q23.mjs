// 문항 vue-03-q23 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nimport { ref } from 'vue'\nconst n = ref(0)\n</script>\n<template>\n  <button @click=\"n++\">+</button>\n  <p v-once>{{ n }}</p>\n  <span>{{ n }}</span>\n</template>"
}

export default async function (h) {
  const C = await h.loadSfc(F['T.vue'], 'T')
  const { el } = await h.mount(C)
  await h.click(el.querySelector('button'))
  return { once: h.text(el.querySelector('p')), normal: h.text(el.querySelector('span')) }
}
