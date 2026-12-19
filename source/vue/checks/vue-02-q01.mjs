// 문항 vue-02-q01 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "App.vue": "<template>\n  <RouterLink to=\"/\">홈</RouterLink>\n  <RouterView />\n</template>",
  "Home.vue": "<template>\n  <p>Home</p>\n</template>"
}

export default async function (h) {
  const { createRouter, createMemoryHistory } = h.VueRouter
  const App = await h.loadProject(F, 'App.vue')
  const Home = await h.loadProject(F, 'Home.vue')
  const router = createRouter({ history: createMemoryHistory(), routes: [{ path: '/', component: Home }] })
  await router.push('/')
  let plain
  const { warns } = await h.withConsole(async () => {
    plain = (await h.mount(App)).el
  })
  const { el } = await h.mount(App, {}, [router])
  return {
    warned: warns.some((w) => w.includes('Failed to resolve component')),
    plainHasHome: plain.textContent.includes('Home'),
    installedHasHome: el.textContent.includes('Home')
  }
}
