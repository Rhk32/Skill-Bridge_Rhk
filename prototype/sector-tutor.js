/* The AI tutor inside the career sectors: "Ask AI Tutor" for a sector, module or lab, "Check my work" in a
   lab, and "Explain my mistake" under a missed skills-check question. The page sends only IDs, the question
   and the learner's own work; the server reads the sector files and never sends a lab's solution to the AI.
     SectorTutor.mount(el)         el: data-sector, optional data-module, data-lab; in a lab el.getWork = () => text
     SectorTutor.mountMistake(el)  el: data-sector, data-question, data-answer (-1 means "I don't know") */
const SectorTutor = (() => {
    const TEXTS = {
        sector: { en: { intro: 'Ask anything about this field, or let the tutor teach you a part of it. If it needs to know something first, it will ask you. Questions from any other subject you study are welcome too.', quick: ['Where should I start in this sector?', 'Teach me the most important idea in this field', 'What does a normal working day look like in this job?'] },
            bn: { intro: 'এই সেক্টর নিয়ে যা জানতে চান জিজ্ঞেস করুন, অথবা কোনো একটি অংশ টিউটরের কাছে শিখুন। দরকার হলে টিউটর আগে আপনাকে একটি প্রশ্ন করবে। পড়াশোনার অন্য যেকোনো বিষয়ের প্রশ্নও করতে পারেন।', quick: ['এই সেক্টরে আমি কোথা থেকে শুরু করব?', 'এখানকার সবচেয়ে জরুরি বিষয়টি শেখান', 'এই কাজে একটা সাধারণ দিন কেমন যায়?'] } },
        module: { en: { intro: 'Ask about this module, or let the tutor teach it to you step by step.', quick: ['Teach me this module step by step', 'Show me where this is used in a real job', 'Ask me a question to test me on this module'] },
            bn: { intro: 'এই মডিউল নিয়ে প্রশ্ন করুন, অথবা টিউটরের কাছে ধাপে ধাপে শিখুন।', quick: ['এই মডিউলটি আমাকে ধাপে ধাপে শেখান', 'সত্যিকারের কাজে এটি কোথায় লাগে দেখান', 'এই মডিউল থেকে আমাকে একটি প্রশ্ন করুন'] } },
        lab: { en: { intro: 'Stuck? Ask about the idea behind this lab. The tutor gives you the next step, not the finished lab.', quick: ['Teach me the idea behind this lab', 'What should my first step be?'] },
            bn: { intro: 'আটকে গেছেন? এই ল্যাবের বিষয়টি নিয়ে প্রশ্ন করুন। টিউটর পরের ধাপটি বলে দেবে, কিন্তু পুরো ল্যাব করে দেবে না।', quick: ['এই ল্যাবের বিষয়টি আমাকে শেখান', 'আমি প্রথমে কী করব?'] } }
    };
    const WORK = {
        en: { check: 'Check my work', checking: 'The AI is reading your work line by line…', short: 'Do a part of the lab first, then ask for a check.', long: 'Your work must be under 6000 characters.', failed: 'The review did not work this time. Please press the button again.', privacy: 'Your work is sent to an AI service. Do not include passwords or personal information.' },
        bn: { check: 'আমার কাজ দেখে দিন', checking: 'AI আপনার কাজ এক এক লাইন করে পড়ছে…', short: 'আগে ল্যাবের কিছুটা নিজে করুন, তারপর দেখতে দিন।', long: 'আপনার কাজ ৬০০০ অক্ষরের বেশি হতে পারবে না।', failed: 'এবার AI কাজটি দেখতে পারেনি। বোতামটি আবার চাপুন।', privacy: 'আপনার কাজ একটি AI সেবায় পাঠানো হয়। পাসওয়ার্ড বা ব্যক্তিগত তথ্য দেবেন না।' }
    };
    const reviews = new Map();   // The last review of each lab, kept while the page is open.
    const add = (tag, text, parent, className) => { const n = document.createElement(tag); if (text !== undefined) n.textContent = text; if (className) n.className = className; parent.appendChild(n); return n; };

    function checkWork(host, place, getWork) {
        const key = place.sector + '/' + place.lab, t = WORK[TutorPanel.pageLanguage()];
        host.lang = TutorPanel.pageLanguage();
        const button = add('button', t.check, host, 'button button-primary'), status = add('p', '', host), out = add('div', undefined, host);
        button.type = 'button'; status.setAttribute('role', 'status'); add('p', t.privacy, host, 'muted');
        if (reviews.has(key)) CodeReview.render(out, reviews.get(key));
        button.addEventListener('click', async () => {
            const code = String(getWork() ?? '').trim();
            if (code.replace(/\s/g, '').length < 3) { status.textContent = t.short; return; }
            if (code.length > 6000) { status.textContent = t.long; return; }
            button.disabled = true; status.textContent = t.checking; out.replaceChildren(); reviews.delete(key);
            try {
                const res = await fetch('/api/cpp/review', { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(55000), body: JSON.stringify({ sector: place.sector, lab: place.lab, code, language: TutorPanel.pageLanguage() }) });
                const data = await res.json();
                if (!res.ok) throw Object.assign(Error('unavailable'), { limited: [429, 503].includes(res.status) && CppMistakeHelp.limitedText(res, TutorPanel.pageLanguage()) });
                reviews.set(key, data.review); status.textContent = ''; CodeReview.render(out, data.review);
            } catch (error) { reviews.delete(key); out.replaceChildren(); status.textContent = error.limited || t.failed; }
            finally { button.disabled = false; }
        });
    }
    function mount(el) {
        const place = { sector: el.dataset.sector, module: el.dataset.module || null, lab: el.dataset.lab || null };
        if (!place.sector) return null;
        el.replaceChildren(); el.classList.add('sector-tutor');
        if (place.lab && typeof el.getWork === 'function') checkWork(add('section', undefined, el, 'panel sector-check-work'), place, () => el.getWork());
        const kind = place.lab ? 'lab' : place.module ? 'module' : 'sector', id = [place.sector, place.module, place.lab].filter(Boolean).join('-');
        return TutorPanel.mount(add('section', undefined, el, 'panel lesson-tutor'), { key: 'sector:' + id, texts: TEXTS[kind], inputId: 'tutor-' + id, heading: 'h3',
            request: (question, history, language) => ({ version: 2, ...place, language, question, history, interaction: null }) });
    }
    function mountMistake(el) {
        const { sector, question } = el.dataset, answer = Number(el.dataset.answer);
        if (!sector || !question || !Number.isInteger(answer)) return null;
        el.replaceChildren();
        return CppMistakeHelp.mount(el, { key: ['sector-check', sector, question, answer].join(':'), request: () => ({ place: { sector, module: null, lab: null }, interaction: { type: 'check', questionId: question, answer } }) });
    }
    return { mount, mountMistake };
})();
if (typeof window !== 'undefined') window.SectorTutor = SectorTutor;
if (typeof module !== 'undefined') module.exports = SectorTutor;
