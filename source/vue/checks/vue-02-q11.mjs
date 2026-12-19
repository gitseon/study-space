// 문항 vue-02-q11 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "App.vue": "<script setup>\nimport { reactive } from 'vue'\nimport Row from './Row.vue'\nconst todo = reactive({ done: false })\n</script>\n<template>\n  <Row :todo=\"todo\" />\n  <p>{{ todo.done }}</p>\n</template>",
  "Row.vue": "<script setup>\nconst props = defineProps(['todo'])\nfunction finish() {\n  props.todo.done = true\n}\n</script>\n<template>\n  <button @click=\"finish\">완료</button>\n</template>"
}

export default async function (h) {
  const App = await h.loadProject(F, 'App.vue')
  let el
  const { warns } = await h.withConsole(async () => {
    ;({ el } = await h.mount(App))
    await h.click(el.querySelector('button'))
  })
  return { text: h.text(el.querySelector('p')), warned: warns.length > 0 }
}
