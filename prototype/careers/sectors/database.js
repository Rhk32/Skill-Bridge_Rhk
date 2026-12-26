// Sector: database administration. The SQL labs run a real SQLite in the page; every company, person and number is made up.
SkillSectors.add({
    id: 'database', checkedOn: '2026-12-23',
    intro: ['Learn to look after the data a whole organisation depends on: design it well, keep it fast, control who can touch it, and bring it back after a disaster.', 'একটি প্রতিষ্ঠান যে data-র ওপর দাঁড়িয়ে আছে তার দেখাশোনা শিখুন: ভালো design, দ্রুত গতি, কে হাত দিতে পারবে তার নিয়ন্ত্রণ, আর দুর্ঘটনার পর data ফিরিয়ে আনা।'],
    jobs: ['Junior database administrator (DBA), database support engineer, SQL developer, data operations engineer. Banks, telecoms and hospitals hire for these, and some of the work is at night.', 'জুনিয়র database administrator (DBA), database support engineer, SQL developer, data operations engineer। ব্যাংক, telecom ও হাসপাতালে এমন কাজ থাকে, আর কিছু কাজ রাতে করতে হয়।'],
    start: ['Comfort with a computer and simple logic. Knowing basic SELECT queries helps. Linux commands help from module 4.', 'কম্পিউটারে স্বচ্ছন্দ হওয়া ও সহজ যুক্তি। সাধারণ SELECT query জানলে সুবিধা। মডিউল ৪ থেকে Linux command কাজে লাগবে।'],
    rules: [
        ['Never practise on a real organisation’s database. Use your own computer, a free online one, or these labs.', 'কোনো প্রতিষ্ঠানের আসল database-এ অনুশীলন করবেন না। নিজের কম্পিউটার, বিনা খরচের online database বা এই ল্যাব ব্যবহার করুন।'],
        ['Being able to read a record does not mean you may. Open personal data only when a task needs it, and never copy it out.', 'কোনো record পড়তে পারা মানেই পড়ার অনুমতি নয়। কাজের দরকার ছাড়া ব্যক্তিগত তথ্য খুলবেন না, আর কখনো বাইরে copy করবেন না।']
    ],
    university: { buet: ['CSE215 Database', 'CSE453 High Performance Database System', 'CSE313 Operating System'], du: ['CSE 2201 Database Management System', 'CSE 4237 Parallel and Distributed Database Systems', 'CSE 3109 Operating System'] },
    resources: {
        pgjoin: { name: 'PostgreSQL Exercises: joins and subqueries', by: 'pgexercises.com', kind: 'lab', access: 'free', url: 'https://pgexercises.com/questions/joins/' },
        murder: { name: 'SQL Murder Mystery', by: 'Knight Lab, Northwestern University', kind: 'lab', access: 'free', url: 'https://mystery.knightlab.com' },
        devgym: { name: 'Databases for Developers', by: 'Oracle Dev Gym', kind: 'course', access: 'account', url: 'https://devgym.oracle.com/devgym/database-for-developers.html' },
        third: { name: 'Workout: third normal form', by: 'Oracle Dev Gym', kind: 'lab', access: 'account', url: 'https://devgym.oracle.com/pls/apex/dg/workout/normally-normalized-third-normal-form.html' },
        cmu: { name: '15-445 Database Systems: lectures and notes', by: 'Carnegie Mellon University', kind: 'course', access: 'free', url: 'https://15445.courses.cs.cmu.edu/fall2025/schedule.html', note: ['The strongest free course on how databases work inside. It is hard, so take it after module 3', 'Database ভেতরে কীভাবে চলে, তা শেখার খুব ভালো বিনা খরচের কোর্স। কঠিন, তাই মডিউল ৩-এর পরে নিন'] },
        iso: { name: 'Transaction isolation', by: 'PostgreSQL', kind: 'docs', access: 'free', url: 'https://www.postgresql.org/docs/current/transaction-iso.html' },
        luke: { name: 'Use The Index, Luke', by: 'Markus Winand', kind: 'book', access: 'free', url: 'https://use-the-index-luke.com/sql/preface' },
        lukequiz: { name: '3-minute index quiz', by: 'Use The Index, Luke', kind: 'lab', access: 'free', url: 'https://use-the-index-luke.com/3-minute-quiz' },
        explain: { name: 'Using EXPLAIN', by: 'PostgreSQL', kind: 'docs', access: 'free', url: 'https://www.postgresql.org/docs/current/using-explain.html' },
        dump: { name: 'SQL dump: backup and restore', by: 'PostgreSQL', kind: 'docs', access: 'free', url: 'https://www.postgresql.org/docs/current/backup-dump.html' },
        pitr: { name: 'Continuous archiving and point-in-time recovery', by: 'PostgreSQL', kind: 'docs', access: 'free', url: 'https://www.postgresql.org/docs/19/continuous-archiving.html' },
        priv: { name: 'Privileges', by: 'PostgreSQL', kind: 'docs', access: 'free', url: 'https://www.postgresql.org/docs/current/ddl-priv.html' },
        owasp: { name: 'Database Security Cheat Sheet', by: 'OWASP', kind: 'docs', access: 'free', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Database_Security_Cheat_Sheet.html' },
        stats: { name: 'Watching activity: pg_stat_activity and more', by: 'PostgreSQL', kind: 'docs', access: 'free', url: 'https://www.postgresql.org/docs/current/monitoring-stats.html' },
        ozar: { name: 'Free SQL Server classes', by: 'Brent Ozar Unlimited', kind: 'video', access: 'account', url: 'https://training.brentozar.com/courses/category/Free', note: ['Only the classes in this list are free; the others on the site are paid', 'শুধু এই তালিকার class বিনা খরচে; সাইটের বাকিগুলো paid'] },
        mongo: { name: 'Self-managed database admin path', by: 'MongoDB University', kind: 'course', access: 'account', url: 'https://learn.mongodb.com/learning-paths/self-managed-database-administrator' },
        roadmap: { name: 'PostgreSQL DBA roadmap', by: 'roadmap.sh', kind: 'docs', access: 'free', url: 'https://roadmap.sh/postgresql-dba' },
        dp300: { name: 'Study guide: Azure Database Administrator (DP-300)', by: 'Microsoft Learn', kind: 'docs', access: 'free', url: 'https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-300', note: ['The study guide is free to read; the exam is paid', 'Study guide বিনা খরচে পড়া যায়; পরীক্ষা দিতে টাকা লাগে'] },
        oracle: { name: 'Oracle Database Administration certification', by: 'Oracle University', kind: 'cert', access: 'paid', url: 'https://blogs.oracle.com/oracleuniversity/announcing-oracle-database-23ai-administration-professional-certification-learning-path', note: ['Many large banks run Oracle. Check the current exam name and fee with Oracle before you pay', 'অনেক বড় ব্যাংকে Oracle চলে। টাকা দেওয়ার আগে Oracle-এর কাছে বর্তমান পরীক্ষার নাম ও ফি দেখে নিন'] }
    },
    modules: [
        { id: 'design', level: 1, title: ['SQL and good table design', 'SQL ও ভালো table design'],
            why: ['A fact stored in two places will one day disagree with itself. Good design makes that impossible.', 'একই তথ্য দুই জায়গায় রাখলে একদিন দুটি আলাদা কথা বলবে। ভালো design-এ তা হওয়ার উপায় থাকে না।'],
            plan: [
                { days: 4, text: ['SQL first: finish the join exercises, then 40 queries on a shop database, with groups, subqueries and CTEs.', 'আগে SQL: join-এর অনুশীলন শেষ করুন, তারপর দোকানের database-এ group, subquery ও CTE দিয়ে ৪০টি query।'] },
                { days: 3, text: ['Turn five paper forms into tables. Mark keys, bring them to third normal form, and say where you would repeat data on purpose.', 'পাঁচটি কাগজের form-কে টেবিলে বদলান। Key চিহ্নিত করুন, third normal form-এ আনুন, কোথায় ইচ্ছা করে data দুবার রাখবেন বলুন।'] },
                { days: 3, text: ['Do the lab, then solve the SQL Murder Mystery. Write CHECK, UNIQUE and FOREIGN KEY rules that stop ten bad rows.', 'ল্যাবটি করুন, তারপর SQL Murder Mystery। দশটি খারাপ সারি আটকায় এমন CHECK, UNIQUE ও FOREIGN KEY লিখুন।'] }],
            build: ['A clinic database with at least five tables, a drawing, and a file of bad rows that are all refused.', 'অন্তত পাঁচ টেবিলের clinic database, drawing, আর এমন খারাপ সারির file যার সবই বাতিল হয়।'],
            done: [
                ['Design tables from a one-page description', 'এক পাতার বর্ণনা থেকে টেবিল design করতে পারেন'],
                ['Explain each normal form with your own bad example', 'নিজের ভুল উদাহরণ দিয়ে প্রতিটি normal form বোঝাতে পারেন'],
                ['Let the database, not hope, protect the data', 'আশায় নয়, database-এর নিয়মে data রক্ষা করেন']],
            concepts: [
                { name: ['Primary and foreign keys', 'Primary ও foreign key'], text: ['A primary key names one row. A foreign key points to a row in another table, and the database refuses a pointer to nothing.', 'Primary key একটি সারিকে চেনায়। Foreign key অন্য table-এর একটি সারি দেখায়, আর যে সারি নেই তাকে দেখাতে গেলে database মানা করে।'] },
                { name: ['Normal forms', 'Normal form'], text: ['Each fact lives in one place: in the table of the thing it describes.', 'প্রতিটি তথ্য এক জায়গায় থাকে: যে জিনিসের কথা, তার table-এ।'] },
                { name: ['Constraints', 'Constraint'], text: ['NOT NULL, UNIQUE and CHECK are rules that hold even when an app has a bug.', 'NOT NULL, UNIQUE ও CHECK এমন নিয়ম, যা app-এ bug থাকলেও টিকে থাকে।'] },
                { name: ['When to repeat data', 'কখন তথ্য পুনরাবৃত্তি করবেন'], text: ['Sometimes a copied column saves a heavy join. Do it on purpose, and write down who keeps it correct.', 'কখনো একটি column copy করলে ভারী join বাঁচে। জেনেবুঝে করুন, আর কে তা ঠিক রাখবে লিখে রাখুন।'] }],
            labs: ['normalise'],
            practice: [{ key: 'pgjoin', do: ['Do the joins until they feel easy.', 'সহজ মনে হওয়া পর্যন্ত join-গুলো করুন।'] }, { key: 'murder', do: ['Solve a crime using only SQL.', 'শুধু SQL দিয়ে একটি অপরাধের রহস্য ভেদ করুন।'] }, { key: 'third', do: ['Test yourself on third normal form.', 'Third normal form কতটা বুঝেছেন যাচাই করুন।'] }, { key: 'devgym', do: ['Follow the foundation class from tables to joins.', 'Table থেকে join পর্যন্ত ভিত্তির class-টি করুন।'] }] },
        { id: 'transactions', level: 1, title: ['Transactions and many users at once', 'Transaction ও একসঙ্গে অনেক ব্যবহারকারী'],
            why: ['Money must never leave one account without reaching another, even if the power fails between the two steps.', 'দুই ধাপের মাঝখানে বিদ্যুৎ গেলেও এক account থেকে টাকা বেরিয়ে অন্যটিতে না পৌঁছানো চলবে না।'],
            plan: [
                { days: 3, text: ['Open two sessions side by side. Produce a lost update, a dirty read if possible, and a phantom. Note which level stops each.', 'পাশাপাশি দুটি session খুলুন। Lost update, সম্ভব হলে dirty read, আর phantom তৈরি করুন। কোন level কোনটি আটকায় লিখুন।'] },
                { days: 2, text: ['Do the transfer lab. Then write a booking that cannot sell one seat twice, in two different ways.', 'Transfer ল্যাবটি করুন। তারপর এমন booking লিখুন যা এক আসন দুবার বেচতে পারে না, দুই উপায়ে।'] },
                { days: 3, text: ['Do the deadlock lab. Then cause a real deadlock in PostgreSQL, read its message, and remove it by changing the order.', 'Deadlock ল্যাবটি করুন। তারপর PostgreSQL-এ সত্যিকার deadlock তৈরি করে বার্তা পড়ুন, ক্রম বদলে দূর করুন।'] }],
            build: ['A two-session script that shows four problems and their fixes, ready to demonstrate to a team.', 'দুই session-এর script, যা চারটি সমস্যা ও সমাধান দেখায়, দলের সামনে দেখানোর মতো।'],
            done: [
                ['Explain ACID with money', 'টাকা দিয়ে ACID বোঝাতে পারেন'],
                ['Choose an isolation level and say its price', 'Isolation level বেছে তার মূল্য বলতে পারেন'],
                ['Keep transactions short, and know why', 'Transaction ছোট রাখেন, কারণও জানেন']],
            concepts: [
                { name: ['ACID', 'ACID'], text: ['All or nothing, rules always kept, users do not disturb each other, and saved means saved.', 'হয় পুরোটা নয় কিছুই না, নিয়ম সবসময় মানা হয়, ব্যবহারকারীরা একে অন্যের কাজে বাধা দেন না, আর একবার জমা হলে তা থাকবেই।'] },
                { name: ['COMMIT and ROLLBACK', 'COMMIT ও ROLLBACK'], text: ['COMMIT keeps every change since BEGIN. ROLLBACK forgets them all.', 'BEGIN-এর পরের সব পরিবর্তন COMMIT রেখে দেয়। ROLLBACK সব ভুলে যায়।'] },
                { name: ['Isolation levels', 'Isolation level'], text: ['They decide how much one running transaction sees of another. Stricter is safer, and some work must be tried again.', 'চলমান এক transaction অন্যটির কতটা দেখবে তা ঠিক করে। কড়া হলে নিরাপদ, তবে কিছু কাজ আবার চেষ্টা করতে হয়।'] },
                { name: ['Locks and deadlocks', 'Lock ও deadlock'], text: ['Two transactions that wait for each other are in a deadlock. The database stops one. Keep transactions short and touch tables in the same order.', 'দুটি transaction একে অন্যের জন্য অপেক্ষা করলে deadlock হয়। Database একটিকে থামায়। Transaction ছোট রাখুন, আর table সবসময় একই ক্রমে ধরুন।'] }],
            labs: ['transfer', 'deadlock'],
            practice: [{ key: 'iso', do: ['Open two windows on your own PostgreSQL and repeat the examples.', 'নিজের PostgreSQL-এ দুটি window খুলে উদাহরণগুলো করুন।'] }, { key: 'cmu', do: ['Watch the lectures on concurrency control.', 'Concurrency control-এর lecture দেখুন।'] }] },
        { id: 'performance', level: 2, title: ['Indexes and query plans', 'Index ও query plan'],
            why: ['“The system is slow” is the call a DBA gets most. The plan shows why, so you do not have to guess.', '“System ধীর” কথাটিই DBA সবচেয়ে বেশি শোনেন। Plan দেখলে কারণ জানা যায়, অনুমান করতে হয় না।'],
            plan: [
                { days: 3, text: ['Load a million made-up rows. Learn to read EXPLAIN ANALYZE: scan, join type, rows guessed and real.', 'দশ লাখ বানানো সারি ঢোকান। EXPLAIN ANALYZE পড়তে শিখুন: scan, join-এর ধরন, আন্দাজ ও আসল সারি।'] },
                { days: 3, text: ['Do the lab and the Use The Index, Luke quiz. Fix ten slow queries, and write the plan before and after.', 'ল্যাবটি ও Use The Index, Luke-এর quiz করুন। দশটি ধীর query ঠিক করুন, আগে ও পরের plan লিখুন।'] },
                { days: 3, text: ['Measure what indexes cost on insert. Remove two useless ones. Try partial and covering indexes.', 'Insert-এ index-এর খরচ মাপুন। দুটি অকেজো index সরান। Partial ও covering index চেষ্টা করুন।'] }],
            build: ['A tuning report: five slow queries, plans, the change you made, and times measured three times each.', 'Tuning report: পাঁচটি ধীর query, plan, কী বদলালেন, আর প্রতিটি তিনবার মাপা সময়।'],
            done: [
                ['Predict if an index will be used', 'Index ব্যবহার হবে কি না আগে বলতে পারেন'],
                ['Order index columns for a given query', 'Query দেখে index-এর column সাজাতে পারেন'],
                ['Say no to an index that costs more than it gives', 'লাভের চেয়ে খরচ বেশি এমন index বাদ দেন']],
            concepts: [
                { name: ['Scan and search', 'Scan ও search'], text: ['A scan reads every row. A search uses an index to jump to the right ones.', 'Scan প্রতিটি সারি পড়ে। Search index ধরে সরাসরি দরকারি সারিতে যায়।'] },
                { name: ['Column order in an index', 'Index-এ column-এর ক্রম'], text: ['Like a phone book sorted by surname, then first name: useless if you know only the first name.', 'পদবি, তারপর নাম ধরে সাজানো phone book-এর মতো: শুধু নাম জানলে কাজে আসে না।'] },
                { name: ['Do not hide the column', 'Column আড়াল করবেন না'], text: ['A function around a column, such as year(created_at), stops a normal index from helping. Write a range.', 'Column-কে function-এ মুড়লে, যেমন year(created_at), সাধারণ index কাজে লাগে না। তার বদলে সময়ের সীমা লিখুন।'] },
                { name: ['Every index has a price', 'প্রতিটি index-এর দাম আছে'], text: ['Each INSERT must update every index. Remove those nobody uses.', 'প্রতিটি INSERT-এ সব index বদলাতে হয়। যা কেউ ব্যবহার করে না, সরিয়ে দিন।'] }],
            labs: ['index-plan'],
            practice: [{ key: 'lukequiz', do: ['Take the quiz first. Most people get some wrong.', 'আগে quiz দিন। বেশির ভাগ মানুষ কিছু না কিছু ভুল করেন।'] }, { key: 'luke', do: ['Read the chapter on the WHERE clause.', 'WHERE clause-এর অধ্যায় পড়ুন।'] }, { key: 'explain', do: ['Learn to read a PostgreSQL plan from the inside out.', 'PostgreSQL-এর plan ভেতর থেকে বাইরে পড়তে শিখুন।'] }] },
        { id: 'backup', level: 2, title: ['Backup and recovery', 'Backup ও ফিরিয়ে আনা'],
            why: ['Disks fail and people delete the wrong table. On that day, only one question matters: can you bring it back?', 'Disk নষ্ট হয়, মানুষ ভুল table মুছে ফেলেন। সেদিন প্রশ্ন একটিই: ফিরিয়ে আনতে পারবেন?'],
            plan: [
                { days: 3, text: ['pg_dump, restore, base backup, WAL and point-in-time recovery: do each one by hand twice.', 'pg_dump, restore, base backup, WAL ও point-in-time recovery: প্রতিটি হাতে দুবার করুন।'] },
                { days: 2, text: ['Do the lab. Then agree RPO and RTO with an imaginary clinic owner, and design a plan with its cost.', 'ল্যাবটি করুন। তারপর কাল্পনিক ক্লিনিকের মালিকের সঙ্গে RPO ও RTO ঠিক করে খরচসহ পরিকল্পনা বানান।'] },
                { days: 3, text: ['Drop a table “by mistake” at a time a friend chooses. Bring it back to one minute before. Time yourself.', 'বন্ধুর বেছে নেওয়া সময়ে “ভুলে” একটি টেবিল মুছুন। এক মিনিট আগের অবস্থায় ফেরান। সময় মাপুন।'] }],
            build: ['A recovery guide that a sleepy colleague could follow at 3 a.m., tested by someone else.', 'এমন recovery guide, যা রাত ৩টায় ঘুমকাতুরে সহকর্মীও মানতে পারেন, অন্য কেউ পরীক্ষা করেছেন।'],
            done: [
                ['Restore, not only back up', 'শুধু backup নয়, restore-ও করতে পারেন'],
                ['Recover to a chosen minute', 'বেছে নেওয়া মিনিটে ফিরতে পারেন'],
                ['Explain why a replica copies your mistake', 'Replica কেন আপনার ভুলও copy করে বলতে পারেন']],
            concepts: [
                { name: ['RPO', 'RPO'], text: ['How much recent work may be lost, in time. “15 minutes” means a copy at least every 15 minutes.', 'কতটুকু সময়ের কাজ হারালে চলবে। “১৫ মিনিট” মানে অন্তত প্রতি ১৫ মিনিটে একটি copy।'] },
                { name: ['RTO', 'RTO'], text: ['How long the service may stay down while you restore.', 'Restore চলার সময় সেবা কতক্ষণ বন্ধ থাকতে পারে।'] },
                { name: ['Full backup and log', 'Full backup ও log'], text: ['A full backup is a complete copy. The log holds every change since, so you can replay to any minute, even the one just before a mistake.', 'Full backup হলো পুরো copy। Log-এ থাকে তার পরের প্রতিটি পরিবর্তন, তাই যেকোনো মিনিট পর্যন্ত, এমনকি ভুলের ঠিক আগের মিনিট পর্যন্ত ফেরা যায়।'] },
                { name: ['A replica is not a backup', 'Replica কিন্তু backup নয়'], text: ['A replica copies your mistakes too, usually within a second.', 'Replica আপনার ভুলও copy করে, সাধারণত এক সেকেন্ডের মধ্যেই।'] }],
            labs: ['backup-plan'],
            practice: [{ key: 'dump', do: ['Dump your practice database, drop it, and restore it. Time yourself.', 'অনুশীলনের database dump করুন, মুছে ফেলুন, restore করুন। কত সময় লাগল দেখুন।'] }, { key: 'pitr', do: ['Set up log archiving and recover to a chosen minute.', 'Log archiving চালু করে বেছে নেওয়া একটি মিনিটে ফিরে যান।'] }] },
        { id: 'access', level: 2, title: ['Users, roles and safety', 'User, role ও নিরাপত্তা'],
            why: ['Most people need far less access than they ask for. Giving only what the job needs limits every later mistake.', 'বেশির ভাগ মানুষ যত access চান, তার চেয়ে অনেক কম লাগে। শুধু কাজের জন্য যা দরকার তা দিলে পরের সব ভুলের ক্ষতি কমে।'],
            plan: [
                { days: 2, text: ['Create roles for a reader, an app, a developer and an owner. Test every forbidden action.', 'Reader, app, developer ও owner-এর role বানান। প্রতিটি নিষিদ্ধ কাজ test করুন।'] },
                { days: 2, text: ['Do the lab: write the rule engine that decides who may do what. Then compare with the grants in PostgreSQL.', 'ল্যাবটি করুন: কে কী পারে তা ঠিক করে এমন নিয়মের engine লিখুন। তারপর PostgreSQL-এর grant-এর সঙ্গে মেলান।'] },
                { days: 3, text: ['Views and row-level security, encryption in transit and at rest, audit logs, safe passwords for apps.', 'View ও row-level security, চলার পথে ও জমা অবস্থায় encryption, audit log, app-এর নিরাপদ password।'] }],
            build: ['An access table for the clinic: roles by tables and actions, with a script that creates and tests it.', 'ক্লিনিকের access টেবিল: role, টেবিল ও কাজ, সঙ্গে তা তৈরি ও test করার script।'],
            done: [
                ['Give an app only what it needs', 'App-কে শুধু দরকারটুকু দেন'],
                ['Find who can read salaries, through every role', 'সব role ঘুরে কে বেতন দেখতে পারে বের করতে পারেন'],
                ['Remove a leaver’s access in five minutes', 'কেউ চাকরি ছাড়লে পাঁচ মিনিটে access সরাতে পারেন']],
            concepts: [
                { name: ['Least privilege', 'Least privilege'], text: ['Give the smallest right that lets the work be done, and take it back when the work ends.', 'কাজটি করতে ন্যূনতম যে অধিকার লাগে তা-ই দিন, কাজ শেষে ফেরত নিন।'] },
                { name: ['Roles', 'Role'], text: ['Grant rights to a role such as “report reader”, then put people in the role.', '“রিপোর্ট পাঠক”-এর মতো role-কে অধিকার দিন, তারপর মানুষকে সেই role-এ রাখুন।'] },
                { name: ['Views', 'View'], text: ['A view can show five safe columns and leave out the phone number.', 'View পাঁচটি নিরাপদ column দেখিয়ে ফোন নম্বর বাদ রাখতে পারে।'] },
                { name: ['Audit and encryption', 'Audit ও encryption'], text: ['Record who read or changed sensitive data. Encrypt connections and backups.', 'কে সংবেদনশীল data পড়ল বা বদলাল তা লিখে রাখুন। Connection ও backup encrypt করুন।'] }],
            labs: ['role-engine'],
            practice: [{ key: 'priv', do: ['Create two roles and test what each can do.', 'দুটি role বানিয়ে কোনটি কী পারে পরীক্ষা করুন।'] }, { key: 'owasp', do: ['Check your own database against this list.', 'এই তালিকা ধরে নিজের database মিলিয়ে দেখুন।'] }] },
        { id: 'operations', level: 3, title: ['Monitoring and bad days', 'নজরদারি ও খারাপ দিন'],
            why: ['When everything stops, a calm DBA with a short checklist is worth more than any tool.', 'সবকিছু থেমে গেলে ছোট একটি checklist হাতে শান্ত একজন DBA যেকোনো টুলের চেয়ে দামি।'],
            plan: [
                { days: 3, text: ['Watch connections, locks, slow queries, disk and replication. Build one page that shows them all.', 'Connection, lock, ধীর query, disk ও replication দেখুন। সব দেখায় এমন এক পাতা বানান।'] },
                { days: 2, text: ['Do the lab, then create three bad days on your own server and solve each from the outside in.', 'ল্যাবটি করুন, তারপর নিজের server-এ তিনটি খারাপ দিন তৈরি করে বাইরে থেকে ভেতরে সমাধান করুন।'] },
                { days: 4, text: ['Vacuum, statistics, upgrades, connection pools. Change a big table while people use it, without a long lock.', 'Vacuum, statistics, upgrade, connection pool। মানুষ ব্যবহার করার সময়ই লম্বা lock ছাড়া বড় টেবিল বদলান।'] }],
            build: ['A runbook with five bad days: sign, first check, safe action, and what never to do.', 'পাঁচটি খারাপ দিনের runbook: লক্ষণ, প্রথম যাচাই, নিরাপদ কাজ, আর কী কখনো করবেন না।'],
            done: [
                ['Find the first blocker, not the loudest victim', 'সবচেয়ে জোরে চেঁচানো নয়, প্রথম blocker খুঁজে পান'],
                ['Plan a table change with a way back', 'ফেরার পথসহ টেবিল বদলের পরিকল্পনা করেন'],
                ['Explain what vacuum does', 'Vacuum কী করে বোঝাতে পারেন']],
            concepts: [
                { name: ['What to watch', 'কী দেখবেন'], text: ['Free disk, connections, long-running queries, waiting locks, and the age of the last good backup.', 'ফাঁকা disk, connection-এর সংখ্যা, লম্বা query, lock-এর অপেক্ষা, আর শেষ ভালো backup কত পুরোনো।'] },
                { name: ['Find the first blocker', 'প্রথম বাধা খুঁজুন'], text: ['Ten sessions may wait in a line. Ending the one at the front frees the rest.', 'দশটি session লাইনে অপেক্ষা করতে পারে। সামনেরটি শেষ করলে বাকিরা ছাড়া পায়।'] },
                { name: ['Change with care', 'সাবধানে পরিবর্তন'], text: ['Try the change on a copy, take a backup, choose a quiet hour, and have a way back.', 'আগে copy-তে চেষ্টা করুন, backup নিন, কম ব্যস্ত সময় বাছুন, ফেরার পথ রাখুন।'] },
                { name: ['Vacuum and statistics', 'Vacuum ও statistics'], text: ['PostgreSQL keeps old row versions until vacuum removes them. Fresh statistics help it choose good plans.', 'Vacuum না সরানো পর্যন্ত PostgreSQL সারির পুরোনো রূপ রেখে দেয়। নতুন statistics থাকলে ভালো plan বাছতে পারে।'] }],
            labs: ['frozen-app'],
            practice: [{ key: 'stats', do: ['Read about pg_stat_activity, then find a long query on your own server.', 'pg_stat_activity পড়ুন, তারপর নিজের server-এ লম্বা query খুঁজুন।'] }, { key: 'ozar', do: ['Watch how an expert thinks about a slow SQL Server.', 'ধীর SQL Server নিয়ে একজন বিশেষজ্ঞ কীভাবে ভাবেন দেখুন।'] }] },
        { id: 'beyond-one-server', level: 3, title: ['Replication, NoSQL and cloud', 'Replication, NoSQL ও cloud'],
            why: ['One server is simple until it is too small or too important. Then you need copies, and copies bring new choices.', 'একটি server সহজ, যতক্ষণ না তা ছোট হয়ে যায় বা খুব জরুরি হয়ে ওঠে। তখন copy লাগে, আর copy মানেই নতুন সিদ্ধান্ত।'],
            plan: [
                { days: 3, text: ['Set up a replica. Measure lag, do a failover, and see which reads become old.', 'Replica বানান। Lag মাপুন, failover করুন, কোন read পুরোনো হয় দেখুন।'] },
                { days: 3, text: ['Do the sharding lab. Then model the same clinic in MongoDB and write what became easier and what became harder.', 'Sharding ল্যাবটি করুন। তারপর একই ক্লিনিক MongoDB-তে সাজিয়ে কী সহজ আর কী কঠিন হলো লিখুন।'] },
                { days: 2, text: ['Compare one managed database with your own server: price, limits, backup, who fixes what.', 'একটি managed database-এর সঙ্গে নিজের server তুলনা করুন: দাম, সীমা, backup, কে কী ঠিক করে।'] },
                { days: 5, text: ['Finish the final project with 100,000 rows, two tuned queries, three roles and a timed recovery.', 'চূড়ান্ত project শেষ করুন: ১,০০,০০০ সারি, দুটি দ্রুত করা query, তিনটি role, সময় মাপা recovery।'] }],
            build: ['The full clinic project with its recovery guide and a video of the recovery.', 'ক্লিনিকের পুরো project, recovery guide ও recovery-র video-সহ।'],
            done: [
                ['Say when one server is enough', 'কখন এক server-ই যথেষ্ট বলতে পারেন'],
                ['Choose a shard key and show the risk', 'Shard key বেছে তার ঝুঁকি দেখাতে পারেন'],
                ['Explain replication lag to a user who sees old data', 'পুরোনো data দেখা ব্যবহারকারীকে replication lag বোঝাতে পারেন']],
            concepts: [
                { name: ['Replication and failover', 'Replication ও failover'], text: ['A second server follows the first and takes over when it dies. Practise the switch before you need it.', 'দ্বিতীয় server প্রথমটিকে অনুসরণ করে, প্রথমটি নষ্ট হলে দায়িত্ব নেয়। দরকার পড়ার আগেই বদলটি অনুশীলন করুন।'] },
                { name: ['Partitioning and sharding', 'Partition ও sharding'], text: ['Partitions cut one table into parts on one server. Shards spread it over many, which is much harder to run.', 'Partition এক server-এই table-কে ভাগ করে। Shard অনেক server-এ ছড়ায়, যা চালানো অনেক কঠিন।'] },
                { name: ['Document and key-value stores', 'Document ও key-value store'], text: ['MongoDB keeps whole documents. Redis keeps quick values in memory. Choose by how the data is read, not by fashion.', 'MongoDB পুরো document রাখে। Redis memory-তে দ্রুত মান রাখে। চল দেখে নয়, data কীভাবে পড়া হবে তা দেখে বাছুন।'] },
                { name: ['Managed databases', 'Managed database'], text: ['A cloud provider can run backups and updates. Access, design, cost and testing the restore remain your job.', 'Cloud provider backup ও update চালাতে পারে। Access, design, খরচ ও restore পরীক্ষা আপনারই কাজ থাকে।'] }],
            labs: ['shard-ring'],
            practice: [{ key: 'mongo', do: ['Learn replica sets, backup and security in MongoDB.', 'MongoDB-তে replica set, backup ও security শিখুন।'] }, { key: 'roadmap', do: ['Tick what you know and choose the next gap.', 'যা জানেন চিহ্নিত করুন, পরের ঘাটতি বেছে নিন।'] }, { key: 'dp300', do: ['See what a cloud DBA is expected to know.', 'Cloud DBA-র কী কী জানা দরকার দেখুন।'] }, { key: 'oracle', do: ['Consider it if you aim for a bank that uses Oracle.', 'Oracle চলে এমন ব্যাংকে কাজ করতে চাইলে ভেবে দেখুন।'] }] }
    ],
    project: ['Run PostgreSQL on your own computer for a made-up clinic. Design at least five tables with keys and rules, load 100,000 invented rows, find and fix two slow queries with plans from before and after, create three roles, and write a one-page recovery guide. Then delete a table, follow your own guide, and record how long the recovery took.', 'নিজের কম্পিউটারে কাল্পনিক একটি clinic-এর জন্য PostgreSQL চালান। Key ও নিয়মসহ অন্তত পাঁচটি table design করুন, বানানো ১,০০,০০০ সারি দিন, দুটি ধীর query খুঁজে ঠিক করুন ও আগের-পরের plan রাখুন, তিনটি role বানান, আর এক পাতার recovery নির্দেশিকা লিখুন। তারপর একটি table মুছে নিজের নির্দেশিকা মেনে ফিরিয়ে আনুন, কত সময় লাগল লিখুন।'],
    questions: [
        { q: ['A query that took one second now takes a minute. What do you do?', 'যে query এক সেকেন্ডে হতো, এখন এক মিনিট লাগছে। কী করবেন?'], a: ['I ask what changed: more data, a new release, a dropped index? I check whether it is waiting for a lock or really working. Then I read its plan, look for a full scan or a wrong row estimate, and test one fix at a time on a copy.', 'আগে জানব কী বদলেছে: data বেড়েছে, নতুন release, না index মুছে গেছে? দেখব lock-এর অপেক্ষায় আছে, না সত্যিই কাজ করছে। তারপর plan পড়ব, পুরো table scan বা সারির ভুল অনুমান খুঁজব, আর copy-তে একবারে একটি সমাধান পরীক্ষা করব।'] },
        { q: ['What is the difference between RPO and RTO?', 'RPO ও RTO-র পার্থক্য কী?'], a: ['RPO is how much recent data we can lose, which decides how often we copy the log. RTO is how long we can be down, which decides how fast the restore must be. The business sets both, and we test that we meet them.', 'RPO হলো কতটুকু সাম্প্রতিক data হারালে চলবে; তা দেখে ঠিক হয় log কত ঘন ঘন copy হবে। RTO হলো কতক্ষণ বন্ধ থাকলে চলবে; তা দেখে ঠিক হয় restore কত দ্রুত হতে হবে। দুটিই ব্যবসা ঠিক করে, আমরা পরীক্ষা করে নিশ্চিত করি।'] },
        { q: ['Why not put an index on every column?', 'প্রতিটি column-এ index দিই না কেন?'], a: ['Each index takes space and must be updated on every insert, and on many updates and deletes. I add one for a real query, measure it, and remove indexes that are never used.', 'প্রতিটি index জায়গা নেয়, আর প্রতিটি insert-এ, অনেক update ও delete-এও বদলাতে হয়। আসল একটি query-র জন্য index দিই, মেপে দেখি, আর যা কখনো ব্যবহার হয় না তা সরাই।'] },
        { q: ['A developer asks for admin rights on the live database to fix one bug. Your answer?', 'একটি bug ঠিক করতে একজন developer চালু database-এর admin অধিকার চান। কী বলবেন?'], a: ['I ask what the task needs. Usually a copy with hidden personal data is enough. If live access is truly needed, I give read-only rights for a short time, with approval and logging, and I run any change myself from a reviewed script.', 'জানতে চাইব কাজটির জন্য কী দরকার। সাধারণত ব্যক্তিগত তথ্য আড়াল করা একটি copy-ই যথেষ্ট। সত্যিই চালু database দেখা লাগলে অনুমোদন ও log-সহ অল্প সময়ের জন্য শুধু পড়ার অধিকার দেব, আর পরিবর্তন লাগলে যাচাই করা script আমি নিজে চালাব।'] },
        { q: ['What happens in a deadlock, and how do you reduce them?', 'Deadlock-এ কী হয়, কীভাবে কমাবেন?'], a: ['Two transactions each hold something the other needs. The database notices and cancels one, and the app should try it again. Short transactions, the same order of tables everywhere, and good indexes make them rare.', 'দুটি transaction একে অন্যের দরকারি জিনিস ধরে রাখে। Database বুঝতে পেরে একটি বাতিল করে, app-এর উচিত সেটি আবার চেষ্টা করা। ছোট transaction, সব জায়গায় table-এর একই ক্রম ও ভালো index থাকলে এটি কমে যায়।'] }
    ],
    labs: [
        { id: 'normalise', type: 'sql', minutes: 20, title: ['Split a messy table', 'এলোমেলো একটি table ভাগ করা'],
            goal: ['A made-up college keeps everything in one wide table, and a department already has two names. Split it into four clean tables, so this can never happen again.', 'কাল্পনিক একটি কলেজ সবকিছু একটি চওড়া table-এ রাখে, আর একটি বিভাগের এর মধ্যেই দুটি নাম হয়ে গেছে। চারটি পরিষ্কার table-এ ভাগ করুন, যেন এমন আর না হয়।'],
            learn: ['Ask of every column: “What does this describe?” A department’s name describes the department and not the student, so it belongs in the departments table, once.', 'প্রতিটি column নিয়ে ভাবুন: “এটি কার কথা বলে?” বিভাগের নাম বলে বিভাগের কথা, শিক্ষার্থীর নয়। তাই তা থাকবে departments table-এ, একবারই।'],
            seed: "CREATE TABLE wide(student_id INT, student TEXT, dept_code TEXT, dept_name TEXT, course_code TEXT, course TEXT, grade TEXT); INSERT INTO wide VALUES(1,'Rima','CSE','Computer Science','DB1','Databases','A'),(1,'Rima','CSE','Computer Science','NET','Networks','B'),(2,'Karim','EEE','Electrical Engineering','DB1','Databases','A'),(3,'Joya','CSE','Comp. Sci.','DB1','Databases','B'),(3,'Joya','CSE','Comp. Sci.','ALG','Algorithms','A');",
            starter: 'SELECT * FROM wide;',
            tasks: [
                { text: ['Find the dept_code that has more than one name', 'যে dept_code-এর একাধিক নাম আছে তা খুঁজুন'], hint: ['GROUP BY dept_code, then HAVING COUNT(DISTINCT dept_name) > 1.', 'GROUP BY dept_code, তারপর HAVING COUNT(DISTINCT dept_name) > 1।'], want: 'SELECT dept_code FROM wide GROUP BY dept_code HAVING COUNT(DISTINCT dept_name) > 1' },
                { text: ['Create departments (code, name), with code as primary key. Fill it: one row for each department, and CSE is called Computer Science', 'departments (code, name) বানান, code হবে primary key। প্রতি বিভাগে একটি সারি দিন, CSE-র নাম হবে Computer Science'], hint: ['CREATE TABLE departments(code TEXT PRIMARY KEY, name TEXT NOT NULL); then INSERT the two rows. A second command goes after the semicolon.', 'CREATE TABLE departments(code TEXT PRIMARY KEY, name TEXT NOT NULL); তারপর INSERT দিয়ে দুটি সারি দিন। Semicolon-এর পর দ্বিতীয় command লেখা যায়।'],
                    check: ({ run }) => JSON.stringify(run('SELECT code, name FROM departments ORDER BY code')) === '[["CSE","Computer Science"],["EEE","Electrical Engineering"]]' && run("SELECT name FROM pragma_table_info('departments') WHERE pk > 0").join() === 'code',
                    solution: "CREATE TABLE departments(code TEXT PRIMARY KEY, name TEXT NOT NULL); INSERT INTO departments VALUES('CSE','Computer Science'),('EEE','Electrical Engineering')" },
                { text: ['Create and fill courses (code, name) and students (id, name, dept_code). dept_code must point to departments', 'courses (code, name) ও students (id, name, dept_code) বানিয়ে ভরুন। dept_code যেন departments-কে দেখায়'], hint: ['dept_code TEXT REFERENCES departments(code). Fill with INSERT INTO … SELECT DISTINCT … FROM wide.', 'dept_code TEXT REFERENCES departments(code)। ভরতে লিখুন INSERT INTO … SELECT DISTINCT … FROM wide।'],
                    check: ({ run }) => JSON.stringify(run('SELECT id, name, dept_code FROM students ORDER BY id')) === '[[1,"Rima","CSE"],[2,"Karim","EEE"],[3,"Joya","CSE"]]' && JSON.stringify(run('SELECT code, name FROM courses ORDER BY code')) === '[["ALG","Algorithms"],["DB1","Databases"],["NET","Networks"]]' && run("SELECT \"table\" FROM pragma_foreign_key_list('students')").join() === 'departments' && run("SELECT COUNT(*) FROM pragma_table_info('students') WHERE pk > 0")[0][0] === 1 && run("SELECT COUNT(*) FROM pragma_table_info('courses') WHERE pk > 0")[0][0] === 1,
                    solution: 'CREATE TABLE courses(code TEXT PRIMARY KEY, name TEXT NOT NULL); INSERT INTO courses SELECT DISTINCT course_code, course FROM wide; CREATE TABLE students(id INTEGER PRIMARY KEY, name TEXT NOT NULL, dept_code TEXT NOT NULL REFERENCES departments(code)); INSERT INTO students SELECT DISTINCT student_id, student, dept_code FROM wide' },
                { text: ['Create and fill enrolments (student_id, course_code, grade). A student takes a course only once, and both ids must be real', 'enrolments (student_id, course_code, grade) বানিয়ে ভরুন। একজন এক কোর্স একবারই নেবেন, আর দুটি id-ই আসল হতে হবে'], hint: ['The primary key has two columns: PRIMARY KEY(student_id, course_code). Add REFERENCES to both columns.', 'Primary key-তে দুটি column: PRIMARY KEY(student_id, course_code)। দুটি column-এই REFERENCES দিন।'],
                    check: ({ run }) => run('SELECT COUNT(*) FROM enrolments')[0][0] === 5 && run('SELECT grade FROM enrolments WHERE student_id = 3 AND course_code = \'ALG\'')[0][0] === 'A' && run("SELECT \"table\" FROM pragma_foreign_key_list('enrolments') ORDER BY 1").join() === 'courses,students' && run("SELECT COUNT(*) FROM pragma_table_info('enrolments') WHERE pk > 0")[0][0] === 2,
                    solution: 'CREATE TABLE enrolments(student_id INT REFERENCES students(id), course_code TEXT REFERENCES courses(code), grade TEXT, PRIMARY KEY(student_id, course_code)); INSERT INTO enrolments SELECT student_id, course_code, grade FROM wide' },
                { text: ['Nothing was lost: join the four tables to show student name, department name, course name and grade', 'কিছুই হারায়নি: চারটি table join করে শিক্ষার্থীর নাম, বিভাগের নাম, কোর্সের নাম ও grade দেখান'], hint: ['Start from enrolments and follow each foreign key.', 'enrolments থেকে শুরু করে প্রতিটি foreign key ধরে এগোন।'],
                    check: ({ rows, run }) => run('SELECT COUNT(*) FROM enrolments').length === 1 && JSON.stringify(rows.map(r => r.join('|')).sort()) === JSON.stringify(['Rima|Computer Science|Databases|A', 'Rima|Computer Science|Networks|B', 'Karim|Electrical Engineering|Databases|A', 'Joya|Computer Science|Databases|B', 'Joya|Computer Science|Algorithms|A'].sort()),
                    solution: 'SELECT s.name, d.name, c.name, e.grade FROM enrolments e JOIN students s ON s.id = e.student_id JOIN departments d ON d.code = s.dept_code JOIN courses c ON c.code = e.course_code' }],
            after: ['Now try INSERT INTO enrolments VALUES(99,\'DB1\',\'A\'). The database refuses, because student 99 does not exist. A department’s name now lives in one row, so it can be corrected in one place.', 'এবার চেষ্টা করুন INSERT INTO enrolments VALUES(99,\'DB1\',\'A\')। Database মানা করবে, কারণ 99 নম্বর শিক্ষার্থী নেই। বিভাগের নাম এখন একটি সারিতেই আছে, তাই এক জায়গায় ঠিক করলেই হয়।'] },
        { id: 'transfer', type: 'sql', minutes: 12, title: ['Move money without losing any', 'এক টাকাও না হারিয়ে টাকা পাঠানো'],
            goal: ['A made-up savings club has three members. Move money between them in a transaction, watch the database stop a bad transfer, and sell one last seat to only one person.', 'কাল্পনিক একটি সঞ্চয় সমিতিতে তিনজন সদস্য। Transaction দিয়ে টাকা পাঠান, database কীভাবে ভুল লেনদেন থামায় দেখুন, আর শেষ একটি seat শুধু একজনকেই দিন।'],
            learn: ['Write BEGIN, then your changes, then COMMIT. If anything goes wrong in between, ROLLBACK returns everything to how it was at BEGIN. Several commands can go in one run, separated by semicolons.', 'প্রথমে BEGIN, তারপর পরিবর্তন, শেষে COMMIT। মাঝে কোনো সমস্যা হলে ROLLBACK সবকিছু BEGIN-এর সময়ের মতো করে দেয়। Semicolon দিয়ে কয়েকটি command একসঙ্গে চালানো যায়।'],
            seed: "CREATE TABLE accounts(name TEXT PRIMARY KEY, balance INT NOT NULL CHECK(balance >= 0)); INSERT INTO accounts VALUES('Rima',2000),('Karim',500),('Joya',0); CREATE TABLE transfers(id INTEGER PRIMARY KEY, sender TEXT, receiver TEXT, amount INT); CREATE TABLE seats(seat TEXT PRIMARY KEY, buyer TEXT); INSERT INTO seats VALUES('B1','Rima'),('B2',NULL);",
            starter: "BEGIN;\n-- take from one, give to the other, write it down\nCOMMIT;",
            tasks: [
                { text: ['Move 700 from Rima to Karim and record it in transfers, all in one transaction', 'Rima থেকে Karim-কে ৭০০ পাঠান, transfers-এ লিখুন, সব এক transaction-এ'], hint: ["BEGIN; UPDATE accounts SET balance = balance - 700 WHERE name = 'Rima'; then the same with + 700 for Karim; INSERT INTO transfers(sender, receiver, amount) VALUES(…); COMMIT;", "BEGIN; UPDATE accounts SET balance = balance - 700 WHERE name = 'Rima'; তারপর Karim-এর জন্য + 700; INSERT INTO transfers(sender, receiver, amount) VALUES(…); COMMIT;"],
                    check: ({ run, query }) => /begin/i.test(query) && /commit/i.test(query) && JSON.stringify(run('SELECT name, balance FROM accounts ORDER BY name')) === '[["Joya",0],["Karim",1200],["Rima",1300]]' && JSON.stringify(run('SELECT sender, receiver, amount FROM transfers')) === '[["Rima","Karim",700]]',
                    solution: "BEGIN; UPDATE accounts SET balance = balance - 700 WHERE name = 'Rima'; UPDATE accounts SET balance = balance + 700 WHERE name = 'Karim'; INSERT INTO transfers(sender, receiver, amount) VALUES('Rima','Karim',700); COMMIT" },
                { text: ['Now try to send 5,000 from Rima to Joya: BEGIN, add to Joya first, then take from Rima. The database refuses the second step. Look at Joya’s balance, then undo with ROLLBACK', 'এবার Rima থেকে Joya-কে ৫,০০০ পাঠানোর চেষ্টা করুন: BEGIN, আগে Joya-র ঘরে যোগ, পরে Rima থেকে বিয়োগ। Database দ্বিতীয় ধাপ মানা করবে। Joya-র balance দেখুন, তারপর ROLLBACK দিয়ে ফেরান'], hint: ['After the error the transaction is still open, and Joya shows 5,000 she should not have. Run only: ROLLBACK;', 'Error-এর পরেও transaction খোলা থাকে, আর Joya-র ঘরে ৫,০০০ দেখায় যা তাঁর নয়। এবার শুধু চালান: ROLLBACK;'],
                    check: ({ run, query }) => /rollback/i.test(query) && run("SELECT balance FROM accounts WHERE name = 'Joya'")[0][0] === 0 && run('SELECT SUM(balance) FROM accounts')[0][0] === 2500,
                    solution: "BEGIN; UPDATE accounts SET balance = balance + 5000 WHERE name = 'Joya'; ROLLBACK" },
                { text: ['Joya and Mitu both press Buy for seat B2, Joya a moment earlier. Write two UPDATE commands, first Joya’s, then Mitu’s, so that the second changes nothing', 'Joya ও Mitu দুজনেই B2 seat কিনতে চাপ দিলেন, Joya এক মুহূর্ত আগে। দুটি UPDATE লিখুন, আগে Joya-র, পরে Mitu-র, যেন দ্বিতীয়টি কিছু না বদলায়'], hint: ["Sell only while the seat is free: … WHERE seat = 'B2' AND buyer IS NULL", "Seat ফাঁকা থাকলেই বিক্রি করুন: … WHERE seat = 'B2' AND buyer IS NULL"],
                    check: ({ run, query }) => /joya[\s\S]*mitu/i.test(query) && (query.match(/\bupdate\b/gi) || []).length >= 2 && (query.match(/is\s+null/gi) || []).length >= 2 && run("SELECT buyer FROM seats WHERE seat = 'B2'")[0][0] === 'Joya' && run("SELECT buyer FROM seats WHERE seat = 'B1'")[0][0] === 'Rima',
                    solution: "UPDATE seats SET buyer = 'Joya' WHERE seat = 'B2' AND buyer IS NULL; UPDATE seats SET buyer = 'Mitu' WHERE seat = 'B2' AND buyer IS NULL" }],
            after: ['The CHECK rule saved Rima’s account and ROLLBACK removed Joya’s false money. In the seat task, the check and the change happen in one command, so nobody can slip in between. An app that first reads and then writes, in two steps, can sell the seat twice.', 'CHECK নিয়ম Rima-র account বাঁচিয়েছে, ROLLBACK মুছেছে Joya-র ভুয়া টাকা। Seat-এর কাজে যাচাই ও পরিবর্তন এক command-এ হয়, তাই মাঝখানে কেউ ঢুকতে পারেন না। যে app আগে পড়ে, পরে আলাদা ধাপে লেখে, সেটি একই seat দুবার বিক্রি করতে পারে।'] },
        { id: 'index-plan', type: 'sql', minutes: 15, title: ['Read the plan, add the index', 'Plan পড়ুন, index দিন'],
            goal: ['A made-up shop has 3,000 orders, and its order page is slow. Ask the database how it finds rows, then help it with the right index. The plans here come from a real SQLite.', 'কাল্পনিক একটি দোকানের ৩,০০০ order আছে, order-এর পেজ ধীর। Database কীভাবে সারি খোঁজে জিজ্ঞাসা করুন, তারপর সঠিক index দিন। এখানকার plan আসল SQLite থেকে আসে।'],
            learn: ['Put EXPLAIN QUERY PLAN before a SELECT. SCAN means it reads the whole table. SEARCH … USING INDEX means it jumps to the rows. USE TEMP B-TREE FOR ORDER BY means an extra sorting step.', 'SELECT-এর আগে EXPLAIN QUERY PLAN লিখুন। SCAN মানে পুরো table পড়ছে। SEARCH … USING INDEX মানে সরাসরি সারিতে যাচ্ছে। USE TEMP B-TREE FOR ORDER BY মানে সাজানোর বাড়তি ধাপ।'],
            seed: "CREATE TABLE orders(id INTEGER PRIMARY KEY, customer_id INT, created_at TEXT, amount INT, note TEXT); WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 3000) INSERT INTO orders SELECT i, i % 200 + 1, date('2026-01-01', '+' || (i * 7 % 180) || ' days'), 100 + i * 37 % 900, 'order note ' || i FROM n; CREATE INDEX idx_created ON orders(created_at); CREATE INDEX idx_note ON orders(note);",
            starter: 'SELECT * FROM orders WHERE customer_id = 42;',
            tasks: [
                { text: ['Show the plan of the starting query and find the word SCAN', 'শুরুর query-টির plan দেখান, SCAN শব্দটি খুঁজুন'], hint: ['EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 42;', 'EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 42;'],
                    check: ({ rows, query }) => /explain\s+query\s+plan/i.test(query) && /customer_id/i.test(query) && rows.some(r => /^SCAN orders/.test(r[3])), solution: 'EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 42' },
                { text: ['Create an index so that this query becomes a SEARCH', 'এমন index বানান যেন query-টি SEARCH হয়ে যায়'], hint: ['CREATE INDEX idx_customer ON orders(customer_id); then look at the plan again.', 'CREATE INDEX idx_customer ON orders(customer_id); তারপর plan আবার দেখুন।'],
                    check: ({ run }) => run('EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 42').some(r => /^SEARCH orders USING INDEX/.test(r[3])), solution: 'CREATE INDEX idx_customer ON orders(customer_id)' },
                { text: ['The page shows a customer’s 5 newest orders: … WHERE customer_id = 42 ORDER BY created_at DESC LIMIT 5. Create one index that finds them already sorted', 'পেজে একজনের সবচেয়ে নতুন ৫টি order দেখায়: … WHERE customer_id = 42 ORDER BY created_at DESC LIMIT 5। এমন একটি index বানান যা সাজানো অবস্থাতেই খুঁজে দেয়'], hint: ['An index can have two columns: first the one you filter by, then the one you sort by.', 'Index-এ দুটি column থাকতে পারে: আগে যা দিয়ে বাছেন, পরে যা দিয়ে সাজান।'],
                    check: ({ run }) => { const p = run('EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 42 ORDER BY created_at DESC LIMIT 5').map(r => r[3]).join(); return /SEARCH orders USING INDEX/.test(p) && !/TEMP B-TREE/.test(p); }, solution: 'CREATE INDEX idx_customer_created ON orders(customer_id, created_at)' },
                { text: ["Count the orders of March 2026. This way scans everything: WHERE strftime('%Y-%m', created_at) = '2026-03'. Write it so idx_created can SEARCH", "মার্চ ২০২৬-এর order গুনুন। এভাবে লিখলে সব পড়ে: WHERE strftime('%Y-%m', created_at) = '2026-03'। এমনভাবে লিখুন যেন idx_created দিয়ে SEARCH হয়"], hint: ["Leave the column alone and give it a range: created_at >= '2026-03-01' AND created_at < '2026-04-01'", "Column-কে একা রাখুন, সীমা দিন: created_at >= '2026-03-01' AND created_at < '2026-04-01'"],
                    check: ({ rows, run, query }) => /^\s*select/i.test(query) && rows.length === 1 && rows[0][0] === run("SELECT COUNT(*) FROM orders WHERE strftime('%Y-%m', created_at) = '2026-03'")[0][0] && run('EXPLAIN QUERY PLAN ' + query.replace(/;\s*$/, '')).every(r => /^SEARCH/.test(r[3])), solution: "SELECT COUNT(*) FROM orders WHERE created_at >= '2026-03-01' AND created_at < '2026-04-01'" },
                { text: ['Clean up: leave only two indexes, with the order page and the March count still fast', 'গুছিয়ে ফেলুন: মাত্র দুটি index রাখুন, যেন order-এর পেজ ও মার্চের হিসাব দ্রুতই থাকে'], hint: ['Nobody searches by note. And an index on (customer_id, created_at) already does the work of one on customer_id alone. Use DROP INDEX name;', 'note দিয়ে কেউ খোঁজেন না। আর (customer_id, created_at) index একাই customer_id-র index-এর কাজ করে। লিখুন DROP INDEX নাম;'],
                    check: ({ run }) => { const plan = q => run('EXPLAIN QUERY PLAN ' + q).map(r => r[3]).join(), a = plan('SELECT * FROM orders WHERE customer_id = 42 ORDER BY created_at DESC LIMIT 5'), b = plan("SELECT COUNT(*) FROM orders WHERE created_at >= '2026-03-01' AND created_at < '2026-04-01'"); return run("SELECT COUNT(*) FROM sqlite_master WHERE type = 'index' AND tbl_name = 'orders'")[0][0] === 2 && /SEARCH orders USING INDEX/.test(a) && !/TEMP/.test(a) && /^SEARCH/.test(b); }, solution: 'DROP INDEX idx_note; DROP INDEX idx_customer' }],
            after: ['Plan first, index second, measure third. In PostgreSQL the same tool is EXPLAIN ANALYZE, which also runs the query and shows real times. Creating an index on a busy live table can block writers, so ask how your database does it safely.', 'আগে plan, পরে index, তারপর মাপ। PostgreSQL-এ একই কাজ করে EXPLAIN ANALYZE, যা query চালিয়ে আসল সময়ও দেখায়। ব্যস্ত table-এ index বানালে লেখা আটকে যেতে পারে, তাই আপনার database-এ নিরাপদ উপায়টি জেনে নিন।'] },
        { id: 'backup-plan', type: 'studio', minutes: 12, title: ['Design a backup plan that works', 'কাজে লাগে এমন backup পরিকল্পনা'],
            goal: ['A made-up hospital has a 200 GB database. Its rules: lose at most 15 minutes of work, be back within 4 hours, survive a fire in the building, and use no more than 2,000 GB for two weeks of copies. Meet them all.', 'কাল্পনিক একটি হাসপাতালের database ২০০ GB। নিয়ম: সর্বোচ্চ ১৫ মিনিটের কাজ হারানো যাবে, ৪ ঘণ্টার মধ্যে ফিরতে হবে, ভবনে আগুন লাগলেও টিকতে হবে, আর দুই সপ্তাহের copy ২,০০০ GB-র বেশি নেবে না। সব পূরণ করুন।'],
            learn: ['To recover, you fetch the last full copy, restore it, then replay the log up to the moment before the accident. More full copies mean less to replay but more storage.', 'ফিরতে হলে শেষ full copy আনতে হয়, restore করতে হয়, তারপর দুর্ঘটনার ঠিক আগ পর্যন্ত log চালাতে হয়। Full copy বেশি হলে log কম চালাতে হয়, কিন্তু জায়গা বেশি লাগে।'],
            controls: [
                { id: 'full', label: ['Full backup', 'Full backup'], type: 'select', value: '7', options: [{ id: '7', text: ['Once a week', 'সপ্তাহে একবার'] }, { id: '3', text: ['Every 3 days', '৩ দিনে একবার'] }, { id: '2', text: ['Every 2 days', '২ দিনে একবার'] }, { id: '1', text: ['Every day', 'প্রতিদিন'] }] },
                { id: 'log', label: ['Copy the change log', 'পরিবর্তনের log copy'], type: 'select', value: '0', options: [{ id: '0', text: ['Never', 'কখনো না'] }, { id: '60', text: ['Every hour', 'প্রতি ঘণ্টায়'] }, { id: '15', text: ['Every 15 minutes', 'প্রতি ১৫ মিনিটে'] }, { id: '5', text: ['Every 5 minutes', 'প্রতি ৫ মিনিটে'] }] },
                { id: 'place', label: ['Where the copies live', 'Copy কোথায় থাকে'], type: 'select', value: 'same', options: [{ id: 'same', text: ['Same server', 'একই server'] }, { id: 'room', text: ['Another room, same building', 'একই ভবনের অন্য ঘর'] }, { id: 'city', text: ['Another city', 'অন্য শহর'] }] },
                { id: 'tested', label: ['Practise a restore every month', 'প্রতি মাসে restore অনুশীলন'], type: 'check', value: false }],
            view(v, pick) {
                const f = Number(v.full), log = Number(v.log), loss = log || f * 1440, fetch = { same: 0, room: 0.25, city: 0.5 }[v.place], replay = log ? f * 0.7 : 0, back = fetch + 2 + replay, store = Math.ceil(14 / f) * 200 + (log ? 140 : 0);
                const n = (x, d = 1) => pick([x.toLocaleString('en-US', { maximumFractionDigits: d }), x.toLocaleString('bn-BD', { maximumFractionDigits: d })]), mark = ok => ok ? '✓' : '✗', colour = ok => ok ? 'var(--accent)' : '#c2572b';
                const lossText = loss < 60 ? n(loss) + pick([' minutes', ' মিনিট']) : loss < 1440 ? n(loss / 60) + pick([' hour', ' ঘণ্টা']) : n(loss / 1440) + pick([f === 1 ? ' whole day' : ' whole days', ' দিন']);
                const days = Array.from({ length: 14 }, (_, i) => `<rect x="${4 + i * 34.5}" y="26" width="29" height="30" rx="5" fill="${i % f === 0 ? 'var(--accent)' : 'var(--line)'}"/>${log ? `<path d="M${4 + i * 34.5} 63h29" stroke="var(--ink)" stroke-width="3" stroke-dasharray="${{ 60: '3 5', 15: '2 2', 5: '29 0' }[log]}"/>` : ''}`).join('');
                const bar = (y, value, max, goal, ok) => `<rect x="4" y="${y}" width="480" height="14" rx="4" fill="var(--line)"/><rect x="4" y="${y}" width="${Math.min(480, value / max * 480)}" height="14" rx="4" fill="${colour(ok)}"/><path d="M${4 + goal / max * 480} ${y - 5}v24" stroke="var(--ink)" stroke-width="3"/>`;
                const safe = v.place === 'city';
                return `<svg viewBox="0 0 490 352" width="100%" role="img" aria-label="${pick(['Backup plan and its results', 'Backup পরিকল্পনা ও তার ফল'])}" font-family="inherit" font-size="15" fill="var(--ink)">
<text x="4" y="16">${pick(['Two weeks: coloured day = full copy, line = change log', 'দুই সপ্তাহ: রঙিন দিন = full copy, দাগ = পরিবর্তনের log'])}</text>${days}
<text x="4" y="100" font-weight="700" fill="${colour(loss <= 15)}">${mark(loss <= 15)} ${pick(['Worst case, you lose', 'সবচেয়ে খারাপ হলে হারাবেন'])}: ${lossText}</text>
<text x="4" y="136" font-weight="700">${mark(back <= 4)} ${pick(['Back after', 'ফিরতে লাগবে'])}: ${n(back)} ${pick(['hours at worst', 'ঘণ্টা পর্যন্ত'])}</text>${bar(148, back, 8, 4, back <= 4)}
<text x="4" y="182" font-size="13">${pick(['fetch', 'আনা'])} ${n(fetch, 2)} + ${pick(['restore', 'restore'])} ${n(2)} + ${pick(['replay log', 'log চালানো'])} ${n(replay)}  ·  ${pick(['black line: the 4-hour limit', 'কালো দাগ: ৪ ঘণ্টার সীমা'])}</text>
<text x="4" y="216" font-weight="700">${mark(store <= 2000)} ${pick(['Storage', 'জায়গা'])}: ${n(store)} GB</text>${bar(228, store, 3200, 2000, store <= 2000)}
<text x="4" y="276" font-weight="700" fill="${colour(safe)}">${mark(safe)} ${safe ? pick(['Fire in the building: the copies are far away and safe', 'ভবনে আগুন: copy দূরে, নিরাপদ']) : v.place === 'room' ? pick(['Fire in the building: the copies burn too', 'ভবনে আগুন: copy-ও পুড়ে যাবে']) : pick(['If this server dies, the copies die with it', 'এই server নষ্ট হলে copy-ও শেষ'])}</text>
<text x="4" y="306" font-weight="700" fill="${colour(v.tested)}">${mark(v.tested)} ${v.tested ? pick(['Restore practised: the times above are believable', 'Restore অনুশীলন হয়: ওপরের সময় বিশ্বাস করা যায়']) : pick(['Never restored: nobody knows if the copies open', 'কখনো restore হয়নি: copy খুলবে কি না কেউ জানে না'])}</text>
<text x="4" y="340" font-size="13" fill="var(--ink-soft)">${pick(['Practice numbers: 100 GB an hour, 0.7 hours to replay a day of log', 'অনুশীলনের সংখ্যা: ঘণ্টায় ১০০ GB, এক দিনের log চালাতে ০.৭ ঘণ্টা'])}</text></svg>`;
            },
            tasks: [
                { text: ['Lose 15 minutes of work or less', '১৫ মিনিট বা তার কম কাজ হারান'], hint: ['The full copies are too far apart for this. What else can be copied often?', 'Full copy-র মাঝে অনেক সময় থাকে। আর কী ঘন ঘন copy করা যায়?'], check: v => Number(v.log) > 0 && Number(v.log) <= 15 },
                { text: ['Survive a fire in the building', 'ভবনে আগুন লাগলেও টিকে থাকুন'], hint: ['At least one copy must be somewhere else.', 'অন্তত একটি copy অন্য কোথাও থাকতে হবে।'], check: v => v.place === 'city' },
                { text: ['Be back within 4 hours, with the change log in use', 'পরিবর্তনের log রেখেই ৪ ঘণ্টার মধ্যে ফিরুন'], hint: ['The longest part you can shorten is replaying the log.', 'যে অংশটি কমানো যায়, তার মধ্যে সবচেয়ে লম্বা হলো log চালানো।'], check: v => Number(v.log) > 0 && { same: 0, room: 0.25, city: 0.5 }[v.place] + 2 + Number(v.full) * 0.7 <= 4 },
                { text: ['Stay under 2,000 GB, with full copies at least every 3 days', '২,০০০ GB-র নিচে থাকুন, full copy অন্তত ৩ দিনে একবার'], hint: ['A full copy every day is too much. Move one step back.', 'প্রতিদিন full copy বেশি হয়ে যায়। এক ধাপ পেছনে আসুন।'], check: v => Number(v.full) <= 3 && Math.ceil(14 / Number(v.full)) * 200 + (Number(v.log) ? 140 : 0) <= 2000 },
                { text: ['Make sure the copies really open', 'Copy সত্যিই খোলে কি না নিশ্চিত করুন'], hint: ['Only one thing proves a backup is good.', 'Backup ভালো কি না প্রমাণ করার উপায় একটাই।'], check: v => v.tested }],
            solution: { full: '2', log: '15', place: 'city', tested: true },
            after: ['Each rule pulled in a different direction, and only a few plans meet them all. Now imagine someone deletes a table at 14:37. With the log you can return to 14:36. A replica alone would have deleted the table too.', 'প্রতিটি নিয়ম আলাদা দিকে টেনেছে, সব মেলে মাত্র কয়েকটি পরিকল্পনায়। এবার ভাবুন, ১৪:৩৭-এ কেউ একটি table মুছে ফেললেন। Log থাকলে ১৪:৩৬-এ ফেরা যায়। শুধু replica থাকলে সেখান থেকেও table মুছে যেত।'] },
        { id: 'frozen-app', type: 'terminal', minutes: 12, title: ['The app is frozen', 'App জমে গেছে'],
            goal: ['It is 10:40 at a made-up clinic. Nobody can save an appointment. You are logged in to the pretend database server. Find the cause, fix only that, and stop it from coming back.', 'কাল্পনিক clinic-এ সকাল ১০:৪০। কেউ appointment save করতে পারছেন না। আপনি অনুশীলনের database server-এ login করেছেন। কারণ খুঁজুন, শুধু সেটিই ঠিক করুন, আর যেন আবার না হয় সেই ব্যবস্থা করুন।'],
            learn: ['A session that changed a row and never said COMMIT keeps its lock. Everyone who needs that row waits, and others wait behind them. This lab has four special commands: disk, sessions, terminate PID, and set NAME VALUE.', 'কোনো session সারি বদলে COMMIT না দিলে lock ধরে রাখে। যাঁর ওই সারি লাগে তিনি অপেক্ষা করেন, তাঁর পেছনে আরও অনেকে। এই ল্যাবে চারটি বিশেষ command আছে: disk, sessions, terminate PID ও set NAME VALUE।'],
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
                { text: ['Rule out the easy cause: check the disk', 'সহজ কারণটি আগে বাদ দিন: disk দেখুন'], hint: ['Read notes/checklist.txt, then type: disk', 'notes/checklist.txt পড়ুন, তারপর লিখুন: disk'], check: c => /^disk\b/.test(c.cmd) && /190G/.test(c.out) },
                { text: ['Find the session that everyone is waiting for in the end, and submit its PID', 'শেষ পর্যন্ত সবাই যে session-এর অপেক্ষায়, তার PID submit করুন'], hint: ['Follow WAITS_FOR up the line: 4209 waits for 4202, which waits for …', 'WAITS_FOR ধরে সামনে যান: 4209 অপেক্ষা করছে 4202-র, সেটি আবার …'], check: c => c.answer === '4177' },
                { text: ['End that session and no other', 'শুধু সেই session-টি শেষ করুন, আর কোনোটি নয়'], hint: ['In real life, call the person first if you can. Then: terminate PID', 'বাস্তবে পারলে আগে মানুষটিকে ফোন করুন। তারপর: terminate PID'], check: c => c.state.ended.length === 1 && c.state.ended[0] === 4177 },
                { text: ['Confirm that nobody is waiting any more', 'আর কেউ অপেক্ষায় নেই, নিশ্চিত করুন'], hint: ['Look at the sessions again.', 'Session-গুলো আবার দেখুন।'], check: c => /^sessions\b/.test(c.cmd) && c.state.ended.includes(4177) && !/waiting for lock/.test(c.out) },
                { text: ['Stop it from happening again: end sessions that sit idle in a transaction for more than 5 minutes', 'আবার যেন না হয়: ৫ মিনিটের বেশি transaction খুলে বসে থাকা session নিজে থেকে শেষ হোক'], hint: ['Look in /etc/db/db.conf for the setting with “idle” in its name, then: set THAT_NAME 5min', '/etc/db/db.conf-এ “idle” লেখা setting-টি খুঁজুন, তারপর: set সেই_নাম 5min'], check: c => /^idle_in_transaction_session_timeout = (5min|300s|300000|300000ms)$/m.test(c.read('/etc/db/db.conf')) }],
            solution: ['disk', 'sessions', 'submit 4177', 'terminate 4177', 'sessions', 'grep idle /etc/db/db.conf', 'set idle_in_transaction_session_timeout 5min'],
            after: ['Ending 4201 or restarting the server would have hurt people without curing the cause. In real PostgreSQL you would use pg_stat_activity, pg_blocking_pids and pg_terminate_backend. The timeout setting has the same name there.', '4201 শেষ করলে বা server restart দিলে মানুষের ক্ষতি হতো, কারণ দূর হতো না। আসল PostgreSQL-এ ব্যবহার করবেন pg_stat_activity, pg_blocking_pids ও pg_terminate_backend। Timeout-এর setting-টির নাম সেখানেও একই।'] },
        { id: 'deadlock', type: 'code', minutes: 40, title: ['Find the deadlock before the users do', 'ব্যবহারকারীর আগে deadlock খুঁজুন'],
 goal: ['Two clerks in a made-up shop wait for each other for ever. Write the detector that a database runs, and choose which transaction to cancel.', 'কাল্পনিক দোকানের দুই কর্মী চিরকাল একে অন্যের অপেক্ষায়। Database যে detector চালায় সেটি লিখুন, কোন transaction বাতিল হবে ঠিক করুন।'],
 learn: ['Each transaction holds locks and may wait for one. Draw an arrow from the waiter to the holder. A circle of arrows is a deadlock. Cancel the youngest member of the circle, the one that started last.', 'প্রতিটি transaction কিছু lock ধরে রাখে, একটির অপেক্ষা করতে পারে। অপেক্ষাকারী থেকে ধারকের দিকে তীর আঁকুন। তীরের বৃত্ত মানে deadlock। বৃত্তের সবচেয়ে নতুনটি, যে শেষে শুরু করেছে, বাতিল করুন।'],
 after: ['The best cure is prevention: always lock rows in the same order, and keep transactions short. Then the circle cannot form.', 'সবচেয়ে ভালো চিকিৎসা প্রতিরোধ: সব সময় একই ক্রমে সারি lock করুন, transaction ছোট রাখুন। তাহলে বৃত্ত তৈরিই হয় না।'],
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
 { args: [[{ id: 'A', started: 1, holds: ['rice'], waitsFor: 'oil' }, { id: 'B', started: 2, holds: ['oil'], waitsFor: 'rice' }]], want: { circle: ['A', 'B'], cancel: 'B', blocked: 2 }, label: ['The classic: two rows in opposite order', 'পরিচিত ঘটনা: উল্টো ক্রমে দুটি সারি'] },
 { args: [[{ id: 'A', started: 1, holds: ['rice'], waitsFor: null }, { id: 'B', started: 2, holds: ['oil'], waitsFor: 'rice' }, { id: 'C', started: 3, holds: [], waitsFor: 'oil' }]], want: { circle: [], cancel: null, blocked: 2 }, label: ['A queue is slow, but it is no deadlock', 'লাইন ধীর, কিন্তু deadlock নয়'] },
 { args: [[{ id: 'D', started: 0, holds: [], waitsFor: 'r1' }, { id: 'A', started: 5, holds: ['r1'], waitsFor: 'r2' }, { id: 'B', started: 9, holds: ['r2'], waitsFor: 'r3' }, { id: 'C', started: 7, holds: ['r3'], waitsFor: 'r1' }]], want: { circle: ['A', 'B', 'C'], cancel: 'B', blocked: 4 }, label: ['D waits outside a circle of three and must not be cancelled', 'D তিনজনের বৃত্তের বাইরে, তাকে বাতিল করা যাবে না'] },
 { args: [[{ id: 'A', started: 1, holds: [], waitsFor: 'free' }]], want: { circle: [], cancel: null, blocked: 0 }, label: ['Nobody holds that row', 'ওই সারি কেউ ধরে নেই'] }] },
        { id: 'role-engine', type: 'code', minutes: 45, title: ['Who can read the salaries?', 'কে বেতন দেখতে পারে?'],
 goal: ['A made-up office gave rights through roles inside roles. Now a trainee can read salaries and nobody knows why. Write the check that finds the answer and the route.', 'কাল্পনিক অফিস role-এর ভেতরে role দিয়ে অধিকার দিয়েছে। এখন একজন শিক্ষানবিশ বেতন দেখতে পারেন, কেন কেউ জানে না। উত্তর ও পথ খুঁজে দেয় এমন যাচাই লিখুন।'],
 learn: ['A user has the rights of every role it belongs to, and those roles may belong to other roles. In this practice system a deny on any of them beats every allow. No rule at all means no.', 'ব্যবহারকারী যেসব role-এ আছে তার সব অধিকার পায়, সেই role আবার অন্য role-এ থাকতে পারে। এই অনুশীলনের system-এ যেকোনো একটিতে deny থাকলে তা সব allow-কে হারায়। কোনো নিয়ম না থাকলে উত্তর না।'],
 after: ['PostgreSQL has no deny: there you must remove the grant itself. Many cloud systems do have deny, and it wins. Always read the rules of the system in front of you.', 'PostgreSQL-এ deny নেই, সেখানে grant-টাই সরাতে হয়। অনেক cloud system-এ deny আছে এবং সেটিই জেতে। সামনের system-এর নিয়ম সব সময় পড়ুন।'],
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
 { args: ['mitu', 'read', 'salary', { mitu: ['intern'], intern: ['staff'], staff: [] }, [{ who: 'staff', action: 'read', table: '*', effect: 'allow' }]], want: { allowed: true, via: ['mitu', 'intern', 'staff'] }, label: ['The mystery: staff may read every table', 'রহস্য: staff সব টেবিল পড়তে পারে'] },
 { args: ['mitu', 'write', 'salary', { mitu: ['intern'], intern: ['staff'], staff: [] }, [{ who: 'staff', action: 'read', table: '*', effect: 'allow' }]], want: { allowed: false, via: [] }, label: ['Reading is not writing', 'পড়া মানে লেখা নয়'] },
 { args: ['mitu', 'read', 'salary', { mitu: ['staff', 'intern'] }, [{ who: 'staff', action: 'all', table: 'salary', effect: 'allow' }, { who: 'intern', action: 'read', table: 'salary', effect: 'deny' }]], want: { allowed: false, via: ['mitu', 'intern'] }, label: ['One deny beats the allow', 'একটি deny allow-কে হারায়'] },
 { args: ['asif', 'read', 'visits', { asif: ['a', 'b'], a: ['c'], b: ['nurse'], c: ['nurse'], nurse: ['a'] }, [{ who: 'nurse', action: 'read', table: 'visits', effect: 'allow' }]], want: { allowed: true, via: ['asif', 'b', 'nurse'] }, label: ['Two routes and a loop: give the shortest', 'দুটি পথ ও একটি loop: ছোটটি দিন'] }] },
        { id: 'shard-ring', type: 'code', minutes: 50, title: ['Add a server without moving everything', 'সবকিছু না সরিয়ে server যোগ করুন'],
 goal: ['A made-up school system outgrew three servers and needs a fourth. With the simple rule “id modulo servers” most rows must move. Compare it with a ring.', 'কাল্পনিক স্কুল system-এ তিনটি server আর যথেষ্ট নয়, চতুর্থটি লাগবে। সহজ নিয়ম “id modulo server” দিয়ে বেশির ভাগ সারি সরাতে হয়। একটি ring-এর সঙ্গে তুলনা করুন।'],
 learn: ['Put servers at fixed places on a circle of 360 points. A row goes to place (id × 137) mod 360 and belongs to the first server at that place or after it, going round. A new server takes rows only from its next neighbour.', '৩৬০ বিন্দুর বৃত্তে server-গুলো নির্দিষ্ট জায়গায় বসান। সারি যায় (id × 137) mod 360 জায়গায়, আর সেখান থেকে ঘুরে প্রথম যে server পড়ে তার কাছে থাকে। নতুন server শুধু পরের প্রতিবেশী থেকে সারি নেয়।'],
 after: ['This is consistent hashing. Real systems give every server many places on the ring, so the load is more even.', 'এটাই consistent hashing। আসল system প্রতিটি server-কে ring-এ অনেক জায়গা দেয়, যাতে চাপ সমান হয়।'],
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
 { args: [[1, 2, 3], {s1: 100, s2: 220, s3: 340}, {s1: 100, s2: 220, s3: 340}], want: {ring: {s1: 1, s2: 1, s3: 1}, movedRing: 0, movedModulo: 0}, label: ['Nothing changes, nothing moves', 'কিছু না বদলালে কিছু সরে না'] },
 { args: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], {s1: 100, s2: 220, s3: 340}, {s1: 100, s2: 220, s3: 340, s4: 160}], want: {ring: {s1: 3, s2: 2, s3: 4, s4: 3}, movedRing: 3, movedModulo: 9}, label: ['Twelve rows, a fourth server', 'বারোটি সারি, চতুর্থ server'] },
 { args: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36], {s1: 100, s2: 220, s3: 340}, {s1: 100, s2: 220, s3: 340, s4: 160}], want: {ring: {s1: 11, s2: 6, s3: 12, s4: 7}, movedRing: 7, movedModulo: 27}, label: ['Thirty-six rows: compare the two numbers', 'ছত্রিশটি সারি: সংখ্যা দুটি তুলনা করুন'] },
 { args: [[1, 8, 13, 21], {s1: 100, s2: 220, s3: 340}, {s1: 100, s3: 340}], want: {ring: {s1: 3, s3: 1}, movedRing: 1, movedModulo: 2}, label: ['A server dies: only its rows move', 'একটি server মারা গেলে শুধু তার সারি সরে'] }] }
    ]
});
