// 문항 vue-02-q19 revision 2의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "App.vue": "<script setup>\nimport { ref } from 'vue'\nimport Box from './Box.vue'\nconst n = ref(0)\n</script>\n<template>\n  <Box :count=\"n\" />\n  <p>{{ n }}</p>\n</template>",
  "Box.vue": "<script setup>\ndefineProps(['count'])\nconst emit = defineEmits(['update'])\n</script>\n<template>\n  <button @click=\"emit('update', 5)\">\n    {{ count }}\n  </button>\n</template>"
}

export default async function (h) {
  async function run(handler) {
    const files = { ...F, 'App.vue': F['App.vue'].replace('<Box :count="n" />', '<Box :count="n" ' + handler + ' />') }
    const App = await h.loadProject(files, 'App.vue')
    const { el } = await h.mount(App)
    await h.click(el.querySelector('button'))
    return h.text(el.querySelector('p')) + '/' + h.text(el.querySelector('button'))
  }
  return { none: await run(''), handler: await run('@update="(v) => n = v"') }
}
