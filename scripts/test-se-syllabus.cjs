// Syllabus data: complete bilingual modules, real lesson and source links, counts that come from the rows, honest wording.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const S = require('../prototype/careers/se-syllabus.js');
const lessons = { ...require('../prototype/careers/cpp-lessons.js').lessons, ...require('../prototype/careers/cpp-topic-lessons.js').lessons };
let groups = 0;
function test(name, fn) { fn(); groups++; console.log('PASS', name); }
const by = id => S.modules.find(m => m.id === id);
const texts = (p, label) => { assert.ok(Array.isArray(p) && p.length === 2 && p.every(s => typeof s === 'string' && s.trim()), label); assert.doesNotMatch(p[0], /[\u0980-\u09ff]/, label); };
const pair = (p, label) => { texts(p, label); assert.match(p[1], /[\u0980-\u09ff]/, label + ' needs Bangla'); };

test('16 modules in 4 stages have complete English and Bangla text', () => {
    assert.equal(S.modules.length, 16); assert.equal(new Set(S.modules.map(m => m.id)).size, 16); assert.equal(S.stages.length, 4);
    assert.deepEqual(S.stages.flatMap(s => s.modules), S.modules.map(m => m.id), 'stages list every module once, in page order');
    S.stages.forEach(s => pair(s.title, s.id));
    for (const m of S.modules) {
        texts(m.title, m.id + ' title'); assert.ok(m.weeks >= 1); assert.ok(m.cs2023, m.id);
        for (const key of ['why', 'deeper', 'pick']) pair(m[key], m.id + ' ' + key);
        if (m.buetTopics) { pair(m.buetTopics, m.id + ' topics'); assert.ok(m.bd.buet, m.id); }
        assert.equal(m.outcomes.length, 3); m.outcomes.forEach(o => pair(o, m.id + ' outcome'));
        assert.equal(m.questions.length, 3); m.questions.forEach(x => { pair(x.q, m.id + ' question'); pair(x.a, m.id + ' answer'); });
    }
});
test('every module has lessons, and all 45 lessons belong to exactly one module', () => {
    assert.equal(Object.keys(lessons).length, 45);
    S.modules.forEach(m => assert.ok(m.lessons.length, m.id));
    assert.deepEqual(S.modules.flatMap(m => m.lessons).sort(), Object.keys(lessons).sort());
});
test('every course and source resolves to a unique https link and is used', () => {
    const urls = [...Object.values(S.bdSources), ...Object.values(S.guidelines), ...Object.values(S.courses), ...S.interviews, ...S.postings].map(s => s.url);
    urls.forEach(u => assert.equal(new URL(u).protocol, 'https:')); assert.equal(new Set(urls).size, urls.length);
    for (const c of Object.values(S.courses)) { assert.ok(c.name && c.by); assert.ok(['free', 'open', 'signin', 'paid'].includes(c.access), c.name); }
    for (const m of S.modules) {
        Object.entries(m.bd).forEach(([k, courses]) => { assert.ok(S.bdSources[k], k); assert.ok(courses.length && courses.every(c => (k === 'buet' ? /^CSE\d{3} \S/ : /^(CSE|HUM) \d{4} \S/).test(c)), m.id + ' ' + k); });
        assert.ok(m.courses.length); m.courses.forEach(c => { assert.ok(S.courses[c.key], m.id + ' ' + c.key); texts(c.part, m.id + ' ' + c.key); });
        assert.equal(new Set(m.courses.map(c => c.key)).size, m.courses.length, m.id);
        assert.ok(m.courses.some(c => S.courses[c.key].access !== 'paid'), m.id + ' needs a choice without payment');
    }
    assert.deepEqual([...new Set(S.modules.flatMap(m => m.courses.map(c => c.key)))].sort(), Object.keys(S.courses).sort());
    const ids = new Set(S.modules.map(m => m.id)); S.interviews.forEach(i => i.topics.forEach(x => assert.ok(ids.has(x), i.id + ' ' + x)));
});
test('only BUET and Dhaka University are used as national sources', () => {
    assert.deepEqual(Object.keys(S.bdSources), ['buet', 'du']);
    assert.doesNotMatch(read('prototype/careers/se-syllabus.js') + read('prototype/syllabus.js'), /\bNational University|Daffodil/);
});
test('counts and the claims written in the text match the source rows', () => {
    const bd = S.postings.filter(p => p.market === 'BD');
    assert.equal(S.postings.length, 26); assert.equal(bd.length, 15); assert.equal(S.interviews.length, 10);
    const known = new Set(S.postings.flatMap(p => p.skills)); S.modules.forEach(m => m.jobSkills.forEach(s => assert.ok(known.has(s), m.id + ' ' + s)));
    const freq = {}; bd.forEach(p => p.skills.forEach(s => freq[s] = (freq[s] || 0) + 1)); delete freq['cs-degree'];
    assert.equal(Object.entries(freq).sort((a, b) => b[1] - a[1])[0][0], 'sql-relational');
    assert.ok(freq['rest-api'] > bd.length / 2);
    assert.equal(S.jobCount(by('web')).bd, 7); assert.ok(S.jobCount(by('ai')).bd >= 3);
    for (const id of ['agile', 'ci-cd', 'docker', 'cloud']) assert.ok(freq[id] >= 1, id);
    // "Both universities teach it" and "no course title found" must match the course rows.
    for (const m of S.modules) {
        if (/Both universities/.test(m.why[0])) assert.equal(Object.keys(m.bd).length, 2, m.id);
        if (/no course title/.test(m.why[0])) assert.equal(Object.keys(m.bd).length, 0, m.id);
    }
    assert.ok(S.interviewCount(by('oop')) > 5 && S.interviewCount(by('dsa')) > 5);
    assert.equal(S.interviewCount(by('operating-systems')), 2); assert.equal(S.interviewCount(by('career')), 10);
    // Topics that were not looked for show no number instead of a misleading zero.
    for (const m of S.modules) if (!m.interviewsChecked) { assert.equal(S.interviewCount(m), null); assert.ok(!S.interviews.some(i => i.topics.includes(m.id)), m.id); }
    assert.equal(S.interviews.filter(i => i.url.includes('tahanima.github.io')).length, 9);
    assert.equal(S.jobCount(by('networking')), null);
    // The reviewed flag must agree with the app's own evidence file.
    const checked = new Set(JSON.parse(read('data/industry-evidence.v1.json')).records.filter(r => r.kind === 'posting' && r.reviewStatus === 'source-checked').map(r => r.sourceUrl));
    S.postings.forEach(p => assert.equal(p.reviewed, checked.has(p.url), p.id));
    assert.ok(read('prototype/docs.html').includes(Object.keys(S.courses).length + ' online courses and guides'));
});
test('page loads its assets, is in the shared menu and makes no endorsement claim or AI call', () => {
    const html = read('prototype/syllabus.html'), js = read('prototype/syllabus.js');
    for (const [, f] of html.matchAll(/(?:src|href)="([^"#?:]+\.(?:js|css|html))/g)) assert.ok(fs.existsSync(path.join(root, 'prototype', f)), f);
    assert.match(read('prototype/cpp-header.js'), /'syllabus', 'syllabus\.html'/);
    assert.match(js, /No university or company has certified or endorsed it/); assert.doesNotMatch(js, /fetch\(|innerHTML/);
    assert.doesNotMatch(JSON.stringify(S), /certified|accredited|endorsed|guarantee/i);
});
console.log(groups + ' syllabus test groups passed.');
