/* "Ask AI Tutor" at the bottom of every lesson page. Always visible. It teaches the lesson or any part of it,
   with different examples and hints; the server never gives the knowledge-check answers or the full practice
   solution. Same /api/cpp/tutor endpoint, budget, rate limits and answer-leak protection as the rest of the
   tutor. The core lesson's own per-activity tutor is separate. */
(function () {
    const TEXTS = {
        en: { intro: 'Ask anything about this lesson, or let the tutor teach it to you step by step. If it needs to know something first, it will ask you. Try the quiz questions yourself first; if you get one wrong, press "Explain my mistake" under it. Questions from any other subject you study are welcome too.',
            quick: ['Teach me this lesson step by step', 'Show me where this is used in a real job', 'Ask me a question to test me on this lesson'] },
        bn: { intro: 'এই পাঠ নিয়ে যা জানতে চান জিজ্ঞেস করুন, অথবা টিউটরের কাছে ধাপে ধাপে শিখুন। দরকার হলে টিউটর আগে আপনাকে একটি প্রশ্ন করবে। কুইজের উত্তর আগে নিজে দিন। ভুল হলে তার নিচে "আমার ভুলটি বুঝিয়ে দিন" চাপুন। পড়াশোনার অন্য যেকোনো বিষয়ের প্রশ্নও করতে পারেন।',
            quick: ['এই পাঠটি আমাকে ধাপে ধাপে শেখান', 'আসল কাজে এটি কোথায় লাগে, দেখান', 'এই পাঠ থেকে আমাকে একটি প্রশ্ন করুন'] }
    };
    function init() {
        const id = new URLSearchParams(window.location.search).get('skill');
        const main = document.querySelector('main');
        if (!main || typeof cppLessonContent !== 'function' || !id) return;
        try { if (!cppLessonContent(id)) return; } catch { return; }
        const host = document.createElement('section');
        host.id = 'lesson-tutor'; host.className = 'panel lesson-panel lesson-tutor';
        main.append(host);
        const panel = TutorPanel.mount(host, { key: 'lesson:' + id, texts: TEXTS, inputId: 'lesson-tutor-question',
            request: (question, history, language) => ({ version: 2, lessonId: id, activityId: 'lesson-content', language, question, history, interaction: null }) });
        for (const name of ['cpp-lesson-language', 'skillbridge-language']) document.addEventListener(name, panel.sync);
        document.addEventListener('change', () => setTimeout(panel.sync, 0));   // the core lesson's language selector
        window.addEventListener('storage', e => { if (e.key === TutorPanel.LANG_KEY) panel.sync(); });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
