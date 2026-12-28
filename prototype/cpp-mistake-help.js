/* "Explain my mistake": one button under a wrong quiz answer or a practice attempt. The tutor then shows
   where it went wrong, the right form, why it is right and how to avoid it, and takes short follow-up
   questions about the same mistake. Nothing is graded here. Conversations stay in this page only. */
const CppMistakeHelp = (() => {
    const UI = {
        en: { explain: 'Explain my mistake', loading: 'The tutor is reading your answer…', follow: 'Ask about this mistake', send: 'Ask', you: 'You', tutor: 'Tutor',
            error: 'The tutor could not answer this time. Please press the button again.', limited: 'The tutor is busy or its limit was reached. Please try again in a minute.',
            short: 'Write your attempt in the box first. A few lines are enough.', long: 'Your answer must be under 6000 characters.',
            first: 'Please explain my mistake and show me the right form.', privacy: 'Your answer is sent to an AI service.' },
        bn: { explain: 'আমার ভুলটি বুঝিয়ে দিন', loading: 'টিউটর আপনার উত্তর পড়ছে…', follow: 'এই ভুলটি নিয়ে আরও জানতে চান?', send: 'জিজ্ঞেস করুন', you: 'আপনি', tutor: 'টিউটর',
            error: 'টিউটর এবার উত্তর দিতে পারেনি। বোতামটি আবার চাপুন।', limited: 'টিউটর এখন ব্যস্ত, অথবা এখনকার মতো ব্যবহারের সীমা শেষ। এক মিনিট পরে আবার চেষ্টা করুন।',
            short: 'আগে ঘরে নিজের মতো করে কিছু লিখুন। কয়েক লাইন হলেই হবে।', long: 'আপনার উত্তর 6000 অক্ষরের মধ্যে হতে হবে।',
            first: 'আমার ভুলটি বুঝিয়ে দিন, আর ঠিকটা কেমন হবে দেখান।', privacy: 'আপনার উত্তর একটি AI সেবায় পাঠানো হয়।' }
    };
    // The server says how long to wait. The free limits renew by the minute and by the day.
    function limitedText(response, language) {
        const seconds = Number(response?.headers?.get?.('retry-after')), bn = language === 'bn';
        if (!(seconds > 90)) return UI[bn ? 'bn' : 'en'].limited;
        const hours = seconds >= 5400, n = Math.ceil(seconds / (hours ? 3600 : 60));
        return bn ? `এখনকার মতো ফ্রি AI ব্যবহারের সীমা শেষ। প্রায় ${n} ${hours ? 'ঘণ্টা' : 'মিনিট'} পরে আবার চেষ্টা করুন। পাঠ, ল্যাব ও কুইজ আগের মতোই চলবে।` : `The free AI limit is used up for now. Please try again in about ${n} ${hours ? 'hours' : 'minutes'}. Lessons, labs and quizzes still work.`;
    }
    // Kept while the page is open, so a language switch or redraw does not spend another AI call.
    const threads = new Map();
    const pageLanguage = () => { try { return localStorage.getItem('skillbridge.cpp.lessonLanguage.v1') === 'bn' ? 'bn' : 'en'; } catch { return 'en'; } };

    // request(): {lessonId, activityId, interaction} for the current attempt, or {place, interaction} in a
    // career sector, or {problem: 'short'|'long'}.
    function mount(parent, { key, request, language = pageLanguage }) {
        const host = document.createElement('div');
        host.className = 'mistake-help';
        parent.appendChild(host);
        const thread = () => { if (!threads.has(key)) threads.set(key, { messages: [], sent: null, draft: '', status: '', busy: false }); return threads.get(key); };
        const el = (tag, text, target, cls) => { const n = document.createElement(tag); if (text !== undefined) n.textContent = text; if (cls) n.className = cls; target.appendChild(n); return n; };
        const render = () => TutorChat.draw(thread(), () => host.querySelector('.mistake-log'), build);
        function build() {
            const state = thread(), t = UI[language()];
            state.render = render;
            host.replaceChildren(); host.lang = language();
            const button = el('button', state.busy ? t.loading : t.explain, host, 'button button-secondary');
            button.type = 'button'; button.dataset.explainMistake = 'true'; button.disabled = state.busy;
            button.addEventListener('click', () => start());
            const status = el('p', state.busy ? t.loading : t[state.status] || state.status, host, 'mistake-status');
            status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite');
            if (!state.messages.length) return;
            const log = el('div', undefined, host, 'mistake-log'); log.setAttribute('role', 'log'); log.setAttribute('aria-label', t.explain);
            state.messages.forEach((m, i) => {
                if (!i) return; // The first message is the button press itself.
                const body = TutorChat.row(log, m.role, m.role === 'user' ? t.you : t.tutor);
                if (m.role === 'assistant' && typeof CppTutorMarkdown !== 'undefined') CppTutorMarkdown.render(m.content, body); else body.textContent = m.content;
                if (m.role === 'assistant' && m.live) TutorChat.live(body, m.content, language());
            });
            if (state.busy) TutorChat.waiting(log, t.tutor);
            if (state.messages.length < 2) return;
            const form = el('form', undefined, host);
            const label = el('label', t.follow, form), input = el('textarea', undefined, form);
            input.id = 'mistake-' + key.replace(/[^\w-]/g, '-'); label.htmlFor = input.id; input.rows = 2; input.maxLength = 1000; input.value = state.draft; input.disabled = state.busy;
            input.addEventListener('input', () => { state.draft = input.value; });
            const send = el('button', t.send, form, 'button button-secondary'); send.type = 'submit'; send.disabled = state.busy;
            form.addEventListener('submit', event => { event.preventDefault(); const question = state.draft.trim(); if (question && !state.busy) ask(question, true); });
            el('p', t.privacy, host, 'muted');
        }
        function start() {
            const state = thread(), current = request();
            if (state.busy) return;
            if (current.problem) { state.status = current.problem; render(); return; }
            state.sent = current; state.messages = []; state.draft = '';
            ask(UI[language()].first, false);
        }
        async function ask(question, followUp) {
            const state = thread(), before = state.messages, history = before.slice(-6).map(m => ({ role: m.role, content: m.content }));
            state.busy = true; state.status = ''; state.messages = [...before, { role: 'user', content: question }]; if (followUp) state.draft = '';
            state.render();
            try {
                const response = await fetch('/api/cpp/tutor', { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(35000),
                    body: JSON.stringify({ version: 2, ...(state.sent.place || { lessonId: state.sent.lessonId, activityId: state.sent.activityId }), language: language(), question, history, interaction: { ...state.sent.interaction, followUp } }) });
                const data = await response.json();
                if (!response.ok) { state.status = [429, 503].includes(response.status) ? limitedText(response, language()) : 'error'; throw Error('unavailable'); }
                if (typeof data?.help?.reply !== 'string' || !data.help.reply.trim()) throw Error('invalid');
                state.messages = [...state.messages, { role: 'assistant', content: data.help.reply, live: !data.help.source }];
            } catch { state.status ||= 'error'; state.messages = before; if (followUp) state.draft = question; }
            finally { state.busy = false; state.render(); }
        }
        host.redraw = render; render();
        return render;
    }
    // The language buttons of the page: every box on it follows.
    if (typeof document !== 'undefined') document.addEventListener?.('skillbridge-language', () => document.querySelectorAll('.mistake-help').forEach(box => box.redraw?.()));
    // A practice attempt: anything shorter than a few words is not an attempt yet.
    const attempt = text => { const value = text.trim(); return value.replace(/\s/g, '').length < 15 ? { problem: 'short' } : value.length > 6000 ? { problem: 'long' } : { submission: value }; };
    return { mount, attempt, limitedText };
})();
if (typeof module !== 'undefined') module.exports = CppMistakeHelp;
