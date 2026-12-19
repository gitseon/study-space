// 문항 vue-01-q21 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "counter.js": "import { ref } from 'vue'\nimport { defineStore } from 'pinia'\n\nexport const useCounterStore =\n  defineStore('counter', () => {\n    const count = ref(0)\n    function increment() {\n      count.value++\n    }\n    return { count, increment }\n  })"
}

export default async function (h) {
  const { setActivePinia, createPinia } = h.Pinia
  setActivePinia(createPinia())
  const { useCounterStore } = await h.loadProject(F, 'counter.js')
  const store = useCounterStore()
  const { count } = store
  store.increment()
  return { count, storeCount: store.count }
}
