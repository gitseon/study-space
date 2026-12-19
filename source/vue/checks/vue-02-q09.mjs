// 문항 vue-02-q09 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nimport { reactive, watch } from 'vue'\nconst form = reactive({\n  name: '',\n  log: 0\n})\nwatch(form.name, () => {\n  form.log++\n})\n</script>\n<template>\n  <input v-model=\"form.name\" />\n  <p>{{ form.log }}</p>\n</template>"
}

export default async function (h) {
  async function run(src, name) {
    const C = await h.loadSfc(src, name)
    let el
    const { warns } = await h.withConsole(async () => {
      ;({ el } = await h.mount(C))
      await h.typeInto(el.querySelector('input'), 'a')
    })
    return { text: h.text(el.querySelector('p')), warned: warns.some((w) => w.includes('Invalid watch source')) }
  }
  const fixed = await run(F['T.vue'].replace('watch(form.name,', 'watch(() => form.name,'), 'B')
  return { bug: await run(F['T.vue'], 'A'), fixed: fixed.text }
}
