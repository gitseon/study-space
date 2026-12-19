// 문항 vue-03-q15 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "Nav.vue": "<template>\n  <RouterLink to=\"/users\">\n    목록\n  </RouterLink>\n  <RouterLink to=\"/users/1\">\n    상세\n  </RouterLink>\n</template>"
}

export default async function (h) {
  const { createRouter, createMemoryHistory } = h.VueRouter
  const Nav = await h.loadProject(F, 'Nav.vue')
  const V = { template: '<i/>' }
  const router = createRouter({ history: createMemoryHistory(), routes: [{ path: '/users', component: V, children: [{ path: ':id', component: V }] }] })
  await router.push('/users/1')
  const { el } = await h.mount(Nav, {}, [router])
  const [list, detail] = [...el.querySelectorAll('a')]
  const cls = (a) => [...a.classList].filter((c) => c.startsWith('router-link-')).sort()
  return { list: cls(list), detail: cls(detail) }
}
