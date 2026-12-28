// lab.html#<sector>/<lab>: the page around one hands-on lab. The rules are in lab-core.js, the content in
// careers/sectors/<sector>.js. Learner code runs in a worker, learner HTML in a sandboxed frame.
(() => {
    const LANG_KEY = 'skillbridge.cpp.lessonLanguage.v1', root = document.getElementById('lab-content'), C = LabCore;
    let lang = 'en', session = 0, cleanup = () => {};
    const drafts = {};   // Work in progress survives a language switch, not a reload.
    try { if (localStorage.getItem(LANG_KEY) === 'bn') lang = 'bn'; } catch { /* Storage blocked: English. */ }
    const pick = pair => typeof pair === 'string' ? pair : pair[lang === 'bn' ? 1 : 0], t = (en, bn) => lang === 'bn' ? bn : en, num = n => lang === 'bn' ? n.toLocaleString('bn-BD') : String(n);
    function add(tag, text, parent, className) { const el = document.createElement(tag); if (text !== undefined && text !== '') el.textContent = text; if (className) el.className = className; parent?.append(el); return el; }
    function link(text, href, parent, className) { const a = add('a', text, parent, className); a.href = href; if (/^https:/.test(href)) { a.target = '_blank'; a.rel = 'noopener'; } return a; }
    function button(text, run, parent, primary) { const b = add('button', text, parent, 'button ' + (primary ? 'button-primary' : 'button-secondary')); b.type = 'button'; b.addEventListener('click', run); return b; }
    function editor(value, label, parent, rows, save) {
        const box = add('textarea', '', parent, 'lab-editor'); box.value = value; box.rows = rows; box.setAttribute('aria-label', label); box.spellcheck = false; box.setAttribute('autocapitalize', 'off'); box.lang = 'en';
        box.addEventListener('input', () => save(box.value)); return box;
    }

    function open(sector, lab, key) {
        const draft = drafts[key] ||= { done: new Set() }, mod = sector.modules.find(m => m.labs.includes(lab.id)), meta = SECTORS.find(s => s.id === sector.id);
        document.title = pick(lab.title) + ' — SkillBridge';
        link('← ' + pick(meta.name), 'sectors.html#' + sector.id + '/' + mod.id, root, 'sector-back');
        add('h1', pick(lab.title), root); add('p', pick(SkillSectors.LEVELS[mod.level - 1]) + ' · ' + t(`about ${lab.minutes} minutes`, `প্রায় ${num(lab.minutes)} মিনিট`), root, 'syllabus-part');
        const grid = add('div', '', root, 'lab-grid'), side = add('section', '', grid, 'lab-side'), work = add('section', '', grid, 'lab-work'); work.setAttribute('aria-label', t('Lab workspace', 'ল্যাবে কাজ করার জায়গা'));
        add('p', pick(lab.goal), side);
        add('h2', t('The idea', 'মূল কথা'), side); add('p', pick(lab.learn), side);
        if (meta.lessons) link(t('Read the lessons of this module first', 'আগে এই মডিউলের পাঠগুলো পড়ুন'), 'sectors.html#' + sector.id + '/' + mod.id, add('p', '', side));
        const tasks = lab.type === 'code' ? lab.tests.map((x, i) => ({ text: x.label || [`${lab.fn}(${x.args.map(a => JSON.stringify(a)).join(', ')}) gives ${JSON.stringify(x.want)}`, `${lab.fn}(${x.args.map(a => JSON.stringify(a)).join(', ')}) দিলে ${JSON.stringify(x.want)} পাওয়া যায়`] }))
            : lab.type === 'triage' ? [{ text: ['Give every row the right label', 'প্রতিটি সারিতে ঠিক লেবেলটি দিন'] }] : lab.tasks;
        add('h2', t('Your tasks', 'আপনার কাজগুলো'), side);
        const ol = add('ol', '', side, 'lab-tasks'), items = tasks.map((task, i) => {
            const li = add('li', '', ol), mark = add('span', '', li, 'syllabus-tick'), box = add('div', '', li); mark.setAttribute('aria-hidden', 'true');
            add('span', pick(task.text), box); const state = add('span', '', box, 'sr-only');
            if (task.hint) { const d = add('details', '', box, 'lab-hint'); add('summary', t('Hint', 'হিন্ট'), d); add('p', pick(task.hint), d); }
            return { li, mark, state };
        });
        const live = add('p', '', side, 'lab-live'); live.setAttribute('role', 'status');
        const finish = add('div', '', side);
        let announced = false;
        // Tasks stay done once done, except in "together" labs where everything must be right at the same time.
        function mark(list, together) {
            if (together) draft.done.clear();
            list.forEach((ok, i) => { if (ok) draft.done.add(i); });
            paint();
        }
        function paint() {
            items.forEach((item, i) => { const ok = draft.done.has(i); item.li.classList.toggle('is-done', ok); item.mark.textContent = ok ? '✓' : ''; item.state.textContent = ok ? t(' (done)', ' (শেষ)') : ''; });
            const count = draft.done.size;
            if (count === tasks.length) complete(); else if (count) live.textContent = t(`${count} of ${tasks.length} done`, `${num(tasks.length)}টির মধ্যে ${num(count)}টি শেষ`); else live.textContent = '';
        }
        function complete() {
            if (announced) return; announced = true;
            live.textContent = draft.looked ? t('Lab finished, but you opened the solution first. That is reading, not skill yet. Do it again tomorrow without looking.', 'ল্যাব শেষ, তবে আপনি আগে সমাধান দেখে নিয়েছেন। এটি পড়া হলো, শেখা এখনো বাকি। কাল না দেখে আবার করুন।')
                : t('Lab finished, on your own. Next: can you explain to someone why it works?', 'নিজের চেষ্টায় ল্যাব শেষ করেছেন। এবার ভাবুন: এটি কেন কাজ করে, কাউকে বুঝিয়ে বলতে পারবেন?');
            try { SkillSectors.mark('labs', key); } catch { live.textContent += ' ' + t('Your progress could not be saved in this browser.', 'আপনার অগ্রগতি এই ব্রাউজারে সেভ করা যায়নি।'); }
            const box = add('section', '', finish, 'lab-finish'); add('h2', t('Remember this', 'এটি মনে রাখুন'), box); add('p', pick(lab.after), box);
            add('h3', t('Now try the real thing', 'এবার আসল জায়গায় করে দেখুন'), box); const ul = add('ul', '', box);
            const ACCESS = { free: ['Free', 'ফ্রি'], account: ['Free with an account', 'অ্যাকাউন্ট খুললে ফ্রি'], mixed: ['Partly free, partly paid', 'কিছু ফ্রি, কিছুতে টাকা লাগে'], paid: ['Paid', 'টাকা লাগে'] };
            for (const { key: k } of mod.practice) { const r = sector.resources[k], li = add('li', '', ul); link(r.name, r.url, li); li.append(' '); add('span', pick(ACCESS[r.access]), li, 'syllabus-tag tag-' + r.access); }
            const order = sector.modules.flatMap(m => m.labs), next = order[order.indexOf(lab.id) + 1];
            if (next) link(t('Next lab: ', 'পরের ল্যাব: ') + pick(sector.labs.find(l => l.id === next).title), 'lab.html#' + sector.id + '/' + next, box, 'button button-primary').id = 'lab-next';
            else link(t('Back to the modules', 'মডিউলে ফিরে যান'), 'sectors.html#' + sector.id, box, 'button button-primary');
        }
        // The solution stays closed until the learner has tried once.
        const solution = add('details', '', side, 'lab-solution'); solution.hidden = !draft.tried;
        add('summary', t('Show a solution', 'সমাধান দেখুন'), solution); add('p', t('Try again on your own first. If you are stuck, compare your work with this.', 'আগে নিজে আরেকবার চেষ্টা করুন। একদম আটকে গেলে এটির সঙ্গে মিলিয়ে দেখুন।'), solution, 'syllabus-part');
        solution.addEventListener('toggle', () => { if (solution.open && !announced) draft.looked = true; });
        const pre = add('pre', '', solution); pre.tabIndex = 0;
        const value = lab.solution;
        pre.textContent = lab.type === 'triage' ? lab.items.map(x => x.cells.map(pick).join(' | ') + '\n  → ' + pick(lab.labels.find(l => l.id === x.answer).text)).join('\n')
            : lab.type === 'sql' ? lab.tasks.map(x => x.solution || x.want).join('\n\n')
            : lab.type === 'studio' ? [value].flat().map((v, i) => (Array.isArray(value) ? `${i + 1}. ` : '') + lab.controls.filter(c => c.id in v).map(c => `${pick(c.label)}: ${c.type === 'select' ? pick(c.options.find(o => o.id === v[c.id]).text) : c.type === 'check' ? (v[c.id] ? t('on', 'চালু') : t('off', 'বন্ধ')) : v[c.id]}`).join('\n')).join('\n')
            : Array.isArray(value) ? value.join(lab.type === 'request' ? '\n\n----\n\n' : '\n') : value;
        const tried = () => { draft.tried = true; solution.hidden = false; };
        WORK[lab.type]({ lab, draft, work, mark, tried, items });
        paint();
        // The AI tutor of this lab. It reads the learner's own work, never the solution.
        const box = add('div', '', root); box.dataset.sectorTutor = ''; box.dataset.sector = sector.id; box.dataset.module = mod.id; box.dataset.lab = lab.id;
        box.getWork = () => workText(lab, draft).slice(0, 6000); window.SectorTutor?.mount(box);
    }

    const workText = (lab, draft) => lab.type === 'terminal' ? (draft.log || []).slice(-60).join('\n')
        : lab.type === 'triage' ? lab.items.map((x, i) => x.cells.map(pick).join(' | ') + ' → ' + (draft.answers?.[i] ? pick(lab.labels.find(l => l.id === draft.answers[i]).text) : t('no label yet', 'এখনো লেবেল দেননি'))).join('\n')
        : lab.type === 'studio' ? lab.controls.map(c => `${pick(c.label)}: ${c.type === 'select' ? pick(c.options.find(o => o.id === draft.values[c.id])?.text || '') : draft.values[c.id]}`).join('\n')
        : draft.text ?? lab.starter ?? lab.saved?.[0].raw ?? '';
    const loadScript = src => new Promise((resolve, reject) => { const s = document.createElement('script'); s.src = src; s.onload = resolve; s.onerror = () => { s.remove(); reject(new Error('load')); }; document.head.append(s); });
    let sqlReady = null;
    const loadSql = () => sqlReady ||= (async () => { if (typeof initSqlJs === 'undefined') await loadScript('vendor/sql-wasm.js'); return initSqlJs({ locateFile: f => 'vendor/' + f }); })().catch(error => { sqlReady = null; throw error; });
    async function withSql(work, run) {
        const turn = session, wait = add('p', t('Loading the practice database…', 'অনুশীলনের ডেটাবেস খুলছে…'), work); wait.setAttribute('role', 'status');
        try { const SQL = await loadSql(); if (turn === session) { wait.remove(); run(SQL); } }
        catch { if (turn === session) { wait.textContent = t('The practice database did not load. Reload the page to try again.', 'অনুশীলনের ডেটাবেস খোলেনি। পাতাটি রিলোড করে আবার চেষ্টা করুন।'); } }
    }
    function table(columns, values, parent) {
        const wrap = add('div', '', parent, 'lab-table'), el = add('table', '', wrap); wrap.tabIndex = 0;
        const head = add('tr', '', add('thead', '', el)); columns.forEach(c => add('th', c, head).scope = 'col');
        const body = add('tbody', '', el); values.slice(0, 100).forEach(r => { const tr = add('tr', '', body); r.forEach(v => add('td', C.cell(v), tr)); });
        return wrap;
    }

    // A page made by the learner or by a pretend server. It runs in a frame without our cookies, storage or address.
    const fill = (frame, page) => { frame.addEventListener('load', () => frame.contentWindow.postMessage({ page }, '*'), { once: true }); frame.src = 'lab-frame.html'; };

    const WORK = {
        code({ lab, draft, work, mark, tried, items }) {
            const box = editor(draft.text ?? lab.starter, t('Your code (JavaScript)', 'আপনার কোড (JavaScript)'), work, Math.min(24, Math.max(10, lab.starter.split('\n').length + 3)), v => { draft.text = v; });
            const row = add('div', '', work, 'lab-actions'), out = add('div', '', work); out.setAttribute('aria-live', 'polite');
            let worker = null, timer = 0; const stop = () => { clearTimeout(timer); worker?.terminate(); worker = null; run.disabled = false; };
            const run = button(t('Run and check', 'চালিয়ে দেখুন'), () => {
                run.disabled = true; out.replaceChildren(); tried();
                worker = new Worker('lab-worker.js');
                timer = setTimeout(() => { stop(); add('p', t('Your code ran for more than 3 seconds, so it was stopped. Look for a loop that never ends.', 'আপনার কোড ৩ সেকেন্ডের বেশি চলছিল, তাই থামিয়ে দেওয়া হয়েছে। কোনো loop কখনো শেষ হচ্ছে না কি না, দেখুন।'), out, 'lab-error'); }, 3000);
                worker.onerror = e => { e.preventDefault?.(); stop(); add('p', e.message || 'Error', out, 'lab-error'); };
                worker.onmessage = ({ data }) => {
                    stop(); if (data.error) { add('p', data.error, out, 'lab-error'); mark(lab.tests.map(() => false), true); return; }
                    if (data.printed.length) { add('h3', t('Printed by your code', 'আপনার কোড যা দেখিয়েছে'), out); add('pre', data.printed.join('\n'), out, 'lab-output'); }
                    const ok = lab.tests.map((x, i) => C.testPassed(x, data.results[i])), bad = ok.indexOf(false);
                    if (bad >= 0) { const r = data.results[bad], x = lab.tests[bad]; add('h3', t(`Check ${bad + 1} is not right yet`, `${num(bad + 1)} নম্বর পরীক্ষাটি এখনো ঠিক হয়নি`), out); add('pre', `${lab.fn}(${x.args.map(a => JSON.stringify(a)).join(', ')})\n${t('expected', 'আসার কথা')}: ${JSON.stringify(x.want)}\n${t('your code gave', 'আপনার কোডে এসেছে')}: ${r.error || (r.undef ? 'undefined' : JSON.stringify(r.got))}`, out, 'lab-output'); }
                    else add('p', t('Every check passed.', 'সব পরীক্ষা ঠিক হয়েছে।'), out, 'lab-ok');
                    mark(ok, true);
                };
                worker.postMessage({ source: box.value, fn: lab.fn, tests: lab.tests.map(({ args }) => ({ args })) });
            }, row, true);
            button(t('Start over', 'আবার শুরু করুন'), () => { box.value = lab.starter; draft.text = lab.starter; out.replaceChildren(); }, row);
            cleanup = stop;
        },
        sql({ lab, draft, work, mark, tried }) {
            withSql(work, SQL => {
                let db = draft.db || (draft.db = C.openDb(SQL, lab.seed));
                const names = () => C.rows(db, "SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name").values.map(r => r[0]);
                const d = add('details', '', work, 'lab-schema'); d.open = true; add('summary', t('Tables you have', 'যে table-গুলো আছে'), d); const schema = add('div', '', d);
                const paintSchema = () => { schema.replaceChildren(); names().forEach(n => { const id = '"' + n.replace(/"/g, '""') + '"'; add('h3', n + ` (${C.rows(db, 'SELECT COUNT(*) FROM ' + id).values[0][0]} ${t('rows', 'সারি')})`, schema); const r = C.rows(db, `SELECT * FROM ${id} LIMIT 3`), cols = C.rows(db, `PRAGMA table_info(${id})`).values.map(c => c[1]); table(cols, r.values, schema); }); };
                paintSchema();
                const box = editor(draft.text ?? lab.starter ?? 'SELECT ', t('Your SQL', 'আপনার SQL'), work, 7, v => { draft.text = v; }), row = add('div', '', work, 'lab-actions'), out = add('div', '', work); out.setAttribute('aria-live', 'polite');
                button(t('Run', 'চালান'), () => {
                    out.replaceChildren(); tried(); const query = box.value; let got;
                    try { got = C.rows(db, query); } catch (error) { add('p', t('The database says: ', 'ডেটাবেস বলছে: ') + error.message, out, 'lab-error'); return; }
                    if (got.columns.length) { add('p', t(`${got.values.length} rows`, `${num(got.values.length)}টি সারি`) + (got.values.length > 100 ? t(', first 100 shown', ', প্রথম ১০০টি দেখানো হচ্ছে') : ''), out, 'syllabus-part'); table(got.columns, got.values, out); } else add('p', t('Done. This command returns no rows.', 'হয়ে গেছে। এই command চালালে কোনো সারি আসে না।'), out);
                    try { paintSchema(); } catch { /* A locked transaction: keep the old view. */ }
                    mark(lab.tasks.map(task => C.sqlTask(SQL, lab, task, db, got, query)));
                }, row, true);
                button(t('Reset the database', 'ডেটাবেস আগের মতো করে দিন'), () => { db.close(); db = draft.db = C.openDb(SQL, lab.seed); paintSchema(); out.replaceChildren(); }, row);
            });
        },
        terminal({ lab, draft, work, mark, tried }) {
            const sh = draft.shell ||= C.shell(lab), log = draft.log ||= [];
            add('p', t('This is a safe practice terminal inside the page. Type help to see the commands.', 'এটি অনুশীলনের নিরাপদ terminal, শুধু এই পাতার ভেতরেই চলে। কী কী command আছে দেখতে help লিখুন।'), work, 'syllabus-part');
            const screen = add('div', '', work, 'lab-terminal'), lines = add('pre', '', screen); screen.lang = 'en'; lines.setAttribute('role', 'log'); lines.tabIndex = 0;
            const form = add('form', '', screen), prompt = add('label', '', form), entry = add('input', '', form); entry.id = 'lab-command'; prompt.htmlFor = entry.id; entry.autocomplete = 'off'; entry.spellcheck = false; entry.setAttribute('autocapitalize', 'off'); entry.setAttribute('aria-label', t('Command', 'Command'));
            const where = () => { const c = sh.ctx.cwd; return (c === sh.ctx.home ? '~' : c.startsWith(sh.ctx.home + '/') ? '~' + c.slice(sh.ctx.home.length) : c) + ' $'; };
            const paint = () => { lines.textContent = log.join('\n'); prompt.textContent = where(); screen.scrollTop = screen.scrollHeight; };
            const send = add('button', t('Run', 'চালান'), form); send.type = 'submit'; let at = -1;
            form.addEventListener('submit', e => {
                e.preventDefault(); const cmd = entry.value; if (!cmd.trim()) return; const before = where(); entry.value = ''; at = -1; tried();
                const out = sh.run(cmd); if (/^\s*clear\s*$/.test(cmd)) log.length = 0; else { log.push(before + ' ' + cmd); if (out) log.push(out); }
                paint(); mark(lab.tasks.map(task => { try { return Boolean(task.check(sh.ctx)); } catch { return false; } }));
            });
            entry.addEventListener('keydown', e => { const h = sh.ctx.history; if (e.key === 'ArrowUp' && h.length) { e.preventDefault(); at = Math.min(at + 1, h.length - 1); entry.value = h[h.length - 1 - at]; } else if (e.key === 'ArrowDown') { e.preventDefault(); at = Math.max(at - 1, -1); entry.value = at < 0 ? '' : h[h.length - 1 - at]; } });
            screen.addEventListener('click', () => { if (!String(getSelection())) entry.focus({ preventScroll: true }); }); paint();
        },
        web({ lab, draft, work, mark, tried }) {
            const box = editor(draft.text ?? lab.starter, t('Your HTML and CSS', 'আপনার HTML ও CSS'), work, Math.min(26, lab.starter.split('\n').length + 3), v => { draft.text = v; });
            const row = add('div', '', work, 'lab-actions'); add('h3', t('Your page', 'আপনার পেজ'), work); const holder = add('div', '', work); let frame = null, token = '';
            const checks = () => `<script>addEventListener('load',()=>setTimeout(()=>{const checks=[${lab.tasks.map(x => '(' + x.check.toString() + ')').join(',')}];Promise.all(checks.map(async c=>{try{return Boolean(await c(document,window));}catch{return false;}})).then(ok=>parent.postMessage({lab:'web',token:${JSON.stringify(token)},ok},'*'));},60));<\/script>`;
            const show = check => { frame?.remove(); frame = add('iframe', '', holder, 'lab-frame'); frame.title = t('Preview of your page', 'আপনার পেজ দেখতে যেমন হবে'); if (lab.width) frame.style.maxWidth = lab.width + 'px'; frame.setAttribute('sandbox', 'allow-scripts allow-forms'); token = Math.random().toString(36).slice(2); fill(frame, box.value + (check ? checks() : '')); };
            const listen = e => { if (frame && e.source === frame.contentWindow && e.data?.lab === 'web' && e.data.token === token && Array.isArray(e.data.ok)) mark(lab.tasks.map((_, i) => e.data.ok[i] === true), true); };
            addEventListener('message', listen); cleanup = () => removeEventListener('message', listen);
            button(t('Show and check', 'দেখুন ও মিলিয়ে নিন'), () => { tried(); show(true); }, row, true); button(t('Start over', 'আবার শুরু করুন'), () => { box.value = draft.text = lab.starter; show(false); }, row); show(false);
        },
        request({ lab, draft, work, mark, tried }) {
            const start = SQL => {
                const http = draft.http ||= C.client(lab, SQL), first = lab.saved[0].raw; let alerts = [], last = null, frame = null;
                add('p', t('This server is pretend and lives only in this page. Change the request, then send it.', 'এই server আসল নয়, শুধু এই পাতার ভেতরেই আছে। Request বদলে পাঠিয়ে দেখুন।'), work, 'syllabus-part');
                const saved = add('div', '', work, 'lab-saved'); add('span', t('Start from: ', 'এখান থেকে শুরু করুন: '), saved);
                lab.saved.forEach(s => { const b = add('button', pick(s.name), saved); b.type = 'button'; b.addEventListener('click', () => { box.value = draft.text = s.raw; box.focus(); }); });
                const box = editor(draft.text ?? first, t('Your request', 'আপনার request'), work, 9, v => { draft.text = v; }), row = add('div', '', work, 'lab-actions'), out = add('div', '', work); out.setAttribute('aria-live', 'polite');
                const judge = () => mark(lab.tasks.map(task => { try { return Boolean(task.check(last)); } catch { return false; } }));
                const listen = e => { if (frame && e.source === frame.contentWindow && e.data?.lab === 'alert' && last) { alerts.push(String(e.data.text)); last.alerts = alerts; note.textContent = t('A script ran in the page: ', 'পেজে একটি script চলে গেছে: ') + alerts.at(-1); judge(); } };
                let note = null; addEventListener('message', listen); cleanup = () => removeEventListener('message', listen);
                button(t('Send', 'পাঠান'), () => {
                    out.replaceChildren(); frame = null; alerts = []; tried();
                    try { last = http.send(box.value); } catch (error) { add('p', error.message, out, 'lab-error'); return; }
                    const r = last.res; add('h3', t('Response', 'উত্তর'), out);
                    add('pre', `HTTP/1.1 ${r.line}\n${Object.entries(r.headers).map(([k, v]) => k + ': ' + v).join('\n')}${Object.keys(r.headers).length ? '\n' : ''}\n${r.text}`, out, 'lab-output').tabIndex = 0;
                    if (r.page) { add('h3', t('What the browser shows', 'ব্রাউজারে যা দেখা যায়'), out); note = add('p', '', out, 'lab-ok'); frame = add('iframe', '', out, 'lab-frame'); frame.title = t('The pretend page', 'বানানো পেজ'); frame.setAttribute('sandbox', 'allow-scripts'); fill(frame, `<script>for(const n of ['alert','confirm','prompt','print'])window[n]=x=>{parent.postMessage({lab:'alert',text:String(x)},'*');};<\/script>` + r.text); }
                    judge();
                }, row, true);
            };
            if (lab.sql) withSql(work, start); else start(null);
        },
        triage({ lab, draft, work, mark, tried }) {
            const answers = draft.answers ||= lab.items.map(() => ''), wrap = add('div', '', work, 'lab-triage'), rows = lab.items.map((item, i) => {
                const card = add('div', '', wrap, 'lab-row'), facts = add('dl', '', card); item.cells.forEach((c, k) => { const d = add('div', '', facts); add('dt', pick(lab.columns[k]), d); add('dd', pick(c), d); });
                const set = add('fieldset', '', card); add('legend', t(`Row ${i + 1}: your label`, `${num(i + 1)} নম্বর সারি: আপনার লেবেল`), set);
                lab.labels.forEach(l => { const label = add('label', '', set), radio = add('input', '', label); radio.type = 'radio'; radio.name = 'row' + i; radio.value = l.id; radio.checked = answers[i] === l.id; add('span', pick(l.text), label); radio.addEventListener('change', () => { answers[i] = l.id; note.hidden = true; card.classList.remove('is-right', 'is-wrong'); }); });
                const note = add('p', '', card, 'lab-why'); note.hidden = true; return { card, note };
            });
            const row = add('div', '', work, 'lab-actions'), say = add('p', '', work); say.setAttribute('role', 'status');
            button(t('Check my labels', 'আমার লেবেলগুলো মিলিয়ে দেখুন'), () => {
                const empty = answers.indexOf(''); if (empty >= 0) { say.textContent = t(`Row ${empty + 1} has no label yet.`, `${num(empty + 1)} নম্বর সারিতে এখনো লেবেল দেননি।`); rows[empty].card.scrollIntoView({ block: 'center' }); return; }
                tried(); let right = 0;
                lab.items.forEach((item, i) => { const ok = answers[i] === item.answer; right += ok; rows[i].card.classList.toggle('is-right', ok); rows[i].card.classList.toggle('is-wrong', !ok); rows[i].note.hidden = false; rows[i].note.textContent = (ok ? t('Right. ', 'ঠিক। ') : t('Not right. ', 'ঠিক নয়। ')) + pick(item.why); });
                say.textContent = t(`${right} of ${answers.length} right.`, `${num(answers.length)}টির মধ্যে ${num(right)}টি ঠিক।`) + (right < answers.length ? t(' Read the notes and change the wrong ones.', ' ব্যাখ্যাগুলো পড়ে ভুলগুলো ঠিক করুন।') : ''); mark([right === answers.length], true);
            }, row, true);
        },
        studio({ lab, draft, work, mark, tried }) {
            const values = draft.values ||= C.startValues(lab), view = add('div', '', work, 'lab-view'), panel = add('div', '', work, 'lab-controls');
            const refresh = first => { try { view.innerHTML = lab.view(values, pick); } catch { view.textContent = t('Nothing to show for these values.', 'এই মানগুলো দিয়ে দেখানোর কিছু নেই।'); } if (!first) { tried(); mark(lab.tasks.map(task => { try { return Boolean(task.check(values)); } catch { return false; } }), !lab.sticky); } };
            for (const c of lab.controls) {
                const label = add('label', '', panel, 'lab-control lab-' + c.type), name = add('span', pick(c.label), label), out = add('output', '', name);
                const input = add(c.type === 'select' ? 'select' : c.type === 'text' && c.long ? 'textarea' : 'input', '', label);
                // The output comes first in the label, so the label must name the control itself.
                input.id = 'control-' + c.id; label.htmlFor = input.id;
                if (c.type === 'select') c.options.forEach(o => { const x = add('option', pick(o.text), input); x.value = o.id; });
                else if (input.tagName === 'INPUT') input.type = c.type === 'check' ? 'checkbox' : c.type;
                if (c.type === 'range') { input.min = c.min; input.max = c.max; input.step = c.step || 1; } if (c.type === 'text') input.maxLength = c.max || 300;
                if (c.type === 'check') input.checked = values[c.id]; else input.value = values[c.id];
                const paint = () => { out.textContent = c.type === 'range' ? ' ' + values[c.id] + (c.unit ? ' ' + pick(c.unit) : '') : c.type === 'text' ? ` ${[...values[c.id]].length}` + t(' characters', ' অক্ষর') : c.type === 'color' ? ' ' + values[c.id] : ''; };
                input.addEventListener(c.type === 'select' || c.type === 'check' ? 'change' : 'input', () => { values[c.id] = c.type === 'check' ? input.checked : c.type === 'range' ? Number(input.value) : input.value; paint(); refresh(); }); paint();
            }
            refresh(true);
        }
    };

    async function render() {
        const turn = ++session; cleanup(); cleanup = () => {};
        document.documentElement.lang = lang; SkillBridgeNav.setLanguage(lang);
        document.querySelectorAll('#syllabus-language [data-language]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.language === lang)));
        const key = decodeURIComponent(location.hash.slice(1)), [id, labId] = key.split('/'); let sector = null, failed = false;
        try { sector = await SkillSectors.load(id); } catch (error) { failed = error.message !== 'Unknown sector'; }
        if (turn !== session) return; root.replaceChildren(); const lab = sector?.labs.find(l => l.id === labId);
        if (lab) { open(sector, lab, key); return; }
        add('h1', failed ? t('This lab did not load', 'ল্যাবটি খোলেনি') : t('Lab not found', 'ল্যাব পাওয়া যায়নি'), root); add('p', failed ? t('Check your connection and reload the page.', 'ইন্টারনেট ঠিক আছে কি না দেখে পাতাটি রিলোড করুন।') : t('Choose a lab from the list of sectors.', 'সেক্টরের তালিকা থেকে একটি ল্যাব বেছে নিন।'), root); link(t('See all sectors', 'সব সেক্টর দেখুন'), 'sectors.html', root, 'button button-primary');
    }
    document.querySelectorAll('#syllabus-language [data-language]').forEach(b => b.addEventListener('click', () => { lang = b.dataset.language; try { localStorage.setItem(LANG_KEY, lang); } catch { /* This page only. */ } render(); }));
    window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); });
    render();
})();
