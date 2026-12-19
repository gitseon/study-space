// 문항 vue-01-q28 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "App.vue": "<template>\n  <RouterLink to=\"/about\">go</RouterLink>\n  <main>\n    <RouterView />\n  </main>\n</template>"
}

export default async function (h) {
  const { createRouter, createMemoryHistory } = h.VueRouter
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: { template: '<i>home</i>' } },
      { path: '/about', component: { template: '<i>About</i>' } }
    ]
  })
  const App = await h.loadProject(F, 'App.vue')
  const { el } = await h.mount(App, {}, [router])
  await router.push('/about')
  await h.flush()
  return { main: h.text(el.querySelector('main')) }
}
