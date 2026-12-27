/* A scene of the bridge above the pages, and the way from one page to the next.
   Every scene is two pictures of the same place: before the light has passed, with the road still open, and after it, joined and
   lit. The light follows the pointer or finger. Below the last line of a menu page the next page waits: scrolling on lets its
   picture grow and its road join, and at the end the learner is there. A click or the keyboard does the same.
   The pictures are our own (docs/ui-design.md). This file changes no text and saves nothing. */
const SkillScenes = (() => {
    if (typeof document === 'undefined') return null;
    const html = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)'), saver = navigator.connection?.saveData;
    const el = (tag, cls, parent) => { const e = document.createElement(tag); if (cls) e.className = cls; parent?.append(e); return e; };
    const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
    // View of the page (ui.js) and its scene.
    const SCENE = { explore: 'explore', career: 'explore', compare: 'explore', discover: 'explore', guide: 'industry', academic: 'plan', industry: 'industry', gaps: 'gaps', plan: 'plan', impact: 'impact', sectors: 'sectors', sector: 'sectors', plans: 'plans', 'sector-plan': 'plans', syllabus: 'plan', roadmap: 'plans', assessment: 'gaps' };
    const picture = (name, lit) => artFile(`page-${name}${lit ? '' : '-dim'}.webp`);
    function pair(name, parent) { // the two pictures, the lit one on top
        const box = el('span', 'scene-pictures', parent); box.setAttribute('aria-hidden', 'true');
        for (const lit of saver ? [true] : [false, true]) { const i = el('img', lit ? 'is-lit' : 'is-dim', box); i.alt = ''; i.decoding = 'async'; i.src = picture(name, lit); }
        return box;
    }

    /* ---- the scene behind the title ---- */
    function hostOf(view) {
        const root = document.querySelector('#journey-content');
        if (!root) return document.querySelector(view === 'roadmap' ? '.career-intro' : view === 'assessment' ? '.cpp-platform .intro' : 'main .syllabus-hero');
        const old = root.querySelector(':scope > .scene-hero'); if (old) return old;
        const title = root.querySelector(':scope > h1'); if (!title) return null;
        const host = el('section', 'scene-hero'), lead = title.nextElementSibling; title.before(host); host.append(title);
        if (lead?.tagName === 'P' && !lead.id) host.append(lead);
        if (view === 'explore') { const search = root.querySelector(':scope > .journey-controls'); if (search) host.append(search); }
        return host;
    }
    function dress(view) {
        const name = SCENE[view], host = name && hostOf(view);
        for (const s of document.querySelectorAll('.page-scene')) if (s.parentNode !== host || s.dataset.name !== name) { s.parentNode.classList.remove('scene-hero'); s.remove(); }
        document.body.classList.toggle('has-scene', !!host); if (!host || host.querySelector(':scope > .page-scene')) return;
        if (view === 'sectors') { const search = document.querySelector('.sector-search'); if (search) host.append(search); }
        host.classList.add('scene-hero'); const box = el('div', 'page-scene'); box.dataset.name = name; box.setAttribute('aria-hidden', 'true'); host.prepend(box); pair(name, box); el('i', 'scene-light', box); live(host, box);
    }
    function live(host, box) {
        if (calm.matches || saver) return;
        // x and y of the light, how far it reaches (1 is the width of the scene) and how strongly it glows
        const now = { x: .08, y: .6, r: .05, g: 0 }, to = { x: .7, y: .55, r: 1.9, g: 0 }; let raf = 0, last = 0, w = 1, h = 1;
        const paint = () => { const s = box.style; s.setProperty('--lx', now.x * w + 'px'); s.setProperty('--ly', now.y * h + 'px'); s.setProperty('--lr', now.r * w + 'px'); s.setProperty('--lg', now.g.toFixed(3)); s.setProperty('--px', (.5 - now.x) * 18 + 'px'); s.setProperty('--py', (.5 - now.y) * 10 + 'px'); };
        const wake = () => { if (!raf && box.isConnected) { last = performance.now(); raf = requestAnimationFrame(frame); } };
        function frame(time) {
            raf = 0; if (!box.isConnected) return; const dt = Math.min(.05, (time - last) / 1000); last = time; let more = false;
            for (const k in now) { now[k] += (to[k] - now[k]) * (1 - Math.exp(-dt * (k === 'r' ? 2.4 : 6))); if (Math.abs(to[k] - now[k]) > .002) more = true; }
            paint(); if (more) raf = requestAnimationFrame(frame);
        }
        const measure = () => { w = box.clientWidth || 1; h = box.clientHeight || 1; paint(); }; new ResizeObserver(measure).observe(box); measure(); wake();
        const point = e => { const r = box.getBoundingClientRect(); to.x = clamp((e.clientX - r.left) / r.width); to.y = clamp((e.clientY - r.top) / r.height); to.r = .5; to.g = 1; wake(); };
        const rest = () => { to.r = 1.9; to.g = 0; wake(); };
        host.addEventListener('pointermove', point, { passive: true }); host.addEventListener('pointerdown', point, { passive: true });
        host.addEventListener('pointerleave', rest); for (const type of ['pointerup', 'pointercancel']) host.addEventListener(type, e => { if (e.pointerType === 'touch') rest(); });
    }

    /* ---- the next page ---- */
    const WAY = [['home', 'home'], ['explore', 'explore'], ['sectors', 'sectors'], ['plans', 'sectorplan'], ['industry', 'industry'], ['gaps', 'gaps'], ['plan', 'plan'], ['impact', 'impact']];   // view, id in the menu
    let road = null, pin = null, card = null, shown = '', going = false, pushed = 0, entered = 0, warm = false;
    function ahead(view) {
        const bn = html.lang === 'bn' ? 1 : 0, i = WAY.findIndex(w => w[0] === view), next = i < 0 ? null : WAY[i + 1], key = next ? next[0] + bn : ''; if (key === shown && (!key || road?.isConnected)) return;
        shown = key; road?.remove(); road = null; warm = false; const main = document.querySelector('main'); if (!next || !main || typeof SkillBridgeNav === 'undefined') return;
        const item = SkillBridgeNav.groups[0].items.find(x => x[0] === next[1]); if (!item) return;
        road = el('section', 'next-page' + (calm.matches || saver ? ' is-still' : '')); road.lang = bn ? 'bn' : 'en'; road.setAttribute('aria-label', bn ? 'পরের পাতা' : 'Next page'); pin = el('div', 'next-page-pin', road);
        card = el('a', 'next-page-card', pin); card.href = item[1]; card.dataset.scene = SCENE[next[0]];
        const words = el('span', 'next-page-words', card), small = el('small', '', words), name = el('strong', '', words); small.textContent = bn ? 'এরপর' : 'Next'; name.textContent = item[2 + bn];
        if (!road.classList.contains('is-still')) el('em', '', words).textContent = bn ? 'স্ক্রল করতে থাকুন' : 'Keep scrolling'; el('i', 'next-page-bar', card);
        (main.closest('.page-shell') || main).after(road); near.disconnect(); near.observe(road); follow();
    }
    // The pictures of the next page are fetched when the learner comes close to the end.
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting && card && !warm) { warm = true; card.prepend(pair(card.dataset.scene)); } }, { rootMargin: '900px' });
    const reach = () => { const r = road.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - innerHeight)); };
    function follow() {
        if (!road?.isConnected || road.classList.contains('is-still')) return; const top = road.getBoundingClientRect().top, p = reach();
        if (top > innerHeight) { entered = 0; return; } if (!entered) entered = performance.now();
        card.style.setProperty('--p', p.toFixed(4)); card.style.setProperty('--in', clamp(1 - top / innerHeight).toFixed(3)); road.classList.toggle('is-open', p > .9); arrive(p);
    }
    // Only a learner who is scrolling on gets there; coming back to the end of a page does not move anyone.
    function arrive(p = reach()) { const now = performance.now(); if (p > .985 && !going && now - pushed < 1000 && now - entered > 350) go(); }
    function push() { pushed = performance.now(); if (road?.isConnected && !road.classList.contains('is-still')) requestAnimationFrame(() => { if (road?.isConnected) arrive(); }); }
    let touch = 0;
    addEventListener('scroll', follow, { passive: true }); addEventListener('resize', () => { if (road) follow(); });
    addEventListener('wheel', e => { if (going) e.preventDefault(); else if (e.deltaY > 0 && !e.ctrlKey) push(); }, { passive: false });
    addEventListener('touchstart', e => { touch = e.touches[0].clientY; }, { passive: true });
    addEventListener('touchmove', e => { const y = e.touches[0].clientY; if (y < touch - 2) push(); touch = y; }, { passive: true });
    addEventListener('keydown', e => { if (['ArrowDown', 'PageDown', ' '].includes(e.key) && !e.target.closest?.('input,select,textarea,button,a,[contenteditable]')) push(); });
    addEventListener('click', e => { const a = e.target.closest?.('.next-page-card'); if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || road.classList.contains('is-still')) return; e.preventDefault(); go(); });

    const ease = 'cubic-bezier(.6,.02,.16,1)', wait = ms => new Promise(done => setTimeout(done, ms));
    function cover(name, box) { // the picture of the next page in front of everything, while the page behind it changes
        document.getElementById('page-travel')?.remove(); const c = el('div', '', html); c.id = 'page-travel'; c.setAttribute('aria-hidden', 'true');
        Object.assign(c.style, { left: box.left + 'px', top: box.top + 'px', width: box.width + 'px', height: box.height + 'px' }); const i = el('img', '', c); i.alt = ''; i.src = picture(name, true); return c;
    }
    async function go() {
        if (going || !card) return; going = true; html.classList.add('is-travelling'); const to = card.getAttribute('href'), name = card.dataset.scene, side = pin.getBoundingClientRect(), p = reach(), full = { left: side.left, top: 0, width: side.width, height: innerHeight };
        const inset = [(1 - p) * innerHeight * .11, (1 - p) * side.width * .07], c = cover(name, { left: full.left + inset[1], top: Math.max(0, side.top) + inset[0], width: full.width - 2 * inset[1], height: innerHeight - 2 * inset[0] });
        await c.firstChild.decode().catch(() => {}); if (p < .98) await c.animate([{}, { left: full.left + 'px', top: '0px', width: full.width + 'px', height: full.height + 'px' }], { duration: 520, easing: ease, fill: 'forwards' }).finished.catch(() => {});
        const url = new URL(to, location.href);
        if (url.pathname !== location.pathname) { try { sessionStorage.setItem('skillbridge.travel', JSON.stringify({ name, left: full.left, at: Date.now() })); } catch { /* the next page opens without the picture */ } location.href = url.href; setTimeout(done, 12000); return; }
        location.hash = url.hash; await wait(60); scrollTo({ top: 0, behavior: 'instant' }); land();
    }
    const done = () => { document.getElementById('page-travel')?.remove(); html.classList.remove('is-travelling'); going = false; };
    // The large picture settles into its place above the new page.
    async function land() {
        const c = document.getElementById('page-travel'); if (!c) return done(); going = true; let host = null;
        for (let i = 0; i < 40 && !(host = document.querySelector('.page-scene')); i++) await wait(50);
        if (!host) { done(); return; } scrollTo({ top: 0, behavior: 'instant' }); await c.firstChild.decode().catch(() => {});
        const r = host.getBoundingClientRect(), words = [...host.parentNode.children].filter(n => n !== host); words.forEach((n, i) => n.animate([{ opacity: 0, translate: '0 34px' }, {}], { delay: 520 + i * 90, duration: 620, easing: 'cubic-bezier(.2,.75,.25,1)', fill: 'backwards' }));
        await c.animate([{ borderRadius: '0px' }, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', borderRadius: '30px' }], { duration: 950, easing: ease, fill: 'forwards' }).finished.catch(() => {});
        html.classList.remove('is-travelling'); await c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'forwards' }).finished.catch(() => {}); done(); pushed = 0;
    }
    addEventListener('pageshow', e => { if (e.persisted) done(); });
    return { dress, ahead, land, covers: view => !!SCENE[view], alone: view => !['career', 'sector', 'sector-plan'].includes(view) && !!SCENE[view] };
})();
