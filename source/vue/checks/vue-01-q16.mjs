// 문항 vue-01-q16 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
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
      { path: '/', name: 'home', component: V },
      { path: '/login', name: 'login', component: V },
      { path: '/user/:id', name: 'user', component: V, meta: { needAuth: true } }
    ]
  })
  router.beforeEach((to) => {
    if (to.meta.needAuth && !loggedIn) {
      return { name: 'login' }
    }
  })
  await router.push('/')
  await router.push('/user/1')
  return { path: router.currentRoute.value.path }
}
