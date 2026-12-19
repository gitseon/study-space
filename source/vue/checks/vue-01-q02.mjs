// 문항 vue-01-q02 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "App.vue": "<script setup>\nimport Child from './Child.vue'\n</script>\n<template>\n  <div>\n    <Child />\n  </div>\n</template>\n<style scoped>\ndiv {\n  color: blue;\n}\n</style>",
  "Child.vue": "<template>\n  <div>\n    <div>내용</div>\n  </div>\n</template>"
}

export default async function (h) {
  const App = await h.loadProject(F, 'App.vue')
  const { el } = await h.mount(App)
  const divs = [...el.querySelectorAll('div')]
  const scope = divs[0].getAttributeNames().find((n) => n.startsWith('data-v-'))
  return divs.map((d) => d.hasAttribute(scope))
}
