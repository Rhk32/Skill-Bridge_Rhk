// Sector: full-stack development. The labs follow one small feature through page, API and database; all people and companies are made up.
SkillSectors.add({
    id: 'fullstack', checkedOn: '2026-12-23',
    intro: ['Own one feature from the button to the database and back. This path assumes the basics of both sides and teaches you to join them.', 'বোতাম থেকে database, আবার সেখান থেকে স্ক্রিন, পুরো একটি feature-এর দায়িত্ব নিন। দুই দিকের ভিত্তি জানা আছে ধরে নিয়ে এখানে জোড়া দেওয়া শেখানো হয়।'],
    jobs: ['Junior full-stack developer, MERN or Laravel developer, web engineer in a small team or start-up.', 'জুনিয়র full-stack developer, MERN বা Laravel developer, ছোট দল বা start-up-এর web engineer।'],
    start: ['Know basic JavaScript, one small web page and simple SQL. If not, begin with the Frontend and Backend sectors.', 'JavaScript-এর ভিত্তি, একটি ছোট ওয়েব পেজ বানানো ও সহজ SQL জানা দরকার। না জানলে আগে Frontend ও Backend sector দেখুন।'],
    university: { buet: ['CSE213 Software Engineering', 'CSE325 Information Systems Development and Management', 'CSE215 Database'], du: ['CSE 3103 Web Engineering and Technology', 'CSE 3102 Software Design and Development Project', 'CSE 2201 Database Management System'] },
    resources: {
        fso: { name: 'Full Stack Open', by: 'University of Helsinki', kind: 'course', access: 'free', url: 'https://fullstackopen.com/en/', note: ['Free, with a certificate', 'বিনামূল্যে, certificate-সহ'] },
        fso2: { name: 'Part 2: getting data from the server', by: 'University of Helsinki', kind: 'course', access: 'free', url: 'https://fullstackopen.com/en/part2/getting_data_from_server/' },
        fsoe2e: { name: 'Part 5: end-to-end testing', by: 'University of Helsinki', kind: 'course', access: 'free', url: 'https://fullstackopen.com/en/part5/end_to_end_testing/' },
        cs50w: { name: 'CS50 Web Programming with Python and JavaScript', by: 'Harvard University', kind: 'course', access: 'free', url: 'https://cs50.harvard.edu/web/', note: ['Lectures and projects are free. A verified edX certificate costs money', 'Lecture ও project বিনামূল্যে। edX-এর verified certificate-এর জন্য টাকা লাগে'] },
        commerce: { name: 'CS50 Web project: Commerce', by: 'Harvard University', kind: 'lab', access: 'free', url: 'https://cs50.harvard.edu/web/projects/2/commerce/' },
        odin: { name: 'Full Stack JavaScript path', by: 'The Odin Project', kind: 'course', access: 'free', url: 'https://www.theodinproject.com/paths/full-stack-javascript' },
        network: { name: 'Inspect network activity', by: 'Chrome for Developers', kind: 'lab', access: 'free', url: 'https://developer.chrome.com/docs/devtools/network' },
        openapi: { name: 'Structure of an OpenAPI Description', by: 'OpenAPI Initiative', kind: 'docs', access: 'free', url: 'https://learn.openapis.org/specification/structure.html' },
        realworld: { name: 'RealWorld: one blog app, many stacks', by: 'RealWorld community', kind: 'lab', access: 'free', url: 'https://github.com/realworld-apps/realworld', note: ['A ready API specification. Build either half and use another for the rest', 'তৈরি API specification। এক অর্ধেক নিজে বানিয়ে অন্যটি তৈরি ব্যবহার করা যায়'] },
        nextlearn: { name: 'Learn Next.js: build a dashboard', by: 'Vercel', kind: 'course', access: 'account', url: 'https://nextjs.org/learn/dashboard-app', note: ['Free to read. The course uses online accounts to deploy and to host the database', 'পড়া বিনামূল্যে। Deploy ও database-এর জন্য course-এ online account লাগে'] },
        nextauth: { name: 'Chapter: Adding Authentication', by: 'Vercel', kind: 'course', access: 'free', url: 'https://nextjs.org/learn/dashboard-app/adding-authentication' },
        stripe: { name: 'Idempotent requests', by: 'Stripe', kind: 'docs', access: 'free', url: 'https://docs.stripe.com/api/idempotent_requests' },
        cors: { name: 'CORS guide', by: 'MDN', kind: 'docs', access: 'free', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS' },
        cookies: { name: 'Using HTTP cookies', by: 'MDN', kind: 'docs', access: 'free', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies' },
        playwright: { name: 'Writing tests', by: 'Playwright', kind: 'docs', access: 'free', url: 'https://playwright.dev/docs/writing-tests' },
        ghskills: { name: 'GitHub Skills exercises', by: 'GitHub', kind: 'lab', access: 'account', url: 'https://learn.github.com/skills' },
        ibm: { name: 'IBM Full Stack Software Developer Professional Certificate', by: 'IBM on Coursera', kind: 'cert', access: 'paid', url: 'https://www.coursera.org/professional-certificates/ibm-full-stack-cloud-developer', note: ['The certificate needs a paid Coursera subscription', 'Certificate-এর জন্য Coursera-র টাকা দেওয়া subscription লাগে'] }
    },
    modules: [
        { id: 'one-feature', level: 1, title: ['One feature, three layers', 'এক feature, তিন স্তর'],
            why: ['When you can draw the whole path of a click, you know where to look when it breaks.', 'একটি click-এর পুরো পথ আঁকতে পারলে, কিছু ভাঙলে কোথায় খুঁজবেন তা জানা থাকে।'],
            plan: [
                { days: 3, text: ['Refresh JavaScript, HTML forms and SQL with one tiny app: a page, a server and a table, no framework.', 'Framework ছাড়া একটি ছোট app দিয়ে JavaScript, HTML form ও SQL ঝালিয়ে নিন: একটি পাতা, একটি server, একটি টেবিল।'] },
                { days: 2, text: ['Do the lab. Then open the network panel on three real sites and draw what happens after one click.', 'ল্যাবটি করুন। তারপর তিনটি আসল site-এ network panel খুলে এক click-এর পর কী হয় আঁকুন।'] },
                { days: 2, text: ['Cut a big idea into five thin slices that each work from page to database. Build the first one in a day.', 'একটি বড় আইডিয়া পাঁচটি পাতলা অংশে ভাগ করুন, প্রতিটি পাতা থেকে database পর্যন্ত চলে। প্রথমটি এক দিনে বানান।'] }],
            build: ['A one-feature app, a wall of notes, that keeps its data after a restart. Use no template.', 'এক feature-এর app, নোটের দেয়াল, যা restart-এর পরও data রাখে। Template ছাড়া।'],
            done: [
                ['Point to the layer that is broken', 'কোন layer ভেঙেছে দেখাতে পারেন'],
                ['Read a request and its reply in the network panel', 'Network panel-এ request ও উত্তর পড়তে পারেন'],
                ['Slice a feature so that something works every day', 'এমনভাবে feature ভাগ করেন যাতে প্রতিদিন কিছু কাজ করে']],
            concepts: [
                { name: ['Page, API, database', 'পেজ, API, database'], text: ['The page talks to people, the API makes decisions, the database remembers. Each speaks only to its neighbour.', 'পেজ মানুষের সঙ্গে কথা বলে, API সিদ্ধান্ত নেয়, database মনে রাখে। প্রত্যেকে শুধু পাশের স্তরের সঙ্গে কথা বলে।'] },
                { name: ['Thin slice', 'পাতলা টুকরো'], text: ['Build one tiny feature through all layers first. Then make it wider.', 'আগে সব স্তর পেরিয়ে খুব ছোট একটি feature শেষ করুন। তারপর বড় করুন।'] },
                { name: ['Network panel', 'Network panel'], text: ['The browser shows every request it sends. It tells you which side of the line a bug is on.', 'Browser তার প্রতিটি request দেখায়। সেখান থেকে বোঝা যায় bug কোন দিকে।'] }],
            labs: ['first-slice'],
            practice: [{ key: 'fso', do: ['Do part 0. You draw the requests of a small notes app yourself.', 'Part 0 করুন। ছোট একটি notes app-এর request-এর ছবি নিজে আঁকবেন।'] }, { key: 'network', do: ['Follow the tutorial in Chrome, then record a site you use every day.', 'Chrome-এ tutorial-টি করুন, তারপর রোজ ব্যবহার করেন এমন একটি সাইট দেখুন।'] }, { key: 'cs50w', do: ['Watch the lectures on SQL and on user interfaces.', 'SQL ও user interface-এর lecture দেখুন।'] }] },
        { id: 'contract', level: 1, title: ['Agree on the contract', 'আগে চুক্তি ঠিক করুন'],
            why: ['If page and server agree on the exact JSON, both can be built at the same time, even by two people.', 'পেজ ও server হুবহু কোন JSON আদান-প্রদান করবে ঠিক থাকলে দুজন একসঙ্গে দুই দিক বানাতে পারেন।'],
            plan: [
                { days: 3, text: ['Write an OpenAPI file for five routes before any code. Let a mock server answer from it.', 'Code-এর আগে পাঁচটি route-এর OpenAPI file লিখুন। একটি mock server সেখান থেকে উত্তর দিক।'] },
                { days: 3, text: ['Do the lab. Design tables and the replies separately. Handle money in whole poisha and time in UTC.', 'ল্যাবটি করুন। টেবিল ও উত্তর আলাদাভাবে design করুন। টাকা পূর্ণ পয়সায় আর সময় UTC-তে রাখুন।'] },
                { days: 3, text: ['Learn TypeScript well enough to share one set of types between page and server. Change a field without breaking the old page.', 'পাতা ও server-এ একই type ব্যবহার করার মতো TypeScript শিখুন। পুরোনো পাতা না ভেঙে একটি field বদলান।'] }],
            build: ['A contract for your project with examples for success and every error, checked by a tool.', 'Project-এর contract, সফলতা ও প্রতিটি error-এর উদাহরণসহ, tool দিয়ে যাচাই করা।'],
            done: [
                ['Agree on an API in 30 minutes with a partner', 'সঙ্গীর সঙ্গে ৩০ মিনিটে API ঠিক করতে পারেন'],
                ['Keep a password hash out of every reply', 'কোনো উত্তরে password hash যেতে দেন না'],
                ['Add a field safely, remove one slowly', 'নিরাপদে field যোগ করেন, ধীরে সরান']],
            concepts: [
                { name: ['API contract', 'API চুক্তি'], text: ['Path, fields, types and errors, written before the code. OpenAPI is a common format for it.', 'Path, field, type ও error, কোডের আগেই লেখা। OpenAPI এর একটি প্রচলিত format।'] },
                { name: ['Row is not response', 'সারি আর response এক নয়'], text: ['A database row holds private and technical columns. Choose what leaves the server.', 'Database-এর সারিতে ব্যক্তিগত ও কারিগরি column থাকে। Server থেকে কী বের হবে, আপনি বাছবেন।'] },
                { name: ['Dates and money', 'তারিখ ও টাকা'], text: ['Send dates in ISO form with a time zone. Store money as whole numbers, such as paisa, to avoid rounding errors.', 'তারিখ পাঠান ISO রূপে, time zone-সহ। টাকা রাখুন পূর্ণসংখ্যায়, যেমন পয়সায়, যাতে হিসাবে ভুল না হয়।'] },
                { name: ['Changing safely', 'নিরাপদে বদলানো'], text: ['Adding a field is usually safe. Renaming or removing one breaks an app that is already installed.', 'নতুন field যোগ করা সাধারণত নিরাপদ। নাম বদলালে বা সরালে আগে install করা app ভেঙে যায়।'] }],
            labs: ['api-shape'],
            practice: [{ key: 'openapi', do: ['Write a description for three paths of your own app.', 'নিজের app-এর তিনটি path-এর বর্ণনা লিখুন।'] }, { key: 'realworld', do: ['Read its API specification and find every place where the page depends on a field.', 'এর API specification পড়ুন, পেজ কোন কোন field-এর ওপর নির্ভর করে খুঁজুন।'] }] },
        { id: 'connect', level: 2, title: ['Connect the page to the API', 'পেজ ও API জোড়া দেওয়া'],
            why: ['Requests are slow, fail, and arrive twice. A page that ignores this loses people’s work.', 'Request ধীর হয়, ব্যর্থ হয়, দুবারও আসে। পেজ তা না মানলে মানুষের লেখা হারিয়ে যায়।'],
            plan: [
                { days: 3, text: ['Do the lab. Build list, details and form pages that show loading, empty, error and success.', 'ল্যাবটি করুন। Loading, খালি, error ও সফল অবস্থাসহ list, বিস্তারিত ও form পাতা বানান।'] },
                { days: 4, text: ['Learn one full-stack framework from its own course: routing, server rendering, forms, caching.', 'একটি full-stack framework তার নিজের কোর্স থেকে শিখুন: routing, server rendering, form, caching।'] },
                { days: 4, text: ['Search, filters and pages kept in the address. Cancel old requests. Upload a picture with size and type checks.', 'Search, filter ও page address-এ রাখুন। পুরোনো request বাতিল করুন। আকার ও ধরন যাচাই করে ছবি upload করুন।'] }],
            build: ['Your app with search, filter, details, create and edit, usable on a slow phone.', 'ধীর ফোনেও চলে এমন app: search, filter, বিস্তারিত, তৈরি ও বদল।'],
            done: [
                ['Show the right state for each kind of failure', 'প্রতি ধরনের ব্যর্থতায় সঠিক অবস্থা দেখাতে পারেন'],
                ['Decide what runs on the server and what in the browser', 'কী server-এ আর কী browser-এ চলবে ঠিক করতে পারেন'],
                ['Never lose what a person typed', 'মানুষের লেখা কখনো হারান না']],
            concepts: [
                { name: ['Four states', 'চারটি অবস্থা'], text: ['Every request needs a design for: waiting, loaded, empty and failed.', 'প্রতিটি request-এর জন্য চারটি অবস্থা ভাবুন: অপেক্ষা, এসেছে, ফাঁকা, ব্যর্থ।'] },
                { name: ['fetch does not fail on 500', '500-এ fetch ব্যর্থ হয় না'], text: ['fetch rejects only when the network fails. Check response.ok yourself.', 'fetch reject করে শুধু network ব্যর্থ হলে। response.ok নিজে দেখতে হয়।'] },
                { name: ['Keep the input', 'লেখা রেখে দিন'], text: ['After a failure, leave the text in the form and offer another try.', 'ব্যর্থ হলে form-এর লেখা রেখে দিন, আবার চেষ্টা করতে দিন।'] },
                { name: ['Where to render', 'কোথায় render হবে'], text: ['A framework such as Next.js can build the page on the server. Then the first view comes with its data.', 'Next.js-এর মতো framework server-এই পেজ বানাতে পারে। তখন প্রথম দৃশ্যই data-সহ আসে।'] }],
            labs: ['form-states'],
            practice: [{ key: 'fso2', do: ['Connect a React page to a small server.', 'একটি React পেজকে ছোট server-এর সঙ্গে জুড়ুন।'] }, { key: 'nextlearn', do: ['Build the dashboard. Pay attention to the streaming and error chapters.', 'Dashboard-টি বানান। Streaming ও error-এর অধ্যায়ে বেশি মন দিন।'] }, { key: 'odin', do: ['Use the React and NodeJS projects together.', 'React ও NodeJS-এর project একসঙ্গে মিলিয়ে করুন।'] }] },
        { id: 'consistency', level: 2, title: ['Two clicks, two people, one truth', 'দুই click, দুই মানুষ, একটিই সত্য'],
            why: ['A user who pays twice, or two people with the same seat, are problems that no single layer can solve alone.', 'একজন দুবার টাকা দিলেন, বা এক আসন দুজন পেলেন, এমন সমস্যা কোনো এক স্তর একা মেটাতে পারে না।'],
            plan: [
                { days: 3, text: ['Do the lab. Then try to sell your last seat twice with a script that sends 50 requests at once.', 'ল্যাবটি করুন। তারপর একসঙ্গে ৫০টি request পাঠানো script দিয়ে শেষ আসন দুবার বেচার চেষ্টা করুন।'] },
                { days: 3, text: ['Add idempotency keys to every action that costs something. Test a double click, a timeout and a page reload.', 'যে কাজে কিছু খরচ হয় সেখানে idempotency key দিন। Double click, timeout ও reload পরীক্ষা করুন।'] },
                { days: 3, text: ['Do the offline-merge lab. Then add version numbers and a friendly message when two people edit one item.', 'Offline merge ল্যাবটি করুন। তারপর version number দিন, দুজন একই জিনিস বদলালে সুন্দর বার্তা দেখান।'] }],
            build: ['A stress test for your app and a page that explains three races you found and fixed.', 'আপনার app-এর stress test, আর খুঁজে পাওয়া ও ঠিক করা তিনটি race-এর ব্যাখ্যা।'],
            done: [
                ['Make a double click harmless', 'Double click-কে নির্দোষ করতে পারেন'],
                ['Choose between lock, version and constraint', 'Lock, version ও constraint-এর মধ্যে বাছতে পারেন'],
                ['Undo an optimistic update when the server says no', 'Server না বললে optimistic update ফেরাতে পারেন']],
            concepts: [
                { name: ['Idempotency key', 'Idempotency key'], text: ['The page makes one random key for each attempt to pay. The server does the work once per key and repeats the same answer.', 'প্রতিটি payment-এর চেষ্টার জন্য পেজ একটি random key বানায়। Server প্রতি key-তে কাজ একবারই করে, পরে একই উত্তর দেয়।'] },
                { name: ['Conflict', 'Conflict'], text: ['When someone else was faster, answer 409, and let the page offer another choice.', 'অন্য কেউ আগে নিয়ে নিলে 409 দিন, আর পেজ অন্য বিকল্প দেখাক।'] },
                { name: ['Optimistic update', 'Optimistic update'], text: ['Show the result at once and undo it if the server refuses. Good for a like, bad for a payment.', 'ফল সঙ্গে সঙ্গে দেখান, server না মানলে ফিরিয়ে নিন। Like-এর জন্য ভালো, payment-এর জন্য নয়।'] }],
            labs: ['last-seat', 'offline-merge'],
            practice: [{ key: 'stripe', do: ['See how a real payment API uses idempotency keys.', 'আসল একটি payment API কীভাবে idempotency key ব্যবহার করে দেখুন।'] }, { key: 'commerce', do: ['Build this auction site. Think about two bids at the same moment.', 'এই নিলামের সাইটটি বানান। একই মুহূর্তে দুটি দর এলে কী হবে ভাবুন।'] }] },
        { id: 'login-across', level: 2, title: ['Login and rules across the layers', 'সব স্তর মিলিয়ে login ও নিয়ম'],
            why: ['Putting a rule in the wrong layer is how good-looking apps get broken into.', 'ভুল স্তরে নিয়ম বসালে সুন্দর app-ও সহজে ভাঙা যায়।'],
            plan: [
                { days: 3, text: ['Sign-up, login and logout with HttpOnly cookies. Draw what the browser sends to each address.', 'HttpOnly cookie দিয়ে sign-up, login ও logout। Browser কোন address-এ কী পাঠায় আঁকুন।'] },
                { days: 3, text: ['Do the lab. Write a table of every route by role and test each refusal automatically.', 'ল্যাবটি করুন। Role ধরে প্রতিটি route-এর টেবিল লিখে প্রতিটি নিষেধ automatic test করুন।'] },
                { days: 3, text: ['CORS, CSRF, XSS, secrets: attack your own app in ten ways and close each hole.', 'CORS, CSRF, XSS, secret: নিজের app-এ দশ ভাবে আক্রমণ করে প্রতিটি ফাঁক বন্ধ করুন।'] }],
            build: ['Accounts and roles in your app, with a security page listing ten attacks and their results.', 'App-এ account ও role, সঙ্গে দশটি আক্রমণ ও ফলের নিরাপত্তা পাতা।'],
            done: [
                ['Prove that hiding a button protects nothing', 'Button লুকালে কিছুই রক্ষা হয় না প্রমাণ করতে পারেন'],
                ['Explain CORS in three sentences', 'তিন বাক্যে CORS বোঝাতে পারেন'],
                ['Keep every secret on the server', 'সব secret server-এ রাখেন']],
            concepts: [
                { name: ['Page helps, server decides', 'পেজ সাহায্য করে, server সিদ্ধান্ত নেয়'], text: ['A check in the page is a kindness. A check on the server is protection.', 'পেজের যাচাই হলো ব্যবহারকারীর সুবিধা। Server-এর যাচাই হলো সুরক্ষা।'] },
                { name: ['HttpOnly cookies', 'HttpOnly cookie'], text: ['JavaScript cannot read them, so a script injected into the page cannot steal the session cookie.', 'JavaScript এগুলো পড়তে পারে না, তাই পেজে ঢোকা কোনো script session cookie চুরি করতে পারে না।'] },
                { name: ['CORS', 'CORS'], text: ['The server names the websites whose pages may read its answers. The browser enforces it. curl ignores it.', 'কোন সাইটের পেজ উত্তর পড়তে পারবে, server তা বলে দেয়। Browser তা মানায়। curl মানে না।'] },
                { name: ['Secrets', 'গোপন key'], text: ['Everything sent to the browser is public, including the values in your built JavaScript.', 'Browser-এ পাঠানো সবকিছুই প্রকাশ্য, build করা JavaScript-এর ভেতরের মানও।'] }],
            labs: ['route-guard'],
            practice: [{ key: 'cookies', do: ['Read about Secure, HttpOnly and SameSite.', 'Secure, HttpOnly ও SameSite সম্পর্কে পড়ুন।'] }, { key: 'cors', do: ['Read the simple request and the preflight example, then cause a CORS error on purpose.', 'Simple request ও preflight-এর উদাহরণ পড়ুন, তারপর ইচ্ছা করে একটি CORS error ঘটান।'] }, { key: 'nextauth', do: ['Add login to an app that already works.', 'চালু একটি app-এ login যোগ করুন।'] }] },
        { id: 'ship-and-trace', level: 3, title: ['Ship it and find the broken layer', 'Release দিন, ভাঙা স্তর খুঁজুন'],
            why: ['Users report “it does not work”. Your value is in finding out which layer, and fast.', 'ব্যবহারকারী বলেন “কাজ করছে না”। কোন স্তরে সমস্যা, দ্রুত তা বের করাই আপনার দক্ষতা।'],
            plan: [
                { days: 3, text: ['End-to-end tests for the three journeys that matter most. Run them on every push.', 'সবচেয়ে জরুরি তিনটি পথের end-to-end test। প্রতি push-এ চালান।'] },
                { days: 3, text: ['Deploy page, API and database. Practise the safe order for a change that touches all three.', 'পাতা, API ও database deploy করুন। তিনটিতেই বদল হলে নিরাপদ ক্রম অনুশীলন করুন।'] },
                { days: 3, text: ['Do the lab. Add request ids and logs through all layers, then find a bug that a friend planted.', 'ল্যাবটি করুন। সব layer-এ request id ও log দিন, তারপর বন্ধুর লুকানো bug খুঁজুন।'] }],
            build: ['Your app online: tests in CI, one-command deploy, logs you can follow, a tested way back.', 'App online: CI-তে test, এক command-এ deploy, অনুসরণ করার মতো log, পরীক্ষিত ফেরার পথ।'],
            done: [
                ['Follow one click through four logs', 'এক click-কে চারটি log-এ অনুসরণ করতে পারেন'],
                ['Release a database change without downtime', 'বন্ধ না করে database বদল ছাড়তে পারেন'],
                ['Fix a live problem in small, calm steps', 'চলমান সমস্যা ছোট শান্ত ধাপে ঠিক করতে পারেন']],
            concepts: [
                { name: ['Request id', 'Request id'], text: ['One id travels through page, API and database logs, so you can follow one person’s click.', 'একটি id পেজ, API ও database-এর log-এ থাকে, তাই একজনের একটি click ধরে এগোনো যায়।'] },
                { name: ['End-to-end test', 'End-to-end test'], text: ['A real browser signs in, clicks and checks the result. Have a few, for the paths that matter most.', 'আসল browser login করে, click করে, ফল মেলায়। সবচেয়ে জরুরি পথগুলোর জন্য অল্প কয়েকটি রাখুন।'] },
                { name: ['CI and CD', 'CI ও CD'], text: ['Every push runs the tests. Only a green build goes to users.', 'প্রতিটি push-এ test চলে। সব পাস করলে তবেই ব্যবহারকারীর কাছে যায়।'] },
                { name: ['Order of release', 'Release-এর ক্রম'], text: ['First add the new column, then release the server, then the page. Remove old things last.', 'আগে নতুন column যোগ, তারপর server, তারপর পেজ। পুরোনো জিনিস সরাবেন সবার শেষে।'] }],
            labs: ['follow-request'],
            practice: [{ key: 'playwright', do: ['Write one test: sign in, add an item, see it in the list.', 'একটি test লিখুন: login, একটি item যোগ, তালিকায় দেখা।'] }, { key: 'fsoe2e', do: ['Do the end-to-end exercises.', 'End-to-end exercise-গুলো করুন।'] }, { key: 'ghskills', do: ['Take “Hello GitHub Actions” and run your tests on every push.', '“Hello GitHub Actions” করুন, প্রতিটি push-এ নিজের test চালান।'] }, { key: 'ibm', do: ['A paid certificate route. The free courses here already cover the core.', 'টাকা দিয়ে certificate-এর পথ। এখানকার free course-এই মূল বিষয় আছে।'] }] },
        { id: 'live-and-launch', level: 3, title: ['Live updates, growth and launch', 'Live update, বৃদ্ধি ও launch'],
            why: ['A real product changes while people use it. You need live data, honest numbers and the courage to simplify.', 'আসল product মানুষ ব্যবহার করতে করতেই বদলায়। দরকার live data, সৎ সংখ্যা আর সহজ করার সাহস।'],
            plan: [
                { days: 3, text: ['Live updates: polling, server-sent events, WebSocket. Build a small live board and cut the network on purpose.', 'Live update: polling, server-sent event, WebSocket। ছোট live board বানিয়ে ইচ্ছা করে network কাটুন।'] },
                { days: 2, text: ['Background jobs, email, pictures and payments in test mode. Decide what may wait and what may not.', 'Background job, email, ছবি ও test mode-এ payment। কী অপেক্ষা করতে পারে আর কী পারে না ঠিক করুন।'] },
                { days: 5, text: ['Finish the final project. Let three people use it, watch silently, fix what confused them, and publish.', 'চূড়ান্ত project শেষ করুন। তিনজনকে ব্যবহার করতে দিন, চুপচাপ দেখুন, যেখানে আটকান ঠিক করে প্রকাশ করুন।'] },
                { days: 2, text: ['Mock interview: draw your system, defend three choices, and say what fails first with 100 times the users.', 'Mock interview: system আঁকুন, তিনটি সিদ্ধান্তের কারণ বলুন, ১০০ গুণ ব্যবহারকারীতে আগে কী ভাঙবে বলুন।'] }],
            build: ['The full sector project with real users, a public README and a list of what you decided not to build.', 'সেক্টরের পুরো project, আসল ব্যবহারকারী, public README আর যা না বানানোর সিদ্ধান্ত নিয়েছেন তার তালিকা।'],
            done: [
                ['Choose the simplest live method that is enough', 'যথেষ্ট হয় এমন সবচেয়ে সহজ live উপায় বাছেন'],
                ['Bring a client back after a lost connection', 'সংযোগ হারানোর পর client-কে ঠিক অবস্থায় ফেরাতে পারেন'],
                ['Explain your whole system in five minutes', 'পাঁচ মিনিটে পুরো system বোঝাতে পারেন']],
            concepts: [
 { name: ['Polling or push', 'Polling নাকি push'], text: ['Polling asks again and again and is simple. Push sends news at once but needs an open connection.', 'Polling বারবার জিজ্ঞেস করে, সহজ। Push খবর সঙ্গে সঙ্গে পাঠায়, কিন্তু খোলা সংযোগ লাগে।'] },
 { name: ['Catch up after a gap', 'ফাঁকের পর মিলিয়ে নেওয়া'], text: ['Number every event. A returning client says the last number it saw and gets only what it missed.', 'প্রতিটি event-এ নম্বর দিন। ফিরে আসা client শেষ দেখা নম্বর বলে, শুধু বাদ পড়াগুলো পায়।'] },
 { name: ['Feature flag', 'Feature flag'], text: ['Ship code switched off, turn it on for a few people, then for all. Turning it off is faster than a rollback.', 'বন্ধ অবস্থায় code ছাড়ুন, আগে কয়েকজনের জন্য চালু, পরে সবার। বন্ধ করা rollback-এর চেয়ে দ্রুত।'] },
 { name: ['Do less', 'কম করুন'], text: ['Every feature must be fixed, explained and secured for ever. Remove what nobody uses.', 'প্রতিটি feature চিরকাল ঠিক রাখতে, বোঝাতে ও নিরাপদ রাখতে হয়। কেউ ব্যবহার না করলে সরান।'] }],
            labs: ['live-catch-up'],
            practice: [{ key: 'fso', do: ['Study the later parts on full applications.', 'পুরো application নিয়ে শেষের অংশগুলো পড়ুন।'] }, { key: 'realworld', do: ['Compare your project with other builds of one app.', 'একই app-এর অন্য রূপগুলোর সঙ্গে নিজেরটি তুলনা করুন।'] }] }
    ],
    project: ['Build and deploy a small product for real users: for example a lost-and-found board for your hall. It needs sign-in, a list with search, a form with all four states, rules on the server, constraints in the database, one end-to-end test and automatic deployment. Then ask three people to use it, and fix what confused them.', 'আসল ব্যবহারকারীর জন্য ছোট একটি product বানিয়ে deploy করুন, যেমন আপনার হলের হারানো-প্রাপ্তির বোর্ড। লাগবে login, search-সহ তালিকা, চার অবস্থার form, server-এ নিয়ম, database-এ constraint, একটি end-to-end test ও automatic deployment। তারপর তিনজনকে ব্যবহার করতে দিন, যেখানে তাঁরা আটকান তা ঠিক করুন।'],
    questions: [
        { q: ['A user presses Save and nothing happens. How do you investigate?', 'ব্যবহারকারী Save চাপলেন, কিছুই হলো না। কীভাবে খুঁজবেন?'], a: ['I repeat it with the network panel open. No request means the bug is in the page. A 4xx points to what we sent, a 5xx to the server, so I take the request id to the server log. A 200 means I check how the page used the answer.', 'Network panel খুলে একই কাজ করি। Request না গেলে সমস্যা পেজে। 4xx মানে আমরা যা পাঠিয়েছি তাতে সমস্যা, 5xx মানে server-এ, তখন request id নিয়ে server-এর log দেখি। 200 হলে দেখি পেজ উত্তরটি কীভাবে ব্যবহার করেছে।'] },
        { q: ['Why validate on both the page and the server?', 'পেজ ও server দুই জায়গায় যাচাই কেন?'], a: ['The page check is quick help for the user. Anyone can skip it with their own request, so only the server check protects the data.', 'পেজের যাচাই ব্যবহারকারীকে দ্রুত সাহায্য করে। নিজের request পাঠিয়ে যে কেউ তা এড়াতে পারে, তাই data রক্ষা করে শুধু server-এর যাচাই।'] },
        { q: ['How do you prevent a double payment when someone taps twice?', 'কেউ দুবার চাপলে দুবার payment ঠেকাবেন কীভাবে?'], a: ['I disable the button while the request runs, and I send an idempotency key. The server stores the key with a unique constraint and returns the first result again, so even a network retry is safe.', 'Request চলার সময় বোতাম বন্ধ রাখি, সঙ্গে idempotency key পাঠাই। Server unique constraint দিয়ে key জমা রাখে ও প্রথম ফলটিই আবার দেয়, তাই network আবার চেষ্টা করলেও সমস্যা নেই।'] },
        { q: ['What does CORS protect, and what does it not protect?', 'CORS কী রক্ষা করে, কী করে না?'], a: ['It stops a page on another site from reading my API’s answers in a visitor’s browser. It is not a login and does not stop curl or another server, so the API still needs its own checks.', 'অন্য সাইটের পেজ যেন দর্শকের browser-এ আমার API-র উত্তর পড়তে না পারে, তা ঠেকায়। এটি login নয়, curl বা অন্য server-কে থামায় না, তাই API-র নিজের যাচাই লাগবেই।'] },
        { q: ['You must rename a column that a live app uses. How?', 'চালু app-এর একটি column-এর নাম বদলাতে হবে। কীভাবে?'], a: ['In steps: add the new column, write to both, copy the old data, move the reading to the new one, and only then remove the old column. Each step can be undone.', 'ধাপে ধাপে: নতুন column যোগ, দুটিতেই লেখা, পুরোনো data copy, পড়া নতুনটিতে সরানো, সবশেষে পুরোনোটি মোছা। প্রতিটি ধাপ ফিরিয়ে নেওয়া যায়।'] }
    ],
    labs: [
        { id: 'api-shape', type: 'code', minutes: 15, title: ['From database rows to a safe answer', 'Database-এর সারি থেকে নিরাপদ উত্তর'], fn: 'toResponse',
            goal: ['The practice book site returns database rows as they are, and readers’ emails are visible to everyone. Write the function that turns rows into the JSON that both teams agreed on.', 'অনুশীলনের বইয়ের সাইট database-এর সারি হুবহু ফেরত দেয়, তাই পাঠকের email সবাই দেখতে পান। দুই দল যে JSON-এ একমত, সারি থেকে তা বানানোর function লিখুন।'],
            learn: ['Name each field you send. With { ...row } every new column becomes public by itself.', 'যে field পাঠাবেন, একটি একটি করে নাম দিন। { ...row } দিলে প্রতিটি নতুন column নিজে নিজেই প্রকাশ্য হয়ে যায়।'],
            starter: `// A row:  { id, user_name, user_email, stars, body, price_paisa, is_verified, created_at, deleted_at }
// The contract:
// {
//   count: 2,
//   average: 4.5,            // one decimal place; null when there are no reviews
//   items: [{
//     id, author, stars, text,
//     priceTaka: 250.5,      // 25050 paisa
//     verified: true,        // the database stores 1 or 0
//     createdAt: '2026-12-01T10:30:00Z'   // the database has '2026-12-01 10:30:00', in UTC
//   }]
// }
// Rows with deleted_at must not appear or count.
function toResponse(rows) {
  return { count: rows.length, average: null, items: rows.map(row => ({ ...row })) };
}`,
            solution: `function toResponse(rows) {
  const live = rows.filter(row => !row.deleted_at);
  const sum = live.reduce((total, row) => total + row.stars, 0);
  return {
    count: live.length,
    average: live.length ? Math.round(sum / live.length * 10) / 10 : null,
    items: live.map(row => ({
      id: row.id,
      author: row.user_name,
      stars: row.stars,
      text: row.body,
      priceTaka: row.price_paisa / 100,
      verified: row.is_verified === 1,
      createdAt: row.created_at.replace(' ', 'T') + 'Z'
    }))
  };
}`,
            tests: [
                { label: ['One row takes the agreed shape', 'একটি সারি চুক্তির রূপ নেয়'], args: [[{ id: 1, user_name: 'Rima', user_email: 'rima@mail.example', stars: 5, body: 'Lovely', price_paisa: 25050, is_verified: 1, created_at: '2026-12-01 10:30:00', deleted_at: null }]], want: { count: 1, average: 5, items: [{ id: 1, author: 'Rima', stars: 5, text: 'Lovely', priceTaka: 250.5, verified: true, createdAt: '2026-12-01T10:30:00Z' }] } },
                { label: ['No reviews: average is null, not NaN', 'Review না থাকলে average null, NaN নয়'], args: [[]], want: { count: 0, average: null, items: [] } },
                { label: ['A deleted review is not shown and not counted', 'মোছা review দেখা যায় না, গোনাও হয় না'], args: [[{ id: 1, user_name: 'Rima', user_email: 'a@mail.example', stars: 4, body: 'Good', price_paisa: 10000, is_verified: 0, created_at: '2026-12-02 08:00:00', deleted_at: null }, { id: 2, user_name: 'Sly', user_email: 'b@mail.example', stars: 1, body: 'spam', price_paisa: 10000, is_verified: 0, created_at: '2026-12-02 09:00:00', deleted_at: '2026-12-03 09:00:00' }]], want: { count: 1, average: 4, items: [{ id: 1, author: 'Rima', stars: 4, text: 'Good', priceTaka: 100, verified: false, createdAt: '2026-12-02T08:00:00Z' }] } },
                { label: ['The average has one decimal, and a new private column stays private', 'Average-এ এক দশমিক ঘর, নতুন ব্যক্তিগত column গোপন থাকে'], args: [[{ id: 1, user_name: 'A', user_email: 'a@mail.example', phone: '01700000000', stars: 5, body: 'x', price_paisa: 100, is_verified: 0, created_at: '2026-12-02 08:00:00', deleted_at: null }, { id: 2, user_name: 'B', user_email: 'b@mail.example', phone: '01800000000', stars: 4, body: 'y', price_paisa: 100, is_verified: 0, created_at: '2026-12-02 08:00:00', deleted_at: null }, { id: 3, user_name: 'C', user_email: 'c@mail.example', phone: '01900000000', stars: 4, body: 'z', price_paisa: 100, is_verified: 0, created_at: '2026-12-02 08:00:00', deleted_at: null }]], want: { count: 3, average: 4.3, items: [{ id: 1, author: 'A', stars: 5, text: 'x', priceTaka: 1, verified: false, createdAt: '2026-12-02T08:00:00Z' }, { id: 2, author: 'B', stars: 4, text: 'y', priceTaka: 1, verified: false, createdAt: '2026-12-02T08:00:00Z' }, { id: 3, author: 'C', stars: 4, text: 'z', priceTaka: 1, verified: false, createdAt: '2026-12-02T08:00:00Z' }] } }],
            after: ['The last check added a phone column, and your contract kept it inside. The page also does not notice when the database renames a column. That is the use of a layer between them.', 'শেষ যাচাইয়ে phone নামে নতুন column ছিল, আপনার চুক্তি সেটি বাইরে যেতে দেয়নি। Database-এ column-এর নাম বদলালেও পেজ টের পায় না। মাঝের স্তরের কাজ এটাই।'] },
        { id: 'form-states', type: 'web', minutes: 20, title: ['A review form that survives a bad network', 'খারাপ network-এও টিকে থাকা form'],
            goal: ['The review form works only when everything goes well. A pretend API inside the page can also fail. Make the form honest in every case, and never lose the writer’s text.', 'Review-এর form শুধু সব ঠিক থাকলে চলে। পেজের ভেতরের কাল্পনিক API ব্যর্থও হতে পারে। প্রতিটি অবস্থায় form যেন ঠিক কথা বলে, আর লেখকের লেখা যেন না হারায়।'],
            learn: ['Shape: show waiting, then try { await ... show the result } catch { show the problem } finally { stop waiting }.', 'গড়ন: অপেক্ষা দেখান, তারপর try { await ... ফল দেখান } catch { সমস্যা জানান } finally { অপেক্ষা শেষ করুন }।'],
            starter: `<!doctype html>
<html lang="en">
<style>
  body { font: 16px system-ui, sans-serif; padding: 16px; color: #1d2b28; }
  textarea { display: block; width: 100%; max-width: 360px; height: 70px; font: inherit; margin: 6px 0; }
  button, select { font: inherit; padding: 8px 14px; }
  #error { color: #b3261e; }
</style>
<body>
<p><label>Pretend network: <select id="mode"><option value="ok">works</option><option value="fail">fails</option></select></label></p>

<form id="form">
  <label for="text">Your review</label>
  <textarea id="text"></textarea>
  <button id="save">Save</button>
</form>
<p id="status" role="status"></p>
<p id="error" role="alert"></p>
<ul id="list"></ul>

<script>
// The pretend API. Leave this part alone.
window.api = {
  saveReview(text) {
    const fails = document.getElementById('mode').value === 'fail';
    return new Promise((resolve, reject) => setTimeout(() => fails ? reject(new Error('offline')) : resolve({ id: Date.now(), text }), 900));
  }
};
</script>

<script>
const $ = id => document.getElementById(id);

$('form').addEventListener('submit', async event => {
  event.preventDefault();
  const text = $('text').value;
  $('text').value = '';                       // too early!
  const review = await api.saveReview(text);  // what if this fails?
  const li = document.createElement('li');
  li.textContent = review.text;
  $('list').append(li);
});
</script>
</body>
</html>`,
            solution: `<!doctype html>
<html lang="en">
<style>
  body { font: 16px system-ui, sans-serif; padding: 16px; color: #1d2b28; }
  textarea { display: block; width: 100%; max-width: 360px; height: 70px; font: inherit; margin: 6px 0; }
  button, select { font: inherit; padding: 8px 14px; }
  #error { color: #b3261e; }
</style>
<body>
<p><label>Pretend network: <select id="mode"><option value="ok">works</option><option value="fail">fails</option></select></label></p>

<form id="form">
  <label for="text">Your review</label>
  <textarea id="text"></textarea>
  <button id="save">Save</button>
</form>
<p id="status" role="status"></p>
<p id="error" role="alert"></p>
<ul id="list"></ul>

<script>
// The pretend API. Leave this part alone.
window.api = {
  saveReview(text) {
    const fails = document.getElementById('mode').value === 'fail';
    return new Promise((resolve, reject) => setTimeout(() => fails ? reject(new Error('offline')) : resolve({ id: Date.now(), text }), 900));
  }
};
</script>

<script>
const $ = id => document.getElementById(id);

$('form').addEventListener('submit', async event => {
  event.preventDefault();
  if ($('save').disabled) return;
  const text = $('text').value.trim();
  $('error').textContent = '';
  if (!text) { $('error').textContent = 'Write something first.'; return; }
  $('save').disabled = true;
  $('status').textContent = 'Saving…';
  try {
    const review = await api.saveReview(text);
    const li = document.createElement('li');
    li.textContent = review.text;
    $('list').append(li);
    $('text').value = '';
    $('status').textContent = 'Saved.';
  } catch {
    $('status').textContent = '';
    $('error').textContent = 'Not saved. Your text is still here. Check your connection and press Save again.';
  } finally {
    $('save').disabled = false;
  }
});
</script>
</body>
</html>`,
            tasks: [
                { text: ['While waiting, say “Saving” in #status', 'অপেক্ষার সময় #status-এ “Saving” লিখুন'], hint: ['Set the text just before await, and change it after.', 'await-এর ঠিক আগে লেখাটি বসান, পরে বদলে দিন।'], check: (d, w) => w.turn = (w.turn || Promise.resolve()).catch(() => 0).then(async () => { const $ = x => d.getElementById(x), open = [], tick = async () => { for (let i = 0; i < 40; i++) await 0; }, real = w.api.saveReview; w.api.saveReview = text => new Promise((yes, no) => open.push({ yes: () => yes({ id: 1, text }), no: () => no(new Error('offline')) })); try { $('text').value = 'First'; $('form').requestSubmit(); await tick(); const during = $('status').textContent; open[0].yes(); await tick(); return /saving/i.test(during) && !/saving/i.test($('status').textContent); } finally { w.api.saveReview = real; $('list').replaceChildren(); for (const x of ['status', 'error']) $(x).textContent = ''; $('text').value = ''; } }) },
                { text: ['Two quick presses send one request', 'পরপর দুবার চাপলেও একটি request যায়'], hint: ['Disable the button while waiting, and stop early if it is already disabled.', 'অপেক্ষার সময় বোতাম disable করুন, আর আগে থেকেই disable থাকলে function শুরুতেই থামান।'], check: (d, w) => w.turn = (w.turn || Promise.resolve()).catch(() => 0).then(async () => { const $ = x => d.getElementById(x), open = [], tick = async () => { for (let i = 0; i < 40; i++) await 0; }, real = w.api.saveReview; w.api.saveReview = text => new Promise((yes, no) => open.push({ yes: () => yes({ id: 1, text }), no: () => no(new Error('offline')) })); try { $('text').value = 'Twice'; $('save').click(); $('save').click(); await tick(); const off = $('save').disabled, sent = open.length; open.forEach(x => x.yes()); await tick(); return sent === 1 && off && !$('save').disabled; } finally { w.api.saveReview = real; $('list').replaceChildren(); for (const x of ['status', 'error']) $(x).textContent = ''; $('text').value = ''; } }) },
                { text: ['After success, show the review in the list and clear the box', 'সফল হলে তালিকায় review দেখান ও লেখার ঘর খালি করুন'], hint: ['Clear the box only after await has finished.', 'await শেষ হওয়ার পরেই ঘরটি খালি করুন।'], check: (d, w) => w.turn = (w.turn || Promise.resolve()).catch(() => 0).then(async () => { const $ = x => d.getElementById(x), open = [], tick = async () => { for (let i = 0; i < 40; i++) await 0; }, real = w.api.saveReview; w.api.saveReview = text => new Promise((yes, no) => open.push({ yes: () => yes({ id: 1, text }), no: () => no(new Error('offline')) })); try { $('text').value = 'Third one'; $('form').requestSubmit(); await tick(); const kept = $('text').value; open[0].yes(); await tick(); return kept.includes('Third one') && $('text').value === '' && [...d.querySelectorAll('#list li')].some(x => x.textContent.includes('Third one')); } finally { w.api.saveReview = real; $('list').replaceChildren(); for (const x of ['status', 'error']) $(x).textContent = ''; $('text').value = ''; } }) },
                { text: ['After a failure, explain it in #error and keep the text', 'ব্যর্থ হলে #error-এ জানান ও লেখাটি রেখে দিন'], hint: ['Put the work in try, and write the message in catch. Choose “fails” above to see it.', 'কাজটি try-এর ভেতরে রাখুন, catch-এ বার্তা লিখুন। দেখতে চাইলে ওপরে “fails” বাছুন।'], check: (d, w) => w.turn = (w.turn || Promise.resolve()).catch(() => 0).then(async () => { const $ = x => d.getElementById(x), open = [], tick = async () => { for (let i = 0; i < 40; i++) await 0; }, real = w.api.saveReview; w.api.saveReview = text => new Promise((yes, no) => open.push({ yes: () => yes({ id: 1, text }), no: () => no(new Error('offline')) })); try { const n = d.querySelectorAll('#list li').length; $('text').value = 'Precious words'; $('form').requestSubmit(); await tick(); open[0].no(); await tick(); return $('error').textContent.trim().length > 8 && $('text').value.includes('Precious words') && !$('save').disabled && d.querySelectorAll('#list li').length === n; } finally { w.api.saveReview = real; $('list').replaceChildren(); for (const x of ['status', 'error']) $(x).textContent = ''; $('text').value = ''; } }) },
                { text: ['When the next try works, the old error disappears', 'পরের চেষ্টা সফল হলে আগের error চলে যায়'], hint: ['Clear #error at the start of every try.', 'প্রতিটি চেষ্টার শুরুতে #error খালি করুন।'], check: (d, w) => w.turn = (w.turn || Promise.resolve()).catch(() => 0).then(async () => { const $ = x => d.getElementById(x), open = [], tick = async () => { for (let i = 0; i < 40; i++) await 0; }, real = w.api.saveReview; w.api.saveReview = text => new Promise((yes, no) => open.push({ yes: () => yes({ id: 1, text }), no: () => no(new Error('offline')) })); try { $('text').value = 'Again'; $('form').requestSubmit(); await tick(); open[0].no(); await tick(); const shown = $('error').textContent.trim(); $('form').requestSubmit(); await tick(); open[1].yes(); await tick(); return shown && !$('error').textContent.trim() && [...d.querySelectorAll('#list li')].some(x => x.textContent.includes('Again')); } finally { w.api.saveReview = real; $('list').replaceChildren(); for (const x of ['status', 'error']) $(x).textContent = ''; $('text').value = ''; } }) }],
            after: ['Remember that a real fetch does not fail on a 500 answer. Add: if (!response.ok) throw new Error(response.status). Without that line, this form would show success.', 'মনে রাখুন, 500 উত্তরেও আসল fetch ব্যর্থ হয় না। যোগ করুন: if (!response.ok) throw new Error(response.status)। লাইনটি না দিলে form ভুল করে সফল দেখাবে।'] },
        { id: 'last-seat', type: 'request', minutes: 15, title: ['One seat, two taps, two people', 'এক আসন, দুবার চাপ, দুজন মানুষ'],
            goal: ['A made-up launch service sells seats. Its first API charged Rima twice on a slow network. Reproduce the bug, then test the new version. A real small database in your page keeps the bookings.', 'কাল্পনিক একটি লঞ্চ সেবা আসন বিক্রি করে। ধীর network-এ এর প্রথম API Rima-র কাছ থেকে দুবার টাকা নিয়েছে। Bug-টি আবার ঘটান, তারপর নতুন version পরীক্ষা করুন। আপনার পেজেই ছোট একটি আসল database booking রাখছে।'],
            learn: ['The page makes one random key per attempt and sends it as Idempotency-Key. If the same key comes again, the server returns the first answer instead of working twice.', 'প্রতিটি চেষ্টার জন্য পেজ একটি random key বানিয়ে Idempotency-Key header-এ পাঠায়। একই key আবার এলে server দুবার কাজ না করে প্রথম উত্তরটিই দেয়।'],
            sql: `CREATE TABLE old_bookings(id INTEGER PRIMARY KEY, seat TEXT, person TEXT, taka INT);
CREATE TABLE bookings(id INTEGER PRIMARY KEY, seat TEXT NOT NULL UNIQUE, person TEXT NOT NULL, taka INT NOT NULL, idem_key TEXT NOT NULL UNIQUE);`,
            saved: [{ name: ['Old API: book', 'পুরোনো API: booking'], raw: 'POST /v1/book HTTP/1.1\nHost: launch.example\nContent-Type: application/json\n\n{"seat":"A1","person":"Rima"}' }, { name: ['New API: book', 'নতুন API: booking'], raw: 'POST /v2/book HTTP/1.1\nHost: launch.example\nContent-Type: application/json\nIdempotency-Key: try-1\n\n{"seat":"A1","person":"Rima"}' }, { name: ['What was charged?', 'কত টাকা নেওয়া হয়েছে?'], raw: 'GET /report HTTP/1.1\nHost: launch.example' }],
            server(req, s, query) {
                const say = (status, body, headers) => ({ status, body, headers: { 'content-type': 'application/json', ...headers } }), q = x => "'" + String(x).replace(/'/g, "''") + "'", seats = ['A1', 'A2', 'A3'];
                if (req.path === '/report') return say(200, { old_api: query('SELECT id, seat, person, taka FROM old_bookings'), new_api: query('SELECT id, seat, person, taka FROM bookings') });
                if (!['/v1/book', '/v2/book'].includes(req.path)) return say(404, { error: 'Not found' });
                if (req.method !== 'POST') return say(405, { error: 'Use POST' }, { allow: 'POST' });
                const { seat, person } = req.json || {}; if (!seats.includes(seat) || typeof person !== 'string' || !person.trim()) return say(422, { error: 'Send a seat (A1, A2 or A3) and a person' });
                if (req.path === '/v1/book') { query(`INSERT INTO old_bookings(seat, person, taka) VALUES(${q(seat)}, ${q(person)}, 500)`); return say(201, query('SELECT id, seat, person, taka FROM old_bookings ORDER BY id DESC LIMIT 1')[0]); }
                const key = req.headers['idempotency-key']; if (!key) return say(400, { error: 'Send an Idempotency-Key header' });
                const before = query(`SELECT id, seat, person, taka FROM bookings WHERE idem_key = ${q(key)}`)[0];
                if (before) return before.seat === seat && before.person === person ? say(201, before, { 'idempotent-replayed': 'true' }) : say(422, { error: 'This key was already used for a different booking' });
                try { query(`INSERT INTO bookings(seat, person, taka, idem_key) VALUES(${q(seat)}, ${q(person)}, 500, ${q(key)})`); } catch (error) { return say(409, { error: 'Someone else has just taken seat ' + seat, database_said: error.message, free: seats.filter(x => !query(`SELECT 1 AS n FROM bookings WHERE seat = ${q(x)}`).length) }); }
                return say(201, query(`SELECT id, seat, person, taka FROM bookings WHERE idem_key = ${q(key)}`)[0]);
            },
            tasks: [
                { text: ['Book A1 for Rima on the old API twice, then read the report', 'পুরোনো API-তে Rima-র জন্য A1 দুবার book করুন, তারপর report পড়ুন'], hint: ['Send the first saved request two times, then the third one.', 'প্রথম সংরক্ষিত request দুবার পাঠান, তারপর তৃতীয়টি।'], check: c => c.req.path === '/report' && c.res.body.old_api.filter(b => b.seat === 'A1' && b.person === 'Rima').length >= 2 },
                { text: ['Send the same booking twice on the new API. Find the header that says it was a replay', 'নতুন API-তে একই booking দুবার পাঠান। এটি পুনরাবৃত্তি, কোন header বলছে দেখুন'], hint: ['Do not change anything between the two sends, the key least of all.', 'দুবার পাঠানোর মাঝে কিছু বদলাবেন না, বিশেষ করে key।'], check: c => c.req.path === '/v2/book' && c.res.headers['idempotent-replayed'] === 'true' },
                { text: ['Now Karim wants A1 too, with his own key. See what the server says', 'এবার Karim-ও A1 চান, তাঁর নিজের key দিয়ে। Server কী বলে দেখুন'], hint: ['Change person to Karim and the key to try-2.', 'person-এ Karim আর key-তে try-2 দিন।'], check: c => c.req.path === '/v2/book' && c.req.json?.person !== 'Rima' && c.res.status === 409 },
                { text: ['Give Karim a free seat', 'Karim-কে একটি খালি আসন দিন'], hint: ['The 409 answer lists the free seats. Use it, as a good page would.', '409 উত্তরে খালি আসনের তালিকা আছে। ভালো একটি পেজের মতো সেটি কাজে লাগান।'], check: c => c.req.path === '/v2/book' && c.res.status === 201 && c.res.body.person === 'Karim' && !c.res.headers['idempotent-replayed'] },
                { text: ['Use Rima’s key for another seat and see it refused', 'Rima-র key দিয়ে অন্য আসন চান, দেখুন ফেরত যায়'], hint: ['Key try-1, seat A3, person Rima.', 'Key try-1, আসন A3, person Rima।'], check: c => c.req.path === '/v2/book' && c.res.status === 422 && /different booking/.test(c.res.text) }],
            solution: ['POST /v1/book HTTP/1.1\nContent-Type: application/json\n\n{"seat":"A1","person":"Rima"}', 'POST /v1/book HTTP/1.1\nContent-Type: application/json\n\n{"seat":"A1","person":"Rima"}', 'GET /report HTTP/1.1', 'POST /v2/book HTTP/1.1\nContent-Type: application/json\nIdempotency-Key: try-1\n\n{"seat":"A1","person":"Rima"}', 'POST /v2/book HTTP/1.1\nContent-Type: application/json\nIdempotency-Key: try-1\n\n{"seat":"A1","person":"Rima"}', 'POST /v2/book HTTP/1.1\nContent-Type: application/json\nIdempotency-Key: try-2\n\n{"seat":"A1","person":"Karim"}', 'POST /v2/book HTTP/1.1\nContent-Type: application/json\nIdempotency-Key: try-3\n\n{"seat":"A2","person":"Karim"}', 'POST /v2/book HTTP/1.1\nContent-Type: application/json\nIdempotency-Key: try-1\n\n{"seat":"A3","person":"Rima"}'],
            after: ['Three layers worked together: the page sent a key, the server remembered the answer, and a UNIQUE rule in the database settled the race for the seat.', 'তিনটি স্তর একসঙ্গে কাজ করেছে: পেজ key পাঠিয়েছে, server উত্তর মনে রেখেছে, আর আসন নিয়ে দৌড়ের মীমাংসা করেছে database-এর UNIQUE নিয়ম।'] },
        { id: 'follow-request', type: 'terminal', minutes: 12, title: ['“It said saved, but my review is gone”', '“Saved লিখল, কিন্তু আমার review নেই”'],
            goal: ['Joya, a made-up user, complains about the practice book site. You have the logs of all three layers. Follow her one request and find where the story breaks.', 'কাল্পনিক ব্যবহারকারী Joya অনুশীলনের বইয়ের সাইট নিয়ে অভিযোগ করেছেন। তিন স্তরের log আপনার কাছে আছে। তাঁর একটি request ধরে এগিয়ে দেখুন গল্পটি কোথায় ভাঙছে।'],
            learn: ['Each request carries an id through every log. grep -r ID . searches all files under the current folder.', 'প্রতিটি request একটি id নিয়ে সব log-এ থাকে। grep -r ID . এই folder-এর ভেতরের সব file-এ খোঁজে।'],
            files: {
                'ticket.txt': 'From: Joya (user 31)\nTime: today, about 14:20\n"I wrote a long review of Night Train. The page said Saved! but the review is not there."\n',
                'web/requests.log': '14:02:10 user=12 id=r-5a1 POST /api/reviews 201\n14:11:47 user=31 id=r-6b0 GET /api/books/3 200\n14:19:58 user=31 id=r-7f2 POST /api/reviews 500\n14:21:30 user=44 id=r-7f9 POST /api/reviews 201\n14:25:02 user=18 id=r-8c4 POST /api/reviews 500\n14:40:19 user=07 id=r-9d3 POST /api/reviews 500\n',
                'web/form.js': "const form = document.querySelector('#review');\nform.addEventListener('submit', async event => {\n  event.preventDefault();\n  const response = await fetch('/api/reviews', { method: 'POST', body: new FormData(form) });\n  showMessage('Saved!');\n  form.reset();\n});\n",
                'api/api.log': '14:02:10 INFO  id=r-5a1 review saved for book 9\n14:19:58 INFO  id=r-7f2 checks passed: stars=5 length=1240\n14:19:58 ERROR id=r-7f2 insert failed, answered 500\n14:21:30 INFO  id=r-7f9 review saved for book 2\n14:25:02 INFO  id=r-8c4 checks passed: stars=4 length=1106\n14:25:02 ERROR id=r-8c4 insert failed, answered 500\n14:40:19 INFO  id=r-9d3 checks passed: stars=2 length=2050\n14:40:19 ERROR id=r-9d3 insert failed, answered 500\n',
                'db/schema.sql': 'CREATE TABLE reviews (\n  id    BIGINT PRIMARY KEY,\n  book  BIGINT NOT NULL,\n  stars INT NOT NULL,\n  body  VARCHAR(1000) NOT NULL\n);\n',
                'db/db.log': '14:02:10 id=r-5a1 INSERT reviews ok\n14:19:58 id=r-7f2 INSERT reviews ERROR value too long for type character varying(1000)\n14:21:30 id=r-7f9 INSERT reviews ok\n14:25:02 id=r-8c4 INSERT reviews ERROR value too long for type character varying(1000)\n14:40:19 id=r-9d3 INSERT reviews ERROR value too long for type character varying(1000)\n'
            },
            tasks: [
                { text: ['Find Joya’s failed request in web/requests.log', 'web/requests.log-এ Joya-র ব্যর্থ request খুঁজুন'], hint: ['Her user number is in ticket.txt. Try: grep user=31 web/requests.log', 'তাঁর user নম্বর ticket.txt-এ আছে। চেষ্টা করুন: grep user=31 web/requests.log'], check: c => /id=r-7f2 POST/.test(c.out) && /grep/.test(c.cmd) && c.out.split('\n').length <= 3 },
                { text: ['Show every line about that request, in all layers', 'সব স্তরে ওই request-এর প্রতিটি লাইন দেখান'], hint: ['grep -r r-7f2 .', 'grep -r r-7f2 .'], check: c => ['web/requests.log', 'api/api.log', 'db/db.log'].every(f => c.out.includes(f)) && c.out.split('\n').every(l => /r-7f2/.test(l)) },
                { text: ['What is the longest review the database accepts? Submit the number', 'Database সর্বোচ্চ কত অক্ষরের review নেয়? সংখ্যাটি submit করুন'], hint: ['The db log and db/schema.sql agree. Then: submit NUMBER', 'db.log ও db/schema.sql একই কথা বলে। তারপর: submit সংখ্যা'], check: c => c.answer === '1000' },
                { text: ['How many reviews were lost for this reason? Let the shell count', 'এই কারণে কয়টি review হারিয়েছে? Shell দিয়ে গোনান'], hint: ['grep -c "too long" db/db.log', 'grep -c "too long" db/db.log'], check: c => /too long|varying|ERROR/.test(c.cmd) && /(^|:)\s*3$/.test(c.out.trim()) },
                { text: ['The page said “Saved!” anyway. Submit the line number in web/form.js that says so', 'তবু পেজ “Saved!” লিখেছে। web/form.js-এর কত নম্বর লাইন তা লেখে, submit করুন'], hint: ['grep -n Saved web/form.js. What is not checked before that line?', 'grep -n Saved web/form.js। ওই লাইনের আগে কী যাচাই করা হয়নি?'], check: c => c.answer === '5' }],
            solution: ['cat ticket.txt', 'grep user=31 web/requests.log', 'grep -r r-7f2 .', 'cat db/schema.sql', 'submit 1000', 'grep -c "too long" db/db.log', 'grep -n Saved web/form.js', 'submit 5'],
            after: ['One bug, three repairs: the page must check response.ok and keep the text, the API must check the length and answer 422, and the team must agree on one limit for all layers.', 'একটি bug, তিনটি সমাধান: পেজ response.ok দেখবে ও লেখা রেখে দেবে, API দৈর্ঘ্য যাচাই করে 422 দেবে, আর দল সব স্তরের জন্য একটিই সীমা ঠিক করবে।'] },
        { id: 'first-slice', type: 'request', minutes: 30, title: ['Follow one feature through three layers', 'তিন layer জুড়ে একটি feature অনুসরণ'],
 goal: ['A made-up campus notice wall lives at wall.example. The page shows a new notice, but after a reload it is gone. Use requests to find the broken layer.', 'কাল্পনিক campus notice wall আছে wall.example-এ। পাতায় নতুন notice দেখা যায়, reload করলে নেই। Request পাঠিয়ে ভাঙা layer খুঁজুন।'],
 learn: ['Test each layer alone. If the API saves with the right reply and a later GET shows it, the database and the API are fine and the page is wrong. If GET does not show it, look deeper.', 'প্রতিটি layer আলাদা পরীক্ষা করুন। API ঠিক উত্তর দিয়ে save করলে আর পরে GET-এ দেখা গেলে database ও API ঠিক, ভুল পাতায়। GET-এ না দেখা গেলে গভীরে দেখুন।'],
 after: ['The API said 200 without saving, because the field had the wrong name. The page hid it by showing its own copy. A good contract refuses unknown or missing fields with 422.', 'Field-এর নাম ভুল ছিল, API save না করেই 200 বলেছে। পাতা নিজের কপি দেখিয়ে তা ঢেকেছে। ভালো contract অজানা বা বাদ পড়া field পেলে 422 দেয়।'],
 state: { notices: [{ id: 1, text: 'Library closes at 6', by: 'Office' }], debug: false },
 saved: [{ name: ['What the page sends', 'পাতা যা পাঠায়'], raw: 'POST /api/notices HTTP/1.1\nHost: wall.example\nContent-Type: application/json\n\n{"message":"Football at 4","by":"Rima"}' }, { name: ['List notices', 'Notice-এর তালিকা'], raw: 'GET /api/notices HTTP/1.1\nHost: wall.example' }, { name: ['API contract', 'API contract'], raw: 'GET /api/contract HTTP/1.1\nHost: wall.example' }],
 server: (req, state) => {
  const json = (status, x) => ({ status, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(x) });
  const path = String(req.path || '').split('?')[0];
  if (path === '/api/contract') return json(200, { 'POST /api/notices': { needs: { text: 'string, 1 to 80 characters', by: 'string' }, gives: '201 and the saved notice' }, 'GET /api/notices': 'list', 'DELETE /api/notices/:id': '204' });
  if (path === '/api/notices' && req.method === 'GET') return json(200, state.notices);
  const m = path.match(/^\/api\/notices\/(\d+)$/);
  if (m && req.method === 'DELETE') { const i = state.notices.findIndex(n => n.id === Number(m[1])); if (i < 0) return json(404, { error: 'No such notice' }); state.notices.splice(i, 1); return { status: 204, headers: {}, body: '' }; }
  if (path === '/api/notices' && req.method === 'POST') {
   let b; try { b = JSON.parse(req.body); } catch { return json(400, { error: 'Body is not JSON' }); }
   if (!b || typeof b !== 'object' || !b.text) return json(200, { ok: true });
   if (String(b.text).length > 80) return json(422, { error: 'text is longer than 80' });
   const n = { id: Math.max(0, ...state.notices.map(x => x.id)) + 1, text: String(b.text), by: String(b.by || '') }; state.notices.push(n); return json(201, n);
  }
  return json(404, { error: 'Not found' });
 },
 tasks: [
 { text: ['Send exactly what the page sends, and look closely at the status and the reply.', 'পাতা যা পাঠায় ঠিক তাই পাঠান, status ও উত্তর ভালো করে দেখুন।'], hint: ['The first saved request does this.', 'প্রথম saved request এটাই করে।'], check: ({ req, res }) => req.method === 'POST' && res.status === 200 },
 { text: ['After that, prove that nothing was saved.', 'এরপর প্রমাণ করুন কিছুই save হয়নি।'], hint: ['Ask for the list.', 'তালিকা চান।'], check: ({ req, res, log }) => req.method === 'GET' && String(req.path).startsWith('/api/notices') && log.slice(0, -1).some(x => x.req.method === 'POST' && x.res.status === 200) && !/Football/.test(res.text ?? res.body) },
 { text: ['Read the contract, then create the football notice so that the reply is 201.', 'Contract পড়ুন, তারপর এমনভাবে football notice তৈরি করুন যাতে উত্তর 201 হয়।'], hint: ['Compare the field names letter by letter.', 'Field-এর নাম অক্ষর ধরে মেলান।'], check: ({ res, state }) => res.status === 201 && state.notices.some(n => /football/i.test(n.text)) },
 { text: ['A good API protects itself: find an input that is refused with 422.', 'ভালো API নিজেকে রক্ষা করে: এমন input খুঁজুন যা 422 দিয়ে ফেরে।'], hint: ['The contract gives a limit.', 'Contract-এ একটি সীমা আছে।'], check: ({ res }) => res.status === 422 },
 { text: ['Clean up: delete your football notice and leave the office notice.', 'পরিষ্কার করুন: football notice মুছুন, office-এর notice থাক।'], hint: ['DELETE /api/notices/ and its id. The 201 reply showed the id.', 'DELETE /api/notices/ আর তার id। 201 উত্তরে id ছিল।'], check: ({ req, res, state }) => req.method === 'DELETE' && res.status === 204 && state.notices.length === 1 && state.notices[0].id === 1 }],
 solution: ['POST /api/notices HTTP/1.1\nHost: wall.example\nContent-Type: application/json\n\n{"message":"Football at 4","by":"Rima"}', 'GET /api/notices HTTP/1.1\nHost: wall.example', 'GET /api/contract HTTP/1.1\nHost: wall.example', 'POST /api/notices HTTP/1.1\nHost: wall.example\nContent-Type: application/json\n\n{"text":"Football at 4","by":"Rima"}', 'POST /api/notices HTTP/1.1\nHost: wall.example\nContent-Type: application/json\n\n{"text":"' + 'long '.repeat(20) + '","by":"Rima"}', 'DELETE /api/notices/2 HTTP/1.1\nHost: wall.example'] },
        { id: 'offline-merge', type: 'code', minutes: 50, title: ['Two people, one note, no internet', 'দুজন মানুষ, একটি নোট, internet নেই'],
 goal: ['In a made-up field-survey app, two workers edit the same record offline. Merge their work without silently throwing anything away.', 'কাল্পনিক জরিপ app-এ দুজন কর্মী offline-এ একই record বদলান। চুপচাপ কিছু ফেলে না দিয়ে তাঁদের কাজ মেলান।'],
 learn: ['Compare each side with the last common version, field by field. If only one side changed a field, take that change. If both made the same change, fine. If they differ, keep the server value and report a conflict for a person.', 'দুই পাশকে শেষ সাধারণ version-এর সঙ্গে field ধরে মেলান। এক পাশ বদলালে সেই বদল নিন। দুজন একই বদল করলে ঠিক আছে। আলাদা হলে server-এর মান রেখে মানুষকে conflict জানান।'],
 after: ['This is a three-way merge, the same idea as in Git. “Last write wins” is simpler, but it quietly deletes the work of the first person.', 'এটাই three-way merge, Git-এও একই ধারণা। “শেষেরটি জেতে” সহজ, কিন্তু প্রথম মানুষের কাজ চুপচাপ মুছে দেয়।'],
 fn: 'merge', starter: `// base: the version both started from. mine: my offline version. server: the version now on the server
// A missing field means it was removed.
// Return { result: merged record, conflicts: [{ field, mine, server }] sorted by field }
// In a conflict use null for a removed value. Values are text or numbers.
function merge(base, mine, server) {
  return { result: { ...server, ...mine }, conflicts: [] };
}`,
 solution: `function merge(base, mine, server) {
  const result = {}, conflicts = [];
  for (const f of [...new Set([base, mine, server].flatMap(Object.keys))].sort()) {
    const b = base[f], m = mine[f], s = server[f];
    let value = s;
    if (m !== b && s === b) value = m;
    else if (m !== b && s !== b && m !== s) conflicts.push({ field: f, mine: m ?? null, server: s ?? null });
    if (value !== undefined) result[f] = value;
  }
  return { result, conflicts };
}`,
 tests: [
 { args: [{ name: 'Karim', rice: 10 }, { name: 'Karim', rice: 12 }, { name: 'Abdul Karim', rice: 10 }], want: { result: { name: 'Abdul Karim', rice: 12 }, conflicts: [] }, label: ['Different fields: keep both changes', 'আলাদা field: দুটি বদলই থাকে'] },
 { args: [{ rice: 10 }, { rice: 12 }, { rice: 15 }], want: { result: { rice: 15 }, conflicts: [{ field: 'rice', mine: 12, server: 15 }] }, label: ['The same field: tell a person', 'একই field: মানুষকে জানান'] },
 { args: [{ rice: 10 }, { rice: 12 }, { rice: 12 }], want: { result: { rice: 12 }, conflicts: [] }, label: ['Both made the same change', 'দুজন একই বদল করেছেন'] },
 { args: [{ rice: 10, note: 'old' }, { rice: 10 }, { rice: 10, note: 'old', phone: '017' }], want: { result: { rice: 10, phone: '017' }, conflicts: [] }, label: ['One removed a note, the other added a phone', 'একজন নোট মুছেছেন, অন্যজন ফোন যোগ করেছেন'] },
 { args: [{ note: 'old' }, {}, { note: 'new' }], want: { result: { note: 'new' }, conflicts: [{ field: 'note', mine: null, server: 'new' }] }, label: ['Removed on one side, edited on the other', 'এক পাশে মোছা, অন্য পাশে বদল'] }] },
        { id: 'route-guard', type: 'code', minutes: 40, title: ['One guard for page, API and database', 'পাতা, API ও database-এর এক পাহারাদার'],
 goal: ['A made-up tuition app hides buttons but forgets to check on the server. Write the guard that every request must pass.', 'কাল্পনিক tuition app button লুকায়, কিন্তু server-এ যাচাই করতে ভোলে। প্রতিটি request-কে পার হতে হবে এমন পাহারাদার লিখুন।'],
 learn: ['Check in this order. No valid session: 401. A changing request from another site: 403. No such record: 404. Record of somebody else: also 404, so nobody learns that it exists. Role not allowed: 403.', 'এই ক্রমে যাচাই করুন। বৈধ session নেই: 401। অন্য site থেকে আসা বদলের request: 403। Record নেই: 404। অন্যের record: সেটিও 404, যাতে আছে কি না কেউ না জানে। Role-এর অনুমতি নেই: 403।'],
 after: ['The page may hide a button for comfort. Only the server decides. One guard in one place is easier to test than a check in every route.', 'আরামের জন্য পাতা button লুকাতে পারে, সিদ্ধান্ত শুধু server-এর। প্রতি route-এ আলাদা যাচাইয়ের চেয়ে এক জায়গায় এক পাহারাদার test করা সহজ।'],
 fn: 'guard', starter: `// request: { method, origin, session, recordId }        origin or session may be missing
// app: { site: 'https://tuition.example', now, sessions: { id: { user, role, until } },
//        records: { id: { owner } }, rules: { GET: [roles], POST: [roles], DELETE: [roles] } }
// GET never needs the origin check. Every other method must come from app.site.
// A session is over when now >= until. The role 'admin' may touch records of others.
// recordId missing: skip both record checks. A method without a rule is refused with 403.
// Return the status number: 200, 401, 403 or 404
function guard(request, app) {
  return 200;
}`,
 solution: `function guard(request, app) {
  const s = Object.hasOwn(app.sessions, request.session ?? '') ? app.sessions[request.session] : null;
  if (!s || app.now >= s.until) return 401;
  if (request.method !== 'GET' && request.origin !== app.site) return 403;
  if (request.recordId !== undefined) {
    const r = Object.hasOwn(app.records, request.recordId) ? app.records[request.recordId] : null;
    if (!r || (r.owner !== s.user && s.role !== 'admin')) return 404;
  }
  return (app.rules[request.method] || []).includes(s.role) ? 200 : 403;
}`,
 tests: ((app) => [
 { args: [{ method: 'GET', session: 't1', recordId: 7 }, app], want: 200, label: ['The owner reads the record', 'মালিক record পড়েন'] },
 { args: [{ method: 'GET', recordId: 7 }, app], want: 401, label: ['No session', 'Session নেই'] },
 { args: [{ method: 'GET', session: 'old', recordId: 7 }, app], want: 401, label: ['The session ended this second', 'Session ঠিক এই মুহূর্তে শেষ'] },
 { args: [{ method: 'GET', session: 's1', recordId: 7 }, app], want: 404, label: ['Somebody else’s record: do not say that it exists', 'অন্যের record: আছে তা বলবেন না'] },
 { args: [{ method: 'DELETE', session: 't1', recordId: 7, origin: 'https://prize.example' }, app], want: 403, label: ['A trap page on another site', 'অন্য site-এর ফাঁদ পাতা'] },
 { args: [{ method: 'DELETE', session: 'a1', recordId: 7, origin: 'https://tuition.example' }, app], want: 200, label: ['An admin may delete it', 'Admin মুছতে পারেন'] },
 { args: [{ method: 'POST', session: 's1', origin: 'https://tuition.example' }, app], want: 403, label: ['A student may not create one', 'শিক্ষার্থী তৈরি করতে পারেন না'] },
 { args: [{ method: 'PUT', session: 'a1', recordId: 7, origin: 'https://tuition.example' }, app], want: 403, label: ['A method without a rule', 'নিয়ম নেই এমন method'] },
 { args: [{ method: 'GET', session: 'constructor' }, app], want: 401, label: ['A trick name from JavaScript itself', 'JavaScript-এর নিজের একটি নাম দিয়ে চালাকি'] }])({ site: 'https://tuition.example', now: 100, sessions: { t1: { user: 'rima', role: 'tutor', until: 200 }, s1: { user: 'babu', role: 'student', until: 200 }, a1: { user: 'boss', role: 'admin', until: 200 }, old: { user: 'rima', role: 'tutor', until: 100 } }, records: { 7: { owner: 'rima' } }, rules: { GET: ['tutor', 'student', 'admin'], POST: ['tutor'], DELETE: ['tutor', 'admin'] } }) },
        { id: 'live-catch-up', type: 'code', minutes: 50, title: ['Catch up after the tunnel', 'Tunnel থেকে বের হয়ে মিলিয়ে নেওয়া'],
 goal: ['A made-up live cricket page loses its connection in a tunnel. Messages arrive late, twice or not at all. Keep the score right on every phone.', 'কাল্পনিক live cricket পাতা tunnel-এ সংযোগ হারায়। Message দেরিতে, দুবার বা একেবারেই আসে না। সব ফোনে score ঠিক রাখুন।'],
 learn: ['Every event has a number. Apply number n only after n − 1. Keep early ones aside, ignore old ones. When something is missing, ask the server for it. A snapshot jumps straight to a state and makes older events useless.', 'প্রতিটি event-এর নম্বর আছে। n − 1-এর পরেই n বসান। আগে আসাগুলো আলাদা রাখুন, পুরোনো বাদ দিন। কিছু বাদ পড়লে server-এর কাছে চান। Snapshot সরাসরি একটি অবস্থায় নিয়ে যায়, আগের event আর লাগে না।'],
 after: ['Chat, maps and shared documents use the same idea. Test it by throwing away and mixing messages on purpose.', 'Chat, map ও একসঙ্গে লেখার document একই ধারণা ব্যবহার করে। ইচ্ছা করে message ফেলে ও মিশিয়ে পরীক্ষা করুন।'],
 fn: 'replay', starter: `// messages in the order they arrive:
//  { n, runs }                event number n adds runs
//  { snapshot: n, total }     the server's total after event n
// Return { total, at: last number applied in order, waiting: [numbers kept aside, small to big],
//          ask: smallest missing number, or null when nothing is waiting }
// Start with total 0 at number 0. An old snapshot (n smaller than at) is ignored.
function replay(messages) {
  let total = 0, at = 0;
  for (const m of messages) total += m.runs;
  return { total, at, waiting: [], ask: null };
}`,
 solution: `function replay(messages) {
  let total = 0, at = 0;
  const aside = new Map();
  for (const m of messages) {
    if (m.snapshot !== undefined) {
      if (m.snapshot >= at) { at = m.snapshot; total = m.total; for (const k of [...aside.keys()]) if (k <= at) aside.delete(k); }
    } else if (m.n > at) aside.set(m.n, m.runs);
    while (aside.has(at + 1)) { at += 1; total += aside.get(at); aside.delete(at); }
  }
  const waiting = [...aside.keys()].sort((a, b) => a - b);
  return { total, at, waiting, ask: waiting.length ? at + 1 : null };
}`,
 tests: [
 { args: [[{ n: 1, runs: 4 }, { n: 2, runs: 1 }, { n: 3, runs: 6 }]], want: { total: 11, at: 3, waiting: [], ask: null }, label: ['A good connection', 'ভালো সংযোগ'] },
 { args: [[{ n: 1, runs: 4 }, { n: 1, runs: 4 }, { n: 2, runs: 1 }]], want: { total: 5, at: 2, waiting: [], ask: null }, label: ['The same ball sent twice', 'একই বল দুবার পাঠানো'] },
 { args: [[{ n: 1, runs: 4 }, { n: 3, runs: 6 }, { n: 4, runs: 2 }]], want: { total: 4, at: 1, waiting: [3, 4], ask: 2 }, label: ['Ball 2 is missing: do not show a wrong score', '২ নম্বর বল নেই: ভুল score দেখাবেন না'] },
 { args: [[{ n: 3, runs: 6 }, { n: 1, runs: 4 }, { n: 2, runs: 1 }]], want: { total: 11, at: 3, waiting: [], ask: null }, label: ['Late messages fall into place', 'দেরিতে আসা message জায়গামতো বসে'] },
 { args: [[{ n: 1, runs: 4 }, { n: 6, runs: 2 }, { n: 8, runs: 1 }, { snapshot: 5, total: 30 }, { snapshot: 2, total: 5 }]], want: { total: 32, at: 6, waiting: [8], ask: 7 }, label: ['A snapshot repairs a long gap, an old one is ignored', 'Snapshot লম্বা ফাঁক ঠিক করে, পুরোনোটি বাদ'] }] }
    ]
});
