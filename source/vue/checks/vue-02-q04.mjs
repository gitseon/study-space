// 문항 vue-02-q04 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nfunction save() {\n  console.log('save')\n}\n</script>\n<template>\n  <form @submit=\"save\">\n    <button>저장</button>\n  </form>\n</template>"
}

export default async function (h) {
  async function submitted(src, name) {
    const C = await h.loadSfc(src, name)
    const { el } = await h.mount(C)
    const ev = new Event('submit', { cancelable: true, bubbles: true })
    el.querySelector('form').dispatchEvent(ev)
    return ev.defaultPrevented
  }
  const plain = await submitted(F['T.vue'], 'A')
  const prevented = await submitted(F['T.vue'].replace('@submit=', '@submit.prevent='), 'B')
  return { plain, prevented }
}
