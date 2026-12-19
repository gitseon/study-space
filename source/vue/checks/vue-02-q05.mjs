// 문항 vue-02-q05 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nimport { ref, computed } from 'vue'\nconst qty = ref('')\nconst next = computed(\n  () => qty.value + 1\n)\n</script>\n<template>\n  <input v-model=\"qty\" />\n  <p>{{ next }}</p>\n</template>"
}

export default async function (h) {
  const C = await h.loadSfc(F['T.vue'], 'A')
  const { el } = await h.mount(C)
  await h.typeInto(el.querySelector('input'), '2')
  const C2 = await h.loadSfc(F['T.vue'].replace('v-model=', 'v-model.number='), 'B')
  const { el: el2 } = await h.mount(C2)
  await h.typeInto(el2.querySelector('input'), '2')
  return { text: h.text(el.querySelector('p')), fixed: h.text(el2.querySelector('p')) }
}
