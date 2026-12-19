// 문항 vue-03-q22 revision 2의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T": "x"
}

export default async function (h) {
  const host = document.createElement('div')
  host.id = 'app'
  document.body.appendChild(host)
  const before = host.innerHTML
  h.Vue.createApp({ template: '<h1>안녕</h1>' }).mount(host)
  return { before, after: host.innerHTML }
}
