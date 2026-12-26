// Live remote jobs from the public Himalayas job API (https://himalayas.app/api). Free, no key needed, no AI call.
// Their rules, kept here: show Himalayas as the source, use applicationLink unchanged, cache, stay inside the limits,
// drop expired jobs. Only a field and a country are sent. Nothing about the learner ever leaves the server.
import JobSkills from '../prototype/careers/job-skills.js';

const ENDPOINT = 'https://himalayas.app/jobs/api/search';
export const LIVE_MARKETS = { BD: { country: 'BD' }, US: { country: 'US', exclude_worldwide: 'true' }, global: { worldwide: 'true' } };
// [search words, words the title must contain]. The search is loose, so the title is checked again here.
export const LIVE_SECTORS = {
    'software-engineer': ['software engineer', /engineer|developer|programmer/i],
    frontend: ['frontend developer', /front.?end|react|vue|angular|web developer/i],
    backend: ['backend developer', /back.?end|api|java|python|php|laravel|node|golang/i],
    fullstack: ['full stack developer', /full.?stack/i],
    mobile: ['mobile developer', /mobile|android|ios|flutter|react native/i],
    game: ['game developer', /game|unity|unreal/i],
    qa: ['qa engineer', /\bqa\b|quality|test/i],
    blockchain: ['blockchain developer', /blockchain|smart contract|solidity|web3|crypto|defi/i],
    'data-science': ['data analyst', /data (?:scien|analy)|analytics|\bbi\b/i],
    'data-engineering': ['data engineer', /data engineer|etl|data platform|analytics engineer/i],
    'ai-ml': ['machine learning engineer', /machine learning|\bml\b|\bai\b|deep learning|computer vision|nlp/i],
    'llm-engineering': ['llm engineer', /llm|\bai\b|genai|generative|prompt/i],
    'ai-automation': ['automation specialist', /automation|\bai\b|n8n|zapier/i],
    'web-pentesting': ['penetration tester', /penetration|pentest|application security|appsec|offensive|bug bounty|red team/i],
    cybersecurity: ['security engineer', /security|cyber/i],
    'soc-forensics': ['security analyst', /\bsoc\b|security (?:analyst|operations)|incident|forensic|threat/i],
    cloud: ['devops engineer', /devops|cloud|\bsre\b|reliability|platform engineer|infrastructure/i],
    networking: ['network engineer', /network|system administrator|sysadmin|systems? engineer|\bnoc\b/i],
    database: ['database administrator', /database|\bdba\b|sql/i],
    embedded: ['embedded engineer', /embedded|firmware|\biot\b|robotic|hardware/i],
    'ui-ux': ['ui ux designer', /\bui\b|\bux\b|product design/i],
    'graphic-design': ['graphic designer', /graphic|visual design|brand design/i],
    'video-editing': ['video editor', /video|motion/i],
    'digital-marketing': ['digital marketing', /marketing|\bseo\b|growth|social media|ppc|paid/i],
    product: ['business analyst', /product (?:manager|owner|analyst)|project manager|business analyst|scrum/i]
};
const HOUR = 3600000;
const SENIOR = /\b(?:senior|sr\.?|staff|principal|lead|head|director|manager|architect|vp|chief)\b/i;
const JUNIOR = /\b(?:junior|jr\.?|intern(?:ship)?|entry|graduate|trainee|associate)\b/i;
const plain = html => String(html || '').replace(/<(?:script|style)[\s\S]*?<\/(?:script|style)>/gi, ' ').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#0?39;|&rsquo;/g, "'").replace(/\s+/g, ' ').trim();
const text = (v, max) => typeof v === 'string' ? plain(v).slice(0, max) : '';
const time = v => { const n = typeof v === 'string' && !/^\d+$/.test(v) ? Date.parse(v) : Number(v) * (Number(v) < 1e11 ? 1000 : 1); return Number.isFinite(n) && n > 0 ? n : null; };
const webLink = v => { try { const u = new URL(v); return u.protocol === 'https:' && !u.username && !u.password ? v : null; } catch { return null; } };
const names = list => (Array.isArray(list) ? list : []).map(x => typeof x === 'string' ? x : x?.name).filter(x => typeof x === 'string').map(x => x.slice(0, 60)).slice(0, 80);

// The feed gives its own level, but some senior titles carry a junior label, so the title is checked first.
function levelOf(title, given, entrySearch) {
    if (SENIOR.test(title)) return 'senior';
    if (entrySearch || JUNIOR.test(title) || given.includes('Entry-level')) return 'entry';
    return given.length && given.every(x => /senior|manager|director|executive/i.test(x)) ? 'senior' : 'mid';
}

export function cleanJob(raw, now, entrySearch = false) {
    const title = text(raw?.title, 140), company = text(raw?.companyName, 100), url = webLink(raw?.applicationLink), posted = time(raw?.pubDate), expires = time(raw?.expiryDate);
    if (!title || !company || !url || !posted || posted > now + 24 * HOUR || expires && expires <= now) return null;
    const body = plain(raw.description).slice(0, 60000), low = Number(raw.minSalary), high = Number(raw.maxSalary);
    return { title, company, url, posted: new Date(posted).toISOString(), expires: expires ? new Date(expires).toISOString() : null,
        type: text(raw.employmentType, 40), places: names(raw.locationRestrictions).slice(0, 6), placeCount: names(raw.locationRestrictions).length,
        level: levelOf(title, names(raw.seniority), entrySearch),
        // Some adverts give a monthly figure marked as yearly. A yearly figure this low is left out, not guessed at.
        salary: low > 0 && high >= low && !(raw.salaryPeriod === 'annual' && high < 12000) ? { low, high, currency: text(raw.currency, 5), period: text(raw.salaryPeriod, 20) } : null,
        skills: JobSkills.detect(title + ' . ' + body) };
}

export function createLiveJobs({ request = (...args) => fetch(...args), now = Date.now, env = process.env, maxPerHour = 40 } = {}) {
    const cache = new Map(), running = new Map();
    let calls = [], pausedUntil = 0;
    async function ask(params) {
        calls = calls.filter(at => now() - at < HOUR);
        if (now() < pausedUntil || calls.length >= maxPerHour) throw Error('Live feed limit');
        calls.push(now());
        const key = env.HIMALAYAS_API_KEY?.trim();
        const response = await request(ENDPOINT + '?' + new URLSearchParams(params), { headers: { Accept: 'application/json', ...(key ? { Authorization: 'Bearer ' + key } : {}) }, signal: AbortSignal.timeout(9000) });
        if (response.status === 429) pausedUntil = now() + Math.min(Math.max(Number(response.headers.get('retry-after')) || 600, 60), 3600) * 1000;
        if (!response.ok) throw Error('Live feed status ' + response.status);
        const body = await response.json();
        if (!Array.isArray(body?.jobs)) throw Error('Live feed shape');
        return body.jobs;
    }
    async function load(sector, market) {
        const [q, wanted] = LIVE_SECTORS[sector], base = { q, ...LIVE_MARKETS[market], sort: 'recent' };
        // Beginner jobs first, because most learners here are beginners; then every level.
        const found = [], seen = new Set();
        for (const entry of [true, false]) {
            let batch;
            try { batch = await ask(entry ? { ...base, seniority: 'Entry-level' } : base); } catch (error) { if (found.length) break; throw error; }
            for (const raw of batch) {
                const job = cleanJob(raw, now(), entry);
                if (job && wanted.test(job.title) && !seen.has(job.url)) { seen.add(job.url); found.push(job); }
            }
        }
        const rank = { entry: 0, mid: 1, senior: 2 };
        // At most two adverts from one company, because some post the same job for every city.
        const perCompany = {};
        return found.sort((a, b) => rank[a.level] - rank[b.level] || b.posted.localeCompare(a.posted)).filter(j => (perCompany[j.company] = (perCompany[j.company] || 0) + 1) <= 2).slice(0, 12);
    }
    const view = (hit, stale) => ({ source: { name: 'Himalayas', url: 'https://himalayas.app' }, checkedAt: new Date(hit.at).toISOString(), stale, jobs: hit.jobs.filter(j => !j.expires || Date.parse(j.expires) > now()) });
    return async function liveJobs(sector, market) {
        if (!Object.hasOwn(LIVE_SECTORS, sector) || !Object.hasOwn(LIVE_MARKETS, market)) throw Object.assign(Error('Choose a listed field and market.'), { statusCode: 400 });
        const id = sector + '|' + market, hit = cache.get(id);
        if (hit && now() - hit.at < HOUR) return view(hit, false);
        if (!running.has(id)) running.set(id, load(sector, market).then(jobs => { const next = { jobs, at: now() }; cache.set(id, next); return next; }).finally(() => running.delete(id)));
        try { return view(await running.get(id), false); }
        catch {
            // An older answer (up to a day) is still useful when it is labelled with its age. Nothing is ever made up.
            if (hit && now() - hit.at < 24 * HOUR) return view(hit, true);
            throw Object.assign(Error('The live job feed did not answer. Please try again later.'), { statusCode: 503 });
        }
    };
}
