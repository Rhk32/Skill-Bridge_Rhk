// Accounts in the page: the sign in window, the question "who are you?" when someone starts to use something, and progress
// that follows the learner to every device. Looking around needs no account. The server side is services/accounts.mjs.
// Without a database on the server (<html data-account> is missing) this file does nothing and everything works as a guest.

// ---------- pure part: what is saved, and how two versions of one record become one ----------
const SkillAccountData = (() => {
    const DISPLAY = new Set(['skillbridge.cpp.theme.v1', 'skillbridge.cpp.lessonLanguage.v1', 'skillbridge.cpp.tree.v1', 'skillbridge.probe', 'skillbridge.travel']);
    const tracked = key => typeof key === 'string' && /^skillbridge\.[A-Za-z0-9_.-]{1,120}$/.test(key) && !key.startsWith('skillbridge.account.') && !DISPLAY.has(key);
    const hash = text => { let a = 0x811c9dc5, b = 5381; for (let i = 0; i < text.length; i++) { const c = text.charCodeAt(i); a = Math.imul(a ^ c, 0x01000193); b = Math.imul(b, 33) + c | 0; } return (a >>> 0).toString(36) + (b >>> 0).toString(36) + text.length.toString(36); };
    const isMap = x => !!x && typeof x === 'object' && !Array.isArray(x);
    const join = (a, b, one) => { const out = {}; for (const k of new Set([...Object.keys(b), ...Object.keys(a)])) out[k] = !(k in a) ? b[k] : !(k in b) ? a[k] : one(a[k], b[k], k); return out; };
    const time = x => Date.parse(x) || 0, first = (a, b) => !a ? b : !b ? a : time(a) <= time(b) ? a : b, size = x => Array.isArray(x) ? x.length : 0;
    const longer = (a, b) => size(b?.events) > size(a?.events) ? b : a;
    const byId = (a, b, id, at) => Array.isArray(a) && Array.isArray(b) ? [...new Map([...b, ...a].map(x => [x?.[id], x])).values()].sort((x, y) => time(x?.[at]) - time(y?.[at])) : a;
    const set = (a, b) => [...new Set([...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])])];

    // The first record is the one that counts when both say something different.
    const rules = {
        'skillbridge.sectors.v1': (a, b) => join(a, b, (x, y) => isMap(x) && isMap(y) ? { ...y, ...x } : x),
        'skillbridge.sectorPlans.v1': (a, b) => join(a, b, (x, y) => !isMap(x) || !isMap(y) ? x : { ...y, ...x, checks: byId(x.checks || [], y.checks || [], 'at', 'at'),
            proof: join(x.proof || {}, y.proof || {}, (p, q) => ({ ...q, ...p, done: set(p?.done, q?.done).sort((m, n) => m - n), link: p?.link || q?.link || '' })) }),
        'skillbridge.cpp.learning.v1': (a, b) => join(a, b, (x, y) => {
            if (!isMap(x) || !isMap(y)) return x;
            const out = { ...y, ...x }, opened = first(x.openedAt, y.openedAt), studied = first(x.studiedAt, y.studiedAt), check = !x.check ? y.check : !y.check ? x.check : !x.check.passed && y.check.passed ? y.check : x.check;
            if (opened) out.openedAt = opened; if (studied) out.studiedAt = studied; if (check) out.check = check; return out;
        }),
        'skillbridge.cpp.lessonEvidence.v1': (a, b) => a.version !== b.version || !isMap(a.lessons) || !isMap(b.lessons) ? a : { ...a, lessons: join(a.lessons, b.lessons, (x, y) => {
            if (x?.contentVersion !== y?.contentVersion) return x;
            const out = { ...longer(x, y) };
            if (x.challenges || y.challenges) out.challenges = join(x.challenges || {}, y.challenges || {}, longer);
            if (x.tutorUsage || y.tutorUsage) out.tutorUsage = join(x.tutorUsage || {}, y.tutorUsage || {}, (p, q) => (q?.requests || 0) > (p?.requests || 0) ? q : p);
            if (x.player && y.player) out.player = { ...(time(y.player.updatedAt) > time(x.player.updatedAt) ? y.player : x.player), completed: set(x.player.completed, y.player.completed) }; else if (x.player || y.player) out.player = x.player || y.player;
            return out;
        }) },
        'skillbridge.cpp.projectSteps.v1': (a, b) => join(a, b, (x, y) => isMap(x) && isMap(y) ? { ...y, ...x } : x),
        'skillbridge.cpp.assessments.v2': (a, b) => byId(a, b, 'id', 'completedAt'),
        'skillbridge.cpp.adaptiveAssessments.v3': (a, b) => byId(a, b, 'id', 'completedAt'),
        // Half a skills check: the one with more answers.
        'skillbridge.cpp.adaptiveDraft.v3': (a, b) => size(b?.results) > size(a?.results) ? b : a
    };
    const work = (a, b) => isMap(a) && isMap(b) && isMap(a.solutions) && isMap(b.solutions) ? { ...b, ...a, solutions: join(a.solutions, b.solutions, (x, y) => typeof x === 'string' && !x.trim() ? y : x) } : a;
    // Two texts of one record. "mine" was written here, "theirs" came from the account. Guest work never replaces what the account holds.
    function merge(key, mine, theirs, guest = false) {
        if (mine === theirs) return mine;
        let a, b; try { b = JSON.parse(theirs); } catch { return mine; } try { a = JSON.parse(mine); } catch { return theirs; }
        const rule = rules[key] || (/^skillbridge\.cpp\.(?:lessonWork\.|work\.v1$)/.test(key) ? work : null);
        if (!rule || typeof a !== typeof b || !a || !b) return guest ? theirs : mine;
        try { const text = JSON.stringify(guest ? rule(b, a) : rule(a, b)); return text === JSON.stringify(b) ? theirs : text === JSON.stringify(a) ? mine : text; } catch { return guest ? theirs : mine; }
    }
    // What this browser changed since the last visit to the account. meta: {key: {v: version, h: hash or '-' when removed}}
    function changes(read, meta) {
        const out = [];
        for (const [key, value] of read) if (meta[key]?.h !== hash(value)) out.push({ key, value, version: meta[key]?.v || 0 });
        for (const key of Object.keys(meta)) if (!read.has(key) && meta[key].h !== '-') out.push({ key, value: null, version: meta[key].v });
        return out;
    }
    return { tracked, hash, merge, changes };
})();
if (typeof module !== 'undefined') module.exports = SkillAccountData;

const SkillAccount = (() => {
    if (typeof document === 'undefined' || !document.documentElement.dataset.account) return null;
    const D = SkillAccountData, WHO = 'skillbridge.account.v1', META = 'skillbridge.account.sync.v1', UNSENT = 'skillbridge.account.unsent.', NOTE = 'skillbridge.account.note', OWNER = 'skillbridge.account.owner', TYPED = 'skillbridge.account.typed';
    const load = (store, key) => { try { return JSON.parse(store.getItem(key)); } catch { return null; } };
    const save = (store, key, value) => { try { if (value === null) store.removeItem(key); else store.setItem(key, JSON.stringify(value)); return true; } catch { return false; } };
    const bangla = () => { try { return localStorage.getItem('skillbridge.cpp.lessonLanguage.v1') === 'bn'; } catch { return false; } };
    const t = (en, bn) => bangla() ? bn : en;
    const el = (tag, text, parent, className) => { const n = document.createElement(tag); if (text) n.textContent = text; if (className) n.className = className; parent?.append(n); return n; };
    const press = (text, parent, className, run) => { const b = el('button', text, parent, className); b.type = 'button'; b.addEventListener('click', run); return b; };

    let user = load(localStorage, WHO), known = false, ways = {}, down = false, touched = false;
    if (user && typeof user.id !== 'string') user = null;
    let keep = load(localStorage, 'skillbridge.account.keep') !== false;   // "Remember me for 30 days", as chosen the last time
    const remember = next => { user = next; save(localStorage, WHO, next); paintButton(); };
    async function api(action, data) {
        let response, body;
        try { response = await fetch('/api/account' + (action ? '/' + action : ''), { ...(data ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) } : {}), cache: 'no-store', signal: AbortSignal.timeout(25000) }); body = await response.json(); }
        catch { throw Object.assign(new Error('offline'), { code: 'offline' }); }
        if (!response.ok) throw Object.assign(new Error(body?.code || 'failed'), { code: body?.code || 'failed', wait: body?.wait });
        return body;
    }

    // ---------- progress ----------
    let meta = load(localStorage, META), running = null, again = false, timer = 0, state = 'saved', savedAt = null; const shown = new Map();
    const fresh = id => ({ user: id, keys: {} });
    const valid = m => m && typeof m.user === 'string' && m.keys && typeof m.keys === 'object';
    function records() { const out = new Map(); for (let i = 0; i < localStorage.length; i++) { const key = localStorage.key(i); if (D.tracked(key)) { const v = localStorage.getItem(key); if (v !== null) out.set(key, v); } } return out; }
    function clearLocal() { for (const key of records().keys()) localStorage.removeItem(key); for (const key of Object.keys(sessionStorage)) if (key.startsWith('skillbridge.') && !key.startsWith('skillbridge.account.')) sessionStorage.removeItem(key); shown.clear(); }
    const put = (key, value) => { try { if (value === null) localStorage.removeItem(key); else localStorage.setItem(key, value); return true; } catch { return false; } };
    function dirty() {
        // This page may still show what it read before the account's newer record arrived. What it writes then is added, not put in its place.
        for (const [key, theirs] of shown) { const mine = localStorage.getItem(key); if (mine !== null && mine !== theirs) { const both = D.merge(key, mine, theirs); if (both !== mine) put(key, both); shown.set(key, both); } }
        return D.changes(records(), meta.keys);
    }
    // One learner's work never ends up in the account of another person who uses the same browser.
    function own(id) {
        meta = load(localStorage, META); if (!valid(meta)) meta = null;
        if (meta && meta.user !== id) { const left = dirty(); if (left.length) save(localStorage, UNSENT + meta.user, left.map(({ key, value, version }) => ({ key, value, version }))); clearLocal(); meta = null; }
        const guest = !meta; if (!meta) meta = fresh(id);
        const unsent = load(localStorage, UNSENT + id);
        if (Array.isArray(unsent)) { for (const c of unsent) if (D.tracked(c?.key) && typeof c.value === 'string') { const here = localStorage.getItem(c.key); put(c.key, here === null ? c.value : D.merge(c.key, here, c.value)); } localStorage.removeItem(UNSENT + id); }
        save(localStorage, META, meta); return guest;
    }
    const versions = () => Object.fromEntries(Object.entries(meta.keys).map(([k, m]) => [k, m.v]));
    async function rounds(guest) {
        let changed = 0;
        for (let round = 0; round < 6; round++) {
            const id = meta.user, all = dirty(), send = []; let bytes = 0;
            for (const c of all) { const n = c.value === null ? 0 : new Blob([c.value]).size; if (n > 1000000) { state = 'full'; continue; } if (send.length && (bytes + n > 2000000 || send.length >= 200)) break; bytes += n; send.push(c); }
            if (round && !send.length) break;
            const answer = await api('sync', { id, have: versions(), changes: send });
            if (user?.id !== id) return changed;
            const stored = load(localStorage, META); if (valid(stored) && stored.user === id) for (const [k, m] of Object.entries(stored.keys)) if (!meta.keys[k] || m.v > meta.keys[k].v) meta.keys[k] = m;   // another tab
            for (const c of send) if (answer.saved[c.key]) meta.keys[c.key] = { v: answer.saved[c.key], h: c.value === null ? '-' : D.hash(c.value) };
            for (const { key, value, version } of answer.rows) {
                if (!D.tracked(key)) continue;
                const mine = localStorage.getItem(key), before = meta.keys[key]?.h, untouched = mine === null ? !before || before === '-' || value !== null : before === D.hash(mine);
                const next = untouched ? value : value === null ? mine : D.merge(key, mine, value, guest);
                if (next !== mine) { if (!put(key, next)) { state = 'full'; continue; } changed++; if (next !== null) shown.set(key, next); }
                meta.keys[key] = { v: version, h: value === null ? '-' : D.hash(value) };
            }
            save(localStorage, META, meta);
            if (send.length === all.length && !answer.rows.length) break;
        }
        return changed;
    }
    // Brings the browser and the account together. Returns how many records here became newer.
    function sync(guest = false) {
        if (!user || !valid(meta)) return Promise.resolve(0);
        if (running) { again = true; return running; }
        const work = async () => {
            if (state !== 'saving') { state = 'saving'; paintState(); }
            try { const n = await rounds(guest); if (state === 'saving') state = 'saved'; savedAt = new Date(); return n; }
            catch (error) { if (error.code === 'signed_out') { known = true; remember(null); } else if (error.code === 'other_account') { check(); } state = error.code === 'progress_full' ? 'full' : 'waiting'; return 0; }
        };
        running = (navigator.locks ? navigator.locks.request('skillbridge.account', work) : work()).finally(() => { running = null; paintState(); if (again) { again = false; soon(400); } });
        return running;
    }
    function soon(wait = 1500) { clearTimeout(timer); timer = setTimeout(() => { if (user && known && valid(meta) && dirty().length) sync().then(news); }, wait); }
    // Newer progress arrived from another device. Show it at once if nobody is working on this page yet, otherwise ask.
    function news(changed) { if (!changed) return; if (!touched) { location.reload(); return; } toast(t('Newer progress from your other device has arrived.', 'আপনার অন্য ডিভাইস থেকে নতুন অগ্রগতি এসেছে।'), t('Show it', 'দেখান'), () => reload()); }
    // The page fades before it is drawn again, so newer progress never arrives with a flash.
    function redraw() { if (matchMedia('(prefers-reduced-motion: reduce)').matches) location.reload(); else { document.documentElement.classList.add('account-fresh'); document.querySelector('dialog.account')?.classList.add('is-leaving'); setTimeout(() => location.reload(), 300); } }
    function reload() {
        const typed = {}; document.querySelectorAll('main textarea[id]').forEach(a => { if (a.value.trim() && a.value !== a.defaultValue) typed[a.id] = a.value.slice(0, 20000); });
        if (Object.keys(typed).length) save(sessionStorage, TYPED, { page: location.pathname + location.hash, typed }); redraw();
    }
    for (const kind of ['click', 'change', 'keyup', 'submit']) addEventListener(kind, () => { if (user) soon(); }, true);
    for (const kind of ['pointerdown', 'keydown']) addEventListener(kind, () => { touched = true; }, true);
    setInterval(() => { if (user && known && !document.hidden && valid(meta) && (state === 'waiting' || dirty().length)) sync().then(news); }, 30000);
    document.addEventListener('visibilitychange', () => {
        if (!user || !known || !valid(meta)) return;
        if (!document.hidden) { sync().then(news); return; }
        const list = dirty(); if (!list.length) return;
        // The page may be closing: a small request that the browser finishes by itself. Its answer is picked up on the next visit.
        const body = JSON.stringify({ id: user.id, have: versions(), changes: list });
        if (new Blob([body]).size < 60000) fetch('/api/account/sync', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body }).then(r => r.ok ? r.json() : null).then(a => { if (a) for (const c of list) if (a.saved[c.key]) { meta.keys[c.key] = { v: a.saved[c.key], h: c.value === null ? '-' : D.hash(c.value) }; save(localStorage, META, meta); } }).catch(() => {}); else sync();
    });

    // ---------- who is here ----------
    async function check() {
        try {
            const answer = await api(); known = true; ways = answer; down = false;
            if (!answer.user) {
                // The session is over. On a device that should not remember the learner, the work leaves the browser too; what was not online yet waits for the owner.
                if (user) { if (!keep && valid(meta) && meta.user === user.id) { const left = dirty(); if (left.length) save(localStorage, UNSENT + user.id, left); clearLocal(); localStorage.removeItem(META); meta = null; remember(null); if (!touched) location.reload(); } else remember(null); } return;
            }
            const guest = own(answer.user.id); remember(answer.user); askOwner(); news(await sync(guest));
        } catch { down = true; known = known || !user; }
    }
    addEventListener('storage', e => { if (e.key === WHO && (load(localStorage, WHO)?.id || null) !== (user?.id || null)) location.reload(); });

    // ---------- looking around is free, using something needs an account ----------
    const FREE = '[data-free],a[href]:not(#plan-check,[href$="/check"]),summary,[data-language],select:has(option[value="bn"]),[data-theme-toggle],.bridge *,.live-list *,.home-choices *,.mobile-menu-toggle,input[type="search"],#career-category,#jobs-sector,#jobs-market,#jobs-level,#jobs-live-more,#jobs-saved-more,#impact-example,#syllabus-toggle,#discovery-form,#discovery-form *,[data-player-next],[data-player-previous],.question-navigation *';
    const CONTROL = 'button,select,a[href],[role="button"],[role="tab"],input';
    let passing = false;
    const gated = node => !!node?.closest?.('main,.modal-overlay') && !node.closest('.account') && !node.matches(FREE) && !node.disabled;
    const TOPICS = {
        tutor: ['Sign in to ask the AI tutor', 'AI শিক্ষককে জিজ্ঞেস করতে সাইন ইন করুন', 'Your questions stay yours, and your lessons pick up where you stopped.', 'আপনার শেখা যেখানে থামবে, পরের বার ঠিক সেখান থেকেই শুরু হবে।'],
        check: ['Sign in to check your skills', 'দক্ষতা যাচাই করতে সাইন ইন করুন', 'Your answers, your level and your roadmap are saved to your account.', 'আপনার উত্তর, লেভেল আর রোডম্যাপ আপনার অ্যাকাউন্টে সেভ থাকবে।'],
        lab: ['Sign in to start this lab', 'ল্যাবটি শুরু করতে সাইন ইন করুন', 'Every lab you finish is saved, on any phone or computer.', 'যে ল্যাব শেষ করবেন, তা সেভ থাকবে। যেকোনো ফোন বা কম্পিউটারে দেখতে পাবেন।'],
        lesson: ['Sign in to keep this lesson', 'পাঠের অগ্রগতি রাখতে সাইন ইন করুন', 'Read freely. With an account your finished lessons are remembered.', 'পড়তে কোনো অ্যাকাউন্ট লাগে না। অ্যাকাউন্ট থাকলে কোন পাঠ শেষ করেছেন, তা মনে রাখা হবে।'],
        goal: ['Sign in to save your choice', 'আপনার পছন্দ সেভ করতে সাইন ইন করুন', 'Your career goal and your plan follow you to every device.', 'আপনার ক্যারিয়ারের লক্ষ্য আর পরিকল্পনা সব ডিভাইসে আপনার সঙ্গে থাকবে।'],
        open: ['Your light, on every device', 'আপনার আলো, সব ডিভাইসে', 'Sign in on any phone or computer and go on from where you stopped.', 'যেকোনো ফোন বা কম্পিউটারে সাইন ইন করুন, আর যেখানে থেমেছিলেন সেখান থেকে শুরু করুন।']
    };
    function topicOf(node) {
        const page = location.pathname.split('/').pop();
        if (node.closest('.tutor-quick,.lesson-tutor,#career-guide-form,[class*="tutor"],[id*="tutor"],[class*="mistake"]') || node.closest('form')?.querySelector('[id^="tutor-"]')) return 'tutor';
        if (node.closest('#plan-check,[href$="/check"],#skills-check-button,#skills-check-dialog,#cpp-assessment-form,#adaptive-assessment,#cpp-skills-list,#save-cpp-ratings') || page === 'sector-plan.html' && /\/check$/.test(location.hash)) return 'check';
        if (page === 'lab.html') return 'lab'; if (page === 'cpp-lesson.html' || page === 'sector-lesson.html') return 'lesson';
        return page === 'journey.html' ? 'goal' : 'open';
    }
    async function ask(event, node, replay, cancel) {
        event.preventDefault(); event.stopImmediatePropagation();
        if (!known) await Promise.race([started, new Promise(done => setTimeout(done, 6000))]);
        const go = () => { passing = true; try { replay(); } finally { passing = false; } };
        if (user || down || !known) { go(); return; }   // the database cannot be reached: nobody is locked out, the work stays in this browser
        const done = await open({ topic: topicOf(node), back: node }); if (done && node.isConnected) go(); else if (!done) cancel?.();
    }
    const holds = () => !passing && !(user) && !(known && down);
    addEventListener('click', e => {
        if (!holds()) return; const node = e.target.closest?.(CONTROL); if (!node || !gated(node)) return;
        if (node.tagName === 'SELECT' || node.tagName === 'INPUT' && !['checkbox', 'radio', 'button', 'submit', 'reset', 'image'].includes(node.type)) return;
        ask(e, node, () => node.click());
    }, true);
    addEventListener('submit', e => { if (holds() && gated(e.target)) { const by = e.submitter; ask(e, e.target, () => e.target.requestSubmit(by?.isConnected ? by : undefined)); } }, true);
    const was = new WeakMap(); for (const kind of ['focusin', 'pointerdown']) addEventListener(kind, e => { if (e.target.matches?.('select,input')) was.set(e.target, e.target.value); }, true);
    addEventListener('change', e => {
        const node = e.target; if (!holds() || !node.matches?.('select,input:is([type="number"],[type="date"],[type="url"],[type="range"])') || !gated(node)) return;
        const before = was.get(node); ask(e, node, () => node.dispatchEvent(new Event('change', { bubbles: true })), () => { if (before !== undefined) node.value = before; });
    }, true);
    // The session ended while the page was open: the AI routes say so.
    const plainFetch = window.fetch;
    window.fetch = async (...a) => { const r = await plainFetch.apply(window, a); if (r.status === 401 && /^\/api\/(?!account)/.test(String(a[0]))) { known = true; remember(null); open({ topic: 'tutor' }); } return r; };

    // ---------- the window ----------
    const ERRORS = {
        email_exists: ['This email already has an account. Sign in instead.', 'এই ইমেইল দিয়ে আগেই অ্যাকাউন্ট খোলা হয়েছে। সাইন ইন করুন।'], wrong_login: ['The email or the password is not right. Please check both.', 'ইমেইল বা পাসওয়ার্ড মিলছে না। দুটোই আবার দেখুন।'],
        confirm_email: ['Please open the link in the email we sent you first, then sign in.', 'আগে আপনার ইমেইলে পাঠানো লিংকটি খুলুন, তারপর সাইন ইন করুন।'], short_password: ['Use at least 8 characters.', 'অন্তত ৮টি অক্ষর দিন।'], long_password: ['This password is too long.', 'পাসওয়ার্ডটি বেশি লম্বা হয়ে গেছে।'],
        weak_password: ['This password is easy to guess. Try three words that only you would put together.', 'এই পাসওয়ার্ড সহজেই আন্দাজ করা যায়। এমন তিনটি শব্দ মিলিয়ে লিখুন, যা শুধু আপনিই ভাববেন।'], same_password: ['This is your old password. Choose a new one.', 'এটি আপনার আগের পাসওয়ার্ড। নতুন একটি দিন।'],
        bad_email: ['Please check the email address.', 'ইমেইল ঠিকানাটি আবার দেখুন।'], bad_name: ['Please write your name.', 'আপনার নাম লিখুন।'], wrong_current: ['Your current password is not right.', 'এখনকার পাসওয়ার্ডটি মিলছে না।'], wrong_confirm: ['This is not the email of your account.', 'এটি আপনার অ্যাকাউন্টের ইমেইল নয়।'],
        slow_down: ['Too many tries. Please wait a few minutes.', 'অনেকবার চেষ্টা হয়ে গেছে। কয়েক মিনিট পরে আবার করুন।'], offline: ['We cannot reach your account right now. Check your internet and try again.', 'এখন অ্যাকাউন্টে যাওয়া যাচ্ছে না। ইন্টারনেট দেখে আবার চেষ্টা করুন।'],
        not_ready: ['New accounts are not open yet. Please try again later.', 'নতুন অ্যাকাউন্ট খোলা এখনো চালু হয়নি। একটু পরে আবার চেষ্টা করুন।'], no_mail: ['SkillBridge cannot send emails yet, so a password cannot be reset here for now.', 'SkillBridge এখনো ইমেইল পাঠাতে পারে না। তাই আপাতত এখান থেকে পাসওয়ার্ড বদলানো যাচ্ছে না।'],
        old_link: ['This link is old or already used. Please ask for a new one.', 'লিংকটি পুরোনো, অথবা আগেই ব্যবহার করা হয়েছে। নতুন একটি লিংক চেয়ে নিন।'], signed_out: ['You are signed out. Please sign in again.', 'আপনি সাইন আউট হয়ে গেছেন। আবার সাইন ইন করুন।'], failed: ['Something went wrong. Please try again.', 'কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন।']
    };
    const say = code => { const e = ERRORS[code] || ERRORS.failed; return t(e[0], e[1]); };
    const near = email => { const m = /^(.+)@([^@]+)$/.exec(email.trim().toLowerCase()); if (!m) return ''; const good = { 'gmial.com': 'gmail.com', 'gmai.com': 'gmail.com', 'gamil.com': 'gmail.com', 'gmal.com': 'gmail.com', 'gmail.co': 'gmail.com', 'gmail.con': 'gmail.com', 'gnail.com': 'gmail.com', 'yaho.com': 'yahoo.com', 'yahoo.con': 'yahoo.com', 'hotmial.com': 'hotmail.com', 'hotmail.con': 'hotmail.com', 'outlok.com': 'outlook.com' }[m[2]]; return good ? m[1] + '@' + good : ''; };
    const strength = p => !p ? 0 : p.length < 8 ? 1 : Math.min(4, 2 + (p.length >= 12) + (p.length >= 16 || [/[a-z]/, /[A-Z]/, /\d/, /[^\w]/].filter(r => r.test(p)).length >= 3 ? 1 : 0));

    let box = null, finish = null, tab = null, typedEmail = '', typedName = '';
    function open({ topic = 'open', view = 'auth', link = null, back = null, note = '' } = {}) {
        if (box?.open) return Promise.resolve(false);
        box?.remove(); box = el('dialog', '', document.body, 'account'); box.lang = bangla() ? 'bn' : 'en'; box.setAttribute('aria-labelledby', 'account-title');
        const card = el('div', '', box, 'account-card'), art = el('div', '', card, 'account-art'), img = el('img', '', art); img.alt = ''; img.src = artFile('bridge-tall.webp'); art.setAttribute('aria-hidden', 'true');
        el('div', '', art, 'account-glow'); const words = el('p', t('Your progress crosses with you.', 'আপনার অগ্রগতি আপনার সঙ্গেই চলে।'), art, 'account-words');
        const road = el('div', '', art, 'account-road'); el('span', '', road, 'account-light'); for (let i = 0; i < 4; i++) el('i', '', road);
        const side = el('div', '', card, 'account-side'), shut = press('', side, 'account-close', () => close(false)); shut.setAttribute('aria-label', t('Close', 'বন্ধ করুন'));
        const body = el('div', '', side, 'account-body'), result = new Promise(done => { finish = done; });
        // The light on the picture goes one lamp further for every part that is ready.
        let steps = 0; const light = n => { steps = n; road.style.setProperty('--at', n); [...road.querySelectorAll('i')].forEach((lamp, i) => lamp.toggleAttribute('data-on', i < n)); box?.bridge?.to(n); };
        const ctx = { body, light, topic, link, back, note, words, art };
        box.addEventListener('cancel', e => { e.preventDefault(); close(false); }); box.addEventListener('pointerdown', e => { if (e.target === box) close(false); });
        ({ auth, forgot, newPassword, profile })[view](ctx); page(true); box.classList.add('is-held'); box.showModal(); ready(box, img); alive(box, art, () => steps);
        // When the form gets longer or shorter, everything glides to its new place instead of jumping. offsetTop is the place without running animations.
        if (!matchMedia('(prefers-reduced-motion: reduce)').matches) { const here = box; let top = body.offsetTop, tall = here.offsetHeight, inner = body.offsetHeight; new ResizeObserver(() => {
            const flat = matchMedia('(max-width:760px)').matches, by = body.offsetHeight === inner ? 0 : flat ? here.offsetHeight - tall : top - body.offsetTop; top = body.offsetTop; tall = here.offsetHeight; inner = body.offsetHeight;
            if (Math.abs(by) > 1) (flat ? here : body).animate([{ transform: `translateY(${by}px)` }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.16,1,.3,1)' });
        }).observe(body); }
        // On a phone the keyboard would cover half the window at once, so there the learner taps first.
        if (matchMedia('(hover:hover)').matches) (body.querySelector('[data-first]') || shut).focus(); else shut.focus(); return result.finally(() => { if (back?.isConnected) back.focus?.({ preventScroll: true }); });
    }
    function close(done) { if (!box?.open) return; const old = box, tell = finish; old.bridge?.hold();
        // What the learner wanted to do starts when the window is gone, not in the middle of its last movement. The graphics card is freed later still.
        const end = () => { old.close(); old.remove(); if (!box?.open) page(false); tell?.(done); setTimeout(() => old.bridge?.end(), 700); }; if (matchMedia('(prefers-reduced-motion: reduce)').matches) end(); else { old.classList.add('is-leaving'); setTimeout(end, old.classList.contains('is-in') ? 420 : 210); } box = null; finish = null; }
    // The picture becomes the real 3D bridge as soon as its code and pictures are here. Until then, and with less motion, the still picture stays.
    const code = src => new Promise((done, bad) => { const s = document.createElement('script'); s.src = src; s.onload = done; s.onerror = bad; document.head.append(s); });
    let bridgeCode = null;
    const warm = () => { new Image().src = artFile('bridge-tall.webp'); if (matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData || typeof SkillGlow === 'undefined') return; if (typeof SkillBridgeScene === 'undefined') bridgeCode ||= code('bridge.js').catch(() => { bridgeCode = null; }); };
    // The movement starts when the window is painted: two quick frames in a row, mostly after a twentieth of a second and never later than half a second.
    const ready = (box, img) => { const from = performance.now(), go = () => box.classList.remove('is-held'); setTimeout(go, 480); let last = 0, quick = 0;
        const look = now => { quick = last && now - last < 26 ? quick + 1 : 0; last = now; if (quick >= 2 || now - from > 440) go(); else requestAnimationFrame(look); }; Promise.race([img.decode().catch(() => {}), new Promise(done => setTimeout(done, 120))]).then(() => requestAnimationFrame(look)); };
    // Waking the graphics card can stop the page for a tenth of a second. So it happens after the opening movement, when nothing moves: the still picture looks the same.
    const still = async box => { await Promise.allSettled(box.getAnimations({ subtree: true }).filter(a => Number.isFinite(a.effect?.getComputedTiming().endTime)).map(a => a.finished)); await new Promise(done => window.requestIdleCallback ? requestIdleCallback(done, { timeout: 400 }) : setTimeout(done, 60)); };
    // The pictures of the page behind the window stand still while it is open, so all the power goes to the window.
    const page = isOpen => { const root = document.documentElement, bar = innerWidth > root.clientWidth; if (isOpen && bar) root.style.scrollbarGutter = 'stable'; root.classList.toggle('account-open', isOpen); if (!isOpen) { root.style.scrollbarGutter = ''; document.dispatchEvent(new Event('skillbridge:awake')); } };
    async function alive(box, art, steps) {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return;
        try {
            if (typeof SkillGlow === 'undefined') return; warm(); await bridgeCode; if (typeof SkillBridgeScene === 'undefined') return; await still(box); if (!box.isConnected || box.classList.contains('is-leaving')) return;
            const flat = matchMedia('(max-width:760px)').matches, bridge = await SkillBridgeScene.small(art, flat ? { fx: .5, fy: .34 } : {}); if (!bridge) return; if (!box.isConnected) { bridge.end(); return; } box.bridge = bridge; art.classList.add('is-alive'); bridge.to(steps());
            box.addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; const r = box.getBoundingClientRect(); bridge.see((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); }); box.addEventListener('pointerleave', () => bridge.rest());
        } catch { bridgeCode = null; }
    }
    function field(form, { label, type, name, auto, value = '', hint = '', first = false }) {
        const wrap = el('div', '', form, 'account-field'), id = 'account-' + name, l = el('label', label, wrap); l.htmlFor = id;
        const line = el('div', '', wrap, 'account-line'), input = el('input', '', line); Object.assign(input, { id, type, name, autocomplete: auto, value, required: true, maxLength: type === 'email' ? 200 : name === 'name' ? 60 : 200 }); if (type !== 'text') { input.autocapitalize = 'none'; input.spellcheck = false; } if (first) input.dataset.first = '';
        const help = el('p', hint, wrap, 'account-help'); help.id = id + '-help'; input.setAttribute('aria-describedby', help.id);
        const problem = text => { help.textContent = text || hint; wrap.toggleAttribute('data-bad', !!text); if (text) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid'); };
        input.addEventListener('input', () => { problem(''); if (type !== 'password') wrap.toggleAttribute('data-good', type === 'email' ? mailOk(input.value) : !!input.value.trim()); }); if (type !== 'password' && value && (type !== 'email' || mailOk(value))) wrap.dataset.good = '';
        if (type === 'password') {
            const eye = press('', line, 'account-eye', () => { const show = input.type === 'password'; input.type = show ? 'text' : 'password'; eye.setAttribute('aria-pressed', String(show)); input.focus(); }); eye.setAttribute('aria-label', t('Show password', 'পাসওয়ার্ড দেখান')); eye.setAttribute('aria-pressed', 'false');
            input.addEventListener('keyup', e => { if (e.getModifierState?.('CapsLock') && !wrap.hasAttribute('data-bad')) help.textContent = t('Caps Lock is on.', 'Caps Lock চালু আছে।'); else if (!wrap.hasAttribute('data-bad')) help.textContent = hint; });
        }
        return { input, wrap, help, problem };
    }
    // New password with four planks that fill up.
    function newField(form, options) {
        const f = field(form, { type: 'password', auto: 'new-password', hint: t('At least 8 characters. Three or four words are strong and easy to remember.', 'অন্তত ৮টি অক্ষর। তিন-চারটি শব্দ মিলিয়ে দিলে মনে রাখা সহজ, আন্দাজ করা কঠিন।'), ...options });
        const planks = el('div', '', null, 'account-planks'); for (let i = 0; i < 4; i++) el('span', '', planks); f.help.before(planks); f.input.addEventListener('input', () => { planks.dataset.at = strength(f.input.value); }); planks.dataset.at = 0; return f;
    }
    // Stays signed in for 30 days, or only until the browser is closed.
    function keeper(form) {
        const l = el('label', '', form, 'account-keep'), input = el('input', '', l); input.type = 'checkbox'; input.name = 'keep'; input.checked = keep; el('span', '', l, 'account-switch').setAttribute('aria-hidden', 'true'); const words = el('span', t('Remember me for 30 days', '৩০ দিন আমাকে মনে রাখুন'), l); el('small', t('On a shared computer, leave this off.', 'কম্পিউটারটি অন্য কেউও ব্যবহার করলে এটি বন্ধ রাখুন।'), words);
        input.addEventListener('change', () => { keep = input.checked; }); return input;
    }
    function form(parent, label, run) {
        const f = el('form', '', parent, 'account-form'); f.noValidate = true; const message = el('p', '', null, 'account-message'); message.setAttribute('role', 'alert');
        const send = el('button', label, null, 'button button-primary account-send'); send.type = 'submit'; let busy = false;
        f.addEventListener('submit', async e => {
            e.preventDefault(); if (busy) return; message.textContent = ''; busy = true; send.dataset.busy = ''; send.setAttribute('aria-disabled', 'true');
            try { await run(); } catch (error) { if (error.field) { error.field.problem(say(error.code)); error.field.input.focus(); } else {
                message.textContent = say(error.code);
                // The accounts cannot be reached: the learner can go on, and the work goes online at the next sign in.
                if (error.code === 'offline' && !user && !f.querySelector('.account-go')) press(t('Go on without signing in for now', 'আপাতত সাইন ইন ছাড়াই চালিয়ে যান'), f, 'button button-secondary account-send account-go', () => { down = true; close(true); });
            } }
            finally { busy = false; delete send.dataset.busy; send.removeAttribute('aria-disabled'); }
        });
        return { f, message, end: () => f.append(message, send) };
    }
    const at = (field, code) => { throw Object.assign(new Error(code), { code, field }); };
    const mailOk = v => /^[^\s@]{1,64}@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
    function head(body, title, text) { const h = el('h2', title, body); h.id = 'account-title'; if (text) el('p', text, body, 'account-lead'); return h; }

    function auth(ctx) {
        const { body, topic } = ctx, T = TOPICS[topic] || TOPICS.open; tab ||= localStorage.getItem('skillbridge.account.been') ? 'signin' : 'signup';
        const paint = move => {
            const up = tab === 'signup'; body.replaceChildren(); ctx.light(0); body.dataset.move = move ? up ? 'back' : 'on' : 'in';
            head(body, up ? t(T[0].replace(/^Sign in/, 'Sign up'), T[1].replace('সাইন ইন করুন', 'অ্যাকাউন্ট খুলুন')) : t(T[0], T[1]), t(T[2], T[3])); if (ctx.note) el('p', ctx.note, body, 'account-message').setAttribute('role', 'alert');
            const tabs = el('div', '', body, 'account-tabs'); tabs.setAttribute('role', 'group'); tabs.setAttribute('aria-label', t('New here or back again', 'নতুন, নাকি আগেও এসেছেন')); tabs.dataset.at = up ? 0 : 1;
            for (const [id, text] of [['signup', t('Sign up', 'নতুন অ্যাকাউন্ট')], ['signin', t('Sign in', 'সাইন ইন')]]) press(text, tabs, '', () => { if (tab === id) return; tab = id; paint(true); }).setAttribute('aria-pressed', String(tab === id));
            if (move) tabs.querySelector('[aria-pressed="true"]').focus();
            if (ways.google) { const g = el('a', t('Continue with Google', 'Google দিয়ে চালিয়ে যান'), body, 'account-google'); g.href = '/api/account/google?back=' + encodeURIComponent(location.pathname + location.search + location.hash); const way = g.href; g.addEventListener('click', () => { save(localStorage, 'skillbridge.account.keep', keep); g.href = way + '&keep=' + Number(keep); }); el('p', t('or with your email', 'অথবা ইমেইল দিয়ে'), body, 'account-or'); }
            const { f, message, end } = form(body, up ? t('Create my free account', 'ফ্রি অ্যাকাউন্ট খুলুন') : t('Sign in', 'সাইন ইন করুন'), async () => {
                const e = email.input.value.trim(), p = password.input.value;
                if (up && !name.input.value.trim()) at(name, 'bad_name'); if (!mailOk(e)) at(email, 'bad_email'); if (up ? p.length < 8 : !p) at(password, up ? 'short_password' : 'wrong_login');
                let answer; try { answer = await api(up ? 'signup' : 'signin', { email: e, password: p, keep, ...(up ? { name: name.input.value } : {}) }); }
                catch (error) {
                    if (['short_password', 'weak_password', 'long_password'].includes(error.code)) error.field = password; if (['bad_email', 'email_exists'].includes(error.code)) error.field = email;
                    if (error.code === 'email_exists') { typedEmail = e; tab = 'signin'; ctx.note = say('email_exists'); paint(true); ctx.note = ''; body.querySelector('#account-password').focus(); return; }
                    throw error;
                }
                if (answer.confirm) { sent(ctx, e); return; } await welcome(ctx, answer.user, up);
            });
            let name; if (up) name = field(f, { label: t('Your name', 'আপনার নাম'), type: 'text', name: 'name', auto: 'name', value: typedName, first: true });
            const email = field(f, { label: t('Email', 'ইমেইল'), type: 'email', name: 'email', auto: up ? 'email' : 'username', value: typedEmail, first: !up });
            const password = up ? newField(f, { label: t('Password', 'পাসওয়ার্ড'), name: 'password' }) : field(f, { label: t('Password', 'পাসওয়ার্ড'), type: 'password', name: 'password', auto: 'current-password' }); keeper(f); end();
            const count = () => { typedEmail = email.input.value; if (name) typedName = name.input.value; ctx.light(Number(up ? !!name.input.value.trim() : mailOk(email.input.value)) + Number(mailOk(email.input.value)) + Number(password.input.value.length >= (up ? 8 : 1))); }; f.addEventListener('input', count); count();
            email.input.addEventListener('blur', () => { const better = near(email.input.value); if (!better || !up) return; email.help.textContent = ''; press(t('Did you mean ' + better + '?', better + ' লিখতে চেয়েছিলেন?'), email.help, 'account-link', () => { email.input.value = better; email.help.textContent = ''; count(); }); });
            const foot = el('div', '', body, 'account-foot');
            if (up) el('p', t('Free. We keep your name, your email and your progress, and nothing else. You can delete everything at any time.', 'একদম ফ্রি। আমরা শুধু আপনার নাম, ইমেইল আর অগ্রগতি রাখি। চাইলে যেকোনো সময় সব মুছে ফেলতে পারবেন।'), foot);
            else press(t('Forgot your password?', 'পাসওয়ার্ড ভুলে গেছেন?'), foot, 'account-link', () => forgot(ctx));
            press(t('Keep looking around', 'আপাতত ঘুরে দেখি'), foot, 'account-link', () => close(false));
        };
        ctx.again = paint; paint();
    }
    function sent(ctx, email, reset) {
        const { body } = ctx; body.replaceChildren(); ctx.light(4); head(body, t('Look in your inbox', 'আপনার ইমেইল দেখুন'), reset ? t('If ' + email + ' has an account, a link to choose a new password is on its way. Look in the spam folder too.', email + ' দিয়ে অ্যাকাউন্ট থাকলে নতুন পাসওয়ার্ড দেওয়ার একটি লিংক যাচ্ছে। Spam ফোল্ডারও দেখুন।') : t('We sent a link to ' + email + '. Open it, then come back and sign in.', email + ' ঠিকানায় একটি লিংক পাঠিয়েছি। লিংকটি খুলুন, তারপর এখানে এসে সাইন ইন করুন।'));
        press(t('Back to sign in', 'সাইন ইনে ফিরে যান'), body, 'button button-primary account-send', () => { tab = 'signin'; auth(ctx); }).focus();
    }
    function forgot(ctx) {
        const { body } = ctx; body.replaceChildren(); ctx.light(0); head(body, t('A new password', 'নতুন পাসওয়ার্ড'), ways.email ? t('Write your email. We send you a link to choose a new password.', 'আপনার ইমেইল লিখুন। নতুন পাসওয়ার্ড দেওয়ার একটি লিংক পাঠিয়ে দেব।') : say('no_mail'));
        if (ways.email) { const { f, end } = form(body, t('Send me the link', 'লিংক পাঠান'), async () => { const e = email.input.value.trim(); if (!mailOk(e)) at(email, 'bad_email'); await api('forgot', { email: e }); sent(ctx, e, true); }); const email = field(f, { label: t('Email', 'ইমেইল'), type: 'email', name: 'email', auto: 'username', value: typedEmail, first: true }); end(); email.input.focus(); }
        press(t('Back to sign in', 'সাইন ইনে ফিরে যান'), el('div', '', body, 'account-foot'), 'account-link', () => { tab = 'signin'; auth(ctx); });
    }
    function newPassword(ctx) {
        const { body, link } = ctx; body.replaceChildren(); ctx.light(1); head(body, t('Choose a new password', 'নতুন পাসওয়ার্ড দিন'), link ? t('Then you are signed in on this device.', 'এরপর এই ডিভাইসে আপনি সাইন ইন হয়ে যাবেন।') : t('Your other devices will have to sign in again.', 'আপনার অন্য ডিভাইসগুলোতে আবার সাইন ইন করতে হবে।'));
        const { f, end } = form(body, t('Save the new password', 'নতুন পাসওয়ার্ড সেভ করুন'), async () => {
            if (password.input.value.length < 8) at(password, 'short_password');
            try { const answer = await api('password', { password: password.input.value, ...(link ? { link, keep } : { current: current.input.value }) }); if (link) await welcome(ctx, answer.user, false); else { profile(ctx); toast(t('Your new password is saved.', 'নতুন পাসওয়ার্ড সেভ হয়েছে।')); } }
            catch (error) { error.field = error.code === 'wrong_current' ? current : ['weak_password', 'same_password', 'long_password', 'short_password'].includes(error.code) ? password : undefined; throw error; }
        });
        const who = el('input', '', f); Object.assign(who, { type: 'text', name: 'username', autocomplete: 'username', value: user?.email || '', hidden: true });
        const current = link ? null : field(f, { label: t('Current password', 'এখনকার পাসওয়ার্ড'), type: 'password', name: 'current', auto: 'current-password', first: true }), password = newField(f, { label: t('New password', 'নতুন পাসওয়ার্ড'), name: 'password', first: !!link }); if (link) keeper(f); end();
        if (!link) press(t('Back', 'ফিরে যান'), el('div', '', body, 'account-foot'), 'account-link', () => profile(ctx));
        body.querySelector('[data-first]')?.focus();
    }
    // The light crosses the bridge, the account and this browser are brought together, and then the learner goes on with what they wanted to do.
    async function welcome(ctx, person, isNew) {
        const { body } = ctx, name = person.name.split(' ')[0] || person.email.split('@')[0]; try { localStorage.setItem('skillbridge.account.been', '1'); } catch { /* only a convenience */ } save(localStorage, 'skillbridge.account.keep', keep);
        const guest = own(person.id); known = true; remember(person); ctx.light(4); box?.bridge?.to(4, true); box?.classList.add('is-in'); body.replaceChildren(); body.dataset.move = 'in';
        const h = head(body, isNew ? t(`Welcome, ${name}`, `স্বাগতম, ${name}`) : t(`Welcome back, ${name}`, `আবার স্বাগতম, ${name}`), isNew ? t('Your account is ready. From now on everything you do is saved.', 'আপনার অ্যাকাউন্ট তৈরি। এখন থেকে আপনি যা করবেন, সব সেভ থাকবে।') : t('Bringing your progress to this device…', 'আপনার অগ্রগতি এই ডিভাইসে আনছি…')); h.tabIndex = -1; h.focus(); el('div', '', body, 'account-tick');
        const [changed] = await Promise.all([sync(guest), new Promise(done => setTimeout(done, box?.bridge ? 2700 : 1100))]);
        if (changed) { save(sessionStorage, NOTE, { name }); reload(); return; }
        if (ctx.link) history.replaceState(null, '', location.pathname); close(true);
    }

    // ---------- the learner's own page ----------
    const clock = d => d.toLocaleTimeString(bangla() ? 'bn-BD' : 'en-GB', { hour: '2-digit', minute: '2-digit', hour12: false });
    const stateText = () => ({ saved: savedAt ? t('Everything is saved online. Last time at ' + clock(savedAt) + '.', 'সব অনলাইনে সেভ আছে। শেষবার সেভ হয়েছে ' + clock(savedAt) + ' মিনিটে।') : t('Everything is saved online.', 'সব অনলাইনে সেভ আছে।'), saving: t('Saving…', 'সেভ হচ্ছে…'), waiting: t('Saved in this browser. It goes online as soon as there is a connection.', 'এই ব্রাউজারে সেভ আছে। ইন্টারনেট এলেই অনলাইনে চলে যাবে।'), full: t('Your account is full, so the newest work is only in this browser.', 'আপনার অ্যাকাউন্টে আর জায়গা নেই। তাই নতুন কাজগুলো শুধু এই ব্রাউজারে আছে।') })[state];
    function paintState() { const line = document.querySelector('.account-state'); if (line) { line.dataset.state = state; line.textContent = stateText(); } document.querySelector('.account-button')?.setAttribute('data-state', state); }
    function profile(ctx) {
        const { body } = ctx; body.replaceChildren(); ctx.light(4); head(body, user.name || user.email, user.name ? user.email : '');
        el('p', '', body, 'account-state').setAttribute('role', 'status'); paintState();
        const { f, end } = form(body, t('Save my name', 'নাম সেভ করুন'), async () => { if (!name.input.value.trim()) at(name, 'bad_name'); const answer = await api('name', { name: name.input.value }); remember(answer.user); profile(ctx); toast(t('Saved.', 'সেভ হয়েছে।')); });
        const name = field(f, { label: t('Your name', 'আপনার নাম'), type: 'text', name: 'name', auto: 'name', value: user.name }); end(); const button = f.querySelector('.account-send'); button.classList.replace('button-primary', 'button-secondary'); button.hidden = true; f.addEventListener('input', () => { button.hidden = name.input.value.trim() === user.name; });
        const list = el('div', '', body, 'account-list');
        press(t('Change my password', 'পাসওয়ার্ড বদলান'), list, '', () => newPassword({ ...ctx, link: null }));
        press(t('Download my progress', 'আমার অগ্রগতি ডাউনলোড করুন'), list, '', () => { const a = el('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ name: user.name, email: user.email, savedOn: new Date().toISOString(), progress: Object.fromEntries([...records()].map(([k, v]) => { try { return [k, JSON.parse(v)]; } catch { return [k, v]; } })) }, null, 2)], { type: 'application/json' })); a.download = 'skillbridge-progress.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); });
        press(t('Delete my account', 'আমার অ্যাকাউন্ট মুছে ফেলুন'), list, 'is-danger', () => remove(ctx));
        press(t('Sign out', 'সাইন আউট'), body, 'button button-secondary account-send', () => leave(ctx)).dataset.first = '';
    }
    async function leave(ctx, anyway) {
        await sync(); if (dirty().length) await sync();
        if (dirty().length && !anyway) {
            const { body } = ctx; body.replaceChildren(); head(body, t('Some work is not online yet', 'কিছু কাজ এখনো অনলাইনে যায়নি'), t('If you sign out now, the newest work waits in this browser until you sign in here again.', 'এখন সাইন আউট করলে নতুন কাজগুলো এই ব্রাউজারেই থাকবে। এখানে আবার সাইন ইন করলে তা ফিরে পাবেন।'));
            press(t('Try again', 'আবার চেষ্টা করুন'), body, 'button button-primary account-send', () => leave(ctx)); press(t('Sign out anyway', 'তবুও সাইন আউট করুন'), body, 'button button-secondary account-send', () => leave(ctx, true)); return;
        }
        const left = dirty(), id = user.id; await api('signout', {}).catch(() => {}); if (left.length) save(localStorage, UNSENT + id, left); clean();
    }
    function clean() { user = null; clearLocal(); localStorage.removeItem(META); localStorage.removeItem(WHO); meta = null; close(false); location.href = 'journey.html'; if (/\/journey\.html$/.test(location.pathname)) location.reload(); }
    function remove(ctx) {
        const { body } = ctx; body.replaceChildren(); ctx.light(0); head(body, t('Delete your account?', 'অ্যাকাউন্ট মুছে ফেলবেন?'), t('Your name, your email and all your progress are deleted, here and online. This cannot be undone. Write your email to confirm.', 'আপনার নাম, ইমেইল আর সব অগ্রগতি এখান থেকে আর অনলাইন থেকে মুছে যাবে। এটি আর ফেরানো যাবে না। নিশ্চিত হলে আপনার ইমেইল লিখুন।'));
        const { f, end } = form(body, t('Delete everything', 'সব মুছে ফেলুন'), async () => { try { await api('delete', { email: email.input.value }); } catch (error) { if (error.code === 'wrong_confirm') error.field = email; throw error; } clean(); });
        const email = field(f, { label: t('Your email', 'আপনার ইমেইল'), type: 'email', name: 'email', auto: 'off', first: true }); end(); email.input.focus();
        press(t('Keep my account', 'অ্যাকাউন্ট রেখে দিন'), el('div', '', body, 'account-foot'), 'account-link', () => profile(ctx));
    }

    // ---------- the button in the menu, and short messages ----------
    let button = null;
    // The owner finds the admin page in the menu; nobody else has this line. The answer is kept in the browser so that the menu does
    // not jump on every page. It only decides about the line: the server and the database check the owner again for everything behind it.
    function paintOwner() {
        const items = document.querySelector('.platform-nav .nav-group'), who = load(localStorage, OWNER), mine = !!user && who?.id === user.id && who.admin === true; let a = items?.querySelector('[data-nav="admin"]');
        if (!items || !mine) { a?.remove(); return; } if (!a) { a = el('a', '', items); a.href = 'admin.html'; a.dataset.nav = 'admin'; if (/\/admin\.html$/.test(location.pathname)) a.setAttribute('aria-current', 'page'); }
        const word = t('Admin', 'অ্যাডমিন'); if (a.textContent !== word) a.textContent = word; a.lang = bangla() ? 'bn' : 'en';
    }
    async function askOwner() {
        const id = user.id, who = load(localStorage, OWNER); if (who?.id === id && who.admin === false && Date.now() - who.at < 36e5) return;   // a learner is asked about once an hour
        try { const r = await fetch('/api/admin/me', { cache: 'no-store' }); if (!r.ok) return; const { admin } = await r.json(); if (user?.id !== id) return; save(localStorage, OWNER, { id, admin: admin === true, at: Date.now() }); paintOwner(); } catch { /* asked again on the next page */ }
    }
    function paintButton() {
        paintOwner();
        if (!button) return; const name = user ? user.name || user.email : ''; button.replaceChildren(); button.toggleAttribute('data-in', !!user); button.lang = bangla() ? 'bn' : 'en';
        el('span', user ? [...name.trim()][0]?.toUpperCase() : '', button, 'account-face').setAttribute('aria-hidden', 'true'); el('span', user ? name : t('Sign in', 'সাইন ইন'), button, 'account-label'); button.setAttribute('aria-label', user ? t('Your account: ', 'আপনার অ্যাকাউন্ট: ') + name : t('Sign in', 'সাইন ইন'));
    }
    function toast(text, action, run) {
        document.querySelector('.account-toast')?.remove(); const n = el('div', '', document.body, 'account-toast'); n.setAttribute('role', 'status'); el('span', text, n); n.lang = bangla() ? 'bn' : 'en';
        if (action) press(action, n, 'account-link', () => { n.remove(); run(); }); setTimeout(() => n.remove(), action ? 20000 : 5000);
    }
    // The link of the password email, or the way back from Google. The secret part leaves the address bar at once.
    const query = new URLSearchParams(location.search), arrived = query.get('account'); let link = null;
    if (arrived) { const h = new URLSearchParams(location.hash.slice(1)); if (arrived === 'password') link = h.get('access_token') ? { access: h.get('access_token'), refresh: h.get('refresh_token') } : 'old'; query.delete('account'); history.replaceState(null, '', location.pathname + (query.size ? '?' + query : '') + (arrived === 'password' ? '' : location.hash)); }
    const started = check();
    addEventListener('DOMContentLoaded', () => {
        const theme = document.querySelector('.topbar [data-theme-toggle]'); if (theme) { button = press('', null, 'account-button', () => { if (user) open({ view: 'profile', back: button }); else open({ topic: 'open', back: button }); }); theme.before(button); paintButton(); for (const e of ['pointerenter', 'focus']) button.addEventListener(e, () => { if (!user) warm(); }, { once: true }); }
        addEventListener('click', e => { if (e.target.closest?.('[data-language]')) setTimeout(paintButton); }); new MutationObserver(paintButton).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
        const typed = load(sessionStorage, TYPED); sessionStorage.removeItem(TYPED); if (typed?.page === location.pathname + location.hash) setTimeout(() => { for (const [id, value] of Object.entries(typed.typed)) { const a = document.getElementById(id); if (a && !a.value.trim()) { a.value = value; a.dispatchEvent(new Event('input', { bubbles: true })); } } }, 600);
        const note = load(sessionStorage, NOTE); sessionStorage.removeItem(NOTE); if (note) toast(t(`Welcome back, ${note.name}. Your progress is here.`, `আবার স্বাগতম, ${note.name}। আপনার অগ্রগতি চলে এসেছে।`));
        if (link === 'old') { tab = 'signin'; open({ note: say('old_link') }); } else if (link) open({ view: 'newPassword', link }); else if (arrived === 'failed') open({ note: say('failed') }); else if (arrived === 'welcome') started.then(() => { if (user) toast(t(`Welcome, ${user.name || user.email}.`, `স্বাগতম, ${user.name || user.email}।`)); });
    });
    return { open, sync, asks: gated, get user() { return user; }, get state() { return state; }, ready: started };
})();
