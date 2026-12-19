// 문항 vue-02-q10 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nimport { ref, onMounted } from 'vue'\nconst box = ref(null)\nconsole.log(box.value)\nonMounted(() => {\n  console.log(box.value.tagName)\n})\n</script>\n<template>\n  <p ref=\"box\">hi</p>\n</template>"
}

export default async function (h) {
  const C = await h.loadSfc(F['T.vue'], 'T')
  const logs = []
  const original = console.log
  console.log = (...args) => logs.push(args.map(String).join(' '))
  try {
    await h.mount(C)
  } finally {
    console.log = original
  }
  return logs
}
