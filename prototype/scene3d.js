/* Small 3D engine for the SkillBridge pictures. Plain WebGL, no library, nothing downloaded.
   One hidden WebGL canvas draws every picture; each visible picture is an ordinary <canvas data-scene="name">.
   Pictures are decoration only (aria-hidden). They move when the pointer is near and then come to rest, so an idle page
   uses no power. With "reduce motion", or without WebGL, pages stay complete: still pictures or none. */
const Scene3D = (() => {
    if (typeof document === 'undefined') return null;
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    /* ---- small maths ---- */
    const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; };
    const move = (x, y, z) => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]);
    const size = (x, y = x, z = x) => new Float32Array([x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1]);
    const rx = a => { const s = Math.sin(a), c = Math.cos(a); return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); };
    const ry = a => { const s = Math.sin(a), c = Math.cos(a); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); };
    const rz = a => { const s = Math.sin(a), c = Math.cos(a); return new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); };
    const ID = size(1), PI = Math.PI;

    /* ---- shapes: arrays of [position, normal] triangles ---- */
    const keep = new Map(), cached = (key, make) => { if (!keep.has(key)) keep.set(key, make()); return keep.get(key); };
    function grid(nu, nv, at) { // at(u,v) -> [px,py,pz,nx,ny,nz]
        const out = [];
        for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = at(i / nu, j / nv), b = at((i + 1) / nu, j / nv), c = at((i + 1) / nu, (j + 1) / nv), d = at(i / nu, (j + 1) / nv); out.push(a, b, c, a, c, d); }
        return out;
    }
    const box = (w, h, d, r) => cached(['b', w, h, d, r].join(), () => {
        r = Math.min(r, w / 2, h / 2, d / 2); const half = [w / 2, h / 2, d / 2], out = [], n = 4;
        const steps = s => { const list = []; for (let i = 0; i <= n; i++) list.push([-1, i / n]); for (let i = 0; i <= n; i++) list.push([1, i / n]); return list.map(([side, k]) => side < 0 ? -s + r - r * Math.tan((1 - k) * PI / 4) : s - r + r * Math.tan(k * PI / 4)); };
        for (const [a, b, c] of [[0, 1, 2], [1, 2, 0], [2, 0, 1]]) for (const side of [1, -1]) {
            const U = steps(half[a]), V = steps(half[b]);
            const at = (i, j) => { const p = [0, 0, 0]; p[a] = U[i]; p[b] = V[j]; p[c] = side * half[c]; const q = p.map((v, k) => Math.max(-half[k] + r, Math.min(half[k] - r, v))); let m = p.map((v, k) => v - q[k]); const l = Math.hypot(...m) || 1; m = m.map(v => v / l); return [...q.map((v, k) => v + m[k] * r), ...m]; };
            for (let i = 0; i < U.length - 1; i++) for (let j = 0; j < V.length - 1; j++) { const A = at(i, j), B = at(i + 1, j), C = at(i + 1, j + 1), D = at(i, j + 1); side > 0 ? out.push(A, B, C, A, C, D) : out.push(A, C, B, A, D, C); }
        }
        return out;
    });
    // Turned shape: profile is a list of [radius, y]; soft edges come from the rounded profile itself.
    const lathe = (profile, seg = 28) => cached('l' + profile.join('|') + seg, () => {
        const out = [];
        for (let k = 0; k < profile.length - 1; k++) {
            const [r0, y0] = profile[k], [r1, y1] = profile[k + 1], l = Math.hypot(r1 - r0, y1 - y0) || 1, nr = (y1 - y0) / l, ny = -(r1 - r0) / l;
            for (let i = 0; i < seg; i++) { const v = (a, r, y) => [r * Math.cos(a), y, r * Math.sin(a), nr * Math.cos(a), ny, nr * Math.sin(a)], a = i / seg * 2 * PI, b = (i + 1) / seg * 2 * PI; out.push(v(a, r0, y0), v(b, r1, y1), v(b, r0, y0), v(a, r0, y0), v(a, r1, y1), v(b, r1, y1)); }
        }
        return out;
    });
    const rod = (r, h, e = Math.min(.06, r * .35, h * .3), seg = r < .05 ? 7 : 28) => lathe([[0, -h / 2], [r - e, -h / 2], [r - e * .3, -h / 2 + e * .3], [r, -h / 2 + e], [r, h / 2 - e], [r - e * .3, h / 2 - e * .3], [r - e, h / 2], [0, h / 2]], seg);
    const ball = (r, n = r < .12 ? 10 : 24) => cached('s' + r + ',' + n, () => grid(n, n / 2, (u, v) => { const a = -u * 2 * PI, b = v * PI, x = Math.sin(b) * Math.cos(a), y = Math.cos(b), z = Math.sin(b) * Math.sin(a); return [x * r, y * r, z * r, x, y, z]; }).map((v, i, all) => all[i - i % 3 + [0, 2, 1][i % 3]]));
    const ring = (R, r, part = 1) => cached('t' + [R, r, part], () => grid(Math.ceil(36 * part), 12, (u, v) => { const a = u * 2 * PI * part, b = v * 2 * PI, x = Math.cos(a), y = Math.sin(a), c = Math.cos(b), s = Math.sin(b); return [(R + r * c) * x, (R + r * c) * y, r * s, c * x, c * y, s]; }));
    const area = p => p.reduce((s, [x, y], i) => { const [a, b] = p[(i + 1) % p.length]; return s + x * b - a * y; }, 0);
    const slab = (points, d) => cached('p' + points.join('|') + d, () => { // flat outline pushed out in z
        const p = area(points) < 0 ? [...points].reverse() : points, out = [], left = p.map((_, i) => i), z = d / 2;
        const cross = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
        for (let guard = 0; left.length > 2 && guard < 500; guard++) for (let i = 0; i < left.length; i++) {
            const [a, b, c] = [left[(i + left.length - 1) % left.length], left[i], left[(i + 1) % left.length]].map(k => p[k]);
            if (cross(a, b, c) <= 0 || left.some(k => p[k] !== a && p[k] !== b && p[k] !== c && cross(a, b, p[k]) >= 0 && cross(b, c, p[k]) >= 0 && cross(c, a, p[k]) >= 0)) continue;
            out.push([...a, z, 0, 0, 1], [...b, z, 0, 0, 1], [...c, z, 0, 0, 1], [...a, -z, 0, 0, -1], [...c, -z, 0, 0, -1], [...b, -z, 0, 0, -1]); left.splice(i, 1); break;
        }
        p.forEach((a, i) => { const b = p[(i + 1) % p.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l, 0], A = [...a, z, ...n], B = [...b, z, ...n], C = [...b, -z, ...n], D = [...a, -z, ...n]; out.push(A, C, B, A, D, C); });
        return out;
    });

    /* ---- colours: one set, tinted per group of careers ---- */
    const HUES = { software: ['#ff5a1f', '#c93a08', '#ffb394'], data: ['#2f6bff', '#1c47bd', '#a9c3ff'], security: ['#12a873', '#0a7350', '#97e2c6'], systems: ['#7a5cff', '#5236cf', '#c9bdff'], creative: ['#f2468f', '#ba2262', '#ffb5d3'], business: ['#f5a800', '#b97700', '#ffdc8a'] };
    const GROUP = { data: 'data-science data-engineering ai-ml llm-engineering ai-automation', security: 'web-pentesting cybersecurity soc-forensics', systems: 'cloud networking database embedded', creative: 'ui-ux graphic-design video-editing', business: 'digital-marketing product' };
    const groupOf = id => Object.keys(GROUP).find(g => GROUP[g].split(' ').includes(id)) || 'software';
    const dark = () => document.documentElement.dataset.cppTheme === 'dark';
    const rgb = hex => [1, 3, 5].map(i => Math.pow(parseInt(hex.slice(i, i + 2), 16) / 255, 2.2));
    const palette = group => { const [a, b, c] = HUES[group]; return { a, b, c, w: dark() ? '#d9d8d6' : '#f7f5f2', k: dark() ? '#4a4c57' : '#24252c', g: dark() ? '#7d7f8a' : '#c9c7c3', o: '#ff5a1f', u: '#2f6bff', e: '#12a873', v: '#7a5cff', p: '#f2468f', y: '#f5b100' }; };

    /* ---- pictures. P(shape, colour, x, y, z, turn?, live?) ---- */
    const P = (shape, c, x = 0, y = 0, z = 0, turn = ID, live = null) => ({ shape, c, at: mul(move(x, y, z), turn), live });
    const bob = (n, s = .08) => (t, h) => move(0, Math.sin(t * 1.7 + n) * s * (.35 + h), 0);
    const pop = (n, d = .16) => (t, h) => move(0, 0, h * d * (1 + .35 * Math.sin(t * 3 + n)));
    const spin = (v = .7) => (t, h) => ry(t * v);
    const between = (a, b, r, c) => { const d = b.map((v, i) => v - a[i]), l = Math.hypot(...d), yaw = Math.atan2(d[0], d[2]), tip = Math.acos(d[1] / l); return P(rod(r, l), c, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, mul(ry(yaw), rx(tip))); };
    const CURSOR = [[0, 0], [0, -1], [.24, -.78], [.4, -1.12], [.56, -1.04], [.41, -.71], [.72, -.7]], CHECK = [[-.5, .02], [-.32, .2], [-.1, -.03], [.38, .5], [.56, .32], [-.1, -.4]];
    const SHIELD = (() => { const s = [[0, 1.05]]; for (const [x, y] of [[.42, .88], [.9, .78], [.92, .2], [.8, -.25], [.5, -.72], [0, -1.08]]) s.push([x, y]); for (const [x, y] of [[-.5, -.72], [-.8, -.25], [-.92, .2], [-.9, .78], [-.42, .88]]) s.push([x, y]); return s; })();
    const page = (rows = []) => [P(box(2.4, 1.8, .2, .1), 'w'), P(box(2.4, .36, .26, .1), 'a', 0, .74, .02), ...[-1, -.82, -.64].map((x, i) => P(ball(.055), i ? 'c' : 'w', x, .75, .16)), ...rows];
    const line = (x, y, w, c, n) => P(box(w, .15, .14, .07), c, x + w / 2, y, .16, ID, pop(n));
    const MODELS = {
        'software-engineer': () => page([line(-1, .36, .7, 'k', 0), line(-.18, .36, .5, 'a', 1), line(-.75, .08, 1, 'c', 2), line(.36, .08, .4, 'b', 3), line(-.75, -.2, .6, 'k', 4), line(-1, -.48, .9, 'a', 5), P(box(.62, .62, .62, .12), 'b', 1.15, -.75, .65, ry(.5), bob(1)), P(slab(CHECK, .16), 'w', 1.02, -.74, 1.02, mul(ry(.02), size(.4)), bob(1))]),
        frontend: () => page([P(box(.62, 1.05, .16, .08), 'c', -.75, -.12, .16, ID, pop(0)), P(box(1.25, .5, .16, .08), 'k', .37, .16, .16, ID, pop(1)), P(box(.56, .42, .16, .08), 'a', .03, -.44, .16, ID, pop(2)), P(box(.56, .42, .16, .08), 'b', .72, -.44, .16, ID, pop(3)), P(slab(CURSOR, .2), 'k', .75, -.05, .75, mul(rz(.12), size(.95)), bob(2, .12))]),
        backend: () => [0, 1, 2].flatMap(i => [P(box(2.1, .52, 1.5, .12), i === 1 ? 'a' : i ? 'w' : 'k', 0, .66 - i * .66, 0, ID, bob(i * .8, .05)), P(ball(.075), 'e', -.8, .66 - i * .66, .77, ID, bob(i * .8, .05)), P(ball(.075), 'y', -.58, .66 - i * .66, .77, ID, bob(i * .8, .05)), P(box(.75, .1, .06, .03), i === 2 ? 'g' : 'c', .5, .66 - i * .66, .75, ID, bob(i * .8, .05))]),
        fullstack: () => [P(box(2.2, .16, 1.5, .08), 'w', 0, .85, 0, ID, bob(0, .1)), P(box(1.9, .1, .32, .05), 'a', 0, .96, -.48, ID, bob(0, .1)), P(box(.8, .1, .6, .05), 'c', -.5, .96, .22, ID, bob(0, .1)), P(box(.8, .1, .6, .05), 'k', .52, .96, .22, ID, bob(0, .1)), P(box(2, .42, 1.4, .12), 'a', 0, .1, 0, ID, bob(1, .07)), P(ball(.08), 'w', -.75, .1, .72, ID, bob(1, .07)), P(ball(.08), 'y', -.5, .1, .72, ID, bob(1, .07)), P(rod(.85, .3), 'k', 0, -.5), P(rod(.85, .3), 'b', 0, -.86)],
        mobile: () => [P(box(1.25, 2.3, .24, .12), 'k'), P(box(1.08, 2.06, .08, .04), 'w', 0, 0, .12), ...[0, 1, 2, 3, 4, 5].map(i => P(box(.38, .38, .18, .09), 'acbygk'[i], -.25 + (i % 2) * .5, .62 - Math.floor(i / 2) * .5, .22, ID, pop(i, .25))), P(box(.8, .16, .1, .05), 'g', 0, -.82, .18)],
        game: () => [P(box(1.9, .95, .5, .24), 'a'), P(box(.72, 1.15, .48, .24), 'a', -.92, -.3, 0, rz(-.32)), P(box(.72, 1.15, .48, .24), 'a', .92, -.3, 0, rz(.32)), P(box(.5, .16, .16, .05), 'k', -.62, .1, .3, ID, pop(0, .06)), P(box(.16, .5, .16, .05), 'k', -.62, .1, .3, ID, pop(0, .06)), ...[[.62, .3, 'y'], [.82, .1, 'e'], [.42, .1, 'u'], [.62, -.1, 'w']].map(([x, y, c], i) => P(rod(.1, .16), c, x, y, .28, rx(PI / 2), pop(i, .1))), P(rod(.17, .22), 'b', -.25, -.25, .28, rx(PI / 2)), P(rod(.17, .22), 'b', .25, -.25, .28, rx(PI / 2))],
        qa: () => [...[-.7, 0, .7].flatMap((x, i) => [0, 1].map(j => P(box(.58, .58, .3, .09), i === 1 && !j ? 'p' : j ? 'w' : 'c', x, .35 - j * .7, -.1, ID, bob(i + j, .05)))), P(ring(.62, .1), 'k', .1, .32, .55, ID, bob(2, .1)), P(rod(.11, .95), 'a', .72, -.45, .55, rz(.72), bob(2, .1))],
        blockchain: () => [-1, 0, 1].flatMap(i => [P(box(.74, .74, .74, .1), i ? (i > 0 ? 'w' : 'k') : 'a', i * 1.15, i * .28, 0, mul(ry(.4), rx(.1)), bob(i + 1, .07)), ...(i < 1 ? [P(ring(.2, .06), 'b', i * 1.15 + .575, i * .28 + .14, 0, mul(rz(.25), rx(PI / 2.6)))] : [])]),
        'data-science': () => [P(box(2.6, .14, 1.1, .06), 'w', 0, -.95), ...[.6, 1, .8, 1.5].map((h, i) => P(box(.42, h, .5, .08), 'cgab'[i], -.93 + i * .62, -.88 + h / 2, .1, ID, (t, k) => mul(move(0, -.88 * 0, 0), size(1, 1 + .06 * k * Math.sin(t * 3 + i), 1)))), ...[[-.93, .1], [-.31, .55], [.31, .4], [.93, 1.05]].flatMap(([x, y], i, all) => [P(ball(.13), 'k', x, y, .1), ...(i ? [between([all[i - 1][0], all[i - 1][1], .1], [x, y, .1], .04, 'k')] : [])])],
        'data-engineering': () => [P(box(.7, .7, .7, .12), 'k', -1.1, .55), P(box(.7, .7, .7, .12), 'c', -1.1, -.55), P(rod(.62, .95), 'a', .95, 0), P(rod(.63, .1), 'w', .95, .16), P(rod(.63, .1), 'w', .95, -.16), between([-.8, .55, 0], [-.1, .55, 0], .1, 'g'), between([-.8, -.55, 0], [-.1, -.55, 0], .1, 'g'), between([-.1, .55, 0], [-.1, -.55, 0], .1, 'g'), between([-.1, 0, 0], [.4, 0, 0], .1, 'g'), P(ball(.17), 'b', -.1, .55), P(ball(.17), 'b', -.1, -.55), P(ball(.17), 'b', -.1, 0), P(ball(.16), 'y', 0, 0, 0, ID, (t, h) => { const k = (t * .45) % 1; return move(k < .6 ? -.75 + k * 1.1 : -.1 + (k - .6) * 1.2, k < .6 ? .55 : .55 - Math.min(1, (k - .6) * 5) * .55, .12); })],
        'ai-ml': () => { const L = [[-1.1, [-.7, 0, .7]], [0, [-1, -.34, .34, 1]], [1.1, [-.4, .4]]], out = []; L.forEach(([x, ys], i) => ys.forEach((y, j) => { out.push(P(ball(i === 1 ? .22 : .25), 'kac'[i], x, y, 0, ID, (t, h) => size(1 + .16 * h * Math.max(0, Math.sin(t * 4 - i * 1.4 + j))))); if (L[i + 1]) L[i + 1][1].forEach(y2 => out.push(between([x, y, 0], [L[i + 1][0], y2, 0], .025, 'g'))); })); return out; },
        'llm-engineering': () => [P(box(2.3, 1.4, .5, .25), 'a', 0, .2), P(slab([[-.75, 0], [-.2, 0], [-.75, -.6]], .4), 'a', 0, -.42), ...[0, 1, 2].map(i => P(ball(.17), 'w', -.55 + i * .55, .2, .3, ID, (t, h) => move(0, Math.max(0, Math.sin(t * 4 - i * .9)) * (.06 + .16 * h), 0))), P(box(1.15, .72, .36, .18), 'k', .85, -.75, .55, ID, bob(1, .09)), P(box(.6, .1, .08, .04), 'c', .75, -.66, .75, ID, bob(1, .09)), P(box(.4, .1, .08, .04), 'w', .65, -.86, .75, ID, bob(1, .09))],
        'ai-automation': () => [P(box(1.7, 1.25, 1.1, .28), 'w', 0, .1), P(box(1.35, .72, .2, .1), 'k', 0, .12, .52), ...[-.33, .33].map((x, i) => P(ball(.14), 'a', x, .14, .62, ID, (t, h) => size(1, Math.sin(t * 2.1) > .97 ? .15 : 1, 1))), P(rod(.05, .4), 'g', 0, .9), P(ball(.15), 'a', 0, 1.15, 0, ID, bob(0, .05)), P(rod(.2, .24), 'a', -.95, .1, 0, rz(PI / 2)), P(rod(.2, .24), 'a', .95, .1, 0, rz(PI / 2)), P(box(1.2, .36, .8, .16), 'b', 0, -.82)],
        'web-pentesting': () => page([P(box(1.5, .14, .1, .05), 'g', -.1, .3, .14), P(ring(.52, .07), 'k', .3, -.25, .5, ID, bob(1, .08)), P(ring(.26, .06), 'a', .3, -.25, .5, ID, bob(1, .08)), ...[0, 1, 2, 3].map(i => P(box(.3, .07, .07, .03), 'k', .3 + Math.cos(i * PI / 2) * .6, -.25 + Math.sin(i * PI / 2) * .6, .5, rz(i * PI / 2), bob(1, .08))), P(ball(.1), 'b', .3, -.25, .5, ID, bob(1, .08))]),
        cybersecurity: () => [P(slab(SHIELD, .34), 'b', 0, 0, -.1, size(1.22)), P(slab(SHIELD, .34), 'a', 0, 0, .06, size(1.02)), P(slab(CHECK, .24), 'w', 0, 0, .36, size(1.05), pop(0, .14)), P(ball(.12), 'c', 1.35, .7, .2, ID, bob(0, .14)), P(ball(.09), 'k', -1.35, -.4, .3, ID, bob(2, .14))],
        'soc-forensics': () => { const flat = rx(PI / 2); return [P(rod(1.35, .18), 'k', 0, -.2), ...[1.05, .68, .3].map(r => P(ring(r, .03), 'a', 0, -.09, 0, flat)), P(box(1.1, .05, .1, .02), 'c', .55, -.06, 0, ID, spin(1.1)), P(rod(.1, .2), 'w', 0, -.05), ...[[.5, .55, 'a'], [-.7, .3, 'y'], [.2, -.8, 'p'], [-.35, -.45, 'c']].map(([x, z, c], i) => P(ball(.12), c, x, .16, z, ID, bob(i, .12)))]; },
        cloud: () => [...[[0, .5, .62], [-.72, .28, .46], [.72, .3, .48], [.3, .72, .42]].map(([x, y, r], i) => P(ball(r), 'w', x, y, 0, ID, bob(0, .08))), P(box(1.9, .5, .7, .25), 'w', 0, .1, 0, ID, bob(0, .08)), ...[-.62, 0, .62].flatMap((x, i) => [P(rod(.035, .5), 'g', x, -.4), P(box(.46, .42, .46, .1), 'bac'[i], x, -.85, 0, ID, bob(i + 1, .04))])],
        networking: () => [P(ball(.72), 'a'), P(ring(.74, .025), 'c', 0, 0, 0, rx(PI / 2)), P(ring(.74, .025), 'c'), P(ring(.74, .025), 'c', 0, 0, 0, ry(PI / 2)), P(ring(1.25, .03), 'g', 0, 0, 0, rx(1.25)), ...[0, 1, 2].map(i => P(ball([.17, .13, .2][i]), 'kyb'[i], 0, 0, 0, rx(1.25), (t, h) => { const a = t * .5 * (1 + h) + i * 2.1, x = Math.cos(a) * 1.25, y = Math.sin(a) * 1.25; return move(x, y * Math.cos(1.25), y * Math.sin(1.25)); }))],
        database: () => [0, 1, 2].flatMap(i => [P(rod(.98, .5), 'wab'[i], 0, .66 - i * .62, 0, ID, bob(i * .9, .06)), P(ball(.07), i ? 'w' : 'a', .3, .66 - i * .62, .92, ID, bob(i * .9, .06)), P(ball(.07), i ? 'c' : 'k', .52, .66 - i * .62, .82, ID, bob(i * .9, .06))]),
        embedded: () => [P(box(2.3, .16, 2.3, .08), 'b', 0, -.3), P(box(1.2, .34, 1.2, .1), 'k', 0, -.04, 0, ID, bob(0, .05)), P(box(.7, .08, .7, .04), 'a', 0, .16, 0, ID, bob(0, .05)), ...[...Array(16)].map((_, i) => { const s = i % 4, k = -.42 + Math.floor(i / 4) * .28, x = s < 2 ? (s ? .74 : -.74) : k, z = s < 2 ? k : (s === 2 ? .74 : -.74); return P(box(s < 2 ? .34 : .11, .09, s < 2 ? .11 : .34, .03), 'w', x, -.16, z); }), P(rod(.16, .4), 'c', -.88, 0, .88), P(box(.3, .24, .22, .05), 'y', .86, -.1, -.86), P(ball(.09), 'e', .9, -.12, .9)],
        'ui-ux': () => [P(box(1.9, .1, 1.4, .05), 'k', 0, -.75), P(box(1.9, .1, 1.4, .05), 'c', 0, -.2, 0, ID, bob(0, .07)), P(box(1.9, .1, 1.4, .05), 'w', 0, .35, 0, ID, bob(.8, .1)), P(box(.7, .1, .9, .05), 'a', -.45, .45, 0, ID, bob(.8, .1)), P(box(.7, .1, .38, .05), 'b', .45, .45, -.26, ID, bob(.8, .1)), P(rod(.17, .12), 'y', .3, .46, .32, ID, bob(.8, .1)), P(slab(CURSOR, .16), 'k', .7, 1.35, .3, mul(rz(.1), size(.75)), bob(2, .14))],
        'graphic-design': () => [P(box(.85, .85, .85, .1), 'a', -.65, -.5, 0, ry(.5), bob(0, .05)), P(ball(.52), 'y', .6, -.42, .25, ID, bob(1.4, .07)), P(lathe([[0, -.5], [.5, -.5], [.52, -.46], [.02, .5], [0, .5]]), 'u', -.6, .5, 0, ID, bob(0, .05)), P(rod(.17, 1.4), 'k', .75, .62, -.1, rz(-.5), bob(2, .1)), P(lathe([[0, -.2], [.17, .1], [.17, .12], [0, .12]]), 'w', .37, -.08, -.1, rz(-.5), bob(2, .1)), P(rod(.175, .22), 'p', 1.08, 1.22, -.1, rz(-.5), bob(2, .1))],
        'video-editing': () => [P(box(2.3, 1.5, .34, .17), 'k', 0, .3), P(slab([[-.3, .42], [-.3, -.42], [.46, 0]], .24), 'a', 0, .3, .3, ID, pop(0, .15)), ...[0, 1, 2, 3].map(i => P(box([.6, .4, .75, .4][i], .3, .3, .07), 'acbw'[i], [-.85, -.31, .3, .92][i], -.75, .15, ID, bob(i, .04))), P(rod(.03, .62), 'y', -.1, -.75, .36), P(ball(.09), 'y', -.1, -.42, .36)],
        'digital-marketing': () => [P(lathe([[0, -.6], [.2, -.6], [.26, -.55], [.78, .5], [.84, .56], [.8, .62], [.7, .58], [.16, -.4], [0, -.4]]), 'a', .1, .15, 0, rz(-1.35), bob(0, .06)), P(box(.52, .5, .5, .14), 'k', -.72, -.02, 0, rz(.22), bob(0, .06)), P(box(.2, .7, .2, .08), 'b', -.6, -.55, 0, rz(-.15), bob(0, .06)), ...[[1.2, .75, .15, 'p'], [1.4, .2, .19, 'u'], [1.2, -.4, .13, 'e']].map(([x, y, r, c], i) => P(ball(r), c, x, y, .1, ID, bob(i, .16)))],
        product: () => [P(box(2.7, 1.9, .16, .08), 'w'), ...[-.82, 0, .82].flatMap((x, i) => [P(box(.66, .14, .14, .06), 'kab'[i], x, .7, .1), ...[...Array(3 - i)].map((_, j) => P(box(.66, .4, .18, .08), ['c', 'a', 'g'][(i + j) % 3], x, .32 - j * .5, .14, ID, pop(i + j, .2)))]), P(slab(CHECK, .14), 'e', .86, -.42, .3, size(.7), pop(2, .2))]
    };
    // The bridge: from loose blocks (what you know) to a built city (the career you want). "built" 0-1 raises it piece by piece.
    const TOP = 1.62, cable = x => { const a = Math.abs(x); return a < 2.1 ? .34 + (TOP - .34) * (a / 2.1) ** 2 : .12 + (TOP - .12) * Math.max(0, (4.15 - a) / 2.05) ** 1.35; };
    MODELS.bridge = () => {
        const out = [], rise = (part, x) => { part.order = (x + 5) / 10; out.push(part); };
        for (let i = 0; i < 18; i++) { const x = -4.05 + i * (8.1 / 17); rise(P(box(.43, .14, 1.2, .04), i % 2 ? 'w' : 'c', x, 0, 0), x); }
        for (const x of [-2.1, 2.1]) { for (const z of [-.68, .68]) { rise(P(box(.24, 2.75, .24, .06), 'a', x, .4, z), x); rise(P(box(.44, .4, .44, .08), 'k', x, -.85, z), x - .2); } for (const y of [.62, 1.2, 1.64]) rise(P(box(.2, .15, 1.36, .05), 'a', x, y, 0), x + .1); }
        for (const z of [-.68, .68]) for (let i = 0; i < 34; i++) { const a = -4.15 + i * (8.3 / 34), b = a + 8.3 / 34; rise(between([a, cable(a), z], [b, cable(b), z], .04, 'b'), a); if (i % 2 && Math.abs(Math.abs(a) - 2.1) > .16 && cable(a) > .25) rise(between([a, .05, z], [a, cable(a), z], .014, 'g'), a + .1); }
        rise(P(box(1.7, .5, 2.3, .14), 'g', -5, -.34), -5); rise(P(box(1.7, .5, 2.3, .14), 'g', 5, -.34), 5);
        [[-5.3, .22, -.55, .48, 'w', .3], [-4.75, .17, .5, .38, 'k', .8], [-5.35, .15, .55, .34, 'c', 1.2], [-5.25, .62, -.5, .34, 'y', .9]].forEach(([x, y, z, s, c, r]) => rise(P(box(s, s, s, .06), c, x, y, z, ry(r)), x));
        [[4.6, .9, -.6, 'u'], [5.05, 1.5, -.62, 'v'], [5.5, 1.1, -.5, 'e'], [5.45, .62, .15, 'p'], [5.05, .8, .5, 'y'], [5.55, .4, .72, 'k']].forEach(([x, h, z, c]) => rise(P(box(.4, h, .4, .07), c, x, h / 2 - .02, z), x));
        [0, 1, 2, 3].forEach(i => { const part = P(ball(.16), 'oukp'[i], 0, 0, 0, ID, t => { const k = (t * .075 + i * .27) % 1; return move(-4.6 + 9.1 * k, .24 + Math.abs(Math.sin(k * 46)) * .13, (i % 2 ? .24 : -.24)); }); part.order = 1.05; out.push(part); });
        return out;
    };
    // Steps for a path with n stages; done stages are coloured.
    MODELS.steps = (n = 5, done = 0) => { const out = [], w = 3.2 / n; for (let i = 0; i < n; i++) { const h = .34 + i * .36, x = -1.6 + w * (i + .5); out.push(P(box(w * .94, h, 1.1, .07), i < done ? 'e' : 'acbkw'[i % 5], x, -.95 + h / 2, 0, ID, bob(i * .7, .035))); } const x = 1.6 - w / 2, y = -.95 + .34 + (n - 1) * .36; out.push(P(rod(.03, .8), 'k', x, y + .4), P(slab([[0, .24], [.55, .05], [0, -.16]], .06), 'o', x + .02, y + .56, 0, ID, (t, h) => ry(Math.sin(t * 2) * .18)), P(ball(.17), 'y', 0, 0, .1, ID, t => { const k = Math.min(n - .01, (t * .8) % (n + 1.5)), s = Math.floor(k), f = k - s; return move(-1.6 + w * (s + .5) - (1 - Math.min(1, f * 2)) * w * (s ? 1 : 0), -.95 + .34 + s * .36 + .17 + Math.sin(Math.min(1, f * 2) * PI) * .3 - (1 - Math.min(1, f * 2)) * .36 * (s ? 1 : 0), .1); })); return out; };
    // One block per group of careers, drifting around the middle one.
    MODELS.blocks = () => [P(box(1, 1, 1, .14), 'k', 0, 0, 0, mul(ry(.4), rx(.2)), spin(.25)), ...'ouevpy'.split('').map((c, i) => P(i % 3 === 1 ? ball(.36) : i % 3 ? rod(.34, .5) : box(.62, .62, .62, .1), c, 0, 0, 0, ID, (t, h) => { const a = i / 6 * 2 * PI + t * .22 * (1 + h); return mul(move(Math.cos(a) * 1.55, Math.sin(a * 2 + i) * .38, Math.sin(a) * 1.2), mul(ry(t * .5 + i), rx(.3))); }))];
    MODELS.target = () => [P(rod(1.2, .26), 'w', 0, 0, 0, rx(PI / 2)), P(rod(.85, .3), 'a', 0, 0, .04, rx(PI / 2)), P(rod(.5, .34), 'w', 0, 0, .08, rx(PI / 2)), P(rod(.2, .4), 'k', 0, 0, .12, rx(PI / 2)), between([0, 0, .3], [.85, .75, 1.25], .05, 'k'), P(slab([[0, 0], [.3, .1], [.4, .4], [.1, .3]], .06), 'y', .78, .68, 1.2)];

    /* ---- drawing ---- */
    let gl, glCanvas, program, loc, dead = false; const baked = new Map();
    const VS = 'attribute vec3 p,n;attribute vec3 c;uniform mat4 m,v;uniform float flat_,ground;varying vec3 N,C,W;void main(){vec4 w=m*vec4(p,1.);if(flat_>.5){float h=w.y-ground;w.xyz=vec3(w.x+h*.16,ground,w.z-h*.2);}N=mat3(m)*n;C=c;W=w.xyz;gl_Position=v*w;}';
    const FS = 'precision highp float;varying vec3 N,C,W;uniform vec3 eye;uniform float flat_;void main(){if(flat_>.5){gl_FragColor=vec4(0.,0.,0.,1.);return;}vec3 n=normalize(N),e=normalize(eye-W),l=normalize(vec3(-.5,.85,.6));if(dot(n,e)<0.)n=-n;float d=max(0.,dot(n,l)*.62+.38);vec3 amb=mix(vec3(.34,.33,.38),vec3(.62,.63,.66),n.y*.5+.5);float s=pow(max(0.,dot(n,normalize(l+e))),42.)*.32;float r=pow(1.-max(0.,dot(n,e)),3.)*.16;vec3 k=C*(amb*.78+vec3(.86,.83,.78)*d*d)+s+r*mix(C,vec3(1.),.5);gl_FragColor=vec4(pow(min(k,vec3(1.)),vec3(1./2.2)),1.);}';
    function start() {
        if (gl || dead) return !dead;
        glCanvas = document.createElement('canvas');
        gl = glCanvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true, preserveDrawingBuffer: true });
        if (!gl) { dead = true; document.documentElement.dataset.no3d = ''; return false; }
        const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
        program = gl.createProgram(); gl.attachShader(program, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(program, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { dead = true; gl = null; document.documentElement.dataset.no3d = ''; return false; }
        gl.useProgram(program); loc = { p: gl.getAttribLocation(program, 'p'), n: gl.getAttribLocation(program, 'n'), c: gl.getAttribLocation(program, 'c') };
        for (const u of ['m', 'v', 'flat_', 'ground', 'eye']) loc[u] = gl.getUniformLocation(program, u);
        for (const k of 'pnc') gl.enableVertexAttribArray(loc[k]); gl.enable(gl.DEPTH_TEST); gl.enable(gl.SCISSOR_TEST);
        glCanvas.addEventListener('webglcontextlost', e => { e.preventDefault(); gl = null; baked.clear(); });
        return true;
    }
    function bake(name, group, args) {
        const key = [name, group, args, dark()].join(); if (baked.has(key)) return baked.get(key);
        const [base] = name.split(':'), colours = palette(group), list = (MODELS[base] || MODELS['software-engineer'])(...(args || [])), still = new Map(), sets = [];
        let low = 9, reach = 0, half = [0, 0];
        const put = parts => { const data = []; for (const q of parts) { const col = rgb(colours[q.c]), m = q.at; for (const [x, y, z, a, b, c] of q.shape) { const w = [m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14]]; let n = [m[0] * a + m[4] * b + m[8] * c, m[1] * a + m[5] * b + m[9] * c, m[2] * a + m[6] * b + m[10] * c]; const l = Math.hypot(...n) || 1; data.push(...w, n[0] / l, n[1] / l, n[2] / l, ...col); if (!q.live || base !== 'bridge') { low = Math.min(low, w[1]); reach = Math.max(reach, Math.hypot(...w)); half = [Math.max(half[0], Math.abs(w[0])), Math.max(half[1], Math.abs(w[1]))]; } } }
            const buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW); return { buffer, count: data.length / 9 }; };
        for (const q of list) { if (q.live) sets.push({ ...put([q]), live: q.live, at: q.at, order: q.order, centre: [q.at[12], q.at[13], q.at[14]] }); else { const k = q.order === undefined ? 'all' : Math.round(q.order * 24) / 24; if (!still.has(k)) still.set(k, []); still.get(k).push(q); } }
        for (const [k, parts] of still) sets.push({ ...put(parts), order: k === 'all' ? undefined : k });
        reach = Math.max(reach, { blocks: 2.05, networking: 1.42, steps: 1.9 }[base] || 0); const out = { sets, low, reach, half }; baked.set(key, out); return out;
    }
    const ease = x => x >= 1 ? 1 : x <= 0 ? 0 : 1 - Math.pow(1 - x, 3);
    function draw(s) {
        const cv = s.canvas, w = cv.clientWidth, h = cv.clientHeight; if (!w || !h || !start() || !gl) return;
        const ratio = Math.min(devicePixelRatio || 1, w > 700 ? 1.6 : 2), W = Math.round(w * ratio), H = Math.round(h * ratio);
        if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
        if (glCanvas.width < W || glCanvas.height < H) { glCanvas.width = Math.max(glCanvas.width, W); glCanvas.height = Math.max(glCanvas.height, H); }
        const m = bake(s.name, s.group, s.args), bridge = s.name === 'bridge', f = 1 / Math.tan(.24), tan = Math.tan(.24);
        const far = bridge ? Math.max(6.1 / (tan * W / H), 2.5 / tan) : Math.max(1.16 * m.reach / tan, 1.16 * m.reach / (tan * W / H));
        const cam = mul(move(0, bridge ? -.5 : 0, -far), mul(rx(s.pitch), ry(s.yaw))), near = Math.max(.5, far - (bridge ? 7 : m.reach * 1.6)), end = far + (bridge ? 12 : m.reach * 3);
        const view = mul(new Float32Array([f * H / W, 0, 0, 0, 0, f, 0, 0, 0, 0, -(end + near) / (end - near), -1, 0, 0, -2 * end * near / (end - near), 0]), cam);
        const c = Math.cos(s.pitch), eye = [-Math.sin(s.yaw) * c * far, Math.sin(s.pitch) * far, Math.cos(s.yaw) * c * far];
        gl.uniformMatrix4fv(loc.v, false, view); gl.uniform3fv(loc.eye, eye); gl.uniform1f(loc.ground, m.low - (bridge ? 0 : .16));
        const pass = (flat, X, Y) => {
            gl.viewport(0, 0, X, Y); gl.scissor(0, 0, X, Y); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.uniform1f(loc.flat_, flat);
            for (const set of m.sets) {
                let M = ID; const up = set.order === undefined ? 1 : ease((s.built * 1.5 - set.order) * 2.6); if (up <= 0) continue;
                if (set.live) { const [a, b, d] = set.centre; M = mul(move(a, b, d), mul(set.live(s.time, s.lift), move(-a, -b, -d))); }
                if (up < 1) M = mul(move(0, (1 - up) * 1.5, 0), M);
                gl.uniformMatrix4fv(loc.m, false, M); gl.bindBuffer(gl.ARRAY_BUFFER, set.buffer);
                gl.vertexAttribPointer(loc.p, 3, gl.FLOAT, false, 36, 0); gl.vertexAttribPointer(loc.n, 3, gl.FLOAT, false, 36, 12); gl.vertexAttribPointer(loc.c, 3, gl.FLOAT, false, 36, 24); gl.drawArrays(gl.TRIANGLES, 0, set.count);
            }
        };
        const g = cv.getContext('2d'); g.clearRect(0, 0, W, H); const low = glCanvas.height;
        // Soft shadow: drawn tiny, then stretched.
        const k = bridge ? 4 : 5, sw = Math.max(8, Math.round(W / k)), sh = Math.max(8, Math.round(H / k)); pass(1, sw, sh); g.globalAlpha = dark() ? .11 : .032; g.imageSmoothingQuality = 'high'; const b = W / (bridge ? 260 : 60); for (const [i, j] of [[-1, -.4], [0, -.7], [1, -.4], [-1, .4], [0, .7], [1, .4]]) g.drawImage(glCanvas, 0, low - sh, sw, sh, i * b, j * b, W, H); g.globalAlpha = 1;
        pass(0, W, H); g.drawImage(glCanvas, 0, low - H, W, H, 0, 0, W, H);
        if (!cv.dataset.ready) cv.dataset.ready = '';
    }

    /* ---- life: only pictures on screen that are being used are redrawn ---- */
    const all = new Map(); let frame = 0, last = 0, awake = 0;
    const seen = 'IntersectionObserver' in window ? new IntersectionObserver(list => { for (const e of list) { const s = all.get(e.target); if (!s) continue; s.visible = e.isIntersecting; if (s.visible) { s.dirty = true; if (s.hero) awake = Math.max(awake, performance.now() + 4500); } } wake(); }, { rootMargin: '80px' }) : null;
    const resized = 'ResizeObserver' in window ? new ResizeObserver(list => { for (const e of list) { const s = all.get(e.target); if (s) s.dirty = true; } wake(); }) : null;
    function wake() { if (!frame) { last = performance.now(); frame = requestAnimationFrame(step); } }
    function step(now) {
        frame = 0; const dt = Math.min(.05, (now - last) / 1000); last = now; let more = false, budget = 6;
        for (const [cv, s] of all) {
            if (!cv.isConnected) { drop(cv); continue; }
            if (s.visible === false) continue;
            const live = !calm.matches && (s.hero ? now < awake || s.built < 1 || s.drag : s.over || s.lift > .01);
            if (!live && !s.dirty) continue;
            if (s.dirty && !live && budget-- <= 0) { more = true; continue; } // Many cards at once: a few per frame.
            if (live) {
                s.time += dt; s.lift += ((s.over || s.drag ? 1 : 0) - s.lift) * Math.min(1, dt * 7); s.built = Math.min(1, s.built + dt * s.pace);
                const ty = s.yaw0 + (s.drag ? s.pull : s.px * s.swing) + (s.hero ? 0 : s.lift * .35), tp = s.pitch0 + s.py * .16;
                s.yaw += (ty - s.yaw) * Math.min(1, dt * 5); s.pitch += (tp - s.pitch) * Math.min(1, dt * 5); more = true;
            } else if (calm.matches) s.built = 1;
            s.dirty = false; draw(s);
        }
        if (more) frame = requestAnimationFrame(step);
    }
    function drop(cv) { all.delete(cv); seen?.unobserve(cv); resized?.unobserve(cv); }
    function add(cv, options = {}) {
        if (all.has(cv) || dead) return; const name = cv.dataset.scene, bridge = name === 'bridge', hero = !!options.hero;
        const yaw = options.yaw ?? (bridge ? -.36 : -.5), pitch = options.pitch ?? (bridge ? .2 : .34);
        all.set(cv, { canvas: cv, name, group: options.group || groupOf(name), args: options.args, hero, yaw0: yaw, pitch0: pitch, yaw, pitch, px: 0, py: 0, pull: 0, swing: bridge ? .5 : .9, lift: 0, time: options.time ?? (bridge ? 3 : 1), built: calm.matches || !options.build ? 1 : 0, pace: options.pace || .55, visible: seen ? false : true, dirty: true, over: false });
        cv.setAttribute('aria-hidden', 'true'); seen?.observe(cv); resized?.observe(cv);
        if (hero) { // Drag to turn it.
            let from = 0, base = 0; const s = all.get(cv);
            cv.addEventListener('pointerdown', e => { if (e.pointerType === 'touch') return; s.drag = true; from = e.clientX; base = s.yaw - s.yaw0; s.pull = base; cv.setPointerCapture(e.pointerId); wake(); });
            cv.addEventListener('pointermove', e => { if (s.drag) s.pull = base + (e.clientX - from) * .008; });
            const stop = () => { if (!s.drag) return; s.drag = false; awake = performance.now() + 2500; wake(); }; cv.addEventListener('pointerup', stop); cv.addEventListener('pointercancel', stop);
        }
        wake();
    }
    function over(cv, on, x = 0, y = 0) { const s = all.get(cv); if (!s) return; s.over = on; s.px = on ? x : 0; s.py = on ? y : 0; wake(); }
    addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; let any = false; const x = e.clientX / innerWidth * 2 - 1, y = e.clientY / innerHeight * 2 - 1; for (const s of all.values()) if (s.hero && s.visible) { s.px = x; s.py = y; any = true; } if (any) { awake = performance.now() + 3500; wake(); } }, { passive: true });
    addEventListener('scroll', () => { for (const s of all.values()) if (s.hero && s.visible) { awake = Math.max(awake, performance.now() + 1200); wake(); break; } }, { passive: true });
    new MutationObserver(() => { for (const s of all.values()) s.dirty = true; wake(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-cpp-theme'] });
    return { add, over, groupOf, hues: HUES, has: id => id in MODELS, get size() { return all.size; } };
})();
