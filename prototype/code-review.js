/* Shows an AI review of the learner's own work: the verdict, what the task asked for, every line explained,
   each mistake with a hint first and the corrected line behind a click, honest weak points and what to do
   next. Everything is written as text, never as HTML. Used by the C++ workspaces and the sector labs. */
const CodeReview = (() => {
    const UI = {
        en: { title: 'Review of your work', verdict: { correct: 'Meets the task', has_mistakes: 'Not right yet', incomplete: 'Not finished', no_attempt: 'No attempt yet' },
            asked: 'What the task asked for', result: { met: 'Done', style_only: 'Done, tidy it up', wrong: 'Wrong', missing: 'Missing' },
            mistakes: 'Mistakes, most serious first', line: 'Line', lines: 'Lines', why: 'What it causes', hint: 'Hint', fix: 'Show the corrected line', noMistakes: 'No mistake found against the task.',
            each: 'Your work, line by line', mark: { ok: 'Fine', weak: 'Weak', mistake: 'Mistake' }, skipped: 'Not explained in this review.', use: 'Why it is here',
            weak: 'What a strict reviewer would still criticise', test: 'Test this yourself', input: 'Try', expected: 'It should give', next: 'Practise this next',
            live: 'The AI wrote this just now. It can contain mistakes, so check important points in the lesson.', advice: 'It read your work but did not run it. Run it yourself.' },
        bn: { title: 'আপনার কাজ নিয়ে মতামত', verdict: { correct: 'যা চাওয়া হয়েছিল, সব ঠিক আছে', has_mistakes: 'এখনো ঠিক হয়নি', incomplete: 'এখনো শেষ হয়নি', no_attempt: 'এখনো চেষ্টা করেননি' },
            asked: 'কাজটিতে যা যা চাওয়া হয়েছে', result: { met: 'হয়েছে', style_only: 'হয়েছে, তবে আরেকটু গুছিয়ে নিন', wrong: 'ভুল', missing: 'বাকি' },
            mistakes: 'ভুলগুলো, সবচেয়ে বড়টি আগে', line: 'লাইন', lines: 'লাইন', why: 'এতে কী সমস্যা হয়', hint: 'হিন্ট', fix: 'ঠিক লাইনটি দেখুন', noMistakes: 'কাজটিতে যা চাওয়া হয়েছে তার সঙ্গে মিলিয়ে কোনো ভুল পাওয়া যায়নি।',
            each: 'আপনার কাজ, এক এক লাইন করে', mark: { ok: 'ঠিক আছে', weak: 'দুর্বল', mistake: 'ভুল' }, skipped: 'এখানে এটি বোঝানো হয়নি।', use: 'এটি কেন দরকার',
            weak: 'কড়া একজন পরীক্ষক তবু যা বলতেন', test: 'নিজে চালিয়ে দেখুন', input: 'এটি দিন', expected: 'যা দেখানোর কথা', next: 'এরপর যা অনুশীলন করবেন',
            live: 'এই উত্তরটি AI এইমাত্র লিখেছে। এতে ভুল থাকতে পারে, তাই জরুরি কথাগুলো পাঠের সঙ্গে মিলিয়ে নিন।', advice: 'AI আপনার কাজ শুধু পড়েছে, চালিয়ে দেখেনি। নিজে চালিয়ে দেখুন।' }
    };
    const el = (tag, text, parent, className) => { const node = document.createElement(tag); if (text !== undefined) node.textContent = text; if (className) node.className = className; parent.appendChild(node); return node; };
    // Words in `backticks` are shown as code; everything else stays plain text.
    function prose(text, parent, tag = 'p', className) {
        const node = el(tag, undefined, parent, className);
        String(text).split(/`([^`\n]+)`/).forEach((part, i) => { if (part) el(i % 2 ? 'code' : 'span', part, node); });
        return node;
    }
    function render(parent, review) {
        const t = UI[review.language === 'bn' ? 'bn' : 'en'], box = el('section', undefined, parent, 'code-review');
        box.lang = review.language; box.setAttribute('aria-label', t.title);
        const section = (title, className = '') => { const s = el('section', undefined, box, ('code-review-part ' + className).trim()); el('h4', title, s); return s; };
        const range = l => (l.from === l.to ? t.line + ' ' + l.from : t.lines + ' ' + l.from + '–' + l.to);

        const top = el('div', undefined, box, 'code-review-top is-' + review.verdict);
        el('strong', t.verdict[review.verdict], top); prose(review.summary, top);
        if (review.mistakes.length) {
            const part = section(t.mistakes), list = el('ol', undefined, part, 'code-review-mistakes');
            for (const m of review.mistakes) {
                const item = el('li', undefined, list);
                const head = el('p', undefined, item, 'code-review-where'); el('span', t.line + ' ' + m.line + ' ', head); if (m.code) el('code', m.code, head);
                prose(m.wrong, item);
                for (const [label, value] of [[t.why, m.why], [t.hint, m.hint]]) { const p = prose(value, item); p.insertBefore(Object.assign(document.createElement('strong'), { textContent: label + ': ' }), p.firstChild); }
                if (!m.fix) continue;
                const more = el('details', undefined, item); el('summary', t.fix, more); el('code', m.fix, el('pre', undefined, more));
            }
        }
        if (review.requirements.length) {
            const list = el('ul', undefined, section(t.asked), 'code-review-asked');
            for (const r of review.requirements) { const item = el('li', undefined, list, 'is-' + r.result); el('strong', t.result[r.result], item); prose(r.requirement, item, 'span'); }
        }
        const each = review.lines.length ? el('ol', undefined, section(t.each), 'code-review-lines') : null;
        for (const l of review.lines) {
            const row = el('li', undefined, each, 'is-' + l.mark), head = el('div', undefined, row, 'code-review-line-head');
            el('span', range(l), head); if (l.mark !== 'ok') el('strong', t.mark[l.mark], head);
            const pre = el('pre', undefined, row); pre.tabIndex = 0; el('code', l.code, pre);
            prose(l.does || t.skipped, row, 'p', l.does ? '' : 'muted');
            if (l.use) { const p = prose(l.use, row); p.insertBefore(Object.assign(document.createElement('strong'), { textContent: t.use + ': ' }), p.firstChild); }
        }
        if (review.weaknesses.length) { const list = el('ul', undefined, section(t.weak)); review.weaknesses.forEach(w => prose(w, list, 'li')); }
        if (review.test) { const list = el('dl', undefined, section(t.test), 'code-review-test'); for (const [label, value] of [[t.input, review.test.input], [t.expected, review.test.expected]]) { el('dt', label, list); prose(value, list, 'dd'); } }
        prose(review.next, section(t.next));
        el('p', t.live + ' ' + t.advice, box, 'chat-live');
        return box;
    }
    return { render, UI };
})();
if (typeof module !== 'undefined') module.exports = CodeReview;
