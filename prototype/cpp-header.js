// One sticky header and ONE shared menu for every SkillBridge platform page (journey, roadmap,
// assessment/practice, lessons). The menu is defined only here. Existing theme buttons keep their listeners.
const SkillBridgeNav = (() => {
    const groups = [
        {id: 'career', label: ['Career journey', 'ক্যারিয়ারের পথ'], items: [
            ['home', 'journey.html#home', 'Career home', 'শুরুর পাতা'],
            ['explore', 'journey.html#explore', 'Explore careers', 'ক্যারিয়ার খুঁজুন'],
            ['sectors', 'sectors.html', 'Lessons and labs', 'পাঠ ও ল্যাব'],
            ['sectorplan', 'sector-plan.html', 'Skills check and roadmap', 'দক্ষতা যাচাই ও রোডম্যাপ'],
            ['industry', 'journey.html#industry', 'Industry', 'চাকরির বাজার'],
            ['gaps', 'journey.html#gaps', 'Skill gaps', 'কী শেখা বাকি'],
            ['plan', 'journey.html#plan', 'My plan', 'আমার পরিকল্পনা'],
            ['impact', 'journey.html#impact', 'Impact', 'আমার অগ্রগতি']]},
        {id: 'learn', label: ['Software Engineer learning', 'সফটওয়্যার ইঞ্জিনিয়ারিং শিখুন'], items: [
            ['roadmap', 'cpp-roadmap.html', 'Roadmap', 'রোডম্যাপ'],
            ['syllabus', 'syllabus.html', 'Syllabus', 'সিলেবাস'],
            ['assessment', 'cpp.html#assessment', 'Assessment', 'দক্ষতা যাচাই'],
            ['practice', 'cpp.html#practice', 'AI practice', 'AI দিয়ে অনুশীলন'],
            ['progress', 'cpp.html#progress', 'Progress', 'অগ্রগতি']]}
    ];
    let language = 'en';
    function current(page = location.pathname.split('/').pop() || 'journey.html', hash = location.hash.slice(1)) {
        if (page === 'journey.html') return hash.startsWith('career=') || ['compare', 'discover'].includes(hash) ? 'explore' : ['guide', 'academic'].includes(hash) ? null : hash || 'home';
        if (page === 'cpp-roadmap.html' || page === 'cpp-lesson.html') return 'roadmap';
        if (page === 'syllabus.html') return 'syllabus';
        if (page === 'sectors.html' || page === 'lab.html' || page === 'sector-lesson.html') return 'sectors';
        if (page === 'sector-plan.html') return 'sectorplan';
        if (page === 'cpp.html') return ({practice: 'practice', 'cpp-ai-exercises': 'practice', progress: 'progress', 'cpp-plan-title': 'progress'})[hash] || 'assessment';
        return null;
    }
    function build(nav) {
        nav.replaceChildren();
        nav.setAttribute('aria-label', 'SkillBridge');
        for (const group of groups) {
            const box = document.createElement('div'); box.className = 'nav-group'; box.dataset.navGroup = group.id;
            const label = document.createElement('span'); label.className = 'nav-group-label'; label.dataset.navGroupLabel = group.id; box.append(label);
            for (const [id, href] of group.items) { const a = document.createElement('a'); a.href = href; a.dataset.nav = id; box.append(a); }
            nav.append(box);
        }
        paint(nav);
    }
    // The learning menu belongs to the chosen career goal: hidden until a goal is chosen (except on the
    // learning pages themselves), the Software Engineer path for that goal. For other goals these pages point to the sector page instead.
    function goalId() { try { const g = JSON.parse(localStorage.getItem('skillbridge.careerJourney.v1') || 'null')?.goal; return typeof g === 'string' ? g : null; } catch { return null; } }
    function goalName(goal, i) {
        const c = typeof CareerRegistry !== 'undefined' ? CareerRegistry.profiles.find(p => p.id === goal) : null;
        return c ? (i && c.name.bn ? c.name.bn : c.name.en) : goal.replace(/-/g, ' ').replace(/^./, m => m.toUpperCase());
    }
    const learningPage = () => ['cpp.html', 'cpp-roadmap.html', 'cpp-lesson.html', 'syllabus.html'].includes(location.pathname.split('/').pop());
    // Every career in the registry has a sector with the same id (checked by test-sectors.cjs).
    const PENDING = ['These pages belong to the Software Engineer path. Your career has its own skills check, roadmap, lessons and labs: ', 'এই পাতাগুলো শুধু সফটওয়্যার ইঞ্জিনিয়ারদের জন্য। আপনার ক্যারিয়ারের আলাদা দক্ষতা যাচাই, রোডম্যাপ, মডিউল ও ল্যাব আছে: '];
    const OPEN = ['open them here', 'এখানে খুলুন'];
    const LEARN_KEY = 'skillbridge.learningStarted.v1';
    // The learning row appears only after the learner has opened a learning page (Software Engineer journey), not just because a goal is set.
    function learningStarted() {
        try { if (learningPage()) localStorage.setItem(LEARN_KEY, '1'); return localStorage.getItem(LEARN_KEY) === '1'; } catch { return learningPage(); }
    }
    function paint(nav = document.querySelector('.platform-nav')) {
        if (!nav) return;
        const i = language === 'bn' ? 1 : 0, active = current(), goal = goalId(), other = !!goal && goal !== 'software-engineer';
        for (const group of groups) {
            const label = nav.querySelector(`[data-nav-group-label="${group.id}"]`);
            if (label) { label.textContent = group.id === 'learn' && other ? (i ? goalName(goal, i) + ' শেখা' : goalName(goal, i) + ' learning') : group.label[i]; label.lang = language; }
            if (group.id === 'learn') { const box = nav.querySelector('[data-nav-group="learn"]'); if (box) box.hidden = !learningStarted(); }
            for (const [id, , en, bn] of group.items) {
                const a = nav.querySelector(`[data-nav="${id}"]`); if (!a) continue;
                a.textContent = i ? bn : en; a.lang = language;
                if (group.id === 'learn') { if (other) a.dataset.pending = 'true'; else delete a.dataset.pending; }
                if (id === active && !(group.id === 'learn' && other)) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
            }
        }
        const note = document.getElementById('nav-pending-note'); if (note) { const a = document.createElement('a'); a.href = 'sector-plan.html#' + encodeURIComponent(goal || ''); a.textContent = OPEN[i]; note.replaceChildren(PENDING[i], a); note.lang = language; }
    }
    function setLanguage(value) { language = value === 'bn' ? 'bn' : 'en'; paint(); }
    if (typeof document !== 'undefined') {
        const header = document.querySelector('.topbar');
        let nav = document.querySelector('.platform-nav');
        if (header) {
            if (!nav) { nav = document.createElement('nav'); nav.className = 'platform-nav'; }
            build(nav);
            const shell = document.createElement('div'); shell.className = 'sticky-platform-header';
            header.before(shell); shell.append(header, nav);
            const menu = document.createElement('button'); menu.type = 'button'; menu.className = 'mobile-menu-toggle'; menu.textContent = 'Menu';
            menu.setAttribute('aria-controls', 'platform-menu'); menu.setAttribute('aria-expanded', 'false');
            nav.id = 'platform-menu'; header.insertBefore(menu, header.querySelector('[data-theme-toggle]'));
            const close = () => { shell.classList.remove('menu-open'); menu.setAttribute('aria-expanded', 'false'); };
            menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); shell.classList.toggle('menu-open', open); });
            const pending = document.createElement('p'); pending.id = 'nav-pending-note'; pending.className = 'nav-pending'; pending.setAttribute('role', 'status'); pending.hidden = true; shell.append(pending);
            nav.addEventListener('click', event => {
                const a = event.target.closest('a'); if (!a) return;
                if (a.dataset.pending) { event.preventDefault(); paint(nav); pending.hidden = false; return; }
                pending.hidden = true; close();
            });
            shell.addEventListener('keydown', event => { if (event.key === 'Escape') { close(); menu.focus(); } });
            window.addEventListener('hashchange', () => { close(); pending.hidden = true; paint(); });
            window.addEventListener('storage', () => paint());
        }
    }
    return {groups, current, setLanguage, paint};
})();
if (typeof module !== 'undefined') module.exports = SkillBridgeNav;
