/* The look and feel layer: 3D pictures, hover light and tilt, page-change loader, small celebration.
   It only adds decoration around what the pages already show. It reads no answers, saves nothing and changes no text,
   so every page works the same without it. Colours and motion rules are in ui.css, the 3D engine is scene3d.js. */
(() => {
    const html = document.documentElement, body = document.body, page = location.pathname.split('/').pop() || 'journey.html';
    const calm = matchMedia('(prefers-reduced-motion: reduce)'), mouse = matchMedia('(hover: hover) and (pointer: fine)');
    const el = (tag, cls, parent) => { const e = document.createElement(tag); if (cls) e.className = cls; parent?.append(e); return e; };
    const hash = () => decodeURIComponent(location.hash.slice(1));
    const scene = name => { const c = el('canvas', 'ui-scene'); c.dataset.scene = name; c.setAttribute('aria-hidden', 'true'); return c; };
    const has = id => typeof Scene3D !== 'undefined' && Scene3D && Scene3D.has(id);
    const groupOf = id => has(id) ? Scene3D.groupOf(id) : 'software';

    /* ---- which picture belongs where ---- */
    const VIEW = { home: 'bridge', explore: 'blocks', industry: 'product', gaps: 'target', plan: 'steps', impact: 'data-science', guide: 'llm-engineering', academic: 'fullstack', discover: 'blocks', compare: 'qa' };
    const SUBJECT = { 'java-oop': 'blockchain', 'version-control': 'data-engineering', linux: 'backend', algorithms: 'ai-ml', 'discrete-maths': 'graphic-design', quality: 'qa', sql: 'database', networking: 'networking', 'db-design': 'database', 'web-basics': 'frontend', 'rest-basics': 'backend', 'operating-systems': 'embedded', 'engineering-design': 'ui-ux', 'general-testing': 'qa', 'security-basics': 'cybersecurity', 'release-engineering': 'cloud', teamwork: 'product', 'ai-basics': 'ai-automation', portfolio: 'graphic-design', interviews: 'llm-engineering', 'open-source': 'blocks', spring: 'backend', apis: 'backend', auth: 'cybersecurity', orm: 'database', 'service-testing': 'qa', docker: 'cloud', cloud: 'cloud', cicd: 'data-engineering', redis: 'database', observability: 'data-science', 'system-design': 'fullstack', python: 'software-engineer', llm: 'llm-engineering', prompts: 'llm-engineering', rag: 'data-engineering', 'responsible-ai': 'cybersecurity' };
    const STAGE = { foundations: 'software-engineer', 'algorithms-design': 'ai-ml', 'data-networking': 'networking', 'reliable-development': 'cloud', career: 'target', backend: 'backend', cloud: 'cloud', ai: 'ai-automation' };
    const stageScene = id => STAGE[id] || (/ai/.test(id) ? 'ai-automation' : /cloud|devops/.test(id) ? 'cloud' : /back/.test(id) ? 'backend' : 'blocks');

    function view() {
        const h = hash(), [id] = h.split('/');
        if (page === 'journey.html') return h.startsWith('career=') ? { view: 'career', art: h.slice(7), group: groupOf(h.slice(7)) } : { view: VIEW[h] ? h : 'home', art: VIEW[h] || 'bridge' };
        if (page === 'sectors.html') return id && has(id) ? { view: 'sector', art: id, group: groupOf(id) } : { view: 'sectors', art: 'blocks' };
        if (page === 'sector-plan.html') return id && has(id) ? { view: h.endsWith('/check') ? 'check' : 'sector-plan', art: id, group: groupOf(id) } : { view: 'plans', art: 'target' };
        if (page === 'lab.html') return { view: 'lab', art: has(id) ? id : 'blocks', group: groupOf(id) };
        if (page === 'syllabus.html') return { view: 'syllabus', art: 'steps', args: [4] };
        if (page === 'cpp-roadmap.html') { const q = new URLSearchParams(location.hash.slice(1)); return q.has('subject') ? { view: 'subject', art: SUBJECT[q.get('subject')] || 'software-engineer' } : q.has('stage') ? { view: 'stage', art: stageScene(q.get('stage')) } : q.has('topic') || q.has('project') ? { view: 'topic' } : { view: 'roadmap', art: 'steps', args: [5] }; }
        if (page === 'cpp.html') return h === 'progress' ? { view: 'progress', art: 'data-science' } : h === 'practice' || h === 'cpp-ai-exercises' ? { view: 'practice', art: 'ai-automation' } : { view: 'assessment', art: 'target' };
        return { view: 'lesson' };
    }

    /* ---- add the pictures. Runs again after a page redraws itself; it never adds one twice. ---- */
    const put = (host, canvas, options) => { host.prepend(canvas); if (typeof Scene3D !== 'undefined' && Scene3D) Scene3D.add(canvas, options); };
    let current = '';
    function heroArt(now) {
        if (!now.art) return;
        const root = document.querySelector('#journey-content,#tree-content');
        const host = now.view === 'assessment' ? document.querySelector('.intro-copy') : now.view === 'practice' || now.view === 'progress' ? [...document.querySelectorAll('main .panel')].find(p => p.offsetParent !== null && p.querySelector('h1,h2')) :
            document.querySelector('main .syllabus-hero') || (now.view === 'lab' ? document.querySelector('#lab-content') : now.view === 'roadmap' ? document.querySelector('.career-intro') : now.view === 'stage' || now.view === 'subject' ? document.querySelector('.level-intro') : root);
        const old = document.querySelector('.ui-hero-art');
        if (old && (old.parentNode !== host && old.parentNode?.parentNode !== host || old.dataset.scene !== now.art)) old.remove(); else if (old) return;
        if (!host || !host.querySelector('h1,h2')) return;
        const canvas = scene(now.art); canvas.classList.add('ui-hero-art');
        const options = { hero: true, args: now.args, build: now.art === 'bridge' };
        if (now.art === 'bridge') { const lead = host.querySelector('.home-lead'); if (!lead) return; lead.after(canvas); if (typeof Scene3D !== 'undefined' && Scene3D) Scene3D.add(canvas, options); }
        else put(host, canvas, options);
    }
    function cardArt(card, name, options = {}) {
        if (card.querySelector(':scope > .ui-scene') || !has(name)) return;
        card.dataset.g = options.group || groupOf(name); const c = scene(name); c.classList.add('ui-card-art'); put(card, c, options);
    }
    function decorate() {
        const now = view(), key = now.view + '|' + (now.art || '');
        if (key !== current) { current = key; body.dataset.uiView = now.view; if (now.group) html.dataset.g = now.group; else delete html.dataset.g; }
        heroArt(now);
        for (const c of document.querySelectorAll('.sector-card')) { const id = (c.getAttribute('href') || '').replace('#', ''); cardArt(c, has(id) ? id : 'software-engineer'); }
        for (const c of document.querySelectorAll('.career-card')) { const id = c.querySelector('.card-link')?.getAttribute('href')?.split('career=')[1]; if (id) cardArt(c, id); }
        document.querySelectorAll('.home-choices > .journey-card').forEach((c, i) => cardArt(c, ['blocks', 'steps', 'target'][i] || 'blocks', { group: ['software', 'data', 'security'][i], args: i === 1 ? [4, 2] : undefined }));
        for (const c of document.querySelectorAll('.phase-card,.subject-card')) { const q = new URLSearchParams((c.querySelector('a.button')?.getAttribute('href') || '#').split('#')[1]); cardArt(c, q.has('stage') ? stageScene(q.get('stage')) : SUBJECT[q.get('subject')] || 'software-engineer'); }
        for (const c of document.querySelectorAll('.optional-path-card')) cardArt(c, stageScene((c.getAttribute('href') || '').split('stage=')[1] || ''));
        const win = document.querySelector('.lab-finish'); if (win && !win.dataset.cheered) { win.dataset.cheered = ''; if (touched) cheer(win); }
    }
    let queued = 0; const soon = () => { if (!queued) queued = requestAnimationFrame(() => { queued = 0; decorate(); }); };
    const main = document.querySelector('main');
    if (main) new MutationObserver(soon).observe(main, { childList: true, subtree: true });
    // A new view inside the same page slides in, like a page change.
    addEventListener('hashchange', () => { if (view().view === 'lesson') return soon(); body.classList.remove('ui-enter'); requestAnimationFrame(() => { decorate(); body.classList.add('ui-enter'); }); });
    decorate();

    /* ---- hover: light that follows the pointer, a slight tilt, and the picture in the card wakes up ---- */
    const LIT = '.sector-card,.journey-card,.phase-card,.subject-card,.optional-path-card,.path-node,.syllabus-module,.sector-lab,.syllabus-stages a,.plan-row,.skill-card,.impact-tile,.next-step-bar,.topic-detail,.syllabus-hero';
    const TILT = '.sector-card,.home-choices .journey-card,.optional-path-card,.syllabus-stages a,.sector-lab,.impact-tile';
    let card = null, spot = null, touched = false, wait = 0, at = null;
    const dots = mouse.matches && !calm.matches ? el('div', 'ui-dots', body) : null; dots?.setAttribute('aria-hidden', 'true');
    function follow() {
        wait = 0; const e = at, target = e.target.closest?.(LIT) || null;
        if (dots) { dots.style.transform = `translate(${e.clientX - 260}px,${e.clientY - 260}px)`; dots.style.backgroundPosition = `${260 - e.clientX}px ${260 - e.clientY}px`; dots.classList.add('is-on'); }
        const button = e.target.closest?.('.button,.card-link'); if (button !== spot) spot = button;
        if (spot) { const r = spot.getBoundingClientRect(); spot.style.setProperty('--mx', e.clientX - r.left + 'px'); spot.style.setProperty('--my', e.clientY - r.top + 'px'); }
        if (target !== card) { if (card) rest(card); card = target; }
        if (!card) return;
        const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        card.style.setProperty('--mx', x * r.width + 'px'); card.style.setProperty('--my', y * r.height + 'px');
        if (card.matches(TILT) && !calm.matches) { card.style.setProperty('--ry', (x - .5) * 7 + 'deg'); card.style.setProperty('--rx', (.5 - y) * 7 + 'deg'); }
        const art = card.querySelector(':scope > .ui-card-art'); if (art) Scene3D.over(art, true, x * 2 - 1, y * 2 - 1);
    }
    function rest(c) { for (const v of ['--rx', '--ry']) c.style.removeProperty(v); const art = c.querySelector(':scope > .ui-card-art'); if (art) Scene3D.over(art, false); }
    if (mouse.matches) {
        addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; at = e; if (!wait) wait = requestAnimationFrame(follow); }, { passive: true });
        html.addEventListener('pointerleave', () => { if (card) rest(card); card = null; dots?.classList.remove('is-on'); });
    }
    // Keyboard users see the same life in the cards.
    addEventListener('focusin', e => { const c = e.target.closest?.(LIT), art = c?.querySelector(':scope > .ui-card-art'); if (art) Scene3D.over(art, true); });
    addEventListener('focusout', e => { const c = e.target.closest?.(LIT); if (c && c !== card) rest(c); });
    for (const type of ['pointerdown', 'keydown']) addEventListener(type, () => { touched = true; }, { once: true, capture: true });

    /* ---- page change: a thin line at once, and the bridge building itself if the next page is slow ---- */
    let timer = 0, loader = null;
    function hide() { clearTimeout(timer); timer = 0; html.classList.remove('ui-leaving'); loader?.remove(); loader = null; }
    function show() {
        if (loader) return; loader = el('div', 'ui-loader', body); const c = scene('bridge'); loader.append(c);
        const say = el('p', '', loader); say.setAttribute('role', 'status'); const bn = html.lang === 'bn'; say.textContent = bn ? 'খুলছে…' : 'Opening…'; say.lang = bn ? 'bn' : 'en';
        if (typeof Scene3D !== 'undefined' && Scene3D) Scene3D.add(c, { hero: true, build: true, pace: .3 });
        loader.addEventListener('click', hide); timer = setTimeout(hide, 45000);
    }
    addEventListener('click', e => {
        const a = e.target.closest?.('a[href]'); if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank' || a.hasAttribute('download')) return;
        const url = new URL(a.href, location.href); if (url.origin !== location.origin || !/^https?:$/.test(url.protocol) || url.pathname === location.pathname && url.search === location.search) return;
        hide(); html.classList.add('ui-leaving'); timer = setTimeout(show, 450);
    });
    addEventListener('pageshow', hide); addEventListener('pagehide', () => clearTimeout(timer));
    addEventListener('keydown', e => { if (e.key === 'Escape' && loader) hide(); });
    // Ask the browser to fetch the next page early when a link is hovered. Ignored by browsers that do not know it.
    if (HTMLScriptElement.supports?.('speculationrules') && !navigator.connection?.saveData) { const s = el('script'); s.type = 'speculationrules'; s.textContent = JSON.stringify({ prefetch: [{ where: { href_matches: '/*.html*' }, eagerness: 'moderate' }] }); document.head.append(s); }

    /* ---- a finished lab throws a handful of blocks in the brand colours ---- */
    function cheer(target) {
        if (calm.matches || !target.animate) return; const r = target.getBoundingClientRect(), box = el('div', 'ui-cheer', body); box.setAttribute('aria-hidden', 'true');
        for (let i = 0; i < 36; i++) {
            const b = el('i', '', box), a = -Math.PI * (.12 + .76 * Math.random()), far = 140 + Math.random() * 260; b.style.cssText = `left:${r.left + r.width / 2}px;top:${Math.max(90, r.top + 40)}px;background:${Object.values(Scene3D?.hues || { a: ['#ff5a1f'] })[i % 6][0]};border-radius:${i % 3 ? 3 : 50}${i % 3 ? 'px' : '%'}`;
            b.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${Math.cos(a) * far}px,${Math.sin(a) * far}px) rotate(${Math.random() * 500}deg)`, opacity: 1, offset: .45, easing: 'ease-in' }, { transform: `translate(${Math.cos(a) * far * 1.25}px,${Math.sin(a) * far + 420}px) rotate(${Math.random() * 900}deg)`, opacity: 0 }], { duration: 1500 + Math.random() * 700, easing: 'cubic-bezier(.15,.8,.4,1)', fill: 'forwards' });
        }
        setTimeout(() => box.remove(), 2400);
    }
})();
