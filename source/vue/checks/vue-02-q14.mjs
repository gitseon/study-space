// 문항 vue-02-q14 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "App.vue": "<script setup>\nimport List from './List.vue'\n</script>\n<template>\n  <List>\n    <template #default=\"item\">\n      [{{ item.name }}]\n    </template>\n  </List>\n</template>",
  "List.vue": "<script setup>\nconst items = [{ name: 'A' }]\n</script>\n<template>\n  <ul>\n    <li\n      v-for=\"it in items\"\n      :key=\"it.name\"\n    >\n      <slot :item=\"it\" />\n    </li>\n  </ul>\n</template>"
}

export default async function (h) {
  async function run(files) {
    const App = await h.loadProject(files, 'App.vue')
    const { el } = await h.mount(App)
    return h.text(el.querySelector('li'))
  }
  return { text: await run(F), fixed: await run({ ...F, 'App.vue': F['App.vue'].replace('#default="item"', '#default="{ item }"') }) }
}
