// 문항 vue-03-q20 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "count.js": "import { defineStore } from 'pinia'\n\nexport const useCount =\n  defineStore('count', {\n    state: () => ({ n: 0 }),\n    actions: {\n      inc: () => {\n        this.n++\n      }\n    }\n  })"
}

export default async function (h) {
  const { Pinia } = h
  Pinia.setActivePinia(Pinia.createPinia())
  const { useCount } = await h.loadProject(F, 'count.js')
  const store = useCount()
  let error = ''
  try {
    store.inc()
  } catch (e) {
    error = e.name
  }
  return { error, n: store.n }
}
