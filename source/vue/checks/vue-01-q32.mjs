// 문항 vue-01-q32 revision 2의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nimport { ref, watch } from 'vue'\nconst price = ref(1000)\nconst qty = ref(2)\nconst total = ref(0)\nwatch([price, qty], () => {\n  total.value =\n    price.value * qty.value\n})\n</script>\n<template>\n  <input v-model.number=\"qty\" />\n  <p>{{ total }}</p>\n</template>"
}

export default async function (h) {
  async function run(source) {
    const C = await h.loadSfc(source, 'T')
    const { el } = await h.mount(C)
    const initial = h.text(el.querySelector('p'))
    await h.typeInto(el.querySelector('input'), '3')
    return { initial, typed: h.text(el.querySelector('p')) }
  }
  const fixed = F['T.vue']
    .replace("import { ref, watch }", "import { ref, computed }")
    .replace('const total = ref(0)\nwatch([price, qty], () => {\n  total.value =\n    price.value * qty.value\n})', 'const total = computed(() => price.value * qty.value)')
  return { watch: await run(F['T.vue']), computed: await run(fixed) }
}
