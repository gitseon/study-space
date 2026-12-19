// Runs Vue single file components in jsdom for the answer checks. Nothing here ships with the site.
import { installDom } from "./dom.mjs";
import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parse, compileScript, compileTemplate } from "@vue/compiler-sfc";
import { nextTick } from "vue";

const here = dirname(fileURLToPath(import.meta.url));
const cache = join(here, "..", ".cache");
let counter = 0;

export { installDom };

/** Compiles a `.vue` source string and imports it. Imported modules resolve from tests/vue-runtime. */
export async function loadSfc(source, name = "Case") {
  const { descriptor, errors } = parse(source, { filename: `${name}.vue` });
  if (errors.length) throw new Error(`SFC parse error: ${errors[0].message}`);
  const id = `c${++counter}`;
  const script = compileScript(descriptor, { id, inlineTemplate: true, templateOptions: { compilerOptions: {} } });
  mkdirSync(cache, { recursive: true });
  const file = join(cache, `${name}-${id}.mjs`);
  writeFileSync(file, script.content.replace(/export default/, "const __sfc__ =") + "\nexport default __sfc__;\n");
  const module = await import(pathToFileURL(file).href);
  return module.default;
}

/** Writes several modules (stores, composables) next to each other so they can import one another. */
export async function loadModules(files, entry) {
  const dir = join(cache, `m${++counter}`);
  mkdirSync(dir, { recursive: true });
  for (const [name, text] of Object.entries(files)) writeFileSync(join(dir, name), text);
  return import(pathToFileURL(join(dir, entry)).href);
}

export function cleanCache() {
  rmSync(cache, { recursive: true, force: true });
}

export const flush = async () => { await nextTick(); await new Promise((r) => setTimeout(r, 0)); await nextTick(); };
export const text = (el) => el.textContent.replace(/\s+/g, " ").trim();

export * as Vue from "vue";
export * as VueRouter from "vue-router";
export * as Pinia from "pinia";
export { default as axios } from "axios";

/** Mounts a component into a fresh container and returns the container with the app handle. */
export async function mount(component, props = {}, plugins = []) {
  const { createApp } = await import("vue");
  const el = document.createElement("div");
  document.body.appendChild(el);
  const app = createApp(component, props);
  for (const plugin of plugins) app.use(plugin);
  app.mount(el);
  await flush();
  return { el, app };
}
