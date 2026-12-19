// 문항 vue-03-q17 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T": "x"
}

export default async function (h) {
  const { createRouter, createMemoryHistory } = h.VueRouter
  const V = { template: '<i/>' }
  const loggedIn = false
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: V },
      { path: '/a', component: V },
      { path: '/login', name: 'login', component: V }
    ]
  })
  await router.push('/')
  router.beforeEach((to) => {
    if (!loggedIn) {
      return { name: 'login' }
    }
  })
  let message = ''
  await h.withConsole(async () => {
    await router.push('/a').catch((e) => {
      message = e.message
    })
  })
  return { rejected: message.includes('Infinite redirect'), path: router.currentRoute.value.path }
}
