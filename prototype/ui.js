/* The look and feel layer: pictures, hover light and tilt, numbers that count up, page-change loader, small celebration.
   It only adds decoration around what the pages already show. It reads no answers, saves nothing and changes no text,
   so every page works the same without it. Colours and motion rules are in ui.css, the pictures are in art.js, the bridge in bridge.js. */
(() => {
    const html = document.documentElement, body = document.body, page = location.pathname.split('/').pop() || 'journey.html';
    const calm = matchMedia('(prefers-reduced-motion: reduce)'), mouse = matchMedia('(hover: hover) and (pointer: fine)');
    const el = (tag, cls, parent) => { const e = document.createElement(tag); if (cls) e.className = cls; parent?.append(e); return e; };
    const main = document.querySelector('main');
    const hash = () => decodeURIComponent(location.hash.slice(1));
    const scene = name => { const c = el('canvas', 'ui-scene'); c.dataset.scene = name; c.setAttribute('aria-hidden', 'true'); return c; };
    const has = id => typeof SkillArt !== 'undefined' && SkillArt && SkillArt.has(id);
    const groupOf = id => has(id) ? SkillArt.groupOf(id) : 'software';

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
        if (page === 'courses.html') return id && has(id) ? { view: 'courses', art: id, group: groupOf(id) } : { view: 'shelves', art: 'blocks' };
        if (page === 'admin.html') return { view: 'admin', art: 'data-science' };
        if (page === 'sector-lesson.html') return { view: 'sector-lesson', art: has(id) ? id : 'blocks', group: groupOf(id) };
        if (page === 'lab.html') return { view: 'lab', art: has(id) ? id : 'blocks', group: groupOf(id) };
        if (page === 'syllabus.html') return { view: 'syllabus', art: 'steps', args: [4] };
        if (page === 'cpp-roadmap.html') { const q = new URLSearchParams(location.hash.slice(1)); return q.has('subject') ? { view: 'subject', art: SUBJECT[q.get('subject')] || 'software-engineer' } : q.has('stage') ? { view: 'stage', art: stageScene(q.get('stage')) } : q.has('topic') || q.has('project') ? { view: 'topic' } : { view: 'roadmap', art: 'steps', args: [5] }; }
        if (page === 'cpp.html') return h === 'progress' ? { view: 'progress', art: 'data-science' } : h === 'practice' || h === 'cpp-ai-exercises' ? { view: 'practice', art: 'ai-automation' } : { view: 'assessment', art: 'target' };
        return { view: 'lesson' };
    }

    /* ---- add the pictures. Runs again after a page redraws itself; it never adds one twice. ---- */
    const put = (host, canvas, options) => { host.prepend(canvas); if (typeof SkillArt !== 'undefined' && SkillArt) SkillArt.add(canvas, options); };
    let current = '';
    // The first page: the bridge takes in the title, the lead and the next-step bar. Other pages get the bar back.
    let bridge = null;
    function bridgeHero(now) {
        const root = document.querySelector('#journey-content'), title = root?.querySelector('h1'), lead = root?.querySelector('.home-lead'), bar = document.querySelector('.next-step-bar') || bridge?.bar;
        if (now.view !== 'home') { if (bridge) { bridge.end(); if (bridge.bar && main) main.before(bridge.bar); bridge = null; } return; }
        if (bridge && !bridge.box.isConnected) { bridge.end(); if (bridge.bar && main) main.before(bridge.bar); bridge = null; }
        if (!bridge && title && lead && typeof SkillBridgeScene !== 'undefined' && SkillBridgeScene) bridge = SkillBridgeScene.mount(root, title, lead);
        if (bridge && bar && bar.parentNode !== bridge.box) { bridge.bar = bar; bridge.box.append(bar); bridge.open(); }
    }
    function heroArt(now) {
        bridgeHero(now); if (!now.art || now.art === 'bridge' || typeof SkillScenes !== 'undefined' && SkillScenes?.alone(now.view)) { document.querySelector('.ui-hero-art')?.remove(); return; }
        const root = document.querySelector('#journey-content,#tree-content');
        const host = now.view === 'assessment' ? document.querySelector('.intro-copy') : now.view === 'practice' || now.view === 'progress' ? [...document.querySelectorAll('main .panel')].find(p => p.offsetParent !== null && p.querySelector('h1,h2')) :
            document.querySelector('main .syllabus-hero') || (now.view === 'lab' ? document.querySelector('#lab-content') : now.view === 'roadmap' ? document.querySelector('.career-intro') : now.view === 'stage' || now.view === 'subject' ? document.querySelector('.level-intro') : root?.querySelector(':scope > .scene-hero') || root);
        const old = document.querySelector('.ui-hero-art');
        if (old && (old.parentNode !== host && old.parentNode?.parentNode !== host || old.dataset.scene !== now.art)) old.remove(); else if (old) return;
        if (!host || !host.querySelector('h1,h2')) return;
        const canvas = scene(now.art); canvas.classList.add('ui-hero-art');
        const options = { hero: true };
        put(host, canvas, options);
    }
    function cardArt(card, name, options = {}) {
        if (card.querySelector(':scope > .ui-scene') || !has(name)) return;
        card.dataset.g = options.group || groupOf(name); const c = scene(name); c.classList.add('ui-card-art'); put(card, c, options);
    }
    function decorate() {
        const now = view(), key = now.view + '|' + (now.art || '');
        if (key !== current) { current = key; body.dataset.uiView = now.view; if (now.group) html.dataset.g = now.group; else delete html.dataset.g; }
        if (typeof SkillScenes !== 'undefined' && SkillScenes) { SkillScenes.dress(now.view); SkillScenes.ahead(now.view); }
        heroArt(now);
        for (const c of document.querySelectorAll('.sector-card')) { const id = (c.getAttribute('href') || '').replace('#', ''); cardArt(c, has(id) ? id : 'software-engineer'); }
        for (const c of document.querySelectorAll('.career-card')) { const id = c.querySelector('.card-link')?.getAttribute('href')?.split('career=')[1]; if (id) cardArt(c, id); }
        for (const c of document.querySelectorAll('.home-more > .page-card,.partner-door')) cardArt(c, c.dataset.art);
        document.querySelectorAll('.home-choices > .journey-card').forEach((c, i) => cardArt(c, ['blocks', 'steps', 'target'][i] || 'blocks', { group: ['software', 'data', 'security'][i], args: i === 1 ? [4, 2] : undefined }));
        for (const c of document.querySelectorAll('.phase-card,.subject-card')) { const q = new URLSearchParams((c.querySelector('a.button')?.getAttribute('href') || '#').split('#')[1]); cardArt(c, q.has('stage') ? stageScene(q.get('stage')) : SUBJECT[q.get('subject')] || 'software-engineer'); }
        for (const c of document.querySelectorAll('.optional-path-card')) cardArt(c, stageScene((c.getAttribute('href') || '').split('stage=')[1] || ''));
        document.querySelectorAll('.syllabus-stats').forEach(liven);
        feed(); const win = document.querySelector('.lab-finish'); if (win && !win.dataset.cheered) { win.dataset.cheered = ''; if (touched) cheer(win); }
    }
    // Numbers count up once when they come into view, then a light walks from one to the next, twice.
    const alive = new WeakSet();
    function liven(list) {
        if (alive.has(list) || calm.matches || !('IntersectionObserver' in window)) return; alive.add(list);
        const cells = [...list.children], numbers = cells.map(c => c.querySelector('dd')).filter(Boolean); if (cells.length < 2) return;
        new IntersectionObserver((entries, me) => {
            if (!entries[0].isIntersecting) return; me.disconnect(); const from = performance.now(), last = numbers.map(n => n.textContent), bn = /[০-৯]/, plain = s => +s.replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d)), goal = last.map(s => /^[\d০-৯]{1,4}$/.test(s.trim()) ? plain(s.trim()) : 0);
            const tick = now => { const x = Math.min(1, (now - from) / 900), y = 1 - Math.pow(1 - x, 3); numbers.forEach((n, i) => { if (!goal[i]) return; const v = String(Math.round(goal[i] * y)); n.textContent = x === 1 ? last[i] : bn.test(last[i]) ? v.replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]) : v; }); if (x < 1 && list.isConnected) requestAnimationFrame(tick); }; requestAnimationFrame(tick);
            let k = 0; const walk = () => { cells.forEach((c, i) => c.classList.toggle('is-lit', i === k % cells.length)); if (k++ < cells.length * 2 && list.isConnected) setTimeout(walk, 2000); else cells.forEach(c => c.classList.remove('is-lit')); }; list.classList.add('is-alive'); setTimeout(walk, 900);
        }, { threshold: .4 }).observe(list);
    }
    /* ---- like a feed: words and cards below the screen arrive one after another, each time the learner scrolls down to them ---- */
    const UNIT = 'h1,h2,h3,h4,p,li,dt,dd,tr,summary,figure,form,fieldset,pre,.button,.bar-fill,.ui-card-art,.sector-card,.page-card,.journey-card,.career-card,.phase-card,.subject-card,.optional-path-card,.path-node,.syllabus-module,.sector-lab,.plan-row,.skill-card,.impact-tile,.topic-detail,.chart-card,.partner-door,.course-bay,.course-ticket';
    const CARD = '.partner-door,.course-bay,.course-ticket,.sector-card,.page-card,.journey-card,.career-card,.phase-card,.subject-card,.optional-path-card,.path-node,.syllabus-module,.sector-lab,.skill-card,.impact-tile,.topic-detail,.chart-card', watched = new WeakSet();
    const eye = calm.matches || !('IntersectionObserver' in window) || !body.animate ? null : new IntersectionObserver(list => {
        const come = []; for (const e of list) { const n = e.target; if (e.isIntersecting) { if (n.classList.contains('ui-wait')) come.push(e); } else if (e.boundingClientRect.height && e.boundingClientRect.top >= innerHeight - 1) n.classList.add('ui-wait'); }
        come.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left).forEach((e, i) => {
            const n = e.target, options = { delay: Math.min(i, 9) * 55, duration: 620, easing: 'cubic-bezier(.2,.75,.25,1)', fill: 'backwards' }; n.classList.remove('ui-wait');
            if (n.matches('.bar-fill')) n.animate([{ transform: 'scaleX(0)' }, {}], { ...options, duration: 900 });
            else if (n.matches('h1,h2,h3')) n.animate([{ opacity: 0, clipPath: 'inset(-20% 100% -20% -2%)' }, { opacity: 1, offset: .3 }, { clipPath: 'inset(-20% -2% -20% -2%)' }], { ...options, duration: 850 });
            else n.animate([{ opacity: 0, translate: n.matches(CARD) ? '0 46px' : '0 22px' }, {}], options);
        });
    });
    function feed() {
        if (!eye || !main) return;
        for (const n of main.querySelectorAll(UNIT)) { if (watched.has(n)) continue; watched.add(n); if (n.closest('.bridge,.ui-loader,svg,[contenteditable]') || !n.matches(CARD) && n.parentElement.closest('p,li,dt,dd,tr,summary,figure,form,fieldset,pre,.button')) continue; if (n.getBoundingClientRect().top >= innerHeight) n.classList.add('ui-wait'); eye.observe(n); }
    }
    let queued = 0; const soon = () => { if (!queued) queued = requestAnimationFrame(() => { queued = 0; decorate(); }); };
    if (main) new MutationObserver(soon).observe(main, { childList: true, subtree: true });
    // A new view inside the same page slides in, like a page change.
    addEventListener('hashchange', () => { if (view().view === 'lesson' || page === 'courses.html') return soon(); body.classList.remove('ui-enter'); requestAnimationFrame(() => { decorate(); body.classList.add('ui-enter'); }); });
    decorate();

    /* ---- hover: light that follows the pointer, a slight tilt, and the picture in the card wakes up ---- */
    const LIT = '.partner-door,.sector-card,.page-card,.journey-card,.phase-card,.subject-card,.optional-path-card,.path-node,.syllabus-module,.sector-lab,.syllabus-stages a,.plan-row,.skill-card,.impact-tile,.next-step-bar,.topic-detail,.syllabus-hero';
    const TILT = '.partner-door,.sector-card,.page-card,.home-choices .journey-card,.optional-path-card,.syllabus-stages a,.sector-lab,.impact-tile';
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
        const art = card.querySelector(':scope > .ui-card-art'); if (art) SkillArt.over(art, true);
    }
    function rest(c) { for (const v of ['--rx', '--ry']) c.style.removeProperty(v); const art = c.querySelector(':scope > .ui-card-art'); if (art) SkillArt.over(art, false); }
    if (mouse.matches) {
        addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; at = e; if (!wait) wait = requestAnimationFrame(follow); }, { passive: true });
        html.addEventListener('pointerleave', () => { if (card) rest(card); card = null; dots?.classList.remove('is-on'); });
    }
    // A finger on a card turns its object too, until the finger is lifted or scrolls away.
    let held = null; const drop = () => { if (held) SkillArt.over(held, false); held = null; };
    addEventListener('pointerdown', e => { if (e.pointerType !== 'touch') return; drop(); held = e.target.closest?.(LIT)?.querySelector(':scope > .ui-card-art') || null; if (held) SkillArt.over(held, true); }, { passive: true });
    for (const type of ['pointerup', 'pointercancel']) addEventListener(type, e => { if (e.pointerType === 'touch') setTimeout(drop, 500); }, { passive: true });
    // Keyboard users see the same life in the cards.
    addEventListener('focusin', e => { const c = e.target.closest?.(LIT), art = c?.querySelector(':scope > .ui-card-art'); if (art) SkillArt.over(art, true); });
    addEventListener('focusout', e => { const c = e.target.closest?.(LIT); if (c && c !== card) rest(c); });
    for (const type of ['pointerdown', 'keydown']) addEventListener(type, () => { touched = true; }, { once: true, capture: true });

    /* ---- page change: a thin line at once, and the bridge building itself if the next page is slow ---- */
    let timer = 0, loader = null;
    function hide() { clearTimeout(timer); timer = 0; html.classList.remove('ui-leaving'); loader?.remove(); loader = null; }
    function show() {
        if (loader) return; loader = el('div', 'ui-loader', body);
        // The bridge as one line: a light runs along the road and the lamps come on behind it.
        loader.innerHTML = '<svg viewBox="0 0 640 190" aria-hidden="true"><path class="far" d="M10 138H630M176 26V176M464 26V176M10 128C90 112 140 70 176 34 250 150 390 150 464 34 500 70 550 112 630 128"/><path class="near" pathLength="1" d="M10 138H630"/><g class="lamps">' + Array.from({ length: 15 }, (_, i) => `<circle cx="${40 + i * 40}" cy="124" r="3.2" style="--i:${i}"/>`).join('') + '</g><circle class="glow" r="26" cy="138"/><circle class="dot" r="7" cy="138"/></svg>';
        const say = el('p', '', loader); say.setAttribute('role', 'status'); const bn = html.lang === 'bn'; say.textContent = bn ? 'খুলছে…' : 'Opening…'; say.lang = bn ? 'bn' : 'en';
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
            const b = el('i', '', box), a = -Math.PI * (.12 + .76 * Math.random()), far = 140 + Math.random() * 260; b.style.cssText = `left:${r.left + r.width / 2}px;top:${Math.max(90, r.top + 40)}px;background:${Object.values(SkillArt?.hues || { a: '#ff5a1f' })[i % 6]};border-radius:${i % 3 ? 3 : 50}${i % 3 ? 'px' : '%'}`;
            b.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${Math.cos(a) * far}px,${Math.sin(a) * far}px) rotate(${Math.random() * 500}deg)`, opacity: 1, offset: .45, easing: 'ease-in' }, { transform: `translate(${Math.cos(a) * far * 1.25}px,${Math.sin(a) * far + 420}px) rotate(${Math.random() * 900}deg)`, opacity: 0 }], { duration: 1500 + Math.random() * 700, easing: 'cubic-bezier(.15,.8,.4,1)', fill: 'forwards' });
        }
        setTimeout(() => box.remove(), 2400);
    }
})();
