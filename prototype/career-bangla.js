// Bangla for the pages of the Software Engineer career (roadmap, skills check, practice, progress and the older lessons).
// Those pages write English; in Bangla mode this file replaces each finished text, and gives the English back when the
// learner switches. The words are in careers/career-bangla-text.js and careers/career-bangla-lessons.js. Parts that carry
// both languages themselves are marked data-own-language and are left alone. Text only: no HTML is read or written, and no
// saved record is touched.
const CareerBangla = (() => {
    const LANG_KEY = 'skillbridge.cpp.lessonLanguage.v1', flat = text => text.replace(/\s+/g, ' ').trim();
    const inNode = typeof module !== 'undefined';
    const { WORDS, SHAPES } = inNode ? require('./careers/career-bangla-text.js') : CAREER_BANGLA_TEXT;
    const LESSONS = inNode ? require('./careers/career-bangla-lessons.js') : CAREER_BANGLA_LESSONS;
    const num = n => Number(n).toLocaleString('bn-BD', { useGrouping: false });
    // The Bangla for one English text, or null when we have none. Names inside a longer text are looked up as well.
    function translate(text) {
        const key = flat(text); if (!key) return null;
        if (Object.hasOwn(WORDS, key)) return WORDS[key];
        if (Object.hasOwn(LESSONS, key)) return LESSONS[key];
        for (const [shape, build] of SHAPES) { const m = shape.exec(key); if (m) return build(m.slice(1), part => translate(part) ?? part, num); }
        // Two known sentences in one text.
        const parts = key.split(/(?<=[.!?]) (?=[A-Z])/); if (parts.length > 1) { const all = parts.map(translate); if (!all.includes(null)) return all.join(' '); }
        return null;
    }
    if (typeof document === 'undefined') return { translate };

    const read = () => { try { return localStorage.getItem(LANG_KEY) === 'bn' ? 'bn' : 'en'; } catch { return 'en'; } };
    const NAMES = ['aria-label', 'placeholder'], SKIP = 'script,style,pre code,textarea,.brand,[data-theme-toggle],[data-language],[data-own-language]', first = new WeakMap();
    let lang = read();
    function one(node, get, set, slot) {
        const kept = first.get(node) || {}, now = get();
        if (kept[slot] && now === kept[slot].bn) { if (lang === 'en') { set(kept[slot].en); delete kept[slot]; } return; }
        if (lang === 'en') return;
        const bn = translate(now); if (bn === null) return;
        const out = now.match(/^\s*/)[0] + bn + now.match(/\s*$/)[0];
        kept[slot] = { en: now, bn: out }; first.set(node, kept); if (out !== now) set(out);
    }
    const word = node => { if (node.parentElement && !node.parentElement.closest(SKIP)) one(node, () => node.data, v => { node.data = v; }, 'text'); };
    function walk(root) {
        if (root.nodeType === 3) { word(root); return; }
        if (root.nodeType !== 1 || root.closest(SKIP)) return;
        const texts = document.createTreeWalker(root, 4); while (texts.nextNode()) word(texts.currentNode);
        for (const el of [root, ...root.querySelectorAll('[aria-label],[placeholder]')]) {
            if (el.closest('[data-own-language]')) continue;
            for (const name of NAMES) if (el.hasAttribute(name)) one(el, () => el.getAttribute(name), v => el.setAttribute(name, v), name);
        }
    }
    const what = { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: NAMES };
    const title = () => one(document.documentElement, () => document.title, v => { document.title = v; }, 'title');
    const watch = new MutationObserver(list => {
        // The page was redrawn because its language changed: follow first, so that no text is shown in the old one.
        if (read() !== lang) { sync(); return; }
        const roots = new Set(); for (const m of list) if (m.type === 'childList') m.addedNodes.forEach(n => roots.add(n)); else roots.add(m.target);
        for (const n of roots) if (n.isConnected) walk(n);
        title(); watch.takeRecords();
    });
    function paint() {
        document.documentElement.lang = lang;
        document.querySelectorAll('#syllabus-language [data-language]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.language === lang)));
        SkillBridgeNav.setLanguage(lang); walk(document.body); title(); watch.takeRecords();
    }
    // Any language control of the page may have changed the setting.
    function sync() { const now = read(); if (now === lang) return; lang = now; document.dispatchEvent(new CustomEvent('skillbridge-language')); paint(); }
    function choose(value) { try { localStorage.setItem(LANG_KEY, value); } catch { return; } sync(); }

    // The same two buttons as on the other pages. A page that has its own language list keeps that one.
    if (!document.querySelector('#interactive-language,#topic-lesson-language,#syllabus-language')) {
        const box = document.createElement('div'); box.id = 'syllabus-language'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Language / ভাষা');
        for (const [id, name] of [['en', 'English'], ['bn', 'বাংলা']]) {
            const b = document.createElement('button'); b.type = 'button'; b.dataset.language = id; b.lang = id; b.textContent = name;
            b.addEventListener('click', () => choose(id)); box.append(b);
        }
        document.querySelector('main').prepend(box);
    }
    document.addEventListener('cpp-lesson-language', sync); for (const name of ['change', 'click']) document.addEventListener(name, sync);
    window.addEventListener('storage', sync); window.addEventListener('pageshow', sync);
    paint(); watch.observe(document.body, what);
    return { translate, sync };
})();
if (typeof module !== 'undefined') module.exports = CareerBangla;
