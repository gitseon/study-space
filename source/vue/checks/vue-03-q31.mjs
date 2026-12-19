// 문항 vue-03-q31 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "App.vue": "<script setup>\nimport { ref } from 'vue'\nimport Mid from './Mid.vue'\nconst theme = ref('light')\n</script>\n<template>\n  <button @click=\"theme = 'dark'\">\n    dark\n  </button>\n  <Mid :theme=\"theme\" />\n</template>",
  "Mid.vue": "<script setup>\nimport Deep from './Deep.vue'\ndefineProps(['theme'])\n</script>\n<template>\n  <Deep :theme=\"theme\" />\n</template>",
  "Deep.vue": "<script setup>\ndefineProps(['theme'])\n</script>\n<template>\n  <p>{{ theme }}</p>\n</template>",
  "AppI.vue": "<script setup>\nimport { ref, provide } from 'vue'\nimport Mid from './Mid.vue'\nconst theme = ref('light')\nprovide('theme', theme)\n</script>\n<template>\n  <button @click=\"theme = 'dark'\">\n    dark\n  </button>\n  <Mid />\n</template>",
  "MidI.vue": "<script setup>\nimport Deep from './Deep.vue'\n</script>\n<template>\n  <Deep />\n</template>",
  "DeepI.vue": "<script setup>\nimport { inject } from 'vue'\nconst theme = inject('theme')\n</script>\n<template>\n  <p>{{ theme }}</p>\n</template>"
}

export default async function (h) {
  async function run(files, entry) {
    const App = await h.loadProject(files, entry)
    const { el } = await h.mount(App)
    const before = h.text(el.querySelector('p'))
    await h.click(el.querySelector('button'))
    return { before, after: h.text(el.querySelector('p')) }
  }
  const drill = await run({ 'App.vue': F['App.vue'], 'Mid.vue': F['Mid.vue'], 'Deep.vue': F['Deep.vue'] }, 'App.vue')
  const inj = await run({ 'App.vue': F['AppI.vue'], 'Mid.vue': F['MidI.vue'], 'Deep.vue': F['DeepI.vue'] }, 'App.vue')
  const wrong = await run({ 'App.vue': F['AppI.vue'].replace("provide('theme', theme)", "provide('theme', theme.value)"), 'Mid.vue': F['MidI.vue'], 'Deep.vue': F['DeepI.vue'] }, 'App.vue')
  return { drill, inj, wrong }
}
