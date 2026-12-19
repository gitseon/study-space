// 문항 vue-01-q26 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nimport { onMounted } from 'vue'\nconsole.log('setup')\nonMounted(() => {\n  console.log('mounted')\n})\n</script>\n<template>\n  <p>hello</p>\n</template>"
}

export default async function (h) {
  let el
  const { logs } = await h.withConsole(async () => {
    const C = await h.loadSfc(F['T.vue'], 'T')
    ;({ el } = await h.mount(C))
  })
  return { order: logs.filter((l) => l === 'setup' || l === 'mounted'), inDom: el.querySelector('p') !== null }
}
