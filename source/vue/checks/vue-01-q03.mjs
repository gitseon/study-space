// 문항 vue-01-q03 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "a": "<script setup>\nimport { ref } from 'vue'\nconst message = ref('Hi')\nconst ok = ref(true)\n</script>\n<template>\n  <p>{{ ok ? message : 'NO' }}</p>\n</template>",
  "b": "<script setup>\nimport { ref } from 'vue'\nconst message = ref('Hi')\nconst ok = ref(true)\n</script>\n<template>\n  <p>{{ if (ok) { message } }}</p>\n</template>",
  "c": "<script setup>\nimport { ref } from 'vue'\nconst message = ref('Hi')\nconst ok = ref(true)\n</script>\n<template>\n  <p>{{ let text = message }}</p>\n</template>",
  "d": "<script setup>\nimport { ref } from 'vue'\nconst message = ref('Hi')\nconst ok = ref(true)\n</script>\n<template>\n  <p>{{ message.value }}</p>\n</template>"
}

export default async function (h) {
  const out = {}
  for (const key of Object.keys(F)) {
    try {
      const C = await h.loadSfc(F[key], 'T' + key)
      const { el } = await h.mount(C)
      out[key] = h.text(el.querySelector('p'))
    } catch (e) {
      out[key] = 'error'
    }
  }
  return out
}
