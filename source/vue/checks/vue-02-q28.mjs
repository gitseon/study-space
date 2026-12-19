// 문항 vue-02-q28 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "routes.js": "const routes = [\n  {\n    path: '/',\n    redirect: '/home'\n  },\n  { path: '/home', component: Home }\n]"
}

export default async function (h) {
  const { createRouter, createMemoryHistory } = h.VueRouter
  const V = { template: '<i/>' }
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/', redirect: '/home' }, { path: '/home', component: V }]
  })
  await router.push('/')
  return { path: router.currentRoute.value.path }
}
