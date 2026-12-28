// Accounts: the server side, joining two versions of saved work, and the whole way in a real browser on two "devices".
// Everything runs against scripts/mock-supabase.cjs. No internet, no real account, no AI call.
const assert = require('node:assert/strict'), fs = require('node:fs'), os = require('node:os'), path = require('node:path'), http = require('node:http');
const { spawn } = require('node:child_process'), { mockSupabase } = require('./mock-supabase.cjs');
const root = path.resolve(__dirname, '..'), Data = require('../prototype/account.js'), Evidence = require('../prototype/cpp-lesson-evidence.js'), Assessment = require('../prototype/cpp-assessment.js');
const pause = ms => new Promise(r => setTimeout(r, ms)); let groups = 0;
const test = async (name, fn) => { await fn(); groups++; console.log('PASS', name); };
async function until(fn, message, tries = 200) { for (let i = 0; i < tries; i++) { if (await fn()) return; await pause(40); } throw Error(message); }
const freePort = () => new Promise(done => { const s = http.createServer().listen(0, '127.0.0.1', () => { const { port } = s.address(); s.close(() => done(port)); }); });
async function site(extra) {
    const port = await freePort(), env = { ...process.env, PORT: String(port), GROQ_API_KEY: '', GEMINI_API_KEY: '', RENDER: '', NODE_ENV: '', HOST: '', SUPABASE_URL: '', SUPABASE_PUBLISHABLE_KEY: '', ACCOUNT_EMAIL: '', ...extra };
    const child = spawn(process.execPath, ['server.mjs'], { cwd: root, env, stdio: ['ignore', 'pipe', 'pipe'] }); let out = ''; child.stdout.on('data', d => { out += d; }); child.stderr.on('data', d => { out += d; });
    const url = 'http://127.0.0.1:' + port; await until(async () => { try { await fetch(url + '/healthz'); return true; } catch { return false; } }, 'Server did not start');
    return { url, stop: () => child.kill(), out: () => out };
}
// A browser without a window: keeps the cookies of one device.
function device(url) {
    const jar = new Map();
    const call = async (route, data, headers = {}) => {
        const r = await fetch(url + route, { redirect: 'manual', method: data === undefined ? 'GET' : 'POST', headers: { Cookie: [...jar].map(c => c.join('=')).join('; '), ...(data === undefined ? {} : { 'Content-Type': 'application/json' }), ...headers }, ...(data === undefined ? {} : { body: typeof data === 'string' ? data : JSON.stringify(data) }) });
        for (const line of r.headers.getSetCookie()) { const [pair] = line.split(';'), at = pair.indexOf('='); if (/Max-Age=0/.test(line)) jar.delete(pair.slice(0, at)); else jar.set(pair.slice(0, at), pair.slice(at + 1)); }
        const text = await r.text(); let body; try { body = JSON.parse(text); } catch { body = text; } return { status: r.status, body, headers: r.headers, cookies: r.headers.getSetCookie(), text };
    };
    return { jar, call, api: (action, data, headers) => call('/api/account' + (action ? '/' + action : ''), data, headers) };
}
const PASS = 'blue river lamp';

(async () => {
    const mock = mockSupabase(), base = await mock.start(), on = await site({ SUPABASE_URL: base, SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_test' }); let off = null, chrome = null, ws = null;
    try {
        await test('two versions of one record are joined and nothing finished is lost', () => {
            const J = JSON.stringify, m = (key, a, b, guest) => JSON.parse(Data.merge(key, J(a), J(b), guest));
            const lessons = 'skillbridge.cpp.learning.v1', plans = 'skillbridge.sectorPlans.v1', sectors = 'skillbridge.sectors.v1';
            assert.deepEqual(m(lessons, { a: { openedAt: '2026-12-02' }, b: { openedAt: '2026-12-05', studiedAt: '2026-12-06', check: { passed: false } } }, { b: { openedAt: '2026-12-04', studiedAt: '2026-12-07', check: { passed: true } }, c: { openedAt: '2026-12-01' } }),
                { b: { openedAt: '2026-12-04', studiedAt: '2026-12-06', check: { passed: true } }, c: { openedAt: '2026-12-01' }, a: { openedAt: '2026-12-02' } });
            assert.deepEqual(m(sectors, { labs: { 'qa/x': 2 }, lessons: {} }, { labs: { 'qa/y': 1 }, lessons: { l: 1 } }), { labs: { 'qa/y': 1, 'qa/x': 2 }, lessons: { l: 1 } });
            const plan = m(plans, { qa: { checks: [{ at: '2026-12-03', results: {} }], hours: 2, proof: { m: { done: [2], link: '' } } } }, { qa: { checks: [{ at: '2026-12-01', results: {} }], hours: 4, proof: { m: { done: [0], link: 'https://x' } } } });
            assert.deepEqual(plan.qa.checks.map(c => c.at), ['2026-12-01', '2026-12-03']); assert.deepEqual(plan.qa.proof.m, { done: [0, 2], link: 'https://x' }); assert.equal(plan.qa.hours, 2);
            assert.equal(m('skillbridge.careerJourney.v1', { goal: 'qa' }, { goal: 'data-science' }).goal, 'qa'); assert.equal(m('skillbridge.careerJourney.v1', { goal: 'qa' }, { goal: 'data-science' }, true).goal, 'data-science', 'guest choices never replace the account');
            assert.equal(m('skillbridge.cpp.work.v1', { solutions: { a: 'mine', b: '' } }, { solutions: { b: 'theirs' } }).solutions.b, 'theirs');
            assert.equal(Data.merge(lessons, 'broken{', '{}'), '{}'); assert.equal(Data.merge(lessons, '{}', 'broken{'), '{}');
            // The joined records still pass the checks of the pages that read them.
            const answers = f => Object.fromEntries(Assessment.bank[f].map(q => [q.id, q.correctIndex])), ratings = { cpp_basics: 1, dsa: 1, debugging: 1, git: 1 };
            const one = Assessment.score('baseline', answers('baseline'), ratings), two = Assessment.score('followup', answers('followup'), ratings, one.id), three = Assessment.score('baseline', answers('baseline'), ratings);
            const joined = Data.merge(Assessment.key, J([one, two]), J([three])); assert.equal(Assessment.read({ getItem: () => joined }).length, 3);
            const store = () => { const s = new Map(); return { getItem: k => s.get(k) ?? null, setItem: (k, v) => s.set(k, v) }; }, a = store(), b = store();
            Evidence.append('cpp_basics', { kind: 'attempt', phase: 'think', answerIndex: 0, language: 'en' }, a); Evidence.append('cpp_basics', { kind: 'explanation', phase: 'think', language: 'en' }, a); Evidence.append('cpp_basics', { kind: 'attempt', phase: 'think', answerIndex: 1, language: 'en' }, b);
            const key = 'skillbridge.cpp.lessonEvidence.v1', both = Data.merge(key, b.getItem(key), a.getItem(key)); assert.equal(Evidence.read({ getItem: () => both }).lessons.cpp_basics.events.length, 2);
            assert.ok(!Data.tracked('skillbridge.cpp.theme.v1') && !Data.tracked('skillbridge.account.v1') && !Data.tracked('other') && Data.tracked('skillbridge.sectors.v1'));
        });

        await test('sign up keeps the session away from scripts, and bad input gets a clear answer', async () => {
            const d = device(on.url); assert.deepEqual((await d.api()).body, { enabled: true, google: false, email: false, user: null });
            for (const [data, code] of [[{ name: 'A', email: 'a@x', password: PASS }, 'bad_email'], [{ name: ' ', email: 'a@example.com', password: PASS }, 'bad_name'], [{ name: 'A', email: 'a@example.com', password: 'short' }, 'short_password'], [{ name: 'A', email: 'a@example.com', password: 'password123' }, 'weak_password'], [{ name: 'A', email: 'learner@example.com', password: 'learner2026' }, 'weak_password']]) assert.equal((await d.api('signup', data)).body.code, code);
            const r = await d.api('signup', { name: ' Rima <b>', email: ' Rima@Example.com ', password: PASS }); assert.equal(r.status, 200); assert.equal(r.body.user.email, 'rima@example.com'); assert.equal(r.body.user.name, 'Rima b');
            assert.doesNotMatch(r.text, /token|eyJ/); assert.equal(r.cookies.length, 3); for (const c of r.cookies) assert.match(c, /Path=\/api; HttpOnly; SameSite=Lax/);
            assert.equal((await d.api()).body.user.name, 'Rima b'); assert.equal((await device(on.url).api('signup', { name: 'B', email: 'rima@example.com', password: PASS })).body.code, 'email_exists'); assert.doesNotMatch(on.out(), /rima|river/i, 'nothing personal in the server log');
        });

        await test('other websites cannot act for a learner, and guessing passwords stops', async () => {
            const d = device(on.url); await d.api('signup', { name: 'Omi', email: 'omi@example.com', password: PASS });
            assert.equal((await d.api('signout', {}, { Origin: 'https://evil.example' })).status, 403); assert.equal((await d.api('signout', '{}', { 'Content-Type': 'text/plain' })).status, 403); assert.ok((await d.api()).body.user);
            const g = device(on.url); let last; for (let i = 0; i < 9; i++) last = await g.api('signin', { email: 'omi@example.com', password: 'wrong ' + i }); assert.equal(last.status, 429); assert.equal(last.body.code, 'slow_down'); assert.ok(Number(last.headers.get('retry-after')) > 0);
            const back = await d.api('google?back=' + encodeURIComponent('//evil.example/x')); assert.equal(Buffer.from(d.jar.get('sb_google').split('.')[1], 'base64url').toString(), '/journey.html'); assert.match(back.headers.get('location'), /code_challenge_method=s256/);
        });

        await test('remember me: 30 days from the sign in, or only until the browser is closed', async () => {
            const age = c => Number(/Max-Age=(\d+)/.exec(c)?.[1] ?? -1), month = 30 * 86400, d = device(on.url), s = device(on.url); mock.state.life = 5;
            const kept = await d.api('signup', { name: 'Kona', email: 'kona@example.com', password: PASS, keep: true }); assert.deepEqual(kept.cookies.map(age), [month, month, month]); assert.equal(kept.cookies.length, 3);
            const short = await s.api('signin', { email: 'kona@example.com', password: PASS, keep: false }); assert.deepEqual(short.cookies.map(age), [-1, -1, -1], 'no end date: gone with the browser');
            // Renewing keeps the end date of the sign in; nobody can stretch it.
            d.jar.set('sb_keep', String(Math.floor(Date.now() / 1000) + 5 * 86400)); let again = await d.api(); assert.equal(again.body.keep, true); assert.ok(again.cookies.length === 3 && again.cookies.every(c => Math.abs(age(c) - 5 * 86400) < 5));
            d.jar.set('sb_keep', '99999999999'); again = await d.api(); assert.ok(again.cookies.every(c => age(c) <= month)); again = await s.api(); assert.equal(again.body.keep, false); assert.deepEqual(again.cookies.map(age), [-1, -1, -1]); mock.state.life = 3600;
        });

        await test('SQL and HTML typed into any field stay plain text', async () => {
            const sql = "' OR '1'='1'; DROP TABLE progress; --", html = '<img src=x onerror=alert(1)><script>alert(1)</script>', d = device(on.url);
            for (const x of [sql, html, "a@b.co' OR 1=1 --", { $ne: null }, ['a@b.co'], null, 7]) { const r = await d.api('signin', { email: x, password: PASS }); assert.equal(r.status, 400); assert.equal(r.body.code, 'bad_email'); }
            for (const x of [sql, html]) assert.equal((await d.api('signin', { email: 'kona@example.com', password: x })).body.code, 'wrong_login'); assert.equal((await d.api('signin', { email: 'kona@example.com', password: { $gt: '' } })).body.code, 'wrong_login');
            const made = await d.api('signup', { name: html, email: 'sql@example.com', password: PASS }), me = made.body.user; assert.doesNotMatch(me.name, /[<>]/);
            const key = 'skillbridge.sectors.v1', saved = await d.api('sync', { id: me.id, have: {}, changes: [{ key, value: sql + html, version: 0 }] }); assert.equal(saved.body.saved[key], 1); assert.equal(mock.rows.get(me.id).get(key).value, sql + html);
            for (const bad of [sql, 'skillbridge.x; DROP', '__proto__', 'skillbridge.' + 'x'.repeat(200)]) assert.equal((await d.api('sync', { id: me.id, have: {}, changes: [{ key: bad, value: 'x', version: 0 }] })).status, 400); assert.equal((await d.api('sync', { id: me.id, have: { [key]: '1 OR 1=1' }, changes: [] })).status, 400);
            const file = fs.readFileSync(path.join(root, 'services/accounts.mjs'), 'utf8') + fs.readFileSync(path.join(root, 'tools/db/accounts.sql'), 'utf8').replace(/grant execute|for each row execute|revoke all/g, ''); assert.doesNotMatch(file, /\bexecute\s+(?:format|')/i, 'no SQL is ever built from text');
        });

        await test('every page tells the browser to refuse foreign scripts, frames and guesses', async () => {
            const d = device(on.url); for (const page of ['journey.html', 'cpp.html', 'sectors.html', 'docs', 'lab.html', 'index.html', 'account.js', 'api/account', 'nothing-here']) { const { headers: h } = await d.call('/' + page), csp = h.get('content-security-policy'); assert.match(csp, /default-src 'self'/, page); assert.doesNotMatch(csp.match(/script-src[^;]*/)[0], /unsafe-inline|'unsafe-eval'|https?:|\*/, page); assert.match(csp, /object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'self'/); assert.equal(h.get('x-content-type-options'), 'nosniff'); assert.equal(h.get('x-frame-options'), 'SAMEORIGIN'); }
            const frame = (await d.call('/lab-frame.html')).headers.get('content-security-policy'); assert.match(frame, /^sandbox allow-scripts allow-forms; default-src 'none'/); assert.doesNotMatch(frame, /allow-same-origin|connect-src/);
            for (const f of fs.readdirSync(path.join(root, 'prototype')).filter(f => f.endsWith('.html'))) { const html = fs.readFileSync(path.join(root, 'prototype', f), 'utf8'); assert.doesNotMatch(html, /<script(?![^>]*\bsrc=)[^>]*>\s*\S|\son\w+="|(?:src|href)="javascript:|<script[^>]*src="(?:https?:)?\/\//i, f); }
            for (const site of ['cross-site', 'same-site']) for (const route of ['/api/cpp/tutor', '/api/account/signin']) assert.equal((await d.call(route, {}, { 'Sec-Fetch-Site': site })).status, 403); assert.equal((await d.call('/..%2f..%2f.env')).status, 404); assert.equal((await d.call('/%2e%2e/.env')).status, 404);
            // Behind the proxy of the host, an invented address in x-forwarded-for does not give new tries.
            const live = await site({ SUPABASE_URL: base, SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_test', RENDER: 'true', HOST: '127.0.0.1' }); try { const g = device(live.url); let last; for (let i = 0; i < 9; i++) last = await g.api('signin', { email: 'kona@example.com', password: 'wrong ' + i }, { 'X-Forwarded-For': `10.0.0.${i}, 5.5.5.5` }); assert.equal(last.status, 429); assert.ok(last.headers.get('strict-transport-security')); const s = await device(live.url).api('signup', { name: 'Https', email: 'https@example.com', password: PASS, keep: true }); assert.ok(s.cookies.every(c => /; Secure$/.test(c))); } finally { live.stop(); }
        });

        await test('an expired session renews itself once, also for many requests at the same moment', async () => {
            const d = device(on.url); mock.state.life = 5; await d.api('signup', { name: 'Tanu', email: 'tanu@example.com', password: PASS }); mock.state.life = 3600; const from = mock.log.length;
            const all = await Promise.all([1, 2, 3, 4].map(() => d.api())); assert.ok(all.every(r => r.body.user?.name === 'Tanu')); assert.equal(mock.log.slice(from).filter(l => /refresh_token/.test(l.path)).length, 1);
        });

        await test('progress is kept per person and never overwritten by an older copy', async () => {
            const a = device(on.url), b = device(on.url), me = (await a.api('signup', { name: 'Nila', email: 'nila@example.com', password: PASS })).body.user; await b.api('signin', { email: 'nila@example.com', password: PASS });
            const key = 'skillbridge.sectors.v1', sync = (d, have, changes, id = me.id) => d.api('sync', { id, have, changes });
            assert.deepEqual((await sync(a, {}, [{ key, value: 'one', version: 0 }])).body, { saved: { [key]: 1 }, rows: [] });
            assert.deepEqual((await sync(b, {}, [{ key, value: 'two', version: 0 }])).body, { saved: {}, rows: [{ key, value: 'one', version: 1 }] });
            assert.equal((await sync(b, { [key]: 1 }, [{ key, value: 'both', version: 1 }])).body.saved[key], 2); assert.equal((await sync(a, { [key]: 1 }, [])).body.rows[0].value, 'both');
            assert.equal((await sync(a, {}, [{ key: 'evil', value: 'x', version: 0 }])).status, 400); assert.equal((await sync(a, {}, [], 'somebody')).body.code, 'other_account'); assert.equal((await device(on.url).api('sync', { id: me.id, have: {}, changes: [] })).status, 401);
        });

        await test('password change, sign out and delete', async () => {
            const d = device(on.url); await d.api('signup', { name: 'Joy', email: 'joy@example.com', password: PASS });
            assert.equal((await d.api('forgot', { email: 'joy@example.com' })).body.code, 'no_mail'); assert.equal((await d.api('password', { current: 'no', password: 'green hill road' })).body.code, 'wrong_current'); assert.equal((await d.api('password', { current: PASS, password: 'green hill road' })).status, 200);
            const s = mock.session(mock.users.get('joy@example.com')), l = device(on.url); assert.equal((await l.api('password', { link: { access: s.access_token, refresh: s.refresh_token }, password: 'yellow boat song' })).status, 200); assert.equal((await l.api()).body.user.name, 'Joy'); assert.equal((await l.api('password', { link: { access: 'a.b.c.d.e.f.g', refresh: 'x'.repeat(20) }, password: 'yellow boat song' })).body.code, 'old_link');
            assert.equal((await l.api('delete', { email: 'other@example.com' })).body.code, 'wrong_confirm'); await l.api('signout', {}); assert.equal(l.jar.size, 0); assert.equal((await l.api()).body.user, null);
            const e = device(on.url); await e.api('signin', { email: 'joy@example.com', password: 'yellow boat song' }); assert.equal((await e.api('delete', { email: 'joy@example.com' })).status, 200); assert.ok(!mock.users.has('joy@example.com'));
        });

        await test('the AI needs an account, unless accounts cannot be reached', async () => {
            const d = device(on.url), body = { version: 2, question: 'hi' }; for (const route of ['/api/cpp/tutor', '/api/cpp/review', '/api/cpp/plan', '/api/career/guide', '/api/plan']) assert.equal((await d.call(route, body)).status, 401, route);
            await d.api('signup', { name: 'Ayon', email: 'ayon@example.com', password: PASS }); assert.notEqual((await d.call('/api/cpp/tutor', body)).status, 401);
            const down = await site({ SUPABASE_URL: 'http://127.0.0.1:9', SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_test' }); try { const x = device(down.url); assert.equal((await x.api()).status, 503); assert.notEqual((await x.call('/api/cpp/tutor', body)).status, 401); } finally { down.stop(); }
        });

        await test('without a database everything works as before, with no sign in anywhere', async () => {
            off = await site({}); const d = device(off.url); assert.deepEqual((await d.api()).body, { enabled: false }); assert.notEqual((await d.call('/api/cpp/tutor', {})).status, 401);
            for (const page of ['journey', 'cpp', 'cpp-lesson', 'cpp-roadmap', 'sectors', 'sector-lesson', 'sector-plan', 'lab', 'syllabus']) { assert.doesNotMatch((await d.call(`/${page}.html`)).text, /data-account/); const html = (await device(on.url).call(`/${page}.html`)).text; assert.match(html, /<html [^>]*data-account="on"/); assert.match(html, /account\.js\?v=/); assert.match(html, /account\.css\?v=/); }
        });

        await test('the database file protects every row', () => {
            const sql = fs.readFileSync(path.join(root, 'tools/db/accounts.sql'), 'utf8'); assert.match(sql, /enable row level security/); assert.equal((sql.match(/\(select auth\.uid\(\)\) = user_id/g) || []).length, 4); assert.match(sql, /revoke all on public\.progress from anon/); assert.equal((sql.match(/set search_path = ''/g) || []).length, 3);
        });

        // ---------- in the browser ----------
        const executable = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].filter(Boolean).find(fs.existsSync);
        if (process.argv.includes('--no-browser') || !executable) { console.log('SKIP the browser part (no Chrome or Edge found; set CHROME_PATH)'); return; }
        const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'skillbridge-account-')); chrome = spawn(executable, ['--headless=new', '--no-sandbox', '--disable-gpu', '--disable-extensions', '--disable-background-networking', '--no-first-run', '--no-default-browser-check', '--force-prefers-reduced-motion', '--remote-debugging-port=0', '--user-data-dir=' + profile, 'about:blank'], { windowsHide: true, stdio: 'ignore' });
        let address; await until(() => { try { const [port, way] = fs.readFileSync(path.join(profile, 'DevToolsActivePort'), 'utf8').trim().split('\n'); address = `ws://127.0.0.1:${port}${way.trim()}`; return !!way; } catch { return false; } }, 'Browser did not start', 400);
        ws = new WebSocket(address); await new Promise((done, bad) => { ws.onopen = done; ws.onerror = bad; }); let n = 0; const waiting = new Map(), errors = [];
        ws.onmessage = e => { const d = JSON.parse(e.data); if (d.id) { const w = waiting.get(d.id); waiting.delete(d.id); if (d.error) w[1](Error(d.error.message)); else w[0](d.result); } else if (d.method === 'Runtime.exceptionThrown') errors.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text); };
        const send = (method, params = {}, sessionId) => new Promise((done, bad) => { const id = ++n; waiting.set(id, [done, bad]); setTimeout(() => { if (waiting.delete(id)) bad(Error('CDP timeout: ' + method)); }, 20000).unref(); ws.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) })); });
        // Every browser context is its own device: own storage, own cookies.
        async function browser() {
            const { browserContextId } = await send('Target.createBrowserContext'), { targetId } = await send('Target.createTarget', { url: 'about:blank', browserContextId, width: 1280, height: 900 }), { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true }); await send('Runtime.enable', {}, sessionId); await send('Page.enable', {}, sessionId); await send('Emulation.setFocusEmulationEnabled', { enabled: true }, sessionId);
            const run = async expression => { const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true, userGesture: true }, sessionId); if (r.exceptionDetails) throw Error(expression + '\n' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text)); return r.result.value; };
            const is = (expression, message = expression) => until(async () => { try { return await run(expression); } catch { return false; } }, message);
            return { run, is, go: async (page, ready) => { await send('Page.navigate', { url: 'about:blank' }, sessionId); await send('Page.navigate', { url: on.url + '/' + page }, sessionId); await is(`document.readyState==='complete'&&location.href.includes(${JSON.stringify(page.split(/[?#]/)[0])})&&!!(${ready || 'document.querySelector("main")'})`, page); },
                click: s => run(`document.querySelector(${JSON.stringify(s)}).click()`), fill: (s, v) => run(`(()=>{const i=document.querySelector(${JSON.stringify(s)});i.focus();i.value=${JSON.stringify(v)};i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}))})()`), open: () => run(`!!document.querySelector('dialog.account[open]')`),
                key: async key => { for (const type of ['keyDown', 'keyUp']) await send('Input.dispatchKeyEvent', { type, key, code: key, windowsVirtualKeyCode: key === 'Escape' ? 27 : 9 }, sessionId); } };
        }
        const get = key => `JSON.parse(localStorage.getItem('skillbridge.${key}'))`, choose = `[...document.querySelectorAll('main button')].find(b=>/^(Select this career goal|এটিকে আমার লক্ষ্য করুন)$/.test(b.textContent))`;
        const one = await browser(), two = await browser();

        await test('looking around is free on every page', async () => {
            await one.go('journey.html#explore', `document.querySelector('#career-search')&&window.SkillAccount!==null`); await one.fill('#career-search', 'data'); await one.fill('#career-category', await one.run(`document.querySelector('#career-category').options[1].value`)); await one.click('main [data-language="bn"]'); await one.click('main [data-language="en"]'); assert.equal(await one.open(), false);
            await one.go('journey.html#industry', `document.querySelector('#jobs-sector')`); await one.fill('#jobs-sector', 'backend'); assert.equal(await one.open(), false); await one.go('syllabus.html', `document.querySelector('#syllabus-toggle')`); await one.click('#syllabus-toggle'); await one.click('main summary'); assert.equal(await one.open(), false);
        });
        await test('using something asks for an account; closing the window changes nothing', async () => {
            await one.go('journey.html#career=frontend', choose); await one.run(choose + '.click()'); await one.is(`document.querySelector('dialog.account[open]')`); assert.equal(await one.run(get('careerJourney.v1') + '?.goal??null'), null); await one.key('Escape'); await one.is(`!document.querySelector('dialog.account')`); assert.equal(await one.run(get('careerJourney.v1') + '?.goal??null'), null);
            await one.go('sectors.html#frontend', `document.querySelector('.tutor-quick button')`);
            for (const s of ['.tutor-quick button', '.sector-done input', '#module-html input[type="checkbox"]']) { await one.click(s); await one.is(`document.querySelector('dialog.account[open]')`, s); await one.click('.account-close'); await one.is(`!document.querySelector('dialog.account')`); } assert.equal(await one.run(`document.querySelectorAll('main input:checked').length`), 0);
            await one.go('sector-plan.html#frontend', `document.querySelector('#plan-hours')`); const hours = await one.run(`document.querySelector('#plan-hours').value`); await one.run(`(()=>{const s=document.querySelector('#plan-hours');s.focus();s.value='6';s.dispatchEvent(new Event('change',{bubbles:true}))})()`); await one.is(`document.querySelector('dialog.account[open]')`); await one.click('.account-close'); await one.is(`document.querySelector('#plan-hours').value===${JSON.stringify(hours)}`);
        });
        await test('after sign up the learner gets exactly what they clicked, and it is saved online', async () => {
            await one.go('journey.html#career=frontend', choose); await one.run(choose + '.click()'); await one.is(`document.querySelector('#account-name')`);
            await one.click('.account-send'); assert.match(await one.run(`document.querySelector('#account-name-help').textContent`), /name/); await one.fill('#account-name', 'Rafa'); await one.fill('#account-email', 'rafa@example.com'); await one.fill('#account-password', 'short'); await one.click('.account-send'); assert.equal(await one.run(`document.querySelector('#account-password').getAttribute('aria-invalid')`), 'true');
            await one.fill('#account-password', PASS); assert.equal(await one.run(`document.querySelectorAll('.account-road [data-on]').length`), 3); await one.click('.account-send'); await one.is(`!document.querySelector('dialog.account')&&${get('careerJourney.v1')}?.goal==='frontend'`, 'the click is done after sign up'); const id = mock.users.get('rafa@example.com').id; await until(() => JSON.parse(mock.rows.get(id).get('skillbridge.careerJourney.v1')?.value || '{}').goal === 'frontend', 'goal is online');
            assert.equal(await one.run('document.cookie'), ''); assert.doesNotMatch(await one.run('JSON.stringify(localStorage)'), /eyJ|refresh|river/); assert.equal(await one.run(`document.querySelector('.account-label').textContent`), 'Rafa');
            await one.go('sectors.html#frontend', `document.querySelector('.sector-done input')`); await one.click('.sector-done input'); assert.equal(await one.open(), false); await until(() => /frontend/.test(mock.rows.get(id).get('skillbridge.sectors.v1')?.value || ''), 'module tick is online');
        });
        await test('the same progress is on the second device, and work from both is joined', async () => {
            await two.go('sectors.html', `document.querySelector('.account-button')`); await two.run(`localStorage.setItem('skillbridge.sectors.v1',JSON.stringify({lessons:{},labs:{'qa/guest':1},modules:{}}))`); await two.click('.account-button'); await two.is(`document.querySelector('.account-tabs')`); await two.run(`document.querySelectorAll('.account-tabs button')[1].click()`); await two.fill('#account-email', 'rafa@example.com'); await two.fill('#account-password', 'not this one'); await two.click('.account-send'); await two.is(`/not right/.test(document.querySelector('.account-message').textContent)`);
            await two.fill('#account-password', PASS); await two.click('.account-send'); await two.is(`/progress is here/.test(document.querySelector('.account-toast')?.textContent||'')`, 'welcome back after the page has loaded again'); assert.equal(await two.run(get('careerJourney.v1') + '.goal'), 'frontend'); const all = await two.run(`localStorage.getItem('skillbridge.sectors.v1')`); assert.match(all, /frontend/); assert.match(all, /qa\/guest/);
            await two.go('journey.html#career=qa', choose); await two.run(choose + '.click()'); await two.is(get('careerJourney.v1') + `.goal==='qa'`); const id = mock.users.get('rafa@example.com').id; await until(() => /"qa"/.test(mock.rows.get(id).get('skillbridge.careerJourney.v1').value), 'new goal is online'); await one.go('journey.html#home'); await one.is(get('careerJourney.v1') + `.goal==='qa'`, 'the first device gets the new goal'); await one.is(`localStorage.getItem('skillbridge.sectors.v1').includes('qa/guest')`);
        });
        await test('signing out leaves nothing for the next person on this device', async () => {
            await one.click('.account-button'); await one.is(`document.querySelector('.account-state')`); await one.run(`[...document.querySelectorAll('.account .account-send')].at(-1).click()`); await one.is(`!localStorage.getItem('skillbridge.account.v1')&&document.readyState==='complete'&&/Sign in/.test(document.querySelector('.account-button')?.textContent)`, 'signed out'); assert.equal(await one.run(`Object.keys(localStorage).filter(k=>SkillAccountData.tracked(k)&&localStorage.getItem(k).includes('qa')).length`), 0);
            await one.click('.account-button'); await one.is(`document.querySelector('.account-tabs')`); await one.run(`document.querySelectorAll('.account-tabs button')[0].click()`); await one.fill('#account-name', 'Sami'); await one.fill('#account-email', 'sami@example.com'); await one.fill('#account-password', PASS); await one.click('.account-send'); await one.is(`!document.querySelector('dialog.account')&&document.querySelector('.account-label').textContent==='Sami'`); await one.run('SkillAccount.sync()'); assert.doesNotMatch(JSON.stringify([...mock.rows.get(mock.users.get('sami@example.com').id)]), /qa/);
        });
        await test('the window speaks Bangla, and nobody is locked out when accounts are down', async () => {
            const three = await browser(); await three.go('journey.html#career=frontend', choose); await three.click('main [data-language="bn"]'); await three.is(choose); await three.run(choose + '.click()'); await three.is(`document.querySelector('dialog.account[open]')?.lang==='bn'`); assert.match(await three.run(`document.querySelector('#account-title').textContent`), /অ্যাকাউন্ট খুলুন/); assert.equal(await three.run(`document.querySelector('.account').scrollWidth<=document.querySelector('.account').clientWidth`), true);
            await three.click('.account-close'); mock.state.down = true; try { await three.go('journey.html#career=frontend', choose); await three.run(choose + '.click()'); await three.is(`document.querySelector('#account-name')`); await three.fill('#account-name', 'Mou'); await three.fill('#account-email', 'mou@example.com'); await three.fill('#account-password', PASS); await three.click('.account-send'); await three.is(`document.querySelector('.account-go')`); await three.click('.account-go'); await three.is(get('careerJourney.v1') + `?.goal==='frontend'`, 'works as a guest'); assert.equal(await three.open(), false); } finally { mock.state.down = false; }
        });
        assert.deepEqual(errors, [], 'Unexpected page errors');
    } finally { on.stop(); off?.stop(); ws?.close(); chrome?.kill(); mock.server.close(); mock.server.closeAllConnections(); }
})().then(() => console.log(groups + ' account test groups passed.'), error => { console.error(error); process.exitCode = 1; });
