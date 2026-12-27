// Skills check and personal roadmap for the 24 sectors and the Software Engineer path, without any page code, so the tests can use it too.
// No AI and no server: the questions are written by us and the rules below are fixed.
// Questions and the professional standard of a sector are in careers/sector-checks/<id>.js.
const SectorChecks = (() => {
    const loaded = {}, waiting = {};
    function load(id) {
        if (loaded[id]) return Promise.resolve(loaded[id]);
        return waiting[id] ||= new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = 'careers/sector-checks/' + id + '.js';
            script.onload = () => loaded[id] ? resolve(loaded[id]) : reject(new Error('Check file is empty'));
            script.onerror = () => { delete waiting[id]; script.remove(); reject(new Error('Check file did not load')); };
            document.head.append(script);
        });
    }
    // Short form used by the check files: [module, question, options (right one first), why, code]. Pages mix the options.
    function list(rows) {
        const count = {};
        return rows.map(([module, q, options, why, code]) => ({ id: module + '-' + (count[module] = (count[module] || 0) + 1), module, q, options, answer: 0, why, ...(code ? { code } : {}) }));
    }
    // The essential skills: [module, must-have skills such as '1' or '12', skill 1, skill 2 or null, harder question,
    // options, why, code]. Skill k of a module is tested by question <module>-k. The harder question, <module>-deep,
    // is asked only when the others are right.
    function skills(id, rows) {
        const check = loaded[id]; check.skills = [];
        for (const [module, must, one, two, q, options, why, code] of rows) {
            [one, two].forEach((text, i) => { if (text) check.skills.push({ id: module + '-' + (i + 1), module, text, must: must.includes(String(i + 1)) }); });
            check.questions.push({ id: module + '-deep', module, deep: true, q, options, answer: 0, why, ...(code ? { code } : {}) });
        }
    }
    return { loaded, load, list, skills, add: check => { loaded[check.id] = check; } };
})();
const SectorPlan = (() => {
    const KEY = 'skillbridge.sectorPlans.v1', DAY = 86400000;
    const days = m => m.plan.reduce((sum, step) => sum + step.days, 0);
    const isMap = x => Boolean(x) && typeof x === 'object' && !Array.isArray(x);
    const empty = () => ({ checks: [], hours: 3, daysPerWeek: 6, start: null, proof: {} });
    const isDate = x => typeof x === 'string' && /^\d{4}-\d\d-\d\d$/.test(x) && Number.isFinite(Date.parse(x + 'T00:00:00Z'));

    // ---- saved state. Reading never changes it. Unreadable data is an error, so a page can say so and not overwrite it.
    function readAll(storage = localStorage) {
        const value = JSON.parse(storage.getItem(KEY) || '{}');
        if (!isMap(value)) throw new Error('Unreadable plan');
        return value;
    }
    function read(id, storage = localStorage) {
        const s = readAll(storage)[id], out = empty(); if (!isMap(s)) return out;
        if (Array.isArray(s.checks)) out.checks = s.checks.filter(c => isMap(c) && Number.isFinite(Date.parse(c.at)) && isMap(c.results));
        if (Number.isInteger(s.hours) && s.hours >= 1 && s.hours <= 10) out.hours = s.hours;
        if (Number.isInteger(s.daysPerWeek) && s.daysPerWeek >= 1 && s.daysPerWeek <= 7) out.daysPerWeek = s.daysPerWeek;
        if (isDate(s.start)) out.start = s.start;
        if (isMap(s.proof)) for (const [k, p] of Object.entries(s.proof)) if (isMap(p)) out.proof[k] = { done: Array.isArray(p.done) ? p.done.filter(Number.isInteger) : [], link: typeof p.link === 'string' ? p.link : '' };
        if (isMap(s.draft) && isMap(s.draft.picks)) out.draft = { claims: isMap(s.draft.claims) ? s.draft.claims : {}, picks: s.draft.picks };
        return out;
    }
    function save(id, patch, storage = localStorage) {
        const all = readAll(storage), next = { ...read(id, storage), ...patch };
        if (!next.draft) delete next.draft;
        all[id] = next; storage.setItem(KEY, JSON.stringify(all)); return next;
    }

    // ---- the check, in two steps. First the learner says for every essential skill what they have done with it.
    // Then questions test that claim. A skill they have never done gets no question: it is simply new to them.
    // claims: { skillId: 0 to 3 }. picks: { questionId: option index, or -1 for "I don't know" }.
    const CLAIMS = [['Never done it', 'কখনো করিনি'], ['With a tutorial or help', 'টিউটোরিয়াল দেখে বা সাহায্য নিয়ে করেছি'], ['Alone', 'একা করেছি'], ['In real work, and I can explain it', 'আসল কাজে করেছি, অন্যকে বোঝাতেও পারি']];
    // Options are shown in a mixed order that changes with each attempt, so the place of the right answer says nothing.
    function order(question, attempt = 0) {
        let h = 2166136261; for (const ch of question.id + '#' + attempt) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
        const list = question.options.map((_, i) => i);
        for (let i = list.length - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0; const j = h % (i + 1); [list[i], list[j]] = [list[j], list[i]]; }
        return list;
    }
    // The questions a module needs now: one for each claimed skill, then the harder one if those are all right.
    function asked(check, claims, picks, moduleId) {
        const first = check.skills.filter(k => k.module === moduleId && claims[k.id] > 0).map(k => check.questions.find(q => q.id === k.id));
        return first.length && first.every(q => picks[q.id] === q.answer) ? [...first, check.questions.find(q => q.id === moduleId + '-deep')] : first;
    }
    function grade(check, claims, picks, at = new Date().toISOString()) {
        const results = {}, kept = {}, said = {};
        for (const k of check.skills) { const c = claims[k.id]; if (!Number.isInteger(c) || c < 0 || c > 3) throw new Error('No claim: ' + k.id); said[k.id] = c; }
        for (const moduleId of new Set(check.skills.map(k => k.module))) for (const q of asked(check, said, picks, moduleId)) {
            const p = picks[q.id]; if (!Number.isInteger(p) || p < -1 || p >= q.options.length) throw new Error('Unanswered: ' + q.id);
            kept[q.id] = p; results[q.id] = p === -1 ? 'unsure' : p === q.answer ? 'right' : 'wrong';
        }
        return { at, claims: said, results, picks: kept };
    }
    const score = result => Object.values(result.results).filter(x => x === 'right').length;
    // Checks saved before the essential skills existed have two answers for each module and no claims.
    const isOld = result => Boolean(result) && !isMap(result.claims);

    // One skill. missing: never done. gap: claimed, but the question was missed. basic: first question right, harder
    // one missed. solid: both right. over: the learner said "alone" or more and missed the first question.
    const POINTS = { missing: 0, gap: 0, basic: 0.5, solid: 1 };
    function skillStates(check, result) {
        if (!result || isOld(result)) return [];
        return check.skills.map(skill => {
            const claim = Number(result.claims[skill.id]) || 0, core = result.results[skill.id], deep = result.results[skill.module + '-deep'];
            const state = !claim ? 'missing' : core !== 'right' ? 'gap' : deep === 'right' ? 'solid' : 'basic';
            return { skill, claim, state, points: POINTS[state], over: claim >= 2 && state === 'gap' };
        });
    }
    // strong: every skill of the module is solid. gap: none was shown. partial: between them. unknown: no check yet.
    function moduleState(check, result, moduleId) {
        if (!result) return 'unknown';
        if (isOld(result)) {
            const qs = check.questions.filter(q => q.module === moduleId && !q.deep), right = qs.filter(q => result.results[q.id] === 'right').length;
            return right === qs.length ? 'strong' : right ? 'partial' : 'gap';
        }
        const points = skillStates(check, result).filter(x => x.skill.module === moduleId).map(x => x.points);
        return points.every(p => p === 1) ? 'strong' : points.some(Boolean) ? 'partial' : 'gap';
    }

    // ---- the level. Our own rule, written out in docs/sector-labs.md. Missing must-have skills hold the level down,
    // whatever the rest of the score is, and so does knowledge without practice.
    const LEVELS = [
        { name: ['New to this field', 'এই বিষয়ে একদম নতুন'], about: ['You start from the first module. That is a normal place to start.', 'আপনি প্রথম মডিউল থেকে শুরু করবেন। সবাই এখান থেকেই শুরু করে।'] },
        { name: ['Beginner', 'শুরুর লেভেল'], about: ['You know some of the basics, but you cannot rely on them yet.', 'শুরুর কিছু বিষয় আপনি জানেন, কিন্তু এখনো ততটা পাকা নয়।'] },
        { name: ['Intermediate', 'মাঝারি লেভেল'], about: ['The basics hold. The core skills of the job still have gaps.', 'শুরুর বিষয়গুলো আপনি ভালো পারেন। কাজের আসল দক্ষতায় এখনো কিছু শেখা বাকি।'] },
        { name: ['Upper intermediate', 'মাঝারির ওপরে'], about: ['You showed the basics and the core skills. The advanced part and your proof of work decide what comes next.', 'শুরুর বিষয় ও কাজের আসল দক্ষতা, দুটোই আপনি পেরেছেন। এবার কঠিন অংশ শিখুন আর নিজের কাজ দেখানোর মতো করে তৈরি করুন।'] },
        { name: ['Advanced', 'উঁচু লেভেল'], about: ['You answered at every level of this path. Now real work and criticism from professionals teach you more than this check.', 'সব লেভেলের প্রশ্নেই আপনি ভালো করেছেন। এখন এই যাচাইয়ের চেয়ে আসল কাজ আর অভিজ্ঞ মানুষের মতামত থেকেই বেশি শিখবেন।'] }
    ];
    function level(sector, check, result) {
        const skills = skillStates(check, result); if (!skills.length) return null;
        const stage = Object.fromEntries(sector.modules.map(m => [m.id, m.level])), of = l => skills.filter(x => stage[x.skill.module] === l);
        const share = l => { const list = of(l); return list.length ? list.reduce((n, x) => n + x.points, 0) / list.length : 1; };
        const must = skills.filter(x => x.skill.must), shown = skills.filter(x => x.points), alone = shown.filter(x => x.claim >= 2).length;
        const steps = [share(1) >= 0.25, share(1) >= 0.7 && must.every(x => stage[x.skill.module] > 1 || x.points), share(2) >= 0.6 && must.every(x => x.points), share(1) >= 0.9 && share(2) >= 0.8 && share(3) >= 0.7 && must.every(x => x.points === 1)];
        const known = steps.indexOf(false) < 0 ? 4 : steps.indexOf(false), hands = known > 2 && alone < shown.length * 0.6, index = hands ? 2 : known;
        // What stands between the learner and the next level, the must-have and the weakest first.
        const reach = Math.max(1, Math.min(3, index)), next = index === 4 ? [] : skills.filter(x => hands ? x.claim < 2 : x.points < 1 && (stage[x.skill.module] <= reach || (index > 1 && x.skill.must)))
            .sort((a, b) => stage[a.skill.module] - stage[b.skill.module] || b.skill.must - a.skill.must || a.points - b.points).slice(0, 5);
        return { index, ...LEVELS[index], hands, next, shares: [share(1), share(2), share(3)], counts: { solid: skills.filter(x => x.state === 'solid').length, basic: skills.filter(x => x.state === 'basic').length, gap: skills.filter(x => x.state === 'gap').length, missing: skills.filter(x => x.state === 'missing').length, total: skills.length, over: skills.filter(x => x.over).length } };
    }

    // ---- proof. A tick is a claim. A module counts as proved only with its labs finished, every "move on" line
    // confirmed and a link to the learner's own work.
    function moduleProof(sector, m, state, progress) {
        if (sector.syllabus) { const done = m.labs.filter(id => progress.labs[sector.id + '/' + id]).length; return { labs: done, labTotal: m.labs.length, lines: 0, lineTotal: 0, linked: false, claimed: false, proved: done === m.labs.length, started: done > 0 }; }
        const p = state.proof[m.id] || { done: [], link: '' }, labs = m.labs.filter(id => progress.labs[sector.id + '/' + id]);
        const lines = m.done.filter((_, i) => p.done.includes(i)).length, claimed = Boolean(progress.modules[sector.id + '/' + m.id]);
        const linked = /^https?:\/\/[^\s/]+\.[^\s]+$/i.test(p.link);
        return { labs: labs.length, labTotal: m.labs.length, lines, lineTotal: m.done.length, linked, claimed, proved: labs.length === m.labs.length && lines === m.done.length && linked, started: labs.length > 0 || lines > 0 || linked || claimed };
    }

    // ---- the roadmap. The days of a module follow from its skills: missing skills need all of its days, basic ones
    // about two thirds, solid ones a third. A module is never removed: questions cannot prove that somebody can do the
    // work, so its labs and build stay.
    function needed(check, result, m) {
        const full = days(m); if (!result) return full;
        if (isOld(result)) return moduleState(check, result, m.id) === 'strong' ? Math.max(1, Math.ceil(full / 3)) : full;
        const own = skillStates(check, result).filter(x => x.skill.module === m.id), known = own.reduce((n, x) => n + x.points, 0) / own.length;
        return Math.max(1, Math.ceil(full * (1 - known * 2 / 3) - 1e-9));
    }
    // One study day in the sector content is 3 to 4 hours; 3.5 is used here.
    function roadmap(sector, check, state, progress, today) {
        const last = state.checks.at(-1) || null, perDay = state.hours / 3.5;
        let used = 0, whole = 0;
        // Work that is left can only start today or later, also when the plan began earlier.
        const start = state.start && state.start > today ? state.start : today;
        const rows = sector.modules.map(m => {
            const level = moduleState(check, last, m.id), proof = moduleProof(sector, m, state, progress), full = days(m);
            const need = needed(check, last, m), planned = proof.proved ? 0 : need, mine = planned ? Math.max(1, Math.ceil(planned / perDay)) : 0;
            whole += Math.max(1, Math.ceil(need / perDay));
            const row = { module: m, state: level, proof, fullDays: full, days: mine, from: used + 1, to: used + mine, skills: skillStates(check, last).filter(x => x.skill.module === m.id) };
            if (mine) { row.startDate = date(start, used, state.daysPerWeek); row.endDate = date(start, used + mine - 1, state.daysPerWeek); }
            // The plan steps of the module, spread over the days this learner needs. Solid skills go straight to the work.
            if (mine) row.steps = spread(level !== 'strong' ? m.plan : sector.syllabus ? m.quick : [{ days: 1, work: true }], mine).map(x => ({ ...x, startDate: date(start, used + x.first, state.daysPerWeek), endDate: date(start, used + x.last, state.daysPerWeek) }));
            used += mine; return row;
        });
        return { rows, totalDays: used, weeks: Math.ceil(used / state.daysPerWeek), start, end: used ? date(start, used - 1, state.daysPerWeek) : null, target: state.start ? date(state.start, whole - 1, state.daysPerWeek) : null, next: rows.find(r => !r.proof.proved) || null };
    }
    function spread(steps, total) {
        const all = steps.reduce((n, x) => n + x.days, 0), fits = total >= steps.length; let at = 0, first = 0;
        return steps.map((step, i) => {
            at += step.days; const share = Math.round(at * total / all);
            // Each step gets a day of its own when there are enough days. Otherwise steps share a day.
            const end = fits ? Math.max(first + 1, Math.min(share, total - (steps.length - 1 - i))) : Math.max(first + 1, share);
            const out = { step, first: Math.min(first, total - 1), last: Math.min(end, total) - 1 }; first = fits ? end : share; return out;
        });
    }
    // Calendar date of study day n (0 = first). The free days come at the end of each week of the plan.
    function date(start, n, perWeek) { return new Date(Date.parse(start + 'T00:00:00Z') + (Math.floor(n / perWeek) * 7 + n % perWeek) * DAY).toISOString().slice(0, 10); }

    // ---- the honest review. Every line follows from saved facts. It criticises the evidence, never the person.
    function review(sector, check, state, progress, today) {
        const out = [], last = state.checks.at(-1), say = (level, en, bn, href) => out.push({ level, text: [en, bn], ...(href ? { href } : {}) });
        const bnum = n => Number(n).toLocaleString('bn-BD'), page = 'sector-plan.html#' + sector.id, open = m => sector.syllabus ? 'syllabus.html#module-' + m.id : 'sectors.html#' + sector.id + '/' + m.id, top = sector.syllabus ? 'syllabus.html' : 'sectors.html#' + sector.id;
        const rows = sector.modules.map(m => ({ m, state: moduleState(check, last, m.id), proof: moduleProof(sector, m, state, progress) }));
        const labs = Object.keys(progress.labs).filter(k => sector.labs.some(l => k === sector.id + '/' + l.id)), proved = rows.filter(r => r.proof.proved).length;
        if (!last) say('warn', 'You have not taken the skills check, so this plan starts from zero and may teach you things you know.', 'আপনি এখনো দক্ষতা যাচাই দেননি। তাই এই পরিকল্পনা একদম শুরু থেকে বানানো। যা জানেন, তা-ও আবার আসতে পারে।', page + '/check');
        else {
            const old = isOld(last), total = Object.keys(last.results).length, right = score(last), unsure = Object.values(last.results).filter(x => x === 'unsure').length, wrong = total - right - unsure, share = right / total;
            if (old) {
                if (share < 0.4) say('bad', `${right} of ${total} right. You are at the start of this field. Do not skip any module.`, `${bnum(total)}টির মধ্যে ${bnum(right)}টি ঠিক। আপনি এই বিষয়ে একদম শুরুর দিকে আছেন। তাই কোনো মডিউল বাদ দেবেন না।`);
                else if (share < 0.75) say('warn', `${right} of ${total} right. You know parts of this field, but the gaps would show in an interview.`, `${bnum(total)}টির মধ্যে ${bnum(right)}টি ঠিক। কিছু অংশ আপনি জানেন, কিন্তু যা জানেন না তা ইন্টারভিউতে ধরা পড়ে যাবে।`);
                else say('good', `${right} of ${total} right. The ideas are there. Knowing is not the same as doing, so prove it in the labs.`, `${bnum(total)}টির মধ্যে ${bnum(right)}টি ঠিক। বিষয়গুলো আপনি বোঝেন। কিন্তু জানা আর করতে পারা এক নয়, তাই ল্যাবে করে দেখান।`);
                say('warn', 'This result is from our older, shorter check. The new one asks about every essential skill and tells you your level. Take it again.', 'এটি আমাদের আগের ছোট যাচাইয়ের ফল। নতুন যাচাইয়ে সব দরকারি দক্ষতা নিয়ে প্রশ্ন আছে, আর এটি আপনার লেভেলও বলে দেয়। তাই আবার যাচাই দিন।', page + '/check');
            } else {
                const now = level(sector, check, last), all = skillStates(check, last), over = all.filter(x => x.over), must = all.filter(x => x.skill.must && !x.points), c = now.counts;
                const names = (list, i) => list.slice(0, 3).map(x => '“' + x.skill.text[i] + '”').join(', ');
                say(now.index < 2 ? 'bad' : now.index < 3 ? 'warn' : 'good', `Your level is “${now.name[0]}”: ${c.solid} of ${c.total} essential skills are solid, ${c.basic} only on the basics, ${c.gap + c.missing} not there yet.`, `আপনার লেভেল “${now.name[1]}”। ${bnum(c.total)}টি দরকারি দক্ষতার মধ্যে ${bnum(c.solid)}টি ভালো পারেন, ${bnum(c.basic)}টির শুধু শুরুর অংশ পারেন, আর ${bnum(c.gap + c.missing)}টি এখনো শেখা বাকি।`, page + '/result');
                if (must.length) say('bad', `${must.length === 1 ? 'A must-have skill is' : must.length + ' must-have skills are'} missing: ${names(must, 0)}. Without ${must.length === 1 ? 'it' : 'them'} no other strength counts in this job.`, `যে দক্ষতাগুলো লাগবেই, তার ${bnum(must.length)}টি আপনার নেই: ${names(must, 1)}। এগুলো ছাড়া অন্য কিছু ভালো পারলেও এই কাজ পাওয়া কঠিন।`);
                if (over.length) say('bad', `You said you can do this alone, but missed the first question: ${names(over, 0)}. Believing you know something is what stops people from learning it.`, `আপনি বলেছেন একাই পারেন, কিন্তু প্রথম প্রশ্নটিই ভুল হয়েছে: ${names(over, 1)}। “আমি তো জানি” ভাবলে আর শেখা হয় না।`);
                const book = all.filter(x => x.points && x.claim === 1); if (book.length >= 2) say('warn', `You know ${book.length} skills only from tutorials or with help. Do them alone once, or the knowledge will not hold at work.`, `${bnum(book.length)}টি দক্ষতা আপনি শুধু টিউটোরিয়াল দেখে বা সাহায্য নিয়ে করেছেন। একবার একা করুন, না হলে আসল কাজে গিয়ে আটকে যাবেন।`);
            }
            if (wrong > unsure && wrong >= 4) say('bad', `You chose a wrong answer ${wrong} times and said “I don’t know” ${unsure} times. Being sure and wrong is the costly kind of mistake at work.`, `আপনি ${bnum(wrong)} বার ভুল উত্তর দিয়েছেন, আর ${bnum(unsure)} বার “জানি না” বলেছেন। না জেনেও নিশ্চিত থাকা আসল কাজে সবচেয়ে বেশি ক্ষতি করে।`);
            const early = rows.filter(r => r.m.level === 1 && r.state !== 'strong'), late = rows.filter(r => r.m.level === 3 && r.state === 'strong');
            if (early.length && late.length) say('warn', `You did well in “${late[0].m.title[0]}” but missed basics in “${early[0].m.title[0]}”. Fix the basics first, because the advanced work stands on them.`, `“${late[0].m.title[1]}” আপনি ভালো পেরেছেন, কিন্তু “${early[0].m.title[1]}”-এর শুরুর বিষয়েই ভুল আছে। আগে সেটি ঠিক করুন, কারণ কঠিন কাজগুলো এর ওপরই দাঁড়িয়ে আছে।`, open(early[0].m));
        }
        for (const r of rows.filter(r => r.proof.claimed && !r.proof.proved).slice(0, 3)) {
            const p = r.proof, en = [], bn = [];
            if (p.labs < p.labTotal) { en.push(`${p.labTotal - p.labs} lab${p.labTotal - p.labs === 1 ? '' : 's'} not finished`); bn.push(`${bnum(p.labTotal - p.labs)}টি ল্যাব বাকি`); }
            if (p.lines < p.lineTotal) { en.push(`${p.lineTotal - p.lines} of ${p.lineTotal} checks not confirmed`); bn.push(`${bnum(p.lineTotal)}টির মধ্যে ${bnum(p.lineTotal - p.lines)}টি যাচাই করা বাকি`); }
            if (!p.linked) { en.push('no link to your work'); bn.push('আপনার কাজের লিংক নেই'); }
            say('bad', `You ticked “${r.m.title[0]}” as learned, but there is no proof yet: ${en.join(', ')}.`, `“${r.m.title[1]}” শিখেছেন বলে টিক দিয়েছেন, কিন্তু এখনো প্রমাণ নেই: ${bn.join(', ')}।`, open(r.m));
        }
        const skipped = rows.findIndex(r => !r.proof.started), ahead = skipped < 0 ? null : rows.slice(skipped + 1).find(r => r.proof.started && r.m.level > rows[skipped].m.level);
        if (ahead) say('warn', `You started “${ahead.m.title[0]}” before “${rows[skipped].m.title[0]}”. Jumping levels feels fast and leaves holes.`, `“${rows[skipped].m.title[1]}” শেষ না করেই “${ahead.m.title[1]}” শুরু করেছেন। এভাবে এগোলে দ্রুত মনে হয়, কিন্তু মাঝখানে অনেক কিছু অজানা থেকে যায়।`, open(rows[skipped].m));
        if (sector.syllabus) { if (last && !rows.some(r => r.proof.started)) say('bad', 'No lesson finished yet. A check only shows the way. Start the first lesson.', 'এখনো কোনো পাঠ শেষ করেননি। যাচাই শুধু পথ দেখায়, শেখায় না। প্রথম পাঠটি শুরু করুন।', top); }
        else if (labs.length) {
            const idle = Math.ceil((Date.parse(today + 'T00:00:00Z') - Math.max(...labs.map(k => Date.parse(progress.labs[k])).filter(Number.isFinite))) / DAY);
            if (idle >= 7 && proved < rows.length) say(idle >= 21 ? 'bad' : 'warn', `Your last finished lab was about ${idle} days ago. Skills fade without use. Do one lab today.`, `শেষ ল্যাবটি করেছেন প্রায় ${bnum(idle)} দিন আগে। অনুশীলন না করলে মানুষ ভুলে যায়। আজ একটি ল্যাব করুন।`, top);
        } else if (last) say('bad', 'No lab finished yet. Reading and quizzes alone do not make anyone employable. Start the first lab.', 'এখনো কোনো ল্যাব শেষ করেননি। শুধু পড়ে আর কুইজ দিয়ে চাকরি পাওয়ার মতো দক্ষতা হয় না। প্রথম ল্যাবটি শুরু করুন।', top);
        if (state.start && state.start <= today) {
            const passed = studyDays(state.start, today, state.daysPerWeek), map = roadmap(sector, check, state, progress, today), whole = roadmap(sector, check, { ...state, proof: {} }, { labs: {}, modules: {} }, today);
            const should = whole.rows.filter(r => r.to < passed).length;
            if (should > proved) say('bad', `By your own plan, ${should} module${should === 1 ? '' : 's'} should be proved by today. You have ${proved}. Study more hours, or set an honest new start date.`, `আপনার নিজের পরিকল্পনা অনুযায়ী আজকের মধ্যে ${bnum(should)}টি মডিউলের প্রমাণ থাকার কথা। আছে ${bnum(proved)}টির। হয় পড়ার সময় বাড়ান, না হয় নতুন একটি শুরুর তারিখ দিন।`, page);
            else if (proved && map.totalDays) say('good', `You are keeping up with your plan: ${proved} of ${rows.length} modules proved.`, `আপনি পরিকল্পনা অনুযায়ী এগোচ্ছেন: ${bnum(rows.length)}টির মধ্যে ${bnum(proved)}টি মডিউলের প্রমাণ আছে।`);
        }
        if (state.hours < 3) say('warn', `At ${state.hours} hour${state.hours === 1 ? '' : 's'} a day this takes much longer than the 2 to 3 months it is planned for. Three to four hours is the pace we planned.`, `দিনে ${bnum(state.hours)} ঘণ্টা পড়লে ২ থেকে ৩ মাসের চেয়ে অনেক বেশি সময় লাগবে। আমরা দিনে ৩ থেকে ৪ ঘণ্টা ধরে হিসাব করেছি।`);
        if (proved === rows.length) say('good', 'Every module has proof. Now ask someone who works in this field to criticise your project, and fix what they find.', 'সব মডিউলের প্রমাণ আছে। এবার এই পেশার কাউকে আপনার প্রজেক্টের ভুল ধরিয়ে দিতে বলুন, তারপর সেগুলো ঠিক করুন।');
        return out;
    }
    // Study days that should be finished by the end of `today`, for a plan that rests at the end of each week.
    function studyDays(start, today, perWeek) { const n = Math.floor((Date.parse(today + 'T00:00:00Z') - Date.parse(start + 'T00:00:00Z')) / DAY) + 1; return n <= 0 ? 0 : Math.floor(n / 7) * perWeek + Math.min(n % 7, perWeek); }
    // The Software Engineer syllabus in the shape of a sector, so that the same check and roadmap serve the main path.
    // Its lessons take the place of labs. 8 hours a week, as on the syllabus page, are 8 / 3.5 study days.
    function fromSyllabus(S) {
        const stage = id => ({ start: 1, solve: 2, build: 2, work: 3 })[S.stages.find(x => x.modules.includes(id)).id];
        const modules = S.modules.map(m => {
            const all = Math.max(2, Math.round(m.weeks * 8 / 3.5)), talk = all > 3 ? 1 : 0, course = Math.max(1, Math.round((all - talk) * 0.4)), pick = m.courses[0];
            const plan = [{ days: Math.max(1, all - talk - course), text: ['Study the lessons below and pass the quiz of each one.', 'নিচের পাঠগুলো পড়ুন, আর প্রতিটির কুইজ পাস করুন।'] }, { days: course, text: [`Go deeper with ${S.courses[pick.key].name}: ${pick.part[0]}.`, `আরও ভালো করে জানতে ${S.courses[pick.key].name} দেখুন: ${pick.part[1]}।`] }];
            if (talk) plan.push({ days: 1, text: ['Answer the interview questions of the module aloud, then compare.', 'এই মডিউলের ইন্টারভিউ প্রশ্নগুলোর উত্তর জোরে জোরে বলুন, তারপর মিলিয়ে দেখুন।'] });
            // For a module that is already solid: no second reading, only the quizzes and the talking.
            const quick = [{ days: 1, text: ['You know this part. Go straight to the quiz of each lesson, and read only where you miss.', 'এই অংশ আপনি জানেন। সরাসরি প্রতিটি পাঠের কুইজ দিন। যেখানে ভুল হবে, শুধু সেখানে পড়ুন।'] }, ...plan.slice(2)];
            return { id: m.id, title: m.title, level: stage(m.id), plan, quick, labs: m.lessons, done: m.outcomes };
        });
        return { id: 'software-engineer', syllabus: true, modules, labs: modules.flatMap(m => m.labs.map(id => ({ id }))) };
    }
    const localDay = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    return { KEY, CLAIMS, LEVELS, empty, readAll, read, save, order, asked, grade, score, isOld, skillStates, level, moduleState, moduleProof, roadmap, fromSyllabus, review, studyDays, date, localDay };
})();
if (typeof module !== 'undefined') module.exports = { SectorChecks, SectorPlan };
