// Loaded first on every learning page, so this also makes sure that the pages open when the browser gives no storage.
// Blocked storage (all cookies blocked, some private windows): memory that lasts until the page is left. The learner is told.
// The address of a picture or film. The server gives all of them one version, so an old copy kept by the browser is never used.
// A server that was started before an update gives none: then the address changes every ten minutes.
window.artFile = name => `art/${name}?v=${document.documentElement.dataset.art || 't' + Math.floor(Date.now() / 6e5)}`;
(() => {
    const memory = () => { const m = new Map(); return { getItem: k => m.has(String(k)) ? m.get(String(k)) : null, setItem: (k, v) => { m.set(String(k), String(v)); }, removeItem: k => { m.delete(String(k)); }, clear: () => m.clear(), key: i => [...m.keys()][i] ?? null, get length() { return m.size; } }; };
    let works = true;
    for (const name of ['localStorage', 'sessionStorage']) {
        try { window[name].getItem('x'); } catch { if (name === 'localStorage') works = false; try { Object.defineProperty(window, name, { value: memory(), configurable: true }); } catch { /* The page then shows its own message. */ } }
    }
    if (works) try { localStorage.setItem('skillbridge.probe', '1'); localStorage.removeItem('skillbridge.probe'); } catch { works = false; }
    if (!works) document.addEventListener('DOMContentLoaded', () => {
        const note = document.createElement('p'); note.id = 'storage-warning'; note.className = 'storage-warning'; note.setAttribute('role', 'status');
        note.textContent = 'This browser is not saving anything here: its storage is blocked or full. You can look around, but your answers and progress will be lost. Allow site data for this page, or use a normal window. ';
        const bn = document.createElement('span'); bn.lang = 'bn'; bn.textContent = 'এই ব্রাউজারে কিছু সেভ হচ্ছে না, কারণ জায়গা বন্ধ বা ভরা। আপনি ঘুরে দেখতে পারেন, কিন্তু উত্তর আর অগ্রগতি হারিয়ে যাবে। এই পেজের জন্য site data চালু করুন, অথবা সাধারণ উইন্ডোতে খুলুন।'; note.append(bn);
        document.body.prepend(note);
    });
})();
(() => {
    const key = 'skillbridge.cpp.theme.v1';
    let saved;
    try { saved = localStorage.getItem(key); } catch { /* Theme still works in memory. */ }
    const system = window.matchMedia('(prefers-color-scheme: dark)');
    function apply(value) {
        document.documentElement.dataset.cppTheme = value;
        document.querySelectorAll('[data-theme-toggle]').forEach(button => {
            const dark = value === 'dark', bn = document.documentElement.lang === 'bn';
            button.textContent = bn ? (dark ? 'লাইট মোড' : 'ডার্ক মোড') : dark ? 'Light mode' : 'Dark mode';
            button.setAttribute('aria-label', bn ? (dark ? 'লাইট মোডে যান' : 'ডার্ক মোডে যান') : 'Switch to ' + (dark ? 'light' : 'dark') + ' mode');
        });
    }
    // The page changed its language: the button follows.
    window.themeWords = () => apply(document.documentElement.dataset.cppTheme);
    apply(saved === 'dark' || saved === 'light' ? saved : system.matches ? 'dark' : 'light');
    document.addEventListener('DOMContentLoaded', () => {
        apply(document.documentElement.dataset.cppTheme);
        document.querySelectorAll('[data-theme-toggle]').forEach(button => button.addEventListener('click', () => {
            const next = document.documentElement.dataset.cppTheme === 'dark' ? 'light' : 'dark';
            apply(next);
            try { localStorage.setItem(key, next); } catch { /* Do not block navigation when storage is unavailable. */ }
        }));
    });
    window.addEventListener('storage', event => { if (event.key === key && ['light','dark'].includes(event.newValue)) apply(event.newValue); });
})();
// The learner scrolled on from another page (scenes.js): its large picture is there from the first moment and then settles in place.
(() => {
    let from = null; try { from = JSON.parse(sessionStorage.getItem('skillbridge.travel') || 'null'); sessionStorage.removeItem('skillbridge.travel'); } catch { return; }
    if (!from || !/^[a-z]+$/.test(from.name) || !(Date.now() - from.at < 15000)) return;
    const html = document.documentElement, cover = document.createElement('div'), picture = document.createElement('img'); cover.id = 'page-travel'; cover.setAttribute('aria-hidden', 'true');
    cover.style.cssText = `position:fixed;z-index:70;overflow:hidden;left:${+from.left || 0}px;top:0;width:calc(100vw - ${+from.left || 0}px);height:100vh`;
    picture.alt = ''; picture.src = artFile(from.name === 'home' ? 'bridge-wide.webp' : `page-${from.name}.webp`); picture.style.cssText = 'width:100%;height:100%;object-fit:cover'; cover.append(picture); html.append(cover); html.classList.add('is-travelling');
    setTimeout(() => { if (!html.dataset.landed) { cover.remove(); html.classList.remove('is-travelling'); } }, 6000);
    addEventListener('DOMContentLoaded', () => { if (typeof SkillScenes !== 'undefined' && SkillScenes) { html.dataset.landed = ''; SkillScenes.land(); } });
})();
