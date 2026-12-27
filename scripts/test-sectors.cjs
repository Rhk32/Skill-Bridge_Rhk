// Checks every sector file: structure, both languages, links, and that every lab can really be solved.
// Usage: node scripts/test-sectors.cjs [sector-id ...]   (no id: every sector in the list)
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const root = path.resolve(__dirname, '../prototype'), only = process.argv.slice(2);
const { SECTOR_GROUPS, SECTORS, SkillSectors } = require('../prototype/careers/sectors.js');
const C = globalThis.LabCore = require('../prototype/lab-core.js');
globalThis.SkillSectors = SkillSectors; globalThis.SECTORS = SECTORS;
const SectorLessons = globalThis.SectorLessons = require('../prototype/careers/sector-lessons.js');
const ACCESS = ['free', 'account', 'mixed', 'paid'], KINDS = ['course', 'lab', 'book', 'docs', 'tool', 'cert', 'video'], TYPES = ['code', 'sql', 'web', 'terminal', 'request', 'triage', 'studio'];
const bangla = /[\u0980-\u09FF]/, slug = /^[a-z0-9]+(-[a-z0-9]+)*$/;
let where = '';
const ok = (value, message) => assert.ok(value, where + ': ' + message);
// technical: the text may be the same in both languages (a term or a command).
function pair(p, name, technical = false) {
    ok(Array.isArray(p) && p.length === 2 && p.every(x => typeof x === 'string' && x.trim()), name + ' needs [English, Bangla]');
    ok(!bangla.test(p[0]), name + ': English text contains Bangla: ' + p[0]);
    if (!technical) ok(bangla.test(p[1]), name + ': Bangla text is missing: ' + p[1]);
    for (const x of p) { ok(!/—/.test(x), name + ': no em dashes: ' + x); ok(!/\b(guaranteed job|highest paid|most in demand)\b/i.test(x), name + ': unsupported claim'); }
}
const text = (v, name, technical) => typeof v === 'string' ? ok(v.trim(), name) : pair(v, name, technical);
async function lab(l, SQL, sector) {
    where = sector.id + '/' + l.id;
    ok(slug.test(l.id), 'lab id'); ok(TYPES.includes(l.type), 'lab type ' + l.type); ok(l.minutes >= 5 && l.minutes <= 90, 'minutes 5 to 90');
    for (const k of ['title', 'goal', 'learn', 'after']) pair(l[k], k);
    if (l.tasks) { ok(l.tasks.length >= 1 && l.tasks.length <= 8, '1 to 8 tasks'); l.tasks.forEach((t, i) => { pair(t.text, `task ${i + 1}`); ok(t.hint, `task ${i + 1} needs a hint`); pair(t.hint, `hint ${i + 1}`, true); }); }
    const done = new Set(), need = l.tasks?.length || 1, see = (i, value) => { if (value) done.add(i); };
    if (l.type === 'code') {
        ok(l.tests.length >= 2, 'at least 2 tests'); l.tests.forEach(t => { ok(Array.isArray(t.args) && 'want' in t, 'test needs args and want'); if (t.label) pair(t.label, 'label'); });
        const good = await C.runTests(l.solution, l.fn, l.tests), raw = await C.runTests(l.starter, l.fn, l.tests);
        l.tests.forEach((t, i) => ok(C.testPassed(t, good.results[i]), `solution fails check ${i + 1}: ${JSON.stringify(good.results[i] || good.error)}`));
        ok(!raw.error, 'starter must run: ' + raw.error); ok(!l.tests.every((t, i) => C.testPassed(t, raw.results[i])), 'starter already passes');
    } else if (l.type === 'sql') {
        const db = C.openDb(SQL, l.seed);
        l.tasks.forEach((t, i) => { ok(t.want || (t.check && t.solution), `task ${i + 1} needs want, or check and solution`); const q = t.solution || t.want, got = C.rows(db, q); ok(C.sqlTask(SQL, l, t, db, got, q), `task ${i + 1}: solution does not pass`); if (t.want) ok(got.values.length, `task ${i + 1} returns no rows`); });
        if (l.starter) { const fresh = C.openDb(SQL, l.seed); let got = { columns: [], values: [] }; try { got = C.rows(fresh, l.starter); } catch { /* An unfinished starter is fine. */ } ok(!l.tasks.every(t => C.sqlTask(SQL, l, t, fresh, got, l.starter)), 'starter already passes'); fresh.close(); }
        db.close();
    } else if (l.type === 'terminal') {
        const sh = C.shell(l); ok(Array.isArray(l.solution), 'solution is a list of commands');
        for (const [i, t] of l.tasks.entries()) { const idle = C.shell(l); idle.run('pwd'); let v = false; try { v = t.check(idle.ctx); } catch { /* Not done. */ } ok(!v, `task ${i + 1} passes without doing it`); }
        for (const cmd of l.solution) { const out = sh.run(cmd); ok(!/command not found|No such file/.test(out), `solution command fails: ${cmd} -> ${out}`); l.tasks.forEach((t, i) => { try { see(i, t.check(sh.ctx)); } catch { /* Not yet. */ } }); }
        l.tasks.forEach((t, i) => ok(done.has(i), `solution does not finish task ${i + 1}`));
    } else if (l.type === 'request') {
        l.saved.forEach(s => { text(s.name, 'saved name', true); C.parseRequest(s.raw); });
        const http = C.client(l, SQL); let first = true;
        for (const raw of l.solution) { const c = http.send(raw); ok(!/^Server error/.test(c.res.text), 'server crashed on ' + raw + c.res.text); l.tasks.forEach((t, i) => { try { see(i, !t.browser && t.check(c)); } catch { /* Not yet. */ } }); if (first) ok(done.size < need, 'the first request finishes everything'); first = false; }
        for (const odd of ['GET / HTTP/1.1', 'POST /x HTTP/1.1\nContent-Type: application/json\n\n{bad', 'DELETE /a/b/c HTTP/1.1']) ok(!/^Server error/.test(http.send(odd).res.text), 'server crashes on ' + odd + ': ' + http.send(odd).res.text);
        l.tasks.forEach((t, i) => ok(t.browser || done.has(i), `solution does not finish task ${i + 1}`)); http.close();
    } else if (l.type === 'triage') {
        l.columns.forEach(c => pair(c, 'column', true)); ok(l.labels.length >= 2 && l.labels.length <= 6, '2 to 6 labels'); l.labels.forEach(x => pair(x.text, 'label', true)); ok(l.items.length >= 5 && l.items.length <= 12, '5 to 12 rows');
        l.items.forEach((x, i) => { ok(x.cells.length === l.columns.length, `row ${i + 1} cells`); x.cells.forEach(c => text(c, 'cell', true)); ok(l.labels.some(a => a.id === x.answer), `row ${i + 1} answer`); pair(x.why, 'why'); });
        ok(new Set(l.items.map(x => x.answer)).size >= 2, 'use at least two labels');
    } else if (l.type === 'studio') {
        l.controls.forEach(c => { pair(c.label, 'control', true); ok(['range', 'select', 'color', 'text', 'check'].includes(c.type), 'control type'); c.options?.forEach(o => pair(o.text, 'option', true)); });
        const start = C.startValues(l), steps = [l.solution].flat(), t = p => typeof p === 'string' ? p : p[0];
        for (const v of [start, ...steps.map(s => ({ ...start, ...s }))]) for (const lang of [0, 1]) { const html = l.view(v, p => typeof p === 'string' ? p : p[lang]); ok(typeof html === 'string' && html.length > 20 && !/NaN|undefined|Infinity/.test(html), 'view is broken for ' + JSON.stringify(v)); }
        for (const c of l.controls.filter(c => c.type === 'text')) ok(!l.view({ ...start, [c.id]: '<img src=x onerror=1>' }, t).includes('<img src=x'), `view must escape ${c.id} with LabCore.esc`);
        for (const c of l.controls.filter(c => c.type === 'range')) for (const x of [c.min, c.max]) ok(!/NaN|undefined|Infinity/.test(l.view({ ...start, [c.id]: x }, t)), `view breaks at ${c.id}=${x}`);
        ok(!l.tasks.every(x => x.check(start)), 'the start values already pass');
        for (const [i, x] of l.tasks.entries()) if (l.sticky) ok(!x.check(start), `task ${i + 1} passes at the start`);
        for (const s of steps) { const v = { ...start, ...s }; for (const [k, value] of Object.entries(s)) { const c = l.controls.find(c => c.id === k); ok(c, 'solution uses unknown control ' + k); if (c.type === 'range') ok(value >= c.min && value <= c.max && Math.abs((value - c.min) / (c.step || 1) - Math.round((value - c.min) / (c.step || 1))) < 1e-6, `solution ${k}=${value} is not on the slider`); if (c.type === 'select') ok(c.options.some(o => o.id === value), 'solution option ' + value); } if (!l.sticky) done.clear(); l.tasks.forEach((x, i) => see(i, x.check(v))); }
        l.tasks.forEach((x, i) => ok(done.has(i), `solution does not finish task ${i + 1}`));
    } else if (l.type === 'web') { ok(typeof l.starter === 'string' && typeof l.solution === 'string', 'starter and solution'); l.tasks.forEach(t => ok(typeof t.check === 'function' && !/LabCore|SkillSectors/.test(t.check), 'web checks run inside the frame and must stand alone')); }
}
// The lessons of a sector: real lessons in every module, before its labs. Returns how many there are.
function lessons(meta, s) {
    const file = path.join(root, 'careers/sector-lessons', meta.id + '.js'); where = meta.id + ' lessons'; ok(fs.existsSync(file), 'file is missing');
    const source = fs.readFileSync(file, 'utf8'); ok(source.length < 160000, 'file is over 160 KB'); require(file); const all = SectorLessons.loaded[meta.id], ids = new Set();
    ok(all && Object.keys(all).join() === s.modules.map(m => m.id).join(), 'one list for every module, in the same order');
    for (const l of SectorLessons.list(s, all)) {
        where = meta.id + '/' + l.id; ok(slug.test(l.id) && !ids.has(l.id) && !s.labs.some(x => x.id === l.id), 'a lesson id is used once'); ids.add(l.id);
        pair(l.title, 'title'); ok(l.min >= 10 && l.min <= 60, 'minutes 10 to 60'); ok(l.idea.length >= 2, 'at least 2 paragraphs'); l.idea.forEach(x => pair(x, 'idea')); ok(l.idea.reduce((n, x) => n + x[0].split(/\s+/).length, 0) >= 45, 'the idea is too short');
        text(l.example.code, 'example', true); pair(l.example.note, 'note'); ok(l.mistakes.length >= 2, 'at least 2 mistakes'); l.mistakes.forEach(x => pair(x, 'mistake')); pair(l.task, 'task'); ok(s.resources[l.link], 'link ' + l.link);
        ok(l.quiz.length === 2, '2 questions'); for (const q of l.quiz) { pair(q.q, 'question', true); pair(q.why, 'why'); const options = [q.right, ...q.wrong]; ok(options.length === 3, '3 answers'); options.forEach(o => text(o, 'answer', true)); for (const lang of [0, 1]) ok(new Set(options.map(o => typeof o === 'string' ? o : o[lang])).size === 3, 'answers must differ'); }
    }
    s.modules.forEach(m => { where = meta.id + '/' + m.id; ok(all[m.id].length >= 3, 'at least 3 lessons in a module'); }); return ids.size;
}
(async () => {
    const SQL = await require('../prototype/vendor/sql-wasm.js')({ locateFile: f => path.join(root, 'vendor', f) });
    const list = SECTORS.filter(s => !s.page && (!only.length || only.includes(s.id))); assert.ok(list.length, 'unknown sector');
    let labs = 0, modules = 0, links = 0, taught = 0; const failures = [];
    where = 'list'; ok(new Set(SECTORS.map(s => s.id)).size === SECTORS.length, 'ids are unique'); SECTOR_GROUPS.forEach(g => pair(g.title, g.id)); SECTORS.forEach(s => { pair(s.name, s.id); pair(s.line, s.id); ok(SECTOR_GROUPS.some(g => g.id === s.group), 'group of ' + s.id); if (s.page) ok(fs.existsSync(path.join(root, s.page)), s.page); });
    // Every sheet of a turning object has the layout that art.js cuts: 60 views, 8 in a row.
    for (const f of fs.readdirSync(path.join(root, 'art')).filter(f => f.endsWith('-turn.webp'))) { where = f; const b = fs.readFileSync(path.join(root, 'art', f)); ok(b.toString('latin1', 12, 16) === 'VP8X' && b.readUIntLE(24, 3) + 1 === 2560 && b.readUIntLE(27, 3) + 1 === 2560, '2560 x 2560 pixels'); }
    for (const meta of list) {
        try {
            where = meta.id; for (const kind of ['', '-turn']) ok(fs.existsSync(path.join(root, 'art', meta.id + kind + '.webp')), 'picture art/' + meta.id + kind + '.webp');
            const file = path.join(root, 'careers/sectors', meta.id + '.js'); ok(fs.existsSync(file), 'file is missing');
            const source = fs.readFileSync(file, 'utf8'); ok(source.length < 160000, 'file is over 160 KB'); ok(!/localhost|127\.0\.0\.1:/.test(source), 'no localhost address');
            require(file); const s = SkillSectors.loaded[meta.id]; ok(s, 'SkillSectors.add with this id');
            for (const k of ['intro', 'jobs', 'start', 'project']) pair(s[k], k); s.rules?.forEach(r => pair(r, 'rule')); ok(s.checkedOn === '2026-12-23', 'checkedOn');
            ok(s.modules.length >= 5 && s.modules.length <= 10, '5 to 10 modules'); ok(s.labs.length >= 6, 'at least 6 labs'); const total = s.modules.reduce((sum, m) => sum + SkillSectors.days(m), 0); ok(total >= 60 && total <= 90, `60 to 90 study days, not ${total}`);
            for (const level of [1, 2, 3]) ok(s.modules.some(m => m.level === level && m.labs.length), 'a lab at level ' + level);
            s.modules.forEach((m, i) => ok(!i || m.level >= s.modules[i - 1].level, m.id + ': levels must not go down'));
            ok(s.labs.filter(l => l.type === 'triage').length <= 1, 'at most one sorting lab'); ok(s.questions.length >= 4, 'at least 4 questions'); s.questions.forEach(q => { pair(q.q, 'question'); pair(q.a, 'answer'); });
            const used = new Set(), urls = new Set();
            for (const [k, r] of Object.entries(s.resources)) { where = meta.id + ' link ' + k; ok(r.name && r.by, 'name and by'); ok(r.url === 'http://flaws.cloud/' /* the challenge has no https address */ || /^https:\/\/[^\s]+$/.test(r.url) && !/[?&]utm_/.test(r.url), 'url'); ok(!urls.has(r.url), 'same url twice'); urls.add(r.url); ok(ACCESS.includes(r.access), 'access'); ok(KINDS.includes(r.kind), 'kind'); if (r.note) pair(r.note, 'note'); links++; }
            for (const m of s.modules) {
                where = meta.id + '/' + m.id; ok(slug.test(m.id), 'module id'); pair(m.title, 'title'); pair(m.why, 'why'); ok(m.plan.length >= 2, 'at least 2 plan steps'); m.plan.forEach(x => { ok(Number.isInteger(x.days) && x.days >= 1 && x.days <= 5, 'a step takes 1 to 5 days'); pair(x.text, 'plan'); }); pair(m.build, 'build'); ok(m.done.length >= 3, 'at least 3 checks'); m.done.forEach(x => pair(x, 'done')); ok(m.concepts.length >= 3 && m.concepts.length <= 8, '3 to 8 concepts'); m.concepts.forEach(c => { pair(c.name, 'concept', true); pair(c.text, 'concept text'); });
                m.labs.forEach(id => { ok(s.labs.some(l => l.id === id), 'lab ' + id); ok(!used.has(id), 'lab used twice: ' + id); used.add(id); });
                ok(m.practice.length >= 2, 'at least 2 links'); m.practice.forEach(p => { ok(s.resources[p.key], 'link ' + p.key); used.add('r:' + p.key); pair(p.do, 'do'); }); ok(m.practice.some(p => ['free', 'account'].includes(s.resources[p.key].access)), 'at least one free link'); modules++;
            }
            where = meta.id; s.labs.forEach(l => ok(used.has(l.id), 'lab not in a module: ' + l.id)); Object.keys(s.resources).forEach(k => ok(used.has('r:' + k), 'link not used: ' + k));
            for (const l of s.labs) { await lab(l, SQL, s); labs++; }
            const count = meta.lessons || only.length ? lessons(meta, s) : 0; taught += count; if (meta.lessons) { where = meta.id; ok(meta.lessons === count, 'sectors.js should say lessons: ' + count); }
            if (!only.length) { where = meta.id; ok(meta.modules === s.modules.length && meta.labs === s.labs.length && meta.days === total, `sectors.js should say modules: ${s.modules.length}, labs: ${s.labs.length}, days: ${total}`); }
            console.log(`PASS ${meta.id}: ${s.modules.length} modules, ${total} days, ${count} lessons, ${s.labs.length} labs, ${Object.keys(s.resources).length} links, ${Math.round(source.length / 1024)} KB`);
        } catch (error) { failures.push(error.message); console.log('FAIL ' + error.message); }
    }
    console.log(`${list.length - failures.length}/${list.length} sectors, ${modules} modules, ${taught} lessons, ${labs} labs, ${links} links.`);
    if (failures.length) process.exit(1);
})().catch(error => { console.error(error); process.exit(1); });
