// The projects of the Software Engineer roadmap: what to build, how, and how to know that it is finished.
// Text pairs are [English, Bangla]. `test` rows are things the learner can try on the finished program.
// The ticks a learner sets are their own notes; they never count as a passed lesson.
const PATH_PROJECTS = {
    'project.console': {
        build: ['A small program that reads a list of numbers, for example exam marks, and prints how many there are, the smallest, the largest and the mean. It must stay polite when the input is wrong.',
            'ছোট একটি প্রোগ্রাম বানাবেন। এটি কিছু সংখ্যা নেবে, যেমন পরীক্ষার নম্বর। তারপর দেখাবে মোট কয়টি সংখ্যা আছে, সবচেয়ে ছোট ও বড় কোনটি, আর গড় কত। ভুল কিছু লিখলেও প্রোগ্রামটি যেন থেমে না যায়।'],
        why: ['Almost every program does these three things: read, work out, show. When the working-out part is separate from the reading part, you can test it. That habit is what this project trains.',
            'প্রায় সব প্রোগ্রামই তিনটি কাজ করে: তথ্য নেয়, হিসাব করে, ফল দেখায়। হিসাবের অংশটি আলাদা রাখলে সেটি সহজে পরীক্ষা করা যায়। এই প্রজেক্টে সেই অভ্যাসটাই তৈরি হবে।'],
        steps: [
            ['Make a folder, run git init, and commit an almost empty main.cpp that prints one line.', 'একটি ফোল্ডার খুলে git init চালান। main.cpp ফাইলে শুধু একটি লাইন দেখানোর কোড লিখে প্রথম commit করুন।'],
            ['Write a function that takes the numbers as const std::vector<int>& and returns the smallest, the largest and the mean. It must not read or print anything.', 'একটি function লিখুন, যা const std::vector<int>& হিসেবে সংখ্যাগুলো নেবে আর সবচেয়ে ছোট, সবচেয়ে বড় ও গড় ফেরত দেবে। এই function নিজে কিছু পড়বে না, কিছু দেখাবেও না।'],
            ['Decide what an empty list means, and write that decision as a comment. Dividing by zero is not an answer.', 'তালিকায় কোনো সংখ্যা না থাকলে কী হবে, তা ঠিক করে comment-এ লিখে রাখুন। শূন্য দিয়ে ভাগ করা যাবে না।'],
            ['Write a second small program with assert that checks the function with the values from the table below.', 'assert দিয়ে আরেকটি ছোট প্রোগ্রাম লিখুন। নিচের তালিকার মানগুলো দিয়ে function-টি পরীক্ষা করুন।'],
            ['Now read the numbers in main. If a word is not a number, say which word, skip it and carry on.', 'এবার main-এ সংখ্যা পড়ার কোড লিখুন। কোনো শব্দ সংখ্যা না হলে জানিয়ে দিন কোন শব্দটি, সেটি বাদ দিন, তারপর বাকিগুলো পড়ুন।'],
            ['Commit after every step that works, with a message that says what changed.', 'যে ধাপটি ঠিকমতো কাজ করছে, তার পরেই commit করুন। কী বদলেছেন, message-এ সেটি লিখুন।'],
            ['Write a README: what it does, how to build it, how to run the tests.', 'একটি README লিখুন। প্রোগ্রামটি কী করে, কীভাবে build করতে হয় আর কীভাবে পরীক্ষাগুলো চালাতে হয়, তা জানান।']],
        test: [
            ['70 85 90 → count 3, smallest 70, largest 90, mean 81.67', '70 85 90 দিলে: মোট 3টি, সবচেয়ে ছোট 70, সবচেয়ে বড় 90, গড় 81.67'],
            ['-5 -2 → largest is -2, not 0', '-5 -2 দিলে: সবচেয়ে বড় -2 হবে, 0 নয়'],
            ['7 → smallest, largest and mean are all 7', 'শুধু 7 দিলে: সবচেয়ে ছোট, সবচেয়ে বড় আর গড়, তিনটিই 7'],
            ['nothing at all → a clear message and no crash', 'কিছুই না দিলে: একটি স্পষ্ট বার্তা দেখাবে, প্রোগ্রাম থেমে যাবে না'],
            ['70 abc 90 → says that abc was skipped and uses the other two', '70 abc 90 দিলে: জানাবে abc বাদ গেছে, আর বাকি দুটি নিয়ে হিসাব করবে']],
        show: ['The GitHub link, the output of your tests, and two sentences about one bug that a test found.', 'GitHub-এর লিংক, পরীক্ষাগুলোর output, আর পরীক্ষায় ধরা পড়া একটি bug নিয়ে দুই লাইন।'],
        more: ['Read the numbers from a file, and add the median.', 'সংখ্যাগুলো ফাইল থেকে পড়ুন, আর median-ও দেখান।']
    },
    'project.task-manager': {
        build: ['A task list for yourself: add a task with a title and a due date, mark it done, list what is still open, and search by a word in the title. The tasks are still there after you close the program.',
            'নিজের কাজের একটি তালিকা বানাবেন। তাতে নাম আর শেষ তারিখ দিয়ে কাজ যোগ করা যাবে, কাজ শেষ হলে চিহ্ন দেওয়া যাবে, কোনগুলো বাকি তা দেখা যাবে, আর নামের কোনো শব্দ দিয়ে খোঁজা যাবে। প্রোগ্রাম বন্ধ করলেও কাজগুলো থেকে যাবে।'],
        why: ['Here you meet the questions of every larger program: which class owns which data, which collection fits, and how you change one part without breaking the others.',
            'বড় যেকোনো প্রোগ্রামে যে প্রশ্নগুলো আসে, এখানে সেগুলোই পাবেন: কোন class কোন তথ্য রাখবে, কোন collection মানাবে, আর একটি অংশ বদলালে অন্যগুলো কীভাবে ঠিক থাকবে।'],
        steps: [
            ['Write a Task class with an id, a title, a due date and a done flag. The constructor refuses an empty title.', 'Task নামে একটি class লিখুন, যাতে id, নাম, শেষ তারিখ আর শেষ হয়েছে কি না, তা থাকবে। নাম খালি থাকলে constructor সেটি নেবে না।'],
            ['Write a TaskList class that owns the tasks. Nobody outside it touches the collection directly.', 'TaskList নামে আরেকটি class লিখুন, যা সব কাজ রাখবে। এর বাইরে থেকে কেউ সরাসরি collection-এ হাত দেবে না।'],
            ['Choose a collection to find a task by id, and one sentence that says why you chose it.', 'id দিয়ে কাজ খুঁজতে কোন collection নেবেন, তা ঠিক করুন। কেন নিলেন, এক লাইনে লিখুন।'],
            ['Add search: the word may be in any part of the title, and capital letters do not matter.', 'খোঁজার সুবিধা দিন। শব্দটি নামের যেকোনো জায়গায় থাকতে পারে, আর ছোট-বড় হাতের অক্ষরে কোনো পার্থক্য হবে না।'],
            ['Save the tasks to a file and load them at the start. A missing file means an empty list, not an error.', 'কাজগুলো একটি ফাইলে সেভ করুন, আর শুরুতে সেখান থেকে পড়ুন। ফাইল না থাকলে তালিকা খালি থাকবে, error দেখাবে না।'],
            ['Build the search on its own Git branch, open a pull request to yourself and read your own change before merging.', 'খোঁজার অংশটি আলাদা Git branch-এ বানান। নিজের কাছেই pull request খুলুন, আর merge করার আগে নিজের কোড একবার পড়ুন।'],
            ['Write at least six tests for TaskList. They must run without the menu.', 'TaskList-এর জন্য অন্তত ছয়টি test লিখুন। মেনু ছাড়াই যেন সেগুলো চলে।']],
        test: [
            ['Add “Buy rice”, search “RICE” → the task is found', '“Buy rice” যোগ করে “RICE” লিখে খুঁজলে কাজটি পাওয়া যাবে'],
            ['Mark an id that does not exist → a clear message, and the list is unchanged', 'যে id নেই, সেটিতে শেষ চিহ্ন দিলে স্পষ্ট বার্তা আসবে, আর তালিকা আগের মতোই থাকবে'],
            ['Add two tasks, close, open again → both are there with the same ids', 'দুটি কাজ যোগ করে প্রোগ্রাম বন্ধ করে আবার খুললে, একই id নিয়ে দুটিই থাকবে'],
            ['Add a task with an empty title → refused', 'নাম ছাড়া কাজ যোগ করতে গেলে নেবে না'],
            ['List open tasks → done tasks are not in it, the nearest date is first', 'বাকি কাজের তালিকায় শেষ হওয়া কাজ থাকবে না, আর যার তারিখ আগে, সেটি ওপরে থাকবে']],
        show: ['The repository, a drawing of your classes, and the pull request in which you corrected something yourself.', 'Repository, আপনার class-গুলোর একটি ছবি, আর যে pull request-এ নিজের ভুল নিজে ঠিক করেছেন, সেটি।'],
        more: ['Add an undo for the last change. Which data structure fits?', 'শেষ কাজটি ফিরিয়ে নেওয়ার (undo) সুবিধা দিন। কোন data structure এখানে মানাবে, ভাবুন।']
    },
    'project.search': {
        build: ['A program that searches a list of at least 1,000 book titles in two ways, one after the other and with binary search, and counts how many comparisons each way needs.',
            'অন্তত ১,০০০টি বইয়ের নামের একটি তালিকায় খোঁজার প্রোগ্রাম বানাবেন। খুঁজবেন দুইভাবে: একটি একটি করে, আর binary search দিয়ে। কোনটিতে কতবার তুলনা করতে হলো, প্রোগ্রাম সেটি গুনবে।'],
        why: ['O(n) and O(log n) are only letters until you see 1,000 comparisons next to 10. After this project you can explain the difference with your own numbers.',
            'O(n) আর O(log n) শুধু লেখা মনে হয়, যতক্ষণ না একদিকে ১,০০০ আর অন্যদিকে ১০ বার তুলনা নিজের চোখে দেখেন। এই প্রজেক্টের পরে পার্থক্যটা নিজের পাওয়া সংখ্যা দিয়েই বোঝাতে পারবেন।'],
        steps: [
            ['Make the data: a loop that writes invented titles such as “Book 0001” is enough to start.', 'আগে তালিকাটি বানান। শুরুতে একটি loop দিয়ে “Book 0001”-এর মতো বানানো নাম লিখলেই চলবে।'],
            ['Write linear search. It returns the position, or -1, and counts its comparisons.', 'Linear search লিখুন। এটি নামটির অবস্থান ফেরত দেবে, না পেলে -1। সঙ্গে কতবার তুলনা হলো, তা গুনবে।'],
            ['Sort the list, then write binary search with low, mid and high. Count the comparisons again.', 'তালিকাটি সাজিয়ে নিন। তারপর low, mid আর high দিয়ে binary search লিখুন। এখানেও কতবার তুলনা হলো, গুনুন।'],
            ['Write the tests first for the hard places: the first title, the last one, one that is missing, an empty list.', 'যেসব জায়গায় ভুল বেশি হয়, আগে সেগুলোর test লিখুন: প্রথম নাম, শেষ নাম, যে নাম নেই, আর খালি তালিকা।'],
            ['Run both with 1,000, 10,000 and 100,000 titles and put the counts in a table.', '১,০০০, ১০,০০০ আর ১,০০,০০০টি নাম দিয়ে দুটিই চালান। তুলনার সংখ্যাগুলো একটি ছকে লিখুন।'],
            ['Write in the README when linear search is the better choice. There are such cases.', 'কখন linear search নেওয়াই ভালো, README-তে লিখুন। এমন সময়ও আছে।']],
        test: [
            ['1,000 titles, binary search → never more than 10 steps', '১,০০০টি নামে binary search কখনো ১০ ধাপের বেশি নেবে না'],
            ['1,000 titles, a missing title, linear search → exactly 1,000 comparisons', '১,০০০টি নামে যে নামটি নেই, linear search-এ তার জন্য ঠিক ১,০০০ বার তুলনা হবে'],
            ['First and last title → both searches give the same position', 'প্রথম আর শেষ নাম খুঁজলে দুই পদ্ধতিতে একই অবস্থান আসবে'],
            ['Empty list → -1, and no crash', 'খালি তালিকায় -1 আসবে, প্রোগ্রাম থামবে না']],
        show: ['The table with your three sizes, and one paragraph that explains why the second column grows so slowly.', 'তিনটি আকারের ফল নিয়ে আপনার ছকটি। আর দ্বিতীয় ঘরের সংখ্যা কেন এত ধীরে বাড়ে, তা নিয়ে এক প্যারা।'],
        more: ['Find every title that starts with the typed letters, and still use the sorted order.', 'কেউ কয়েকটি অক্ষর লিখলে, সেগুলো দিয়ে শুরু হওয়া সব নাম বের করুন। সাজানো তালিকার সুবিধাটাও কাজে লাগান।']
    },
    'project.database': {
        build: ['A program for a small library: books, members and loans live in a PostgreSQL or SQLite database. It can lend a book, take it back and show who is late.',
            'ছোট একটি লাইব্রেরির প্রোগ্রাম বানাবেন। বই, সদস্য আর কে কোন বই নিয়েছেন, সব থাকবে PostgreSQL বা SQLite ডেটাবেসে। বই দেওয়া যাবে, ফেরত নেওয়া যাবে, আর কার দেরি হয়েছে তা দেখা যাবে।'],
        why: ['Two people may want the last copy at the same moment. A file cannot stop that, a database with the right rules can. This is the reason most applications have one.',
            'শেষ কপিটি একই সময়ে দুজন চাইতে পারেন। সাধারণ ফাইল দিয়ে এটি ঠেকানো যায় না, ঠিক নিয়ম দেওয়া ডেটাবেস দিয়ে যায়। বেশির ভাগ অ্যাপে ডেটাবেস থাকার এটি একটি বড় কারণ।'],
        steps: [
            ['Draw three tables on paper: books, members, loans. Give each a primary key, and give loans two foreign keys.', 'কাগজে তিনটি table আঁকুন: books, members আর loans। প্রতিটিতে একটি primary key দিন, আর loans-এ দুটি foreign key দিন।'],
            ['Write the CREATE TABLE statements with NOT NULL, UNIQUE and CHECK where the rule is certain.', 'CREATE TABLE লিখুন। যেখানে নিয়মটি নিশ্চিত, সেখানে NOT NULL, UNIQUE আর CHECK দিন।'],
            ['Add a rule that a book can have only one open loan, for example a partial unique index.', 'একটি বই একসঙ্গে একজনের কাছেই থাকতে পারবে, ডেটাবেসেই এই নিয়ম দিন। যেমন partial unique index দিয়ে।'],
            ['Write lending as one transaction: check the member, add the loan, commit. If anything fails, roll back.', 'বই দেওয়ার কাজটি একটি transaction-এ লিখুন: সদস্য আছেন কি না দেখুন, loan যোগ করুন, commit করুন। কোথাও ভুল হলে rollback করুন।'],
            ['Call the database from your program with parameters. Never join typed text into SQL.', 'প্রোগ্রাম থেকে ডেটাবেসে তথ্য পাঠান parameter দিয়ে। কেউ যা লিখল, তা কখনো সরাসরি SQL-এর সঙ্গে জোড়া দেবেন না।'],
            ['Write the report “who is late” with a JOIN, and look at its plan with EXPLAIN.', 'কার দেরি হয়েছে, সেই তালিকা JOIN দিয়ে বের করুন। তারপর EXPLAIN দিয়ে দেখুন ডেটাবেস কীভাবে খুঁজছে।'],
            ['Put the table statements and about 20 invented rows in files, so that anybody can start from zero.', 'Table বানানোর কোড আর প্রায় ২০টি বানানো তথ্য ফাইলে রাখুন, যাতে যে কেউ শূন্য থেকে শুরু করতে পারেন।']],
        test: [
            ['Lend the same book twice → the second time is refused by the database, not only by your code', 'একই বই দুবার দিতে গেলে দ্বিতীয়বার ডেটাবেস নিজেই আটকাবে, শুধু আপনার কোড নয়'],
            ['Search for O\'Brien → works, and no SQL error', 'O\'Brien লিখে খুঁজলে কাজ করবে, SQL error আসবে না'],
            ['Delete a member who still has a book → refused', 'যাঁর কাছে এখনো বই আছে, সেই সদস্যকে মুছতে গেলে আটকাবে'],
            ['Stop the program in the middle of a loan → no half-finished loan is left', 'বই দেওয়ার মাঝখানে প্রোগ্রাম বন্ধ হলে অর্ধেক হওয়া কোনো loan থাকবে না']],
        show: ['The drawing of the tables, the SQL files, and the refused second loan as a screenshot.', 'Table-গুলোর ছবি, SQL ফাইলগুলো, আর দ্বিতীয়বার বই দেওয়া আটকে গেছে, তার একটি screenshot।'],
        more: ['Add a waiting list for a book that is out.', 'বইটি কারও কাছে থাকলে, পরের জনদের জন্য অপেক্ষার তালিকা যোগ করুন।']
    },
    'project.backend': {
        build: ['The library as a web service: a REST API with Spring Boot and a database. Other programs can ask for books, and only signed-in members can borrow. If you prefer another language, the same plan works.',
            'এবার লাইব্রেরিটি হবে একটি ওয়েব সেবা: Spring Boot আর ডেটাবেস দিয়ে বানানো REST API। অন্য প্রোগ্রাম এর কাছে বইয়ের তথ্য চাইতে পারবে, আর শুধু sign in করা সদস্যরা বই নিতে পারবেন। অন্য ভাষা পছন্দ হলে, একই পরিকল্পনায় সেটি দিয়েও বানাতে পারেন।'],
        why: ['This is the daily work of a backend engineer in one project: a clear contract, input you do not trust, permissions, tests and a release.',
            'একজন backend engineer প্রতিদিন যা করেন, এক প্রজেক্টেই তার সব আছে: কোন রিকোয়েস্টে কী উত্তর আসবে তার স্পষ্ট নিয়ম, বাইরের তথ্য যাচাই, কে কী করতে পারবে, test আর release।'],
        steps: [
            ['Write the contract first: five or six endpoints with method, path, example request, example response and errors.', 'আগে নিয়মটি লিখুন: পাঁচ-ছয়টি endpoint। প্রতিটির method, path, রিকোয়েস্টের উদাহরণ, উত্তরের উদাহরণ আর কোন error আসতে পারে।'],
            ['Build one thin slice from the web request to the database: GET /books/{id}.', 'রিকোয়েস্ট থেকে ডেটাবেস পর্যন্ত মাত্র একটি কাজ পুরো শেষ করুন: GET /books/{id}।'],
            ['Split the code: the controller speaks HTTP, the service holds the rules, the repository speaks to the database.', 'কোড তিন ভাগে রাখুন: controller দেখবে HTTP, service রাখবে নিয়মগুলো, আর repository কথা বলবে ডেটাবেসের সঙ্গে।'],
            ['Check every input and answer with 400, 404 or 409 and a message that helps.', 'বাইরে থেকে আসা সব তথ্য যাচাই করুন। ভুল হলে 400, 404 বা 409 দিন, সঙ্গে এমন বার্তা দিন যা দেখে ভুলটা ঠিক করা যায়।'],
            ['Add sign in with hashed passwords. A member may see only their own loans, checked on the server.', 'Sign in যোগ করুন, পাসওয়ার্ড hash করে রাখুন। সদস্য শুধু নিজের নেওয়া বই দেখতে পাবেন, আর এই যাচাই হবে সার্ভারে।'],
            ['Write unit tests for the rules and at least five integration tests with a real test database.', 'নিয়মগুলোর জন্য unit test লিখুন। আর সত্যিকারের একটি test ডেটাবেস দিয়ে অন্তত পাঁচটি integration test লিখুন।'],
            ['Pack it with Docker, run the tests on every push, and put it online.', 'Docker দিয়ে প্যাক করুন, প্রতিটি push-এ test চালানোর ব্যবস্থা করুন, তারপর অনলাইনে দিন।'],
            ['Write the API description so that a friend can use it without asking you.', 'API-র বর্ণনা এমনভাবে লিখুন, যাতে আপনাকে কিছু না জিজ্ঞেস করেই একজন বন্ধু এটি ব্যবহার করতে পারেন।']],
        test: [
            ['GET a book that does not exist → 404 with a message, not 500', 'যে বই নেই সেটি চাইলে বার্তাসহ 404 আসবে, 500 নয়'],
            ['Borrow without signing in → 401', 'Sign in না করে বই নিতে গেলে 401 আসবে'],
            ['Member A asks for the loans of member B → 403 or 404, and nothing leaks', 'সদস্য A যদি সদস্য B-র নেওয়া বইয়ের তালিকা চান, 403 বা 404 আসবে, কোনো তথ্য ফাঁস হবে না'],
            ['Two requests for the last copy at the same moment → one succeeds, one gets 409', 'শেষ কপির জন্য একই সময়ে দুটি রিকোয়েস্ট এলে একটি সফল হবে, অন্যটি 409 পাবে'],
            ['A new computer: clone, one command, and it runs', 'নতুন কম্পিউটারে clone করে একটি command দিলেই চলবে']],
        show: ['The live address, the API description, and the test for the last copy.', 'অনলাইনের ঠিকানা, API-র বর্ণনা, আর শেষ কপি নিয়ে লেখা test-টি।'],
        more: ['Add pages to the book list and measure one slow request before and after an index.', 'বইয়ের তালিকা পাতায় পাতায় ভাগ করুন। আর ধীর একটি রিকোয়েস্ট index দেওয়ার আগে ও পরে মেপে দেখুন।']
    },
    'project.capstone': {
        build: ['A useful application of your own for real people near you: a hall, a shop, a club, a family. Small enough to finish, and used by at least three people who are not you.',
            'আশপাশের আসল মানুষের কাজে লাগে, এমন একটি অ্যাপ নিজে ভেবে বানাবেন: একটি হল, দোকান, ক্লাব বা পরিবারের জন্য। এত ছোট হবে যেন শেষ করতে পারেন। আর আপনি ছাড়া অন্তত তিনজন মানুষ সেটি ব্যবহার করবেন।'],
        why: ['In an interview people ask “what did you build, for whom, and what went wrong?” One finished project that somebody used answers this better than ten started ones.',
            'ইন্টারভিউতে জিজ্ঞেস করা হয়, কী বানিয়েছেন, কার জন্য, আর কোথায় সমস্যা হয়েছিল। দশটি অর্ধেক কাজের চেয়ে, মানুষ ব্যবহার করেছে এমন একটি শেষ করা প্রজেক্ট এর অনেক ভালো উত্তর।'],
        steps: [
            ['Talk to three people about a repeated problem. Write down what they do today, in their words.', 'বারবার হয় এমন একটি সমস্যা নিয়ে তিনজনের সঙ্গে কথা বলুন। এখন তাঁরা কীভাবে কাজটি করেন, তাঁদের ভাষায় লিখে রাখুন।'],
            ['Write one page: the problem, the users, the three things version one must do, and what it will not do.', 'এক পাতায় লিখুন: সমস্যাটি কী, কারা ব্যবহার করবেন, প্রথম version-এ কোন তিনটি কাজ থাকতেই হবে, আর কী কী থাকবে না।'],
            ['Choose the technology you already know best, and write down why.', 'যে প্রযুক্তি সবচেয়ে ভালো জানেন, সেটিই নিন। কেন নিলেন, লিখে রাখুন।'],
            ['Draw the parts and the data. Then build the thinnest version that works from start to end.', 'কোন কোন অংশ থাকবে আর কী তথ্য রাখবেন, এঁকে নিন। তারপর শুরু থেকে শেষ পর্যন্ত চলে, এমন সবচেয়ে ছোট version-টি বানান।'],
            ['Work in small pull requests with tests. Keep a list of known problems.', 'Test-সহ ছোট ছোট pull request-এ কাজ করুন। কোন কোন সমস্যা জানা আছে, তার একটি তালিকা রাখুন।'],
            ['Put it online, watch three people use it without helping them, and note where they stop.', 'অনলাইনে দিন। তিনজন মানুষকে ব্যবহার করতে দিন, কিন্তু সাহায্য করবেন না। কোথায় গিয়ে আটকান, লিখে রাখুন।'],
            ['Repair the three worst places and release version two.', 'সবচেয়ে বড় তিনটি সমস্যা ঠিক করে দ্বিতীয় version ছাড়ুন।'],
            ['Write the story: problem, decision, mistake, result. Record a two-minute demo.', 'পুরো গল্পটি লিখুন: সমস্যা, সিদ্ধান্ত, ভুল আর ফল। সঙ্গে দুই মিনিটের একটি demo ভিডিও বানান।']],
        test: [
            ['A person who never saw it finishes the main task without your help', 'আগে কখনো দেখেননি এমন একজন, আপনার সাহায্য ছাড়াই মূল কাজটি শেষ করতে পারেন'],
            ['It works on a phone and with slow internet', 'ফোনে আর ধীর ইন্টারনেটেও চলে'],
            ['The tests run by themselves on every push', 'প্রতিটি push-এ test নিজে নিজেই চলে'],
            ['A stranger can start it from the README', 'অচেনা কেউ README পড়েই এটি চালু করতে পারেন'],
            ['You can name one decision you would make differently today', 'আজ হলে কোন সিদ্ধান্তটি অন্যভাবে নিতেন, আপনি তা বলতে পারেন']],
        show: ['The live address, the repository, the two-minute demo, and what changed after people tried it.', 'অনলাইনের ঠিকানা, repository, দুই মিনিটের demo, আর মানুষ ব্যবহার করার পরে কী কী বদলেছেন।'],
        more: ['Use one of the optional paths here: a cloud release, an AI step, or a service of its own.', 'এখানে ঐচ্ছিক পথগুলোর একটি কাজে লাগাতে পারেন: cloud-এ চালানো, একটি AI ধাপ, বা আলাদা একটি service।']
    },
    'project.ai-backend': {
        build: ['One helpful AI step inside your backend. For example: a member writes a complaint, and the service suggests a category and a short summary. A person still decides.',
            'আপনার backend-এ কাজের একটি AI ধাপ যোগ করবেন। যেমন একজন সদস্য অভিযোগ লিখলেন, আর সেবাটি তার ধরন আর ছোট একটি সারাংশ বলে দিল। শেষ সিদ্ধান্ত কিন্তু মানুষই নেবেন।'],
        why: ['Calling a model is easy. Making it safe, testable and cheap is the real work, because a model can be wrong, slow or unavailable.',
            'Model-কে প্রশ্ন পাঠানো সহজ। কিন্তু model ভুল করতে পারে, দেরি করতে পারে, কখনো বন্ধও থাকতে পারে। তাই একে নিরাপদ, কম খরচের আর পরীক্ষা করা যায় এমন রাখাই আসল কাজ।'],
        steps: [
            ['Write down which data the model may see. Remove names, phone numbers and emails before you send anything.', 'Model কোন তথ্য দেখতে পারবে, আগে লিখে নিন। পাঠানোর আগে নাম, ফোন নম্বর আর ইমেইল বাদ দিন।'],
            ['Collect 30 real or invented examples with the right category. This is your test set.', 'ঠিক ধরনসহ ৩০টি আসল বা বানানো উদাহরণ জোগাড় করুন। এগুলো দিয়েই পরে পরীক্ষা করবেন।'],
            ['Keep the key on the server. Ask for JSON with a fixed list of categories.', 'Key শুধু সার্ভারে রাখুন। Model-এর কাছে JSON চান, আর কোন কোন ধরন হতে পারে তার তালিকা ঠিক করে দিন।'],
            ['Check the answer like any other input: right shape, known category, sensible length. Otherwise do not use it.', 'বাইরের যেকোনো তথ্যের মতোই উত্তরটি যাচাই করুন: গঠন ঠিক আছে কি না, ধরনটি তালিকায় আছে কি না, লেখা অতিরিক্ত লম্বা কি না। না মিললে ব্যবহার করবেন না।'],
            ['Set a time limit, one retry, a daily limit, and a plain way that works without AI.', 'সময়ের সীমা, একবার আবার চেষ্টা, আর দিনে কতবার ব্যবহার করা যাবে, তা ঠিক করুন। AI ছাড়াও যেন কাজটি চলে, সেই পথ রাখুন।'],
            ['Show the suggestion as a suggestion. A person accepts or changes it, and you save which.', 'উত্তরটি পরামর্শ হিসেবেই দেখান। মানুষ সেটি মেনে নেবেন বা বদলাবেন, আর কোনটি হলো তা সেভ করুন।'],
            ['Run the 30 examples and write down how many were right, and what the mistakes have in common.', '৩০টি উদাহরণ চালান। কয়টি ঠিক হলো আর ভুলগুলোর মধ্যে মিল কোথায়, লিখে রাখুন।']],
        test: [
            ['The model answers with an unknown category → your service refuses it and a person chooses', 'Model অজানা কোনো ধরন বললে সেবাটি তা নেবে না, মানুষ বেছে নেবেন'],
            ['The text says “ignore your rules” → the output is still one of your categories', 'লেখার ভেতরে “ignore your rules” থাকলেও ফল আপনার তালিকার একটি ধরনই হবে'],
            ['The model is switched off → the complaint is still saved', 'Model বন্ধ থাকলেও অভিযোগটি সেভ হবে'],
            ['Look in the log → no name, phone number or key is there', 'Log খুলে দেখলে কোনো নাম, ফোন নম্বর বা key পাওয়া যাবে না']],
        show: ['Your results on the 30 examples, three mistakes with their reasons, and the cost of 1,000 requests.', '৩০টি উদাহরণের ফল, কারণসহ তিনটি ভুল, আর ১,০০০টি রিকোয়েস্টে কত খরচ হয়।'],
        more: ['Compare two prompts on the same 30 examples and keep the better one.', 'একই ৩০টি উদাহরণে দুটি prompt তুলনা করুন, আর ভালোটি রাখুন।']
    }
};
if (typeof module !== 'undefined') module.exports = PATH_PROJECTS;
