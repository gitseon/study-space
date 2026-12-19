// 문항 vue-01-q18 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T": "x"
}

export default async function (h) {
  const api = h.axios.create({ baseURL: 'http://localhost:8080/api' })
  let seen = null
  api.defaults.adapter = async (config) => {
    seen = api.getUri(config)
    return { data: null, status: 200, statusText: 'OK', headers: {}, config }
  }
  await api.get('/users', { params: { page: 2 } })
  return { url: seen }
}
