// Partner courses. Learners get the live courses of a career; the owner gets the admin side: courses, joins and the 7% share.
// Who is an admin is a row in the table admins (tools/db/partners.sql). The database checks it again for every row it gives or takes,
// so a mistake here could not open the admin side to a learner.
import { share, total, SHARE_PERCENT } from './partner-share.mjs';

const SECTOR = /^[a-z0-9-]{2,40}$/, ID = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/, MONTH = /^20\d\d-(?:0[1-9]|1[0-2])$/, KEEP = 60000;
const problem = (code, statusCode = 400) => Object.assign(new Error(code), { code, statusCode });
const isMap = x => !!x && typeof x === 'object' && !Array.isArray(x);
const whole = (value, low, high) => { if (!Number.isSafeInteger(value) || value < low || value > high) throw problem('bad_numbers'); return value; };
const words = (value, low, high) => { const s = typeof value === 'string' ? value.normalize('NFC').replace(/[\p{C}<>]/gu, '').trim().replace(/\s+/g, ' ') : ''; if (s.length < low || s.length > high) throw problem('bad_words'); return s; };
const address = value => { try { const u = new URL(value); if (u.protocol === 'https:' && !u.username && !u.password && u.href.length <= 500) return u.href; } catch { /* said below */ } throw problem('bad_link'); };
const known = (value, rule) => { if (typeof value !== 'string' || !rule.test(value)) throw problem('bad_request'); return value; };

export function createPartners(accounts, { now = Date.now } = {}) {
  const kept = new Map(), rest = (path, options) => accounts.call('/rest/v1/' + path, options);

  // What a learner sees: no share, no sums, nothing that is not live.
  async function live(sector) {
    if (!accounts.enabled) return [];
    const old = kept.get(sector); if (old && old.until > now()) return old.list;
    const rows = await rest('partner_courses?select=id,level,platform,title,url,price,discount,code&live=is.true&sector=eq.' + sector + '&order=level,price&limit=60', { method: 'GET' });
    const list = rows.map(r => ({ ...r, pay: share(r).paid })); if (kept.size > 100) kept.clear(); kept.set(sector, { list, until: now() + KEEP }); return list;
  }
  const isAdmin = async token => (await rest('admins?select=user_id&limit=1', { method: 'GET', token })).length === 1;

  const actions = {
    // The calculator of the admin page.
    estimate: data => share({ price: data.price, discount: data.discount, students: data.students }),
    async add(data, token) {
      if (typeof data.code !== 'string' || !/^[A-Z0-9-]{3,24}$/.test(data.code.trim().toUpperCase())) throw problem('bad_code');
      const course = { sector: known(data.sector, SECTOR), level: whole(data.level, 1, 3), platform: words(data.platform, 2, 60), title: words(data.title, 3, 140), url: address(data.url), price: whole(data.price, 1, 1000000), discount: whole(data.discount, 0, 90), code: data.code.trim().toUpperCase() };
      await rest('partner_courses', { token, body: course });
    },
    async show(data, token) { if (typeof data.live !== 'boolean') throw problem('bad_request'); await rest('partner_courses?id=eq.' + known(data.id, ID), { method: 'PATCH', token, body: { live: data.live } }); },
    async remove(data, token) { await rest('partner_courses?id=eq.' + known(data.id, ID), { method: 'DELETE', token }); },
    async join(data, token) {
      const id = known(data.course, ID), month = known(data.month, MONTH) + '-01', students = whole(data.students, 1, 100000);
      const [course] = await rest('partner_courses?select=price,discount&id=eq.' + id, { method: 'GET', token }); if (!course) throw problem('bad_request');
      await rest('partner_joins', { token, body: { course_id: id, month, students, price: course.price, discount: course.discount } });
    },
    async unjoin(data, token) { await rest('partner_joins?id=eq.' + known(data.id, ID), { method: 'DELETE', token }); }
  };
  async function everything(token) {
    const [courses, joins] = await Promise.all([rest('partner_courses?select=*&order=created_at.desc&limit=1000', { method: 'GET', token }), rest('partner_joins?select=*&order=month.desc,created_at.desc&limit=1000', { method: 'GET', token })]);
    const rows = joins.map(j => ({ id: j.id, course: j.course_id, month: j.month.slice(0, 7), ...share(j) }));
    return { percent: SHARE_PERCENT, courses: courses.map(c => ({ ...c, one: share(c) })), joins: rows, total: total(rows) };
  }

  // GET /api/partners?career=<id> for everybody. GET /api/admin/me, GET /api/admin and POST /api/admin/<action> for the owner.
  async function handle(request, response, pathname, { readJson, sendJson }) {
    try {
      if (pathname === '/api/partners') {
        if (request.method !== 'GET') throw problem('not_found', 404);
        return sendJson(response, 200, { courses: await live(known(new URL(request.url, 'http://127.0.0.1').searchParams.get('career'), SECTOR)) });
      }
      const action = pathname.slice('/api/admin'.length).replace(/^\//, ''), user = await accounts.learner(request, response), token = user && await accounts.token(request, response);
      if (action === 'me' && request.method === 'GET') return sendJson(response, 200, { signedIn: !!token, admin: !!token && await isAdmin(token) });
      if (!token) throw problem('signed_out', 401); if (!await isAdmin(token)) throw problem('not_admin', 403);
      if (request.method === 'GET' && action === '') return sendJson(response, 200, await everything(token));
      if (request.method !== 'POST' || !Object.hasOwn(actions, action)) throw problem('not_found', 404); if (!accounts.ours(request)) throw problem('forbidden', 403);
      const data = await readJson(request); if (!isMap(data)) throw problem('bad_request');
      const answer = await actions[action](data, token); if (action === 'estimate') return sendJson(response, 200, answer);
      kept.clear(); sendJson(response, 200, await everything(token));
    } catch (error) {
      if (!error.code && !error.statusCode) console.error('partners failed: ' + error.name);
      if (error.retryAfter) response.setHeader('Retry-After', String(error.retryAfter));
      sendJson(response, error.statusCode || 500, { code: typeof error.code === 'string' && /^[a-z_]+$/.test(error.code) ? error.code : 'failed' });
    }
  }
  return { handle };
}
