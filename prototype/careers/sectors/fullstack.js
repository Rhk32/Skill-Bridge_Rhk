// Sector: full-stack development. The labs follow one small feature through page, API and database; all people and companies are made up.
SkillSectors.add({
    id: 'fullstack', checkedOn: '2026-12-23',
    intro: ['Own one feature from the button to the database and back. This path assumes the basics of both sides and teaches you to join them.', 'একটি বোতাম থেকে database, আবার সেখান থেকে screen, পুরো একটি feature আপনি একাই সামলাবেন। দুই দিকের শুরুটা আপনার জানা, এমন ধরে নিয়ে এখানে শেখানো হয় কীভাবে সব জোড়া দিতে হয়।'],
    jobs: ['Junior full-stack developer, MERN or Laravel developer, web engineer in a small team or start-up.', 'জুনিয়র full-stack developer, MERN বা Laravel developer, আর ছোট team বা start-up-এর web engineer।'],
    start: ['Know basic JavaScript, one small web page and simple SQL. If not, begin with the Frontend and Backend sectors.', 'JavaScript-এর শুরুটা, ছোট একটি ওয়েব পেজ বানানো আর সহজ SQL জানা থাকতে হবে। না জানলে আগে Frontend আর Backend career দেখে আসুন।'],
    university: { buet: ['CSE213 Software Engineering', 'CSE325 Information Systems Development and Management', 'CSE215 Database'], du: ['CSE 3103 Web Engineering and Technology', 'CSE 3102 Software Design and Development Project', 'CSE 2201 Database Management System'] },
    resources: {
        fso: { name: 'Full Stack Open', by: 'University of Helsinki', kind: 'course', access: 'free', url: 'https://fullstackopen.com/en/', note: ['Free, with a certificate', 'ফ্রি, certificate-ও আছে'] },
        fso2: { name: 'Part 2: getting data from the server', by: 'University of Helsinki', kind: 'course', access: 'free', url: 'https://fullstackopen.com/en/part2/getting_data_from_server/' },
        fsoe2e: { name: 'Part 5: end-to-end testing', by: 'University of Helsinki', kind: 'course', access: 'free', url: 'https://fullstackopen.com/en/part5/end_to_end_testing/' },
        cs50w: { name: 'CS50 Web Programming with Python and JavaScript', by: 'Harvard University', kind: 'course', access: 'free', url: 'https://cs50.harvard.edu/web/', note: ['Lectures and projects are free. A verified edX certificate costs money', 'Lecture আর project ফ্রি। edX-এর verified certificate নিতে টাকা লাগে'] },
        commerce: { name: 'CS50 Web project: Commerce', by: 'Harvard University', kind: 'lab', access: 'free', url: 'https://cs50.harvard.edu/web/projects/2/commerce/' },
        odin: { name: 'Full Stack JavaScript path', by: 'The Odin Project', kind: 'course', access: 'free', url: 'https://www.theodinproject.com/paths/full-stack-javascript' },
        network: { name: 'Inspect network activity', by: 'Chrome for Developers', kind: 'lab', access: 'free', url: 'https://developer.chrome.com/docs/devtools/network' },
        openapi: { name: 'Structure of an OpenAPI Description', by: 'OpenAPI Initiative', kind: 'docs', access: 'free', url: 'https://learn.openapis.org/specification/structure.html' },
        realworld: { name: 'RealWorld: one blog app, many stacks', by: 'RealWorld community', kind: 'lab', access: 'free', url: 'https://github.com/realworld-apps/realworld', note: ['A ready API specification. Build either half and use another for the rest', 'এর API specification তৈরি করাই আছে। এক দিক নিজে বানান, আর অন্য দিকটি তৈরি নিয়ে নিন'] },
        nextlearn: { name: 'Learn Next.js: build a dashboard', by: 'Vercel', kind: 'course', access: 'account', url: 'https://nextjs.org/learn/dashboard-app', note: ['Free to read. The course uses online accounts to deploy and to host the database', 'পড়া ফ্রি। তবে deploy আর database-এর জন্য online account লাগে'] },
        nextauth: { name: 'Chapter: Adding Authentication', by: 'Vercel', kind: 'course', access: 'free', url: 'https://nextjs.org/learn/dashboard-app/adding-authentication' },
        stripe: { name: 'Idempotent requests', by: 'Stripe', kind: 'docs', access: 'free', url: 'https://docs.stripe.com/api/idempotent_requests' },
        cors: { name: 'CORS guide', by: 'MDN', kind: 'docs', access: 'free', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS' },
        cookies: { name: 'Using HTTP cookies', by: 'MDN', kind: 'docs', access: 'free', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies' },
        playwright: { name: 'Writing tests', by: 'Playwright', kind: 'docs', access: 'free', url: 'https://playwright.dev/docs/writing-tests' },
        ghskills: { name: 'GitHub Skills exercises', by: 'GitHub', kind: 'lab', access: 'account', url: 'https://learn.github.com/skills' },
        ibm: { name: 'IBM Full Stack Software Developer Professional Certificate', by: 'IBM on Coursera', kind: 'cert', access: 'paid', url: 'https://www.coursera.org/professional-certificates/ibm-full-stack-cloud-developer', note: ['The certificate needs a paid Coursera subscription', 'Certificate নিতে হলে Coursera-র subscription কিনতে হয়'] }
    },
    modules: [
        { id: 'one-feature', level: 1, title: ['One feature, three layers', 'একটি feature, তিনটি layer'],
            why: ['When you can draw the whole path of a click, you know where to look when it breaks.', 'একটি click কোথা থেকে কোথায় যায়, পুরো পথটি আঁকতে পারলে কিছু ভাঙলে কোথায় খুঁজবেন তা জানা থাকে।'],
            plan: [
                { days: 3, text: ['Refresh JavaScript, HTML forms and SQL with one tiny app: a page, a server and a table, no framework.', 'Framework ছাড়া ছোট একটি অ্যাপ বানিয়ে JavaScript, HTML form আর SQL ঝালিয়ে নিন। তাতে থাকবে একটি পেজ, একটি server আর একটি table।'] },
                { days: 2, text: ['Do the lab. Then open the network panel on three real sites and draw what happens after one click.', 'ল্যাবটি করুন। তারপর তিনটি আসল সাইটে network panel খুলুন, আর এক click-এর পর কী কী হয় এঁকে ফেলুন।'] },
                { days: 2, text: ['Cut a big idea into five thin slices that each work from page to database. Build the first one in a day.', 'একটি বড় আইডিয়া পাঁচটি ছোট অংশে ভাগ করুন। প্রতিটি অংশ যেন পেজ থেকে database পর্যন্ত চলে। প্রথমটি এক দিনেই বানিয়ে ফেলুন।'] }],
            build: ['A one-feature app, a wall of notes, that keeps its data after a restart. Use no template.', 'এক feature-এর একটি অ্যাপ: নোট লেখার দেয়াল। Restart করলেও নোটগুলো থাকে, আর কোনো template ছাড়া বানানো।'],
            done: [
                ['Point to the layer that is broken', 'কোন layer-এ সমস্যা, দেখাতে পারেন'],
                ['Read a request and its reply in the network panel', 'Network panel-এ request আর উত্তর পড়তে পারেন'],
                ['Slice a feature so that something works every day', 'Feature এমনভাবে ভাগ করেন, যাতে প্রতিদিনই কিছু একটা চলে']],
            concepts: [
                { name: ['Page, API, database', 'পেজ, API আর database'], text: ['The page talks to people, the API makes decisions, the database remembers. Each speaks only to its neighbour.', 'পেজ মানুষের সঙ্গে কথা বলে, API ঠিক করে কী হবে, আর database মনে রাখে। প্রত্যেকে কথা বলে শুধু তার পাশের layer-এর সঙ্গে।'] },
                { name: ['Thin slice', 'পাতলা একটি টুকরো'], text: ['Build one tiny feature through all layers first. Then make it wider.', 'আগে খুব ছোট একটি feature বানান, যা সব layer পার হয়। সেটি শেষ হলে তবেই বড় করুন।'] },
                { name: ['Network panel', 'Network panel'], text: ['The browser shows every request it sends. It tells you which side of the line a bug is on.', 'Browser যত request পাঠায়, সব এখানে দেখা যায়। তা দেখে বোঝা যায় bug কোন দিকে।'] }],
            labs: ['first-slice'],
            practice: [{ key: 'fso', do: ['Do part 0. You draw the requests of a small notes app yourself.', 'Part 0 করুন। ছোট একটি notes অ্যাপ কী কী request পাঠায়, তা নিজে আঁকবেন।'] }, { key: 'network', do: ['Follow the tutorial in Chrome, then record a site you use every day.', 'Chrome-এ tutorial-টি করুন, তারপর প্রতিদিন ব্যবহার করেন এমন একটি সাইট এভাবে দেখুন।'] }, { key: 'cs50w', do: ['Watch the lectures on SQL and on user interfaces.', 'SQL আর user interface-এর lecture-গুলো দেখুন।'] }] },
        { id: 'contract', level: 1, title: ['Agree on the contract', 'আগে ঠিক করুন কে কী পাঠাবে'],
            why: ['If page and server agree on the exact JSON, both can be built at the same time, even by two people.', 'পেজ আর server একে অন্যকে ঠিক কেমন JSON পাঠাবে, তা আগে ঠিক থাকলে দুজন একই সময়ে দুই দিক বানাতে পারেন।'],
            plan: [
                { days: 3, text: ['Write an OpenAPI file for five routes before any code. Let a mock server answer from it.', 'Code লেখার আগে পাঁচটি route-এর একটি OpenAPI file লিখুন। তারপর একটি mock server সেই file দেখে উত্তর দিক।'] },
                { days: 3, text: ['Do the lab. Design tables and the replies separately. Handle money in whole poisha and time in UTC.', 'ল্যাবটি করুন। Table আর উত্তর আলাদা করে design করুন। টাকা রাখুন পয়সায়, পুরো সংখ্যা হিসেবে, আর সময় রাখুন UTC-তে।'] },
                { days: 3, text: ['Learn TypeScript well enough to share one set of types between page and server. Change a field without breaking the old page.', 'পেজ আর server-এ একই type ব্যবহার করতে যতটুকু TypeScript লাগে, ততটুকু শিখুন। তারপর পুরোনো পেজ না ভেঙে একটি field বদলান।'] }],
            build: ['A contract for your project with examples for success and every error, checked by a tool.', 'আপনার project-এর contract। কাজ হলে কী আসবে আর কোন error-এ কী আসবে, সব উদাহরণ আছে, আর একটি tool দিয়ে যাচাই করা।'],
            done: [
                ['Agree on an API in 30 minutes with a partner', 'সঙ্গীর সঙ্গে বসে ৩০ মিনিটে একটি API ঠিক করে ফেলতে পারেন'],
                ['Keep a password hash out of every reply', 'কোনো উত্তরের সঙ্গে password hash বাইরে যেতে দেন না'],
                ['Add a field safely, remove one slowly', 'Field যোগ করেন নিরাপদে, আর সরান ধীরে ধীরে']],
            concepts: [
                { name: ['API contract', 'API contract'], text: ['Path, fields, types and errors, written before the code. OpenAPI is a common format for it.', 'Path, field, type আর error কেমন হবে, তা code লেখার আগেই লিখে রাখা। OpenAPI দিয়ে এটি লেখা খুব চালু একটি উপায়।'] },
                { name: ['Row is not response', 'Table-এর সারি আর উত্তর এক জিনিস নয়'], text: ['A database row holds private and technical columns. Choose what leaves the server.', 'Database-এর সারিতে ব্যক্তিগত তথ্যও থাকে, আবার শুধু system-এর কাজের column-ও থাকে। Server থেকে কোনটি বাইরে যাবে, তা আপনি ঠিক করবেন।'] },
                { name: ['Dates and money', 'তারিখ আর টাকা'], text: ['Send dates in ISO form with a time zone. Store money as whole numbers, such as paisa, to avoid rounding errors.', 'তারিখ পাঠান ISO format-এ, সঙ্গে time zone দিন। টাকা রাখুন পুরো সংখ্যায়, যেমন পয়সায়, যাতে হিসাবে গরমিল না হয়।'] },
                { name: ['Changing safely', 'কিছু না ভেঙে বদলানো'], text: ['Adding a field is usually safe. Renaming or removing one breaks an app that is already installed.', 'নতুন field যোগ করলে সাধারণত সমস্যা হয় না। কিন্তু নাম বদলালে বা সরিয়ে দিলে আগে install করা অ্যাপগুলো ভেঙে যায়।'] }],
            labs: ['api-shape'],
            practice: [{ key: 'openapi', do: ['Write a description for three paths of your own app.', 'নিজের অ্যাপের তিনটি path এভাবে লিখে ফেলুন।'] }, { key: 'realworld', do: ['Read its API specification and find every place where the page depends on a field.', 'এর API specification পড়ুন, আর খুঁজে দেখুন পেজের কোন কোন field লাগে।'] }] },
        { id: 'connect', level: 2, title: ['Connect the page to the API', 'পেজ আর API জোড়া দিন'],
            why: ['Requests are slow, fail, and arrive twice. A page that ignores this loses people’s work.', 'Request ধীর হতে পারে, আটকে যেতে পারে, দুবারও যেতে পারে। পেজে এসব সামলানো না থাকলে মানুষের লেখা হারিয়ে যায়।'],
            plan: [
                { days: 3, text: ['Do the lab. Build list, details and form pages that show loading, empty, error and success.', 'ল্যাবটি করুন। তারপর তালিকা, বিস্তারিত আর form, তিনটি পেজ বানান। প্রতিটিতে loading, ফাঁকা, error আর সফল অবস্থা রাখুন।'] },
                { days: 4, text: ['Learn one full-stack framework from its own course: routing, server rendering, forms, caching.', 'একটি full-stack framework তার নিজের কোর্স থেকে শিখুন: routing, server rendering, form আর caching।'] },
                { days: 4, text: ['Search, filters and pages kept in the address. Cancel old requests. Upload a picture with size and type checks.', 'Search আর filter-এর মান পেজের address-এ রাখুন। পুরোনো request বাতিল করুন। ছবি upload-এর আগে আকার আর ধরন যাচাই করুন।'] }],
            build: ['Your app with search, filter, details, create and edit, usable on a slow phone.', 'এমন একটি অ্যাপ, যা ধীর ফোনেও চলে। তাতে search, filter, বিস্তারিত পেজ, নতুন যোগ করা আর বদলানো আছে।'],
            done: [
                ['Show the right state for each kind of failure', 'যেভাবেই আটকাক, পেজে ঠিক অবস্থাটি দেখাতে পারেন'],
                ['Decide what runs on the server and what in the browser', 'কোনটি server-এ চলবে আর কোনটি browser-এ, ঠিক করতে পারেন'],
                ['Never lose what a person typed', 'মানুষ যা লিখেছেন, তা কখনো হারিয়ে যেতে দেন না']],
            concepts: [
                { name: ['Four states', 'চারটি অবস্থা'], text: ['Every request needs a design for: waiting, loaded, empty and failed.', 'প্রতিটি request-এর জন্য চারটি অবস্থা ভাবুন: অপেক্ষা চলছে, এসে গেছে, ফাঁকা, আর কাজ হয়নি।'] },
                { name: ['fetch does not fail on 500', '500 এলেও fetch error দেয় না'], text: ['fetch rejects only when the network fails. Check response.ok yourself.', 'fetch reject করে শুধু network-এ সমস্যা হলে। বাকি সময় response.ok নিজে দেখতে হয়।'] },
                { name: ['Keep the input', 'লেখা রেখে দিন'], text: ['After a failure, leave the text in the form and offer another try.', 'কাজ না হলে form-এর লেখা যেমন আছে রেখে দিন, আর আবার চেষ্টা করার সুযোগ দিন।'] },
                { name: ['Where to render', 'কোথায় render হবে'], text: ['A framework such as Next.js can build the page on the server. Then the first view comes with its data.', 'Next.js-এর মতো framework পেজটি server-এই বানিয়ে দিতে পারে। তখন প্রথমবার খুললেই data দেখা যায়।'] }],
            labs: ['form-states'],
            practice: [{ key: 'fso2', do: ['Connect a React page to a small server.', 'একটি React পেজকে ছোট একটি server-এর সঙ্গে জুড়ুন।'] }, { key: 'nextlearn', do: ['Build the dashboard. Pay attention to the streaming and error chapters.', 'Dashboard-টি বানান। Streaming আর error-এর অধ্যায়ে বেশি সময় দিন।'] }, { key: 'odin', do: ['Use the React and NodeJS projects together.', 'React আর NodeJS-এর project-গুলো একসঙ্গে মিলিয়ে করুন।'] }] },
        { id: 'consistency', level: 2, title: ['Two clicks, two people, one truth', 'দুটি click, দুজন মানুষ, কিন্তু হিসাব একটিই'],
            why: ['A user who pays twice, or two people with the same seat, are problems that no single layer can solve alone.', 'একজন দুবার টাকা দিয়ে ফেললেন, বা একই আসন দুজন পেলেন। এমন সমস্যা কোনো একটি layer একা মেটাতে পারে না।'],
            plan: [
                { days: 3, text: ['Do the lab. Then try to sell your last seat twice with a script that sends 50 requests at once.', 'ল্যাবটি করুন। তারপর একটি script দিয়ে একসঙ্গে ৫০টি request পাঠিয়ে শেষ আসনটি দুবার বেচার চেষ্টা করুন।'] },
                { days: 3, text: ['Add idempotency keys to every action that costs something. Test a double click, a timeout and a page reload.', 'যেসব কাজে টাকা বা অন্য কিছু খরচ হয়, সেখানে idempotency key দিন। Double click, timeout আর reload করে দেখুন কী হয়।'] },
                { days: 3, text: ['Do the offline-merge lab. Then add version numbers and a friendly message when two people edit one item.', 'Offline merge-এর ল্যাবটি করুন। তারপর version number যোগ করুন, আর দুজন একই জিনিস বদলালে ভদ্র একটি বার্তা দেখান।'] }],
            build: ['A stress test for your app and a page that explains three races you found and fixed.', 'আপনার অ্যাপের stress test। সঙ্গে তিনটি race, যেগুলো আপনি খুঁজে পেয়ে ঠিক করেছেন, আর কীভাবে করেছেন তার বর্ণনা।'],
            done: [
                ['Make a double click harmless', 'কেউ double click করলেও যেন ক্ষতি না হয়, তা করতে পারেন'],
                ['Choose between lock, version and constraint', 'Lock, version আর constraint-এর মধ্যে কোনটি লাগবে, বেছে নিতে পারেন'],
                ['Undo an optimistic update when the server says no', 'Server না করে দিলে optimistic update ফিরিয়ে নিতে পারেন']],
            concepts: [
                { name: ['Idempotency key', 'Idempotency key'], text: ['The page makes one random key for each attempt to pay. The server does the work once per key and repeats the same answer.', 'প্রতিবার payment-এর সময় পেজ একটি random key বানায়। একই key-র কাজ server একবারই করে, পরে আবার এলে আগের উত্তরটিই দেয়।'] },
                { name: ['Conflict', 'Conflict'], text: ['When someone else was faster, answer 409, and let the page offer another choice.', 'অন্য কেউ আগে নিয়ে নিলে 409 দিন, আর পেজে দেখান তার বদলে কী কী নেওয়া যায়।'] },
                { name: ['Optimistic update', 'Optimistic update'], text: ['Show the result at once and undo it if the server refuses. Good for a like, bad for a payment.', 'ফল সঙ্গে সঙ্গে দেখিয়ে দিন, আর server না করলে ফিরিয়ে নিন। Like-এর জন্য এটি ভালো, payment-এর জন্য নয়।'] }],
            labs: ['last-seat', 'offline-merge'],
            practice: [{ key: 'stripe', do: ['See how a real payment API uses idempotency keys.', 'আসল একটি payment API কীভাবে idempotency key ব্যবহার করে, দেখুন।'] }, { key: 'commerce', do: ['Build this auction site. Think about two bids at the same moment.', 'নিলামের এই সাইটটি বানান। একই মুহূর্তে দুজন দর দিলে কী হবে, ভেবে দেখুন।'] }] },
        { id: 'login-across', level: 2, title: ['Login and rules across the layers', 'Login আর নিয়ম, সব layer জুড়ে'],
            why: ['Putting a rule in the wrong layer is how good-looking apps get broken into.', 'নিয়মটি ভুল layer-এ থাকলে সুন্দর একটি অ্যাপও সহজেই ভেঙে ঢোকা যায়।'],
            plan: [
                { days: 3, text: ['Sign-up, login and logout with HttpOnly cookies. Draw what the browser sends to each address.', 'HttpOnly cookie দিয়ে sign-up, login আর logout বানান। Browser কোন address-এ কী পাঠায়, এঁকে দেখুন।'] },
                { days: 3, text: ['Do the lab. Write a table of every route by role and test each refusal automatically.', 'ল্যাবটি করুন। কোন role কোন route-এ যেতে পারবে তার একটি টেবিল লিখুন। যেখানে যাওয়া নিষেধ, তার প্রতিটির জন্য automatic test লিখুন।'] },
                { days: 3, text: ['CORS, CSRF, XSS, secrets: attack your own app in ten ways and close each hole.', 'CORS, CSRF, XSS আর secret নিয়ে শিখুন। তারপর নিজের অ্যাপে দশভাবে আক্রমণ করুন, আর প্রতিটি ফাঁক বন্ধ করুন।'] }],
            build: ['Accounts and roles in your app, with a security page listing ten attacks and their results.', 'অ্যাপে account আর role আছে। সঙ্গে একটি নিরাপত্তার পেজ, যাতে লেখা আছে দশটি আক্রমণ আর তাদের ফল।'],
            done: [
                ['Prove that hiding a button protects nothing', 'বোতাম লুকিয়ে রাখলে যে কিছুই নিরাপদ হয় না, তা দেখাতে পারেন'],
                ['Explain CORS in three sentences', 'তিন বাক্যে CORS বুঝিয়ে বলতে পারেন'],
                ['Keep every secret on the server', 'সব secret শুধু server-এই রাখেন']],
            concepts: [
                { name: ['Page helps, server decides', 'পেজ সাহায্য করে, আর server ঠিক করে কী হবে'], text: ['A check in the page is a kindness. A check on the server is protection.', 'পেজের যাচাই ব্যবহারকারীর সুবিধার জন্য। Server-এর যাচাই নিরাপত্তার জন্য।'] },
                { name: ['HttpOnly cookies', 'HttpOnly cookie'], text: ['JavaScript cannot read them, so a script injected into the page cannot steal the session cookie.', 'JavaScript এগুলো পড়তে পারে না। তাই পেজে কোনো ক্ষতিকর script ঢুকলেও session cookie চুরি করতে পারে না।'] },
                { name: ['CORS', 'CORS'], text: ['The server names the websites whose pages may read its answers. The browser enforces it. curl ignores it.', 'কোন সাইটের পেজ উত্তরটি পড়তে পারবে, server তা বলে দেয়, আর browser তা মেনে চলে। curl কিন্তু মানে না।'] },
                { name: ['Secrets', 'গোপন key'], text: ['Everything sent to the browser is public, including the values in your built JavaScript.', 'Browser-এ যা-ই পাঠান, সবাই দেখতে পারেন। Build করা JavaScript-এর ভেতরের মানও।'] }],
            labs: ['route-guard'],
            practice: [{ key: 'cookies', do: ['Read about Secure, HttpOnly and SameSite.', 'Secure, HttpOnly আর SameSite নিয়ে পড়ুন।'] }, { key: 'cors', do: ['Read the simple request and the preflight example, then cause a CORS error on purpose.', 'Simple request আর preflight-এর উদাহরণ পড়ুন, তারপর ইচ্ছা করে একটি CORS error ঘটিয়ে দেখুন।'] }, { key: 'nextauth', do: ['Add login to an app that already works.', 'চলছে এমন একটি অ্যাপে login যোগ করুন।'] }] },
        { id: 'ship-and-trace', level: 3, title: ['Ship it and find the broken layer', 'Release দিন, আর সমস্যা কোন layer-এ খুঁজে বের করুন'],
            why: ['Users report “it does not work”. Your value is in finding out which layer, and fast.', 'একজন ব্যবহারকারী বললেন “কাজ করছে না”। সমস্যাটি কোন layer-এ, তা তাড়াতাড়ি বের করতে পারাই আপনার দক্ষতা।'],
            plan: [
                { days: 3, text: ['End-to-end tests for the three journeys that matter most. Run them on every push.', 'সবচেয়ে জরুরি তিনটি কাজের জন্য end-to-end test লিখুন। প্রতিবার push করলে যেন চলে।'] },
                { days: 3, text: ['Deploy page, API and database. Practise the safe order for a change that touches all three.', 'পেজ, API আর database deploy করুন। তিনটিতেই কিছু বদলালে কোনটি আগে আর কোনটি পরে দিতে হয়, অনুশীলন করুন।'] },
                { days: 3, text: ['Do the lab. Add request ids and logs through all layers, then find a bug that a friend planted.', 'ল্যাবটি করুন। সব layer-এ request id আর log যোগ করুন, তারপর একজন বন্ধুর লুকিয়ে রাখা bug খুঁজে বের করুন।'] }],
            build: ['Your app online: tests in CI, one-command deploy, logs you can follow, a tested way back.', 'অ্যাপ online-এ চলছে: CI-তে test চলে, এক command-এ deploy হয়, log ধরে এগোনো যায়, আর আগের version-এ ফেরার উপায় আপনি চালিয়ে দেখেছেন।'],
            done: [
                ['Follow one click through four logs', 'একটি click-কে চারটি log-এ খুঁজে পেতে পারেন'],
                ['Release a database change without downtime', 'সাইট বন্ধ না করেই database বদলাতে পারেন'],
                ['Fix a live problem in small, calm steps', 'সবাই ব্যবহার করছেন এমন সময়ে সমস্যা হলে মাথা ঠান্ডা রেখে ছোট ছোট ধাপে ঠিক করতে পারেন']],
            concepts: [
                { name: ['Request id', 'Request id'], text: ['One id travels through page, API and database logs, so you can follow one person’s click.', 'একই id পেজ, API আর database-এর log-এ থাকে। তাই একজন মানুষের একটি click কোথায় কোথায় গেল, দেখা যায়।'] },
                { name: ['End-to-end test', 'End-to-end test'], text: ['A real browser signs in, clicks and checks the result. Have a few, for the paths that matter most.', 'এই test আসল browser খুলে login করে, click করে, আর ফল মিলিয়ে দেখে। শুধু সবচেয়ে জরুরি কাজগুলোর জন্য কয়েকটি রাখুন।'] },
                { name: ['CI and CD', 'CI আর CD'], text: ['Every push runs the tests. Only a green build goes to users.', 'প্রতিবার push করলে test চলে। সব test পাস করলে তবেই নতুন version ব্যবহারকারীর কাছে যায়।'] },
                { name: ['Order of release', 'কোনটির পরে কোনটি release হবে'], text: ['First add the new column, then release the server, then the page. Remove old things last.', 'আগে নতুন column যোগ করুন, তারপর server দিন, তারপর পেজ। পুরোনো জিনিস সরাবেন সবার শেষে।'] }],
            labs: ['follow-request'],
            practice: [{ key: 'playwright', do: ['Write one test: sign in, add an item, see it in the list.', 'একটি test লিখুন: login করে, একটি জিনিস যোগ করে, আর তালিকায় সেটি দেখে।'] }, { key: 'fsoe2e', do: ['Do the end-to-end exercises.', 'End-to-end test-এর exercise-গুলো করুন।'] }, { key: 'ghskills', do: ['Take “Hello GitHub Actions” and run your tests on every push.', '“Hello GitHub Actions” করুন, আর প্রতিবার push করলে যেন নিজের test চলে।'] }, { key: 'ibm', do: ['A paid certificate route. The free courses here already cover the core.', 'টাকা দিয়ে certificate নেওয়ার পথ। মূল বিষয়গুলো এখানকার ফ্রি course-এই আছে।'] }] },
        { id: 'live-and-launch', level: 3, title: ['Live updates, growth and launch', 'Live update, বড় হওয়া আর launch'],
            why: ['A real product changes while people use it. You need live data, honest numbers and the courage to simplify.', 'মানুষ ব্যবহার করতে করতেই আসল product বদলায়। তাই লাগে live data, সত্যি সংখ্যা, আর জিনিস সহজ করে ফেলার সাহস।'],
            plan: [
                { days: 3, text: ['Live updates: polling, server-sent events, WebSocket. Build a small live board and cut the network on purpose.', 'Live update-এর তিন উপায় শিখুন: polling, server-sent event আর WebSocket। ছোট একটি live board বানান, তারপর ইচ্ছা করে network কেটে দেখুন।'] },
                { days: 2, text: ['Background jobs, email, pictures and payments in test mode. Decide what may wait and what may not.', 'Background job, email, ছবি আর test mode-এ payment যোগ করুন। কোন কাজ পরে করলেও চলে আর কোনটি নয়, ঠিক করুন।'] },
                { days: 5, text: ['Finish the final project. Let three people use it, watch silently, fix what confused them, and publish.', 'শেষ project-টি শেষ করুন। তিনজনকে ব্যবহার করতে দিন, চুপচাপ দেখুন, আর যেখানে তাঁরা আটকান সেটি ঠিক করে প্রকাশ করুন।'] },
                { days: 2, text: ['Mock interview: draw your system, defend three choices, and say what fails first with 100 times the users.', 'Mock interview দিন: system-টি আঁকুন, তিনটি সিদ্ধান্ত কেন নিয়েছেন বলুন, আর ব্যবহারকারী ১০০ গুণ হলে আগে কোনটি ভাঙবে তা বলুন।'] }],
            build: ['The full sector project with real users, a public README and a list of what you decided not to build.', 'এই career-এর পুরো project। সত্যিকারের মানুষ ব্যবহার করছেন, public README আছে, আর কোন কোন জিনিস ইচ্ছা করেই বানাননি তার একটি তালিকাও আছে।'],
            done: [
                ['Choose the simplest live method that is enough', 'Live দেখানোর সবচেয়ে সহজ যে উপায়ে কাজ চলে, সেটিই বেছে নেন'],
                ['Bring a client back after a lost connection', 'Connection কেটে যাওয়ার পর client-কে আবার ঠিক অবস্থায় আনতে পারেন'],
                ['Explain your whole system in five minutes', 'পাঁচ মিনিটে পুরো system বুঝিয়ে বলতে পারেন']],
            concepts: [
 { name: ['Polling or push', 'Polling, নাকি push?'], text: ['Polling asks again and again and is simple. Push sends news at once but needs an open connection.', 'Polling বারবার জিজ্ঞেস করে, তাই এটি সহজ। Push খবর সঙ্গে সঙ্গে পাঠায়, কিন্তু connection খোলা রাখতে হয়।'] },
 { name: ['Catch up after a gap', 'মাঝে কিছু বাদ পড়লে মিলিয়ে নেওয়া'], text: ['Number every event. A returning client says the last number it saw and gets only what it missed.', 'প্রতিটি event-এ একটি নম্বর দিন। Client ফিরে এসে বলে শেষ কোন নম্বরটি দেখেছে, আর শুধু বাদ পড়াগুলো পায়।'] },
 { name: ['Feature flag', 'Feature flag'], text: ['Ship code switched off, turn it on for a few people, then for all. Turning it off is faster than a rollback.', 'নতুন code বন্ধ অবস্থায় release করুন, তারপর কয়েকজনের জন্য চালু করুন, শেষে সবার জন্য। আগের version-এ ফেরার চেয়ে এটি বন্ধ করা দ্রুত।'] },
 { name: ['Do less', 'কম বানান'], text: ['Every feature must be fixed, explained and secured for ever. Remove what nobody uses.', 'প্রতিটি feature সারা জীবন ঠিক রাখতে হয়, বোঝাতে হয় আর নিরাপদ রাখতে হয়। কেউ ব্যবহার না করলে সরিয়ে দিন।'] }],
            labs: ['live-catch-up'],
            practice: [{ key: 'fso', do: ['Study the later parts on full applications.', 'পুরো একটি অ্যাপ নিয়ে শেষের অংশগুলো পড়ুন।'] }, { key: 'realworld', do: ['Compare your project with other builds of one app.', 'একই অ্যাপ অন্যরা কীভাবে বানিয়েছেন, নিজেরটির সঙ্গে মিলিয়ে দেখুন।'] }] }
    ],
    project: ['Build and deploy a small product for real users: for example a lost-and-found board for your hall. It needs sign-in, a list with search, a form with all four states, rules on the server, constraints in the database, one end-to-end test and automatic deployment. Then ask three people to use it, and fix what confused them.', 'সত্যিকারের ব্যবহারকারীর জন্য ছোট একটি product বানিয়ে deploy করুন, যেমন আপনার হলের হারানো জিনিসের বোর্ড। লাগবে login, search-সহ তালিকা, চার অবস্থার form, server-এ নিয়ম, database-এ constraint, একটি end-to-end test আর automatic deployment। তারপর তিনজনকে ব্যবহার করতে দিন, আর যেখানে তাঁরা আটকান সেটি ঠিক করুন।'],
    questions: [
        { q: ['A user presses Save and nothing happens. How do you investigate?', 'ব্যবহারকারী Save চাপলেন, কিন্তু কিছুই হলো না। কারণ কীভাবে খুঁজবেন?'], a: ['I repeat it with the network panel open. No request means the bug is in the page. A 4xx points to what we sent, a 5xx to the server, so I take the request id to the server log. A 200 means I check how the page used the answer.', 'Network panel খুলে একই কাজ আবার করি। Request-ই না গেলে সমস্যা পেজে। 4xx এলে আমরা যা পাঠিয়েছি তাতে সমস্যা। 5xx এলে সমস্যা server-এ, তখন request id নিয়ে server-এর log দেখি। 200 এলে দেখি পেজ সেই উত্তর নিয়ে কী করেছে।'] },
        { q: ['Why validate on both the page and the server?', 'পেজ আর server, দুই জায়গাতেই যাচাই করতে হয় কেন?'], a: ['The page check is quick help for the user. Anyone can skip it with their own request, so only the server check protects the data.', 'পেজের যাচাই ব্যবহারকারীকে তাড়াতাড়ি ভুল ধরিয়ে দেয়। কিন্তু যে কেউ নিজে request পাঠিয়ে তা এড়াতে পারেন। তাই data রক্ষা করে শুধু server-এর যাচাই।'] },
        { q: ['How do you prevent a double payment when someone taps twice?', 'কেউ দুবার চাপ দিলে যেন দুবার payment না হয়, তার জন্য কী করবেন?'], a: ['I disable the button while the request runs, and I send an idempotency key. The server stores the key with a unique constraint and returns the first result again, so even a network retry is safe.', 'Request চলার সময় বোতাম বন্ধ রাখি, আর সঙ্গে idempotency key পাঠাই। Server একটি unique constraint দিয়ে key-টি জমা রাখে, আর একই key আবার এলে প্রথম ফলটিই দেয়। তাই network থেকে request আবার গেলেও সমস্যা হয় না।'] },
        { q: ['What does CORS protect, and what does it not protect?', 'CORS কী আটকায়, আর কী আটকায় না?'], a: ['It stops a page on another site from reading my API’s answers in a visitor’s browser. It is not a login and does not stop curl or another server, so the API still needs its own checks.', 'অন্য সাইটের পেজ যেন দর্শকের browser থেকে আমার API-র উত্তর পড়তে না পারে, CORS সেটি আটকায়। তবে এটি login নয়, আর curl বা অন্য server-কেও থামায় না। তাই API-র নিজের যাচাই লাগবেই।'] },
        { q: ['You must rename a column that a live app uses. How?', 'সবাই ব্যবহার করছেন এমন একটি অ্যাপে column-এর নাম বদলাতে হবে। কীভাবে করবেন?'], a: ['In steps: add the new column, write to both, copy the old data, move the reading to the new one, and only then remove the old column. Each step can be undone.', 'ধাপে ধাপে করি। আগে নতুন column যোগ করি, তারপর দুটিতেই লিখি, তারপর পুরোনো data কপি করি। এরপর নতুনটি থেকে পড়া শুরু করি, আর সবশেষে পুরোনোটি মুছি। যেকোনো ধাপ থেকে আগের অবস্থায় ফেরা যায়।'] }
    ],
    labs: [
        { id: 'api-shape', type: 'code', minutes: 15, title: ['From database rows to a safe answer', 'Database-এর সারি থেকে নিরাপদ উত্তর বানান'], fn: 'toResponse',
            goal: ['The practice book site returns database rows as they are, and readers’ emails are visible to everyone. Write the function that turns rows into the JSON that both teams agreed on.', 'অনুশীলনের একটি বইয়ের সাইট database-এর সারি যেমন আছে তেমনই পাঠিয়ে দেয়, তাই সবাই পাঠকদের email দেখতে পান। দুই team মিলে ঠিক করেছে কেমন JSON যাবে। সারি থেকে সেই JSON বানানোর function লিখুন।'],
            learn: ['Name each field you send. With { ...row } every new column becomes public by itself.', 'যে field-গুলো পাঠাবেন, একটি একটি করে নাম লিখুন। { ...row } দিলে নতুন কোনো column যোগ হলেই তা নিজে নিজে সবার সামনে চলে আসে।'],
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
                { label: ['One row takes the agreed shape', 'একটি সারি contract অনুযায়ী সাজানো হয়'], args: [[{ id: 1, user_name: 'Rima', user_email: 'rima@mail.example', stars: 5, body: 'Lovely', price_paisa: 25050, is_verified: 1, created_at: '2026-12-01 10:30:00', deleted_at: null }]], want: { count: 1, average: 5, items: [{ id: 1, author: 'Rima', stars: 5, text: 'Lovely', priceTaka: 250.5, verified: true, createdAt: '2026-12-01T10:30:00Z' }] } },
                { label: ['No reviews: average is null, not NaN', 'Review না থাকলে average হয় null, NaN নয়'], args: [[]], want: { count: 0, average: null, items: [] } },
                { label: ['A deleted review is not shown and not counted', 'মুছে ফেলা review দেখা যায় না, গোনাও হয় না'], args: [[{ id: 1, user_name: 'Rima', user_email: 'a@mail.example', stars: 4, body: 'Good', price_paisa: 10000, is_verified: 0, created_at: '2026-12-02 08:00:00', deleted_at: null }, { id: 2, user_name: 'Sly', user_email: 'b@mail.example', stars: 1, body: 'spam', price_paisa: 10000, is_verified: 0, created_at: '2026-12-02 09:00:00', deleted_at: '2026-12-03 09:00:00' }]], want: { count: 1, average: 4, items: [{ id: 1, author: 'Rima', stars: 4, text: 'Good', priceTaka: 100, verified: false, createdAt: '2026-12-02T08:00:00Z' }] } },
                { label: ['The average has one decimal, and a new private column stays private', 'Average-এ দশমিকের পরে একটি ঘর থাকে, আর নতুন ব্যক্তিগত column বাইরে যায় না'], args: [[{ id: 1, user_name: 'A', user_email: 'a@mail.example', phone: '01700000000', stars: 5, body: 'x', price_paisa: 100, is_verified: 0, created_at: '2026-12-02 08:00:00', deleted_at: null }, { id: 2, user_name: 'B', user_email: 'b@mail.example', phone: '01800000000', stars: 4, body: 'y', price_paisa: 100, is_verified: 0, created_at: '2026-12-02 08:00:00', deleted_at: null }, { id: 3, user_name: 'C', user_email: 'c@mail.example', phone: '01900000000', stars: 4, body: 'z', price_paisa: 100, is_verified: 0, created_at: '2026-12-02 08:00:00', deleted_at: null }]], want: { count: 3, average: 4.3, items: [{ id: 1, author: 'A', stars: 5, text: 'x', priceTaka: 1, verified: false, createdAt: '2026-12-02T08:00:00Z' }, { id: 2, author: 'B', stars: 4, text: 'y', priceTaka: 1, verified: false, createdAt: '2026-12-02T08:00:00Z' }, { id: 3, author: 'C', stars: 4, text: 'z', priceTaka: 1, verified: false, createdAt: '2026-12-02T08:00:00Z' }] } }],
            after: ['The last check added a phone column, and your contract kept it inside. The page also does not notice when the database renames a column. That is the use of a layer between them.', 'শেষ test-এ phone নামে নতুন একটি column ছিল, কিন্তু আপনার contract সেটি বাইরে যেতে দেয়নি। Database-এ column-এর নাম বদলে গেলেও পেজ টের পায় না। মাঝের layer-এর কাজ এটাই।'] },
        { id: 'form-states', type: 'web', minutes: 20, title: ['A review form that survives a bad network', 'Network খারাপ হলেও কাজ করে এমন form'],
            goal: ['The review form works only when everything goes well. A pretend API inside the page can also fail. Make the form honest in every case, and never lose the writer’s text.', 'Review লেখার form-টি শুধু তখনই চলে, যখন সবকিছু ঠিক থাকে। পেজের ভেতরের কাল্পনিক API মাঝে মাঝে কাজ না-ও করতে পারে। এমন করুন, যাতে form সব অবস্থায় সত্যি কথাটি জানায়, আর লেখকের লেখা না হারায়।'],
            learn: ['Shape: show waiting, then try { await ... show the result } catch { show the problem } finally { stop waiting }.', 'এভাবে সাজান: অপেক্ষা চলছে দেখান, তারপর try { await ... ফল দেখান } catch { সমস্যা জানান } finally { অপেক্ষা শেষ করুন }।'],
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
                { text: ['While waiting, say “Saving” in #status', 'অপেক্ষার সময় #status-এ “Saving” লিখুন'], hint: ['Set the text just before await, and change it after.', 'await-এর ঠিক আগে লেখাটি বসান, আর পরে বদলে দিন।'], check: (d, w) => w.turn = (w.turn || Promise.resolve()).catch(() => 0).then(async () => { const $ = x => d.getElementById(x), open = [], tick = async () => { for (let i = 0; i < 40; i++) await 0; }, real = w.api.saveReview; w.api.saveReview = text => new Promise((yes, no) => open.push({ yes: () => yes({ id: 1, text }), no: () => no(new Error('offline')) })); try { $('text').value = 'First'; $('form').requestSubmit(); await tick(); const during = $('status').textContent; open[0].yes(); await tick(); return /saving/i.test(during) && !/saving/i.test($('status').textContent); } finally { w.api.saveReview = real; $('list').replaceChildren(); for (const x of ['status', 'error']) $(x).textContent = ''; $('text').value = ''; } }) },
                { text: ['Two quick presses send one request', 'পরপর দুবার চাপলেও request যায় একটি'], hint: ['Disable the button while waiting, and stop early if it is already disabled.', 'অপেক্ষার সময় বোতামটি disable করুন। আগে থেকেই disable থাকলে function শুরুতেই থামিয়ে দিন।'], check: (d, w) => w.turn = (w.turn || Promise.resolve()).catch(() => 0).then(async () => { const $ = x => d.getElementById(x), open = [], tick = async () => { for (let i = 0; i < 40; i++) await 0; }, real = w.api.saveReview; w.api.saveReview = text => new Promise((yes, no) => open.push({ yes: () => yes({ id: 1, text }), no: () => no(new Error('offline')) })); try { $('text').value = 'Twice'; $('save').click(); $('save').click(); await tick(); const off = $('save').disabled, sent = open.length; open.forEach(x => x.yes()); await tick(); return sent === 1 && off && !$('save').disabled; } finally { w.api.saveReview = real; $('list').replaceChildren(); for (const x of ['status', 'error']) $(x).textContent = ''; $('text').value = ''; } }) },
                { text: ['After success, show the review in the list and clear the box', 'কাজ হলে তালিকায় review দেখান, আর লেখার ঘর খালি করুন'], hint: ['Clear the box only after await has finished.', 'await শেষ হওয়ার পরেই ঘরটি খালি করুন।'], check: (d, w) => w.turn = (w.turn || Promise.resolve()).catch(() => 0).then(async () => { const $ = x => d.getElementById(x), open = [], tick = async () => { for (let i = 0; i < 40; i++) await 0; }, real = w.api.saveReview; w.api.saveReview = text => new Promise((yes, no) => open.push({ yes: () => yes({ id: 1, text }), no: () => no(new Error('offline')) })); try { $('text').value = 'Third one'; $('form').requestSubmit(); await tick(); const kept = $('text').value; open[0].yes(); await tick(); return kept.includes('Third one') && $('text').value === '' && [...d.querySelectorAll('#list li')].some(x => x.textContent.includes('Third one')); } finally { w.api.saveReview = real; $('list').replaceChildren(); for (const x of ['status', 'error']) $(x).textContent = ''; $('text').value = ''; } }) },
                { text: ['After a failure, explain it in #error and keep the text', 'কাজ না হলে #error-এ জানান, আর লেখাটি রেখে দিন'], hint: ['Put the work in try, and write the message in catch. Choose “fails” above to see it.', 'কাজটি try-এর ভেতরে রাখুন, আর catch-এ বার্তা লিখুন। কেমন দেখায় জানতে ওপরে “fails” বেছে নিন।'], check: (d, w) => w.turn = (w.turn || Promise.resolve()).catch(() => 0).then(async () => { const $ = x => d.getElementById(x), open = [], tick = async () => { for (let i = 0; i < 40; i++) await 0; }, real = w.api.saveReview; w.api.saveReview = text => new Promise((yes, no) => open.push({ yes: () => yes({ id: 1, text }), no: () => no(new Error('offline')) })); try { const n = d.querySelectorAll('#list li').length; $('text').value = 'Precious words'; $('form').requestSubmit(); await tick(); open[0].no(); await tick(); return $('error').textContent.trim().length > 8 && $('text').value.includes('Precious words') && !$('save').disabled && d.querySelectorAll('#list li').length === n; } finally { w.api.saveReview = real; $('list').replaceChildren(); for (const x of ['status', 'error']) $(x).textContent = ''; $('text').value = ''; } }) },
                { text: ['When the next try works, the old error disappears', 'আবার চেষ্টা করে কাজ হলে আগের error আর দেখা যায় না'], hint: ['Clear #error at the start of every try.', 'প্রতিবার চেষ্টার শুরুতে #error খালি করুন।'], check: (d, w) => w.turn = (w.turn || Promise.resolve()).catch(() => 0).then(async () => { const $ = x => d.getElementById(x), open = [], tick = async () => { for (let i = 0; i < 40; i++) await 0; }, real = w.api.saveReview; w.api.saveReview = text => new Promise((yes, no) => open.push({ yes: () => yes({ id: 1, text }), no: () => no(new Error('offline')) })); try { $('text').value = 'Again'; $('form').requestSubmit(); await tick(); open[0].no(); await tick(); const shown = $('error').textContent.trim(); $('form').requestSubmit(); await tick(); open[1].yes(); await tick(); return shown && !$('error').textContent.trim() && [...d.querySelectorAll('#list li')].some(x => x.textContent.includes('Again')); } finally { w.api.saveReview = real; $('list').replaceChildren(); for (const x of ['status', 'error']) $(x).textContent = ''; $('text').value = ''; } }) }],
            after: ['Remember that a real fetch does not fail on a 500 answer. Add: if (!response.ok) throw new Error(response.status). Without that line, this form would show success.', 'মনে রাখুন, 500 এলেও আসল fetch error দেয় না। তাই এটি যোগ করুন: if (!response.ok) throw new Error(response.status)। লাইনটি না দিলে কাজ না হলেও form দেখাবে সব ঠিক আছে।'] },
        { id: 'last-seat', type: 'request', minutes: 15, title: ['One seat, two taps, two people', 'একটি আসন, দুবার চাপ, দুজন মানুষ'],
            goal: ['A made-up launch service sells seats. Its first API charged Rima twice on a slow network. Reproduce the bug, then test the new version. A real small database in your page keeps the bookings.', 'একটি কাল্পনিক লঞ্চ সেবা আসন বিক্রি করে। Network ধীর থাকায় এর প্রথম API Rima-র কাছ থেকে দুবার টাকা নিয়েছে। আগে bug-টি আবার ঘটিয়ে দেখুন, তারপর নতুন version পরীক্ষা করুন। আপনার পেজেই সত্যিকারের ছোট একটি database booking জমা রাখছে।'],
            learn: ['The page makes one random key per attempt and sends it as Idempotency-Key. If the same key comes again, the server returns the first answer instead of working twice.', 'প্রতিবার চেষ্টার জন্য পেজ একটি random key বানায়, আর Idempotency-Key header-এ পাঠায়। একই key আবার এলে server কাজটি দ্বিতীয়বার না করে প্রথম উত্তরটিই দেয়।'],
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
                { text: ['Book A1 for Rima on the old API twice, then read the report', 'পুরোনো API-তে Rima-র জন্য A1 দুবার book করুন, তারপর report পড়ুন'], hint: ['Send the first saved request two times, then the third one.', 'জমা রাখা প্রথম request-টি দুবার পাঠান, তারপর তৃতীয়টি।'], check: c => c.req.path === '/report' && c.res.body.old_api.filter(b => b.seat === 'A1' && b.person === 'Rima').length >= 2 },
                { text: ['Send the same booking twice on the new API. Find the header that says it was a replay', 'নতুন API-তে একই booking দুবার পাঠান। কোন header দেখে বোঝা যায় এটি আগেরটিরই কপি?'], hint: ['Do not change anything between the two sends, the key least of all.', 'দুবার পাঠানোর মাঝে কিছু বদলাবেন না, key তো একদমই নয়।'], check: c => c.req.path === '/v2/book' && c.res.headers['idempotent-replayed'] === 'true' },
                { text: ['Now Karim wants A1 too, with his own key. See what the server says', 'এবার Karim-ও A1 চান, তাঁর নিজের key দিয়ে। Server কী বলে দেখুন'], hint: ['Change person to Karim and the key to try-2.', 'person-এ Karim আর key-তে try-2 লিখুন।'], check: c => c.req.path === '/v2/book' && c.req.json?.person !== 'Rima' && c.res.status === 409 },
                { text: ['Give Karim a free seat', 'Karim-এর জন্য একটি খালি আসন book করুন'], hint: ['The 409 answer lists the free seats. Use it, as a good page would.', '409 উত্তরের ভেতরেই খালি আসনের তালিকা আছে। ভালো একটি পেজ যেমন করত, সেভাবে তালিকাটি কাজে লাগান।'], check: c => c.req.path === '/v2/book' && c.res.status === 201 && c.res.body.person === 'Karim' && !c.res.headers['idempotent-replayed'] },
                { text: ['Use Rima’s key for another seat and see it refused', 'Rima-র key দিয়ে অন্য একটি আসন চান, দেখুন server ফিরিয়ে দেয়'], hint: ['Key try-1, seat A3, person Rima.', 'Key try-1, আসন A3, person Rima।'], check: c => c.req.path === '/v2/book' && c.res.status === 422 && /different booking/.test(c.res.text) }],
            solution: ['POST /v1/book HTTP/1.1\nContent-Type: application/json\n\n{"seat":"A1","person":"Rima"}', 'POST /v1/book HTTP/1.1\nContent-Type: application/json\n\n{"seat":"A1","person":"Rima"}', 'GET /report HTTP/1.1', 'POST /v2/book HTTP/1.1\nContent-Type: application/json\nIdempotency-Key: try-1\n\n{"seat":"A1","person":"Rima"}', 'POST /v2/book HTTP/1.1\nContent-Type: application/json\nIdempotency-Key: try-1\n\n{"seat":"A1","person":"Rima"}', 'POST /v2/book HTTP/1.1\nContent-Type: application/json\nIdempotency-Key: try-2\n\n{"seat":"A1","person":"Karim"}', 'POST /v2/book HTTP/1.1\nContent-Type: application/json\nIdempotency-Key: try-3\n\n{"seat":"A2","person":"Karim"}', 'POST /v2/book HTTP/1.1\nContent-Type: application/json\nIdempotency-Key: try-1\n\n{"seat":"A3","person":"Rima"}'],
            after: ['Three layers worked together: the page sent a key, the server remembered the answer, and a UNIQUE rule in the database settled the race for the seat.', 'তিনটি layer একসঙ্গে কাজ করেছে: পেজ key পাঠিয়েছে, server উত্তরটি মনে রেখেছে, আর দুজন একই আসন চাইলে কে পাবেন তা ঠিক করেছে database-এর UNIQUE নিয়ম।'] },
        { id: 'follow-request', type: 'terminal', minutes: 12, title: ['“It said saved, but my review is gone”', '“Saved লেখা দেখলাম, কিন্তু আমার review তো নেই”'],
            goal: ['Joya, a made-up user, complains about the practice book site. You have the logs of all three layers. Follow her one request and find where the story breaks.', 'Joya নামে একজন কাল্পনিক ব্যবহারকারী অনুশীলনের বইয়ের সাইট নিয়ে অভিযোগ করেছেন। তিনটি layer-এর log আপনার কাছে আছে। তাঁর একটি request ধরে এগোন, আর দেখুন কোথায় গিয়ে সমস্যা হচ্ছে।'],
            learn: ['Each request carries an id through every log. grep -r ID . searches all files under the current folder.', 'প্রতিটি request-এর একটি id আছে, আর সব log-এ সেই id লেখা থাকে। grep -r ID . লিখলে এই folder-এর সব file-এ খোঁজা হয়।'],
            files: {
                'ticket.txt': 'From: Joya (user 31)\nTime: today, about 14:20\n"I wrote a long review of Night Train. The page said Saved! but the review is not there."\n',
                'web/requests.log': '14:02:10 user=12 id=r-5a1 POST /api/reviews 201\n14:11:47 user=31 id=r-6b0 GET /api/books/3 200\n14:19:58 user=31 id=r-7f2 POST /api/reviews 500\n14:21:30 user=44 id=r-7f9 POST /api/reviews 201\n14:25:02 user=18 id=r-8c4 POST /api/reviews 500\n14:40:19 user=07 id=r-9d3 POST /api/reviews 500\n',
                'web/form.js': "const form = document.querySelector('#review');\nform.addEventListener('submit', async event => {\n  event.preventDefault();\n  const response = await fetch('/api/reviews', { method: 'POST', body: new FormData(form) });\n  showMessage('Saved!');\n  form.reset();\n});\n",
                'api/api.log': '14:02:10 INFO  id=r-5a1 review saved for book 9\n14:19:58 INFO  id=r-7f2 checks passed: stars=5 length=1240\n14:19:58 ERROR id=r-7f2 insert failed, answered 500\n14:21:30 INFO  id=r-7f9 review saved for book 2\n14:25:02 INFO  id=r-8c4 checks passed: stars=4 length=1106\n14:25:02 ERROR id=r-8c4 insert failed, answered 500\n14:40:19 INFO  id=r-9d3 checks passed: stars=2 length=2050\n14:40:19 ERROR id=r-9d3 insert failed, answered 500\n',
                'db/schema.sql': 'CREATE TABLE reviews (\n  id    BIGINT PRIMARY KEY,\n  book  BIGINT NOT NULL,\n  stars INT NOT NULL,\n  body  VARCHAR(1000) NOT NULL\n);\n',
                'db/db.log': '14:02:10 id=r-5a1 INSERT reviews ok\n14:19:58 id=r-7f2 INSERT reviews ERROR value too long for type character varying(1000)\n14:21:30 id=r-7f9 INSERT reviews ok\n14:25:02 id=r-8c4 INSERT reviews ERROR value too long for type character varying(1000)\n14:40:19 id=r-9d3 INSERT reviews ERROR value too long for type character varying(1000)\n'
            },
            tasks: [
                { text: ['Find Joya’s failed request in web/requests.log', 'web/requests.log-এ Joya-র যে request কাজ করেনি, সেটি খুঁজুন'], hint: ['Her user number is in ticket.txt. Try: grep user=31 web/requests.log', 'তাঁর user নম্বর ticket.txt-এ আছে। লিখে দেখুন: grep user=31 web/requests.log'], check: c => /id=r-7f2 POST/.test(c.out) && /grep/.test(c.cmd) && c.out.split('\n').length <= 3 },
                { text: ['Show every line about that request, in all layers', 'সব layer থেকে ওই request-এর প্রতিটি লাইন দেখান'], hint: ['grep -r r-7f2 .', 'grep -r r-7f2 .'], check: c => ['web/requests.log', 'api/api.log', 'db/db.log'].every(f => c.out.includes(f)) && c.out.split('\n').every(l => /r-7f2/.test(l)) },
                { text: ['What is the longest review the database accepts? Submit the number', 'Database সবচেয়ে বেশি কত অক্ষরের review নেয়? সংখ্যাটি submit করুন'], hint: ['The db log and db/schema.sql agree. Then: submit NUMBER', 'db.log আর db/schema.sql, দুটিতে একই কথা লেখা। তারপর লিখুন: submit সংখ্যা'], check: c => c.answer === '1000' },
                { text: ['How many reviews were lost for this reason? Let the shell count', 'এই কারণে কয়টি review হারিয়েছে? Shell দিয়ে গুনে নিন'], hint: ['grep -c "too long" db/db.log', 'grep -c "too long" db/db.log'], check: c => /too long|varying|ERROR/.test(c.cmd) && /(^|:)\s*3$/.test(c.out.trim()) },
                { text: ['The page said “Saved!” anyway. Submit the line number in web/form.js that says so', 'তবু পেজে “Saved!” লেখা এসেছে। web/form.js-এর কত নম্বর লাইন তা লেখে? নম্বরটি submit করুন'], hint: ['grep -n Saved web/form.js. What is not checked before that line?', 'grep -n Saved web/form.js লিখুন। ওই লাইনের আগে কী দেখে নেওয়া উচিত ছিল?'], check: c => c.answer === '5' }],
            solution: ['cat ticket.txt', 'grep user=31 web/requests.log', 'grep -r r-7f2 .', 'cat db/schema.sql', 'submit 1000', 'grep -c "too long" db/db.log', 'grep -n Saved web/form.js', 'submit 5'],
            after: ['One bug, three repairs: the page must check response.ok and keep the text, the API must check the length and answer 422, and the team must agree on one limit for all layers.', 'একটি bug, কিন্তু ঠিক করতে হবে তিন জায়গায়। পেজ response.ok দেখবে আর লেখা রেখে দেবে। API লেখা কত লম্বা তা দেখে 422 দেবে। আর team সব layer-এর জন্য একটিই সীমা ঠিক করবে।'] },
        { id: 'first-slice', type: 'request', minutes: 30, title: ['Follow one feature through three layers', 'তিনটি layer পার হয়ে একটি feature কোথায় যায়, দেখুন'],
 goal: ['A made-up campus notice wall lives at wall.example. The page shows a new notice, but after a reload it is gone. Use requests to find the broken layer.', 'wall.example-এ একটি কাল্পনিক campus notice wall আছে। নতুন notice দিলে পেজে দেখা যায়, কিন্তু reload করলে আর থাকে না। Request পাঠিয়ে খুঁজে বের করুন কোন layer-এ সমস্যা।'],
 learn: ['Test each layer alone. If the API saves with the right reply and a later GET shows it, the database and the API are fine and the page is wrong. If GET does not show it, look deeper.', 'প্রতিটি layer আলাদা করে দেখুন। API ঠিক উত্তর দিল, save করল, আর পরে GET-এও পাওয়া গেল? তাহলে database আর API ঠিক আছে, ভুল পেজে। GET-এ না পাওয়া গেলে আরও ভেতরে খুঁজুন।'],
 after: ['The API said 200 without saving, because the field had the wrong name. The page hid it by showing its own copy. A good contract refuses unknown or missing fields with 422.', 'Field-এর নাম ভুল ছিল, আর API save না করেই 200 বলে দিয়েছে। পেজ নিজের কপি দেখাচ্ছিল, তাই কেউ ধরতে পারেনি। Contract ভালো হলে অচেনা field এলে বা কোনো field না থাকলে 422 আসে।'],
 state: { notices: [{ id: 1, text: 'Library closes at 6', by: 'Office' }], debug: false },
 saved: [{ name: ['What the page sends', 'পেজ যা পাঠায়'], raw: 'POST /api/notices HTTP/1.1\nHost: wall.example\nContent-Type: application/json\n\n{"message":"Football at 4","by":"Rima"}' }, { name: ['List notices', 'Notice-এর তালিকা'], raw: 'GET /api/notices HTTP/1.1\nHost: wall.example' }, { name: ['API contract', 'API contract'], raw: 'GET /api/contract HTTP/1.1\nHost: wall.example' }],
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
 { text: ['Send exactly what the page sends, and look closely at the status and the reply.', 'পেজ যা পাঠায় ঠিক তা-ই পাঠান, আর status ও উত্তর মন দিয়ে পড়ুন।'], hint: ['The first saved request does this.', 'জমা রাখা প্রথম request-টিই এই কাজ করে।'], check: ({ req, res }) => req.method === 'POST' && res.status === 200 },
 { text: ['After that, prove that nothing was saved.', 'এবার দেখান যে আসলে কিছুই save হয়নি।'], hint: ['Ask for the list.', 'তালিকাটি চেয়ে দেখুন।'], check: ({ req, res, log }) => req.method === 'GET' && String(req.path).startsWith('/api/notices') && log.slice(0, -1).some(x => x.req.method === 'POST' && x.res.status === 200) && !/Football/.test(res.text ?? res.body) },
 { text: ['Read the contract, then create the football notice so that the reply is 201.', 'Contract পড়ুন, তারপর football-এর notice-টি এমনভাবে যোগ করুন যাতে উত্তর 201 আসে।'], hint: ['Compare the field names letter by letter.', 'Field-এর নাম প্রতিটি অক্ষর ধরে মিলিয়ে নিন।'], check: ({ res, state }) => res.status === 201 && state.notices.some(n => /football/i.test(n.text)) },
 { text: ['A good API protects itself: find an input that is refused with 422.', 'ভালো API নিজেকে বাঁচাতে জানে: এমন কিছু পাঠান, যার উত্তরে 422 আসে।'], hint: ['The contract gives a limit.', 'Contract-এ একটি সীমার কথা লেখা আছে।'], check: ({ res }) => res.status === 422 },
 { text: ['Clean up: delete your football notice and leave the office notice.', 'এবার গুছিয়ে রাখুন: football-এর notice মুছুন, আর office-এর notice রেখে দিন।'], hint: ['DELETE /api/notices/ and its id. The 201 reply showed the id.', 'DELETE /api/notices/ লিখে শেষে id দিন। 201 উত্তরের ভেতরে id-টি ছিল।'], check: ({ req, res, state }) => req.method === 'DELETE' && res.status === 204 && state.notices.length === 1 && state.notices[0].id === 1 }],
 solution: ['POST /api/notices HTTP/1.1\nHost: wall.example\nContent-Type: application/json\n\n{"message":"Football at 4","by":"Rima"}', 'GET /api/notices HTTP/1.1\nHost: wall.example', 'GET /api/contract HTTP/1.1\nHost: wall.example', 'POST /api/notices HTTP/1.1\nHost: wall.example\nContent-Type: application/json\n\n{"text":"Football at 4","by":"Rima"}', 'POST /api/notices HTTP/1.1\nHost: wall.example\nContent-Type: application/json\n\n{"text":"' + 'long '.repeat(20) + '","by":"Rima"}', 'DELETE /api/notices/2 HTTP/1.1\nHost: wall.example'] },
        { id: 'offline-merge', type: 'code', minutes: 50, title: ['Two people, one note, no internet', 'দুজন মানুষ, একটি নোট, আর internet নেই'],
 goal: ['In a made-up field-survey app, two workers edit the same record offline. Merge their work without silently throwing anything away.', 'একটি কাল্পনিক জরিপের অ্যাপে দুজন কর্মী offline-এ একই record বদলেছেন। তাঁদের কাজ মিলিয়ে দিন, আর কিছু বাদ দিলে যেন জানিয়ে দেন।'],
 learn: ['Compare each side with the last common version, field by field. If only one side changed a field, take that change. If both made the same change, fine. If they differ, keep the server value and report a conflict for a person.', 'শেষ যে version দুজনের কাছেই ছিল, তার সঙ্গে প্রতিটি field মেলান। শুধু একজন বদলালে তাঁর বদলটিই নিন। দুজন একই বদল করলেও সমস্যা নেই। দুজন আলাদা কিছু লিখলে server-এর মান রাখুন, আর মানুষকে conflict-এর কথা জানান।'],
 after: ['This is a three-way merge, the same idea as in Git. “Last write wins” is simpler, but it quietly deletes the work of the first person.', 'একে বলে three-way merge। Git-ও এভাবেই কাজ করে। “যিনি শেষে লিখলেন তাঁরটাই থাকবে”, এই নিয়ম সহজ। কিন্তু তাতে প্রথমজনের কাজ চুপচাপ মুছে যায়।'],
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
 { args: [{ rice: 10, note: 'old' }, { rice: 10 }, { rice: 10, note: 'old', phone: '017' }], want: { result: { rice: 10, phone: '017' }, conflicts: [] }, label: ['One removed a note, the other added a phone', 'একজন নোটটি মুছেছেন, অন্যজন ফোন নম্বর যোগ করেছেন'] },
 { args: [{ note: 'old' }, {}, { note: 'new' }], want: { result: { note: 'new' }, conflicts: [{ field: 'note', mine: null, server: 'new' }] }, label: ['Removed on one side, edited on the other', 'একজন মুছেছেন, অন্যজন বদলেছেন'] }] },
        { id: 'route-guard', type: 'code', minutes: 40, title: ['One guard for page, API and database', 'পেজ, API আর database-এর জন্য একজনই পাহারাদার'],
 goal: ['A made-up tuition app hides buttons but forgets to check on the server. Write the guard that every request must pass.', 'একটি কাল্পনিক tuition-এর অ্যাপ বোতাম লুকিয়ে রাখে, কিন্তু server-এ যাচাই করতে ভুলে গেছে। এমন একটি পাহারাদার লিখুন, যাকে পার না হয়ে কোনো request যেতে পারে না।'],
 learn: ['Check in this order. No valid session: 401. A changing request from another site: 403. No such record: 404. Record of somebody else: also 404, so nobody learns that it exists. Role not allowed: 403.', 'এই ক্রমে দেখুন। Session ঠিক নেই: 401। অন্য সাইট থেকে কিছু বদলানোর request এসেছে: 403। Record নেই: 404। Record অন্যজনের: সেটিও 404, যাতে কেউ জানতে না পারে যে এটি আছে। এই role-এর অনুমতি নেই: 403।'],
 after: ['The page may hide a button for comfort. Only the server decides. One guard in one place is easier to test than a check in every route.', 'সুবিধার জন্য পেজ বোতাম লুকাতে পারে, কিন্তু শেষ কথা বলে শুধু server। প্রতিটি route-এ আলাদা যাচাই লেখার চেয়ে এক জায়গায় একজন পাহারাদার থাকলে test করা সহজ।'],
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
 { args: [{ method: 'GET', session: 't1', recordId: 7 }, app], want: 200, label: ['The owner reads the record', 'যাঁর record, তিনি পড়তে পারেন'] },
 { args: [{ method: 'GET', recordId: 7 }, app], want: 401, label: ['No session', 'Session নেই'] },
 { args: [{ method: 'GET', session: 'old', recordId: 7 }, app], want: 401, label: ['The session ended this second', 'Session ঠিক এই মুহূর্তে শেষ হলো'] },
 { args: [{ method: 'GET', session: 's1', recordId: 7 }, app], want: 404, label: ['Somebody else’s record: do not say that it exists', 'Record অন্যজনের: এটি যে আছে, তা বলবেন না'] },
 { args: [{ method: 'DELETE', session: 't1', recordId: 7, origin: 'https://prize.example' }, app], want: 403, label: ['A trap page on another site', 'অন্য সাইটের পাতা ফাঁদ'] },
 { args: [{ method: 'DELETE', session: 'a1', recordId: 7, origin: 'https://tuition.example' }, app], want: 200, label: ['An admin may delete it', 'Admin মুছতে পারেন'] },
 { args: [{ method: 'POST', session: 's1', origin: 'https://tuition.example' }, app], want: 403, label: ['A student may not create one', 'শিক্ষার্থী নতুন কিছু যোগ করতে পারেন না'] },
 { args: [{ method: 'PUT', session: 'a1', recordId: 7, origin: 'https://tuition.example' }, app], want: 403, label: ['A method without a rule', 'যে method-এর কোনো নিয়ম লেখা নেই'] },
 { args: [{ method: 'GET', session: 'constructor' }, app], want: 401, label: ['A trick name from JavaScript itself', 'JavaScript-এর নিজের একটি নাম দিয়ে চালাকি'] }])({ site: 'https://tuition.example', now: 100, sessions: { t1: { user: 'rima', role: 'tutor', until: 200 }, s1: { user: 'babu', role: 'student', until: 200 }, a1: { user: 'boss', role: 'admin', until: 200 }, old: { user: 'rima', role: 'tutor', until: 100 } }, records: { 7: { owner: 'rima' } }, rules: { GET: ['tutor', 'student', 'admin'], POST: ['tutor'], DELETE: ['tutor', 'admin'] } }) },
        { id: 'live-catch-up', type: 'code', minutes: 50, title: ['Catch up after the tunnel', 'Tunnel থেকে বের হয়ে সব মিলিয়ে নিন'],
 goal: ['A made-up live cricket page loses its connection in a tunnel. Messages arrive late, twice or not at all. Keep the score right on every phone.', 'একটি কাল্পনিক live cricket-এর পেজ tunnel-এ ঢুকলে connection হারায়। Message দেরিতে আসে, দুবার আসে, বা একেবারেই আসে না। এমন করুন, যাতে সব ফোনে score ঠিক থাকে।'],
 learn: ['Every event has a number. Apply number n only after n − 1. Keep early ones aside, ignore old ones. When something is missing, ask the server for it. A snapshot jumps straight to a state and makes older events useless.', 'প্রতিটি event-এর একটি নম্বর আছে। n − 1 বসানোর পরেই n বসান। আগে এসে যাওয়া event আলাদা রেখে দিন, আর পুরোনোগুলো বাদ দিন। কোনোটি না এলে server-এর কাছে চেয়ে নিন। Snapshot পেলে সরাসরি সেই অবস্থায় চলে যান, তার আগের event আর লাগে না।'],
 after: ['Chat, maps and shared documents use the same idea. Test it by throwing away and mixing messages on purpose.', 'Chat, map আর একসঙ্গে লেখার document, সব এভাবেই চলে। ইচ্ছা করে কিছু message ফেলে দিয়ে আর এলোমেলো করে test করুন।'],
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
 { args: [[{ n: 1, runs: 4 }, { n: 2, runs: 1 }, { n: 3, runs: 6 }]], want: { total: 11, at: 3, waiting: [], ask: null }, label: ['A good connection', 'Connection ভালো'] },
 { args: [[{ n: 1, runs: 4 }, { n: 1, runs: 4 }, { n: 2, runs: 1 }]], want: { total: 5, at: 2, waiting: [], ask: null }, label: ['The same ball sent twice', 'একই বল দুবার পাঠানো হয়েছে'] },
 { args: [[{ n: 1, runs: 4 }, { n: 3, runs: 6 }, { n: 4, runs: 2 }]], want: { total: 4, at: 1, waiting: [3, 4], ask: 2 }, label: ['Ball 2 is missing: do not show a wrong score', '২ নম্বর বল আসেনি: ভুল score দেখাবেন না'] },
 { args: [[{ n: 3, runs: 6 }, { n: 1, runs: 4 }, { n: 2, runs: 1 }]], want: { total: 11, at: 3, waiting: [], ask: null }, label: ['Late messages fall into place', 'দেরিতে আসা message ঠিক জায়গায় বসে'] },
 { args: [[{ n: 1, runs: 4 }, { n: 6, runs: 2 }, { n: 8, runs: 1 }, { snapshot: 5, total: 30 }, { snapshot: 2, total: 5 }]], want: { total: 32, at: 6, waiting: [8], ask: 7 }, label: ['A snapshot repairs a long gap, an old one is ignored', 'লম্বা সময় বাদ পড়লে snapshot ঠিক করে দেয়, আর পুরোনো snapshot বাদ যায়'] }] }
    ]
});
