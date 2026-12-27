// Honest review of the learner's own saved records. Fixed rules only: no AI, no network, no guesses.
// It criticises the work and the habits, never the person, and every line names its proof and the next step.
const ImpactReview = (() => {
    const DAY = 86400000;
    const AREAS = { cpp_basics: ['C++ basics', 'C++-এর শুরুর বিষয়'], dsa: ['Data structures and algorithms', 'Data structure ও algorithm'], debugging: ['Debugging and testing', 'Debugging ও testing'], git: ['Git', 'Git'] };
    const RATING = [['Not tried yet', 'এখনো করিনি'], ['Learning the basics', 'শুরুর বিষয়গুলো শিখছি'], ['Can do with help', 'সাহায্য নিয়ে পারি'], ['Can show my work', 'নিজের কাজ দেখাতে পারি']];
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
            say(3, 'nothing', 'There is no work here to judge yet.', 'আপনি এখানে এখনো এমন কিছু করেননি, যা দেখে কিছু বলা যায়।', 'Plans and interest are not proof. One finished lesson or lab is.', 'পরিকল্পনা বা আগ্রহ থাকলেই প্রমাণ হয় না। একটি পাঠ বা ল্যাব শেষ করলে তবেই প্রমাণ হয়।',
                main ? 'cpp.html#assessment' : 'sectors.html#' + f.sector.id, main ? 'Take the 15-minute skills check' : 'Open the first module', main ? '১৫ মিনিটের দক্ষতা যাচাই দিন' : 'প্রথম মডিউল খুলুন');
            return out;
        }
        if (f.lastDay >= 7) say(3, 'stopped', `You have done nothing here for ${f.lastDay} days.`, `${n(f.lastDay)} দিন ধরে আপনি এখানে কিছুই করেননি।`, 'Skills fade without use. Long breaks mean learning the same thing twice.', 'চর্চা না করলে মানুষ ভুলে যায়। অনেক দিন থেমে থাকলে একই জিনিস আবার শিখতে হয়।', main ? 'cpp-roadmap.html' : 'sectors.html#' + f.sector.id, 'Do one small task today', 'আজই একটি ছোট কাজ করুন');
        else if (f.firstDay >= 13 && f.activeDays14 < 5) say(2, 'rhythm', `You studied on only ${f.activeDays14} of the last 14 days.`, `গত ১৪ দিনের মধ্যে আপনি মাত্র ${n(f.activeDays14)} দিন পড়েছেন।`, 'A syllabus of 2 to 3 months assumes study on most days. At this rhythm it will take far longer.', 'সিলেবাসটি ২ থেকে ৩ মাসের, যদি বেশির ভাগ দিন পড়েন। এভাবে চললে অনেক বেশি সময় লাগবে।', 'journey.html#plan', 'Set hours you can really keep', 'সত্যিই যতটা সময় দিতে পারবেন, সেটুকু ঠিক করুন');
        if (main && !f.latest) say(3, 'unmeasured', 'You have never tested yourself here.', 'আপনি এখানে একবারও নিজের দক্ষতা যাচাই করেননি।', 'Without a check, you only have a feeling about your level, and so do we.', 'যাচাই না দিলে আপনার লেভেল কত, তা শুধু আন্দাজ করা যায়। আপনিও ঠিক জানেন না, আমরাও না।', 'cpp.html#assessment', 'Take the skills check', 'দক্ষতা যাচাই দিন');
        // The C++ checks say nothing useful about another career, so they are judged only on the main path.
        if (main && f.latest) {
            const { score, total, areas } = f.latest, share = score / total, weak = [...areas].sort((a, b) => a.correct / a.total - b.correct / b.total)[0];
            if (share < 0.75) say(share < 0.5 ? 3 : 2, 'score', `Your last skills check was ${score} out of ${total}. That is ${share < 0.5 ? 'below half' : 'not solid yet'}.`, `শেষ দক্ষতা যাচাইয়ে আপনি ${n(total)}-এর মধ্যে ${n(score)} পেয়েছেন। এটি ${share < 0.5 ? 'অর্ধেকেরও কম' : 'এখনো যথেষ্ট ভালো নয়'}।`,
                `The weakest area is ${AREAS[weak.id][0]}: ${weak.correct} of ${weak.total} right.`, `সবচেয়ে দুর্বল জায়গা ${AREAS[weak.id][1]}: ${n(weak.total)}টির মধ্যে মাত্র ${n(weak.correct)}টি ঠিক।`, 'cpp-lesson.html?skill=' + weak.id, 'Study the weakest area first', 'আগে সবচেয়ে দুর্বল অংশটি পড়ুন');
            const proud = areas.filter(a => a.rating >= 2 && a.correct / a.total <= 0.5).sort((a, b) => b.rating - a.rating || a.correct - b.correct)[0];
            if (proud) say(2, 'overconfident', `You rated yourself “${RATING[proud.rating][0]}” in ${AREAS[proud.id][0]}, but got ${proud.correct} of ${proud.total} right.`, `${AREAS[proud.id][1]} নিয়ে আপনি বলেছেন “${RATING[proud.rating][1]}”, কিন্তু ${n(proud.total)}টির মধ্যে ঠিক হয়েছে ${n(proud.correct)}টি।`, 'Thinking you know something is what stops you from studying it.', '“আমি তো জানি” ভাবলে সেটি আর পড়া হয় না।', 'cpp-lesson.html?skill=' + proud.id, 'Go back to this area', 'এই অংশটি আবার পড়ুন');
        }
        if (main && f.comparison) {
            const c = f.comparison;
            if (c.change <= 0) say(3, 'no-gain', `Your follow-up score did not improve: ${c.baselineScore} before, ${c.followupScore} after.`, `পরের পরীক্ষায় আপনার নম্বর বাড়েনি: আগে ছিল ${n(c.baselineScore)}, পরে ${n(c.followupScore)}।`, 'What you did in between did not reach the test. Change how you study, not only how long.', 'মাঝখানে যা পড়েছেন, পরীক্ষায় তা কাজে আসেনি। শুধু সময় বাড়ালে হবে না, পড়ার ধরনও বদলান।', 'cpp-roadmap.html', 'Write code for each topic, do not only read', 'শুধু পড়বেন না, প্রতিটি বিষয়ে কোড লিখুন');
            else if (c.gapsAtBaseline && c.gapsClosed / c.gapsAtBaseline < 0.5) say(2, 'gaps-open', `You fixed ${c.gapsClosed} of your ${c.gapsAtBaseline} first mistakes. More than half are still open.`, `প্রথমবারের ${n(c.gapsAtBaseline)}টি ভুলের মধ্যে ${n(c.gapsClosed)}টি ঠিক করেছেন। অর্ধেকের বেশি এখনো বাকি।`, 'The total went up, but old weak points stayed.', 'মোট নম্বর বেড়েছে, কিন্তু আগের দুর্বল জায়গাগুলো রয়ে গেছে।', 'cpp.html#progress', 'See which topics are still wrong', 'কোন বিষয়গুলো এখনো ভুল হচ্ছে, দেখুন');
            if (c.regressed) say(2, 'regressed', `${c.regressed} question${c.regressed === 1 ? '' : 's'} you had right before ${c.regressed === 1 ? 'is' : 'are'} wrong now.`, `আগে ঠিক করেছিলেন, এমন ${n(c.regressed)}টি প্রশ্ন এবার ভুল হয়েছে।`, 'Either it was a guess the first time, or it has faded.', 'হয় প্রথমবার আন্দাজে ঠিক হয়েছিল, না হয় এর মধ্যে ভুলে গেছেন।', 'cpp.html#progress', 'Review those topics', 'ওই বিষয়গুলো আবার দেখুন');
        } else if (main && !f.comparison && f.baselineAt && f.lessonsPassed >= 3) say(2, 'no-followup', 'You studied, but you cannot show that it worked.', 'আপনি পড়েছেন, কিন্তু তাতে কাজ হয়েছে কি না, দেখাতে পারছেন না।', 'You took the first test and never took the second one.', 'আপনি প্রথম পরীক্ষা দিয়েছেন, কিন্তু পরেরটি আর দেননি।', 'cpp.html#followup', 'Take the follow-up test', 'পরের পরীক্ষাটি দিন');
        if (f.solved >= 2 && (f.helped + f.revealed) / f.solved > 0.5) say(2, 'help', `You needed help or the answer in ${f.helped + f.revealed} of ${f.solved} finished challenges.`, `শেষ করা ${n(f.solved)}টি challenge-এর মধ্যে ${n(f.helped + f.revealed)}টিতে আপনার সাহায্য লেগেছে বা উত্তর দেখতে হয়েছে।`, 'An interview has no hint button. Solving it alone is the real test.', 'ইন্টারভিউতে হিন্টের বোতাম থাকে না। একা সমাধান করতে পারাই আসল পরীক্ষা।', 'cpp-lesson.html?skill=cpp_basics', 'Solve the next one without help', 'পরেরটি কারও সাহায্য ছাড়া করুন');
        if (main && f.studiedNotPassed) say(f.studiedNotPassed >= 3 ? 2 : 1, 'unchecked', `${f.studiedNotPassed} lesson${f.studiedNotPassed === 1 ? ' is' : 's are'} marked as studied without a passed check.`, `${n(f.studiedNotPassed)}টি পাঠ পড়েছেন বলে জানিয়েছেন, কিন্তু কুইজে পাস করেননি।`, 'Reading feels like learning. The check shows whether it stayed.', 'পড়লে মনে হয় শেখা হয়ে গেছে। আসলে মনে আছে কি না, তা কুইজ দিলে বোঝা যায়।', 'cpp-roadmap.html', 'Pass those checks', 'ওই কুইজগুলো পাস করুন');
        if (f.unfinished) say(1, 'unfinished', `${f.unfinished} challenge${f.unfinished === 1 ? ' was' : 's were'} started and left.`, `${n(f.unfinished)}টি challenge শুরু করে আর শেষ করেননি।`, 'The hard part is usually where the learning is.', 'যেখানে আটকে যান, সাধারণত সেখানেই সবচেয়ে বেশি শেখা হয়।', 'cpp-lesson.html?skill=cpp_basics', 'Finish what you started', 'যেগুলো শুরু করেছেন, শেষ করুন');
        if (f.sector && f.sector.id !== 'software-engineer') {
            const s = f.sector;
            if (!s.labsDone) say(3, 'no-labs', `You have not solved any of the ${s.labs} labs in your field.`, `আপনার সেক্টরে ${n(s.labs)}টি ল্যাব আছে, এখনো একটিও করেননি।`, 'Reading about the job is not doing the job.', 'কাজ নিয়ে পড়া আর কাজটি করা এক কথা নয়।', 'sectors.html#' + s.id, 'Solve the first lab', 'প্রথম ল্যাবটি করুন');
            else if (s.ticked && s.labsDone < s.ticked) say(2, 'ticked', `You ticked ${s.ticked} modules as learned but solved only ${s.labsDone} labs.`, `${n(s.ticked)}টি মডিউল শিখেছেন বলে টিক দিয়েছেন, কিন্তু ল্যাব করেছেন মাত্র ${n(s.labsDone)}টি।`, 'A tick is your opinion. A solved lab is proof.', 'টিক দেওয়া আপনার নিজের কথা। ল্যাব শেষ করা হলো প্রমাণ।', 'sectors.html#' + s.id, 'Do the labs of the ticked modules', 'যে মডিউলে টিক দিয়েছেন, সেগুলোর ল্যাব করুন');
        }
        if (main && f.firstDay >= 14 && f.lessonTotal > f.lessonsPassed) {
            const left = f.lessonTotal - f.lessonsPassed;
            if (!f.passed28) say(2, 'pace', `No lesson passed in the last 4 weeks, and ${left} are left.`, `গত ৪ সপ্তাহে একটি পাঠও পাস করেননি। এখনো ${n(left)}টি বাকি।`, 'At this pace the syllabus never ends.', 'এভাবে চললে সিলেবাস কোনো দিন শেষ হবে না।', 'cpp-roadmap.html', 'Pass one lesson this week', 'এই সপ্তাহে একটি পাঠ পাস করুন');
            else { const weeks = Math.ceil(left / (f.passed28 / 4)); if (weeks > 13) say(1, 'pace', `At your pace of the last 4 weeks, the ${left} lessons left need about ${weeks} more weeks.`, `গত ৪ সপ্তাহ যেভাবে এগিয়েছেন, সেভাবে চললে বাকি ${n(left)}টি পাঠ শেষ করতে আরও প্রায় ${n(weeks)} সপ্তাহ লাগবে।`, 'The plan is 2 to 3 months. This is simple arithmetic, not a forecast.', 'পরিকল্পনাটি ২ থেকে ৩ মাসের। এটি শুধু সাধারণ একটি হিসাব, ঠিক এমনই হবে তা নয়।', 'journey.html#plan', 'Add study hours or accept a later date', 'পড়ার সময় বাড়ান, না হয় দেরি হবে মেনে নিন'); }
        }
        return out.map((x, i) => ({ ...x, i })).sort((a, b) => b.level - a.level || a.i - b.i).map(({ i, ...x }) => x);
    }

    // Only things a record can prove. An empty list is a real answer and is shown as one.
    function earned(f) {
        const out = [], n = bnDigits, c = f.comparison;
        if (c && c.change >= 2) out.push([`Your matched test score rose from ${c.baselineScore} to ${c.followupScore} out of ${c.total}. Retaking a test can help a little by itself.`, `একই রকম দুটি পরীক্ষায় আপনার নম্বর ${n(c.total)}-এর মধ্যে ${n(c.baselineScore)} থেকে বেড়ে ${n(c.followupScore)} হয়েছে। তবে দ্বিতীয়বার পরীক্ষা দিলে এমনিতেই নম্বর একটু বাড়তে পারে।`]);
        if (f.latest && f.latest.score / f.latest.total >= 0.75) out.push([`${f.latest.score} of ${f.latest.total} on your last skills check. It covers 4 areas only, not the whole job.`, `শেষ দক্ষতা যাচাইয়ে ${n(f.latest.total)}-এর মধ্যে ${n(f.latest.score)} পেয়েছেন। এতে শুধু ৪টি বিষয় দেখা হয়, পুরো চাকরির কাজ নয়।`]);
        if (f.alone) out.push([`${f.alone} challenge${f.alone === 1 ? '' : 's'} solved alone, with no hint and no AI before the answer.`, `${n(f.alone)}টি challenge একাই সমাধান করেছেন, উত্তর দেওয়ার আগে কোনো হিন্ট বা AI ছাড়া।`]);
        if (f.lessonsPassed) out.push([`${f.lessonsPassed} lesson check${f.lessonsPassed === 1 ? '' : 's'} passed. A passed check is a start, not mastery.`, `${n(f.lessonsPassed)}টি পাঠের কুইজে পাস করেছেন। এটি শুরু মাত্র, পুরোটা শেখা নয়।`]);
        if (f.sector?.labsDone) out.push([`${f.sector.labsDone} of ${f.sector.labs} labs solved in your field.`, `আপনার সেক্টরের ${n(f.sector.labs)}টি ল্যাবের মধ্যে ${n(f.sector.labsDone)}টি শেষ করেছেন।`]);
        return out;
    }
    function headline(f, points) {
        const first = points.filter(p => p.level === 3).length;
        if (!f.started) return { level: 'bad', text: ['There is no proof of learning yet.', 'আপনি কিছু শিখেছেন, এখনো তার কোনো প্রমাণ নেই।'] };
        if (first) return { level: 'bad', text: [`You are not on track yet. ${first} thing${first === 1 ? '' : 's'} must change first.`, `আপনি এখনো ঠিক পথে নেই। আগে ${bnDigits(first)}টি জিনিস বদলাতে হবে।`] };
        if (points.length) return { level: 'warn', text: ['You are moving, but the weak points below will cost you in an interview.', 'আপনি এগোচ্ছেন, তবে নিচের দুর্বল জায়গাগুলোর জন্য ইন্টারভিউতে আটকে যাবেন।'] };
        return { level: 'good', text: ['No weak point shows in these records. Take harder work: these checks are only the basics.', 'এখানে কোনো দুর্বল জায়গা দেখা যাচ্ছে না। এবার আরও কঠিন কাজ করুন, কারণ এই যাচাইগুলোতে শুধু শুরুর বিষয় থাকে।'] };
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
