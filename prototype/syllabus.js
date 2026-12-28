// Syllabus page: shows careers/se-syllabus.js in English or Bangla. No AI call and no new saved data:
// it reads lesson progress and shares the existing lesson-language preference.
(() => {
    const LANG_KEY = 'skillbridge.cpp.lessonLanguage.v1', S = SE_SYLLABUS;
    let lang = 'en';
    try { if (localStorage.getItem(LANG_KEY) === 'bn') lang = 'bn'; } catch { /* Storage blocked: English. */ }
    const root = document.getElementById('syllabus-content');
    const pick = pair => pair[lang === 'bn' ? 1 : 0];
    const t = (en, bn) => lang === 'bn' ? bn : en;
    const num = n => lang === 'bn' ? n.toLocaleString('bn-BD') : String(n);
    function add(tag, text, parent, className) {
        const el = document.createElement(tag);
        if (text !== undefined) el.textContent = text;
        if (className) el.className = className;
        parent.append(el);
        return el;
    }
    function link(text, href, parent, className) {
        const a = add('a', text, parent, className); a.href = href;
        if (/^https:/.test(href)) { a.target = '_blank'; a.rel = 'noopener'; }
        return a;
    }
    function bar(value, max, label, parent) {
        const track = add('span', undefined, parent, 'syllabus-bar'); track.setAttribute('role', 'img'); track.setAttribute('aria-label', label);
        add('span', undefined, track).style.width = (max ? 100 * value / max : 0) + '%';
    }
    // Core lessons have English titles only, except these short Bangla names.
    const coreBn = { cpp_basics: 'Value, reference ও function parameter', dsa: 'Binary search', debugging: 'Array/vector-এর সীমা ও debugging', git: 'Git commit-এর শুরুর বিষয়' };
    const lessonTitle = id => { const l = cppLessonContent(id); return lang === 'bn' ? l.bn?.title || coreBn[id] || l.title : l.title; };
    const lessonURL = id => 'cpp-lesson.html?skill=' + id;
    const passed = (progress, id) => Boolean(progress[id]?.check?.passed);
    const weeksText = n => t(`${n} ${n === 1 ? 'week' : 'weeks'}`, `${num(n)} সপ্তাহ`);
    const access = key => ({ free: t('Free', 'বিনামূল্যে'), open: t('Open to read online', 'অনলাইনে পড়া যায়'), signin: t('Account needed', 'অ্যাকাউন্ট লাগে'), paid: t('Paid', 'টাকা লাগে') })[key];
    const bdTotal = S.postings.filter(p => p.market === 'BD').length, intlTotal = S.postings.length - bdTotal;
    const moduleById = id => S.modules.find(m => m.id === id);
    const lessonOrder = S.modules.flatMap(m => m.lessons);

    function hero(progress, warning) {
        const box = add('section', undefined, root, 'syllabus-hero');
        add('p', t('BUET + University of Dhaka + the best online courses', 'BUET + ঢাকা বিশ্ববিদ্যালয় + সেরা অনলাইন কোর্স'), box, 'syllabus-kicker');
        add('h1', t('Software Engineer syllabus', 'সফটওয়্যার ইঞ্জিনিয়ারের সিলেবাস'), box);
        add('p', t('One clear path from your first line of code to your first interview. Each module gives you lessons, one course we picked for you, and real practice.',
            'প্রথম কোড লেখা থেকে প্রথম ইন্টারভিউ পর্যন্ত একটি সোজা পথ। প্রতিটি মডিউলে আছে পাঠ, আপনার জন্য আমাদের বেছে নেওয়া একটি কোর্স, আর হাতে-কলমে অনুশীলন।'), box, 'syllabus-lead');
        const done = lessonOrder.filter(id => passed(progress, id)).length, next = lessonOrder.find(id => !passed(progress, id));
        const status = add('div', undefined, box, 'syllabus-progress');
        const label = t(`${done} of ${lessonOrder.length} lessons completed`, `${num(lessonOrder.length)}টির মধ্যে ${num(done)}টি পাঠ শেষ`);
        add('strong', label, status); bar(done, lessonOrder.length, label, status);
        if (warning) add('p', warning, box, 'syllabus-warning').setAttribute('role', 'status');
        const actions = add('div', undefined, box, 'syllabus-actions');
        if (next) { const a = link((done ? t('Next lesson: ', 'পরের পাঠ: ') : t('Start: ', 'শুরু করুন: ')) + lessonTitle(next), lessonURL(next), actions, 'button button-primary'); a.id = 'syllabus-next'; }
        link(t('Check my level: 16 essential skills', 'আমার লেভেল দেখি: ১৬টি দরকারি দক্ষতা'), 'sector-plan.html#software-engineer', actions, 'button button-secondary').id = 'syllabus-check';
        link(t('See the sources', 'তথ্য কোথা থেকে নেওয়া, দেখুন'), '#sources', actions, 'button button-secondary');
        const stats = add('dl', undefined, box, 'syllabus-stats'), weeks = S.modules.reduce((sum, m) => sum + m.weeks, 0);
        for (const [value, name] of [[S.modules.length, t('modules', 'মডিউল')], [lessonOrder.length, t('lessons', 'lesson')], [Object.keys(S.courses).length, t('courses and guides', 'কোর্স ও গাইড')], [weeks, t('weeks at 8 hours a week', 'সপ্তাহ লাগবে, সপ্তাহে ৮ ঘণ্টা করে পড়লে')]]) {
            const item = add('div', undefined, stats); add('dt', name, item); add('dd', num(value), item);
        }
    }

    function lessonList(m, progress, parent) {
        const box = add('section', undefined, parent, 'syllabus-learn');
        add('h4', t('1. Learn here', '১. এখানে শিখুন'), box);
        const list = add('ol', undefined, box);
        for (const id of m.lessons) {
            const ok = passed(progress, id), a = link('', lessonURL(id), add('li', undefined, list), ok ? 'is-done' : '');
            add('span', ok ? '✓' : '', a, 'syllabus-tick').setAttribute('aria-hidden', 'true');
            add('span', lessonTitle(id) + (ok ? t(' (completed)', ' (শেষ)') : ''), a);
        }
    }
    function coursePicks(m, parent) {
        const box = add('section', undefined, parent, 'syllabus-pick'), best = m.courses[0], c = S.courses[best.key];
        add('h4', t('2. Go deeper with our pick', '২. আমাদের বেছে নেওয়া কোর্সে আরও শিখুন'), box);
        link(c.name, c.url, box, 'syllabus-course');
        const by = add('p', c.by, box, 'syllabus-by'); add('span', access(c.access), by, 'syllabus-tag tag-' + c.access);
        add('p', t('Study: ', 'যা পড়বেন: ') + pick(best.part), box);
        add('p', pick(m.pick), box, 'syllabus-reason');
        add('p', t('Beyond our lessons: ', 'আমাদের পাঠে যা নেই: ') + pick(m.deeper), box, 'syllabus-reason');
    }
    function otherCourses(m, parent) {
        if (m.courses.length < 2) return;
        add('h4', t('Other good choices', 'আরও কিছু ভালো কোর্স'), parent);
        const list = add('ul', undefined, parent, 'syllabus-others');
        for (const { key, part } of m.courses.slice(1)) {
            const c = S.courses[key], li = add('li', undefined, list);
            link(c.name, c.url, li); li.append(' '); add('span', access(c.access), li, 'syllabus-tag tag-' + c.access);
            add('span', c.by + '. ' + pick(part), li, 'syllabus-part');
        }
    }
    function universities(m, parent) {
        const box = add('section', undefined, parent);
        add('h4', t('What universities teach', 'বিশ্ববিদ্যালয়ে যা পড়ানো হয়'), box);
        const list = add('ul', undefined, box, 'syllabus-uni');
        for (const [key, source] of Object.entries(S.bdSources)) {
            const li = add('li', undefined, list); link(source.name, source.url, li);
            add('span', m.bd[key] ? m.bd[key].join('; ') : t('We found no course title for this.', 'এ বিষয়ে কোনো কোর্সের নাম আমরা পাইনি।'), li);
            if (key === 'buet' && m.buetTopics) add('span', t('Topics: ', 'যা যা আছে: ') + pick(m.buetTopics) + t('.', '।'), li, 'syllabus-part');
        }
        const li = add('li', undefined, list); link(t('International guideline CS2023', 'আন্তর্জাতিক গাইডলাইন CS2023'), S.guidelines.cs2023.url, li); add('span', m.cs2023, li);
    }
    function evidence(m, parent) {
        const box = add('section', undefined, parent), jobs = S.jobCount(m), talks = S.interviewCount(m);
        add('h4', t('How often it came up', 'কতবার এই বিষয়টি পাওয়া গেছে'), box);
        const list = add('ul', undefined, box, 'syllabus-evidence');
        const row = (name, value, max) => {
            const li = add('li', undefined, list), label = t(`${value} of ${max}`, `${num(max)}টির মধ্যে ${num(value)}টি`);
            add('span', name, li); add('strong', label, li); bar(value, max, name + ': ' + label, li);
        };
        if (jobs) { row(t('Job posts, Bangladesh', 'চাকরির বিজ্ঞাপন, বাংলাদেশ'), jobs.bd, bdTotal); row(t('Job posts, other countries', 'চাকরির বিজ্ঞাপন, অন্য দেশ'), jobs.intl, intlTotal); }
        if (talks !== null) row(t('Interview stories', 'ইন্টারভিউয়ের অভিজ্ঞতা'), talks, S.interviews.length);
        const missing = [!jobs && t('job posts', 'চাকরির বিজ্ঞাপনে'), talks === null && t('interview stories', 'ইন্টারভিউয়ের অভিজ্ঞতায়')].filter(Boolean);
        if (missing.length) add('p', t(`We did not count this topic in ${missing.join(' or ')}.`, `${missing.join(' ও ')} এই বিষয়টি আমরা গুনে দেখিনি।`), box, 'syllabus-part');
    }
    function moduleCard(m, index, progress, parent) {
        const card = add('details', undefined, parent, 'syllabus-module'); card.id = 'module-' + m.id;
        const summary = add('summary', undefined, card), done = m.lessons.filter(id => passed(progress, id)).length, all = m.lessons.length;
        add('span', done === all ? '✓' : num(index + 1), summary, 'syllabus-number' + (done === all ? ' is-done' : ''));
        const head = add('span', undefined, summary, 'syllabus-head');
        add('strong', pick(m.title), head);
        const label = t(`${done} of ${all} ${all === 1 ? 'lesson' : 'lessons'} completed`, `${num(all)}টির মধ্যে ${num(done)}টি পাঠ শেষ`);
        add('span', t('About ', 'প্রায় ') + weeksText(m.weeks) + ' · ' + label, head, 'syllabus-meta');
        bar(done, all, label, head);
        add('span', '+', summary, 'syllabus-expand').setAttribute('aria-hidden', 'true');
        const body = add('div', undefined, card, 'syllabus-body');
        add('p', pick(m.why), body, 'syllabus-why');
        add('h4', t('You will be able to', 'শেষে আপনি যা পারবেন'), body);
        const outcomes = add('ul', undefined, body, 'syllabus-outcomes'); m.outcomes.forEach(o => add('li', pick(o), outcomes));
        const main = add('div', undefined, body, 'syllabus-columns'); lessonList(m, progress, main); coursePicks(m, main);
        otherCourses(m, body);
        const facts = add('div', undefined, body, 'syllabus-columns'); universities(m, facts); evidence(m, facts);
        add('h4', t('3. Practise interview questions', '৩. ইন্টারভিউয়ের প্রশ্ন অনুশীলন করুন'), body);
        add('p', t('Answer aloud first, then open the answer.', 'আগে জোরে জোরে উত্তর দিন, তারপর উত্তরটি খুলে দেখুন।'), body, 'syllabus-part');
        for (const { q, a } of m.questions) {
            const item = add('details', undefined, body, 'syllabus-question');
            add('summary', pick(q), item); add('p', pick(a), item);
        }
    }
    function stages(progress) {
        const nav = add('nav', undefined, root, 'syllabus-stages'); nav.setAttribute('aria-label', t('Stages', 'ধাপ'));
        S.stages.forEach((stage, i) => {
            const a = link('', '#stage-' + stage.id, nav);
            add('span', t('Stage ', 'ধাপ ') + num(i + 1), a); add('strong', pick(stage.title), a);
        });
        const toggle = add('button', '', add('div', undefined, root, 'syllabus-toolbar'), 'button button-secondary'); toggle.type = 'button'; toggle.id = 'syllabus-toggle';
        const cards = () => [...root.querySelectorAll('.syllabus-module')], allOpen = () => cards().every(d => d.open);
        const name = () => { toggle.textContent = allOpen() ? t('Close all modules', 'সব মডিউল বন্ধ করুন') : t('Open all modules', 'সব মডিউল খুলুন'); };
        toggle.addEventListener('click', () => { const open = !allOpen(); cards().forEach(d => { d.open = open; }); name(); });
        let index = 0;
        S.stages.forEach((stage, i) => {
            const section = add('section', undefined, root, 'syllabus-stage'); section.id = 'stage-' + stage.id;
            const modules = stage.modules.map(moduleById), head = add('div', undefined, section, 'syllabus-stage-head');
            add('span', t('Stage ', 'ধাপ ') + num(i + 1), head); add('h2', pick(stage.title), head);
            add('span', t('About ', 'প্রায় ') + weeksText(modules.reduce((sum, m) => sum + m.weeks, 0)), head);
            modules.forEach(m => moduleCard(m, index++, progress, section));
        });
        cards().forEach(d => d.addEventListener('toggle', name));
        return name;
    }
    function sources() {
        const box = add('section', undefined, root, 'panel syllabus-sources'); box.id = 'sources';
        add('h2', t('Where this syllabus comes from', 'এই সিলেবাস কোথা থেকে এসেছে'), box);
        const reviewed = S.postings.filter(p => p.reviewed).length, courses = Object.values(S.courses);
        add('p', t(`We read the CSE course lists of BUET and the University of Dhaka, the outlines of ${courses.length} online courses and guides, one international guideline, ${S.postings.length} public job posts and ${S.interviews.length} public interview stories. We then grouped the shared topics into ${S.modules.length} modules. Sources were last checked on 23 December 2026.`,
            `আমরা BUET ও ঢাকা বিশ্ববিদ্যালয়ের CSE কোর্সের তালিকা, ${num(courses.length)}টি অনলাইন কোর্স ও গাইডের বিষয়গুলো, একটি আন্তর্জাতিক গাইডলাইন, ${num(S.postings.length)}টি চাকরির বিজ্ঞাপন আর ${num(S.interviews.length)}টি ইন্টারভিউয়ের অভিজ্ঞতা পড়েছি। তারপর যেসব বিষয় বারবার এসেছে, সেগুলো ${num(S.modules.length)}টি মডিউলে সাজিয়েছি। এগুলো শেষবার দেখা হয়েছে ২৩ ডিসেম্বর ২০২৬-এ।`), box);
        add('p', t('Our course picks are our own opinion. We compared outlines, price and level; we did not finish every course. “Free” means the course page says the course or its material is free, and a certificate may still cost money. Prices change, so check the page first.',
            'কোন কোর্স ভালো, তা আমাদের নিজেদের মত। কোর্সে কী আছে, দাম কত আর কোন লেভেলের, তা আমরা মিলিয়ে দেখেছি। তবে প্রতিটি কোর্স শেষ করে দেখিনি। “ফ্রি” মানে কোর্সের পাতায় লেখা আছে যে কোর্সটি বা এর পড়ার জিনিস ফ্রি। সার্টিফিকেট নিতে তবু টাকা লাগতে পারে। দাম বদলায়, তাই আগে কোর্সের পাতাটি দেখে নিন।'), box);
        add('p', t(`The job posts and stories are a small sample, not the whole job market. Skill labels on job posts were made with AI help, and our project lead checked ${reviewed} of the ${S.postings.length} posts. Nine of the ten interview stories come from one blog. The syllabus is aligned to public course outlines. No university or company has certified or endorsed it. The practice questions are our own, and the weeks are our estimate.`,
            `এই চাকরির বিজ্ঞাপন ও অভিজ্ঞতাগুলো সংখ্যায় অল্প। এগুলো দিয়ে পুরো চাকরির বাজার বোঝা যায় না। বিজ্ঞাপনে কোন দক্ষতা চাওয়া হয়েছে, তা AI-এর সাহায্যে চিহ্নিত করা। ${num(S.postings.length)}টির মধ্যে ${num(reviewed)}টি আমাদের প্রজেক্ট লিড নিজে মিলিয়ে দেখেছেন। দশটি ইন্টারভিউয়ের অভিজ্ঞতার নয়টিই একটি ব্লগ থেকে নেওয়া। সবার জন্য খোলা কোর্স তালিকার সঙ্গে মিলিয়ে সিলেবাসটি সাজানো। কোনো বিশ্ববিদ্যালয় বা কোম্পানি এটিকে সনদ বা অনুমোদন দেয়নি। অনুশীলনের প্রশ্নগুলো আমাদের নিজেদের, আর কত সপ্তাহ লাগবে সেটিও আমাদের আন্দাজ।`), box);
        const group = (title, rows) => {
            const d = add('details', undefined, box); add('summary', title, d);
            const list = add('ul', undefined, d);
            for (const [name, url, extra] of rows) { const li = add('li', undefined, list); link(name, url, li); if (extra) li.append(' · ' + extra); }
        };
        group(t('Universities and guideline', 'বিশ্ববিদ্যালয় ও গাইডলাইন'), [...Object.values(S.bdSources).map(s => [s.name + ', ' + s.programme, s.url, pick(s.note)]), [S.guidelines.cs2023.name, S.guidelines.cs2023.url, pick(S.guidelines.cs2023.note)]]);
        group(t('Online courses and guides', 'অনলাইন কোর্স ও গাইড'), courses.map(c => [c.name, c.url, c.by + ' · ' + access(c.access)]));
        group(t('Interview stories', 'ইন্টারভিউয়ের অভিজ্ঞতা'), S.interviews.map(i => [i.company + ', ' + i.role, i.url, t('published ' + i.year, 'প্রকাশের তারিখ ' + i.year.toLocaleString('bn-BD', { useGrouping: false }))]));
        group(t('Job posts (some have closed since)', 'চাকরির বিজ্ঞাপন (কিছু এর মধ্যে বন্ধ হয়ে গেছে)'), S.postings.map(p => [p.employer + ', ' + p.title, p.url, p.market === 'BD' ? t('Bangladesh', 'বাংলাদেশ') : t('other country', 'অন্য দেশ')]));
    }
    function render() {
        const open = new Set([...root.querySelectorAll('.syllabus-module[open]')].map(d => d.id));
        root.replaceChildren();
        document.documentElement.lang = lang;
        document.title = t('Software Engineer syllabus — SkillBridge', 'সফটওয়্যার ইঞ্জিনিয়ারের সিলেবাস — SkillBridge');
        document.querySelectorAll('#syllabus-language [data-language]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.language === lang)));
        SkillBridgeNav.setLanguage(lang);
        let progress = {}, warning = '';
        try { progress = readCppLearning(); } catch { warning = t('Your saved lesson progress could not be read. Nothing was changed.', 'সংরক্ষিত অগ্রগতি পড়া যায়নি। কিছুই বদলানো হয়নি।'); }
        hero(progress, warning);
        const nameToggle = stages(progress);
        root.querySelectorAll('.syllabus-module').forEach(d => { d.open = open.has(d.id); });
        nameToggle();
        PartnerDoor.add(root, 'software-engineer', lang === 'bn');
        sources();
    }
    // A link such as syllabus.html#module-databases opens that module.
    function openTarget() { const el = document.getElementById(location.hash.slice(1)); if (el?.matches('.syllabus-module')) el.open = true; if (el && root.contains(el)) el.scrollIntoView(); }
    document.querySelectorAll('#syllabus-language [data-language]').forEach(b => b.addEventListener('click', () => {
        lang = b.dataset.language; try { localStorage.setItem(LANG_KEY, lang); } catch { /* Keep the choice for this page only. */ } render();
    }));
    window.addEventListener('hashchange', openTarget);
    window.addEventListener('pageshow', event => { if (event.persisted) render(); });
    render(); openTarget();
})();
