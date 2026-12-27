/* English/Bangla language switch for topic lessons (careers/cpp-topic-lessons.js).
   Exposes the same interface cpp-lesson.js uses for the interactive C++ lesson, so the
   knowledge check, feedback and practice workspace switch language the same way.
   The language preference is shared with the interactive lesson. Code is never translated. */
const CppTopicLesson = (() => {
    const UI = {
        en: {
            language: 'Lesson language', kicker: 'INTRODUCTORY LESSON · About 10–15 minutes', objectives: 'Learning objectives',
            mistakes: 'Common mistakes', takeaways: 'Key takeaways',
            track: 'Track your learning', trackNote: 'Marking a lesson studied records that you reviewed it. It does not demonstrate understanding.',
            studied: 'I have studied this lesson', check: 'Check your understanding',
            checkNote: 'Answer both questions correctly to pass. Your latest submitted result is saved. You may retry; this short check does not establish mastery.',
            submit: 'Check my answers', retry: 'Retry knowledge check', knowledgeTitle: 'Lesson knowledge check', progress: 'Progress',
            states: { 'Not started': 'Not started', 'Lesson opened': 'Lesson opened', 'Lesson studied': 'Lesson studied', 'Knowledge check completed': 'Knowledge check completed', 'Knowledge check passed': 'Knowledge check passed' },
            saved: 'Progress saved in this browser.', unsaved: 'Progress could not be saved. Existing records were kept; the lesson remains readable.',
            passed: 'Passed', notPassed: 'Completed; not yet passed', correct: 'Correct', incorrect: 'Incorrect',
            retryNote: 'Try again. Your previous result remains saved until you submit a new complete attempt.',
            missing: 'Please answer every question before checking your answers.', practiceLanguage: 'Practice language',
            steps: ['1 · Lesson', '2 · Knowledge check', '3 · Practice'], next: 'Continue to knowledge check', back: '← Back to '
        },
        bn: {
            language: 'পাঠের ভাষা', kicker: 'শুরুর পাঠ · প্রায় ১০–১৫ মিনিট', objectives: 'এই পাঠে যা শিখবেন',
            mistakes: 'যেসব ভুল করবেন না', takeaways: 'মূল কথা',
            track: 'আপনার শেখার অগ্রগতি', trackNote: '“আমি এই পাঠ পড়েছি” চাপলে শুধু মনে রাখা হয় যে আপনি পড়েছেন। এতে প্রমাণ হয় না যে আপনি বুঝেছেন।',
            studied: 'আমি এই পাঠ পড়েছি', check: 'দেখুন কতটা বুঝেছেন',
            checkNote: 'পাস করতে দুটি প্রশ্নেরই উত্তর ঠিক হতে হবে। আপনার শেষ ফলটি সেভ থাকে, আর আবার চেষ্টা করা যায়। এটি ছোট একটি কুইজ, তাই পাস করলেই বিষয়টি পুরোপুরি শেখা হয়ে গেছে, এমন নয়।',
            submit: 'আমার উত্তর মিলিয়ে দেখুন', retry: 'আবার চেষ্টা করুন', knowledgeTitle: 'পাঠের কুইজ', progress: 'অগ্রগতি',
            states: { 'Not started': 'এখনো শুরু করেননি', 'Lesson opened': 'পাঠটি খুলেছেন', 'Lesson studied': 'পাঠটি পড়েছেন', 'Knowledge check completed': 'কুইজ দিয়েছেন', 'Knowledge check passed': 'কুইজে পাস করেছেন' },
            saved: 'অগ্রগতি এই ব্রাউজারে সেভ হয়েছে।', unsaved: 'অগ্রগতি সেভ করা যায়নি। আগের তথ্য ঠিকই আছে। পাঠটি পড়তে পারবেন।',
            passed: 'পাস', notPassed: 'কুইজ দিয়েছেন, এখনো পাস হয়নি', correct: 'ঠিক', incorrect: 'ভুল',
            retryNote: 'আবার চেষ্টা করুন। সব উত্তর নতুন করে জমা দেওয়ার আগ পর্যন্ত আগের ফলটি থাকবে।',
            missing: 'আগে দুটি প্রশ্নেরই উত্তর দিন।', practiceLanguage: 'অনুশীলনের ভাষা',
            steps: ['১ · পাঠ', '২ · কুইজ', '৩ · অনুশীলন'], next: 'কুইজে যান', back: '← ফিরে যান: '
        }
    };
    const PRACTICE = {
        en: {
            title: 'Apply what you learned', submission: 'Deliverable: ',
            passed: 'You passed the knowledge check. Now try the exercise below. Run your code or commands on your own computer, then write your answer in the box.',
            notPassed: 'You completed the check but have not passed yet. Review the explanations and retry. You can also use the exercise below to explore the concept.',
            source: 'This exercise was written for this lesson. Your other AI exercises are under AI practice in the menu.',
            aiPractice: 'Generate or revisit AI practice exercises', beforeFollowup: 'After practising and reviewing feedback, ', followup: 'take the follow-up assessment', afterFollowup: '.'
        },
        bn: {
            title: 'যা শিখলেন, তা করে দেখুন', submission: 'জমা দিন: ',
            passed: 'কুইজে পাস করেছেন! এবার নিচের অনুশীলনে বিষয়টি কাজে লাগান। কোড বা command নিজের কম্পিউটারে চালিয়ে দেখুন।',
            notPassed: 'কুইজ শেষ, তবে এখনো পাস হয়নি। ব্যাখ্যাগুলো পড়ে আবার চেষ্টা করুন। বুঝতে সুবিধা হলে নিচের অনুশীলনটিও করতে পারেন।',
            source: 'এই অনুশীলনটি এই পাঠের জন্যই লেখা, AI এটি বানায়নি। AI দিয়ে বানানো আপনার আগের অনুশীলন ও সমাধানগুলো আছে AI Practice-এ।',
            aiPractice: 'AI দিয়ে অনুশীলন বানান বা আগেরগুলো দেখুন', beforeFollowup: 'অনুশীলন শেষ করে মতামত দেখে নেওয়ার পর ', followup: 'পরের যাচাইটি দিন', afterFollowup: '।'
        }
    };
    // Workspace labels per exercise kind. English falls back to cpp-workspace.js defaults.
    const WORKSPACE_BN = {
        common: { save: 'আমার উত্তর সেভ করুন', saved: 'আপনার উত্তর সেভ হয়েছে।', saveFailed: 'আপনার উত্তর সেভ করা যায়নি।', nothingToSave: 'আগে ঘরে আপনার উত্তর লিখুন, তারপর সেভ করুন।',
            submissionHelp: 'আপনার কোড, command ও পরীক্ষার ফল এখানে লেখা হিসেবে পেস্ট করুন। ফাইল বা স্ক্রিনশট দেওয়া যায় না।',
            privacy: 'আপনি যা লিখবেন, তা দেখে দেওয়ার জন্য একটি AI সেবায় পাঠানো হবে (GroqCloud, সেটি না চললে Google Gemini)। পাসওয়ার্ড, API key বা গোপন কোড দেবেন না।',
            tooLong: 'আপনার উত্তর ৬০০০ অক্ষরের বেশি হতে পারবে না।',
            reviewed: 'AI আপনার কাজ দেখেছে। এটি শুধু পরামর্শ, AI কোনো কোড চালিয়ে দেখেনি।', reviewFailed: 'AI কাজটি দেখতে পারেনি: ' },
        cpp: { solution: 'আপনার C++ সমাধান', placeholder: 'আপনার C++ সমাধান লিখুন বা পেস্ট করুন...', review: 'AI দিয়ে আমার কোড দেখান', empty: 'আগে আপনার C++ সমাধান লিখুন।', reviewing: 'AI আপনার কোড দেখছে...' },
        git: { solution: 'আপনার Git command ও ব্যাখ্যা', placeholder: 'আপনার Git command ও ব্যাখ্যা এখানে লিখুন...', review: 'AI দিয়ে আমার Git কাজ দেখান', empty: 'আগে আপনার Git command ও ব্যাখ্যা লিখুন।', reviewing: 'AI আপনার কাজ দেখছে...' },
        self: { solution: 'আপনার উত্তর', placeholder: 'আপনার উত্তর, কোড বা command এখানে লিখুন...', review: 'AI দিয়ে আমার কাজ দেখান', empty: 'আগে আপনার উত্তর লিখুন।', reviewing: 'AI আপনার কাজ দেখছে...', selfCheck: 'এই অনুশীলন আপনার নিজের অভিজ্ঞতা নিয়ে। তাই ধাপগুলো আর পাঠের মূল কথার সঙ্গে নিজেই মিলিয়ে দেখুন। সোজাসাপ্টা মতামত চাইলে "আমার ভুলটি বুঝিয়ে দিন" চাপুন।' }
    };
    function mount(id, root, storage = localStorage) {
        const lesson = typeof cppLessonContent === 'function' ? cppLessonContent(id) : null;
        if (!lesson || !lesson.topicId || !lesson.bn) return null;
        const store = typeof CppLessonEvidence !== 'undefined' ? CppLessonEvidence : null;
        let language = store ? store.language(storage) : 'en';
        let refreshLegacy = () => {};
        const controls = [];
        const ui = () => UI[language];
        const text = () => language === 'bn' ? lesson.bn : lesson;
        const kind = lesson.exercise.review === 'self' ? 'self' : lesson.exercise.skill_id === 'git' ? 'git' : 'cpp';
        function el(tag, value, parent, className) {
            const node = document.createElement(tag);
            if (value !== undefined) node.textContent = value;
            if (className) node.className = className;
            if (parent) parent.appendChild(node);
            return node;
        }
        function setText(selector, value) { const node = document.querySelector(selector); if (node) { node.textContent = value; node.lang = language; } }
        function languageControl(parent, controlId = 'topic-lesson-language') {
            if (!parent) return;
            const tools = el('div', undefined, parent, 'lesson-language');
            const label = el('label', controlId === 'practice-language' ? ui().practiceLanguage : ui().language, tools); label.htmlFor = controlId;
            const select = el('select', undefined, tools); select.id = controlId;
            for (const [value, title] of [['en', 'English'], ['bn', 'বাংলা']]) { const option = el('option', title, select); option.value = value; }
            select.value = language;
            select.addEventListener('change', () => setLanguage(select.value));
            controls.push(select);
        }
        function setLanguage(value) {
            if (!UI[value] || value === language) return;
            language = value;
            try { store?.setLanguage(language, storage); } catch { /* The page keeps working in the chosen language. */ }
            render();
            refreshLegacy();
            document.dispatchEvent(new CustomEvent('cpp-lesson-language'));
        }
        // Navigation added by cpp-navigation.js (it runs after this script).
        function pageChrome() {
            if (typeof document.querySelectorAll !== 'function') return;
            document.querySelectorAll('.lesson-steps a').forEach((link, i) => { if (ui().steps[i]) { link.textContent = ui().steps[i]; link.lang = language; } });
            setText('#lesson-study-area a[href="#check"]', ui().next);
            setText('[data-lesson-back]', ui().back + (language === 'bn' ? lesson.bn.title : (typeof CPP_CURRICULUM !== 'undefined' && [...CPP_CURRICULUM.topics, ...CPP_CURRICULUM.futureTopics].find(t => t.id === lesson.topicId)?.title) || lesson.title));
        }
        if (typeof document.addEventListener === 'function') document.addEventListener('DOMContentLoaded', pageChrome);
        function render() {
            const content = text();
            root.replaceChildren();
            root.lang = language;
            controls.length = 0;
            languageControl(root);
            el('p', ui().kicker, root);
            el('h1', content.title, root);
            document.title = content.title + ' — SkillBridge';
            const section = (title, values) => { const s = el('section', undefined, root, 'lesson-block'); el('h2', title, s); const ul = el('ul', undefined, s); values.forEach(v => el('li', v, ul)); };
            section(ui().objectives, content.objectives);
            lesson.blocks.forEach((block, i) => {
                const s = el('section', undefined, root, 'lesson-block');
                el('h2', content.blocks[i].title, s);
                el('p', content.blocks[i].text, s);
                if (block.code) { const pre = el('pre', undefined, s); pre.lang = 'en'; el('code', block.code, pre); }
            });
            section(ui().mistakes, content.mistakes);
            section(ui().takeaways, content.takeaways);
            setText('#lesson-study-area > h2', ui().track);
            setText('#lesson-study-area > p', ui().trackNote);
            setText('#mark-studied', ui().studied);
            setText('#lesson-check-area > h2', ui().check);
            setText('#lesson-check-area > p', ui().checkNote);
            setText('#lesson-check-form button[type="submit"]', ui().submit);
            setText('#retry-check', ui().retry);
            pageChrome();
            const practiceSelect = document.querySelector('#practice-language');
            if (practiceSelect) { practiceSelect.value = language; controls.push(practiceSelect); }
        }
        render();
        return {
            setProgress() {},
            onLanguageChange(callback) { refreshLegacy = callback; },
            questions(original) { return language === 'en' ? original : original.map((q, i) => ({ ...q, ...lesson.bn.questions[i] })); },
            exercise(original) { return language === 'bn' ? { ...original, ...lesson.bn.exercise } : original; },
            mountLanguageControl: languageControl,
            language() { return language; },
            practiceLabels() { return language === 'bn' ? { ...PRACTICE.bn, ...WORKSPACE_BN.common, ...WORKSPACE_BN[kind] } : PRACTICE.en; },
            labels() { return ui(); },
            start() {}
        };
    }
    return { mount, languages: Object.keys(UI) };
})();
if (typeof module !== 'undefined') module.exports = CppTopicLesson;
