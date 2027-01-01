# Pochoir

A graphic style for any website or app: huge stencilled words on walls of flat colour, drawings whose colour slips out from under their line, and a woven check around what matters most. *Pochoir* is French for stencil.

![Pochoir at a glance: a website with a giant stencilled title, a lamp, a chair and a book, a phone app, a table, cards, drawings, buttons, fields and the palette](docs/preview.png)

It suits any subject: a shop, a festival, a school, a tool, a portfolio. `index.html` shows every part, and two full pages show the range:

| Example | Kind of page |
|---|---|
| [`examples/choir.html`](examples/choir.html) | A showcase site: giant title, a drawn scene, dates, a sign-up form |
| [`examples/plants.html`](examples/plants.html) | An everyday app: lists, filters, messages, one narrow wall |

## Use it

```html
<link rel="stylesheet" href="pochoir.css">
<script src="pochoir.js" defer></script>
<header class="wall">
  <div class="in"><h1>Say it big</h1>
    <pochoir-art class="on-floor" name="cup" label="A cup"></pochoir-art></div>
  <div class="floor"></div>
</header>
```

The theme follows the device; force it with `data-theme="light"` or `"dark"` on `<html>`, or add a `data-theme-toggle` button.

| File | Role |
|---|---|
| `pochoir.css` | Single source of colours, fonts, shapes and components |
| `pochoir.js` | The drawing tool, eight models, and the theme button |
| `scripts/check.mjs` | Contrasts, and colours outside the palette |
| `docs/preview.html` | Source of the image above, captured at 1600 × 1060 |

## What makes it recognisable

1. **Stencilled words.** Very large capitals, a few words, on a wall of one flat colour.
2. **The slip.** Colour sits a few pixels off its ink line, in drawings as in buttons, choices and labels. On hover it moves back into register.
3. **The cloth.** A woven blue and red check frames the one thing that matters, or separates two sections.

Square corners, 3 px lines, no shadows, no gradients.

## Compose

- Alternate painted walls and plain ground. One red wall per page, usually the first. Apps keep a single narrow wall, for navigation.
- Walls (`wall`, plus `deep`, `tar`, `yellow`, `sky`) keep their colour in dark mode. Everything else follows the theme.
- One `btn main` per view. One `cloth-frame` per screen. Cloth never goes behind text.
- Yellow means "here": the chosen item, the key line, the main action. Do not use it for a mere warning.
- Titles of two to five words. Long text, figures in rows and labels stay in Barlow.

## Draw

```js
Pochoir.add('kite', 160, 150, p =>
  p.fill('M80 6L136 60 80 128 24 60z', 'red') + p.fill('M80 6L136 60H24z', 'yellow') + p.line('M80 6v122q-20 10 0 22'));
```

1. Reduce the subject to two to five plain shapes, seen from the front or the side.
2. `p.fill(path, colour)`: a flat colour, slipped by 5 under its line. Use 2 or 3 for small parts, 0 for a part that must not move.
3. `p.line(path)`: three to eight ink details. `p.solid(path)`: hair, holes, open mouths. `p.round(x, y, r)` gives a circle.
4. One part in `'cloth'` at most.
5. Draw from back to front. Objects stand on the bottom edge (y = 150), so they meet the floor or the plate.

Draw on a 160 × 150 grid. For a wide scene, draw at about the size it will have, so that lines stay near 3.5 px. The plate behind a drawing is never the colour of its largest part. Outside a wall, put drawings on a `plate`: ink lines disappear on a dark ground.

The eight drawings supplied are models, not mascots or an icon set. Draw your own subject.

## Optional

The style is complete without these. Each needs a reason in the subject.

- `tall-pick`: two to four big exclusive choices, in stretched letters.
- `hundred`: a share counted in squares.
- `wall panels`: joints between painted sheets, for a large quiet wall.

## Avoid

- Rounded corners, blurred shadows, photos beside drawings, thin grey lines.
- A slip on things that do nothing: cards and fields stay still.
- Stencil for sentences, or for anything under 18 px.
- A colour written in a page. Add it to `pochoir.css` with its `@contrast` pair, or do without.

## Where it does not fit

Long reading, very dense screens (trading, monitoring), luxury, mourning or medical subjects that need a quiet voice. The stencil font covers Latin only: pair it with another display face for other scripts.

## Before you ship

- [ ] `node scripts/check.mjs` exits with 0. It measures only the pairs declared with `@contrast`.
- [ ] Seen in light and dark, on desktop and at 390 px wide, with no overflow. Hover and keyboard focus looked at.
- [ ] The first screen has its stencilled words and its drawing, and the drawing is about your subject.

## Licence

[MIT](LICENSE): use, modify and sell anything, as long as the copyright notice and the licence stay with the files you copy. Keep `LICENSE` next to them.

The fonts, Saira Stencil One and Barlow, are not included. They load from Google Fonts and keep their own licence. Host them yourself if the site must not load anything from outside.
