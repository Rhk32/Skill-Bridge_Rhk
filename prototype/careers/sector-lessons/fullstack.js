// Lessons of the full-stack sector. Format: careers/sector-lessons.js.
SectorLessons.add('fullstack', {
    'one-feature': [
        { id: 'three-layers', title: ['Page, API, database: who does what', 'পাতা, API, database: কার কী কাজ'], min: 20,
            idea: [['Every feature lives in three places. The page shows and asks. The API decides and protects. The database remembers and keeps the last rules. Press "Save review" and the same words travel through all three.', 'প্রতিটি feature তিন জায়গায় থাকে। পাতা দেখায় আর জিজ্ঞেস করে। API সিদ্ধান্ত নেয় ও পাহারা দেয়। Database মনে রাখে আর শেষ নিয়মগুলো ধরে রাখে। “Save review” চাপলে একই লেখা তিনটির ভেতর দিয়েই যায়।'],
                ['Most confusion comes from putting work in the wrong place. The price of an order is worked out by the API, because the page can be changed by its user. The colour of an error is a job for the page. A unique email is a job for the database.', 'ভুল জায়গায় কাজ রাখলেই বেশি গোলমাল হয়। Order-এর দাম হিসাব করবে API, কারণ পাতা যে কেউ নিজের ব্রাউজারে বদলাতে পারে। Error-এর রং পাতার কাজ। একই email দুবার না ঢোকা database-এর কাজ।']],
            example: { code: `Page:     "Your rating" 4 stars, text, button
          sends {"bookId": 7, "stars": 4, "text": "Lovely"}
API:      logged in? stars 1 to 5? read the book?
          adds user_id from the session
Database: UNIQUE (user_id, book_id), CHECK (stars BETWEEN 1 AND 5)
          returns the new row`, note: ['user_id does not come from the page. The API adds it.', 'user_id পাতা থেকে আসে না। API নিজে যোগ করে।'] },
            mistakes: [['Sending the total price from the page and believing it.', 'পাতা থেকে মোট দাম পাঠিয়ে সেটিই বিশ্বাস করা।'], ['Letting the page talk to the database directly with a secret key.', 'গোপন key দিয়ে পাতা থেকে সরাসরি database-এ যাওয়া।']],
            task: ['Take "like a photo" from any app. Write what each of the three layers does, in three lines each.', 'যেকোনো অ্যাপের “ছবিতে like দেওয়া” নিন। তিন স্তরের কোনটি কী করে, প্রতিটি তিন লাইনে লিখুন।'], link: 'fso',
            quiz: [{ q: ['Where is the discount worked out?', 'ছাড়ের হিসাব কোথায় হবে?'], right: ['In the API', 'API-তে'], wrong: [['In the page only', 'শুধু পাতায়'], ['In the CSS', 'CSS-এ']], why: ['The page can be changed by the person who uses it.', 'যিনি পাতা ব্যবহার করেন, তিনি সেটি বদলাতে পারেন।'] },
                { q: ['One review per person and book. Which layer makes it certain?', 'একজনের এক বইয়ে একটিই review। কোন স্তর নিশ্চিত করে?'], right: ['The database with UNIQUE', 'Database, UNIQUE দিয়ে'], wrong: [['The page with a hidden button', 'পাতা, বোতাম লুকিয়ে'], ['The router', 'Router']], why: ['Two requests at once can pass every other check.', 'একসঙ্গে আসা দুটি request অন্য সব যাচাই পার হয়ে যেতে পারে।'] }] },
        { id: 'thin-slice', title: ['Build a thin slice first', 'আগে একটি পাতলা টুকরো বানান'], min: 20,
            idea: [['Beginners build all tables, then all routes, then all pages. For weeks nothing works. Build one thin slice instead: one button, one route, one table, ugly but working from end to end. Then add the next slice.', 'নতুনরা আগে সব table, তারপর সব route, তারপর সব পাতা বানায়। কয়েক সপ্তাহ কিছুই চলে না। এর বদলে একটি পাতলা টুকরো বানান: একটি বোতাম, একটি route, একটি table। দেখতে খারাপ হোক, শুরু থেকে শেষ পর্যন্ত চলুক। তারপর পরের টুকরো।'],
                ['A slice finds the hard surprises early: the login that does not pass, the date that shifts, the server that will not start. It can also be shown to a person on day two. Order the slices by risk, not by comfort.', 'টুকরো আগেভাগেই কঠিন সমস্যা দেখায়: login পৌঁছায় না, তারিখ সরে যায়, server চালু হয় না। দ্বিতীয় দিনেই কাউকে দেখানোও যায়। যেটিতে ঝুঁকি বেশি সেটি আগে করুন, যেটি সহজ সেটি নয়।']],
            example: { code: `Book club app
Slice 1  show a list of books from the database      day 1
Slice 2  add a review, no login yet, name typed by hand
Slice 3  real login
Slice 4  edit and delete my own review
Slice 5  make it pretty, empty and error states`, note: ['After slice 1 every tool is already connected and online.', 'প্রথম টুকরোর পরেই সব টুল জোড়া লেগে যায়, অ্যাপ online-ও থাকে।'] },
            mistakes: [['Three weeks of design for a login page.', 'Login পাতার ডিজাইনেই তিন সপ্তাহ।'], ['A slice that ends at the API: "only the page is missing".', '“শুধু পাতাটা বাকি”, API পর্যন্ত এসে থেমে যাওয়া টুকরো।']],
            task: ['Cut your project idea into five slices. Each must be something a friend can click. Build the first one today.', 'আপনার প্রজেক্টের ভাবনা পাঁচ টুকরো করুন। প্রতিটি যেন বন্ধু চাপ দিয়ে দেখতে পারে। প্রথমটি আজই বানান।'], link: 'cs50w',
            quiz: [{ q: ['Which is a thin slice?', 'কোনটি পাতলা টুকরো?'], right: ['One form that saves one note and shows it', 'একটি form, যা একটি নোট সেভ করে দেখায়'], wrong: [['All database tables', 'সব database table'], ['The design of every page', 'সব পাতার ডিজাইন']], why: ['It goes through all layers.', 'এটি সব স্তরের ভেতর দিয়ে যায়।'] },
                { q: ['Which slice comes early?', 'কোন টুকরো আগে করবেন?'], right: ['The one with the biggest unknown', 'যেটিতে অজানা সবচেয়ে বেশি'], wrong: [['The easiest one', 'সবচেয়ে সহজটি'], ['The footer', 'Footer']], why: ['Bad news is cheap on day two.', 'খারাপ খবর দ্বিতীয় দিনে পেলে ক্ষতি কম।'] }] },
        { id: 'network-panel', title: ['Watch the conversation in the Network panel', 'Network-এ কথাবার্তা দেখুন'], min: 20,
            idea: [['When something fails between page and API, do not guess. Open DevTools, Network, and press the button. Is there a request at all? No: the problem is in the page. Yes: click it and read.', 'পাতা আর API-র মাঝে কিছু কাজ না করলে আন্দাজ করবেন না। DevTools-এ Network খুলে বোতাম চাপুন। Request গেছে? না গেলে সমস্যা পাতায়। গেলে সেটিতে চাপ দিয়ে পড়ুন।'],
                ['Check in this order: address and method, status, what was sent (Payload), what came back (Response), how long it took (Timing). "Copy as cURL" lets you repeat the same request without the page, so you know which side is wrong.', 'এই ক্রমে দেখুন: ঠিকানা ও method, status, কী গেল (Payload), কী এল (Response), কত সময় লাগল (Timing)। “Copy as cURL” দিয়ে পাতা ছাড়াই একই request পাঠানো যায়। তখন বোঝা যায় ভুল কোন দিকে।']],
            example: { code: `POST /api/reviews      422      64 ms
Payload   {"bookId": "7", "stars": 4}
Response  {"fields": {"bookId": "must be a number"}}

The page sends text "7", the API wants the number 7.`, note: ['Two minutes of reading, and no change to a wrong file.', 'দুই মিনিট পড়লেই হলো। ভুল ফাইলে হাত দিতে হয়নি।'] },
            mistakes: [['Changing the backend before looking at the payload.', 'Payload না দেখেই backend বদলানো।'], ['Sharing a copied cURL with your login cookie inside.', 'Login cookie-সহ cURL অন্যকে পাঠানো।']],
            task: ['On your own app, cause a 404, a 422 and a lost network. Describe how each one looks in the panel.', 'নিজের অ্যাপে একটি 404, একটি 422 আর নেটওয়ার্ক চলে যাওয়া ঘটান। Network-এ প্রতিটি কেমন দেখায়, লিখুন।'], link: 'network',
            quiz: [{ q: ['You press Save and no request appears. Where is the bug?', 'Save চাপলেন, কোনো request দেখা গেল না। Bug কোথায়?'], right: ['In the page', 'পাতায়'], wrong: [['In the database', 'Database-এ'], ['In the API', 'API-তে']], why: ['The API was never asked.', 'API-কে তো কিছু বলাই হয়নি।'] },
                { q: ['Where do you see what the page sent?', 'পাতা কী পাঠাল, কোথায় দেখবেন?'], right: 'Payload', wrong: ['Response', 'Timing'], why: ['Response is what came back.', 'Response হলো যা ফেরত এল।'] }] },
        { id: 'one-language', title: ['Choose a stack and keep it small', 'Stack বাছুন, ছোট রাখুন'], min: 15,
            idea: [['A stack is the set of tools for all layers, for example React, Node and PostgreSQL. Any well-known set can build your project. Choose what many people use, has good documents, and you can explain. Then stay with it for a year.', 'Stack মানে সব স্তরের টুলের সেট, যেমন React, Node আর PostgreSQL। পরিচিত যেকোনো সেট দিয়েই আপনার প্রজেক্ট হবে। যেটি অনেকে ব্যবহার করে, ভালো লেখা আছে, আর আপনি বুঝিয়ে বলতে পারেন, সেটি নিন। তারপর এক বছর সেটিতেই থাকুন।'],
                ['A framework such as Next.js puts page and server in one project. That is handy, but learn what runs where. Every extra tool must earn its place: another thing to learn, update and repair at night.', 'Next.js-এর মতো framework পাতা আর server এক প্রজেক্টে রাখে। সুবিধা অনেক, তবে কোন কোড কোথায় চলে তা জেনে নিন। প্রতিটি বাড়তি টুলের দাম আছে: শিখতে হয়, update করতে হয়, রাতে সারাতেও হয়।']],
            example: { code: `Small shop, one student, six weeks

Need                    Choice              Not now
pages and API           Next.js             separate services
data                    PostgreSQL          MongoDB as well
login                   a proven library    own login system
pictures                file storage        own image server
search                  SQL ILIKE           Elasticsearch`, note: ['The last column is as important as the middle one.', 'শেষের কলামটিও মাঝেরটির মতোই জরুরি।'] },
            mistakes: [['Changing the stack in the third week because of a video.', 'একটি ভিডিও দেখে তৃতীয় সপ্তাহে stack বদলানো।'], ['Writing your own password system for a real product.', 'আসল product-এ নিজে password system বানানো।']],
            task: ['Fill in the table above for your own project. Give one reason for each choice, and one for each "not now".', 'ওপরের ছকটি নিজের প্রজেক্টের জন্য পূরণ করুন। প্রতিটি বাছাই আর প্রতিটি “এখন নয়”-এর একটি কারণ দিন।'], link: 'odin',
            quiz: [{ q: ['Best reason to choose a tool for a first product?', 'প্রথম product-এ টুল বাছার ভালো কারণ?'], right: ['Well known, well documented, and I can explain it', 'পরিচিত, ভালো লেখা আছে, আমি বোঝাতে পারি'], wrong: [['It came out last week', 'গত সপ্তাহে এসেছে'], ['It has the nicest logo', 'লোগো সুন্দর']], why: ['You will get help when you are stuck.', 'আটকে গেলে সাহায্য পাবেন।'] },
                { q: ['A shop with 200 products needs search. Start with', '২০০ পণ্যের দোকানে search লাগবে। শুরু করুন'], right: ['a simple SQL search', 'সহজ SQL দিয়ে'], wrong: [['a search cluster', 'আলাদা search cluster দিয়ে'], ['an AI model', 'AI model দিয়ে']], why: ['200 rows are nothing for a database.', 'Database-এর কাছে ২০০ row কিছুই না।'] }] }
    ],
    contract: [
        { id: 'api-contract', title: ['Write the contract before the code', 'কোডের আগে চুক্তি লিখুন'], min: 20,
            idea: [['Two people build one feature, one the page, one the API. If they do not agree first, one says "userName" and the other "name". A contract writes down the path, the fields with their types, and every error.', 'এক feature দুজন বানাচ্ছেন, একজন পাতা, একজন API। আগে ঠিক না করলে একজন লেখেন "userName", আরেকজন "name"। চুক্তিতে লেখা থাকে path, প্রতিটি ঘরের নাম ও type, আর সব error।'],
                ['Now both can work at the same time: the page uses a made-up answer in the agreed shape. OpenAPI is a common way to write this down. Tools can turn it into documents, types and tests.', 'এখন দুজন একসঙ্গে কাজ করতে পারেন। পাতা চুক্তির মতো বানানো উত্তর দিয়ে চলে। এটি লেখার পরিচিত উপায় OpenAPI। এ থেকে টুল দিয়ে document, type আর test বানানো যায়।']],
            example: { code: `POST /api/reviews
Send:   { bookId: number, stars: 1..5, text: string up to 1000 }
201:    { id: number, stars: number, text: string,
          author: { id: number, name: string }, createdAt: string }
401:    not logged in
409:    you already reviewed this book
422:    { fields: { [name]: string } }`, note: ['Ten lines, and three quarrels less.', 'মাত্র দশ লাইন, তাতে তিনটি ঝগড়া কম।'] },
            mistakes: [['A contract without the errors.', 'চুক্তিতে error-এর কথা না রাখা।'], ['Changing a field in the API and telling nobody.', 'API-র একটি ঘর বদলে কাউকে না জানানো।']],
            task: ['Write the contract for "book a seat". Give it to a friend: can they build the page without asking you?', '“সিট book করা”-র চুক্তি লিখুন। বন্ধুকে দিন: আপনাকে না জিজ্ঞেস করে সে কি পাতাটি বানাতে পারবে?'], link: 'openapi',
            quiz: [{ q: ['What must a contract also contain?', 'চুক্তিতে আর কী থাকতেই হবে?'], right: ['The possible errors', 'সম্ভাব্য error'], wrong: [['The names of the tables', 'Table-এর নাম'], ['The colours of the page', 'পাতার রং']], why: ['The page must show something for each one.', 'প্রতিটির জন্য পাতাকে কিছু দেখাতে হয়।'] },
                { q: ['The API is not ready. The page developer can', 'API তৈরি হয়নি। যিনি পাতা বানান তিনি'], right: ['use a made-up answer in the agreed shape', 'চুক্তির মতো বানানো উত্তর দিয়ে কাজ করতে পারেন'], wrong: [['only wait', 'শুধু অপেক্ষা করতে পারেন'], ['choose own field names', 'নিজের মতো নাম দিতে পারেন']], why: ['Later the real answer fits.', 'পরে আসল উত্তরও মিলে যায়।'] }] },
        { id: 'row-to-response', title: ['A row is not an answer', 'Database-এর row সরাসরি উত্তর নয়'], min: 20,
            idea: [['A users row holds the password hash, the phone, notes of the staff. If you send the row as it is, you send all of that. The page may not show it, but the Network panel does. Build the answer by hand, field by field.', 'users-এর row-তে থাকে password hash, ফোন, কর্মীদের লেখা নোট। Row যেমন আছে তেমন পাঠালে সবই চলে যায়। পাতা না দেখালেও Network-এ দেখা যায়। উত্তরটি নিজে বানান, এক এক ঘর করে।'],
                ['This also protects you from change. The column cust_nm can get a new name while the API still says name. Give public and private views their own functions, because I may see my own phone number and you may not.', 'এতে ভবিষ্যতের বদল থেকেও বাঁচা যায়। কলাম cust_nm-এর নাম বদলালেও API-তে name-ই থাকে। সবার জন্য আর নিজের জন্য আলাদা function রাখুন। আমার ফোন নম্বর আমি দেখব, আপনি নন।']],
            example: { code: `const publicUser = row => ({
  id: row.id,
  name: row.cust_nm,
  joined: row.created_at.toISOString().slice(0, 10)
});
const ownProfile = row => ({ ...publicUser(row), phone: row.phone });

res.json(rows.map(publicUser));`, note: ['A new secret column stays secret, because nobody listed it.', 'নতুন গোপন কলাম এলেও গোপনই থাকে, কারণ তালিকায় তার নাম নেই।'] },
            mistakes: [['delete row.password and hope that nothing else is secret.', 'delete row.password করে ভাবা যে আর গোপন কিছু নেই।'], ['SELECT * all the way to the browser.', 'SELECT * করে সোজা ব্রাউজারে পাঠানো।']],
            task: ['Open the Network panel on your own app. Read every field of one answer. Which ones does the page never use?', 'নিজের অ্যাপে Network খুলুন। একটি উত্তরের প্রতিটি ঘর পড়ুন। পাতা কোনগুলো কখনো ব্যবহার করে না?'], link: 'realworld',
            quiz: [{ q: ['Which way is safest?', 'কোনটি সবচেয়ে নিরাপদ?'], right: ['List the fields that go out', 'যা যাবে তার তালিকা করা'], wrong: [['Delete the fields that must not go out', 'যা যাবে না তা মোছা'], ['Hide the fields with CSS', 'CSS দিয়ে লুকানো']], why: ['New columns are left out by themselves.', 'নতুন কলাম নিজে থেকেই বাদ থাকে।'] },
                { q: ['The page does not show the phone number, but the API sends it. Is that a leak?', 'পাতা ফোন নম্বর দেখায় না, কিন্তু API পাঠায়। তথ্য কি ফাঁস হচ্ছে?'], right: ['Yes', 'হ্যাঁ'], wrong: [['No', 'না'], ['Only on phones', 'শুধু ফোনে']], why: ['Anyone can read the answer in DevTools.', 'DevTools-এ যে কেউ উত্তরটি পড়তে পারে।'] }] },
        { id: 'dates-money', title: ['Dates and money across the layers', 'তারিখ ও টাকা, সব স্তরে'], min: 20,
            idea: [['0.1 + 0.2 is 0.30000000000000004 in JavaScript. So keep money as a whole number of paisa: 1250 means 12.50 taka. Divide only when you show it. Say it in the name: totalPaisa.', 'JavaScript-এ 0.1 + 0.2 হয় 0.30000000000000004। তাই টাকা রাখুন পয়সায়, পূর্ণ সংখ্যায়: 1250 মানে ১২.৫০ টাকা। শুধু দেখানোর সময় ভাগ করুন। নামেই বলে দিন: totalPaisa।'],
                ['A moment is saved in UTC and shown in the time zone of the person: 14:00 UTC is 20:00 in Dhaka. A birthday is not a moment. Send it as plain text, "2005-03-26", or it can slip by a day somewhere.', 'কোনো মুহূর্ত রাখুন UTC-তে, দেখান মানুষের এলাকার সময়ে: 14:00 UTC মানে ঢাকায় রাত ৮টা। জন্মদিন কোনো মুহূর্ত নয়। সেটি সাধারণ লেখা হিসেবে পাঠান, "2005-03-26"। না হলে কোথাও এক দিন সরে যেতে পারে।']],
            example: { code: `{ "totalPaisa": 125000, "createdAt": "2026-12-27T14:00:00Z",
  "birthday": "2005-03-26" }

new Intl.NumberFormat('bn-BD', { style: 'currency', currency: 'BDT' })
  .format(125000 / 100);

new Date(createdAt).toLocaleString('bn-BD', { timeZone: 'Asia/Dhaka' });`, note: ['The Z at the end means UTC. Without it, each computer may read its own time.', 'শেষের Z মানে UTC। এটি না থাকলে প্রতিটি কম্পিউটার নিজের সময় ধরে নিতে পারে।'] },
            mistakes: [['Money as a float in the database.', 'Database-এ টাকা float হিসেবে রাখা।'], ['new Date("2005-03-26") for a birthday, shown in New York as 25 March.', 'জন্মদিনে new Date("2005-03-26")। New York-এ তখন ২৫ মার্চ দেখায়।']],
            task: ['Split 100 taka between three people in paisa. Who gets the extra one? Write the rule and a test.', '১০০ টাকা তিনজনের মধ্যে পয়সায় ভাগ করুন। বাড়তি এক পয়সা কে পাবে? নিয়ম আর test লিখুন।'], link: 'realworld',
            quiz: [{ q: ['How do you store 99.50 taka?', '৯৯.৫০ টাকা কীভাবে রাখবেন?'], right: '9950', wrong: ['99.5', '"99.50 tk"'], why: ['Whole numbers add up exactly.', 'পূর্ণ সংখ্যার যোগে ভুল হয় না।'] },
                { q: ['10:00 UTC in Dhaka is', '10:00 UTC মানে ঢাকায়'], right: '16:00', wrong: ['04:00', '10:00'], why: ['Dhaka is six hours ahead.', 'ঢাকা ছয় ঘণ্টা এগিয়ে।'] }] },
        { id: 'change-safely', title: ['Change the contract without breaking people', 'কাউকে না ভেঙে চুক্তি বদলানো'], min: 20,
            idea: [['Old pages stay open in tabs for days, and old phone apps for months. So the API must serve old and new at once. Adding a field is safe, if clients ignore what they do not know. Removing, renaming or changing a type breaks.', 'পুরোনো পাতা কয়েক দিন tab-এ খোলা থাকে, পুরোনো ফোনের অ্যাপ কয়েক মাস চলে। তাই API-কে পুরোনো-নতুন দুটিকেই সামলাতে হয়। নতুন ঘর যোগ করা নিরাপদ, যদি client অচেনা ঘর বাদ দেয়। ঘর মোছা, নাম বা type বদলানো ভাঙে।'],
                ['Use three steps. Add the new field beside the old one. Move every client to it and watch who still uses the old. Remove it when nobody does. Real breaks go to a new version, such as /v2.', 'তিন ধাপে করুন। পুরোনো ঘরের পাশে নতুনটি যোগ করুন। সব client নতুনটিতে আনুন, আর দেখুন কে এখনো পুরোনোটি নেয়। কেউ না নিলে মুছুন। সত্যিই ভাঙতে হলে নতুন version দিন, যেমন /v2।']],
            example: { code: `Step 1  { "name": "Mina Akter", "firstName": "Mina", "lastName": "Akter" }
Step 2  pages use firstName and lastName, log every use of name
Step 3  no use for 30 days: remove "name"`, note: ['For a while the answer says the same thing twice. That is the price of calm.', 'কিছুদিন উত্তরে একই কথা দুবার থাকে। শান্তিতে বদলানোর এটুকুই দাম।'] },
            mistakes: [['Making an optional field required.', 'ঐচ্ছিক ঘরকে হঠাৎ বাধ্যতামূলক করা।'], ['Thinking that page and API are released in the same second.', 'ভাবা যে পাতা আর API একই সেকেন্ডে বদলায়।']],
            task: ['Your API sends price: 250 in taka. Plan the change to pricePaisa: 25000 in three steps, with a check for each.', 'আপনার API টাকায় price: 250 পাঠায়। এটিকে pricePaisa: 25000 করার তিন ধাপ লিখুন, প্রতিটির সঙ্গে একটি যাচাই।'], link: 'openapi',
            quiz: [{ q: ['Which change is safe for old clients?', 'পুরোনো client-এর জন্য কোন বদল নিরাপদ?'], right: ['A new extra field in the answer', 'উত্তরে নতুন বাড়তি ঘর'], wrong: [['price from number to text', 'price সংখ্যা থেকে লেখা করা'], ['A new required field in the request', 'Request-এ নতুন বাধ্যতামূলক ঘর']], why: ['Old clients simply do not read it.', 'পুরোনো client সেটি পড়েই না।'] },
                { q: ['When may you remove the old field?', 'পুরোনো ঘর কখন মুছবেন?'], right: ['When the logs show that nobody uses it', 'Log-এ যখন দেখা যায় কেউ নেয় না'], wrong: [['As soon as the new one works', 'নতুনটি চললেই'], ['On the first of the month', 'মাসের প্রথম দিনে']], why: ['Measure instead of hoping.', 'আশা নয়, মেপে দেখুন।'] }] }
    ],
    connect: [
        { id: 'four-states', title: ['Loading, empty, error, ready', 'আসছে, খালি, error, তৈরি'], min: 20,
            idea: [['Every screen with data has four states. Loading: tell people to wait. Empty: it worked, but there is nothing yet, so show the first step. Error: say what happened and offer another try. Ready: the design you drew.', 'Data আছে এমন প্রতিটি স্ক্রিনের চারটি অবস্থা। আসছে: অপেক্ষা করতে বলুন। খালি: কাজ হয়েছে, কিন্তু এখনো কিছু নেই, তাই প্রথম ধাপ দেখান। Error: কী হলো বলুন, আবার চেষ্টার সুযোগ দিন। তৈরি: যে ডিজাইন আপনি এঁকেছেন।'],
                ['Keep the state as one word, not three booleans. With isLoading, isError and data you can reach the nonsense "loading and failed at once". With one status you cannot.', 'অবস্থাটি রাখুন এক শব্দে, তিনটি boolean-এ নয়। isLoading, isError আর data আলাদা থাকলে “আসছে আবার ব্যর্থও”, এমন অসম্ভব অবস্থা হয়ে যায়। একটি status থাকলে হয় না।']],
            example: { code: `const [view, setView] = useState({ status: 'loading' });

if (view.status === 'loading') return <p role="status">Loading reviews...</p>;
if (view.status === 'error')   return <Retry onClick={load} />;
if (view.reviews.length === 0) return <p>No reviews yet. Write the first one.</p>;
return <ReviewList items={view.reviews} />;`, note: ['Empty is not an error. It is an invitation.', 'খালি মানে error নয়, এটি একটি আমন্ত্রণ।'] },
            mistakes: [['A spinner that turns for ever after an error.', 'Error হওয়ার পরেও অনন্তকাল ঘুরতে থাকা spinner।'], ['Showing "No reviews" while they are still loading.', 'এখনো আসছে, অথচ “কোনো review নেই” দেখানো।']],
            task: ['Set the network to Slow in DevTools, then to Offline. Take a picture of all four states of one page of yours.', 'DevTools-এ নেটওয়ার্ক আগে Slow, তারপর Offline করুন। আপনার একটি পাতার চারটি অবস্থার ছবি তুলুন।'], link: 'fso2',
            quiz: [{ q: ['The API answers 200 with []. Which state?', 'API 200 দিয়ে [] পাঠাল। কোন অবস্থা?'], right: ['Empty', 'খালি'], wrong: [['Error', 'Error'], ['Loading', 'আসছে']], why: ['The request worked. There is just nothing yet.', 'Request কাজ করেছে, শুধু এখনো কিছু নেই।'] },
                { q: ['Why one status word instead of three booleans?', 'তিনটি boolean-এর বদলে একটি status কেন?'], right: ['Impossible mixes cannot happen', 'অসম্ভব মিশ্রণ আর হয় না'], wrong: [['It is faster', 'দ্রুত চলে'], ['React demands it', 'React এটাই চায়']], why: ['A single value is only one thing at a time.', 'একটি মান একসময়ে একটিই হয়।'] }] },
        { id: 'fetch-errors', title: ['fetch does not fail on 500', '500 এলেও fetch ব্যর্থ হয় না'], min: 20,
            idea: [['For fetch, any answer is a success, also 404 and 500. Only a broken network throws. So write one small helper for the whole app that checks ok, reads the body safely and throws a useful error.', 'fetch-এর কাছে যেকোনো উত্তরই সফল, 404 ও 500-ও। শুধু নেটওয়ার্ক কাজ না করলে error আসে। তাই পুরো অ্যাপের জন্য একটি ছোট helper লিখুন, যা ok দেখে, body সাবধানে পড়ে, আর কাজের error দেয়।'],
                ['Different failures need different reactions. 401: go to login. 422: show the messages at the fields. 429 or 503: wait and try again. No network: say so. An endless wait is a failure too, so set a time limit.', 'ব্যর্থতা আলাদা হলে কাজও আলাদা। 401: login-এ নিন। 422: ঘরের পাশে বার্তা দেখান। 429 বা 503: একটু পরে আবার চেষ্টা। নেটওয়ার্ক নেই: সেটিই বলুন। অনন্ত অপেক্ষাও ব্যর্থতা, তাই সময়সীমা দিন।']],
            example: { code: `async function api(path, options = {}) {
  const res = await fetch('/api' + path, {
    signal: AbortSignal.timeout(10000), ...options });
  const body = await res.json().catch(() => null);
  if (!res.ok) throw Object.assign(
    new Error(body?.error ?? 'Request failed'),
    { status: res.status, fields: body?.fields });
  return body;
}`, note: ['A proxy may answer with an HTML page. The catch keeps that from crashing you.', 'মাঝের কোনো server HTML পাতা পাঠাতে পারে। catch থাকায় তাতেও অ্যাপ ভাঙে না।'] },
            mistakes: [['The same "Something went wrong" for all cases.', 'সব ক্ষেত্রে একই “কিছু একটা ভুল হয়েছে”।'], ['Trying a POST again by yourself without an idempotency key.', 'Idempotency key ছাড়া POST নিজে থেকে আবার পাঠানো।']],
            task: ['Write the helper for your app and replace every direct fetch. Test it with 401, 422, 500 and no network.', 'আপনার অ্যাপের জন্য helper-টি লিখে সব সরাসরি fetch বদলান। 401, 422, 500 আর নেটওয়ার্ক ছাড়া পরীক্ষা করুন।'], link: 'fso2',
            quiz: [{ q: ['When does fetch itself throw?', 'fetch নিজে কখন error দেয়?'], right: ['When no answer arrives', 'কোনো উত্তর না এলে'], wrong: ['404', '500'], why: ['Every answer counts as success for fetch.', 'fetch-এর কাছে যেকোনো উত্তরই সফল।'] },
                { q: ['The answer is 422 with fields. The page should', '422 এল, সঙ্গে fields। পাতা কী করবে?'], right: ['show each message at its field', 'প্রতিটি বার্তা তার ঘরের পাশে দেখাবে'], wrong: [['go to the login', 'login-এ নেবে'], ['send it again', 'আবার পাঠাবে']], why: ['The person can fix it at once.', 'মানুষ তখনই ঠিক করতে পারেন।'] }] },
        { id: 'keep-input', title: ['Never lose what people typed', 'মানুষের লেখা কখনো হারাবেন না'], min: 20,
            idea: [['Someone writes a review for ten minutes on a phone. The bus enters a tunnel, the request fails, and the form is empty. They will not write it again. Clear a form only after the server has said yes.', 'কেউ ফোনে দশ মিনিট ধরে review লিখলেন। বাস সুড়ঙ্গে ঢুকল, request ব্যর্থ, আর form খালি। তিনি আর লিখবেন না। Server “হ্যাঁ” বলার পরেই শুধু form খালি করুন।'],
                ['While sending, disable the button, so there is no second send. For long texts, keep a draft in localStorage and delete it after success. On an error move the focus to the message, so a screen reader reads it too.', 'পাঠানোর সময় বোতাম বন্ধ রাখুন, যেন দুবার না যায়। লম্বা লেখার draft localStorage-এ রাখুন, সফল হলে মুছুন। Error হলে focus বার্তায় নিন, তাহলে screen reader-ও পড়ে শোনায়।']],
            example: { code: `async function submit(event) {
  event.preventDefault();
  if (sending) return;
  setSending(true); setError('');
  try {
    await api('/reviews', { method: 'POST', body: JSON.stringify({ text }),
      headers: { 'Content-Type': 'application/json' } });
    setText(''); localStorage.removeItem('draft');
  } catch {
    setError('Not saved. Your text is still here. Try again.');
  } finally { setSending(false); }
}`, note: ['setText("") comes after await. That order is the whole lesson.', 'setText(\'\') আছে await-এর পরে। পুরো পাঠটাই এই ক্রমে।'] },
            mistakes: [['Clearing the form at the start of submit.', 'Submit-এর শুরুতেই form খালি করা।'], ['Saving card numbers or passwords as a draft.', 'Card নম্বর বা password draft হিসেবে রাখা।']],
            task: ['Go offline and send every form you have built. Which ones lose the text? Fix them.', 'Offline হয়ে আপনার বানানো প্রতিটি form পাঠান। কোনগুলোর লেখা হারায়? ঠিক করুন।'], link: 'fso2',
            quiz: [{ q: ['When do you clear the form?', 'Form কখন খালি করবেন?'], right: ['After the server confirms', 'Server নিশ্চিত করার পরে'], wrong: [['When the button is pressed', 'বোতাম চাপলেই'], ['After three seconds', 'তিন সেকেন্ড পরে']], why: ['Until then the text exists only here.', 'তার আগে লেখাটি শুধু এখানেই আছে।'] },
                { q: ['Which draft must never go to localStorage?', 'কোন draft কখনো localStorage-এ রাখবেন না?'], right: ['A password', 'Password'], wrong: [['A review', 'Review'], ['A search word', 'খোঁজার শব্দ']], why: ['Every script on the page can read it.', 'পাতার যেকোনো script এটি পড়তে পারে।'] }] },
        { id: 'where-render', title: ['Where is the page built?', 'পাতা কোথায় তৈরি হয়?'], min: 25,
            idea: [['Three choices. Static: built once before anyone asks, for a page that is the same for all. On the server: built for each request, for fresh or personal pages that must appear fast or be found by Google. In the browser: for tools that people click in all day.', 'তিনটি উপায়। Static: কেউ চাওয়ার আগেই একবার বানানো, সবার জন্য একই পাতা হলে। Server-এ: প্রতি request-এ বানানো, তাজা বা ব্যক্তিগত পাতার জন্য, যা দ্রুত দেখা যাওয়া বা Google-এ পাওয়া দরকার। ব্রাউজারে: যে টুলে মানুষ সারা দিন কাজ করে।'],
                ['You can mix them on one page. In React, a server component can read the database and sends no JavaScript of its own. A client component handles clicks. Never pass a secret from server to client: whatever reaches the browser is public.', 'এক পাতায় মিশিয়েও ব্যবহার করা যায়। React-এ server component database পড়তে পারে, নিজের কোনো JavaScript পাঠায় না। Client component ক্লিক সামলায়। Server থেকে client-এ গোপন কিছু দেবেন না: ব্রাউজারে যা যায় তা সবার জন্য খোলা।']],
            example: { code: `/about           static       changes twice a year
/books/7         server       search engines, fresh stock
/books/7 "Like"  client       one small button
/dashboard       client       charts and filters all day`, note: ['Only the Like button of the book page needs JavaScript of its own.', 'বইয়ের পাতায় নিজের JavaScript লাগে শুধু Like বোতামটির।'] },
            mistakes: [['"use client" at the top of every file.', 'প্রতিটি ফাইলের ওপরে "use client" লেখা।'], ['Rendering the time on the server and again in the browser, so the two do not match.', 'Server ও ব্রাউজারে আলাদা করে সময় বসানো। তখন দুটির লেখা মেলে না।']],
            task: ['Take five pages of a news site. For each one choose static, server or client, with one reason.', 'একটি খবরের সাইটের পাঁচটি পাতা নিন। প্রতিটির জন্য static, server না client, কারণসহ বাছুন।'], link: 'nextlearn',
            quiz: [{ q: ['A "Contact us" page that rarely changes. Best?', '“যোগাযোগ” পাতা, খুব কম বদলায়। কোনটি ভালো?'], right: 'Static', wrong: ['Server', 'Client'], why: ['Build it once and serve it to all.', 'একবার বানিয়ে সবাইকে দিন।'] },
                { q: ['An API key is passed to a client component. Then', 'Client component-এ API key দেওয়া হলো। তখন'], right: ['everyone can read it', 'সবাই সেটি পড়তে পারে'], wrong: [['only admins can read it', 'শুধু admin পড়তে পারে'], ['React hides it', 'React লুকিয়ে রাখে']], why: ['It is part of what the browser downloads.', 'ব্রাউজার যা নামায়, এটি তারই অংশ।'] }] }
    ],
    consistency: [
        { id: 'double-click', title: ['Two clicks, one order', 'দুই ক্লিক, এক order'], min: 20,
            idea: [['People double-click. Phones send again after a weak signal. A disabled button helps against the first and not the second. Only the server can make sure, with an idempotency key: a random id that the page creates once for each order.', 'মানুষ দুবার চাপ দেয়। Signal দুর্বল হলে ফোন আবার পাঠায়। বোতাম বন্ধ রাখলে প্রথমটি ঠেকে, দ্বিতীয়টি নয়। নিশ্চিত করতে পারে শুধু server, idempotency key দিয়ে: প্রতিটি order-এর জন্য পাতা একবারই একটি এলোমেলো id বানায়।'],
                ['The server stores the key with UNIQUE. If the same key arrives again, it returns the first answer. Make the key when the form opens, not when the button is pressed. Otherwise two clicks have two keys.', 'Server key-টি UNIQUE দিয়ে রাখে। একই key আবার এলে প্রথম উত্তরটিই দেয়। Key বানান form খোলার সময়, বোতাম চাপার সময় নয়। না হলে দুই ক্লিকে দুটি key হয়ে যায়।']],
            example: { code: `// page: once, when the checkout opens
const [orderKey] = useState(() => crypto.randomUUID());

// server
const row = await db.oneOrNone(
  \`INSERT INTO orders (key, user_id, total) VALUES ($1, $2, $3)
   ON CONFLICT (user_id, key) DO NOTHING RETURNING *\`, [key, me, total]);
const order = row ?? await db.one(
  'SELECT * FROM orders WHERE key = $1 AND user_id = $2', [key, me]);`, note: ['The database decides who was first. The code needs no lock of its own.', 'কে আগে এল, database-ই ঠিক করে। কোডে আলাদা তালা লাগে না।'] },
            mistakes: [['Comparing amount and time to guess whether it is the same order.', 'টাকা আর সময় মিলিয়ে একই order কি না আন্দাজ করা।'], ['Only disabling the button.', 'শুধু বোতাম বন্ধ রাখা।']],
            task: ['Send the same order twice from the terminal at the same moment. How many rows are in your table?', 'Terminal থেকে একই মুহূর্তে একই order দুবার পাঠান। Table-এ কয়টি row হলো?'], link: 'stripe',
            quiz: [{ q: ['When is the key made?', 'Key কখন বানানো হয়?'], right: ['Once, when the order form opens', 'একবার, order-এর form খোলার সময়'], wrong: [['At every click', 'প্রতি ক্লিকে'], ['After the answer', 'উত্তর আসার পরে']], why: ['All clicks for one order share it.', 'এক order-এর সব ক্লিকে একই key থাকে।'] },
                { q: ['The same key arrives again. The server', 'একই key আবার এল। Server'], right: ['returns the first order', 'প্রথম order-টিই ফেরত দেয়'], wrong: [['makes a second order', 'আরেকটি order বানায়'], ['deletes the first', 'প্রথমটি মুছে দেয়']], why: ['For the person it is one order.', 'মানুষের কাছে order একটাই।'] }] },
        { id: 'conflicts', title: ['Two people edit the same thing', 'দুজন একই জিনিস বদলাচ্ছেন'], min: 20,
            idea: [['Mina and Rahim open the same page of a wiki. Mina saves. Rahim saves a minute later and wipes out the work of Mina without knowing. This is a lost update.', 'Mina ও Rahim একই wiki পাতা খুললেন। Mina সেভ করলেন। এক মিনিট পরে Rahim সেভ করলেন, আর না জেনেই Mina-র কাজ মুছে গেল। একে lost update বলে।'],
                ['Give each row a version number. The page sends back the version it has read. The server saves only if it is still the same; otherwise it answers 409. Then show both texts and let the person choose. Never decide silently.', 'প্রতিটি row-তে একটি version নম্বর দিন। পাতা যে version পড়েছিল সেটিই ফেরত পাঠায়। একই থাকলে server সেভ করে, না হলে 409 দেয়। তারপর দুটি লেখাই দেখান, মানুষকে বাছতে দিন। চুপচাপ কিছু ঠিক করবেন না।']],
            example: { code: `UPDATE pages
SET body = $1, version = version + 1
WHERE id = 7 AND version = 3;

1 row changed  -> saved, version is now 4
0 rows changed -> 409 { "error": "Someone changed this page", "current": {...} }`, note: ['It is the same trick as with stock > 0: check and change in one step.', 'stock > 0-এর মতোই কৌশল: যাচাই আর বদল এক ধাপে।'] },
            mistakes: [['Locking the page for an hour because someone opened it.', 'কেউ খুলেছে বলে পাতা এক ঘণ্টা আটকে রাখা।'], ['Answering 409 and throwing away the text of the second person.', '409 দিয়ে দ্বিতীয়জনের লেখা ফেলে দেওয়া।']],
            task: ['Open one record of your app in two windows. Change both and save. What is lost? Add a version and try again.', 'আপনার অ্যাপের একটি জিনিস দুই window-তে খুলে দুটিতেই বদলে সেভ করুন। কী হারাল? Version যোগ করে আবার দেখুন।'], link: 'commerce',
            quiz: [{ q: ['Rahim sends version 3, the row has version 4. Answer?', 'Rahim পাঠালেন version 3, row-তে আছে 4। উত্তর?'], right: '409', wrong: ['200', '404'], why: ['Someone has changed it in between.', 'মাঝখানে কেউ বদলে ফেলেছে।'] },
                { q: ['What should the page do then?', 'পাতা তখন কী করবে?'], right: ['Show both texts and ask', 'দুটি লেখা দেখিয়ে জিজ্ঞেস করবে'], wrong: [['Overwrite the newer one', 'নতুনটির ওপর লিখে দেবে'], ['Drop the text of Rahim', 'Rahim-এর লেখা ফেলে দেবে']], why: ['Only a person knows what is right.', 'কোনটি ঠিক, তা মানুষই জানেন।'] }] },
        { id: 'optimistic', title: ['Show it at once, undo it if it fails', 'আগে দেখান, ব্যর্থ হলে ফেরান'], min: 20,
            idea: [['A like that waits 400 ms feels broken. So the page fills the heart at once and sends the request in the background. If the server says no, the page puts back the old state and says why. This is an optimistic update.', 'Like দিতে ৪০০ ms লাগলে মনে হয় কাজ করছে না। তাই পাতা সঙ্গে সঙ্গে হৃদয়টি ভরে দেয়, request যায় পেছনে। Server “না” বললে পাতা আগের অবস্থা ফেরায় আর কারণ জানায়। একে optimistic update বলে।'],
                ['Use it where failure is rare and harmless: likes, ticks, order of a list. Never for money, seats or deleting. There, people should see the real answer. Keep the old state before you change anything.', 'যেখানে ব্যর্থতা কম আর ক্ষতি নেই, সেখানে ব্যবহার করুন: like, টিক চিহ্ন, তালিকার ক্রম। টাকা, সিট বা মোছার কাজে নয়। সেখানে মানুষ আসল উত্তরটাই দেখুক। কিছু বদলানোর আগে পুরোনো অবস্থা রেখে দিন।']],
            example: { code: `async function toggleLike() {
  const before = liked;
  setLiked(!before);
  try {
    await api('/books/7/like', { method: before ? 'DELETE' : 'PUT' });
  } catch {
    setLiked(before);
    say('Your like was not saved.');
  }
}`, note: ['PUT and DELETE can be sent again safely. A "toggle" request could not.', 'PUT আর DELETE আবার পাঠালেও সমস্যা নেই। “toggle” নামের request হলে সমস্যা হতো।'] },
            mistakes: [['No way back: the heart stays red though nothing was saved.', 'ফেরার ব্যবস্থা নেই: সেভ হয়নি, তবু হৃদয় লাল।'], ['"Payment done" before the bank has answered.', 'Bank উত্তর দেওয়ার আগেই “টাকা দেওয়া হয়েছে” দেখানো।']],
            task: ['Build a like button and make the server fail every third time. Does the page always tell the truth in the end?', 'একটি like বোতাম বানান, server যেন প্রতি তৃতীয়বার ব্যর্থ হয়। শেষে পাতা কি সবসময় সত্যিটা দেখায়?'], link: 'commerce',
            quiz: [{ q: ['Which action fits an optimistic update?', 'কোনটিতে optimistic update মানায়?'], right: ['Ticking a to-do', 'To-do-তে টিক দেওয়া'], wrong: [['Paying', 'টাকা দেওয়া'], ['Booking the last seat', 'শেষ সিট নেওয়া']], why: ['It rarely fails, and undoing it hurts nobody.', 'খুব কম ব্যর্থ হয়, ফেরালেও কারও ক্ষতি নেই।'] },
                { q: ['What do you keep before changing the screen?', 'স্ক্রিন বদলানোর আগে কী রাখবেন?'], right: ['The old state', 'পুরোনো অবস্থা'], wrong: [['The password', 'Password'], ['Nothing', 'কিছুই না']], why: ['You need it to go back.', 'ফিরতে হলে এটি লাগবে।'] }] },
        { id: 'payments', title: ['Taking money: trust the webhook', 'টাকা নেওয়া: webhook-এ ভরসা'], min: 25,
            idea: [['Card numbers never touch your server. The person pays on the page of the payment company, and comes back to yours. But "came back" is not "paid": they can close the tab after paying, or open your thank-you page without paying.', 'Card নম্বর আপনার server-এ আসবেই না। মানুষ টাকা দেন payment কোম্পানির পাতায়, তারপর আপনার পাতায় ফেরেন। কিন্তু “ফিরেছেন” মানে “টাকা দিয়েছেন” নয়। টাকা দিয়ে tab বন্ধ করতে পারেন, না দিয়েও ধন্যবাদ পাতা খুলতে পারেন।'],
                ['The truth comes by webhook: the payment company calls an address of yours. Check the signature, because anyone can call that address. Check amount and currency. Expect the same message twice and in any order. Practise only in test mode.', 'সত্যিটা আসে webhook-এ: payment কোম্পানি আপনার একটি ঠিকানায় খবর পাঠায়। Signature মেলান, কারণ ঠিকানাটি যে কেউ ডাকতে পারে। টাকার পরিমাণ ও মুদ্রা মেলান। একই খবর দুবার বা উল্টো ক্রমেও আসতে পারে। অনুশীলন করুন শুধু test mode-এ।']],
            example: { code: `1  page   -> server    create order 91, status "waiting"
2  server -> payment   amount from OUR database, order 91
3  person pays there
4  payment -> server   POST /webhooks/pay  (signed)
      signature ok? amount ok? already done? then "paid"
5  page asks our server: is order 91 paid?`, note: ['Step 4 can arrive after step 5. So the page says "we are checking" and asks again.', 'ধাপ ৪ কখনো ধাপ ৫-এর পরে আসে। তাই পাতা “দেখছি” বলে আবার জিজ্ঞেস করে।'] },
            mistakes: [['Marking an order as paid on the thank-you page.', 'ধন্যবাদ পাতা খুললেই order-কে paid ধরা।'], ['A webhook without a signature check.', 'Signature না মিলিয়ে webhook নেওয়া।']],
            task: ['Do a test payment with the Stripe test cards. Then send the same webhook twice. Is the order paid only once?', 'Stripe-এর test card দিয়ে একটি পরীক্ষার লেনদেন করুন। তারপর একই webhook দুবার পাঠান। Order কি একবারই paid হলো?'], link: 'stripe',
            quiz: [{ q: ['When is an order paid?', 'Order কখন paid ধরা হবে?'], right: ['When a checked webhook says so', 'যাচাই করা webhook বললে'], wrong: [['When the thank-you page opens', 'ধন্যবাদ পাতা খুললে'], ['When the button is pressed', 'বোতাম চাপলে']], why: ['Only the payment company knows.', 'আসল খবর শুধু payment কোম্পানি জানে।'] },
                { q: ['Why check the signature?', 'Signature কেন মেলাবেন?'], right: ['Anyone can send a request to that address', 'সেই ঠিকানায় যে কেউ request পাঠাতে পারে'], wrong: [['It makes it faster', 'দ্রুত হয়'], ['It hides the amount', 'টাকার পরিমাণ লুকায়']], why: ['A forged message would give goods for free.', 'নকল খবর দিয়ে কেউ বিনা টাকায় জিনিস নিয়ে যেত।'] }] }
    ],
    'login-across': [
        { id: 'page-helps-server-decides', title: ['The page helps, the server decides', 'পাতা সাহায্য করে, সিদ্ধান্ত নেয় server'], min: 15,
            idea: [['Hiding the Delete button from students is kind: they do not see what they cannot use. It is not protection. Anyone can send DELETE by hand. So the same rule must stand in the API, every time.', 'ছাত্রদের কাছ থেকে Delete বোতাম লুকানো ভালো, কারণ যা পারবেন না তা দেখতে হয় না। কিন্তু এটি নিরাপত্তা নয়। DELETE যে কেউ হাতে পাঠাতে পারে। তাই একই নিয়ম API-তেও থাকতে হবে, প্রতিবার।'],
                ['Let the server tell the page what is allowed, for example canEdit: true. Then the rule lives in one place and the two cannot disagree. A route guard in the page only gives a nicer way to the login.', 'কী কী করা যাবে, server-ই পাতাকে বলে দিক, যেমন canEdit: true। তাহলে নিয়ম এক জায়গায় থাকে, দুই জায়গায় দুরকম হয় না। পাতার route guard শুধু login-এ যাওয়ার পথটা সুন্দর করে।']],
            example: { code: `GET /api/reviews/12
{ "id": 12, "text": "Lovely", "can": { "edit": true, "delete": false } }

{review.can.edit && <button>Edit</button>}

// and still, in the API
if (review.userId !== me.id) return res.sendStatus(403);`, note: ['The page uses can only to draw. The API never reads it back.', 'পাতা can দেখে শুধু আঁকে। API সেটি আর ফেরত পড়ে না।'] },
            mistakes: [['An admin page that is safe only because nobody knows the address.', 'ঠিকানা কেউ জানে না, শুধু এই ভরসায় admin পাতা খোলা রাখা।'], ['if (user.role === "admin") copied into 30 components.', 'if (user.role === "admin") ৩০টি component-এ কপি করা।']],
            task: ['Copy a delete request of your app as cURL. Send it with the login of another test user. What comes back?', 'আপনার অ্যাপের একটি delete request cURL হিসেবে কপি করুন। আরেকজন পরীক্ষার user-এর login দিয়ে পাঠান। কী ফেরত আসে?'], link: 'nextauth',
            quiz: [{ q: ['The Delete button is hidden. Is the data safe?', 'Delete বোতাম লুকানো। তথ্য কি নিরাপদ?'], right: ['Only if the API checks too', 'শুধু API-ও যাচাই করলে'], wrong: [['Yes', 'হ্যাঁ'], ['Yes, on phones', 'হ্যাঁ, ফোনে']], why: ['Requests can be sent without your page.', 'আপনার পাতা ছাড়াও request পাঠানো যায়।'] },
                { q: ['Why send can.edit with the answer?', 'উত্তরের সঙ্গে can.edit কেন পাঠাবেন?'], right: ['The rule stays in one place', 'নিয়ম এক জায়গায় থাকে'], wrong: [['The page is then secure', 'পাতা তখন নিরাপদ হয়'], ['It saves a request', 'একটি request বাঁচে']], why: ['Page and server cannot disagree.', 'পাতা আর server-এর মধ্যে অমিল হয় না।'] }] },
        { id: 'cookies', title: ['The login cookie and its three words', 'Login cookie আর তার তিনটি শব্দ'], min: 20,
            idea: [['After login the browser sends the cookie by itself with each request to your site. Three words protect it. HttpOnly: page scripts cannot read it. Secure: only over HTTPS. SameSite=Lax: other sites cannot make the browser send it with a POST.', 'Login-এর পরে আপনার সাইটের প্রতি request-এ ব্রাউজার নিজেই cookie পাঠায়। তিনটি শব্দ একে বাঁচায়। HttpOnly: পাতার script পড়তে পারে না। Secure: শুধু HTTPS-এ যায়। SameSite=Lax: অন্য সাইট থেকে আসা POST-এর সঙ্গে যায় না।'],
                ['The last one is about CSRF: a strange page secretly posts a form to your bank, and your browser adds your cookie. SameSite stops most of it. For important actions add a CSRF token or check the Origin header. A token in localStorage has another risk: any injected script can steal it.', 'শেষেরটি CSRF ঠেকায়: অচেনা একটি পাতা গোপনে আপনার bank-এ form পাঠায়, আর ব্রাউজার আপনার cookie জুড়ে দেয়। SameSite এর বেশির ভাগ থামায়। জরুরি কাজে CSRF token দিন বা Origin header দেখুন। localStorage-এ token রাখলে আরেক ঝুঁকি: ঢুকে পড়া যেকোনো script তা চুরি করতে পারে।']],
            example: { code: `Set-Cookie: sid=9f2c81...; HttpOnly; Secure; SameSite=Lax;
            Path=/; Max-Age=604800

document.cookie        // sid does not appear here
fetch('/api/me')       // same site: the cookie goes along by itself`, note: ['604800 seconds are seven days.', '৬০৪৮০০ সেকেন্ড মানে সাত দিন।'] },
            mistakes: [['SameSite=None because "then it works", without knowing why.', 'কারণ না বুঝে “এতে কাজ হয়” বলে SameSite=None দেওয়া।'], ['GET /logout or GET /delete. Lax still sends the cookie with a link.', 'GET /logout বা GET /delete রাখা। Link খুললে Lax-ও cookie পাঠায়।']],
            task: ['Look at the cookies of three sites where you have an account. Make a table: HttpOnly, Secure, SameSite, end date.', 'আপনার account আছে এমন তিনটি সাইটের cookie দেখুন। ছক বানান: HttpOnly, Secure, SameSite, মেয়াদ।'], link: 'cookies',
            quiz: [{ q: ['Which word keeps page scripts away from the cookie?', 'কোন শব্দ পাতার script-কে cookie থেকে দূরে রাখে?'], right: 'HttpOnly', wrong: ['Secure', 'SameSite'], why: ['document.cookie does not show it.', 'document.cookie-তে সেটি দেখা যায় না।'] },
                { q: ['A strange page posts a form to your site. What helps?', 'অচেনা পাতা আপনার সাইটে form পাঠায়। কী কাজে লাগে?'], right: 'SameSite=Lax', wrong: ['HttpOnly', 'Max-Age'], why: ['The cookie stays at home, so nobody is logged in.', 'Cookie যায় না, তাই কেউ login করা থাকে না।'] }] },
        { id: 'cors', title: ['CORS: why the browser says no', 'CORS: ব্রাউজার কেন মানা করে'], min: 20,
            idea: [['A page from site A may send requests to site B, but may not read the answer, unless B allows it with a header. That is CORS. It protects the visitor: a random page cannot read their mail.', 'A সাইটের পাতা B সাইটে request পাঠাতে পারে, কিন্তু B header দিয়ে অনুমতি না দিলে উত্তর পড়তে পারে না। এটিই CORS। এটি মানুষকে বাঁচায়: যেকোনো পাতা তাঁর mail পড়তে পারে না।'],
                ['CORS is a rule of browsers. curl and other servers ignore it, so it is not a login. For JSON or DELETE the browser first asks with an OPTIONS request, the preflight. The simplest cure is to serve page and API from the same address.', 'CORS ব্রাউজারের নিয়ম। curl বা অন্য server এটি মানে না, তাই এটি login-এর বদলি নয়। JSON বা DELETE হলে ব্রাউজার আগে OPTIONS দিয়ে অনুমতি চায়, একে preflight বলে। সবচেয়ে সহজ সমাধান: পাতা আর API একই ঠিকানায় রাখা।']],
            example: { code: `Page  https://shop.example     API  https://api.shop.example

OPTIONS /orders
Origin: https://shop.example
Access-Control-Request-Method: POST

204
Access-Control-Allow-Origin: https://shop.example
Access-Control-Allow-Methods: GET, POST
Access-Control-Allow-Headers: Content-Type
Access-Control-Allow-Credentials: true`, note: ['With cookies, the origin must be named. A star is not accepted.', 'Cookie গেলে ঠিকানার নাম লিখতেই হয়। * চলে না।'] },
            mistakes: [['Reflecting every Origin back to make the error go away.', 'Error সরাতে যে Origin-ই আসুক, সেটিই ফেরত দেওয়া।'], ['Trying to fix it in the page. The server must send the header.', 'পাতায় ঠিক করার চেষ্টা। Header পাঠাতে হয় server-কে।']],
            task: ['Run the page on port 5173 and the API on 3000. Read the error, allow exactly this origin, and look at the preflight.', 'পাতা চালান 5173-এ, API 3000-এ। Error পড়ুন, শুধু এই ঠিকানাকে অনুমতি দিন, আর preflight দেখুন।'], link: 'cors',
            quiz: [{ q: ['curl works, the browser shows a CORS error. Why?', 'curl কাজ করে, ব্রাউজারে CORS error। কেন?'], right: ['Only browsers apply CORS', 'CORS শুধু ব্রাউজার মানে'], wrong: [['curl is an admin', 'curl admin'], ['The API is down', 'API বন্ধ']], why: ['It protects people who use a browser.', 'ব্রাউজার ব্যবহারকারীকে বাঁচাতেই এটি।'] },
                { q: ['Who must fix it?', 'কে ঠিক করবে?'], right: ['The server, with a header', 'Server, header দিয়ে'], wrong: [['The page, with JavaScript', 'পাতা, JavaScript দিয়ে'], ['The visitor', 'যিনি সাইট দেখছেন']], why: ['The owner of the data gives the permission.', 'যার তথ্য, অনুমতি সে-ই দেয়।'] }] },
        { id: 'secrets-client', title: ['What the browser gets is public', 'ব্রাউজারে যা যায়, তা সবার'], min: 15,
            idea: [['Everything in the page can be read: JavaScript, settings, even fields you do not show. Names such as NEXT_PUBLIC_ or VITE_ mean exactly that: this value is put into the page. A key for AI, SMS or payment must never have such a name.', 'পাতার সবকিছু পড়া যায়: JavaScript, setting, না দেখানো ঘরও। NEXT_PUBLIC_ বা VITE_ দিয়ে শুরু নামের মানে ঠিক এটাই: মানটি পাতায় বসবে। AI, SMS বা payment-এর key-র নাম কখনো এমন হবে না।'],
                ['Need a service with a secret key? The page asks your server, the server adds the key and asks the service. There you can also check the login, limit the number of calls and hide errors.', 'গোপন key লাগে এমন service দরকার? পাতা আপনার server-কে বলবে, server key যোগ করে service-কে বলবে। সেখানে login দেখা, call-এর সংখ্যা বেঁধে দেওয়া আর error লুকানোও যায়।']],
            example: { code: `Wrong   page ---- key sk-... ----> AI service

Right   page ---> /api/summary ---> AI service
                  login?   key from process.env
                  20 calls a day for each person`, note: ['The limit protects your bill as well.', 'এই সীমা আপনার বিলও বাঁচায়।'] },
            mistakes: [['"The code is minified, nobody will find the key."', '“কোড তো minify করা, key কেউ পাবে না” ভাবা।'], ['Turning a secret into VITE_SECRET because the page could not read it.', 'পাতা পড়তে পারছে না বলে নাম বদলে VITE_SECRET করা।']],
            task: ['Build your project and search the output folder for your key names and values. Nothing secret should appear.', 'আপনার প্রজেক্ট build করে output folder-এ key-গুলোর নাম ও মান খুঁজুন। গোপন কিছু যেন না পাওয়া যায়।'], link: 'nextauth',
            quiz: [{ q: ['Which value may start with NEXT_PUBLIC_?', 'কোন মান NEXT_PUBLIC_ দিয়ে শুরু হতে পারে?'], right: ['The address of the site', 'সাইটের ঠিকানা'], wrong: [['The database password', 'Database-এর password'], ['The key of the SMS service', 'SMS service-এর key']], why: ['Everyone knows it anyway.', 'এটি তো সবাই জানে।'] },
                { q: ['The page needs an AI answer. The call goes', 'পাতায় AI-এর উত্তর লাগবে। Call যাবে'], right: ['through your server', 'আপনার server হয়ে'], wrong: [['straight from the page with the key', 'Key-সহ সরাসরি পাতা থেকে'], ['by email', 'Email-এ']], why: ['Only there the key stays secret.', 'শুধু সেখানেই key গোপন থাকে।'] }] }
    ],
    'ship-and-trace': [
        { id: 'request-id', title: ['One id through all layers', 'সব স্তরে একটি id'], min: 20,
            idea: [['"It said saved, but my review is gone." Where do you look? Give each request an id at the start, write it in every log line and send it back to the page. Then one search shows the whole story.', '“Saved লিখল, কিন্তু আমার review নেই।” কোথায় খুঁজবেন? শুরুতেই প্রতিটি request-কে একটি id দিন, প্রতি log-এ লিখুন, পাতাকেও ফেরত দিন। তাহলে একবার খুঁজলেই পুরো ঘটনা দেখা যায়।'],
                ['Then narrow it down like a doctor. Did the page send it? Did the API get it? Did it say success? Is the row there? Is it there and not shown? Each answer cuts the search in half.', 'তারপর ডাক্তারের মতো ধরে ধরে এগোন। পাতা কি পাঠিয়েছে? API কি পেয়েছে? সফল বলেছে? Row কি আছে? আছে, কিন্তু দেখাচ্ছে না? প্রতিটি উত্তরে খোঁজার জায়গা কমে।']],
            example: { code: `page     Something went wrong. Code: a91f
api      a91f POST /reviews user=7
api      a91f validation ok
db       a91f INSERT reviews ... 1 row
worker   a91f spam check: score 0.93, status = hidden

The review was saved. The spam check has hidden it.`, note: ['No layer was broken. The page only did not say what had happened.', 'কোনো স্তরই ভাঙেনি। পাতা শুধু জানায়নি কী হয়েছে।'] },
            mistakes: [['Starting to change code before you know the layer.', 'কোন স্তরে সমস্যা না জেনেই কোড বদলানো।'], ['Showing people a stack trace instead of a short code.', 'ছোট একটি code-এর বদলে মানুষকে stack trace দেখানো।']],
            task: ['Add a request id to your app and show it in every error message. Ask a friend to break something and find it by the id.', 'আপনার অ্যাপে request id যোগ করুন, প্রতিটি error-এ দেখান। বন্ধুকে কিছু ভাঙতে বলুন, id দিয়ে খুঁজে বের করুন।'], link: 'network',
            quiz: [{ q: ['The row is in the database but the page does not show it. Where do you look next?', 'Database-এ row আছে, পাতায় নেই। এবার কোথায় দেখবেন?'], right: ['The query that reads the list', 'তালিকা পড়ার query'], wrong: [['The form that sends it', 'পাঠানোর form'], ['The login', 'Login']], why: ['Writing worked, so reading is the suspect.', 'লেখা হয়েছে, তাই সন্দেহ পড়ার দিকে।'] },
                { q: ['What do you show the user?', 'মানুষকে কী দেখাবেন?'], right: ['A clear sentence and a short code', 'পরিষ্কার একটি বাক্য আর ছোট code'], wrong: [['The SQL error', 'SQL-এর error'], ['Nothing', 'কিছুই না']], why: ['They can tell you the code, and you find the log.', 'তাঁরা code বললে আপনি log পাবেন।'] }] },
        { id: 'e2e-tests', title: ['End-to-end tests for the paths that matter', 'জরুরি পথের end-to-end test'], min: 25,
            idea: [['An end-to-end test opens a real browser and does what a person does, through all layers. It finds what other tests miss: the wrong address, the missing cookie, the button that is covered. It is also slow. So keep a few: sign up, buy, pay.', 'End-to-end test আসল ব্রাউজার খুলে মানুষের মতো কাজ করে, সব স্তরের ভেতর দিয়ে। অন্য test যা ধরে না, এটি ধরে: ভুল ঠিকানা, না যাওয়া cookie, ঢাকা পড়া বোতাম। তবে ধীর। তাই কয়েকটিই রাখুন: নাম লেখানো, কেনা, টাকা দেওয়া।'],
                ['Never wait a fixed time. Wait for what you expect to see. Each test makes its own user, so tests can run at the same time. A test that fails sometimes teaches the team to ignore red. Fix it or remove it.', 'নির্দিষ্ট সময় অপেক্ষা করবেন না। যা দেখতে চান সেটির জন্য অপেক্ষা করুন। প্রতিটি test নিজের user বানাবে, তাহলে একসঙ্গে চালানো যায়। যে test মাঝে মাঝে ব্যর্থ হয়, সেটি দলকে লাল রং উপেক্ষা করতে শেখায়। ঠিক করুন, না হলে সরান।']],
            example: { code: `test('a reader can add a review', async ({ page }) => {
  await loginAsNewUser(page);
  await page.goto('/books/7');
  await page.getByLabel('Your review').fill('Lovely');
  await page.getByRole('button', { name: 'Save review' }).click();
  await expect(page.getByText('Lovely')).toBeVisible();
  await page.reload();
  await expect(page.getByText('Lovely')).toBeVisible();
});`, note: ['The reload proves that it was saved, not only drawn.', 'Reload-এর পরেও থাকলে বোঝা যায় সেভ হয়েছে, শুধু আঁকা নয়।'] },
            mistakes: [['waitForTimeout(3000).', 'waitForTimeout(3000) লেখা।'], ['200 end-to-end tests that take an hour.', '২০০টি end-to-end test, যাতে এক ঘণ্টা লাগে।']],
            task: ['Write one Playwright test for the most important path of your app. Run it ten times in a row. Does it always pass?', 'আপনার অ্যাপের সবচেয়ে জরুরি পথের একটি Playwright test লিখুন। টানা দশবার চালান। প্রতিবার পাস করে?'], link: 'playwright',
            quiz: [{ q: ['Why reload in the test?', 'Test-এ reload কেন?'], right: ['To see that it was really saved', 'সত্যিই সেভ হলো কি না দেখতে'], wrong: [['To make it faster', 'দ্রুত করতে'], ['To log out', 'Logout করতে']], why: ['After a reload the page comes from the server.', 'Reload-এর পরে পাতা আসে server থেকে।'] },
                { q: ['Best way to wait?', 'অপেক্ষার ভালো উপায়?'], right: ['Expect the text to be visible', 'লেখাটি দেখা যাওয়া পর্যন্ত'], wrong: [['Sleep three seconds', 'তিন সেকেন্ড ঘুম'], ['Do not wait', 'অপেক্ষা না করা']], why: ['Fast when it is fast, patient when it is slow.', 'দ্রুত হলে দ্রুত, ধীর হলে ধৈর্য ধরে।'] }] },
        { id: 'ci-cd', title: ['CI and CD: a robot that checks every change', 'CI ও CD: প্রতিটি বদল যাচাই করে যে robot'], min: 25,
            idea: [['CI runs your checks on a clean computer at every push: install, lint, types, tests, build. "It works on my laptop" then no longer counts. If it is red, nobody merges.', 'CI প্রতিটি push-এ পরিষ্কার একটি কম্পিউটারে যাচাই চালায়: install, lint, type, test, build। তখন “আমার ল্যাপটপে চলে” আর যথেষ্ট নয়। লাল হলে কেউ merge করে না।'],
                ['CD takes a green change to the live site in the same way each time. Small and frequent releases are safer, because you know what broke. Know the way back before you go: how do you return to the last version in two minutes?', 'CD সবুজ বদলটি প্রতিবার একইভাবে আসল সাইটে নেয়। ছোট ছোট, ঘন ঘন release বেশি নিরাপদ, কারণ কী ভাঙল বোঝা যায়। যাওয়ার আগে ফেরার পথ জানুন: দুই মিনিটে আগের version-এ ফিরবেন কীভাবে?']],
            example: { code: `name: checks
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npm run lint && npm test && npm run build`, note: ['npm ci installs exactly what the lock file says. Check the newest version of each action when you copy this.', 'lock file-এ যা লেখা, npm ci ঠিক তাই বসায়। কপি করার সময় action-গুলোর নতুন version দেখে নিন।'] },
            mistakes: [['Writing a key into the workflow file. Use the secrets of the repository.', 'Workflow ফাইলে key লিখে দেওয়া। Repository-র secrets ব্যবহার করুন।'], ['Turning off a red test on Thursday evening to release.', 'বৃহস্পতিবার সন্ধ্যায় release দিতে লাল test বন্ধ করা।']],
            task: ['Add this file to a project. Then open a pull request with a broken test and watch what happens.', 'একটি প্রজেক্টে ফাইলটি যোগ করুন। তারপর ভাঙা test-সহ একটি pull request খুলে দেখুন কী হয়।'], link: 'ghskills',
            quiz: [{ q: ['Why run checks on a clean computer?', 'পরিষ্কার কম্পিউটারে যাচাই কেন?'], right: ['It shows what is missing from the repository', 'Repository-তে কী বাদ আছে ধরা পড়ে'], wrong: [['It is always faster', 'সবসময় দ্রুত'], ['It writes the tests', 'Test লিখে দেয়']], why: ['Your laptop has things that others do not have.', 'আপনার ল্যাপটপে এমন জিনিস আছে যা অন্যদের নেই।'] },
                { q: ['Where does the deploy key go?', 'Deploy key কোথায় থাকবে?'], right: ['In the secrets of the repository', 'Repository-র secrets-এ'], wrong: [['In the workflow file', 'Workflow ফাইলে'], ['In the README', 'README-তে']], why: ['Files are visible to everyone with access.', 'ফাইল সবাই দেখতে পায়।'] }] },
        { id: 'release-order', title: ['Release in the right order', 'ঠিক ক্রমে release'], min: 20,
            idea: [['Database, API and page do not change in the same second. So each step must work with the old version of its neighbours. When you add something: database first, then API, then page. When you remove something: the other way round.', 'Database, API আর পাতা একই সেকেন্ডে বদলায় না। তাই প্রতিটি ধাপকে পাশের পুরোনো version-এর সঙ্গে চলতে হয়। কিছু যোগ করলে: আগে database, তারপর API, তারপর পাতা। কিছু সরালে: উল্টো ক্রমে।'],
                ['After each step look at the error rate and one real page before you go on. Write the plan for the way back first. Data that has been deleted does not come back with old code, so the last step waits some days.', 'প্রতিটি ধাপের পরে error-এর হার আর একটি আসল পাতা দেখে তবে এগোন। ফেরার পরিকল্পনা আগে লিখুন। মুছে ফেলা data পুরোনো কোড দিলেও ফেরে না, তাই শেষ ধাপ কয়েক দিন পরে করুন।']],
            example: { code: `Add "stars" to reviews
1 database  ALTER TABLE reviews ADD COLUMN stars INTEGER   (may be empty)
2 api       accepts stars, sends stars or null
3 page      shows stars, hides them when null
4 later     fill old rows, then SET NOT NULL

Remove "stars"
1 page stops using it  2 api stops sending it  3 column goes`, note: ['At every moment, old and new parts understand each other.', 'প্রতিটি মুহূর্তে পুরোনো আর নতুন অংশ একে অন্যকে বোঝে।'] },
            mistakes: [['A new column NOT NULL while the old API still inserts without it.', 'পুরোনো API ঘরটি ছাড়াই লিখছে, তবু নতুন কলামে NOT NULL দেওয়া।'], ['A big release on Thursday at 6 pm.', 'বৃহস্পতিবার সন্ধ্যা ৬টায় বড় release।']],
            task: ['Plan the release of "reviews can have a photo" with order, check and way back for each step.', '“Review-তে ছবি দেওয়া যাবে”, এর release পরিকল্পনা করুন: প্রতিটি ধাপের ক্রম, যাচাই আর ফেরার পথ।'], link: 'ghskills',
            quiz: [{ q: ['You add a field. What is released first?', 'নতুন ঘর যোগ হবে। আগে কী বদলাবে?'], right: ['The database', 'Database'], wrong: [['The page', 'পাতা'], ['All at once', 'সব একসঙ্গে']], why: ['The API needs a place to write.', 'API-র লেখার জায়গা আগে লাগবে।'] },
                { q: ['You remove a field. What is released first?', 'ঘর সরানো হবে। আগে কী বদলাবে?'], right: ['The page', 'পাতা'], wrong: [['The database', 'Database'], ['The API', 'API']], why: ['Nobody may still ask for it when it goes.', 'সরানোর সময় যেন কেউ আর সেটি না চায়।'] }] }
    ],
    'live-and-launch': [
        { id: 'live-updates', title: ['Live updates: ask again or be told', 'Live update: বারবার জিজ্ঞেস, না খবর পাওয়া'], min: 25,
            idea: [['Polling: the page asks every few seconds. Simple, works everywhere, good enough for a bus map. Server-sent events: the server keeps one line open and sends news to the page. WebSocket: both sides talk, for chat and games.', 'Polling: পাতা কয়েক সেকেন্ড পরপর জিজ্ঞেস করে। সহজ, সবখানে চলে, বাসের map-এর জন্য যথেষ্ট। Server-sent events: server একটি লাইন খোলা রেখে পাতাকে খবর পাঠায়। WebSocket: দুই দিক থেকেই কথা চলে, chat ও game-এর জন্য।'],
                ['Count before you choose: 1,000 people asking every 5 seconds are 200 requests a second. Lines break, so the page must connect again and then ask what it has missed. Stop polling when the tab is hidden.', 'বাছার আগে হিসাব করুন: ১,০০০ জন ৫ সেকেন্ড পরপর জিজ্ঞেস করলে সেকেন্ডে ২০০ request। লাইন কেটে যায়, তাই পাতা আবার জুড়বে আর জিজ্ঞেস করবে মাঝে কী হয়েছে। Tab দেখা না গেলে polling থামান।']],
            example: { code: `const news = new EventSource('/api/orders/91/events');
news.addEventListener('status', e => show(JSON.parse(e.data)));

server sends:
id: 57
event: status
data: {"status": "on the way"}

after a break the browser sends  Last-Event-ID: 57`, note: ['EventSource connects again by itself. Your server must send what came after 57.', 'EventSource নিজেই আবার জোড়ে। ৫৭-এর পরে যা হয়েছে, তা পাঠানো আপনার server-এর কাজ।'] },
            mistakes: [['WebSocket for a number that changes once an hour.', 'ঘণ্টায় একবার বদলায় এমন সংখ্যার জন্য WebSocket।'], ['No plan for missed messages after a break.', 'লাইন কাটার সময়ের খবর হারালে কী হবে, না ভাবা।']],
            task: ['Build an order status page with polling, then with server-sent events. Switch the wifi off for a minute in both. What is missing?', 'Order-এর অবস্থার পাতা একবার polling, একবার server-sent events দিয়ে বানান। দুটিতেই এক মিনিট wifi বন্ধ রাখুন। কী বাদ পড়ে?'], link: 'fsoe2e',
            quiz: [{ q: ['600 people poll every 3 seconds. Requests per second?', '৬০০ জন ৩ সেকেন্ড পরপর জিজ্ঞেস করে। সেকেন্ডে কত request?'], right: '200', wrong: ['600', '1,800'], why: ['600 / 3 = 200.', '৬০০ / ৩ = ২০০।'] },
                { q: ['A chat where both sides write all the time. Best fit?', 'Chat, দুই দিকেই সারাক্ষণ লেখা। কোনটি মানায়?'], right: 'WebSocket', wrong: [['Polling once a minute', 'মিনিটে একবার polling'], ['A static page', 'Static পাতা']], why: ['Both sides can send at any time.', 'দুই দিক থেকে যেকোনো সময় পাঠানো যায়।'] }] },
        { id: 'feature-flags', title: ['Feature flags: release without risk', 'Feature flag: কম ঝুঁকিতে release'], min: 20,
            idea: [['A flag is a switch around new code. The code is live but off. Turn it on for yourself, then for 5 percent of the people, then for all. If errors go up, turn it off in seconds, without a new release.', 'Flag হলো নতুন কোডের চারপাশে একটি switch। কোড live, কিন্তু বন্ধ। আগে নিজের জন্য চালু করুন, তারপর ৫ শতাংশের জন্য, তারপর সবার জন্য। Error বাড়লে কয়েক সেকেন্ডে বন্ধ করুন, নতুন release লাগে না।'],
                ['The choice must stay the same for each person, so work it out from their id, not by chance on each visit. Decide on the server if the feature must be secret. Every flag is a second version of your app, so remove it when the launch is over.', 'একজন মানুষের জন্য উত্তর সবসময় একই থাকতে হবে। তাই id থেকে হিসাব করুন, প্রতিবার লটারি করে নয়। Feature গোপন রাখতে হলে সিদ্ধান্ত নিন server-এ। প্রতিটি flag মানে অ্যাপের আরেকটি রূপ, তাই launch শেষে সরিয়ে দিন।']],
            example: { code: `function isOn(flag, userId) {
  if (flag.people.includes(userId)) return true;
  const n = hash(flag.name + ':' + userId) % 100;   // always 0 to 99
  return n < flag.percent;
}

new-checkout   percent: 5   remove by 30 January`, note: ['From 5 to 20 percent, the first 5 percent stay in.', '৫ থেকে ২০ শতাংশ করলে প্রথম ৫ শতাংশ আগের মতোই থাকে।'] },
            mistakes: [['Math.random() on every visit. The page changes each time.', 'প্রতিবার Math.random()। একেকবার একেক পাতা দেখা যায়।'], ['Forty old flags that nobody dares to touch.', '৪০টি পুরোনো flag, যাতে কেউ হাত দিতে সাহস পায় না।']],
            task: ['Write isOn and test 10,000 made-up ids with 5 percent. How many are in? Do the same ids stay in at 20 percent?', 'isOn লিখে ৫ শতাংশে ১০,০০০ বানানো id পরীক্ষা করুন। কতজন পড়ল? ২০ শতাংশে কি তাঁরাই থাকেন?'], link: 'commerce',
            quiz: [{ q: ['Errors go up after you turn on a flag. First step?', 'Flag চালু করতেই error বাড়ল। প্রথম কাজ?'], right: ['Turn the flag off', 'Flag বন্ধ করা'], wrong: [['Write a fix first', 'আগে কোড ঠিক করা'], ['Wait a day', 'এক দিন অপেক্ষা']], why: ['First stop the harm, then look for the cause.', 'আগে ক্ষতি থামান, পরে কারণ খুঁজুন।'] },
                { q: ['Why hash the user id?', 'User id থেকে hash কেন?'], right: ['Each person always gets the same version', 'প্রত্যেকে সবসময় একই রূপ পান'], wrong: [['To hide the id', 'Id লুকাতে'], ['To make it random each time', 'প্রতিবার এলোমেলো করতে']], why: ['The same input gives the same number.', 'একই input-এ একই সংখ্যা আসে।'] }] },
        { id: 'offline-sync', title: ['Weak internet: work offline, sync later', 'দুর্বল internet: offline কাজ, পরে মেলানো'], min: 25,
            idea: [['Outside big cities, and in lifts and buses, the network comes and goes. A good app keeps working: it saves the change on the phone, shows "waiting to send", and sends it when the network is back.', 'বড় শহরের বাইরে, লিফটে বা বাসে নেটওয়ার্ক আসে যায়। ভালো অ্যাপ তবু চলে: বদলটি ফোনে রাখে, “পাঠানো বাকি” দেখায়, নেটওয়ার্ক এলে পাঠায়।'],
                ['Save each change as an entry with its own id, so that sending twice does no harm. Then comes the hard question: two phones changed the same note. The last one wins is simple and loses work. Merging field by field is better. If both changed the same field, ask.', 'প্রতিটি বদল নিজের id-সহ আলাদা করে রাখুন, তাহলে দুবার গেলেও ক্ষতি নেই। তারপর কঠিন প্রশ্ন: দুই ফোনে একই নোট বদলেছে। “শেষেরটি জেতে” সহজ, কিন্তু কাজ হারায়। ঘর ধরে ধরে মেলানো ভালো। দুজন একই ঘর বদলালে জিজ্ঞেস করুন।']],
            example: { code: `base    { title: "Trip", place: "Sylhet",  day: "Fri" }
phone A { title: "Trip", place: "Sajek",   day: "Fri" }
phone B { title: "Trip", place: "Sylhet",  day: "Sat" }

merged  { title: "Trip", place: "Sajek",   day: "Sat" }
A and B both change place -> show both and ask`, note: ['You need the base version. Without it you cannot see who changed what.', 'শুরুর রূপটি (base) লাগবেই। না হলে কে কী বদলেছে বোঝা যায় না।'] },
            mistakes: [['Trusting the clock of each phone to decide who was last.', 'কে শেষে লিখেছে তা ফোনের ঘড়ি দেখে ঠিক করা।'], ['Telling people "Saved" when it is only on the phone.', 'শুধু ফোনে আছে, অথচ “Saved” বলা।']],
            task: ['Write merge(base, a, b) for flat objects. Return the result and the list of fields where a person must decide.', 'সাধারণ object-এর জন্য merge(base, a, b) লিখুন। ফল দিন, আর কোন ঘরে মানুষকে ঠিক করতে হবে তার তালিকাও দিন।'], link: 'commerce',
            quiz: [{ q: ['A changed only the place, B only the day. Merge gives', 'A শুধু জায়গা, B শুধু দিন বদলেছেন। মেলালে'], right: ['both changes', 'দুটি বদলই থাকে'], wrong: [['only the change of A', 'শুধু A-রটি থাকে'], ['a conflict', 'সংঘাত হয়']], why: ['They touched different fields.', 'তাঁরা আলাদা ঘরে হাত দিয়েছেন।'] },
                { q: ['What should the app say while offline?', 'Offline থাকলে অ্যাপ কী বলবে?'], right: ['Saved on this phone, waiting to send', 'এই ফোনে আছে, পাঠানো বাকি'], wrong: [['Saved', 'সেভ হয়েছে'], ['Nothing', 'কিছুই না']], why: ['It is true, and people can decide what to do.', 'এটি সত্যি, আর মানুষ বুঝে সিদ্ধান্ত নিতে পারেন।'] }] },
        { id: 'do-less', title: ['Launch, and make it faster by doing less', 'Launch, আর কম কাজ করে দ্রুত হওয়া'], min: 25,
            idea: [['A slow page is a chain. The page loads scripts, asks the API, the API asks the database six times. Look at the whole time in the Network panel first. Then remove steps before you speed up steps: one answer instead of five, no request that nobody uses.', 'ধীর পাতা একটি শিকল। পাতা script আনে, API-কে জিজ্ঞেস করে, API database-কে ছয়বার জিজ্ঞেস করে। আগে Network-এ পুরো সময়টা দেখুন। তারপর ধাপ দ্রুত করার আগে ধাপ বাদ দিন: পাঁচ উত্তরের বদলে একটি, কেউ লাগায় না এমন request নয়।'],
                ['A launch is not the end. On the day itself have ready: who watches, what numbers are normal, how to go back, and where users can write. In the first week, watch five people use it without helping. You will learn more than from a month of guessing.', 'Launch মানে শেষ নয়। সেদিন যা তৈরি থাকবে: কে নজর রাখবে, কোন সংখ্যা স্বাভাবিক, ফেরার পথ কী, আর মানুষ কোথায় লিখবেন। প্রথম সপ্তাহে সাহায্য না করে পাঁচজনকে ব্যবহার করতে দেখুন। এক মাস আন্দাজের চেয়ে বেশি শিখবেন।']],
            example: { code: `Made-up numbers for a product page

Before   page 300 ms -> /product -> /price -> /reviews -> /user   1,900 ms
After    one answer with product, price and 3 reviews              700 ms
         reviews 4 to 40 only when people scroll down

Launch list: watcher, normal numbers, way back, feedback form`, note: ['Nothing was made quicker. Three waits were just removed.', 'কোনো কিছু দ্রুত করা হয়নি। শুধু তিনটি অপেক্ষা বাদ গেছে।'] },
            mistakes: [['Adding a cache to hide five useless requests.', 'অকাজের পাঁচটি request ঢাকতে cache বসানো।'], ['Launching and then going on a trip.', 'Launch দিয়েই বেড়াতে চলে যাওয়া।']],
            task: ['Draw the chain of your slowest page with the time for each step. Remove one step and measure again.', 'আপনার সবচেয়ে ধীর পাতার শিকল আঁকুন, প্রতিটি ধাপের সময়সহ। একটি ধাপ বাদ দিয়ে আবার মাপুন।'], link: 'ibm',
            quiz: [{ q: ['Four requests wait for each other, 300 ms each. Best first idea?', 'চারটি request একটির পর একটি, প্রতিটি ৩০০ ms। প্রথমে কী ভাববেন?'], right: ['Answer them with one request', 'এক request-এ সব উত্তর দেওয়া'], wrong: [['Buy a faster server', 'দ্রুত server কেনা'], ['Add a spinner', 'Spinner বসানো']], why: ['Three waits disappear.', 'তিনটি অপেক্ষা চলে যায়।'] },
                { q: ['What do you need before the launch?', 'Launch-এর আগে কী লাগবে?'], right: ['A tested way back', 'পরীক্ষা করা ফেরার পথ'], wrong: [['A perfect product', 'নিখুঁত product'], ['More features', 'আরও feature']], why: ['Something will go wrong, and then you are calm.', 'কিছু না কিছু ভুল হবেই, তখন শান্ত থাকা যাবে।'] }] }
    ]
});
