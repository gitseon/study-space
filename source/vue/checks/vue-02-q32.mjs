// 문항 vue-02-q32 revision 2의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "App.vue": "<script setup>\nimport { ref } from 'vue'\nimport Modal from './Modal.vue'\nconst open = ref(true)\n</script>\n<template>\n  <Modal\n    :open=\"open\"\n    @close=\"open = false\"\n  />\n</template>",
  "Modal.vue": "<script setup>\ndefineProps(['open'])\ndefineEmits(['close'])\n</script>\n<template>\n  <div v-if=\"open\">\n    <button @click=\"$emit('close')\">\n      닫기\n    </button>\n  </div>\n</template>"
}

export default async function (h) {
  const App = await h.loadProject(F, 'App.vue')
  const { el } = await h.mount(App)
  const before = !!el.querySelector('div')
  await h.click(el.querySelector('button'))
  return { before, after: !!el.querySelector('div') }
}
