// journey.html#industry: live jobs, what adverts ask for next to the learner's own proof, and a checker for any advert.
// journey.js calls JobsPage.render(ui) on every paint. Rules and counting live in job-match.js.
const JobsPage = (() => {
    const KEY = 'skillbridge.jobs.sector', LIVE_FOR = 3600000;
    const LEVELS = { entry: ['Beginner', 'শুরুর স্তর'], mid: ['Some experience', 'কিছু অভিজ্ঞতা'], senior: ['Senior', 'সিনিয়র'] };
    const STATES = {
        proven: ['✓', 'Good proof', 'ভালো প্রমাণ'], some: ['◐', 'Some proof', 'কিছু প্রমাণ'], lab: ['◐', 'Lab solved', 'ল্যাব করা'],
        wrong: ['✗', 'Answered wrong', 'ভুল উত্তর দিয়েছেন'], none: ['○', 'No proof', 'প্রমাণ নেই'], untested: ['–', 'Not tested here', 'এখানে যাচাই হয় না']
    };
    let sector = null, level = 'all', adverts = null, failed = false, reviewed = null, pasted = '', fillLive = null, allSaved = false, allLive = false;
    // Skills taught in another field, and tools that only make sense once you can build something.
    const TAUGHT_IN = { python: 'data-science', postgresql: 'database', nosql: 'database', llm: 'llm-engineering', rag: 'llm-engineering', prompting: 'llm-engineering', 'ai-agents': 'llm-engineering', docker: 'cloud', kubernetes: 'cloud', cloud: 'cloud', linux: 'cloud' };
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
    // Where to learn a skill: its own lesson, the sector module that teaches it, or the sector page.
    function learnLink(id, sectorId) {
        const skill = JobSkills.byId.get(id), lesson = SkillRegistry.resources[skill.registry];
        if (lesson) return 'cpp-lesson.html?skill=' + lesson.lessonId;
        for (const s of related(sectorId)) {
            const all = SkillSectors.loaded[s]?.modules || [], m = all.find(x => JobSkills.detect(x.title[0]).includes(id)) || all.find(x => JobSkills.detect(moduleText(x)).includes(id));
            if (m) return 'sectors.html#' + s + '/' + m.id;
        }
        return TAUGHT_IN[id] && fits(TAUGHT_IN[id]) ? 'sectors.html#' + TAUGHT_IN[id] : null;
    }
    function chip(ui, state, parent) {
        if (state === 'none') return; const [mark, en, bn] = STATES[state], e = ui.node('span', undefined, parent); e.className = 'proof-chip proof-' + state;
        const icon = ui.node('span', mark + ' ', e); icon.setAttribute('aria-hidden', 'true'); e.append(ui.t(en, bn)); return e;
    }
    const nameOf = (ui, id) => ui.t(...JobSkills.byId.get(id).name);
    function verdictLine(ui, v, parent) { const p = ui.node('p', ui.t(...v.text), parent); p.className = 'verdict verdict-' + v.level; return p; }
    // Cards repeat, so they get a short verdict. The full sentence is used once, for a pasted advert.
    function shortVerdict(ui, m, parent) {
        const v = JobMatch.verdict(m), n = ImpactReview.bnDigits, word = { apply: ['Worth applying', 'আবেদন করার মতো'], close: ['Partly ready', 'আংশিক প্রস্তুত'], 'not-ready': ['Not ready yet', 'এখনো প্রস্তুত নন'], unclear: ['Too few skills to judge', 'বিচার করার মতো দক্ষতা কম'] }[v.id];
        verdictLine(ui, { level: v.level, text: v.id === 'unclear' ? word : [`${word[0]}: proof for ${m.shown} of ${m.asked} skills`, `${word[1]}: ${n(m.asked)}টি দক্ষতার ${n(m.shown)}টিতে প্রমাণ`] }, parent);
    }
    function skillList(ui, m, parent) {
        const list = ui.node('ul', undefined, parent); list.className = 'ask-list';
        for (const r of m.rows) { const li = ui.node('li', undefined, list); const s = ui.node('span', nameOf(ui, r.id) + (r.must ? '' : ' ' + ui.t('(a plus)', '(থাকলে ভালো)')), li); s.className = 'ask-name'; chip(ui, r.state, li); }
        return list;
    }

    function controls(ui, id) {
        const { t, profile } = ui, card = ui.headingSection(t('Choose the jobs to look at', 'কোন চাকরি দেখবেন')), grid = ui.node('div', undefined, card);
        card.classList.add('preferences-card'); grid.className = 'preferences-grid';
        ui.selectControl(t('Field', 'ক্ষেত্র'), SECTORS.map(s => [s.id, t(...s.name)]), id, v => { sector = v; try { sessionStorage.setItem(KEY, v); } catch { /* Kept for this page only. */ } ui.rerender(); }, grid).id = 'jobs-sector';
        ui.selectControl(t('Where', 'কোথায়'), [['BD', t('Bangladesh', 'বাংলাদেশ')], ['US', t('United States', 'যুক্তরাষ্ট্র')], ['global', t('Other countries', 'অন্য দেশ')]], profile.market, v => { ui.save({ market: v }); ui.rerender(); }, grid).id = 'jobs-market';
        ui.selectControl(t('Level', 'স্তর'), [['all', t('All levels', 'সব স্তর')], ['entry', t('Beginner only', 'শুধু শুরুর স্তর')]], level, v => { level = v; ui.rerender(); }, grid).id = 'jobs-level';
    }
    function answer(ui, id, recent, stateOf) {
        const { t } = ui, n = ImpactReview.bnDigits, card = ui.headingSection(t('Straight answer', 'সোজা কথা')); card.id = 'jobs-answer';
        if (!recent.length) { ui.node('p', t('We have no recent saved advert for this choice, so we will not guess. Use the live jobs or check an advert yourself below.', 'এই বাছাইয়ে সাম্প্রতিক কোনো সংরক্ষিত বিজ্ঞাপন নেই, তাই আন্দাজ করব না। নিচের live চাকরি দেখুন, অথবা নিজে একটি বিজ্ঞাপন যাচাই করুন।'), card); return; }
        const rows = JobMatch.demand(recent, stateOf).slice(0, 8), have = rows.filter(r => ['proven', 'some', 'lab'].includes(r.state)).length, share = rows.length ? have / rows.length : 0;
        const open = rows.filter(r => ['none', 'wrong'].includes(r.state)), first = open.find(r => !LATER.has(r.id)) || open[0], entry = recent.filter(a => a.level === 'entry').length;
        verdictLine(ui, { level: share >= 0.75 ? 'good' : share >= 0.4 ? 'warn' : 'bad', text: [`You have some proof for ${have} of the ${rows.length} skills ${recent.length === 1 ? 'this advert names' : 'these adverts name most'}.`, `এই বিজ্ঞাপনগুলোতে সবচেয়ে বেশি চাওয়া ${n(rows.length)}টি দক্ষতার ${n(have)}টিতে আপনার কিছু প্রমাণ আছে।`] }, card);
        if (first) { const p = ui.node('p', t(`Start with ${nameOf(ui, first.id)}: ${first.count} of ${first.total} advert${first.total === 1 ? '' : 's'} ${first.count === 1 ? 'names' : 'name'} it, and you have ${first.state === 'wrong' ? 'answered questions on it wrong' : 'shown nothing for it yet'}.`, `${nameOf(ui, first.id)} দিয়ে শুরু করুন: ${n(first.total)}টির মধ্যে ${n(first.count)}টি বিজ্ঞাপনে এটি আছে, আর ${first.state === 'wrong' ? 'এর প্রশ্নে আপনি ভুল উত্তর দিয়েছেন' : 'এতে আপনি এখনো কিছু দেখাননি'}।`) + ' ', card), href = learnLink(first.id, id); if (href) ui.link(t('Learn it now', 'এখনই শিখুন'), href, p); }
        if (level === 'all') ui.node('p', entry ? t(`Only ${entry} of these ${recent.length} adverts ${entry === 1 ? 'takes' : 'take'} beginners. The rest want experience, so a finished project matters more than a certificate.`, `এই ${n(recent.length)}টির মধ্যে মাত্র ${n(entry)}টি নতুনদের নেয়। বাকিরা অভিজ্ঞতা চায়, তাই certificate-এর চেয়ে শেষ করা project বেশি কাজে লাগে।`) : t('None of these adverts is for beginners. Look for internships too, and build one finished project to show.', 'এর একটিও নতুনদের জন্য নয়। Internship-ও খুঁজুন, আর দেখানোর মতো একটি project শেষ করুন।'), card);
    }
    function demandChart(ui, id, recent, stateOf) {
        const { t } = ui, n = ImpactReview.bnDigits, rows = JobMatch.demand(recent, stateOf).slice(0, 10), shown = rows.some(r => !['none', 'untested'].includes(r.state)); if (!rows.length) return; // no proof yet: no empty column
        const card = ui.headingSection(t(`What ${recent.length} saved advert${recent.length === 1 ? ' asks' : 's ask'} for${shown ? ', and your proof' : ''}`, `${n(recent.length)}টি সংরক্ষিত বিজ্ঞাপন কী চায়${shown ? ', আর আপনার প্রমাণ' : ''}`)); card.classList.add('chart-card'); card.id = 'jobs-demand';
        if (recent.length < 3) ui.node('p', t(`Only ${recent.length} advert${recent.length === 1 ? '' : 's'} here. Read this as an example, not as what the whole field wants.`, `এখানে মাত্র ${n(recent.length)}টি বিজ্ঞাপন। এটি উদাহরণ, পুরো ক্ষেত্রের চাহিদা নয়।`), card);
        const wrap = ui.node('div', undefined, card); wrap.className = 'demand-wrap'; const table = ui.node('table', undefined, wrap); table.className = 'demand'; const head = ui.node('tr', undefined, ui.node('thead', undefined, table));
        for (const [en, bn] of [['Skill', 'দক্ষতা'], ['Adverts that name it', 'কত বিজ্ঞাপনে আছে'], ['Your proof', 'আপনার প্রমাণ']].slice(0, shown ? 3 : 2)) ui.node('th', t(en, bn), head).scope = 'col';
        const body = ui.node('tbody', undefined, table);
        for (const r of rows) {
            const tr = ui.node('tr', undefined, body), th = ui.node('th', undefined, tr), href = learnLink(r.id, id); th.scope = 'row';
            if (href && r.state !== 'proven') ui.link(nameOf(ui, r.id), href, th); else th.textContent = nameOf(ui, r.id);
            const td = ui.node('td', undefined, tr), track = ui.node('span', undefined, td); track.className = 'bar-track'; track.setAttribute('aria-hidden', 'true'); const bar = ui.node('span', undefined, track); bar.className = 'bar-fill'; bar.style.width = Math.round(r.count / r.total * 100) + '%';
            ui.node('span', t(`${r.count} of ${r.total}`, `${n(r.total)}-এ ${n(r.count)}`), td).className = 'bar-value';
            if (shown) chip(ui, r.state, ui.node('td', undefined, tr));
        }
        ui.node('p', t('Press an underlined skill to learn it.', 'শিখতে দাগ দেওয়া দক্ষতার নামে চাপ দিন।') + (shown ? ' ' + t('An empty space means SkillBridge has not seen it from you yet, not that you cannot do it.', 'ফাঁকা ঘর মানে SkillBridge এখনো আপনার কাছ থেকে দেখেনি, আপনি পারেন না তা নয়।') : ''), card).className = 'muted';
    }
    function sampleFacts(ui, recent, old) {
        const { t, lang } = ui, n = ImpactReview.bnDigits; if (!recent.length) return;
        const checked = recent.filter(a => a.review === 'reviewed').length, read = recent.map(a => a.collectedAt).sort().at(-1), p = ui.node('p'); p.className = 'journey-note'; p.id = 'jobs-sample';
        p.textContent = t(`Based on ${recent.length} real advert${recent.length === 1 ? '' : 's'}, last read on ${day(read, lang)}. ${checked === recent.length ? 'The project lead checked them.' : checked ? `The project lead checked ${checked}; AI read the others and no person has checked them yet.` : 'AI read them and no person has checked them yet.'} ${old ? `${old} older than 6 months left out. ` : ''}A small sample, not the whole job market.`,
            `ভিত্তি: ${n(recent.length)}টি আসল বিজ্ঞাপন, শেষ পড়া হয়েছে ${day(read, lang)}। ${checked === recent.length ? 'Project lead এগুলো যাচাই করেছেন।' : checked ? `${n(checked)}টি project lead যাচাই করেছেন; বাকিগুলো AI পড়েছে, কোনো মানুষ এখনো যাচাই করেননি।` : 'এগুলো AI পড়েছে, কোনো মানুষ এখনো যাচাই করেননি।'} ${old ? `৬ মাসের পুরোনো ${n(old)}টি বাদ। ` : ''}এটি ছোট নমুনা, পুরো চাকরির বাজার নয়।`);
    }

    // Live jobs come from our own server, which asks the public feed. A failure is shown as a failure.
    function liveSection(ui, id, stateOf) {
        const { t, lang, profile } = ui, n = ImpactReview.bnDigits, market = profile.market, key = id + '|' + market;
        const card = ui.headingSection(t('Live remote jobs', 'Live remote চাকরি')); card.id = 'jobs-live'; const box = ui.node('div', undefined, card); box.setAttribute('aria-live', 'polite');
        const paint = () => {
            if (!box.isConnected) return; box.replaceChildren(); const hit = live.get(key);
            if (!hit || hit.pending) { ui.node('p', t('Asking the live feed…', 'Live feed থেকে আনা হচ্ছে…'), box); return; }
            if (hit.error) { ui.node('p', t('The live feed did not answer. We show nothing instead of old or made-up jobs.', 'Live feed উত্তর দেয়নি। পুরোনো বা বানানো চাকরি না দেখিয়ে কিছুই দেখাচ্ছি না।'), box); ui.button(t('Try again', 'আবার চেষ্টা'), () => { live.delete(key); load(); }, box); return; }
            const p = ui.node('p', t(`Checked ${age(hit.data.checkedAt, t)}${hit.data.stale ? ' (the feed is not answering now)' : ''}. Source: `, `যাচাই ${age(hit.data.checkedAt, t)}${hit.data.stale ? ' (feed এখন উত্তর দিচ্ছে না)' : ''}। উৎস: `), box); p.className = 'support-label'; const src = ui.link('Himalayas', 'https://himalayas.app', p); src.rel = 'noopener noreferrer';
            const all = hit.data.jobs, jobs = all.filter(j => level === 'all' || j.level === 'entry');
            if (!jobs.length) { ui.node('p', t('No matching live job right now. That is a real answer: this field has few open remote jobs for this choice.', 'এখন মেলে এমন কোনো live চাকরি নেই। এটিও আসল উত্তর: এই বাছাইয়ে খোলা remote চাকরি কম।'), box); return; }
            const seniors = all.filter(j => j.level === 'senior').length; if (level === 'all' && seniors * 2 > all.length) ui.node('p', t(`${seniors} of these ${all.length} want senior people. Remote jobs are hard for beginners, because you compete with the whole world.`, `এই ${n(all.length)}টির ${n(seniors)}টি সিনিয়র চায়। Remote চাকরি নতুনদের জন্য কঠিন, কারণ প্রতিযোগিতা সারা পৃথিবীর সঙ্গে।`), box);
            const list = ui.node('div', undefined, box); list.className = 'job-list';
            for (const j of allLive ? jobs : jobs.slice(0, 5)) {
                const a = ui.node('article', undefined, list); a.className = 'job-card'; ui.node('h3', j.title, a);
                const place = !j.placeCount ? t('Worldwide', 'সারা বিশ্ব') : j.placeCount <= 3 ? j.places.join(', ') : t(`${j.placeCount} countries`, `${n(j.placeCount)}টি দেশ`);
                ui.node('p', [j.company, t(...LEVELS[j.level]), place, t('Posted ', 'প্রকাশ ') + age(j.posted, t)].join(' · '), a).className = 'support-label';
                if (j.salary) ui.node('p', t('Pay in the advert: ', 'বিজ্ঞাপনে বেতন: ') + `${j.salary.low.toLocaleString('en')}–${j.salary.high.toLocaleString('en')} ${j.salary.currency} ${j.salary.period}`, a);
                const m = JobMatch.match({ must: j.skills, nice: [] }, stateOf); if (j.skills.length) { shortVerdict(ui, m, a); const d = ui.node('details', undefined, a); ui.node('summary', t('See the skills it names', 'কোন দক্ষতা চায় দেখুন'), d); skillList(ui, m, d); }
                const go = ui.link(t('Read and apply on Himalayas', 'Himalayas-এ পড়ুন ও আবেদন করুন'), j.url, a); go.className = 'button button-secondary'; go.target = '_blank'; go.rel = 'noopener noreferrer';
            }
            if (jobs.length > 5) ui.button(allLive ? t('Show fewer', 'কম দেখান') : t(`Show all ${jobs.length} live jobs`, `সব ${n(jobs.length)}টি live চাকরি দেখান`), () => { allLive = !allLive; paint(); }, box).id = 'jobs-live-more';
            ui.node('p', t('Skills are found by matching words in the advert, so read the full text before you decide.', 'বিজ্ঞাপনের শব্দ মিলিয়ে দক্ষতা বের করা হয়, তাই সিদ্ধান্তের আগে পুরোটা পড়ুন।'), box).className = 'muted';
        };
        const load = () => {
            const hit = live.get(key); if (hit && (hit.pending || Date.now() - hit.at < (hit.error ? 60000 : LIVE_FOR))) { paint(); return; }
            live.set(key, { pending: true, at: Date.now() }); paint();
            fetch('/api/jobs/live?' + new URLSearchParams({ sector: id, market }), { signal: AbortSignal.timeout(25000) }).then(r => { if (!r.ok) throw Error(); return r.json(); }).then(data => { if (!Array.isArray(data.jobs)) throw Error(); live.set(key, { data, at: Date.now() }); }).catch(() => live.set(key, { error: true, at: Date.now() })).finally(() => fillLive?.());
        };
        fillLive = paint; load();
        const local = ui.node('p', t('Local jobs: search yourself on ', 'দেশের চাকরি: নিজে খুঁজুন '), card);
        const search = encodeURIComponent(SECTORS.find(s => s.id === id).name[0]);
        for (const [name, href] of [['BDJobs', 'https://www.bdjobs.com/'], ['LinkedIn', 'https://www.linkedin.com/jobs/search/?keywords=' + search + '&location=Bangladesh']]) { const a = ui.link(name, href, local); a.target = '_blank'; a.rel = 'noopener noreferrer'; local.append(name === 'BDJobs' ? t(' or ', ' বা ') : t('. We have no feed from them, so copy an advert and check it below.', '-এ। তাদের feed আমাদের নেই, তাই বিজ্ঞাপন copy করে নিচে যাচাই করুন।')); }
    }
    function checker(ui, stateOf, id) {
        const { t } = ui, card = ui.headingSection(t('Check any job advert against your proof', 'যেকোনো চাকরির বিজ্ঞাপন নিজের প্রমাণের সঙ্গে মেলান')); card.id = 'jobs-checker';
        const label = ui.node('label', t('Paste the whole advert here (English works best). It stays in your browser.', 'পুরো বিজ্ঞাপন এখানে paste করুন (English হলে সবচেয়ে ভালো কাজ করে)। এটি আপনার browser-এই থাকে।'), card), input = ui.node('textarea', undefined, label), out = ui.node('div'); input.id = 'advert-text'; input.rows = 5; input.maxLength = 20000; input.value = pasted; input.addEventListener('input', () => { pasted = input.value; });
        const show = () => {
            out.replaceChildren(); const found = JobSkills.detect(input.value);
            if (!found.length) { ui.node('p', t('We found no skill we know in this text. Paste the requirements part of the advert.', 'এই লেখায় চেনা কোনো দক্ষতা পাইনি। বিজ্ঞাপনের requirements অংশটি দিন।'), out); return; }
            const m = JobMatch.match({ must: found, nice: [] }, stateOf); verdictLine(ui, JobMatch.verdict(m), out);
            const years = /(\d{1,2})\s*(?:\+|plus)?\s*(?:(?:-|–|to)\s*\d{1,2}\s*)?\+?\s*years?/i.exec(input.value); if (years && Number(years[1]) >= 2) ui.node('p', t(`It mentions “${years[0].trim()}”. SkillBridge cannot give you years of work. Show finished projects instead, and expect to be asked.`, `এতে “${years[0].trim()}” লেখা আছে। SkillBridge কাজের বছর দিতে পারে না। তার বদলে শেষ করা project দেখান, আর প্রশ্নের জন্য তৈরি থাকুন।`), out);
            skillList(ui, m, out);
            const todo = m.missing.map(x => [x, learnLink(x, id)]).filter(x => x[1]).slice(0, 3); if (todo.length) { ui.node('h3', t('Learn these first', 'আগে এগুলো শিখুন'), out); const ol = ui.node('ol', undefined, out); for (const [x, href] of todo) ui.link(nameOf(ui, x), href, ui.node('li', undefined, ol)); }
        };
        const b = ui.button(t('Check this advert', 'এই বিজ্ঞাপন যাচাই করুন'), show, card); b.id = 'advert-check'; b.className = 'button button-primary'; out.id = 'advert-result'; out.setAttribute('aria-live', 'polite'); card.append(out); if (pasted.trim()) show();
    }
    function saved(ui, recent, stateOf) {
        if (!recent.length) return; const { t, lang } = ui, card = ui.headingSection(t('The saved adverts', 'সংরক্ষিত বিজ্ঞাপন')); card.id = 'jobs-saved';
        ui.node('p', t('Many are closed already. Use them to learn what employers ask for, not to apply.', 'অনেকগুলো এর মধ্যেই বন্ধ। আবেদনের জন্য নয়, নিয়োগদাতা কী চান তা শিখতে ব্যবহার করুন।'), card);
        const status = { open: ['Open when read', 'পড়ার সময় খোলা ছিল'], closed: ['Closed', 'বন্ধ'], unknown: ['Not known if still open', 'এখনো খোলা কি না জানা নেই'] };
        const first = allSaved ? recent : recent.slice(0, 4);
        for (const a of first) {
            const e = ui.node('article', undefined, card); e.className = 'job-card'; ui.node('h3', a.title, e);
            ui.node('p', [a.employer, a.city, t(...LEVELS[a.level]), a.experience, a.posted ? t('Posted ', 'প্রকাশ ') + day(a.posted, lang) : t('No posting date given', 'প্রকাশের তারিখ দেওয়া নেই'), t(...status[a.status])].filter(Boolean).join(' · '), e).className = 'support-label';
            const m = JobMatch.match(a, stateOf); shortVerdict(ui, m, e);
            const d = ui.node('details', undefined, e); ui.node('summary', t('See the skills it names', 'কোন দক্ষতা চায় দেখুন'), d); skillList(ui, m, d);
            const go = ui.link(t('Original advert', 'মূল বিজ্ঞাপন') + (a.via && a.via !== 'employer page' ? ` (${a.via})` : ''), a.url, e); go.target = '_blank'; go.rel = 'noopener noreferrer';
            const note = ui.node('details', undefined, e); note.className = 'record-note'; ui.node('summary', t('Note', 'টীকা'), note); ui.node('p', a.note || t(`Read and tagged by AI on ${day(a.collectedAt, lang)}. No person has checked it yet, so it is not used in your skill-gap analysis. We keep only the link, short facts and skill tags.`, `${day(a.collectedAt, lang)} তারিখে AI পড়ে দক্ষতা চিহ্নিত করেছে। কোনো মানুষ এখনো যাচাই করেননি, তাই এটি দক্ষতার ঘাটতি বিশ্লেষণে ব্যবহার হয় না। আমরা শুধু link, ছোট তথ্য ও দক্ষতার নাম রাখি।`), note); if (a.permission) ui.node('p', a.permission, note);
        }
        if (recent.length > 4) ui.button(allSaved ? t('Show fewer', 'কম দেখান') : t(`Show all ${recent.length} adverts`, `সব ${ImpactReview.bnDigits(recent.length)}টি বিজ্ঞাপন দেখান`), () => { allSaved = !allSaved; ui.rerender(); }, card).id = 'jobs-saved-more';
    }
    function occupation(ui, id) {
        const records = ui.records.filter(r => r.kind === 'occupation' && r.role === id && r.market === ui.profile.market && r.reviewStatus === 'source-checked'); if (!records.length) return;
        for (const r of records) { const s = ui.headingSection(r.sourceTitle); ui.node('p', r.sourceOrganization + ' · ' + r.market, s); ui.node('p', ui.t('An official description of the job, not an advert: ', 'এটি পেশার সরকারি বর্ণনা, বিজ্ঞাপন নয়: ') + r.skills.map(x => x.phrase).join(', '), s); ui.link(ui.t('Original source', 'মূল উৎস'), r.sourceUrl, s).rel = 'noopener noreferrer'; const d = ui.node('details', undefined, s); d.className = 'record-note'; ui.node('summary', ui.t('Note', 'টীকা'), d); ui.node('p', r.reviewNote, d); ui.node('p', r.permission, d); if (r.licenseUrl) ui.link('License', r.licenseUrl, d).rel = 'noopener noreferrer'; }
    }
    function render(ui) {
        const { t, profile } = ui, id = chosen(profile); getAdverts(ui);
        ui.title('Jobs: what employers ask for', 'চাকরি: নিয়োগদাতা কী চান');
        ui.node('p', t('See real jobs, see what they ask for, and see honestly how much of it you have proved.', 'আসল চাকরি দেখুন, তারা কী চায় দেখুন, আর তার কতটা আপনি প্রমাণ করেছেন তা সৎভাবে দেখুন।')).className = 'home-lead';
        controls(ui, id);
        if (ui.industryError || failed) ui.node('p', ui.industryError || t('The saved adverts could not be read. We do not guess in their place.', 'সংরক্ষিত বিজ্ঞাপন পড়া যায়নি। তার বদলে আন্দাজ করছি না।')).className = 'journey-note';
        if (!adverts) { ui.node('p', t('Loading the saved adverts…', 'সংরক্ষিত বিজ্ঞাপন আনা হচ্ছে…')); return; }
        // A sector's own modules tell us which labs prove what, so they are loaded before the proof is worked out.
        const missing = related(id).filter(s => !SkillSectors.loaded[s] && !tried.has(s));
        if (missing.length) { missing.forEach(s => tried.add(s)); Promise.allSettled(missing.map(s => SkillSectors.load(s))).then(() => { if (location.hash === '#industry') ui.rerender(); }); }
        const stateOf = proofFor(ui, id); reviewed = JobMatch.fromEvidence(ui.records);
        const { recent, old } = JobMatch.select([...reviewed, ...adverts], { sector: id, market: profile.market, level });
        recent.sort((a, b) => (b.posted || b.collectedAt).localeCompare(a.posted || a.collectedAt));
        answer(ui, id, recent, stateOf); demandChart(ui, id, recent, stateOf); sampleFacts(ui, recent, old); liveSection(ui, id, stateOf); checker(ui, stateOf, id); saved(ui, recent, stateOf); occupation(ui, id);
        ui.link(t('See all your skill gaps', 'সব দক্ষতার ঘাটতি দেখুন'), '#gaps');
    }
    return { render };
})();
