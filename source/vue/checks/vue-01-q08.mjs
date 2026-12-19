// 문항 vue-01-q08 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nimport { ref, computed } from 'vue'\nconst n = ref(1)\nconst other = ref(0)\nconst double = computed(() => {\n  console.log('compute')\n  return n.value * 2\n})\n</script>\n<template>\n  <p>{{ double }} / {{ double }}</p>\n  <button @click=\"other++\">o</button>\n  <button @click=\"n++\">n</button>\n</template>"
}

export default async function (h) {
  let el
  const { logs } = await h.withConsole(async () => {
    const C = await h.loadSfc(F['T.vue'], 'T')
    ;({ el } = await h.mount(C))
    const buttons = el.querySelectorAll('button')
    await h.click(buttons[0])
    await h.click(buttons[1])
  })
  return { computeCalls: logs.filter((l) => l === 'compute').length }
}
