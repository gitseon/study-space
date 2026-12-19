// 문항 vue-01-q32 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "routes.js": "const routes = [\n  {\n    path: '/products',\n    name: 'list',\n    component: ProductList\n  },\n  {\n    path: '/products/:id',\n    name: 'detail',\n    component: ProductDetail\n  }\n]",
  "ProductList.vue": "<script setup>\nconst products = [\n  { id: 11, name: '키보드' },\n  { id: 12, name: '마우스' }\n]\n</script>\n<template>\n  <RouterLink\n    v-for=\"p in products\"\n    :key=\"p.id\"\n    :to=\"{\n      name: 'detail',\n      params: { id: p.id }\n    }\"\n  >\n    {{ p.name }}\n  </RouterLink>\n</template>",
  "ProductDetail.vue": "<script setup>\nimport { ref, watch } from 'vue'\nimport { useRoute } from 'vue-router'\nimport axios from 'axios'\nconst route = useRoute()\nconst product = ref(null)\nwatch(\n  () => route.params.id,\n  async (id) => {\n    const res = await axios.get(\n      `/api/products/${id}`\n    )\n    product.value = res.data\n  },\n  { immediate: true }\n)\n</script>\n<template>\n  <p v-if=\"product\">\n    {{ product.name }}\n  </p>\n</template>",
  "App.vue": "<template>\n  <RouterView />\n</template>"
}

export default async function (h) {
  const { createRouter, createMemoryHistory } = h.VueRouter
  const ProductList = await h.loadProject(F, 'ProductList.vue')
  const ProductDetail = await h.loadProject(F, 'ProductDetail.vue')
  const App = await h.loadProject(F, 'App.vue')
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/products', name: 'list', component: ProductList },
      { path: '/products/:id', name: 'detail', component: ProductDetail }
    ]
  })
  let requested = null
  h.axios.defaults.adapter = async (config) => {
    requested = config.url
    return { data: { name: '마우스' }, status: 200, statusText: 'OK', headers: {}, config }
  }
  await router.push('/products')
  const { el } = await h.mount(App, {}, [router])
  const link = [...el.querySelectorAll('a')].find((a) => a.textContent.includes('마우스'))
  await h.click(link)
  await h.flush()
  const r = router.currentRoute.value
  return { path: r.path, idType: typeof r.params.id, requested, text: h.text(el) }
}
