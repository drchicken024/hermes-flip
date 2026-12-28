// Puts a widget together: one HTML file with the program and only the parts of the runtime that it uses. A phone downloads
// the whole file every time a chat opens, so size matters.
import { readFileSync } from "node:fs";
import { schema } from "./easy.mjs";
import { spellings } from "./spellings.mjs";

const file = (name) => readFileSync(new URL(`../runtime/${name}`, import.meta.url), "utf8");
const parts = JSON.parse(file("parts.json"));
const icons = JSON.parse(file("icons.json"));
const FALLBACK_ICON = "circle-dot"; // What the components draw for a name nobody knows.

/** The page is a window of its own in a phone app: Android names its bridge, an iPhone or iPad is known by its touch screen. */
const IN_APP = "window.hermesBridge||parent===window&&(/iP(hone|ad|od)/.test(navigator.userAgent)||/^Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1)";

const json = (value) => JSON.stringify(value).replace(/</g, "\\u003c");
const escape = (text) => text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

/** What a program uses. When unsure, it counts as used: a missing part would show as plain text. */
export function needs(program) {
  const strings = [...program.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]);
  const bare = program.replace(/"(?:[^"\\]|\\.)*"/g, '""');
  const components = [...new Set(["Col", ...[...bare.matchAll(/\b([A-Z]\w*)\(/g)].map((m) => m[1])])].filter((name) => Object.hasOwn(parts.components, name));
  const math = components.includes("Math") || strings.some((s) => /\$\$|\\\\[a-zA-Z([]|\$[^$]*[\^_\\=][^$]*\$/.test(s));
  return {
    components,
    functions: [...new Set([...bare.matchAll(/@([A-Z]\w*)/g)].map((m) => m[1]))],
    math,
    icons: [FALLBACK_ICON, ...strings.filter((s) => s.length < 40).flatMap(spellings)],
  };
}

/** The arguments of the components and functions in use, and of nothing else. */
function descriptions(components, functions) {
  const $defs = {};
  const copy = (value) => {
    if (!value || typeof value !== "object") return value;
    if (Array.isArray(value)) return value.map(copy);
    if (value.$ref) define(value.$ref.split("/").at(-1));
    return Object.fromEntries(Object.entries(value).filter(([key, v]) => !(key === "description" && typeof v === "string")).map(([key, v]) => [key, copy(v)]));
  };
  const define = (name) => {
    if (Object.hasOwn($defs, name)) return;
    $defs[name] = {};
    $defs[name] = copy(schema.$defs[name]);
  };
  components.forEach(define);
  const pick = (from, names) => Object.fromEntries(names.filter((n) => Object.hasOwn(from, n)).map((n) => [n, from[n]]));
  return { type: "object", properties: pick(schema.properties, components), $defs, functions: copy(pick(schema.functions, functions)) };
}

/** `height` is how tall the widget turned out in the phone app. Set before the first paint, it spares the app a jump. */
export function toHtml(program, { title = "Widget", height } = {}) {
  const { components, functions, math, icons: named } = needs(program);
  const used = [parts.core, ...components.map((name) => parts.components[name]), ...(math ? [parts.math] : [])];
  const scripts = [...new Set(used.flatMap((u) => u.parts))];
  const styles = [...new Set(used.flatMap((u) => u.styles))].map((name) => file(`parts/${name}.css`)).join("\n");
  const drawings = Object.fromEntries([...new Set([...named, ...used.flatMap((u) => u.icons)])].filter((name) => Object.hasOwn(icons, name)).map((name) => [name, icons[name]]));
  const from = [...new Set(components.map((name) => parts.components[name].in))];
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>${escape(title)}</title>
<script>if(${IN_APP}){const page=document.documentElement;page.classList.add("oui-app");${height ? `page.style.height="${height}px";` : ""}}</script>
<style>${styles}</style></head><body>
<div id="oui-root"></div>
<script id="oui-program" type="application/json">${json(program)}</script>
<script>(()=>{const parts={
${scripts.map((name) => `"${name}"(module,exports,require){${file(`parts/${name}.js`)}}`).join(",\n")}
},made={},use=(name)=>{if(made[name])return made[name].exports;if(!parts[name])throw Error("not in this widget: "+name);const module=made[name]={exports:{}};parts[name](module,module.exports,use);return module.exports};
use("core").start({components:${json(from)}.flatMap((name)=>use(name).components),schema:${json(descriptions(components, functions))},icons:${json(drawings)}})})()</script>
</body></html>
`;
}
