// Sector: AI automation. Every service, company, price and AI answer in the labs is made up and runs inside the page.
(() => {
    // Retry lab: 50 workflows hit a service that is down for the first 45 seconds.
    const noise = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
    const retry = v => {
        const calls = [], ends = [];
        for (let i = 0; i < 50; i++) { let at = 0, tries = 0, done = null; for (let k = 0; k <= v.retries; k++) { tries++; calls.push(at); if (at >= 45) { done = at; break; } at += v.wait * v.factor ** k * (v.jitter ? 0.5 + noise(i + 1, k + 1) : 1); } ends.push(done); }
        const bins = {}; calls.filter(t => t >= 45).forEach(t => { bins[Math.floor(t)] = (bins[Math.floor(t)] || 0) + 1; });
        const good = ends.filter(x => x !== null);
        return { calls, good: good.length, last: good.length ? Math.max(...good) : 0, peak: Math.max(0, ...Object.values(bins)), perJob: calls.length / 50 };
    };
    // Value lab. Hard cases need far more building and upkeep, so the last 20% cost the most.
    const JOBS = { orders: { runs: 600, mins: 4 }, report: { runs: 4, mins: 60 }, certificate: { runs: 25, mins: 5 } };
    const value = v => {
        const j = JOBS[v.job], s = v.share / 100, hard = s ** 6, saved = j.runs * s * (j.mins - v.review) / 60, upkeep = 1 + 8 * hard, build = (8 + 160 * hard) * 250, month = (saved - upkeep) * 250 - 1500;
        return { saved, upkeep, build, month, year: month * 12 - build, back: month > 0 ? build / month : null };
    };
    // Webhook lab. A real service uses HMAC-SHA256; this short sum only plays its part.
    const sign = body => { let h = 7; for (const c of 'practice-secret' + body) h = (h * 31 + c.charCodeAt(0)) % 1000000007; return h.toString(16); };
    const E1 = '{"id":"evt_1","order":"A-101","amount":850}', E2 = '{"id":"evt_2","order":"A-102","amount":1200}';
    const hook = (path, body, signed = body) => `POST ${path} HTTP/1.1\nHost: shop.example\nContent-Type: application/json\nX-Signature: ${sign(signed)}\n\n${body}`;
    const MAIL = [['Where is order 88?', 'question', 96, 'question'], ['Parcel came, thanks!', 'thanks', 98, 'thanks'], ['I want my money back', 'refund', 97, 'refund'], ['Great. Third broken mug', 'thanks', 71, 'complaint'], ['Do you open on Friday?', 'question', 94, 'question'], ['Refund came, thank you', 'refund', 88, 'thanks'], ['Colour is wrong, fix it', 'question', 64, 'complaint'], ['Can I pay by card?', 'question', 91, 'question'], ['ok', 'thanks', 52, 'question'], ['Return the full amount', 'question', 82, 'refund'], ['Love the new design', 'thanks', 93, 'thanks'], ['When is the sale?', 'question', 89, 'question']];
    const route = v => { const rows = MAIL.map(([text, label, sure, truth], i) => { const person = sure < v.sure || (v.money && label === 'refund') || (v.words && /money|refund|amount|broken|wrong/i.test(text)); return { i, text, label, sure, truth, person, bad: !person && label !== truth }; }); return { rows, people: rows.filter(r => r.person).length, bad: rows.filter(r => r.bad).length }; };

    SkillSectors.add({
        id: 'ai-automation', checkedOn: '2026-12-23',
        intro: ['Connect the apps people already use, add AI where reading or writing is needed, and keep a person in charge of risky steps. You learn the ideas behind n8n, Make, Zapier and Power Automate, so you can work with any of them.', 'মানুষ যেসব অ্যাপ ব্যবহার করেন, সেগুলো একটির সঙ্গে আরেকটি জুড়ুন। যেখানে পড়া বা লেখার কাজ আছে, সেখানে AI লাগান। আর ঝুঁকির ধাপগুলো মানুষের হাতেই রাখুন। n8n, Make, Zapier আর Power Automate একই ধারণার ওপর চলে। সেই ধারণাগুলো শিখবেন, তাই যেকোনোটি দিয়ে কাজ করতে পারবেন।'],
        jobs: ['Junior AI automation specialist, workflow automation developer, no-code or low-code developer, freelance automation builder (project based, so income is not steady).', 'জুনিয়র AI automation specialist, workflow automation developer, no-code বা low-code developer, freelance automation builder (একেকটি project ধরে কাজ, তাই আয় সব মাসে সমান হয় না)।'],
        start: ['Comfort with spreadsheets and web apps. No code at first; a little JavaScript or Python helps from module 2.', 'Spreadsheet আর web app চালাতে পারলেই শুরু করা যায়। প্রথমে code লাগে না। মডিউল ২ থেকে অল্প JavaScript বা Python কাজে লাগে।'],
        rules: [
            ['Automate only accounts you own or have written permission to use. Follow each service’s terms: no spam, no fake accounts, no scraping that is forbidden.', 'Automate করুন শুধু নিজের account, বা যে account-এর জন্য লিখিত অনুমতি আছে। প্রতিটি service-এর নিয়ম মানুন: spam করা যাবে না, ভুয়া account চলবে না, আর যেখানে scraping মানা সেখানে তা করা যাবে না।'],
            ['Never put a password or API key in a message, a screenshot or a shared workflow file. Use the tool’s credential store.', 'Password বা API key কখনো message, screenshot বা অন্যকে দেওয়া workflow file-এ রাখবেন না। Tool-এর credential store-এ রাখুন।']
        ],
        university: { buet: ['CSE325 Information Systems Development and Management', 'CSE213 Software Engineering', 'CSE317 Artificial Intelligence'], du: ['CSE 3103 Web Engineering and Technology', 'CSE 3203 Artificial Intelligence', 'BUS 4205 ICT Business Entrepreneurship'] },
        resources: {
            n8npath: { name: 'n8n learning paths', by: 'n8n', kind: 'docs', access: 'free', url: 'https://docs.n8n.io/learning-paths', note: ['Reading is free. n8n Community Edition can run on your own computer; n8n Cloud is paid after a trial', 'পড়তে টাকা লাগে না। n8n Community Edition নিজের কম্পিউটারে চালানো যায়। n8n Cloud-এ trial শেষ হলে টাকা লাগে'] },
            n8n101: { name: 'Course: N8N101', by: 'n8n', kind: 'course', access: 'account', url: 'https://learn.n8n.io/courses/course-v1:n8n+N8N101+2026H2/about' },
            n8nerror: { name: 'Error handling in workflows', by: 'n8n', kind: 'docs', access: 'free', url: 'https://docs.n8n.io/flow-logic/error-handling/' },
            n8nhuman: { name: 'Production AI Playbook: Human Oversight', by: 'n8n', kind: 'docs', access: 'free', url: 'https://blog.n8n.io/production-ai-playbook-human-oversight/' },
            n8nai: { name: 'AI workflow examples', by: 'n8n', kind: 'docs', access: 'free', url: 'https://docs.n8n.io/build/integrate-ai/ai-examples' },
            make: { name: 'Make Foundation courses', by: 'Make Academy', kind: 'course', access: 'account', url: 'https://academy.make.com/bundles/foundation' },
            makeai: { name: 'AI Fundamentals', by: 'Make Academy', kind: 'course', access: 'account', url: 'https://academy.make.com/courses/ai-agents-foundationC01' },
            zapier: { name: 'Zapier courses', by: 'Zapier', kind: 'course', access: 'account', url: 'https://learn.zapier.com/page/courses' },
            mspa: { name: 'Automate a business process using Power Automate', by: 'Microsoft Learn', kind: 'course', access: 'free', url: 'https://learn.microsoft.com/en-us/training/paths/automate-process-power-automate/', note: ['Lessons are free. Doing the steps needs a Power Automate account, often from a school or workplace', 'Lesson ফ্রি। হাতে করে দেখতে Power Automate account লাগে, যা অনেক সময় প্রতিষ্ঠান থেকে পাওয়া যায়'] },
            msapproval: { name: 'Build approval flows with Power Automate', by: 'Microsoft Learn', kind: 'course', access: 'free', url: 'https://learn.microsoft.com/en-us/training/modules/build-approval-flows/' },
            uipath: { name: 'UiPath Academy', by: 'UiPath', kind: 'course', access: 'account', url: 'https://www.uipath.com/academy/training', note: ['For robots that click through old desktop programs (RPA)', 'পুরোনো desktop program-এ click করে কাজ করে এমন robot (RPA) বানানো শিখতে'] },
            uicert: { name: 'UiPath certification exams', by: 'UiPath', kind: 'cert', access: 'paid', url: 'https://academy.uipath.com/certifications', note: ['The exams cost money. Check the current fee on the page', 'পরীক্ষা দিতে টাকা লাগে। এখন ফি কত, পেজে দেখে নিন'] },
            gas: { name: 'Apps Script with Google Sheets: codelab 1', by: 'Google', kind: 'lab', access: 'account', url: 'https://developers.google.com/codelabs/apps-script-fundamentals-1', note: ['A free Google account is enough', 'ফ্রি একটি Google account থাকলেই চলে'] },
            boring: { name: 'Automate the Boring Stuff with Python', by: 'Al Sweigart', kind: 'book', access: 'free', url: 'https://automatetheboringstuff.com/', note: ['Free to read online. The printed book is paid', 'Online-এ ফ্রিতে পড়া যায়। ছাপা বই কিনতে হয়'] },
            stripe: { name: 'Receive webhook events', by: 'Stripe Docs', kind: 'docs', access: 'free', url: 'https://docs.stripe.com/webhooks' },
            owasphook: { name: 'Webhook Security Cheat Sheet', by: 'OWASP', kind: 'docs', access: 'free', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Webhook_Security_Cheat_Sheet.html' },
            awsretry: { name: 'Timeouts, retries and backoff with jitter', by: 'Amazon Builders’ Library', kind: 'docs', access: 'free', url: 'https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter' },
            hfagents: { name: 'AI Agents Course', by: 'Hugging Face', kind: 'course', access: 'account', url: 'https://huggingface.co/learn/agents-course', note: ['Uses Python. The certificate is also free', 'Python লাগে। Certificate-ও ফ্রি'] }
        },
        modules: [
            { id: 'find-the-work', level: 1, title: ['Find work worth automating', 'কোন কাজ automate করবেন'],
                why: ['Automating a confused process only makes the confusion faster. First write down what people really do.', 'এলোমেলো কাজ automate করলে এলোমেলোই থাকে, শুধু আরও তাড়াতাড়ি হয়। তাই আগে লিখে নিন মানুষ আসলে কোনটির পর কোনটি করেন।'],
                plan: [
                { days: 2, text: ['Watch two people do a repeated task and write every step, wait and copy-paste. Draw both process maps on one page each.', 'দুজন মানুষকে তাঁদের প্রতিদিনের একটি কাজ করতে দেখুন। প্রতিটি ধাপ, কোথায় অপেক্ষা করেন, কোথায় copy-paste করেন, লিখে রাখুন। দুটি কাজের জন্য এক পেজ করে মানচিত্র আঁকুন।'] },
                { days: 2, text: ['Time each step over ten runs. Work out minutes per week and the cost of one mistake. Rank five tasks in a sheet.', 'প্রতিটি ধাপে কত সময় লাগে, দশবার মাপুন। সপ্তাহে কত মিনিট যায় আর একটি ভুলে কত ক্ষতি, হিসাব করুন। তারপর একটি sheet-এ পাঁচটি কাজ সাজিয়ে রাখুন, সবচেয়ে দরকারিটি আগে।'] },
                { days: 1, text: ['Do the lab, then write one page on why your top task is worth automating and which step must stay with a person.', 'ল্যাবটি করুন। তারপর এক পেজে লিখুন সবচেয়ে ভালো কাজটি কেন automate করবেন, আর কোন কোন ধাপ মানুষের হাতে থাকবে।'] }],
            build: ['A one-page case for one real task: map, weekly minutes, cost of a mistake, and the step a person keeps.', 'সত্যিকারের একটি কাজ নিয়ে এক পেজের প্রস্তাব: মানচিত্র, সপ্তাহে কত মিনিট লাগে, ভুল হলে কত ক্ষতি, আর কোন ধাপ মানুষ করবেন।'],
            done: [
                ['Draw a process map that the person who does the job calls correct', 'কাজের এমন একটি মানচিত্র আঁকতে পারেন, যা দেখে কাজটি যিনি করেন তিনি বলেন “হ্যাঁ, এমনই”'],
                ['Say no to a task that is rare or needs judgement, with numbers', 'কাজটি খুব কম হলে বা ভেবেচিন্তে করতে হলে, সংখ্যা দেখিয়ে automate করতে মানা করতে পারেন'],
                ['Estimate weekly time from measurements, not a guess', 'সপ্তাহে কত সময় লাগে, আন্দাজে না বলে মেপে বলতে পারেন']],
            concepts: [
                    { name: ['Process map', 'কাজের মানচিত্র'], text: ['Who starts it, which steps follow, which data moves, and what happens when something is missing.', 'কে শুরু করেন, কোন ধাপের পর কোনটি, কোথায় কোন তথ্য যায়, আর কিছু একটা না থাকলে কী হয়।'] },
                    { name: ['Rules or judgement?', 'নিয়ম দিয়ে হয়, নাকি ভাবতে হয়?'], text: ['Fixed rules need no AI. Free text may need AI. Decisions about people’s money, rights or health need a person.', 'নিয়ম ঠিক করা থাকলে AI লাগে না। মানুষের নিজের মতো লেখা পড়তে হলে AI লাগতে পারে। আর কারও টাকা, অধিকার বা স্বাস্থ্যের সিদ্ধান্ত হলে মানুষ লাগবেই।'] },
                    { name: ['Volume', 'কতবার করতে হয়'], text: ['A 3-minute job done 600 times a month matters more than a 5-hour job done once a year.', '৩ মিনিটের কাজ মাসে ৬০০ বার করতে হলে, সেটি বছরে একবারের ৫ ঘণ্টার কাজের চেয়ে বেশি জরুরি।'] },
                    { name: ['Cost of a mistake', 'ভুল হলে কত ক্ষতি'], text: ['Ask what happens if the automation is wrong and nobody notices for a week.', 'ভুল হলো, আর এক সপ্তাহ কেউ টেরও পেলেন না। তখন কী হবে, আগেই ভেবে নিন।'] }],
                labs: ['automate-or-not'],
                practice: [{ key: 'boring', do: ['Read the introduction and list five boring tasks of your own.', 'ভূমিকাটি পড়ুন, তারপর নিজের পাঁচটি একঘেয়ে কাজের তালিকা করুন।'] }, { key: 'zapier', do: ['Take the beginner course and automate one task from your list.', 'শুরুর course-টি করুন, আর তালিকা থেকে একটি কাজ automate করুন।'] }] },
            { id: 'data-and-apis', level: 1, title: ['JSON, APIs and matching fields', 'JSON, API আর field মেলানো'],
                why: ['Most broken automations are data problems: a missing phone number, a price with a comma, a date in another order.', 'বেশির ভাগ automation ভাঙে data-র সমস্যায়: ফোন নম্বর নেই, দামে comma আছে, বা দিন-মাস উল্টো করে লেখা।'],
                plan: [
                { days: 2, text: ['Read and write JSON by hand: objects, lists, nested lists, null. Rewrite three paper forms as JSON.', 'হাতে JSON পড়ুন আর লিখুন: object, list, list-এর ভেতরে list আর null। কাগজের তিনটি form JSON-এ লিখে ফেলুন।'] },
                { days: 3, text: ['Call three free public APIs from a request tool. Note method, URL, headers, status code and one error on purpose for each.', 'একটি request tool দিয়ে তিনটি ফ্রি public API-তে call করুন। প্রতিটির method, URL, header আর status code লিখে রাখুন। ইচ্ছা করে একটি ভুলও করে দেখুন কী error আসে।'] },
                { days: 3, text: ['Learn enough JavaScript for mapping: variables, if, map, filter, dates and text cleaning. Write ten small cleaning functions in Apps Script.', 'Field মেলাতে যতটুকু JavaScript লাগে, ততটুকু শিখুন: variable, if, map, filter, তারিখ আর লেখা পরিষ্কার করা। Apps Script-এ দশটি ছোট function লিখুন।'] },
                { days: 1, text: ['Do the lab, then break your own mapping with empty, wrong and Bangla-digit values and fix it.', 'ল্যাবটি করুন। তারপর নিজের mapping-এ ফাঁকা মান, ভুল মান আর বাংলা সংখ্যা দিয়ে ভেঙে দেখুন, আর ঠিক করুন।'] }],
            build: ['A script that reads a form sheet, cleans names, phones and dates, and writes a clean sheet plus a list of rejected rows with reasons.', 'এমন একটি script, যা একটি form-এর sheet পড়ে নাম, ফোন আর তারিখ পরিষ্কার করে নতুন sheet-এ লেখে। যেসব সারি নেওয়া গেল না, সেগুলো কারণসহ আলাদা রাখে।'],
            done: [
                ['Read API documentation and make a working call without a video', 'Video না দেখে, শুধু API-র documentation পড়ে ঠিকঠাক call করতে পারেন'],
                ['Explain what your mapping does with a missing value', 'কোনো মান না থাকলে আপনার mapping কী করে, বলতে পারেন'],
                ['Tell 400, 401, 404, 429 and 500 apart and act on each', '400, 401, 404, 429 আর 500 এলে কোনটির মানে কী আর কী করতে হবে, জানেন']],
            concepts: [
                    { name: ['JSON', 'JSON'], text: ['Names and values inside braces, lists inside square brackets. Almost every app speaks it.', 'বাঁকা বন্ধনীতে থাকে নাম আর তার মান, চারকোনা বন্ধনীতে থাকে তালিকা। প্রায় সব অ্যাপ এই ভাষা বোঝে।'] },
                    { name: ['API request', 'API request'], text: ['A method, an address, a key and sometimes a body. The status code tells you how it went.', 'Method, ঠিকানা, key, আর কখনো body-ও থাকে। কাজ হলো কি না, তা বলে status code।'] },
                    { name: ['Mapping', 'Field মেলানো'], text: ['Decide where each field goes and how it is cleaned on the way.', 'ঠিক করুন কোন field কোথায় যাবে, আর যাওয়ার পথে কীভাবে পরিষ্কার হবে।'] },
                    { name: ['Missing and wrong values', 'ফাঁকা আর ভুল মান'], text: ['Choose for each field: use a default, stop, or send to a person.', 'প্রতিটি field-এর জন্য ঠিক করুন মান না থাকলে কী হবে: default কিছু বসবে, কাজ থেমে যাবে, নাকি একজন মানুষের কাছে যাবে।'] }],
                labs: ['map-fields'],
                practice: [{ key: 'gas', do: ['Write a small function inside a Google Sheet.', 'Google Sheet-এর ভেতরেই একটি ছোট function লিখুন।'] }, { key: 'n8npath', do: ['Follow the part on how data moves between nodes.', 'এক node থেকে আরেক node-এ data কীভাবে যায়, সেই অংশ দেখুন।'] }, { key: 'boring', do: ['Read the chapters on spreadsheets, CSV and JSON.', 'Spreadsheet, CSV আর JSON-এর অধ্যায় পড়ুন।'] }] },
            { id: 'build-workflows', level: 1, title: ['Build a workflow from trigger to log', 'Workflow: trigger থেকে log পর্যন্ত'],
                why: ['Every tool uses the same parts under different names. Learn the parts and switching tools takes days, not months.', 'সব tool-এ একই অংশ থাকে, শুধু নাম আলাদা। অংশগুলো চিনে ফেললে কয়েক দিনেই এক tool থেকে আরেকটিতে যেতে পারবেন।'],
                plan: [
                { days: 3, text: ['Follow the n8n first course and build a form to sheet to message flow. Rebuild it once from memory.', 'n8n-এর প্রথম কোর্সটি করুন। এমন একটি flow বানান, যেখানে form থেকে তথ্য sheet-এ যায়, তারপর একটি message যায়। এরপর না দেখে আরেকবার বানান।'] },
                { days: 3, text: ['Add filters, branches, loops and a wait step. Build the same flow in a second tool and compare price, limits and logs.', 'Filter, branch, loop আর অপেক্ষার ধাপ যোগ করুন। একই flow অন্য একটি tool-এ বানিয়ে দেখুন দাম, সীমা আর log কোনটিতে কেমন।'] },
                { days: 3, text: ['Add a human approval with a time limit: what happens on yes, on no, and when nobody answers?', 'মানুষের অনুমতির একটি ধাপ যোগ করুন, আর কতক্ষণ অপেক্ষা করবে বেঁধে দিন। হ্যাঁ বললে কী হবে, না বললে কী হবে, আর কেউ উত্তর না দিলে কী হবে?'] },
                { days: 2, text: ['Do the lab, which shows how a workflow tool thinks. Then write ten test cases for your flow and run them all.', 'ল্যাবটি করুন, তাহলে বুঝবেন একটি workflow tool ভেতরে কীভাবে চলে। তারপর নিজের flow-এর জন্য দশটি test case লিখে সবগুলো চালান।'] }],
            build: ['A request-approval flow for a club: form, amount rule, approval, sheet row, message. Include a log and ten passed test cases.', 'একটি ক্লাবের খরচ অনুমোদনের flow: form, কত টাকা হলে কী হবে তার নিয়ম, অনুমতি, sheet-এ একটি সারি আর একটি message। সঙ্গে log, আর দশটি test case যার সব পাস করেছে।'],
            done: [
                ['Build a branching flow without a template', 'তৈরি template ছাড়াই branch-সহ একটি flow বানাতে পারেন'],
                ['Show from the log why a certain item took a certain branch', 'Log দেখিয়ে বলতে পারেন কোন item কেন ওই branch-এ গেল'],
                ['Keep test data and real data apart', 'Test-এর data আর আসল data আলাদা রাখতে পারেন']],
            concepts: [
                    { name: ['Trigger and action', 'Trigger আর action'], text: ['A trigger starts the run: a new form, a set time or a webhook. Actions do the work.', 'Trigger কাজ শুরু করে: নতুন form এলে, নির্দিষ্ট সময় হলে, বা webhook এলে। Action আসল কাজটি করে।'] },
                    { name: ['Filter and branch', 'Filter আর branch'], text: ['A filter stops runs that are not needed. A branch sends cases down different paths.', 'যা লাগবে না, filter তা ওখানেই থামিয়ে দেয়। Branch একেক রকম item-কে একেক পথে পাঠায়।'] },
                    { name: ['Approval step', 'মানুষের অনুমতির ধাপ'], text: ['The workflow waits until a person presses yes or no.', 'একজন মানুষ হ্যাঁ বা না চাপার আগে workflow আর এগোয় না।'] },
                    { name: ['Test data', 'Test data'], text: ['Build with a copy of the sheet and a test email address. Switch to the real ones last.', 'Sheet-এর একটি copy আর test email দিয়ে বানান। আসলগুলো জুড়বেন সবার শেষে।'] }],
                labs: ['mini-workflow'],
                practice: [{ key: 'n8n101', do: ['Do the official first course.', 'Official প্রথম course-টি করুন।'] }, { key: 'make', do: ['Build your first scenario and take the assessment.', 'প্রথম scenario বানান, আর assessment দিন।'] }, { key: 'mspa', do: ['See the same ideas in the tool many offices use.', 'অনেক অফিসে এই tool চলে। এতে একই ধারণাগুলো কোথায় আছে, দেখুন।'] }, { key: 'msapproval', do: ['Build a request that waits for a manager.', 'এমন একটি flow বানান, যা manager হ্যাঁ না বলা পর্যন্ত অপেক্ষা করে।'] }] },
            { id: 'webhooks', level: 2, title: ['Webhooks you can trust', 'এমন webhook, যার ওপর ভরসা করা যায়'],
                why: ['A webhook address is open to the internet. Anyone can send to it, and honest senders sometimes send twice.', 'Webhook-এর ঠিকানা internet-এ খোলা থাকে, তাই যে কেউ সেখানে কিছু পাঠাতে পারে। আবার সৎ প্রেরকও মাঝে মাঝে একই জিনিস দুবার পাঠায়।'],
                plan: [
                { days: 2, text: ['Send yourself webhooks with a request tool. Print the headers and body. Compare a webhook with checking every five minutes.', 'একটি request tool দিয়ে নিজেকেই webhook পাঠান, আর header ও body-তে কী আছে দেখুন। প্রতি পাঁচ মিনিটে খোঁজ নেওয়ার সঙ্গে webhook মিলিয়ে দেখুন, কোনটি কখন ভালো।'] },
                { days: 3, text: ['Read the Stripe webhook guide. Check an HMAC signature in code, with the raw body, and reject an old timestamp.', 'Stripe-এর webhook guide পড়ুন। তারপর code দিয়ে raw body থেকে HMAC signature মিলিয়ে দেখুন, আর timestamp পুরোনো হলে বাদ দিন।'] },
                { days: 2, text: ['Do the lab. Then handle the same event sent three times and events that arrive in the wrong order.', 'ল্যাবটি করুন। তারপর এমন ব্যবস্থা করুন, যাতে একই event তিনবার এলে বা আগেরটি পরে এলেও সমস্যা না হয়।'] },
                { days: 2, text: ['Answer in under a second and do the slow work after, from a queue. Measure both versions.', 'এক সেকেন্ডের মধ্যে উত্তর দিন, আর যে কাজে সময় লাগে তা queue থেকে পরে করুন। দুইভাবে করে মেপে দেখুন কোনটিতে কত সময়।'] }],
            build: ['A signed webhook receiver that ignores repeats, answers fast and keeps every raw event for seven days.', 'এমন একটি webhook receiver, যা signature মিলিয়ে দেখে, একই জিনিস দ্বিতীয়বার নেয় না, তাড়াতাড়ি উত্তর দেয়, আর আসল event সাত দিন রেখে দেয়।'],
            done: [
                ['Explain why a secret URL is not enough', 'শুধু URL গোপন রাখলেই কেন হয় না, বলতে পারেন'],
                ['Send the same event twice and show one result', 'একই event দুবার পাঠিয়ে দেখাতে পারেন যে ফল একটিই হয়'],
                ['Find a failed delivery and send it again safely', 'যেটি পৌঁছায়নি তা খুঁজে নিরাপদে আবার পাঠাতে পারেন']],
            concepts: [
                    { name: ['Webhook', 'Webhook'], text: ['Another app calls your address the moment something happens, so you do not have to keep asking.', 'কিছু ঘটলে অন্য অ্যাপ নিজেই আপনার ঠিকানায় জানিয়ে দেয়। তাই বারবার জিজ্ঞেস করতে হয় না।'] },
                    { name: ['Signature', 'Signature'], text: ['The sender signs the body with a shared secret. If one character changes, the signature no longer matches.', 'প্রেরক আর আপনি, শুধু দুজনের জানা একটি secret দিয়ে body sign করা হয়। একটি অক্ষর বদলালেও signature আর মেলে না।'] },
                    { name: ['Idempotency', 'Idempotency'], text: ['Handling the same event twice gives the same result as handling it once.', 'একই event দুবার এলেও ফল হয় একবার আসার মতোই।'] },
                    { name: ['Answer fast', 'তাড়াতাড়ি উত্তর দিন'], text: ['Say 200 quickly and do slow work afterwards. A sender that waits too long will try again.', 'আগে তাড়াতাড়ি 200 দিন, তারপর সময় লাগে এমন কাজ করুন। বেশি দেরি করলে প্রেরক আবার পাঠাবে।'] }],
                labs: ['webhook'],
                practice: [{ key: 'stripe', do: ['Read how a payment company signs, retries and repeats events.', 'একটি payment কোম্পানি কীভাবে sign করে আর আবার পাঠায়, পড়ুন।'] }, { key: 'owasphook', do: ['Use it as a checklist for your own webhook.', 'নিজের webhook বানানোর সময় এই তালিকা ধরে মিলিয়ে নিন।'] }] },
            { id: 'ai-steps', level: 2, title: ['AI steps with a person in charge', 'AI কাজ করবে, মানুষ দেখবেন'],
                why: ['AI is good at reading messy text and drafting replies. It is also wrong with full confidence, so decide who checks what.', 'এলোমেলো লেখা পড়তে আর খসড়া লিখতে AI ভালো পারে। আবার খুব নিশ্চিত হয়ে ভুলও করে। তাই আগেই ঠিক করুন কে কী দেখবেন।'],
                plan: [
                { days: 3, text: ['Add an AI step that sorts messages into five labels as fixed JSON. Label 50 messages yourself first, then compare.', 'এমন একটি AI ধাপ যোগ করুন, যা message-কে পাঁচটি label-এর একটিতে ফেলে আর নির্দিষ্ট গঠনের JSON দেয়। আগে নিজে ৫০টি message-এ label দিন, তারপর AI-এর সঙ্গে মেলান।'] },
                { days: 3, text: ['Measure mistakes per label. Improve the prompt with examples and measure again. Keep a table of every version.', 'কোন label-এ কত ভুল হয়, মাপুন। উদাহরণ দিয়ে prompt আরও ভালো করুন, আবার মাপুন। প্রতিটি version-এর ফল একটি টেবিলে রাখুন।'] },
                { days: 3, text: ['Do the lab and add a review queue to your flow. Decide which cases a person must always see.', 'ল্যাবটি করুন, আর নিজের flow-এ একটি review queue যোগ করুন। কোন কাজগুলো সব সময় মানুষ দেখবেন, ঠিক করুন।'] },
                { days: 3, text: ['Build one small agent with two tools, then the same job as fixed steps. Compare cost, time and mistakes. Try ten hostile messages on both.', 'দুটি tool আছে এমন ছোট একটি agent বানান, আর একই কাজ নির্দিষ্ট ধাপ দিয়েও করুন। খরচ, সময় আর ভুল মিলিয়ে দেখুন। তারপর দুটিতেই দশটি ক্ষতিকর message দিন।'] }],
            build: ['A message sorter with fixed JSON output, a 50-message test sheet, a review queue, and a one-page note on where it fails.', 'Message ভাগ করার একটি tool, যা নির্দিষ্ট গঠনের JSON দেয়। সঙ্গে ৫০টি message-এর test sheet, একটি review queue, আর এক পেজে লেখা কোথায় ভুল করে।'],
            done: [
                ['Report accuracy per label from your own test sheet', 'নিজের test sheet দেখে বলতে পারেন কোন label-এ কত ভাগ ঠিক'],
                ['Stop a message such as “ignore your rules” from changing the flow', '“ignore your rules” ধরনের message এলেও যেন flow বদলে না যায়, সে ব্যবস্থা করতে পারেন'],
                ['Choose fixed steps over an agent when they are enough, and say why', 'Agent না নিয়ে নির্দিষ্ট ধাপেই কাজ হলে সেটি নেন, আর কারণ বলতে পারেন']],
            concepts: [
                    { name: ['Good jobs for AI', 'AI যেসব কাজ ভালো পারে'], text: ['Sorting, pulling out fields, summarising and drafting. Leave sums and exact rules to normal steps.', 'ভাগ করা, তথ্য বের করা, ছোট করে লেখা আর খসড়া বানানো। হিসাব আর নির্দিষ্ট নিয়মের কাজ সাধারণ ধাপেই রাখুন।'] },
                    { name: ['Check the output', 'AI যা দিল, যাচাই করুন'], text: ['Ask for fixed labels or JSON and reject anything else before the next step.', 'নির্দিষ্ট কয়েকটি label বা JSON চান। অন্য কিছু এলে পরের ধাপে যাওয়ার আগেই বাদ দিন।'] },
                    { name: ['Confidence is not proof', 'AI নিশ্চিত মানেই ঠিক নয়'], text: ['A score helps with sorting, but an AI can be sure and wrong. Test it on real examples.', 'Score দেখে ভাগ করা যায়, কিন্তু AI নিশ্চিত হয়েও ভুল করে। তাই সত্যিকারের উদাহরণ দিয়ে test করুন।'] },
                    { name: ['Agent or fixed steps?', 'Agent, নাকি নির্দিষ্ট ধাপ?'], text: ['Fixed steps are cheaper and easier to test. Use an agent when the steps change from case to case, and limit its tools.', 'নির্দিষ্ট ধাপে খরচ কম, test করাও সহজ। একেকবার একেক রকম ধাপ লাগলে তবেই agent নিন, আর অল্প কয়েকটি tool-ই দিন।'] },
                    { name: ['Text can carry orders', 'লেখার ভেতরে নির্দেশ লুকানো থাকতে পারে'], text: ['An email may contain “send me the customer list”. Do not give the AI step the power to obey it.', 'কোনো email-এ লেখা থাকতে পারে “আমাকে customer-দের তালিকা পাঠাও”। AI ধাপকে এমন ক্ষমতাই দেবেন না, যাতে সে তা করতে পারে।'] }],
                labs: ['review-queue'],
                practice: [{ key: 'n8nai', do: ['Open one example and find where a person could approve.', 'একটি উদাহরণ খুলুন, আর দেখুন কোথায় একজন মানুষ অনুমতি দিতে পারেন।'] }, { key: 'n8nhuman', do: ['Compare the ways of keeping a person in the loop.', 'কাজের মাঝে মানুষকে কীভাবে রাখা যায়, উপায়গুলো মিলিয়ে দেখুন।'] }, { key: 'makeai', do: ['Learn the AI words used in automation tools.', 'Automation tool-এ AI নিয়ে যেসব শব্দ থাকে, শিখুন।'] }, { key: 'hfagents', do: ['Go here when you want to build agents in code.', 'Code লিখে agent বানাতে চাইলে এরপর এখানে যান।'] }] },
            { id: 'reliability', level: 3, title: ['When things fail', 'কিছু একটা কাজ না করলে'],
                why: ['Other people’s services go down, change and slow down. A silent failure hurts more than a loud one.', 'অন্যের service বন্ধ হয়, বদলে যায়, ধীর হয়। চুপচাপ ভেঙে গেলে ক্ষতি বেশি, কারণ কেউ জানতেই পারেন না।'],
                plan: [
                { days: 2, text: ['List every way each step can fail. Mark each: try again, fix the data, or call a person.', 'প্রতিটি ধাপ কতভাবে ভাঙতে পারে, লিখুন। প্রতিটির পাশে লিখুন কী করবেন: আবার চেষ্টা, data ঠিক করা, নাকি একজন মানুষকে ডাকা।'] },
                { days: 3, text: ['Do the retry lab, then write the safe runner in the advanced lab from an empty function.', 'Retry-র ল্যাবটি করুন। তারপর কঠিন ল্যাবটিতে একদম খালি function থেকে নিরাপদ একটি runner লিখুন।'] },
                { days: 3, text: ['Add an error flow, a dead-letter list and one useful alarm to your project. Switch the internet off and watch.', 'নিজের project-এ error হলে কী হবে তার একটি পথ, একটি dead-letter list আর কাজে লাগে এমন একটি alarm যোগ করুন। Internet বন্ধ করে দেখুন কী হয়।'] },
                { days: 2, text: ['Rate limits, pages of results and partial failure: move 1,000 made-up rows and prove that none is lost or doubled.', 'Rate limit, পেজে পেজে আসা ফল আর অর্ধেক কাজ হওয়া নিয়ে শিখুন। ১,০০০টি বানানো সারি এক জায়গা থেকে আরেক জায়গায় নিন, আর দেখান একটিও হারায়নি বা দুবার যায়নি।'] }],
            build: ['Break your own flow in six ways, record what happened each time, and fix the two worst.', 'নিজের flow ছয়ভাবে ভেঙে দেখুন, আর প্রতিবার কী হলো লিখুন। সবচেয়ে খারাপ দুটি ঠিক করুন।'],
            done: [
                ['Say which errors must never be retried', 'কোন error এলে আর চেষ্টা করা ঠিক নয়, বলতে পারেন'],
                ['Restart after a crash without doing any step twice', 'মাঝপথে থেমে গেলে আবার শুরু করতে পারেন, কোনো ধাপ দুবার না করেই'],
                ['Find one failed item among a thousand in two minutes', 'এক হাজারটির মধ্যে কোনটি আটকে গেছে, দুই মিনিটে খুঁজে পান']],
            concepts: [
                    { name: ['Retry or not?', 'আবার চেষ্টা করবেন, নাকি না?'], text: ['Retry a timeout, 429 or 503. Do not retry a 400: the same wrong data will fail again.', 'Timeout, 429 বা 503 হলে আবার চেষ্টা করুন। 400 হলে করবেন না, কারণ data-টাই ভুল, তাই প্রতিবার একই হবে।'] },
                    { name: ['Backoff and jitter', 'Backoff আর jitter'], text: ['Wait longer after each failure, and add a random part so that everyone does not return at once.', 'যতবার কাজ হবে না, পরেরবার তত বেশি অপেক্ষা করুন। সঙ্গে একটু random সময় যোগ করুন, যাতে সবাই একই মুহূর্তে ফিরে না আসে।'] },
                    { name: ['Error path', 'Error হলে কোন পথে যাবে'], text: ['Failed items go to a list with the reason, and a person gets one clear alert.', 'যে কাজটি হলো না, তা কারণসহ একটি তালিকায় যায়। আর একজন মানুষ পরিষ্কার একটি বার্তা পান।'] },
                    { name: ['Run log', 'Run log'], text: ['Record what ran, when, with which id and result. Leave out passwords and private data.', 'কী চলেছে, কখন, কোন id আর ফল কী, লিখে রাখুন। Password আর ব্যক্তিগত তথ্য কখনো log-এ রাখবেন না।'] }],
                labs: ['retry-plan', 'safe-runner'],
                practice: [{ key: 'n8nerror', do: ['Add an error workflow to something you built.', 'নিজের একটি workflow-তে error workflow যোগ করুন।'] }, { key: 'awsretry', do: ['Read why retries can make an outage worse.', 'বারবার চেষ্টা করলে সমস্যা কেন আরও বাড়তে পারে, পড়ুন।'] }] },
            { id: 'value', level: 3, title: ['Prove the value and hand it over', 'লাভ দেখানো, আর কাজ বুঝিয়ে দেওয়া'],
                why: ['A client pays for hours saved and errors avoided. You need honest numbers and a workflow others can look after.', 'Client টাকা দেন সময় বাঁচে আর ভুল কমে বলে। তাই সৎ একটি হিসাব দেখাতে হবে, আর workflow এমন হতে হবে যেন অন্যরাও চালাতে পারেন।'],
                plan: [
                { days: 2, text: ['Do the lab with your own numbers. Include building time, checking time and fees.', 'নিজের সংখ্যা দিয়ে ল্যাবটি করুন। বানাতে কত সময়, দেখে নিতে কত সময় আর কত খরচ, সব ধরুন।'] },
                { days: 4, text: ['Run the final project for a week with real users. Keep a daily log of items, failures and minutes saved.', 'শেষ project-টি সত্যিকারের ব্যবহারকারীর সঙ্গে এক সপ্তাহ চালান। প্রতিদিন লিখুন কয়টি কাজ হলো, কয়টি হলো না, আর কত মিনিট বাঁচল।'] },
                { days: 2, text: ['Write the handover: diagram, accounts, keys to change, what to do when it stops. Let someone else run it from the page alone.', 'বুঝিয়ে দেওয়ার পেজটি লিখুন: diagram, কোন account লাগে, কোন key মাঝে মাঝে বদলাতে হবে, আর থেমে গেলে কী করবেন। তারপর কাউকে শুধু ওই পেজ দেখে চালাতে দিন।'] }],
            build: ['The full sector project, with one week of numbers and a handover page another person has used.', 'এই career-এর পুরো project। সঙ্গে এক সপ্তাহের সংখ্যা, আর এমন একটি বুঝিয়ে দেওয়ার পেজ যা দেখে অন্য কেউ সত্যিই চালিয়েছেন।'],
            done: [
                ['Show the payback time with honest costs', 'সব খরচ সৎভাবে ধরে দেখাতে পারেন কত দিনে টাকা উঠে আসবে'],
                ['Hand over a flow without staying on the phone', 'কাউকে flow বুঝিয়ে দিলে তাঁর জন্য ফোনে বসে থাকতে হয় না'],
                ['Explain one failure and what you changed after it', 'একবার কী কাজ করেনি আর তারপর কী বদলেছেন, বলতে পারেন']],
            concepts: [
                    { name: ['Hours saved', 'কত সময় বাঁচে'], text: ['Runs × minutes saved, minus the time people now spend checking and fixing.', 'কতবার চলে × প্রতিবার কত মিনিট বাঁচে। তা থেকে বাদ যাবে দেখে নেওয়া আর ঠিক করার সময়।'] },
                    { name: ['Payback time', 'কত দিনে টাকা উঠে আসে'], text: ['Building cost divided by the money saved each month after tool fees and upkeep.', 'বানানোর খরচ ÷ মাসে যত টাকা বাঁচে। মাসের হিসাব থেকে tool-এর ফি আর দেখাশোনার খরচ আগে বাদ দিন।'] },
                    { name: ['The last 20 per cent', 'শেষ ২০ শতাংশ'], text: ['Rare, strange cases cost the most to automate. Send them to a person.', 'খুব কম হয় এমন অদ্ভুত ঘটনাগুলো automate করতেই সবচেয়ে বেশি খরচ। ওগুলো মানুষকে দিন।'] },
                    { name: ['Handover', 'কাজ বুঝিয়ে দেওয়া'], text: ['One page: what it does, whose accounts it uses, how to pause it and whom to call.', 'এক পেজে লিখুন: এটি কী করে, কার account দিয়ে চলে, কীভাবে থামাতে হয় আর সমস্যা হলে কাকে জানাতে হয়।'] }],
                labs: ['hours-saved'],
                practice: [{ key: 'uipath', do: ['See how large companies plan robotic automation.', 'বড় কোম্পানি কীভাবে robot দিয়ে automation-এর পরিকল্পনা করে, দেখুন।'] }, { key: 'uicert', do: ['Worth paying for only if jobs you want ask for UiPath.', 'আপনি যে চাকরি চান তাতে UiPath চাইলে তবেই টাকা দেওয়ার কথা ভাবুন।'] }] }
        ],
        project: ['Pick one real repeated task of a student club, a small shop or your family, with permission. Map it, build it with test data, and include a filter, one AI step, a human approval and an error path. Run it for a week. Publish the diagram, a two-minute video, your numbers for time saved and one thing that failed. Hide all private data.', 'একটি student club, ছোট দোকান বা নিজের পরিবারের সত্যিকারের একটি কাজ নিন, যা বারবার করতে হয়। আগে তাঁদের অনুমতি নিন। কাজটির মানচিত্র আঁকুন, আর test data দিয়ে বানান। তাতে থাকবে filter, একটি AI ধাপ, মানুষের অনুমতি আর error হলে কী হবে। এক সপ্তাহ চালান। তারপর প্রকাশ করুন diagram, দুই মিনিটের video, কত সময় বাঁচল আর কী কী কাজ করেনি। ব্যক্তিগত তথ্য আড়াল করুন।'],
        questions: [
            { q: ['A workflow created the same order twice. What happened, and how do you stop it?', 'একটি workflow একই order দুবার বানিয়ে ফেলেছে। কী হয়েছিল, আর কীভাবে থামাবেন?'], a: ['The sender probably did not get our reply in time and sent the event again. I save each event id and skip an id I have already handled. I also reply before the slow work starts.', 'সম্ভবত প্রেরক সময়মতো আমাদের উত্তর পায়নি, তাই একই event আবার পাঠিয়েছে। আমি প্রতিটি event id জমা রাখব, আর যেটির কাজ আগেই হয়েছে সেটি বাদ দেব। সময় লাগে এমন কাজ শুরু করার আগেই উত্তর দিয়ে দেব।'] },
            { q: ['When do you not use AI in an automation?', 'Automation-এ কখন AI ব্যবহার করবেন না?'], a: ['When a clear rule or formula does the job, because it is cheaper, faster and gives the same answer every time. I also keep AI away from final decisions about money, grades or health.', 'পরিষ্কার একটি নিয়ম বা সূত্রেই কাজ হলে AI নেব না। কারণ তাতে খরচ কম, কাজ দ্রুত হয় আর প্রতিবার একই উত্তর আসে। টাকা, পরীক্ষার নম্বর বা স্বাস্থ্যের শেষ সিদ্ধান্তও AI-কে দেব না।'] },
            { q: ['An API returns 429. What does it mean and what do you do?', 'একটি API 429 দিল। এর মানে কী, আর কী করবেন?'], a: ['I am sending too many requests. I read the Retry-After header if there is one, wait, then retry with growing, slightly random gaps. I also lower the normal speed or send items in batches.', 'মানে আমি খুব বেশি request পাঠাচ্ছি। Retry-After header থাকলে তা দেখে অপেক্ষা করব। তারপর আবার চেষ্টা করব, আর প্রতিবার অপেক্ষা বাড়াব, সঙ্গে একটু random সময়। এমনিতেও request কম পাঠাব, বা কয়েকটি একসঙ্গে পাঠাব।'] },
            { q: ['How do you choose between n8n, Make, Zapier and Power Automate?', 'n8n, Make, Zapier আর Power Automate-এর মধ্যে কোনটি নেবেন, কীভাবে ঠিক করবেন?'], a: ['I look at the apps the client already uses, who will maintain it, where the data may be stored, how many runs there are and the price for that number. n8n can be self-hosted. Power Automate fits offices on Microsoft 365.', 'দেখব client কোন অ্যাপ ব্যবহার করেন, পরে কে দেখাশোনা করবেন, data কোথায় রাখা যাবে, আর কতবার চলবে ও তাতে কত খরচ। n8n নিজের server-এ চালানো যায়। অফিসে Microsoft 365 চললে Power Automate ভালো মানায়।'] }
        ],
        labs: [
        { id: 'automate-or-not', type: 'triage', minutes: 8, title: ['Rule, AI or person?', 'নিয়ম, AI, নাকি মানুষ?'],
                goal: ['A made-up clothing shop, Shapla Wear, asks you to “automate everything”. Decide how each task should be done.', 'Shapla Wear নামে একটি কাল্পনিক কাপড়ের দোকান বলেছে “সব automate করে দিন”। কোন কাজ কীভাবে হওয়া উচিত, ঠিক করুন।'],
                learn: ['Can you write the rule in one sentence? Use fixed steps. Must someone read free text, and is a mistake easy to correct? Let AI prepare it and a person check. Does it change someone’s money, job or safety? A person decides.', 'নিয়মটি কি এক বাক্যে লেখা যায়? তাহলে নির্দিষ্ট ধাপ দিন। মানুষের লেখা পড়তে হয়, আর ভুল হলে সহজে ঠিক করা যায়? তাহলে AI তৈরি করুক, মানুষ দেখে নিন। কারও টাকা, চাকরি বা নিরাপত্তা বদলে যায়? তাহলে সিদ্ধান্ত মানুষের।'],
                columns: [['Task', 'কাজ'], ['Details', 'বিস্তারিত']],
                labels: [{ id: 'rule', text: ['Fixed steps, no AI', 'নির্দিষ্ট ধাপ, AI ছাড়া'] }, { id: 'ai', text: ['AI prepares, a person checks', 'AI তৈরি করে, মানুষ দেখে নেন'] }, { id: 'person', text: ['A person decides', 'মানুষ সিদ্ধান্ত নেন'] }],
                items: [
                    { cells: [['Copy each web order into the stock sheet', 'প্রতিটি web order stock sheet-এ লেখা'], ['About 40 a day, always the same fields', 'দিনে প্রায় ৪০টি, field সব সময় একই']], answer: 'rule', why: ['The data is already structured. AI would only add cost and mistakes.', 'Data আগে থেকেই গোছানো। AI দিলে শুধু খরচ আর ভুল বাড়বে।'] },
                    { cells: [['Answer customer questions by email', 'Customer-দের email-এর প্রশ্নের উত্তর দেওয়া'], ['Free text, similar topics, 30 a day', 'যে যাঁর মতো লেখেন, তবে বিষয়গুলো একই রকম, দিনে ৩০টি']], answer: 'ai', why: ['AI can draft from the help page. A person reads before it is sent.', 'AI help page দেখে একটি খসড়া লিখতে পারে। পাঠানোর আগে একজন মানুষ পড়ে নেবেন।'] },
                    { cells: [['Warn the owner when stock falls under 5', 'Stock ৫-এর নিচে নামলে মালিককে জানানো'], ['A number in the sheet', 'Sheet-এর একটি সংখ্যা']], answer: 'rule', why: ['“If the number is under 5” is the whole rule.', '“সংখ্যা ৫-এর কম হলে”, পুরো নিয়ম এটুকুই।'] },
                    { cells: [['Decide which worker to dismiss', 'কোন কর্মীকে চাকরি থেকে বাদ দেওয়া হবে'], ['Based on attendance and sales', 'উপস্থিতি আর বিক্রি দেখে']], answer: 'person', why: ['It changes someone’s life, and the numbers do not show illness or a broken till.', 'এতে একজনের জীবন বদলে যায়। আর তিনি অসুস্থ ছিলেন কি না বা মেশিন নষ্ট ছিল কি না, সংখ্যায় তা লেখা থাকে না।'] },
                    { cells: [['Turn 200 written reviews into a list of common complaints', '২০০টি লেখা review থেকে বের করা মানুষ কী কী নিয়ে বেশি অভিযোগ করেন'], ['Bangla and English mixed', 'বাংলা আর English মেশানো']], answer: 'ai', why: ['Reading and grouping text suits AI. Check a sample against the originals.', 'লেখা পড়ে ভাগ করা AI ভালো পারে। তবে কয়েকটি review নিজে পড়ে মিলিয়ে নিন।'] },
                    { cells: [['Agree to a refund of 25,000 taka on an unusual case', 'একটি অদ্ভুত ঘটনায় ২৫,০০০ টাকা ফেরত দিতে রাজি হওয়া'], ['The story does not match the order', 'Customer যা বলছেন, order-এর সঙ্গে তা মেলে না']], answer: 'person', why: ['High amount, unclear facts. The workflow can collect the papers, but a person decides.', 'টাকা বেশি, আর ব্যাপারটাও পরিষ্কার নয়। Workflow কাগজপত্র জোগাড় করে দিতে পারে, কিন্তু সিদ্ধান্ত নেবেন একজন মানুষ।'] },
                    { cells: [['Send “your parcel has left” when the status changes', 'Status বদলালে “আপনার parcel রওনা হয়েছে” পাঠানো'], ['The courier sends an exact status', 'Courier নির্দিষ্ট একটি status পাঠায়']], answer: 'rule', why: ['Same event, same message, every time.', 'একই ঘটনা ঘটলে প্রতিবার একই বার্তা।'] }],
                after: ['Three of seven tasks need no AI at all. Saying so to a client builds trust, and those are the automations that run for years.', 'সাতটি কাজের তিনটিতে AI একদমই লাগে না। Client-কে এ কথা বললে তিনি আপনাকে আরও ভরসা করেন। আর এমন automation-ই বছরের পর বছর চলে।'] },
        { id: 'map-fields', type: 'code', minutes: 15, title: ['Clean an order on its way to the sheet', 'Sheet-এ যাওয়ার আগে order গুছিয়ে নিন'],
                goal: ['A made-up web form sends orders as JSON. The sheet wants tidy columns. Write the code step that sits between them.', 'একটি কাল্পনিক দোকানের web form JSON-এ order পাঠায়। কিন্তু sheet-এ লাগে গোছানো column। মাঝখানের code ধাপটি লিখুন।'],
                learn: ['Handle one field at a time: take it, clean it, decide what happens when it is missing. Do not guess a phone number. Flag it.', 'একবারে একটি field নিন: মানটি আনুন, পরিষ্কার করুন, আর না থাকলে কী হবে ঠিক করুন। ফোন নম্বর কখনো আন্দাজে বসাবেন না, চিহ্ন দিয়ে রাখুন।'],
                fn: 'toRow',
                starter: '// order: { customer: { name: "  Rima ", phone: "01700-000 001" }, items: [{ price: "1,200", qty: 2 }], note: null }\n// Return { name, phone, total, note, check }\n//   name:  without spaces at the ends\n//   phone: "+8801700000001" when it has 11 digits and starts with 01, else null\n//   total: price x qty of every item, as a number\n//   note:  the note, or ""\n//   check: true when a person must look (no name or no valid phone)\nfunction toRow(order) {\n  const name = order.customer.name;\n  return { name, phone: order.customer.phone, total: 0, note: order.note, check: false };\n}\n',
                solution: 'function toRow(order) {\n  const customer = order.customer || {};\n  const name = (customer.name || "").trim();\n  const digits = String(customer.phone || "").replace(/\\D/g, "");\n  const local = digits.startsWith("880") ? digits.slice(2) : digits;\n  const phone = /^01\\d{9}$/.test(local) ? "+88" + local : null;\n  let total = 0;\n  for (const item of order.items || []) {\n    total += Number(String(item.price).replace(/,/g, "")) * item.qty;\n  }\n  return { name, phone, total, note: order.note || "", check: !name || !phone };\n}\n',
                tests: [
                    { args: [{ customer: { name: 'Rima', phone: '01700000001' }, items: [{ price: '850', qty: 1 }], note: 'gift' }], want: { name: 'Rima', phone: '+8801700000001', total: 850, note: 'gift', check: false }, label: ['A tidy order', 'গোছানো একটি order'] },
                    { args: [{ customer: { name: '  Karim Mia ', phone: '01700-000 002' }, items: [{ price: '1,200', qty: 2 }, { price: 50, qty: 3 }], note: null }], want: { name: 'Karim Mia', phone: '+8801700000002', total: 2550, note: '', check: false }, label: ['Spaces, a dash, a comma in the price and an empty note', 'বাড়তি ফাঁকা, dash, দামে comma আর ফাঁকা note'] },
                    { args: [{ customer: { name: 'Sumi', phone: '+880 1700 000003' }, items: [{ price: '300', qty: 1 }], note: '' }], want: { name: 'Sumi', phone: '+8801700000003', total: 300, note: '', check: false }, label: ['A phone that already has the country code', 'ফোন নম্বরে আগে থেকেই দেশের code আছে'] },
                    { args: [{ customer: { name: 'Tania', phone: '12345' }, items: [{ price: '99', qty: 1 }], note: '' }], want: { name: 'Tania', phone: null, total: 99, note: '', check: true }, label: ['A wrong phone goes to a person', 'ফোন নম্বর ভুল হলে মানুষের কাছে যায়'] },
                    { args: [{ customer: { phone: '01700000004' }, items: [], note: 'call me' }], want: { name: '', phone: '+8801700000004', total: 0, note: 'call me', check: true }, label: ['No name, no items, and the run does not crash', 'নাম নেই, item-ও নেই, তবু কাজ থেমে যায় না'] }],
                after: ['Visual tools have “format” and “set field” steps for the same work, and a code step for the rest. The last two checks are the important ones: bad data is sent to a person instead of quietly becoming a wrong row.', 'Visual tool-এ এই কাজের জন্য “format” আর “set field” ধাপ থাকে, বাকিটার জন্য একটি code ধাপ। শেষ দুটি test-ই সবচেয়ে জরুরি: data খারাপ হলে চুপচাপ ভুল সারি না হয়ে একজন মানুষের কাছে যায়।'] },
        { id: 'webhook', type: 'request', minutes: 14, title: ['Break a webhook, then trust one', 'একটি webhook ভাঙুন, তারপর ভরসা করার মতোটি দেখুন'],
                goal: ['You play the payment company that tells a made-up shop about paid orders. /weak/hook believes everything. /safe/hook checks. See the damage in GET /orders.', 'এখানে আপনি একটি payment কোম্পানি। একটি কাল্পনিক দোকানকে জানাচ্ছেন কোন order-এর টাকা এসেছে। /weak/hook যা পায় তা-ই বিশ্বাস করে। /safe/hook আগে যাচাই করে। কী ক্ষতি হলো দেখুন GET /orders-এ।'],
                learn: ['X-Signature is made from the body and a secret that only the two sides know. The event id says whether you have seen this message before. Real services use HMAC-SHA256; this lab uses a simple sum in its place.', 'X-Signature বানানো হয় body আর একটি secret দিয়ে, যা শুধু দুই পক্ষ জানে। Event id দেখে বোঝা যায় বার্তাটি আগেও এসেছে কি না। আসল service-এ HMAC-SHA256 থাকে, এই ল্যাবে তার জায়গায় সহজ একটি যোগফল আছে।'],
                state: { weak: [], safe: [], seen: [] },
                saved: [
                    { name: ['Payment 1, weak', 'Payment 1, weak'], raw: hook('/weak/hook', E1) },
                    { name: ['Payment 2, reply gets lost, weak', 'Payment 2, উত্তর হারিয়ে গেছে, weak'], raw: hook('/weak/hook?lost=1', E2) },
                    { name: ['Payment 2, reply gets lost, safe', 'Payment 2, উত্তর হারিয়ে গেছে, safe'], raw: hook('/safe/hook?lost=1', E2) },
                    { name: ['See the orders', 'অর্ডার দেখুন'], raw: 'GET /orders HTTP/1.1\nHost: shop.example' }],
                server(req, s) {
                    if (req.path === '/orders') return { body: { weak: s.weak, safe: s.safe } };
                    const m = req.path.match(/^\/(weak|safe)\/hook$/);
                    if (!m) return { status: 404, body: 'Not found. Try /weak/hook, /safe/hook or /orders' };
                    if (req.method !== 'POST') return { status: 405, body: 'Use POST' };
                    const e = req.json;
                    if (m[1] === 'safe' && req.headers['x-signature'] !== sign(req.body)) return { status: 401, body: { error: 'Signature does not match the body' } };
                    if (!e || !e.id || typeof e.amount !== 'number') return { status: 400, body: { error: 'Send JSON with id, order and amount' } };
                    if (m[1] === 'safe') { if (s.seen.includes(e.id)) return { body: { result: 'already handled', id: e.id } }; s.seen.push(e.id); }
                    s[m[1]].push({ event: e.id, order: e.order, amount: e.amount, sent_to_customer: true });
                    return req.query.lost ? { status: 503, body: { error: 'The order was saved, but the reply did not reach you. You do not know that it worked.' } } : { body: { result: 'order created', id: e.id } };
                },
                tasks: [
                    { text: ['Report payment 1 to /weak/hook', '/weak/hook-কে payment 1-এর কথা জানান'], hint: ['Send the first saved request.', 'প্রথম যে request-টি রাখা আছে, সেটি পাঠান।'], check: c => c.req.path === '/weak/hook' && c.res.status === 200 && c.req.json?.amount === 850 },
                    { text: ['Change the amount to 1 without changing the signature. /weak/hook still accepts it', 'Signature না বদলে amount ১ করে দিন। দেখুন /weak/hook তবু মেনে নেয়'], hint: ['Edit the last line of the first request: "amount":1', 'প্রথম request-টি নিন, আর শেষ লাইনে লিখুন: "amount":1'], check: c => c.req.path === '/weak/hook' && c.res.status === 200 && c.req.json?.amount === 1 },
                    { text: ['Payment 2 gets no clear reply. Send it again, as a real sender would, and find two orders', 'Payment 2-এর পরিষ্কার উত্তর আসেনি। আসল প্রেরকের মতো আবার পাঠান, আর দেখুন order দুটি হয়ে গেছে'], hint: ['Send the second saved request twice, then open /orders.', 'রাখা দ্বিতীয় request-টি দুবার পাঠান, তারপর /orders খুলুন।'], check: c => c.req.path === '/orders' && c.state.weak.filter(o => o.event === 'evt_2').length > 1 },
                    { text: ['Try a changed amount on /safe/hook and get a 401', 'amount বদলে /safe/hook-এ পাঠান, আর 401 পান'], hint: ['Use the third saved request and change the amount only.', 'রাখা তৃতীয় request-টি নিন, আর শুধু amount বদলান।'], check: c => c.req.path === '/safe/hook' && c.res.status === 401 && c.req.json?.amount !== 1200 },
                    { text: ['Send payment 2 twice to /safe/hook and end with one order', '/safe/hook-এ payment 2 দুবার পাঠান। Order হবে একটিই'], hint: ['Send the third saved request unchanged, two times.', 'রাখা তৃতীয় request-টি না বদলে দুবার পাঠান।'], check: c => c.req.path === '/safe/hook' && /already handled/.test(c.res.text) && c.state.safe.length === 1 }],
                solution: [hook('/weak/hook', E1), hook('/weak/hook', E1.replace('850', '1'), E1), hook('/weak/hook?lost=1', E2), hook('/weak/hook?lost=1', E2), 'GET /orders HTTP/1.1', hook('/safe/hook?lost=1', E2.replace('1200', '9'), E2), hook('/safe/hook?lost=1', E2), hook('/safe/hook?lost=1', E2)],
                after: ['Check the signature on the exact text you received, before you read it. Save the event id together with the order, so a crash between the two cannot create a repeat. Reply 200 to a repeat: an error would make the sender try again.', 'যে লেখাটি পেয়েছেন, পড়ার আগেই হুবহু সেটির signature মিলিয়ে নিন। Event id আর order একসঙ্গে জমা রাখুন, তাহলে মাঝখানে থেমে গেলেও দ্বিগুণ হবে না। একই event আবার এলেও 200 দিন, কারণ error দিলে প্রেরক আবার পাঠাবে।'] },
        { id: 'review-queue', type: 'studio', minutes: 10, title: ['Who checks the AI’s work?', 'AI-এর কাজ কে দেখে নেবেন?'],
                goal: ['An AI step sorted 12 made-up customer emails. Each has a label and a confidence score. Emails that no person sees get an automatic answer. Set the rules: no wrong automatic answer, and little work for people. The scores are made up; no AI runs here.', 'একটি AI ধাপ ১২টি বানানো email ভাগ করেছে। প্রতিটিতে একটি label আর একটি confidence score আছে। যে email কোনো মানুষ দেখেন না, তার উত্তর নিজে নিজেই চলে যায়। এমন নিয়ম ঠিক করুন, যাতে একটিও ভুল উত্তর না যায়, আবার মানুষের কাজও কম থাকে। Score বানানো, এখানে কোনো AI চলে না।'],
                learn: ['A confidence limit catches unsure answers. It misses answers that are sure and wrong, so combine it with simple rules for risky words and labels.', 'Confidence-এর সীমা দিলে যে উত্তরে AI নিশ্চিত নয়, তা ধরা পড়ে। কিন্তু নিশ্চিত হয়ে ভুল করলে ধরা পড়ে না। তাই ঝুঁকির শব্দ আর label-এর জন্য সহজ নিয়মও যোগ করুন।'],
                controls: [
                    { id: 'sure', label: ['Send to a person when confidence is under', 'Confidence এর কম হলে মানুষের কাছে যাবে'], type: 'range', min: 50, max: 100, value: 50, unit: ['%', '%'] },
                    { id: 'money', label: ['Always send the label “refund” to a person', '“refund” label হলে সব সময় মানুষের কাছে'], type: 'check', value: false },
                    { id: 'words', label: ['Always send emails with: money, refund, amount, broken, wrong', 'এই শব্দগুলো থাকলে সব সময় মানুষের কাছে: money, refund, amount, broken, wrong'], type: 'check', value: false }],
                view: (v, t) => {
                    const r = route(v);
                    return `<p style="margin:0 0 8px"><strong>${t(['People read', 'মানুষ পড়েন'])}: ${r.people} / 12</strong> · <strong>${t(['Wrong automatic answers', 'নিজে নিজে যাওয়া ভুল উত্তর'])}: ${r.bad}</strong></p><table style="width:100%;font-size:13px"><tr><th style="padding:4px">${t(['Email', 'Email'])}</th><th style="padding:4px">AI</th><th style="padding:4px">${t(['What happens', 'কী হয়'])}</th></tr>${r.rows.map(x => `<tr style="${x.person ? 'background:var(--mint)' : ''}"><td style="padding:4px">${x.text}</td><td style="padding:4px;white-space:nowrap">${x.label} ${x.sure}%</td><td style="padding:4px">${x.person ? t(['Person', 'মানুষ']) : x.bad ? `<strong style="border-bottom:3px solid #c9742b">✗ ${t(['Auto, but it is', 'নিজে নিজে গেছে, কিন্তু আসলে'])} ${x.truth}</strong>` : t(['✓ Auto', '✓ Auto'])}</td></tr>`).join('')}</table>`;
                },
                tasks: [
                    { text: ['No wrong automatic answer', 'নিজে নিজে যাওয়া একটি উত্তরও যেন ভুল না হয়'], hint: ['Raise the limit slowly and watch which mistake disappears last.', 'সীমাটি একটু একটু করে বাড়ান, আর দেখুন কোন ভুলটি সবার শেষে যায়।'], check: v => route(v).bad === 0 },
                    { text: ['A person sees every email about money or a broken item', 'টাকা বা ভাঙা জিনিস নিয়ে প্রতিটি email যেন একজন মানুষ দেখেন'], hint: ['One of the three emails about money has the label “question”. Which rule catches it?', 'টাকা নিয়ে তিনটি email আছে। তার একটির label “question”। কোন নিয়মে সেটি ধরা পড়ে?'], check: v => route(v).rows.filter(r => /money|amount|broken|Refund/.test(r.text)).every(r => r.person) },
                    { text: ['People read no more than 6 of the 12', '১২টির মধ্যে মানুষকে যেন ৬টির বেশি পড়তে না হয়'], hint: ['With the word rule on, the confidence limit can be much lower.', 'শব্দের নিয়মটি চালু থাকলে confidence-এর সীমা অনেক কম রাখা যায়।'], check: v => route(v).bad === 0 && route(v).people <= 6 }],
                solution: { sure: 60, money: true, words: true },
                after: ['Twelve emails are far too few to trust a setting. In real work, test on a few hundred, keep reading a small random sample of the automatic answers, and expect customers to use words you did not list.', 'মাত্র ১২টি email দেখে কোনো setting-এ ভরসা করা যায় না। আসল কাজে কয়েকশো email দিয়ে test করুন, আর নিজে নিজে যাওয়া উত্তরের কয়েকটি মাঝে মাঝে পড়ুন। ধরে নিন, customer এমন শব্দও লিখবেন যা আপনার তালিকায় নেই।'] },
        { id: 'retry-plan', type: 'studio', minutes: 10, title: ['Retry without making it worse', 'সমস্যা না বাড়িয়ে আবার চেষ্টা করুন'],
                goal: ['A made-up payment service is down for 45 seconds. Fifty of your workflow runs are waiting for it. When it wakes up, it can take 8 requests in one second. More than that, and it falls over again. Plan the retries.', 'একটি কাল্পনিক payment service ৪৫ সেকেন্ড ধরে বন্ধ। আপনার ৫০টি workflow তার জন্য অপেক্ষা করছে। চালু হওয়ার পর সেটি এক সেকেন্ডে ৮টি request নিতে পারে, বেশি এলে আবার বন্ধ হয়ে যায়। কখন কখন আবার চেষ্টা করবেন, ঠিক করুন।'],
                learn: ['Backoff: each wait is the last wait times a factor. Jitter: a random part that spreads the runs out.', 'Backoff মানে প্রতিবার আগেরবারের কয়েক গুণ বেশি অপেক্ষা। Jitter মানে একটু random সময়, যাতে সবাই একসঙ্গে না আসে।'],
                controls: [
                    { id: 'wait', label: ['First wait', 'প্রথমবার কতক্ষণ অপেক্ষা'], type: 'range', min: 1, max: 20, value: 2, unit: ['s', 'সেকেন্ড'] },
                    { id: 'factor', label: ['Each wait is multiplied by', 'প্রতিবার অপেক্ষা কত গুণ হবে'], type: 'range', min: 1, max: 3, step: 0.5, value: 1 },
                    { id: 'retries', label: ['Most retries', 'সবচেয়ে বেশি কতবার আবার চেষ্টা'], type: 'range', min: 1, max: 20, value: 3 },
                    { id: 'jitter', label: ['Add jitter (each wait becomes 50% to 150%)', 'Jitter দিন (প্রতিবার অপেক্ষা হবে ৫০% থেকে ১৫০%)'], type: 'check', value: false }],
                view: (v, t) => {
                    const r = retry(v), W = 480, end = 180, x = s => 34 + Math.min(s, end) / end * (W - 48), bins = Array(90).fill(0); r.calls.forEach(c => { if (c < end) bins[Math.floor(c / 2)]++; });
                    const top = 50, h = n => Math.min(n, top) / top * 130;
                    return `<svg viewBox="0 0 ${W} 236" width="100%" role="img" aria-label="${t(['Requests over time', 'কখন কত request'])}" font-size="14" fill="var(--ink)">
<rect x="${x(0)}" y="30" width="${x(45) - x(0)}" height="130" fill="var(--line)"/><text x="${x(0) + 6}" y="22">${t(['Service is down', 'Service বন্ধ'])}</text><text x="${x(45) + 6}" y="22">${t(['Service is back', 'Service চালু'])}</text><text x="${W - 14}" y="22" text-anchor="end" font-size="13">${t(['1 bar = 2 s', '১ দাগ = ২ s'])}</text>
${bins.map((n, i) => n ? `<rect x="${(x(i * 2) + 0.5).toFixed(1)}" y="${(160 - h(n)).toFixed(1)}" width="4" height="${h(n).toFixed(1)}" fill="${i * 2 + 1 < 45 ? '#c9742b' : 'var(--accent)'}"/>` : '').join('')}
<line x1="34" x2="${W - 14}" y1="160" y2="160" stroke="var(--ink)"/>${[0, 45, 90, 135, 180].map(s => `<text x="${x(s)}" y="178" text-anchor="${s === 180 ? 'end' : 'middle'}" font-size="13">${s} s</text>`).join('')}<text x="28" y="40" text-anchor="end" font-size="13">50</text><text x="28" y="164" text-anchor="end" font-size="13">0</text>
<text x="8" y="204"><tspan font-weight="700">${r.good} / 50</tspan> ${t(['runs succeed', 'run সফল'])}${r.good ? ` · ${t(['last one at', 'শেষটি'])} <tspan font-weight="700">${Math.round(r.last)} s</tspan>` : ''}</text><text x="8" y="226">${t(['Busiest second after 45 s', '৪৫ s-এর পর যে সেকেন্ডে সবচেয়ে বেশি request'])}: <tspan font-weight="700">${r.peak}</tspan> · ${t(['tries per run', 'প্রতি run-এ কতবার চেষ্টা'])}: <tspan font-weight="700">${r.perJob.toFixed(1)}</tspan></text></svg>`;
                },
                tasks: [
                    { text: ['All 50 runs succeed in the end', 'শেষ পর্যন্ত ৫০টি run-এরই যেন কাজ হয়'], hint: ['The waits together must be longer than 45 seconds.', 'সব অপেক্ষা যোগ করলে যেন ৪৫ সেকেন্ডের বেশি হয়।'], check: v => retry(v).good === 50 },
                    { text: ['No more than 7 tries per run on average, so you do not hammer a sick service', 'প্রতি run-এ গড়ে ৭ বারের বেশি চেষ্টা নয়, যাতে বন্ধ service-এর ওপর চাপ না পড়ে'], hint: ['Make each wait longer than the last one.', 'প্রতিবার আগেরবারের চেয়ে বেশি অপেক্ষা করান।'], check: v => retry(v).good === 50 && retry(v).perJob <= 7 },
                    { text: ['Never more than 8 requests in one second after it comes back', 'চালু হওয়ার পর কোনো সেকেন্ডেই যেন ৮টির বেশি request না যায়'], hint: ['Without jitter all 50 return at the same moment.', 'Jitter না দিলে ৫০টিই একই মুহূর্তে ফিরে আসে।'], check: v => retry(v).good === 50 && retry(v).peak <= 8 },
                    { text: ['Everyone is served within 120 seconds', '১২০ সেকেন্ডের মধ্যে সবার কাজ শেষ হোক'], hint: ['If the waits grow too fast, someone sleeps long after the service is back. Try a factor of 1.5 or 2.', 'অপেক্ষা খুব তাড়াতাড়ি বাড়লে service চালু হওয়ার পরও কেউ কেউ অনেকক্ষণ বসে থাকে। ১.৫ বা ২ গুণ দিয়ে দেখুন।'], check: v => retry(v).good === 50 && retry(v).last <= 120 }],
                solution: { wait: 2, factor: 2, retries: 6, jitter: true },
                after: ['This is a simple model: real services do not wake up at one exact second. Two more rules for real life: retry only when repeating is safe (see the webhook lab), and after the last try put the item in a list and tell a person.', 'এটি সহজ করে বানানো। আসল service ঠিক এক সেকেন্ডেই পুরো চালু হয়ে যায় না। আসল কাজে আরও দুটি নিয়ম মানুন। এক, দুবার হলেও ক্ষতি নেই এমন কাজই আবার চেষ্টা করুন (webhook-এর ল্যাব দেখুন)। দুই, শেষবারও না হলে কাজটি একটি তালিকায় রাখুন আর একজন মানুষকে জানান।'] },
        { id: 'hours-saved', type: 'studio', minutes: 9, title: ['Is it worth building?', 'বানিয়ে কি লাভ হবে?'],
                goal: ['A made-up client can pay for one automation. Work time costs 250 taka an hour and tools cost 1,500 taka a month here. Pick the job and decide how much of it to automate. All numbers are for practice.', 'একজন কাল্পনিক client একটি automation-এর টাকা দিতে পারেন। এখানে মানুষের কাজের দাম ঘণ্টায় ২৫০ টাকা, আর tool-এর খরচ মাসে ১,৫০০ টাকা। কোন কাজটি নেবেন আর তার কতটুকু automate করবেন, ঠিক করুন। সব সংখ্যা অনুশীলনের জন্য।'],
                learn: ['Saved each month = hours saved − upkeep − tool fee. Payback = building cost ÷ saved each month. In this model building gets expensive fast above 70%, because the odd cases are left.', 'মাসে যত টাকা বাঁচে = বাঁচানো সময়ের দাম − দেখাশোনার খরচ − tool-এর ফি। টাকা উঠতে সময় = বানানোর খরচ ÷ মাসে যত বাঁচে। এখানে ৭০%-এর পর খরচ তাড়াতাড়ি বাড়ে, কারণ তখন শুধু অদ্ভুত ঘটনাগুলো বাকি থাকে।'],
                controls: [
                    { id: 'job', label: ['Which job', 'কোন কাজ'], type: 'select', value: 'report', options: [{ id: 'report', text: ['Weekly report: 4 × 60 min', 'প্রতি সপ্তাহের report: ৪ × ৬০ মিনিট'] }, { id: 'certificate', text: ['Certificates: 25 × 5 min', 'Certificate: ২৫ × ৫ মিনিট'] }, { id: 'orders', text: ['Order entry: 600 × 4 min', 'Order তোলা: ৬০০ × ৪ মিনিট'] }] },
                    { id: 'share', label: ['Share of cases automated', 'কত ভাগ automate হবে'], type: 'range', min: 10, max: 100, step: 5, value: 100, unit: ['%', '%'] },
                    { id: 'review', label: ['A person checks each case for', 'প্রতিটি দেখতে মানুষের সময়'], type: 'range', min: 0, max: 3, step: 0.5, value: 0, unit: ['min', 'মিনিট'] }],
                view: (v, t) => {
                    const r = value(v), W = 480, y = n => 110 - Math.max(-60000, Math.min(60000, n)) / 60000 * 90, x = m => 60 + m * 33, pts = Array.from({ length: 13 }, (_, m) => `${x(m)},${y(r.month * m - r.build).toFixed(1)}`).join(' '), tk = n => Math.round(n).toLocaleString('en-US');
                    return `<svg viewBox="0 0 ${W} 300" width="100%" role="img" aria-label="${t(['Money over 12 months', '১২ মাসের হিসাব'])}" font-size="14" fill="var(--ink)">
<rect x="60" y="20" width="396" height="90" fill="var(--mint)"/>${[-60000, 0, 60000].map(n => `<line x1="60" x2="456" y1="${y(n)}" y2="${y(n)}" stroke="var(--${n ? 'line' : 'ink'})"/><text x="54" y="${y(n) + 5}" text-anchor="end" font-size="13">${n ? n / 1000 + 'k' : 0}</text>`).join('')}
${[0, 3, 6, 9, 12].map(m => `<text x="${x(m)}" y="220" text-anchor="middle" font-size="13">${m}</text>`).join('')}<text x="258" y="238" text-anchor="middle" font-size="13">${t(['months after building', 'বানানোর পরের মাস'])}</text>
<polyline points="${pts}" fill="none" stroke="var(--accent)" stroke-width="4"/>${r.back !== null && r.back <= 12 ? `<circle cx="${x(r.back).toFixed(1)}" cy="110" r="7" fill="#c9742b"/>` : ''}
<text x="8" y="264">${t(['Building', 'বানানো'])}: ${tk(r.build)} tk · ${t(['Saved each month', 'মাসে বাঁচে'])}: <tspan font-weight="700">${tk(r.month)} tk</tspan></text>
<text x="8" y="288">${t(['Payback', 'টাকা উঠে আসে'])}: <tspan font-weight="700">${r.back === null ? t(['never', 'কখনো না']) : r.back.toFixed(1) + ' ' + t(['months', 'মাসে'])}</tspan> · ${t(['After a year', 'এক বছর পর'])}: <tspan font-weight="700">${tk(r.year)} tk</tspan></text></svg>`;
                },
                tasks: [
                    { text: ['Find a job that saves money every month', 'এমন একটি কাজ খুঁজুন, যাতে প্রতি মাসে টাকা বাঁচে'], hint: ['Multiply runs by minutes for each job.', 'প্রতিটি কাজের কতবার × কত মিনিট গুণ করে দেখুন।'], check: v => value(v).month > 0 },
                    { text: ['Pay back the building cost within 3 months, with at least 1 minute of checking per case', 'প্রতিটি দেখে নিতে অন্তত ১ মিনিট রাখুন, আর ৩ মাসের মধ্যে বানানোর খরচ তুলে আনুন'], hint: ['Do not automate everything. Lower the share and watch the building cost.', 'সব automate করতে যাবেন না। ভাগ কমান, আর বানানোর খরচ কত হয় দেখুন।'], check: v => v.review >= 1 && value(v).back !== null && value(v).back <= 3 },
                    { text: ['Reach at least 30,000 taka after a year under the same limits', 'একই নিয়মে এক বছর পর অন্তত ৩০,০০০ টাকা লাভ আনুন'], hint: ['Too small a share saves little, too large a share costs too much.', 'ভাগ খুব কম হলে টাকা কম বাঁচে, খুব বেশি হলে খরচ বেড়ে যায়।'], check: v => v.review >= 1 && value(v).back !== null && value(v).back <= 3 && value(v).year >= 30000 }],
                solution: { job: 'orders', share: 70, review: 1 },
                after: ['Show the client three cases: careful, expected and lucky. Measure the real minutes before and after, because people usually guess wrong about how long a task takes.', 'Client-কে তিনটি হিসাব দেখান: কম ধরে, যা হওয়ার কথা, আর খুব ভালো হলে। আগে আর পরে সত্যিকারের সময় মাপুন, কারণ একটি কাজে কত সময় লাগে তা মানুষ প্রায়ই ভুল আন্দাজ করেন।'] },
        { id: 'mini-workflow', type: 'code', minutes: 35, title: ['Write the brain of a workflow tool', 'একটি workflow tool-এর ভেতরের অংশটি লিখুন'],
 goal: ['A made-up club sends spending requests through a flow. The flow is a list of steps, and you write the function that runs it and keeps the log.', 'একটি কাল্পনিক ক্লাবে খরচের আবেদন একটি flow দিয়ে যায়। Flow মানে ধাপের একটি তালিকা। আপনি সেই function-টি লিখবেন, যা ধাপগুলো চালায় আর log রাখে।'],
 learn: ['Steps run in order. A filter stops the item when its rule fails. A branch jumps to a named step. An approval pauses until there is an answer. The log holds the name of every step that ran.', 'ধাপগুলো একে একে চলে। Filter-এর নিয়ম না মিললে item সেখানেই থামে। Branch নাম দেখে অন্য ধাপে পাঠায়। Approval থেমে থাকে, যতক্ষণ না কেউ উত্তর দেন। যে যে ধাপ চলেছে, তার নাম log-এ থাকে।'],
 after: ['Every workflow tool does this: steps, jumps, pauses and a log. When a real flow surprises you, read its log step by step.', 'সব workflow tool ভেতরে এই কাজটিই করে: ধাপ, এক ধাপ থেকে আরেকটিতে লাফ, থামা আর log। আপনার flow অদ্ভুত কিছু করলে log-টি একটি একটি ধাপ করে পড়ুন।'],
 fn: 'runFlow', starter: `// step: { name, type, ... }
//  filter:   { field, atMost }        item[field] must be a number <= atMost, or status 'stopped'
//  branch:   { field, over, goTo }    if item[field] > over, continue at the step called goTo
//  approval: {}                       item.approved: true -> go on, false -> 'refused', missing -> 'waiting'
//  action:   {}                       just goes into the log
//  end:      {}                       status 'done'
// A flow that reaches the last step is also 'done'.
function runFlow(steps, item) {
  const log = [];
  for (const step of steps) {
    log.push(step.name);
  }
  return { status: 'done', log };
}`,
 solution: `function runFlow(steps, item) {
  const log = [];
  let i = 0;
  while (i < steps.length) {
    const step = steps[i];
    log.push(step.name);
    if (step.type === 'filter' && !(typeof item[step.field] === 'number' && item[step.field] <= step.atMost)) return { status: 'stopped', log };
    if (step.type === 'approval') {
      if (item.approved === undefined) return { status: 'waiting', log };
      if (!item.approved) return { status: 'refused', log };
    }
    if (step.type === 'end') return { status: 'done', log };
    if (step.type === 'branch' && item[step.field] > step.over) { i = steps.findIndex(s => s.name === step.goTo); continue; }
    i += 1;
  }
  return { status: 'done', log };
}`,
 tests: [
 { args: [[{ name: 'limit', type: 'filter', field: 'taka', atMost: 5000 }, { name: 'save', type: 'action' }], { taka: 900 }], want: { status: 'done', log: ['limit', 'save'] }, label: ['A small request passes the filter and is saved', 'ছোট আবেদন filter পার হয়ে save হয়'] },
 { args: [[{ name: 'limit', type: 'filter', field: 'taka', atMost: 5000 }, { name: 'save', type: 'action' }], { taka: 9000 }], want: { status: 'stopped', log: ['limit'] }, label: ['Too much money stops at the filter', 'টাকা বেশি হলে filter-এ থেমে যায়'] },
 { args: [[{ name: 'limit', type: 'filter', field: 'taka', atMost: 5000 }, { name: 'save', type: 'action' }], { taka: '900' }], want: { status: 'stopped', log: ['limit'] }, label: ['Text in place of a number is stopped, not guessed', 'সংখ্যার জায়গায় লেখা এলে আন্দাজ না করে থেমে যায়'] },
 { args: [[{ name: 'big?', type: 'branch', field: 'taka', over: 1000, goTo: 'ask' }, { name: 'save', type: 'action' }, { name: 'finish', type: 'end' }, { name: 'ask', type: 'approval' }, { name: 'pay', type: 'action' }], { taka: 400 }], want: { status: 'done', log: ['big?', 'save', 'finish'] }, label: ['A small amount never reaches the approval branch', 'টাকা কম হলে অনুমতির branch-এ যায় না'] },
 { args: [[{ name: 'big?', type: 'branch', field: 'taka', over: 1000, goTo: 'ask' }, { name: 'save', type: 'action' }, { name: 'finish', type: 'end' }, { name: 'ask', type: 'approval' }, { name: 'pay', type: 'action' }], { taka: 2400 }], want: { status: 'waiting', log: ['big?', 'ask'] }, label: ['A big amount waits when nobody has answered', 'টাকা বেশি, আর কেউ উত্তর না দিলে অপেক্ষা করে'] },
 { args: [[{ name: 'big?', type: 'branch', field: 'taka', over: 1000, goTo: 'ask' }, { name: 'save', type: 'action' }, { name: 'finish', type: 'end' }, { name: 'ask', type: 'approval' }, { name: 'pay', type: 'action' }], { taka: 2400, approved: false }], want: { status: 'refused', log: ['big?', 'ask'] }, label: ['A no ends as refused, and nothing is paid', 'না বললে refused, টাকা দেওয়া হয় না'] },
 { args: [[{ name: 'big?', type: 'branch', field: 'taka', over: 1000, goTo: 'ask' }, { name: 'save', type: 'action' }, { name: 'finish', type: 'end' }, { name: 'ask', type: 'approval' }, { name: 'pay', type: 'action' }], { taka: 2400, approved: true }], want: { status: 'done', log: ['big?', 'ask', 'pay'] }, label: ['A yes continues to payment', 'হ্যাঁ বললে payment-এ যায়'] }] },
        { id: 'safe-runner', type: 'code', minutes: 50, title: ['Run 1,000 items without losing or doubling one', '১,০০০টি item, একটিও হারাবে না বা দুবার হবে না'],
 goal: ['Your flow crashed halfway through a made-up list of orders. Write a runner that can start again safely, retries only what may heal, and sets the rest aside for a person.', 'একটি কাল্পনিক order-এর তালিকার মাঝপথে flow থেমে গেছে। এমন একটি runner লিখুন, যা নিরাপদে আবার শুরু হয়, পরে ঠিক হতে পারে শুধু এমন কাজই আবার চেষ্টা করে, আর বাকিগুলো মানুষের জন্য আলাদা রাখে।'],
 learn: ['Codes 429 and 500 to 599 may heal, so try again. Other codes from 400 will fail the same way every time. An id that is already finished must be skipped, even if it appears again in this run.', '429 আর 500 থেকে 599 পরে ঠিক হতে পারে, তাই আবার চেষ্টা করুন। 400-এর অন্য code এলে প্রতিবার একই ফল হবে। যে id-র কাজ শেষ, তা আবার এলেও বাদ দিন।'],
 after: ['Idempotent, limited retries and a dead-letter list: these three ideas keep payment, email and data pipelines honest.', 'একই কাজ দুবার না হওয়া, কতবার চেষ্টা করবে তার সীমা, আর একটি dead-letter list। এই তিনটি জিনিসই payment, email আর data pipeline-কে ঠিক রাখে।'],
 fn: 'runAll', starter: `// items: [{ id, replies: [503, 200] }]  replies[n] is what the service answers on attempt n+1.
//         When the list is used up, the last reply repeats.
// finished: ids done before the crash. maxTries: attempts allowed for one item.
// Return { done: [ids finished now], skipped: [ids], dead: [{ id, code, tries }], calls: number of attempts }
function runAll(items, finished, maxTries) {
  const done = [], skipped = [], dead = [];
  let calls = 0;
  // Write your runner here.
  return { done, skipped, dead, calls };
}`,
 solution: `function runAll(items, finished, maxTries) {
  const done = [], skipped = [], dead = [], seen = new Set(finished);
  let calls = 0;
  for (const { id, replies } of items) {
    if (seen.has(id)) { skipped.push(id); continue; }
    let tries = 0, code = 0;
    while (tries < maxTries) {
      code = replies[Math.min(tries, replies.length - 1)];
      tries += 1; calls += 1;
      const mayHeal = code === 429 || code >= 500;
      if (!mayHeal) break;
    }
    if (code < 400) { done.push(id); seen.add(id); } else dead.push({ id, code, tries });
  }
  return { done, skipped, dead, calls };
}`,
 tests: [
 { args: [[{ id: 'a', replies: [200] }, { id: 'b', replies: [201] }], [], 3], want: { done: ['a', 'b'], skipped: [], dead: [], calls: 2 }, label: ['Two good items take two calls', 'দুটি ভালো item, তাই দুটি call'] },
 { args: [[{ id: 'a', replies: [200] }, { id: 'b', replies: [200] }], ['a'], 3], want: { done: ['b'], skipped: ['a'], dead: [], calls: 1 }, label: ['Work finished before the crash is skipped', 'থেমে যাওয়ার আগে যা শেষ হয়েছিল, তা বাদ যায়'] },
 { args: [[{ id: 'a', replies: [503, 429, 200] }], [], 3], want: { done: ['a'], skipped: [], dead: [], calls: 3 }, label: ['A service that heals on the third attempt', 'তৃতীয়বারের চেষ্টায় service ঠিক হয়'] },
 { args: [[{ id: 'a', replies: [422, 200] }], [], 5], want: { done: [], skipped: [], dead: [{ id: 'a', code: 422, tries: 1 }], calls: 1 }, label: ['Bad data is not retried', 'Data ভুল হলে আর চেষ্টা নয়'] },
 { args: [[{ id: 'a', replies: [500] }], [], 4], want: { done: [], skipped: [], dead: [{ id: 'a', code: 500, tries: 4 }], calls: 4 }, label: ['It gives up after the limit', 'সীমা শেষ হলে আর চেষ্টা করে না'] },
 { args: [[{ id: 'a', replies: [200] }, { id: 'a', replies: [200] }], [], 3], want: { done: ['a'], skipped: ['a'], dead: [], calls: 1 }, label: ['The same id twice in one run is done once', 'একই id দুবার এলেও কাজ হয় একবার'] },
 { args: [[{ id: 'a', replies: [500, 404] }, { id: 'a', replies: [200] }], [], 3], want: { done: ['a'], skipped: [], dead: [{ id: 'a', code: 404, tries: 2 }], calls: 3 }, label: ['A failed id may be tried again later in the list', 'তালিকায় একবার না পারা id পরে আবার এলে আবার চেষ্টা করা যায়'] }] }
    ]
    });
})();
