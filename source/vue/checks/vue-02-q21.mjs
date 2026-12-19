// 문항 vue-02-q21 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "List.vue": "<script setup>\nimport { ref } from 'vue'\nconst cart = ref([])\n</script>\n<template>\n  <button @click=\"cart.push('A')\">\n    담기\n  </button>\n</template>",
  "Cart.vue": "<script setup>\nimport { ref } from 'vue'\nconst cart = ref([])\n</script>\n<template>\n  <p>[{{ cart.length }}]</p>\n</template>",
  "App.vue": "<script setup>\nimport List from './List.vue'\nimport Cart from './Cart.vue'\n</script>\n<template>\n  <List />\n  <Cart />\n</template>"
}

export default async function (h) {
  const App = await h.loadProject(F, 'App.vue')
  const { el } = await h.mount(App)
  await h.click(el.querySelector('button'))
  return { text: h.text(el.querySelector('p')) }
}
