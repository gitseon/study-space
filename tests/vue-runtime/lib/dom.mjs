// Installs jsdom globals. Vue reads `document` once when it loads, so this module must be imported before `vue`.
import { JSDOM } from "jsdom";

if (!globalThis.__vueRuntimeDom) {
  const { window } = new JSDOM("<!doctype html><html><body></body></html>", { url: "http://localhost/" });
  for (const key of ["window", "document", "HTMLElement", "Node", "Element", "Event", "MouseEvent", "KeyboardEvent", "InputEvent", "SVGElement", "MutationObserver", "history", "location"]) {
    Object.defineProperty(globalThis, key, { value: key === "window" ? window : window[key], configurable: true, writable: true });
  }
  for (const key of Object.getOwnPropertyNames(window)) {
    if (/^[A-Z]/.test(key) && typeof window[key] === "function" && !(key in globalThis)) {
      Object.defineProperty(globalThis, key, { value: window[key], configurable: true, writable: true });
    }
  }
  Object.defineProperty(globalThis, "navigator", { value: window.navigator, configurable: true, writable: true });
  Object.defineProperty(globalThis, "__vueRuntimeDom", { value: window });
}

export const installDom = () => globalThis.__vueRuntimeDom;
