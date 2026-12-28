# The look of the platform

These files hold the design. They change how pages look and move, never what they say or do.

| File | What it does |
| --- | --- |
| `prototype/ui.css` | Colours per career group, layout, hover effects, page changes, dark and light. Loaded last on every platform page. |
| `prototype/ui.js` | Adds the pictures to page tops and cards, the light that follows the pointer, numbers that count up, words and cards that arrive while scrolling, the "Opening…" screen and the finish effect in labs. |
| `prototype/bridge.js` | The first page: the bridge, the light you slide along it, and the live panel of each of the five steps. |
| `prototype/art.js` | Loads the realistic object of each career. It revolves while the pointer or finger is on it and rolls back softly to its start. |
| `prototype/scenes.js` | The live view of the bridge above each page and the way from one menu page to the next, or back, by scrolling on. |
| `prototype/glow.js` | The light both bridges share: glowing ropes, a pulse of light along the main cables, cars and northern lights. |
| `prototype/account.js`, `account.css` | The sign in window, the account button in the menu, and progress that follows the learner. |
| `prototype/courses.html`, `courses.js`, `partner-door.js`, `courses.css` | The shelf of partner courses of each career and the door to it. Door, card and page top share one view transition name, so one grows into the other. |
| `prototype/admin.html`, `admin.js` | The page of the owner. It holds no sums; the server sends them to an admin account only. |
| `prototype/art/` | The pictures. |

Base colours for light and dark are the variables at the top of `prototype/cpp-platform.css`.

## The idea

A learner carries a light across a bridge from "what I know" to "the career I want". The road joins just in front of the light, the lamps stay on behind it, and northern lights move slowly in the sky. The city on the other side sleeps in the dark until the light stands at the fifth step; then its windows light up one after another. The five stops are the five steps of `SkillBridgeGuide`. The light starts at the learner's own next step, worked out from progress saved in the browser.

The ropes light up with it: the light runs up each hanger as the lantern passes and on to the main cable, and what it has passed keeps a soft glow. `glow.js` draws these bands over the picture from the same measurements as `tools/art/bridge.py`, so change both together.

## The pictures are our own

Every picture was modelled in code and rendered with Blender for SkillBridge. No stock photo, no picture from another website and no downloaded model is used. The sources are in `tools/art/`:

- `bridge.py` renders the bridge, `grade.py` adds mist and glow, `pack.py` writes `bridge-wide.bin`, `bridge-tall.bin` (phones) and a still for each.
- `intro.py` renders the opening film (the bridge building itself), and `intro_pack.sh` writes `intro-wide.*` for computers and `intro-tall.*` for phones, each as mp4 and webm with a first picture.
- The city: `bridge.py` renders it dark. One more picture of the last frame with `CITY=on` gives `pack.py` the lights alone, and `bridge.js` lays them over the dark city.
- The northern lights are drawn live (`AURORA` in `glow.js`), softer behind the words. `aurora.py` draws the same ones into the graded pictures of the opening film before `intro_pack.sh`, so change both together.
- `objects.py` renders the objects, `stills.py` writes `<name>.webp` (small still) and `<name>-turn.webp` (60 views, a full circle).
- `scenes.py` writes four pictures for each of seven more places of the same bridge: `page-<scene>-dim` and `page-<scene>` (before and after the light has passed), `-depth` (how far away every point is) and `-air` (sky and water). `bridge.py` renders them; the cameras are repeated in `CAMS` in `scenes.js`, so change both together.

A `.bin` file starts with a small index, then the pictures from coarse to fine, so the bridge works before the download is complete. Two extra pictures (direction and distance of every point, own colour of every point) let the light under the pointer fall on the steel and the water move.

## Rules

- **For every career.** The menu, the first page and the live panels name no single career or course. Pages that belong to one career are reached from that career and show their own row (`careerPages` in `cpp-header.js`).
- **The city lights open once.** They wait until the film has given way and the window picture has arrived, stay on while the light stands at the fifth step, and only then does the light glide to the first step.
- **Content stays in the content files.** Pictures are hidden from screen readers. The live panels use names and lessons that exist on the platform. Made-up numbers in them carry the word "Example".
- **Everyone can use the bridge:** drag, touch, tap a step, or use the arrow keys (it is a slider for the keyboard). The five steps follow one another without end; they wait while the mouse, a finger or the keyboard is on the panel and then go on.
- **The opening film.** When someone enters the website on the first page, the bridge builds itself block by block, once, in about four seconds, and then the slidable bridge takes its place. A click or a touch on it skips it. It is not shown with reduced motion or data saver, on the way back from another page, or when the film cannot load; the page then opens on the finished bridge.
- **Objects revolve** a full circle while the pointer or a finger is on their card and roll back softly to where they started.
- **Nothing covers the bridge.** The live panel stands under the picture. In the career list only the row the learner scrolls to or clicks lights up.
- **Liquid glass is for controls:** on the first page the live panel, the light that moves between the five steps and the language switch. The glass is clear and glossy, and its rim bends the picture. Letters lie on top of the glass and are never blurred; the panel is tinted so that its text keeps a contrast of at least 4.5 to 1. Chrome and Edge on a computer show the bent rim; phones, Safari and Firefox show plain frosted glass; with "reduce transparency" on, the panel is solid. Boxes to write or choose in have plain glossy glass on every page. Do not put glass on lessons or long lists.
- **A step lands like a drop of water:** the glass wobbles and a ring runs out, always behind the words.
- **A page ends at its last line.** The next page (order of the menu, `WAY` in `scenes.js`) waits there in a card that says so. The scroll that brought the learner to the end is used up. Only after a short rest does scrolling on open the next page, with a bar that fills over about six turns of the wheel; whoever stops halfway sees it close again. At the top, scrolling up opens the page before in the same way. Wheel, finger, keyboard and a click on the card work. The numbers are next to `REST` in `scenes.js`. With "reduce motion" or data saver on there is a plain card and no scrolling between pages.
- **The view above each page is live** (`stage()` in `scenes.js`): the light runs along the bridge when the page opens, cars drive on the left, ropes glow, northern lights stand in the sky and on the water, and the picture follows the pointer in one piece (moved by depth, the thin ropes would tear). It rests when it is out of sight. Without WebGL, with "reduce motion" or data saver the lit picture is shown.
- **Pages arrive like a feed.** Words, cards and bars below the screen wait and appear when the learner scrolls down to them, every time (`feed()` in `ui.js`). They stay in the page for search and screen readers, and nothing waits with "reduce motion" on.
- **Colour groups:** software is orange, data and AI blue, security green, systems violet, creative pink, business amber.
- **Motion rests.** Pictures stop moving shortly after the pointer stops. With "reduce motion" on in the device settings, nothing moves by itself.
- **No WebGL, no problem.** The first page shows a still picture, the steps and the panel.
- **Light to load.** The page shows a small still first. The bridge pictures come after it, and only a few of them with data saver on. Turning views load when a learner points at an object. No outside library or font service.
- **Pictures have a version.** `server.mjs` makes one version from everything in `art/` and writes it into the page (`<html data-art>`); scripts ask for pictures only through `artFile(name)`. Browsers can keep them for a year, and a changed picture always gets a new address. Without this, an old picture meets new code.
- **A new sector** needs an object in `tools/art/objects.py` and its name in `art.js`, both with the same id as the sector. `scripts/test-sectors.cjs` checks that the pictures exist.
- **Spelling is British:** practise (to do), practice (the thing), personalised, recognise. Programming terms keep the spelling of the language, for example "undefined behavior" and `initialize`.

## Light mode and glass bars (version 2.9)

- Light mode has its own block in `ui.css` ("light mode: stronger letters"). Change colours there only; nothing in it may touch dark mode.
- Every bar (search, select, text box, five steps, progress, language switch, active menu item, answer rows) uses the same glass: `--g-body`, `--g-fill`, `--g-shade`; progress bars use `--tube` and `--liquid`. A new bar must use these.
- The glass is background and inner shadow only, so letters are never blurred. Body text in light mode has a contrast of at least 5 to 1.

## Signing in

- **Looking around is free.** Links, reading, searching, filters, languages and themes never ask. Everything else inside `main` asks (`FREE` in `account.js` lists what is free, so a new button asks by default; add `data-free` to one that should not).
- **The click is kept.** The window says what the account is for, and after signing in the learner gets exactly what they clicked. Closing it changes nothing.
- **The light shows the way.** For every part of the form that is ready, the light on the road moves one lamp on. When the learner is in, it reaches the other side.
- **The bridge is real.** The picture is the live 3D bridge of the first page (`SkillBridgeScene.small` in `bridge.js`): it looks around with the mouse, the road joins as the form fills, and after signing in it fills the window and the city wakes up. Changing between sign up and sign in turns the form like a page. Transforms run only while something moves, so letters are never blurred.
- **Remember me for 30 days** is on at first and is counted from the sign in. Off means: signed out when the browser is closed, and the saved work leaves that browser.
- **Words before colours.** Every mistake is said in one plain sentence next to its field, in English and in Bangla.
- The window uses the shared glass, works from the keyboard, is a sheet from below on phones, and stands still with "reduce motion".
