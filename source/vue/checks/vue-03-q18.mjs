// 문항 vue-03-q18 revision 2의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "App.vue": "<script setup>\nimport { ref } from 'vue'\nimport Tag from './Tag.vue'\nconst show = ref(false)\n</script>\n<template>\n  <button @click=\"show = !show\">\n    t\n  </button>\n  <Tag v-if=\"show\" name=\"if\" />\n  <Tag v-show=\"show\" name=\"show\" />\n</template>",
  "Tag.vue": "<script setup>\nimport { onMounted } from 'vue'\nconst props = defineProps(['name'])\nonMounted(() => {\n  console.log(props.name)\n})\n</script>\n<template>\n  <i>{{ name }}</i>\n</template>"
}

export default async function (h) {
  const App = await h.loadProject(F, 'App.vue')
  let el, initial
  const r = await h.withConsole(async () => {
    ({ el } = await h.mount(App))
    initial = [...el.querySelectorAll('i')].map((i) => i.textContent + ':' + i.style.display)
    const btn = el.querySelector('button')
    await h.click(btn)
    await h.click(btn)
    await h.click(btn)
  })
  return { initial, mounted: r.logs.join(',') }
}
