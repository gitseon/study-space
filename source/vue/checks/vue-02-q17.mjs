// 문항 vue-02-q17 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T": "x"
}

export default async function (h) {
  const { createRouter, createMemoryHistory } = h.VueRouter
  const V = { template: '<i/>' }
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: V },
      { path: '/about', component: V },
      { path: '/admin', component: V },
      { path: '/login', component: V }
    ]
  })
  await router.push('/')
  router.beforeEach((to, from, next) => {
    if (to.path === '/admin') {
      next('/login')
    }
  })
  let state
  await h.withConsole(async () => {
    const done = router.push('/about').then(() => 'done', () => 'rejected')
    state = await Promise.race([done, new Promise((r) => setTimeout(() => r('pending'), 100))])
  })
  return { state, path: router.currentRoute.value.path }
}
