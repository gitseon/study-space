// Proves that the harness runs a real single file component, a router and a store. Run with: npm test --prefix tests/vue-runtime
import test from "node:test";
import assert from "node:assert/strict";
import * as h from "./lib/harness.mjs";

h.installDom();

const counter = `<script setup>
import { ref } from 'vue'
const count = ref(0)
</script>
<template>
  <button @click="count++">+</button>
  <p>{{ count }}</p>
</template>`;

test("a script setup component updates its text after clicks", async () => {
  const component = await h.loadSfc(counter, "Counter");
  const { el } = await h.mount(component);
  assert.equal(h.text(el.querySelector("p")), "0");
  el.querySelector("button").click();
  el.querySelector("button").click();
  await h.flush();
  assert.equal(h.text(el.querySelector("p")), "2");
});

test("the DOM is not updated until the next tick", async () => {
  const component = await h.loadSfc(counter, "Tick");
  const { el } = await h.mount(component);
  el.querySelector("button").click();
  assert.equal(h.text(el.querySelector("p")), "0");
  await h.flush();
  assert.equal(h.text(el.querySelector("p")), "1");
});

test("a memory router resolves a route and a guard can redirect", async () => {
  const { createRouter, createMemoryHistory } = h.VueRouter;
  const page = { template: "<i/>" };
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: "/", component: page }, { path: "/a", component: page }, { path: "/login", component: page }],
  });
  router.beforeEach((to) => (to.path === "/a" ? "/login" : true));
  await router.push("/");
  await router.push("/a");
  assert.equal(router.currentRoute.value.path, "/login");
});

test("a fresh Pinia per case keeps stores apart", async () => {
  const { createPinia, setActivePinia, defineStore } = h.Pinia;
  const useStore = defineStore("n", { state: () => ({ n: 0 }), actions: { add() { this.n++; } } });
  setActivePinia(createPinia());
  useStore().add();
  assert.equal(useStore().n, 1);
  setActivePinia(createPinia());
  assert.equal(useStore().n, 0);
});

test.after(() => h.cleanCache());
