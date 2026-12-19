// 문항 vue-03-q27 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "App.vue": "<script setup>\nimport { ref } from 'vue'\nimport Go from './Go.vue'\nconst n = ref(0)\n</script>\n<template>\n  <Go @go=\"n++\" />\n  <p>{{ n }}</p>\n</template>",
  "Go.vue": "<script setup>\nconst emit = defineEmits(['go'])\n</script>\n<template>\n  <button @click=\"emit('go')\">go</button>\n</template>"
}

export default async function (h) {
  const App = await h.loadProject(F, 'App.vue')
  const { el } = await h.mount(App)
  await h.click(el.querySelector('button'))
  return { n: h.text(el.querySelector('p')) }
}
