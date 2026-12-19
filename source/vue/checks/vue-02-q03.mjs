// 문항 vue-02-q03 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<script setup>\nconst link = '/about'\n</script>\n<template>\n  <a href=\"link\">소개</a>\n</template>"
}

export default async function (h) {
  const C = await h.loadSfc(F['T.vue'], 'T')
  const { el } = await h.mount(C)
  const C2 = await h.loadSfc(F['T.vue'].replace('href="link"', ':href="link"'), 'U')
  const { el: el2 } = await h.mount(C2)
  return { plain: el.querySelector('a').getAttribute('href'), bound: el2.querySelector('a').getAttribute('href') }
}
