// sector-lesson.html#<sector>/<lesson>: one lesson of a career sector. The content is in careers/sector-lessons/<sector>.js.
// A lesson counts as passed when both quick questions are answered right. No AI call. Saved in this browser only.
(() => {
    const LANG_KEY = 'skillbridge.cpp.lessonLanguage.v1', root = document.getElementById('lesson-content');
    let lang = 'en', shown = 0; const picked = {};   // Answers survive a language switch, not a reload.
    try { if (localStorage.getItem(LANG_KEY) === 'bn') lang = 'bn'; } catch { /* Storage blocked: English. */ }
    const pick = pair => typeof pair === 'string' ? pair : pair[lang === 'bn' ? 1 : 0], t = (en, bn) => lang === 'bn' ? bn : en, num = n => lang === 'bn' ? n.toLocaleString('bn-BD') : String(n);
    function add(tag, text, parent, className) { const el = document.createElement(tag); if (text !== undefined && text !== '') el.textContent = text; if (className) el.className = className; parent?.append(el); return el; }
    function link(text, href, parent, className) { const a = add('a', text, parent, className); a.href = href; if (/^https:/.test(href)) { a.target = '_blank'; a.rel = 'noopener'; } return a; }
    const passedNow = key => { try { return Boolean(SkillSectors.progress().lessons[key]); } catch { return false; } };

    function open(sector, meta, lessons, at) {
        const lesson = lessons[at], m = lesson.module, key = sector.id + '/' + lesson.id, own = lessons.filter(l => l.module === m), place = own.indexOf(lesson);
        document.title = pick(lesson.title) + ' — SkillBridge';
        link('← ' + pick(meta.name), 'sectors.html#' + sector.id + '/' + m.id, root, 'sector-back');
        const hero = add('section', '', root, 'syllabus-hero lesson-hero');
        add('p', t(`Module ${sector.modules.indexOf(m) + 1}: `, `মডিউল ${num(sector.modules.indexOf(m) + 1)}: `) + pick(m.title), hero, 'syllabus-kicker');
        add('h1', pick(lesson.title), hero);
        add('p', t(`Lesson ${place + 1} of ${own.length} · ${pick(SkillSectors.LEVELS[m.level - 1])} · about ${lesson.min} minutes`, `পাঠ ${num(place + 1)}/${num(own.length)} · ${pick(SkillSectors.LEVELS[m.level - 1])} · প্রায় ${num(lesson.min)} মিনিট`), hero, 'syllabus-lead');
        const page = add('div', '', root, 'lesson-page'), part = title => { const s = add('section', '', page, 'panel lesson-part'); add('h2', title, s); return s; };
        const idea = part(t('The idea', 'মূল কথা')); lesson.idea.forEach(p => add('p', pick(p), idea));
        const example = part(t('See it in an example', 'উদাহরণ দিয়ে দেখুন')), pre = add('pre', '', example); pre.tabIndex = 0; const code = add('code', pick(lesson.example.code), pre); if (typeof lesson.example.code === 'string') code.lang = 'en'; add('p', pick(lesson.example.note), example);
        const traps = part(t('Common mistakes', 'যেসব ভুল বেশি হয়')), ul = add('ul', '', traps); lesson.mistakes.forEach(x => add('li', pick(x), ul));
        const task = part(t('Try it yourself', 'এবার নিজে করুন')); add('p', pick(lesson.task), task);
        const more = sector.resources[lesson.link]; if (more) { const p = add('p', t('Read more: ', 'আরও পড়ুন: '), task, 'syllabus-part'); link(more.name + ', ' + more.by, more.url, p); }
        quiz(sector, lesson, key, page, () => next(true));
        const after = add('div', '', page); let done = passedNow(key);
        function next(now) {
            if (now) done = true; after.replaceChildren(); const box = add('section', '', after, 'lab-finish lesson-next'), follow = lessons[at + 1], lab = place === own.length - 1 ? sector.labs.find(l => l.id === m.labs[0]) : null;
            add('h2', done ? t('Lesson passed', 'পাঠটি পাস করেছেন') : t('What comes next', 'এরপর কী'), box);
            if (!done) add('p', t('Answer both questions above to pass this lesson. You can also look ahead first.', 'ওপরের দুটি প্রশ্নের ঠিক উত্তর দিলে পাঠটি পাস হবে। চাইলে আগে সামনের অংশ দেখে আসতে পারেন।'), box);
            const row = add('div', '', box, 'syllabus-actions');
            if (lab) { add('p', t('You have read every lesson of this module. Now use them in the lab.', 'এই মডিউলের সব পাঠ শেষ। এবার ল্যাবে কাজে লাগান।'), box).after(row); link(t('Do the lab: ', 'ল্যাবটি করুন: ') + pick(lab.title), 'lab.html#' + sector.id + '/' + lab.id, row, 'button button-primary').id = 'lesson-lab'; }
            if (follow) link(t('Next lesson: ', 'পরের পাঠ: ') + pick(follow.title), 'sector-lesson.html#' + sector.id + '/' + follow.id, row, 'button ' + (lab ? 'button-secondary' : 'button-primary')).id = 'lesson-next';
            if (at) link(t('Previous lesson', 'আগের পাঠ'), 'sector-lesson.html#' + sector.id + '/' + lessons[at - 1].id, row, 'button button-secondary');
        }
        next(false);
        const tutor = add('div', '', root); tutor.dataset.sectorTutor = ''; tutor.dataset.sector = sector.id; tutor.dataset.module = m.id; window.SectorTutor?.mount(tutor);
    }
    function quiz(sector, lesson, key, page, passed) {
        const box = add('section', '', page, 'panel lesson-part lesson-quiz'); add('h2', t('Check yourself: two questions', 'নিজেকে যাচাই করুন: দুটি প্রশ্ন'), box);
        const mine = picked[key] ||= {}; let told = false;
        const judge = () => { if (!told && lesson.quiz.every((q, i) => mine[i]?.right)) { told = true; try { SkillSectors.mark('lessons', key); } catch { add('p', t('Your progress could not be saved in this browser.', 'আপনার অগ্রগতি এই ব্রাউজারে সেভ করা যায়নি।'), box, 'syllabus-warning').setAttribute('role', 'status'); } passed(); } };
        lesson.quiz.forEach((q, i) => {
            const set = add('fieldset', '', box, 'check-question'); add('legend', num(i + 1) + '. ' + pick(q.q), set); const say = document.createElement('p'); say.className = 'lesson-say'; say.setAttribute('role', 'status');
            const tell = a => { say.textContent = (a.right ? t('Right. ', 'ঠিক। ') + pick(q.why) : t('Not yet. Read the idea again and choose once more.', 'এখনো হয়নি। মূল কথাটি আবার পড়ে আরেকবার বেছে নিন।')); say.dataset.ok = a.right; };
            SectorLessons.answers(q, key + i).forEach((a, k) => { const label = add('label', '', set), input = add('input', '', label); input.type = 'radio'; input.name = 'q' + i; input.checked = mine[i]?.k === k; add('span', pick(a.text), label); input.addEventListener('change', () => { mine[i] = { k, right: a.right }; tell(a); judge(); }); if (mine[i]?.k === k) tell(a); });
            set.append(say);
        });
    }
    async function render(scroll) {
        const [id, name] = decodeURIComponent(location.hash.slice(1)).split('/'), turn = ++shown, meta = SECTORS.find(s => s.id === id && !s.page);
        document.documentElement.lang = lang; SkillBridgeNav.setLanguage(lang);
        document.querySelectorAll('#syllabus-language [data-language]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.language === lang)));
        let sector = null, lessons = [], failed = false;
        if (meta) try { const [s, l] = await Promise.all([SkillSectors.load(id), SectorLessons.load(id)]); sector = s; lessons = SectorLessons.list(s, l); } catch { failed = true; }
        if (turn !== shown) return;
        root.replaceChildren(); const at = lessons.findIndex(l => l.id === name);
        if (at >= 0) open(sector, meta, lessons, at);
        else {
            document.title = t('Lesson', 'পাঠ') + ' — SkillBridge'; add('h1', failed ? t('This lesson did not load', 'পাঠটি খোলেনি') : t('Lesson not found', 'পাঠ পাওয়া যায়নি'), root);
            add('p', failed ? t('Check your connection and reload the page.', 'ইন্টারনেট ঠিক আছে কি না দেখে পাতাটি আবার খুলুন।') : t('Choose a lesson from the list of sectors.', 'সেক্টরের তালিকা থেকে একটি পাঠ বেছে নিন।'), root); link(t('See all sectors', 'সব সেক্টর দেখুন'), 'sectors.html' + (meta ? '#' + id : ''), root, 'button button-primary');
        }
        if (scroll) window.scrollTo(0, 0);
    }
    document.querySelectorAll('#syllabus-language [data-language]').forEach(b => b.addEventListener('click', () => { lang = b.dataset.language; try { localStorage.setItem(LANG_KEY, lang); } catch { /* This page only. */ } render(); }));
    window.addEventListener('hashchange', () => render(true));
    render(true);
})();
