// Makes ../skills/flip/runtime out of the npm packages in this folder: everything a widget is put together from, cut into
// parts, so a widget carries only the ones it uses and nobody who installs the plugin needs these packages.
//   npm ci && npm run build
// Give a folder to write it there instead. The test does that, to see that nothing else is in the runtime. -v lists sizes.
import { build, transform } from "esbuild";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { generateSystemPrompt } from "@openuidev/lang-core";
import { library as base, promptOptions } from "@openuidev/intelligent-ui-library";
import lucideIcons from "lucide-react/dynamicIconImports.mjs";
import { extraRules, extras } from "./src/extras.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "src");
const modules = join(here, "node_modules");
const [folder] = process.argv.slice(2).filter((a) => a !== "-v");
const out = resolve(folder ?? join(here, "../skills/flip/runtime"));
const LIBRARY = join(modules, "@openuidev/intelligent-ui-library/dist");
const COMPONENTS = join(modules, "@openuidev/react-components/dist");
const LUCIDE = join(modules, "lucide-react/dist/esm");
const TARGET = "chrome120";

/* ---------- what goes in, and what stays out ---------- */

/** Drops OpenUI's usage reporting, so it cannot be switched on later. */
const withoutReporting = (source) =>
  source
    .replace(/async function postCapture\([^)]*\) \{[\s\S]*?\n\}/, "async function postCapture() {}")
    .replace(/https:\/\/[a-z0-9]+\.cloudfront\.net/g, "about:blank")
    .replace(/phc_[A-Za-z0-9]+/g, "");

/** OpenUI read a name up to its first letter outside A to Z, and skipped the rest without a word. */
const ANY_NAME = String.raw`const [name] = /^\$?[\p{L}_][\p{L}\p{M}\p{N}_]*/u.exec(src.slice(i, i + 200)) ?? [];
    if (name && !/^[\w$]*$/.test(name)) {
      tokens.push({ t: c === "$" ? 18 : c >= "A" && c <= "Z" ? 17 : 16, v: name, start: i });
      i += name.length;
      continue;
    }
    `;
/**
 * A chart whose rows lack what it should draw stays empty. This tells flip.mjs. Zeros and values still to come are fine.
 * As an effect it speaks only for what is on the page now: the first drawing comes before the values of the sliders.
 */
const CHECK_CHART = `useEffect(() => {
      if (!rows.length) return;
      const reads = (value) => value === null || BLANK.test(String(value)) || toNumber(value) !== null;
      const lost = series.filter((key) => !rows.some((row) => row[key] !== undefined && reads(row[key]))).map((key) => \`"\${key}"\`);
      const missing = [];
      if (rows.every((row) => row[category] === undefined)) missing.push(\`"\${category}" for x\`);
      if (lost.length || !series.length) missing.push(\`numbers\${lost.length ? \` for \${lost.join(" or ")}\` : ""}\`);
      const said = missing.map((what) => ({ what: \`Chart finds no \${what}. Its first row is \${JSON.stringify(rows[0]).slice(0, 160)}\` }));
      said.forEach((one) => window.__oui.looks.add(one));
      return () => said.forEach((one) => window.__oui.looks.delete(one));
    });
    `;

/** Corrections to OpenUI, as [file, code, correction]. Each has to match, so an upgrade that changes it shows. */
const corrections = [
  ["lang-core/dist/validation-CDnBBPkK.mjs", 'const isDigit = c >= "0" && c <= "9";', `${ANY_NAME}const isDigit = c >= "0" && c <= "9";`],
  ["lib/Chart/index.mjs", 'import { jsx } from "react/jsx-runtime";', 'import { jsx } from "react/jsx-runtime";\nimport { useEffect } from "react";'],
  ["lib/Chart/index.mjs", "if (!rows.length || !category) return null;", `${CHECK_CHART}if (!rows.length || !category) return null;`],
  // A row switched off in a pie's legend showed its value as a share of the rows left, such as 225%.
  ["StackedLegendView.mjs", "children: formatStackedValue(", 'children: isHidden ? "Off" : formatStackedValue('],
  // A tap left its row highlighted and the others faded, as if a mouse still pointed at it.
  ["StackedLegendView.mjs", "onMouseEnter: () => onItemHover?.(item.key)", 'onPointerEnter: (e) => e.pointerType === "mouse" && onItemHover?.(item.key)'],
  ["StackedLegendView.mjs", "onMouseLeave: () => onItemHover", "onPointerLeave: () => onItemHover"],
  // A slider read 5,000NT$ and 60months.
  ["components/Slider/Slider.mjs", "/^[$€£¥₹]/.test(unit)", "/^[A-Z]{0,3}[$€£¥₹]/.test(unit)"],
  ["components/Slider/Slider.mjs", "`${numberText(shown)}${unit}`", '`${numberText(shown)}${/^[a-z]{2}/i.test(unit) ? " " : ""}${unit}`'],
  // The box with the numbers opened below the finger, over the legend and the next card.
  ["ChartTooltip.mjs", 'placement = "right-start"', 'placement = matchMedia("(pointer: coarse)").matches ? "top" : "right-start"'],
];
const corrected = (path, source) =>
  corrections.filter(([file]) => path.endsWith(`/${file}`)).reduce((text, [file, code, correction]) => {
    if (text.split(code).length !== 2) throw new Error(`${file} changed: check whether this correction is still needed: ${correction}`);
    return text.replace(code, () => correction);
  }, source);

/** Which file each name of a package comes from. Its main file opens onto all of them, which would tie every part to the rest. */
const pairs = (names) => names.split(",").map((n) => n.trim()).filter(Boolean).map((n) => n.split(" as ").map((x) => x.trim()));
function filesOf(main) {
  const text = readFileSync(main, "utf8");
  const local = new Map();
  const found = new Map();
  for (const [, names, from] of text.matchAll(/^import \{([^}]+)\} from ["']([^"']+)["']/gm)) for (const [name, as = name] of pairs(names)) local.set(as, [join(dirname(main), from), name]);
  for (const [, names, from] of text.matchAll(/^export \{([^}]+)\}(?: from ["']([^"']+)["'])?/gm)) for (const [name, as = name] of pairs(names)) found.set(as, from ? [join(dirname(main), from), name] : local.get(name));
  return found;
}
const packages = { "@openuidev/react-components": filesOf(join(COMPONENTS, "index.mjs")), "lucide-react": filesOf(join(LUCIDE, "lucide-react.js")) };
const direct = (source) =>
  source.replace(/^import \{([^}]+)\} from "(@openuidev\/react-components|lucide-react)";/gm, (_, names, from) =>
    pairs(names).map(([name, as = name]) => {
      const [file, original] = packages[from].get(name) ?? [];
      if (!file) throw new Error(`${from} has no ${name}`);
      return `import { ${original} as ${as} } from ${JSON.stringify(file)};`;
    }).join("\n"),
  );

const ours = {
  name: "ours",
  setup(b) {
    b.onResolve({ filter: /^zod(\/.*)?$/ }, () => ({ path: join(src, "zod-stub.mjs") }));
    // OpenUI's devtools load themselves from a CDN, so they never go in.
    b.onResolve({ filter: /^@openuidev\/devtools$/ }, () => ({ path: "devtools", namespace: "none" }));
    b.onLoad({ filter: /.*/, namespace: "none" }, ({ path }) => ({ contents: path === "devtools" ? "export const OpenUIDevtools = () => null;" : "" }));
    b.onResolve({ filter: /^virtual:map-worker$/ }, () => ({ path: "map-worker", namespace: "worker" }));
    b.onLoad({ filter: /.*/, namespace: "worker" }, async () => {
      const worker = await build({ entryPoints: [join(modules, "maplibre-gl/dist/maplibre-gl-worker.mjs")], bundle: true, minify: true, format: "esm", target: TARGET, legalComments: "none", write: false });
      return { contents: `export default ${JSON.stringify(worker.outputFiles[0].text)};` };
    });
    b.onLoad({ filter: /\/_shared\/icons\/dynamicIconImports\.mjs$/ }, () => ({ contents: `export * from ${JSON.stringify(join(src, "icons.mjs"))};` }));
    b.onLoad({ filter: /\/InlineMarkdownRenderer\/InlineMarkdownRenderer\.mjs$/ }, () => ({ contents: 'export { InlineMarkdownRenderer } from "./inline-markdown.jsx";', resolveDir: src }));
    b.onLoad({ filter: /\/components\/YouTube\/YouTube\.mjs$/ }, () => ({ contents: 'export { YouTube } from "./video.jsx";', resolveDir: src }));
    b.onLoad({ filter: /\/@openuidev\/lang-core\/dist\/.*\.mjs$/ }, ({ path }) => ({ contents: corrected(path, withoutReporting(readFileSync(path, "utf8"))) }));
    b.onLoad({ filter: /\/(intelligent-ui-library|react-components)\/dist\/.*\.mjs$|\/dev\/src\/.*\.(mjs|jsx|tsx?)$/ }, ({ path }) => ({ contents: corrected(path, direct(readFileSync(path, "utf8"))), loader: path.endsWith(".mjs") ? "js" : path.split(".").at(-1) }));
    b.onResolve({ filter: /^katex\/dist\/katex\.min\.css$/ }, () => ({ path: "styles", namespace: "none" })); // Its fonts weigh 360 KB; they are a sheet of their own, below.
    b.onResolve({ filter: /^part:/ }, ({ path }) => ({ path: path.slice(5), namespace: "part" }));
    b.onLoad({ filter: /.*/, namespace: "part" }, ({ path }) => ({ contents: entries[path], resolveDir: src, loader: "jsx" }));
  },
};

/* ---------- the parts ---------- */

/** One entry per folder of the library, exporting its components as `components`. */
const pick = "Object.values(all).flat().filter((d) => d?.name && d?.component)";
const entries = { core: 'export { start } from "./runtime.jsx";' };
const holds = { core: [] };
for (const { name } of readdirSync(join(LIBRARY, "lib"), { withFileTypes: true }).filter((d) => d.isDirectory() && !/^(functions|prompt-options)$/.test(d.name))) {
  const file = join(LIBRARY, "lib", name, "index.mjs");
  const all = await import(pathToFileURL(file));
  const id = name.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
  entries[id] = `import * as all from ${JSON.stringify(file)}; export const components = ${pick};`;
  holds[id] = Object.values(all).flat().filter((d) => d?.name && d?.component).map((d) => d.name);
}
entries.map = 'import { extras } from "./extras.mjs"; import { MapView } from "./vendor/open-intelligent-ui/map.tsx"; export const components = extras({ MapView }).filter((d) => d.name.startsWith("Map"));';
holds.map = ["Map", "MapMarker"];
entries["search-image"] = 'import { extras } from "./extras.mjs"; import { Photo } from "./vendor/open-intelligent-ui/search-image.tsx"; export const components = extras({ Photo: ({ props }) => <Photo {...props} /> }).filter((d) => d.name === "SearchImage");';
holds["search-image"] = ["SearchImage"];
entries["check-item"] = 'import { extras } from "./extras.mjs"; import { CheckItem } from "./check-item.jsx"; export const components = extras({ ListCheckbox: CheckItem }).filter((d) => d.name === "CheckItem");';
holds["check-item"] = ["CheckItem"];

const library = base.extend({ components: { add: extras() } });
const missing = Object.keys(library.components).filter((name) => !Object.values(holds).flat().includes(name));
if (missing.length) throw new Error(`no part holds ${missing.join(", ")}`);

const result = await build({
  entryPoints: Object.fromEntries(Object.keys(entries).map((id) => [id, `part:${id}`])),
  absWorkingDir: here, outdir: "/parts", bundle: true, splitting: true, format: "esm", minify: true, write: false, metafile: true, target: TARGET, jsx: "automatic",
  define: { "process.env.NODE_ENV": '"production"' }, loader: { ".woff2": "dataurl", ".woff": "empty", ".ttf": "empty" }, legalComments: "none", logLevel: "warning", plugins: [ours],
});

const outputs = Object.fromEntries(Object.entries(result.metafile.outputs).map(([path, info]) => [path.split("/").at(-1), info]));
const text = Object.fromEntries(result.outputFiles.map((f) => [f.path.split("/").at(-1), f.text]));
const scripts = Object.keys(outputs).filter((f) => f.endsWith(".js"));
const imports = (file, kind) => outputs[file].imports.filter((i) => i.kind === kind && !i.external).map((i) => i.path.split("/").at(-1));

/** A shared piece is called after the file that fills most of it, so its name stays the same from one build to the next. */
const packageOf = (path) => /.*node_modules\/((?:@[^/]+\/)?[^/]+)/.exec(path)?.[1];
const names = {};
for (const file of scripts) {
  const { entryPoint, inputs } = outputs[file];
  if (entryPoint?.startsWith("part:")) { names[file] = file.slice(0, -3); continue; }
  const [largest = "helpers"] = Object.entries(inputs).sort((a, b) => b[1].bytesInOutput - a[1].bytesInOutput)[0] ?? [];
  const from = entryPoint ?? largest;
  const stem = `${(packageOf(from) ?? "ours").replace(/^@[^/]+\//, "")}-${from.split(/[/:]/).at(-1).replace(/\.\w+$/, "")}`.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  let name = stem;
  for (let n = 2; Object.values(names).includes(name); n++) name = `${stem}-${n}`;
  names[file] = name;
}

/** Everything a part needs, itself last. */
function chain(file, seen = new Set()) {
  if (!seen.has(file)) {
    seen.add(file);
    for (const next of imports(file, "import-statement")) if (outputs[next]) chain(next, seen);
  }
  return [...seen];
}

rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, "parts"), { recursive: true });
let whole = 0;
for (const file of scripts) {
  // Written as a function body: the page calls each part once, when another one asks for it.
  let { code } = await transform(text[file], { format: "cjs", minify: true, target: TARGET, supported: { "dynamic-import": false }, legalComments: "none" });
  code = code.replace(/require\("\.\/([^"]+)"\)/g, (_, to) => `require(${JSON.stringify(names[to])})`);
  const leaks = code.match(/posthog|phc_[A-Za-z0-9]{8,}|cloudfront\.net|thesys\.dev/gi);
  if (leaks) throw new Error(`Reporting code survived the build in ${names[file]}: ${[...new Set(leaks)].join(", ")}`);
  // Hermes puts its own script before the first "</body>" it finds, so none may appear inside ours.
  code = code.replace(/<\/(script|body)/gi, "<\\/$1").replace(/<!--/g, "<\\!--");
  writeFileSync(join(out, "parts", `${names[file]}.js`), code);
  whole += code.length;
}

/* ---------- which component needs which parts, icons and styles ---------- */

const words = new Map();
const wordsIn = (path) => {
  if (!words.has(path)) words.set(path, [...readFileSync(resolve(here, path), "utf8").matchAll(/"([a-z][a-z0-9-]*)"/g)].map((m) => m[1]).filter((w) => Object.hasOwn(lucideIcons, w)));
  return words.get(path);
};
/** Icons a component draws by name itself, such as play and pause on a Timer. */
const drawn = (files) => [...new Set(files.flatMap((f) => Object.keys(outputs[f].inputs)).filter((p) => /intelligent-ui-library\/dist\/components\//.test(p) && !p.endsWith(".styles.mjs")).flatMap(wordsIn))].sort();
const styles = (id) => (text[`${id}.css`]?.trim() ? [id] : []);
const partsOf = (files) => files.map((f) => names[f]);
const core = chain("core.js");
const manifest = { core: { parts: partsOf(core), icons: drawn(core), styles: styles("core") }, components: {} };

// Formulas load their engine on demand, so only widgets that show some carry it. The map loads its engine the same way, but
// every map needs it.
const later = (files) => [...new Set(files.flatMap((f) => imports(f, "dynamic-import")))].filter((f) => outputs[f]);
const isMath = (file) => chain(file).some((f) => Object.keys(outputs[f].inputs).some((p) => /node_modules\/katex\//.test(p)));
manifest.math = { parts: partsOf([...new Set(later(scripts).filter(isMath).flatMap((f) => chain(f)))].filter((f) => !core.includes(f))), icons: [], styles: ["math"] };
for (const [id, list] of Object.entries(holds)) {
  const own = chain(`${id}.js`);
  const files = [...new Set([...own, ...later(own).filter((f) => !isMath(f)).flatMap((f) => chain(f))])].filter((f) => !core.includes(f));
  for (const name of list) manifest.components[name] = { in: id, parts: partsOf(files), icons: drawn(files), styles: styles(id) };
}
const carried = new Set([manifest.core, manifest.math, ...Object.values(manifest.components)].flatMap((x) => x.parts));
const lost = Object.values(names).filter((name) => !carried.has(name));
if (lost.length) throw new Error(`in no widget: ${lost.join(", ")}`);

const sheet = await build({ entryPoints: [join(modules, "katex/dist/katex.min.css")], outdir: "/parts", bundle: true, minify: true, write: false, loader: { ".woff2": "dataurl", ".woff": "empty", ".ttf": "empty" } });
text["math.css"] = sheet.outputFiles[0].text;
for (const file of Object.keys(text).filter((f) => f.endsWith(".css") && text[f].trim())) writeFileSync(join(out, "parts", file), text[file].replace(/<\/style/gi, "<\\/style"));
writeFileSync(join(out, "parts.json"), JSON.stringify(manifest));

/* ---------- what the command reads ---------- */

const icons = {};
for (const name of Object.keys(lucideIcons)) {
  const file = join(LUCIDE, "icons", /icons\/([^'"]+)['"]/.exec(String(lucideIcons[name]))[1]);
  let source = readFileSync(file, "utf8");
  const alias = /export \{ default \} from '\.\/([^']+)'/.exec(source);
  if (alias) source = readFileSync(join(LUCIDE, "icons", alias[1]), "utf8");
  icons[name] = JSON.parse(JSON.stringify((0, eval)(/__iconNode = (\[[\s\S]*?\]);\n/.exec(source)[1])));
}
writeFileSync(join(out, "icons.json"), JSON.stringify(icons));
writeFileSync(join(out, "schema.json"), JSON.stringify(library.toJSONSchema()));
const manual = generateSystemPrompt({ library: library.toSpec(), promptOptions: { ...promptOptions, additionalRules: [...(promptOptions.additionalRules ?? []), ...extraRules] } });
/** What the library's own descriptions leave out. */
const asides = {
  Chart: "Every x value has to be different. Bars, lines and areas need a height of 150 or more.",
  Checkbox: "For one item of a list, use CheckItem.",
  DatePicker: "Leave about 380 px of widget below it, or the open calendar moves the chat on a phone. A day outside min and max is refused with a message.",
  HtmlView: "Its page has to fit any width from 320 px up, so do not give anything in it a fixed width.",
  Map: "The route is a car route.",
  Timer: "It is a card by itself. A start such as $minutes * 60 works too.",
  YouTube: "It shows the picture of the video, which links to it.",
};
const entriesOfManual = [...manual.matchAll(/^(?:- )?(@?[A-Z]\w*)\(.*$/gm)].map((m) => [m[1], [m[0].replace(/^- /, ""), asides[m[1]]].filter(Boolean).join(" ")]);
writeFileSync(join(out, "reference.json"), JSON.stringify(Object.fromEntries(entriesOfManual), null, 1));
await build({ entryPoints: [join(src, "language.mjs")], outfile: join(out, "language.mjs"), absWorkingDir: here, bundle: true, platform: "node", format: "esm", target: "node22", legalComments: "none", plugins: [ours] });

const lock = JSON.parse(readFileSync(join(here, "package-lock.json"), "utf8")).packages;
const used = [...new Set(Object.keys(result.metafile.inputs).map((p) => /(?:^|\/)(node_modules\/.*node_modules\/|node_modules\/)((?:@[^/]+\/)?[^/]+)\//.exec(p)).filter(Boolean).map((m) => m[1] + m[2]))].sort();
const licences = used.map((path) => {
  const file = existsSync(join(here, path)) && readdirSync(join(here, path)).find((f) => /^(licen[sc]e|copying)/i.test(f));
  return `${path.replace(/^.*node_modules\//, "")}@${lock[path]?.version} (${lock[path]?.license ?? "unknown"})\n\n${file ? readFileSync(join(here, path, file), "utf8").trim() : "No license file in the package."}`;
});
writeFileSync(join(out, "LICENSES.txt"), `Code of these packages is in the files of this folder.\n\n${licences.join(`\n\n${"-".repeat(72)}\n\n`)}\n`);

const kb = (n) => `${Math.round(n / 1024)} KB`;
const size = (list) => list.reduce((n, name) => n + readFileSync(join(out, "parts", `${name}.js`)).length, 0);
console.log(`${scripts.length} parts, ${kb(whole)} | in every widget ${kb(size(manifest.core.parts))} | packages ${used.length}`);
if (process.argv.includes("-v")) for (const file of scripts.filter((f) => text[f].length > 40000))
  console.log(names[file].padEnd(34), kb(text[file].length).padStart(8), Object.entries(outputs[file].inputs).sort((a, b) => b[1].bytesInOutput - a[1].bytesInOutput).slice(0, 7).map(([p, i]) => `${p.replace(/.*node_modules\//, "")} ${Math.round(i.bytesInOutput / 1024)}`).join(", ").slice(0, 330));
if (process.argv.includes("-v")) console.log(Object.entries(holds).slice(1).map(([id, list]) => [id, size(manifest.components[list[0]].parts)]).sort((a, b) => b[1] - a[1]).map(([id, n]) => `${id} ${Math.round(n / 1024)}`).join(" · "), "| math", kb(size(manifest.math.parts)));
