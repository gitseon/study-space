// 문항 vue-01-q22 revision 2의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T": "x"
}

export default async function (h) {
  const v = h.Vue.h('div', { id: 'box' }, '안녕')
  return { type: v.type, id: v.props.id, children: v.children }
}
