// The door at the end of a career's modules: from our free lessons and labs to the partner courses of the same career.
// The page behind it (courses.html) has the same picture in the same frame, so the browser lets one grow out of the other.
const PartnerDoor = {
    add(parent, id, bangla) {
        const t = (en, bn) => bangla ? bn : en, el = (tag, text, box, className) => { const n = document.createElement(tag); if (text) n.textContent = text; if (className) n.className = className; box.append(n); return n; };
        const a = el('a', '', parent, 'partner-door'); a.href = 'courses.html#' + id; a.dataset.art = id;
        const picture = el('img', '', a, 'partner-door-picture'); picture.alt = ''; picture.loading = 'lazy'; picture.src = artFile('page-plan.webp');
        const words = el('span', '', a, 'partner-door-words');
        el('small', t('After these lessons and labs', 'এই পাঠ আর ল্যাবগুলো শেষ করার পর'), words);
        el('strong', t('Go deeper with a partner course', 'পার্টনার কোর্সে আরও গভীরভাবে শিখুন'), words);
        el('span', t('Good courses are scattered over many websites. The ones that fit this career will be collected here, by level, with a discount code.', 'ভালো কোর্সগুলো নানা ওয়েবসাইটে ছড়িয়ে আছে। এই ক্যারিয়ারের জন্য যেগুলো মানানসই, সেগুলো লেভেল ধরে এখানে সাজানো থাকবে, সঙ্গে থাকবে ডিসকাউন্ট কোড।'), words);
        el('em', t('See the course shelf', 'কোর্সের তাকটি দেখুন'), words); return a;
    }
};
