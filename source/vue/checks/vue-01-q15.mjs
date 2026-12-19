// 문항 vue-01-q15 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T": "x"
}

export default async function (h) {
  const { createRouter, createMemoryHistory } = h.VueRouter
  const View = { template: '<i/>' }
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/user/:id', component: View }]
  })
  await router.push('/user/7?tab=info')
  const r = router.currentRoute.value
  return { id: r.params.id, idType: typeof r.params.id, tab: r.query.tab }
}
