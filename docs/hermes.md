# How widgets fit Hermes

What Flip does for each Hermes app, and why.

## Size

- Hermes shows a widget in a frame that cannot load other files, so each HTML file carries its own runtime. The phone
  downloads the file each time a chat opens. So only the parts a program uses go in: about 150 KB compressed for a simple
  widget, 250 KB with a chart, 590 KB with a map.
- Hermes shows a file in the chat only when it lies inside the working directory of the session. Any other file appears as
  a card to open.
- The desktop and web apps grow a frame up to 1200 pixels and scroll what is taller. Their frames do not shrink, so a short
  widget keeps the extra space after a calendar has been open.

## The phone app

Hermes Mobile is not open source. The tests imitate it from what a test page recorded on a real Android phone. They do
not replace a look on the phone.

- The app gives a widget a window of its own. It resizes that window, which moves the chat, each time the height of the page
  changes. So the file holds the height that was measured when it was made. Later changes reach the app in one step, once the
  content has settled. A line or two less does not move it.
- Changes are instant there. Recordings showed the page blink whenever a CSS transition or animation started or ended, so
  they are off, except for confetti. Movement drawn by a script does not blink.
- The app gives a swipe to the chat unless it starts on something draggable. So the lists in menus and calendars are marked
  as draggable.

## Theme

Light or dark, the font and the border colour come from the Hermes theme. When it changes, the phone app restyles the widget
in place and the desktop app reloads it. Both keep what the user set. In the web app the widget starts over.

## Messages, links and video

- `@ToAssistant` and Form buttons send their message and the field values to the chat. Hermes accepts 500 characters. If the
  values do not fit, only the message is sent.
- The Android app reports a message as sent but drops it
  ([hermes-agent#171196](https://github.com/NousResearch/hermes-agent/issues/171196)). So in the phone apps a button also
  copies its message, ready to paste.
- The desktop and web apps do not let a widget open windows, so a link is copied there. In the phone app a tap tries to open
  the link. If the widget is still in front 1.2 seconds later, the link is copied instead.
- `YouTube` shows the picture of the video as a link, because the player of YouTube does not run inside Hermes. It stops with
  error 153 on the phone and stays black on the desktop.

## Maps and photos

These load when the widget opens, straight from the device: map tiles from OpenFreeMap (Esri as a fallback), routes from the
public OSRM demo server, photos from Wikipedia and Wikimedia Commons, video pictures from YouTube. Those services see the
IP address of the device and what is asked for. Without a connection the rest of the widget keeps working. All other widgets
make no requests, except an `Image` with a web address and an `HtmlView` that uses one. An `HtmlView` can load pictures from
anywhere, scripts only from jsDelivr, unpkg, cdnjs and esm.sh, and fonts only from Google Fonts.

Routes are car routes. They may use roads closed to motorcycles.

## Reading what was meant

The agent writes the program from memory, and habits from JavaScript and React slip in. Each error costs it another try, so
`lib/easy.mjs` puts right what can only mean one thing:

- arguments by name, `Math.round(x)`, `x.toFixed(1)`, `list.map(…)`, `x ** 2`, template strings, comments, `const`
- names in any language: `{年: 1, 複利: 5}` needs no quotes, and `×`, `÷` and `≥` count as signs
- a forgotten bracket, comma, `@`, `$` or `root`, and children without their list
- values such as `"200px"`, `"large"` or `"green"` where a number, `lg` or `success` belongs
- things that would fail in silence. `$total = $price * $n` would keep its first value. The `10` of a choice arrives as
  text, so `$n + 5` would be `105`. A field that is not named in A to Z would vanish, and leave its chart empty. A
  slider from 0 to 0.12 would not move in steps of 1. A loop inside another one with the same name would see the wrong
  item.

What can mean more than one thing is reported with its line instead.

A proper program stays as it is. A test compares every example before and after.

## Changes to OpenUI

[`dev/build.mjs`](../dev/build.mjs) packs the components of OpenUI into parts, so that a widget carries only those it uses.

- The packages contain usage reporting: an install script, which `.npmrc` turns off, and an optional report at run time, which
  the build removes. It fails if any of it is left.
- OpenUI reads names in A to Z only and skips other letters. Here a name may come from any language.
- A chart that finds nothing to draw in its rows says so in the try-out.
- A few details of the charts and the slider are corrected. See `corrections` in the same file. The build stops when an
  upgrade changes that code.
- Two large pieces have a small stand-in: zod, because a widget gets the descriptions of its arguments ready-made, and the
  Markdown engine behind the title of an option card.
- Widgets do not use Thesys Cloud and need no API key.
