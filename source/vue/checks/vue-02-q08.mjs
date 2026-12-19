// 문항 vue-02-q08 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nimport { ref, computed } from 'vue'\nconst n = ref(1)\nconst double = computed(\n  () => n.value * 2\n)\nfunction reset() {\n  double.value = 0\n}\n</script>\n<template>\n  <button @click=\"reset\">초기화</button>\n  <p>{{ double }}</p>\n</template>"
}

export default async function (h) {
  const C = await h.loadSfc(F['T.vue'], 'T')
  let el
  const { warns } = await h.withConsole(async () => {
    ;({ el } = await h.mount(C))
    await h.click(el.querySelector('button'))
  })
  return { text: h.text(el.querySelector('p')), warned: warns.some((w) => w.includes('readonly')) }
}
