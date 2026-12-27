/* "What do I do next?" helper, shared by every SkillBridge page.
   1. A small five-step bar with one next action, worked out from progress already saved in this browser.
   2. Clear messages where a page used to stop learners without saying why (locked quiz, AI practice before the skills check).
   Reads saved progress only. It never changes scores, assessments or evidence. */
const SkillBridgeGuide = (() => {
    const steps = [
        ['career', 'Choose a career', 'ক্যারিয়ার বেছে নিন'],
        ['check', 'Check your skills', 'দক্ষতা যাচাই করুন'],
        ['learn', 'Learn', 'শিখুন'],
        ['practise', 'Practise', 'অনুশীলন করুন'],
        ['progress', 'See your progress', 'অগ্রগতি দেখুন']
    ];
    // The other careers have their own check, roadmap and labs (sector-plan.html, sectors.html).
    function sectorNext(facts) {
        const own = facts.sector || {checked: false, drafted: false, labs: 0, linked: false}, page = 'sector-plan.html#' + encodeURIComponent(facts.goal);
        const done = {career: true, check: own.checked, learn: own.labs > 0, practise: own.linked, progress: false};
        const result = (step, href, text, action) => ({step, href, text, action, done});
        if (!own.checked) return result('check', page + '/check', own.drafted
            ? ['Your skills check is saved. Carry on from where you stopped.', 'আপনার দক্ষতা যাচাই সেভ করা আছে। যেখানে থেমেছিলেন, সেখান থেকেই আবার শুরু করুন।']
            : ['Take the skills check for your career, up to 30 minutes. It finds your level and builds your roadmap.', 'আপনার ক্যারিয়ারের দক্ষতা যাচাই দিন। সময় লাগবে সর্বোচ্চ ৩০ মিনিট। এতে আপনার লেভেল জানা যাবে আর আপনার জন্য রোডম্যাপ তৈরি হবে।'],
            own.drafted ? ['Continue the check', 'যাচাই চালিয়ে যান'] : ['Start the skills check', 'দক্ষতা যাচাই শুরু করুন']);
        if (!own.labs) return result('learn', page, ['Your roadmap is ready. Read the lessons of the first module, then do its lab.', 'আপনার রোডম্যাপ তৈরি। এবার প্রথম মডিউলের পাঠগুলো পড়ুন, তারপর ল্যাবটি করুন।'], ['Open my roadmap', 'আমার রোডম্যাপ খুলুন']);
        if (!own.linked) return result('practise', page, ['You have finished a lab. Now build something of your own and link it as proof.', 'আপনি একটি ল্যাব শেষ করেছেন। এবার নিজে কিছু একটা বানান, আর প্রমাণ হিসেবে তার লিংক দিন।'], ['Open my roadmap', 'আমার রোডম্যাপ খুলুন']);
        return result('learn', page, ['Carry on with the next module that has no proof yet.', 'যে মডিউলের প্রমাণ এখনো দেননি, এবার সেটি করুন।'], ['Open my roadmap', 'আমার রোডম্যাপ খুলুন']);
    }
    // Pure: decides the next action from plain facts, so it can be tested without a browser.
    function next(facts) {
        const lesson = id => 'cpp-lesson.html?skill=' + encodeURIComponent(id);
        const chosen = !!facts.goal || facts.assessed || facts.started || facts.passed.length > 0;
        const done = {career: chosen, check: facts.assessed, learn: facts.passed.length > 0, practise: facts.practised, progress: false};
        const result = (step, href, text, action) => ({step, href, text, action, done});
        if (!chosen && !facts.opened && !facts.learning)
            return result('career', 'journey.html#explore', ['Pick the career you want to aim for. You will see what you already know, get your own roadmap, then learn lesson by lesson and practise in labs.', 'যে কাজ আপনার ভালো লাগে, সেই ক্যারিয়ারটি বেছে নিন। আগে দেখবেন এখন কতটা পারেন। তারপর পাবেন নিজের রোডম্যাপ, একের পর এক পাঠ আর হাতে-কলমে ল্যাব।'], ['See careers', 'ক্যারিয়ার দেখুন']);
        if (facts.goal && facts.goal !== 'software-engineer')
            return sectorNext(facts);
        if (!facts.assessed)
            return result('check', 'cpp.html#assessment', facts.started
                ? ['Your skills check is saved. Carry on from where you stopped.', 'আপনার দক্ষতা যাচাই সেভ করা আছে। যেখানে থেমেছিলেন, সেখান থেকেই আবার শুরু করুন।']
                : ['Answer 16 questions (15–20 minutes) to get a roadmap that fits you.', '১৬টি প্রশ্নের উত্তর দিন (১৫–২০ মিনিট)। তারপর আপনার জন্য একটি রোডম্যাপ তৈরি হবে।'],
                facts.started ? ['Continue the check', 'যাচাই চালিয়ে যান'] : ['Start the skills check', 'দক্ষতা যাচাই শুরু করুন']);
        if (facts.opened) return result('learn', lesson(facts.opened), ['You have a lesson in progress. Finish it with its two-question quiz.', 'আপনি একটি পাঠ শুরু করেছেন। শেষে দুই প্রশ্নের কুইজ দিয়ে পাঠটি শেষ করুন।'], ['Continue my lesson', 'পাঠ চালিয়ে যান']);
        if (!facts.passed.length) return result('learn', 'cpp-roadmap.html', ['Your roadmap is ready. Open the first recommended lesson.', 'আপনার রোডম্যাপ তৈরি। প্রথম পাঠটি খুলুন।'], ['Open my roadmap', 'আমার রোডম্যাপ খুলুন']);
        if (!facts.practised) return result('practise', lesson(facts.passed.at(-1)) + '#practice', ['Well done, you passed a lesson. Now try its exercise.', 'দারুণ! একটি পাঠ পাস করেছেন। এবার এর অনুশীলনটি করুন।'], ['Open the exercise', 'অনুশীলন খুলুন']);
        if (facts.total && facts.passed.length >= facts.total) return result('progress', 'journey.html#impact', ['You passed every lesson. See how far you have come.', 'আপনি সব পাঠ পাস করেছেন। কতটা এগিয়েছেন, দেখে নিন।'], ['See my progress', 'আমার অগ্রগতি দেখুন']);
        return result('learn', 'cpp-roadmap.html', ['Good progress. Choose your next lesson.', 'ভালো এগোচ্ছেন। এবার পরের পাঠ বেছে নিন।'], ['Open my roadmap', 'আমার রোডম্যাপ খুলুন']);
    }
    function facts(storage) {
        const read = key => { try { return JSON.parse(storage.getItem(key)); } catch { return null; } };
        const list = value => Array.isArray(value) ? value : [];
        const records = Object.entries(read('skillbridge.cpp.learning.v1') || {}).filter(([, r]) => r && typeof r === 'object');
        const byTime = field => (a, b) => (Date.parse(a[1][field]) || 0) - (Date.parse(b[1][field]) || 0);
        const passed = records.filter(([, r]) => r.studiedAt && r.check?.passed).sort(byTime('studiedAt')).map(([id]) => id);
        const opened = records.filter(([id, r]) => r.openedAt && !passed.includes(id)).sort(byTime('openedAt')).at(-1)?.[0] || null;
        const hasText = work => Object.values(work?.solutions || {}).some(text => typeof text === 'string' && text.trim());
        let practised = hasText(read('skillbridge.cpp.work.v1'));
        for (let i = 0; i < storage.length && !practised; i++) { const key = storage.key(i); if (/^skillbridge\.cpp\.lessonWork\./.test(key)) practised = hasText(read(key)); }
        const assessed = list(read('skillbridge.cpp.adaptiveAssessments.v3')).length > 0 || list(read('skillbridge.cpp.assessments.v2')).length > 0 || !!read('skillbridge.cpp.baseline.v1');
        const ratings = !!read('skillbridge.cpp.ratings.v1')?.ratings;
        const goal = read('skillbridge.careerJourney.v1')?.goal;
        const own = typeof goal === 'string' ? (read('skillbridge.sectorPlans.v1') || {})[goal] : null, labs = Object.keys((read('skillbridge.sectors.v1') || {}).labs || {});
        const sector = {checked: list(own?.checks).length > 0, drafted: Object.keys(own?.draft?.picks || {}).length > 0, labs: labs.filter(key => key.startsWith(goal + '/')).length, linked: Object.values(own?.proof || {}).some(p => typeof p?.link === 'string' && p.link)};
        return {goal: typeof goal === 'string' ? goal : null, sector, learning: false, ratings, assessed, started: list(read('skillbridge.cpp.adaptiveDraft.v3')?.results).length > 0, opened, passed, practised,
            total: typeof CPP_LESSONS !== 'undefined' ? Object.keys(CPP_LESSONS).length + (typeof CPP_TOPIC_LESSONS !== 'undefined' ? Object.keys(CPP_TOPIC_LESSONS).length : 0) : 0};
    }
    if (typeof document === 'undefined') return {steps, next, facts};

    const main = document.querySelector('main'), page = location.pathname.split('/').pop();
    const bangla = () => { try { return localStorage.getItem('skillbridge.cpp.lessonLanguage.v1') === 'bn'; } catch { return false; } };
    const t = pair => pair[bangla() ? 1 : 0];
    const el = (tag, text, parent, className) => { const n = document.createElement(tag); if (text) n.textContent = text; if (className) n.className = className; parent?.append(n); return n; };
    const link = (pair, href, parent, className) => { const a = el('a', t(pair), parent, className); a.href = href; return a; };
    const onLesson = page === 'cpp-lesson.html';
    let bar = null, painted = '';
    function paintBar(f) {
        if (onLesson || !main) return;   // Lesson pages already show their own three steps.
        const n = next(f), here = page + (location.hash || (page === 'cpp.html' ? '#assessment' : ''));
        const signature = JSON.stringify([n, here, bangla(), f.passed.length]);
        if (signature === painted) return;
        painted = signature;
        if (!bar) { bar = el('section', '', null, 'next-step-bar'); main.before(bar); }
        bar.replaceChildren(); bar.lang = bangla() ? 'bn' : 'en'; bar.setAttribute('aria-label', t(['Your next step', 'আপনার পরের ধাপ']));
        const list = el('ol', '', bar, 'next-step-list');
        steps.forEach(([id, en, bn], i) => {
            const li = el('li', '', list), state = id === n.step ? 'current' : n.done[id] ? 'done' : 'todo';
            li.dataset.state = state;
            if (state === 'current') li.setAttribute('aria-current', 'step');
            el('span', state === 'done' ? '✓' : bangla() ? '১২৩৪৫'[i] : String(i + 1), li, 'next-step-dot').setAttribute('aria-hidden', 'true');
            el('span', t([en, bn]) + (id === 'learn' && f.total && (f.goal === 'software-engineer' || !f.goal && f.passed.length) ? ' ' + (t(['en', 'bn']) === 'bn' ? `${f.passed.length}/${f.total}`.replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]) : f.passed.length + '/' + f.total) : ''), li);
            if (state === 'done') el('span', t([' (done)', ' (শেষ)']), li, 'sr-only');
        });
        const row = el('div', '', bar, 'next-step-action'), text = el('p', '', row);
        el('strong', t(['Next: ', 'এরপর: ']), text); text.append(t(n.text));
        // No button that only leads back to the page the learner is already on.
        if (n.href !== here) link(n.action, n.href, row, 'button button-primary next-step-button');
    }
    // AI practice needs a finished skills check. Say so, and offer a way forward.
    function paintPractice(f) {
        const generate = document.querySelector('#generate-cpp-ai-plan');
        if (!generate) return;
        const blocked = (!f.ratings || !f.assessed) && !document.querySelector('#cpp-ai-plan-output textarea');
        let box = document.querySelector('#practice-needs-check');
        if (!blocked) { box?.remove(); generate.hidden = false; return; }
        generate.hidden = true;
        if (box?.lang === (bangla() ? 'bn' : 'en')) return;
        box?.remove();
        box = el('div', '', null, 'guide-note'); box.id = 'practice-needs-check'; box.lang = bangla() ? 'bn' : 'en';
        el('h3', t(['First, finish your skills check', 'আগে দক্ষতা যাচাই শেষ করুন']), box);
        el('p', t(['The AI writes exercises from your results, so it needs them first. After that, each exercise has a box to type your answer in.', 'আপনার ফল দেখে AI অনুশীলন তৈরি করে, তাই আগে ফল দরকার। এরপর প্রতিটি অনুশীলনে উত্তর লেখার জায়গা পাবেন।']), box);
        const actions = el('div', '', box, 'guide-actions');
        link(['Go to the skills check', 'দক্ষতা যাচাইয়ে যান'], '#assessment', actions, 'button button-primary');
        link(['Or open a lesson with its own exercise', 'অথবা এমন একটি পাঠ খুলুন, যাতে অনুশীলন আছে'], 'cpp-roadmap.html', actions);
        generate.before(box);
    }
    // The quiz stays locked until the lesson is marked as studied. It used to be greyed out with no reason.
    function paintLock() {
        const fields = document.querySelector('#lesson-check-fields');
        if (!fields || document.body.dataset.lessonPlayer === 'true') return;
        const locked = fields.disabled;
        let box = document.querySelector('#check-locked');
        if (!locked) { box?.remove(); return; }
        if (box?.lang === (bangla() ? 'bn' : 'en')) return;
        box?.remove();
        box = el('div', '', null, 'guide-note'); box.id = 'check-locked'; box.lang = bangla() ? 'bn' : 'en';
        el('h3', t(['These questions are locked', 'প্রশ্নগুলো এখনো খোলেনি']), box);
        el('p', t(['Read the lesson first. When you have read it, unlock the questions and choose your answers.', 'আগে পাঠটি পড়ুন। পড়া শেষ হলে প্রশ্নগুলো খুলে উত্তর দিন।']), box);
        const actions = el('div', '', box, 'guide-actions');
        const unlock = el('button', t(['I have read it, unlock the questions', 'পড়া শেষ, প্রশ্ন খুলুন']), actions, 'button button-primary');
        unlock.type = 'button'; unlock.addEventListener('click', () => document.querySelector('#mark-studied').click());
        link(['Read the lesson', 'পাঠটি পড়ুন'], '#lesson', actions);
        document.querySelector('#lesson-check-form').before(box);
    }
    function paint() {
        let f; try { f = {...facts(localStorage), learning: page !== 'journey.html'}; } catch { return; }   // Storage blocked: pages keep their own messages.
        paintBar(f); paintPractice(f); paintLock();
    }
    let queued = false;
    const later = () => { if (!queued) { queued = true; setTimeout(() => { queued = false; paint(); }, 0); } };
    for (const name of ['hashchange', 'pageshow', 'storage']) window.addEventListener(name, later);
    for (const name of ['click', 'change', 'cpp-lesson-language', 'cpp-adaptive-saved', 'cpp-adaptive-answer-saved', 'cpp-lesson-check-saved', 'cpp-solution-saved', 'cpp-assessment-saved']) document.addEventListener(name, later);
    paint();
    return {steps, next, facts, paint};
})();
if (typeof module !== 'undefined') module.exports = SkillBridgeGuide;
