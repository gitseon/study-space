// 문항 vue-01-q23 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nimport { ref } from 'vue'\nconst name = ref('')\n</script>\n<template>\n  <input v-model.trim=\"name\" />\n  <p>[{{ name }}]</p>\n</template>"
}

export default async function (h) {
  const C = await h.loadSfc(F['T.vue'], 'T')
  const { el } = await h.mount(C)
  await h.typeInto(el.querySelector('input'), '  hi  ')
  const withTrim = h.text(el.querySelector('p'))
  const C2 = await h.loadSfc(F['T.vue'].replace('v-model.trim', 'v-model'), 'U')
  const { el: el2 } = await h.mount(C2)
  await h.typeInto(el2.querySelector('input'), '  hi  ')
  return { withTrim, without: el2.querySelector('p').textContent }
}
