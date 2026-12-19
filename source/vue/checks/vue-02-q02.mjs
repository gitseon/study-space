// 문항 vue-02-q02 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "App.vue": "<script setup>\nimport MyButton from './MyButton.vue'\n</script>\n<template>\n  <MyBtn>저장</MyBtn>\n</template>",
  "MyButton.vue": "<template>\n  <button><slot /></button>\n</template>"
}

export default async function (h) {
  const App = await h.loadProject(F, 'App.vue')
  let el
  const { warns } = await h.withConsole(async () => {
    ;({ el } = await h.mount(App))
  })
  const fixed = await h.loadProject({ ...F, 'App.vue': F['App.vue'].replaceAll('MyBtn', 'MyButton') }, 'App.vue')
  const { el: el2 } = await h.mount(fixed)
  return {
    hasButton: !!el.querySelector('button'),
    unknown: !!el.querySelector('mybtn'),
    warned: warns.some((w) => w.includes('Failed to resolve component')),
    fixedButton: h.text(el2.querySelector('button'))
  }
}
