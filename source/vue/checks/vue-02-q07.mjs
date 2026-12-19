// 문항 vue-02-q07 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nimport { ref } from 'vue'\nconst ok = ref(false)\nconst saved = ref(0)\nfunction save() {\n  if (!ok) return\n  saved.value++\n}\n</script>\n<template>\n  <button @click=\"save\">저장</button>\n  <p>{{ saved }}</p>\n</template>"
}

export default async function (h) {
  async function run(src, name) {
    const C = await h.loadSfc(src, name)
    const { el } = await h.mount(C)
    await h.click(el.querySelector('button'))
    return h.text(el.querySelector('p'))
  }
  return { text: await run(F['T.vue'], 'A'), fixed: await run(F['T.vue'].replace('!ok)', '!ok.value)'), 'B') }
}
