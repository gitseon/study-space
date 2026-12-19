// 문항 vue-02-q20 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "cart.js": "import { ref } from 'vue'\nimport { defineStore } from 'pinia'\n\nexport const useCart =\n  defineStore('cart', () => {\n    const count = ref(0)\n    function add() {\n      count.value++\n    }\n    return { add }\n  })",
  "View.vue": "<script setup>\nimport { useCart } from './cart.js'\nconst store = useCart()\n</script>\n<template>\n  <button @click=\"store.add()\">\n    담기\n  </button>\n  <p>[{{ store.count }}]</p>\n</template>"
}

export default async function (h) {
  async function run(files) {
    const View = await h.loadProject(files, 'View.vue')
    const pinia = h.Pinia.createPinia()
    const { el } = await h.mount(View, {}, [pinia])
    await h.click(el.querySelector('button'))
    return h.text(el.querySelector('p'))
  }
  return { text: await run(F), fixed: await run({ ...F, 'cart.js': F['cart.js'].replace('return { add }', 'return { count, add }') }) }
}
