// 문항 vue-02-q31 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "App.vue": "<script setup>\nimport { ref } from 'vue'\nimport TitleBox from './TitleBox.vue'\nconst title = ref('안녕')\n</script>\n<template>\n  <TitleBox :title=\"title\" />\n  <p>{{ title }}</p>\n</template>",
  "TitleBox.vue": "<script setup>\nconst props = defineProps(['title'])\nfunction change(e) {\n  props.title = e.target.value\n}\n</script>\n<template>\n  <input\n    :value=\"props.title\"\n    @input=\"change\"\n  />\n</template>",
  "TitleBoxFixed.vue": "<script setup>\ndefineProps(['title'])\nconst emit = defineEmits(['update:title'])\nfunction change(e) {\n  emit('update:title', e.target.value)\n}\n</script>\n<template>\n  <input :value=\"title\" @input=\"change\" />\n</template>"
}

export default async function (h) {
  let el
  const bug = await h.withConsole(async () => {
    const App = await h.loadProject(F, 'App.vue')
    ;({ el } = await h.mount(App))
    await h.typeInto(el.querySelector('input'), 'hi')
  })
  const buggy = { p: h.text(el.querySelector('p')), warned: bug.warns.some((w) => w.includes('readonly')) }
  const fixedFiles = {
    'App.vue': F['App.vue'].replace('./TitleBox.vue', './TitleBoxFixed.vue').replace('<TitleBox :title="title" />', '<TitleBox v-model:title="title" />'),
    'TitleBoxFixed.vue': F['TitleBoxFixed.vue']
  }
  const App2 = await h.loadProject(fixedFiles, 'App.vue')
  const { el: el2 } = await h.mount(App2)
  await h.typeInto(el2.querySelector('input'), 'hi')
  return { buggy, fixedP: h.text(el2.querySelector('p')), fixedInput: el2.querySelector('input').value }
}
