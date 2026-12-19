// 문항 vue-02-q15 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "routes.js": "const routes = [\n  {\n    path: '/user/:userId',\n    component: UserView\n  }\n]",
  "UserView.vue": "<script setup>\nimport { useRoute } from 'vue-router'\nconst route = useRoute()\n</script>\n<template>\n  <p>[{{ route.params.id }}]</p>\n</template>",
  "App.vue": "<template>\n  <RouterView />\n</template>"
}

export default async function (h) {
  const { createRouter, createMemoryHistory } = h.VueRouter
  const UserView = await h.loadProject(F, 'UserView.vue')
  const App = await h.loadProject(F, 'App.vue')
  async function run(path) {
    const router = createRouter({ history: createMemoryHistory(), routes: [{ path, component: UserView }] })
    await router.push('/user/7')
    const { el } = await h.mount(App, {}, [router])
    return h.text(el)
  }
  return { text: await run('/user/:userId'), fixed: await run('/user/:id') }
}
