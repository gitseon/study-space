// 문항 vue-03-q28 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T": "x"
}

export default async function (h) {
  const { createRouter, createMemoryHistory } = h.VueRouter
  const V = { template: '<i/>' }
  const router = createRouter({ history: createMemoryHistory(), routes: [{ path: '/', component: V }, { path: '/a', component: V }, { path: '/b', component: V }] })
  await router.push('/a')
  await router.push('/b')
  router.go(-1)
  await new Promise((r) => setTimeout(r, 30))
  return { path: router.currentRoute.value.path }
}
