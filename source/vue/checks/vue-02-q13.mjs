// 문항 vue-02-q13 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "App.vue": "<script setup>\nimport Side from './Side.vue'\nimport Main from './Main.vue'\n</script>\n<template>\n  <Side />\n  <Main />\n</template>",
  "Side.vue": "<script setup>\nimport { provide } from 'vue'\nprovide('theme', 'dark')\n</script>\n<template>\n  <aside>메뉴</aside>\n</template>",
  "Main.vue": "<script setup>\nimport { inject } from 'vue'\nconst theme = inject('theme')\n</script>\n<template>\n  <p>[{{ theme }}]</p>\n</template>"
}

export default async function (h) {
  const App = await h.loadProject(F, 'App.vue')
  let el
  const { warns } = await h.withConsole(async () => {
    ;({ el } = await h.mount(App))
  })
  return { text: h.text(el.querySelector('p')), warned: warns.some((w) => w.includes('injection "theme" not found')) }
}
