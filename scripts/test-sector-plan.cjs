// The skills check, personal roadmap, proof and honest review of the 24 sectors and the Software Engineer path. Fixed rules, no AI and no browser.
const assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path');
const root = path.join(__dirname, '../prototype'), { SectorChecks, SectorPlan: P } = require('../prototype/sector-plan-core.js');
globalThis.LabCore = require('../prototype/lab-core.js'); globalThis.SectorChecks = SectorChecks;
const { SECTORS, SkillSectors } = require('../prototype/careers/sectors.js'); globalThis.SkillSectors = SkillSectors;
const BANGLA = /[\u0980-\u09F1\u09F4-\u09FF]/;   // Without the taka sign, which English texts use too.
let where = ''; const ok = (value, message) => assert.ok(value, where + ': ' + message);
const pair = (p, name) => { ok(Array.isArray(p) && p.length === 2 && p.every(x => typeof x === 'string' && x.trim()), name + ' needs [English, Bangla]'); ok(!BANGLA.test(p[0]), name + ': Bangla in the English text'); ok(!/—|guaranteed job|highest paid|most in demand/i.test(p.join(' ')), name + ': wording'); };
const own = SECTORS.filter(s => !s.page); let questions = 0, essential = 0;
const engineer = P.fromSyllabus((x => x.SE_SYLLABUS || x)(require('../prototype/careers/se-syllabus.js'))), pathOf = id => id === 'software-engineer' ? engineer : SkillSectors.loaded[id];

for (const meta of SECTORS) {
    where = meta.id; const file = path.join(root, 'careers/sector-checks', meta.id + '.js'); ok(fs.existsSync(file), 'check file is missing');
    require(file); if (!meta.page) require(path.join(root, 'careers/sectors', meta.id + '.js')); const c = SectorChecks.loaded[meta.id], s = pathOf(meta.id), each = meta.page ? 1 : 2;
    ok(c.pro.length >= 4 && c.pro.length <= 6, '4 to 6 professional lines'); c.pro.forEach(x => { pair(x, 'pro'); ok(BANGLA.test(x[1]), 'pro in Bangla'); });
    ok(new Set(c.questions.map(q => q.id)).size === c.questions.length, 'question ids'); ok(new Set(c.questions.map(q => q.q[0] + (q.code || ""))).size === c.questions.length, 'same question twice');
    s.modules.forEach(m => { const mine = c.questions.filter(q => q.module === m.id); ok(mine.filter(q => !q.deep).length === each && mine.filter(q => q.deep).length === 1, m.id + ' needs its questions and one harder one'); });
    ok(c.questions.length === (each + 1) * s.modules.length, 'question for an unknown module');
    // The essential skills: every module is covered, each skill has its own question, and only some are must-have.
    ok(c.skills.length === each * s.modules.length && c.skills.length >= 12 && c.skills.length <= 18, '12 to 18 essential skills'); ok(new Set(c.skills.map(k => k.text[0])).size === c.skills.length, 'same skill twice');
    c.skills.forEach(k => { pair(k.text, k.id); ok(BANGLA.test(k.text[1]), k.id + ' in Bangla'); ok(c.questions.some(q => q.id === k.id && q.module === k.module), k.id + ' has no question'); essential++; });
    const must = c.skills.filter(k => k.must); ok(must.length >= 4 && must.length <= 8, '4 to 8 must-have skills'); ok(must.some(k => s.modules.find(m => m.id === k.module).level === 1), 'a must-have skill in the basics');
    let longest = 0;
    for (const q of c.questions) {
        where = meta.id + '/' + q.id; pair(q.q, 'question'); pair(q.why, 'why'); ok(BANGLA.test(q.q[1]) && BANGLA.test(q.why[1]), 'Bangla text is missing'); ok(q.options.length === 4 && q.answer === 0, 'four options, the right one first');
        q.options.forEach(o => typeof o === 'string' ? ok(!BANGLA.test(o), 'one option for both languages must be code or a number') : pair(o, 'option')); if (q.code) ok(typeof q.code === 'string', 'code');
        for (const l of [0, 1]) { const text = q.options.map(o => (typeof o === 'string' ? o : o[l])); ok(new Set(text).size === 4, 'options must differ'); if (!l) { const other = Math.max(...text.slice(1).map(x => x.length)); ok(text[0].length <= other * 1.25 + 4, 'the right option stands out by its length'); if (text[0].length > other) longest++; } }
        for (const a of [0, 1, 2]) assert.deepEqual([...P.order(q, a)].sort(), [0, 1, 2, 3], where); assert.deepEqual(P.order(q, 1), P.order(q, 1)); questions++;
    }
    where = meta.id; ok(longest <= c.questions.length * 0.65, `the right option is the longest in ${longest} of ${c.questions.length}`);
}
assert.equal(questions, 557); assert.equal(essential, 366);
const all = SECTORS.flatMap(s => SectorChecks.loaded[s.id].questions);
for (const attempt of [0, 1]) for (const place of [0, 1, 2, 3]) { const share = all.filter(q => P.order(q, attempt)[place] === 0).length / all.length; assert.ok(share > 0.18 && share < 0.32, `place ${place} holds ${share} of the right answers`); }
assert.ok(all.filter(q => P.order(q, 0).join() !== P.order(q, 1).join()).length > all.length * 0.8, 'a retake mixes the options again');
console.log(`PASS ${essential} essential skills and ${questions} questions for ${SECTORS.length} careers, in both languages`);

const memory = initial => { const m = { ...initial }; return { getItem: k => k in m ? m[k] : null, setItem: (k, v) => { m[k] = v; }, m }; };
const s = SkillSectors.loaded.frontend, c = SectorChecks.loaded.frontend, none = { labs: {}, modules: {} }, today = '2026-12-23', answers = (f, of = c) => Object.fromEntries(of.questions.map((q, i) => [q.id, f(q, i)])), claims = (f, of = c) => Object.fromEntries(of.skills.map((k, i) => [k.id, f(k, i)])), days = m => SkillSectors.days(m);
{
    const store = memory({ other: 'x' }); assert.deepEqual(P.read('frontend', store), P.empty()); P.save('frontend', { hours: 4 }, store); P.save('qa', { daysPerWeek: 5 }, store); assert.equal(P.read('frontend', store).hours, 4); assert.equal(P.read('qa', store).daysPerWeek, 5); assert.equal(store.m.other, 'x');
    P.save('frontend', { draft: { claims: { b: 2 }, picks: { a: 1 } } }, store); assert.deepEqual(P.read('frontend', store).draft, { claims: { b: 2 }, picks: { a: 1 } });
    P.save('frontend', { draft: { picks: { a: 1 } } }, store); assert.deepEqual(P.read('frontend', store).draft, { claims: {}, picks: { a: 1 } }, 'a draft of the older check'); P.save('frontend', { draft: null }, store); assert.ok(!('draft' in P.read('frontend', store)));
    for (const bad of ['{broken', '[]', '5', 'null0']) { const b = memory({ [P.KEY]: bad }); assert.throws(() => P.save('frontend', { hours: 2 }, b)); assert.equal(b.m[P.KEY], bad, 'unreadable data is not overwritten'); }
    const odd = memory({ [P.KEY]: JSON.stringify({ frontend: { checks: [{ at: 'x' }, null], hours: 99, daysPerWeek: 0, start: '2026-99-99', proof: { css: { done: 'x', link: 5 } } } }) }); assert.deepEqual(P.read('frontend', odd), { ...P.empty(), proof: { css: { done: [], link: '' } } });
    console.log('PASS saving: settings, draft, unreadable and odd data');
}
const right = q => q.answer, taken = (claim, pick = right, of = c) => P.grade(of, claims(claim, of), answers(pick, of), today + 'T09:00:00.000Z');
// A result saved by the first version of the check: two answers for each module and no claims.
const older = pick => { const qs = c.questions.filter(q => !q.deep), picks = Object.fromEntries(qs.map((q, i) => [q.id, pick(q, i)])); return { at: today + 'T09:00:00.000Z', picks, results: Object.fromEntries(qs.map(q => [q.id, picks[q.id] === -1 ? 'unsure' : picks[q.id] === q.answer ? 'right' : 'wrong'])) }; };
{
    const all2 = claims(() => 2); assert.throws(() => P.grade(c, {}, answers(right)), /No claim/); assert.throws(() => P.grade(c, claims(() => 4), answers(right)), /No claim/); assert.throws(() => P.grade(c, all2, {}), /Unanswered/); assert.throws(() => P.grade(c, all2, answers(() => 4)), /Unanswered/);
    // A skill never done gets no question; the harder question comes only when the others are right.
    assert.deepEqual(P.asked(c, claims(() => 0), {}, 'css'), []); assert.deepEqual(P.asked(c, all2, {}, 'css').map(q => q.id), ['css-1', 'css-2']); assert.deepEqual(P.asked(c, all2, { 'css-1': 0, 'css-2': 1 }, 'css').map(q => q.id), ['css-1', 'css-2']);
    assert.deepEqual(P.asked(c, all2, { 'css-1': 0, 'css-2': 0 }, 'css').map(q => q.id), ['css-1', 'css-2', 'css-deep']); assert.deepEqual(P.asked(c, { 'css-1': 1, 'css-2': 0 }, { 'css-1': 0 }, 'css').map(q => q.id), ['css-1', 'css-deep']);
    const of = (g, id) => P.skillStates(c, g).find(x => x.skill.id === id), state = (claim, pick) => { const x = of(taken(k => k.id === 'css-1' ? claim : 2, q => q.id in pick ? pick[q.id] : q.answer), 'css-1'); return [x.state, x.points, x.over]; };
    assert.deepEqual(state(0, {}), ['missing', 0, false]); assert.deepEqual(state(1, { 'css-1': 2 }), ['gap', 0, false]); assert.deepEqual(state(2, { 'css-1': -1 }), ['gap', 0, true]); assert.deepEqual(state(3, { 'css-deep': 1 }), ['basic', 0.5, false]); assert.deepEqual(state(2, {}), ['solid', 1, false]);
    assert.equal(P.moduleState(c, taken(() => 2), 'css'), 'strong'); assert.equal(P.moduleState(c, taken(() => 2, q => q.deep ? 1 : 0), 'css'), 'partial'); assert.equal(P.moduleState(c, taken(() => 2, () => 2), 'css'), 'gap'); assert.equal(P.moduleState(c, taken(() => 0), 'css'), 'gap'); assert.equal(P.moduleState(c, null, 'css'), 'unknown');
    assert.equal(P.score(taken(() => 2)), c.questions.length); assert.deepEqual(taken(() => 0).results, {});
    const old = older((q, i) => i % 2 ? -1 : q.answer); assert.ok(P.isOld(old) && !P.isOld(taken(() => 0))); assert.equal(P.moduleState(c, old, 'css'), 'partial'); assert.equal(P.moduleState(c, older(right), 'css'), 'strong'); assert.equal(P.level(s, c, old), null, 'an old result has no level');
    console.log('PASS checking: claims, the harder question, five states of a skill, results of the older check');
}
{
    // The same people must get the same level in all 25 careers.
    for (const meta of SECTORS) {
        where = meta.id; const c2 = SectorChecks.loaded[meta.id], s2 = pathOf(meta.id), stage = k => s2.modules.find(m => m.id === k.module).level, at = (claim, pick) => P.level(s2, c2, taken(claim, pick, c2)), isMust = q => c2.skills.some(k => k.id === q.id && k.must);
        ok(at(() => 0).index === 0, 'nothing done: new'); ok(at(() => 3, q => q.answer + 1).index === 0, 'big claims and wrong answers: new'); ok(at(() => 2, () => -1).index === 0, 'claims and “I don’t know”: new');
        ok(at(() => 2, q => q.deep ? 1 : 0).index === 1, 'only the simple questions: beginner'); ok(at(k => stage(k) === 1 ? 2 : 0).index === 2, 'the basics are solid: intermediate');
        const upper = at(k => stage(k) < 3 || k.must ? 2 : 0); ok(upper.index === 3, 'basics and core: upper intermediate'); ok(at(() => 2).index === 4 && !at(() => 2).next.length, 'everything: advanced');
        const book = at(() => 1); ok(book.index === 2 && book.hands && book.next.length === 5, 'only from tutorials: not above intermediate');
        for (const k of c2.skills.filter(k => k.must)) { const x = at(() => 2, q => q.id === k.id ? 1 : 0); ok(x.index === (stage(k) === 1 ? 1 : 2), `missing must-have ${k.id} holds the level down`); ok(x.next.some(n => n.skill.id === k.id), k.id + ' is named as the next step'); }
        for (const f of [() => 0, k => stage(k) === 1 ? 2 : 0, () => 1]) { const x = at(f); ok(x.next.length >= 1 && x.next.length <= 5, 'next steps'); if (x.index < 2) ok(x.next.every(n => stage(n.skill) === 1), 'first the basics'); }
        const n = at((k, i) => i % 4, (q, i) => i % 3 - 1).counts; ok(n.solid + n.basic + n.gap + n.missing === n.total && n.total === c2.skills.length, 'every skill is counted once');
        // More knowledge never lowers the level and never makes the path longer.
        let before = [0, Infinity]; for (let i = 0; i <= c2.skills.length; i++) { const g = taken((_, j) => j < i ? 2 : 0, right, c2), now = [P.level(s2, c2, g).index, P.roadmap(s2, c2, { ...P.empty(), checks: [g] }, { labs: {}, modules: {} }, today).totalDays]; ok(now[0] >= before[0] && now[1] <= before[1], 'more skills, a lower level or a longer path'); before = now; }
    }
    P.LEVELS.forEach(l => { pair(l.name, 'level'); pair(l.about, 'level'); }); P.CLAIMS.forEach(x => pair(x, 'claim'));
    console.log(`PASS level: the same rules in ${SECTORS.length} careers, must-have skills and work without help decide`);
}
const total = s.modules.reduce((n, m) => n + days(m), 0), full = { ...P.empty(), hours: 4 };
{
    const r = P.roadmap(s, c, full, none, today); assert.equal(r.rows.length, s.modules.length); assert.ok(r.totalDays <= total); assert.equal(P.roadmap(s, c, { ...full, hours: 2 }, none, today).totalDays > r.totalDays, true, 'fewer hours, more days');
    r.rows.forEach((x, i) => { assert.equal(x.from, i ? r.rows[i - 1].to + 1 : 1); assert.ok(x.startDate <= x.endDate); }); assert.equal(r.end, r.rows.at(-1).endDate); assert.equal(r.next, r.rows[0]);
    const strong = P.roadmap(s, c, { ...full, checks: [taken(() => 2)] }, none, today); assert.ok(strong.totalDays < r.totalDays && strong.rows.every(x => x.days >= 1), 'strong answers shorten but never remove a module');
    const basic = P.roadmap(s, c, { ...full, checks: [taken(() => 2, q => q.deep ? 1 : 0)] }, none, today), fresh = P.roadmap(s, c, { ...full, checks: [taken(() => 0)] }, none, today); assert.ok(strong.totalDays < basic.totalDays && basic.totalDays < fresh.totalDays); assert.equal(fresh.totalDays, r.totalDays, 'nothing known: all the days');
    assert.equal(P.roadmap(s, c, { ...full, checks: [older(right)] }, none, today).totalDays, strong.totalDays, 'an old result still shortens');
    // Day by day: the steps of a module stay inside it, in order, for any number of hours.
    for (const id of SECTORS.map(x => x.id)) for (const hours of [1, 3, 4, 10]) for (const checks of [[], [taken(() => 2, q => q.deep ? 1 : 0, SectorChecks.loaded[id])]]) for (const x of P.roadmap(pathOf(id), SectorChecks.loaded[id], { ...P.empty(), hours, checks }, none, today).rows) {
        assert.ok(x.steps.length && x.steps[0].startDate === x.startDate && x.steps.at(-1).endDate === x.endDate, `${id}/${x.module.id}: steps fill the module`);
        x.steps.forEach((y, i) => assert.ok(y.startDate <= y.endDate && y.endDate <= x.endDate && (!i || y.startDate >= x.steps[i - 1].startDate) && (x.days < x.steps.length || !i || y.startDate > x.steps[i - 1].endDate), `${id}/${x.module.id} step ${i}`));
    }
    const m = s.modules[0], proof = { [m.id]: { done: m.done.map((_, i) => i), link: 'https://github.com/a/b' } }, labs = Object.fromEntries(m.labs.map(l => ['frontend/' + l, today + 'T08:00:00Z']));
    const proved = P.roadmap(s, c, { ...full, proof, start: '2026-12-01' }, { labs, modules: {} }, today); assert.equal(proved.rows[0].proof.proved, true); assert.equal(proved.rows[0].days, 0); assert.equal(proved.next.module.id, s.modules[1].id); assert.equal(proved.rows[1].startDate, today, 'work that is left is not planned in the past'); assert.ok(proved.target > today && proved.end > proved.target, 'late against the first plan');
    for (const [name, p, l] of [['no link', { [m.id]: { ...proof[m.id], link: '' } }, labs], ['not a link', { [m.id]: { ...proof[m.id], link: 'javascript:alert(1)' } }, labs], ['a goal is open', { [m.id]: { ...proof[m.id], done: [0] } }, labs], ['lab open', proof, {}]]) assert.equal(P.roadmap(s, c, { ...full, proof: p }, { labs: l, modules: { ['frontend/' + m.id]: 'x' } }, today).rows[0].proof.proved, false, name);
    assert.equal(P.date('2026-12-26', 0, 6), '2026-12-26'); assert.equal(P.date('2026-12-26', 6, 6), '2027-01-02'); assert.equal(P.studyDays('2026-12-01', '2026-12-07', 6), 6); assert.equal(P.studyDays('2026-12-01', '2026-12-08', 6), 7); assert.equal(P.studyDays('2026-12-24', today, 6), 0);
    const seM = engineer.modules[0], seDone = Object.fromEntries(seM.labs.map(l => ['software-engineer/' + l, today])); assert.equal(P.roadmap(engineer, SectorChecks.loaded['software-engineer'], full, { labs: seDone, modules: {} }, today).rows[0].proof.proved, true, 'a syllabus module is finished with its lessons');
    console.log('PASS roadmap: days, dates, steps, hours, strong modules, proof rules');
}
{
    const text = (state, progress = none) => P.review(s, c, { ...P.empty(), ...state }, progress, today).map(x => { pair(x.text, 'review'); return x.level + ' ' + x.text[0]; }).join('\n'), m = s.modules[0];
    assert.match(text({}), /warn You have not taken the skills check/); assert.match(text({ checks: [taken(() => 3, () => 1)] }), /bad Your level is “New to this field”: 0 of 16 essential skills are solid, 0 only on the basics, 16 not there yet[\s\S]*must-have skills are missing[\s\S]*You said you can do this alone, but missed[\s\S]*Being sure and wrong[\s\S]*No lab finished yet/);
    assert.doesNotMatch(text({ checks: [taken(() => 1, () => -1)] }), /Being sure and wrong|You said you can/, 'honest “I don’t know” is not blamed'); assert.match(text({ checks: [taken(() => 2)] }), /good Your level is “Advanced”: 16 of 16/);
    assert.match(text({ checks: [taken(() => 1)] }), /You know 16 skills only from tutorials/); assert.doesNotMatch(text({ checks: [taken(() => 0)] }), /You said|Being sure/); assert.match(text({ checks: [older(right)] }), /good 16 of 16 right[\s\S]*older, shorter check/);
    assert.match(text({}, { labs: {}, modules: { ['frontend/' + m.id]: 'x' } }), /ticked “.+” as learned, but there is no proof yet: .*no link to your work/); assert.match(text({ start: '2026-11-01' }), /By your own plan, \d+ modules should be proved by today\. You have 0/); assert.match(text({ hours: 1 }), /At 1 hour a day/);
    assert.match(text({}, { labs: { ['frontend/' + s.modules[0].labs[0]]: '2026-12-01T00:00:00Z' }, modules: {} }), /bad Your last finished lab was about 22 days ago/);
    const every = Object.fromEntries(s.modules.map(x => [x.id, { done: x.done.map((_, i) => i), link: 'https://example.com/x' }])), labs = Object.fromEntries(s.labs.map(l => ['frontend/' + l.id, today + 'T01:00:00Z'])); assert.match(text({ proof: every }, { labs, modules: {} }), /good Every module has proof/); assert.equal(P.roadmap(s, c, { ...full, proof: every }, { labs, modules: {} }, today).end, null);
    for (const o of SECTORS) for (const checks of [[], [taken(() => 2, (q, i) => i % 3 - 1, SectorChecks.loaded[o.id])]]) P.review(pathOf(o.id), SectorChecks.loaded[o.id], { ...P.empty(), checks }, none, today).forEach(x => { pair(x.text, o.id); assert.doesNotMatch(x.text.join(), /undefined|NaN/); if (x.href) assert.match(x.href, o.page ? /^(syllabus|sector-plan)\.html/ : /^(sectors|sector-plan)\.html#/); });
    console.log('PASS honest review: every line follows from saved facts');
}
