// 문항 vue-03-q12 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "App.vue": "<script setup>\nimport { ref } from 'vue'\nimport Key from './Key.vue'\nconst n = ref(0)\n</script>\n<template>\n  <Key @click=\"n++\" />\n  <p>{{ n }}</p>\n</template>",
  "Key.vue": "<template>\n  <button @click=\"$emit('click')\">\n    확인\n  </button>\n</template>",
  "KeyFixed.vue": "<script setup>\nconst emit = defineEmits(['click'])\n</script>\n<template>\n  <button @click=\"emit('click')\">\n    확인\n  </button>\n</template>"
}

export default async function (h) {
  async function run(files) {
    const App = await h.loadProject(files, 'App.vue')
    const { el } = await h.mount(App)
    await h.click(el.querySelector('button'))
    return h.text(el.querySelector('p'))
  }
  const fixedFiles = { 'App.vue': F['App.vue'].replace('./Key.vue', './KeyFixed.vue'), 'KeyFixed.vue': F['KeyFixed.vue'] }
  return { text: await run(F), declared: await run(fixedFiles) }
}
