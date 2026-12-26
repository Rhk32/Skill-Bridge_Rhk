// journey.html#impact: an honest review of this browser's own learning records. Rules live in impact-review.js.
const ImpactPage = (() => {
    let example = false, showAll = false, plan = null;
    const LEVEL = { 3: ['Fix first', 'আগে ঠিক করুন', 'bad'], 2: ['Important', 'জরুরি', 'warn'], 1: ['Watch', 'খেয়াল রাখুন', 'note'] };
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
        const { t } = ui, n = v => ui.lang === 'bn' ? ImpactReview.bnDigits(v) : String(v), s = ui.headingSection(t('Study days in each of the last 8 weeks', 'গত ৮ সপ্তাহের প্রতিটিতে পড়ার দিন')); s.classList.add('chart-card'); s.id = 'impact-weeks';
        const ol = ui.node('ol', undefined, s); ol.className = 'week-chart';
        for (const w of f.weeks) { const li = ui.node('li', undefined, ol), name = w.back === 0 ? t('Last 7 days', 'শেষ ৭ দিন') : t(`${w.back} wk ago`, `${n(w.back)} সপ্তাহ আগে`); li.title = t(`${name}: ${w.days} of 7 days`, `${name}: ৭ দিনের ${n(w.days)} দিন`); const v = ui.node('span', n(w.days), li); v.className = 'week-value'; const track = ui.node('span', undefined, li); track.className = 'week-track'; track.setAttribute('aria-hidden', 'true'); const bar = ui.node('span', undefined, track); bar.className = 'week-fill'; bar.style.height = w.days / 7 * 100 + '%'; ui.node('span', name, li).className = 'week-name'; }
        ui.node('p', t('Each bar is out of 7 days. A day counts when you opened, studied, checked or solved something here.', 'প্রতিটি দণ্ড ৭ দিনের মধ্যে। এখানে কিছু খুললে, পড়লে, যাচাই দিলে বা সমাধান করলে দিনটি গোনা হয়।'), s).className = 'muted';
    }
    function beforeAfter(ui, c) {
        const { t } = ui, n = v => ui.lang === 'bn' ? ImpactReview.bnDigits(v) : String(v), s = ui.headingSection(t('Before and after: matched diagnostic', 'আগে ও পরে: মিলানো পরীক্ষা')); s.id = 'impact-before-after';
        if (!c) { ui.node('p', t('No before-and-after pair yet, so nobody can say you improved, including you. Take the first test, study, then take the follow-up.', 'আগে-পরের জোড়া এখনো নেই, তাই উন্নতি হয়েছে কি না কেউ বলতে পারে না, আপনিও না। প্রথম পরীক্ষা দিন, পড়ুন, তারপর পরের পরীক্ষা দিন।'), s); ui.link(t('Take the first test', 'প্রথম পরীক্ষা দিন'), 'cpp.html#legacy', s).id = 'impact-first-test'; return; }
        ui.node('p', t(`${c.baselineScore}/${c.total} → ${c.followupScore}/${c.total} (${c.change > 0 ? '+' : ''}${c.change}). First mistakes now right: ${c.gapsClosed} of ${c.gapsAtBaseline}. Right before, wrong now: ${c.regressed}.`, `${n(c.baselineScore)}/${n(c.total)} → ${n(c.followupScore)}/${n(c.total)} (${c.change > 0 ? '+' : ''}${n(c.change)})। প্রথম ভুলের ${n(c.gapsAtBaseline)}টির ${n(c.gapsClosed)}টি এখন ঠিক। আগে ঠিক, এখন ভুল: ${n(c.regressed)}টি।`), s).className = 'impact-score';
        const legend = ui.node('p', undefined, s); legend.className = 'impact-legend'; for (const [cls, en, bn] of [['before', 'Before', 'আগে'], ['after', 'After', 'পরে']]) { const k = ui.node('span', undefined, legend); ui.node('i', undefined, k).className = 'pair-' + cls; k.append(t(en, bn)); }
        const ul = ui.node('ul', undefined, s); ul.className = 'pair-chart';
        for (const [id, v] of Object.entries(c.byCompetency)) { const li = ui.node('li', undefined, ul); ui.node('span', t(...(ImpactReview.AREAS[id] || [id, id])), li).className = 'bar-label'; const bars = ui.node('span', undefined, li); bars.className = 'pair-bars'; bars.setAttribute('aria-hidden', 'true'); for (const k of ['before', 'after']) { const b = ui.node('span', undefined, bars); b.className = 'pair-' + k; b.style.width = v[k] / v.items * 100 + '%'; } ui.node('span', t(`${v.before} → ${v.after} of ${v.items}`, `${n(v.items)}-এ ${n(v.before)} → ${n(v.after)}`), li).className = 'bar-value'; }
        ui.node('p', t('Each follow-up question matches a first question on the same topic and difficulty. The two forms are not calibrated yet, and taking a test twice can help by itself. Use this as your own signal, not as a certificate.', 'পরের প্রতিটি প্রশ্ন একই বিষয় ও কঠিনতার প্রথম প্রশ্নের সঙ্গে মেলানো। দুই পরীক্ষা সমান কঠিন কি না এখনো যাচাই হয়নি, আর দুবার দিলেই নম্বর একটু বাড়তে পারে। এটি নিজের জন্য সংকেত, certificate নয়।'), s).className = 'muted';
    }
    function details(ui, d, m) {
        const { t } = ui, box = ui.node('details'); box.className = 'journey-card impact-details'; ui.node('summary', t('All the numbers, and export', 'সব সংখ্যা ও export'), box);
        const ul = ui.node('ul', undefined, box);
        for (const [id, en, bn] of [['independent', 'Independent challenge successes', 'স্বাধীন challenge সাফল্য'], ['assisted', 'Success after hints or guided help', 'hint বা guided সাহায্যের পরে সাফল্য'], ['ai', 'Success after AI help', 'AI সাহায্যের পরে সাফল্য'], ['revealed', 'Solution revealed', 'সমাধান প্রকাশ'], ['unfinished', 'Unfinished challenges', 'অসমাপ্ত challenge'], ['requests', 'Tutor requests', 'tutor অনুরোধ'], ['responses', 'AI replies', 'AI উত্তর'], ['guided', 'Guided replies (also help)', 'guided উত্তর (এটিও সাহায্য)']]) ui.node('li', t(en, bn) + ': ' + m.counts[id], ul);
        ui.node('h3', t('Skills checks', 'দক্ষতা যাচাই'), box); if (!m.adaptiveResults.length) ui.node('p', t('None finished yet.', 'এখনো একটিও শেষ হয়নি।'), box);
        for (const a of m.adaptiveResults) ui.node('p', a.date.slice(0, 10) + ': ' + a.score + '/16', box);
        ui.node('p', t('Each skills check asks different questions, so these scores are not comparable evidence of improvement.', 'প্রতিটি যাচাইয়ে প্রশ্ন আলাদা, তাই এই নম্বরগুলো উন্নতির তুলনাযোগ্য প্রমাণ নয়।'), box);
        ui.button(t('Export local evaluation evidence (JSON)', 'স্থানীয় মূল্যায়নের প্রমাণ export (JSON)'), () => { const blob = new Blob([JSON.stringify(CareerJourney.exportData(d), null, 2)], { type: 'application/json' }), url = URL.createObjectURL(blob), a = document.createElement('a'); a.href = url; a.download = 'skillbridge-learning-evidence.json'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); }, box);
        ui.node('p', t('The export has no conversations, answers or code. Look at the dates and results before you share it. Nothing is uploaded.', 'export-এ কথোপকথন, উত্তর বা code থাকে না। ভাগ করার আগে তারিখ ও ফল দেখে নিন। কিছু upload হয় না।'), box);
    }
    function render(ui) {
        const { t, profile, lang } = ui, n = v => lang === 'bn' ? ImpactReview.bnDigits(v) : String(v), d = ui.learningData(), m = CareerJourney.impact(d), sector = sectorOf(profile.goal);
        let progress = { labs: {}, modules: {} }; try { progress = SkillSectors.progress(); } catch { d.warnings.push(t('Lab progress could not be read. It was kept and left out.', 'ল্যাবের অগ্রগতি পড়া যায়নি। অক্ষত রেখে বাদ দেওয়া হয়েছে।')); }
        const total = (typeof CPP_LESSONS !== 'undefined' ? Object.keys(CPP_LESSONS).length : 0) + (typeof CPP_TOPIC_LESSONS !== 'undefined' ? Object.keys(CPP_TOPIC_LESSONS).length : 0);
        const f = example ? ImpactReview.sample() : ImpactReview.facts(d, m, { lessonTotal: total, sector, sectorProgress: progress });
        ui.title('Impact: an honest look at your progress', 'শেখার ফল: আপনার অগ্রগতির সৎ হিসাব');
        if (example) { const b = ui.node('div'); b.className = 'sample-banner'; b.id = 'impact-sample'; ui.node('strong', t('EXAMPLE. Made-up numbers, not a real person and not your results.', 'উদাহরণ। বানানো সংখ্যা, কোনো আসল মানুষের নয়, আপনার ফলও নয়।'), b); ui.button(t('Back to my real results', 'আমার আসল ফলে ফিরুন'), () => { example = false; ui.rerender(); }, b); }
        else { d.warnings.forEach(w => ui.node('p', w)); ui.node('p', t('Worked out just now from the records in this browser. It changes by itself as you study. It is not a job-readiness score.', 'এই browser-এর record থেকে এইমাত্র হিসাব করা। পড়তে থাকলে নিজে থেকেই বদলায়। এটি চাকরির প্রস্তুতির score নয়।')).className = 'home-lead'; }

        const points = ImpactReview.criticism(f), extra = example ? [] : sectorPlanLines(ui, sector?.id).map((x, i) => ({ level: x.level === 'bad' ? 3 : 2, id: 'plan-' + i, text: x.text, href: x.href || 'sector-plan.html#' + sector.id }));
        // The sector plan reports ticked modules, and labs once the check is taken, so our own line steps back when it does.
        const all = [...points.filter(p => !(p.id === 'ticked' && extra.length || p.id === 'no-labs' && extra.some(x => /No lab finished/.test(x.text[0])))), ...extra].sort((a, b) => b.level - a.level), head = ImpactReview.headline(f, all);
        const answer = ui.headingSection(t('Straight answer', 'সোজা কথা')); answer.id = 'impact-answer'; const line = ui.node('p', t(...head.text), answer); line.className = 'verdict verdict-' + head.level;

        if (all.length) {
            const s = ui.headingSection(t('What is holding you back', 'কী আপনাকে আটকে রাখছে')); s.id = 'impact-problems'; const ol = ui.node('ol', undefined, s); ol.className = 'problem-list';
            for (const p of showAll ? all : all.slice(0, 4)) { const li = ui.node('li', undefined, ol); li.dataset.problem = p.id; const [en, bn, cls] = LEVEL[p.level]; const tag = ui.node('span', t(en, bn), li); tag.className = 'problem-tag problem-' + cls; ui.node('strong', t(...p.text), li); if (p.why) ui.node('p', t(...p.why), li); if (p.href) ui.link(p.action ? t(...p.action) : t('Fix this', 'এটি ঠিক করুন'), p.href, li).className = 'problem-link'; }
            if (all.length > 4) ui.button(showAll ? t('Show fewer', 'কম দেখান') : t(`Show ${all.length - 4} more`, `আরও ${n(all.length - 4)}টি দেখান`), () => { showAll = !showAll; ui.rerender(); }, s);
        }
        const proof = ui.headingSection(t('What you have really proved', 'আপনি সত্যিই যা প্রমাণ করেছেন')); proof.id = 'impact-proved'; const won = ImpactReview.earned(f);
        if (!won.length) ui.node('p', t('Nothing yet. That is normal at the start, and one passed check changes it.', 'এখনো কিছু নয়। শুরুতে এটাই স্বাভাবিক, একটি check পাস করলেই বদলাবে।'), proof); else { const ul = ui.node('ul', undefined, proof); won.forEach(x => ui.node('li', t(...x), ul)); }

        if (f.started) {
            const tiles = ui.node('div'); tiles.className = 'impact-tiles';
            if (!f.sector) tile(ui, tiles, n(f.lessonsPassed) + ' / ' + n(f.lessonTotal), t('lessons passed', 'lesson পাস'), t('Read and check passed', 'পড়া ও check পাস'));
            else tile(ui, tiles, n(f.sector.labsDone) + ' / ' + n(f.sector.labs), t('labs solved', 'ল্যাব সমাধান'), t(...f.sector.name));
            tile(ui, tiles, f.solved ? n(f.alone) + ' / ' + n(f.solved) : '–', t('challenges solved alone', 'challenge একা সমাধান'), t('No hint, no AI, no answer', 'hint, AI বা উত্তর ছাড়া'));
            if (f.sector) tile(ui, tiles, n(f.sector.ticked), t('modules ticked', 'টিক দেওয়া মডিউল'), t('Your own opinion, not proof', 'আপনার মতামত, প্রমাণ নয়'));
            else tile(ui, tiles, f.latest ? n(f.latest.score) + ' / ' + n(f.latest.total) : '–', t('last skills check', 'শেষ দক্ষতা যাচাই'), f.latest?.at ? new Date(f.latest.at).toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-GB', { day: 'numeric', month: 'short' }) : '');
            tile(ui, tiles, n(f.activeDays14) + ' / ' + n(14), t('study days', 'পড়ার দিন'), t('Last 14 days', 'গত ১৪ দিন'));
            weeksChart(ui, f);
        }
        if (example || !sector) beforeAfter(ui, f.comparison);
        if (!example) { details(ui, d, m); const s = ui.node('p'); ui.button(t('Show an example with made-up numbers', 'বানানো সংখ্যা দিয়ে একটি উদাহরণ দেখান'), () => { example = true; showAll = false; ui.rerender(); }, s).id = 'impact-example'; }
    }
    return { render, leave: () => { example = false; } };
})();
