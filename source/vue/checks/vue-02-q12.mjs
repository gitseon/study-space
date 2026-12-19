// 문항 vue-02-q12 revision 2의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "App.vue": "<script setup>\nimport { ref } from 'vue'\nimport Add from './Add.vue'\nconst log = ref([])\n</script>\n<template>\n  <Add @add=\"(n) => log.push(n)\" />\n  <p>{{ log.join(',') }}</p>\n</template>",
  "Add.vue": "<script setup>\nconst emit = defineEmits({\n  add: (n) => n > 0\n})\n</script>\n<template>\n  <button @click=\"emit('add', -1)\">\n    +\n  </button>\n</template>"
}

export default async function (h) {
  const App = await h.loadProject(F, 'App.vue')
  let el
  const r = await h.withConsole(async () => {
    ({ el } = await h.mount(App))
    await h.click(el.querySelector('button'))
  })
  return { text: h.text(el.querySelector('p')), warned: r.warns.some((w) => w.includes('Invalid event arguments')) }
}
