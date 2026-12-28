// courses.html#<career>: courses of partner platforms for learners who have finished our free lessons and labs.
// The list comes from the server (/api/partners). The owner fills it on the admin page; until then every shelf is empty and says so.
(() => {
    const LANG_KEY = 'skillbridge.cpp.lessonLanguage.v1', root = document.getElementById('courses-content'), calm = matchMedia('(prefers-reduced-motion: reduce)');
    let lang = 'en', turn = 0; try { if (localStorage.getItem(LANG_KEY) === 'bn') lang = 'bn'; } catch { /* Storage blocked: English. */ }
    const t = (en, bn) => lang === 'bn' ? bn : en, pick = pair => pair[lang === 'bn' ? 1 : 0];
    const add = (tag, text, parent, className) => { const n = document.createElement(tag); if (text) n.textContent = text; if (className) n.className = className; parent?.append(n); return n; };
    const link = (text, href, parent, className) => { const a = add('a', text, parent, className); a.href = href; if (/^https:/.test(href)) { a.target = '_blank'; a.rel = 'noopener'; } return a; };
    const taka = n => t('BDT ', '৳') + n.toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-IN');
    const LEVELS = [
        [['Beginner', 'একদম শুরু'], ['You know the basics from our lessons and want more practice.', 'আমাদের পাঠ থেকে মূল বিষয়গুলো জেনেছেন, এখন আরও অনুশীলন চান।']],
        [['Intermediate', 'মাঝামাঝি'], ['You finish small projects and want to build bigger ones.', 'ছোট প্রজেক্ট শেষ করতে পারেন, এখন আরও বড় কিছু বানাতে চান।']],
        [['Advanced', 'এগিয়ে থাকা'], ['You are getting ready for a job or a harder role.', 'চাকরি বা আরও কঠিন কাজের জন্য নিজেকে তৈরি করছেন।']]
    ];
    const lessons = s => s.page || 'sectors.html#' + s.id;

    function choose() {
        document.title = t('Partner courses — SkillBridge', 'পার্টনার কোর্স — SkillBridge');
        const hero = add('section', '', root, 'syllabus-hero'); add('h1', t('Partner courses', 'পার্টনার কোর্স'), hero); add('p', t('Choose a career to see its course shelf.', 'একটি ক্যারিয়ার বেছে নিন, তাহলে তার কোর্সের তাকটি দেখতে পাবেন।'), hero, 'syllabus-lead');
        for (const g of SECTOR_GROUPS) { const list = SECTORS.filter(s => s.group === g.id); if (!list.length) continue; const box = add('section', '', root, 'sector-group'); add('h2', pick(g.title), box); cards(list, add('div', '', box, 'sector-grid')); }
    }
    const cards = (list, grid) => { for (const s of list) { const a = link('', '#' + s.id, grid, 'sector-card'); add('strong', pick(s.name), a); add('span', pick(s.line), a, 'sector-line'); } };

    // Three stops on one road. The light stands where this page is; pointing at a stop calls it there.
    function way(s) {
        const box = add('section', '', root, 'course-way'); box.setAttribute('aria-label', t('Where a course fits', 'কোর্স কখন কাজে লাগে'));
        const list = add('ol', '', box); list.style.setProperty('--at', 2);
        const stops = [
            [t('Learn here, free', 'এখানে ফ্রি শিখুন'), t('Lessons, labs and the AI tutor', 'পাঠ, ল্যাব আর AI টিউটর'), lessons(s)],
            [t('See what is missing', 'কী বাকি আছে দেখুন'), t('The skills check shows your level', 'দক্ষতা যাচাই করলে আপনার লেভেল জানতে পারবেন'), 'sector-plan.html#' + s.id],
            [t('Go deeper', 'আরও গভীরে যান'), t('A course that fits that level', 'সেই লেভেলের সঙ্গে মানানসই একটি কোর্স'), null]
        ];
        stops.forEach(([name, what, href], i) => { const li = add('li', '', list), on = href ? link('', href, li) : add('span', '', li); if (!href) on.setAttribute('aria-current', 'step'); add('strong', name, on); add('span', what, on); for (const e of ['pointerenter', 'focusin']) li.addEventListener(e, () => list.style.setProperty('--at', i)); });
        for (const e of ['pointerleave', 'focusout']) list.addEventListener(e, () => list.style.setProperty('--at', 2));
    }

    function course(c, bay) {
        const card = add('article', '', bay, 'course-ticket'); add('small', c.platform, card); add('h4', c.title, card);
        const price = add('p', '', card, 'course-price'); if (c.pay < c.price) { add('s', taka(c.price), price).setAttribute('aria-label', t('Full price ', 'পুরো দাম ') + taka(c.price)); } add('strong', taka(c.pay), price); add('span', t('Paid', 'টাকা লাগে'), price, 'syllabus-tag tag-paid');
        const code = add('button', c.code, card, 'course-code'); code.type = 'button'; code.dataset.free = ''; code.setAttribute('aria-label', t('Copy the discount code ', 'ডিসকাউন্ট কোডটি কপি করুন: ') + c.code);
        code.addEventListener('click', async () => { try { await navigator.clipboard.writeText(c.code); code.dataset.done = t('Copied', 'কপি হয়েছে'); } catch { code.dataset.done = t('Copy it by hand', 'কোডটি নিজে কপি করুন'); } setTimeout(() => delete code.dataset.done, 1800); });
        link(t('Open the course', 'কোর্সটি খুলুন'), c.url, card, 'button button-primary');
    }
    async function shelf(s, me) {
        const box = add('section', '', root, 'course-shelf'); add('h2', t('The course shelf', 'কোর্সের তাক'), box);
        const say = add('p', t('Looking for courses…', 'কোর্স খোঁজা হচ্ছে…'), box, 'course-say'); say.setAttribute('role', 'status');
        const row = add('div', '', box, 'course-bays'); row.dataset.state = 'loading';
        const bays = LEVELS.map(([name, who]) => { const bay = add('div', '', row, 'course-bay'); add('h3', pick(name), bay); add('p', pick(who), bay); const place = add('div', '', bay, 'course-place'); return place; });
        let list = null; try { const r = await fetch('/api/partners?career=' + s.id); if (r.ok) list = (await r.json()).courses; } catch { /* said below */ }
        if (me !== turn) return; row.dataset.state = list?.length ? 'full' : 'empty';
        say.textContent = !list ? t('The courses could not be loaded. Check your internet and open the page again.', 'কোর্সগুলো আনা যায়নি। ইন্টারনেট ঠিক আছে কি না দেখে পেজটি আবার খুলুন।')
            : list.length ? t('Prices and codes come from the platforms. Look at the page of the course before you pay.', 'দাম আর কোডগুলো প্ল্যাটফর্মগুলোর দেওয়া। টাকা দেওয়ার আগে কোর্সের পেজটি একবার দেখে নিন।')
            : t('This shelf is ready, but still empty. No partner platform has joined yet.', 'তাকটি তৈরি, তবে এখনো খালি। কোনো পার্টনার প্ল্যাটফর্ম এখনো যোগ দেয়নি।');
        bays.forEach((place, i) => { const here = (list || []).filter(c => c.level === i + 1); here.forEach(c => course(c, place)); if (!here.length) { place.classList.add('is-empty'); add('span', t('No course yet', 'এখনো কোনো কোর্স নেই'), place); } });
        if (list && !list.length) ticket(box);
    }
    // What a course will look like, without inventing one.
    function ticket(before) {
        const box = add('section', '', null, 'course-sample'); before.after(box); const words = add('div', '', box); add('h2', t('What you will see for every course', 'প্রতিটি কোর্সে যা যা দেখবেন'), words);
        const ul = add('ul', '', words); [t('The platform and the name of the course', 'কোন প্ল্যাটফর্মের কোর্স, আর কোর্সটির নাম'), t('The full price, and the lower price with our code', 'পুরো দাম, আর আমাদের কোড দিলে কমে কত হয়'), t('The discount code, ready to copy', 'ডিসকাউন্ট কোড, এক চাপেই কপি করা যায়')].forEach((x, i) => { const li = add('li', x, ul); for (const [e, on] of [['pointerenter', true], ['pointerleave', false]]) li.addEventListener(e, () => blank.children[i].classList.toggle('is-lit', on)); });
        const blank = add('div', '', box, 'course-ticket is-blank'); blank.setAttribute('aria-hidden', 'true'); for (const [name, wide] of [[t('Platform and course', 'প্ল্যাটফর্ম ও কোর্স'), 82], [t('Price with the code', 'কোড দিলে দাম'), 56], [t('Discount code', 'ডিসকাউন্ট কোড'), 68]]) { const d = add('div', '', blank); add('small', name, d); add('i', '', d).style.width = wide + '%'; }
    }
    function promise() {
        const box = add('section', '', root, 'course-promise'); add('h2', t('Fair for you', 'আপনার জন্য যা একই থাকবে'), box); const dl = add('dl', '', box);
        for (const [a, b] of [[t('SkillBridge stays free', 'SkillBridge ফ্রি থাকবে'), t('The lessons, labs, skills check and AI tutor cost nothing, whether you take a course or not.', 'কোর্স করুন বা না করুন, পাঠ, ল্যাব, দক্ষতা যাচাই আর AI টিউটরের জন্য কোনো টাকা লাগবে না।')], [t('You pay the platform, never us', 'টাকা দেবেন প্ল্যাটফর্মকে, আমাদের নয়'), t('When you join with our code, the platform gives SkillBridge a part of its own income. It adds nothing to your price.', 'আমাদের কোড দিয়ে ভর্তি হলে প্ল্যাটফর্ম তার নিজের আয় থেকে SkillBridge-কে একটি অংশ দেবে। এতে আপনার খরচ একটুও বাড়বে না।')], [t('Free links stay too', 'ফ্রি লিংকগুলোও থাকবে'), t('Every module still lists good free places to practise, and paid ones are always marked.', 'প্রতিটি মডিউলে অনুশীলনের ভালো ফ্রি সাইটগুলো থাকবে, আর টাকা লাগলে তা পাশেই লেখা থাকবে।')]]) { const d = add('div', '', dl); add('dt', a, d); add('dd', b, d); }
    }
    function draw() {
        const me = ++turn, s = SECTORS.find(x => x.id === decodeURIComponent(location.hash.slice(1)).split('/')[0]);
        document.documentElement.lang = lang; SkillBridgeNav.setLanguage(lang); document.querySelectorAll('#syllabus-language [data-language]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.language === lang))); root.replaceChildren();
        if (!s) return choose();
        document.title = pick(s.name) + t(': partner courses — SkillBridge', ': পার্টনার কোর্স — SkillBridge');
        link(t('← Lessons and labs of this career', '← এই ক্যারিয়ারের পাঠ ও ল্যাব'), lessons(s), root, 'sector-back');
        const hero = add('section', '', root, 'syllabus-hero course-hero'); add('p', pick(s.name), hero, 'syllabus-kicker'); add('h1', t('Go deeper with a partner course', 'পার্টনার কোর্সে আরও গভীরভাবে শিখুন'), hero);
        add('p', t('Good courses are scattered over many websites, and it is hard to know which one fits you. Here they will stand together, sorted by the level you have reached.', 'ভালো কোর্সগুলো নানা ওয়েবসাইটে ছড়িয়ে আছে, তাই কোনটি আপনার জন্য ঠিক, তা বোঝা কঠিন। এখানে সেগুলো একসঙ্গে থাকবে, আপনার লেভেল অনুযায়ী সাজানো।'), hero, 'syllabus-lead');
        way(s); shelf(s, me); promise();
        const near = SECTORS.filter(x => x.group === s.group && x.id !== s.id), others = [...near, ...SECTORS.filter(x => x.group !== s.group)].slice(0, 3), more = add('section', '', root, 'sector-group'); add('h2', t('Shelves of other careers', 'অন্য ক্যারিয়ারের তাক'), more); cards(others, add('div', '', more, 'sector-grid'));
    }
    // From one career to another: the card that was chosen grows into the top of the new page.
    let chosen = null; root.addEventListener('click', e => { chosen = e.target.closest('.sector-card'); });
    function move() {
        const go = () => { draw(); scrollTo({ top: 0, behavior: 'instant' }); }, card = chosen; chosen = null; if (calm.matches || !document.startViewTransition || document.hidden) return go();
        const old = root.querySelector('.course-hero'); if (card?.isConnected) { if (old) old.style.viewTransitionName = 'none'; card.style.viewTransitionName = 'partner-courses'; } document.startViewTransition(go);
    }
    document.querySelectorAll('#syllabus-language [data-language]').forEach(b => b.addEventListener('click', () => { lang = b.dataset.language; try { localStorage.setItem(LANG_KEY, lang); } catch { /* This page only. */ } draw(); }));
    addEventListener('hashchange', move); draw();
})();
