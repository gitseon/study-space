// 문항 vue-03-q18 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T": "x"
}

export default async function (h) {
  const http = await import('node:http')
  const server = http.createServer((req, res) => {
    res.statusCode = 404
    res.setHeader('content-type', 'application/json')
    res.end('{"msg":"none"}')
  })
  await new Promise((r) => server.listen(0, '127.0.0.1', r))
  const url = `http://127.0.0.1:${server.address().port}/api/u/9`
  const logs = []
  const console = { log: (...a) => logs.push(a.join(' ')) }
  const axios = { get: (u) => h.axios.get(u, { adapter: 'http' }) }
  try {
    const res = await axios.get(url)
    console.log('ok', res.status)
  } catch (e) {
    const { status } = e.response
    console.log('fail', status)
  }
  server.close()
  return logs
}
