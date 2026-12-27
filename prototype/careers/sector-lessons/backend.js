// Lessons of the backend sector. Format: careers/sector-lessons.js.
SectorLessons.add('backend', {
    'http-api': [
        { id: 'request-response', title: ['What happens when you open a page', 'একটি পেজ খুললে কী ঘটে'], min: 20,
            idea: [['A client asks, a server answers. The request has a method, a path, headers and sometimes a body. The response has a status code, headers and a body. That is all HTTP is: text in an agreed shape.', 'Client প্রশ্ন করে, সার্ভার উত্তর দেয়। রিকোয়েস্টে থাকে একটি method, একটি path, কিছু header, আর কখনো কখনো একটি body। উত্তরে থাকে একটি status code, header আর body। HTTP বলতে এটুকুই: নিয়ম মেনে সাজানো কিছু লেখা।'],
                ['The server remembers nothing between two requests. If it must know who you are, every request has to say it again, for example with a cookie. This is why you can add a second server and nobody notices.', 'দুটি রিকোয়েস্টের মাঝখানে সার্ভার কিছুই মনে রাখে না। আপনি কে তা জানতে হলে প্রতিটি রিকোয়েস্টকেই আবার বলতে হয়, যেমন cookie দিয়ে। এ কারণেই আরেকটি সার্ভার যোগ করলেও কেউ টের পান না।']],
            example: { code: `GET /books/7 HTTP/1.1
Host: library.example
Accept: application/json

HTTP/1.1 200 OK
Content-Type: application/json

{"id": 7, "title": "Himu"}`, note: ['The empty line separates the headers from the body.', 'মাঝের ফাঁকা লাইনটি বলে দেয় header শেষ, এবার body শুরু।'] },
            mistakes: [['Keeping the logged-in user in a normal variable of the server. The next request may belong to someone else.', 'কে লগইন করেছেন তা সার্ভারের সাধারণ একটি variable-এ রাখা। পরের রিকোয়েস্টটি অন্য কারও হতে পারে।'], ['Reading the body without looking at Content-Type.', 'Content-Type না দেখে body পড়া।']],
            task: ['Open the Network tab, load any page and pick one request. Write its method, path, status and three headers in your own words.', 'DevTools-এ Network খুলে যেকোনো একটি পেজ আনুন। একটি রিকোয়েস্ট বেছে তার method, path, status আর তিনটি header কী বলছে, নিজের ভাষায় লিখুন।'], link: 'mdnserver',
            quiz: [{ q: ['HTTP is stateless. What does that mean?', 'HTTP stateless। এর মানে কী?'], right: ['Each request must bring all it needs', 'প্রতিটি রিকোয়েস্টকে নিজের দরকারি সব তথ্য সঙ্গে নিয়ে আসতে হয়'], wrong: [['The server has no database', 'সার্ভারের ডেটাবেস নেই'], ['Pages never change', 'পেজ কখনো বদলায় না']], why: ['The protocol does not link one request to the next.', 'HTTP নিজে থেকে এক রিকোয়েস্টের সঙ্গে আরেকটির কোনো যোগ রাখে না।'] },
                { q: ['Where is the status code?', 'Status code কোথায় থাকে?'], right: ['In the first line of the response', 'Response-এর প্রথম লাইনে'], wrong: [['In the request body', 'রিকোয়েস্টের body-তে'], ['In the address', 'ঠিকানায়']], why: ['For example HTTP/1.1 200 OK.', 'যেমন HTTP/1.1 200 OK।'] }] },
        { id: 'resources-methods', title: ['Name things, then act on them', 'আগে জিনিসের নাম, তারপর কাজ'], min: 20,
            idea: [['A path names a thing, and the method says what to do with it. /books is the list and /books/7 is one book. So you do not need paths such as /getBook or /deleteBook.', 'Path বলে কোন জিনিসটির কথা হচ্ছে, আর method বলে সেটি নিয়ে কী করতে হবে। /books মানে পুরো তালিকা, /books/7 মানে একটি বই। তাই /getBook বা /deleteBook-এর মতো path লেখার দরকার হয় না।'],
                ['GET reads. POST creates or starts something. PUT replaces the whole thing. PATCH changes a part. DELETE removes. Use plural nouns and keep nesting short: /books/7/reviews is fine, five levels are not.', 'GET দিয়ে পড়া হয়। POST দিয়ে নতুন কিছু বানানো বা শুরু করা হয়। PUT পুরো জিনিসটি বদলে দেয়, PATCH বদলায় শুধু একটি অংশ, আর DELETE মুছে ফেলে। নামগুলো বহুবচনে লিখুন, আর path-এর ভেতরে বেশি স্তর রাখবেন না। /books/7/reviews ঠিক আছে, কিন্তু পাঁচ স্তর নয়।']],
            example: { code: `GET    /books?author=humayun   the list, filtered
POST   /books                  a new book
GET    /books/7                one book
PATCH  /books/7                {"price": 220}
DELETE /books/7                remove it`, note: ['Filters go after the question mark, because they do not name a new thing.', 'ফিল্টার বসে প্রশ্নচিহ্নের পরে, কারণ সেটি আলাদা কোনো জিনিস নয়, শুধু বাছাইয়ের শর্ত।'] },
            mistakes: [['Changing data in a GET. Browsers and robots open GET links by themselves.', 'GET দিয়ে তথ্য বদলানো। ব্রাউজার আর bot অনেক সময় নিজে থেকেই GET লিংক খুলে ফেলে।'], ['Mixing /book, /books and /bookList.', 'একই API-তে /book, /books আর /bookList মিশিয়ে ফেলা।']],
            task: ['Design the paths for a bus ticket app: routes, trips, seats, bookings. Use at most ten lines.', 'বাসের টিকিটের একটি অ্যাপের জন্য path ঠিক করুন: route, trip, seat আর booking। দশ লাইনের বেশি যেন না হয়।'], link: 'fccback',
            quiz: [{ q: ['Best way to cancel booking 12?', '১২ নম্বর booking বাতিলের ভালো উপায়?'], right: 'DELETE /bookings/12', wrong: ['GET /bookings/12/delete', 'POST /deleteBooking?id=12'], why: ['The method already says what to do.', 'কী করতে হবে, method-ই বলে দেয়।'] },
                { q: ['Only the price changes. Which method?', 'শুধু দাম বদলাবে। কোন method?'], right: 'PATCH', wrong: ['GET', 'PUT'], why: ['PUT would replace the whole book.', 'PUT পুরো বইটাই বদলে দেয়।'] }] },
        { id: 'status-codes', title: ['Status codes tell the truth', 'Status code সত্যি কথা বলে'], min: 20,
            idea: [['The first digit is the message. 2 means it worked, 3 means look elsewhere, 4 means the client must change something, 5 means the server failed. Programs decide by this number, so it must be true.', 'প্রথম অঙ্কটিই আসল কথা বলে দেয়। 2 মানে কাজ হয়েছে, 3 মানে অন্য জায়গায় দেখুন, 4 মানে client-কে কিছু ঠিক করতে হবে, আর 5 মানে সার্ভার নিজেই পারেনি। অন্য প্রোগ্রাম এই সংখ্যা দেখেই সিদ্ধান্ত নেয়, তাই এটি সত্যি হতে হবে।'],
                ['Learn ten well: 200, 201 created, 204 no body, 400, 401, 403, 404, 409 conflict, 429 too many requests, 500. A bug in your code is always a 5xx, never a 400.', 'দশটি কোড ভালো করে শিখে নিন: 200, 201 নতুন কিছু তৈরি হয়েছে, 204 কোনো body নেই, 400, 401, 403, 404, 409 সংঘাত, 429 খুব বেশি রিকোয়েস্ট, আর 500। আপনার কোডে বাগ থাকলে সেটি সব সময়ই 5xx, কখনো 400 নয়।']],
            example: { code: `POST /books   {"title": "Himu"}
201 Created
Location: /books/31

GET /books/999
404 Not Found
{"error": "No book with id 999"}`, note: ['Location tells the client where the new book lives.', 'নতুন বইটি কোন ঠিকানায় পাওয়া যাবে, Location header সেটি বলে দেয়।'] },
            mistakes: [['200 with {"error": "failed"}. Every client must then read the text.', '200 দিয়ে তার ভেতরে {"error": "failed"} পাঠানো। তখন সমস্যা হয়েছে কি না, তা বুঝতে প্রতিটি client-কে লেখা পড়তে হয়।'], ['500 when a book does not exist.', 'বই না থাকলে 500 দেওয়া।']],
            task: ['Take your bus app. For every path, write the code for success and for two ways it can go wrong.', 'আপনার বাসের অ্যাপটি নিন। প্রতিটি path-এর জন্য লিখুন, কাজ হলে কোন কোড যাবে, আর দুই রকম সমস্যায় কোন কোড যাবে।'], link: 'mdnserver',
            quiz: [{ q: ['Two people take the last seat. The second one gets', 'দুজন একই সঙ্গে শেষ সিটটি নিতে চাইলেন। দ্বিতীয়জন কোন কোড পাবেন?'], right: '409', wrong: ['200', '500'], why: ['The request is fine but conflicts with the present state.', 'রিকোয়েস্টে কোনো ভুল নেই, কিন্তু সিটটি এখন আর খালি নেই। তাই এটি সংঘাত।'] },
                { q: ['Your code divides by zero. The client gets', 'আপনার কোডে শূন্য দিয়ে ভাগ হয়ে গেল। Client কোন কোড পাবে?'], right: '500', wrong: ['400', '404'], why: ['The client did nothing wrong.', 'Client-এর কোনো ভুল নেই।'] }] },
        { id: 'safe-idempotent', title: ['Can I send it again?', 'আবার পাঠালে সমস্যা হবে?'], min: 20,
            idea: [['Networks fail in the middle. The client does not know if the server did the work. Safe methods, such as GET, change nothing. Idempotent methods can be repeated with the same end result: PUT and DELETE.', 'নেটওয়ার্ক মাঝপথে কেটে যেতে পারে। তখন client জানে না, সার্ভার কাজটি করেছিল কি না। GET-এর মতো safe method কিছুই বদলায় না। আর idempotent method বারবার পাঠালেও শেষ অবস্থা একই থাকে, যেমন PUT আর DELETE।'],
                ['POST is not idempotent: two sends can mean two payments. So the client sends an Idempotency-Key, a random id for this one payment. The server saves the key with the answer and returns the same answer the second time.', 'POST idempotent নয়, তাই দুবার পাঠালে দুবার টাকা কেটে যেতে পারে। এ জন্য client সঙ্গে একটি Idempotency-Key পাঠায়, যা শুধু এই একটি পেমেন্টের জন্য বানানো এলোমেলো id। সার্ভার key-সহ উত্তরটি জমা রাখে, আর দ্বিতীয়বার এলে সেই একই উত্তর ফেরত দেয়।']],
            example: { code: `POST /payments
Idempotency-Key: 8f1c-77ab
{"amount": 500}

First time:  201  {"id": 91}
Timeout, the client sends it again with the same key
Second time: 201  {"id": 91}   no new payment`, note: ['One key, one payment, however often it is sent.', 'যতবারই পাঠানো হোক, একটি key মানে একটিই লেনদেন।'] },
            mistakes: [['Making a new key for every retry.', 'প্রতিবার আবার পাঠানোর সময় নতুন একটি key বানানো।'], ['Thinking DELETE must answer 200 twice. The second may be 404. The end state is what stays the same.', 'DELETE দুবার পাঠালে দুবারই 200 আসবে, এমন ভাবা। দ্বিতীয়বার 404-ও আসতে পারে। একই থাকে শুধু শেষ অবস্থাটি।']],
            task: ['Look at the bKash or Nagad app. What does it do when you press "Send" and the network stops? Write what you would build.', 'bKash বা Nagad অ্যাপে “Send” চাপার ঠিক পরেই ইন্টারনেট চলে গেলে কী হয়, ভাবুন। আপনি বানালে ব্যাপারটি কীভাবে সামলাতেন, লিখুন।'], link: 'bootdev',
            quiz: [{ q: ['Which one can always be sent again safely?', 'কোনটি আবার পাঠালেও সমস্যা নেই?'], right: 'PUT /profile/7', wrong: ['POST /payments', 'POST /orders'], why: ['PUT sets the same state again.', 'PUT একই অবস্থা আবার বসায়।'] },
                { q: ['The client retries a payment. The key must be', 'Client একই টাকা দেওয়ার রিকোয়েস্ট আবার পাঠাচ্ছে। Key কোনটি হবে?'], right: ['the same as before', 'আগেরটাই'], wrong: [['a new one', 'নতুন একটি'], ['empty', 'খালি']], why: ['The same key tells the server it is the same payment.', 'একই key দেখে সার্ভার বোঝে যে লেনদেন আসলে একটিই।'] }] },
        { id: 'handlers-middleware', title: ['Router, handler and middleware', 'Router, handler ও middleware'], min: 25,
            idea: [['A router looks at method and path and picks a function, the handler. A handler does four things: read the input, check it, call your business code, send the answer. Keep the business code in its own function, so you can test it without HTTP.', 'Router রিকোয়েস্টের method আর path দেখে একটি function বেছে নেয়, যাকে বলে handler। Handler চারটি কাজ করে: ইনপুট পড়ে, যাচাই করে, আপনার মূল কাজের কোড ডাকে, আর উত্তর পাঠায়। মূল কাজের কোড আলাদা function-এ রাখুন, তাহলে HTTP ছাড়াই সেটি পরীক্ষা করা যায়।'],
                ['Middleware is code that runs before or after every handler: logging, login check, error handling. Order matters. The login check must come before the handler, and the error handler comes last.', 'Middleware হলো এমন কোড, যা প্রতিটি handler-এর আগে বা পরে চলে। যেমন লগ রাখা, লগইন দেখা, এরর সামলানো। কোনটির পরে কোনটি চলবে, সেটি জরুরি। লগইন দেখতে হয় আগে, আর এরর সামলাতে হয় সবার শেষে।']],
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
});`, note: ['The details go to your log. The client gets a short, safe sentence.', 'বিস্তারিত থাকে আপনার লগে। Client পায় শুধু ছোট, নিরাপদ একটি বাক্য।'] },
            mistakes: [['Forgetting return after sending an answer, so the code sends twice.', 'উত্তর পাঠানোর পরে return না দেওয়া। তখন কোড নিচে নেমে আবার উত্তর পাঠাতে যায়।'], ['Sending the full error with file names to the client.', 'ফাইলের নামসহ পুরো এররটি client-কে পাঠিয়ে দেওয়া।']],
            task: ['Build three routes for books with an array instead of a database. Move the logic out of the handlers and test it.', 'ডেটাবেস ছাড়াই, শুধু একটি array দিয়ে বইয়ের তিনটি route বানান। তারপর মূল কাজের কোডটি handler থেকে বের করে আলাদাভাবে পরীক্ষা করুন।'], link: 'fso3',
            quiz: [{ q: ['Where should the login check run?', 'লগইন দেখার কাজ কোথায় হবে?'], right: ['In middleware before the handler', 'Handler-এর আগে middleware-এ'], wrong: [['After the answer is sent', 'উত্তর পাঠানোর পরে'], ['Only in the browser', 'শুধু ব্রাউজারে']], why: ['Then no handler can forget it.', 'তাহলে কোনো handler-ই এই যাচাই বাদ দিয়ে যেতে পারে না।'] },
                { q: ['Why keep business code out of the handler?', 'মূল কাজ handler-এর বাইরে রাখবেন কেন?'], right: ['You can test it without HTTP', 'HTTP ছাড়াই পরীক্ষা করা যায়'], wrong: [['It runs faster', 'দ্রুত চলে'], ['Handlers may only have one line', 'Handler এক লাইনের হতে হয়']], why: ['A plain function is easy to call in a test.', 'সাধারণ একটি function হলে test থেকে সহজেই সেটি ডাকা যায়।'] }] }
    ],
    database: [
        { id: 'tables-keys', title: ['Tables, keys and one fact in one place', 'টেবিল, key আর এক তথ্য এক জায়গায়'], min: 25,
            idea: [['A table holds one kind of thing, a row is one of them. The primary key names a row for ever. A foreign key points to a row in another table, and the database refuses a pointer to nothing.', 'একটি টেবিলে এক ধরনের জিনিসই থাকে, আর তার প্রতিটি সারি এমন একটি জিনিস। Primary key সারিটিকে চিরদিনের জন্য একটি পরিচয় দেয়। Foreign key আরেকটি টেবিলের একটি সারিকে দেখায়, আর সেই সারি না থাকলে ডেটাবেস তা মেনে নেয় না।'],
                ['Store each fact once. If the phone number of a customer is copied into every order, one day two orders disagree. Keep it in customers and store only customer_id in orders. The price at the time of sale is different: that belongs to the order.', 'প্রতিটি তথ্য এক জায়গাতেই রাখুন। ক্রেতার ফোন নম্বর প্রতিটি অর্ডারে কপি করলে একদিন দুটি অর্ডারে দুরকম নম্বর পাওয়া যাবে। নম্বরটি রাখুন customers-এ, আর অর্ডারে শুধু customer_id। তবে বিক্রির সময়কার দাম আলাদা ব্যাপার, সেটি অর্ডারেই থাকবে।']],
            example: { code: `CREATE TABLE customers (
  id    INTEGER PRIMARY KEY,
  name  TEXT NOT NULL,
  phone TEXT NOT NULL UNIQUE
);
CREATE TABLE orders (
  id          INTEGER PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customers(id),
  total       INTEGER NOT NULL CHECK (total >= 0)
);`, note: ['Many orders can point to one customer. That is a one-to-many link.', 'অনেকগুলো অর্ডার একই ক্রেতার হতে পারে। এই সম্পর্ককে বলে one-to-many।'] },
            mistakes: [['Using a phone number as the primary key. People change it.', 'ফোন নম্বরকে primary key বানানো। মানুষ তো ফোন নম্বর বদলান।'], ['A column items with "pen, book, bag". You cannot search or count it well.', 'items কলামে “pen, book, bag” একসঙ্গে লিখে রাখা। তখন কিছু খোঁজা বা গোনা কঠিন হয়ে যায়।']],
            task: ['Draw the tables for a library: members, books, loans. Mark every key. A member can borrow many books.', 'একটি লাইব্রেরির টেবিলগুলো আঁকুন: members, books আর loans। প্রতিটি key চিহ্ন দিয়ে দেখান। মনে রাখুন, একজন সদস্য অনেকগুলো বই নিতে পারেন।'], link: 'sqlbolt',
            quiz: [{ q: ['A student takes many courses, a course has many students. What do you need?', 'একজন ছাত্র অনেক কোর্স করেন, আবার এক কোর্সে অনেক ছাত্র থাকেন। এটি রাখতে কী লাগবে?'], right: ['A third table with both ids', 'দুটি id-সহ তৃতীয় একটি টেবিল'], wrong: [['A list of courses in one column', 'এক কলামে সব course-এর নাম'], ['Ten course columns', 'Course-এর দশটি কলাম']], why: ['Each row of that table is one enrolment.', 'ওই টেবিলের প্রতিটি সারি মানে একজন ছাত্রের একটি কোর্স।'] },
                { q: ['An order points to customer 99, who does not exist. A foreign key', '৯৯ নম্বর ক্রেতা নেই, তবু একটি অর্ডার তাঁর নামে সেভ করতে চাইলেন। Foreign key কী করবে?'], right: ['refuses the row', 'row-টি নেয় না'], wrong: [['creates customer 99', '৯৯ নম্বর ক্রেতা বানায়'], ['ignores it', 'কিছু বলে না']], why: ['It protects you from pointers to nothing.', 'যা নেই তা দেখানো থেকে এটি বাঁচায়।'] }] },
        { id: 'joins', title: ['JOIN: put the tables together again', 'JOIN: টেবিলগুলো আবার জোড়া দিন'], min: 25,
            idea: [['Because each fact lives once, you must join to read them together. JOIN keeps only the rows that match on both sides. LEFT JOIN keeps every row of the left table and writes NULL where nothing matches.', 'প্রতিটি তথ্য এক জায়গায় থাকে বলে একসঙ্গে পড়তে গেলে join করতে হয়। JOIN শুধু সেই সারিগুলো রাখে, যেগুলো দুই দিকেই মেলে। LEFT JOIN বাঁ দিকের টেবিলের সব সারিই রাখে, আর যেখানে মিল নেই সেখানে NULL বসায়।'],
                ['Ask yourself: do I want people with zero orders in the answer? If yes, use LEFT JOIN. And count a column of the right table, not *, because COUNT(*) also counts the row with NULL.', 'নিজেকে জিজ্ঞেস করুন, যাঁদের কোনো অর্ডার নেই তাঁদেরও কি দেখতে চাই? চাইলে LEFT JOIN নিন। আর গোনার সময় * নয়, ডান দিকের একটি কলাম গুনুন। কারণ COUNT(*) NULL বসানো সারিটিও গুনে ফেলে।']],
            example: { code: `SELECT c.name, COUNT(o.id) AS orders
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
GROUP BY c.id, c.name;

Mina   3
Rahim  0`, note: ['With JOIN, Rahim would be missing. With COUNT(*), Rahim would show 1.', 'এখানে JOIN দিলে Rahim তালিকায় থাকতেন না। আর COUNT(*) দিলে তাঁর পাশে 0-এর বদলে 1 দেখাত।'] },
            mistakes: [['A condition on the right table in WHERE. It turns LEFT JOIN back into JOIN. Put it in ON.', 'ডান দিকের টেবিলের শর্ত WHERE-এ লেখা। এতে LEFT JOIN আবার সাধারণ JOIN হয়ে যায়। শর্তটি ON-এ লিখুন।'], ['Forgetting ON, so every row meets every row.', 'ON লিখতে ভুলে যাওয়া। তখন এক টেবিলের প্রতিটি সারি অন্যটির প্রতিটি সারির সঙ্গে জোড়া লাগে।']],
            task: ['With your library tables: which members have never borrowed a book? Which book was borrowed most?', 'আপনার লাইব্রেরির টেবিলগুলো দিয়ে বের করুন: কোন সদস্য এখনো কোনো বই নেননি? আর কোন বইটি সবচেয়ে বেশি নেওয়া হয়েছে?'], link: 'pgjoins',
            quiz: [{ q: ['5 customers, 2 of them with one order each. How many rows from customers JOIN orders?', 'ক্রেতা ৫ জন, তাঁদের ২ জনের একটি করে অর্ডার আছে। customers JOIN orders দিলে কয়টি সারি আসবে?'], right: '2', wrong: ['5', '10'], why: ['JOIN keeps only matches.', 'JOIN শুধু মিলগুলো রাখে।'] },
                { q: ['And with LEFT JOIN?', 'আর LEFT JOIN দিলে?'], right: '5', wrong: ['2', '7'], why: ['All customers stay, three with NULL.', 'সব ক্রেতা থাকেন, তিনজনের পাশে NULL।'] }] },
        { id: 'transactions', title: ['All or nothing: transactions', 'হয় সব, নয় কিছুই না: transaction'], min: 25,
            idea: [['Sending money needs two changes: take from one account, add to the other. If the power goes in between, money disappears. A transaction joins them: COMMIT saves both, ROLLBACK undoes both.', 'টাকা পাঠাতে দুটি বদল লাগে: এক অ্যাকাউন্ট থেকে কমানো, আরেকটিতে যোগ করা। মাঝখানে বিদ্যুৎ চলে গেলে টাকা হাওয়া হয়ে যায়। Transaction এই দুটিকে এক সুতোয় বাঁধে: COMMIT দিলে দুটিই থাকে, ROLLBACK দিলে দুটিই ফিরে যায়।'],
                ['Two people at the same moment are the other danger. "Read the stock, then write stock minus one" fails when both read 1. Put the check in the update itself and look at how many rows changed.', 'আরেকটি বিপদ হলো একই মুহূর্তে দুজন মানুষ। “স্টক পড়ো, তারপর এক কমিয়ে লেখো”, এভাবে করলে দুজনেই ১ পড়ে ফেলতে পারেন, আর হিসাব ভুল হয়। তাই শর্তটি UPDATE-এর ভেতরেই দিন, আর দেখুন কয়টি সারি বদলাল।']],
            example: { code: `BEGIN;
UPDATE accounts SET balance = balance - 500
 WHERE id = 1 AND balance >= 500;     -- must change 1 row
UPDATE accounts SET balance = balance + 500 WHERE id = 2;
COMMIT;                               -- otherwise ROLLBACK`, note: ['If the first update changes 0 rows, there was not enough money, so you roll back.', 'প্রথম UPDATE-এ একটি সারিও না বদলালে বুঝবেন অ্যাকাউন্টে টাকা কম ছিল। তখন ROLLBACK করুন।'] },
            mistakes: [['Calling a payment service inside an open transaction. The rows stay locked while you wait.', 'Transaction খোলা রেখে বাইরের একটি পেমেন্ট সার্ভিসকে ডাকা। যতক্ষণ উত্তর না আসে, ততক্ষণ সারিগুলো আটকে থাকে।'], ['Catching an error and forgetting ROLLBACK.', 'এরর ধরে ROLLBACK দিতে ভুলে যাওয়া।']],
            task: ['Open two database windows. Start a transaction in one and change a row. What does the other one see before COMMIT?', 'ডেটাবেসের দুটি window খুলুন। একটিতে transaction শুরু করে একটি সারি বদলান। COMMIT করার আগে অন্য window-তে কী দেখা যায়?'], link: 'pgagg',
            quiz: [{ q: ['The second of two updates fails. What should happen?', 'দুটি UPDATE-এর দ্বিতীয়টি ব্যর্থ হলো। তখন কী হওয়া উচিত?'], right: 'ROLLBACK', wrong: ['COMMIT', ['Nothing, leave it', 'কিছু না, এভাবেই থাক']], why: ['Half a transfer is worse than none.', 'অর্ধেক হওয়া লেনদেনের চেয়ে একেবারে কিছু না হওয়াই ভালো।'] },
                { q: ['Safest way to sell the last item?', 'শেষ জিনিসটি বিক্রির নিরাপদ উপায়?'], right: 'UPDATE items SET stock = stock - 1 WHERE id = 5 AND stock > 0', wrong: ['SELECT stock, then UPDATE items SET stock = 0', 'DELETE FROM items WHERE id = 5'], why: ['Check and change happen in one step.', 'যাচাই ও বদল এক ধাপেই হয়।'] }] },
        { id: 'indexes', title: ['Indexes: find it without reading everything', 'Index: সব না পড়েই খুঁজে পাওয়া'], min: 20,
            idea: [['Without an index the database reads every row. An index is like the list at the back of a book: sorted, with page numbers. It makes finding fast. Each index also costs space and makes every write a little slower.', 'Index না থাকলে ডেটাবেস প্রতিটি সারি পড়ে দেখে। Index হলো বইয়ের শেষের শব্দতালিকার মতো: সাজানো, আর পাশে পৃষ্ঠার নম্বর। তাতে খোঁজা দ্রুত হয়। তবে প্রতিটি index জায়গা নেয়, আর প্রতিবার লেখার কাজ একটু ধীর করে।'],
                ['Index the columns you filter, join and sort by. In an index on (customer_id, created_at) the order matters: it helps when you search by customer, but not by date alone. EXPLAIN shows what the database really does.', 'যেসব কলাম দিয়ে ফিল্টার, join বা সাজানো হয়, index দিন সেগুলোতে। (customer_id, created_at)-এর মতো index-এ ক্রমের গুরুত্ব আছে। ক্রেতা দিয়ে খুঁজলে এটি কাজে লাগে, কিন্তু শুধু তারিখ দিয়ে খুঁজলে তেমন লাগে না। ডেটাবেস আসলে কী করছে, EXPLAIN তা দেখায়।']],
            example: { code: `EXPLAIN SELECT * FROM orders WHERE customer_id = 42;
-- Seq Scan on orders        reads all rows

CREATE INDEX orders_customer ON orders (customer_id, created_at);
-- Index Scan using orders_customer`, note: ['On a small table the database may still read everything, and that is right.', 'টেবিল ছোট হলে ডেটাবেস index থাকলেও সব সারি পড়তে পারে, আর তখন সেটিই ঠিক।'] },
            mistakes: [['WHERE lower(email) = ... with a plain index on email. It cannot be used.', 'ইমেইলে সাধারণ একটি index রেখে WHERE lower(email) = ... লেখা। তখন index আর কাজে লাগে না।'], ['An index on every column, just in case.', '“কখনো যদি লাগে” ভেবে প্রতিটি কলামেই index দিয়ে রাখা।']],
            task: ['Put 100,000 made-up rows in a table. Time one search before and after an index, and read EXPLAIN both times.', 'একটি টেবিলে বানানো ১,০০,০০০ সারি দিন। Index দেওয়ার আগে আর পরে একই জিনিস খুঁজে সময় মাপুন, আর দুবারই EXPLAIN পড়ুন।'], link: 'luke',
            quiz: [{ q: ['The price of an index is', 'Index-এর খরচ কী?'], right: ['slower writes and more space', 'লেখা ধীর হয়, জায়গা লাগে'], wrong: [['slower reads', 'পড়া ধীর হয়'], ['lost rows', 'Row হারায়']], why: ['Every write must also update the index.', 'টেবিলে কিছু লিখলেই index-টিও বদলাতে হয়।'] },
                { q: ['Index on (customer_id, created_at). Which search does it help most?', '(customer_id, created_at) index কোন খোঁজায় সবচেয়ে বেশি কাজে লাগবে?'], right: 'WHERE customer_id = 42 ORDER BY created_at', wrong: ["WHERE created_at > '2026-01-01'", 'WHERE total > 500'], why: ['The search uses the first column of the index.', 'এই খোঁজা index-এর প্রথম কলাম দিয়েই শুরু হয়েছে।'] }] },
        { id: 'constraints-n1', title: ['Rules in the database, and the N+1 trap', 'ডেটাবেসের নিয়ম, আর N+1 ফাঁদ'], min: 25,
            idea: [['Code has bugs and people run scripts by hand. So put the last rules in the database: NOT NULL, UNIQUE, CHECK and foreign keys. If two people register the same email in the same second, only UNIQUE can stop it for sure.', 'কোডে বাগ থাকে, আবার মানুষ নিজের হাতেও স্ক্রিপ্ট চালান। তাই শেষ নিয়মগুলো ডেটাবেসেই রাখুন: NOT NULL, UNIQUE, CHECK আর foreign key। দুজন একই সেকেন্ডে একই ইমেইল দিয়ে অ্যাকাউন্ট খুলতে গেলে নিশ্চিতভাবে থামাতে পারে শুধু UNIQUE।'],
                ['An ORM turns rows into objects and saves typing. It also hides queries. Load 50 orders and then ask each one for its customer, and you have sent 51 queries. That is N+1. Ask for the customers together, with a join or an include.', 'ORM সারিগুলোকে object বানিয়ে দেয়, তাতে লেখা কমে। কিন্তু কোন query যাচ্ছে, তা চোখের আড়ালে চলে যায়। ৫০টি অর্ডার এনে প্রতিটির ক্রেতাকে আলাদা করে চাইলে মোট ৫১টি query যায়। একেই বলে N+1। তাই join বা include দিয়ে ক্রেতাদের একসঙ্গে আনুন।']],
            example: { code: `orders = SELECT * FROM orders LIMIT 50           1 query
for each order:
  SELECT * FROM customers WHERE id = ?          50 queries

better:
SELECT o.id, o.total, c.name
FROM orders o JOIN customers c ON c.id = o.customer_id
LIMIT 50                                         1 query`, note: ['At 5 ms each, 51 queries cost about 255 ms and one query about 5.', 'প্রতিটিতে ৫ ms লাগলে ৫১টিতে লাগে প্রায় ২৫৫ ms, আর একটিতে মাত্র ৫ ms-এর মতো।'] },
            mistakes: [['Checking "is this email free?" only in code.', '“এই ইমেইল কি খালি?” শুধু কোডে দেখা।'], ['Never looking at the SQL your ORM sends.', 'ORM কী SQL পাঠায়, কখনো না দেখা।']],
            task: ['Turn on query logging in a project. Open one list page and count the queries. Bring the number under five.', 'একটি প্রজেক্টে query log চালু করুন। তালিকার একটি পেজ খুলে কয়টি query গেল, গুনুন। সংখ্যাটি পাঁচের নিচে নামান।'], link: 'luke',
            quiz: [{ q: ['A page with 20 posts sends 21 queries. What is this called?', '২০টি পোস্ট দেখানো একটি পেজ ২১টি query পাঠাচ্ছে। এই সমস্যাকে কী বলে?'], right: 'N+1', wrong: ['Deadlock', 'Index scan'], why: ['One for the list and one for each row.', 'তালিকাটির জন্য একটি query, তারপর প্রতিটি সারির জন্য আরও একটি করে।'] },
                { q: ['What stops two equal emails for sure?', 'একই ইমেইল যেন দুবার না ঢোকে, তা নিশ্চিতভাবে আটকাতে পারে কোনটি?'], right: 'UNIQUE', wrong: [['An if in the code', 'কোডের একটি if'], ['A message on the form', 'ফর্মের একটি বার্তা']], why: ['Two requests can pass the if at the same time.', 'দুটি রিকোয়েস্ট একই মুহূর্তে এলে দুটিই if পার হয়ে যেতে পারে।'] }] }
    ],
    validation: [
        { id: 'allow-list', title: ['Accept what you know, refuse the rest', 'যা চেনেন তা নিন, বাকি ফেরান'], min: 20,
            idea: [['Everything from outside can be wrong or hostile: body, query, headers, files. Say exactly what is allowed: which fields, which type, which length, which range. This is an allow list. A list of bad things is never complete.', 'বাইরে থেকে যা আসে, সবই ভুল হতে পারে, আবার কারও খারাপ উদ্দেশ্যও থাকতে পারে: body, query, header, ফাইল। তাই ঠিক কী চলবে তা বলে দিন: কোন কোন ঘর, কী ধরন, কত লম্বা, কত থেকে কত। একে বলে allow list। খারাপ জিনিসের তালিকা কখনো সম্পূর্ণ হয় না।'],
                ['Copy only the fields you expect. If you save the whole body, someone can add "role": "admin" and become an admin. This is called mass assignment. A schema library such as Zod or Pydantic makes the rules short.', 'যেসব ঘর আপনার দরকার, শুধু সেগুলোই নিন। পুরো body সেভ করে ফেললে কেউ সঙ্গে "role": "admin" জুড়ে দিয়ে নিজেই অ্যাডমিন হয়ে যেতে পারেন। একে বলে mass assignment। Zod বা Pydantic-এর মতো লাইব্রেরি দিয়ে নিয়মগুলো অল্প কথায় লেখা যায়।']],
            example: { code: `const NewUser = z.object({
  name: z.string().trim().min(1).max(80),
  age:  z.number().int().min(13).max(120)
});

const result = NewUser.safeParse(req.body);
if (!result.success) return res.status(422).json(...);
save(result.data);      // role is not in here`, note: ['By default z.object drops unknown fields, so role never reaches the database.', 'z.object অচেনা ঘর নিজে থেকেই বাদ দেয়, তাই role আর ডেটাবেস পর্যন্ত পৌঁছায় না।'] },
            mistakes: [['save(req.body).', 'সরাসরি save(req.body) লেখা।'], ['Believing the checks of the form in the browser.', 'ব্রাউজারের ফর্মের যাচাইয়ে ভরসা করা।']],
            task: ['Write the rules for your donor form: phone, blood group, last donation date. Then try to break them with ten strange inputs.', 'রক্তদাতার একটি ফর্মের নিয়ম লিখুন: ফোন নম্বর, রক্তের গ্রুপ, শেষ কবে রক্ত দিয়েছেন। তারপর দশটি অদ্ভুত ইনপুট দিয়ে নিয়মগুলো ভাঙার চেষ্টা করুন।'], link: 'owaspapi',
            quiz: [{ q: ['Which rule is an allow list?', 'কোনটি allow list?'], right: ['Size must be S, M or L', 'মাপ হবে S, M বা L'], wrong: [['Size must not be "drop table"', 'মাপ “drop table” হবে না'], ['Size must not be empty', 'মাপ খালি হবে না']], why: ['It names what is allowed.', 'এটি বলে দেয় কী কী চলবে।'] },
                { q: ['A body has an extra field "isAdmin": true. What do you do?', 'Body-তে বাড়তি একটি ঘর এসেছে, "isAdmin": true। কী করবেন?'], right: ['Drop it or refuse the request', 'বাদ দেব বা রিকোয়েস্ট ফেরাব'], wrong: [['Save it', 'সেভ করব'], ['Trust it if the user is logged in', 'লগইন থাকলে মেনে নেব']], why: ['Only the server decides who is an admin.', 'কে অ্যাডমিন, তা শুধু সার্ভার ঠিক করে।'] }] },
        { id: 'helpful-errors', title: ['400 or 422, and errors that help', '400 না 422, আর কাজের এরর'], min: 15,
            idea: [['400 fits a request the server cannot read, such as broken JSON. 422 fits a request that can be read but breaks your rules, such as age 7. Many good APIs use 400 for both. Choose one way and keep it everywhere.', 'সার্ভার রিকোয়েস্টটি পড়তেই না পারলে 400 মানায়, যেমন ভাঙা JSON। আর পড়া যায়, কিন্তু আপনার নিয়মে মেলে না, যেমন বয়স 7, তখন মানায় 422। অনেক ভালো API দুটিতেই 400 দেয়। একটি নিয়ম বেছে নিন, আর সবখানে সেটিই মেনে চলুন।'],
                ['Report all problems at once, each with its field, so the form can show them in the right place. Use one shape for every error in the API. Do not say "email not found" at login, because it tells a stranger who has an account.', 'সব সমস্যা একবারেই জানান, আর প্রতিটির সঙ্গে ঘরের নাম দিন। তাহলে ফর্ম ঠিক জায়গায় মেসেজ দেখাতে পারে। পুরো API-তে এররের গঠন একই রাখুন। তবে লগইনে “এই ইমেইল পাওয়া যায়নি” বলবেন না, কারণ তাতে অচেনা কেউ জেনে যান কার অ্যাকাউন্ট আছে।']],
            example: { code: `422 Unprocessable Content
{
  "error": "Some fields need a change",
  "fields": {
    "phone": "Use 11 digits, for example 01700000000",
    "age":   "You must be at least 13"
  }
}`, note: ['Two problems, one answer. The person fixes both and sends once.', 'সমস্যা দুটি, কিন্তু উত্তর একটিই। মানুষ দুটিই ঠিক করে একবারে পাঠাতে পারেন।'] },
            mistakes: [['Stopping at the first problem, so people send the form five times.', 'প্রথম ভুলটি পেয়েই থেমে যাওয়া। তখন মানুষকে একই ফর্ম পাঁচবার পাঠাতে হয়।'], ['Sending database errors to the client.', 'ডেটাবেসের এররটি যেমন এসেছে তেমনই client-কে পাঠিয়ে দেওয়া।']],
            task: ['Collect five error messages from apps on your phone. Rewrite each: which field, what is wrong, how to fix it.', 'ফোনের অ্যাপগুলো থেকে পাঁচটি এরর মেসেজ জোগাড় করুন। প্রতিটি আবার এমনভাবে লিখুন যেন বোঝা যায় কোন ঘরে সমস্যা, কী ভুল, আর কীভাবে ঠিক করতে হবে।'], link: 'fastapi',
            quiz: [{ q: ['The body is {"age": . What fits best?', 'Body এসেছে এমন: {"age": । কোন কোডটি সবচেয়ে মানায়?'], right: '400', wrong: ['201', '500'], why: ['The JSON is broken and cannot be read.', 'JSON ভাঙা, পড়াই যায় না।'] },
                { q: ['A login fails. The best message is', 'লগইন হলো না। ভালো বার্তা কোনটি?'], right: ['Email or password is wrong', 'ইমেইল বা পাসওয়ার্ড ভুল'], wrong: [['This email does not exist', 'এই ইমেইল নেই'], ['Password is wrong for this account', 'এই অ্যাকাউন্টের পাসওয়ার্ড ভুল']], why: ['It does not reveal who has an account.', 'কার অ্যাকাউন্ট আছে, তা জানা যায় না।'] }] },
        { id: 'sql-injection', title: ['Prepared statements: data is never code', 'Prepared statement: ডেটা কখনো কোড নয়'], min: 20,
            idea: [['If you glue user text into SQL, a quote mark can end your text and start a new command. This is SQL injection. It has emptied real databases for more than twenty years.', 'মানুষের দেওয়া লেখা সরাসরি SQL-এর সঙ্গে জুড়ে দিলে ছোট একটি quote চিহ্নই আপনার লেখা শেষ করে নতুন একটি কমান্ড শুরু করতে পারে। একে বলে SQL injection। বিশ বছরেরও বেশি সময় ধরে এভাবে আসল ডেটাবেস খালি হয়েছে।'],
                ['A prepared statement sends the SQL with empty places first and the values separately. A value can never become a command. Table and column names cannot be sent this way, so choose them from a fixed list.', 'Prepared statement-এ আগে যায় ফাঁকা জায়গা রাখা SQL, আর মানগুলো যায় আলাদা করে। তাই কোনো মান আর কমান্ড হয়ে উঠতে পারে না। তবে টেবিল বা কলামের নাম এভাবে পাঠানো যায় না। সেগুলো নিন আগে থেকে ঠিক করা একটি তালিকা থেকে।']],
            example: { code: `// Dangerous
db.query("SELECT * FROM users WHERE name = '" + name + "'");
// name = ' OR '1'='1   returns every user

// Safe
db.query('SELECT * FROM users WHERE name = $1', [name]);

const sort = { price: 'price', new: 'created_at' }[req.query.sort] ?? 'id';`, note: ['In the last line the user picks a key, and you own the column name.', 'শেষ লাইনে মানুষ শুধু একটি key বেছে নেন। কোন কলাম ব্যবহার হবে, তা থাকে আপনার হাতে।'] },
            mistakes: [['Removing quote marks by hand and feeling safe.', 'নিজে quote চিহ্নগুলো মুছে দিয়েই নিজেকে নিরাপদ ভাবা।'], ['Trusting an ORM and then writing raw SQL with a template string.', 'ORM আছে বলে নিশ্চিন্ত থেকে template string দিয়ে raw SQL লেখা।']],
            task: ['Search your projects for SQL with + or ${ in it. Rewrite each one with placeholders.', 'আপনার প্রজেক্টে + বা ${ দিয়ে জোড়া দেওয়া SQL খুঁজুন। প্রতিটি placeholder দিয়ে নতুন করে লিখুন।'], link: 'psapi',
            quiz: [{ q: ['Which line is safe?', 'কোন লাইনটি নিরাপদ?'], right: "query('... WHERE id = $1', [id])", wrong: ["query('... WHERE id = ' + id)", 'query(`... WHERE id = ${id}`)'], why: ['The value travels apart from the SQL.', 'মানটি SQL থেকে আলাদা যায়।'] },
                { q: ['The user chooses the sort column. What do you do?', 'মানুষ কোন কলাম দিয়ে তালিকা সাজাবেন, তা নিজে বেছে নেন। এটি নিরাপদে কীভাবে করবেন?'], right: ['Pick the name from your own fixed list', 'নিজের বাঁধা তালিকা থেকে নাম নেব'], wrong: [['Put the text into ORDER BY', 'লেখাটি ORDER BY-তে বসাব'], ['Send it as $1', '$1 হিসেবে পাঠাব']], why: ['Names cannot be placeholders.', 'নাম placeholder হতে পারে না।'] }] }
    ],
    auth: [
        { id: 'who-may', title: ['Who are you, and may you do this?', 'আপনি কে, আর এটি কি আপনার করার কথা?'], min: 15,
            idea: [['Two questions, two checks. Authentication: who are you? Authorisation: may you do this? 401 answers the first: please log in. 403 answers the second: I know you, but no.', 'প্রশ্ন দুটি, তাই যাচাইও দুটি। Authentication জিজ্ঞেস করে, আপনি কে? Authorisation জিজ্ঞেস করে, আপনি কি এটি করতে পারেন? প্রথমটি না মিললে 401: আগে লগইন করুন। দ্বিতীয়টি না মিললে 403: আপনাকে চিনি, কিন্তু অনুমতি নেই।'],
                ['Give rights to roles, such as student, teacher, admin, and roles to people. Start with no rights and add what is needed. Sometimes 404 is better than 403, when even the existence of a thing is private.', 'অনুমতি দিন role-কে, যেমন student, teacher, admin, আর মানুষকে দিন role। শুরুতে কোনো অনুমতিই দেবেন না, যেটুকু লাগে শুধু সেটুকু যোগ করুন। কখনো 403-এর চেয়ে 404 ভালো, যখন জিনিসটি যে আছে সেটুকুও গোপন রাখতে হয়।']],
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
app.put('/results/:id', need('result:write'), saveResult);`, note: ['An unknown role has no rights at all. That is the safe default.', 'অচেনা role-এর কোনো অনুমতিই নেই। শুরুটা এমন হওয়াই নিরাপদ।'] },
            mistakes: [['Hiding a button and leaving the API open.', 'শুধু বোতাম লুকানো, API খোলা রাখা।'], ['Reading the role from the request body.', 'রিকোয়েস্টের body থেকে role পড়া।']],
            task: ['Make a table for your college site: roles on top, actions on the side. Fill in yes or no. Which boxes were hard to decide?', 'একটি কলেজের সাইটের জন্য টেবিল বানান: ওপরে role, পাশে কাজ। প্রতিটি ঘরে হ্যাঁ বা না লিখুন। কোন ঘরে সিদ্ধান্ত নেওয়া সবচেয়ে কঠিন ছিল?'], link: 'owaspapi',
            quiz: [{ q: ['A logged-in student tries to change marks. Answer?', 'লগইন করা একজন ছাত্র পরীক্ষার নম্বর বদলাতে চাইলেন। কোন কোড যাবে?'], right: '403', wrong: ['401', '200'], why: ['We know who it is, but it is not allowed.', 'কে তা জানি, কিন্তু অনুমতি নেই।'] },
                { q: ['No login at all. Answer?', 'লগইনই নেই। উত্তর?'], right: '401', wrong: ['403', '500'], why: ['First we need to know who it is.', 'আগে জানতে হবে কে।'] }] },
        { id: 'password-hashing', title: ['Store passwords so that nobody can read them', 'পাসওয়ার্ড এমনভাবে রাখুন, যেন কেউ পড়তে না পারে'], min: 20,
            idea: [['Never store the password itself. Store a hash: a one-way result. At login you hash again and compare. A normal hash such as SHA-256 is too fast, so an attacker can try billions. Use one that is slow on purpose: Argon2id, scrypt or bcrypt.', 'পাসওয়ার্ডটি কখনো সেভ করবেন না। সেভ করুন তার hash, যা থেকে আর আগের লেখায় ফেরা যায় না। লগইনের সময় আবার hash করে মিলিয়ে দেখুন। SHA-256-এর মতো সাধারণ hash খুব দ্রুত, তাই আক্রমণকারী কোটি কোটি আন্দাজ করতে পারে। ব্যবহার করুন ইচ্ছা করে ধীর বানানো hash: Argon2id, scrypt বা bcrypt।'],
                ['A salt is a random value for each person, so equal passwords get different hashes. The libraries add it for you. OWASP suggests Argon2id with at least 19 MiB of memory, 2 rounds and 1 thread as a starting point.', 'Salt হলো প্রতিটি মানুষের জন্য আলাদা একটি এলোমেলো মান। তাই দুজনের পাসওয়ার্ড এক হলেও hash আলাদা হয়। লাইব্রেরি নিজেই এটি যোগ করে নেয়। শুরুর জন্য OWASP বলে Argon2id, অন্তত 19 MiB মেমোরি, 2 বার ঘোরা আর 1টি thread।']],
            example: { code: `import argon2 from 'argon2';

const hash = await argon2.hash(password, { type: argon2.argon2id });
// $argon2id$v=19$m=65536,t=3,p=4$...   settings and salt are inside

const ok = await argon2.verify(hash, typed);`, note: ['The text keeps its own settings, so you can make them stronger later.', 'Hash-এর ভেতরেই সেটিংসগুলো লেখা থাকে, তাই পরে চাইলে আরও শক্ত করা যায়।'] },
            mistakes: [['Encrypting passwords. Whoever has the key can read all of them.', 'পাসওয়ার্ড encrypt করে রাখা। Key যার হাতে, সে সবার পাসওয়ার্ড পড়তে পারে।'], ['Writing passwords to a log by accident.', 'ভুল করে লগে পাসওয়ার্ড লিখে ফেলা।']],
            task: ['Hash the same password twice with Argon2id. Why are the two texts different, and why does verify still work?', 'একই পাসওয়ার্ড Argon2id দিয়ে দুবার hash করুন। দুটি লেখা আলাদা কেন, আর verify তবু কীভাবে মেলাতে পারে?'], link: 'psauth',
            quiz: [{ q: ['Why not SHA-256 for passwords?', 'পাসওয়ার্ডের জন্য SHA-256 নয় কেন?'], right: ['It is too fast, so guessing is cheap', 'খুব দ্রুত, তাই আন্দাজ করা সহজ'], wrong: [['It is secret', 'এটি গোপন'], ['It is too slow', 'এটি খুব ধীর']], why: ['A slow hash makes every guess expensive.', 'ধীর hash হলে প্রতিটি আন্দাজ করতেই অনেক সময় আর খরচ লাগে।'] },
                { q: ['What does the salt do?', 'Salt কী করে?'], right: ['Equal passwords get different hashes', 'একই পাসওয়ার্ডের hash আলাদা হয়'], wrong: [['It makes login faster', 'লগইন দ্রুত করে'], ['It hides the user name', 'নাম লুকায়']], why: ['One prepared list no longer fits everyone.', 'তখন আগে থেকে বানানো একটি তালিকা দিয়ে সবার পাসওয়ার্ড একসঙ্গে মেলানো যায় না।'] }] },
        { id: 'sessions-tokens', title: ['Staying logged in: sessions and tokens', 'লগইন ধরে রাখা: session ও টোকেন'], min: 25,
            idea: [['With a session, the server keeps the data and the browser holds only a random id in a cookie. Logging out deletes it at once. With a signed token, a JWT, the data is in the token itself, and the server only checks the signature.', 'Session-এ তথ্য থাকে সার্ভারে, আর ব্রাউজারের cookie-তে থাকে শুধু একটি এলোমেলো id। Logout করলে সেটি তখনই মুছে যায়। সই করা টোকেনে, মানে JWT-তে, তথ্য থাকে টোকেনের ভেতরেই। সার্ভার শুধু সইটি মিলিয়ে দেখে।'],
                ['A JWT is signed, not hidden: anyone can read it. And it stays valid until it ends, even after logout. So keep it short, about 15 minutes. For a normal website, a session cookie is usually the simpler and safer choice.', 'JWT-তে সই থাকে, কিন্তু ভেতরের লেখা লুকানো থাকে না, যে কেউ পড়তে পারেন। আর মেয়াদ শেষ না হওয়া পর্যন্ত সেটি চলতেই থাকে, logout করার পরেও। তাই মেয়াদ ছোট রাখুন, ১৫ মিনিটের মতো। সাধারণ ওয়েবসাইটের জন্য session cookie-ই সাধারণত সহজ আর নিরাপদ।']],
            example: { code: `Set-Cookie: sid=9f2c...; HttpOnly; Secure; SameSite=Lax; Path=/

JWT: header.payload.signature
payload = {"sub": 7, "role": "student", "exp": 1798329600}
change one letter and the signature no longer fits`, note: ['HttpOnly means that JavaScript in the page cannot read the cookie.', 'HttpOnly থাকলে পেজের JavaScript cookie-টি পড়তে পারে না।'] },
            mistakes: [['Putting a password or a national id in a JWT.', 'JWT-তে পাসওয়ার্ড বা NID রাখা।'], ['Reading the payload without checking the signature.', 'সই না মিলিয়েই ভেতরের তথ্য বিশ্বাস করা।']],
            task: ['Log in to a site you own or a practice site. Find the cookie in DevTools. Which of HttpOnly, Secure and SameSite does it have?', 'নিজের সাইটে বা অনুশীলনের কোনো সাইটে লগইন করে DevTools-এ cookie-টি খুঁজুন। HttpOnly, Secure আর SameSite, এর মধ্যে কোনগুলো আছে?'], link: 'psauth',
            quiz: [{ q: ['Can a stranger read the payload of a JWT they find?', 'কারও হাতে একটি JWT এল। তিনি কি ভেতরের তথ্য পড়তে পারবেন?'], right: ['Yes, it is only signed', 'হ্যাঁ, এতে শুধু signature আছে'], wrong: [['No, it is encrypted', 'না, এটি encrypt করা'], ['Only the server can', 'শুধু সার্ভার পারে']], why: ['Signing stops changes, not reading.', 'Signature বদলানো ঠেকায়, পড়া নয়।'] },
                { q: ['You must be able to log someone out at once. Simplest?', 'একজনকে এই মুহূর্তেই logout করাতে হবে। কোনটি দিয়ে তা সহজে করা যায়?'], right: ['A server session', 'সার্ভারের session'], wrong: [['A JWT valid for 30 days', '৩০ দিনের JWT'], ['A token in the address', 'ঠিকানায় টোকেন']], why: ['Delete the session and it is over.', 'Session মুছলেই শেষ।'] }] },
        { id: 'check-owner', title: ['Check the owner every time', 'প্রতিবার দেখুন জিনিসটি কার'], min: 20,
            idea: [['Mina opens /orders/41, her own order. She changes the address to /orders/42 and sees the order of Rahim. The login was fine. Nobody asked whose order it is. This is the number one risk in the OWASP API list of 2023.', 'Mina নিজের অর্ডার /orders/41 খুললেন। তারপর ঠিকানাটি বদলে /orders/42 করলেন, আর Rahim-এর অর্ডার দেখে ফেললেন। লগইনে কোনো ভুল ছিল না। শুধু অর্ডারটি কার, তা কেউ জিজ্ঞেস করেনি। OWASP-এর ২০২৩ সালের API তালিকায় এটিই এক নম্বর ঝুঁকি।'],
                ['Put the owner into the query itself: WHERE id = 42 AND customer_id = me. Then a foreign order looks as if it did not exist. Random ids make guessing harder, but they do not replace the check.', 'মালিক কে, সেই শর্তটি query-র ভেতরেই দিন: WHERE id = 42 AND customer_id = me। তাহলে অন্যের অর্ডার চাইলে মনে হবে সেটি নেই। এলোমেলো id দিলে আন্দাজ করা কঠিন হয়, কিন্তু তাতে এই যাচাইয়ের কাজ হয় না।']],
            example: { code: `app.get('/orders/:id', login, async (req, res) => {
  const order = await db.one(
    'SELECT * FROM orders WHERE id = $1 AND customer_id = $2',
    [req.params.id, req.user.id]);        // from the session, not the URL
  if (!order) return res.sendStatus(404);
  res.json(order);
});`, note: ['req.user.id comes from the login. The user cannot choose it.', 'req.user.id আসে লগইন থেকে। মানুষ চাইলেও এটি নিজে বেছে নিতে পারেন না।'] },
            mistakes: [['Checking the owner when reading, but not when changing or deleting.', 'পড়ার সময় মালিক দেখা, কিন্তু বদলানো বা মোছার সময় না দেখা।'], ['Trusting a user id from the body.', 'Body-তে আসা user id বিশ্বাস করা।']],
            task: ['Make two test users in your project. Log in as one and try to read, change and delete the things of the other. Write a test for each.', 'আপনার প্রজেক্টে দুজন টেস্ট ইউজার বানান। একজন হয়ে অন্যজনের জিনিস পড়া, বদলানো আর মোছার চেষ্টা করুন। তারপর প্রতিটির জন্য একটি test লিখুন।'], link: 'owaspapi',
            quiz: [{ q: ['Where does the id of the current user come from?', 'এখনকার ইউজারের id কোথা থেকে নেবেন?'], right: ['From the checked session', 'যাচাই করা session থেকে'], wrong: [['From the body', 'Body থেকে'], ['From the address', 'ঠিকানা থেকে']], why: ['Everything else can be changed by the client.', 'বাকি সব client বদলাতে পারে।'] },
                { q: ['You use long random ids. Do you still need the owner check?', 'আপনি লম্বা এলোমেলো id ব্যবহার করছেন। তবু কি মালিক দেখতে হবে?'], right: ['Yes', 'হ্যাঁ'], wrong: [['No', 'না'], ['Only for admins', 'শুধু অ্যাডমিনের জন্য']], why: ['Ids leak through links, logs and screenshots.', 'লিংক, লগ বা screenshot থেকেও id অন্যের হাতে চলে যেতে পারে।'] }] }
    ],
    'speed-limits': [
        { id: 'pagination', title: ['Send a page, not the whole table', 'পুরো টেবিল নয়, এক পেজ পাঠান'], min: 20,
            idea: [['A list without a limit works with 20 rows and falls over with 200,000. Always set a page size and a maximum. The client may ask for fewer, never for more.', 'সীমা ছাড়া তালিকা ২০টি সারিতে ঠিকঠাক চলে, ২,০০,০০০টিতে ভেঙে পড়ে। তাই সব সময় এক পেজে কয়টি যাবে আর সর্বোচ্চ কয়টি চাওয়া যাবে, ঠিক করে দিন। Client এর চেয়ে কম চাইতে পারে, বেশি নয়।'],
                ['OFFSET 100000 still reads and throws away 100,000 rows. A cursor is faster: give me the 20 rows after id 5012. It also does not skip or repeat rows when new ones arrive. Its price: you cannot jump to page 57.', 'OFFSET 100000 দিলে ডেটাবেস আগে ১,০০,০০০টি সারি পড়ে, তারপর ফেলে দেয়। Cursor তার চেয়ে দ্রুত: ৫০১২ নম্বর id-র পরের ২০টি সারি দাও। নতুন সারি এলেও এতে কিছু বাদ পড়ে না বা দুবার আসে না। অসুবিধা একটাই, সরাসরি ৫৭ নম্বর পেজে যাওয়া যায় না।']],
            example: { code: `GET /posts?limit=20&before=5012

SELECT id, title FROM posts
WHERE id < 5012
ORDER BY id DESC
LIMIT 21;            -- one extra: is there a next page?

{"items": [...20], "next": 4990}`, note: ['Row 21 is not sent. It only tells you that more exists.', '২১ নম্বর সারিটি পাঠানো হয় না। আরও আছে কি না, শুধু সেটি জানার জন্যই আনা।'] },
            mistakes: [['limit=1000000 is accepted.', 'limit=1000000 মেনে নেওয়া।'], ['No ORDER BY. Then pages can overlap.', 'ORDER BY না লেখা। তখন এক পেজের জিনিস আরেক পেজেও চলে আসতে পারে।']],
            task: ['Add 100,000 rows and time OFFSET 0, OFFSET 90000 and a cursor. Write the three numbers down.', '১,০০,০০০ সারি নিয়ে OFFSET 0, OFFSET 90000 আর একটি cursor-এর সময় মাপুন। তিনটি সংখ্যা পাশাপাশি লিখুন।'], link: 'luke',
            quiz: [{ q: ['Why is a large OFFSET slow?', 'বড় OFFSET ধীর কেন?'], right: ['The skipped rows are still read', 'বাদ দেওয়া row-ও পড়তে হয়'], wrong: [['The answer is larger', 'উত্তর বড় হয়'], ['OFFSET locks the table', 'OFFSET table আটকে দেয়']], why: ['The database must walk past them.', 'ডেটাবেসকে সেগুলো পার হয়ে যেতে হয়।'] },
                { q: ['An endless feed with new posts all the time. Best choice?', 'একটি feed-এ সারাক্ষণ নতুন পোস্ট আসছে। কোন উপায়টি ভালো হবে?'], right: 'Cursor', wrong: ['OFFSET', ['Send all', 'সব পাঠানো']], why: ['New posts do not move the pages.', 'নতুন post এলেও পেজ সরে যায় না।'] }] },
        { id: 'caching', title: ['Cache: remember the answer for a while', 'Cache: উত্তরটি কিছুক্ষণ মনে রাখা'], min: 25,
            idea: [['If a thousand people ask the same question in a minute, work once and keep the answer in fast memory, such as Redis. Look in the cache first. If it is not there, ask the database and save the answer with an end time.', 'এক মিনিটে হাজার মানুষ একই প্রশ্ন করলে কাজটি একবার করে উত্তরটি দ্রুত মেমোরিতে রেখে দিন, যেমন Redis-এ। আগে cache-এ দেখুন। না থাকলে ডেটাবেসকে জিজ্ঞেস করুন, আর একটি মেয়াদ দিয়ে উত্তরটি জমা রাখুন।'],
                ['The hard part is old data. Ask: how long may this be wrong? A list of districts can wait a day, a bank balance not a second. When data changes, delete the key. And never share one key for private data.', 'কঠিন অংশটি হলো পুরোনো তথ্য। ভাবুন, এটি কতক্ষণ ভুল থাকলেও চলবে? জেলার তালিকা এক দিন চলে, ব্যাংকের টাকার হিসাব এক সেকেন্ডও নয়। তথ্য বদলালে key-টি মুছে দিন। আর ব্যক্তিগত তথ্যের জন্য সবার একই key কখনো ব্যবহার করবেন না।']],
            example: { code: `async function popularBooks() {
  const saved = await redis.get('books:popular');
  if (saved) return JSON.parse(saved);
  const books = await db.many(SLOW_QUERY);              // 400 ms
  await redis.set('books:popular', JSON.stringify(books), { EX: 60 });
  return books;
}`, note: ['At most about one slow query a minute, unless many requests miss at the same moment.', 'মিনিটে মোটামুটি একবারই ধীর query-টি চলে। তবে মেয়াদ শেষ হওয়ার মুহূর্তে অনেকে একসঙ্গে এলে কয়েকবারও চলতে পারে।'] },
            mistakes: [['Adding a cache before looking for a missing index.', 'Index আছে কি না না দেখেই cache বসানো।'], ['A key such as "profile" without the user id.', 'সঙ্গে user id না দিয়ে শুধু "profile" নামে key রাখা। তখন একজনের তথ্য আরেকজন দেখে ফেলেন।']],
            task: ['List five pages of an online shop. For each one, write how old the data may be and which action must clear the cache.', 'অনলাইন দোকানের পাঁচটি পেজ লিখুন। প্রতিটির তথ্য কতক্ষণ পুরোনো হলেও চলে, আর কোন কাজ হলে cache মুছতে হবে?'], link: 'redis',
            quiz: [{ q: ['The price changed. What must you do with the cache?', 'দাম বদলেছে। Cache-এর কী করবেন?'], right: ['Delete or renew the key', 'Key মুছব বা নতুন করব'], wrong: [['Nothing at all', 'কিছুই না'], ['Restart the database', 'ডেটাবেস আবার চালু করব']], why: ['Otherwise people see the old price until it ends.', 'না মুছলে মেয়াদ শেষ না হওয়া পর্যন্ত মানুষ পুরোনো দামই দেখবেন।'] },
                { q: ['Which data fits a one hour cache?', 'এক ঘণ্টার cache কোথায় মানায়?'], right: ['The list of districts', 'জেলার তালিকা'], wrong: [['The balance of an account', 'অ্যাকাউন্টের টাকা'], ['Free seats in a sale', 'বিক্রির সময় খালি সিট']], why: ['It almost never changes.', 'এটি প্রায় বদলায়ই না।'] }] },
        { id: 'rate-limits', title: ['Rate limits: enough for people, not for robots', 'Rate limit: মানুষের জন্য যথেষ্ট, bot-এর জন্য নয়'], min: 20,
            idea: [['One script can send a thousand logins a second. A rate limit counts requests for each user or address and answers 429 when there are too many. Retry-After says how long to wait.', 'একটি স্ক্রিপ্ট সেকেন্ডে হাজারবার লগইনের চেষ্টা করতে পারে। Rate limit প্রতিটি ইউজার বা ঠিকানা থেকে কতগুলো রিকোয়েস্ট এল তা গোনে, আর বেশি হলে 429 দেয়। কতক্ষণ অপেক্ষা করতে হবে, তা বলে Retry-After।'],
                ['A token bucket is a good model: 10 coins, one new coin each second, each request costs one. Short bursts are fine, long floods are not. Be strict for login and SMS, which cost money or trust, and generous for reading.', 'Token bucket দিয়ে ব্যাপারটি সহজে বোঝা যায়: থলেতে ১০টি কয়েন আছে, প্রতি সেকেন্ডে একটি করে ঢোকে, আর প্রতিটি রিকোয়েস্টে একটি খরচ হয়। হঠাৎ অল্প ভিড় চলে, লম্বা সময়ের ঢল চলে না। লগইন আর SMS-এ কড়া হোন, কারণ সেখানে টাকা আর বিশ্বাসের ব্যাপার আছে। পড়ার কাজে উদার হোন।']],
            example: { code: `HTTP/1.1 429 Too Many Requests
Retry-After: 30

{"error": "Too many tries. Wait 30 seconds."}

/login     5 a minute for each account, 20 for each address
/sms-code  3 an hour for each phone number
/books     100 a minute`, note: ['Counting by account and by address stops two different kinds of attack.', 'অ্যাকাউন্ট ধরে আর ঠিকানা ধরে, দুইভাবে গুনলে দুই ধরনের আক্রমণই ঠেকানো যায়।'] },
            mistakes: [['Counting only by IP address. In a university, thousands share one.', 'শুধু IP দিয়ে গোনা। একটি বিশ্ববিদ্যালয়ে হাজার মানুষের IP একই হতে পারে।'], ['Counting in the memory of each server. Three servers then allow three times as much.', 'প্রতিটি সার্ভারের নিজের মেমোরিতে আলাদা করে গোনা। তিনটি সার্ভার থাকলে তখন তিন গুণ রিকোয়েস্ট পার পেয়ে যায়।']],
            task: ['Write a token bucket in 15 lines: take(key) returns true or false. Test it with a fake clock.', '১৫ লাইনের মধ্যে একটি token bucket লিখুন। take(key) হবে true অথবা false। নকল একটি ঘড়ি দিয়ে সেটি পরীক্ষা করুন।'], link: 'redis',
            quiz: [{ q: ['Which code says "too many requests"?', '“অনেক বেশি request” বোঝায় কোন কোড?'], right: '429', wrong: ['404', '503'], why: ['It is meant for rate limits.', 'এটি rate limit-এর জন্যই।'] },
                { q: ['10 coins, one new per second, all used. How many requests fit in the next 5 seconds?', 'থলের ১০টি কয়েনই শেষ, আর সেকেন্ডে একটি করে আসে। পরের ৫ সেকেন্ডে কয়টি রিকোয়েস্ট যেতে পারবে?'], right: '5', wrong: ['10', '50'], why: ['Five new coins arrive.', 'নতুন পাঁচটি কয়েন আসে।'] }] }
    ],
    'test-deploy': [
        { id: 'api-tests', title: ['Test the API from outside', 'বাইরে থেকে API পরীক্ষা'], min: 25,
            idea: [['The most useful backend test sends a real request to your app and looks at the status, the body and the database. Use a real test database, because a fake one agrees with everything you believe.', 'Backend-এর সবচেয়ে কাজের test আপনার অ্যাপে সত্যিকারের একটি রিকোয়েস্ট পাঠায়, তারপর status, body আর ডেটাবেস দেখে। টেস্টের জন্য আসল একটি ডেটাবেস রাখুন, কারণ নকলটি আপনার সব ভুল ধারণাতেও সায় দেয়।'],
                ['For each route test four things: it works, wrong input, no login, and the thing of someone else. Each test makes its own data, so the order does not matter.', 'প্রতিটি route-এর জন্য চারটি জিনিস পরীক্ষা করুন: ঠিকঠাক কাজ করে, ভুল ইনপুট, লগইন ছাড়া, আর অন্য কারও জিনিস চাওয়া। প্রতিটি test নিজের ডেটা নিজে বানাবে, তাহলে কোনটি আগে চলল তাতে কিছু যায় আসে না।']],
            example: { code: `test('a user cannot read the order of someone else', async () => {
  const mina = await makeUser(), rahim = await makeUser();
  const order = await makeOrder({ customer: rahim });

  const res = await request(app)
    .get('/orders/' + order.id)
    .set('Cookie', await loginCookie(mina));

  expect(res.status).toBe(404);
});`, note: ['This one test guards against the most common API hole.', 'API-র সবচেয়ে পরিচিত ফাঁকটি পাহারা দেয় এই একটি test-ই।'] },
            mistakes: [['Tests that need data from the test before.', 'আগের test-এর রেখে যাওয়া ডেটা ছাড়া চলে না, এমন test লেখা।'], ['Only testing that it answers 200.', 'শুধু 200 আসে কি না দেখা।']],
            task: ['Pick one route of your project and write the four tests. Then break the code on purpose. Does a test turn red?', 'আপনার একটি route বেছে চারটি test লিখুন। তারপর ইচ্ছা করে কোডটি ভাঙুন। কোনো test কি লাল হলো?'], link: 'fso4',
            quiz: [{ q: ['Which test finds a missing owner check?', 'কোডে মালিক দেখার শর্তটি বাদ পড়ে গেছে। কোন test তা ধরবে?'], right: ['User A asks for the order of user B', 'A-র লগইন দিয়ে B-র অর্ডার চাওয়া'], wrong: [['User A asks for an own order', 'A নিজের অর্ডার চাওয়া'], ['A request without login', 'লগইন ছাড়া রিকোয়েস্ট']], why: ['Only this one mixes two people.', 'শুধু এটিতেই দুজন মানুষ আছে।'] },
                { q: ['Your tests pass alone and fail together. Likely reason?', 'Test-টি একা চালালে পাস করে, সবগুলোর সঙ্গে চালালে করে না। কারণ কী হতে পারে?'], right: ['They share data', 'তারা একই ডেটা ব্যবহার করে'], wrong: [['They are too short', 'টেস্ট খুব ছোট'], ['The names are wrong', 'নাম ভুল']], why: ['One test changes what another expects.', 'একটি test যা বদলে রেখে যায়, আরেকটি সেটি আগের মতোই পাবে বলে ধরে নেয়।'] }] },
        { id: 'config-secrets', title: ['Settings and secrets outside the code', 'সেটিং ও গোপন তথ্য কোডের বাইরে'], min: 15,
            idea: [['The same code runs on your laptop, in a test and live. Only the settings differ: database address, keys, port. So read them from environment variables and stop at the start if one is missing.', 'একই কোড চলে আপনার ল্যাপটপে, টেস্টে, আর আসল সাইটেও। আলাদা শুধু সেটিংস: ডেটাবেসের ঠিকানা, key, port। তাই এগুলো environment variable থেকে পড়ুন, আর কোনোটি না পেলে শুরুতেই থেমে যান।'],
                ['A secret in Git is public for ever, even after you delete the line, because history keeps it. If it happens, make a new key first and clean up later. Commit an .env.example with names only.', 'গোপন কিছু একবার Git-এ গেলে ধরে নিন সবাই জেনে গেছেন। লাইনটি মুছলেও history-তে থেকে যায়। এমন হলে আগে নতুন key বানান, পরিষ্কার করবেন পরে। আর repository-তে রাখুন শুধু নাম লেখা একটি .env.example।']],
            example: { code: `// config.js
function need(name) {
  const value = process.env[name];
  if (!value) throw new Error('Missing setting: ' + name);
  return value;
}
export const config = {
  databaseUrl: need('DATABASE_URL'),
  port: Number(process.env.PORT ?? 3000)
};`, note: ['It is better to fail at the start than at midnight with the first payment.', 'মাঝরাতে প্রথম পেমেন্টের সময় ভেঙে পড়ার চেয়ে চালু হওয়ার সময়ই থেমে যাওয়া ভালো।'] },
            mistakes: [['if (host === "my-laptop") in the code.', 'কোডে if (host === "my-laptop") লেখা।'], ['Printing all environment variables to the log.', 'সব environment variable log-এ ছাপা।']],
            task: ['Search the history of one project: git log -p | grep -i "password\\|secret\\|key". Change every real key you find.', 'একটি প্রজেক্টের ইতিহাস খুঁজুন: git log -p | grep -i "password\\|secret\\|key"। আসল কোনো key পেলে বদলে ফেলুন।'], link: 'odinnode',
            quiz: [{ q: ['You pushed a key to a public repository. First step?', 'সবার জন্য খোলা একটি repository-তে key চলে গেছে। সবার আগে কী করবেন?'], right: ['Cancel the key and make a new one', 'Key বাতিল করে নতুন বানানো'], wrong: [['Delete the line', 'লাইনটি মোছা'], ['Make the repository private', 'Repository private করা']], why: ['Someone may already have copied it.', 'কেউ হয়তো এর মধ্যেই নিয়ে নিয়েছে।'] },
                { q: ['What belongs in .env.example?', '.env.example-এ কী থাকবে?'], right: ['The names of the settings without real values', 'আসল মান ছাড়া শুধু নাম'], wrong: [['The live passwords', 'আসল পাসওয়ার্ড'], ['The code', 'কোড']], why: ['Others see what they must fill in.', 'অন্যরা বোঝে কোনগুলো পূরণ করতে হবে।'] }] },
        { id: 'migrations', title: ['Change the database step by step', 'ধাপে ধাপে ডেটাবেস বদলানো'], min: 20,
            idea: [['A migration is a small file that changes the structure of the database. The files are numbered, live in Git and run in order everywhere. So every copy of the database can reach the same shape.', 'Migration হলো ছোট একটি ফাইল, যা ডেটাবেসের গঠন বদলায়। ফাইলগুলোর নম্বর থাকে, Git-এ থাকে, আর সবখানে একই ক্রমে চলে। তাই সব জায়গার ডেটাবেসই দেখতে এক রকম হয়।'],
                ['During a release, old and new code run together for a while. So never rename a column in one step. Add the new one, write to both, copy the old data, switch the reading, and remove the old one in a later release.', 'নতুন ভার্সন ছাড়ার সময় কিছুক্ষণ পুরোনো আর নতুন কোড একসঙ্গে চলে। তাই কলামের নাম কখনো এক ধাপে বদলাবেন না। আগে নতুন কলাম যোগ করুন, দুটিতেই লিখুন, পুরোনো তথ্য কপি করুন, এবার নতুনটি থেকে পড়ুন, আর পরের কোনো ভার্সনে পুরোনোটি বাদ দিন।']],
            example: { code: `Release 1  014_add_phone.sql
  ALTER TABLE users ADD COLUMN phone TEXT;
  code writes to mobile and phone

Release 2  015_copy_phone.sql
  UPDATE users SET phone = mobile WHERE phone IS NULL;
  code reads phone

Release 3  016_drop_mobile.sql
  ALTER TABLE users DROP COLUMN mobile;`, note: ['After each release you can still go one step back.', 'প্রতিটি ধাপের পরেও চাইলে এক ধাপ পেছনে ফেরা যায়।'] },
            mistakes: [['Editing a migration that has already run somewhere.', 'যে migration কোথাও একবার চলে গেছে, সেটি আবার বদলানো।'], ['Dropping a column without a backup you have tested.', 'ব্যাকআপ থেকে সত্যিই ফেরানো যায় কি না তা না দেখেই একটি কলাম মুছে ফেলা।']],
            task: ['Split one column "name" into "first_name" and "last_name" without stopping the app. Write every step.', 'অ্যাপ বন্ধ না রেখে "name" কলামটিকে "first_name" আর "last_name"-এ ভাগ করুন। প্রতিটি ধাপ লিখুন।'], link: 'projects',
            quiz: [{ q: ['Why not rename a column in one release?', 'কলামের নাম এক ভার্সনেই বদলে ফেলা ঠিক নয় কেন?'], right: ['Old code still running would break', 'তখনো চলা পুরোনো কোড ভেঙে যাবে'], wrong: [['SQL cannot rename', 'SQL নাম বদলাতে পারে না'], ['It deletes the rows', 'Row মুছে যায়']], why: ['It asks for a name that is gone.', 'সে এমন নাম খোঁজে যা আর নেই।'] },
                { q: ['Migration 14 has a mistake and already ran live. What now?', '১৪ নম্বর migration-এ ভুল আছে, আর সেটি আসল সাইটে চলেও গেছে। এখন কী করবেন?'], right: ['Write migration 15 that fixes it', 'ঠিক করার জন্য ১৫ নম্বর লিখব'], wrong: [['Edit number 14', '১৪ নম্বরটি বদলাব'], ['Delete number 14', '১৪ নম্বরটি মুছব']], why: ['A file that ran is history.', 'যে ফাইল চলে গেছে, সেটি ইতিহাস।'] }] },
        { id: 'logs-health', title: ['Logs, health checks and containers', 'লগ, health check ও container'], min: 25,
            idea: [['When something breaks at night, logs are all you have. Write one line for each request, with time, method, path, status, duration and a request id. Use JSON, so a tool can search. Never log passwords, tokens or card numbers.', 'রাতে কিছু ভেঙে পড়লে হাতে থাকে শুধু লগ। প্রতিটি রিকোয়েস্টের জন্য এক লাইন লিখুন: সময়, method, path, status, কতক্ষণ লাগল, আর একটি request id। JSON-এ লিখুন, তাহলে টুল দিয়ে খোঁজা যায়। পাসওয়ার্ড, টোকেন বা কার্ডের নম্বর কখনো লগে লিখবেন না।'],
                ['A health check is a small address that says if the app can work. A container packs the app with everything it needs, so it runs the same everywhere. Install the packages before copying the code: then a small code change builds fast.', 'Health check হলো ছোট একটি ঠিকানা, যা বলে দেয় অ্যাপটি কাজ করার মতো অবস্থায় আছে কি না। Container অ্যাপের দরকারি সবকিছু একসঙ্গে ভরে রাখে, তাই সবখানে একই রকম চলে। Package আগে ইনস্টল করুন, কোড কপি করুন পরে। তাহলে কোডে অল্প বদল হলে build দ্রুত হয়।']],
            example: { code: `{"time":"21:14:03","id":"a91f","method":"POST","path":"/orders","status":500,"ms":812}

FROM node:22-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
USER node
CMD ["node", "server.js"]`, note: ['USER node means that a break-in does not start with full rights.', 'USER node লেখা থাকলে কেউ কোনোভাবে ঢুকে পড়লেও শুরুতেই পুরো ক্ষমতা পান না।'] },
            mistakes: [['console.log("here") and "error happened" without any id.', 'কোন রিকোয়েস্টের কথা তা না লিখে শুধু console.log("here") বা “error happened” লেখা।'], ['Copying .env into the image.', 'Image-এর ভেতরে .env কপি করা।']],
            task: ['Pack your API in a container and start it on another computer. Then find one slow request only from the logs.', 'আপনার API-টি container-এ ভরে অন্য একটি কম্পিউটারে চালান। তারপর শুধু লগ দেখে একটি ধীর রিকোয়েস্ট খুঁজে বের করুন।'], link: 'docker',
            quiz: [{ q: ['Why copy package.json before the code?', 'কোডের আগে package.json কপি করা হয় কেন?'], right: ['The install step is reused when only code changes', 'শুধু কোড বদলালে install-এর ধাপটি আর নতুন করে চালাতে হয় না'], wrong: [['The image becomes safer', 'Image নিরাপদ হয়'], ['Node needs it first', 'Node আগে এটি চায়']], why: ['Docker keeps unchanged steps.', 'যে ধাপ বদলায়নি, Docker তা রেখে দেয়।'] },
                { q: ['What helps most to follow one request through the logs?', 'লগে একটি রিকোয়েস্ট শুরু থেকে শেষ পর্যন্ত খুঁজে পেতে সবচেয়ে কাজে লাগে কী?'], right: ['A request id', 'Request id'], wrong: [['A longer message', 'লম্বা বার্তা'], ['The colour', 'রং']], why: ['The same id is in every line of that request.', 'ওই রিকোয়েস্টের প্রতিটি লাইনেই একই id থাকে।'] }] }
    ],
    'bigger-systems': [
        { id: 'job-queues', title: ['Do it later: job queues', 'পরে করুন: job queue'], min: 25,
            idea: [['A person should not wait for an email to be sent. Save a job in a queue, answer at once, and let a worker do it. The queue also smooths a rush: a thousand jobs wait in line instead of breaking the server.', 'ইমেইল যাচ্ছে বলে মানুষকে বসিয়ে রাখা ঠিক নয়। কাজটি একটি queue-তে জমা রাখুন, সঙ্গে সঙ্গে উত্তর দিন, আর পেছনে একটি worker সেটি করুক। হঠাৎ ভিড় হলেও queue সামলে নেয়: হাজারটি কাজ সার্ভার না ভেঙে লাইনে দাঁড়িয়ে থাকে।'],
                ['A worker can stop in the middle, so jobs may run twice. Make them safe to repeat. After a failure wait longer each time: 1, 2, 4, 8 seconds, with a little randomness. After several tries put the job aside, where a person can look at it.', 'Worker মাঝপথে থেমে যেতে পারে, তাই একটি কাজ দুবারও চলতে পারে। এমনভাবে বানান যেন দুবার চললেও ক্ষতি না হয়। ব্যর্থ হলে প্রতিবার একটু বেশি অপেক্ষা করুন: ১, ২, ৪, ৮ সেকেন্ড, সঙ্গে সামান্য এলোমেলো সময়। কয়েকবারেও না হলে কাজটি আলাদা করে রাখুন, যেন একজন মানুষ দেখতে পারেন।']],
            example: { code: `POST /orders      saves the order, adds the job    -> 201 in 40 ms

worker:
  job = take from queue
  if receipt for order 91 was already sent: done
  send the email
  mark receipt 91 as sent
  failed? try again in 2, 4, 8 ... seconds, at most 6 times`, note: ['The check at the start makes a second run mostly harmless. A crash just after sending can still give two emails.', 'শুরুতেই যাচাই করা আছে, তাই দ্বিতীয়বার চললেও সাধারণত ক্ষতি হয় না। তবে ইমেইল পাঠানোর ঠিক পরেই worker থেমে গেলে দুটি ইমেইল চলে যেতে পারে।'] },
            mistakes: [['Trying again at once, for ever. That is an attack on your own service.', 'ব্যর্থ হলে সঙ্গে সঙ্গে, আর অনন্তকাল ধরে চেষ্টা করা। এতে নিজের সার্ভিসকেই আক্রমণ করা হয়।'], ['No alarm when the queue only grows.', 'Queue বেড়েই চলেছে, অথচ কাউকে জানানোর কোনো ব্যবস্থা না রাখা।']],
            task: ['Which actions of a food delivery app can wait, and which cannot? Make two lists with a reason for each.', 'খাবার ডেলিভারির একটি অ্যাপে কোন কাজগুলো পরে করলেও চলে, আর কোনগুলো তখনই করতে হয়? কারণসহ দুটি তালিকা বানান।'], link: 'redis',
            quiz: [{ q: ['Which work belongs in a queue?', 'কোন কাজ queue-তে মানায়?'], right: ['Sending the receipt by email', 'ইমেইলে রসিদ পাঠানো'], wrong: [['Checking the password at login', 'লগইনে পাসওয়ার্ড মেলানো'], ['Checking if the seat is free', 'সিট খালি কি না দেখা']], why: ['Nobody needs it in the same second.', 'ঠিক সেই সেকেন্ডে কারও এটি লাগে না।'] },
                { q: ['Why must a job be safe to repeat?', 'একটি কাজ দুবার চললেও যেন ক্ষতি না হয়, তা কেন দেখতে হয়?'], right: ['A worker can stop after the work but before saying "done"', 'কাজটি শেষ করে “হয়েছে” জানানোর আগেই worker থেমে যেতে পারে'], wrong: [['Queues sort jobs', 'Queue job সাজায়'], ['Jobs are short', 'Job ছোট হয়']], why: ['Then the queue gives the job out again.', 'তখন queue job-টি আবার দেয়।'] }] },
        { id: 'outbox', title: ['The outbox: save and tell, together', 'Outbox: সেভ আর খবর দেওয়া একসঙ্গে'], min: 25,
            idea: [['You save an order and then send a message to the kitchen. If the app stops between the two, the order exists and the kitchen knows nothing. The other order is no better: a message for an order that was never saved.', 'আপনি একটি অর্ডার সেভ করলেন, তারপর রান্নাঘরে খবর পাঠাবেন। মাঝখানে অ্যাপ থেমে গেলে অর্ডার আছে, কিন্তু রান্নাঘর কিছুই জানে না। উল্টো ক্রমে করলেও লাভ নেই: তখন এমন অর্ডারের খবর চলে যেতে পারে, যা সেভই হয়নি।'],
                ['A transaction covers only your own database. So write the message into a table called outbox in the same transaction. A small worker reads the table, sends each message and marks it. It may send twice, so the receiver ignores an id it already knows.', 'Transaction কাজ করে শুধু আপনার নিজের ডেটাবেসে। তাই খবরটিও একই transaction-এ outbox নামে একটি টেবিলে লিখে রাখুন। ছোট একটি worker টেবিলটি পড়ে, একে একে খবর পাঠায়, আর চিহ্ন দিয়ে রাখে। একটি খবর দুবার যেতে পারে, তাই যে পায় সে চেনা id আবার এলে বাদ দেয়।']],
            example: { code: `BEGIN;
INSERT INTO orders (id, total) VALUES (91, 450);
INSERT INTO outbox (id, type, body)
  VALUES ('e-771', 'order.created', '{"order": 91}');
COMMIT;

worker: every second
  SELECT ... FROM outbox WHERE sent_at IS NULL ORDER BY created_at LIMIT 100
  send, then UPDATE outbox SET sent_at = now()`, note: ['Either both rows exist or neither. The message can be late, but not lost.', 'হয় দুটি সারিই থাকবে, নয়তো একটিও না। খবর যেতে দেরি হতে পারে, কিন্তু হারাবে না।'] },
            mistakes: [['Sending the message inside the transaction and then rolling back.', 'Transaction শেষ হওয়ার আগেই খবর পাঠিয়ে দেওয়া, আর তারপর ROLLBACK হয়ে যাওয়া।'], ['A receiver that charges money again for a message it has seen.', 'একই খবর আবার পেয়ে আবার টাকা কাটা।']],
            task: ['Draw the four moments when the app could stop. For each, say what is lost without an outbox and with one.', 'অ্যাপটি থেমে যেতে পারে এমন চারটি মুহূর্ত আঁকুন। প্রতিটিতে outbox না থাকলে কী হারায়, আর থাকলে কী হারায়, লিখুন।'], link: 'projects',
            quiz: [{ q: ['What does the outbox make sure of?', 'Outbox কী নিশ্চিত করে?'], right: ['The order and the message are saved together', 'অর্ডার আর খবর একসঙ্গে সেভ হয়'], wrong: [['The message arrives exactly once', 'খবর ঠিক একবারই পৌঁছায়'], ['The database is faster', 'ডেটাবেস দ্রুত হয়']], why: ['Both rows are in one transaction.', 'দুটি row একই transaction-এ থাকে।'] },
                { q: ['The receiver gets message e-771 a second time. It should', 'একটি সার্ভিস e-771 খবরটি দ্বিতীয়বার পেল। তার কী করা উচিত?'], right: ['ignore it', 'বাদ দেওয়া'], wrong: [['do the work again', 'আবার কাজটি করা'], ['delete the order', 'অর্ডার মুছে ফেলা']], why: ['It has seen this id before.', 'এই id সে আগেই দেখেছে।'] }] },
        { id: 'bottleneck', title: ['Find the one thing that is slow', 'আসল ধীর জায়গাটি খুঁজুন'], min: 25,
            idea: [['A system is as fast as its slowest part. If the database can do 200 orders a second, ten more web servers change nothing. Measure first: processor, memory, database, waiting for others.', 'সবচেয়ে ধীর অংশটি যতটা দ্রুত, পুরো সিস্টেমও ততটাই দ্রুত। ডেটাবেস সেকেন্ডে ২০০টি অর্ডার নিতে পারলে আরও দশটি ওয়েব সার্ভার বসিয়েও লাভ নেই। আগে মাপুন: প্রসেসর, মেমোরি, ডেটাবেস, নাকি অন্য কারও জন্য অপেক্ষা।'],
                ['Averages hide pain. p95 = 2 seconds means that 5 of 100 requests take longer than that. Test with a tool such as k6, on your own system only, and raise the load slowly until something bends. That is your limit.', 'গড় দেখলে কষ্টটা চোখে পড়ে না। p95 = ২ সেকেন্ড মানে ১০০টি রিকোয়েস্টের ৫টিতে এর চেয়েও বেশি সময় লাগে। k6-এর মতো টুল দিয়ে পরীক্ষা করুন, তবে শুধু নিজের সিস্টেমে। চাপ আস্তে আস্তে বাড়ান, যতক্ষণ না কিছু একটা হাঁপাতে শুরু করে। সেটিই আপনার সীমা।']],
            example: { code: `Made-up test: 50 users   p95 120 ms
             200 users   p95 180 ms
             400 users   p95 2,900 ms   <- something bends here

web server processor  35 %
database processor    98 %   <- the bottleneck
slowest query: orders by customer, no index`, note: ['One index can help more here than ten new servers.', 'এখানে দশটি নতুন সার্ভারের চেয়ে একটি index-ই হয়তো বেশি কাজে লাগবে।'] },
            mistakes: [['Buying servers before reading EXPLAIN.', 'EXPLAIN না পড়েই সার্ভার কেনা।'], ['Testing a live site or a site that is not yours.', 'মানুষ ব্যবহার করছেন এমন সাইটে, বা অন্যের সাইটে, চাপ দিয়ে পরীক্ষা করা।']],
            task: ['Run a small load test on your own laptop API. Find the number of users where p95 passes one second, and say why.', 'নিজের ল্যাপটপে চলা API-তে ছোট একটি load test চালান। কতজন হলে p95 এক সেকেন্ড ছাড়িয়ে যায়, আর কেন, খুঁজে বের করুন।'], link: 'bootdev',
            quiz: [{ q: ['p95 is 800 ms. What does it mean?', 'p95 হলো ৮০০ ms। মানে কী?'], right: ['95 of 100 requests need 800 ms or less', '১০০টির মধ্যে ৯৫টিতে ৮০০ ms বা কম লাগে'], wrong: [['The average is 800 ms', 'গড় ৮০০ ms'], ['95 requests failed', '৯৫টি রিকোয়েস্ট ব্যর্থ']], why: ['The other five are slower.', 'বাকি পাঁচটি আরও ধীর।'] },
                { q: ['Database at 98 %, web servers at 35 %. What do you do first?', 'ডেটাবেস ৯৮ % ব্যস্ত, ওয়েব সার্ভার ৩৫ %। সবার আগে কী করবেন?'], right: ['Look at the slowest queries', 'সবচেয়ে ধীর query দেখব'], wrong: [['Add web servers', 'ওয়েব সার্ভার বাড়াব'], ['Make the images smaller', 'ছবি ছোট করব']], why: ['The limit is in the database.', 'সীমাটা ডেটাবেসে।'] }] },
        { id: 'monolith-services', title: ['One app or many services?', 'একটি অ্যাপ, না অনেক সার্ভিস?'], min: 20,
            idea: [['A monolith is one app with one database. It is easy to test, to change and to run. Services split it, so teams can work and release alone. The price is high: the network fails, data is spread out, and one bug crosses five logs.', 'Monolith মানে একটি অ্যাপ আর একটি ডেটাবেস। এটি পরীক্ষা করা, বদলানো আর চালানো সহজ। আলাদা আলাদা সার্ভিসে ভাগ করলে প্রতিটি দল নিজের মতো কাজ করতে আর ছাড়তে পারে। তবে দামটা বেশি: নেটওয়ার্ক ব্যর্থ হয়, তথ্য ছড়িয়ে থাকে, আর একটি বাগ খুঁজতে পাঁচ জায়গার লগ দেখতে হয়।'],
                ['Start with one app and clear modules inside. Split a part when you can name the reason: a different load, a different team, or stricter safety. An API that others use needs a version, so old clients do not break.', 'শুরু করুন একটি অ্যাপ দিয়ে, যার ভেতরে ভাগগুলো পরিষ্কার। একটি অংশ আলাদা করুন তখনই, যখন কারণটি বলতে পারবেন: চাপ আলাদা, দল আলাদা, বা নিরাপত্তা আরও কড়া হওয়া দরকার। আর অন্যরা ব্যবহার করেন এমন API-তে ভার্সন রাখুন, যেন পুরোনো client-এর কাজ না ভাঙে।']],
            example: { code: `shop/
  orders/     only orders touches the orders tables
  payments/   others call payments.charge(), never its tables
  catalog/

Later, with a reason: image resizing leaves first,
because it needs ten times more processor than the rest.

/v1/orders keeps working while /v2/orders is new`, note: ['Clean modules today make a split cheap tomorrow.', 'আজ ভেতরের ভাগগুলো পরিষ্কার রাখলে কাল আলাদা করা সহজ হবে।'] },
            mistakes: [['Ten services for a team of three.', 'তিনজনের দলে দশটি সার্ভিস।'], ['Two services that write to the same tables.', 'দুটি সার্ভিস একই টেবিলে লেখা।']],
            task: ['Take an app you know. Draw its modules and one arrow for each call between them. Which module would you split first, and why?', 'চেনা একটি অ্যাপ নিন। তার ভাগগুলো আঁকুন, আর কোনটি কাকে ডাকে তা তীর দিয়ে দেখান। আলাদা করতে হলে আগে কোনটি করতেন, আর কেন?'], link: 'projects',
            quiz: [{ q: ['Three students start a new product. Best start?', 'তিনজন ছাত্র নতুন একটি প্রোডাক্ট বানানো শুরু করছেন। কীভাবে শুরু করা ভালো?'], right: ['One app with clear modules', 'পরিষ্কার ভাগসহ একটি অ্যাপ'], wrong: [['Twelve services', 'বারোটি সার্ভিস'], ['One service for each table', 'প্রতি টেবিলে একটি সার্ভিস']], why: ['They will change everything many times.', 'তাঁরা অনেকবার সবকিছু বদলাবেন।'] },
                { q: ['Which is a good reason to split?', 'আলাদা করার ভালো কারণ কোনটি?'], right: ['One part needs far more processor than the rest', 'এক অংশের processor অনেক বেশি লাগে'], wrong: [['It looks modern', 'আধুনিক দেখায়'], ['The folder has many files', 'ফোল্ডারে অনেক ফাইল']], why: ['Then you can grow only that part.', 'তখন শুধু সেই অংশ বাড়ানো যায়।'] }] }
    ]
});
