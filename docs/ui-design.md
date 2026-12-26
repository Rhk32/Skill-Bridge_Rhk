# The look of the platform

Three files hold the design. They change how pages look and move, never what they say or do.

| File | What it does |
| --- | --- |
| `prototype/ui.css` | Colours per career group, layout, hover effects, page changes, dark and light. Loaded last on every platform page. |
| `prototype/ui.js` | Adds the 3D pictures to page tops and cards, the light that follows the pointer, the "Opening…" screen and the finish effect in labs. |
| `prototype/scene3d.js` | A small 3D engine (plain WebGL, no library) and the models: the bridge, one model for each career sector, steps, blocks and target. |

Base colours for light and dark are the variables at the top of `prototype/cpp-platform.css`.

## Rules

- **Content stays in the content files.** `ui.js` only adds decoration, and every canvas it adds is hidden from screen readers.
- **Colour groups:** software is orange, data and AI blue, security green, systems violet, creative pink, business amber.
- **Motion rests.** Pictures stop moving shortly after the pointer stops. With "reduce motion" on in the device settings, nothing moves.
- **No WebGL, no problem.** The pages work the same without the pictures.
- **Light to load.** No outside library, font service or image file. Fonts are in `prototype/fonts/` with their open licences. The Bangla font loads only on Bangla pages.
- **A new sector** needs a model name in `scene3d.js` with the same id as the sector.
