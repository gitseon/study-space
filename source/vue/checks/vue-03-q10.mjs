// 문항 vue-03-q10 revision 2의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "useData.js": "import { onMounted } from 'vue'\n\nexport async function useData() {\n  await Promise.resolve()\n  onMounted(() => {\n    console.log('ready')\n  })\n}",
  "App.vue": "<script setup>\nimport { useData } from './useData.js'\nuseData()\n</script>\n<template>\n  <p>화면</p>\n</template>"
}

export default async function (h) {
  async function run(files) {
    const App = await h.loadProject(files, 'App.vue')
    const { logs, warns } = await h.withConsole(async () => {
      await h.mount(App)
      await new Promise((r) => setTimeout(r, 20))
    })
    return { logs, warned: warns.some((w) => w.includes('no active component instance')) }
  }
  const moved = F['useData.js'].replace("  await Promise.resolve()\n  onMounted(() => {\n    console.log('ready')\n  })", "  onMounted(() => {\n    console.log('ready')\n  })\n  await Promise.resolve()")
  return { bug: await run(F), fixed: (await run({ ...F, 'useData.js': moved })).logs }
}
