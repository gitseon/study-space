// 문항 vue-02-q19 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "find.js": "import { ref } from 'vue'\n\nconst keyword = ref('')\n\nexport function useFind() {\n  return { keyword }\n}",
  "A.vue": "<script setup>\nimport { useFind } from './find.js'\nconst { keyword } = useFind()\n</script>\n<template>\n  <input v-model=\"keyword\" />\n</template>",
  "B.vue": "<script setup>\nimport { useFind } from './find.js'\nconst { keyword } = useFind()\n</script>\n<template>\n  <p>[{{ keyword }}]</p>\n</template>",
  "App.vue": "<script setup>\nimport A from './A.vue'\nimport B from './B.vue'\n</script>\n<template>\n  <A />\n  <B />\n</template>"
}

export default async function (h) {
  async function run(files) {
    const App = await h.loadProject(files, 'App.vue')
    const { el } = await h.mount(App)
    await h.typeInto(el.querySelector('input'), 'x')
    return h.text(el.querySelector('p'))
  }
  const inside = F['find.js'].replace("const keyword = ref('')\n\nexport function useFind() {\n", "export function useFind() {\n  const keyword = ref('')\n")
  return { text: await run(F), fixed: await run({ ...F, 'find.js': inside }) }
}
