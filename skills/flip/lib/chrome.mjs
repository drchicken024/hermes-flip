// Tries a widget out before anyone sees it: opens it in the Google Chrome of this computer, in the background, as wide as on
// a phone and on a desktop, and says what went wrong or looks wrong. Talks to Chrome directly, so it needs no package.
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const PLACES = {
  darwin: ["Google Chrome", "Chromium", "Microsoft Edge", "Brave Browser"].flatMap((name) => ["/Applications", join(homedir(), "Applications")].map((dir) => join(dir, `${name}.app/Contents/MacOS/${name}`))),
  linux: ["google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "microsoft-edge", "brave-browser"].flatMap((name) => ["/usr/bin", "/usr/local/bin", "/snap/bin"].map((dir) => join(dir, name))),
  win32: ["Google/Chrome/Application/chrome.exe", "Microsoft/Edge/Application/msedge.exe"].flatMap((path) => [process.env.ProgramFiles, process.env["ProgramFiles(x86)"], process.env.LOCALAPPDATA].filter(Boolean).map((dir) => join(dir, path))),
};
export const findChrome = () => [process.env.FLIP_CHROME, process.env.AGENT_BROWSER_EXECUTABLE_PATH, ...(PLACES[process.platform] ?? [])].find((path) => path && existsSync(path));

/**
 * Starts Chrome with an empty profile of its own, and closes it when `work` is done. Without site isolation, the page of an
 * HtmlView is drawn at the size of the emulated screen, and says when it fails.
 */
async function withChrome(path, work) {
  const profile = mkdtempSync(join(tmpdir(), "flip-"));
  const chrome = spawn(path, ["--headless=new", "--disable-site-isolation-trials", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--no-default-browser-check", "--disable-background-networking", "--disable-component-update", "--disable-sync", "--disable-extensions", "--password-store=basic", "--use-mock-keychain", "--mute-audio", "--hide-scrollbars", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows", "--disable-background-timer-throttling", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  const ended = new Promise((done) => chrome.once("exit", done));
  try {
    const address = await new Promise((done, fail) => {
      let heard = "";
      chrome.stderr.on("data", (data) => { heard += data; const found = /DevTools listening on (ws:\S+)/.exec(heard); if (found) done(found[1]); });
      chrome.once("error", fail);
      chrome.once("exit", () => fail(new Error("Chrome did not start")));
      setTimeout(() => fail(new Error("Chrome did not answer")), 15000).unref();
    });
    const socket = new WebSocket(address);
    await new Promise((done, fail) => { socket.onopen = done; socket.onerror = () => fail(new Error("Chrome did not answer")); });
    let count = 0;
    const waiting = new Map();
    const listeners = [];
    socket.onmessage = ({ data }) => {
      const { id, result, error, method, params, sessionId } = JSON.parse(data);
      if (id) error ? waiting.get(id)?.[1](new Error(error.message)) : waiting.get(id)?.[0](result);
      else for (const hear of listeners) hear(sessionId, method, params);
    };
    const send = (method, params = {}, sessionId) => new Promise((done, fail) => { waiting.set(++count, [done, fail]); socket.send(JSON.stringify({ id: count, method, params, sessionId })); });
    let clock;
    const tooLong = new Promise((_, fail) => (clock = setTimeout(() => fail(new Error("Chrome took too long")), 20000)));
    const result = await Promise.race([work({ send, listen: (hear) => listeners.push(hear), folder: profile }), tooLong]).finally(() => clearTimeout(clock));
    send("Browser.close").catch(() => {});
    return result;
  } finally {
    const late = setTimeout(() => chrome.kill("SIGKILL"), 1500);
    await ended;
    clearTimeout(late);
    rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
  }
}

const COLORS = "--foreground:#1f2328;--muted-foreground:#6b7280;--accent:#3b82f6;--border:#e5e7eb;--card:#ffffff";
const base = (font) => `:root{color-scheme:light;${COLORS}}html,body{margin:0;padding:0;background:transparent;color:var(--foreground,inherit);font-family:${font};}`;
/** What Hermes adds to the page: in the window of the phone app, and in the frame of the desktop and web apps. */
const AS_APP = `<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no"><style id="hermes-theme">${base("system-ui,sans-serif")}html{font-size:17px;-webkit-text-size-adjust:100%}</style><script>window.hermesBridge={postMessage(){}};window.hermes={maxLength:500,send:async()=>({ok:true})}</script>`;
const AS_FRAME = `<style>${base("-apple-system,sans-serif")}</style><script>window.hermes={maxLength:500,send:async()=>({ok:true})}</script>`;

/** Runs in the page once it has settled. Finds what a person would see at a glance. */
function inspect() {
  const root = document.getElementById("oui-root");
  const say = (el) => {
    const words = (el.innerText ?? el.textContent ?? "").trim() || el.getAttribute("aria-label") || el.tagName.toLowerCase();
    return words.replace(/\s+/g, " ").slice(0, 48);
  };
  const looks = []; // What is wrong, and by how many pixels where that matters.
  const wrong = (what, pixels) => looks.push([what, pixels]);
  const width = document.documentElement.clientWidth; // Not innerWidth, which grows with the content on a phone.
  const over = document.documentElement.scrollWidth - width;
  if (over > 1) {
    let widest;
    for (const el of root.querySelectorAll("*")) if (el.getBoundingClientRect().right > width + 1 && (!widest || widest.contains(el))) widest = el;
    wrong(`too wide at "${say(widest ?? root)}"`, over);
  }
  const cut = new Set();
  for (const el of root.querySelectorAll("*")) {
    if (el.closest("svg, .katex, [aria-hidden=true]") || ![...el.childNodes].some((n) => n.nodeType === 3 && n.data.trim())) continue;
    const range = document.createRange();
    range.selectNodeContents(el);
    const box = range.getBoundingClientRect();
    if (box.width < 2 || el.clientHeight === 1) continue; // Only there for screen readers.
    for (let up = el; up && up !== root; up = up.parentElement) {
      const style = getComputedStyle(up);
      if (/auto|scroll/.test(style.overflowX + style.overflowY) || style.webkitLineClamp !== "none" || style.transform !== "none") break;
      if (style.overflowX === "visible") continue;
      const frame = up.getBoundingClientRect();
      if (box.right > frame.right + 2 || box.left < frame.left - 2 || box.bottom > frame.bottom + 6 || box.top < frame.top - 6) cut.add(say(el));
      break;
    }
  }
  if (cut.size) wrong(`cut off: ${[...cut].slice(0, 4).map((t) => `"${t}"`).join(", ")}`);
  for (const drawing of root.querySelectorAll("svg[role=img]")) {
    const frame = drawing.getBoundingClientRect();
    const labels = [...drawing.querySelectorAll("text")].filter((t) => t.textContent.trim() && getComputedStyle(t).opacity !== "0").map((t) => [t.textContent.trim(), t.getBoundingClientRect()]);
    const outside = labels.filter(([, r]) => r.right > frame.right + 3 || r.left < frame.left - 3 || r.bottom > frame.bottom + 3 || r.top < frame.top - 3).map(([t]) => `"${t}"`);
    if (outside.length) wrong(`outside its drawing: ${outside.slice(0, 4).join(", ")}`);
    const small = labels.find(([t, r]) => /\w/.test(t) && r.height < 7);
    if (small) wrong(`too small to read in the drawing: "${small[0]}"`);
    outer: for (const [i, [a, p]] of labels.entries())
      for (const [b, q] of labels.slice(i + 1)) {
        const shared = Math.max(0, Math.min(p.right, q.right) - Math.max(p.left, q.left)) * Math.max(0, Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top));
        if (shared > 0.3 * Math.min(p.width * p.height, q.width * q.height)) { wrong(`"${a}" and "${b}" overlap in the drawing`); break outer; }
      }
  }
  const blank = [...new Set(root.innerText.match(/.*(?:\bNaN\b|\bundefined\b|\bInfinity\b|\[object Object\]|Invalid Date).*/g) ?? [])];
  if (blank.length) wrong(`a value is missing in ${blank.slice(0, 3).map((t) => `"${t.trim().slice(0, 48)}"`).join(", ")}`);
  for (const what of new Set([...window.__oui.looks].map((one) => one.what))) wrong(what); // What the components noticed themselves.
  const height = Math.ceil(document.body.getBoundingClientRect().height);
  if (height > (window.hermesBridge ? 1600 : 1250)) wrong("too tall, so the chat scrolls it inside its frame", height - 1200);
  return {
    looks,
    height,
    errors: window.__oui.errors.filter((e) => e.severity !== "warning").map((e) => `${e.statementId ?? "?"}: ${e.message}`),
    empty: root.innerText.trim() === "" && !root.querySelector("svg, img, canvas, iframe, input, button"),
    icons: [...window.__oui.icons],
    photos: [...root.querySelectorAll(".iui-image:has(.iui-image-empty)")].map((e) => e.getAttribute("aria-label")),
    broken: [...root.querySelectorAll('.openui-intelligent-photo[data-state="empty"]')].map((e) => e.getAttribute("aria-label") || "without a description"),
  };
}

/** Resolves when nothing has moved for a few frames. */
const settled = () => new Promise((done) => {
  let last, same = 0;
  const started = performance.now();
  const step = () => {
    const now = `${document.documentElement.scrollHeight} ${document.documentElement.scrollWidth}`;
    same = now === last && window.__oui?.ready ? same + 1 : 0;
    last = now;
    same > 5 || performance.now() - started > 3000 ? done(!!window.__oui?.ready) : requestAnimationFrame(step);
  };
  step();
});

/** Resolves when every photo has been found or given up on, or after 4 seconds. */
const photosFound = () => new Promise((done) => {
  const started = performance.now();
  const step = () => {
    const open = [...document.querySelectorAll(".openui-intelligent-photo")].some((e) => (e.classList.contains("iui-image") ? !e.firstElementChild : !e.dataset.state));
    open && performance.now() - started < 4000 ? setTimeout(step, 50) : done();
  };
  step();
});

/**
 * Opens the widget and returns { height, errors, looks, icons, photos, broken }: its height in the phone app, what
 * broke, what looks wrong and where, and which icons and photos do not exist. With `shots`, it also saves a picture of each view.
 */
export async function look(html, { chrome = findChrome(), online, shots, name = "widget" } = {}) {
  if (!chrome || typeof WebSocket === "undefined") return undefined;
  return withChrome(chrome, async ({ send, listen, folder }) => {
    if (shots) mkdirSync(shots, { recursive: true });
    const open = async (label, width, added, touch) => {
      const path = join(folder, `${label}.html`);
      writeFileSync(path, html.replace("<head>", () => `<head>${added}`));
      const { targetId } = await send("Target.createTarget", { url: "about:blank", newWindow: true }); // In a tab behind another one, nothing is drawn.
      const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
      const tell = (method, params) => send(method, params, sessionId);
      const ask = async (fn) => (await tell("Runtime.evaluate", { expression: `(${fn})()`, awaitPromise: true, returnByValue: true })).result.value;
      const size = (height) => tell("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: shots ? 2 : 1, mobile: !!touch });
      const errors = [];
      const frames = new Set(); // Where the scripts of an HtmlView run.
      const broken = new Set(); // What went wrong there. It is a remark, because it may only be missing on this computer, such as 3D.
      let loaded;
      const load = new Promise((done) => (loaded = done));
      listen((from, method, p) => {
        if (from !== sessionId) return;
        if (method === "Page.loadEventFired") loaded();
        if (method === "Runtime.executionContextCreated" && p.context.auxData?.frameId !== targetId) frames.add(p.context.id);
        if (method === "Runtime.exceptionThrown") {
          const { exception, text, executionContextId } = p.exceptionDetails;
          const what = (exception?.description ?? text).split("\n")[0];
          if (frames.has(executionContextId)) broken.add(`the page in HtmlView fails: ${what}`);
          else errors.push(what);
        }
        if (method === "Runtime.consoleAPICalled" && p.type === "error" && !frames.has(p.executionContextId)) errors.push(p.args.map((a) => a.value ?? a.description ?? "").join(" ").split("\n")[0].slice(0, 200));
      });
      await Promise.all([tell("Page.enable"), tell("Runtime.enable"), touch && tell("Emulation.setTouchEmulationEnabled", { enabled: true }), size(2400)]); // Tall, because photos further down only load when they come into view.
      await tell("Page.navigate", { url: pathToFileURL(path).href });
      await load;
      if (!errors.length && !(await ask(settled))) errors.push("the widget did not start");
      if (!errors.length) await ask(photosFound);
      const seen = await ask(inspect);
      if (shots && !errors.length) {
        await size(Math.min(4000, seen.height));
        await ask(settled);
        if (online) await new Promise((done) => setTimeout(done, 2500)); // The tiles of a map are still on their way.
        const { data } = await tell("Page.captureScreenshot", { format: "png" });
        writeFileSync(join(shots, `${name}-${label}.png`), Buffer.from(data, "base64"));
      }
      return { ...seen, label, errors: [...errors, ...seen.errors], looks: [...seen.looks, ...[...broken].map((what) => [what])] };
    };
    const all = await Promise.all([open("phone", 351, AS_APP, true), open("narrow", 328, AS_FRAME), open("desktop", 450, AS_FRAME), open("wide", 760, AS_FRAME)]);
    const [app] = all;
    const where = new Map();
    for (const { label, looks } of all)
      for (const [what, pixels] of looks) {
        const before = where.get(what) ?? { labels: [], most: 0 };
        where.set(what, { labels: [...before.labels, label], most: Math.max(before.most, pixels ?? 0) });
      }
    return {
      height: app.height,
      errors: [...new Set(all.flatMap((v) => [...v.errors, ...(v.empty ? ["nothing is shown"] : [])]))],
      looks: [...where].map(([what, { labels, most }]) => `${labels.length < all.length ? `${labels.join(" and ")}: ` : ""}${most ? `${most}px ` : ""}${what}`),
      icons: [...new Set(all.flatMap((v) => v.icons))],
      photos: [...new Set(all.flatMap((v) => v.photos))],
      broken: [...new Set(all.flatMap((v) => v.broken))],
    };
  });
}
