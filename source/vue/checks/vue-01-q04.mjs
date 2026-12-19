// 문항 vue-01-q04 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nimport { ref } from 'vue'\nconst log = ref([])\n</script>\n<template>\n  <div @click=\"log.push('div')\">\n    <button\n      @click.stop=\"log.push('btn')\"\n    >\n      go\n    </button>\n  </div>\n  <p>{{ log.join(',') }}</p>\n</template>"
}

export default async function (h) {
  const C = await h.loadSfc(F['T.vue'], 'T')
  const { el } = await h.mount(C)
  await h.click(el.querySelector('button'))
  return { p: h.text(el.querySelector('p')) }
}
