// Accounts: sign up, sign in, password reset and progress that follows the learner to any device.
// Supabase keeps the accounts (hashed passwords) and the progress table (tools/db/accounts.sql). This server stands between
// the browser and Supabase, so the session lives in HttpOnly cookies that no script in a page can read.
// Without SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY accounts are off, and everything works without signing in.
import { createHash, randomBytes } from 'node:crypto';

const ACCESS = 'sb_access', REFRESH = 'sb_refresh', PKCE = 'sb_google', KEEP = 'sb_keep', DAYS = 60 * 60 * 24 * 30;
const SYNC_BODY = 9 * 1024 * 1024, MINUTE = 60000;
const KEY = /^skillbridge\.[A-Za-z0-9_.-]{1,120}$/, EMAIL = /^[^\s@]{1,64}@[^\s@]+\.[^\s@]{2,}$/;
const COMMON = /^(?:(?:password|passw0rd|qwerty(?:uiop)?|abcdefgh?|iloveyou|bangladesh|skillbridge|admin|welcome|letmein)[\d!@#$.]*|(\d)\1*|(.)\2+|0?123456789?0?|87654321|11223344|12341234)$/i;
const hash = text => createHash('sha256').update(text).digest('hex');
const problem = (code, statusCode = 400, retryAfter) => Object.assign(new Error(code), { code, statusCode, retryAfter });
const isMap = x => !!x && typeof x === 'object' && !Array.isArray(x);

export const passwordProblem = (password, email = '') => {
  if (typeof password !== 'string' || password.length < 8) return 'short_password';
  if (Buffer.byteLength(password) > 72) return 'long_password';
  const own = email.toLowerCase().split('@')[0];
  return COMMON.test(password) || own.length > 3 && password.toLowerCase().replace(/[\d!@#$.]+$/, '') === own.replace(/\d+$/, '') ? 'weak_password' : null;
};

export function createAccounts({ env = process.env, fetcher = fetch, now = Date.now } = {}) {
  const base = env.SUPABASE_URL?.trim().replace(/\/+$/, ''), key = env.SUPABASE_PUBLISHABLE_KEY?.trim(), enabled = Boolean(base && key);
  if (enabled && !/^https:\/\//.test(base) && !/^http:\/\/127\.0\.0\.1:\d+$/.test(base)) throw new Error('SUPABASE_URL must start with https://');
  const secure = env.RENDER === 'true' || env.NODE_ENV === 'production' || !!env.VERCEL;
  const people = new Map(), renewing = new Map(), tries = new Map();
  let options = null, optionsUntil = 0;

  // ---- talking to Supabase
  async function call(path, { method = 'POST', body, token } = {}) {
    let response;
    try {
      response = await fetcher(base + path, { method, signal: AbortSignal.timeout(12000), headers: { apikey: key, 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) }, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
    } catch { throw problem('offline', 503); }
    const value = await response.json().catch(() => null);
    if (response.ok) return value;
    const code = String(value?.error_code || value?.code || value?.error || ''), text = String(value?.msg || value?.message || value?.error_description || '');
    if (response.status === 429) throw problem('slow_down', 429, Number(response.headers.get('retry-after')) || 60);
    if (response.status >= 500) throw problem('offline', 503);
    if (/progress_full/.test(text)) throw problem('progress_full', 413);
    throw Object.assign(problem({ user_already_exists: 'email_exists', email_exists: 'email_exists', invalid_credentials: 'wrong_login', invalid_grant: 'wrong_login', email_not_confirmed: 'confirm_email',
      weak_password: 'weak_password', same_password: 'same_password', email_address_invalid: 'bad_email', validation_failed: 'bad_email', signup_disabled: 'not_ready', email_provider_disabled: 'not_ready', email_address_not_authorized: 'not_ready', 23503: 'has_joins', 23505: 'already_there' }[code] || 'failed', response.status === 401 || response.status === 403 ? 401 : 400), { upstream: response.status });
  }
  // Which ways to sign in are switched on in Supabase. Asked at most every five minutes.
  async function ways() {
    if (options && now() < optionsUntil) return options;
    const s = await call('/auth/v1/settings', { method: 'GET' });
    options = { google: s?.external?.google === true, confirm: s?.mailer_autoconfirm !== true }; optionsUntil = now() + 5 * MINUTE;
    return options;
  }

  // ---- cookies and the session
  const cookies = request => Object.fromEntries((request.headers.cookie || '').split(';').map(c => c.trim().split('=')).filter(p => p.length > 1).map(([n, ...v]) => [n, v.join('=')]));
  const https = request => secure || String(request.headers['x-forwarded-proto'] || '').split(',')[0].trim() === 'https';
  function setCookie(request, response, name, value, age) {
    const line = `${name}=${value}; Path=/api; HttpOnly; SameSite=Lax${age === null ? '' : '; Max-Age=' + age}${https(request) ? '; Secure' : ''}`;
    response.setHeader('Set-Cookie', [...[response.getHeader('Set-Cookie') || []].flat().filter(c => !c.startsWith(name + '=')), line]);
  }
  const forget = (request, response) => { setCookie(request, response, ACCESS, '', 0); setCookie(request, response, REFRESH, '', 0); setCookie(request, response, KEEP, '', 0); };
  const TOKEN = /^[\w.-]{10,4000}$/;
  // "Remember me for 30 days": the cookies stay for 30 days from the sign in. Without it they have no end date, and the browser
  // drops them when it is closed. A renewed session keeps the choice and the end date of the sign in.
  const until = request => { const n = Number(cookies(request)[KEEP]); return Number.isSafeInteger(n) && n > 0 ? Math.min(n, Math.floor(now() / 1000) + DAYS) : 0; };
  function remember(request, response, session, keep) {
    if (!TOKEN.test(session?.access_token || '') || !TOKEN.test(session?.refresh_token || '')) throw problem('failed', 502);
    const time = Math.floor(now() / 1000), end = keep === undefined ? until(request) : keep ? time + DAYS : 0, age = end ? Math.max(0, end - time) : null;
    setCookie(request, response, ACCESS, session.access_token, age); setCookie(request, response, REFRESH, session.refresh_token, age); setCookie(request, response, KEEP, end, age);
  }
  const expiry = token => { try { return Number(JSON.parse(Buffer.from(token.split('.')[1], 'base64url')).exp) * 1000 || 0; } catch { return 0; } };
  // A token that still works, or null. Two requests at the same moment renew only once.
  async function token(request, response, fresh = false) {
    const c = cookies(request);
    if (!fresh && TOKEN.test(c[ACCESS] || '') && expiry(c[ACCESS]) > now() + 20000) return c[ACCESS];
    if (!TOKEN.test(c[REFRESH] || '')) return null;
    const id = hash(c[REFRESH]);
    if (!renewing.has(id)) {
      renewing.set(id, call('/auth/v1/token?grant_type=refresh_token', { body: { refresh_token: c[REFRESH] } }));
      setTimeout(() => renewing.delete(id), 10000).unref?.();
    }
    try { const session = await renewing.get(id); remember(request, response, session); return session.access_token; }
    catch (error) { if (error.statusCode === 503 || error.statusCode === 429) { renewing.delete(id); throw error; } forget(request, response); return null; }
  }
  const person = u => u?.id ? { id: u.id, email: u.email || '', name: String(u.user_metadata?.name || u.user_metadata?.full_name || '').slice(0, 60) } : null;
  // The signed-in learner, or null. Supabase itself checks the token; its answer is kept for one minute.
  async function learner(request, response) {
    if (!enabled) return null;
    for (const fresh of [false, true]) {
      const t = await token(request, response, fresh); if (!t) return null;
      const id = hash(t), known = people.get(id); if (known && known.until > now()) return known.user;
      try {
        const user = person(await call('/auth/v1/user', { method: 'GET', token: t }));
        if (people.size > 2000) people.clear(); people.set(id, { user, until: now() + MINUTE }); return user;
      } catch (error) { if (error.statusCode === 503 || error.statusCode === 429) throw error; }
    }
    forget(request, response); return null;
  }

  // ---- limits against guessing passwords and filling the database
  // On Render the first proxy writes cf-connecting-ip itself. The start of x-forwarded-for can be invented by the visitor, so it never counts.
  // On Vercel x-forwarded-for is written by Vercel, and cf-connecting-ip would be the visitor's own invention.
  const address = request => (secure && (env.VERCEL ? String(request.headers['x-vercel-forwarded-for'] || request.headers['x-forwarded-for'] || '').split(',')[0].trim() : String(request.headers['cf-connecting-ip'] || '').trim() || String(request.headers['x-forwarded-for'] || '').split(',').at(-1).trim())) || request.socket?.remoteAddress || '?';
  function limit(name, most, span) {
    const time = now(); if (tries.size > 5000) for (const [k, list] of tries) if (!list.some(t => time - t < 60 * MINUTE)) tries.delete(k);
    const list = (tries.get(name) || []).filter(t => time - t < span);
    if (list.length >= most) throw problem('slow_down', 429, Math.ceil((list[0] + span - time) / 1000));
    list.push(time); tries.set(name, list);
  }
  const mail = value => { const e = typeof value === 'string' ? value.trim().toLowerCase() : ''; if (e.length > 200 || !EMAIL.test(e)) throw problem('bad_email'); return e; };
  const called = value => { const n = typeof value === 'string' ? value.normalize('NFC').replace(/[\p{C}<>]/gu, '').trim().replace(/\s+/g, ' ') : ''; if (!n || n.length > 60) throw problem('bad_name'); return n; };
  const origin = request => `${https(request) ? 'https' : 'http'}://${request.headers.host}`;
  const inside = value => typeof value === 'string' && /^\/(?![/\\])[\w./?=&%#~-]{0,300}$/.test(value) ? value : '/journey.html';

  const actions = {
    async signup(data, request, response) {
      const email = mail(data.email), name = called(data.name), bad = passwordProblem(data.password, email); if (bad) throw problem(bad);
      limit('up ' + address(request), 20, 60 * MINUTE);
      const session = await call('/auth/v1/signup', { body: { email, password: data.password, data: { name } } });
      if (!session?.access_token) return { confirm: true, email };
      remember(request, response, session, data.keep === true); return { user: person(session.user) };
    },
    async signin(data, request, response) {
      const email = mail(data.email); if (typeof data.password !== 'string' || !data.password || data.password.length > 200) throw problem('wrong_login');
      limit('in ' + address(request), 60, 15 * MINUTE); const name = 'in ' + address(request) + ' ' + email; limit(name, 8, 15 * MINUTE); limit('in ' + email, 40, 60 * MINUTE);   // also when the guesses come from many places
      const session = await call('/auth/v1/token?grant_type=password', { body: { email, password: data.password } });
      tries.delete(name); remember(request, response, session, data.keep === true); return { user: person(session.user) };
    },
    async signout(data, request, response) {
      const t = await token(request, response).catch(() => null); forget(request, response);
      if (t) { people.delete(hash(t)); await call('/auth/v1/logout?scope=local', { token: t }).catch(() => {}); }
      return { user: null };
    },
    // The same answer whether or not the address has an account.
    async forgot(data, request) {
      const email = mail(data.email); limit('mail ' + address(request), 10, 60 * MINUTE); limit('mail ' + email, 3, 15 * MINUTE);
      if (env.ACCOUNT_EMAIL?.trim() !== 'on') throw problem('no_mail', 503);
      await call('/auth/v1/recover?redirect_to=' + encodeURIComponent(origin(request) + '/journey.html?account=password'), { body: { email } }); return { sent: true };
    },
    // From the link in the email (its tokens come along), or while signed in.
    async password(data, request, response) {
      const linked = data.link === undefined ? null : data.link; let t;
      if (linked) { if (!isMap(linked) || !TOKEN.test(linked.access || '') || !TOKEN.test(linked.refresh || '')) throw problem('old_link'); t = linked.access; }
      else t = await token(request, response);
      if (!t) throw problem('signed_out', 401);
      let user; try { user = person(await call('/auth/v1/user', { method: 'GET', token: t })); } catch (e) { throw e.statusCode === 401 || e.statusCode === 400 ? problem(linked ? 'old_link' : 'signed_out', linked ? 400 : 401) : e; }
      const bad = passwordProblem(data.password, user.email); if (bad) throw problem(bad);
      if (!linked) { limit('pass ' + user.id, 8, 15 * MINUTE); try { await call('/auth/v1/token?grant_type=password', { body: { email: user.email, password: String(data.current || '') } }); } catch (e) { throw e.code === 'wrong_login' ? problem('wrong_current') : e; } }
      await call('/auth/v1/user', { method: 'PUT', token: t, body: { password: data.password } });
      await call('/auth/v1/logout?scope=others', { token: t }).catch(() => {});
      if (linked) remember(request, response, { access_token: linked.access, refresh_token: linked.refresh }, data.keep === true);
      return { user };
    },
    async name(data, request, response) {
      const t = await token(request, response); if (!t) throw problem('signed_out', 401);
      const user = person(await call('/auth/v1/user', { method: 'PUT', token: t, body: { data: { name: called(data.name) } } })); people.delete(hash(t)); return { user };
    },
    async sync(data, request, response) {
      const { have, changes } = data;
      if (!isMap(have) || Object.entries(have).some(([k, v]) => !KEY.test(k) || !Number.isSafeInteger(v) || v < 1) || !Array.isArray(changes) || changes.length > 400 ||
        changes.some(c => !isMap(c) || !KEY.test(c.key) || !(c.value === null || typeof c.value === 'string' && Buffer.byteLength(c.value) <= 1000000) || !Number.isSafeInteger(c.version) || c.version < 0)) throw problem('bad_request');
      const ask = t => call('/rest/v1/rpc/sync_progress', { token: t, body: { have, changes: changes.map(({ key, value, version }) => ({ key, value, version })) } });
      let t = await token(request, response); if (!t) throw problem('signed_out', 401);
      // Progress is written only to the account the page believes it belongs to.
      if (JSON.parse(Buffer.from(t.split('.')[1], 'base64url')).sub !== data.id) throw problem('other_account', 409);
      try { return await ask(t); }
      catch (e) { if (e.statusCode !== 401) throw e; t = await token(request, response, true); if (!t) throw problem('signed_out', 401); return ask(t); }
    },
    async delete(data, request, response) {
      const user = await learner(request, response); if (!user) throw problem('signed_out', 401);
      if (typeof data.email !== 'string' || data.email.trim().toLowerCase() !== user.email.toLowerCase()) throw problem('wrong_confirm');
      const t = await token(request, response); await call('/rest/v1/rpc/delete_my_account', { token: t, body: {} }); people.clear(); forget(request, response); return { user: null };
    }
  };

  async function google(request, response, query) {
    const verifier = randomBytes(48).toString('base64url'), back = inside(query.get('back'));
    setCookie(request, response, PKCE, verifier + '.' + Buffer.from(back).toString('base64url') + '.' + (query.get('keep') === '1' ? 1 : 0), 600);
    response.writeHead(302, { 'Cache-Control': 'no-store', Location: base + '/auth/v1/authorize?' + new URLSearchParams({ provider: 'google', redirect_to: origin(request) + '/api/account/callback', code_challenge: createHash('sha256').update(verifier).digest('base64url'), code_challenge_method: 's256' }) }); response.end();
  }
  async function callback(request, response, query) {
    const [verifier, where, keep] = (cookies(request)[PKCE] || '').split('.'), back = inside(where ? Buffer.from(where, 'base64url').toString() : ''); let state = 'failed';
    setCookie(request, response, PKCE, '', 0);
    if (verifier && query.get('code')) try { remember(request, response, await call('/auth/v1/token?grant_type=pkce', { body: { auth_code: query.get('code'), code_verifier: verifier } }), keep === '1'); state = 'welcome'; } catch { /* The page says that it did not work. */ }
    const [path, spot = ''] = back.split('#'); response.writeHead(302, { 'Cache-Control': 'no-store', Location: path + (path.includes('?') ? '&' : '?') + 'account=' + state + (spot ? '#' + spot : '') }); response.end();
  }

  const ours = request => { const from = request.headers.origin; return /^application\/json\b/.test(request.headers['content-type'] || '') && !(from && from.replace(/^https?:\/\//, '') !== request.headers.host); };
  // Handles /api/account and everything below it.
  async function handle(request, response, pathname, { readJson, sendJson }) {
    const action = pathname.slice('/api/account'.length).replace(/^\//, '');
    try {
      if (request.method === 'GET' && action === '') {
        if (!enabled) return sendJson(response, 200, { enabled: false });
        const [user, w] = await Promise.all([learner(request, response), ways()]);
        return sendJson(response, 200, { enabled: true, google: w.google, email: env.ACCOUNT_EMAIL?.trim() === 'on', user, ...(user ? { keep: until(request) > 0 } : {}) });
      }
      if (!enabled) return sendJson(response, 404, { code: 'off' });
      if (request.method === 'GET' && ['google', 'callback'].includes(action)) return await (action === 'google' ? google : callback)(request, response, new URL(request.url, 'http://127.0.0.1').searchParams);
      if (request.method !== 'POST' || !Object.hasOwn(actions, action)) return sendJson(response, 404, { code: 'not_found' });
      // Only our own pages may act for a signed-in learner.
      if (!ours(request)) return sendJson(response, 403, { code: 'forbidden' });
      const data = await readJson(request, action === 'sync' ? SYNC_BODY : 16384); if (!isMap(data)) throw problem('bad_request');
      sendJson(response, 200, await actions[action](data, request, response));
    } catch (error) {
      if (!error.code && !error.statusCode) console.error('account ' + action + ' failed: ' + error.name);   // never the learner's data
      if (error.retryAfter) response.setHeader('Retry-After', String(error.retryAfter));
      sendJson(response, error.statusCode || 500, { code: typeof error.code === 'string' && /^[a-z_]+$/.test(error.code) ? error.code : error.statusCode === 413 ? 'progress_full' : 'failed', ...(error.retryAfter ? { wait: error.retryAfter } : {}) });
    }
  }
  // For the AI routes: true when the request may go on. Otherwise the answer has been sent.
  async function allow(request, response, sendJson) {
    if (!enabled) return true;
    // If Supabase cannot be reached (a free project pauses after a quiet week), the tutor still works; the AI limits stay in force.
    try { if (await learner(request, response)) return true; await ways(); } catch { return true; }
    sendJson(response, 401, { error: 'Please sign in to use the AI tutor.', signIn: true }); return false;
  }
  return { enabled, handle, allow, learner, token, call, ours };
}
