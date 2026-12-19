// 문항 vue-03-q07 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nimport { reactive } from 'vue'\nlet state = reactive({ n: 0 })\nfunction reset() {\n  state = reactive({ n: 5 })\n}\n</script>\n<template>\n  <button @click=\"reset\">초기화</button>\n  <p>{{ state.n }}</p>\n</template>"
}

export default async function (h) {
  async function run(src, name) {
    const C = await h.loadSfc(src, name)
    const { el } = await h.mount(C)
    await h.click(el.querySelector('button'))
    return h.text(el.querySelector('p'))
  }
  const fixed = F['T.vue'].replace('state = reactive({ n: 5 })', 'Object.assign(state, { n: 5 })')
  return { text: await run(F['T.vue'], 'A'), fixed: await run(fixed, 'B') }
}
