// 문항 vue-03-q02 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "App.vue": "<script setup>\nimport Card from './Card.vue'\n</script>\n<template>\n  <Card class=\"big\" />\n</template>",
  "Card.vue": "<template>\n  <h1>제목</h1>\n  <p>내용</p>\n</template>"
}

export default async function (h) {
  const App = await h.loadProject(F, 'App.vue')
  let el
  const { warns } = await h.withConsole(async () => {
    ;({ el } = await h.mount(App))
  })
  return {
    h1: el.querySelector('h1').classList.contains('big'),
    p: el.querySelector('p').classList.contains('big'),
    warned: warns.some((w) => w.includes('Extraneous non-props attributes'))
  }
}
