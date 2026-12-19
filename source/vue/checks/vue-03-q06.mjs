// 문항 vue-03-q06 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nconst users = [\n  { name: 'A', active: true },\n  { name: 'B', active: false }\n]\n</script>\n<template>\n  <ul>\n    <li\n      v-for=\"u in users\"\n      v-if=\"u.active\"\n      :key=\"u.name\"\n    >\n      {{ u.name }}\n    </li>\n  </ul>\n</template>"
}

export default async function (h) {
  let threw = ''
  try {
    const C = await h.loadSfc(F['T.vue'], 'A')
    await h.withConsole(async () => {
      await h.mount(C)
    })
  } catch (e) {
    threw = e.name
  }
  const fixedSrc = F['T.vue']
    .replace('<script setup>', "<script setup>\nimport { computed } from 'vue'")
    .replace('</script>', 'const actives = computed(() => users.filter((u) => u.active))\n</script>')
    .replace('v-for="u in users"', 'v-for="u in actives"')
    .replace('      v-if="u.active"\n', '')
  const C2 = await h.loadSfc(fixedSrc, 'B')
  const { el } = await h.mount(C2)
  return { threw, fixed: h.text(el) }
}
