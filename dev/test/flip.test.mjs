// The command itself: what it prints, what it writes, and what it notices when it tries a widget out.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, test } from "node:test";
import { fileURLToPath } from "node:url";
import { make } from "../../skills/flip/flip.mjs";

const FLIP = fileURLToPath(new URL("../../skills/flip/flip.mjs", import.meta.url));
const folder = mkdtempSync(join(tmpdir(), "flip-test-"));
after(() => rmSync(folder, { recursive: true, force: true }));
const flip = (args, input = "", { command = FLIP, env } = {}) => {
  const { stdout, stderr, status } = spawnSync(process.execPath, [command, ...args], { input, cwd: folder, encoding: "utf8", env: { ...process.env, ...env } });
  assert.equal(stderr, "");
  return { out: stdout.trim(), status };
};
const at = (path) => join(spawnSync("pwd", ["-P"], { cwd: folder, encoding: "utf8" }).stdout.trim(), path);

test("a program in, one line out", () => {
  const { out, status } = flip(["hello"], 'Title("Hello")');
  assert.equal(out, `::preview{file="${at("widgets/hello.html")}"}`);
  assert.equal(status, 0);
  assert.match(readFileSync(join(folder, "widgets/hello.html"), "utf8"), /style\.height="\d+px"/);
});

test("part of a program can be replaced", () => {
  flip(["change"], '$n = 3\nTitle("Old")\nSlider($n, 1, 9)');
  assert.equal(flip(["change", "--replace", '"Old"', '"New $1"', "--replace", "1, 9", "1, 20"]).status, 0);
  assert.equal(readFileSync(join(folder, "widgets/change.oui"), "utf8"), '$n = 3\nTitle("New $1")\nSlider($n, 1, 20)\n');
  assert.match(flip(["change", "--replace", "nowhere", "x"]).out, /^ERROR no place has nowhere/);
  assert.match(flip(["missing", "--replace", "a", "b"]).out, /^ERROR there is no .*missing\.oui/);
});

test("a mistake writes nothing and leaves the last good widget alone", () => {
  assert.deepEqual(flip(["wrong"], "Text(missing)"), { out: "ERROR line 1: missing is used but never defined", status: 1 });
  assert.ok(!existsSync(join(folder, "widgets/wrong.html")));
  flip(["keep"], 'Text("good")');
  const before = readFileSync(join(folder, "widgets/keep.html"), "utf8");
  assert.equal(flip(["keep"], "Text(missing)").status, 1);
  assert.equal(readFileSync(join(folder, "widgets/keep.html"), "utf8"), before);
  assert.match(readFileSync(join(folder, "widgets/keep.oui"), "utf8"), /good/);
});

test("it runs from a linked folder, writes to a path of its own, and saves pictures", () => {
  symlinkSync(fileURLToPath(new URL("../../skills/flip", import.meta.url)), join(folder, "linked"));
  mkdirSync(join(folder, "a b"));
  const { out } = flip(["a b/there", "--shots", "shots"], 'Text("a")', { command: join(folder, "linked/flip.mjs") });
  assert.equal(out, `::preview{file="${at("a b/there.html")}"}\npicture: ${at("shots/there-phone.png")}`);
  assert.deepEqual(readdirSync(join(folder, "shots")).sort(), ["there-desktop.png", "there-narrow.png", "there-phone.png", "there-wide.png"]);
});

test("pictures go to a folder of their own when none is given", () => {
  const { out } = flip(["drawn", "--shots"], 'Text("a")', { env: { TMPDIR: folder } });
  assert.match(out, /\npicture: .*\/flip\/drawn-phone\.png$/);
  assert.ok(existsSync(out.split("picture: ")[1]));
});

test("when Chrome does not work the widget is made all the same, and it says so", () => {
  writeFileSync(join(folder, "broken"), "#!/bin/sh\nexit 1\n", { mode: 0o755 });
  const { out, status } = flip(["untried"], 'Text("a")', { env: { FLIP_CHROME: join(folder, "broken") } });
  assert.equal(out, `::preview{file="${at("widgets/untried.html")}"}\nnot tried out: Chrome did not start`);
  assert.equal(status, 0);
});

test("help lists everything and explains one thing", () => {
  assert.match(flip(["help"]).out, /^Col Row .*\n@Count/);
  assert.match(flip(["help", "Slider", "Round", "Nope"]).out, /^Slider\(value.*\n@Round\(.*\nthere is no Nope$/);
  assert.match(flip([]).out, /^ERROR usage/);
});

const notes = async (source) => (await make(source)).notes.join("\n");
test("the try-out notices what a person would", async () => {
  assert.match(await notes('Box([Text("wide")], width: 700)'), /^LOOKS WRONG phone and narrow and desktop: \d+px too wide at "wide"$/);
  assert.match(await notes('Svg([SvgText("Under", 50, 50, 14), SvgText("Over", 52, 51, 14)], "0 0 100 100", "a")'), /LOOKS WRONG "Under" and "Over" overlap/);
  assert.match(await notes('Svg([SvgText("Far too long for this", 60, 50, 16)], "0 0 100 100", "a")'), /LOOKS WRONG outside its drawing: "Far too long for this"/);
  assert.match(await notes('Svg([SvgText("Tiny", 300, 100, 6)], "0 0 1200 200", "a")'), /LOOKS WRONG .*too small to read/);
  assert.match(await notes('Text("Sum " + {b: 1})'), /LOOKS WRONG a value is missing in "Sum \[object Object\]"/);
  assert.match(await notes('Box([Text("a text that is too tall for its box, so the end of it is cut off")], height: 20, radius: "sm", width: 90)'), /LOOKS WRONG cut off: "a text that is too tall/);
  assert.match(await notes('Text("a")\nIcon("motorcycle")'), /no icon is called "motorcycle"/);
  assert.match(await notes('Box([], height: 1500, background: "surface")\nText("a")'), /LOOKS WRONG .*tall/);
});

test("the try-out has nothing to say about the examples", async () => {
  for (const name of ["split", "savings", "coffee", "moon", "plans", "packing"]) assert.equal(await notes(readFileSync(new URL(`../../examples/${name}.oui`, import.meta.url), "utf8")), "", name);
});

test("the page of an HtmlView is tried out as well, at the scale of the screen", async () => {
  assert.match(await notes('HtmlView("<canvas></canvas><script>document.querySelector(\'canvas\').getContext(\'2d\').fillRekt(0, 0, 9, 9)</script>", 100)\nText("a")'), /^LOOKS WRONG the page in HtmlView fails: TypeError: .*fillRekt is not a function$/);
  const page = 'HtmlView("<script>if (devicePixelRatio !== 2) throw new Error(\'scale \' + devicePixelRatio); console.error(\'only a remark\')</script><p>fine</p>", 100)\nText("a")';
  assert.deepEqual((await make(page, { shots: join(folder, "html") })).notes, []);
});

test("the runtime in the plugin is what the build makes of the packages", () => {
  const fresh = join(folder, "runtime");
  const { status, stderr } = spawnSync(process.execPath, [fileURLToPath(new URL("../build.mjs", import.meta.url)), fresh], { cwd: folder, encoding: "utf8" });
  assert.equal(status, 0, stderr);
  const here = fileURLToPath(new URL("../../skills/flip/runtime", import.meta.url));
  const files = (dir) => readdirSync(dir, { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => join(f.parentPath, f.name).slice(dir.length)).sort();
  assert.deepEqual(files(here), files(fresh));
  for (const file of files(fresh)) assert.ok(readFileSync(join(here, file)).equals(readFileSync(join(fresh, file))), `${file} is not up to date: npm run build`);
});
