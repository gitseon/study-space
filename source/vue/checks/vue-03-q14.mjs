// 문항 vue-03-q14 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "Card.vue": "<template>\n  <section>\n    <h1 v-if=\"$slots.title\">\n      <slot name=\"title\" />\n    </h1>\n    <slot />\n  </section>\n</template>",
  "App.vue": "<script setup>\nimport Card from './Card.vue'\n</script>\n<template>\n  <Card>본문</Card>\n</template>"
}

export default async function (h) {
  const App = await h.loadProject(F, 'App.vue')
  const { el } = await h.mount(App)
  return { hasTitle: el.querySelector('h1') !== null, text: h.text(el.querySelector('section')) }
}
