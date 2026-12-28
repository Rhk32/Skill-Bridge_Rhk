const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Skills = require('../prototype/careers/job-skills.js');
const Match = require('../prototype/job-match.js');
const Review = require('../prototype/impact-review.js');
const Journey = require('../prototype/career-journey-model.js');
const { SECTORS } = require('../prototype/careers/sectors.js');
const Registry = require('../prototype/careers/skill-registry.js');
const adverts = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/job-adverts.v1.json'), 'utf8'));
const DAY = 86400000;
const test = async (name, fn) => { await fn(); console.log('PASS', name); };

(async () => {
    await test('skill words: every skill has both languages and a real registry id; ordinary words are not skills', () => {
        assert.equal(new Set(Skills.skills.map(s => s.id)).size, Skills.skills.length);
        const known = new Set(Registry.skills.map(s => s.id));
        for (const s of Skills.skills) { assert.ok(s.name[0] && s.name[1], s.id); if (s.registry) assert.ok(known.has(s.registry), s.id); }
        const found = Skills.detect('We use C++, Node.js, PostgreSQL, Docker, CI/CD and REST APIs. Java is not JavaScript.');
        for (const id of ['cpp', 'nodejs', 'postgresql', 'docker', 'cicd', 'rest-api', 'java', 'javascript']) assert.ok(found.includes(id), id);
        assert.deepEqual(Skills.detect('Please rest, go home, act swiftly and express your spark of excellence.'), []);
        // Real adverts from the live feed that were first read wrongly.
        assert.deepEqual(Skills.detect('Be responsive to incidents, own request routing and keep a backup internet line.'), []);
        assert.deepEqual(Skills.detect('Responsive design, routing and switching, backup and recovery').sort(), ['backup', 'responsive', 'routing']);
    });
    await test('saved adverts: valid, sourced, dated, unique, unreviewed ones say so, and only real fields are used', () => {
        const list = Match.validate(adverts), fields = new Set(SECTORS.map(s => s.id));
        assert.equal(list.length, 39); assert.equal(new Set(list.map(a => a.url)).size, 39);
        assert.ok(list.every(a => a.review === 'pending' && a.sectors.every(s => fields.has(s))));
        const covered = new Set(list.flatMap(a => a.sectors)); assert.deepEqual([...fields].filter(f => !covered.has(f)).sort(), ['blockchain', 'software-engineer']);
        const bad = change => ({ version: 1, adverts: [{ ...list[0], ...change }] });
        for (const change of [{ url: 'http://x.com/a' }, { collectedAt: null }, { must: ['made-up'] }, { review: 'verified' }, { status: 'live' }]) assert.throws(() => Match.validate(bad(change)));
    });
    await test('every skill has a colour, and every skill that can be learned leads to a real lesson, module or official guide', () => {
        const lessons = Registry.resources, soft = ['portfolio', 'stakeholders', 'communication', 'english', 'problem-solving', 'degree'];
        for (const s of Skills.skills) {
            assert.ok(Skills.KINDS[Skills.kindOf(s.id)], s.id);
            const ways = [lessons[s.registry], Skills.MODULE[s.id], Skills.GUIDE[s.id]].filter(Boolean);
            assert.equal(ways.length > 0, !soft.includes(s.id), s.id + ' has a place to learn it');
        }
        for (const id of [...Object.keys(Skills.MODULE), ...Object.keys(Skills.GUIDE), ...Object.values(Skills.KINDS).flatMap(k => k[2].split(' ').filter(Boolean))]) assert.ok(Skills.byId.has(id), 'unknown skill ' + id);
        for (const place of Object.values(Skills.MODULE)) { const [sector, module] = place.split('/'); assert.match(fs.readFileSync(path.join(__dirname, '../prototype/careers/sectors', sector + '.js'), 'utf8'), new RegExp(`id: ?['"]${module}['"]`), place); }
        for (const url of Object.values(Skills.GUIDE)) assert.equal(new URL(url).protocol, 'https:');
    });
    await test('counting: old adverts are left out, and a skill is ticked only when the learner has shown it', () => {
        const now = Date.parse('2026-12-23'), a = { ...adverts.adverts[0], sectors: ['qa'], market: 'BD' }, pick = posted => Match.select([{ ...a, posted }], { sector: 'qa', market: 'BD', now });
        assert.equal(pick('2026-12-01').recent.length, 1); assert.equal(pick('2026-05-01').old, 1); assert.equal(pick('2026-05-01').recent.length, 0); assert.equal(Match.select([a], { sector: 'game', market: 'BD', now }).recent.length, 0);
        const proof = Match.proof({ evidence: new Map([['version-control.git', { state: 'gap' }]]), labTexts: ['Write SQL joins'] });
        assert.equal(proof('git'), 'wrong'); assert.equal(proof('sql'), 'lab'); assert.equal(proof('english'), 'untested'); assert.equal(proof('docker'), 'none');
    });
    const { createLiveJobs, cleanJob, LIVE_SECTORS } = await import('../services/live-jobs.mjs');
    await test('live jobs: only field and country are sent, answers are cached, cleaned, expired jobs dropped, and failures never invent jobs', async () => {
        assert.deepEqual(Object.keys(LIVE_SECTORS).sort(), SECTORS.map(s => s.id).sort());
        let now = Date.parse('2026-12-23T10:00:00Z'), mode = 'ok'; const calls = [];
        const raw = (title, x = {}) => ({ title, companyName: 'Acme', applicationLink: 'https://himalayas.app/jobs/' + title.length, pubDate: now / 1000 - 3600, expiryDate: now / 1000 + 86400, description: '<p>Python &amp; Git</p><script>SQL</script>', locationRestrictions: ['Bangladesh'], ...x });
        const live = createLiveJobs({ now: () => now, env: {}, request: async (url, options) => { calls.push([url, options]); if (mode === 'down') throw Error('offline'); if (mode === 'limit') return { ok: false, status: 429, headers: new Headers({ 'retry-after': '120' }) };
            return { ok: true, status: 200, json: async () => ({ jobs: [raw('Backend Developer'), raw('Senior Backend Engineer'), raw('Florist'), raw('Old Backend Developer', { expiryDate: now / 1000 - 5 }), raw('Backend Developer X', { applicationLink: 'javascript:alert(1)' })] }) }; } });
        const first = await live('backend', 'BD');
        assert.deepEqual(first.jobs.map(j => j.title), ['Backend Developer', 'Senior Backend Engineer']); assert.equal(first.jobs[1].level, 'senior'); assert.deepEqual([...first.jobs[0].skills].sort(), ['git', 'python']); assert.equal(first.source.name, 'Himalayas'); assert.equal(first.stale, false);
        assert.equal(calls.length, 2); for (const [url, options] of calls) { const u = new URL(url); assert.equal(u.origin, 'https://himalayas.app'); assert.ok([...u.searchParams.keys()].every(k => ['q', 'country', 'sort', 'seniority'].includes(k))); assert.deepEqual(Object.keys(options.headers), ['Accept']); }
        await live('backend', 'BD'); assert.equal(calls.length, 2, 'one hour cache');
        mode = 'down'; now += 2 * 3600000; const old = await live('backend', 'BD'); assert.equal(old.stale, true); assert.equal(old.checkedAt, '2026-12-23T10:00:00.000Z');
        now += 23 * 3600000; await assert.rejects(live('backend', 'BD'), e => e.statusCode === 503);
        mode = 'limit'; await assert.rejects(live('qa', 'US'), e => e.statusCode === 503); const n = calls.length; mode = 'ok'; await assert.rejects(live('qa', 'US')); assert.equal(calls.length, n, 'waits after 429'); now += 121000; await live('qa', 'US'); assert.ok(calls.length > n);
        for (const [s, m] of [['nurse', 'BD'], ['backend', 'IN'], ['constructor', 'BD'], [null, null]]) await assert.rejects(live(s, m), e => e.statusCode === 400);
        assert.equal(cleanJob({ title: 'x' }, now), null);
        assert.equal(cleanJob(raw('PHP Developer', { seniority: ['Entry-level'] }), now).level, 'entry'); assert.equal(cleanJob(raw('PHP Developer', { seniority: ['Senior'] }), now).level, 'senior'); assert.equal(cleanJob(raw('PHP Developer', { seniority: ['Mid-level', 'Senior'] }), now).level, 'mid');
        const pay = (minSalary, maxSalary, salaryPeriod) => cleanJob(raw('PHP Developer', { minSalary, maxSalary, salaryPeriod, currency: 'USD' }), now).salary;
        assert.equal(pay(1000, 1500, 'annual'), null, 'a yearly figure that cannot be yearly is left out'); assert.equal(pay(30, 40, 'hourly').high, 40);
        const many = createLiveJobs({ now: () => now, env: {}, request: async () => ({ ok: true, json: async () => ({ jobs: [1, 2, 3, 4].map(i => raw('QA Tester', { applicationLink: 'https://himalayas.app/' + i })) }) }) }); assert.equal((await many('qa', 'US')).jobs.length, 2, 'two adverts per company');
        const tight = createLiveJobs({ now: () => now, env: { HIMALAYAS_API_KEY: ' key ' }, maxPerHour: 2, request: async (u, o) => { assert.equal(o.headers.Authorization, 'Bearer key'); return { ok: true, json: async () => ({ jobs: [] }) }; } });
        assert.deepEqual((await tight('game', 'BD')).jobs, []); await assert.rejects(tight('game', 'US'), e => e.statusCode === 503, 'hourly cap');
    });
    await test('impact review: no work earns no praise, weak records are named strictest first, and every criticism has a proof and a next step', () => {
        const now = Date.parse('2026-12-23T12:00:00Z'), ago = d => new Date(now - d * DAY).toISOString(), facts = (d, o = {}) => Review.facts(d, Journey.impact(d), { now, lessonTotal: 45, ...o });
        const none = facts({}); assert.equal(none.started, false); assert.deepEqual(Review.earned(none), []); assert.equal(Review.headline(none, Review.criticism(none)).level, 'bad'); assert.deepEqual(Review.criticism(none).map(x => x.id), ['nothing']);
        const idle = facts({ lessons: { git: { openedAt: ago(20), studiedAt: ago(20) } } }), points = Review.criticism(idle), ids = points.map(x => x.id);
        assert.deepEqual(ids.slice(0, 2), ['stopped', 'unmeasured']); assert.ok(ids.includes('unchecked')); assert.match(points[0].text[0], /20 days/); assert.deepEqual(Review.earned(idle), []);
        const score = (right, rating) => ({ form: 'adaptive', completedAt: ago(1), score: right, totalQuestions: 16, ratings: { cpp_basics: rating, dsa: 0, debugging: 0, git: 0 }, results: Array.from({ length: 16 }, (_, i) => ({ competencyId: ['cpp_basics', 'dsa', 'debugging', 'git'][i >> 2], isCorrect: i >= 16 - right })) });
        const weak = Review.criticism({ ...facts({}), started: true, lastDay: 1, firstDay: 1, latest: Review.facts({ adaptive: [score(4, 3)] }, Journey.impact({}), { now }).latest });
        assert.equal(weak[0].id, 'score'); assert.equal(weak[0].level, 3); assert.match(weak.find(x => x.id === 'overconfident').text[0], /Can show my work.*C\+\+ basics.*0 of 4/);
        const demo = Review.sample(), all = [...points, ...weak, ...Review.criticism(demo), ...Review.criticism({ ...demo, sector: { id: 'qa', name: ['QA', 'QA'], labs: 8, labsDone: 1, ticked: 4 } }), ...Review.criticism({ ...demo, comparison: { ...demo.comparison, change: 0, followupScore: 6 } })];
        for (const p of all) { assert.ok(p.text[0] && p.text[1] && p.why[0] && p.why[1] && p.href && p.action[0] && p.action[1], p.id); assert.match(p.text[1], /[ঀ-৿]/); assert.doesNotMatch(p.text.join() + p.why.join(), /undefined|NaN|stupid|lazy/i, p.id); }
        for (const list of [points, weak, Review.criticism(demo)]) assert.deepEqual(list.map(x => x.level), list.map(x => x.level).sort((a, b) => b - a));
        assert.ok(Review.criticism({ ...demo, sector: { id: 'qa', name: ['QA', 'QA'], labs: 8, labsDone: 1, ticked: 4 } }).every(p => !['score', 'overconfident', 'gaps-open'].includes(p.id)), 'C++ results do not judge another career');
        const strong = { ...demo, activeDays14: 12, latest: { ...demo.latest, score: 15, areas: demo.latest.areas.map(a => ({ ...a, correct: 4 })) }, comparison: { ...demo.comparison, gapsClosed: 10, regressed: 0, change: 9, followupScore: 15 }, helped: 0, alone: 3, unfinished: 0, studiedNotPassed: 0, passed28: 20 };
        assert.deepEqual(Review.criticism(strong), []); assert.match(Review.headline(strong, []).text[0], /harder work/);
    });
})().catch(error => { console.error(error); process.exitCode = 1; });
