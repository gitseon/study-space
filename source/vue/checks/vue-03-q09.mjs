// 문항 vue-03-q09 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nimport { ref, watch } from 'vue'\nconst user = ref({ age: 20 })\nconst calls = ref(0)\nwatch(user, () => {\n  calls.value++\n})\nfunction older() {\n  user.value.age++\n}\n</script>\n<template>\n  <button @click=\"older\">+</button>\n  <p>{{ calls }}</p>\n</template>"
}

export default async function (h) {
  async function run(src, name) {
    const C = await h.loadSfc(src, name)
    const { el } = await h.mount(C)
    await h.click(el.querySelector('button'))
    return h.text(el.querySelector('p'))
  }
  const deep = F['T.vue'].replace('calls.value++\n})', 'calls.value++\n}, { deep: true })')
  return { text: await run(F['T.vue'], 'A'), deep: await run(deep, 'B') }
}
