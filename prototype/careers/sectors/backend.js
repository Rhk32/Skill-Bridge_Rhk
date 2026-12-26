// Sector: backend development. Every server, shop, clinic and person in the labs is made up and runs inside the page.
SkillSectors.add({
    id: 'backend', checkedOn: '2026-12-23',
    intro: ['Build the part people never see: the server that checks a request, the database that remembers, and the API that joins them.', 'মানুষ যা দেখে না সেই অংশ বানান: request যাচাই করা server, তথ্য মনে রাখা database, আর দুটিকে জোড়া দেওয়া API।'],
    jobs: ['Junior backend developer, API developer, Node.js, Laravel, Django or Spring developer.', 'জুনিয়র backend developer, API developer, Node.js, Laravel, Django বা Spring developer।'],
    start: ['The basics of one language: variables, functions, lists and objects. JavaScript, Python, PHP and Java are all fine.', 'যেকোনো একটি ভাষার ভিত্তি: variable, function, list ও object। JavaScript, Python, PHP বা Java, সবই চলবে।'],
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
        docker: { name: 'Docker workshop', by: 'Docker', kind: 'lab', access: 'free', url: 'https://docs.docker.com/get-started/workshop/', note: ['You run it on your own computer', 'নিজের কম্পিউটারে চালাতে হয়'] },
        projects: { name: 'Backend project ideas', by: 'roadmap.sh', kind: 'docs', access: 'free', url: 'https://roadmap.sh/backend/project-ideas' },
        bootdev: { name: 'Backend developer path', by: 'Boot.dev', kind: 'course', access: 'mixed', url: 'https://www.boot.dev/tracks/backend', note: ['You can try the first chapters and read for free. The exercises need a paid membership', 'প্রথম কয়েকটি অধ্যায় ও শুধু পড়া বিনামূল্যে। Exercise করতে টাকা দিয়ে membership নিতে হয়'] },
        meta: { name: 'Meta Back-End Developer Professional Certificate', by: 'Meta on Coursera', kind: 'cert', access: 'paid', url: 'https://www.coursera.org/professional-certificates/meta-back-end-developer', note: ['The certificate needs a paid Coursera subscription', 'Certificate-এর জন্য Coursera-র টাকা দেওয়া subscription লাগে'] }
    },
    modules: [
        { id: 'http-api', level: 1, title: ['HTTP and clear APIs', 'HTTP ও পরিষ্কার API'],
            why: ['Web pages, phone apps and other servers all speak to your code through HTTP. A clear API saves every one of them time.', 'ওয়েব পেজ, ফোনের অ্যাপ, অন্য server, সবাই আপনার কোডের সঙ্গে কথা বলে HTTP দিয়ে। API পরিষ্কার হলে সবার সময় বাঁচে।'],
            plan: [
                { days: 3, text: ['Write three tiny servers without a framework: hello, a list, one item. Send every request by hand and read each header.', 'Framework ছাড়া তিনটি ছোট server লিখুন: hello, list, একটি item। প্রতিটি request হাতে পাঠিয়ে header পড়ুন।'] },
                { days: 3, text: ['Learn one framework from its own guide: routes, middleware, errors. Build full create, read, update and delete for books.', 'একটি framework তার নিজের guide থেকে শিখুন: route, middleware, error। বইয়ের জন্য পুরো create, read, update, delete বানান।'] },
                { days: 3, text: ['Do the lab. Then add filters, sorting and correct status codes, and write the API page before the code.', 'ল্যাবটি করুন। তারপর filter, sorting ও সঠিক status code যোগ করুন। Code-এর আগে API-এর পাতা লিখুন।'] },
                { days: 1, text: ['Ask a friend to use your API from the page alone. Fix every place where they got stuck.', 'বন্ধুকে শুধু পাতা দেখে API ব্যবহার করতে দিন। যেখানে আটকান, ঠিক করুন।'] }],
            build: ['A small REST API with at least eight routes, clear errors and a Postman collection that tests every route.', 'অন্তত আটটি route, স্পষ্ট error আর সব route পরীক্ষা করে এমন Postman collection-সহ ছোট REST API।'],
            done: [
                ['Choose the method and status code for ten situations without looking', 'না দেখে দশটি পরিস্থিতির method ও status code বলতে পারেন'],
                ['Explain what happens between a click and the reply', 'ক্লিক থেকে উত্তর পর্যন্ত কী ঘটে বোঝাতে পারেন'],
                ['Add a new route with its error cases in 20 minutes', '২০ মিনিটে error-সহ নতুন route যোগ করতে পারেন']],
            concepts: [
                { name: ['Resources and methods', 'Resource ও method'], text: ['The path is a noun, such as /books/3. The method is the verb: GET reads, POST creates, PATCH changes a part, DELETE removes.', 'Path হলো বিশেষ্য, যেমন /books/3। Method হলো ক্রিয়া: GET পড়ে, POST নতুন বানায়, PATCH একটি অংশ বদলায়, DELETE মোছে।'] },
                { name: ['Status codes', 'Status code'], text: ['2xx worked, 4xx means the caller must change something, 5xx means the server failed.', '2xx মানে কাজ হয়েছে, 4xx মানে যিনি পাঠিয়েছেন তাঁকে কিছু বদলাতে হবে, 5xx মানে server-এর সমস্যা।'] },
                { name: ['Safe and idempotent', 'Safe ও idempotent'], text: ['GET changes nothing. Sending the same DELETE twice leaves the same result. POST twice may create two things.', 'GET কিছু বদলায় না। একই DELETE দুবার পাঠালেও ফল একই থাকে। POST দুবার পাঠালে দুটি জিনিস তৈরি হতে পারে।'] },
                { name: ['Handler and router', 'Handler ও router'], text: ['The router picks a function by method and path. That function reads the request and builds the answer.', 'Router method ও path দেখে একটি function বাছে। সেই function request পড়ে উত্তর বানায়।'] }],
            labs: ['books-api'],
            practice: [{ key: 'postman', do: ['Take the API Beginner path and send your first real requests.', 'API Beginner path করুন, প্রথম আসল request পাঠান।'] }, { key: 'fso3', do: ['Build a phone book server and do the exercises.', 'Phone book server বানান, exercise-গুলো করুন।'] }, { key: 'mdnserver', do: ['Read “first steps”, then choose the Django or the Express tutorial.', '“First steps” পড়ুন, তারপর Django বা Express-এর tutorial বেছে নিন।'] }] },
        { id: 'database', level: 1, title: ['Data that stays correct', 'সঠিক থাকা data'],
            why: ['Code is replaced every few years. The data stays, so its shape and rules matter most.', 'কোড কয়েক বছরে বদলে যায়, data থেকে যায়। তাই data-র গঠন ও নিয়ম সবচেয়ে জরুরি।'],
            plan: [
                { days: 3, text: ['Finish SQLBolt, then solve 40 more queries with joins, groups and subqueries on a shop database.', 'SQLBolt শেষ করুন, তারপর দোকানের database-এ join, group ও subquery দিয়ে আরও ৪০টি query লিখুন।'] },
                { days: 3, text: ['Design tables for a booking app: keys, constraints, many-to-many. Draw it, then break it with bad rows.', 'Booking app-এর টেবিল design করুন: key, constraint, many-to-many। আঁকুন, তারপর ভুল সারি দিয়ে ভাঙার চেষ্টা করুন।'] },
                { days: 2, text: ['Do the lab. Then write a transaction that moves stock and money together, and stop it halfway on purpose.', 'ল্যাবটি করুন। তারপর stock ও টাকা একসঙ্গে সরায় এমন transaction লিখুন, ইচ্ছা করে মাঝপথে থামান।'] },
                { days: 3, text: ['Load 200,000 rows, read EXPLAIN, add an index and measure before and after. Connect the database to your API.', '২,০০,০০০ সারি ঢোকান, EXPLAIN পড়ুন, index দিন, আগে পরে মাপুন। API-এর সঙ্গে database জুড়ুন।'] }],
            build: ['Your API on PostgreSQL with migrations, at least four related tables and one query you made ten times faster.', 'PostgreSQL-এর ওপর আপনার API: migration, অন্তত চারটি সম্পর্কিত টেবিল, আর দশ গুণ দ্রুত করা একটি query।'],
            done: [
                ['Write a three-table join with a group on the first or second try', 'প্রথম বা দ্বিতীয় চেষ্টায় তিন টেবিলের join ও group লিখতে পারেন'],
                ['Say which rule belongs in the database and which in the code', 'কোন নিয়ম database-এ আর কোনটি code-এ থাকবে বলতে পারেন'],
                ['Read a query plan and find the slow step', 'Query plan পড়ে ধীর ধাপ খুঁজে পান']],
            concepts: [
                { name: ['Tables and keys', 'Table ও key'], text: ['A primary key names one row. A foreign key points to a row in another table.', 'Primary key একটি সারিকে চেনায়। Foreign key অন্য table-এর একটি সারির দিকে নির্দেশ করে।'] },
                { name: ['JOIN and LEFT JOIN', 'JOIN ও LEFT JOIN'], text: ['JOIN keeps only pairs that match. LEFT JOIN also keeps the rows on the left that have no partner.', 'JOIN শুধু মিলে যাওয়া জোড়া রাখে। LEFT JOIN বাঁ পাশের সঙ্গীহীন সারিও রাখে।'] },
                { name: ['Transactions', 'Transaction'], text: ['Several changes succeed together or not at all. An order without a stock change is a bug.', 'কয়েকটি পরিবর্তন হয় সব হবে, নয় কোনোটি হবে না। Order হলো কিন্তু stock কমল না, এটি bug।'] },
                { name: ['Indexes', 'Index'], text: ['An index finds rows without reading the whole table. It costs space and slows writing a little.', 'Index পুরো table না পড়ে সারি খুঁজে দেয়। বিনিময়ে জায়গা লাগে ও লেখা একটু ধীর হয়।'] },
                { name: ['Constraints', 'Constraint'], text: ['NOT NULL, UNIQUE and CHECK stop bad data even when the code has a mistake.', 'কোডে ভুল থাকলেও NOT NULL, UNIQUE ও CHECK খারাপ data আটকায়।'] }],
            labs: ['shop-orders'],
            practice: [{ key: 'sqlbolt', do: ['Do lessons 6 to 8 in your browser.', 'Browser-এই lesson ৬ থেকে ৮ করুন।'] }, { key: 'pgjoins', do: ['Solve the joins set of a country club database.', 'একটি country club-এর database-এ join-এর exercise করুন।'] }, { key: 'pgagg', do: ['Continue with counts, sums and groups.', 'এরপর গোনা, যোগ ও দল করার exercise করুন।'] }, { key: 'luke', do: ['Read “Anatomy of an Index” to see why a query is slow.', 'Query কেন ধীর হয় বুঝতে “Anatomy of an Index” পড়ুন।'] }] },
        { id: 'validation', level: 1, title: ['Never trust the input', 'Input-কে বিশ্বাস করবেন না'],
            why: ['Every request can be empty, wrong or hostile. The checks in a web page can simply be skipped.', 'প্রতিটি request ফাঁকা, ভুল বা ক্ষতিকর হতে পারে। ওয়েব পেজের যাচাই সহজেই এড়ানো যায়।'],
            plan: [
                { days: 2, text: ['Do the lab. List every field of your API with type, length, range and allowed values.', 'ল্যাবটি করুন। API-এর প্রতিটি field-এর ধরন, দৈর্ঘ্য, সীমা ও অনুমোদিত মান লিখুন।'] },
                { days: 3, text: ['Add a schema validator, one error shape for the whole API, and prepared statements everywhere. Attack it with 30 bad inputs.', 'Schema validator, পুরো API-তে এক রকম error, আর সব জায়গায় prepared statement যোগ করুন। ৩০টি খারাপ input দিয়ে আক্রমণ করুন।'] }],
            build: ['A table of 30 bad inputs with the exact reply your API gives to each.', '৩০টি খারাপ input আর প্রতিটিতে API-এর ঠিক কী উত্তর, তার টেবিল।'],
            done: [
                ['Reject bad data with a message that helps the caller', 'খারাপ data ফিরিয়ে দিয়ে কাজে লাগার মতো বার্তা দিতে পারেন'],
                ['Show why string-built SQL is dangerous and fix it', 'জোড়া দিয়ে বানানো SQL কেন বিপজ্জনক দেখিয়ে ঠিক করতে পারেন'],
                ['Never send internal errors to the user', 'ভেতরের error ব্যবহারকারীকে পাঠান না']],
            concepts: [
                { name: ['Allow list', 'অনুমোদিত তালিকা'], text: ['Take only the fields you expect. Otherwise someone may send isAdmin: true and have it saved.', 'শুধু যে field আশা করেন সেগুলোই নিন। নইলে কেউ isAdmin: true পাঠালে তা-ও জমা হতে পারে।'] },
                { name: ['400 or 422', '400 না 422'], text: ['Many teams use 400 when the body cannot be read and 422 when a value breaks a rule. Choose one way and write it down.', 'অনেক দল body পড়া না গেলে 400 আর মান নিয়ম না মানলে 422 দেয়। একটি নিয়ম বেছে লিখে রাখুন।'] },
                { name: ['Helpful errors', 'কাজের error বার্তা'], text: ['Report all wrong fields at once, by name. Do not show stack traces or SQL to the caller.', 'ভুল সব field-এর নাম একবারেই জানান। Stack trace বা SQL কখনো বাইরে দেখাবেন না।'] },
                { name: ['Prepared statements', 'Prepared statement'], text: ['Send values separately from the SQL text, so input can never become a command.', 'SQL লেখা ও মান আলাদা পাঠান, যাতে input কখনো command হতে না পারে।'] }],
            labs: ['check-booking'],
            practice: [{ key: 'fastapi', do: ['See how a typed model does these checks for you.', 'Type দেওয়া model কীভাবে এই যাচাইগুলো করে দেয় দেখুন।'] }, { key: 'fccback', do: ['Follow the course and build its API projects.', 'Course-টি ধরে এর API project-গুলো বানান।'] }] },
        { id: 'auth', level: 2, title: ['Login, tokens and permissions', 'Login, token ও অনুমতি'],
            why: ['The first three risks in OWASP’s API list are all about who you are and what you may see or change.', 'OWASP-এর API ঝুঁকির তালিকার প্রথম তিনটিই হলো আপনি কে, আর কী দেখতে বা বদলাতে পারবেন তা নিয়ে।'],
            plan: [
                { days: 3, text: ['Build sign-up and login with a slow password hash. Add sessions with cookies, then the same with tokens, and compare.', 'ধীর password hash দিয়ে sign-up ও login বানান। Cookie দিয়ে session, তারপর token দিয়ে একই কাজ করে তুলনা করুন।'] },
                { days: 2, text: ['Do the lab. Draw a table of roles and actions for your project and test every cell.', 'ল্যাবটি করুন। Project-এর role ও কাজের টেবিল আঁকুন, প্রতিটি ঘর test করুন।'] },
                { days: 4, text: ['Solve the PortSwigger authentication and API labs, then look for the same holes in your own code. Add password reset safely.', 'PortSwigger-এর authentication ও API ল্যাব করুন, একই দুর্বলতা নিজের code-এ খুঁজুন। নিরাপদে password reset যোগ করুন।'] }],
            build: ['Accounts, roles and ownership checks in your API, with an automatic test for every forbidden action.', 'API-তে account, role ও মালিকানা যাচাই, আর প্রতিটি নিষিদ্ধ কাজের জন্য automatic test।'],
            done: [
                ['Explain how a signed token is checked and why it is not secret', 'Signed token কীভাবে যাচাই হয় আর কেন তা গোপন নয় বোঝাতে পারেন'],
                ['Find an object that a second user can open by changing an id', 'id বদলে অন্য ব্যবহারকারী কিছু খুলতে পারেন কি না ধরতে পারেন'],
                ['End a stolen session', 'চুরি হওয়া session শেষ করতে পারেন']],
            concepts: [
                { name: ['401 and 403', '401 ও 403'], text: ['401: I do not know who you are. 403: I know you, and this is not allowed for you.', '401: আপনি কে জানি না। 403: আপনাকে চিনি, কিন্তু এর অনুমতি আপনার নেই।'] },
                { name: ['Password hashing', 'Password hash'], text: ['Store a slow, salted hash made by bcrypt or Argon2. Never store the password itself.', 'bcrypt বা Argon2 দিয়ে ধীর ও salt দেওয়া hash রাখুন। আসল password কখনো রাখবেন না।'] },
                { name: ['Signed tokens', 'Signed token'], text: ['Anyone can read a normal JWT, but only the server can sign it. Changing one letter breaks the signature.', 'সাধারণ JWT যে কেউ পড়তে পারে, কিন্তু sign করতে পারে শুধু server। একটি অক্ষর বদলালেই signature মেলে না।'] },
                { name: ['Check the owner', 'মালিকানা যাচাই'], text: ['A valid login is not enough. Each time, check that this record belongs to this user.', 'Login ঠিক থাকাই যথেষ্ট নয়। প্রতিবার দেখুন record-টি এই ব্যবহারকারীর কি না।'] }],
            labs: ['clinic-token'],
            practice: [{ key: 'fso4', do: ['Do the user administration and token exercises.', 'User administration ও token-এর exercise করুন।'] }, { key: 'owaspapi', do: ['Read API1, API2 and API3 with your own API open beside you.', 'নিজের API পাশে খুলে API1, API2 ও API3 পড়ুন।'] }, { key: 'psauth', do: ['Attack a practice login, to learn how to defend yours.', 'অনুশীলনের login-এ আক্রমণ করে নিজেরটি রক্ষা করা শিখুন।'] }, { key: 'psapi', do: ['Find hidden endpoints in practice APIs.', 'অনুশীলনের API-তে লুকানো endpoint খুঁজুন।'] }] },
        { id: 'speed-limits', level: 2, title: ['Fast and fair: cache, pages, limits', 'দ্রুত ও ন্যায্য: cache, পেজ ভাগ, সীমা'],
            why: ['An API that works for ten people can fall over with ten thousand, or with one careless script.', 'দশজনের জন্য চলা API দশ হাজার মানুষে, এমনকি একটি অসাবধান script-এও থেমে যেতে পারে।'],
            plan: [
                { days: 3, text: ['Do the cursor lab, then compare page numbers and cursors on 200,000 rows while new rows arrive.', 'Cursor ল্যাবটি করুন, তারপর ২,০০,০০০ সারিতে নতুন সারি আসার মধ্যে page number ও cursor তুলনা করুন।'] },
                { days: 3, text: ['Learn Redis basics. Cache one slow read, choose when to forget it, and create a stale-data bug on purpose.', 'Redis-এর ভিত্তি শিখুন। একটি ধীর read cache করুন, কখন মুছবেন ঠিক করুন, ইচ্ছা করে পুরোনো data-র ভুল তৈরি করুন।'] },
                { days: 3, text: ['Do the rate-limit lab and add it to your API. Load-test and write down requests per second before and after.', 'Rate-limit ল্যাবটি করে API-তে যোগ করুন। Load test করে আগে ও পরে সেকেন্ডে কত request লিখুন।'] }],
            build: ['A performance report on your API: three slow routes, what you changed, and measured numbers.', 'API-এর গতির report: তিনটি ধীর route, কী বদলালেন, আর মাপা সংখ্যা।'],
            done: [
                ['Explain why OFFSET gets slow and can skip rows', 'OFFSET কেন ধীর হয় ও সারি বাদ দেয় বোঝাতে পারেন'],
                ['Say when a cached answer becomes wrong', 'Cache-এর উত্তর কখন ভুল হয় বলতে পারেন'],
                ['Measure first, then optimise', 'আগে মেপে পরে দ্রুত করেন']],
            concepts: [
                { name: ['Pagination', 'Pagination'], text: ['Never return a whole table. Send a page, and a cursor that says where the next one starts.', 'পুরো table কখনো পাঠাবেন না। একটি পেজ দিন, সঙ্গে পরেরটি কোথা থেকে শুরু তার cursor।'] },
                { name: ['Cache', 'Cache'], text: ['Keep a ready answer in fast memory. The hard part is deciding when it is too old.', 'তৈরি উত্তর দ্রুত memory-তে রাখুন। কঠিন অংশ হলো কখন তা পুরোনো হয়ে গেছে ঠিক করা।'] },
                { name: ['Rate limiting', 'Rate limiting'], text: ['Count requests per user in a time window. Above the limit, answer 429.', 'নির্দিষ্ট সময়ে প্রতি user-এর request গুনুন। সীমা পেরোলে 429 দিন।'] },
                { name: ['Queues', 'Queue'], text: ['Slow work, such as sending email, goes into a queue. The user gets an answer at once.', 'Email পাঠানোর মতো ধীর কাজ queue-তে যায়। ব্যবহারকারী সঙ্গে সঙ্গে উত্তর পান।'] }],
            labs: ['cursor-pages', 'rate-limit'],
            practice: [{ key: 'redis', do: ['Take a free starter course and store your first keys.', 'বিনামূল্যের একটি শুরুর course করুন, প্রথম key জমা রাখুন।'] }, { key: 'luke', do: ['Read the part on paging through results.', 'ফলাফল পেজে ভাগ করার অংশটি পড়ুন।'] }] },
        { id: 'test-deploy', level: 3, title: ['Test, ship and keep it alive', 'Test, release ও চালু রাখা'],
            why: ['Your job is finished when the feature works for users, and when you can tell why it stopped.', 'ব্যবহারকারীর কাছে feature চলছে, আর থামলে কেন থামল তা বলতে পারছেন, তবেই কাজ শেষ।'],
            plan: [
                { days: 3, text: ['Write tests at three levels: function, database, whole API. Aim at risky rules first. Run them on every push.', 'তিন স্তরে test লিখুন: function, database, পুরো API। ঝুঁকির নিয়ম আগে। প্রতি push-এ চালান।'] },
                { days: 3, text: ['Docker: one image, one compose file with the database, health checks and settings from the environment.', 'Docker: একটি image, database-সহ compose file, health check আর environment থেকে setting।'] },
                { days: 2, text: ['Do the lab. Then practise a migration that adds a column while the old version is still running.', 'ল্যাবটি করুন। তারপর পুরোনো version চলার মধ্যেই column যোগ করার migration অনুশীলন করুন।'] },
                { days: 3, text: ['Deploy, read real logs, roll back once on purpose, and write a one-page guide for the next bad day.', 'Deploy করুন, আসল log পড়ুন, ইচ্ছা করে একবার rollback করুন, পরের খারাপ দিনের জন্য এক পাতার guide লিখুন।'] }],
            build: ['Your API online with automatic tests, a health check, structured logs and a tested rollback.', 'আপনার API online: automatic test, health check, গোছানো log আর পরীক্ষিত rollback।'],
            done: [
                ['Start the whole system on a clean computer with one command', 'পরিষ্কার computer-এ এক command-এ পুরো system চালাতে পারেন'],
                ['Find the cause of a failed release from its logs', 'Log থেকে ব্যর্থ release-এর কারণ খুঁজে পান'],
                ['Change a table without stopping the service', 'Service না থামিয়ে টেবিল বদলাতে পারেন']],
            concepts: [
                { name: ['API tests', 'API test'], text: ['Start the app with a test database, send requests, and check the status, the body and the saved rows.', 'Test database দিয়ে app চালিয়ে request পাঠান, তারপর status, body ও জমা হওয়া সারি মিলিয়ে দেখুন।'] },
                { name: ['Settings outside the code', 'Setting থাকবে কোডের বাইরে'], text: ['Passwords and addresses come from environment variables, never from Git.', 'Password ও ঠিকানা আসবে environment variable থেকে, কখনো Git থেকে নয়।'] },
                { name: ['Migrations', 'Migration'], text: ['Database changes are files in the project, run in order on every server.', 'Database-এর পরিবর্তন project-এর file হিসেবে থাকে, প্রতিটি server-এ ক্রম মেনে চলে।'] },
                { name: ['Logs and health checks', 'Log ও health check'], text: ['A log line says what happened and when. A health page tells the platform if the app is alive.', 'Log বলে কী ঘটেছে ও কখন। Health page জানায় app চলছে কি না।'] },
                { name: ['Containers', 'Container'], text: ['Docker packs the app with everything it needs, so it runs the same everywhere.', 'Docker app-কে দরকারি সবকিছুসহ মুড়ে দেয়, তাই সব জায়গায় একইভাবে চলে।'] }],
            labs: ['failed-release'],
            practice: [{ key: 'docker', do: ['Put a small app and its database into containers.', 'ছোট একটি app ও তার database container-এ চালান।'] }, { key: 'odinnode', do: ['Use the testing and deployment lessons.', 'Testing ও deployment-এর lesson-গুলো করুন।'] }, { key: 'projects', do: ['Choose one project and finish it, with tests.', 'একটি project বেছে test-সহ শেষ করুন।'] }, { key: 'bootdev', do: ['A paid path with a lot of coding practice, if you want one guided route.', 'একটানা সাজানো পথ চাইলে টাকা দিয়ে নেওয়া এই path-এ প্রচুর কোডিং অনুশীলন আছে।'] }, { key: 'meta', do: ['Consider it only if a certificate helps you. Your own running API says more.', 'Certificate কাজে লাগলে তবেই ভাবুন। নিজের চালু API বেশি কিছু প্রমাণ করে।'] }] },
        { id: 'bigger-systems', level: 3, title: ['Queues, events and system design', 'Queue, event ও system design'],
            why: ['Emails, images and payments are slow and can fail. Bigger systems move that work out of the request, and good engineers can explain the trade-offs.', 'Email, ছবি ও payment ধীর এবং ব্যর্থ হতে পারে। বড় system এই কাজ request-এর বাইরে নেয়, আর ভালো engineer তার সুবিধা অসুবিধা বোঝাতে পারেন।'],
            plan: [
                { days: 2, text: ['Do the queue lab. Then add a worker to your project that sends made-up emails and survives a crash.', 'Queue ল্যাবটি করুন। তারপর project-এ এমন worker যোগ করুন যা কাল্পনিক email পাঠায় ও crash সামলায়।'] },
                { days: 2, text: ['Outbox pattern: save the order and its event in one transaction. Stop the program between the two steps and prove nothing is lost.', 'Outbox pattern: order ও তার event এক transaction-এ রাখুন। দুই ধাপের মাঝে program থামিয়ে প্রমাণ করুন কিছু হারায়নি।'] },
                { days: 3, text: ['Design three systems on paper: a link shortener, a ticket sale, a chat. For each write numbers, tables, API, bottleneck and one failure.', 'কাগজে তিনটি system design করুন: link shortener, টিকিট বিক্রি, chat। প্রতিটির সংখ্যা, টেবিল, API, আটকে যাওয়ার জায়গা ও একটি ব্যর্থতা লিখুন।'] },
                { days: 5, text: ['Finish the final project, polish its documentation and defend your design in a mock interview.', 'চূড়ান্ত project ও documentation শেষ করুন, mock interview-তে design-এর কারণ বোঝান।'] }],
            build: ['The full sector project online, with a one-page design note: numbers, choices, and what breaks first at ten times the traffic.', 'সেক্টরের পুরো project online, সঙ্গে এক পাতার design note: সংখ্যা, সিদ্ধান্ত, আর দশ গুণ চাপে আগে কী ভাঙবে।'],
            done: [
                ['Explain at-least-once delivery and make a job safe to repeat', 'At-least-once delivery বুঝিয়ে job দুবার চললেও নিরাপদ করতে পারেন'],
                ['Estimate requests per second and storage from users', 'ব্যবহারকারী থেকে সেকেন্ডে request ও storage হিসাব করতে পারেন'],
                ['Give two designs and choose one with reasons', 'দুটি design দিয়ে কারণসহ একটি বাছতে পারেন']],
            concepts: [
 { name: ['Job queue', 'Job queue'], text: ['The API writes a job and answers at once. A worker takes the job later. If the worker dies, the job comes back after a time limit.', 'API একটি job লিখে সঙ্গে সঙ্গে উত্তর দেয়। Worker পরে job নেয়। Worker মারা গেলে নির্দিষ্ট সময় পরে job ফিরে আসে।'] },
 { name: ['Outbox', 'Outbox'], text: ['Save the change and the message in the same transaction, then send the message from the table. Neither can exist without the other.', 'বদল ও message একই transaction-এ রেখে পরে টেবিল থেকে message পাঠান। একটি ছাড়া অন্যটি থাকতে পারে না।'] },
 { name: ['Bottleneck', 'Bottleneck'], text: ['One part limits the whole system. Find it by measuring before you add servers.', 'একটি অংশ পুরো system-কে আটকে রাখে। Server বাড়ানোর আগে মেপে সেটি খুঁজুন।'] },
 { name: ['Monolith or services', 'Monolith নাকি service'], text: ['One program is easier to build, test and change. Split it only when teams or load truly need it.', 'একটি program বানানো, test করা ও বদলানো সহজ। দল বা চাপের সত্যিকার দরকার হলেই ভাগ করুন।'] }],
            labs: ['job-queue'],
            practice: [{ key: 'redis', do: ['Learn lists and streams, which many job queues are built on.', 'List ও stream শিখুন, অনেক job queue এগুলোর ওপর তৈরি।'] }, { key: 'docker', do: ['Run the API, the worker and the database together.', 'API, worker ও database একসঙ্গে চালান।'] }, { key: 'projects', do: ['Pick a project that needs background work.', 'পেছনে কাজ লাগে এমন project বাছুন।'] }] }
    ],
    project: ['Build a booking API for something real near you, such as a sports field or a lab computer. Include accounts, roles, at least four related tables, validation, a rule that stops double booking, pagination and tests. Run it with Docker, deploy it, and write API documentation that a stranger can follow.', 'আশপাশের বাস্তব কিছুর জন্য booking API বানান, যেমন খেলার মাঠ বা ল্যাবের কম্পিউটার। রাখুন account, role, অন্তত চারটি সম্পর্কিত table, validation, একই সময়ে দুবার booking ঠেকানোর নিয়ম, pagination ও test। Docker দিয়ে চালান, deploy করুন, আর এমন API documentation লিখুন যা অপরিচিত কেউও বুঝবেন।'],
    questions: [
        { q: ['What is the difference between PUT and PATCH?', 'PUT ও PATCH-এর পার্থক্য কী?'], a: ['PUT replaces the whole resource with what you send. PATCH changes only the fields you send. Repeating the same PUT gives the same result.', 'PUT পুরো resource-টি পাঠানো data দিয়ে বদলে দেয়। PATCH শুধু পাঠানো field বদলায়। একই PUT বারবার পাঠালেও ফল একই থাকে।'] },
        { q: ['A query became slow after the table grew. What do you do?', 'Table বড় হওয়ার পর একটি query ধীর হয়েছে। কী করবেন?'], a: ['I read the query plan with EXPLAIN. If it scans the whole table, I check the columns in WHERE and JOIN and try an index, then measure again. I also check that the code does not send one query per row.', 'EXPLAIN দিয়ে query plan দেখি। পুরো table পড়লে WHERE ও JOIN-এর column দেখে index চেষ্টা করি, তারপর আবার মাপি। প্রতি সারির জন্য আলাদা query যাচ্ছে কি না, তা-ও দেখি।'] },
        { q: ['How should passwords be stored?', 'Password কীভাবে রাখা উচিত?'], a: ['Only as a salted hash from a slow algorithm such as Argon2 or bcrypt. At login I hash the typed password the same way and compare. Nobody, including us, can read the original.', 'Argon2 বা bcrypt-এর মতো ধীর algorithm-এর salt দেওয়া hash হিসেবে। Login-এর সময় লেখা password একইভাবে hash করে মেলাই। আসল password কেউ পড়তে পারে না, আমরাও না।'] },
        { q: ['How do you stop two people from booking the same seat?', 'একই আসন দুজন যাতে book করতে না পারেন, কীভাবে করবেন?'], a: ['With a UNIQUE constraint on the seat and the trip, inside a transaction. The database refuses the second insert and the API answers 409. Checking first in code is not enough, because both checks can pass at the same moment.', 'Transaction-এর ভেতরে আসন ও trip-এর ওপর UNIQUE constraint দিয়ে। দ্বিতীয় insert database ফিরিয়ে দেয়, API 409 জানায়। শুধু কোডে আগে দেখে নেওয়া যথেষ্ট নয়, কারণ একই মুহূর্তে দুটি যাচাই-ই পাস করতে পারে।'] },
        { q: ['What do you write in logs, and what do you never write?', 'Log-এ কী লিখবেন, আর কী কখনো লিখবেন না?'], a: ['Time, level, a request id, the route, the result and the error. Never passwords, tokens, card numbers or full personal data.', 'সময়, level, request id, route, ফল ও error। Password, token, card নম্বর বা পুরো ব্যক্তিগত তথ্য কখনো নয়।'] }
    ],
    labs: [
        { id: 'books-api', type: 'request', minutes: 15, title: ['Speak REST with a library', 'Library-র সঙ্গে REST-এ কথা বলা'],
            goal: ['Shapla Library is a made-up library with a small, well-designed API. You get one example request. Work out the others from the rules of REST.', 'Shapla Library একটি কাল্পনিক library, যার API ছোট ও গোছানো। একটি উদাহরণ request দেওয়া আছে। REST-এর নিয়ম ভেবে বাকিগুলো নিজে লিখুন।'],
            learn: ['/books is the whole shelf and /books/3 is one book. The method says what you want to do with it. A body needs the header Content-Type: application/json and an empty line before it.', '/books মানে পুরো তাক, /books/3 মানে একটি বই। Method বলে দেয় কী করতে চান। Body পাঠাতে Content-Type: application/json header আর তার আগে একটি ফাঁকা লাইন লাগে।'],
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
                { text: ['Read only book number 2', 'শুধু ২ নম্বর বইটি পড়ুন'], hint: ['Add the id to the path: /books/2', 'Path-এ id যোগ করুন: /books/2'], check: c => c.req.method === 'GET' && c.req.path === '/books/2' && c.res.status === 200 },
                { text: ['List only the books by Nila Sen', 'শুধু Nila Sen-এর বইয়ের তালিকা আনুন'], hint: ['A filter belongs in the query string: ?author=...', 'Filter যায় query string-এ: ?author=...'], check: c => c.req.method === 'GET' && c.req.path === '/books' && c.res.body.length === 2 && c.res.body.every(b => b.author === 'Nila Sen') },
                { text: ['Add a new book and get 201', 'নতুন একটি বই যোগ করুন, 201 পান'], hint: ['POST to the collection, without an id. The server chooses the id and tells you in Location.', 'Id ছাড়া পুরো তাকের path-এ POST করুন। Server নিজে id দেয় ও Location-এ জানায়।'], check: c => c.req.method === 'POST' && c.res.status === 201 },
                { text: ['Two copies of book 3 arrived. Change only its copies', '৩ নম্বর বইয়ের দুটি কপি এসেছে। শুধু copies বদলান'], hint: ['One method changes a part and leaves the rest. PUT would ask for all fields.', 'একটি method শুধু একটি অংশ বদলায়, বাকি রেখে দেয়। PUT দিলে সব field চাইবে।'], check: c => c.req.method === 'PATCH' && c.req.path === '/books/3' && c.res.status === 200 && c.res.body.copies === 2 && c.res.body.title === 'Night train' },
                { text: ['Remove book 4, then ask for it again and read the answer', '৪ নম্বর বই মুছুন, তারপর আবার চেয়ে উত্তরটি পড়ুন'], hint: ['204 means done, with nothing to say. What should GET answer after that?', '204 মানে কাজ হয়েছে, বলার কিছু নেই। এরপর GET কী উত্তর দেওয়া উচিত?'], check: c => c.req.method === 'GET' && c.req.path === '/books/4' && c.res.status === 404 && c.log.some(x => x.req.method === 'DELETE' && x.res.status === 204) },
                { text: ['Try to DELETE the whole shelf. Find the header that says what is allowed', 'পুরো তাক DELETE করতে চেষ্টা করুন। কী কী অনুমোদিত, কোন header বলে দেখুন'], hint: ['Send DELETE /books and look at the Allow header.', 'DELETE /books পাঠিয়ে Allow header দেখুন।'], check: c => c.req.method === 'DELETE' && c.res.status === 405 }],
            solution: ['GET /books/2 HTTP/1.1\nHost: library.example', 'GET /books?author=Nila Sen HTTP/1.1\nHost: library.example', 'POST /books HTTP/1.1\nHost: library.example\nContent-Type: application/json\n\n{"title":"Tea notes","author":"Rafi Das","copies":2}', 'PATCH /books/3 HTTP/1.1\nHost: library.example\nContent-Type: application/json\n\n{"copies":2}', 'DELETE /books/4 HTTP/1.1\nHost: library.example', 'GET /books/4 HTTP/1.1\nHost: library.example', 'DELETE /books HTTP/1.1\nHost: library.example'],
            after: ['You guessed most of this API from one example. That is the value of common rules: a new developer can do the same with yours.', 'একটি উদাহরণ দেখেই API-র বেশির ভাগ অনুমান করতে পেরেছেন। সাধারণ নিয়ম মানার লাভ এটাই: আপনার API-ও নতুন কেউ একইভাবে বুঝবেন।'] },
        { id: 'shop-orders', type: 'sql', minutes: 20, title: ['Answer a shop’s questions with SQL', 'SQL দিয়ে দোকানের প্রশ্নের উত্তর'],
            goal: ['A made-up craft shop has four tables: customers, products, orders and order_items. The owner asks questions, and at the end you place an order safely.', 'কাল্পনিক একটি হস্তশিল্পের দোকানে চারটি table: customers, products, orders ও order_items। মালিক প্রশ্ন করছেন, আর শেষে আপনি নিরাপদে একটি order বসাবেন।'],
            learn: ['Join tables where a foreign key meets its primary key: orders.customer_id = customers.id. The price is stored in order_items too, because prices change later.', 'যেখানে foreign key তার primary key-র সঙ্গে মেলে, সেখানে table জুড়ুন: orders.customer_id = customers.id। দাম পরে বদলায়, তাই order_items-এও দাম রাখা থাকে।'],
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
                { text: ['Show the order id and the customer’s name for every paid order', 'প্রতিটি paid order-এর id ও ক্রেতার নাম দেখান'], hint: ['SELECT o.id, c.name FROM orders o JOIN customers c ON ... WHERE ...', 'SELECT o.id, c.name FROM orders o JOIN customers c ON ... WHERE ...'], want: "SELECT o.id, c.name FROM orders o JOIN customers c ON c.id = o.customer_id WHERE o.status = 'paid'" },
                { text: ['Name the customers who have never ordered', 'যাঁরা কখনো order করেননি তাঁদের নাম দেখান'], hint: ['Use LEFT JOIN from customers to orders, then keep rows where the order id IS NULL.', 'customers থেকে orders-এ LEFT JOIN দিন, তারপর যেখানে order-এর id IS NULL সেগুলো রাখুন।'], want: 'SELECT c.name FROM customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE o.id IS NULL' },
                { text: ['Show each paid order’s id and total, biggest total first', 'প্রতিটি paid order-এর id ও মোট টাকা দেখান, বড় থেকে ছোট'], hint: ['Join orders with order_items, SUM(qty * price), GROUP BY the order, ORDER BY the total DESC.', 'orders-এর সঙ্গে order_items জুড়ুন, SUM(qty * price), order ধরে GROUP BY, মোট ধরে ORDER BY DESC।'], ordered: true, want: "SELECT o.id, SUM(i.qty * i.price) AS total FROM orders o JOIN order_items i ON i.order_id = o.id WHERE o.status = 'paid' GROUP BY o.id ORDER BY total DESC" },
                { text: ['Show each product name with 3 or more units sold in paid orders, and the units', 'Paid order-এ ৩ বা বেশি বিক্রি হওয়া পণ্যের নাম ও সংখ্যা দেখান'], hint: ['Join three tables. WHERE filters rows before grouping, HAVING filters groups after it.', 'তিনটি table জুড়ুন। WHERE দল করার আগে সারি বাছে, HAVING দল করার পরে দল বাছে।'], want: "SELECT p.name, SUM(i.qty) FROM order_items i JOIN orders o ON o.id = i.order_id JOIN products p ON p.id = i.product_id WHERE o.status = 'paid' GROUP BY p.id HAVING SUM(i.qty) >= 3" },
                { text: ['Joya (3) buys 2 bamboo lamps for 1200 each. Add order 105 and its item, and reduce the stock, in one transaction', 'Joya (৩) ১২০০ টাকা দরে ২টি bamboo lamp কিনলেন। এক transaction-এ order 105 ও তার item যোগ করুন, stock কমান'], hint: ['BEGIN; then two INSERTs and one UPDATE products SET stock = stock - 2; then COMMIT;', 'BEGIN; তারপর দুটি INSERT ও একটি UPDATE products SET stock = stock - 2; শেষে COMMIT;'], solution: "BEGIN;\nINSERT INTO orders VALUES(105, 3, 'paid', '2026-11-20');\nINSERT INTO order_items VALUES(105, 3, 2, 1200);\nUPDATE products SET stock = stock - 2 WHERE id = 3;\nCOMMIT;", check: ({ query, run }) => /begin/i.test(query) && /commit/i.test(query) && run('SELECT customer_id FROM orders WHERE id = 105')[0][0] === 3 && String(run('SELECT product_id, qty, price FROM order_items WHERE order_id = 105')) === '3,2,1200' && run('SELECT stock FROM products WHERE id = 3')[0][0] === 0 },
                { text: ['Finding orders by customer reads the whole table. Add an index, then prove that it is used', 'ক্রেতা ধরে order খুঁজতে পুরো table পড়তে হয়। একটি index দিন, তারপর প্রমাণ করুন সেটি ব্যবহার হচ্ছে'], hint: ['CREATE INDEX idx_customer ON orders(customer_id); then EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 1; Look for SCAN or SEARCH.', 'CREATE INDEX idx_customer ON orders(customer_id); তারপর EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 1; SCAN না SEARCH লেখা, দেখুন।'], solution: 'CREATE INDEX idx_customer ON orders(customer_id);\nEXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 1;', check: ({ rows, query }) => /explain/i.test(query) && rows.some(r => /SEARCH.*USING.*INDEX/i.test(r.join(' ')) && /customer_id/i.test(r.join(' '))) }],
            after: ['Now try to sell one more lamp: the CHECK on stock refuses it. When code and database both guard the rule, one mistake does not reach the customer.', 'এবার আরও একটি lamp বিক্রি করে দেখুন: stock-এর CHECK তা আটকে দেবে। কোড ও database দুটিই নিয়ম পাহারা দিলে একটি ভুল ক্রেতা পর্যন্ত পৌঁছায় না।'] },
        { id: 'check-booking', type: 'code', minutes: 15, title: ['Write the gatekeeper of an API', 'API-র দারোয়ান লিখুন'], fn: 'checkBooking',
            goal: ['A practice bus service receives bookings as JSON. Some are wrong, and one person tries to make themselves an admin. Write the function that decides what gets in.', 'অনুশীলনের একটি বাস সেবায় booking আসে JSON হয়ে। কিছু ভুল, আর একজন নিজেকে admin বানাতে চাইছেন। কী ভেতরে ঢুকবে, সেই function লিখুন।'],
            learn: ['Check the kind of value first, then its range. Build the saved object yourself, field by field. Never save the body as it came.', 'আগে মানটি কোন ধরনের দেখুন, তারপর সীমা। জমা রাখার object নিজে একটি একটি field দিয়ে বানান। যা এসেছে হুবহু তা জমা রাখবেন না।'],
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
                { label: ['A good booking is saved, with spaces trimmed', 'ঠিক booking জমা হয়, বাড়তি space বাদ যায়'], args: [{ name: '  Rima Das ', phone: '01700000000', seats: 2 }], want: { status: 201, saved: { name: 'Rima Das', phone: '01700000000', seats: 2 } } },
                { label: ['All wrong fields are reported together', 'সব ভুল field একসঙ্গে জানানো হয়'], args: [{ name: 'A', phone: '12345', seats: 9 }], want: { status: 422, errors: ['name', 'phone', 'seats'] } },
                { label: ['A missing body gives 400 and no crash', 'Body না থাকলে 400, crash নয়'], args: [null], want: { status: 400 } },
                { label: ['A list is not a booking', 'তালিকা কোনো booking নয়'], args: [[1, 2]], want: { status: 400 } },
                { label: ['Seats "2" sent as text is refused', 'Seats "2" (লেখা) গ্রহণযোগ্য নয়'], args: [{ name: 'Karim', phone: '01800000000', seats: '2' }], want: { status: 422, errors: ['seats'] } },
                { label: ['Half a seat is refused', 'আধা আসন হয় না'], args: [{ name: 'Karim', phone: '01800000000', seats: 2.5 }], want: { status: 422, errors: ['seats'] } },
                { label: ['The phone number has nothing extra at the end', 'Phone নম্বরের শেষে বাড়তি কিছু থাকবে না'], args: [{ name: 'Karim', phone: '01800000000; DROP', seats: 1 }], want: { status: 422, errors: ['phone'] } },
                { label: ['isAdmin and price are not saved', 'isAdmin ও price জমা হয় না'], args: [{ name: 'Sly', phone: '01900000000', seats: 1, isAdmin: true, price: 0 }], want: { status: 201, saved: { name: 'Sly', phone: '01900000000', seats: 1 } } }],
            after: ['Saving extra fields by accident is called mass assignment. Libraries such as Zod, Pydantic or Laravel’s validator write these checks shorter, but you decide the rules.', 'ভুলে বাড়তি field জমা হওয়ার নাম mass assignment। Zod, Pydantic বা Laravel validator এই যাচাই ছোট করে লেখে, কিন্তু নিয়ম ঠিক করবেন আপনি।'] },
        { id: 'clinic-token', type: 'request', minutes: 12, title: ['Follow a token through a clinic', 'একটি token ধরে ক্লিনিক ঘোরা'],
            goal: ['A made-up clinic API gives you a token at login. Your practice account is rima with password mango-42. Test whether its protection really works.', 'কাল্পনিক একটি ক্লিনিকের API login করলে token দেয়। আপনার অনুশীলনের account: rima, password: mango-42। এর সুরক্ষা সত্যিই কাজ করে কি না পরীক্ষা করুন।'],
            learn: ['Send a token like this: Authorization: Bearer THE_TOKEN. This practice token is name.role.number.signature. A real JWT also carries readable data and a signature.', 'Token এভাবে পাঠাতে হয়: Authorization: Bearer আপনার_TOKEN। অনুশীলনের token-এর গঠন name.role.number.signature। আসল JWT-তেও পড়া যায় এমন তথ্য ও একটি signature থাকে।'],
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
                { text: ['Ask for the appointments without a token', 'Token ছাড়া appointment চান'], hint: ['Use the second saved request and delete its Authorization line.', 'দ্বিতীয় সংরক্ষিত request নিয়ে Authorization লাইনটি মুছুন।'], check: c => c.req.path === '/appointments' && !c.req.headers.authorization && c.res.status === 401 },
                { text: ['Log in, then see your appointments with the token', 'Login করে token দিয়ে নিজের appointment দেখুন'], hint: ['Copy the token from the login answer in place of PASTE_YOUR_TOKEN.', 'Login-এর উত্তর থেকে token নিয়ে PASTE_YOUR_TOKEN-এর জায়গায় বসান।'], check: c => c.req.path === '/appointments' && c.res.status === 200 },
                { text: ['With the same token, ask for all patients and get 403', 'একই token দিয়ে সব রোগী চান, 403 পান'], hint: ['The server knows you now. Compare this answer with the 401 from before.', 'Server এখন আপনাকে চেনে। আগের 401-এর সঙ্গে এই উত্তর মেলান।'], check: c => c.res.status === 403 },
                { text: ['Change “patient” to “admin” inside the token and try again', 'Token-এর ভেতরে “patient” বদলে “admin” লিখে আবার চেষ্টা করুন'], hint: ['Edit only the second part of the token. Read the error.', 'Token-এর শুধু দ্বিতীয় অংশ বদলান। Error-টি পড়ুন।'], check: c => c.req.path === '/admin/patients' && /\.admin\./.test(c.req.headers.authorization || '') && c.res.status === 401 },
                { text: ['Log out, then try your old token once more', 'Logout করুন, তারপর পুরোনো token আবার চেষ্টা করুন'], hint: ['POST /logout with the token, then GET /appointments with the same token.', 'Token-সহ POST /logout, তারপর একই token দিয়ে GET /appointments।'], check: c => c.req.path === '/appointments' && /logged out/.test(c.res.text) }],
            solution: ['GET /appointments HTTP/1.1\nHost: clinic.example', 'POST /login HTTP/1.1\nHost: clinic.example\nContent-Type: application/json\n\n{"user":"rima","password":"mango-42"}', 'GET /appointments HTTP/1.1\nAuthorization: Bearer rima.patient.1.iesa0j', 'GET /admin/patients HTTP/1.1\nAuthorization: Bearer rima.patient.1.iesa0j', 'GET /admin/patients HTTP/1.1\nAuthorization: Bearer rima.admin.1.iesa0j', 'POST /logout HTTP/1.1\nAuthorization: Bearer rima.patient.1.iesa0j', 'GET /appointments HTTP/1.1\nAuthorization: Bearer rima.patient.1.iesa0j'],
            after: ['The role was readable, but the signature protected it. Logout worked only because this server keeps a list of ended tokens. Many systems use short-lived tokens for the same reason.', 'Role পড়া যাচ্ছিল, কিন্তু signature তাকে রক্ষা করেছে। Logout কাজ করেছে, কারণ এই server শেষ হওয়া token-এর তালিকা রাখে। একই কারণে অনেক system অল্প সময়ের token ব্যবহার করে।'] },
        { id: 'rate-limit', type: 'code', minutes: 15, title: ['Stop one user from flooding the API', 'একজনের request-এর বন্যা থামান'], fn: 'limiter',
            goal: ['A practice weather API slows down because one script asks hundreds of times a minute. Write a limiter that is fair to everyone else.', 'অনুশীলনের একটি আবহাওয়ার API ধীর হয়ে গেছে, কারণ একটি script মিনিটে শত শত request পাঠায়। অন্যদের জন্য ন্যায্য একটি limiter লিখুন।'],
            learn: ['Keep the times of each user’s accepted requests. For a new one, drop the times that are too old, count the rest, then decide. This is called a sliding window.', 'প্রতিটি user-এর গৃহীত request-এর সময় মনে রাখুন। নতুন request এলে বেশি পুরোনো সময় বাদ দিন, বাকিগুলো গুনুন, তারপর সিদ্ধান্ত নিন। এর নাম sliding window।'],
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
                { label: ['The third quick request is refused', 'দ্রুত তৃতীয় request ফেরত যায়'], args: [[{ user: 'rima', at: 0 }, { user: 'rima', at: 100 }, { user: 'rima', at: 200 }], 2, 1000], want: [200, 200, 429] },
                { label: ['One user’s flood does not block another user', 'একজনের বন্যায় অন্যজন আটকান না'], args: [[{ user: 'bot', at: 0 }, { user: 'bot', at: 1 }, { user: 'bot', at: 2 }, { user: 'rima', at: 3 }], 1, 1000], want: [200, 429, 429, 200] },
                { label: ['After the window passes, the user may ask again', 'সময় পেরোলে আবার চাওয়া যায়'], args: [[{ user: 'rima', at: 0 }, { user: 'rima', at: 999 }, { user: 'rima', at: 1000 }], 1, 1000], want: [200, 429, 200] },
                { label: ['The window slides: a burst around a full second is still caught', 'Window সরে চলে: সেকেন্ডের সীমানার দুই পাশের বন্যাও ধরা পড়ে'], args: [[{ user: 'rima', at: 900 }, { user: 'rima', at: 950 }, { user: 'rima', at: 1050 }, { user: 'rima', at: 1900 }], 2, 1000], want: [200, 200, 429, 200] },
                { label: ['Refused requests do not extend the punishment', 'ফেরত যাওয়া request-এর জন্য শাস্তি বাড়ে না'], args: [[{ user: 'rima', at: 0 }, { user: 'rima', at: 600 }, { user: 'rima', at: 1100 }], 1, 1000], want: [200, 429, 200] }],
            after: ['With several servers, the counts must live in one shared place, often Redis. Send a Retry-After header too, so that a polite client knows how long to wait.', 'কয়েকটি server থাকলে গণনা এক জায়গায় রাখতে হয়, প্রায়ই Redis-এ। সঙ্গে Retry-After header দিন, যাতে ভদ্র client জানে কতক্ষণ অপেক্ষা করবে।'] },
        { id: 'failed-release', type: 'terminal', minutes: 15, title: ['The release broke the booking app', 'Release-এর পর booking app বন্ধ'],
            goal: ['You are on duty for a practice clinic app. The new version went out five minutes ago and nobody can book. Find out why, repair it, and prove that it works.', 'আপনি অনুশীলনের একটি ক্লিনিকের app-এর দায়িত্বে। পাঁচ মিনিট আগে নতুন version গেছে, এখন কেউ book করতে পারছেন না। কারণ খুঁজুন, ঠিক করুন, আর কাজ করছে তা প্রমাণ করুন।'],
            learn: ['Work in this order: look from outside, read the log, make one change, check again. Special commands here: curl URL, app restart, app migrate.', 'এই ক্রমে চলুন: বাইরে থেকে দেখুন, log পড়ুন, একটি জিনিস বদলান, আবার দেখুন। এখানকার বিশেষ command: curl URL, app restart, app migrate।'],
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
                { text: ['See the problem the way a user does: call the health page', 'ব্যবহারকারীর চোখে সমস্যা দেখুন: health page ডাকুন'], hint: ['README.txt has the address. Type cat README.txt first.', 'ঠিকানা README.txt-এ আছে। আগে cat README.txt লিখুন।'], check: c => /^curl/.test(c.cmd) && /502/.test(c.out) },
                { text: ['Show only the ERROR lines of the log', 'Log-এর শুধু ERROR লাইনগুলো দেখান'], hint: ['grep ERROR log/app.log', 'grep ERROR log/app.log'], check: c => /missing setting DB_URL/.test(c.out) && !/INFO|DEBUG/.test(c.out) && /log/.test(c.cmd) },
                { text: ['Fix the setting and restart, so that health answers 200', 'Setting ঠিক করে restart দিন, যাতে health 200 দেয়'], hint: ['Compare app/.env with app/.env.example. You can add a line: echo "NAME=value" >> app/.env', 'app/.env ও app/.env.example মিলিয়ে দেখুন। লাইন যোগ করতে: echo "NAME=value" >> app/.env'], check: c => /health/.test(c.cmd) && /200 OK/.test(c.out) },
                { text: ['Health is fine, but do bookings work? Check, find the second cause and repair it', 'Health ঠিক, কিন্তু booking চলছে কি? দেখুন, দ্বিতীয় কারণ খুঁজে ঠিক করুন'], hint: ['Call /bookings, then look at the end of the log. A new column needs a migration.', '/bookings ডাকুন, তারপর log-এর শেষটা দেখুন। নতুন column-এর জন্য migration লাগে।'], check: c => /bookings/.test(c.cmd) && /200 OK/.test(c.out) },
                { text: ['One log line should never have been written. Submit its time, such as 10:00:01', 'Log-এর একটি লাইন কখনোই লেখা উচিত ছিল না। তার সময় submit করুন, যেমন 10:00:01'], hint: ['Look for something secret. Then: submit 10:..:..', 'গোপন কিছু লেখা আছে কি না খুঁজুন। তারপর: submit 10:..:..'], check: c => c.answer === '10:15:02' }],
            solution: ['cat README.txt', 'curl http://clinic.example/health', 'grep ERROR log/app.log', 'cat app/.env.example', 'echo "DB_URL=postgres://app@db.example/clinic" >> app/.env', 'app restart', 'curl http://clinic.example/health', 'curl http://clinic.example/bookings', 'tail -n 2 log/app.log', 'app migrate', 'curl http://clinic.example/bookings', 'grep password log/app.log', 'submit 10:15:02'],
            after: ['A green health page did not mean that bookings worked. Next time, let the release run the migration and one real request by itself, and roll back when it fails. The leaked password must be changed.', 'Health page ঠিক থাকলেও booking চলছিল না। পরের বার release নিজেই migration ও একটি আসল request চালাক, ব্যর্থ হলে আগের version-এ ফিরুক। ফাঁস হওয়া password-টি অবশ্যই বদলাতে হবে।'] },
        { id: 'cursor-pages', type: 'sql', minutes: 30, title: ['Pages that never skip a post', 'এমন page যেখানে কোনো post বাদ পড়ে না'],
 goal: ['A made-up campus feed shows three posts at a time. New posts arrive while people scroll, and page numbers show some posts twice. Build cursor pages.', 'কাল্পনিক campus feed-এ একবারে তিনটি post দেখায়। Scroll করার সময় নতুন post আসে, তাই page number দিয়ে কিছু post দুবার দেখা যায়। Cursor দিয়ে page বানান।'],
 learn: ['A cursor remembers the last row you saw. The next page asks for rows after it in the same order. When two rows share a time, the id must break the tie, in the order and in the condition.', 'Cursor শেষ দেখা সারিটি মনে রাখে। পরের page একই ক্রমে তার পরের সারি চায়। দুটি সারির সময় সমান হলে id দিয়ে ভাগ করতে হয়, ক্রমেও, শর্তেও।'],
 after: ['Cursors stay correct when rows arrive and stay fast with an index on (created_at, id). They cannot jump to page 57, and that is usually fine.', 'নতুন সারি এলেও cursor ঠিক থাকে, আর (created_at, id) index থাকলে দ্রুত থাকে। সরাসরি ৫৭ নম্বর page-এ যেতে পারে না, সাধারণত তাতে সমস্যা নেই।'],
 seed: `CREATE TABLE posts(id INTEGER PRIMARY KEY, author TEXT NOT NULL, created_at TEXT NOT NULL, hidden INTEGER NOT NULL DEFAULT 0);
INSERT INTO posts VALUES (1,'Rima','2026-05-01 09:00',0),(2,'Tareq','2026-05-01 09:05',0),(3,'Mitu','2026-05-01 09:05',0),(4,'Rima','2026-05-01 09:05',0),(5,'Jony','2026-05-01 09:10',1),(6,'Mitu','2026-05-01 09:12',0),(7,'Tareq','2026-05-01 09:15',0),(8,'Rima','2026-05-01 09:15',0),(9,'Jony','2026-05-01 09:20',0);`,
 starter: 'SELECT id, author, created_at FROM posts ORDER BY created_at DESC LIMIT 3;',
 tasks: [
 { text: ['First page: the three newest posts that are not hidden, newest first. With equal times, the bigger id comes first. Show id, author, created_at.', 'প্রথম page: লুকানো নয় এমন সবচেয়ে নতুন তিনটি post, নতুনটি আগে। সময় সমান হলে বড় id আগে। id, author, created_at দেখান।'], hint: ['ORDER BY can take two columns.', 'ORDER BY দুটি column নিতে পারে।'], ordered: true, want: 'SELECT id, author, created_at FROM posts WHERE hidden=0 ORDER BY created_at DESC, id DESC LIMIT 3' },
 { text: ['The last post seen was id 7 at 2026-05-01 09:15. Get the next three.', 'শেষ দেখা post id 7, সময় 2026-05-01 09:15। পরের তিনটি আনুন।'], hint: ['SQLite can compare pairs: (created_at, id) < (…, …).', 'SQLite জোড়া তুলনা করতে পারে: (created_at, id) < (…, …)।'], ordered: true, want: `SELECT id, author, created_at FROM posts WHERE hidden=0 AND (created_at, id) < ('2026-05-01 09:15', 7) ORDER BY created_at DESC, id DESC LIMIT 3` },
 { text: ['Now the last post seen was id 3 at 09:05. Get the rest. A condition on time alone loses a post here.', 'এবার শেষ দেখা post id 3, সময় 09:05। বাকিগুলো আনুন। শুধু সময় দিয়ে শর্ত দিলে এখানে একটি post হারায়।'], hint: ['Post 2 has the same minute as post 3.', 'Post 2 আর post 3-এর মিনিট একই।'], ordered: true, want: `SELECT id, author, created_at FROM posts WHERE hidden=0 AND (created_at, id) < ('2026-05-01 09:05', 3) ORDER BY created_at DESC, id DESC LIMIT 3` },
 { text: ['The page needs to know if there is more. For the same cursor as task 2, show one row with one number: 1 if more than three posts remain, otherwise 0.', 'আরও আছে কি না page-কে জানাতে হবে। ২ নম্বর কাজের cursor-এ একটি সংখ্যা দেখান: তিনটির বেশি post বাকি থাকলে 1, নইলে 0।'], hint: ['Count at most four rows inside a subquery, then compare with 3.', 'Subquery-তে সর্বোচ্চ চারটি সারি গুনে 3-এর সঙ্গে তুলনা করুন।'], want: `SELECT COUNT(*) > 3 AS more FROM (SELECT 1 FROM posts WHERE hidden=0 AND (created_at, id) < ('2026-05-01 09:15', 7) LIMIT 4)` },
 { text: ['Create an index that matches the order, so the database can start reading at the cursor.', 'ক্রমের সঙ্গে মেলে এমন index বানান, যাতে database cursor থেকেই পড়া শুরু করতে পারে।'], hint: ['CREATE INDEX name ON posts(first, second);', 'CREATE INDEX name ON posts(first, second);'], check: ({ run }) => run(`SELECT name FROM sqlite_master WHERE type='index' AND tbl_name='posts' AND sql IS NOT NULL`).some(([n]) => { const c = run(`SELECT name FROM pragma_index_info('${String(n).replace(/'/g, "''")}')`).flat().join(); return c.startsWith('created_at,id') || c.startsWith('hidden,created_at,id'); }), solution: 'CREATE INDEX posts_feed ON posts(created_at, id);' }] },
        { id: 'job-queue', type: 'code', minutes: 55, title: ['A job queue that survives a dead worker', 'Worker মারা গেলেও টিকে থাকে এমন job queue'],
 goal: ['A made-up shop sends receipts from a queue. Workers crash sometimes. Write the queue so that no job is lost and no job runs for ever.', 'কাল্পনিক দোকান queue থেকে রসিদ পাঠায়। Worker মাঝে মাঝে মারা যায়। এমন queue লিখুন যাতে কোনো job হারায় না, আবার চিরকাল চলেও না।'],
 learn: ['A taken job is hidden for some seconds. If it is not finished in that time, it becomes visible again and another worker may take it. After too many tries it goes to the dead list.', 'নেওয়া job কয়েক সেকেন্ড লুকানো থাকে। সেই সময়ে শেষ না হলে আবার দেখা যায়, অন্য worker নিতে পারে। বেশি বার চেষ্টা হলে dead list-এ যায়।'],
 after: ['This is at-least-once delivery: a slow worker and a new worker may both do the job. That is why the job itself must be safe to repeat.', 'এটাই at-least-once delivery: ধীর worker ও নতুন worker দুজনই কাজটি করতে পারে। তাই job এমন হতে হবে যেন দুবার চললেও ক্ষতি না হয়।'],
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
 { args: [[{ t: 0, do: 'add', job: 'r1' }, { t: 1, do: 'add', job: 'r2' }, { t: 2, do: 'take', by: 'A' }, { t: 3, do: 'take', by: 'B' }, { t: 4, do: 'done', by: 'A' }, { t: 5, do: 'take', by: 'A' }], 30, 3], want: { taken: ['A:r1', 'B:r2', 'A:none'], finished: ['r1'], dead: [] }, label: ['Two workers never hold the same job', 'দুই worker একই job ধরে না'] },
 { args: [[{ t: 0, do: 'add', job: 'r1' }, { t: 1, do: 'take', by: 'A' }, { t: 20, do: 'take', by: 'B' }, { t: 31, do: 'take', by: 'B' }, { t: 35, do: 'done', by: 'B' }], 30, 3], want: { taken: ['A:r1', 'B:none', 'B:r1'], finished: ['r1'], dead: [] }, label: ['A dies, and at second 31 the job comes back', 'A মারা যায়, ৩১ সেকেন্ডে job ফিরে আসে'] },
 { args: [[{ t: 0, do: 'add', job: 'r1' }, { t: 0, do: 'take', by: 'A' }, { t: 40, do: 'done', by: 'A' }, { t: 41, do: 'take', by: 'B' }], 30, 3], want: { taken: ['A:r1', 'B:r1'], finished: [], dead: [] }, label: ['A late “done” is ignored', 'দেরিতে আসা “done” বাদ'] },
 { args: [[{ t: 0, do: 'add', job: 'bad' }, { t: 1, do: 'add', job: 'ok' }, { t: 2, do: 'take', by: 'A' }, { t: 20, do: 'take', by: 'A' }, { t: 40, do: 'take', by: 'A' }, { t: 41, do: 'done', by: 'A' }], 10, 2], want: { taken: ['A:bad', 'A:bad', 'A:ok'], finished: ['ok'], dead: ['bad'] }, label: ['A poisonous job is set aside and the next one runs', 'বিষাক্ত job সরিয়ে রেখে পরেরটি চলে'] }] }
    ]
});
