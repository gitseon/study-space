// 문항 vue-02-q06 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nimport { ref } from 'vue'\nconst open = ref(true)\n</script>\n<template>\n  <button @click=\"open = !open\">\n    토글\n  </button>\n  <input v-if=\"open\" />\n</template>"
}

export default async function (h) {
  async function run(src, name) {
    const C = await h.loadSfc(src, name)
    const { el } = await h.mount(C)
    await h.typeInto(el.querySelector('input'), 'abc')
    await h.click(el.querySelector('button'))
    await h.click(el.querySelector('button'))
    return el.querySelector('input').value
  }
  return { ifValue: await run(F['T.vue'], 'A'), showValue: await run(F['T.vue'].replace('v-if=', 'v-show='), 'B') }
}
