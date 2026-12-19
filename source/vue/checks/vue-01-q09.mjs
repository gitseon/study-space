// 문항 vue-01-q09 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nimport { ref, watch } from 'vue'\nconst count = ref(0)\nconst log = ref([])\nwatch(count, (n, o) => {\n  log.value.push(`${o}->${n}`)\n}, { immediate: true })\nfunction inc() {\n  count.value++\n  count.value++\n}\n</script>\n<template>\n  <button @click=\"inc\">+</button>\n  <p>{{ log.join(' ') }}</p>\n</template>"
}

export default async function (h) {
  const C = await h.loadSfc(F['T.vue'], 'T')
  const { el } = await h.mount(C)
  await h.click(el.querySelector('button'))
  return { p: h.text(el.querySelector('p')) }
}
