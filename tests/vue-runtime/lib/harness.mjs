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

export { installDom, compileTemplate };

function compileVue(source, name, id) {
  const { descriptor, errors } = parse(source, { filename: `${name}.vue` });
  if (errors.length) throw new Error(`SFC parse error in ${name}: ${errors[0].message}`);
  const scoped = descriptor.styles.some((style) => style.scoped);
  if (!descriptor.script && !descriptor.scriptSetup) {
    const { code, errors: templateErrors } = compileTemplate({ source: descriptor.template.content, filename: `${name}.vue`, id, scoped });
    if (templateErrors.length) throw new Error(`Template error in ${name}: ${templateErrors[0].message ?? templateErrors[0]}`);
    return `${code}\nconst __sfc__ = { render };\n${scoped ? `__sfc__.__scopeId = "data-v-${id}";\n` : ""}export default __sfc__;\n`;
  }
  const script = compileScript(descriptor, { id, inlineTemplate: true, templateOptions: { scoped, id, compilerOptions: {} } });
  const body = script.content.replace(/export default/, "const __sfc__ =");
  return `${body}\n${scoped ? `__sfc__.__scopeId = "data-v-${id}";\n` : ""}export default __sfc__;\n`;
}

const fixImports = (code) => code.replace(/(from\s+['"])(\.{1,2}\/[^'"]+?\.vue)(['"])/g, "$1$2.mjs$3");

/**
 * Writes the files into one folder under tests/vue-runtime (so `vue`, `pinia` and the like resolve) and imports the entry.
 * `.vue` files are compiled as single file components, other files are copied as modules.
 */
export async function loadProject(files, entry) {
  const dir = join(cache, `p${++counter}`);
  mkdirSync(dir, { recursive: true });
  for (const [name, text] of Object.entries(files)) {
    if (name.endsWith(".vue")) {
      const id = `${counter}${name.replace(/\W/g, "").toLowerCase()}`.slice(0, 12);
      writeFileSync(join(dir, `${name}.mjs`), fixImports(compileVue(text, name.replace(/\.vue$/, ""), id)));
    } else {
      writeFileSync(join(dir, name), fixImports(text));
    }
  }
  const module = await import(pathToFileURL(join(dir, entry.endsWith(".vue") ? `${entry}.mjs` : entry)).href);
  return module.default ?? module;
}

/** Compiles one `.vue` source string and imports it. */
export const loadSfc = (source, name = "Case") => loadProject({ [`${name}.vue`]: source }, `${name}.vue`);

/** Writes plain modules (stores, composables) next to each other so they can import one another. */
export const loadModules = (files, entry) => loadProject(files, entry);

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

/** Runs `fn` while recording console.log and console.warn calls. */
export async function withConsole(fn) {
  const logs = [];
  const warns = [];
  const { log, warn } = console;
  console.log = (...args) => logs.push(args.join(" "));
  console.warn = (...args) => warns.push(args.join(" "));
  try {
    await fn();
  } finally {
    console.log = log;
    console.warn = warn;
  }
  return { logs, warns };
}

export async function click(el) {
  el.click();
  await flush();
}

export async function typeInto(input, value) {
  input.value = value;
  input.dispatchEvent(new Event("input", { bubbles: true }));
  await flush();
}

export async function toggle(input) {
  input.checked = !input.checked;
  input.dispatchEvent(new Event("change", { bubbles: true }));
  await flush();
}
