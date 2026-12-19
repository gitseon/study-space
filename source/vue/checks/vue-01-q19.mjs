// 문항 vue-01-q19 revision 2의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nimport {\n  ref,\n  computed,\n  watch\n} from 'vue'\nconst a = ref(1)\nconst doubled = computed(\n  () => a.value * 2\n)\nconst copy = ref(0)\nwatch(a, (v) => {\n  copy.value = v * 2\n})\n</script>\n<template>\n  <button @click=\"a = 3\">B</button>\n  <p>{{ doubled }}/{{ copy }}</p>\n</template>"
}

export default async function (h) {
  const C = await h.loadSfc(F['T.vue'], 'T')
  const { el } = await h.mount(C)
  const first = h.text(el.querySelector('p'))
  await h.click(el.querySelector('button'))
  return { first, after: h.text(el.querySelector('p')) }
}
