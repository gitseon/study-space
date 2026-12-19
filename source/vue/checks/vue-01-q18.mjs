// 문항 vue-01-q18 revision 2의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "App.vue": "<script setup>\nimport { ref } from 'vue'\nimport Step from './Step.vue'\nconst n = ref(0)\n</script>\n<template>\n  <Step :count=\"n\" @add=\"n++\" />\n  <p>{{ n }}</p>\n</template>",
  "Step.vue": "<script setup>\nconst props = defineProps(['count'])\nconst emit = defineEmits(['add'])\nfunction direct() {\n  props.count++\n}\n</script>\n<template>\n  <button @click=\"direct\">A</button>\n  <button @click=\"emit('add')\">\n    B\n  </button>\n  <span>{{ count }}</span>\n</template>"
}

export default async function (h) {
  const App = await h.loadProject(F, 'App.vue')
  let el
  const r = await h.withConsole(async () => {
    ({ el } = await h.mount(App))
    await h.click(el.querySelectorAll('button')[0])
  })
  const afterA = h.text(el.querySelector('p')) + '/' + h.text(el.querySelector('span'))
  await h.click(el.querySelectorAll('button')[1])
  const afterB = h.text(el.querySelector('p')) + '/' + h.text(el.querySelector('span'))
  return { afterA, afterB, warned: r.warns.some((w) => w.includes('readonly')) }
}
