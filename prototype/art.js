/* The realistic pictures of the careers. Each object was modelled and rendered for SkillBridge (see docs/ui-design.md).
   art/<name>.webp is a small still. art/<name>-turn.webp holds the same object seen from 20 sides, five in a row, and is
   downloaded only when a learner points at the object or opens its page. Pictures are decoration only (aria-hidden). */
const SkillArt = (() => {
    if (typeof document === 'undefined') return null;
    const GROUPS = { software: 'software-engineer frontend backend fullstack mobile game qa blockchain target steps blocks', data: 'data-science data-engineering ai-ml llm-engineering ai-automation', security: 'web-pentesting cybersecurity soc-forensics', systems: 'cloud networking database embedded', creative: 'ui-ux graphic-design video-editing', business: 'digital-marketing product' };
    const HUES = { software: '#ff5a1f', data: '#2f6bff', security: '#12a873', systems: '#7a5cff', creative: '#f2468f', business: '#f5a800' };
    const NAMES = Object.fromEntries(Object.entries(GROUPS).flatMap(([group, list]) => list.split(' ').map(name => [name, group])));
    const SIDES = 20, ROW = 5, FRONT = 10, calm = matchMedia('(prefers-reduced-motion: reduce)'), light = navigator.connection?.saveData;
    const files = new Map(), file = url => { if (!files.has(url)) files.set(url, new Promise((done, fail) => { const i = new Image(); i.decoding = 'async'; i.onload = () => done(i); i.onerror = () => { files.delete(url); fail(new Error(url)); }; i.src = url; })); return files.get(url); };
    const all = new Map(); let frame = 0, last = 0;

    function draw(s) {
        const cv = s.canvas, w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return;
        const ratio = Math.min(devicePixelRatio || 1, 2), W = Math.round(w * ratio), H = Math.round(h * ratio), g = cv.getContext('2d');
        const side = Math.max(0, Math.min(SIDES - 1, Math.round(s.at))), key = [s.sheet ? side : -1, W, H, !!s.still].join();
        if (key === s.key || !s.sheet && !s.still) return;
        s.key = key; if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
        const size = Math.min(Math.max(W, H), Math.min(W, H) * 1.24), x = (W - size) / 2, y = (H - size) * .62; g.clearRect(0, 0, W, H); g.imageSmoothingQuality = 'high';
        if (s.sheet) { const q = s.sheet.naturalWidth / ROW; g.drawImage(s.sheet, side % ROW * q, Math.floor(side / ROW) * q, q, q, x, y, size, size); } else g.drawImage(s.still, x, y, size, size);
        cv.dataset.ready = '';
    }
    function wake() { if (!frame) { last = performance.now(); frame = requestAnimationFrame(step); } }
    function step(now) {
        frame = 0; const dt = Math.min(.05, (now - last) / 1000); last = now; let more = false;
        for (const [cv, s] of all) {
            if (!cv.isConnected) { all.delete(cv); seen.unobserve(cv); sized.unobserve(cv); continue; }
            if (!s.visible) continue;
            s.at += (s.goal - s.at) * (calm.matches ? 1 : Math.min(1, dt * (s.drag ? 16 : 5))); if (Math.abs(s.goal - s.at) > .04) more = true;
            draw(s);
        }
        if (more) frame = requestAnimationFrame(step);
    }
    const seen = new IntersectionObserver(list => { for (const e of list) { const s = all.get(e.target); if (!s) continue; s.visible = e.isIntersecting; if (s.visible && !s.asked) { s.asked = true; file(`art/${s.name}.webp`).then(i => { s.still = i; wake(); }, () => {}); if (s.hero && !light) turn(s); } } wake(); }, { rootMargin: '200px' });
    const sized = new ResizeObserver(() => { for (const s of all.values()) s.key = ''; wake(); });
    // The turning pictures. A large object says hello once: it swings round from the side to the front.
    function turn(s) { if (!s.sides) s.sides = file(`art/${s.name}-turn.webp`).then(i => { s.sheet = i; if (s.hero && !s.hello && !calm.matches) { s.hello = true; s.at = 1; s.goal = FRONT; } wake(); }, () => { s.sides = null; }); }
    function add(cv, options = {}) {
        if (all.has(cv)) return; const s = { canvas: cv, name: cv.dataset.scene, hero: !!options.hero, at: FRONT, goal: FRONT, key: '' }; all.set(cv, s);
        cv.setAttribute('aria-hidden', 'true'); seen.observe(cv); sized.observe(cv);
        if (!s.hero) return;
        let from = 0, base = 0;
        cv.addEventListener('pointerdown', e => { s.drag = true; from = e.clientX; base = s.at; turn(s); try { cv.setPointerCapture(e.pointerId); } catch { /* the pointer is already gone */ } });
        cv.addEventListener('pointermove', e => { if (s.drag) { s.goal = Math.max(0, Math.min(SIDES - 1, base + (e.clientX - from) / Math.max(120, cv.clientWidth) * SIDES)); wake(); } });
        for (const type of ['pointerup', 'pointercancel']) cv.addEventListener(type, () => { s.drag = false; });
    }
    // Pointer over a card: the object turns towards the pointer. x goes from -1 to 1.
    function over(cv, on, x = 0) { const s = all.get(cv); if (!s) return; if (on && !light) turn(s); s.goal = on ? FRONT + (x || .5) * 9 : FRONT; wake(); }
    return { add, over, hues: HUES, has: name => Object.hasOwn(NAMES, name), groupOf: name => NAMES[name] || 'software', url: name => `art/${name}.webp` };
})();
