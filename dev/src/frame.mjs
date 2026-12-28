// Runs a widget the way Hermes shows it, in each place it can appear:
//   app:     the phone app. The widget is the whole page of a window of its own, and the app resizes that window to the
//            height of <html>. The app is not open source; this follows what a test page recorded on a real phone.
//   web:     the web app, which puts a srcdoc iframe inside a second frame served with its own policy
//   desktop: a srcdoc iframe in the app window
// The two iframe hosts add the theme first and the size and send scripts before </body> (inline-preview-directive.tsx in
// hermes-agent).
import { readFileSync } from "node:fs";
import { chromium } from "playwright-core";

const HOST = "http://widget-host.test/";
const SHELL = readFileSync(new URL("./webapp-shell.html", import.meta.url), "utf8");
const SHELL_POLICY = "default-src 'none'; script-src * data: blob: 'unsafe-inline' 'unsafe-eval' 'wasm-unsafe-eval'; style-src * data: 'unsafe-inline'; img-src * data: blob:; font-src * data:; media-src * data: blob:; connect-src * data: blob:; worker-src * data: blob:; frame-src * data: blob: about:; object-src 'none'; base-uri * about:; frame-ancestors 'self'; sandbox allow-scripts; form-action 'none'";

const THEMES = {
  light: { "--foreground": "#1f2328", "--muted-foreground": "#6b7280", "--accent": "#3b82f6", "--border": "#e5e7eb", "--card": "#ffffff", page: "#ffffff" },
  dark: { "--foreground": "#e6e6e6", "--muted-foreground": "#9ca3af", "--accent": "#60a5fa", "--border": "#33363b", "--card": "#1e1f22", page: "#17181a" },
};

/** The views every widget is checked in. The web one is the narrowest column a 360px screen leaves. */
export const VIEWS = {
  phone: { host: "app", mode: "light", width: 351 },
  "phone-dark": { host: "app", mode: "dark", width: 351 },
  web: { host: "web", mode: "dark", width: 328 },
  desktop: { host: "desktop", mode: "dark", width: 450 },
  wide: { host: "desktop", mode: "light", width: 760 },
};

const vars = (mode) => Object.entries(THEMES[mode]).filter(([k]) => k.startsWith("--")).map(([k, v]) => `${k}:${v}`).join(";");

function prelude(mode) {
  return (
    `<style>:root{color-scheme:${mode};${vars(mode)}}` +
    `html,body{margin:0;padding:0;background:transparent;color:var(--foreground,inherit);font-family:-apple-system,sans-serif;}</style>`
  );
}

const HOST_SCRIPT = `<script>(function(){
  var last=0;function post(){var h=Math.max(document.documentElement.scrollHeight,document.body?document.body.scrollHeight:0);
    if(Math.abs(h-last)>1){last=h;parent.postMessage({type:"size",height:h},"*")}}
  var ro=new ResizeObserver(post);ro.observe(document.documentElement);if(document.body)ro.observe(document.body);
  addEventListener("load",post);post();
  window.hermes={maxLength:500,send:function(p){parent.postMessage({type:"send",prompt:p},"*");return Promise.resolve({ok:true})}};
})()</script>`;

/** The style the phone app keeps in the page and rewrites when the theme changes. */
export const appTheme = (mode) =>
  `:root{color-scheme:${mode};${vars(mode)}}html,body{margin:0;padding:0;background:transparent;color:var(--foreground,inherit);font-family:system-ui,sans-serif;}html{font-size:17px;-webkit-text-size-adjust:100%}`;

const APP_SCRIPT = `<script>(() => {
  let last = "", ready = false;
  const post = () => {
    const page = document.documentElement;
    const size = JSON.stringify({ type: "size", height: Math.ceil(page.getBoundingClientRect().height), width: innerWidth, contentWidth: page.scrollWidth, ready });
    if (size !== last) hermesBridge.postMessage((last = size));
  };
  const sizes = new ResizeObserver(post);
  sizes.observe(document.documentElement);
  addEventListener("DOMContentLoaded", () => sizes.observe(document.body));
  addEventListener("resize", post);
  addEventListener("load", () => document.fonts.ready.then(() => setTimeout(() => { ready = true; post(); })));
  // The app gives a swipe to the chat unless it starts on something draggable, which it recognises by these styles.
  const draggable = (el) => !!el && (/^(grab|grabbing|move|all-scroll)$/.test(getComputedStyle(el).cursor) || getComputedStyle(el).touchAction === "none" || el.type === "range" || draggable(el.parentElement));
  addEventListener("touchstart", (e) => (window.keptFromChat = draggable(e.target)), true);
  window.__hermesTheme = (css) => { document.getElementById("hermes-theme").textContent = css; post(); };
  window.sent = [];
  window.hermes = { maxLength: 500, send: (prompt) => { window.sent.push(prompt); return Promise.resolve({ ok: true }); } };
})()</script>`;

function withAppChrome(html, mode) {
  const viewport = "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no";
  return html.replace("<head>", () => `<head><meta name="viewport" content="${viewport}"><style id="hermes-theme">${appTheme(mode)}</style>${APP_SCRIPT}`);
}

export function withHostChrome(html, mode) {
  const close = /<\/body\s*>/i.exec(html);
  return prelude(mode) + (close ? html.slice(0, close.index) + HOST_SCRIPT + html.slice(close.index) : html + HOST_SCRIPT);
}

const page = (host, mode, width) => `<!doctype html><meta name="viewport" content="width=device-width"><body style="margin:16px;background:${THEMES[mode].page}">
<iframe id="w" sandbox="allow-scripts" ${host === "web" ? 'src="/assets/webapp-preview.html"' : ""} style="border:0;width:${width}px;height:280px;transition:height .2s;color-scheme:${mode}"></iframe>
<script>
window.sent = [];
const w = document.getElementById("w");
addEventListener("message", (e) => {
  if (e.data.type === "size") w.style.height = Math.min(1200, Math.max(120, e.data.height)) + "px";
  if (e.data.type === "send") window.sent.push(e.data.prompt);
});
const loaded = new Promise((done) => (${host === "web"} ? w.addEventListener("load", done, { once: true }) : done()));
window.show = async (html) => {
  await loaded;
  if (${host === "web"}) w.contentWindow.postMessage({ type: "hermes-preview-document", html, scripts: true }, "*");
  else w.srcdoc = html;
};
</script></body>`;

/** Without site isolation, the page of an HtmlView is drawn at the size of the emulated screen. */
export const launch = () => chromium.launch({ channel: "chrome", headless: true, args: ["--disable-site-isolation-trials"] });

/** Loads the widget, or reloads it in the same frame, and waits until it has drawn. */
export async function show(tab, html, mode) {
  await tab.widget?.evaluate(() => (window.__stale = true)).catch(() => {});
  await tab.evaluate((doc) => void window.show(doc), withHostChrome(html, mode));
  const deadline = Date.now() + 20000;
  while (Date.now() < deadline) {
    for (const frame of tab.frames().slice(1)) {
      if (await frame.evaluate(() => !window.__stale && !!window.__oui?.ready).catch(() => false)) return (tab.widget = frame);
    }
    await tab.waitForTimeout(20);
  }
  throw new Error("the widget did not start");
}

function watch(tab) {
  const errors = [];
  const requests = [];
  tab.on("pageerror", (e) => errors.push(e.message));
  // A photo or map server that does not answer is not the program's mistake; the widget shows its own fallback.
  tab.on("console", (m) => m.type() === "error" && !/^Failed to load resource/.test(m.text()) && errors.push(m.text()));
  tab.on("request", (r) => /^(https?|wss?):/.test(r.url()) && !r.url().startsWith(HOST) && requests.push(r.url()));
  return { errors, requests };
}

/** Headless Chrome copies to the Mac's real clipboard, so checks get a stand-in. window.copied holds what it was given. */
const leaveClipboardAlone = (context) =>
  context.addInitScript(() => {
    document.execCommand = (command) => ((window.copied = [command, document.activeElement?.value]), true);
  });

async function openInApp(browser, html, { mode, width, offline, links }) {
  const context = await browser.newContext({ viewport: { width, height: 280 }, colorScheme: mode, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  await leaveClipboardAlone(context);
  const tab = await context.newPage();
  const seen = watch(tab);
  if (offline) await tab.route((url) => !url.href.startsWith(HOST), (route) => route.abort());
  // The page is see-through; behind it is the chat.
  const [r, g, b] = THEMES[mode].page.match(/\w\w/g).map((hex) => parseInt(hex, 16));
  await (await context.newCDPSession(tab)).send("Emulation.setDefaultBackgroundColorOverride", { color: { r, g, b, a: 1 } });
  const resizes = [];
  let height = 280;
  let busy = false;
  await tab.exposeFunction("__native", async (message) => {
    height = Math.max(1, JSON.parse(message).height);
    if (busy) return;
    busy = true;
    try {
      while (tab.viewportSize().height !== height) {
        resizes.push(height);
        await tab.setViewportSize({ width, height });
      }
    } catch {} // The page was closed.
    busy = false;
  });
  await tab.addInitScript(() => void (window.hermesBridge = { postMessage: (m) => window.__native(m), addEventListener() {}, removeEventListener() {} }));
  await tab.route(`${HOST}**`, (route) => route.fulfill({ contentType: "text/html; charset=utf-8", body: withAppChrome(html, mode) }));
  // What the app does with a link is not known, so a test names the case: it opens in the "browser", is "blocked", or
  // loads "inside" the window, in place of the widget.
  const followed = [];
  await tab.route((url) => !url.href.startsWith(HOST), async (route) => {
    const request = route.request();
    if (!request.isNavigationRequest() || request.frame() !== tab.mainFrame()) return route.fallback();
    followed.push(request.url());
    if (links === "inside") {
      await tab.waitForTimeout(400);
      return route.fulfill({ contentType: "text/html", body: "Another page" }).catch(() => {}); // Called off in time.
    }
    await route.abort("aborted");
    if (links === "browser") await tab.evaluate(() => void setTimeout(() => window.dispatchEvent(new Event("blur")), 200));
  });
  const started = Date.now();
  await tab.goto(HOST);
  await tab.waitForFunction(() => window.__oui?.ready);
  return { page: tab, frame: tab.mainFrame(), ...seen, resizes, followed, readyMs: Date.now() - started, close: () => context.close() };
}

export async function openInFrame(browser, html, { host = "desktop", mode = "light", width = 760, offline = false, links = "blocked" } = {}) {
  if (host === "app") return openInApp(browser, html, { mode, width, offline, links });
  const context = await browser.newContext({
    viewport: { width: width + 32, height: 800 },
    colorScheme: mode,
    ...(host === "web" ? { isMobile: true, hasTouch: true } : {}),
  });
  await leaveClipboardAlone(context);
  const tab = await context.newPage();
  const seen = watch(tab);
  if (offline) await tab.route((url) => !url.href.startsWith(HOST), (route) => route.abort());
  await tab.route(`${HOST}**`, (route) =>
    route.fulfill(
      new URL(route.request().url()).pathname === "/"
        ? { contentType: "text/html", body: page(host, mode, width) }
        : { contentType: "text/html", body: SHELL, headers: { "Content-Security-Policy": SHELL_POLICY } },
    ),
  );
  await tab.goto(HOST);
  const started = Date.now();
  const frame = await show(tab, html, mode);
  return { page: tab, frame, ...seen, readyMs: Date.now() - started, close: () => context.close() };
}

/** What the program itself or a component it uses may contact. */
function allowedHosts(source) {
  const hosts = [...source.matchAll(/https?:\/\/([^/"\s\\]+)/g)].map((m) => m[1]);
  if (/\bMap\(/.test(source)) hosts.push("tiles.openfreemap.org", "router.project-osrm.org", "server.arcgisonline.com");
  if (/\bSearchImage\(/.test(source)) hosts.push("en.wikipedia.org", "commons.wikimedia.org", "upload.wikimedia.org", "thumb.wikimedia.org");
  if (/\bYouTube\(/.test(source)) hosts.push("i.ytimg.com");
  return hosts;
}

/** Opens the widget in every view at once, and returns what went wrong in each. */
export async function runInFrame(browser, html, { source = "", views = VIEWS } = {}) {
  const hosts = allowedHosts(source);
  return Promise.all(
    Object.entries(views).map(async ([label, options]) => {
      const { page: tab, frame, errors, requests, close } = await openInFrame(browser, html, options);
      await tab.waitForTimeout(hosts.length ? 3500 : 500);
      const info = await frame.evaluate(() => ({
        errors: window.__oui.errors.filter((e) => e.severity !== "warning").map((e) => `${e.statementId ?? "?"}: ${e.message}`),
        empty: document.getElementById("oui-root").innerText.trim() === "",
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      }));
      await close();
      const all = [...errors, ...info.errors];
      if (info.empty) all.push("nothing is shown");
      if (info.overflow > 1) all.push(`content is ${info.overflow}px wider than the frame`);
      const unnamed = new Set(requests.map((url) => new URL(url).host).filter((h) => !hosts.some((ok) => h === ok || h.endsWith(`.${ok}`))));
      if (unnamed.size) all.push(`contacts hosts the program does not name: ${[...unnamed].join(", ")}`);
      return { label, errors: all };
    }),
  );
}
