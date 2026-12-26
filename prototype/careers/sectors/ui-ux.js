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
        { id: 'fees', name: ['Pay tuition', 'বেতন দিন'], votes: { study: 0, exam: 0, money: 19, campus: 1 }, start: 'campus' },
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
        intro: ['Learn to find out what people need, shape it into clear screens, and test it with real people before anyone writes code.', 'মানুষের কী দরকার তা খুঁজে বের করা, সেটিকে স্পষ্ট screen বানানো, আর code লেখার আগেই আসল মানুষ দিয়ে পরীক্ষা করা শিখুন।'],
        jobs: ['Junior UI/UX designer, product designer, UX researcher, UX writer. In small companies one person often does all of these, and sometimes the frontend too.', 'জুনিয়র UI/UX ডিজাইনার, product ডিজাইনার, UX researcher, UX writer। ছোট কোম্পানিতে প্রায়ই একজনই সব করেন, কখনো frontend-ও।'],
        start: ['No code and no drawing skill needed. You need curiosity about people and a free Figma account.', 'Code বা আঁকা জানা লাগে না। লাগে মানুষ নিয়ে কৌতূহল আর বিনা মূল্যের একটি Figma account।'],
        rules: [
            ['Tell people what a test is for, ask before recording, and remove names from your notes.', 'পরীক্ষাটি কেন, মানুষকে জানান। Record করার আগে অনুমতি নিন, নোট থেকে নাম সরান।'],
            ['You are testing the design, never the person. If someone gets stuck, the screen failed.', 'আপনি ডিজাইন পরীক্ষা করছেন, মানুষকে নয়। কেউ আটকে গেলে ব্যর্থ হয়েছে screen।']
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
            figma: { name: 'Figma Design for beginners', by: 'Figma Learn', kind: 'course', access: 'account', url: 'https://help.figma.com/hc/en-us/articles/30848209492887', note: ['The free Starter plan is enough for this course. It limits how many shared files you can keep.', 'এই course-এর জন্য বিনা মূল্যের Starter plan-ই যথেষ্ট। এতে ভাগ করা file-এর সংখ্যায় সীমা আছে।'] },
            figmaedu: { name: 'Figma for students', by: 'Figma', kind: 'tool', access: 'account', url: 'https://www.figma.com/education/students/', note: ['Free for students after Figma checks that you study', 'আপনি শিক্ষার্থী কি না যাচাইয়ের পর বিনা মূল্যে'] },
            hig: { name: 'Human Interface Guidelines: Layout', by: 'Apple', kind: 'docs', access: 'free', url: 'https://developer.apple.com/design/human-interface-guidelines/layout' },
            material: { name: 'Accessible structure and touch targets', by: 'Google Material Design 3', kind: 'docs', access: 'free', url: 'https://m3.material.io/foundations/designing/structure' },
            forms: { name: 'Learn Forms', by: 'Google web.dev', kind: 'course', access: 'free', url: 'https://web.dev/learn/forms' },
            target: { name: 'Target size (minimum), WCAG 2.2', by: 'W3C', kind: 'docs', access: 'free', url: 'https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html' },
            a11y: { name: 'Digital Accessibility Foundations', by: 'W3C', kind: 'course', access: 'account', url: 'https://www.w3.org/WAI/courses/foundations-course/', note: ['Free course. Only the verified certificate costs money.', 'Course বিনা মূল্যে। শুধু verified certificate-এ টাকা লাগে।'] },
            deceptive: { name: 'Types of deceptive pattern', by: 'Harry Brignull', kind: 'book', access: 'free', url: 'https://deceptive.design/book/contents/part-3' },
            google: { name: 'Google UX Design Certificate', by: 'Google on Coursera', kind: 'cert', access: 'paid', url: 'https://grow.google/certificates/ux-design/', note: ['Seven courses paid by monthly subscription. Coursera offers financial aid.', 'মাসিক subscription-এ সাতটি course। Coursera-তে financial aid-এর আবেদন করা যায়।'] },
            refactoring: { name: 'Refactoring UI', by: 'Adam Wathan and Steve Schoger', kind: 'book', access: 'paid', url: 'https://refactoringui.com/' }
        },
        modules: [
            { id: 'foundations', level: 1, title: ['How people use screens', 'মানুষ screen কীভাবে ব্যবহার করে'],
                why: ['Good design feels obvious because it follows how people already see, remember and decide.', 'ভালো ডিজাইন সহজ লাগে, কারণ মানুষ যেভাবে দেখে, মনে রাখে ও সিদ্ধান্ত নেয়, সেটি তা মেনে চলে।'],
                plan: [
                { days: 3, text: ['Learn the ten heuristics. Use one bad local website for an hour and write 20 problems, each with its heuristic.', 'দশটি heuristic শিখুন। একটি খারাপ দেশি website এক ঘণ্টা ব্যবহার করে ২০টি সমস্যা লিখুন, প্রতিটির heuristic-সহ।'] },
                { days: 2, text: ['Do the lab. Measure buttons and thumb reach in five apps on your own phone.', 'ল্যাবটি করুন। নিজের ফোনের পাঁচটি app-এ button ও বুড়ো আঙুলের নাগাল মাপুন।'] },
                { days: 3, text: ['Redraw ten good screens by hand and note the pattern: list, card, form, tab. Collect empty, loading and error states.', 'দশটি ভালো স্ক্রিন হাতে আঁকুন, pattern লিখুন: list, card, form, tab। খালি, loading ও error অবস্থা জমান।'] }],
            build: ['A heuristic review of one service: ten problems, pictures, and a fix for the worst three.', 'একটি সেবার heuristic review: দশ সমস্যা, ছবি, সবচেয়ে খারাপ তিনটির সমাধান।'],
            done: [
                ['Name why a screen is hard to use', 'স্ক্রিন ব্যবহার কঠিন কেন বলতে পারেন'],
                ['Place the main action in easy reach', 'মূল কাজটি সহজ নাগালে রাখেন'],
                ['Design the bad moments too', 'খারাপ মুহূর্তগুলোও design করেন']],
            concepts: [
                    { name: ['UX and UI', 'UX ও UI'], text: ['UX is the whole experience of getting something done. UI is the screen you touch on the way.', 'UX হলো কাজ সারার পুরো অভিজ্ঞতা। UI হলো সেই পথে যে screen ছুঁতে হয়।'] },
                    { name: ['Heuristics', 'Heuristics'], text: ['Ten broad rules, such as “show what is happening” and “let people undo”. They find many problems before any test.', 'দশটি সাধারণ নিয়ম, যেমন “কী ঘটছে দেখান”, “ফেরার পথ রাখুন”। পরীক্ষার আগেই অনেক সমস্যা ধরে।'] },
                    { name: ['Familiar patterns', 'চেনা ধাঁচ'], text: ['People spend most time in other apps and expect yours to work the same way. Be new only where it helps.', 'মানুষ বেশি সময় কাটায় অন্য অ্যাপে, তাই আপনারটাও তেমন চলবে আশা করে। নতুন কিছু দিন শুধু যেখানে উপকার হয়।'] },
                    { name: ['The five states', 'পাঁচটি অবস্থা'], text: ['Every screen can be empty, loading, partly filled, full or broken. Design all five.', 'প্রতিটি screen ফাঁকা, loading, আংশিক, ভরা বা ভাঙা হতে পারে। পাঁচটিই ডিজাইন করুন।'] }],
                labs: ['thumb-reach'],
                practice: [{ key: 'nnbasics', do: ['Read the first five articles in the guide.', 'Guide-এর প্রথম পাঁচটি লেখা পড়ুন।'] }, { key: 'heuristics', do: ['Take one app you use daily and find one break of each rule.', 'রোজ ব্যবহার করেন এমন একটি অ্যাপে প্রতিটি নিয়মের একটি করে ভাঙন খুঁজুন।'] }, { key: 'laws', do: ['Learn Fitts, Hick and Jakob first.', 'আগে Fitts, Hick ও Jakob শিখুন।'] }] },
            { id: 'research', level: 1, title: ['User research', 'ব্যবহারকারী নিয়ে গবেষণা'],
                why: ['You are not the user. An hour with five people saves weeks of building the wrong thing.', 'আপনি নিজে ব্যবহারকারী নন। পাঁচজনের সঙ্গে এক ঘণ্টা কাটালে ভুল জিনিস বানানোর কয়েক সপ্তাহ বাঁচে।'],
                plan: [
                { days: 3, text: ['Write an interview guide. Do the lab. Practise with two friends and listen to the recording, with permission.', 'Interview guide লিখুন। ল্যাবটি করুন। দুই বন্ধুর সঙ্গে অনুশীলন করে অনুমতি নিয়ে recording শুনুন।'] },
                { days: 4, text: ['Interview five people about one annoying service. Watch two of them use it.', 'বিরক্তিকর একটি সেবা নিয়ে পাঁচজনের interview নিন। দুজনকে ব্যবহার করতে দেখুন।'] },
                { days: 3, text: ['Affinity map, journey map and one problem statement. Ask someone to argue against your conclusion.', 'Affinity map, journey map ও একটি problem statement। কাউকে আপনার সিদ্ধান্তের বিরুদ্ধে যুক্তি দিতে বলুন।'] }],
            build: ['A research report: five people, patterns with quotes, a journey map and one problem statement.', 'গবেষণার report: পাঁচজন মানুষ, কথাসহ pattern, journey map ও একটি problem statement।'],
            done: [
                ['Ask without leading', 'উত্তর না ধরিয়ে প্রশ্ন করেন'],
                ['Back every finding with two people', 'প্রতিটি ফলের পেছনে দুজন মানুষ থাকে'],
                ['Protect names and recordings', 'নাম ও recording নিরাপদ রাখেন']],
            concepts: [
                    { name: ['Ask about the past', 'অতীত নিয়ে জিজ্ঞেস করুন'], text: ['“Tell me about the last time” gives facts. “Would you use” gives politeness.', '“শেষবার কী হয়েছিল” জিজ্ঞেস করলে তথ্য মেলে। “ব্যবহার করবেন কি” জিজ্ঞেস করলে মেলে ভদ্রতা।'] },
                    { name: ['Interviews and surveys', 'Interview ও survey'], text: ['Interviews explain why, with few people. Surveys count how many, once you know what to ask.', 'Interview অল্প মানুষ দিয়ে কারণ জানায়। কী জিজ্ঞেস করবেন জানা হলে survey গোনে কতজন।'] },
                    { name: ['Patterns', 'মিল খোঁজা'], text: ['Put one fact on each note, group the notes and name the groups. Three people with the same trouble is a lead.', 'প্রতি নোটে একটি তথ্য লিখুন, দল বানান, দলের নাম দিন। তিনজনের একই সমস্যা মানে একটি সূত্র।'] },
                    { name: ['Problem statement', 'সমস্যার বাক্য'], text: ['Who, needs what, because of what. No solution inside it.', 'কার, কী দরকার, কেন। এর মধ্যে সমাধান থাকবে না।'] }],
                labs: ['better-questions'],
                practice: [{ key: 'interviews', do: ['Use its advice to write a one-page discussion guide.', 'এর পরামর্শ মেনে এক পাতার প্রশ্ন-নির্দেশিকা লিখুন।'] }, { key: 'chinterview', do: ['Do the full interview exercise with a friend of a friend.', 'বন্ধুর কোনো বন্ধুর সঙ্গে পুরো interview অনুশীলনটি করুন।'] }, { key: 'google', do: ['A guided path with peer-graded projects, if you can pay or get aid.', 'টাকা বা aid-এর ব্যবস্থা হলে ধাপে ধাপে শেখার পথ, সঙ্গে project।'] }] },
            { id: 'structure', level: 2, title: ['Information architecture and flows', 'তথ্য সাজানো ও user flow'],
                why: ['If people cannot find it, it does not exist. Menus should follow the user’s mind, not the office chart.', 'মানুষ যা খুঁজে পায় না, তা থাকা আর না থাকা সমান। Menu চলবে ব্যবহারকারীর ভাবনায়, অফিসের বিভাগ ধরে নয়।'],
                plan: [
                { days: 3, text: ['Run a card sort with six people. Do the lab, then test your own menu with a tree test.', 'ছয়জনকে নিয়ে card sort করুন। ল্যাবটি করুন, তারপর নিজের menu tree test-এ পরীক্ষা করুন।'] },
                { days: 4, text: ['Draw flows with the sad paths: no signal, no money, wrong code. Count the steps before and after.', 'ব্যর্থতার পথসহ flow আঁকুন: signal নেই, টাকা নেই, ভুল code। আগের ও পরের ধাপ গুনুন।'] }],
            build: ['A site map and three full flows for your service, tested with three people on paper.', 'আপনার সেবার site map ও তিনটি পুরো flow, কাগজে তিনজনের সঙ্গে পরীক্ষা করা।'],
            done: [
                ['Name things in the words of users', 'ব্যবহারকারীর ভাষায় নাম দেন'],
                ['Find a step that can disappear', 'বাদ দেওয়া যায় এমন ধাপ খুঁজে পান'],
                ['Draw what happens when things go wrong', 'ভুল হলে কী হয় আঁকতে পারেন']],
            concepts: [
                    { name: ['Card sorting', 'Card sorting'], text: ['People group cards the way that makes sense to them. You learn their groups and their words.', 'মানুষ নিজের মতো করে card দলে সাজায়। তাদের দল আর তাদের ভাষা, দুটোই জানা যায়।'] },
                    { name: ['Tree testing', 'Tree testing'], text: ['The reverse check: show only the menu words and ask “where would you look?”', 'উল্টো পরীক্ষা: শুধু menu-র শব্দ দেখিয়ে জিজ্ঞেস করুন “কোথায় খুঁজবেন?”'] },
                    { name: ['Labels', 'নাম দেওয়া'], text: ['Use the word a user would say to a friend. “Miscellaneous” helps nobody.', 'ব্যবহারকারী বন্ধুকে যে শব্দ বলতেন, সেটাই দিন। “বিবিধ” কাউকে সাহায্য করে না।'] },
                    { name: ['User flow', 'User flow'], text: ['Draw every step from wish to done, with the wrong turns. Then remove steps.', 'ইচ্ছা থেকে কাজ শেষ পর্যন্ত প্রতিটি ধাপ আঁকুন, ভুল পথসহ। তারপর ধাপ কমান।'] }],
                labs: ['menu-that-fits'],
                practice: [{ key: 'chcards', do: ['Run a card sort with paper cards and five people.', 'কাগজের card নিয়ে পাঁচজনের সঙ্গে card sort করুন।'] }, { key: 'chflow', do: ['Draw a flow, then cut one third of its steps.', 'একটি flow আঁকুন, তারপর তিন ভাগের এক ভাগ ধাপ বাদ দিন।'] }] },
            { id: 'interface', level: 2, title: ['Wireframes and visual interface', 'Wireframe ও দৃশ্যমান interface'],
                why: ['Order of space and size tells people what belongs together and what to press.', 'ফাঁক ও আকারের শৃঙ্খলাই বলে দেয় কী কার সঙ্গে যায়, আর কোথায় চাপ দিতে হবে।'],
                plan: [
                { days: 4, text: ['Learn Figma: frames, auto layout, constraints, styles. Rebuild five screens to the pixel.', 'Figma শিখুন: frame, auto layout, constraint, style। পাঁচটি স্ক্রিন হুবহু বানান।'] },
                { days: 3, text: ['Do the lab. Spacing, type and colour roles. Design one screen three ways and choose with reasons.', 'ল্যাবটি করুন। ফাঁক, type ও রঙের কাজ। এক স্ক্রিন তিনভাবে বানিয়ে কারণ দিয়ে একটি বাছুন।'] },
                { days: 4, text: ['Components with variants and real content: long Bangla names, no picture, zero results. Then a tablet size.', 'Variant ও আসল লেখাসহ component: লম্বা বাংলা নাম, ছবি নেই, শূন্য ফল। তারপর tablet মাপ।'] }],
            build: ['Eight screens of your service in Figma, made from components, with real two-language content.', 'আপনার সেবার আটটি স্ক্রিন Figma-তে, component দিয়ে, দুই ভাষার আসল লেখাসহ।'],
            done: [
                ['Change one component and see all screens follow', 'এক component বদলালে সব স্ক্রিন বদলায়'],
                ['Explain each space and size', 'প্রতিটি ফাঁক ও আকারের কারণ বলতে পারেন'],
                ['Design with the longest word, not the nicest', 'সুন্দর নয়, সবচেয়ে লম্বা শব্দ দিয়ে design করেন']],
            concepts: [
                    { name: ['Wireframe first', 'আগে wireframe'], text: ['Grey boxes and real words. Colour too early starts the wrong discussion.', 'ধূসর বাক্স আর আসল শব্দ দিয়ে শুরু। আগেই রং দিলে আলোচনা ভুল দিকে যায়।'] },
                    { name: ['8-point spacing', '৮-এর ছকে ফাঁক'], text: ['Use 8, 16, 24, 32 for space, and 4 for tight pairs. Fewer choices make screens agree with each other.', 'ফাঁকে ৮, ১৬, ২৪, ৩২ নিন, কাছাকাছি জোড়ায় ৪। কম পছন্দে সব screen একরকম থাকে।'] },
                    { name: ['Touch target', 'ছোঁয়ার জায়গা'], text: ['Fingers are wide. Apple advises 44 points and Google 48 dp for a control.', 'আঙুল চওড়া। Apple ৪৪ point আর Google ৪৮ dp রাখতে বলে।'] },
                    { name: ['Real content', 'আসল লেখা'], text: ['Test with the longest name, the biggest price and Bangla text. Pretty placeholder text hides the trouble.', 'সবচেয়ে লম্বা নাম, সবচেয়ে বড় দাম ও বাংলা লেখা দিয়ে দেখুন। সাজানো নকল লেখা সমস্যা আড়াল করে।'] },
                    { name: ['Components', 'Component'], text: ['Build a button once with its states, then reuse it. A change in one place changes all.', 'সব অবস্থাসহ বোতাম একবার বানান, বারবার ব্যবহার করুন। এক জায়গায় বদলালে সব বদলায়।'] }],
                labs: ['ticket-spacing'],
                practice: [{ key: 'figma', do: ['Finish the course and rebuild the lab’s ticket card with auto layout.', 'Course শেষ করুন, ল্যাবের টিকিট card auto layout দিয়ে আবার বানান।'] }, { key: 'figmaedu', do: ['Apply with your university email or student ID.', 'বিশ্ববিদ্যালয়ের email বা student ID দিয়ে আবেদন করুন।'] }, { key: 'hig', do: ['Check your layout against Apple’s advice.', 'নিজের layout Apple-এর পরামর্শের সঙ্গে মিলিয়ে দেখুন।'] }, { key: 'refactoring', do: ['A well-known book of small visual fixes, good if you come from coding.', 'ছোট ছোট দৃশ্যগত সমাধানের পরিচিত বই, code থেকে এলে কাজে লাগে।'] }] },
            { id: 'forms', level: 2, title: ['Forms and accessibility', 'Form ও accessibility'],
                why: ['Money, bookings and sign-ups all pass through a form. It is where most people give up.', 'টাকা, booking, account, সবই form পেরিয়ে যায়। অনেকে এখানেই হাল ছাড়েন।'],
                plan: [
                { days: 3, text: ['Do the lab. Redesign one long public form: remove, group, order, explain. Write every error message.', 'ল্যাবটি করুন। একটি লম্বা সরকারি form আবার design করুন: বাদ, দল, ক্রম, ব্যাখ্যা। প্রতিটি error message লিখুন।'] },
                { days: 4, text: ['Accessibility: contrast, focus order, screen reader, zoom, one hand. Use your phone’s screen reader for an hour.', 'Accessibility: contrast, focus-এর ক্রম, screen reader, zoom, এক হাত। ফোনের screen reader এক ঘণ্টা ব্যবহার করুন।'] }],
            build: ['A form with half the questions, all states drawn, and an accessibility note for the developer.', 'অর্ধেক প্রশ্নের form, সব অবস্থা আঁকা, developer-এর জন্য accessibility নোটসহ।'],
            done: [
                ['Defend every question in a form', 'Form-এর প্রতিটি প্রশ্নের কারণ বলতে পারেন'],
                ['Write an error that says what to do', 'কী করতে হবে বলে এমন error লেখেন'],
                ['Complete a task with the screen reader on', 'Screen reader চালিয়ে কাজ শেষ করতে পারেন']],
            concepts: [
                    { name: ['Labels stay', 'Label থেকে যায়'], text: ['Text inside the box disappears when you type. Put the label above, where it stays.', 'ঘরের ভেতরের লেখা টাইপ করলেই হারায়। Label ওপরে দিন, সেখানে থেকে যায়।'] },
                    { name: ['Ask less', 'কম জিজ্ঞেস করুন'], text: ['For every field, name the person who will use the answer. No name, no field.', 'প্রতিটি ঘরের উত্তর কে ব্যবহার করবেন তাঁর নাম বলুন। নাম না পেলে ঘরটি বাদ।'] },
                    { name: ['Helpful errors', 'সাহায্য করে এমন error'], text: ['Say what is wrong and how to fix it, beside the field, and keep what was typed.', 'কী ভুল আর কীভাবে ঠিক হবে, ঘরের পাশেই লিখুন। যা লেখা হয়েছে তা মুছবেন না।'] },
                    { name: ['Accessible for all', 'সবার জন্য'], text: ['Good contrast, keyboard use and proper labels help blind users, and also anyone with a cracked phone in the sun.', 'ভালো contrast, keyboard আর ঠিক label দৃষ্টিহীনদের সাহায্য করে, রোদে ভাঙা phone হাতে থাকা মানুষকেও।'] }],
                labs: ['clinic-form'],
                practice: [{ key: 'forms', do: ['Read the parts on design, usability and accessibility.', 'Design, usability ও accessibility অংশ পড়ুন।'] }, { key: 'target', do: ['See the legal-style minimum of 24 px and its exceptions.', '২৪ px-এর ন্যূনতম নিয়ম ও তার ব্যতিক্রমগুলো দেখুন।'] }, { key: 'material', do: ['Compare the size and space rules with your own screens.', 'আকার ও ফাঁকের নিয়ম নিজের screen-এর সঙ্গে মেলান।'] }, { key: 'a11y', do: ['Take the course over four weeks.', 'চার সপ্তাহে course-টি করুন।'] }] },
            { id: 'testing', level: 2, title: ['Prototype and usability testing', 'Prototype ও usability test'],
                why: ['Watching five people try your design teaches more than fifty opinions about it.', 'আপনার ডিজাইন পাঁচজনকে ব্যবহার করতে দেখলে যা শেখা যায়, পঞ্চাশজনের মতামতে তা মেলে না।'],
                plan: [
                { days: 3, text: ['Build a clickable prototype and a test script with five tasks. Do a rehearsal with a friend.', 'Click করা যায় এমন prototype ও পাঁচ কাজের test script বানান। বন্ধুর সঙ্গে মহড়া দিন।'] },
                { days: 4, text: ['Do the lab, then test with five people. Write facts first, meaning later. Rank by harm and frequency.', 'ল্যাবটি করুন, তারপর পাঁচজনের সঙ্গে test করুন। আগে ঘটনা, পরে অর্থ লিখুন। ক্ষতি ও কতবার, সেই ধরে সাজান।'] },
                { days: 3, text: ['Repair the top three and test again with new people. Show what got better and what got worse.', 'সেরা তিনটি সমস্যা ঠিক করে নতুন মানুষের সঙ্গে আবার test করুন। কী ভালো ও কী খারাপ হলো দেখান।'] }],
            build: ['A test report from two rounds with a one-page summary for a busy manager.', 'দুই দফার test report, ব্যস্ত manager-এর জন্য এক পাতার সারাংশসহ।'],
            done: [
                ['Stay silent when a person struggles', 'কেউ আটকে গেলে চুপ থাকতে পারেন'],
                ['Choose the number of people with a reason', 'কতজন লাগবে কারণ দিয়ে বলতে পারেন'],
                ['Change your own favourite idea after a test', 'Test-এর পর নিজের প্রিয় idea-ও বদলান']],
            concepts: [
                    { name: ['Prototype', 'Prototype'], text: ['Only as real as the question needs. Paper answers “is the order right?”', 'প্রশ্নের জন্য যতটা দরকার ততটাই আসল। “ক্রম ঠিক আছে?” জানতে কাগজই যথেষ্ট।'] },
                    { name: ['Tasks, not tours', 'কাজ দিন, ঘুরিয়ে দেখাবেন না'], text: ['Say “your mother has a fever, book a doctor”, never “click the red button”.', 'বলুন “আপনার মায়ের জ্বর, ডাক্তার book করুন”। কখনো বলবেন না “লাল বোতামে চাপুন”।'] },
                    { name: ['Stay quiet', 'চুপ থাকুন'], text: ['Count to ten before you help. The silence is where you learn.', 'সাহায্য করার আগে মনে মনে দশ গুনুন। ওই নীরবতাতেই শেখা হয়।'] },
                    { name: ['Severity', 'সমস্যা কত বড়'], text: ['How many people, how badly are they hurt, and does it happen every time? That decides the order of repair.', 'কতজনের হয়, কতটা ক্ষতি, বারবার হয় কি না। এতেই ঠিক হয় কোনটা আগে সারাবেন।'] }],
                labs: ['how-many-people'],
                practice: [{ key: 'moderated', do: ['Follow the checklist for your first test.', 'প্রথম test-এ এর checklist মেনে চলুন।'] }, { key: 'chtest', do: ['Plan a test, run it and write the summary.', 'Test পরিকল্পনা করুন, চালান, সারাংশ লিখুন।'] }, { key: 'severity', do: ['Rate ten problems you found with this scale.', 'নিজের পাওয়া দশটি সমস্যাকে এই মাপে নম্বর দিন।'] }] },
        { id: 'systems', level: 3, title: ['Design systems, themes and motion', 'Design system, theme ও motion'],
            why: ['One screen is a picture; a hundred screens need rules. Teams pay for designers who can keep a product in order as it grows.', 'এক স্ক্রিন একটি ছবি, একশ স্ক্রিনে নিয়ম লাগে। Product বড় হলেও গোছানো রাখতে পারেন এমন designer-কে দল দাম দেয়।'],
            plan: [
                { days: 4, text: ['Tokens: name colours by job, not by look. Do the lab. Build light and dark themes with Figma variables.', 'Token: দেখতে কেমন নয়, কাজ ধরে রঙের নাম দিন। ল্যাবটি করুন। Figma variable দিয়ে light ও dark theme বানান।'] },
                { days: 4, text: ['Ten components with states, sizes and rules for use. Compare with two public systems and note the differences.', 'অবস্থা, মাপ ও ব্যবহারের নিয়মসহ দশটি component। দুটি প্রকাশ্য system-এর সঙ্গে মিলিয়ে পার্থক্য লিখুন।'] },
                { days: 3, text: ['Motion that explains: where did it go, what changed. Set times and offer less motion for those who ask.', 'বোঝায় এমন motion: কোথায় গেল, কী বদলাল। সময় ঠিক করুন, যাঁরা চান তাঁদের কম motion দিন।'] }],
            build: ['A small design system: tokens, ten components, two themes and a page of rules.', 'ছোট design system: token, দশটি component, দুটি theme ও এক পাতা নিয়ম।'],
            done: [
                ['Change a theme without touching a screen', 'স্ক্রিন না ছুঁয়ে theme বদলাতে পারেন'],
                ['Decide if a new component is really needed', 'নতুন component সত্যিই লাগে কি না বলতে পারেন'],
                ['Use motion only when it explains', 'বোঝানোর দরকার হলেই motion দেন']],
            concepts: [
 { name: ['Token', 'Token'], text: ['A named decision, such as “text on surface”. Screens use the name, themes decide the value.', 'নাম দেওয়া সিদ্ধান্ত, যেমন “surface-এর ওপর লেখা”। স্ক্রিন নাম ব্যবহার করে, theme মান ঠিক করে।'] },
 { name: ['Dark is not inverted', 'Dark মানে উল্টানো নয়'], text: ['On dark, raised surfaces get lighter, and strong colours need less strength.', 'Dark-এ উঁচু surface একটু হালকা হয়, আর গাঢ় রঙের তেজ কমাতে হয়।'] },
 { name: ['Component contract', 'Component-এর চুক্তি'], text: ['What it is for, what may change, all its states, and when not to use it.', 'কী কাজে, কী বদলানো যায়, সব অবস্থা, আর কখন ব্যবহার করবেন না।'] }],
            labs: ['two-themes'],
            practice: [{ key: 'chsystem', do: ['Read about design systems and write the contract of one component.', 'Design system নিয়ে পড়ুন, একটি component-এর চুক্তি লিখুন।'] }, { key: 'material', do: ['Compare a text field in this public system with your own.', 'এই প্রকাশ্য system-এর text field নিজেরটির সঙ্গে মেলান।'] }] },
            { id: 'ethics', level: 3, title: ['Honest design, systems and portfolio', 'সৎ ডিজাইন, design system ও portfolio'],
                why: ['You will be asked to trick someone one day. Know the names of the tricks, and a better answer.', 'একদিন কেউ আপনাকে মানুষ ঠকানোর screen বানাতে বলবেন। কৌশলগুলোর নাম আর ভালো বিকল্প জেনে রাখুন।'],
                plan: [
                { days: 2, text: ['Do the lab. Collect ten deceptive screens and redesign two honestly without losing the business goal.', 'ল্যাবটি করুন। দশটি প্রতারণামূলক স্ক্রিন জমান, দুটিকে ব্যবসার লক্ষ্য রেখে সৎভাবে আবার বানান।'] },
                { days: 5, text: ['Finish the final project: from interviews to the second test. Hand it to a developer friend and answer questions.', 'চূড়ান্ত project শেষ করুন: interview থেকে দ্বিতীয় test। Developer বন্ধুকে দিয়ে প্রশ্নের উত্তর দিন।'] },
                { days: 4, text: ['Portfolio: two case studies that show wrong turns. Practise a ten-minute talk and a live design task.', 'Portfolio: ভুল পথও দেখানো দুটি case study। দশ মিনিটের কথা ও live design কাজ অনুশীলন করুন।'] }],
            build: ['A published case study with both tests, and a hand-off file that a developer accepts.', 'দুই test-সহ প্রকাশিত case study, আর developer গ্রহণ করেন এমন hand-off file।'],
            done: [
                ['Refuse a trick and offer something better', 'ফাঁদে না বলে ভালো কিছু দিতে পারেন'],
                ['Hand off without a meeting', 'Meeting ছাড়াই hand-off দিতে পারেন'],
                ['Tell the story of a decision in two minutes', 'দুই মিনিটে একটি সিদ্ধান্তের গল্প বলতে পারেন']],
            concepts: [
                    { name: ['Deceptive patterns', 'Deceptive pattern'], text: ['Preselected extras, hidden costs, shaming words and hard-to-find cancel buttons. Some countries punish them by law.', 'আগে থেকে টিক দেওয়া বাড়তি জিনিস, লুকানো খরচ, লজ্জা দেওয়া কথা, খুঁজে না পাওয়া cancel। কিছু দেশে আইনে শাস্তিও আছে।'] },
                    { name: ['Design system', 'Design system'], text: ['Shared colours, type, spacing and components with rules for use. It saves arguments.', 'ব্যবহারের নিয়মসহ একই রং, অক্ষর, ফাঁক ও component। তর্ক কমায়।'] },
                    { name: ['Hand-off', 'Developer-কে বুঝিয়ে দেওয়া'], text: ['Give developers the states, the sizes, the words and the reasons. Talk early, not at the end.', 'Developer-কে সব অবস্থা, মাপ, লেখা ও কারণ দিন। শেষে নয়, শুরুতেই কথা বলুন।'] },
                    { name: ['Case study', 'Case study'], text: ['Problem, what you learned, what you tried, what changed after testing. Show the wrong turns too.', 'সমস্যা, কী জানলেন, কী চেষ্টা করলেন, test-এর পর কী বদলাল। ভুল পথগুলোও দেখান।'] }],
                labs: ['honest-offer'],
                practice: [{ key: 'deceptive', do: ['Learn the types, then photograph three in apps you use.', 'ধরনগুলো শিখুন, তারপর নিজের অ্যাপ থেকে তিনটির screenshot নিন।'] }, { key: 'chsystem', do: ['Build a small system: colours, type, button, input, card.', 'ছোট একটি system বানান: রং, অক্ষর, বোতাম, input, card।'] }] }
        ],
        project: ['Choose a service that annoys people around you, such as buying a bus ticket or getting a certificate from your department. Interview five people, sort their problems, draw a flow and a clickable Figma prototype, test it with five more people and improve it once. Publish the case study with the test notes, names removed.', 'আশপাশের মানুষকে ভোগায় এমন একটি সেবা বাছুন, যেমন বাসের টিকিট কেনা বা বিভাগ থেকে certificate তোলা। পাঁচজনের interview নিন, সমস্যা সাজান, flow ও ক্লিক করা যায় এমন Figma prototype বানান, আরও পাঁচজনকে দিয়ে test করে একবার উন্নত করুন। নাম সরিয়ে test-এর নোটসহ case study প্রকাশ করুন।'],
        questions: [
            { q: ['How many people do you need for a usability test?', 'Usability test-এ কতজন লাগে?'], a: ['For finding problems, about five from one user group per round, because the same problems start to repeat. Then fix and test again. To prove a number, such as a success rate, you need many more.', 'সমস্যা খুঁজতে এক ধরনের ব্যবহারকারীর প্রায় পাঁচজন, কারণ এরপর একই সমস্যা ফিরে আসে। ঠিক করে আবার test করি। সাফল্যের হারের মতো সংখ্যা প্রমাণ করতে আরও অনেক মানুষ লাগে।'] },
            { q: ['Your manager wants a feature that users did not ask for. What do you do?', 'Manager এমন feature চান, যা ব্যবহারকারীরা চাননি। কী করবেন?'], a: ['I ask which result the feature should bring. Then I suggest the cheapest test, such as a paper prototype with five users this week, and we decide with what we see.', 'জানতে চাইব feature-টি দিয়ে কোন ফল চান। তারপর সবচেয়ে কম খরচের পরীক্ষা প্রস্তাব করব, যেমন এই সপ্তাহে পাঁচজনের সঙ্গে কাগজের prototype, আর যা দেখব তা দিয়ে সিদ্ধান্ত নেব।'] },
            { q: ['How do you know that a design is accessible?', 'ডিজাইন সবার জন্য ব্যবহারযোগ্য কি না কীভাবে বুঝবেন?'], a: ['I check contrast, text size and targets while designing, use the prototype by keyboard, and ask for proper labels and states in the hand-off. Automatic tools catch only a part, so I also test with disabled people when I can.', 'ডিজাইনের সময়ই contrast, লেখার আকার ও target দেখি, keyboard দিয়ে চালাই, hand-off-এ ঠিক label ও অবস্থা লিখে দিই। Automatic টুল কিছুটা ধরে মাত্র, তাই সম্ভব হলে প্রতিবন্ধী মানুষকে দিয়েও test করি।'] },
            { q: ['Why does your case study include a design that failed?', 'আপনার case study-তে ব্যর্থ একটি ডিজাইন কেন আছে?'], a: ['Because it shows how I decide. The test showed three of five people missed the button, so I moved it and tested again. A perfect story without a wrong turn is hard to believe.', 'কারণ এতে বোঝা যায় আমি কীভাবে সিদ্ধান্ত নিই। Test-এ পাঁচজনের তিনজন বোতামটি দেখেননি, তাই সরিয়ে আবার test করেছি। একবারও ভুল হয়নি এমন গল্প বিশ্বাস করা কঠিন।'] }
        ],
        labs: [
        { id: 'better-questions', type: 'triage', minutes: 7, title: ['Which questions will bring the truth?', 'কোন প্রশ্নে সত্যিটা বেরোবে?'],
                goal: ['You will interview students for a made-up app that helps them find home tutoring jobs. A teammate wrote nine questions. Keep the good ones and name the fault in the others.', 'টিউশনি খুঁজে দেয় এমন একটি কাল্পনিক অ্যাপের জন্য শিক্ষার্থীদের interview নেবেন। সহকর্মী নয়টি প্রশ্ন লিখেছেন। ভালোগুলো রাখুন, বাকিগুলোর দোষ বলুন।'],
                learn: ['Good questions ask about something that already happened and leave the answer open. People are bad at predicting themselves and kind to your idea.', 'ভালো প্রশ্ন ঘটে যাওয়া বিষয় নিয়ে হয়, উত্তর খোলা রাখে। মানুষ নিজের ভবিষ্যৎ ঠিকমতো বলতে পারে না, আর আপনার ধারণা নিয়ে ভদ্রতা করে।'],
                columns: [['Question', 'প্রশ্ন']],
                labels: [{ id: 'keep', text: ['Keep it', 'রাখুন'] }, { id: 'lead', text: ['Pushes toward an answer', 'উত্তরের দিকে ঠেলে দেয়'] }, { id: 'guess', text: ['Asks for a guess about the future', 'ভবিষ্যৎ অনুমান করতে বলে'] }, { id: 'two', text: ['Two questions in one', 'এক প্রশ্নে দুটি প্রশ্ন'] }],
                items: [
                    { cells: [['Tell me about the last time you looked for a tutoring job.', 'শেষবার যখন টিউশনি খুঁজেছিলেন, সেই গল্পটা বলুন।']], answer: 'keep', why: ['A real event, and the person chooses what matters.', 'আসল ঘটনা, আর কোনটা জরুরি তা তিনিই ঠিক করছেন।'] },
                    { cells: [['Would you use an app that finds tutoring jobs near you?', 'কাছের টিউশনি খুঁজে দেয় এমন অ্যাপ ব্যবহার করবেন?']], answer: 'guess', why: ['A “yes” costs nothing. Ask what they did last time.', '“হ্যাঁ” বলতে খরচ নেই। শেষবার কী করেছিলেন জিজ্ঞেস করুন।'] },
                    { cells: [['How annoying is it that tutoring agencies take such a big cut?', 'Agency এত বেশি টাকা কেটে নেয়, এটা কতটা বিরক্তিকর?']], answer: 'lead', why: ['It has already decided that agencies are annoying and the cut is big.', 'প্রশ্নেই ধরে নেওয়া হয়েছে agency বিরক্তিকর আর তারা বেশি কাটে।'] },
                    { cells: [['How did you agree on the salary, and did they pay on time?', 'বেতন কীভাবে ঠিক হলো, আর সময়মতো টাকা পেয়েছিলেন?']], answer: 'two', why: ['The person will answer the second half and forget the first. Ask one, wait, then ask the other.', 'মানুষ শেষেরটার উত্তর দেবেন, প্রথমটা ভুলে যাবেন। একটি করুন, থামুন, তারপর অন্যটি।'] },
                    { cells: [['What was the hardest part? Why?', 'সবচেয়ে কঠিন অংশ কোনটা ছিল? কেন?']], answer: 'keep', why: ['A short follow-up on the same event. “Why” opens it further.', 'একই ঘটনা নিয়ে ছোট প্রশ্ন। “কেন” তাকে আরও খুলে দেয়।'] },
                    { cells: [['How much would you pay each month for this service next year?', 'আগামী বছর এই সেবার জন্য মাসে কত টাকা দেবেন?']], answer: 'guess', why: ['Nobody knows. Ask what they have paid for finding a job until now.', 'কেউ জানে না। এ পর্যন্ত কাজ খুঁজতে কত খরচ করেছেন জিজ্ঞেস করুন।'] },
                    { cells: [['Don’t you think a map would be the easiest way to see the jobs?', 'ম্যাপে দেখালে সবচেয়ে সহজ হতো, তাই না?']], answer: 'lead', why: ['You are selling your own solution. Most people will be polite and agree.', 'আপনি নিজের সমাধান বিক্রি করছেন। বেশির ভাগ মানুষ ভদ্রতা করে রাজি হবেন।'] },
                    { cells: [['Can you show me on your phone how you search now?', 'এখন কীভাবে খোঁজেন, নিজের phone-এ দেখাবেন?']], answer: 'keep', why: ['Watching beats telling. You will see groups, saved posts and tricks they forget to mention.', 'বলার চেয়ে দেখা ভালো। এমন group, save করা post ও কৌশল দেখবেন, যা বলতে তাঁরা ভুলে যান।'] },
                    { cells: [['Is it safe and easy to visit a new family’s home?', 'নতুন পরিবারের বাসায় যাওয়া কি নিরাপদ ও সহজ?']], answer: 'two', why: ['Safe and easy are different. Safety also deserves its own calm question.', 'নিরাপদ আর সহজ আলাদা কথা। নিরাপত্তা নিয়ে আলাদা করে ধীরে জিজ্ঞেস করা দরকার।'] }],
                after: ['Rewrite the six weak ones so that each starts with “Tell me about”, “Show me” or “What happened when”.', 'দুর্বল ছয়টি প্রশ্ন নতুন করে লিখুন। শুরু করুন “বলুন তো”, “দেখান তো” বা “কী হয়েছিল যখন” দিয়ে।'] },
        { id: 'menu-that-fits', type: 'studio', minutes: 10, title: ['Build a menu from a card sort', 'Card sort দেখে menu বানানো'],
                goal: ['A made-up university portal is arranged by office. Twenty made-up students sorted eight cards into the places they would look. Move the items until students can find them.', 'কাল্পনিক একটি বিশ্ববিদ্যালয়ের portal অফিসের বিভাগ ধরে সাজানো। ২০ জন কাল্পনিক শিক্ষার্থী আটটি card সাজিয়েছেন, কে কোথায় খুঁজবেন সেই অনুযায়ী। জিনিসগুলো এমনভাবে সরান যেন সবাই খুঁজে পান।'],
                learn: ['Put each item where most people would look. When people split into two halves, do not choose a winner: keep one home and add a link from the other place.', 'বেশির ভাগ মানুষ যেখানে খুঁজবেন, জিনিসটি সেখানে রাখুন। মানুষ দুই ভাগ হয়ে গেলে একটিকে জেতাবেন না: এক জায়গায় রাখুন, অন্য জায়গা থেকে link দিন।'],
                controls: [...MENU.map(m => ({ id: m.id, label: m.name, type: 'select', value: m.start, options: GROUPS.map(g => ({ id: g.id, text: g.id === 'campus' ? ['Fourth menu', 'চতুর্থ menu'] : g.text })) })),
                    { id: 'name', label: ['Name of the fourth menu', 'চতুর্থ menu-র নাম'], type: 'select', value: 'misc', options: Object.entries(NAMES).map(([id, [text]]) => ({ id, text })) },
                    { id: 'link', label: ['Show “Exam fee” in both Exams and Payments', '“পরীক্ষার ফি” পরীক্ষা ও টাকা-পয়সা, দুটিতেই দেখান'], type: 'check', value: false }],
                view(v, pick) {
                    const avg = average(v), menus = GROUPS.map(g => {
                        const items = MENU.filter(m => v[m.id] === g.id), twin = v.link && ((g.id === 'exam' && v.examfee === 'money') || (g.id === 'money' && v.examfee === 'exam'));
                        const dots = n => Array.from({ length: 20 }, (_, i) => `<span style="aspect-ratio:1;border-radius:50%;background:${i < n ? g.c : 'var(--line)'}"></span>`).join('');
                        return `<div style="flex:1 1 200px;min-width:0;border:1px solid var(--line);border-top:5px solid ${g.c};border-radius:10px;padding:10px 12px;background:var(--card)"><div style="font-weight:700;font-size:.98rem;margin-bottom:8px;overflow-wrap:anywhere">${pick(g.id === 'campus' ? NAMES[v.name][0] : g.text)}</div>${items.map(m => { const n = found(m, v); return `<div style="padding:7px 0;border-top:1px solid var(--line)"><div style="display:flex;justify-content:space-between;gap:8px;font-size:.9rem"><span>${pick(m.name)}</span><strong style="color:${n >= 10 ? 'var(--green)' : 'var(--lab-bad)'}">${n}/20</strong></div><div style="display:grid;grid-template-columns:repeat(20,minmax(0,1fr));gap:2px;margin-top:5px;max-width:220px">${dots(n)}</div></div>`; }).join('')}${twin ? `<div style="padding:7px 0;border-top:1px dashed var(--line);font-size:.9rem">↗ ${pick(['Exam fee (link)', 'পরীক্ষার ফি (link)'])}</div>` : ''}${items.length || twin ? '' : `<div style="font-size:.85rem;color:var(--ink-soft)">${pick(['Empty', 'ফাঁকা'])}</div>`}</div>`;
                    }).join('');
                    return `<div style="border:1px solid var(--line);border-radius:14px;overflow:hidden;background:var(--surface,var(--card))"><div style="background:#16423a;color:#fff;padding:10px 14px;font-weight:700;display:flex;justify-content:space-between;gap:10px"><span>${pick(['Nabodoy University portal', 'নবোদয় বিশ্ববিদ্যালয় portal'])}</span><span aria-hidden="true">☰</span></div><div style="display:flex;flex-wrap:wrap;gap:10px;padding:12px">${menus}</div></div>`
                        + read(pick(['Average: students who find an item', 'গড়ে কতজন খুঁজে পান']), avg.toFixed(1) + ' / 20', avg >= 15) + read(pick(['Items that fewer than half can find', 'অর্ধেকের কম মানুষ খুঁজে পান এমন জিনিস']), MENU.filter(m => found(m, v) < 10).length, !MENU.some(m => found(m, v) < 10))
                        + cap(pick(['One dot is one student who would look there. In this made-up data, half of the students skip a menu called “Miscellaneous”, and four in ten skip the office name.', 'এক বিন্দু মানে একজন, যিনি সেখানে খুঁজবেন। এই কাল্পনিক data-য় “বিবিধ” নামের menu অর্ধেক শিক্ষার্থী এড়িয়ে যান, অফিসের নামটি এড়ান দশজনে চারজন।']));
                },
                tasks: [
                    { text: ['Move results, admit card and tuition so that at least 15 of 20 students find each', 'ফলাফল, admit card ও বেতন এমন জায়গায় নিন যেন ২০ জনে অন্তত ১৫ জন খুঁজে পান'], hint: ['Try an item in each menu and watch its dots.', 'একটি জিনিস প্রতিটি menu-তে রেখে বিন্দু দেখুন।'], check: v => ['result', 'admit', 'fees'].every(id => found(MENU.find(m => m.id === id), v) >= 15) },
                    { text: ['Give the fourth menu a name students would use', 'চতুর্থ menu-কে শিক্ষার্থীদের মুখের একটি নাম দিন'], hint: ['Would you say it to a friend?', 'বন্ধুর সঙ্গে কথায় কি শব্দটা বলতেন?'], check: v => v.name === 'campus' },
                    { text: ['Get every item to at least 10 of 20', 'প্রতিটি জিনিস অন্তত ২০ জনে ১০ জনের কাছে পৌঁছান'], hint: ['The library card is a surprise: more students see it as part of campus life than of study.', 'Library card চমকে দেয়: বেশি শিক্ষার্থী একে পড়াশোনার চেয়ে ক্যাম্পাসের অংশ ভাবেন।'], check: v => MENU.every(m => found(m, v) >= 10) },
                    { text: ['The exam fee splits the group: 10 say Payments, 9 say Exams. Serve both, and reach an average of 16', 'পরীক্ষার ফি নিয়ে দুই ভাগ: ১০ জন টাকা-পয়সা, ৯ জন পরীক্ষা বলছেন। দুই দলকেই পথ দিন, গড় ১৬-তে নিন'], hint: ['Tick the last box. The item keeps one home; the other menu only links to it.', 'শেষ ঘরে টিক দিন। জিনিসটি এক জায়গাতেই থাকে, অন্য menu শুধু link দেয়।'], check: v => v.link && found(MENU[7], v) >= 19 && average(v) >= 16 }],
                solution: { routine: 'study', result: 'exam', admit: 'exam', fees: 'money', grant: 'money', library: 'campus', bus: 'campus', examfee: 'money', name: 'campus', link: true },
                after: ['Next you would run a tree test: show only the menu words to new people and give them tasks. Sorting tells you where things belong; the tree test shows whether they are found.', 'এরপর tree test করবেন: নতুন মানুষকে শুধু menu-র শব্দ দেখিয়ে কাজ দেবেন। Card sort বলে কোথায় রাখা উচিত, tree test দেখায় আসলে পাওয়া যায় কি না।'] },
        { id: 'ticket-spacing', type: 'studio', minutes: 11, title: ['Bring order to a ticket screen', 'টিকিটের screen-এ শৃঙ্খলা আনুন'],
                goal: ['A made-up bus app shows two trips. The spacing is random, the button is hard to hit, and nobody tried a long city name. Fix the card with a spacing system.', 'কাল্পনিক একটি বাসের অ্যাপে দুটি trip দেখানো হচ্ছে। ফাঁক এলোমেলো, বোতাম ছোঁয়া কঠিন, আর লম্বা নাম দিয়ে কেউ দেখেননি। নিয়ম মেনে ফাঁক ঠিক করুন।'],
                learn: ['Choose every space from 4, 8, 16, 24, 32. Keep the smallest between things that belong together and the largest between separate cards.', 'প্রতিটি ফাঁক ৪, ৮, ১৬, ২৪, ৩২ থেকে নিন। যা একসঙ্গে যায় তার মাঝে সবচেয়ে কম, আলাদা card-এর মাঝে সবচেয়ে বেশি।'],
                controls: [
                    { id: 'edge', label: ['Screen edge to card', 'Screen-এর কিনারা থেকে card'], type: 'range', min: 0, max: 32, value: 5, unit: ['px', 'px'] },
                    { id: 'pad', label: ['Inside the card', 'Card-এর ভেতরের ফাঁক'], type: 'range', min: 0, max: 32, value: 7, unit: ['px', 'px'] },
                    { id: 'icon', label: ['Icon to text', 'Icon থেকে লেখা'], type: 'range', min: 0, max: 32, value: 19, unit: ['px', 'px'] },
                    { id: 'near', label: ['Name to time', 'নাম থেকে সময়'], type: 'range', min: 0, max: 32, value: 13, unit: ['px', 'px'] },
                    { id: 'rows', label: ['Text to buttons', 'লেখা থেকে বোতাম'], type: 'range', min: 0, max: 40, value: 5, unit: ['px', 'px'] },
                    { id: 'between', label: ['Card to card', 'Card থেকে card'], type: 'range', min: 0, max: 48, value: 6, unit: ['px', 'px'] },
                    { id: 'btn', label: ['Button height', 'বোতামের উচ্চতা'], type: 'range', min: 20, max: 64, value: 26, unit: ['px', 'px'] },
                    { id: 'title', label: ['Name size', 'নামের আকার'], type: 'range', min: 10, max: 26, value: 14, unit: ['px', 'px'] },
                    { id: 'meta', label: ['Time size', 'সময়ের আকার'], type: 'range', min: 9, max: 20, value: 14, unit: ['px', 'px'] },
                    { id: 'phone', label: ['Phone width', 'Phone কত চওড়া'], type: 'select', value: '400', options: [{ id: '400', text: ['400 px, large', '400 px, বড়'] }, { id: '320', text: ['320 px, small', '320 px, ছোট'] }] },
                    { id: 'real', label: ['Use the longest real name', 'সবচেয়ে লম্বা আসল নাম দিন'], type: 'check', value: false },
                    { id: 'wrap', label: ['Let the name continue on a new line', 'নাম পরের লাইনে যেতে দিন'], type: 'check', value: false },
                    { id: 'grid', label: ['Show the 8 px grid', '৮ px-এর ছক দেখান'], type: 'check', value: false }],
                view(v, pick) {
                    const lang = pick(['0', '1']) === '1' ? 1 : 0, t = ticket(v, lang), W = t.W, top = 92, H = top + 2 * t.H + v.between + 28, gap = 8, bw = (t.inner - gap) / 2;
                    const card = (y, price, time) => { const x = v.edge + v.pad, tx = x + 40 + v.icon, ty = y + v.pad; return `<rect x="${v.edge}" y="${y}" width="${W - 2 * v.edge}" height="${t.H}" rx="14" fill="#fff" stroke="#dfe6e2"/><rect x="${x}" y="${ty}" width="40" height="40" rx="10" fill="#dff0e8"/><g transform="translate(${x + 8} ${ty + 9})" fill="#267767"><rect width="24" height="17" rx="4"/><rect x="3" y="3" width="18" height="6" rx="1.5" fill="#fff"/><circle cx="6" cy="19" r="3"/><circle cx="18" cy="19" r="3"/></g>${t.lines.map((l, i) => `<text x="${tx}" y="${(ty + v.title * (0.95 + i * 1.3)).toFixed(1)}" font-size="${v.title}" font-weight="700" fill="#17332d">${l}</text>`).join('')}<text x="${tx}" y="${(ty + t.lines.length * v.title * 1.3 + v.near + v.meta * 0.9).toFixed(1)}" font-size="${v.meta}" fill="#5a6f69">${time}</text><text x="${W - x}" y="${(ty + 17).toFixed(1)}" font-size="17" font-weight="800" text-anchor="end" fill="#b0533c">${price}</text><rect x="${x}" y="${ty + t.head + v.rows}" width="${bw}" height="${v.btn}" rx="${Math.min(10, v.btn / 2)}" fill="#fff" stroke="#267767" stroke-width="1.5"/><text x="${x + bw / 2}" y="${ty + t.head + v.rows + v.btn / 2 + 5}" font-size="14" font-weight="600" text-anchor="middle" fill="#267767">${pick(['Seats', 'সিট'])}</text><rect x="${x + bw + gap}" y="${ty + t.head + v.rows}" width="${bw}" height="${v.btn}" rx="${Math.min(10, v.btn / 2)}" fill="#267767"/><text x="${x + bw + gap + bw / 2}" y="${ty + t.head + v.rows + v.btn / 2 + 5}" font-size="14" font-weight="700" text-anchor="middle" fill="#fff">${pick(['Buy ticket', 'টিকিট কিনুন'])}</text>`; };
                    let grid = ''; if (v.grid) { for (let x = 0; x <= W; x += 8) grid += `M${x} 0V${H}`; for (let y = 4; y <= H; y += 8) grid += `M0 ${y}H${W}`; }
                    const screen = `<svg viewBox="-6 -6 ${W + 12} ${H + 12}" width="100%" style="display:block;max-width:${Math.round(W * 0.82)}px;margin:auto" role="img" aria-label="${pick(['Phone screen with two trips', 'Phone-এর screen, দুটি trip'])}"><defs><clipPath id="ph"><rect width="${W}" height="${H}" rx="26"/></clipPath></defs><rect x="-5" y="-5" width="${W + 10}" height="${H + 10}" rx="31" fill="#19323a"/><g clip-path="url(#ph)"><rect width="${W}" height="${H}" fill="#f2f6f3"/><rect width="${W}" height="72" fill="#16423a"/><text x="16" y="46" font-size="20" font-weight="700" fill="#fff">${pick(['Friday, 9 January', 'শুক্রবার, ৯ জানুয়ারি'])}</text>${card(top, '৳650', pick(['7:30 AM, 5 h 10 min', 'সকাল ৭:৩০, ৫ ঘণ্টা ১০ মিনিট']))}${card(top + t.H + v.between, '৳900', pick(['9:00 AM, air-conditioned', 'সকাল ৯:০০, AC বাস']))}${grid ? `<path d="${grid}" stroke="#d0342c" stroke-width=".6" opacity=".35" fill="none"/>` : ''}</g></svg>`;
                    const all = [v.edge, v.pad, v.rows, v.between], bad = all.filter(n => !on8(n) || !n).length + [v.icon, v.near].filter(n => !tight(n) || !n).length;
                    return row(col(260, screen), col(210, read(pick(['Spaces off the system', 'নিয়মের বাইরের ফাঁক']), bad, !bad) + read(pick(['Order: near, middle, far', 'ক্রম: কাছে, মাঝে, দূরে']), `${v.near} / ${v.rows} / ${v.between}`, v.near < v.rows && v.rows < v.between) + read(pick(['Button height', 'বোতামের উচ্চতা']), v.btn + ' px', v.btn >= 48) + read(pick(['Name compared with time', 'সময়ের তুলনায় নাম']), (v.title / v.meta).toFixed(2) + '×', v.title / v.meta >= 1.2) + read(pick(['The name and the price', 'নাম ও দাম']), t.over ? pick(['collide', 'ধাক্কা খাচ্ছে']) : pick(['clear', 'আলাদা আছে']), !t.over) + cap(pick(['The fares and trips are made up.', 'ভাড়া ও trip কাল্পনিক।']))));
                },
                tasks: [
                    { text: ['Put every space on the system: 8, 16, 24, 32 or more in eights, and 4 or 8 steps for the two small ones', 'প্রতিটি ফাঁক নিয়মে আনুন: ৮, ১৬, ২৪, ৩২ বা ৮-এর গুণিতক, আর ছোট দুটি ফাঁক ৪-এর গুণিতক'], hint: ['Switch on the grid. The small two are “Icon to text” and “Name to time”.', 'ছক চালু করুন। ছোট দুটি হলো “Icon থেকে লেখা” ও “নাম থেকে সময়”।'], check: v => [v.edge, v.pad, v.rows, v.between].every(n => n && on8(n)) && [v.icon, v.near].every(n => n && tight(n)) },
                    { text: ['Make space show meaning: name to time is the smallest, then text to buttons, then card to card', 'ফাঁক দিয়েই অর্থ বোঝান: নাম থেকে সময় সবচেয়ে কম, তারপর লেখা থেকে বোতাম, তারপর card থেকে card'], hint: ['4, 16 and 24 is one good set.', '৪, ১৬ ও ২৪ ভালো একটি সেট।'], check: v => v.near > 0 && v.near < v.rows && v.rows < v.between && v.near <= 8 },
                    { text: ['Make the buttons easy to hit: 48 px or more', 'বোতাম সহজে ছোঁয়ার মতো করুন: ৪৮ px বা বেশি'], hint: ['People book on a moving bus, with one thumb.', 'মানুষ চলন্ত বাসে, এক বুড়ো আঙুলে টিকিট কাটেন।'], check: v => v.btn >= 48 && v.btn <= 60 },
                    { text: ['Let the name lead: at least 1.2 times the time, which stays 13 px or more', 'নামকে এগিয়ে রাখুন: সময়ের অন্তত ১.২ গুণ, আর সময় ১৩ px-এর কম নয়'], hint: ['Raise the name a little before you shrink the time.', 'সময় ছোট করার আগে নাম একটু বাড়ান।'], check: v => v.title / v.meta >= 1.2 && v.meta >= 13 },
                    { text: ['Now the honest test: the smallest phone and the longest name, with nothing colliding', 'এবার আসল পরীক্ষা: সবচেয়ে ছোট phone, সবচেয়ে লম্বা নাম, তবু কিছুই ধাক্কা খাবে না'], hint: ['Cutting a place name with “…” can send someone to the wrong terminal. Let it wrap.', 'জায়গার নাম “…” দিয়ে কাটলে কেউ ভুল terminal-এ চলে যেতে পারেন। পরের লাইনে যেতে দিন।'], check: v => v.phone === '320' && v.real && v.wrap && !ticket(v, 0).over && !ticket(v, 1).over }],
                solution: { edge: 8, pad: 16, icon: 12, near: 4, rows: 16, between: 24, btn: 48, title: 17, meta: 13, phone: '320', real: true, wrap: true, grid: true },
                after: ['In Figma this is auto layout: you set the same six numbers once, and every ticket follows. Save them as variables, and developers can use the same names in code.', 'Figma-তে এটাই auto layout: ছয়টি সংখ্যা একবার বসান, সব টিকিট মেনে চলে। Variable হিসেবে রাখলে developer-রাও code-এ একই নাম ব্যবহার করতে পারেন।'] },
        { id: 'clinic-form', type: 'web', minutes: 15, width: 390, title: ['Repair a clinic booking form', 'ক্লিনিকের booking form ঠিক করা'],
                goal: ['People keep leaving this made-up clinic’s booking form. Change the HTML and the three settings in the script. You need no other JavaScript.', 'কাল্পনিক এই ক্লিনিকের booking form থেকে মানুষ বারবার চলে যাচ্ছেন। HTML আর script-এর তিনটি setting বদলান। এর বাইরে JavaScript লাগবে না।'],
                learn: ['Every field needs a label that stays, enough height for a thumb, the right phone keyboard and an error that helps. And the best field is the one you removed.', 'প্রতিটি ঘরে লাগে স্থায়ী label, বুড়ো আঙুলের মতো উচ্চতা, ঠিক keyboard আর সাহায্য করে এমন error। আর সবচেয়ে ভালো ঘর সেটি, যেটি বাদ দিয়েছেন।'],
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
                    { text: ['Remove the three fields the clinic never uses. Keep name, phone and day', 'ক্লিনিক কখনো কাজে লাগায় না এমন তিনটি ঘর বাদ দিন। নাম, phone ও দিন রাখুন'], hint: ['Father’s name, fax and religion do not help anyone book a visit.', 'বাবার নাম, fax ও ধর্ম দিয়ে booking-এর কোনো কাজ হয় না।'], check: doc => { const ids = [...doc.querySelectorAll('form input')].filter(i => i.offsetHeight > 0).map(i => i.id).sort().join(); return ids === 'day,name,phone'; } },
                    { text: ['Give each field a visible label tied to it', 'প্রতিটি ঘরে চোখে পড়ে এমন, ঘরের সঙ্গে যুক্ত label দিন'], hint: ['<label for="name">Patient’s name</label> above the input with id="name".', 'id="name" ঘরের ওপরে <label for="name">Patient’s name</label>।'], check: doc => { const all = [...doc.querySelectorAll('form input')].filter(i => i.offsetHeight > 0); return all.length > 0 && all.every(i => i.labels && [...i.labels].some(l => l.textContent.trim().length > 2 && l.offsetHeight > 8)); } },
                    { text: ['Make fields and button at least 44 px high, with 16 px text', 'ঘর ও বোতাম অন্তত ৪৪ px উঁচু করুন, লেখা ১৬ px'], hint: ['Change height and font-size in the input and button rules. Some phones zoom in when input text is under 16 px.', 'input ও button-এর নিয়মে height ও font-size বদলান। ১৬ px-এর কম হলে কিছু phone নিজে থেকে zoom করে।'], check: (doc, win) => [...doc.querySelectorAll('form input, form button')].filter(e => e.offsetWidth > 0).every(e => e.getBoundingClientRect().height >= 44 && parseFloat(win.getComputedStyle(e).fontSize) >= 16) },
                    { text: ['Open the right keyboard: a number pad for the phone, a calendar for the day, and let the phone fill in the name', 'ঠিক keyboard খুলুন: phone-এ সংখ্যার pad, দিনে calendar, আর নাম phone নিজে বসাক'], hint: ['type="tel", type="date" and autocomplete="name".', 'type="tel", type="date" ও autocomplete="name"।'], check: doc => doc.getElementById('phone').type === 'tel' && doc.getElementById('day').type === 'date' && doc.getElementById('name').autocomplete === 'name' },
                    { text: ['Make a wrong phone number easy to fix: a clear message beside the field, with nothing erased', 'ভুল phone নম্বর সহজে ঠিক করার ব্যবস্থা করুন: ঘরের পাশে স্পষ্ট বার্তা, কিছুই মুছবে না'], hint: ['Change the three settings: a message with an example, SHOW_IN = \'phone-error\', CLEAR_FORM = false.', 'তিনটি setting বদলান: উদাহরণসহ বার্তা, SHOW_IN = \'phone-error\', CLEAR_FORM = false।'], check: doc => { const n = doc.getElementById('name'), p = doc.getElementById('phone'), box = doc.getElementById('phone-error'); n.value = 'Rafi'; p.value = '12345'; doc.querySelector('form button').click(); const msg = box.textContent; const ok = /11|01/.test(msg) && msg.length > 15 && !/invalid input|422/i.test(msg) && n.value === 'Rafi' && p.value === '12345'; return ok; } }],
                after: ['After your check the form shows the message, so you can judge it with your own eyes. Real numbers are often typed with spaces or +880. A kind form accepts them and cleans them itself.', 'যাচাইয়ের পর form-এ বার্তাটি দেখা যায়, নিজের চোখেই বিচার করুন। আসলে মানুষ নম্বরে ফাঁক বা +880 দেন। ভালো form তা মেনে নিয়ে নিজেই ঠিক করে নেয়।'] },
        { id: 'honest-offer', type: 'web', minutes: 13, width: 390, title: ['Turn a trick into an honest offer', 'ফাঁদকে সৎ প্রস্তাবে বদলান'],
                goal: ['The boss of a made-up video app copied this screen from a rival. It gets sign-ups, and then angry calls. Rebuild it so that a tired person at midnight still understands the deal.', 'কাল্পনিক একটি video অ্যাপের বস প্রতিদ্বন্দ্বীর screen নকল করেছেন। Sign-up আসে, তারপর আসে রাগী ফোন। এমনভাবে বদলান যেন রাত ১২টায় ক্লান্ত মানুষও শর্তটা বোঝেন।'],
                learn: ['Ask of every element: would the user be upset if they noticed this tomorrow? If yes, it is a trick.', 'প্রতিটি অংশ নিয়ে ভাবুন: ব্যবহারকারী কাল এটা খেয়াল করলে কি রাগ করবেন? উত্তর হ্যাঁ হলে এটি একটি ফাঁদ।'],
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
                    { text: ['Do not choose for the user: leave the extra pack unticked', 'ব্যবহারকারীর হয়ে বাছবেন না: বাড়তি pack-এর টিক তুলে দিন'], hint: ['Remove the word checked. Keep the offer itself.', 'checked শব্দটি মুছুন। প্রস্তাবটি থাকুক।'], check: doc => { const c = doc.getElementById('extra'); return Boolean(c) && !c.checked && !c.defaultChecked; } },
                    { text: ['Remove the pressure that is not true. The offer has no time limit', 'মিথ্যা চাপ সরান। প্রস্তাবের আসলে কোনো সময়সীমা নেই'], hint: ['Delete the whole timer line.', 'Timer-এর পুরো লাইনটি মুছুন।'], check: doc => !doc.getElementById('timer') && !/04:59|only .* left|hurry/i.test(doc.body.innerText) },
                    { text: ['Show the price after the free week above the button, at 14 px or more, dark enough to read (4.5)', 'বিনা মূল্যের সপ্তাহের পরের দাম বোতামের ওপরে দেখান, ১৪ px বা বেশি, পড়ার মতো গাঢ় (৪.৫)'], hint: ['Move the #price line up, and change its font-size and color.', '#price লাইনটি ওপরে নিন, font-size ও color বদলান।'], check: (doc, win) => { const p = doc.getElementById('price'), s = win.getComputedStyle(p), rgb = s.color.match(/[\d.]+/g).slice(0, 3).map(Number).map(c => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }), l = 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]; return /299/.test(p.textContent) && parseFloat(s.fontSize) >= 14 && 1.05 / (l + 0.05) >= 4.5 && p.getBoundingClientRect().bottom <= doc.getElementById('accept').getBoundingClientRect().top; } },
                    { text: ['Make “no” as easy as “yes”: the same height and text size, in neutral words', '“না” বলাকে “হ্যাঁ”-র মতো সহজ করুন: একই উচ্চতা ও লেখার আকার, নিরপেক্ষ ভাষা'], hint: ['“Not now” is enough. The two buttons may differ in colour, not in size.', '“Not now” যথেষ্ট। দুই বোতামের রং আলাদা হতে পারে, আকার নয়।'], check: (doc, win) => { const a = doc.getElementById('accept'), d = doc.getElementById('decline'), fs = e => parseFloat(win.getComputedStyle(e).fontSize), text = d.textContent.trim(); return d.getBoundingClientRect().height >= a.getBoundingClientRect().height - 1 && fs(d) >= fs(a) - 1 && text.split(/\s+/).length <= 4 && /\b(no|not|skip|later|decline)\b/i.test(text) && !/hate|bad|miss|poor|stupid/i.test(text); } },
                    { text: ['Leaving must be as easy as joining. Say how to cancel inside the app, at 14 px or more', 'ছাড়া যেন যোগ দেওয়ার মতোই সহজ হয়। অ্যাপের ভেতরেই কীভাবে বন্ধ করা যায় লিখুন, ১৪ px বা বেশি'], hint: ['For example: Cancel any time in Settings. Promise it only if it is true, so plan that screen too.', 'যেমন: Cancel any time in Settings। সত্যি হলেই লিখবেন, তাই সেই screen-ও পরিকল্পনা করুন।'], check: (doc, win) => { const c = doc.getElementById('cancel'), s = win.getComputedStyle(c); return /cancel/i.test(c.textContent) && /(settings|account|app|profile)/i.test(c.textContent) && !/letter/i.test(c.textContent) && parseFloat(s.fontSize) >= 14 && c.offsetHeight > 0; } }],
                after: ['The names of what you removed: preselection, false urgency, hidden costs, confirmshaming and hard to cancel. When a boss asks for one, show the cost: refunds, bad reviews and lost trust.', 'যা সরালেন তার নাম: preselection, false urgency, hidden costs, confirmshaming ও hard to cancel। বস এমন কিছু চাইলে খরচটা দেখান: টাকা ফেরত, খারাপ review আর হারানো বিশ্বাস।'] },
        { id: 'thumb-reach', type: 'studio', minutes: 20, title: ['Put the right button under the thumb', 'ঠিক button আঙুলের নিচে রাখুন'],
 goal: ['Riders of a made-up bus app hold the phone in one hand. “Show ticket” takes too long, and “Cancel ticket” is hit by mistake. Move and size the buttons.', 'কাল্পনিক bus app-এর যাত্রীরা এক হাতে ফোন ধরেন। “টিকিট দেখান” চাপতে সময় লাগে, আর ভুলে “টিকিট বাতিল” চাপা পড়ে। Button দুটির জায়গা ও মাপ ঠিক করুন।'],
 learn: ['Fitts’s law: a target is faster when it is near and large. Time grows with log2(distance ÷ size + 1). For dangerous actions use the same law the other way round: far, and well apart.', 'Fitts-এর নিয়ম: লক্ষ্য কাছে ও বড় হলে দ্রুত পৌঁছানো যায়। সময় বাড়ে log2(দূরত্ব ÷ মাপ + ১) ধরে। বিপজ্জনক কাজে একই নিয়ম উল্টো করে ব্যবহার করুন: দূরে আর আলাদা করে।'],
 after: ['The main action is near the thumb, the dangerous one is out of the way and still reachable. The times are from a simple practice formula; a test with real riders decides.', 'মূল কাজ আঙুলের কাছে, বিপজ্জনকটি দূরে, তবু পাওয়া যায়। সময়গুলো সহজ অনুশীলনের সূত্রের, আসল যাত্রীদের test-ই শেষ কথা।'],
 controls: [{ id: 'y', type: 'range', label: ['“Show ticket”: place from the top', '“টিকিট দেখান”: ওপর থেকে জায়গা'], min: 60, max: 600, step: 10, value: 80, unit: ['px', 'px'] }, { id: 'h', type: 'range', label: ['“Show ticket”: height', '“টিকিট দেখান”: উচ্চতা'], min: 20, max: 90, step: 2, value: 24, unit: ['px', 'px'] }, { id: 'c', type: 'range', label: ['“Cancel ticket”: place from the top', '“টিকিট বাতিল”: ওপর থেকে জায়গা'], min: 60, max: 600, step: 10, value: 110, unit: ['px', 'px'] }, { id: 'ch', type: 'range', label: ['“Cancel ticket”: height', '“টিকিট বাতিল”: উচ্চতা'], min: 20, max: 90, step: 2, value: 24, unit: ['px', 'px'] }],
 ...(() => {
  const thumb = { x: 250, y: 520 }, dist = (y, h) => Math.max(0, Math.hypot(180 - thumb.x, y + h / 2 - thumb.y)), time = (y, h) => 0.2 + 0.13 * Math.log2(dist(y, h) / h + 1);
  const gap = v => v.y < v.c ? v.c - v.y - v.h : v.y - v.c - v.ch, inside = v => v.y + v.h <= 630 && v.c + v.ch <= 630;
  return { view: (v, pick) => '<div style="display:flex;flex-wrap:wrap;gap:20px"><svg viewBox="0 0 360 660" style="flex:1 1 210px;max-width:260px" role="img" aria-label="' + pick(['Phone with two buttons and the reach of the thumb', 'দুটি button ও বুড়ো আঙুলের নাগালসহ ফোন']) + '"><rect x="3" y="3" width="354" height="654" rx="34" fill="var(--surface)" stroke="var(--ink)" stroke-width="5"/><clipPath id="ph"><rect x="6" y="6" width="348" height="648" rx="31"/></clipPath><g clip-path="url(#ph)"><circle cx="250" cy="520" r="330" fill="#f2c94c" opacity=".18"/><circle cx="250" cy="520" r="200" fill="#27ae60" opacity=".22"/></g><text x="24" y="42" font-size="20" font-weight="700" fill="var(--ink)">' + pick(['Mirpur to Uttara, 8:20', 'মিরপুর থেকে উত্তরা, ৮:২০']) + '</text><rect x="24" y="' + v.c + '" width="312" height="' + v.ch + '" rx="10" fill="var(--surface)" stroke="#b3261e" stroke-width="2"/><text x="180" y="' + (v.c + v.ch / 2 + 6) + '" text-anchor="middle" font-size="' + Math.min(18, v.ch * 0.6) + '" fill="#c5362d">' + pick(['Cancel ticket', 'টিকিট বাতিল']) + '</text><rect x="24" y="' + v.y + '" width="312" height="' + v.h + '" rx="10" fill="#0b6b57"/><text x="180" y="' + (v.y + v.h / 2 + 6) + '" text-anchor="middle" font-size="' + Math.min(20, v.h * 0.6) + '" font-weight="700" fill="#fff">' + pick(['Show ticket', 'টিকিট দেখান']) + '</text><circle cx="250" cy="520" r="9" fill="var(--ink)"/></svg><div style="flex:1 1 200px"><p><strong>' + pick(['Show ticket: ', 'টিকিট দেখান: ']) + time(v.y, v.h).toFixed(2) + ' s</strong></p><p>' + pick(['Cancel ticket: ', 'টিকিট বাতিল: ']) + time(v.c, v.ch).toFixed(2) + ' s</p><p>' + pick(['Space between them: ', 'দুটির মাঝে ফাঁক: ']) + Math.max(0, gap(v)) + ' px</p><p style="font-size:.85rem;color:var(--ink-soft)">' + pick(['Green: easy for the right thumb. Yellow: a stretch. The dot is where the thumb rests.', 'সবুজ: ডান বুড়ো আঙুলের সহজ নাগাল। হলুদ: টান লাগে। বিন্দুটি আঙুলের জায়গা।']) + '</p></div></div>',
  tasks: [
  { text: ['“Show ticket” takes 0.45 seconds or less', '“টিকিট দেখান” ০.৪৫ সেকেন্ড বা কমে'], hint: ['Bring it to the green circle and make it at least 48 px high.', 'সবুজ বৃত্তে আনুন, অন্তত ৪৮ px উঁচু করুন।'], check: v => time(v.y, v.h) <= 0.45 && v.h >= 48 && inside(v) },
  { text: ['“Cancel ticket” is out of easy reach: 0.6 seconds or more', '“টিকিট বাতিল” সহজ নাগালের বাইরে: ০.৬ সেকেন্ড বা বেশি'], hint: ['Do not make it tiny. Move it away.', 'ছোট করবেন না। দূরে সরান।'], check: v => time(v.c, v.ch) >= 0.6 },
  { text: ['Both can still be hit by a big thumb: 44 px or more, and at least 24 px apart', 'বড় আঙুলেও দুটিই চাপা যায়: ৪৪ px বা বেশি, মাঝে অন্তত ২৪ px'], hint: ['People with shaking hands need both the size and the space.', 'হাত কাঁপে এমন মানুষের মাপ ও ফাঁক দুটিই লাগে।'], check: v => v.h >= 44 && v.ch >= 44 && gap(v) >= 24 && inside(v) }] };
 })(), solution: { y: 480, h: 64, c: 80, ch: 44 } },
        { id: 'how-many-people', type: 'studio', minutes: 25, title: ['How many people should you test with?', 'কতজনের সঙ্গে test করবেন?'],
 goal: ['A made-up clinic app gives you money for 15 test sessions. Is it better to test 15 people once, or fewer people several times? Work it out before you spend it.', 'কাল্পনিক ক্লিনিকের app আপনাকে ১৫টি test-এর টাকা দিয়েছে। একবারে ১৫ জন, নাকি কম মানুষ নিয়ে কয়েকবার? খরচের আগে হিসাব করুন।'],
 learn: ['If a problem hits a share p of people, n people show it at least once with chance 1 − (1 − p)ⁿ. A problem that hits 31% is found by five people about 84% of the time. Rare problems need many more people, or another method. After repairs, a new round finds the problems that were hidden behind the first ones.', 'সমস্যা p ভাগ মানুষের হলে n জনে অন্তত একবার ধরা পড়ার সম্ভাবনা 1 − (1 − p)ⁿ। ৩১% মানুষের সমস্যা পাঁচজনে প্রায় ৮৪% ক্ষেত্রে ধরা পড়ে। বিরল সমস্যায় অনেক মানুষ বা অন্য পদ্ধতি লাগে। ঠিক করার পর নতুন দফায় আড়ালে থাকা সমস্যা ধরা পড়ে।'],
 after: ['Three rounds of five beat one round of fifteen for finding and repairing. For the rare but dangerous problem, use logs, support calls or a checklist. For a number such as “80% succeed” you need far more people.', 'খুঁজে ঠিক করার জন্য পনেরো জনের এক দফার চেয়ে পাঁচজনের তিন দফা ভালো। বিরল কিন্তু বিপজ্জনক সমস্যায় log, support call বা checklist নিন। “৮০% সফল”-এর মতো সংখ্যার জন্য অনেক বেশি মানুষ লাগে।'],
 controls: [{ id: 'n', type: 'range', label: ['People in one round', 'এক দফায় মানুষ'], min: 1, max: 15, step: 1, value: 15 }, { id: 'rounds', type: 'range', label: ['Rounds, with repairs between them', 'দফা, মাঝে মেরামত'], min: 1, max: 5, step: 1, value: 1 }, { id: 'rare', type: 'text', label: ['People needed to see a 5% problem with 80% chance', '৫% মানুষের সমস্যা ৮০% সম্ভাবনায় দেখতে কতজন লাগে'], value: '', max: 4 }, { id: 'plan', type: 'select', label: ['For the rare problem “wrong medicine shown”', 'বিরল সমস্যা “ভুল ওষুধ দেখানো”-র জন্য'], options: [{ id: 'hope', text: ['Hope that a tester meets it', 'আশা করব কারও সামনে আসবে'] }, { id: 'more', text: ['Add five more people', 'আরও পাঁচজন নেব'] }, { id: 'check', text: ['Test it on purpose with a script and check the logs', 'Script দিয়ে ইচ্ছা করে test করব, log দেখব'] }] }],
 ...(() => {
  const see = (p, n) => 1 - (1 - p) ** n;
  // Practice model: 60% of the problems are visible at first; the rest hide behind them and appear only after a repair round.
  const fixed = v => { let open = 12, hidden = 8, done = 0; for (let i = 0; i < v.rounds; i++) { const f = open * see(0.31, v.n), out = hidden * (f / Math.max(open, 1e-9)); done += f; open += out - f; hidden -= out; } return done; };
  return { view: (v, pick) => { const X = n => 30 + n * 29, Y = p => 180 - p * 150, curve = p => Array.from({ length: 16 }, (_, n) => X(n) + ',' + Y(see(p, n)).toFixed(1)).join(' '), used = v.n * v.rounds;
   return '<svg viewBox="0 0 500 215" style="width:100%" role="img" aria-label="' + pick(['Chance to see a problem by number of people', 'মানুষের সংখ্যা ধরে সমস্যা দেখার সম্ভাবনা']) + '"><path d="M30 20V180H470" fill="none" stroke="var(--ink-soft)"/><polyline points="' + curve(0.31) + '" fill="none" stroke="var(--accent)" stroke-width="4"/><polyline points="' + curve(0.05) + '" fill="none" stroke="#c5552d" stroke-width="4" stroke-dasharray="8 5"/><path d="M' + X(v.n) + ' 20V180" stroke="var(--ink)" stroke-dasharray="3 4"/><text x="' + X(v.n) + '" y="200" text-anchor="middle" font-size="13" fill="var(--ink)">' + v.n + '</text><text x="462" y="22" text-anchor="end" font-size="13" fill="var(--ink)">31%: ' + Math.round(see(0.31, v.n) * 100) + '%</text><text x="462" y="' + (Y(see(0.05, 15)) + 24) + '" text-anchor="end" font-size="13" fill="var(--ink)">5%: ' + Math.round(see(0.05, v.n) * 100) + '%</text></svg><p>' + pick(['Sessions used: ', 'ব্যবহার করা test: ']) + '<strong>' + used + '</strong> / 15</p><p>' + pick(['Problems found and repaired in this practice model: ', 'এই অনুশীলনের মডেলে পাওয়া ও ঠিক করা সমস্যা: ']) + '<strong>' + fixed(v).toFixed(1) + '</strong> / 20</p>'; },
  tasks: [
  { text: ['Use at most 15 sessions, and see a 31% problem with at least 80% chance in every round', 'সর্বোচ্চ ১৫টি test, আর প্রতি দফায় ৩১% সমস্যা দেখার সম্ভাবনা অন্তত ৮০%'], hint: ['Read the thick line. Where does it pass 80%?', 'মোটা রেখাটি দেখুন। কোথায় ৮০% পেরোয়?'], check: v => v.n * v.rounds <= 15 && see(0.31, v.n) >= 0.8 },
  { text: ['Repair at least 17 of the 20 problems with that budget', 'ঐ খরচে ২০টির মধ্যে অন্তত ১৭টি সমস্যা ঠিক করুন'], hint: ['Compare one round of 15, two of 7 and three of 5.', '১৫ জনের এক দফা, ৭ জনের দুই দফা ও ৫ জনের তিন দফা মেলান।'], check: v => v.n * v.rounds <= 15 && fixed(v) >= 17 },
  { text: ['Work out how many people are needed to see a 5% problem with 80% chance', '৫% সমস্যা ৮০% সম্ভাবনায় দেখতে কতজন লাগে হিসাব করুন'], hint: ['Find the smallest n where 0.95ⁿ is 0.2 or less. A calculator helps.', 'সবচেয়ে ছোট n খুঁজুন যাতে 0.95ⁿ ০.২ বা কম হয়। Calculator নিন।'], check: v => v.rare.trim() === '32' },
  { text: ['Choose what to do about the rare, dangerous problem', 'বিরল ও বিপজ্জনক সমস্যায় কী করবেন বাছুন'], hint: ['Five more people hardly move the dashed line.', 'আরও পাঁচজনে ড্যাশ রেখা প্রায় নড়ে না।'], check: v => v.plan === 'check' }] };
 })(), solution: { n: 5, rounds: 3, rare: '32', plan: 'check' } },
        { id: 'two-themes', type: 'studio', minutes: 35, title: ['One set of names, two themes', 'এক সেট নাম, দুই theme'],
 goal: ['A made-up news app wants a dark theme. Someone simply inverted the colours: cards vanish and links are hard to read. Set the lightness of each token for both themes.', 'কাল্পনিক খবরের app dark theme চায়। কেউ রং শুধু উল্টে দিয়েছে: card মিলিয়ে যায়, link পড়া কঠিন। দুই theme-এ প্রতিটি token-এর হালকা-গাঢ় ঠিক করুন।'],
 learn: ['Contrast must hold on the surface where the text really sits. In dark themes a raised card is lighter than the page. Pure white on pure black glows, so stay a little inside the ends.', 'লেখা যে surface-এ বসে, contrast সেখানেই ঠিক থাকতে হবে। Dark theme-এ উঁচু card পাতার চেয়ে হালকা। খাঁটি কালোয় খাঁটি সাদা জ্বলে ওঠে, তাই দুই প্রান্ত থেকে একটু ভেতরে থাকুন।'],
 after: ['The screens never changed, only the values behind the names. That is why teams name tokens by job. 4.5 to 1 for text and 3 to 1 for shapes are the common accessibility limits.', 'স্ক্রিন বদলায়নি, বদলেছে নামের পেছনের মান। এ জন্যই দল কাজ ধরে token-এর নাম দেয়। লেখায় ৪.৫:১ আর আকৃতিতে ৩:১ হলো প্রচলিত accessibility সীমা।'],
 controls: [{ id: 'lp', type: 'range', label: ['Light: page', 'Light: পাতা'], min: 0, max: 100, step: 1, value: 100, unit: ['%', '%'] }, { id: 'lt', type: 'range', label: ['Light: soft text', 'Light: হালকা লেখা'], min: 0, max: 100, step: 1, value: 62, unit: ['%', '%'] }, { id: 'la', type: 'range', label: ['Light: link', 'Light: link'], min: 0, max: 100, step: 1, value: 55, unit: ['%', '%'] }, { id: 'dp', type: 'range', label: ['Dark: page', 'Dark: পাতা'], min: 0, max: 100, step: 1, value: 0, unit: ['%', '%'] }, { id: 'dc', type: 'range', label: ['Dark: card', 'Dark: card'], min: 0, max: 100, step: 1, value: 0, unit: ['%', '%'] }, { id: 'dt', type: 'range', label: ['Dark: soft text', 'Dark: হালকা লেখা'], min: 0, max: 100, step: 1, value: 38, unit: ['%', '%'] }, { id: 'da', type: 'range', label: ['Dark: link', 'Dark: link'], min: 0, max: 100, step: 1, value: 45, unit: ['%', '%'] }],
 ...(() => {
  const hex = (h, s, l) => { s /= 100; l /= 100; const a = s * Math.min(l, 1 - l); return '#' + [0, 8, 4].map(n => { const k = (n + h / 30) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); }).join(''); };
  const t = v => ({ L: { page: hex(210, 20, v.lp), card: '#ffffff', text: '#1b2430', soft: hex(210, 15, v.lt), link: hex(215, 80, v.la) }, D: { page: hex(215, 25, v.dp), card: hex(215, 22, v.dc), text: '#e8edf4', soft: hex(210, 15, v.dt), link: hex(215, 80, v.da) } });
  const C = (a, b) => LabCore.contrast(a, b), low = (x, k) => Math.min(C(x[k], x.page), C(x[k], x.card));
  const mock = (x, pick) => '<div style="flex:1 1 210px;background:' + x.page + ';padding:16px;border-radius:16px;border:1px solid var(--line)"><p style="margin:0 0 10px;color:' + x.soft + ';font-size:.85rem">' + pick(['Today, practice news', 'আজ, অনুশীলনের খবর']) + '</p><div style="background:' + x.card + ';padding:14px;border-radius:12px"><p style="margin:0 0 6px;font-weight:700;color:' + x.text + '">' + pick(['New ferry opens on Friday', 'শুক্রবার নতুন ফেরি চালু']) + '</p><p style="margin:0 0 8px;color:' + x.soft + ';font-size:.9rem">' + pick(['Two boats an hour, from six in the morning.', 'সকাল ছয়টা থেকে, ঘণ্টায় দুটি।']) + '</p><span style="color:' + x.link + ';text-decoration:underline">' + pick(['Read the timetable', 'সময়সূচি পড়ুন']) + '</span></div></div>';
  return { view: (v, pick) => { const x = t(v), r = (l, n, need) => '<tr><td>' + l + '</td><td style="text-align:right"><strong>' + (n >= need ? '✓ ' : '○ ') + n.toFixed(1) + ' : 1</strong></td></tr>';
   return '<div style="display:flex;flex-wrap:wrap;gap:14px">' + mock(x.L, pick) + mock(x.D, pick) + '</div><table style="width:100%;margin-top:14px"><tr><td colspan="2" style="color:var(--ink-soft);font-size:.85rem">' + pick(['Lowest contrast on page and card', 'পাতা ও card-এ সবচেয়ে কম contrast']) + '</td></tr>' + r(pick(['Light, soft text', 'Light, হালকা লেখা']), low(x.L, 'soft'), 4.5) + r('Light, link', low(x.L, 'link'), 4.5) + r(pick(['Dark, soft text', 'Dark, হালকা লেখা']), low(x.D, 'soft'), 4.5) + r('Dark, link', low(x.D, 'link'), 4.5) + '</table>'; },
  tasks: [
  { text: ['Light: a page slightly darker than the white card (93 to 98%), with soft text and link at 4.5 or more', 'Light: সাদা card-এর চেয়ে একটু গাঢ় পাতা (৯৩ থেকে ৯৮%), হালকা লেখা ও link ৪.৫ বা বেশি'], hint: ['Text on the page has less contrast than text on the card. Go by the lower number.', 'Card-এর চেয়ে পাতায় লেখার contrast কম। ছোট সংখ্যাটি ধরুন।'], check: v => v.lp >= 93 && v.lp <= 98 && low(t(v).L, 'soft') >= 4.5 && low(t(v).L, 'link') >= 4.5 },
  { text: ['Keep soft text soft: no more than 8 to 1 in both themes', 'হালকা লেখা হালকাই রাখুন: দুই theme-এ ৮:১-এর বেশি নয়'], hint: ['If everything is strong, nothing is.', 'সব জোরালো হলে কিছুই জোরালো নয়।'], check: v => low(t(v).L, 'soft') <= 8 && low(t(v).D, 'soft') <= 8 },
  { text: ['Dark: a page from 6 to 14%, and a card 4 to 10 points lighter', 'Dark: পাতা ৬ থেকে ১৪%, card তার চেয়ে ৪ থেকে ১০ পয়েন্ট হালকা'], hint: ['Lighter means nearer in the dark.', 'অন্ধকারে হালকা মানে কাছে।'], check: v => v.dp >= 6 && v.dp <= 14 && v.dc - v.dp >= 4 && v.dc - v.dp <= 10 },
  { text: ['Dark: soft text and link at 4.5 or more, also on the card', 'Dark: হালকা লেখা ও link ৪.৫ বা বেশি, card-এর ওপরেও'], hint: ['The lighter card makes light text weaker, so check there.', 'হালকা card-এ হালকা লেখা দুর্বল হয়, তাই সেখানেই দেখুন।'], check: v => low(t(v).D, 'soft') >= 4.5 && low(t(v).D, 'link') >= 4.5 }] };
 })(), solution: { lp: 96, lt: 40, la: 40, dp: 10, dc: 16, dt: 68, da: 70 } }
    ]
    });
}
