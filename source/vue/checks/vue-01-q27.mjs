// 문항 vue-01-q27 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "Base.vue": "<template>\n  <header><slot name=\"header\" /></header>\n</template>",
  "Long.vue": "<script setup>\nimport Base from './Base.vue'\n</script>\n<template>\n  <Base>\n    <template v-slot:header>T</template>\n  </Base>\n</template>",
  "Short.vue": "<script setup>\nimport Base from './Base.vue'\n</script>\n<template>\n  <Base>\n    <template #header>T</template>\n  </Base>\n</template>"
}

export default async function (h) {
  const Long = await h.loadProject(F, 'Long.vue')
  const Short = await h.loadProject(F, 'Short.vue')
  const a = await h.mount(Long)
  const b = await h.mount(Short)
  return { long: a.el.innerHTML, short: b.el.innerHTML }
}
