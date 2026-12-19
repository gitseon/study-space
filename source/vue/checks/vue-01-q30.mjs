// 문항 vue-01-q30 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "store.js": "import { defineStore } from 'pinia'\n\nexport const useStore = defineStore('s', {\n  state: () => ({ count: 2 }),\n  getters: {\n    double: (state) => state.count * 2\n  }\n})"
}

export default async function (h) {
  const { setActivePinia, createPinia } = h.Pinia
  setActivePinia(createPinia())
  const { useStore } = await h.loadProject(F, 'store.js')
  return { double: useStore().double }
}
