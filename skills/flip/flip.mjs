#!/usr/bin/env node
// Turns a short program into a widget for the Hermes chat. Needs Node 22 and nothing else; with Chrome it also tries it out.
//   node flip.mjs <name> < program                    writes widgets/<name>.html and prints the line that shows it
//   node flip.mjs <name> --replace '<old>' '<new>'    changes part of that program and builds it again
//   node flip.mjs help [<name> ...]                   lists the components and functions, or explains some of them
// --shots [folder] also saves pictures and says where. A name with a slash is a path of its own.
import { existsSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { look } from "./lib/chrome.mjs";
import { Mistake, mistakes, reference, understand } from "./lib/easy.mjs";
import { needs, toHtml } from "./lib/page.mjs";

/** The same remark about several lines counts once. */
function together(notes) {
  const lines = new Map();
  for (const note of notes) {
    const [, line, remark = note] = /^line (\d+): (.*)$/.exec(note) ?? [];
    lines.set(remark, [...(lines.get(remark) ?? []), ...(line ? [line] : [])]);
  }
  return [...lines].map(([remark, at]) => (at.length ? `line${at.length > 1 ? "s" : ""} ${[...new Set(at)].join(", ")}: ${remark}` : remark));
}

/**
 * Builds a program, and returns { html, notes, height }. Throws a Mistake when it would not run as it was meant. `height` is
 * its height in the phone app, known when it was tried out.
 */
export async function make(source, { name = "widget", shots, tryOut = true } = {}) {
  const read = understand(source);
  const wrong = mistakes(read);
  if (wrong.length) throw new Mistake(wrong.join("\n"));
  const online = needs(read.program).components.includes("Map");
  let seen;
  let untried = "that needs Google Chrome and Node 22";
  if (tryOut) {
    try {
      seen = await look(toHtml(read.program, { title: name }), { online, shots, name });
    } catch (e) {
      untried = e.message; // Chrome is only there to check. Without it the widget is made all the same.
    }
  }
  if (seen?.errors.length) throw new Mistake(seen.errors.map((e) => e.replace(/^(\w+): /, (all, s) => (read.lines.has(s) ? `line ${read.lines.get(s)}: ` : all))).join("\n"));
  const notes = [
    ...read.notes,
    ...(seen?.looks ?? []).map((l) => `LOOKS WRONG ${l}`),
    ...(seen?.icons ?? []).map((i) => `no icon is called "${i}", so a dot is shown`),
    ...(seen?.photos ?? []).map((p) => `no photo was found for "${p}". Use the exact title of its Wikipedia article, or leave it out`),
    ...(seen?.broken ?? []).map((b) => `the address of the image "${b}" does not load`),
    ...(tryOut && !seen ? [`not tried out: ${untried}`] : []),
  ];
  return { html: toHtml(read.program, { title: name, height: seen?.height }), notes: together(notes), height: seen?.height };
}

function help(names) {
  if (names[0] === "all") return Object.values(reference).join("\n");
  if (names.length) return names.map((n) => reference[n] ?? reference[`@${n}`] ?? `there is no ${n}`).join("\n");
  const [functions, components] = [Object.keys(reference).filter((n) => n[0] === "@"), Object.keys(reference).filter((n) => n[0] !== "@")];
  return `${components.join(" ")}\n${functions.join(" ")}\nflip.mjs help <name> ... explains some of them.`;
}

async function main(args) {
  if (args[0] === "help") return help(args.slice(1));
  const changes = [];
  let shots;
  for (let i; (i = args.indexOf("--replace")) >= 0; ) changes.push(args.splice(i, 3).slice(1));
  for (let i; (i = args.indexOf("--shots")) >= 0; ) shots = resolve(args.splice(i, 2)[1] ?? join(tmpdir(), "flip"));
  const [name] = args;
  if (!name || name.startsWith("-") || args.length > 1) throw new Mistake("usage: flip.mjs <name> < program | flip.mjs <name> --replace '<old>' '<new>' | flip.mjs help [<name> ...]");
  const path = resolve(name.includes("/") ? "" : "widgets", name.replace(/\.(html|oui)$/, ""));
  let source;
  if (changes.length) {
    if (!existsSync(`${path}.oui`)) throw new Mistake(`there is no ${path}.oui to change`);
    source = readFileSync(`${path}.oui`, "utf8");
    for (const [old, now = ""] of changes) {
      const times = source.split(old).length - 1;
      if (times !== 1) throw new Mistake(`${times ? `${times} places have` : "no place has"} ${old}`);
      source = source.replace(old, () => now);
    }
  } else source = readFileSync(0, "utf8");
  const { html, notes } = await make(source, { name: basename(path), shots });
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(`${path}.oui`, `${source.trim()}\n`);
  writeFileSync(`${path}.html`, html);
  const picture = shots && join(shots, `${basename(path)}-phone.png`);
  return [`::preview{file="${path}.html"}`, ...notes, ...(existsSync(picture ?? "") ? [`picture: ${picture}`] : [])].join("\n");
}

if (process.argv[1] && fileURLToPath(import.meta.url) === realpathSync(process.argv[1])) {
  try {
    console.log(await main(process.argv.slice(2)));
  } catch (e) {
    if (!(e instanceof Mistake)) throw e;
    console.log(e.message.split("\n").map((line) => `ERROR ${line}`).join("\n"));
    process.exitCode = 1;
  }
}
