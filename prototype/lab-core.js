// The rules of the hands-on labs, without any page code, so the tests can play every lab too.
// Everything runs in the learner's browser: no lab contacts a real server, network, company or AI.
// Lab types: code, sql, web, terminal, request, triage, studio (see docs/sector-labs.md).
const LabCore = (() => {
    const same = (a, b) => {
        if (typeof a === 'number' && typeof b === 'number') return Object.is(a, b) || Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(a), Math.abs(b));
        if (a === b) return true;
        if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) !== Array.isArray(b)) return false;
        const keys = Object.keys(a);
        return keys.length === Object.keys(b).length && keys.every(k => k in b && same(a[k], b[k]));
    };

    // ---- code: the learner writes one JavaScript function; every test calls it with fresh copies of the inputs.
    async function runTests(source, name, tests) {
        let fn;
        const printed = [], console = { log: (...x) => { if (printed.length < 50) printed.push(x.map(v => typeof v === 'string' ? v : JSON.stringify(v)).join(' ')); } };
        try { fn = new Function('console', source + `\n;return typeof ${name}==='function'?${name}:null;`)(console); }
        catch (error) { return { error: String(error), printed, results: [] }; }
        if (!fn) return { error: `Keep a function called ${name}.`, printed, results: [] };
        const results = [];
        for (const t of tests) {
            try { const got = await fn(...JSON.parse(JSON.stringify(t.args))); results.push({ got: got === undefined ? null : JSON.parse(JSON.stringify(got)), undef: got === undefined }); }
            catch (error) { results.push({ error: String(error) }); }
        }
        return { printed, results };
    }
    const testPassed = (test, result) => Boolean(result) && !result.error && !result.undef && same(result.got, test.want);

    // ---- sql: a real SQLite database in the page.
    function rows(db, sql) {
        const sets = db.exec(sql), last = sets.at(-1);
        return last ? { columns: last.columns, values: last.values } : { columns: [], values: [] };
    }
    const cell = v => v === null ? 'NULL' : typeof v === 'number' ? String(Math.round(v * 1e4) / 1e4) : String(v);
    const rowKeys = (values, ordered) => { const keys = values.map(r => r.map(cell).join('\u0001')); return ordered ? keys : keys.sort(); };
    function openDb(SQL, seed) { const db = new SQL.Database(); db.run('PRAGMA foreign_keys=ON;'); db.exec(seed); return db; }
    function sqlTask(SQL, lab, task, db, got, query) {
        try {
            if (task.check) return Boolean(task.check({ rows: got.values, columns: got.columns, query, run: sql => rows(db, sql).values }));
            const fresh = openDb(SQL, lab.seed);
            try { return same(rowKeys(got.values, task.ordered), rowKeys(rows(fresh, task.want).values, task.ordered)); } finally { fresh.close(); }
        } catch { return false; }
    }

    // ---- terminal: a small pretend Linux shell over a pretend file system.
    function shell(lab) {
        const fs = new Map([['/', { dir: true, mode: '755' }]]), home = lab.home || '/home/student';
        const norm = (p, cwd) => {
            if (p === '~' || p.startsWith('~/')) p = home + p.slice(1);
            const out = [];
            for (const part of (p.startsWith('/') ? p : cwd + '/' + p).split('/')) { if (part === '..') out.pop(); else if (part && part !== '.') out.push(part); }
            return '/' + out.join('/');
        };
        const parent = p => p.slice(0, p.lastIndexOf('/')) || '/';
        const mkdirs = p => { if (!fs.has(p)) { mkdirs(parent(p)); fs.set(p, { dir: true, mode: '755' }); } };
        mkdirs(home);
        for (const [name, file] of Object.entries(lab.files || {})) { const p = norm(name, home); mkdirs(parent(p)); fs.set(p, typeof file === 'string' ? { text: file, mode: '644' } : { mode: '644', text: '', ...file }); }
        const ctx = {
            cwd: home, home, history: [], out: '', cmd: '', args: [], answer: null, state: JSON.parse(JSON.stringify(lab.state || {})),
            read: p => { const f = fs.get(norm(p, ctx.cwd)); return f && !f.dir ? f.text : null; },
            exists: p => fs.has(norm(p, ctx.cwd)), isDir: p => Boolean(fs.get(norm(p, ctx.cwd))?.dir), mode: p => fs.get(norm(p, ctx.cwd))?.mode || null,
            write: (p, text) => { const full = norm(p, ctx.cwd), old = fs.get(full); mkdirs(parent(full)); fs.set(full, { mode: '644', ...old, text }); }
        };
        const kids = dir => [...fs.keys()].filter(p => p !== '/' && parent(p) === dir).sort();
        const base = p => p.slice(p.lastIndexOf('/') + 1);
        const fail = message => { throw new Error(message); };
        const need = (p, cmd) => { const full = norm(p, ctx.cwd), f = fs.get(full); if (!f) fail(`${cmd}: ${p}: No such file or directory`); return [full, f]; };
        const flags = (args, withValue = '') => {
            const f = {}, rest = [];
            for (let i = 0; i < args.length; i++) {
                const a = args[i];
                if (/^-[a-zA-Z]/.test(a)) { for (let k = 1; k < a.length; k++) { if (withValue.includes(a[k])) { f[a[k]] = a.slice(k + 1) || args[++i]; break; } f[a[k]] = true; } }
                else if (/^-\d+$/.test(a)) f.n = a.slice(1); else rest.push(a);
            }
            return [f, rest];
        };
        const input = (paths, stdin, cmd) => paths.length ? paths.map(p => { const [, f] = need(p, cmd); if (f.dir) fail(`${cmd}: ${p}: Is a directory`); if (f.mode === '000') fail(`${cmd}: ${p}: Permission denied`); return f.text; }).join('\n') : stdin ?? fail(`${cmd}: give a file name`);
        const lines = text => { const a = text.split('\n'); if (a.at(-1) === '') a.pop(); return a; };
        const rwx = m => m.padStart(3, '0').slice(-3).split('').map(d => (d & 4 ? 'r' : '-') + (d & 2 ? 'w' : '-') + (d & 1 ? 'x' : '-')).join('');
        const builtin = {
            pwd: () => ctx.cwd, whoami: () => lab.user || 'student', echo: a => a.join(' '), clear: () => '', history: () => ctx.history.map((h, i) => `${i + 1}  ${h}`).join('\n'),
            help: () => 'Commands: ' + [...new Set([...Object.keys(builtin), ...Object.keys(lab.commands || {})])].sort().join(' ') + '\nJoin commands with |  Save output with > or >>  Send an answer with: submit YOUR_ANSWER',
            submit: a => { ctx.answer = a.join(' ').trim(); return 'Answer sent: ' + ctx.answer; },
            cd: a => { const p = norm(a[0] || '~', ctx.cwd), f = fs.get(p); if (!f) fail(`cd: ${a[0]}: No such file or directory`); if (!f.dir) fail(`cd: ${a[0]}: Not a directory`); ctx.cwd = p; return ''; },
            ls: a => {
                const [f, rest] = flags(a), many = rest.length > 1;
                return (rest.length ? rest : ['.']).map(p => {
                    const [full, item] = need(p, 'ls');
                    const list = item.dir && !f.d ? kids(full).filter(k => f.a || !base(k).startsWith('.')) : [full];
                    const show = k => { const n = fs.get(k), name = item.dir ? base(k) : p; return f.l ? `${n.dir ? 'd' : '-'}${rwx(n.mode)} ${n.owner || lab.user || 'student'} ${String(n.dir ? 0 : n.text.length).padStart(6)} ${name}` : name; };
                    return (many && item.dir ? p + ':\n' : '') + list.map(show).join('\n');
                }).filter(Boolean).join('\n');
            },
            cat: (a, s) => input(a, s, 'cat'),
            head: (a, s) => { const [f, r] = flags(a, 'n'); return lines(input(r, s, 'head')).slice(0, Number(f.n || 10)).join('\n'); },
            tail: (a, s) => { const [f, r] = flags(a, 'n'); return lines(input(r, s, 'tail')).slice(-Number(f.n || 10)).join('\n'); },
            wc: (a, s) => { const [f, r] = flags(a), t = input(r, s, 'wc'), l = lines(t).length, w = t.split(/\s+/).filter(Boolean).length; return f.l ? String(l) : f.w ? String(w) : f.c ? String(t.length) : `${l} ${w} ${t.length}`; },
            grep: (a, s) => {
                const [f, r] = flags(a, 'e'), pattern = f.e || r.shift(); if (pattern === undefined) fail('grep: give a pattern');
                let re; try { re = new RegExp(f.F ? pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') : f.E || f.P ? pattern : pattern.replace(/\\\|/g, '|'), f.i ? 'i' : ''); } catch { fail('grep: invalid pattern'); }
                const files = f.r || f.R ? (r.length ? r : ['.']).flatMap(p => { const [full] = need(p, 'grep'); return [...fs.keys()].filter(k => !fs.get(k).dir && (k === full || k.startsWith(full === '/' ? '/' : full + '/'))).sort(); }) : r;
                const search = (text, label) => { const hit = []; lines(text).forEach((line, i) => { if (re.test(line) !== Boolean(f.v)) hit.push((label ? label + ':' : '') + (f.n ? i + 1 + ':' : '') + (f.o ? line.match(new RegExp(re.source, re.flags + 'g')).join('\n') : line)); }); return f.c ? [(label ? label + ':' : '') + hit.length] : f.l ? (hit.length ? [label] : []) : hit; };
                return (files.length ? files.flatMap(p => search(input([p], null, 'grep'), files.length > 1 || f.r || f.R || f.l ? p : '')) : search(input([], s, 'grep'), '')).join('\n');
            },
            sort: (a, s) => { const [f, r] = flags(a, 'kt'); let l = lines(input(r, s, 'sort')); const key = x => f.k ? x.trim().split(f.t || /\s+/)[parseInt(f.k) - 1] ?? '' : x; l.sort((x, y) => f.n ? (parseFloat(key(x)) || 0) - (parseFloat(key(y)) || 0) || (x < y ? -1 : 1) : key(x) < key(y) ? -1 : key(x) > key(y) ? 1 : 0); if (f.r) l.reverse(); if (f.u) l = [...new Set(l)]; return l.join('\n'); },
            uniq: (a, s) => { const [f, r] = flags(a), out = []; for (const x of lines(input(r, s, 'uniq'))) { if (out.length && out.at(-1)[0] === x) out.at(-1)[1]++; else out.push([x, 1]); } return out.filter(([, n]) => !f.d || n > 1).map(([x, n]) => f.c ? String(n).padStart(4) + ' ' + x : x).join('\n'); },
            cut: (a, s) => { const [f, r] = flags(a, 'dfc'); if (!f.f) fail('cut: use -d and -f, for example cut -d" " -f1'); const want = f.f.split(',').flatMap(x => { const [from, to] = x.split('-').map(Number); return to ? Array.from({ length: to - from + 1 }, (_, i) => from + i) : [from]; }); return lines(input(r, s, 'cut')).map(l => { const p = l.split(f.d || '\t'); return want.map(n => p[n - 1]).filter(x => x !== undefined).join(f.d || '\t'); }).join('\n'); },
            awk: (a, s) => { const [f, r] = flags(a, 'F'), m = (r.shift() || '').match(/^\s*\{\s*print\s+([^}]*)\}\s*$/); if (!m) fail("awk: this lab supports only awk '{print $1, $2}'"); const cols = m[1].split(',').map(x => x.trim()); return lines(input(r, s, 'awk')).map(l => { const p = f.F ? l.split(f.F) : l.trim().split(/\s+/); return cols.map(c => c === '$0' ? l : c === '$NF' ? p.at(-1) : p[parseInt(c.slice(1)) - 1] ?? '').join(' '); }).join('\n'); },
            find: a => { const start = a[0] && !a[0].startsWith('-') ? a[0] : '.', [full] = need(start, 'find'), opt = k => { const i = a.indexOf(k); return i < 0 ? null : a[i + 1]; }, name = opt('-name'), type = opt('-type'), perm = opt('-perm'); const re = name && new RegExp('^' + name.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$'); return [...fs.keys()].filter(p => p === full || p.startsWith(full === '/' ? '/' : full + '/')).filter(p => (!re || re.test(base(p))) && (!type || (type === 'd') === Boolean(fs.get(p).dir)) && (!perm || fs.get(p).mode === perm)).sort().map(p => start.startsWith('/') ? p : start + p.slice(full.length)).join('\n'); },
            mkdir: a => { const [f, r] = flags(a); r.forEach(p => { const full = norm(p, ctx.cwd); if (fs.has(full)) { if (!f.p) fail(`mkdir: ${p}: File exists`); return; } if (!f.p && !fs.has(parent(full))) fail(`mkdir: ${p}: No such file or directory`); mkdirs(full); }); return ''; },
            touch: a => { a.forEach(p => { if (!ctx.exists(p)) ctx.write(p, ''); }); return ''; },
            rm: a => { const [f, r] = flags(a); r.forEach(p => { if (f.f && !ctx.exists(p)) return; const [full, item] = need(p, 'rm'); if (full === '/') fail('rm: refusing to remove /'); if (item.dir && !f.r) fail(`rm: ${p}: Is a directory`); for (const k of [...fs.keys()]) if (k === full || k.startsWith(full + '/')) fs.delete(k); }); return ''; },
            cp: a => { const [f, r] = flags(a), [full, item] = need(r[0] || '', 'cp'); if (!r[1]) fail('cp: give a source and a target'); let to = norm(r[1], ctx.cwd); if (fs.get(to)?.dir) to = norm(base(full), to); if (item.dir && !f.r) fail('cp: use -r to copy a directory'); mkdirs(parent(to)); for (const k of [...fs.keys()]) if (k === full || (item.dir && k.startsWith(full + '/'))) fs.set(to + k.slice(full.length), { ...fs.get(k) }); return ''; },
            mv: a => { builtin.cp(['-r', ...a]); const [full] = need(a[0], 'mv'); for (const k of [...fs.keys()]) if (k === full || k.startsWith(full + '/')) fs.delete(k); return ''; },
            chmod: a => { const [mode, ...r] = a; r.forEach(p => { const [, f] = need(p, 'chmod'); if (/^[0-7]{3,4}$/.test(mode)) f.mode = mode; else { const m = mode.match(/^([ugoa]*)([+-])([rwx]+)$/); if (!m) fail('chmod: use a number such as 640 or a form such as u+x'); const who = !m[1] || m[1].includes('a') ? 'ugo' : m[1], bits = [...m[3]].reduce((s, c) => s | { r: 4, w: 2, x: 1 }[c], 0); f.mode = [...'ugo'].map((w, i) => { const d = Number(f.mode.slice(-3)[i]); return who.includes(w) ? m[2] === '+' ? d | bits : d & ~bits : d; }).join(''); } }); return ''; },
            man: () => 'Type help to see the commands in this lab.', sudo: () => fail('sudo: not needed in this lab')
        };
        function words(line) {
            const out = []; let word = '', open = null, used = false;
            for (let i = 0; i < line.length; i++) {
                const c = line[i];
                if (open) { if (c === open) open = null; else if (c === '\\' && open === '"' && '"\\$'.includes(line[i + 1])) word += line[++i]; else word += c; }
                else if (c === '"' || c === "'") { open = c; used = true; }
                else if (c === '\\' && i + 1 < line.length) { word += line[++i]; used = true; }
                else if (/\s/.test(c)) { if (word || used) out.push({ text: word, quoted: used }); word = ''; used = false; }
                else if (c === '|' || c === ';' || c === '>' || (c === '&' && line[i + 1] === '&')) { if (word || used) out.push({ text: word, quoted: used }); word = ''; used = false; if (c === '>' && line[i + 1] === '>') { out.push({ op: '>>' }); i++; } else if (c === '&') { out.push({ op: ';' }); i++; } else out.push({ op: c }); }
                else word += c;
            }
            if (open) throw new Error('A quote is not closed.');
            if (word || used) out.push({ text: word, quoted: used });
            return out;
        }
        const glob = w => { if (w.quoted || !/[*?]/.test(w.text)) return [w.text]; const dir = w.text.includes('/') ? w.text.slice(0, w.text.lastIndexOf('/') + 1) : '', re = new RegExp('^' + base('/' + w.text).replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$'); const hit = kids(norm(dir || '.', ctx.cwd)).map(base).filter(n => re.test(n) && !n.startsWith('.')).map(n => dir + n); return hit.length ? hit : [w.text]; };
        function run(line) {
            line = String(line).trim(); if (!line) return '';
            ctx.history.push(line); ctx.cmd = line; ctx.answer = null;
            const shown = [];
            try {
                const parts = [[[]]];
                for (const w of words(line)) { if (w.op === ';') parts.push([[]]); else if (w.op === '|') parts.at(-1).push([]); else parts.at(-1).at(-1).push(w); }
                for (const pipe of parts) {
                    let stdin = null;
                    for (const stage of pipe) {
                        if (!stage.length) { if (parts.length > 1 && pipe.length === 1) continue; fail('Something is missing next to |'); }
                        const at = stage.findIndex(w => w.op), target = at >= 0 ? stage[at + 1]?.text : null, op = at >= 0 ? stage[at].op : null;
                        if (at >= 0 && !target) fail('Give a file name after ' + op);
                        const argv = (at >= 0 ? stage.slice(0, at) : stage).flatMap(glob), name = argv.shift(), own = lab.commands || {};
                        ctx.args = argv;
                        const command = Object.hasOwn(own, name) ? own[name] : Object.hasOwn(builtin, name) ? builtin[name] : fail(`${name}: command not found. Type help to see the commands in this lab.`);
                        let out = Object.hasOwn(own, name) ? command(argv, ctx, stdin) : command(argv, stdin);
                        out = String(out ?? '');
                        if (op) { const old = op === '>>' ? ctx.read(target) || '' : ''; ctx.write(target, old + out + (out && !out.endsWith('\n') ? '\n' : '')); out = ''; }
                        stdin = out;
                    }
                    if (stdin) shown.push(stdin.replace(/\n$/, ''));
                }
            } catch (error) { shown.push(error.message); }
            return ctx.out = shown.join('\n');
        }
        return { run, ctx };
    }

    // ---- request: raw HTTP text goes to a pretend server written in the lab.
    function parseRequest(raw) {
        const text = String(raw).replace(/\r\n/g, '\n'), cut = text.indexOf('\n\n'), head = (cut < 0 ? text : text.slice(0, cut)).trim().split('\n'), body = cut < 0 ? '' : text.slice(cut + 2).trim();
        const m = head[0].match(/^([A-Za-z]+)\s+(\S.*?)(?:\s+HTTP\/[\d.]+)?$/);
        if (!m) throw new Error('The first line must look like: GET /path');
        let url; try { url = new URL(m[2].replace(/ /g, '%20'), 'https://lab.example'); } catch { throw new Error('The path is not valid.'); }
        const headers = {};
        for (const line of head.slice(1)) { const i = line.indexOf(':'); if (i < 1) throw new Error('Each header must look like: Name: value'); headers[line.slice(0, i).trim().toLowerCase()] = line.slice(i + 1).trim(); }
        const query = Object.fromEntries(url.searchParams), cookies = Object.fromEntries((headers.cookie || '').split(';').map(c => c.trim().split(/=(.*)/s)).filter(c => c[0]).map(c => [c[0], c[1] || '']));
        let json = null, jsonError = false, form = {};
        if (body && /json/.test(headers['content-type'] || '')) { try { json = JSON.parse(body); } catch { jsonError = true; } }
        else if (body && !/^[[{<]/.test(body)) form = Object.fromEntries(new URLSearchParams(body));
        let path; try { path = decodeURIComponent(url.pathname); } catch { path = url.pathname; }
        // rawPath keeps "../", which a browser would tidy away; path-traversal labs need it.
        return { method: m[1].toUpperCase(), path, rawPath: m[2].split('?')[0], query, headers, cookies, body, json, jsonError, form };
    }
    const REASON = { 200: 'OK', 201: 'Created', 204: 'No Content', 301: 'Moved Permanently', 302: 'Found', 304: 'Not Modified', 400: 'Bad Request', 401: 'Unauthorized', 403: 'Forbidden', 404: 'Not Found', 405: 'Method Not Allowed', 409: 'Conflict', 415: 'Unsupported Media Type', 422: 'Unprocessable Content', 429: 'Too Many Requests', 500: 'Internal Server Error', 502: 'Bad Gateway', 503: 'Service Unavailable' };
    function client(lab, SQL) {
        const state = JSON.parse(JSON.stringify(lab.state || {})), log = [], db = lab.sql ? openDb(SQL, lab.sql) : null;
        const query = sql => { const r = rows(db, sql); return r.values.map(v => Object.fromEntries(r.columns.map((c, i) => [c, v[i]]))); };
        function send(raw) {
            const req = parseRequest(raw);
            let res;
            try { res = lab.server(req, state, query); } catch (error) { res = { status: 500, body: 'Server error: ' + error.message }; }
            res = { status: 200, headers: {}, body: '', ...res };
            const text = typeof res.body === 'string' ? res.body : JSON.stringify(res.body, null, 2);
            const out = { ...res, text, line: `${res.status} ${REASON[res.status] || ''}`.trim() };
            log.push({ req, res: out }); if (log.length > 200) log.shift();
            return { req, res: out, state, log, alerts: [] };
        }
        return { send, state, log, close: () => db?.close() };
    }

    const startValues = lab => Object.fromEntries(lab.controls.map(c => [c.id, c.value ?? (c.type === 'range' ? c.min : c.type === 'check' ? false : c.type === 'select' ? c.options[0].id : '')]));
    const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
    // Contrast ratio as defined by WCAG 2; used by several design labs.
    const contrast = (a, b) => { const l = h => { const [r, g, x] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * x; }, [hi, lo] = [l(a), l(b)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05); };
    return { same, runTests, testPassed, rows, cell, openDb, sqlTask, shell, parseRequest, client, startValues, esc, contrast };
})();
if (typeof module !== 'undefined') module.exports = LabCore;
