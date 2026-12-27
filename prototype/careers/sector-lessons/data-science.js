// Lessons of the data-science sector. Format: careers/sector-lessons.js.
SectorLessons.add('data-science', {
    ask: [
        { id: 'decision-first', title: ['Start with the decision', 'সিদ্ধান্ত থেকে শুরু করুন'], min: 15,
            idea: [['"Please analyse our sales" is not a question yet. Ask back: what will you do differently when you know the answer? If nothing changes, the analysis is decoration. If the shop will open longer or shorter, you know exactly what to look for.', '“আমাদের বিক্রিটা একটু analyse করে দিন”, এটি এখনো কোনো প্রশ্ন হয়নি। তাই পাল্টা জিজ্ঞেস করুন: উত্তরটা জানলে আপনি কী অন্যভাবে করবেন? কিছুই না বদলালে এই analysis শুধু সাজসজ্জা। আর উত্তর যদি হয় “দোকান বেশি বা কম সময় খোলা রাখব”, তাহলে ঠিক কী খুঁজতে হবে, তা আপনি জেনে গেলেন।'],
                ['There are four kinds of question. What happened? Why? What will happen? What should we do? Each is harder than the one before. Say which one you can answer with the data you have, and do not sell the first as the fourth.', 'প্রশ্ন চার রকমের হয়। কী হয়েছে? কেন হয়েছে? সামনে কী হবে? আমাদের কী করা উচিত? প্রতিটি আগেরটির চেয়ে কঠিন। আপনার হাতে যে ডেটা আছে, তা দিয়ে কোনটির উত্তর দেওয়া যায়, সেটি পরিষ্কার করে বলুন। প্রথমটির উত্তর দিয়ে চতুর্থটির উত্তর বলে চালাবেন না।']],
            example: { code: `Request    "Analyse our sales."
Decision   Keep the shop open until 10 pm or close at 8 pm?
Question   How much profit comes between 8 and 10, minus staff and power?
Data       receipts with time, for 8 weeks; cost per hour
Rule       Stay open if the profit is over 500 taka on most evenings`, note: ['The rule is written before the numbers are known. Then nobody can bend it afterwards.', 'সংখ্যা জানার আগেই নিয়মটি লিখে ফেলা হয়েছে। তাই পরে কেউ আর নিজের সুবিধামতো সেটি বদলাতে পারবেন না।'] },
            mistakes: [['Opening the file before the question is clear.', 'প্রশ্ন পরিষ্কার হওয়ার আগেই ফাইল খোলা।'], ['Answering an interesting question that nobody asked.', 'মজার একটি প্রশ্নের উত্তর দেওয়া, যা আসলে কেউ জানতে চাননি।']],
            task: ['Take three wishes such as "more students". Write decision, question, data and rule for each.', '“আরও ছাত্র চাই”-এর মতো তিনটি চাওয়া নিন। প্রতিটির জন্য লিখুন কোন সিদ্ধান্ত নিতে হবে, প্রশ্নটি কী, কোন ডেটা লাগবে, আর নিয়ম কী হবে।'], link: 'roadmap',
            quiz: [{ q: ['What do you ask first?', 'প্রথমে কী জিজ্ঞেস করবেন?'], right: ['What will you do with the answer?', 'উত্তর দিয়ে কী করবেন?'], wrong: [['Which colour do you like?', 'কোন রং পছন্দ?'], ['How large is the file?', 'ফাইল কত বড়?']], why: ['The decision shows what matters.', 'সিদ্ধান্তই বলে দেয় কোনটি জরুরি।'] },
                { q: ['"Why did sales fall?" is which kind?', '“বিক্রি কমল কেন?” কোন ধরনের প্রশ্ন?'], right: ['Looking for a reason', 'কারণ খোঁজা'], wrong: [['Only describing', 'শুধু বর্ণনা'], ['Predicting', 'ভবিষ্যৎ বলা']], why: ['It is harder than saying that they fell.', '“কমেছে” বলার চেয়ে এটি কঠিন।'] }] },
        { id: 'define-metric', title: ['Define the number in one sentence', 'সংখ্যাটির মানে এক বাক্যে'], min: 20,
            idea: [['"Active users" can mean opened the app, bought something, or logged in once this year. Three teams, three numbers, one quarrel. So write: what is counted, in which time, and what is left out.', '“Active user” মানে হতে পারে যিনি অ্যাপ খুলেছেন, যিনি কিছু কিনেছেন, আবার যিনি এ বছর একবার লগইন করেছেন। তিনটি দল তিনটি সংখ্যা নিয়ে আসবে, আর শুরু হবে ঝগড়া। তাই আগে লিখে নিন: কী গোনা হচ্ছে, কোন সময়ের মধ্যে, আর কাদের বাদ দেওয়া হচ্ছে।'],
                ['Prefer rates to totals: 500 complaints from 1,000 orders is not the same as 500 from 100,000. And take a second number that must not get worse. If you only count quick answers, answers become short and useless.', 'মোট সংখ্যার চেয়ে হার বলা ভালো। ১,০০০ অর্ডারে ৫০০ অভিযোগ আর ১,০০,০০০ অর্ডারে ৫০০ অভিযোগ এক কথা নয়। সঙ্গে আরেকটি সংখ্যা রাখুন, যেটি খারাপ হলে চলবে না। শুধু “কত দ্রুত উত্তর দেওয়া হলো” গুনলে উত্তর হয়ে যাবে ছোট আর অকাজের।']],
            example: { code: `Metric   Weekly active learners
Counts   different people who finished at least one lesson
Time     Monday 00:00 to Sunday 24:00, Dhaka time
Leaves   out our own team and test accounts
Guard    share of lessons passed must not fall

opened the app      4,200
started a lesson    1,900
finished a lesson   1,150   <- our number`, note: ['4,200 looks better on a slide. 1,150 is what the word "learner" promises.', '৪,২০০ সংখ্যাটি slide-এ দেখতে ভালো লাগে। কিন্তু “learner” বলতে আমরা যা বুঝি, তেমন মানুষ আসলে ১,১৫০ জন।'] },
            mistakes: [['Changing the definition and not telling anyone.', 'কাউকে না বলে সংজ্ঞা বদলানো।'], ['Counting days in another time zone.', 'অন্য time zone-এ দিন গোনা।']],
            task: ['Define "late delivery", "good student" and "loyal customer" in the form above.', 'ওপরের নিয়মে “দেরিতে ডেলিভারি”, “ভালো ছাত্র” আর “নিয়মিত গ্রাহক”, এই তিনটির সংজ্ঞা লিখুন।'], link: 'gcert',
            quiz: [{ q: ['A: 30 of 1,000 returned. B: 50 of 5,000. Which is worse?', 'A-তে ১,০০০ অর্ডারের ৩০টি ফেরত এসেছে, B-তে ৫,০০০-এর ৫০টি। কোনটি বেশি খারাপ?'], right: 'A', wrong: ['B', ['Equal', 'সমান']], why: ['3 percent against 1 percent.', '৩ শতাংশ আর ১ শতাংশ।'] },
                { q: ['What is a guard metric for?', 'Guard সংখ্যা কেন?'], right: ['To see if the goal does harm elsewhere', 'এক জায়গায় ভালো করতে গিয়ে অন্য কোথাও ক্ষতি হচ্ছে কি না দেখতে'], wrong: [['To protect the server', 'সার্ভার রক্ষা করতে'], ['To look better', 'ভালো দেখাতে']], why: ['People change what is measured.', 'যা মাপা হয়, মানুষ সেটিই বদলায়।'] }] },
        { id: 'one-row', title: ['One row is one what?', 'এক সারি মানে একটি কী?'], min: 15,
            idea: [['Before any sum say: one row is one order, or one product in an order, or one customer per day. If a customer has three rows and you count rows, you have three customers. A great many wrong totals begin here.', 'কোনো হিসাব করার আগে বলুন, এক সারি মানে কী: একটি অর্ডার, নাকি অর্ডারের একটি পণ্য, নাকি একজন গ্রাহকের একটি দিন? একজন গ্রাহকের তিনটি সারি থাকলে আর আপনি সারি গুনলে, একজন হয়ে যাবেন তিনজন। ভুল যোগফলের বড় একটি অংশের শুরু এখানেই।'],
                ['Check it: is the id unique? COUNT(*) against COUNT(DISTINCT id) tells you in a second. Then look at the smallest and largest date, the number of rows per day and a few rows with your own eyes.', 'সেটি প্রমাণ করেও দেখুন। id কি একবারই এসেছে? COUNT(*) আর COUNT(DISTINCT id) মিলিয়ে দেখলে এক সেকেন্ডেই জানা যায়। এরপর দেখুন সবচেয়ে পুরোনো আর নতুন তারিখ, দিনে কয়টি সারি, আর কয়েকটি সারি নিজের চোখে।']],
            example: { code: `order_id  product  order_total
101       rice             900
101       oil              900
102       salt              60

SUM(order_total) = 1860     wrong, order 101 counted twice
COUNT(*) = 3   COUNT(DISTINCT order_id) = 2

One row is one product in one order. The true total is 960.`, note: ['The column belongs to the order, the row to the product.', 'কলামটি অর্ডারের, সারিটি পণ্যের।'] },
            mistakes: [['Trusting the file name instead of looking.', 'না দেখে ফাইলের নামে বিশ্বাস করা।'], ['Averaging averages of groups of different size.', 'আলাদা মাপের দলের গড়ের আবার গড় করা।']],
            task: ['Download a public table. Write "one row is one ..." and prove it with two counts.', 'সবার জন্য খোলা একটি টেবিল নামান। “এক সারি মানে একটি ...” বাক্যটি পূরণ করুন, তারপর দুটি গণনা দিয়ে প্রমাণ করুন।'], link: 'reliefweb',
            quiz: [{ q: ['COUNT(*) is 900, COUNT(DISTINCT customer) 300. One row is', 'COUNT(*) ৯০০, COUNT(DISTINCT customer) ৩০০। এক সারি মানে কী হতে পারে?'], right: ['not one customer', 'একজন গ্রাহক নয়'], wrong: [['one customer', 'একজন গ্রাহক'], ['always wrong', 'সব সময় ভুল']], why: ['Customers appear about three times.', 'গ্রাহক গড়ে তিনবার এসেছেন।'] },
                { q: ['Class A: 10 people, average 80. Class B: 40 people, average 60. Together?', 'A দলে ১০ জন, গড় ৮০। B দলে ৪০ জন, গড় ৬০। সবাই মিলে গড় কত?'], right: '64', wrong: ['70', '140'], why: ['(800 + 2400) / 50.', '(৮০০ + ২৪০০) / ৫০।'] }] },
        { id: 'who-is-missing', title: ['Who is missing?', 'কে বাদ পড়ল?'], min: 20,
            idea: [['Every data set was made by somebody in some way. An online survey does not reach people without internet. Reviews come from the very happy and the very angry. Data on finished courses says nothing about those who gave up. Ask: who could not appear here at all?', 'প্রতিটি ডেটা কেউ না কেউ কোনো একভাবে জোগাড় করেছেন। অনলাইন জরিপ তাঁদের কাছে পৌঁছায় না, যাঁদের ইন্টারনেট নেই। Review লেখেন মূলত যাঁরা খুব খুশি বা খুব রেগে আছেন। যাঁরা কোর্স শেষ করেছেন তাঁদের ডেটা দেখে মাঝপথে ছেড়ে যাওয়া মানুষদের কথা কিছুই জানা যায় না। তাই জিজ্ঞেস করুন, এই ডেটায় কারা আসতেই পারেননি?'],
                ['In the second world war people looked at the holes in planes that came back and wanted to protect those places. Abraham Wald said: protect the others, for planes hit there did not return. More data of the same kind does not repair such a gap.', 'দ্বিতীয় বিশ্বযুদ্ধে ফিরে আসা বিমানগুলোর গায়ে যেখানে যেখানে গুলির গর্ত ছিল, সবাই সেই জায়গাগুলো শক্ত করতে চেয়েছিলেন। Abraham Wald বললেন, না, অন্য জায়গাগুলো শক্ত করুন। কারণ যেসব বিমানের ওখানে গুলি লেগেছিল, সেগুলো আর ফেরেইনি। একই রকম আরও ডেটা জোগাড় করে এমন ফাঁক পূরণ করা যায় না।']],
            example: { code: `Question   Are people happy with our bus app?
Data       4,100 ratings inside the app, average 4.4

Missing    people without a smartphone
           people who could not log in
           people who deleted it after one day

Better     ask 60 people at three bus stops, morning and evening`, note: ['60 well chosen people can say more than 4,100 that chose themselves.', 'ঠিকমতো বাছাই করা ৬০ জনের কথা অনেক সময় নিজে থেকে আসা ৪,১০০ জনের চেয়ে বেশি জানায়।'] },
            mistakes: [['"We have millions of rows, so it is representative."', '“লাখ লাখ সারি আছে, তাহলে তো সবার কথাই আছে” ভাবা।'], ['Writing "people think" when you asked your friends.', 'শুধু বন্ধুদের জিজ্ঞেস করে “মানুষ মনে করে” লেখা।']],
            task: ['For three data sets write who is missing and in which direction that pushes the result.', 'তিনটি ডেটা সেট নিন। প্রতিটির জন্য লিখুন কারা বাদ পড়েছেন, আর তাতে ফল কোন দিকে সরে যায়।'], link: 'openintro',
            quiz: [{ q: ['A survey sent by e-mail about internet access. The problem?', 'মানুষের ইন্টারনেট আছে কি না জানতে ইমেইলে জরিপ পাঠানো হলো। সমস্যা কোথায়?'], right: ['People without internet cannot answer', 'যাঁদের ইন্টারনেট নেই, তাঁরা উত্তরই দিতে পারবেন না'], wrong: [['E-mail is slow', 'E-mail ধীর'], ['Too few colours', 'রং কম']], why: ['The most important group is invisible.', 'সবচেয়ে জরুরি দলটিই দেখা যায় না।'] },
                { q: ['Does ten times more of the same data help?', 'একই রকম দশ গুণ ডেটা আনলে কি ঠিক হয়?'], right: ['No, the gap stays', 'না, ফাঁক থেকেই যায়'], wrong: [['Yes, always', 'হ্যাঁ, সব সময়'], ['Yes, at night', 'হ্যাঁ, রাতে']], why: ['The way of collecting is the same.', 'জোগাড়ের পথ একই থাকে।'] }] }
    ],
    sql: [
        { id: 'filter-group', title: ['Filter, group, count', 'বাছা, ভাগ করা, গোনা'], min: 25,
            idea: [['Most questions of an office are one pattern: WHERE chooses rows, GROUP BY makes piles, COUNT, SUM and AVG describe each pile, HAVING chooses piles, ORDER BY sorts. The database works in this order and not in the order you write.', 'অফিসের বেশির ভাগ প্রশ্নের ছাঁচ একটাই। WHERE সারি বাছে, GROUP BY সেগুলো ভাগে ভাগে সাজায়, COUNT, SUM আর AVG প্রতিটি ভাগের হিসাব দেয়, HAVING ভাগ বাছে, আর ORDER BY সাজায়। আপনি যে ক্রমে লেখেন সেভাবে নয়, ডেটাবেস কাজ করে ঠিক এই ক্রমে।'],
                ['So WHERE cannot use a sum, because the piles do not exist yet. Read each query aloud: "from the orders of January, per city, the number and total, only cities with over 100, largest first". If you cannot say it, it is not clear yet.', 'তাই WHERE-এর ভেতরে যোগফল ব্যবহার করা যায় না, কারণ তখনও ভাগগুলোই তৈরি হয়নি। প্রতিটি query মুখে বলে দেখুন: “জানুয়ারির অর্ডার থেকে শহর ধরে সংখ্যা আর মোট টাকা, শুধু ১০০-র বেশি অর্ডারের শহর, বড় থেকে ছোট।” মুখে বলতে না পারলে বুঝবেন, ব্যাপারটা আপনার কাছেই এখনো পরিষ্কার নয়।']],
            example: { code: `SELECT city, COUNT(*) AS orders, SUM(total) AS taka
FROM orders
WHERE ordered_at >= '2027-01-01' AND ordered_at < '2027-02-01'
GROUP BY city
HAVING COUNT(*) > 100
ORDER BY taka DESC;

Dhaka        1840   912000
Chattogram    610   355000`, note: ['< the first of February is safer than <= 31 January, which can lose the last day.', '“< ১ ফেব্রুয়ারি” লেখা নিরাপদ। “<= ৩১ জানুয়ারি” লিখলে শেষ দিনের বেশির ভাগ অর্ডার বাদ পড়ে যেতে পারে।'] },
            mistakes: [['WHERE SUM(total) > 1000.', 'WHERE SUM(total) > 1000 লেখা।'], ['A column in SELECT that is neither grouped nor summed.', 'SELECT-এ এমন কলাম রাখা, যা ভাগের অংশও নয়, আবার কোনো যোগফল বা গড়ও নয়।']],
            task: ['Do the exercises up to lesson 10 of SQLBolt. Then write three questions about your own life as queries.', 'SQLBolt-এর ১০ নম্বর পাঠ পর্যন্ত করুন। তারপর নিজের জীবন থেকে তিনটি প্রশ্ন নিয়ে query লিখুন।'], link: 'sqlbolt',
            quiz: [{ q: ['Only cities with more than 100 orders. Where?', 'শুধু ১০০-র বেশি অর্ডারের শহরগুলো চাই। শর্তটি কোথায় লিখবেন?'], right: 'HAVING', wrong: ['WHERE', 'ORDER BY'], why: ['It is a condition on groups.', 'শর্তটি দলের ওপর।'] },
                { q: ['Which runs first?', 'কোনটি আগে চলে?'], right: 'WHERE', wrong: ['SELECT', 'HAVING'], why: ['Rows are chosen before grouping.', 'ভাগের আগে সারি বাছা হয়।'] }] },
        { id: 'joins', title: ['JOIN and the rows that disappear', 'JOIN, আর হারিয়ে যাওয়া সারি'], min: 25,
            idea: [['JOIN connects tables by a shared id. The normal JOIN keeps only rows with a partner. A customer without orders silently disappears. LEFT JOIN keeps everyone on the left and fills with NULL.', 'JOIN দুটি টেবিলকে এক করে তাদের একই id ধরে। সাধারণ JOIN শুধু সেই সারিগুলো রাখে, যার জোড়া দুই দিকেই আছে। তাই যে গ্রাহক কোনো অর্ডার করেননি, তিনি চুপচাপ বাদ পড়ে যান। LEFT JOIN বাঁ দিকের সবাইকে রাখে, আর জোড়া না থাকলে সেখানে NULL বসায়।'],
                ['After each join count the rows. Fewer than before? Someone was lost. More? One row found several partners and your sums are too large. Write down how many you expect before you run it.', 'প্রতিটি join-এর পরে সারি গুনে দেখুন। কমে গেলে বুঝবেন কেউ বাদ পড়েছে। বেড়ে গেলে বুঝবেন এক সারির কয়েকটি জোড়া মিলেছে, তখন যোগফলও বেশি আসবে। তাই চালানোর আগেই লিখে রাখুন কয়টি সারি আশা করছেন।']],
            example: { code: `customer: Rina, Karim, Mita        orders: Rina 500, Rina 200, Karim 90

SELECT c.name, COALESCE(SUM(o.total), 0) AS taka
FROM customer c
LEFT JOIN orders o ON o.customer_id = c.id
GROUP BY c.id, c.name;

Rina   700
Karim   90
Mita     0      <- with JOIN this line would be missing`, note: ['Average per customer: 263 with Mita, 395 without. The question decides which is right.', 'মিতাকে ধরলে গ্রাহকপ্রতি গড় ২৬৩, বাদ দিলে ৩৯৫। কোনটি নেবেন, তা নির্ভর করে প্রশ্নটা কী তার ওপর।'] },
            mistakes: [['A condition on the right table in WHERE after a LEFT JOIN. Put it into ON.', 'LEFT JOIN-এর পরে ডান দিকের টেবিলের শর্ত WHERE-এ লেখা। এটি লিখতে হবে ON-এ।'], ['Joining by name. There are two Rinas.', 'নাম দিয়ে join করা। রিনা দুজন আছেন।']],
            task: ['Find all customers without an order in the last 30 days. Then count the rows before and after the join.', 'গত ৩০ দিনে একটিও অর্ডার করেননি, এমন সব গ্রাহক খুঁজে বের করুন। তারপর join-এর আগে আর পরে সারি গুনে মেলান।'], link: 'sqljoins',
            quiz: [{ q: ['After the join you have more rows than orders. Why?', 'Join করার পরে দেখা গেল অর্ডারের চেয়ে সারি বেশি। কেন?'], right: ['Some rows found several partners', 'কিছু সারি একাধিক জোড়া পেয়েছে'], wrong: [['The database is broken', 'ডেটাবেস নষ্ট'], ['NULL was added', 'NULL যোগ হয়েছে']], why: ['Then sums count twice.', 'তখন যোগফল দুবার গোনে।'] },
                { q: ['Customers who never ordered: which join?', 'কখনো অর্ডার না করা গ্রাহক: কোন join?'], right: ['LEFT JOIN and look for NULL', 'LEFT JOIN করে NULL খোঁজা'], wrong: ['JOIN', ['No join, only LIMIT', 'Join ছাড়া শুধু LIMIT']], why: ['JOIN throws exactly them away.', 'JOIN ঠিক তাঁদেরই বাদ দেয়।'] }] },
        { id: 'window-functions', title: ['Windows: compare with the neighbours', 'Window: পাশের সারির সঙ্গে তুলনা'], min: 30,
            idea: [['GROUP BY folds rows together. A window function leaves all rows and adds a number beside them: rank in the city, running total, last month\'s value. OVER opens the window, PARTITION BY starts anew per group, ORDER BY gives the order.', 'GROUP BY অনেক সারিকে মিলিয়ে একটি বানিয়ে ফেলে। Window function সব সারি যেমন ছিল তেমনই রাখে, শুধু পাশে একটি সংখ্যা জুড়ে দেয়: শহরের মধ্যে কত নম্বর, এ পর্যন্ত মোট কত, গত মাসে কত ছিল। OVER দিয়ে window খোলা হয়, PARTITION BY প্রতিটি ভাগে নতুন করে শুরু করে, আর ORDER BY ক্রম ঠিক করে।'],
                ['Three appear in every interview: the best N per group with ROW_NUMBER, the change to the time before with LAG, and a running total with SUM. Choose from the result in an outer query, because WHERE cannot see the window.', 'ইন্টারভিউতে তিনটি ছাঁচ প্রায় সব সময় আসে। ROW_NUMBER দিয়ে প্রতিটি ভাগের সেরা কয়েকটি বের করা, LAG দিয়ে আগের সময়ের সঙ্গে তফাত দেখা, আর SUM দিয়ে চলমান যোগফল। ফল থেকে বাছাই করতে হলে সেটি বাইরের আরেকটি query-তে করুন, কারণ WHERE window-র ফল দেখতে পায় না।']],
            example: { code: `SELECT month, taka,
       LAG(taka) OVER (ORDER BY month) AS before,
       ROUND(100.0 * (taka - LAG(taka) OVER (ORDER BY month))
             / LAG(taka) OVER (ORDER BY month), 1) AS change
FROM monthly;
Jan  100  NULL  NULL
Feb  120  100   20.0
Mar   90  120  -25.0

SELECT * FROM (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY city ORDER BY taka DESC) AS n
  FROM shops) t
WHERE n <= 3;`, note: ['100.0 and not 100, or whole numbers cut the result in many databases.', '100 না লিখে 100.0 লিখুন। না হলে অনেক ডেটাবেসে দশমিকের অংশটুকু কেটে যায়।'] },
            mistakes: [['Forgetting ORDER BY in LAG.', 'LAG-এ ORDER BY দিতে ভোলা।'], ['ROW_NUMBER with equal values. Use RANK if both should be first.', 'সমান মান থাকলেও ROW_NUMBER নেওয়া। দুজনই যদি প্রথম হন, তাহলে RANK ব্যবহার করুন।']],
            task: ['Solve one question for each of the three patterns and explain it aloud, as in an interview.', 'তিনটি ছাঁচের প্রতিটি দিয়ে একটি করে প্রশ্ন সমাধান করুন। তারপর ইন্টারভিউতে যেমন বলতে হয়, সেভাবে মুখে বুঝিয়ে বলুন।'], link: 'datalemur',
            quiz: [{ q: ['The newest order of each customer. Which function?', 'প্রতিটি গ্রাহকের সবচেয়ে নতুন অর্ডারটি চাই। কোন ফাংশন লাগবে?'], right: 'ROW_NUMBER()', wrong: ['COUNT()', 'LOWER()'], why: ['Number per customer by date, take 1.', 'তারিখ ধরে নম্বর দিন, ১ নিন।'] },
                { q: ['What does a window do with the rows?', 'Window সারিগুলোর কী করে?'], right: ['It keeps them all', 'সব রাখে'], wrong: [['It folds them', 'মিশিয়ে দেয়'], ['It deletes doubles', 'দ্বিগুণগুলো মোছে']], why: ['It only adds a column.', 'শুধু একটি কলাম যোগ করে।'] }] },
        { id: 'null-traps', title: ['NULL: the unknown value', 'NULL: অজানা মান'], min: 20,
            idea: [['NULL is not zero and not empty. It means "we do not know". Is unknown equal to unknown? We do not know. So NULL = NULL is not true, and you must write IS NULL.', 'NULL মানে শূন্য নয়, খালি লেখাও নয়। এর মানে “জানি না”। একটি অজানা জিনিস কি আরেকটি অজানা জিনিসের সমান? সেটাও তো জানি না। তাই NULL = NULL লিখলে তা সত্যি হয় না। খুঁজতে হলে লিখতে হবে IS NULL।'],
                ['It hides rows: WHERE city <> \'Dhaka\' also drops those without a city. AVG leaves NULL out, COUNT(column) too, COUNT(*) does not. And NOT IN with a list that holds one NULL gives nothing at all. Before filling with 0 ask what it means: a mark of 0 is not a missing exam.', 'NULL চুপচাপ সারি লুকিয়ে ফেলে। WHERE city <> \'Dhaka\' লিখলে যাঁদের শহরের ঘর খালি, তাঁরাও বাদ পড়ে যান। AVG আর COUNT(column) NULL-কে গোনে না, কিন্তু COUNT(*) গোনে। আর NOT IN-এর তালিকায় একটি NULL থাকলেই কোনো ফল আসে না। তাই ০ বসানোর আগে ভাবুন এর মানে কী। পরীক্ষায় ০ পাওয়া আর পরীক্ষা না দেওয়া এক কথা নয়।']],
            example: { code: `mark: 80, 60, NULL, 40

COUNT(*)                 4
COUNT(mark)              3
AVG(mark)               60
AVG(COALESCE(mark, 0))  45

WHERE mark < 50          -> only 40, the NULL is not there
WHERE mark < 50 OR mark IS NULL`, note: ['60 or 45? Write in the report how many did not sit the exam.', 'গড় কি ৬০, নাকি ৪৫? রিপোর্টে লিখে দিন কতজন পরীক্ষা দেননি।'] },
            mistakes: [['WHERE phone = NULL.', 'WHERE phone = NULL লেখা।'], ['Quietly turning missing into 0.', 'চুপচাপ না থাকা মানকে ০ করা।']],
            task: ['Take a table with gaps. Calculate one average in three ways and write which is honest for which question.', 'খালি ঘর আছে এমন একটি টেবিল নিন। একই গড় তিনভাবে বের করুন, আর লিখুন কোন প্রশ্নের জন্য কোনটি সৎ উত্তর।'], link: 'strata',
            quiz: [{ q: ['How do you find rows without a phone?', 'ফোন নেই এমন সারি কীভাবে খুঁজবেন?'], right: 'phone IS NULL', wrong: ['phone = NULL', "phone = 'NULL'"], why: ['A comparison with NULL is never true.', 'কোনো কিছুর সঙ্গে NULL-এর তুলনা কখনো সত্যি হয় না।'] },
                { q: ['Values 10, NULL, 20. AVG?', 'মান ১০, NULL, ২০। AVG কত?'], right: '15', wrong: ['10', 'NULL'], why: ['The NULL is left out.', 'NULL বাদ যায়।'] }] }
    ],
    clean: [
        { id: 'spreadsheets', title: ['Spreadsheets: pivot and lookup', 'Spreadsheet: pivot ও lookup'], min: 25,
            idea: [['Offices live on spreadsheets, so be good at them. A pivot table groups and sums by dragging: rows city, columns month, values sum of total. XLOOKUP brings a value from another table, like a small join.', 'অফিসের বেশির ভাগ কাজ চলে spreadsheet-এ, তাই এটি ভালো করে শিখে রাখুন। Pivot table-এ শুধু টেনে এনে বসালেই ভাগ আর যোগ হয়ে যায়, যেমন সারিতে শহর, কলামে মাস, আর মানের ঘরে মোট টাকা। XLOOKUP আরেকটি টেবিল থেকে মান খুঁজে আনে, অনেকটা ছোট একটি join-এর মতো।'],
                ['Four rules save you: one header row, one kind of thing per column, no merged cells, never colour as data. Keep raw data, calculation and result on separate sheets. And move to SQL or Python when it gets slow or the same work comes every week.', 'চারটি নিয়ম মানলে অনেক ঝামেলা কমে: ওপরে একটিই শিরোনামের সারি, প্রতি কলামে এক রকম জিনিস, ঘর জোড়া না লাগানো, আর রং দিয়ে তথ্য না বোঝানো। মূল ডেটা, হিসাব আর ফল আলাদা আলাদা sheet-এ রাখুন। ফাইল ধীর হয়ে গেলে, বা একই কাজ প্রতি সপ্তাহে করতে হলে, SQL বা Python-এ চলে যান।']],
            example: { code: `=XLOOKUP(A2, products!A:A, products!C:C, "not found")
=SUMIFS(sales!D:D, sales!B:B, "Dhaka", sales!A:A, ">="&DATE(2027,1,1))
=TRIM(A2)

Pivot   Rows: city   Columns: month   Values: sum of total
Check   sum of the pivot = sum of the column in the raw sheet`, note: ['"not found" is better than an empty cell that nobody notices.', 'খালি ঘর কারও চোখে পড়ে না। তার চেয়ে “not found” লেখা আসা ভালো।'] },
            mistakes: [['Sorting one column without the others. The rows are then mixed for ever.', 'শুধু একটি কলাম সাজিয়ে ফেলা। তখন সারিগুলো এমনভাবে গুলিয়ে যায় যে আর ঠিক করা যায় না।'], ['A typed number in the middle of formulas.', 'Formula-র মাঝে হাতে লেখা সংখ্যা।']],
            task: ['Build a pivot from 200 rows and check its total by a second way.', '২০০টি সারি থেকে একটি pivot বানান। তারপর মোট সংখ্যাটি অন্য কোনোভাবে হিসাব করে মিলিয়ে দেখুন।'], link: 'powerbi',
            quiz: [{ q: ['Sales per city and month in a minute?', 'এক মিনিটে শহর আর মাস ধরে বিক্রি?'], right: ['Pivot table', 'Pivot table'], wrong: [['Merged cells', 'জোড়া cell'], ['Colouring rows', 'সারি রং করা']], why: ['It groups and sums for you.', 'এটি নিজেই ভাগ আর যোগ করে।'] },
                { q: ['When do you leave the spreadsheet?', 'Spreadsheet কখন ছাড়বেন?'], right: ['When the same work comes every week', 'প্রতি সপ্তাহে একই কাজ এলে'], wrong: [['Never', 'কখনো না'], ['After ten rows', 'দশ সারির পরে']], why: ['Code repeats it without mistakes of the hand.', 'কোড হাতের ভুল ছাড়াই আবার করে।'] }] },
        { id: 'pandas-start', title: ['pandas: tables in Python', 'pandas: Python-এ টেবিল'], min: 30,
            idea: [['pandas gives Python a table, the DataFrame. Read a file, look at it, choose, group, join: the same ideas as in SQL. The first four commands are always shape, head, dtypes and isna().sum(). They take a minute and find half of all trouble.', 'pandas-এ টেবিলকে বলে DataFrame। ফাইল পড়া, দেখা, বাছা, ভাগ করা আর জোড়া লাগানো, সবই SQL-এর মতো একই ভাবনা। শুরুতেই চারটি জিনিস দেখে নিন: shape, head, dtypes আর isna().sum()। এতে এক মিনিট লাগে, অথচ অর্ধেক সমস্যা এখানেই ধরা পড়ে।'],
                ['Write steps one below the other and give each a reason. merge has a helper that few know: validate="many_to_one" stops at once if the right side has doubles. That is the check for multiplied rows, built in.', 'ধাপগুলো একটির নিচে আরেকটি লিখুন, আর প্রতিটির পাশে কারণ দিন। merge-এর একটি দারুণ সুবিধা অনেকেই জানেন না: validate="many_to_one" লিখে দিলে ডান দিকে একই জিনিস দুবার থাকলেই সে থেমে যায়। সারি বেড়ে যাওয়ার সমস্যাটি এভাবে নিজে থেকেই ধরা পড়ে।']],
            example: { code: `import pandas as pd
sales = pd.read_csv("sales.csv", dtype={"phone": "string"},
                    parse_dates=["day"])
print(sales.shape, sales.dtypes, sales.isna().sum())

result = (sales[sales["total"] > 0]
          .merge(shops, on="shop_id", how="left", validate="many_to_one")
          .groupby("city", as_index=False)["total"].agg(["count", "sum"])
          .sort_values("sum", ascending=False))`, note: ['Without dtype the phone 0171... becomes a number and loses its zero.', 'dtype বলে না দিলে 0171... একটি সংখ্যা হয়ে যায়, আর সামনের শূন্যটি হারিয়ে যায়।'] },
            mistakes: [['Going through rows with a for loop.', 'for loop দিয়ে সারি ধরে ধরে যাওয়া।'], ['Running notebook cells in a random order. Restart and run all before you share.', 'নোটবুকের cell এলোমেলো ক্রমে চালানো। কাউকে দেওয়ার আগে restart করে শুরু থেকে সব চালিয়ে দেখুন।']],
            task: ['Answer three of your SQL questions again with pandas. Are the numbers equal?', 'SQL দিয়ে যে তিনটি প্রশ্নের উত্তর বের করেছিলেন, এবার pandas দিয়ে করুন। সংখ্যাগুলো কি মেলে?'], link: 'pandas',
            quiz: [{ q: ['Which shows missing values per column?', 'প্রতি কলামে কত মান নেই, কোনটি দেখায়?'], right: 'df.isna().sum()', wrong: ['df.head()', 'df.shape'], why: ['It counts the gaps.', 'এটি ফাঁকগুলো গোনে।'] },
                { q: ['What does validate="many_to_one" protect against?', 'validate="many_to_one" কোন সমস্যা থেকে বাঁচায়?'], right: ['Rows that multiply in the join', 'Join-এ সারি বেড়ে যাওয়া'], wrong: [['A virus', 'Virus'], ['Slow internet', 'ধীর ইন্টারনেট']], why: ['Each shop may appear only once on the right.', 'এতে ডান দিকে প্রতিটি দোকান একবারের বেশি থাকতে পারে না।'] }] },
        { id: 'types-missing', title: ['Types, dates and gaps', 'টাইপ, তারিখ ও ফাঁক'], min: 25,
            idea: [['"1,200" is a text, a price written with Bangla digits too, and 03/04 is March or April. Turn things into the right type on purpose and look at what could not be turned. errors="coerce" makes these empty, so count them. Do not let them vanish.', '"1,200" দেখতে সংখ্যার মতো হলেও আসলে লেখা। বাংলা অঙ্কে লেখা দামও তা-ই। আর 03/04 মার্চ নাকি এপ্রিল, কে জানে? তাই নিজে বলে দিয়ে প্রতিটি কলামকে ঠিক ধরনে বদলান, আর দেখুন কোনগুলো বদলানো গেল না। errors="coerce" দিলে সেগুলো খালি হয়ে যায়। কয়টি হলো গুনে রাখুন, চুপচাপ হারিয়ে যেতে দেবেন না।'],
                ['For gaps first ask why. Forgotten by chance? A broken device on one day? Or people who did not want to say their income? The last kind changes your result. Then choose: leave out, fill, or keep as an own group "not given". Write down what you did and to how many.', 'ঘর খালি থাকলে আগে জানতে হবে কেন। কেউ ভুলে গেছেন? কোনো একদিন যন্ত্র নষ্ট ছিল? নাকি মানুষ নিজের আয় বলতে চাননি? শেষেরটি হলে আপনার ফলই বদলে যাবে। এরপর ঠিক করুন সারিটি বাদ দেবেন, ঘরটি পূরণ করবেন, নাকি “জানাননি” নামে আলাদা একটি দল রাখবেন। কী করলেন আর কয়টি সারিতে করলেন, লিখে রাখুন।']],
            example: { code: `raw = df["price"]
df["price"] = pd.to_numeric(raw.str.replace(",", ""), errors="coerce")
bad = raw[df["price"].isna() & raw.notna()]
print(len(bad), bad.unique()[:5])      # 7 ['free' 'ask' '12o0' ...]

df["day"] = pd.to_datetime(df["day"], format="%d/%m/%Y")

df["income_given"] = df["income"].notna()     # keep the fact`, note: ['"12o0" has a letter o in it. You find it only because you looked at what was lost.', '“12o0”-তে শূন্যের জায়গায় একটি ইংরেজি o আছে। কোনগুলো বদলানো যায়নি তা দেখেছেন বলেই এটি ধরা পড়ল।'] },
            mistakes: [['Letting the computer guess the date format.', 'তারিখটি কোন নিয়মে লেখা, তা কম্পিউটারকে আন্দাজ করতে দেওয়া।'], ['Filling every gap with the mean. The spread becomes too small.', 'সব খালি ঘরে গড় বসিয়ে দেওয়া। তখন মানগুলোকে আসলের চেয়ে কম ছড়ানো মনে হয়।']],
            task: ['Clean a column with prices that people typed by hand. Report how many could not be read and why.', 'মানুষের হাতে লেখা দামের একটি কলাম পরিষ্কার করুন। কয়টি পড়া গেল না, আর কেন, লিখে রাখুন।'], link: 'klearn',
            quiz: [{ q: ['Rich people leave out their income. You drop these rows. The average', 'ধনী মানুষেরা আয়ের ঘর খালি রেখেছেন, আর আপনি সেই সারিগুলো বাদ দিলেন। গড় কেমন হবে?'], right: ['becomes too low', 'আসলের চেয়ে কম হয়'], wrong: [['becomes too high', 'বেশি হয়'], ['stays right', 'ঠিক থাকে']], why: ['The high values are missing.', 'বড় মানগুলোই নেই।'] },
                { q: ['What do you do after errors="coerce"?', 'errors="coerce"-এর পরে কী করবেন?'], right: ['Look at what became empty', 'কোনগুলো খালি হলো দেখব'], wrong: [['Nothing', 'কিছু না'], ['Delete the file', 'ফাইল মুছব']], why: ['There lie the typing errors.', 'টাইপের ভুলগুলো সেখানেই।'] }] },
        { id: 'duplicates-outliers', title: ['Doubles, strange values and the raw file', 'দুবার থাকা, অদ্ভুত মান ও raw ফাইল'], min: 25,
            idea: [['Two equal rows can be a mistake or two real purchases. So first say what makes a row unique, for example receipt number and product. Then decide which one to keep, usually the newest.', 'হুবহু এক রকম দুটি সারি ভুলও হতে পারে, আবার সত্যিই দুবার কেনাও হতে পারে। তাই আগে ঠিক করুন কী দিয়ে একটি সারি আলাদা করে চেনা যায়, যেমন রসিদ নম্বর আর পণ্য মিলিয়ে। তারপর ঠিক করুন কোনটি রাখবেন, সাধারণত সবচেয়ে নতুনটি।'],
                ['An outlier is a question, not a rubbish item. Age 200 is an error. A purchase of 90,000 can be your most important customer. Look it up, and if in doubt show the result with and without. Never write into the raw file. Clean with code, so that every step can be repeated and checked.', 'অস্বাভাবিক বড় বা ছোট মান দেখলেই ফেলে দেবেন না, আগে প্রশ্ন করুন। বয়স ২০০ নিশ্চয়ই ভুল, কিন্তু ৯০,০০০ টাকার কেনাকাটা হতে পারে আপনার সবচেয়ে দামি গ্রাহকের। খোঁজ নিন, আর সন্দেহ থাকলে সেটি রেখে আর বাদ দিয়ে, দুই ফলই দেখান। মূল ফাইলে কখনো হাত দেবেন না। কোড দিয়ে পরিষ্কার করুন, যেন প্রতিটি ধাপ আবার চালানো আর যাচাই করা যায়।']],
            example: { code: `raw/      sales_2027_01.csv        never changed
code/     01_clean.py              every step with a reason
clean/    sales_clean.parquet      can always be made again

before = len(df)
df = (df.sort_values("saved_at")
        .drop_duplicates(["receipt", "product"], keep="last"))
print(before - len(df), "doubles removed")

odd = df[(df["age"] < 5) | (df["age"] > 100)]     # look first`, note: ['If a step was wrong, you change one line and run it again.', 'কোনো ধাপ ভুল হলে একটি লাইন বদলে আবার চালালেই হয়ে যায়।'] },
            mistakes: [['Deleting what does not fit the expected result.', 'মনের মতো না হলেই মুছে ফেলা।'], ['Saving over the raw file.', 'Raw ফাইলের ওপর সেভ করা।']],
            task: ['Do the lab. Then write a cleaning log: step, reason, number of rows touched.', 'ল্যাবটি করুন। তারপর পরিষ্কার করার একটি তালিকা লিখুন: কী করেছেন, কেন করেছেন, আর কয়টি সারি বদলেছে।'], link: 'klearn',
            quiz: [{ q: ['One purchase is 50 times larger than all others. First?', 'একটি কেনা বাকিগুলোর ৫০ গুণ। আগে কী?'], right: ['Find out whether it is real', 'সত্যি কি না খুঁজে দেখা'], wrong: [['Delete it', 'মুছে ফেলা'], ['Divide it by 50', '৫০ দিয়ে ভাগ']], why: ['It may be an error or the best customer.', 'ভুলও হতে পারে, সেরা গ্রাহকও।'] },
                { q: ['Why keep the raw file untouched?', 'Raw ফাইল অবিকৃত রাখবেন কেন?'], right: ['To be able to start again', 'আবার শুরু করতে পারার জন্য'], wrong: [['It is prettier', 'দেখতে সুন্দর'], ['It is smaller', 'মাপে ছোট']], why: ['Every cleaning step can be wrong.', 'পরিষ্কারের যেকোনো ধাপ ভুল হতে পারে।'] }] }
    ],
    statistics: [
        { id: 'middle-and-spread', title: ['The middle and the spread', 'মাঝামাঝি আর ছড়ানো'], min: 20,
            idea: [['Nine people earn 20,000 and one earns 1,000,000. The mean is 118,000, although nobody earns that. The median is 20,000. For income, prices and waiting times take the median, or show both. The gap between them tells you that the data is lopsided.', 'নয়জন আয় করেন ২০,০০০ করে, আর একজন ১০,০০,০০০। গড় দাঁড়ায় ১,১৮,০০০, অথচ এত টাকা কেউই আয় করেন না। মাঝের মান, মানে median, হলো ২০,০০০। তাই আয়, দাম বা অপেক্ষার সময়ের বেলায় median বলুন, বা দুটোই দেখান। দুটির তফাত বেশি হলে বোঝা যায়, ডেটা এক দিকে হেলে আছে।'],
                ['The middle alone is not enough. Two buses come after 10 minutes on average: one always 9 to 11, the other between 1 and 40. Say the spread too: the range of the middle half (quartiles) or the standard deviation. And always draw a histogram before you summarise.', 'শুধু মাঝের মান বললে সব বলা হয় না। দুটি বাসই গড়ে ১০ মিনিট পরপর আসে, কিন্তু একটি আসে ৯ থেকে ১১ মিনিটে, আরেকটি ১ থেকে ৪০ মিনিটের মধ্যে যেকোনো সময়। তাই মানগুলো কতটা ছড়ানো তা-ও বলুন, quartile বা standard deviation দিয়ে। আর সারাংশ করার আগে সব সময় একটি histogram এঁকে দেখুন।']],
            example: { code: `Waiting time in minutes
Bus A   9 10 10 10 11          mean 10   median 10
Bus B   1  2  3  4 40          mean 10   median 3

"On average 10 minutes" is true for both and helps nobody.

A: nearly always 9 to 11
B: usually under 5, sometimes 40`, note: ['Which bus do you take to an exam?', 'পরীক্ষার দিন আপনি কোন বাস নেবেন?'] },
            mistakes: [['Reporting only the mean of lopsided data.', 'হেলে থাকা ডেটার শুধু গড় দেওয়া।'], ['Two decimals for a guess: "37.46 percent of 8 people".', 'সামান্য কয়জনের হিসাবেও দুই ঘর দশমিক দেওয়া, যেমন “৮ জনের ৩৭.৪৬ শতাংশ”।']],
            task: ['Collect 30 numbers from daily life, such as call lengths. Draw the histogram and write one honest sentence.', 'রোজকার জীবন থেকে ৩০টি সংখ্যা নিন, যেমন কোন কল কত মিনিটের ছিল। একটি histogram আঁকুন, তারপর এক বাক্যে সৎভাবে বর্ণনা দিন।'], link: 'khan',
            quiz: [{ q: ['2, 3, 3, 4, 88. Median?', '২, ৩, ৩, ৪, ৮৮। Median?'], right: '3', wrong: ['20', '88'], why: ['It is the middle one after sorting.', 'সাজানোর পরে মাঝেরটি।'] },
                { q: ['The mean is far above the median. The data has', 'গড় median-এর অনেক ওপরে। ডেটাতে আছে'], right: ['a few very large values', 'অল্প কিছু খুব বড় মান'], wrong: [['a few very small values', 'অল্প কিছু খুব ছোট মান'], ['no spread', 'কোনো ছড়ানো নেই']], why: ['They pull the mean up.', 'সেগুলো গড়কে টেনে তোলে।'] }] },
        { id: 'samples-intervals', title: ['Samples and how sure you are', 'নমুনা, আর কতটা নিশ্চিত'], min: 25,
            idea: [['You taste one spoon to judge the pot, but only after stirring. A random sample is the stirring. Another spoon would give a slightly different result. A confidence interval says how much: "between 41 and 59 percent".', 'হাঁড়ির তরকারি কেমন হয়েছে জানতে এক চামচ খেলেই চলে, তবে আগে নেড়ে নিতে হয়। এলোমেলোভাবে নমুনা বাছা হলো সেই নেড়ে নেওয়া। আরেক চামচ নিলে স্বাদ একটু আলাদা লাগতেই পারে। ফল কতটা এদিক-ওদিক হতে পারে, তা বলে confidence interval, যেমন “৪১ থেকে ৫৯ শতাংশের মধ্যে”।'],
                ['For a share, a rough rule is plus or minus 1 divided by the root of n: 100 people give about 10 points, 400 about 5, 1,000 about 3. Four times the people halve the uncertainty. The size of the country hardly matters. And a bad choice of people is not in this number.', 'শতাংশের বেলায় মোটামুটি হিসাব হলো, n-এর বর্গমূল দিয়ে ১-কে ভাগ করলে যা হয় ততটা এদিক-ওদিক। ১০০ জনে প্রায় ১০ শতাংশ-বিন্দু, ৪০০ জনে ৫, আর ১,০০০ জনে ৩। অর্থাৎ অনিশ্চয়তা অর্ধেক করতে চার গুণ মানুষ লাগে। দেশ কত বড়, তাতে প্রায় কিছুই যায় আসে না। তবে মানুষ বাছাই ভুল হলে, সেই ভুল এই হিসাবে ধরা পড়ে না।']],
            example: { code: `100 students asked, 50 like the new timetable

p = 0.50   n = 100
+- 1.96 * sqrt(0.5 * 0.5 / 100) = +- 0.098
-> 40 to 60 percent

"Half of them like it" and "a majority dislikes it"
would both fit this data.

400 asked: 45 to 55       1000 asked: 47 to 53`, note: ['95 percent interval means: this method catches the true value in 95 of 100 cases.', '৯৫ শতাংশ interval মানে হলো, এভাবে ১০০ বার মাপলে প্রায় ৯৫ বার আসল মানটি সীমার ভেতরে পড়বে।'] },
            mistakes: [['"52 percent against 48, so A wins" with 200 people.', 'মাত্র ২০০ জনের কথা শুনে “৫২ আর ৪৮, তাই A জিতেছে” বলা।'], ['Asking only your own class about the whole university.', 'পুরো বিশ্ববিদ্যালয়ের কথা জানতে শুধু নিজের ক্লাসকে জিজ্ঞেস করা।']],
            task: ['Take 20 random samples of 50 from a large column and draw the 20 means. How far apart are they?', 'বড় একটি কলাম থেকে ৫০টি করে মান এলোমেলোভাবে ২০ বার নিন। ২০টি গড় এঁকে দেখুন, কতটা দূরে দূরে পড়ে।'], link: 'openintro',
            quiz: [{ q: ['You want half the uncertainty. How many people?', 'অনিশ্চয়তা অর্ধেক করতে চান। কত গুণ মানুষ লাগবে?'], right: ['Four times as many', 'চার গুণ'], wrong: [['Twice as many', 'দ্বিগুণ'], ['The same', 'একই']], why: ['It shrinks with the root of n.', 'এটি √n অনুযায়ী কমে।'] },
                { q: ['400 people, about how many points plus or minus?', '৪০০ জনকে জিজ্ঞেস করলে প্রায় কত শতাংশ-বিন্দু এদিক-ওদিক হতে পারে?'], right: '5', wrong: ['20', '0.4'], why: ['1 / 20 = 0.05.', '১ / ২০ = ০.০৫।'] }] },
        { id: 'correlation-cause', title: ['Together is not because', 'একসঙ্গে মানেই কারণ নয়'], min: 25,
            idea: [['Ice cream sales and drowning rise together. The hot season causes both. When A and B move together there are four stories: A causes B, B causes A, C causes both, or pure chance. Write all four before you believe the first.', 'আইসক্রিমের বিক্রি বাড়লে পানিতে ডুবে মৃত্যুও বাড়ে। কারণ আইসক্রিম নয়, দুটিরই পেছনে আছে গরমকাল। A আর B একসঙ্গে বাড়লে চারটি গল্প হতে পারে: A-এর কারণে B, B-এর কারণে A, C-এর কারণে দুটোই, নয়তো নিছক কাকতাল। প্রথমটি বিশ্বাস করার আগে চারটিই লিখে ফেলুন।'],
                ['The correlation r goes from -1 to 1 and sees only straight lines. So always look at the dots. For real causes you need an experiment, or at least a comparison of equals with equals. Words matter: say "goes together with", not "leads to".', 'Correlation, মানে r, হয় -1 থেকে 1-এর মধ্যে, আর এটি শুধু সোজা রেখার সম্পর্কই দেখতে পায়। তাই সব সময় বিন্দুগুলো নিজের চোখে দেখুন। আসল কারণ জানতে হলে পরীক্ষা করতে হয়, অন্তত একই রকম মানুষের মধ্যে তুলনা করতে হয়। কথাও মেপে বলুন: “একসঙ্গে দেখা যায়”, “এর ফলে হয়” নয়।']],
            example: { code: `Found: students who use the tutor more have LOWER marks. r = -0.4

A -> B   the tutor makes them worse?
B -> A   weak students ask for more help          likely
C        a hard subject causes both               likely
chance   only 25 students                         possible

Test: compare students with the same marks LAST term`, note: ['Switching the tutor off because of this chart would hurt the weakest.', 'শুধু এই চার্ট দেখে tutor বন্ধ করে দিলে সবচেয়ে দুর্বল শিক্ষার্থীদেরই ক্ষতি হতো।'] },
            mistakes: [['A headline "X causes Y" from one scatter chart.', 'একটি scatter chart দেখেই “X-এর কারণে Y হয়” শিরোনাম দিয়ে ফেলা।'], ['Searching 200 pairs and showing only the best one.', '২০০ জোড়া খুঁজে শুধু সেরাটি দেখানো।']],
            task: ['Find a news item that turns "together" into "because". Write the other three stories.', '“একসঙ্গে হয়”-কে “এর কারণে হয়” বানিয়ে ফেলেছে, এমন একটি খবর খুঁজুন। তারপর বাকি তিনটি গল্প লিখুন।'], link: 'khan',
            quiz: [{ q: ['Cities with more hospitals have more ill people. Likely?', 'যে শহরে হাসপাতাল বেশি, সেখানে রোগীও বেশি। সম্ভাব্য কারণ কী?'], right: ['Large cities have more of both', 'বড় শহরে দুটিই বেশি'], wrong: [['Hospitals make ill', 'হাসপাতাল অসুস্থ করে'], ['Illness is a chance', 'অসুখ ভাগ্য']], why: ['The size of the city is behind both.', 'দুটির পেছনে শহরের মাপ।'] },
                { q: ['r = 0. Is there no connection?', 'r = 0। কোনো সম্পর্ক নেই?'], right: ['No straight one, look at the dots', 'সোজা রেখার নেই, বিন্দু দেখুন'], wrong: [['Surely none', 'নিশ্চিত নেই'], ['A very strong one', 'খুব শক্ত সম্পর্ক']], why: ['A U shape also has r near 0.', 'U আকৃতিতেও r প্রায় ০।'] }] },
        { id: 'simpson', title: ['Simpson\'s paradox: split before you judge', 'Simpson-এর ধাঁধা: রায় দেওয়ার আগে ভাগ করে দেখুন'], min: 25,
            idea: [['Hospital A heals 80 percent, B 87 percent. B is better? Now look separately: A is better with light cases and also better with severe ones. A simply takes many more severe cases. The mixture turned the result around.', 'A হাসপাতালে ৮০ শতাংশ রোগী সুস্থ হন, B হাসপাতালে ৮৭ শতাংশ। তাহলে কি B ভালো? এবার আলাদা করে দেখুন: হালকা রোগীদের বেলায় A ভালো, আবার গুরুতর রোগীদের বেলাতেও A ভালো। আসলে A অনেক বেশি গুরুতর রোগী নেয়। দুই রকম রোগী মিলিয়ে হিসাব করাতেই ফল উল্টে গেছে।'],
                ['So with each comparison ask: are the groups made up alike? Split by the thing that could matter most, such as severity, age or device. But do not split until you like the result. Decide by thinking about the cause, not by looking for a nice number.', 'তাই তুলনা করার সময় প্রতিবার ভাবুন, দুই দলের মানুষগুলো কি একই রকম? যা ফলের ওপর সবচেয়ে বেশি প্রভাব ফেলতে পারে, তা দিয়ে ভাগ করে দেখুন, যেমন রোগ কতটা গুরুতর, বয়স বা কোন ফোন। তবে পছন্দের ফল না পাওয়া পর্যন্ত ভাগ করতে থাকবেন না। কোনটি দিয়ে ভাগ করবেন, তা কারণ ভেবে ঠিক করুন, সুন্দর সংখ্যা দেখে নয়।']],
            example: { code: `             A                       B
light     190 of 200   95 %       810 of 900   90 %
severe    610 of 800   76 %        60 of 100   60 %
all       800 of 1000  80 %       870 of 1000  87 %

A is better in each line and worse in the sum.`, note: ['The numbers are made-up, the effect is real and common.', 'এখানকার সংখ্যাগুলো বানানো, কিন্তু এমন ঘটনা সত্যিই ঘটে, আর প্রায়ই ঘটে।'] },
            mistakes: [['Comparing schools without asking which students they take.', 'কোন স্কুল কেমন শিক্ষার্থী নেয় তা না জেনেই স্কুলগুলোর তুলনা করা।'], ['Showing only the version that suits you.', 'যেটি সুবিধার, শুধু সেটি দেখানো।']],
            task: ['Do the lab. Then make an own example with buses and rain, using eight numbers.', 'ল্যাবটি করুন। তারপর বাস আর বৃষ্টি নিয়ে মাত্র আটটি সংখ্যা দিয়ে এমন একটি উদাহরণ নিজে বানান।'], link: 'openintro',
            quiz: [{ q: ['Why does A look worse in the sum?', 'মোটে A খারাপ দেখায় কেন?'], right: ['It has more severe cases', 'তার গুরুতর রোগী বেশি'], wrong: [['It makes more mistakes', 'ভুল বেশি করে'], ['It is smaller', 'এটি ছোট']], why: ['The mixture is different.', 'মিশ্রণ আলাদা।'] },
                { q: ['Which hospital do you choose with a severe illness?', 'গুরুতর অসুখে কোন হাসপাতাল?'], right: 'A', wrong: ['B', ['It does not matter', 'একই কথা']], why: ['76 against 60 percent.', '৭৬ আর ৬০ শতাংশ।'] }] }
    ],
    visualise: [
        { id: 'pick-chart', title: ['Which chart for which question?', 'কোন প্রশ্নে কোন চার্ট?'], min: 20,
            idea: [['Begin with the question, not with the chart. Compare: bars, sorted. Over time: a line. Relation of two numbers: dots. How is it spread: histogram. Parts of a whole: bars, or a pie with two or three pieces. If it is only one number, write it large.', 'চার্ট দিয়ে নয়, প্রশ্ন দিয়ে শুরু করুন। তুলনা করতে চাইলে bar, বড় থেকে ছোট সাজিয়ে। সময়ের সঙ্গে বদল দেখাতে line। দুটি সংখ্যার সম্পর্ক দেখাতে বিন্দু। মানগুলো কেমন ছড়ানো তা দেখাতে histogram। পুরোটার অংশ দেখাতে bar, বা দুই-তিন টুকরোর pie। আর বলার মতো সংখ্যা একটিই হলে সেটি বড় করে লিখে দিন।'],
                ['The eye compares lengths and positions well, angles and areas badly. That is the whole reason behind these rules. So a pie with nine pieces and a 3D bar are puzzles. A plain table is fine too when people want to look up exact values.', 'আমাদের চোখ দৈর্ঘ্য আর অবস্থান সহজে মেলাতে পারে, কিন্তু কোণ আর ক্ষেত্রফল মেলাতে পারে না। এসব নিয়মের পেছনের কারণ এটুকুই। তাই নয় টুকরোর pie বা 3D bar দেখলে মানুষ ধাঁধায় পড়েন। আর কেউ ঠিক সংখ্যাটি খুঁজতে চাইলে সাধারণ একটি টেবিলই সবচেয়ে ভালো।']],
            example: { code: `Which of 12 districts is slowest?      bars, sorted, names on the left
Did it get better since March?         line
Do long trips have more complaints?    dots
How long do people wait?               histogram
Share paid by mobile: 71 %             the number, large

Dhaka       ############## 42 min
Sylhet      ########## 30
Khulna      ####### 21`, note: ['Names on the left, bars to the right: long names fit without turning your head.', 'নাম বাঁ দিকে, bar ডান দিকে। এতে লম্বা নামও ঘাড় কাত না করেই পড়া যায়।'] },
            mistakes: [['A line between categories such as Dhaka and Sylhet.', 'ঢাকা আর সিলেটের মতো আলাদা জিনিসের মাঝে line টেনে দেওয়া।'], ['Two axes with different scales in one chart.', 'এক চার্টে আলাদা মাপের দুটি axis।']],
            task: ['Take five charts from the news. Write the question of each. Which would you draw in another way?', 'খবর থেকে পাঁচটি চার্ট নিন। প্রতিটি কোন প্রশ্নের উত্তর দিচ্ছে, লিখুন। কোনটি আপনি অন্যভাবে আঁকতেন?'], link: 'caveats',
            quiz: [{ q: ['Temperature over a year?', 'সারা বছরের তাপমাত্রা?'], right: ['Line', 'Line'], wrong: [['Pie', 'Pie'], ['A single number', 'একটি সংখ্যা']], why: ['Time runs from left to right.', 'সময় বাঁ থেকে ডানে চলে।'] },
                { q: ['What does the eye compare best?', 'চোখ কোনটি সবচেয়ে ভালো মেলায়?'], right: ['Length', 'দৈর্ঘ্য'], wrong: [['Angle', 'কোণ'], ['Volume', 'আয়তন']], why: ['That is why bars work.', 'তাই bar এত কাজের।'] }] },
        { id: 'honest-axis', title: ['An honest axis', 'সৎ axis'], min: 20,
            idea: [['The length of a bar is its message. If the axis begins at 90, then 92 looks twice as large as 91. So bars start at zero. A line shows change and may begin elsewhere, but say it and do not make a small wobble look like a storm.', 'Bar-এর দৈর্ঘ্যই তার কথা। Axis যদি ৯০ থেকে শুরু হয়, তাহলে ৯২-কে ৯১-এর দ্বিগুণ মনে হয়। তাই bar সব সময় শূন্য থেকে শুরু হবে। Line দেখায় বদল, তাই সেটি অন্য জায়গা থেকেও শুরু হতে পারে। তবে তা লিখে দিন, আর সামান্য ওঠানামাকে ঝড়ের মতো করে দেখাবেন না।'],
                ['Other tricks to know, and never to use: choosing the start date that suits you, cumulative lines that can only rise, uneven steps on the axis. Also show how large the change is in words: "from 4.0 to 4.2 of 5".', 'আরও কয়েকটি চালাকি চিনে রাখুন, কিন্তু নিজে কখনো করবেন না: সুবিধামতো শুরুর তারিখ বাছা, এমন চলমান যোগফল দেখানো যা শুধু বাড়তেই পারে, আর axis-এ অসমান ধাপ দেওয়া। বদলটা কত বড়, তা কথাতেও লিখুন, যেমন “৫-এর মধ্যে ৪.০ থেকে ৪.২”।']],
            example: { code: `Satisfaction 2026: 91     2027: 92

axis from 90                axis from 0
2026 #                      2026 ##############################
2027 ##                     2027 ##############################
"doubled!"                  "nearly the same"

Our title: "Satisfaction stays at about 92 percent"`, note: ['The same numbers, two stories. Only one is true.', 'একই সংখ্যা, দুই গল্প। সত্যি একটিই।'] },
            mistakes: [['Leaving the axis to the program without looking.', 'প্রোগ্রাম axis যেভাবে বানিয়ে দিল, না দেখেই তা রেখে দেওয়া।'], ['Percent without saying of what.', 'কীসের শতাংশ, না বলা।']],
            task: ['Draw one table twice: once misleading, once honest. Show the first to a friend. What do they believe?', 'একই টেবিল দিয়ে দুটি চার্ট আঁকুন, একটি ভুল বোঝায়, আরেকটি সৎ। বন্ধুকে প্রথমটি দেখান। তিনি কী বুঝলেন?'], link: 'zero',
            quiz: [{ q: ['Where does a bar axis begin?', 'Bar-এর axis কোথা থেকে শুরু?'], right: ['At zero', 'শূন্য থেকে'], wrong: [['At the smallest value', 'সবচেয়ে ছোট মান থেকে'], ['Anywhere', 'যেকোনো জায়গা থেকে']], why: ['Otherwise the lengths lie.', 'না হলে দৈর্ঘ্য মিথ্যা বলে।'] },
                { q: ['Cumulative sales rise all the time. This shows', 'বিক্রির চলমান যোগফল সব সময়ই বাড়ে। এতে আসলে কী বোঝা যায়?'], right: ['nothing about growth', 'বৃদ্ধি নিয়ে কিছুই না'], wrong: [['strong growth', 'দারুণ বৃদ্ধি'], ['a loss', 'লোকসান']], why: ['Such a line can never fall while anything is sold.', 'কিছু বিক্রি হলেই এই line আর নামে না।'] }] },
        { id: 'one-message', title: ['One chart, one message', 'এক চার্ট, এক কথা'], min: 20,
            idea: [['Write the title as the finding: "Complaints fell by a third after May", not "Complaints per month". Grey for everything, one colour for the point. Take away frames, grid lines, legends that can stand next to the line.', 'শিরোনামেই আসল কথাটি লিখে দিন: “মে মাসের পর অভিযোগ এক-তৃতীয়াংশ কমেছে”, শুধু “মাসে মাসে অভিযোগ” নয়। সব কিছু ধূসর রাখুন, শুধু যেটি দেখাতে চান সেটিতে রং দিন। ফ্রেম আর বাড়তি দাগ সরিয়ে ফেলুন, আর নামগুলো আলাদা বাক্সে না রেখে রেখার পাশেই লিখুন।'],
                ['Then test it for five seconds with someone: what did you see? If they say something else, change the chart, not the person. About one man in twelve does not see red and green well, so use words or shapes as well as colour.', 'তারপর কাউকে পাঁচ সেকেন্ড দেখিয়ে জিজ্ঞেস করুন, কী দেখলেন? তিনি অন্য কিছু বললে চার্ট বদলান, মানুষটিকে দোষ দেবেন না। প্রতি বারোজন পুরুষের প্রায় একজন লাল আর সবুজ ভালো আলাদা করতে পারেন না। তাই শুধু রঙের ওপর ভরসা না করে লেখা বা আলাদা আকারও ব্যবহার করুন।']],
            example: { code: `Before                              After
title: "Data 2026"                  "Complaints fell by a third after May"
6 colours, legend on the right      5 grey lines, 1 blue, name at its end
grid, frame, shadow                 none
no mark                             small note: "May: new SMS reminder"
no source                           "Source: 4,120 tickets, Jan to Dec 2026"`, note: ['The note says when, not why. The proof of the cause is another matter.', 'নোটে লেখা আছে কখন কমেছে, কেন কমেছে তা নয়। কারণ প্রমাণ করা আলাদা কাজ।'] },
            mistakes: [['A shouting title: "Sensational success!!"', '“অবিশ্বাস্য সাফল্য!!”-এর মতো চেঁচিয়ে ওঠা শিরোনাম দেওয়া।'], ['Seven messages in one chart.', 'এক চার্টে সাতটি কথা।']],
            task: ['Take one of your old charts. Remove five things and write the finding as the title.', 'নিজের পুরোনো একটি চার্ট নিন। সেখান থেকে পাঁচটি বাড়তি জিনিস সরান, আর যা জানা গেল সেটিকেই শিরোনাম করুন।'], link: 'tableau',
            quiz: [{ q: ['Best title?', 'কোন শিরোনাম ভালো?'], right: ['Waiting time halved since June', 'জুনের পর অপেক্ষার সময় অর্ধেক'], wrong: [['Waiting time', 'অপেক্ষার সময়'], ['Chart 3', 'চার্ট ৩']], why: ['It says what is to be seen.', 'কী দেখতে হবে তা বলে দেয়।'] },
                { q: ['Why not only red and green?', 'শুধু লাল আর সবুজ নয় কেন?'], right: ['Some people cannot tell them apart', 'কেউ কেউ আলাদা করতে পারেন না'], wrong: [['They are ugly', 'বিশ্রী'], ['They cost more', 'খরচ বেশি']], why: ['Words or shapes help everybody.', 'শব্দ বা আকার সবার কাজে লাগে।'] }] },
        { id: 'dashboards', title: ['A dashboard that somebody uses', 'যে ড্যাশবোর্ড সত্যিই কাজে লাগে'], min: 25,
            idea: [['A dashboard is for one reader with one repeated decision. Ask: what do you look at each morning, and what do you do if it is red? Three to five numbers, each with a comparison: to last week or to the target. A number alone says nothing.', 'একটি ড্যাশবোর্ড হয় একজন মানুষের জন্য, যিনি একই সিদ্ধান্ত বারবার নেন। তাঁকে জিজ্ঞেস করুন, রোজ সকালে আপনি কী দেখেন? আর সেটি লাল হলে কী করেন? তিন থেকে পাঁচটি সংখ্যা রাখুন, প্রতিটির সঙ্গে একটি তুলনা দিন: গত সপ্তাহে কত ছিল, বা লক্ষ্য কত। একা একটি সংখ্যা কিছুই বলে না।'],
                ['Most important at the top left, details below, filters few. Show when the data was last updated. In Power BI or Tableau put definitions into the model once, so that "sales" is the same in every chart. After a month ask which tile was used and remove the rest.', 'সবচেয়ে জরুরি জিনিসটি থাকবে ওপরে বাঁ দিকে, বিস্তারিত নিচে, আর ফিল্টার অল্প কয়েকটি। ডেটা শেষ কবে নতুন করা হয়েছে, তা দেখান। Power BI বা Tableau-তে সংজ্ঞাগুলো একবারই মডেলে লিখে রাখুন, যেন সব চার্টে “বিক্রি” বলতে একই জিনিস বোঝায়। এক মাস পরে জিজ্ঞেস করুন কোন ঘরগুলো কাজে লেগেছে, বাকিগুলো বাদ দিন।']],
            example: { code: `Reader: shift manager, 8 am      Decision: where do I send help?
Updated 07:55

LATE ORDERS      OPEN ORDERS     DRIVERS TODAY
  23               140             18 of 22
  +9 to last Mon   normal          -4 to plan

Late by district (sorted bars)   Mirpur 11 | Uttara 6 | Gulshan 3
-> send two drivers to Mirpur`, note: ['Everything on it leads to one action within a minute.', 'এখানকার প্রতিটি জিনিস দেখে এক মিনিটেই ঠিক করা যায় কী করতে হবে।'] },
            mistakes: [['Thirty tiles "because the data was there".', '“Data ছিল, তাই” বলে ত্রিশটি ঘর।'], ['No date, so nobody knows whether it is from today.', 'তারিখ না দেওয়া। তখন ডেটাটি আজকের কি না, কেউ জানেন না।']],
            task: ['Interview one person for ten minutes about their morning. Draw a dashboard with at most five numbers on paper.', 'একজনের সঙ্গে তাঁর সকালের কাজ নিয়ে দশ মিনিট কথা বলুন। তারপর কাগজে সর্বোচ্চ পাঁচটি সংখ্যার একটি ড্যাশবোর্ড আঁকুন।'], link: 'powerbi',
            quiz: [{ q: ['"Late orders: 23." What is missing?', '“দেরি অর্ডার: ২৩।” কী নেই?'], right: ['A comparison', 'তুলনা'], wrong: [['A picture', 'ছবি'], ['More decimals', 'আরও দশমিক']], why: ['Is 23 good or bad?', '২৩ ভালো না খারাপ?'] },
                { q: ['A tile never led to an action. You', 'ড্যাশবোর্ডের একটি ঘর দেখে কেউ কোনো দিন কিছু করেননি। আপনি কী করবেন?'], right: ['remove it', 'সরিয়ে দেবেন'], wrong: [['make it larger', 'বড় করবেন'], ['colour it red', 'লাল করবেন']], why: ['It only takes attention.', 'এটি শুধু মনোযোগ নেয়।'] }] }
    ],
    experiments: [
        { id: 'random-split', title: ['Let chance make the groups', 'দল বানাক ভাগ্য'], min: 20,
            idea: [['You change the button in June and sales rise. Because of the button, or because of the festival? Show the old and new version at the same time to two groups that chance has made. Then the festival, the weather and the age are the same in both.', 'জুন মাসে বোতামটি বদলালেন, আর বিক্রি বেড়ে গেল। বোতামের জন্য, নাকি ঈদের জন্য? জানতে হলে একই সময়ে এক দলকে পুরোনোটি আর অন্য দলকে নতুনটি দেখান, আর কে কোন দলে যাবেন তা ঠিক হোক লটারিতে। তাহলে উৎসব, আবহাওয়া, বয়স, সবই দুই দলে একই রকম থাকবে।'],
                ['Give each person the same version every time, by a hash of their id. Before you look at the result, check the sizes: planned 50 to 50 and got 5,300 to 4,700? Then the split is broken and the result worthless.', 'একজন মানুষ যেন প্রতিবার একই ভার্সন দেখেন, সে জন্য তাঁর id থেকে hash বানিয়ে দল ঠিক করুন। ফল দেখার আগে দুই দলের আকার মেলান। কথা ছিল আধাআধি, অথচ এসেছে ৫,৩০০ আর ৪,৭০০? তাহলে ভাগ করার কাজেই গন্ডগোল আছে, আর এই ফলের কোনো দাম নেই।']],
            example: { code: `group = "B" if hash_number("button-test:" + user_id) % 100 < 50 else "A"

Bad splits
  new version for Dhaka, old for Sylhet     other people
  new version this week, old last week      another time
  people may choose                         the curious go to B

Check first   A 4,981   B 5,019    fine`, note: ['The name of the test in the hash makes a new mix for each test.', 'Hash বানানোর সময় টেস্টের নামও দিলে প্রতিটি টেস্টে মানুষ নতুন করে ভাগ হন।'] },
            mistakes: [['Comparing volunteers with everybody else.', 'যাঁরা নিজে থেকে এসেছেন, তাঁদের সঙ্গে বাকিদের তুলনা করা।'], ['One person sees both versions.', 'একই মানুষ দুটি ভার্সনই দেখেন।']],
            task: ['Write the plan for a test in your school: what changes, who, how chance decides, what you measure.', 'আপনার স্কুলে করা যায় এমন একটি টেস্টের পরিকল্পনা লিখুন: কী বদলাবে, কারা থাকবেন, লটারি কীভাবে হবে, আর কী মাপবেন।'], link: 'openintro',
            quiz: [{ q: ['Why at the same time?', 'একই সময়ে কেন?'], right: ['So that weather and festivals hit both', 'যেন আবহাওয়া আর উৎসব দুই দলেই পড়ে'], wrong: [['To finish sooner', 'আগে শেষ করতে'], ['To save data', 'ডেটা বাঁচাতে']], why: ['Then only the version differs.', 'তখন তফাত শুধু ভার্সনে।'] },
                { q: ['Planned half and half, got 7,000 and 3,000.', 'কথা ছিল আধাআধি হবে, অথচ এক দলে ৭,০০০ আর আরেক দলে ৩,০০০।'], right: ['Do not trust the result, find the mistake', 'ফল বিশ্বাস নয়, ভুল খুঁজুন'], wrong: [['More data is better', 'বেশি ডেটা ভালো'], ['Take the larger group', 'বড় দলটি নিন']], why: ['Something other than chance has split them.', 'ভাগ্য নয়, অন্য কিছু ভাগ করেছে।'] }] },
        { id: 'p-values', title: ['What a p-value says and does not say', 'p-value কী বলে, কী বলে না'], min: 25,
            idea: [['Suppose both versions are really equal. How often would chance alone show a difference at least as large as yours? That is the p-value. 0.03 means: in 3 of 100 such cases. It is not the chance that you are right.', 'ধরুন দুটি ভার্সন আসলে একই রকম ভালো। তাহলে শুধু কপালগুণে আপনার দেখা তফাতের মতো বা তার চেয়ে বড় তফাত কতবার দেখা যেত? এটিই p-value। 0.03 মানে এমন হতো ১০০ বারের মধ্যে ৩ বার। আপনার কথা ঠিক হওয়ার সম্ভাবনা কত, p-value তা বলে না।'],
                ['"Significant" is not "important": with a million people, 0.1 percent more is significant and useless. So always give the size and the interval: "1.25 points more, between 0.2 and 2.3". And "not significant" means "we could not see it", not "there is none".', '“Significant” মানেই “গুরুত্বপূর্ণ” নয়। দশ লাখ মানুষ নিয়ে টেস্ট করলে মাত্র ০.১ শতাংশ তফাতও significant হয়, অথচ তাতে কোনো লাভ নেই। তাই সব সময় বলুন তফাত কত বড় আর সীমা কত: “১.২৫ শতাংশ-বিন্দু বেশি, ০.২ থেকে ২.৩-এর মধ্যে”। আর “not significant” মানে “তফাতটা আমরা ধরতে পারিনি”, “তফাত নেই” নয়।']],
            example: { code: `A  200 of 4,000 bought   5.00 %
B  250 of 4,000 bought   6.25 %

difference   +1.25 points
95 % range   +0.24 to +2.26
p            0.015

A  50 of 1,000    5 %
B  60 of 1,000    6 %
range        -1.0 to +3.0     p 0.33     "we cannot tell yet"`, note: ['The second test does not say that B is useless. It was too small to say anything.', 'দ্বিতীয় টেস্ট বলছে না যে B কোনো কাজের নয়। টেস্টটি এত ছোট ছিল যে কিছু বলাই যায় না।'] },
            mistakes: [['"p = 0.04, so B is better with 96 percent."', '“p = ০.০৪, তাই B ভালো হওয়ার সম্ভাবনা ৯৬ শতাংশ” ভাবা।'], ['Testing 20 things and celebrating the one with p < 0.05.', '২০টি জিনিস মেপে তার মধ্যে যেটির p < ০.০৫ এসেছে, শুধু সেটি নিয়ে উৎসব করা।']],
            task: ['Put both examples into a calculator. Then write each result in two sentences for a shop owner.', 'উদাহরণ দুটি একটি ক্যালকুলেটরে দিয়ে দেখুন। তারপর দোকানের মালিককে বোঝাতে দুই বাক্যে ফলটি লিখুন।'], link: 'abtools',
            quiz: [{ q: ['p = 0.40 means', 'p = ০.৪০ মানে'], right: ['chance alone often shows such a difference', 'শুধু কপালগুণেই এমন তফাত প্রায়ই দেখা যায়'], wrong: [['B is 40 percent better', 'B ৪০ শতাংশ ভালো'], ['there is surely no difference', 'নিশ্চিত তফাত নেই']], why: ['The data does not let you decide.', 'এই ডেটা দিয়ে সিদ্ধান্ত হয় না।'] },
                { q: ['You test 20 useless ideas at 0.05. How many "wins" by chance?', 'অকাজের ২০টি ভাবনা ০.০৫ সীমা ধরে টেস্ট করলেন। কপালগুণে কয়টি “জিতবে”?'], right: ['about 1', 'প্রায় ১টি'], wrong: ['0', '10'], why: ['20 × 0.05.', '২০ × ০.০৫।'] }] },
        { id: 'sample-size', title: ['How many people, decided before', 'কত মানুষ, আগেই ঠিক করুন'], min: 25,
            idea: [['Before the test decide the smallest change that is worth the work. Then calculate the number. A rule for shares: per group about 16 × p × (1 − p) ÷ d². From 5 to 6 percent needs about 8,000 people in each group. Half the difference needs four times as many.', 'টেস্ট শুরুর আগেই ঠিক করুন, অন্তত কত বড় বদল হলে কাজটা পোষাবে। তারপর হিসাব করুন কতজন লাগবে। শতাংশের জন্য মোটামুটি নিয়ম হলো, প্রতি দলে প্রায় 16 × p × (1 − p) ÷ d² জন। ৫ থেকে ৬ শতাংশ হওয়া ধরতে চাইলে প্রতি দলে লাগবে প্রায় ৮,০০০ জন। আর এর অর্ধেক তফাত ধরতে লাগবে চার গুণ।'],
                ['If you do not have so many people, do not run a tiny test and hope. Test a larger change, measure something that happens more often, or talk to ten users instead. Run whole weeks, because Friday is different from Monday.', 'এত মানুষ না থাকলে ছোট একটি টেস্ট চালিয়ে আশায় বসে থাকবেন না। বরং আরও বড় কোনো বদল পরীক্ষা করুন, এমন কিছু মাপুন যা বেশিবার ঘটে, বা দশজন ব্যবহারকারীর সঙ্গে কথা বলুন। আর পুরো পুরো সপ্তাহ ধরে চালান, কারণ শুক্রবার আর সোমবার এক রকম হয় না।']],
            example: { code: `now 5 %, wanted at least 6 %     d = 0.01
p (middle) = 0.055
16 * 0.055 * 0.945 / 0.0001 = 8,316 per group

our site: 600 visitors a day
2 * 8,316 / 600 = 28 days   -> run four whole weeks

only 7 % instead of 6 %?     d = 0.02 -> about 2,300 per group`, note: ['The 16 stands for the usual choice: 5 percent false alarm, 80 percent chance to see a real change.', '১৬ সংখ্যাটি এসেছে চালু একটি নিয়ম থেকে: মিথ্যা অ্যালার্ম বড়জোর ৫ শতাংশ, আর আসল তফাত থাকলে তা ধরার সম্ভাবনা ৮০ শতাংশ।'] },
            mistakes: [['Deciding the number after seeing the result.', 'ফল দেখে সংখ্যা ঠিক করা।'], ['Testing a small shade of blue with 300 visitors.', 'মাত্র ৩০০ জন দর্শক নিয়ে নীল রঙের একটু হালকা-গাঢ় পরীক্ষা করতে বসা।']],
            task: ['For your own project: how many visitors, which change, how many days? Is a test worth it?', 'নিজের একটি প্রজেক্ট ধরুন: কত দর্শক আসেন, কত বড় বদল ধরতে চান, কত দিন লাগবে? টেস্ট করাটা কি পোষাবে?'], link: 'abtools',
            quiz: [{ q: ['You want to see half as large a difference. You need', 'অর্ধেক ছোট তফাত ধরতে চান। লাগবে'], right: ['four times as many people', 'চার গুণ মানুষ'], wrong: [['half as many', 'অর্ধেক'], ['twice as many', 'দ্বিগুণ']], why: ['d is squared in the formula.', 'সূত্রে d-র বর্গ আছে।'] },
                { q: ['You have 200 visitors a month. Best way?', 'মাসে ২০০ দর্শক। ভালো উপায়?'], right: ['Talk to users', 'ব্যবহারকারীদের সঙ্গে কথা বলা'], wrong: [['Test button colours', 'বোতামের রং টেস্ট'], ['Stop measuring', 'মাপা বন্ধ করা']], why: ['A small test would see only noise.', 'ছোট টেস্ট করলে শুধু এলোমেলো ওঠানামাই চোখে পড়ত।'] }] },
        { id: 'peeking', title: ['Do not peek and stop', 'উঁকি দিয়ে থামবেন না'], min: 20,
            idea: [['The numbers wobble strongly at the beginning. If you look every day and stop at the first p < 0.05, chance has many tries. Then not 5 but often 20 to 30 of 100 useless changes look like a win.', 'টেস্টের শুরুতে সংখ্যাগুলো খুব ওঠানামা করে। আপনি যদি রোজ দেখেন আর p < 0.05 হওয়ামাত্র থেমে যান, তাহলে কপাল অনেকবার সুযোগ পায়। তখন অকাজের ১০০টি বদলের মধ্যে ৫টি নয়, প্রায়ই ২০ থেকে ৩০টিকে জয়ী মনে হয়।'],
                ['So fix the end before you start and write it down. Before that you may look only for damage: errors, a crash, much fewer sales. If you must decide early, there are methods for it (sequential tests), but then use them from the first day.', 'তাই কবে শেষ হবে, শুরুর আগেই ঠিক করে লিখে রাখুন। তার আগে শুধু ক্ষতি হচ্ছে কি না দেখবেন: এরর আসছে কি না, কিছু ভেঙে পড়ল কি না, বিক্রি অনেক কমে গেল কি না। আগেভাগে সিদ্ধান্ত নিতেই হলে তার জন্য আলাদা পদ্ধতি আছে, যাকে বলে sequential test। তবে সেটি প্রথম দিন থেকেই ব্যবহার করতে হবে।']],
            example: { code: `Test of A against A (both the same!)
day 1   p 0.62
day 2   p 0.19
day 3   p 0.04    <- "B wins, stop!"
day 5   p 0.21
day 14  p 0.77    <- the truth

Written before the start:
"We decide on 28 January with 8,316 per group.
 Stop earlier only if payment errors rise above 1 percent."`, note: ['Made-up numbers. Try it yourself in the lab: it happens surprisingly often.', 'এই সংখ্যাগুলো বানানো। ল্যাবে নিজে চালিয়ে দেখুন, এমন কত ঘন ঘন ঘটে তা দেখে অবাক হবেন।'] },
            mistakes: [['"Just two more days, then it will be significant."', '“আর দুই দিন, তাহলেই significant হবে।”'], ['Reporting only the tests that won.', 'শুধু জেতা টেস্টগুলোর কথা বলা।']],
            task: ['Simulate 200 tests of A against A in Python and stop at the first p < 0.05. How many "wins"?', 'Python দিয়ে A-র সঙ্গে A-রই ২০০টি টেস্ট সাজিয়ে চালান, আর প্রথমবার p < ০.০৫ হলেই থামুন। কয়টি “জয়” পেলেন?'], link: 'peeking',
            quiz: [{ q: ['What may you watch before the end?', 'শেষের আগে কী দেখা যায়?'], right: ['Damage such as errors', 'এররের মতো ক্ষতি'], wrong: [['Whether B already wins', 'B জিতছে কি না'], ['Nothing at all, not even crashes', 'কিছুই না, ক্র্যাশও না']], why: ['Protecting people comes first.', 'মানুষকে বাঁচানো আগে।'] },
                { q: ['Why does daily peeking bring false wins?', 'রোজ উঁকি দিলে ভুল জয় আসে কেন?'], right: ['Chance gets many tries', 'ভাগ্য অনেক সুযোগ পায়'], wrong: [['The server gets tired', 'সার্ভার ক্লান্ত হয়'], ['People notice it', 'মানুষ টের পায়']], why: ['Once in a while it dips under 0.05.', 'কোনো না কোনো দিন ০.০৫-এর নিচে নামে।'] }] }
    ],
    explain: [
        { id: 'answer-first', title: ['Answer first', 'আগে উত্তর'], min: 20,
            idea: [['Your reader has two minutes. So turn the story around: first the answer and the advice, then two or three reasons with numbers, then what you are not sure about. How you cleaned the data comes last, for those who ask.', 'আপনার লেখা পড়ার জন্য মানুষটির হাতে আছে দুই মিনিট। তাই গল্পটা উল্টে দিন। আগে উত্তর আর পরামর্শ, তারপর সংখ্যাসহ দুই-তিনটি কারণ, তারপর কোন ব্যাপারে আপনি নিশ্চিত নন। ডেটা কীভাবে পরিষ্কার করেছেন, সেটি একেবারে শেষে, যিনি জানতে চান তাঁর জন্য।'],
                ['Say how sure you are in plain words: how many people, which range, the largest weakness. That does not make you look weak. A person who names the weakness is believed next time as well.', 'কতটা নিশ্চিত, তা সহজ কথায় বলুন: কতজনের ডেটা, সীমা কত, আর সবচেয়ে বড় দুর্বলতা কোথায়। এতে আপনাকে দুর্বল মনে হবে না। যিনি নিজে থেকে দুর্বলতার কথা বলেন, পরের বারও মানুষ তাঁর কথাই বিশ্বাস করেন।']],
            example: { code: `To: shop owner
Close at 8 pm from Sunday to Wednesday. Stay open till 10 on the other days.

Why     Sunday to Wednesday the last two hours lose about 300 taka a day.
        Thursday to Saturday they earn about 1,400.
Sure?   8 weeks of receipts. Ramadan was not among them, so look again then.
Next    Try it for four weeks. I will compare on 1 March.

(Details and method on page 2)`, note: ['The owner can act after the first line.', 'শুধু প্রথম লাইনটি পড়েই মালিক কাজ শুরু করতে পারেন।'] },
            mistakes: [['Ten slides of method before the first result.', 'প্রথম ফলের আগে পদ্ধতির দশটি slide।'], ['"The data proves" where "suggests" would be right.', '“এমন ইঙ্গিত পাওয়া যায়” না লিখে “প্রমাণ হয়েছে” লেখা।']],
            task: ['Write your last analysis as five lines in this form. Read it to someone who knows nothing about it.', 'আপনার শেষ analysis-টি এই নিয়মে পাঁচ লাইনে লিখুন। তারপর বিষয়টি একেবারেই জানেন না এমন কাউকে পড়ে শোনান।'], link: 'gcert',
            quiz: [{ q: ['What is the first sentence?', 'প্রথম বাক্য কী?'], right: ['The advice', 'পরামর্শ'], wrong: [['How the file was loaded', 'ফাইল কীভাবে লোড হলো'], ['Your name and course', 'আপনার নাম ও কোর্স']], why: ['Then even a hurried reader has it.', 'তাড়ায় থাকা পাঠকও তখন সেটি পান।'] },
                { q: ['Why name the weakness yourself?', 'দুর্বলতা নিজে বলবেন কেন?'], right: ['It builds trust', 'এতে বিশ্বাস বাড়ে'], wrong: [['To lose the job', 'চাকরি হারাতে'], ['To fill the page', 'পাতা ভরতে']], why: ['The reader can judge the risk.', 'পাঠক ঝুঁকি বিচার করতে পারেন।'] }] },
        { id: 'cohorts', title: ['Cohorts: do people come back?', 'Cohort: মানুষ কি ফিরে আসেন?'], min: 25,
            idea: [['Total users always grow if you advertise. Whether people stay is seen in cohorts: all who began in January are one group. What share was still there after 1, 2 and 3 months? Read along the row for how they leave, and down the column for whether you improve.', 'বিজ্ঞাপন দিলে মোট ব্যবহারকারী সব সময়ই বাড়ে। কিন্তু তাঁরা থাকছেন কি না, তা বোঝা যায় cohort দেখে। জানুয়ারিতে যাঁরা এসেছেন, তাঁরা সবাই এক দল। ১, ২ আর ৩ মাস পরে তাঁদের কত ভাগ এখনো আছেন? সারি ধরে পড়লে দেখবেন মানুষ কীভাবে চলে যাচ্ছেন, আর কলাম ধরে পড়লে বুঝবেন আপনারা আগের চেয়ে ভালো করছেন কি না।'],
                ['If the curve becomes flat, some people have found a use. If it goes to zero, more adverts only fill a bucket with a hole. The youngest rows are not finished: leave empty what has not happened yet, never write 0 there.', 'রেখাটি একসময় সমান হয়ে গেলে বুঝবেন, কিছু মানুষের সত্যিই কাজে লাগছে। শূন্যে নেমে গেলে আরও বিজ্ঞাপন দেওয়া মানে ফুটো বালতিতে পানি ঢালা। নিচের নতুন সারিগুলো এখনো পূর্ণ হয়নি। যে মাস এখনো আসেনি, সেই ঘর খালি রাখুন, কখনো ০ লিখবেন না।']],
            example: { code: `started   people   month 1   month 2   month 3
Jan        400      40 %      22 %      20 %
Feb        900      31 %      15 %      13 %
Mar        500      45 %      30 %
Apr        520      47 %

Along Jan: falls, then flat at about 20
Down month 1: February was poor (large advert), since March better`, note: ['In February came many people, but not those who needed it.', 'ফেব্রুয়ারিতে অনেক মানুষ এসেছেন, কিন্তু যাঁদের এটি সত্যিই কাজে লাগে, তাঁরা নন।'] },
            mistakes: [['Showing only the number of all accounts ever made.', 'শুধু এ পর্যন্ত মোট কতটি অ্যাকাউন্ট খোলা হয়েছে, সেটি দেখানো।'], ['Zero in cells that lie in the future.', 'ভবিষ্যতের ঘরে শূন্য লেখা।']],
            task: ['Do the lab. Then write the SQL that gives the first month of each person.', 'ল্যাবটি করুন। তারপর এমন একটি SQL লিখুন, যা প্রত্যেক মানুষের প্রথম মাসটি বের করে।'], link: 'strata',
            quiz: [{ q: ['Reading down the column "month 1" shows', '“month 1” কলাম ধরে পড়লে দেখা যায়'], right: ['whether newer groups do better', 'নতুন দলগুলো ভালো করছে কি না'], wrong: [['the price', 'দাম'], ['how one group ends', 'এক দলের শেষ']], why: ['Every row is another start month.', 'প্রতি সারি আলাদা শুরুর মাস।'] },
                { q: ['200 began, 50 were active in month 2. Share?', 'শুরুতে ২০০ জন, দ্বিতীয় মাসে সক্রিয় আছেন ৫০ জন। হার কত?'], right: '25 %', wrong: ['50 %', '75 %'], why: ['50 / 200.', '৫০ / ২০০।'] }] },
        { id: 'privacy-ethics', title: ['Data are people', 'ডেটা মানে মানুষ'], min: 20,
            idea: [['Behind each row stands a person. Take only what the question needs. A name removed is not enough: birthday, sex and area together often point to one person. So make groups, for example age 20 to 29, and do not show groups of fewer than about ten.', 'প্রতিটি সারির পেছনে একজন মানুষ আছেন। তাই প্রশ্নের জন্য যতটুকু লাগে, শুধু ততটুকুই নিন। নাম মুছে দিলেই যথেষ্ট নয়, কারণ জন্মদিন, লিঙ্গ আর এলাকা মেলালে প্রায়ই একজনকেই চেনা যায়। তাই দল বানিয়ে দেখান, যেমন বয়স ২০ থেকে ২৯, আর কোনো দলে প্রায় দশজনের কম হলে সেটি দেখাবেন না।'],
                ['Ask also who can be hurt by a wrong result, and whether people agreed to this use. A public website is not permission for everything: read its rules before you collect. And do not paste personal data into an AI chat.', 'ভুল ফল এলে কার ক্ষতি হতে পারে, আর মানুষগুলো কি এই কাজে তাঁদের তথ্য ব্যবহারের অনুমতি দিয়েছেন, সেটিও ভাবুন। একটি ওয়েবসাইট সবার জন্য খোলা মানেই সব কিছু নেওয়ার অনুমতি আছে, তা নয়। ডেটা নেওয়ার আগে তাদের নিয়ম পড়ুন। আর কারও ব্যক্তিগত তথ্য AI চ্যাটে দেবেন না।']],
            example: { code: `Before                                    After
name, phone, birthday, village, illness   age group, district, illness

Table to publish
district   20-29   30-39
Sylhet       34      51
Bandarban    <10     12        <- hidden, only 2 people

Where is the raw file?  one protected folder, deleted after 6 months`, note: ['If a total stands beside it, the hidden number can be calculated. Hide a second one then.', 'পাশে মোট লেখা থাকলে বিয়োগ করেই লুকানো সংখ্যাটি বের করা যায়। তাই তখন আরও একটি সংখ্যা লুকাতে হয়।'] },
            mistakes: [['Sending the raw file by e-mail to ten people.', 'দশজনকে e-mail-এ raw ফাইল পাঠানো।'], ['A portfolio with real customer names.', 'আসল গ্রাহকের নামসহ পোর্টফোলিও।']],
            task: ['Take a table with personal columns that you made up. Reduce it until nobody could be found again.', 'ব্যক্তিগত তথ্যের কলামসহ বানানো একটি টেবিল নিন। কাউকে আর চেনা যায় না, এমন হওয়া পর্যন্ত একটু একটু করে তথ্য কমান।'], link: 'pda',
            quiz: [{ q: ['Name removed, birthday and village stay. Is the person safe?', 'নাম মুছে দিলেন, কিন্তু জন্মদিন আর গ্রামের নাম রয়ে গেল। মানুষটি কি নিরাপদ?'], right: ['No, they can often be found', 'না, প্রায়ই খুঁজে পাওয়া যায়'], wrong: [['Yes', 'হ্যাঁ'], ['Only on Sunday', 'শুধু রবিবার']], why: ['Together they are nearly a name.', 'দুটি মিলে প্রায় নামের সমান।'] },
                { q: ['A group has 2 people. In the public table you', 'একটি দলে ২ জন। খোলা টেবিলে আপনি'], right: ['write "<10"', '“<10” লিখবেন'], wrong: [['write 2 and the village', '২ আর গ্রামের নাম লিখবেন'], ['write their names', 'নাম লিখবেন']], why: ['Small groups give people away.', 'ছোট দলে মানুষ চেনা যায়।'] }] },
        { id: 'ds-portfolio', title: ['A portfolio of three questions', 'তিন প্রশ্নের পোর্টফোলিও'], min: 20,
            idea: [['Employers have seen the Titanic a thousand times. Take three questions from around you: bus times, vegetable prices, load shedding, results of your club. Own collected data, even 200 rows, shows more than a downloaded million.', 'চাকরিদাতারা Titanic-এর প্রজেক্ট হাজারবার দেখেছেন। তার বদলে নিজের চারপাশ থেকে তিনটি প্রশ্ন নিন: বাস কখন আসে, সবজির দাম, লোডশেডিং, বা আপনার ক্লাবের ফলাফল। নিজে জোগাড় করা ২০০টি সারিও নামিয়ে আনা দশ লাখ সারির চেয়ে বেশি কিছু প্রমাণ করে।'],
                ['Each project has one page: question, answer, chart, how sure, what you would do next, link to code and data source. Different strengths: one with SQL, one with a dashboard, one with an experiment or statistics. If your question becomes "what will happen?", go on to our AI and machine learning sector.', 'প্রতিটি প্রজেক্টের জন্য এক পাতা রাখুন: প্রশ্ন, উত্তর, চার্ট, কতটা নিশ্চিত, এরপর কী করতেন, আর কোড ও ডেটার লিংক। একেকটিতে একেক দক্ষতা দেখান: একটিতে SQL, একটিতে ড্যাশবোর্ড, একটিতে পরীক্ষা বা পরিসংখ্যান। আর আপনার প্রশ্ন যদি হয়ে যায় “সামনে কী হবে?”, তাহলে আমাদের AI ও মেশিন লার্নিং ক্যারিয়ারে চলে যান।']],
            example: { code: `1  Which bus stop is worst at 8 am?        own data, 240 rows
   SQL + one map-like bar chart
2  Vegetable prices before Eid             public prices, 3 years
   dashboard with date of update
3  Does a reminder SMS bring people back?  A/B test in our club, n = 180
   "We cannot tell yet, the range is -4 to +15 points"`, note: ['The third has no clear result. Told honestly, it is the strongest of the three.', 'তৃতীয়টির ফল পরিষ্কার নয়। কিন্তু সৎভাবে সেটি বলায় তিনটির মধ্যে এটিই সবচেয়ে জোরালো।'] },
            mistakes: [['Ten copied notebooks.', 'দশটি কপি করা নোটবুক।'], ['A link that asks for a login.', 'খুলতে লগইন লাগে এমন লিংক।']],
            task: ['Write your three questions today and begin to collect data for the first tomorrow.', 'আজই তিনটি প্রশ্ন লিখুন, আর কাল থেকেই প্রথমটির ডেটা জোগাড় শুরু করুন।'], link: 'reliefweb',
            quiz: [{ q: ['What impresses more?', 'কোনটি বেশি মন কাড়ে?'], right: ['200 own rows and a clear answer', 'নিজের ২০০ সারি আর পরিষ্কার উত্তর'], wrong: [['The Titanic again', 'আবার Titanic'], ['Forty open notebooks', 'চল্লিশটি আধা নোটবুক']], why: ['It shows the whole way of working.', 'এতে পুরো কাজের পথটা দেখা যায়।'] },
                { q: ['Your test had no clear result. In the portfolio you', 'টেস্টের ফল পরিষ্কার এল না। পোর্টফোলিওতে আপনি কী করবেন?'], right: ['say so and give the range', 'তা-ই বলবেন, সীমাটিও দেবেন'], wrong: [['change the numbers', 'সংখ্যা বদলাবেন'], ['hide it', 'লুকাবেন']], why: ['Honesty is the skill they look for.', 'সততাই সেই দক্ষতা, যা তাঁরা খোঁজেন।'] }] }
    ]
});
