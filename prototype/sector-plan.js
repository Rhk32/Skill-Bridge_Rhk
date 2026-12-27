// sector-plan.html: the skills check and the personal roadmap of a career sector or of the Software Engineer path.
//   #<sector>         roadmap: honest review, study settings, dates, steps and proof for every module
//   #<sector>/check   the check: what the learner says about every essential skill, then questions that test it
//   #<sector>/result  the level, every skill, and the answers explained
// The rules are in sector-plan-core.js, the questions in careers/sector-checks/. No AI call; saved in this browser only.
(() => {
    const LANG_KEY = 'skillbridge.cpp.lessonLanguage.v1', root = document.getElementById('plan-content');
    let lang = 'en', shown = 0, step = null;   // step: the place in the check: 'claims', or { module, deep }
    try { if (localStorage.getItem(LANG_KEY) === 'bn') lang = 'bn'; } catch { /* Storage blocked: English. */ }
    const pick = pair => typeof pair === 'string' ? pair : pair[lang === 'bn' ? 1 : 0], t = (en, bn) => lang === 'bn' ? bn : en, num = n => lang === 'bn' ? n.toLocaleString('bn-BD') : String(n);
    function add(tag, text, parent, className) { const el = document.createElement(tag); if (text !== undefined && text !== '') el.textContent = text; if (className) el.className = className; parent?.append(el); return el; }
    function link(text, href, parent, className) { const a = add('a', text, parent, className); a.href = href; if (/^https?:/.test(href)) { a.target = '_blank'; a.rel = 'noopener'; } return a; }
    function button(text, run, parent, primary) { const b = add('button', text, parent, 'button ' + (primary ? 'button-primary' : 'button-secondary')); b.type = 'button'; b.addEventListener('click', run); return b; }
    const day = iso => new Date(iso + 'T00:00:00Z').toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
    const minutes = check => Math.round((check.skills.length * 0.2 + check.questions.length) / 5) * 5;
    const STATES = { strong: ['Solid', 'ভালো পারেন'], partial: ['Partly there', 'কিছুটা পারেন'], gap: ['Gap', 'শেখা বাকি'], unknown: ['Not checked yet', 'এখনো যাচাই হয়নি'] };
    const SKILL = { missing: ['New to you', 'আপনার জন্য নতুন'], gap: ['Not shown', 'পারেননি'], basic: ['Basics only', 'শুধু শুরুর অংশ পারেন'], solid: ['Solid', 'ভালো পারেন'] };
    // What to do with a skill, by its state in the check.
    const ADVICE = {
        missing: ['Start from zero: read the ideas, then practise slowly.', 'একদম শুরু থেকে শিখুন: আগে বিষয়টি পড়ুন, তারপর ধীরে ধীরে অনুশীলন করুন।'],
        gap: ['Learn it again from the start. The first question about it was missed.', 'শুরু থেকে আবার শিখুন। এ বিষয়ে প্রথম প্রশ্নটিই ভুল হয়েছে।'],
        over: ['You said you do this alone, but the first question was missed. Go back to the start, with an open mind.', 'আপনি বলেছেন একাই পারেন, কিন্তু প্রথম প্রশ্নটিই ভুল হয়েছে। তাই শুরু থেকে আবার দেখে নিন।'],
        basic: ['The basics are there. Spend your time on the harder part, where you slipped.', 'শুরুর অংশ আপনি পারেন। কঠিন যে অংশে ভুল হয়েছে, এবার সেখানে সময় দিন।'],
        hands: ['You know it. Now do it once completely alone.', 'বিষয়টি আপনি জানেন। এবার কারও সাহায্য ছাড়া একবার করে দেখুন।'],
        solid: ['Do not study it again. Show it in practice and in your own work.', 'আবার পড়ার দরকার নেই। এবার অনুশীলনে ও নিজের কাজে করে দেখান।']
    };
    const adviceFor = x => ADVICE[x.over ? 'over' : x.state === 'solid' && x.claim < 2 ? 'hands' : x.state];
    const PHASES = [
        [['Foundations', 'শুরুর বিষয়'], ['Goal: do the basics alone, without a tutorial open.', 'লক্ষ্য: টিউটোরিয়াল না দেখে শুরুর কাজগুলো একা করতে পারা।']],
        [['Core job skills', 'কাজের আসল দক্ষতা'], ['Goal: do the everyday work of this job and explain your choices.', 'লক্ষ্য: এই পেশার প্রতিদিনের কাজ করতে পারা, আর কেন এভাবে করলেন তা বুঝিয়ে বলতে পারা।']],
        [['Advanced work and your portfolio', 'কঠিন কাজ ও আপনার পোর্টফোলিও'], ['Goal: solve the hard cases and have work that others can look at.', 'লক্ষ্য: কঠিন সমস্যা সমাধান করা, আর অন্যদের দেখানোর মতো কাজ তৈরি রাখা।']]
    ];
    const LEVEL = { bad: ['Fix this', 'এটি ঠিক করুন'], warn: ['Watch out', 'সাবধান'], good: ['Going well', 'ভালো হচ্ছে'] };

    let problem = '';
    const unreadable = () => t('Your saved plan could not be read, so nothing will be saved or overwritten here.', 'আপনার সেভ করা পরিকল্পনা পড়া যায়নি। তাই এখানে নতুন কিছু সেভ হবে না, আগের কিছু বদলাবেও না।');
    function state(id) { try { problem = ''; return SectorPlan.read(id); } catch { problem = unreadable(); return SectorPlan.empty(); } }
    // The Software Engineer path has lessons instead of labs. A lesson counts when its quiz is passed.
    function progress(sector) {
        if (sector?.syllabus) { try { const saved = readCppLearning(), labs = {}; for (const l of sector.labs) if (saved[l.id]?.check?.passed) labs[sector.id + '/' + l.id] = saved[l.id].check.at || saved[l.id].studiedAt || '1970-01-01T00:00:00Z'; return { labs, modules: {} }; } catch { problem = unreadable(); return { labs: {}, modules: {} }; } }
        try { return SkillSectors.progress(); } catch { problem = unreadable(); return { labs: {}, modules: {} }; }
    }
    function store(id, patch) { try { SectorPlan.save(id, patch); return true; } catch { problem = unreadable(); return false; } }
    function warn(parent) { if (problem) add('p', problem, parent, 'syllabus-warning').setAttribute('role', 'status'); }
    const home = sector => sector.syllabus ? 'syllabus.html' : 'sectors.html#' + sector.id, moduleURL = (sector, m) => sector.syllabus ? 'syllabus.html#module-' + m.id : 'sectors.html#' + sector.id + '/' + m.id;
    function tutor(sector, parent) { if (sector.syllabus) return; const box = add('div', '', parent); box.dataset.sectorTutor = ''; box.dataset.sector = sector.id; window.SectorTutor?.mount(box); }
    function heading(sector, meta, title, back) {
        document.title = title + ' · ' + pick(meta.name) + ' — SkillBridge';
        link('← ' + (back ? t('My roadmap', 'আমার রোডম্যাপ') : pick(meta.name)), back ? '#' + sector.id : home(sector), root, 'sector-back');
        const hero = add('section', '', root, 'syllabus-hero'); add('p', pick(meta.name), hero, 'syllabus-kicker'); add('h1', title, hero); return hero;
    }

    // ---- no sector chosen: started plans first
    function list() {
        document.title = t('Skills check and roadmap — SkillBridge', 'দক্ষতা যাচাই ও রোডম্যাপ — SkillBridge');
        const hero = add('section', '', root, 'syllabus-hero'); add('h1', t('Find your gaps, then follow your own roadmap', 'কী শেখা বাকি তা জানুন, তারপর নিজের রোডম্যাপ ধরে এগোন'), hero);
        add('p', t('Choose a career. First you say which essential skills you have. Then questions test exactly those. You get your level, what is missing, and a dated roadmap for the hours you really have.', 'একটি ক্যারিয়ার বেছে নিন। আগে বলবেন কোন কোন দরকারি দক্ষতা আপনার আছে। তারপর ঠিক সেগুলো নিয়েই প্রশ্ন আসবে। শেষে জানতে পারবেন আপনার লেভেল আর কী শেখা বাকি। আপনার হাতে যতটা সময় আছে, সেই হিসাবে তারিখসহ রোডম্যাপও পাবেন।'), hero, 'syllabus-lead');
        let all = {}; try { all = SectorPlan.readAll(); } catch { problem = unreadable(); } warn(hero);
        const grid = add('div', '', root, 'sector-grid plan-list'), own = SECTORS, begun = s => all[s.id]?.checks?.length || all[s.id]?.start;
        for (const s of [...own.filter(begun), ...own.filter(s => !begun(s))]) {
            const a = link('', '#' + s.id, grid, 'sector-card'), last = begun(s) ? state(s.id).checks.at(-1) : null; add('strong', pick(s.name), a);
            const skills = s.page ? 16 : s.modules * 2, on = last && SectorPlan.localDay(new Date(last.at));
            add('span', last ? t(`Last check: ${day(on)}`, `শেষ যাচাই: ${day(on)}`) : begun(s) ? t('Plan started, no check yet', 'পরিকল্পনা শুরু হয়েছে, যাচাই এখনো দেননি') : t(`${skills} essential skills`, `${num(skills)}টি দরকারি দক্ষতা`) + (s.days ? t(` · ${s.days} study days`, ` · পড়তে ${num(s.days)} দিন লাগবে`) : ''), a, 'sector-count');
        }
        const se = link('', 'cpp.html#assessment', grid, 'sector-card'); add('strong', t('Only C++ and programming basics', 'শুধু C++ ও প্রোগ্রামিংয়ের শুরুর বিষয়'), se); add('span', t('A shorter check of 16 questions for the Software Engineer lessons', 'সফটওয়্যার ইঞ্জিনিয়ারের পাঠগুলোর জন্য ১৬ প্রশ্নের ছোট যাচাই'), se, 'sector-count');
    }

    // ---- the check: first the claims, then the questions of each module that has a claim
    function checkView(sector, meta, check) {
        const now = state(sector.id), attempt = now.checks.length, claims = { ...now.draft?.claims }, picks = { ...now.draft?.picks }, keep = () => store(sector.id, { draft: { claims, picks } });
        const claimed = check.skills.every(k => claims[k.id] in SectorPlan.CLAIMS), mine = () => sector.modules.filter(m => check.skills.some(k => k.module === m.id && claims[k.id] > 0));
        const need = m => SectorPlan.asked(check, claims, picks, m.id), open = m => need(m).some(q => !(q.id in picks));
        const go = where => { step = where; render(); const h = document.getElementById('check-part'); h?.focus({ preventScroll: true }); h?.scrollIntoView({ block: 'center' }); };
        const finish = say => {
            const fresh = state(sector.id); if (!store(sector.id, { checks: [...fresh.checks, SectorPlan.grade(check, claims, picks)].slice(-10), start: fresh.start || SectorPlan.localDay(), draft: null })) { say.textContent = problem; return; }
            step = null; location.hash = sector.id + '/result';
        };
        // Carry on where the learner stopped.
        if (!step) { const m = claimed && mine().find(open); step = m ? { module: m.id, deep: need(m).some(q => q.deep) } : 'claims'; }
        const hero = heading(sector, meta, t('Skills check', 'দক্ষতা যাচাই'), attempt > 0 || Boolean(now.start)); hero.classList.add('check-hero');
        if (step === 'claims') {
            add('p', t(`Step 1 of 2. These are the ${check.skills.length} essential skills of this work. Say honestly what you have done with each one. Step 2 tests only what you say you know.`, `ধাপ ১/২। এই কাজের জন্য যে ${num(check.skills.length)}টি দক্ষতা দরকার, সেগুলো এখানে আছে। প্রতিটি নিয়ে আসলে কতটা কাজ করেছেন, সত্যি করে বলুন। যেগুলো জানেন বলবেন, ধাপ ২-এ শুধু সেগুলো নিয়েই প্রশ্ন আসবে।`), hero, 'syllabus-lead');
            add('p', t('“Never done it” costs you nothing. It only makes your roadmap right. Saved as you go, on this device only.', '“কখনো করিনি” বললে কোনো ক্ষতি নেই। বরং তাতে আপনার রোডম্যাপ ঠিক হয়। আপনার উত্তর সঙ্গে সঙ্গে সেভ হয়, শুধু এই ডিভাইসেই।'), hero, 'syllabus-part'); warn(hero);
            const h = add('h2', t('What have you done so far?', 'এখন পর্যন্ত কতটা করেছেন?'), root, 'sector-heading'); h.tabIndex = -1; h.id = 'check-part';
            for (const m of sector.modules) {
                const box = add('section', '', root, 'claim-module'); add('h3', pick(m.title), box);
                for (const k of check.skills.filter(k => k.module === m.id)) {
                    const field = add('fieldset', '', box, 'claim'); field.dataset.skill = k.id; add('legend', pick(k.text), field); const row = add('div', '', field, 'claim-options');
                    SectorPlan.CLAIMS.forEach((text, i) => { const label = add('label', '', row), radio = add('input', '', label); radio.type = 'radio'; radio.name = k.id; radio.value = i; radio.checked = claims[k.id] === i; add('span', pick(text), label); radio.addEventListener('change', () => { claims[k.id] = i; field.classList.remove('is-open'); if (!keep()) say.textContent = problem; }); });
                }
            }
            const row = add('div', '', root, 'lab-actions'), say = add('p', '', root, 'check-say'); say.setAttribute('role', 'status');
            button(t('Next: test what I know', 'পরের ধাপ: যা জানি, তা যাচাই করি'), () => {
                const left = check.skills.filter(k => !(claims[k.id] in SectorPlan.CLAIMS));
                if (left.length) { left.forEach(k => root.querySelector(`[data-skill="${k.id}"]`).classList.add('is-open')); say.textContent = t(`${left.length} ${left.length === 1 ? 'skill has' : 'skills have'} no answer yet.`, `আরও ${num(left.length)}টি দক্ষতার উত্তর দেওয়া বাকি।`); const f = root.querySelector(`[data-skill="${left[0].id}"]`); f.querySelector('input').focus({ preventScroll: true }); f.scrollIntoView({ block: 'center' }); return; }
                const m = mine().find(open) || mine()[0]; if (m) go({ module: m.id, deep: false }); else finish(say);
            }, row, true).id = 'check-next';
            return;
        }
        const list = mine(), at = list.findIndex(m => m.id === step.module); if (at < 0) { step = 'claims'; render(); return; }
        const m = list[at], questions = need(m).filter(q => Boolean(q.deep) === step.deep); if (!questions.length) { step = { module: m.id, deep: false }; render(); return; }
        add('p', t('Step 2 of 2. Choose what you would really do. “I don’t know” is a fair answer and gives you a better roadmap than a lucky guess.', 'ধাপ ২/২। আসল কাজে আপনি যা করতেন, সেটিই বেছে নিন। না জানলে “জানি না” বলুন। আন্দাজে ঠিক হওয়ার চেয়ে তাতে আপনার রোডম্যাপ ভালো হবে।'), hero, 'syllabus-lead'); warn(hero);
        const bar = add('div', '', hero, 'syllabus-progress'), track = (add('strong', t(`Part ${at + 1} of ${list.length}`, `অংশ ${num(at + 1)}/${num(list.length)}`), bar), add('span', '', bar, 'syllabus-bar')); track.setAttribute('aria-hidden', 'true'); add('span', '', track).style.width = 100 * (at + (step.deep ? 0.5 : 0)) / list.length + '%';
        const h = add('h2', pick(m.title), root, 'sector-heading'); h.tabIndex = -1; h.id = 'check-part';
        if (step.deep) add('p', t('Right so far. Now one harder question on the same subject.', 'এ পর্যন্ত সব ঠিক। এবার একই বিষয়ে আরেকটু কঠিন একটি প্রশ্ন।'), root, 'check-deep');
        for (const q of questions) {
            const card = add('fieldset', '', root, 'check-question'); card.dataset.question = q.id; add('legend', pick(q.q), card); if (q.code) { const pre = add('pre', q.code, card, 'lab-output'); pre.tabIndex = 0; pre.lang = 'en'; }
            for (const i of [...SectorPlan.order(q, attempt), -1]) {
                const label = add('label', '', card, i < 0 ? 'check-unsure' : ''), radio = add('input', '', label); radio.type = 'radio'; radio.name = q.id; radio.value = i; radio.checked = picks[q.id] === i;
                add('span', i < 0 ? t('I don’t know', 'জানি না') : pick(q.options[i]), label, i >= 0 && pick(q.options[i]).includes('\n') ? 'is-code' : '');
                radio.addEventListener('change', () => { picks[q.id] = i; if (!keep()) say.textContent = problem; });
            }
        }
        const row = add('div', '', root, 'lab-actions'), say = add('p', '', root, 'check-say'); say.setAttribute('role', 'status');
        const last = at === list.length - 1;
        button(step.deep || !last ? last ? t('Finish and see my level', 'শেষ করে আমার লেভেল দেখুন') : t('Next', 'পরেরটি') : t('Next', 'পরেরটি'), () => {
            const missing = questions.find(q => !(q.id in picks));
            if (missing) { say.textContent = t('Answer every question first. “I don’t know” is a fair answer.', 'আগে সব প্রশ্নের উত্তর দিন। না জানলে “জানি না” বেছে নিন।'); root.querySelector(`[data-question="${missing.id}"]`).scrollIntoView({ block: 'center' }); return; }
            if (!step.deep && need(m).some(q => q.deep)) { go({ module: m.id, deep: true }); return; }
            const next = list[at + 1] || list.find(open); if (next) go({ module: next.id, deep: false }); else finish(say);
        }, row, true).id = 'check-next';
        button(t('Back', 'আগেরটি'), () => go(step.deep ? { module: m.id, deep: false } : at ? { module: list[at - 1].id, deep: false } : 'claims'), row);
    }

    // ---- the result: the level, what holds it, every skill, then every question with the reason
    const chip = (x, parent) => add('span', pick(SKILL[x.state]), parent, 'plan-state skill-' + x.state);
    const mustTag = (k, parent) => { if (k.must) add('span', t('Must-have', 'লাগবেই'), parent, 'skill-must'); };
    function levelBox(now, parent) {
        const box = add('div', '', parent, 'level-box'); add('span', t('Your level now', 'আপনার এখনকার লেভেল'), box, 'syllabus-kicker'); add('strong', pick(now.name), box, 'level-name');
        const ol = add('ol', '', box, 'level-steps'); SectorPlan.LEVELS.forEach((l, i) => { const li = add('li', '', ol, i === now.index ? 'is-now' : i < now.index ? 'is-past' : ''); add('span', pick(l.name), li); if (i === now.index) li.setAttribute('aria-current', 'step'); });
        add('p', pick(now.about), box);
        if (now.hands) add('p', t('Your answers were better than this level, but you have done most of these skills only with a tutorial or help. Do them alone, then the level rises.', 'আপনার উত্তরগুলো এই লেভেলের চেয়ে ভালো ছিল। কিন্তু বেশির ভাগ দক্ষতা আপনি শুধু টিউটোরিয়াল দেখে বা কারও সাহায্যে করেছেন। একা করতে পারলে লেভেল বাড়বে।'), box);
    }
    function resultView(sector, meta, check) {
        const s = state(sector.id), last = s.checks.at(-1); if (!last) { location.replace('#' + sector.id); return; }
        const asked = check.questions.filter(q => q.id in last.results), right = SectorPlan.score(last), total = asked.length, now = SectorPlan.level(sector, check, last), before = s.checks.length > 1 ? SectorPlan.level(sector, check, s.checks[0]) : null;
        const hero = heading(sector, meta, t('Your result', 'আপনার ফল'), true); warn(hero);
        if (now) levelBox(now, hero); else add('p', t(`${right} of ${total} right. This is from our older, shorter check, which could not tell your level.`, `${num(total)}টির মধ্যে ${num(right)}টি ঠিক হয়েছে। এটি আমাদের আগের ছোট যাচাইয়ের ফল। সেটি দিয়ে লেভেল বলা যেত না।`), hero, 'syllabus-lead');
        if (before) add('p', t(`Your first check here said “${before.name[0]}”. Some questions are the same, so read the change with care.`, `প্রথমবার যাচাইয়ে আপনার লেভেল ছিল “${before.name[1]}”। কিছু প্রশ্ন দুবারই এক ছিল, তাই লেভেল বাড়লেও পুরোটা উন্নতি না-ও হতে পারে।`), hero, 'syllabus-part');
        add('p', t('This is what you know and say you have done. Only practice and your own work show that you can do it.', 'আপনি কী জানেন আর কী করেছেন বলে জানিয়েছেন, এটি তার ফল। সত্যিই করতে পারেন কি না, তা বোঝা যাবে শুধু অনুশীলন ও নিজের কাজ থেকে।'), hero, 'syllabus-part');
        const row = add('div', '', hero, 'syllabus-actions'); link(t('Open my roadmap', 'আমার রোডম্যাপ খুলুন'), '#' + sector.id, row, 'button button-primary').id = 'result-plan';
        if (!now) link(t('Take the new check', 'নতুন যাচাই দিন'), '#' + sector.id + '/check', row, 'button button-secondary');
        if (now) {
            if (now.next.length) {
                const box = add('section', '', root, 'plan-review'); add('h2', t(`To reach “${SectorPlan.LEVELS[Math.min(4, now.index + 1)].name[0]}”`, `“${SectorPlan.LEVELS[Math.min(4, now.index + 1)].name[1]}” লেভেলে যেতে হলে`), box); add('p', t('Work on these first, in this order.', 'আগে এগুলো শিখুন, এই ক্রমে।'), box, 'syllabus-part');
                const ol = add('ol', '', box, 'next-skills'); for (const x of now.next) { const li = add('li', '', ol); link(pick(x.skill.text), moduleURL(sector, sector.modules.find(m => m.id === x.skill.module)), li); li.append(' '); mustTag(x.skill, li); add('span', pick(adviceFor(x)), li, 'syllabus-part'); }
            }
            add('h2', t(`Your ${now.counts.total} essential skills`, `আপনার ${num(now.counts.total)}টি দরকারি দক্ষতা`), root, 'sector-heading');
            const states = SectorPlan.skillStates(check, last);
            for (const l of [1, 2, 3]) {
                const own = states.filter(x => sector.modules.find(m => m.id === x.skill.module).level === l); if (!own.length) continue;
                const h = add('h3', pick(PHASES[l - 1][0]) + ' ', root, 'sector-level'), good = own.filter(x => x.state === 'solid').length; add('span', t(`${good} of ${own.length} solid`, `${num(own.length)}টির মধ্যে ${num(good)}টি ভালো পারেন`), h);
                const ul = add('ul', '', root, 'skill-list'); for (const x of own) { const li = add('li', '', ul); li.dataset.skill = x.skill.id; const text = add('div', '', li); add('span', pick(x.skill.text), text); mustTag(x.skill, text); add('span', t('You said: ', 'আপনি বলেছেন: ') + pick(SectorPlan.CLAIMS[x.claim]), text, 'syllabus-part'); chip(x, li); }
            }
        }
        const missed = asked.filter(q => last.results[q.id] !== 'right');
        if (missed.length) {
            add('h2', t(`The ${missed.length} ${missed.length === 1 ? 'question' : 'questions'} you missed`, `যে ${num(missed.length)}টি প্রশ্ন ভুল হয়েছে`), root, 'sector-heading');
            for (const m of sector.modules) { const qs = missed.filter(q => q.module === m.id); if (!qs.length) continue; const h = add('h3', pick(m.title) + ' ', root, 'sector-level'); link(t('Open the module', 'মডিউল খুলুন'), moduleURL(sector, m), h); qs.forEach(q => answer(sector, q, last, root, true)); }
        }
        const good = asked.filter(q => last.results[q.id] === 'right');
        if (good.length) { const box = add('details', '', root, 'panel check-right'); add('summary', t(`The ${good.length} you got right, with reasons`, `যে ${num(good.length)}টি ঠিক হয়েছে, আর কেন ঠিক`), box); good.forEach(q => answer(sector, q, last, box, false)); }
        tutor(sector, root);
    }
    function answer(sector, q, last, parent, missed) {
        const card = add('article', '', parent, 'check-answer' + (missed ? ' is-missed' : '')), mine = last.picks?.[q.id]; card.dataset.question = q.id; add('h4', pick(q.q), card); if (q.code) { const pre = add('pre', q.code, card, 'lab-output'); pre.tabIndex = 0; pre.lang = 'en'; }
        const dl = add('dl', '', card), line = (name, text) => { const d = add('div', '', dl); add('dt', name, d); add('dd', text, d); };
        if (missed) line(t('Your answer', 'আপনার উত্তর'), mine >= 0 ? pick(q.options[mine]) : t('I don’t know', 'জানি না'));
        line(t('Right answer', 'সঠিক উত্তর'), pick(q.options[q.answer])); line(t('Why', 'কেন'), pick(q.why));
        if (missed) { const box = add('div', '', card); box.dataset.sectorMistake = ''; box.dataset.sector = sector.id; box.dataset.question = q.id; box.dataset.answer = mine ?? -1; window.SectorTutor?.mountMistake(box); }
    }

    // ---- the roadmap
    function planView(sector, meta, check) {
        const s = state(sector.id), p = progress(sector), today = SectorPlan.localDay(), last = s.checks.at(-1), now = SectorPlan.level(sector, check, last), plan = SectorPlan.roadmap(sector, check, s, p, today), begun = Boolean(last || s.start);
        const hero = heading(sector, meta, t('My roadmap', 'আমার রোডম্যাপ')), proved = plan.rows.filter(r => r.proof.proved).length; warn(hero);
        add('p', !plan.totalDays ? sector.syllabus ? t('Every lesson is passed. Now finish a project of your own and ask a professional to criticise it.', 'আপনি সব পাঠ পাস করেছেন। এবার নিজের একটি প্রজেক্ট শেষ করুন, আর এই পেশার কাউকে ভুল ধরিয়ে দিতে বলুন।') : t('Every module is proved. Keep the project alive and ask a professional to criticise it.', 'সব মডিউলের প্রমাণ দেওয়া হয়েছে। প্রজেক্টের কাজ চালিয়ে যান, আর এই পেশার কাউকে ভুল ধরিয়ে দিতে বলুন।')
            : t(`${plan.totalDays} study days are left. At ${s.hours} hours a day, ${s.daysPerWeek} days a week, you finish around ${day(plan.end)}.`, `আরও ${num(plan.totalDays)} দিন পড়া বাকি। দিনে ${num(s.hours)} ঘণ্টা করে সপ্তাহে ${num(s.daysPerWeek)} দিন পড়লে ${day(plan.end)}-এর দিকে শেষ হবে।`), hero, 'syllabus-lead').id = 'plan-summary';
        if (plan.target && plan.end && plan.end > plan.target) add('p', t(`When you started, the plan ended on ${day(plan.target)}.`, `শুরুতে হিসাব ছিল, শেষ হবে ${day(plan.target)} তারিখে।`), hero, 'syllabus-part');
        if (now) { const p = add('p', t('Your level now: ', 'আপনার এখনকার লেভেল: '), hero, 'plan-level'); add('strong', pick(now.name), p); }
        const label = sector.syllabus ? t(`${proved} of ${plan.rows.length} modules finished`, `${num(plan.rows.length)}টির মধ্যে ${num(proved)}টি মডিউল শেষ`) : t(`${proved} of ${plan.rows.length} modules proved`, `${num(plan.rows.length)}টির মধ্যে ${num(proved)}টি মডিউলের প্রমাণ দেওয়া হয়েছে`), status = add('div', '', hero, 'syllabus-progress'); add('strong', label, status); const track = add('span', '', status, 'syllabus-bar'); track.setAttribute('role', 'img'); track.setAttribute('aria-label', label); add('span', '', track).style.width = 100 * proved / plan.rows.length + '%';
        const row = add('div', '', hero, 'syllabus-actions'), drafted = Object.keys(s.draft?.claims || {}).length + Object.keys(s.draft?.picks || {}).length;
        const checkText = drafted ? t('Continue the skills check', 'দক্ষতা যাচাই চালিয়ে যান') : last ? t('Take the check again', 'আবার যাচাই দিন') : t(`Check my skills (up to ${minutes(check)} minutes)`, `দক্ষতা যাচাই করুন (সর্বোচ্চ ${num(minutes(check))} মিনিট)`);
        if (last && plan.next) link(t('Go on with: ', 'এরপর করুন: ') + pick(plan.next.module.title), moduleURL(sector, plan.next.module), row, 'button button-primary').id = 'plan-next';
        link(checkText, '#' + sector.id + '/check', row, 'button ' + (last ? 'button-secondary' : 'button-primary')).id = 'plan-check';
        if (last) link(t('My level and answers', 'আমার লেভেল ও উত্তর'), '#' + sector.id + '/result', row, 'button button-secondary');

        const honest = add('section', '', root, 'plan-review'); add('h2', t('Honest review', 'সোজাসাপ্টা মূল্যায়ন'), honest);
        add('p', t('This follows from your saved answers, labs and links. It judges the evidence, not you.', 'আপনার সেভ করা উত্তর, ল্যাব ও লিংক দেখে এটি লেখা। এটি আপনার কাজের প্রমাণ নিয়ে মন্তব্য, আপনাকে নিয়ে নয়।'), honest, 'syllabus-part');
        const ul = add('ul', '', honest); for (const r of SectorPlan.review(sector, check, s, p, today)) { const li = add('li', '', ul, 'review-' + r.level); add('strong', pick(LEVEL[r.level]) + ': ', li); li.append(pick(r.text)); if (r.href && r.href !== 'sector-plan.html#' + sector.id) { li.append(' '); link(t('Open', 'খুলুন'), r.href, li); } }

        const form = add('section', '', root, 'panel plan-settings'); add('h2', t('Your time', 'আপনার হাতে সময়'), form); const fields = add('div', '', form, 'lab-controls');
        const field = (id, name, build) => { const l = add('label', '', fields, 'lab-control'); add('span', name, l); const input = build(l); input.id = id; input.addEventListener('change', () => { const next = { hours: Number(hours.value), daysPerWeek: Number(days.value), start: start.value || null }; if (store(sector.id, next)) { render().then(() => document.getElementById(id)?.focus()); } else { render(); } }); return input; };
        const select = (from, to, value, text) => l => { const el = add('select', '', l); for (let i = from; i <= to; i++) { const o = add('option', text(i), el); o.value = i; } el.value = value; return el; };
        const hours = field('plan-hours', t('Hours a day', 'দিনে কত ঘণ্টা'), select(1, 10, s.hours, n => t(`${n} ${n === 1 ? 'hour' : 'hours'}`, `${num(n)} ঘণ্টা`))), days = field('plan-days', t('Days a week', 'সপ্তাহে কত দিন'), select(1, 7, s.daysPerWeek, n => t(`${n} ${n === 1 ? 'day' : 'days'}`, `${num(n)} দিন`)));
        const start = field('plan-start', t('Start date', 'কবে শুরু করবেন'), l => { const el = add('input', '', l); el.type = 'date'; el.value = s.start || ''; return el; });
        if (!begun) add('p', t('You can also start without the check. Then the plan covers every module in full.', 'যাচাই না দিয়েও শুরু করতে পারেন। তখন পরিকল্পনায় সব মডিউল পুরোপুরি থাকবে।'), form, 'syllabus-part');

        add('h2', t('Your roadmap, step by step', 'আপনার রোডম্যাপ, ধাপে ধাপে'), root, 'sector-heading');
        let ol = null;
        for (const [i, r] of plan.rows.entries()) {
            if (r.module.level !== plan.rows[i - 1]?.module.level) phase(sector, plan, r.module.level);
            ol = r.module.level !== plan.rows[i - 1]?.module.level ? add('ol', '', root, 'plan-rows') : ol;
            const li = add('li', '', ol, 'plan-row' + (r === plan.next ? ' is-next' : '') + (r.proof.proved ? ' is-proved' : '')); li.dataset.module = r.module.id;
            add('span', r.proof.proved ? '✓' : num(i + 1), li, 'syllabus-number' + (r.proof.proved ? ' is-done' : '')); const body = add('div', '', li);
            link(pick(r.module.title), moduleURL(sector, r.module), add('h4', '', body));
            const facts = add('p', '', body, 'plan-facts'); add('span', pick(STATES[r.state]), facts, 'plan-state state-' + r.state);
            add('span', r.proof.proved ? sector.syllabus ? t('Finished', 'শেষ') : t('Proved', 'প্রমাণ আছে') : dates(r.startDate, r.endDate) + ' · ' + t(`${r.days} ${r.days === 1 ? 'day' : 'days'}`, `${num(r.days)} দিন`), facts);
            if (r.proof.proved) continue;
            if (r.skills.length) { const ul = add('ul', '', body, 'plan-skills'); for (const x of r.skills) { const item = add('li', '', ul); chip(x, item); add('strong', pick(x.skill.text), item); mustTag(x.skill, item); add('span', pick(adviceFor(x)), item, 'syllabus-part'); } }
            else if (r.state === 'strong') add('p', t('Shortened, because you answered both questions right. Go straight to the labs and the build task.', 'আপনার দুটি উত্তরই ঠিক, তাই এখানে সময় কম ধরা হয়েছে। সরাসরি ল্যাব ও বানানোর কাজে চলে যান।'), body, 'syllabus-part');
            steps(sector, r, p, body, r === plan.next);
            add('p', proofText(r.proof, sector), body, 'syllabus-part');
        }
        if (plan.totalDays) finishLine(check);
        tutor(sector, root);
    }
    const dates = (from, to) => from === to ? day(from) : day(from) + ' – ' + day(to);
    // The heading of a phase: dates, the goal, and what to have in hand before going on.
    function phase(sector, plan, l) {
        const own = plan.rows.filter(r => r.module.level === l), left = own.filter(r => r.days), box = add('section', '', root, 'plan-phase'), h = add('h3', t(`Phase ${l}: `, `ধাপ ${num(l)}: `) + pick(PHASES[l - 1][0]), box);
        if (left.length) add('span', dates(left[0].startDate, left.at(-1).endDate), h);
        add('p', pick(PHASES[l - 1][1]), box);
        const urgent = own.flatMap(r => r.skills).filter(x => x.skill.must && !x.points); if (urgent.length && left.length) { const p = add('p', t('Most urgent here: ', 'সবার আগে করুন: '), box); add('strong', urgent.map(x => pick(x.skill.text)).join(', '), p); p.append(t('.', '।')); }
        add('p', left.length ? sector.syllabus ? t('Before you go on: every lesson of this phase is passed. Then take the check again and see if your level has moved.', 'পরের ধাপে যাওয়ার আগে এই ধাপের সব পাঠ পাস করুন। তারপর আবার যাচাই দিয়ে দেখুন লেভেল বেড়েছে কি না।') : t('Before you go on: the labs of this phase are finished and your own work is linked. Then take the check again and see if your level has moved.', 'পরের ধাপে যাওয়ার আগে এই ধাপের ল্যাবগুলো শেষ করুন আর নিজের কাজের লিংক দিন। তারপর আবার যাচাই দিয়ে দেখুন লেভেল বেড়েছে কি না।') : t('This phase is finished.', 'এই ধাপ শেষ।'), box, 'syllabus-part');
    }
    // What to do in a module, day by day, for the days this learner needs.
    function steps(sector, r, p, parent, open) {
        const box = add('details', '', parent, 'plan-steps'), m = r.module; box.open = open; add('summary', t('What to do, day by day', 'কোন দিন কী করবেন'), box); const ol = add('ol', '', box);
        const item = (when, text) => { const li = add('li', '', ol); add('strong', when, li); return add('div', text, li); };
        for (const x of r.steps) item(dates(x.startDate, x.endDate), x.step.work ? t('You know this part. Do its labs, then the build task below.', 'এই অংশ আপনি জানেন। তাই শুধু ল্যাবগুলো করুন, তারপর নিচের কাজটি বানান।') : pick(x.step.text));
        const titles = id => sector.syllabus ? lessonTitle(id) : pick(sector.labs.find(l => l.id === id).title);
        const teach = sector.syllabus ? [] : SectorLessons.loaded[sector.id]?.[m.id] || [];
        if (teach.length) { add('h5', t('Lessons', 'পাঠ'), box); const ul = add('ul', '', box, 'plan-labs'); for (const l of teach) { const li = add('li', '', ul), ok = p.lessons?.[sector.id + '/' + l.id]; link((ok ? '✓ ' : '') + pick(l.title), 'sector-lesson.html#' + sector.id + '/' + l.id, li); if (ok) add('span', t(' (passed)', ' (পাস)'), li); } }
        if (m.labs.length) { add('h5', sector.syllabus ? t('Lessons', 'Lesson') : t('Labs', 'ল্যাব'), box); const ul = add('ul', '', box, 'plan-labs'); for (const id of m.labs) { const li = add('li', '', ul), ok = p.labs[sector.id + '/' + id]; link((ok ? '✓ ' : '') + titles(id), sector.syllabus ? 'cpp-lesson.html?skill=' + id : 'lab.html#' + sector.id + '/' + id, li); if (ok) add('span', t(' (finished)', ' (শেষ)'), li); } }
        if (m.build) { add('h5', t('Build this yourself', 'নিজে এটি বানিয়ে ফেলুন'), box); add('p', pick(m.build), box); }
        add('h5', t('Move on when you can say yes to all of these', 'নিচের সবগুলো পারলে পরের মডিউলে যান'), box); const done = add('ul', '', box); m.done.forEach(x => add('li', pick(x), done));
    }
    const lessonTitle = id => { const l = cppLessonContent(id), short = { cpp_basics: 'Value, reference ও function parameter', dsa: 'Binary search', debugging: 'Array/vector-এর সীমা ও debugging', git: 'Git commit-এর শুরুর বিষয়' }; return lang === 'bn' ? l.bn?.title || short[id] || l.title : l.title; };
    // The end of the road: what a professional does. The learner compares with it, nobody signs it.
    function finishLine(check) {
        const box = add('section', '', root, 'sector-pro plan-finish'); add('h2', t('You are ready to apply when', 'কখন বুঝবেন আপনি আবেদনের জন্য তৈরি'), box); const ul = add('ul', '', box); check.pro.forEach(x => add('li', pick(x), ul));
        add('p', t('This list is our own view of the work. It is not a promise of a job.', 'এই তালিকা আমাদের নিজেদের ধারণা থেকে বানানো। এতে চাকরির কোনো নিশ্চয়তা নেই।'), box, 'syllabus-part');
    }
    // Shared wording: what still counts as missing proof.
    function proofText(p, sector) {
        if (sector.syllabus) return t(`Lessons passed: ${p.labs}/${p.labTotal}`, `পাস করা পাঠ: ${num(p.labs)}/${num(p.labTotal)}`);
        const parts = [t(`Labs ${p.labs}/${p.labTotal}`, `ল্যাব ${num(p.labs)}/${num(p.labTotal)}`), t(`goals ${p.lines}/${p.lineTotal}`, `শেখার লক্ষ্য ${num(p.lines)}/${num(p.lineTotal)}`), p.linked ? t('work linked', 'কাজের লিংক দেওয়া আছে') : t('no link to your work', 'কাজের লিংক এখনো দেননি')];
        return t('Proof so far: ', 'এ পর্যন্ত যা প্রমাণ আছে: ') + parts.join(' · ');
    }

    // The files of the Software Engineer path, downloaded only for that path.
    let loading = null;
    const file = src => new Promise((resolve, reject) => { const el = document.createElement('script'); el.src = src; el.onload = resolve; el.onerror = () => { el.remove(); reject(new Error('File did not load')); }; document.head.append(el); });
    const path = () => loading ||= ['careers/cpp-lessons.js', 'careers/cpp-topic-lessons.js', 'careers/cpp-topic-lessons-bn.js', 'careers/se-syllabus.js'].reduce((before, src) => before.then(() => file(src)), Promise.resolve()).then(() => SectorPlan.fromSyllabus(SE_SYLLABUS)).catch(error => { loading = null; throw error; });

    async function render(scroll) {
        const [id, view] = decodeURIComponent(location.hash.slice(1)).split('/'), turn = ++shown, meta = SECTORS.find(s => s.id === id);
        document.documentElement.lang = lang; SkillBridgeNav.setLanguage(lang);
        document.querySelectorAll('#syllabus-language [data-language]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.language === lang)));
        let sector = null, check = null;
        if (meta) { try { [sector, check] = await Promise.all([meta.page ? path() : SkillSectors.load(id), SectorChecks.load(id), meta.page ? null : SectorLessons.load(id).catch(() => null)]); } catch { /* Shown below. */ } }
        if (turn !== shown) return;
        problem = ''; root.replaceChildren(); if (view !== 'check') step = null;
        if (!meta) list();
        else if (check && sector) (view === 'check' ? checkView : view === 'result' ? resultView : planView)(sector, meta, check);
        else { add('p', t('This did not load. Check your connection and try again.', 'পাতাটি খোলেনি। ইন্টারনেট ঠিক আছে কি না দেখে আবার চেষ্টা করুন।'), root).setAttribute('role', 'alert'); button(t('Try again', 'আবার চেষ্টা করুন'), () => render(), root, true); }
        if (scroll) window.scrollTo(0, 0);
    }
    document.querySelectorAll('#syllabus-language [data-language]').forEach(b => b.addEventListener('click', () => { lang = b.dataset.language; try { localStorage.setItem(LANG_KEY, lang); } catch { /* This page only. */ } render(); }));
    window.addEventListener('hashchange', () => { step = null; render(true); });
    window.addEventListener('pageshow', e => { if (e.persisted) render(); });
    render(true);
})();
