// Honest review of the learner's own saved records. Fixed rules only: no AI, no network, no guesses.
// It criticises the work and the habits, never the person, and every line names its proof and the next step.
const ImpactReview = (() => {
    const DAY = 86400000;
    const AREAS = { cpp_basics: ['C++ basics', 'C++-এর ভিত্তি'], dsa: ['Data structures and algorithms', 'Data structure ও algorithm'], debugging: ['Debugging and testing', 'Debugging ও testing'], git: ['Git', 'Git'] };
    const RATING = [['Not tried yet', 'এখনো করিনি'], ['Learning the basics', 'ভিত্তি শিখছি'], ['Can do with help', 'সাহায্য নিয়ে পারি'], ['Can show my work', 'কাজ দেখাতে পারি']];
    const time = v => { const n = Date.parse(v); return Number.isFinite(n) ? n : null; };
    const dayOf = n => { const d = new Date(n); return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(); };
    const between = (a, b) => Math.round((dayOf(b) - dayOf(a)) / DAY);
    const bnDigits = v => String(v).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);

    // data = {adaptive, fixed, lessons, evidence}; metrics = CareerJourney.impact(data); sector = {id, name, labs, progress} or null.
    function facts({ adaptive = [], fixed = [], lessons = {}, evidence = null }, metrics, { now = Date.now(), lessonTotal = 0, sector = null, sectorProgress = { labs: {}, modules: {} } } = {}) {
        const rows = Object.values(lessons), stamps = [];
        const add = v => { const n = time(v); if (n !== null && n <= now + DAY) stamps.push(n); };
        for (const r of rows) { add(r.openedAt); add(r.studiedAt); add(r.check?.completedAt); }
        for (const a of [...adaptive, ...fixed]) add(a.completedAt);
        for (const l of Object.values(evidence?.lessons || {})) { (l.events || []).forEach(e => add(e.timestamp)); for (const c of Object.values(l.challenges || {})) (c.events || []).forEach(e => add(e.timestamp)); }
        for (const v of [...Object.values(sectorProgress.labs), ...Object.values(sectorProgress.modules)]) add(v);
        const days = [...new Set(stamps.map(dayOf))].sort((a, b) => a - b);
        const weeks = Array.from({ length: 8 }, (_, i) => { const back = 7 - i; return { back, days: days.filter(d => { const ago = between(d, now); return ago >= back * 7 && ago < (back + 1) * 7; }).length }; });
        const checks = [...adaptive.map(a => ({ ...a, kind: 'adaptive' })), ...fixed.map(a => ({ ...a, kind: a.form }))].filter(a => time(a.completedAt) !== null).sort((a, b) => time(a.completedAt) - time(b.completedAt));
        const last = checks.at(-1);
        const latest = last ? { kind: last.kind, score: last.score, total: last.totalQuestions || 16, at: last.completedAt,
            areas: Object.keys(AREAS).map(id => { const r = last.results.filter(x => x.competencyId === id); return { id, correct: r.filter(x => x.isCorrect).length, total: r.length, rating: last.ratings?.[id] ?? null }; }).filter(a => a.total) } : null;
        const passed = rows.filter(r => r.studiedAt && r.check?.passed), c = metrics.counts, solved = c.independent + c.assisted + c.ai + c.revealed;
        return {
            started: stamps.length > 0, lastDay: days.length ? between(days.at(-1), now) : null, activeDays14: days.filter(d => between(d, now) < 14).length, activeDays: days.length, weeks,
            lessonsPassed: passed.length, lessonTotal, passed28: passed.filter(r => { const n = time(r.check.completedAt); return n !== null && now - n <= 28 * DAY; }).length, firstDay: days.length ? between(days[0], now) : null,
            studiedNotPassed: rows.filter(r => r.studiedAt && !r.check?.passed).length, checkFailed: rows.filter(r => r.check && !r.check.passed).length,
            latest, comparison: metrics.fixedComparisons.at(-1) || null,
            baselineAt: fixed.filter(a => a.form === 'baseline').at(-1)?.completedAt || null,
            solved, alone: c.independent, helped: c.assisted + c.ai, revealed: c.revealed, unfinished: c.unfinished, aiReplies: c.responses,
            sector: sector ? { ...sector, labsDone: Object.keys(sectorProgress.labs).filter(k => k.startsWith(sector.id + '/')).length, ticked: Object.keys(sectorProgress.modules).filter(k => k.startsWith(sector.id + '/')).length } : null
        };
    }

    // level: 3 = fix this first, 2 = important, 1 = watch it. Sorted, strictest first.
    function criticism(f) {
        const out = [], say = (level, id, en, bn, whyEn, whyBn, href, actEn, actBn) => out.push({ level, id, text: [en, bn], why: [whyEn, whyBn], href, action: [actEn, actBn] });
        const n = bnDigits, main = !f.sector || f.sector.id === 'software-engineer';
        if (!f.started) {
            say(3, 'nothing', 'There is no work here to judge yet.', 'বিচার করার মতো কোনো কাজ এখানে এখনো নেই।', 'Plans and interest are not proof. One finished lesson or lab is.', 'পরিকল্পনা বা আগ্রহ প্রমাণ নয়। শেষ করা একটি lesson বা ল্যাব প্রমাণ।',
                main ? 'cpp.html#assessment' : 'sectors.html#' + f.sector.id, main ? 'Take the 15-minute skills check' : 'Open the first module', main ? '১৫ মিনিটের দক্ষতা যাচাই দিন' : 'প্রথম মডিউল খুলুন');
            return out;
        }
        if (f.lastDay >= 7) say(3, 'stopped', `You have done nothing here for ${f.lastDay} days.`, `${n(f.lastDay)} দিন ধরে এখানে কিছুই করেননি।`, 'Skills fade without use. Long breaks mean learning the same thing twice.', 'ব্যবহার না করলে দক্ষতা কমে। লম্বা বিরতি মানে একই জিনিস দুবার শেখা।', main ? 'cpp-roadmap.html' : 'sectors.html#' + f.sector.id, 'Do one small task today', 'আজই একটি ছোট কাজ করুন');
        else if (f.firstDay >= 13 && f.activeDays14 < 5) say(2, 'rhythm', `You studied on only ${f.activeDays14} of the last 14 days.`, `গত ১৪ দিনের মাত্র ${n(f.activeDays14)} দিন পড়েছেন।`, 'A syllabus of 2 to 3 months assumes study on most days. At this rhythm it will take far longer.', '২ থেকে ৩ মাসের syllabus ধরে নেয় আপনি বেশির ভাগ দিন পড়বেন। এভাবে চললে অনেক বেশি সময় লাগবে।', 'journey.html#plan', 'Set hours you can really keep', 'যতটা সত্যিই পারবেন ততটা সময় ঠিক করুন');
        if (main && !f.latest) say(3, 'unmeasured', 'You have never tested yourself here.', 'এখানে আপনি নিজেকে একবারও যাচাই করেননি।', 'Without a check, you only have a feeling about your level, and so do we.', 'যাচাই ছাড়া আপনার স্তর নিয়ে শুধু ধারণা আছে, আমাদেরও তাই।', 'cpp.html#assessment', 'Take the skills check', 'দক্ষতা যাচাই দিন');
        // The C++ checks say nothing useful about another career, so they are judged only on the main path.
        if (main && f.latest) {
            const { score, total, areas } = f.latest, share = score / total, weak = [...areas].sort((a, b) => a.correct / a.total - b.correct / b.total)[0];
            if (share < 0.75) say(share < 0.5 ? 3 : 2, 'score', `Your last skills check was ${score} out of ${total}. That is ${share < 0.5 ? 'below half' : 'not solid yet'}.`, `শেষ দক্ষতা যাচাইয়ে পেয়েছেন ${n(total)}-এ ${n(score)}। এটি ${share < 0.5 ? 'অর্ধেকেরও কম' : 'এখনো মজবুত নয়'}।`,
                `The weakest area is ${AREAS[weak.id][0]}: ${weak.correct} of ${weak.total} right.`, `সবচেয়ে দুর্বল জায়গা ${AREAS[weak.id][1]}: ${n(weak.total)}টির মধ্যে ${n(weak.correct)}টি ঠিক।`, 'cpp-lesson.html?skill=' + weak.id, 'Study the weakest area first', 'আগে দুর্বলতম অংশ পড়ুন');
            const proud = areas.filter(a => a.rating >= 2 && a.correct / a.total <= 0.5).sort((a, b) => b.rating - a.rating || a.correct - b.correct)[0];
            if (proud) say(2, 'overconfident', `You rated yourself “${RATING[proud.rating][0]}” in ${AREAS[proud.id][0]}, but got ${proud.correct} of ${proud.total} right.`, `${AREAS[proud.id][1]}-এ নিজেকে “${RATING[proud.rating][1]}” বলেছেন, কিন্তু ${n(proud.total)}টির মধ্যে ঠিক হয়েছে ${n(proud.correct)}টি।`, 'Thinking you know something is what stops you from studying it.', '“জানি” ভাবলেই সেটা আর পড়া হয় না।', 'cpp-lesson.html?skill=' + proud.id, 'Go back to this area', 'এই অংশে ফিরে যান');
        }
        if (main && f.comparison) {
            const c = f.comparison;
            if (c.change <= 0) say(3, 'no-gain', `Your follow-up score did not improve: ${c.baselineScore} before, ${c.followupScore} after.`, `পরের পরীক্ষায় উন্নতি হয়নি: আগে ${n(c.baselineScore)}, পরে ${n(c.followupScore)}।`, 'What you did in between did not reach the test. Change how you study, not only how long.', 'মাঝের পড়া পরীক্ষায় কাজে আসেনি। শুধু সময় নয়, পড়ার ধরন বদলান।', 'cpp-roadmap.html', 'Write code for each topic, do not only read', 'প্রতিটি বিষয়ে কোড লিখুন, শুধু পড়বেন না');
            else if (c.gapsAtBaseline && c.gapsClosed / c.gapsAtBaseline < 0.5) say(2, 'gaps-open', `You fixed ${c.gapsClosed} of your ${c.gapsAtBaseline} first mistakes. More than half are still open.`, `প্রথম ${n(c.gapsAtBaseline)}টি ভুলের ${n(c.gapsClosed)}টি ঠিক করেছেন। অর্ধেকের বেশি এখনো বাকি।`, 'The total went up, but old weak points stayed.', 'মোট নম্বর বেড়েছে, কিন্তু পুরোনো দুর্বলতা রয়ে গেছে।', 'cpp.html#progress', 'See which topics are still wrong', 'কোন বিষয় এখনো ভুল দেখুন');
            if (c.regressed) say(2, 'regressed', `${c.regressed} question${c.regressed === 1 ? '' : 's'} you had right before ${c.regressed === 1 ? 'is' : 'are'} wrong now.`, `আগে ঠিক ছিল এমন ${n(c.regressed)}টি প্রশ্ন এখন ভুল হয়েছে।`, 'Either it was a guess the first time, or it has faded.', 'হয় প্রথমবার আন্দাজে হয়েছিল, নয়তো ভুলে গেছেন।', 'cpp.html#progress', 'Review those topics', 'সেই বিষয়গুলো আবার দেখুন');
        } else if (main && !f.comparison && f.baselineAt && f.lessonsPassed >= 3) say(2, 'no-followup', 'You studied, but you cannot show that it worked.', 'পড়েছেন, কিন্তু তাতে কাজ হয়েছে তার প্রমাণ নেই।', 'You took the first test and never took the second one.', 'প্রথম পরীক্ষা দিয়েছেন, পরেরটি দেননি।', 'cpp.html#followup', 'Take the follow-up test', 'পরের পরীক্ষাটি দিন');
        if (f.solved >= 2 && (f.helped + f.revealed) / f.solved > 0.5) say(2, 'help', `You needed help or the answer in ${f.helped + f.revealed} of ${f.solved} finished challenges.`, `শেষ করা ${n(f.solved)}টি challenge-এর ${n(f.helped + f.revealed)}টিতে সাহায্য বা উত্তর লেগেছে।`, 'An interview has no hint button. Solving it alone is the real test.', 'Interview-তে hint-এর বোতাম নেই। একা সমাধান করাই আসল পরীক্ষা।', 'cpp-lesson.html?skill=cpp_basics', 'Solve the next one without help', 'পরেরটি সাহায্য ছাড়া করুন');
        if (main && f.studiedNotPassed) say(f.studiedNotPassed >= 3 ? 2 : 1, 'unchecked', `${f.studiedNotPassed} lesson${f.studiedNotPassed === 1 ? ' is' : 's are'} marked as studied without a passed check.`, `${n(f.studiedNotPassed)}টি lesson পড়া বলে চিহ্নিত, কিন্তু check পাস হয়নি।`, 'Reading feels like learning. The check shows whether it stayed.', 'পড়লে মনে হয় শেখা হয়ে গেছে। মনে আছে কি না তা check-এ বোঝা যায়।', 'cpp-roadmap.html', 'Pass those checks', 'ওই check-গুলো পাস করুন');
        if (f.unfinished) say(1, 'unfinished', `${f.unfinished} challenge${f.unfinished === 1 ? ' was' : 's were'} started and left.`, `${n(f.unfinished)}টি challenge শুরু করে ফেলে রেখেছেন।`, 'The hard part is usually where the learning is.', 'কঠিন জায়গাতেই সাধারণত আসল শেখা।', 'cpp-lesson.html?skill=cpp_basics', 'Finish what you started', 'শুরু করা কাজ শেষ করুন');
        if (f.sector && f.sector.id !== 'software-engineer') {
            const s = f.sector;
            if (!s.labsDone) say(3, 'no-labs', `You have not solved any of the ${s.labs} labs in your field.`, `আপনার ক্ষেত্রের ${n(s.labs)}টি ল্যাবের একটিও করেননি।`, 'Reading about the job is not doing the job.', 'কাজ নিয়ে পড়া আর কাজ করা এক নয়।', 'sectors.html#' + s.id, 'Solve the first lab', 'প্রথম ল্যাব করুন');
            else if (s.ticked && s.labsDone < s.ticked) say(2, 'ticked', `You ticked ${s.ticked} modules as learned but solved only ${s.labsDone} labs.`, `${n(s.ticked)}টি মডিউল শেখা বলে টিক দিয়েছেন, কিন্তু ল্যাব করেছেন মাত্র ${n(s.labsDone)}টি।`, 'A tick is your opinion. A solved lab is proof.', 'টিক আপনার মতামত। সমাধান করা ল্যাব প্রমাণ।', 'sectors.html#' + s.id, 'Do the labs of the ticked modules', 'টিক দেওয়া মডিউলের ল্যাব করুন');
        }
        if (main && f.firstDay >= 14 && f.lessonTotal > f.lessonsPassed) {
            const left = f.lessonTotal - f.lessonsPassed;
            if (!f.passed28) say(2, 'pace', `No lesson passed in the last 4 weeks, and ${left} are left.`, `গত ৪ সপ্তাহে একটি lesson-ও পাস করেননি, বাকি ${n(left)}টি।`, 'At this pace the syllabus never ends.', 'এই গতিতে syllabus কখনো শেষ হবে না।', 'cpp-roadmap.html', 'Pass one lesson this week', 'এই সপ্তাহে একটি lesson পাস করুন');
            else { const weeks = Math.ceil(left / (f.passed28 / 4)); if (weeks > 13) say(1, 'pace', `At your pace of the last 4 weeks, the ${left} lessons left need about ${weeks} more weeks.`, `গত ৪ সপ্তাহের গতিতে বাকি ${n(left)}টি lesson-এ আরও প্রায় ${n(weeks)} সপ্তাহ লাগবে।`, 'The plan is 2 to 3 months. This is simple arithmetic, not a forecast.', 'পরিকল্পনা ২ থেকে ৩ মাসের। এটি সাধারণ হিসাব, ভবিষ্যদ্বাণী নয়।', 'journey.html#plan', 'Add study hours or accept a later date', 'সময় বাড়ান, নয়তো দেরি মেনে নিন'); }
        }
        return out.map((x, i) => ({ ...x, i })).sort((a, b) => b.level - a.level || a.i - b.i).map(({ i, ...x }) => x);
    }

    // Only things a record can prove. An empty list is a real answer and is shown as one.
    function earned(f) {
        const out = [], n = bnDigits, c = f.comparison;
        if (c && c.change >= 2) out.push([`Your matched test score rose from ${c.baselineScore} to ${c.followupScore} out of ${c.total}. Retaking a test can help a little by itself.`, `মিলানো পরীক্ষায় নম্বর ${n(c.total)}-এ ${n(c.baselineScore)} থেকে ${n(c.followupScore)} হয়েছে। আবার পরীক্ষা দেওয়াতেই নম্বর একটু বাড়তে পারে।`]);
        if (f.latest && f.latest.score / f.latest.total >= 0.75) out.push([`${f.latest.score} of ${f.latest.total} on your last skills check. It covers 4 areas only, not the whole job.`, `শেষ দক্ষতা যাচাইয়ে ${n(f.latest.total)}-এ ${n(f.latest.score)}। এটি মাত্র ৪টি ক্ষেত্র দেখে, পুরো পেশা নয়।`]);
        if (f.alone) out.push([`${f.alone} challenge${f.alone === 1 ? '' : 's'} solved alone, with no hint and no AI before the answer.`, `${n(f.alone)}টি challenge একা সমাধান, উত্তরের আগে কোনো hint বা AI ছাড়া।`]);
        if (f.lessonsPassed) out.push([`${f.lessonsPassed} lesson check${f.lessonsPassed === 1 ? '' : 's'} passed. A passed check is a start, not mastery.`, `${n(f.lessonsPassed)}টি lesson-এর check পাস। এটি শুরু, পুরো দখল নয়।`]);
        if (f.sector?.labsDone) out.push([`${f.sector.labsDone} of ${f.sector.labs} labs solved in your field.`, `আপনার ক্ষেত্রের ${n(f.sector.labs)}টি ল্যাবের ${n(f.sector.labsDone)}টি সমাধান।`]);
        return out;
    }
    function headline(f, points) {
        const first = points.filter(p => p.level === 3).length;
        if (!f.started) return { level: 'bad', text: ['There is no proof of learning yet.', 'শেখার কোনো প্রমাণ এখনো নেই।'] };
        if (first) return { level: 'bad', text: [`You are not on track yet. ${first} thing${first === 1 ? '' : 's'} must change first.`, `আপনি এখনো ঠিক পথে নেই। আগে ${bnDigits(first)}টি জিনিস বদলাতে হবে।`] };
        if (points.length) return { level: 'warn', text: ['You are moving, but the weak points below will cost you in an interview.', 'এগোচ্ছেন, তবে নিচের দুর্বলতাগুলো interview-তে ভোগাবে।'] };
        return { level: 'good', text: ['No weak point shows in these records. Take harder work: these checks are only the basics.', 'এই record-এ কোনো দুর্বলতা দেখা যাচ্ছে না। আরও কঠিন কাজ নিন: এই যাচাইগুলো শুধু ভিত্তি।'] };
    }
    // A made-up learner, used only when someone presses "Show an example". Never saved, never mixed with real records.
    function sample() {
        const area = (id, correct, rating) => ({ id, correct, total: 4, rating });
        return { started: true, lastDay: 1, activeDays14: 4, activeDays: 17, weeks: [1, 3, 4, 2, 0, 3, 2, 2].map((days, i) => ({ back: 7 - i, days })), lessonsPassed: 9, lessonTotal: 45, passed28: 3, firstDay: 55, studiedNotPassed: 3, checkFailed: 2,
            latest: { kind: 'followup', score: 9, total: 16, at: null, areas: [area('cpp_basics', 3, 2), area('dsa', 1, 2), area('debugging', 2, 1), area('git', 3, 1)] },
            comparison: { baselineScore: 6, followupScore: 9, total: 16, change: 3, gapsAtBaseline: 10, gapsClosed: 4, correctAtBaseline: 6, regressed: 1, byCompetency: { cpp_basics: { before: 2, after: 3, items: 4 }, dsa: { before: 1, after: 1, items: 4 }, debugging: { before: 1, after: 2, items: 4 }, git: { before: 2, after: 3, items: 4 } } },
            baselineAt: null, solved: 3, alone: 1, helped: 2, revealed: 0, unfinished: 1, aiReplies: 12, sector: null };
    }
    return { AREAS, facts, criticism, earned, headline, sample, bnDigits };
})();
if (typeof module !== 'undefined') module.exports = ImpactReview;
