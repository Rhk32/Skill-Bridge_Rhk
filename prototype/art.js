/* The realistic pictures of the careers. Each object was modelled and rendered for SkillBridge (see docs/ui-design.md).
   art/<name>.webp is a small still. art/<name>-turn.webp holds the same object seen from 60 sides, a full circle, and is
   downloaded only when a learner points at the object or opens its page. While the pointer is there the object revolves;
   afterwards it rolls on softly to where it started. Pictures are decoration only (aria-hidden). */
const SkillArt = (() => {
    if (typeof document === 'undefined') return null;
    const GROUPS = { software: 'software-engineer frontend backend fullstack mobile game qa blockchain target steps blocks', data: 'data-science data-engineering ai-ml llm-engineering ai-automation', security: 'web-pentesting cybersecurity soc-forensics', systems: 'cloud networking database embedded', creative: 'ui-ux graphic-design video-editing', business: 'digital-marketing product' };
    const HUES = { software: '#ff5a1f', data: '#2f6bff', security: '#12a873', systems: '#7a5cff', creative: '#f2468f', business: '#f5a800' };
    const NAMES = Object.fromEntries(Object.entries(GROUPS).flatMap(([group, list]) => list.split(' ').map(name => [name, group])));
    const SIDES = 60, ROW = 8, TURN = 2.8, BACK = 4, calm = matchMedia('(prefers-reduced-motion: reduce)'), light = navigator.connection?.saveData;
    const files = new Map(), file = url => { if (!files.has(url)) files.set(url, new Promise((done, fail) => { const i = new Image(); i.decoding = 'async'; i.onload = () => done(i); i.onerror = () => { files.delete(url); fail(new Error(url)); }; i.src = url; })); return files.get(url); };
    // A sheet of sides is large once unpacked. It is unpacked away from the page, so nothing stutters, and only the last few are kept.
    const sheets = new Map(), KEEP = 5;
    // A sheet of another shape is an old copy: it would be cut in the wrong places. It is asked for once more, and otherwise the still stays.
    const loadSheet = async (name, cache = 'default') => {
        const a = await fetch(artFile(`${name}-turn.webp`), { cache }); if (!a.ok) throw new Error(name);
        const image = await createImageBitmap(await a.blob()); if (image.width * Math.ceil(SIDES / ROW) !== image.height * ROW) { image.close(); throw new Error(name); } return image;
    };
    function sides(name) {
        let s = sheets.get(name); if (s) { sheets.delete(name); sheets.set(name, s); return s.ready; }
        s = { image: null }; sheets.set(name, s);
        s.ready = loadSheet(name).catch(() => loadSheet(name, 'reload')).then(image => { s.image = image; trim(); return image; }, () => { if (sheets.get(name) === s) sheets.delete(name); return null; });
        return s.ready;
    }
    function trim() { for (const [name, s] of sheets) { if (sheets.size <= KEEP) return; if (!s.image || [...all.values()].some(o => o.name === name && (o.on || o.hero && o.visible || moving(o)))) continue; sheets.delete(name); s.image.close(); } }
    const all = new Map(); let frame = 0, last = 0;
    const moving = s => s.on || s.drag || Math.abs(s.speed) > .15 || Math.abs(s.at - s.goal) > .02;

    function draw(s) {
        const cv = s.canvas, w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return;
        const ratio = Math.min(devicePixelRatio || 1, 2), W = Math.round(w * ratio), H = Math.round(h * ratio), g = cv.getContext('2d'), sheet = sheets.get(s.name)?.image;
        const at = ((s.at % SIDES) + SIDES) % SIDES, one = Math.floor(at) % SIDES, part = at - Math.floor(at), rests = !sheet || !moving(s), key = [rests ? -1 : at.toFixed(2), W, H, !!s.still].join();
        if (key === s.key || !sheet && !s.still) return;
        s.key = key; if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
        const size = Math.min(Math.max(W, H), Math.min(W, H) * (s.name === 'steps' ? 1.04 : 1.24)), x = (W - size) / 2, y = (H - size) * .62; g.clearRect(0, 0, W, H); g.imageSmoothingQuality = 'high';
        if (rests && s.still) g.drawImage(s.still, x, y, size, size);
        else { // between two sides both are drawn, one fading into the other
            const q = sheet.width / ROW, side = (k, much) => { g.globalAlpha = much; g.drawImage(sheet, k % ROW * q, Math.floor(k / ROW) * q, q, q, x, y, size, size); };
            side(one, 1 - part); g.globalCompositeOperation = 'lighter'; if (part > .01) side((one + 1) % SIDES, part); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
        }
        cv.dataset.ready = '';
    }
    function wake() { if (!frame) { last = performance.now(); frame = requestAnimationFrame(step); } }
    function step(now) {
        frame = 0; const dt = Math.min(.05, (now - last) / 1000); last = now; let more = false;
        for (const [cv, s] of all) {
            if (!cv.isConnected) { all.delete(cv); seen.unobserve(cv); sized.unobserve(cv); continue; }
            if (!s.visible) continue;
            if (calm.matches || !sheets.get(s.name)?.image) { s.at = s.goal = s.speed = 0; }
            else if (s.drag) { const to = s.at + (s.hand - s.at) * (1 - Math.exp(-dt * 18)); s.speed = dt ? (to - s.at) / dt : 0; s.at = to; }
            else if (s.on) { s.speed += (SIDES / TURN - s.speed) * (1 - Math.exp(-dt * 3.2)); s.at += s.speed * dt; }
            else { // a soft spring without overshoot; solved exactly, so a slow frame cannot make it jump
                const gap = s.at - s.goal, push = s.speed + BACK * gap, fade = Math.exp(-BACK * dt); s.at = s.goal + (gap + push * dt) * fade; s.speed = (s.speed - BACK * push * dt) * fade;
                if (!moving(s)) { s.at = s.goal = s.speed = 0; }
            }
            if (moving(s) && !calm.matches && sheets.get(s.name)?.image) more = true;
            draw(s);
        }
        if (more) frame = requestAnimationFrame(step); else trim();
    }
    const leave = s => { s.on = s.drag = false; s.goal = Math.round((s.at + s.speed / BACK) / SIDES) * SIDES; };
    const seen = new IntersectionObserver(list => { for (const e of list) { const s = all.get(e.target); if (!s) continue; s.visible = e.isIntersecting; if (s.visible && !s.asked) { s.asked = true; file(artFile(`${s.name}.webp`)).then(i => { s.still = i; wake(); }, () => {}); if (s.hero && !light && !calm.matches) sides(s.name).then(image => { if (image && !s.on && !s.drag) { s.at = -SIDES * .6; s.goal = 0; } wake(); }); } } wake(); }, { rootMargin: '200px' });
    const sized = new ResizeObserver(() => { for (const s of all.values()) s.key = ''; wake(); });
    function add(cv, options = {}) {
        if (all.has(cv)) return; const s = { canvas: cv, name: cv.dataset.scene, hero: !!options.hero, at: 0, goal: 0, speed: 0, on: false, drag: false, hand: 0, key: '' }; all.set(cv, s);
        cv.setAttribute('aria-hidden', 'true'); seen.observe(cv); sized.observe(cv);
        if (!s.hero) return;
        // The large object of a page also follows the hand.
        let from = 0, base = 0;
        cv.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') over(cv, true); });
        cv.addEventListener('pointerleave', () => over(cv, false));
        cv.addEventListener('pointerdown', e => { over(cv, true); s.drag = true; from = e.clientX; base = s.hand = s.at; try { cv.setPointerCapture(e.pointerId); } catch { /* the pointer is already gone */ } });
        cv.addEventListener('pointermove', e => { if (s.drag) { s.hand = base + (e.clientX - from) / Math.max(120, cv.clientWidth) * SIDES; wake(); } });
        for (const type of ['pointerup', 'pointercancel']) cv.addEventListener(type, e => { if (e.pointerType === 'mouse' && type === 'pointerup') s.drag = false; else leave(s); wake(); });
    }
    // Pointer or finger on a card: the object revolves until the pointer is gone.
    function over(cv, on) { const s = all.get(cv); if (!s || s.on === on || light || calm.matches) return; if (on) { s.on = true; sides(s.name).then(wake); } else leave(s); wake(); }
    return { add, over, hues: HUES, has: name => Object.hasOwn(NAMES, name), groupOf: name => NAMES[name] || 'software', url: name => artFile(`${name}.webp`) };
})();
