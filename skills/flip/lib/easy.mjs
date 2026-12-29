// Reads a program the way it was meant. Habits from other languages slip in: arguments by name, Math.round, a forgotten @
// or root. What can only mean one thing is put right here, so it does not cost the writer a second try.
import { readFileSync } from "node:fs";
import { createParser, enrichErrors } from "../runtime/language.mjs";

const read = (file) => JSON.parse(readFileSync(new URL(`../runtime/${file}`, import.meta.url), "utf8"));
export const schema = read("schema.json");
/** Name -> "Name(argument: type, …) — what it does". Functions and actions start with @. */
export const reference = read("reference.json");

/** Something only the writer can put right. */
export class Mistake extends Error {}

/* ---------- names and arguments ---------- */

const OTHER_NAMES = { heading: "Title", header: "Title", h1: "Title", h2: "Title", h3: "Title", paragraph: "Text", p: "Text", stack: "Col", vstack: "Col", column: "Col", hstack: "Row", section: "Card", panel: "Card", switch: "Checkbox", tabs: "SegmentedControl", dropdown: "Select", textfield: "Input", textinput: "Input", img: "Image", separator: "Divider", html: "HtmlView", equation: "Math", formula: "Math", average: "@Avg", mean: "@Avg", ceiling: "@Ceil", length: "@Count", len: "@Count", power: "@Pow" };
const OTHER_ARGUMENTS = { value: ["value", "selected", "checked", "text"], checked: ["value"], text: ["label", "children"], content: ["text", "children", "label"], title: ["label", "text"], name: ["label"], header: ["columns"], headers: ["columns"], data: ["rows", "data"], items: ["options", "rows", "children"], type: ["variant", "kind"], tone: ["variant", "color"], style: ["variant", "kind"], colour: ["color"], fill: ["color"], onclick: ["action"], onpress: ["action"], onchange: ["onChange"], direction: ["direction"], spacing: ["gap"], prefix: ["unit"], suffix: ["unit"], xkey: ["x"], keys: ["series"], src: ["url"], href: ["url"], currencycode: ["currency"], digits: ["decimals"], precision: ["decimals"] };
const callName = new Map(Object.keys(reference).map((name) => [name.replace("@", "").toLowerCase(), name]));

function nameOf(word) {
  if (reference[word]) return word;
  const plain = word.replace("@", "");
  return callName.get(plain.toLowerCase()) ?? OTHER_NAMES[plain.toLowerCase()] ?? word;
}

const signatures = new Map();
/** The arguments of a component or function: their names in order, and which one holds state, such as the first of a Slider. */
export function signatureOf(name) {
  if (!signatures.has(name)) {
    const found = [];
    const text = (reference[name] ?? "").replace(/"[^"]*"/g, '""');
    let depth = 0;
    let part = "";
    for (const c of text.slice(text.indexOf("(") + 1)) {
      if (depth === 0 && ",)".includes(c)) {
        if (part.trim()) found.push(part.split(":").map((x) => x.replace("?", "").trim()));
        part = "";
        if (c === ")") break;
        continue;
      }
      if ("([{<".includes(c)) depth++;
      if (")]}>".includes(c)) depth--;
      part += c;
    }
    signatures.set(name, { names: found.map(([n]) => n), state: found.findIndex(([, type]) => type?.startsWith("$")) });
  }
  return signatures.get(name);
}
function placeOf(key, names) {
  const same = names.findIndex((n) => n.toLowerCase() === key.toLowerCase());
  if (same >= 0) return same;
  const other = (OTHER_ARGUMENTS[key.toLowerCase()] ?? []).find((n) => names.includes(n));
  return other ? names.indexOf(other) : -1;
}

/** What an argument takes, such as { type: "number" } or { enum: ["sm", "md"] }, and whether it is needed. */
function kindsOf(name, argument) {
  const of = name[0] === "@" ? schema.functions[name.slice(1)]?.params : schema.$defs[name];
  const flat = (type) => (type?.$ref ? flat(schema.$defs[type.$ref.split("/").at(-1)]) : type?.anyOf ? type.anyOf.flatMap(flat) : type ? [type] : []);
  return { kinds: flat(of?.properties?.[argument]), needed: !!of?.required?.includes(argument) };
}
/** Texts that show by themselves which argument they are for. */
const COLOR = "ink|muted|faint|surface|info|success|warning|danger|purple|pink|chart[1-6]";
const TELLING = { color: new RegExp(`^(${COLOR}|#[\\da-f]{3,8}|(rgb|hsl)a?\\(.*)$`, "i"), icon: new RegExp(`^(?!(${COLOR})$)[a-z][a-z0-9]*(-[a-z0-9]+)*$`), label: /./ };
const OTHER_WORDS = { small: "sm", medium: "md", large: "lg", huge: "3xl", big: "xl", green: "success", red: "danger", error: "danger", destructive: "danger", blue: "info", yellow: "warning", orange: "warning", amber: "warning", gray: "neutral", grey: "neutral", muted: "neutral", filled: "solid", primary: "solid", secondary: "soft", outlined: "outline", bordered: "outline", text: "ghost", money: "currency", column: "bar", columns: "bar", doughnut: "donut", bold: "semibold", base: "md", regular: "normal", light: "normal", left: "start", right: "end", top: "start", bottom: "end", middle: "center", around: "between", evenly: "between", "space-between": "between", "space-around": "between", "space-evenly": "between" };
const PIXELS = { xs: 12, sm: 14, md: 16, lg: 18, xl: 20, "2xl": 24, "3xl": 30, "4xl": 36, "5xl": 48 };
const STEPS = { none: 0, xs: 1, sm: 2, md: 3, lg: 4, xl: 6, "2xl": 8 }; // As a gap or padding.
const nearestSize = (pixels, words) => words.filter((w) => PIXELS[w]).sort((a, b) => Math.abs(PIXELS[a] - pixels) - Math.abs(PIXELS[b] - pixels))[0];

/** The plain values an expression can come to: itself, or both sides of a choice such as $ok ? "check" : "x". */
function outcomes(nodes) {
  const [node] = nodes;
  if (nodes.length === 1) return node.open === "(" ? outcomes(node.items[0]) : node.text || node.number !== undefined || /^(true|false)$/.test(node.word ?? "") ? [node] : [];
  const marks = nodes.flatMap((n, i) => (/^[?:]$/.test(n.sign ?? "") ? [i] : []));
  return marks.flatMap((at, n) => outcomes(nodes.slice(at + 1, marks[n + 1])));
}
/** A plain value as one of the kinds, such as "large" as "lg" and "200px" as 200. Undefined when it cannot be one. */
function fitted(node, kinds, argument) {
  const takes = (type) => kinds.some((k) => !k.enum && [k.type].flat().includes(type));
  const words = kinds.flatMap((k) => k.enum ?? []);
  if (!kinds.length || kinds.some((k) => !k.enum && !k.type)) return node;
  if (node.word) return takes("boolean") ? node : undefined;
  if (node.number !== undefined) {
    if (takes("number") || takes("integer")) return node;
    if (takes("string") || words.includes(node.number)) return { text: node.number };
    const size = nearestSize(Number(node.number), words);
    return size && { text: size };
  }
  if (takes("string") || words.includes(node.text)) return node;
  const other = OTHER_WORDS[node.text.toLowerCase()] ?? node.text.toLowerCase();
  const near = words.includes(other) ? other : PIXELS[other] && nearestSize(PIXELS[other], words);
  if (near) return { text: near };
  const [, amount, unit] = /^(-?\d+(?:\.\d+)?)(px|r?em|%)?$/.exec(node.text) ?? [];
  if (amount && takes("number")) return { number: String(amount * (/em/.test(unit) ? 16 : 1)) };
  if (/^(gap|padding)$/.test(argument) && takes("number") && other in STEPS) return { number: String(STEPS[other]) };
  if (/^(true|false)$/.test(other) && takes("boolean")) return { word: other };
}

/* ---------- reading ---------- */

const CLOSE = { "(": ")", "[": "]", "{": "}" };
const word = (name) => ({ word: name });
const text = (value) => ({ text: value });
const group = (open, items) => ({ open, items });
const sign = (is) => ({ sign: is });

/** The value of a quoted text. `raw` keeps the backslashes of a formula, where \frac is not a form feed. */
const unquote = (quoted) => quoted.slice(1, -1).replace(/\\(u[\da-fA-F]{4}|[\s\S])/g, (all, c) => (c.length > 1 ? String.fromCharCode(parseInt(c.slice(1), 16)) : { n: "\n", t: "\t", r: "" }[c] ?? (/[\w ]/.test(c) ? all : c)));
const raw = (quoted) => quoted.slice(1, -1).replace(/\\([\\"'])/g, "$1");

/** A name in any language, a key of an object as far as its colon, and the signs of the language with the ones people write for them. */
const NAME = /[@$]?[\p{L}\p{M}\p{N}_]*/uy;
const KEY = /[^\s,:{}()[\]"'`.][^,:{}[\]"'`\n]*?(?=[^\S\n]*:)/y;
const SIGN = /===|!==|==|!=|>=|<=|=>|&&|\|\||\?\?|\?\.|\.\.\.|\*\*|[!-~×÷−≥≤≠]/y;
const BLANK = /(?:[^\S\n]|\p{Cf})+|\/\/[^\n]*|#[^\n]*|\/\*[\s\S]*?\*\//uy;

/** The statements of a program. When brackets do not match, the reading that changes the fewest of them is the right one. */
function statements(source, notes) {
  let best = { ...split(source, []), extra: [] };
  for (let better = true; better; ) {
    better = false;
    for (const at of best.early) {
      const next = { ...split(source, [...best.extra, at]), extra: [...best.extra, at] };
      if (next.changes.length < best.changes.length) [best, better] = [next, true];
    }
  }
  const { changes, found } = best;
  if (changes.length > 1) notes.push(`line ${changes[0]}: ${changes.length} brackets were missing or too many. The likeliest reading was used`);
  return found;
}

/**
 * Reads the statements as { name, nodes, line }. A node is a word, text, number or sign, or a bracket with its items. A
 * bracket at a place in `extra` is left out. `changes` has the line of each bracket that was added or left out, and `early`
 * the places of those that closed an outer bracket before the inner one.
 */
function split(source, extra) {
  const changes = [];
  const early = [];
  let at = 0;
  const lineAt = (i) => source.slice(0, i).split("\n").length;
  const take = (rule) => {
    rule.lastIndex = at;
    const found = rule.exec(source)?.[0];
    if (found !== undefined) at = rule.lastIndex;
    return found;
  };
  /** `a ${b} c` becomes ("a " + (b) + " c"). */
  function template() {
    const start = at++;
    const nodes = [];
    let words = "";
    const add = (node) => nodes.push(...(nodes.length ? [sign("+")] : []), node);
    while (source[at] !== "`") {
      if (at >= source.length) throw new Mistake(`line ${lineAt(start)}: a \` is never closed`);
      if (source.startsWith("${", at)) {
        if (words || !nodes.length) add(text(words));
        words = "";
        const from = (at += 2);
        add(group("(", inside("}", from - 1, "")));
      } else if (source[at] === "\\") {
        const next = source[at + 1];
        words += { n: "\n", t: "\t" }[next] ?? next;
        at += 2;
      } else words += source[at++];
    }
    at++;
    if (words || !nodes.length) add(text(words));
    return group("(", [nodes]);
  }
  /**
   * The items up to the closing bracket, or to the end of the program. `outer` holds the brackets around it that still have
   * to close. A bracket that was forgotten closes where the next one closes, or before the next statement.
   */
  function inside(close, start, outer) {
    const items = [[]];
    const keyed = close === "}" && source[start - 1] !== "$"; // An object, and not the ${…} of a template.
    const put = (node) => items.at(-1).push(node);
    const forgotten = () => (changes.push(lineAt(start)), items);
    while (at < source.length) {
      const c = source[at];
      const from = at;
      let key;
      if (c === close && !extra.includes(at)) return at++, items;
      if (close && c === ",") items.push([]), at++;
      else if (c === "#" && /[(,[:?=]\s*$/.test(source.slice(0, at)) && /^#[\da-fA-F]{3,8}\b/.test(source.slice(at))) put(text(take(/#\w+/y)));
      else if (take(BLANK)) continue;
      else if (c === "\n" || (c === ";" && !close)) {
        const last = items.at(-1).at(-1);
        const complete = last && !last.sign;
        if (close && complete && /^\n+(?:[$\p{L}\p{N}_]+ *=[^=]|[A-Z]\w*\()/u.test(source.slice(at))) return forgotten();
        at++;
        if (!close) put({ end: true });
        else if (complete && /^\s*[\p{L}\p{N}_$@"'`[{]/u.test(source.slice(at))) items.push([]); // A comma was forgotten.
      } else if (keyed && !items.at(-1).length && (key = take(KEY))) put(/^\$?[A-Za-z_]\w*$/.test(key) ? { word: key, line: lineAt(from) } : text(key.replace("$", "")));
      else if (c === "`") put(template());
      else if (c === '"' || c === "'") {
        const found = take(/"(?:[^"\\]|\\[\s\S])*"|'(?:[^'\\]|\\[\s\S])*'/y);
        if (!found) throw new Mistake(`line ${lineAt(at)}: a ${c} is never closed`);
        put({ text: unquote(found), raw: raw(found) });
      } else if (/^\.?\d/.test(source.slice(at, at + 2)) && !(c === "." && /[\w)\]]/.test(source[at - 1] ?? "")))
        put({ number: take(/[\d_]*(?:\.\d+)?(?:[eE][+-]?\d+)?/y).replaceAll("_", "").replace(/^\./, "0.") });
      else if (/^[@$\p{L}_]/u.test(source.slice(at, at + 2))) put({ word: take(NAME), line: lineAt(from) });
      else if (CLOSE[c]) at++, put({ open: c, items: inside(CLOSE[c], from, outer + (close ?? "")), line: lineAt(from) });
      else if (")]}".includes(c)) {
        if (outer.includes(c) && !extra.includes(at)) return early.push(at), forgotten();
        changes.push(lineAt(at++));
      } else {
        const found = take(SIGN);
        // The language would skip it without a word, and come to something else.
        if (!found) throw new Mistake(`line ${lineAt(at)}: ${take(/[^\p{ASCII}\p{L}\s]+|./uy)} means nothing here. Write plain signs, and put text in straight double quotes`);
        put({ sign: found, line: lineAt(from) });
      }
    }
    return close ? forgotten() : items;
  }

  const found = [];
  let nodes = [];
  const finish = () => {
    while (nodes.at(-1)?.sign === ",") nodes.pop();
    while (["const", "let", "var", "export", "return"].includes(nodes[0]?.word) && nodes.length > 1) nodes.shift();
    if (nodes.length) {
      const named = nodes[0].word && nodes[1]?.sign === "=" && !(nodes[0].word[0] === "@");
      found.push({ name: named ? nodes[0].word : undefined, nodes: named ? nodes.slice(2) : nodes, line: nodes[0].line ?? 1 });
    }
    nodes = [];
  };
  const all = inside(undefined, 0, "")[0];
  // An operator at the end of a line, or at the start of the next one, carries the statement on.
  const carries = (node) => node?.sign && !["!", ","].includes(node.sign);
  all.forEach((node, i) => {
    if (!node.end) return nodes.push(node);
    if (nodes.length && (carries(nodes.at(-1)) || carries(all.slice(i).find((n) => !n.end)))) return;
    finish();
  });
  finish();
  return { found, changes, early };
}

/* ---------- names that are nearly right ---------- */

const distance = (a, b) => {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) row = row.reduce((next, up, j) => [...next, j ? Math.min(up + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)) : i], []);
  return row.at(-1);
};
const similar = (name, all) => all.map((n) => [n, distance(name.toLowerCase(), n.toLowerCase())]).filter(([n, d]) => d <= Math.max(1, Math.floor(n.length / 3))).sort((a, b) => a[1] - b[1])[0]?.[0];
function hint(name, all) {
  const near = similar(name, all);
  return near ? `. Did you mean ${near}?` : "";
}

/* ---------- putting right ---------- */

const SAME = { "===": "==", "!==": "!=", "??": "||", "?.": ".", "×": "*", "÷": "/", "−": "-", "≥": ">=", "≤": "<=", "≠": "!=" };
const NUMBERS = { round: "@Round", floor: "@Floor", ceil: "@Ceil", abs: "@Abs", sqrt: "@Sqrt", pow: "@Pow", min: "@Min", max: "@Max" };
const call = (name, ...items) => [word(name), group("(", items)];
function become(node, value) {
  if (node === value) return;
  for (const key of Object.keys(node)) delete node[key];
  Object.assign(node, value);
}
const isPower = (node) => /^(\*\*|\^)$/.test(node?.sign ?? "");
const isNothing = (item) => !item?.length || (item.length === 1 && item[0].word === "null");
const isCall = (nodes) => nodes[0]?.word && nodes[1]?.open === "(";
const isComponent = (nodes) => isCall(nodes) && /^[A-Z]/.test(nodes[0].word) && !!reference[nodes[0].word];

function putRight(list, notes) {
  const isPart = (nodes) => isCall(nodes) && /^[A-Z]/.test(nameOf(nodes[0].word));
  const parts = new Set(list.filter((s) => s.name && isPart(s.nodes)).map((s) => s.name));
  const isChild = (item) => item[0]?.word === "@Each" || item.some((n, i) => isPart(item.slice(i)) || (parts.has(n.word) && item[i - 1]?.sign !== "."));
  /** `x => body`, as [x, body]. */
  const arrow = (item, line, method) => {
    const at = item?.findIndex((n) => n.sign === "=>");
    const names = at === 1 ? (item[0].open ? item[0].items.map((i) => i[0]?.word) : [item[0].word]) : [];
    if (names.length !== 1 || !names[0] || item[2]?.open === "{") throw new Mistake(`line ${line}: .${method}(…) has no counterpart here in this form. Write @Each(list, "x", …) or @Filter(list, "field", ">", value)`);
    return [names[0], item.slice(2)];
  };
  const METHODS = {
    toFixed: (of, [digits = [{ number: "0" }]]) => call("@Format", of, [text("number")], digits),
    toLocaleString: (of) => call("@Format", of, [text("number")]),
    toString: (of) => [group("(", [[...of, sign("+"), text("")]])],
    map: (of, [item], line) => { const [name, body] = arrow(item, line, "map"); return call("@Each", of, [text(name)], body); },
    filter: (of, [item], line) => {
      const [name, body] = arrow(item, line, "filter");
      const [x, dot, field, is, ...value] = body;
      if (x?.word !== name || dot?.sign !== "." || !field?.word || !/^([=!]==?|[<>]=?)$/.test(is?.sign ?? "")) arrow([], line, "filter");
      return call("@Filter", of, [text(field.word)], [text(SAME[is.sign] ?? is.sign)], value);
    },
    join: (of, items) => call("@Join", of, ...items), includes: (of, items) => call("@Includes", of, ...items), slice: (of, items) => call("@Slice", of, ...items),
    concat: (of, items) => call("@Concat", of, ...items), indexOf: (of, items) => call("@IndexOf", of, ...items), split: (of, items) => call("@Split", of, ...items),
    toUpperCase: (of) => call("@Upper", of), toLowerCase: (of) => call("@Lower", of), trim: (of) => call("@Trim", of), reverse: (of) => call("@Reverse", of),
  };
  /** Takes what a method is called on, such as `rows[0].price`, off the end of the list. */
  const receiver = (out) => {
    let at = out.length;
    for (;;) {
      const node = out[at - 1];
      if (!node || node.sign) break;
      at--;
      if (node.open && (out[at - 1]?.word || out[at - 1]?.open) && node.open !== "{") continue;
      if (out[at - 1]?.sign !== ".") break;
      at--;
    }
    return out.splice(at);
  };

  /** Where the exponent that starts at `at` ends: after its sign, its brackets and fields, and any power of its own. */
  const exponentEnd = (nodes, at) => {
    while (/^[-−]$/.test(nodes[at]?.sign ?? "")) at++;
    for (at++; (nodes[at]?.open && nodes[at].open !== "{") || /^\??\.$/.test(nodes[at]?.sign ?? ""); ) at += nodes[at].open ? 1 : 2;
    return isPower(nodes[at]) ? exponentEnd(nodes, at + 1) : at;
  };

  function arrange(name, given, line) {
    const names = signatureOf(name).names;
    const keyOf = (item) => (/^[$A-Za-z]\w*$/.test(item[0]?.word ?? "") && [":", "="].includes(item[1]?.sign) ? item[0].word.replace("$", "") : undefined);
    let items = given.filter((item, i) => item.length || i < given.length - 1);
    const component = name[0] !== "@";
    // Slider({value: $x, min: 0}): one object where several arguments belong.
    const only = items.length === 1 && items[0].length === 1 && items[0][0].open === "{" ? items[0][0].items.filter((i) => i.length) : [];
    if (component && names.length > 1 && only.length && only.every((i) => keyOf(i) && placeOf(keyOf(i), names) >= 0)) items = only;
    // Col(Title("A"), Text("b")): children without their list. The result of one @Each is a list already.
    const last = items.findIndex((item) => !item[0] || item[0].open || !isChild(item));
    const children = component && names[0] === "children" ? items.slice(0, last < 0 ? items.length : last) : [];
    if (children.length > 1 || (children.length === 1 && children[0][0].word !== "@Each")) items = [[group("[", children)], ...items.slice(children.length)];
    // @Max(0, $x): one list is what it takes.
    if (names.length === 1 && items.length > 1 && /^@(Max|Min|Sum|Avg|Count)$/.test(name)) items = [[group("[", items)]];
    const slots = [];
    const byKey = new Set();
    let next = 0;
    for (const item of items) {
      const key = names.length ? keyOf(item) : undefined;
      const at = key === undefined ? -1 : placeOf(key, names);
      if (key !== undefined && at < 0) { notes.push(`line ${line}: ${name} has no "${key}", so it was left out`); continue; }
      if (key !== undefined) { slots[at] = item.slice(2); byKey.add(at); continue; }
      while (slots[next]) next++;
      slots[next++] = item;
    }
    if (names.length && slots.length > names.length && name !== "@Reset") {
      notes.push(`line ${line}: ${name} takes no more than ${names.length} argument${names.length > 1 ? "s" : ""}, so the rest was left out`);
      slots.length = names.length;
    }
    const full = Array.from(slots, (item) => (item?.length ? item : [word("null")]));
    // From the last to the first, so that a value can move into a place that has just become free.
    for (let i = Math.min(full.length, names.length) - 1; i >= 0; i--) {
      const values = outcomes(full[i]);
      const { kinds, needed } = kindsOf(name, names[i]);
      const fit = values.map((v) => fitted(v, kinds, names[i]));
      if (fit.every(Boolean)) { values.forEach((v, n) => become(v, fit[n])); continue; }
      // The icon in Button("Go", action, "ghost", "plus") does not fit where it stands, but shows where it belongs.
      const belongs = (v, other) => (v.text === undefined ? fitted(v, kindsOf(name, other).kinds, other) === v : (TELLING[other]?.test(v.text) ?? kindsOf(name, other).kinds.some((k) => k.enum?.includes(v.text))));
      const to = needed || byKey.has(i) ? -1 : names.findIndex((other, n) => n > i && isNothing(full[n]) && values.every((v) => belongs(v, other)));
      if (to > 0) [full[i], full[to]] = [[word("null")], full[i]];
      else if (full[i].length === 1 && !needed) {
        // A size or a variant that does not exist is not worth a remark: the usual one does.
        if (!kinds.some((k) => k.enum)) notes.push(`line ${line}: ${name} has no ${names[i]} ${print(full[i])}, so the usual one was used`);
        full[i] = [word("null")];
      }
    }
    for (let i = 0; i < full.length; i++) full[i] ??= [word("null")];
    while (full.length > 1 && isNothing(full.at(-1))) full.pop();
    // A list inside a drawing, such as an @Each between two shapes, has to be opened up.
    if (/^(Svg|G)$/.test(name) && full[0]?.length === 1 && full[0][0].open === "[" && full[0][0].items.some((i) => i.length && !isComponent(i))) full[0] = call("@Flatten", full[0]);
    return full;
  }

  const hasLength = list.some((s) => /[{,]\s*"?length"?\s*:/.test(print(s.nodes))); // As a field of its own, it is not a count.
  function fix(nodes, line) {
    const out = [];
    for (let i = 0; i < nodes.length; i++) {
      const [node, next, after, last] = nodes.slice(i, i + 4);
      const here = node.line ?? line;
      if (node.word === "Math" && next?.sign === ".") {
        const name = NUMBERS[after?.word];
        if (after?.word === "PI") { out.push({ number: "3.141592653589793" }); i += 2; continue; }
        if (!name || last?.open !== "(") throw new Mistake(`line ${here}: there is no Math.${after?.word}. "help" lists the functions`);
        const items = last.items.map((item) => fix(item, here));
        out.push(...call(name, ...(/Min|Max/.test(name) ? [items[0][0]?.sign === "..." ? items[0].slice(1) : [group("[", items)]] : items)));
        i += 3;
      } else if (/^\??\.$/.test(node.sign ?? "") && next?.word && after?.open === "(" && Object.hasOwn(METHODS, next.word)) {
        out.push(...METHODS[next.word](receiver(out), after.items.filter((item) => item.length).map((item) => fix(item, here)), here));
        i += 2;
      } else if (node.sign === "." && next?.word === "length" && after?.open !== "(" && !hasLength) {
        out.push(...call("@Count", receiver(out)));
        i++;
      } else if (isPower(node)) {
        const end = exponentEnd(nodes, i + 1);
        out.push(...call("@Pow", receiver(out), fix(nodes.slice(i + 1, end), here)));
        i = end - 1;
      } else if (/^\??\.$/.test(node.sign ?? "") && next?.word && after?.open === "(") {
        throw new Mistake(`line ${here}: there is no .${next.word}(…). "help" lists the functions`);
      } else if (/^(String|Number|parseInt|parseFloat)$/.test(node.word ?? "") && next?.open === "(") {
        out.push(group("(", [[group("(", [fix(next.items[0], here)]), ...(node.word === "String" ? [sign("+"), text("")] : [sign("*"), { number: "1" }])]]));
        i++;
      } else if (node.word && next?.open === "(" && nodes[i - 1]?.sign !== ".") {
        const name = nameOf(node.word);
        const items = arrange(name, next.items.map((item) => fix(item, here)), here);
        if (name === "Math" && items[0]?.[0]?.raw) items[0] = [text(items[0][0].raw)];
        // Checkbox(@Includes($done, i), i) reads well, but a tap would not reach the list. CheckItem($done, i, i) is made for it.
        const [list, item] = name === "Checkbox" && items[0]?.length === 2 && items[0][0].word === "@Includes" ? items[0][1].items : [];
        if (item && list.length === 1 && list[0].word?.[0] === "$") out.push(word("CheckItem"), group("(", [list, item, ...items.slice(1, 3)]));
        else out.push({ word: name, line: here }, { ...next, items });
        i++;
      } else if (node.open) {
        const items = node.items.filter((item, n) => item.length || n < node.items.length - 1).map((item) => fix(item, here));
        out.push({ ...node, items: node.open === "{" ? items.map((item) => (item.length === 1 && item[0].word ? [item[0], sign(":"), item[0]] : item)) : items });
      } else out.push(SAME[node.sign] ? { ...node, sign: SAME[node.sign] } : node);
    }
    return out;
  }
  return list.map((s) => ({ ...s, nodes: fix(s.nodes, s.line) }));
}

/** Calls visit(node, nodes, i) for every name that stands for something: not for a field after a dot, nor the key of an object. */
function eachName(nodes, visit, inObject = false) {
  nodes.forEach((node, i) => {
    const key = inObject && i === 0 && nodes[1]?.sign === ":";
    if (node.word && nodes[i - 1]?.sign !== "." && !key) visit(node, nodes, i);
    node.items?.forEach((item) => eachName(item, visit, node.open === "{"));
  });
}
const wordsOf = (nodes) => {
  const found = new Set();
  eachName(nodes, (node) => found.add(node.word));
  return found;
};
const rename = (nodes, from, to) => eachName(nodes, (node) => node.word === from && (node.word = to));

/** Calls visit(name, items) for every call, inner ones first. */
function calls(nodes, visit) {
  nodes.forEach((node, i) => {
    node.items?.forEach((item) => calls(item, visit));
    if (node.open === "(" && nodes[i - 1]?.word) visit(nodes[i - 1].word, node.items);
  });
}

/** Puts the template of an @Each into the call, where its loop name is known, and gives every loop a name of its own. */
function arrangeLoops(list, byName) {
  const each = (visit) => list.forEach((s) => calls(s.nodes, (name, items) => name === "@Each" && items.length === 3 && visit(items, items[1][0]?.text ?? items[1][0]?.word, s)));
  each((items, loop, s) => {
    const made = items[2].length === 1 && byName.get(items[2][0].word);
    if (!made || made === s || byName.has(loop) || !wordsOf(made.nodes).has(loop)) return;
    items[2] = structuredClone(made.nodes);
    made.inlined = true;
  });
  const uses = new Map();
  each((items, loop) => uses.set(loop, (uses.get(loop) ?? 0) + 1));
  let count = 0;
  each((items, loop) => {
    // With one name twice, the inner loop would see the item of the outer one.
    const own = uses.get(loop) > 1 || byName.has(loop) ? `${loop}_${++count}` : loop;
    if (own !== loop) rename(items[2], loop, own);
    items[1] = [text(own)];
  });
}

const isPlain = (nodes) => [...wordsOf(nodes)].every((w) => /^(true|false|null)$/.test(w));
const CHOICES = /^(Select|SegmentedControl|RadioGroup|Input)$/;

/** The values that inputs and actions can give $name, or undefined when some are only known while the widget runs. */
function valuesOf(name, held, byName) {
  const plain = (item) => (item?.length === 1 ? (item[0].text ?? item[0].number) : undefined);
  const values = held.filter((h) => h.node.word === name && h.name !== "@Reset").flatMap(({ name: by, items }) => {
    if (by === "@Set") return [plain(items[1])];
    const options = CHOICES.test(by) ? items[signatureOf(by).names.indexOf("options")] : undefined;
    const all = options?.length === 1 ? (options[0].open ? options[0] : byName.get(options[0].word)?.nodes[0]) : undefined;
    if (all?.open !== "[") return [undefined];
    return all.items.map((item) => (item[0]?.open === "{" ? plain(item[0].items.find(([key]) => (key?.text ?? key?.word) === "value")?.slice(2)) : plain(item)));
  });
  return values.includes(undefined) ? undefined : values;
}

/** Makes sure that what an input changes is what the rest of the program reads. Returns what only the writer can put right. */
function connectInputs(list, byName, notes) {
  const wrong = [];
  const held = [];
  for (const s of list)
    calls(s.nodes, (name, items) => {
      if (name === "@Reset") held.push(...items.filter((i) => i[0]?.word).map(([node]) => ({ node, name, items, line: s.line })));
      const slot = name === "@Reset" ? undefined : items[name === "@Set" ? 0 : signatureOf(name).state];
      if (slot?.length === 1 && slot[0].word) held.push({ node: slot[0], name, items, line: s.line });
      else if (slot?.[0]?.word?.[0] === "$" && (slot[1]?.open === "[" || slot[1]?.sign === ".")) wrong.push(`line ${s.line}: ${name} needs a $name of its own. It cannot hold ${print(slot)}`);
    });
  /** Whether a statement comes to something else when an input changes. */
  const follows = (s, seen = []) => [...wordsOf(s.nodes)].some((w) => w[0] === "$" || (byName.has(w) && !seen.includes(w) && follows(byName.get(w), [...seen, w])));
  const taken = new Set(list.flatMap((s) => [s.name, ...wordsOf(s.nodes)]));
  const nameAgain = (made, name) => {
    while (taken.has(name)) name += "_";
    taken.add(name);
    for (const s of list) rename(s.nodes, made.name, name);
    byName.set(name, made).delete(made.name);
    made.name = name;
  };
  for (const { node, name, items, line } of held) {
    const made = byName.get(node.word);
    if (node.word[0] !== "$" && made && !follows(made)) nameAgain(made, `$${made.name}`); // bill = 84 with Slider(bill, …): only a $name can change.
    else if (node.word[0] === "$" && !made && name === "Slider" && items[1] && isPlain(items[1])) {
      const start = { name: node.word, nodes: items[1], line };
      list.push(start);
      byName.set(start.name, start);
      notes.push(`line ${line}: ${node.word} had no starting value, so it starts at ${print(items[1])}`);
    }
  }
  // $total = $price * $n, and nothing sets $total: it is not a start but a formula, and has to follow.
  const set = new Set(held.map((h) => h.node.word));
  for (const s of list) if (s.name[0] === "$" && !set.has(s.name) && follows(s) && !["@Shuffle", "@Random"].some((f) => wordsOf(s.nodes).has(f))) nameAgain(s, s.name.slice(1));
  // A choice comes to the text of an option, so with ["km", "mi"] neither $unit == "KM" nor $unit == 2 would ever be true.
  for (const { node, name, line } of new Map(held.filter((h) => CHOICES.test(h.name) && h.name !== "Input").map((h) => [h.node.word, h])).values()) {
    const values = valuesOf(node.word, held, byName);
    if (!values) continue;
    const start = byName.get(node.word)?.nodes;
    const never = new Set();
    const check = (other) => {
      const value = other?.text ?? other?.number;
      if (!value || values.includes(value)) return;
      const same = values.find((v) => v.toLowerCase() === value.toLowerCase());
      if (same) become(other, text(same));
      else if (other !== start?.[0] && value !== (start?.[0].text ?? start?.[0].number)) never.add(print([other]));
    };
    if (start?.length === 1) check(start[0]);
    for (const s of list)
      eachName(s.nodes, (n, nodes, i) => {
        if (n.word === node.word) for (const to of [1, -1]) if (/^[!=]=$/.test(nodes[i + to]?.sign ?? "") && !/^[-+*/]$/.test(nodes[i + 3 * to]?.sign ?? "")) check(nodes[i + 2 * to]);
      });
    if (never.size) wrong.push(`line ${line}: ${node.word} is never ${[...never].join(" or ")}, because ${name} sets it to the text of an option, such as ${JSON.stringify(values[0])}`);
  }
  // Slider($rate, 0, 0.12): in the usual steps of 1 it could not move.
  for (const { node, name, items } of held) {
    if (name !== "Slider" || items.length < 3 || !isNothing(items[3])) continue;
    const [start, min, max] = [byName.get(node.word)?.nodes, items[1], items[2]].map((n) => (n?.length === 1 ? n[0].number : undefined));
    const decimals = Math.max(...[start, min, max].map((n) => n?.split(".")[1]?.length ?? 0), max - min <= 1 ? 2 : 0);
    if (decimals) items[3] = [{ number: String(10 ** -decimals) }];
  }
  // It gives "10" for 10, and "10" + 5 is "105". One that starts as a number is read as a number whenever it is one.
  const slots = new Set(held.map((h) => h.node));
  const numeric = new Set(held.filter((h) => CHOICES.test(h.name) && byName.get(h.node.word)?.nodes[0]?.number).map((h) => h.node.word));
  const known = new Set([...byName.keys(), ...held.map((h) => h.node.word), "$value"]);
  for (const s of list)
    eachName(s.nodes, (node, nodes, i) => {
      const asNumber = () => [node, sign("*"), { number: "1" }];
      if (numeric.has(node.word) && !slots.has(node)) nodes[i] = group("(", [[...asNumber(), sign("=="), node, sign("?"), ...asNumber(), sign(":"), node]]);
      if (node.word[0] === "$" && !known.has(node.word)) wrong.push(`line ${s.line}: ${node.word} is used but never defined${hint(node.word, [...byName.keys()])}`);
    });
  // $day = @Today(): the page works such a starting value out by itself, which only works when nothing else is needed for it.
  const fill = (nodes, seen) => eachName(nodes, (node, within, i) => {
    const made = byName.get(node.word);
    if (!made || seen.includes(made)) return;
    const copy = structuredClone(made.nodes);
    fill(copy, [...seen, made]);
    within[i] = group("(", [copy]);
  });
  for (const s of list) if (s.name[0] === "$" && [...wordsOf(s.nodes)].some((w) => Object.hasOwn(schema.functions, w.slice(1)))) fill(s.nodes, [s]);
  return wrong;
}

function print(nodes) {
  return nodes.reduce((line, node, i) => {
    const before = nodes[i - 1];
    if (node.open) {
      const items = node.items.map(print).join(", ");
      return `${line}${node.open}${items}${CLOSE[node.open]}`;
    }
    if (node.sign) {
      const alone = node.sign === "." || node.sign === "!" || (node.sign === "-" && (!before || before.sign));
      return `${line}${alone ? node.sign : node.sign === ":" && !line.includes("?") ? ": " : ` ${node.sign} `}`;
    }
    return `${line}${node.word ?? node.number ?? JSON.stringify(node.text)}`;
  }, "");
}

/** A program as it was written, made into one the page can run: { program, notes, wrong, lines }. `wrong` is for the writer to correct. */
export function understand(source) {
  const notes = [];
  const fence = /^\s*```[\w-]*\n([\s\S]*?)\n?```\s*$/.exec(source);
  let list = putRight(statements(fence ? fence[1] : source, notes), notes);
  if (!list.length) throw new Mistake("the program is empty");
  const byName = new Map(list.filter((s) => s.name).map((s) => [s.name, s]));

  arrangeLoops(list, byName);
  const usedBy = (name) => list.some((s) => s.name !== name && !s.inlined && wordsOf(s.nodes).has(name));
  list = list.filter((s) => !s.inlined || usedBy(s.name));
  let count = 0;
  for (const s of list) {
    if (s.name) continue;
    while (byName.has(`part${++count}`));
    Object.assign(s, { name: `part${count}`, bare: true });
  }
  const wrong = connectInputs(list, byName, notes);
  /** Whether a statement comes to something on the page: a component, or a choice between statements that do. */
  const shows = (s, seen = []) => {
    const called = [];
    calls(s.nodes, (name) => called.push(name));
    if (called.some((name) => /^[A-Z]/.test(name))) return true;
    return !called.length && [...wordsOf(s.nodes)].some((w) => byName.has(w) && !seen.includes(w) && shows(byName.get(w), [...seen, w]));
  };
  const root = list.find((s) => s.name === "root");
  if (!root) {
    // Without a root, everything that shows something appears in the order it was written.
    const shown = list.filter((s) => s.bare || (s.name[0] !== "$" && shows(s) && !usedBy(s.name)));
    if (!shown.length) throw new Mistake('nothing is shown: write what should appear, such as Title("Hello")');
    const only = shown.length === 1 && shown[0].nodes[0].word === "Col" ? shown[0] : undefined;
    if (only) only.name = "root";
    else list.unshift({ name: "root", line: 1, nodes: [...call("Col", [group("[", shown.map((s) => [word(s.name)]))])] });
  } else if (root.nodes[0]?.open === "[" && root.nodes.length === 1) root.nodes = call("Col", root.nodes);
  if (root) for (const s of list) if (s !== root && (s.bare || (shows(s) && !usedBy(s.name)))) notes.push(`line ${s.line}: ${s.bare ? "this" : s.name} is not in root, so it does not show`);
  return { program: list.map((s) => `${s.name} = ${print(s.nodes)}`).join("\n"), notes, wrong, lines: new Map(list.map((s) => [s.name, s.line])) };
}

/* ---------- checking ---------- */

const parser = createParser(schema);

/** What would keep the program from running as it was meant, each in one line. */
export function mistakes({ program, wrong, lines }) {
  const { root, rootExpression, meta } = parser.parse(program);
  const lineOf = (statement) => `line ${lines.get(statement) ?? "?"}: `;
  const written = program.split("\n");
  const undefinedNames = meta.unresolved.map((name) => {
    const used = new RegExp(`(?<![\\p{L}\\p{N}_.$@])${name.replace("$", "\\$")}(?![\\p{L}\\p{N}_])`, "u");
    const at = written.find((l) => used.test(l.replace(/"(?:[^"\\]|\\.)*"/g, '""')))?.split(" = ")[0];
    return { at, message: `${lineOf(at)}${name} is used but never defined${hint(name, [...lines.keys()])}` };
  });
  const components = Object.keys(schema.properties);
  const explained = new Set();
  const found = enrichErrors(meta.errors, schema, components).flatMap((e) => {
    if (e.severity === "warning" || e.code === "excess-args") return [];
    if (e.code === "unknown-component") return `${lineOf(e.statementId)}there is no ${e.component}${hint(e.component, components) || '. "help" lists the components'}`;
    if (e.code === "unknown-function") return `${lineOf(e.statementId)}there is no @${e.component}${hint(`@${e.component}`, Object.keys(reference)) || '. "help" lists the functions'}`;
    const [, argument, problem, missing] = /field "\/([^"]+)" (.*)|required field "\/([^"]+)"/.exec(e.message) ?? [];
    if (missing && undefinedNames.some((n) => n.at === e.statementId)) return []; // Missing because its name is not defined.
    const signature = explained.has(e.component) ? "" : ` ${(reference[e.component] ?? "").split(" — ")[0]}`;
    explained.add(e.component);
    return `${lineOf(e.statementId)}${argument || missing ? `${e.component}, ${argument ?? missing}: ${problem ?? "missing"}` : e.message.split(" — ")[0]}.${signature}`;
  });
  const all = [...wrong, ...undefinedNames.map((n) => n.message), ...found];
  if (meta.incomplete) all.push("the program is cut off");
  if (!root && !rootExpression && !all.length) all.push("root does not show anything");
  return [...new Set(all)];
}
