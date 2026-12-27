// Sector: UI/UX design. Students, apps and test results are made up; the numbers in the labs come from that made-up data.
{
    const row = (...parts) => `<div style="display:flex;flex-wrap:wrap;gap:20px;align-items:flex-start">${parts.join('')}</div>`;
    const col = (basis, html) => `<div style="flex:1 1 ${basis}px;min-width:0">${html}</div>`;
    const read = (label, value, ok) => `<div style="display:flex;justify-content:space-between;gap:12px;border-bottom:1px solid var(--line);padding:8px 0;font-size:.92rem"><span style="color:var(--ink-soft)">${label}</span><strong style="text-align:right;color:${ok === undefined ? 'var(--ink)' : ok ? 'var(--green)' : 'var(--lab-bad)'}">${value}</strong></div>`;
    const cap = text => `<p style="margin:8px 0 0;font-size:.85rem;color:var(--ink-soft)">${text}</p>`;

    // ---- Menu lab: where 20 made-up students looked for each item in a card sort.
    const MENU = [
        { id: 'routine', name: ['Class routine', 'ক্লাসের রুটিন'], votes: { study: 17, exam: 2, money: 0, campus: 1 }, start: 'campus' },
        { id: 'result', name: ['Results', 'ফলাফল'], votes: { study: 5, exam: 15, money: 0, campus: 0 }, start: 'study' },
        { id: 'admit', name: ['Admit card', 'Admit card'], votes: { study: 1, exam: 17, money: 1, campus: 1 }, start: 'campus' },
        { id: 'fees', name: ['Pay tuition', 'বেতন জমা দিন'], votes: { study: 0, exam: 0, money: 19, campus: 1 }, start: 'campus' },
        { id: 'grant', name: ['Scholarships', 'বৃত্তি'], votes: { study: 3, exam: 0, money: 13, campus: 4 }, start: 'study' },
        { id: 'library', name: ['Library card', 'Library card'], votes: { study: 8, exam: 0, money: 0, campus: 12 }, start: 'study' },
        { id: 'bus', name: ['Bus times', 'বাসের সময়'], votes: { study: 1, exam: 0, money: 1, campus: 18 }, start: 'study' },
        { id: 'examfee', name: ['Exam fee', 'পরীক্ষার ফি'], votes: { study: 0, exam: 9, money: 10, campus: 1 }, start: 'study' }];
    const GROUPS = [{ id: 'study', text: ['Study', 'পড়াশোনা'], c: '#2f7d6d' }, { id: 'exam', text: ['Exams', 'পরীক্ষা'], c: '#3f73b9' }, { id: 'money', text: ['Payments', 'টাকা-পয়সা'], c: '#b7791f' }, { id: 'campus', text: ['Campus life', 'ক্যাম্পাস'], c: '#b0533c' }];
    const NAMES = { misc: [['Miscellaneous', 'বিবিধ'], 0.5], office: [['Directorate of Student Affairs', 'ছাত্রকল্যাণ পরিদপ্তর'], 0.6], campus: [['Campus life', 'ক্যাম্পাস'], 1] };
    const found = (m, v) => { const hit = g => m.votes[g] * (g === 'campus' ? NAMES[v.name][1] : 1); let n = hit(v[m.id]); if (m.id === 'examfee' && v.link && (v[m.id] === 'money' || v[m.id] === 'exam')) n = m.votes.money + m.votes.exam; return Math.round(n); };
    const average = v => MENU.reduce((s, m) => s + found(m, v), 0) / MENU.length;

    // ---- Ticket card lab: one layout function for the picture and the checks.
    const on8 = n => n % 8 === 0, tight = n => n % 4 === 0;
    const NAMESHORT = ['Dhaka to Bogura', 'ঢাকা থেকে বগুড়া'], NAMELONG = ['Dhaka Mohakhali to Cox’s Bazar Kolatoli', 'ঢাকা মহাখালী থেকে কক্সবাজার কলাতলী'];
    function ticket(v, lang) {
        const W = Number(v.phone), inner = W - 2 * v.edge - 2 * v.pad, text = (v.real ? NAMELONG : NAMESHORT)[lang], room = inner - 40 - v.icon - 74, per = v.title * (lang ? 0.5 : 0.56), chars = Math.max(4, Math.floor(room / per)), lines = [];
        if (v.wrap) { let line = ''; for (const w of text.split(' ')) { if ((line + ' ' + w).trim().length > chars && line) { lines.push(line); line = w; } else line = (line + ' ' + w).trim(); } lines.push(line); } else lines.push(text);
        const over = Math.max(...lines.map(l => l.length)) * per > room + 6, head = Math.max(40, lines.length * v.title * 1.3 + v.near + v.meta * 1.3), H = v.pad * 2 + head + v.rows + v.btn;
        return { W, inner, room, lines, over, head, H };
    }

    SkillSectors.add({
        id: 'ui-ux', checkedOn: '2026-12-23',
        intro: ['Learn to find out what people need, shape it into clear screens, and test it with real people before anyone writes code.', 'মানুষের আসলে কী লাগবে খুঁজে বের করতে শিখুন, তা থেকে পরিষ্কার screen বানান, আর কেউ code লেখার আগেই সত্যিকারের মানুষ দিয়ে পরীক্ষা করুন।'],
        jobs: ['Junior UI/UX designer, product designer, UX researcher, UX writer. In small companies one person often does all of these, and sometimes the frontend too.', 'জুনিয়র UI/UX ডিজাইনার, product ডিজাইনার, UX researcher, UX writer। ছোট কোম্পানিতে অনেক সময় একজনই সব করেন, কখনো frontend-ও।'],
        start: ['No code and no drawing skill needed. You need curiosity about people and a free Figma account.', 'Code লেখা বা আঁকা জানতে হবে না। লাগবে মানুষকে নিয়ে কৌতূহল আর ফ্রি একটি Figma account।'],
        rules: [
            ['Tell people what a test is for, ask before recording, and remove names from your notes.', 'কেন পরীক্ষা করছেন, মানুষকে বলুন। Record করার আগে অনুমতি নিন, আর নোট থেকে নাম মুছে দিন।'],
            ['You are testing the design, never the person. If someone gets stuck, the screen failed.', 'আপনি পরীক্ষা করছেন ডিজাইনটি, মানুষটিকে নয়। কেউ আটকে গেলে দোষ screen-এর।']
        ],
        university: { buet: ['CSE425 Human Computer Interaction', 'CSE325 Information Systems Development and Management', 'CSE200 Technical Writing and Presentation'], du: ['CSE 4251 Human Computer Interaction', 'CSE 3103 Web Engineering and Technology', 'CSE 3215 Mobile Application Development'] },
        resources: {
            nnbasics: { name: 'UX Basics: Study Guide', by: 'Nielsen Norman Group', kind: 'docs', access: 'free', url: 'https://www.nngroup.com/articles/ux-basics-study-guide/' },
            heuristics: { name: '10 Usability Heuristics', by: 'Nielsen Norman Group', kind: 'docs', access: 'free', url: 'https://www.nngroup.com/articles/ten-usability-heuristics/' },
            severity: { name: 'Severity ratings for usability problems', by: 'Nielsen Norman Group', kind: 'docs', access: 'free', url: 'https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/' },
            laws: { name: 'Laws of UX', by: 'Jon Yablonski', kind: 'docs', access: 'free', url: 'https://lawsofux.com/' },
            interviews: { name: 'Using in-depth interviews', by: 'GOV.UK Service Manual', kind: 'docs', access: 'free', url: 'https://www.gov.uk/service-manual/user-research/using-in-depth-interviews' },
            moderated: { name: 'Using moderated usability testing', by: 'GOV.UK Service Manual', kind: 'docs', access: 'free', url: 'https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing' },
            chinterview: { name: 'Challenge: User Interview', by: 'UX Tools', kind: 'lab', access: 'free', url: 'https://www.uxtools.co/challenges/user-interview' },
            chcards: { name: 'Challenge: Card Sorting', by: 'UX Tools', kind: 'lab', access: 'free', url: 'https://www.uxtools.co/challenges/card-sorting' },
            chflow: { name: 'Challenge: User Flow', by: 'UX Tools', kind: 'lab', access: 'free', url: 'https://www.uxtools.co/challenges/user-flow' },
            chtest: { name: 'Challenge: Usability Test', by: 'UX Tools', kind: 'lab', access: 'free', url: 'https://www.uxtools.co/challenges/usability-test' },
            chsystem: { name: 'Challenge: Design System', by: 'UX Tools', kind: 'lab', access: 'free', url: 'https://www.uxtools.co/challenges/design-system' },
            figma: { name: 'Figma Design for beginners', by: 'Figma Learn', kind: 'course', access: 'account', url: 'https://help.figma.com/hc/en-us/articles/30848209492887', note: ['The free Starter plan is enough for this course. It limits how many shared files you can keep.', 'এই কোর্সের জন্য ফ্রি Starter plan-ই যথেষ্ট। তবে কয়টি file অন্যদের সঙ্গে মিলে ব্যবহার করা যাবে, তার একটি সীমা আছে।'] },
            figmaedu: { name: 'Figma for students', by: 'Figma', kind: 'tool', access: 'account', url: 'https://www.figma.com/education/students/', note: ['Free for students after Figma checks that you study', 'আপনি শিক্ষার্থী, তা যাচাই হয়ে গেলে ফ্রি'] },
            hig: { name: 'Human Interface Guidelines: Layout', by: 'Apple', kind: 'docs', access: 'free', url: 'https://developer.apple.com/design/human-interface-guidelines/layout' },
            material: { name: 'Accessible structure and touch targets', by: 'Google Material Design 3', kind: 'docs', access: 'free', url: 'https://m3.material.io/foundations/designing/structure' },
            forms: { name: 'Learn Forms', by: 'Google web.dev', kind: 'course', access: 'free', url: 'https://web.dev/learn/forms' },
            target: { name: 'Target size (minimum), WCAG 2.2', by: 'W3C', kind: 'docs', access: 'free', url: 'https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html' },
            a11y: { name: 'Digital Accessibility Foundations', by: 'W3C', kind: 'course', access: 'account', url: 'https://www.w3.org/WAI/courses/foundations-course/', note: ['Free course. Only the verified certificate costs money.', 'কোর্স ফ্রি। শুধু verified certificate নিতে টাকা লাগে।'] },
            deceptive: { name: 'Types of deceptive pattern', by: 'Harry Brignull', kind: 'book', access: 'free', url: 'https://deceptive.design/book/contents/part-3' },
            google: { name: 'Google UX Design Certificate', by: 'Google on Coursera', kind: 'cert', access: 'paid', url: 'https://grow.google/certificates/ux-design/', note: ['Seven courses paid by monthly subscription. Coursera offers financial aid.', 'সাতটি কোর্স, প্রতি মাসে subscription দিতে হয়। Coursera-তে financial aid-এর আবেদন করা যায়।'] },
            refactoring: { name: 'Refactoring UI', by: 'Adam Wathan and Steve Schoger', kind: 'book', access: 'paid', url: 'https://refactoringui.com/' }
        },
        modules: [
            { id: 'foundations', level: 1, title: ['How people use screens', 'মানুষ screen কীভাবে ব্যবহার করেন'],
                why: ['Good design feels obvious because it follows how people already see, remember and decide.', 'ভালো ডিজাইন সহজ মনে হয়, কারণ মানুষ যেভাবে দেখেন, মনে রাখেন আর সিদ্ধান্ত নেন, ডিজাইনটি সেভাবেই বানানো।'],
                plan: [
                { days: 3, text: ['Learn the ten heuristics. Use one bad local website for an hour and write 20 problems, each with its heuristic.', 'দশটি heuristic শিখুন। দেশের একটি খারাপ website এক ঘণ্টা ব্যবহার করুন, আর ২০টি সমস্যা লিখুন। প্রতিটির পাশে লিখুন কোন heuristic ভেঙেছে।'] },
                { days: 2, text: ['Do the lab. Measure buttons and thumb reach in five apps on your own phone.', 'ল্যাবটি করুন। তারপর নিজের ফোনের পাঁচটি app-এ মেপে দেখুন button কত বড়, আর বুড়ো আঙুল কতদূর পৌঁছায়।'] },
                { days: 3, text: ['Redraw ten good screens by hand and note the pattern: list, card, form, tab. Collect empty, loading and error states.', 'দশটি ভালো স্ক্রিন হাতে আঁকুন, আর কোনটি কী ধরনের লিখুন: list, card, form, tab। Screen ফাঁকা, loading আর error অবস্থায় কেমন দেখায়, তার ছবি জমান।'] }],
            build: ['A heuristic review of one service: ten problems, pictures, and a fix for the worst three.', 'একটি সেবা heuristic দিয়ে যাচাই করা: দশটি সমস্যা, ছবি, আর সবচেয়ে খারাপ তিনটি কীভাবে ঠিক করা যায়।'],
            done: [
                ['Name why a screen is hard to use', 'একটি স্ক্রিন কেন কঠিন লাগছে, বলতে পারেন'],
                ['Place the main action in easy reach', 'আসল কাজটি হাতের সহজ নাগালে রাখেন'],
                ['Design the bad moments too', 'সমস্যা হলে কী দেখাবে, তা-ও ডিজাইন করেন']],
            concepts: [
                    { name: ['UX and UI', 'UX আর UI'], text: ['UX is the whole experience of getting something done. UI is the screen you touch on the way.', 'UX হলো একটি কাজ শেষ করার পুরো অভিজ্ঞতা। UI হলো সেই পথে যে screen আপনি ছুঁয়ে দেখেন।'] },
                    { name: ['Heuristics', 'Heuristics'], text: ['Ten broad rules, such as “show what is happening” and “let people undo”. They find many problems before any test.', 'দশটি সাধারণ নিয়ম, যেমন “কী হচ্ছে দেখান” আর “ফিরে যাওয়ার পথ রাখুন”। এগুলো মেলালে মানুষ দিয়ে পরীক্ষা করার আগেই অনেক সমস্যা ধরা পড়ে।'] },
                    { name: ['Familiar patterns', 'চেনা নিয়মে বানান'], text: ['People spend most time in other apps and expect yours to work the same way. Be new only where it helps.', 'মানুষ বেশির ভাগ সময় কাটান অন্য অ্যাপে। তাই তাঁরা ধরে নেন আপনারটিও একইভাবে চলবে। নতুন কিছু করুন শুধু তখনই, যখন তাতে সত্যিই সুবিধা হয়।'] },
                    { name: ['The five states', 'পাঁচ রকম অবস্থা'], text: ['Every screen can be empty, loading, partly filled, full or broken. Design all five.', 'প্রতিটি screen ফাঁকা থাকতে পারে, loading হতে পারে, অর্ধেক ভরা, পুরো ভরা বা নষ্টও হতে পারে। পাঁচটিই ডিজাইন করুন।'] }],
                labs: ['thumb-reach'],
                practice: [{ key: 'nnbasics', do: ['Read the first five articles in the guide.', 'Guide-এর প্রথম পাঁচটি লেখা পড়ুন।'] }, { key: 'heuristics', do: ['Take one app you use daily and find one break of each rule.', 'প্রতিদিন ব্যবহার করেন এমন একটি অ্যাপ নিন। প্রতিটি নিয়ম কোথায় ভেঙেছে, একটি করে খুঁজুন।'] }, { key: 'laws', do: ['Learn Fitts, Hick and Jakob first.', 'আগে Fitts, Hick আর Jakob শিখুন।'] }] },
            { id: 'research', level: 1, title: ['User research', 'ব্যবহারকারীকে জানা'],
                why: ['You are not the user. An hour with five people saves weeks of building the wrong thing.', 'আপনি নিজে ব্যবহারকারী নন। পাঁচজনের সঙ্গে এক ঘণ্টা কথা বললে কয়েক সপ্তাহ ধরে ভুল জিনিস বানাতে হয় না।'],
                plan: [
                { days: 3, text: ['Write an interview guide. Do the lab. Practise with two friends and listen to the recording, with permission.', 'Interview-তে কী কী জিজ্ঞেস করবেন, লিখুন। ল্যাবটি করুন। দুজন বন্ধুর সঙ্গে অনুশীলন করুন, আর তাঁদের অনুমতি নিয়ে recording শুনুন।'] },
                { days: 4, text: ['Interview five people about one annoying service. Watch two of them use it.', 'মানুষকে ভোগায় এমন একটি সেবা নিয়ে পাঁচজনের interview নিন। তাঁদের দুজনকে সেটি ব্যবহার করতে দেখুন।'] },
                { days: 3, text: ['Affinity map, journey map and one problem statement. Ask someone to argue against your conclusion.', 'Affinity map, journey map আর একটি problem statement বানান। একজনকে বলুন আপনার সিদ্ধান্তের বিপক্ষে যুক্তি দিতে।'] }],
            build: ['A research report: five people, patterns with quotes, a journey map and one problem statement.', 'একটি রিপোর্ট: পাঁচজন মানুষ, তাঁদের নিজের কথাসহ কী কী মিল পেলেন, একটি journey map আর একটি problem statement।'],
            done: [
                ['Ask without leading', 'এমনভাবে জিজ্ঞেস করেন, যাতে প্রশ্নের মধ্যেই উত্তর বলে দেওয়া না হয়'],
                ['Back every finding with two people', 'প্রতিটি কথার পেছনে অন্তত দুজন মানুষ আছেন'],
                ['Protect names and recordings', 'মানুষের নাম আর recording নিরাপদে রাখেন']],
            concepts: [
                    { name: ['Ask about the past', 'যা হয়ে গেছে তা জিজ্ঞেস করুন'], text: ['“Tell me about the last time” gives facts. “Would you use” gives politeness.', '“শেষবার কী হয়েছিল?” জিজ্ঞেস করলে আসল কথা জানা যায়। “ব্যবহার করবেন কি?” জিজ্ঞেস করলে মানুষ ভদ্রতা করে হ্যাঁ বলেন।'] },
                    { name: ['Interviews and surveys', 'Interview আর survey'], text: ['Interviews explain why, with few people. Surveys count how many, once you know what to ask.', 'Interview-তে অল্প কয়েকজনের কাছ থেকে জানা যায় কেন। কী জিজ্ঞেস করবেন জেনে গেলে survey দিয়ে জানা যায় কতজন।'] },
                    { name: ['Patterns', 'মিল খুঁজুন'], text: ['Put one fact on each note, group the notes and name the groups. Three people with the same trouble is a lead.', 'একেকটি নোটে একটি করে তথ্য লিখুন, মিল দেখে দল করুন, আর প্রতিটি দলের নাম দিন। তিনজনের একই সমস্যা থাকলে বুঝবেন এদিকে আরও খোঁজা দরকার।'] },
                    { name: ['Problem statement', 'সমস্যাটি এক বাক্যে'], text: ['Who, needs what, because of what. No solution inside it.', 'কার লাগবে, কী লাগবে আর কেন। সমাধান কী হবে, তা এখানে লিখবেন না।'] }],
                labs: ['better-questions'],
                practice: [{ key: 'interviews', do: ['Use its advice to write a one-page discussion guide.', 'এখানকার পরামর্শ ধরে এক পেজে আপনার প্রশ্নগুলো লিখুন।'] }, { key: 'chinterview', do: ['Do the full interview exercise with a friend of a friend.', 'বন্ধুর কোনো বন্ধুকে নিয়ে interview-এর পুরো অনুশীলনটি করুন।'] }, { key: 'google', do: ['A guided path with peer-graded projects, if you can pay or get aid.', 'একটু একটু করে শেখার পথ, সঙ্গে project। টাকা বা aid-এর ব্যবস্থা হলে করতে পারেন।'] }] },
            { id: 'structure', level: 2, title: ['Information architecture and flows', 'তথ্য সাজানো আর user flow'],
                why: ['If people cannot find it, it does not exist. Menus should follow the user’s mind, not the office chart.', 'যা খুঁজে পাওয়া যায় না, তা থাকা আর না থাকা সমান কথা। Menu হওয়া উচিত ব্যবহারকারী যেভাবে ভাবেন সেভাবে, অফিসের বিভাগ ধরে নয়।'],
                plan: [
                { days: 3, text: ['Run a card sort with six people. Do the lab, then test your own menu with a tree test.', 'ছয়জনকে নিয়ে card sort করুন। তারপর ল্যাবটি করুন, আর আপনার menu একটি tree test দিয়ে পরীক্ষা করুন।'] },
                { days: 4, text: ['Draw flows with the sad paths: no signal, no money, wrong code. Count the steps before and after.', 'একটি flow আঁকুন, আর কোথায় কোথায় আটকাতে পারে তা-ও দেখান: signal নেই, টাকা নেই, code ভুল। আগে কয় ধাপ ছিল আর এখন কয় ধাপ, গুনুন।'] }],
            build: ['A site map and three full flows for your service, tested with three people on paper.', 'আপনার সেবার একটি site map আর তিনটি পুরো flow, কাগজে এঁকে তিনজনকে দিয়ে পরীক্ষা করা।'],
            done: [
                ['Name things in the words of users', 'ব্যবহারকারী যে শব্দ বলেন, সেই শব্দেই নাম দেন'],
                ['Find a step that can disappear', 'কোন ধাপ বাদ দেওয়া যায়, খুঁজে পান'],
                ['Draw what happens when things go wrong', 'ভুল হলে কী হবে, তা-ও আঁকতে পারেন']],
            concepts: [
                    { name: ['Card sorting', 'Card sorting'], text: ['People group cards the way that makes sense to them. You learn their groups and their words.', 'মানুষ নিজের মতো করে card দলে দলে সাজান। এতে জানা যায় তাঁরা কোনটির সঙ্গে কোনটি রাখেন, আর কোন শব্দ ব্যবহার করেন।'] },
                    { name: ['Tree testing', 'Tree testing'], text: ['The reverse check: show only the menu words and ask “where would you look?”', 'এটি উল্টো দিক থেকে পরীক্ষা: শুধু menu-র শব্দগুলো দেখিয়ে জিজ্ঞেস করুন, “এটি কোথায় খুঁজবেন?”'] },
                    { name: ['Labels', 'কী নাম দেবেন'], text: ['Use the word a user would say to a friend. “Miscellaneous” helps nobody.', 'ব্যবহারকারী বন্ধুকে যে শব্দে বলতেন, সেটিই দিন। “বিবিধ” লিখলে কারও কোনো লাভ হয় না।'] },
                    { name: ['User flow', 'User flow'], text: ['Draw every step from wish to done, with the wrong turns. Then remove steps.', 'কাজটি করতে চাওয়া থেকে শেষ হওয়া পর্যন্ত প্রতিটি ধাপ আঁকুন, ভুল হলে কোথায় যাবেন তা-ও। তারপর ধাপ কমান।'] }],
                labs: ['menu-that-fits'],
                practice: [{ key: 'chcards', do: ['Run a card sort with paper cards and five people.', 'কাগজের card দিয়ে পাঁচজনকে নিয়ে card sort করুন।'] }, { key: 'chflow', do: ['Draw a flow, then cut one third of its steps.', 'একটি flow আঁকুন, তারপর তিন ভাগের এক ভাগ ধাপ বাদ দিন।'] }] },
            { id: 'interface', level: 2, title: ['Wireframes and visual interface', 'Wireframe আর চোখে দেখা interface'],
                why: ['Order of space and size tells people what belongs together and what to press.', 'ফাঁকা জায়গা আর মাপ ঠিক থাকলে মানুষ নিজেই বোঝেন কোনটির সঙ্গে কোনটি যায়, আর কোথায় চাপ দিতে হবে।'],
                plan: [
                { days: 4, text: ['Learn Figma: frames, auto layout, constraints, styles. Rebuild five screens to the pixel.', 'Figma শিখুন: frame, auto layout, constraint আর style। পাঁচটি স্ক্রিন দেখে দেখে হুবহু বানান।'] },
                { days: 3, text: ['Do the lab. Spacing, type and colour roles. Design one screen three ways and choose with reasons.', 'ল্যাবটি করুন। তারপর ফাঁকা জায়গা, অক্ষর আর রং নিয়ে কাজ করুন। একটি স্ক্রিন তিনভাবে বানান, আর একটি বেছে নিন, কেন নিলেন তা-ও বলুন।'] },
                { days: 4, text: ['Components with variants and real content: long Bangla names, no picture, zero results. Then a tablet size.', 'Variant-সহ component বানান, আর তাতে আসল লেখা দিন: লম্বা একটি বাংলা নাম, ছবি নেই, একটিও ফল নেই। তারপর tablet-এর মাপে করুন।'] }],
            build: ['Eight screens of your service in Figma, made from components, with real two-language content.', 'আপনার সেবার আটটি স্ক্রিন, Figma-তে component দিয়ে বানানো, আর দুই ভাষায় আসল লেখা দেওয়া।'],
            done: [
                ['Change one component and see all screens follow', 'একটি component বদলালে সব স্ক্রিনেই বদলে যায়'],
                ['Explain each space and size', 'প্রতিটি ফাঁক আর মাপ কেন এমন, বলতে পারেন'],
                ['Design with the longest word, not the nicest', 'সুন্দর ছোট শব্দ দিয়ে নয়, সবচেয়ে লম্বা শব্দ দিয়ে ডিজাইন করেন']],
            concepts: [
                    { name: ['Wireframe first', 'আগে wireframe'], text: ['Grey boxes and real words. Colour too early starts the wrong discussion.', 'ধূসর বাক্স আর আসল লেখা দিয়ে শুরু করুন। শুরুতেই রং দিলে সবাই রং নিয়েই কথা বলতে থাকেন।'] },
                    { name: ['8-point spacing', '৮-এর হিসাবে ফাঁক'], text: ['Use 8, 16, 24, 32 for space, and 4 for tight pairs. Fewer choices make screens agree with each other.', 'ফাঁক রাখুন ৮, ১৬, ২৪ বা ৩২, আর খুব কাছাকাছি দুটি জিনিসের মাঝে ৪। কম মাপ ব্যবহার করলে সব screen একই রকম দেখায়।'] },
                    { name: ['Touch target', 'আঙুলে চাপার জায়গা'], text: ['Fingers are wide. Apple advises 44 points and Google 48 dp for a control.', 'আঙুল চওড়া হয়। তাই Apple বলে অন্তত ৪৪ point রাখতে, আর Google বলে ৪৮ dp।'] },
                    { name: ['Real content', 'আসল লেখা দিন'], text: ['Test with the longest name, the biggest price and Bangla text. Pretty placeholder text hides the trouble.', 'সবচেয়ে লম্বা নাম, সবচেয়ে বড় দাম আর বাংলা লেখা দিয়ে দেখুন। বানানো ছোট লেখা দিলে সমস্যা চোখে পড়ে না।'] },
                    { name: ['Components', 'Component'], text: ['Build a button once with its states, then reuse it. A change in one place changes all.', 'সব অবস্থাসহ একটি বোতাম একবার বানান, আর বারবার সেটিই ব্যবহার করুন। এক জায়গায় বদলালে সব জায়গায় বদলে যায়।'] }],
                labs: ['ticket-spacing'],
                practice: [{ key: 'figma', do: ['Finish the course and rebuild the lab’s ticket card with auto layout.', 'কোর্সটি শেষ করুন, তারপর ল্যাবের টিকিটের card-টি auto layout দিয়ে আবার বানান।'] }, { key: 'figmaedu', do: ['Apply with your university email or student ID.', 'বিশ্ববিদ্যালয়ের email বা student ID দিয়ে আবেদন করুন।'] }, { key: 'hig', do: ['Check your layout against Apple’s advice.', 'নিজের layout Apple-এর পরামর্শের সঙ্গে মিলিয়ে দেখুন।'] }, { key: 'refactoring', do: ['A well-known book of small visual fixes, good if you come from coding.', 'দেখতে ভালো করার ছোট ছোট উপায় নিয়ে একটি চেনা বই। যাঁরা code লেখা থেকে ডিজাইনে আসেন, তাঁদের কাজে লাগে।'] }] },
            { id: 'forms', level: 2, title: ['Forms and accessibility', 'Form, আর সবাই যেন ব্যবহার করতে পারেন'],
                why: ['Money, bookings and sign-ups all pass through a form. It is where most people give up.', 'টাকা দেওয়া, booking, account খোলা, সবই form দিয়ে হয়। আর অনেকে এখানে এসেই ছেড়ে দেন।'],
                plan: [
                { days: 3, text: ['Do the lab. Redesign one long public form: remove, group, order, explain. Write every error message.', 'ল্যাবটি করুন। তারপর লম্বা একটি সরকারি form নতুন করে ডিজাইন করুন: কিছু ঘর বাদ দিন, বাকিগুলো দলে ভাগ করুন, ক্রম ঠিক করুন, আর বুঝিয়ে লিখুন। প্রতিটি error message লিখুন।'] },
                { days: 4, text: ['Accessibility: contrast, focus order, screen reader, zoom, one hand. Use your phone’s screen reader for an hour.', 'সবাই যেন ব্যবহার করতে পারেন, সেদিক দেখুন: contrast, focus-এর ক্রম, screen reader, zoom আর এক হাতে ব্যবহার। ফোনের screen reader চালু করে এক ঘণ্টা কাজ করুন।'] }],
            build: ['A form with half the questions, all states drawn, and an accessibility note for the developer.', 'আগের অর্ধেক প্রশ্ন নিয়ে একটি form। সব অবস্থা আঁকা, আর developer-এর জন্য accessibility-র নোট আছে।'],
            done: [
                ['Defend every question in a form', 'Form-এর প্রতিটি প্রশ্ন কেন আছে, বলতে পারেন'],
                ['Write an error that says what to do', 'এমন error লেখেন, যা পড়ে বোঝা যায় কী করতে হবে'],
                ['Complete a task with the screen reader on', 'Screen reader চালিয়েই পুরো কাজটি শেষ করতে পারেন']],
            concepts: [
                    { name: ['Labels stay', 'Label যেন হারিয়ে না যায়'], text: ['Text inside the box disappears when you type. Put the label above, where it stays.', 'ঘরের ভেতরের হালকা লেখা টাইপ শুরু করলেই মুছে যায়। তাই label ঘরের ওপরে দিন, যাতে সব সময় দেখা যায়।'] },
                    { name: ['Ask less', 'কম প্রশ্ন করুন'], text: ['For every field, name the person who will use the answer. No name, no field.', 'প্রতিটি ঘরের জন্য বলুন, এই উত্তর কে কাজে লাগাবেন। কারও নাম বলতে না পারলে ঘরটি বাদ দিন।'] },
                    { name: ['Helpful errors', 'কাজে লাগে এমন error'], text: ['Say what is wrong and how to fix it, beside the field, and keep what was typed.', 'ঘরের পাশেই লিখুন কী ভুল হয়েছে আর কীভাবে ঠিক করতে হবে। মানুষ যা লিখেছেন, তা মুছে দেবেন না।'] },
                    { name: ['Accessible for all', 'সবার জন্য'], text: ['Good contrast, keyboard use and proper labels help blind users, and also anyone with a cracked phone in the sun.', 'ভালো contrast, keyboard দিয়ে চালানো আর ঠিক label থাকলে যিনি চোখে দেখেন না তাঁর সুবিধা হয়। আর রোদে দাঁড়িয়ে ভাঙা ফোন হাতে যিনি আছেন, তাঁরও।'] }],
                labs: ['clinic-form'],
                practice: [{ key: 'forms', do: ['Read the parts on design, usability and accessibility.', 'Design, usability আর accessibility-র অংশগুলো পড়ুন।'] }, { key: 'target', do: ['See the legal-style minimum of 24 px and its exceptions.', 'অন্তত ২৪ px রাখার নিয়মটি আর কখন তা মানতে হয় না, দেখুন।'] }, { key: 'material', do: ['Compare the size and space rules with your own screens.', 'মাপ আর ফাঁকের নিয়ম নিজের screen-এর সঙ্গে মিলিয়ে দেখুন।'] }, { key: 'a11y', do: ['Take the course over four weeks.', 'চার সপ্তাহে কোর্সটি করুন।'] }] },
            { id: 'testing', level: 2, title: ['Prototype and usability testing', 'Prototype আর usability test'],
                why: ['Watching five people try your design teaches more than fifty opinions about it.', 'পাঁচজনকে আপনার ডিজাইন ব্যবহার করতে দেখলে যা শিখবেন, পঞ্চাশজনের মতামত শুনেও তা শেখা যায় না।'],
                plan: [
                { days: 3, text: ['Build a clickable prototype and a test script with five tasks. Do a rehearsal with a friend.', 'Click করা যায় এমন একটি prototype বানান, আর পাঁচটি কাজ দিয়ে test-এর script লিখুন। একজন বন্ধুর সঙ্গে আগে মহড়া দিন।'] },
                { days: 4, text: ['Do the lab, then test with five people. Write facts first, meaning later. Rank by harm and frequency.', 'ল্যাবটি করুন, তারপর পাঁচজনকে নিয়ে test করুন। আগে লিখুন কী ঘটল, পরে তার মানে। কতটা ক্ষতি আর কতবার হয়, তা দেখে সাজান।'] },
                { days: 3, text: ['Repair the top three and test again with new people. Show what got better and what got worse.', 'সবচেয়ে বড় তিনটি সমস্যা ঠিক করুন, আর নতুন মানুষ নিয়ে আবার test করুন। কী ভালো হলো আর কী খারাপ হলো, দুটিই দেখান।'] }],
            build: ['A test report from two rounds with a one-page summary for a busy manager.', 'দুবার test করার একটি রিপোর্ট। ব্যস্ত manager-এর জন্য শুরুতে এক পেজের সারাংশ।'],
            done: [
                ['Stay silent when a person struggles', 'কেউ আটকে গেলেও চুপ করে দেখতে পারেন'],
                ['Choose the number of people with a reason', 'কতজন মানুষ লাগবে আর কেন, বলতে পারেন'],
                ['Change your own favourite idea after a test', 'Test-এর পর নিজের পছন্দের idea-ও বদলাতে পারেন']],
            concepts: [
                    { name: ['Prototype', 'Prototype'], text: ['Only as real as the question needs. Paper answers “is the order right?”', 'যা জানতে চান, prototype শুধু ততটুকু আসল হলেই চলে। “ধাপের ক্রম কি ঠিক আছে?” জানতে কাগজই যথেষ্ট।'] },
                    { name: ['Tasks, not tours', 'কাজ দিন, দেখিয়ে দেবেন না'], text: ['Say “your mother has a fever, book a doctor”, never “click the red button”.', 'বলুন, “আপনার মায়ের জ্বর, ডাক্তারের সময় নিন”। কখনো বলবেন না, “লাল বোতামটি চাপুন”।'] },
                    { name: ['Stay quiet', 'চুপ থাকুন'], text: ['Count to ten before you help. The silence is where you learn.', 'সাহায্য করার আগে মনে মনে দশ পর্যন্ত গুনুন। ওই চুপ থাকার সময়েই সবচেয়ে বেশি শেখা যায়।'] },
                    { name: ['Severity', 'সমস্যা কতটা বড়'], text: ['How many people, how badly are they hurt, and does it happen every time? That decides the order of repair.', 'কতজনের হয়, কতটা ক্ষতি হয় আর বারবার হয় কি না। এগুলো দেখে ঠিক করুন কোনটি আগে সারাবেন।'] }],
                labs: ['how-many-people'],
                practice: [{ key: 'moderated', do: ['Follow the checklist for your first test.', 'প্রথমবার test করার সময় এখানকার তালিকাটি ধরে কাজ করুন।'] }, { key: 'chtest', do: ['Plan a test, run it and write the summary.', 'একটি test-এর পরিকল্পনা করুন, চালান, আর কী পেলেন অল্প কথায় লিখুন।'] }, { key: 'severity', do: ['Rate ten problems you found with this scale.', 'নিজের পাওয়া দশটি সমস্যাকে এই নিয়মে নম্বর দিন।'] }] },
        { id: 'systems', level: 3, title: ['Design systems, themes and motion', 'Design system, theme আর motion'],
            why: ['One screen is a picture; a hundred screens need rules. Teams pay for designers who can keep a product in order as it grows.', 'একটি স্ক্রিন একটি ছবির মতো। কিন্তু একশটি স্ক্রিন হলে নিয়ম লাগে। বড় product-ও যিনি গুছিয়ে রাখতে পারেন, team তাঁকেই চায়।'],
            plan: [
                { days: 4, text: ['Tokens: name colours by job, not by look. Do the lab. Build light and dark themes with Figma variables.', 'Token শিখুন: রঙের নাম দিন তার কাজ দেখে, দেখতে কেমন তা দেখে নয়। ল্যাবটি করুন। তারপর Figma variable দিয়ে light আর dark theme বানান।'] },
                { days: 4, text: ['Ten components with states, sizes and rules for use. Compare with two public systems and note the differences.', 'দশটি component বানান, প্রতিটির সব অবস্থা, মাপ আর ব্যবহারের নিয়মসহ। সবার জন্য খোলা দুটি design system-এর সঙ্গে মিলিয়ে তফাত লিখুন।'] },
                { days: 3, text: ['Motion that explains: where did it go, what changed. Set times and offer less motion for those who ask.', 'এমন motion শিখুন, যা দেখে কিছু বোঝা যায়: কোথায় গেল, কী বদলাল। কত সময় চলবে ঠিক করুন, আর যাঁরা কম নড়াচড়া চান তাঁদের জন্য কমিয়ে দিন।'] }],
            build: ['A small design system: tokens, ten components, two themes and a page of rules.', 'ছোট একটি design system: token, দশটি component, দুটি theme আর এক পেজের নিয়ম।'],
            done: [
                ['Change a theme without touching a screen', 'একটি স্ক্রিনেও হাত না দিয়ে theme বদলাতে পারেন'],
                ['Decide if a new component is really needed', 'নতুন একটি component সত্যিই লাগবে কি না, বলতে পারেন'],
                ['Use motion only when it explains', 'কিছু বোঝাতে হলে তবেই motion দেন']],
            concepts: [
 { name: ['Token', 'Token'], text: ['A named decision, such as “text on surface”. Screens use the name, themes decide the value.', 'একটি সিদ্ধান্তের নাম, যেমন “surface-এর ওপরের লেখা”। স্ক্রিন শুধু নামটি ব্যবহার করে, আর কোন রং হবে তা ঠিক করে theme।'] },
 { name: ['Dark is not inverted', 'Dark মানে রং উল্টে দেওয়া নয়'], text: ['On dark, raised surfaces get lighter, and strong colours need less strength.', 'Dark theme-এ যে surface ওপরে থাকে, সেটি একটু হালকা হয়। আর জোরালো রং একটু কমিয়ে দিতে হয়।'] },
 { name: ['Component contract', 'Component নিয়ে যা যা লেখা থাকবে'], text: ['What it is for, what may change, all its states, and when not to use it.', 'কী কাজে লাগে, কী কী বদলানো যায়, কোন কোন অবস্থা আছে, আর কখন ব্যবহার করা যাবে না।'] }],
            labs: ['two-themes'],
            practice: [{ key: 'chsystem', do: ['Read about design systems and write the contract of one component.', 'Design system নিয়ে পড়ুন, আর একটি component-এর নিয়মগুলো লিখুন।'] }, { key: 'material', do: ['Compare a text field in this public system with your own.', 'এই design system-এর text field-এর সঙ্গে আপনারটি মিলিয়ে দেখুন।'] }] },
            { id: 'ethics', level: 3, title: ['Honest design, systems and portfolio', 'সৎ ডিজাইন, design system আর portfolio'],
                why: ['You will be asked to trick someone one day. Know the names of the tricks, and a better answer.', 'একদিন কেউ আপনাকে এমন screen বানাতে বলবেন, যা মানুষকে ঠকায়। এই কৌশলগুলোর নাম জেনে রাখুন, আর এর বদলে কী করা যায় তা-ও।'],
                plan: [
                { days: 2, text: ['Do the lab. Collect ten deceptive screens and redesign two honestly without losing the business goal.', 'ল্যাবটি করুন। তারপর মানুষ ঠকায় এমন দশটি স্ক্রিনের ছবি জমান, আর দুটি সৎভাবে আবার বানান। ব্যবসার লক্ষ্যটি যেন তবু পূরণ হয়।'] },
                { days: 5, text: ['Finish the final project: from interviews to the second test. Hand it to a developer friend and answer questions.', 'শেষ project-টি শেষ করুন: interview থেকে শুরু করে দ্বিতীয় test পর্যন্ত। একজন developer বন্ধুকে বুঝিয়ে দিন, আর তাঁর প্রশ্নের উত্তর দিন।'] },
                { days: 4, text: ['Portfolio: two case studies that show wrong turns. Practise a ten-minute talk and a live design task.', 'Portfolio বানান: দুটি case study, যাতে কোথায় ভুল করেছিলেন তা-ও আছে। দশ মিনিট কথা বলার আর সবার সামনে ডিজাইন করার অনুশীলন করুন।'] }],
            build: ['A published case study with both tests, and a hand-off file that a developer accepts.', 'প্রকাশ করা একটি case study, যাতে দুবার test আছে। আর এমন একটি file, যা দেখে developer কাজ শুরু করতে পারেন।'],
            done: [
                ['Refuse a trick and offer something better', 'মানুষ ঠকানোর ডিজাইনে না বলতে পারেন, আর তার বদলে ভালো কিছু দেখাতে পারেন'],
                ['Hand off without a meeting', 'Meeting ছাড়াই developer-কে কাজ বুঝিয়ে দিতে পারেন'],
                ['Tell the story of a decision in two minutes', 'একটি সিদ্ধান্ত কেন নিলেন, দুই মিনিটে বলতে পারেন']],
            concepts: [
                    { name: ['Deceptive patterns', 'Deceptive pattern'], text: ['Preselected extras, hidden costs, shaming words and hard-to-find cancel buttons. Some countries punish them by law.', 'আগে থেকেই টিক দেওয়া বাড়তি জিনিস, লুকানো খরচ, লজ্জা দেওয়া কথা, আর খুঁজে পাওয়া যায় না এমন cancel। কিছু দেশে এর জন্য আইনে শাস্তিও আছে।'] },
                    { name: ['Design system', 'Design system'], text: ['Shared colours, type, spacing and components with rules for use. It saves arguments.', 'সবাই মিলে ব্যবহার করার রং, অক্ষর, ফাঁক আর component, সঙ্গে ব্যবহারের নিয়ম। এতে কথা কাটাকাটি কমে।'] },
                    { name: ['Hand-off', 'Developer-কে বুঝিয়ে দেওয়া'], text: ['Give developers the states, the sizes, the words and the reasons. Talk early, not at the end.', 'Developer-কে দিন সব অবস্থা, মাপ, লেখা আর কেন এমন করলেন তা। আর কথা বলুন শুরুতেই, একদম শেষে নয়।'] },
                    { name: ['Case study', 'Case study'], text: ['Problem, what you learned, what you tried, what changed after testing. Show the wrong turns too.', 'সমস্যা কী ছিল, কী জানলেন, কী কী চেষ্টা করলেন, আর test-এর পর কী বদলালেন। কোথায় ভুল করেছিলেন, তা-ও দেখান।'] }],
                labs: ['honest-offer'],
                practice: [{ key: 'deceptive', do: ['Learn the types, then photograph three in apps you use.', 'কৌশলগুলো চিনে নিন, তারপর নিজের ফোনের অ্যাপ থেকে তিনটির screenshot নিন।'] }, { key: 'chsystem', do: ['Build a small system: colours, type, button, input, card.', 'ছোট একটি system বানান: রং, অক্ষর, বোতাম, input আর card।'] }] }
        ],
        project: ['Choose a service that annoys people around you, such as buying a bus ticket or getting a certificate from your department. Interview five people, sort their problems, draw a flow and a clickable Figma prototype, test it with five more people and improve it once. Publish the case study with the test notes, names removed.', 'আশপাশের মানুষকে ভোগায় এমন একটি সেবা বেছে নিন, যেমন বাসের টিকিট কেনা বা বিভাগ থেকে certificate তোলা। পাঁচজনের interview নিন, সমস্যাগুলো সাজান, flow বানান, আর Figma-তে click করা যায় এমন prototype বানান। আরও পাঁচজনকে দিয়ে test করুন, আর একবার আরও ভালো করুন। শেষে test-এর নোটসহ case study প্রকাশ করুন, মানুষের নাম বাদ দিয়ে।'],
        questions: [
            { q: ['How many people do you need for a usability test?', 'একটি usability test-এ কতজন লাগে?'], a: ['For finding problems, about five from one user group per round, because the same problems start to repeat. Then fix and test again. To prove a number, such as a success rate, you need many more.', 'সমস্যা খুঁজতে এক ধরনের ব্যবহারকারী প্রায় পাঁচজন হলেই চলে, কারণ এরপর একই সমস্যা বারবার আসে। সেগুলো ঠিক করে আবার test করি। তবে কত ভাগ মানুষ কাজটি পারেন, এমন সংখ্যা বলতে হলে আরও অনেক মানুষ লাগে।'] },
            { q: ['Your manager wants a feature that users did not ask for. What do you do?', 'Manager এমন একটি feature চাইছেন, যা কোনো ব্যবহারকারী চাননি। কী করবেন?'], a: ['I ask which result the feature should bring. Then I suggest the cheapest test, such as a paper prototype with five users this week, and we decide with what we see.', 'আগে জানতে চাইব, এই feature দিয়ে তিনি কী পেতে চান। তারপর সবচেয়ে কম খরচের একটি পরীক্ষার কথা বলব, যেমন এই সপ্তাহেই পাঁচজনকে কাগজের prototype দেখানো। সেখানে যা দেখব, তা থেকেই সিদ্ধান্ত নেব।'] },
            { q: ['How do you know that a design is accessible?', 'আপনার ডিজাইন সবাই ব্যবহার করতে পারেন কি না, কীভাবে বুঝবেন?'], a: ['I check contrast, text size and targets while designing, use the prototype by keyboard, and ask for proper labels and states in the hand-off. Automatic tools catch only a part, so I also test with disabled people when I can.', 'ডিজাইন করার সময়ই contrast, লেখার মাপ আর চাপার জায়গা দেখে নিই। Keyboard দিয়ে চালিয়ে দেখি। Developer-কে দেওয়ার সময় ঠিক label আর সব অবস্থা লিখে দিই। Automatic tool-এ শুধু কিছু সমস্যা ধরা পড়ে, তাই সুযোগ হলে প্রতিবন্ধী মানুষদের নিয়েও test করি।'] },
            { q: ['Why does your case study include a design that failed?', 'আপনার case study-তে এমন একটি ডিজাইন কেন রেখেছেন, যা কাজ করেনি?'], a: ['Because it shows how I decide. The test showed three of five people missed the button, so I moved it and tested again. A perfect story without a wrong turn is hard to believe.', 'কারণ এতে বোঝা যায় আমি কীভাবে সিদ্ধান্ত নিই। Test-এ পাঁচজনের তিনজন বোতামটি দেখতেই পাননি। তাই আমি সেটি সরিয়ে আবার test করেছি। একবারও ভুল হয়নি, এমন গল্প মানুষ বিশ্বাস করেন না।'] }
        ],
        labs: [
        { id: 'better-questions', type: 'triage', minutes: 7, title: ['Which questions will bring the truth?', 'কোন প্রশ্ন করলে সত্যি কথাটা জানা যাবে?'],
                goal: ['You will interview students for a made-up app that helps them find home tutoring jobs. A teammate wrote nine questions. Keep the good ones and name the fault in the others.', 'টিউশনি খুঁজে দেয় এমন একটি কাল্পনিক অ্যাপের জন্য শিক্ষার্থীদের interview নেবেন। আপনার সহকর্মী নয়টি প্রশ্ন লিখেছেন। ভালোগুলো রাখুন, আর বাকিগুলোর সমস্যা কোথায় বলুন।'],
                learn: ['Good questions ask about something that already happened and leave the answer open. People are bad at predicting themselves and kind to your idea.', 'ভালো প্রশ্ন হয় যা সত্যিই ঘটেছে তা নিয়ে, আর যেকোনো উত্তর দেওয়ার সুযোগ রাখে। নিজের ভবিষ্যৎ নিয়ে মানুষের আন্দাজ ঠিক হয় না। আর আপনার idea নিয়ে তাঁরা ভদ্রতা করে ভালোই বলেন।'],
                columns: [['Question', 'প্রশ্ন']],
                labels: [{ id: 'keep', text: ['Keep it', 'রাখুন'] }, { id: 'lead', text: ['Pushes toward an answer', 'উত্তরটা মুখে তুলে দেয়'] }, { id: 'guess', text: ['Asks for a guess about the future', 'ভবিষ্যৎ আন্দাজ করতে বলে'] }, { id: 'two', text: ['Two questions in one', 'একসঙ্গে দুটি প্রশ্ন'] }],
                items: [
                    { cells: [['Tell me about the last time you looked for a tutoring job.', 'শেষবার যখন টিউশনি খুঁজেছিলেন, তখন কী কী হয়েছিল বলুন তো।']], answer: 'keep', why: ['A real event, and the person chooses what matters.', 'সত্যিকারের ঘটনা, আর কোন কথাটা জরুরি তা তিনিই ঠিক করছেন।'] },
                    { cells: [['Would you use an app that finds tutoring jobs near you?', 'কাছাকাছি টিউশনি খুঁজে দেয় এমন একটি অ্যাপ ব্যবহার করবেন?']], answer: 'guess', why: ['A “yes” costs nothing. Ask what they did last time.', '“হ্যাঁ” বলতে তো কিছু লাগে না। বরং জিজ্ঞেস করুন শেষবার কী করেছিলেন।'] },
                    { cells: [['How annoying is it that tutoring agencies take such a big cut?', 'Agency-গুলো যে এত টাকা কেটে নেয়, এটা কতটা বিরক্তিকর?']], answer: 'lead', why: ['It has already decided that agencies are annoying and the cut is big.', 'প্রশ্নেই ধরে নেওয়া হয়েছে agency বিরক্তিকর, আর তারা বেশি টাকা নেয়।'] },
                    { cells: [['How did you agree on the salary, and did they pay on time?', 'বেতন কীভাবে ঠিক হলো, আর টাকা কি সময়মতো পেয়েছিলেন?']], answer: 'two', why: ['The person will answer the second half and forget the first. Ask one, wait, then ask the other.', 'মানুষ শেষের প্রশ্নটির উত্তর দেবেন, প্রথমটি ভুলে যাবেন। আগে একটি জিজ্ঞেস করুন, থামুন, তারপর অন্যটি।'] },
                    { cells: [['What was the hardest part? Why?', 'এর মধ্যে সবচেয়ে কঠিন ছিল কোনটা? কেন?']], answer: 'keep', why: ['A short follow-up on the same event. “Why” opens it further.', 'একই ঘটনা নিয়ে ছোট আরেকটি প্রশ্ন। “কেন” জিজ্ঞেস করলে আরও কথা বের হয়।'] },
                    { cells: [['How much would you pay each month for this service next year?', 'আগামী বছর এই সেবার জন্য মাসে কত টাকা দিতে রাজি?']], answer: 'guess', why: ['Nobody knows. Ask what they have paid for finding a job until now.', 'এটা কেউই জানেন না। জিজ্ঞেস করুন, কাজ খুঁজতে এ পর্যন্ত কত টাকা খরচ হয়েছে।'] },
                    { cells: [['Don’t you think a map would be the easiest way to see the jobs?', 'ম্যাপে দেখালে তো সবচেয়ে সহজ হতো, তাই না?']], answer: 'lead', why: ['You are selling your own solution. Most people will be polite and agree.', 'এখানে আপনি নিজের সমাধানটাই বেচতে চাইছেন। বেশির ভাগ মানুষ ভদ্রতা করে হ্যাঁ বলবেন।'] },
                    { cells: [['Can you show me on your phone how you search now?', 'এখন কীভাবে খোঁজেন, নিজের ফোনে একটু দেখাবেন?']], answer: 'keep', why: ['Watching beats telling. You will see groups, saved posts and tricks they forget to mention.', 'মুখে শোনার চেয়ে চোখে দেখা ভালো। কোন group, কোন save করা post আর কোন কৌশল কাজে লাগান, সব দেখতে পাবেন। এগুলো বলতে তাঁরা নিজেরাই ভুলে যান।'] },
                    { cells: [['Is it safe and easy to visit a new family’s home?', 'নতুন একটি পরিবারের বাসায় যাওয়া কি নিরাপদ আর সহজ?']], answer: 'two', why: ['Safe and easy are different. Safety also deserves its own calm question.', 'নিরাপদ হওয়া আর সহজ হওয়া দুটি আলাদা কথা। নিরাপত্তার কথা আলাদা করে, সময় নিয়ে জিজ্ঞেস করা উচিত।'] }],
                after: ['Rewrite the six weak ones so that each starts with “Tell me about”, “Show me” or “What happened when”.', 'দুর্বল ছয়টি প্রশ্ন আবার লিখুন। শুরু করুন “বলুন তো”, “দেখান তো” বা “কী হয়েছিল যখন” দিয়ে।'] },
        { id: 'menu-that-fits', type: 'studio', minutes: 10, title: ['Build a menu from a card sort', 'Card sort দেখে menu বানান'],
                goal: ['A made-up university portal is arranged by office. Twenty made-up students sorted eight cards into the places they would look. Move the items until students can find them.', 'একটি কাল্পনিক বিশ্ববিদ্যালয়ের portal অফিসের বিভাগ ধরে সাজানো। কোন জিনিস কে কোথায় খুঁজবেন, ২০ জন কাল্পনিক শিক্ষার্থী আটটি card সেভাবে সাজিয়েছেন। জিনিসগুলো এমন জায়গায় রাখুন, যাতে সবাই খুঁজে পান।'],
                learn: ['Put each item where most people would look. When people split into two halves, do not choose a winner: keep one home and add a link from the other place.', 'বেশির ভাগ মানুষ যেখানে খুঁজবেন, সেখানেই রাখুন। মানুষ দুই ভাগ হয়ে গেলে এক দলকে বাদ দেবেন না। এক জায়গায় রাখুন, আর অন্য জায়গা থেকে link দিন।'],
                controls: [...MENU.map(m => ({ id: m.id, label: m.name, type: 'select', value: m.start, options: GROUPS.map(g => ({ id: g.id, text: g.id === 'campus' ? ['Fourth menu', 'চতুর্থ menu'] : g.text })) })),
                    { id: 'name', label: ['Name of the fourth menu', 'চতুর্থ menu-র নাম'], type: 'select', value: 'misc', options: Object.entries(NAMES).map(([id, [text]]) => ({ id, text })) },
                    { id: 'link', label: ['Show “Exam fee” in both Exams and Payments', '“পরীক্ষার ফি” দুই জায়গাতেই দেখান: পরীক্ষা আর টাকা-পয়সা'], type: 'check', value: false }],
                view(v, pick) {
                    const avg = average(v), menus = GROUPS.map(g => {
                        const items = MENU.filter(m => v[m.id] === g.id), twin = v.link && ((g.id === 'exam' && v.examfee === 'money') || (g.id === 'money' && v.examfee === 'exam'));
                        const dots = n => Array.from({ length: 20 }, (_, i) => `<span style="aspect-ratio:1;border-radius:50%;background:${i < n ? g.c : 'var(--line)'}"></span>`).join('');
                        return `<div style="flex:1 1 200px;min-width:0;border:1px solid var(--line);border-top:5px solid ${g.c};border-radius:10px;padding:10px 12px;background:var(--card)"><div style="font-weight:700;font-size:.98rem;margin-bottom:8px;overflow-wrap:anywhere">${pick(g.id === 'campus' ? NAMES[v.name][0] : g.text)}</div>${items.map(m => { const n = found(m, v); return `<div style="padding:7px 0;border-top:1px solid var(--line)"><div style="display:flex;justify-content:space-between;gap:8px;font-size:.9rem"><span>${pick(m.name)}</span><strong style="color:${n >= 10 ? 'var(--green)' : 'var(--lab-bad)'}">${n}/20</strong></div><div style="display:grid;grid-template-columns:repeat(20,minmax(0,1fr));gap:2px;margin-top:5px;max-width:220px">${dots(n)}</div></div>`; }).join('')}${twin ? `<div style="padding:7px 0;border-top:1px dashed var(--line);font-size:.9rem">↗ ${pick(['Exam fee (link)', 'পরীক্ষার ফি (link)'])}</div>` : ''}${items.length || twin ? '' : `<div style="font-size:.85rem;color:var(--ink-soft)">${pick(['Empty', 'ফাঁকা'])}</div>`}</div>`;
                    }).join('');
                    return `<div style="border:1px solid var(--line);border-radius:14px;overflow:hidden;background:var(--surface,var(--card))"><div style="background:#16423a;color:#fff;padding:10px 14px;font-weight:700;display:flex;justify-content:space-between;gap:10px"><span>${pick(['Nabodoy University portal', 'নবোদয় বিশ্ববিদ্যালয়ের portal'])}</span><span aria-hidden="true">☰</span></div><div style="display:flex;flex-wrap:wrap;gap:10px;padding:12px">${menus}</div></div>`
                        + read(pick(['Average: students who find an item', 'গড়ে কতজন খুঁজে পান']), avg.toFixed(1) + ' / 20', avg >= 15) + read(pick(['Items that fewer than half can find', 'কয়টি জিনিস অর্ধেক মানুষও খুঁজে পান না']), MENU.filter(m => found(m, v) < 10).length, !MENU.some(m => found(m, v) < 10))
                        + cap(pick(['One dot is one student who would look there. In this made-up data, half of the students skip a menu called “Miscellaneous”, and four in ten skip the office name.', 'একটি বিন্দু মানে একজন, যিনি সেখানে খুঁজবেন। এই বানানো data-তে “বিবিধ” নামের menu অর্ধেক শিক্ষার্থী খুলেই দেখেন না, আর অফিসের নামটি দেখলে দশজনে চারজন এড়িয়ে যান।']));
                },
                tasks: [
                    { text: ['Move results, admit card and tuition so that at least 15 of 20 students find each', 'ফলাফল, admit card আর বেতন এমন জায়গায় রাখুন, যাতে ২০ জনে অন্তত ১৫ জন খুঁজে পান'], hint: ['Try an item in each menu and watch its dots.', 'একটি জিনিস একবার করে সব menu-তে রাখুন, আর বিন্দুগুলো দেখুন।'], check: v => ['result', 'admit', 'fees'].every(id => found(MENU.find(m => m.id === id), v) >= 15) },
                    { text: ['Give the fourth menu a name students would use', 'চতুর্থ menu-র এমন একটি নাম দিন, যা শিক্ষার্থীরা নিজেরা বলেন'], hint: ['Would you say it to a friend?', 'বন্ধুর সঙ্গে কথা বলার সময় কি শব্দটি বলতেন?'], check: v => v.name === 'campus' },
                    { text: ['Get every item to at least 10 of 20', 'প্রতিটি জিনিস যেন ২০ জনে অন্তত ১০ জন খুঁজে পান'], hint: ['The library card is a surprise: more students see it as part of campus life than of study.', 'Library card দেখে অবাক হবেন: এটিকে পড়াশোনার চেয়ে ক্যাম্পাসের জিনিস ভাবেন বেশি শিক্ষার্থী।'], check: v => MENU.every(m => found(m, v) >= 10) },
                    { text: ['The exam fee splits the group: 10 say Payments, 9 say Exams. Serve both, and reach an average of 16', 'পরীক্ষার ফি নিয়ে সবাই একমত নন: ১০ জন বলেন টাকা-পয়সা, ৯ জন বলেন পরীক্ষা। দুই দলেরই পথ রাখুন, আর গড় ১৬-তে তুলুন'], hint: ['Tick the last box. The item keeps one home; the other menu only links to it.', 'শেষ ঘরটিতে টিক দিন। জিনিসটি এক জায়গাতেই থাকে, অন্য menu শুধু সেখানে নিয়ে যায়।'], check: v => v.link && found(MENU[7], v) >= 19 && average(v) >= 16 }],
                solution: { routine: 'study', result: 'exam', admit: 'exam', fees: 'money', grant: 'money', library: 'campus', bus: 'campus', examfee: 'money', name: 'campus', link: true },
                after: ['Next you would run a tree test: show only the menu words to new people and give them tasks. Sorting tells you where things belong; the tree test shows whether they are found.', 'এরপর করবেন tree test: নতুন কয়েকজনকে শুধু menu-র শব্দগুলো দেখিয়ে কিছু খুঁজতে বলবেন। Card sort বলে জিনিস কোথায় রাখা উচিত, আর tree test দেখায় মানুষ সত্যিই তা খুঁজে পান কি না।'] },
        { id: 'ticket-spacing', type: 'studio', minutes: 11, title: ['Bring order to a ticket screen', 'এলোমেলো টিকিটের screen গুছিয়ে দিন'],
                goal: ['A made-up bus app shows two trips. The spacing is random, the button is hard to hit, and nobody tried a long city name. Fix the card with a spacing system.', 'একটি কাল্পনিক বাসের অ্যাপে দুটি trip দেখা যাচ্ছে। ফাঁকগুলো এলোমেলো, বোতামে চাপ দেওয়া কঠিন, আর লম্বা নাম দিয়ে কেউ দেখেননি। একটি নিয়ম ধরে ফাঁকগুলো ঠিক করুন।'],
                learn: ['Choose every space from 4, 8, 16, 24, 32. Keep the smallest between things that belong together and the largest between separate cards.', 'প্রতিটি ফাঁক নিন ৪, ৮, ১৬, ২৪ বা ৩২ থেকে। যেগুলো একসঙ্গে যায় তাদের মাঝে সবচেয়ে কম ফাঁক, আর আলাদা দুটি card-এর মাঝে সবচেয়ে বেশি।'],
                controls: [
                    { id: 'edge', label: ['Screen edge to card', 'Screen-এর কিনারা থেকে card কত দূরে'], type: 'range', min: 0, max: 32, value: 5, unit: ['px', 'px'] },
                    { id: 'pad', label: ['Inside the card', 'Card-এর ভেতরে চারপাশের ফাঁক'], type: 'range', min: 0, max: 32, value: 7, unit: ['px', 'px'] },
                    { id: 'icon', label: ['Icon to text', 'Icon থেকে লেখা'], type: 'range', min: 0, max: 32, value: 19, unit: ['px', 'px'] },
                    { id: 'near', label: ['Name to time', 'নাম থেকে সময়'], type: 'range', min: 0, max: 32, value: 13, unit: ['px', 'px'] },
                    { id: 'rows', label: ['Text to buttons', 'লেখা থেকে বোতাম'], type: 'range', min: 0, max: 40, value: 5, unit: ['px', 'px'] },
                    { id: 'between', label: ['Card to card', 'Card থেকে card'], type: 'range', min: 0, max: 48, value: 6, unit: ['px', 'px'] },
                    { id: 'btn', label: ['Button height', 'বোতাম কত উঁচু'], type: 'range', min: 20, max: 64, value: 26, unit: ['px', 'px'] },
                    { id: 'title', label: ['Name size', 'নামের অক্ষর কত বড়'], type: 'range', min: 10, max: 26, value: 14, unit: ['px', 'px'] },
                    { id: 'meta', label: ['Time size', 'সময়ের অক্ষর কত বড়'], type: 'range', min: 9, max: 20, value: 14, unit: ['px', 'px'] },
                    { id: 'phone', label: ['Phone width', 'ফোন কত চওড়া'], type: 'select', value: '400', options: [{ id: '400', text: ['400 px, large', '400 px, বড়'] }, { id: '320', text: ['320 px, small', '320 px, ছোট'] }] },
                    { id: 'real', label: ['Use the longest real name', 'সবচেয়ে লম্বা আসল নামটি দিয়ে দেখুন'], type: 'check', value: false },
                    { id: 'wrap', label: ['Let the name continue on a new line', 'নাম লম্বা হলে পরের লাইনে যাক'], type: 'check', value: false },
                    { id: 'grid', label: ['Show the 8 px grid', '৮ px-এর ঘর কাটা দাগ দেখান'], type: 'check', value: false }],
                view(v, pick) {
                    const lang = pick(['0', '1']) === '1' ? 1 : 0, t = ticket(v, lang), W = t.W, top = 92, H = top + 2 * t.H + v.between + 28, gap = 8, bw = (t.inner - gap) / 2;
                    const card = (y, price, time) => { const x = v.edge + v.pad, tx = x + 40 + v.icon, ty = y + v.pad; return `<rect x="${v.edge}" y="${y}" width="${W - 2 * v.edge}" height="${t.H}" rx="14" fill="#fff" stroke="#dfe6e2"/><rect x="${x}" y="${ty}" width="40" height="40" rx="10" fill="#dff0e8"/><g transform="translate(${x + 8} ${ty + 9})" fill="#267767"><rect width="24" height="17" rx="4"/><rect x="3" y="3" width="18" height="6" rx="1.5" fill="#fff"/><circle cx="6" cy="19" r="3"/><circle cx="18" cy="19" r="3"/></g>${t.lines.map((l, i) => `<text x="${tx}" y="${(ty + v.title * (0.95 + i * 1.3)).toFixed(1)}" font-size="${v.title}" font-weight="700" fill="#17332d">${l}</text>`).join('')}<text x="${tx}" y="${(ty + t.lines.length * v.title * 1.3 + v.near + v.meta * 0.9).toFixed(1)}" font-size="${v.meta}" fill="#5a6f69">${time}</text><text x="${W - x}" y="${(ty + 17).toFixed(1)}" font-size="17" font-weight="800" text-anchor="end" fill="#b0533c">${price}</text><rect x="${x}" y="${ty + t.head + v.rows}" width="${bw}" height="${v.btn}" rx="${Math.min(10, v.btn / 2)}" fill="#fff" stroke="#267767" stroke-width="1.5"/><text x="${x + bw / 2}" y="${ty + t.head + v.rows + v.btn / 2 + 5}" font-size="14" font-weight="600" text-anchor="middle" fill="#267767">${pick(['Seats', 'সিট'])}</text><rect x="${x + bw + gap}" y="${ty + t.head + v.rows}" width="${bw}" height="${v.btn}" rx="${Math.min(10, v.btn / 2)}" fill="#267767"/><text x="${x + bw + gap + bw / 2}" y="${ty + t.head + v.rows + v.btn / 2 + 5}" font-size="14" font-weight="700" text-anchor="middle" fill="#fff">${pick(['Buy ticket', 'টিকিট কিনুন'])}</text>`; };
                    let grid = ''; if (v.grid) { for (let x = 0; x <= W; x += 8) grid += `M${x} 0V${H}`; for (let y = 4; y <= H; y += 8) grid += `M0 ${y}H${W}`; }
                    const screen = `<svg viewBox="-6 -6 ${W + 12} ${H + 12}" width="100%" style="display:block;max-width:${Math.round(W * 0.82)}px;margin:auto" role="img" aria-label="${pick(['Phone screen with two trips', 'ফোনের screen, তাতে দুটি trip'])}"><defs><clipPath id="ph"><rect width="${W}" height="${H}" rx="26"/></clipPath></defs><rect x="-5" y="-5" width="${W + 10}" height="${H + 10}" rx="31" fill="#19323a"/><g clip-path="url(#ph)"><rect width="${W}" height="${H}" fill="#f2f6f3"/><rect width="${W}" height="72" fill="#16423a"/><text x="16" y="46" font-size="20" font-weight="700" fill="#fff">${pick(['Friday, 9 January', 'শুক্রবার, ৯ জানুয়ারি'])}</text>${card(top, '৳650', pick(['7:30 AM, 5 h 10 min', 'সকাল ৭:৩০, ৫ ঘণ্টা ১০ মিনিট']))}${card(top + t.H + v.between, '৳900', pick(['9:00 AM, air-conditioned', 'সকাল ৯:০০, AC বাস']))}${grid ? `<path d="${grid}" stroke="#d0342c" stroke-width=".6" opacity=".35" fill="none"/>` : ''}</g></svg>`;
                    const all = [v.edge, v.pad, v.rows, v.between], bad = all.filter(n => !on8(n) || !n).length + [v.icon, v.near].filter(n => !tight(n) || !n).length;
                    return row(col(260, screen), col(210, read(pick(['Spaces off the system', 'নিয়মের সঙ্গে মেলে না এমন ফাঁক']), bad, !bad) + read(pick(['Order: near, middle, far', 'কাছে, মাঝামাঝি, দূরে: ক্রম']), `${v.near} / ${v.rows} / ${v.between}`, v.near < v.rows && v.rows < v.between) + read(pick(['Button height', 'বোতাম কত উঁচু']), v.btn + ' px', v.btn >= 48) + read(pick(['Name compared with time', 'সময়ের চেয়ে নাম কত গুণ বড়']), (v.title / v.meta).toFixed(2) + '×', v.title / v.meta >= 1.2) + read(pick(['The name and the price', 'নাম আর দাম']), t.over ? pick(['collide', 'একটির ওপর আরেকটি উঠে গেছে']) : pick(['clear', 'আলাদা আছে']), !t.over) + cap(pick(['The fares and trips are made up.', 'ভাড়া আর trip বানানো।']))));
                },
                tasks: [
                    { text: ['Put every space on the system: 8, 16, 24, 32 or more in eights, and 4 or 8 steps for the two small ones', 'প্রতিটি ফাঁক নিয়মে আনুন: ৮, ১৬, ২৪, ৩২ বা ৮ দিয়ে ভাগ যায় এমন সংখ্যা। ছোট দুটি ফাঁক ৪ দিয়ে ভাগ গেলেই হবে'], hint: ['Switch on the grid. The small two are “Icon to text” and “Name to time”.', 'ঘর কাটা দাগ চালু করুন। ছোট দুটি ফাঁক হলো “Icon থেকে লেখা” আর “নাম থেকে সময়”।'], check: v => [v.edge, v.pad, v.rows, v.between].every(n => n && on8(n)) && [v.icon, v.near].every(n => n && tight(n)) },
                    { text: ['Make space show meaning: name to time is the smallest, then text to buttons, then card to card', 'ফাঁক দেখেই যেন বোঝা যায় কোনটির সঙ্গে কোনটি: নাম থেকে সময় সবচেয়ে কম, তারপর লেখা থেকে বোতাম, তারপর card থেকে card'], hint: ['4, 16 and 24 is one good set.', '৪, ১৬ আর ২৪ দিলে ভালো দেখায়।'], check: v => v.near > 0 && v.near < v.rows && v.rows < v.between && v.near <= 8 },
                    { text: ['Make the buttons easy to hit: 48 px or more', 'বোতাম যেন সহজে চাপা যায়: ৪৮ px বা তার বেশি'], hint: ['People book on a moving bus, with one thumb.', 'মানুষ টিকিট কাটেন চলন্ত বাসে, এক হাতের বুড়ো আঙুল দিয়ে।'], check: v => v.btn >= 48 && v.btn <= 60 },
                    { text: ['Let the name lead: at least 1.2 times the time, which stays 13 px or more', 'নাম যেন আগে চোখে পড়ে: সময়ের অন্তত ১.২ গুণ বড়। আর সময় যেন ১৩ px-এর কম না হয়'], hint: ['Raise the name a little before you shrink the time.', 'সময়কে ছোট না করে আগে নামটি একটু বড় করুন।'], check: v => v.title / v.meta >= 1.2 && v.meta >= 13 },
                    { text: ['Now the honest test: the smallest phone and the longest name, with nothing colliding', 'এবার আসল পরীক্ষা: সবচেয়ে ছোট ফোন, সবচেয়ে লম্বা নাম, তবু কোনো লেখা যেন আরেকটির ওপর না ওঠে'], hint: ['Cutting a place name with “…” can send someone to the wrong terminal. Let it wrap.', 'জায়গার নাম “…” দিয়ে কেটে দিলে কেউ ভুল terminal-এ চলে যেতে পারেন। তাই পরের লাইনে যেতে দিন।'], check: v => v.phone === '320' && v.real && v.wrap && !ticket(v, 0).over && !ticket(v, 1).over }],
                solution: { edge: 8, pad: 16, icon: 12, near: 4, rows: 16, between: 24, btn: 48, title: 17, meta: 13, phone: '320', real: true, wrap: true, grid: true },
                after: ['In Figma this is auto layout: you set the same six numbers once, and every ticket follows. Save them as variables, and developers can use the same names in code.', 'Figma-তে এটিই auto layout: ছয়টি সংখ্যা একবার ঠিক করে দিন, সব টিকিট তা মেনে চলবে। Variable হিসেবে save করলে developer-রাও code-এ একই নাম ব্যবহার করতে পারেন।'] },
        { id: 'clinic-form', type: 'web', minutes: 15, width: 390, title: ['Repair a clinic booking form', 'ক্লিনিকের booking form ঠিক করুন'],
                goal: ['People keep leaving this made-up clinic’s booking form. Change the HTML and the three settings in the script. You need no other JavaScript.', 'একটি কাল্পনিক ক্লিনিকের এই booking form পুরো না ভরেই মানুষ বারবার চলে যান। HTML বদলান, আর script-এর তিনটি setting বদলান। এর বাইরে JavaScript লাগবে না।'],
                learn: ['Every field needs a label that stays, enough height for a thumb, the right phone keyboard and an error that helps. And the best field is the one you removed.', 'প্রতিটি ঘরে লাগবে এমন label যা মুছে যায় না, আঙুলে চাপার মতো উচ্চতা, ঠিক keyboard, আর কাজে লাগে এমন error। তবে সবচেয়ে ভালো হয় ঘরটিই বাদ দিতে পারলে।'],
                starter: `<style>
  body { font-family: sans-serif; color: #1d3330; padding: 16px; margin: 0; }
  label { display: block; margin-top: 16px; font-weight: 600; }
  input { display: block; width: 100%; box-sizing: border-box; height: 26px;
          margin: 2px 0; font-size: 12px; border: 1px solid #8aa; border-radius: 6px; }
  button { height: 24px; font-size: 12px; margin-top: 4px; }
  .error { color: #b3261e; font-size: 14px; margin: 4px 0; }
</style>
<h2>Book a doctor</h2>
<p id="top-error" class="error"></p>
<form id="booking" novalidate>
  <input id="name" placeholder="Name">
  <input id="father" placeholder="Father's name">
  <input id="phone" placeholder="Phone">
  <p id="phone-error" class="error"></p>
  <input id="fax" placeholder="Fax">
  <input id="day" placeholder="Date (YYYY/MM/DD)">
  <input id="religion" placeholder="Religion">
  <button>Submit</button>
</form>
<script>
  // Three settings for a wrong phone number. Change only these.
  const MESSAGE = 'Invalid input (code 422)';
  const SHOW_IN = 'top-error';
  const CLEAR_FORM = true;

  booking.addEventListener('submit', e => {
    e.preventDefault();
    const ok = /^01[0-9]{9}$/.test(phone.value.trim());
    document.getElementById(SHOW_IN).textContent = ok ? 'Booked. We will call you.' : MESSAGE;
    if (!ok && CLEAR_FORM) booking.reset();
  });
</script>`,
                solution: `<style>
  body { font-family: sans-serif; color: #1d3330; padding: 16px; margin: 0; }
  label { display: block; margin-top: 16px; font-weight: 600; }
  input { display: block; width: 100%; box-sizing: border-box; height: 48px; padding: 0 12px;
          margin: 6px 0; font-size: 16px; border: 1px solid #8aa; border-radius: 6px; }
  button { height: 48px; width: 100%; font-size: 16px; margin-top: 24px;
           background: #175f55; color: #fff; border: 0; border-radius: 8px; }
  .error { color: #b3261e; font-size: 14px; margin: 4px 0; }
</style>
<h2>Book a doctor</h2>
<p id="top-error" class="error"></p>
<form id="booking" novalidate>
  <label for="name">Patient's name</label>
  <input id="name" autocomplete="name">
  <label for="phone">Mobile number</label>
  <input id="phone" type="tel" autocomplete="tel" aria-describedby="phone-error">
  <p id="phone-error" class="error" role="alert"></p>
  <label for="day">Day of the visit</label>
  <input id="day" type="date">
  <button>Book the visit</button>
</form>
<script>
  // Three settings for a wrong phone number. Change only these.
  const MESSAGE = 'Enter 11 digits that start with 01, for example 01700000000.';
  const SHOW_IN = 'phone-error';
  const CLEAR_FORM = false;

  booking.addEventListener('submit', e => {
    e.preventDefault();
    const ok = /^01[0-9]{9}$/.test(phone.value.trim());
    document.getElementById(SHOW_IN).textContent = ok ? 'Booked. We will call you.' : MESSAGE;
    if (!ok && CLEAR_FORM) booking.reset();
  });
</script>`,
                tasks: [
                    { text: ['Remove the three fields the clinic never uses. Keep name, phone and day', 'তিনটি ঘর ক্লিনিকের কোনো কাজে লাগে না, সেগুলো বাদ দিন। নাম, phone আর দিন রাখুন'], hint: ['Father’s name, fax and religion do not help anyone book a visit.', 'বাবার নাম, fax আর ধর্ম জেনে booking-এর কোনো কাজ হয় না।'], check: doc => { const ids = [...doc.querySelectorAll('form input')].filter(i => i.offsetHeight > 0).map(i => i.id).sort().join(); return ids === 'day,name,phone'; } },
                    { text: ['Give each field a visible label tied to it', 'প্রতিটি ঘরের জন্য এমন label দিন, যা চোখে দেখা যায় আর ঘরটির সঙ্গে জোড়া থাকে'], hint: ['<label for="name">Patient’s name</label> above the input with id="name".', 'id="name" ঘরটির ওপরে <label for="name">Patient’s name</label>।'], check: doc => { const all = [...doc.querySelectorAll('form input')].filter(i => i.offsetHeight > 0); return all.length > 0 && all.every(i => i.labels && [...i.labels].some(l => l.textContent.trim().length > 2 && l.offsetHeight > 8)); } },
                    { text: ['Make fields and button at least 44 px high, with 16 px text', 'ঘর আর বোতাম অন্তত ৪৪ px উঁচু করুন, আর লেখা ১৬ px'], hint: ['Change height and font-size in the input and button rules. Some phones zoom in when input text is under 16 px.', 'input আর button-এর নিয়মে height আর font-size বদলান। লেখা ১৬ px-এর কম হলে কিছু ফোন নিজে থেকেই zoom করে ফেলে।'], check: (doc, win) => [...doc.querySelectorAll('form input, form button')].filter(e => e.offsetWidth > 0).every(e => e.getBoundingClientRect().height >= 44 && parseFloat(win.getComputedStyle(e).fontSize) >= 16) },
                    { text: ['Open the right keyboard: a number pad for the phone, a calendar for the day, and let the phone fill in the name', 'যেন ঠিক keyboard খোলে: phone-এর ঘরে সংখ্যার keypad, দিনের ঘরে calendar, আর নামটি ফোন নিজেই বসিয়ে দেয়'], hint: ['type="tel", type="date" and autocomplete="name".', 'type="tel", type="date" আর autocomplete="name"।'], check: doc => doc.getElementById('phone').type === 'tel' && doc.getElementById('day').type === 'date' && doc.getElementById('name').autocomplete === 'name' },
                    { text: ['Make a wrong phone number easy to fix: a clear message beside the field, with nothing erased', 'ভুল phone নম্বর যেন সহজে ঠিক করা যায়: ঘরের পাশেই পরিষ্কার একটি বার্তা থাকবে, আর কিছুই মুছে যাবে না'], hint: ['Change the three settings: a message with an example, SHOW_IN = \'phone-error\', CLEAR_FORM = false.', 'তিনটি setting বদলান: উদাহরণসহ একটি বার্তা, SHOW_IN = \'phone-error\' আর CLEAR_FORM = false।'], check: doc => { const n = doc.getElementById('name'), p = doc.getElementById('phone'), box = doc.getElementById('phone-error'); n.value = 'Rafi'; p.value = '12345'; doc.querySelector('form button').click(); const msg = box.textContent; const ok = /11|01/.test(msg) && msg.length > 15 && !/invalid input|422/i.test(msg) && n.value === 'Rafi' && p.value === '12345'; return ok; } }],
                after: ['After your check the form shows the message, so you can judge it with your own eyes. Real numbers are often typed with spaces or +880. A kind form accepts them and cleans them itself.', 'যাচাইয়ের পর form-এ আপনার বার্তাটি দেখা যাবে, নিজেই পড়ে দেখুন কেমন লাগে। আসল জীবনে মানুষ নম্বরের মাঝে ফাঁকা রাখেন বা +880 দেন। ভালো form তা-ও নেয়, আর নিজেই ঠিক করে নেয়।'] },
        { id: 'honest-offer', type: 'web', minutes: 13, width: 390, title: ['Turn a trick into an honest offer', 'ফাঁদ সরিয়ে সৎ একটি প্রস্তাব দিন'],
                goal: ['The boss of a made-up video app copied this screen from a rival. It gets sign-ups, and then angry calls. Rebuild it so that a tired person at midnight still understands the deal.', 'একটি কাল্পনিক video অ্যাপের বস অন্য একটি অ্যাপের screen নকল করেছেন। এতে মানুষ sign-up করছেন, কিন্তু পরে রেগে ফোনও করছেন। এমনভাবে বদলান, যাতে রাত ১২টায় ক্লান্ত একজন মানুষও বোঝেন কীসে রাজি হচ্ছেন।'],
                learn: ['Ask of every element: would the user be upset if they noticed this tomorrow? If yes, it is a trick.', 'প্রতিটি অংশ নিয়ে নিজেকে জিজ্ঞেস করুন, ব্যবহারকারী কাল এটি খেয়াল করলে কি রাগ করবেন? উত্তর হ্যাঁ হলে সেটি একটি ফাঁদ।'],
                starter: `<style>
  body { font-family: sans-serif; color: #1d2b33; background: #fff; padding: 20px; margin: 0; }
  h2 { margin: 0 0 8px; }
  #timer { color: #c62828; font-weight: bold; }
  #price { font-size: 9px; color: #c9ced2; }
  #accept { width: 100%; height: 52px; font-size: 18px; color: #fff; background: #1a7f5a;
            border: 0; border-radius: 10px; margin-top: 16px; }
  #decline { font-size: 10px; height: 14px; color: #b9bec2; background: none; border: 0;
             display: block; margin: 10px auto; }
  #cancel { font-size: 9px; color: #d5d9dc; }
</style>
<h2>Watch free for 7 days</h2>
<p>All films, no adverts, on two screens.</p>
<p id="timer">Only 04:59 left to claim your offer!</p>
<label><input type="checkbox" id="extra" checked> Add the Sports pack for ৳199 a month</label>
<button id="accept">Start my free week</button>
<button id="decline">No thanks, I hate good films</button>
<p id="price">After the free week ৳299 is taken every month.</p>
<p id="cancel">Write a letter to our office to stop.</p>`,
                solution: `<style>
  body { font-family: sans-serif; color: #1d2b33; background: #fff; padding: 20px; margin: 0; }
  h2 { margin: 0 0 8px; }
  #price { font-size: 16px; color: #1d2b33; font-weight: bold; }
  #accept { width: 100%; height: 52px; font-size: 18px; color: #fff; background: #1a7f5a;
            border: 0; border-radius: 10px; margin-top: 16px; }
  #decline { width: 100%; height: 52px; font-size: 18px; color: #1d2b33; background: #fff;
             border: 1px solid #1d2b33; border-radius: 10px; margin-top: 10px; }
  #cancel { font-size: 14px; color: #41525b; }
</style>
<h2>Watch free for 7 days</h2>
<p>All films, no adverts, on two screens.</p>
<p id="price">After the free week ৳299 is taken every month.</p>
<label><input type="checkbox" id="extra"> Add the Sports pack for ৳199 a month</label>
<button id="accept">Start my free week</button>
<button id="decline">Not now</button>
<p id="cancel">Cancel any time in Settings. We remind you two days before the first payment.</p>`,
                tasks: [
                    { text: ['Do not choose for the user: leave the extra pack unticked', 'ব্যবহারকারীর হয়ে আপনি ঠিক করবেন না: বাড়তি pack-এর টিক তুলে দিন'], hint: ['Remove the word checked. Keep the offer itself.', 'checked শব্দটি মুছে দিন। প্রস্তাবটি থাকুক।'], check: doc => { const c = doc.getElementById('extra'); return Boolean(c) && !c.checked && !c.defaultChecked; } },
                    { text: ['Remove the pressure that is not true. The offer has no time limit', 'মিথ্যা তাড়া সরান। এই প্রস্তাবের আসলে কোনো শেষ সময় নেই'], hint: ['Delete the whole timer line.', 'Timer-এর পুরো লাইনটি মুছে দিন।'], check: doc => !doc.getElementById('timer') && !/04:59|only .* left|hurry/i.test(doc.body.innerText) },
                    { text: ['Show the price after the free week above the button, at 14 px or more, dark enough to read (4.5)', 'ফ্রি সপ্তাহের পর কত টাকা লাগবে, বোতামের ওপরেই দেখান। লেখা ১৪ px বা তার বেশি, আর পড়ার মতো গাঢ় (৪.৫)'], hint: ['Move the #price line up, and change its font-size and color.', '#price লাইনটি ওপরে তুলুন, আর font-size আর color বদলান।'], check: (doc, win) => { const p = doc.getElementById('price'), s = win.getComputedStyle(p), rgb = s.color.match(/[\d.]+/g).slice(0, 3).map(Number).map(c => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }), l = 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]; return /299/.test(p.textContent) && parseFloat(s.fontSize) >= 14 && 1.05 / (l + 0.05) >= 4.5 && p.getBoundingClientRect().bottom <= doc.getElementById('accept').getBoundingClientRect().top; } },
                    { text: ['Make “no” as easy as “yes”: the same height and text size, in neutral words', '“না” বলা যেন “হ্যাঁ” বলার মতোই সহজ হয়: একই উচ্চতা, একই মাপের লেখা, আর এমন কথা যাতে কেউ লজ্জা না পান'], hint: ['“Not now” is enough. The two buttons may differ in colour, not in size.', '“Not now” লিখলেই চলে। দুটি বোতামের রং আলাদা হতে পারে, মাপ নয়।'], check: (doc, win) => { const a = doc.getElementById('accept'), d = doc.getElementById('decline'), fs = e => parseFloat(win.getComputedStyle(e).fontSize), text = d.textContent.trim(); return d.getBoundingClientRect().height >= a.getBoundingClientRect().height - 1 && fs(d) >= fs(a) - 1 && text.split(/\s+/).length <= 4 && /\b(no|not|skip|later|decline)\b/i.test(text) && !/hate|bad|miss|poor|stupid/i.test(text); } },
                    { text: ['Leaving must be as easy as joining. Say how to cancel inside the app, at 14 px or more', 'যোগ দেওয়া যত সহজ, ছেড়ে দেওয়াও তত সহজ হতে হবে। অ্যাপের ভেতর থেকেই কীভাবে বন্ধ করা যায় লিখুন, ১৪ px বা তার বেশি'], hint: ['For example: Cancel any time in Settings. Promise it only if it is true, so plan that screen too.', 'যেমন: Cancel any time in Settings। তবে সত্যি হলে তবেই লিখবেন। তাই সেই screen-টিও বানানোর পরিকল্পনা রাখুন।'], check: (doc, win) => { const c = doc.getElementById('cancel'), s = win.getComputedStyle(c); return /cancel/i.test(c.textContent) && /(settings|account|app|profile)/i.test(c.textContent) && !/letter/i.test(c.textContent) && parseFloat(s.fontSize) >= 14 && c.offsetHeight > 0; } }],
                after: ['The names of what you removed: preselection, false urgency, hidden costs, confirmshaming and hard to cancel. When a boss asks for one, show the cost: refunds, bad reviews and lost trust.', 'যা যা সরালেন, তাদের নাম আছে: preselection, false urgency, hidden costs, confirmshaming আর hard to cancel। কোনো বস এমন কিছু চাইলে তাঁকে দেখান এতে কী ক্ষতি হয়: টাকা ফেরত দিতে হয়, খারাপ review আসে, আর মানুষ বিশ্বাস হারান।'] },
        { id: 'thumb-reach', type: 'studio', minutes: 20, title: ['Put the right button under the thumb', 'ঠিক button-টি বুড়ো আঙুলের নিচে রাখুন'],
 goal: ['Riders of a made-up bus app hold the phone in one hand. “Show ticket” takes too long, and “Cancel ticket” is hit by mistake. Move and size the buttons.', 'একটি কাল্পনিক বাসের app-এর যাত্রীরা এক হাতে ফোন ধরেন। “টিকিট দেখান” চাপতে সময় লাগে, আর ভুল করে “টিকিট বাতিল”-এ চাপ পড়ে যায়। Button দুটি কোথায় থাকবে আর কত বড় হবে, ঠিক করুন।'],
 learn: ['Fitts’s law: a target is faster when it is near and large. Time grows with log2(distance ÷ size + 1). For dangerous actions use the same law the other way round: far, and well apart.', 'Fitts-এর নিয়ম: যা কাছে আর বড়, তাতে তাড়াতাড়ি পৌঁছানো যায়। সময় বাড়ে log2(দূরত্ব ÷ মাপ + ১) হিসাবে। যে কাজে বিপদ হতে পারে, সেখানে নিয়মটি উল্টো করে লাগান: দূরে রাখুন, আর আলাদা করে।'],
 after: ['The main action is near the thumb, the dangerous one is out of the way and still reachable. The times are from a simple practice formula; a test with real riders decides.', 'আসল কাজটি এখন আঙুলের কাছে, আর যেটিতে বিপদ সেটি দূরে, তবে দরকারে পাওয়া যায়। সময়গুলো অনুশীলনের একটি সহজ সূত্র থেকে নেওয়া। আসল কথা জানা যাবে সত্যিকারের যাত্রীদের নিয়ে test করলে।'],
 controls: [{ id: 'y', type: 'range', label: ['“Show ticket”: place from the top', '“টিকিট দেখান”: ওপর থেকে কত নিচে'], min: 60, max: 600, step: 10, value: 80, unit: ['px', 'px'] }, { id: 'h', type: 'range', label: ['“Show ticket”: height', '“টিকিট দেখান”: কত উঁচু'], min: 20, max: 90, step: 2, value: 24, unit: ['px', 'px'] }, { id: 'c', type: 'range', label: ['“Cancel ticket”: place from the top', '“টিকিট বাতিল”: ওপর থেকে কত নিচে'], min: 60, max: 600, step: 10, value: 110, unit: ['px', 'px'] }, { id: 'ch', type: 'range', label: ['“Cancel ticket”: height', '“টিকিট বাতিল”: কত উঁচু'], min: 20, max: 90, step: 2, value: 24, unit: ['px', 'px'] }],
 ...(() => {
  const thumb = { x: 250, y: 520 }, dist = (y, h) => Math.max(0, Math.hypot(180 - thumb.x, y + h / 2 - thumb.y)), time = (y, h) => 0.2 + 0.13 * Math.log2(dist(y, h) / h + 1);
  const gap = v => v.y < v.c ? v.c - v.y - v.h : v.y - v.c - v.ch, inside = v => v.y + v.h <= 630 && v.c + v.ch <= 630;
  return { view: (v, pick) => '<div style="display:flex;flex-wrap:wrap;gap:20px"><svg viewBox="0 0 360 660" style="flex:1 1 210px;max-width:260px" role="img" aria-label="' + pick(['Phone with two buttons and the reach of the thumb', 'একটি ফোন, তাতে দুটি button, আর বুড়ো আঙুল কতদূর পৌঁছায়']) + '"><rect x="3" y="3" width="354" height="654" rx="34" fill="var(--surface)" stroke="var(--ink)" stroke-width="5"/><clipPath id="ph"><rect x="6" y="6" width="348" height="648" rx="31"/></clipPath><g clip-path="url(#ph)"><circle cx="250" cy="520" r="330" fill="#f2c94c" opacity=".18"/><circle cx="250" cy="520" r="200" fill="#27ae60" opacity=".22"/></g><text x="24" y="42" font-size="20" font-weight="700" fill="var(--ink)">' + pick(['Mirpur to Uttara, 8:20', 'মিরপুর থেকে উত্তরা, ৮:২০']) + '</text><rect x="24" y="' + v.c + '" width="312" height="' + v.ch + '" rx="10" fill="var(--surface)" stroke="#b3261e" stroke-width="2"/><text x="180" y="' + (v.c + v.ch / 2 + 6) + '" text-anchor="middle" font-size="' + Math.min(18, v.ch * 0.6) + '" fill="#c5362d">' + pick(['Cancel ticket', 'টিকিট বাতিল']) + '</text><rect x="24" y="' + v.y + '" width="312" height="' + v.h + '" rx="10" fill="#0b6b57"/><text x="180" y="' + (v.y + v.h / 2 + 6) + '" text-anchor="middle" font-size="' + Math.min(20, v.h * 0.6) + '" font-weight="700" fill="#fff">' + pick(['Show ticket', 'টিকিট দেখান']) + '</text><circle cx="250" cy="520" r="9" fill="var(--ink)"/></svg><div style="flex:1 1 200px"><p><strong>' + pick(['Show ticket: ', 'টিকিট দেখান: ']) + time(v.y, v.h).toFixed(2) + ' s</strong></p><p>' + pick(['Cancel ticket: ', 'টিকিট বাতিল: ']) + time(v.c, v.ch).toFixed(2) + ' s</p><p>' + pick(['Space between them: ', 'দুটির মাঝে ফাঁকা জায়গা: ']) + Math.max(0, gap(v)) + ' px</p><p style="font-size:.85rem;color:var(--ink-soft)">' + pick(['Green: easy for the right thumb. Yellow: a stretch. The dot is where the thumb rests.', 'সবুজ: ডান হাতের বুড়ো আঙুলে সহজেই পৌঁছায়। হলুদ: আঙুল টেনে নিতে হয়। বিন্দুটি হলো আঙুল সাধারণত যেখানে থাকে।']) + '</p></div></div>',
  tasks: [
  { text: ['“Show ticket” takes 0.45 seconds or less', '“টিকিট দেখান” চাপতে যেন ০.৪৫ সেকেন্ড বা তার কম লাগে'], hint: ['Bring it to the green circle and make it at least 48 px high.', 'Button-টি সবুজ বৃত্তের ভেতরে আনুন, আর অন্তত ৪৮ px উঁচু করুন।'], check: v => time(v.y, v.h) <= 0.45 && v.h >= 48 && inside(v) },
  { text: ['“Cancel ticket” is out of easy reach: 0.6 seconds or more', '“টিকিট বাতিল” যেন সহজে হাতে না লাগে: পৌঁছাতে ০.৬ সেকেন্ড বা তার বেশি'], hint: ['Do not make it tiny. Move it away.', 'Button ছোট করে ফেলবেন না। দূরে সরিয়ে দিন।'], check: v => time(v.c, v.ch) >= 0.6 },
  { text: ['Both can still be hit by a big thumb: 44 px or more, and at least 24 px apart', 'আঙুল মোটা হলেও যেন দুটিই ঠিকমতো চাপা যায়: প্রতিটি ৪৪ px বা তার বেশি, আর মাঝে অন্তত ২৪ px ফাঁকা'], hint: ['People with shaking hands need both the size and the space.', 'যাঁদের হাত কাঁপে, তাঁদের জন্য button বড় হওয়াও দরকার, মাঝে ফাঁকা থাকাও দরকার।'], check: v => v.h >= 44 && v.ch >= 44 && gap(v) >= 24 && inside(v) }] };
 })(), solution: { y: 480, h: 64, c: 80, ch: 44 } },
        { id: 'how-many-people', type: 'studio', minutes: 25, title: ['How many people should you test with?', 'কতজনকে নিয়ে test করবেন?'],
 goal: ['A made-up clinic app gives you money for 15 test sessions. Is it better to test 15 people once, or fewer people several times? Work it out before you spend it.', 'একটি কাল্পনিক ক্লিনিকের app আপনাকে ১৫টি test করার টাকা দিয়েছে। একবারেই ১৫ জন নেবেন, নাকি কম মানুষ নিয়ে কয়েকবার করবেন? টাকা খরচ করার আগে হিসাব করে দেখুন।'],
 learn: ['If a problem hits a share p of people, n people show it at least once with chance 1 − (1 − p)ⁿ. A problem that hits 31% is found by five people about 84% of the time. Rare problems need many more people, or another method. After repairs, a new round finds the problems that were hidden behind the first ones.', 'একটি সমস্যা যদি p ভাগ মানুষের হয়, তাহলে n জনে অন্তত একবার তা দেখা যাওয়ার সম্ভাবনা 1 − (1 − p)ⁿ। যে সমস্যা ৩১% মানুষের হয়, পাঁচজনকে নিয়ে test করলে তা প্রায় ৮৪% বার ধরা পড়ে। যে সমস্যা কম হয়, তার জন্য অনেক বেশি মানুষ বা অন্য উপায় লাগে। আর প্রথম সমস্যাগুলো ঠিক করলে তবেই তার আড়ালের সমস্যাগুলো পরের test-এ দেখা যায়।'],
 after: ['Three rounds of five beat one round of fifteen for finding and repairing. For the rare but dangerous problem, use logs, support calls or a checklist. For a number such as “80% succeed” you need far more people.', 'সমস্যা খুঁজে ঠিক করার জন্য পনেরো জন নিয়ে একবারের চেয়ে পাঁচজন নিয়ে তিনবার ভালো। যে সমস্যা কম হয় কিন্তু বিপজ্জনক, তার জন্য log, সাহায্য চেয়ে আসা ফোন বা একটি তালিকা দেখুন। আর “৮০% মানুষ পারেন”-এর মতো সংখ্যা বলতে হলে অনেক বেশি মানুষ লাগে।'],
 controls: [{ id: 'n', type: 'range', label: ['People in one round', 'প্রতিবার কতজন'], min: 1, max: 15, step: 1, value: 15 }, { id: 'rounds', type: 'range', label: ['Rounds, with repairs between them', 'কতবার, মাঝে সমস্যা ঠিক করে'], min: 1, max: 5, step: 1, value: 1 }, { id: 'rare', type: 'text', label: ['People needed to see a 5% problem with 80% chance', '৫% মানুষের হয় এমন সমস্যা ৮০% সম্ভাবনায় দেখতে কতজন লাগে'], value: '', max: 4 }, { id: 'plan', type: 'select', label: ['For the rare problem “wrong medicine shown”', '“ভুল ওষুধ দেখায়”, এই কম হওয়া সমস্যার জন্য'], options: [{ id: 'hope', text: ['Hope that a tester meets it', 'আশা করব, test-এ কারও সামনে আসবে'] }, { id: 'more', text: ['Add five more people', 'আরও পাঁচজন বাড়াব'] }, { id: 'check', text: ['Test it on purpose with a script and check the logs', 'Script লিখে ইচ্ছা করেই test করব, আর log দেখব'] }] }],
 ...(() => {
  const see = (p, n) => 1 - (1 - p) ** n;
  // Practice model: 60% of the problems are visible at first; the rest hide behind them and appear only after a repair round.
  const fixed = v => { let open = 12, hidden = 8, done = 0; for (let i = 0; i < v.rounds; i++) { const f = open * see(0.31, v.n), out = hidden * (f / Math.max(open, 1e-9)); done += f; open += out - f; hidden -= out; } return done; };
  return { view: (v, pick) => { const X = n => 30 + n * 29, Y = p => 180 - p * 150, curve = p => Array.from({ length: 16 }, (_, n) => X(n) + ',' + Y(see(p, n)).toFixed(1)).join(' '), used = v.n * v.rounds;
   return '<svg viewBox="0 0 500 215" style="width:100%" role="img" aria-label="' + pick(['Chance to see a problem by number of people', 'কতজনকে নিয়ে test করলে সমস্যা ধরা পড়ার সম্ভাবনা কত']) + '"><path d="M30 20V180H470" fill="none" stroke="var(--ink-soft)"/><polyline points="' + curve(0.31) + '" fill="none" stroke="var(--accent)" stroke-width="4"/><polyline points="' + curve(0.05) + '" fill="none" stroke="#c5552d" stroke-width="4" stroke-dasharray="8 5"/><path d="M' + X(v.n) + ' 20V180" stroke="var(--ink)" stroke-dasharray="3 4"/><text x="' + X(v.n) + '" y="200" text-anchor="middle" font-size="13" fill="var(--ink)">' + v.n + '</text><text x="462" y="22" text-anchor="end" font-size="13" fill="var(--ink)">31%: ' + Math.round(see(0.31, v.n) * 100) + '%</text><text x="462" y="' + (Y(see(0.05, 15)) + 24) + '" text-anchor="end" font-size="13" fill="var(--ink)">5%: ' + Math.round(see(0.05, v.n) * 100) + '%</text></svg><p>' + pick(['Sessions used: ', 'মোট test হয়েছে: ']) + '<strong>' + used + '</strong> / 15</p><p>' + pick(['Problems found and repaired in this practice model: ', 'এই অনুশীলনের হিসাবে যত সমস্যা পাওয়া গেছে আর ঠিক হয়েছে: ']) + '<strong>' + fixed(v).toFixed(1) + '</strong> / 20</p>'; },
  tasks: [
  { text: ['Use at most 15 sessions, and see a 31% problem with at least 80% chance in every round', '১৫টির বেশি test করবেন না। আর যে সমস্যা ৩১% মানুষের হয়, প্রতিবার তা ধরা পড়ার সম্ভাবনা যেন অন্তত ৮০% থাকে'], hint: ['Read the thick line. Where does it pass 80%?', 'মোটা রেখাটি দেখুন। কোথায় গিয়ে ৮০% পার হয়?'], check: v => v.n * v.rounds <= 15 && see(0.31, v.n) >= 0.8 },
  { text: ['Repair at least 17 of the 20 problems with that budget', 'ওই খরচেই ২০টি সমস্যার অন্তত ১৭টি ঠিক করুন'], hint: ['Compare one round of 15, two of 7 and three of 5.', '১৫ জন নিয়ে একবার, ৭ জন নিয়ে দুবার আর ৫ জন নিয়ে তিনবার, তিনটিই মিলিয়ে দেখুন।'], check: v => v.n * v.rounds <= 15 && fixed(v) >= 17 },
  { text: ['Work out how many people are needed to see a 5% problem with 80% chance', 'যে সমস্যা ৫% মানুষের হয়, তা ৮০% সম্ভাবনায় দেখতে কতজন লাগে, হিসাব করুন'], hint: ['Find the smallest n where 0.95ⁿ is 0.2 or less. A calculator helps.', 'সবচেয়ে ছোট কোন n নিলে 0.95ⁿ-এর মান ০.২ বা তার কম হয়, খুঁজুন। Calculator নিলে সুবিধা হবে।'], check: v => v.rare.trim() === '32' },
  { text: ['Choose what to do about the rare, dangerous problem', 'কম হয় কিন্তু বিপজ্জনক, এমন সমস্যার জন্য কী করবেন বেছে নিন'], hint: ['Five more people hardly move the dashed line.', 'আরও পাঁচজন বাড়ালেও কাটা কাটা রেখাটি প্রায় নড়ে না।'], check: v => v.plan === 'check' }] };
 })(), solution: { n: 5, rounds: 3, rare: '32', plan: 'check' } },
        { id: 'two-themes', type: 'studio', minutes: 35, title: ['One set of names, two themes', 'নাম একই, theme দুটি'],
 goal: ['A made-up news app wants a dark theme. Someone simply inverted the colours: cards vanish and links are hard to read. Set the lightness of each token for both themes.', 'একটি কাল্পনিক খবরের app-এ dark theme লাগবে। কেউ রংগুলো শুধু উল্টে দিয়েছেন। এতে card মিশে গেছে, আর link পড়া কঠিন। দুই theme-এই প্রতিটি token কতটা হালকা বা গাঢ় হবে, ঠিক করুন।'],
 learn: ['Contrast must hold on the surface where the text really sits. In dark themes a raised card is lighter than the page. Pure white on pure black glows, so stay a little inside the ends.', 'লেখা যে surface-এর ওপর বসে, contrast মেলাতে হবে তার সঙ্গেই। Dark theme-এ ওপরে থাকা card পেজের চেয়ে একটু হালকা হয়। একদম কালোর ওপর একদম সাদা চোখে লাগে, তাই দুই দিক থেকেই একটু সরে থাকুন।'],
 after: ['The screens never changed, only the values behind the names. That is why teams name tokens by job. 4.5 to 1 for text and 3 to 1 for shapes are the common accessibility limits.', 'স্ক্রিন বদলায়নি, বদলেছে শুধু নামের পেছনের মান। এ জন্যই team কাজ দেখে token-এর নাম দেয়। Accessibility-র চেনা নিয়মে লেখার contrast লাগে ৪.৫:১, আর আকৃতির ৩:১।'],
 controls: [{ id: 'lp', type: 'range', label: ['Light: page', 'Light: পেজ'], min: 0, max: 100, step: 1, value: 100, unit: ['%', '%'] }, { id: 'lt', type: 'range', label: ['Light: soft text', 'Light: হালকা লেখা'], min: 0, max: 100, step: 1, value: 62, unit: ['%', '%'] }, { id: 'la', type: 'range', label: ['Light: link', 'Light: link'], min: 0, max: 100, step: 1, value: 55, unit: ['%', '%'] }, { id: 'dp', type: 'range', label: ['Dark: page', 'Dark: পেজ'], min: 0, max: 100, step: 1, value: 0, unit: ['%', '%'] }, { id: 'dc', type: 'range', label: ['Dark: card', 'Dark: card'], min: 0, max: 100, step: 1, value: 0, unit: ['%', '%'] }, { id: 'dt', type: 'range', label: ['Dark: soft text', 'Dark: হালকা লেখা'], min: 0, max: 100, step: 1, value: 38, unit: ['%', '%'] }, { id: 'da', type: 'range', label: ['Dark: link', 'Dark: link'], min: 0, max: 100, step: 1, value: 45, unit: ['%', '%'] }],
 ...(() => {
  const hex = (h, s, l) => { s /= 100; l /= 100; const a = s * Math.min(l, 1 - l); return '#' + [0, 8, 4].map(n => { const k = (n + h / 30) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); }).join(''); };
  const t = v => ({ L: { page: hex(210, 20, v.lp), card: '#ffffff', text: '#1b2430', soft: hex(210, 15, v.lt), link: hex(215, 80, v.la) }, D: { page: hex(215, 25, v.dp), card: hex(215, 22, v.dc), text: '#e8edf4', soft: hex(210, 15, v.dt), link: hex(215, 80, v.da) } });
  const C = (a, b) => LabCore.contrast(a, b), low = (x, k) => Math.min(C(x[k], x.page), C(x[k], x.card));
  const mock = (x, pick) => '<div style="flex:1 1 210px;background:' + x.page + ';padding:16px;border-radius:16px;border:1px solid var(--line)"><p style="margin:0 0 10px;color:' + x.soft + ';font-size:.85rem">' + pick(['Today, practice news', 'আজ, অনুশীলনের খবর']) + '</p><div style="background:' + x.card + ';padding:14px;border-radius:12px"><p style="margin:0 0 6px;font-weight:700;color:' + x.text + '">' + pick(['New ferry opens on Friday', 'শুক্রবার নতুন ফেরি চালু']) + '</p><p style="margin:0 0 8px;color:' + x.soft + ';font-size:.9rem">' + pick(['Two boats an hour, from six in the morning.', 'সকাল ছয়টা থেকে, ঘণ্টায় দুটি করে।']) + '</p><span style="color:' + x.link + ';text-decoration:underline">' + pick(['Read the timetable', 'সময়সূচি পড়ুন']) + '</span></div></div>';
  return { view: (v, pick) => { const x = t(v), r = (l, n, need) => '<tr><td>' + l + '</td><td style="text-align:right"><strong>' + (n >= need ? '✓ ' : '○ ') + n.toFixed(1) + ' : 1</strong></td></tr>';
   return '<div style="display:flex;flex-wrap:wrap;gap:14px">' + mock(x.L, pick) + mock(x.D, pick) + '</div><table style="width:100%;margin-top:14px"><tr><td colspan="2" style="color:var(--ink-soft);font-size:.85rem">' + pick(['Lowest contrast on page and card', 'পেজ আর card-এ সবচেয়ে কম contrast কত']) + '</td></tr>' + r(pick(['Light, soft text', 'Light, হালকা লেখা']), low(x.L, 'soft'), 4.5) + r('Light, link', low(x.L, 'link'), 4.5) + r(pick(['Dark, soft text', 'Dark, হালকা লেখা']), low(x.D, 'soft'), 4.5) + r('Dark, link', low(x.D, 'link'), 4.5) + '</table>'; },
  tasks: [
  { text: ['Light: a page slightly darker than the white card (93 to 98%), with soft text and link at 4.5 or more', 'Light: পেজটি সাদা card-এর চেয়ে একটু গাঢ় রাখুন (৯৩ থেকে ৯৮%)। হালকা লেখা আর link-এর contrast যেন ৪.৫ বা তার বেশি হয়'], hint: ['Text on the page has less contrast than text on the card. Go by the lower number.', 'লেখার contrast card-এর চেয়ে পেজের ওপর কম হয়। তাই ছোট সংখ্যাটি দেখে ঠিক করুন।'], check: v => v.lp >= 93 && v.lp <= 98 && low(t(v).L, 'soft') >= 4.5 && low(t(v).L, 'link') >= 4.5 },
  { text: ['Keep soft text soft: no more than 8 to 1 in both themes', 'হালকা লেখা যেন হালকাই থাকে: দুই theme-এই ৮:১-এর বেশি নয়'], hint: ['If everything is strong, nothing is.', 'সব লেখাই জোরালো হলে কোনোটিই আর চোখে পড়ে না।'], check: v => low(t(v).L, 'soft') <= 8 && low(t(v).D, 'soft') <= 8 },
  { text: ['Dark: a page from 6 to 14%, and a card 4 to 10 points lighter', 'Dark: পেজ রাখুন ৬ থেকে ১৪%, আর card তার চেয়ে ৪ থেকে ১০ point হালকা'], hint: ['Lighter means nearer in the dark.', 'Dark theme-এ যেটি বেশি হালকা, সেটিকেই কাছে মনে হয়।'], check: v => v.dp >= 6 && v.dp <= 14 && v.dc - v.dp >= 4 && v.dc - v.dp <= 10 },
  { text: ['Dark: soft text and link at 4.5 or more, also on the card', 'Dark: হালকা লেখা আর link-এর contrast যেন ৪.৫ বা তার বেশি হয়, card-এর ওপরেও'], hint: ['The lighter card makes light text weaker, so check there.', 'Card একটু হালকা, তাই তার ওপর হালকা রঙের লেখা কম ফোটে। সেখানেই মিলিয়ে দেখুন।'], check: v => low(t(v).D, 'soft') >= 4.5 && low(t(v).D, 'link') >= 4.5 }] };
 })(), solution: { lp: 96, lt: 40, la: 40, dp: 10, dc: 16, dt: 68, da: 70 } }
    ]
    });
}
