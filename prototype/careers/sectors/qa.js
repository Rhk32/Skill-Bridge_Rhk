// Sector: software testing (QA). The programs under test are small, made up, and broken on purpose.
(() => {
// Boundary lab: the right fare rule and seven versions with one planted mistake each.
const FARE = { free: ['free', 'বিনামূল্যে'], half: ['half', 'অর্ধেক'], full: ['full', 'পুরো'], no: ['refused', 'বাতিল'] };
const right = a => a < 0 || a > 120 ? 'no' : a <= 4 ? 'free' : a <= 17 ? 'half' : a <= 64 ? 'full' : 'half';
const PLANTED = [
    a => a === 5 ? 'free' : right(a), a => a === 18 ? 'half' : right(a), a => a === 65 ? 'full' : right(a), a => a > 120 ? 'half' : right(a),
    a => a < 0 ? 'free' : right(a), a => a === 17 ? 'full' : right(a), a => a === 4 ? 'half' : right(a)];
const ages = text => [...new Set(String(text).replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d)).split(/[\s,;]+/).filter(x => /^-?\d{1,4}$/.test(x)).map(Number))];
const caught = list => PLANTED.map(p => list.find(a => p(a) !== right(a)));
// Regression lab: risk = chance of breaking x harm. The chance depends on what changed.
const TESTS = [
    { id: 'login', name: ['Log in', 'Login'], min: 4, harm: 5, chance: { pay: 1, photo: 1 } }, { id: 'pay', name: ['Pay for an order', 'Order-এর দাম দেওয়া'], min: 12, harm: 5, chance: { pay: 5, photo: 1 } },
    { id: 'refund', name: ['Refund', 'টাকা ফেরত'], min: 8, harm: 4, chance: { pay: 4, photo: 1 } }, { id: 'cart', name: ['Cart total', 'Cart-এর মোট'], min: 6, harm: 4, chance: { pay: 3, photo: 1 } },
    { id: 'receipt', name: ['Email receipt', 'Email রসিদ'], min: 5, harm: 3, chance: { pay: 3, photo: 1 } }, { id: 'search', name: ['Search', 'Search'], min: 7, harm: 3, chance: { pay: 1, photo: 1 } },
    { id: 'photo', name: ['Profile photo', 'Profile-এর ছবি'], min: 9, harm: 2, chance: { pay: 1, photo: 5 } }, { id: 'about', name: ['About page', 'About পেজ'], min: 2, harm: 1, chance: { pay: 1, photo: 1 } }];
function run(v) {
    const list = TESTS.map(t => ({ ...t, risk: t.harm * t.chance[v.change], time: v.auto === t.id ? 1 : t.min, on: v['t_' + t.id] })), on = list.filter(t => t.on), sum = (l, k) => l.reduce((a, t) => a + t[k], 0);
    return { list, time: sum(on, 'time'), risk: sum(on, 'risk'), all: sum(list, 'risk'), limit: v.change === 'pay' ? 30 : 15 };
}

SkillSectors.add({
    id: 'qa', checkedOn: '2026-12-23',
    intro: ['Learn to find the problems that hurt users, explain them so that they get fixed, and let the computer repeat the boring checks.', 'ব্যবহারকারীর ক্ষতি করে এমন সমস্যা খুঁজতে, ঠিক হয় এমনভাবে বুঝিয়ে লিখতে, আর একঘেয়ে পরীক্ষা কম্পিউটারকে দিয়ে করাতে শিখুন।'],
    jobs: ['Junior software QA (SQA) engineer, manual tester, test automation trainee, API tester, freelance crowd tester (paid by project, so income is not steady).', 'জুনিয়র software QA (SQA) engineer, manual tester, test automation trainee, API tester, freelance crowd tester (project অনুযায়ী টাকা, তাই আয় নিয়মিত নয়)।'],
    start: ['Careful reading and patience. You need no code for the first two modules. Basic JavaScript helps from the fourth one.', 'মন দিয়ে পড়া আর ধৈর্য। প্রথম দুটি মডিউলে code লাগে না। চতুর্থটি থেকে JavaScript-এর ভিত্তি কাজে লাগে।'],
    rules: [
        ['Test your own work, practice sites, or a product you were asked to test. Load tests and automatic tools on someone else’s site can harm it.', 'নিজের কাজ, অনুশীলনের সাইট, বা যে product পরীক্ষা করতে বলা হয়েছে শুধু তা-ই পরীক্ষা করুন। অন্যের সাইটে load test বা স্বয়ংক্রিয় টুল চালালে ক্ষতি হতে পারে।'],
        ['Use made-up data. Never put real customer names, cards or passwords in a test or a bug report.', 'বানানো data ব্যবহার করুন। Test বা bug report-এ আসল গ্রাহকের নাম, card বা password দেবেন না।']
    ],
    university: { buet: ['CSE469 Software Testing and Quality Assurance', 'CSE213 Software Engineering', 'CSE423 Fault Tolerant Systems'], du: ['CSE 4233 Software Testing and Quality Assurance', 'CSE 3101 Software Engineering', 'CSE 3103 Web Engineering and Technology'] },
    resources: {
        syllabus: { name: 'Foundation Level syllabus v4.0.1 (PDF)', by: 'ISTQB', kind: 'book', access: 'free', url: 'https://www.istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf' },
        bug101: { name: 'Bug Reporting 101', by: 'Ministry of Testing', kind: 'course', access: 'mixed', url: 'https://www.ministryoftesting.com/courses/bug-reporting-101', note: ['Some courses on this site need a paid membership. Check before you start', 'এই সাইটের কিছু course-এ টাকার membership লাগে। শুরুর আগে দেখে নিন'] },
        mot99: { name: '99 essential resources for software testers', by: 'Ministry of Testing', kind: 'docs', access: 'free', url: 'https://www.ministryoftesting.com/articles/99-essential-resources-to-help-software-testers', note: ['A reading list. Some links in it lead to member content', 'পড়ার তালিকা। এর কিছু link সদস্যদের জন্য'] },
        umn: { name: 'Introduction to Software Testing', by: 'University of Minnesota, on Coursera', kind: 'course', access: 'paid', url: 'https://www.coursera.org/learn/introduction-software-testing', note: ['Financial aid may be available. Look for a preview or aid link on the page', 'Financial aid পাওয়া যেতে পারে। পেজে preview বা aid-এর link দেখুন'] },
        triangle: { name: 'The Triangle test exercise', by: 'Evil Tester, Alan Richardson', kind: 'lab', access: 'free', url: 'https://testpages.eviltester.com/apps/triangle/triangle-instructions/' },
        exama: { name: 'Sample exam A (PDF)', by: 'ISTQB', kind: 'docs', access: 'free', url: 'https://www.istqb.org/wp-content/uploads/sdm-uploads/ISTQB_CTFL_v4.0_Sample-Exam-A-Questions_v1.7.pdf' },
        ctfl: { name: 'Certified Tester Foundation Level', by: 'ISTQB', kind: 'cert', access: 'paid', url: 'https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0', note: ['The syllabus and sample exams are free, the real exam has a fee that differs by country and provider', 'Syllabus ও নমুনা প্রশ্ন বিনামূল্যে, আসল পরীক্ষার ফি আছে, দেশ ও প্রতিষ্ঠানভেদে আলাদা'] },
        testpages: { name: 'Testing practice pages and apps', by: 'Evil Tester, Alan Richardson', kind: 'lab', access: 'free', url: 'https://testpages.eviltester.com/apps/' },
        sites: { name: 'Awesome sites to test on', by: 'Butch Mayhew, on GitHub', kind: 'lab', access: 'free', url: 'https://github.com/BMayhew/awesome-sites-to-test-on', note: ['A list of practice shops, forms and APIs made for testers, such as Sauce Demo and The Internet', 'Tester-দের জন্য বানানো অনুশীলনের দোকান, form ও API-এর তালিকা, যেমন Sauce Demo ও The Internet'] },
        utest: { name: 'uTest Academy', by: 'uTest', kind: 'course', access: 'account', url: 'https://help.utest.com/faq/what-is-the-utest-academy/', note: ['This help page explains the free training. Paid projects come by invitation and are not certain', 'এই help পেজে বিনামূল্যের training-এর কথা আছে। টাকার project আসে আমন্ত্রণে, নিশ্চিত নয়'] },
        booker: { name: 'Restful Booker, an API with bugs to find', by: 'Mark Winteringham', kind: 'lab', access: 'free', url: 'https://github.com/mwinteringham/restful-booker', note: ['Runs on your own computer. Open source', 'নিজের কম্পিউটারে চলে। Open source'] },
        postman: { name: 'Student programmes and API courses', by: 'Postman Academy', kind: 'course', access: 'account', url: 'https://academy.postman.com/page/students' },
        dojo: { name: 'Challenge: automate an API check', by: 'Ministry of Testing', kind: 'lab', access: 'free', url: 'https://ministryoftesting.com/challenges/1' },
        tau: { name: 'Introduction to Playwright', by: 'Test Automation University', kind: 'course', access: 'account', url: 'https://testautomationu.applitools.com/playwright-intro/' },
        locators: { name: 'Locators', by: 'Playwright docs', kind: 'docs', access: 'free', url: 'https://playwright.dev/docs/locators' },
        cypress: { name: 'Best practices', by: 'Cypress docs', kind: 'docs', access: 'free', url: 'https://docs.cypress.io/app/core-concepts/best-practices' },
        selenium: { name: 'Encouraged behaviours', by: 'Selenium docs', kind: 'docs', access: 'free', url: 'https://selenium.dev/documentation/test_practices/encouraged/' },
        rwa: { name: 'Real World App, a payment app with tests', by: 'Cypress, on GitHub', kind: 'lab', access: 'free', url: 'https://github.com/cypress-io/cypress-realworld-app', note: ['Read the tests of a full app, then run them on your computer', 'পুরো একটি অ্যাপের test পড়ুন, তারপর নিজের কম্পিউটারে চালান'] },
        ci: { name: 'Continuous integration', by: 'Playwright docs', kind: 'docs', access: 'free', url: 'https://playwright.dev/docs/ci' },
        k6: { name: 'k6 performance testing fundamentals', by: 'Grafana Labs', kind: 'course', access: 'free', url: 'https://grafana.com/docs/learning-hub/k6-performance-testing/01-intro/01-course-overview/', note: ['Send load only to your own app or a site that allows it', 'Load শুধু নিজের অ্যাপে বা অনুমতি আছে এমন সাইটে পাঠান'] }
    },
    modules: [
        { id: 'tester-mind', level: 1, title: ['Think like a tester, write like a helper', 'Tester-এর মতো ভাবুন, সাহায্যকারীর মতো লিখুন'],
            why: ['A bug that nobody can repeat does not get fixed. Good reports are how a junior tester earns trust.', 'যে bug কেউ আবার ঘটাতে পারেন না তা ঠিক হয় না। ভালো report দিয়েই একজন নতুন tester আস্থা পান।'],
            plan: [
                { days: 3, text: ['Read the free syllabus chapters on basics and test levels. Test a calculator, a kettle and a login page on paper.', 'বিনামূল্যের syllabus থেকে ভিত্তি ও test level পড়ুন। কাগজে calculator, কেটলি ও login পাতা test করুন।'] },
                { days: 3, text: ['Write 15 bug reports on practice sites. Swap with a friend, who must repeat each bug from your words alone.', 'অনুশীলনের site-এ ১৫টি bug report লিখুন। বন্ধুকে দিন, তিনি শুধু আপনার লেখা পড়ে bug আবার আনবেন।'] },
                { days: 2, text: ['Do the lab. Practise making a bug small: remove one condition at a time until only the needed ones remain.', 'ল্যাবটি করুন। Bug ছোট করার অনুশীলন করুন: একটি করে শর্ত বাদ দিন, দরকারিগুলো বাকি থাকা পর্যন্ত।'] }],
            build: ['A folder of ten bug reports that a developer calls complete, with steps, data, result and picture.', 'দশটি bug report, developer যাকে পূর্ণ বলেন: ধাপ, data, ফল ও ছবি।'],
            done: [
                ['Repeat a bug on demand', 'চাইলেই bug আবার আনতে পারেন'],
                ['Report facts, not anger', 'রাগ নয়, তথ্য লেখেন'],
                ['Explain what tests can never prove', 'Test কখনো কী প্রমাণ করতে পারে না বলতে পারেন']],
            concepts: [
                { name: ['What testing can show', 'পরীক্ষা কী দেখাতে পারে'], text: ['Testing can show that bugs exist. It can never prove that none are left, so you choose where to look.', 'পরীক্ষা দেখাতে পারে bug আছে। একটিও নেই, তা কখনো প্রমাণ করতে পারে না। তাই কোথায় খুঁজবেন বেছে নিতে হয়।'] },
                { name: ['Error, defect, failure', 'Error, defect, failure'], text: ['A person makes an error, the code gets a defect, and the user sees a failure.', 'মানুষ ভুল করেন (error), code-এ ত্রুটি ঢোকে (defect), ব্যবহারকারী সমস্যা দেখেন (failure)।'] },
                { name: ['Test levels', 'পরীক্ষার স্তর'], text: ['One function, parts together, the whole system, then acceptance by the users. The earlier a bug is found, the cheaper it is.', 'একটি function, কয়েকটি অংশ একসঙ্গে, পুরো system, শেষে ব্যবহারকারীর সম্মতি। Bug যত আগে ধরা পড়ে, খরচ তত কম।'] },
                { name: ['The bug report', 'Bug report'], text: ['A clear title, where it happened, numbered steps, what you expected, what you got, and proof.', 'স্পষ্ট শিরোনাম, কোথায় ঘটেছে, ক্রমিক ধাপ, কী আশা করেছিলেন, কী পেলেন, আর প্রমাণ।'] }],
            labs: ['shrink-the-bug'],
            practice: [{ key: 'syllabus', do: ['Read chapter 1. It gives testers a shared set of words.', 'অধ্যায় ১ পড়ুন। Tester-দের সবার বোঝা শব্দগুলো এখানে পাবেন।'] }, { key: 'mot99', do: ['Pick three articles for beginners and take notes.', 'নতুনদের জন্য তিনটি লেখা বেছে note নিন।'] }, { key: 'bug101', do: ['Learn the parts of a report in more depth.', 'Report-এর অংশগুলো আরও গভীরভাবে শিখুন।'] }, { key: 'umn', do: ['A university course, if you want the theory with a teacher.', 'শিক্ষকের সঙ্গে theory চাইলে বিশ্ববিদ্যালয়ের একটি course।'] }] },
        { id: 'test-design', level: 1, title: ['Choose few tests that find much', 'অল্প test, বেশি bug'],
            why: ['You cannot try every input. Test design picks the few that are most likely to fail.', 'সব input চেষ্টা করা যায় না। যেগুলো ভাঙার সম্ভাবনা বেশি, test design সেই কয়টি বেছে দেয়।'],
            plan: [
                { days: 3, text: ['Partitions and boundaries for ten forms: age, date, phone, amount, file size, text in Bangla.', 'দশটি form-এর partition ও boundary: বয়স, তারিখ, ফোন, টাকা, file-এর আকার, বাংলা লেখা।'] },
                { days: 2, text: ['Do the lab. Then decision tables and state diagrams: a discount rule and an order from cart to return.', 'ল্যাবটি করুন। তারপর decision table ও state diagram: ছাড়ের নিয়ম, আর cart থেকে ফেরত পর্যন্ত order।'] },
                { days: 4, text: ['Pairwise testing and coverage. Write 60 test cases for one shop, then cut them to 25 without losing a risk.', 'Pairwise testing ও coverage। একটি দোকানের ৬০টি test case লিখে কোনো ঝুঁকি না হারিয়ে ২৫টিতে নামান।'] }],
            build: ['A test design for one checkout: tables, diagram, 25 cases, and the risk each one covers.', 'একটি checkout-এর test design: টেবিল, diagram, ২৫টি case, আর প্রতিটি কোন ঝুঁকি দেখে।'],
            done: [
                ['Name the edges of any input in a minute', 'এক মিনিটে যেকোনো input-এর সীমা বলতে পারেন'],
                ['Explain why this test and not another', 'এই test কেন, অন্যটি কেন নয় বলতে পারেন'],
                ['Find a rule that the requirement forgot', 'Requirement-এ বাদ পড়া নিয়ম খুঁজে পান']],
            concepts: [
                { name: ['Equivalence partitions', 'Equivalence partition'], text: ['Groups of input that the program should treat the same way. One value from each group is a start.', 'Input-এর দল, যেগুলোকে program একইভাবে দেখার কথা। প্রতিটি দল থেকে একটি মান দিয়ে শুরু করুন।'] },
                { name: ['Boundary values', 'Boundary value'], text: ['Bugs love the edges, because < and <= are easy to mix up. Test the last value of one group and the first of the next.', 'Bug থাকে কিনারায়, কারণ < ও <= গুলিয়ে ফেলা সহজ। এক দলের শেষ মান ও পরের দলের প্রথম মান দেখুন।'] },
                { name: ['Decision table', 'Decision table'], text: ['When rules combine, such as student and weekend, write every combination in a table.', 'একাধিক নিয়ম মিললে, যেমন শিক্ষার্থী ও ছুটির দিন, প্রতিটি মিলন table-এ লিখুন।'] },
                { name: ['State changes', 'অবস্থার বদল'], text: ['An order goes from paid to sent to returned. Try the moves that should be impossible.', 'Order যায় paid থেকে sent, তারপর returned। যে বদল অসম্ভব হওয়ার কথা, সেগুলোও চেষ্টা করুন।'] },
                { name: ['Coverage', 'Coverage'], text: ['It says which code ran during tests. It does not say whether anyone checked the result.', 'Test-এর সময় কোন code চলেছে তা বলে। ফল কেউ মিলিয়েছেন কি না, তা বলে না।'] }],
            labs: ['boundary-hunt'],
            practice: [{ key: 'triangle', do: ['Write your test list on paper before you open the app.', 'অ্যাপ খোলার আগে কাগজে test-এর তালিকা লিখুন।'] }, { key: 'exama', do: ['Answer the test design questions and check the reasons.', 'Test design-এর প্রশ্নগুলোর উত্তর দিয়ে কারণ মেলান।'] }, { key: 'ctfl', do: ['Consider the exam if the jobs you want ask for ISTQB.', 'যে চাকরি চান তাতে ISTQB চাইলে পরীক্ষাটির কথা ভাবুন।'] }] },
        { id: 'explore', level: 1, title: ['Explore a product and judge what matters', 'Product ঘুরে দেখা ও গুরুত্ব বিচার'],
            why: ['Many surprising bugs are outside the script. A curious hour finds them, and a fair ranking gets the right ones fixed.', 'অনেক অদ্ভুত bug লেখা ধাপের বাইরে থাকে। কৌতূহলী এক ঘণ্টা সেগুলো খুঁজে দেয়, আর ঠিক বিচার জরুরিগুলো আগে ঠিক করায়।'],
            plan: [
                { days: 3, text: ['Six exploratory sessions of 60 minutes with a mission, notes and a summary. Use a different attack list each time.', 'লক্ষ্য, নোট ও সারাংশসহ ৬০ মিনিটের ছয়টি exploratory session। প্রতিবার আলাদা আক্রমণের তালিকা নিন।'] },
                { days: 2, text: ['Do the lab. Judge 20 real public bugs from an open project and compare with the team’s own label.', 'ল্যাবটি করুন। Open project-এর ২০টি আসল bug বিচার করে দলের label-এর সঙ্গে মেলান।'] },
                { days: 3, text: ['Accessibility and phones: keyboard, contrast, zoom, slow network, rotation, low battery.', 'Accessibility ও ফোন: keyboard, contrast, zoom, ধীর network, ঘোরানো, কম battery।'] }],
            build: ['A one-page quality report on a practice shop: what is good, the five worst risks, what was not tested.', 'একটি অনুশীলনের দোকানের এক পাতার মান-report: কী ভালো, সবচেয়ে বড় পাঁচ ঝুঁকি, কী test হয়নি।'],
            done: [
                ['Explore with a plan and still be surprised', 'পরিকল্পনা নিয়ে খুঁজেও নতুন কিছু পান'],
                ['Defend a severity with the user’s loss', 'ব্যবহারকারীর ক্ষতি দেখিয়ে severity বোঝাতে পারেন'],
                ['Test with the keyboard only', 'শুধু keyboard দিয়ে test করতে পারেন']],
            concepts: [
                { name: ['Exploratory session', 'Exploratory session'], text: ['Choose one goal and a time, for example “break the checkout in 45 minutes”, and write notes while you test.', 'একটি লক্ষ্য ও সময় ঠিক করুন, যেমন “৪৫ মিনিটে checkout ভাঙব”, আর পরীক্ষার সঙ্গে সঙ্গে note লিখুন।'] },
                { name: ['Useful attacks', 'কাজের কৌশল'], text: ['Empty, very long, Bangla text, emoji, back button, double click, slow network, small screen.', 'খালি, খুব লম্বা, বাংলা লেখা, emoji, back বোতাম, double click, ধীর network, ছোট screen।'] },
                { name: ['Severity', 'Severity'], text: ['How much damage the failure does to the user or the system.', 'সমস্যাটি ব্যবহারকারী বা system-এর কতটা ক্ষতি করে।'] },
                { name: ['Priority', 'Priority'], text: ['How soon it should be fixed. This is a business decision, so the team decides together.', 'কত তাড়াতাড়ি ঠিক করা দরকার। এটি ব্যবসার সিদ্ধান্ত, তাই দল মিলে ঠিক করে।'] },
                { name: ['Access for everyone', 'সবার জন্য ব্যবহারযোগ্য'], text: ['Use the page with only a keyboard, then at 200% zoom. Many bugs show up in five minutes.', 'শুধু keyboard দিয়ে, তারপর ২০০% zoom-এ পেজটি ব্যবহার করুন। পাঁচ মিনিটেই অনেক bug ধরা পড়ে।'] }],
            labs: ['severity-priority'],
            practice: [{ key: 'testpages', do: ['Take one app, test for 30 minutes and write three reports.', 'একটি অ্যাপ নিয়ে ৩০ মিনিট পরীক্ষা করুন, তিনটি report লিখুন।'] }, { key: 'sites', do: ['Choose a practice shop from the list and test the checkout.', 'তালিকা থেকে একটি অনুশীলনের দোকান বেছে checkout পরীক্ষা করুন।'] }, { key: 'utest', do: ['Learn how crowd testing works before you join a project.', 'Project-এ যোগ দেওয়ার আগে crowd testing কীভাবে চলে জানুন।'] }] },
        { id: 'api-testing', level: 2, title: ['Test the API behind the screen', 'Screen-এর পেছনের API পরীক্ষা'],
            why: ['API checks are fast and stable. They also reach rules that the screen hides.', 'API পরীক্ষা দ্রুত ও স্থির। Screen যে নিয়ম আড়াল করে তাও এখানে ধরা যায়।'],
            plan: [
                { days: 3, text: ['Learn HTTP and one API tool. Cover one practice API: every method, wrong types, missing fields, no login.', 'HTTP ও একটি API tool শিখুন। একটি অনুশীলনের API পুরো দেখুন: প্রতিটি method, ভুল type, না থাকা field, login ছাড়া।'] },
                { days: 3, text: ['Do the lab. Then find ten bugs in the training API that has bugs on purpose.', 'ল্যাবটি করুন। তারপর ইচ্ছা করে bug রাখা প্রশিক্ষণের API-তে দশটি bug খুঁজুন।'] },
                { days: 4, text: ['Learn enough JavaScript to write 30 API checks in code, with their own data and clean-up.', '৩০টি API যাচাই code-এ লেখার মতো JavaScript শিখুন, নিজের data ও পরিষ্কার করাসহ।'] }],
            build: ['An API test suite for a practice shop that creates its own data and can run twice in a row.', 'অনুশীলনের দোকানের API test suite, নিজের data নিজে বানায়, পরপর দুবার চালানো যায়।'],
            done: [
                ['Test an API from its contract alone', 'শুধু contract দেখে API test করতে পারেন'],
                ['Tell a wrong status from a wrong rule', 'ভুল status আর ভুল নিয়ম আলাদা করতে পারেন'],
                ['Check the data, not only the reply', 'শুধু উত্তর নয়, data-ও যাচাই করেন']],
            concepts: [
                { name: ['The contract', 'চুক্তি'], text: ['The documentation is the promise. Every sentence in it can become a test.', 'Documentation হলো কথা দেওয়া। এর প্রতিটি বাক্য থেকেই test হয়।'] },
                { name: ['Status codes', 'Status code'], text: ['201 created, 400 bad input, 401 not logged in, 404 not found, 409 clash. A wrong code misleads every app that uses the API.', '২০১ তৈরি হয়েছে, ৪০০ ভুল input, ৪০১ login নেই, ৪০৪ পাওয়া যায়নি, ৪০৯ সংঘর্ষ। ভুল code দিলে API ব্যবহার করা সব অ্যাপ ভুল বোঝে।'] },
                { name: ['Negative tests', 'উল্টো পরীক্ষা'], text: ['Send what is not allowed: missing fields, zero, text instead of a number, no key.', 'যা অনুমোদিত নয় তা-ই পাঠান: খালি ঘর, শূন্য, সংখ্যার জায়গায় লেখা, key ছাড়া।'] },
                { name: ['State', 'অবস্থা'], text: ['Create, read, change, delete, then read again. Check the data and not only the reply.', 'তৈরি, পড়া, বদল, মোছা, আবার পড়া। শুধু উত্তর নয়, data-ও মিলিয়ে দেখুন।'] }],
            labs: ['api-bugs'],
            practice: [{ key: 'booker', do: ['Find five bugs in this API and write one report each.', 'এই API-তে পাঁচটি bug খুঁজে প্রতিটির report লিখুন।'] }, { key: 'postman', do: ['Learn collections and automatic checks.', 'Collection ও স্বয়ংক্রিয় check শিখুন।'] }, { key: 'dojo', do: ['Write your first automated API check.', 'প্রথম স্বয়ংক্রিয় API check লিখুন।'] }] },
        { id: 'ui-automation', level: 2, title: ['Automate the screen without pain', 'ঝামেলা ছাড়া screen automation'],
            why: ['Automated tests that break with every design change are soon ignored. Good locators and waits keep them alive.', 'ডিজাইন বদলালেই ভাঙে এমন test কেউ আর দেখেন না। ভালো locator আর ঠিকভাবে অপেক্ষা করলে test টিকে থাকে।'],
            plan: [
                { days: 3, text: ['Playwright from its own guide: run, record, debug, trace. Do the locator lab.', 'Playwright তার নিজের guide থেকে: চালানো, record, debug, trace। Locator ল্যাবটি করুন।'] },
                { days: 4, text: ['Automate eight user journeys with clean data, waits on conditions and no sleep. Add page objects when code repeats.', 'আটটি ব্যবহারের পথ automate করুন: পরিষ্কার data, শর্তের অপেক্ষা, sleep নয়। Code বারবার এলে page object দিন।'] },
                { days: 4, text: ['Do the flaky-test lab. Run your suite 20 times, in random order and in parallel. Fix every cause.', 'Flaky test ল্যাবটি করুন। Suite ২০ বার চালান, এলোমেলো ক্রমে ও একসঙ্গে। প্রতিটি কারণ ঠিক করুন।'] }],
            build: ['A screen test suite that passes 20 of 20 runs, with a trace for each failure.', '২০ বারে ২০ বার পাস করা screen test suite, প্রতিটি ব্যর্থতার trace-সহ।'],
            done: [
                ['Write a locator that survives a redesign', 'নতুন design-এও টিকে থাকা locator লিখতে পারেন'],
                ['Never use a fixed sleep', 'নির্দিষ্ট sleep কখনো ব্যবহার করেন না'],
                ['Decide what not to automate', 'কী automate করবেন না ঠিক করতে পারেন']],
            concepts: [
                { name: ['Locator', 'Locator'], text: ['How a test finds an element. Prefer what users notice (role and name) or a test id. Avoid position and style.', 'Test যেভাবে element খুঁজে পায়। ব্যবহারকারী যা দেখেন (role ও নাম) বা test id নিন। অবস্থান ও style এড়ান।'] },
                { name: ['Waiting', 'অপেক্ষা'], text: ['Wait for a result, such as “Saved” on the screen. A fixed sleep is too short today and too long tomorrow.', 'ফলের জন্য অপেক্ষা করুন, যেমন screen-এ “Saved” দেখা। নির্দিষ্ট sleep আজ কম হয়, কাল বেশি।'] },
                { name: ['Independent tests', 'স্বাধীন test'], text: ['Each test makes its own data and can run alone, in any order.', 'প্রতিটি test নিজের data নিজে বানায়, একা ও যেকোনো ক্রমে চলতে পারে।'] },
                { name: ['Page object', 'Page object'], text: ['Keep the locators of one page in one place, so a change needs one repair.', 'এক পেজের locator এক জায়গায় রাখুন, তাহলে বদল এলে এক জায়গায় ঠিক করলেই হয়।'] },
                { name: ['Flaky test', 'Flaky test'], text: ['It passes and fails without any change in the code. Find the cause. Running it again only hides it.', 'Code না বদলালেও কখনো পাস, কখনো ফেল। কারণ খুঁজুন। আবার চালালে সমস্যা শুধু আড়াল হয়।'] }],
            labs: ['strong-locators', 'flaky-finder'],
            practice: [{ key: 'locators', do: ['Read the recommended order of locators.', 'কোন locator আগে নেওয়া উচিত পড়ুন।'] }, { key: 'tau', do: ['Follow the course and automate one login.', 'Course ধরে একটি login automate করুন।'] }, { key: 'cypress', do: ['Compare its advice on selecting elements.', 'Element বাছার পরামর্শ তুলনা করুন।'] }, { key: 'selenium', do: ['Useful if a job asks for Selenium.', 'চাকরিতে Selenium চাইলে কাজে লাগবে।'] }, { key: 'rwa', do: ['See how a big test suite is arranged.', 'বড় test suite কীভাবে সাজানো হয় দেখুন।'] }] },
        { id: 'release', level: 3, title: ['Regression, speed and release', 'Regression, গতি ও release'],
            why: ['Before a release there is never time for everything. You choose the checks and explain what was left out.', 'Release-এর আগে সবকিছু দেখার সময় থাকে না। আপনি check বাছবেন, আর কী বাদ গেল তা জানাবেন।'],
            plan: [
                { days: 3, text: ['Do the lab. Run fast tests on every push and slow ones at night. Read a failed build and name the owner.', 'ল্যাবটি করুন। দ্রুত test প্রতি push-এ, ধীরগুলো রাতে চালান। ব্যর্থ build পড়ে কার দায়িত্ব বলুন।'] },
                { days: 3, text: ['Write a test plan and a release note for a made-up product. Say go or no-go with reasons.', 'কাল্পনিক product-এর test plan ও release note লিখুন। কারণসহ ছাড়বেন কি না বলুন।'] }],
            build: ['A CI pipeline with tests in the right order and a report page the whole team can read.', 'সঠিক ক্রমের test-সহ CI pipeline আর পুরো দলের পড়ার মতো report পাতা।'],
            done: [
                ['Choose tests for a change in ten minutes', 'দশ মিনিটে একটি বদলের test বাছতে পারেন'],
                ['Explain a risk to a manager in one sentence', 'এক বাক্যে manager-কে ঝুঁকি বোঝাতে পারেন'],
                ['Say no-go when the facts demand it', 'তথ্য বললে release-এ না বলতে পারেন']],
            concepts: [
                { name: ['Regression', 'Regression'], text: ['Something that worked breaks because of a change elsewhere.', 'অন্য কোথাও বদলের কারণে আগে ঠিক থাকা কিছু ভেঙে যাওয়া।'] },
                { name: ['Risk', 'ঝুঁকি'], text: ['Chance of breaking × harm if it breaks. Test the highest first.', 'ভাঙার সম্ভাবনা × ভাঙলে ক্ষতি। সবচেয়ে বেশিটি আগে পরীক্ষা করুন।'] },
                { name: ['What to automate', 'কী automate করবেন'], text: ['Checks that run often, are stable and have a clear answer. Leave looks and first impressions to people.', 'যা বারবার চলে, কম বদলায়, উত্তর স্পষ্ট। দেখতে কেমন বা প্রথম অনুভূতি মানুষের জন্য রাখুন।'] },
                { name: ['CI', 'CI'], text: ['A server runs the tests after every change and tells the team within minutes.', 'প্রতিটি বদলের পর একটি server test চালায়, কয়েক মিনিটে দলকে জানায়।'] },
                { name: ['Load test', 'Load test'], text: ['Raise the number of pretend users step by step. Look at the slowest 5% too, because the average hides them.', 'কাল্পনিক ব্যবহারকারী ধাপে ধাপে বাড়ান। সবচেয়ে ধীর ৫%-ও দেখুন, কারণ গড় তাঁদের আড়াল করে।'] }],
            labs: ['regression-pick'],
            practice: [{ key: 'ci', do: ['Make your tests run on every push to GitHub.', 'GitHub-এ প্রতিটি push-এ test চালু করুন।'] }, { key: 'k6', do: ['Load test an app on your own computer and write down where it slows.', 'নিজের কম্পিউটারের একটি অ্যাপে load test করে কোথায় ধীর হয় লিখুন।'] }] },
        { id: 'speed-and-attack', level: 3, title: ['Speed, security and the tester’s career', 'গতি, নিরাপত্তা ও tester-এর পেশা'],
            why: ['A shop that is correct but slow or open to attack still fails. Testers who can measure both are hard to replace.', 'সঠিক কিন্তু ধীর বা অরক্ষিত দোকানও ব্যর্থ। যে tester দুটিই মাপতে পারেন তাঁর বিকল্প কম।'],
            plan: [
                { days: 3, text: ['Learn k6 on your own local app: ramp up, hold, spike. Do the percentile lab and read your own results with it.', 'নিজের local app-এ k6 শিখুন: ধীরে বাড়ানো, ধরে রাখা, হঠাৎ চাপ। Percentile ল্যাব করে নিজের ফল পড়ুন।'] },
                { days: 3, text: ['Security checks for testers on your own app or a training app: rights, input, sessions, files. Never on other people’s sites.', 'নিজের app বা প্রশিক্ষণের app-এ tester-এর নিরাপত্তা যাচাই: অধিকার, input, session, file। অন্যের site-এ কখনো নয়।'] },
                { days: 5, text: ['Finish the final project: plan, 20 cases, five reports, ten API checks, three screen tests in CI.', 'চূড়ান্ত project শেষ করুন: plan, ২০টি case, পাঁচটি report, দশটি API যাচাই, CI-তে তিনটি screen test।'] },
                { days: 3, text: ['Take the free sample exam of a known certificate. Practise ten interview tasks, such as “test this lift”.', 'পরিচিত certificate-এর বিনামূল্যের sample পরীক্ষা দিন। “এই lift test করুন”-এর মতো দশটি interview কাজ অনুশীলন করুন।'] }],
            build: ['The full sector project with a speed page and a list of ten abuse tests.', 'সেক্টরের পুরো project, গতির পাতা ও দশটি অপব্যবহারের test-সহ।'],
            done: [
                ['Read p95 and explain who suffers', 'p95 পড়ে কার কষ্ট হয় বলতে পারেন'],
                ['Load-test only systems you own or may test', 'শুধু নিজের বা অনুমতির system-এ load test করেন'],
                ['Test any object in an interview with structure', 'Interview-তে যেকোনো জিনিস গুছিয়ে test করতে পারেন']],
            concepts: [
 { name: ['Percentile', 'Percentile'], text: ['p95 = 800 ms means 95 of 100 requests took 800 ms or less. An average hides the slow ones.', 'p95 = 800 ms মানে ১০০টির ৯৫টি request ৮০০ ms বা কমে শেষ। গড় ধীরগুলো লুকায়।'] },
 { name: ['Load shapes', 'চাপের ধরন'], text: ['Steady load finds slow code. A spike finds missing limits. A long soak finds leaks.', 'স্থির চাপ ধীর code ধরে। হঠাৎ চাপ সীমা না থাকা ধরে। লম্বা সময়ের চাপ leak ধরে।'] },
 { name: ['Abuse case', 'অপব্যবহারের ঘটনা'], text: ['A user story from the enemy’s side: as another customer, I want to open your invoice.', 'শত্রুর দিক থেকে user story: অন্য গ্রাহক হয়ে আমি আপনার invoice খুলতে চাই।'] }],
            labs: ['percentile-report'],
            practice: [{ key: 'k6', do: ['Write your first load test against your own local app.', 'নিজের local app-এ প্রথম load test লিখুন।'] }, { key: 'exama', do: ['Try the sample questions and study each wrong answer.', 'Sample প্রশ্ন করুন, প্রতিটি ভুল উত্তর পড়ুন।'] }] }
    ],
    project: ['Choose a practice shop from the list of sites made for testers. Write a one-page test plan with the risks, 20 test cases, five good bug reports, ten API checks and three automated screen tests that run in CI. Put it on GitHub with a short note on what you did not test and why.', 'Tester-দের জন্য বানানো সাইটের তালিকা থেকে একটি অনুশীলনের দোকান বাছুন। ঝুঁকিসহ এক পাতার test plan, ২০টি test case, পাঁচটি ভালো bug report, দশটি API check আর CI-তে চলে এমন তিনটি automated screen test লিখুন। কী পরীক্ষা করেননি ও কেন, ছোট একটি নোটসহ GitHub-এ রাখুন।'],
    questions: [
        { q: ['A developer says “it works on my machine”. What do you do?', 'Developer বললেন “আমার machine-এ তো চলে”। কী করবেন?'], a: ['I repeat it myself and compare the differences: version, browser, data, language, account. Then I add the exact conditions and a recording to the report. I look for the difference between the two machines and do not argue about who is right.', 'নিজে আবার ঘটাব, তারপর পার্থক্য মেলাব: version, browser, data, ভাষা, account। এরপর ঠিক শর্ত আর একটি recording report-এ যোগ করব। কে ঠিক তা নিয়ে তর্ক না করে দুই machine-এর পার্থক্য খুঁজব।'] },
        { q: ['Give an example of high severity but low priority.', 'Severity বেশি কিন্তু priority কম, এমন উদাহরণ দিন।'], a: ['The app crashes on a very old phone model that no active user has. The damage is total for that phone, but fixing it can wait. The team should still write the decision down.', 'কোনো সক্রিয় ব্যবহারকারীর নেই এমন পুরোনো phone-এ অ্যাপ crash করে। সেই phone-এ ক্ষতি পুরোপুরি, কিন্তু ঠিক করা পরে হলেও চলে। তবু সিদ্ধান্তটি লিখে রাখা উচিত।'] },
        { q: ['A field accepts 1 to 100. Which values do you try?', 'একটি ঘরে ১ থেকে ১০০ নেওয়া যায়। কোন মান দেবেন?'], a: ['0, 1, 100 and 101 at the edges, one value from the middle, then empty, a decimal, text, a negative number and Bangla digits. I would ask what should happen for the last ones if the document does not say.', 'কিনারায় ০, ১, ১০০, ১০১, মাঝের একটি মান, তারপর খালি, দশমিক, লেখা, ঋণাত্মক সংখ্যা ও বাংলা অঙ্ক। শেষেরগুলোতে কী হওয়ার কথা document-এ না থাকলে জিজ্ঞাসা করব।'] },
        { q: ['Should we automate everything?', 'সবকিছু কি automate করা উচিত?'], a: ['No. Automation repeats what we already know to check. It pays off for stable checks that run often. New features, layout and “does this feel right?” still need a person who explores.', 'না। যা যাচাই করতে হবে আগেই জানি, automation শুধু তা-ই বারবার করে। কম বদলায় ও ঘন ঘন চলে এমন check-এ লাভ। নতুন feature, layout ও “ব্যবহারে ঠিক লাগছে তো?” দেখতে মানুষ লাগে।'] }
    ],
    labs: [
        { id: 'boundary-hunt', type: 'studio', sticky: true, minutes: 13, title: ['Catch seven bugs with few numbers', 'অল্প সংখ্যা দিয়ে সাতটি bug ধরুন'],
            goal: ['A made-up city bus app sets the fare by age: 0 to 4 free, 5 to 17 half, 18 to 64 full, 65 to 120 half. Any other age must be refused. Seven developers each made one mistake, so there are seven broken versions. Type ages, separated by commas, and see how many versions your tests catch.', 'একটি কাল্পনিক বাসের অ্যাপ বয়স দেখে ভাড়া ঠিক করে: ০ থেকে ৪ বিনামূল্যে, ৫ থেকে ১৭ অর্ধেক, ১৮ থেকে ৬৪ পুরো, ৬৫ থেকে ১২০ অর্ধেক। অন্য বয়স বাতিল। সাতজন developer একটি করে ভুল করেছেন, তাই সাতটি ভাঙা version আছে। কমা দিয়ে বয়স লিখুন, দেখুন আপনার test কয়টি version ধরে।'],
            learn: ['Ages inside one group behave the same, so one of them speaks for all. Mistakes sit at the edges, where < was written in place of <=.', 'এক দলের ভেতরের সব বয়স একই আচরণ করে, তাই একটিই যথেষ্ট। ভুল থাকে কিনারায়, যেখানে <=-এর জায়গায় < লেখা হয়েছে।'],
            controls: [{ id: 'values', label: ['Ages to test', 'যে বয়সগুলো পরীক্ষা করবেন'], type: 'text', value: '30', max: 160 }],
            view: (v, pick) => {
                const list = ages(v.values), hit = caught(list), found = hit.filter(x => x !== undefined).length, edges = [[-12, 4], [0, 92], [5, 180], [18, 300], [65, 430], [121, 510], [132, 596]], X = x => { const a = Math.max(-11.5, Math.min(131.5, x)), k = edges.findIndex(([e]) => a < e), [[a0, x0], [a1, x1]] = [edges[k - 1], edges[k]]; return x0 + (a - a0) / (a1 - a0) * (x1 - x0); }, zone = (a, b, key, color) => `<rect x="${X(a)}" y="46" width="${X(b) - X(a)}" height="34" fill="${color}"/>${b - a > 4 ? `<text x="${(X(a) + X(b)) / 2}" y="69" text-anchor="middle" font-size="16" font-weight="700" fill="#fff">${pick(FARE[key])}</text>` : ''}`;
                return `<svg viewBox="0 0 600 112" width="100%" role="img" aria-label="age line">${zone(-11.5, 0, 'no', '#8a8f94')}${zone(0, 5, 'free', '#2f8f5b')}${zone(5, 18, 'half', '#d08a1f')}${zone(18, 65, 'full', '#3569b7')}${zone(65, 121, 'half', '#d08a1f')}${zone(121, 131.5, 'no', '#8a8f94')}${[[0, 0], [5, 5], [18, 18], [65, 65], [121, 121]].map(([x, t]) => `<text x="${X(x)}" y="102" text-anchor="middle" font-size="16" fill="var(--ink-soft)">${t}</text>`).join('')}${list.map(a => `<line x1="${X(a + .5)}" x2="${X(a + .5)}" y1="24" y2="80" stroke="var(--ink)" stroke-width="2"/><circle cx="${X(a + .5)}" cy="20" r="7" fill="${PLANTED.some(p => p(a) !== right(a)) ? '#c0392b' : 'var(--ink-soft)'}"/>`).join('')}</svg>
<p>${pick(['The first age of each group is written below it. The line is not to scale.', 'প্রতিটি দলের প্রথম বয়স নিচে লেখা। রেখাটি মাপ অনুযায়ী আঁকা নয়।'])}</p><p>${pick(['Tests', 'Test'])}: <b>${list.length}</b> · ${pick(['broken versions caught', 'ধরা পড়া ভাঙা version'])}: <b>${found} / 7</b></p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px">${hit.map((a, i) => `<div style="border:2px solid ${a === undefined ? 'var(--line)' : '#c0392b'};border-radius:10px;padding:8px 12px"><b>${pick(['Version', 'Version'])} ${'ABCDEFG'[i]}</b><br>${a === undefined ? pick(['Looks correct so far', 'এখনো ঠিক মনে হচ্ছে']) : `${pick(['Age', 'বয়স'])} ${a}: ${pick(FARE[PLANTED[i](a)])}, ${pick(['should be', 'হওয়ার কথা'])} ${pick(FARE[right(a)])}`}</div>`).join('')}</div>`;
            },
            tasks: [
                { text: ['Put one age from each of the four fare groups', 'ভাড়ার চারটি দল থেকে একটি করে বয়স দিন'], hint: ['For example 2, 10, 30, 70. How many versions still look correct?', 'যেমন 2, 10, 30, 70। কয়টি version এখনো ঠিক মনে হচ্ছে?'], check: v => { const l = ages(v.values); return [[0, 4], [5, 17], [18, 64], [65, 120]].every(([a, b]) => l.some(x => x >= a && x <= b)); } },
                { text: ['Catch at least three broken versions', 'অন্তত তিনটি ভাঙা version ধরুন'], hint: ['Try the first age of a group, such as 18.', 'একটি দলের প্রথম বয়স দিন, যেমন 18।'], check: v => caught(ages(v.values)).filter(x => x !== undefined).length >= 3 },
                { text: ['Catch all seven', 'সাতটিই ধরুন'], hint: ['Both sides of every edge. Two edges lie outside the four groups: just below 0 and just above 120.', 'প্রতিটি কিনারার দুই পাশ। দুটি কিনারা চার দলের বাইরে: ০-এর ঠিক নিচে ও ১২০-এর ঠিক ওপরে।'], check: v => caught(ages(v.values)).every(x => x !== undefined) },
                { text: ['Catch all seven with seven tests', 'মাত্র সাতটি test দিয়ে সাতটিই ধরুন'], hint: ['Remove every number with a grey dot. It caught nothing here.', 'ধূসর বিন্দুওয়ালা সংখ্যা সরান। এখানে সেটি কিছু ধরেনি।'], check: v => ages(v.values).length <= 7 && caught(ages(v.values)).every(x => x !== undefined) }],
            solution: [{ values: '2, 10, 30, 70' }, { values: '2, 10, 30, 70, 5, 18, 65' }, { values: '-1, 0, 4, 5, 17, 18, 64, 65, 120, 121' }, { values: '-1, 4, 5, 17, 18, 65, 121' }],
            after: ['In real work you do not know the planted mistakes, so keep both sides of every edge: ten tests here, not seven. Trying tests against broken versions has a name, mutation testing.', 'আসল কাজে ভুল কোথায় জানা থাকে না, তাই প্রতিটি কিনারার দুই পাশই রাখুন: এখানে সাতটি নয়, দশটি test। ভাঙা version দিয়ে test যাচাই করার নাম mutation testing।'] },
        { id: 'severity-priority', type: 'triage', minutes: 9, title: ['How bad, and how soon?', 'কতটা ক্ষতি, আর কত তাড়াতাড়ি?'],
            goal: ['ShebaCare is a made-up clinic app with 4,000 users. A new version goes out tomorrow. Sort the open bugs. Severity is the damage. Priority is how soon to fix.', 'ShebaCare একটি কাল্পনিক clinic-এর অ্যাপ, ব্যবহারকারী ৪,০০০। কাল নতুন version আসবে। খোলা bug-গুলো সাজান। Severity মানে ক্ষতি। Priority মানে কত তাড়াতাড়ি ঠিক করতে হবে।'],
            learn: ['Ask two separate questions. When it happens, how bad is it for that person? Then, given how many people meet it and when, how soon must it be fixed?', 'দুটি আলাদা প্রশ্ন করুন। ঘটলে সেই মানুষটির কতটা ক্ষতি? তারপর, কতজন ও কখন এর মুখে পড়বেন তা ভেবে, কত তাড়াতাড়ি ঠিক করা দরকার?'],
            columns: [['Bug', 'Bug'], ['Who meets it', 'কার সঙ্গে ঘটে']],
            labels: [{ id: 'hh', text: ['Severe, fix now', 'ক্ষতি বড়, এখনই'] }, { id: 'hl', text: ['Severe, can wait', 'ক্ষতি বড়, পরে হলেও চলে'] }, { id: 'lh', text: ['Minor, fix now', 'ক্ষতি ছোট, এখনই'] }, { id: 'll', text: ['Minor, can wait', 'ক্ষতি ছোট, পরে হলেও চলে'] }],
            items: [
                { cells: [['A patient can open another patient’s test report', 'এক রোগী অন্য রোগীর test report খুলতে পারেন'], ['Anyone who changes a number in the link', 'Link-এর সংখ্যা বদলালে যে কেউ']], answer: 'hh', why: ['Private health data leaks. The release must stop.', 'স্বাস্থ্যের ব্যক্তিগত তথ্য ফাঁস হয়। Release থামাতে হবে।'] },
                { cells: [['The clinic’s name is misspelled on the start screen', 'শুরুর screen-এ clinic-এর নামের বানান ভুল'], ['Everybody, every time', 'সবাই, প্রতিবার']], answer: 'lh', why: ['Nothing breaks, but every user sees it and it is a two-minute repair.', 'কিছু ভাঙে না, কিন্তু সবাই দেখেন, আর ঠিক করতে দুই মিনিট।'] },
                { cells: [['The app crashes when the phone’s date is set to the year 2099', 'Phone-এর তারিখ ২০৯৯ সালে দিলে অ্যাপ crash করে'], ['A tester who tried it on purpose', 'ইচ্ছা করে চেষ্টা করা একজন tester']], answer: 'hl', why: ['A crash is severe, but real users do not do this. Write it down for later.', 'Crash বড় ক্ষতি, তবে আসল ব্যবহারকারী এমন করেন না। পরে দেখার জন্য লিখে রাখুন।'] },
                { cells: [['A medicine reminder arrives one hour late', 'ওষুধের reminder এক ঘণ্টা দেরিতে আসে'], ['All users with reminders, about 1,500', 'Reminder চালু রাখা সবাই, প্রায় ১,৫০০ জন']], answer: 'hh', why: ['Late medicine can harm health, and many people are affected.', 'দেরিতে ওষুধ স্বাস্থ্যের ক্ষতি করতে পারে, আর অনেকে এর মুখে পড়েন।'] },
                { cells: [['An icon is one pixel too low on the “About us” page', '“About us” পেজে একটি icon এক pixel নিচে'], ['Few people open the page', 'অল্প মানুষ পেজটি খোলেন']], answer: 'll', why: ['Nobody is stopped and hardly anyone sees it.', 'কারও কাজ আটকায় না, প্রায় কেউ দেখেনও না।'] },
                { cells: [['The yearly report for the accountant shows wrong totals', 'হিসাবরক্ষকের বার্ষিক report-এ মোট ভুল'], ['One person, next needed in 11 months', 'একজন, আবার লাগবে ১১ মাস পরে']], answer: 'hl', why: ['Wrong money totals are severe. There is time, but give it a date.', 'টাকার মোট ভুল হওয়া বড় ক্ষতি। হাতে সময় আছে, তবে একটি তারিখ দিন।'] },
                { cells: [['The offer banner for tomorrow’s free check-up has a wrong colour', 'কালকের বিনামূল্যের check-up-এর banner-এর রং ভুল'], ['All visitors tomorrow. The sponsor is watching', 'কাল সব দর্শক। Sponsor-ও দেখবেন']], answer: 'lh', why: ['Colour harms nobody, but after tomorrow the repair is useless.', 'রঙে কারও ক্ষতি নেই, কিন্তু কালকের পর ঠিক করে লাভ নেই।'] },
                { cells: [['Extra empty space below a long list in old Android versions', 'পুরোনো Android-এ লম্বা তালিকার নিচে বাড়তি ফাঁকা জায়গা'], ['About 20 users', 'প্রায় ২০ জন']], answer: 'll', why: ['It looks untidy and everything still works.', 'দেখতে অগোছালো, তবে সব কাজ করে।'] }],
            after: ['You recommend, and the product owner decides the priority. Give the facts that help: how many people, how often, since when, and whether there is another way to do the task.', 'আপনি পরামর্শ দেন, priority ঠিক করেন product owner। কাজে লাগার তথ্য দিন: কতজন, কত ঘন ঘন, কবে থেকে, আর কাজটি অন্যভাবে করা যায় কি না।'] },
        { id: 'api-bugs', type: 'request', minutes: 15, title: ['The documents promise, does the API obey?', 'Document কথা দেয়, API কি মানে?'],
            goal: ['A made-up room booking API has four bugs. Read its rules with GET /docs, then prove each broken promise. At the end check that version 2 is really repaired.', 'একটি কাল্পনিক room booking API-তে চারটি bug আছে। GET /docs দিয়ে নিয়ম পড়ুন, তারপর প্রতিটি ভাঙা কথা প্রমাণ করুন। শেষে version 2 সত্যিই ঠিক হয়েছে কি না দেখুন।'],
            learn: ['Take one sentence of the document, send a request that tests it, and compare the status code and the data with the promise. A friendly 201 can be the bug.', 'Document-এর একটি বাক্য নিন, সেটি যাচাই করে এমন request পাঠান, status code ও data মেলান। সুন্দর একটি 201-ই bug হতে পারে।'],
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
                { text: ['Read the rules, then make one correct booking', 'নিয়ম পড়ুন, তারপর একটি সঠিক booking করুন'], hint: ['Send the first two saved requests.', 'প্রথম দুটি সংরক্ষিত request পাঠান।'], check: c => c.log.some(x => x.req.path === '/docs') && c.log.some(x => x.req.method === 'POST' && x.res.status === 201 && x.res.body.people >= 1) },
                { text: ['Make version 1 accept a number of people that the rules forbid', 'নিয়মে মানা এমন মানুষের সংখ্যা version 1-কে দিয়ে গ্রহণ করান'], hint: ['The allowed range is 1 to 8. Which two values sit just outside it?', 'অনুমোদিত ১ থেকে ৮। ঠিক বাইরের দুটি মান কী?'], check: c => /^\/v1/.test(c.req.path) && c.req.method === 'POST' && c.res.status === 201 && c.req.json.people < 1 },
                { text: ['Get a wrong status code for a booking that does not exist', 'নেই এমন booking-এর জন্য ভুল status code বের করুন'], hint: ['Read booking 999 from /v1. What do the rules promise?', '/v1 থেকে 999 নম্বর booking পড়ুন। নিয়মে কী লেখা?'], check: c => /^\/v1\/bookings\/\d+$/.test(c.req.path) && c.req.method === 'GET' && c.res.status === 200 && !c.res.body.id },
                { text: ['Get two bookings for the same room on the same day in version 1', 'Version 1-এ একই room, একই দিনে দুটি booking করান'], hint: ['Room A1 is taken on day 5. Try to book it again.', 'Room A1 পাঁচ তারিখে নেওয়া। আবার book করে দেখুন।'], check: c => /^\/v1/.test(c.req.path) && c.req.method === 'POST' && c.res.status === 201 && c.state.rows.filter(r => r.room === c.res.body.room && r.day === c.res.body.day).length > 1 },
                { text: ['Find the most dangerous one: delete a booking without being staff', 'সবচেয়ে বিপজ্জনকটি খুঁজুন: কর্মী না হয়েও booking মুছুন'], hint: ['Use the last saved request and remove one line.', 'শেষ সংরক্ষিত request নিয়ে একটি লাইন মুছুন।'], check: c => /^\/v1/.test(c.req.path) && c.req.method === 'DELETE' && c.res.status === 204 && c.req.headers['x-key'] !== 'staff-55' },
                { text: ['Test the repair: get 400, 401, 404 and 409 from version 2', 'সংশোধন যাচাই করুন: version 2 থেকে 400, 401, 404 ও 409 পান'], hint: ['Send your four attacks again with /v2 in place of /v1.', 'আপনার চারটি আক্রমণ /v1-এর জায়গায় /v2 দিয়ে আবার পাঠান।'], check: c => [400, 401, 404, 409].every(code => c.log.some(x => /^\/v2\/bookings/.test(x.req.path) && x.res.status === code)) }],
            solution: ['GET /docs HTTP/1.1', 'POST /v1/bookings HTTP/1.1\nContent-Type: application/json\n\n{"room":"A1","day":12,"people":3}', 'POST /v1/bookings HTTP/1.1\nContent-Type: application/json\n\n{"room":"C3","day":9,"people":0}', 'GET /v1/bookings/999 HTTP/1.1', 'POST /v1/bookings HTTP/1.1\nContent-Type: application/json\n\n{"room":"A1","day":5,"people":2}', 'DELETE /v1/bookings/2 HTTP/1.1', 'POST /v2/bookings HTTP/1.1\nContent-Type: application/json\n\n{"room":"C3","day":20,"people":0}', 'DELETE /v2/bookings/1 HTTP/1.1', 'GET /v2/bookings/999 HTTP/1.1', 'POST /v2/bookings HTTP/1.1\nContent-Type: application/json\n\n{"room":"A1","day":5,"people":2}'],
            after: ['You tested again after the repair, which is called confirmation testing. Keep these four requests as automatic checks, so the same bugs cannot come back quietly.', 'সংশোধনের পর আবার পরীক্ষা করলেন, এর নাম confirmation testing। এই চারটি request স্বয়ংক্রিয় check হিসেবে রেখে দিন, যাতে একই bug চুপচাপ ফিরে না আসে।'] },
        { id: 'strong-locators', type: 'web', minutes: 16, width: 700, title: ['Locators that survive three releases', 'তিনটি release-এও টিকে থাকে এমন locator'],
            goal: ['Your automated test must find four things on a made-up payment page. Between releases the design changed, then the page was translated to Bangla. The page below shows all three releases. The current locators break. Edit window.LOCATORS until each one finds exactly one correct element in every release. A label over the element shows what was found.', 'আপনার automated test-কে একটি কাল্পনিক payment পেজে চারটি জিনিস খুঁজতে হবে। এক release থেকে আরেক release-এ ডিজাইন বদলেছে, তারপর পেজ বাংলায় হয়েছে। নিচের পেজে তিনটি release-ই আছে। এখনকার locator ভেঙে যায়। window.LOCATORS এমনভাবে বদলান যেন প্রতিটি locator প্রতিটি release-এ ঠিক একটি সঠিক element পায়। কী পাওয়া গেছে তা element-এর ওপরে লেখা দেখায়।'],
            learn: ['Ids like input-17, style classes, position and visible words all change. The name the server reads, the role for screen readers and a data-testid are kept on purpose. In CSS you write [name="city"], [role="alert"] or [data-testid="save"].', 'input-17-এর মতো id, style-এর class, অবস্থান ও চোখে দেখা লেখা বদলে যায়। Server যে name পড়ে, screen reader-এর role আর data-testid ইচ্ছা করেই রাখা হয়। CSS-এ লেখা হয় [name="city"], [role="alert"] বা [data-testid="save"]।'],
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
                { text: ['phone finds the phone box in all three releases', 'phone তিনটি release-এই phone-এর ঘর পায়'], hint: ['Compare the three boxes. Which attribute is the same each time, and different from the promo box?', 'তিনটি ঘর মেলান। কোন attribute প্রতিবার একই, আবার promo ঘরের থেকে আলাদা?'], check: (d, w) => { const r = [...d.querySelectorAll('.release')]; return r.length === 3 && r.every(s => { const h = s.querySelectorAll(w.LOCATORS.phone); return h.length === 1 && h[0].tagName === 'INPUT' && h[0].name === 'phone'; }); } },
                { text: ['pay finds the pay button, and never the cancel button', 'pay সবসময় দাম দেওয়ার বোতাম পায়, বাতিলের বোতাম নয়'], hint: ['The words and the position change. The developers left a hook for testers.', 'লেখা ও অবস্থান বদলায়। Developer-রা tester-দের জন্য একটি চিহ্ন রেখেছেন।'], check: (d, w) => { const r = [...d.querySelectorAll('.release')]; return r.length === 3 && r.every(s => { const h = s.querySelectorAll(w.LOCATORS.pay); return h.length === 1 && h[0].tagName === 'BUTTON' && /^(Pay|দাম)/.test(h[0].textContent.trim()); }); } },
                { text: ['error finds the message about 11 digits', 'error ১১ সংখ্যার বার্তাটি পায়'], hint: ['A screen reader announces this message at once. Which attribute makes that happen?', 'Screen reader এই বার্তা সঙ্গে সঙ্গে পড়ে শোনায়। কোন attribute-এর জন্য?'], check: (d, w) => { const r = [...d.querySelectorAll('.release')]; return r.length === 3 && r.every(s => { const h = s.querySelectorAll(w.LOCATORS.error); return h.length === 1 && /11|১১/.test(h[0].textContent) && !h[0].querySelector('button,input'); }); } },
                { text: ['total has nothing stable. Do what a tester should ask the developer for: add the same data-testid in all three releases, then use it', 'total-এর স্থায়ী কিছুই নেই। Tester developer-এর কাছে যা চাইবেন তা-ই করুন: তিনটি release-এ একই data-testid যোগ করে সেটি ব্যবহার করুন'], hint: ['Add data-testid="total" to the element with the amount in each release.', 'প্রতিটি release-এ টাকার পরিমাণ লেখা element-এ data-testid="total" দিন।'], check: (d, w) => { const r = [...d.querySelectorAll('.release')]; return /testid/.test(w.LOCATORS.total) && r.length === 3 && r.every(s => { const h = s.querySelectorAll(w.LOCATORS.total); return h.length === 1 && h[0].children.length === 0 && /^(Total|মোট)/.test(h[0].textContent.trim()); }); } }],
            after: ['Notice what broke the most: one locator silently found the wrong button. In Playwright you would write getByRole("button", { name: … }) or getByTestId("pay"). Agree on test ids with the developers before the page is built.', 'সবচেয়ে খারাপটি খেয়াল করুন: একটি locator চুপচাপ ভুল বোতাম খুঁজে পেয়েছিল। Playwright-এ লিখতেন getByRole("button", { name: … }) বা getByTestId("pay")। পেজ বানানোর আগেই developer-দের সঙ্গে test id ঠিক করে নিন।'] },
        { id: 'regression-pick', type: 'studio', sticky: true, minutes: 12, title: ['30 minutes before the release', 'Release-এর ৩০ মিনিট আগে'],
            goal: ['A made-up shop rewrote its payment code. You have 30 minutes to check by hand before the release, but all the tests together need 53. Risk points are chance of breaking × harm, each from 1 to 5, and the numbers are for practice.', 'একটি কাল্পনিক দোকান payment-এর code নতুন করে লিখেছে। Release-এর আগে হাতে পরীক্ষার সময় ৩০ মিনিট, অথচ সব test মিলে লাগে ৫৩ মিনিট। ঝুঁকির point = ভাঙার সম্ভাবনা × ক্ষতি, প্রতিটি ১ থেকে ৫, সংখ্যাগুলো অনুশীলনের।'],
            learn: ['The chance is high near the change: refund and cart use the payment code too. Compare risk points with minutes. An automated test needs about one minute of your time, to read the result.', 'বদলের কাছাকাছি ভাঙার সম্ভাবনা বেশি: টাকা ফেরত ও cart-ও payment-এর code ব্যবহার করে। ঝুঁকির point আর মিনিট তুলনা করুন। Automated test-এ আপনার সময় লাগে মোটামুটি এক মিনিট, ফল পড়তে।'],
            controls: [
                { id: 'change', label: ['What changed in this release', 'এই release-এ কী বদলেছে'], type: 'select', value: 'pay', options: [{ id: 'pay', text: ['Payment code', 'Payment-এর code'] }, { id: 'photo', text: ['Only the profile photo', 'শুধু profile-এর ছবি'] }] },
                { id: 'auto', label: ['Automate one test', 'একটি test automate করুন'], type: 'select', value: 'none', options: [{ id: 'none', text: ['None yet', 'এখনো না'] }, ...TESTS.map(t => ({ id: t.id, text: t.name }))] },
                ...TESTS.map(t => ({ id: 't_' + t.id, label: t.name, type: 'check', value: false }))],
            view: (v, pick) => {
                const r = run(v), over = r.time > r.limit, row = 36;
                return `<svg viewBox="0 0 600 ${r.list.length * row + 30}" width="100%" role="img" aria-label="tests"><text x="160" y="16" font-size="16" fill="var(--ink-soft)">${pick(['Minutes', 'মিনিট'])}</text><text x="350" y="16" font-size="16" fill="var(--ink-soft)">${pick(['Risk points', 'ঝুঁকির point'])}</text>${r.list.map((t, i) => { const y = 26 + i * row; return `<g opacity="${t.on ? 1 : .5}"><text x="0" y="${y + 19}" font-size="16" font-weight="${t.on ? 700 : 400}" fill="var(--ink)">${t.on ? '✓ ' : ''}${pick(t.name)}</text><rect x="160" y="${y + 3}" width="${t.time * 11}" height="20" rx="4" fill="var(--accent)"/><text x="${166 + t.time * 11}" y="${y + 19}" font-size="16" fill="var(--ink)">${t.time}</text><rect x="350" y="${y + 3}" width="${t.risk * 8}" height="20" rx="4" fill="${t.risk >= 12 ? '#c0392b' : t.risk >= 8 ? '#d08a1f' : '#8a8f94'}"/><text x="${356 + t.risk * 8}" y="${y + 19}" font-size="16" fill="var(--ink)">${t.risk}</text></g>`; }).join('')}</svg>
<p>${pick(['Time', 'সময়'])}: <b style="color:${over ? '#c0392b' : 'inherit'}">${r.time} / ${r.limit}</b> ${pick(['minutes', 'মিনিট'])}${over ? pick([' (too long)', ' (বেশি)']) : ''} · ${pick(['Risk covered', 'ঢাকা ঝুঁকি'])}: <b>${r.risk} / ${r.all}</b> (${Math.round(r.risk / r.all * 100)}%)</p>
<svg viewBox="0 0 600 24" width="100%" role="img" aria-label="risk covered"><rect width="600" height="18" rx="9" fill="var(--line)"/><rect width="${600 * r.risk / r.all}" height="18" rx="9" fill="${over ? '#8a8f94' : '#1b7f4b'}"/></svg><p>${pick(['Not tested, tell the team', 'পরীক্ষা হয়নি, দলকে জানান'])}: ${r.list.filter(t => !t.on).map(t => pick(t.name)).join(', ') || '0'}</p>`;
            },
            tasks: [
                { text: ['Payment changed. Test it and the refund, inside 30 minutes', 'Payment বদলেছে। এটি ও টাকা ফেরত পরীক্ষা করুন, ৩০ মিনিটের মধ্যে'], hint: ['Tick both and read the time.', 'দুটিতে টিক দিয়ে সময় দেখুন।'], check: v => v.change === 'pay' && v.t_pay && v.t_refund && run(v).time <= 30 },
                { text: ['Without automation, cover 58 risk points or more in 30 minutes', 'Automation ছাড়া ৩০ মিনিটে ৫৮ বা বেশি ঝুঁকির point ঢাকুন'], hint: ['Four tests fit exactly. The last one is short, and nobody can buy without it.', 'চারটি test ঠিক ধরে। শেষেরটি ছোট, কিন্তু সেটি ছাড়া কেউ কিনতেই পারেন না।'], check: v => v.change === 'pay' && v.auto === 'none' && run(v).time <= 30 && run(v).risk >= 58 },
                { text: ['Automate one test and cover 67 points or more in 30 minutes', 'একটি test automate করে ৩০ মিনিটে ৬৭ বা বেশি point ঢাকুন'], hint: ['Pick a long test that you repeat in every release and whose answer is a clear yes or no.', 'এমন লম্বা test বাছুন যা প্রতিটি release-এ লাগে, আর উত্তর স্পষ্ট হ্যাঁ বা না।'], check: v => v.change === 'pay' && v.auto !== 'none' && run(v).time <= 30 && run(v).risk >= 67 },
                { text: ['Next release changes only the profile photo, and you have 15 minutes. Choose again, starting with the changed part, and keep login in the list', 'পরের release-এ শুধু profile-এর ছবি বদলেছে, সময় ১৫ মিনিট। বদলানো অংশ থেকে শুরু করে আবার বাছুন, login-ও রাখুন'], hint: ['Yesterday’s list is too long now, and it misses the thing that changed.', 'আগের তালিকা এখন বেশি লম্বা, আর যা বদলেছে তা-ই বাদ পড়ছে।'], check: v => v.change === 'photo' && v.t_photo && v.t_login && run(v).time <= 15 }],
            solution: [{ t_pay: true, t_refund: true }, { t_pay: true, t_refund: true, t_cart: true, t_login: true }, { auto: 'pay', t_pay: true, t_refund: true, t_cart: true, t_login: true, t_receipt: true }, { change: 'photo', auto: 'pay', t_pay: false, t_refund: false, t_cart: false, t_receipt: false, t_photo: true, t_login: true }],
            after: ['The best list depends on what changed. Say openly what you did not test, so the people who release know the risk they take.', 'কী বদলেছে তার ওপর সেরা তালিকা নির্ভর করে। কী পরীক্ষা করেননি খোলাখুলি বলুন, যাতে যাঁরা release দিচ্ছেন তাঁরা ঝুঁকিটি জেনে নেন।'] },
        { id: 'shrink-the-bug', type: 'studio', minutes: 25, sticky: true, title: ['Shrink the bug', 'Bug ছোট করুন'],
 goal: ['A customer of a made-up shop writes: “Your total is wrong!” and nothing more. The shop should charge price × amount, 10% less for members, plus 60 taka delivery outside Dhaka. Find the bug and make it small.', 'কাল্পনিক দোকানের গ্রাহক লিখেছেন “আপনাদের হিসাব ভুল!”, আর কিছু নয়। হিসাব হওয়ার কথা দাম × সংখ্যা, member-এর ১০% ছাড়, ঢাকার বাইরে ৬০ টাকা delivery। Bug খুঁজে ছোট করুন।'],
 learn: ['A price is 100 taka here. Work out the right total yourself and compare it with the shop. When you find a wrong total, remove one condition at a time. What cannot be removed is the bug.', 'এখানে দাম ১০০ টাকা। ঠিক হিসাব নিজে করে দোকানেরটির সঙ্গে মেলান। ভুল পেলে একটি করে শর্ত সরান। যা সরানো যায় না সেটিই bug।'],
 after: ['The report writes itself: “A member with 5 or more items outside Dhaka pays no delivery. Expected 510 for 5 items, got 450.” Three conditions, expected, actual. A developer can fix that in minutes.', 'এখন report সহজ: “Member ৫টি বা বেশি জিনিস ঢাকার বাইরে নিলে delivery ধরা হয় না। ৫টিতে হওয়ার কথা ৫১০, এসেছে ৪৫০।” তিনটি শর্ত, প্রত্যাশা, ফল। Developer কয়েক মিনিটে ঠিক করতে পারবেন।'],
 controls: [{ id: 'n', type: 'range', label: ['Amount', 'সংখ্যা'], min: 1, max: 12, step: 1, value: 1 }, { id: 'member', type: 'check', label: ['Member', 'Member'], value: false }, { id: 'city', type: 'select', label: ['City', 'শহর'], options: [{ id: 'dhaka', text: ['Dhaka', 'ঢাকা'] }, { id: 'khulna', text: ['Khulna', 'খুলনা'] }, { id: 'sylhet', text: ['Sylhet', 'সিলেট'] }] }, { id: 'gift', type: 'check', label: ['Gift paper (free)', 'উপহারের কাগজ (ফ্রি)'], value: false }, { id: 'mine', type: 'text', label: ['The right total, worked out by you', 'আপনার নিজের করা ঠিক হিসাব'], value: '', max: 6 }],
 ...(() => {
  const right = v => v.n * 100 * (v.member ? 0.9 : 1) + (v.city === 'dhaka' ? 0 : 60);
  const shop = v => right(v) - (v.member && v.n >= 5 && v.city !== 'dhaka' ? 60 : 0);
  const wrong = v => shop(v) !== right(v);
  return { view: (v, pick) => '<div style="border:1px solid var(--line);border-radius:14px;padding:18px;background:var(--surface);color:var(--ink)"><p style="margin:0 0 10px;font-weight:700">' + pick(['Order summary', 'Order-এর হিসাব']) + '</p><table style="width:100%"><tr><td>' + pick(['Tea, 100 taka each', 'চা, প্রতিটি ১০০ টাকা']) + '</td><td style="text-align:right">× ' + v.n + '</td></tr><tr><td>' + pick(['Customer', 'গ্রাহক']) + '</td><td style="text-align:right">' + (v.member ? 'Member' : pick(['Guest', 'সাধারণ'])) + '</td></tr><tr><td>' + pick(['Gift paper', 'উপহারের কাগজ']) + '</td><td style="text-align:right">' + (v.gift ? pick(['yes', 'হ্যাঁ']) : pick(['no', 'না'])) + '</td></tr><tr><td><strong>' + pick(['The shop charges', 'দোকান নিচ্ছে']) + '</strong></td><td style="text-align:right"><strong>' + shop(v) + pick([' taka', ' টাকা']) + '</strong></td></tr></table></div>' + (v.mine.trim() ? '<p>' + pick(['Your own total: ', 'আপনার হিসাব: ']) + LabCore.esc(v.mine) + (Number(v.mine) === right(v) ? pick([' is right for this order.', ', এই order-এর জন্য ঠিক।']) : pick([' does not follow the shop’s rules yet.', ', এখনো দোকানের নিয়মে মেলে না।'])) + '</p>' : ''),
  tasks: [
  { text: ['Know the rules first: write the right total for 3 items, a member, in Khulna.', 'আগে নিয়ম জানুন: ৩টি জিনিস, member, খুলনা, ঠিক হিসাব লিখুন।'], hint: ['3 × 100, less 10%, plus 60.', '3 × 100, ১০% কম, যোগ 60।'], check: v => v.n === 3 && v.member && v.city === 'khulna' && Number(v.mine) === 330 },
  { text: ['Find any order where the shop is wrong, and prove it with your own total.', 'দোকান ভুল করে এমন যেকোনো order খুঁজে নিজের হিসাব দিয়ে প্রমাণ করুন।'], hint: ['Try big amounts with each kind of customer and city.', 'বড় সংখ্যা নিয়ে প্রতি ধরনের গ্রাহক ও শহর দেখুন।'], check: v => wrong(v) && Number(v.mine) === right(v) },
  { text: ['Find the edge: show the smallest amount that is wrong, with your total and without gift paper.', 'সীমা খুঁজুন: সবচেয়ে ছোট যে সংখ্যায় ভুল হয় দেখান, নিজের হিসাবসহ, উপহারের কাগজ ছাড়া।'], hint: ['Go down one at a time until the shop is right again.', 'এক এক করে কমান, দোকান আবার ঠিক হওয়া পর্যন্ত।'], check: v => wrong(v) && v.n === 5 && !v.gift && Number(v.mine) === right(v) },
  { text: ['Prove that the city name does not matter: show the same wrong total for the other city outside Dhaka.', 'শহরের নাম যে কারণ নয় প্রমাণ করুন: ঢাকার বাইরের অন্য শহরে একই ভুল দেখান।'], hint: ['Change only the city.', 'শুধু শহর বদলান।'], check: v => wrong(v) && v.n === 5 && v.city === 'sylhet' && Number(v.mine) === right(v) }] };
 })(), solution: [{ n: 3, member: true, city: 'khulna', mine: '330' }, { n: 9, member: true, city: 'khulna', gift: true, mine: '870' }, { n: 5, member: true, city: 'khulna', gift: false, mine: '510' }, { n: 5, member: true, city: 'sylhet', gift: false, mine: '510' }] },
        { id: 'flaky-finder', type: 'code', minutes: 45, title: ['Real failure or flaky test?', 'আসল ব্যর্থতা নাকি flaky test?'],
 goal: ['A made-up team ignores red builds because “it is only flaky”. Read the history and tell the team which tests are truly broken, which are flaky, and which need another test to run first.', 'কাল্পনিক দল লাল build পাত্তা দেয় না, কারণ “ওটা তো flaky”। ইতিহাস পড়ে বলুন কোন test সত্যিই ভাঙা, কোনটি flaky, আর কোনটির আগে অন্য test চলা দরকার।'],
 learn: ['The same code with different results means flaky. Failing on every run since one change means broken. If a test passes only when another test ran before it, it depends on order, which is one cause of flakiness you can fix.', 'একই code-এ আলাদা ফল মানে flaky। একটি বদলের পর থেকে প্রতিবার ব্যর্থ মানে ভাঙা। অন্য test আগে চললেই শুধু পাস করলে সেটি ক্রমের ওপর নির্ভরশীল, flaky হওয়ার এই কারণ ঠিক করা যায়।'],
 after: ['Quarantine a flaky test with an owner and a date, then fix it. A red build that nobody believes is worse than no build.', 'Flaky test-কে দায়িত্ব ও তারিখসহ আলাদা রেখে ঠিক করুন। যে লাল build কেউ বিশ্বাস করে না তা build না থাকার চেয়েও খারাপ।'],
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
 { args: [[{ commit: 'a', order: ['login', 'pay'], failed: [] }, { commit: 'b', order: ['login', 'pay'], failed: ['pay'] }, { commit: 'b', order: ['login', 'pay'], failed: ['pay'] }]], want: [{ test: 'login', verdict: 'stable', needs: null }, { test: 'pay', verdict: 'broken', needs: null }], label: ['Commit b broke the payment', 'Commit b payment ভেঙেছে'] },
 { args: [[{ commit: 'a', order: ['login', 'map'], failed: ['map'] }, { commit: 'a', order: ['login', 'map'], failed: [] }]], want: [{ test: 'login', verdict: 'stable', needs: null }, { test: 'map', verdict: 'flaky', needs: null }], label: ['Same code, two results', 'একই code, দুই ফল'] },
 { args: [[{ commit: 'a', order: ['add', 'list'], failed: [] }, { commit: 'a', order: ['list', 'add'], failed: ['list'] }, { commit: 'b', order: ['add', 'list'], failed: [] }]], want: [{ test: 'add', verdict: 'stable', needs: null }, { test: 'list', verdict: 'order', needs: 'add' }], label: ['The list test uses data that the add test left behind', 'list test-টি add test-এর রেখে যাওয়া data ব্যবহার করে'] },
 { args: [[{ commit: 'a', order: ['x'], failed: ['x'] }, { commit: 'b', order: ['x'], failed: [] }]], want: [{ test: 'x', verdict: 'flaky', needs: null }], label: ['Failed once in the past and passes now', 'আগে একবার ব্যর্থ, এখন পাস'] }] },
        { id: 'percentile-report', type: 'code', minutes: 45, title: ['The average lies: write a load report', 'গড় মিথ্যা বলে: load report লিখুন'],
 goal: ['A made-up shop says “average 300 ms, all good” while customers complain. Turn the raw results of a load test into an honest verdict.', 'কাল্পনিক দোকান বলে “গড় ৩০০ ms, সব ঠিক”, অথচ গ্রাহক অভিযোগ করেন। Load test-এর কাঁচা ফল থেকে সৎ রায় দিন।'],
 learn: ['Sort the times. p95 is the value at place ceil(0.95 × n), counting from 1. Leave failed requests out of the times but count them as errors, because a fast error is not a success.', 'সময়গুলো সাজান। p95 হলো ceil(0.95 × n) নম্বর স্থানের মান, গোনা 1 থেকে। ব্যর্থ request-এর সময় ধরবেন না, কিন্তু error হিসেবে গুনুন, কারণ দ্রুত error সফলতা নয়।'],
 after: ['The breaking point tells the team how much room is left. Test only your own systems: a load test on a stranger’s site is an attack.', 'ভাঙার জায়গা বলে দলের হাতে কত জায়গা আছে। শুধু নিজের system-এ করুন: অচেনা site-এ load test মানে আক্রমণ।'],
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
 { args: [[...Array(18).fill(100), 2000, 2100].map(ms => ({ users: 50, ms, ok: true })), { p95: 500, errors: 0.01 }], want: { steps: [{ users: 50, p50: 100, p95: 2000, errors: 0 }], breaks: 50 }, label: ['The average is 295 ms, but two of twenty people wait 2 seconds', 'গড় ২৯৫ ms, কিন্তু বিশজনে দুজন ২ সেকেন্ড অপেক্ষা করেন'] },
 { args: [[{ users: 200, ms: 5, ok: false }, { users: 200, ms: 300, ok: true }, { users: 20, ms: 200, ok: true }, { users: 100, ms: 250, ok: true }], { p95: 500, errors: 0.1 }], want: { steps: [{ users: 20, p50: 200, p95: 200, errors: 0 }, { users: 100, p50: 250, p95: 250, errors: 0 }, { users: 200, p50: 300, p95: 300, errors: 0.5 }], breaks: 200 }, label: ['Fast errors are not success', 'দ্রুত error সফলতা নয়'] },
 { args: [[{ users: 9, ms: 1, ok: false }], { p95: 500, errors: 1 }], want: { steps: [{ users: 9, p50: null, p95: null, errors: 1 }], breaks: 9 }, label: ['Nothing worked at all', 'কিছুই কাজ করেনি'] }] }
    ]
});
})();
