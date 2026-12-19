// 문항 vue-01-q06 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nimport { ref } from 'vue'\nconst attrs = ref({\n  id: 'box',\n  title: 'hello'\n})\n</script>\n<template>\n  <div v-bind=\"attrs\">A</div>\n</template>"
}

export default async function (h) {
  const C = await h.loadSfc(F['T.vue'], 'T')
  const { el } = await h.mount(C)
  return { html: el.querySelector('div').outerHTML }
}
