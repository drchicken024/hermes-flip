import { Component, useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import "../node_modules/@openuidev/react-components/dist/styles/defaults.mjs";
import { Renderer, createLibrary } from "@openuidev/react-lang";
import { evaluate, parseExpression, tokenize } from "@openuidev/lang-core";
import { ThemeProvider } from "../node_modules/@openuidev/intelligent-ui-library/dist/components/ThemeProvider/ThemeProvider.mjs";
import { functions } from "../node_modules/@openuidev/intelligent-ui-library/dist/lib/functions/index.mjs";
import { setIcons } from "./icons.mjs";
import "./host.css";

const MAX_PROMPT = 500; // Hermes rejects longer widget messages instead of truncating them.

/** Read by flip.mjs when it tries a widget out. */
const report = (window.__oui = { errors: [], icons: new Set(), looks: new Set(), ready: false });

const inApp = document.documentElement.classList.contains("oui-app"); // Set by the first script in the file.
const inHermes = inApp || window.parent !== window;

// The phone app brings its own viewport settings, and a second tag would override them.
if (!document.querySelector("meta[name=viewport]")) {
  document.head.append(Object.assign(document.createElement("meta"), { name: "viewport", content: "width=device-width" }));
}

function hostMode() {
  // The Hermes frame sets color-scheme on :root; anything else falls back to the OS setting.
  const scheme = getComputedStyle(document.documentElement).colorScheme;
  if (scheme === "dark" || scheme === "light") return scheme;
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function hostTheme() {
  const root = getComputedStyle(document.documentElement);
  const read = (name) => root.getPropertyValue(name).trim();
  const theme = {};
  const font = getComputedStyle(document.body).fontFamily;
  if (read("--foreground") && font) theme.intelligentFont = font;
  if (read("--border")) theme.intelligentBorder = read("--border");
  return theme;
}

let tapY = 0;
addEventListener("pointerdown", (event) => (tapY = event.clientY), true);

/** Shows a short message next to the last tap: the window can be taller than the screen, so its edge may be out of sight. */
let toastTimer;
function toast(message, ms = 2600) {
  let el = document.getElementById("oui-toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "oui-toast";
    el.setAttribute("role", "status");
    document.body.appendChild(el);
  }
  el.textContent = message;
  const height = el.offsetHeight;
  const below = tapY + 30;
  el.style.top = `${below + height <= innerHeight - 8 ? below : Math.max(8, tapY - 30 - height)}px`;
  el.dataset.show = "1";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(hideToast, ms);
}
const hideToast = () => delete document.getElementById("oui-toast")?.dataset.show;

/** navigator.clipboard is not available inside Hermes, on the phone or the desktop. The older command is. */
function copyText(text) {
  const before = document.activeElement;
  const area = document.createElement("textarea");
  area.value = text;
  area.readOnly = true; // Keeps the phone's keyboard closed.
  area.style.cssText = `position:fixed;top:${tapY}px;opacity:0`;
  document.body.appendChild(area);
  area.focus({ preventScroll: true });
  area.setSelectionRange(0, text.length);
  const copied = document.execCommand("copy");
  area.remove();
  before?.focus?.({ preventScroll: true });
  return copied;
}
if (inHermes) {
  const writeText = async (text) => {
    if (!copyText(String(text))) throw new Error("copying is blocked");
  };
  Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
}

/** Field values from the form state, without the library's bookkeeping. */
function plainValues(state) {
  const out = {};
  const visit = (obj) => {
    for (const [key, value] of Object.entries(obj ?? {})) {
      if (value && typeof value === "object" && "value" in value) out[key.replace(/^\$/, "")] = value.value;
      else if (key.startsWith("$")) out[key.slice(1)] = value;
      else if (value && typeof value === "object" && !Array.isArray(value)) visit(value);
    }
  };
  visit(state);
  return out;
}

async function sendToChat(event) {
  const message = event.humanFriendlyMessage || "";
  const values = plainValues(event.formState);
  const context = event.params?.context;
  const extra = { ...(Object.keys(values).length ? { values } : {}), ...(context != null ? { context } : {}) };
  let prompt = message;
  if (Object.keys(extra).length) prompt += `\n${JSON.stringify(extra)}`;
  if (prompt.length > MAX_PROMPT) prompt = message.slice(0, MAX_PROMPT);
  if (!window.hermes?.send) return toast("This button only works inside a Hermes chat");
  // The phone app says a message was sent and then drops it (NousResearch/hermes-agent#171196), so it is copied as well.
  const copied = inApp && copyText(prompt);
  const ack = await window.hermes.send(prompt);
  if (copied) return toast("Sent and copied. If no answer comes, paste it in the chat.", 6000);
  toast(ack?.ok ? "Sent" : "Not sent. Please try again");
}

function onAction(event) {
  if (event.type === "continue_conversation") return void sendToChat(event);
  if (event.type === "open_url") openLink(String(event.params?.url ?? ""));
}

/**
 * Opens a link. The frames of the desktop and web apps cannot open windows, so there it is copied. In the phone app the
 * widget is a page of its own, whose links the app may hand to the browser: try that, and copy the link if this page is
 * still in front a moment later.
 */
let opening = false;
function openLink(url) {
  if (!inHermes) return void window.open(url, "_blank", "noopener");
  const copy = () => toast(copyText(url) ? "Link copied. Paste it into your browser" : url);
  if (!inApp) return copy();
  if (opening) return;
  opening = true;
  let left = false;
  const leave = () => {
    left = true;
    hideToast();
  };
  addEventListener("blur", leave);
  document.addEventListener("visibilitychange", leave);
  toast("Opening…");
  location.href = url;
  setTimeout(() => window.stop(), 100); // Should the app load the link in place of the widget, call that off.
  setTimeout(() => {
    opening = false;
    removeEventListener("blur", leave);
    document.removeEventListener("visibilitychange", leave);
    if (!left) copy();
  }, 1200);
}

document.addEventListener(
  "click",
  (event) => {
    const link = event.target.closest?.('a[href^="http"]');
    if (!link || !inHermes) return;
    event.preventDefault();
    openLink(link.href);
  },
  true,
);

/**
 * The phone app gives a widget a window of its own and resizes it, moving the chat, each time the height of <html>
 * changes. So in the app that height is set here: in one step, once the content has settled. Returns a function that
 * sets it at once.
 */
function holdHeight() {
  const page = document.documentElement;
  const measure = () => document.body.getBoundingClientRect().height;
  let held = parseFloat(page.style.height) || 0; // Measured when the widget was built, and set before the first paint.
  let waiting = false;
  const set = () => {
    const height = Math.ceil(measure());
    // A line or two less leaves the window alone: text can wrap back and forth while a slider moves.
    if (!height || (height <= held && height > held - 64)) return;
    held = height;
    page.style.height = `${height}px`;
  };
  // Settled means the same height for 6 frames in a row, so an animation counts as one change.
  const settle = (last, still) => {
    const height = measure();
    const frames = height === last ? still + 1 : 0;
    if (frames < 6) return void requestAnimationFrame(() => settle(height, frames));
    waiting = false;
    set();
  };
  new ResizeObserver(() => {
    if (waiting) return;
    waiting = true;
    settle();
  }).observe(document.body);
  return set;
}

/** Menus and calendars float above the page, so a short frame would cut them off: grow it while one is open. */
function makeRoomForMenus(setHeight) {
  let growing = false;
  let settle;
  // Radix closes a Select on window resize, which growing the frame causes. Swallow those events and
  // send a scroll instead: it makes the menu reposition without closing.
  addEventListener(
    "resize",
    (event) => {
      if (!growing) return;
      event.stopImmediatePropagation();
      dispatchEvent(new Event("scroll"));
      clearTimeout(settle);
      settle = setTimeout(() => (growing = false), 400);
    },
    true,
  );
  const fit = () => {
    let bottom = 0;
    for (const el of document.body.children) {
      if (el.tagName !== "DIV" || el.id.startsWith("oui-")) continue;
      let box = el.getBoundingClientRect();
      if (!box.height) continue;
      // A layer over the whole window, such as confetti or an expanded map, already has the room it needs.
      const covers = [box.top, box.left, box.width - innerWidth, box.height - innerHeight].every((n) => Math.abs(n) <= 1);
      if (covers && getComputedStyle(el).position === "fixed") continue;
      const calendar = el.classList.contains("openui-date-picker-content");
      // It opens past the edge when its field sits in a narrow column, as on a phone.
      if (calendar && (box.left < 0 || box.right > innerWidth)) {
        const shift = parseFloat(el.style.marginLeft || 0) + (box.left < 0 ? -box.left : Math.max(innerWidth - box.right, -box.left));
        el.style.marginLeft = `${shift}px`;
        box = el.getBoundingClientRect();
      }
      // A menu is cut to the room it gets, so ask for what it hides, up to about ten options. The calendar never is: the
      // month and year lists inside it scroll by design.
      const hidden = calendar ? 0 : [el, ...el.querySelectorAll("*")].reduce((most, n) => Math.max(most, n.scrollHeight - n.clientHeight), 0);
      const height = Math.max(box.height, Math.min(box.height + hidden, 360));
      const trigger = document.querySelector('#oui-root [aria-expanded="true"]')?.getBoundingClientRect();
      bottom = Math.max(bottom, (trigger?.bottom ?? box.top) + height + 16);
    }
    // Compared with the content, not the window, which may already have grown for this same menu.
    growing = bottom > document.getElementById("oui-root").getBoundingClientRect().bottom;
    document.body.style.minHeight = growing ? `${Math.ceil(bottom)}px` : "";
    setHeight?.();
  };
  new MutationObserver(() => requestAnimationFrame(fit)).observe(document.body, { childList: true });
}

class Boundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error) {
    report.errors.push({ code: "render-crash", message: String(error?.message ?? error) });
  }
  render() {
    return this.state.error ? <p role="alert">This view could not be shown.</p> : this.props.children;
  }
}

/**
 * What the user set, kept while Hermes reloads the frame for a theme change. The frame has no storage, but its name
 * survives a reload. The web app builds a new frame instead, so there the widget starts over. The phone app changes the
 * theme without a reload.
 */
function savedState(program) {
  try {
    const saved = JSON.parse(window.name);
    return saved.program === program ? saved.state : undefined;
  } catch {
    return undefined;
  }
}

/** The host's light or dark mode, font and border. The phone app changes them by rewriting its style element. */
function useHostLook() {
  const read = () => ({ mode: hostMode(), theme: hostTheme() });
  const [look, setLook] = useState(read);
  useEffect(() => {
    const style = document.getElementById("hermes-theme");
    if (!style) return;
    const watch = new MutationObserver(() => setLook(read()));
    watch.observe(style, { childList: true, characterData: true, subtree: true });
    return () => watch.disconnect();
  }, []);
  return look;
}

function App({ program, source, library, initialState }) {
  const { mode, theme } = useHostLook();
  return (
    <ThemeProvider mode={mode} lightTheme={theme} darkTheme={theme}>
      <Renderer
        response={source}
        library={library}
        onAction={onAction}
        initialState={initialState}
        onStateUpdate={(state) => (window.name = JSON.stringify({ program, state }))}
        onError={(errors) => {
          report.errors = errors.map(({ code, message, statementId, severity }) => ({ code, message, statementId, severity }));
        }}
      />
    </ThemeProvider>
  );
}

/** The language leaves a starting value such as $day = @Today() empty. It is worked out here and put into the program. */
function withStartingValues(program, library, schema) {
  const known = Object.entries(schema.functions).map(([name, description]) => [name, { ...description, fn: library.functions[name].fn }]);
  const context = { functions: Object.fromEntries(known), getState: () => null, resolveRef: () => null };
  return program.replace(/^(\$[^\s=]+) = (.*@[A-Z].*)$/gm, (line, name, code) => {
    const value = evaluate(parseExpression(tokenize(code)), context);
    return value == null ? line : `${name} = ${JSON.stringify(value)}`;
  });
}

/** The page calls this with the components its program uses, what arguments they take, and the drawings of its icons. */
export function start({ components, schema, icons }) {
  setIcons(icons);
  const library = createLibrary({ root: "Col", components, functions });
  library.toJSONSchema = () => schema;
  makeRoomForMenus(inApp ? holdHeight() : undefined);
  const program = JSON.parse(document.getElementById("oui-program").textContent);
  // Drawn at once, before the page counts as loaded: an app that measures a page at that moment would find it empty.
  const root = createRoot(document.getElementById("oui-root"));
  flushSync(() =>
    root.render(
      <Boundary>
        <App program={program} source={withStartingValues(program, library, schema)} library={library} initialState={savedState(program)} />
      </Boundary>,
    ),
  );
  requestAnimationFrame(() => requestAnimationFrame(() => (report.ready = true)));
}
