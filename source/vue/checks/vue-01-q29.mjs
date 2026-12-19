// 문항 vue-01-q29 revision 2의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "P.vue": "<script setup>\nimport K from './K.vue'\n</script>\n<template>\n  <K :count=\"1\" />\n</template>",
  "K.vue": "<script setup>\nconst props = defineProps(['count'])\nfunction bump() {\n  props.count = 5\n}\n</script>\n<template>\n  <button @click=\"bump\">\n    {{ count }}\n  </button>\n</template>"
}

export default async function (h) {
  const P = await h.loadProject(F, 'P.vue')
  let el
  const r = await h.withConsole(async () => {
    ({ el } = await h.mount(P))
    await h.click(el.querySelector('button'))
  })
  return { text: h.text(el.querySelector('button')), warned: r.warns.some((w) => w.includes('readonly')) }
}
