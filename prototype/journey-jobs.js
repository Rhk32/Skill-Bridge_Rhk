// journey.html#industry: which skills real adverts of a field ask for most, where to learn each one, and jobs that are open now.
// journey.js calls JobsPage.render(ui) on every paint. Counting lives in job-match.js, colours and learning links in job-skills.js.
const JobsPage = (() => {
    const KEY = 'skillbridge.jobs.sector', LIVE_FOR = 3600000;
    const LEVELS = { entry: ['Beginner', 'নতুনদের জন্য'], mid: ['Some experience', 'কিছু অভিজ্ঞতা'], senior: ['Senior', 'সিনিয়র'] };
    let sector = null, level = 'all', adverts = null, failed = false, fillLive = null, allLive = false;
    // Tools that only make sense once you can build something.
    const LATER = new Set(['cicd', 'docker', 'kubernetes', 'cloud', 'iac', 'mlops', 'monitoring']);
    const live = new Map(), tried = new Set();
    const fits = id => typeof SECTORS !== 'undefined' && SECTORS.some(s => s.id === id);
    const day = (value, lang) => new Date(value).toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    function age(value, t) {
        const minutes = Math.max(0, Math.floor((Date.now() - Date.parse(value)) / 60000)), n = ImpactReview.bnDigits;
        if (minutes < 1) return t('just now', 'এইমাত্র');
        if (minutes < 60) return t(minutes + ' min ago', n(minutes) + ' মিনিট আগে');
        if (minutes < 1440) { const h = Math.floor(minutes / 60); return t(h + (h === 1 ? ' hour ago' : ' hours ago'), n(h) + ' ঘণ্টা আগে'); }
        const d = Math.floor(minutes / 1440); return t(d + (d === 1 ? ' day ago' : ' days ago'), n(d) + ' দিন আগে');
    }
    function chosen(profile) {
        if (sector && fits(sector)) return sector;
        let saved = null; try { saved = sessionStorage.getItem(KEY); } catch { /* The choice is only a convenience. */ }
        return sector = fits(saved) ? saved : fits(profile.goal) ? profile.goal : 'software-engineer';
    }
    function getAdverts(ui) {
        if (adverts || getAdverts.busy) return;
        getAdverts.busy = true;
        fetch('/data/job-adverts.v1.json').then(r => { if (!r.ok) throw Error(); return r.json(); }).then(d => { adverts = JobMatch.validate(d); }).catch(() => { failed = true; adverts = []; }).finally(() => { getAdverts.busy = false; if (location.hash === '#industry') ui.rerender(); });
    }
    function proofFor(ui, id) {
        const d = ui.learningData(), evidence = CareerJourney.skillEvidence(d.adaptive.at(-1) || CppAssessment.latestBaseline(d.fixed), d.evidence?.lessons.cpp_basics?.challenges || {});
        const passed = new Set(Object.entries(d.lessons).filter(([, r]) => r.studiedAt && r.check?.passed).map(([k]) => k)), labTexts = [];
        let done = {}; try { done = SkillSectors.progress().labs; } catch { /* Unreadable lab progress is kept and simply not counted. */ }
        for (const s of related(id)) for (const m of SkillSectors.loaded[s]?.modules || []) if (m.labs?.length && m.labs.every(l => done[s + '/' + l])) labTexts.push(moduleText(m));
        return JobMatch.proof({ evidence, resources: SkillRegistry.resources, passed, labTexts });
    }
    // Software Engineer has no module file of its own, so web and database skills are taught by these two sectors.
    const related = id => id === 'software-engineer' ? ['backend', 'frontend'] : [id];
    const moduleText = m => [m.title[0], ...m.done.map(x => x[0]), ...m.concepts.map(c => c.name[0] + ' ' + c.text[0])].join(' . ');
    // Where to learn a skill: its own lesson, the module that teaches it, or the makers' free guide.
    function learnLink(id) {
        const lesson = SkillRegistry.resources[JobSkills.byId.get(id).registry];
        return lesson ? 'cpp-lesson.html?skill=' + lesson.lessonId : JobSkills.MODULE[id] ? 'sectors.html#' + JobSkills.MODULE[id] : JobSkills.GUIDE[id] || null;
    }
    const nameOf = (ui, id) => ui.t(...JobSkills.byId.get(id).name), knows = state => ['proven', 'some', 'lab'].includes(state);
    // One skill: its colour says what kind it is, a tick says that the learner has shown it here, a press opens the lesson.
    function skillChip(ui, id, state, parent) {
        const href = learnLink(id), a = href ? ui.link('', href, parent) : ui.node('span', undefined, parent), out = href?.startsWith('https:'); a.className = 'skill-chip skill-' + JobSkills.kindOf(id);
        if (knows(state)) { ui.node('span', '✓ ', a).setAttribute('aria-hidden', 'true'); a.title = ui.t('You have shown this in SkillBridge', 'এটি আপনি SkillBridge-এ করে দেখিয়েছেন'); }
        a.append(nameOf(ui, id)); if (out) { a.target = '_blank'; a.rel = 'noopener noreferrer'; a.append(' ↗'); a.title = ui.t('Opens the free official guide', 'ফ্রি অফিসিয়াল গাইড খুলবে'); }
        return a;
    }
    function legend(ui, ids, parent) {
        const kinds = Object.keys(JobSkills.KINDS).filter(k => ids.some(id => JobSkills.kindOf(id) === k)); if (kinds.length < 2) return;
        const ul = ui.node('ul', undefined, parent); ul.className = 'skill-legend'; ul.setAttribute('aria-label', ui.t('What the colours mean', 'কোন রঙে কী বোঝায়'));
        for (const k of kinds) { const li = ui.node('li', undefined, ul), dot = ui.node('i', undefined, li); dot.className = 'skill-' + k; li.append(ui.t(...JobSkills.KINDS[k])); }
    }

    function controls(ui, id) {
        const { t, profile } = ui, card = ui.headingSection(t('Choose the jobs to look at', 'কোন চাকরি দেখতে চান, বেছে নিন')), grid = ui.node('div', undefined, card);
        card.classList.add('preferences-card'); grid.className = 'preferences-grid';
        ui.selectControl(t('Field', 'কাজের ধরন'), SECTORS.map(s => [s.id, t(...s.name)]), id, v => { sector = v; try { sessionStorage.setItem(KEY, v); } catch { /* Kept for this page only. */ } ui.rerender(); }, grid).id = 'jobs-sector';
        ui.selectControl(t('Where', 'কোথায়'), [['BD', t('Bangladesh', 'বাংলাদেশ')], ['US', t('United States', 'যুক্তরাষ্ট্র')], ['global', t('Other countries', 'অন্য দেশ')]], profile.market, v => { ui.save({ market: v }); ui.rerender(); }, grid).id = 'jobs-market';
        ui.selectControl(t('Level', 'লেভেল'), [['all', t('All levels', 'সব লেভেল')], ['entry', t('Beginner only', 'শুধু নতুনদের জন্য')]], level, v => { level = v; ui.rerender(); }, grid).id = 'jobs-level';
    }
    function demandChart(ui, id, recent, old, stateOf) {
        const { t } = ui, n = ImpactReview.bnDigits, rows = JobMatch.demand(recent, stateOf).slice(0, 10), card = ui.headingSection(t('Skills employers ask for most', 'চাকরিতে যেসব দক্ষতা সবচেয়ে বেশি চায়')); card.id = 'jobs-demand';
        if (!rows.length) { ui.node('p', t('We have no recent advert for this choice, so we will not guess. Look at the open jobs below, or choose another field or country.', 'আপনি যা বেছে নিয়েছেন, তার জন্য নতুন কোনো বিজ্ঞাপন আমাদের কাছে নেই। তাই আন্দাজে কিছু বলছি না। নিচের চাকরিগুলো দেখুন, অথবা অন্য কাজ বা দেশ বেছে নিন।'), card); return; }
        const total = recent.length, few = total < 3;
        ui.node('p', few ? t(`We found only ${total} advert${total === 1 ? '' : 's'} here, so read this as an example. Press a skill to learn it.`, `এখানে মাত্র ${n(total)}টি বিজ্ঞাপন পেয়েছি, তাই এটিকে উদাহরণ হিসেবে দেখুন। কোনো দক্ষতা শিখতে চাইলে তার নামে চাপ দিন।`)
            : t(`We read ${total} real job adverts and counted. The skills at the top are worth learning first. Press a skill to learn it.`, `আমরা ${n(total)}টি আসল চাকরির বিজ্ঞাপন পড়ে গুনে দেখেছি। ওপরের দক্ষতাগুলো আগে শিখলে সবচেয়ে বেশি কাজে লাগবে। শিখতে চাইলে নামে চাপ দিন।`), card);
        const open = rows.filter(r => !knows(r.state)), first = open.find(r => !LATER.has(r.id)) || open[0], href = first && learnLink(first.id);
        if (href) { const p = ui.node('p', undefined, card), b = ui.link(t(`Start with ${nameOf(ui, first.id)}`, `${nameOf(ui, first.id)} দিয়ে শুরু করুন`), href, p); b.id = 'jobs-start'; b.className = 'button button-primary'; if (href.startsWith('https:')) { b.target = '_blank'; b.rel = 'noopener noreferrer'; } }
        legend(ui, rows.map(r => r.id), card);
        const list = ui.node('ol', undefined, card); list.className = 'demand';
        for (const r of rows) {
            const li = ui.node('li', undefined, list); skillChip(ui, r.id, r.state, li);
            const track = ui.node('span', undefined, li); track.className = 'bar-track'; track.setAttribute('aria-hidden', 'true'); const bar = ui.node('span', undefined, track); bar.className = 'bar-fill'; bar.style.width = Math.round(r.count / r.total * 100) + '%';
            ui.node('span', t(`${r.count} of ${r.total} adverts`, `${n(r.total)}টির মধ্যে ${n(r.count)}টি`), li).className = 'bar-value';
        }
        if (rows.some(r => knows(r.state))) ui.node('p', t('✓ You have already shown this skill in SkillBridge.', '✓ চিহ্ন মানে এই দক্ষতা আপনি SkillBridge-এ করে দেখিয়েছেন।'), card).className = 'muted';
        sources(ui, id, recent, old, card);
    }
    // Where the numbers come from: closed, for whoever wants to check.
    function sources(ui, id, recent, old, parent) {
        const { t, lang } = ui, n = ImpactReview.bnDigits, total = recent.length, d = ui.node('details', undefined, parent); d.id = 'jobs-sources'; d.className = 'job-sources';
        ui.node('summary', total === 1 ? t('See the advert we counted', 'যে বিজ্ঞাপনটি গুনেছি, দেখুন') : t(`See the ${total} adverts we counted`, `যে ${n(total)}টি বিজ্ঞাপন গুনেছি, দেখুন`), d);
        const checked = recent.filter(a => a.review === 'reviewed').length, read = recent.map(a => a.collectedAt).sort().at(-1);
        ui.node('p', t(`Read on ${day(read, lang)}. ${checked === total ? 'The project lead checked them.' : checked ? `The project lead checked ${checked}. AI read the others, no person has checked them yet, and they are not used in your skill-gap analysis.` : 'AI read them, no person has checked them yet, and they are not used in your skill-gap analysis.'}${old ? ` ${old} older than 6 months left out.` : ''} This is a small sample, and some of these jobs are closed by now.`,
            `শেষবার পড়া হয়েছে ${day(read, lang)}। ${checked === total ? 'আমাদের প্রজেক্ট লিড এগুলো মিলিয়ে দেখেছেন।' : checked ? `আমাদের প্রজেক্ট লিড ${n(checked)}টি মিলিয়ে দেখেছেন। বাকিগুলো AI পড়েছে, কোনো মানুষ এখনো দেখেননি। তাই “কী শেখা বাকি” হিসাবে সেগুলো ধরা হয় না।` : 'এগুলো AI পড়েছে, কোনো মানুষ এখনো মিলিয়ে দেখেননি। তাই “কী শেখা বাকি” হিসাবে এগুলো ধরা হয় না।'}${old ? ` ৬ মাসের বেশি পুরোনো ${n(old)}টি বাদ দেওয়া হয়েছে।` : ''} বিজ্ঞাপন সংখ্যায় অল্প, আর এর কয়েকটিতে এখন আর আবেদন করা যায় না।`), d);
        const ul = ui.node('ul', undefined, d); for (const a of recent) { const li = ui.node('li', undefined, ul), go = ui.link(a.title, a.url, li); go.target = '_blank'; go.rel = 'noopener noreferrer'; li.append(' · ' + [a.employer, a.via && a.via !== 'employer page' ? a.via : '', a.posted ? day(a.posted, lang) : ''].filter(Boolean).join(' · ')); }
        for (const text of new Set(recent.map(a => a.permission).filter(Boolean))) ui.node('p', text, d).className = 'muted';
        occupation(ui, id, d);
    }

    // Live jobs come from our own server, which asks the public feed. A failure is shown as a failure.
    function liveSection(ui, id, stateOf) {
        const { t, lang, profile } = ui, n = ImpactReview.bnDigits, market = profile.market, key = id + '|' + market;
        const card = ui.headingSection(t('Remote jobs open now', 'ঘরে বসে করার যেসব চাকরি এখন খোলা')); card.id = 'jobs-live'; const box = ui.node('div', undefined, card); box.setAttribute('aria-live', 'polite');
        const paint = () => {
            if (!box.isConnected) return; box.replaceChildren(); const hit = live.get(key);
            if (!hit || hit.pending) { ui.node('p', t('Asking the live feed…', 'এখনকার চাকরিগুলো আনা হচ্ছে…'), box); return; }
            if (hit.error) { ui.node('p', t('The live feed did not answer. We show nothing instead of old or made-up jobs.', 'এখন চাকরির তালিকা আনা গেল না। পুরোনো বা বানানো চাকরি দেখানোর চেয়ে কিছু না দেখানোই ভালো মনে করেছি।'), box); ui.button(t('Try again', 'আবার চেষ্টা করুন'), () => { live.delete(key); load(); }, box); return; }
            const p = ui.node('p', t(`Checked ${age(hit.data.checkedAt, t)}${hit.data.stale ? ' (the feed is not answering now)' : ''}. Source: `, `দেখা হয়েছে ${age(hit.data.checkedAt, t)}${hit.data.stale ? ' (এখন নতুন তালিকা আনা যাচ্ছে না)' : ''}। কোথা থেকে: `), box); p.className = 'support-label'; const src = ui.link('Himalayas', 'https://himalayas.app', p); src.rel = 'noopener noreferrer';
            const all = hit.data.jobs, jobs = all.filter(j => level === 'all' || j.level === 'entry');
            if (!jobs.length) { ui.node('p', t('No matching live job right now. That is a real answer: this field has few open remote jobs for this choice.', 'আপনি যা বেছে নিয়েছেন, তার সঙ্গে মেলে এমন চাকরি এখন নেই। এটিও একটি সত্যি তথ্য: ঘরে বসে করার এমন চাকরি এখন কমই আছে।'), box); return; }
            const seniors = all.filter(j => j.level === 'senior').length; if (level === 'all' && seniors * 2 > all.length) ui.node('p', t(`${seniors} of these ${all.length} want senior people. Remote jobs are hard for beginners, because you compete with the whole world.`, `এই ${n(all.length)}টির মধ্যে ${n(seniors)}টিতে অনেক অভিজ্ঞ মানুষ চায়। ঘরে বসে করার চাকরি নতুনদের জন্য কঠিন, কারণ সারা পৃথিবীর মানুষের সঙ্গে প্রতিযোগিতা করতে হয়।`), box);
            legend(ui, jobs.flatMap(j => j.skills), box);
            const list = ui.node('div', undefined, box); list.className = 'job-list';
            for (const j of allLive ? jobs : jobs.slice(0, 6)) {
                const a = ui.node('article', undefined, list); a.className = 'job-card'; ui.node('h3', j.title, a);
                const place = !j.placeCount ? t('Worldwide', 'সারা বিশ্ব') : j.placeCount <= 3 ? j.places.join(', ') : t(`${j.placeCount} countries`, `${n(j.placeCount)}টি দেশ`);
                ui.node('p', [j.company, t(...LEVELS[j.level]), place, age(j.posted, t)].join(' · '), a).className = 'support-label';
                if (j.salary) ui.node('p', t('Pay: ', 'বেতন: ') + `${j.salary.low.toLocaleString('en')}–${j.salary.high.toLocaleString('en')} ${j.salary.currency} ${j.salary.period}`, a).className = 'job-pay';
                if (j.skills.length) { const box = ui.node('div', undefined, a); box.className = 'skill-chips'; for (const id of j.skills) skillChip(ui, id, stateOf(id), box); }
                const go = ui.link(t('Read and apply on Himalayas', 'Himalayas-এ পড়ুন, সেখানেই আবেদন করুন'), j.url, a); go.className = 'button button-secondary'; go.target = '_blank'; go.rel = 'noopener noreferrer';
            }
            ui.node('p', t('We pick out the skills by matching words, so read the full advert before you apply.', 'বিজ্ঞাপনের শব্দ মিলিয়ে দক্ষতাগুলো বের করা হয়েছে। তাই আবেদন করার আগে পুরো বিজ্ঞাপনটি পড়ে নিন।'), box).className = 'muted';
            if (jobs.length > 6) ui.button(allLive ? t('Show fewer', 'কম দেখান') : t(`Show all ${jobs.length} jobs`, `সব ${n(jobs.length)}টি চাকরি দেখুন`), () => { allLive = !allLive; paint(); }, box).id = 'jobs-live-more';
        };
        const load = () => {
            const hit = live.get(key); if (hit && (hit.pending || Date.now() - hit.at < (hit.error ? 60000 : LIVE_FOR))) { paint(); return; }
            live.set(key, { pending: true, at: Date.now() }); paint();
            fetch('/api/jobs/live?' + new URLSearchParams({ sector: id, market }), { signal: AbortSignal.timeout(25000) }).then(r => { if (!r.ok) throw Error(); return r.json(); }).then(data => { if (!Array.isArray(data.jobs)) throw Error(); live.set(key, { data, at: Date.now() }); }).catch(() => live.set(key, { error: true, at: Date.now() })).finally(() => fillLive?.());
        };
        fillLive = paint; load();
        // There is no feed of local jobs that we may use, so these two open the sites themselves.
        const local = ui.node('p', t('Jobs in Bangladesh: ', 'দেশের চাকরি: '), card), search = encodeURIComponent(SECTORS.find(s => s.id === id).name[0]); local.id = 'jobs-local';
        for (const [name, href] of [['BDJobs', 'https://www.bdjobs.com/'], ['LinkedIn', 'https://www.linkedin.com/jobs/search/?keywords=' + search + '&location=Bangladesh']]) { const a = ui.link(name + ' ↗', href, local); a.target = '_blank'; a.rel = 'noopener noreferrer'; a.className = 'job-site'; }
    }
    function occupation(ui, id, parent) {
        const records = ui.records.filter(r => r.kind === 'occupation' && r.role === id && r.market === ui.profile.market && r.reviewStatus === 'source-checked'); if (!records.length) return;
        for (const r of records) { const s = ui.node('section', undefined, parent); ui.node('h3', r.sourceTitle, s); ui.node('p', r.sourceOrganization + ' · ' + r.market, s); ui.node('p', ui.t('An official description of the job, not an advert: ', 'এটি চাকরির বিজ্ঞাপন নয়, এই পেশা নিয়ে সরকারি বর্ণনা: ') + r.skills.map(x => x.phrase).join(', '), s); ui.link(ui.t('Original source', 'আসল লেখাটি দেখুন'), r.sourceUrl, s).rel = 'noopener noreferrer'; const d = ui.node('details', undefined, s); d.className = 'record-note'; ui.node('summary', ui.t('Note', 'বাড়তি কথা'), d); ui.node('p', r.reviewNote, d); ui.node('p', r.permission, d); if (r.licenseUrl) ui.link('License', r.licenseUrl, d).rel = 'noopener noreferrer'; }
    }
    function render(ui) {
        const { t, profile } = ui, id = chosen(profile); getAdverts(ui);
        ui.title('Jobs: what employers ask for', 'চাকরির বাজার: চাকরিতে কী কী চায়');
        ui.node('p', t('Choose a field. See which skills real jobs ask for, learn the ones you need, and open jobs that are hiring now.', 'একটি কাজ বেছে নিন। আসল চাকরিতে কোন কোন দক্ষতা চায় দেখুন, যেটি দরকার শিখে নিন, আর এখন যেসব চাকরিতে লোক নিচ্ছে সেগুলো খুলে দেখুন।')).className = 'home-lead';
        controls(ui, id);
        if (ui.industryError || failed) ui.node('p', ui.industryError || t('The adverts could not be read, so we show no numbers.', 'বিজ্ঞাপনগুলো পড়া যায়নি। তাই কোনো হিসাব দেখাচ্ছি না।')).className = 'journey-note';
        if (!adverts) { ui.node('p', t('Loading…', 'আনা হচ্ছে…')); return; }
        // A sector's own modules tell us which labs prove what, so they are loaded before the proof is worked out.
        const missing = related(id).filter(s => !SkillSectors.loaded[s] && !tried.has(s));
        if (missing.length) { missing.forEach(s => tried.add(s)); Promise.allSettled(missing.map(s => SkillSectors.load(s))).then(() => { if (location.hash === '#industry') ui.rerender(); }); }
        const stateOf = proofFor(ui, id);
        const { recent, old } = JobMatch.select([...JobMatch.fromEvidence(ui.records), ...adverts], { sector: id, market: profile.market, level });
        recent.sort((a, b) => (b.posted || b.collectedAt).localeCompare(a.posted || a.collectedAt));
        demandChart(ui, id, recent, old, stateOf); liveSection(ui, id, stateOf);
        ui.link(t('See all your skill gaps', 'কী কী শেখা বাকি, সব দেখুন'), '#gaps');
    }
    return { render };
})();
