// 문항 vue-03-q10 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "T.vue": "<template>\n  <span v-for=\"n in 3\" :key=\"n\">\n    {{ n }}\n  </span>\n</template>"
}

export default async function (h) {
  const C = await h.loadSfc(F['T.vue'], 'T')
  const { el } = await h.mount(C)
  return h.text(el).replace(/\s/g, '')
}
