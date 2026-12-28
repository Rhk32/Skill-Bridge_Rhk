/* One "Ask AI Tutor" panel, used on lesson pages and in the career sectors. The page supplies the texts and
   the request; the panel keeps the conversation in this tab only. When the tutor asks the learner a question
   first, its answer choices become buttons. */
const TutorPanel = (() => {
    const LANG_KEY = 'skillbridge.cpp.lessonLanguage.v1';
    const pageLanguage = () => { try { return localStorage.getItem(LANG_KEY) === 'bn' ? 'bn' : 'en'; } catch { return 'en'; } };
    const UI = {
        en: { title: 'Ask AI Tutor', question: 'Your question', send: 'Ask', loading: 'Thinking…', you: 'You', tutor: 'Tutor', start: 'Quick start', choose: 'Choose an answer, or type your own', deeper: 'Do you want this answer deeper or more exact?', more: [['Go deeper', 'Explain your last answer in more depth, step by step, with a harder example.'], ['Make it more exact', 'Make your last answer more exact: the precise terms, the limits and every important exception.'], ['Show more real uses', 'Show me two more real situations where this idea is used, and how.'], ['Test me on this', 'Ask me one question about this topic to test me.']], error: 'The tutor could not answer this time. Your question is still in the box: press Ask again, or ask it in a shorter way.', privacy: 'Questions are sent to an AI service (GroqCloud, or Google Gemini as a backup). Do not share personal information. Tutor replies can be wrong; check them against the lesson.' },
        bn: { title: 'AI টিউটরকে জিজ্ঞেস করুন', question: 'আপনার প্রশ্ন', send: 'জিজ্ঞেস করুন', loading: 'ভাবছি…', you: 'আপনি', tutor: 'টিউটর', start: 'যা দিয়ে শুরু করতে পারেন', choose: 'একটি উত্তর বেছে নিন, অথবা নিজে লিখুন', deeper: 'উত্তরটি কি আরও গভীরভাবে, নাকি আরও নিখুঁতভাবে জানতে চান?', more: [['আরও গভীরে যান', 'আগের উত্তরটি আরও গভীরভাবে, ধাপে ধাপে বুঝিয়ে দিন। আগের চেয়ে একটু কঠিন একটি উদাহরণ দিন।'], ['আরও নিখুঁত করে বলুন', 'আগের উত্তরটি আরও নিখুঁত করে বলুন। ঠিক সংজ্ঞা, সীমা আর দরকারি সব ব্যতিক্রম বলুন।'], ['বাস্তব ব্যবহার আরও দেখান', 'এই ধারণাটি বাস্তবে আর কোথায় কীভাবে ব্যবহার হয়, এমন আরও দুটি উদাহরণ দেখান।'], ['আমাকে যাচাই করুন', 'এই বিষয়টি নিয়ে আমাকে একটি প্রশ্ন করে যাচাই করুন।']], error: 'টিউটর এবার উত্তর দিতে পারেনি। আপনার প্রশ্ন ঘরেই আছে। আবার পাঠান, অথবা ছোট করে লিখুন।', privacy: 'আপনার প্রশ্ন একটি AI সেবায় পাঠানো হয় (GroqCloud, সেটি না চললে Google Gemini)। ব্যক্তিগত তথ্য লিখবেন না। টিউটর ভুল করতে পারে, তাই পাঠের সঙ্গে মিলিয়ে নিন।' }
    };
    // Kept while the page is open, so a redraw or a language switch does not lose the conversation.
    const threads = new Map();
    // texts: {en:{intro, quick:[...]}, bn:{...}}; request(question, history, language) returns the body to send.
    function mount(host, { key, texts, request, inputId = 'tutor-question', heading = 'h2', language = pageLanguage }) {
        if (!threads.has(key)) threads.set(key, { messages: [], busy: false, status: '', draft: '' });
        const state = threads.get(key);
        const el = (tag, text, parent, className) => { const n = document.createElement(tag); if (text !== undefined) n.textContent = text; if (className) n.className = className; parent.appendChild(n); return n; };
        const press = (text, parent, run) => { const b = el('button', text, parent, 'button button-secondary'); b.type = 'button'; b.disabled = state.busy; b.addEventListener('click', run); return b; };
        let shown = language();
        function render() {
            shown = language(); state.render = render;
            const t = UI[shown], own = texts[shown];
            host.replaceChildren(); host.lang = shown; host.setAttribute('aria-label', t.title);
            el(heading, t.title, host); el('p', own.intro, host, 'muted');
            if (!state.messages.length) { const quick = el('div', undefined, host, 'tutor-quick'); quick.setAttribute('role', 'group'); quick.setAttribute('aria-label', t.start); own.quick.forEach(q => press(q, quick, () => ask(q))); }
            const log = el('div', undefined, host, 'lesson-tutor-log'); log.setAttribute('role', 'log'); log.setAttribute('aria-label', t.title); let lastRow = null;
            for (const m of state.messages) {
                const row = lastRow = el('article', undefined, log); el('strong', m.role === 'user' ? t.you : t.tutor, row);
                const body = el('div', undefined, row, 'lesson-tutor-msg');
                // The choices are buttons under the newest reply, so they are not listed twice.
                const content = m === state.messages.at(-1) && m.options?.length ? m.content.replace(m.options.map(o => '- ' + o).join('\n'), '').trim() : m.content;
                if (m.role === 'assistant' && typeof CppTutorMarkdown !== 'undefined') CppTutorMarkdown.render(content, body); else body.textContent = content;
            }
            const last = state.messages.at(-1);
            if (last?.options?.length && !state.busy) { const choices = el('div', undefined, host, 'tutor-quick'); choices.setAttribute('role', 'group'); choices.setAttribute('aria-label', t.choose); el('p', t.choose, choices, 'muted'); last.options.forEach(o => press(o, choices, () => ask(o))); }
            else if (last?.role === 'assistant' && last.more && !state.busy) deeper(host, shown, ask);
            const st = el('p', state.busy ? t.loading : t[state.status] || state.status, host); st.setAttribute('role', 'status'); st.setAttribute('aria-live', 'polite');
            const form = el('form', undefined, host), label = el('label', t.question, form), input = el('textarea', undefined, form);
            input.id = inputId; label.htmlFor = input.id; input.maxLength = 1000; input.rows = 3; input.value = state.draft; input.disabled = state.busy; input.addEventListener('input', () => { state.draft = input.value; });
            const send = el('button', state.busy ? t.loading : t.send, form, 'button button-primary'); send.type = 'submit'; send.disabled = state.busy;
            form.addEventListener('submit', e => { e.preventDefault(); ask(state.draft); });
            el('p', t.privacy, host, 'muted');
            // Start reading at the top of the newest reply, not at its end.
            if (lastRow && last.role === 'assistant') log.scrollTop = lastRow.offsetTop - log.offsetTop; else log.scrollTop = log.scrollHeight;
        }
        async function ask(text) {
            const question = text.trim(); if (!question || state.busy) return;
            const history = state.messages.slice(-6).map(m => ({ role: m.role, content: m.content })); if (history.length % 2) history.shift();
            state.busy = true; state.status = ''; state.draft = ''; state.messages.push({ role: 'user', content: question }); state.render();
            try {
                const res = await fetch('/api/cpp/tutor', { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(35000), body: JSON.stringify(request(question, history, language())) });
                const data = await res.json();
                if (!res.ok) { state.status = res.status === 429 || res.status === 503 ? CppMistakeHelp.limitedText(res, language()) : 'error'; throw Error('unavailable'); }
                if (typeof data?.help?.reply !== 'string' || !data.help.reply.trim()) throw Error('invalid');
                const options = Array.isArray(data.help.options) ? data.help.options.filter(o => typeof o === 'string' && o.trim()).slice(0, 4) : [];
                state.messages.push({ role: 'assistant', content: data.help.reply, options, more: !data.help.source });
            } catch { state.status ||= 'error'; state.messages.pop(); state.draft = question; }
            finally { state.busy = false; state.render(); }
        }
        render();
        return { render, sync: () => { if (language() !== shown) render(); } };
    }
    // After every real answer the tutor asks whether to go on: deeper, more exact, more uses, or a test.
    function deeper(parent, language, run) {
        const t = UI[language], box = document.createElement('div'), ask = document.createElement('p'); box.className = 'tutor-quick tutor-deeper'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', t.deeper); ask.className = 'muted'; ask.textContent = t.deeper; box.append(ask);
        for (const [label, question] of t.more) { const b = document.createElement('button'); b.type = 'button'; b.className = 'button button-secondary'; b.textContent = label; b.addEventListener('click', () => run(question)); box.append(b); }
        parent.append(box);
    }
    return { mount, deeper, UI, pageLanguage, LANG_KEY };
})();
if (typeof module !== 'undefined') module.exports = TutorPanel;
