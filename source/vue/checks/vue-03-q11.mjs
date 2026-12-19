// 문항 vue-03-q11 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "Flag.vue": "<script setup>\ndefineProps({ on: Boolean })\n</script>\n<template>\n  <p>[{{ on }}]</p>\n</template>",
  "App.vue": "<script setup>\nimport Flag from './Flag.vue'\n</script>\n<template>\n  <Flag on />\n  <Flag />\n</template>"
}

export default async function (h) {
  const App = await h.loadProject(F, 'App.vue')
  const { el } = await h.mount(App)
  return [...el.querySelectorAll('p')].map((p) => h.text(p))
}
