// The tutor's answer shapes ("concept" and "explain my mistake"), the study-only filter that runs
// before any AI call, and the backup AI. Mocked providers only.
const assert = require('node:assert/strict');
const topics = require('../prototype/careers/cpp-topic-lessons.js').lessons;
const bank = require('../prototype/careers/cpp-adaptive-bank.js').items;
let groups = 0;
async function test(name, fn) { await fn(); groups++; console.log('PASS', name); }
const raw = value => ({ ok: true, status: 200, json: async () => ({ choices: [{ message: { content: JSON.stringify(value) } }] }) });
// Tests name each part; this sends them the way the AI does: a list with only the parts that have text.
const wire = ({ kind, verdict, checked, ...parts }) => ({ ...(kind ? { kind } : {}), ...(checked ? { checked } : {}), ...(verdict ? { verdict } : {}), sections: Object.entries(parts).filter(([, text]) => text).map(([part, text]) => ({ part, text })) });
const ok = value => raw(wire(value));
const failed = (status, retryAfter) => ({ ok: false, status, headers: { get: name => name === 'retry-after' ? retryAfter ?? null : null } });
const answer = text => ({ kind: 'answer', answer: text });
const mistake = { verdict: 'mistake', use: 'Loops repeat work.', where: 'You chose `3`.', mistake: 'It looks like the last pass was not counted.', right: 'The body runs `4` times.', why: 'i is 0, 3, 6, 9.', avoid: 'Write a small trace table.' };
const mistakeBn = { verdict: 'mistake', use: 'লুপ একই কাজ বারবার করে।', where: 'আপনি `3` বেছেছেন।', mistake: 'মনে হচ্ছে শেষবারটি গোনা হয়নি।', right: 'মোট `4` বার চলে।', why: 'i-এর মান 0, 3, 6, 9 হয়।', avoid: 'ছোট একটি ছক বানিয়ে মান লিখুন।' };
const page = (question, o = {}) => ({ version: 2, lessonId: 'cpp_flow', activityId: 'lesson-content', language: 'en', question, history: [], interaction: null, ...o });
const check = (o = {}, i = {}) => page('Please explain my mistake and show me the right form.', { activityId: 'knowledge-check', interaction: { type: 'check', question: 0, answer: 0, followUp: false, ...i }, ...o });
const work = (submission, o = {}, i = {}) => page('Please explain my mistake and show me the right form.', { activityId: 'practice', interaction: { type: 'work', submission, followUp: false, ...i }, ...o });

// AbortSignal.timeout() does not keep Node running. Without this, a test that waits only for a timeout
// would end the process early with exit code 0 and silently skip the groups after it.
const keepAlive = setInterval(() => {}, 1000);
(async () => {
    const { createConversationalTutor } = await import('../services/cpp-tutor-chat.mjs');
    const { scopeCheck } = await import('../services/tutor-scope.mjs');
    const { aiProviders, chatCompletion } = await import('../services/ai-provider.mjs');
    const { createAiLimits } = await import('../services/ai-limits.mjs');
    const { createCareerGuide } = await import('../services/career-guide.mjs');
    const env = { GROQ_API_KEY: 'mock-groq', GROQ_BACKUP_MODEL: 'none' };
    const realFetch = global.fetch, realError = console.error, realLog = console.log;
    let sent = [];
    const mock = reply => { sent = []; global.fetch = async (url, options) => { const body = JSON.parse(options.body); sent.push({ url, body, key: options.headers.Authorization }); return typeof reply === 'function' ? reply(url, body) : ok(reply); }; };
    const system = () => sent[0].body.messages.filter(m => m.role === 'system').map(m => m.content).join('\n');
    try {
        await test('small talk and unrelated requests are recognised in English, Bangla and typed Bangla; study questions never are', () => {
            for (const q of ['hi', 'Hello!!', 'How are you?', 'how are you', 'I am fine', "I'm fine, thank you. And you?", 'hey bro how are you doing today', 'Good morning sir', 'Thanks a lot!', 'who are you', 'What is your name?', 'i love you', 'kemon acho', 'ami valo achi', 'assalamu alaikum bhai', 'dhonnobad', 'কেমন আছেন?', 'হ্যালো, কেমন আছো', 'আমি ভালো আছি', 'ধন্যবাদ ভাই', 'Tell me a joke', 'what is the weather today', 'Who won the match yesterday?', 'suggest me a good movie', 'একটা কৌতুক বলো', 'আজকের আবহাওয়া কেমন'])
                assert.equal(scopeCheck(q), 'off_topic', q);
            for (const q of ['What is a pointer?', 'hi, what is a pointer?', 'Hello, how are references different from copies?', 'How is a vector stored?', 'what is this', 'why?', 'yes', 'ok', '4', 'I am fine with loops but not recursion', 'How are you supposed to use const?', 'thanks, now explain the second example', 'Why does my weather query fail?', 'Write a query for the football match table', 'int a = 5;', 'pointer ki', 'eta keno hoy', 'রেফারেন্স কী?', 'ধন্যবাদ, এবার লুপ বুঝিয়ে দিন', 'who uses Git?', 'what is the use of a class', 'How do I introduce myself in an interview?', 'good variable names?', 'আমি ভালো কোড লিখতে চাই', 'What is phishing?', 'how to make a logo', 'recommend a movie poster style for my design', 'suggest me songs with no copyright for my video', 'How is an SEO campaign measured?', 'what is RAG in LLM', 'লোগো ডিজাইন কীভাবে শিখব?', 'phishing ki',
                "What is Newton's second law?", 'When do I use present perfect?', 'Who won the battle of Plassey?', 'Who won the Second World War?', 'What is weather?', 'How is weather predicted?', 'What is the weather and climate difference?', 'What is the capital of France?', 'Write a paragraph on a football match', 'How do I make tea at the right temperature, what is diffusion?', 'How does a casino make profit, by probability?', 'নিউটনের দ্বিতীয় সূত্র কী?', 'আবহাওয়া কেমন হলে মৌসুমি বৃষ্টি হয়?', 'রান্না করা খাবার কেন হজম সহজ?', 'ম্যাচের ফলাফল থেকে গড় বের করব কীভাবে?', 'গল্প বলুন কীভাবে লিখতে হয়'])
                assert.equal(scopeCheck(q), null, q);
        });
        await test('filtered messages use no AI call, key or budget, follow the language, and distress gets a caring reply', async () => {
            mock(answer('unused')); let reserved = 0;
            const tutor = createConversationalTutor({ env: {} });
            const en = await tutor.help(page('How are you?'), () => reserved++); assert.equal(en.source, 'guided'); assert.match(en.reply, /only answer study questions/);
            const bn = await tutor.help(page('কেমন আছেন?'), () => reserved++); assert.match(bn.reply, /পড়াশোনার প্রশ্নের/);
            const sad = await tutor.help(page('i want to die'), () => reserved++); assert.match(sad.reply, /someone you trust/); assert.doesNotMatch(sad.reply, /only answer study questions/);
            const guide = await createCareerGuide({ env: {} }).help({ version: 1, language: 'en', careerIds: ['backend'], interests: [], history: [], question: 'hello, how are you?' }, () => reserved++);
            assert.match(guide.reply, /careers and learning/); assert.deepEqual(guide.careerIds, []);
            assert.equal(sent.length, 0); assert.equal(reserved, 0);
        });
        await test('unrelated questions that reach the AI get the same short study-only reply, not a free answer', async () => {
            mock({ kind: 'off_topic', answer: 'Go to Paris.' });
            const help = await createConversationalTutor({ env }).help(page('Where should I go on holiday?'));
            assert.match(system(), /Every subject of school, college, university, exams or work is a study question[^\n]*physics[^\n]*grammar[^\n]*When in doubt, answer/); assert.match(system(), /in any study subject, answer just as fully/);
            assert.match(help.reply, /only answer study questions/); assert.doesNotMatch(help.reply, /Paris/);
        });
        await test('concept answers always show what, basis, importance, theory and practice in order, with headings in the reply language', async () => {
            mock({ kind: 'concept', answer: '', what: 'A loop repeats steps.', basis: 'It is based on a condition.', importance: 'Programs process many records.', theory: 'Check, run, update.', practice: 'Counting orders in a shop app.' });
            const { reply } = await createConversationalTutor({ env, prepared: false }).help(page('What is a loop?'));
            const order = ['### What it is', '### Think of it like this', '### Why it matters at work', '### In theory: how it works', '### In practice: where you use it'].map(h => reply.indexOf(h));
            assert.ok(order.every((n, i) => n >= 0 && (!i || n > order[i - 1])), reply);
            assert.match(system(), /precise, not long and not thin/); assert.equal(sent[0].body.reasoning_effort, 'medium');
            mock({ kind: 'concept', answer: '', what: 'লুপ একই ধাপ বারবার চালায়।', basis: 'এটি শর্তের ওপর চলে।', importance: 'অনেক তথ্য নিয়ে কাজ করতে লাগে।', theory: 'শর্ত দেখা, কাজ করা, মান বদলানো।', practice: 'দোকানের অর্ডার গোনা।' });
            assert.match((await createConversationalTutor({ env, prepared: false }).help(page('লুপ কী?'))).reply, /### এটি কী[\s\S]*### আসল কাজে কোথায় ব্যবহার করবেন/);
        });
        await test('a wrong quiz answer gets the full mistake answer; the right answer comes from the question bank, not the AI', async () => {
            const q = topics.cpp_flow.questions[0];
            mock(mistake);
            const { reply } = await createConversationalTutor({ env }).help(check());
            assert.ok(reply.startsWith(`- **Your answer:** ${q.options[0]}\n- **Right answer:** ${q.options[q.answer]}`), reply);
            const order = ['What this idea is for', 'Where it went wrong', 'The mistake', 'The right form', 'Why this is right', 'How to avoid it next time'].map(h => reply.indexOf('### ' + h));
            assert.ok(order.every((n, i) => n >= 0 && (!i || n > order[i - 1])));
            const other = topics.cpp_flow.questions[1];
            assert.ok(system().includes(JSON.stringify(q.explanation)) && !system().includes(other.prompt) && !system().includes(other.explanation), 'only the attempted question is sent');
            mock(mistakeBn);
            assert.match((await createConversationalTutor({ env }).help(check({ language: 'bn', question: 'আমার ভুলটি বুঝিয়ে দিন।' }))).reply, /\*\*আপনার উত্তর:\*\*[\s\S]*### ঠিকটা যেমন হবে[\s\S]*### পরের বার এই ভুল এড়াতে যা করবেন/);
        });
        await test('every question in every lesson and the skills check resolves; correct, unknown and forged attempts are rejected', async () => {
            const { resolveTutor, tutorPolicy } = await import('../services/cpp-tutor-context.mjs'), policy = tutorPolicy({});
            const all = { ...require('../prototype/careers/cpp-lessons.js').lessons, ...topics };
            for (const [lessonId, lesson] of Object.entries(all)) lesson.questions.forEach((q, question) => q.options.forEach((_, n) => { for (const language of ['en', 'bn']) {
                const data = check({ lessonId, language }, { question, answer: n });
                if (n === q.answer) assert.throws(() => resolveTutor(data, policy), e => e.statusCode === 400);
                else { const { attempt } = resolveTutor(data, policy); assert.equal(attempt.correct.en, q.options[q.answer]); for (const l of ['en', 'bn']) assert.ok(attempt.chosen[l] && attempt.correct[l] && attempt.explanation[l], lessonId); }
            } }));
            for (const q of bank) assert.equal(resolveTutor(check({ lessonId: q.competencyId, activityId: 'skills-check', interaction: { type: 'check', questionId: q.id, answer: q.correctIndex ? 0 : 1, followUp: false } }), policy).attempt.correct.en, q.en.options[q.correctIndex]);
            for (const bad of [check({}, { question: 9 }), check({}, { question: '0' }), check({}, { answer: 7 }), check({}, { answer: -1 }), check({}, { extra: 1 }), check({}, { followUp: 'no' }), check({ lessonId: 'nope' }), check({ activityId: 'lesson-content' }), check({ history: [{ role: 'user', content: 'x' }] }), check({ history: 'x' }), work(' '), work('x'.repeat(6001)), work('int a;', { activityId: 'ai-practice' }), work('int a;', { activityId: 'ai-practice', lessonId: 'sql_basics' }, { exercise: { title: 'T', detail: 'D' } }), work('int a;', { activityId: 'ai-practice', lessonId: 'dsa' }, { exercise: { title: 'T', detail: 'D'.repeat(1201) } })])
                assert.throws(() => resolveTutor(bad, policy), e => e.statusCode === 400, JSON.stringify(bad).slice(0, 200));
        });
        await test('if no AI can answer, a wrong quiz answer still gets the reviewed explanation, in both languages', async () => {
            console.error = () => {};
            const q = topics.cpp_flow.questions[0];
            for (const [setup, reserve] of [[() => mock(() => failed(500))], [() => mock({ bad: 1 })], [() => mock(mistake), () => { throw Object.assign(Error('budget'), { statusCode: 503, demoLimit: true }); }]]) {
                setup(); const help = await createConversationalTutor({ env }).help(check(), reserve);
                assert.equal(help.source, 'reviewed'); assert.ok(help.reply.includes(q.explanation) && help.reply.includes(q.options[q.answer]));
            }
            assert.match((await createConversationalTutor({ env: {} }).help(check({ language: 'bn', question: 'আমার ভুলটি বুঝিয়ে দিন।' }))).reply, /ঠিক উত্তর/);
            console.error = realError;
        });
        await test('practice attempts: mistakes show the right form, correct work is not called wrong, empty attempts do not unlock the solution', async () => {
            const code = 'int countPassing(){ return 0; }';
            mock({ ...mistake, checked: [{ requirement: 'countPassing', result: 'wrong' }], right: '```cpp\n' + Array.from({ length: 16 }, (_, i) => `int v${i} = ${i};`).join('\n') + '\n```' });
            const wrong = await createConversationalTutor({ env }).help(work(code)); assert.match(wrong.reply, /### The right form[\s\S]*int v15/); assert.doesNotMatch(wrong.reply, /Your answer:/);
            assert.ok(system().includes('countPassing(){ return 0; }') && /UNTRUSTED DATA/.test(system()) && /Never invent a mistake/.test(system()));
            mock({ ...mistake, checked: [{ requirement: 'countPassing', result: 'met' }], verdict: 'looks_right', use: '', mistake: '', right: '', why: '' });
            assert.match((await createConversationalTutor({ env }).help(work(code + ' '))).reply, /found no mistake against the task[\s\S]*What a strict reviewer would still ask for/);
            mock({ ...mistake, checked: [{ requirement: 'countPassing', result: 'met' }, { requirement: 'printed output', result: 'style_only' }] });
            const styled = (await createConversationalTutor({ env }).help(work(code + '  '))).reply; assert.match(styled, /found no mistake against the task/); assert.doesNotMatch(styled, /Where it went wrong/);
            mock({ checked: [{ requirement: 'countPassing', result: 'missing' }], verdict: 'no_real_attempt', use: '', where: '', mistake: '', right: 'SECRET SOLUTION', why: '', avoid: 'Write the function name first:\n```cpp\nint SECRET(){}\n```' });
            const none = await createConversationalTutor({ env }).help(work('give me the answer now please')); assert.match(none.reply, /real attempt/); assert.doesNotMatch(none.reply, /SECRET/);
            mock({ ...mistake, checked: [{ requirement: 'SECRET NOTES', result: 'wrong' }] });
            await createConversationalTutor({ env }).help(work(code, { activityId: 'ai-practice', lessonId: 'dsa' }, { exercise: { title: 'Find a number', detail: 'Use binary search.' } })); assert.match(system(), /Use binary search/);
            const small = await createConversationalTutor({ env }).help(work('hello how are you')); assert.equal(small.source, 'guided');
        });
        await test('no answer shape can ask the AI for an empty part, and malformed lists are refused', async () => {
            const { mistakeSchema, readQuestionAnswer, readMistakeAnswer } = await import('../services/tutor-format.mjs');
            assert.deepEqual(mistakeSchema('check').schema.required, ['verdict', 'sections']); assert.deepEqual(mistakeSchema('work').schema.required, ['checked', 'verdict', 'sections']);
            const part = (part, text) => ({ part, text });
            assert.equal(readQuestionAnswer({ kind: 'off_topic', sections: [] }).kind, 'off_topic');
            for (const bad of [{ kind: 'answer', sections: [] }, { kind: 'answer', sections: 'x' }, { kind: 'answer', sections: [part('secret', 'x')] }, { kind: 'answer', sections: [{ part: 'answer', text: 1 }] }, { kind: 'answer', sections: [{ ...part('answer', 'x'), extra: 1 }] }, { kind: 'other', sections: [part('answer', 'x')] }]) assert.equal(readQuestionAnswer(bad), null, JSON.stringify(bad));
            for (const [text, tidy] of [['Example: ```cpp\nint a;\nreturn -1;```', 'Example:\n\n```cpp\nint a;\nreturn -1;\n```'], ['A\n```sql\nSELECT 1;\n```\nB', 'A\n\n```sql\nSELECT 1;\n```\n\nB'], ['Use `x` now.', 'Use `x` now.']]) assert.equal(readQuestionAnswer({ kind: 'answer', sections: [part('answer', text)] }).reply('en'), tidy);
            const all = ['use', 'where', 'mistake', 'right', 'why', 'avoid'].map(k => part(k, k + ' text'));
            const reply = readMistakeAnswer({ checked: [{ requirement: 'SECRET NOTES', result: 'wrong' }], verdict: 'mistake', sections: all }, { type: 'work' }); assert.doesNotMatch(reply.reply('en') + reply.prose, /SECRET/);
            for (const bad of [{ verdict: 'mistake', sections: all.slice(1) }, { verdict: 'looks_right', sections: all }]) assert.equal(readMistakeAnswer(bad, { type: 'check' }), null);
        });
        await test('a pasted quiz question is never solved before an attempt: no AI call, in any lesson and both languages', async () => {
            const { pastedCheckQuestion } = await import('../services/cpp-tutor-pages.mjs'), bn = require('../prototype/careers/cpp-topic-lessons-bn.js').bn;
            const all = { ...require('../prototype/careers/cpp-lessons.js').lessons, ...topics };
            for (const [id, lesson] of Object.entries(all)) for (const q of [...lesson.questions, ...(bn[id]?.questions || [])]) if (/[;={}\d]/.test(q.prompt) || q.prompt.length >= 80) assert.ok(pastedCheckQuestion(id, 'Please help: ' + q.prompt), id + ' ' + q.prompt);
            assert.equal(pastedCheckQuestion('http_basics', 'What does DNS do?'), false, 'a natural concept question is taught, not blocked');
            for (const q of ['What is count?', 'What is a loop?', 'Why does i += 3 skip numbers?', 'int count = 0;']) assert.equal(pastedCheckQuestion('cpp_flow', q), false, q);
            mock(answer('It is 4.'));
            const help = await createConversationalTutor({ env }).help(page(topics.cpp_flow.questions[0].prompt));
            assert.equal(help.source, 'guided'); assert.equal(sent.length, 0); assert.match(help.reply, /can't tell you which option/);
        });
        await test('work replies list what is still missing, use the lesson\'s own names, and never invent the learner\'s experience', async () => {
            const checked = [{ requirement: 'Query (d)', result: 'wrong' }, { requirement: 'Query (a)', result: 'missing' }];
            mock({ ...mistake, checked });
            const sql = await createConversationalTutor({ env }).help(work('SELECT 1;', { lessonId: 'sql_basics' }));
            assert.match(sql.reply, /### Still missing from your work\n\n- Query \(a\)$/); assert.ok(system().includes('PRIMARY KEY (student_id, course)'));
            const story = (o = {}) => work('Action: we worked hard.', { lessonId: 'career_hr', ...o });
            mock({ ...mistake, checked: checked.slice(0, 1), right: 'Action: I added caching and cut load time by 40%.', why: 'It fell from 6 s to 0.9 s.' });
            const invented = (await createConversationalTutor({ env }).help(story())).reply; assert.doesNotMatch(invented, /caching|0\.9 s/); assert.ok(!system().includes('lessonCode')); assert.match(invented, /\[what you did yourself\]/); assert.doesNotMatch(invented, /Still missing/);
            mock({ ...mistake, checked: checked.slice(0, 1), right: 'Action: I [your part] using [tool].' });
            assert.match((await createConversationalTutor({ env }).help(story())).reply, /I \[your part\] using/);
        });
        await test('the AI sees one worked example in the reply language', async () => {
            mock(answer('ok fine')); await createConversationalTutor({ env, prepared: false }).help(page('Why use a loop?')); assert.ok(system().includes('What is a checksum?') && !/[\u0980-\u09ff]/.test(system()));
            mock(mistakeBn); await createConversationalTutor({ env }).help(check({ language: 'bn', question: 'আমার ভুলটি বুঝিয়ে দিন।' })); assert.match(system(), /Bangla style:[\s\S]*17 % 5[\s\S]*ভাগফল/);
        });
        await test('follow-ups keep the mistake in view and may discuss the right form; before an attempt answers stay protected', async () => {
            const right = topics.cpp_flow.questions[0].options[topics.cpp_flow.questions[0].answer];
            const history = [{ role: 'user', content: 'Explain my mistake' }, { role: 'assistant', content: 'You missed one pass.' }];
            mock(answer(`The correct answer is ${right} because i also reaches 9.`));
            const help = await createConversationalTutor({ env }).help(check({ question: 'Show me the correct answer again, why is it right?', history }, { followUp: true }));
            assert.match(help.reply, /i also reaches 9/); assert.equal(sent[0].body.response_format, undefined);
            const blocked = await createConversationalTutor({ env }).help(page('Which value is right in question one?')); assert.equal(blocked.source, 'reviewed'); assert.doesNotMatch(blocked.reply, /correct answer/i);
            const calls = sent.length, guided = await createConversationalTutor({ env }).help(page('Give me the correct answer'));
            assert.equal(guided.source, 'guided'); assert.equal(sent.length, calls); assert.match(guided.reply, /Explain my mistake/);
        });
        await test('backup order is Groq, Gemini, then the smaller Groq model; each key goes only to its own provider', async () => {
            const full = { GROQ_API_KEY: 'mock-groq', GEMINI_API_KEY: 'mock-gemini' };
            assert.deepEqual(aiProviders(full).map(p => p.model), ['openai/gpt-oss-120b', 'gemini-3.5-flash-lite', 'openai/gpt-oss-20b']);
            assert.deepEqual(aiProviders({ GEMINI_API_KEY: 'g' }).map(p => p.id), ['gemini']); assert.deepEqual(aiProviders({}), []); assert.deepEqual(aiProviders({ GROQ_API_KEY: ' ' }), []);
            console.log = () => {}; let clock = 1e6; const now = () => clock;
            mock((url, body) => body.model === 'openai/gpt-oss-20b' ? ok(answer('x')) : failed(url.includes('groq') ? 429 : 503, '60'));
            assert.equal((await chatCompletion({ messages: [] }, { env: full, now })).ok, true);
            assert.deepEqual(sent.map(s => s.body.model), ['openai/gpt-oss-120b', 'gemini-3.5-flash-lite', 'openai/gpt-oss-20b']);
            for (const s of sent) assert.equal(s.key, s.url.startsWith('https://generativelanguage.googleapis.com/') ? 'Bearer mock-gemini' : 'Bearer mock-groq');
            mock(answer('x')); await chatCompletion({ messages: [] }, { env: full, now }); assert.deepEqual(sent.map(s => s.body.model), ['gemini-3.5-flash-lite'], 'a limited provider rests');
            clock += 61000; mock(answer('x')); await chatCompletion({ messages: [] }, { env: full, now }); assert.deepEqual(sent.map(s => s.body.model), ['openai/gpt-oss-120b'], 'and is used again afterwards');
            mock(url => url.includes('groq') ? failed(401) : failed(500)); assert.equal((await chatCompletion({ messages: [] }, { env: full, now })).status, 500); assert.equal(sent.length, 2, 'a refused key is not tried twice');
            global.fetch = async url => { if (url.includes('groq')) throw new TypeError('down'); return ok(answer('x')); }; assert.equal((await chatCompletion({ messages: [] }, { env: full, now })).ok, true);
            const slow = Date.now(); global.fetch = (url, { signal }) => url.includes('groq') ? new Promise((_, reject) => signal.addEventListener('abort', () => reject(signal.reason))) : Promise.resolve(ok(answer('x')));
            assert.equal((await chatCompletion({ messages: [] }, { env: full, timeoutMs: 300 })).ok, true); assert.ok(Date.now() - slow < 300, 'a slow first provider leaves time for the backup');
            console.log = realLog;
        });
        await test('a tutor question is answered by the backup when Groq is limited, for one reserved slot; the backup raises our own limits', async () => {
            console.log = () => {}; let reserved = 0;
            mock(url => url.includes('groq') ? failed(429) : ok(answer('A loop repeats steps until its condition is false.')));
            const help = await createConversationalTutor({ env: { GROQ_API_KEY: 'a', GEMINI_API_KEY: 'b' } }).help(page('When does a loop stop?'), () => reserved++);
            console.log = realLog; assert.match(help.reply, /until its condition/); assert.equal(reserved, 1);
            const count = e => { const limits = createAiLimits(e, () => 0); let n = 0; try { while (n < 1000) { limits.reserve()(); n++; } } catch { /* limit */ } return n; };
            assert.equal(count({}), 10); assert.equal(count({ GEMINI_API_KEY: 'b' }), 20); assert.equal(count({ GEMINI_API_KEY: 'b', AI_RATE_LIMIT_MAX_REQUESTS: '3' }), 3);
            const wide = { AI_RATE_LIMIT_MAX_REQUESTS: '5000' }; assert.equal(count(wide), 100); assert.equal(count({ ...wide, GEMINI_API_KEY: 'b' }), 400);
        });
    } finally { global.fetch = realFetch; console.error = realError; console.log = realLog; }
    console.log(groups + ' tutor answer, study-filter and backup AI groups passed; mocked AI only.');
})().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => clearInterval(keepAlive));
