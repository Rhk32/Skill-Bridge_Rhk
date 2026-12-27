// Sector: database administration. The SQL labs run a real SQLite in the page; every company, person and number is made up.
SkillSectors.add({
    id: 'database', checkedOn: '2026-12-23',
    intro: ['Learn to look after the data a whole organisation depends on: design it well, keep it fast, control who can touch it, and bring it back after a disaster.', 'একটি প্রতিষ্ঠান চলে তার data-র ওপর ভর করে। সেই data কীভাবে দেখে রাখতে হয়, শিখুন: ভালো করে সাজানো, দ্রুত খুঁজে পাওয়া, কে হাত দিতে পারবেন তা ঠিক করা, আর দুর্ঘটনা হলে ফিরিয়ে আনা।'],
    jobs: ['Junior database administrator (DBA), database support engineer, SQL developer, data operations engineer. Banks, telecoms and hospitals hire for these, and some of the work is at night.', 'জুনিয়র database administrator (DBA), database support engineer, SQL developer, data operations engineer। ব্যাংক, telecom আর হাসপাতালে এমন চাকরি থাকে। কিছু কাজ রাতে করতে হয়।'],
    start: ['Comfort with a computer and simple logic. Knowing basic SELECT queries helps. Linux commands help from module 4.', 'কম্পিউটার চালাতে স্বচ্ছন্দ হলেই হবে, আর সহজ যুক্তি বুঝতে হবে। SELECT query জানা থাকলে সুবিধা। মডিউল ৪ থেকে Linux-এর command কাজে লাগবে।'],
    rules: [
        ['Never practise on a real organisation’s database. Use your own computer, a free online one, or these labs.', 'কোনো প্রতিষ্ঠানের আসল database-এ অনুশীলন করবেন না। নিজের কম্পিউটার, ফ্রি online database বা এখানকার ল্যাব ব্যবহার করুন।'],
        ['Being able to read a record does not mean you may. Open personal data only when a task needs it, and never copy it out.', 'একটি record খুলতে পারছেন মানেই তা দেখার অনুমতি আছে, এমন নয়। কাজের দরকার ছাড়া কারও ব্যক্তিগত তথ্য দেখবেন না, আর কখনো বাইরে কপি করবেন না।']
    ],
    university: { buet: ['CSE215 Database', 'CSE453 High Performance Database System', 'CSE313 Operating System'], du: ['CSE 2201 Database Management System', 'CSE 4237 Parallel and Distributed Database Systems', 'CSE 3109 Operating System'] },
    resources: {
        pgjoin: { name: 'PostgreSQL Exercises: joins and subqueries', by: 'pgexercises.com', kind: 'lab', access: 'free', url: 'https://pgexercises.com/questions/joins/' },
        murder: { name: 'SQL Murder Mystery', by: 'Knight Lab, Northwestern University', kind: 'lab', access: 'free', url: 'https://mystery.knightlab.com' },
        devgym: { name: 'Databases for Developers', by: 'Oracle Dev Gym', kind: 'course', access: 'account', url: 'https://devgym.oracle.com/devgym/database-for-developers.html' },
        third: { name: 'Workout: third normal form', by: 'Oracle Dev Gym', kind: 'lab', access: 'account', url: 'https://devgym.oracle.com/pls/apex/dg/workout/normally-normalized-third-normal-form.html' },
        cmu: { name: '15-445 Database Systems: lectures and notes', by: 'Carnegie Mellon University', kind: 'course', access: 'free', url: 'https://15445.courses.cs.cmu.edu/fall2025/schedule.html', note: ['The strongest free course on how databases work inside. It is hard, so take it after module 3', 'Database ভেতরে কীভাবে চলে, তা শেখার খুব ভালো একটি ফ্রি কোর্স। তবে কঠিন, তাই মডিউল ৩ শেষ করে নিন'] },
        iso: { name: 'Transaction isolation', by: 'PostgreSQL', kind: 'docs', access: 'free', url: 'https://www.postgresql.org/docs/current/transaction-iso.html' },
        luke: { name: 'Use The Index, Luke', by: 'Markus Winand', kind: 'book', access: 'free', url: 'https://use-the-index-luke.com/sql/preface' },
        lukequiz: { name: '3-minute index quiz', by: 'Use The Index, Luke', kind: 'lab', access: 'free', url: 'https://use-the-index-luke.com/3-minute-quiz' },
        explain: { name: 'Using EXPLAIN', by: 'PostgreSQL', kind: 'docs', access: 'free', url: 'https://www.postgresql.org/docs/current/using-explain.html' },
        dump: { name: 'SQL dump: backup and restore', by: 'PostgreSQL', kind: 'docs', access: 'free', url: 'https://www.postgresql.org/docs/current/backup-dump.html' },
        pitr: { name: 'Continuous archiving and point-in-time recovery', by: 'PostgreSQL', kind: 'docs', access: 'free', url: 'https://www.postgresql.org/docs/19/continuous-archiving.html' },
        priv: { name: 'Privileges', by: 'PostgreSQL', kind: 'docs', access: 'free', url: 'https://www.postgresql.org/docs/current/ddl-priv.html' },
        owasp: { name: 'Database Security Cheat Sheet', by: 'OWASP', kind: 'docs', access: 'free', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Database_Security_Cheat_Sheet.html' },
        stats: { name: 'Watching activity: pg_stat_activity and more', by: 'PostgreSQL', kind: 'docs', access: 'free', url: 'https://www.postgresql.org/docs/current/monitoring-stats.html' },
        ozar: { name: 'Free SQL Server classes', by: 'Brent Ozar Unlimited', kind: 'video', access: 'account', url: 'https://training.brentozar.com/courses/category/Free', note: ['Only the classes in this list are free; the others on the site are paid', 'শুধু এই তালিকার class-গুলো ফ্রি। সাইটের বাকিগুলোর জন্য টাকা লাগে'] },
        mongo: { name: 'Self-managed database admin path', by: 'MongoDB University', kind: 'course', access: 'account', url: 'https://learn.mongodb.com/learning-paths/self-managed-database-administrator' },
        roadmap: { name: 'PostgreSQL DBA roadmap', by: 'roadmap.sh', kind: 'docs', access: 'free', url: 'https://roadmap.sh/postgresql-dba' },
        dp300: { name: 'Study guide: Azure Database Administrator (DP-300)', by: 'Microsoft Learn', kind: 'docs', access: 'free', url: 'https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-300', note: ['The study guide is free to read; the exam is paid', 'Study guide ফ্রিতে পড়া যায়, তবে পরীক্ষা দিতে টাকা লাগে'] },
        oracle: { name: 'Oracle Database Administration certification', by: 'Oracle University', kind: 'cert', access: 'paid', url: 'https://blogs.oracle.com/oracleuniversity/announcing-oracle-database-23ai-administration-professional-certification-learning-path', note: ['Many large banks run Oracle. Check the current exam name and fee with Oracle before you pay', 'অনেক বড় ব্যাংকে Oracle চলে। টাকা দেওয়ার আগে Oracle-এর সাইটে দেখে নিন পরীক্ষার নাম আর ফি এখন কী'] }
    },
    modules: [
        { id: 'design', level: 1, title: ['SQL and good table design', 'SQL আর ভালো করে সাজানো table'],
            why: ['A fact stored in two places will one day disagree with itself. Good design makes that impossible.', 'একই তথ্য দুই জায়গায় রাখলে একদিন দুই জায়গায় দুই রকম লেখা থাকবে। Design ভালো হলে এমন হওয়ার সুযোগই থাকে না।'],
            plan: [
                { days: 4, text: ['SQL first: finish the join exercises, then 40 queries on a shop database, with groups, subqueries and CTEs.', 'আগে SQL। Join-এর অনুশীলনগুলো শেষ করুন। তারপর একটি দোকানের database-এ group, subquery আর CTE দিয়ে ৪০টি query লিখুন।'] },
                { days: 3, text: ['Turn five paper forms into tables. Mark keys, bring them to third normal form, and say where you would repeat data on purpose.', 'পাঁচটি কাগজের form থেকে table বানান। Key কোনগুলো দাগ দিন, third normal form-এ আনুন, আর কোথায় ইচ্ছা করে একই data দুবার রাখবেন তা বলুন।'] },
                { days: 3, text: ['Do the lab, then solve the SQL Murder Mystery. Write CHECK, UNIQUE and FOREIGN KEY rules that stop ten bad rows.', 'ল্যাবটি করুন, তারপর SQL Murder Mystery। এরপর এমন CHECK, UNIQUE আর FOREIGN KEY লিখুন, যা দশটি ভুল সারি আটকে দেয়।'] }],
            build: ['A clinic database with at least five tables, a drawing, and a file of bad rows that are all refused.', 'অন্তত পাঁচটি table নিয়ে একটি ক্লিনিকের database, সঙ্গে তার ছবি। আর একটি file-এ কিছু ভুল সারি, যার একটিও database নেয় না।'],
            done: [
                ['Design tables from a one-page description', 'এক পেজের বর্ণনা পড়েই table design করতে পারেন'],
                ['Explain each normal form with your own bad example', 'নিজের একটি ভুল উদাহরণ দিয়ে প্রতিটি normal form বুঝিয়ে বলতে পারেন'],
                ['Let the database, not hope, protect the data', 'সবাই ঠিক লিখবেন এই আশায় না থেকে, database-এর নিয়ম দিয়ে data রক্ষা করেন']],
            concepts: [
                { name: ['Primary and foreign keys', 'Primary key আর foreign key'], text: ['A primary key names one row. A foreign key points to a row in another table, and the database refuses a pointer to nothing.', 'Primary key দিয়ে একটি সারিকে চেনা যায়। Foreign key বলে দেয় অন্য table-এর কোন সারির সঙ্গে সম্পর্ক। সেই সারি না থাকলে database তা লিখতেই দেয় না।'] },
                { name: ['Normal forms', 'Normal form'], text: ['Each fact lives in one place: in the table of the thing it describes.', 'প্রতিটি তথ্য থাকে একটি জায়গায়: তথ্যটি যার কথা বলে, তার table-এ।'] },
                { name: ['Constraints', 'Constraint'], text: ['NOT NULL, UNIQUE and CHECK are rules that hold even when an app has a bug.', 'NOT NULL, UNIQUE আর CHECK এমন নিয়ম, যা অ্যাপে bug থাকলেও ভুল data আটকায়।'] },
                { name: ['When to repeat data', 'কখন একই তথ্য দুবার রাখা যায়'], text: ['Sometimes a copied column saves a heavy join. Do it on purpose, and write down who keeps it correct.', 'কখনো কখনো একটি column অন্য table-এও রাখলে ভারী join লাগে না। তবে ভেবেচিন্তে করুন, আর কে সেটি ঠিক রাখবেন তা লিখে রাখুন।'] }],
            labs: ['normalise'],
            practice: [{ key: 'pgjoin', do: ['Do the joins until they feel easy.', 'সহজ মনে না হওয়া পর্যন্ত join-গুলো করতে থাকুন।'] }, { key: 'murder', do: ['Solve a crime using only SQL.', 'শুধু SQL দিয়ে একটি অপরাধের রহস্য বের করুন।'] }, { key: 'third', do: ['Test yourself on third normal form.', 'Third normal form কতটা বুঝেছেন, দেখে নিন।'] }, { key: 'devgym', do: ['Follow the foundation class from tables to joins.', 'Table থেকে join পর্যন্ত একদম শুরুর class-টি করুন।'] }] },
        { id: 'transactions', level: 1, title: ['Transactions and many users at once', 'Transaction, আর একসঙ্গে অনেক ব্যবহারকারী'],
            why: ['Money must never leave one account without reaching another, even if the power fails between the two steps.', 'দুই ধাপের মাঝে বিদ্যুৎ চলে গেলেও এমন হওয়া চলবে না যে এক account থেকে টাকা বেরিয়ে গেল, কিন্তু অন্যটিতে পৌঁছাল না।'],
            plan: [
                { days: 3, text: ['Open two sessions side by side. Produce a lost update, a dirty read if possible, and a phantom. Note which level stops each.', 'পাশাপাশি দুটি session খুলুন। তারপর lost update, পারলে dirty read, আর phantom ঘটিয়ে দেখুন। কোন level কোনটি আটকায়, লিখে রাখুন।'] },
                { days: 2, text: ['Do the transfer lab. Then write a booking that cannot sell one seat twice, in two different ways.', 'Transfer-এর ল্যাবটি করুন। তারপর এমন booking লিখুন, যাতে এক আসন দুবার বিক্রি হতে পারে না। কাজটি দুই উপায়ে করুন।'] },
                { days: 3, text: ['Do the deadlock lab. Then cause a real deadlock in PostgreSQL, read its message, and remove it by changing the order.', 'Deadlock-এর ল্যাবটি করুন। তারপর PostgreSQL-এ সত্যি একটি deadlock ঘটান, কী বার্তা আসে পড়ুন, আর ক্রম বদলে সমস্যাটি দূর করুন।'] }],
            build: ['A two-session script that shows four problems and their fixes, ready to demonstrate to a team.', 'দুই session-এর একটি script, যা চারটি সমস্যা আর তাদের সমাধান দেখায়। Team-এর সামনে চালিয়ে দেখানোর মতো।'],
            done: [
                ['Explain ACID with money', 'টাকা পাঠানোর উদাহরণ দিয়ে ACID বুঝিয়ে বলতে পারেন'],
                ['Choose an isolation level and say its price', 'Isolation level বেছে নিতে পারেন, আর তার জন্য কী ছাড়তে হবে বলতে পারেন'],
                ['Keep transactions short, and know why', 'Transaction ছোট রাখেন, আর কেন রাখেন তা জানেন']],
            concepts: [
                { name: ['ACID', 'ACID'], text: ['All or nothing, rules always kept, users do not disturb each other, and saved means saved.', 'হয় সবটা হবে, না হয় কিছুই না। নিয়ম সব সময় মানা হয়। একজনের কাজে অন্যজনের কাজ নষ্ট হয় না। আর একবার জমা হলে তা থেকে যায়।'] },
                { name: ['COMMIT and ROLLBACK', 'COMMIT আর ROLLBACK'], text: ['COMMIT keeps every change since BEGIN. ROLLBACK forgets them all.', 'BEGIN-এর পরে যা যা বদলেছেন, COMMIT তা রেখে দেয়। ROLLBACK সব ফিরিয়ে নেয়।'] },
                { name: ['Isolation levels', 'Isolation level'], text: ['They decide how much one running transaction sees of another. Stricter is safer, and some work must be tried again.', 'একটি transaction চলার সময় আরেকটির কতটুকু দেখতে পাবে, এটি তা ঠিক করে। যত কড়া, তত নিরাপদ, তবে কিছু কাজ আবার করতে হয়।'] },
                { name: ['Locks and deadlocks', 'Lock আর deadlock'], text: ['Two transactions that wait for each other are in a deadlock. The database stops one. Keep transactions short and touch tables in the same order.', 'দুটি transaction একে অন্যের জন্য অপেক্ষা করতে থাকলে তাকে বলে deadlock। Database তখন একটিকে থামিয়ে দেয়। Transaction ছোট রাখুন, আর সব সময় একই ক্রমে table ধরুন।'] }],
            labs: ['transfer', 'deadlock'],
            practice: [{ key: 'iso', do: ['Open two windows on your own PostgreSQL and repeat the examples.', 'নিজের PostgreSQL-এ দুটি window খুলে উদাহরণগুলো করে দেখুন।'] }, { key: 'cmu', do: ['Watch the lectures on concurrency control.', 'Concurrency control-এর lecture দেখুন।'] }] },
        { id: 'performance', level: 2, title: ['Indexes and query plans', 'Index আর query plan'],
            why: ['“The system is slow” is the call a DBA gets most. The plan shows why, so you do not have to guess.', 'একজন DBA সবচেয়ে বেশি যে কথাটি শোনেন তা হলো “system ধীর”। Plan দেখলে কারণটা জানা যায়, আন্দাজ করতে হয় না।'],
            plan: [
                { days: 3, text: ['Load a million made-up rows. Learn to read EXPLAIN ANALYZE: scan, join type, rows guessed and real.', 'দশ লাখ বানানো সারি ঢোকান। তারপর EXPLAIN ANALYZE পড়তে শিখুন: কেমন scan, কেমন join, কত সারি ভেবেছিল আর আসলে কত।'] },
                { days: 3, text: ['Do the lab and the Use The Index, Luke quiz. Fix ten slow queries, and write the plan before and after.', 'ল্যাবটি আর Use The Index, Luke-এর quiz করুন। তারপর দশটি ধীর query ঠিক করুন, আর আগের ও পরের plan লিখে রাখুন।'] },
                { days: 3, text: ['Measure what indexes cost on insert. Remove two useless ones. Try partial and covering indexes.', 'Index থাকলে insert কতটা ধীর হয়, মাপুন। কাজে লাগে না এমন দুটি index সরান। Partial আর covering index দিয়েও দেখুন।'] }],
            build: ['A tuning report: five slow queries, plans, the change you made, and times measured three times each.', 'Query দ্রুত করার একটি report: পাঁচটি ধীর query, তাদের plan, কী বদলালেন, আর তিনবার করে মাপা সময়।'],
            done: [
                ['Predict if an index will be used', 'Index কাজে লাগবে কি না, আগেই বলতে পারেন'],
                ['Order index columns for a given query', 'Query দেখে index-এর column কোন ক্রমে থাকবে, ঠিক করতে পারেন'],
                ['Say no to an index that costs more than it gives', 'যে index-এ লাভের চেয়ে খরচ বেশি, তা সরিয়ে দেন']],
            concepts: [
                { name: ['Scan and search', 'Scan আর search'], text: ['A scan reads every row. A search uses an index to jump to the right ones.', 'Scan প্রতিটি সারি পড়ে। Search index ধরে সরাসরি দরকারি সারিতে চলে যায়।'] },
                { name: ['Column order in an index', 'Index-এ column কোন ক্রমে থাকবে'], text: ['Like a phone book sorted by surname, then first name: useless if you know only the first name.', 'ভাবুন, একটি phone book আগে পদবি, তারপর নাম ধরে সাজানো। শুধু নাম জানলে তা কাজে লাগে না। Index-ও তেমন।'] },
                { name: ['Do not hide the column', 'Column-কে function-এর ভেতরে লুকাবেন না'], text: ['A function around a column, such as year(created_at), stops a normal index from helping. Write a range.', 'Column-টি function-এর ভেতরে দিলে, যেমন year(created_at), সাধারণ index আর কাজে লাগে না। তার বদলে কবে থেকে কবে পর্যন্ত, তা লিখুন।'] },
                { name: ['Every index has a price', 'প্রতিটি index-এর একটি দাম আছে'], text: ['Each INSERT must update every index. Remove those nobody uses.', 'প্রতিটি INSERT-এর সময় সব index-ও বদলাতে হয়। তাই যেটি কেউ ব্যবহার করে না, সেটি সরিয়ে দিন।'] }],
            labs: ['index-plan'],
            practice: [{ key: 'lukequiz', do: ['Take the quiz first. Most people get some wrong.', 'আগে quiz-টি দিন। প্রায় সবাই কিছু না কিছু ভুল করেন।'] }, { key: 'luke', do: ['Read the chapter on the WHERE clause.', 'WHERE clause-এর অধ্যায়টি পড়ুন।'] }, { key: 'explain', do: ['Learn to read a PostgreSQL plan from the inside out.', 'PostgreSQL-এর plan ভেতর থেকে বাইরের দিকে পড়তে শিখুন।'] }] },
        { id: 'backup', level: 2, title: ['Backup and recovery', 'Backup আর ফিরিয়ে আনা'],
            why: ['Disks fail and people delete the wrong table. On that day, only one question matters: can you bring it back?', 'Disk নষ্ট হয়, মানুষ ভুল table মুছে ফেলেন। সেদিন একটাই প্রশ্ন থাকে: ফিরিয়ে আনতে পারবেন তো?'],
            plan: [
                { days: 3, text: ['pg_dump, restore, base backup, WAL and point-in-time recovery: do each one by hand twice.', 'pg_dump, restore, base backup, WAL আর point-in-time recovery শিখুন। প্রতিটি নিজে হাতে দুবার করুন।'] },
                { days: 2, text: ['Do the lab. Then agree RPO and RTO with an imaginary clinic owner, and design a plan with its cost.', 'ল্যাবটি করুন। তারপর একটি কাল্পনিক ক্লিনিকের মালিকের সঙ্গে RPO আর RTO ঠিক করুন, আর খরচসহ একটি পরিকল্পনা বানান।'] },
                { days: 3, text: ['Drop a table “by mistake” at a time a friend chooses. Bring it back to one minute before. Time yourself.', 'বন্ধু যে সময় বলবেন, ঠিক তখন “ভুল করে” একটি table মুছে ফেলুন। তারপর তার এক মিনিট আগের অবস্থায় ফিরিয়ে আনুন, আর কত সময় লাগল মাপুন।'] }],
            build: ['A recovery guide that a sleepy colleague could follow at 3 a.m., tested by someone else.', 'Data ফিরিয়ে আনার এমন একটি guide, যা রাত ৩টায় ঘুমচোখেও একজন সহকর্মী মেনে চলতে পারেন। অন্য কেউ চালিয়ে দেখেছেন।'],
            done: [
                ['Restore, not only back up', 'শুধু backup নেওয়া নয়, restore-ও করতে পারেন'],
                ['Recover to a chosen minute', 'যে মিনিট বেছে নেবেন, ঠিক সেই মিনিটের অবস্থায় ফিরতে পারেন'],
                ['Explain why a replica copies your mistake', 'Replica কেন আপনার ভুলটিও কপি করে ফেলে, বলতে পারেন']],
            concepts: [
                { name: ['RPO', 'RPO'], text: ['How much recent work may be lost, in time. “15 minutes” means a copy at least every 15 minutes.', 'কত সময়ের কাজ হারিয়ে গেলেও চলবে। “১৫ মিনিট” মানে অন্তত প্রতি ১৫ মিনিটে একবার কপি রাখতে হবে।'] },
                { name: ['RTO', 'RTO'], text: ['How long the service may stay down while you restore.', 'Data ফিরিয়ে আনার সময় সেবা কতক্ষণ বন্ধ থাকলে চলবে।'] },
                { name: ['Full backup and log', 'Full backup আর log'], text: ['A full backup is a complete copy. The log holds every change since, so you can replay to any minute, even the one just before a mistake.', 'Full backup মানে সবকিছুর একটি কপি। তার পরে যা যা বদলেছে, সব থাকে log-এ। তাই যেকোনো মিনিটে ফেরা যায়, এমনকি ভুলটি হওয়ার ঠিক আগের মিনিটেও।'] },
                { name: ['A replica is not a backup', 'Replica কিন্তু backup নয়'], text: ['A replica copies your mistakes too, usually within a second.', 'Replica আপনার ভুলও কপি করে, সাধারণত এক সেকেন্ডের মধ্যেই।'] }],
            labs: ['backup-plan'],
            practice: [{ key: 'dump', do: ['Dump your practice database, drop it, and restore it. Time yourself.', 'অনুশীলনের database-টি dump করুন, মুছে ফেলুন, তারপর restore করুন। কত সময় লাগল দেখুন।'] }, { key: 'pitr', do: ['Set up log archiving and recover to a chosen minute.', 'Log জমা রাখা চালু করুন, তারপর নিজের বেছে নেওয়া একটি মিনিটে ফিরে যান।'] }] },
        { id: 'access', level: 2, title: ['Users, roles and safety', 'User, role আর নিরাপত্তা'],
            why: ['Most people need far less access than they ask for. Giving only what the job needs limits every later mistake.', 'বেশির ভাগ মানুষ যত access চান, কাজের জন্য তার চেয়ে অনেক কম লাগে। শুধু যতটুকু দরকার ততটুকু দিলে পরে ভুল হলেও ক্ষতি কম হয়।'],
            plan: [
                { days: 2, text: ['Create roles for a reader, an app, a developer and an owner. Test every forbidden action.', 'Reader, অ্যাপ, developer আর owner-এর জন্য role বানান। যা যা করা নিষেধ, প্রতিটি চেষ্টা করে দেখুন।'] },
                { days: 2, text: ['Do the lab: write the rule engine that decides who may do what. Then compare with the grants in PostgreSQL.', 'ল্যাবটি করুন: কে কী করতে পারবেন, তা ঠিক করার code লিখুন। তারপর PostgreSQL-এর grant-এর সঙ্গে মিলিয়ে দেখুন।'] },
                { days: 3, text: ['Views and row-level security, encryption in transit and at rest, audit logs, safe passwords for apps.', 'View আর row-level security শিখুন। Data চলার পথে আর জমা থাকার সময় কীভাবে encrypt থাকে, audit log কী, আর অ্যাপের password কীভাবে নিরাপদে রাখে, তা-ও শিখুন।'] }],
            build: ['An access table for the clinic: roles by tables and actions, with a script that creates and tests it.', 'ক্লিনিকের জন্য একটি টেবিল: কোন role কোন table-এ কী করতে পারবে। সঙ্গে সেই নিয়ম তৈরি আর test করার script।'],
            done: [
                ['Give an app only what it needs', 'অ্যাপকে শুধু যতটুকু দরকার ততটুকুই দেন'],
                ['Find who can read salaries, through every role', 'সব role ঘুরে দেখে বলতে পারেন কে বেতন দেখতে পান'],
                ['Remove a leaver’s access in five minutes', 'কেউ চাকরি ছাড়লে পাঁচ মিনিটে তাঁর সব access সরাতে পারেন']],
            concepts: [
                { name: ['Least privilege', 'Least privilege'], text: ['Give the smallest right that lets the work be done, and take it back when the work ends.', 'কাজটি করতে সবচেয়ে কম যতটুকু অধিকার লাগে, ততটুকুই দিন। কাজ শেষ হলে ফেরত নিন।'] },
                { name: ['Roles', 'Role'], text: ['Grant rights to a role such as “report reader”, then put people in the role.', '“রিপোর্ট পাঠক”-এর মতো একটি role বানিয়ে তাকে অধিকার দিন, তারপর মানুষকে সেই role-এ রাখুন।'] },
                { name: ['Views', 'View'], text: ['A view can show five safe columns and leave out the phone number.', 'View দিয়ে শুধু পাঁচটি নিরাপদ column দেখানো যায়, আর ফোন নম্বর বাদ রাখা যায়।'] },
                { name: ['Audit and encryption', 'Audit আর encryption'], text: ['Record who read or changed sensitive data. Encrypt connections and backups.', 'গোপন data কে পড়লেন বা বদলালেন, লিখে রাখুন। Connection আর backup encrypt করুন।'] }],
            labs: ['role-engine'],
            practice: [{ key: 'priv', do: ['Create two roles and test what each can do.', 'দুটি role বানান, আর কোনটি কী করতে পারে দেখুন।'] }, { key: 'owasp', do: ['Check your own database against this list.', 'এই তালিকার সঙ্গে নিজের database মিলিয়ে দেখুন।'] }] },
        { id: 'operations', level: 3, title: ['Monitoring and bad days', 'নজর রাখা আর খারাপ দিন সামলানো'],
            why: ['When everything stops, a calm DBA with a short checklist is worth more than any tool.', 'সবকিছু থেমে গেলে হাতে ছোট একটি checklist নিয়ে ঠান্ডা মাথার একজন DBA যেকোনো টুলের চেয়ে বেশি কাজে আসেন।'],
            plan: [
                { days: 3, text: ['Watch connections, locks, slow queries, disk and replication. Build one page that shows them all.', 'Connection, lock, ধীর query, disk আর replication-এর ওপর নজর রাখুন। এমন একটি পেজ বানান, যেখানে সব একসঙ্গে দেখা যায়।'] },
                { days: 2, text: ['Do the lab, then create three bad days on your own server and solve each from the outside in.', 'ল্যাবটি করুন। তারপর নিজের server-এ তিনটি খারাপ দিন বানান, আর বাইরে থেকে ভেতরের দিকে এগিয়ে সমাধান করুন।'] },
                { days: 4, text: ['Vacuum, statistics, upgrades, connection pools. Change a big table while people use it, without a long lock.', 'Vacuum, statistics, upgrade আর connection pool শিখুন। তারপর মানুষ ব্যবহার করতে করতেই একটি বড় table বদলান, যাতে লম্বা সময় lock না থাকে।'] }],
            build: ['A runbook with five bad days: sign, first check, safe action, and what never to do.', 'পাঁচ রকম খারাপ দিনের runbook: কী দেখে বুঝবেন, আগে কী দেখবেন, কী করা নিরাপদ, আর কী কখনো করবেন না।'],
            done: [
                ['Find the first blocker, not the loudest victim', 'যেটি সবচেয়ে বেশি চোখে পড়ে সেটি নয়, যেটি সবার আগে আটকে রেখেছে সেটি খুঁজে পান'],
                ['Plan a table change with a way back', 'Table বদলানোর আগে আগের অবস্থায় ফেরার পথও ভেবে রাখেন'],
                ['Explain what vacuum does', 'Vacuum কী কাজ করে, বুঝিয়ে বলতে পারেন']],
            concepts: [
                { name: ['What to watch', 'কী কী দেখে রাখবেন'], text: ['Free disk, connections, long-running queries, waiting locks, and the age of the last good backup.', 'Disk-এ কত জায়গা খালি, কয়টি connection, কোন query অনেকক্ষণ চলছে, কে lock-এর অপেক্ষায়, আর শেষ ভালো backup কত আগের।'] },
                { name: ['Find the first blocker', 'প্রথম বাধাটি খুঁজুন'], text: ['Ten sessions may wait in a line. Ending the one at the front frees the rest.', 'দশটি session লাইনে দাঁড়িয়ে থাকতে পারে। সবার সামনেরটি শেষ করলেই বাকিরা ছাড়া পায়।'] },
                { name: ['Change with care', 'সাবধানে বদলান'], text: ['Try the change on a copy, take a backup, choose a quiet hour, and have a way back.', 'আগে একটি কপিতে চেষ্টা করুন, backup নিন, ভিড় কম এমন সময় বেছে নিন, আর আগের অবস্থায় ফেরার পথ রাখুন।'] },
                { name: ['Vacuum and statistics', 'Vacuum আর statistics'], text: ['PostgreSQL keeps old row versions until vacuum removes them. Fresh statistics help it choose good plans.', 'সারি বদলালে PostgreSQL পুরোনোটি রেখে দেয়, vacuum এসে তা সরায়। আর statistics নতুন থাকলে database ভালো plan বেছে নিতে পারে।'] }],
            labs: ['frozen-app'],
            practice: [{ key: 'stats', do: ['Read about pg_stat_activity, then find a long query on your own server.', 'pg_stat_activity নিয়ে পড়ুন, তারপর নিজের server-এ অনেকক্ষণ চলছে এমন একটি query খুঁজুন।'] }, { key: 'ozar', do: ['Watch how an expert thinks about a slow SQL Server.', 'ধীর একটি SQL Server সামনে পেলে একজন অভিজ্ঞ মানুষ কীভাবে ভাবেন, দেখুন।'] }] },
        { id: 'beyond-one-server', level: 3, title: ['Replication, NoSQL and cloud', 'Replication, NoSQL আর cloud'],
            why: ['One server is simple until it is too small or too important. Then you need copies, and copies bring new choices.', 'একটি server থাকলে সব সহজ। কিন্তু একদিন তা ছোট হয়ে যায়, বা এত জরুরি হয়ে যায় যে বন্ধ হলে চলে না। তখন কপি লাগে, আর কপি মানেই নতুন সিদ্ধান্ত।'],
            plan: [
                { days: 3, text: ['Set up a replica. Measure lag, do a failover, and see which reads become old.', 'একটি replica বানান। কত পিছিয়ে থাকে মাপুন, failover করে দেখুন, আর কোন read-এ পুরোনো data আসে খেয়াল করুন।'] },
                { days: 3, text: ['Do the sharding lab. Then model the same clinic in MongoDB and write what became easier and what became harder.', 'Sharding-এর ল্যাবটি করুন। তারপর একই ক্লিনিক MongoDB-তে সাজান, আর লিখুন কোনটি সহজ হলো, কোনটি কঠিন।'] },
                { days: 2, text: ['Compare one managed database with your own server: price, limits, backup, who fixes what.', 'একটি managed database-এর সঙ্গে নিজের চালানো server মিলিয়ে দেখুন: দাম, সীমা, backup, আর কোন সমস্যা কে ঠিক করে।'] },
                { days: 5, text: ['Finish the final project with 100,000 rows, two tuned queries, three roles and a timed recovery.', 'শেষ project-টি শেষ করুন: ১,০০,০০০ সারি, দ্রুত করা দুটি query, তিনটি role, আর সময় মেপে data ফিরিয়ে আনা।'] }],
            build: ['The full clinic project with its recovery guide and a video of the recovery.', 'ক্লিনিকের পুরো project। সঙ্গে data ফিরিয়ে আনার guide, আর ফিরিয়ে আনার একটি video।'],
            done: [
                ['Say when one server is enough', 'কখন একটি server-ই যথেষ্ট, বলতে পারেন'],
                ['Choose a shard key and show the risk', 'Shard key বেছে নিতে পারেন, আর তাতে কী ঝুঁকি আছে দেখাতে পারেন'],
                ['Explain replication lag to a user who sees old data', 'একজন ব্যবহারকারী পুরোনো data দেখলে তাঁকে replication lag বুঝিয়ে বলতে পারেন']],
            concepts: [
                { name: ['Replication and failover', 'Replication আর failover'], text: ['A second server follows the first and takes over when it dies. Practise the switch before you need it.', 'দ্বিতীয় server প্রথমটিকে অনুসরণ করে, আর প্রথমটি নষ্ট হলে তার কাজ নিয়ে নেয়। সত্যি দরকার পড়ার আগেই এই বদলটি অনুশীলন করুন।'] },
                { name: ['Partitioning and sharding', 'Partition আর sharding'], text: ['Partitions cut one table into parts on one server. Shards spread it over many, which is much harder to run.', 'Partition একই server-এ একটি table-কে ভাগ করে রাখে। Shard ভাগ করে অনেক server-এ ছড়িয়ে দেয়, আর তা চালানো অনেক কঠিন।'] },
                { name: ['Document and key-value stores', 'Document আর key-value store'], text: ['MongoDB keeps whole documents. Redis keeps quick values in memory. Choose by how the data is read, not by fashion.', 'MongoDB পুরো document জমা রাখে। Redis memory-তে মান রাখে, তাই খুব দ্রুত। সবাই ব্যবহার করছেন বলে নয়, আপনার data কীভাবে পড়া হবে তা দেখে বেছে নিন।'] },
                { name: ['Managed databases', 'Managed database'], text: ['A cloud provider can run backups and updates. Access, design, cost and testing the restore remain your job.', 'Backup আর update cloud provider করে দিতে পারে। কিন্তু access, design, খরচ আর restore করে দেখা আপনারই কাজ।'] }],
            labs: ['shard-ring'],
            practice: [{ key: 'mongo', do: ['Learn replica sets, backup and security in MongoDB.', 'MongoDB-তে replica set, backup আর security শিখুন।'] }, { key: 'roadmap', do: ['Tick what you know and choose the next gap.', 'যেগুলো জানেন তাতে দাগ দিন, তারপর এরপরে কোনটি শিখবেন বেছে নিন।'] }, { key: 'dp300', do: ['See what a cloud DBA is expected to know.', 'Cloud-এর DBA হতে হলে কী কী জানতে হয়, দেখুন।'] }, { key: 'oracle', do: ['Consider it if you aim for a bank that uses Oracle.', 'Oracle চলে এমন ব্যাংকে কাজ করতে চাইলে এটি ভেবে দেখুন।'] }] }
    ],
    project: ['Run PostgreSQL on your own computer for a made-up clinic. Design at least five tables with keys and rules, load 100,000 invented rows, find and fix two slow queries with plans from before and after, create three roles, and write a one-page recovery guide. Then delete a table, follow your own guide, and record how long the recovery took.', 'নিজের কম্পিউটারে একটি কাল্পনিক ক্লিনিকের জন্য PostgreSQL চালান। Key আর নিয়মসহ অন্তত পাঁচটি table design করুন, আর তাতে ১,০০,০০০ বানানো সারি দিন। দুটি ধীর query খুঁজে ঠিক করুন, আগের ও পরের plan রেখে দিন। তিনটি role বানান। আর data ফিরিয়ে আনার এক পেজের নিয়ম লিখুন। তারপর একটি table মুছে ফেলুন, নিজের লেখা নিয়ম মেনে ফিরিয়ে আনুন, আর কত সময় লাগল লিখুন।'],
    questions: [
        { q: ['A query that took one second now takes a minute. What do you do?', 'একটি query আগে এক সেকেন্ডে হতো, এখন এক মিনিট লাগছে। কী করবেন?'], a: ['I ask what changed: more data, a new release, a dropped index? I check whether it is waiting for a lock or really working. Then I read its plan, look for a full scan or a wrong row estimate, and test one fix at a time on a copy.', 'আগে জানব কী বদলেছে: data বেড়েছে, নতুন release এসেছে, নাকি index মুছে গেছে? তারপর দেখব এটি lock-এর অপেক্ষায় বসে আছে, নাকি সত্যিই কাজ করছে। এরপর plan পড়ব, আর খুঁজব পুরো table পড়া হচ্ছে কি না বা সারির আন্দাজ ভুল কি না। শেষে একটি কপিতে একবারে একটি করে সমাধান চেষ্টা করব।'] },
        { q: ['What is the difference between RPO and RTO?', 'RPO আর RTO-র মধ্যে তফাত কী?'], a: ['RPO is how much recent data we can lose, which decides how often we copy the log. RTO is how long we can be down, which decides how fast the restore must be. The business sets both, and we test that we meet them.', 'RPO হলো শেষ কত সময়ের data হারালে চলবে। তা দেখে ঠিক হয় log কত ঘন ঘন কপি করতে হবে। RTO হলো কতক্ষণ বন্ধ থাকলে চলবে। তা দেখে ঠিক হয় restore কত তাড়াতাড়ি করতে হবে। দুটিই ঠিক করে প্রতিষ্ঠান, আর আমরা চালিয়ে দেখে নিশ্চিত হই।'] },
        { q: ['Why not put an index on every column?', 'সব column-এ index দিয়ে রাখি না কেন?'], a: ['Each index takes space and must be updated on every insert, and on many updates and deletes. I add one for a real query, measure it, and remove indexes that are never used.', 'প্রতিটি index জায়গা নেয়। আর প্রতিবার insert করলে, অনেক সময় update বা delete করলেও, তা বদলাতে হয়। তাই সত্যিকারের একটি query-র জন্যই index দিই, মেপে দেখি, আর যেটি কখনো কাজে লাগে না সেটি সরিয়ে দিই।'] },
        { q: ['A developer asks for admin rights on the live database to fix one bug. Your answer?', 'একটি bug ঠিক করতে একজন developer চালু database-এর admin অধিকার চাইলেন। কী বলবেন?'], a: ['I ask what the task needs. Usually a copy with hidden personal data is enough. If live access is truly needed, I give read-only rights for a short time, with approval and logging, and I run any change myself from a reviewed script.', 'জিজ্ঞেস করব কাজটির জন্য ঠিক কী লাগবে। সাধারণত ব্যক্তিগত তথ্য লুকানো একটি কপি দিলেই কাজ হয়ে যায়। চালু database দেখতেই হলে অনুমতি নিয়ে অল্প সময়ের জন্য শুধু পড়ার অধিকার দেব, আর সব log-এ লেখা থাকবে। কিছু বদলাতে হলে script-টি দেখে নিয়ে আমি নিজে চালাব।'] },
        { q: ['What happens in a deadlock, and how do you reduce them?', 'Deadlock হলে কী হয়, আর কীভাবে কমাবেন?'], a: ['Two transactions each hold something the other needs. The database notices and cancels one, and the app should try it again. Short transactions, the same order of tables everywhere, and good indexes make them rare.', 'দুটি transaction একে অন্যের দরকারি জিনিস ধরে রাখে, তাই কেউই এগোতে পারে না। Database তা বুঝে একটিকে বাতিল করে দেয়, আর অ্যাপের উচিত সেটি আবার চেষ্টা করা। Transaction ছোট রাখলে, সব জায়গায় একই ক্রমে table ধরলে আর ভালো index থাকলে deadlock কমে যায়।'] }
    ],
    labs: [
        { id: 'normalise', type: 'sql', minutes: 20, title: ['Split a messy table', 'এলোমেলো একটি table ভাগ করুন'],
            goal: ['A made-up college keeps everything in one wide table, and a department already has two names. Split it into four clean tables, so this can never happen again.', 'একটি কাল্পনিক কলেজ সবকিছু একটি চওড়া table-এ রাখে। এর মধ্যেই একটি বিভাগের দুই রকম নাম হয়ে গেছে। Table-টি চারটি পরিষ্কার table-এ ভাগ করুন, যাতে এমন আর না হয়।'],
            learn: ['Ask of every column: “What does this describe?” A department’s name describes the department and not the student, so it belongs in the departments table, once.', 'প্রতিটি column দেখে ভাবুন: “এটি কার কথা বলছে?” বিভাগের নাম বিভাগের কথা বলে, শিক্ষার্থীর নয়। তাই এটি থাকবে departments table-এ, আর একবারই।'],
            seed: "CREATE TABLE wide(student_id INT, student TEXT, dept_code TEXT, dept_name TEXT, course_code TEXT, course TEXT, grade TEXT); INSERT INTO wide VALUES(1,'Rima','CSE','Computer Science','DB1','Databases','A'),(1,'Rima','CSE','Computer Science','NET','Networks','B'),(2,'Karim','EEE','Electrical Engineering','DB1','Databases','A'),(3,'Joya','CSE','Comp. Sci.','DB1','Databases','B'),(3,'Joya','CSE','Comp. Sci.','ALG','Algorithms','A');",
            starter: 'SELECT * FROM wide;',
            tasks: [
                { text: ['Find the dept_code that has more than one name', 'কোন dept_code-এর একটির বেশি নাম আছে, খুঁজে বের করুন'], hint: ['GROUP BY dept_code, then HAVING COUNT(DISTINCT dept_name) > 1.', 'GROUP BY dept_code দিন, তারপর HAVING COUNT(DISTINCT dept_name) > 1।'], want: 'SELECT dept_code FROM wide GROUP BY dept_code HAVING COUNT(DISTINCT dept_name) > 1' },
                { text: ['Create departments (code, name), with code as primary key. Fill it: one row for each department, and CSE is called Computer Science', 'departments (code, name) বানান, code হবে primary key। প্রতিটি বিভাগের জন্য একটি সারি দিন, আর CSE-র নাম দিন Computer Science'], hint: ['CREATE TABLE departments(code TEXT PRIMARY KEY, name TEXT NOT NULL); then INSERT the two rows. A second command goes after the semicolon.', 'CREATE TABLE departments(code TEXT PRIMARY KEY, name TEXT NOT NULL); তারপর INSERT দিয়ে দুটি সারি দিন। Semicolon-এর পরে আরেকটি command লেখা যায়।'],
                    check: ({ run }) => JSON.stringify(run('SELECT code, name FROM departments ORDER BY code')) === '[["CSE","Computer Science"],["EEE","Electrical Engineering"]]' && run("SELECT name FROM pragma_table_info('departments') WHERE pk > 0").join() === 'code',
                    solution: "CREATE TABLE departments(code TEXT PRIMARY KEY, name TEXT NOT NULL); INSERT INTO departments VALUES('CSE','Computer Science'),('EEE','Electrical Engineering')" },
                { text: ['Create and fill courses (code, name) and students (id, name, dept_code). dept_code must point to departments', 'courses (code, name) আর students (id, name, dept_code) বানিয়ে data ভরুন। dept_code যেন departments-এর সঙ্গে জোড়া থাকে'], hint: ['dept_code TEXT REFERENCES departments(code). Fill with INSERT INTO … SELECT DISTINCT … FROM wide.', 'dept_code TEXT REFERENCES departments(code)। Data ভরতে লিখুন INSERT INTO … SELECT DISTINCT … FROM wide।'],
                    check: ({ run }) => JSON.stringify(run('SELECT id, name, dept_code FROM students ORDER BY id')) === '[[1,"Rima","CSE"],[2,"Karim","EEE"],[3,"Joya","CSE"]]' && JSON.stringify(run('SELECT code, name FROM courses ORDER BY code')) === '[["ALG","Algorithms"],["DB1","Databases"],["NET","Networks"]]' && run("SELECT \"table\" FROM pragma_foreign_key_list('students')").join() === 'departments' && run("SELECT COUNT(*) FROM pragma_table_info('students') WHERE pk > 0")[0][0] === 1 && run("SELECT COUNT(*) FROM pragma_table_info('courses') WHERE pk > 0")[0][0] === 1,
                    solution: 'CREATE TABLE courses(code TEXT PRIMARY KEY, name TEXT NOT NULL); INSERT INTO courses SELECT DISTINCT course_code, course FROM wide; CREATE TABLE students(id INTEGER PRIMARY KEY, name TEXT NOT NULL, dept_code TEXT NOT NULL REFERENCES departments(code)); INSERT INTO students SELECT DISTINCT student_id, student, dept_code FROM wide' },
                { text: ['Create and fill enrolments (student_id, course_code, grade). A student takes a course only once, and both ids must be real', 'enrolments (student_id, course_code, grade) বানিয়ে data ভরুন। একজন একটি কোর্স একবারই নিতে পারবেন, আর শিক্ষার্থী ও কোর্স দুটিই সত্যিই থাকতে হবে'], hint: ['The primary key has two columns: PRIMARY KEY(student_id, course_code). Add REFERENCES to both columns.', 'একটি primary key-তে দুটি column থাকতে পারে: PRIMARY KEY(student_id, course_code)। দুটি column-এই REFERENCES দিন।'],
                    check: ({ run }) => run('SELECT COUNT(*) FROM enrolments')[0][0] === 5 && run('SELECT grade FROM enrolments WHERE student_id = 3 AND course_code = \'ALG\'')[0][0] === 'A' && run("SELECT \"table\" FROM pragma_foreign_key_list('enrolments') ORDER BY 1").join() === 'courses,students' && run("SELECT COUNT(*) FROM pragma_table_info('enrolments') WHERE pk > 0")[0][0] === 2,
                    solution: 'CREATE TABLE enrolments(student_id INT REFERENCES students(id), course_code TEXT REFERENCES courses(code), grade TEXT, PRIMARY KEY(student_id, course_code)); INSERT INTO enrolments SELECT student_id, course_code, grade FROM wide' },
                { text: ['Nothing was lost: join the four tables to show student name, department name, course name and grade', 'দেখান যে কিছুই হারায়নি: চারটি table join করে শিক্ষার্থীর নাম, বিভাগের নাম, কোর্সের নাম আর grade আনুন'], hint: ['Start from enrolments and follow each foreign key.', 'enrolments থেকে শুরু করুন, তারপর একটি একটি করে foreign key ধরে এগোন।'],
                    check: ({ rows, run }) => run('SELECT COUNT(*) FROM enrolments').length === 1 && JSON.stringify(rows.map(r => r.join('|')).sort()) === JSON.stringify(['Rima|Computer Science|Databases|A', 'Rima|Computer Science|Networks|B', 'Karim|Electrical Engineering|Databases|A', 'Joya|Computer Science|Databases|B', 'Joya|Computer Science|Algorithms|A'].sort()),
                    solution: 'SELECT s.name, d.name, c.name, e.grade FROM enrolments e JOIN students s ON s.id = e.student_id JOIN departments d ON d.code = s.dept_code JOIN courses c ON c.code = e.course_code' }],
            after: ['Now try INSERT INTO enrolments VALUES(99,\'DB1\',\'A\'). The database refuses, because student 99 does not exist. A department’s name now lives in one row, so it can be corrected in one place.', 'এবার লিখে দেখুন INSERT INTO enrolments VALUES(99,\'DB1\',\'A\')। Database তা নেবে না, কারণ 99 নম্বর কোনো শিক্ষার্থী নেই। আর বিভাগের নাম এখন শুধু একটি সারিতেই আছে, তাই বদলাতে হলে এক জায়গায় বদলালেই হয়।'] },
        { id: 'transfer', type: 'sql', minutes: 12, title: ['Move money without losing any', 'এক টাকাও না হারিয়ে টাকা পাঠান'],
            goal: ['A made-up savings club has three members. Move money between them in a transaction, watch the database stop a bad transfer, and sell one last seat to only one person.', 'একটি কাল্পনিক সঞ্চয় সমিতিতে তিনজন সদস্য আছেন। Transaction দিয়ে টাকা পাঠান, ভুল লেনদেন database কীভাবে আটকায় দেখুন, আর শেষ seat-টি শুধু একজনকেই দিন।'],
            learn: ['Write BEGIN, then your changes, then COMMIT. If anything goes wrong in between, ROLLBACK returns everything to how it was at BEGIN. Several commands can go in one run, separated by semicolons.', 'আগে BEGIN, তারপর যা যা বদলাবেন, সবশেষে COMMIT। মাঝে কোনো সমস্যা হলে ROLLBACK দিন, সব আবার BEGIN-এর সময়ের মতো হয়ে যাবে। Semicolon দিয়ে কয়েকটি command একসঙ্গে চালাতে পারেন।'],
            seed: "CREATE TABLE accounts(name TEXT PRIMARY KEY, balance INT NOT NULL CHECK(balance >= 0)); INSERT INTO accounts VALUES('Rima',2000),('Karim',500),('Joya',0); CREATE TABLE transfers(id INTEGER PRIMARY KEY, sender TEXT, receiver TEXT, amount INT); CREATE TABLE seats(seat TEXT PRIMARY KEY, buyer TEXT); INSERT INTO seats VALUES('B1','Rima'),('B2',NULL);",
            starter: "BEGIN;\n-- take from one, give to the other, write it down\nCOMMIT;",
            tasks: [
                { text: ['Move 700 from Rima to Karim and record it in transfers, all in one transaction', 'Rima-র account থেকে Karim-কে ৭০০ পাঠান, আর transfers-এ লিখে রাখুন। সব একটি transaction-এ'], hint: ["BEGIN; UPDATE accounts SET balance = balance - 700 WHERE name = 'Rima'; then the same with + 700 for Karim; INSERT INTO transfers(sender, receiver, amount) VALUES(…); COMMIT;", "BEGIN; UPDATE accounts SET balance = balance - 700 WHERE name = 'Rima'; তারপর Karim-এর জন্য + 700; INSERT INTO transfers(sender, receiver, amount) VALUES(…); COMMIT;"],
                    check: ({ run, query }) => /begin/i.test(query) && /commit/i.test(query) && JSON.stringify(run('SELECT name, balance FROM accounts ORDER BY name')) === '[["Joya",0],["Karim",1200],["Rima",1300]]' && JSON.stringify(run('SELECT sender, receiver, amount FROM transfers')) === '[["Rima","Karim",700]]',
                    solution: "BEGIN; UPDATE accounts SET balance = balance - 700 WHERE name = 'Rima'; UPDATE accounts SET balance = balance + 700 WHERE name = 'Karim'; INSERT INTO transfers(sender, receiver, amount) VALUES('Rima','Karim',700); COMMIT" },
                { text: ['Now try to send 5,000 from Rima to Joya: BEGIN, add to Joya first, then take from Rima. The database refuses the second step. Look at Joya’s balance, then undo with ROLLBACK', 'এবার Rima-র account থেকে Joya-কে ৫,০০০ পাঠানোর চেষ্টা করুন: BEGIN লিখুন, আগে Joya-র ঘরে যোগ করুন, পরে Rima-র ঘর থেকে কমান। Database দ্বিতীয় ধাপটি করতে দেবে না। Joya-র balance দেখুন, তারপর ROLLBACK দিয়ে সব ফিরিয়ে নিন'], hint: ['After the error the transaction is still open, and Joya shows 5,000 she should not have. Run only: ROLLBACK;', 'Error আসার পরেও transaction খোলা থাকে। Joya-র ঘরে এখন ৫,০০০ দেখাচ্ছে, যা তাঁর নয়। এবার শুধু এটি চালান: ROLLBACK;'],
                    check: ({ run, query }) => /rollback/i.test(query) && run("SELECT balance FROM accounts WHERE name = 'Joya'")[0][0] === 0 && run('SELECT SUM(balance) FROM accounts')[0][0] === 2500,
                    solution: "BEGIN; UPDATE accounts SET balance = balance + 5000 WHERE name = 'Joya'; ROLLBACK" },
                { text: ['Joya and Mitu both press Buy for seat B2, Joya a moment earlier. Write two UPDATE commands, first Joya’s, then Mitu’s, so that the second changes nothing', 'Joya আর Mitu দুজনেই B2 seat কিনতে চাপ দিলেন, Joya এক মুহূর্ত আগে। দুটি UPDATE লিখুন, আগে Joya-র, পরে Mitu-র। দ্বিতীয়টি যেন কিছুই না বদলায়'], hint: ["Sell only while the seat is free: … WHERE seat = 'B2' AND buyer IS NULL", "Seat ফাঁকা থাকলে তবেই বিক্রি করুন: … WHERE seat = 'B2' AND buyer IS NULL"],
                    check: ({ run, query }) => /joya[\s\S]*mitu/i.test(query) && (query.match(/\bupdate\b/gi) || []).length >= 2 && (query.match(/is\s+null/gi) || []).length >= 2 && run("SELECT buyer FROM seats WHERE seat = 'B2'")[0][0] === 'Joya' && run("SELECT buyer FROM seats WHERE seat = 'B1'")[0][0] === 'Rima',
                    solution: "UPDATE seats SET buyer = 'Joya' WHERE seat = 'B2' AND buyer IS NULL; UPDATE seats SET buyer = 'Mitu' WHERE seat = 'B2' AND buyer IS NULL" }],
            after: ['The CHECK rule saved Rima’s account and ROLLBACK removed Joya’s false money. In the seat task, the check and the change happen in one command, so nobody can slip in between. An app that first reads and then writes, in two steps, can sell the seat twice.', 'CHECK নিয়ম Rima-র account বাঁচিয়েছে, আর ROLLBACK মুছে দিয়েছে Joya-র ঘরের ভুল টাকা। Seat-এর বেলায় দেখা আর বদলানো দুটিই এক command-এ হয়, তাই মাঝখানে কেউ ঢুকতে পারেন না। যে অ্যাপ আগে পড়ে, পরে আলাদা ধাপে লেখে, সেটি একই seat দুবার বিক্রি করে ফেলতে পারে।'] },
        { id: 'index-plan', type: 'sql', minutes: 15, title: ['Read the plan, add the index', 'Plan পড়ুন, তারপর index দিন'],
            goal: ['A made-up shop has 3,000 orders, and its order page is slow. Ask the database how it finds rows, then help it with the right index. The plans here come from a real SQLite.', 'একটি কাল্পনিক দোকানে ৩,০০০টি order আছে, আর order-এর পেজটি ধীর। Database কীভাবে সারি খোঁজে তা জেনে নিন, তারপর ঠিক index-গুলো দিন। এখানকার plan আসল SQLite থেকেই আসে।'],
            learn: ['Put EXPLAIN QUERY PLAN before a SELECT. SCAN means it reads the whole table. SEARCH … USING INDEX means it jumps to the rows. USE TEMP B-TREE FOR ORDER BY means an extra sorting step.', 'SELECT-এর আগে EXPLAIN QUERY PLAN লিখুন। SCAN মানে পুরো table পড়ছে। SEARCH … USING INDEX মানে সরাসরি দরকারি সারিতে যাচ্ছে। USE TEMP B-TREE FOR ORDER BY মানে আলাদা করে সাজাতে হচ্ছে।'],
            seed: "CREATE TABLE orders(id INTEGER PRIMARY KEY, customer_id INT, created_at TEXT, amount INT, note TEXT); WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 3000) INSERT INTO orders SELECT i, i % 200 + 1, date('2026-01-01', '+' || (i * 7 % 180) || ' days'), 100 + i * 37 % 900, 'order note ' || i FROM n; CREATE INDEX idx_created ON orders(created_at); CREATE INDEX idx_note ON orders(note);",
            starter: 'SELECT * FROM orders WHERE customer_id = 42;',
            tasks: [
                { text: ['Show the plan of the starting query and find the word SCAN', 'শুরুর query-টির plan দেখুন, আর তাতে SCAN শব্দটি খুঁজুন'], hint: ['EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 42;', 'EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 42;'],
                    check: ({ rows, query }) => /explain\s+query\s+plan/i.test(query) && /customer_id/i.test(query) && rows.some(r => /^SCAN orders/.test(r[3])), solution: 'EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 42' },
                { text: ['Create an index so that this query becomes a SEARCH', 'এমন একটি index বানান, যাতে query-টি SEARCH হয়ে যায়'], hint: ['CREATE INDEX idx_customer ON orders(customer_id); then look at the plan again.', 'CREATE INDEX idx_customer ON orders(customer_id); লিখুন, তারপর plan আবার দেখুন।'],
                    check: ({ run }) => run('EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 42').some(r => /^SEARCH orders USING INDEX/.test(r[3])), solution: 'CREATE INDEX idx_customer ON orders(customer_id)' },
                { text: ['The page shows a customer’s 5 newest orders: … WHERE customer_id = 42 ORDER BY created_at DESC LIMIT 5. Create one index that finds them already sorted', 'পেজে একজন ক্রেতার সবচেয়ে নতুন ৫টি order দেখায়: … WHERE customer_id = 42 ORDER BY created_at DESC LIMIT 5। এমন একটি index বানান, যাতে খোঁজা আর সাজানো দুটিই হয়ে যায়'], hint: ['An index can have two columns: first the one you filter by, then the one you sort by.', 'একটি index-এ দুটি column থাকতে পারে: আগে যেটি দিয়ে বাছেন, পরে যেটি দিয়ে সাজান।'],
                    check: ({ run }) => { const p = run('EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 42 ORDER BY created_at DESC LIMIT 5').map(r => r[3]).join(); return /SEARCH orders USING INDEX/.test(p) && !/TEMP B-TREE/.test(p); }, solution: 'CREATE INDEX idx_customer_created ON orders(customer_id, created_at)' },
                { text: ["Count the orders of March 2026. This way scans everything: WHERE strftime('%Y-%m', created_at) = '2026-03'. Write it so idx_created can SEARCH", "মার্চ ২০২৬-এর order গুনুন। এভাবে লিখলে সব সারি পড়তে হয়: WHERE strftime('%Y-%m', created_at) = '2026-03'। অন্যভাবে লিখুন, যাতে idx_created দিয়ে SEARCH হয়"], hint: ["Leave the column alone and give it a range: created_at >= '2026-03-01' AND created_at < '2026-04-01'", "Column-টি একা রাখুন, আর কবে থেকে কবে পর্যন্ত তা লিখুন: created_at >= '2026-03-01' AND created_at < '2026-04-01'"],
                    check: ({ rows, run, query }) => /^\s*select/i.test(query) && rows.length === 1 && rows[0][0] === run("SELECT COUNT(*) FROM orders WHERE strftime('%Y-%m', created_at) = '2026-03'")[0][0] && run('EXPLAIN QUERY PLAN ' + query.replace(/;\s*$/, '')).every(r => /^SEARCH/.test(r[3])), solution: "SELECT COUNT(*) FROM orders WHERE created_at >= '2026-03-01' AND created_at < '2026-04-01'" },
                { text: ['Clean up: leave only two indexes, with the order page and the March count still fast', 'এবার গুছিয়ে ফেলুন: শুধু দুটি index রাখুন, কিন্তু order-এর পেজ আর মার্চের হিসাব যেন দ্রুতই থাকে'], hint: ['Nobody searches by note. And an index on (customer_id, created_at) already does the work of one on customer_id alone. Use DROP INDEX name;', 'note দিয়ে কেউ খোঁজেন না। আর (customer_id, created_at)-এর index-টি একাই customer_id-র index-এর কাজ করে দেয়। লিখুন DROP INDEX নাম;'],
                    check: ({ run }) => { const plan = q => run('EXPLAIN QUERY PLAN ' + q).map(r => r[3]).join(), a = plan('SELECT * FROM orders WHERE customer_id = 42 ORDER BY created_at DESC LIMIT 5'), b = plan("SELECT COUNT(*) FROM orders WHERE created_at >= '2026-03-01' AND created_at < '2026-04-01'"); return run("SELECT COUNT(*) FROM sqlite_master WHERE type = 'index' AND tbl_name = 'orders'")[0][0] === 2 && /SEARCH orders USING INDEX/.test(a) && !/TEMP/.test(a) && /^SEARCH/.test(b); }, solution: 'DROP INDEX idx_note; DROP INDEX idx_customer' }],
            after: ['Plan first, index second, measure third. In PostgreSQL the same tool is EXPLAIN ANALYZE, which also runs the query and shows real times. Creating an index on a busy live table can block writers, so ask how your database does it safely.', 'আগে plan দেখুন, তারপর index দিন, তারপর মাপুন। PostgreSQL-এ এর জন্য আছে EXPLAIN ANALYZE, যা query-টি সত্যিই চালিয়ে সময়ও দেখায়। ব্যস্ত table-এ index বানানোর সময় লেখা আটকে যেতে পারে, তাই আপনার database-এ নিরাপদ উপায় কোনটি জেনে নিন।'] },
        { id: 'backup-plan', type: 'studio', minutes: 12, title: ['Design a backup plan that works', 'এমন backup-এর পরিকল্পনা, যা সত্যিই কাজে লাগে'],
            goal: ['A made-up hospital has a 200 GB database. Its rules: lose at most 15 minutes of work, be back within 4 hours, survive a fire in the building, and use no more than 2,000 GB for two weeks of copies. Meet them all.', 'একটি কাল্পনিক হাসপাতালের database ২০০ GB। নিয়মগুলো হলো: সবচেয়ে বেশি ১৫ মিনিটের কাজ হারানো যাবে, ৪ ঘণ্টার মধ্যে সব ফেরত আনতে হবে, ভবনে আগুন লাগলেও data থাকতে হবে, আর দুই সপ্তাহের কপি ২,০০০ GB-র বেশি জায়গা নিতে পারবে না। সব নিয়ম মেনে একটি পরিকল্পনা করুন।'],
            learn: ['To recover, you fetch the last full copy, restore it, then replay the log up to the moment before the accident. More full copies mean less to replay but more storage.', 'ফিরে যেতে হলে আগে শেষ full copy আনতে হয়, তারপর restore করতে হয়, তারপর দুর্ঘটনার ঠিক আগ পর্যন্ত log চালাতে হয়। Full copy ঘন ঘন নিলে log কম চালাতে হয়, কিন্তু জায়গা বেশি লাগে।'],
            controls: [
                { id: 'full', label: ['Full backup', 'Full backup'], type: 'select', value: '7', options: [{ id: '7', text: ['Once a week', 'সপ্তাহে একবার'] }, { id: '3', text: ['Every 3 days', '৩ দিনে একবার'] }, { id: '2', text: ['Every 2 days', '২ দিনে একবার'] }, { id: '1', text: ['Every day', 'প্রতিদিন'] }] },
                { id: 'log', label: ['Copy the change log', 'যা যা বদলায় তার log কপি করা'], type: 'select', value: '0', options: [{ id: '0', text: ['Never', 'কখনো না'] }, { id: '60', text: ['Every hour', 'প্রতি ঘণ্টায়'] }, { id: '15', text: ['Every 15 minutes', 'প্রতি ১৫ মিনিটে'] }, { id: '5', text: ['Every 5 minutes', 'প্রতি ৫ মিনিটে'] }] },
                { id: 'place', label: ['Where the copies live', 'কপি কোথায় থাকবে'], type: 'select', value: 'same', options: [{ id: 'same', text: ['Same server', 'একই server-এ'] }, { id: 'room', text: ['Another room, same building', 'একই ভবনের অন্য ঘরে'] }, { id: 'city', text: ['Another city', 'অন্য শহরে'] }] },
                { id: 'tested', label: ['Practise a restore every month', 'প্রতি মাসে restore করে দেখা'], type: 'check', value: false }],
            view(v, pick) {
                const f = Number(v.full), log = Number(v.log), loss = log || f * 1440, fetch = { same: 0, room: 0.25, city: 0.5 }[v.place], replay = log ? f * 0.7 : 0, back = fetch + 2 + replay, store = Math.ceil(14 / f) * 200 + (log ? 140 : 0);
                const n = (x, d = 1) => pick([x.toLocaleString('en-US', { maximumFractionDigits: d }), x.toLocaleString('bn-BD', { maximumFractionDigits: d })]), mark = ok => ok ? '✓' : '✗', colour = ok => ok ? 'var(--accent)' : '#c2572b';
                const lossText = loss < 60 ? n(loss) + pick([' minutes', ' মিনিট']) : loss < 1440 ? n(loss / 60) + pick([' hour', ' ঘণ্টা']) : n(loss / 1440) + pick([f === 1 ? ' whole day' : ' whole days', ' দিন']);
                const days = Array.from({ length: 14 }, (_, i) => `<rect x="${4 + i * 34.5}" y="26" width="29" height="30" rx="5" fill="${i % f === 0 ? 'var(--accent)' : 'var(--line)'}"/>${log ? `<path d="M${4 + i * 34.5} 63h29" stroke="var(--ink)" stroke-width="3" stroke-dasharray="${{ 60: '3 5', 15: '2 2', 5: '29 0' }[log]}"/>` : ''}`).join('');
                const bar = (y, value, max, goal, ok) => `<rect x="4" y="${y}" width="480" height="14" rx="4" fill="var(--line)"/><rect x="4" y="${y}" width="${Math.min(480, value / max * 480)}" height="14" rx="4" fill="${colour(ok)}"/><path d="M${4 + goal / max * 480} ${y - 5}v24" stroke="var(--ink)" stroke-width="3"/>`;
                const safe = v.place === 'city';
                return `<svg viewBox="0 0 490 352" width="100%" role="img" aria-label="${pick(['Backup plan and its results', 'Backup-এর পরিকল্পনা আর তার ফল'])}" font-family="inherit" font-size="15" fill="var(--ink)">
<text x="4" y="16">${pick(['Two weeks: coloured day = full copy, line = change log', 'দুই সপ্তাহ: রঙিন দিন = full copy, দাগ = যা বদলেছে তার log'])}</text>${days}
<text x="4" y="100" font-weight="700" fill="${colour(loss <= 15)}">${mark(loss <= 15)} ${pick(['Worst case, you lose', 'সবচেয়ে খারাপ হলে হারাবেন'])}: ${lossText}</text>
<text x="4" y="136" font-weight="700">${mark(back <= 4)} ${pick(['Back after', 'ফেরত আনতে লাগবে'])}: ${n(back)} ${pick(['hours at worst', 'ঘণ্টা পর্যন্ত'])}</text>${bar(148, back, 8, 4, back <= 4)}
<text x="4" y="182" font-size="13">${pick(['fetch', 'আনা'])} ${n(fetch, 2)} + ${pick(['restore', 'restore'])} ${n(2)} + ${pick(['replay log', 'log চালানো'])} ${n(replay)}  ·  ${pick(['black line: the 4-hour limit', 'কালো দাগ: ৪ ঘণ্টার সীমা'])}</text>
<text x="4" y="216" font-weight="700">${mark(store <= 2000)} ${pick(['Storage', 'জায়গা'])}: ${n(store)} GB</text>${bar(228, store, 3200, 2000, store <= 2000)}
<text x="4" y="276" font-weight="700" fill="${colour(safe)}">${mark(safe)} ${safe ? pick(['Fire in the building: the copies are far away and safe', 'ভবনে আগুন লাগলে: কপি দূরে আছে, নিরাপদ']) : v.place === 'room' ? pick(['Fire in the building: the copies burn too', 'ভবনে আগুন লাগলে: কপিও পুড়ে যাবে']) : pick(['If this server dies, the copies die with it', 'এই server নষ্ট হলে কপিও শেষ'])}</text>
<text x="4" y="306" font-weight="700" fill="${colour(v.tested)}">${mark(v.tested)} ${v.tested ? pick(['Restore practised: the times above are believable', 'Restore করে দেখা হয়: তাই ওপরের সময়ে ভরসা করা যায়']) : pick(['Never restored: nobody knows if the copies open', 'কখনো restore করে দেখা হয়নি: কপি খুলবে কি না কেউ জানেন না'])}</text>
<text x="4" y="340" font-size="13" fill="var(--ink-soft)">${pick(['Practice numbers: 100 GB an hour, 0.7 hours to replay a day of log', 'অনুশীলনের জন্য ধরা হয়েছে: ঘণ্টায় ১০০ GB, আর এক দিনের log চালাতে ০.৭ ঘণ্টা'])}</text></svg>`;
            },
            tasks: [
                { text: ['Lose 15 minutes of work or less', 'যেন ১৫ মিনিটের বেশি কাজ না হারায়'], hint: ['The full copies are too far apart for this. What else can be copied often?', 'দুটি full copy-র মাঝে অনেক সময় থাকে। আর কোন জিনিসটি ঘন ঘন কপি করা যায়?'], check: v => Number(v.log) > 0 && Number(v.log) <= 15 },
                { text: ['Survive a fire in the building', 'ভবনে আগুন লাগলেও যেন data থাকে'], hint: ['At least one copy must be somewhere else.', 'অন্তত একটি কপি অন্য কোথাও রাখতে হবে।'], check: v => v.place === 'city' },
                { text: ['Be back within 4 hours, with the change log in use', 'Log কপি করা চালু রেখেই ৪ ঘণ্টার মধ্যে ফেরত আনুন'], hint: ['The longest part you can shorten is replaying the log.', 'যেসব সময় কমানো যায়, তার মধ্যে log চালানোর সময়টাই সবচেয়ে লম্বা।'], check: v => Number(v.log) > 0 && { same: 0, room: 0.25, city: 0.5 }[v.place] + 2 + Number(v.full) * 0.7 <= 4 },
                { text: ['Stay under 2,000 GB, with full copies at least every 3 days', '২,০০০ GB-র নিচে থাকুন, আর full copy নিন অন্তত ৩ দিনে একবার'], hint: ['A full copy every day is too much. Move one step back.', 'প্রতিদিন full copy নিলে জায়গা বেশি লাগে। এক ধাপ কমিয়ে দিন।'], check: v => Number(v.full) <= 3 && Math.ceil(14 / Number(v.full)) * 200 + (Number(v.log) ? 140 : 0) <= 2000 },
                { text: ['Make sure the copies really open', 'কপি সত্যিই খোলে কি না, নিশ্চিত হোন'], hint: ['Only one thing proves a backup is good.', 'Backup ভালো আছে কি না, জানার উপায় একটাই।'], check: v => v.tested }],
            solution: { full: '2', log: '15', place: 'city', tested: true },
            after: ['Each rule pulled in a different direction, and only a few plans meet them all. Now imagine someone deletes a table at 14:37. With the log you can return to 14:36. A replica alone would have deleted the table too.', 'একেকটি নিয়ম একেক দিকে টানে, তাই অল্প কয়েকটি পরিকল্পনাতেই সব মেলে। এবার ভাবুন, ১৪:৩৭-এ কেউ একটি table মুছে ফেললেন। Log থাকলে ১৪:৩৬-এ ফেরা যায়। শুধু replica থাকলে সেখান থেকেও table-টি মুছে যেত।'] },
        { id: 'frozen-app', type: 'terminal', minutes: 12, title: ['The app is frozen', 'অ্যাপ আটকে গেছে'],
            goal: ['It is 10:40 at a made-up clinic. Nobody can save an appointment. You are logged in to the pretend database server. Find the cause, fix only that, and stop it from coming back.', 'একটি কাল্পনিক ক্লিনিকে সকাল ১০:৪০। কেউ appointment save করতে পারছেন না। আপনি অনুশীলনের database server-এ login করেছেন। কারণটা খুঁজুন, শুধু সেটিই ঠিক করুন, আর এমন যেন আবার না হয় সেই ব্যবস্থা করুন।'],
            learn: ['A session that changed a row and never said COMMIT keeps its lock. Everyone who needs that row waits, and others wait behind them. This lab has four special commands: disk, sessions, terminate PID, and set NAME VALUE.', 'কোনো session একটি সারি বদলে COMMIT না দিলে lock ধরে রাখে। ওই সারি যাঁর লাগবে তিনি অপেক্ষা করেন, আর তাঁর পেছনে আরও অনেকে। এই ল্যাবে চারটি বিশেষ command আছে: disk, sessions, terminate PID আর set NAME VALUE।'],
            user: 'dba', home: '/home/dba', state: { ended: [], set: false },
            files: {
                'notes/checklist.txt': 'When the app is slow or frozen:\n1. disk      Is the disk full?\n2. sessions  Who is working, who is waiting, and for whom?\n3. Find the session that others wait for and that waits for nobody.\n4. terminate PID   End only that one.\n5. Look again. Then ask why it happened.\n',
                '/var/log/db.log': '09:30:12 LOG: backup finished, 1 file, no errors\n09:58:40 LOG: session 4177 (rafi) BEGIN\n09:59:02 LOG: session 4177 (rafi) UPDATE appointments SET room = 3 WHERE doctor = 12\n10:34:20 LOG: session 4201 (app) still waiting for a lock on appointments\n10:35:01 LOG: session 4202 (app) still waiting for a lock on appointments\n10:36:45 LOG: session 4209 (app) still waiting for a lock on appointments\n',
                '/etc/db/db.conf': 'max_connections = 100\nstatement_timeout = 0\nidle_in_transaction_session_timeout = 0\n'
            },
            commands: {
                disk: () => 'Volume   Size   Used   Free\n/data    500G   310G   190G\n/backup  2.0T   1.1T   0.9T',
                sessions: (a, c) => {
                    const free = c.state.ended.includes(4177), all = [[4177, 'rafi', 'idle in transaction', '41 min', '-', 'UPDATE appointments SET room = 3 ...'], [4188, 'report', 'active', '2 min', '-', 'SELECT count(*) FROM visits ...'], [4201, 'app', free ? 'idle' : 'waiting for lock', free ? '0 min' : '6 min', free ? '-' : 4177, 'UPDATE appointments ...'], [4202, 'app', free ? 'idle' : 'waiting for lock', free ? '0 min' : '5 min', free ? '-' : 4201, 'UPDATE appointments ...'], [4209, 'app', free ? 'idle' : 'waiting for lock', free ? '0 min' : '4 min', free ? '-' : 4202, 'INSERT INTO appointments ...']];
                    return [['PID', 'USER', 'STATE', 'FOR', 'WAITS_FOR', 'LAST_QUERY'], ...all.filter(r => !c.state.ended.includes(r[0]))].map(r => [5, 8, 21, 8, 11].map((w, i) => String(r[i]).padEnd(w)).join('') + r[5]).join('\n');
                },
                terminate: (a, c) => { const p = Number(a[0]); if (![4177, 4188, 4201, 4202, 4209].includes(p) || c.state.ended.includes(p)) return `terminate: no session ${a[0] || ''}. Use a PID from the sessions list.`; c.state.ended.push(p); return p === 4177 ? 'Session 4177 ended. Its open change was rolled back.\n3 waiting sessions continued.' : `Session ${p} ended. ${p === 4188 ? 'The report was cut off.' : 'The user saw an error. The others are still waiting.'}`; },
                set: (a, c) => { const old = c.read('/etc/db/db.conf'), [name, value] = a; if (!name || !value) return 'Use: set NAME VALUE   for example: set statement_timeout 30s'; if (!new RegExp('^' + name.replace(/\W/g, '') + ' = ', 'm').test(old)) return `set: ${name} is not a known setting. See /etc/db/db.conf`; if (!/^\d+(ms|s|min|h)?$/.test(value)) return 'set: the value must look like 30s or 5min'; c.write('/etc/db/db.conf', old.replace(new RegExp('^' + name + ' = .*$', 'm'), `${name} = ${value}`)); return `${name} = ${value} (saved, active for new sessions)`; }
            },
            tasks: [
                { text: ['Rule out the easy cause: check the disk', 'আগে সহজ কারণটি দেখে নিন: disk ভরে যায়নি তো?'], hint: ['Read notes/checklist.txt, then type: disk', 'notes/checklist.txt পড়ুন, তারপর লিখুন: disk'], check: c => /^disk\b/.test(c.cmd) && /190G/.test(c.out) },
                { text: ['Find the session that everyone is waiting for in the end, and submit its PID', 'শেষ পর্যন্ত সবাই যে session-এর জন্য অপেক্ষা করছে, তার PID submit করুন'], hint: ['Follow WAITS_FOR up the line: 4209 waits for 4202, which waits for …', 'WAITS_FOR ধরে এগোন: 4209 অপেক্ষা করছে 4202-র জন্য, আর সেটি অপেক্ষা করছে …'], check: c => c.answer === '4177' },
                { text: ['End that session and no other', 'শুধু সেই session-টি বন্ধ করুন, আর কোনোটি নয়'], hint: ['In real life, call the person first if you can. Then: terminate PID', 'আসল কাজে পারলে আগে মানুষটিকে ফোন করুন। তারপর লিখুন: terminate PID'], check: c => c.state.ended.length === 1 && c.state.ended[0] === 4177 },
                { text: ['Confirm that nobody is waiting any more', 'আর কেউ অপেক্ষায় নেই, দেখে নিন'], hint: ['Look at the sessions again.', 'Session-গুলো আবার দেখুন।'], check: c => /^sessions\b/.test(c.cmd) && c.state.ended.includes(4177) && !/waiting for lock/.test(c.out) },
                { text: ['Stop it from happening again: end sessions that sit idle in a transaction for more than 5 minutes', 'যাতে আবার না হয়: কেউ transaction খুলে ৫ মিনিটের বেশি বসে থাকলে session নিজে নিজেই বন্ধ হোক'], hint: ['Look in /etc/db/db.conf for the setting with “idle” in its name, then: set THAT_NAME 5min', '/etc/db/db.conf-এ “idle” লেখা setting-টি খুঁজুন, তারপর লিখুন: set সেই_নাম 5min'], check: c => /^idle_in_transaction_session_timeout = (5min|300s|300000|300000ms)$/m.test(c.read('/etc/db/db.conf')) }],
            solution: ['disk', 'sessions', 'submit 4177', 'terminate 4177', 'sessions', 'grep idle /etc/db/db.conf', 'set idle_in_transaction_session_timeout 5min'],
            after: ['Ending 4201 or restarting the server would have hurt people without curing the cause. In real PostgreSQL you would use pg_stat_activity, pg_blocking_pids and pg_terminate_backend. The timeout setting has the same name there.', '4201 বন্ধ করলে বা server restart দিলে মানুষের কাজ নষ্ট হতো, কিন্তু আসল কারণটা থেকেই যেত। আসল PostgreSQL-এ লাগবে pg_stat_activity, pg_blocking_pids আর pg_terminate_backend। Timeout-এর setting-টির নাম সেখানেও একই।'] },
        { id: 'deadlock', type: 'code', minutes: 40, title: ['Find the deadlock before the users do', 'ব্যবহারকারী টের পাওয়ার আগেই deadlock ধরুন'],
 goal: ['Two clerks in a made-up shop wait for each other for ever. Write the detector that a database runs, and choose which transaction to cancel.', 'একটি কাল্পনিক দোকানে দুজন কর্মী একে অন্যের জন্য অপেক্ষা করছেন, আর এভাবে চলতেই থাকবে। Database এটি যেভাবে ধরে, সেই code লিখুন। কোন transaction বাতিল হবে, তা-ও ঠিক করুন।'],
 learn: ['Each transaction holds locks and may wait for one. Draw an arrow from the waiter to the holder. A circle of arrows is a deadlock. Cancel the youngest member of the circle, the one that started last.', 'প্রতিটি transaction কয়েকটি lock ধরে রাখে, আর একটির জন্য অপেক্ষা করতে পারে। যে অপেক্ষা করছে, তার থেকে যে ধরে রেখেছে তার দিকে একটি তীর আঁকুন। তীরগুলো ঘুরে আবার একই জায়গায় এলে সেটি deadlock। সেই বৃত্তের মধ্যে যেটি সবার শেষে শুরু হয়েছে, সেটি বাতিল করুন।'],
 after: ['The best cure is prevention: always lock rows in the same order, and keep transactions short. Then the circle cannot form.', 'সবচেয়ে ভালো হলো এমন হতেই না দেওয়া: সব সময় একই ক্রমে সারি lock করুন, আর transaction ছোট রাখুন। তাহলে বৃত্ত তৈরিই হয় না।'],
 fn: 'detect', starter: `// txs: [{ id, started, holds: [rows], waitsFor: row or null }]   a row has at most one holder
// Return { circle: [ids in the circle, A to Z] or [], cancel: id or null, blocked: number of
//          transactions that are waiting, inside or outside the circle }
function detect(txs) {
  return { circle: [], cancel: null, blocked: 0 };
}`,
 solution: `function detect(txs) {
  const next = {};
  for (const t of txs) {
    const holder = t.waitsFor && txs.find(x => x.id !== t.id && x.holds.includes(t.waitsFor));
    if (holder) next[t.id] = holder.id;
  }
  const blocked = Object.keys(next).length;
  for (const t of txs) {
    const path = [];
    let at = t.id;
    while (at && !path.includes(at)) { path.push(at); at = next[at]; }
    if (at) {
      const circle = path.slice(path.indexOf(at));
      const youngest = txs.filter(x => circle.includes(x.id)).reduce((a, b) => b.started > a.started ? b : a);
      return { circle: circle.sort(), cancel: youngest.id, blocked };
    }
  }
  return { circle: [], cancel: null, blocked };
}`,
 tests: [
 { args: [[{ id: 'A', started: 1, holds: ['rice'], waitsFor: 'oil' }, { id: 'B', started: 2, holds: ['oil'], waitsFor: 'rice' }]], want: { circle: ['A', 'B'], cancel: 'B', blocked: 2 }, label: ['The classic: two rows in opposite order', 'সবচেয়ে চেনা ঘটনা: দুজন উল্টো ক্রমে দুটি সারি ধরেছেন'] },
 { args: [[{ id: 'A', started: 1, holds: ['rice'], waitsFor: null }, { id: 'B', started: 2, holds: ['oil'], waitsFor: 'rice' }, { id: 'C', started: 3, holds: [], waitsFor: 'oil' }]], want: { circle: [], cancel: null, blocked: 2 }, label: ['A queue is slow, but it is no deadlock', 'লাইন ধীরে এগোচ্ছে, কিন্তু deadlock নয়'] },
 { args: [[{ id: 'D', started: 0, holds: [], waitsFor: 'r1' }, { id: 'A', started: 5, holds: ['r1'], waitsFor: 'r2' }, { id: 'B', started: 9, holds: ['r2'], waitsFor: 'r3' }, { id: 'C', started: 7, holds: ['r3'], waitsFor: 'r1' }]], want: { circle: ['A', 'B', 'C'], cancel: 'B', blocked: 4 }, label: ['D waits outside a circle of three and must not be cancelled', 'D তিনজনের বৃত্তের বাইরে, তাই তাকে বাতিল করা যাবে না'] },
 { args: [[{ id: 'A', started: 1, holds: [], waitsFor: 'free' }]], want: { circle: [], cancel: null, blocked: 0 }, label: ['Nobody holds that row', 'ওই সারি কেউ ধরে রাখেননি'] }] },
        { id: 'role-engine', type: 'code', minutes: 45, title: ['Who can read the salaries?', 'কে কে বেতন দেখতে পারেন?'],
 goal: ['A made-up office gave rights through roles inside roles. Now a trainee can read salaries and nobody knows why. Write the check that finds the answer and the route.', 'একটি কাল্পনিক অফিসে role-এর ভেতরে আবার role দিয়ে অধিকার দেওয়া হয়েছে। এখন একজন শিক্ষানবিশ বেতন দেখতে পারছেন, কিন্তু কেন, কেউ জানেন না। এমন code লিখুন, যা উত্তরটি দেয় আর কোন পথে অধিকারটি এসেছে তা দেখায়।'],
 learn: ['A user has the rights of every role it belongs to, and those roles may belong to other roles. In this practice system a deny on any of them beats every allow. No rule at all means no.', 'একজন যে role-গুলোতে আছেন, সেগুলোর সব অধিকার পান। সেই role আবার অন্য role-এর ভেতরে থাকতে পারে। অনুশীলনের এই system-এ একটি জায়গায়ও deny থাকলে সব allow বাতিল হয়ে যায়। কোনো নিয়ম না থাকলে উত্তর হলো না।'],
 after: ['PostgreSQL has no deny: there you must remove the grant itself. Many cloud systems do have deny, and it wins. Always read the rules of the system in front of you.', 'PostgreSQL-এ deny নেই, সেখানে grant-টাই সরিয়ে নিতে হয়। অনেক cloud system-এ deny আছে, আর deny থাকলে সেটিই খাটে। তাই যে system নিয়ে কাজ করছেন, তার নিয়মটি আগে পড়ে নিন।'],
 fn: 'can', starter: `// memberOf: { name: [roles] }    rules: [{ who, action, table, effect: 'allow' | 'deny' }]
// table may be '*' and action may be 'all'
// Return { allowed: true | false, via: shortest route from the user to the role with the deciding
//          rule, like ['mitu', 'intern', 'staff'], or [] when there is no rule }
// Look at near roles before far ones, and in the listed order.
function can(user, action, table, memberOf, rules) {
  return { allowed: false, via: [] };
}`,
 solution: `function can(user, action, table, memberOf, rules) {
  const routes = [[user]], seen = new Set([user]);
  let allow = null;
  for (const route of routes) {
    const name = route[route.length - 1];
    for (const r of rules) {
      if (r.who !== name || (r.table !== '*' && r.table !== table) || (r.action !== 'all' && r.action !== action)) continue;
      if (r.effect === 'deny') return { allowed: false, via: route };
      allow ||= route;
    }
    for (const up of memberOf[name] || []) if (!seen.has(up)) { seen.add(up); routes.push([...route, up]); }
  }
  return allow ? { allowed: true, via: allow } : { allowed: false, via: [] };
}`,
 tests: [
 { args: ['mitu', 'read', 'salary', { mitu: ['intern'], intern: ['staff'], staff: [] }, [{ who: 'staff', action: 'read', table: '*', effect: 'allow' }]], want: { allowed: true, via: ['mitu', 'intern', 'staff'] }, label: ['The mystery: staff may read every table', 'রহস্যটি: staff সব table পড়তে পারেন'] },
 { args: ['mitu', 'write', 'salary', { mitu: ['intern'], intern: ['staff'], staff: [] }, [{ who: 'staff', action: 'read', table: '*', effect: 'allow' }]], want: { allowed: false, via: [] }, label: ['Reading is not writing', 'পড়তে পারা মানে লিখতে পারা নয়'] },
 { args: ['mitu', 'read', 'salary', { mitu: ['staff', 'intern'] }, [{ who: 'staff', action: 'all', table: 'salary', effect: 'allow' }, { who: 'intern', action: 'read', table: 'salary', effect: 'deny' }]], want: { allowed: false, via: ['mitu', 'intern'] }, label: ['One deny beats the allow', 'একটি deny থাকলে allow আর খাটে না'] },
 { args: ['asif', 'read', 'visits', { asif: ['a', 'b'], a: ['c'], b: ['nurse'], c: ['nurse'], nurse: ['a'] }, [{ who: 'nurse', action: 'read', table: 'visits', effect: 'allow' }]], want: { allowed: true, via: ['asif', 'b', 'nurse'] }, label: ['Two routes and a loop: give the shortest', 'দুটি পথ আর একটি loop: ছোট পথটি দিন'] }] },
        { id: 'shard-ring', type: 'code', minutes: 50, title: ['Add a server without moving everything', 'সবকিছু না সরিয়েই নতুন server যোগ করুন'],
 goal: ['A made-up school system outgrew three servers and needs a fourth. With the simple rule “id modulo servers” most rows must move. Compare it with a ring.', 'একটি কাল্পনিক স্কুলের system-এ তিনটি server আর যথেষ্ট নয়, আরেকটি লাগবে। “id modulo server” এই সহজ নিয়মে চললে বেশির ভাগ সারি সরাতে হয়। একটি ring দিয়ে করলে কত কম সরে, মিলিয়ে দেখুন।'],
 learn: ['Put servers at fixed places on a circle of 360 points. A row goes to place (id × 137) mod 360 and belongs to the first server at that place or after it, going round. A new server takes rows only from its next neighbour.', '৩৬০ বিন্দুর একটি বৃত্তে server-গুলোর জায়গা ঠিক করা আছে। প্রতিটি সারি যায় (id × 137) mod 360 জায়গায়। সেখান থেকে ঘুরে প্রথম যে server পড়ে, সারিটি তার কাছে থাকে। তাই নতুন server এলে শুধু তার পরের server থেকে কিছু সারি সরে আসে।'],
 after: ['This is consistent hashing. Real systems give every server many places on the ring, so the load is more even.', 'একে বলে consistent hashing। আসল system-এ প্রতিটি server-কে ring-এর অনেক জায়গায় বসানো হয়, যাতে সবার ওপর সমান চাপ পড়ে।'],
 fn: 'compare', starter: `// ids: row ids. before, after: { serverName: place } on the ring
// Modulo rule: server number = id % (number of servers); the number is the same as the server.
// Return { ring: { server: rows after the change }, movedRing, movedModulo }
// Every server in "after" must appear in ring, even with 0 rows.
function compare(ids, before, after) {
  return { ring: {}, movedRing: 0, movedModulo: 0 };
}`,
 solution: `function compare(ids, before, after) {
  const owner = (id, servers) => {
    const at = (id * 137) % 360, list = Object.entries(servers).sort((a, b) => a[1] - b[1]);
    return (list.find(([, place]) => place >= at) || list[0])[0];
  };
  const ring = Object.fromEntries(Object.keys(after).map(s => [s, 0]));
  let movedRing = 0, movedModulo = 0;
  const a = Object.keys(before).length, b = Object.keys(after).length;
  for (const id of ids) {
    const now = owner(id, after);
    ring[now] += 1;
    if (now !== owner(id, before)) movedRing += 1;
    if (id % a !== id % b) movedModulo += 1;
  }
  return { ring, movedRing, movedModulo };
}`,
 tests: [
 { args: [[1, 2, 3], {s1: 100, s2: 220, s3: 340}, {s1: 100, s2: 220, s3: 340}], want: {ring: {s1: 1, s2: 1, s3: 1}, movedRing: 0, movedModulo: 0}, label: ['Nothing changes, nothing moves', 'কিছু না বদলালে কোনো সারি সরে না'] },
 { args: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], {s1: 100, s2: 220, s3: 340}, {s1: 100, s2: 220, s3: 340, s4: 160}], want: {ring: {s1: 3, s2: 2, s3: 4, s4: 3}, movedRing: 3, movedModulo: 9}, label: ['Twelve rows, a fourth server', 'বারোটি সারি, আর চতুর্থ server'] },
 { args: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36], {s1: 100, s2: 220, s3: 340}, {s1: 100, s2: 220, s3: 340, s4: 160}], want: {ring: {s1: 11, s2: 6, s3: 12, s4: 7}, movedRing: 7, movedModulo: 27}, label: ['Thirty-six rows: compare the two numbers', 'ছত্রিশটি সারি: সংখ্যা দুটি মিলিয়ে দেখুন'] },
 { args: [[1, 8, 13, 21], {s1: 100, s2: 220, s3: 340}, {s1: 100, s3: 340}], want: {ring: {s1: 3, s3: 1}, movedRing: 1, movedModulo: 2}, label: ['A server dies: only its rows move', 'একটি server নষ্ট হলে শুধু তার সারিগুলোই সরে'] }] }
    ]
});
