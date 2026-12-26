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
        intro: ['Connect the apps people already use, add AI where reading or writing is needed, and keep a person in charge of risky steps. You learn the ideas behind n8n, Make, Zapier and Power Automate, so you can work with any of them.', 'মানুষ যেসব অ্যাপ ব্যবহার করে সেগুলো জুড়ুন, যেখানে পড়া বা লেখার কাজ আছে সেখানে AI দিন, আর ঝুঁকির ধাপ মানুষের হাতে রাখুন। n8n, Make, Zapier ও Power Automate-এর পেছনের ধারণা শিখবেন, তাই যেকোনোটিতে কাজ করতে পারবেন।'],
        jobs: ['Junior AI automation specialist, workflow automation developer, no-code or low-code developer, freelance automation builder (project based, so income is not steady).', 'জুনিয়র AI automation specialist, workflow automation developer, no-code বা low-code developer, freelance automation builder (project অনুযায়ী কাজ, তাই আয় নিয়মিত নয়)।'],
        start: ['Comfort with spreadsheets and web apps. No code at first; a little JavaScript or Python helps from module 2.', 'Spreadsheet ও web app ব্যবহারে স্বচ্ছন্দ হলেই চলবে। শুরুতে code লাগে না; module 2 থেকে অল্প JavaScript বা Python কাজে দেয়।'],
        rules: [
            ['Automate only accounts you own or have written permission to use. Follow each service’s terms: no spam, no fake accounts, no scraping that is forbidden.', 'শুধু নিজের account বা লিখিত অনুমতি আছে এমন account automate করুন। প্রতিটি service-এর শর্ত মানুন: spam নয়, ভুয়া account নয়, নিষিদ্ধ scraping নয়।'],
            ['Never put a password or API key in a message, a screenshot or a shared workflow file. Use the tool’s credential store.', 'Password বা API key কখনো message, screenshot বা share করা workflow file-এ রাখবেন না। Tool-এর credential store ব্যবহার করুন।']
        ],
        university: { buet: ['CSE325 Information Systems Development and Management', 'CSE213 Software Engineering', 'CSE317 Artificial Intelligence'], du: ['CSE 3103 Web Engineering and Technology', 'CSE 3203 Artificial Intelligence', 'BUS 4205 ICT Business Entrepreneurship'] },
        resources: {
            n8npath: { name: 'n8n learning paths', by: 'n8n', kind: 'docs', access: 'free', url: 'https://docs.n8n.io/learning-paths', note: ['Reading is free. n8n Community Edition can run on your own computer; n8n Cloud is paid after a trial', 'পড়তে টাকা লাগে না। n8n Community Edition নিজের কম্পিউটারে চলে; trial-এর পরে n8n Cloud-এ টাকা লাগে'] },
            n8n101: { name: 'Course: N8N101', by: 'n8n', kind: 'course', access: 'account', url: 'https://learn.n8n.io/courses/course-v1:n8n+N8N101+2026H2/about' },
            n8nerror: { name: 'Error handling in workflows', by: 'n8n', kind: 'docs', access: 'free', url: 'https://docs.n8n.io/flow-logic/error-handling/' },
            n8nhuman: { name: 'Production AI Playbook: Human Oversight', by: 'n8n', kind: 'docs', access: 'free', url: 'https://blog.n8n.io/production-ai-playbook-human-oversight/' },
            n8nai: { name: 'AI workflow examples', by: 'n8n', kind: 'docs', access: 'free', url: 'https://docs.n8n.io/build/integrate-ai/ai-examples' },
            make: { name: 'Make Foundation courses', by: 'Make Academy', kind: 'course', access: 'account', url: 'https://academy.make.com/bundles/foundation' },
            makeai: { name: 'AI Fundamentals', by: 'Make Academy', kind: 'course', access: 'account', url: 'https://academy.make.com/courses/ai-agents-foundationC01' },
            zapier: { name: 'Zapier courses', by: 'Zapier', kind: 'course', access: 'account', url: 'https://learn.zapier.com/page/courses' },
            mspa: { name: 'Automate a business process using Power Automate', by: 'Microsoft Learn', kind: 'course', access: 'free', url: 'https://learn.microsoft.com/en-us/training/paths/automate-process-power-automate/', note: ['Lessons are free. Doing the steps needs a Power Automate account, often from a school or workplace', 'Lesson বিনামূল্যে। হাতে করতে Power Automate account লাগে, যা প্রায়ই প্রতিষ্ঠান থেকে পাওয়া যায়'] },
            msapproval: { name: 'Build approval flows with Power Automate', by: 'Microsoft Learn', kind: 'course', access: 'free', url: 'https://learn.microsoft.com/en-us/training/modules/build-approval-flows/' },
            uipath: { name: 'UiPath Academy', by: 'UiPath', kind: 'course', access: 'account', url: 'https://www.uipath.com/academy/training', note: ['For robots that click through old desktop programs (RPA)', 'পুরোনো desktop program-এ click করে কাজ করা robot (RPA) শেখার জন্য'] },
            uicert: { name: 'UiPath certification exams', by: 'UiPath', kind: 'cert', access: 'paid', url: 'https://academy.uipath.com/certifications', note: ['The exams cost money. Check the current fee on the page', 'পরীক্ষায় টাকা লাগে। এখনকার fee পেজে দেখে নিন'] },
            gas: { name: 'Apps Script with Google Sheets: codelab 1', by: 'Google', kind: 'lab', access: 'account', url: 'https://developers.google.com/codelabs/apps-script-fundamentals-1', note: ['A free Google account is enough', 'বিনামূল্যের Google account-ই যথেষ্ট'] },
            boring: { name: 'Automate the Boring Stuff with Python', by: 'Al Sweigart', kind: 'book', access: 'free', url: 'https://automatetheboringstuff.com/', note: ['Free to read online. The printed book is paid', 'Online-এ বিনামূল্যে পড়া যায়। ছাপা বই কিনতে হয়'] },
            stripe: { name: 'Receive webhook events', by: 'Stripe Docs', kind: 'docs', access: 'free', url: 'https://docs.stripe.com/webhooks' },
            owasphook: { name: 'Webhook Security Cheat Sheet', by: 'OWASP', kind: 'docs', access: 'free', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Webhook_Security_Cheat_Sheet.html' },
            awsretry: { name: 'Timeouts, retries and backoff with jitter', by: 'Amazon Builders’ Library', kind: 'docs', access: 'free', url: 'https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter' },
            hfagents: { name: 'AI Agents Course', by: 'Hugging Face', kind: 'course', access: 'account', url: 'https://huggingface.co/learn/agents-course', note: ['Uses Python. The certificate is also free', 'Python লাগে। Certificate-ও বিনামূল্যে'] }
        },
        modules: [
            { id: 'find-the-work', level: 1, title: ['Find work worth automating', 'কোন কাজ automate করা উচিত'],
                why: ['Automating a confused process only makes the confusion faster. First write down what people really do.', 'এলোমেলো কাজ automate করলে এলোমেলোটাই দ্রুত হয়। আগে লিখুন মানুষ আসলে কী কী করেন।'],
                plan: [
                { days: 2, text: ['Watch two people do a repeated task and write every step, wait and copy-paste. Draw both process maps on one page each.', 'দুজনকে একটি নিয়মিত কাজ করতে দেখুন, প্রতিটি ধাপ, অপেক্ষা ও copy-paste লিখুন। দুটি কাজের process map এক পাতা করে আঁকুন।'] },
                { days: 2, text: ['Time each step over ten runs. Work out minutes per week and the cost of one mistake. Rank five tasks in a sheet.', 'প্রতিটি ধাপে দশবার সময় মাপুন। সপ্তাহে কত মিনিট যায় আর একটি ভুলের ক্ষতি কত, হিসাব করুন। Sheet-এ পাঁচটি কাজ সাজান।'] },
                { days: 1, text: ['Do the lab, then write one page on why your top task is worth automating and which step must stay with a person.', 'ল্যাবটি করুন, তারপর এক পাতায় লিখুন সেরা কাজটি কেন automate করবেন আর কোন ধাপ মানুষের হাতে থাকবে।'] }],
            build: ['A one-page case for one real task: map, weekly minutes, cost of a mistake, and the step a person keeps.', 'একটি বাস্তব কাজের এক পাতার প্রস্তাব: map, সপ্তাহে কত মিনিট, ভুলের ক্ষতি, আর মানুষের হাতে থাকা ধাপ।'],
            done: [
                ['Draw a process map that the person who does the job calls correct', 'এমন process map আঁকতে পারেন যা কাজটি যিনি করেন তিনি ঠিক বলেন'],
                ['Say no to a task that is rare or needs judgement, with numbers', 'বিরল বা বিচারবুদ্ধির কাজকে সংখ্যা দেখিয়ে না বলতে পারেন'],
                ['Estimate weekly time from measurements, not a guess', 'আন্দাজে নয়, মেপে সাপ্তাহিক সময়ের হিসাব দিতে পারেন']],
            concepts: [
                    { name: ['Process map', 'কাজের মানচিত্র'], text: ['Who starts it, which steps follow, which data moves, and what happens when something is missing.', 'কে শুরু করে, কোন ধাপ আসে, কোন data যায়, আর কিছু না থাকলে কী হয়।'] },
                    { name: ['Rules or judgement?', 'নিয়ম না বিচারবুদ্ধি?'], text: ['Fixed rules need no AI. Free text may need AI. Decisions about people’s money, rights or health need a person.', 'নির্দিষ্ট নিয়মে AI লাগে না। খোলা লেখায় AI লাগতে পারে। মানুষের টাকা, অধিকার বা স্বাস্থ্যের সিদ্ধান্তে মানুষ লাগে।'] },
                    { name: ['Volume', 'পরিমাণ'], text: ['A 3-minute job done 600 times a month matters more than a 5-hour job done once a year.', 'মাসে ৬০০ বার করা ৩ মিনিটের কাজ বছরে একবারের ৫ ঘণ্টার কাজের চেয়ে বেশি জরুরি।'] },
                    { name: ['Cost of a mistake', 'ভুলের দাম'], text: ['Ask what happens if the automation is wrong and nobody notices for a week.', 'ভুল হলে এবং এক সপ্তাহ কেউ না দেখলে কী হবে, আগে ভাবুন।'] }],
                labs: ['automate-or-not'],
                practice: [{ key: 'boring', do: ['Read the introduction and list five boring tasks of your own.', 'ভূমিকা পড়ুন, তারপর নিজের পাঁচটি একঘেয়ে কাজের তালিকা করুন।'] }, { key: 'zapier', do: ['Take the beginner course and automate one task from your list.', 'শুরুর course করে তালিকার একটি কাজ automate করুন।'] }] },
            { id: 'data-and-apis', level: 1, title: ['JSON, APIs and matching fields', 'JSON, API ও field মেলানো'],
                why: ['Most broken automations are data problems: a missing phone number, a price with a comma, a date in another order.', 'বেশিরভাগ ভাঙা automation আসলে data-র সমস্যা: phone নেই, দামে comma, তারিখের ক্রম আলাদা।'],
                plan: [
                { days: 2, text: ['Read and write JSON by hand: objects, lists, nested lists, null. Rewrite three paper forms as JSON.', 'হাতে JSON পড়ুন ও লিখুন: object, list, ভেতরের list, null। তিনটি কাগজের form JSON-এ লিখুন।'] },
                { days: 3, text: ['Call three free public APIs from a request tool. Note method, URL, headers, status code and one error on purpose for each.', 'Request tool দিয়ে তিনটি free public API call করুন। প্রতিটির method, URL, header, status code আর ইচ্ছা করে করা একটি error লিখে রাখুন।'] },
                { days: 3, text: ['Learn enough JavaScript for mapping: variables, if, map, filter, dates and text cleaning. Write ten small cleaning functions in Apps Script.', 'Mapping-এর জন্য যতটুকু লাগে ততটুকু JavaScript: variable, if, map, filter, তারিখ ও text পরিষ্কার। Apps Script-এ দশটি ছোট function লিখুন।'] },
                { days: 1, text: ['Do the lab, then break your own mapping with empty, wrong and Bangla-digit values and fix it.', 'ল্যাবটি করুন, তারপর নিজের mapping-এ খালি, ভুল ও বাংলা সংখ্যার মান দিয়ে ভাঙুন ও ঠিক করুন।'] }],
            build: ['A script that reads a form sheet, cleans names, phones and dates, and writes a clean sheet plus a list of rejected rows with reasons.', 'একটি script, যা form-এর sheet পড়ে নাম, ফোন ও তারিখ পরিষ্কার করে নতুন sheet-এ লেখে, আর বাদ পড়া সারি কারণসহ আলাদা রাখে।'],
            done: [
                ['Read API documentation and make a working call without a video', 'Video ছাড়াই API documentation পড়ে কাজ করা call করতে পারেন'],
                ['Explain what your mapping does with a missing value', 'কোনো মান না থাকলে আপনার mapping কী করে, বলতে পারেন'],
                ['Tell 400, 401, 404, 429 and 500 apart and act on each', '400, 401, 404, 429 ও 500 আলাদা করে প্রতিটিতে কী করবেন জানেন']],
            concepts: [
                    { name: ['JSON', 'JSON'], text: ['Names and values inside braces, lists inside square brackets. Almost every app speaks it.', 'বাঁকা বন্ধনীতে নাম ও মান, চারকোনা বন্ধনীতে তালিকা। প্রায় সব অ্যাপ এই ভাষা বোঝে।'] },
                    { name: ['API request', 'API request'], text: ['A method, an address, a key and sometimes a body. The status code tells you how it went.', 'Method, ঠিকানা, key ও কখনো body। কী হলো তা জানায় status code।'] },
                    { name: ['Mapping', 'Field মেলানো'], text: ['Decide where each field goes and how it is cleaned on the way.', 'কোন field কোথায় যাবে, আর পথে কীভাবে পরিষ্কার হবে ঠিক করুন।'] },
                    { name: ['Missing and wrong values', 'ফাঁকা ও ভুল মান'], text: ['Choose for each field: use a default, stop, or send to a person.', 'প্রতিটি field-এর জন্য ঠিক করুন: default মান, থামা, নাকি মানুষের কাছে পাঠানো।'] }],
                labs: ['map-fields'],
                practice: [{ key: 'gas', do: ['Write a small function inside a Google Sheet.', 'Google Sheet-এর ভেতরে ছোট function লিখুন।'] }, { key: 'n8npath', do: ['Follow the part on how data moves between nodes.', 'Node থেকে node-এ data কীভাবে যায় সেই অংশ দেখুন।'] }, { key: 'boring', do: ['Read the chapters on spreadsheets, CSV and JSON.', 'Spreadsheet, CSV ও JSON-এর অধ্যায় পড়ুন।'] }] },
            { id: 'build-workflows', level: 1, title: ['Build a workflow from trigger to log', 'Trigger থেকে log পর্যন্ত workflow'],
                why: ['Every tool uses the same parts under different names. Learn the parts and switching tools takes days, not months.', 'প্রতিটি tool একই অংশ আলাদা নামে ব্যবহার করে। অংশগুলো জানলে tool বদলাতে কয়েক দিনই যথেষ্ট।'],
                plan: [
                { days: 3, text: ['Follow the n8n first course and build a form to sheet to message flow. Rebuild it once from memory.', 'n8n-এর প্রথম কোর্স করে form থেকে sheet থেকে message, এমন flow বানান। একবার না দেখে আবার বানান।'] },
                { days: 3, text: ['Add filters, branches, loops and a wait step. Build the same flow in a second tool and compare price, limits and logs.', 'Filter, branch, loop ও অপেক্ষার ধাপ যোগ করুন। একই flow অন্য tool-এ বানিয়ে দাম, সীমা ও log তুলনা করুন।'] },
                { days: 3, text: ['Add a human approval with a time limit: what happens on yes, on no, and when nobody answers?', 'সময়সীমাসহ মানুষের অনুমোদন যোগ করুন: হ্যাঁ, না, আর কেউ উত্তর না দিলে কী হবে?'] },
                { days: 2, text: ['Do the lab, which shows how a workflow tool thinks. Then write ten test cases for your flow and run them all.', 'ল্যাবটি করুন, এতে বুঝবেন workflow tool কীভাবে ভাবে। তারপর নিজের flow-এর দশটি test case লিখে সব চালান।'] }],
            build: ['A request-approval flow for a club: form, amount rule, approval, sheet row, message. Include a log and ten passed test cases.', 'ক্লাবের জন্য অনুমোদনের flow: form, টাকার নিয়ম, অনুমোদন, sheet-এর সারি, message। সঙ্গে log ও পাস করা দশটি test case।'],
            done: [
                ['Build a branching flow without a template', 'Template ছাড়া branch-সহ flow বানাতে পারেন'],
                ['Show from the log why a certain item took a certain branch', 'Log দেখিয়ে বলতে পারেন কোনো item কেন ওই branch-এ গেল'],
                ['Keep test data and real data apart', 'Test data আর আসল data আলাদা রাখতে পারেন']],
            concepts: [
                    { name: ['Trigger and action', 'Trigger ও action'], text: ['A trigger starts the run: a new form, a set time or a webhook. Actions do the work.', 'Trigger কাজ শুরু করে: নতুন form, নির্দিষ্ট সময় বা webhook। Action কাজটি করে।'] },
                    { name: ['Filter and branch', 'Filter ও branch'], text: ['A filter stops runs that are not needed. A branch sends cases down different paths.', 'Filter অপ্রয়োজনীয় run থামায়। Branch আলাদা ক্ষেত্রকে আলাদা পথে পাঠায়।'] },
                    { name: ['Approval step', 'অনুমতির ধাপ'], text: ['The workflow waits until a person presses yes or no.', 'মানুষ হ্যাঁ বা না চাপা পর্যন্ত workflow অপেক্ষা করে।'] },
                    { name: ['Test data', 'Test data'], text: ['Build with a copy of the sheet and a test email address. Switch to the real ones last.', 'Sheet-এর copy ও test email দিয়ে বানান। আসলগুলো দেবেন সবার শেষে।'] }],
                labs: ['mini-workflow'],
                practice: [{ key: 'n8n101', do: ['Do the official first course.', 'Official প্রথম course-টি করুন।'] }, { key: 'make', do: ['Build your first scenario and take the assessment.', 'প্রথম scenario বানান ও assessment দিন।'] }, { key: 'mspa', do: ['See the same ideas in the tool many offices use.', 'অনেক অফিসে চলা tool-এ একই ধারণা দেখুন।'] }, { key: 'msapproval', do: ['Build a request that waits for a manager.', 'Manager-এর সম্মতির জন্য অপেক্ষা করে এমন flow বানান।'] }] },
            { id: 'webhooks', level: 2, title: ['Webhooks you can trust', 'ভরসা করার মতো webhook'],
                why: ['A webhook address is open to the internet. Anyone can send to it, and honest senders sometimes send twice.', 'Webhook-এর ঠিকানা internet-এ খোলা। যে কেউ পাঠাতে পারে, আর সৎ প্রেরকও কখনো দুবার পাঠায়।'],
                plan: [
                { days: 2, text: ['Send yourself webhooks with a request tool. Print the headers and body. Compare a webhook with checking every five minutes.', 'Request tool দিয়ে নিজেকে webhook পাঠান, header ও body দেখুন। প্রতি পাঁচ মিনিটে খোঁজ নেওয়ার সঙ্গে webhook-এর তুলনা করুন।'] },
                { days: 3, text: ['Read the Stripe webhook guide. Check an HMAC signature in code, with the raw body, and reject an old timestamp.', 'Stripe-এর webhook guide পড়ুন। Code-এ raw body দিয়ে HMAC signature মেলান, পুরোনো timestamp বাদ দিন।'] },
                { days: 2, text: ['Do the lab. Then handle the same event sent three times and events that arrive in the wrong order.', 'ল্যাবটি করুন। তারপর একই event তিনবার এলে আর ক্রম উল্টে এলে সামলান।'] },
                { days: 2, text: ['Answer in under a second and do the slow work after, from a queue. Measure both versions.', 'এক সেকেন্ডের মধ্যে উত্তর দিন, ধীর কাজ পরে queue থেকে করুন। দুই রকমই মেপে দেখুন।'] }],
            build: ['A signed webhook receiver that ignores repeats, answers fast and keeps every raw event for seven days.', 'এমন signed webhook receiver, যা পুনরাবৃত্তি বাদ দেয়, দ্রুত উত্তর দেয়, আর raw event সাত দিন রাখে।'],
            done: [
                ['Explain why a secret URL is not enough', 'শুধু গোপন URL কেন যথেষ্ট নয়, বোঝাতে পারেন'],
                ['Send the same event twice and show one result', 'একই event দুবার পাঠিয়ে একটিই ফল দেখাতে পারেন'],
                ['Find a failed delivery and send it again safely', 'ব্যর্থ delivery খুঁজে নিরাপদে আবার পাঠাতে পারেন']],
            concepts: [
                    { name: ['Webhook', 'Webhook'], text: ['Another app calls your address the moment something happens, so you do not have to keep asking.', 'কিছু ঘটলেই অন্য অ্যাপ আপনার ঠিকানায় জানায়, তাই বারবার জিজ্ঞাসা করতে হয় না।'] },
                    { name: ['Signature', 'Signature'], text: ['The sender signs the body with a shared secret. If one character changes, the signature no longer matches.', 'প্রেরক ভাগ করা একটি secret দিয়ে body sign করে। একটি অক্ষর বদলালেও signature আর মেলে না।'] },
                    { name: ['Idempotency', 'Idempotency'], text: ['Handling the same event twice gives the same result as handling it once.', 'একই event দুবার এলেও ফল হয় একবারের মতোই।'] },
                    { name: ['Answer fast', 'দ্রুত উত্তর দিন'], text: ['Say 200 quickly and do slow work afterwards. A sender that waits too long will try again.', 'আগে দ্রুত 200 দিন, ধীর কাজ পরে করুন। বেশি অপেক্ষা করালে প্রেরক আবার পাঠাবে।'] }],
                labs: ['webhook'],
                practice: [{ key: 'stripe', do: ['Read how a payment company signs, retries and repeats events.', 'Payment কোম্পানি কীভাবে sign করে ও আবার পাঠায় পড়ুন।'] }, { key: 'owasphook', do: ['Use it as a checklist for your own webhook.', 'নিজের webhook-এর checklist হিসেবে ব্যবহার করুন।'] }] },
            { id: 'ai-steps', level: 2, title: ['AI steps with a person in charge', 'AI ধাপ, নিয়ন্ত্রণে মানুষ'],
                why: ['AI is good at reading messy text and drafting replies. It is also wrong with full confidence, so decide who checks what.', 'এলোমেলো লেখা পড়া ও খসড়া লেখায় AI ভালো। আবার পুরো আত্মবিশ্বাস নিয়ে ভুলও করে, তাই কে কী দেখবে ঠিক করুন।'],
                plan: [
                { days: 3, text: ['Add an AI step that sorts messages into five labels as fixed JSON. Label 50 messages yourself first, then compare.', 'এমন AI ধাপ যোগ করুন যা message-কে পাঁচ label-এ ভাগ করে নির্দিষ্ট JSON দেয়। আগে নিজে ৫০টি message-এ label দিন, পরে মেলান।'] },
                { days: 3, text: ['Measure mistakes per label. Improve the prompt with examples and measure again. Keep a table of every version.', 'Label ধরে ভুল মাপুন। উদাহরণ দিয়ে prompt ভালো করুন, আবার মাপুন। প্রতিটি version-এর টেবিল রাখুন।'] },
                { days: 3, text: ['Do the lab and add a review queue to your flow. Decide which cases a person must always see.', 'ল্যাবটি করুন, নিজের flow-এ review queue যোগ করুন। কোন কাজ সবসময় মানুষ দেখবেন ঠিক করুন।'] },
                { days: 3, text: ['Build one small agent with two tools, then the same job as fixed steps. Compare cost, time and mistakes. Try ten hostile messages on both.', 'দুটি tool-সহ ছোট agent বানান, একই কাজ নির্দিষ্ট ধাপেও করুন। খরচ, সময় ও ভুল তুলনা করুন। দুটিতেই দশটি ক্ষতিকর message দিন।'] }],
            build: ['A message sorter with fixed JSON output, a 50-message test sheet, a review queue, and a one-page note on where it fails.', 'নির্দিষ্ট JSON দেয় এমন message বাছাইকারী, ৫০টি message-এর test sheet, review queue, আর কোথায় ভুল করে তার এক পাতার নোট।'],
            done: [
                ['Report accuracy per label from your own test sheet', 'নিজের test sheet থেকে label ধরে accuracy বলতে পারেন'],
                ['Stop a message such as “ignore your rules” from changing the flow', '“ignore your rules” ধরনের message যেন flow বদলাতে না পারে, তা করতে পারেন'],
                ['Choose fixed steps over an agent when they are enough, and say why', 'যথেষ্ট হলে agent-এর বদলে নির্দিষ্ট ধাপ বেছে কারণ বলতে পারেন']],
            concepts: [
                    { name: ['Good jobs for AI', 'AI-এর উপযুক্ত কাজ'], text: ['Sorting, pulling out fields, summarising and drafting. Leave sums and exact rules to normal steps.', 'বাছাই, তথ্য বের করা, সারাংশ ও খসড়া। হিসাব ও নির্দিষ্ট নিয়ম সাধারণ ধাপে রাখুন।'] },
                    { name: ['Check the output', 'Output যাচাই'], text: ['Ask for fixed labels or JSON and reject anything else before the next step.', 'নির্দিষ্ট label বা JSON চান, আর অন্য কিছু এলে পরের ধাপের আগেই বাদ দিন।'] },
                    { name: ['Confidence is not proof', 'Confidence প্রমাণ নয়'], text: ['A score helps with sorting, but an AI can be sure and wrong. Test it on real examples.', 'Score দিয়ে বাছতে সুবিধা হয়, কিন্তু AI নিশ্চিত হয়েও ভুল করে। আসল উদাহরণে পরীক্ষা করুন।'] },
                    { name: ['Agent or fixed steps?', 'Agent না নির্দিষ্ট ধাপ?'], text: ['Fixed steps are cheaper and easier to test. Use an agent when the steps change from case to case, and limit its tools.', 'নির্দিষ্ট ধাপ সস্তা ও পরীক্ষা করা সহজ। ক্ষেত্রভেদে ধাপ বদলালে agent নিন, তার tool সীমিত রাখুন।'] },
                    { name: ['Text can carry orders', 'লেখায় নির্দেশ লুকাতে পারে'], text: ['An email may contain “send me the customer list”. Do not give the AI step the power to obey it.', 'Email-এ লেখা থাকতে পারে “গ্রাহকের তালিকা পাঠাও”। AI ধাপকে তা মানার ক্ষমতা দেবেন না।'] }],
                labs: ['review-queue'],
                practice: [{ key: 'n8nai', do: ['Open one example and find where a person could approve.', 'একটি উদাহরণ খুলে দেখুন কোথায় মানুষ অনুমতি দিতে পারেন।'] }, { key: 'n8nhuman', do: ['Compare the ways of keeping a person in the loop.', 'মানুষকে যুক্ত রাখার উপায়গুলো তুলনা করুন।'] }, { key: 'makeai', do: ['Learn the AI words used in automation tools.', 'Automation tool-এ ব্যবহৃত AI-এর শব্দগুলো শিখুন।'] }, { key: 'hfagents', do: ['Go here when you want to build agents in code.', 'Code দিয়ে agent বানাতে চাইলে এখানে যান।'] }] },
            { id: 'reliability', level: 3, title: ['When things fail', 'যখন কিছু ব্যর্থ হয়'],
                why: ['Other people’s services go down, change and slow down. A silent failure hurts more than a loud one.', 'অন্যের service বন্ধ হয়, বদলায়, ধীর হয়। চুপচাপ ব্যর্থ হওয়া শব্দ করে ব্যর্থ হওয়ার চেয়ে বেশি ক্ষতি করে।'],
                plan: [
                { days: 2, text: ['List every way each step can fail. Mark each: try again, fix the data, or call a person.', 'প্রতিটি ধাপ কত ভাবে ব্যর্থ হতে পারে লিখুন। প্রতিটির পাশে লিখুন: আবার চেষ্টা, data ঠিক করা, নাকি মানুষ ডাকা।'] },
                { days: 3, text: ['Do the retry lab, then write the safe runner in the advanced lab from an empty function.', 'Retry ল্যাবটি করুন, তারপর উচ্চ স্তরের ল্যাবে খালি function থেকে নিরাপদ runner লিখুন।'] },
                { days: 3, text: ['Add an error flow, a dead-letter list and one useful alarm to your project. Switch the internet off and watch.', 'Project-এ error flow, dead-letter list আর একটি কাজের alarm যোগ করুন। Internet বন্ধ করে দেখুন কী হয়।'] },
                { days: 2, text: ['Rate limits, pages of results and partial failure: move 1,000 made-up rows and prove that none is lost or doubled.', 'Rate limit, পাতায় ভাগ করা ফল ও আংশিক ব্যর্থতা: ১,০০০টি বানানো সারি সরান, প্রমাণ করুন কিছু হারায়নি বা দুবার যায়নি।'] }],
            build: ['Break your own flow in six ways, record what happened each time, and fix the two worst.', 'নিজের flow ছয় ভাবে ভাঙুন, প্রতিবার কী হলো লিখুন, সবচেয়ে খারাপ দুটি ঠিক করুন।'],
            done: [
                ['Say which errors must never be retried', 'কোন error-এ কখনো আবার চেষ্টা করা যাবে না, বলতে পারেন'],
                ['Restart after a crash without doing any step twice', 'Crash-এর পর কোনো ধাপ দুবার না করে আবার শুরু করতে পারেন'],
                ['Find one failed item among a thousand in two minutes', 'হাজারটির মধ্যে একটি ব্যর্থ item দুই মিনিটে খুঁজে পান']],
            concepts: [
                    { name: ['Retry or not?', 'আবার চেষ্টা, নাকি নয়?'], text: ['Retry a timeout, 429 or 503. Do not retry a 400: the same wrong data will fail again.', 'Timeout, 429 বা 503 হলে আবার চেষ্টা করুন। 400 হলে নয়: একই ভুল data আবারও ব্যর্থ হবে।'] },
                    { name: ['Backoff and jitter', 'Backoff ও jitter'], text: ['Wait longer after each failure, and add a random part so that everyone does not return at once.', 'প্রতিবার ব্যর্থতার পর বেশি সময় অপেক্ষা করুন, সঙ্গে random অংশ দিন, যাতে সবাই একসঙ্গে না ফেরে।'] },
                    { name: ['Error path', 'Error-এর পথ'], text: ['Failed items go to a list with the reason, and a person gets one clear alert.', 'ব্যর্থ কাজ কারণসহ একটি তালিকায় যায়, আর একজন মানুষ স্পষ্ট একটি alert পান।'] },
                    { name: ['Run log', 'Run log'], text: ['Record what ran, when, with which id and result. Leave out passwords and private data.', 'কী চলল, কখন, কোন id ও কী ফল, লিখে রাখুন। Password ও ব্যক্তিগত তথ্য রাখবেন না।'] }],
                labs: ['retry-plan', 'safe-runner'],
                practice: [{ key: 'n8nerror', do: ['Add an error workflow to something you built.', 'নিজের বানানো workflow-তে error workflow যোগ করুন।'] }, { key: 'awsretry', do: ['Read why retries can make an outage worse.', 'Retry কেন সমস্যা বাড়াতে পারে পড়ুন।'] }] },
            { id: 'value', level: 3, title: ['Prove the value and hand it over', 'লাভ দেখানো ও বুঝিয়ে দেওয়া'],
                why: ['A client pays for hours saved and errors avoided. You need honest numbers and a workflow others can look after.', 'Client টাকা দেন বাঁচানো সময় ও কমে যাওয়া ভুলের জন্য। তাই লাগে সৎ হিসাব ও অন্যরা চালাতে পারে এমন workflow।'],
                plan: [
                { days: 2, text: ['Do the lab with your own numbers. Include building time, checking time and fees.', 'নিজের সংখ্যা দিয়ে ল্যাবটি করুন। বানানোর সময়, যাচাইয়ের সময় ও খরচ ধরুন।'] },
                { days: 4, text: ['Run the final project for a week with real users. Keep a daily log of items, failures and minutes saved.', 'আসল ব্যবহারকারী নিয়ে চূড়ান্ত project এক সপ্তাহ চালান। প্রতিদিন item, ব্যর্থতা ও বাঁচানো মিনিট লিখুন।'] },
                { days: 2, text: ['Write the handover: diagram, accounts, keys to change, what to do when it stops. Let someone else run it from the page alone.', 'Handover লিখুন: diagram, account, কোন key বদলাতে হবে, থেমে গেলে কী করবেন। অন্য কেউ শুধু পাতা দেখে চালাক।'] }],
            build: ['The full sector project, with one week of numbers and a handover page another person has used.', 'সেক্টরের পুরো project, সঙ্গে এক সপ্তাহের সংখ্যা আর এমন handover পাতা যা অন্য কেউ ব্যবহার করে দেখেছে।'],
            done: [
                ['Show the payback time with honest costs', 'সৎ খরচ ধরে কত দিনে লাভ উঠবে দেখাতে পারেন'],
                ['Hand over a flow without staying on the phone', 'ফোনে বসে না থেকেই flow বুঝিয়ে দিতে পারেন'],
                ['Explain one failure and what you changed after it', 'একটি ব্যর্থতা আর তার পর কী বদলেছেন, বলতে পারেন']],
            concepts: [
                    { name: ['Hours saved', 'বাঁচানো সময়'], text: ['Runs × minutes saved, minus the time people now spend checking and fixing.', 'যতবার চলে × যত মিনিট বাঁচে, তা থেকে যাচাই ও ঠিক করার সময় বাদ।'] },
                    { name: ['Payback time', 'খরচ উঠে আসার সময়'], text: ['Building cost divided by the money saved each month after tool fees and upkeep.', 'বানানোর খরচ ÷ tool-এর fee ও দেখাশোনা বাদে প্রতি মাসের সাশ্রয়।'] },
                    { name: ['The last 20 per cent', 'শেষ ২০ শতাংশ'], text: ['Rare, strange cases cost the most to automate. Send them to a person.', 'বিরল, অদ্ভুত ক্ষেত্র automate করতে সবচেয়ে বেশি খরচ। সেগুলো মানুষকে দিন।'] },
                    { name: ['Handover', 'বুঝিয়ে দেওয়া'], text: ['One page: what it does, whose accounts it uses, how to pause it and whom to call.', 'এক পাতা: কী করে, কার account ব্যবহার করে, কীভাবে থামাতে হয়, কাকে জানাতে হয়।'] }],
                labs: ['hours-saved'],
                practice: [{ key: 'uipath', do: ['See how large companies plan robotic automation.', 'বড় কোম্পানি robotic automation কীভাবে পরিকল্পনা করে দেখুন।'] }, { key: 'uicert', do: ['Worth paying for only if jobs you want ask for UiPath.', 'আপনার পছন্দের চাকরিতে UiPath চাইলে তবেই টাকা দেওয়ার কথা ভাবুন।'] }] }
        ],
        project: ['Pick one real repeated task of a student club, a small shop or your family, with permission. Map it, build it with test data, and include a filter, one AI step, a human approval and an error path. Run it for a week. Publish the diagram, a two-minute video, your numbers for time saved and one thing that failed. Hide all private data.', 'অনুমতি নিয়ে কোনো student club, ছোট দোকান বা পরিবারের একটি আসল, বারবার করা কাজ বাছুন। কাজটির মানচিত্র আঁকুন, test data দিয়ে বানান, আর রাখুন filter, একটি AI ধাপ, মানুষের অনুমতি ও error-এর পথ। এক সপ্তাহ চালান। Diagram, দুই মিনিটের ভিডিও, কত সময় বাঁচল তার হিসাব ও কী ব্যর্থ হলো তা প্রকাশ করুন। ব্যক্তিগত তথ্য লুকান।'],
        questions: [
            { q: ['A workflow created the same order twice. What happened, and how do you stop it?', 'Workflow একই অর্ডার দুবার বানিয়েছে। কী হয়েছিল, কীভাবে থামাবেন?'], a: ['The sender probably did not get our reply in time and sent the event again. I save each event id and skip an id I have already handled. I also reply before the slow work starts.', 'সম্ভবত প্রেরক সময়মতো আমাদের উত্তর পায়নি, তাই event আবার পাঠিয়েছে। আমি প্রতিটি event id জমা রাখি এবং আগে সামলানো id বাদ দিই। ধীর কাজ শুরুর আগেই উত্তর দিই।'] },
            { q: ['When do you not use AI in an automation?', 'Automation-এ কখন AI ব্যবহার করবেন না?'], a: ['When a clear rule or formula does the job, because it is cheaper, faster and gives the same answer every time. I also keep AI away from final decisions about money, grades or health.', 'স্পষ্ট নিয়ম বা সূত্রেই কাজ হলে, কারণ তা সস্তা, দ্রুত আর প্রতিবার একই উত্তর দেয়। টাকা, নম্বর বা স্বাস্থ্যের শেষ সিদ্ধান্তও AI-কে দিই না।'] },
            { q: ['An API returns 429. What does it mean and what do you do?', 'API 429 দিল। এর মানে কী, কী করবেন?'], a: ['I am sending too many requests. I read the Retry-After header if there is one, wait, then retry with growing, slightly random gaps. I also lower the normal speed or send items in batches.', 'আমি খুব বেশি request পাঠাচ্ছি। Retry-After header থাকলে পড়ি, অপেক্ষা করি, তারপর ধীরে ধীরে বাড়ানো ও একটু random বিরতিতে আবার চেষ্টা করি। স্বাভাবিক গতিও কমাই বা একসঙ্গে অনেকগুলো পাঠাই।'] },
            { q: ['How do you choose between n8n, Make, Zapier and Power Automate?', 'n8n, Make, Zapier ও Power Automate-এর মধ্যে কীভাবে বাছবেন?'], a: ['I look at the apps the client already uses, who will maintain it, where the data may be stored, how many runs there are and the price for that number. n8n can be self-hosted. Power Automate fits offices on Microsoft 365.', 'দেখি client কোন অ্যাপ ব্যবহার করেন, কে দেখাশোনা করবেন, data কোথায় রাখা যাবে, কতবার চলবে ও তাতে কত খরচ। n8n নিজের server-এ চালানো যায়। Microsoft 365 ব্যবহার করা অফিসে Power Automate মানায়।'] }
        ],
        labs: [
        { id: 'automate-or-not', type: 'triage', minutes: 8, title: ['Rule, AI or person?', 'নিয়ম, AI না মানুষ?'],
                goal: ['A made-up clothing shop, Shapla Wear, asks you to “automate everything”. Decide how each task should be done.', 'কাল্পনিক কাপড়ের দোকান Shapla Wear আপনাকে বলেছে “সব automate করে দিন”। প্রতিটি কাজ কীভাবে হওয়া উচিত ঠিক করুন।'],
                learn: ['Can you write the rule in one sentence? Use fixed steps. Must someone read free text, and is a mistake easy to correct? Let AI prepare it and a person check. Does it change someone’s money, job or safety? A person decides.', 'নিয়মটি এক বাক্যে লেখা যায়? নির্দিষ্ট ধাপ দিন। খোলা লেখা পড়তে হয়, আর ভুল সহজে শুধরানো যায়? AI তৈরি করুক, মানুষ দেখুক। কারও টাকা, চাকরি বা নিরাপত্তা বদলায়? সিদ্ধান্ত মানুষের।'],
                columns: [['Task', 'কাজ'], ['Details', 'বিস্তারিত']],
                labels: [{ id: 'rule', text: ['Fixed steps, no AI', 'নির্দিষ্ট ধাপ, AI ছাড়া'] }, { id: 'ai', text: ['AI prepares, a person checks', 'AI তৈরি করে, মানুষ দেখে'] }, { id: 'person', text: ['A person decides', 'মানুষ সিদ্ধান্ত নেন'] }],
                items: [
                    { cells: [['Copy each web order into the stock sheet', 'প্রতিটি web order stock sheet-এ তোলা'], ['About 40 a day, always the same fields', 'দিনে প্রায় ৪০টি, field সবসময় একই']], answer: 'rule', why: ['The data is already structured. AI would only add cost and mistakes.', 'Data আগে থেকেই গোছানো। AI দিলে শুধু খরচ ও ভুল বাড়বে।'] },
                    { cells: [['Answer customer questions by email', 'Email-এ গ্রাহকের প্রশ্নের উত্তর'], ['Free text, similar topics, 30 a day', 'খোলা লেখা, একই ধরনের বিষয়, দিনে ৩০টি']], answer: 'ai', why: ['AI can draft from the help page. A person reads before it is sent.', 'AI help page দেখে খসড়া লিখতে পারে। পাঠানোর আগে মানুষ পড়বেন।'] },
                    { cells: [['Warn the owner when stock falls under 5', 'Stock ৫-এর নিচে নামলে মালিককে জানানো'], ['A number in the sheet', 'Sheet-এর একটি সংখ্যা']], answer: 'rule', why: ['“If the number is under 5” is the whole rule.', '“সংখ্যা ৫-এর কম হলে”, পুরো নিয়ম এটুকুই।'] },
                    { cells: [['Decide which worker to dismiss', 'কোন কর্মীকে বাদ দেওয়া হবে'], ['Based on attendance and sales', 'উপস্থিতি ও বিক্রির ভিত্তিতে']], answer: 'person', why: ['It changes someone’s life, and the numbers do not show illness or a broken till.', 'এতে কারও জীবন বদলায়, আর সংখ্যায় অসুস্থতা বা নষ্ট মেশিনের কথা থাকে না।'] },
                    { cells: [['Turn 200 written reviews into a list of common complaints', '২০০টি লিখিত review থেকে সাধারণ অভিযোগের তালিকা'], ['Bangla and English mixed', 'বাংলা ও English মেশানো']], answer: 'ai', why: ['Reading and grouping text suits AI. Check a sample against the originals.', 'লেখা পড়ে ভাগ করা AI-এর উপযুক্ত কাজ। কিছু নমুনা আসলের সঙ্গে মেলান।'] },
                    { cells: [['Agree to a refund of 25,000 taka on an unusual case', 'অস্বাভাবিক ঘটনায় ২৫,০০০ টাকা ফেরতে রাজি হওয়া'], ['The story does not match the order', 'গ্রাহকের কথা অর্ডারের সঙ্গে মেলে না']], answer: 'person', why: ['High amount, unclear facts. The workflow can collect the papers, but a person decides.', 'টাকা বেশি, তথ্য অস্পষ্ট। Workflow কাগজ জড়ো করতে পারে, সিদ্ধান্ত মানুষের।'] },
                    { cells: [['Send “your parcel has left” when the status changes', 'Status বদলালে “আপনার parcel রওনা হয়েছে” পাঠানো'], ['The courier sends an exact status', 'Courier নির্দিষ্ট status পাঠায়']], answer: 'rule', why: ['Same event, same message, every time.', 'একই ঘটনা, প্রতিবার একই বার্তা।'] }],
                after: ['Three of seven tasks need no AI at all. Saying so to a client builds trust, and those are the automations that run for years.', 'সাতটির তিনটিতে AI একদমই লাগে না। Client-কে এ কথা বললে আস্থা বাড়ে, আর এমন automation-ই বছরের পর বছর চলে।'] },
        { id: 'map-fields', type: 'code', minutes: 15, title: ['Clean an order on its way to the sheet', 'Sheet-এ যাওয়ার পথে অর্ডার পরিষ্কার করা'],
                goal: ['A made-up web form sends orders as JSON. The sheet wants tidy columns. Write the code step that sits between them.', 'কাল্পনিক একটি web form JSON হিসেবে অর্ডার পাঠায়। Sheet চায় গোছানো column। মাঝখানের code ধাপটি লিখুন।'],
                learn: ['Handle one field at a time: take it, clean it, decide what happens when it is missing. Do not guess a phone number. Flag it.', 'একবারে একটি field ধরুন: নিন, পরিষ্কার করুন, না থাকলে কী হবে ঠিক করুন। Phone নম্বর অনুমান করবেন না, চিহ্ন দিয়ে রাখুন।'],
                fn: 'toRow',
                starter: '// order: { customer: { name: "  Rima ", phone: "01700-000 001" }, items: [{ price: "1,200", qty: 2 }], note: null }\n// Return { name, phone, total, note, check }\n//   name:  without spaces at the ends\n//   phone: "+8801700000001" when it has 11 digits and starts with 01, else null\n//   total: price x qty of every item, as a number\n//   note:  the note, or ""\n//   check: true when a person must look (no name or no valid phone)\nfunction toRow(order) {\n  const name = order.customer.name;\n  return { name, phone: order.customer.phone, total: 0, note: order.note, check: false };\n}\n',
                solution: 'function toRow(order) {\n  const customer = order.customer || {};\n  const name = (customer.name || "").trim();\n  const digits = String(customer.phone || "").replace(/\\D/g, "");\n  const local = digits.startsWith("880") ? digits.slice(2) : digits;\n  const phone = /^01\\d{9}$/.test(local) ? "+88" + local : null;\n  let total = 0;\n  for (const item of order.items || []) {\n    total += Number(String(item.price).replace(/,/g, "")) * item.qty;\n  }\n  return { name, phone, total, note: order.note || "", check: !name || !phone };\n}\n',
                tests: [
                    { args: [{ customer: { name: 'Rima', phone: '01700000001' }, items: [{ price: '850', qty: 1 }], note: 'gift' }], want: { name: 'Rima', phone: '+8801700000001', total: 850, note: 'gift', check: false }, label: ['A tidy order', 'গোছানো অর্ডার'] },
                    { args: [{ customer: { name: '  Karim Mia ', phone: '01700-000 002' }, items: [{ price: '1,200', qty: 2 }, { price: 50, qty: 3 }], note: null }], want: { name: 'Karim Mia', phone: '+8801700000002', total: 2550, note: '', check: false }, label: ['Spaces, a dash, a comma in the price and an empty note', 'বাড়তি ফাঁকা, dash, দামে comma ও ফাঁকা note'] },
                    { args: [{ customer: { name: 'Sumi', phone: '+880 1700 000003' }, items: [{ price: '300', qty: 1 }], note: '' }], want: { name: 'Sumi', phone: '+8801700000003', total: 300, note: '', check: false }, label: ['A phone that already has the country code', 'Phone-এ আগে থেকেই দেশের code আছে'] },
                    { args: [{ customer: { name: 'Tania', phone: '12345' }, items: [{ price: '99', qty: 1 }], note: '' }], want: { name: 'Tania', phone: null, total: 99, note: '', check: true }, label: ['A wrong phone goes to a person', 'ভুল phone মানুষের কাছে যায়'] },
                    { args: [{ customer: { phone: '01700000004' }, items: [], note: 'call me' }], want: { name: '', phone: '+8801700000004', total: 0, note: 'call me', check: true }, label: ['No name, no items, and the run does not crash', 'নাম নেই, item নেই, তবু run থামে না'] }],
                after: ['Visual tools have “format” and “set field” steps for the same work, and a code step for the rest. The last two checks are the important ones: bad data is sent to a person instead of quietly becoming a wrong row.', 'Visual tool-এ একই কাজের জন্য “format” ও “set field” ধাপ থাকে, বাকিটার জন্য code ধাপ। শেষ দুটি পরীক্ষাই সবচেয়ে জরুরি: খারাপ data চুপচাপ ভুল সারি না হয়ে মানুষের কাছে যায়।'] },
        { id: 'webhook', type: 'request', minutes: 14, title: ['Break a webhook, then trust one', 'একটি webhook ভাঙুন, তারপর ভরসাযোগ্যটি দেখুন'],
                goal: ['You play the payment company that tells a made-up shop about paid orders. /weak/hook believes everything. /safe/hook checks. See the damage in GET /orders.', 'আপনি এখানে payment কোম্পানি, কাল্পনিক দোকানকে জানাচ্ছেন কোন অর্ডারের টাকা এসেছে। /weak/hook সব বিশ্বাস করে। /safe/hook যাচাই করে। ক্ষতি দেখুন GET /orders-এ।'],
                learn: ['X-Signature is made from the body and a secret that only the two sides know. The event id says whether you have seen this message before. Real services use HMAC-SHA256; this lab uses a simple sum in its place.', 'X-Signature তৈরি হয় body আর শুধু দুই পক্ষের জানা একটি secret দিয়ে। Event id বলে দেয় বার্তাটি আগে এসেছে কি না। আসল service HMAC-SHA256 ব্যবহার করে; এই ল্যাবে তার জায়গায় সহজ একটি যোগফল আছে।'],
                state: { weak: [], safe: [], seen: [] },
                saved: [
                    { name: ['Payment 1, weak', 'Payment 1, weak'], raw: hook('/weak/hook', E1) },
                    { name: ['Payment 2, reply gets lost, weak', 'Payment 2, উত্তর হারায়, weak'], raw: hook('/weak/hook?lost=1', E2) },
                    { name: ['Payment 2, reply gets lost, safe', 'Payment 2, উত্তর হারায়, safe'], raw: hook('/safe/hook?lost=1', E2) },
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
                    { text: ['Report payment 1 to /weak/hook', '/weak/hook-এ payment 1 জানান'], hint: ['Send the first saved request.', 'প্রথম সংরক্ষিত request পাঠান।'], check: c => c.req.path === '/weak/hook' && c.res.status === 200 && c.req.json?.amount === 850 },
                    { text: ['Change the amount to 1 without changing the signature. /weak/hook still accepts it', 'Signature না বদলে amount ১ করুন। /weak/hook তবু মেনে নেয়'], hint: ['Edit the last line of the first request: "amount":1', 'প্রথম request-এর শেষ লাইনে দিন: "amount":1'], check: c => c.req.path === '/weak/hook' && c.res.status === 200 && c.req.json?.amount === 1 },
                    { text: ['Payment 2 gets no clear reply. Send it again, as a real sender would, and find two orders', 'Payment 2-এর স্পষ্ট উত্তর নেই। আসল প্রেরকের মতো আবার পাঠান, দেখুন অর্ডার দুটি হয়েছে'], hint: ['Send the second saved request twice, then open /orders.', 'দ্বিতীয় সংরক্ষিত request দুবার পাঠিয়ে /orders খুলুন।'], check: c => c.req.path === '/orders' && c.state.weak.filter(o => o.event === 'evt_2').length > 1 },
                    { text: ['Try a changed amount on /safe/hook and get a 401', '/safe/hook-এ বদলানো amount দিয়ে 401 পান'], hint: ['Use the third saved request and change the amount only.', 'তৃতীয় সংরক্ষিত request নিয়ে শুধু amount বদলান।'], check: c => c.req.path === '/safe/hook' && c.res.status === 401 && c.req.json?.amount !== 1200 },
                    { text: ['Send payment 2 twice to /safe/hook and end with one order', '/safe/hook-এ payment 2 দুবার পাঠান, অর্ডার হবে একটিই'], hint: ['Send the third saved request unchanged, two times.', 'তৃতীয় সংরক্ষিত request না বদলে দুবার পাঠান।'], check: c => c.req.path === '/safe/hook' && /already handled/.test(c.res.text) && c.state.safe.length === 1 }],
                solution: [hook('/weak/hook', E1), hook('/weak/hook', E1.replace('850', '1'), E1), hook('/weak/hook?lost=1', E2), hook('/weak/hook?lost=1', E2), 'GET /orders HTTP/1.1', hook('/safe/hook?lost=1', E2.replace('1200', '9'), E2), hook('/safe/hook?lost=1', E2), hook('/safe/hook?lost=1', E2)],
                after: ['Check the signature on the exact text you received, before you read it. Save the event id together with the order, so a crash between the two cannot create a repeat. Reply 200 to a repeat: an error would make the sender try again.', 'যে লেখা পেয়েছেন হুবহু তার ওপর signature যাচাই করুন, পড়ার আগেই। Event id ও অর্ডার একসঙ্গে জমা রাখুন, যাতে মাঝখানে থেমে গেলেও দ্বিগুণ না হয়। আবার আসা event-এও 200 দিন: error দিলে প্রেরক আবার পাঠাবে।'] },
        { id: 'review-queue', type: 'studio', minutes: 10, title: ['Who checks the AI’s work?', 'AI-এর কাজ কে দেখবে?'],
                goal: ['An AI step sorted 12 made-up customer emails. Each has a label and a confidence score. Emails that no person sees get an automatic answer. Set the rules: no wrong automatic answer, and little work for people. The scores are made up; no AI runs here.', 'একটি AI ধাপ ১২টি বানানো email ভাগ করেছে। প্রতিটিতে label ও confidence score আছে। যে email মানুষ দেখেন না তাতে নিজে নিজে উত্তর যায়। এমন নিয়ম দিন, যাতে ভুল উত্তর একটিও না যায়, আর মানুষের কাজও কম থাকে। Score বানানো; এখানে AI চলে না।'],
                learn: ['A confidence limit catches unsure answers. It misses answers that are sure and wrong, so combine it with simple rules for risky words and labels.', 'Confidence-এর সীমা অনিশ্চিত উত্তর ধরে। নিশ্চিত কিন্তু ভুল উত্তর ধরে না, তাই ঝুঁকির শব্দ ও label-এর জন্য সহজ নিয়ম যোগ করুন।'],
                controls: [
                    { id: 'sure', label: ['Send to a person when confidence is under', 'Confidence এর কম হলে মানুষের কাছে'], type: 'range', min: 50, max: 100, value: 50, unit: ['%', '%'] },
                    { id: 'money', label: ['Always send the label “refund” to a person', '“refund” label সবসময় মানুষের কাছে'], type: 'check', value: false },
                    { id: 'words', label: ['Always send emails with: money, refund, amount, broken, wrong', 'এই শব্দ থাকলে সবসময় মানুষের কাছে: money, refund, amount, broken, wrong'], type: 'check', value: false }],
                view: (v, t) => {
                    const r = route(v);
                    return `<p style="margin:0 0 8px"><strong>${t(['People read', 'মানুষ পড়েন'])}: ${r.people} / 12</strong> · <strong>${t(['Wrong automatic answers', 'ভুল স্বয়ংক্রিয় উত্তর'])}: ${r.bad}</strong></p><table style="width:100%;font-size:13px"><tr><th style="padding:4px">${t(['Email', 'Email'])}</th><th style="padding:4px">AI</th><th style="padding:4px">${t(['What happens', 'কী হয়'])}</th></tr>${r.rows.map(x => `<tr style="${x.person ? 'background:var(--mint)' : ''}"><td style="padding:4px">${x.text}</td><td style="padding:4px;white-space:nowrap">${x.label} ${x.sure}%</td><td style="padding:4px">${x.person ? t(['Person', 'মানুষ']) : x.bad ? `<strong style="border-bottom:3px solid #c9742b">✗ ${t(['Auto, but it is', 'Auto, কিন্তু আসলে'])} ${x.truth}</strong>` : t(['✓ Auto', '✓ Auto'])}</td></tr>`).join('')}</table>`;
                },
                tasks: [
                    { text: ['No wrong automatic answer', 'একটিও ভুল স্বয়ংক্রিয় উত্তর নয়'], hint: ['Raise the limit slowly and watch which mistake disappears last.', 'সীমা ধীরে বাড়ান, দেখুন কোন ভুলটি সবার শেষে যায়।'], check: v => route(v).bad === 0 },
                    { text: ['A person sees every email about money or a broken item', 'টাকা বা ভাঙা জিনিসের প্রতিটি email মানুষ দেখেন'], hint: ['One of the three emails about money has the label “question”. Which rule catches it?', 'টাকা নিয়ে তিনটি email-এর একটিতে label “question”। কোন নিয়মে সেটি ধরা পড়ে?'], check: v => route(v).rows.filter(r => /money|amount|broken|Refund/.test(r.text)).every(r => r.person) },
                    { text: ['People read no more than 6 of the 12', 'মানুষ ১২টির মধ্যে সর্বোচ্চ ৬টি পড়েন'], hint: ['With the word rule on, the confidence limit can be much lower.', 'শব্দের নিয়ম চালু থাকলে confidence-এর সীমা অনেক কম রাখা যায়।'], check: v => route(v).bad === 0 && route(v).people <= 6 }],
                solution: { sure: 60, money: true, words: true },
                after: ['Twelve emails are far too few to trust a setting. In real work, test on a few hundred, keep reading a small random sample of the automatic answers, and expect customers to use words you did not list.', 'একটি setting-এ ভরসার জন্য ১২টি email খুবই কম। আসল কাজে কয়েকশো email-এ পরীক্ষা করুন, স্বয়ংক্রিয় উত্তরের কিছু random নমুনা নিয়মিত পড়ুন, আর ধরে নিন গ্রাহক তালিকার বাইরের শব্দও লিখবেন।'] },
        { id: 'retry-plan', type: 'studio', minutes: 10, title: ['Retry without making it worse', 'সমস্যা না বাড়িয়ে আবার চেষ্টা'],
                goal: ['A made-up payment service is down for 45 seconds. Fifty of your workflow runs are waiting for it. When it wakes up, it can take 8 requests in one second. More than that, and it falls over again. Plan the retries.', 'কাল্পনিক একটি payment service ৪৫ সেকেন্ড বন্ধ। আপনার ৫০টি workflow তার অপেক্ষায়। চালু হলে সেটি এক সেকেন্ডে ৮টি request নিতে পারে। বেশি এলে আবার পড়ে যায়। Retry-র পরিকল্পনা করুন।'],
                learn: ['Backoff: each wait is the last wait times a factor. Jitter: a random part that spreads the runs out.', 'Backoff: প্রতিটি অপেক্ষা আগেরটির কয়েক গুণ। Jitter: random অংশ, যা run-গুলোকে ছড়িয়ে দেয়।'],
                controls: [
                    { id: 'wait', label: ['First wait', 'প্রথম অপেক্ষা'], type: 'range', min: 1, max: 20, value: 2, unit: ['s', 'সেকেন্ড'] },
                    { id: 'factor', label: ['Each wait is multiplied by', 'প্রতি অপেক্ষা যত গুণ হবে'], type: 'range', min: 1, max: 3, step: 0.5, value: 1 },
                    { id: 'retries', label: ['Most retries', 'সর্বোচ্চ কতবার আবার চেষ্টা'], type: 'range', min: 1, max: 20, value: 3 },
                    { id: 'jitter', label: ['Add jitter (each wait becomes 50% to 150%)', 'Jitter দিন (প্রতিটি অপেক্ষা ৫০% থেকে ১৫০%)'], type: 'check', value: false }],
                view: (v, t) => {
                    const r = retry(v), W = 480, end = 180, x = s => 34 + Math.min(s, end) / end * (W - 48), bins = Array(90).fill(0); r.calls.forEach(c => { if (c < end) bins[Math.floor(c / 2)]++; });
                    const top = 50, h = n => Math.min(n, top) / top * 130;
                    return `<svg viewBox="0 0 ${W} 236" width="100%" role="img" aria-label="${t(['Requests over time', 'সময়ের সঙ্গে request'])}" font-size="14" fill="var(--ink)">
<rect x="${x(0)}" y="30" width="${x(45) - x(0)}" height="130" fill="var(--line)"/><text x="${x(0) + 6}" y="22">${t(['Service is down', 'Service বন্ধ'])}</text><text x="${x(45) + 6}" y="22">${t(['Service is back', 'Service চালু'])}</text><text x="${W - 14}" y="22" text-anchor="end" font-size="13">${t(['1 bar = 2 s', '১ দাগ = ২ s'])}</text>
${bins.map((n, i) => n ? `<rect x="${(x(i * 2) + 0.5).toFixed(1)}" y="${(160 - h(n)).toFixed(1)}" width="4" height="${h(n).toFixed(1)}" fill="${i * 2 + 1 < 45 ? '#c9742b' : 'var(--accent)'}"/>` : '').join('')}
<line x1="34" x2="${W - 14}" y1="160" y2="160" stroke="var(--ink)"/>${[0, 45, 90, 135, 180].map(s => `<text x="${x(s)}" y="178" text-anchor="${s === 180 ? 'end' : 'middle'}" font-size="13">${s} s</text>`).join('')}<text x="28" y="40" text-anchor="end" font-size="13">50</text><text x="28" y="164" text-anchor="end" font-size="13">0</text>
<text x="8" y="204"><tspan font-weight="700">${r.good} / 50</tspan> ${t(['runs succeed', 'run সফল'])}${r.good ? ` · ${t(['last one at', 'শেষটি'])} <tspan font-weight="700">${Math.round(r.last)} s</tspan>` : ''}</text><text x="8" y="226">${t(['Busiest second after 45 s', '৪৫ s-এর পর সবচেয়ে ব্যস্ত সেকেন্ড'])}: <tspan font-weight="700">${r.peak}</tspan> · ${t(['tries per run', 'প্রতি run-এ চেষ্টা'])}: <tspan font-weight="700">${r.perJob.toFixed(1)}</tspan></text></svg>`;
                },
                tasks: [
                    { text: ['All 50 runs succeed in the end', 'শেষ পর্যন্ত ৫০টি run-ই সফল হয়'], hint: ['The waits together must be longer than 45 seconds.', 'সব অপেক্ষা মিলিয়ে ৪৫ সেকেন্ডের বেশি হতে হবে।'], check: v => retry(v).good === 50 },
                    { text: ['No more than 7 tries per run on average, so you do not hammer a sick service', 'প্রতি run-এ গড়ে সর্বোচ্চ ৭ বার চেষ্টা, যাতে অসুস্থ service-এ চাপ না পড়ে'], hint: ['Make each wait longer than the last one.', 'প্রতিটি অপেক্ষা আগেরটির চেয়ে বড় করুন।'], check: v => retry(v).good === 50 && retry(v).perJob <= 7 },
                    { text: ['Never more than 8 requests in one second after it comes back', 'চালু হওয়ার পর এক সেকেন্ডে কখনো ৮টির বেশি request নয়'], hint: ['Without jitter all 50 return at the same moment.', 'Jitter না দিলে ৫০টিই একই মুহূর্তে ফেরে।'], check: v => retry(v).good === 50 && retry(v).peak <= 8 },
                    { text: ['Everyone is served within 120 seconds', '১২০ সেকেন্ডের মধ্যে সবার কাজ শেষ'], hint: ['If the waits grow too fast, someone sleeps long after the service is back. Try a factor of 1.5 or 2.', 'অপেক্ষা খুব দ্রুত বাড়লে service চালু হওয়ার পরও কেউ অনেকক্ষণ বসে থাকে। গুণ ১.৫ বা ২ দিয়ে দেখুন।'], check: v => retry(v).good === 50 && retry(v).last <= 120 }],
                solution: { wait: 2, factor: 2, retries: 6, jitter: true },
                after: ['This is a simple model: real services do not wake up at one exact second. Two more rules for real life: retry only when repeating is safe (see the webhook lab), and after the last try put the item in a list and tell a person.', 'এটি সহজ করা একটি model: আসল service ঠিক এক সেকেন্ডে জেগে ওঠে না। বাস্তবের জন্য আরও দুটি নিয়ম: আবার করা নিরাপদ হলে তবেই retry (webhook ল্যাব দেখুন), আর শেষ চেষ্টার পর কাজটি তালিকায় রেখে মানুষকে জানান।'] },
        { id: 'hours-saved', type: 'studio', minutes: 9, title: ['Is it worth building?', 'বানানো কি লাভজনক?'],
                goal: ['A made-up client can pay for one automation. Work time costs 250 taka an hour and tools cost 1,500 taka a month here. Pick the job and decide how much of it to automate. All numbers are for practice.', 'কাল্পনিক একজন client একটি automation-এর টাকা দিতে পারেন। এখানে কাজের সময়ের দাম ঘণ্টায় ২৫০ টাকা, tool-এর খরচ মাসে ১,৫০০ টাকা। কোন কাজ আর তার কতটা automate হবে ঠিক করুন। সব সংখ্যা অনুশীলনের জন্য।'],
                learn: ['Saved each month = hours saved − upkeep − tool fee. Payback = building cost ÷ saved each month. In this model building gets expensive fast above 70%, because the odd cases are left.', 'মাসের সাশ্রয় = বাঁচানো সময় − দেখাশোনা − tool-এর fee। খরচ ওঠার সময় = বানানোর খরচ ÷ মাসের সাশ্রয়। এই model-এ ৭০%-এর পর খরচ দ্রুত বাড়ে, কারণ তখন অদ্ভুত ক্ষেত্রগুলো বাকি থাকে।'],
                controls: [
                    { id: 'job', label: ['Which job', 'কোন কাজ'], type: 'select', value: 'report', options: [{ id: 'report', text: ['Weekly report: 4 × 60 min', 'সাপ্তাহিক রিপোর্ট: ৪ × ৬০ মিনিট'] }, { id: 'certificate', text: ['Certificates: 25 × 5 min', 'Certificate: ২৫ × ৫ মিনিট'] }, { id: 'orders', text: ['Order entry: 600 × 4 min', 'অর্ডার তোলা: ৬০০ × ৪ মিনিট'] }] },
                    { id: 'share', label: ['Share of cases automated', 'যত ভাগ automate হবে'], type: 'range', min: 10, max: 100, step: 5, value: 100, unit: ['%', '%'] },
                    { id: 'review', label: ['A person checks each case for', 'প্রতিটিতে মানুষ দেখবেন'], type: 'range', min: 0, max: 3, step: 0.5, value: 0, unit: ['min', 'মিনিট'] }],
                view: (v, t) => {
                    const r = value(v), W = 480, y = n => 110 - Math.max(-60000, Math.min(60000, n)) / 60000 * 90, x = m => 60 + m * 33, pts = Array.from({ length: 13 }, (_, m) => `${x(m)},${y(r.month * m - r.build).toFixed(1)}`).join(' '), tk = n => Math.round(n).toLocaleString('en-US');
                    return `<svg viewBox="0 0 ${W} 300" width="100%" role="img" aria-label="${t(['Money over 12 months', '১২ মাসের হিসাব'])}" font-size="14" fill="var(--ink)">
<rect x="60" y="20" width="396" height="90" fill="var(--mint)"/>${[-60000, 0, 60000].map(n => `<line x1="60" x2="456" y1="${y(n)}" y2="${y(n)}" stroke="var(--${n ? 'line' : 'ink'})"/><text x="54" y="${y(n) + 5}" text-anchor="end" font-size="13">${n ? n / 1000 + 'k' : 0}</text>`).join('')}
${[0, 3, 6, 9, 12].map(m => `<text x="${x(m)}" y="220" text-anchor="middle" font-size="13">${m}</text>`).join('')}<text x="258" y="238" text-anchor="middle" font-size="13">${t(['months after building', 'বানানোর পরের মাস'])}</text>
<polyline points="${pts}" fill="none" stroke="var(--accent)" stroke-width="4"/>${r.back !== null && r.back <= 12 ? `<circle cx="${x(r.back).toFixed(1)}" cy="110" r="7" fill="#c9742b"/>` : ''}
<text x="8" y="264">${t(['Building', 'বানানো'])}: ${tk(r.build)} tk · ${t(['Saved each month', 'মাসে সাশ্রয়'])}: <tspan font-weight="700">${tk(r.month)} tk</tspan></text>
<text x="8" y="288">${t(['Payback', 'খরচ ওঠে'])}: <tspan font-weight="700">${r.back === null ? t(['never', 'কখনো না']) : r.back.toFixed(1) + ' ' + t(['months', 'মাসে'])}</tspan> · ${t(['After a year', 'এক বছর পর'])}: <tspan font-weight="700">${tk(r.year)} tk</tspan></text></svg>`;
                },
                tasks: [
                    { text: ['Find a job that saves money every month', 'এমন কাজ খুঁজুন, যাতে প্রতি মাসে টাকা বাঁচে'], hint: ['Multiply runs by minutes for each job.', 'প্রতিটি কাজে সংখ্যা × মিনিট গুণ করে দেখুন।'], check: v => value(v).month > 0 },
                    { text: ['Pay back the building cost within 3 months, with at least 1 minute of checking per case', 'প্রতিটিতে অন্তত ১ মিনিট যাচাই রেখে ৩ মাসের মধ্যে বানানোর খরচ তুলুন'], hint: ['Do not automate everything. Lower the share and watch the building cost.', 'সব automate করবেন না। ভাগ কমান, বানানোর খরচ দেখুন।'], check: v => v.review >= 1 && value(v).back !== null && value(v).back <= 3 },
                    { text: ['Reach at least 30,000 taka after a year under the same limits', 'একই শর্তে এক বছর পর অন্তত ৩০,০০০ টাকা লাভ আনুন'], hint: ['Too small a share saves little, too large a share costs too much.', 'ভাগ খুব কম হলে সাশ্রয় কম, খুব বেশি হলে খরচ বেশি।'], check: v => v.review >= 1 && value(v).back !== null && value(v).back <= 3 && value(v).year >= 30000 }],
                solution: { job: 'orders', share: 70, review: 1 },
                after: ['Show the client three cases: careful, expected and lucky. Measure the real minutes before and after, because people usually guess wrong about how long a task takes.', 'Client-কে তিনটি হিসাব দেখান: সাবধানী, প্রত্যাশিত ও ভাগ্য ভালো হলে। আগে ও পরে আসল সময় মাপুন, কারণ কাজে কত সময় লাগে তা মানুষ প্রায়ই ভুল অনুমান করেন।'] },
        { id: 'mini-workflow', type: 'code', minutes: 35, title: ['Write the brain of a workflow tool', 'Workflow tool-এর মগজ লিখুন'],
 goal: ['A made-up club sends spending requests through a flow. The flow is a list of steps, and you write the function that runs it and keeps the log.', 'একটি কাল্পনিক ক্লাবের খরচের আবেদন একটি flow দিয়ে যায়। Flow হলো ধাপের list। আপনি সেই function লিখবেন যা ধাপগুলো চালায় ও log রাখে।'],
 learn: ['Steps run in order. A filter stops the item when its rule fails. A branch jumps to a named step. An approval pauses until there is an answer. The log holds the name of every step that ran.', 'ধাপ ক্রমে চলে। Filter-এর নিয়ম না মিললে item থামে। Branch নাম ধরে অন্য ধাপে যায়। Approval উত্তর না পাওয়া পর্যন্ত থামে। যে ধাপ চলেছে তার নাম log-এ থাকে।'],
 after: ['Every workflow tool does this: steps, jumps, pauses and a log. When a real flow surprises you, read its log step by step.', 'সব workflow tool এটাই করে: ধাপ, লাফ, থামা আর log। আসল flow অবাক করলে log ধাপে ধাপে পড়ুন।'],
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
 { args: [[{ name: 'limit', type: 'filter', field: 'taka', atMost: 5000 }, { name: 'save', type: 'action' }], { taka: 9000 }], want: { status: 'stopped', log: ['limit'] }, label: ['Too much money stops at the filter', 'বেশি টাকা filter-এ থামে'] },
 { args: [[{ name: 'limit', type: 'filter', field: 'taka', atMost: 5000 }, { name: 'save', type: 'action' }], { taka: '900' }], want: { status: 'stopped', log: ['limit'] }, label: ['Text in place of a number is stopped, not guessed', 'সংখ্যার জায়গায় text এলে আন্দাজ না করে থামে'] },
 { args: [[{ name: 'big?', type: 'branch', field: 'taka', over: 1000, goTo: 'ask' }, { name: 'save', type: 'action' }, { name: 'finish', type: 'end' }, { name: 'ask', type: 'approval' }, { name: 'pay', type: 'action' }], { taka: 400 }], want: { status: 'done', log: ['big?', 'save', 'finish'] }, label: ['A small amount never reaches the approval branch', 'ছোট অঙ্ক অনুমোদনের branch-এ যায় না'] },
 { args: [[{ name: 'big?', type: 'branch', field: 'taka', over: 1000, goTo: 'ask' }, { name: 'save', type: 'action' }, { name: 'finish', type: 'end' }, { name: 'ask', type: 'approval' }, { name: 'pay', type: 'action' }], { taka: 2400 }], want: { status: 'waiting', log: ['big?', 'ask'] }, label: ['A big amount waits when nobody has answered', 'বড় অঙ্ক, কেউ উত্তর না দিলে অপেক্ষায় থাকে'] },
 { args: [[{ name: 'big?', type: 'branch', field: 'taka', over: 1000, goTo: 'ask' }, { name: 'save', type: 'action' }, { name: 'finish', type: 'end' }, { name: 'ask', type: 'approval' }, { name: 'pay', type: 'action' }], { taka: 2400, approved: false }], want: { status: 'refused', log: ['big?', 'ask'] }, label: ['A no ends as refused, and nothing is paid', 'না বললে refused, কিছু দেওয়া হয় না'] },
 { args: [[{ name: 'big?', type: 'branch', field: 'taka', over: 1000, goTo: 'ask' }, { name: 'save', type: 'action' }, { name: 'finish', type: 'end' }, { name: 'ask', type: 'approval' }, { name: 'pay', type: 'action' }], { taka: 2400, approved: true }], want: { status: 'done', log: ['big?', 'ask', 'pay'] }, label: ['A yes continues to payment', 'হ্যাঁ বললে payment-এ যায়'] }] },
        { id: 'safe-runner', type: 'code', minutes: 50, title: ['Run 1,000 items without losing or doubling one', '১,০০০টি item, একটিও না হারিয়ে বা দুবার না করে'],
 goal: ['Your flow crashed halfway through a made-up list of orders. Write a runner that can start again safely, retries only what may heal, and sets the rest aside for a person.', 'কাল্পনিক order-এর list-এর মাঝপথে flow থেমে গেছে। এমন runner লিখুন যা নিরাপদে আবার শুরু হয়, যা ঠিক হতে পারে শুধু তাই আবার চেষ্টা করে, বাকিটা মানুষের জন্য আলাদা রাখে।'],
 learn: ['Codes 429 and 500 to 599 may heal, so try again. Other codes from 400 will fail the same way every time. An id that is already finished must be skipped, even if it appears again in this run.', '429 আর 500 থেকে 599 পরে ঠিক হতে পারে, তাই আবার চেষ্টা। 400-এর অন্য code প্রতিবার একইভাবে ব্যর্থ হবে। শেষ হওয়া id আবার এলেও বাদ দিতে হবে।'],
 after: ['Idempotent, limited retries and a dead-letter list: these three ideas keep payment, email and data pipelines honest.', 'একই কাজ দুবার না হওয়া, সীমিত retry আর dead-letter list: এই তিনটি ধারণা payment, email ও data pipeline ঠিক রাখে।'],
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
 { args: [[{ id: 'a', replies: [200] }, { id: 'b', replies: [201] }], [], 3], want: { done: ['a', 'b'], skipped: [], dead: [], calls: 2 }, label: ['Two good items take two calls', 'দুটি ভালো item, দুটি call'] },
 { args: [[{ id: 'a', replies: [200] }, { id: 'b', replies: [200] }], ['a'], 3], want: { done: ['b'], skipped: ['a'], dead: [], calls: 1 }, label: ['Work finished before the crash is skipped', 'Crash-এর আগে শেষ হওয়া কাজ বাদ যায়'] },
 { args: [[{ id: 'a', replies: [503, 429, 200] }], [], 3], want: { done: ['a'], skipped: [], dead: [], calls: 3 }, label: ['A service that heals on the third attempt', 'তৃতীয় চেষ্টায় service ঠিক হয়'] },
 { args: [[{ id: 'a', replies: [422, 200] }], [], 5], want: { done: [], skipped: [], dead: [{ id: 'a', code: 422, tries: 1 }], calls: 1 }, label: ['Bad data is not retried', 'ভুল data-তে আবার চেষ্টা নয়'] },
 { args: [[{ id: 'a', replies: [500] }], [], 4], want: { done: [], skipped: [], dead: [{ id: 'a', code: 500, tries: 4 }], calls: 4 }, label: ['It gives up after the limit', 'সীমা শেষ হলে ছেড়ে দেয়'] },
 { args: [[{ id: 'a', replies: [200] }, { id: 'a', replies: [200] }], [], 3], want: { done: ['a'], skipped: ['a'], dead: [], calls: 1 }, label: ['The same id twice in one run is done once', 'একই id দুবার এলেও কাজ একবার'] },
 { args: [[{ id: 'a', replies: [500, 404] }, { id: 'a', replies: [200] }], [], 3], want: { done: ['a'], skipped: [], dead: [{ id: 'a', code: 404, tries: 2 }], calls: 3 }, label: ['A failed id may be tried again later in the list', 'ব্যর্থ id list-এ পরে আবার এলে চেষ্টা করা যায়'] }] }
    ]
    });
})();
