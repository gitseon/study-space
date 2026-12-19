// 문항 vue-03-q08 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nimport { ref, computed } from 'vue'\nconst n = ref(0)\nconst t = computed(() => Date.now())\n</script>\n<template>\n  <button @click=\"n++\">\n    {{ n }}\n  </button>\n  <p>{{ t }}</p>\n</template>"
}

export default async function (h) {
  const C = await h.loadSfc(F['T.vue'], 'T')
  const { el } = await h.mount(C)
  const first = h.text(el.querySelector('p'))
  await new Promise((r) => setTimeout(r, 30))
  await h.click(el.querySelector('button'))
  return { same: h.text(el.querySelector('p')) === first, rerendered: h.text(el.querySelector('button')) === '1' }
}
