// The list of learning sectors. Small on purpose: the content of a sector (modules, links, labs) is in
// careers/sectors/<id>.js and is downloaded only when a learner opens that sector or one of its labs.
// Text pairs are [English, Bangla]. modules, labs and days are checked against the content files by test-sectors.cjs.
const SECTOR_GROUPS = [
    { id: 'software', title: ['Build software', 'সফটওয়্যার তৈরি'] },
    { id: 'data', title: ['Data and AI', 'ডেটা ও AI'] },
    { id: 'security', title: ['Cybersecurity', 'সাইবার সিকিউরিটি'] },
    { id: 'systems', title: ['Systems and hardware', 'সিস্টেম ও হার্ডওয়্যার'] },
    { id: 'creative', title: ['Design and media', 'ডিজাইন ও মিডিয়া'] },
    { id: 'business', title: ['Business and growth', 'ব্যবসা ও মার্কেটিং'] }
];
const SECTORS = [
    { id: 'software-engineer', group: 'software', page: 'syllabus.html', modules: 16, lessons: 45, tasks: 45, name: ['Software Engineer', 'সফটওয়্যার ইঞ্জিনিয়ার'], line: ['Design, build and test software, from first code to first interview.', 'সফটওয়্যার ভাবুন, বানান ও পরীক্ষা করুন। প্রথম কোড লেখা থেকে প্রথম ইন্টারভিউ পর্যন্ত।'] },
    { id: 'frontend', modules: 8, lessons: 35, labs: 8, days: 71, group: 'software', name: ['Frontend development', 'ফ্রন্টএন্ড ডেভেলপমেন্ট'], line: ['Build the pages and buttons people see and use.', 'মানুষ যে পেজ ও বোতাম দেখে আর ব্যবহার করে, সেগুলো বানান।'] },
    { id: 'backend', modules: 7, lessons: 28, labs: 8, days: 67, group: 'software', name: ['Backend development', 'ব্যাকএন্ড ডেভেলপমেন্ট'], line: ['Build the server, the data and the API behind an app.', 'অ্যাপের পেছনে যে সার্ভার, ডেটা ও API কাজ করে, সেগুলো বানান।'] },
    { id: 'fullstack', modules: 7, lessons: 28, labs: 8, days: 66, group: 'software', name: ['Full-stack development', 'ফুল-স্ট্যাক ডেভেলপমেন্ট'], line: ['Build one complete feature, from screen to database.', 'স্ক্রিন থেকে ডেটাবেস পর্যন্ত একটি পুরো ফিচার নিজে বানান।'] },
    { id: 'mobile', modules: 7, lessons: 25, labs: 8, days: 60, group: 'software', name: ['Mobile app development', 'মোবাইল অ্যাপ ডেভেলপমেন্ট'], line: ['Build apps for Android and iPhone.', 'Android ও iPhone-এর অ্যাপ বানান।'] },
    { id: 'game', modules: 8, lessons: 29, labs: 8, days: 70, group: 'software', name: ['Game development and AR/VR', 'গেম ডেভেলপমেন্ট ও AR/VR'], line: ['Build games and 3D experiences that feel good to play.', 'খেলতে ভালো লাগে এমন গেম ও 3D জগৎ বানান।'] },
    { id: 'qa', modules: 7, lessons: 31, labs: 8, days: 66, group: 'software', name: ['Software testing (QA)', 'সফটওয়্যার টেস্টিং (QA)'], line: ['Find problems before users do, by hand and with automation.', 'ব্যবহারকারীর চোখে পড়ার আগেই সমস্যা খুঁজে বের করুন, নিজে হাতে ও স্বয়ংক্রিয় টেস্ট দিয়ে।'] },
    { id: 'blockchain', modules: 7, lessons: 24, labs: 8, days: 67, group: 'software', name: ['Blockchain and smart contracts', 'ব্লকচেইন ও স্মার্ট কন্ট্র্যাক্ট'], line: ['Write programs that run on a shared public ledger.', 'এমন প্রোগ্রাম লিখুন, যা সবার জন্য খোলা একটি হিসাবের খাতায় (ledger) চলে।'] },
    { id: 'data-science', modules: 7, lessons: 28, labs: 7, days: 65, group: 'data', name: ['Data analysis and data science', 'ডেটা অ্যানালাইসিস ও ডেটা সায়েন্স'], line: ['Turn raw data into answers people can use.', 'এলোমেলো ডেটা থেকে মানুষের কাজে লাগে এমন উত্তর বের করুন।'] },
    { id: 'data-engineering', modules: 7, lessons: 24, labs: 8, days: 67, group: 'data', name: ['Data engineering', 'ডেটা ইঞ্জিনিয়ারিং'], line: ['Build the pipelines that bring clean data to everyone.', 'সবার কাছে পরিষ্কার ডেটা পৌঁছে দেওয়ার pipeline বানান।'] },
    { id: 'ai-ml', modules: 8, lessons: 31, labs: 10, days: 83, group: 'data', name: ['AI and machine learning', 'এআই ও মেশিন লার্নিং'], line: ['Train and test models that learn from data.', 'ডেটা দেখে শেখে এমন মডেল তৈরি করুন ও পরীক্ষা করুন।'] },
    { id: 'llm-engineering', modules: 7, lessons: 26, labs: 9, days: 69, group: 'data', name: ['LLM and generative AI engineering', 'LLM ও জেনারেটিভ AI ইঞ্জিনিয়ারিং'], line: ['Build useful, safe apps on top of large language models.', 'বড় ভাষা মডেল (LLM) দিয়ে কাজের ও নিরাপদ অ্যাপ বানান।'] },
    { id: 'ai-automation', modules: 7, lessons: 24, labs: 8, days: 64, group: 'data', name: ['AI automation', 'AI অটোমেশন'], line: ['Connect apps and AI so routine work runs by itself.', 'অ্যাপ ও AI জুড়ে দিন, যাতে রোজকার কাজ নিজে নিজেই হয়।'] },
    { id: 'web-pentesting', modules: 9, lessons: 30, labs: 10, days: 74, group: 'security', name: ['Web pentesting and bug bounty', 'ওয়েব পেনটেস্টিং ও বাগ বাউন্টি'], line: ['Find and report website weaknesses, always with permission.', 'ওয়েবসাইটের দুর্বলতা খুঁজে বের করে জানান, সব সময় অনুমতি নিয়ে।'] },
    { id: 'cybersecurity', modules: 7, lessons: 25, labs: 8, days: 66, group: 'security', name: ['Security foundations and network pentesting', 'সিকিউরিটির শুরু ও নেটওয়ার্ক পেনটেস্টিং'], line: ['Learn how systems break, and test networks legally.', 'সিস্টেমে কীভাবে হামলা হয় শিখুন, আর আইন মেনে নেটওয়ার্ক পরীক্ষা করুন।'] },
    { id: 'soc-forensics', modules: 7, lessons: 26, labs: 8, days: 64, group: 'security', name: ['SOC analyst and digital forensics', 'SOC অ্যানালিস্ট ও ডিজিটাল ফরেনসিক'], line: ['Spot attacks in logs, respond, and collect evidence.', 'Log দেখে হামলা ধরুন, ব্যবস্থা নিন আর প্রমাণ জোগাড় করুন।'] },
    { id: 'cloud', modules: 7, lessons: 25, labs: 8, days: 62, group: 'systems', name: ['Cloud and DevOps', 'ক্লাউড ও ডেভঅপস'], line: ['Release software often and keep it running.', 'সফটওয়্যার বারবার প্রকাশ করুন আর সব সময় চালু রাখুন।'] },
    { id: 'networking', modules: 7, lessons: 25, labs: 8, days: 64, group: 'systems', name: ['Networking and system administration', 'নেটওয়ার্কিং ও সিস্টেম অ্যাডমিনিস্ট্রেশন'], line: ['Set up and fix the networks and servers everyone needs.', 'সবার দরকারি নেটওয়ার্ক ও সার্ভার বসান, নষ্ট হলে ঠিক করুন।'] },
    { id: 'database', modules: 7, lessons: 29, labs: 8, days: 64, group: 'systems', name: ['Database administration', 'ডেটাবেস অ্যাডমিনিস্ট্রেশন'], line: ['Keep data correct, fast, safe and backed up.', 'ডেটা ঠিক, দ্রুত ও নিরাপদ রাখুন, আর তার ব্যাকআপ রাখুন।'] },
    { id: 'embedded', modules: 7, lessons: 23, labs: 9, days: 71, group: 'systems', name: ['Embedded systems, IoT and robotics', 'এমবেডেড সিস্টেম, IoT ও রোবোটিক্স'], line: ['Program small devices, sensors and robots.', 'ছোট ডিভাইস, সেন্সর ও রোবটের জন্য প্রোগ্রাম লিখুন।'] },
    { id: 'ui-ux', modules: 8, lessons: 24, labs: 8, days: 75, group: 'creative', name: ['UI/UX design', 'UI/UX ডিজাইন'], line: ['Design apps that are easy and pleasant to use.', 'এমন অ্যাপ ডিজাইন করুন, যা ব্যবহার করা সহজ আর ভালো লাগে।'] },
    { id: 'graphic-design', modules: 8, lessons: 26, labs: 8, days: 77, group: 'creative', name: ['Graphic design', 'গ্রাফিক ডিজাইন'], line: ['Make posters, logos and posts that communicate clearly.', 'এমন পোস্টার, লোগো ও পোস্ট বানান, যা দেখেই মানুষ বোঝে কী বলা হচ্ছে।'] },
    { id: 'video-editing', modules: 7, lessons: 23, labs: 9, days: 72, group: 'creative', name: ['Video editing and motion graphics', 'ভিডিও এডিটিং ও মোশন গ্রাফিক্স'], line: ['Cut, colour and sound that keep people watching.', 'কাট, রং ও শব্দ এমনভাবে সাজান, যাতে মানুষ ভিডিওটি শেষ পর্যন্ত দেখে।'] },
    { id: 'digital-marketing', modules: 7, lessons: 22, labs: 9, days: 67, group: 'business', name: ['Digital marketing and SEO', 'ডিজিটাল মার্কেটিং ও SEO'], line: ['Bring the right people to a product and measure it.', 'ঠিক মানুষদের কাছে পণ্যটি পৌঁছে দিন, আর কতটা কাজ হলো মেপে দেখুন।'] },
    { id: 'product', modules: 7, lessons: 23, labs: 8, days: 68, group: 'business', name: ['Product, project and business analysis', 'প্রোডাক্ট, প্রজেক্ট ও বিজনেস অ্যানালাইসিস'], line: ['Decide what to build, plan it and get it finished.', 'কী বানাতে হবে ঠিক করুন, পরিকল্পনা করুন, আর কাজটি শেষ করান।'] }
];
// Sector files call SkillSectors.add({...}).
const SkillSectors = (() => {
    const loaded = {}, waiting = {};
    // One study day is 3 to 4 hours. A module has a level, 1 to 3.
    const LEVELS = [['Beginner', 'শুরুর লেভেল'], ['Intermediate', 'মাঝারি লেভেল'], ['Advanced', 'উঁচু লেভেল']];
    const days = m => m.plan.reduce((sum, step) => sum + step.days, 0);
    function add(sector) { loaded[sector.id] = sector; }
    function load(id) {
        if (loaded[id]) return Promise.resolve(loaded[id]);
        if (!SECTORS.some(s => s.id === id && !s.page)) return Promise.reject(new Error('Unknown sector'));
        return waiting[id] ||= new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = 'careers/sectors/' + id + '.js';
            script.onload = () => loaded[id] ? resolve(loaded[id]) : reject(new Error('Sector file is empty'));
            script.onerror = () => { delete waiting[id]; script.remove(); reject(new Error('Sector file did not load')); };
            document.head.append(script);
        });
    }
    // Progress is saved only in this browser. Reading never changes it.
    const KEY = 'skillbridge.sectors.v1';
    function progress() {
        const value = JSON.parse(localStorage.getItem(KEY) || '{}');
        if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Unreadable progress');
        const map = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
        return { lessons: { ...map(value.lessons) }, labs: { ...map(value.labs) }, modules: { ...map(value.modules) } };
    }
    function mark(kind, id, done = true) {
        const p = progress();
        if (done) p[kind][id] ||= new Date().toISOString(); else delete p[kind][id];
        localStorage.setItem(KEY, JSON.stringify(p));
    }
    // What a career holds, in one short line, for cards and lists: "30 lessons · 8 labs".
    function holds(s, bangla) {
        const n = x => bangla ? x.toLocaleString('bn-BD') : x, part = (x, en, bn) => x ? [bangla ? `${n(x)}টি ${bn}` : `${x} ${en}`] : [];
        return [...part(s.lessons, 'lessons', 'পাঠ'), ...part(s.labs, 'labs', 'ল্যাব'), ...part(s.tasks, 'practice tasks', 'অনুশীলন')].join(' · ');
    }
    return { LEVELS, days, holds, add, load, loaded, progress, mark };
})();
if (typeof module !== 'undefined') module.exports = { SECTOR_GROUPS, SECTORS, SkillSectors };
