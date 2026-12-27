// Sector pages: sectors.html shows every sector, sectors.html#<sector> shows one with its modules and labs.
// No AI call. Progress is saved in this browser only (skillbridge.sectors.v1).
(() => {
    const LANG_KEY = 'skillbridge.cpp.lessonLanguage.v1', root = document.getElementById('sectors-content');
    let lang = 'en', search = '', shown = 0;
    try { if (localStorage.getItem(LANG_KEY) === 'bn') lang = 'bn'; } catch { /* Storage blocked: English. */ }
    const pick = pair => typeof pair === 'string' ? pair : pair[lang === 'bn' ? 1 : 0], t = (en, bn) => lang === 'bn' ? bn : en;
    const num = n => lang === 'bn' ? n.toLocaleString('bn-BD') : String(n);
    function add(tag, text, parent, className) { const el = document.createElement(tag); if (text !== undefined && text !== '') el.textContent = text; if (className) el.className = className; parent?.append(el); return el; }
    function link(text, href, parent, className) { const a = add('a', text, parent, className); a.href = href; if (/^https?:/.test(href)) { a.target = '_blank'; a.rel = 'noopener'; } return a; }
    function bar(value, max, label, parent) { const track = add('span', '', parent, 'syllabus-bar'); track.setAttribute('role', 'img'); track.setAttribute('aria-label', label); add('span', '', track).style.width = (max ? 100 * value / max : 0) + '%'; }
    const ACCESS = { free: ['Free', 'বিনামূল্যে'], account: ['Free with an account', 'Account খুললে বিনামূল্যে'], mixed: ['Partly free, partly paid', 'কিছু বিনামূল্যে, কিছু টাকায়'], paid: ['Paid', 'টাকা লাগে'] };
    const KIND = { course: ['Course', 'কোর্স'], lab: ['Practice', 'অনুশীলন'], book: ['Book', 'বই'], docs: ['Guide', 'গাইড'], tool: ['Tool', 'টুল'], cert: ['Certificate', 'সার্টিফিকেট'], video: ['Video', 'ভিডিও'] };
    const tag = (access, parent) => add('span', pick(ACCESS[access]), parent, 'syllabus-tag tag-' + access);
    let warning = '';
    function progress() { try { warning = ''; return SkillSectors.progress(); } catch { warning = t('Your saved progress could not be read. Nothing was changed.', 'আপনার সেভ করা অগ্রগতি পড়া যায়নি। কিছুই বদলানো হয়নি।'); return { lessons: {}, labs: {}, modules: {} }; } }
    const labsDone = (id, p) => Object.keys(p.labs).filter(k => k.startsWith(id + '/')).length;

    function list() {
        document.title = t('Career sectors and labs — SkillBridge', 'ক্যারিয়ার সেক্টর ও ল্যাব — SkillBridge');
        const p = progress(), totals = SECTORS.reduce((s, x) => ({ lessons: s.lessons + (x.lessons || 0), labs: s.labs + (x.labs || 0), modules: s.modules + (x.modules || 0) }), { lessons: 0, labs: 0, modules: 0 });
        const hero = add('section', '', root, 'syllabus-hero');
        add('h1', t('Choose what you want to be good at', 'কোন কাজে ভালো হতে চান, বেছে নিন'), hero);
        add('p', t('Learn with short lessons and small labs that you do right here, and follow links to good practice sites. Free ones come first, and paid ones say so.', 'এখানে আছে ছোট ছোট পাঠ আর হাতে-কলমে ল্যাব, আর অনুশীলনের সেরা সাইটগুলোর লিংক। ফ্রি সাইটগুলো আগে আছে। টাকা লাগলে তা লেখা আছে।'), hero, 'syllabus-lead');
        if (warning) add('p', warning, hero, 'syllabus-warning').setAttribute('role', 'status');
        const stats = add('dl', '', hero, 'syllabus-stats sector-stats');
        for (const [value, name] of [[SECTORS.length, t('sectors', 'সেক্টর')], [totals.modules, t('modules', 'মডিউল')], [totals.lessons, t('lessons', 'পাঠ')], [totals.labs, t('hands-on labs', 'নিজে করার ল্যাব')]]) { const d = add('div', '', stats); add('dt', name, d); add('dd', num(value), d); }
        const label = add('label', t('Search sectors', 'সেক্টর খুঁজুন'), root, 'sector-search'), input = add('input', '', label); input.type = 'search'; input.value = search; input.placeholder = t('For example: security, design, AI', 'যেমন: security, design, AI');
        const box = add('div', '', root), empty = add('p', '', root); empty.setAttribute('role', 'status');
        function cards() {
            box.replaceChildren(); const q = search.trim().toLowerCase(); let count = 0;
            for (const group of SECTOR_GROUPS) {
                const hit = SECTORS.filter(s => s.group === group.id && (!q || [...s.name, ...s.line, ...group.title, s.id].join(' ').toLowerCase().includes(q)));
                if (!hit.length) continue;
                count += hit.length;
                const section = add('section', '', box, 'sector-group'); add('h2', pick(group.title), section);
                const grid = add('div', '', section, 'sector-grid');
                for (const s of hit) {
                    const a = link('', s.page || '#' + s.id, grid, 'sector-card'), done = labsDone(s.id, p);
                    add('strong', pick(s.name), a); add('span', pick(s.line), a, 'sector-line');
                    add('span', t(`${s.modules} modules`, `${num(s.modules)}টি মডিউল`) + ' · ' + SkillSectors.holds(s, lang === 'bn') + (s.days ? t(` · ${s.days} study days`, ` · পড়তে ${num(s.days)} দিন`) : ''), a, 'sector-count');
                    if (done && !s.page) { const text = t(`${done} of ${s.labs} labs finished`, `${num(s.labs)}টির মধ্যে ${num(done)}টি ল্যাব শেষ`); bar(done, s.labs, text, a); }
                }
            }
            empty.textContent = count ? '' : t('No sector matches. Try a shorter word.', 'এই নামে কোনো সেক্টর পাওয়া যায়নি। ছোট কোনো শব্দ দিয়ে খুঁজুন।');
        }
        input.addEventListener('input', () => { search = input.value; cards(); }); cards();
    }

    function labCard(sector, id, p, parent) {
        const lab = sector.labs.find(l => l.id === id), key = sector.id + '/' + id, done = Boolean(p.labs[key]);
        const a = link('', 'lab.html#' + key, parent, 'sector-lab' + (done ? ' is-done' : ''));
        add('span', done ? '✓' : '▶', a, 'sector-lab-mark').setAttribute('aria-hidden', 'true');
        const text = add('span', '', a); add('strong', pick(lab.title), text);
        add('span', t(`Lab · about ${lab.minutes} minutes`, `ল্যাব · প্রায় ${num(lab.minutes)} মিনিট`) + (done ? t(' · finished', ' · শেষ') : ''), text, 'syllabus-part');
    }
    function lessonCard(sector, l, index, p, parent) {
        const key = sector.id + '/' + l.id, done = Boolean(p.lessons[key]), a = link('', 'sector-lesson.html#' + key, parent, 'sector-lab sector-lesson' + (done ? ' is-done' : ''));
        add('span', done ? '✓' : num(index + 1), a, 'sector-lab-mark').setAttribute('aria-hidden', 'true');
        const text = add('span', '', a); add('strong', pick(l.title), text);
        add('span', t(`Lesson · about ${l.min} minutes`, `পাঠ · প্রায় ${num(l.min)} মিনিট`) + (done ? t(' · passed', ' · পাস') : ''), text, 'syllabus-part');
    }
    function practice(sector, items, parent) {
        const order = ['free', 'account', 'mixed', 'paid'], ul = add('ul', '', parent, 'sector-practice');
        for (const { key, do: what } of [...items].sort((a, b) => order.indexOf(sector.resources[a.key].access) - order.indexOf(sector.resources[b.key].access))) {
            const r = sector.resources[key], li = add('li', '', ul), head = add('div', '', li); link(r.name, r.url, head); tag(r.access, head);
            add('span', r.by + '. ' + pick(what), li, 'syllabus-part');
        }
    }
    const span = (from, count) => count === 1 ? t(`Day ${from}`, `দিন ${num(from)}`) : t(`Days ${from}–${from + count - 1}`, `দিন ${num(from)}–${num(from + count - 1)}`);
    function moduleCard(sector, m, index, p, parent, first, plan, quiz, lessons) {
        const card = add('details', '', parent, 'syllabus-module'), key = sector.id + '/' + m.id; card.id = 'module-' + m.id;
        const summary = add('summary', '', card), learned = Boolean(p.modules[key]);
        const number = add('span', learned ? '✓' : num(index + 1), summary, 'syllabus-number' + (learned ? ' is-done' : ''));
        const head = add('span', '', summary, 'syllabus-head'); add('strong', pick(m.title), head);
        add('span', span(first, SkillSectors.days(m)) + (lessons.length ? ' · ' + t(`${lessons.length} lessons`, `${num(lessons.length)}টি পাঠ`) : '') + (m.labs.length ? ' · ' + t(`${m.labs.length} ${m.labs.length === 1 ? 'lab' : 'labs'}`, `${num(m.labs.length)}টি ল্যাব`) : ''), head, 'syllabus-meta');
        const level = quiz && plan ? SectorPlan.moduleState(quiz, plan.checks.at(-1), m.id) : 'unknown';
        if (level !== 'unknown') add('span', pick(CHECKED[level]), head, 'syllabus-meta');
        add('span', '+', summary, 'syllabus-expand').setAttribute('aria-hidden', 'true');
        const body = add('div', '', card, 'syllabus-body');
        add('p', pick(m.why), body, 'syllabus-why');
        add('h4', t('Main ideas', 'মূল কথাগুলো'), body);
        const ideas = add('dl', '', body, 'sector-ideas');
        for (const c of m.concepts) { const d = add('div', '', ideas); add('dt', pick(c.name), d); add('dd', pick(c.text), d); }
        if (lessons.length) { add('h4', t('Lessons', 'পাঠগুলো'), body); const box = add('div', '', body, 'sector-labs'); lessons.forEach((l, i) => lessonCard(sector, l, i, p, box)); }
        add('h4', t('Day by day, 3 to 4 hours a day', 'কোন দিন কী করবেন (দিনে ৩ থেকে ৪ ঘণ্টা)'), body); const days = add('ol', '', body, 'sector-days');
        for (const step of m.plan) { const li = add('li', '', days); add('strong', span(first, step.days), li); add('span', pick(step.text), li); first += step.days; }
        if (m.labs.length) { add('h4', t('Labs: do it here', 'ল্যাব: এখানেই করুন'), body); const labs = add('div', '', body, 'sector-labs'); m.labs.forEach(id => labCard(sector, id, p, labs)); }
        add('h4', t('Practise more on these sites', 'এই সাইটগুলোতে আরও অনুশীলন করুন'), body); practice(sector, m.practice, body);
        const build = add('section', '', body, 'sector-build'); add('h4', t('Build this before you move on', 'পরের মডিউলে যাওয়ার আগে এটি বানান'), build); add('p', pick(m.build), build);
        proof(sector, m, build, plan);
        const label = add('label', '', body, 'sector-done'), check = add('input', '', label); check.type = 'checkbox'; check.checked = learned;
        add('span', t('I have learned this module', 'এই মডিউল আমি শিখেছি'), label);
        const honest = add('p', '', body, 'proof-status'); honest.setAttribute('role', 'status');
        // Ticking is allowed, but a tick without proof is answered honestly.
        const judge = () => {
            const missing = check.checked && plan ? lacks(SectorPlan.moduleProof(sector, m, SectorPlan.read(sector.id), SkillSectors.progress())) : [];
            honest.textContent = missing.length ? t(`Not proved yet: ${missing.join(', ')}. An employer cannot see a tick, only work.`, `এখনো প্রমাণ নেই: ${missing.join(', ')}। যিনি চাকরি দেবেন, তিনি টিক চিহ্ন দেখবেন না, দেখবেন আপনার কাজ।`) : check.checked && plan ? t('Proved: labs, goals and your own work are all here.', 'প্রমাণ আছে: ল্যাব, লক্ষ্য আর নিজের কাজ, সবই দেওয়া হয়েছে।') : '';
        };
        body.addEventListener('proof', judge); try { judge(); } catch { /* Unreadable progress is already reported at the top. */ }
        tutorBox(body, sector, m.id);
        check.addEventListener('change', () => {
            try { SkillSectors.mark('modules', key, check.checked); judge(); number.textContent = check.checked ? '✓' : num(index + 1); number.classList.toggle('is-done', check.checked); }
            catch { check.checked = !check.checked; add('p', t('This could not be saved in your browser.', 'আপনার ব্রাউজারে এটি সেভ করা যায়নি।'), body, 'syllabus-warning').setAttribute('role', 'status'); }
        });
    }
    const CHECKED = { strong: ['Your check: solid', 'যাচাইয়ের ফল: ভালো পারেন'], partial: ['Your check: partly there', 'যাচাইয়ের ফল: কিছুটা পারেন'], gap: ['Your check: gap', 'যাচাইয়ের ফল: শেখা বাকি'] };
    // What still counts as missing proof for a module, in words.
    function lacks(p) {
        const out = [];
        if (p.labs < p.labTotal) out.push(t(`${p.labTotal - p.labs} ${p.labTotal - p.labs === 1 ? 'lab' : 'labs'} to finish`, `${num(p.labTotal - p.labs)}টি ল্যাব বাকি`));
        if (p.lines < p.lineTotal) out.push(t(`${p.lineTotal - p.lines} ${p.lineTotal - p.lines === 1 ? 'goal' : 'goals'} to confirm`, `${num(p.lineTotal - p.lines)}টি লক্ষ্যে টিক দেওয়া বাকি`));
        if (!p.linked) out.push(t('no link to your work', 'আপনার কাজের লিংক নেই'));
        return out;
    }
    // "Move on when you can": each goal is ticked by itself and the learner links the work that shows it.
    function proof(sector, m, parent, plan) {
        add('h4', t('Move on when you can', 'এগুলো পারলে পরের মডিউলে যান'), parent);
        if (!plan) { const ul = add('ul', '', parent); m.done.forEach(x => add('li', pick(x), ul)); return; }
        const saved = plan.proof[m.id] || { done: [], link: '' }, done = new Set(saved.done), ul = add('ul', '', parent, 'proof-lines');
        const label = document.createElement('label'); label.className = 'proof-link'; add('span', t('Link to the work that shows it (GitHub, Drive, Behance, a live page)', 'যে কাজ দেখে এটি বোঝা যায়, তার লিংক দিন (GitHub, Drive, Behance, চালু ওয়েবপেজ)'), label);
        const input = add('input', '', label); input.type = 'url'; input.value = saved.link; input.placeholder = 'https://'; const say = document.createElement('p'); say.className = 'proof-status'; say.setAttribute('role', 'status');
        const save = () => {
            const url = input.value.trim(); say.textContent = url && !/^https?:\/\/[^\s/]+\.[^\s]+$/i.test(url) ? t('Write the full link, starting with https://', 'https:// থেকে শুরু করে পুরো লিংকটি লিখুন') : '';
            try { const now = SectorPlan.read(sector.id); SectorPlan.save(sector.id, { proof: { ...now.proof, [m.id]: { done: [...done].sort(), link: url } } }); parent.dispatchEvent(new Event('proof', { bubbles: true })); return true; }
            catch { say.textContent = t('This could not be saved in your browser.', 'আপনার ব্রাউজারে এটি সেভ করা যায়নি।'); return false; }
        };
        m.done.forEach((x, i) => { const l = add('label', '', add('li', '', ul)), box = add('input', '', l); box.type = 'checkbox'; box.checked = done.has(i); add('span', pick(x), l); box.addEventListener('change', () => { box.checked ? done.add(i) : done.delete(i); if (!save()) { box.checked = !box.checked; box.checked ? done.add(i) : done.delete(i); } }); });
        input.addEventListener('change', save); parent.append(label, say);
    }
    function tutorBox(parent, sector, module) { const box = add('div', '', parent); box.dataset.sectorTutor = ''; box.dataset.sector = sector.id; if (module) box.dataset.module = module; return box; }
    function detail(sector, meta, check, teach) {
        let plan = null; try { plan = SectorPlan.read(sector.id); } catch { /* Said below, and nothing is overwritten. */ }
        document.title = pick(meta.name) + ' — SkillBridge';
        const p = progress(), done = labsDone(sector.id, p), lessons = SectorLessons.list(sector, teach), passed = lessons.filter(l => p.lessons[sector.id + '/' + l.id]).length;
        link(t('← All sectors', '← সব সেক্টর'), 'sectors.html', root, 'sector-back').addEventListener('click', e => { e.preventDefault(); location.hash = ''; });
        const hero = add('section', '', root, 'syllabus-hero');
        add('p', pick(SECTOR_GROUPS.find(g => g.id === meta.group).title), hero, 'syllabus-kicker'); add('h1', pick(meta.name), hero); add('p', pick(sector.intro), hero, 'syllabus-lead');
        if (lessons.length) { const box = add('div', '', hero, 'syllabus-progress'), text = t(`${passed} of ${lessons.length} lessons passed`, `${num(lessons.length)}টির মধ্যে ${num(passed)}টি পাঠ পাস`); add('strong', text, box); bar(passed, lessons.length, text, box); }
        const status = add('div', '', hero, 'syllabus-progress'), label = t(`${done} of ${sector.labs.length} labs finished`, `${num(sector.labs.length)}টির মধ্যে ${num(done)}টি ল্যাব শেষ`);
        add('strong', label, status); bar(done, sector.labs.length, label, status);
        if (warning || !plan) add('p', warning || t('Your saved plan could not be read. Nothing was changed.', 'আপনার সেভ করা পরিকল্পনা পড়া যায়নি। কিছুই বদলানো হয়নি।'), hero, 'syllabus-warning').setAttribute('role', 'status');
        const actions = add('div', '', hero, 'syllabus-actions'), checked = plan?.checks.length;
        const next = sector.modules.flatMap(m => m.labs).find(id => !p.labs[sector.id + '/' + id]);
        const read = lessons.find(l => !p.lessons[sector.id + '/' + l.id]);
        if (read) link((passed ? t('Next lesson: ', 'পরের পাঠ: ') : t('Start with this lesson: ', 'এই পাঠটি দিয়ে শুরু করুন: ')) + pick(read.title), 'sector-lesson.html#' + sector.id + '/' + read.id, actions, 'button ' + (checked ? 'button-primary' : 'button-secondary')).id = 'sector-read';
        if (next && !read) link((done ? t('Next lab: ', 'পরের ল্যাব: ') : t('Start with this lab: ', 'এই ল্যাবটি দিয়ে শুরু করুন: ')) + pick(sector.labs.find(l => l.id === next).title), 'lab.html#' + sector.id + '/' + next, actions, 'button ' + (checked ? 'button-primary' : 'button-secondary')).id = 'sector-next';
        const go = link(checked ? t('My roadmap', 'আমার রোডম্যাপ') : t(`Check my skills first (${check ? check.skills.length : sector.modules.length * 2} essential skills)`, `আগে আমার দক্ষতা যাচাই করি (${num(check ? check.skills.length : sector.modules.length * 2)}টি দরকারি দক্ষতা)`), 'sector-plan.html#' + sector.id + (checked ? '' : '/check'), actions, 'button ' + (checked ? 'button-secondary' : 'button-primary')); go.id = 'sector-check'; if (!checked) { actions.prepend(go); link(t('See the roadmap', 'রোডম্যাপ দেখুন'), 'sector-plan.html#' + sector.id, actions).id = 'sector-roadmap'; }
        const facts = add('dl', '', hero, 'sector-facts');
        for (const [name, value] of [[t('Jobs this leads to', 'এটি শিখলে যেসব কাজ পাওয়া যায়'), sector.jobs], [t('Time you need', 'কত সময় লাগবে'), t(`${meta.days} study days of 3 to 4 hours. With one day off a week, that is about ${Math.round(meta.days / 6)} weeks.`, `দিনে ৩ থেকে ৪ ঘণ্টা করে পড়লে ${num(meta.days)} দিন। সপ্তাহে এক দিন ছুটি রাখলে প্রায় ${num(Math.round(meta.days / 6))} সপ্তাহ।`)], [t('Know this first', 'আগে যা জানা থাকতে হবে'), sector.start]]) { const d = add('div', '', facts); add('dt', name, d); add('dd', pick(value), d); }
        if (sector.rules) { const box = add('section', '', root, 'sector-rules'); add('h2', t('Stay legal and safe', 'আইন মেনে নিরাপদে শিখুন'), box); const ul = add('ul', '', box); sector.rules.forEach(r => add('li', pick(r), ul)); }
        if (check) { const box = add('section', '', root, 'sector-pro'); add('h2', t('What separates a professional from a beginner here', 'এই কাজে নতুন আর অভিজ্ঞ মানুষের তফাত কোথায়'), box); const ul = add('ul', '', box); check.pro.forEach(x => add('li', pick(x), ul)); }
        add('h2', t('Modules, in order', 'মডিউলগুলো, পরপর'), root, 'sector-heading');
        let day = 1;
        sector.modules.forEach((m, i) => {
            if (m.level !== sector.modules[i - 1]?.level) {
                const same = sector.modules.filter(x => x.level === m.level), count = same.reduce((sum, x) => sum + SkillSectors.days(x), 0);
                const h = add('h3', pick(SkillSectors.LEVELS[m.level - 1]), root, 'sector-level'); h.append(' '); add('span', span(day, count), h);
            }
            moduleCard(sector, m, i, p, root, day, plan, check, teach[m.id] || []); day += SkillSectors.days(m);
        });
        const project = add('section', '', root, 'syllabus-pick sector-project'); add('h2', t('Build this for your portfolio', 'পোর্টফোলিওর জন্য এটি বানান'), project); add('p', pick(sector.project), project);
        const ask = add('section', '', root, 'panel'); add('h2', t('Practise interview questions', 'ইন্টারভিউয়ের প্রশ্ন অনুশীলন করুন'), ask); add('p', t('Answer aloud first, then open the answer. These questions are our own.', 'আগে জোরে জোরে উত্তর দিন, তারপর উত্তরটি খুলে দেখুন। প্রশ্নগুলো আমাদের নিজেদের বানানো।'), ask, 'syllabus-part');
        for (const { q, a } of sector.questions) { const d = add('details', '', ask, 'syllabus-question'); add('summary', pick(q), d); add('p', pick(a), d); }
        tutorBox(root, sector);
        const src = add('section', '', root, 'panel syllabus-sources'); add('h2', t('Where this comes from', 'এসব আমরা কোথা থেকে নিয়েছি'), src);
        add('p', t('We compared the outlines of the courses and guides below and grouped the shared topics. The choice of links is our own opinion, and no site or university has endorsed this page. The study days are our own estimate for a beginner who practises 3 to 4 hours a day. You may need more or less. The free and paid labels were collected in December 2026 and can change, so look at the page before you pay.', 'নিচের কোর্স ও গাইডগুলোতে কী কী পড়ানো হয়, তা আমরা মিলিয়ে দেখেছি। যে বিষয়গুলো সবখানে আছে, সেগুলো এখানে সাজিয়েছি। কোন লিংক দেব, তা আমাদের নিজেদের মত। কোনো সাইট বা বিশ্ববিদ্যালয় এই পাতাকে অনুমোদন দেয়নি। কত দিন লাগবে, সেটিও আমাদের আন্দাজ: একজন নতুন শিক্ষার্থী দিনে ৩ থেকে ৪ ঘণ্টা অনুশীলন করবেন ধরে নিয়ে। আপনার কম বা বেশি লাগতে পারে। কোনটি ফ্রি আর কোনটিতে টাকা লাগে, সেই তথ্য ২০২৬ সালের ডিসেম্বরে নেওয়া। পরে তা বদলাতে পারে। তাই টাকা দেওয়ার আগে সাইটটি নিজে দেখে নিন।'), src);
        const uni = sector.university || {}, names = { buet: ['BUET', 'https://cse.buet.ac.bd/academics/ug_courses'], du: ['University of Dhaka', 'https://ssl.du.ac.bd/fontView/images/syllabus/1726402653CSEDU_UG_Curriculum_Web_VERSION_26Pages.pdf'] };
        const ul = add('ul', '', src, 'syllabus-uni');
        for (const [k, [name, url]] of Object.entries(names)) { const li = add('li', '', ul); link(name + ', CSE', url, li); add('span', uni[k]?.length ? uni[k].join('; ') : t('We found no CSE course title for this sector.', 'এই সেক্টরের জন্য CSE-র কোনো কোর্সের নাম আমরা পাইনি।'), li); }
        const all = add('details', '', src); add('summary', t(`All ${Object.keys(sector.resources).length} links`, `সব ${num(Object.keys(sector.resources).length)}টি লিংক`), all);
        const links = add('ul', '', all); for (const r of Object.values(sector.resources)) { const li = add('li', '', links); link(r.name, r.url, li); li.append(' · ' + r.by + ' · ' + pick(KIND[r.kind]) + ' '); tag(r.access, li); if (r.note) add('span', pick(r.note), li, 'syllabus-part sector-note'); }
    }

    async function render(scroll) {
        const [id, module] = decodeURIComponent(location.hash.slice(1)).split('/'), turn = ++shown;
        document.documentElement.lang = lang; SkillBridgeNav.setLanguage(lang);
        document.querySelectorAll('#syllabus-language [data-language]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.language === lang)));
        const meta = SECTORS.find(s => s.id === id), open = new Set([...root.querySelectorAll('.syllabus-module[open]')].map(d => d.id));
        if (meta?.page) { location.replace(meta.page); return; }
        let sector = null, check = null, teach = {};
        if (meta) { try { [sector, check, teach] = await Promise.all([SkillSectors.load(id), SectorChecks.load(id).catch(() => null), SectorLessons.load(id).catch(() => ({}))]); } catch { /* Shown below. */ } }
        if (turn !== shown) return;
        root.replaceChildren();
        if (!meta) { list(); }
        else if (sector) {
            detail(sector, meta, check, teach);
            root.querySelectorAll('.syllabus-module').forEach(d => { d.open = open.has(d.id) || d.id === 'module-' + module; });
            // The tutor of a module starts when its card is opened, the one for the whole sector at once.
            root.querySelectorAll('[data-sector-tutor]').forEach(box => { const card = box.closest('details'), mount = () => { if (!card || card.open) window.SectorTutor?.mount(box); }; card?.addEventListener('toggle', mount, { once: true }); mount(); });
            if (scroll && module) { document.getElementById('module-' + module)?.scrollIntoView(); return; }
        } else { add('p', t('This sector did not load. Check your connection and try again.', 'এই সেক্টরটি খোলেনি। ইন্টারনেট ঠিক আছে কি না দেখে আবার চেষ্টা করুন।'), root).setAttribute('role', 'alert'); const b = add('button', t('Try again', 'আবার চেষ্টা করুন'), root, 'button button-primary'); b.type = 'button'; b.addEventListener('click', () => render()); }
        if (scroll) window.scrollTo(0, 0);
    }
    document.querySelectorAll('#syllabus-language [data-language]').forEach(b => b.addEventListener('click', () => { lang = b.dataset.language; try { localStorage.setItem(LANG_KEY, lang); } catch { /* This page only. */ } render(); }));
    window.addEventListener('hashchange', () => render(true));
    window.addEventListener('pageshow', e => { if (e.persisted) render(); });
    render(true);
})();
