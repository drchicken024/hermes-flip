---
name: flip
description: "Use when an answer suits interactive UI. Build a widget."
version: 0.5.1
author: DrChicken
license: MIT
---

# Flip

Answer with a small interactive widget in the chat: a calculator, chart, map, table, checklist, quiz or form.

Use it for numbers to play with, options to compare, places, dates, steps, trends and small forms. Plain facts, yes or no and
short explanations stay text. Only the Hermes desktop, web and phone apps show widgets.

## One command makes it

Run it in the working directory of the session, because the chat only shows files inside that directory:

```sh
node "${HERMES_SKILL_DIR}/flip.mjs" split-bill <<'END'
$bill = 84
$people = 3
Title("Split the bill", "lg")
Card([Slider($bill, 10, 300, label: "Bill", unit: "$"), Slider($people, 1, 10, label: "People")])
Card([Caption("Each of you pays"), Title(@Format($bill / $people, "currency"), "2xl")], "soft")
END
```

It tries the widget out at phone and desktop size and prints `::preview{file="…"}`. Put that line alone in your reply, with a
sentence or two around it. That is all: do not open the file or take a picture.

- `ERROR` names the line to correct. Send the program again.
- `LOOKS WRONG` names what is cut off, overlaps or is blank. Correct it.
- To change a widget later: `node "${HERMES_SKILL_DIR}/flip.mjs" split-bill --replace '<old text>' '<new text>'`.
- Only for a drawing with Svg or HtmlView: add `--shots` after the name, and look once at the picture it names.

## Language

One statement per line. A line without a name shows up on the page, from top to bottom. `name = …` is for what you use again.
`$x = 1` is state: inputs change it, and everything that reads it follows. Give arguments in order or by name, such as
`size: "sm"`. Strings take double quotes. Operators: `+ - * / % == != < > <= >= && || !` and `a ? b : c`. `rows[0].name` is one
value, `rows.price` the prices of all rows.

- Layout: Col(children, gap) · Row(children, gap, justify: "between", wrap: true) · Grid(children, columns, minChildWidth) ·
  Card(children, "outline"|"soft") · Carousel(children, itemWidth) · Popover(trigger, content) · Box(children, direction, gap,
  padding, background, radius) · Divider() · Spacer()
- Text: Title(text, "sm".."3xl") · Text(text, size, color, weight) · Caption(text) · Badge(text, color, icon) ·
  List(["…", ListItem(title, description, marker)], "bullet"|"number"|"none", timeline) · Markdown(text) · Quote(text, cite) ·
  Code(code, language) · Math(tex) · Link(text, url) · Icon(lucide name, size, color)
- Inputs: Slider($x, min, max, step, label, unit) · SegmentedControl($x, ["A", "B"], label: "Size") · Select($x, options, label) ·
  RadioGroup($x, options, label, "list"|"pills"|"cards"), where $x is the text of the chosen option · Checkbox($x, label) ·
  Input($x, label, "text"|"number") · TextArea($x, label) · DatePicker($x, label) · Timer($seconds, label) ·
  Form([inputs, Button])
- Buttons: Button(label, action, "solid"|"outline"|"soft"|"ghost", icon: "plus") · IconButton(icon, action, label) ·
  Pressable(children, action, selected). An action is @Set($x, value) · @Reset($x) · @ToAssistant("message") · @OpenUrl(url) or
  a list of them.
- Data: Table(["Plan", "Price"], [["Basic", 5], ["Pro", 9]]) · Chart("bar"|"line"|"area"|"pie"|"donut"|"scatter",
  [{year: "1", total: 5}], x: "year", series: ["total"], height: 200)
- Media: SearchImage(title of a Wikipedia article) · Image(url, alt) · YouTube(id) · Map([MapMarker(name, lat, lng,
  icon: "🗼")], route: true, selected: $name, height: 280)
- Play and drawing: Flashcard(front, back) · Celebration(condition) · Svg([Rect(x, y, width, height, fill, rx: 4), Circle(cx,
  cy, r, fill), Line(x1, y1, x2, y2, stroke, strokeWidth), Path(d, fill, stroke), SvgText(text, x, y, size, fill, "middle")],
  "0 0 300 200", label) · HtmlView(html, height)
- Functions: @Each(list, "i", Text(i.name)) · @Range(0, n) stops before n · @Round(x, n) · @Pow(x, n) · @Sum @Avg @Min
  @Max @Count(list) · @Sort(list, "field", "desc") · @Filter(list, "field", ">", x) · @Find(list, "field", x) ·
  @Includes(list, x) · @Toggle(list, x) · @Join(list, ", ") · @Clamp(x, min, max) · @Format(x,
  "number"|"currency"|"percent"|"compact", decimals, "EUR"), for a share @Format(100 * part / total, "percent") ·
  @Plural(n, "day") · @Today() · @AddDays(date, n) · @DaysBetween(a, b) · @FormatDate(date, "long")

Colors: ink muted faint surface info success warning danger purple pink chart1..chart6. A gap of 1 is 4 px; Col and Card need
none. `flip.mjs help` lists everything, `flip.mjs help Table Chart` explains some.

A checklist keeps the checked items in a list:

```
$done = []
Grid(@Each(["Passport", "Charger"], "i", CheckItem($done, i)), 2, 150)
Caption(@Count($done) + " of 2 packed")
```

## Keep in mind

- Design it like a page: the answer first, then what changes it. A quiz shows one question at a time.
- Say in a Caption where facts come from. Never invent an image address, a video id, coordinates or data.
- Stay below 1200 px, about 20 rows. Show one section of a longer list at a time, picked with a SegmentedControl. Elsewhere
  change numbers rather than the number of rows, so the height stays the same.
- Map, SearchImage and YouTube ask public servers when the widget opens: keep private addresses out.
- @ToAssistant arrives as a user message with the values of the inputs as JSON. The phone app may lose it. The widget copies
  the text as well, so ask the user to paste it. Links are copied on the desktop, so repeat an important one in your reply.
