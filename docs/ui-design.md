# The look of the platform

These files hold the design. They change how pages look and move, never what they say or do.

| File | What it does |
| --- | --- |
| `prototype/ui.css` | Colours per career group, layout, hover effects, page changes, dark and light. Loaded last on every platform page. |
| `prototype/ui.js` | Adds the pictures to page tops and cards, the light that follows the pointer, numbers that count up, words and cards that arrive while scrolling, the "Opening…" screen and the finish effect in labs. |
| `prototype/bridge.js` | The first page: the bridge, the light you slide along it, and the live panel of each of the five steps. |
| `prototype/art.js` | Loads the realistic object of each career and turns it with the pointer. |
| `prototype/art/` | The pictures. |

Base colours for light and dark are the variables at the top of `prototype/cpp-platform.css`.

## The idea

A learner carries a light across a bridge from "what I know" to "the career I want". The road joins just in front of the light, the lamps stay on behind it, and the city on the other side wakes up. The five stops are the five steps of `SkillBridgeGuide`. The light starts at the learner's own next step, worked out from progress saved in the browser.

## The pictures are our own

Every picture was modelled in code and rendered with Blender for SkillBridge. No stock photo, no picture from another website and no downloaded model is used. The sources are in `tools/art/`:

- `bridge.py` renders the bridge, `grade.py` adds mist and glow, `pack.py` writes `bridge-wide.bin`, `bridge-tall.bin` (phones) and a still for each.
- `objects.py` renders the objects, `stills.py` writes `<name>.webp` (small still) and `<name>-turn.webp` (20 views).

A `.bin` file starts with a small index, then the pictures from coarse to fine, so the bridge works before the download is complete. Two extra pictures (direction and distance of every point, own colour of every point) let the light under the pointer fall on the steel and the water move.

## Rules

- **Content stays in the content files.** Pictures are hidden from screen readers. The live panels use names and lessons that exist on the platform. Made-up numbers in them carry the word "Example".
- **Everyone can use the bridge:** drag, touch, tap a step, or use the arrow keys (it is a slider for the keyboard). The tour has a pause button and stops by itself after three rounds.
- **Nothing covers the bridge.** The live panel stands under the picture. In the career list only the row the learner scrolls to or clicks lights up.
- **Liquid glass is only for the live panel and the light that moves between the five steps.** It floats over the water, where there is something to see through it. The glass blurs and dims what is behind it so that text stays easy to read, and only its rim bends the picture. Chrome and Edge on a computer show the bent rim; phones, Safari and Firefox show plain frosted glass; with "reduce transparency" on, the panel is solid. Do not put glass on lessons, forms or long lists.
- **Pages arrive like a feed.** Words, cards and bars below the screen wait and appear when the learner scrolls down to them, every time (`feed()` in `ui.js`). They stay in the page for search and screen readers, and nothing waits with "reduce motion" on.
- **Colour groups:** software is orange, data and AI blue, security green, systems violet, creative pink, business amber.
- **Motion rests.** Pictures stop moving shortly after the pointer stops. With "reduce motion" on in the device settings, nothing moves by itself.
- **No WebGL, no problem.** The first page shows a still picture, the steps and the panel.
- **Light to load.** The page shows a small still first. The bridge pictures come after it, and only a few of them with data saver on. Turning views load when a learner points at an object. No outside library or font service.
- **A new sector** needs an object in `tools/art/objects.py` and its name in `art.js`, both with the same id as the sector. `scripts/test-sectors.cjs` checks that the pictures exist.
- **Spelling is British:** practise (to do), practice (the thing), personalised, recognise. Programming terms keep the spelling of the language, for example "undefined behavior" and `initialize`.
