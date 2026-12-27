// Lessons of the backend sector. Format: careers/sector-lessons.js.
SectorLessons.add('backend', {
    'http-api': [
        { id: 'request-response', title: ['What happens when you open a page', 'একটি পাতা খুললে কী ঘটে'], min: 20,
            idea: [['A client asks, a server answers. The request has a method, a path, headers and sometimes a body. The response has a status code, headers and a body. That is all HTTP is: text in an agreed shape.', 'Client চায়, সার্ভার উত্তর দেয়। রিকোয়েস্টে থাকে method, path, headers, কখনো body। Response-এ থাকে status code, headers ও body। HTTP এটুকুই: ঠিক করা নিয়মে লেখা কিছু টেক্সট।'],
                ['The server remembers nothing between two requests. If it must know who you are, every request has to say it again, for example with a cookie. This is why you can add a second server and nobody notices.', 'দুটি রিকোয়েস্টের মাঝে সার্ভার কিছু মনে রাখে না। আপনি কে, তা প্রতিটি রিকোয়েস্টে আবার বলতে হয়, যেমন cookie দিয়ে। এ কারণেই আরেকটি সার্ভার যোগ করলেও কেউ টের পায় না।']],
            example: { code: `GET /books/7 HTTP/1.1
Host: library.example
Accept: application/json

HTTP/1.1 200 OK
Content-Type: application/json

{"id": 7, "title": "Himu"}`, note: ['The empty line separates the headers from the body.', 'ফাঁকা লাইনটি headers আর body আলাদা করে।'] },
            mistakes: [['Keeping the logged-in user in a normal variable of the server. The next request may belong to someone else.', 'লগইন করা মানুষকে সার্ভারের সাধারণ variable-এ রাখা। পরের রিকোয়েস্ট অন্য কারও হতে পারে।'], ['Reading the body without looking at Content-Type.', 'Content-Type না দেখে body পড়া।']],
            task: ['Open the Network tab, load any page and pick one request. Write its method, path, status and three headers in your own words.', 'নেটওয়ার্ক খুলে যেকোনো পাতা আনুন। একটি রিকোয়েস্ট বেছে তার method, path, status আর তিনটি header নিজের ভাষায় লিখুন।'], link: 'mdnserver',
            quiz: [{ q: ['HTTP is stateless. What does that mean?', 'HTTP stateless। এর মানে কী?'], right: ['Each request must bring all it needs', 'প্রতিটি রিকোয়েস্টকে দরকারি সব তথ্য সঙ্গে আনতে হয়'], wrong: [['The server has no database', 'সার্ভারের ডেটাবেস নেই'], ['Pages never change', 'পাতা কখনো বদলায় না']], why: ['The protocol does not link one request to the next.', 'HTTP এক রিকোয়েস্টের সঙ্গে আরেকটি জোড়ে না।'] },
                { q: ['Where is the status code?', 'Status code কোথায় থাকে?'], right: ['In the first line of the response', 'Response-এর প্রথম লাইনে'], wrong: [['In the request body', 'রিকোয়েস্টের body-তে'], ['In the address', 'ঠিকানায়']], why: ['For example HTTP/1.1 200 OK.', 'যেমন HTTP/1.1 200 OK।'] }] },
        { id: 'resources-methods', title: ['Name things, then act on them', 'আগে জিনিসের নাম, তারপর কাজ'], min: 20,
            idea: [['A path names a thing, and the method says what to do with it. /books is the list and /books/7 is one book. So you do not need paths such as /getBook or /deleteBook.', 'Path বলে কোন জিনিস, method বলে কী করতে হবে। /books মানে তালিকা, /books/7 মানে একটি বই। তাই /getBook বা /deleteBook-এর মতো path লাগে না।'],
                ['GET reads. POST creates or starts something. PUT replaces the whole thing. PATCH changes a part. DELETE removes. Use plural nouns and keep nesting short: /books/7/reviews is fine, five levels are not.', 'GET পড়ে। POST নতুন কিছু বানায় বা কাজ শুরু করে। PUT পুরোটা বদলায়। PATCH এক অংশ বদলায়। DELETE মোছে। বহুবচন নাম দিন, আর path ছোট রাখুন। /books/7/reviews ঠিক আছে, পাঁচ স্তর নয়।']],
            example: { code: `GET    /books?author=humayun   the list, filtered
POST   /books                  a new book
GET    /books/7                one book
PATCH  /books/7                {"price": 220}
DELETE /books/7                remove it`, note: ['Filters go after the question mark, because they do not name a new thing.', 'ফিল্টার বসে প্রশ্নচিহ্নের পরে, কারণ সেটি নতুন কোনো জিনিসের নাম নয়।'] },
            mistakes: [['Changing data in a GET. Browsers and robots open GET links by themselves.', 'GET-এ ডেটা বদলানো। ব্রাউজার ও bot নিজেরাই GET link খুলে ফেলে।'], ['Mixing /book, /books and /bookList.', '/book, /books আর /bookList মিশিয়ে ফেলা।']],
            task: ['Design the paths for a bus ticket app: routes, trips, seats, bookings. Use at most ten lines.', 'বাসের টিকিট অ্যাপের path ঠিক করুন: route, trip, seat, booking। সর্বোচ্চ দশ লাইন।'], link: 'fccback',
            quiz: [{ q: ['Best way to cancel booking 12?', '১২ নম্বর booking বাতিলের ভালো উপায়?'], right: 'DELETE /bookings/12', wrong: ['GET /bookings/12/delete', 'POST /deleteBooking?id=12'], why: ['The method already says what to do.', 'কী করতে হবে, method-ই বলে দেয়।'] },
                { q: ['Only the price changes. Which method?', 'শুধু দাম বদলাবে। কোন method?'], right: 'PATCH', wrong: ['GET', 'PUT'], why: ['PUT would replace the whole book.', 'PUT পুরো বইটাই বদলে দেয়।'] }] },
        { id: 'status-codes', title: ['Status codes tell the truth', 'Status code সত্যি কথা বলে'], min: 20,
            idea: [['The first digit is the message. 2 means it worked, 3 means look elsewhere, 4 means the client must change something, 5 means the server failed. Programs decide by this number, so it must be true.', 'প্রথম অঙ্কেই মূল কথা। 2 মানে কাজ হয়েছে, 3 মানে অন্য জায়গায় দেখুন, 4 মানে client-কে কিছু ঠিক করতে হবে, 5 মানে সার্ভার পারেনি। অন্য প্রোগ্রাম এই সংখ্যা দেখে সিদ্ধান্ত নেয়, তাই এটি সত্যি হতে হবে।'],
                ['Learn ten well: 200, 201 created, 204 no body, 400, 401, 403, 404, 409 conflict, 429 too many requests, 500. A bug in your code is always a 5xx, never a 400.', 'দশটি ভালো করে শিখুন: 200, 201 (তৈরি হয়েছে), 204 (body নেই), 400, 401, 403, 404, 409 (সংঘাত), 429 (বেশি রিকোয়েস্ট), 500। আপনার কোডের বাগ হলে সবসময় 5xx, কখনো 400 নয়।']],
            example: { code: `POST /books   {"title": "Himu"}
201 Created
Location: /books/31

GET /books/999
404 Not Found
{"error": "No book with id 999"}`, note: ['Location tells the client where the new book lives.', 'নতুন বইটি কোথায় পাওয়া যাবে, Location তা বলে।'] },
            mistakes: [['200 with {"error": "failed"}. Every client must then read the text.', '200 দিয়ে {"error": "failed"} পাঠানো। তখন প্রতিটি client-কে লেখা পড়ে বুঝতে হয়।'], ['500 when a book does not exist.', 'বই না থাকলে 500 দেওয়া।']],
            task: ['Take your bus app. For every path, write the code for success and for two ways it can go wrong.', 'আপনার বাসের অ্যাপ নিন। প্রতিটি path-এর জন্য সফল হলে কোন কোড, আর দুইভাবে ভুল হলে কোন কোড, লিখুন।'], link: 'mdnserver',
            quiz: [{ q: ['Two people take the last seat. The second one gets', 'দুজন শেষ সিটটি নিতে চাইল। দ্বিতীয়জন পাবে'], right: '409', wrong: ['200', '500'], why: ['The request is fine but conflicts with the present state.', 'রিকোয়েস্ট ঠিক আছে, কিন্তু এখনকার অবস্থার সঙ্গে মেলে না।'] },
                { q: ['Your code divides by zero. The client gets', 'আপনার কোডে শূন্য দিয়ে ভাগ হলো। Client পাবে'], right: '500', wrong: ['400', '404'], why: ['The client did nothing wrong.', 'Client-এর কোনো ভুল নেই।'] }] },
        { id: 'safe-idempotent', title: ['Can I send it again?', 'আবার পাঠালে সমস্যা হবে?'], min: 20,
            idea: [['Networks fail in the middle. The client does not know if the server did the work. Safe methods, such as GET, change nothing. Idempotent methods can be repeated with the same end result: PUT and DELETE.', 'মাঝপথে নেটওয়ার্ক চলে যেতে পারে। তখন client জানে না কাজটি হয়েছে কি না। GET-এর মতো safe method কিছুই বদলায় না। Idempotent method বারবার পাঠালেও শেষ ফল একই থাকে: PUT ও DELETE।'],
                ['POST is not idempotent: two sends can mean two payments. So the client sends an Idempotency-Key, a random id for this one payment. The server saves the key with the answer and returns the same answer the second time.', 'POST idempotent নয়। দুবার পাঠালে দুবার টাকা কাটতে পারে। তাই client একটি Idempotency-Key পাঠায়, মানে এই লেনদেনের নিজস্ব id। সার্ভার সেই key-র সঙ্গে উত্তর রেখে দেয়, পরের বার একই উত্তর দেয়।']],
            example: { code: `POST /payments
Idempotency-Key: 8f1c-77ab
{"amount": 500}

First time:  201  {"id": 91}
Timeout, the client sends it again with the same key
Second time: 201  {"id": 91}   no new payment`, note: ['One key, one payment, however often it is sent.', 'যতবারই পাঠানো হোক, এক key মানে এক লেনদেন।'] },
            mistakes: [['Making a new key for every retry.', 'প্রতিবার আবার পাঠানোর সময় নতুন key বানানো।'], ['Thinking DELETE must answer 200 twice. The second may be 404. The end state is what stays the same.', 'ভাবা যে DELETE দুবারই 200 দেবে। দ্বিতীয়বার 404-ও হতে পারে। একই থাকে শেষ অবস্থাটা।']],
            task: ['Look at the bKash or Nagad app. What does it do when you press "Send" and the network stops? Write what you would build.', 'bKash বা Nagad অ্যাপে “Send” চাপার পরে নেটওয়ার্ক গেলে কী হয়, ভাবুন। আপনি হলে কীভাবে বানাতেন লিখুন।'], link: 'bootdev',
            quiz: [{ q: ['Which one can always be sent again safely?', 'কোনটি আবার পাঠালেও সমস্যা নেই?'], right: 'PUT /profile/7', wrong: ['POST /payments', 'POST /orders'], why: ['PUT sets the same state again.', 'PUT একই অবস্থা আবার বসায়।'] },
                { q: ['The client retries a payment. The key must be', 'Client টাকা দেওয়ার রিকোয়েস্ট আবার পাঠাচ্ছে। Key হবে'], right: ['the same as before', 'আগেরটাই'], wrong: [['a new one', 'নতুন একটি'], ['empty', 'খালি']], why: ['The same key tells the server it is the same payment.', 'একই key দেখে সার্ভার বোঝে লেনদেন একটাই।'] }] },
        { id: 'handlers-middleware', title: ['Router, handler and middleware', 'Router, handler ও middleware'], min: 25,
            idea: [['A router looks at method and path and picks a function, the handler. A handler does four things: read the input, check it, call your business code, send the answer. Keep the business code in its own function, so you can test it without HTTP.', 'Router method আর path দেখে একটি ফাংশন বেছে নেয়। সেটিই handler। Handler চারটি কাজ করে: ইনপুট পড়ে, যাচাই করে, মূল কাজের ফাংশন ডাকে, উত্তর পাঠায়। মূল কাজ আলাদা ফাংশনে রাখুন, তাহলে HTTP ছাড়াই পরীক্ষা করা যায়।'],
                ['Middleware is code that runs before or after every handler: logging, login check, error handling. Order matters. The login check must come before the handler, and the error handler comes last.', 'Middleware হলো এমন কোড যা প্রতিটি handler-এর আগে বা পরে চলে: লগ রাখা, লগইন দেখা, এরর সামলানো। ক্রম জরুরি। লগইন দেখা আগে, এরর সামলানো সবার শেষে।']],
            example: { code: `app.use(logRequest);
app.use(express.json());

app.get('/books/:id', async (req, res) => {
  const book = await findBook(Number(req.params.id));
  if (!book) return res.status(404).json({ error: 'No such book' });
  res.json(book);
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Something went wrong' });
});`, note: ['The details go to your log. The client gets a short, safe sentence.', 'বিস্তারিত যায় আপনার লগে। Client পায় ছোট, নিরাপদ একটি বাক্য।'] },
            mistakes: [['Forgetting return after sending an answer, so the code sends twice.', 'উত্তর পাঠিয়ে return না দেওয়া। তখন কোড দুবার উত্তর পাঠাতে যায়।'], ['Sending the full error with file names to the client.', 'ফাইলের নামসহ পুরো error client-কে পাঠানো।']],
            task: ['Build three routes for books with an array instead of a database. Move the logic out of the handlers and test it.', 'ডেটাবেস ছাড়া শুধু array দিয়ে বইয়ের তিনটি route বানান। মূল কাজ handler থেকে বের করে আলাদা পরীক্ষা করুন।'], link: 'fso3',
            quiz: [{ q: ['Where should the login check run?', 'লগইন দেখার কাজ কোথায় হবে?'], right: ['In middleware before the handler', 'Handler-এর আগে middleware-এ'], wrong: [['After the answer is sent', 'উত্তর পাঠানোর পরে'], ['Only in the browser', 'শুধু ব্রাউজারে']], why: ['Then no handler can forget it.', 'তাহলে কোনো handler এটি বাদ দিতে পারে না।'] },
                { q: ['Why keep business code out of the handler?', 'মূল কাজ handler-এর বাইরে রাখবেন কেন?'], right: ['You can test it without HTTP', 'HTTP ছাড়াই পরীক্ষা করা যায়'], wrong: [['It runs faster', 'দ্রুত চলে'], ['Handlers may only have one line', 'Handler এক লাইনের হতে হয়']], why: ['A plain function is easy to call in a test.', 'সাধারণ ফাংশন টেস্ট থেকে সহজে ডাকা যায়।'] }] }
    ],
    database: [
        { id: 'tables-keys', title: ['Tables, keys and one fact in one place', 'টেবিল, key আর এক তথ্য এক জায়গায়'], min: 25,
            idea: [['A table holds one kind of thing, a row is one of them. The primary key names a row for ever. A foreign key points to a row in another table, and the database refuses a pointer to nothing.', 'একটি টেবিলে থাকে এক ধরনের জিনিস, আর প্রতিটি row একটি করে। Primary key সবসময়ের জন্য একটি row চেনায়। Foreign key অন্য টেবিলের row দেখায়। যে row নেই, সেটি দেখাতে গেলে ডেটাবেস মানা করে।'],
                ['Store each fact once. If the phone number of a customer is copied into every order, one day two orders disagree. Keep it in customers and store only customer_id in orders. The price at the time of sale is different: that belongs to the order.', 'প্রতিটি তথ্য একবারই রাখুন। প্রতিটি অর্ডারে ক্রেতার ফোন নম্বর লিখলে একদিন দুই অর্ডারে দুই নম্বর থাকবে। নম্বর থাকুক customers-এ, orders-এ শুধু customer_id। তবে বিক্রির সময়ের দাম আলাদা কথা, সেটি অর্ডারেই থাকবে।']],
            example: { code: `CREATE TABLE customers (
  id    INTEGER PRIMARY KEY,
  name  TEXT NOT NULL,
  phone TEXT NOT NULL UNIQUE
);
CREATE TABLE orders (
  id          INTEGER PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customers(id),
  total       INTEGER NOT NULL CHECK (total >= 0)
);`, note: ['Many orders can point to one customer. That is a one-to-many link.', 'অনেক অর্ডার একজন ক্রেতাকে দেখাতে পারে। একে one-to-many বলে।'] },
            mistakes: [['Using a phone number as the primary key. People change it.', 'ফোন নম্বরকে primary key বানানো। মানুষ নম্বর বদলায়।'], ['A column items with "pen, book, bag". You cannot search or count it well.', 'items কলামে “pen, book, bag” লিখে রাখা। এতে খোঁজা বা গোনা কঠিন।']],
            task: ['Draw the tables for a library: members, books, loans. Mark every key. A member can borrow many books.', 'লাইব্রেরির টেবিল আঁকুন: members, books, loans। প্রতিটি key চিহ্ন দিন। একজন সদস্য অনেক বই নিতে পারেন।'], link: 'sqlbolt',
            quiz: [{ q: ['A student takes many courses, a course has many students. What do you need?', 'একজন ছাত্রের অনেক course, এক course-এ অনেক ছাত্র। কী লাগবে?'], right: ['A third table with both ids', 'দুটি id-সহ তৃতীয় একটি টেবিল'], wrong: [['A list of courses in one column', 'এক কলামে সব course-এর নাম'], ['Ten course columns', 'Course-এর দশটি কলাম']], why: ['Each row of that table is one enrolment.', 'সেই টেবিলের প্রতি row মানে একজনের একটি course।'] },
                { q: ['An order points to customer 99, who does not exist. A foreign key', '৯৯ নম্বর ক্রেতা নেই, তবু অর্ডার তাকে দেখাচ্ছে। Foreign key'], right: ['refuses the row', 'row-টি নেয় না'], wrong: [['creates customer 99', '৯৯ নম্বর ক্রেতা বানায়'], ['ignores it', 'কিছু বলে না']], why: ['It protects you from pointers to nothing.', 'যা নেই তা দেখানো থেকে এটি বাঁচায়।'] }] },
        { id: 'joins', title: ['JOIN: put the tables together again', 'JOIN: টেবিলগুলো আবার জোড়া দিন'], min: 25,
            idea: [['Because each fact lives once, you must join to read them together. JOIN keeps only the rows that match on both sides. LEFT JOIN keeps every row of the left table and writes NULL where nothing matches.', 'প্রতিটি তথ্য এক জায়গায় থাকে, তাই একসঙ্গে পড়তে জোড়া দিতে হয়। JOIN শুধু দুই দিকে মেলা row রাখে। LEFT JOIN বাঁ দিকের সব row রাখে, আর মিল না থাকলে NULL দেয়।'],
                ['Ask yourself: do I want people with zero orders in the answer? If yes, use LEFT JOIN. And count a column of the right table, not *, because COUNT(*) also counts the row with NULL.', 'নিজেকে জিজ্ঞেস করুন: যাদের কোনো অর্ডার নেই, তাদেরও কি চাই? চাইলে LEFT JOIN। আর গুনবেন ডান দিকের কলাম, * নয়। কারণ COUNT(*) NULL-সহ row-টিও গোনে।']],
            example: { code: `SELECT c.name, COUNT(o.id) AS orders
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
GROUP BY c.id, c.name;

Mina   3
Rahim  0`, note: ['With JOIN, Rahim would be missing. With COUNT(*), Rahim would show 1.', 'JOIN দিলে Rahim থাকত না। COUNT(*) দিলে Rahim-এর পাশে 1 দেখাত।'] },
            mistakes: [['A condition on the right table in WHERE. It turns LEFT JOIN back into JOIN. Put it in ON.', 'ডান টেবিলের শর্ত WHERE-এ দেওয়া। এতে LEFT JOIN আবার JOIN হয়ে যায়। শর্তটি ON-এ দিন।'], ['Forgetting ON, so every row meets every row.', 'ON ভুলে যাওয়া। তখন প্রতিটি row প্রতিটির সঙ্গে জোড়া লাগে।']],
            task: ['With your library tables: which members have never borrowed a book? Which book was borrowed most?', 'আপনার লাইব্রেরির টেবিল দিয়ে বের করুন: কোন সদস্য কখনো বই নেননি? কোন বই সবচেয়ে বেশি নেওয়া হয়েছে?'], link: 'pgjoins',
            quiz: [{ q: ['5 customers, 2 of them with one order each. How many rows from customers JOIN orders?', '৫ জন ক্রেতা, ২ জনের একটি করে অর্ডার। customers JOIN orders দিলে কয়টি row?'], right: '2', wrong: ['5', '10'], why: ['JOIN keeps only matches.', 'JOIN শুধু মিলগুলো রাখে।'] },
                { q: ['And with LEFT JOIN?', 'আর LEFT JOIN দিলে?'], right: '5', wrong: ['2', '7'], why: ['All customers stay, three with NULL.', 'সব ক্রেতা থাকেন, তিনজনের পাশে NULL।'] }] },
        { id: 'transactions', title: ['All or nothing: transactions', 'হয় সব, নয় কিছুই না: transaction'], min: 25,
            idea: [['Sending money needs two changes: take from one account, add to the other. If the power goes in between, money disappears. A transaction joins them: COMMIT saves both, ROLLBACK undoes both.', 'টাকা পাঠাতে দুটি বদল লাগে: একজনের থেকে কমানো, আরেকজনের বাড়ানো। মাঝখানে বিদ্যুৎ গেলে টাকা হারিয়ে যায়। Transaction দুটিকে বেঁধে দেয়: COMMIT দুটিই সেভ করে, ROLLBACK দুটিই ফেরায়।'],
                ['Two people at the same moment are the other danger. "Read the stock, then write stock minus one" fails when both read 1. Put the check in the update itself and look at how many rows changed.', 'আরেক বিপদ হলো একই মুহূর্তে দুজন। “আগে stock পড়ি, তারপর এক কমিয়ে লিখি” করলে দুজনই 1 পড়ে ফেলতে পারে। শর্তটি আপডেটের ভেতরেই দিন, তারপর দেখুন কয়টি row বদলাল।']],
            example: { code: `BEGIN;
UPDATE accounts SET balance = balance - 500
 WHERE id = 1 AND balance >= 500;     -- must change 1 row
UPDATE accounts SET balance = balance + 500 WHERE id = 2;
COMMIT;                               -- otherwise ROLLBACK`, note: ['If the first update changes 0 rows, there was not enough money, so you roll back.', 'প্রথম আপডেটে 0 row বদলালে বুঝবেন টাকা কম ছিল। তখন ROLLBACK।'] },
            mistakes: [['Calling a payment service inside an open transaction. The rows stay locked while you wait.', 'Transaction খোলা রেখে অন্য পেমেন্ট সার্ভিস ডাকা। যতক্ষণ অপেক্ষা, ততক্ষণ row আটকে থাকে।'], ['Catching an error and forgetting ROLLBACK.', 'এরর ধরে ROLLBACK দিতে ভুলে যাওয়া।']],
            task: ['Open two database windows. Start a transaction in one and change a row. What does the other one see before COMMIT?', 'ডেটাবেসের দুটি window খুলুন। একটিতে transaction শুরু করে একটি row বদলান। COMMIT-এর আগে অন্যটিতে কী দেখা যায়?'], link: 'pgagg',
            quiz: [{ q: ['The second of two updates fails. What should happen?', 'দুটি আপডেটের দ্বিতীয়টি ব্যর্থ। কী হওয়া উচিত?'], right: 'ROLLBACK', wrong: ['COMMIT', ['Nothing, leave it', 'কিছু না, এভাবেই থাক']], why: ['Half a transfer is worse than none.', 'অর্ধেক লেনদেনের চেয়ে কিছু না হওয়া ভালো।'] },
                { q: ['Safest way to sell the last item?', 'শেষ জিনিসটি বিক্রির নিরাপদ উপায়?'], right: 'UPDATE items SET stock = stock - 1 WHERE id = 5 AND stock > 0', wrong: ['SELECT stock, then UPDATE items SET stock = 0', 'DELETE FROM items WHERE id = 5'], why: ['Check and change happen in one step.', 'যাচাই ও বদল এক ধাপেই হয়।'] }] },
        { id: 'indexes', title: ['Indexes: find it without reading everything', 'Index: সব না পড়েই খুঁজে পাওয়া'], min: 20,
            idea: [['Without an index the database reads every row. An index is like the list at the back of a book: sorted, with page numbers. It makes finding fast. Each index also costs space and makes every write a little slower.', 'Index না থাকলে ডেটাবেস প্রতিটি row পড়ে। Index যেন বইয়ের শেষের সূচি: সাজানো, সঙ্গে পাতার নম্বর। এতে খোঁজা দ্রুত হয়। তবে প্রতিটি index জায়গা নেয়, আর লেখার কাজ একটু ধীর করে।'],
                ['Index the columns you filter, join and sort by. In an index on (customer_id, created_at) the order matters: it helps when you search by customer, but not by date alone. EXPLAIN shows what the database really does.', 'যে কলামে ফিল্টার, join ও sort করেন, সেখানে index দিন। (customer_id, created_at) index-এ ক্রম জরুরি: ক্রেতা দিয়ে খুঁজলে কাজে লাগে, শুধু তারিখ দিয়ে সাধারণত লাগে না। ডেটাবেস আসলে কী করছে, EXPLAIN তা দেখায়।']],
            example: { code: `EXPLAIN SELECT * FROM orders WHERE customer_id = 42;
-- Seq Scan on orders        reads all rows

CREATE INDEX orders_customer ON orders (customer_id, created_at);
-- Index Scan using orders_customer`, note: ['On a small table the database may still read everything, and that is right.', 'টেবিল ছোট হলে ডেটাবেস তবু সব পড়তে পারে। সেটিই ঠিক।'] },
            mistakes: [['WHERE lower(email) = ... with a plain index on email. It cannot be used.', 'ইমেইলে সাধারণ index রেখে WHERE lower(email) = ... লেখা। তখন index কাজে লাগে না।'], ['An index on every column, just in case.', '“যদি লাগে” ভেবে প্রতিটি কলামে index দেওয়া।']],
            task: ['Put 100,000 made-up rows in a table. Time one search before and after an index, and read EXPLAIN both times.', 'একটি টেবিলে বানানো ১,০০,০০০ row দিন। Index-এর আগে ও পরে একই খোঁজার সময় মাপুন, দুবারই EXPLAIN পড়ুন।'], link: 'luke',
            quiz: [{ q: ['The price of an index is', 'Index-এর খরচ কী?'], right: ['slower writes and more space', 'লেখা ধীর হয়, জায়গা লাগে'], wrong: [['slower reads', 'পড়া ধীর হয়'], ['lost rows', 'Row হারায়']], why: ['Every write must also update the index.', 'প্রতিবার লেখার সময় index-ও বদলাতে হয়।'] },
                { q: ['Index on (customer_id, created_at). Which search does it help most?', '(customer_id, created_at) index কোন খোঁজে বেশি কাজে লাগে?'], right: 'WHERE customer_id = 42 ORDER BY created_at', wrong: ["WHERE created_at > '2026-01-01'", 'WHERE total > 500'], why: ['The search uses the first column of the index.', 'এই খোঁজ index-এর প্রথম কলাম দিয়ে শুরু।'] }] },
        { id: 'constraints-n1', title: ['Rules in the database, and the N+1 trap', 'ডেটাবেসের নিয়ম, আর N+1 ফাঁদ'], min: 25,
            idea: [['Code has bugs and people run scripts by hand. So put the last rules in the database: NOT NULL, UNIQUE, CHECK and foreign keys. If two people register the same email in the same second, only UNIQUE can stop it for sure.', 'কোডে বাগ থাকে, মানুষ হাতেও স্ক্রিপ্ট চালায়। তাই শেষ নিয়মগুলো ডেটাবেসে দিন: NOT NULL, UNIQUE, CHECK ও foreign key। একই সেকেন্ডে দুজন একই ইমেইল দিয়ে নাম লেখালে নিশ্চিতভাবে থামাতে পারে শুধু UNIQUE।'],
                ['An ORM turns rows into objects and saves typing. It also hides queries. Load 50 orders and then ask each one for its customer, and you have sent 51 queries. That is N+1. Ask for the customers together, with a join or an include.', 'ORM row-কে object বানায়, টাইপ কমায়। তবে query লুকিয়েও রাখে। ৫০টি অর্ডার এনে প্রতিটির ক্রেতাকে আলাদা চাইলে মোট ৫১টি query যায়। এটিই N+1। ক্রেতাদের একসঙ্গে আনুন, join বা include দিয়ে।']],
            example: { code: `orders = SELECT * FROM orders LIMIT 50           1 query
for each order:
  SELECT * FROM customers WHERE id = ?          50 queries

better:
SELECT o.id, o.total, c.name
FROM orders o JOIN customers c ON c.id = o.customer_id
LIMIT 50                                         1 query`, note: ['At 5 ms each, 51 queries cost about 255 ms and one query about 5.', 'প্রতিটি ৫ ms হলে ৫১টিতে প্রায় ২৫৫ ms, একটিতে প্রায় ৫।'] },
            mistakes: [['Checking "is this email free?" only in code.', '“এই ইমেইল কি খালি?” শুধু কোডে দেখা।'], ['Never looking at the SQL your ORM sends.', 'ORM কী SQL পাঠায়, কখনো না দেখা।']],
            task: ['Turn on query logging in a project. Open one list page and count the queries. Bring the number under five.', 'একটি প্রজেক্টে query log চালু করুন। একটি তালিকার পাতা খুলে query গুনুন। সংখ্যাটি পাঁচের নিচে আনুন।'], link: 'luke',
            quiz: [{ q: ['A page with 20 posts sends 21 queries. What is this called?', '২০টি post-এর পাতা ২১টি query পাঠায়। একে কী বলে?'], right: 'N+1', wrong: ['Deadlock', 'Index scan'], why: ['One for the list and one for each row.', 'তালিকার জন্য একটি, প্রতি row-র জন্য একটি।'] },
                { q: ['What stops two equal emails for sure?', 'একই ইমেইল দুবার ঢোকা নিশ্চিতভাবে থামায় কোনটি?'], right: 'UNIQUE', wrong: [['An if in the code', 'কোডের একটি if'], ['A message on the form', 'ফর্মের একটি বার্তা']], why: ['Two requests can pass the if at the same time.', 'দুটি রিকোয়েস্ট একসঙ্গে if পার হয়ে যেতে পারে।'] }] }
    ],
    validation: [
        { id: 'allow-list', title: ['Accept what you know, refuse the rest', 'যা চেনেন তা নিন, বাকি ফেরান'], min: 20,
            idea: [['Everything from outside can be wrong or hostile: body, query, headers, files. Say exactly what is allowed: which fields, which type, which length, which range. This is an allow list. A list of bad things is never complete.', 'বাইরে থেকে আসা সবকিছু ভুল বা ক্ষতিকর হতে পারে: body, query, headers, ফাইল। ঠিক কী কী চলবে তা বলে দিন: কোন ঘর, কোন টাইপ, কত লম্বা, কোন সীমা। এটিই allow list। খারাপ জিনিসের তালিকা কখনো শেষ হয় না।'],
                ['Copy only the fields you expect. If you save the whole body, someone can add "role": "admin" and become an admin. This is called mass assignment. A schema library such as Zod or Pydantic makes the rules short.', 'শুধু যে ঘরগুলো দরকার সেগুলোই নিন। পুরো body সেভ করলে কেউ "role": "admin" যোগ করে অ্যাডমিন হয়ে যেতে পারে। একে mass assignment বলে। Zod বা Pydantic-এর মতো লাইব্রেরিতে নিয়ম ছোট করে লেখা যায়।']],
            example: { code: `const NewUser = z.object({
  name: z.string().trim().min(1).max(80),
  age:  z.number().int().min(13).max(120)
});

const result = NewUser.safeParse(req.body);
if (!result.success) return res.status(422).json(...);
save(result.data);      // role is not in here`, note: ['By default z.object drops unknown fields, so role never reaches the database.', 'z.object এমনিতেই অচেনা ঘর বাদ দেয়, তাই role database পর্যন্ত যায় না।'] },
            mistakes: [['save(req.body).', 'সরাসরি save(req.body) লেখা।'], ['Believing the checks of the form in the browser.', 'ব্রাউজারের ফর্মের যাচাইয়ে ভরসা করা।']],
            task: ['Write the rules for your donor form: phone, blood group, last donation date. Then try to break them with ten strange inputs.', 'রক্তদাতার ফর্মের নিয়ম লিখুন: ফোন, রক্তের গ্রুপ, শেষ রক্তদানের তারিখ। তারপর দশটি অদ্ভুত ইনপুট দিয়ে ভাঙার চেষ্টা করুন।'], link: 'owaspapi',
            quiz: [{ q: ['Which rule is an allow list?', 'কোনটি allow list?'], right: ['Size must be S, M or L', 'মাপ হবে S, M বা L'], wrong: [['Size must not be "drop table"', 'মাপ “drop table” হবে না'], ['Size must not be empty', 'মাপ খালি হবে না']], why: ['It names what is allowed.', 'এটি বলে দেয় কী কী চলবে।'] },
                { q: ['A body has an extra field "isAdmin": true. What do you do?', 'Body-তে বাড়তি "isAdmin": true আছে। কী করবেন?'], right: ['Drop it or refuse the request', 'বাদ দেব বা রিকোয়েস্ট ফেরাব'], wrong: [['Save it', 'সেভ করব'], ['Trust it if the user is logged in', 'লগইন থাকলে মেনে নেব']], why: ['Only the server decides who is an admin.', 'কে অ্যাডমিন, তা শুধু সার্ভার ঠিক করে।'] }] },
        { id: 'helpful-errors', title: ['400 or 422, and errors that help', '400 না 422, আর কাজের এরর'], min: 15,
            idea: [['400 fits a request the server cannot read, such as broken JSON. 422 fits a request that can be read but breaks your rules, such as age 7. Many good APIs use 400 for both. Choose one way and keep it everywhere.', 'সার্ভার পড়তেই না পারলে 400, যেমন ভাঙা JSON। পড়া গেলেও নিয়ম না মানলে 422, যেমন বয়স ৭। অনেক ভালো API দুটোতেই 400 দেয়। একটি নিয়ম বেছে সব জায়গায় সেটিই রাখুন।'],
                ['Report all problems at once, each with its field, so the form can show them in the right place. Use one shape for every error in the API. Do not say "email not found" at login, because it tells a stranger who has an account.', 'সব সমস্যা একবারে জানান, প্রতিটির সঙ্গে ঘরের নাম দিন। তাহলে ফর্ম ঠিক জায়গায় দেখাতে পারে। পুরো API-তে এররের গঠন একই রাখুন। লগইনে “এই ইমেইল নেই” বলবেন না। এতে অচেনা কেউ জেনে যায় কার অ্যাকাউন্ট আছে।']],
            example: { code: `422 Unprocessable Content
{
  "error": "Some fields need a change",
  "fields": {
    "phone": "Use 11 digits, for example 01700000000",
    "age":   "You must be at least 13"
  }
}`, note: ['Two problems, one answer. The person fixes both and sends once.', 'দুটি সমস্যা, উত্তর একটি। মানুষ দুটিই ঠিক করে একবারেই পাঠাতে পারেন।'] },
            mistakes: [['Stopping at the first problem, so people send the form five times.', 'প্রথম ভুলেই থেমে যাওয়া। তখন মানুষকে পাঁচবার ফর্ম পাঠাতে হয়।'], ['Sending database errors to the client.', 'ডেটাবেসের এরর সরাসরি client-কে পাঠানো।']],
            task: ['Collect five error messages from apps on your phone. Rewrite each: which field, what is wrong, how to fix it.', 'ফোনের অ্যাপ থেকে পাঁচটি এরর বার্তা জোগাড় করুন। প্রতিটি আবার লিখুন: কোন ঘর, কী ভুল, কীভাবে ঠিক হবে।'], link: 'fastapi',
            quiz: [{ q: ['The body is {"age": . What fits best?', 'Body হলো {"age": । কোনটি সবচেয়ে মানায়?'], right: '400', wrong: ['201', '500'], why: ['The JSON is broken and cannot be read.', 'JSON ভাঙা, পড়াই যায় না।'] },
                { q: ['A login fails. The best message is', 'লগইন হলো না। ভালো বার্তা কোনটি?'], right: ['Email or password is wrong', 'ইমেইল বা পাসওয়ার্ড ভুল'], wrong: [['This email does not exist', 'এই ইমেইল নেই'], ['Password is wrong for this account', 'এই অ্যাকাউন্টের পাসওয়ার্ড ভুল']], why: ['It does not reveal who has an account.', 'কার অ্যাকাউন্ট আছে, তা জানা যায় না।'] }] },
        { id: 'sql-injection', title: ['Prepared statements: data is never code', 'Prepared statement: ডেটা কখনো কোড নয়'], min: 20,
            idea: [['If you glue user text into SQL, a quote mark can end your text and start a new command. This is SQL injection. It has emptied real databases for more than twenty years.', 'কারও দেওয়া লেখা SQL-এর সঙ্গে জুড়ে দিলে একটি quote চিহ্নই আপনার লেখা শেষ করে নতুন কমান্ড শুরু করতে পারে। একে SQL injection বলে। বিশ বছরের বেশি সময় ধরে এতে সত্যিকারের ডেটাবেস ফাঁস হচ্ছে।'],
                ['A prepared statement sends the SQL with empty places first and the values separately. A value can never become a command. Table and column names cannot be sent this way, so choose them from a fixed list.', 'Prepared statement আগে ফাঁকা জায়গাসহ SQL পাঠায়, মান পাঠায় আলাদা করে। তাই মান কখনো কমান্ড হতে পারে না। টেবিল বা কলামের নাম এভাবে পাঠানো যায় না। সেগুলো নিজের বাঁধা তালিকা থেকে নিন।']],
            example: { code: `// Dangerous
db.query("SELECT * FROM users WHERE name = '" + name + "'");
// name = ' OR '1'='1   returns every user

// Safe
db.query('SELECT * FROM users WHERE name = $1', [name]);

const sort = { price: 'price', new: 'created_at' }[req.query.sort] ?? 'id';`, note: ['In the last line the user picks a key, and you own the column name.', 'শেষ লাইনে মানুষ শুধু একটি key বেছে নেয়। কলামের নাম থাকে আপনার হাতে।'] },
            mistakes: [['Removing quote marks by hand and feeling safe.', 'নিজে quote চিহ্ন মুছে নিজেকে নিরাপদ ভাবা।'], ['Trusting an ORM and then writing raw SQL with a template string.', 'ORM আছে ভেবে নিশ্চিন্ত হয়ে template string দিয়ে raw SQL লেখা।']],
            task: ['Search your projects for SQL with + or ${ in it. Rewrite each one with placeholders.', 'আপনার প্রজেক্টে + বা ${ দেওয়া SQL খুঁজুন। প্রতিটি placeholder দিয়ে আবার লিখুন।'], link: 'psapi',
            quiz: [{ q: ['Which line is safe?', 'কোন লাইনটি নিরাপদ?'], right: "query('... WHERE id = $1', [id])", wrong: ["query('... WHERE id = ' + id)", 'query(`... WHERE id = ${id}`)'], why: ['The value travels apart from the SQL.', 'মানটি SQL থেকে আলাদা যায়।'] },
                { q: ['The user chooses the sort column. What do you do?', 'মানুষ কোন কলামে সাজাবেন তা বেছে নেন। কী করবেন?'], right: ['Pick the name from your own fixed list', 'নিজের বাঁধা তালিকা থেকে নাম নেব'], wrong: [['Put the text into ORDER BY', 'লেখাটি ORDER BY-তে বসাব'], ['Send it as $1', '$1 হিসেবে পাঠাব']], why: ['Names cannot be placeholders.', 'নাম placeholder হতে পারে না।'] }] }
    ],
    auth: [
        { id: 'who-may', title: ['Who are you, and may you do this?', 'আপনি কে, আর এটি কি আপনার করার কথা?'], min: 15,
            idea: [['Two questions, two checks. Authentication: who are you? Authorisation: may you do this? 401 answers the first: please log in. 403 answers the second: I know you, but no.', 'দুটি প্রশ্ন, দুটি যাচাই। Authentication: আপনি কে? Authorization: আপনার কি এটি করার অনুমতি আছে? 401 প্রথমটির উত্তর: আগে লগইন করুন। 403 দ্বিতীয়টির: আপনাকে চিনি, তবে এটি পারবেন না।'],
                ['Give rights to roles, such as student, teacher, admin, and roles to people. Start with no rights and add what is needed. Sometimes 404 is better than 403, when even the existence of a thing is private.', 'অনুমতি দিন role-কে, যেমন student, teacher, অ্যাডমিন, আর মানুষকে দিন role। শুরু হবে কোনো অনুমতি ছাড়া, পরে দরকারমতো যোগ করুন। জিনিসটি যে আছে, সেটিও গোপন হলে 403-এর চেয়ে 404 ভালো।']],
            example: { code: `const rights = {
  student: ['result:read-own'],
  teacher: ['result:read', 'result:write']
};
function need(right) {
  return (req, res, next) => {
    if (!req.user) return res.sendStatus(401);
    if (!rights[req.user.role]?.includes(right)) return res.sendStatus(403);
    next();
  };
}
app.put('/results/:id', need('result:write'), saveResult);`, note: ['An unknown role has no rights at all. That is the safe default.', 'অচেনা role-এর কোনো অনুমতিই নেই। এটিই নিরাপদ শুরু।'] },
            mistakes: [['Hiding a button and leaving the API open.', 'শুধু বোতাম লুকানো, API খোলা রাখা।'], ['Reading the role from the request body.', 'রিকোয়েস্টের body থেকে role পড়া।']],
            task: ['Make a table for your college site: roles on top, actions on the side. Fill in yes or no. Which boxes were hard to decide?', 'কলেজের সাইটের জন্য একটি ছক বানান: ওপরে role, পাশে কাজ। হ্যাঁ বা না লিখুন। কোন ঘরে সিদ্ধান্ত কঠিন ছিল?'], link: 'owaspapi',
            quiz: [{ q: ['A logged-in student tries to change marks. Answer?', 'লগইন করা ছাত্র নম্বর বদলাতে চাইল। উত্তর?'], right: '403', wrong: ['401', '200'], why: ['We know who it is, but it is not allowed.', 'কে তা জানি, কিন্তু অনুমতি নেই।'] },
                { q: ['No login at all. Answer?', 'লগইনই নেই। উত্তর?'], right: '401', wrong: ['403', '500'], why: ['First we need to know who it is.', 'আগে জানতে হবে কে।'] }] },
        { id: 'password-hashing', title: ['Store passwords so that nobody can read them', 'পাসওয়ার্ড এমনভাবে রাখুন যেন কেউ পড়তে না পারে'], min: 20,
            idea: [['Never store the password itself. Store a hash: a one-way result. At login you hash again and compare. A normal hash such as SHA-256 is too fast, so an attacker can try billions. Use one that is slow on purpose: Argon2id, scrypt or bcrypt.', 'আসল পাসওয়ার্ড কখনো রাখবেন না। রাখুন hash, যা থেকে পেছনে ফেরা যায় না। লগইনের সময় আবার hash করে মেলান। SHA-256-এর মতো সাধারণ hash খুব দ্রুত, তাই হামলাকারী কোটি কোটি চেষ্টা করতে পারে। ইচ্ছা করে ধীর করা hash নিন: Argon2id, scrypt বা bcrypt।'],
                ['A salt is a random value for each person, so equal passwords get different hashes. The libraries add it for you. OWASP suggests Argon2id with at least 19 MiB of memory, 2 rounds and 1 thread as a starting point.', 'Salt হলো প্রত্যেকের জন্য আলাদা এলোমেলো মান। তাই একই পাসওয়ার্ডের hash-ও আলাদা হয়। লাইব্রেরি নিজেই এটি যোগ করে। OWASP শুরুর জন্য Argon2id-তে অন্তত ১৯ MiB memory, ২ বার আর ১ thread বলে।']],
            example: { code: `import argon2 from 'argon2';

const hash = await argon2.hash(password, { type: argon2.argon2id });
// $argon2id$v=19$m=65536,t=3,p=4$...   settings and salt are inside

const ok = await argon2.verify(hash, typed);`, note: ['The text keeps its own settings, so you can make them stronger later.', 'Hash-এর ভেতরেই সেটিং লেখা থাকে, তাই পরে আরও শক্ত করা যায়।'] },
            mistakes: [['Encrypting passwords. Whoever has the key can read all of them.', 'Password encrypt করে রাখা। Key যার কাছে, সে সব পড়তে পারে।'], ['Writing passwords to a log by accident.', 'ভুল করে লগে পাসওয়ার্ড লিখে ফেলা।']],
            task: ['Hash the same password twice with Argon2id. Why are the two texts different, and why does verify still work?', 'একই পাসওয়ার্ড দুবার Argon2id দিয়ে hash করুন। দুটি লেখা আলাদা কেন, আর verify তবু কাজ করে কেন?'], link: 'psauth',
            quiz: [{ q: ['Why not SHA-256 for passwords?', 'পাসওয়ার্ডের জন্য SHA-256 নয় কেন?'], right: ['It is too fast, so guessing is cheap', 'খুব দ্রুত, তাই আন্দাজ করা সহজ'], wrong: [['It is secret', 'এটি গোপন'], ['It is too slow', 'এটি খুব ধীর']], why: ['A slow hash makes every guess expensive.', 'ধীর hash-এ প্রতিটি আন্দাজের খরচ বাড়ে।'] },
                { q: ['What does the salt do?', 'Salt কী করে?'], right: ['Equal passwords get different hashes', 'একই পাসওয়ার্ডের hash আলাদা হয়'], wrong: [['It makes login faster', 'লগইন দ্রুত করে'], ['It hides the user name', 'নাম লুকায়']], why: ['One prepared list no longer fits everyone.', 'আগে বানানো একটি তালিকা দিয়ে সবারটা আর মেলে না।'] }] },
        { id: 'sessions-tokens', title: ['Staying logged in: sessions and tokens', 'লগইন ধরে রাখা: session ও টোকেন'], min: 25,
            idea: [['With a session, the server keeps the data and the browser holds only a random id in a cookie. Logging out deletes it at once. With a signed token, a JWT, the data is in the token itself, and the server only checks the signature.', 'Session-এ তথ্য থাকে সার্ভারে, ব্রাউজারের cookie-তে থাকে শুধু একটি এলোমেলো id। Logout করলেই মুছে যায়। Signed token বা JWT-তে তথ্য টোকেনের ভেতরেই থাকে, সার্ভার শুধু signature মেলায়।'],
                ['A JWT is signed, not hidden: anyone can read it. And it stays valid until it ends, even after logout. So keep it short, about 15 minutes. For a normal website, a session cookie is usually the simpler and safer choice.', 'JWT-তে signature থাকে, কিন্তু লেখা গোপন নয়, যে কেউ পড়তে পারে। Logout করলেও মেয়াদ শেষ না হওয়া পর্যন্ত চলে। তাই মেয়াদ ছোট রাখুন, ১৫ মিনিটের মতো। সাধারণ ওয়েবসাইটে session cookie-ই সাধারণত সহজ ও নিরাপদ।']],
            example: { code: `Set-Cookie: sid=9f2c...; HttpOnly; Secure; SameSite=Lax; Path=/

JWT: header.payload.signature
payload = {"sub": 7, "role": "student", "exp": 1798329600}
change one letter and the signature no longer fits`, note: ['HttpOnly means that JavaScript in the page cannot read the cookie.', 'HttpOnly মানে পাতার JavaScript cookie-টি পড়তে পারে না।'] },
            mistakes: [['Putting a password or a national id in a JWT.', 'JWT-তে পাসওয়ার্ড বা NID রাখা।'], ['Reading the payload without checking the signature.', 'Signature না দেখে payload বিশ্বাস করা।']],
            task: ['Log in to a site you own or a practice site. Find the cookie in DevTools. Which of HttpOnly, Secure and SameSite does it have?', 'নিজের সাইটে বা অনুশীলনের সাইটে লগইন করুন। DevTools-এ cookie খুঁজুন। HttpOnly, Secure আর SameSite-এর কোনগুলো আছে?'], link: 'psauth',
            quiz: [{ q: ['Can a stranger read the payload of a JWT they find?', 'কেউ একটি JWT পেলে ভেতরের তথ্য পড়তে পারে?'], right: ['Yes, it is only signed', 'হ্যাঁ, এতে শুধু signature আছে'], wrong: [['No, it is encrypted', 'না, এটি encrypt করা'], ['Only the server can', 'শুধু সার্ভার পারে']], why: ['Signing stops changes, not reading.', 'Signature বদলানো ঠেকায়, পড়া নয়।'] },
                { q: ['You must be able to log someone out at once. Simplest?', 'কাউকে সঙ্গে সঙ্গে logout করাতে হবে। সহজ উপায়?'], right: ['A server session', 'সার্ভারের session'], wrong: [['A JWT valid for 30 days', '৩০ দিনের JWT'], ['A token in the address', 'ঠিকানায় টোকেন']], why: ['Delete the session and it is over.', 'Session মুছলেই শেষ।'] }] },
        { id: 'check-owner', title: ['Check the owner every time', 'প্রতিবার দেখুন জিনিসটি কার'], min: 20,
            idea: [['Mina opens /orders/41, her own order. She changes the address to /orders/42 and sees the order of Rahim. The login was fine. Nobody asked whose order it is. This is the number one risk in the OWASP API list of 2023.', 'Mina খুললেন /orders/41, তাঁর নিজের অর্ডার। ঠিকানায় 42 লিখতেই Rahim-এর অর্ডার দেখা গেল। লগইন ঠিকই ছিল। কিন্তু অর্ডারটি কার, কেউ দেখেনি। ২০২৩ সালের OWASP API তালিকায় এটিই এক নম্বর ঝুঁকি।'],
                ['Put the owner into the query itself: WHERE id = 42 AND customer_id = me. Then a foreign order looks as if it did not exist. Random ids make guessing harder, but they do not replace the check.', 'মালিকের শর্তটি query-তেই দিন: WHERE id = 42 AND customer_id = me। তাহলে অন্যের অর্ডার খুঁজলে মনে হবে সেটি নেই। এলোমেলো id দিলে আন্দাজ কঠিন হয়, তবে যাচাই বাদ দেওয়া যায় না।']],
            example: { code: `app.get('/orders/:id', login, async (req, res) => {
  const order = await db.one(
    'SELECT * FROM orders WHERE id = $1 AND customer_id = $2',
    [req.params.id, req.user.id]);        // from the session, not the URL
  if (!order) return res.sendStatus(404);
  res.json(order);
});`, note: ['req.user.id comes from the login. The user cannot choose it.', 'req.user.id আসে লগইন থেকে। মানুষ নিজে এটি বেছে নিতে পারেন না।'] },
            mistakes: [['Checking the owner when reading, but not when changing or deleting.', 'পড়ার সময় মালিক দেখা, কিন্তু বদলানো বা মোছার সময় না দেখা।'], ['Trusting a user id from the body.', 'Body-তে আসা user id বিশ্বাস করা।']],
            task: ['Make two test users in your project. Log in as one and try to read, change and delete the things of the other. Write a test for each.', 'আপনার প্রজেক্টে দুজন পরীক্ষার ইউজার বানান। একজন হয়ে অন্যজনের জিনিস পড়া, বদলানো ও মোছার চেষ্টা করুন। প্রতিটির টেস্ট লিখুন।'], link: 'owaspapi',
            quiz: [{ q: ['Where does the id of the current user come from?', 'এখনকার ইউজারের id কোথা থেকে নেবেন?'], right: ['From the checked session', 'যাচাই করা session থেকে'], wrong: [['From the body', 'Body থেকে'], ['From the address', 'ঠিকানা থেকে']], why: ['Everything else can be changed by the client.', 'বাকি সব client বদলাতে পারে।'] },
                { q: ['You use long random ids. Do you still need the owner check?', 'লম্বা এলোমেলো id ব্যবহার করছেন। মালিক দেখা কি তবু লাগবে?'], right: ['Yes', 'হ্যাঁ'], wrong: [['No', 'না'], ['Only for admins', 'শুধু অ্যাডমিনের জন্য']], why: ['Ids leak through links, logs and screenshots.', 'লিংক, লগ আর screenshot থেকে id ফাঁস হয়।'] }] }
    ],
    'speed-limits': [
        { id: 'pagination', title: ['Send a page, not the whole table', 'পুরো টেবিল নয়, এক পাতা পাঠান'], min: 20,
            idea: [['A list without a limit works with 20 rows and falls over with 200,000. Always set a page size and a maximum. The client may ask for fewer, never for more.', 'সীমা ছাড়া তালিকা ২০ row-তে চলে, ২,০০,০০০-এ ভেঙে পড়ে। সবসময় পাতার মাপ ও সর্বোচ্চ সীমা দিন। Client কম চাইতে পারে, বেশি নয়।'],
                ['OFFSET 100000 still reads and throws away 100,000 rows. A cursor is faster: give me the 20 rows after id 5012. It also does not skip or repeat rows when new ones arrive. Its price: you cannot jump to page 57.', 'OFFSET 100000 দিলেও আগের ১,০০,০০০ row পড়ে ফেলে দিতে হয়। Cursor দ্রুত: ৫০১২ নম্বর id-র পরের ২০টি দাও। নতুন row এলেও কোনোটি বাদ যায় না, দুবারও আসে না। তবে সোজা ৫৭ নম্বর পাতায় যাওয়া যায় না।']],
            example: { code: `GET /posts?limit=20&before=5012

SELECT id, title FROM posts
WHERE id < 5012
ORDER BY id DESC
LIMIT 21;            -- one extra: is there a next page?

{"items": [...20], "next": 4990}`, note: ['Row 21 is not sent. It only tells you that more exists.', '২১ নম্বর row পাঠানো হয় না। আরও আছে কি না, শুধু সেটি বোঝা যায়।'] },
            mistakes: [['limit=1000000 is accepted.', 'limit=1000000 মেনে নেওয়া।'], ['No ORDER BY. Then pages can overlap.', 'ORDER BY না দেওয়া। তখন এক পাতার জিনিস আরেক পাতায় আসতে পারে।']],
            task: ['Add 100,000 rows and time OFFSET 0, OFFSET 90000 and a cursor. Write the three numbers down.', '১,০০,০০০ row দিয়ে OFFSET 0, OFFSET 90000 আর cursor-এর সময় মাপুন। তিনটি সংখ্যা লিখে রাখুন।'], link: 'luke',
            quiz: [{ q: ['Why is a large OFFSET slow?', 'বড় OFFSET ধীর কেন?'], right: ['The skipped rows are still read', 'বাদ দেওয়া row-ও পড়তে হয়'], wrong: [['The answer is larger', 'উত্তর বড় হয়'], ['OFFSET locks the table', 'OFFSET table আটকে দেয়']], why: ['The database must walk past them.', 'ডেটাবেসকে সেগুলো পার হয়ে যেতে হয়।'] },
                { q: ['An endless feed with new posts all the time. Best choice?', 'সারাক্ষণ নতুন post আসে, এমন feed। ভালো উপায়?'], right: 'Cursor', wrong: ['OFFSET', ['Send all', 'সব পাঠানো']], why: ['New posts do not move the pages.', 'নতুন post এলেও পাতা সরে যায় না।'] }] },
        { id: 'caching', title: ['Cache: remember the answer for a while', 'Cache: উত্তরটি কিছুক্ষণ মনে রাখা'], min: 25,
            idea: [['If a thousand people ask the same question in a minute, work once and keep the answer in fast memory, such as Redis. Look in the cache first. If it is not there, ask the database and save the answer with an end time.', 'এক মিনিটে হাজার মানুষ একই জিনিস চাইলে কাজ একবার করুন, উত্তর Redis-এর মতো দ্রুত মেমোরিতে রাখুন। আগে cache দেখুন। না পেলে ডেটাবেস থেকে এনে মেয়াদসহ রেখে দিন।'],
                ['The hard part is old data. Ask: how long may this be wrong? A list of districts can wait a day, a bank balance not a second. When data changes, delete the key. And never share one key for private data.', 'কঠিন অংশ হলো পুরোনো তথ্য। ভাবুন: কতক্ষণ ভুল থাকলে চলবে? জেলার তালিকা এক দিন চলতে পারে, bank-এর টাকা এক সেকেন্ডও নয়। তথ্য বদলালে key মুছে দিন। একজনের গোপন তথ্য সবার key-তে রাখবেন না।']],
            example: { code: `async function popularBooks() {
  const saved = await redis.get('books:popular');
  if (saved) return JSON.parse(saved);
  const books = await db.many(SLOW_QUERY);              // 400 ms
  await redis.set('books:popular', JSON.stringify(books), { EX: 60 });
  return books;
}`, note: ['At most about one slow query a minute, unless many requests miss at the same moment.', 'মিনিটে মোটামুটি একবারই ধীর query চলে। তবে মেয়াদ শেষের মুহূর্তে একসঙ্গে অনেকে এলে বেশি হতে পারে।'] },
            mistakes: [['Adding a cache before looking for a missing index.', 'Index আছে কি না না দেখেই cache বসানো।'], ['A key such as "profile" without the user id.', 'User id ছাড়া শুধু "profile" নামে key রাখা।']],
            task: ['List five pages of an online shop. For each one, write how old the data may be and which action must clear the cache.', 'অনলাইন দোকানের পাঁচটি পাতা লিখুন। প্রতিটির তথ্য কত পুরোনো হলে চলে, আর কোন কাজে cache মুছতে হবে?'], link: 'redis',
            quiz: [{ q: ['The price changed. What must you do with the cache?', 'দাম বদলেছে। Cache-এর কী করবেন?'], right: ['Delete or renew the key', 'Key মুছব বা নতুন করব'], wrong: [['Nothing at all', 'কিছুই না'], ['Restart the database', 'ডেটাবেস আবার চালু করব']], why: ['Otherwise people see the old price until it ends.', 'না হলে মেয়াদ শেষ না হওয়া পর্যন্ত পুরোনো দাম দেখা যাবে।'] },
                { q: ['Which data fits a one hour cache?', 'এক ঘণ্টার cache কোথায় মানায়?'], right: ['The list of districts', 'জেলার তালিকা'], wrong: [['The balance of an account', 'অ্যাকাউন্টের টাকা'], ['Free seats in a sale', 'বিক্রির সময় খালি সিট']], why: ['It almost never changes.', 'এটি প্রায় বদলায়ই না।'] }] },
        { id: 'rate-limits', title: ['Rate limits: enough for people, not for robots', 'Rate limit: মানুষের জন্য যথেষ্ট, bot-এর জন্য নয়'], min: 20,
            idea: [['One script can send a thousand logins a second. A rate limit counts requests for each user or address and answers 429 when there are too many. Retry-After says how long to wait.', 'একটি স্ক্রিপ্ট সেকেন্ডে হাজার বার লগইন চেষ্টা করতে পারে। Rate limit প্রতিটি ইউজার বা ঠিকানার রিকোয়েস্ট গোনে, বেশি হলে 429 দেয়। কতক্ষণ পরে আবার চেষ্টা করা যাবে, Retry-After তা বলে।'],
                ['A token bucket is a good model: 10 coins, one new coin each second, each request costs one. Short bursts are fine, long floods are not. Be strict for login and SMS, which cost money or trust, and generous for reading.', 'Token bucket সহজে ভাবা যায়: ১০টি কয়েন, প্রতি সেকেন্ডে একটি নতুন, প্রতি রিকোয়েস্টে একটি খরচ। হঠাৎ কয়েকটি একসঙ্গে চলে, টানা অনেক চলে না। লগইন ও SMS-এ কড়া হোন, পড়ার কাজে ছাড় দিন।']],
            example: { code: `HTTP/1.1 429 Too Many Requests
Retry-After: 30

{"error": "Too many tries. Wait 30 seconds."}

/login     5 a minute for each account, 20 for each address
/sms-code  3 an hour for each phone number
/books     100 a minute`, note: ['Counting by account and by address stops two different kinds of attack.', 'অ্যাকাউন্ট আর ঠিকানা, দুইভাবে গুনলে দুই ধরনের হামলা ঠেকানো যায়।'] },
            mistakes: [['Counting only by IP address. In a university, thousands share one.', 'শুধু IP দিয়ে গোনা। বিশ্ববিদ্যালয়ে হাজার জনের IP এক হতে পারে।'], ['Counting in the memory of each server. Three servers then allow three times as much.', 'প্রতিটি সার্ভারের নিজের মেমোরিতে গোনা। তিনটি সার্ভার থাকলে তিন গুণ ছাড় হয়ে যায়।']],
            task: ['Write a token bucket in 15 lines: take(key) returns true or false. Test it with a fake clock.', '১৫ লাইনে token bucket লিখুন: take(key) true বা false দেবে। নকল ঘড়ি দিয়ে পরীক্ষা করুন।'], link: 'redis',
            quiz: [{ q: ['Which code says "too many requests"?', '“অনেক বেশি request” বোঝায় কোন কোড?'], right: '429', wrong: ['404', '503'], why: ['It is meant for rate limits.', 'এটি rate limit-এর জন্যই।'] },
                { q: ['10 coins, one new per second, all used. How many requests fit in the next 5 seconds?', '১০টি কয়েন শেষ, সেকেন্ডে একটি আসে। পরের ৫ সেকেন্ডে কয়টি রিকোয়েস্ট যাবে?'], right: '5', wrong: ['10', '50'], why: ['Five new coins arrive.', 'নতুন পাঁচটি কয়েন আসে।'] }] }
    ],
    'test-deploy': [
        { id: 'api-tests', title: ['Test the API from outside', 'বাইরে থেকে API পরীক্ষা'], min: 25,
            idea: [['The most useful backend test sends a real request to your app and looks at the status, the body and the database. Use a real test database, because a fake one agrees with everything you believe.', 'Backend-এর সবচেয়ে কাজের টেস্ট আপনার অ্যাপে সত্যিকারের রিকোয়েস্ট পাঠায়, তারপর status, body ও ডেটাবেস দেখে। আসল পরীক্ষার ডেটাবেস নিন। নকল ডেটাবেস আপনার সব ভুল ধারণাতেও সায় দেয়।'],
                ['For each route test four things: it works, wrong input, no login, and the thing of someone else. Each test makes its own data, so the order does not matter.', 'প্রতিটি route-এ চারটি জিনিস দেখুন: ঠিকমতো চলা, ভুল ইনপুট, লগইন নেই, আর অন্যের জিনিস। প্রতিটি টেস্ট নিজের ডেটা নিজে বানাবে। তাহলে ক্রম বদলালেও সমস্যা নেই।']],
            example: { code: `test('a user cannot read the order of someone else', async () => {
  const mina = await makeUser(), rahim = await makeUser();
  const order = await makeOrder({ customer: rahim });

  const res = await request(app)
    .get('/orders/' + order.id)
    .set('Cookie', await loginCookie(mina));

  expect(res.status).toBe(404);
});`, note: ['This one test guards against the most common API hole.', 'এই একটি টেস্টই API-র সবচেয়ে পরিচিত ফাঁকটি পাহারা দেয়।'] },
            mistakes: [['Tests that need data from the test before.', 'আগের টেস্টের ডেটা ছাড়া চলে না, এমন টেস্ট।'], ['Only testing that it answers 200.', 'শুধু 200 আসে কি না দেখা।']],
            task: ['Pick one route of your project and write the four tests. Then break the code on purpose. Does a test turn red?', 'আপনার একটি route বেছে চারটি টেস্ট লিখুন। তারপর ইচ্ছা করে কোড ভাঙুন। কোনো টেস্ট কি লাল হয়?'], link: 'fso4',
            quiz: [{ q: ['Which test finds a missing owner check?', 'মালিক দেখা বাদ গেছে, তা ধরবে কোন টেস্ট?'], right: ['User A asks for the order of user B', 'A-র লগইন দিয়ে B-র অর্ডার চাওয়া'], wrong: [['User A asks for an own order', 'A নিজের অর্ডার চাওয়া'], ['A request without login', 'লগইন ছাড়া রিকোয়েস্ট']], why: ['Only this one mixes two people.', 'শুধু এটিতেই দুজন মানুষ আছে।'] },
                { q: ['Your tests pass alone and fail together. Likely reason?', 'টেস্ট একা পাস করে, একসঙ্গে করে না। সম্ভাব্য কারণ?'], right: ['They share data', 'তারা একই ডেটা ব্যবহার করে'], wrong: [['They are too short', 'টেস্ট খুব ছোট'], ['The names are wrong', 'নাম ভুল']], why: ['One test changes what another expects.', 'এক টেস্ট যা বদলায়, অন্যটি তা আগের মতো চায়।'] }] },
        { id: 'config-secrets', title: ['Settings and secrets outside the code', 'সেটিং ও গোপন তথ্য কোডের বাইরে'], min: 15,
            idea: [['The same code runs on your laptop, in a test and live. Only the settings differ: database address, keys, port. So read them from environment variables and stop at the start if one is missing.', 'একই কোড চলে আপনার ল্যাপটপে, পরীক্ষায় আর আসল সাইটে। বদলায় শুধু সেটিং: ডেটাবেসের ঠিকানা, key, port। তাই এগুলো environment variable থেকে পড়ুন। কোনোটি না থাকলে শুরুতেই থামুন।'],
                ['A secret in Git is public for ever, even after you delete the line, because history keeps it. If it happens, make a new key first and clean up later. Commit an .env.example with names only.', 'Git-এ একবার গোপন কিছু গেলে লাইনটি মুছলেও ইতিহাসে থেকে যায়। এমন হলে আগে নতুন key বানান, পরে পরিষ্কার করুন। শুধু নামগুলো দিয়ে .env.example commit করুন।']],
            example: { code: `// config.js
function need(name) {
  const value = process.env[name];
  if (!value) throw new Error('Missing setting: ' + name);
  return value;
}
export const config = {
  databaseUrl: need('DATABASE_URL'),
  port: Number(process.env.PORT ?? 3000)
};`, note: ['It is better to fail at the start than at midnight with the first payment.', 'মাঝরাতে প্রথম টাকা নেওয়ার সময় ভাঙার চেয়ে শুরুতেই থামা ভালো।'] },
            mistakes: [['if (host === "my-laptop") in the code.', 'কোডে if (host === "my-laptop") লেখা।'], ['Printing all environment variables to the log.', 'সব environment variable log-এ ছাপা।']],
            task: ['Search the history of one project: git log -p | grep -i "password\\|secret\\|key". Change every real key you find.', 'একটি প্রজেক্টের ইতিহাস খুঁজুন: git log -p | grep -i "password\\|secret\\|key"। আসল কোনো key পেলে বদলে ফেলুন।'], link: 'odinnode',
            quiz: [{ q: ['You pushed a key to a public repository. First step?', 'খোলা repository-তে key চলে গেছে। প্রথম কাজ?'], right: ['Cancel the key and make a new one', 'Key বাতিল করে নতুন বানানো'], wrong: [['Delete the line', 'লাইনটি মোছা'], ['Make the repository private', 'Repository private করা']], why: ['Someone may already have copied it.', 'কেউ হয়তো এর মধ্যেই নিয়ে নিয়েছে।'] },
                { q: ['What belongs in .env.example?', '.env.example-এ কী থাকবে?'], right: ['The names of the settings without real values', 'আসল মান ছাড়া শুধু নাম'], wrong: [['The live passwords', 'আসল পাসওয়ার্ড'], ['The code', 'কোড']], why: ['Others see what they must fill in.', 'অন্যরা বোঝে কোনগুলো পূরণ করতে হবে।'] }] },
        { id: 'migrations', title: ['Change the database step by step', 'ধাপে ধাপে ডেটাবেস বদলানো'], min: 20,
            idea: [['A migration is a small file that changes the structure of the database. The files are numbered, live in Git and run in order everywhere. So every copy of the database can reach the same shape.', 'Migration হলো ডেটাবেসের গঠন বদলানোর একটি ছোট ফাইল। ফাইলগুলোর নম্বর থাকে, Git-এ থাকে, সব জায়গায় একই ক্রমে চলে। তাই সব ডেটাবেস একই রকম হয়।'],
                ['During a release, old and new code run together for a while. So never rename a column in one step. Add the new one, write to both, copy the old data, switch the reading, and remove the old one in a later release.', 'নতুন ভার্সন ছাড়ার সময় পুরোনো ও নতুন কোড কিছুক্ষণ একসঙ্গে চলে। তাই এক ধাপে কলামের নাম বদলাবেন না। নতুন কলাম যোগ করুন, দুটিতেই লিখুন, পুরোনো ডেটা কপি করুন, পড়া নতুনটিতে নিন, আর পরের ভার্সনে পুরোনোটি সরান।']],
            example: { code: `Release 1  014_add_phone.sql
  ALTER TABLE users ADD COLUMN phone TEXT;
  code writes to mobile and phone

Release 2  015_copy_phone.sql
  UPDATE users SET phone = mobile WHERE phone IS NULL;
  code reads phone

Release 3  016_drop_mobile.sql
  ALTER TABLE users DROP COLUMN mobile;`, note: ['After each release you can still go one step back.', 'প্রতিটি ধাপের পরেও এক ধাপ পেছনে ফেরা যায়।'] },
            mistakes: [['Editing a migration that has already run somewhere.', 'যে migration কোথাও চলে গেছে, সেটি আবার বদলানো।'], ['Dropping a column without a backup you have tested.', 'পরীক্ষা করা ব্যাকআপ ছাড়া কলাম মুছে ফেলা।']],
            task: ['Split one column "name" into "first_name" and "last_name" without stopping the app. Write every step.', 'অ্যাপ বন্ধ না করে "name" কলামকে "first_name" ও "last_name"-এ ভাগ করুন। প্রতিটি ধাপ লিখুন।'], link: 'projects',
            quiz: [{ q: ['Why not rename a column in one release?', 'এক ভার্সনেই কলামের নাম বদলাবেন না কেন?'], right: ['Old code still running would break', 'তখনো চলা পুরোনো কোড ভেঙে যাবে'], wrong: [['SQL cannot rename', 'SQL নাম বদলাতে পারে না'], ['It deletes the rows', 'Row মুছে যায়']], why: ['It asks for a name that is gone.', 'সে এমন নাম খোঁজে যা আর নেই।'] },
                { q: ['Migration 14 has a mistake and already ran live. What now?', '১৪ নম্বর migration-এ ভুল, আর সেটি আসল সাইটে চলে গেছে। এখন?'], right: ['Write migration 15 that fixes it', 'ঠিক করার জন্য ১৫ নম্বর লিখব'], wrong: [['Edit number 14', '১৪ নম্বরটি বদলাব'], ['Delete number 14', '১৪ নম্বরটি মুছব']], why: ['A file that ran is history.', 'যে ফাইল চলে গেছে, সেটি ইতিহাস।'] }] },
        { id: 'logs-health', title: ['Logs, health checks and containers', 'লগ, health check ও container'], min: 25,
            idea: [['When something breaks at night, logs are all you have. Write one line for each request, with time, method, path, status, duration and a request id. Use JSON, so a tool can search. Never log passwords, tokens or card numbers.', 'রাতে কিছু ভাঙলে লগই ভরসা। প্রতিটি রিকোয়েস্টের জন্য এক লাইন: সময়, method, path, status, কত সময় লাগল, আর একটি request id। JSON-এ লিখুন, তাহলে টুল দিয়ে খোঁজা যায়। পাসওয়ার্ড, টোকেন বা কার্ড নম্বর কখনো নয়।'],
                ['A health check is a small address that says if the app can work. A container packs the app with everything it needs, so it runs the same everywhere. Install the packages before copying the code: then a small code change builds fast.', 'Health check একটি ছোট ঠিকানা, যা বলে অ্যাপ কাজ করতে পারছে কি না। Container অ্যাপ আর তার দরকারি সব একসঙ্গে রাখে, তাই সব জায়গায় একইভাবে চলে। কোড কপি করার আগে package বসান। তাহলে ছোট বদলে build দ্রুত হয়।']],
            example: { code: `{"time":"21:14:03","id":"a91f","method":"POST","path":"/orders","status":500,"ms":812}

FROM node:22-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
USER node
CMD ["node", "server.js"]`, note: ['USER node means that a break-in does not start with full rights.', 'USER node দিলে কেউ ঢুকে পড়লেও শুরুতেই পুরো ক্ষমতা পায় না।'] },
            mistakes: [['console.log("here") and "error happened" without any id.', 'কোনো id ছাড়া console.log("here") বা “error happened” লেখা।'], ['Copying .env into the image.', 'Image-এর ভেতরে .env কপি করা।']],
            task: ['Pack your API in a container and start it on another computer. Then find one slow request only from the logs.', 'আপনার API container-এ ভরে অন্য কম্পিউটারে চালান। তারপর শুধু লগ দেখে একটি ধীর রিকোয়েস্ট খুঁজে বের করুন।'], link: 'docker',
            quiz: [{ q: ['Why copy package.json before the code?', 'কোডের আগে package.json কপি করা হয় কেন?'], right: ['The install step is reused when only code changes', 'শুধু কোড বদলালে install-এর ধাপ আবার লাগে না'], wrong: [['The image becomes safer', 'Image নিরাপদ হয়'], ['Node needs it first', 'Node আগে এটি চায়']], why: ['Docker keeps unchanged steps.', 'যে ধাপ বদলায়নি, Docker তা রেখে দেয়।'] },
                { q: ['What helps most to follow one request through the logs?', 'লগে একটি রিকোয়েস্ট ধরে এগোতে সবচেয়ে কাজে লাগে কী?'], right: ['A request id', 'Request id'], wrong: [['A longer message', 'লম্বা বার্তা'], ['The colour', 'রং']], why: ['The same id is in every line of that request.', 'সেই রিকোয়েস্টের প্রতিটি লাইনে একই id থাকে।'] }] }
    ],
    'bigger-systems': [
        { id: 'job-queues', title: ['Do it later: job queues', 'পরে করুন: job queue'], min: 25,
            idea: [['A person should not wait for an email to be sent. Save a job in a queue, answer at once, and let a worker do it. The queue also smooths a rush: a thousand jobs wait in line instead of breaking the server.', 'ইমেইল যাওয়া পর্যন্ত মানুষকে অপেক্ষা করানোর দরকার নেই। Queue-তে একটি job রেখে তখনই উত্তর দিন, কাজটি করুক worker। হঠাৎ চাপ এলেও queue সামলায়: হাজার job লাইনে দাঁড়ায়, সার্ভার ভাঙে না।'],
                ['A worker can stop in the middle, so jobs may run twice. Make them safe to repeat. After a failure wait longer each time: 1, 2, 4, 8 seconds, with a little randomness. After several tries put the job aside, where a person can look at it.', 'Worker মাঝপথে থেমে যেতে পারে, তাই একই job দুবার চলতে পারে। দুবার চললেও যেন সমস্যা না হয়। ব্যর্থ হলে প্রতিবার বেশি অপেক্ষা করুন: ১, ২, ৪, ৮ সেকেন্ড, সঙ্গে একটু এলোমেলো। কয়েকবারেও না হলে আলাদা জায়গায় রাখুন, যেন কেউ দেখতে পারে।']],
            example: { code: `POST /orders      saves the order, adds the job    -> 201 in 40 ms

worker:
  job = take from queue
  if receipt for order 91 was already sent: done
  send the email
  mark receipt 91 as sent
  failed? try again in 2, 4, 8 ... seconds, at most 6 times`, note: ['The check at the start makes a second run mostly harmless. A crash just after sending can still give two emails.', 'শুরুর যাচাইয়ের কারণে দ্বিতীয়বার চললে সাধারণত ক্ষতি নেই। তবে ইমেইল পাঠিয়েই worker থেমে গেলে দুটি ইমেইল যেতে পারে।'] },
            mistakes: [['Trying again at once, for ever. That is an attack on your own service.', 'সঙ্গে সঙ্গে, অনন্তকাল চেষ্টা করা। এতে নিজের সার্ভিসের ওপরই হামলা হয়।'], ['No alarm when the queue only grows.', 'Queue শুধু বাড়ছে, অথচ কোনো সতর্কবার্তা নেই।']],
            task: ['Which actions of a food delivery app can wait, and which cannot? Make two lists with a reason for each.', 'খাবার ডেলিভারি অ্যাপের কোন কাজ পরে করা যায়, কোনটি যায় না? কারণসহ দুটি তালিকা বানান।'], link: 'redis',
            quiz: [{ q: ['Which work belongs in a queue?', 'কোন কাজ queue-তে মানায়?'], right: ['Sending the receipt by email', 'ইমেইলে রসিদ পাঠানো'], wrong: [['Checking the password at login', 'লগইনে পাসওয়ার্ড মেলানো'], ['Checking if the seat is free', 'সিট খালি কি না দেখা']], why: ['Nobody needs it in the same second.', 'ঠিক সেই সেকেন্ডে কারও এটি লাগে না।'] },
                { q: ['Why must a job be safe to repeat?', 'Job দুবার চললেও ক্ষতি না হওয়া দরকার কেন?'], right: ['A worker can stop after the work but before saying "done"', 'কাজ শেষ করে “হয়েছে” বলার আগেই worker থেমে যেতে পারে'], wrong: [['Queues sort jobs', 'Queue job সাজায়'], ['Jobs are short', 'Job ছোট হয়']], why: ['Then the queue gives the job out again.', 'তখন queue job-টি আবার দেয়।'] }] },
        { id: 'outbox', title: ['The outbox: save and tell, together', 'Outbox: সেভ আর খবর দেওয়া একসঙ্গে'], min: 25,
            idea: [['You save an order and then send a message to the kitchen. If the app stops between the two, the order exists and the kitchen knows nothing. The other order is no better: a message for an order that was never saved.', 'আপনি অর্ডার সেভ করলেন, তারপর রান্নাঘরে খবর দেবেন। মাঝখানে অ্যাপ থেমে গেলে অর্ডার আছে, কিন্তু রান্নাঘর জানে না। উল্টো করলেও লাভ নেই: খবর গেল, অথচ অর্ডার সেভই হয়নি।'],
                ['A transaction covers only your own database. So write the message into a table called outbox in the same transaction. A small worker reads the table, sends each message and marks it. It may send twice, so the receiver ignores an id it already knows.', 'Transaction শুধু নিজের ডেটাবেস সামলায়। তাই একই transaction-এ খবরটি outbox নামে একটি টেবিলে লিখুন। ছোট একটি worker সেটি পড়ে খবর পাঠায় আর চিহ্ন দেয়। দুবার যেতে পারে, তাই যে পায় সে আগে দেখা id বাদ দেয়।']],
            example: { code: `BEGIN;
INSERT INTO orders (id, total) VALUES (91, 450);
INSERT INTO outbox (id, type, body)
  VALUES ('e-771', 'order.created', '{"order": 91}');
COMMIT;

worker: every second
  SELECT ... FROM outbox WHERE sent_at IS NULL ORDER BY created_at LIMIT 100
  send, then UPDATE outbox SET sent_at = now()`, note: ['Either both rows exist or neither. The message can be late, but not lost.', 'হয় দুটি row-ই থাকবে, নয় একটিও না। খবর দেরিতে যেতে পারে, হারাবে না।'] },
            mistakes: [['Sending the message inside the transaction and then rolling back.', 'Transaction-এর ভেতরে খবর পাঠিয়ে তারপর ROLLBACK হওয়া।'], ['A receiver that charges money again for a message it has seen.', 'একই খবর আবার পেয়ে আবার টাকা কাটা।']],
            task: ['Draw the four moments when the app could stop. For each, say what is lost without an outbox and with one.', 'অ্যাপ থামতে পারে এমন চারটি মুহূর্ত আঁকুন। প্রতিটিতে outbox ছাড়া ও outbox-সহ কী হারায়, লিখুন।'], link: 'projects',
            quiz: [{ q: ['What does the outbox make sure of?', 'Outbox কী নিশ্চিত করে?'], right: ['The order and the message are saved together', 'অর্ডার আর খবর একসঙ্গে সেভ হয়'], wrong: [['The message arrives exactly once', 'খবর ঠিক একবারই পৌঁছায়'], ['The database is faster', 'ডেটাবেস দ্রুত হয়']], why: ['Both rows are in one transaction.', 'দুটি row একই transaction-এ থাকে।'] },
                { q: ['The receiver gets message e-771 a second time. It should', 'যে পায়, সে e-771 দ্বিতীয়বার পেল। তার উচিত'], right: ['ignore it', 'বাদ দেওয়া'], wrong: [['do the work again', 'আবার কাজটি করা'], ['delete the order', 'অর্ডার মুছে ফেলা']], why: ['It has seen this id before.', 'এই id সে আগেই দেখেছে।'] }] },
        { id: 'bottleneck', title: ['Find the one thing that is slow', 'আসল ধীর জায়গাটি খুঁজুন'], min: 25,
            idea: [['A system is as fast as its slowest part. If the database can do 200 orders a second, ten more web servers change nothing. Measure first: processor, memory, database, waiting for others.', 'পুরো সিস্টেম চলে তার সবচেয়ে ধীর অংশের গতিতে। ডেটাবেস সেকেন্ডে ২০০ অর্ডার পারলে আরও দশটি ওয়েব সার্ভার দিয়ে লাভ নেই। আগে মাপুন: processor, মেমোরি, ডেটাবেস, অন্যের জন্য অপেক্ষা।'],
                ['Averages hide pain. p95 = 2 seconds means that 5 of 100 requests take longer than that. Test with a tool such as k6, on your own system only, and raise the load slowly until something bends. That is your limit.', 'গড় দেখলে কষ্ট বোঝা যায় না। p95 = ২ সেকেন্ড মানে ১০০টির মধ্যে ৫টি রিকোয়েস্টে এর চেয়ে বেশি সময় লাগে। k6-এর মতো টুল দিয়ে শুধু নিজের সিস্টেম পরীক্ষা করুন। ধীরে চাপ বাড়ান, যতক্ষণ না কিছু একটা আটকায়। সেটিই আপনার সীমা।']],
            example: { code: `Made-up test: 50 users   p95 120 ms
             200 users   p95 180 ms
             400 users   p95 2,900 ms   <- something bends here

web server processor  35 %
database processor    98 %   <- the bottleneck
slowest query: orders by customer, no index`, note: ['One index can help more here than ten new servers.', 'এখানে দশটি নতুন সার্ভারের চেয়ে একটি index বেশি কাজে লাগতে পারে।'] },
            mistakes: [['Buying servers before reading EXPLAIN.', 'EXPLAIN না পড়েই সার্ভার কেনা।'], ['Testing a live site or a site that is not yours.', 'চালু সাইটে বা অন্যের সাইটে চাপ দিয়ে পরীক্ষা করা।']],
            task: ['Run a small load test on your own laptop API. Find the number of users where p95 passes one second, and say why.', 'নিজের ল্যাপটপে চলা API-তে ছোট একটি লোড টেস্ট চালান। কতজনে p95 এক সেকেন্ড ছাড়ায়, আর কেন, বের করুন।'], link: 'bootdev',
            quiz: [{ q: ['p95 is 800 ms. What does it mean?', 'p95 হলো ৮০০ ms। মানে কী?'], right: ['95 of 100 requests need 800 ms or less', '১০০টির মধ্যে ৯৫টিতে ৮০০ ms বা কম লাগে'], wrong: [['The average is 800 ms', 'গড় ৮০০ ms'], ['95 requests failed', '৯৫টি রিকোয়েস্ট ব্যর্থ']], why: ['The other five are slower.', 'বাকি পাঁচটি আরও ধীর।'] },
                { q: ['Database at 98 %, web servers at 35 %. What do you do first?', 'ডেটাবেস ৯৮ %, ওয়েব সার্ভার ৩৫ %। আগে কী করবেন?'], right: ['Look at the slowest queries', 'সবচেয়ে ধীর query দেখব'], wrong: [['Add web servers', 'ওয়েব সার্ভার বাড়াব'], ['Make the images smaller', 'ছবি ছোট করব']], why: ['The limit is in the database.', 'সীমাটা ডেটাবেসে।'] }] },
        { id: 'monolith-services', title: ['One app or many services?', 'একটি অ্যাপ, না অনেক সার্ভিস?'], min: 20,
            idea: [['A monolith is one app with one database. It is easy to test, to change and to run. Services split it, so teams can work and release alone. The price is high: the network fails, data is spread out, and one bug crosses five logs.', 'Monolith মানে একটি অ্যাপ, একটি ডেটাবেস। পরীক্ষা, বদল ও চালানো সহজ। সার্ভিসে ভাগ করলে দলগুলো আলাদা কাজ করতে ও ছাড়তে পারে। তবে দাম বেশি: নেটওয়ার্ক কাজ না করতে পারে, ডেটা ছড়িয়ে যায়, একটি বাগ খুঁজতে পাঁচটি লগ লাগে।'],
                ['Start with one app and clear modules inside. Split a part when you can name the reason: a different load, a different team, or stricter safety. An API that others use needs a version, so old clients do not break.', 'শুরু করুন একটি অ্যাপ দিয়ে, ভেতরে পরিষ্কার ভাগ রেখে। কারণ বলতে পারলে তবেই একটি অংশ আলাদা করুন: আলাদা চাপ, আলাদা দল বা বেশি নিরাপত্তা। অন্যরা যে API ব্যবহার করে তার ভার্সন লাগে, যেন পুরোনো client না ভাঙে।']],
            example: { code: `shop/
  orders/     only orders touches the orders tables
  payments/   others call payments.charge(), never its tables
  catalog/

Later, with a reason: image resizing leaves first,
because it needs ten times more processor than the rest.

/v1/orders keeps working while /v2/orders is new`, note: ['Clean modules today make a split cheap tomorrow.', 'আজ ভাগ পরিষ্কার থাকলে কাল আলাদা করা সহজ হয়।'] },
            mistakes: [['Ten services for a team of three.', 'তিনজনের দলে দশটি সার্ভিস।'], ['Two services that write to the same tables.', 'দুটি সার্ভিস একই টেবিলে লেখা।']],
            task: ['Take an app you know. Draw its modules and one arrow for each call between them. Which module would you split first, and why?', 'চেনা একটি অ্যাপ নিন। তার ভাগগুলো আঁকুন, একটির আরেকটিকে ডাকা তীর দিয়ে দেখান। আগে কোনটি আলাদা করতেন, কেন?'], link: 'projects',
            quiz: [{ q: ['Three students start a new product. Best start?', 'তিনজন ছাত্র নতুন প্রোডাক্ট শুরু করছেন। ভালো শুরু?'], right: ['One app with clear modules', 'পরিষ্কার ভাগসহ একটি অ্যাপ'], wrong: [['Twelve services', 'বারোটি সার্ভিস'], ['One service for each table', 'প্রতি টেবিলে একটি সার্ভিস']], why: ['They will change everything many times.', 'তাঁরা অনেকবার সবকিছু বদলাবেন।'] },
                { q: ['Which is a good reason to split?', 'আলাদা করার ভালো কারণ কোনটি?'], right: ['One part needs far more processor than the rest', 'এক অংশের processor অনেক বেশি লাগে'], wrong: [['It looks modern', 'আধুনিক দেখায়'], ['The folder has many files', 'ফোল্ডারে অনেক ফাইল']], why: ['Then you can grow only that part.', 'তখন শুধু সেই অংশ বাড়ানো যায়।'] }] }
    ]
});
