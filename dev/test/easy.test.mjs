// Programs are read the way they were meant: each pair below is one that a writer might send, and what it has to come to.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { createParser, enrichErrors } from "@openuidev/lang-core";
import { createParser as createOurs } from "../../skills/flip/runtime/language.mjs";
import { Mistake, mistakes, schema, understand } from "../../skills/flip/lib/easy.mjs";

const parser = createParser(schema);
const ours = createOurs(schema);
const tree = (program) => JSON.stringify(ours.parse(program).root, (key, value) => (/^(statementId|componentId)$/.test(key) ? undefined : value));
const programs = (folder) => readdirSync(new URL(folder, import.meta.url)).filter((f) => f.endsWith(".oui")).map((f) => [f, readFileSync(new URL(folder + f, import.meta.url), "utf8")]);
const problems = (source) => {
  try {
    return mistakes(understand(source)).join("\n");
  } catch (e) {
    if (e instanceof Mistake) return e.message;
    throw e;
  }
};

const PAIRS = {
  "arguments by name": ['$x = 1\nroot = Slider($x, 1, 9, label: "Bill", unit: "$")', '$x = 1\nroot = Slider($x, 1, 9, null, "Bill", "$")'],
  "arguments by name with =": ['root = Text("a", size = "sm")', 'root = Text("a", "sm")'],
  "all arguments in one object": ['$x = 1\nroot = Slider({value: $x, min: 1, max: 9})', "$x = 1\nroot = Slider($x, 1, 9)"],
  "no root": ['Title("A")\nb = 2\nText("b" + b)', 'root = Col([Title("A"), Text("b" + 2)])'],
  "no root, with names": ['a = Title("A")\nb = Text("b")', 'root = Col([Title("A"), Text("b")])'],
  "a line that picks a part": ['$i = 0\na = Title("A")\nb = Text("b")\nText("top")\n$i < 5 ? a : b', '$i = 0\na = Title("A")\nb = Text("b")\nroot = Col([Text("top"), $i < 5 ? a : b])'],
  "a named line that picks a part": ['$i = 0\na = Title("A")\nb = Text("b")\npage = $i < 5 ? a : b\nn = 3', '$i = 0\na = Title("A")\nb = Text("b")\nroot = Col([$i < 5 ? a : b])'],
  "a list as root": ['root = [Title("A"), Text("b")]', 'root = Col([Title("A"), Text("b")])'],
  "children without a list": ['root = Card(Title("A"), Text("b"), "soft")', 'root = Card([Title("A"), Text("b")], "soft")'],
  "named children without a list": ['a = Title("A")\nb = Text("b")\nroot = Col(a, b)', 'root = Col([Title("A"), Text("b")])'],
  "several lines, commas at the end, semicolons, comments": ['// a card\nroot = Card([ # here\n  Title("A"),\n  Text("b"), // there\n],\n"soft");', 'root = Card([Title("A"), Text("b")], "soft")'],
  "a line that starts with an operator": ['$x = 1\nroot = Text($x > 0\n  ? "yes"\n  : "no")', '$x = 1\nroot = Text($x > 0 ? "yes" : "no")'],
  "a fence around it": ['```openui\nroot = Text("a")\n```', 'root = Text("a")'],
  "const and single quotes": ["const a = 'it\\'s'\nroot = Text(a)", 'root = Text("it\'s")'],
  "a template string": ['$a = 1\nroot = Text(`a ${$a + 1} b`)', '$a = 1\nroot = Text("a " + ($a + 1) + " b")'],
  "functions without @": ['$a = 1.26\nroot = Text(Round($a, 1) + format($a, "currency"))', '$a = 1.26\nroot = Text(@Round($a, 1) + @Format($a, "currency"))'],
  "Math and methods": ['$a = 1.26\nroot = Text(Math.round($a) + Math.max(1, $a) + $a.toFixed(1))', '$a = 1.26\nroot = Text(@Round($a) + @Max([1, $a]) + @Format($a, "number", 1))'],
  "several numbers instead of a list": ['$a = 3\nroot = Text(@Max(0, $a - 5) + Sum(1, 2, 3))', '$a = 3\nroot = Text(@Max([0, $a - 5]) + @Sum([1, 2, 3]))'],
  "map and filter": ['r = [{n: "a", v: 1}]\nroot = Col(r.filter(x => x.v > 0).map((y) => Text(y.n)))', 'r = [{n: "a", v: 1}]\nroot = Col(@Each(@Filter(r, "v", ">", 0), "y", Text(y.n)))'],
  "length": ["a = [1, 2]\nroot = Text(a.length)", "a = [1, 2]\nroot = Text(@Count(a))"],
  "=== and ??": ['$a = 1\nroot = Text($a === 1 ? "y" : $a ?? "n")', '$a = 1\nroot = Text($a == 1 ? "y" : $a || "n")'],
  "nearly the right word": ['root = Col([Text("a", "small", weight: "bold"), Badge("b", "red")])', 'root = Col([Text("a", "sm", null, "semibold"), Badge("b", "danger")])'],
  "a value of another kind": ['root = Grid([Text("a", 13), Title("b", 40)], minChildWidth: "200px", gap: "md")', 'root = Grid([Text("a", "xs"), Title("b", "3xl")], null, 200, 3)'],
  "nearly the right word in a choice": ['$a = true\nroot = Badge("a", $a ? "green" : "gray")', '$a = true\nroot = Badge("a", $a ? "success" : "neutral")'],
  "an icon, a label or a height in an earlier place": ['$a = "x"\nroot = Col([Button("Go", @Set($a, "y"), "ghost", "plus"), Button("Go", @Set($a, "y"), "outline", $a == "x" ? "check" : ""), SegmentedControl($a, ["x", "y"], "Pick"), Badge("New", "sparkles"), Row([Text("a")], 2, "between", true), Chart("bar", [{m: "a", n: 1}], "m", ["n"], 200)])', '$a = "x"\nroot = Col([Button("Go", @Set($a, "y"), "ghost", null, null, "plus"), Button("Go", @Set($a, "y"), "outline", null, null, $a == "x" ? "check" : ""), SegmentedControl($a, ["x", "y"], null, null, "Pick"), Badge("New", null, "sparkles"), Row([Text("a")], 2, null, "between", true), Chart("bar", [{m: "a", n: 1}], "m", ["n"], null, null, 200)])'],
  "an argument named with its $": ['$s = "a"\nroot = Map([MapMarker("a", 1, 2)], $selected: $s)', '$s = "a"\nroot = Map([MapMarker("a", 1, 2)], null, $s)'],
  "a colour in the place of the size": ['root = Text("a", "muted")', 'root = Text("a", null, "muted")'],
  "nearly the right name": ['root = Col([Heading("A"), paragraph("b")])', 'root = Col([Title("A"), Text("b")])'],
  "the template of a loop as a statement": ['r = ["a"]\nrow = Text(i)\nroot = Col(@Each(r, "i", row))', 'r = ["a"]\nroot = Col(@Each(r, "i", Text(i)))'],
  "a loop between shapes": ['root = Svg([Rect(0, 0, 9, 9), @Each([1, 2], "i", Circle(i, 1, 1))], "0 0 9 9", "a")', 'root = Svg(@Flatten([Rect(0, 0, 9, 9), @Each([1, 2], "i", Circle(i, 1, 1))]), "0 0 9 9", "a")'],
  "a colour without quotes": ['root = Circle(1, 1, .5, #ff0000)', 'root = Circle(1, 1, 0.5, "#ff0000")'],
  "a formula with single backslashes": ['root = Math("\\frac{a}{b} \\times \\underline{c}")', 'root = Math("\\\\frac{a}{b} \\\\times \\\\underline{c}")'],
  "a formula with double backslashes": ['root = Math("\\\\frac{a}{b}")', 'root = Math("\\\\frac{a}{b}")'],
  "a forgotten bracket": ['root = Card([Row([Text("a"), Text("b"])], "soft")', 'root = Card([Row([Text("a"), Text("b")])], "soft")'],
  "a forgotten bracket at the end of a line": ['a = Card([Title("A")\nb = Text("b")\nroot = Col([a, b])', 'root = Col([Card([Title("A")]), Text("b")])'],
  "a bracket too many inside others": ['root = Grid([Card([Text("a"), Caption("b"))]), Card([Text("c")])], 2)', 'root = Grid([Card([Text("a"), Caption("b")]), Card([Text("c")])], 2)'],
  "brackets in the wrong order": ['root = Col([Card([Text("a"), Text("b")]), Text("c"]))', 'root = Col([Card([Text("a"), Text("b")]), Text("c")])'],
  "a bracket too many": ['root = Col([Text("a"))])', 'root = Col([Text("a")])'],
  "a forgotten comma between lines": ['root = Col([\n  Title("A")\n  Text("b")\n])', 'root = Col([Title("A"), Text("b")])'],
  "a plain name for state": ['bill = 5\nroot = Col([Slider(bill, 0, 9), Text(bill + 1)])', '$bill = 5\nroot = Col([Slider($bill, 0, 9), Text($bill + 1)])'],
  "several names to reset": ['$a = 1\n$b = $a + 1\nroot = Col([Slider($a, 1, 5), Text($b), Button("Again", @Reset($a, $b))])', '$a = 1\n$b = $a + 1\nroot = Col([Slider($a, 1, 5), Text($b), Button("Again", @Reset($a, $b))])'],
  "a choice in other capitals": ['$u = "KM"\nroot = Col([SegmentedControl($u, ["km", "mi"]), Text($u == "Mi" ? "a" : "b")])', '$u = "km"\nroot = Col([SegmentedControl($u, ["km", "mi"]), Text($u == "mi" ? "a" : "b")])'],
  "a slider between small numbers": ['$a = 0.04\n$b = 0\n$c = 2\nroot = Col([Slider($a, 0, 0.12), Slider($b, 0, 1, label: "b"), Slider($c, 1, 5)])', '$a = 0.04\n$b = 0\n$c = 2\nroot = Col([Slider($a, 0, 0.12, 0.01), Slider($b, 0, 1, 0.01, "b"), Slider($c, 1, 5)])'],
  "a formula with a $": ['$n = 2\n$water = $n * 200\n$beans = @Round($water / 16, 1)\nroot = Col([Slider($n, 1, 5), Text($beans + " of " + $water)])', '$n = 2\nwater = $n * 200\nbeans = @Round(water / 16, 1)\nroot = Col([Slider($n, 1, 5), Text(beans + " of " + water)])'],
  "a start that depends on another one": ['$a = 2\n$b = $a * 3\nroot = Col([Slider($a, 1, 5), Slider($b, 1, 9)])', '$a = 2\n$b = $a * 3\nroot = Col([Slider($a, 1, 5), Slider($b, 1, 9)])'],
  "fields named in any language": ['root = Chart("line", [{year: 1, 複利: 5, "單利": 4, intérêt: 1}], x: "year", series: ["複利", "單利", "intérêt"])', 'root = Chart("line", [{"year": 1, "複利": 5, "單利": 4, "intérêt": 1}], "year", ["複利", "單利", "intérêt"])'],
  "fields with spaces and signs in their names": ['root = Chart("line", [{year: 1, Paid in: 5, 年利率(%) : 2}], x: "year", series: ["Paid in", "年利率(%)"])', 'root = Chart("line", [{"year": 1, "Paid in": 5, "年利率(%)": 2}], "year", ["Paid in", "年利率(%)"])'],
  "fields on lines of their own": ['r = [{ // name: what it is called\n  名稱: "a"\n  價格: $n > 1 ? 5 : 6,\n  id: 1\n}]\n$n = 1\nroot = Text(r[0].名稱)', 'r = [{"名稱": "a", "價格": $n > 1 ? 5 : 6, "id": 1}]\n$n = 1\nroot = Text(r[0]."名稱")'],
  "map and filter in another language": ['r = [{價格: 5}]\nroot = Col(r.filter(x => x.價格 > 3).map(列 => Text(列.價格)))', 'r = [{"價格": 5}]\nroot = Col(@Each(@Filter(r, "價格", ">", 3), "列", Text(列."價格")))'],
  "a forgotten bracket before a line in another language": ['a = Card([Title("A")\n說明 = Text("b")\nroot = Col([a, 說明])', 'root = Col([Card([Title("A")]), Text("b")])'],
  "powers": ['$n = 3\nroot = Text(1 + (1 + 0.5) ** $n * 2 ^ 3)', '$n = 3\nroot = Text(1 + @Pow(1 + 0.5, $n) * @Pow(2, 3))'],
  "powers of powers, calls and fields": ['a = [{v: 3}]\nroot = Text(2 ** 3 ** 2 + 10 ** -a[0].v + Math.abs(2) ** (1 + 1) - -2 ** 2)', 'a = [{v: 3}]\nroot = Text(@Pow(2, @Pow(3, 2)) + @Pow(10, -a[0].v) + @Pow(@Abs(2), 1 + 1) - -@Pow(2, 2))'],
  "signs as in a book": ['$n = 3\nroot = Text($n ≥ 2 && $n ≠ 5 || $n ≤ 1 ? $n × 2 ÷ 3 − 1 : 0)', '$n = 3\nroot = Text($n >= 2 && $n != 5 || $n <= 1 ? $n * 2 / 3 - 1 : 0)'],
  "blanks of other kinds": ['\ufeffroot =\u00a0Text(\u200b"a",\u3000"sm")', 'root = Text("a", "sm")'],
  "a checkbox for an item of a list": ['$done = []\nroot = Col(@Each(["a"], "i", Checkbox(@Includes($done, i), i)))', '$done = []\nroot = Col(@Each(["a"], "i", CheckItem($done, i, i)))'],
};
for (const [name, [sent, meant]] of Object.entries(PAIRS)) {
  test(`reads ${name}`, () => {
    assert.equal(problems(sent), "");
    assert.equal(tree(understand(sent).program), tree(meant));
  });
}

test("a loop inside another one with the same name sees its own item", () => {
  const { program } = understand('r = [{v: 1}, {v: 5}]\nbest = @Max(@Each(r, "p", p.v))\nroot = Col(@Each(r, "p", Text(p.v == best ? "best" : "")))');
  const [first, second] = [...program.matchAll(/@Each\(r, "(\w+)", /g)].map((m) => m[1]);
  assert.notEqual(first, second);
  assert.ok(program.includes(`${first}.v)`) && program.includes(`${second}.v == best`), program);
});

test("names may come from any language", () => {
  const sent = '$本金 = 5\n總額 = $本金 * 2\nRésumé = Text("b")\nr = ["a"]\nroot = Col([Slider($本金, 0, 9), Text(總額), Résumé, Col(@Each(r, "項", Text(項 + $本金)))])';
  const plain = { $本金: "$start", 總額: "total", Résumé: "summary", 項: "i" };
  assert.equal(problems(sent), "");
  const [same, meant] = [tree(understand(sent).program), Object.entries(plain).reduce((text, [name, other]) => text.replaceAll(name, other), sent)];
  assert.equal(Object.entries(plain).reduce((text, [name, other]) => text.replaceAll(name, other), same), tree(meant));
  assert.ok(same.includes("$本金"), "a name keeps its letters, because the values sent to the chat carry it");
});

test("a proper program is left as it is", () => {
  const all = [...programs("../../examples/"), ...programs("programs/")].filter(([, source]) => source.startsWith("root = "));
  assert.ok(all.length > 5);
  for (const [name, source] of all) {
    const { program, notes } = understand(source);
    assert.equal(tree(program.replace(/\b(\w+?)_\d+\b/g, "$1")), tree(source), name);
    assert.deepEqual(notes, [], name);
  }
});

test("what cannot be meant any other way is named, with its line", () => {
  const cases = [
    ["", /empty/],
    ["$a = 1", /nothing is shown/],
    ['Text("a")\nText("b" + missing)', /line 2: missing is used but never defined/],
    ['$bill = 5\nSlider($bill, 0, 9)\nText($bil * 2)', /line 3: \$bil is used but never defined\. Did you mean \$bill\?/],
    ["Sparkline([1, 2])", /line 1: there is no Sparkline/],
    ["Text(@Rond(1))", /line 1: there is no @Rond\. Did you mean @Round\?/],
    ["Text([1].reduce((a, b) => a + b))", /line 1: there is no \.reduce/],
    ['Text("a)', /line 1: a " is never closed/],
    ['$v = [1, 2]\nSlider($v[0], 0, 9)', /line 2: Slider needs a \$name of its own/],
    ['$s = 1\nSegmentedControl($s, ["1: In", "2: Out"])\nText($s == 1 ? "in" : $s == 2 ? "out" : "")', /line 2: \$s is never 2, because SegmentedControl sets it to the text of an option, such as "1: In"$/],
    ['$x = 1\nSlider($x, "low", 9)', /line 2: Slider, min: expects number.*Slider\(value/],
    ["Table([1])", /Table, /],
    ['$本金 = 5\nSlider($本金, 0, 9)\nText($本今 * 2)', /line 3: \$本今 is used but never defined\. Did you mean \$本金\?/],
    ['Title("A")\nText("a"，"sm")', /line 2: ， means nothing here/],
    ['Title("A")\nText(🗼)', /line 2: 🗼 means nothing here/],
    ["Text(“a”)", /line 1: “ means nothing here.*straight/],
  ];
  for (const [source, expected] of cases) assert.match(problems(source), expected, source);
});

test("a remark says what was changed when the writer could have meant something else", () => {
  const remarks = (source) => understand(source).notes.join("\n");
  assert.match(remarks('Text("a", colour: "red", wobble: 3)'), /line 1: Text has no "wobble"/);
  assert.match(remarks('root = Text("a")\nText("b")'), /line 2: this is not in root/);
  assert.match(remarks('root = Text("a")\nextra = Text("b")'), /line 2: extra is not in root/);
  assert.match(remarks('Slider($x, 2, 9)'), /\$x had no starting value, so it starts at 2/);
  assert.match(remarks('Text("a", italic: "a lot")'), /line 1: Text has no italic "a lot", so the usual one was used/);
  assert.match(remarks('Spacer(1)\nDivider(1, 2)\nCaption("a", "b", "c")'), /line 3: Caption takes no more than 2 arguments/);
  assert.equal(remarks('Card([Text("a"), Text("b")]'), "");
  assert.match(remarks('Card([Text("a")'), /line 1: 2 brackets were missing or too many/);
  assert.equal(remarks('Text("a", "medium", weight: "bold")\nText("b", "gigantic")\nBadge("c", "chart1")'), "");
});

test("a choice may start with nothing, or come to what an action sets", () => {
  for (const source of [
    '$a = ""\nRadioGroup($a, ["x", "y"])\nText($a == "" ? "Pick one" : $a)',
    '$a = -1\nRadioGroup($a, ["x", "y"])\nText("Picked " + $a)',
    '$a = "x"\nSegmentedControl($a, ["x", "y"])\nButton("End", @Set($a, "over"))\nText($a == "over" ? "Over" : "")',
    'l = ["x", "y"]\n$a = "x"\nSegmentedControl($a, l)\nText($a == "y" ? "b" : "a")',
    'l = [{n: "x"}]\n$a = "x"\nSelect($a, l.n)\nText($a == "z" ? "b" : "a")',
    '$a = "x"\nSelect($a, [{value: "x", label: "X"}, {value: "z", label: "Z"}])\nText($a == "z" ? "b" : "a")',
  ]) assert.equal(problems(source), "", source);
});

test("the language in the plugin is the one of OpenUI", () => {
  const source = 'root = Col([Text(1), Nope("a")])';
  const errors = enrichErrors(parser.parse(source).meta.errors, schema, Object.keys(schema.properties));
  assert.ok(errors.length > 0);
  assert.match(problems(source), /there is no Nope/);
});
