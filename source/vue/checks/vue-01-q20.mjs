// 문항 vue-01-q20 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "counter.js": "import { ref } from 'vue'\nimport { defineStore } from 'pinia'\n\nexport const useCounterStore =\n  defineStore('counter', () => {\n    const count = ref(0)\n    function increment() {\n      count.value++\n    }\n    return { count, increment }\n  })",
  "View.vue": "<script setup>\nimport { useCounterStore } from './counter.js'\nconst store = useCounterStore()\n</script>\n<template>\n  <button @click=\"store.increment()\">\n    {{ store.count }}\n  </button>\n</template>",
  "App.vue": "<script setup>\nimport View from './View.vue'\n</script>\n<template>\n  <View />\n  <View />\n</template>"
}

export default async function (h) {
  const App = await h.loadProject(F, 'App.vue')
  const pinia = h.Pinia.createPinia()
  const { el } = await h.mount(App, {}, [pinia])
  const buttons = el.querySelectorAll('button')
  await h.click(buttons[0])
  return { b: h.text(buttons[1]) }
}
