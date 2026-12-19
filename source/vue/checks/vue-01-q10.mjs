// 문항 vue-01-q10 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nimport { ref } from 'vue'\nconst items = ref([\n  { id: 1, name: 'A' },\n  { id: 2, name: 'B' }\n])\nfunction addFirst() {\n  items.value.unshift(\n    { id: 3, name: 'C' }\n  )\n}\n</script>\n<template>\n  <ul>\n    <li\n      v-for=\"item in items\"\n      :key=\"item.id\"\n    >\n      {{ item.name }}\n      <input />\n    </li>\n  </ul>\n  <button @click=\"addFirst\">\n    add\n  </button>\n</template>"
}

export default async function (h) {
  const C = await h.loadSfc(F['T.vue'], 'T')
  const { el } = await h.mount(C)
  el.querySelector('li input').value = 'x'
  await h.click(el.querySelector('button'))
  const rows = [...el.querySelectorAll('li')].map((li) => [h.text(li), li.querySelector('input').value])
  return { rows }
}
