// 문항 vue-03-q32 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "ListLocal.vue": "<script setup>\nimport { ref, computed } from 'vue'\nconst filter = ref('')\nconst all = ['키보드', '마우스']\nconst shown = computed(() =>\n  all.filter(\n    (n) => n.includes(filter.value)\n  )\n)\n</script>\n<template>\n  <input v-model=\"filter\" />\n  <RouterLink\n    v-for=\"n in shown\"\n    :key=\"n\"\n    :to=\"'/detail/' + n\"\n  >\n    {{ n }}\n  </RouterLink>\n</template>",
  "Detail.vue": "<script setup>\nimport { ref } from 'vue'\nconst memo = ref('')\n</script>\n<template>\n  <textarea v-model=\"memo\" />\n  <RouterLink to=\"/\">목록</RouterLink>\n</template>",
  "ListStore.vue": "<script setup>\nimport { computed } from 'vue'\nimport { useFilter } from './filter.js'\nconst store = useFilter()\nconst all = ['키보드', '마우스']\nconst shown = computed(() =>\n  all.filter(\n    (n) => n.includes(store.filter)\n  )\n)\n</script>\n<template>\n  <input v-model=\"store.filter\" />\n  <RouterLink\n    v-for=\"n in shown\"\n    :key=\"n\"\n    :to=\"'/detail/' + n\"\n  >\n    {{ n }}\n  </RouterLink>\n</template>",
  "filter.js": "import { ref } from 'vue'\nimport { defineStore } from 'pinia'\n\nexport const useFilter =\n  defineStore('filter', () => {\n    const filter = ref('')\n    return { filter }\n  })",
  "App.vue": "<template>\n  <RouterView />\n</template>"
}

export default async function (h) {
  const { createRouter, createMemoryHistory } = h.VueRouter
  async function run(listFile) {
    const files = { ...F, 'List.vue': F[listFile] }
    const List = await h.loadProject(files, 'List.vue')
    const Detail = await h.loadProject(files, 'Detail.vue')
    const App = await h.loadProject(files, 'App.vue')
    const router = createRouter({
      history: createMemoryHistory(),
      routes: [{ path: '/', component: List }, { path: '/detail/:name', component: Detail }]
    })
    await router.push('/')
    const { el } = await h.mount(App, {}, [router, h.Pinia.createPinia()])
    await h.typeInto(el.querySelector('input'), '키')
    const filtered = [...el.querySelectorAll('a')].map((a) => h.text(a))
    await router.push('/detail/키보드')
    await h.flush()
    await h.typeInto(el.querySelector('textarea'), '메모')
    await router.push('/')
    await h.flush()
    const result = { filtered, input: el.querySelector('input').value, shown: [...el.querySelectorAll('a')].map((a) => h.text(a)) }
    await router.push('/detail/키보드')
    await h.flush()
    result.memoAgain = el.querySelector('textarea').value
    return result
  }
  return { local: await run('ListLocal.vue'), store: await run('ListStore.vue') }
}
