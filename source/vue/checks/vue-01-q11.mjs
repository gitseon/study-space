// 문항 vue-01-q11 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "App.vue": "<script setup>\nimport { ref } from 'vue'\nimport Child from './Child.vue'\nconst n = ref(1)\n</script>\n<template>\n  <Child :count=\"n\" />\n</template>",
  "Child.vue": "<script setup>\nconst props = defineProps(['count'])\nfunction up() {\n  props.count++\n}\n</script>\n<template>\n  <button @click=\"up\">\n    {{ count }}\n  </button>\n</template>"
}

export default async function (h) {
  let el
  const { warns } = await h.withConsole(async () => {
    const App = await h.loadProject(F, 'App.vue')
    ;({ el } = await h.mount(App))
    await h.click(el.querySelector('button'))
  })
  return { text: h.text(el.querySelector('button')), warned: warns.some((w) => w.includes('readonly')) }
}
