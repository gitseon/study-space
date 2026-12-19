// 문항 vue-03-q13 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "App.vue": "<script setup>\nimport { ref, provide } from 'vue'\nimport Deep from './Deep.vue'\nconst lang = ref('ko')\nprovide('lang', lang.value)\n</script>\n<template>\n  <button @click=\"lang = 'en'\">\n    en\n  </button>\n  <Deep />\n</template>",
  "Deep.vue": "<script setup>\nimport { inject } from 'vue'\nconst lang = inject('lang')\n</script>\n<template>\n  <p>{{ lang }}</p>\n</template>"
}

export default async function (h) {
  async function run(files) {
    const App = await h.loadProject(files, 'App.vue')
    const { el } = await h.mount(App)
    await h.click(el.querySelector('button'))
    return h.text(el.querySelector('p'))
  }
  return { text: await run(F), fixed: await run({ ...F, 'App.vue': F['App.vue'].replace('lang.value)', 'lang)') }) }
}
