// 문항 vue-01-q19 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "useCounter.js": "import { ref } from 'vue'\n\nexport function useCounter() {\n  const count = ref(0)\n  const inc = () => count.value++\n  return { count, inc }\n}",
  "A.vue": "<script setup>\nimport { useCounter } from './useCounter.js'\nconst { count, inc } = useCounter()\n</script>\n<template>\n  <button @click=\"inc\">{{ count }}</button>\n</template>",
  "App.vue": "<script setup>\nimport A from './A.vue'\n</script>\n<template>\n  <A />\n  <A />\n</template>"
}

export default async function (h) {
  const App = await h.loadProject(F, 'App.vue')
  const { el } = await h.mount(App)
  const buttons = el.querySelectorAll('button')
  await h.click(buttons[0])
  await h.click(buttons[0])
  return { a: h.text(buttons[0]), b: h.text(buttons[1]) }
}
