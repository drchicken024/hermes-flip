import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { after, before, test } from "node:test";
import { make } from "../../skills/flip/flip.mjs";
import { needs } from "../../skills/flip/lib/page.mjs";
import { appTheme, launch, openInFrame, runInFrame, show, VIEWS, withHostChrome } from "../src/frame.mjs";

const load = (path) => readFileSync(new URL(path, import.meta.url), "utf8").trim();
const program = (name) => load(`programs/${name}.oui`);
const example = (name) => load(`../../examples/${name}.oui`);
const toHtml = async (source) => (await make(source, { tryOut: false })).html;
const read = (frame) => frame.evaluate(() => document.getElementById("oui-root").innerText);
const sees = (frame, text) => frame.waitForFunction((t) => document.body.innerText.includes(t), text);
let browser;
before(async () => (browser = await launch()));
after(() => browser.close());

test("program text cannot break out of the page", async () => {
  const html = await toHtml('root = Col([Text("</script></body><script>window.pwned=1</script>")])');
  assert.equal(html.match(/<\/body\s*>/gi).length, 1);
  assert.ok(withHostChrome(html, "light").trimEnd().endsWith("</html>"));
});

test("a widget carries only the parts it uses, and never reporting code", async () => {
  const size = async (source) => Math.round((await toHtml(source)).length / 1024);
  assert.ok((await size(example("split"))) < 520);
  assert.ok((await size(example("savings"))) < 850); // With a chart.
  assert.ok((await size('Math("x^2")')) - (await size('Text("a")')) > 200); // Formulas bring their engine and fonts.
  assert.equal(needs('Text("From NT$100 to NT$200")').math, false);
  assert.equal(needs('Text("The area is $x^2$")').math, true);
  const icons = needs('Col([Icon("MapPin"), Icon("id card")])').icons;
  assert.ok(icons.includes("map-pin") && icons.includes("id-card"));
  const everything = await toHtml('Map([MapMarker("A", 25, 121)])\nMath("x")\nChart("bar", [{a: "1", b: 2}])\nSelect($s, ["a"])\nDatePicker($d)\nRadioGroup($r, ["a"])');
  assert.doesNotMatch(everything, /posthog|phc_[A-Za-z0-9]{8,}|cloudfront\.net|thesys\.dev/i);
});

test("prices in dollars stay text, formulas are drawn", async () => {
  const source = 'root = Col([Text("From NT$100 to NT$200"), Markdown("NT$300 or NT$400"), Text("Area $x^2$"), Math("\\\\frac{a}{b}")])';
  const { frame, close } = await openInFrame(browser, await toHtml(source), VIEWS.phone);
  await frame.waitForFunction(() => document.querySelectorAll(".katex").length >= 2);
  const text = await read(frame);
  assert.match(text, /From NT\$100 to NT\$200/);
  assert.match(text, /NT\$300 or NT\$400/);
  assert.equal(await frame.evaluate(() => document.querySelectorAll(".katex").length), 2);
  await close();
});

for (const name of ["split", "savings", "coffee", "moon", "plans", "packing"]) {
  test(`the ${name} example runs in every view without errors or network`, async () => {
    for (const run of await runInFrame(browser, await toHtml(example(name)))) assert.deepEqual(run.errors, [], run.label);
  });
}

test("the README shows the split example as it is", () => {
  assert.ok(load("../../README.md").includes(example("split")));
});

test("the examples show the right numbers", async () => {
  const at = async (name, steps, expected) => {
    const { page, frame, close } = await openInFrame(browser, await toHtml(example(name)), VIEWS.desktop);
    await frame.getByRole("slider").first().focus();
    for (const key of steps) await page.keyboard.press(key);
    for (const text of expected) await sees(frame, text);
    await close();
  };
  await at("split", [], ["$32.20"]); // 84 plus 15%, by three
  await at("savings", [], ["$184,816", "$96,000 saved", "$88,816 growth"]); // $400 at 0.5% a month, 240 times
  await at("plans", [], ["Plus is cheapest at $32 a month"]);
  await at("plans", ["End"], ["Unlimited is cheapest at $48 a month"]);
  await at("plans", ["Home"], ["Basic is cheapest at $15 a month"]);
  await at("moon", ["Home"], ["New moon", "0% lit"]);
  await at("moon", Array(10).fill("ArrowRight"), ["Full moon", "100% lit"]);
  await at("coffee", ["End"], ["1000 g", "63 g"]); // 1 to 16
});

for (const [host, view] of [["phone", VIEWS.phone], ["desktop", VIEWS.desktop]]) {
  test(`fuel recomputes when the bike or a slider changes on ${host}`, async () => {
    const { page, frame, close } = await openInFrame(browser, await toHtml(program("fuel")), view);
    assert.match(await read(frame), /NT\$310/); // 300 / 31 * 32
    await frame.getByText("Trail bike", { exact: true }).first()[host === "phone" ? "tap" : "click"]();
    await sees(frame, "NT$277"); // 300 / 34.7 * 32
    await frame.getByRole("slider").first().focus();
    await page.keyboard.press("End");
    await sees(frame, "NT$922"); // 1000 / 34.7 * 32
    assert.match(await read(frame), /2 fuel stops/); // 444 km a tank
    await close();
  });
}

test("a theme change on desktop keeps what the user set", async () => {
  const html = await toHtml(program("fuel"));
  const { page, frame, close } = await openInFrame(browser, html, { ...VIEWS.desktop, mode: "light" });
  await frame.getByText("Trail bike", { exact: true }).first().click();
  await frame.getByRole("slider").first().focus();
  await page.keyboard.press("End");
  await sees(frame, "NT$922");
  const reloaded = await show(page, html, "dark");
  await sees(reloaded, "NT$922");
  // A different program in the same frame starts fresh.
  const other = await show(page, await toHtml('root = Col([Slider($km, 0, 10, 1, "Km")])\n$km = 4'), "dark");
  assert.match(await read(other), /4/);
  assert.doesNotMatch(await read(other), /1000/);
  await close();
});

test("a theme change in the web app restarts the widget cleanly", async () => {
  const html = await toHtml(program("fuel"));
  const { page, frame, errors, close } = await openInFrame(browser, html, VIEWS.web);
  await frame.getByText("Trail bike", { exact: true }).first().tap();
  await sees(frame, "NT$277");
  const reloaded = await show(page, html, "light");
  await sees(reloaded, "NT$310");
  assert.deepEqual(errors, []);
  await close();
});

test("the phone app's window gets its final height at once and stays still when the user presses or drags", async () => {
  const { html, height } = await make(program("fuel"));
  const { page, frame, resizes, close } = await openInFrame(browser, html, VIEWS.phone);
  await page.waitForTimeout(600);
  assert.deepEqual(resizes, [height]);
  await frame.getByText("Trail bike", { exact: true }).first().tap();
  await sees(frame, "NT$277");
  await frame.getByRole("slider").first().focus();
  for (let i = 0; i < 20; i++) await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(400);
  assert.deepEqual(resizes, [height]);
  assert.equal(await frame.evaluate(() => document.querySelectorAll("meta[name=viewport]").length), 1); // the app's own
  await close();
});

test("changes fade on the desktop but are instant in the phone app, where a fade makes the page blink", async () => {
  const html = await toHtml(`root = Col([SegmentedControl($a, ["One", "Two"], true, null, "Choice"), Button("Press", @Set($a, "Two"), "outline"), Select($s, ["x", "y"], "Menu"), Chart("bar", rows, "m", ["Rides"], null, null, 150)])
$a = "One"
rows = [{m: "Jan", Rides: 3}, {m: "Feb", Rides: 5}]`);
  const animated = async (view) => {
    const { page, frame, close } = await openInFrame(browser, html, view);
    const press = view.host === "desktop" ? "click" : "tap";
    await frame.evaluate(() => {
      window.animated = new Set();
      const look = () => {
        for (const a of document.getAnimations()) window.animated.add(a.transitionProperty ?? a.animationName);
        requestAnimationFrame(look);
      };
      look();
    });
    for (const target of [frame.getByRole("button", { name: "Press" }), frame.getByRole("combobox")]) {
      await target[press]();
      await page.waitForTimeout(500);
    }
    await page.keyboard.press("Escape");
    await frame.getByText("Feb")[press]({ position: { x: 5, y: -40 }, force: true });
    await frame.locator(".openui-chart-tooltip").waitFor();
    await page.waitForTimeout(300);
    const names = await frame.evaluate(() => [...window.animated]);
    await close();
    return names;
  };
  assert.ok((await animated(VIEWS.desktop)).includes("background-color"));
  assert.deepEqual(await animated(VIEWS.phone), []);
});

test("on a phone the box with a chart's numbers opens above the finger", async () => {
  const { page, frame, close } = await openInFrame(browser, await toHtml(`root = Card([Label("Rides per month"), Chart("bar", rows, "m", ["Rides", "Trips"], null, null, 150)])
rows = [{m: "Jan", Rides: 3, Trips: 1}, {m: "Feb", Rides: 5, Trips: 2}, {m: "Mar", Rides: 4, Trips: 4}]`), VIEWS.phone);
  for (const month of ["Jan", "Feb", "Mar"]) {
    const label = await frame.getByText(month, { exact: true }).first().boundingBox();
    const finger = { x: label.x + label.width / 2, y: label.y - 30 };
    await page.touchscreen.tap(finger.x, finger.y);
    await page.waitForTimeout(400);
    const box = await frame.locator(".openui-chart-tooltip").boundingBox();
    assert.ok(box.y >= 0 && box.x >= 0 && box.x + box.width <= VIEWS.phone.width, `${month}: inside the window`);
    assert.ok(box.y + box.height <= finger.y, `${month}: above the finger`);
  }
  await close();
});

test("a slice switched off in a pie's legend says so, and a tap leaves no row highlighted", async () => {
  const { page, frame, close } = await openInFrame(browser, await toHtml(`root = Chart("pie", slices, "k", ["v"], "percent")
slices = [{k: "Fuel", v: 45}, {k: "Food", v: 35}, {k: "Tolls", v: 20}]`), VIEWS.phone);
  const rows = () => frame.locator("[data-clickable]").evaluateAll((els) => els.map((e) => e.innerText.replace(/\s+/g, " ") + (e.dataset.state ?? "")));
  assert.deepEqual(await rows(), ["Fuel 45.0%", "Food 35.0%", "Tolls 20.0%"]);
  await frame.getByText("Fuel").tap();
  await page.waitForTimeout(300);
  assert.deepEqual(await rows(), ["Fuel Off", "Food 63.6%", "Tolls 36.4%"]);
  await frame.getByText("Fuel").tap();
  await page.waitForTimeout(300);
  assert.deepEqual(await rows(), ["Fuel 45.0%", "Food 35.0%", "Tolls 20.0%"]);
  await close();
});

test("confetti covers the phone app's window without resizing it", async () => {
  const { page, frame, resizes, close } = await openInFrame(browser, await toHtml('root = Col([Button("Go", @Set($party, true)), Celebration($party)])\n$party = false'), VIEWS.phone);
  await page.waitForTimeout(600);
  resizes.length = 0;
  await frame.getByRole("button", { name: "Go" }).tap();
  await page.waitForTimeout(1200);
  assert.deepEqual(resizes, []);
  await close();
});

test("the phone app's window moves once per change, and not for a line less", async () => {
  const { page, frame, resizes, close } = await openInFrame(browser, await toHtml('root = Col([Text("a")])'), VIEWS.phone);
  const pad = async (px) => {
    await frame.evaluate((v) => void (document.getElementById("oui-root").style.paddingBottom = `${v}px`), px);
    await page.waitForTimeout(800);
  };
  await page.waitForTimeout(800);
  resizes.length = 0;
  // Grows a little every frame, as an animation would.
  await frame.evaluate(() => new Promise((done) => {
    const root = document.getElementById("oui-root");
    let px = 0;
    const step = () => {
      root.style.paddingBottom = `${(px += 5)}px`;
      if (px < 300) requestAnimationFrame(step);
      else done();
    };
    step();
  }));
  await page.waitForTimeout(800);
  assert.equal(resizes.length, 1);
  await pad(260);
  assert.equal(resizes.length, 1);
  await pad(0);
  assert.equal(resizes.length, 2);
  await close();
});

test("a theme change in the phone app recolours the widget and keeps what the user set", async () => {
  const { html } = await make(program("fuel"));
  const { page, frame, resizes, errors, close } = await openInFrame(browser, html, VIEWS.phone);
  await frame.getByText("Trail bike", { exact: true }).first().tap();
  await sees(frame, "NT$277");
  const textBrightness = () =>
    frame.evaluate(() => {
      const el = [...document.querySelectorAll("#oui-root *")].find((e) => !e.childElementCount && e.textContent.includes("NT$277"));
      const pixel = document.createElement("canvas").getContext("2d");
      pixel.fillStyle = getComputedStyle(el).color;
      pixel.fillRect(0, 0, 1, 1);
      return pixel.getImageData(0, 0, 1, 1).data[0];
    });
  assert.ok((await textBrightness()) < 100);
  await frame.evaluate((css) => window.__hermesTheme(css), appTheme("dark"));
  await page.waitForTimeout(400);
  assert.ok((await textBrightness()) > 155);
  assert.equal(resizes.length, 1);
  assert.deepEqual(errors, []);
  await close();
});

test("a form sends its message and values to the chat, and only when valid", async () => {
  const { page, frame, close } = await openInFrame(browser, await toHtml(program("ride")), VIEWS.phone);
  const send = frame.getByRole("button", { name: "Plan my route" });
  await send.tap();
  await page.waitForTimeout(200);
  assert.deepEqual(await page.evaluate(() => window.sent), []);
  await frame.getByPlaceholder("e.g. the north coast").fill("Wuling");
  await send.tap();
  await page.waitForFunction(() => window.sent.length === 1);
  const [prompt] = await page.evaluate(() => window.sent);
  assert.match(prompt, /^Plan a motorcycle route for me\n/);
  const { values } = JSON.parse(prompt.split("\n")[1]);
  assert.equal(values.place, "Wuling");
  assert.equal(values.km, 150);
  assert.ok(prompt.length <= 500);
  await close();
});

test("a widget may be written in any language, down to its names", async () => {
  const source = `$本金 = 100
$年利率 = 5
rows = @Each(@Range(0, 6), "年", {年份: 年, 複利: $本金 * (1 + $年利率 / 100) ** 年, 單利: $本金 * (1 + 年 * $年利率 / 100)})
最後 = rows[5]
Title("第五年 " + @Round(最後.複利, 2))
Chart("line", rows, x: "年份", series: ["複利", "單利"], height: 160)
Slider($年利率, 0, 10, label: "年利率", unit: "%")
Button("問問看", @ToAssistant("我想存錢"))`;
  const { page, frame, close } = await openInFrame(browser, await toHtml(source), VIEWS.phone);
  await sees(frame, "第五年 127.63"); // 100 at 5%, five times
  const lines = () => frame.evaluate(() => [...document.querySelectorAll("path.openui-line-chart-line")].map((p) => p.getAttribute("d")));
  await frame.waitForFunction(() => document.querySelectorAll("path.openui-line-chart-line").length === 2);
  const before = await lines();
  assert.ok(before.every((d) => d.split(/[LC]/).length > 4), before.join(" "));
  await frame.getByRole("slider").focus();
  await page.keyboard.press("End");
  await sees(frame, "第五年 161.05"); // at 10%
  assert.notDeepEqual(await lines(), before);
  await frame.getByRole("button", { name: "問問看" }).tap();
  await page.waitForFunction(() => window.sent.length === 1);
  assert.deepEqual(await page.evaluate(() => JSON.parse(window.sent[0].split("\n")[1]).values), { 本金: 100, 年利率: 10 });
  await close();
});

const menuBox = (frame) =>
  frame.evaluate(() => {
    const el = document.querySelector('[role="listbox"], .openui-date-picker-content');
    const r = el?.getBoundingClientRect();
    return r && { top: r.top, bottom: r.bottom, left: r.left, right: r.right, h: innerHeight, w: innerWidth, hidden: el.scrollHeight - el.clientHeight };
  });

const short = 'root = Col([Row([Select($s, ["One", "Two", "Three", "Four", "Five", "Six", "Seven"], "Pick"), DatePicker($d, "Ride date")])])';
for (const [name, source, view] of [
  ["a tall page", program("ride"), VIEWS.wide],
  ["a very short page", short, VIEWS.wide],
  ["a phone", program("ride"), VIEWS.phone],
  ["a very short page on a phone", short, VIEWS.phone],
  ["a very short page in the web app", short, VIEWS.web],
]) {
  test(`menus open fully inside the frame on ${name}`, async () => {
    const { page, frame, close } = await openInFrame(browser, await toHtml(source), view);
    const press = view.host === "desktop" ? "click" : "tap";
    await page.waitForTimeout(400); // the frame is still growing to its content, and a resize closes menus
    for (const open of [() => frame.getByRole("combobox").first()[press](), () => frame.getByText("Select a date")[press]()]) {
      await open();
      await page.waitForTimeout(600);
      const box = await menuBox(frame);
      assert.ok(box, "menu opened");
      assert.ok(box.top >= 0 && box.left >= 0 && box.bottom <= box.h + 1 && box.right <= box.w + 1 && box.hidden <= 1, JSON.stringify(box));
      await page.keyboard.press("Escape");
      await page.waitForTimeout(300);
    }
    await close();
  });
}

for (const [name, view] of [["on a phone", VIEWS.phone], ["on the desktop", VIEWS.wide]]) {
  test(`the month and year lists of a calendar open and leave the window alone ${name}`, async () => {
    const source = 'root = Col([Grid([DatePicker($from, "Leave"), DatePicker($to, "Return")], 2, 140, 3)])';
    const { page, frame, close } = await openInFrame(browser, await toHtml(source), view);
    const press = view.host === "desktop" ? "click" : "tap";
    await page.waitForTimeout(400);
    await frame.getByText("Select a date").last()[press]();
    await page.waitForTimeout(600);
    for (const [button, option] of [[0, "January"], [1, "2027"]]) {
      const before = await frame.evaluate(() => innerHeight);
      await frame.locator(".openui-date-picker-content button.openui-select-trigger").nth(button)[press]();
      await page.waitForTimeout(600);
      assert.equal(await frame.evaluate(() => innerHeight), before);
      await frame.getByRole("option", { name: option, exact: true })[press]();
      await page.waitForTimeout(600);
    }
    // January 2027 has six rows, one more than most months.
    assert.match(await frame.locator(".openui-date-picker-content").innerText(), /January[^]*2027[^]*31/);
    const box = await menuBox(frame);
    assert.ok(box.bottom <= box.h + 1, JSON.stringify(box));
    await close();
  });
}

test("in the phone app a swipe on a long list scrolls the list and a swipe elsewhere scrolls the chat", async () => {
  const source = 'root = Col([DatePicker($date, "Date"), Select($s, ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16"], "Number"), Text("Plain text")])';
  const { page, frame, close } = await openInFrame(browser, await toHtml(source), VIEWS.phone);
  const touch = await page.context().newCDPSession(page);
  const swipe = async (target) => {
    const box = await target.boundingBox();
    await touch.send("Input.synthesizeScrollGesture", { x: box.x + box.width / 2, y: box.y + box.height / 2, yDistance: -120, speed: 900, gestureSourceType: "touch" });
    await page.waitForTimeout(300);
    return frame.evaluate(() => window.keptFromChat);
  };
  await page.waitForTimeout(400);
  assert.equal(await swipe(frame.getByText("Plain text")), false);
  const list = frame.locator(".openui-select-viewport");
  const lists = [
    ["months", () => frame.locator(".openui-date-picker-content button.openui-select-trigger").first().tap()],
    ["years", () => frame.locator(".openui-date-picker-content button.openui-select-trigger").last().tap()],
  ];
  await frame.getByText("Select a date").tap();
  await page.waitForTimeout(600);
  for (const [name, open] of lists) {
    await open();
    await page.waitForTimeout(600);
    await list.evaluate((el) => (el.scrollTop = Math.max(0, el.scrollTop - 150)));
    const before = await list.evaluate((el) => el.scrollTop);
    assert.equal(await swipe(list), true, name);
    assert.ok((await list.evaluate((el) => el.scrollTop)) > before + 40, name);
    await page.keyboard.press("Escape");
    await page.waitForTimeout(400);
  }
  await close();
});

const LINKS = 'root = Col([Link("Docs", "https://example.com/docs"), YouTube("aqz-KE-bpKQ", "Big Buck Bunny"), Button("Open", @OpenUrl("https://example.com/open"))])';
const TARGETS = [["Docs", "link", "https://example.com/docs"], ["Big Buck Bunny", "link", "https://www.youtube.com/watch?v=aqz-KE-bpKQ"], ["Open", "button", "https://example.com/open"]];

for (const links of ["browser", "blocked", "inside"]) {
  test(`a link in the phone app, when the app ${{ browser: "opens it in the browser", blocked: "blocks it", inside: "would load it over the widget" }[links]}`, async () => {
    const { page, frame, followed, close } = await openInFrame(browser, await toHtml(LINKS), { ...VIEWS.phone, links });
    await frame.evaluate(() => {
      window.notes = [];
      new MutationObserver(() => {
        const note = document.querySelector("#oui-toast[data-show]")?.textContent;
        if (note && note !== window.notes.at(-1)) window.notes.push(note);
      }).observe(document.body, { subtree: true, childList: true, attributes: true });
    });
    for (const [name, role, url] of TARGETS) {
      const target = frame.getByRole(role, { name });
      await target.tap();
      await target.tap(); // An impatient second tap does not open it twice.
      await page.waitForTimeout(1500);
      assert.deepEqual(followed.splice(0), [url]);
      assert.ok(await target.isVisible(), "the widget is still there");
      const { copied, notes } = await frame.evaluate(() => {
        const seen = { copied: window.copied ?? null, notes: window.notes.splice(0) };
        delete window.copied;
        return seen;
      });
      assert.deepEqual(copied, links === "browser" ? null : ["copy", url]);
      assert.deepEqual(notes, links === "browser" ? ["Opening…"] : ["Opening…", "Link copied. Paste it into your browser"]);
    }
    await close();
  });
}

test("on the desktop a link is copied, since the frame cannot open windows", async () => {
  const { frame, close } = await openInFrame(browser, await toHtml(LINKS), VIEWS.desktop);
  for (const [name, role, url] of TARGETS) {
    await frame.getByRole(role, { name }).click();
    await frame.getByText("Link copied").waitFor();
    assert.deepEqual(await frame.evaluate(() => window.copied), ["copy", url]);
  }
  await close();
});

test("code, a video's link and a message can be copied in the phone app", async () => {
  const { page, frame, sent, close } = await openInFrame(browser, await toHtml(`root = Col([Code("print(1)", "python"), YouTube("aqz-KE-bpKQ", "Big Buck Bunny"), Button("Ask", @ToAssistant("Plan the trip"))])`), VIEWS.phone);
  const copied = () => frame.evaluate(() => window.copied);
  await frame.getByRole("button", { name: "Copy code" }).tap();
  await frame.getByText("Copied").waitFor();
  assert.deepEqual(await copied(), ["copy", "print(1)"]);
  await frame.getByRole("link", { name: "Big Buck Bunny" }).tap();
  await frame.getByText("Link copied").waitFor();
  assert.deepEqual(await copied(), ["copy", "https://www.youtube.com/watch?v=aqz-KE-bpKQ"]);
  const button = frame.getByRole("button", { name: "Ask" });
  await button.tap();
  await frame.getByText("Sent and copied").waitFor();
  assert.deepEqual(await copied(), ["copy", "Plan the trip"]);
  const [ask, note] = [await button.boundingBox(), await frame.locator("#oui-toast").boundingBox()];
  assert.ok(note.y + note.height <= ask.y || note.y >= ask.y + ask.height, "the note leaves the button in view");
  const [text, back] = await frame.locator("#oui-toast").evaluate((e) => [getComputedStyle(e).color, getComputedStyle(e).backgroundColor]);
  assert.notEqual(text, back);
  await close();
});

test("icons the components draw themselves are included", async () => {
  const source = 'root = Col([Timer($left, "Rest"), Code("1", "js"), Checkbox($ok, "Done"), Flashcard("a", "b")])\n$left = 60\n$ok = true';
  const { page, frame, close } = await openInFrame(browser, await toHtml(source), VIEWS.phone);
  await frame.getByRole("button", { name: "Start" }).tap();
  await frame.getByRole("button", { name: "Pause" }).waitFor();
  await frame.evaluate(() => (document.execCommand = () => true));
  await frame.getByRole("button", { name: "Copy" }).first().tap();
  await page.waitForTimeout(300);
  assert.deepEqual(await frame.evaluate(() => [...window.__oui.icons]), []);
  await close();
});

test("a widget contacts nobody the program does not name", async () => {
  const source = 'Text("a")\nImage("https://example.com/a.png", "A")';
  const [quiet] = await runInFrame(browser, await toHtml(source), { views: { phone: VIEWS.phone } });
  assert.match(quiet.errors.join(), /example\.com/);
  const [named] = await runInFrame(browser, await toHtml(source), { source, views: { phone: VIEWS.phone } });
  assert.deepEqual(named.errors, []);
});

test("a slider writes its unit the way people do", async () => {
  const units = ["$", "NT$", "%", "h", "months", "GB", " kg", "杯"];
  const { frame, close } = await openInFrame(browser, await toHtml(units.map((unit, i) => `$v${i} = 5\nSlider($v${i}, 0, 10, label: "L${i}", unit: "${unit}")`).join("\n")), VIEWS.desktop);
  await sees(frame, "L7");
  const shown = [...(await read(frame)).matchAll(/L\d\s+(.+)/g)].map((m) => m[1]);
  assert.deepEqual(shown, ["$5", "NT$5", "5%", "5h", "5 months", "5 GB", "5 kg", "5杯"]);
  await close();
});

test("a choice that starts as a number is read as a number", async () => {
  const { frame, close } = await openInFrame(browser, await toHtml('$n = 10\nSegmentedControl($n, [10, 20])\nText("sum " + ($n + 5))'), VIEWS.desktop);
  await sees(frame, "sum 15");
  await frame.getByText("20", { exact: true }).click();
  await sees(frame, "sum 25");
  await close();
});

test("a starting value may call a function, and Reset returns to it", async () => {
  const source = 'words = ["a", "b", "c", "d", "e", "f", "g", "h"]\n$order = @Shuffle(words)\n$day = @Today()\nText("order " + @Join($order, ""))\nText("day " + $day)\nButton("Sort", @Set($order, words))\nButton("Back", @Reset($order))';
  const { frame, close } = await openInFrame(browser, await toHtml(source), VIEWS.desktop);
  const order = async () => /order (\w{8})/.exec(await read(frame))[1];
  const first = await order();
  assert.equal([...first].sort().join(""), "abcdefgh");
  assert.match(await read(frame), /day 20\d\d-\d\d-\d\d/);
  await frame.getByRole("button", { name: "Sort" }).click();
  await sees(frame, "order abcdefgh");
  await frame.getByRole("button", { name: "Back" }).click();
  await sees(frame, `order ${first}`);
  await close();
});

test("a checklist keeps its checked items in a list", async () => {
  const source = '$done = ["Map"]\nCol(@Each(["Map", "Tent"], "i", Checkbox(@Includes($done, i), i)))\nText(@Count($done) + " of 2")\nButton("Clear", @Set($done, []))';
  const { frame, close } = await openInFrame(browser, await toHtml(source), VIEWS.phone);
  await sees(frame, "1 of 2");
  await frame.getByText("Tent").tap();
  await sees(frame, "2 of 2");
  await frame.getByText("Map").tap();
  await sees(frame, "1 of 2");
  await frame.getByRole("button", { name: "Clear" }).tap();
  await sees(frame, "0 of 2");
  assert.deepEqual(await frame.getByRole("checkbox").evaluateAll((all) => all.map((e) => e.getAttribute("aria-checked"))), ["false", "false"]);
  await close();
});

const LONDON = 'Map([MapMarker("Victoria and Albert Museum", 51.4966, -0.1722), MapMarker("Buckingham Palace", 51.5014, -0.1419), MapMarker("Tower of London", 51.5081, -0.0759), MapMarker("Royal Observatory Greenwich", 51.4769, -0.0005)], height: 340)';
for (const [what, source, least] of [["close together", example("tokyo"), 4], ["long, and next to the buttons", LONDON, 4]])
  test(`the names on a map can be read: ${what}`, async () => {
    const { page, frame, close } = await openInFrame(browser, await toHtml(source), VIEWS.phone);
    await frame.waitForFunction((n) => document.querySelectorAll(".iui-map-pin").length >= n, least);
    await page.waitForTimeout(1800); // The camera flies to the places.
    const { shown, wrong } = await frame.evaluate(() => {
      const area = (e) => e.getBoundingClientRect();
      const meet = (a, b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1;
      const all = [...document.querySelectorAll(".iui-map-marker")].map((m) => ({ pin: m.querySelector(".iui-map-pin"), name: m.querySelector(".iui-map-label") }));
      const names = all.map((m) => m.name).filter((n) => getComputedStyle(n).visibility === "visible");
      const others = [...names, ...all.map((m) => m.pin), ...document.querySelectorAll(".iui-map button, .maplibregl-ctrl-attrib")];
      const wrong = names.flatMap((n) => others.filter((o) => o !== n && meet(area(n), area(o))).map((o) => `${n.textContent} meets ${o.getAttribute("aria-label") || o.textContent}`));
      return { shown: names.length, wrong: [...wrong, ...names.filter((n) => n.scrollWidth > n.clientWidth + 1 || n.scrollHeight > n.clientHeight + 1).map((n) => `${n.textContent} is cut off`)] };
    });
    assert.deepEqual(wrong, []);
    assert.ok(shown >= least, `only ${shown} names show`);
    await close();
  });

test("without a connection the map page still shows its places and works", async () => {
  const { page, frame, errors, close } = await openInFrame(browser, await toHtml(example("route")), { ...VIEWS.phone, offline: true });
  await page.waitForTimeout(1500);
  await frame.getByText("Fuguijiao").last().tap();
  await sees(frame, "Short walk to the lighthouse at the northern tip of Taiwan.");
  assert.deepEqual(errors, []);
  await close();
});
