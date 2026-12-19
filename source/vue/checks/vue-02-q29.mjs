// 문항 vue-02-q29 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T": "x"
}

export default async function (h) {
  let plain
  try {
    new Function('await Promise.resolve(1)')
    plain = 'ok'
  } catch (e) {
    plain = e.name
  }
  const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor
  const fn = new AsyncFunction('await Promise.resolve(1)')
  await fn()
  return { plain, withAsync: 'ok' }
}
