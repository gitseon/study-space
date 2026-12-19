// 문항 vue-01-q16 revision 2의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T": "x"
}

export default async function (h) {
  const { createRouter, createMemoryHistory } = h.VueRouter
  const V = { template: '<i/>' }
  const log = []
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: V },
      { path: '/a', component: V, beforeEnter: () => { log.push('enter') } }
    ]
  })
  await router.push('/')
  router.beforeEach(() => { log.push('each') })
  router.beforeResolve(() => { log.push('resolve') })
  router.afterEach(() => { log.push('after') })
  await router.push('/a')
  return log
}
