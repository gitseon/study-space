// 문항 vue-02-q18 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nimport { ref } from 'vue'\nimport axios from 'axios'\nconst name = ref('')\nasync function load() {\n  const res = axios.get('/api/me')\n  name.value = res.data.name\n}\nload()\n</script>\n<template>\n  <p>[{{ name }}]</p>\n</template>"
}

export default async function (h) {
  h.axios.defaults.adapter = async (config) => ({ data: { name: 'Kim' }, status: 200, statusText: 'OK', headers: {}, config })
  let rejection = null
  const onRejection = (e) => { rejection = e }
  process.on('unhandledRejection', onRejection)
  async function run(src, name) {
    const C = await h.loadSfc(src, name)
    const { el } = await h.mount(C)
    await new Promise((r) => setTimeout(r, 20))
    await h.flush()
    return h.text(el)
  }
  const text = await run(F['T.vue'], 'A')
  const failed = rejection instanceof TypeError
  rejection = null
  const fixed = await run(F['T.vue'].replace('= axios.get', '= await axios.get'), 'B')
  process.off('unhandledRejection', onRejection)
  return { text, failed, fixed }
}
