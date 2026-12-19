// 문항 vue-03-q04 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nimport { ref } from 'vue'\nconst n = ref(0)\n</script>\n<template>\n  <div @click.self=\"n++\">\n    <button>안쪽</button>\n  </div>\n  <p>{{ n }}</p>\n</template>"
}

export default async function (h) {
  const C = await h.loadSfc(F['T.vue'], 'T')
  const { el } = await h.mount(C)
  await h.click(el.querySelector('button'))
  const afterButton = h.text(el.querySelector('p'))
  await h.click(el.querySelector('div'))
  return { afterButton, afterDiv: h.text(el.querySelector('p')) }
}
