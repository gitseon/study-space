// 문항 vue-01-q25 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nimport { ref } from 'vue'\nconst on = ref(false)\n</script>\n<template>\n  <p v-show=\"on\">보임</p>\n</template>"
}

export default async function (h) {
  const C = await h.loadSfc(F['T.vue'], 'T')
  const { el } = await h.mount(C)
  const p = el.querySelector('p')
  return { exists: p !== null, display: p.style.display }
}
