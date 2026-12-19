// 문항 vue-03-q01 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "App.vue": "<template>\n  <RouterView />\n</template>",
  "Home.vue": "<template>\n  <p>Home</p>\n</template>"
}

export default async function (h) {
  const { createRouter, createMemoryHistory } = h.VueRouter
  const App = await h.loadProject(F, 'App.vue')
  const Home = await h.loadProject(F, 'Home.vue')
  async function run(order) {
    const router = createRouter({ history: createMemoryHistory(), routes: [{ path: '/', component: Home }] })
    await router.push('/')
    const el = document.createElement('div')
    document.body.appendChild(el)
    const app = h.Vue.createApp(App)
    const { warns } = await h.withConsole(async () => {
      if (order === 'after') {
        app.mount(el)
        app.use(router)
      } else {
        app.use(router)
        app.mount(el)
      }
      await h.flush()
      await router.push('/')
      await h.flush()
    })
    return { home: el.textContent.includes('Home'), warned: warns.some((w) => w.includes('Failed to resolve component')) }
  }
  return { after: await run('after'), before: await run('before') }
}
