// Lessons of the database sector. Format: careers/sector-lessons.js.
SectorLessons.add('database', {
    design: [
        { id: 'keys', title: ['Primary keys and foreign keys', 'Primary key ও foreign key'], min: 20,
            idea: [['A primary key names one row and never changes. A foreign key points from one table to a row in another, and the database checks that this row exists. So an order can never belong to a customer who is not there.', 'Primary key দিয়ে একটি সারিকে আলাদা করে চেনা যায়, আর এটি কখনো বদলায় না। Foreign key এক টেবিল থেকে আরেক টেবিলের একটি সারিকে দেখিয়ে দেয়, আর সেই সারি সত্যিই আছে কি না, ডেটাবেস নিজে তা দেখে নেয়। তাই যে গ্রাহক নেই, তাঁর নামে কোনো অর্ডার থাকতে পারে না।'],
                ['Do not take a phone number as the key: people change it. Use a number made by the database or a UUID, and put a UNIQUE rule on the phone. In PostgreSQL a foreign key does not make an index by itself. Add one if you search by it.', 'ফোন নম্বরকে key বানাবেন না, কারণ মানুষ নম্বর বদলান। ডেটাবেসের বানানো নম্বর বা UUID নিন, আর ফোনের ঘরে UNIQUE নিয়ম দিন। PostgreSQL-এ foreign key দিলেই index তৈরি হয় না। ওই ঘর ধরে খুঁজতে হলে নিজে একটি index বানিয়ে নিন।']],
            example: { code: `CREATE TABLE customer (
    id    bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    phone text NOT NULL UNIQUE
);
CREATE TABLE orders (
    id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    customer_id bigint NOT NULL REFERENCES customer (id)
);
CREATE INDEX ON orders (customer_id);

INSERT INTO orders (customer_id) VALUES (999);
ERROR: violates foreign key constraint`, note: ['The database refuses it, whichever program tried it.', 'যে প্রোগ্রামই ভুল কিছু ঢোকাতে চাক, ডেটাবেস তা ফিরিয়ে দেয়।'] },
            mistakes: [['Leaving foreign keys out "because the app checks it".', '“অ্যাপ তো দেখেই নেয়” ভেবে foreign key বাদ দেওয়া।'], ['ON DELETE CASCADE everywhere. One delete can take ten tables with it.', 'সব জায়গায় ON DELETE CASCADE দেওয়া। তখন একটি ডিলিটেই দশটি টেবিল খালি হয়ে যেতে পারে।']],
            task: ['Design tables for a clinic: patients, doctors, visits. Mark all keys and try to insert a visit without a patient.', 'একটি ক্লিনিকের জন্য রোগী, ডাক্তার আর সাক্ষাতের টেবিল ভাবুন। সব key চিহ্নিত করুন, তারপর রোগী ছাড়াই একটি সাক্ষাৎ ঢোকানোর চেষ্টা করে দেখুন।'], link: 'third',
            quiz: [{ q: ['Why is a phone number a poor primary key?', 'ফোন নম্বর ভালো primary key নয় কেন?'], right: ['People change it', 'মানুষ এটি বদলান'], wrong: [['It is too short', 'এটি ছোট'], ['Numbers are forbidden', 'সংখ্যা নিষেধ']], why: ['All rows that point to it would have to change too.', 'তখন যেসব সারি এটিকে দেখাচ্ছে, সেগুলোও সব বদলাতে হয়।'] },
                { q: ['What does a foreign key guarantee?', 'Foreign key কী নিশ্চিত করে?'], right: ['The row it points to exists', 'যে সারির দিকে দেখায় সেটি আছে'], wrong: [['Queries are fast', 'Query দ্রুত'], ['Data is encrypted', 'Data encrypt করা']], why: ['Speed needs an index.', 'গতির জন্য লাগে index।'] }] },
        { id: 'normal-forms', title: ['Normal forms: one fact, one place', 'Normal form: এক তথ্য এক জায়গায়'], min: 30,
            idea: [['If the address of a customer stands in 40 orders, a move means 40 changes, and one will be forgotten. First normal form: one value per cell. Second: every column depends on the whole key. Third: on nothing but the key.', 'একজন গ্রাহকের ঠিকানা যদি ৪০টি অর্ডারে লেখা থাকে, তাহলে তিনি বাসা বদলালে ৪০ জায়গায় ঠিক করতে হবে, আর একটি না একটি বাদ পড়বেই। এটি ঠেকাতে তিনটি নিয়ম আছে। First normal form: এক ঘরে একটিই মান। Second: প্রতিটি কলাম পুরো key-র ওপর নির্ভর করবে। Third: key ছাড়া আর কিছুর ওপর নয়।'],
                ['Practical test: ask of each column "a fact about what?". The city is a fact about the postcode, the price a fact about the product, the number a fact about this order line. Each thing gets its own table.', 'সহজ পরীক্ষা হলো প্রতিটি কলামকে জিজ্ঞেস করা, “তুমি কার কথা বলছ?” শহর বলে পোস্টকোডের কথা, দাম বলে পণ্যের কথা, আর কয়টি কেনা হলো তা বলে অর্ডারের এই লাইনের কথা। যার যার কথা, তার তার টেবিলে।']],
            example: { code: `Before
order  customer  phone  products
1      Rina      0171   "rice x2, oil x1"
2      Rina      0171   "salt x1"

After
customer(id, name, phone)
product(id, name, price)
orders(id, customer_id, ordered_at)
order_item(order_id, product_id, quantity, unit_price)
           PRIMARY KEY (order_id, product_id)`, note: ['unit_price in order_item is no repetition: it is the price on that day.', 'order_item-এ unit_price রাখা মানে একই তথ্য দুবার লেখা নয়। এটি যেদিন কেনা হয়েছে, সেদিনের দাম।'] },
            mistakes: [['A list with commas in one column.', 'এক কলামে comma দিয়ে তালিকা।'], ['Columns such as phone1, phone2, phone3.', 'phone1, phone2, phone3-এর মতো কলাম।']],
            task: ['Take an Excel table from daily life, such as a club list with fees. Bring it to third normal form.', 'রোজ ব্যবহার করেন এমন একটি Excel ফাইল নিন, যেমন ক্লাবের চাঁদার তালিকা। সেটিকে third normal form-এ ভাগ করুন।'], link: 'cmu',
            quiz: [{ q: ['orders(id, customer_id, customer_city). Which rule is broken?', 'orders(id, customer_id, customer_city)। এখানে কোন নিয়মটি ভাঙা হয়েছে?'], right: ['Third: city depends on the customer', 'Third: শহর নির্ভর করে গ্রাহকের ওপর'], wrong: [['First: too many columns', 'First: কলাম বেশি'], ['None', 'কোনোটি নয়']], why: ['The city is a fact about the customer, not the order.', 'শহর গ্রাহকের তথ্য, অর্ডারের নয়।'] },
                { q: ['What breaks first normal form?', 'কোনটি first normal form ভাঙে?'], right: '"rice x2, oil x1"', wrong: ['42', '2027-01-05'], why: ['There is more than one value in the cell.', 'এক ঘরে একাধিক মান আছে।'] }] },
        { id: 'types-constraints', title: ['Types and constraints', 'টাইপ ও constraint'], min: 20,
            idea: [['Types are the first defence. Money: numeric, never float, because 0.1 + 0.2 is not exactly 0.3 there. A moment: timestamptz, which knows the time zone. Text that is a number for people, such as a phone, stays text: it has a zero in front.', 'ঠিক ধরন বাছাই হলো প্রথম প্রতিরক্ষা। টাকার জন্য numeric নিন, কখনো float নয়, কারণ float-এ 0.1 + 0.2 ঠিক 0.3 হয় না। কোনো মুহূর্তের জন্য নিন timestamptz, এটি time zone বোঝে। আর ফোন নম্বর দেখতে সংখ্যা হলেও লেখা হিসেবেই রাখুন, কারণ তার সামনে শূন্য থাকে।'],
                ['Then the rules: NOT NULL, UNIQUE, CHECK. They hold for every program, every import and every tired person at night. Adding a rule later to dirty data is hard work, on the first day it is one line.', 'এরপর আসে নিয়ম: NOT NULL, UNIQUE, CHECK। এগুলো সবার জন্য খাটে: প্রতিটি প্রোগ্রাম, প্রতিটি import, আর গভীর রাতের ক্লান্ত মানুষটির জন্যও। ভুল ডেটা জমে যাওয়ার পরে নিয়ম বসানো অনেক কষ্টের, অথচ প্রথম দিনে লাগে মাত্র এক লাইন।']],
            example: { code: `CREATE TABLE booking (
    id        bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    seats     int           NOT NULL CHECK (seats BETWEEN 1 AND 4),
    fare      numeric(10,2) NOT NULL CHECK (fare >= 0),
    status    text NOT NULL DEFAULT 'new'
              CHECK (status IN ('new', 'paid', 'cancelled')),
    leaves_at timestamptz   NOT NULL
);
SELECT 0.1::float8 + 0.2::float8;    -- 0.30000000000000004`, note: ['Seats 0, fare -5 and the status "payd" can no longer enter.', 'সিট ০, ভাড়া -৫, বা “payd” লেখা status, এসব আর ঢুকতেই পারে না।'] },
            mistakes: [['Everything as text, "to be flexible".', '“সুবিধা হবে” ভেবে সবকিছু টেক্সট রাখা।'], ['timestamp without a zone for a moment in time.', 'সত্যিকারের কোনো মুহূর্তের জন্য time zone ছাড়া timestamp নেওয়া।']],
            task: ['Try to put six wrong values into booking. Which does the database stop, and what is still possible?', 'booking টেবিলে ছয়টি ভুল মান ঢোকানোর চেষ্টা করুন। কোনগুলো আটকায়, আর কোনটি এখনো ঢুকে যায়?'], link: 'third',
            quiz: [{ q: ['Type for money?', 'টাকার জন্য টাইপ?'], right: 'numeric(12,2)', wrong: ['float8', 'text'], why: ['numeric counts exactly.', 'numeric একদম ঠিক হিসাব রাখে।'] },
                { q: ['Where is the rule "seats 1 to 4" safest?', '“১ থেকে ৪টি সিট” নিয়মটি কোথায় রাখলে সবচেয়ে নিরাপদ?'], right: ['As CHECK in the table', 'টেবিলে CHECK হিসেবে'], wrong: [['Only in the form', 'শুধু ফর্মে'], ['In a comment', 'Comment-এ']], why: ['Nobody can go around it.', 'কেউ পাশ কাটাতে পারে না।'] }] },
        { id: 'joins-windows', title: ['Joins, CTEs and window functions', 'Join, CTE ও window function'], min: 30,
            idea: [['A join brings the split tables together again. INNER JOIN keeps rows that match, LEFT JOIN keeps all on the left and fills with NULL. "Which customers never ordered?" is a LEFT JOIN with a search for NULL.', 'ভাগ করে রাখা টেবিলগুলোকে আবার এক করে join। INNER JOIN শুধু সেই সারিগুলো রাখে, যেগুলোর জোড়া মেলে। LEFT JOIN বাঁ দিকের সব সারি রাখে, আর জোড়া না পেলে NULL বসায়। “কোন গ্রাহক কখনো অর্ডার করেননি?” এর উত্তর তাই LEFT JOIN করে NULL খোঁজা।'],
                ['A CTE, written WITH, gives a step a name, so that a long query reads like a recipe. A window function counts over neighbouring rows without folding them: a rank in each city, a running total, the difference to yesterday.', 'WITH দিয়ে লেখা CTE প্রতিটি ধাপের একটি নাম দেয়, তাই লম্বা query-ও রান্নার রেসিপির মতো পড়া যায়। Window function পাশের সারিগুলো দেখে হিসাব করে, কিন্তু সারিগুলোকে মিলিয়ে এক করে ফেলে না। যেমন প্রতি শহরে কে কত নম্বরে, এ পর্যন্ত মোট কত, বা গতকালের সঙ্গে তফাত কত।']],
            example: { code: `WITH spent AS (
    SELECT c.id, c.city, sum(o.total) AS total
    FROM customer c JOIN orders o ON o.customer_id = c.id
    GROUP BY c.id, c.city
)
SELECT city, id, total,
       rank() OVER (PARTITION BY city ORDER BY total DESC) AS place
FROM spent;

city    id  total  place
Dhaka    7   9100      1
Dhaka    3   4000      2
Sylhet   5   6200      1`, note: ['PARTITION BY city starts the counting again for each city.', 'PARTITION BY city দিলে প্রতিটি শহরে গোনা আবার প্রথম থেকে শুরু হয়।'] },
            mistakes: [['A condition on the right table in WHERE turns a LEFT JOIN into an INNER JOIN.', 'ডান দিকের টেবিলের শর্ত WHERE-এ লেখা। তখন LEFT JOIN আসলে INNER JOIN হয়ে যায়।'], ['Joining two lists at once and counting everything twice.', 'দুটি তালিকা একসঙ্গে join করে সবকিছু দুবার করে গুনে ফেলা।']],
            task: ['Write queries for: customers without orders, the best product of each month, a running total per day.', 'তিনটি query লিখুন: কোন গ্রাহকেরা কিছুই অর্ডার করেননি, প্রতি মাসের সবচেয়ে বেশি বিক্রি হওয়া পণ্য, আর দিন ধরে চলমান যোগফল।'], link: 'pgjoin',
            quiz: [{ q: ['All customers, also those without an order. Which join?', 'অর্ডার নেই এমনসহ সব গ্রাহক। কোন join?'], right: 'LEFT JOIN', wrong: ['INNER JOIN', 'CROSS JOIN'], why: ['It keeps the left side in every case.', 'এটি বাঁ দিক সব সময় রাখে।'] },
                { q: ['GROUP BY or window: which keeps every row?', 'GROUP BY আর window function-এর মধ্যে কোনটি সব সারি রেখে দেয়?'], right: ['Window function', 'Window function'], wrong: ['GROUP BY', ['Neither', 'কোনোটি না']], why: ['GROUP BY folds the rows of a group into one.', 'GROUP BY একটি দলের সব সারি মিলিয়ে একটি বানায়।'] }] },
        { id: 'repeat-data', title: ['When may you repeat data?', 'কখন ডেটা আবার লেখা যায়?'], min: 20,
            idea: [['First design without repetition. Only when you have measured that a report is too slow, keep a copy: a counter, a daily sum, a materialized view. A copy is a promise: somebody has to keep it correct.', 'আগে এমনভাবে নকশা করুন, যেন একই তথ্য দুবার না থাকে। কোনো রিপোর্ট সত্যিই ধীর, মেপে তা প্রমাণ হলে তবেই একটি কপি রাখুন: একটি counter, দিনের যোগফল বা materialized view। কপি রাখা মানে একটি কথা দেওয়া, কারণ সেটি ঠিক রাখার দায়িত্ব কাউকে নিতেই হবে।'],
                ['Decide how old the copy may be. A sales report from last night is fine, the balance of an account is not. And write a query that compares the copy with the truth. It will be needed one day.', 'কপিটি কতটা পুরোনো হলে চলে, সেটি ঠিক করুন। বিক্রির রিপোর্ট গতরাতের হলেও সমস্যা নেই, কিন্তু অ্যাকাউন্টের balance হলে আছে। আর এমন একটি query লিখে রাখুন, যা কপির সঙ্গে আসল তথ্য মিলিয়ে দেখে। একদিন সেটি লাগবেই।']],
            example: { code: `CREATE MATERIALIZED VIEW daily_sales AS
SELECT ordered_at::date AS day, sum(total) AS total
FROM orders GROUP BY 1;

CREATE UNIQUE INDEX ON daily_sales (day);
REFRESH MATERIALIZED VIEW CONCURRENTLY daily_sales;   -- each night

report on orders         4,200 ms
report on daily_sales        3 ms`, note: ['CONCURRENTLY needs the unique index and lets people read meanwhile. The times are examples.', 'CONCURRENTLY ব্যবহার করতে unique index লাগে, আর তখন কাজ চলার সময়ও মানুষ পড়তে পারেন। এখানকার সময়গুলো উদাহরণ।'] },
            mistakes: [['Copies from the first day, "for speed".', '“গতির জন্য” প্রথম দিন থেকেই কপি রাখা।'], ['A counter that each program updates in its own way.', 'এমন একটি গণনা রাখা, যা প্রতিটি প্রোগ্রাম নিজের মতো করে বদলায়।']],
            task: ['Build daily_sales with made-up data. Then change an old order and write the query that finds the difference.', 'বানানো ডেটা দিয়ে daily_sales বানান। তারপর পুরোনো একটি অর্ডার বদলে দিন, আর তফাতটা ধরতে পারে এমন একটি query লিখুন।'], link: 'explain',
            quiz: [{ q: ['What comes before repeating data?', 'ডেটা আবার লেখার আগে কী?'], right: ['Measuring that it is too slow', 'মেপে দেখা যে সত্যিই ধীর'], wrong: [['A larger screen', 'বড় স্ক্রিন'], ['Deleting the keys', 'Key মোছা']], why: ['Often an index is enough.', 'অনেক সময় একটি index-ই যথেষ্ট।'] },
                { q: ['Which copy may be from last night?', 'কোন কপি গত রাতের হলেও চলে?'], right: ['A sales report', 'বিক্রির রিপোর্ট'], wrong: [['An account balance', 'অ্যাকাউন্টের balance'], ['Free seats', 'খালি সিট']], why: ['Nobody takes money or a seat because of it.', 'এটির ওপর ভরসা করে কেউ টাকা তোলেন না, সিটও নেন না।'] }] }
    ],
    transactions: [
        { id: 'acid', title: ['ACID in one bank transfer', 'এক transfer-এ ACID'], min: 20,
            idea: [['Rina sends Karim 500 taka: two changes that belong together. Atomic: both or none. Consistent: the rules hold after it. Isolated: others do not see the middle. Durable: after "done" it stays, even if the power fails.', 'রিনা করিমকে ৫০০ টাকা পাঠালেন। এখানে দুটি বদল হয়, আর দুটিকে একসঙ্গেই হতে হবে। Atomic মানে হয় দুটিই হবে, নয়তো একটিও না। Consistent মানে কাজ শেষে সব নিয়ম ঠিক থাকবে। Isolated মানে মাঝপথের অবস্থা অন্য কেউ দেখবে না। আর Durable মানে একবার “হয়ে গেছে” বলার পর বিদ্যুৎ চলে গেলেও তা থেকে যাবে।'],
                ['Durability works through a log: the change is first written to the write-ahead log on disk, then the answer comes, and the tables follow later. After a crash the database reads the log and repeats what is missing.', 'এই স্থায়িত্ব আসে একটি লগ থেকে। বদলটি আগে ডিস্কের write-ahead log-এ লেখা হয়, তারপর “হয়ে গেছে” উত্তর আসে, আর মূল টেবিলে লেখা হয় পরে। Crash-এর পর ডেটাবেস এই লগ পড়ে, আর যা বাকি ছিল তা করে নেয়।']],
            example: { code: `BEGIN;
UPDATE account SET balance = balance - 500 WHERE id = 1;
UPDATE account SET balance = balance + 500 WHERE id = 2;
COMMIT;

Power fails after the first UPDATE:
  no COMMIT in the log -> Rina still has her 500 taka
Power fails after COMMIT:
  it is in the log     -> both changes are there`, note: ['Without BEGIN each UPDATE is its own transaction, and 500 taka can vanish.', 'BEGIN না থাকলে প্রতিটি UPDATE আলাদা transaction হয়ে যায়। তখন মাঝপথে কিছু হলে ৫০০ টাকা হারিয়ে যেতে পারে।'] },
            mistakes: [['Turning fsync off for speed in a real system.', 'গতি বাড়ানোর জন্য আসল সিস্টেমে fsync বন্ধ করে দেওয়া।'], ['Sending an e-mail inside a transaction. It cannot be taken back.', 'Transaction-এর ভেতর থেকে ইমেইল পাঠানো। পাঠানো ইমেইল আর ফেরানো যায় না।']],
            task: ['Do the transfer in two windows. Look at the balance from the second window before and after COMMIT.', 'দুটি window খুলে টাকা পাঠানোর কাজটি করুন। COMMIT-এর আগে আর পরে দ্বিতীয় window থেকে balance দেখুন।'], link: 'cmu',
            quiz: [{ q: ['Both changes or none. Which letter?', 'হয় দুটিই হবে, নয়তো একটিও না। ACID-এর কোন অক্ষর এটি?'], right: 'A', wrong: ['C', 'D'], why: ['A stands for atomic.', 'A মানে atomic।'] },
                { q: ['What is written to disk first?', 'ডিস্কে আগে কী লেখা হয়?'], right: ['The write-ahead log', 'Write-ahead log'], wrong: [['The table', 'Table'], ['The backup', 'Backup']], why: ['That is why it is called "ahead".', 'তাই এর নামেই “ahead” আছে।'] }] },
        { id: 'commit-rollback', title: ['COMMIT, ROLLBACK and SAVEPOINT', 'COMMIT, ROLLBACK ও SAVEPOINT'], min: 20,
            idea: [['Until COMMIT everything is only a draft. ROLLBACK throws it away. For a DBA this is a daily seat belt: BEGIN, change, look at the number of rows, look at the result, and only then COMMIT.', 'COMMIT না করা পর্যন্ত সবকিছু শুধু খসড়া, আর ROLLBACK দিলে সেই খসড়া ফেলে দেওয়া হয়। যিনি ডেটাবেস দেখাশোনা করেন, তাঁর জন্য এটি রোজকার সিটবেল্ট। আগে BEGIN, তারপর বদলটি করুন, কয়টি সারি বদলাল দেখুন, ফল মিলিয়ে নিন, তবেই COMMIT।'],
                ['In PostgreSQL an error stops the whole transaction: all later commands are refused until ROLLBACK. A SAVEPOINT lets you go back only a part. And do not go for lunch with an open transaction: it holds locks, and others wait.', 'PostgreSQL-এ একটি এরর হলেই পুরো transaction আটকে যায়, আর ROLLBACK না করা পর্যন্ত পরের কোনো কমান্ড চলে না। পুরোটা না ফেলে শুধু একটু পেছাতে চাইলে আছে SAVEPOINT। আর transaction খোলা রেখে দুপুরের খাবার খেতে যাবেন না, কারণ সেটি lock ধরে রাখে, অন্যরা অপেক্ষায় বসে থাকেন।']],
            example: { code: `BEGIN;
UPDATE product SET price = price * 1.1 WHERE category = 'rice';
-- UPDATE 48213        expected about 40!
ROLLBACK;

SELECT category, count(*) FROM product GROUP BY 1;
-- every product has the category 'rice': an old import`, note: ['The number of rows saved the shop. Read it every time.', 'কয়টি সারি বদলেছে তা দেখেছিলেন বলেই দোকানটি বেঁচে গেল। সংখ্যাটি প্রতিবার পড়ুন।'] },
            mistakes: [['UPDATE without WHERE, outside a transaction.', 'Transaction ছাড়া, আবার WHERE-ও ছাড়া UPDATE চালানো।'], ['An open transaction over the weekend.', 'ছুটির দুই দিন ধরে একটি transaction খোলা রেখে যাওয়া।']],
            task: ['Write a safe script that raises prices: BEGIN, check, change, check, and a comment that says when to roll back.', 'দাম বাড়ানোর একটি নিরাপদ স্ক্রিপ্ট লিখুন: BEGIN, দেখা, বদল, আবার দেখা। সঙ্গে একটি comment-এ লিখুন কখন ROLLBACK করতে হবে।'], link: 'cmu',
            quiz: [{ q: ['You expect 40 rows and read UPDATE 48213. What now?', 'আশা ৪০ সারি, এল UPDATE 48213। এখন?'], right: 'ROLLBACK', wrong: ['COMMIT', 'VACUUM'], why: ['Nothing is lost until COMMIT.', 'COMMIT-এর আগে কিছুই হারায়নি।'] },
                { q: ['After an error in a PostgreSQL transaction', 'PostgreSQL transaction-এ এরর হলে'], right: ['later commands are refused until ROLLBACK', 'ROLLBACK না করা পর্যন্ত কিছু চলে না'], wrong: [['all goes on normally', 'সব আগের মতো চলে'], ['the server stops', 'সার্ভার বন্ধ হয়']], why: ['The transaction is marked as failed.', 'Transaction-টি ব্যর্থ ধরা হয়।'] }] },
        { id: 'isolation-levels', title: ['Isolation levels', 'Isolation level: কে কতটা দেখে'], min: 30,
            idea: [['Two people work at the same time. How much of the other does each see? READ COMMITTED, the usual level in PostgreSQL: each command sees what is finished at that moment. So two reads in one transaction can differ.', 'দুজন একই সময়ে কাজ করছেন। একজন অন্যজনের কাজ কতটা দেখতে পাবেন? PostgreSQL-এ সাধারণত চলে READ COMMITTED। এতে প্রতিটি কমান্ড ঠিক সেই মুহূর্ত পর্যন্ত যা শেষ হয়েছে, তা দেখতে পায়। তাই একই transaction-এর ভেতরে দুবার পড়লে দুই রকম ফল আসতে পারে।'],
                ['REPEATABLE READ gives one fixed picture for the whole transaction, good for reports. SERIALIZABLE behaves as if all came one after another, but may refuse one of them. Then your program must try again. Higher is not simply better: it costs repeats.', 'REPEATABLE READ পুরো transaction-এর জন্য একটি স্থির ছবি দেয়, তাই রিপোর্টের জন্য ভালো। SERIALIZABLE এমনভাবে চলে, যেন সবাই একজনের পর একজন এসেছেন, তবে কাউকে ফিরিয়েও দিতে পারে। তখন আপনার প্রোগ্রামকে আবার চেষ্টা করতে হবে। ওপরের স্তর মানেই ভালো নয়, কারণ বারবার চেষ্টারও দাম আছে।']],
            example: { code: `Rule: at least one doctor on duty. Two are on duty.

Dr A: SELECT count(*) -> 2, fine     Dr B: SELECT count(*) -> 2, fine
Dr A: goes off duty, COMMIT          Dr B: goes off duty, COMMIT

Now nobody is on duty.
READ COMMITTED     allows it
REPEATABLE READ    allows it in PostgreSQL
SERIALIZABLE       stops one of them (error 40001, try again)`, note: ['Each was right alone. This is called write skew.', 'আলাদা করে দেখলে দুজনই ঠিক কাজ করেছিলেন, তবু ফল ভুল হলো। এর নাম write skew।'] },
            mistakes: [['SERIALIZABLE without code that tries again.', 'আবার চেষ্টা করার কোড না লিখেই SERIALIZABLE ব্যবহার করা।'], ['Reading the balance, counting in the program and writing it back.', 'Balance পড়ে নিয়ে প্রোগ্রামে হিসাব করা, তারপর নতুন সংখ্যাটি লিখে দেওয়া।']],
            task: ['Repeat the two doctors in two windows, once with each level. Write down who gets the error.', 'দুটি window দিয়ে দুই ডাক্তারের ঘটনাটি প্রতিটি স্তরে একবার করে চালান। কোন স্তরে কে এরর পান, লিখে রাখুন।'], link: 'iso',
            quiz: [{ q: ['A long report must see one fixed picture. Level?', 'লম্বা একটি রিপোর্টের জন্য পুরো সময় একই ছবি দরকার। কোন স্তর নেবেন?'], right: 'REPEATABLE READ', wrong: ['READ COMMITTED', ['No transaction', 'Transaction ছাড়া']], why: ['The picture is taken at the first query.', 'প্রথম query চলার সময়ই ছবিটি স্থির হয়ে যায়।'] },
                { q: ['What must a program do with SERIALIZABLE?', 'SERIALIZABLE নিলে প্রোগ্রামকে বাড়তি কী করতে হয়?'], right: ['Try again after a refusal', 'ফেরত এলে আবার চেষ্টা'], wrong: [['Restart the server', 'Server restart'], ['Delete the row', 'সারি মোছা']], why: ['A refusal there is normal.', 'সেখানে ফেরত আসা স্বাভাবিক।'] }] },
        { id: 'locks-deadlocks', title: ['Locks and deadlocks', 'Lock ও deadlock'], min: 25,
            idea: [['Who changes a row locks it until the end of the transaction. Others can still read in PostgreSQL, but whoever wants to change the same row waits. SELECT ... FOR UPDATE locks already while reading: "I will change this in a moment".', 'কেউ একটি সারি বদলালে transaction শেষ না হওয়া পর্যন্ত সেটিতে lock থাকে। PostgreSQL-এ অন্যরা তখনও সারিটি পড়তে পারেন, কিন্তু একই সারি বদলাতে চাইলে অপেক্ষা করতে হয়। SELECT ... FOR UPDATE পড়ার সময়ই lock দিয়ে দেয়, যেন বলছে, “আমি একটু পরেই এটা বদলাব।”'],
                ['Deadlock: A holds 1 and wants 2, B holds 2 and wants 1. Neither can go on. The database notices it and ends one with an error. The cure is a fixed order: always lock the smaller id first. And keep transactions short.', 'Deadlock হয় এভাবে: A ধরে আছে ১ আর চায় ২, আর B ধরে আছে ২ আর চায় ১। কেউই এগোতে পারে না। ডেটাবেস সেটি ধরে ফেলে, আর একজনকে এরর দিয়ে থামিয়ে দেয়। বাঁচার উপায় হলো একটি নিয়ম মানা: সব সময় ছোট id-টি আগে lock করা। আর transaction ছোট রাখুন।']],
            example: { code: `A: UPDATE account ... WHERE id = 1    ok
B: UPDATE account ... WHERE id = 2    ok
A: UPDATE account ... WHERE id = 2    waits for B
B: UPDATE account ... WHERE id = 1    ERROR: deadlock detected

Cure, in both transfers first:
SELECT * FROM account WHERE id IN (1, 2) ORDER BY id FOR UPDATE;`, note: ['With a fixed order B waits at row 1 in the beginning. A finishes, then B goes on.', 'নিয়ম মেনে চললে B শুরুতেই ১ নম্বর সারিতে অপেক্ষা করে। A শেষ করলে তারপর B এগোয়।'] },
            mistakes: [['Making the deadlock timeout longer as a cure.', 'Deadlock ধরার সময়সীমা বাড়িয়ে দিলেই সমাধান হবে ভাবা।'], ['Asking the user a question while the transaction is open.', 'Transaction খোলা রেখে ব্যবহারকারীকে প্রশ্ন করে উত্তরের জন্য বসে থাকা।']],
            task: ['Cause a deadlock with two windows on purpose. Then use the fixed order and show that it no longer happens.', 'দুটি window দিয়ে ইচ্ছা করে একটি deadlock ঘটান। তারপর ছোট id আগে নেওয়ার নিয়মটি মেনে দেখান যে আর হচ্ছে না।'], link: 'iso',
            quiz: [{ q: ['Best way to avoid deadlocks?', 'Deadlock এড়ানোর ভালো উপায়?'], right: ['Lock always in the same order', 'সব সময় একই ক্রমে lock'], wrong: [['More memory', 'বেশি মেমোরি'], ['Longer transactions', 'লম্বা transaction']], why: ['A circle of waiting can no longer form.', 'তখন আর অপেক্ষার চক্র তৈরি হয় না।'] },
                { q: ['Someone changes a row. Can you read it in PostgreSQL?', 'PostgreSQL-এ কেউ একটি সারি বদলাচ্ছেন। অন্যরা কি তখন সেটি পড়তে পারেন?'], right: ['Yes, the old version', 'হ্যাঁ, আগেরটি'], wrong: [['No, you wait', 'না, অপেক্ষা'], ['Yes, the unfinished one', 'হ্যাঁ, অসমাপ্তটি']], why: ['Readers do not wait for writers there.', 'সেখানে যিনি পড়ছেন, তাঁকে যিনি লিখছেন তাঁর জন্য অপেক্ষা করতে হয় না।'] }] }
    ],
    performance: [
        { id: 'explain-scan', title: ['EXPLAIN: scan or search?', 'EXPLAIN: সব পড়া, না খোঁজা?'], min: 25,
            idea: [['Do not guess why a query is slow: ask. EXPLAIN shows the plan, EXPLAIN ANALYZE also runs it and shows the real times. Seq Scan reads the whole table. Index Scan goes to the right place like the index of a book.', 'Query কেন ধীর, তা আন্দাজ না করে ডেটাবেসকেই জিজ্ঞেস করুন। EXPLAIN তার পরিকল্পনা দেখায়। EXPLAIN ANALYZE query-টি সত্যিই চালায়, আর আসল সময় দেখায়। Seq Scan মানে পুরো টেবিল পড়া। Index Scan মানে বইয়ের সূচি দেখে ঠিক পাতায় যাওয়া।'],
                ['Read from the inside out. Look for: many rows read and few used, and a guess (rows=) far from the truth (actual rows=). A Seq Scan is not always bad: for a small table or half of all rows it is the fastest way.', 'পড়ুন ভেতর থেকে বাইরের দিকে। দুটি জিনিস খুঁজুন: অনেক সারি পড়া হয়েছে কিন্তু কাজে লেগেছে অল্প, আর আন্দাজ (rows=) আসল সংখ্যার (actual rows=) চেয়ে অনেক দূরে। Seq Scan সব সময় খারাপ নয়। টেবিল ছোট হলে, বা অর্ধেক সারিই দরকার হলে, সেটিই সবচেয়ে দ্রুত।']],
            example: { code: `EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 7;

Seq Scan on orders (rows=12) (actual time=0.03..182.4 rows=11 loops=1)
  Filter: (customer_id = 7)
  Rows Removed by Filter: 1999989

CREATE INDEX ON orders (customer_id);

Index Scan using orders_customer_id_idx (actual time=0.02..0.05 rows=11)`, note: ['Two million rows were read for eleven. The output is shortened, the times are an example.', 'মাত্র এগারোটি সারির জন্য বিশ লাখ সারি পড়া হয়েছিল। আউটপুটটি এখানে ছোট করে দেখানো, সময়গুলো উদাহরণ।'] },
            mistakes: [['EXPLAIN ANALYZE on a DELETE. It really deletes, so put it in BEGIN and ROLLBACK.', 'DELETE-এর সঙ্গে EXPLAIN ANALYZE চালানো। এতে সত্যিই সব মুছে যায়, তাই BEGIN আর ROLLBACK-এর মাঝখানে করুন।'], ['Testing with 100 rows and being content.', '১০০ সারি দিয়ে দেখে খুশি হওয়া।']],
            task: ['Make a table with one million made-up rows. Compare the plan of one query before and after an index.', 'দশ লাখ বানানো সারির একটি টেবিল বানান। একটি query-র plan index দেওয়ার আগে আর পরে মিলিয়ে দেখুন।'], link: 'explain',
            quiz: [{ q: ['Rows Removed by Filter: 1999989. This says', 'Rows Removed by Filter: 1999989 লেখা এসেছে। এর মানে কী?'], right: ['much was read for nothing', 'অনেক কিছু বৃথাই পড়া হয়েছে'], wrong: [['rows were deleted', 'সারি মোছা হয়েছে'], ['all is well', 'সব ঠিক']], why: ['An index could go straight to the rows.', 'Index সরাসরি দরকারি সারিতে যেতে পারত।'] },
                { q: ['When is a Seq Scan fine?', 'Seq Scan কখন ঠিক আছে?'], right: ['For a small table', 'ছোট টেবিলে'], wrong: [['Never', 'কখনো না'], ['Only on Linux', 'শুধু Linux-এ']], why: ['Reading everything is quick there.', 'সেখানে সব পড়তেও সময় লাগে না।'] }] },
        { id: 'column-order', title: ['The order of columns in an index', 'Index-এ কলামের ক্রম'], min: 25,
            idea: [['An index on (city, day) is sorted like a phone book: first by city, inside a city by day. It helps with city, and with city and day. It hardly helps with the day alone, just as a phone book does not help with first names.', '(city, day) দিয়ে বানানো index সাজানো থাকে ফোনবুকের মতো: আগে শহর ধরে, তারপর প্রতিটি শহরের ভেতরে দিন ধরে। শুধু শহর, বা শহর আর দিন মিলিয়ে খুঁজলে এটি কাজে লাগে। শুধু দিন ধরে খুঁজলে প্রায় কোনো কাজে আসে না, যেমন ফোনবুক দিয়ে শুধু ডাকনাম খোঁজা যায় না।'],
                ['A good rule: columns with = first, the column with a range or ORDER BY last. Then the rows lie next to each other in the right order, and the database can stop after ten.', 'ভালো নিয়ম হলো, যেসব কলামে = দিয়ে খোঁজেন সেগুলো আগে, আর যেটি দিয়ে সীমা ধরেন বা সাজান (ORDER BY) সেটি শেষে। তাহলে দরকারি সারিগুলো ঠিক ক্রমে পাশাপাশি থাকে, আর ডেটাবেস দশটি নিয়েই থেমে যেতে পারে।']],
            example: { code: `SELECT * FROM orders
WHERE city = 'Dhaka' AND ordered_at >= '2027-01-01'
ORDER BY ordered_at DESC LIMIT 10;

INDEX (city, ordered_at)    goes to Dhaka, reads 10 from the end, stops
INDEX (ordered_at, city)    reads all cities since January, throws most away
INDEX (city)                reads all of Dhaka, then sorts`, note: ['All three are "an index". Only the first is really quick.', 'তিনটির পাশেই “index” লেখা, কিন্তু সত্যিকারের দ্রুত শুধু প্রথমটি।'] },
            mistakes: [['One index for each column, and hoping they join well.', 'প্রতিটি কলামে একটি করে আলাদা index বানিয়ে ভাবা যে কাজ হয়ে গেছে।'], ['Having (city) and (city, ordered_at). The first is usually unnecessary.', '(city) আর (city, ordered_at), দুটি index-ই রাখা। প্রথমটি সাধারণত লাগে না।']],
            task: ['Write the best index for: the newest 20 messages of one chat, all open bills older than 30 days.', 'দুটি প্রশ্নের জন্য সবচেয়ে ভালো index লিখুন: একটি চ্যাটের নতুন ২০টি মেসেজ, আর ৩০ দিনের বেশি পুরোনো সব বাকি বিল।'], link: 'luke',
            quiz: [{ q: ['Index on (a, b). Which search does it help least?', '(a, b) দিয়ে index বানানো। কোন খোঁজায় এটি সবচেয়ে কম কাজে লাগবে?'], right: 'WHERE b = 5', wrong: ['WHERE a = 5', 'WHERE a = 5 AND b = 7'], why: ['b is sorted only inside each a.', 'b সাজানো শুধু প্রতিটি a-র ভেতরে।'] },
                { q: ['WHERE shop = 3 AND day > ... Best order?', 'WHERE shop = 3 AND day > ... লিখলে index-এর কলামগুলো কোন ক্রমে দেবেন?'], right: '(shop, day)', wrong: ['(day, shop)', '(day)'], why: ['Equality first, range last.', 'আগে সমান, শেষে range।'] }] },
        { id: 'hidden-column', title: ['Do not hide the column', 'কলামকে ঢেকে রাখবেন না'], min: 20,
            idea: [['An index holds the values as they are. If you write lower(email) = ... or date(created_at) = ..., you search for something else, and the index is no use. Move the work to the other side, or index the expression itself.', 'Index-এ মানগুলো যেমন আছে তেমনই থাকে। কিন্তু আপনি যদি লেখেন lower(email) = ... বা date(created_at) = ..., তাহলে আসলে অন্য কিছু খুঁজছেন, আর index কোনো কাজে আসে না। তাই হিসাবটা সমান চিহ্নের ওপাশে নিয়ে যান, অথবা ওই হিসাবটির ওপরেই একটি index বানান।'],
                ['The same with LIKE: \'Rah%\' can use a suitable index, \'%man\' cannot, because it is not known where to begin. For search inside words there are trigram and full text indexes. Also, a comparison of different types can hide the column.', 'LIKE-এর বেলাতেও তা-ই। \'Rah%\' খুঁজতে মানানসই index কাজে লাগে, কিন্তু \'%man\' খুঁজতে লাগে না, কারণ কোথা থেকে শুরু করতে হবে তা জানা নেই। শব্দের ভেতরে খোঁজার জন্য আছে trigram আর full text index। আর দুই দিকের ধরন আলাদা হলেও index বাদ পড়ে যেতে পারে।']],
            example: { code: `Slow   WHERE created_at::date = '2027-01-05'
Quick  WHERE created_at >= '2027-01-05' AND created_at < '2027-01-06'

Slow   WHERE lower(email) = 'rina@mail.example'
Quick  CREATE INDEX ON customer (lower(email));

Slow   WHERE price * 1.15 > 1000
Quick  WHERE price > 1000 / 1.15`, note: ['>= and < for a whole day also catch the last second.', 'পুরো একটি দিন চাইলে >= আর < ব্যবহার করুন, তাহলে শেষ সেকেন্ডটিও বাদ যায় না।'] },
            mistakes: [["BETWEEN '2027-01-05' AND '2027-01-06' for one day. It includes midnight of the next.", "এক দিনের জন্য BETWEEN '2027-01-05' AND '2027-01-06' লেখা। এতে পরের দিনের মধ্যরাতও ঢুকে পড়ে।"], ['A second index instead of correcting the query.', 'Query ঠিক না করে আরেকটি index বানানো।']],
            task: ['Do the "Use the index" quiz and write down why each wrong answer was wrong.', 'Index-এর quiz-টি করুন। প্রতিটি ভুল উত্তরের পাশে লিখুন, কেন সেটি ভুল ছিল।'], link: 'lukequiz',
            quiz: [{ q: ['Which one can use an index on created_at?', 'কোনটি created_at-এর ওপর বানানো index ব্যবহার করতে পারবে?'], right: "created_at >= '2027-01-05'", wrong: ["date(created_at) = '2027-01-05'", "to_char(created_at, 'YYYY') = '2027'"], why: ['The column stands alone.', 'কলামটি একা আছে।'] },
                { q: ["LIKE '%man' is slow because", "LIKE '%man' ধীর, কারণ"], right: ['the beginning is unknown', 'শুরুটা জানা নেই'], wrong: [['it is short', 'এটি ছোট'], ['% is forbidden', '% নিষেধ']], why: ['A sorted list helps only from the front.', 'সাজানো তালিকায় শুরুর অংশটা জানা থাকলেই তাড়াতাড়ি খোঁজা যায়।'] }] },
        { id: 'index-price', title: ['Every index has a price', 'প্রতিটি index-এর দাম আছে'], min: 20,
            idea: [['An index must be kept up to date with every INSERT and most UPDATEs, needs space and memory, and is copied to every replica. Ten indexes make writing slow. So ask of each: which query needs you?', 'প্রতিটি INSERT আর বেশির ভাগ UPDATE-এর সময় index-ও ঠিক করতে হয়। সেটি জায়গা আর মেমোরি নেয়, আবার প্রতিটি replica-তেও যায়। তাই দশটি index থাকলে লেখার কাজ ধীর হয়ে পড়ে। প্রতিটিকে জিজ্ঞেস করুন, “তোমাকে কোন query-র দরকার?”'],
                ['PostgreSQL counts how often an index is used. Zero over several weeks is a sign, but check the replicas and the yearly report, and keep those that guard a UNIQUE rule. Build on a busy table with CONCURRENTLY, so writing can go on.', 'কোন index কতবার কাজে লেগেছে, PostgreSQL তা গুনে রাখে। কয়েক সপ্তাহ ধরে শূন্য থাকলে সন্দেহ করতে পারেন। তবে আগে replica-গুলো আর বছরে একবারের রিপোর্টও দেখে নিন, আর যেগুলো UNIQUE নিয়ম পাহারা দেয় সেগুলো রেখে দিন। ব্যস্ত টেবিলে index বানান CONCURRENTLY দিয়ে, তাহলে লেখার কাজ চলতে থাকে।']],
            example: { code: `SELECT indexrelname, idx_scan,
       pg_size_pretty(pg_relation_size(indexrelid)) AS size
FROM pg_stat_user_indexes ORDER BY idx_scan LIMIT 3;

orders_note_idx         0      2100 MB
orders_status_idx       3       480 MB
orders_pkey        918233       430 MB

CREATE INDEX CONCURRENTLY ON orders (customer_id);`, note: ['2.1 GB that has helped nobody. The numbers are made-up.', '২.১ GB জায়গা নিচ্ছে, অথচ একবারও কাজে লাগেনি। সংখ্যাগুলো বানানো।'] },
            mistakes: [['An index on a column with only two values, where each is half.', 'এমন কলামে index দেওয়া, যেখানে মান মাত্র দুই রকম আর প্রতিটি অর্ধেক সারিতে।'], ['CREATE INDEX without CONCURRENTLY on a busy table at noon.', 'ভরদুপুরে ব্যস্ত একটি টেবিলে CONCURRENTLY ছাড়া CREATE INDEX চালানো।']],
            task: ['Insert 100,000 rows into a table with one index and with eight. Compare the time and the size.', 'একটি index আছে আর আটটি index আছে, এমন দুটি টেবিলে ১,০০,০০০ করে সারি ঢোকান। সময় আর মাপ মিলিয়ে দেখুন।'], link: 'luke',
            quiz: [{ q: ['What becomes slower with more indexes?', 'Index বাড়লে কী ধীর হয়?'], right: 'INSERT', wrong: [['Reading by key', 'Key দিয়ে পড়া'], ['The network', 'Network']], why: ['Each index gets an entry too.', 'প্রতিটি index-এও লিখতে হয়।'] },
                { q: ['idx_scan is 0 since yesterday. Delete it?', 'গতকাল থেকে idx_scan শূন্য। মুছবেন?'], right: ['No, look longer and at the rules', 'না, আরও দেখব, নিয়মও দেখব'], wrong: [['Yes, at once', 'হ্যাঁ, এখনই'], ['Yes, with the table', 'হ্যাঁ, টেবিলসহ']], why: ['The monthly report may need it.', 'মাসের রিপোর্টে লাগতে পারে।'] }] }
    ],
    backup: [
        { id: 'rpo-rto', title: ['RPO and RTO: two questions first', 'RPO ও RTO: আগে দুটি প্রশ্ন'], min: 15,
            idea: [['Before any tool ask the business two questions. How much data may we lose, in time? That is the RPO. How long may we be down? That is the RTO. "Nothing and never" is an honest wish, and then you show the price.', 'কোনো টুল বাছার আগে মালিকপক্ষকে দুটি প্রশ্ন করুন। কত সময়ের ডেটা হারালে চলবে? এর নাম RPO। কতক্ষণ সিস্টেম বন্ধ থাকলে চলবে? এর নাম RTO। তাঁরা বলবেন, “একটুও না, কখনো না।” এমন চাওয়াটা স্বাভাবিক, তখন তার দামটা দেখান।'],
                ['A backup each night means: at worst you lose 24 hours. Restoring 500 GB at 100 MB per second takes about 83 minutes, and before that somebody has to notice and decide. Count these too.', 'রোজ রাতে একবার ব্যাকআপ নিলে সবচেয়ে খারাপ অবস্থায় ২৪ ঘণ্টার কাজ হারাবেন। আর সেকেন্ডে ১০০ MB গতিতে ৫০০ GB ফিরিয়ে আনতে লাগে প্রায় ৮৩ মিনিট। তারও আগে কাউকে সমস্যাটা টের পেতে হবে আর সিদ্ধান্ত নিতে হবে। সেই সময়টাও হিসাবে ধরুন।']],
            example: { code: `Shop: may lose 5 minutes (RPO), may be down 2 hours (RTO)

nightly dump only          loses up to 24 h        RPO missed
nightly copy + log         loses 1 to 5 min        RPO ok

notice and decide          20 min
copy 500 GB, 100 MB/s      83 min
replay the log             15 min
check                      10 min
total                     128 min                  RTO missed by 8`, note: ['Eight minutes too long on paper. Better to know it today.', 'কাগজেই আট মিনিট বেশি। আজ জানাই ভালো।'] },
            mistakes: [['Buying a tool before asking the two questions.', 'দুটি প্রশ্ন না করেই টুল কেনা।'], ['Counting only the copying time.', 'শুধু কপির সময় গোনা।']],
            task: ['Ask somebody with a small business both questions. Write a plan of five lines that fits the answers.', 'ছোট ব্যবসা আছে এমন কাউকে এই দুটি প্রশ্ন করুন। তাঁর উত্তর দেখে পাঁচ লাইনের একটি পরিকল্পনা লিখুন।'], link: 'dp300',
            quiz: [{ q: ['"We may lose at most 10 minutes of orders." This is', '“বড়জোর ১০ মিনিটের অর্ডার হারালে চলবে।” এটি কোনটি?'], right: 'RPO', wrong: ['RTO', 'SLA'], why: ['It is about data, not about time offline.', 'কথা ডেটা নিয়ে, বন্ধ থাকা নিয়ে নয়।'] },
                { q: ['A dump every 6 hours. Worst loss?', 'প্রতি ৬ ঘণ্টায় একবার dump নেওয়া হয়। সবচেয়ে বেশি কতটা হারাতে পারে?'], right: ['about 6 hours', 'প্রায় ৬ ঘণ্টা'], wrong: [['0', '০'], ['1 hour', '১ ঘণ্টা']], why: ['It can break just before the next one.', 'পরেরটির ঠিক আগেই নষ্ট হতে পারে।'] }] },
        { id: 'dump-and-log', title: ['Full backup plus log', 'পুরো ব্যাকআপ আর লগ'], min: 25,
            idea: [['pg_dump writes a database as commands: simple, works between versions, good for small ones. A base backup copies the files and is quicker to restore for big ones. With the archived WAL after it you can go to any second: point-in-time recovery.', 'pg_dump পুরো ডেটাবেসকে কমান্ড হিসেবে লিখে দেয়। এটি সহজ, এক ভার্সন থেকে আরেক ভার্সনে নেওয়া যায়, আর ছোট ডেটাবেসের জন্য ভালো। Base backup সরাসরি ফাইলগুলো কপি করে, তাই বড় ডেটাবেস দ্রুত ফেরানো যায়। তার সঙ্গে জমানো WAL থাকলে যেকোনো সেকেন্ডের অবস্থায় ফেরা যায়। একে বলে point-in-time recovery।'],
                ['3-2-1 is an old and good rule: three copies, on two kinds of storage, one somewhere else. Make one copy so that it cannot be deleted for some weeks. Ransomware looks for backups first.', '৩-২-১ পুরোনো কিন্তু দারুণ একটি নিয়ম: তিনটি কপি, দুই রকম জায়গায়, আর একটি একেবারে অন্য কোথাও। অন্তত একটি কপি এমনভাবে রাখুন, যেন কয়েক সপ্তাহ কেউ সেটি মুছতেই না পারে। কারণ ransomware সবার আগে ব্যাকআপই খোঁজে।']],
            example: { code: `02:00  base backup finished
02:00 to 14:32  WAL files archived all the time
14:32  someone runs DELETE FROM orders without WHERE

Restore on a NEW server:
  base backup of 02:00
  restore_command = 'cp /archive/%f %p'
  recovery_target_time = '2027-01-05 14:31:50+06'

pg_dump -Fc shop > shop.dump        small databases
pg_restore -d shop_test shop.dump`, note: ['Ten seconds before the mistake. The orders are back.', 'ভুলটি হওয়ার দশ সেকেন্ড আগের অবস্থায় ফেরা গেল, আর অর্ডারগুলোও ফিরে এল।'] },
            mistakes: [['Restoring over the only broken original.', 'ভাঙা হলেও ওটাই একমাত্র আসল, আর ঠিক তার ওপরেই restore করা।'], ['The backup on the same disk as the database.', 'ডেটাবেসের একই ডিস্কে ব্যাকআপ রাখা।']],
            task: ['Make a dump, delete a table and get it back into a second database. Measure the time.', 'একটি dump নিন, একটি টেবিল মুছুন, তারপর আলাদা একটি ডেটাবেসে সব ফিরিয়ে আনুন। কত সময় লাগল, মেপে রাখুন।'], link: 'pitr',
            quiz: [{ q: ['What do you need to go back to 14:31:50?', '১৪:৩১:৫০-এ ফিরতে কী লাগে?'], right: ['A base backup and the WAL after it', 'Base backup আর তার পরের WAL'], wrong: [['Only the dump of the night', 'শুধু রাতের dump'], ['A new index', 'নতুন index']], why: ['The log repeats every change up to that second.', 'লগ ধরে ঠিক সেই সেকেন্ড পর্যন্ত সব বদল আবার করা হয়।'] },
                { q: ['3-2-1: what is the 1?', '৩-২-১: ১ মানে কী?'], right: ['One copy in another place', 'একটি কপি অন্য জায়গায়'], wrong: [['One person', 'একজন মানুষ'], ['One day', 'এক দিন']], why: ['Fire takes everything in one room.', 'আগুন এক ঘরের সবকিছুই নেয়।'] }] },
        { id: 'replica-no-backup', title: ['A replica is not a backup', 'Replica মানে ব্যাকআপ নয়'], min: 15,
            idea: [['A replica copies everything within moments, also the mistake. DELETE without WHERE arrives there a second later. It helps when a machine dies. It does not help when a person or a program does something wrong.', 'Replica মুহূর্তের মধ্যেই সবকিছু কপি করে, ভুলটাও। WHERE ছাড়া একটি DELETE চালালে এক সেকেন্ড পরে সেটি replica-তেও পৌঁছে যায়। একটি মেশিন নষ্ট হলে replica বাঁচায়। কিন্তু মানুষ বা প্রোগ্রাম ভুল করলে বাঁচায় না।'],
                ['The same goes for RAID and for a snapshot kept in the same account. Ask of each: does it survive a dead disk, a wrong command, a stolen password, a fire? You need a mixture that survives all four.', 'RAID বা একই অ্যাকাউন্টে রাখা snapshot-এর বেলাতেও একই কথা। প্রতিটির জন্য চারটি প্রশ্ন করুন: ডিস্ক নষ্ট হলে, ভুল কমান্ড দিলে, পাসওয়ার্ড চুরি হলে বা আগুন লাগলে কি এটি টিকবে? কয়েকটি উপায় মিলিয়ে এমন ব্যবস্থা করুন, যা চারটিতেই টিকে যায়।']],
            example: { code: `                      dead   wrong    stolen    fire
                      disk   command  password
RAID                  yes    no       no        no
replica, same room    yes    no       no        no
snapshot, same acct   yes    yes      no        maybe
backup elsewhere,
  not deletable       yes    yes      yes       yes`, note: ['The replica is still worth it: it saves hours when a machine dies.', 'তবু replica রাখা দরকার, কারণ মেশিন নষ্ট হলে এটি ঘণ্টার পর ঘণ্টা বাঁচিয়ে দেয়।'] },
            mistakes: [['"We have two servers, so we need no backup."', '“দুটি সার্ভার তো আছেই, ব্যাকআপ লাগবে না” ভাবা।'], ['The backup server uses the same admin password.', 'ব্যাকআপ সার্ভারেও একই অ্যাডমিন পাসওয়ার্ড রাখা।']],
            task: ['Make this table for a system you know. In which column is there no yes?', 'আপনার চেনা একটি সিস্টেমের জন্য এই ছকটি বানান। কোন কলামে একটিও “yes” নেই?'], link: 'pitr',
            quiz: [{ q: ['Wrong DELETE at 14:32. The replica at 14:33 has', '১৪:৩২-এ ভুল করে DELETE চালানো হলো। ১৪:৩৩-এ replica-তে কী দেখা যাবে?'], right: ['the same hole', 'একই ফাঁক'], wrong: [['the old rows', 'আগের সারি'], ['twice the rows', 'দ্বিগুণ সারি']], why: ['It copies what happens.', 'যা ঘটে, সে তা-ই কপি করে।'] },
                { q: ['What is a replica good for?', 'Replica কীসে ভালো?'], right: ['When the main machine dies', 'মূল মেশিন নষ্ট হলে'], wrong: [['After a wrong command', 'ভুল কমান্ডের পরে'], ['Against fire in the room', 'একই ঘরে আগুন লাগলে']], why: ['It can take over quickly.', 'দ্রুত দায়িত্ব নিতে পারে।'] }] },
        { id: 'restore-drill', title: ['Practise the restore', 'Restore-এর মহড়া'], min: 25,
            idea: [['A backup that was never restored is only a hope. Files are empty, the disk was full in March, nobody knows the key. So restore regularly on another machine, best automatically, and count: does the number of rows make sense, how old is the newest order?', 'যে ব্যাকআপ কখনো ফিরিয়ে এনে দেখা হয়নি, সেটি শুধু একটি আশা। হয়তো ফাইল খালি, হয়তো মার্চেই ডিস্ক ভরে গিয়েছিল, হয়তো চাবিটা কোথায় কেউ জানে না। তাই নিয়ম করে আলাদা একটি মেশিনে restore করুন, পারলে নিজে নিজে হওয়ার ব্যবস্থা রাখুন। তারপর গুনে দেখুন সারির সংখ্যা ঠিক লাগছে কি না, আর সবচেয়ে নতুন অর্ডারটি কত পুরোনো।'],
                ['Write a runbook that a tired colleague can follow at 3 in the morning: where the files are, who has the key, each command, how to check, whom to call. Then let somebody else do it while you only watch.', 'এমন একটি runbook লিখুন, যা রাত ৩টায় ক্লান্ত একজন সহকর্মীও দেখে দেখে করতে পারেন: ফাইল কোথায়, চাবি কার কাছে, কোন কমান্ডের পর কোনটি, কীভাবে মিলিয়ে দেখবেন, আর কাকে ফোন করবেন। তারপর অন্য কাউকে দিয়ে কাজটি করান, আপনি শুধু দেখুন।']],
            example: { code: `#!/bin/bash
set -e
dropdb --if-exists drill && createdb drill
pg_restore -d drill /backup/shop-latest.dump
rows=$(psql -At drill -c "SELECT count(*) FROM orders")
age=$(psql -At drill -c "SELECT now() - max(ordered_at) < '26 hours' FROM orders")
[ "$rows" -gt 100000 ] && [ "$age" = "t" ] || { echo "DRILL FAILED"; exit 1; }
echo "ok: $rows orders"`, note: ['The check of the age finds the backup that has silently stopped.', 'ডেটা কত পুরোনো তা দেখার লাইনটিই ধরে ফেলে, ব্যাকআপ কবে চুপচাপ বন্ধ হয়ে গেছে।'] },
            mistakes: [['Believing the green tick of the backup program.', 'ব্যাকআপ প্রোগ্রামে সবুজ টিক দেখেই নিশ্চিন্ত হয়ে যাওয়া।'], ['The runbook lies only on the server that is down.', 'Runbook-টি শুধু সেই সার্ভারেই রাখা, যেটি এখন বন্ধ।']],
            task: ['Do a drill with a friend and your runbook. You may not speak. Note each place where they stop.', 'আপনার runbook দেখে বন্ধুকে মহড়া করতে দিন, আপনি মুখ খুলবেন না। তিনি যেখানে যেখানে আটকান, লিখে রাখুন।'], link: 'dump',
            quiz: [{ q: ['When do you know that a backup is good?', 'ব্যাকআপ ভালো, কখন জানবেন?'], right: ['After a successful restore', 'সফল restore-এর পরে'], wrong: [['When the file exists', 'ফাইল থাকলেই'], ['When the disk is new', 'ডিস্ক নতুন হলে']], why: ['Only then you have seen the data.', 'তখনই ডেটা নিজে দেখলেন।'] },
                { q: ['Why check the newest order in the drill?', 'মহড়ার সময় সবচেয়ে নতুন অর্ডারটি দেখতে হয় কেন?'], right: ['To see whether the backup is recent', 'ব্যাকআপ টাটকা কি না দেখতে'], wrong: [['To send it', 'সেটি পাঠাতে'], ['To count money', 'টাকা গুনতে']], why: ['An old file restores well too.', 'পুরোনো ফাইলও ঠিকঠাক restore হয়।'] }] }
    ],
    access: [
        { id: 'least-privilege', title: ['Only what is needed: roles', 'যতটুকু দরকার: role'], min: 25,
            idea: [['Every program and person gets only the rights that the work needs. The shop app may read and write orders, but not drop tables. The report may only read. Then a stolen password opens one drawer and not the whole house.', 'প্রতিটি প্রোগ্রাম আর মানুষ শুধু সেই অধিকারই পাবে, যা তার কাজে লাগে। দোকানের অ্যাপ অর্ডার পড়তে আর লিখতে পারবে, কিন্তু টেবিল মুছতে পারবে না। রিপোর্ট শুধু পড়তে পারবে। তাহলে একটি পাসওয়ার্ড চুরি গেলে একটি ড্রয়ার খোলে, পুরো বাড়ি নয়।'],
                ['Give rights to roles such as shop_read, and put people into the roles. When someone leaves you take away one membership. Every person has an own login, or nobody can say later who it was. Superuser is for emergencies, not for apps.', 'অধিকার দিন shop_read-এর মতো role-কে, আর মানুষকে সেই role-এ রাখুন। কেউ চাকরি ছাড়লে শুধু তাঁকে role থেকে বের করে দিলেই হয়। প্রত্যেকের আলাদা লগইন থাকবে, না হলে পরে বোঝা যাবে না কাজটা কে করেছিলেন। আর superuser রাখুন জরুরি অবস্থার জন্য, অ্যাপের জন্য নয়।']],
            example: { code: `CREATE ROLE shop_read;
GRANT USAGE ON SCHEMA shop TO shop_read;
GRANT SELECT ON ALL TABLES IN SCHEMA shop TO shop_read;
ALTER DEFAULT PRIVILEGES IN SCHEMA shop
    GRANT SELECT ON TABLES TO shop_read;      -- tables of tomorrow

CREATE ROLE rina LOGIN IN ROLE shop_read;

rina=> DELETE FROM shop.orders;
ERROR: permission denied for table orders`, note: ['Default privileges count only for tables made by the role that ran the command.', 'এই default অনুমতি শুধু সেই role-এর বানানো টেবিলেই চলে, যে role কমান্ডটি চালিয়েছে।'] },
            mistakes: [['The app logs in as postgres.', 'অ্যাপ postgres নামেই লগইন করে।'], ['One login "admin" for five people.', 'পাঁচজনের জন্য একটি “admin” লগইন।']],
            task: ['Make three roles for a school: teacher, office, report. Test for each one thing that works and one that must fail.', 'একটি স্কুলের জন্য তিনটি role বানান: শিক্ষক, অফিস, রিপোর্ট। প্রতিটি দিয়ে এমন একটি কাজ করুন যা হওয়ার কথা, আর একটি যা আটকে যাওয়ার কথা।'], link: 'priv',
            quiz: [{ q: ['Which rights does a report need?', 'রিপোর্টের কোন অনুমতি লাগে?'], right: 'SELECT', wrong: ['SELECT, DELETE', 'SUPERUSER'], why: ['It only reads.', 'এটি শুধু পড়ে।'] },
                { q: ['Why roles instead of rights for each person?', 'প্রত্যেককে আলাদা না দিয়ে role কেন?'], right: ['One change when somebody comes or leaves', 'কেউ এলে বা গেলে এক জায়গায় বদল'], wrong: [['Queries are faster', 'Query দ্রুত হয়'], ['It is the only way', 'আর কোনো উপায় নেই']], why: ['Nobody forgets one of forty tables.', 'চল্লিশটির একটি টেবিল বাদ পড়ে না।'] }] },
        { id: 'views-rls', title: ['Views and row level security', 'View ও row level security'], min: 25,
            idea: [['A view is a saved query that looks like a table. It can leave out columns: the support team sees name and city, not the salary. Give rights on the view and not on the table.', 'View হলো সেভ করে রাখা একটি query, যা দেখতে টেবিলের মতো। এতে কিছু কলাম বাদ দেওয়া যায়। যেমন সাপোর্ট দল নাম আর শহর দেখবে, কিন্তু বেতন দেখবে না। অনুমতি দিন শুধু view-তে, মূল টেবিলে নয়।'],
                ['Row level security chooses the rows: each clinic sees only its own patients, even if a programmer forgets the WHERE. Careful: the owner of the table and superusers go past the policy, so the app must not be the owner.', 'Row level security ঠিক করে দেয় কে কোন সারি দেখবেন। প্রতিটি ক্লিনিক শুধু নিজের রোগীদের দেখতে পায়, এমনকি প্রোগ্রামার WHERE লিখতে ভুলে গেলেও। তবে সাবধান, টেবিলের মালিক আর superuser-দের ওপর এই নিয়ম খাটে না। তাই অ্যাপ যেন টেবিলের মালিক হয়ে না ঢোকে।']],
            example: { code: `CREATE VIEW support_customer AS
SELECT id, name, city FROM customer;
GRANT SELECT ON support_customer TO support;

ALTER TABLE patient ENABLE ROW LEVEL SECURITY;
CREATE POLICY own_clinic ON patient
    USING (clinic_id = current_setting('app.clinic')::int);

SET app.clinic = '3';
SELECT count(*) FROM patient;      -- only patients of clinic 3`, note: ['The app sets app.clinic after login. SELECT without WHERE is now harmless.', 'লগইনের পরে অ্যাপ app.clinic বসিয়ে দেয়। এরপর WHERE ছাড়া SELECT চালালেও অন্যের রোগী দেখা যায় না।'] },
            mistakes: [['A policy, while the app connects as the owner of the table.', 'Policy লেখা আছে, অথচ অ্যাপ ঢোকে টেবিলের মালিক হয়ে।'], ['Hiding a column only in the app.', 'কলাম শুধু অ্যাপেই লুকানো।']],
            task: ['Build the clinic example with two clinics. Try as owner and as a normal role, and explain the difference.', 'দুটি ক্লিনিক দিয়ে উদাহরণটি বানান। একবার মালিক হয়ে, আরেকবার সাধারণ role হয়ে চেষ্টা করুন, আর তফাত কেন হলো লিখুন।'], link: 'priv',
            quiz: [{ q: ['Support must not see salaries. Simple way?', 'সাপোর্ট বেতন দেখবে না। সহজ উপায়?'], right: ['A view without that column', 'ওই কলাম ছাড়া একটি view'], wrong: [['Ask them not to look', 'না দেখতে বলা'], ['Delete the salaries', 'বেতন মুছে ফেলা']], why: ['They get rights only on the view.', 'তারা শুধু view-এর অনুমতি পায়।'] },
                { q: ['Who goes past row level security by default?', 'Row level security সাধারণত কার ওপর খাটে না?'], right: ['The owner of the table', 'টেবিলের মালিককে'], wrong: [['Every reader', 'সব পাঠককে'], ['Nobody', 'সবাইকেই আটকায়']], why: ['So the app needs another role.', 'তাই অ্যাপের আলাদা role লাগে।'] }] },
        { id: 'injection-passwords', title: ['Injection and passwords', 'Injection ও পাসওয়ার্ড'], min: 20,
            idea: [['SQL injection happens when a program glues input into the command. Then text from a form becomes part of the SQL. The cure is a parameter: the command and the values travel separately, and a value can never become a command.', 'প্রোগ্রাম যখন মানুষের লেখা সরাসরি কমান্ডের সঙ্গে জোড়া লাগায়, তখন SQL injection হতে পারে। ফর্মে লেখা কথা তখন SQL-এরই অংশ হয়ে যায়। সমাধান হলো parameter। কমান্ড আর মান আলাদা আলাদা পাঠানো হয়, তাই মান কখনো কমান্ড হতে পারে না।'],
                ['Passwords of people are never stored, only a slow hash made for passwords, such as Argon2id or bcrypt. The passwords of the database itself belong in a secret store and are changed when somebody leaves.', 'মানুষের পাসওয়ার্ড কখনো জমা রাখা হয় না। রাখা হয় শুধু তার একটি ধীর hash, যা পাসওয়ার্ডের জন্যই বানানো, যেমন Argon2id বা bcrypt। আর ডেটাবেসের নিজের পাসওয়ার্ডগুলো থাকবে গোপন জিনিস রাখার আলাদা জায়গায়, আর কেউ চাকরি ছাড়লে সেগুলো বদলাতে হবে।']],
            example: { code: `Bad
  "SELECT * FROM users WHERE name = '" + input + "'"
  input:  x' OR '1'='1
  ->  ... WHERE name = 'x' OR '1'='1'       all users!

Good
  db.query('SELECT * FROM users WHERE name = $1', [input])
  ->  searches for a person called  x' OR '1'='1`, note: ['Least privilege helps here as well: a reading role could at least delete nothing.', 'কম অধিকার দেওয়ার লাভ এখানেও দেখা যায়: শুধু পড়তে পারে এমন role অন্তত কিছু মুছতে পারবে না।'] },
            mistakes: [['Removing quotes by hand and feeling safe.', 'হাতে quote সরিয়ে নিরাপদ ভাবা।'], ['MD5 for passwords.', 'পাসওয়ার্ডে MD5 ব্যবহার করা।']],
            task: ['Search your own project for SQL that is glued together. Replace each with parameters.', 'নিজের প্রজেক্টে লেখা জোড়া দিয়ে বানানো SQL খুঁজে বের করুন। প্রতিটির জায়গায় parameter বসান।'], link: 'owasp',
            quiz: [{ q: ['Best defence against SQL injection?', 'SQL injection-এর সেরা প্রতিরোধ?'], right: ['Parameters', 'Parameter'], wrong: [['A longer password', 'লম্বা পাসওয়ার্ড'], ['A hidden page', 'লুকানো পেজ']], why: ['Input stays a value.', 'ইনপুট তখন শুধু মান থাকে।'] },
                { q: ['How do you store passwords of people?', 'মানুষের পাসওয়ার্ড কীভাবে রাখবেন?'], right: ['As an Argon2id or bcrypt hash', 'Argon2id বা bcrypt hash করে'], wrong: [['As text', 'সাধারণ লেখা হিসেবে'], ['As MD5', 'MD5 করে']], why: ['They are slow on purpose.', 'এগুলো ইচ্ছা করেই ধীর।'] }] },
        { id: 'audit-encrypt', title: ['Encryption, network and a trail', 'Encryption, নেটওয়ার্ক ও চিহ্ন'], min: 20,
            idea: [['Protect the way and the place. On the way: TLS, so that nobody reads along. In the place: encrypted disks and encrypted backups, because a backup is the whole database in one bag. Keep the key somewhere else.', 'ডেটা রক্ষা করতে হয় দুই জায়গায়: চলার পথে আর রাখার জায়গায়। পথে থাকবে TLS, যেন মাঝখানে কেউ পড়তে না পারে। রাখার জায়গায় ডিস্ক আর ব্যাকআপ দুটোই encrypt করা থাকবে, কারণ একটি ব্যাকআপ মানে এক ব্যাগে পুরো ডেটাবেস। চাবিটা রাখুন অন্য কোথাও।'],
                ['A database never belongs openly on the internet: only the app servers may reach it. In PostgreSQL pg_hba.conf says who may come from where. An audit log says who did what and when, and it is written where the DBA cannot change it.', 'ডেটাবেস কখনো পুরো ইন্টারনেটের জন্য খোলা থাকবে না, শুধু অ্যাপের সার্ভারগুলোই সেখানে পৌঁছাতে পারবে। PostgreSQL-এ কে কোথা থেকে ঢুকতে পারবেন, তা লেখা থাকে pg_hba.conf ফাইলে। আর কে কখন কী করেছেন, তা লেখা থাকে audit log-এ। সেটি এমন জায়গায় রাখুন, যেখানে ডেটাবেসের অ্যাডমিনও বদলাতে পারেন না।']],
            example: { code: `# pg_hba.conf  (first matching line wins)
# type     db     user       address        method
hostssl    shop   shop_app   10.0.2.0/24    scram-sha-256
hostssl    shop   report     10.0.3.7/32    scram-sha-256
host       all    all        0.0.0.0/0      reject

audit:  2027-01-05 14:32:07  rina  10.0.3.7  SELECT salary FROM staff`, note: ['hostssl accepts only encrypted connections.', 'hostssl শুধু encrypt করা সংযোগ নেয়।'] },
            mistakes: [['"trust" as the method, so that no password is asked.', 'Method হিসেবে “trust” দেওয়া। তখন ঢুকতে পাসওয়ার্ডই লাগে না।'], ['An encrypted backup with the key in the same folder.', 'Encrypt করা ব্যাকআপের পাশেই key রাখা।']],
            task: ['Write a pg_hba.conf for an app, a report tool and yourself. Test from an address that is not allowed.', 'অ্যাপ, রিপোর্ট টুল আর নিজের জন্য pg_hba.conf লিখুন। তারপর অনুমতি নেই এমন একটি ঠিকানা থেকে ঢোকার চেষ্টা করুন।'], link: 'priv',
            quiz: [{ q: ['Who should reach the database from the internet?', 'ইন্টারনেট থেকে কে ডেটাবেসে পৌঁছাবে?'], right: ['Nobody directly', 'সরাসরি কেউ না'], wrong: [['Everybody with a password', 'পাসওয়ার্ড থাকলেই সবাই'], ['Only at night', 'শুধু রাতে']], why: ['Open databases are found and attacked within hours.', 'খোলা ডেটাবেস কয়েক ঘণ্টার মধ্যেই কারও চোখে পড়ে, আর আক্রমণ শুরু হয়ে যায়।'] },
                { q: ['Where must the audit log not be changeable?', 'Audit log কার বদলানোর সুযোগ থাকবে না?'], right: ['By the people it watches', 'যাদের ওপর নজর রাখে তাদের'], wrong: [['By nobody, it is public', 'সবার জন্য খোলা'], ['By the disk', 'ডিস্কের']], why: ['Otherwise the trail can be wiped out.', 'না হলে চিহ্ন মুছে ফেলা যায়।'] }] }
    ],
    operations: [
        { id: 'what-to-watch', title: ['What a DBA watches', 'DBA কীসে নজর রাখেন'], min: 25,
            idea: [['Few numbers, seen every day: free disk space, connections, the slowest queries, replication lag, age of the last good backup, errors. For each: what is normal here? Without a normal picture you cannot see the strange one.', 'অল্প কয়েকটি সংখ্যা রোজ দেখুন: ডিস্কে কত জায়গা খালি, কতজন যুক্ত আছেন, সবচেয়ে ধীর query কোনগুলো, replica কতটা পিছিয়ে, শেষ ভালো ব্যাকআপ কত পুরোনো, আর এরর কয়টি। প্রতিটির স্বাভাবিক মান কত, জেনে রাখুন। স্বাভাবিকটা না জানলে অস্বাভাবিকটা চোখে পড়বে না।'],
                ['Alarm when somebody must act: "disk full in two days" and not "CPU at 80 percent". pg_stat_statements shows which queries cost the most time altogether. Often it is not the slowest, but the small one that runs a million times.', 'অ্যালার্ম বাজবে তখনই, যখন কাউকে কিছু করতে হবে। যেমন “দুই দিনের মধ্যে ডিস্ক ভরে যাবে”, “CPU ৮০ শতাংশ” নয়। সব মিলিয়ে কোন query সবচেয়ে বেশি সময় নেয়, তা দেখায় pg_stat_statements। প্রায়ই দেখা যায় সেটি সবচেয়ে ধীরটি নয়, বরং ছোট একটি query, যা দশ লাখবার চলে।']],
            example: { code: `SELECT calls, round(mean_exec_time) AS ms,
       round(total_exec_time / 60000) AS total_min, left(query, 40) AS query
FROM pg_stat_statements ORDER BY total_exec_time DESC LIMIT 3;

  calls    ms  total_min  query
1800000     4        120  SELECT * FROM product WHERE slug = $1
    300  6000         30  SELECT ... monthly report
   9000    40          6  SELECT ... orders of customer`, note: ['The query of 4 ms costs four times as much as the report of 6 seconds.', '৪ ms-এর ছোট query-টি সব মিলিয়ে যত সময় নেয়, তা ৬ সেকেন্ডের রিপোর্টের চার গুণ।'] },
            mistakes: [['Fifty alarms a day. After a week nobody reads them.', 'দিনে পঞ্চাশটি অ্যালার্ম পাঠানো। এক সপ্তাহ পরে আর কেউ সেগুলো পড়েন না।'], ['Noticing the full disk only when the database stops.', 'ডেটাবেস বন্ধ হয়ে যাওয়ার পরে জানা যে ডিস্ক ভরে গিয়েছিল।']],
            task: ['Turn on pg_stat_statements, use your app for ten minutes and explain the top three lines.', 'pg_stat_statements চালু করে দশ মিনিট অ্যাপটি ব্যবহার করুন। তারপর ওপরের তিনটি লাইন কেন ওপরে এসেছে, বুঝিয়ে লিখুন।'], link: 'stats',
            quiz: [{ q: ['A: 2 s, 100 times. B: 5 ms, 1,000,000 times. Which costs more?', 'A চলে ২ সেকেন্ড করে ১০০ বার। B চলে ৫ ms করে ১০,০০,০০০ বার। মোট সময় কোনটিতে বেশি?'], right: 'B', wrong: ['A', ['Both the same', 'দুটি সমান']], why: ['200 seconds against 5,000 seconds.', '২০০ সেকেন্ড আর ৫,০০০ সেকেন্ড।'] },
                { q: ['Which is a good alarm?', 'কোন অ্যালার্ম ভালো?'], right: ['Disk full in 48 hours', '৪৮ ঘণ্টায় ডিস্ক ভরবে'], wrong: [['A user logged in', 'একজন লগইন করেছেন'], ['The CPU did something', 'CPU কিছু করেছে']], why: ['Somebody can and must act.', 'কেউ কিছু করতে পারেন, করতেও হবে।'] }] },
        { id: 'first-blocker', title: ['The app is frozen: find the first blocker', 'অ্যাপ আটকে গেছে: প্রথম দায়ীকে খুঁজুন'], min: 25,
            idea: [['Forty sessions wait. Do not kill them all: they are victims. They stand in a queue behind one, often an "idle in transaction", a program that opened a transaction and forgot it. Find that first one with pg_blocking_pids.', 'চল্লিশটি session অপেক্ষায় আটকে আছে। সবগুলো বন্ধ করে দেবেন না, ওরা নিজেরাই ভুক্তভোগী। ওরা লাইনে দাঁড়িয়ে আছে একজনের পেছনে। প্রায়ই সেটি “idle in transaction”, মানে কোনো প্রোগ্রাম transaction খুলে ভুলে গেছে। pg_blocking_pids দিয়ে সেই প্রথমজনকে খুঁজে বের করুন।'],
                ['Look who it is before you act. pg_cancel_backend stops the command, pg_terminate_backend closes the connection and rolls back. Write down what you saw first, or tomorrow nobody knows the reason. Then set a limit, so that it cannot last for hours again.', 'কিছু করার আগে দেখুন সেটি কে। pg_cancel_backend চলতি কমান্ডটি থামায়, আর pg_terminate_backend পুরো সংযোগ কেটে সব ফেরত নেয়। আগে যা দেখলেন লিখে রাখুন, না হলে কাল কেউ কারণটা বলতে পারবেন না। তারপর একটি সময়সীমা বসান, যেন আবার ঘণ্টার পর ঘণ্টা আটকে না থাকে।']],
            example: { code: `SELECT pid, state, pg_blocking_pids(pid) AS waits_for,
       now() - xact_start AS since, left(query, 30) AS query
FROM pg_stat_activity WHERE state <> 'idle' ORDER BY xact_start;

 pid  state                waits_for  since     query
 811  idle in transaction  {}         00:42:10  UPDATE stock SET ...
 905  active               {811}      00:03:02  ALTER TABLE stock ...
 911  active               {905}      00:02:58  SELECT * FROM stock

SELECT pg_terminate_backend(811);`, note: ['811 waits for nobody and holds everybody. Even readers stand behind the ALTER.', '811 নিজে কারও অপেক্ষায় নেই, অথচ সবাইকে আটকে রেখেছে। যাঁরা শুধু পড়তে এসেছেন, তাঁরাও ALTER-এর পেছনে লাইনে দাঁড়িয়ে।'] },
            mistakes: [['Restarting the server first. The evidence is gone.', 'আগেই সার্ভার restart করে ফেলা। তখন কারণ খোঁজার সব প্রমাণ হারিয়ে যায়।'], ['kill -9 on a database process.', 'Database process-এ kill -9 দেওয়া।']],
            task: ['Build this queue with three windows, find the blocker with the query and write a five-line report.', 'তিনটি window দিয়ে এমন একটি লাইন তৈরি করুন। Query দিয়ে মূল দায়ীকে খুঁজে বের করুন, আর পাঁচ লাইনের একটি রিপোর্ট লিখুন।'], link: 'stats',
            quiz: [{ q: ['Which one do you look at first?', 'আগে কাকে দেখবেন?'], right: ['The one that waits for nobody', 'যে কারও অপেক্ষায় নেই'], wrong: [['The newest', 'সবচেয়ে নতুনটি'], ['All at once', 'সবাইকে একসঙ্গে']], why: ['The queue begins there.', 'লাইনটি সেখান থেকেই শুরু।'] },
                { q: ['Which setting helps against forgotten transactions?', 'ভুলে খোলা রেখে দেওয়া transaction-এর জন্য কোন সেটিং কাজে লাগে?'], right: 'idle_in_transaction_session_timeout', wrong: ['max_connections', 'work_mem'], why: ['It ends them after the time you set.', 'ঠিক করে দেওয়া সময় পার হলেই সেটি এগুলো বন্ধ করে দেয়।'] }] },
        { id: 'change-with-care', title: ['Change a live table with care', 'চালু টেবিল সাবধানে বদলান'], min: 25,
            idea: [['A change to a table needs a strong lock for a moment. If a long query is running, the change waits, and everybody after it waits too. So set lock_timeout: better to give up after two seconds and try again than to stop the shop.', 'টেবিলের গঠন বদলাতে এক মুহূর্তের জন্য শক্ত একটি lock লাগে। তখন লম্বা কোনো query চললে বদলটি অপেক্ষা করে, আর তার পরে আসা সবাইও অপেক্ষা করতে থাকেন। তাই lock_timeout বসান। পুরো দোকান থামিয়ে রাখার চেয়ে দুই সেকেন্ড পরে ছেড়ে দিয়ে আবার চেষ্টা করা ভালো।'],
                ['Expand and contract: first add the new, let old and new live together, move the data in small pieces, then take away the old. Each step can be undone, and the app works all the time. Write the way back before you begin.', 'নিয়মটির নাম expand and contract। আগে নতুনটি যোগ করুন, পুরোনো আর নতুন কিছুদিন পাশাপাশি চলুক, ডেটা অল্প অল্প করে সরান, সবশেষে পুরোনোটি বাদ দিন। প্রতিটি ধাপ থেকে ফেরা যায়, আর পুরো সময় অ্যাপ চলতে থাকে। কীভাবে ফিরবেন, তা শুরু করার আগেই লিখে রাখুন।']],
            example: { code: `Rename phone to mobile without a stop

1  SET lock_timeout = '2s';
   ALTER TABLE customer ADD COLUMN mobile text;
2  app writes both columns, still reads phone
3  UPDATE customer SET mobile = phone
   WHERE id BETWEEN 1 AND 5000 AND mobile IS NULL;    -- then the next 5000
4  app reads mobile
5  one week later:  ALTER TABLE customer DROP COLUMN phone;`, note: ['Up to step 4 you can go back at any time without losing data.', 'চার নম্বর ধাপ পর্যন্ত যেকোনো সময় ফেরা যায়, কোনো ডেটা হারায় না।'] },
            mistakes: [['One UPDATE over 80 million rows.', 'এক UPDATE-এ ৮ কোটি সারি বদলানো।'], ['Trying the migration for the first time on the live system.', 'চালু সিস্টেমেই প্রথমবারের মতো migration চালিয়ে দেখা।']],
            task: ['Plan the split of full_name into two columns without a stop. Write the way back for each step.', 'কিছু না থামিয়ে full_name-কে দুই কলামে ভাগ করার পরিকল্পনা লিখুন। প্রতিটি ধাপ থেকে কীভাবে ফিরবেন, তা-ও লিখুন।'], link: 'dp300',
            quiz: [{ q: ['Why lock_timeout before ALTER TABLE?', 'ALTER TABLE-এর আগে lock_timeout কেন?'], right: ['So that a waiting change does not stop everybody', 'বদলটি অপেক্ষায় থাকলেও যেন বাকি সবাই আটকে না যান'], wrong: [['To make it faster', 'দ্রুত করতে'], ['To save space', 'জায়গা বাঁচাতে']], why: ['It gives up and you try again later.', 'এটি ছেড়ে দেয়, আপনি পরে আবার করেন।'] },
                { q: ['When is the old column dropped?', 'পুরোনো কলাম কখন সরাবেন?'], right: ['After nobody has used it for a while', 'কিছুদিন কেউ ব্যবহার না করলে'], wrong: [['First', 'সবার আগে'], ['Together with adding the new', 'নতুনটি যোগের সঙ্গেই']], why: ['Until then you have a way back.', 'তত দিন ফেরার পথ থাকে।'] }] },
        { id: 'vacuum-pool', title: ['Vacuum, statistics and pooling', 'Vacuum, statistics ও pooling'], min: 25,
            idea: [['In PostgreSQL an UPDATE writes a new version of the row and leaves the old one behind. Autovacuum clears these up. ANALYZE counts how the values are spread, so that the planner guesses well. A forgotten transaction stops the cleaning, and tables swell.', 'PostgreSQL-এ UPDATE করলে সারির নতুন একটি ভার্সন লেখা হয়, পুরোনোটি থেকে যায়। এই পুরোনোগুলো পরিষ্কার করে autovacuum। আর ANALYZE দেখে নেয় মানগুলো কীভাবে ছড়িয়ে আছে, যেন planner ভালো আন্দাজ করতে পারে। কেউ একটি transaction খুলে ভুলে গেলে পরিষ্কারের কাজ আটকে যায়, আর টেবিল ফুলতে থাকে।'],
                ['Each connection is a process and costs memory. A thousand open ones are slower than thirty busy ones. A pooler such as PgBouncer lets many clients share few connections. Start small: about two to four times the CPU cores, then measure.', 'প্রতিটি connection একটি আলাদা process, তাই মেমোরি নেয়। হাজারটি খোলা connection-এর চেয়ে ত্রিশটি ব্যস্ত connection বেশি দ্রুত কাজ করে। PgBouncer-এর মতো pooler অনেক client-কে অল্প কয়েকটি connection ভাগ করে দেয়। শুরু করুন ছোট থেকে, CPU core-এর প্রায় দুই থেকে চার গুণ, তারপর মেপে দেখুন।']],
            example: { code: `SELECT relname, n_live_tup, n_dead_tup, last_autovacuum
FROM pg_stat_user_tables ORDER BY n_dead_tup DESC LIMIT 2;

stock     20000   3100000   (null)       <- swollen, cleaning is blocked
orders  2000000     41000   02:14 today

# pgbouncer.ini
pool_mode = transaction
default_pool_size = 20
max_client_conn = 1000`, note: ['stock: 155 dead versions for each living row. Look for an old open transaction.', 'stock টেবিলে প্রতিটি জীবিত সারির বিপরীতে ১৫৫টি মৃত ভার্সন জমেছে। পুরোনো কোনো খোলা transaction আছে কি না, খুঁজে দেখুন।'] },
            mistakes: [['Turning autovacuum off because it "costs power".', '“শুধু শুধু শক্তি খায়” ভেবে autovacuum বন্ধ করে দেওয়া।'], ['VACUUM FULL at noon. It locks the whole table.', 'ভরদুপুরে VACUUM FULL চালানো। এটি পুরো টেবিল lock করে রাখে।']],
            task: ['Update one row 100,000 times while another window keeps a transaction open. Look at n_dead_tup before and after closing it.', 'আরেকটি window-তে transaction খোলা রেখে একটি সারি ১,০০,০০০ বার বদলান। সেটি বন্ধ করার আগে আর পরে n_dead_tup কত হয়, দেখুন।'], link: 'explain',
            quiz: [{ q: ['What does autovacuum clear up?', 'Autovacuum কী পরিষ্কার করে?'], right: ['Old versions of rows', 'সারির পুরোনো ভার্সন'], wrong: [['Old customers', 'পুরোনো গ্রাহক'], ['Backups', 'Backup']], why: ['Every UPDATE and DELETE leaves some.', 'প্রতিটি UPDATE আর DELETE পেছনে কিছু না কিছু রেখে যায়।'] },
                { q: ['1,000 clients, 8 cores. What helps?', '১,০০০ client, ৮ core। কী কাজে লাগবে?'], right: ['A connection pooler', 'Connection pooler'], wrong: [['max_connections = 5000', 'max_connections = 5000'], ['A longer password', 'লম্বা পাসওয়ার্ড']], why: ['Few connections do the work of many.', 'অল্প connection-ই অনেকের কাজ করে।'] }] }
    ],
    'beyond-one-server': [
        { id: 'replication-failover', title: ['Replication and failover', 'Replication ও failover'], min: 25,
            idea: [['The main server sends its log to replicas, which repeat it. They can answer reading queries and take over if the main one dies. Asynchronous is quick, but the last moments can be lost. Synchronous waits for a replica: safe, slower, and it needs a second replica.', 'মূল সার্ভার তার লগ replica-গুলোকে পাঠায়, আর তারা সেই একই কাজগুলো আবার করে। Replica পড়ার query-র উত্তর দিতে পারে, আবার মূল সার্ভার নষ্ট হলে তার জায়গাও নিতে পারে। Asynchronous দ্রুত, তবে শেষ মুহূর্তের কিছু ডেটা হারাতে পারে। Synchronous একটি replica-র জন্য অপেক্ষা করে, তাই নিরাপদ কিন্তু ধীর, আর এর জন্য দ্বিতীয় একটি replica-ও লাগে।'],
                ['A replica is always a little behind. Who has just saved a profile and reads it from a replica may see the old one. At a failover make sure that the old main server cannot come back and also accept writes. Two leaders, called split brain, destroy data.', 'Replica সব সময় একটু পিছিয়ে থাকে। কেউ এইমাত্র প্রোফাইল বদলে replica থেকে পড়লে পুরোনোটাই দেখতে পারেন। আর মূল সার্ভার বদলানোর সময় নিশ্চিত করুন, পুরোনোটি যেন ফিরে এসে আবার লেখা নেওয়া শুরু না করে। দুটি সার্ভার একসঙ্গে নিজেকে মূল ভাবলে, যাকে বলে split brain, ডেটা নষ্ট হয়ে যায়।']],
            example: { code: `SELECT client_addr, state, replay_lag FROM pg_stat_replication;

10.0.2.11  streaming  00:00:00.02
10.0.2.12  streaming  00:07:41        <- why seven minutes?

Read from the replica    product list, reports
Read from the main one   my own order, right after saving it`, note: ['Often a long report on the replica or a slow disk is the reason.', 'প্রায়ই এর কারণ হলো replica-তে চলতে থাকা লম্বা কোনো রিপোর্ট, বা ধীর ডিস্ক।'] },
            mistakes: [['Automatic failover with only two machines and no third to vote.', 'মাত্র দুটি মেশিন দিয়ে নিজে নিজে failover হওয়ার ব্যবস্থা করা, অথচ মতভেদ হলে ঠিক করে দেওয়ার মতো তৃতীয় কেউ নেই।'], ['Never practising the takeover.', 'দায়িত্ব নেওয়ার মহড়া কখনো না করা।']],
            task: ['Set up a main server and a replica with Docker. Stop the main one, promote the replica and measure the time.', 'Docker দিয়ে একটি মূল সার্ভার আর একটি replica চালান। মূলটি থামিয়ে replica-কে তার জায়গায় বসান, আর কত সময় লাগল মাপুন।'], link: 'dp300',
            quiz: [{ q: ['Asynchronous: the main server dies. What can happen?', 'Replication asynchronous, আর মূল সার্ভার নষ্ট হয়ে গেল। কী হতে পারে?'], right: ['The last changes are missing', 'শেষ কিছু বদল নেই'], wrong: [['Everything is deleted', 'সব মুছে যায়'], ['Nothing at all', 'কিছুই না']], why: ['They were not sent yet.', 'সেগুলো তখনো পাঠানো হয়নি।'] },
                { q: ['What is split brain?', 'Split brain কী?'], right: ['Two servers both accept writes', 'দুই সার্ভারই লেখা নেয়'], wrong: [['A broken disk', 'ভাঙা ডিস্ক'], ['A slow query', 'ধীর query']], why: ['Afterwards there are two different truths.', 'পরে দুই রকম সত্যি থাকে।'] }] },
        { id: 'partition-shard', title: ['Partitioning and sharding', 'Partitioning ও sharding'], min: 25,
            idea: [['Partitioning cuts one large table into pieces on the same server, often by month. A query for January reads only January, and old months go in a moment. It is worth it for very large tables, not for a million rows.', 'Partitioning একই সার্ভারে একটি বড় টেবিলকে কয়েক টুকরো করে রাখে, প্রায়ই মাস ধরে। তখন জানুয়ারির query শুধু জানুয়ারির টুকরোটিই পড়ে, আর পুরোনো মাস এক মুহূর্তেই সরিয়ে ফেলা যায়। খুব বড় টেবিল হলে তবেই এটি পোষায়, দশ লাখ সারির জন্য নয়।'],
                ['Sharding spreads the rows over several servers. The shard key decides where. Then a query across all shards, a join or a transaction over two becomes hard. So first: indexes, a bigger machine, replicas, a cache. Sharding last.', 'Sharding সারিগুলোকে কয়েকটি সার্ভারে ছড়িয়ে দেয়। কোনটি কোথায় যাবে, তা ঠিক করে shard key। এরপর সব সার্ভার মিলিয়ে query, join বা দুই সার্ভারজুড়ে transaction করা কঠিন হয়ে যায়। তাই আগে দেখুন index, বড় মেশিন, replica আর cache দিয়ে কাজ হয় কি না। Sharding সবার শেষে।']],
            example: { code: `CREATE TABLE event (at timestamptz NOT NULL, data jsonb)
    PARTITION BY RANGE (at);
CREATE TABLE event_2027_01 PARTITION OF event
    FOR VALUES FROM ('2027-01-01') TO ('2027-02-01');

DROP TABLE event_2026_01;       -- one moment
DELETE FROM event WHERE ...     -- hours, and dead rows

Shard key customer_id   all orders of a customer on one server   good
Shard key day           today everybody writes on one server     bad`, note: ['With the day as key one server sweats and the others sleep.', 'দিনকে key বানালে আজকের সব কাজ একটি সার্ভারেই পড়ে, বাকিরা বসে থাকে।'] },
            mistakes: [['Sharding because a large company does it.', 'বড় কোম্পানি করে বলে sharding করা।'], ['server = id % 4. With a fifth server almost everything must move.', 'সার্ভার বাছতে id % 4 ব্যবহার করা। পঞ্চম সার্ভার যোগ করলে প্রায় সব ডেটা সরাতে হয়।']],
            task: ['Choose a shard key for a chat, a shop and a school system. For each write the query that becomes difficult.', 'চ্যাট, দোকান আর স্কুলের জন্য একটি করে shard key বাছুন। প্রতিটিতে কোন query কঠিন হয়ে যাবে, লিখুন।'], link: 'cmu',
            quiz: [{ q: ['What do you try last?', 'সবার শেষে কী করবেন?'], right: 'Sharding', wrong: [['An index', 'Index'], ['A replica', 'Replica']], why: ['It makes everything after it harder.', 'এর পরে সবকিছুই কঠিন হয়।'] },
                { q: ['Best way to remove a month from a partitioned table?', 'Partition করা টেবিল থেকে একটি মাস সরানোর ভালো উপায় কোনটি?'], right: ['Drop the partition', 'Partition-টি drop করা'], wrong: [['DELETE row by row', 'এক এক করে DELETE'], ['Restore a backup', 'ব্যাকআপ ফেরানো']], why: ['It takes a moment and leaves no dead rows.', 'মুহূর্তে হয়, মৃত সারিও থাকে না।'] }] },
        { id: 'nosql', title: ['Document and key-value stores', 'ডকুমেন্ট ও key-value store'], min: 25,
            idea: [['Redis keeps values under a key in memory: very quick, good for sessions, counters and a cache. MongoDB keeps whole documents, good when things belong together and look different. Choose by the questions you will ask, not by fashion.', 'Redis মেমোরিতে একটি key-র নিচে মান রাখে। এটি খুব দ্রুত, তাই login session, counter আর cache-এর জন্য ভালো। MongoDB পুরো একটি ডকুমেন্ট একসঙ্গে রাখে। যেসব তথ্য একসঙ্গে লাগে আর একেকটির গঠন একেক রকম, সেখানে এটি ভালো। বাছবেন কী কী প্রশ্ন করবেন তা দেখে, কোনটি এখন জনপ্রিয় তা দেখে নয়।'],
                ['In a document database you design for reading: put inside what is read together, refer to what grows without limit or is shared. PostgreSQL has jsonb too, so often one database is enough. Each extra system needs backups, updates and somebody at night.', 'Document database-এ নকশা করতে হয় পড়ার কথা ভেবে। যা একসঙ্গে পড়া হয় তা ভেতরে রাখুন, আর যা বাড়তেই থাকে বা অনেকে ভাগ করে ব্যবহার করে, তার শুধু ঠিকানা রাখুন। PostgreSQL-এও jsonb আছে, তাই প্রায়ই একটি ডেটাবেসেই কাজ চলে। প্রতিটি বাড়তি সিস্টেমের জন্য আলাদা ব্যাকআপ, আপডেট আর রাতে দেখার একজন মানুষ লাগে।']],
            example: { code: `MongoDB: a recipe
{ _id: 12, title: "Khichuri",
  steps: ["Wash the rice", "Fry the onions"],      inside: read together
  author_id: 7 }                                   refer: shared
comments in their own collection                   refer: grows for ever

Redis: at most 5 codes in 10 minutes
INCR otp:0171          -> 1
EXPIRE otp:0171 600`, note: ['Comments inside would let one document grow until its limit of 16 MB.', 'সব comment ভেতরে রাখলে একটি ডকুমেন্ট বাড়তে বাড়তে একদিন ১৬ MB-র সীমায় গিয়ে ঠেকবে।'] },
            mistakes: [['"No schema", so nobody knows which fields exist.', '“Schema তো লাগে না” ভেবে চলা, ফলে কোন কোন ঘর আছে তা আর কেউ জানে না।'], ['The only copy of important data in a cache.', 'জরুরি ডেটার একমাত্র কপি cache-এ রাখা।']],
            task: ['Choose for each: login sessions, bank accounts, product data with very different fields. Give a reason.', 'প্রতিটির জন্য একটি ডেটাবেস বাছুন: login session, ব্যাংকের অ্যাকাউন্ট, আর এমন পণ্য যাদের একেকটির তথ্য একেক রকম। কারণও লিখুন।'], link: 'mongo',
            quiz: [{ q: ['Money moves between accounts. Best start?', 'এক অ্যাকাউন্ট থেকে আরেকটিতে টাকা যাবে। কোন ডেটাবেস দিয়ে শুরু করবেন?'], right: ['A relational database', 'Relational database'], wrong: [['A cache', 'Cache'], ['Text files', 'টেক্সট ফাইল']], why: ['Rules and transactions are its strength.', 'নিয়ম আর transaction-ই এর শক্তি।'] },
                { q: ['What belongs inside the document?', 'ডকুমেন্টের ভেতরে কী থাকবে?'], right: ['What is always read together', 'যা সব সময় একসঙ্গে পড়া হয়'], wrong: [['A list that grows for ever', 'যে তালিকা বাড়তেই থাকে'], ['Everything', 'সবকিছু']], why: ['One read then gives all.', 'তাহলে একবার পড়লেই সব পাওয়া যায়।'] }] },
        { id: 'managed-databases', title: ['Managed databases and upgrades', 'Managed database ও upgrade'], min: 20,
            idea: [['With RDS, Cloud SQL or Azure the provider takes care of the machine, the disks, small updates and backups. What stays yours: design, indexes, slow queries, rights, costs, and the question whether the restore really works.', 'RDS, Cloud SQL বা Azure নিলে মেশিন, ডিস্ক, ছোট আপডেট আর ব্যাকআপ ওরাই দেখে। আপনার হাতে থাকে নকশা, index, ধীর query, অধিকার, খরচ, আর সবচেয়ে জরুরি প্রশ্নটি: ব্যাকআপ থেকে সত্যিই ফেরা যায় তো?'],
                ['Compare honestly: a managed one costs more per month, your own costs hours and nights. Plan major upgrades: read the release notes, try with a copy, test the app and the plans, and run ANALYZE afterwards. PostgreSQL supports a major version for about five years.', 'সৎভাবে মিলিয়ে দেখুন। Managed নিলে মাসের খরচ বেশি, নিজে চালালে লাগে সময় আর রাতের ঘুম। বড় ভার্সন বদলানোর আগে পরিকল্পনা করুন: release notes পড়ুন, একটি কপিতে করে দেখুন, অ্যাপ আর query-র plan পরীক্ষা করুন, আর শেষে ANALYZE চালান। PostgreSQL-এর একটি বড় ভার্সন প্রায় পাঁচ বছর সাপোর্ট পায়।']],
            example: { code: `Task                        own server   managed
replace a dead disk            you       provider
small security updates         you       provider (you choose the time)
backups run                    you       provider
restore was tested             you       YOU
index is missing               you       YOU
password is in Git             you       YOU
bill has doubled               you       YOU`, note: ['The most common troubles are in the lower half.', 'বেশির ভাগ ঝামেলা হয় ছকের নিচের অর্ধেকেই।'] },
            mistakes: [['Switching on the largest machine instead of adding an index.', 'Index না বসিয়ে তার বদলে সবচেয়ে বড় মেশিনটি কেনা।'], ['Never updating, until the version is no longer supported.', 'সাপোর্ট শেষ না হওয়া পর্যন্ত আপডেট ফেলে রাখা।']],
            task: ['Take the price calculator of one provider. Compare a small managed database with a rented server, including four hours of your work a month.', 'কোনো একটি প্রোভাইডারের দামের ক্যালকুলেটর খুলুন। ছোট managed database আর ভাড়ার একটি সার্ভার মিলিয়ে দেখুন, সঙ্গে ধরুন মাসে আপনার চার ঘণ্টা কাজের দাম।'], link: 'dp300',
            quiz: [{ q: ['Managed database, a query is slow. Whose work is it?', 'Managed database-এ একটি query ধীর চলছে। ঠিক করার দায়িত্ব কার?'], right: ['Yours', 'আপনার'], wrong: [['The provider\'s', 'প্রোভাইডারের'], ['Nobody\'s', 'কারও না']], why: ['The provider does not know your questions.', 'প্রোভাইডার আপনার query চেনে না।'] },
                { q: ['First step of a major upgrade?', 'বড় upgrade-এর প্রথম কাজ?'], right: ['Read the notes and try with a copy', 'Notes পড়া আর কপিতে চেষ্টা'], wrong: [['Do it live at noon', 'দুপুরে চালু সিস্টেমে করা'], ['Delete the backups', 'ব্যাকআপ মোছা']], why: ['Surprises are cheap there.', 'সেখানে চমকের দাম কম।'] }] }
    ]
});
