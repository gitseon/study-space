// 문항 vue-03-q19 revision 2의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nimport { reactive } from 'vue'\nlet count = reactive(0)\nfunction inc() {\n  count++\n}\n</script>\n<template>\n  <button @click=\"inc\">+</button>\n  <p>{{ count }}</p>\n</template>"
}

export default async function (h) {
  const C = await h.loadSfc(F['T.vue'], 'T')
  let el
  const r = await h.withConsole(async () => {
    ({ el } = await h.mount(C))
    await h.click(el.querySelector('button'))
  })
  const fixed = await h.loadSfc(F['T.vue'].replace("import { reactive }", "import { ref }").replace('let count = reactive(0)', 'const count = ref(0)').replace('count++', 'count.value++'), 'F')
  const f = await h.mount(fixed)
  await h.click(f.el.querySelector('button'))
  return { text: h.text(el.querySelector('p')), warned: r.warns.some((w) => w.includes('cannot be made reactive')), fixed: h.text(f.el.querySelector('p')) }
}
