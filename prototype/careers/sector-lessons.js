// The lessons of the career sectors. One file per sector, careers/sector-lessons/<id>.js, downloaded only when a
// learner opens that sector or one of its lessons. Each file calls SectorLessons.add('<sector>', { <module>: [lesson, ...] }).
// A lesson: { id, title, min, idea: [pairs], example: { code, note }, mistakes: [pairs], task, link, quiz: [{ q, right, wrong, why }] }.
// Text pairs are [English, Bangla]. The rules are in docs/sector-labs.md and checked by scripts/test-sectors.cjs.
const SectorLessons = (() => {
    const loaded = {}, waiting = {};
    function add(sector, modules) { loaded[sector] = modules; }
    function load(id) {
        if (loaded[id]) return Promise.resolve(loaded[id]);
        if (!SECTORS.some(s => s.id === id && s.lessons && !s.page)) return Promise.resolve({});
        return waiting[id] ||= new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = 'careers/sector-lessons/' + id + '.js';
            script.onload = () => loaded[id] ? resolve(loaded[id]) : reject(new Error('Lesson file is empty'));
            script.onerror = () => { delete waiting[id]; script.remove(); reject(new Error('Lesson file did not load')); };
            document.head.append(script);
        });
    }
    // Every lesson of a sector in the order of its modules.
    const list = (sector, lessons) => sector.modules.flatMap(m => (lessons[m.id] || []).map(l => ({ ...l, module: m })));
    // The same order of answers for everyone, so that the right one is not always the first.
    function answers(question, seed) {
        let n = [...seed].reduce((sum, c) => (sum * 31 + c.charCodeAt(0)) >>> 0, 7);
        const all = [question.right, ...question.wrong].map((text, i) => ({ text, right: i === 0 }));
        for (let i = all.length - 1; i > 0; i--) { n = (n * 1103515245 + 12345) >>> 0; const k = (n >>> 16) % (i + 1); [all[i], all[k]] = [all[k], all[i]]; }
        return all;
    }
    return { add, load, loaded, list, answers };
})();
if (typeof module !== 'undefined') module.exports = SectorLessons;
