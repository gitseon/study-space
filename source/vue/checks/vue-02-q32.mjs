// 문항 vue-02-q32 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "Load.vue": "<script setup>\nimport { ref } from 'vue'\nimport axios from 'axios'\nconst items = ref([])\nconst loading = ref(false)\nasync function load() {\n  loading.value = true\n  const res = await axios.get(\n    '/api/items'\n  )\n  items.value = res.data\n  loading.value = false\n}\nload()\n</script>\n<template>\n  <p v-if=\"loading\">불러오는 중</p>\n  <ul>\n    <li v-for=\"n in items\" :key=\"n\">\n      {{ n }}\n    </li>\n  </ul>\n  <button @click=\"load\">\n    다시 시도\n  </button>\n</template>",
  "LoadFixed.vue": "<script setup>\nimport { ref } from 'vue'\nimport axios from 'axios'\nconst items = ref([])\nconst loading = ref(false)\nconst error = ref('')\nasync function load() {\n  loading.value = true\n  error.value = ''\n  try {\n    const res = await axios.get(\n      '/api/items'\n    )\n    items.value = res.data\n  } catch (e) {\n    error.value = '불러오지 못했습니다'\n  } finally {\n    loading.value = false\n  }\n}\nload()\n</script>\n<template>\n  <p v-if=\"loading\">불러오는 중</p>\n  <p v-if=\"error\">{{ error }}</p>\n  <ul>\n    <li v-for=\"n in items\" :key=\"n\">\n      {{ n }}\n    </li>\n  </ul>\n  <button @click=\"load\">\n    다시 시도\n  </button>\n</template>"
}

export default async function (h) {
  const seen = []
  const onRejection = (e) => seen.push(e)
  process.on('unhandledRejection', onRejection)
  let failing = true
  h.axios.defaults.adapter = async (config) => {
    if (failing) throw new Error('server error')
    return { data: ['A', 'B'], status: 200, statusText: 'OK', headers: {}, config }
  }
  const wait = async () => {
    await new Promise((r) => setTimeout(r, 20))
    await h.flush()
  }
  const Bug = await h.loadProject(F, 'Load.vue')
  const { el } = await h.mount(Bug)
  await wait()
  const buggy = h.text(el)
  const Fixed = await h.loadProject(F, 'LoadFixed.vue')
  const { el: el2 } = await h.mount(Fixed)
  await wait()
  const failed = h.text(el2)
  failing = false
  await h.click(el2.querySelector('button'))
  await wait()
  const retried = h.text(el2)
  process.off('unhandledRejection', onRejection)
  return { buggy, unhandled: seen.length > 0, failed, retried }
}
