// 문항 vue-02-q18 revision 2의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nimport { ref, watch } from 'vue'\nconst a = ref(1)\nconst log = ref([])\nwatch(a, (n, o) => {\n  log.value.push(o + '->' + n)\n})\nfunction up() {\n  a.value = 2\n  a.value = 3\n}\n</script>\n<template>\n  <button @click=\"up\">+</button>\n  <p>{{ log.join(' ') }}</p>\n</template>"
}

export default async function (h) {
  const C = await h.loadSfc(F['T.vue'], 'T')
  const { el } = await h.mount(C)
  await h.click(el.querySelector('button'))
  return h.text(el.querySelector('p'))
}
