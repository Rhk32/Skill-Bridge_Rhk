// Sector: backend development. Every server, shop, clinic and person in the labs is made up and runs inside the page.
SkillSectors.add({
    id: 'backend', checkedOn: '2026-12-23',
    intro: ['Build the part people never see: the server that checks a request, the database that remembers, and the API that joins them.', 'যে অংশ মানুষ চোখে দেখেন না, আপনি সেটিই বানাবেন: request যাচাই করে এমন server, তথ্য মনে রাখে এমন database, আর এ দুটিকে জোড়া দেওয়া API।'],
    jobs: ['Junior backend developer, API developer, Node.js, Laravel, Django or Spring developer.', 'জুনিয়র backend developer, API developer, আর Node.js, Laravel, Django বা Spring developer।'],
    start: ['The basics of one language: variables, functions, lists and objects. JavaScript, Python, PHP and Java are all fine.', 'যেকোনো একটি ভাষার শুরুটা জানা থাকতে হবে: variable, function, list আর object। JavaScript, Python, PHP বা Java, যেকোনোটি হলেই চলবে।'],
    university: { buet: ['CSE215 Database', 'CSE321 Computer Networks', 'CSE467 Software Architecture', 'CSE213 Software Engineering'], du: ['CSE 2201 Database Management System', 'CSE 3103 Web Engineering and Technology', 'CSE 3201 Computer Network', 'CSE 3205 Information Security'] },
    resources: {
        mdnserver: { name: 'Server-side websites', by: 'MDN', kind: 'course', access: 'free', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side' },
        postman: { name: 'API Beginner path', by: 'Postman Academy', kind: 'course', access: 'account', url: 'https://academy.postman.com/page/self-study-learning' },
        fso3: { name: 'Part 3: a server with Node.js and Express', by: 'University of Helsinki', kind: 'course', access: 'free', url: 'https://fullstackopen.com/en/part3/node_js_and_express/' },
        fso4: { name: 'Part 4: testing servers and user accounts', by: 'University of Helsinki', kind: 'course', access: 'free', url: 'https://fullstackopen.com/en/part4/' },
        fastapi: { name: 'Request body tutorial', by: 'FastAPI', kind: 'docs', access: 'free', url: 'https://fastapi.tiangolo.com/tutorial/body/' },
        fccback: { name: 'Back-End Development and APIs', by: 'freeCodeCamp', kind: 'course', access: 'account', url: 'https://www.freecodecamp.org/learn/back-end-development-and-apis-v9/' },
        odinnode: { name: 'NodeJS course', by: 'The Odin Project', kind: 'course', access: 'free', url: 'https://www.theodinproject.com/paths/full-stack-javascript/courses/nodejs' },
        sqlbolt: { name: 'Lesson 6: queries with JOINs', by: 'SQLBolt', kind: 'lab', access: 'free', url: 'https://sqlbolt.com/lesson/select_queries_with_joins' },
        pgjoins: { name: 'Joins and subqueries exercises', by: 'PostgreSQL Exercises', kind: 'lab', access: 'free', url: 'https://pgexercises.com/questions/joins/' },
        pgagg: { name: 'Aggregates exercises', by: 'PostgreSQL Exercises', kind: 'lab', access: 'free', url: 'https://pgexercises.com/questions/aggregates/' },
        luke: { name: 'Use The Index, Luke', by: 'Markus Winand', kind: 'book', access: 'free', url: 'https://use-the-index-luke.com/' },
        redis: { name: 'Redis University', by: 'Redis', kind: 'course', access: 'account', url: 'https://redis.io/tutorials/university/' },
        owaspapi: { name: 'API Security Top 10 (2023)', by: 'OWASP', kind: 'docs', access: 'free', url: 'https://owasp.org/API-Security/editions/2023/en/0x11-t10/' },
        psapi: { name: 'API testing path', by: 'PortSwigger', kind: 'lab', access: 'account', url: 'https://portswigger.net/web-security/learning-paths/api-testing' },
        psauth: { name: 'Authentication vulnerabilities path', by: 'PortSwigger', kind: 'lab', access: 'account', url: 'https://portswigger.net/web-security/learning-paths/authentication-vulnerabilities' },
        docker: { name: 'Docker workshop', by: 'Docker', kind: 'lab', access: 'free', url: 'https://docs.docker.com/get-started/workshop/', note: ['You run it on your own computer', 'নিজের কম্পিউটারে চালাতে হবে'] },
        projects: { name: 'Backend project ideas', by: 'roadmap.sh', kind: 'docs', access: 'free', url: 'https://roadmap.sh/backend/project-ideas' },
        bootdev: { name: 'Backend developer path', by: 'Boot.dev', kind: 'course', access: 'mixed', url: 'https://www.boot.dev/tracks/backend', note: ['You can try the first chapters and read for free. The exercises need a paid membership', 'প্রথম কয়েকটি অধ্যায় ফ্রি, আর সব লেখা ফ্রিতে পড়া যায়। Exercise করতে হলে টাকা দিয়ে membership নিতে হয়'] },
        meta: { name: 'Meta Back-End Developer Professional Certificate', by: 'Meta on Coursera', kind: 'cert', access: 'paid', url: 'https://www.coursera.org/professional-certificates/meta-back-end-developer', note: ['The certificate needs a paid Coursera subscription', 'Certificate নিতে হলে Coursera-র subscription কিনতে হয়'] }
    },
    modules: [
        { id: 'http-api', level: 1, title: ['HTTP and clear APIs', 'HTTP আর গোছানো API'],
            why: ['Web pages, phone apps and other servers all speak to your code through HTTP. A clear API saves every one of them time.', 'ওয়েব পেজ, ফোনের অ্যাপ বা অন্য server, সবাই HTTP দিয়েই আপনার code-এর সঙ্গে কথা বলে। API গোছানো হলে সবার সময় বাঁচে।'],
            plan: [
                { days: 3, text: ['Write three tiny servers without a framework: hello, a list, one item. Send every request by hand and read each header.', 'Framework ছাড়া তিনটি ছোট server লিখুন: একটি hello বলে, একটি list দেয়, আর একটি শুধু একটি জিনিস দেয়। প্রতিটি request নিজে হাতে পাঠান, আর header পড়ে দেখুন।'] },
                { days: 3, text: ['Learn one framework from its own guide: routes, middleware, errors. Build full create, read, update and delete for books.', 'একটি framework তার নিজের guide পড়ে শিখুন: route, middleware, error। তারপর বই নিয়ে এমন একটি API বানান, যাতে যোগ করা, পড়া, বদলানো আর মোছা সব যায়।'] },
                { days: 3, text: ['Do the lab. Then add filters, sorting and correct status codes, and write the API page before the code.', 'ল্যাবটি করুন। তারপর filter, sorting আর ঠিক status code যোগ করুন। Code লেখার আগেই API-এর documentation লিখে ফেলুন।'] },
                { days: 1, text: ['Ask a friend to use your API from the page alone. Fix every place where they got stuck.', 'একজন বন্ধুকে শুধু সেই documentation পড়ে API ব্যবহার করতে দিন। যেখানে আটকে যান, সেই জায়গাটি ঠিক করুন।'] }],
            build: ['A small REST API with at least eight routes, clear errors and a Postman collection that tests every route.', 'ছোট একটি REST API: অন্তত আটটি route, পরিষ্কার error বার্তা, আর একটি Postman collection যা প্রতিটি route test করে।'],
            done: [
                ['Choose the method and status code for ten situations without looking', 'কিছু না দেখেই দশটি পরিস্থিতির জন্য method আর status code বলতে পারেন'],
                ['Explain what happens between a click and the reply', 'Click করার পর থেকে উত্তর আসা পর্যন্ত কী কী হয়, বুঝিয়ে বলতে পারেন'],
                ['Add a new route with its error cases in 20 minutes', '২০ মিনিটে নতুন একটি route যোগ করতে পারেন, error-ও সামলানো থাকে']],
            concepts: [
                { name: ['Resources and methods', 'Resource আর method'], text: ['The path is a noun, such as /books/3. The method is the verb: GET reads, POST creates, PATCH changes a part, DELETE removes.', 'Path হলো জিনিসের নাম, যেমন /books/3। Method বলে কী করবেন: GET পড়ে, POST নতুন কিছু বানায়, PATCH একটি অংশ বদলায়, DELETE মুছে ফেলে।'] },
                { name: ['Status codes', 'Status code'], text: ['2xx worked, 4xx means the caller must change something, 5xx means the server failed.', '2xx মানে কাজ হয়েছে। 4xx মানে যিনি পাঠিয়েছেন, তাঁকে কিছু বদলাতে হবে। 5xx মানে সমস্যা server-এর।'] },
                { name: ['Safe and idempotent', 'Safe আর idempotent'], text: ['GET changes nothing. Sending the same DELETE twice leaves the same result. POST twice may create two things.', 'GET কিছুই বদলায় না। একই DELETE দুবার পাঠালেও ফল একই থাকে। কিন্তু POST দুবার পাঠালে দুটি জিনিস তৈরি হয়ে যেতে পারে।'] },
                { name: ['Handler and router', 'Handler আর router'], text: ['The router picks a function by method and path. That function reads the request and builds the answer.', 'Router method আর path দেখে ঠিক করে কোন function চলবে। সেই function request পড়ে উত্তর বানায়।'] }],
            labs: ['books-api'],
            practice: [{ key: 'postman', do: ['Take the API Beginner path and send your first real requests.', 'API Beginner path-টি করুন, আর আপনার প্রথম আসল request পাঠান।'] }, { key: 'fso3', do: ['Build a phone book server and do the exercises.', 'Phone book-এর server-টি বানান, আর exercise-গুলো করুন।'] }, { key: 'mdnserver', do: ['Read “first steps”, then choose the Django or the Express tutorial.', '“First steps” পড়ুন, তারপর Django বা Express, যেকোনো একটির tutorial বেছে নিন।'] }] },
        { id: 'database', level: 1, title: ['Data that stays correct', 'এমন data, যা সব সময় ঠিক থাকে'],
            why: ['Code is replaced every few years. The data stays, so its shape and rules matter most.', 'কয়েক বছরে code বদলে যায়, কিন্তু data থেকে যায়। তাই data কীভাবে সাজানো থাকবে আর কী নিয়ম মানবে, সেটিই সবচেয়ে জরুরি।'],
            plan: [
                { days: 3, text: ['Finish SQLBolt, then solve 40 more queries with joins, groups and subqueries on a shop database.', 'SQLBolt শেষ করুন, তারপর একটি দোকানের database-এ আরও ৪০টি query লিখুন। তাতে join, group আর subquery থাকবে।'] },
                { days: 3, text: ['Design tables for a booking app: keys, constraints, many-to-many. Draw it, then break it with bad rows.', 'একটি booking অ্যাপের table design করুন: key, constraint আর many-to-many। আগে এঁকে নিন, তারপর ভুল সারি ঢুকিয়ে ভাঙার চেষ্টা করুন।'] },
                { days: 2, text: ['Do the lab. Then write a transaction that moves stock and money together, and stop it halfway on purpose.', 'ল্যাবটি করুন। তারপর এমন একটি transaction লিখুন, যাতে stock আর টাকা একসঙ্গে বদলায়। ইচ্ছা করে মাঝপথে থামিয়ে দেখুন কী হয়।'] },
                { days: 3, text: ['Load 200,000 rows, read EXPLAIN, add an index and measure before and after. Connect the database to your API.', '২,০০,০০০ সারি ঢোকান, EXPLAIN পড়ুন, index দিন, আর আগের ও পরের সময় মাপুন। তারপর API-এর সঙ্গে database জুড়ে দিন।'] }],
            build: ['Your API on PostgreSQL with migrations, at least four related tables and one query you made ten times faster.', 'আপনার API এবার PostgreSQL-এ চলে: migration আছে, অন্তত চারটি table একে অন্যের সঙ্গে জোড়া, আর একটি query আগের চেয়ে দশ গুণ দ্রুত।'],
            done: [
                ['Write a three-table join with a group on the first or second try', 'তিনটি table জুড়ে group করা query প্রথম বা দ্বিতীয় চেষ্টাতেই লিখতে পারেন'],
                ['Say which rule belongs in the database and which in the code', 'কোন নিয়ম database-এ থাকবে আর কোনটি code-এ, বলতে পারেন'],
                ['Read a query plan and find the slow step', 'Query plan পড়ে কোন ধাপটি ধীর, খুঁজে বের করতে পারেন']],
            concepts: [
                { name: ['Tables and keys', 'Table আর key'], text: ['A primary key names one row. A foreign key points to a row in another table.', 'Primary key দিয়ে একটি সারিকে চেনা যায়। Foreign key বলে দেয় অন্য table-এর কোন সারির সঙ্গে সম্পর্ক।'] },
                { name: ['JOIN and LEFT JOIN', 'JOIN আর LEFT JOIN'], text: ['JOIN keeps only pairs that match. LEFT JOIN also keeps the rows on the left that have no partner.', 'JOIN শুধু সেই সারিগুলো রাখে, যেগুলোর জোড়া মিলেছে। LEFT JOIN বাঁ পাশের যেসব সারির জোড়া নেই, সেগুলোও রাখে।'] },
                { name: ['Transactions', 'Transaction'], text: ['Several changes succeed together or not at all. An order without a stock change is a bug.', 'কয়েকটি বদল একসঙ্গে হয়: হয় সব কটি হবে, না হয় একটিও হবে না। Order হলো কিন্তু stock কমল না, এমন হলে সেটি bug।'] },
                { name: ['Indexes', 'Index'], text: ['An index finds rows without reading the whole table. It costs space and slows writing a little.', 'Index থাকলে পুরো table না পড়েই সারি খুঁজে পাওয়া যায়। এর জন্য কিছু জায়গা লাগে, আর লেখার কাজ একটু ধীর হয়।'] },
                { name: ['Constraints', 'Constraint'], text: ['NOT NULL, UNIQUE and CHECK stop bad data even when the code has a mistake.', 'Code-এ ভুল থাকলেও NOT NULL, UNIQUE আর CHECK ভুল data ঢুকতে দেয় না।'] }],
            labs: ['shop-orders'],
            practice: [{ key: 'sqlbolt', do: ['Do lessons 6 to 8 in your browser.', 'Lesson ৬ থেকে ৮ browser-এই করুন।'] }, { key: 'pgjoins', do: ['Solve the joins set of a country club database.', 'একটি country club-এর database নিয়ে join-এর exercise-গুলো করুন।'] }, { key: 'pgagg', do: ['Continue with counts, sums and groups.', 'এরপর গোনা, যোগ করা আর group করার exercise-গুলো করুন।'] }, { key: 'luke', do: ['Read “Anatomy of an Index” to see why a query is slow.', 'Query কেন ধীর হয় বুঝতে “Anatomy of an Index” পড়ুন।'] }] },
        { id: 'validation', level: 1, title: ['Never trust the input', 'Input-এ কখনো ভরসা করবেন না'],
            why: ['Every request can be empty, wrong or hostile. The checks in a web page can simply be skipped.', 'যেকোনো request ফাঁকা, ভুল বা ক্ষতিকর হতে পারে। ওয়েব পেজে যাচাই থাকলেও তা সহজেই এড়ানো যায়।'],
            plan: [
                { days: 2, text: ['Do the lab. List every field of your API with type, length, range and allowed values.', 'ল্যাবটি করুন। আপনার API-এর প্রতিটি field-এর জন্য লিখুন: কী ধরনের মান, কত লম্বা, কত থেকে কত, আর কোন কোন মান চলবে।'] },
                { days: 3, text: ['Add a schema validator, one error shape for the whole API, and prepared statements everywhere. Attack it with 30 bad inputs.', 'Schema validator যোগ করুন, পুরো API-তে একই ধরনের error দিন, আর সব জায়গায় prepared statement ব্যবহার করুন। তারপর ৩০টি খারাপ input দিয়ে নিজেই আক্রমণ করুন।'] }],
            build: ['A table of 30 bad inputs with the exact reply your API gives to each.', 'একটি টেবিল: ৩০টি খারাপ input, আর প্রতিটির জন্য আপনার API ঠিক কী উত্তর দেয়।'],
            done: [
                ['Reject bad data with a message that helps the caller', 'ভুল data ফিরিয়ে দিতে পারেন, আর এমন বার্তা দেন যা কাজে লাগে'],
                ['Show why string-built SQL is dangerous and fix it', 'লেখা জোড়া দিয়ে বানানো SQL কেন বিপজ্জনক, তা দেখাতে আর ঠিক করতে পারেন'],
                ['Never send internal errors to the user', 'ভেতরের error কখনো ব্যবহারকারীর কাছে যেতে দেন না']],
            concepts: [
                { name: ['Allow list', 'যা যা নেওয়া যাবে তার তালিকা'], text: ['Take only the fields you expect. Otherwise someone may send isAdmin: true and have it saved.', 'যে field-গুলো দরকার, শুধু সেগুলোই নিন। না হলে কেউ isAdmin: true পাঠালে সেটিও জমা হয়ে যেতে পারে।'] },
                { name: ['400 or 422', '400, নাকি 422?'], text: ['Many teams use 400 when the body cannot be read and 422 when a value breaks a rule. Choose one way and write it down.', 'অনেক team body পড়া না গেলে 400 দেয়, আর মান নিয়ম না মানলে 422। একটি নিয়ম বেছে নিন, আর তা লিখে রাখুন।'] },
                { name: ['Helpful errors', 'কাজে লাগে এমন error বার্তা'], text: ['Report all wrong fields at once, by name. Do not show stack traces or SQL to the caller.', 'কোন কোন field ভুল, সব একবারে জানিয়ে দিন। Stack trace বা SQL কখনো বাইরে দেখাবেন না।'] },
                { name: ['Prepared statements', 'Prepared statement'], text: ['Send values separately from the SQL text, so input can never become a command.', 'SQL আর মান আলাদা করে পাঠানো হয়, তাই input কখনো command হয়ে যেতে পারে না।'] }],
            labs: ['check-booking'],
            practice: [{ key: 'fastapi', do: ['See how a typed model does these checks for you.', 'Type দেওয়া model কীভাবে এই যাচাইগুলো নিজেই করে দেয়, দেখুন।'] }, { key: 'fccback', do: ['Follow the course and build its API projects.', 'Course-টি একে একে করুন, আর এর API project-গুলো বানান।'] }] },
        { id: 'auth', level: 2, title: ['Login, tokens and permissions', 'Login, token আর অনুমতি'],
            why: ['The first three risks in OWASP’s API list are all about who you are and what you may see or change.', 'OWASP-এর API ঝুঁকির তালিকায় প্রথম তিনটিই একই বিষয়ে: আপনি কে, আর আপনি কী দেখতে বা বদলাতে পারবেন।'],
            plan: [
                { days: 3, text: ['Build sign-up and login with a slow password hash. Add sessions with cookies, then the same with tokens, and compare.', 'ধীর password hash দিয়ে sign-up আর login বানান। আগে cookie দিয়ে session করুন, তারপর একই কাজ token দিয়ে করে মিলিয়ে দেখুন।'] },
                { days: 2, text: ['Do the lab. Draw a table of roles and actions for your project and test every cell.', 'ল্যাবটি করুন। আপনার project-এ কোন role কী কী করতে পারবে, তার একটি টেবিল আঁকুন। তারপর প্রতিটি ঘর test করুন।'] },
                { days: 4, text: ['Solve the PortSwigger authentication and API labs, then look for the same holes in your own code. Add password reset safely.', 'PortSwigger-এর authentication আর API ল্যাবগুলো করুন, তারপর একই দুর্বলতা নিজের code-এ খুঁজুন। নিরাপদ একটি password reset-ও যোগ করুন।'] }],
            build: ['Accounts, roles and ownership checks in your API, with an automatic test for every forbidden action.', 'আপনার API-তে account আর role আছে, জিনিসটি কার তা-ও দেখা হয়। যা যা করা নিষেধ, তার প্রতিটির জন্য automatic test আছে।'],
            done: [
                ['Explain how a signed token is checked and why it is not secret', 'Sign করা token কীভাবে যাচাই হয়, আর কেন তা গোপন নয়, বুঝিয়ে বলতে পারেন'],
                ['Find an object that a second user can open by changing an id', 'শুধু id বদলে একজন অন্যজনের কিছু খুলতে পারছেন কি না, ধরতে পারেন'],
                ['End a stolen session', 'চুরি হওয়া session বন্ধ করে দিতে পারেন']],
            concepts: [
                { name: ['401 and 403', '401 আর 403'], text: ['401: I do not know who you are. 403: I know you, and this is not allowed for you.', '401 মানে আপনি কে তা জানি না। 403 মানে আপনাকে চিনি, কিন্তু এই কাজের অনুমতি আপনার নেই।'] },
                { name: ['Password hashing', 'Password hash'], text: ['Store a slow, salted hash made by bcrypt or Argon2. Never store the password itself.', 'bcrypt বা Argon2 দিয়ে ধীর hash বানিয়ে রাখুন, সঙ্গে salt দিন। আসল password কখনো জমা রাখবেন না।'] },
                { name: ['Signed tokens', 'Signed token'], text: ['Anyone can read a normal JWT, but only the server can sign it. Changing one letter breaks the signature.', 'সাধারণ JWT যে কেউ পড়তে পারেন, কিন্তু sign করতে পারে শুধু server। একটি অক্ষর বদলালেই signature আর মেলে না।'] },
                { name: ['Check the owner', 'জিনিসটি কার, তা দেখা'], text: ['A valid login is not enough. Each time, check that this record belongs to this user.', 'শুধু login ঠিক থাকলেই হয় না। প্রতিবার দেখুন record-টি এই ব্যবহারকারীর কি না।'] }],
            labs: ['clinic-token'],
            practice: [{ key: 'fso4', do: ['Do the user administration and token exercises.', 'User administration আর token-এর exercise-গুলো করুন।'] }, { key: 'owaspapi', do: ['Read API1, API2 and API3 with your own API open beside you.', 'নিজের API পাশে খুলে রেখে API1, API2 আর API3 পড়ুন।'] }, { key: 'psauth', do: ['Attack a practice login, to learn how to defend yours.', 'অনুশীলনের জন্য বানানো login-এ আক্রমণ করুন, আর নিজেরটি কীভাবে রক্ষা করবেন শিখুন।'] }, { key: 'psapi', do: ['Find hidden endpoints in practice APIs.', 'অনুশীলনের API-তে লুকানো endpoint খুঁজে বের করুন।'] }] },
        { id: 'speed-limits', level: 2, title: ['Fast and fair: cache, pages, limits', 'দ্রুত, আর সবার জন্য সমান: cache, পেজে ভাগ করা আর সীমা'],
            why: ['An API that works for ten people can fall over with ten thousand, or with one careless script.', 'যে API দশজনের জন্য ঠিক চলে, দশ হাজার মানুষ এলে তা থেমে যেতে পারে। এমনকি অসাবধানে লেখা একটি script-ও তা থামিয়ে দিতে পারে।'],
            plan: [
                { days: 3, text: ['Do the cursor lab, then compare page numbers and cursors on 200,000 rows while new rows arrive.', 'Cursor-এর ল্যাবটি করুন। তারপর ২,০০,০০০ সারিতে নতুন সারি ঢুকতে থাকার সময় page number আর cursor, দুটি চালিয়ে মিলিয়ে দেখুন।'] },
                { days: 3, text: ['Learn Redis basics. Cache one slow read, choose when to forget it, and create a stale-data bug on purpose.', 'Redis-এর শুরুটা শিখুন। ধীর একটি read cache করুন, আর কখন তা মুছবেন ঠিক করুন। তারপর ইচ্ছা করে পুরোনো data দেখানোর ভুলটি করে দেখুন।'] },
                { days: 3, text: ['Do the rate-limit lab and add it to your API. Load-test and write down requests per second before and after.', 'Rate limit-এর ল্যাবটি করুন, আর আপনার API-তে তা যোগ করুন। Load test চালিয়ে লিখে রাখুন আগে আর পরে সেকেন্ডে কতটি request সামলায়।'] }],
            build: ['A performance report on your API: three slow routes, what you changed, and measured numbers.', 'আপনার API-এর গতি নিয়ে একটি report: ধীর তিনটি route, কী বদলেছেন, আর মেপে পাওয়া সংখ্যা।'],
            done: [
                ['Explain why OFFSET gets slow and can skip rows', 'OFFSET কেন ধীর হয়ে যায় আর সারি বাদ দেয়, বুঝিয়ে বলতে পারেন'],
                ['Say when a cached answer becomes wrong', 'Cache-এর উত্তর কখন ভুল হয়ে যায়, বলতে পারেন'],
                ['Measure first, then optimise', 'আগে মাপেন, তারপর দ্রুত করেন']],
            concepts: [
                { name: ['Pagination', 'Pagination'], text: ['Never return a whole table. Send a page, and a cursor that says where the next one starts.', 'পুরো table কখনো পাঠাবেন না। একটি পেজ পাঠান, সঙ্গে একটি cursor দিন, যা বলে দেয় পরের পেজ কোথা থেকে শুরু।'] },
                { name: ['Cache', 'Cache'], text: ['Keep a ready answer in fast memory. The hard part is deciding when it is too old.', 'তৈরি উত্তর দ্রুত memory-তে রেখে দিন। কঠিন কাজ হলো কখন তা পুরোনো হয়ে গেল, সেটি বোঝা।'] },
                { name: ['Rate limiting', 'Rate limiting'], text: ['Count requests per user in a time window. Above the limit, answer 429.', 'একটি নির্দিষ্ট সময়ে একজন কয়টি request পাঠালেন, গুনুন। সীমা পার হলে 429 দিন।'] },
                { name: ['Queues', 'Queue'], text: ['Slow work, such as sending email, goes into a queue. The user gets an answer at once.', 'Email পাঠানোর মতো ধীর কাজ queue-তে রাখা হয়। তাই ব্যবহারকারী সঙ্গে সঙ্গে উত্তর পান।'] }],
            labs: ['cursor-pages', 'rate-limit'],
            practice: [{ key: 'redis', do: ['Take a free starter course and store your first keys.', 'শুরুর একটি ফ্রি course করুন, আর আপনার প্রথম key জমা রাখুন।'] }, { key: 'luke', do: ['Read the part on paging through results.', 'ফল পেজে ভাগ করার অংশটি পড়ুন।'] }] },
        { id: 'test-deploy', level: 3, title: ['Test, ship and keep it alive', 'Test, release আর চালু রাখা'],
            why: ['Your job is finished when the feature works for users, and when you can tell why it stopped.', 'Feature-টি ব্যবহারকারীর কাছে চলছে, আর থেমে গেলে কেন থামল আপনি বলতে পারেন। তবেই কাজটি শেষ।'],
            plan: [
                { days: 3, text: ['Write tests at three levels: function, database, whole API. Aim at risky rules first. Run them on every push.', 'তিন জায়গায় test লিখুন: function, database আর পুরো API। ঝুঁকি বেশি এমন নিয়মগুলো আগে। প্রতিবার push করলে যেন test চলে।'] },
                { days: 3, text: ['Docker: one image, one compose file with the database, health checks and settings from the environment.', 'Docker শিখুন: একটি image, database-সহ একটি compose file, health check, আর environment থেকে setting নেওয়া।'] },
                { days: 2, text: ['Do the lab. Then practise a migration that adds a column while the old version is still running.', 'ল্যাবটি করুন। তারপর পুরোনো version চালু রেখেই নতুন column যোগ করার migration অনুশীলন করুন।'] },
                { days: 3, text: ['Deploy, read real logs, roll back once on purpose, and write a one-page guide for the next bad day.', 'Deploy করুন, আসল log পড়ুন, আর ইচ্ছা করে একবার আগের version-এ ফিরে যান। পরের খারাপ দিনটির জন্য এক পেজের একটি guide লিখে রাখুন।'] }],
            build: ['Your API online with automatic tests, a health check, structured logs and a tested rollback.', 'আপনার API online-এ চলছে: automatic test, health check, গোছানো log আর একটি rollback আছে, যা আপনি চালিয়ে দেখেছেন।'],
            done: [
                ['Start the whole system on a clean computer with one command', 'একদম নতুন কম্পিউটারে একটি command দিয়েই পুরো system চালু করতে পারেন'],
                ['Find the cause of a failed release from its logs', 'Log পড়ে release কেন কাজ করল না, খুঁজে বের করতে পারেন'],
                ['Change a table without stopping the service', 'Service না থামিয়েই table বদলাতে পারেন']],
            concepts: [
                { name: ['API tests', 'API test'], text: ['Start the app with a test database, send requests, and check the status, the body and the saved rows.', 'Test-এর database দিয়ে অ্যাপ চালান, request পাঠান, তারপর status, body আর জমা হওয়া সারি মিলিয়ে দেখুন।'] },
                { name: ['Settings outside the code', 'Setting থাকবে code-এর বাইরে'], text: ['Passwords and addresses come from environment variables, never from Git.', 'Password আর ঠিকানা আসবে environment variable থেকে, কখনোই Git থেকে নয়।'] },
                { name: ['Migrations', 'Migration'], text: ['Database changes are files in the project, run in order on every server.', 'Database-এর বদলগুলো project-এর ভেতরে file হয়ে থাকে, আর প্রতিটি server-এ একই ক্রমে চলে।'] },
                { name: ['Logs and health checks', 'Log আর health check'], text: ['A log line says what happened and when. A health page tells the platform if the app is alive.', 'Log বলে কী হয়েছে আর কখন। Health page বলে অ্যাপ চলছে কি না।'] },
                { name: ['Containers', 'Container'], text: ['Docker packs the app with everything it needs, so it runs the same everywhere.', 'Docker অ্যাপের সঙ্গে তার দরকারি সবকিছু এক প্যাকেটে ভরে দেয়, তাই সব জায়গায় একইভাবে চলে।'] }],
            labs: ['failed-release'],
            practice: [{ key: 'docker', do: ['Put a small app and its database into containers.', 'ছোট একটি অ্যাপ আর তার database container-এ চালান।'] }, { key: 'odinnode', do: ['Use the testing and deployment lessons.', 'Testing আর deployment-এর lesson-গুলো করুন।'] }, { key: 'projects', do: ['Choose one project and finish it, with tests.', 'একটি project বেছে নিন, আর test-সহ শেষ করুন।'] }, { key: 'bootdev', do: ['A paid path with a lot of coding practice, if you want one guided route.', 'শুরু থেকে শেষ পর্যন্ত সাজানো একটি পথ চাইলে টাকা দিয়ে এটি নিতে পারেন। এতে প্রচুর code লেখার অনুশীলন আছে।'] }, { key: 'meta', do: ['Consider it only if a certificate helps you. Your own running API says more.', 'Certificate দরকার হলে তবেই ভাবুন। আপনার নিজের চালু একটি API এর চেয়ে বেশি কিছু প্রমাণ করে।'] }] },
        { id: 'bigger-systems', level: 3, title: ['Queues, events and system design', 'Queue, event আর system design'],
            why: ['Emails, images and payments are slow and can fail. Bigger systems move that work out of the request, and good engineers can explain the trade-offs.', 'Email পাঠানো, ছবি বানানো বা payment নেওয়া ধীর, আর মাঝে মাঝে কাজও করে না। বড় system তাই এসব request-এর বাইরে করে। একজন ভালো engineer এর সুবিধা আর অসুবিধা দুটিই বুঝিয়ে বলতে পারেন।'],
            plan: [
                { days: 2, text: ['Do the queue lab. Then add a worker to your project that sends made-up emails and survives a crash.', 'Queue-র ল্যাবটি করুন। তারপর project-এ এমন একটি worker যোগ করুন, যা নকল email পাঠায় আর মাঝপথে বন্ধ হয়ে গেলেও কাজ হারায় না।'] },
                { days: 2, text: ['Outbox pattern: save the order and its event in one transaction. Stop the program between the two steps and prove nothing is lost.', 'Outbox pattern শিখুন: order আর তার event একই transaction-এ জমা রাখুন। দুই ধাপের মাঝে program বন্ধ করে দিয়ে দেখান যে কিছুই হারায়নি।'] },
                { days: 3, text: ['Design three systems on paper: a link shortener, a ticket sale, a chat. For each write numbers, tables, API, bottleneck and one failure.', 'কাগজে তিনটি system design করুন: link ছোট করার সাইট, টিকিট বিক্রি আর chat। প্রতিটির জন্য লিখুন কত চাপ আসবে, কী কী table, API কেমন, কোথায় আটকাবে, আর কী একটা নষ্ট হতে পারে।'] },
                { days: 5, text: ['Finish the final project, polish its documentation and defend your design in a mock interview.', 'শেষ project আর তার documentation শেষ করুন, তারপর mock interview-তে বুঝিয়ে বলুন কেন এভাবে design করলেন।'] }],
            build: ['The full sector project online, with a one-page design note: numbers, choices, and what breaks first at ten times the traffic.', 'এই career-এর পুরো project online-এ। সঙ্গে এক পেজের design note: সংখ্যাগুলো, কী কী সিদ্ধান্ত নিয়েছেন, আর চাপ দশ গুণ হলে আগে কোনটি ভাঙবে।'],
            done: [
                ['Explain at-least-once delivery and make a job safe to repeat', 'At-least-once delivery কী বুঝিয়ে বলতে পারেন, আর job দুবার চললেও ক্ষতি হয় না এমন করে বানাতে পারেন'],
                ['Estimate requests per second and storage from users', 'কতজন ব্যবহারকারী তা জানলে সেকেন্ডে কত request আর কত storage লাগবে, হিসাব করতে পারেন'],
                ['Give two designs and choose one with reasons', 'দুটি design দেখিয়ে একটি বেছে নিতে পারেন, আর কেন তা বলতে পারেন']],
            concepts: [
 { name: ['Job queue', 'Job queue'], text: ['The API writes a job and answers at once. A worker takes the job later. If the worker dies, the job comes back after a time limit.', 'API একটি job লিখে রেখেই উত্তর দিয়ে দেয়। Worker পরে সেটি নিয়ে কাজ করে। Worker মাঝপথে বন্ধ হয়ে গেলে কিছু সময় পরে job-টি আবার ফিরে আসে।'] },
 { name: ['Outbox', 'Outbox'], text: ['Save the change and the message in the same transaction, then send the message from the table. Neither can exist without the other.', 'বদলটি আর message-টি একই transaction-এ জমা রাখুন, তারপর table থেকে message পাঠান। তাহলে একটি আছে কিন্তু অন্যটি নেই, এমন হতে পারে না।'] },
 { name: ['Bottleneck', 'Bottleneck'], text: ['One part limits the whole system. Find it by measuring before you add servers.', 'একটি অংশের জন্যই পুরো system আটকে থাকে। আরও server কেনার আগে মেপে সেই অংশটি খুঁজে বের করুন।'] },
 { name: ['Monolith or services', 'একটি বড় program, নাকি অনেক service?'], text: ['One program is easier to build, test and change. Split it only when teams or load truly need it.', 'একটি program বানানো, test করা আর বদলানো সহজ। Team বড় হলে বা চাপ বেশি হলে, সত্যিই দরকার পড়লে তবেই ভাগ করুন।'] }],
            labs: ['job-queue'],
            practice: [{ key: 'redis', do: ['Learn lists and streams, which many job queues are built on.', 'List আর stream শিখুন, কারণ অনেক job queue এগুলো দিয়েই তৈরি।'] }, { key: 'docker', do: ['Run the API, the worker and the database together.', 'API, worker আর database একসঙ্গে চালান।'] }, { key: 'projects', do: ['Pick a project that needs background work.', 'এমন একটি project বেছে নিন, যাতে পেছনে পেছনে কাজ চালাতে হয়।'] }] }
    ],
    project: ['Build a booking API for something real near you, such as a sports field or a lab computer. Include accounts, roles, at least four related tables, validation, a rule that stops double booking, pagination and tests. Run it with Docker, deploy it, and write API documentation that a stranger can follow.', 'আশপাশের সত্যিকারের কিছুর জন্য একটি booking API বানান, যেমন খেলার মাঠ বা ল্যাবের কম্পিউটার। তাতে থাকবে account, role, অন্তত চারটি জোড়া দেওয়া table, input যাচাই, একই সময়ে দুজন যেন book করতে না পারেন সেই নিয়ম, pagination আর test। Docker দিয়ে চালান, deploy করুন, আর এমন API documentation লিখুন যা অচেনা কেউও পড়ে বুঝতে পারেন।'],
    questions: [
        { q: ['What is the difference between PUT and PATCH?', 'PUT আর PATCH-এর মধ্যে তফাত কী?'], a: ['PUT replaces the whole resource with what you send. PATCH changes only the fields you send. Repeating the same PUT gives the same result.', 'PUT পুরো জিনিসটিই পাঠানো data দিয়ে বদলে দেয়। PATCH শুধু পাঠানো field-গুলো বদলায়। একই PUT বারবার পাঠালেও ফল একই থাকে।'] },
        { q: ['A query became slow after the table grew. What do you do?', 'Table বড় হওয়ার পর একটি query ধীর হয়ে গেছে। কী করবেন?'], a: ['I read the query plan with EXPLAIN. If it scans the whole table, I check the columns in WHERE and JOIN and try an index, then measure again. I also check that the code does not send one query per row.', 'EXPLAIN দিয়ে query plan দেখি। পুরো table পড়া হলে WHERE আর JOIN-এর column-এ index দিয়ে দেখি, তারপর আবার মাপি। প্রতিটি সারির জন্য আলাদা query চলছে কি না, তা-ও দেখি।'] },
        { q: ['How should passwords be stored?', 'Password কীভাবে জমা রাখা উচিত?'], a: ['Only as a salted hash from a slow algorithm such as Argon2 or bcrypt. At login I hash the typed password the same way and compare. Nobody, including us, can read the original.', 'Argon2 বা bcrypt-এর মতো ধীর algorithm দিয়ে hash করে রাখি, সঙ্গে salt থাকে। Login-এর সময় লেখা password-টি একইভাবে hash করে মিলিয়ে দেখি। আসল password কেউ পড়তে পারেন না, আমরাও না।'] },
        { q: ['How do you stop two people from booking the same seat?', 'দুজন যাতে একই আসন book করতে না পারেন, তার জন্য কী করবেন?'], a: ['With a UNIQUE constraint on the seat and the trip, inside a transaction. The database refuses the second insert and the API answers 409. Checking first in code is not enough, because both checks can pass at the same moment.', 'Transaction-এর ভেতরে কাজটি করি, আর আসন ও trip একসঙ্গে নিয়ে একটি UNIQUE constraint দিই। দ্বিতীয় insert এলে database তা ফিরিয়ে দেয়, আর API 409 জানায়। শুধু code-এ আগে দেখে নিলে হয় না, কারণ একই মুহূর্তে দুজনই ফাঁকা দেখতে পারেন।'] },
        { q: ['What do you write in logs, and what do you never write?', 'Log-এ কী লিখবেন, আর কোনটি কখনো লিখবেন না?'], a: ['Time, level, a request id, the route, the result and the error. Never passwords, tokens, card numbers or full personal data.', 'লিখব সময়, level, request id, route, ফল আর error। Password, token, card-এর নম্বর বা কারও পুরো ব্যক্তিগত তথ্য কখনো লিখব না।'] }
    ],
    labs: [
        { id: 'books-api', type: 'request', minutes: 15, title: ['Speak REST with a library', 'একটি library-র সঙ্গে REST-এ কথা বলুন'],
            goal: ['Shapla Library is a made-up library with a small, well-designed API. You get one example request. Work out the others from the rules of REST.', 'Shapla Library একটি কাল্পনিক library। এর API ছোট আর গোছানো। একটি request উদাহরণ হিসেবে দেওয়া আছে। REST-এর নিয়ম ভেবে বাকিগুলো আপনি লিখুন।'],
            learn: ['/books is the whole shelf and /books/3 is one book. The method says what you want to do with it. A body needs the header Content-Type: application/json and an empty line before it.', '/books মানে পুরো তাক, আর /books/3 মানে একটি বই। Method বলে দেয় আপনি কী করতে চান। Body পাঠাতে হলে Content-Type: application/json header লাগে, আর body-র আগে একটি ফাঁকা লাইন।'],
            state: { next: 5, books: [{ id: 1, title: 'River and rain', author: 'Nila Sen', copies: 3 }, { id: 2, title: 'Small circuits', author: 'Omar Faruk', copies: 1 }, { id: 3, title: 'Night train', author: 'Nila Sen', copies: 0 }, { id: 4, title: 'Old maps', author: 'Tania Roy', copies: 2 }] },
            saved: [{ name: ['See the shelf', 'তাক দেখুন'], raw: 'GET /books HTTP/1.1\nHost: library.example' }, { name: ['A request with a body', 'Body-সহ request'], raw: 'POST /echo HTTP/1.1\nHost: library.example\nContent-Type: application/json\n\n{"title":"...","author":"...","copies":1}' }],
            server(req, s) {
                const json = { 'content-type': 'application/json' }, reply = (status, body, headers) => ({ status, headers: { ...json, ...headers }, body }), m = req.path.match(/^\/books(?:\/(\d+))?\/?$/);
                if (req.path === '/echo') return reply(200, { you_sent: req.json ?? req.body });
                if (!m) return reply(404, { error: 'No such path. The collection is /books' });
                const id = m[1] && Number(m[1]), at = s.books.findIndex(b => b.id === id), wrong = allow => reply(405, { error: req.method + ' is not allowed on ' + req.path }, { allow });
                const read = all => { if (!req.json || typeof req.json !== 'object' || Array.isArray(req.json)) return [null, reply(req.jsonError ? 400 : 415, { error: req.jsonError ? 'The JSON cannot be read' : 'Send JSON, with Content-Type: application/json' })]; const out = {}, bad = []; for (const [k, ok] of [['title', v => typeof v === 'string' && v.trim()], ['author', v => typeof v === 'string' && v.trim()], ['copies', v => Number.isInteger(v) && v >= 0]]) { if (k in req.json ? !ok(req.json[k]) : all) bad.push(k); else if (k in req.json) out[k] = req.json[k]; } if (bad.length || !Object.keys(out).length) return [null, reply(422, { error: 'Check these fields', fields: bad })]; return [out]; };
                if (!id) {
                    if (req.method === 'GET') return reply(200, s.books.filter(b => !req.query.author || b.author.toLowerCase() === req.query.author.toLowerCase()));
                    if (req.method === 'POST') { const [data, error] = read(true); if (error) return error; const book = { id: s.next++, ...data }; s.books.push(book); return reply(201, book, { location: '/books/' + book.id }); }
                    return wrong('GET, POST');
                }
                if (at < 0) return reply(404, { error: 'No book with id ' + id });
                if (req.method === 'GET') return reply(200, s.books[at]);
                if (req.method === 'DELETE') { s.books.splice(at, 1); return { status: 204, body: '' }; }
                if (req.method === 'PATCH' || req.method === 'PUT') { const [data, error] = read(req.method === 'PUT'); if (error) return error; s.books[at] = { ...s.books[at], ...data }; return reply(200, s.books[at]); }
                return wrong('GET, PUT, PATCH, DELETE');
            },
            tasks: [
                { text: ['Read only book number 2', 'শুধু ২ নম্বর বইটি পড়ুন'], hint: ['Add the id to the path: /books/2', 'Path-এর শেষে id দিন: /books/2'], check: c => c.req.method === 'GET' && c.req.path === '/books/2' && c.res.status === 200 },
                { text: ['List only the books by Nila Sen', 'শুধু Nila Sen-এর বইগুলো আনুন'], hint: ['A filter belongs in the query string: ?author=...', 'Filter লিখতে হয় query string-এ: ?author=...'], check: c => c.req.method === 'GET' && c.req.path === '/books' && c.res.body.length === 2 && c.res.body.every(b => b.author === 'Nila Sen') },
                { text: ['Add a new book and get 201', 'নতুন একটি বই যোগ করুন, উত্তর আসবে 201'], hint: ['POST to the collection, without an id. The server chooses the id and tells you in Location.', 'Id ছাড়া পুরো তাকের path-এ POST করুন। Server নিজেই id দেয়, আর Location-এ তা জানিয়ে দেয়।'], check: c => c.req.method === 'POST' && c.res.status === 201 },
                { text: ['Two copies of book 3 arrived. Change only its copies', '৩ নম্বর বইয়ের কপি এখন দুটি। শুধু copies বদলান'], hint: ['One method changes a part and leaves the rest. PUT would ask for all fields.', 'একটি method আছে, যা শুধু একটি অংশ বদলায় আর বাকিটা যেমন আছে রেখে দেয়। PUT দিলে সব field পাঠাতে হবে।'], check: c => c.req.method === 'PATCH' && c.req.path === '/books/3' && c.res.status === 200 && c.res.body.copies === 2 && c.res.body.title === 'Night train' },
                { text: ['Remove book 4, then ask for it again and read the answer', '৪ নম্বর বইটি মুছুন, তারপর আবার চেয়ে দেখুন কী উত্তর আসে'], hint: ['204 means done, with nothing to say. What should GET answer after that?', '204 মানে কাজ হয়েছে, আর কিছু বলার নেই। তাহলে এরপর GET করলে কী উত্তর আসা উচিত?'], check: c => c.req.method === 'GET' && c.req.path === '/books/4' && c.res.status === 404 && c.log.some(x => x.req.method === 'DELETE' && x.res.status === 204) },
                { text: ['Try to DELETE the whole shelf. Find the header that says what is allowed', 'পুরো তাকটিই DELETE করার চেষ্টা করুন। কী কী করা যায়, তা কোন header-এ লেখা আছে দেখুন'], hint: ['Send DELETE /books and look at the Allow header.', 'DELETE /books পাঠান, আর Allow header-টি পড়ুন।'], check: c => c.req.method === 'DELETE' && c.res.status === 405 }],
            solution: ['GET /books/2 HTTP/1.1\nHost: library.example', 'GET /books?author=Nila Sen HTTP/1.1\nHost: library.example', 'POST /books HTTP/1.1\nHost: library.example\nContent-Type: application/json\n\n{"title":"Tea notes","author":"Rafi Das","copies":2}', 'PATCH /books/3 HTTP/1.1\nHost: library.example\nContent-Type: application/json\n\n{"copies":2}', 'DELETE /books/4 HTTP/1.1\nHost: library.example', 'GET /books/4 HTTP/1.1\nHost: library.example', 'DELETE /books HTTP/1.1\nHost: library.example'],
            after: ['You guessed most of this API from one example. That is the value of common rules: a new developer can do the same with yours.', 'একটি উদাহরণ দেখেই আপনি API-র বেশির ভাগ বুঝে ফেলেছেন। সবার চেনা নিয়ম মানলে এটাই লাভ: আপনার API-ও নতুন কেউ এভাবেই বুঝবেন।'] },
        { id: 'shop-orders', type: 'sql', minutes: 20, title: ['Answer a shop’s questions with SQL', 'SQL দিয়ে দোকানের প্রশ্নের উত্তর দিন'],
            goal: ['A made-up craft shop has four tables: customers, products, orders and order_items. The owner asks questions, and at the end you place an order safely.', 'একটি কাল্পনিক হস্তশিল্পের দোকানে চারটি table আছে: customers, products, orders আর order_items। মালিক প্রশ্ন করবেন, আপনি উত্তর বের করবেন। শেষে নিরাপদে একটি নতুন order বসাবেন।'],
            learn: ['Join tables where a foreign key meets its primary key: orders.customer_id = customers.id. The price is stored in order_items too, because prices change later.', 'এক table-এর foreign key যেখানে আরেক table-এর primary key-র সঙ্গে মেলে, সেখানে জুড়ুন: orders.customer_id = customers.id। দাম পরে বদলাতে পারে, তাই order_items-এও দাম লেখা থাকে।'],
            seed: `CREATE TABLE customers(id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT);
CREATE TABLE products(id INTEGER PRIMARY KEY, name TEXT NOT NULL, price INT NOT NULL, stock INT NOT NULL CHECK(stock >= 0));
CREATE TABLE orders(id INTEGER PRIMARY KEY, customer_id INT NOT NULL REFERENCES customers(id), status TEXT NOT NULL, day TEXT NOT NULL);
CREATE TABLE order_items(order_id INT NOT NULL REFERENCES orders(id), product_id INT NOT NULL REFERENCES products(id), qty INT NOT NULL CHECK(qty > 0), price INT NOT NULL);
INSERT INTO customers VALUES(1,'Rima','Sylhet'),(2,'Karim','Dhaka'),(3,'Joya','Khulna'),(4,'Tomal','Dhaka');
INSERT INTO products VALUES(1,'Clay mug',250,8),(2,'Jute bag',400,5),(3,'Bamboo lamp',1200,2),(4,'Nakshi cover',900,4);
INSERT INTO orders VALUES(101,1,'paid','2026-11-02'),(102,2,'paid','2026-11-05'),(103,1,'cancelled','2026-11-09'),(104,4,'paid','2026-11-12');
INSERT INTO order_items VALUES(101,1,2,230),(101,2,1,400),(102,3,1,1200),(103,4,1,900),(104,1,3,250),(104,2,2,400);`,
            starter: 'SELECT * FROM orders;',
            tasks: [
                { text: ['Show the order id and the customer’s name for every paid order', 'টাকা দেওয়া হয়েছে (paid) এমন প্রতিটি order-এর id আর ক্রেতার নাম দেখান'], hint: ['SELECT o.id, c.name FROM orders o JOIN customers c ON ... WHERE ...', 'SELECT o.id, c.name FROM orders o JOIN customers c ON ... WHERE ...'], want: "SELECT o.id, c.name FROM orders o JOIN customers c ON c.id = o.customer_id WHERE o.status = 'paid'" },
                { text: ['Name the customers who have never ordered', 'যাঁরা কখনো order করেননি, তাঁদের নাম দেখান'], hint: ['Use LEFT JOIN from customers to orders, then keep rows where the order id IS NULL.', 'customers থেকে orders-এ LEFT JOIN দিন, তারপর শুধু সেই সারিগুলো রাখুন যেখানে order-এর id IS NULL।'], want: 'SELECT c.name FROM customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE o.id IS NULL' },
                { text: ['Show each paid order’s id and total, biggest total first', 'প্রতিটি paid order-এর id আর মোট টাকা দেখান, বেশি থেকে কম'], hint: ['Join orders with order_items, SUM(qty * price), GROUP BY the order, ORDER BY the total DESC.', 'orders-এর সঙ্গে order_items জুড়ুন, SUM(qty * price) নিন, order ধরে GROUP BY করুন, আর মোট টাকা ধরে ORDER BY DESC দিন।'], ordered: true, want: "SELECT o.id, SUM(i.qty * i.price) AS total FROM orders o JOIN order_items i ON i.order_id = o.id WHERE o.status = 'paid' GROUP BY o.id ORDER BY total DESC" },
                { text: ['Show each product name with 3 or more units sold in paid orders, and the units', 'Paid order-গুলোতে যেসব পণ্য ৩টি বা তার বেশি বিক্রি হয়েছে, তাদের নাম আর সংখ্যা দেখান'], hint: ['Join three tables. WHERE filters rows before grouping, HAVING filters groups after it.', 'তিনটি table জুড়ুন। WHERE সারি বাছে group করার আগে, আর HAVING group বাছে group করার পরে।'], want: "SELECT p.name, SUM(i.qty) FROM order_items i JOIN orders o ON o.id = i.order_id JOIN products p ON p.id = i.product_id WHERE o.status = 'paid' GROUP BY p.id HAVING SUM(i.qty) >= 3" },
                { text: ['Joya (3) buys 2 bamboo lamps for 1200 each. Add order 105 and its item, and reduce the stock, in one transaction', 'Joya (৩) ১২০০ টাকা দরে ২টি bamboo lamp কিনেছেন। এক transaction-এ order 105 আর তার item যোগ করুন, stock-ও কমান'], hint: ['BEGIN; then two INSERTs and one UPDATE products SET stock = stock - 2; then COMMIT;', 'BEGIN; লিখুন, তারপর দুটি INSERT আর একটি UPDATE products SET stock = stock - 2; সবশেষে COMMIT;'], solution: "BEGIN;\nINSERT INTO orders VALUES(105, 3, 'paid', '2026-11-20');\nINSERT INTO order_items VALUES(105, 3, 2, 1200);\nUPDATE products SET stock = stock - 2 WHERE id = 3;\nCOMMIT;", check: ({ query, run }) => /begin/i.test(query) && /commit/i.test(query) && run('SELECT customer_id FROM orders WHERE id = 105')[0][0] === 3 && String(run('SELECT product_id, qty, price FROM order_items WHERE order_id = 105')) === '3,2,1200' && run('SELECT stock FROM products WHERE id = 3')[0][0] === 0 },
                { text: ['Finding orders by customer reads the whole table. Add an index, then prove that it is used', 'একজন ক্রেতার order খুঁজতে এখন পুরো table পড়তে হয়। একটি index দিন, তারপর দেখান যে সেটি কাজে লাগছে'], hint: ['CREATE INDEX idx_customer ON orders(customer_id); then EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 1; Look for SCAN or SEARCH.', 'CREATE INDEX idx_customer ON orders(customer_id); লিখুন, তারপর EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 1; চালান। SCAN লেখা এল নাকি SEARCH, দেখুন।'], solution: 'CREATE INDEX idx_customer ON orders(customer_id);\nEXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 1;', check: ({ rows, query }) => /explain/i.test(query) && rows.some(r => /SEARCH.*USING.*INDEX/i.test(r.join(' ')) && /customer_id/i.test(r.join(' '))) }],
            after: ['Now try to sell one more lamp: the CHECK on stock refuses it. When code and database both guard the rule, one mistake does not reach the customer.', 'এবার আরও একটি lamp বিক্রি করার চেষ্টা করুন: stock-এর CHECK তা হতে দেবে না। একই নিয়ম code আর database দুই জায়গায় থাকলে একটি ভুল ক্রেতা পর্যন্ত পৌঁছায় না।'] },
        { id: 'check-booking', type: 'code', minutes: 15, title: ['Write the gatekeeper of an API', 'API-র দরজায় একজন পাহারাদার বসান'], fn: 'checkBooking',
            goal: ['A practice bus service receives bookings as JSON. Some are wrong, and one person tries to make themselves an admin. Write the function that decides what gets in.', 'অনুশীলনের একটি বাস সেবায় booking আসে JSON হয়ে। কয়েকটিতে ভুল আছে, আর একজন নিজেকে admin বানাতে চাইছেন। কোনটি ভেতরে ঢুকবে, তা ঠিক করার function-টি লিখুন।'],
            learn: ['Check the kind of value first, then its range. Build the saved object yourself, field by field. Never save the body as it came.', 'আগে দেখুন মানটি কী ধরনের, তারপর দেখুন সীমার ভেতরে আছে কি না। যে object জমা রাখবেন, তা একটি একটি field দিয়ে নিজে বানান। যা এসেছে, তা সরাসরি জমা রাখবেন না।'],
            starter: `// Rules
//   body   must be an object, otherwise { status: 400 }
//   name   text, 2 to 60 characters after trimming
//   phone  11 digits: 01, then 3 to 9, then 8 more digits
//   seats  a whole number from 1 to 4 (a number, not text)
// Wrong fields:  { status: 422, errors: ['phone', 'seats'] }   (in the order above)
// All good:      { status: 201, saved: { name, phone, seats } }
function checkBooking(body) {
  const errors = [];
  if (!body.name) errors.push('name');
  // TODO: phone and seats
  if (errors.length) return { status: 422, errors };
  return { status: 201, saved: body };
}`,
            solution: `function checkBooking(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return { status: 400 };
  const errors = [];
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  if (name.length < 2 || name.length > 60) errors.push('name');
  if (typeof body.phone !== 'string' || !/^01[3-9]\\d{8}$/.test(body.phone)) errors.push('phone');
  if (!Number.isInteger(body.seats) || body.seats < 1 || body.seats > 4) errors.push('seats');
  if (errors.length) return { status: 422, errors };
  return { status: 201, saved: { name, phone: body.phone, seats: body.seats } };
}`,
            tests: [
                { label: ['A good booking is saved, with spaces trimmed', 'ঠিক booking জমা হয়, আর বাড়তি space বাদ যায়'], args: [{ name: '  Rima Das ', phone: '01700000000', seats: 2 }], want: { status: 201, saved: { name: 'Rima Das', phone: '01700000000', seats: 2 } } },
                { label: ['All wrong fields are reported together', 'যত field ভুল, সব একসঙ্গে জানানো হয়'], args: [{ name: 'A', phone: '12345', seats: 9 }], want: { status: 422, errors: ['name', 'phone', 'seats'] } },
                { label: ['A missing body gives 400 and no crash', 'Body না থাকলে 400 আসে, program বন্ধ হয়ে যায় না'], args: [null], want: { status: 400 } },
                { label: ['A list is not a booking', 'একটি তালিকা পাঠালে তা booking হিসেবে নেওয়া হয় না'], args: [[1, 2]], want: { status: 400 } },
                { label: ['Seats "2" sent as text is refused', 'Seats "2" (লেখা হিসেবে) পাঠালে নেওয়া হয় না'], args: [{ name: 'Karim', phone: '01800000000', seats: '2' }], want: { status: 422, errors: ['seats'] } },
                { label: ['Half a seat is refused', 'অর্ধেক আসন book করা যায় না'], args: [{ name: 'Karim', phone: '01800000000', seats: 2.5 }], want: { status: 422, errors: ['seats'] } },
                { label: ['The phone number has nothing extra at the end', 'Phone নম্বরের শেষে বাড়তি কিছু থাকলে চলবে না'], args: [{ name: 'Karim', phone: '01800000000; DROP', seats: 1 }], want: { status: 422, errors: ['phone'] } },
                { label: ['isAdmin and price are not saved', 'isAdmin আর price কখনো জমা হয় না'], args: [{ name: 'Sly', phone: '01900000000', seats: 1, isAdmin: true, price: 0 }], want: { status: 201, saved: { name: 'Sly', phone: '01900000000', seats: 1 } } }],
            after: ['Saving extra fields by accident is called mass assignment. Libraries such as Zod, Pydantic or Laravel’s validator write these checks shorter, but you decide the rules.', 'ভুল করে বাড়তি field জমা হয়ে গেলে তাকে বলে mass assignment। Zod, Pydantic বা Laravel validator দিয়ে এসব যাচাই ছোট করে লেখা যায়, কিন্তু নিয়মগুলো ঠিক করতে হয় আপনাকেই।'] },
        { id: 'clinic-token', type: 'request', minutes: 12, title: ['Follow a token through a clinic', 'একটি token নিয়ে ক্লিনিকে ঢুকুন'],
            goal: ['A made-up clinic API gives you a token at login. Your practice account is rima with password mango-42. Test whether its protection really works.', 'একটি কাল্পনিক ক্লিনিকের API-তে login করলে token পাওয়া যায়। আপনার অনুশীলনের account: rima, password: mango-42। এর সুরক্ষা সত্যিই কাজ করে কি না, দেখুন।'],
            learn: ['Send a token like this: Authorization: Bearer THE_TOKEN. This practice token is name.role.number.signature. A real JWT also carries readable data and a signature.', 'Token পাঠাতে হয় এভাবে: Authorization: Bearer আপনার_TOKEN। অনুশীলনের token দেখতে এমন: name.role.number.signature। আসল JWT-তেও কিছু তথ্য থাকে যা পড়া যায়, আর থাকে একটি signature।'],
            state: { logins: 0, ended: [] },
            saved: [{ name: ['Log in', 'Login'], raw: 'POST /login HTTP/1.1\nHost: clinic.example\nContent-Type: application/json\n\n{"user":"rima","password":"mango-42"}' }, { name: ['My appointments', 'আমার appointment'], raw: 'GET /appointments HTTP/1.1\nHost: clinic.example\nAuthorization: Bearer PASTE_YOUR_TOKEN' }, { name: ['All patients', 'সব রোগী'], raw: 'GET /admin/patients HTTP/1.1\nHost: clinic.example\nAuthorization: Bearer PASTE_YOUR_TOKEN' }, { name: ['Log out', 'Logout'], raw: 'POST /logout HTTP/1.1\nHost: clinic.example\nAuthorization: Bearer PASTE_YOUR_TOKEN' }],
            server(req, s) {
                // A toy signature for the lab. Real servers use HMAC or public-key signatures.
                const sign = text => { let h = 7; for (const c of text + '|clinic-secret') h = (h * 33 + c.charCodeAt(0)) >>> 0; return h.toString(36); };
                const users = { rima: { password: 'mango-42', role: 'patient' }, doctor: { password: 'not-for-you', role: 'admin' } }, say = (status, body, headers) => ({ status, body, headers: { 'content-type': 'application/json', ...headers } });
                if (req.path === '/login') { if (req.method !== 'POST') return say(405, { error: 'Use POST' }); const { user, password } = req.json || {}, u = Object.hasOwn(users, String(user)) && users[user]; if (!u || u.password !== password) return say(401, { error: 'Wrong user name or password' }); const body = `${user}.${u.role}.${++s.logins}`; return say(200, { token: `${body}.${sign(body)}` }); }
                if (!['/appointments', '/admin/patients', '/logout'].includes(req.path)) return say(404, { error: 'Not found' });
                const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '').trim(), p = token.split('.'), no = why => say(401, { error: why }, { 'www-authenticate': 'Bearer' });
                if (!token) return no('Log in first'); if (p.length !== 4) return no('This is not a token'); if (sign(p.slice(0, 3).join('.')) !== p[3]) return no('The signature does not match. This token was changed'); if (s.ended.includes(token)) return no('You logged out. This token has ended');
                if (req.path === '/logout') { s.ended.push(token); return { status: 204, body: '' }; }
                if (req.path === '/admin/patients') return p[1] === 'admin' ? say(200, { patients: ['Rima', 'Karim', 'Joya'] }) : say(403, { error: 'You are ' + p[0] + ', but this page is for admins' });
                return say(200, { patient: p[0], appointments: [{ day: '2027-01-10', time: '10:30', doctor: 'Dr. Practice' }] });
            },
            tasks: [
                { text: ['Ask for the appointments without a token', 'Token ছাড়াই appointment দেখতে চান'], hint: ['Use the second saved request and delete its Authorization line.', 'জমা রাখা দ্বিতীয় request-টি নিন, আর Authorization লাইনটি মুছে দিন।'], check: c => c.req.path === '/appointments' && !c.req.headers.authorization && c.res.status === 401 },
                { text: ['Log in, then see your appointments with the token', 'Login করুন, তারপর token দিয়ে নিজের appointment দেখুন'], hint: ['Copy the token from the login answer in place of PASTE_YOUR_TOKEN.', 'Login-এর উত্তর থেকে token কপি করে PASTE_YOUR_TOKEN-এর জায়গায় বসান।'], check: c => c.req.path === '/appointments' && c.res.status === 200 },
                { text: ['With the same token, ask for all patients and get 403', 'একই token দিয়ে সব রোগীর তালিকা চান, উত্তর আসবে 403'], hint: ['The server knows you now. Compare this answer with the 401 from before.', 'Server এখন আপনাকে চেনে। এই উত্তরটি আগের 401-এর সঙ্গে মিলিয়ে দেখুন।'], check: c => c.res.status === 403 },
                { text: ['Change “patient” to “admin” inside the token and try again', 'Token-এর ভেতরে “patient” বদলে “admin” লিখুন, তারপর আবার চেষ্টা করুন'], hint: ['Edit only the second part of the token. Read the error.', 'Token-এর শুধু দ্বিতীয় অংশটি বদলান। তারপর error-টি পড়ুন।'], check: c => c.req.path === '/admin/patients' && /\.admin\./.test(c.req.headers.authorization || '') && c.res.status === 401 },
                { text: ['Log out, then try your old token once more', 'Logout করুন, তারপর পুরোনো token দিয়ে আবার চেষ্টা করুন'], hint: ['POST /logout with the token, then GET /appointments with the same token.', 'Token-সহ POST /logout পাঠান, তারপর একই token দিয়ে GET /appointments।'], check: c => c.req.path === '/appointments' && /logged out/.test(c.res.text) }],
            solution: ['GET /appointments HTTP/1.1\nHost: clinic.example', 'POST /login HTTP/1.1\nHost: clinic.example\nContent-Type: application/json\n\n{"user":"rima","password":"mango-42"}', 'GET /appointments HTTP/1.1\nAuthorization: Bearer rima.patient.1.iesa0j', 'GET /admin/patients HTTP/1.1\nAuthorization: Bearer rima.patient.1.iesa0j', 'GET /admin/patients HTTP/1.1\nAuthorization: Bearer rima.admin.1.iesa0j', 'POST /logout HTTP/1.1\nAuthorization: Bearer rima.patient.1.iesa0j', 'GET /appointments HTTP/1.1\nAuthorization: Bearer rima.patient.1.iesa0j'],
            after: ['The role was readable, but the signature protected it. Logout worked only because this server keeps a list of ended tokens. Many systems use short-lived tokens for the same reason.', 'Role পড়া যাচ্ছিল, কিন্তু signature থাকায় কেউ তা বদলাতে পারেননি। Logout কাজ করেছে, কারণ এই server বন্ধ হয়ে যাওয়া token-এর একটি তালিকা রাখে। এই কারণেই অনেক system এমন token দেয়, যা অল্প সময় চলে।'] },
        { id: 'rate-limit', type: 'code', minutes: 15, title: ['Stop one user from flooding the API', 'একজন যেন request পাঠিয়ে সবাইকে আটকে না দেন'], fn: 'limiter',
            goal: ['A practice weather API slows down because one script asks hundreds of times a minute. Write a limiter that is fair to everyone else.', 'অনুশীলনের একটি আবহাওয়ার API ধীর হয়ে গেছে, কারণ একটি script মিনিটে শত শত request পাঠাচ্ছে। এমন একটি limiter লিখুন, যাতে বাকিরাও ঠিকমতো ব্যবহার করতে পারেন।'],
            learn: ['Keep the times of each user’s accepted requests. For a new one, drop the times that are too old, count the rest, then decide. This is called a sliding window.', 'প্রত্যেক ব্যবহারকারীর কোন কোন request কখন নেওয়া হয়েছে, মনে রাখুন। নতুন request এলে বেশি পুরোনো সময়গুলো বাদ দিন, বাকিগুলো গুনুন, তারপর ঠিক করুন নেবেন কি না। একে বলে sliding window।'],
            starter: `// requests: [{ user: 'rima', at: 1000 }, ...] in time order, at is in milliseconds
// Return one status for each request: 200 (accepted) or 429 (too many).
// A user may have at most "limit" accepted requests in the last "windowMs".
// A request exactly windowMs old no longer counts. Refused requests do not count.
function limiter(requests, limit, windowMs) {
  let count = 0;
  return requests.map(r => {
    count++;
    return count <= limit ? 200 : 429;
  });
}`,
            solution: `function limiter(requests, limit, windowMs) {
  const accepted = {};
  return requests.map(({ user, at }) => {
    const recent = (accepted[user] || []).filter(t => at - t < windowMs);
    const ok = recent.length < limit;
    if (ok) recent.push(at);
    accepted[user] = recent;
    return ok ? 200 : 429;
  });
}`,
            tests: [
                { label: ['The third quick request is refused', 'তাড়াতাড়ি পাঠানো তৃতীয় request ফেরত যায়'], args: [[{ user: 'rima', at: 0 }, { user: 'rima', at: 100 }, { user: 'rima', at: 200 }], 2, 1000], want: [200, 200, 429] },
                { label: ['One user’s flood does not block another user', 'একজন অনেক request পাঠালেও অন্যজন আটকান না'], args: [[{ user: 'bot', at: 0 }, { user: 'bot', at: 1 }, { user: 'bot', at: 2 }, { user: 'rima', at: 3 }], 1, 1000], want: [200, 429, 429, 200] },
                { label: ['After the window passes, the user may ask again', 'সময় পার হলে আবার request পাঠানো যায়'], args: [[{ user: 'rima', at: 0 }, { user: 'rima', at: 999 }, { user: 'rima', at: 1000 }], 1, 1000], want: [200, 429, 200] },
                { label: ['The window slides: a burst around a full second is still caught', 'Window সময়ের সঙ্গে সরে, তাই সেকেন্ড বদলানোর ঠিক আগে-পরে অনেক request এলেও ধরা পড়ে'], args: [[{ user: 'rima', at: 900 }, { user: 'rima', at: 950 }, { user: 'rima', at: 1050 }, { user: 'rima', at: 1900 }], 2, 1000], want: [200, 200, 429, 200] },
                { label: ['Refused requests do not extend the punishment', 'ফেরত যাওয়া request-এর জন্য অপেক্ষা আরও বাড়ে না'], args: [[{ user: 'rima', at: 0 }, { user: 'rima', at: 600 }, { user: 'rima', at: 1100 }], 1, 1000], want: [200, 429, 200] }],
            after: ['With several servers, the counts must live in one shared place, often Redis. Send a Retry-After header too, so that a polite client knows how long to wait.', 'কয়েকটি server থাকলে হিসাবটি এক জায়গায় রাখতে হয়, সাধারণত Redis-এ। সঙ্গে Retry-After header পাঠান, তাহলে ভদ্র client জানতে পারে কতক্ষণ অপেক্ষা করতে হবে।'] },
        { id: 'failed-release', type: 'terminal', minutes: 15, title: ['The release broke the booking app', 'Release-এর পর booking অ্যাপ বন্ধ'],
            goal: ['You are on duty for a practice clinic app. The new version went out five minutes ago and nobody can book. Find out why, repair it, and prove that it works.', 'আপনি অনুশীলনের একটি ক্লিনিকের অ্যাপের দায়িত্বে আছেন। পাঁচ মিনিট আগে নতুন version গেছে, আর এখন কেউ book করতে পারছেন না। কারণ খুঁজে বের করুন, ঠিক করুন, আর দেখান যে এখন কাজ করছে।'],
            learn: ['Work in this order: look from outside, read the log, make one change, check again. Special commands here: curl URL, app restart, app migrate.', 'এই ক্রমে এগোন: বাইরে থেকে দেখুন, log পড়ুন, একটি জিনিস বদলান, আবার দেখুন। এখানে বিশেষ কয়েকটি command আছে: curl URL, app restart, app migrate।'],
            state: { up: false, migrated: false, checked: false },
            files: {
                'README.txt': 'Clinic app\nHealth page:  curl http://clinic.example/health\nBookings:     curl http://clinic.example/bookings\nSettings:     app/.env  (the list of needed names is in app/.env.example)\nLog:          log/app.log\nAfter changing settings:  app restart\nAfter a new version:      app migrate   (updates the database tables)\n',
                'app/.env': 'PORT=8080\nDATABASE_URL=postgres://app@db.example/clinic\n',
                'app/.env.example': 'PORT=8080\nDB_URL=postgres://app@db.example/clinic\n',
                'app/migrations/007_add_reminder.sql': 'ALTER TABLE bookings ADD COLUMN reminder TEXT;\n',
                'log/app.log': '10:00:01 INFO  version 41 started\n10:12:44 INFO  POST /bookings 201\n10:15:02 DEBUG login body user=rima password=mango-42\n10:20:00 INFO  version 42 starting\n10:20:01 ERROR missing setting DB_URL (renamed from DATABASE_URL in version 42)\n10:20:01 INFO  app stopped\n'
            },
            commands: {
                app(args, ctx) {
                    const log = line => ctx.write('log/app.log', ctx.read('log/app.log') + line + '\n'), ok = /^DB_URL=postgres:\/\/app@db\.example\/clinic\s*$/m.test(ctx.read('app/.env') || '');
                    if (args[0] === 'restart') { ctx.state.up = ok; log(ok ? '10:31:00 INFO  version 42 started' : '10:30:00 ERROR missing setting DB_URL'); return ok ? 'version 42 started' : 'version 42 stopped. See log/app.log'; }
                    if (args[0] === 'migrate') { if (!ok) return 'Cannot reach the database: DB_URL is missing'; if (ctx.state.migrated) return 'Nothing to do'; ctx.state.migrated = true; log('10:33:00 INFO  ran 007_add_reminder.sql'); return 'Ran 007_add_reminder.sql'; }
                    return 'Use: app restart   or   app migrate';
                },
                curl(args, ctx) {
                    const url = args.find(a => /clinic\.example/.test(a)) || '', path = url.replace(/^(https?:\/\/)?clinic\.example/, '') || '/', s = ctx.state;
                    if (!url) return 'curl: this lab only knows http://clinic.example';
                    if (!s.up) return 'HTTP 502 Bad Gateway\nThe app is not answering';
                    if (path === '/health') return 'HTTP 200 OK\n{"app":"ok","database":"ok","version":42}';
                    if (path === '/bookings') { if (s.migrated) return 'HTTP 200 OK\n[{"id":1,"name":"Rima","reminder":null}]'; ctx.write('log/app.log', ctx.read('log/app.log') + '10:32:00 ERROR GET /bookings: column "reminder" does not exist\n'); return 'HTTP 500 Internal Server Error\n{"error":"Something went wrong"}'; }
                    return 'HTTP 404 Not Found';
                }
            },
            tasks: [
                { text: ['See the problem the way a user does: call the health page', 'ব্যবহারকারী যা দেখছেন, সমস্যাটি সেভাবে দেখুন: health page খুলুন'], hint: ['README.txt has the address. Type cat README.txt first.', 'ঠিকানাটি README.txt-এ আছে। আগে cat README.txt লিখুন।'], check: c => /^curl/.test(c.cmd) && /502/.test(c.out) },
                { text: ['Show only the ERROR lines of the log', 'Log থেকে শুধু ERROR লেখা লাইনগুলো দেখান'], hint: ['grep ERROR log/app.log', 'grep ERROR log/app.log'], check: c => /missing setting DB_URL/.test(c.out) && !/INFO|DEBUG/.test(c.out) && /log/.test(c.cmd) },
                { text: ['Fix the setting and restart, so that health answers 200', 'Setting ঠিক করে restart দিন, যাতে health থেকে 200 আসে'], hint: ['Compare app/.env with app/.env.example. You can add a line: echo "NAME=value" >> app/.env', 'app/.env আর app/.env.example মিলিয়ে দেখুন। লাইন যোগ করতে লিখুন: echo "NAME=value" >> app/.env'], check: c => /health/.test(c.cmd) && /200 OK/.test(c.out) },
                { text: ['Health is fine, but do bookings work? Check, find the second cause and repair it', 'Health ঠিক আছে, কিন্তু booking কি চলছে? দেখুন, আর দ্বিতীয় কারণটি খুঁজে ঠিক করুন'], hint: ['Call /bookings, then look at the end of the log. A new column needs a migration.', '/bookings খুলে দেখুন, তারপর log-এর শেষটা পড়ুন। নতুন column-এর জন্য migration চালাতে হয়।'], check: c => /bookings/.test(c.cmd) && /200 OK/.test(c.out) },
                { text: ['One log line should never have been written. Submit its time, such as 10:00:01', 'Log-এর একটি লাইন কখনোই লেখা উচিত ছিল না। সেই লাইনের সময়টি submit করুন, যেমন 10:00:01'], hint: ['Look for something secret. Then: submit 10:..:..', 'গোপন কিছু লেখা হয়ে গেছে কি না খুঁজুন। তারপর লিখুন: submit 10:..:..'], check: c => c.answer === '10:15:02' }],
            solution: ['cat README.txt', 'curl http://clinic.example/health', 'grep ERROR log/app.log', 'cat app/.env.example', 'echo "DB_URL=postgres://app@db.example/clinic" >> app/.env', 'app restart', 'curl http://clinic.example/health', 'curl http://clinic.example/bookings', 'tail -n 2 log/app.log', 'app migrate', 'curl http://clinic.example/bookings', 'grep password log/app.log', 'submit 10:15:02'],
            after: ['A green health page did not mean that bookings worked. Next time, let the release run the migration and one real request by itself, and roll back when it fails. The leaked password must be changed.', 'Health page ঠিক দেখালেও booking চলছিল না। পরের বার release যেন নিজেই migration চালায় আর একটি আসল request পাঠিয়ে দেখে। কাজ না হলে যেন আগের version-এ ফিরে যায়। আর ফাঁস হওয়া password-টি অবশ্যই বদলাতে হবে।'] },
        { id: 'cursor-pages', type: 'sql', minutes: 30, title: ['Pages that never skip a post', 'এমন পেজ, যেখানে কোনো post বাদ পড়ে না'],
 goal: ['A made-up campus feed shows three posts at a time. New posts arrive while people scroll, and page numbers show some posts twice. Build cursor pages.', 'একটি কাল্পনিক campus feed-এ একবারে তিনটি post দেখা যায়। Scroll করতে করতেই নতুন post আসে, তাই page number ব্যবহার করলে কিছু post দুবার চোখে পড়ে। Cursor দিয়ে পেজ বানান।'],
 learn: ['A cursor remembers the last row you saw. The next page asks for rows after it in the same order. When two rows share a time, the id must break the tie, in the order and in the condition.', 'Cursor মনে রাখে শেষ কোন সারিটি দেখানো হয়েছে। পরের পেজে একই ক্রমে তার পরের সারিগুলো আসে। দুটি সারির সময় সমান হলে id দিয়ে ঠিক করতে হয় কোনটি আগে, ক্রমেও, শর্তেও।'],
 after: ['Cursors stay correct when rows arrive and stay fast with an index on (created_at, id). They cannot jump to page 57, and that is usually fine.', 'নতুন সারি এলেও cursor ঠিক থাকে, আর (created_at, id)-তে index থাকলে দ্রুতও চলে। তবে সরাসরি ৫৭ নম্বর পেজে যাওয়া যায় না। সাধারণত তার দরকারও হয় না।'],
 seed: `CREATE TABLE posts(id INTEGER PRIMARY KEY, author TEXT NOT NULL, created_at TEXT NOT NULL, hidden INTEGER NOT NULL DEFAULT 0);
INSERT INTO posts VALUES (1,'Rima','2026-05-01 09:00',0),(2,'Tareq','2026-05-01 09:05',0),(3,'Mitu','2026-05-01 09:05',0),(4,'Rima','2026-05-01 09:05',0),(5,'Jony','2026-05-01 09:10',1),(6,'Mitu','2026-05-01 09:12',0),(7,'Tareq','2026-05-01 09:15',0),(8,'Rima','2026-05-01 09:15',0),(9,'Jony','2026-05-01 09:20',0);`,
 starter: 'SELECT id, author, created_at FROM posts ORDER BY created_at DESC LIMIT 3;',
 tasks: [
 { text: ['First page: the three newest posts that are not hidden, newest first. With equal times, the bigger id comes first. Show id, author, created_at.', 'প্রথম পেজ: লুকানো নয় এমন সবচেয়ে নতুন তিনটি post, নতুনটি আগে। সময় সমান হলে বড় id আগে। id, author আর created_at দেখান।'], hint: ['ORDER BY can take two columns.', 'ORDER BY-তে দুটি column দেওয়া যায়।'], ordered: true, want: 'SELECT id, author, created_at FROM posts WHERE hidden=0 ORDER BY created_at DESC, id DESC LIMIT 3' },
 { text: ['The last post seen was id 7 at 2026-05-01 09:15. Get the next three.', 'শেষ দেখা post-এর id 7, সময় 2026-05-01 09:15। এর পরের তিনটি আনুন।'], hint: ['SQLite can compare pairs: (created_at, id) < (…, …).', 'SQLite একসঙ্গে দুটি মান মেলাতে পারে: (created_at, id) < (…, …)।'], ordered: true, want: `SELECT id, author, created_at FROM posts WHERE hidden=0 AND (created_at, id) < ('2026-05-01 09:15', 7) ORDER BY created_at DESC, id DESC LIMIT 3` },
 { text: ['Now the last post seen was id 3 at 09:05. Get the rest. A condition on time alone loses a post here.', 'এবার শেষ দেখা post-এর id 3, সময় 09:05। বাকিগুলো আনুন। শর্তে শুধু সময় দিলে এখানে একটি post বাদ পড়ে যায়।'], hint: ['Post 2 has the same minute as post 3.', 'Post 2 আর post 3 একই মিনিটে লেখা।'], ordered: true, want: `SELECT id, author, created_at FROM posts WHERE hidden=0 AND (created_at, id) < ('2026-05-01 09:05', 3) ORDER BY created_at DESC, id DESC LIMIT 3` },
 { text: ['The page needs to know if there is more. For the same cursor as task 2, show one row with one number: 1 if more than three posts remain, otherwise 0.', 'আরও post আছে কি না, পেজকে তা জানতে হবে। ২ নম্বর কাজের cursor-এর জন্য একটি সংখ্যা দেখান: তিনটির বেশি post বাকি থাকলে 1, না হলে 0।'], hint: ['Count at most four rows inside a subquery, then compare with 3.', 'Subquery-তে সবচেয়ে বেশি চারটি সারি গুনুন, তারপর দেখুন সংখ্যাটি 3-এর বেশি কি না।'], want: `SELECT COUNT(*) > 3 AS more FROM (SELECT 1 FROM posts WHERE hidden=0 AND (created_at, id) < ('2026-05-01 09:15', 7) LIMIT 4)` },
 { text: ['Create an index that matches the order, so the database can start reading at the cursor.', 'এমন একটি index বানান যা এই ক্রমের সঙ্গে মেলে, যাতে database সরাসরি cursor-এর জায়গা থেকে পড়তে পারে।'], hint: ['CREATE INDEX name ON posts(first, second);', 'CREATE INDEX name ON posts(first, second);'], check: ({ run }) => run(`SELECT name FROM sqlite_master WHERE type='index' AND tbl_name='posts' AND sql IS NOT NULL`).some(([n]) => { const c = run(`SELECT name FROM pragma_index_info('${String(n).replace(/'/g, "''")}')`).flat().join(); return c.startsWith('created_at,id') || c.startsWith('hidden,created_at,id'); }), solution: 'CREATE INDEX posts_feed ON posts(created_at, id);' }] },
        { id: 'job-queue', type: 'code', minutes: 55, title: ['A job queue that survives a dead worker', 'Worker মারা গেলেও job হারায় না এমন queue'],
 goal: ['A made-up shop sends receipts from a queue. Workers crash sometimes. Write the queue so that no job is lost and no job runs for ever.', 'একটি কাল্পনিক দোকান queue থেকে রসিদ পাঠায়। Worker মাঝে মাঝে মাঝপথে বন্ধ হয়ে যায়। এমন queue লিখুন, যাতে কোনো job হারিয়ে যায় না, আবার কোনো job সারা জীবন চলতেও থাকে না।'],
 learn: ['A taken job is hidden for some seconds. If it is not finished in that time, it becomes visible again and another worker may take it. After too many tries it goes to the dead list.', 'কেউ একটি job নিলে তা কয়েক সেকেন্ড লুকানো থাকে। এর মধ্যে শেষ না হলে job-টি আবার দেখা যায়, আর অন্য worker নিতে পারে। অনেকবার চেষ্টা হয়ে গেলে তা dead list-এ চলে যায়।'],
 after: ['This is at-least-once delivery: a slow worker and a new worker may both do the job. That is why the job itself must be safe to repeat.', 'একে বলে at-least-once delivery: ধীর worker আর নতুন worker দুজনেই একই কাজ করে ফেলতে পারে। তাই job এমনভাবে লিখুন, যেন দুবার চললেও ক্ষতি না হয়।'],
 fn: 'simulate', starter: `// events, in time order:
//  { t, do: 'add', job }     put a job at the end of the queue
//  { t, do: 'take', by }     worker takes the first visible job; it is hidden until t + hide
//  { t, do: 'done', by }     that worker finished the job it holds. Too late if its time is over
//                            (t >= hidden-until): then ignore it.
// A job may be taken at most maxTries times. When a job that used all its tries would be
// taken again, move it to dead and look at the next job.
// Return { taken: ['worker:job' or 'worker:none', ...], finished: [jobs], dead: [jobs] }
function simulate(events, hide, maxTries) {
  return { taken: [], finished: [], dead: [] };
}`,
 solution: `function simulate(events, hide, maxTries) {
  const taken = [], finished = [], dead = [];
  let queue = [];
  for (const e of events) {
    if (e.do === 'add') queue.push({ job: e.job, tries: 0, until: -1, by: null });
    if (e.do === 'take') {
      let mine = null;
      for (const j of [...queue]) {
        if (j.until > e.t) continue;
        if (j.tries >= maxTries) { dead.push(j.job); queue = queue.filter(x => x !== j); continue; }
        mine = j; break;
      }
      if (mine) { mine.tries += 1; mine.until = e.t + hide; mine.by = e.by; }
      taken.push(e.by + ':' + (mine ? mine.job : 'none'));
    }
    if (e.do === 'done') {
      const j = queue.find(x => x.by === e.by && x.until > e.t);
      if (j) { finished.push(j.job); queue = queue.filter(x => x !== j); }
    }
  }
  return { taken, finished, dead };
}`,
 tests: [
 { args: [[{ t: 0, do: 'add', job: 'r1' }, { t: 1, do: 'add', job: 'r2' }, { t: 2, do: 'take', by: 'A' }, { t: 3, do: 'take', by: 'B' }, { t: 4, do: 'done', by: 'A' }, { t: 5, do: 'take', by: 'A' }], 30, 3], want: { taken: ['A:r1', 'B:r2', 'A:none'], finished: ['r1'], dead: [] }, label: ['Two workers never hold the same job', 'দুই worker একই job নেয় না'] },
 { args: [[{ t: 0, do: 'add', job: 'r1' }, { t: 1, do: 'take', by: 'A' }, { t: 20, do: 'take', by: 'B' }, { t: 31, do: 'take', by: 'B' }, { t: 35, do: 'done', by: 'B' }], 30, 3], want: { taken: ['A:r1', 'B:none', 'B:r1'], finished: ['r1'], dead: [] }, label: ['A dies, and at second 31 the job comes back', 'A মারা গেলে ৩১ সেকেন্ডে job ফিরে আসে'] },
 { args: [[{ t: 0, do: 'add', job: 'r1' }, { t: 0, do: 'take', by: 'A' }, { t: 40, do: 'done', by: 'A' }, { t: 41, do: 'take', by: 'B' }], 30, 3], want: { taken: ['A:r1', 'B:r1'], finished: [], dead: [] }, label: ['A late “done” is ignored', 'দেরিতে আসা “done” ধরা হয় না'] },
 { args: [[{ t: 0, do: 'add', job: 'bad' }, { t: 1, do: 'add', job: 'ok' }, { t: 2, do: 'take', by: 'A' }, { t: 20, do: 'take', by: 'A' }, { t: 40, do: 'take', by: 'A' }, { t: 41, do: 'done', by: 'A' }], 10, 2], want: { taken: ['A:bad', 'A:bad', 'A:ok'], finished: ['ok'], dead: ['bad'] }, label: ['A poisonous job is set aside and the next one runs', 'যে job বারবার আটকায় তা সরিয়ে রাখা হয়, পরেরটি চলে'] }] }
    ]
});
