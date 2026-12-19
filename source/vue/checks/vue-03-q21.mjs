// 문항 vue-03-q21 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "Local.vue": "<script setup>\nimport { ref } from 'vue'\nconst n = ref(0)\n</script>\n<template>\n  <button class=\"l\" @click=\"n++\">\n    {{ n }}\n  </button>\n</template>",
  "Shared.vue": "<script setup>\nimport { useCount } from './count.js'\nconst store = useCount()\n</script>\n<template>\n  <button\n    class=\"s\"\n    @click=\"store.n++\"\n  >\n    {{ store.n }}\n  </button>\n</template>",
  "count.js": "import { ref } from 'vue'\nimport { defineStore } from 'pinia'\n\nexport const useCount =\n  defineStore('count', () => {\n    const n = ref(0)\n    return { n }\n  })",
  "App.vue": "<script setup>\nimport { ref } from 'vue'\nimport Local from './Local.vue'\nimport Shared from './Shared.vue'\nconst show = ref(true)\n</script>\n<template>\n  <button\n    class=\"t\"\n    @click=\"show = !show\"\n  >\n    toggle\n  </button>\n  <template v-if=\"show\">\n    <Local />\n    <Shared />\n  </template>\n</template>"
}

export default async function (h) {
  const App = await h.loadProject(F, 'App.vue')
  const pinia = h.Pinia.createPinia()
  const { el } = await h.mount(App, {}, [pinia])
  await h.click(el.querySelector('.l'))
  await h.click(el.querySelector('.s'))
  await h.click(el.querySelector('.t'))
  await h.click(el.querySelector('.t'))
  return { local: h.text(el.querySelector('.l')), store: h.text(el.querySelector('.s')) }
}
