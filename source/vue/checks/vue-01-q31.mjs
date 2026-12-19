// 문항 vue-01-q31 revision 1의 실행 사례. 지문의 코드를 그대로 실행하고 관찰한 값을 반환한다.
const F = {
  "CartView.vue": "<script setup>\nimport { ref, computed } from 'vue'\nimport CartItem from './CartItem.vue'\nconst items = ref([\n  { id: 1, price: 1000, qty: 1 },\n  { id: 2, price: 500, qty: 2 }\n])\nconst total = computed(() => {\n  let sum = 0\n  for (const it of items.value) {\n    sum += it.price * it.qty\n  }\n  return sum\n})\nfunction setQty(id, qty) {\n  const it = items.value.find(\n    (x) => x.id === id\n  )\n  it.qty = qty\n}\n</script>\n<template>\n  <CartItem\n    v-for=\"it in items\"\n    :key=\"it.id\"\n    :item=\"it\"\n    @change-qty=\"setQty\"\n  />\n  <p>합계 {{ total }}</p>\n</template>",
  "CartItem.vue": "<script setup>\nconst props = defineProps(['item'])\nconst emit = defineEmits([\n  'change-qty'\n])\nfunction plus() {\n  emit('change-qty', props.item.id,\n    props.item.qty + 1)\n}\n</script>\n<template>\n  <button @click=\"plus\">+</button>\n</template>"
}

export default async function (h) {
  const App = await h.loadProject(F, 'CartView.vue')
  const { el } = await h.mount(App)
  const before = h.text(el.querySelector('p'))
  await h.click(el.querySelector('button'))
  return { before, after: h.text(el.querySelector('p')) }
}
