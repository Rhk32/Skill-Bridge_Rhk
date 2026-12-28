// Prepared answers: statistics, databases and machine learning.
export default [
{id:'mean-median',ask:['mean median','average median'],around:'statistics data average',
en:{first:`
@@kind compare
@@answer
The **mean** shares the total equally among all values, so one extreme value can pull it far away. The **median** is the value in the middle after sorting, so a few extreme values hardly move it.
@@names
Mean | Median
@@row
How it is worked out | add all values, divide by how many there are | sort the values, take the middle one
@@row
One extreme value is added | moves clearly | moves little or not at all
@@row
What it tells you | the equal share of the total | half of the values lie below, half above
@@row
Fits best when | the values lie evenly around the middle | a few values are much larger or smaller than the rest
@@example
Five people earn these amounts in thousand taka a month (made-up figures): 20, 22, 25, 28, 205.
- **Mean:** 20 + 22 + 25 + 28 + 205 = 300, and 300 / 5 = 60.
- **Median:** the middle one of the five sorted values is 25.

Nobody earns anything near 60. The one salary of 205 pulls the mean up, while the median still shows a typical person.
@@cases
- **Salaries, house prices, waiting times:** median, because a few very large values are normal there.
- **Heights, or repeated measurements of one thing:** mean, because the values lie evenly around the middle.
- **Planning a total:** mean. If a customer spends 300 taka on average, 1,000 customers bring about 300,000. The median cannot tell you that.
@@exceptions
- With an even number of values there is no single middle. Take the mean of the two middle values: for 2, 4, 6, 100 the median is (4 + 6) / 2 = 5.
- A large gap between mean and median is a signal. Look at the data before you report only one of them.
`,deep:`
@@kind answer
@@answer
**A harder example: the same data with and without the extreme value.** The numbers are made-up delivery times in minutes: 10, 12, 14, 16, 18, 80.

1. **Mean:** 10 + 12 + 14 + 16 + 18 + 80 = 150, and 150 / 6 = 25.
2. **Median:** there are six values, so take the two in the middle: (14 + 16) / 2 = 15.
3. Now leave out the 80. The mean of the five others is 70 / 5 = 14, and the median is 14.
4. So one late delivery moved the mean from 14 to 25, but the median only from 14 to 15.

The mean is above the median because the long tail is on the right side, among the large values. With a few very small values it would be the other way round.
@@reason
**Why they react so differently:** the mean uses the size of every value, so a value twice as far away pulls twice as hard. The median only uses the order. Whether the last delivery took 80 or 800 minutes, the middle stays the same.
@@exceptions
- **An extreme value is not always an error.** Check it first. A typing mistake should be corrected, but a real late delivery belongs in the report.
- **Two groups in one data set,** for example city and village deliveries, can make both numbers useless. Look at a histogram and report each group on its own.
- **Give the spread too:** the standard deviation with the mean, the quartiles with the median.
@@check
The mean of a class test is 70 and the median is 55. What does that tell you about the marks?
`},
bn:{first:`
@@kind compare
@@answer
**গড়** মানে মোট পরিমাণটি সবার মধ্যে সমান ভাগ করে দেওয়া। তাই একটিমাত্র খুব বড় বা খুব ছোট মানও গড়কে অনেক সরিয়ে দিতে পারে। **মধ্যক** হলো মানগুলো ছোট থেকে বড় সাজালে ঠিক মাঝেরটি। তাই দু-একটি অস্বাভাবিক মানে এটি তেমন বদলায় না।
@@names
গড় (mean) | মধ্যক (median)
@@row
যেভাবে বের করবেন | সব মান যোগ করে, কয়টি মান আছে তা দিয়ে ভাগ | ছোট থেকে বড় সাজিয়ে মাঝের মানটি নিন
@@row
একটি খুব বড় মান এলে | অনেকটা বেড়ে যায় | অল্প বদলায়, বা একই থাকে
@@row
যা জানায় | সমান ভাগ করলে প্রত্যেকে কত পেত | অর্ধেক মান এর নিচে, অর্ধেক ওপরে
@@row
কখন মানায় | মানগুলো মাঝামাঝির দুই পাশে সমানভাবে ছড়ানো | কয়েকটি মান বাকিগুলোর চেয়ে অনেক বড় বা ছোট
@@example
পাঁচজনের মাসিক আয়, হাজার টাকায় (বানানো সংখ্যা): 20, 22, 25, 28, 205।
- **গড়:** 20 + 22 + 25 + 28 + 205 = 300, আর 300 / 5 = 60।
- **মধ্যক:** সাজানো পাঁচটি মানের মাঝেরটি হলো 25।

এখানে কারও আয়ই 60-এর কাছাকাছি নয়। একজনের 205 গড়কে টেনে ওপরে তুলেছে। মধ্যক কিন্তু সাধারণ একজনের আয়ই দেখাচ্ছে।
@@cases
- **বেতন, বাড়ির দাম, অপেক্ষার সময়:** মধ্যক নিন। এসব জায়গায় কয়েকটি মান খুব বড় হওয়াই স্বাভাবিক।
- **উচ্চতা, বা একই জিনিস কয়েকবার মাপা:** গড় নিন। এখানে মানগুলো মাঝামাঝির দুই পাশে সমানভাবে ছড়ানো থাকে।
- **মোট কত হবে তা জানতে চাইলে:** গড় নিন। একজন ক্রেতা গড়ে 300 টাকা খরচ করলে 1,000 জনে আসে মোটামুটি 300,000 টাকা। মধ্যক থেকে এটি জানা যায় না।
@@exceptions
- মান জোড় সংখ্যক হলে মাঝে একটি মান থাকে না। তখন মাঝের দুটির গড় নিন। যেমন 2, 4, 6, 100 হলে মধ্যক (4 + 6) / 2 = 5।
- গড় আর মধ্যকের মধ্যে অনেক তফাত থাকলে সেটি একটি সংকেত। একটিমাত্র সংখ্যা জানানোর আগে ডেটাটি ভালো করে দেখুন।
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: একই ডেটা, অস্বাভাবিক মানটিসহ আর সেটি বাদ দিয়ে।** ডেলিভারিতে কত মিনিট লেগেছে (বানানো সংখ্যা): 10, 12, 14, 16, 18, 80।

1. **গড়:** 10 + 12 + 14 + 16 + 18 + 80 = 150, আর 150 / 6 = 25।
2. **মধ্যক:** মান আছে ছয়টি, তাই মাঝের দুটি নিন: (14 + 16) / 2 = 15।
3. এবার 80 বাদ দিন। বাকি পাঁচটির গড় 70 / 5 = 14, আর মধ্যকও 14।
4. তাহলে একটিমাত্র দেরির ডেলিভারি গড়কে 14 থেকে 25-এ নিয়ে গেছে, কিন্তু মধ্যককে শুধু 14 থেকে 15-তে।

এখানে গড় মধ্যকের চেয়ে বড়, কারণ অস্বাভাবিক মানটি বড় দিকে। কয়েকটি মান খুব ছোট হলে উল্টোটা হতো।
@@reason
**দুটির আচরণ আলাদা হওয়ার কারণ:** গড়ের হিসাবে প্রতিটি মানের পরিমাণ লাগে। তাই একটি মান যত দূরে, সেটি গড়কে তত জোরে টানে। মধ্যকের জন্য শুধু মানগুলোর ক্রম লাগে। শেষ ডেলিভারিতে 80 মিনিট লাগুক বা 800 মিনিট, মাঝের মান একই থাকে।
@@exceptions
- **অস্বাভাবিক মান মানেই ভুল নয়।** আগে যাচাই করুন। লেখার ভুল হলে ঠিক করুন, কিন্তু সত্যিই দেরি হয়ে থাকলে সেটি রিপোর্টে রাখুন।
- **এক ডেটার ভেতরে দুটি দল থাকলে,** যেমন শহর আর গ্রামের ডেলিভারি, দুটি সংখ্যাই ভুল ধারণা দিতে পারে। Histogram দেখুন, আর প্রতিটি দলের হিসাব আলাদা করে দিন।
- **মানগুলো কতটা ছড়ানো, সেটিও জানান:** গড়ের সঙ্গে standard deviation, আর মধ্যকের সঙ্গে quartile।
@@check
একটি পরীক্ষায় গড় নম্বর 70, কিন্তু মধ্যক 55। এখান থেকে নম্বরগুলো সম্পর্কে কী বোঝা যায়?
`}},

{id:'join',ask:['join','inner join left join','left join'],around:'sql database table tables inner outer',
en:{first:`
@@kind concept
@@what
A **JOIN** puts rows from two tables side by side when they belong together, for example each order with the customer who placed it.
@@basis
A school has one list with student numbers and names, and another list with student numbers and marks. To write "Rina: 82" you look for the same number in both lists. The shared number is the key, and this looking up is the JOIN.
@@importance
Good databases store each fact once. The name of a customer stands in one table only, so it can be corrected in one place. JOIN brings the facts together again when you need them.
@@theory
- **ON** says when two rows belong together, usually \`foreign key = primary key\`.
- **INNER JOIN** keeps only rows with a partner in both tables.
- **LEFT JOIN** keeps every row of the left table. Where there is no partner, the other columns are \`NULL\`.
- **More partners, more rows:** a customer with three orders appears three times.

Beginners most often use INNER JOIN and then wonder why customers without orders are missing.
@@example
\`\`\`sql
-- customers: (1, Rina), (2, Karim), (3, Mitu)
-- orders:    (customer_id 1, 500), (1, 200), (3, 900)
SELECT c.name, o.amount
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
ORDER BY c.id, o.amount;
\`\`\`

1. Rina has two orders, so she gets two rows: 200 and 500.
2. Karim has none. LEFT JOIN keeps him with the amount \`NULL\`.
3. Mitu gets one row: 900.
4. That makes 4 rows. With INNER JOIN there would be 3, because Karim would be missing.
@@cases
- **Only orders with their customer:** INNER JOIN.
- **All customers, also those who never bought:** LEFT JOIN from customers.
- **Find who has no order:** LEFT JOIN, then \`WHERE o.customer_id IS NULL\`.
@@exceptions
- **A condition on the right table in WHERE** removes the \`NULL\` rows, so a LEFT JOIN behaves like an INNER JOIN. Put that condition into ON.
- **A forgotten ON condition** can pair every row with every row: 1,000 customers and 1,000 orders give 1,000,000 rows.
@@practice
An online shop joins orders, customers and products to print one invoice.
@@check
In the example, how many rows do you get if Karim also places one order and you use INNER JOIN?
`,deep:`
@@kind answer
@@answer
**A harder example: the total for every customer, with 0 for those who bought nothing.**

\`\`\`sql
SELECT c.name, COUNT(o.customer_id) AS orders, COALESCE(SUM(o.amount), 0) AS total
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
GROUP BY c.id, c.name
ORDER BY c.id;
\`\`\`

With the same data as before the result is:

- Rina: 2 orders, 200 + 500 = 700
- Karim: 0 orders, 0
- Mitu: 1 order, 900

1. The LEFT JOIN gives 4 rows. Karim's row has \`NULL\` in the order columns.
2. \`GROUP BY\` makes one group for each customer.
3. \`COUNT(o.customer_id)\` does not count \`NULL\`, so Karim gets 0. \`COUNT(*)\` would count his row and wrongly say 1.
4. \`SUM\` over only \`NULL\` gives \`NULL\`, and \`COALESCE\` turns that into 0.
@@exceptions
- **Sums that are too high:** if you also join a table with several rows for each order, such as payments, each amount is repeated and added more than once. Add up each table on its own first, then join the results.
- **NULL never equals NULL:** rows whose key is \`NULL\` find no partner.
- **Speed:** the database looks for partners by key. An index on \`orders.customer_id\` often makes a join on large tables much faster.
@@check
You want only customers whose total is above 600. Does this condition belong in WHERE or in HAVING, and why?
`},
bn:{first:`
@@kind concept
@@what
**JOIN** দিয়ে দুটি টেবিলের যে সারিগুলো একে অন্যের সঙ্গে সম্পর্কিত, সেগুলো পাশাপাশি আনা হয়। যেমন প্রতিটি অর্ডারের পাশে সেই অর্ডার দেওয়া ক্রেতার নাম।
@@basis
একটি স্কুলে এক তালিকায় আছে রোল আর নাম, আরেক তালিকায় আছে রোল আর নম্বর। "রিনা: 82" লিখতে হলে আপনি দুই তালিকায় একই রোল খুঁজে মেলান। এখানে রোল হলো key, আর এই মেলানোর কাজটিই JOIN।
@@importance
ভালো ডেটাবেজে একটি তথ্য একবারই রাখা হয়। ক্রেতার নাম শুধু একটি টেবিলে থাকে, তাই ভুল হলে এক জায়গায় ঠিক করলেই চলে। দরকারের সময় JOIN সেই তথ্যগুলো আবার একসঙ্গে আনে।
@@theory
- **ON** বলে দেয় কোন সারি কার সঙ্গে মিলবে। সাধারণত লেখা হয় \`foreign key = primary key\`।
- **INNER JOIN** শুধু সেই সারিগুলো রাখে, যাদের জোড়া দুই টেবিলেই আছে।
- **LEFT JOIN** বাঁ দিকের টেবিলের সব সারি রাখে। জোড়া না থাকলে অন্য টেবিলের ঘরগুলো \`NULL\` হয়।
- **জোড়া বেশি হলে সারিও বেশি:** যে ক্রেতার তিনটি অর্ডার, তার নাম তিনবার আসে।

নতুনরা প্রায়ই INNER JOIN লেখেন, তারপর অবাক হন যে অর্ডার না করা ক্রেতারা কোথায় গেল।
@@example
\`\`\`sql
-- customers: (1, Rina), (2, Karim), (3, Mitu)
-- orders:    (customer_id 1, 500), (1, 200), (3, 900)
SELECT c.name, o.amount
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
ORDER BY c.id, o.amount;
\`\`\`

1. Rina-র দুটি অর্ডার, তাই তার দুটি সারি আসে: 200 আর 500।
2. Karim-এর কোনো অর্ডার নেই। LEFT JOIN তাকেও রাখে, শুধু amount হয় \`NULL\`।
3. Mitu-র একটি সারি আসে: 900।
4. মোট 4টি সারি। INNER JOIN লিখলে 3টি আসত, কারণ Karim বাদ পড়ত।
@@cases
- **শুধু অর্ডার আর তার ক্রেতা চাই:** INNER JOIN।
- **সব ক্রেতা চাই, যারা কখনো কেনেনি তারাও:** customers থেকে LEFT JOIN।
- **কার কোনো অর্ডার নেই জানতে চাই:** LEFT JOIN, তারপর \`WHERE o.customer_id IS NULL\`।
@@exceptions
- **ডান দিকের টেবিলের শর্ত WHERE-এ লিখলে** \`NULL\` সারিগুলো বাদ পড়ে যায়। তখন LEFT JOIN আসলে INNER JOIN-এর মতো কাজ করে। শর্তটি ON-এর ভেতরে লিখুন।
- **ON-এর শর্ত লিখতে ভুলে গেলে** প্রতিটি সারি সব সারির সঙ্গে জোড়া লাগতে পারে। 1,000 ক্রেতা আর 1,000 অর্ডার থেকে তখন 1,000,000 সারি আসে।
@@practice
একটি অনলাইন দোকান একটি invoice ছাপাতে অর্ডার, ক্রেতা আর পণ্যের টেবিল JOIN করে।
@@check
উদাহরণে Karim-ও যদি একটি অর্ডার দেয় আর আপনি INNER JOIN লেখেন, তাহলে কয়টি সারি পাবেন?
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: প্রত্যেক ক্রেতার মোট খরচ, আর যারা কিছু কেনেনি তাদের জন্য 0।**

\`\`\`sql
SELECT c.name, COUNT(o.customer_id) AS orders, COALESCE(SUM(o.amount), 0) AS total
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
GROUP BY c.id, c.name
ORDER BY c.id;
\`\`\`

আগের ডেটা দিয়ে ফল হবে:

- Rina: 2টি অর্ডার, 200 + 500 = 700
- Karim: 0টি অর্ডার, মোট 0
- Mitu: 1টি অর্ডার, মোট 900

1. LEFT JOIN থেকে 4টি সারি আসে। Karim-এর সারিতে অর্ডারের ঘরগুলো \`NULL\`।
2. \`GROUP BY\` প্রত্যেক ক্রেতার জন্য একটি করে দল বানায়।
3. \`COUNT(o.customer_id)\` \`NULL\` গোনে না, তাই Karim পায় 0। \`COUNT(*)\` লিখলে তার সারিটিও গোনা হতো আর ভুল করে 1 আসত।
4. শুধু \`NULL\`-এর ওপর \`SUM\` করলে \`NULL\` আসে। \`COALESCE\` সেটিকে 0 বানিয়ে দেয়।
@@exceptions
- **যোগফল বেশি এসে যাওয়া:** যে টেবিলে প্রতি অর্ডারের একাধিক সারি আছে, যেমন payments, সেটিও JOIN করলে একই amount বারবার আসে আর বারবার যোগ হয়। আগে প্রতিটি টেবিলের যোগফল আলাদা করে বের করুন, তারপর JOIN করুন।
- **NULL কখনো NULL-এর সমান নয়:** key-এর ঘরে \`NULL\` থাকলে সেই সারির জোড়া পাওয়া যায় না।
- **গতি:** ডেটাবেজ key ধরে জোড়া খোঁজে। বড় টেবিলে \`orders.customer_id\`-এর ওপর index থাকলে JOIN প্রায়ই অনেক দ্রুত হয়।
@@check
শুধু সেই ক্রেতাদের চান, যাদের মোট 600-এর বেশি। শর্তটি WHERE-এ লিখবেন, নাকি HAVING-এ? কেন?
`}},

{id:'keys',ask:['primary key foreign key','primary foreign key','primary key foreign'],around:'sql database table',
en:{first:`
@@kind compare
@@answer
A **primary key** identifies one row in its own table. A **foreign key** is a column that stores the primary key of a row in another table, and so connects the two tables.
@@names
Primary key | Foreign key
@@row
Its job | names exactly one row | points to a row of another table
@@row
Same value twice? | never | allowed, one customer can have many orders
@@row
Can it be empty (NULL)? | no | yes, unless you forbid it
@@row
How many in a table | one, but it can consist of several columns | as many as needed
@@example
- **customers:** \`id = 7\`, name "Rina". Here \`id\` is the primary key.
- **orders:** \`id = 101, customer_id = 7\` and \`id = 102, customer_id = 7\`. Here \`customer_id\` is the foreign key.

The value 7 exists once in customers, but twice in orders. If somebody tries to save an order with \`customer_id = 99\` and there is no customer 99, the database refuses it.
@@cases
- **Every table:** give it a primary key, so that you can change or delete exactly one row.
- **"Belongs to", such as an order and its customer:** put the foreign key into the table on the "many" side, here orders.
- **Many to many, such as students and courses:** make a third table with two foreign keys.
@@exceptions
- A phone number or email address looks like a good primary key, but people change them. Use a number without a meaning, and make the email \`UNIQUE\`.
- SQLite checks foreign keys only after \`PRAGMA foreign_keys = ON\`.
`,deep:`
@@kind answer
@@answer
**A harder example: students and courses.** One student takes many courses, and one course has many students. A foreign key in only one of the tables cannot store that.

\`\`\`sql
CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE courses  (id INTEGER PRIMARY KEY, title TEXT NOT NULL);
CREATE TABLE enrolments (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  course_id  INTEGER NOT NULL REFERENCES courses(id),
  PRIMARY KEY (student_id, course_id)
);
\`\`\`

1. Each row of \`enrolments\` says: this student takes this course.
2. Both columns are foreign keys, so a row with an unknown student or course is refused.
3. Together they form the primary key. So the same student cannot be entered twice for the same course.
4. \`ON DELETE CASCADE\`: when a student is deleted, their enrolments are deleted too. A course with students cannot be deleted, because its foreign key has no such rule.
@@exceptions
- **Be careful with CASCADE.** For bills and payments, losing the rows would be a disaster. Refuse the delete there, or only mark the customer as inactive.
- **A foreign key does not always get an index by itself.** PostgreSQL and SQLite do not create one, MySQL (InnoDB) does. Without it, joins and deletes on large tables are slow.
@@check
Where would you store the grade that a student got in a course, and why there?
`},
bn:{first:`
@@kind compare
@@answer
**Primary key** নিজের টেবিলের একটি নির্দিষ্ট সারিকে চিনিয়ে দেয়। **Foreign key** হলো এমন একটি কলাম, যেখানে অন্য টেবিলের কোনো সারির primary key রাখা হয়। এভাবেই দুটি টেবিল যুক্ত হয়।
@@names
Primary key | Foreign key
@@row
কাজ | ঠিক একটি সারিকে চিনিয়ে দেওয়া | অন্য টেবিলের একটি সারি দেখিয়ে দেওয়া
@@row
একই মান দুবার থাকতে পারে? | কখনো না | পারে, এক ক্রেতার অনেক অর্ডার থাকে
@@row
খালি (NULL) থাকতে পারে? | না | পারে, যদি আপনি নিষেধ না করেন
@@row
এক টেবিলে কয়টি | একটি, তবে কয়েকটি কলাম মিলিয়েও হতে পারে | যত দরকার
@@example
- **customers:** \`id = 7\`, নাম "Rina"। এখানে \`id\` হলো primary key।
- **orders:** \`id = 101, customer_id = 7\` আর \`id = 102, customer_id = 7\`। এখানে \`customer_id\` হলো foreign key।

customers টেবিলে 7 আছে একবার, কিন্তু orders টেবিলে দুবার। 99 নম্বর কোনো ক্রেতা না থাকলে কেউ \`customer_id = 99\` দিয়ে অর্ডার রাখতে গেলে ডেটাবেজ সেটি নেবে না।
@@cases
- **প্রতিটি টেবিলে:** একটি primary key রাখুন। তাহলে ঠিক একটি সারি বদলানো বা মোছা যায়।
- **একজনের অনেকগুলো জিনিস, যেমন ক্রেতা আর তার অর্ডার:** যেদিকে অনেকগুলো, foreign key রাখুন সেই টেবিলে। এখানে সেটি orders।
- **দুদিকেই অনেক, যেমন ছাত্র আর কোর্স:** দুটি foreign key দিয়ে তৃতীয় একটি টেবিল বানান।
@@exceptions
- ফোন নম্বর বা ইমেইলকে ভালো primary key মনে হয়, কিন্তু মানুষ এগুলো বদলায়। তাই আলাদা একটি সংখ্যা নিন, আর ইমেইলকে \`UNIQUE\` করে দিন।
- SQLite-এ \`PRAGMA foreign_keys = ON\` না লিখলে foreign key যাচাই হয় না।
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: ছাত্র আর কোর্স।** একজন ছাত্র অনেক কোর্স নেয়, আবার একটি কোর্সে অনেক ছাত্র থাকে। শুধু একটি টেবিলে foreign key রেখে এটি বোঝানো যায় না।

\`\`\`sql
CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE courses  (id INTEGER PRIMARY KEY, title TEXT NOT NULL);
CREATE TABLE enrolments (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  course_id  INTEGER NOT NULL REFERENCES courses(id),
  PRIMARY KEY (student_id, course_id)
);
\`\`\`

1. \`enrolments\`-এর প্রতিটি সারি বলে, এই ছাত্র এই কোর্স নিয়েছে।
2. দুটি কলামই foreign key। তাই যে ছাত্র বা কোর্স নেই, তার সারি রাখা যায় না।
3. দুটি কলাম মিলে primary key। তাই একই ছাত্রকে একই কোর্সে দুবার রাখা যায় না।
4. \`ON DELETE CASCADE\` থাকায় একজন ছাত্রকে মুছলে তার enrolment-গুলোও মুছে যায়। কোর্সের বেলায় এই নিয়ম দেওয়া নেই, তাই ছাত্র আছে এমন কোর্স মোছা যায় না।
@@exceptions
- **CASCADE ভেবেচিন্তে ব্যবহার করুন।** বিল বা পেমেন্টের সারি মুছে গেলে বড় ক্ষতি হয়। সেখানে মুছতে দেবেন না, অথবা ক্রেতাকে শুধু নিষ্ক্রিয় বলে চিহ্নিত করুন।
- **Foreign key দিলেই index তৈরি হয় না।** PostgreSQL আর SQLite নিজে থেকে বানায় না, MySQL (InnoDB) বানায়। Index না থাকলে বড় টেবিলে JOIN আর delete ধীর হয়।
@@check
একজন ছাত্র একটি কোর্সে যে গ্রেড পেল, সেটি কোথায় রাখবেন? সেখানে কেন?
`}},

{id:'index',ask:['index','indexing'],around:'database sql table',
en:{first:`
@@kind concept
@@what
A database **index** is an extra sorted structure that tells the database where the rows with a certain value are, so that it does not have to read the whole table.
@@basis
A thick book has a list of terms at the end, in alphabetical order with page numbers. You look up the word and go straight to page 214. The list is the index, and the pages are the table.
@@importance
Without an index a search by email reads every row. With 100 rows nobody notices. With 10 million rows the page hangs, and every login waits.
@@theory
- **Sorted keys:** most databases use a B-tree, in which every step rules out most of the remaining values.
- **Pointer to the row:** behind each value stands the place of its row.
- **Kept up to date:** each INSERT and DELETE, and each UPDATE of that column, must also change the index.

Beginners most often think that more indexes are always better.
@@example
\`\`\`sql
CREATE INDEX idx_users_email ON users(email);
SELECT name FROM users WHERE email = 'rina@example.com';
\`\`\`

1. Without the index the database checks all rows, for example 1,000,000.
2. With a structure that only halved the rest each time, about 20 steps would do, because 2^20 = 1048576.
3. A B-tree has hundreds of branches at each step, so 3 or 4 steps are usually enough.
@@cases
- **Columns in WHERE that match few rows:** email, order number.
- **Columns used to join tables:** \`orders.customer_id\`.
- **Sorting large results:** an index on \`created_at\` helps to show the newest 20 entries.
@@exceptions
- **Small tables:** reading everything is just as fast.
- **A value that most rows have,** such as \`active = true\`: the database often reads the table anyway.
- **A function around the column:** \`WHERE LOWER(email) = ...\` cannot use a normal index on \`email\`.
@@practice
A hospital system looks up a patient by number in milliseconds, because the patient number is a primary key and so has an index.
@@check
A table receives 5,000 new rows each second and is searched once a day. Would you add five indexes? Why?
`,deep:`
@@kind answer
@@answer
**A harder example: an index over two columns, and why the order matters.**

\`\`\`sql
CREATE INDEX idx_orders_customer_date ON orders(customer_id, created_at);
\`\`\`

Think of a phone book that is sorted by last name and then by first name.

1. \`WHERE customer_id = 7\`: fast. All rows of customer 7 stand together.
2. \`WHERE customer_id = 7 AND created_at >= '2026-01-01'\`: very fast. Within customer 7 the rows are sorted by date.
3. \`WHERE created_at >= '2026-01-01'\` alone: this index helps little. It is like looking for everybody with the first name Rina in a book sorted by last names.

So put the column that is compared with \`=\` first, and the one with a range after it.
@@reason
**Measure, do not guess.** Write \`EXPLAIN\` before the query (\`EXPLAIN QUERY PLAN\` in SQLite). The words "Seq Scan" or "SCAN" mean that the whole table is read. "Index Scan" or "SEARCH ... USING INDEX" mean that the index is used.
@@exceptions
- **Search in the middle of a text:** \`LIKE '%phone%'\` cannot use a normal B-tree index. Use full-text search.
- **Every index costs storage and writing time.** Remove those that no query uses.
@@check
You often run \`WHERE status = 'open' AND customer_id = 7\`, and half of all orders are open. Which column would you put first, and why?
`},
bn:{first:`
@@kind concept
@@what
ডেটাবেজের **index** হলো আলাদা করে রাখা একটি সাজানো তালিকা। কোন মানের সারি কোথায় আছে, এটি তা বলে দেয়। তাই ডেটাবেজকে পুরো টেবিল পড়তে হয় না।
@@basis
মোটা বইয়ের শেষে একটি শব্দসূচি থাকে, অক্ষর ধরে সাজানো আর পাশে পাতার নম্বর। আপনি শব্দটি দেখে সোজা 214 পাতায় চলে যান। এখানে শব্দসূচি হলো index, আর বইয়ের পাতাগুলো হলো টেবিল।
@@importance
Index না থাকলে ইমেইল দিয়ে কাউকে খুঁজতে প্রতিটি সারি পড়তে হয়। 100 সারিতে কেউ টের পায় না। কিন্তু 1 কোটি সারি হলে পেজ আটকে থাকে, আর প্রতিটি login-এ অপেক্ষা করতে হয়।
@@theory
- **সাজানো মান:** বেশির ভাগ ডেটাবেজ B-tree ব্যবহার করে। প্রতি ধাপে বাকি মানগুলোর বড় অংশ বাদ পড়ে যায়।
- **সারির ঠিকানা:** প্রতিটি মানের সঙ্গে লেখা থাকে তার সারিটি কোথায়।
- **সব সময় হালনাগাদ রাখা:** নতুন সারি এলে, সারি মুছলে বা ওই কলাম বদলালে index-ও বদলাতে হয়।

নতুনরা প্রায়ই ভাবেন, index যত বেশি তত ভালো। আসলে তা নয়।
@@example
\`\`\`sql
CREATE INDEX idx_users_email ON users(email);
SELECT name FROM users WHERE email = 'rina@example.com';
\`\`\`

1. Index না থাকলে ডেটাবেজ সব সারি দেখে, ধরুন 1,000,000টি।
2. প্রতি ধাপে বাকিটা শুধু অর্ধেক হলেও 20 ধাপেই হয়ে যেত, কারণ 2^20 = 1048576।
3. B-tree-তে প্রতি ধাপে কয়েক শ ভাগ থাকে। তাই সাধারণত 3 বা 4 ধাপেই সারিটি পাওয়া যায়।
@@cases
- **WHERE-এ যে কলাম দিয়ে অল্প কয়েকটি সারি মেলে:** যেমন ইমেইল বা অর্ডার নম্বর।
- **যে কলাম দিয়ে টেবিল JOIN করেন:** যেমন \`orders.customer_id\`।
- **বড় ফলাফল সাজানো:** \`created_at\`-এর ওপর index থাকলে সবচেয়ে নতুন 20টি সারি দ্রুত দেখানো যায়।
@@exceptions
- **ছোট টেবিল:** পুরোটা পড়তেও একই সময় লাগে।
- **যে মান বেশির ভাগ সারিতেই আছে,** যেমন \`active = true\`: ডেটাবেজ তখন প্রায়ই পুরো টেবিলই পড়ে।
- **কলামের ওপর function:** \`WHERE LOWER(email) = ...\` লিখলে \`email\`-এর সাধারণ index কাজে লাগে না।
@@practice
হাসপাতালের system রোগীর নম্বর দিয়ে কয়েক মিলিসেকেন্ডে তথ্য বের করে। কারণ রোগীর নম্বরটি primary key, আর তার index আছে।
@@check
একটি টেবিলে প্রতি সেকেন্ডে 5,000 নতুন সারি আসে, কিন্তু দিনে মাত্র একবার খোঁজা হয়। সেখানে কি পাঁচটি index দেবেন? কেন?
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: দুটি কলামের ওপর একটি index, আর কোনটি আগে সেটি কেন জরুরি।**

\`\`\`sql
CREATE INDEX idx_orders_customer_date ON orders(customer_id, created_at);
\`\`\`

ভাবুন একটি ফোনবই, যা আগে পদবি, তারপর নাম ধরে সাজানো।

1. \`WHERE customer_id = 7\`: দ্রুত। 7 নম্বর ক্রেতার সব সারি একসঙ্গে আছে।
2. \`WHERE customer_id = 7 AND created_at >= '2026-01-01'\`: খুব দ্রুত। 7 নম্বর ক্রেতার ভেতরে সারিগুলো তারিখ ধরে সাজানো।
3. শুধু \`WHERE created_at >= '2026-01-01'\`: এই index তেমন কাজে লাগে না। পদবি ধরে সাজানো বইয়ে "রিনা" নামের সবাইকে খোঁজার মতো।

তাই যে কলাম \`=\` দিয়ে মেলানো হয়, সেটি আগে রাখুন। যেটিতে ছোট-বড় দেখা হয়, সেটি পরে রাখুন।
@@reason
**আন্দাজ না করে মেপে দেখুন।** Query-র আগে \`EXPLAIN\` লিখুন (SQLite-এ \`EXPLAIN QUERY PLAN\`)। "Seq Scan" বা "SCAN" দেখলে বুঝবেন পুরো টেবিল পড়া হচ্ছে। "Index Scan" বা "SEARCH ... USING INDEX" দেখলে বুঝবেন index কাজে লাগছে।
@@exceptions
- **লেখার মাঝখানে খোঁজা:** \`LIKE '%phone%'\` সাধারণ B-tree index ব্যবহার করতে পারে না। তখন full-text search লাগে।
- **প্রতিটি index-এ জায়গা আর লেখার সময় লাগে।** যেটি কোনো query-তে কাজে লাগে না, সেটি মুছে দিন।
@@check
আপনি প্রায়ই \`WHERE status = 'open' AND customer_id = 7\` চালান, আর অর্ধেক অর্ডারই open। Index-এ কোন কলামটি আগে রাখবেন, আর কেন?
`}},

{id:'overfitting',ask:['overfitting','overfit','overfitting underfitting'],around:'machine learning model ml ai',
en:{first:`
@@kind concept
@@what
**Overfitting** means that a model has learned its training data too exactly, including the chance details, and is therefore clearly worse on new data.
@@basis
A student memorises the answers of last year's exam. In a repeat of that exam they get full marks. In a new exam with other numbers they fail, because they never understood the method. Last year's exam is the training data, and the new exam is the real world.
@@importance
A model is built for cases it has not seen. If you only look at the training result, you publish a model that seems excellent and fails with the first real customers.
@@theory
- **Training data:** the model adjusts itself to these examples.
- **Validation data:** examples it does not learn from. You use them to choose settings.
- **Test data:** used once at the very end for an honest result.
- **The gap:** good in training and clearly worse in validation means overfitting. Bad in both means **underfitting**: the model is too simple.

Beginners most often measure the model on the data it was trained with.
@@example
Two models predict whether a customer will leave (made-up figures):

1. **Model A:** 99% right in training, 71% in validation. The gap is 99 - 71 = 28 points.
2. **Model B:** 84% in training, 82% in validation. The gap is 84 - 82 = 2 points.
3. Choose model B. On new customers it is right more often, although its training result looks worse.
@@cases
- **Little data:** collect more, or use a simpler model.
- **A decision tree:** limit its depth, so that it cannot make a rule for every single row.
- **A neural network:** stop when the validation result no longer improves (early stopping), or use dropout.
@@exceptions
- A small gap is normal. It becomes a problem when it is large or keeps growing.
- A very good result in both can be a warning as well. A column may give the answer away (data leakage), for example "date of cancellation" when you predict cancellations.
@@practice
A bank tests its credit model on customers from a later year than the training data. So it sees whether the rules still work for new people.
@@check
A model reaches 62% in training and 61% in validation. Is it overfitting? What would you try next?
`,deep:`
@@kind answer
@@answer
**A harder example: watch the model while it learns.** These are made-up error values after each round, and lower is better.

- **Training error:** 0.60, 0.40, 0.28, 0.19, 0.12
- **Validation error:** 0.62, 0.45, 0.38, 0.41, 0.49

1. In rounds 1 to 3 both errors fall. The model learns patterns that also hold for new data.
2. From round 4 the training error still falls, but the validation error rises from 0.38 to 0.41. Now it learns details that exist only in the training data.
3. Stop there and keep the model of round 3. This is early stopping.
@@reason
**Bias and variance.** A model that is too simple makes the same kind of mistake everywhere (high bias, underfitting). A model that is too flexible changes a lot when a few training rows change (high variance, overfitting). Regularisation, such as L2, punishes large weights and so makes the model less flexible.
@@exceptions
- **The validation data wears out.** If you try 200 settings and keep the best, you have partly adapted to the validation data. That is why the test data is used only once.
- **Small data sets:** one split can be lucky. With 5-fold cross-validation the model is trained five times, and each part is used once for checking.
- **Time matters:** for prices or sales, train on the past and validate on later dates. A random split would let the model look into the future.
@@check
Someone fills missing values with the mean of the whole data set and splits it afterwards. Why is this a small form of cheating?
`},
bn:{first:`
@@kind concept
@@what
**Overfitting** মানে model তার training data খুব বেশি হুবহু শিখে ফেলেছে, এমনকি যেগুলো কাকতালীয় সেগুলোও। তাই নতুন ডেটায় তার ফল অনেক খারাপ হয়।
@@basis
একজন ছাত্র গত বছরের প্রশ্নের উত্তর মুখস্থ করেছে। একই প্রশ্নে পরীক্ষা হলে সে পুরো নম্বর পায়। কিন্তু সংখ্যা বদলে দিলে পারে না, কারণ নিয়মটি সে বোঝেনি। এখানে গত বছরের প্রশ্ন হলো training data, আর নতুন পরীক্ষা হলো আসল দুনিয়া।
@@importance
Model বানানো হয় এমন ডেটার জন্য, যা সে আগে দেখেনি। শুধু training-এর ফল দেখলে মনে হবে model দারুণ, অথচ আসল ব্যবহারকারীদের কাছে গিয়েই সে ভুল করবে।
@@theory
- **Training data:** এই উদাহরণগুলো দেখে model শেখে।
- **Validation data:** এগুলো থেকে model শেখে না। এগুলো দিয়ে আপনি setting বাছাই করেন।
- **Test data:** একদম শেষে একবার ব্যবহার করবেন, আসল ফল জানার জন্য।
- **দুটির তফাত:** training-এ ভালো কিন্তু validation-এ অনেক খারাপ মানে overfitting। দুটিতেই খারাপ মানে **underfitting**, অর্থাৎ model খুব সরল।

নতুনরা প্রায়ই যে ডেটা দিয়ে শেখান, সেই ডেটা দিয়েই model যাচাই করেন।
@@example
কোন ক্রেতা চলে যাবে, দুটি model তা অনুমান করছে (বানানো সংখ্যা):

1. **Model A:** training-এ 99% ঠিক, validation-এ 71%। তফাত 99 - 71 = 28।
2. **Model B:** training-এ 84% ঠিক, validation-এ 82%। তফাত 84 - 82 = 2।
3. Model B নিন। Training-এর ফল কম হলেও নতুন ক্রেতাদের বেলায় সে বেশি ঠিক বলে।
@@cases
- **ডেটা কম:** আরও ডেটা জোগাড় করুন, অথবা সরল model নিন।
- **Decision tree:** গভীরতা সীমিত করুন, যাতে সে প্রতিটি সারির জন্য আলাদা নিয়ম বানাতে না পারে।
- **Neural network:** validation-এর ফল আর ভালো না হলে থামুন (early stopping), অথবা dropout ব্যবহার করুন।
@@exceptions
- অল্প তফাত থাকা স্বাভাবিক। তফাত অনেক বেশি হলে বা বাড়তে থাকলে সেটি সমস্যা।
- দুটিতেই খুব ভালো ফলও সন্দেহের কারণ হতে পারে। হয়তো কোনো কলাম উত্তরটি আগেই বলে দিচ্ছে (data leakage)। যেমন কে চলে যাবে তা অনুমান করতে গিয়ে "চলে যাওয়ার তারিখ" কলামটি রাখা।
@@practice
একটি ব্যাংক তার ঋণের model যাচাই করে training data-র পরের বছরের গ্রাহকদের দিয়ে। এতে বোঝা যায়, নিয়মগুলো নতুন মানুষের বেলায়ও কাজ করে কি না।
@@check
একটি model training-এ 62% আর validation-এ 61% ঠিক বলে। এটি কি overfitting? এরপর আপনি কী করে দেখবেন?
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: শেখার সময় model-এর দিকে নজর রাখা।** প্রতি রাউন্ডের পরে ভুলের পরিমাণ (বানানো সংখ্যা, যত কম তত ভালো):

- **Training error:** 0.60, 0.40, 0.28, 0.19, 0.12
- **Validation error:** 0.62, 0.45, 0.38, 0.41, 0.49

1. রাউন্ড 1 থেকে 3 পর্যন্ত দুটিই কমছে। Model এমন নিয়ম শিখছে, যা নতুন ডেটাতেও খাটে।
2. রাউন্ড 4-এ training error কমলেও validation error 0.38 থেকে বেড়ে 0.41 হয়েছে। এখন সে এমন খুঁটিনাটি শিখছে, যা শুধু training data-তেই আছে।
3. এখানেই থামুন, আর রাউন্ড 3-এর model-টি রাখুন। একেই early stopping বলে।
@@reason
**Bias আর variance।** খুব সরল model সব জায়গায় একই ধরনের ভুল করে (high bias, underfitting)। আর খুব নমনীয় model কয়েকটি training সারি বদলালেই অনেক বদলে যায় (high variance, overfitting)। L2-এর মতো regularisation বড় weight-এর জন্য শাস্তি দেয়, তাই model কম নমনীয় হয়।
@@exceptions
- **Validation data-ও একসময় পুরোনো হয়ে যায়।** 200টি setting দেখে সেরাটি রাখলে আপনি কিছুটা validation data-র সঙ্গেই মানিয়ে নিলেন। এজন্যই test data একবারের বেশি ব্যবহার করতে নেই।
- **ডেটা কম হলে:** একবার ভাগ করা ভাগ্যের ওপর নির্ভর করে। 5-fold cross-validation-এ model পাঁচবার শেখে, আর প্রতিটি ভাগ একবার করে যাচাইয়ের কাজে লাগে।
- **সময়ের হিসাব থাকলে:** দাম বা বিক্রির বেলায় আগের ডেটা দিয়ে শেখান, পরের তারিখ দিয়ে যাচাই করুন। এলোমেলো ভাগ করলে model ভবিষ্যৎ দেখে ফেলে।
@@check
কেউ পুরো ডেটার গড় দিয়ে ফাঁকা ঘর পূরণ করল, তারপর ডেটা ভাগ করল। এটি কেন এক ধরনের ফাঁকি?
`}},

{id:'supervised',ask:['supervised unsupervised','supervised learning unsupervised learning'],around:'machine learning ml ai',
en:{first:`
@@kind compare
@@answer
In **supervised learning** every training example comes with the right answer, and the model learns to predict it. In **unsupervised learning** there are no answers, and the model looks for groups or patterns by itself.
@@names
Supervised | Unsupervised
@@row
Training data | examples with the right answer (labels) | examples without answers
@@row
Typical question | which price, which class? | which of these belong together?
@@row
Known methods | regression, decision trees | k-means, PCA
@@row
How you check it | compare with the known answers | harder: a person must judge if the groups make sense
@@example
A shop has the shopping data of 1,000 customers (a made-up case).
- **Supervised:** for each past customer it is known whether they left. The model learns from this and says for a new customer: "will probably leave".
- **Unsupervised:** nobody has marked anything. The model finds three groups, for example "often, small amounts", "rarely, large amounts" and "only in sales". A person gives the groups these names.

The data can be the same. The difference is whether a right answer stands next to it.
@@cases
- **Spam or not, price of a flat, disease in an X-ray:** supervised, because there are past cases with known answers.
- **Customer groups for marketing:** unsupervised, because nobody knows the groups beforehand.
- **Unusual logins:** often unsupervised, because there are hardly any examples of new attacks.
@@exceptions
- There are forms in between. Large language models first learn from text whose next word is the answer (self-supervised). In reinforcement learning a program learns from rewards.
- Groups found by the model are not automatically true. K-means always gives as many groups as you ask for, even in random data.
`,deep:`
@@kind answer
@@answer
**A harder example: k-means by hand, with one dimension.** Six customers spend 2, 3, 4, 20, 22, 24 (hundred taka). We want 2 groups and start with the centres 2 and 3.

1. **Assign:** each value goes to the nearest centre. Only 2 belongs to centre 2. The values 3, 4, 20, 22, 24 belong to centre 3.
2. **Move the centres:** the first stays 2. The second becomes (3 + 4 + 20 + 22 + 24) / 5 = 14.6.
3. **Assign again:** now 2, 3 and 4 are nearer to 2, and 20, 22 and 24 are nearer to 14.6.
4. **Move again:** (2 + 3 + 4) / 3 = 3 and (20 + 22 + 24) / 3 = 22.
5. Nothing changes any more, so the result is two groups with the centres 3 and 22.

No answer was given at any point. The model only used the distances.
@@reason
**What this means for your project:** labels cost time and money, because people must write them. A common way is to group the data first, then label a small part of each group, and train a supervised model with that.
@@exceptions
- **Scale matters.** If income is in taka and age in years, income decides everything, because its numbers are larger. Bring the columns to the same scale first.
- **The start matters.** Other first centres can lead to other groups, so programs run k-means several times and keep the best result.
@@check
You have 50,000 photos of leaves, and 500 of them are marked "healthy" or "ill". Which kind of learning would you use, and for what?
`},
bn:{first:`
@@kind compare
@@answer
**Supervised learning**-এ প্রতিটি উদাহরণের সঙ্গে ঠিক উত্তরটি দেওয়া থাকে, আর model সেই উত্তর অনুমান করতে শেখে। **Unsupervised learning**-এ কোনো উত্তর দেওয়া থাকে না, model নিজেই মিল খুঁজে দল বানায়।
@@names
Supervised | Unsupervised
@@row
Training data | উত্তরসহ উদাহরণ (label) | উত্তর ছাড়া উদাহরণ
@@row
যেমন প্রশ্ন | দাম কত, কোন ধরনের? | কোনগুলো একই দলের?
@@row
পরিচিত পদ্ধতি | regression, decision tree | k-means, PCA
@@row
যেভাবে যাচাই করবেন | জানা উত্তরের সঙ্গে মিলিয়ে | একটু কঠিন, দলগুলোর মানে আছে কি না মানুষকে দেখতে হয়
@@example
একটি দোকানের কাছে 1,000 ক্রেতার কেনাকাটার ডেটা আছে (বানানো ঘটনা)।
- **Supervised:** আগের কোন ক্রেতা চলে গেছে, তা জানা আছে। Model সেখান থেকে শিখে নতুন ক্রেতার জন্য বলে, "সম্ভবত চলে যাবে"।
- **Unsupervised:** কেউ কিছু চিহ্নিত করে দেয়নি। Model তিনটি দল খুঁজে পায়। যেমন "ঘন ঘন আসে, অল্প কেনে", "কম আসে, বেশি কেনে" আর "শুধু ছাড়ের সময় আসে"। এই নামগুলো দেয় মানুষ।

ডেটা একই হতে পারে। তফাত হলো, পাশে ঠিক উত্তরটি লেখা আছে কি না।
@@cases
- **Spam কি না, ফ্ল্যাটের দাম, এক্স-রেতে রোগ:** supervised, কারণ উত্তর জানা আছে এমন আগের উদাহরণ পাওয়া যায়।
- **মার্কেটিংয়ের জন্য ক্রেতার দল:** unsupervised, কারণ দলগুলো আগে থেকে কেউ জানে না।
- **অস্বাভাবিক login ধরা:** বেশির ভাগ সময় unsupervised, কারণ নতুন ধরনের আক্রমণের উদাহরণ খুব কম থাকে।
@@exceptions
- মাঝামাঝি ধরনও আছে। বড় language model প্রথমে সাধারণ লেখা থেকে শেখে, যেখানে পরের শব্দটিই উত্তর (self-supervised)। আর reinforcement learning-এ প্রোগ্রাম শেখে পুরস্কার থেকে।
- Model দল বানালেই সেটি সত্যি হয়ে যায় না। K-means-এ যতটি দল চাইবেন ততটিই দেবে, এলোমেলো ডেটা থেকেও।
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: হাতে হাতে k-means।** ছয়জন ক্রেতার খরচ (শত টাকায়) 2, 3, 4, 20, 22, 24। আমরা 2টি দল চাই, আর শুরুর কেন্দ্র ধরি 2 আর 3।

1. **ভাগ করা:** প্রতিটি মান সবচেয়ে কাছের কেন্দ্রে যায়। কেন্দ্র 2-এ যায় শুধু 2। বাকি 3, 4, 20, 22, 24 যায় কেন্দ্র 3-এ।
2. **কেন্দ্র সরানো:** প্রথমটি 2-ই থাকে। দ্বিতীয়টি হয় (3 + 4 + 20 + 22 + 24) / 5 = 14.6।
3. **আবার ভাগ করা:** এখন 2, 3, 4 কাছে আছে 2-এর, আর 20, 22, 24 কাছে আছে 14.6-এর।
4. **আবার কেন্দ্র সরানো:** (2 + 3 + 4) / 3 = 3 আর (20 + 22 + 24) / 3 = 22।
5. এরপর আর কিছু বদলায় না। তাই ফল হলো দুটি দল, যাদের কেন্দ্র 3 আর 22।

কোথাও কোনো উত্তর বলে দেওয়া হয়নি। Model শুধু দূরত্ব দেখেছে।
@@reason
**আপনার প্রজেক্টে এর মানে কী:** label বানাতে সময় আর টাকা লাগে, কারণ মানুষকে হাতে লিখতে হয়। তাই অনেকে আগে ডেটাকে দলে ভাগ করেন, তারপর প্রতিটি দলের অল্প কিছুতে label দেন, আর সেটি দিয়ে supervised model শেখান।
@@exceptions
- **মাপের একক জরুরি।** আয় টাকায় আর বয়স বছরে থাকলে আয়ই সব ঠিক করে দেয়, কারণ তার সংখ্যাগুলো বড়। আগে সব কলাম একই মাপে আনুন।
- **শুরুর কেন্দ্র জরুরি।** অন্য কেন্দ্র দিয়ে শুরু করলে অন্য দল পাওয়া যেতে পারে। তাই প্রোগ্রামগুলো k-means কয়েকবার চালিয়ে সবচেয়ে ভালো ফলটি রাখে।
@@check
আপনার কাছে পাতার 50,000টি ছবি আছে। তার মধ্যে 500টিতে লেখা আছে "সুস্থ" বা "অসুস্থ"। কোন ধরনের learning কোন কাজে ব্যবহার করবেন?
`}},

{id:'precision-recall',ask:['precision recall'],around:'machine learning model ml ai accuracy metric metrics',
en:{first:`
@@kind compare
@@answer
**Precision** asks: of everything the model reported, how much was right? **Recall** asks: of everything that was really there, how much did the model find?
@@names
Precision | Recall
@@row
How it is worked out | right reports / all reports | right reports / all real cases
@@row
Which mistake lowers it | a false alarm | a missed case
@@row
You raise it by | reporting only when very sure | reporting also when less sure
@@example
Among 1,000 emails 50 are spam. The filter reports 40 emails, and 30 of them are really spam.
- **Precision:** 30 / 40 = 0.75. Every fourth report is a false alarm.
- **Recall:** 30 / 50 = 0.6. The filter missed 50 - 30 = 20 spam emails.

The 30 right reports are the same in both. They are only compared with different totals.
@@cases
- **Spam filter:** precision first. An important email in the spam folder is worse than one advert in the inbox.
- **A first test for a disease:** recall first. A missed patient is worse than a second test for a healthy person.
- **Both matter:** the F1 score joins them in one number.
@@exceptions
- Accuracy alone can mislead. In the example a filter that never reports anything is right for 950 of 1,000 emails, that is 95%, and still finds no spam.
- Recall of 1.0 is easy: report everything. So never give one of the two without the other.
`,deep:`
@@kind answer
@@answer
**A harder example: move the threshold.** A model gives each payment a risk from 0 to 1. Really fraudulent are the ones marked with F (made-up data):

0.95 F, 0.90 F, 0.80, 0.70 F, 0.40, 0.30 F, 0.10, 0.05

There are 4 real frauds.

1. **Report from 0.85:** 2 reports, 2 right. Precision 2 / 2 = 1, recall 2 / 4 = 0.5.
2. **Report from 0.60:** 4 reports, 3 right. Precision 3 / 4 = 0.75, recall 3 / 4 = 0.75.
3. **Report from 0.20:** 6 reports, 4 right. Precision 4 / 6 = 0.67, recall 4 / 4 = 1.

A lower threshold can never lower recall, but it usually costs precision. The model did not change, only your decision.
@@reason
**The F1 score** is the harmonic mean: 2 × precision × recall / (precision + recall). For precision 1 and recall 0.5 this is 2 × 1 × 0.5 / 1.5 = 0.67, less than the normal mean of 0.75. So one weak value cannot hide behind a strong one.
@@exceptions
- **Rare cases:** if only 1 of 10,000 payments is fraud, even a good model reports many false alarms. Look at the number of reports your team can check each day.
- **Costs decide, not a rule:** estimate what one false alarm and one missed case cost, and choose the threshold with the lowest total.
@@check
A model reports 10 patients, 9 of them are really ill, and 90 people are ill in total. Work out both numbers. Would you use it as a first test?
`},
bn:{first:`
@@kind compare
@@answer
**Precision** জানতে চায়, model যতগুলো ধরেছে তার মধ্যে কতগুলো ঠিক। **Recall** জানতে চায়, আসলে যতগুলো ছিল তার মধ্যে কতগুলো ধরা পড়েছে।
@@names
Precision | Recall
@@row
যেভাবে বের করবেন | ঠিক ধরা / মোট যতগুলো ধরেছে | ঠিক ধরা / আসলে যতগুলো ছিল
@@row
কোন ভুলে কমে | ভুল করে ধরলে | ধরতে না পারলে
@@row
কীভাবে বাড়ে | খুব নিশ্চিত হলে তবেই ধরলে | একটু সন্দেহ হলেই ধরলে
@@example
1,000 ইমেইলের মধ্যে 50টি spam। Filter ধরেছে 40টি, তার মধ্যে 30টি সত্যিই spam।
- **Precision:** 30 / 40 = 0.75। মানে প্রতি চারটির একটি ভুল করে ধরা।
- **Recall:** 30 / 50 = 0.6। মানে 50 - 30 = 20টি spam ধরা পড়েনি।

দুটিতেই ঠিক ধরা ইমেইল 30টি। শুধু তুলনা করা হচ্ছে আলাদা মোটের সঙ্গে।
@@cases
- **Spam filter:** precision আগে। জরুরি ইমেইল spam ফোল্ডারে চলে যাওয়া ইনবক্সে একটি বিজ্ঞাপন আসার চেয়ে খারাপ।
- **রোগের প্রথম পরীক্ষা:** recall আগে। সুস্থ কাউকে আরেকবার পরীক্ষা করার চেয়ে রোগী বাদ পড়ে যাওয়া বেশি খারাপ।
- **দুটিই জরুরি:** F1 score দুটিকে এক সংখ্যায় আনে।
@@exceptions
- শুধু accuracy দেখলে ভুল ধারণা হতে পারে। উদাহরণে যে filter কখনো কিছুই ধরে না, সেও 1,000টির মধ্যে 950টিতে ঠিক, মানে 95%। অথচ একটি spam-ও সে ধরেনি।
- Recall 1.0 করা সহজ, সবকিছু ধরলেই হয়। তাই একটি সংখ্যা জানালে অন্যটিও জানান।
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: কত নম্বর থেকে ধরবেন, সেই সীমা বদলে দেখা।** একটি model প্রতিটি পেমেন্টকে 0 থেকে 1 পর্যন্ত ঝুঁকির নম্বর দেয়। যেগুলো সত্যিই প্রতারণা, তাদের পাশে F লেখা (বানানো ডেটা):

0.95 F, 0.90 F, 0.80, 0.70 F, 0.40, 0.30 F, 0.10, 0.05

আসল প্রতারণা 4টি।

1. **0.85 থেকে ধরলে:** 2টি ধরা পড়ে, 2টিই ঠিক। Precision 2 / 2 = 1, recall 2 / 4 = 0.5।
2. **0.60 থেকে ধরলে:** 4টি ধরা পড়ে, 3টি ঠিক। Precision 3 / 4 = 0.75, recall 3 / 4 = 0.75।
3. **0.20 থেকে ধরলে:** 6টি ধরা পড়ে, 4টি ঠিক। Precision 4 / 6 = 0.67, recall 4 / 4 = 1।

সীমা কমালে recall কখনো কমে না, কিন্তু precision সাধারণত কমে যায়। Model একই আছে, বদলেছে শুধু আপনার সিদ্ধান্ত।
@@reason
**F1 score** হলো harmonic mean: 2 × precision × recall / (precision + recall)। Precision 1 আর recall 0.5 হলে F1 হয় 2 × 1 × 0.5 / 1.5 = 0.67। সাধারণ গড় হতো 0.75। তাই একটি দুর্বল হলে অন্যটি দিয়ে তা ঢাকা যায় না।
@@exceptions
- **খুব বিরল ঘটনা:** 10,000 পেমেন্টে মাত্র 1টি প্রতারণা হলে ভালো model-ও অনেক ভুল সংকেত দেয়। আপনার টিম দিনে কয়টি যাচাই করতে পারবে, সেটিও দেখুন।
- **কোনো বাঁধা নিয়ম নেই, খরচ দেখে ঠিক করুন:** একটি ভুল সংকেতে কত ক্ষতি আর একটি বাদ পড়লে কত ক্ষতি, তা আন্দাজ করুন। যে সীমায় মোট ক্ষতি সবচেয়ে কম, সেটি নিন।
@@check
একটি model 10 জনকে রোগী বলেছে, তার মধ্যে 9 জন সত্যিই অসুস্থ। মোট অসুস্থ মানুষ 90 জন। দুটি সংখ্যা বের করুন। প্রথম পরীক্ষা হিসেবে এটি কি ব্যবহার করবেন?
`}},

{id:'etl',ask:['etl','etl elt','data pipeline'],around:'data engineering pipeline',
en:{first:`
@@kind concept
@@what
**ETL** stands for extract, transform, load. Data is taken out of its sources, cleaned and brought into one form, and then stored where people can analyse it.
@@basis
A restaurant buys vegetables from three markets, washes and cuts them, and puts them into labelled boxes in the fridge. The cook then only opens a box. Buying is extract, washing and cutting is transform, and the fridge is the data warehouse.
@@importance
The shop writes "Dhaka", the app writes "dhaka", and the bank writes "DHK". Without one cleaning step for all, every report counts three cities and nobody trusts the numbers.
@@theory
- **Extract:** read from databases, files or APIs, without slowing down the running shop.
- **Transform:** correct types and dates, remove duplicates, apply the same rules everywhere.
- **Load:** write into the warehouse, so that a second run does not store everything twice.

Beginners most often forget that a pipeline will fail one night and must then be started again safely.
@@example
\`\`\`python
rows = [
    {"id": 1, "city": " Dhaka ", "amount": "500"},
    {"id": 2, "city": "dhk", "amount": "200"},
    {"id": 1, "city": " Dhaka ", "amount": "500"},
]
names = {"dhaka": "Dhaka", "dhk": "Dhaka"}
clean = {}
for row in rows:
    city = names[row["city"].strip().lower()]
    clean[row["id"]] = {"city": city, "amount": int(row["amount"])}
print(len(clean), sum(r["amount"] for r in clean.values()))  # 2 700
\`\`\`

1. Three rows come in, and the one with id 1 comes twice.
2. Both ways of writing the city become "Dhaka", and the amount becomes a number.
3. The id is the key, so the second row with id 1 replaces the first.
4. Two rows remain: 500 + 200 = 700.
@@cases
- **A daily sales report:** run the pipeline each night for the day before.
- **Large cloud warehouses:** load the raw data first and transform it there with SQL. This is called ELT.
@@exceptions
- **Data is needed within seconds,** such as fraud checks: use streaming, not a nightly run.
- **One small file, once:** a spreadsheet is enough.
@@practice
A delivery company joins orders, drivers and payments each night. In the morning the team sees which district was late.
@@check
What would the total be in the example if you used a list instead of the id as a key?
`,deep:`
@@kind answer
@@answer
**A harder point: a pipeline must be safe to run twice.** The word for this is *idempotent*: the second run leads to the same result as the first.

A night job loads 1,000 orders of 5 May and stops after 600, because the connection breaks.

1. **Bad:** simply start it again with \`INSERT\`. Then 600 orders are stored twice, and the table has 600 + 1000 = 1600 rows.
2. **Better:** first delete the rows of 5 May, then insert all 1,000, both in one transaction. If it breaks again, the transaction is taken back and nothing is half done.
3. **Also good:** an *upsert*. The order number is the key: a new number is inserted, a known one is updated.
@@reason
**Checks belong in the pipeline, not in the head of a person.** After each run compare the number of rows in source and target, look for empty required fields, and check whether the total lies in a normal range. If a check fails, the old report stays, and somebody gets a message. A late report is better than a wrong one.
@@exceptions
- **Late data:** an order of 5 May may arrive on 6 May. Load the last few days again, not only the last one.
- **A source changes its columns:** keep the raw data. Then you can repair the rule and transform everything again.
- **Personal data:** take only the columns you really need.
@@check
Your job counts yesterday's orders by the date on which they were loaded, not by the date of the order. What goes wrong after a night when the job failed?
`},
bn:{first:`
@@kind concept
@@what
**ETL** মানে extract, transform, load। প্রথমে নানা উৎস থেকে ডেটা আনা হয়, তারপর পরিষ্কার করে এক রকম করা হয়, শেষে এমন জায়গায় রাখা হয় যেখানে সবাই তা বিশ্লেষণ করতে পারে।
@@basis
একটি রেস্তোরাঁ তিন বাজার থেকে সবজি কেনে, ধুয়ে কাটে, তারপর নাম লেখা বাক্সে ফ্রিজে রাখে। রাঁধুনি শুধু বাক্স খুলে নেন। এখানে কেনা হলো extract, ধোয়া আর কাটা হলো transform, আর ফ্রিজ হলো data warehouse।
@@importance
দোকান লেখে "Dhaka", অ্যাপ লেখে "dhaka", আর ব্যাংক লেখে "DHK"। সবার জন্য একই পরিষ্কার করার ধাপ না থাকলে রিপোর্টে তিনটি আলাদা শহর দেখায়। তখন কেউ আর সংখ্যাগুলো বিশ্বাস করে না।
@@theory
- **Extract:** ডেটাবেজ, ফাইল বা API থেকে ডেটা পড়া, তবে চালু দোকানকে ধীর না করে।
- **Transform:** type আর তারিখ ঠিক করা, একই সারি দুবার থাকলে একটি বাদ দেওয়া, সব জায়গায় একই নিয়ম লাগানো।
- **Load:** warehouse-এ এমনভাবে রাখা, যাতে আবার চালালে সব দুবার জমা না হয়।

নতুনরা প্রায়ই ভুলে যান, কোনো এক রাতে pipeline থেমে যাবেই। তখন সেটি নিরাপদে আবার চালাতে পারা চাই।
@@example
\`\`\`python
rows = [
    {"id": 1, "city": " Dhaka ", "amount": "500"},
    {"id": 2, "city": "dhk", "amount": "200"},
    {"id": 1, "city": " Dhaka ", "amount": "500"},
]
names = {"dhaka": "Dhaka", "dhk": "Dhaka"}
clean = {}
for row in rows:
    city = names[row["city"].strip().lower()]
    clean[row["id"]] = {"city": city, "amount": int(row["amount"])}
print(len(clean), sum(r["amount"] for r in clean.values()))  # 2 700
\`\`\`

1. তিনটি সারি আসে, তার মধ্যে id 1 এসেছে দুবার।
2. শহরের দুই রকম লেখাই "Dhaka" হয়ে যায়, আর amount লেখা থেকে সংখ্যা হয়।
3. id-কে key ধরা হয়েছে। তাই id 1-এর দ্বিতীয় সারিটি প্রথমটির জায়গায় বসে।
4. বাকি থাকে দুটি সারি: 500 + 200 = 700।
@@cases
- **প্রতিদিনের বিক্রির রিপোর্ট:** রাতে আগের দিনের ডেটা নিয়ে pipeline চালান।
- **বড় cloud warehouse:** আগে কাঁচা ডেটা রেখে দিন, তারপর সেখানেই SQL দিয়ে ঠিক করুন। একে ELT বলে।
@@exceptions
- **কয়েক সেকেন্ডের মধ্যে ডেটা দরকার,** যেমন প্রতারণা ধরা: তখন রাতের কাজে চলবে না, streaming লাগবে।
- **একটি ছোট ফাইল, মাত্র একবার:** একটি spreadsheet-ই যথেষ্ট।
@@practice
একটি ডেলিভারি কোম্পানি রোজ রাতে অর্ডার, চালক আর পেমেন্টের ডেটা একসঙ্গে করে। সকালে টিম দেখতে পায় কোন এলাকায় দেরি হয়েছে।
@@check
উদাহরণে id-কে key না ধরে সব সারি একটি list-এ রাখলে মোট কত আসত?
`,deep:`
@@kind answer
@@answer
**একটু কঠিন একটি বিষয়: pipeline দুবার চালালেও যেন ক্ষতি না হয়।** একে বলে *idempotent*। মানে দ্বিতীয়বার চালালেও ফল প্রথমবারের মতোই থাকে।

ধরুন, রাতের কাজটি 5 মে-র 1,000 অর্ডার রাখছিল। 600টি রাখার পর সংযোগ কেটে গেল।

1. **খারাপ উপায়:** শুধু \`INSERT\` দিয়ে আবার চালানো। তখন 600টি অর্ডার দুবার জমা হয়, টেবিলে হয় 600 + 1000 = 1600 সারি।
2. **ভালো উপায়:** আগে 5 মে-র সারিগুলো মুছুন, তারপর 1,000টিই রাখুন। দুটি কাজ একই transaction-এ করুন। আবার থেমে গেলে সবকিছু আগের অবস্থায় ফিরে যায়, অর্ধেক কাজ পড়ে থাকে না।
3. **এটিও ভালো:** *upsert*। অর্ডার নম্বর হলো key। নম্বরটি নতুন হলে সারি যোগ হয়, আগে থেকে থাকলে শুধু বদলানো হয়।
@@reason
**যাচাই করার কাজ মানুষের মনে নয়, pipeline-এর ভেতরে রাখুন।** প্রতিবার চালানোর পরে উৎস আর গন্তব্যের সারির সংখ্যা মেলান। দরকারি ঘর ফাঁকা আছে কি না দেখুন। মোট সংখ্যাটি স্বাভাবিক কি না, তা-ও দেখুন। কিছু না মিললে আগের রিপোর্টটিই থাকবে, আর কেউ একজন খবর পাবে। ভুল রিপোর্টের চেয়ে দেরির রিপোর্ট ভালো।
@@exceptions
- **দেরিতে আসা ডেটা:** 5 মে-র অর্ডার 6 মে-তে আসতে পারে। তাই শুধু শেষ দিন নয়, শেষ কয়েক দিনের ডেটা আবার আনুন।
- **উৎসের কলাম বদলে যাওয়া:** কাঁচা ডেটা রেখে দিন। তাহলে নিয়ম ঠিক করে সব আবার তৈরি করা যায়।
- **ব্যক্তিগত তথ্য:** যে কলামগুলো সত্যিই দরকার, শুধু সেগুলো নিন।
@@check
আপনার কাজটি গতকালের অর্ডার গোনে কবে জমা হয়েছে সেই তারিখ দেখে, অর্ডারের তারিখ দেখে নয়। এক রাত কাজটি না চললে কী ভুল হবে?
`}},
];
