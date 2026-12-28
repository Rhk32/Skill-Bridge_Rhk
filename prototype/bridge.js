/* The bridge on the first page: slide a light along it. The road joins in front of the light, the lamps stay on behind it,
   and each of the five learning steps is a stop with a small live picture of what happens there.
   The bridge is our own 3D scene, rendered to pictures (docs/ui-design.md). This file picks the picture for the place of the
   light and adds what reacts to the learner: light under the pointer, rings on the water and a slight look around.
   It reads saved progress through SkillBridgeGuide and never changes it. */
const SkillBridgeScene = (() => {
    if (typeof document === 'undefined') return null;
    const DECK = SkillGlow.DECK, calm = matchMedia('(prefers-reduced-motion: reduce)'), saver = navigator.connection?.saveData || /2g/.test(navigator.connection?.effectiveType || '');
    const UP = { imageOrientation: 'flipY', colorSpaceConversion: 'none' };   // WebGL counts rows from the bottom.
    const behind = () => document.documentElement.classList.contains('account-open');   // the sign in window covers the page
    const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), STOP = [0, 1, 2, 3, 4].map(k => .03 + k * .235);
    const bangla = () => document.documentElement.lang === 'bn', t = (en, bn) => bangla() ? bn : en, num = n => bangla() ? String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]) : String(n);
    const el = (tag, cls, parent, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; parent?.append(e); return e; };

    /* ---- the pictures: one file with a small index, read while it downloads, coarse steps first ---- */
    async function readPack(url, got, signal) {
        const answer = await fetch(url, { signal }); if (!answer.ok || !answer.body) throw new Error('No pictures');
        const reader = answer.body.getReader(); let data = new Uint8Array(0), index = null, next = 0;
        for (;;) {
            const { done, value } = await reader.read();
            if (value) { const more = new Uint8Array(data.length + value.length); more.set(data); more.set(value, data.length); data = more; }
            if (!index && data.length > 4) { const n = new DataView(data.buffer).getUint32(0, true); if (data.length >= 4 + n) { index = JSON.parse(new TextDecoder().decode(data.subarray(4, 4 + n))); data = data.slice(4 + n); got(index); } }
            while (index && next < index.files.length && data.length >= index.files[next].size) { const f = index.files[next++]; got(index, f, new Blob([data.slice(0, f.size)], { type: 'image/webp' })); data = data.slice(f.size); }
            if (done) return;
        }
    }

    const VERT = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
    const FRAG = `precision highp float;varying vec2 v;uniform sampler2D a,b,nd,al,win,air;uniform float k,time,lit,ready,night,city,port;uniform vec4 fit;uniform vec2 look,range,px;uniform vec3 cam,lp;uniform mat3 rot;uniform vec2 fov;uniform vec4 ring[5];
    float far(vec2 q){return range.x*pow(range.y/range.x,texture2D(nd,q).b);}
    ${SkillGlow.AURORA}
    float calmer(vec2 q){return mix(mix(.40,1.,smoothstep(.36,.60,q.x)),.70,port);}   // softer behind the words
    vec3 place(vec2 q,float d){return cam+rot*vec3((q-.5)*fov,-1.)*d;}
    void main(){
      vec2 q=fit.xy+v*fit.zw;float glow=0.,wave=0.;
      if(ready>.5){
        float d=far(q);q+=look*(clamp(150./d,0.,1.6)-.5);q=clamp(q,.001,.999);d=far(q);vec3 P=place(q,d);
        float wet=smoothstep(1.2,.3,P.z)*step(d,range.y*.93);
        if(wet>0.){
          float w=0.;for(int i=0;i<5;i++){float age=ring[i].z;if(age<0.||age>5.)continue;float r=length(P.xy-ring[i].xy),R=age*17.;w+=sin((r-R)*.75)*exp(-pow((r-R)/9.,2.))*exp(-age*.8)*ring[i].w;}
          float swell=sin(P.x*.21+time*1.1)*sin(P.y*.13-time*.8)*.35;
          q.y+=wet*(w*.011+swell*.0011)*clamp(90./d,.15,1.4);q.x+=wet*w*.003;glow=wet*max(w,0.)*.10;wave=w+swell;
        }
      }
      vec3 c=mix(texture2D(a,q).rgb,texture2D(b,q).rgb,k);
      if(night>.5){
        if(city>.001){vec2 cell=floor(q*vec2(150.,84.));float from=distance(q*vec2(1.6,1.),vec2(1.24,.45))*.62+.30*hash(cell.x+cell.y*151.)*step(-.02,normalize(rot*vec3((q-.5)*fov,-1.)).z);c=min(c+texture2D(win,q).rgb*smoothstep(from,from+.10,city*1.35),1.);}
        vec3 way=normalize(rot*vec3((q-.5)*fov,-1.));float mark=texture2D(air,q).g,open=way.z>0.?clamp(mark*2.-1.,0.,1.):0.,sea=way.z<0.?smoothstep(.08,.44,mark):0.;   // white is sky, grey is water
        if(open>.02)c+=aurora(way)*.66*open*calmer(q)*(1.-c);
        else if(sea>.02){way.z=-way.z+wave*.02+.012*sin(way.x*230.+time*.9)*sin(way.y*170.-time*.7);c+=aurora(normalize(way))*.15*sea*calmer(q)*(1.-c);}
      }
      if(ready>.5&&lit>.004){
        float d=far(q);vec3 P=place(q,d),g=texture2D(nd,q).rgb;vec2 n2=g.rg*2.-1.;vec3 N=rot*vec3(n2,sqrt(max(0.,1.-dot(n2,n2))));
        vec3 L=lp-P;float D=dot(L,L);vec3 A=texture2D(al,q).rgb;L*=inversesqrt(D+.01);
        vec3 H=normalize(L+normalize(cam-P));float e=max(dot(N,L),0.)*.9+.08,s=pow(max(dot(N,H),0.),36.);
        vec3 on=(A*e*1.5+s*.22)*vec3(1.,.70,.40)*lit*(620./(D+300.))*step(d,range.y*.93);c=c+on*(1.-c*.7);
      }
      c+=glow*vec3(.55,.65,.8);gl_FragColor=vec4(c,1.);}`;

    const GL = { alpha: false, antialias: false, powerPreference: 'low-power' }, prepare = canvas => SkillGlow.prepare(canvas.getContext('webgl', GL), [[VERT, FRAG, ['p']]]);
    function stage(canvas, poster) {
        const gl = canvas.getContext('webgl', GL); if (!gl) return null;
        const prog = SkillGlow.program(gl, VERT, FRAG, ['p']), sheet = SkillGlow.buffer(gl, new Float32Array([-1, -1, 3, -1, -1, 3])); if (!prog) return null;
        const whole = () => { gl.useProgram(prog); gl.bindBuffer(gl.ARRAY_BUFFER, sheet); gl.enableVertexAttribArray(0); gl.disableVertexAttribArray(1); gl.disableVertexAttribArray(2); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); };
        const lights = SkillGlow.lights(gl), ropes = (m, see) => { lights(m, { ...see, unit: 2, page: see.page || [canvas.width, canvas.height] }); whole(); };
        whole(); const at = name => gl.getUniformLocation(prog, name);
        const U = Object.fromEntries('a b nd al win air k time lit ready night city port fit look range cam lp rot fov'.split(' ').map(n => [n, at(n)])); U.ring = at('ring[0]');
        const tex = image => { const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image); for (const [n, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, n, v); return x; };
        ['a', 'b', 'nd', 'al', 'win', 'air'].forEach((n, i) => gl.uniform1i(U[n], i));
        return { gl, U, tex, ropes, bind: (unit, texture) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, texture); }, poster };
    }

    /* ---- small live pictures, one for each step. They use names and lessons that are already on the platform. ---- */
    const example = head => el('span', 'live-tag', head, t('Example', 'উদাহরণ'));
    // Real lessons of three very different careers (careers/sector-lessons/).
    const LESSONS = [['ui-ux', 'One screen, five faces', 'এক পর্দার পাঁচ চেহারা'], ['data-science', 'Start with the decision', 'সিদ্ধান্ত থেকে শুরু করুন'], ['video-editing', 'Wide, medium, close', 'দূর থেকে, মাঝামাঝি, কাছ থেকে']];
    const PANELS = [
        { // choose a career: the learner scrolls the list; the career under the pointer or in the click lights up
            art: 'blocks', href: 'journey.html#explore', action: ['See careers', 'ক্যারিয়ার দেখুন'], time: 9000, use: true, build(box) {
                const list = el('div', 'live-list', box); list.setAttribute('role', 'group'); list.setAttribute('aria-label', t('All careers', 'সব ক্যারিয়ার')); let mouseY = null;
                const rows = SECTORS.map((s, i) => { const r = el('button', 'live-row', list), p = el('img', '', r); r.type = 'button'; r.tabIndex = i ? -1 : 0; r.setAttribute('aria-pressed', 'false'); p.loading = 'lazy'; p.alt = ''; p.width = p.height = 44; p.src = SkillArt.url(s.id); el('b', '', r, s.name[bangla() ? 1 : 0]); el('span', '', r, SkillSectors.holds(s, bangla())); return r; });
                const pick = i => {
                    rows.forEach((r, k) => { r.classList.toggle('is-on', k === i); r.setAttribute('aria-pressed', String(k === i)); r.tabIndex = k === i ? 0 : -1; });
                    const a = box.closest('.live-card')?.querySelector('.live-foot a'); if (a) { a.href = SECTORS[i].page || 'sectors.html#' + SECTORS[i].id; a.textContent = t('Open this career', 'এই ক্যারিয়ারটি খুলুন'); }
                };
                // While scrolling, the row under the mouse lights up. By touch, the light moves down the list with the scroll.
                list.addEventListener('pointermove', e => { mouseY = e.pointerType === 'mouse' ? e.clientY : null; }); list.addEventListener('pointerleave', () => { mouseY = null; });
                list.addEventListener('scroll', () => { const top = list.getBoundingClientRect().top, at = mouseY === null ? list.scrollTop / Math.max(1, list.scrollHeight - list.clientHeight) * list.clientHeight : mouseY - top, y = list.scrollTop + at; const i = rows.findIndex(r => r.offsetTop + r.offsetHeight + 4 > y); pick(i < 0 ? rows.length - 1 : i); }, { passive: true });
                list.addEventListener('click', e => { const i = rows.indexOf(e.target.closest('.live-row')); if (i >= 0) pick(i); });
                list.addEventListener('keydown', e => { const i = rows.indexOf(document.activeElement), to = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: rows.length - 1 }[e.key]; if (i < 0 || to === undefined) return; e.preventDefault(); const k = Math.max(0, Math.min(rows.length - 1, to)); rows[k].focus(); pick(k); });
            } },
        { // check your skills: bars fill one after another
            art: 'target', href: 'sector-plan.html', action: ['Check my skills', 'আমার দক্ষতা যাচাই করুন'], time: 6000, build(box, head, run) {
                example(head);
                [[t('Design', 'ডিজাইন'), .8], [t('Working with data', 'ডেটা নিয়ে কাজ'), .55], [t('Online safety', 'অনলাইন নিরাপত্তা'), .25], [t('Teamwork', 'দলে কাজ করা'), .7]].forEach(([name, level], i) => {
                    const r = el('div', 'live-skill', box); el('b', '', r, name); const n = el('span', '', r, ''), bar = el('i', '', r); bar.style.setProperty('--to', level);
                    run(350 + i * 850, () => { r.classList.add('is-on'); if (level < .4) r.classList.add('is-low'); count(n, level * 100, 800, x => num(x) + '%'); });
                });
            } },
        { // learn: lessons of different careers, one after another
            art: 'steps', href: 'sectors.html', action: ['Open the lessons', 'পাঠগুলো দেখুন'], time: 7200, build(box, head, run) {
                const rows = LESSONS.map(([id, ...title]) => { const r = el('div', 'live-row live-lesson', box), p = el('img', '', r); p.alt = ''; p.width = p.height = 44; p.src = SkillArt.url(id); const words = el('b', '', r, title[bangla() ? 1 : 0]); el('small', '', words, SECTORS.find(s => s.id === id).name[bangla() ? 1 : 0]); return r; });
                rows.forEach((r, i) => run(400 + i * 1900, () => rows.forEach(x => x.classList.toggle('is-on', x === r))));
            } },
        { // practise: a try, an answer, another try
            art: 'embedded', href: 'sectors.html', action: ['See all 25 sectors: lessons and labs', '২৫টি সেক্টরের পাঠ ও ল্যাব দেখুন'], time: 6600, build(box, head, run) {
                el('p', 'live-title', box, t('Which sign shows that an email is fake?', 'কোনটি দেখে বুঝবেন ইমেইলটি নকল?'));
                const blocks = el('div', 'live-blocks is-words', box), parts = [t('It has a logo', 'এতে একটি লোগো আছে'), t('It came in the morning', 'এটি সকালে এসেছে'), t('The link opens a strange address', 'লিংকটি অচেনা ঠিকানায় যায়')].map(x => el('code', '', blocks, x)), say = el('p', 'live-say', box, t('Not this one. Look at where the link goes.', 'এটি নয়। লিংকটি কোথায় যায়, তা দেখুন।'));
                parts.forEach((p, i) => run(500 + i * 500, () => parts.forEach(x => x.classList.toggle('is-on', x === p))));
                run(2100, () => parts.forEach((x, i) => x.classList.toggle('is-on', i === 1))); run(2700, () => parts[1].classList.add('is-wrong')); run(3000, () => say.classList.add('is-on'));
                run(4600, () => { say.classList.remove('is-on'); parts[1].classList.remove('is-wrong', 'is-on'); parts[2].classList.add('is-on'); });
            } },
        { // see your progress: a line that grows
            art: 'data-science', href: 'journey.html#impact', action: ['See my progress', 'আমার অগ্রগতি দেখুন'], time: 6200, build(box, head, run) {
                example(head); const big = el('p', 'live-number', box), n = el('b', '', big, num(0)); el('span', '', big, t('lessons finished', 'টি পাঠ শেষ'));
                const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 300 96'); svg.classList.add('live-graph'); box.append(svg);
                for (const [cls, d] of [['area', 'M0 90C50 86 70 78 100 66S160 52 190 40 250 26 292 10V96H0Z'], ['line', 'M0 90C50 86 70 78 100 66S160 52 190 40 250 26 292 10']]) { const p = document.createElementNS(NS, 'path'); p.setAttribute('class', cls); p.setAttribute('d', d); p.setAttribute('pathLength', 1); svg.append(p); }
                run(300, () => { svg.classList.add('is-on'); count(n, 18, 2400, num); });
            } }
    ];
    function count(node, to, time, say) {
        if (calm.matches) { node.textContent = say(Math.round(to)); return; } const from = performance.now();
        const go = now => { const x = clamp((now - from) / time), y = 1 - Math.pow(1 - x, 3); node.textContent = say(Math.round(to * y)); if (x < 1 && node.isConnected) requestAnimationFrame(go); }; requestAnimationFrame(go);
    }

    /* ---- liquid glass ----
       The rim of the glass bends what lies behind it. The bend is a small picture (red: sideways, green: up and down) made here for
       the exact size of the element. Only Chromium browsers can bend a backdrop; the others get plain frosted glass from ui.css. */
    const BENDS = !!navigator.userAgentData?.brands?.some(b => b.brand === 'Chromium') && matchMedia('(hover:hover) and (pointer:fine)').matches && !matchMedia('(prefers-reduced-transparency:reduce)').matches && !navigator.connection?.saveData;
    let glasses = 0;
    function glass(home, { radius, rim, bend, blur }) { // gives back a function that fits the glass to an element
        if (!BENDS) return () => {};
        const NS = 'http://www.w3.org/2000/svg', make = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent?.append(e); return e; };
        const svg = make('svg', { class: 'glass-map', width: 0, height: 0, 'aria-hidden': 'true' }), id = 'glass-' + ++glasses, filter = make('filter', { id, x: 0, y: 0, filterUnits: 'userSpaceOnUse', primitiveUnits: 'userSpaceOnUse', 'color-interpolation-filters': 'sRGB' }, svg);
        make('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: blur, result: 'soft' }, filter); const map = make('feImage', { x: 0, y: 0, preserveAspectRatio: 'none', result: 'map' }, filter); make('feDisplacementMap', { in: 'soft', in2: 'map', scale: bend * 2, xChannelSelector: 'R', yChannelSelector: 'G' }, filter); home.append(svg);
        let w = 0, h = 0;
        return node => {
            const W = Math.round(node.offsetWidth), H = Math.round(node.offsetHeight); if (!W || !H) return; node.style.setProperty('--bend', `url(#${id})`); node.classList.add('is-bent'); if (W === w && H === h) return; w = W; h = H;
            const c = el('canvas'), g = c.getContext('2d'), R = Math.min(radius, W / 2, H / 2), B = Math.min(rim, W / 2, H / 2); c.width = W; c.height = H; const d = g.createImageData(W, H);
            for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
                const px = x + .5 - W / 2, py = y + .5 - H / 2, qx = Math.abs(px) - W / 2 + R, qy = Math.abs(py) - H / 2 + R, i = (y * W + x) * 4; let nx = 0, ny = 0, deep;
                if (qx > 0 && qy > 0) { const l = Math.hypot(qx, qy) || 1; deep = R - l; nx = qx / l; ny = qy / l; } else if (qx > qy) { deep = R - qx; nx = 1; } else { deep = R - qy; ny = 1; }
                const t = clamp(1 - deep / B), m = 1 - Math.sqrt(1 - t * t); d.data[i] = 128 - Math.sign(px) * nx * m * 127; d.data[i + 1] = 128 - Math.sign(py) * ny * m * 127; d.data[i + 2] = 128; d.data[i + 3] = 255;
            }
            g.putImageData(d, 0, 0); for (const n of [filter, map]) { n.setAttribute('width', W); n.setAttribute('height', H); } map.setAttribute('href', c.toDataURL());
        };
    }

    /* ---- the bridge builds itself when the website is opened: towers rise, the road flies in block by block ----
       A short film of our own scene. Its last picture is the finished bridge, and the live bridge goes on from there. */
    let opening = /^(#home)?$/.test(location.hash) && !calm.matches && !saver && !(performance.getEntriesByType?.('navigation')[0]?.type === 'back_forward') && !document.documentElement.classList.contains('is-travelling');
    let load = null;   // the page may draw itself again while the film is on its way; the film is fetched once
    async function film(view, tall, signal, seen, done) { // done: the film gives way to the live bridge
        const name = 'intro-' + (tall ? 'tall' : 'wide'), video = el('video', 'bridge-intro'); video.muted = video.playsInline = true; video.setAttribute('aria-hidden', 'true'); video.tabIndex = -1; video.poster = artFile(name + '.webp'); view.append(video); let url = '';
        const wait = ms => new Promise(done => setTimeout(done, ms));
        try {
            load ||= fetch(artFile(name + (video.canPlayType('video/mp4; codecs="avc1.640028"') ? '.mp4' : '.webm'))).then(a => a.ok ? a.blob() : null, () => null);
            const data = await Promise.race([load, wait(7000)]); if (!data || signal.aborted) return; url = video.src = URL.createObjectURL(new Blob([data], { type: video.canPlayType('video/mp4; codecs="avc1.640028"') ? 'video/mp4' : 'video/webm' })); await video.play(); let turn = 0; const show = () => { if (!video.isConnected || video.ended || signal.aborted) return; if (turn++ % 4 === 0) seen(video); requestAnimationFrame(show); }; show();
            await new Promise(done => { for (const type of ['ended', 'error', 'pause', 'pointerdown']) video.addEventListener(type, done, { once: true }); signal.addEventListener('abort', done, { once: true }); setTimeout(done, 9000); });
        } catch { /* no film: the bridge is simply there */ } finally {
            if (view.isConnected && !signal.aborted) opening = false; done(); await video.animate([{ opacity: 1 }, { opacity: 0 }], { duration: url ? 700 : 250, fill: 'forwards' }).finished.catch(() => {}); video.remove(); if (url) URL.revokeObjectURL(url);
        }
    }

    function mount(host, title, lead) {
        const life = new AbortController(), on = (node, type, fn, more) => node.addEventListener(type, fn, { signal: life.signal, ...more });
        const box = el('section', 'bridge'), view = el('div', 'bridge-view', box), poster = el('img', 'bridge-poster', view), canvas = el('canvas', 'bridge-canvas', view), words = el('div', 'bridge-words', box);
        poster.alt = ''; poster.fetchPriority = 'high'; canvas.setAttribute('aria-hidden', 'true'); title.before(box); words.append(title, lead);
        const water = el('canvas', 'bridge-water', box); water.setAttribute('aria-hidden', 'true'); const pins = el('div', 'bridge-pins', view), panel = el('div', 'bridge-live', box); box.setAttribute('aria-label', t('Your path', 'আপনার পথ')); pins.setAttribute('aria-hidden', 'true');
        const hint = el('span', 'bridge-hint', pins, t('Slide the light', 'আলোটা সরান')), pin = STOP.map((_, i) => { const b = el('span', 'bridge-pin', pins); el('b', '', b, num(i + 1)); return b; });
        const slider = el('input', 'bridge-slider', view); Object.assign(slider, { type: 'range', min: 0, max: 4, step: 1 }); slider.setAttribute('aria-label', t('Move the light along the bridge', 'সেতুর ওপর আলোটা সরান'));

        const facts = (() => { try { return SkillBridgeGuide.next(SkillBridgeGuide.facts(localStorage)); } catch { return null; } })(), steps = SkillBridgeGuide.steps, mine = Math.max(0, steps.findIndex(s => s[0] === facts?.step));
        let tall = null, index = null, S = null, pics = [], ready = null, s = STOP[0], goal = s, step = -1, raf = 0, last = 0, visible = true, drag = null, loader = null;
        let lit = 0, litGoal = 0, spot = null, look = [0, 0], lookGoal = [0, 0], rings = [], ring = 0, clock = 0, awake = 0, rush = 0, touring = false, jobs = [], tour = 0, left = 0, since = 0, gliding = 0, city = 0; const holds = new Set();
        const cache = new Map(), size = { w: 1, h: 1 };

        /* where a point of the picture is on the page, and back */
        const fit = () => { const r = index ? index.ratio : tall ? .8 : 16 / 9, q = size.w / size.h, w = q > r ? 1 : q / r, h = q > r ? r / q : 1, fx = tall ? .5 : .46, fy = tall ? .55 : .42; return [(1 - w) * fx, (1 - h) * fy, w, h]; };
        const toPage = ([x, y]) => { const f = fit(); return [(x - f[0]) / f[2] * size.w, (1 - (y - f[1]) / f[3]) * size.h]; };
        const toPicture = (x, y) => { const f = fit(); return [f[0] + x / size.w * f[2], f[1] + (1 - y / size.h) * f[3]]; };
        const along = value => { const p = index.path, n = p.length - 1; for (let i = 0; i < n; i++) if (value <= p[i + 1][0]) { const k = clamp((value - p[i][0]) / (p[i + 1][0] - p[i][0])); return [p[i][1] + (p[i + 1][1] - p[i][1]) * k, p[i][2] + (p[i + 1][2] - p[i][2]) * k]; } return [p[n][1], p[n][2]]; };
        let road = null; // how far along the bridge, in metres, the light stands: read back from its place in the picture
        const metres = value => {
            if (road?.of !== index) { const m = index.cam, T = m.turn; road = { of: index, x: [] }; for (let y = -80; y <= 380; y += 4) { const d = [-m.at[0], y - m.at[1], DECK + 6.6 - m.at[2]], c = [0, 3, 6].map(i => T[i] * d[0] + T[i + 1] * d[1] + T[i + 2] * d[2]); road.x.push(c[0] / -c[2] / m.fov[0] + .5); } }
            const x = along(value)[0], i = Math.max(1, road.x.findIndex(v => v >= x)); return -80 + 4 * (i - 1 + clamp((x - road.x[i - 1]) / (road.x[i] - road.x[i - 1])));
        };
        const nearest = (x, y) => { let best = 0, far = 1e9; for (let i = 0; i <= 200; i++) { const [a, b] = toPage(along(i / 200)), d = (a - x) ** 2 + ((b - y) * .35) ** 2; if (d < far) { far = d; best = i / 200; } } return [best, Math.sqrt(far)]; };

        function place() {
            size.w = view.clientWidth || 1; size.h = view.clientHeight || 1; if (step >= 0) { flow(step); const card = panel.firstElementChild; if (card) bendPanel(card); } if (tongue) bendTongue(tongue); if (!index) return;
            index.stops.forEach((q, i) => { const [x, y] = toPage(q); pin[i].style.transform = `translate(${x}px,${y}px)`; });
            const ratio = Math.min(devicePixelRatio || 1, 1.75), scale = Math.min(1, 1700 / (size.w * ratio)); canvas.width = Math.round(size.w * ratio * scale); canvas.height = Math.round(size.h * ratio * scale); wake();
        }
        async function picture(i) { // decoded pictures are few and large, so only the last ones are kept
            const p = pics[i]; if (cache.has(i)) { const x = cache.get(i); cache.delete(i); cache.set(i, x); return x; }
            if (p.busy) return null; p.busy = true;
            try { const image = await createImageBitmap(p.blob, UP); if (!S || !pics.includes(p)) return null; const x = S.tex(image); image.close?.(); cache.set(i, x); while (cache.size > 14) { const [old, gone] = cache.entries().next().value; cache.delete(old); S.gl.deleteTexture(gone); } wake(); return x; } catch { return null; } finally { p.busy = false; }
        }
        let turn = 0; // the reflection follows at a quarter of the frames, and once more when everything rests
        function draw(resting) {
            if (!S || !index) return; const { gl, U, bind } = S, have = pics.map((p, i) => p && p.blob ? [i, p.s] : null).filter(Boolean); if (!have.length) return;
            let a = have[0], b = have.at(-1); for (const h of have) { if (h[1] <= s && h[1] >= a[1]) a = h; if (h[1] >= s && h[1] <= b[1]) b = h; } if (a[1] > s) a = b; if (b[1] < s) b = a;
            for (const [i] of [a, b]) if (!cache.has(i)) picture(i); const ta = cache.get(a[0]) || cache.get(b[0]) || [...cache.values()].at(-1), tb = cache.get(b[0]) || ta; if (!ta) return;
            const k = b[1] > a[1] ? (s - a[1]) / (b[1] - a[1]) : 0; gl.viewport(0, 0, canvas.width, canvas.height); bind(0, ta); bind(1, tb); if (ready) { bind(2, ready.nd); bind(3, ready.al); if (ready.win) { bind(4, ready.win); bind(5, ready.air); } }
            gl.uniform1f(U.k, k); gl.uniform1f(U.time, clock); gl.uniform1f(U.lit, lit); gl.uniform1f(U.ready, ready ? 1 : 0); gl.uniform1f(U.night, ready?.win ? 1 : 0); gl.uniform1f(U.city, city); gl.uniform1f(U.port, tall ? 1 : 0); gl.uniform4fv(U.fit, fit()); gl.uniform2f(U.look, look[0], look[1]);
            if (ready) { const m = index.cam; gl.uniform3fv(U.cam, m.at); gl.uniformMatrix3fv(U.rot, false, m.turn); gl.uniform2fv(U.fov, m.fov); gl.uniform2fv(U.range, m.range); gl.uniform3fv(U.lp, spot || [0, 0, 0]); const r = new Float32Array(20); for (let i = 0; i < 5; i++) r.set(rings[i] ? [rings[i][0], rings[i][1], clock - rings[i][2], rings[i][3]] : [0, 0, -1, 0], i * 4); gl.uniform4fv(U.ring, r); }
            gl.drawArrays(gl.TRIANGLES, 0, 3); const here = metres(s); if (ready) S.ropes(index.cam, { look, fit: fit(), here, rush, beat: calm.matches ? -9999 : -110 + (clock * 95) % (here + 330), cars: calm.matches ? 0 : .8, time: clock, port: tall ? 1 : 0 }); if ((resting || turn++ % 4 === 0) && !box.classList.contains('is-building')) mirror(canvas); if (!canvas.dataset.ready) canvas.dataset.ready = '';
        }
        // The picture goes on below the shore as its own reflection, so the glass has something to bend.
        const pond = water.getContext('2d', { alpha: false });
        function mirror(from) {
            const w = Math.min(560, Math.round(size.w)), h = Math.round(water.clientHeight / size.w * w); if (!h) return; if (water.width !== w || water.height !== h) { water.width = w; water.height = h; }
            const W = from.naturalWidth || from.videoWidth || from.width, H = from.naturalHeight || from.videoHeight || from.height, k = from !== canvas ? Math.max(size.w / W, size.h / H) : size.w / W, sw = size.w / k, sh = Math.min(H, water.clientHeight / k), x = from !== canvas ? (W - sw) * (tall ? .5 : .46) : 0, end = from !== canvas ? (H - size.h / k) * (tall ? .5 : .58) + size.h / k : H;
            pond.setTransform(1, 0, 0, -1, 0, h); pond.drawImage(from, x, Math.max(0, end - sh), sw, Math.min(sh, end), 0, 0, w, h);
        }
        on(poster, 'load', () => { if (!canvas.dataset.ready) mirror(poster); });
        on(document, 'skillbridge:awake', () => wake());
        function wake() { if (!raf && visible && !behind()) { last = performance.now(); raf = requestAnimationFrame(frame); } }
        function frame(now) {
            raf = 0; if (!box.isConnected) return end(); if (behind()) return; const dt = clamp((now - last) / 1000, 0, .05); last = now; clock += dt;
            const ease = r => calm.matches ? 1 : 1 - Math.exp(-dt * r), gap = goal - s, most = drag ? 9 : .34;
            const move = calm.matches ? gap : clamp(gap * ease(drag ? 14 : 3.4), -most * dt, most * dt); s += move;
            const pace = calm.matches || !dt ? 0 : clamp(Math.abs(move) / dt / .16); rush += (pace - rush) * ease(pace > rush ? 9 : 1.5); lit += (litGoal - lit) * ease(7);
            // The city on the other side sleeps until the light stands at the fifth step. Then its windows light up, one after another.
            // They wait until the picture of the lit windows has arrived, and stay on for as long as the light is there.
            const lights = calm.matches || !!ready?.win, awakeCity = s >= STOP[4] - .1 && !box.classList.contains('is-building') ? 1 : 0; if (calm.matches) city = awakeCity; else if (lights) city = clamp(city + (awakeCity ? dt / 2.2 : -dt / .7)); look = look.map((v, i) => v + (lookGoal[i] - v) * ease(4));
            if (index) { const [x, y] = toPage(along(s)); box.style.setProperty('--x', x + 'px'); box.style.setProperty('--y', y + 'px'); box.style.setProperty('--s', clamp((s - STOP[0]) / (STOP[4] - STOP[0]))); pin.forEach((p, i) => { p.classList.toggle('is-lit', s >= STOP[i] - .02); }); }
            const more = !calm.matches && (now < awake || touring) || Math.abs(goal - s) > .0006 || rush > .01 || lights && city !== awakeCity || Math.abs(litGoal - lit) > .01 || Math.hypot(lookGoal[0] - look[0], lookGoal[1] - look[1]) > .0004 || rings.some(r => r && clock - r[2] < 5);
            draw(!more); if (more) raf = requestAnimationFrame(frame);
        }

        /* ---- the step the light stands at ---- */
        const bendPanel = glass(box, { radius: 26, rim: 34, bend: 46, blur: 1.6 }), bendPill = glass(box, { radius: 24, rim: 22, bend: 30, blur: .8 }), bendTongue = glass(box, { radius: 24, rim: 18, bend: 24, blur: .8 }), tongue = document.getElementById('journey-language'); let pill = null, settle = 0;
        // The drop of glass on the step list: its front edge runs ahead and its back edge follows.
        function flow(k) {
            const list = box.querySelector('.next-step-list'), li = list?.children[k]; if (!li) return;
            if (!pill?.isConnected) { pill = el('span', 'glass-drop'); pill.setAttribute('aria-hidden', 'true'); list.before(pill); }
            const from = li.firstElementChild.getBoundingClientRect(), to = li.lastElementChild.getBoundingClientRect(), base = pill.offsetParent.getBoundingClientRect(), left = from.left - base.left - 9, right = base.right - (to.width ? to.right : from.right) - (to.width ? 16 : 9);
            pill.dataset.way = left > (parseFloat(pill.style.left) || 0) ? 'on' : 'back'; pill.style.left = left + 'px'; pill.style.right = right + 'px'; pill.style.top = from.top - base.top + from.height / 2 - 24 + 'px'; clearTimeout(settle); settle = setTimeout(() => { if (pill?.isConnected) bendPill(pill); }, calm.matches ? 0 : 640);
        }
        // Where the drop lands it wobbles like water and a ring runs out.
        function splash(k, was) {
            if (calm.matches || !pill?.animate) return; const list = box.querySelector('.next-step-list'), from = list.children[was]?.firstElementChild.getBoundingClientRect(), to = list.children[k].firstElementChild.getBoundingClientRect(); if (!from || !to.width) return;
            box.querySelector('.glass-splash')?.remove(); const pool = el('span', 'glass-splash'), base = pill.offsetParent.getBoundingClientRect(); pool.setAttribute('aria-hidden', 'true'); list.before(pool);
            const a = [from.left + from.width / 2 - base.left, from.top + from.height / 2 - base.top], b = [to.left + to.width / 2 - base.left, a[1]], wide = Math.max(28, pill.parentNode.clientWidth - (parseFloat(pill.style.left) || 0) - (parseFloat(pill.style.right) || 0)), land = 330;
            const mid = b[0] - 24 + wide / 2;
            for (const wait of [0, 170]) { const n = el('b', '', pool); Object.assign(n.style, { width: wide + 'px', left: mid - wide / 2 + 'px', top: b[1] - 24 + 'px' }); n.animate([{ scale: '.8 .7', opacity: 0 }, { opacity: .9, offset: .15 }, { scale: '1.42 1.75', opacity: 0 }], { delay: land + wait, duration: 900, easing: 'cubic-bezier(.15,.6,.4,1)', fill: 'both' }).finished.then(() => n.remove(), () => {}); }
            pill.animate([{ scale: '1 1' }, { scale: '1.06 .8', offset: .16 }, { scale: '.95 1.17', offset: .36 }, { scale: '1.03 .92', offset: .56 }, { scale: '.988 1.05', offset: .76 }, { scale: '1 1' }], { delay: land - 60, duration: 980, easing: 'ease-in-out' });
            setTimeout(() => { if (ready && box.isConnected) { drop({ p: [0, metres(s), 0], sky: false }, 1.5); awake = performance.now() + 4500; wake(); } }, land + 250);
        }
        const mix = (a, b, k) => a + (b - a) * k;
        const later = (ms, fn) => { if (calm.matches) fn(); else jobs.push(setTimeout(fn, ms)); };
        function open(k, instant) {
            slider.value = k; slider.setAttribute('aria-valuetext', `${num(k + 1)}. ${steps[k][bangla() ? 2 : 1]}`); for (const li of box.querySelectorAll('.next-step-list li')) li.classList.toggle('is-here', [...li.parentNode.children].indexOf(li) === k); pin.forEach((p, i) => p.classList.toggle('is-here', i === k));
            flow(k); if (k === step) return; if (!instant && step >= 0) splash(k, step); step = k; jobs.forEach(clearTimeout); jobs = []; const show = PANELS[k]; panel.replaceChildren(); panel.dataset.step = k; const card = el('div', 'live-card' + (instant ? '' : ' is-new'), panel), head = el('div', 'live-head', card);
            el('span', 'live-dot', head, num(k + 1)); el('h2', '', head, steps[k][bangla() ? 2 : 1]); const area = el('div', 'live-area', card), own = k === mine && facts, more = el('div', 'live-more', card); if (!show.use) area.setAttribute('aria-hidden', 'true');
            try { show.build(area, head, later); } catch { area.remove(); }
            const foot = el('div', 'live-foot', card); if (own) el('p', '', more, facts.text[bangla() ? 1 : 0]); else { const i = el('img', '', more); i.alt = ''; i.src = SkillArt.url(show.art); } const a = el('a', 'button button-primary', foot, (own ? facts.action : show.action)[bangla() ? 1 : 0]); a.href = own ? facts.href : show.href;
            const track = el('span', 'live-time', card); track.style.setProperty('--time', show.time + 'ms'); track.setAttribute('aria-hidden', 'true'); if (touring) card.classList.add('is-touring'); bendPanel(card);
        }
        const go = k => { goal = STOP[k]; open(k); awake = performance.now() + 5000; wake(); if (touring) { left = PANELS[k].time; run(); } };
        /* The steps follow one another without end. They wait only while a mouse, a finger or the keyboard is on the panel, and
           then go on from the same moment. */
        function run() { clearTimeout(tour); if (!touring || holds.size) return; since = performance.now(); tour = setTimeout(() => { if (!visible || document.hidden) { left = 1200; return run(); } go((step + 1) % 5); }, left); glide(); }
        function holdFor(why) { if (!touring || holds.has(why)) return; if (!holds.size) { left = Math.max(900, left - (performance.now() - since)); clearTimeout(tour); } holds.add(why); box.classList.add('is-held'); }
        function free(why) { if (!holds.delete(why) || holds.size) return; box.classList.remove('is-held'); run(); }
        // The career list moves along by itself too, from wherever the learner left it.
        function glide() {
            cancelAnimationFrame(gliding); const list = panel.querySelector('.live-list'); if (!list) return; let at = list.scrollTop, before = performance.now(); const start = before + (at ? 0 : 900);
            const move = now => { if (!list.isConnected || holds.size || !touring) return; const dt = Math.min(.05, (now - before) / 1000); before = now; if (now > start && visible) { at += dt * 46; if (at >= list.scrollHeight - list.clientHeight) at = 0; list.scrollTop = at; } gliding = requestAnimationFrame(move); }; gliding = requestAnimationFrame(move);
        }

        /* ---- touch, mouse and keys ---- */
        const where = e => { const r = view.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
        function ground(x, y) { // the point of the scene under the pointer
            if (!ready) return null; const [u, v] = toPicture(x, y), d = ready.depth, i = Math.round(clamp(u) * (d.w - 1)), j = Math.round(clamp(v) * (d.h - 1)), m = index.cam, far = m.range[0] * Math.pow(m.range[1] / m.range[0], d.data[(j * d.w + i) * 4 + 2] / 255);
            const q = [(u - .5) * m.fov[0], (v - .5) * m.fov[1], -1], T = m.turn, dir = [0, 1, 2].map(r => T[r] * q[0] + T[3 + r] * q[1] + T[6 + r] * q[2]); return { p: m.at.map((c, r) => c + dir[r] * far), dir, far, sky: far > m.range[1] * .9 };
        }
        function shine(x, y) { const g = ground(x, y); if (!g || g.sky) { litGoal = 0; return g; } const back = Math.min(16, g.far * .12); spot = g.p.map((c, i) => c - g.dir[i] * back + (i === 2 ? 4 : 0)); litGoal = 1; return g; }
        function drop(g, power) { if (!g || g.sky || g.p[2] > 1.2 || calm.matches) return; rings[ring++ % 5] = [g.p[0], g.p[1], clock, power]; }
        let lastDrop = [0, 0];
        on(view, 'pointermove', e => {
            const [x, y] = where(e); if (e.pointerType !== 'touch') lookGoal = calm.matches ? [0, 0] : [(x / size.w - .5) * -.012, (y / size.h - .5) * .006];
            if (drag) { const [k] = nearest(x + drag.dx, y + drag.dy); goal = clamp(k); drag.moved = drag.moved || Math.hypot(x - drag.x, y - drag.y) > 5; const n = STOP.reduce((a, q, i) => Math.abs(q - goal) < Math.abs(STOP[a] - goal) ? i : a, 0); open(n); }
            else if (e.pointerType !== 'touch') { const g = shine(x, y); if (Math.hypot(x - lastDrop[0], y - lastDrop[1]) > 70) { lastDrop = [x, y]; drop(g, .35); } }
            awake = performance.now() + 4000; wake();
        });
        on(view, 'pointerleave', () => { litGoal = 0; lookGoal = [0, 0]; wake(); });
        on(view, 'pointerdown', e => {
            if (e.button || !index) return; const [x, y] = where(e), [k, far] = nearest(x, y), light = toPage(along(s)), hold = Math.hypot(light[0] - x, light[1] - y) < 64; drop(shine(x, y), 1); awake = performance.now() + 5000;
            if (hold || far < 90) { drag = { x, y, dx: hold ? light[0] - x : 0, dy: hold ? light[1] - y : 0 }; if (!hold) goal = k; holdFor('drag'); try { view.setPointerCapture(e.pointerId); } catch { /* pointer already gone */ } box.classList.add('is-dragging', 'is-used'); } wake();
        });
        const release = e => { if (e.pointerType === 'touch') litGoal = 0; if (!drag) return wake(); drag = null; box.classList.remove('is-dragging'); go(STOP.reduce((a, q, i) => Math.abs(q - goal) < Math.abs(STOP[a] - goal) ? i : a, 0)); free('drag'); };
        on(view, 'pointerup', release); on(view, 'pointercancel', release);
        on(slider, 'input', () => { box.classList.add('is-used'); go(+slider.value); });
        on(box, 'click', e => { const li = e.target.closest('.next-step-list li'); if (!li) return; go([...li.parentNode.children].indexOf(li)); });
        // Reading or using the panel holds the steps.
        let lifted = 0; on(panel, 'pointerenter', e => { if (e.pointerType === 'mouse') holdFor('mouse'); }); on(panel, 'pointerleave', e => { if (e.pointerType === 'mouse') free('mouse'); });
        on(panel, 'touchstart', () => { clearTimeout(lifted); holdFor('touch'); }, { passive: true }); for (const type of ['touchend', 'touchcancel']) on(panel, type, () => { clearTimeout(lifted); lifted = setTimeout(() => free('touch'), 2500); }, { passive: true });
        on(box, 'focusin', e => { if (e.target.matches(':focus-visible')) holdFor('keys'); }); on(box, 'focusout', () => free('keys'));

        /* ---- pictures for this width ---- */
        let programs = null, prepared = false;
        function load() {
            if (!prepared) { const name = 'bridge-' + (view.clientWidth < view.clientHeight * 1.15 ? 'tall' : 'wide'); if (!poster.src) poster.src = artFile(name + '.webp'); programs ||= prepare(canvas).catch(() => {}).then(() => { prepared = true; if (!life.signal.aborted) load(); }); return; }
            const want = view.clientWidth < view.clientHeight * 1.15; if (tall === want) return place(); tall = want; loader?.abort(); loader = new AbortController(); index = null; ready = null; pics = []; cache.clear(); delete canvas.dataset.ready; box.classList.toggle('is-tall', tall);
            const name = 'bridge-' + (tall ? 'tall' : 'wide'); if (!poster.src.endsWith(artFile(name + '.webp'))) poster.src = artFile(name + '.webp'); if (!S) S = stage(canvas); if (!S) { box.classList.add('is-still'); }
            const mark = loader.signal, extra = {};
            poster.decode().catch(() => {}).then(() => readPack(artFile(name + '.bin'), (i, f, blob) => {
                if (mark.aborted) return; if (!index) { index = i; box.classList.add('has-path'); place(); start(); } if (!f || !S) { if (f && !S) loader.abort(); return; }
                if (f.kind) { extra[f.kind] = createImageBitmap(blob, UP); if (['nd', 'al', 'win', 'air'].every(kind => extra[kind] || !index.files.some(x => x.kind === kind))) Promise.all([extra.nd, extra.al, extra.win, extra.air]).then(([nd, al, win, air]) => { if (mark.aborted) return; const c = el('canvas'); c.width = nd.width; c.height = nd.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(nd, 0, 0); ready = { nd: S.tex(nd), al: S.tex(al), win: win && S.tex(win), air: air && S.tex(air), depth: { w: c.width, h: c.height, data: g.getImageData(0, 0, c.width, c.height).data } }; wake(); }, () => {}); return; }
                pics[f.frame] = { s: f.s, blob }; if (saver && pics.filter(Boolean).length > 9) loader.abort(); wake();
            }, mark)).catch(() => {});
        }
        let started = false, built = null; if (opening) { box.classList.add('is-building'); s = goal = 1; built = film(view, view.clientWidth < view.clientHeight * 1.15, life.signal, mirror, () => { box.classList.remove('is-building'); clock = city = 0; wake(); }); }
        async function start() {
            if (started) return; started = true; if (built) { await built; if (life.signal.aborted) return; } if (calm.matches) { goal = s = STOP[mine]; open(mine, true); wake(); return; }
            const tourNow = () => { touring = true; panel.querySelector('.live-card')?.classList.add('is-touring'); go(mine); }, latest = performance.now() + 7000;
            // After the film the light rests at the fifth step until every window of the city is lit, and a moment longer.
            const rest = () => { if (city < 1 && performance.now() < latest) later(150, rest); else later(1400, tourNow); }; if (built) rest(); else later(500, tourNow);
        }
        const sized = new ResizeObserver(load), seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); });
        function end() { life.abort(); tongue?.classList.remove('is-bent'); clearTimeout(settle); pill?.remove(); loader?.abort(); sized.disconnect(); seen.disconnect(); clearTimeout(tour); cancelAnimationFrame(gliding); jobs.forEach(clearTimeout); S?.gl.getExtension('WEBGL_lose_context')?.loseContext(); }
        on(canvas, 'webglcontextlost', () => { delete canvas.dataset.ready; });
        open(mine, true); sized.observe(view); seen.observe(box); return { box, end, open: () => open(step) };
    }

    /* ---- the small bridge of the sign in window (account.js) ----
       The same 3D scene and light. Every part of the form that is ready moves the light one step on and joins the road in front of it;
       after the sign in it reaches the other side, and the city wakes up. */
    async function small(view, { fx = .2, fy = .5 } = {}) {
        if (calm.matches || saver) return null; const canvas = el('canvas'); canvas.setAttribute('aria-hidden', 'true'); view.append(canvas); await prepare(canvas); const S = canvas.isConnected && stage(canvas); if (!S) { canvas.remove(); return null; }
        const life = new AbortController(), pics = [], extra = {};
        let index = null, ready = null, s = STOP[0], goal = s, pace = .34, look = [0, 0], want = [0, 0], spot = null, lit = 0, litGoal = 0, rush = 0, city = 0, clock = 0, last = 0, raf = 0, held = false, rings = [], w = 1, h = 1, r = 1, resized = true; const uploads = [], wide = view.parentNode;
        // The picture follows the mouse in one piece. Moved by depth, the ropes near the camera would tear at their edges.
        const fit = () => { const q = w / h, r = index.ratio, a = .95 * (q > r ? 1 : q / r), b = .95 * (q > r ? r / q : 1); return [clamp((1 - a) * fx + look[0], 0, 1 - a), clamp((1 - b) * fy + look[1], 0, 1 - b), a, b]; };
        const metres = () => { const p = index.path, m = index.cam, T = m.turn, i = Math.min(p.length - 2, Math.max(0, p.findIndex(q => q[0] >= s) - 1)), k = clamp((s - p[i][0]) / (p[i + 1][0] - p[i][0])), x = p[i][1] + (p[i + 1][1] - p[i][1]) * k; let y = -80; for (; y < 380; y += 3) { const d = [-m.at[0], y - m.at[1], DECK + 6.6 - m.at[2]], c = [0, 3, 6].map(j => T[j] * d[0] + T[j + 1] * d[1] + T[j + 2] * d[2]); if (c[0] / -c[2] / m.fov[0] + .5 >= x) break; } return y; };
        // The canvas has its largest size from the start and only the visible corner is drawn, so the window can grow without a single empty frame.
        const size = () => { resized = false; const W = wide.clientWidth || 1, H = Math.max(view.clientHeight || 1, view.clientWidth >= W - 2 ? Math.min(420, innerHeight * .56) : 0); r = Math.min(devicePixelRatio || 1, 1.75, 1700 / W); canvas.style.width = W + 'px'; canvas.style.height = H + 'px'; canvas.width = Math.round(W * r); canvas.height = Math.round(H * r); };
        function frame(now) {
            raf = 0; if (!canvas.isConnected || held) return; raf = requestAnimationFrame(frame); const dt = clamp((now - last) / 1000, 0, .05); last = now; clock += dt; uploads.shift()?.(); if (!index) return;   // one picture a frame goes to the graphics card
            const ease = k => 1 - Math.exp(-dt * k), move = clamp((goal - s) * ease(3.2), -dt * pace, dt * pace), fast = dt ? clamp(Math.abs(move) / dt / .16) : 0; s += move; rush += (fast - rush) * ease(fast > rush ? 9 : 1.5); lit += (litGoal - lit) * ease(6); look = look.map((v, i) => v + (want[i] - v) * ease(3.5));
            if (ready) city = clamp(city + (s >= STOP[4] - .1 ? dt / 1.5 : -dt / .7));
            const have = pics.filter(p => p?.x); if (!have.length) return; let a = have[0], b = have.at(-1); for (const p of have) { if (p.s <= s && p.s >= a.s) a = p; if (p.s >= s && p.s <= b.s) b = p; } if (a.s > s) a = b; if (b.s < s) b = a;
            if (resized) size(); w = view.clientWidth || 1; h = view.clientHeight || 1; const page = [Math.round(w * r), Math.round(h * r)];
            const { gl, U, bind } = S, m = index.cam, here = metres(); gl.viewport(0, canvas.height - page[1], ...page); bind(0, a.x); bind(1, b.x); if (ready) ['nd', 'al', 'win', 'air'].forEach((kind, i) => bind(i + 2, ready[kind]));
            gl.uniform1f(U.k, b.s > a.s ? (s - a.s) / (b.s - a.s) : 0); gl.uniform1f(U.time, clock); gl.uniform1f(U.lit, lit); gl.uniform1f(U.ready, ready ? 1 : 0); gl.uniform1f(U.night, ready ? 1 : 0); gl.uniform1f(U.city, city); gl.uniform1f(U.port, 1); gl.uniform4fv(U.fit, fit()); gl.uniform2f(U.look, 0, 0);
            gl.uniform3fv(U.cam, m.at); gl.uniformMatrix3fv(U.rot, false, m.turn); gl.uniform2fv(U.fov, m.fov); gl.uniform2fv(U.range, m.range); gl.uniform3fv(U.lp, spot || [0, 0, 0]); const run = new Float32Array(20); for (let i = 0; i < 5; i++) run.set(rings[i] ? [rings[i][0], rings[i][1], clock - rings[i][2], rings[i][3]] : [0, 0, -1, 0], i * 4); gl.uniform4fv(U.ring, run);
            gl.drawArrays(gl.TRIANGLES, 0, 3); if (ready) S.ropes(m, { look: [0, 0], fit: fit(), here, rush, beat: -110 + (clock * 95) % (here + 330), cars: .8, time: clock, port: 1, page }); canvas.dataset.ready = '';
        }
        const sized = new ResizeObserver(() => { resized = true; }); sized.observe(wide);
        readPack(artFile('bridge-tall.bin'), async (i, f, blob) => {
            index = i; if (!f) return; const image = await createImageBitmap(blob, UP).catch(() => null); if (!image || life.signal.aborted) return;
            uploads.push(() => { const x = S.tex(image); image.close(); if (!f.kind) { pics[f.frame] = { s: f.s, x }; return; } extra[f.kind] = x; if (extra.nd && extra.al && extra.win && extra.air) ready = extra; });
        }, life.signal).catch(() => {});
        function end() { life.abort(); sized.disconnect(); cancelAnimationFrame(raf); S.gl.getExtension('WEBGL_lose_context')?.loseContext(); }
        last = performance.now(); raf = requestAnimationFrame(frame);
        return { end, hold: () => { held = true; }, to: (n, all) => { const before = goal; goal = all ? 1 : STOP[clamp(n, 0, 4)]; pace = all ? .62 : .34; if (goal > before && index) { rings.unshift([0, metres(), clock, 1]); rings.length = Math.min(5, rings.length); } },
            see: (x, y) => { want = [(x - .5) * -.05, (y - .5) * .03]; }, rest: () => { want = [0, 0]; } };
    }
    return { mount, small };
})();
