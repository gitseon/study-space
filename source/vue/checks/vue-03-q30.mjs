// 문항 vue-03-q30 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "user.js": "import { defineStore } from 'pinia'\n\nexport const useUser =\n  defineStore('user', {\n    state: () => ({ age: 0 })\n  })"
}

export default async function (h) {
  const { Pinia } = h
  Pinia.setActivePinia(Pinia.createPinia())
  const { useUser } = await h.loadProject(F, 'user.js')
  return { age: useUser().age }
}
