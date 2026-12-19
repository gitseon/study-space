// 문항 vue-02-q26 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "Child.vue": "<script setup>\nimport { onUnmounted } from 'vue'\nonUnmounted(() => {\n  console.log('bye')\n})\n</script>\n<template>\n  <p>child</p>\n</template>",
  "App.vue": "<script setup>\nimport { ref } from 'vue'\nimport Child from './Child.vue'\nconst on = ref(true)\n</script>\n<template>\n  <button @click=\"on = false\">끄기</button>\n  <Child v-if=\"on\" />\n</template>"
}

export default async function (h) {
  const App = await h.loadProject(F, 'App.vue')
  const { logs } = await h.withConsole(async () => {
    const { el } = await h.mount(App)
    await h.click(el.querySelector('button'))
  })
  return logs
}
