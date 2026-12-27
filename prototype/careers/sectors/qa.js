// Sector: software testing (QA). The programs under test are small, made up, and broken on purpose.
(() => {
// Boundary lab: the right fare rule and seven versions with one planted mistake each.
const FARE = { free: ['free', 'ফ্রি'], half: ['half', 'অর্ধেক'], full: ['full', 'পুরো'], no: ['refused', 'বাতিল'] };
const right = a => a < 0 || a > 120 ? 'no' : a <= 4 ? 'free' : a <= 17 ? 'half' : a <= 64 ? 'full' : 'half';
const PLANTED = [
    a => a === 5 ? 'free' : right(a), a => a === 18 ? 'half' : right(a), a => a === 65 ? 'full' : right(a), a => a > 120 ? 'half' : right(a),
    a => a < 0 ? 'free' : right(a), a => a === 17 ? 'full' : right(a), a => a === 4 ? 'half' : right(a)];
const ages = text => [...new Set(String(text).replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d)).split(/[\s,;]+/).filter(x => /^-?\d{1,4}$/.test(x)).map(Number))];
const caught = list => PLANTED.map(p => list.find(a => p(a) !== right(a)));
// Regression lab: risk = chance of breaking x harm. The chance depends on what changed.
const TESTS = [
    { id: 'login', name: ['Log in', 'Login'], min: 4, harm: 5, chance: { pay: 1, photo: 1 } }, { id: 'pay', name: ['Pay for an order', 'Order-এর টাকা দেওয়া'], min: 12, harm: 5, chance: { pay: 5, photo: 1 } },
    { id: 'refund', name: ['Refund', 'টাকা ফেরত'], min: 8, harm: 4, chance: { pay: 4, photo: 1 } }, { id: 'cart', name: ['Cart total', 'Cart-এ মোট দাম'], min: 6, harm: 4, chance: { pay: 3, photo: 1 } },
    { id: 'receipt', name: ['Email receipt', 'Email-এ রসিদ'], min: 5, harm: 3, chance: { pay: 3, photo: 1 } }, { id: 'search', name: ['Search', 'Search'], min: 7, harm: 3, chance: { pay: 1, photo: 1 } },
    { id: 'photo', name: ['Profile photo', 'Profile-এর ছবি'], min: 9, harm: 2, chance: { pay: 1, photo: 5 } }, { id: 'about', name: ['About page', 'About পেজ'], min: 2, harm: 1, chance: { pay: 1, photo: 1 } }];
function run(v) {
    const list = TESTS.map(t => ({ ...t, risk: t.harm * t.chance[v.change], time: v.auto === t.id ? 1 : t.min, on: v['t_' + t.id] })), on = list.filter(t => t.on), sum = (l, k) => l.reduce((a, t) => a + t[k], 0);
    return { list, time: sum(on, 'time'), risk: sum(on, 'risk'), all: sum(list, 'risk'), limit: v.change === 'pay' ? 30 : 15 };
}

SkillSectors.add({
    id: 'qa', checkedOn: '2026-12-23',
    intro: ['Learn to find the problems that hurt users, explain them so that they get fixed, and let the computer repeat the boring checks.', 'শিখুন কীভাবে ব্যবহারকারীর ক্ষতি করে এমন সমস্যা খুঁজতে হয়, এমনভাবে লিখতে হয় যাতে সেটি ঠিক করা হয়, আর একঘেয়ে পরীক্ষাগুলো কম্পিউটারকে দিয়ে করাতে হয়।'],
    jobs: ['Junior software QA (SQA) engineer, manual tester, test automation trainee, API tester, freelance crowd tester (paid by project, so income is not steady).', 'জুনিয়র software QA (SQA) engineer, manual tester, test automation trainee, API tester, freelance crowd tester (project ধরে টাকা দেয়, তাই আয় সব মাসে সমান হয় না)।'],
    start: ['Careful reading and patience. You need no code for the first two modules. Basic JavaScript helps from the fourth one.', 'লাগবে মন দিয়ে পড়ার অভ্যাস আর ধৈর্য। প্রথম দুটি মডিউলে code লাগে না। চতুর্থ মডিউল থেকে JavaScript-এর শুরুটা জানা থাকলে সুবিধা হবে।'],
    rules: [
        ['Test your own work, practice sites, or a product you were asked to test. Load tests and automatic tools on someone else’s site can harm it.', 'শুধু নিজের কাজ, অনুশীলনের সাইট, বা যে product পরীক্ষা করতে আপনাকে বলা হয়েছে, সেটিই পরীক্ষা করুন। অন্যের সাইটে load test বা automatic টুল চালালে ক্ষতি হতে পারে।'],
        ['Use made-up data. Never put real customer names, cards or passwords in a test or a bug report.', 'বানানো data ব্যবহার করুন। Test বা bug report-এ সত্যিকারের গ্রাহকের নাম, card বা password দেবেন না।']
    ],
    university: { buet: ['CSE469 Software Testing and Quality Assurance', 'CSE213 Software Engineering', 'CSE423 Fault Tolerant Systems'], du: ['CSE 4233 Software Testing and Quality Assurance', 'CSE 3101 Software Engineering', 'CSE 3103 Web Engineering and Technology'] },
    resources: {
        syllabus: { name: 'Foundation Level syllabus v4.0.1 (PDF)', by: 'ISTQB', kind: 'book', access: 'free', url: 'https://www.istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf' },
        bug101: { name: 'Bug Reporting 101', by: 'Ministry of Testing', kind: 'course', access: 'mixed', url: 'https://www.ministryoftesting.com/courses/bug-reporting-101', note: ['Some courses on this site need a paid membership. Check before you start', 'এই সাইটের কিছু course-এর জন্য টাকা দিয়ে membership নিতে হয়। শুরু করার আগে দেখে নিন'] },
        mot99: { name: '99 essential resources for software testers', by: 'Ministry of Testing', kind: 'docs', access: 'free', url: 'https://www.ministryoftesting.com/articles/99-essential-resources-to-help-software-testers', note: ['A reading list. Some links in it lead to member content', 'পড়ার মতো লেখার তালিকা। কয়েকটি link শুধু সদস্যরা খুলতে পারেন'] },
        umn: { name: 'Introduction to Software Testing', by: 'University of Minnesota, on Coursera', kind: 'course', access: 'paid', url: 'https://www.coursera.org/learn/introduction-software-testing', note: ['Financial aid may be available. Look for a preview or aid link on the page', 'Financial aid পাওয়া যেতে পারে। পেজে preview বা aid-এর link আছে কি না দেখুন'] },
        triangle: { name: 'The Triangle test exercise', by: 'Evil Tester, Alan Richardson', kind: 'lab', access: 'free', url: 'https://testpages.eviltester.com/apps/triangle/triangle-instructions/' },
        exama: { name: 'Sample exam A (PDF)', by: 'ISTQB', kind: 'docs', access: 'free', url: 'https://www.istqb.org/wp-content/uploads/sdm-uploads/ISTQB_CTFL_v4.0_Sample-Exam-A-Questions_v1.7.pdf' },
        ctfl: { name: 'Certified Tester Foundation Level', by: 'ISTQB', kind: 'cert', access: 'paid', url: 'https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0', note: ['The syllabus and sample exams are free, the real exam has a fee that differs by country and provider', 'Syllabus আর নমুনা প্রশ্ন ফ্রি। আসল পরীক্ষার ফি আছে, আর তা দেশ ও প্রতিষ্ঠান অনুযায়ী আলাদা'] },
        testpages: { name: 'Testing practice pages and apps', by: 'Evil Tester, Alan Richardson', kind: 'lab', access: 'free', url: 'https://testpages.eviltester.com/apps/' },
        sites: { name: 'Awesome sites to test on', by: 'Butch Mayhew, on GitHub', kind: 'lab', access: 'free', url: 'https://github.com/BMayhew/awesome-sites-to-test-on', note: ['A list of practice shops, forms and APIs made for testers, such as Sauce Demo and The Internet', 'Tester-দের অনুশীলনের জন্য বানানো দোকান, form আর API-এর তালিকা, যেমন Sauce Demo আর The Internet'] },
        utest: { name: 'uTest Academy', by: 'uTest', kind: 'course', access: 'account', url: 'https://help.utest.com/faq/what-is-the-utest-academy/', note: ['This help page explains the free training. Paid projects come by invitation and are not certain', 'এই help পেজে ফ্রি training-এর কথা আছে। টাকার project-এ ডাকলে তবেই যোগ দেওয়া যায়, ডাক আসবেই এমন কথা নেই'] },
        booker: { name: 'Restful Booker, an API with bugs to find', by: 'Mark Winteringham', kind: 'lab', access: 'free', url: 'https://github.com/mwinteringham/restful-booker', note: ['Runs on your own computer. Open source', 'নিজের কম্পিউটারে চলে, আর open source'] },
        postman: { name: 'Student programmes and API courses', by: 'Postman Academy', kind: 'course', access: 'account', url: 'https://academy.postman.com/page/students' },
        dojo: { name: 'Challenge: automate an API check', by: 'Ministry of Testing', kind: 'lab', access: 'free', url: 'https://ministryoftesting.com/challenges/1' },
        tau: { name: 'Introduction to Playwright', by: 'Test Automation University', kind: 'course', access: 'account', url: 'https://testautomationu.applitools.com/playwright-intro/' },
        locators: { name: 'Locators', by: 'Playwright docs', kind: 'docs', access: 'free', url: 'https://playwright.dev/docs/locators' },
        cypress: { name: 'Best practices', by: 'Cypress docs', kind: 'docs', access: 'free', url: 'https://docs.cypress.io/app/core-concepts/best-practices' },
        selenium: { name: 'Encouraged behaviours', by: 'Selenium docs', kind: 'docs', access: 'free', url: 'https://selenium.dev/documentation/test_practices/encouraged/' },
        rwa: { name: 'Real World App, a payment app with tests', by: 'Cypress, on GitHub', kind: 'lab', access: 'free', url: 'https://github.com/cypress-io/cypress-realworld-app', note: ['Read the tests of a full app, then run them on your computer', 'আসল একটি অ্যাপের test পড়ুন, তারপর নিজের কম্পিউটারে চালিয়ে দেখুন'] },
        ci: { name: 'Continuous integration', by: 'Playwright docs', kind: 'docs', access: 'free', url: 'https://playwright.dev/docs/ci' },
        k6: { name: 'k6 performance testing fundamentals', by: 'Grafana Labs', kind: 'course', access: 'free', url: 'https://grafana.com/docs/learning-hub/k6-performance-testing/01-intro/01-course-overview/', note: ['Send load only to your own app or a site that allows it', 'Load শুধু নিজের অ্যাপে পাঠান, বা এমন সাইটে যেখানে আপনার অনুমতি আছে'] }
    },
    modules: [
        { id: 'tester-mind', level: 1, title: ['Think like a tester, write like a helper', 'Tester-এর মতো ভাবুন, আর লিখুন এমনভাবে যাতে অন্যের কাজে লাগে'],
            why: ['A bug that nobody can repeat does not get fixed. Good reports are how a junior tester earns trust.', 'যে bug কেউ আবার ঘটাতে পারেন না, সেটি ঠিকও হয় না। ভালো report লিখেই একজন নতুন tester সবার ভরসা পান।'],
            plan: [
                { days: 3, text: ['Read the free syllabus chapters on basics and test levels. Test a calculator, a kettle and a login page on paper.', 'ফ্রি syllabus থেকে testing-এর শুরুটা আর test level পড়ুন। তারপর কাগজে লিখে একটি calculator, একটি কেটলি আর একটি login পেজ test করুন।'] },
                { days: 3, text: ['Write 15 bug reports on practice sites. Swap with a friend, who must repeat each bug from your words alone.', 'অনুশীলনের সাইট থেকে ১৫টি bug report লিখুন। একজন বন্ধুকে দিন। তিনি শুধু আপনার লেখা পড়ে bug-গুলো আবার ঘটানোর চেষ্টা করবেন।'] },
                { days: 2, text: ['Do the lab. Practise making a bug small: remove one condition at a time until only the needed ones remain.', 'ল্যাবটি করুন। তারপর bug ছোট করার অনুশীলন করুন: একটি একটি করে শর্ত বাদ দিন, যতক্ষণ না শুধু দরকারিগুলো থাকে।'] }],
            build: ['A folder of ten bug reports that a developer calls complete, with steps, data, result and picture.', 'দশটি bug report, যা পড়ে developer বলেন আর কিছু জিজ্ঞেস করার নেই। তাতে ধাপ, data, ফল আর ছবি আছে।'],
            done: [
                ['Repeat a bug on demand', 'যখন ইচ্ছা bug-টি আবার ঘটাতে পারেন'],
                ['Report facts, not anger', 'রাগ নয়, যা দেখেছেন তা-ই লেখেন'],
                ['Explain what tests can never prove', 'Test দিয়ে কোন জিনিসটি কখনো প্রমাণ করা যায় না, বলতে পারেন']],
            concepts: [
                { name: ['What testing can show', 'Test কী দেখাতে পারে'], text: ['Testing can show that bugs exist. It can never prove that none are left, so you choose where to look.', 'Test দেখাতে পারে যে bug আছে। কিন্তু একটিও bug নেই, তা কখনো প্রমাণ করতে পারে না। তাই কোথায় খুঁজবেন, তা বেছে নিতে হয়।'] },
                { name: ['Error, defect, failure', 'Error, defect, failure'], text: ['A person makes an error, the code gets a defect, and the user sees a failure.', 'মানুষ ভুল করেন (error), তাতে code-এ ত্রুটি ঢোকে (defect), আর ব্যবহারকারী সমস্যায় পড়েন (failure)।'] },
                { name: ['Test levels', 'Test-এর স্তর'], text: ['One function, parts together, the whole system, then acceptance by the users. The earlier a bug is found, the cheaper it is.', 'আগে একটি function, তারপর কয়েকটি অংশ একসঙ্গে, তারপর পুরো system, আর শেষে ব্যবহারকারী দেখে মেনে নেন। Bug যত আগে ধরা পড়ে, ঠিক করতে তত কম খরচ হয়।'] },
                { name: ['The bug report', 'Bug report'], text: ['A clear title, where it happened, numbered steps, what you expected, what you got, and proof.', 'পরিষ্কার একটি শিরোনাম, কোথায় ঘটেছে, একে একে ধাপগুলো, কী হওয়ার কথা ছিল, কী হলো, আর তার প্রমাণ।'] }],
            labs: ['shrink-the-bug'],
            practice: [{ key: 'syllabus', do: ['Read chapter 1. It gives testers a shared set of words.', 'অধ্যায় ১ পড়ুন। Tester-রা যে শব্দগুলো ব্যবহার করেন, সেগুলো এখানেই আছে।'] }, { key: 'mot99', do: ['Pick three articles for beginners and take notes.', 'নতুনদের জন্য লেখা তিনটি article বেছে নিন, আর পড়তে পড়তে নোট নিন।'] }, { key: 'bug101', do: ['Learn the parts of a report in more depth.', 'Report-এর প্রতিটি অংশ আরও ভালো করে শিখুন।'] }, { key: 'umn', do: ['A university course, if you want the theory with a teacher.', 'শিক্ষকের কাছ থেকে theory শিখতে চাইলে বিশ্ববিদ্যালয়ের এই course-টি নিতে পারেন।'] }] },
        { id: 'test-design', level: 1, title: ['Choose few tests that find much', 'Test কম, bug বেশি'],
            why: ['You cannot try every input. Test design picks the few that are most likely to fail.', 'সব input দিয়ে চেষ্টা করা যায় না। তাই test design দিয়ে সেই কয়টি বেছে নিতে হয়, যেগুলোতে ভাঙার সম্ভাবনা বেশি।'],
            plan: [
                { days: 3, text: ['Partitions and boundaries for ten forms: age, date, phone, amount, file size, text in Bangla.', 'দশটি form-এর partition আর boundary বের করুন: বয়স, তারিখ, ফোন, টাকা, file-এর আকার আর বাংলা লেখা।'] },
                { days: 2, text: ['Do the lab. Then decision tables and state diagrams: a discount rule and an order from cart to return.', 'ল্যাবটি করুন। তারপর decision table আর state diagram বানান: একটি ছাড়ের নিয়ম নিয়ে, আরেকটি order-এর পথ নিয়ে, cart থেকে ফেরত পর্যন্ত।'] },
                { days: 4, text: ['Pairwise testing and coverage. Write 60 test cases for one shop, then cut them to 25 without losing a risk.', 'Pairwise testing আর coverage শিখুন। একটি দোকানের জন্য ৬০টি test case লিখুন, তারপর কোনো ঝুঁকি বাদ না দিয়ে ২৫টিতে নামান।'] }],
            build: ['A test design for one checkout: tables, diagram, 25 cases, and the risk each one covers.', 'একটি checkout-এর test design: টেবিল, diagram, ২৫টি case, আর কোন case কোন ঝুঁকি দেখে।'],
            done: [
                ['Name the edges of any input in a minute', 'যেকোনো input-এর সীমা এক মিনিটে বলতে পারেন'],
                ['Explain why this test and not another', 'কেন এই test নিলেন আর অন্যটি নিলেন না, বলতে পারেন'],
                ['Find a rule that the requirement forgot', 'Requirement-এ কোন নিয়ম লেখা হয়নি, খুঁজে বের করতে পারেন']],
            concepts: [
                { name: ['Equivalence partitions', 'Equivalence partition'], text: ['Groups of input that the program should treat the same way. One value from each group is a start.', 'এমন কতগুলো input, যেগুলো নিয়ে program একই কাজ করার কথা। প্রতিটি দল থেকে একটি মান নিয়ে শুরু করুন।'] },
                { name: ['Boundary values', 'Boundary value'], text: ['Bugs love the edges, because < and <= are easy to mix up. Test the last value of one group and the first of the next.', 'Bug লুকিয়ে থাকে কিনারায়, কারণ < আর <= গুলিয়ে ফেলা সহজ। এক দলের শেষ মান আর পরের দলের প্রথম মান, দুটিই দেখুন।'] },
                { name: ['Decision table', 'Decision table'], text: ['When rules combine, such as student and weekend, write every combination in a table.', 'একসঙ্গে কয়েকটি নিয়ম খাটলে, যেমন শিক্ষার্থী আবার ছুটির দিন, প্রতিটি মিলন একটি টেবিলে লিখুন।'] },
                { name: ['State changes', 'এক অবস্থা থেকে আরেক অবস্থা'], text: ['An order goes from paid to sent to returned. Try the moves that should be impossible.', 'Order paid থেকে যায় sent-এ, তারপর returned-এ। যে বদল হওয়ারই কথা নয়, সেগুলোও চেষ্টা করে দেখুন।'] },
                { name: ['Coverage', 'Coverage'], text: ['It says which code ran during tests. It does not say whether anyone checked the result.', 'Test-এর সময় কোন কোন code চলেছে, coverage তা বলে। ফল কেউ মিলিয়ে দেখেছেন কি না, তা বলে না।'] }],
            labs: ['boundary-hunt'],
            practice: [{ key: 'triangle', do: ['Write your test list on paper before you open the app.', 'অ্যাপ খোলার আগে কাগজে লিখে ফেলুন কী কী test করবেন।'] }, { key: 'exama', do: ['Answer the test design questions and check the reasons.', 'Test design-এর প্রশ্নগুলোর উত্তর দিন, তারপর কারণগুলো মিলিয়ে দেখুন।'] }, { key: 'ctfl', do: ['Consider the exam if the jobs you want ask for ISTQB.', 'আপনি যে চাকরি চান, তাতে ISTQB চাইলে তবেই এই পরীক্ষার কথা ভাবুন।'] }] },
        { id: 'explore', level: 1, title: ['Explore a product and judge what matters', 'ঘুরে ঘুরে bug খোঁজা, আর কোনটি কত জরুরি তা বোঝা'],
            why: ['Many surprising bugs are outside the script. A curious hour finds them, and a fair ranking gets the right ones fixed.', 'অনেক অদ্ভুত bug লেখা ধাপের মধ্যে পড়ে না। এক ঘণ্টা কৌতূহল নিয়ে ঘুরলে সেগুলো পাওয়া যায়। আর কোনটি জরুরি তা ঠিকমতো বুঝলে সেটিই আগে ঠিক হয়।'],
            plan: [
                { days: 3, text: ['Six exploratory sessions of 60 minutes with a mission, notes and a summary. Use a different attack list each time.', '৬০ মিনিট করে ছয়টি exploratory session করুন। প্রতিটির একটি লক্ষ্য, নোট আর সারাংশ থাকবে। প্রতিবার আলাদা কৌশলের তালিকা নিন।'] },
                { days: 2, text: ['Do the lab. Judge 20 real public bugs from an open project and compare with the team’s own label.', 'ল্যাবটি করুন। তারপর একটি open project থেকে ২০টি আসল bug নিন, কোনটি কত জরুরি ঠিক করুন, আর তাঁদের team-এর দেওয়া label-এর সঙ্গে মেলান।'] },
                { days: 3, text: ['Accessibility and phones: keyboard, contrast, zoom, slow network, rotation, low battery.', 'Accessibility আর ফোনে test করুন: keyboard, contrast, zoom, ধীর network, ফোন ঘোরানো আর কম battery।'] }],
            build: ['A one-page quality report on a practice shop: what is good, the five worst risks, what was not tested.', 'অনুশীলনের একটি দোকান নিয়ে এক পেজের report: কী ভালো, সবচেয়ে বড় পাঁচটি ঝুঁকি কী, আর কী কী test করা হয়নি।'],
            done: [
                ['Explore with a plan and still be surprised', 'পরিকল্পনা নিয়ে খুঁজলেও অজানা কিছু পেয়ে যান'],
                ['Defend a severity with the user’s loss', 'ব্যবহারকারীর কী ক্ষতি হয় তা দেখিয়ে severity বোঝাতে পারেন'],
                ['Test with the keyboard only', 'শুধু keyboard দিয়ে test করতে পারেন']],
            concepts: [
                { name: ['Exploratory session', 'Exploratory session'], text: ['Choose one goal and a time, for example “break the checkout in 45 minutes”, and write notes while you test.', 'একটি লক্ষ্য আর একটি সময় ঠিক করে নিন, যেমন “৪৫ মিনিটে checkout ভাঙব”। Test করতে করতেই নোট লিখুন।'] },
                { name: ['Useful attacks', 'কাজে লাগে এমন কৌশল'], text: ['Empty, very long, Bangla text, emoji, back button, double click, slow network, small screen.', 'ফাঁকা ঘর, খুব লম্বা লেখা, বাংলা, emoji, back বোতাম, double click, ধীর network, ছোট screen।'] },
                { name: ['Severity', 'Severity'], text: ['How much damage the failure does to the user or the system.', 'সমস্যাটি ব্যবহারকারী বা system-এর কতটা ক্ষতি করে।'] },
                { name: ['Priority', 'Priority'], text: ['How soon it should be fixed. This is a business decision, so the team decides together.', 'কত তাড়াতাড়ি ঠিক করতে হবে। এটি ব্যবসার সিদ্ধান্ত, তাই team মিলে ঠিক করে।'] },
                { name: ['Access for everyone', 'সবাই যেন ব্যবহার করতে পারেন'], text: ['Use the page with only a keyboard, then at 200% zoom. Many bugs show up in five minutes.', 'শুধু keyboard দিয়ে পেজটি ব্যবহার করুন, তারপর ২০০% zoom করে। পাঁচ মিনিটেই অনেক bug পাবেন।'] }],
            labs: ['severity-priority'],
            practice: [{ key: 'testpages', do: ['Take one app, test for 30 minutes and write three reports.', 'একটি অ্যাপ নিয়ে ৩০ মিনিট ঘুরে দেখুন, তারপর তিনটি report লিখুন।'] }, { key: 'sites', do: ['Choose a practice shop from the list and test the checkout.', 'তালিকা থেকে অনুশীলনের একটি দোকান বেছে নিন, আর তার checkout test করুন।'] }, { key: 'utest', do: ['Learn how crowd testing works before you join a project.', 'কোনো project-এ যোগ দেওয়ার আগে জেনে নিন crowd testing কীভাবে চলে।'] }] },
        { id: 'api-testing', level: 2, title: ['Test the API behind the screen', 'Screen-এর পেছনের API test করুন'],
            why: ['API checks are fast and stable. They also reach rules that the screen hides.', 'API test দ্রুত চলে, আর বারবার একই ফল দেয়। Screen যে নিয়ম আড়াল করে রাখে, সেটিও এখানে ধরা যায়।'],
            plan: [
                { days: 3, text: ['Learn HTTP and one API tool. Cover one practice API: every method, wrong types, missing fields, no login.', 'HTTP আর একটি API tool শিখুন। তারপর অনুশীলনের একটি API পুরো ঘুরে দেখুন: প্রতিটি method, ভুল type, বাদ পড়া field আর login ছাড়া request।'] },
                { days: 3, text: ['Do the lab. Then find ten bugs in the training API that has bugs on purpose.', 'ল্যাবটি করুন। তারপর শেখার জন্য বানানো এমন একটি API-তে দশটি bug খুঁজুন, যেখানে ইচ্ছা করেই bug রাখা হয়েছে।'] },
                { days: 4, text: ['Learn enough JavaScript to write 30 API checks in code, with their own data and clean-up.', '৩০টি API test code-এ লিখতে যতটুকু JavaScript লাগে, ততটুকু শিখুন। Test যেন নিজের data নিজে বানায়, আর শেষে মুছে ফেলে।'] }],
            build: ['An API test suite for a practice shop that creates its own data and can run twice in a row.', 'অনুশীলনের একটি দোকানের জন্য API test suite। এটি নিজের data নিজে বানায়, আর পরপর দুবার চালালেও ঠিক থাকে।'],
            done: [
                ['Test an API from its contract alone', 'শুধু contract পড়েই একটি API test করতে পারেন'],
                ['Tell a wrong status from a wrong rule', 'Status ভুল না নিয়ম ভুল, আলাদা করতে পারেন'],
                ['Check the data, not only the reply', 'শুধু উত্তর নয়, data ঠিক আছে কি না তা-ও দেখেন']],
            concepts: [
                { name: ['The contract', 'Contract'], text: ['The documentation is the promise. Every sentence in it can become a test.', 'Documentation মানে একটি কথা দেওয়া। এর প্রতিটি বাক্য থেকেই একটি test বানানো যায়।'] },
                { name: ['Status codes', 'Status code'], text: ['201 created, 400 bad input, 401 not logged in, 404 not found, 409 clash. A wrong code misleads every app that uses the API.', '২০১ মানে তৈরি হয়েছে, ৪০০ মানে input ভুল, ৪০১ মানে login নেই, ৪০৪ মানে পাওয়া যায়নি, ৪০৯ মানে অন্য কিছুর সঙ্গে মিলছে না। Code ভুল দিলে যত অ্যাপ এই API ব্যবহার করে, সবাই ভুল বোঝে।'] },
                { name: ['Negative tests', 'উল্টো দিক থেকে test'], text: ['Send what is not allowed: missing fields, zero, text instead of a number, no key.', 'যা পাঠানোর কথা নয়, তা-ই পাঠান: ফাঁকা ঘর, শূন্য, সংখ্যার জায়গায় লেখা, বা key ছাড়া।'] },
                { name: ['State', 'আগের কাজ মনে থাকে কি না'], text: ['Create, read, change, delete, then read again. Check the data and not only the reply.', 'তৈরি করুন, পড়ুন, বদলান, মুছুন, তারপর আবার পড়ুন। শুধু উত্তর নয়, data-ও মিলিয়ে দেখুন।'] }],
            labs: ['api-bugs'],
            practice: [{ key: 'booker', do: ['Find five bugs in this API and write one report each.', 'এই API-তে পাঁচটি bug খুঁজুন, আর প্রতিটির জন্য একটি report লিখুন।'] }, { key: 'postman', do: ['Learn collections and automatic checks.', 'Collection আর automatic test শিখুন।'] }, { key: 'dojo', do: ['Write your first automated API check.', 'আপনার প্রথম automatic API test লিখুন।'] }] },
        { id: 'ui-automation', level: 2, title: ['Automate the screen without pain', 'Screen-এর automation, যা বারবার ভাঙে না'],
            why: ['Automated tests that break with every design change are soon ignored. Good locators and waits keep them alive.', 'Design একটু বদলালেই যে test ভেঙে যায়, কেউ আর তা দেখেন না। Locator ভালো হলে আর ঠিকভাবে অপেক্ষা করলে test টিকে থাকে।'],
            plan: [
                { days: 3, text: ['Playwright from its own guide: run, record, debug, trace. Do the locator lab.', 'Playwright তার নিজের guide থেকে শিখুন: চালানো, record, debug আর trace। তারপর locator-এর ল্যাবটি করুন।'] },
                { days: 4, text: ['Automate eight user journeys with clean data, waits on conditions and no sleep. Add page objects when code repeats.', 'ব্যবহারকারীর আটটি কাজ automate করুন। প্রতিবার data নতুন হোক, আর sleep না দিয়ে শর্তের জন্য অপেক্ষা করুন। একই code বারবার লাগলে page object বানান।'] },
                { days: 4, text: ['Do the flaky-test lab. Run your suite 20 times, in random order and in parallel. Fix every cause.', 'Flaky test-এর ল্যাবটি করুন। পুরো suite ২০ বার চালান, এলোমেলো ক্রমে আর একসঙ্গে কয়েকটি করে। প্রতিটি সমস্যার কারণ খুঁজে ঠিক করুন।'] }],
            build: ['A screen test suite that passes 20 of 20 runs, with a trace for each failure.', 'এমন একটি screen test suite, যা ২০ বার চালালে ২০ বারই পাস করে। কোনোটি ফেল করলে তার trace থাকে।'],
            done: [
                ['Write a locator that survives a redesign', 'Design বদলালেও কাজ করে এমন locator লিখতে পারেন'],
                ['Never use a fixed sleep', 'সেকেন্ড বেঁধে দেওয়া sleep কখনো ব্যবহার করেন না'],
                ['Decide what not to automate', 'কোনটি automate করা ঠিক হবে না, বলতে পারেন']],
            concepts: [
                { name: ['Locator', 'Locator'], text: ['How a test finds an element. Prefer what users notice (role and name) or a test id. Avoid position and style.', 'Test যেভাবে একটি element খুঁজে পায়। ব্যবহারকারী যা দেখেন (role আর নাম) বা test id দিয়ে খুঁজুন। কত নম্বরে আছে বা কী style, তা দিয়ে খুঁজবেন না।'] },
                { name: ['Waiting', 'অপেক্ষা করা'], text: ['Wait for a result, such as “Saved” on the screen. A fixed sleep is too short today and too long tomorrow.', 'ফল আসার জন্য অপেক্ষা করুন, যেমন screen-এ “Saved” দেখা পর্যন্ত। সেকেন্ড বেঁধে দিলে আজ কম পড়বে, কাল বেশি হবে।'] },
                { name: ['Independent tests', 'একে অন্যের ওপর নির্ভর করে না এমন test'], text: ['Each test makes its own data and can run alone, in any order.', 'প্রতিটি test নিজের data নিজে বানায়। তাই একা চালালেও চলে, যেকোনো ক্রমে চালালেও চলে।'] },
                { name: ['Page object', 'Page object'], text: ['Keep the locators of one page in one place, so a change needs one repair.', 'একটি পেজের সব locator এক জায়গায় রাখুন। তাহলে কিছু বদলালে এক জায়গায় ঠিক করলেই হয়।'] },
                { name: ['Flaky test', 'Flaky test'], text: ['It passes and fails without any change in the code. Find the cause. Running it again only hides it.', 'Code একই, তবু কখনো পাস, কখনো ফেল। কারণটা খুঁজে বের করুন। আবার চালালে সমস্যাটি শুধু চাপা পড়ে।'] }],
            labs: ['strong-locators', 'flaky-finder'],
            practice: [{ key: 'locators', do: ['Read the recommended order of locators.', 'কোন locator আগে নেওয়া উচিত, পড়ুন।'] }, { key: 'tau', do: ['Follow the course and automate one login.', 'Course দেখে একটি login automate করুন।'] }, { key: 'cypress', do: ['Compare its advice on selecting elements.', 'Element কীভাবে বাছতে বলা হয়েছে, দুটি পরামর্শ মিলিয়ে দেখুন।'] }, { key: 'selenium', do: ['Useful if a job asks for Selenium.', 'চাকরিতে Selenium চাইলে এটি কাজে লাগবে।'] }, { key: 'rwa', do: ['See how a big test suite is arranged.', 'বড় একটি test suite কীভাবে সাজানো থাকে, দেখুন।'] }] },
        { id: 'release', level: 3, title: ['Regression, speed and release', 'Regression, গতি আর release'],
            why: ['Before a release there is never time for everything. You choose the checks and explain what was left out.', 'Release-এর আগে সবকিছু দেখার সময় থাকে না। কী কী দেখবেন তা আপনি বেছে নেবেন, আর কী বাদ গেল তা সবাইকে জানাবেন।'],
            plan: [
                { days: 3, text: ['Do the lab. Run fast tests on every push and slow ones at night. Read a failed build and name the owner.', 'ল্যাবটি করুন। দ্রুত test চলুক প্রতিবার push করলে, আর ধীরগুলো রাতে। Build ফেল করলে পড়ে বলুন এটি কার ঠিক করার কথা।'] },
                { days: 3, text: ['Write a test plan and a release note for a made-up product. Say go or no-go with reasons.', 'একটি কাল্পনিক product-এর test plan আর release note লিখুন। ছাড়া উচিত কি না বলুন, আর কেন তা-ও লিখুন।'] }],
            build: ['A CI pipeline with tests in the right order and a report page the whole team can read.', 'একটি CI pipeline, যাতে test-গুলো ঠিক ক্রমে সাজানো। সঙ্গে একটি report পেজ, যা পুরো team পড়তে পারে।'],
            done: [
                ['Choose tests for a change in ten minutes', 'কিছু বদলালে কোন কোন test লাগবে, দশ মিনিটে বেছে নিতে পারেন'],
                ['Explain a risk to a manager in one sentence', 'একজন manager-কে এক বাক্যে ঝুঁকিটি বোঝাতে পারেন'],
                ['Say no-go when the facts demand it', 'ফল ভালো না হলে release-এ না বলতে পারেন']],
            concepts: [
                { name: ['Regression', 'Regression'], text: ['Something that worked breaks because of a change elsewhere.', 'এক জায়গায় কিছু বদলানোর কারণে অন্য জায়গায় ঠিকঠাক চলা কিছু ভেঙে যাওয়া।'] },
                { name: ['Risk', 'ঝুঁকি'], text: ['Chance of breaking × harm if it breaks. Test the highest first.', 'ভাঙার সম্ভাবনা × ভাঙলে কতটা ক্ষতি। যেটির মান সবচেয়ে বেশি, সেটি আগে test করুন।'] },
                { name: ['What to automate', 'কোনটি automate করবেন'], text: ['Checks that run often, are stable and have a clear answer. Leave looks and first impressions to people.', 'যা বারবার চলে, কম বদলায় আর যার উত্তর পরিষ্কার, তা-ই automate করুন। দেখতে কেমন লাগে বা প্রথম দেখায় কী মনে হয়, তা মানুষ দেখবেন।'] },
                { name: ['CI', 'CI'], text: ['A server runs the tests after every change and tells the team within minutes.', 'কিছু বদলালেই একটি server সব test চালায়, আর কয়েক মিনিটে team-কে ফল জানিয়ে দেয়।'] },
                { name: ['Load test', 'Load test'], text: ['Raise the number of pretend users step by step. Look at the slowest 5% too, because the average hides them.', 'কাল্পনিক ব্যবহারকারীর সংখ্যা ধাপে ধাপে বাড়ান। সবচেয়ে ধীর ৫% কেও দেখুন, কারণ গড় দেখলে তাঁদের কষ্ট চোখে পড়ে না।'] }],
            labs: ['regression-pick'],
            practice: [{ key: 'ci', do: ['Make your tests run on every push to GitHub.', 'GitHub-এ প্রতিবার push করলে যেন test চলে, সেটি চালু করুন।'] }, { key: 'k6', do: ['Load test an app on your own computer and write down where it slows.', 'নিজের কম্পিউটারের একটি অ্যাপে load test চালান, আর লিখুন কোথায় এসে ধীর হয়।'] }] },
        { id: 'speed-and-attack', level: 3, title: ['Speed, security and the tester’s career', 'গতি, নিরাপত্তা আর tester-এর চাকরি'],
            why: ['A shop that is correct but slow or open to attack still fails. Testers who can measure both are hard to replace.', 'একটি দোকান ঠিকমতো চলে, কিন্তু ধীর বা নিরাপদ নয়, তাহলেও মানুষ চলে যান। যে tester দুটিই মাপতে পারেন, তাঁর মতো কাউকে সহজে পাওয়া যায় না।'],
            plan: [
                { days: 3, text: ['Learn k6 on your own local app: ramp up, hold, spike. Do the percentile lab and read your own results with it.', 'নিজের কম্পিউটারের অ্যাপে k6 শিখুন: ধীরে চাপ বাড়ান, ধরে রাখুন, আবার হঠাৎ বাড়িয়ে দেখুন। Percentile-এর ল্যাবটি করুন, তারপর নিজের ফল পড়ুন।'] },
                { days: 3, text: ['Security checks for testers on your own app or a training app: rights, input, sessions, files. Never on other people’s sites.', 'নিজের অ্যাপে বা শেখার জন্য বানানো অ্যাপে tester হিসেবে নিরাপত্তা দেখুন: কে কী করতে পারেন, input, session আর file। অন্যের সাইটে কখনো নয়।'] },
                { days: 5, text: ['Finish the final project: plan, 20 cases, five reports, ten API checks, three screen tests in CI.', 'শেষ project-টি শেষ করুন: test plan, ২০টি case, পাঁচটি report, দশটি API test, আর CI-তে তিনটি screen test।'] },
                { days: 3, text: ['Take the free sample exam of a known certificate. Practise ten interview tasks, such as “test this lift”.', 'চাকরিতে চেনে এমন certificate-এর ফ্রি নমুনা পরীক্ষা দিন। “এই lift-টি test করুন”-এর মতো দশটি interview-এর কাজ অনুশীলন করুন।'] }],
            build: ['The full sector project with a speed page and a list of ten abuse tests.', 'এই career-এর পুরো project। সঙ্গে গতি নিয়ে একটি পেজ, আর দশটি test যেখানে কেউ খারাপ উদ্দেশ্যে ব্যবহার করতে চান।'],
            done: [
                ['Read p95 and explain who suffers', 'p95 দেখে বলতে পারেন কারা কষ্ট পাচ্ছেন'],
                ['Load-test only systems you own or may test', 'Load test করেন শুধু নিজের system-এ, বা যেখানে অনুমতি আছে'],
                ['Test any object in an interview with structure', 'Interview-তে যে জিনিসই দেওয়া হোক, গুছিয়ে test করতে পারেন']],
            concepts: [
 { name: ['Percentile', 'Percentile'], text: ['p95 = 800 ms means 95 of 100 requests took 800 ms or less. An average hides the slow ones.', 'p95 = 800 ms মানে ১০০টির মধ্যে ৯৫টি request ৮০০ ms বা তার কম সময়ে শেষ হয়েছে। গড় দেখলে ধীরগুলো চোখে পড়ে না।'] },
 { name: ['Load shapes', 'নানা রকম চাপ'], text: ['Steady load finds slow code. A spike finds missing limits. A long soak finds leaks.', 'একটানা চাপ দিলে ধীর code ধরা পড়ে। হঠাৎ চাপ দিলে বোঝা যায় কোথায় সীমা দেওয়া নেই। লম্বা সময় চাপ দিলে leak ধরা পড়ে।'] },
 { name: ['Abuse case', 'খারাপ উদ্দেশ্যের গল্প'], text: ['A user story from the enemy’s side: as another customer, I want to open your invoice.', 'যিনি ক্ষতি করতে চান, তাঁর দিক থেকে লেখা user story: আমি অন্য একজন গ্রাহক, আর আমি আপনার invoice খুলতে চাই।'] }],
            labs: ['percentile-report'],
            practice: [{ key: 'k6', do: ['Write your first load test against your own local app.', 'নিজের কম্পিউটারের অ্যাপে প্রথম load test লিখুন।'] }, { key: 'exama', do: ['Try the sample questions and study each wrong answer.', 'নমুনা প্রশ্নগুলো করুন। যেগুলো ভুল হলো, সেগুলোর ব্যাখ্যা পড়ুন।'] }] }
    ],
    project: ['Choose a practice shop from the list of sites made for testers. Write a one-page test plan with the risks, 20 test cases, five good bug reports, ten API checks and three automated screen tests that run in CI. Put it on GitHub with a short note on what you did not test and why.', 'Tester-দের জন্য বানানো সাইটের তালিকা থেকে অনুশীলনের একটি দোকান বেছে নিন। এক পেজের একটি test plan লিখুন, ঝুঁকিগুলোসহ। তারপর ২০টি test case, পাঁচটি ভালো bug report, দশটি API test, আর CI-তে চলে এমন তিনটি automatic screen test লিখুন। কী test করেননি আর কেন করেননি, ছোট করে তা-ও লিখে সব GitHub-এ রাখুন।'],
    questions: [
        { q: ['A developer says “it works on my machine”. What do you do?', 'Developer বললেন “আমার কম্পিউটারে তো চলছে”। কী করবেন?'], a: ['I repeat it myself and compare the differences: version, browser, data, language, account. Then I add the exact conditions and a recording to the report. I look for the difference between the two machines and do not argue about who is right.', 'আগে নিজে আবার ঘটাব। তারপর দেখব দুই জায়গায় কী কী আলাদা: version, browser, data, ভাষা, account। যে শর্তে ঘটে সেটি আর একটি recording report-এ যোগ করব। কে ঠিক, তা নিয়ে তর্ক করব না। খুঁজব দুই কম্পিউটারে তফাত কোথায়।'] },
        { q: ['Give an example of high severity but low priority.', 'Severity বেশি কিন্তু priority কম, এমন একটি উদাহরণ দিন।'], a: ['The app crashes on a very old phone model that no active user has. The damage is total for that phone, but fixing it can wait. The team should still write the decision down.', 'একটি পুরোনো ফোনে অ্যাপ crash করে, কিন্তু সেই ফোন এখন কোনো ব্যবহারকারীর কাছেই নেই। ওই ফোনে ক্ষতি পুরোটাই, তবু পরে ঠিক করলেও চলে। তবে সিদ্ধান্তটি লিখে রাখতে হবে।'] },
        { q: ['A field accepts 1 to 100. Which values do you try?', 'একটি ঘরে ১ থেকে ১০০ পর্যন্ত লেখা যায়। কোন কোন মান দিয়ে test করবেন?'], a: ['0, 1, 100 and 101 at the edges, one value from the middle, then empty, a decimal, text, a negative number and Bangla digits. I would ask what should happen for the last ones if the document does not say.', 'কিনারায় ০, ১, ১০০ আর ১০১, সঙ্গে মাঝের একটি মান। তারপর ফাঁকা, দশমিক, লেখা, ঋণাত্মক সংখ্যা আর বাংলা অঙ্ক। শেষেরগুলোতে কী হওয়ার কথা তা document-এ লেখা না থাকলে জিজ্ঞেস করব।'] },
        { q: ['Should we automate everything?', 'সবকিছু কি automate করা উচিত?'], a: ['No. Automation repeats what we already know to check. It pays off for stable checks that run often. New features, layout and “does this feel right?” still need a person who explores.', 'না। কোন জিনিস যাচাই করতে হবে তা আগে থেকে জানা থাকলে automation সেটিই বারবার করে। যে test কম বদলায় আর ঘন ঘন চলে, তাতেই লাভ। নতুন feature, layout আর “ব্যবহার করতে ঠিক লাগছে তো?”, এসব দেখতে মানুষ লাগে।'] }
    ],
    labs: [
        { id: 'boundary-hunt', type: 'studio', sticky: true, minutes: 13, title: ['Catch seven bugs with few numbers', 'কয়েকটি সংখ্যা দিয়েই সাতটি bug ধরুন'],
            goal: ['A made-up city bus app sets the fare by age: 0 to 4 free, 5 to 17 half, 18 to 64 full, 65 to 120 half. Any other age must be refused. Seven developers each made one mistake, so there are seven broken versions. Type ages, separated by commas, and see how many versions your tests catch.', 'একটি কাল্পনিক বাসের অ্যাপ বয়স দেখে ভাড়া ঠিক করে: ০ থেকে ৪ ফ্রি, ৫ থেকে ১৭ অর্ধেক, ১৮ থেকে ৬৪ পুরো, ৬৫ থেকে ১২০ অর্ধেক। অন্য কোনো বয়স নেওয়া হয় না। সাতজন developer একটি করে ভুল করেছেন, তাই সাতটি ভাঙা version আছে। কমা দিয়ে বয়সগুলো লিখুন, আর দেখুন আপনার test কয়টি version ধরতে পারে।'],
            learn: ['Ages inside one group behave the same, so one of them speaks for all. Mistakes sit at the edges, where < was written in place of <=.', 'একই দলের সব বয়সের জন্য ফল একই, তাই ভেতর থেকে একটি নিলেই যথেষ্ট। ভুল লুকিয়ে থাকে কিনারায়, যেখানে কেউ <=-এর জায়গায় < লিখে ফেলেছেন।'],
            controls: [{ id: 'values', label: ['Ages to test', 'যে বয়সগুলো দিয়ে test করবেন'], type: 'text', value: '30', max: 160 }],
            view: (v, pick) => {
                const list = ages(v.values), hit = caught(list), found = hit.filter(x => x !== undefined).length, edges = [[-12, 4], [0, 92], [5, 180], [18, 300], [65, 430], [121, 510], [132, 596]], X = x => { const a = Math.max(-11.5, Math.min(131.5, x)), k = edges.findIndex(([e]) => a < e), [[a0, x0], [a1, x1]] = [edges[k - 1], edges[k]]; return x0 + (a - a0) / (a1 - a0) * (x1 - x0); }, zone = (a, b, key, color) => `<rect x="${X(a)}" y="46" width="${X(b) - X(a)}" height="34" fill="${color}"/>${b - a > 4 ? `<text x="${(X(a) + X(b)) / 2}" y="69" text-anchor="middle" font-size="16" font-weight="700" fill="#fff">${pick(FARE[key])}</text>` : ''}`;
                return `<svg viewBox="0 0 600 112" width="100%" role="img" aria-label="age line">${zone(-11.5, 0, 'no', '#8a8f94')}${zone(0, 5, 'free', '#2f8f5b')}${zone(5, 18, 'half', '#d08a1f')}${zone(18, 65, 'full', '#3569b7')}${zone(65, 121, 'half', '#d08a1f')}${zone(121, 131.5, 'no', '#8a8f94')}${[[0, 0], [5, 5], [18, 18], [65, 65], [121, 121]].map(([x, t]) => `<text x="${X(x)}" y="102" text-anchor="middle" font-size="16" fill="var(--ink-soft)">${t}</text>`).join('')}${list.map(a => `<line x1="${X(a + .5)}" x2="${X(a + .5)}" y1="24" y2="80" stroke="var(--ink)" stroke-width="2"/><circle cx="${X(a + .5)}" cy="20" r="7" fill="${PLANTED.some(p => p(a) !== right(a)) ? '#c0392b' : 'var(--ink-soft)'}"/>`).join('')}</svg>
<p>${pick(['The first age of each group is written below it. The line is not to scale.', 'প্রতিটি দলের প্রথম বয়সটি নিচে লেখা আছে। রেখাটি ঠিক মাপ ধরে আঁকা নয়।'])}</p><p>${pick(['Tests', 'Test'])}: <b>${list.length}</b> · ${pick(['broken versions caught', 'ভাঙা version, যেগুলো ধরা পড়েছে'])}: <b>${found} / 7</b></p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px">${hit.map((a, i) => `<div style="border:2px solid ${a === undefined ? 'var(--line)' : '#c0392b'};border-radius:10px;padding:8px 12px"><b>${pick(['Version', 'Version'])} ${'ABCDEFG'[i]}</b><br>${a === undefined ? pick(['Looks correct so far', 'এখনো ঠিক বলেই মনে হচ্ছে']) : `${pick(['Age', 'বয়স'])} ${a}: ${pick(FARE[PLANTED[i](a)])}, ${pick(['should be', 'যা হওয়ার কথা'])} ${pick(FARE[right(a)])}`}</div>`).join('')}</div>`;
            },
            tasks: [
                { text: ['Put one age from each of the four fare groups', 'ভাড়ার চারটি দলের প্রতিটি থেকে একটি করে বয়স দিন'], hint: ['For example 2, 10, 30, 70. How many versions still look correct?', 'যেমন 2, 10, 30, 70। কয়টি version এখনো ঠিক বলে মনে হচ্ছে?'], check: v => { const l = ages(v.values); return [[0, 4], [5, 17], [18, 64], [65, 120]].every(([a, b]) => l.some(x => x >= a && x <= b)); } },
                { text: ['Catch at least three broken versions', 'অন্তত তিনটি ভাঙা version ধরুন'], hint: ['Try the first age of a group, such as 18.', 'কোনো একটি দলের প্রথম বয়সটি দিন, যেমন 18।'], check: v => caught(ages(v.values)).filter(x => x !== undefined).length >= 3 },
                { text: ['Catch all seven', 'সাতটিই ধরুন'], hint: ['Both sides of every edge. Two edges lie outside the four groups: just below 0 and just above 120.', 'প্রতিটি কিনারার দুই পাশের বয়স দিন। আরও দুটি কিনারা আছে চার দলের বাইরে: ০-এর ঠিক নিচে, আর ১২০-এর ঠিক ওপরে।'], check: v => caught(ages(v.values)).every(x => x !== undefined) },
                { text: ['Catch all seven with seven tests', 'মাত্র সাতটি বয়স দিয়ে সাতটিই ধরুন'], hint: ['Remove every number with a grey dot. It caught nothing here.', 'যে সংখ্যার পাশে ধূসর বিন্দু, সেটি সরিয়ে দিন। এটি এখানে কিছুই ধরেনি।'], check: v => ages(v.values).length <= 7 && caught(ages(v.values)).every(x => x !== undefined) }],
            solution: [{ values: '2, 10, 30, 70' }, { values: '2, 10, 30, 70, 5, 18, 65' }, { values: '-1, 0, 4, 5, 17, 18, 64, 65, 120, 121' }, { values: '-1, 4, 5, 17, 18, 65, 121' }],
            after: ['In real work you do not know the planted mistakes, so keep both sides of every edge: ten tests here, not seven. Trying tests against broken versions has a name, mutation testing.', 'আসল কাজে তো জানা থাকে না ভুল কোথায়। তাই প্রতিটি কিনারার দুই পাশই রাখুন: এখানে সাতটি নয়, দশটি test লাগবে। ইচ্ছা করে ভাঙা version দিয়ে test-গুলো কতটা ভালো তা দেখাকে বলে mutation testing।'] },
        { id: 'severity-priority', type: 'triage', minutes: 9, title: ['How bad, and how soon?', 'কতটা ক্ষতি, আর কত তাড়াতাড়ি ঠিক করতে হবে?'],
            goal: ['ShebaCare is a made-up clinic app with 4,000 users. A new version goes out tomorrow. Sort the open bugs. Severity is the damage. Priority is how soon to fix.', 'ShebaCare একটি কাল্পনিক clinic-এর অ্যাপ, ব্যবহার করেন ৪,০০০ জন। কাল নতুন version আসবে। যে bug-গুলো এখনো ঠিক হয়নি, সেগুলো সাজান। Severity মানে কতটা ক্ষতি, আর priority মানে কত তাড়াতাড়ি ঠিক করতে হবে।'],
            learn: ['Ask two separate questions. When it happens, how bad is it for that person? Then, given how many people meet it and when, how soon must it be fixed?', 'দুটি আলাদা প্রশ্ন করুন। এক, এটি ঘটলে ওই মানুষটির কতটা ক্ষতি হয়? দুই, কতজনের সঙ্গে আর কখন ঘটবে তা ভেবে, কত তাড়াতাড়ি ঠিক করা দরকার?'],
            columns: [['Bug', 'Bug'], ['Who meets it', 'কার সঙ্গে ঘটে']],
            labels: [{ id: 'hh', text: ['Severe, fix now', 'ক্ষতি বড়, এখনই'] }, { id: 'hl', text: ['Severe, can wait', 'ক্ষতি বড়, পরে হলেও চলে'] }, { id: 'lh', text: ['Minor, fix now', 'ক্ষতি ছোট, এখনই'] }, { id: 'll', text: ['Minor, can wait', 'ক্ষতি ছোট, পরে হলেও চলে'] }],
            items: [
                { cells: [['A patient can open another patient’s test report', 'এক রোগী আরেক রোগীর test report খুলতে পারেন'], ['Anyone who changes a number in the link', 'Link-এর সংখ্যা বদলালে যে কেউ পারেন']], answer: 'hh', why: ['Private health data leaks. The release must stop.', 'মানুষের স্বাস্থ্যের গোপন তথ্য বাইরে চলে যাচ্ছে। Release থামাতে হবে।'] },
                { cells: [['The clinic’s name is misspelled on the start screen', 'শুরুর screen-এ clinic-এর নামের বানান ভুল'], ['Everybody, every time', 'সবাই, প্রতিবার']], answer: 'lh', why: ['Nothing breaks, but every user sees it and it is a two-minute repair.', 'কোনো কাজ আটকায় না। কিন্তু সবাই দেখেন, আর ঠিক করতে লাগে দুই মিনিট।'] },
                { cells: [['The app crashes when the phone’s date is set to the year 2099', 'ফোনের তারিখ ২০৯৯ সাল করলে অ্যাপ crash করে'], ['A tester who tried it on purpose', 'একজন tester, ইচ্ছা করে চেষ্টা করলে']], answer: 'hl', why: ['A crash is severe, but real users do not do this. Write it down for later.', 'Crash মানে বড় ক্ষতি, তবে সত্যিকারের ব্যবহারকারীরা এমন করেন না। পরে দেখার জন্য লিখে রাখুন।'] },
                { cells: [['A medicine reminder arrives one hour late', 'ওষুধ খাওয়ার reminder এক ঘণ্টা দেরিতে আসে'], ['All users with reminders, about 1,500', 'যাঁরা reminder চালু রেখেছেন সবাই, প্রায় ১,৫০০ জন']], answer: 'hh', why: ['Late medicine can harm health, and many people are affected.', 'ওষুধ দেরিতে খেলে শরীরের ক্ষতি হতে পারে, আর অনেকের সঙ্গেই এটি ঘটছে।'] },
                { cells: [['An icon is one pixel too low on the “About us” page', '“About us” পেজে একটি icon এক pixel নিচে নেমে আছে'], ['Few people open the page', 'অল্প কয়েকজন এই পেজ খোলেন']], answer: 'll', why: ['Nobody is stopped and hardly anyone sees it.', 'কারও কাজ আটকায় না, আর প্রায় কারও চোখেও পড়ে না।'] },
                { cells: [['The yearly report for the accountant shows wrong totals', 'হিসাবরক্ষকের বছরের report-এ মোট টাকা ভুল আসে'], ['One person, next needed in 11 months', 'একজন, আর তাঁর আবার লাগবে ১১ মাস পরে']], answer: 'hl', why: ['Wrong money totals are severe. There is time, but give it a date.', 'টাকার হিসাব ভুল হওয়া বড় ক্ষতি। হাতে সময় আছে, তবে কবে ঠিক হবে তার একটি তারিখ দিন।'] },
                { cells: [['The offer banner for tomorrow’s free check-up has a wrong colour', 'কালকের ফ্রি check-up-এর banner-এর রং ভুল'], ['All visitors tomorrow. The sponsor is watching', 'কাল যাঁরা আসবেন সবাই, sponsor-ও']], answer: 'lh', why: ['Colour harms nobody, but after tomorrow the repair is useless.', 'রং ভুল হলে কারও ক্ষতি হয় না, কিন্তু কালকের পরে ঠিক করে লাভও নেই।'] },
                { cells: [['Extra empty space below a long list in old Android versions', 'পুরোনো Android-এ লম্বা তালিকার নিচে বাড়তি ফাঁকা জায়গা থাকে'], ['About 20 users', 'প্রায় ২০ জন']], answer: 'll', why: ['It looks untidy and everything still works.', 'দেখতে একটু অগোছালো, তবে সবকিছু চলে।'] }],
            after: ['You recommend, and the product owner decides the priority. Give the facts that help: how many people, how often, since when, and whether there is another way to do the task.', 'আপনি পরামর্শ দেন, আর priority ঠিক করেন product owner। তাঁকে কাজে লাগার তথ্য দিন: কতজনের সঙ্গে ঘটে, কত ঘন ঘন, কবে থেকে, আর কাজটি অন্যভাবে করা যায় কি না।'] },
        { id: 'api-bugs', type: 'request', minutes: 15, title: ['The documents promise, does the API obey?', 'Documentation-এ যা লেখা, API কি তা মানে?'],
            goal: ['A made-up room booking API has four bugs. Read its rules with GET /docs, then prove each broken promise. At the end check that version 2 is really repaired.', 'ঘর book করার একটি কাল্পনিক API-তে চারটি bug আছে। GET /docs দিয়ে নিয়মগুলো পড়ুন, তারপর দেখান কোন কোন নিয়ম API মানছে না। শেষে দেখুন version 2-তে সত্যিই ঠিক হয়েছে কি না।'],
            learn: ['Take one sentence of the document, send a request that tests it, and compare the status code and the data with the promise. A friendly 201 can be the bug.', 'Documentation থেকে একটি বাক্য নিন, সেটি যাচাই করে এমন একটি request পাঠান, তারপর status code আর data মেলান। দেখতে সুন্দর একটি 201-ও আসলে bug হতে পারে।'],
            state: { next: 3, rows: [{ id: 1, room: 'A1', day: 5, people: 4 }, { id: 2, room: 'B2', day: 5, people: 2 }] },
            saved: [
                { name: ['Read the rules', 'নিয়ম পড়ুন'], raw: 'GET /docs HTTP/1.1\nHost: rooms.example' },
                { name: ['Make a booking', 'Booking করুন'], raw: 'POST /v1/bookings HTTP/1.1\nHost: rooms.example\nContent-Type: application/json\n\n{"room":"A1","day":12,"people":3}' },
                { name: ['Read a booking', 'Booking দেখুন'], raw: 'GET /v1/bookings/1 HTTP/1.1\nHost: rooms.example' },
                { name: ['Delete a booking', 'Booking মুছুন'], raw: 'DELETE /v1/bookings/2 HTTP/1.1\nHost: rooms.example\nX-Key: staff-55' }],
            server(req, s) {
                if (req.path === '/docs') return { body: 'ROOM BOOKING API\nPOST /v1/bookings   JSON with room (A1, B2 or C3), day (1 to 31), people (1 to 8)\n                    201 and the new booking, 400 if a value is not allowed\n                    409 if the room is already taken on that day\nGET /v1/bookings/ID 200 and the booking, 404 if it does not exist\nDELETE /v1/bookings/ID  needs the header X-Key: staff-55\n                    204 when deleted, 401 without the key, 404 if it does not exist\nVersion 2 has the same rules under /v2.' };
                const m = req.path.match(/^\/(v1|v2)\/bookings(?:\/(\d+))?$/); if (!m) return { status: 404, body: { error: 'Unknown path. Start with GET /docs' } };
                const fixed = m[1] === 'v2', row = s.rows.find(r => r.id === Number(m[2]));
                if (req.method === 'POST' && !m[2]) {
                    const b = req.json, whole = (x, lo, hi) => Number.isInteger(x) && x >= lo && x <= hi;
                    if (!b || typeof b !== 'object') return { status: 400, body: { error: 'Send JSON with the header Content-Type: application/json' } };
                    if (!['A1', 'B2', 'C3'].includes(b.room)) return { status: 400, body: { error: 'room must be A1, B2 or C3' } };
                    if (!whole(b.day, 1, 31)) return { status: 400, body: { error: 'day must be 1 to 31' } };
                    if (!whole(b.people, fixed ? 1 : 0, 8)) return { status: 400, body: { error: 'people must be 1 to 8' } };
                    if (fixed && s.rows.some(r => r.room === b.room && r.day === b.day)) return { status: 409, body: { error: 'This room is already taken on that day' } };
                    const made = { id: s.next++, room: b.room, day: b.day, people: b.people }; s.rows.push(made); return { status: 201, body: made };
                }
                if (req.method === 'GET' && m[2]) return row ? { body: row } : fixed ? { status: 404, body: { error: 'No such booking' } } : { status: 200, body: {} };
                if (req.method === 'DELETE' && m[2]) { if (fixed && req.headers['x-key'] !== 'staff-55') return { status: 401, body: { error: 'Key missing or wrong' } }; if (!row) return { status: 404, body: { error: 'No such booking' } }; s.rows = s.rows.filter(r => r !== row); return { status: 204, body: '' }; }
                return { status: 405, body: { error: 'Method not allowed here' } };
            },
            tasks: [
                { text: ['Read the rules, then make one correct booking', 'নিয়মগুলো পড়ুন, তারপর ঠিকমতো একটি booking করুন'], hint: ['Send the first two saved requests.', 'জমা রাখা প্রথম দুটি request পাঠান।'], check: c => c.log.some(x => x.req.path === '/docs') && c.log.some(x => x.req.method === 'POST' && x.res.status === 201 && x.res.body.people >= 1) },
                { text: ['Make version 1 accept a number of people that the rules forbid', 'এমন একটি মানুষের সংখ্যা দিন, যা নিয়মে চলে না, অথচ version 1 তা মেনে নেয়'], hint: ['The allowed range is 1 to 8. Which two values sit just outside it?', '১ থেকে ৮ পর্যন্ত নেওয়া যায়। ঠিক বাইরের দুটি মান কী কী?'], check: c => /^\/v1/.test(c.req.path) && c.req.method === 'POST' && c.res.status === 201 && c.req.json.people < 1 },
                { text: ['Get a wrong status code for a booking that does not exist', 'যে booking নেই, সেটি চেয়ে দেখুন version 1 ভুল status code দেয়'], hint: ['Read booking 999 from /v1. What do the rules promise?', '/v1 থেকে 999 নম্বর booking পড়ুন। নিয়মে কী আসার কথা লেখা আছে?'], check: c => /^\/v1\/bookings\/\d+$/.test(c.req.path) && c.req.method === 'GET' && c.res.status === 200 && !c.res.body.id },
                { text: ['Get two bookings for the same room on the same day in version 1', 'Version 1-এ একই ঘরে, একই দিনে দুটি booking করুন'], hint: ['Room A1 is taken on day 5. Try to book it again.', 'পাঁচ তারিখে room A1 আগেই নেওয়া। আবার book করে দেখুন।'], check: c => /^\/v1/.test(c.req.path) && c.req.method === 'POST' && c.res.status === 201 && c.state.rows.filter(r => r.room === c.res.body.room && r.day === c.res.body.day).length > 1 },
                { text: ['Find the most dangerous one: delete a booking without being staff', 'সবচেয়ে বিপজ্জনক bug-টি খুঁজুন: কর্মী না হয়েও একটি booking মুছে ফেলুন'], hint: ['Use the last saved request and remove one line.', 'জমা রাখা শেষ request-টি নিন, আর একটি লাইন মুছে দিন।'], check: c => /^\/v1/.test(c.req.path) && c.req.method === 'DELETE' && c.res.status === 204 && c.req.headers['x-key'] !== 'staff-55' },
                { text: ['Test the repair: get 400, 401, 404 and 409 from version 2', 'এবার ঠিক হয়েছে কি না দেখুন: version 2 থেকে 400, 401, 404 আর 409 আনুন'], hint: ['Send your four attacks again with /v2 in place of /v1.', 'আপনার চারটি আক্রমণ আবার পাঠান, এবার /v1-এর জায়গায় /v2 দিয়ে।'], check: c => [400, 401, 404, 409].every(code => c.log.some(x => /^\/v2\/bookings/.test(x.req.path) && x.res.status === code)) }],
            solution: ['GET /docs HTTP/1.1', 'POST /v1/bookings HTTP/1.1\nContent-Type: application/json\n\n{"room":"A1","day":12,"people":3}', 'POST /v1/bookings HTTP/1.1\nContent-Type: application/json\n\n{"room":"C3","day":9,"people":0}', 'GET /v1/bookings/999 HTTP/1.1', 'POST /v1/bookings HTTP/1.1\nContent-Type: application/json\n\n{"room":"A1","day":5,"people":2}', 'DELETE /v1/bookings/2 HTTP/1.1', 'POST /v2/bookings HTTP/1.1\nContent-Type: application/json\n\n{"room":"C3","day":20,"people":0}', 'DELETE /v2/bookings/1 HTTP/1.1', 'GET /v2/bookings/999 HTTP/1.1', 'POST /v2/bookings HTTP/1.1\nContent-Type: application/json\n\n{"room":"A1","day":5,"people":2}'],
            after: ['You tested again after the repair, which is called confirmation testing. Keep these four requests as automatic checks, so the same bugs cannot come back quietly.', 'ঠিক করার পর আবার test করলেন, একে বলে confirmation testing। এই চারটি request automatic test হিসেবে রেখে দিন, যাতে একই bug চুপচাপ ফিরে না আসে।'] },
        { id: 'strong-locators', type: 'web', minutes: 16, width: 700, title: ['Locators that survive three releases', 'তিনটি release-এও টেকে এমন locator'],
            goal: ['Your automated test must find four things on a made-up payment page. Between releases the design changed, then the page was translated to Bangla. The page below shows all three releases. The current locators break. Edit window.LOCATORS until each one finds exactly one correct element in every release. A label over the element shows what was found.', 'একটি কাল্পনিক payment পেজে আপনার automatic test-কে চারটি জিনিস খুঁজে পেতে হবে। Release-এ release-এ design বদলেছে, পরে পেজটি বাংলাও হয়েছে। নিচে তিনটি release-ই আছে, আর এখনকার locator ভেঙে যায়। window.LOCATORS এমনভাবে বদলান, যাতে প্রতিটি locator প্রতিটি release-এ ঠিক একটি element পায়, আর সেটি ঠিক element। কোনটি পাওয়া গেছে, তা element-এর ওপরে লেখা থাকে।'],
            learn: ['Ids like input-17, style classes, position and visible words all change. The name the server reads, the role for screen readers and a data-testid are kept on purpose. In CSS you write [name="city"], [role="alert"] or [data-testid="save"].', 'input-17-এর মতো id, style-এর class, কত নম্বরে আছে আর চোখে দেখা লেখা, এসব বদলে যায়। কিন্তু server যে name পড়ে, screen reader-এর role আর data-testid ইচ্ছা করেই একই রাখা হয়। CSS-এ এভাবে লেখে: [name="city"], [role="alert"] বা [data-testid="save"]।'],
            starter: `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Three releases</title></head><body>
<script>
// The locators of your automated test: change these.
window.LOCATORS = {
  phone: '#input-17',
  pay:   'button:first-of-type',
  error: 'p.red',
  total: 'p:nth-of-type(2)'
};
</script>

<section class="release"><h2>Release 1</h2>
  <input id="input-17" class="css-9x2" name="phone" value="0170">
  <p class="red" role="alert">Enter 11 digits</p>
  <p class="css-4k">Total: Tk 450</p>
  <button class="btn green" data-testid="pay">Pay now</button>
  <button class="btn" data-testid="cancel">Cancel</button>
</section>

<section class="release"><h2>Release 2: new design</h2>
  <input id="input-21" class="css-9x2" name="promo" placeholder="Promo code">
  <input id="input-22" class="css-7ab" name="phone" value="0170">
  <p class="red">Only today: free delivery</p>
  <div class="note" role="alert">Enter 11 digits</div>
  <button class="btn" data-testid="cancel">Cancel</button>
  <div><strong class="css-1m">Total: Tk 450</strong> <button class="btn blue" data-testid="pay">Pay Tk 450</button></div>
</section>

<section class="release" lang="bn"><h2>Release 3: Bangla</h2>
  <input id="input-40" class="css-c01" name="phone" value="0170">
  <input id="input-41" class="css-c02" name="promo" placeholder="Promo code">
  <span class="hint" role="alert">১১টি সংখ্যা দিন</span>
  <span class="css-77">মোট: ৪৫০ টাকা</span>
  <button class="btn" data-testid="cancel">বাতিল</button>
  <button class="btn blue" data-testid="pay">দাম দিন</button>
</section>

<p id="log"></p>
<style>body{font:15px/1.5 system-ui;margin:12px}
.release{border:1px solid #bbb;border-radius:10px;padding:10px 14px;margin:0 0 14px}
h2{font-size:15px;margin:0 0 6px;color:#555}
input,button{font:inherit;padding:5px 9px;margin:4px 4px 4px 0}
.found{outline:3px solid #1b7f4b;outline-offset:2px}
.many{outline-color:#c0392b}
#log{font-weight:700}</style>
<script>
// Draws what each locator finds. You do not need to change this part.
document.querySelectorAll('.release').forEach((r, i) => {
  for (const [name, css] of Object.entries(window.LOCATORS)) {
    let hits = []; try { hits = [...r.querySelectorAll(css)]; } catch {}
    hits.forEach(e => { e.classList.add('found'); if (hits.length > 1) e.classList.add('many'); e.title = name; e.insertAdjacentHTML('beforebegin', '<small style="color:' + (hits.length > 1 ? '#c0392b' : '#1b7f4b') + '"> ' + name + ' </small>'); });
    if (hits.length !== 1) document.querySelector('#log').append('Release ' + (i + 1) + ', ' + name + ': ' + hits.length + ' found. ');
  }
});
</script>
</body></html>`,
            get solution() { return this.starter.replace("'#input-17'", `'[name="phone"]'`).replace("'button:first-of-type'", `'[data-testid="pay"]'`).replace("'p.red'", `'[role="alert"]'`).replace("'p:nth-of-type(2)'", `'[data-testid="total"]'`).replace('<p class="css-4k">', '<p class="css-4k" data-testid="total">').replace('<strong class="css-1m">', '<strong class="css-1m" data-testid="total">').replace('<span class="css-77">', '<span class="css-77" data-testid="total">'); },
            tasks: [
                { text: ['phone finds the phone box in all three releases', 'phone তিনটি release-এই ফোন নম্বরের ঘরটি খুঁজে পায়'], hint: ['Compare the three boxes. Which attribute is the same each time, and different from the promo box?', 'তিনটি ঘর মিলিয়ে দেখুন। কোন attribute প্রতিবার একই, অথচ promo-র ঘরে আলাদা?'], check: (d, w) => { const r = [...d.querySelectorAll('.release')]; return r.length === 3 && r.every(s => { const h = s.querySelectorAll(w.LOCATORS.phone); return h.length === 1 && h[0].tagName === 'INPUT' && h[0].name === 'phone'; }); } },
                { text: ['pay finds the pay button, and never the cancel button', 'pay সব সময় টাকা দেওয়ার বোতামটি পায়, বাতিলের বোতাম নয়'], hint: ['The words and the position change. The developers left a hook for testers.', 'লেখা আর জায়গা বদলে যায়। তবে developer-রা tester-দের জন্য একটি চিহ্ন রেখে দিয়েছেন।'], check: (d, w) => { const r = [...d.querySelectorAll('.release')]; return r.length === 3 && r.every(s => { const h = s.querySelectorAll(w.LOCATORS.pay); return h.length === 1 && h[0].tagName === 'BUTTON' && /^(Pay|দাম)/.test(h[0].textContent.trim()); }); } },
                { text: ['error finds the message about 11 digits', 'error সেই বার্তাটি পায়, যাতে ১১টি সংখ্যার কথা লেখা'], hint: ['A screen reader announces this message at once. Which attribute makes that happen?', 'Screen reader এই বার্তা সঙ্গে সঙ্গে পড়ে শোনায়। কোন attribute-এর জন্য?'], check: (d, w) => { const r = [...d.querySelectorAll('.release')]; return r.length === 3 && r.every(s => { const h = s.querySelectorAll(w.LOCATORS.error); return h.length === 1 && /11|১১/.test(h[0].textContent) && !h[0].querySelector('button,input'); }); } },
                { text: ['total has nothing stable. Do what a tester should ask the developer for: add the same data-testid in all three releases, then use it', 'total-এ এমন কিছু নেই, যা প্রতিবার একই থাকে। একজন tester এখানে developer-এর কাছে যা চাইতেন, তা-ই করুন: তিনটি release-এই একই data-testid যোগ করুন, আর সেটি ব্যবহার করুন'], hint: ['Add data-testid="total" to the element with the amount in each release.', 'প্রতিটি release-এ যে element-এ টাকার পরিমাণ লেখা, তাতে data-testid="total" দিন।'], check: (d, w) => { const r = [...d.querySelectorAll('.release')]; return /testid/.test(w.LOCATORS.total) && r.length === 3 && r.every(s => { const h = s.querySelectorAll(w.LOCATORS.total); return h.length === 1 && h[0].children.length === 0 && /^(Total|মোট)/.test(h[0].textContent.trim()); }); } }],
            after: ['Notice what broke the most: one locator silently found the wrong button. In Playwright you would write getByRole("button", { name: … }) or getByTestId("pay"). Agree on test ids with the developers before the page is built.', 'সবচেয়ে খারাপটি খেয়াল করেছেন? একটি locator চুপচাপ ভুল বোতাম খুঁজে পেয়েছিল। Playwright-এ আপনি লিখতেন getByRole("button", { name: … }) বা getByTestId("pay")। পেজ বানানোর আগেই developer-দের সঙ্গে test id ঠিক করে নিন।'] },
        { id: 'regression-pick', type: 'studio', sticky: true, minutes: 12, title: ['30 minutes before the release', 'Release-এর আগে হাতে ৩০ মিনিট'],
            goal: ['A made-up shop rewrote its payment code. You have 30 minutes to check by hand before the release, but all the tests together need 53. Risk points are chance of breaking × harm, each from 1 to 5, and the numbers are for practice.', 'একটি কাল্পনিক দোকান payment-এর code নতুন করে লিখেছে। Release-এর আগে নিজে হাতে test করার সময় আছে ৩০ মিনিট, কিন্তু সব test করতে লাগে ৫৩ মিনিট। ঝুঁকির point = ভাঙার সম্ভাবনা × কতটা ক্ষতি, দুটিই ১ থেকে ৫-এর মধ্যে। সংখ্যাগুলো অনুশীলনের জন্য বানানো।'],
            learn: ['The chance is high near the change: refund and cart use the payment code too. Compare risk points with minutes. An automated test needs about one minute of your time, to read the result.', 'যেখানে বদলেছে, তার কাছাকাছি জায়গায় ভাঙার সম্ভাবনা বেশি। টাকা ফেরত আর cart-ও payment-এর code ব্যবহার করে। কোনটির ঝুঁকির point কত আর কত মিনিট লাগে, মিলিয়ে দেখুন। Automatic test-এ আপনার লাগে মোটামুটি এক মিনিট, শুধু ফল পড়তে।'],
            controls: [
                { id: 'change', label: ['What changed in this release', 'এই release-এ কী বদলেছে'], type: 'select', value: 'pay', options: [{ id: 'pay', text: ['Payment code', 'Payment-এর code'] }, { id: 'photo', text: ['Only the profile photo', 'শুধু profile-এর ছবি'] }] },
                { id: 'auto', label: ['Automate one test', 'একটি test automate করুন'], type: 'select', value: 'none', options: [{ id: 'none', text: ['None yet', 'এখনো না'] }, ...TESTS.map(t => ({ id: t.id, text: t.name }))] },
                ...TESTS.map(t => ({ id: 't_' + t.id, label: t.name, type: 'check', value: false }))],
            view: (v, pick) => {
                const r = run(v), over = r.time > r.limit, row = 36;
                return `<svg viewBox="0 0 600 ${r.list.length * row + 30}" width="100%" role="img" aria-label="tests"><text x="160" y="16" font-size="16" fill="var(--ink-soft)">${pick(['Minutes', 'মিনিট'])}</text><text x="350" y="16" font-size="16" fill="var(--ink-soft)">${pick(['Risk points', 'ঝুঁকির point'])}</text>${r.list.map((t, i) => { const y = 26 + i * row; return `<g opacity="${t.on ? 1 : .5}"><text x="0" y="${y + 19}" font-size="16" font-weight="${t.on ? 700 : 400}" fill="var(--ink)">${t.on ? '✓ ' : ''}${pick(t.name)}</text><rect x="160" y="${y + 3}" width="${t.time * 11}" height="20" rx="4" fill="var(--accent)"/><text x="${166 + t.time * 11}" y="${y + 19}" font-size="16" fill="var(--ink)">${t.time}</text><rect x="350" y="${y + 3}" width="${t.risk * 8}" height="20" rx="4" fill="${t.risk >= 12 ? '#c0392b' : t.risk >= 8 ? '#d08a1f' : '#8a8f94'}"/><text x="${356 + t.risk * 8}" y="${y + 19}" font-size="16" fill="var(--ink)">${t.risk}</text></g>`; }).join('')}</svg>
<p>${pick(['Time', 'সময়'])}: <b style="color:${over ? '#c0392b' : 'inherit'}">${r.time} / ${r.limit}</b> ${pick(['minutes', 'মিনিট'])}${over ? pick([' (too long)', ' (বেশি)']) : ''} · ${pick(['Risk covered', 'যতটুকু ঝুঁকি দেখা হলো'])}: <b>${r.risk} / ${r.all}</b> (${Math.round(r.risk / r.all * 100)}%)</p>
<svg viewBox="0 0 600 24" width="100%" role="img" aria-label="risk covered"><rect width="600" height="18" rx="9" fill="var(--line)"/><rect width="${600 * r.risk / r.all}" height="18" rx="9" fill="${over ? '#8a8f94' : '#1b7f4b'}"/></svg><p>${pick(['Not tested, tell the team', 'Test হয়নি, team-কে জানান'])}: ${r.list.filter(t => !t.on).map(t => pick(t.name)).join(', ') || '0'}</p>`;
            },
            tasks: [
                { text: ['Payment changed. Test it and the refund, inside 30 minutes', 'Payment-এর code বদলেছে। এটি আর টাকা ফেরত, দুটিই ৩০ মিনিটের মধ্যে test করুন'], hint: ['Tick both and read the time.', 'দুটিতে টিক দিন, আর কত সময় লাগছে দেখুন।'], check: v => v.change === 'pay' && v.t_pay && v.t_refund && run(v).time <= 30 },
                { text: ['Without automation, cover 58 risk points or more in 30 minutes', 'Automation ছাড়াই ৩০ মিনিটে অন্তত ৫৮ ঝুঁকির point দেখে ফেলুন'], hint: ['Four tests fit exactly. The last one is short, and nobody can buy without it.', 'চারটি test একদম আঁটে। শেষেরটি ছোট, কিন্তু সেটি না চললে কেউ কিনতেই পারেন না।'], check: v => v.change === 'pay' && v.auto === 'none' && run(v).time <= 30 && run(v).risk >= 58 },
                { text: ['Automate one test and cover 67 points or more in 30 minutes', 'একটি test automate করুন, আর ৩০ মিনিটে অন্তত ৬৭ point দেখে ফেলুন'], hint: ['Pick a long test that you repeat in every release and whose answer is a clear yes or no.', 'এমন একটি লম্বা test বেছে নিন, যা প্রতিটি release-এ লাগে আর যার উত্তর পরিষ্কার হ্যাঁ বা না।'], check: v => v.change === 'pay' && v.auto !== 'none' && run(v).time <= 30 && run(v).risk >= 67 },
                { text: ['Next release changes only the profile photo, and you have 15 minutes. Choose again, starting with the changed part, and keep login in the list', 'পরের release-এ শুধু profile-এর ছবি বদলেছে, আর সময় ১৫ মিনিট। আবার বেছে নিন: আগে যা বদলেছে তা দেখুন, আর login-ও রাখুন'], hint: ['Yesterday’s list is too long now, and it misses the thing that changed.', 'আগের তালিকা এখন অনেক লম্বা, আর যা বদলেছে সেটিই তাতে নেই।'], check: v => v.change === 'photo' && v.t_photo && v.t_login && run(v).time <= 15 }],
            solution: [{ t_pay: true, t_refund: true }, { t_pay: true, t_refund: true, t_cart: true, t_login: true }, { auto: 'pay', t_pay: true, t_refund: true, t_cart: true, t_login: true, t_receipt: true }, { change: 'photo', auto: 'pay', t_pay: false, t_refund: false, t_cart: false, t_receipt: false, t_photo: true, t_login: true }],
            after: ['The best list depends on what changed. Say openly what you did not test, so the people who release know the risk they take.', 'কোন তালিকা সবচেয়ে ভালো, তা নির্ভর করে কী বদলেছে তার ওপর। কী test করেননি, খোলাখুলি বলুন। তাহলে যাঁরা release দিচ্ছেন, তাঁরা ঝুঁকিটি জেনেই দেবেন।'] },
        { id: 'shrink-the-bug', type: 'studio', minutes: 25, sticky: true, title: ['Shrink the bug', 'Bug-টি ছোট করে আনুন'],
 goal: ['A customer of a made-up shop writes: “Your total is wrong!” and nothing more. The shop should charge price × amount, 10% less for members, plus 60 taka delivery outside Dhaka. Find the bug and make it small.', 'একটি কাল্পনিক দোকানের একজন গ্রাহক শুধু লিখেছেন, “আপনাদের হিসাব ভুল!” হিসাব হওয়ার কথা এভাবে: দাম × কয়টি, member হলে ১০% ছাড়, আর ঢাকার বাইরে হলে delivery ৬০ টাকা। Bug-টি খুঁজুন, আর ছোট করে আনুন।'],
 learn: ['A price is 100 taka here. Work out the right total yourself and compare it with the shop. When you find a wrong total, remove one condition at a time. What cannot be removed is the bug.', 'এখানে দাম ১০০ টাকা। ঠিক হিসাবটি নিজে করুন, তারপর দোকানের হিসাবের সঙ্গে মেলান। ভুল পেলে একটি একটি করে শর্ত সরান। যেগুলো সরালে ভুলটি আর হয় না, সেগুলোই আসল bug।'],
 after: ['The report writes itself: “A member with 5 or more items outside Dhaka pays no delivery. Expected 510 for 5 items, got 450.” Three conditions, expected, actual. A developer can fix that in minutes.', 'এখন report লেখা সহজ: “Member ঢাকার বাইরে ৫টি বা তার বেশি জিনিস নিলে delivery-র টাকা ধরা হয় না। ৫টিতে হওয়ার কথা ৫১০, এসেছে ৪৫০।” তিনটি শর্ত, কী হওয়ার কথা, আর কী হলো। Developer কয়েক মিনিটেই ঠিক করতে পারবেন।'],
 controls: [{ id: 'n', type: 'range', label: ['Amount', 'কয়টি'], min: 1, max: 12, step: 1, value: 1 }, { id: 'member', type: 'check', label: ['Member', 'Member'], value: false }, { id: 'city', type: 'select', label: ['City', 'শহর'], options: [{ id: 'dhaka', text: ['Dhaka', 'ঢাকা'] }, { id: 'khulna', text: ['Khulna', 'খুলনা'] }, { id: 'sylhet', text: ['Sylhet', 'সিলেট'] }] }, { id: 'gift', type: 'check', label: ['Gift paper (free)', 'উপহারের কাগজ (ফ্রি)'], value: false }, { id: 'mine', type: 'text', label: ['The right total, worked out by you', 'আপনি নিজে হিসাব করে যা পেলেন'], value: '', max: 6 }],
 ...(() => {
  const right = v => v.n * 100 * (v.member ? 0.9 : 1) + (v.city === 'dhaka' ? 0 : 60);
  const shop = v => right(v) - (v.member && v.n >= 5 && v.city !== 'dhaka' ? 60 : 0);
  const wrong = v => shop(v) !== right(v);
  return { view: (v, pick) => '<div style="border:1px solid var(--line);border-radius:14px;padding:18px;background:var(--surface);color:var(--ink)"><p style="margin:0 0 10px;font-weight:700">' + pick(['Order summary', 'Order-এর হিসাব']) + '</p><table style="width:100%"><tr><td>' + pick(['Tea, 100 taka each', 'চা, প্রতিটি ১০০ টাকা']) + '</td><td style="text-align:right">× ' + v.n + '</td></tr><tr><td>' + pick(['Customer', 'গ্রাহক']) + '</td><td style="text-align:right">' + (v.member ? 'Member' : pick(['Guest', 'সাধারণ'])) + '</td></tr><tr><td>' + pick(['Gift paper', 'উপহারের কাগজ']) + '</td><td style="text-align:right">' + (v.gift ? pick(['yes', 'হ্যাঁ']) : pick(['no', 'না'])) + '</td></tr><tr><td><strong>' + pick(['The shop charges', 'দোকান যত টাকা নিচ্ছে']) + '</strong></td><td style="text-align:right"><strong>' + shop(v) + pick([' taka', ' টাকা']) + '</strong></td></tr></table></div>' + (v.mine.trim() ? '<p>' + pick(['Your own total: ', 'আপনার হিসাব: ']) + LabCore.esc(v.mine) + (Number(v.mine) === right(v) ? pick([' is right for this order.', ', এই order-এর জন্য এটিই ঠিক।']) : pick([' does not follow the shop’s rules yet.', ', দোকানের নিয়মের সঙ্গে এটি এখনো মেলে না।'])) + '</p>' : ''),
  tasks: [
  { text: ['Know the rules first: write the right total for 3 items, a member, in Khulna.', 'আগে নিয়মগুলো বুঝুন: একজন member খুলনায় ৩টি জিনিস কিনলে মোট কত হওয়ার কথা, লিখুন।'], hint: ['3 × 100, less 10%, plus 60.', '3 × 100, তা থেকে ১০% বাদ, তারপর 60 যোগ।'], check: v => v.n === 3 && v.member && v.city === 'khulna' && Number(v.mine) === 330 },
  { text: ['Find any order where the shop is wrong, and prove it with your own total.', 'এমন একটি order খুঁজুন যেখানে দোকান ভুল হিসাব করে, আর নিজের হিসাব লিখে তা দেখান।'], hint: ['Try big amounts with each kind of customer and city.', 'প্রতি ধরনের customer আর প্রতিটি শহরের জন্য বড় সংখ্যা দিয়ে দেখুন।'], check: v => wrong(v) && Number(v.mine) === right(v) },
  { text: ['Find the edge: show the smallest amount that is wrong, with your total and without gift paper.', 'ঠিক কোথা থেকে ভুল শুরু হয় খুঁজুন: সবচেয়ে ছোট যে সংখ্যায় ভুল হয় সেটি দেখান। নিজের হিসাবও লিখুন, আর উপহারের কাগজ নেবেন না।'], hint: ['Go down one at a time until the shop is right again.', 'একটি একটি করে কমান, যতক্ষণ না দোকানের হিসাব আবার ঠিক হয়।'], check: v => wrong(v) && v.n === 5 && !v.gift && Number(v.mine) === right(v) },
  { text: ['Prove that the city name does not matter: show the same wrong total for the other city outside Dhaka.', 'দেখান যে শহরের নামের জন্য ভুল হয় না: ঢাকার বাইরের অন্য শহরটিতেও একই ভুল হিসাব আসে।'], hint: ['Change only the city.', 'শুধু শহরটি বদলান।'], check: v => wrong(v) && v.n === 5 && v.city === 'sylhet' && Number(v.mine) === right(v) }] };
 })(), solution: [{ n: 3, member: true, city: 'khulna', mine: '330' }, { n: 9, member: true, city: 'khulna', gift: true, mine: '870' }, { n: 5, member: true, city: 'khulna', gift: false, mine: '510' }, { n: 5, member: true, city: 'sylhet', gift: false, mine: '510' }] },
        { id: 'flaky-finder', type: 'code', minutes: 45, title: ['Real failure or flaky test?', 'সত্যিই ভাঙা, নাকি flaky test?'],
 goal: ['A made-up team ignores red builds because “it is only flaky”. Read the history and tell the team which tests are truly broken, which are flaky, and which need another test to run first.', 'একটি কাল্পনিক team লাল build দেখেও গা করে না, বলে “ওটা তো flaky”। আগের ফলগুলো পড়ুন, আর বলুন কোন test সত্যিই ভাঙা, কোনটি flaky, আর কোনটি চলার আগে অন্য একটি test চলতে হয়।'],
 learn: ['The same code with different results means flaky. Failing on every run since one change means broken. If a test passes only when another test ran before it, it depends on order, which is one cause of flakiness you can fix.', 'একই code-এ একেকবার একেক ফল এলে flaky। একটি বদলের পর থেকে প্রতিবার ফেল করলে ভাঙা। অন্য একটি test আগে চললেই শুধু পাস করলে বুঝবেন এটি ক্রমের ওপর নির্ভর করে। এটিও flaky হওয়ার একটি কারণ, আর এটি ঠিক করা যায়।'],
 after: ['Quarantine a flaky test with an owner and a date, then fix it. A red build that nobody believes is worse than no build.', 'Flaky test আলাদা করে রাখুন, কে ঠিক করবেন আর কবে, তা লিখুন, তারপর ঠিক করুন। লাল build দেখেও কেউ গা না করলে, সেই build না থাকাই ভালো।'],
 fn: 'judge', starter: `// runs, oldest first: { commit, order: [test names in the order they ran], failed: [test names] }
// For each test name (A to Z) return { test, verdict, needs }
//  'stable'   never failed
//  'order'    failed at least once, and there is one test X that ran before it in every run where it
//             passed and in no run where it failed. needs = X (A to Z breaks a tie)
//  'broken'   failed in every run of the newest commit it ran in, and no commit has mixed results
//  'flaky'    everything else that failed
// needs is null unless the verdict is 'order'. 'order' needs at least one pass.
function judge(runs) {
  return [];
}`,
 solution: `function judge(runs) {
  const names = [...new Set(runs.flatMap(r => r.order))].sort();
  return names.map(test => {
    const mine = runs.filter(r => r.order.includes(test)).map(r => ({ commit: r.commit, failed: r.failed.includes(test), before: r.order.slice(0, r.order.indexOf(test)) }));
    const bad = mine.filter(r => r.failed), good = mine.filter(r => !r.failed);
    if (!bad.length) return { test, verdict: 'stable', needs: null };
    const needs = good.length ? names.find(x => x !== test && good.every(r => r.before.includes(x)) && !bad.some(r => r.before.includes(x))) : undefined;
    if (needs) return { test, verdict: 'order', needs };
    const mixed = mine.some(r => mine.some(o => o.commit === r.commit && o.failed !== r.failed));
    const last = mine[mine.length - 1].commit;
    const broken = !mixed && mine.filter(r => r.commit === last).every(r => r.failed);
    return { test, verdict: broken ? 'broken' : 'flaky', needs: null };
  });
}`,
 tests: [
 { args: [[{ commit: 'a', order: ['login', 'pay'], failed: [] }, { commit: 'b', order: ['login', 'pay'], failed: ['pay'] }, { commit: 'b', order: ['login', 'pay'], failed: ['pay'] }]], want: [{ test: 'login', verdict: 'stable', needs: null }, { test: 'pay', verdict: 'broken', needs: null }], label: ['Commit b broke the payment', 'Commit b-তে payment ভেঙেছে'] },
 { args: [[{ commit: 'a', order: ['login', 'map'], failed: ['map'] }, { commit: 'a', order: ['login', 'map'], failed: [] }]], want: [{ test: 'login', verdict: 'stable', needs: null }, { test: 'map', verdict: 'flaky', needs: null }], label: ['Same code, two results', 'একই code, দুই রকম ফল'] },
 { args: [[{ commit: 'a', order: ['add', 'list'], failed: [] }, { commit: 'a', order: ['list', 'add'], failed: ['list'] }, { commit: 'b', order: ['add', 'list'], failed: [] }]], want: [{ test: 'add', verdict: 'stable', needs: null }, { test: 'list', verdict: 'order', needs: 'add' }], label: ['The list test uses data that the add test left behind', 'list test-টি add test-এর রেখে যাওয়া data ব্যবহার করে'] },
 { args: [[{ commit: 'a', order: ['x'], failed: ['x'] }, { commit: 'b', order: ['x'], failed: [] }]], want: [{ test: 'x', verdict: 'flaky', needs: null }], label: ['Failed once in the past and passes now', 'আগে একবার ফেল করেছিল, এখন পাস করে'] }] },
        { id: 'percentile-report', type: 'code', minutes: 45, title: ['The average lies: write a load report', 'গড় সত্যি কথা বলে না: load report লিখুন'],
 goal: ['A made-up shop says “average 300 ms, all good” while customers complain. Turn the raw results of a load test into an honest verdict.', 'একটি কাল্পনিক দোকান বলছে “গড় ৩০০ ms, সব ঠিক আছে”। অথচ গ্রাহকরা অভিযোগ করছেন। Load test-এর আসল সংখ্যাগুলো দেখে সৎভাবে বলুন কী অবস্থা।'],
 learn: ['Sort the times. p95 is the value at place ceil(0.95 × n), counting from 1. Leave failed requests out of the times but count them as errors, because a fast error is not a success.', 'সময়গুলো ছোট থেকে বড় সাজান। p95 হলো ceil(0.95 × n) নম্বর জায়গার মান, গোনা শুরু 1 থেকে। যে request কাজ করেনি তার সময় ধরবেন না, কিন্তু error হিসেবে গুনুন। Error তাড়াতাড়ি এলেও তা কাজ হওয়া নয়।'],
 after: ['The breaking point tells the team how much room is left. Test only your own systems: a load test on a stranger’s site is an attack.', 'কত চাপে ভেঙে যায় তা জানলে team বোঝে হাতে আর কতটুকু আছে। এটি শুধু নিজের system-এ করুন। অন্যের সাইটে load test মানে আক্রমণ।'],
 fn: 'loadReport', starter: `// results: [{ users, ms, ok }]    limits: { p95: ms, errors: share like 0.01 }
// Return { steps: [{ users, p50, p95, errors }], breaks: users or null }
//  steps sorted by users. errors = share of failed requests, 3 decimals.
//  p50, p95 from successful requests only; null when there are none.
//  breaks = smallest number of users where p95 is over the limit, is null, or errors are over the limit.
function loadReport(results, limits) {
  return { steps: [], breaks: null };
}`,
 solution: `function loadReport(results, limits) {
  const levels = [...new Set(results.map(r => r.users))].sort((a, b) => a - b);
  const steps = levels.map(users => {
    const all = results.filter(r => r.users === users), times = all.filter(r => r.ok).map(r => r.ms).sort((a, b) => a - b);
    const at = p => times.length ? times[Math.ceil(p * times.length - 1e-9) - 1] : null;
    return { users, p50: at(0.5), p95: at(0.95), errors: Math.round((all.length - times.length) / all.length * 1000) / 1000 };
  });
  const bad = steps.find(s => s.p95 === null || s.p95 > limits.p95 || s.errors > limits.errors);
  return { steps, breaks: bad ? bad.users : null };
}`,
 tests: [
 { args: [[100, 120, 110, 130].map(ms => ({ users: 10, ms, ok: true })), { p95: 500, errors: 0.01 }], want: { steps: [{ users: 10, p50: 110, p95: 130, errors: 0 }], breaks: null }, label: ['Four quick answers', 'চারটি দ্রুত উত্তর'] },
 { args: [[...Array(18).fill(100), 2000, 2100].map(ms => ({ users: 50, ms, ok: true })), { p95: 500, errors: 0.01 }], want: { steps: [{ users: 50, p50: 100, p95: 2000, errors: 0 }], breaks: 50 }, label: ['The average is 295 ms, but two of twenty people wait 2 seconds', 'গড় ২৯৫ ms, কিন্তু প্রতি বিশজনে দুজন ২ সেকেন্ড অপেক্ষা করেন'] },
 { args: [[{ users: 200, ms: 5, ok: false }, { users: 200, ms: 300, ok: true }, { users: 20, ms: 200, ok: true }, { users: 100, ms: 250, ok: true }], { p95: 500, errors: 0.1 }], want: { steps: [{ users: 20, p50: 200, p95: 200, errors: 0 }, { users: 100, p50: 250, p95: 250, errors: 0 }, { users: 200, p50: 300, p95: 300, errors: 0.5 }], breaks: 200 }, label: ['Fast errors are not success', 'তাড়াতাড়ি error এলেও তা কাজ হওয়া নয়'] },
 { args: [[{ users: 9, ms: 1, ok: false }], { p95: 500, errors: 1 }], want: { steps: [{ users: 9, p50: null, p95: null, errors: 1 }], breaks: 9 }, label: ['Nothing worked at all', 'একটিও কাজ করেনি'] }] }
    ]
});
})();
