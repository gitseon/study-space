// 문항 vue-03-q05 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nimport { ref } from 'vue'\nconst size = ref('')\n</script>\n<template>\n  <select v-model=\"size\">\n    <option :value=\"1\">S</option>\n    <option value=\"2\">M</option>\n  </select>\n  <p>{{ typeof size }}</p>\n</template>"
}

export default async function (h) {
  const C = await h.loadSfc(F['T.vue'], 'T')
  const { el } = await h.mount(C)
  const select = el.querySelector('select')
  const out = []
  for (const index of [1, 0]) {
    select.selectedIndex = index
    select.dispatchEvent(new Event('change', { bubbles: true }))
    await h.flush()
    out.push(h.text(el.querySelector('p')))
  }
  return out
}
