/* A scene of the bridge above the pages, and the way from one page to the next.
   Every scene is two pictures of the same place: before the light has passed, with the road still open, and after it, joined and
   lit. When a page opens the light runs along the bridge, cars follow it and the ropes glow; the light also follows the pointer or
   finger, and the scene has real depth (a picture with the distances). A page ends at its last line, with the next page waiting
   there. Only a learner who stops there and then scrolls on goes to it; at the top the page before comes back in the same way.
   The pictures are our own (docs/ui-design.md). This file changes no text and saves nothing. */
const SkillScenes = (() => {
    if (typeof document === 'undefined') return null;
    const html = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)'), saver = navigator.connection?.saveData;
    const el = (tag, cls, parent) => { const e = document.createElement(tag); if (cls) e.className = cls; parent?.append(e); return e; };
    const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
    // View of the page (ui.js) and its scene.
    const SCENE = { explore: 'explore', career: 'explore', compare: 'explore', discover: 'explore', guide: 'industry', academic: 'plan', industry: 'industry', gaps: 'gaps', plan: 'plan', impact: 'impact', sectors: 'sectors', sector: 'sectors', plans: 'plans', 'sector-plan': 'plans', syllabus: 'plan', roadmap: 'plans', assessment: 'gaps', courses: 'plan', shelves: 'sectors', admin: 'impact' };
    const picture = (name, lit) => artFile(name === 'home' ? 'bridge-wide.webp' : `page-${name}${lit ? '' : '-dim'}.webp`);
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
        for (const s of document.querySelectorAll('.page-scene')) if (s.parentNode !== host || s.dataset.name !== name) { s.parentNode.classList.remove('scene-hero'); s.scene?.end(); s.remove(); }
        document.body.classList.toggle('has-scene', !!host); if (!host || host.querySelector(':scope > .page-scene')) return;
        if (view === 'sectors') { const search = document.querySelector('.sector-search'); if (search) host.append(search); }
        host.classList.add('scene-hero'); const box = el('div', 'page-scene'); box.dataset.name = name; box.setAttribute('aria-hidden', 'true'); host.prepend(box); pair(name, box); alive(host, box, name);
    }
    async function alive(host, box, name) {
        const still = () => box.classList.add('is-plain'); if (calm.matches || saver) return still(); if (html.classList.contains('is-travelling')) still();
        const from = html.classList.contains('is-travelling') ? FULL : -150, canvas = el('canvas', 'scene-live', box); let gone = false; box.scene = { end: () => { gone = true; } };
        if (typeof SkillGlow !== 'undefined' && SkillGlow) await SkillGlow.prepare(canvas.getContext('webgl', GL), [[VERT, FRAG(), ['p']]]); if (gone || !box.isConnected) return;
        const scene = box.scene = stage(box, name, { from, to: FULL }, canvas); if (!scene) return still();
        const point = e => { const r = box.getBoundingClientRect(); scene.point((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); };
        host.addEventListener('pointermove', point, { passive: true }); host.addEventListener('pointerdown', point, { passive: true });
        host.addEventListener('pointerleave', scene.rest); for (const type of ['pointerup', 'pointercancel']) host.addEventListener(type, e => { if (e.pointerType === 'touch') scene.rest(); });
    }

    /* ---- one scene, drawn from its pictures ----
       The cameras are the ones of tools/art/bridge.py: place, the point it looks at, lens. */
    const CAMS = { explore: [[190, -40, 150], [20, 190, 30], 26], sectors: [[-96, 250, 52], [70, 420, 58], 24], plans: [[2.6, -74, 30.4], [-21, 40, 49], 23], industry: [[-66, 206, 74], [-34, 520, 60], 26], gaps: [[72, 70, 44], [-4, 196, 24], 24], plan: [[-62, -46, 9], [8, 70, 62], 20], impact: [[-9, -64, 128], [-52, 170, 24], 24] };
    const FULL = 960, RANGE = [3, 3500], TALL = 720 / 1600;   // FULL: the light has passed the city too
    function camera(name) {
        const [at, to, lens] = CAMS[name], unit = v => { const l = Math.hypot(...v); return v.map(x => x / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
        const f = unit(at.map((v, i) => to[i] - v)), r = unit(cross(f, [0, 0, 1])), u = cross(r, f); return { at, turn: [...r, ...u, ...f.map(v => -v)], fov: [36 / lens, 36 * TALL / lens], range: RANGE };
    }
    const VERT = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
    const FRAG = () => `precision highp float;varying vec2 v;uniform sampler2D dim,lit,deep,air;uniform float time,run,rush,beat,glow,reach,port;uniform vec4 fit;uniform vec2 range,fov,spot,page;uniform vec3 cam;uniform mat3 rot;
    float far(vec2 q){return range.x*pow(range.y/range.x,texture2D(deep,q).r);}
    ${SkillGlow.AURORA}
    vec3 place(vec2 q,float d){return cam+rot*vec3((q-.5)*fov,-1.)*d;}
    void main(){
      vec2 q=fit.xy+v*fit.zw;float d=far(q);
      float mark=texture2D(air,q).r,sky=smoothstep(.72,.96,mark),sea=smoothstep(.2,.45,mark)*smoothstep(.72,.55,mark);vec3 P=place(q,d),way=normalize(rot*vec3((q-.5)*fov,-1.));
      float swell=sin(P.x*.19+time*1.1)*sin(P.y*.12-time*.8)+.6*sin(P.x*.05-P.y*.43+time*1.7);q+=sea*vec2(.0008,.0022)*swell*clamp(110./d,.12,1.6);
      vec3 a=texture2D(dim,q).rgb,b=texture2D(lit,q).rgb;
      /* the light runs along the bridge and then over the city */
      // At an edge the depth lies between the near thing and the sky. The nearest depth around keeps the edge as bright as the thing itself.
      vec2 t=vec2(.0009,.002);float dn=min(d,min(min(far(q+t),far(q-t)),min(far(q+vec2(t.x,-t.y)),far(q+vec2(-t.x,t.y)))));vec3 N=place(q,dn);
      float y=N.y<400.?N.y:400.+(N.y-400.)*.17,grain=soft(N.x*.09+N.z*.13+N.y*.05)*34.,gone=run-y-grain,on=mix(smoothstep(-10.,46.,gone),smoothstep(300.,800.,run),sky);
      float near=1.-smoothstep(reach*.42,reach,distance(v*page,spot*page)/page.x);on*=mix(1.,near,glow);
      vec3 c=mix(a,b,on);float l=dot(c,vec3(.3,.6,.1));c=max(mix(vec3(l),c,1.28)*1.14+vec3(-.010,.002,.020)*(1.-l),0.);
      float edge=exp(-pow((gone-12.)/30.,2.))*rush*(1.-sky);c+=c*edge*1.5+vec3(1.,.50,.20)*edge*(.05+.16*sea);
      float pass=exp(-pow((beat-y)/(y>beat?9.:44.),2.))*(1.-sky)*(1.-sea*.6);c+=c*vec3(1.,.72,.42)*pass*.75*on;
      /* the learner's own light, in the depth of the scene */
      vec2 s=fit.xy+spot*fit.zw;float sd=min(far(s),900.);vec3 L=place(s,sd)-P;c+=(c*1.1+.03)*vec3(1.,.70,.40)*glow*exp(-dot(L,L)/(.05*sd*sd+30.))*(1.-sky);
      /* northern lights in the sky and, softly, on the water */
      if(sky>.02)c+=aurora(way)*.80*sky*(1.-c);
      else if(sea>.02){vec3 up=vec3(way.xy,-way.z+swell*.012+.014*sin(way.x*210.+time*.9)*sin(way.y*160.-time*.7));c+=aurora(normalize(up))*.58*sea*(1.-c);}
      gl_FragColor=vec4(c,1.);}`;
    const GL = { alpha: false, antialias: false, powerPreference: 'low-power' };
    function stage(box, name, { from, to }, canvas = el('canvas', 'scene-live', box)) {
        if (typeof SkillGlow === 'undefined' || !SkillGlow) { canvas.remove(); return null; } const gl = canvas.getContext('webgl', GL), prog = gl && SkillGlow.program(gl, VERT, FRAG(), ['p']); if (!prog) { canvas.remove(); return null; }
        const sheet = SkillGlow.buffer(gl, new Float32Array([-1, -1, 3, -1, -1, 3])), lights = SkillGlow.lights(gl), cam = camera(name), at = {}, u = n => at[n] ??= gl.getUniformLocation(prog, n);
        const now = { x: .5, y: .5, r: 1.6, g: 0 }, aim = { ...now }; let run = from, goal = to, rush = 0, clock = 20 + Math.random() * 40, raf = 0, last = 0, seen = false, ready = false, over = false, odd = 0, beat = -9999, fine = 1, tick = 0, slow = 0;
        const file = (kind, unit) => { const i = kind ? new Image() : null, has = i || box.querySelector(unit ? '.is-lit' : '.is-dim'); if (i) i.src = artFile(`page-${name}-${kind}.webp`); return has.decode().then(() => { if (over) return; gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, has); for (const [n, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, n, v); }); };
        Promise.all([file('', 0), file('', 1), file('depth', 2), file('air', 3)]).then(() => { if (!over) { ready = true; wake(); } }, () => { box.classList.add('is-plain'); end(); });
        const behind = () => document.documentElement.classList.contains('account-open'), wake = () => { if (!raf && seen && ready && !over && !behind()) { last = performance.now(); tick = 0; raf = requestAnimationFrame(frame); } };
        document.addEventListener('skillbridge:awake', wake);
        function size() { const k = Math.min(devicePixelRatio || 1, 1.5) * fine, w = box.clientWidth || 1, h = box.clientHeight || 1, s = Math.min(1, 1500 / (w * k)); canvas.width = Math.round(w * k * s); canvas.height = Math.round(h * k * s); if (ready) draw(); wake(); }
        function draw() {
            const w = canvas.width, h = canvas.height, r = 1 / TALL, q = w / h, fw = .955 * (q > r ? 1 : q / r), fh = .955 * (q > r ? r / q : 1), fit = [(1 - fw) * .6 + (now.x - .5) * -.022, (1 - fh) * .45 + (now.y - .5) * .013, fw, fh], look = [0, 0], /* the picture follows the pointer in one piece: moved by depth, thin ropes near the camera would tear */ port = q < 1 ? 1 : 0;
            gl.viewport(0, 0, w, h); gl.useProgram(prog); gl.bindBuffer(gl.ARRAY_BUFFER, sheet); gl.enableVertexAttribArray(0); gl.disableVertexAttribArray(1); gl.disableVertexAttribArray(2); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
            ['dim', 'lit', 'deep', 'air'].forEach((n, i) => gl.uniform1i(u(n), i)); for (const [n, v] of Object.entries({ time: clock, run, rush, beat, glow: now.g, reach: now.r, port })) gl.uniform1f(u(n), v);
            gl.uniform4fv(u('fit'), fit); gl.uniform2fv(u('range'), RANGE); gl.uniform2fv(u('fov'), cam.fov); gl.uniform2f(u('spot'), now.x, 1 - now.y); gl.uniform2f(u('page'), w, h); gl.uniform3fv(u('cam'), cam.at); gl.uniformMatrix3fv(u('rot'), false, cam.turn);
            gl.drawArrays(gl.TRIANGLES, 0, 3); lights(cam, { look, fit, here: run, rush, beat, time: clock, port, page: [w, h], unit: 2, pick: [1, 0, 0], cars: 1 - now.g * .35 }); if (!canvas.dataset.ready) canvas.dataset.ready = '';
        }
        function frame(time) {
            raf = 0; if (over) return; if (!box.isConnected) return end(); if (behind()) return; const quick = rush > .05 || Math.abs(goal - run) > 2 || Math.abs(aim.x - now.x) + Math.abs(aim.y - now.y) + Math.abs(aim.g - now.g) > .004;
            // A computer that cannot keep up gets a coarser picture, and if that is not enough a still one that wakes for the pointer.
            slow += (Math.min(400, tick ? time - tick : 16) - slow) * .06; tick = time;
            if (slow > 75) { slow = 0; if (fine === 1) { fine = .6; size(); return; } if (!quick) { run = goal; rush = 0; beat = -9999; draw(); tick = 0; return; } }
            if (!quick && odd++ % 2) { raf = requestAnimationFrame(frame); return; }   // at rest every second frame is enough
            const dt = Math.min(.05, (time - last) / 1000), ease = k => 1 - Math.exp(-dt * k), before = run; last = time; clock += dt;
            run += clamp((goal - run) * ease(3.2), -900 * dt, (run < 420 ? 330 : 620) * dt); const pace = clamp(Math.abs(run - before) / dt / 200); rush += (pace - rush) * ease(pace > rush ? 9 : 2); for (const k in now) now[k] += (aim[k] - now[k]) * ease(k === 'r' ? 2.6 : 6);
            beat = goal === FULL && run > FULL - 60 ? -160 + (clock * 150) % 1500 : -9999; draw(); raf = requestAnimationFrame(frame);
        }
        const eye = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (!seen) { cancelAnimationFrame(raf); raf = 0; } wake(); }), sized = new ResizeObserver(size); eye.observe(box); sized.observe(box);
        function end() { if (over) return; over = true; document.removeEventListener('skillbridge:awake', wake); cancelAnimationFrame(raf); eye.disconnect(); sized.disconnect(); gl.getExtension('WEBGL_lose_context')?.loseContext(); canvas.remove(); }
        canvas.addEventListener('webglcontextlost', () => { if (!over) { box.classList.add('is-plain'); end(); } });
        return { end, light(k) { goal = -150 + k * (FULL + 150); wake(); }, point(x, y) { aim.x = clamp(x); aim.y = clamp(y); aim.r = .5; aim.g = 1; wake(); }, rest() { aim.x = aim.y = .5; aim.r = 1.6; aim.g = 0; wake(); } };
    }

    /* ---- from page to page ---- */
    const WAY = [['home', 'home'], ['explore', 'explore'], ['sectors', 'sectors'], ['plans', 'sectorplan'], ['industry', 'industry'], ['gaps', 'gaps'], ['plan', 'plan'], ['impact', 'impact']];   // view, id in the menu
    const say = (en, bn) => html.lang === 'bn' ? bn : en, menu = id => typeof SkillBridgeNav === 'undefined' ? null : SkillBridgeNav.groups[0].items.find(x => x[0] === id);
    let road = null, card = null, back = null, shown = '', going = false, warm = false;
    const quiet = () => calm.matches || saver;
    function ahead(view) {
        const bn = html.lang === 'bn' ? 1 : 0, i = WAY.findIndex(w => w[0] === view), key = i < 0 ? '' : view + bn; if (key === shown && (!key || !WAY[i + 1] || road?.isConnected)) return;
        shown = key; card?.scene?.end(); road?.remove(); back?.remove(); road = card = back = null; warm = false; rest(); html.classList.toggle('has-page-before', i > 0 && !quiet()); const main = document.querySelector('main'); if (i < 0 || !main) return;
        const next = WAY[i + 1], item = next && menu(next[1]), before = WAY[i - 1], home = before && menu(before[1]);
        if (item) {
            road = el('section', 'next-page' + (quiet() ? ' is-still' : '')); road.lang = bn ? 'bn' : 'en'; road.setAttribute('aria-label', say('Next page', 'পরের পাতা'));
            card = el('a', 'next-page-card', road); card.href = item[1]; card.dataset.scene = SCENE[next[0]];
            const words = el('span', 'next-page-words', card); el('small', '', words).textContent = say('Next', 'এরপর'); el('strong', '', words).textContent = item[2 + bn];
            if (!quiet()) { el('em', '', words).textContent = say('This page ends here. Keep scrolling to go on.', 'এই পাতা এখানেই শেষ। পরের পাতায় যেতে আরও স্ক্রল করুন।'); el('i', 'next-page-bar', words); }
            (main.closest('.page-shell') || main).after(road); near.disconnect(); near.observe(road);
        }
        if (home && !quiet()) { // the page before, folded away above the top edge
            back = el('div', 'page-back', document.body); back.lang = bn ? 'bn' : 'en'; back.setAttribute('aria-hidden', 'true'); back.dataset.href = home[1]; back.dataset.scene = SCENE[before[0]] || 'home';
            const words = el('span', 'next-page-words', back); el('strong', '', words).textContent = home[2 + bn]; el('em', '', words).textContent = say('Keep scrolling up to go back.', 'আগের পাতায় ফিরতে আরও উপরে স্ক্রল করুন।'); el('i', 'next-page-bar', words);
        }
    }
    // The pictures of the next page are fetched when the learner comes close to the end.
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting && card && !warm) { warm = true; card.prepend(pair(card.dataset.scene)); if (!quiet()) card.scene = stage(card.querySelector('.scene-pictures'), card.dataset.scene, { from: -150, to: 60 }); } }, { rootMargin: '900px' });

    /* The page stops at its end like any other page. The scroll that brought the learner there is used up: only after a short rest
       does scrolling on begin to open the next page, and it takes some more turns. Whoever stops halfway sees it close again.
       edges[1] is the end of the page, edges[-1] the top. */
    const REST = 340, STAY = 650, TURNS = 660, LEAST = 750;   // ms without scrolling, ms at the edge, pixels to open, ms to open
    const fresh = () => ({ since: 0, armed: false, begun: 0, to: 0, p: 0, last: 0 }), edges = { 1: fresh(), [-1]: fresh() }; let wheel = 0, finger = null, raf = 0, frameAt = 0, peek = 0, high = 0;
    const target = way => way > 0 ? !quiet() && card : back, there = way => way > 0 ? scrollY + innerHeight >= html.scrollHeight - 2 : scrollY <= 1;
    function rest() { for (const way of [1, -1]) Object.assign(edges[way], fresh()); clearTimeout(peek); if (back) { back.classList.remove('is-peek'); back.style.setProperty('--p', 0); } card?.style.setProperty('--p', 0); }
    function look(way) { const e = edges[way]; if (!target(way) || !there(way)) { e.since = 0; e.armed = false; e.to = 0; } else if (!e.since) e.since = performance.now(); return e; }
    function pull(way, amount, isNew) {
        const now = performance.now(), e = look(way); if (going || !e.since) return; edges[-way].to = 0;
        if (!e.armed) { if (!isNew || now - e.since < STAY) return; e.armed = true; }
        if (e.to < .01 && e.p < .02) e.begun = now - 90; e.last = now; e.to = Math.min(1, e.to + amount, e.p + .5, (now - e.begun) / LEAST); if (!raf) { frameAt = now; raf = requestAnimationFrame(open); }
    }
    function open(now) {
        raf = 0; const dt = Math.min(.05, (now - frameAt) / 1000); frameAt = now; let more = false;
        for (const way of [1, -1]) {
            const e = edges[way], node = target(way); if (!node || going) continue; if (!finger && now - e.last > 1500) e.to = 0; e.p += (e.to - e.p) * (1 - Math.exp(-dt * (e.to ? 9 : 5))); if (!e.to && e.p < .002) e.p = 0;
            node.style.setProperty('--p', e.p.toFixed(4)); node.classList.toggle('is-pulled', e.p > 0); if (way > 0) card.scene?.light(.19 + e.p * .81); else if (e.p > 0) dressBack();
            if (e.to >= 1 && e.p > .97) { go(way); return; } if (e.p > 0 || e.to > 0) more = true;
        }
        if (more && !raf) raf = requestAnimationFrame(open);
    }
    function dressBack() { back?.style.setProperty('--side', getComputedStyle(document.body).paddingLeft); if (back && !back.querySelector('.scene-pictures')) back.prepend(pair(back.dataset.scene)); }
    // A list or box under the pointer that can still scroll itself keeps the scroll.
    const taken = (node, way) => { for (let n = node; n && n !== document.body && n !== html; n = n.parentElement) if (n.scrollHeight > n.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(n).overflowY) && (way > 0 ? n.scrollTop + n.clientHeight < n.scrollHeight - 2 : n.scrollTop > 1)) return true; return !!document.querySelector('dialog[open]') || getComputedStyle(document.body).overflowY === 'hidden'; };
    addEventListener('scroll', () => {
        for (const way of [1, -1]) look(way); high = Math.max(high, scrollY); if (scrollY > 1) { back?.classList.remove('is-peek'); return; }
        if (high > 260 && back && !going) { dressBack(); back.classList.add('is-peek'); clearTimeout(peek); peek = setTimeout(() => back?.classList.remove('is-peek'), 2600); } high = 0;   // back at the top: show for a moment that there is a page before
    }, { passive: true });
    addEventListener('resize', () => { for (const way of [1, -1]) look(way); });
    addEventListener('wheel', e => {
        if (going) return e.preventDefault(); if (e.ctrlKey || !e.deltaY || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; const isNew = e.timeStamp - wheel > REST, way = Math.sign(e.deltaY); wheel = e.timeStamp; if (!target(way) || !there(way) || taken(e.target, way)) return;
        pull(way, Math.min(120, Math.abs(e.deltaY) * [1, 34, 600][e.deltaMode]) / TURNS, isNew);
    }, { passive: false });
    addEventListener('touchstart', e => { const y = e.touches[0].clientY; finger = e.touches.length > 1 ? null : { y, on: e.target, 1: !!look(1).since, [-1]: !!look(-1).since }; }, { passive: true });
    addEventListener('touchmove', e => { if (!finger) return; const y = e.touches[0].clientY, by = finger.y - y, way = Math.sign(by); finger.y = y; if (by && finger[way] && !taken(finger.on, way)) pull(way, Math.abs(by) / (innerHeight * .46), true); }, { passive: true });
    for (const type of ['touchend', 'touchcancel']) addEventListener(type, () => { finger = null; for (const way of [1, -1]) edges[way].last = Math.min(edges[way].last, performance.now() - 300); }, { passive: true });
    addEventListener('keydown', e => {
        const way = ['ArrowDown', 'PageDown'].includes(e.key) || e.key === ' ' && !e.shiftKey ? 1 : ['ArrowUp', 'PageUp'].includes(e.key) || e.key === ' ' ? -1 : 0; if (!way || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented || e.target.closest?.('input,select,textarea,button,a,[contenteditable],[role=slider],[role=listbox],[tabindex]:not(main)') || taken(e.target, way)) return;
        pull(way, e.repeat ? .04 : .26, !e.repeat);
    });
    addEventListener('click', e => { const a = e.target.closest?.('.next-page-card'); if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || quiet()) return; e.preventDefault(); go(1); });

    const ease = 'cubic-bezier(.6,.02,.16,1)', wait = ms => new Promise(done => setTimeout(done, ms));
    function cover(name, box) { // the picture of the other page in front of everything, while the page behind it changes
        document.getElementById('page-travel')?.remove(); const c = el('div', '', html); c.id = 'page-travel'; c.setAttribute('aria-hidden', 'true');
        Object.assign(c.style, { left: box.left + 'px', top: '0px', width: box.width + 'px', height: innerHeight + 'px' }); const i = el('img', '', c); i.alt = ''; i.src = picture(name, true); return c;
    }
    const sweep = c => el('i', '', c).animate([{ translate: '-75% 0' }, { translate: '75% 0' }], { duration: 900, easing: 'cubic-bezier(.3,.1,.3,1)', fill: 'both' });   // a band of light passes over the picture
    async function go(way) {
        const node = way > 0 ? card : back; if (going || !node) return; going = true; html.classList.add('is-travelling'); const to = way > 0 ? card.getAttribute('href') : back.dataset.href, name = node.dataset.scene, r = node.getBoundingClientRect(), side = { left: r.left, width: r.width };
        const clip = getComputedStyle(node).clipPath, c = cover(name, side); c.style.clipPath = clip; await c.firstChild.decode().catch(() => {}); sweep(c); c.firstChild.animate([{ scale: 1 }, { scale: 1.1 }], { duration: 900, easing: 'ease-out', fill: 'forwards' });
        await c.animate([{ clipPath: clip }, { clipPath: 'inset(0px 0px 0px 0px round 0px)' }], { duration: edges[way].p > .9 ? 260 : 560, easing: ease, fill: 'forwards' }).finished.catch(() => {}); await wait(200); rest();
        const url = new URL(to, location.href);
        if (url.pathname !== location.pathname) { try { sessionStorage.setItem('skillbridge.travel', JSON.stringify({ name, left: side.left, at: Date.now() })); } catch { /* the next page opens without the picture */ } location.href = url.href; setTimeout(done, 12000); return; }
        location.hash = url.hash; await wait(60); scrollTo({ top: 0, behavior: 'instant' }); land();
    }
    const done = () => { document.getElementById('page-travel')?.remove(); html.classList.remove('is-travelling'); going = false; high = 0; rest(); };
    // The large picture settles into its place above the new page.
    async function land() {
        const c = document.getElementById('page-travel'); if (!c) return done(); going = true; let host = null;
        for (let i = 0; i < 40 && !(host = document.querySelector('.page-scene,.bridge-view')); i++) await wait(50);
        if (!host) { done(); return; } scrollTo({ top: 0, behavior: 'instant' }); await c.firstChild.decode().catch(() => {});
        const r = host.getBoundingClientRect(), words = host.matches('.page-scene') ? [...host.parentNode.children].filter(n => n !== host) : []; words.forEach((n, i) => n.animate([{ opacity: 0, translate: '0 34px' }, {}], { delay: 520 + i * 90, duration: 620, easing: 'cubic-bezier(.2,.75,.25,1)', fill: 'backwards' }));
        await c.animate([{ borderRadius: '0px' }, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', borderRadius: '30px' }], { duration: 950, easing: ease, fill: 'forwards' }).finished.catch(() => {});
        html.classList.remove('is-travelling'); await c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'forwards' }).finished.catch(() => {}); done();
    }
    addEventListener('pageshow', e => { if (e.persisted) done(); });
    return { dress, ahead, land, covers: view => !!SCENE[view], alone: view => !['career', 'sector', 'sector-plan', 'courses'].includes(view) && !!SCENE[view] };
})();
