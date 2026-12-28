<picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/flip-dark.svg"><img src="docs/images/flip-light.svg" height="52" alt="Flip"></picture>

<picture><source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="docs/images/drchicken-dark-still.webp"><source media="(prefers-reduced-motion: reduce)" srcset="docs/images/drchicken-light-still.webp"><source media="(prefers-color-scheme: dark)" srcset="docs/images/drchicken-dark.webp"><img src="docs/images/drchicken-light.webp" height="84" alt="DrChicken, a chicken in a lab coat"></picture> hermes-flip by [DrChicken](https://github.com/drchicken024)

<br>

<picture>
  <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="docs/images/hero-dark-still.webp">
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/images/hero-light-still.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/hero-dark.webp">
  <img src="docs/images/hero-light.webp" width="100%" alt="Answers you can slide, tap and explore.">
</picture>

<br>

**Flip** lets your [Hermes](https://github.com/NousResearch/hermes-agent) agent answer with something you can use: a calculator, a map, a chart, a checklist. It appears right in the chat, on your computer and on your phone. It is light: one skill, one command, and nothing else to install.

[Install](#install) · [Lightweight](#lightweight) · [How it works](#how-it-works) · [Examples](#examples) · [Components](#components) · [Good to know](#good-to-know)

<br>

See it in one minute (turn the sound on):

https://github.com/user-attachments/assets/e7aca0dd-42eb-489e-9db2-916924fb0265

<br>

<p>
<picture>
  <source media="(max-width: 600px)" srcset="docs/images/show-phone.webp">
  <img src="docs/images/show.webp" width="100%" alt="Three answers in the chat: a marathon pace calculator with a slider, a piano that shows the chord you tap, and a road trip on a map with a photo of each stop.">
</picture>
</p>

## Install

```sh
hermes plugins install drchicken024/hermes-flip --enable
```

Start a new chat and ask for something with numbers, dates, places or steps. The agent decides when a widget helps.

There is nothing else to install. Flip runs on the [Node](https://nodejs.org) that comes with the Hermes desktop app, version
22 or newer. If Google Chrome, Edge, Brave or Chromium is on your computer, each widget is tried out before you see it.

Tested with Hermes 1.1.1 on macOS, and in its app on iPhone, iPad and Android.

## Lightweight

<p>
<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/images/tokens-phone-dark.webp">
  <source media="(max-width: 600px)" srcset="docs/images/tokens-phone-light.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/tokens-dark.webp">
  <img src="docs/images/tokens-light.webp" width="100%" alt="Bar chart. Tokens per startup: Flip 33, UI Cards 278, Atlas 364, GenUI 1,649. Tokens per widget use, instructions the agent reads: Flip 2,800, GenUI 5,300, UI Cards 5,600, Atlas 5,900.">
</picture>
</p>

33 tokens in a new chat. 2,800 tokens of instructions for a widget. One command, 9 MB, no packages. [How it was measured](dev/bench.md)

## How it works

The agent writes a short program in [OpenUI Lang](https://www.openui.com/docs/openui-lang). This is a complete one:

```js
$bill = 84
$people = 3
$tip = 15
Title("Split the bill", "lg")
Card([
  Slider($bill, 10, 300, label: "Bill", unit: "$"),
  Slider($people, 1, 10, label: "People"),
  Slider($tip, 0, 25, label: "Tip", unit: "%"),
])
each = $bill * (1 + $tip / 100) / $people
Card([Caption("Each of you pays"), Title(@Format(each, "currency"), "3xl")], "soft", gap: 1)
```

<p>
<picture>
  <source media="(max-width: 600px)" srcset="docs/images/split-phone.webp">
  <img src="docs/images/split.webp" width="100%" alt="The result: three sliders, and what each person pays.">
</picture>
</p>

One command does the rest, in about a second:

1. **Read.** It reads the program the way it was meant. A forgotten bracket or a function spelled as in JavaScript is put
   right, so the agent does not have to start over. A real mistake is named with its line.
2. **Try.** It opens the widget in the background, as wide as on a phone and on a desktop. It tells the agent when something
   fails, is cut off, overlaps or does not fit.
3. **Show.** It writes one HTML file with only the parts the widget uses, and the chat displays it. No server runs, and moving
   a slider needs no new message.

## Examples

<p>
<picture>
  <source media="(max-width: 600px)" srcset="docs/images/wall-phone.webp">
  <img src="docs/images/wall.webp" width="100%" alt="More widgets: savings, the solar system, a day in Tokyo, a color palette, a quiz, meeting times, a drum machine, a flashcard, and what air is made of.">
</picture>
</p>

Each widget on this page is a short program that you can read, change and try:

[What air is made of](examples/air.oui) · [Pour-over coffee](examples/coffee.oui) · [Drum machine](examples/drums.oui) · [Flashcard](examples/flash.oui) ·
[Meeting times](examples/meeting.oui) · [Moon phases](examples/moon.oui) · [Marathon pace](examples/pace.oui) · [Packing list](examples/packing.oui) ·
[Color palette](examples/palette.oui) · [Piano chords](examples/piano.oui) · [Phone plans](examples/plans.oui) · [Quiz](examples/quiz.oui) ·
[Coast drive](examples/route.oui) · [Savings](examples/savings.oui) · [Solar system](examples/solar.oui) · [Split the bill](examples/split.oui) ·
[A day in Tokyo](examples/tokyo.oui) · [Road trip](examples/trip.oui)

## Components

| For | Components |
|:---|:---|
| **Inputs** | Slider, Select, DatePicker, SegmentedControl, RadioGroup, Checkbox, Input, TextArea, Timer, Form |
| **Buttons** | Button, IconButton, Pressable |
| **Data** | Table, Chart (bar, line, area, pie, donut, scatter) |
| **Media** | Map with route, SearchImage, Image, YouTube, Icon |
| **Text** | Title, Text, Markdown, List, Badge, Quote, Code, Math, Caption, Label, Link |
| **Layout** | Row, Col, Grid, Box, Card, Carousel, Popover, Divider, Spacer |
| **Drawing** | Flashcard, Celebration, HtmlView, Svg (circles, lines, paths, text) |

They come from [OpenUI](https://github.com/thesysdev/openui), except the map and photo search. A small set of functions
covers sums, dates, money and lists. `node skills/flip/flip.mjs help` lists everything.

## Good to know

- **It works in the phone app.** Controls are finger-sized, lists scroll inside the chat, and the window keeps still. Tested
  on an iPhone, an iPad and an Android phone.
- **It is private.** There is no account, no API key and no tracking. Most widgets make no requests at all. Maps load from
  OpenFreeMap, Esri and OSRM, photos from Wikipedia, video pictures from YouTube, and an `Image` from its own address. A free
  drawing (`HtmlView`) can also load pictures, scripts from jsDelivr, unpkg, cdnjs or esm.sh, and fonts from Google.
- **It runs on your computer.** The agent runs one Node script, which starts Chrome in the background with an empty profile
  and closes it again. It saves each widget in `widgets/`, in the working folder of the chat. It downloads no packages. The
  script and what it uses are readable source.
- **The components are packed ahead.** `skills/flip/runtime/parts` holds minified code that only runs inside a widget. It is
  made by [`dev/build.mjs`](dev/build.mjs) from npm packages with fixed versions, and a test checks that a new build gives the
  same files. Their licences are in [`LICENSES.txt`](skills/flip/runtime/LICENSES.txt).
- **Links are copied on the desktop,** because Hermes does not let widgets open windows there.
- **Buttons that send a message** do not reach the agent from the Android app yet, a
  [known bug](https://github.com/NousResearch/hermes-agent/issues/171196). There the message is copied, ready to paste.

[How widgets fit Hermes](docs/hermes.md) has the details.

## Development

```sh
cd dev
npm ci          # only needed to change the runtime or to run the tests
npm run build
npm test
```

`node skills/flip/flip.mjs hello --shots shots < examples/split.oui` makes a widget and saves a picture at every width.

## Credits

The components and the renderer are [OpenUI](https://github.com/thesysdev/openui). The map and photo components are adapted
from [open-intelligent-ui](https://github.com/thesysdev/open-intelligent-ui). Both are MIT, by Thesys.

Flip is an independent project, not affiliated with Thesys or Nous Research. The Hermes name and logo belong to Nous
Research.

Maps in the pictures: © OpenStreetMap contributors, OpenMapTiles, OpenFreeMap.
Photo of the Golden Gate Bridge: [Choinowski](https://commons.wikimedia.org/wiki/File:Golden_Gate_Bridge_in_2012_as_seen_from_Battery_Spencer.jpg), CC0.

[MIT](LICENSE) © 2026 [DrChicken](https://github.com/drchicken024)
