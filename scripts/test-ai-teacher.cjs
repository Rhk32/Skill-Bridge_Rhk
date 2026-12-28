// The AI teacher: line-by-line review of the learner's own work, full lessons, the tutor's own question
// back to the learner, and the tutor inside the career sectors. Mocked providers only.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const { SECTORS } = require('../prototype/careers/sectors.js');
const sectorIds = SECTORS.filter(s => !s.page).map(s => s.id);
let groups = 0;
async function test(name, fn) { await fn(); groups++; console.log('PASS', name); }
const keepAlive = setInterval(() => {}, 1000);
const env = { GROQ_API_KEY: 'mock', GROQ_BACKUP_MODEL: 'none' };
let sent = [];
const mock = value => { sent = []; global.fetch = async (url, o) => { sent.push(JSON.parse(o.body)); return { ok: true, status: 200, json: async () => ({ choices: [{ message: { content: JSON.stringify(value) } }] }) }; }; };
const parts = o => Object.entries(o).flatMap(([part, text]) => [text].flat().map(t => ({ part, text: t })));
const bad400 = e => e.statusCode === 400;

(async () => {
    const { reviewCppCode, reviewSchema } = await import('../services/cpp-review.mjs');
    const { createConversationalTutor } = await import('../services/cpp-tutor-chat.mjs');
    const { formatRules } = await import('../services/tutor-format.mjs');
    const { sector, sectorChecks, labTask } = await import('../services/sector-content.mjs');
    const tutor = () => createConversationalTutor({ env, prepared: false });
    const code = 'int sum(const vector<int>& v) {\n    int total = 0;\n    for (int i = 0; i <= v.size(); i++)\n        total += v[i];\n\n    return total;\n}\n';
    const good = { requirements: [{ requirement: 'Adds every value', result: 'wrong' }], lines: [
        { from: 1, to: 1, does: 'Receives the list.', without_this_line: 'No copy is made.', mark: 'ok' }, { from: 2, to: 2, does: 'Starts the total at 0.', mark: 'ok' },
        { from: 3, to: 3, does: 'Visits each position.', mark: 'ok' }, { from: 6, to: 6, does: 'Gives the total back.', mark: 'ok' }],
        mistakes: [{ line: 3, wrong: '`<=` goes one too far', why: 'With 3 values it reads v[3]', hint: 'What is the last valid position?', fix: '```cpp\nfor (int i = 0; i < v.size(); i++)\n```' }],
        weaknesses: ['No test with an empty list'], summary: 'It reads past the end.', test: { input: '{1,2,3}', expected: '6' }, next: 'Practise loop limits', verdict: 'correct' };
    const send = (o = {}) => reviewCppCode({ exercise: { skill_id: 'cpp_basics', title: 'Sum', detail: 'Add the values' }, code, ...o }, () => {}, env);
    try {
        await test('every line of the submission is shown once, in order, with the learner\'s own text', async () => {
            mock(good); const r = await send();
            assert.deepEqual(r.lines.map(l => [l.from, l.to]), [[1, 1], [2, 2], [3, 3], [4, 4], [6, 7]]);
            assert.equal(r.lines[2].code, '    for (int i = 0; i <= v.size(); i++)');
            assert.equal(r.lines[3].does, '', 'a line the AI skipped is still shown, and marked as not explained');
            assert.equal(r.lines[4].code, '    return total;\n}', 'a closing bracket joins the line before it');
            assert.match(sent[0].messages[1].content, /3\|     for \(int i = 0/);
        });
        await test('a line that holds only a bracket never gets its own entry, and long work gets a smaller reply limit', async () => {
            mock({ ...good, lines: [...good.lines, { from: 7, to: 7, does: 'Closes the function.', without_this_line: 'Ends it.', mark: 'ok' }] }); const r = await send();
            assert.deepEqual([r.lines.at(-1).from, r.lines.at(-1).to, r.lines.at(-1).does], [6, 7, 'Gives the total back.']); assert.equal(r.lines[0].use, 'No copy is made.');
            assert.equal(sent[0].max_completion_tokens, 5000); mock(good); await send({ code: 'int x = 1;\n'.repeat(540) }); assert.ok(sent[0].max_completion_tokens < 5000 && sent[0].max_completion_tokens >= 2500);
        });
        await test('the verdict follows the listed mistakes, the wrong line is marked, and the fix is plain code', async () => {
            mock(good); const r = await send();
            assert.equal(r.verdict, 'has_mistakes'); assert.equal(r.lines[2].mark, 'mistake'); assert.equal(r.mistakes[0].fix, 'for (int i = 0; i < v.size(); i++)');
            mock({ ...good, mistakes: [], requirements: [{ requirement: 'Trace', result: 'missing' }] }); assert.equal((await send()).verdict, 'incomplete');
            mock({ ...good, mistakes: [], requirements: [{ requirement: 'Output', result: 'style_only' }], verdict: 'has_mistakes' }); assert.equal((await send()).verdict, 'correct');
            mock({ ...good, verdict: 'no_attempt' }); const none = await send(); assert.equal(none.mistakes.length, 0, 'no corrected line without an attempt'); assert.equal(none.test, null); assert.equal(none.lines.length, 0);
            mock({ ...good, lines: [], mistakes: [], weaknesses: [], verdict: 'no_attempt' }); assert.equal((await send()).verdict, 'no_attempt', 'a live reply with no lines is accepted');
        });
        await test('unusable reviews and invalid submissions are refused; line numbers outside the work are dropped', async () => {
            for (const broken of [null, {}, { ...good, lines: [] }, { ...good, lines: 'x' }, { ...good, summary: ' ' }]) { mock(broken); await assert.rejects(send, /invalid feedback/); }
            mock({ ...good, mistakes: [{ ...good.mistakes[0], line: 99 }] }); assert.equal((await send()).mistakes.length, 0);
            mock(good);
            for (const o of [{ code: '' }, { code: 'x'.repeat(6001) }, { exercise: undefined }, { lessonId: '__proto__' }, { lessonId: 'career_hr' }, { sector: 'nope', lab: 'x' }, { sector: 'data-science', lab: 'nope' }]) await assert.rejects(() => send(o), bad400);
            assert.equal(sent.length, 0);
        });
        await test('the review asks for criticism, not praise, answers in the page language and looks lessons up by ID', async () => {
            mock({ ...good, requirements: [{ requirement_in_bangla: 'মোট বের করা', result: 'met' }] }); assert.equal((await send({ exercise: undefined, lessonId: 'sql_basics', language: 'bn' })).requirements[0].requirement, 'মোট বের করা');
            const system = sent[0].messages[0].content;
            assert.match(system, /No praise/); assert.match(system, /everyday Bangla/); assert.match(system, /did not compile or run/);
            assert.ok(sent[0].messages[1].content.length > 200); assert.equal(sent[0].reasoning_effort, 'medium');
            const required = node => node.type === 'object' ? (assert.deepEqual(node.required, Object.keys(node.properties)), Object.values(node.properties).forEach(required)) : node.items && required(node.items);
            required(reviewSchema('bn')); required(reviewSchema('en'));
        });
        await test('every sector and lab can be reviewed and discussed, and no solution or answer reaches the AI', async () => {
            assert.equal(sectorIds.length, 24);
            for (const id of sectorIds) for (const lab of sector(id).labs) {
                const task = JSON.stringify(labTask(lab, 'en'));
                assert.ok(task.length < 6000, `${id}/${lab.id} ${task.length}`);
                if (typeof lab.solution === 'string') assert.ok(!task.includes(JSON.stringify(lab.solution).slice(1, -1)), `${id}/${lab.id} solution`);
                mock(good); await reviewCppCode({ sector: id, lab: lab.id, code: 'my work', language: 'en' }, () => {}, env).catch(e => assert.match(e.message, /invalid feedback/));
                assert.equal(sent.length, 1, `${id}/${lab.id}`);
            }
        });
        const ask = (question, o = {}) => tutor().help({ version: 2, sector: 'cybersecurity', module: null, lab: null, language: 'en', question, history: [], interaction: null, ...o });
        await test('the sector tutor teaches with the sector as context and rejects unknown or forged places', async () => {
            const s = sector('cybersecurity'), lab = s.labs[0];
            mock({ kind: 'answer', sections: parts({ answer: 'Start with networks.' }) });
            assert.match((await ask('Where should I start in this sector?')).reply, /networks/);
            const text = sent[0].messages.map(m => m.content).join('\n');
            assert.match(text, /career sector/); assert.match(text, /authorised practice only/);
            await ask('Teach me the idea behind this lab', { lab: lab.id }); assert.ok(sent.at(-1).messages.some(m => m.content.includes(JSON.stringify(labTask(lab, 'en').title))));
            const before = sent.length;
            assert.equal((await ask('just give me the solution of this lab', { lab: lab.id })).source, 'guided'); assert.equal(sent.length, before, 'no AI call');
            for (const o of [{ sector: 'nope' }, { sector: '__proto__' }, { module: 'nope' }, { lab: 'nope' }, { context: 'x' }, { interaction: { type: 'check', questionId: 'nope', answer: 0, followUp: false } }, { interaction: { type: 'work', submission: 'x', followUp: false } }]) await assert.rejects(() => ask('What is a port?', o), bad400);
        });
        const withChecks = sectorIds.filter(id => fs.existsSync(path.join(root, 'prototype/careers/sector-checks', id + '.js')));
        await test(`a missed skills-check question is explained with the answer from the question bank (${withChecks.length} sectors have questions)`, async () => {
            const sections = parts({ use: 'It finds open doors.', where: 'The port is wrong.', mistake: 'It looks like you mixed two ports.', right: 'It is the other one.', why: 'The list says so.', avoid: 'Check the list.' });
            for (const id of withChecks) for (const q of sectorChecks(id).questions) {
                mock({ verdict: 'mistake', sections });
                const explain = answer => ask('Please explain my mistake.', { sector: id, interaction: { type: 'check', questionId: q.id, answer, followUp: false } });
                const right = [q.options[q.answer]].flat()[0];
                assert.ok((await explain((q.answer + 1) % q.options.length)).reply.includes(right), id + '/' + q.id);
                await assert.rejects(() => explain(q.answer), bad400);
            }
            if (withChecks.length) { mock({ verdict: 'mistake', sections }); const id = withChecks[0]; assert.match((await ask('Please explain my mistake.', { sector: id, interaction: { type: 'check', questionId: sectorChecks(id).questions[0].id, answer: -1, followUp: false } })).reply, /I do not know/); }
        });
        await test('"teach me this lesson" gives an ordered lesson that ends with a check and a next step', async () => {
            mock({ kind: 'lesson', sections: parts({ next: 'Learn while loops.', goal: 'Repeat work with a loop.', steps: '1. **Start**', example: 'i = 0, 1, 2', work: 'Reports', mistakes: '- `<=`', check: 'How often does it run?' }) });
            const { reply } = await tutor().help({ version: 2, lessonId: 'cpp_flow', activityId: 'lesson-content', language: 'en', question: 'Teach me this lesson step by step', history: [], interaction: null });
            const at = ['What you will be able to do', 'Step by step', 'Worked example', 'Where you use it at work', 'Mistakes to avoid', 'Check yourself', 'What to learn next'].map(h => reply.indexOf('### ' + h));
            assert.ok(at.every((n, i) => n >= 0 && (!i || n > at[i - 1])), reply);
        });
        await test('the tutor may ask one question with answer choices, and must answer after the reply', async () => {
            mock({ kind: 'ask_first', sections: parts({ ask: 'Which language is your code in?', option: ['C++', 'Python'] }) });
            const first = await ask('Is my code right?');
            assert.match(first.reply, /^### One question first/); assert.deepEqual(first.options, ['C++', 'Python']);
            const history = [{ role: 'user', content: 'Is my code right?' }, { role: 'assistant', content: first.reply }];
            await assert.rejects(() => ask('Python', { history }), 'a second question in a row is refused');
            assert.doesNotMatch(sent.at(-1).messages[0].content, /and the kind: [^.]*ask_first/);
            assert.match(formatRules(true), /and the kind: [^.]*ask_first/);
        });
        await test('feedback on a plan names what is wrong first; run-on lists are split into lines', async () => {
            mock({ kind: 'feedback', sections: parts({ instead: '1. **JavaScript** two months. 2. **Projects** build two. 3. **Apply** for junior jobs.', wrong: '- **Too short**: one week. - **No proof**: no project.', cost: 'No interview.', next: 'Write one function today.' }) });
            const { reply } = await ask('My plan: one week of videos, then a senior job. Is it good?');
            assert.match(reply, /^### What is wrong with it\n\n- \*\*Too short\*\*: one week\.\n- \*\*No proof/); assert.match(reply, /two months\.\n2\. \*\*Projects\*\* build two\.\n3\. /);
            assert.equal(sent[0].messages.at(-1).role, 'system'); assert.match(sent[0].messages.at(-1).content, /Before you send/);
            const { listLines } = await import('../services/tutor-format.mjs');
            assert.equal(listLines('**১. শর্ত** – ক।\n**২. লুপ** – খ।'), '1. **শর্ত** – ক।\n2. **লুপ** – খ।'); assert.equal(listLines('Use version 3. Then stop.'), 'Use version 3. Then stop.');
        });
        await test('an invented keyword percentage is replaced, other percentages stay', async () => {
            const say = async answer => { mock({ kind: 'answer', sections: parts({ answer }) }); return (await ask('How does SEO work? ' + answer.length)).reply; };
            const fixed = await say('Avoid stuffing. Keep keyword density at 1-2%. Then write a title.'); assert.doesNotMatch(fixed, /1-2%/); assert.match(fixed, /Avoid stuffing\. Write naturally[^.]*\. Then write a title\./);
            assert.match(await say('A discount of 20% lowers the price.'), /20%/);
        });
        await test('a lesson example that solves the practice exercise is removed, the rest of the lesson stays', async () => {
            const teach = example => { mock({ kind: 'lesson', sections: parts({ goal: 'Use loops.', steps: '1. **Start**', example, check: 'Try one.' }) }); return tutor().help({ version: 2, lessonId: 'cpp_flow', activityId: 'lesson-content', language: 'en', question: 'Teach me this lesson: ' + example.length, history: [], interaction: null }); };
            const solved = await teach('```cpp\nint countPassing(const std::vector<int>& marks, int passMark) {\n    return 0;\n}\n```');
            assert.doesNotMatch(solved.reply, /countPassing/); assert.match(sent[0].messages.map(m => m.content).join(' '), /must write these functions alone: countPassing, label/); assert.match(solved.reply, /Check yourself/);
            assert.match((await teach('```cpp\nint countEven(const std::vector<int>& v) {\n    return 0;\n}\n```')).reply, /countEven/);
        });
        await test('an idea on a lesson page keeps its text when only the example uses a name of the exercise', async () => {
            // The good answer about const was lost like this in the live test of 28 Dec 2026.
            mock({ kind: 'concept', sections: parts({ what: 'A **static** variable keeps its value between calls.', importance: 'It counts calls.', example: '```cpp\nint addBonus(int v) {\n    return v;\n}\n```', cases: '- **Count:** calls.', exceptions: '- **Threads:** protect it.', practice: 'A visit counter.' }) });
            const { reply } = await tutor().help({ version: 2, lessonId: 'cpp_basics', activityId: 'lesson-content', language: 'en', question: 'What is a static variable?', history: [], interaction: null });
            assert.doesNotMatch(reply, /addBonus/); assert.match(reply, /keeps its value between calls/); assert.match(reply, /A visit counter/); assert.equal(sent.length, 1, 'no second try by the smaller model');
        });
        await test('a reply that is all thinking and no text gets one short second try', async () => {
            const efforts = []; global.fetch = async (_, o) => { efforts.push(JSON.parse(o.body).reasoning_effort); return { ok: true, status: 200, json: async () => ({ choices: [efforts.length === 1 ? { finish_reason: 'length', message: { content: '' } } : { finish_reason: 'stop', message: { content: '@@kind answer\n@@answer\nA load balancer shares requests between servers.' } }] }) }; };
            assert.match((await ask('Why would a shop need two servers?')).reply, /shares requests/); assert.deepEqual(efforts, ['medium', 'low']);
        });
        await test('a follow-up asks for a decision, a new idea for a concept, and Bangla keeps terms in English and stays polite', async () => {
            const { questionRules, plainTerms, finalCheck } = await import('../services/tutor-format.mjs');
            const kinds = (q, talking) => /and the kind: ([^.]*)\./.exec(questionRules('en', true, false, q, talking))[1];
            assert.equal(kinds('Which one should I take for my shop?', true), 'answer, off_topic'); assert.equal(kinds('What is a queue?', false), 'concept, off_topic'); assert.match(kinds('Please teach me loops', true), /lesson/); assert.match(kinds('Is my plan good?', false), /feedback.*ask_first/);
            assert.equal(plainTerms('ক্যাশে পুরোনো মান থাকে, সার্ভারের রেসপন্স ধীর। মেমোরির `ক্যাশ`।'), 'cache-এ পুরোনো মান থাকে, server-এর response ধীর। memory-র `ক্যাশ`।');
            assert.equal(plainTerms('মানগুলো সাজাও, তারপর যোগ কর।'), 'মানগুলো সাজান, তারপর যোগ করুন।'); assert.equal(plainTerms('ভুল নাও হতে পারে।'), 'ভুল নাও হতে পারে।');
            assert.doesNotMatch(finalCheck(false, 'What is a queue?'), /recursion|A\/B/); assert.match(finalCheck(false, 'recursion'), /explicit stack/);
        });
        await test('an example the learner asked for is never left out, and numbers use one kind of digits', async () => {
            const { missesExample, compares } = await import('../services/tutor-format.mjs');
            // The real questions and the real first sentence of 28 Dec 2026.
            assert.ok(missesExample('What is the difference between mean and median? Give one short example.', 'The **mean** is the arithmetic average; the **median** is the middle value of a sorted list.')); assert.ok(compares('গড় আর মধ্যকের পার্থক্য কী? ছোট একটি উদাহরণ দিন।') && !compares('What is a mean?') && !compares('Teach me the difference as a lesson'));
            assert.ok(!/kind: [^.]*concept/.test(formatRules(true, true)) && /kind: [^.]*concept/.test(formatRules(true)));
            assert.ok(missesExample('What is the difference? Give a small example.', 'One is fast.')); assert.ok(missesExample('পার্থক্য কী? একটি উদাহরণ দিন', 'একটি দ্রুত।')); assert.ok(!missesExample('What is it? Give an example.', 'For example, 3 + 4 = 7.')); assert.ok(!missesExample('Explain it without an example', 'It is fast.')); assert.ok(!missesExample('What is it?', 'It is fast.'));
            const replies = async (list, question) => { let n = 0; const bodies = []; global.fetch = async (_, o) => { bodies.push(JSON.parse(o.body)); const a = list[Math.min(n++, list.length - 1)]; return a ? { ok: true, status: 200, json: async () => ({ choices: [{ message: { content: JSON.stringify({ kind: 'answer', sections: parts({ answer: a }) }) } }] }) } : { ok: false, status: 500, headers: { get: () => null } }; }; return { reply: (await ask(question)).reply, bodies }; };
            const better = await replies(['The mean uses every value.', 'The mean uses every value. For example, 2 and 4 give 3.'], 'Mean or median? With an example.'); assert.match(better.reply, /2 and 4 give 3/); assert.equal(better.bodies.length, 2); assert.match(better.bodies[1].messages.at(-1).content, /left out: one tiny example/);
            assert.equal((await replies(['The mean uses all values.', null], 'Mean or median, with an example please?')).reply, 'The mean uses all values.', 'a correct answer is kept when the second try fails');
            assert.match((await replies(['গড় হলো 26.৪, আর মোট ১৩২।'], 'গড় কত হবে?')).reply, /26\.4, আর মোট ১৩২/);
        });
        let worst = 9999;
        await test('an answer says what, why, in which cases, the exceptions and the real use, and can be taken deeper', async () => {
            const full = { reason: 'The mean adds every value.', cases: '- **Exam marks:** use the mean. - **Salaries:** use the median.', exceptions: '- With 5, 5, 5 both are 5.', work: 'A shop reports the median order.' };
            mock({ kind: 'answer', sections: parts({ work: full.work, answer: 'The mean is the average, for example 2 and 4 give 3.', cases: full.cases, reason: full.reason, exceptions: full.exceptions }) });
            const { reply } = await ask('Mean vs median, one example'); const at = ['The mean is the average', '### Why\n', '### How it is used in different cases', '### Exceptions and limits', '### Where you use it at work'].map(h => reply.indexOf(h)); assert.ok(at.every((n, i) => n >= 0 && (!i || n > at[i - 1])), reply); assert.match(reply, /use the mean\.\n- \*\*Salaries/);
            const concept = { what: 'A loop repeats work.', basis: 'A condition.', importance: 'Less code.', theory: 'Test, run, repeat.', practice: 'Totals of a bill.', example: 'i = 0, 1, 2 adds 3.', check: 'How often?' }; let n = 0; const bodies = [];
            global.fetch = async (_, o) => { bodies.push(JSON.parse(o.body)); const more = n++ ? { cases: '- **List:** each item.', exceptions: '- **Endless:** never false.' } : {}; return { ok: true, status: 200, json: async () => ({ choices: [{ message: { content: JSON.stringify({ kind: 'concept', sections: parts({ ...concept, ...more }) }) } }] }) }; };
            assert.match((await ask('What is a loop, really?')).reply, /### How it is used in different cases[\s\S]*### Exceptions and limits[\s\S]*### In practice/); assert.match(bodies[1].messages.at(-1).content, /left out: the part cases; the part exceptions/);
            // The buttons under an answer are study questions, and one request with a long Bangla history still fits the free limit.
            const { UI } = require('../prototype/tutor-panel.js'), { scopeCheck } = await import('../services/tutor-scope.mjs'), { solutionRequest } = await import('../services/cpp-tutor-protection.mjs'), { estimateTokens } = await import('../services/tutor-budget.mjs');
            for (const l of ['en', 'bn']) for (const [, q] of UI[l].more) { assert.equal(scopeCheck(q), null, q); assert.equal(solutionRequest(q), false, q); }
            for (const id of sectorIds) for (const m of sector(id).modules) { mock({ kind: 'answer', sections: parts({ answer: 'যেমন 2 আর 4-এর গড় 3।' }) }); await ask(UI.bn.more[0][1], { sector: id, module: m.id, language: 'bn', history: [{ role: 'user', content: 'লুপ কী? '.repeat(20) }, { role: 'assistant', content: 'লুপ মানে একই কাজ বারবার করা। '.repeat(60) }] }); const body = sent.at(-1); assert.ok(body.max_completion_tokens >= 1800, id); assert.ok(body.messages.reduce((x, y) => x + estimateTokens(y.content) + 6, 250) + body.max_completion_tokens <= 7600, id + '/' + m.id + ' is too large'); worst = Math.min(worst, body.max_completion_tokens); }
        });
        await test('sums are worked out by the server: marked ones are filled in, wrong ones are corrected, right ones are left alone', async () => {
            const { calculate, fillSums, checkSums } = await import('../services/tutor-math.mjs'), fixed = t => checkSums(t).wrong.map(w => w.said + ' ' + w.right).join();
            assert.deepEqual(['mean(1, 2, 3, 100)', 'median(3, 1, 100, 2)', '2^3^2', '-2^2', '17 % 5', 'round(10 / 3, 1)', '(1 + 2) * 3'].map(calculate), [26.5, 2.5, 512, -4, 2, 3.3, 9]);
            for (const t of ['process.exit(1)', 'constructor(1)', '1 / 0', 'x + 1', '', '('.repeat(290), 'mean()', '1; 2']) assert.equal(calculate(t), null, t);
            assert.equal(fillSums('It is [[= median(1, 2, 3, 100)]], not [[= x + 1]].').text, 'It is 2.5, not `x + 1`.'); assert.equal(fillSums('if [[ $a = 1 ]]').text, 'if [[ $a = 1 ]]');
            // The four wrong averages of the live check on 28 Dec 2026, as they were written.
            assert.equal(fixed('- **Skewed set with outlier:** 1, 2, 3, 100 – mean = 25.5, median = 2.5.'), '25.5 26.5'); assert.equal(fixed('- **Salary data:** 30k, 35k, 40k, 45k, 100k – mean = 48k, median = 40k.'), '48 50');
            assert.equal(fixed('120, 130, 140, 500, 520 – mean ≈ 240, median = 140.'), '240 282'); assert.equal(fixed('usage counts: 12, 15, 20, 22, 25, 100, 105. Mean = 38.33, median = 22.'), '38.33 42.71');
            assert.equal(fixed('2, 5, 9, 12, 100-এর গড় 25, মধ্যক 9।'), '25 25.6'); assert.equal(fixed('So 5 * 4 * 3 * 2 * 1 = 125.'), '125 120'); assert.equal(fixed('৩ + ৫ = ৯'), '9 8');
            for (const t of ['2, 5, 9, 12, 100-এর গড় 25.6, মধ্যক 9।', '17 / 5 = 3', '3/4 = 75%', '10 / 3 = 3.33', '0.1 + 0.2 = 0.30000000000000004', '2147483647 + 1 = -2147483648', '"1" + "1" = 11', 'x + 3 * 2 = 10', '1,200 + 300 = 1,500', '2, 4, 100: without the 100 the mean = 3', '1.3 / 270 = 4.8 mA', '255 + 1 = 0 because a uint8 wraps']) assert.equal(fixed(t), '', t);
            const lessons = path.join(root, 'prototype/careers/sector-lessons'); for (const f of fs.readdirSync(lessons)) for (const line of fs.readFileSync(path.join(lessons, f), 'utf8').split('\n')) assert.equal(fixed(line), '', f + ': ' + line.slice(0, 200));
            let n = 0; const bodies = [], reply = list => { n = 0; bodies.length = 0; global.fetch = async (_, o) => { bodies.push(JSON.parse(o.body)); return { ok: true, status: 200, json: async () => ({ choices: [{ message: { content: JSON.stringify(list[Math.min(n++, list.length - 1)]) } }] }) }; }; };
            reply([{ kind: 'answer', sections: parts({ answer: 'For example, 1, 2, 3, 100: mean = 25.5, and [[= 2 + 2]] values.' }) }]); assert.match((await ask('Mean, with one example?')).reply, /mean = 26\.5, and 4 values/); assert.equal(n, 1, 'one wrong number is corrected without a second AI call');
            reply([{ kind: 'answer', sections: parts({ answer: 'For example, 1, 2, 3, 100: mean = 25.5. That 25.5 is far above 2.' }) }, { kind: 'answer', sections: parts({ answer: 'For example, 1, 2, 3, 100: mean = 26.5. That is far above 2.' }) }]); assert.match((await ask('Mean, with an example please?')).reply, /mean = 26\.5\. That is far/); assert.match(bodies[1].messages.at(-1).content, /the mean of 1, 2, 3, 100 is 26\.5, not 25\.5/);
        });
        await test('a comparison is a table with one example that shows the difference, uses our own lesson, and says nothing twice', async () => {
            const { checkSums, onceEach } = await import('../services/tutor-math.mjs'), { tutorNote } = await import('../services/tutor-notes.mjs'), { spokenBangla } = await import('../services/tutor-format.mjs'), question = 'What is the difference between mean and median? Give one short example.';
            // Copied from the live replies of version 5.1.
            assert.equal(onceEach('mean = 106/4 = 26.5 = 26.5; 3 * 2 = 6 = 6. x = 2 = 20'), 'mean = 106/4 = 26.5; 3 * 2 = 6. x = 2 = 20');
            const left = checkSums('- **Left-skewed:** mean < median, e.g., 0, 1, 2, 3.\n- **Right:** mean > median, e.g., 1, 2, 3, 100.'); assert.equal(left.text, '- **Left-skewed:** mean < median.\n- **Right:** mean > median, e.g., 1, 2, 3, 100.'); assert.ok(left.spread);
            assert.equal(onceEach('1020000 ÷ 3 = 346666.67 ≈ 346 667'), '1020000 ÷ 3 = 346666.67'); assert.equal(onceEach('`3 * 2 = 6` = 6'), '`3 * 2 = 6`'); assert.equal(onceEach('26.5 ≈ 346 700'), '26.5 ≈ 346 700');
            assert.equal(spokenBangla('গড় ও মধ্যক। বেতন ডেটা বিকৃত হলে'), 'গড় আর মধ্যক। বেতন ডেটা একদিকে হেলে থাকলে');
            assert.equal(spokenBangla('নিজেই নিজেরকে কল করা, রিকর্শিভ, recursionের `aের`'), 'নিজেই নিজেকে কল করা, recursive, recursion-এর `aের`'.replace('নিজেই নিজেকে', 'নিজেকে'));
            const list = [['answer', 'The **mean** shares the total equally; the **median** is the middle value.'], ['names', 'Mean | Median'], ['row', 'How | add and divide | sort, take the middle'], ['row', 'One huge value | pulls it | hardly moves it'], ['example', '2, 3, 4: mean [[= mean(2, 3, 4)]]. With 100 instead of 4 it is [[= mean(2, 3, 100)]].'], ['cases', '- **Salaries:** median.'], ['exceptions', '- 5, 5, 5 gives 5 for both.']].map(([part, text]) => ({ part, text }));
            mock({ kind: 'compare', sections: list }); const { reply } = await ask(question, { sector: 'data-science' });
            assert.match(reply, /\|  \| Mean \| Median \|\n\| --- \| --- \| --- \|\n\| How \| add and divide/); assert.match(reply, /### One example\n\n2, 3, 4: mean 3\. With 100 instead of 4 it is 35\.[\s\S]*### Which one to use, and when[\s\S]*### Exceptions and limits[\s\S]*There is a lesson on this/); assert.equal(sent.length, 1);
            const all = sent[0].messages.map(m => m.content).join('\n'); assert.match(all, /SkillBridge's own lesson[\s\S]*The middle and the spread/); assert.doesNotMatch(all, /- "concept":/);
            // A cell with | inside becomes a list; too few rows, or the parts of one idea, are asked for again and kept if that fails.
            mock({ kind: 'compare', sections: list.map(s => s.part === 'row' ? { ...s, text: 'Or | `a||b` | `a or b`' } : s) }); assert.match((await ask('What is the difference between or and || in code?', { sector: 'backend' })).reply, /- \*\*Or:\*\* Mean: `a\|\|b`; Median: `a or b`/);
            let n = 0; const bodies = []; global.fetch = async (_, o) => { bodies.push(JSON.parse(o.body)); return n++ ? { ok: false, status: 500, headers: { get: () => null } } : { ok: false, status: 400, headers: { get: () => null }, json: async () => ({ error: { failed_generation: JSON.stringify({ kind: 'concept', sections: parts({ what: 'গড় সব মানের ভাগ, মধ্যক মাঝের মান।', basis: 'b', theory: 't', example: 'যেমন 1, 2, 9।' }) }) } }) }; };
            const kept = await ask('গড় আর মধ্যকের পার্থক্য কী? ছোট একটি উদাহরণ দিন।', { sector: 'data-science', language: 'bn' }); assert.equal(n, 2); assert.match(bodies[1].messages.at(-1).content, /kind compare/); assert.match(kept.reply, /^গড় সব মানের[\s\S]*### একটি উদাহরণ\n\nযেমন 1, 2, 9।/); assert.doesNotMatch(kept.reply, /\nt\n/);
            // Found in the live replies of 5.2: one result twice across lines and with commas; SQL's 1 = 1 stays.
            const { fillSums } = await import('../services/tutor-math.mjs'), once = t => onceEach(fillSums(t).text); assert.equal(once('returns [[= 1 * 1]] = [[= 1]].\n- Next'), 'returns 1 * 1 = 1.\n- Next'); assert.equal(once('**Mean:** [[= (1000+2000+100000)/3]] ≈ 34,333.33'), '**Mean:** (1000+2000+100000)/3 ≈ 34,333.33'); assert.equal(once('(5+7+9+100)/4 = [[= (5+7+9+100)/4]] = [[= 121/4]] = 30.25\n- **Median**'), '(5+7+9+100)/4 = 30.25\n- **Median**'); assert.equal(once("' OR 1 = 1 --"), "' OR 1 = 1 --"); assert.equal(once('[[= 2 + 2]] = 5'), '4 = 5');
            // In Bangla the facts come first in English; the learner never sees them.
            mock({ facts_in_english: ['HIDDEN: the median resists outliers.'], kind: 'compare', sections: list.map(s => ({ ...s, text: { answer: 'গড় সব মান ভাগ করে, median মাঝের মান।', names: 'গড় | Median', row: 'হিসাব | সব যোগ করে ভাগ | সাজিয়ে মাঝেরটি', example: 'যেমন 2, 3, 100: গড় 35, median 3।', cases: '- **বেতন:** median নিন।', exceptions: '- সব মান এক হলে দুটিই এক।' }[s.part] })) }); const bn = await ask('গড় আর মধ্যকের তফাত কী? উদাহরণ দিন।', { sector: 'data-science', language: 'bn' }); assert.doesNotMatch(bn.reply, /HIDDEN/); assert.match(bn.reply, /^গড় সব মান/); assert.equal(sent[0].response_format, undefined); assert.match(sent[0].messages[0].content, /First write the part facts/);
            mock({ kind: 'answer', sections: parts({ answer: 'x' }) }); await ask('What is a queue?', { sector: 'backend' }); assert.doesNotMatch(sent[0].messages[0].content, /- "lesson":|- "feedback":/); await ask('Teach me this module', { sector: 'backend' }); assert.match(sent[1].messages[0].content, /- "lesson":/);
            // The right lesson, or none: a wrong one is worse.
            const { plainFormulas } = await import('../services/tutor-format.mjs');
            assert.equal(plainFormulas(String.raw`Force is \(F = m \times a\), and \[E_k = \frac{1}{2}mv^2\] in $\frac{a + b}{c}$.`), 'Force is F = m × a, and E_k = 1/2mv² in (a + b)/c.');
            assert.equal(plainFormulas('It costs $5 to $10. `\\(x\\)`'), 'It costs $5 to $10. `\\(x\\)`');
            for (const [q, id, title] of [['Recursion কী?', 'backend', /Recursion/], ['What is an index?', 'database', /index/i], ['What does static mean?', 'backend', null], ['I am stuck. Where do I start?', 'data-science', null]]) { const t = tutorNote(q, id, 'en')?.title; title ? assert.match(t, title) : assert.equal(t, undefined, q); }
            mock({ kind: 'answer', sections: parts({ answer: 'Try the first task.' }) }); await ask('What is a median here?', { sector: 'data-science', lab: sector('data-science').labs[0].id }); assert.doesNotMatch(sent[0].messages.map(m => m.content).join(), /SkillBridge's own lesson/, 'not during a protected task');
        });
        await test('a reply that Groq cut off is rescued, and the Bangla uses spoken words outside code', async () => {
            const { rescue, spokenBangla } = await import('../services/tutor-format.mjs'); let n = 0;
            const cut = '{"kind":"answer","sections":[{"part":"answer","text":"A stack is last in, first out.\\nFor example a pile of plates."},{"part":"reason","text":"The last pla'; assert.equal(rescue(cut).sections.length, 1); assert.equal(rescue('{"verdict":"mistake","kind":"answer"}'), null); assert.equal(rescue('no JSON'), null);
            global.fetch = async () => { n++; return { ok: false, status: 400, headers: { get: () => null }, json: async () => ({ error: { code: 'json_validate_failed', failed_generation: cut } }) }; };
            assert.match((await ask('What is a stack, in short?')).reply, /pile of plates/); assert.equal(n, 1);
            // Refused without any text: one more try, then our own material with advice that fits.
            const log = console.error; console.error = () => {}; n = 0; global.fetch = async () => { n++; return { ok: false, status: 400, headers: { get: () => null }, json: async () => ({ error: {} }) }; };
            try { const own = await ask('What is a queue, in short?'); assert.equal(n, 2); assert.match(own.reply, /could not finish a good answer this time/); assert.doesNotMatch(own.reply, /free limit/); } finally { console.error = log; }
            assert.equal(spokenBangla('লুপ এবং রিকর্শন সঠিক। `এবং` ক্যাটেগরি গুলোকে'), 'লুপ আর recursion ঠিক। `এবং` ক্যাটেগরিগুলোকে');
            const { codeLanguage } = await import('../services/sector-content.mjs'); mock({ kind: 'answer', sections: parts({ answer: 'x' }) }); await ask('What is a loop here?', { sector: 'backend' }); assert.match(sent[0].messages[0].content, /Code in examples: JavaScript/); for (const id of sectorIds) assert.ok(codeLanguage(id));
        });
        await test('an unusable reply is asked for once more, then the learner gets our own material instead of an error', async () => {
            const lesson = (o = {}) => tutor().help({ version: 2, lessonId: 'cpp_flow', activityId: 'lesson-content', language: 'en', question: 'Teach me loops ' + Math.random(), history: [], interaction: null, ...o });
            let n = 0; const answers = list => { n = 0; global.fetch = async () => { const a = list[Math.min(n++, list.length - 1)]; return a.status ? { ok: false, status: a.status, headers: { get: () => a.after } } : { ok: true, status: 200, json: async () => ({ choices: [{ message: { content: JSON.stringify(a) } }] }) }; }; };
            const log = console.error; console.error = () => {};
            try {
                answers([{ kind: 'answer', sections: [] }, { kind: 'answer', sections: parts({ answer: 'Second try.' }) }]); assert.equal((await lesson()).reply, 'Second try.'); assert.equal(n, 2);
                answers([{ kind: 'answer', sections: [] }]); let help = await lesson(); assert.equal(n, 2, 'never more than one more try'); assert.equal(help.source, 'reviewed'); assert.match(help.reply, /could not finish a good answer[\s\S]*### The main ideas/); assert.doesNotMatch(help.reply, /correct answer/i);
                help = await lesson({ language: 'bn', question: 'লুপ শেখান' }); assert.match(help.reply, /উত্তর শেষ করতে পারেনি[\s\S]*### মূল কথাগুলো/); answers([{ status: 500 }]); assert.match((await lesson()).reply, /cannot answer right now[\s\S]*### The main ideas/); answers([{ kind: 'answer', sections: [] }]);
                for (const id of sectorIds) for (const place of [{ module: null, lab: null }, { module: sector(id).modules[0].id, lab: null }, { module: null, lab: sector(id).labs[0].id }]) for (const language of ['en', 'bn']) { const own = await ask('Teach me', { sector: id, language, ...place }); assert.equal(own.source, 'reviewed'); assert.ok(own.reply.length > 200 && !/undefined|\[object/.test(own.reply), id); }
                const lab = sector('data-science').labs[0]; if (lab.solution) assert.ok(!(await ask('Teach me', { sector: 'data-science', lab: lab.id })).reply.includes(lab.solution));
                const history = [{ role: 'user', content: 'a' }, { role: 'assistant', content: 'b' }]; await assert.rejects(() => lesson({ history }), 'a follow-up says that it failed, it does not repeat the lesson');
                answers([{ status: 429, after: '7200' }]); await assert.rejects(() => lesson({ history, question: 'And then?' }), e => e.statusCode === 503 && e.retryAfter > 3500);
            } finally { console.error = log; }
        });
        await test('problems seen in live replies stay fixed: retired tools, mixed language, "I do not know", and corrections that give the task away', async () => {
            const { teachesRetired, mixesBangla, mistakeRules } = await import('../services/tutor-format.mjs');
            assert.equal(teachesRetired('Set up the test in Google Optimize.', ''), true); assert.equal(teachesRetired('Google Optimize was discontinued in 2023.', ''), false); assert.equal(teachesRetired('Google Optimize splits traffic.', 'What is Google Optimize?'), false);
            assert.equal(mixesBangla('মনে হচ্ছে আপনি ভেবেছেন that files leak.', 'en', 'q'), true); assert.equal(mixesBangla('The word ভাষা means language.', 'en', 'q'), false); assert.equal(mixesBangla('মনে হচ্ছে আপনি ভেবেছেন', 'bn', 'q'), false);
            assert.doesNotMatch(mistakeRules('check', 'en'), /ভেবেছেন/); assert.doesNotMatch(mistakeRules('check', 'bn'), /start with "It looks/); assert.match(mistakeRules('check', 'en', true), /never guess what they thought/); assert.doesNotMatch(mistakeRules('check', 'en', true), /start with "It looks/);
            const fixOf = async fix => { mock({ ...good, mistakes: [{ ...good.mistakes[0], fix }] }); return (await send()).mistakes[0].fix; };
            const real = (await (mock(good), send())).mistakes[0].fix; assert.ok(real, 'a one-line correction is shown');
            assert.equal(await fixOf(real + '\n' + real), ''); assert.equal(await fixOf('std::string label(int marks) { if (marks >= 80) return "A+"; else return "Fail"; }'), '');
            mock({ ...good, weaknesses: ['No order by month\",\"Nothing is tested'] }); assert.deepEqual((await send()).weaknesses, ['No order by month', 'Nothing is tested']);
        });
        await test('a career that has a skills check but no modules here, like Software Engineer, can explain a missed question, and nothing else', async () => {
            const { SectorChecks } = require('../prototype/sector-plan-core.js'), { sectorChecks } = await import('../services/sector-content.mjs'), id = 'software-engineer', had = sectorChecks(id);
            const list = had?.questions || [{ id: 'x-1', module: 'x', q: ['What is 2 + 2?', '২ + ২ কত?'], options: [['4', '৪'], ['5', '৫']], answer: 0, why: ['Two and two make four.', 'দুই আর দুই চার।'] }];
            if (had) { const q = list[0]; mock({}); const log = console.error; console.error = () => {}; const help = await ask('Explain', { sector: id, interaction: { type: 'check', questionId: q.id, answer: -1, followUp: false } }); console.error = log; assert.equal(help.source, 'reviewed'); assert.ok(help.reply.includes('I do not know')); }
            await assert.rejects(() => ask('Teach me', { sector: id }), e => e.statusCode === 400);
            await assert.rejects(() => ask('Teach me', { sector: 'not-a-sector', interaction: { type: 'check', questionId: list[0].id, answer: -1, followUp: false } }), e => e.statusCode === 400);
            assert.ok(SectorChecks);
        });
        await test('a long conversation is shortened to fit the free plan, newest turns first', async () => {
            const { fitRequest, estimateTokens } = await import('../services/tutor-budget.mjs');
            const turn = (role, content) => ({ role, content }), long = 'বাংলা উত্তর '.repeat(330);
            const history = [0, 1, 2].flatMap(i => [turn('user', 'প্রশ্ন ' + i), turn('assistant', long + i)]);
            const { messages, outputTokens } = fitRequest({ before: [turn('system', 'rule '.repeat(2400))], history, after: [turn('user', 'শেষ প্রশ্ন')], outputTokens: 3072 });
            const total = messages.reduce((n, m) => n + estimateTokens(m.content), 0) + outputTokens;
            assert.ok(total < 8000, String(total)); assert.equal(messages.at(-1).content, 'শেষ প্রশ্ন'); assert.equal(messages.filter(m => m.role === 'user').length, messages.filter(m => m.role === 'assistant').length + 1);
            const short = [turn('user', 'a'), turn('assistant', 'b')]; assert.deepEqual(fitRequest({ before: [], history: short, after: [turn('user', 'c')], outputTokens: 3072 }), { messages: [...short, turn('user', 'c')], outputTokens: 3072 });
        });
        await test('every lesson can be taught in its own words without being taken for a leaked quiz answer, but a named answer is still stopped', async () => {
            const { resolveTutor, tutorPolicy, leaksTutorAnswer } = await import('../services/cpp-tutor-context.mjs'), { pageLessonIds } = await import('../services/cpp-tutor-pages.mjs');
            for (const id of pageLessonIds()) for (const language of ['en', 'bn']) {
                const r = resolveTutor({ version: 2, lessonId: id, activityId: 'lesson-content', language, question: 'x', history: [], interaction: null }, tutorPolicy({}));
                for (const text of [...r.context.sections.map(s => s.text), ...r.context.takeaways, ...r.context.commonMistakes]) assert.equal(leaksTutorAnswer(text, r), false, id + ' ' + text);
                for (const a of r.checkAnswers) for (const text of [`The correct answer is ${a}.`, `The answer is: **${a}**`, `সঠিক উত্তর হলো ${a}।`]) assert.equal(leaksTutorAnswer(text, r), true, id + ' ' + text);
            }
        });
        await test('the page tells the learner how long to wait, and the daily budget renews after a day', async () => {
            const { limitedText } = require('../prototype/cpp-mistake-help.js'), at = s => ({ headers: { get: () => s } });
            assert.match(limitedText(at(null), 'en'), /in a minute/); assert.match(limitedText(at('840'), 'en'), /about 14 minutes/); assert.match(limitedText(at('7200'), 'bn'), /প্রায় 2 ঘণ্টা/);
            const { createAiLimits } = await import('../services/ai-limits.mjs'); let time = 0; const limits = createAiLimits({ AI_REQUEST_BUDGET: '1' }, () => time);
            limits.reserve()(); time = 3600000; assert.throws(() => limits.reserve(), e => e.statusCode === 503 && e.retryAfter === 82800); time = 86400001; limits.reserve()();
        });
        await test('the review and tutor panels write text only, and the pages load them before they are used', () => {
            for (const file of ['code-review.js', 'tutor-panel.js', 'sector-tutor.js']) { const js = fs.readFileSync(path.join(root, 'prototype', file), 'utf8'); assert.doesNotMatch(js, /innerHTML|insertAdjacentHTML|document\.write/, file); }
            const lesson = fs.readFileSync(path.join(root, 'prototype/cpp-lesson.html'), 'utf8');
            assert.ok(lesson.indexOf('tutor-panel.js') > 0 && lesson.indexOf('tutor-panel.js') < lesson.indexOf('cpp-topic-tutor.js'));
            for (const page of ['cpp.html', 'cpp-lesson.html']) assert.match(fs.readFileSync(path.join(root, 'prototype', page), 'utf8'), /code-review\.js/);
            const { UI } = require('../prototype/code-review.js'); assert.deepEqual(Object.keys(UI.en), Object.keys(UI.bn));
        });
    } finally { clearInterval(keepAlive); }
    console.log('\n' + groups + ' groups passed; mocked AI only.');
})().catch(e => { console.error(e); process.exit(1); });
