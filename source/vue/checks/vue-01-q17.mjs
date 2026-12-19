// 문항 vue-01-q17 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T": "x"
}

export default async function (h) {
  const { createRouter, createMemoryHistory } = h.VueRouter
  const V = { template: '<i/>' }
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{
      path: '/admin',
      name: 'admin',
      component: V,
      children: [{ path: 'users', name: 'users', component: V }]
    }]
  })
  await router.push('/admin/users')
  return { matched: router.currentRoute.value.matched.map((r) => r.name) }
}
