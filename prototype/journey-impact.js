// journey.html#impact: an honest review of this browser's own learning records. Rules live in impact-review.js.
const ImpactPage = (() => {
    let example = false, showAll = false, plan = null;
    const LEVEL = { 3: ['Fix first', 'আগে এটি ঠিক করুন', 'bad'], 2: ['Important', 'জরুরি', 'warn'], 1: ['Watch', 'খেয়াল রাখুন', 'note'] };
    function sectorOf(goal) { const s = typeof SECTORS !== 'undefined' && goal && goal !== 'software-engineer' ? SECTORS.find(x => x.id === goal) : null; return s ? { id: s.id, name: s.name, labs: s.labs } : null; }
    // The sector plan (skills check, study plan, project proof) has its own strict lines. They load only when that part of the app is present.
    function sectorPlanLines(ui, id) {
        if (typeof SectorPlan === 'undefined' || typeof SectorChecks === 'undefined' || !id) return [];
        if (plan?.id !== id) { plan = { id, lines: [] }; Promise.all([SkillSectors.load(id), SectorChecks.load(id)]).then(() => { plan.ready = true; if (location.hash === '#impact') ui.rerender(); }).catch(() => { /* The rest of the page works without it. */ }); }
        if (!plan.ready) return [];
        try { const today = SectorPlan.localDay(); return SectorPlan.review(SkillSectors.loaded[id], SectorChecks.loaded[id], SectorPlan.read(id), SkillSectors.progress(), today).filter(x => x.level !== 'good'); } catch { return []; }
    }
    function tile(ui, parent, value, label, note) { const d = ui.node('div', undefined, parent); d.className = 'impact-tile'; ui.node('strong', value, d); ui.node('span', label, d); if (note) ui.node('small', note, d); }
    function weeksChart(ui, f) {
        const { t } = ui, n = v => ui.lang === 'bn' ? ImpactReview.bnDigits(v) : String(v), s = ui.headingSection(t('Study days in each of the last 8 weeks', 'গত ৮ সপ্তাহে কোন সপ্তাহে কত দিন পড়েছেন')); s.classList.add('chart-card'); s.id = 'impact-weeks';
        const ol = ui.node('ol', undefined, s); ol.className = 'week-chart';
        for (const w of f.weeks) { const li = ui.node('li', undefined, ol), name = w.back === 0 ? t('Last 7 days', 'গত ৭ দিন') : t(`${w.back} wk ago`, `${n(w.back)} সপ্তাহ আগে`); li.title = t(`${name}: ${w.days} of 7 days`, `${name}: ৭ দিনের মধ্যে ${n(w.days)} দিন`); const v = ui.node('span', n(w.days), li); v.className = 'week-value'; const track = ui.node('span', undefined, li); track.className = 'week-track'; track.setAttribute('aria-hidden', 'true'); const bar = ui.node('span', undefined, track); bar.className = 'week-fill'; bar.style.height = w.days / 7 * 100 + '%'; ui.node('span', name, li).className = 'week-name'; }
        ui.node('p', t('Each bar is out of 7 days. A day counts when you opened, studied, checked or solved something here.', 'প্রতিটি দাগ ৭ দিনের হিসাব। যেদিন এখানে কিছু খুলেছেন, পড়েছেন, যাচাই দিয়েছেন বা সমাধান করেছেন, সেই দিনটি ধরা হয়েছে।'), s).className = 'muted';
    }
    function beforeAfter(ui, c) {
        const { t } = ui, n = v => ui.lang === 'bn' ? ImpactReview.bnDigits(v) : String(v), s = ui.headingSection(t('Before and after: matched diagnostic', 'আগে ও পরে: একই রকম দুটি পরীক্ষা')); s.id = 'impact-before-after';
        if (!c) { ui.node('p', t('No before-and-after pair yet, so nobody can say you improved, including you. Take the first test, study, then take the follow-up.', 'আগের আর পরের, দুটি পরীক্ষা এখনো দেননি। তাই আপনার উন্নতি হয়েছে কি না, তা কেউ বলতে পারবে না, আপনিও না। প্রথম পরীক্ষাটি দিন, পড়াশোনা করুন, তারপর পরের পরীক্ষাটি দিন।'), s); ui.link(t('Take the first test', 'প্রথম পরীক্ষা দিন'), 'cpp.html#legacy', s).id = 'impact-first-test'; return; }
        ui.node('p', t(`${c.baselineScore}/${c.total} → ${c.followupScore}/${c.total} (${c.change > 0 ? '+' : ''}${c.change}). First mistakes now right: ${c.gapsClosed} of ${c.gapsAtBaseline}. Right before, wrong now: ${c.regressed}.`, `${n(c.baselineScore)}/${n(c.total)} → ${n(c.followupScore)}/${n(c.total)} (${c.change > 0 ? '+' : ''}${n(c.change)})। প্রথমবার ভুল হওয়া ${n(c.gapsAtBaseline)}টির মধ্যে ${n(c.gapsClosed)}টি এখন ঠিক। আগে ঠিক ছিল, এখন ভুল: ${n(c.regressed)}টি।`), s).className = 'impact-score';
        const legend = ui.node('p', undefined, s); legend.className = 'impact-legend'; for (const [cls, en, bn] of [['before', 'Before', 'আগে'], ['after', 'After', 'পরে']]) { const k = ui.node('span', undefined, legend); ui.node('i', undefined, k).className = 'pair-' + cls; k.append(t(en, bn)); }
        const ul = ui.node('ul', undefined, s); ul.className = 'pair-chart';
        for (const [id, v] of Object.entries(c.byCompetency)) { const li = ui.node('li', undefined, ul); ui.node('span', t(...(ImpactReview.AREAS[id] || [id, id])), li).className = 'bar-label'; const bars = ui.node('span', undefined, li); bars.className = 'pair-bars'; bars.setAttribute('aria-hidden', 'true'); for (const k of ['before', 'after']) { const b = ui.node('span', undefined, bars); b.className = 'pair-' + k; b.style.width = v[k] / v.items * 100 + '%'; } ui.node('span', t(`${v.before} → ${v.after} of ${v.items}`, `${n(v.items)}-এ ${n(v.before)} → ${n(v.after)}`), li).className = 'bar-value'; }
        ui.node('p', t('Each follow-up question matches a first question on the same topic and difficulty. The two forms are not calibrated yet, and taking a test twice can help by itself. Use this as your own signal, not as a certificate.', 'পরের পরীক্ষার প্রতিটি প্রশ্ন প্রথম পরীক্ষার একটি প্রশ্নের মতোই: একই বিষয়, একই রকম কঠিন। তবে দুটি পরীক্ষা ঠিক সমান কঠিন কি না, তা এখনো পরীক্ষা করে দেখা হয়নি। আর দ্বিতীয়বার দিলে এমনিতেই নম্বর একটু বাড়তে পারে। তাই এটি শুধু নিজের বোঝার জন্য, সার্টিফিকেট নয়।'), s).className = 'muted';
    }
    function details(ui, d, m) {
        const { t } = ui, box = ui.node('details'); box.className = 'journey-card impact-details'; ui.node('summary', t('All the numbers, and export', 'সব হিসাব দেখুন ও ডাউনলোড করুন'), box);
        const ul = ui.node('ul', undefined, box);
        for (const [id, en, bn] of [['independent', 'Independent challenge successes', 'নিজে নিজে সমাধান করা challenge'], ['assisted', 'Success after hints or guided help', 'হিন্ট বা ধাপে ধাপে সাহায্য নিয়ে সমাধান'], ['ai', 'Success after AI help', 'AI-এর সাহায্য নিয়ে সমাধান'], ['revealed', 'Solution revealed', 'সমাধান দেখে ফেলেছেন'], ['unfinished', 'Unfinished challenges', 'শেষ না করা challenge'], ['requests', 'Tutor requests', 'টিউটরকে যতবার প্রশ্ন করেছেন'], ['responses', 'AI replies', 'AI যতবার উত্তর দিয়েছে'], ['guided', 'Guided replies (also help)', 'আগে থেকে লেখা উত্তর (এটিও সাহায্য)']]) ui.node('li', t(en, bn) + ': ' + m.counts[id], ul);
        ui.node('h3', t('Skills checks', 'দক্ষতা যাচাই'), box); if (!m.adaptiveResults.length) ui.node('p', t('None finished yet.', 'এখনো একটিও শেষ হয়নি।'), box);
        for (const a of m.adaptiveResults) ui.node('p', a.date.slice(0, 10) + ': ' + a.score + '/16', box);
        ui.node('p', t('Each skills check asks different questions, so these scores are not comparable evidence of improvement.', 'প্রতিবার যাচাইয়ে আলাদা প্রশ্ন আসে। তাই এই স্কোরগুলো পাশাপাশি রেখে বলা যায় না যে উন্নতি হয়েছে।'), box);
        ui.button(t('Export local evaluation evidence (JSON)', 'এই ডিভাইসে থাকা হিসাব ডাউনলোড করুন (JSON)'), () => { const blob = new Blob([JSON.stringify(CareerJourney.exportData(d), null, 2)], { type: 'application/json' }), url = URL.createObjectURL(blob), a = document.createElement('a'); a.href = url; a.download = 'skillbridge-learning-evidence.json'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); }, box);
        ui.node('p', t('The export has no conversations, answers or code. Look at the dates and results before you share it. Nothing is uploaded.', 'ফাইলটিতে আপনার কথাবার্তা, উত্তর বা কোড থাকে না। কাউকে দেওয়ার আগে তারিখ ও ফল দেখে নিন। কোনো কিছু আপলোড হয় না।'), box);
    }
    function render(ui) {
        const { t, profile, lang } = ui, n = v => lang === 'bn' ? ImpactReview.bnDigits(v) : String(v), d = ui.learningData(), m = CareerJourney.impact(d), sector = sectorOf(profile.goal);
        let progress = { labs: {}, modules: {} }; try { progress = SkillSectors.progress(); } catch { d.warnings.push(t('Lab progress could not be read. It was kept and left out.', 'ল্যাবের অগ্রগতি পড়া যায়নি। তাই এই হিসাবে তা ধরা হয়নি, তবে মুছেও ফেলা হয়নি।')); }
        const total = (typeof CPP_LESSONS !== 'undefined' ? Object.keys(CPP_LESSONS).length : 0) + (typeof CPP_TOPIC_LESSONS !== 'undefined' ? Object.keys(CPP_TOPIC_LESSONS).length : 0);
        const f = example ? ImpactReview.sample() : ImpactReview.facts(d, m, { lessonTotal: total, sector, sectorProgress: progress });
        ui.title('Impact: an honest look at your progress', 'আমার অগ্রগতি: সোজাসাপ্টা হিসাব');
        if (example) { const b = ui.node('div'); b.className = 'sample-banner'; b.id = 'impact-sample'; ui.node('strong', t('EXAMPLE. Made-up numbers, not a real person and not your results.', 'এটি একটি উদাহরণ। সংখ্যাগুলো বানানো। এটি কোনো আসল মানুষের নয়, আপনার ফলও নয়।'), b); ui.button(t('Back to my real results', 'আমার আসল ফলে ফিরে যান'), () => { example = false; ui.rerender(); }, b); }
        else { d.warnings.forEach(w => ui.node('p', w)); ui.node('p', t('Worked out just now from the records in this browser. It changes by itself as you study. It is not a job-readiness score.', 'এই ব্রাউজারে থাকা তথ্য থেকে এইমাত্র হিসাব করা। আপনি পড়তে থাকলে এটি নিজে থেকেই বদলাবে। আপনি চাকরির জন্য তৈরি কি না, এই হিসাব তা বলে না।')).className = 'home-lead'; }

        const points = ImpactReview.criticism(f), extra = example ? [] : sectorPlanLines(ui, sector?.id).map((x, i) => ({ level: x.level === 'bad' ? 3 : 2, id: 'plan-' + i, text: x.text, href: x.href || 'sector-plan.html#' + sector.id }));
        // The sector plan reports ticked modules, and labs once the check is taken, so our own line steps back when it does.
        const all = [...points.filter(p => !(p.id === 'ticked' && extra.length || p.id === 'no-labs' && extra.some(x => /No lab finished/.test(x.text[0])))), ...extra].sort((a, b) => b.level - a.level), head = ImpactReview.headline(f, all);
        const answer = ui.headingSection(t('Straight answer', 'সোজা কথা')); answer.id = 'impact-answer'; const line = ui.node('p', t(...head.text), answer); line.className = 'verdict verdict-' + head.level;

        if (all.length) {
            const s = ui.headingSection(t('What is holding you back', 'কোন জিনিসগুলো আপনাকে পিছিয়ে রাখছে')); s.id = 'impact-problems'; const ol = ui.node('ol', undefined, s); ol.className = 'problem-list';
            for (const p of showAll ? all : all.slice(0, 4)) { const li = ui.node('li', undefined, ol); li.dataset.problem = p.id; const [en, bn, cls] = LEVEL[p.level]; const tag = ui.node('span', t(en, bn), li); tag.className = 'problem-tag problem-' + cls; ui.node('strong', t(...p.text), li); if (p.why) ui.node('p', t(...p.why), li); if (p.href) ui.link(p.action ? t(...p.action) : t('Fix this', 'এটি ঠিক করুন'), p.href, li).className = 'problem-link'; }
            if (all.length > 4) ui.button(showAll ? t('Show fewer', 'কম দেখান') : t(`Show ${all.length - 4} more`, `আরও ${n(all.length - 4)}টি দেখুন`), () => { showAll = !showAll; ui.rerender(); }, s);
        }
        const proof = ui.headingSection(t('What you have really proved', 'আপনি সত্যিই যা করে দেখিয়েছেন')); proof.id = 'impact-proved'; const won = ImpactReview.earned(f);
        if (!won.length) ui.node('p', t('Nothing yet. That is normal at the start, and one passed check changes it.', 'এখনো কিছু নেই। শুরুতে এমনই হয়। একটি কুইজ পাস করলেই এটি বদলে যাবে।'), proof); else { const ul = ui.node('ul', undefined, proof); won.forEach(x => ui.node('li', t(...x), ul)); }

        if (f.started) {
            const tiles = ui.node('div'); tiles.className = 'impact-tiles';
            if (!f.sector) tile(ui, tiles, n(f.lessonsPassed) + ' / ' + n(f.lessonTotal), t('lessons passed', 'পাঠ পাস করেছেন'), t('Read and check passed', 'পড়েছেন, কুইজেও পাস'));
            else tile(ui, tiles, n(f.sector.labsDone) + ' / ' + n(f.sector.labs), t('labs solved', 'ল্যাব শেষ করেছেন'), t(...f.sector.name));
            tile(ui, tiles, f.solved ? n(f.alone) + ' / ' + n(f.solved) : '–', t('challenges solved alone', 'challenge একাই করেছেন'), t('No hint, no AI, no answer', 'হিন্ট, AI বা উত্তর না দেখে'));
            if (f.sector) tile(ui, tiles, n(f.sector.ticked), t('modules ticked', 'মডিউলে টিক দিয়েছেন'), t('Your own opinion, not proof', 'এটি আপনার নিজের কথা, প্রমাণ নয়'));
            else tile(ui, tiles, f.latest ? n(f.latest.score) + ' / ' + n(f.latest.total) : '–', t('last skills check', 'শেষ দক্ষতা যাচাই'), f.latest?.at ? new Date(f.latest.at).toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-GB', { day: 'numeric', month: 'short' }) : '');
            tile(ui, tiles, n(f.activeDays14) + ' / ' + n(14), t('study days', 'দিন পড়েছেন'), t('Last 14 days', 'গত ১৪ দিন'));
            weeksChart(ui, f);
        }
        if (example || !sector) beforeAfter(ui, f.comparison);
        if (!example) { details(ui, d, m); const s = ui.node('p'); ui.button(t('Show an example with made-up numbers', 'বানানো সংখ্যা দিয়ে একটি উদাহরণ দেখুন'), () => { example = true; showAll = false; ui.rerender(); }, s).id = 'impact-example'; }
    }
    return { render, leave: () => { example = false; } };
})();
