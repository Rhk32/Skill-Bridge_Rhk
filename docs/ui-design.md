# The look of the platform

These files hold the design. They change how pages look and move, never what they say or do.

| File | What it does |
| --- | --- |
| `prototype/ui.css` | Colours per career group, layout, hover effects, page changes, dark and light. Loaded last on every platform page. |
| `prototype/ui.js` | Adds the pictures to page tops and cards, the light that follows the pointer, numbers that count up, words and cards that arrive while scrolling, the "Opening…" screen and the finish effect in labs. |
| `prototype/bridge.js` | The first page: the bridge, the light you slide along it, and the live panel of each of the five steps. |
| `prototype/art.js` | Loads the realistic object of each career. It revolves while the pointer or finger is on it and rolls back softly to its start. |
| `prototype/scenes.js` | The view of the bridge above each page (the light follows the pointer) and the way from one menu page to the next by scrolling on. |
| `prototype/art/` | The pictures. |

Base colours for light and dark are the variables at the top of `prototype/cpp-platform.css`.

## The idea

A learner carries a light across a bridge from "what I know" to "the career I want". The road joins just in front of the light, the lamps stay on behind it, and northern lights move slowly in the sky. The city on the other side sleeps in the dark until the light stands at the fifth step; then its windows light up one after another. The five stops are the five steps of `SkillBridgeGuide`. The light starts at the learner's own next step, worked out from progress saved in the browser.

The ropes light up with it: the light runs up each hanger as the lantern passes and on to the main cable, and what it has passed keeps a soft glow. `bridge.js` draws these bands over the picture from the same measurements as `tools/art/bridge.py`, so change both together.

## The pictures are our own

Every picture was modelled in code and rendered with Blender for SkillBridge. No stock photo, no picture from another website and no downloaded model is used. The sources are in `tools/art/`:

- `bridge.py` renders the bridge, `grade.py` adds mist and glow, `pack.py` writes `bridge-wide.bin`, `bridge-tall.bin` (phones) and a still for each.
- `intro.py` renders the opening film (the bridge building itself), and `intro_pack.sh` writes `intro-wide.*` for computers and `intro-tall.*` for phones, each as mp4 and webm with a first picture.
- The city: `bridge.py` renders it dark. One more picture of the last frame with `CITY=on` gives `pack.py` the lights alone, and `bridge.js` lays them over the dark city.
- The northern lights are drawn live by `bridge.js`, softer behind the words. `aurora.py` draws the same ones into the graded pictures of the opening film before `intro_pack.sh`, so change both together.
- `objects.py` renders the objects, `stills.py` writes `<name>.webp` (small still) and `<name>-turn.webp` (60 views, a full circle).
- `scenes.py` writes `page-<scene>.webp` and `page-<scene>-dim.webp`: seven more places of the same bridge, after and before the light has passed. `bridge.py` renders them.

A `.bin` file starts with a small index, then the pictures from coarse to fine, so the bridge works before the download is complete. Two extra pictures (direction and distance of every point, own colour of every point) let the light under the pointer fall on the steel and the water move.

## Rules

- **Content stays in the content files.** Pictures are hidden from screen readers. The live panels use names and lessons that exist on the platform. Made-up numbers in them carry the word "Example".
- **Everyone can use the bridge:** drag, touch, tap a step, or use the arrow keys (it is a slider for the keyboard). The five steps follow one another without end; they wait while the mouse, a finger or the keyboard is on the panel and then go on.
- **The opening film.** When someone enters the website on the first page, the bridge builds itself block by block, once, in about four seconds, and then the slidable bridge takes its place. A click or a touch on it skips it. It is not shown with reduced motion or data saver, on the way back from another page, or when the film cannot load; the page then opens on the finished bridge.
- **Objects revolve** a full circle while the pointer or a finger is on their card and roll back softly to where they started.
- **Nothing covers the bridge.** The live panel stands under the picture. In the career list only the row the learner scrolls to or clicks lights up.
- **Liquid glass is for controls:** on the first page the live panel, the light that moves between the five steps and the language switch. The glass is clear and glossy, and its rim bends the picture. Letters lie on top of the glass and are never blurred; the panel is tinted so that its text keeps a contrast of at least 4.5 to 1. Chrome and Edge on a computer show the bent rim; phones, Safari and Firefox show plain frosted glass; with "reduce transparency" on, the panel is solid. Boxes to write or choose in have plain glossy glass on every page. Do not put glass on lessons or long lists.
- **A step lands like a drop of water:** the glass wobbles and a ring runs out, always behind the words.
- **Scrolling on leads to the next page** in the order of the menu (`WAY` in `scenes.js`). Only a learner who keeps scrolling gets there; a click or the keyboard works too. With "reduce motion" or data saver on there is a plain card instead.
- **Pages arrive like a feed.** Words, cards and bars below the screen wait and appear when the learner scrolls down to them, every time (`feed()` in `ui.js`). They stay in the page for search and screen readers, and nothing waits with "reduce motion" on.
- **Colour groups:** software is orange, data and AI blue, security green, systems violet, creative pink, business amber.
- **Motion rests.** Pictures stop moving shortly after the pointer stops. With "reduce motion" on in the device settings, nothing moves by itself.
- **No WebGL, no problem.** The first page shows a still picture, the steps and the panel.
- **Light to load.** The page shows a small still first. The bridge pictures come after it, and only a few of them with data saver on. Turning views load when a learner points at an object. No outside library or font service.
- **Pictures have a version.** `server.mjs` makes one version from everything in `art/` and writes it into the page (`<html data-art>`); scripts ask for pictures only through `artFile(name)`. Browsers can keep them for a year, and a changed picture always gets a new address. Without this, an old picture meets new code.
- **A new sector** needs an object in `tools/art/objects.py` and its name in `art.js`, both with the same id as the sector. `scripts/test-sectors.cjs` checks that the pictures exist.
- **Spelling is British:** practise (to do), practice (the thing), personalised, recognise. Programming terms keep the spelling of the language, for example "undefined behavior" and `initialize`.
