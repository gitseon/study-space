// 문항 vue-02-q23 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nimport { ref } from 'vue'\nconst sent = ref(0)\nfunction send() {\n  sent.value++\n}\n</script>\n<template>\n  <input @keyup.enter=\"send\" />\n  <p>{{ sent }}</p>\n</template>"
}

export default async function (h) {
  const C = await h.loadSfc(F['T.vue'], 'T')
  const { el } = await h.mount(C)
  const input = el.querySelector('input')
  input.dispatchEvent(new KeyboardEvent('keyup', { key: 'a', bubbles: true }))
  await h.flush()
  const other = h.text(el.querySelector('p'))
  input.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter', bubbles: true }))
  await h.flush()
  return { other, enter: h.text(el.querySelector('p')) }
}
