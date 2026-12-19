// 문항 vue-01-q24 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nimport { ref } from 'vue'\nconst raw = ref('<b>x</b>')\n</script>\n<template>\n  <p>{{ raw }}</p>\n  <p v-html=\"raw\"></p>\n</template>"
}

export default async function (h) {
  const C = await h.loadSfc(F['T.vue'], 'T')
  const { el } = await h.mount(C)
  const [text, html] = el.querySelectorAll('p')
  return { text: text.innerHTML, html: html.innerHTML }
}
