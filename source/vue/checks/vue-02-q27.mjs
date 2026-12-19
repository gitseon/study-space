// 문항 vue-02-q27 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "App.vue": "<script setup>\nimport Card from './Card.vue'\n</script>\n<template>\n  <Card>\n    <template #header>제목</template>\n  </Card>\n</template>",
  "Card.vue": "<template>\n  <h1><slot name=\"header\" /></h1>\n</template>"
}

export default async function (h) {
  const App = await h.loadProject(F, 'App.vue')
  const { el } = await h.mount(App)
  return { text: h.text(el.querySelector('h1')) }
}
