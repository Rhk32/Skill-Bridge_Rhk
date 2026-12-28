// Counts what job adverts ask for, and knows what the learner has already shown in SkillBridge. No AI, no network.
// A state is one of: proven, some, lab, wrong, none, untested.
const JobMatch = (() => {
    const Skills = typeof module !== 'undefined' ? require('./careers/job-skills.js') : JobSkills;
    const DAY = 86400000;
    const RECENT_DAYS = 180;
    const ORDER = ['wrong', 'none', 'some', 'lab', 'proven', 'untested'];
    // evidence: Map from CareerJourney.skillEvidence. passed: lesson ids with a passed check. labTexts: text of modules whose labs are all solved.
    function proof({ evidence = new Map(), resources = {}, passed = new Set(), labTexts = [] } = {}) {
        return id => {
            const skill = Skills.byId.get(id);
            if (!skill || skill.untested) return 'untested';
            const seen = skill.registry ? evidence.get(skill.registry) : null;
            if (seen?.state === 'gap') return 'wrong';
            if (seen?.state === 'strength') return 'proven';
            if (seen?.state === 'partial' || skill.registry && passed.has(resources[skill.registry]?.lessonId)) return 'some';
            return labTexts.some(text => Skills.detect(text).includes(id)) ? 'lab' : 'none';
        };
    }
    const dateOf = a => Date.parse(a.posted || a.collectedAt);
    function validate(data) {
        const text = (v, max = 200) => typeof v === 'string' && v.trim() && v.length <= max, day = v => v === null || /^\d{4}-\d\d-\d\d$/.test(v) && Number.isFinite(Date.parse(v));
        if (data?.version !== 1 || !Array.isArray(data.adverts) || data.adverts.length > 500) throw Error('Invalid job adverts file.');
        const ids = new Set();
        for (const a of data.adverts) {
            const url = new URL(a.url);
            if (!text(a.id) || ids.has(a.id) || !['title', 'employer', 'city', 'experience', 'via'].every(k => text(a[k])) || url.protocol !== 'https:' || !Array.isArray(a.sectors) || !a.sectors.length ||
                !['entry', 'mid', 'senior'].includes(a.level) || !['open', 'closed', 'unknown'].includes(a.status) || !['pending', 'reviewed'].includes(a.review) || !['BD', 'US', 'global'].includes(a.market) ||
                !day(a.posted) || !day(a.deadline) || a.collectedAt === null || !day(a.collectedAt) || !Array.isArray(a.must) || !Array.isArray(a.nice) || [...a.must, ...a.nice].some(s => !Skills.byId.has(s))) throw Error('Invalid job advert: ' + a?.id);
            ids.add(a.id);
        }
        return data.adverts;
    }
    // The reviewed Software Engineer records (industry-evidence.v1.json) in the same shape as the other saved adverts.
    function fromEvidence(records) {
        const level = { entry: 'entry', experienced: 'mid', all: 'mid' };
        const ids = (r, kind) => [...new Set(r.skills.filter(s => (s.requirement === 'preferred') === (kind === 'nice')).map(s => s.id === 'infrastructure.github-actions' ? 'cicd' : Skills.fromRegistry(s.id)?.id).filter(Boolean))];
        return records.filter(r => r.kind === 'posting').map(r => ({ id: r.id, sectors: [r.role], title: r.sourceTitle, employer: r.sourceOrganization, city: '', market: r.market, level: level[r.seniority], experience: '',
            posted: r.publishedAt?.slice(0, 10) || null, deadline: null, status: 'unknown', via: '', url: r.sourceUrl, collectedAt: r.collectedAt.slice(0, 10), review: r.reviewStatus === 'source-checked' ? 'reviewed' : 'pending',
            must: ids(r, 'must'), nice: ids(r, 'nice'), note: r.reviewNote, permission: r.permission }));
    }
    function select(adverts, { sector, market, level = 'all', now = Date.now() }) {
        const all = adverts.filter(a => a.sectors.includes(sector) && a.market === market && (level === 'all' || (level === 'entry') === (a.level === 'entry')));
        const recent = all.filter(a => dateOf(a) <= now + DAY && now - dateOf(a) <= RECENT_DAYS * DAY);
        return { recent, old: all.length - recent.length };
    }
    // How often each testable skill is asked for, with the learner's own state next to it.
    function demand(adverts, stateOf) {
        const count = new Map(), needed = new Map();
        for (const a of adverts) for (const id of new Set([...a.must, ...a.nice])) { count.set(id, (count.get(id) || 0) + 1); if (a.must.includes(id)) needed.set(id, (needed.get(id) || 0) + 1); }
        return [...count].map(([id, n]) => ({ id, count: n, total: adverts.length, state: stateOf(id) })).filter(r => r.state !== 'untested')
            .sort((a, b) => b.count - a.count || (needed.get(b.id) || 0) - (needed.get(a.id) || 0) || ORDER.indexOf(a.state) - ORDER.indexOf(b.state));
    }
    return { RECENT_DAYS, proof, validate, fromEvidence, select, demand };
})();
if (typeof module !== 'undefined') module.exports = JobMatch;
