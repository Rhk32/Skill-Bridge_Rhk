// A small stand-in for Supabase (accounts and the progress table), so the account tests need no internet and no real account.
// It follows the answers of the real service that services/accounts.mjs uses, and the rules of tools/db/accounts.sql.
const http = require('node:http'), { randomUUID, createHash } = require('node:crypto');
function mockSupabase({ google = false, confirm = false, life = 3600 } = {}) {
    const users = new Map(), refresh = new Map(), codes = new Map(), rows = new Map(), log = [], admins = new Set(), courses = [], joins = [], state = { google, confirm, life, down: false };
    const b64 = x => Buffer.from(JSON.stringify(x)).toString('base64url');
    const shape = u => ({ id: u.id, email: u.email, user_metadata: { name: u.name } });
    const session = u => { const r = randomUUID(), access = [b64({ alg: 'x' }), b64({ sub: u.id, exp: Math.floor(Date.now() / 1000) + state.life, n: randomUUID() }), 'sig'].join('.'); refresh.set(r, u.id); return { access_token: access, refresh_token: r, expires_in: state.life, user: shape(u) }; };
    const by = id => [...users.values()].find(u => u.id === id);
    const server = http.createServer(async (req, res) => {
        let text = ''; for await (const c of req) text += c; const body = text ? JSON.parse(text) : {}, url = new URL(req.url, 'http://x'), send = (code, value) => { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(value === undefined ? '' : JSON.stringify(value)); };
        log.push({ path: req.method + ' ' + req.url, key: req.headers.apikey }); if (state.down) return req.socket.destroy(); if (req.headers.apikey !== 'sb_publishable_test' && url.pathname !== '/auth/v1/authorize') return send(401, { message: 'No API key' });
        const jwt = (req.headers.authorization || '').replace('Bearer ', ''); let me = null; try { const p = JSON.parse(Buffer.from(jwt.split('.')[1], 'base64url')); if (p.exp * 1000 > Date.now()) me = by(p.sub); } catch { /* not signed in */ }
        const path = url.pathname.replace('/auth/v1/', ''), grant = url.searchParams.get('grant_type');
        if (path === 'settings') return send(200, { external: { google: state.google, email: true }, mailer_autoconfirm: !state.confirm, disable_signup: false });
        if (path === 'signup') { if (users.has(body.email)) return send(422, { code: 422, error_code: 'user_already_exists', msg: 'User already registered' }); const u = { id: randomUUID(), email: body.email, password: body.password, name: body.data?.name }; users.set(u.email, u); rows.set(u.id, new Map()); return send(200, state.confirm ? shape(u) : session(u)); }
        if (path === 'token' && grant === 'password') { const u = users.get(body.email); return u && u.password === body.password ? send(200, session(u)) : send(400, { code: 400, error_code: 'invalid_credentials', msg: 'Invalid login credentials' }); }
        if (path === 'token' && grant === 'refresh_token') { const id = refresh.get(body.refresh_token); refresh.delete(body.refresh_token); return id && by(id) ? send(200, session(by(id))) : send(400, { error_code: 'refresh_token_not_found', msg: 'Invalid Refresh Token' }); }
        if (path === 'token' && grant === 'pkce') { const c = codes.get(body.auth_code); codes.delete(body.auth_code); return c && createHash('sha256').update(body.code_verifier).digest('base64url') === c.challenge ? send(200, session(c.user)) : send(400, { error_code: 'bad_code_verifier' }); }
        if (path === 'authorize') { let u = users.get('g@example.com'); if (!u) { u = { id: randomUUID(), email: 'g@example.com', name: 'Google Learner' }; users.set(u.email, u); rows.set(u.id, new Map()); } const code = randomUUID(); codes.set(code, { challenge: url.searchParams.get('code_challenge'), user: u }); res.writeHead(302, { Location: url.searchParams.get('redirect_to') + '?code=' + code }); return res.end(); }
        if (path === 'recover') return send(200, {});
        // tools/db/partners.sql: visitors see live courses, admins everything; nobody else changes anything.
        const table = /^\/rest\/v1\/(admins|partner_courses|partner_joins)$/.exec(url.pathname)?.[1];
        if (table) {
            const boss = !!me && admins.has(me.id), q = url.searchParams, id = q.get('id')?.replace('eq.', ''), list = table === 'partner_joins' ? joins : courses, refuse = () => send(me ? 403 : 401, { code: '42501', message: 'permission denied' });
            if (table === 'admins') return req.method === 'GET' ? send(200, boss ? [{ user_id: me.id }] : []) : refuse();
            if (req.method === 'GET') return table === 'partner_joins' && !me ? refuse() : send(200, list.filter(r => (boss || r.live) && (!id || r.id === id) && (!q.has('live') || r.live) && (!q.has('sector') || r.sector === q.get('sector').replace('eq.', ''))));
            if (!boss) return refuse();
            if (req.method === 'POST') { if (table === 'partner_joins' && joins.some(j => j.course_id === body.course_id && j.month === body.month)) return send(409, { code: '23505', message: 'duplicate key' }); list.unshift({ id: randomUUID(), live: false, ...body }); return send(201); }
            const at = list.findIndex(r => r.id === id); if (at < 0) return send(204);
            if (req.method === 'PATCH') { Object.assign(list[at], body); return send(204); }
            if (table === 'partner_courses' && joins.some(j => j.course_id === id)) return send(409, { code: '23503', message: 'still referenced' }); list.splice(at, 1); return send(204);
        }
        if (!me) return send(401, { code: 401, error_code: 'bad_jwt', msg: 'invalid JWT' });
        if (path === 'user' && req.method === 'GET') return send(200, shape(me));
        if (path === 'user' && req.method === 'PUT') { if (body.password) { if (body.password === me.password) return send(422, { error_code: 'same_password' }); me.password = body.password; } if (body.data) me.name = body.data.name; return send(200, shape(me)); }
        if (path === 'logout') { for (const [r, id] of refresh) if (id === me.id) refresh.delete(r); return send(204); }
        const mine = rows.get(me.id);
        if (url.pathname === '/rest/v1/rpc/sync_progress') {
            const saved = {}; for (const c of body.changes) { const row = mine.get(c.key); if (!row ? c.version === 0 : row.version === c.version) { const version = (row?.version || 0) + 1; mine.set(c.key, { value: c.value, version }); saved[c.key] = version; } }
            return send(200, { saved, rows: [...mine].filter(([k, r]) => !(k in saved) && r.version !== body.have[k]).map(([key, r]) => ({ key, ...r })) });
        }
        if (url.pathname === '/rest/v1/rpc/delete_my_account') { users.delete(me.email); rows.delete(me.id); return send(204); }
        send(404, { message: 'not found' });
    });
    return { server, users, rows, log, admins, courses, joins, state, session, by, start: () => new Promise(done => server.listen(0, '127.0.0.1', () => done('http://127.0.0.1:' + server.address().port))) };
}
module.exports = { mockSupabase };
if (require.main === module) mockSupabase({ google: process.argv.includes('google') }).server.listen(4199, '127.0.0.1');
