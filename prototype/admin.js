// The owner's page: partner courses, how many learners joined them, and the share of SkillBridge.
// This file holds no numbers and no secrets. Every sum comes from the server, which answers only an admin account.
(() => {
    const LANG_KEY = 'skillbridge.cpp.lessonLanguage.v1', root = document.getElementById('admin-content');
    let lang = 'en', data = null, turn = 0; try { if (localStorage.getItem(LANG_KEY) === 'bn') lang = 'bn'; } catch { /* Storage blocked: English. */ }
    const t = (en, bn) => lang === 'bn' ? bn : en, pick = pair => pair[lang === 'bn' ? 1 : 0], place = () => lang === 'bn' ? 'bn-BD' : 'en-IN';
    const add = (tag, text, parent, className) => { const n = document.createElement(tag); if (text) n.textContent = text; if (className) n.className = className; parent?.append(n); return n; };
    const num = n => n.toLocaleString(place(), { maximumFractionDigits: 2 }), taka = n => t('BDT ', '৳') + num(n);
    const press = (text, parent, className, run) => { const b = add('button', text, parent, className); b.type = 'button'; b.addEventListener('click', run); return b; };
    const LEVELS = [['Beginner', 'একদম শুরু'], ['Intermediate', 'মাঝামাঝি'], ['Advanced', 'এগিয়ে থাকা']];
    const month = m => new Date(m + '-15T00:00:00Z').toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
    const ERRORS = { bad_numbers: ['Please check the numbers.', 'সংখ্যাগুলো আবার দেখুন।'], bad_words: ['Write the name of the platform and the course.', 'প্ল্যাটফর্ম আর কোর্সের নাম লিখুন।'], bad_link: ['The link must start with https://', 'লিংকটি https:// দিয়ে শুরু হতে হবে।'], bad_code: ['A code has 3 to 24 letters or numbers.', 'কোডে ৩ থেকে ২৪টি ইংরেজি অক্ষর বা সংখ্যা থাকতে হবে।'], already_there: ['This month is already written for this course. Remove it first.', 'এই কোর্সের এই মাসের হিসাব আগেই লেখা আছে। আগে সেটি মুছুন।'], has_joins: ['Learners have joined this course, so it stays for your records. Hide it instead.', 'এই কোর্সে শিক্ষার্থী ভর্তি হয়েছেন, তাই হিসাবের জন্য এটি থাকবে। চাইলে লুকিয়ে রাখুন।'], signed_out: ['You are signed out. Please sign in again.', 'আপনি সাইন আউট হয়ে গেছেন। আবার সাইন ইন করুন।'], failed: ['That did not work. Please try again.', 'কাজটি হয়নি। আবার চেষ্টা করুন।'] };
    async function api(action, body) {
        let r, answer; try { r = await fetch('/api/admin' + (action ? '/' + action : ''), body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : { cache: 'no-store' }); answer = await r.json(); } catch { throw Object.assign(new Error('failed'), { code: 'failed' }); }
        if (!r.ok) throw Object.assign(new Error(answer.code), { code: answer.code }); return answer;
    }
    const wrong = e => pick(ERRORS[e.code] || ERRORS.failed);

    function gate(title, words, action) { const hero = add('section', '', root, 'syllabus-hero'); add('h1', title, hero); add('p', words, hero, 'syllabus-lead'); if (action) press(action[0], hero, 'button button-primary', action[1]).dataset.free = ''; }
    async function load() {
        const me = ++turn, account = typeof SkillAccount === 'undefined' ? null : SkillAccount; frame(); add('p', t('Opening…', 'খোলা হচ্ছে…'), root).setAttribute('role', 'status');
        let who; try { who = account ? await api('me') : null; if (who?.admin) data = await api(); } catch { who = 'down'; } if (me !== turn) return; frame();
        if (who === 'down') return gate(t('The admin page did not open', 'অ্যাডমিন পেজ খোলেনি'), t('The database cannot be reached right now. Please try again in a moment.', 'এখন ডেটাবেজে যাওয়া যাচ্ছে না। একটু পরে আবার চেষ্টা করুন।'), [t('Try again', 'আবার চেষ্টা করুন'), load]);
        if (!who) return gate(t('Accounts are switched off here', 'এখানে অ্যাকাউন্ট বন্ধ আছে'), t('The admin page works on the website, or when the database address is in the .env file.', 'অ্যাডমিন পেজ ওয়েবসাইটে কাজ করে, অথবা .env ফাইলে ডেটাবেজের ঠিকানা থাকলে।'));
        if (!who.signedIn) return gate(t('For the owner of SkillBridge', 'SkillBridge-এর মালিকের জন্য'), t('Sign in with the admin account to open this page.', 'পেজটি খুলতে অ্যাডমিন অ্যাকাউন্ট দিয়ে সাইন ইন করুন।'), [t('Sign in', 'সাইন ইন'), async () => { if (await account.open({ topic: 'open' })) load(); }]);
        if (!who.admin) return gate(t('For the owner of SkillBridge', 'SkillBridge-এর মালিকের জন্য'), t('This account cannot open the admin page.', 'এই অ্যাকাউন্ট দিয়ে অ্যাডমিন পেজ খোলা যায় না।'));
        draw();
    }
    function frame() { document.documentElement.lang = lang; document.title = t('Admin — SkillBridge', 'অ্যাডমিন — SkillBridge'); SkillBridgeNav.setLanguage(lang); document.querySelectorAll('#syllabus-language [data-language]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.language === lang))); root.replaceChildren(); }

    function field(form, text, control, props = {}) { const l = add('label', '', form); add('span', text, l); const c = add(control, '', l); Object.assign(c, props); return c; }
    const option = (select, text, value) => { const o = add('option', text, select); o.value = value; };
    // Sends, shows what went wrong next to the button, or draws the page again with the new sums.
    async function send(action, body, say, where) { say.textContent = ''; try { data = await api(action, body); frame(); draw(); document.getElementById(where)?.scrollIntoView({ block: 'nearest' }); } catch (e) { say.textContent = wrong(e); if (e.code === 'signed_out') load(); } }
    const note = parent => { const p = add('p', '', parent, 'admin-say'); p.setAttribute('role', 'status'); return p; };

    function draw() {
        const hero = add('section', '', root, 'syllabus-hero'); add('p', t('Only you can see this page', 'এই পেজ শুধু আপনিই দেখতে পান'), hero, 'syllabus-kicker'); add('h1', t('Partner courses and our share', 'পার্টনার কোর্স আর আমাদের আয়'), hero);
        add('p', t(`Learners use SkillBridge free. When one joins a partner's course with our code, the partner pays us ${data.percent}% of what the learner paid.`, `শিক্ষার্থীরা SkillBridge ফ্রি ব্যবহার করেন। কেউ আমাদের কোড দিয়ে পার্টনারের কোর্সে ভর্তি হলে, তিনি যত টাকা দিয়েছেন পার্টনার আমাদের তার ${num(data.percent)}% দেবে।`), hero, 'syllabus-lead');
        const stats = add('dl', '', hero, 'syllabus-stats'); for (const [name, value] of [[t('learners joined', 'জন ভর্তি হয়েছেন'), num(data.total.students)], [t('paid to partners', 'শিক্ষার্থীরা দিয়েছেন'), taka(data.total.paid)], [t('our share', 'আমাদের অংশ'), taka(data.total.ours)], [t('partners keep', 'পার্টনারের থাকে'), taka(data.total.partner)]]) { const d = add('div', '', stats); add('dt', name, d); add('dd', value, d); }
        if (!data.courses.length) add('p', t('A plan for the future: no partner has joined yet, so the real sums are zero.', 'এটি ভবিষ্যতের পরিকল্পনা। এখনো কোনো পার্টনার যোগ দেয়নি, তাই আসল হিসাব শূন্য।'), root, 'admin-plan');
        calculator(); courses(); joins();
    }
    function calculator() {
        const box = add('section', '', root, 'panel admin-box'); box.id = 'admin-share'; add('h2', t('Who gets what', 'কে কত পায়'), box); add('p', t('Change a number. The server works out the shares.', 'যেকোনো সংখ্যা বদলে দেখুন। সার্ভার ভাগটি হিসাব করে দেবে।'), box);
        const form = add('form', '', box, 'admin-form'); const price = field(form, t('Course price (BDT)', 'কোর্সের দাম (টাকা)'), 'input', { type: 'number', min: 1, max: 1000000, value: 5000, id: 'share-price' }), discount = field(form, t('Discount with our code (%)', 'আমাদের কোডে ছাড় (%)'), 'input', { type: 'number', min: 0, max: 90, value: 10, id: 'share-discount' }), students = field(form, t('Learners who join', 'কতজন ভর্তি হলেন'), 'input', { type: 'number', min: 1, max: 100000, value: 1, id: 'share-students' });
        const flow = add('div', '', box, 'share-flow'), pays = add('div', '', flow, 'share-pays'), split = add('div', '', flow, 'share-split'), keeps = add('div', '', split, 'share-partner'), ours = add('div', '', split, 'share-ours');
        const cell = (n, name) => { add('span', name, n); return add('strong', '', n); }, out = [cell(pays, t('Learners pay the partner', 'শিক্ষার্থীরা পার্টনারকে দেন')), cell(keeps, t('The partner keeps', 'পার্টনারের থাকে')), cell(ours, t(`SkillBridge gets ${data.percent}%`, `SkillBridge পায় ${num(data.percent)}%`))]; split.style.setProperty('--ours', data.percent);
        const sum = add('p', '', box, 'share-sum'), more = add('p', '', box, 'share-more'), say = note(box); let wait = 0, ask = 0;
        async function work() {
            const mine = ++ask; try { const r = await api('estimate', { price: price.valueAsNumber, discount: discount.valueAsNumber, students: students.valueAsNumber }); if (mine !== ask) return; say.textContent = '';
                out[0].textContent = taka(r.paid); out[1].textContent = taka(r.partner); out[2].textContent = taka(r.ours);
                sum.textContent = `${taka(r.price)} − ${num(r.discount)}% = ${taka(r.paid / r.students)}${r.students > 1 ? ` × ${num(r.students)} = ${taka(r.paid)}` : ''}, ${taka(r.paid)} × ${num(r.percent)}% = ${taka(r.ours)}`;
                more.textContent = t(`Together the learners save ${taka(r.saved)} and pay SkillBridge nothing. Our share would cover one month of the AI tutor for about ${num(r.aiLearners)} learners (planned cost: up to BDT 9 each).`, `শিক্ষার্থীদের মোট ${taka(r.saved)} বাঁচে, আর SkillBridge-কে তাঁদের কিছুই দিতে হয় না। আমাদের অংশ দিয়ে প্রায় ${num(r.aiLearners)} জন শিক্ষার্থীর এক মাসের AI টিউটরের খরচ চলবে (ধরা হয়েছে জনপ্রতি সর্বোচ্চ ৯ টাকা)।`); }
            catch (e) { if (mine === ask) say.textContent = wrong(e); }
        }
        form.addEventListener('submit', e => { e.preventDefault(); work(); }); form.addEventListener('input', () => { clearTimeout(wait); wait = setTimeout(work, 250); }); work();
    }
    function courses() {
        const box = add('section', '', root, 'panel admin-box'); box.id = 'admin-courses'; add('h2', t('Courses', 'কোর্স'), box);
        if (!data.courses.length) add('p', t('The list is empty. A new course stays hidden until you press “Show to learners”.', 'তালিকাটি খালি। নতুন কোর্স যোগ করলে “শিক্ষার্থীদের দেখান” চাপার আগে পর্যন্ত তা লুকানো থাকবে।'), box, 'admin-empty');
        const say = note(box), list = add('ul', '', box, 'admin-list');
        for (const c of data.courses) {
            const li = add('li', '', list), text = add('div', '', li), career = SECTORS.find(s => s.id === c.sector); add('strong', c.title, text); add('span', `${c.platform} · ${career ? pick(career.name) : c.sector} · ${pick(LEVELS[c.level - 1])} · ${c.code}`, text); add('span', t(`${taka(c.price)}, with the code ${taka(c.one.paid)}. Our share ${taka(c.one.ours)} for each learner.`, `দাম ${taka(c.price)}, কোড দিলে ${taka(c.one.paid)}। প্রতি জনে আমাদের অংশ ${taka(c.one.ours)}।`), text);
            const acts = add('div', '', li, 'admin-acts'); press(c.live ? t('Hide', 'লুকান') : t('Show to learners', 'শিক্ষার্থীদের দেখান'), acts, 'button button-secondary', () => send('show', { id: c.id, live: !c.live }, say, 'admin-courses')); sure(acts, t('Remove', 'মুছুন'), () => send('remove', { id: c.id }, say, 'admin-courses'));
        }
        const more = add('details', '', box, 'admin-new'); add('summary', t('Add a course', 'কোর্স যোগ করুন'), more); const form = add('form', '', more, 'admin-form');
        const career = field(form, t('Career', 'ক্যারিয়ার'), 'select', { id: 'course-career' }); for (const s of SECTORS) option(career, pick(s.name), s.id); const level = field(form, t('Level', 'লেভেল'), 'select'); LEVELS.forEach((l, i) => option(level, pick(l), i + 1));
        const platform = field(form, t('Platform', 'প্ল্যাটফর্ম'), 'input', { type: 'text', maxLength: 60, required: true }), title = field(form, t('Course name', 'কোর্সের নাম'), 'input', { type: 'text', maxLength: 140, required: true }), url = field(form, t('Link of the course', 'কোর্সের লিংক'), 'input', { type: 'url', placeholder: 'https://', maxLength: 500, required: true }), price = field(form, t('Full price (BDT)', 'পুরো দাম (টাকা)'), 'input', { type: 'number', min: 1, max: 1000000, required: true }), discount = field(form, t('Discount (%)', 'ছাড় (%)'), 'input', { type: 'number', min: 0, max: 90, value: 10, required: true }), code = field(form, t('Discount code', 'ডিসকাউন্ট কোড'), 'input', { type: 'text', maxLength: 24, required: true });
        const go = add('button', t('Add the course', 'কোর্সটি যোগ করুন'), form, 'button button-primary'); go.type = 'submit'; const bad = note(more);
        form.addEventListener('submit', async e => { e.preventDefault(); go.disabled = true; await send('add', { sector: career.value, level: Number(level.value), platform: platform.value, title: title.value, url: url.value.trim(), price: price.valueAsNumber, discount: discount.valueAsNumber, code: code.value }, bad, 'admin-courses'); go.disabled = false; });
    }
    // Two presses, so nothing disappears by accident.
    function sure(parent, text, run) { const b = press(text, parent, 'button button-secondary', () => { if (b.dataset.sure) return run(); b.dataset.sure = '1'; b.textContent = t('Press again to remove', 'মুছতে আবার চাপুন'); setTimeout(() => { delete b.dataset.sure; b.textContent = text; }, 3500); }); }
    function joins() {
        const box = add('section', '', root, 'panel admin-box'); box.id = 'admin-joins'; add('h2', t('Learners who joined', 'যাঁরা ভর্তি হয়েছেন'), box); if (!data.courses.length) { add('p', t('When a partner reports how many learners used our code in a month, write the number here and the share is added up by itself.', 'মাস শেষে পার্টনার জানাবে কতজন আমাদের কোড ব্যবহার করেছেন। সংখ্যাটি এখানে লিখলে আমাদের অংশ নিজে থেকেই হিসাব হয়ে যাবে।'), box, 'admin-empty'); return; }
        const form = add('form', '', box, 'admin-form'), course = field(form, t('Course', 'কোর্স'), 'select'); for (const c of data.courses) option(course, c.platform + ' · ' + c.title, c.id);
        const when = field(form, t('Month', 'মাস'), 'select'), today = new Date(); for (let i = 0; i < 12; i++) { const m = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth() - i, 1)).toISOString().slice(0, 7); option(when, month(m), m); } const count = field(form, t('Learners', 'কতজন'), 'input', { type: 'number', min: 1, max: 100000, required: true });
        const go = add('button', t('Add to the sums', 'হিসাবে যোগ করুন'), form, 'button button-primary'); go.type = 'submit'; const say = note(box); form.addEventListener('submit', async e => { e.preventDefault(); go.disabled = true; await send('join', { course: course.value, month: when.value, students: count.valueAsNumber }, say, 'admin-joins'); go.disabled = false; });
        const list = add('ul', '', box, 'admin-list'); for (const j of data.joins) { const c = data.courses.find(x => x.id === j.course), li = add('li', '', list), text = add('div', '', li); add('strong', `${month(j.month)} · ${c?.title || ''}`, text); add('span', t(`${num(j.students)} learners paid ${taka(j.paid)}. Our share ${taka(j.ours)}, the partner keeps ${taka(j.partner)}.`, `${num(j.students)} জন দিয়েছেন ${taka(j.paid)}। আমাদের অংশ ${taka(j.ours)}, পার্টনারের থাকে ${taka(j.partner)}।`), text); sure(add('div', '', li, 'admin-acts'), t('Remove', 'মুছুন'), () => send('unjoin', { id: j.id }, say, 'admin-joins')); }
    }
    document.querySelectorAll('#syllabus-language [data-language]').forEach(b => b.addEventListener('click', () => { lang = b.dataset.language; try { localStorage.setItem(LANG_KEY, lang); } catch { /* This page only. */ } if (data) { frame(); draw(); } else load(); }));
    load();
})();
