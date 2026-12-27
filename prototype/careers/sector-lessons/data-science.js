// Lessons of the data-science sector. Format: careers/sector-lessons.js.
SectorLessons.add('data-science', {
    ask: [
        { id: 'decision-first', title: ['Start with the decision', 'সিদ্ধান্ত থেকে শুরু করুন'], min: 15,
            idea: [['"Please analyse our sales" is not a question yet. Ask back: what will you do differently when you know the answer? If nothing changes, the analysis is decoration. If the shop will open longer or shorter, you know exactly what to look for.', '“আমাদের বিক্রি একটু analyse করুন”, এটি এখনো প্রশ্ন নয়। জিজ্ঞেস করুন: উত্তর জানলে আপনি কী আলাদা করবেন? কিছু না বদলালে analysis শুধু সাজ। দোকান বেশি না কম সময় খোলা থাকবে, এটি ঠিক করতে হলে কী খুঁজবেন তা পরিষ্কার।'],
                ['There are four kinds of question. What happened? Why? What will happen? What should we do? Each is harder than the one before. Say which one you can answer with the data you have, and do not sell the first as the fourth.', 'প্রশ্ন চার রকম। কী হয়েছে? কেন? কী হবে? কী করা উচিত? প্রতিটি আগেরটির চেয়ে কঠিন। হাতের data দিয়ে কোনটির উত্তর দিতে পারবেন বলুন, আর প্রথমটিকে চতুর্থটি বলে চালাবেন না।']],
            example: { code: `Request    "Analyse our sales."
Decision   Keep the shop open until 10 pm or close at 8 pm?
Question   How much profit comes between 8 and 10, minus staff and power?
Data       receipts with time, for 8 weeks; cost per hour
Rule       Stay open if the profit is over 500 taka on most evenings`, note: ['The rule is written before the numbers are known. Then nobody can bend it afterwards.', 'সংখ্যা জানার আগেই নিয়মটি লেখা। পরে কেউ আর সুবিধামতো বদলাতে পারে না।'] },
            mistakes: [['Opening the file before the question is clear.', 'প্রশ্ন পরিষ্কার হওয়ার আগেই ফাইল খোলা।'], ['Answering an interesting question that nobody asked.', 'কেউ জানতে চায়নি এমন মজার প্রশ্নের উত্তর দেওয়া।']],
            task: ['Take three wishes such as "more students". Write decision, question, data and rule for each.', '“আরও ছাত্র চাই”-এর মতো তিনটি চাওয়া নিন। প্রতিটির সিদ্ধান্ত, প্রশ্ন, data ও নিয়ম লিখুন।'], link: 'roadmap',
            quiz: [{ q: ['What do you ask first?', 'প্রথমে কী জিজ্ঞেস করবেন?'], right: ['What will you do with the answer?', 'উত্তর দিয়ে কী করবেন?'], wrong: [['Which colour do you like?', 'কোন রং পছন্দ?'], ['How large is the file?', 'ফাইল কত বড়?']], why: ['The decision shows what matters.', 'সিদ্ধান্তই বলে দেয় কোনটি জরুরি।'] },
                { q: ['"Why did sales fall?" is which kind?', '“বিক্রি কমল কেন?” কোন ধরনের প্রশ্ন?'], right: ['Looking for a reason', 'কারণ খোঁজা'], wrong: [['Only describing', 'শুধু বর্ণনা'], ['Predicting', 'ভবিষ্যৎ বলা']], why: ['It is harder than saying that they fell.', '“কমেছে” বলার চেয়ে এটি কঠিন।'] }] },
        { id: 'define-metric', title: ['Define the number in one sentence', 'সংখ্যাটির মানে এক বাক্যে'], min: 20,
            idea: [['"Active users" can mean opened the app, bought something, or logged in once this year. Three teams, three numbers, one quarrel. So write: what is counted, in which time, and what is left out.', '“Active user” মানে হতে পারে অ্যাপ খুলেছেন, কিছু কিনেছেন, বা বছরে একবার login করেছেন। তিন দল, তিন সংখ্যা, এক ঝগড়া। তাই লিখুন: কী গোনা হয়, কোন সময়ে, আর কী বাদ।'],
                ['Prefer rates to totals: 500 complaints from 1,000 orders is not the same as 500 from 100,000. And take a second number that must not get worse. If you only count quick answers, answers become short and useless.', 'মোট সংখ্যার চেয়ে হার ভালো: ১,০০০ order-এ ৫০০ অভিযোগ আর ১,০০,০০০-এ ৫০০ এক নয়। সঙ্গে আরেকটি সংখ্যা রাখুন, যা খারাপ হওয়া চলবে না। শুধু দ্রুত উত্তর গুনলে উত্তর ছোট আর অকাজের হয়ে যায়।']],
            example: { code: `Metric   Weekly active learners
Counts   different people who finished at least one lesson
Time     Monday 00:00 to Sunday 24:00, Dhaka time
Leaves   out our own team and test accounts
Guard    share of lessons passed must not fall

opened the app      4,200
started a lesson    1,900
finished a lesson   1,150   <- our number`, note: ['4,200 looks better on a slide. 1,150 is what the word "learner" promises.', '৪,২০০ slide-এ সুন্দর দেখায়। “Learner” শব্দটি আসলে ১,১৫০-এর কথা বলে।'] },
            mistakes: [['Changing the definition and not telling anyone.', 'কাউকে না বলে সংজ্ঞা বদলানো।'], ['Counting days in another time zone.', 'অন্য time zone-এ দিন গোনা।']],
            task: ['Define "late delivery", "good student" and "loyal customer" in the form above.', 'ওপরের মতো করে “দেরি delivery”, “ভালো ছাত্র” আর “নিয়মিত গ্রাহক”-এর সংজ্ঞা লিখুন।'], link: 'gcert',
            quiz: [{ q: ['A: 30 of 1,000 returned. B: 50 of 5,000. Which is worse?', 'A: ১,০০০-এ ৩০ ফেরত। B: ৫,০০০-এ ৫০। কোনটি বেশি খারাপ?'], right: 'A', wrong: ['B', ['Equal', 'সমান']], why: ['3 percent against 1 percent.', '৩ শতাংশ আর ১ শতাংশ।'] },
                { q: ['What is a guard metric for?', 'Guard সংখ্যা কেন?'], right: ['To see if the goal does harm elsewhere', 'লক্ষ্য অন্য কোথাও ক্ষতি করছে কি না দেখতে'], wrong: [['To protect the server', 'Server রক্ষা করতে'], ['To look better', 'ভালো দেখাতে']], why: ['People change what is measured.', 'যা মাপা হয়, মানুষ সেটিই বদলায়।'] }] },
        { id: 'one-row', title: ['One row is one what?', 'এক সারি মানে একটি কী?'], min: 15,
            idea: [['Before any sum say: one row is one order, or one product in an order, or one customer per day. If a customer has three rows and you count rows, you have three customers. A great many wrong totals begin here.', 'যোগ করার আগে বলুন: এক সারি মানে একটি order, নাকি order-এর একটি পণ্য, নাকি দিনে একজন গ্রাহক। একজনের তিন সারি থাকলে সারি গুনলে তিনজন হয়ে যায়। বহু ভুল যোগফলের শুরু এখানেই।'],
                ['Check it: is the id unique? COUNT(*) against COUNT(DISTINCT id) tells you in a second. Then look at the smallest and largest date, the number of rows per day and a few rows with your own eyes.', 'মিলিয়ে দেখুন: id কি একবারই আছে? COUNT(*) আর COUNT(DISTINCT id) এক সেকেন্ডেই বলে দেয়। তারপর প্রথম আর শেষ তারিখ, দিনে কত সারি, আর কয়েকটি সারি নিজের চোখে দেখুন।']],
            example: { code: `order_id  product  order_total
101       rice             900
101       oil              900
102       salt              60

SUM(order_total) = 1860     wrong, order 101 counted twice
COUNT(*) = 3   COUNT(DISTINCT order_id) = 2

One row is one product in one order. The true total is 960.`, note: ['The column belongs to the order, the row to the product.', 'কলামটি order-এর, সারিটি পণ্যের।'] },
            mistakes: [['Trusting the file name instead of looking.', 'না দেখে ফাইলের নামে বিশ্বাস করা।'], ['Averaging averages of groups of different size.', 'আলাদা মাপের দলের গড়ের আবার গড় করা।']],
            task: ['Download a public table. Write "one row is one ..." and prove it with two counts.', 'খোলা একটি table নামান। “এক সারি মানে একটি ...” লিখে দুটি গণনায় প্রমাণ করুন।'], link: 'reliefweb',
            quiz: [{ q: ['COUNT(*) is 900, COUNT(DISTINCT customer) 300. One row is', 'COUNT(*) ৯০০, COUNT(DISTINCT customer) ৩০০। এক সারি'], right: ['not one customer', 'একজন গ্রাহক নয়'], wrong: [['one customer', 'একজন গ্রাহক'], ['always wrong', 'সব সময় ভুল']], why: ['Customers appear about three times.', 'গ্রাহক গড়ে তিনবার এসেছেন।'] },
                { q: ['Class A: 10 people, average 80. Class B: 40 people, average 60. Together?', 'A: ১০ জন, গড় ৮০। B: ৪০ জন, গড় ৬০। একসঙ্গে?'], right: '64', wrong: ['70', '140'], why: ['(800 + 2400) / 50.', '(৮০০ + ২৪০০) / ৫০।'] }] },
        { id: 'who-is-missing', title: ['Who is missing?', 'কে বাদ পড়ল?'], min: 20,
            idea: [['Every data set was made by somebody in some way. An online survey does not reach people without internet. Reviews come from the very happy and the very angry. Data on finished courses says nothing about those who gave up. Ask: who could not appear here at all?', 'প্রতিটি data কেউ না কেউ কোনোভাবে জোগাড় করেছে। Online survey internet ছাড়া মানুষের কাছে যায় না। Review লেখেন খুব খুশি আর খুব রাগী মানুষ। শেষ করা কোর্সের data বলে না কারা ছেড়ে দিলেন। ভাবুন: কারা এখানে আসতেই পারতেন না?'],
                ['In the second world war people looked at the holes in planes that came back and wanted to protect those places. Abraham Wald said: protect the others, for planes hit there did not return. More data of the same kind does not repair such a gap.', 'দ্বিতীয় বিশ্বযুদ্ধে ফিরে আসা বিমানের গর্ত দেখে সেসব জায়গা শক্ত করার কথা ওঠে। Abraham Wald বলেন: বাকি জায়গা শক্ত করুন, সেখানে গুলি লাগা বিমান ফেরেইনি। একই ধরনের আরও data আনলেও এমন ফাঁক ভরে না।']],
            example: { code: `Question   Are people happy with our bus app?
Data       4,100 ratings inside the app, average 4.4

Missing    people without a smartphone
           people who could not log in
           people who deleted it after one day

Better     ask 60 people at three bus stops, morning and evening`, note: ['60 well chosen people can say more than 4,100 that chose themselves.', 'ভালো করে বাছা ৬০ জন অনেক সময় নিজে থেকে আসা ৪,১০০ জনের চেয়ে বেশি বলে।'] },
            mistakes: [['"We have millions of rows, so it is representative."', '“লাখ লাখ সারি আছে, তাই সবার কথা” ভাবা।'], ['Writing "people think" when you asked your friends.', 'বন্ধুদের জিজ্ঞেস করে “মানুষ মনে করে” লেখা।']],
            task: ['For three data sets write who is missing and in which direction that pushes the result.', 'তিনটি data-র জন্য লিখুন কারা নেই, আর তাতে ফল কোন দিকে সরে।'], link: 'openintro',
            quiz: [{ q: ['A survey sent by e-mail about internet access. The problem?', 'Internet আছে কি না জানতে e-mail-এ survey। সমস্যা?'], right: ['People without internet cannot answer', 'যাদের internet নেই তারা উত্তর দিতে পারেন না'], wrong: [['E-mail is slow', 'E-mail ধীর'], ['Too few colours', 'রং কম']], why: ['The most important group is invisible.', 'সবচেয়ে জরুরি দলটিই দেখা যায় না।'] },
                { q: ['Does ten times more of the same data help?', 'একই রকম দশ গুণ data আনলে কি ঠিক হয়?'], right: ['No, the gap stays', 'না, ফাঁক থেকেই যায়'], wrong: [['Yes, always', 'হ্যাঁ, সব সময়'], ['Yes, at night', 'হ্যাঁ, রাতে']], why: ['The way of collecting is the same.', 'জোগাড়ের পথ একই থাকে।'] }] }
    ],
    sql: [
        { id: 'filter-group', title: ['Filter, group, count', 'বাছা, ভাগ করা, গোনা'], min: 25,
            idea: [['Most questions of an office are one pattern: WHERE chooses rows, GROUP BY makes piles, COUNT, SUM and AVG describe each pile, HAVING chooses piles, ORDER BY sorts. The database works in this order and not in the order you write.', 'অফিসের বেশির ভাগ প্রশ্ন একই ছাঁচের: WHERE সারি বাছে, GROUP BY দল করে, COUNT, SUM ও AVG প্রতি দলের হিসাব দেয়, HAVING দল বাছে, ORDER BY সাজায়। Database এই ক্রমেই কাজ করে, আপনার লেখার ক্রমে নয়।'],
                ['So WHERE cannot use a sum, because the piles do not exist yet. Read each query aloud: "from the orders of January, per city, the number and total, only cities with over 100, largest first". If you cannot say it, it is not clear yet.', 'তাই WHERE-এ যোগফল চলে না, তখনো দলই তৈরি হয়নি। Query মুখে পড়ুন: “জানুয়ারির order থেকে, শহর ধরে, সংখ্যা ও মোট, শুধু ১০০-র বেশি হলে, বড় থেকে ছোট”। বলতে না পারলে এখনো পরিষ্কার নয়।']],
            example: { code: `SELECT city, COUNT(*) AS orders, SUM(total) AS taka
FROM orders
WHERE ordered_at >= '2027-01-01' AND ordered_at < '2027-02-01'
GROUP BY city
HAVING COUNT(*) > 100
ORDER BY taka DESC;

Dhaka        1840   912000
Chattogram    610   355000`, note: ['< the first of February is safer than <= 31 January, which can lose the last day.', '“< ১ ফেব্রুয়ারি” নিরাপদ, “<= ৩১ জানুয়ারি”-তে শেষ দিনের বেশির ভাগ হারাতে পারে।'] },
            mistakes: [['WHERE SUM(total) > 1000.', 'WHERE SUM(total) > 1000 লেখা।'], ['A column in SELECT that is neither grouped nor summed.', 'SELECT-এ এমন কলাম, যা group-ও নয়, যোগফলও নয়।']],
            task: ['Do the exercises up to lesson 10 of SQLBolt. Then write three questions about your own life as queries.', 'SQLBolt-এর ১০ নম্বর পাঠ পর্যন্ত করুন। তারপর নিজের জীবনের তিনটি প্রশ্ন query হিসেবে লিখুন।'], link: 'sqlbolt',
            quiz: [{ q: ['Only cities with more than 100 orders. Where?', 'শুধু ১০০-র বেশি order-এর শহর। কোথায় লিখবেন?'], right: 'HAVING', wrong: ['WHERE', 'ORDER BY'], why: ['It is a condition on groups.', 'শর্তটি দলের ওপর।'] },
                { q: ['Which runs first?', 'কোনটি আগে চলে?'], right: 'WHERE', wrong: ['SELECT', 'HAVING'], why: ['Rows are chosen before grouping.', 'ভাগের আগে সারি বাছা হয়।'] }] },
        { id: 'joins', title: ['JOIN and the rows that disappear', 'JOIN, আর হারিয়ে যাওয়া সারি'], min: 25,
            idea: [['JOIN connects tables by a shared id. The normal JOIN keeps only rows with a partner. A customer without orders silently disappears. LEFT JOIN keeps everyone on the left and fills with NULL.', 'JOIN একই id দিয়ে table জোড়ে। সাধারণ JOIN শুধু জোড়া পাওয়া সারি রাখে। Order নেই এমন গ্রাহক চুপচাপ উধাও। LEFT JOIN বাঁ দিকের সবাইকে রাখে, না পেলে NULL বসায়।'],
                ['After each join count the rows. Fewer than before? Someone was lost. More? One row found several partners and your sums are too large. Write down how many you expect before you run it.', 'প্রতি join-এর পরে সারি গুনুন। কমেছে? কেউ হারিয়েছে। বেড়েছে? এক সারি কয়েকটি জোড়া পেয়েছে, যোগফল বেশি আসবে। চালানোর আগে কত আশা করেন লিখে রাখুন।']],
            example: { code: `customer: Rina, Karim, Mita        orders: Rina 500, Rina 200, Karim 90

SELECT c.name, COALESCE(SUM(o.total), 0) AS taka
FROM customer c
LEFT JOIN orders o ON o.customer_id = c.id
GROUP BY c.id, c.name;

Rina   700
Karim   90
Mita     0      <- with JOIN this line would be missing`, note: ['Average per customer: 263 with Mita, 395 without. The question decides which is right.', 'গ্রাহকপ্রতি গড়: মিতাসহ ২৬৩, ছাড়া ৩৯৫। কোনটি ঠিক, তা প্রশ্নই বলে।'] },
            mistakes: [['A condition on the right table in WHERE after a LEFT JOIN. Put it into ON.', 'LEFT JOIN-এর পরে ডান table-এর শর্ত WHERE-এ দেওয়া। ON-এ দিন।'], ['Joining by name. There are two Rinas.', 'নাম দিয়ে join করা। রিনা দুজন আছেন।']],
            task: ['Find all customers without an order in the last 30 days. Then count the rows before and after the join.', 'গত ৩০ দিনে order নেই এমন সব গ্রাহক বের করুন। তারপর join-এর আগে ও পরে সারি গুনুন।'], link: 'sqljoins',
            quiz: [{ q: ['After the join you have more rows than orders. Why?', 'Join-এর পরে order-এর চেয়ে সারি বেশি। কেন?'], right: ['Some rows found several partners', 'কিছু সারি একাধিক জোড়া পেয়েছে'], wrong: [['The database is broken', 'Database নষ্ট'], ['NULL was added', 'NULL যোগ হয়েছে']], why: ['Then sums count twice.', 'তখন যোগফল দুবার গোনে।'] },
                { q: ['Customers who never ordered: which join?', 'কখনো order না করা গ্রাহক: কোন join?'], right: ['LEFT JOIN and look for NULL', 'LEFT JOIN করে NULL খোঁজা'], wrong: ['JOIN', ['No join, only LIMIT', 'Join ছাড়া শুধু LIMIT']], why: ['JOIN throws exactly them away.', 'JOIN ঠিক তাঁদেরই বাদ দেয়।'] }] },
        { id: 'window-functions', title: ['Windows: compare with the neighbours', 'Window: পাশের সারির সঙ্গে তুলনা'], min: 30,
            idea: [['GROUP BY folds rows together. A window function leaves all rows and adds a number beside them: rank in the city, running total, last month\'s value. OVER opens the window, PARTITION BY starts anew per group, ORDER BY gives the order.', 'GROUP BY সারি মিশিয়ে দেয়। Window function সব সারি রেখে পাশে একটি সংখ্যা বসায়: শহরে rank, চলমান যোগফল, গত মাসের মান। OVER window খোলে, PARTITION BY প্রতি দলে নতুন করে শুরু করে, ORDER BY ক্রম দেয়।'],
                ['Three appear in every interview: the best N per group with ROW_NUMBER, the change to the time before with LAG, and a running total with SUM. Choose from the result in an outer query, because WHERE cannot see the window.', 'প্রায় সব interview-তে তিনটি আসে: প্রতি দলে সেরা N, ROW_NUMBER দিয়ে। আগের সময়ের তুলনায় বদল, LAG দিয়ে। চলমান যোগফল, SUM দিয়ে। ফল থেকে বাছুন বাইরের query-তে, কারণ WHERE window দেখতে পায় না।']],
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
WHERE n <= 3;`, note: ['100.0 and not 100, or whole numbers cut the result in many databases.', '100 নয়, 100.0 লিখুন, না হলে অনেক database-এ ভগ্নাংশ কেটে যায়।'] },
            mistakes: [['Forgetting ORDER BY in LAG.', 'LAG-এ ORDER BY দিতে ভোলা।'], ['ROW_NUMBER with equal values. Use RANK if both should be first.', 'সমান মানে ROW_NUMBER। দুজনই প্রথম হলে RANK নিন।']],
            task: ['Solve one question for each of the three patterns and explain it aloud, as in an interview.', 'তিন ছাঁচের প্রতিটির একটি প্রশ্ন সমাধান করুন, আর interview-র মতো মুখে বোঝান।'], link: 'datalemur',
            quiz: [{ q: ['The newest order of each customer. Which function?', 'প্রতি গ্রাহকের সবচেয়ে নতুন order। কোন function?'], right: 'ROW_NUMBER()', wrong: ['COUNT()', 'LOWER()'], why: ['Number per customer by date, take 1.', 'তারিখ ধরে নম্বর দিন, ১ নিন।'] },
                { q: ['What does a window do with the rows?', 'Window সারিগুলোর কী করে?'], right: ['It keeps them all', 'সব রাখে'], wrong: [['It folds them', 'মিশিয়ে দেয়'], ['It deletes doubles', 'দ্বিগুণগুলো মোছে']], why: ['It only adds a column.', 'শুধু একটি কলাম যোগ করে।'] }] },
        { id: 'null-traps', title: ['NULL: the unknown value', 'NULL: অজানা মান'], min: 20,
            idea: [['NULL is not zero and not empty. It means "we do not know". Is unknown equal to unknown? We do not know. So NULL = NULL is not true, and you must write IS NULL.', 'NULL শূন্য নয়, খালি লেখাও নয়। এর মানে “জানি না”। অজানা কি অজানার সমান? জানি না। তাই NULL = NULL সত্যি নয়, লিখতে হয় IS NULL।'],
                ['It hides rows: WHERE city <> \'Dhaka\' also drops those without a city. AVG leaves NULL out, COUNT(column) too, COUNT(*) does not. And NOT IN with a list that holds one NULL gives nothing at all. Before filling with 0 ask what it means: a mark of 0 is not a missing exam.', 'এটি সারি লুকায়: WHERE city <> \'Dhaka\' শহর না থাকা সারিও বাদ দেয়। AVG আর COUNT(column) NULL ধরে না, COUNT(*) ধরে। আর NOT IN-এর তালিকায় একটি NULL থাকলে কিছুই আসে না। ০ বসানোর আগে ভাবুন: ০ নম্বর পাওয়া আর পরীক্ষা না দেওয়া এক নয়।']],
            example: { code: `mark: 80, 60, NULL, 40

COUNT(*)                 4
COUNT(mark)              3
AVG(mark)               60
AVG(COALESCE(mark, 0))  45

WHERE mark < 50          -> only 40, the NULL is not there
WHERE mark < 50 OR mark IS NULL`, note: ['60 or 45? Write in the report how many did not sit the exam.', '৬০ না ৪৫? কতজন পরীক্ষা দেননি, report-এ তা লিখুন।'] },
            mistakes: [['WHERE phone = NULL.', 'WHERE phone = NULL লেখা।'], ['Quietly turning missing into 0.', 'চুপচাপ না থাকা মানকে ০ করা।']],
            task: ['Take a table with gaps. Calculate one average in three ways and write which is honest for which question.', 'ফাঁকা ঘর আছে এমন table নিন। একটি গড় তিনভাবে বের করুন, কোন প্রশ্নে কোনটি সৎ লিখুন।'], link: 'strata',
            quiz: [{ q: ['How do you find rows without a phone?', 'ফোন নেই এমন সারি কীভাবে খুঁজবেন?'], right: 'phone IS NULL', wrong: ['phone = NULL', "phone = 'NULL'"], why: ['A comparison with NULL is never true.', 'NULL-এর সঙ্গে তুলনা কখনো সত্যি হয় না।'] },
                { q: ['Values 10, NULL, 20. AVG?', 'মান ১০, NULL, ২০। AVG কত?'], right: '15', wrong: ['10', 'NULL'], why: ['The NULL is left out.', 'NULL বাদ যায়।'] }] }
    ],
    clean: [
        { id: 'spreadsheets', title: ['Spreadsheets: pivot and lookup', 'Spreadsheet: pivot ও lookup'], min: 25,
            idea: [['Offices live on spreadsheets, so be good at them. A pivot table groups and sums by dragging: rows city, columns month, values sum of total. XLOOKUP brings a value from another table, like a small join.', 'অফিস চলে spreadsheet-এ, তাই এতে দক্ষ হোন। Pivot table টেনে টেনেই ভাগ আর যোগ করে: সারিতে শহর, কলামে মাস, মানে মোট। XLOOKUP অন্য table থেকে মান আনে, ছোট join-এর মতো।'],
                ['Four rules save you: one header row, one kind of thing per column, no merged cells, never colour as data. Keep raw data, calculation and result on separate sheets. And move to SQL or Python when it gets slow or the same work comes every week.', 'চারটি নিয়ম বাঁচায়: একটিই header সারি, এক কলামে এক ধরনের জিনিস, জোড়া cell নয়, রং দিয়ে তথ্য নয়। Raw data, হিসাব আর ফল আলাদা sheet-এ রাখুন। ধীর হলে বা প্রতি সপ্তাহে একই কাজ এলে SQL বা Python-এ যান।']],
            example: { code: `=XLOOKUP(A2, products!A:A, products!C:C, "not found")
=SUMIFS(sales!D:D, sales!B:B, "Dhaka", sales!A:A, ">="&DATE(2027,1,1))
=TRIM(A2)

Pivot   Rows: city   Columns: month   Values: sum of total
Check   sum of the pivot = sum of the column in the raw sheet`, note: ['"not found" is better than an empty cell that nobody notices.', 'কেউ খেয়াল করে না এমন খালি ঘরের চেয়ে “not found” ভালো।'] },
            mistakes: [['Sorting one column without the others. The rows are then mixed for ever.', 'শুধু এক কলাম সাজানো। তখন সারিগুলো চিরকালের মতো গুলিয়ে যায়।'], ['A typed number in the middle of formulas.', 'Formula-র মাঝে হাতে লেখা সংখ্যা।']],
            task: ['Build a pivot from 200 rows and check its total by a second way.', '২০০ সারি থেকে pivot বানিয়ে মোটটি অন্যভাবে মিলিয়ে দেখুন।'], link: 'powerbi',
            quiz: [{ q: ['Sales per city and month in a minute?', 'এক মিনিটে শহর আর মাস ধরে বিক্রি?'], right: ['Pivot table', 'Pivot table'], wrong: [['Merged cells', 'জোড়া cell'], ['Colouring rows', 'সারি রং করা']], why: ['It groups and sums for you.', 'এটি নিজেই ভাগ আর যোগ করে।'] },
                { q: ['When do you leave the spreadsheet?', 'Spreadsheet কখন ছাড়বেন?'], right: ['When the same work comes every week', 'প্রতি সপ্তাহে একই কাজ এলে'], wrong: [['Never', 'কখনো না'], ['After ten rows', 'দশ সারির পরে']], why: ['Code repeats it without mistakes of the hand.', 'Code হাতের ভুল ছাড়াই আবার করে।'] }] },
        { id: 'pandas-start', title: ['pandas: tables in Python', 'pandas: Python-এ table'], min: 30,
            idea: [['pandas gives Python a table, the DataFrame. Read a file, look at it, choose, group, join: the same ideas as in SQL. The first four commands are always shape, head, dtypes and isna().sum(). They take a minute and find half of all trouble.', 'pandas Python-কে দেয় একটি table, DataFrame। ফাইল পড়া, দেখা, বাছা, ভাগ করা, join: সব SQL-এর মতোই। প্রথম চারটি command সব সময় shape, head, dtypes আর isna().sum()। এক মিনিটেই অনেক ঝামেলা ধরা পড়ে।'],
                ['Write steps one below the other and give each a reason. merge has a helper that few know: validate="many_to_one" stops at once if the right side has doubles. That is the check for multiplied rows, built in.', 'ধাপগুলো একটির নিচে একটি লিখুন, প্রতিটির কারণসহ। merge-এর একটি কম জানা সাহায্য আছে: validate="many_to_one" ডান দিকে একই জিনিস দুবার থাকলে সঙ্গে সঙ্গে থামে। সারি বেড়ে যাওয়ার পরীক্ষা এর ভেতরেই আছে।']],
            example: { code: `import pandas as pd
sales = pd.read_csv("sales.csv", dtype={"phone": "string"},
                    parse_dates=["day"])
print(sales.shape, sales.dtypes, sales.isna().sum())

result = (sales[sales["total"] > 0]
          .merge(shops, on="shop_id", how="left", validate="many_to_one")
          .groupby("city", as_index=False)["total"].agg(["count", "sum"])
          .sort_values("sum", ascending=False))`, note: ['Without dtype the phone 0171... becomes a number and loses its zero.', 'dtype না দিলে 0171... সংখ্যা হয়ে যায়, সামনের শূন্য হারায়।'] },
            mistakes: [['Going through rows with a for loop.', 'for loop দিয়ে সারি ধরে ধরে যাওয়া।'], ['Running notebook cells in a random order. Restart and run all before you share.', 'Notebook-এর cell এলোমেলো চালানো। দেওয়ার আগে restart করে সব চালান।']],
            task: ['Answer three of your SQL questions again with pandas. Are the numbers equal?', 'আপনার তিনটি SQL প্রশ্নের উত্তর আবার pandas দিয়ে বের করুন। সংখ্যা কি মেলে?'], link: 'pandas',
            quiz: [{ q: ['Which shows missing values per column?', 'প্রতি কলামে কত মান নেই, কোনটি দেখায়?'], right: 'df.isna().sum()', wrong: ['df.head()', 'df.shape'], why: ['It counts the gaps.', 'এটি ফাঁকগুলো গোনে।'] },
                { q: ['What does validate="many_to_one" protect against?', 'validate="many_to_one" কী থেকে বাঁচায়?'], right: ['Rows that multiply in the join', 'Join-এ সারি বেড়ে যাওয়া'], wrong: [['A virus', 'Virus'], ['Slow internet', 'ধীর internet']], why: ['Each shop may appear only once on the right.', 'ডান দিকে প্রতি দোকান একবারই থাকতে পারে।'] }] },
        { id: 'types-missing', title: ['Types, dates and gaps', 'Type, তারিখ ও ফাঁক'], min: 25,
            idea: [['"1,200" is a text, a price written with Bangla digits too, and 03/04 is March or April. Turn things into the right type on purpose and look at what could not be turned. errors="coerce" makes these empty, so count them. Do not let them vanish.', '“1,200” আসলে লেখা, “১২০০”-ও। 03/04 মার্চ না এপ্রিল? নিজে থেকে ঠিক type-এ বদলান, আর কোনগুলো বদলায়নি দেখুন। errors="coerce" সেগুলো খালি করে, তাই গুনে নিন। চুপচাপ হারাতে দেবেন না।'],
                ['For gaps first ask why. Forgotten by chance? A broken device on one day? Or people who did not want to say their income? The last kind changes your result. Then choose: leave out, fill, or keep as an own group "not given". Write down what you did and to how many.', 'ফাঁক দেখলে আগে কারণ খুঁজুন। ভুলে বাদ? একদিন যন্ত্র নষ্ট? নাকি মানুষ আয় বলতে চাননি? শেষেরটি ফল বদলে দেয়। তারপর বাছুন: বাদ দেওয়া, ভরা, বা “জানাননি” নামে আলাদা দল। কী করেছেন আর কয়টিতে, লিখে রাখুন।']],
            example: { code: `raw = df["price"]
df["price"] = pd.to_numeric(raw.str.replace(",", ""), errors="coerce")
bad = raw[df["price"].isna() & raw.notna()]
print(len(bad), bad.unique()[:5])      # 7 ['free' 'ask' '12o0' ...]

df["day"] = pd.to_datetime(df["day"], format="%d/%m/%Y")

df["income_given"] = df["income"].notna()     # keep the fact`, note: ['"12o0" has a letter o in it. You find it only because you looked at what was lost.', '“12o0”-তে একটি ইংরেজি o আছে। যা হারাল তা দেখেছেন বলেই ধরা পড়ল।'] },
            mistakes: [['Letting the computer guess the date format.', 'তারিখের ধরন কম্পিউটারকে আন্দাজ করতে দেওয়া।'], ['Filling every gap with the mean. The spread becomes too small.', 'সব ফাঁকে গড় বসানো। ছড়ানোটা তখন কম দেখায়।']],
            task: ['Clean a column with prices that people typed by hand. Report how many could not be read and why.', 'মানুষের হাতে লেখা দামের একটি কলাম পরিষ্কার করুন। কয়টি পড়া যায়নি, কেন, লিখুন।'], link: 'klearn',
            quiz: [{ q: ['Rich people leave out their income. You drop these rows. The average', 'ধনীরা আয় লেখেন না। সারিগুলো বাদ দিলেন। গড়'], right: ['becomes too low', 'আসলের চেয়ে কম হয়'], wrong: [['becomes too high', 'বেশি হয়'], ['stays right', 'ঠিক থাকে']], why: ['The high values are missing.', 'বড় মানগুলোই নেই।'] },
                { q: ['What do you do after errors="coerce"?', 'errors="coerce"-এর পরে কী করবেন?'], right: ['Look at what became empty', 'কোনগুলো খালি হলো দেখব'], wrong: [['Nothing', 'কিছু না'], ['Delete the file', 'ফাইল মুছব']], why: ['There lie the typing errors.', 'টাইপের ভুলগুলো সেখানেই।'] }] },
        { id: 'duplicates-outliers', title: ['Doubles, strange values and the raw file', 'দুবার থাকা, অদ্ভুত মান ও raw ফাইল'], min: 25,
            idea: [['Two equal rows can be a mistake or two real purchases. So first say what makes a row unique, for example receipt number and product. Then decide which one to keep, usually the newest.', 'দুটি একই সারি ভুলও হতে পারে, আবার সত্যিকারের দুটি কেনাও। তাই আগে বলুন কী দিয়ে সারি আলাদা হয়, যেমন রসিদ নম্বর আর পণ্য। তারপর কোনটি রাখবেন ঠিক করুন, সাধারণত নতুনটি।'],
                ['An outlier is a question, not a rubbish item. Age 200 is an error. A purchase of 90,000 can be your most important customer. Look it up, and if in doubt show the result with and without. Never write into the raw file. Clean with code, so that every step can be repeated and checked.', 'অদ্ভুত মান মানে একটি প্রশ্ন, আবর্জনা নয়। বয়স ২০০ ভুল। ৯০,০০০ টাকার কেনা হয়তো আপনার সেরা গ্রাহকের। খুঁজে দেখুন, সন্দেহ থাকলে সেটিসহ ও ছাড়া দুই ফলই দেখান। Raw ফাইলে কখনো লিখবেন না। Code দিয়ে পরিষ্কার করুন, যেন সব ধাপ আবার করা ও দেখা যায়।']],
            example: { code: `raw/      sales_2027_01.csv        never changed
code/     01_clean.py              every step with a reason
clean/    sales_clean.parquet      can always be made again

before = len(df)
df = (df.sort_values("saved_at")
        .drop_duplicates(["receipt", "product"], keep="last"))
print(before - len(df), "doubles removed")

odd = df[(df["age"] < 5) | (df["age"] > 100)]     # look first`, note: ['If a step was wrong, you change one line and run it again.', 'একটি ধাপ ভুল হলে এক লাইন বদলে আবার চালালেই হয়।'] },
            mistakes: [['Deleting what does not fit the expected result.', 'মনের মতো না হলেই মুছে ফেলা।'], ['Saving over the raw file.', 'Raw ফাইলের ওপর সেভ করা।']],
            task: ['Do the lab. Then write a cleaning log: step, reason, number of rows touched.', 'Lab-টি করুন। তারপর পরিষ্কারের তালিকা লিখুন: ধাপ, কারণ, কয়টি সারি বদলেছে।'], link: 'klearn',
            quiz: [{ q: ['One purchase is 50 times larger than all others. First?', 'একটি কেনা বাকিগুলোর ৫০ গুণ। আগে কী?'], right: ['Find out whether it is real', 'সত্যি কি না খুঁজে দেখা'], wrong: [['Delete it', 'মুছে ফেলা'], ['Divide it by 50', '৫০ দিয়ে ভাগ']], why: ['It may be an error or the best customer.', 'ভুলও হতে পারে, সেরা গ্রাহকও।'] },
                { q: ['Why keep the raw file untouched?', 'Raw ফাইল অবিকৃত রাখবেন কেন?'], right: ['To be able to start again', 'আবার শুরু করতে পারার জন্য'], wrong: [['It is prettier', 'দেখতে সুন্দর'], ['It is smaller', 'মাপে ছোট']], why: ['Every cleaning step can be wrong.', 'পরিষ্কারের যেকোনো ধাপ ভুল হতে পারে।'] }] }
    ],
    statistics: [
        { id: 'middle-and-spread', title: ['The middle and the spread', 'মাঝামাঝি আর ছড়ানো'], min: 20,
            idea: [['Nine people earn 20,000 and one earns 1,000,000. The mean is 118,000, although nobody earns that. The median is 20,000. For income, prices and waiting times take the median, or show both. The gap between them tells you that the data is lopsided.', 'নয়জনের আয় ২০,০০০, একজনের ১০,০০,০০০। গড় ১,১৮,০০০, অথচ কারও আয় এত নয়। Median ২০,০০০। আয়, দাম আর অপেক্ষার সময়ে median নিন, বা দুটিই দেখান। দুটির ফাঁকই বলে data একদিকে হেলে আছে।'],
                ['The middle alone is not enough. Two buses come after 10 minutes on average: one always 9 to 11, the other between 1 and 40. Say the spread too: the range of the middle half (quartiles) or the standard deviation. And always draw a histogram before you summarise.', 'শুধু মাঝামাঝি জানলে হয় না। দুটি বাস গড়ে ১০ মিনিটে আসে: একটি সব সময় ৯ থেকে ১১, অন্যটি ১ থেকে ৪০। তাই ছড়ানোটাও বলুন: মাঝের অর্ধেকের সীমা (quartile) বা standard deviation। আর সারাংশের আগে সব সময় histogram আঁকুন।']],
            example: { code: `Waiting time in minutes
Bus A   9 10 10 10 11          mean 10   median 10
Bus B   1  2  3  4 40          mean 10   median 3

"On average 10 minutes" is true for both and helps nobody.

A: nearly always 9 to 11
B: usually under 5, sometimes 40`, note: ['Which bus do you take to an exam?', 'পরীক্ষার দিন আপনি কোন বাস নেবেন?'] },
            mistakes: [['Reporting only the mean of lopsided data.', 'হেলে থাকা data-র শুধু গড় দেওয়া।'], ['Two decimals for a guess: "37.46 percent of 8 people".', 'আন্দাজে দুই দশমিক: “৮ জনের ৩৭.৪৬ শতাংশ”।']],
            task: ['Collect 30 numbers from daily life, such as call lengths. Draw the histogram and write one honest sentence.', 'রোজকার ৩০টি সংখ্যা নিন, যেমন কলের সময়। Histogram এঁকে একটি সৎ বাক্য লিখুন।'], link: 'khan',
            quiz: [{ q: ['2, 3, 3, 4, 88. Median?', '২, ৩, ৩, ৪, ৮৮। Median?'], right: '3', wrong: ['20', '88'], why: ['It is the middle one after sorting.', 'সাজানোর পরে মাঝেরটি।'] },
                { q: ['The mean is far above the median. The data has', 'গড় median-এর অনেক ওপরে। Data-তে আছে'], right: ['a few very large values', 'অল্প কিছু খুব বড় মান'], wrong: [['a few very small values', 'অল্প কিছু খুব ছোট মান'], ['no spread', 'কোনো ছড়ানো নেই']], why: ['They pull the mean up.', 'সেগুলো গড়কে টেনে তোলে।'] }] },
        { id: 'samples-intervals', title: ['Samples and how sure you are', 'নমুনা, আর কতটা নিশ্চিত'], min: 25,
            idea: [['You taste one spoon to judge the pot, but only after stirring. A random sample is the stirring. Another spoon would give a slightly different result. A confidence interval says how much: "between 41 and 59 percent".', 'এক চামচ চেখে পুরো হাঁড়ি বোঝা যায়, যদি আগে নেড়ে নেন। এলোমেলো নমুনা হলো সেই নাড়া। আরেক চামচে ফল একটু আলাদা হতো। কতটা আলাদা, তা বলে confidence interval: “৪১ থেকে ৫৯ শতাংশের মধ্যে”।'],
                ['For a share, a rough rule is plus or minus 1 divided by the root of n: 100 people give about 10 points, 400 about 5, 1,000 about 3. Four times the people halve the uncertainty. The size of the country hardly matters. And a bad choice of people is not in this number.', 'শতাংশের মোটামুটি নিয়ম: যোগ-বিয়োগ ১ ভাগ √n। ১০০ জনে প্রায় ১০, ৪০০ জনে ৫, ১,০০০ জনে ৩ শতাংশ-বিন্দু। চার গুণ মানুষে অনিশ্চয়তা অর্ধেক হয়। দেশ কত বড় তাতে প্রায় কিছু যায় আসে না। আর ভুলভাবে মানুষ বাছার দোষ এই সংখ্যায় ধরা পড়ে না।']],
            example: { code: `100 students asked, 50 like the new timetable

p = 0.50   n = 100
+- 1.96 * sqrt(0.5 * 0.5 / 100) = +- 0.098
-> 40 to 60 percent

"Half of them like it" and "a majority dislikes it"
would both fit this data.

400 asked: 45 to 55       1000 asked: 47 to 53`, note: ['95 percent interval means: this method catches the true value in 95 of 100 cases.', '৯৫ শতাংশ interval মানে: এই পদ্ধতিতে ১০০ বারে ৯৫ বার আসল মানটি ধরা পড়ে।'] },
            mistakes: [['"52 percent against 48, so A wins" with 200 people.', '২০০ জন দিয়ে “৫২ আর ৪৮, তাই A জিতেছে” বলা।'], ['Asking only your own class about the whole university.', 'পুরো বিশ্ববিদ্যালয়ের কথা জানতে শুধু নিজের class-কে জিজ্ঞেস করা।']],
            task: ['Take 20 random samples of 50 from a large column and draw the 20 means. How far apart are they?', 'বড় একটি কলাম থেকে ৫০টির ২০টি এলোমেলো নমুনা নিয়ে ২০টি গড় আঁকুন। কতটা দূরে দূরে?'], link: 'openintro',
            quiz: [{ q: ['You want half the uncertainty. How many people?', 'অনিশ্চয়তা অর্ধেক চান। কত মানুষ লাগবে?'], right: ['Four times as many', 'চার গুণ'], wrong: [['Twice as many', 'দ্বিগুণ'], ['The same', 'একই']], why: ['It shrinks with the root of n.', 'এটি √n অনুযায়ী কমে।'] },
                { q: ['400 people, about how many points plus or minus?', '৪০০ জন, যোগ-বিয়োগ প্রায় কত শতাংশ-বিন্দু?'], right: '5', wrong: ['20', '0.4'], why: ['1 / 20 = 0.05.', '১ / ২০ = ০.০৫।'] }] },
        { id: 'correlation-cause', title: ['Together is not because', 'একসঙ্গে মানেই কারণ নয়'], min: 25,
            idea: [['Ice cream sales and drowning rise together. The hot season causes both. When A and B move together there are four stories: A causes B, B causes A, C causes both, or pure chance. Write all four before you believe the first.', 'আইসক্রিম বিক্রি আর পানিতে ডোবা একসঙ্গে বাড়ে। দুটির কারণ গরম। A আর B একসঙ্গে নড়লে গল্প চারটি: A থেকে B, B থেকে A, C থেকে দুটিই, বা নিছক ভাগ্য। প্রথমটি বিশ্বাস করার আগে চারটিই লিখুন।'],
                ['The correlation r goes from -1 to 1 and sees only straight lines. So always look at the dots. For real causes you need an experiment, or at least a comparison of equals with equals. Words matter: say "goes together with", not "leads to".', 'Correlation r থাকে -1 থেকে 1, আর দেখে শুধু সোজা রেখা। তাই সব সময় বিন্দুগুলো দেখুন। আসল কারণ জানতে লাগে experiment, বা অন্তত সমানে সমানে তুলনা। শব্দও জরুরি: “এর ফলে হয়” নয়, বলুন “একসঙ্গে দেখা যায়”।']],
            example: { code: `Found: students who use the tutor more have LOWER marks. r = -0.4

A -> B   the tutor makes them worse?
B -> A   weak students ask for more help          likely
C        a hard subject causes both               likely
chance   only 25 students                         possible

Test: compare students with the same marks LAST term`, note: ['Switching the tutor off because of this chart would hurt the weakest.', 'এই chart দেখে tutor বন্ধ করলে সবচেয়ে দুর্বলদেরই ক্ষতি হতো।'] },
            mistakes: [['A headline "X causes Y" from one scatter chart.', 'একটি scatter chart দেখেই “X-এর কারণে Y” শিরোনাম।'], ['Searching 200 pairs and showing only the best one.', '২০০ জোড়া খুঁজে শুধু সেরাটি দেখানো।']],
            task: ['Find a news item that turns "together" into "because". Write the other three stories.', '“একসঙ্গে”-কে “কারণ” বানিয়েছে এমন একটি খবর খুঁজুন। বাকি তিনটি গল্প লিখুন।'], link: 'khan',
            quiz: [{ q: ['Cities with more hospitals have more ill people. Likely?', 'যে শহরে হাসপাতাল বেশি, সেখানে রোগীও বেশি। সম্ভাব্য কারণ?'], right: ['Large cities have more of both', 'বড় শহরে দুটিই বেশি'], wrong: [['Hospitals make ill', 'হাসপাতাল অসুস্থ করে'], ['Illness is a chance', 'অসুখ ভাগ্য']], why: ['The size of the city is behind both.', 'দুটির পেছনে শহরের মাপ।'] },
                { q: ['r = 0. Is there no connection?', 'r = 0। কোনো সম্পর্ক নেই?'], right: ['No straight one, look at the dots', 'সোজা রেখার নেই, বিন্দু দেখুন'], wrong: [['Surely none', 'নিশ্চিত নেই'], ['A very strong one', 'খুব শক্ত সম্পর্ক']], why: ['A U shape also has r near 0.', 'U আকৃতিতেও r প্রায় ০।'] }] },
        { id: 'simpson', title: ['Simpson\'s paradox: split before you judge', 'Simpson-এর ধাঁধা: বিচারের আগে ভাগ করুন'], min: 25,
            idea: [['Hospital A heals 80 percent, B 87 percent. B is better? Now look separately: A is better with light cases and also better with severe ones. A simply takes many more severe cases. The mixture turned the result around.', 'হাসপাতাল A-তে সেরে ওঠেন ৮০ শতাংশ, B-তে ৮৭। B ভালো? এবার আলাদা করে দেখুন: হালকা রোগীতেও A ভালো, গুরুতর রোগীতেও A ভালো। A শুধু অনেক বেশি গুরুতর রোগী নেয়। মিশ্রণেই ফল উল্টে গেছে।'],
                ['So with each comparison ask: are the groups made up alike? Split by the thing that could matter most, such as severity, age or device. But do not split until you like the result. Decide by thinking about the cause, not by looking for a nice number.', 'তাই প্রতি তুলনায় ভাবুন: দলগুলোর গঠন কি এক রকম? সবচেয়ে জরুরি জিনিস দিয়ে ভাগ করুন, যেমন রোগের মাত্রা, বয়স বা ফোন। তবে পছন্দের ফল না আসা পর্যন্ত ভাগ করতে থাকবেন না। কারণ ভেবে ঠিক করুন, সুন্দর সংখ্যা খুঁজে নয়।']],
            example: { code: `             A                       B
light     190 of 200   95 %       810 of 900   90 %
severe    610 of 800   76 %        60 of 100   60 %
all       800 of 1000  80 %       870 of 1000  87 %

A is better in each line and worse in the sum.`, note: ['The numbers are made-up, the effect is real and common.', 'সংখ্যাগুলো বানানো, তবে এমন ঘটনা সত্যি আর প্রায়ই ঘটে।'] },
            mistakes: [['Comparing schools without asking which students they take.', 'কেমন ছাত্র নেয় না জেনে স্কুলের তুলনা।'], ['Showing only the version that suits you.', 'যেটি সুবিধার, শুধু সেটি দেখানো।']],
            task: ['Do the lab. Then make an own example with buses and rain, using eight numbers.', 'Lab-টি করুন। তারপর বাস আর বৃষ্টি নিয়ে আট সংখ্যার নিজের একটি উদাহরণ বানান।'], link: 'openintro',
            quiz: [{ q: ['Why does A look worse in the sum?', 'মোটে A খারাপ দেখায় কেন?'], right: ['It has more severe cases', 'তার গুরুতর রোগী বেশি'], wrong: [['It makes more mistakes', 'ভুল বেশি করে'], ['It is smaller', 'এটি ছোট']], why: ['The mixture is different.', 'মিশ্রণ আলাদা।'] },
                { q: ['Which hospital do you choose with a severe illness?', 'গুরুতর অসুখে কোন হাসপাতাল?'], right: 'A', wrong: ['B', ['It does not matter', 'একই কথা']], why: ['76 against 60 percent.', '৭৬ আর ৬০ শতাংশ।'] }] }
    ],
    visualise: [
        { id: 'pick-chart', title: ['Which chart for which question?', 'কোন প্রশ্নে কোন chart?'], min: 20,
            idea: [['Begin with the question, not with the chart. Compare: bars, sorted. Over time: a line. Relation of two numbers: dots. How is it spread: histogram. Parts of a whole: bars, or a pie with two or three pieces. If it is only one number, write it large.', 'Chart দিয়ে নয়, প্রশ্ন দিয়ে শুরু করুন। তুলনা: সাজানো bar। সময়ের সঙ্গে: line। দুই সংখ্যার সম্পর্ক: বিন্দু। কীভাবে ছড়ানো: histogram। পুরোর অংশ: bar, বা দু-তিন ভাগের pie। একটিই সংখ্যা হলে বড় করে লিখুন।'],
                ['The eye compares lengths and positions well, angles and areas badly. That is the whole reason behind these rules. So a pie with nine pieces and a 3D bar are puzzles. A plain table is fine too when people want to look up exact values.', 'চোখ দৈর্ঘ্য আর অবস্থান ভালো মেলায়, কোণ আর ক্ষেত্রফল পারে না। নিয়মগুলোর পেছনে এটিই কারণ। তাই নয় ভাগের pie বা 3D bar আসলে ধাঁধা। ঠিক মান খুঁজতে হলে সাধারণ table-ও ভালো।']],
            example: { code: `Which of 12 districts is slowest?      bars, sorted, names on the left
Did it get better since March?         line
Do long trips have more complaints?    dots
How long do people wait?               histogram
Share paid by mobile: 71 %             the number, large

Dhaka       ############## 42 min
Sylhet      ########## 30
Khulna      ####### 21`, note: ['Names on the left, bars to the right: long names fit without turning your head.', 'বাঁয়ে নাম, ডানে bar: লম্বা নামও ঘাড় না বাঁকিয়ে পড়া যায়।'] },
            mistakes: [['A line between categories such as Dhaka and Sylhet.', 'ঢাকা আর সিলেটের মতো আলাদা জিনিসের মাঝে line টানা।'], ['Two axes with different scales in one chart.', 'এক chart-এ আলাদা মাপের দুটি axis।']],
            task: ['Take five charts from the news. Write the question of each. Which would you draw in another way?', 'খবর থেকে পাঁচটি chart নিন। প্রতিটির প্রশ্ন লিখুন। কোনটি আপনি অন্যভাবে আঁকতেন?'], link: 'caveats',
            quiz: [{ q: ['Temperature over a year?', 'সারা বছরের তাপমাত্রা?'], right: ['Line', 'Line'], wrong: [['Pie', 'Pie'], ['A single number', 'একটি সংখ্যা']], why: ['Time runs from left to right.', 'সময় বাঁ থেকে ডানে চলে।'] },
                { q: ['What does the eye compare best?', 'চোখ কোনটি সবচেয়ে ভালো মেলায়?'], right: ['Length', 'দৈর্ঘ্য'], wrong: [['Angle', 'কোণ'], ['Volume', 'আয়তন']], why: ['That is why bars work.', 'তাই bar এত কাজের।'] }] },
        { id: 'honest-axis', title: ['An honest axis', 'সৎ axis'], min: 20,
            idea: [['The length of a bar is its message. If the axis begins at 90, then 92 looks twice as large as 91. So bars start at zero. A line shows change and may begin elsewhere, but say it and do not make a small wobble look like a storm.', 'Bar-এর দৈর্ঘ্যই তার কথা। Axis ৯০ থেকে শুরু হলে ৯২-কে ৯১-এর দ্বিগুণ দেখায়। তাই bar শুরু হয় শূন্য থেকে। Line বদল দেখায়, অন্য জায়গা থেকে শুরু হতে পারে, তবে সেটি বলুন, আর সামান্য কাঁপুনিকে ঝড় বানাবেন না।'],
                ['Other tricks to know, and never to use: choosing the start date that suits you, cumulative lines that can only rise, uneven steps on the axis. Also show how large the change is in words: "from 4.0 to 4.2 of 5".', 'আরও কিছু কৌশল চিনে রাখুন, কখনো করবেন না: সুবিধামতো শুরুর তারিখ, শুধু বাড়তেই পারে এমন যোগফলের line, অসমান ধাপের axis। বদলটা কত বড় কথায়ও বলুন: “৫-এ ৪.০ থেকে ৪.২”।']],
            example: { code: `Satisfaction 2026: 91     2027: 92

axis from 90                axis from 0
2026 #                      2026 ##############################
2027 ##                     2027 ##############################
"doubled!"                  "nearly the same"

Our title: "Satisfaction stays at about 92 percent"`, note: ['The same numbers, two stories. Only one is true.', 'একই সংখ্যা, দুই গল্প। সত্যি একটিই।'] },
            mistakes: [['Leaving the axis to the program without looking.', 'না দেখে axis প্রোগ্রামের হাতে ছেড়ে দেওয়া।'], ['Percent without saying of what.', 'কীসের শতাংশ, না বলা।']],
            task: ['Draw one table twice: once misleading, once honest. Show the first to a friend. What do they believe?', 'একটি table দুবার আঁকুন: একবার ভুল বোঝানো, একবার সৎ। প্রথমটি বন্ধুকে দেখান। কী বুঝলেন?'], link: 'zero',
            quiz: [{ q: ['Where does a bar axis begin?', 'Bar-এর axis কোথা থেকে শুরু?'], right: ['At zero', 'শূন্য থেকে'], wrong: [['At the smallest value', 'সবচেয়ে ছোট মান থেকে'], ['Anywhere', 'যেকোনো জায়গা থেকে']], why: ['Otherwise the lengths lie.', 'না হলে দৈর্ঘ্য মিথ্যা বলে।'] },
                { q: ['Cumulative sales rise all the time. This shows', 'বিক্রির চলমান যোগফল সব সময় বাড়ে। এতে বোঝা যায়'], right: ['nothing about growth', 'বৃদ্ধি নিয়ে কিছুই না'], wrong: [['strong growth', 'দারুণ বৃদ্ধি'], ['a loss', 'লোকসান']], why: ['Such a line can never fall while anything is sold.', 'কিছু বিক্রি হলেই এই line আর নামে না।'] }] },
        { id: 'one-message', title: ['One chart, one message', 'এক chart, এক কথা'], min: 20,
            idea: [['Write the title as the finding: "Complaints fell by a third after May", not "Complaints per month". Grey for everything, one colour for the point. Take away frames, grid lines, legends that can stand next to the line.', 'শিরোনামে লিখুন ফলটি: “মে মাসের পরে অভিযোগ এক-তৃতীয়াংশ কমেছে”, “মাসভিত্তিক অভিযোগ” নয়। সবকিছু ধূসর, মূল কথায় একটি রং। Frame, দাগ আর যে legend line-এর পাশেই লেখা যায়, সরিয়ে দিন।'],
                ['Then test it for five seconds with someone: what did you see? If they say something else, change the chart, not the person. About one man in twelve does not see red and green well, so use words or shapes as well as colour.', 'তারপর কাউকে পাঁচ সেকেন্ড দেখান: কী বুঝলেন? অন্য কিছু বললে chart বদলান, মানুষকে নয়। প্রায় বারোজন পুরুষে একজন লাল-সবুজ ভালো আলাদা করতে পারেন না, তাই রঙের সঙ্গে শব্দ বা আকারও দিন।']],
            example: { code: `Before                              After
title: "Data 2026"                  "Complaints fell by a third after May"
6 colours, legend on the right      5 grey lines, 1 blue, name at its end
grid, frame, shadow                 none
no mark                             small note: "May: new SMS reminder"
no source                           "Source: 4,120 tickets, Jan to Dec 2026"`, note: ['The note says when, not why. The proof of the cause is another matter.', 'নোটে আছে কখন, কেন নয়। কারণের প্রমাণ আলাদা কথা।'] },
            mistakes: [['A shouting title: "Sensational success!!"', 'চেঁচানো শিরোনাম: “অবিশ্বাস্য সাফল্য!!”'], ['Seven messages in one chart.', 'এক chart-এ সাতটি কথা।']],
            task: ['Take one of your old charts. Remove five things and write the finding as the title.', 'নিজের একটি পুরোনো chart নিন। পাঁচটি জিনিস সরিয়ে ফলটিকে শিরোনাম করুন।'], link: 'tableau',
            quiz: [{ q: ['Best title?', 'কোন শিরোনাম ভালো?'], right: ['Waiting time halved since June', 'জুনের পর অপেক্ষার সময় অর্ধেক'], wrong: [['Waiting time', 'অপেক্ষার সময়'], ['Chart 3', 'Chart ৩']], why: ['It says what is to be seen.', 'কী দেখতে হবে তা বলে দেয়।'] },
                { q: ['Why not only red and green?', 'শুধু লাল আর সবুজ নয় কেন?'], right: ['Some people cannot tell them apart', 'কেউ কেউ আলাদা করতে পারেন না'], wrong: [['They are ugly', 'বিশ্রী'], ['They cost more', 'খরচ বেশি']], why: ['Words or shapes help everybody.', 'শব্দ বা আকার সবার কাজে লাগে।'] }] },
        { id: 'dashboards', title: ['A dashboard that somebody uses', 'যে dashboard সত্যিই কাজে লাগে'], min: 25,
            idea: [['A dashboard is for one reader with one repeated decision. Ask: what do you look at each morning, and what do you do if it is red? Three to five numbers, each with a comparison: to last week or to the target. A number alone says nothing.', 'Dashboard একজন পাঠকের জন্য, যিনি একই সিদ্ধান্ত বারবার নেন। জিজ্ঞেস করুন: রোজ সকালে কী দেখেন, লাল হলে কী করেন? তিন থেকে পাঁচটি সংখ্যা, প্রতিটির তুলনাসহ: গত সপ্তাহ বা লক্ষ্যের সঙ্গে। একা একটি সংখ্যা কিছু বলে না।'],
                ['Most important at the top left, details below, filters few. Show when the data was last updated. In Power BI or Tableau put definitions into the model once, so that "sales" is the same in every chart. After a month ask which tile was used and remove the rest.', 'সবচেয়ে জরুরিটি ওপরে বাঁয়ে, বিস্তারিত নিচে, filter কম। Data শেষ কবে নতুন হয়েছে দেখান। Power BI বা Tableau-তে সংজ্ঞা একবারই model-এ লিখুন, যেন “বিক্রি” সব chart-এ এক হয়। এক মাস পরে জিজ্ঞেস করুন কোনটি কাজে লেগেছে, বাকিগুলো সরান।']],
            example: { code: `Reader: shift manager, 8 am      Decision: where do I send help?
Updated 07:55

LATE ORDERS      OPEN ORDERS     DRIVERS TODAY
  23               140             18 of 22
  +9 to last Mon   normal          -4 to plan

Late by district (sorted bars)   Mirpur 11 | Uttara 6 | Gulshan 3
-> send two drivers to Mirpur`, note: ['Everything on it leads to one action within a minute.', 'এর সবকিছু এক মিনিটেই একটি কাজের দিকে নেয়।'] },
            mistakes: [['Thirty tiles "because the data was there".', '“Data ছিল, তাই” বলে ত্রিশটি ঘর।'], ['No date, so nobody knows whether it is from today.', 'তারিখ নেই, তাই আজকের কি না কেউ জানে না।']],
            task: ['Interview one person for ten minutes about their morning. Draw a dashboard with at most five numbers on paper.', 'একজনের সকালের কাজ নিয়ে দশ মিনিট কথা বলুন। কাগজে সর্বোচ্চ পাঁচ সংখ্যার dashboard আঁকুন।'], link: 'powerbi',
            quiz: [{ q: ['"Late orders: 23." What is missing?', '“দেরি order: ২৩।” কী নেই?'], right: ['A comparison', 'তুলনা'], wrong: [['A picture', 'ছবি'], ['More decimals', 'আরও দশমিক']], why: ['Is 23 good or bad?', '২৩ ভালো না খারাপ?'] },
                { q: ['A tile never led to an action. You', 'একটি ঘর দেখে কেউ কখনো কিছু করেনি। আপনি'], right: ['remove it', 'সরিয়ে দেবেন'], wrong: [['make it larger', 'বড় করবেন'], ['colour it red', 'লাল করবেন']], why: ['It only takes attention.', 'এটি শুধু মনোযোগ নেয়।'] }] }
    ],
    experiments: [
        { id: 'random-split', title: ['Let chance make the groups', 'দল বানাক ভাগ্য'], min: 20,
            idea: [['You change the button in June and sales rise. Because of the button, or because of the festival? Show the old and new version at the same time to two groups that chance has made. Then the festival, the weather and the age are the same in both.', 'জুনে বোতাম বদলালেন, বিক্রি বাড়ল। বোতামের জন্য, না উৎসবের জন্য? একই সময়ে পুরোনো আর নতুন version দেখান ভাগ্য দিয়ে করা দুই দলকে। তাহলে উৎসব, আবহাওয়া, বয়স দুই দলেই এক।'],
                ['Give each person the same version every time, by a hash of their id. Before you look at the result, check the sizes: planned 50 to 50 and got 5,300 to 4,700? Then the split is broken and the result worthless.', 'একজন মানুষ প্রতিবার একই version দেখবেন, id-র hash দিয়ে ঠিক করুন। ফল দেখার আগে দলের মাপ মেলান: কথা ছিল ৫০-৫০, এল ৫,৩০০ আর ৪,৭০০? তাহলে ভাগটাই ভাঙা, ফলের দাম নেই।']],
            example: { code: `group = "B" if hash_number("button-test:" + user_id) % 100 < 50 else "A"

Bad splits
  new version for Dhaka, old for Sylhet     other people
  new version this week, old last week      another time
  people may choose                         the curious go to B

Check first   A 4,981   B 5,019    fine`, note: ['The name of the test in the hash makes a new mix for each test.', 'Hash-এ test-এর নাম দিলে প্রতিটি test-এ নতুন করে মেশে।'] },
            mistakes: [['Comparing volunteers with everybody else.', 'নিজে থেকে আসা মানুষের সঙ্গে বাকিদের তুলনা।'], ['One person sees both versions.', 'একই মানুষ দুটি version-ই দেখেন।']],
            task: ['Write the plan for a test in your school: what changes, who, how chance decides, what you measure.', 'আপনার স্কুলে একটি test-এর পরিকল্পনা লিখুন: কী বদলাবে, কারা, ভাগ্য কীভাবে ঠিক করবে, কী মাপবেন।'], link: 'openintro',
            quiz: [{ q: ['Why at the same time?', 'একই সময়ে কেন?'], right: ['So that weather and festivals hit both', 'যেন আবহাওয়া আর উৎসব দুই দলেই পড়ে'], wrong: [['To finish sooner', 'আগে শেষ করতে'], ['To save data', 'Data বাঁচাতে']], why: ['Then only the version differs.', 'তখন তফাত শুধু version-এ।'] },
                { q: ['Planned half and half, got 7,000 and 3,000.', 'কথা ছিল অর্ধেক-অর্ধেক, এল ৭,০০০ ও ৩,০০০।'], right: ['Do not trust the result, find the mistake', 'ফল বিশ্বাস নয়, ভুল খুঁজুন'], wrong: [['More data is better', 'বেশি data ভালো'], ['Take the larger group', 'বড় দলটি নিন']], why: ['Something other than chance has split them.', 'ভাগ্য নয়, অন্য কিছু ভাগ করেছে।'] }] },
        { id: 'p-values', title: ['What a p-value says and does not say', 'p-value কী বলে, কী বলে না'], min: 25,
            idea: [['Suppose both versions are really equal. How often would chance alone show a difference at least as large as yours? That is the p-value. 0.03 means: in 3 of 100 such cases. It is not the chance that you are right.', 'ধরুন দুটি version আসলে সমান। তবু শুধু ভাগ্যে আপনার মতো বা তার চেয়ে বড় তফাত কতবার দেখা যেত? এটিই p-value। ০.০৩ মানে এমন ১০০ ঘটনায় ৩ বার। আপনি ঠিক হওয়ার সম্ভাবনা এটি নয়।'],
                ['"Significant" is not "important": with a million people, 0.1 percent more is significant and useless. So always give the size and the interval: "1.25 points more, between 0.2 and 2.3". And "not significant" means "we could not see it", not "there is none".', '“Significant” মানে “জরুরি” নয়: দশ লাখ মানুষে ০.১ শতাংশ বেশিও significant, অথচ অকাজের। তাই সব সময় তফাতের মাপ আর interval দিন: “১.২৫ বিন্দু বেশি, ০.২ থেকে ২.৩-এর মধ্যে”। আর “not significant” মানে “দেখতে পাইনি”, “তফাত নেই” নয়।']],
            example: { code: `A  200 of 4,000 bought   5.00 %
B  250 of 4,000 bought   6.25 %

difference   +1.25 points
95 % range   +0.24 to +2.26
p            0.015

A  50 of 1,000    5 %
B  60 of 1,000    6 %
range        -1.0 to +3.0     p 0.33     "we cannot tell yet"`, note: ['The second test does not say that B is useless. It was too small to say anything.', 'দ্বিতীয় test বলে না যে B অকাজের। কিছু বলার মতো বড়ই ছিল না।'] },
            mistakes: [['"p = 0.04, so B is better with 96 percent."', '“p = ০.০৪, তাই B ৯৬ শতাংশ নিশ্চিত ভালো।”'], ['Testing 20 things and celebrating the one with p < 0.05.', '২০টি জিনিস দেখে p < ০.০৫ হওয়া একটিকে নিয়ে উৎসব।']],
            task: ['Put both examples into a calculator. Then write each result in two sentences for a shop owner.', 'দুটি উদাহরণ calculator-এ দিন। তারপর দোকানের মালিকের জন্য দুই বাক্যে ফল লিখুন।'], link: 'abtools',
            quiz: [{ q: ['p = 0.40 means', 'p = ০.৪০ মানে'], right: ['chance alone often shows such a difference', 'শুধু ভাগ্যেই এমন তফাত প্রায়ই দেখা যায়'], wrong: [['B is 40 percent better', 'B ৪০ শতাংশ ভালো'], ['there is surely no difference', 'নিশ্চিত তফাত নেই']], why: ['The data does not let you decide.', 'এই data দিয়ে সিদ্ধান্ত হয় না।'] },
                { q: ['You test 20 useless ideas at 0.05. How many "wins" by chance?', '২০টি অকাজের ভাবনা ০.০৫-এ দেখলেন। ভাগ্যে কয়টি “জয়”?'], right: ['about 1', 'প্রায় ১টি'], wrong: ['0', '10'], why: ['20 × 0.05.', '২০ × ০.০৫।'] }] },
        { id: 'sample-size', title: ['How many people, decided before', 'কত মানুষ, আগেই ঠিক করুন'], min: 25,
            idea: [['Before the test decide the smallest change that is worth the work. Then calculate the number. A rule for shares: per group about 16 × p × (1 − p) ÷ d². From 5 to 6 percent needs about 8,000 people in each group. Half the difference needs four times as many.', 'Test-এর আগে ঠিক করুন সবচেয়ে ছোট কোন বদলের জন্য খাটা যায়। তারপর সংখ্যা বের করুন। শতাংশের নিয়ম: প্রতি দলে প্রায় ১৬ × p × (১ − p) ÷ d²। ৫ থেকে ৬ শতাংশ ধরতে প্রতি দলে প্রায় ৮,০০০ মানুষ লাগে। অর্ধেক তফাতে লাগে চার গুণ।'],
                ['If you do not have so many people, do not run a tiny test and hope. Test a larger change, measure something that happens more often, or talk to ten users instead. Run whole weeks, because Friday is different from Monday.', 'এত মানুষ না থাকলে ছোট test চালিয়ে আশা করবেন না। বড় বদল দেখুন, বেশি ঘটে এমন কিছু মাপুন, বা দশজন ব্যবহারকারীর সঙ্গে কথা বলুন। পুরো সপ্তাহ ধরে চালান, কারণ শুক্রবার আর সোমবার এক নয়।']],
            example: { code: `now 5 %, wanted at least 6 %     d = 0.01
p (middle) = 0.055
16 * 0.055 * 0.945 / 0.0001 = 8,316 per group

our site: 600 visitors a day
2 * 8,316 / 600 = 28 days   -> run four whole weeks

only 7 % instead of 6 %?     d = 0.02 -> about 2,300 per group`, note: ['The 16 stands for the usual choice: 5 percent false alarm, 80 percent chance to see a real change.', '১৬ আসে প্রচলিত বাছাই থেকে: ৫ শতাংশ ভুল alarm, আসল বদল ধরার ৮০ শতাংশ সম্ভাবনা।'] },
            mistakes: [['Deciding the number after seeing the result.', 'ফল দেখে সংখ্যা ঠিক করা।'], ['Testing a small shade of blue with 300 visitors.', '৩০০ দর্শক দিয়ে নীলের হালকা তফাত পরীক্ষা করা।']],
            task: ['For your own project: how many visitors, which change, how many days? Is a test worth it?', 'নিজের project-এর জন্য: কত দর্শক, কোন বদল, কত দিন? Test কি পোষায়?'], link: 'abtools',
            quiz: [{ q: ['You want to see half as large a difference. You need', 'অর্ধেক ছোট তফাত ধরতে চান। লাগবে'], right: ['four times as many people', 'চার গুণ মানুষ'], wrong: [['half as many', 'অর্ধেক'], ['twice as many', 'দ্বিগুণ']], why: ['d is squared in the formula.', 'সূত্রে d-র বর্গ আছে।'] },
                { q: ['You have 200 visitors a month. Best way?', 'মাসে ২০০ দর্শক। ভালো উপায়?'], right: ['Talk to users', 'ব্যবহারকারীদের সঙ্গে কথা বলা'], wrong: [['Test button colours', 'বোতামের রং test'], ['Stop measuring', 'মাপা বন্ধ করা']], why: ['A small test would see only noise.', 'ছোট test-এ শুধু এলোমেলো ওঠানামা দেখা যেত।'] }] },
        { id: 'peeking', title: ['Do not peek and stop', 'উঁকি দিয়ে থামবেন না'], min: 20,
            idea: [['The numbers wobble strongly at the beginning. If you look every day and stop at the first p < 0.05, chance has many tries. Then not 5 but often 20 to 30 of 100 useless changes look like a win.', 'শুরুতে সংখ্যা খুব ওঠানামা করে। রোজ দেখে p < ০.০৫ হলেই থামলে ভাগ্য অনেকগুলো সুযোগ পায়। তখন ১০০টি অকাজের বদলের ৫টি নয়, প্রায়ই ২০ থেকে ৩০টি জয় বলে মনে হয়।'],
                ['So fix the end before you start and write it down. Before that you may look only for damage: errors, a crash, much fewer sales. If you must decide early, there are methods for it (sequential tests), but then use them from the first day.', 'তাই শুরুর আগেই শেষ ঠিক করে লিখে রাখুন। তার আগে শুধু ক্ষতি দেখতে পারেন: error, crash, বিক্রি অনেক কমে যাওয়া। আগেই সিদ্ধান্ত লাগলে তার পদ্ধতি আছে (sequential test), তবে প্রথম দিন থেকেই সেটি ব্যবহার করুন।']],
            example: { code: `Test of A against A (both the same!)
day 1   p 0.62
day 2   p 0.19
day 3   p 0.04    <- "B wins, stop!"
day 5   p 0.21
day 14  p 0.77    <- the truth

Written before the start:
"We decide on 28 January with 8,316 per group.
 Stop earlier only if payment errors rise above 1 percent."`, note: ['Made-up numbers. Try it yourself in the lab: it happens surprisingly often.', 'সংখ্যাগুলো বানানো। Lab-এ নিজে দেখুন: অবাক করার মতো ঘন ঘন ঘটে।'] },
            mistakes: [['"Just two more days, then it will be significant."', '“আর দুই দিন, তাহলেই significant হবে।”'], ['Reporting only the tests that won.', 'শুধু জেতা test-গুলোর কথা বলা।']],
            task: ['Simulate 200 tests of A against A in Python and stop at the first p < 0.05. How many "wins"?', 'Python-এ A বনাম A-র ২০০টি test simulate করুন, প্রথম p < ০.০৫-এ থামুন। কয়টি “জয়”?'], link: 'peeking',
            quiz: [{ q: ['What may you watch before the end?', 'শেষের আগে কী দেখা যায়?'], right: ['Damage such as errors', 'Error-এর মতো ক্ষতি'], wrong: [['Whether B already wins', 'B জিতছে কি না'], ['Nothing at all, not even crashes', 'কিছুই না, crash-ও না']], why: ['Protecting people comes first.', 'মানুষকে বাঁচানো আগে।'] },
                { q: ['Why does daily peeking bring false wins?', 'রোজ উঁকি দিলে ভুল জয় আসে কেন?'], right: ['Chance gets many tries', 'ভাগ্য অনেক সুযোগ পায়'], wrong: [['The server gets tired', 'Server ক্লান্ত হয়'], ['People notice it', 'মানুষ টের পায়']], why: ['Once in a while it dips under 0.05.', 'কোনো না কোনো দিন ০.০৫-এর নিচে নামে।'] }] }
    ],
    explain: [
        { id: 'answer-first', title: ['Answer first', 'আগে উত্তর'], min: 20,
            idea: [['Your reader has two minutes. So turn the story around: first the answer and the advice, then two or three reasons with numbers, then what you are not sure about. How you cleaned the data comes last, for those who ask.', 'পাঠকের সময় দুই মিনিট। তাই গল্পটা উল্টে দিন: আগে উত্তর আর পরামর্শ, তারপর সংখ্যাসহ দু-তিনটি কারণ, তারপর কোথায় নিশ্চিত নন। Data কীভাবে পরিষ্কার করেছেন তা সবার শেষে, যদি কেউ জানতে চান।'],
                ['Say how sure you are in plain words: how many people, which range, the largest weakness. That does not make you look weak. A person who names the weakness is believed next time as well.', 'কতটা নিশ্চিত, সহজ কথায় বলুন: কতজন মানুষ, কোন সীমা, সবচেয়ে বড় দুর্বলতা। এতে আপনাকে দুর্বল দেখায় না। যে দুর্বলতার কথা নিজে বলে, পরেরবারও মানুষ তাকে বিশ্বাস করে।']],
            example: { code: `To: shop owner
Close at 8 pm from Sunday to Wednesday. Stay open till 10 on the other days.

Why     Sunday to Wednesday the last two hours lose about 300 taka a day.
        Thursday to Saturday they earn about 1,400.
Sure?   8 weeks of receipts. Ramadan was not among them, so look again then.
Next    Try it for four weeks. I will compare on 1 March.

(Details and method on page 2)`, note: ['The owner can act after the first line.', 'মালিক প্রথম লাইন পড়েই কাজ করতে পারেন।'] },
            mistakes: [['Ten slides of method before the first result.', 'প্রথম ফলের আগে পদ্ধতির দশটি slide।'], ['"The data proves" where "suggests" would be right.', '“ইঙ্গিত দেয়”-এর জায়গায় “প্রমাণ করে” লেখা।']],
            task: ['Write your last analysis as five lines in this form. Read it to someone who knows nothing about it.', 'শেষ analysis-টি এই ধাঁচে পাঁচ লাইনে লিখুন। কিছুই জানেন না এমন কাউকে পড়ে শোনান।'], link: 'gcert',
            quiz: [{ q: ['What is the first sentence?', 'প্রথম বাক্য কী?'], right: ['The advice', 'পরামর্শ'], wrong: [['How the file was loaded', 'ফাইল কীভাবে load হলো'], ['Your name and course', 'আপনার নাম ও কোর্স']], why: ['Then even a hurried reader has it.', 'তাড়ায় থাকা পাঠকও তখন সেটি পান।'] },
                { q: ['Why name the weakness yourself?', 'দুর্বলতা নিজে বলবেন কেন?'], right: ['It builds trust', 'এতে বিশ্বাস বাড়ে'], wrong: [['To lose the job', 'চাকরি হারাতে'], ['To fill the page', 'পাতা ভরতে']], why: ['The reader can judge the risk.', 'পাঠক ঝুঁকি বিচার করতে পারেন।'] }] },
        { id: 'cohorts', title: ['Cohorts: do people come back?', 'Cohort: মানুষ কি ফিরে আসেন?'], min: 25,
            idea: [['Total users always grow if you advertise. Whether people stay is seen in cohorts: all who began in January are one group. What share was still there after 1, 2 and 3 months? Read along the row for how they leave, and down the column for whether you improve.', 'বিজ্ঞাপন দিলে মোট ব্যবহারকারী বাড়েই। মানুষ থাকছেন কি না দেখা যায় cohort-এ: জানুয়ারিতে শুরু করা সবাই এক দল। ১, ২, ৩ মাস পরে কত শতাংশ আছেন? সারি ধরে পড়লে বোঝা যায় কীভাবে চলে যান, কলাম ধরে পড়লে আপনি উন্নতি করছেন কি না।'],
                ['If the curve becomes flat, some people have found a use. If it goes to zero, more adverts only fill a bucket with a hole. The youngest rows are not finished: leave empty what has not happened yet, never write 0 there.', 'রেখা সমান হয়ে গেলে কিছু মানুষ কাজের কিছু পেয়েছেন। শূন্যে নামলে বিজ্ঞাপন মানে ফুটো বালতিতে পানি ঢালা। নতুন দলগুলোর হিসাব শেষ হয়নি: যা এখনো ঘটেনি খালি রাখুন, ০ লিখবেন না।']],
            example: { code: `started   people   month 1   month 2   month 3
Jan        400      40 %      22 %      20 %
Feb        900      31 %      15 %      13 %
Mar        500      45 %      30 %
Apr        520      47 %

Along Jan: falls, then flat at about 20
Down month 1: February was poor (large advert), since March better`, note: ['In February came many people, but not those who needed it.', 'ফেব্রুয়ারিতে মানুষ এসেছেন অনেক, তবে যাঁদের দরকার তাঁরা নন।'] },
            mistakes: [['Showing only the number of all accounts ever made.', 'শুধু এ পর্যন্ত খোলা মোট account দেখানো।'], ['Zero in cells that lie in the future.', 'ভবিষ্যতের ঘরে শূন্য লেখা।']],
            task: ['Do the lab. Then write the SQL that gives the first month of each person.', 'Lab-টি করুন। তারপর প্রত্যেকের প্রথম মাস বের করার SQL লিখুন।'], link: 'strata',
            quiz: [{ q: ['Reading down the column "month 1" shows', '“month 1” কলাম ধরে পড়লে দেখা যায়'], right: ['whether newer groups do better', 'নতুন দলগুলো ভালো করছে কি না'], wrong: [['the price', 'দাম'], ['how one group ends', 'এক দলের শেষ']], why: ['Every row is another start month.', 'প্রতি সারি আলাদা শুরুর মাস।'] },
                { q: ['200 began, 50 were active in month 2. Share?', '২০০ জন শুরু, দ্বিতীয় মাসে সক্রিয় ৫০। হার?'], right: '25 %', wrong: ['50 %', '75 %'], why: ['50 / 200.', '৫০ / ২০০।'] }] },
        { id: 'privacy-ethics', title: ['Data are people', 'Data মানে মানুষ'], min: 20,
            idea: [['Behind each row stands a person. Take only what the question needs. A name removed is not enough: birthday, sex and area together often point to one person. So make groups, for example age 20 to 29, and do not show groups of fewer than about ten.', 'প্রতিটি সারির পেছনে একজন মানুষ। প্রশ্নের জন্য যতটুকু লাগে ততটুকুই নিন। নাম মুছলেই হয় না: জন্মদিন, লিঙ্গ আর এলাকা মিলে অনেক সময় একজনকেই বোঝায়। তাই দল বানান, যেমন বয়স ২০ থেকে ২৯, আর দশজনের কম হলে দেখাবেন না।'],
                ['Ask also who can be hurt by a wrong result, and whether people agreed to this use. A public website is not permission for everything: read its rules before you collect. And do not paste personal data into an AI chat.', 'ভাবুন ফল ভুল হলে কার ক্ষতি, আর মানুষ এই ব্যবহারে রাজি হয়েছিলেন কি না। খোলা website মানেই সব অনুমতি নয়: সংগ্রহের আগে নিয়ম পড়ুন। আর মানুষের ব্যক্তিগত তথ্য AI chat-এ দেবেন না।']],
            example: { code: `Before                                    After
name, phone, birthday, village, illness   age group, district, illness

Table to publish
district   20-29   30-39
Sylhet       34      51
Bandarban    <10     12        <- hidden, only 2 people

Where is the raw file?  one protected folder, deleted after 6 months`, note: ['If a total stands beside it, the hidden number can be calculated. Hide a second one then.', 'পাশে মোট লেখা থাকলে লুকানো সংখ্যা বের করা যায়। তখন আরও একটি লুকান।'] },
            mistakes: [['Sending the raw file by e-mail to ten people.', 'দশজনকে e-mail-এ raw ফাইল পাঠানো।'], ['A portfolio with real customer names.', 'আসল গ্রাহকের নামসহ portfolio।']],
            task: ['Take a table with personal columns that you made up. Reduce it until nobody could be found again.', 'ব্যক্তিগত কলামসহ বানানো একটি table নিন। কমাতে থাকুন, যতক্ষণ না কাউকে আর চেনা যায়।'], link: 'pda',
            quiz: [{ q: ['Name removed, birthday and village stay. Is the person safe?', 'নাম মোছা, জন্মদিন আর গ্রাম আছে। মানুষটি নিরাপদ?'], right: ['No, they can often be found', 'না, প্রায়ই খুঁজে পাওয়া যায়'], wrong: [['Yes', 'হ্যাঁ'], ['Only on Sunday', 'শুধু রবিবার']], why: ['Together they are nearly a name.', 'দুটি মিলে প্রায় নামের সমান।'] },
                { q: ['A group has 2 people. In the public table you', 'একটি দলে ২ জন। খোলা table-এ আপনি'], right: ['write "<10"', '“<10” লিখবেন'], wrong: [['write 2 and the village', '২ আর গ্রামের নাম লিখবেন'], ['write their names', 'নাম লিখবেন']], why: ['Small groups give people away.', 'ছোট দলে মানুষ চেনা যায়।'] }] },
        { id: 'ds-portfolio', title: ['A portfolio of three questions', 'তিন প্রশ্নের portfolio'], min: 20,
            idea: [['Employers have seen the Titanic a thousand times. Take three questions from around you: bus times, vegetable prices, load shedding, results of your club. Own collected data, even 200 rows, shows more than a downloaded million.', 'নিয়োগদাতারা Titanic হাজারবার দেখেছেন। আপনার চারপাশের তিনটি প্রশ্ন নিন: বাসের সময়, সবজির দাম, load shedding, ক্লাবের ফল। নিজে জোগাড় করা ২০০ সারিও নামানো দশ লাখের চেয়ে বেশি দেখায়।'],
                ['Each project has one page: question, answer, chart, how sure, what you would do next, link to code and data source. Different strengths: one with SQL, one with a dashboard, one with an experiment or statistics. If your question becomes "what will happen?", go on to our AI and machine learning sector.', 'প্রতিটি project এক পাতার: প্রশ্ন, উত্তর, chart, কতটা নিশ্চিত, এরপর কী করতেন, code ও data-র উৎসের link। তিনটিতে তিন শক্তি: একটিতে SQL, একটিতে dashboard, একটিতে experiment বা পরিসংখ্যান। প্রশ্ন যদি হয় “কী হবে?”, আমাদের AI ও machine learning sector-এ যান।']],
            example: { code: `1  Which bus stop is worst at 8 am?        own data, 240 rows
   SQL + one map-like bar chart
2  Vegetable prices before Eid             public prices, 3 years
   dashboard with date of update
3  Does a reminder SMS bring people back?  A/B test in our club, n = 180
   "We cannot tell yet, the range is -4 to +15 points"`, note: ['The third has no clear result. Told honestly, it is the strongest of the three.', 'তৃতীয়টির ফল পরিষ্কার নয়। সৎভাবে বললে তিনটির মধ্যে এটিই সবচেয়ে শক্ত।'] },
            mistakes: [['Ten copied notebooks.', 'দশটি কপি করা notebook।'], ['A link that asks for a login.', 'খুলতে login লাগে এমন link।']],
            task: ['Write your three questions today and begin to collect data for the first tomorrow.', 'আজই তিনটি প্রশ্ন লিখুন, আর কাল প্রথমটির data জোগাড় শুরু করুন।'], link: 'reliefweb',
            quiz: [{ q: ['What impresses more?', 'কোনটি বেশি মন কাড়ে?'], right: ['200 own rows and a clear answer', 'নিজের ২০০ সারি আর পরিষ্কার উত্তর'], wrong: [['The Titanic again', 'আবার Titanic'], ['Forty open notebooks', 'চল্লিশটি আধা notebook']], why: ['It shows the whole way of working.', 'এতে পুরো কাজের পথটা দেখা যায়।'] },
                { q: ['Your test had no clear result. In the portfolio you', 'Test-এর ফল পরিষ্কার নয়। Portfolio-তে আপনি'], right: ['say so and give the range', 'তা-ই বলবেন, সীমাটিও দেবেন'], wrong: [['change the numbers', 'সংখ্যা বদলাবেন'], ['hide it', 'লুকাবেন']], why: ['Honesty is the skill they look for.', 'সততাই সেই দক্ষতা, যা তাঁরা খোঁজেন।'] }] }
    ]
});
