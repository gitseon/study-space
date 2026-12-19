// 문항 vue-01-q12 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "App.vue": "<script setup>\nimport { ref } from 'vue'\nimport Step from './Step.vue'\nconst total = ref(0)\n</script>\n<template>\n  <Step\n    :size=\"3\"\n    @add=\"total += $event\"\n  />\n  <p>{{ total }}</p>\n</template>",
  "Step.vue": "<script setup>\ndefineProps(['size'])\nconst emit = defineEmits(['add'])\n</script>\n<template>\n  <button @click=\"emit('add', size)\">\n    +\n  </button>\n</template>"
}

export default async function (h) {
  const App = await h.loadProject(F, 'App.vue')
  const { el } = await h.mount(App)
  const button = el.querySelector('button')
  await h.click(button)
  await h.click(button)
  return { p: h.text(el.querySelector('p')) }
}
