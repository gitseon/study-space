// 문항 vue-01-q14 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "Card.vue": "<script setup>\nconst label = 'child'\n</script>\n<template>\n  <div><slot /></div>\n</template>",
  "App.vue": "<script setup>\nimport Card from './Card.vue'\nconst label = 'parent'\n</script>\n<template>\n  <Card>{{ label }}</Card>\n</template>"
}

export default async function (h) {
  const App = await h.loadProject(F, 'App.vue')
  const { el } = await h.mount(App)
  return { p: h.text(el.querySelector('div')) }
}
