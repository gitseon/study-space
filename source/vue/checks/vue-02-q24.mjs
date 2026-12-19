// 문항 vue-02-q24 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nimport { ref } from 'vue'\nconst name = ref('')\n</script>\n<template>\n  <input v-model.lazy=\"name\" />\n  <p>[{{ name }}]</p>\n</template>"
}

export default async function (h) {
  const C = await h.loadSfc(F['T.vue'], 'T')
  const { el } = await h.mount(C)
  const input = el.querySelector('input')
  await h.typeInto(input, 'x')
  const afterInput = h.text(el.querySelector('p'))
  input.dispatchEvent(new Event('change', { bubbles: true }))
  await h.flush()
  return { afterInput, afterChange: h.text(el.querySelector('p')) }
}
