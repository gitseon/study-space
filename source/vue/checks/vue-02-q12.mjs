// 문항 vue-02-q12 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "App.vue": "<script setup>\nimport { ref } from 'vue'\nimport Pick from './Pick.vue'\nconst n = ref(0)\n</script>\n<template>\n  <Pick @picked=\"n++\" />\n  <p>{{ n }}</p>\n</template>",
  "Pick.vue": "<script setup>\nconst emit = defineEmits(['pick'])\n</script>\n<template>\n  <button @click=\"emit('pick')\">\n    선택\n  </button>\n</template>"
}

export default async function (h) {
  async function run(files) {
    const App = await h.loadProject(files, 'App.vue')
    const { el } = await h.mount(App)
    await h.click(el.querySelector('button'))
    return h.text(el.querySelector('p'))
  }
  return { text: await run(F), fixed: await run({ ...F, 'App.vue': F['App.vue'].replace('@picked', '@pick') }) }
}
