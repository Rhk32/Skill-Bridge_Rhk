// One sticky header and ONE shared menu for every SkillBridge platform page (journey, roadmap,
// assessment/practice, lessons). The menu is defined only here. Existing theme buttons keep their listeners.
// The menu names no single career: SkillBridge is for every career. Pages that belong to one career are reached
// from that career, and show their own small row (careerPages) inside the page.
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
            ['impact', 'journey.html#impact', 'Impact', 'আমার অগ্রগতি']]}
    ];
    const careerPages = {label: ['Pages of the Software Engineer career', 'সফটওয়্যার ইঞ্জিনিয়ার ক্যারিয়ারের পাতা'], items: [
        ['roadmap', 'cpp-roadmap.html', 'Roadmap', 'রোডম্যাপ'],
        ['syllabus', 'syllabus.html', 'Syllabus', 'সিলেবাস'],
        ['assessment', 'cpp.html#assessment', 'Assessment', 'দক্ষতা যাচাই'],
        ['practice', 'cpp.html#practice', 'AI practice', 'AI দিয়ে অনুশীলন'],
        ['progress', 'cpp.html#progress', 'Progress', 'অগ্রগতি']]};
    let language = 'en';
    function current(page = location.pathname.split('/').pop() || 'journey.html', hash = location.hash.slice(1)) {
        if (page === 'journey.html') return hash.startsWith('career=') || ['compare', 'discover'].includes(hash) ? 'explore' : ['guide', 'academic'].includes(hash) ? null : hash || 'home';
        if (['sectors.html', 'lab.html', 'sector-lesson.html', 'cpp-roadmap.html', 'cpp-lesson.html', 'syllabus.html', 'courses.html'].includes(page)) return 'sectors';
        if (page === 'sector-plan.html' || page === 'cpp.html') return 'sectorplan';
        return null;
    }
    // The open page inside the row of one career, or null on the pages for every career.
    function currentCareerPage(page = location.pathname.split('/').pop(), hash = location.hash.slice(1)) {
        if (page === 'cpp-roadmap.html' || page === 'cpp-lesson.html') return 'roadmap';
        if (page === 'syllabus.html') return 'syllabus';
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
    function paint(nav = document.querySelector('.platform-nav')) {
        if (!nav) return;
        const i = language === 'bn' ? 1 : 0;
        const mark = (box, key, items, active) => {
            for (const [id, , en, bn] of items) {
                const a = box.querySelector(`[data-${key}="${id}"]`); if (!a) continue;
                a.textContent = i ? bn : en; a.lang = language;
                if (id === active) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
            }
        };
        for (const group of groups) {
            const label = nav.querySelector(`[data-nav-group-label="${group.id}"]`); if (label) { label.textContent = group.label[i]; label.lang = language; }
            mark(nav, 'nav', group.items, current());
        }
        const row = document.querySelector('.career-pages'); if (row) { row.setAttribute('aria-label', careerPages.label[i]); mark(row, 'career-page', careerPages.items, currentCareerPage()); }
    }
    function setLanguage(value) {
        language = value === 'bn' ? 'bn' : 'en'; paint();
        const menu = document.querySelector('.mobile-menu-toggle'); if (menu) menu.textContent = language === 'bn' ? 'মেনু' : 'Menu';
        window.themeWords?.();
    }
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
            nav.addEventListener('click', event => { if (event.target.closest('a')) close(); });
            if (currentCareerPage()) {
                const row = document.createElement('nav'); row.className = 'career-pages';
                for (const [id, href] of careerPages.items) { const a = document.createElement('a'); a.href = href; a.dataset.careerPage = id; row.append(a); }
                shell.after(row); paint(nav);
            }
            shell.addEventListener('keydown', event => { if (event.key === 'Escape') { close(); menu.focus(); } });
            window.addEventListener('hashchange', () => { close(); paint(); });
            window.addEventListener('storage', () => paint());
        }
    }
    return {groups, careerPages, current, currentCareerPage, setLanguage, paint};
})();
if (typeof module !== 'undefined') module.exports = SkillBridgeNav;
