// 문항 vue-02-q16 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "Search.vue": "<script setup>\nimport { useRoute } from 'vue-router'\nconst route = useRoute()\n</script>\n<template>\n  <p>[{{ route.query.q }}]</p>\n</template>",
  "App.vue": "<template>\n  <RouterView />\n</template>"
}

export default async function (h) {
  const { createRouter, createMemoryHistory } = h.VueRouter
  const Search = await h.loadProject(F, 'Search.vue')
  const App = await h.loadProject(F, 'App.vue')
  async function run(location) {
    const router = createRouter({ history: createMemoryHistory(), routes: [{ path: '/', component: Search }, { path: '/search', component: Search }] })
    await router.push('/')
    let el
    await h.withConsole(async () => {
      await router.push(location)
      ;({ el } = await h.mount(App, {}, [router]))
    })
    return { full: router.currentRoute.value.fullPath, text: h.text(el) }
  }
  return { bug: await run({ path: '/search', params: { q: 'vue' } }), fixed: await run({ path: '/search', query: { q: 'vue' } }) }
}
