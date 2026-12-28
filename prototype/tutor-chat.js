/* How a talk with the tutor looks and moves, shared by every tutor box. The learner's words stand on the right in the page
   colour, the tutor's on the left with its sign, so nobody mixes them up. After a question the box stays at that question
   and its answer appears right below it. Text only: nothing here reads or sends a message. */
const TutorChat = (() => {
    const make = (tag, cls, parent, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; parent.append(n); return n; };
    function row(log, role, name, body = 'lesson-tutor-msg', tag = 'article') {
        const mine = role === 'user', el = make(tag, 'chat-row ' + (mine ? 'chat-learner' : 'chat-tutor'), log), who = make('div', 'chat-who', el);
        if (!mine) make('span', 'chat-sign', who, 'AI').setAttribute('aria-hidden', 'true');
        make('strong', '', who, name);
        return make('div', body, el);
    }
    // Under an answer that the AI wrote just now. Prepared and reviewed texts do not need it.
    const LIVE = { en: 'The AI wrote this just now. It can contain mistakes, so check important points in the lesson.', bn: 'এই উত্তরটি AI এইমাত্র লিখেছে। এতে ভুল থাকতে পারে, তাই জরুরি কথাগুলো পাঠের সঙ্গে মিলিয়ে নিন।' };
    const PREPARED = /SkillBridge prepared this answer beforehand|SkillBridge আগে থেকে তৈরি করে রেখেছে/;
    function note(parent, language, texts = LIVE) { return make('p', 'chat-live', parent, texts[language === 'bn' ? 'bn' : 'en']); }
    function live(body, content, language) { if (!PREPARED.test(content)) note(body.parentElement, language); }
    // Three quiet dots where the answer will be. The status line under the box says the same for screen readers.
    function waiting(log, name) { const dots = row(log, 'assistant', name, 'chat-dots', 'div'); dots.parentElement.setAttribute('aria-hidden', 'true'); for (let i = 0; i < 3; i++) make('i', '', dots); }
    // draw() builds the box again. Afterwards the page has not moved, and the box shows the newest question, or the place the reader was at.
    function draw(state, find, build) {
        const old = find(), top = old ? old.scrollTop : 0, page = window.scrollY, count = state.messages.length, more = state.shown !== undefined && (count > state.shown || state.busy && !state.waited);
        build();
        if (window.scrollY !== page) window.scrollTo({ top: page, behavior: 'instant' });
        const log = find(); if (!log) return;
        const rows = log.querySelectorAll('.chat-row'), asked = [...log.querySelectorAll('.chat-learner')].at(-1);
        if (more && rows.length) rows[rows.length - 1].classList.add('is-new');
        const target = asked ? asked.offsetTop - log.offsetTop - 4 : 0;
        const behavior = matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth';
        if (more && old) { log.scrollTop = top; log.scrollTo({ top: target, behavior }); }
        else log.scrollTop = state.shown === undefined || !old ? target : top;
        // The box can be taller than what is left of the window above the question field: bring the question into the upper part of it.
        const edge = more && asked ? asked.getBoundingClientRect().top - (log.scrollHeight > log.clientHeight ? Math.min(target, log.scrollHeight - log.clientHeight) - log.scrollTop : 0) : 0;
        if (more && asked && (edge < 84 || edge > innerHeight * .4)) window.scrollBy({ top: edge - 84, behavior });
        state.shown = count; state.waited = state.busy;
    }
    return { row, note, live, waiting, draw };
})();
if (typeof module !== 'undefined') module.exports = TutorChat;
