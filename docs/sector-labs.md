# Career sectors and hands-on labs

`prototype/careers/sectors.js` lists the sectors. The content of one sector is one file, `prototype/careers/sectors/<id>.js`,
downloaded only when it is opened. `sectors.html` shows it, `lab.html#<sector>/<lab>` runs a lab. Rules of the labs:
`prototype/lab-core.js`. Reference sector: `web-pentesting.js`. Check a file with `node scripts/test-sectors.cjs <id>`.

## Principles

- Everything runs in the learner's browser. A lab never contacts a real server, company, network or AI, and says so.
- Text pairs are `[English, Bangla]`. Short, plain sentences. Bangla is natural, polite (আপনি) and keeps common technical words in English letters. No em dashes.
- No invented facts, prices, salaries, demand claims or endorsements. A price only with a source, and its date.
- Every link was opened or seen in a search result on the `checkedOn` date. `access`: `free` = usable without paying or signing in (an optional account is fine);
  `account` = free, but needs an account; `mixed` = a useful part is free, the rest is paid; `paid` = payment needed. If unsure, use the more careful tag and explain in `note`.
- Made-up companies and people only, with `.example` addresses. Security labs teach the defence too and never target a real site.

## Sector file

`SkillSectors.add({ id, checkedOn, intro, jobs, start, rules?, university:{buet:[],du:[]}, resources, modules, project, questions, labs })`

- `resources`: `{ key: { name, by, kind, access, url, note? } }`. kind: course, lab, book, docs, tool, cert, video. Every resource is used by a module.
- A sector is a full skill, not a taster: 60 to 90 study days of 3 to 4 hours, from beginner to advanced. The days are our estimate. The plan uses them for its dates, and the pages do not show them, because the time depends on the person.
- `modules` (5 to 10), levels never go down: `{ id, level (1 beginner, 2 intermediate, 3 advanced), title, why, plan:[{days (1-5), text}] (2+), build, done:[pairs] (3+), concepts:[{name,text}] (3-8), labs:[lab ids], practice:[{key, do}] (2+, at least one free) }`. A lab belongs to one module and has its level.
  A `plan` step says what to study and what to have in hand at the end. `build` is a piece of real work outside the site. `done` lists what the learner can now do without help.
- Labs must need thought. A lab solved by common sense alone is not kept. At most one `triage` lab in a sector, near the start.
- `questions` (4+): `{ q, a }`, our own, never "asked at company X".
- `labs` share `{ id, type, title, minutes (5-90), goal, learn, after, solution }`. `goal` = the situation, `learn` = the one idea needed, `after` = what to remember.
  Tasks are `{ text, hint, check }`, 1 to 8 of them.

## Lessons

`careers/sector-lessons/<id>.js`, shown by `sector-lesson.html#<sector>/<lesson>`. `SectorLessons.add('<sector>', { <module id>: [lesson, ...] })`, every module in order, at least 3 lessons each.

- A lesson: `{ id, title, min (10-60), idea: [pairs] (2+), example: { code (text or pair), note }, mistakes: [pairs] (2+), task, link (a key of the sector's resources), quiz: [{ q, right, wrong: [2], why }] (2) }`. The page mixes the order of the answers.
- One idea for each lesson, about 150 to 200 words in each language. The lessons of a module cover all its `concepts` and come before its labs.
- `lessons: N` in `careers/sectors.js` switches a sector's lessons on and must be the real number. Pages show lessons and labs together through `SkillSectors.holds`. No career is presented as better or bigger than another.
- Check facts and numbers against the official source. Made-up measurements say so.

## Lab types

| type | fields | check |
| --- | --- | --- |
| `code` | `fn`, `starter`, `solution` (JavaScript source strings), `tests:[{args, want, label?}]` (values must survive JSON) | the function's results |
| `sql` | `seed`, `starter?`, tasks `{want: 'SELECT ...', ordered?}` or `{check:({rows,columns,query,run})=>bool, solution}`. Real SQLite. | rows; `want` runs on a fresh database |
| `web` | `starter`, `solution` (HTML), `width?` (px) | `check:(doc, win)=>bool or promise`, runs inside a sandboxed frame, so it must be self-contained; no storage, no network |
| `terminal` | `files:{path:text}`, `home?`, `user?`, `state?`, `commands?:{name:(args,ctx,stdin)=>text}`, `solution:[commands]` | `check:(ctx)`; ctx: cmd, args, out, history, answer, cwd, state, read(p), exists(p), isDir(p), mode(p), write(p,text). `submit X` sets `ctx.answer`. Pipes, `>`, `;`, `&&` and common file commands are built in. |
| `request` | `saved:[{name, raw}]`, `server(req, state, query)` returning `{status, headers, body, page?}`, `state?`, `sql?` (seed; `query(sql)` gives row objects), `solution:[raw requests]` | `check:({req,res,state,log,alerts})`; `browser:true` on a task that needs `alerts` (page:true replies are shown in a sealed frame) |
| `triage` | `columns`, `labels:[{id,text}]`, `items:[{cells, answer, why}]` (5-12). No `solution`. | every row right |
| `studio` | `controls:[{id,label,type,value,...}]` (range min/max/step/unit, select options, color, text max/long, check), `view:(values, pick)=>html or svg string`, `sticky?`, `solution:{...}` (or a list of steps when sticky) | `check:(values)=>bool`, live. Without `sticky` all tasks must hold together; with it they are done one after another. |

Learner code never runs inside the page: `code` labs use `lab-worker.js`, and `web` and `request` pages are sent to `lab-frame.html`. Both have their own rules in `services/page-security.mjs`; every other page refuses inline scripts.

`LabCore.esc(text)` must wrap learner text in a `view`. `LabCore.contrast('#rrggbb', '#rrggbb')` gives the WCAG ratio.
Views sit on the page theme: use `var(--ink)`, `var(--ink-soft)`, `var(--card)`, `var(--line)`, `var(--accent)`, `var(--mint)`, `var(--surface)`; SVG with a `viewBox` and `width="100%"`.

## Skills check and personal roadmap

`sector-plan.html#<id>` shows the roadmap, `#<id>/check` the check, `#<id>/result` the explained answers. Rules without page code: `prototype/sector-plan-core.js`. Fixed rules, no AI.

- One file per career, `prototype/careers/sector-checks/<id>.js` (24 sectors and `software-engineer`): `SectorChecks.add({ id, pro: [pairs] (4+), questions: SectorChecks.list([[module, question, options (right one first), why, code?], ...]) })`, then `SectorChecks.skills(id, [[module, must, skill 1, skill 2 or null, harder question, options, why, code?], ...])`. Four options. The page mixes the options.
- **Essential skills**: two for each module (one for Software Engineer), written as something a person can do. `must` names the must-have ones (`'1'`, `'12'` or `''`), 4 to 8 for each career. Skill k is tested by question `<module>-k`; `<module>-deep` is one harder question for the whole module.
- **Step 1, the claim**: never done it / with a tutorial or help / alone / in real work, and I can explain it. **Step 2, the test**: a skill never done gets no question. A claimed skill gets its question. If all of them in a module are right, the harder question follows.
- **State of a skill**: missing (never done, 0 points), gap (question missed, 0), basic (right, harder one missed, 0.5), solid (both right, 1). "Over" means: claimed alone or more, and the first question missed.
- **Level** (`SectorPlan.level`), from the average points of the skills in modules of level 1, 2 and 3:
  - Beginner: 25% of level 1.
  - Intermediate: 70% of level 1 and no must-have skill of level 1 at zero.
  - Upper intermediate: also 60% of level 2 and no must-have skill at zero.
  - Advanced: 90%, 80% and 70% of the three levels and every must-have skill solid.
  - When less than 60% of the shown skills were ever done alone, the level stops at Intermediate.
  - These limits are our own judgement. They have not been tested against real hiring or against other exams.
- **Days of a module**: all days for missing skills and gaps, about two thirds for basic ones, a third when everything is solid. Never zero.
- Results saved by the first version of the check (no `claims`) keep working with the old rule and ask for a new check. They have no level.
- A question is a work situation that needs a decision. No definitions, no trick wording. The right option must not stand out by its length.
- `pro`: what separates a professional from a beginner. Say it straight, about the work and never about the person.
- Saved under `skillbridge.sectorPlans.v1`. Unreadable data is reported and never overwritten.
- Software Engineer uses the same page through `SectorPlan.fromSyllabus`: its lessons take the place of labs, and a module is finished when its lesson quizzes are passed.
- A module is proved only when its labs are finished, every goal is confirmed and a link to the learner's work is saved. Nobody opens that link for them, and the pages must not claim so.
- `SectorPlan.review` is the honest review. Each line must follow from saved facts.
