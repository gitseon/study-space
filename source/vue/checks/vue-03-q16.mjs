// 문항 vue-03-q16 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "User.vue": "<script setup>\nimport { onMounted } from 'vue'\nimport { useRoute } from 'vue-router'\nconst route = useRoute()\nonMounted(() => {\n  console.log(route.params.id)\n})\n</script>\n<template>\n  <p>{{ route.params.id }}</p>\n</template>",
  "App.vue": "<template>\n  <RouterView />\n</template>"
}

export default async function (h) {
  const { createRouter, createMemoryHistory } = h.VueRouter
  const User = await h.loadProject(F, 'User.vue')
  const App = await h.loadProject(F, 'App.vue')
  const router = createRouter({ history: createMemoryHistory(), routes: [{ path: '/user/:id', component: User }] })
  await router.push('/user/1')
  let el
  const { logs } = await h.withConsole(async () => {
    ;({ el } = await h.mount(App, {}, [router]))
    await router.push('/user/2')
    await h.flush()
  })
  return { logs, text: h.text(el) }
}
