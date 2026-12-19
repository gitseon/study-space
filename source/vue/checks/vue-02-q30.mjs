// 문항 vue-02-q30 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "count.js": "import { defineStore } from 'pinia'\n\nexport const useCountStore =\n  defineStore('count', {\n    state: () => ({ count: 0 })\n  })"
}

export default async function (h) {
  const { Pinia } = h
  Pinia.setActivePinia(Pinia.createPinia())
  const { useCountStore } = await h.loadProject(F, 'count.js')
  const store = useCountStore()
  const { count } = Pinia.storeToRefs(store)
  store.count++
  return { isRef: h.Vue.isRef(count), value: count.value }
}
