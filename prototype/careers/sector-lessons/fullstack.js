// Lessons of the full-stack sector. Format: careers/sector-lessons.js.
SectorLessons.add('fullstack', {
    'one-feature': [
        { id: 'three-layers', title: ['Page, API, database: who does what', 'পেজ, API, ডেটাবেস: কার কী কাজ'], min: 20,
            idea: [['Every feature lives in three places. The page shows and asks. The API decides and protects. The database remembers and keeps the last rules. Press "Save review" and the same words travel through all three.', 'প্রতিটি ফিচার তিনটি জায়গায় ছড়িয়ে থাকে। পেজ দেখায় আর মানুষের কাছ থেকে তথ্য নেয়। API সিদ্ধান্ত নেয় আর পাহারা দেয়। ডেটাবেস মনে রাখে, আর শেষ নিয়মগুলো সেখানেই থাকে। আপনি “রিভিউ সেভ করুন” চাপলে একই কথাগুলো এই তিনটির ভেতর দিয়েই যায়।'],
                ['Most confusion comes from putting work in the wrong place. The price of an order is worked out by the API, because the page can be changed by its user. The colour of an error is a job for the page. A unique email is a job for the database.', 'বেশির ভাগ গোলমাল হয় কাজটি ভুল জায়গায় রাখলে। অর্ডারের দাম হিসাব করবে API, কারণ পেজের জিনিস ব্যবহারকারী নিজেই বদলাতে পারেন। এররের রং কী হবে, সেটি পেজের কাজ। আর একই ইমেইল দিয়ে যেন দুটি অ্যাকাউন্ট না হয়, তা দেখবে ডেটাবেস।']],
            example: { code: `Page:     "Your rating" 4 stars, text, button
          sends {"bookId": 7, "stars": 4, "text": "Lovely"}
API:      logged in? stars 1 to 5? read the book?
          adds user_id from the session
Database: UNIQUE (user_id, book_id), CHECK (stars BETWEEN 1 AND 5)
          returns the new row`, note: ['user_id does not come from the page. The API adds it.', 'user_id পেজ থেকে আসে না। কে লগইন করে আছেন তা দেখে API নিজেই এটি যোগ করে।'] },
            mistakes: [['Sending the total price from the page and believing it.', 'পেজ থেকে মোট দাম পাঠানো, আর যাচাই না করেই সেটি বিশ্বাস করা।'], ['Letting the page talk to the database directly with a secret key.', 'গোপন key পেজে রেখে সেখান থেকে সরাসরি ডেটাবেসে যাওয়া।']],
            task: ['Take "like a photo" from any app. Write what each of the three layers does, in three lines each.', 'যেকোনো অ্যাপের “ছবিতে like দেওয়া” ফিচারটি নিন। তিনটি স্তরের কোনটি কী করে, প্রতিটির জন্য তিন লাইনে লিখুন।'], link: 'fso',
            quiz: [{ q: ['Where is the discount worked out?', 'ছাড়ের হিসাব কোথায় হবে?'], right: ['In the API', 'API-তে'], wrong: [['In the page only', 'শুধু পেজে'], ['In the CSS', 'CSS-এ']], why: ['The page can be changed by the person who uses it.', 'যিনি পেজটি ব্যবহার করছেন, তিনি চাইলে সেটি বদলেও ফেলতে পারেন।'] },
                { q: ['One review per person and book. Which layer makes it certain?', 'একজন মানুষ একটি বইয়ে একটিই রিভিউ দিতে পারবেন। কোন স্তর এটি নিশ্চিত করবে?'], right: ['The database with UNIQUE', 'ডেটাবেস, UNIQUE দিয়ে'], wrong: [['The page with a hidden button', 'পেজ, বোতাম লুকিয়ে'], ['The router', 'Router']], why: ['Two requests at once can pass every other check.', 'দুটি রিকোয়েস্ট একই মুহূর্তে এলে অন্য সব যাচাই দুটিকেই পার করে দিতে পারে।'] }] },
        { id: 'thin-slice', title: ['Build a thin slice first', 'আগে একটি পাতলা টুকরো বানান'], min: 20,
            idea: [['Beginners build all tables, then all routes, then all pages. For weeks nothing works. Build one thin slice instead: one button, one route, one table, ugly but working from end to end. Then add the next slice.', 'নতুনরা আগে সব টেবিল বানান, তারপর সব route, তারপর সব পেজ। ফলে কয়েক সপ্তাহ কিছুই চলে না। তার বদলে পাতলা একটি টুকরো বানান: একটি বোতাম, একটি route, একটি টেবিল। দেখতে খারাপ হলেও শুরু থেকে শেষ পর্যন্ত যেন চলে। তারপর পরের টুকরোটি যোগ করুন।'],
                ['A slice finds the hard surprises early: the login that does not pass, the date that shifts, the server that will not start. It can also be shown to a person on day two. Order the slices by risk, not by comfort.', 'এভাবে কঠিন চমকগুলো শুরুতেই ধরা পড়ে: লগইন ঠিকমতো যাচ্ছে না, তারিখ এক দিন সরে যাচ্ছে, সার্ভার চালুই হচ্ছে না। আবার দ্বিতীয় দিনেই কাউকে কিছু একটা দেখানো যায়। কোন টুকরো আগে করবেন, তা ঠিক করুন ঝুঁকি দেখে, কোনটি আরামের তা দেখে নয়।']],
            example: { code: `Book club app
Slice 1  show a list of books from the database      day 1
Slice 2  add a review, no login yet, name typed by hand
Slice 3  real login
Slice 4  edit and delete my own review
Slice 5  make it pretty, empty and error states`, note: ['After slice 1 every tool is already connected and online.', 'প্রথম টুকরোটি হয়ে গেলেই সব টুল একসঙ্গে জোড়া লেগে যায়, আর অ্যাপটিও অনলাইনে চলে আসে।'] },
            mistakes: [['Three weeks of design for a login page.', 'লগইন পেজের ডিজাইনেই তিন সপ্তাহ।'], ['A slice that ends at the API: "only the page is missing".', 'API পর্যন্ত বানিয়ে “শুধু পেজটা বাকি” বলে টুকরোটি ফেলে রাখা।']],
            task: ['Cut your project idea into five slices. Each must be something a friend can click. Build the first one today.', 'আপনার প্রজেক্টের ভাবনাটি পাঁচ টুকরো করুন। প্রতিটি যেন আপনার একজন বন্ধু চেপে চেপে দেখতে পারেন। প্রথমটি আজই বানান।'], link: 'cs50w',
            quiz: [{ q: ['Which is a thin slice?', 'কোনটি পাতলা টুকরো?'], right: ['One form that saves one note and shows it', 'একটি form, যা একটি নোট সেভ করে দেখায়'], wrong: [['All database tables', 'সব database table'], ['The design of every page', 'সব পেজের ডিজাইন']], why: ['It goes through all layers.', 'এটি সব স্তরের ভেতর দিয়ে যায়।'] },
                { q: ['Which slice comes early?', 'কোন টুকরো আগে করবেন?'], right: ['The one with the biggest unknown', 'যেটিতে অজানা সবচেয়ে বেশি'], wrong: [['The easiest one', 'সবচেয়ে সহজটি'], ['The footer', 'Footer']], why: ['Bad news is cheap on day two.', 'খারাপ খবর দ্বিতীয় দিনেই জানলে ক্ষতি অনেক কম হয়।'] }] },
        { id: 'network-panel', title: ['Watch the conversation in the Network panel', 'নেটওয়ার্কে কথাবার্তা দেখুন'], min: 20,
            idea: [['When something fails between page and API, do not guess. Open DevTools, Network, and press the button. Is there a request at all? No: the problem is in the page. Yes: click it and read.', 'পেজ আর API-র মাঝে কিছু আটকে গেলে আন্দাজ করবেন না। DevTools-এ Network খুলে বোতামটি চাপুন। কোনো রিকোয়েস্ট কি আদৌ গেল? না গেলে সমস্যা পেজেই। গেলে সেটির ওপর ক্লিক করে পড়ুন।'],
                ['Check in this order: address and method, status, what was sent (Payload), what came back (Response), how long it took (Timing). "Copy as cURL" lets you repeat the same request without the page, so you know which side is wrong.', 'এই ক্রমে দেখুন: ঠিকানা আর method, status, কী পাঠানো হয়েছে (Payload), কী ফেরত এসেছে (Response), আর কত সময় লেগেছে (Timing)। “Copy as cURL” দিয়ে পেজ ছাড়াই একই রিকোয়েস্ট আবার পাঠানো যায়। তখন বোঝা যায় ভুলটা কোন দিকে।']],
            example: { code: `POST /api/reviews      422      64 ms
Payload   {"bookId": "7", "stars": 4}
Response  {"fields": {"bookId": "must be a number"}}

The page sends text "7", the API wants the number 7.`, note: ['Two minutes of reading, and no change to a wrong file.', 'দুই মিনিট পড়েই কারণটা পাওয়া গেল। ভুল ফাইলে হাতই দিতে হয়নি।'] },
            mistakes: [['Changing the backend before looking at the payload.', 'Payload না দেখেই backend বদলানো।'], ['Sharing a copied cURL with your login cookie inside.', 'Login cookie-সহ cURL অন্যকে পাঠানো।']],
            task: ['On your own app, cause a 404, a 422 and a lost network. Describe how each one looks in the panel.', 'নিজের অ্যাপে ইচ্ছা করে একটি 404 আর একটি 422 আনুন, তারপর ইন্টারনেট বন্ধ করে দেখুন। Network-এ কোনটি কেমন দেখায়, লিখে রাখুন।'], link: 'network',
            quiz: [{ q: ['You press Save and no request appears. Where is the bug?', 'সেভ চাপলেন, কিন্তু Network-এ কোনো রিকোয়েস্ট দেখা গেল না। বাগটি কোথায়?'], right: ['In the page', 'পেজে'], wrong: [['In the database', 'ডেটাবেসে'], ['In the API', 'API-তে']], why: ['The API was never asked.', 'API-কে তো কিছু বলাই হয়নি।'] },
                { q: ['Where do you see what the page sent?', 'পেজ কী পাঠাল, কোথায় দেখবেন?'], right: 'Payload', wrong: ['Response', 'Timing'], why: ['Response is what came back.', 'Response হলো যা ফেরত এল।'] }] },
        { id: 'one-language', title: ['Choose a stack and keep it small', 'Stack বাছুন, ছোট রাখুন'], min: 15,
            idea: [['A stack is the set of tools for all layers, for example React, Node and PostgreSQL. Any well-known set can build your project. Choose what many people use, has good documents, and you can explain. Then stay with it for a year.', 'সব স্তরের জন্য যে টুলগুলো বেছে নেন, সেগুলোকে একসঙ্গে বলে stack। যেমন React, Node আর PostgreSQL। পরিচিত যেকোনো stack দিয়েই আপনার প্রজেক্ট হবে। এমনটি নিন যা অনেকে ব্যবহার করেন, যার ভালো ডকুমেন্টেশন আছে, আর যা আপনি অন্যকে বোঝাতে পারবেন। তারপর এক বছর সেটির সঙ্গেই থাকুন।'],
                ['A framework such as Next.js puts page and server in one project. That is handy, but learn what runs where. Every extra tool must earn its place: another thing to learn, update and repair at night.', 'Next.js-এর মতো framework পেজ আর সার্ভারকে এক প্রজেক্টে রাখে। এতে সুবিধা হয়, তবে কোন কোড কোথায় চলে তা শিখে নিন। বাড়তি প্রতিটি টুলের পেছনে একটি ভালো কারণ থাকা চাই, কারণ সেটিও শিখতে হবে, আপডেট করতে হবে, আর রাতে নষ্ট হলে সারাতে হবে।']],
            example: { code: `Small shop, one student, six weeks

Need                    Choice              Not now
pages and API           Next.js             separate services
data                    PostgreSQL          MongoDB as well
login                   a proven library    own login system
pictures                file storage        own image server
search                  SQL ILIKE           Elasticsearch`, note: ['The last column is as important as the middle one.', 'শেষের কলামটিও মাঝেরটির মতোই জরুরি।'] },
            mistakes: [['Changing the stack in the third week because of a video.', 'একটি ভিডিও দেখে তৃতীয় সপ্তাহে এসে পুরো stack বদলে ফেলা।'], ['Writing your own password system for a real product.', 'মানুষ ব্যবহার করবেন এমন অ্যাপে পাসওয়ার্ডের পুরো ব্যবস্থাটি নিজে বানানো।']],
            task: ['Fill in the table above for your own project. Give one reason for each choice, and one for each "not now".', 'ওপরের টেবিলটি নিজের প্রজেক্টের জন্য পূরণ করুন। যা বেছে নিলেন আর যা “এখন নয়” বললেন, দুটিরই একটি করে কারণ লিখুন।'], link: 'odin',
            quiz: [{ q: ['Best reason to choose a tool for a first product?', 'প্রথম প্রোডাক্টে টুল বাছার ভালো কারণ?'], right: ['Well known, well documented, and I can explain it', 'এটি অনেকে চেনেন, ভালো ডকুমেন্টেশন আছে, আর আমি এটি বোঝাতে পারি'], wrong: [['It came out last week', 'গত সপ্তাহে এসেছে'], ['It has the nicest logo', 'লোগো সুন্দর']], why: ['You will get help when you are stuck.', 'আটকে গেলে সাহায্য পাবেন।'] },
                { q: ['A shop with 200 products needs search. Start with', '২০০টি পণ্যের একটি দোকানে search লাগবে। কী দিয়ে শুরু করবেন?'], right: ['a simple SQL search', 'সহজ SQL দিয়ে'], wrong: [['a search cluster', 'আলাদা search cluster দিয়ে'], ['an AI model', 'AI model দিয়ে']], why: ['200 rows are nothing for a database.', 'ডেটাবেসের কাছে ২০০ row কিছুই না।'] }] }
    ],
    contract: [
        { id: 'api-contract', title: ['Write the contract before the code', 'কোডের আগে চুক্তি লিখুন'], min: 20,
            idea: [['Two people build one feature, one the page, one the API. If they do not agree first, one says "userName" and the other "name". A contract writes down the path, the fields with their types, and every error.', 'দুজন মিলে একটি ফিচার বানাচ্ছেন, একজন পেজ, আরেকজন API। আগে কথা না বললে একজন লেখেন “userName”, আরেকজন “name”। তাই আগে একটি চুক্তি লিখে নিন। সেখানে থাকবে ঠিকানা, কোন কোন ঘর আছে, প্রতিটির ধরন, আর কী কী এরর আসতে পারে।'],
                ['Now both can work at the same time: the page uses a made-up answer in the agreed shape. OpenAPI is a common way to write this down. Tools can turn it into documents, types and tests.', 'এবার দুজনে একসঙ্গে কাজ করতে পারবেন, কারণ পেজটি আপাতত চুক্তির মতো বানানো একটি উত্তর দিয়েই চলবে। এমন চুক্তি লেখার প্রচলিত একটি নিয়ম হলো OpenAPI। সেখান থেকে টুল দিয়ে ডকুমেন্টেশন, type আর test বানানো যায়।']],
            example: { code: `POST /api/reviews
Send:   { bookId: number, stars: 1..5, text: string up to 1000 }
201:    { id: number, stars: number, text: string,
          author: { id: number, name: string }, createdAt: string }
401:    not logged in
409:    you already reviewed this book
422:    { fields: { [name]: string } }`, note: ['Ten lines, and three quarrels less.', 'মাত্র দশ লাইন, তাতে তিনটি ঝগড়া কম।'] },
            mistakes: [['A contract without the errors.', 'চুক্তিতে এররের কথা না রাখা।'], ['Changing a field in the API and telling nobody.', 'API-র একটি ঘর বদলে কাউকে না জানানো।']],
            task: ['Write the contract for "book a seat". Give it to a friend: can they build the page without asking you?', '“সিট book করা”-র জন্য একটি চুক্তি লিখুন। একজন বন্ধুকে দিন। আপনাকে কিছু না জিজ্ঞেস করে তিনি কি পেজটি বানাতে পারবেন?'], link: 'openapi',
            quiz: [{ q: ['What must a contract also contain?', 'চুক্তিতে আর কী থাকতেই হবে?'], right: ['The possible errors', 'সম্ভাব্য এরর'], wrong: [['The names of the tables', 'Table-এর নাম'], ['The colours of the page', 'পেজের রং']], why: ['The page must show something for each one.', 'প্রতিটির জন্য পেজকে কিছু দেখাতে হয়।'] },
                { q: ['The API is not ready. The page developer can', 'API তৈরি হয়নি। যিনি পেজ বানান তিনি'], right: ['use a made-up answer in the agreed shape', 'চুক্তির মতো বানানো একটি উত্তর দিয়ে কাজ চালিয়ে যেতে পারেন'], wrong: [['only wait', 'শুধু অপেক্ষা করতে পারেন'], ['choose own field names', 'নিজের মতো নাম দিতে পারেন']], why: ['Later the real answer fits.', 'পরে আসল উত্তরও মিলে যায়।'] }] },
        { id: 'row-to-response', title: ['A row is not an answer', 'ডেটাবেসের row সরাসরি উত্তর নয়'], min: 20,
            idea: [['A users row holds the password hash, the phone, notes of the staff. If you send the row as it is, you send all of that. The page may not show it, but the Network panel does. Build the answer by hand, field by field.', 'ডেটাবেসে একজন ইউজারের সারিতে পাসওয়ার্ডের hash, ফোন নম্বর, এমনকি কর্মীদের লেখা নোটও থাকে। সারিটি যেমন আছে তেমনই পাঠালে সবই চলে যায়। পেজে দেখা না গেলেও Network খুললে দেখা যায়। তাই উত্তরটি নিজের হাতে বানান, একটি একটি ঘর বেছে।'],
                ['This also protects you from change. The column cust_nm can get a new name while the API still says name. Give public and private views their own functions, because I may see my own phone number and you may not.', 'এতে আরেকটি লাভ আছে। ডেটাবেসে cust_nm কলামের নাম বদলালেও API আগের মতোই name পাঠাতে পারে। নিজের জন্য আর অন্যদের জন্য আলাদা function রাখুন, কারণ আমার ফোন নম্বর আমি দেখতে পারি, আপনি পারেন না।']],
            example: { code: `const publicUser = row => ({
  id: row.id,
  name: row.cust_nm,
  joined: row.created_at.toISOString().slice(0, 10)
});
const ownProfile = row => ({ ...publicUser(row), phone: row.phone });

res.json(rows.map(publicUser));`, note: ['A new secret column stays secret, because nobody listed it.', 'পরে নতুন কোনো গোপন কলাম যোগ হলেও সেটি বাইরে যাবে না, কারণ তালিকায় তার নামই নেই।'] },
            mistakes: [['delete row.password and hope that nothing else is secret.', 'delete row.password লিখেই ভাবা যে আর গোপন কিছু রইল না।'], ['SELECT * all the way to the browser.', 'SELECT * করে সোজা ব্রাউজারে পাঠানো।']],
            task: ['Open the Network panel on your own app. Read every field of one answer. Which ones does the page never use?', 'নিজের অ্যাপে Network খুলে একটি উত্তরের প্রতিটি ঘর পড়ুন। পেজটি কোন ঘরগুলো কখনোই ব্যবহার করে না?'], link: 'realworld',
            quiz: [{ q: ['Which way is safest?', 'কোনটি সবচেয়ে নিরাপদ?'], right: ['List the fields that go out', 'যা যাবে তার তালিকা করা'], wrong: [['Delete the fields that must not go out', 'যা যাবে না তা মোছা'], ['Hide the fields with CSS', 'CSS দিয়ে লুকানো']], why: ['New columns are left out by themselves.', 'নতুন কলাম নিজে থেকেই বাদ থাকে।'] },
                { q: ['The page does not show the phone number, but the API sends it. Is that a leak?', 'পেজে ফোন নম্বর দেখা যায় না, কিন্তু API সেটি পাঠাচ্ছে। তথ্য কি বাইরে চলে যাচ্ছে?'], right: ['Yes', 'হ্যাঁ'], wrong: [['No', 'না'], ['Only on phones', 'শুধু ফোনে']], why: ['Anyone can read the answer in DevTools.', 'DevTools-এ যে কেউ উত্তরটি পড়তে পারে।'] }] },
        { id: 'dates-money', title: ['Dates and money across the layers', 'তারিখ ও টাকা, সব স্তরে'], min: 20,
            idea: [['0.1 + 0.2 is 0.30000000000000004 in JavaScript. So keep money as a whole number of paisa: 1250 means 12.50 taka. Divide only when you show it. Say it in the name: totalPaisa.', 'JavaScript-এ 0.1 + 0.2 হয় 0.30000000000000004। তাই টাকা রাখুন পয়সার পূর্ণসংখ্যায়: 1250 মানে 12.50 টাকা। ভাগ করুন শুধু দেখানোর সময়। আর নামেই বলে দিন এটি পয়সা, যেমন totalPaisa।'],
                ['A moment is saved in UTC and shown in the time zone of the person: 14:00 UTC is 20:00 in Dhaka. A birthday is not a moment. Send it as plain text, "2005-03-26", or it can slip by a day somewhere.', 'কোনো ঘটনার সময় সেভ করুন UTC-তে, আর দেখান মানুষ যেখানে আছেন সেখানকার সময়ে। 14:00 UTC মানে ঢাকায় 20:00। তবে জন্মদিন কোনো মুহূর্ত নয়। সেটি সাধারণ লেখা হিসেবে পাঠান, "2005-03-26"। না হলে কোথাও না কোথাও এক দিন সরে যেতে পারে।']],
            example: { code: `{ "totalPaisa": 125000, "createdAt": "2026-12-27T14:00:00Z",
  "birthday": "2005-03-26" }

new Intl.NumberFormat('bn-BD', { style: 'currency', currency: 'BDT' })
  .format(125000 / 100);

new Date(createdAt).toLocaleString('bn-BD', { timeZone: 'Asia/Dhaka' });`, note: ['The Z at the end means UTC. Without it, each computer may read its own time.', 'শেষের Z মানে সময়টি UTC-তে লেখা। এটি না থাকলে প্রতিটি কম্পিউটার নিজের এলাকার সময় ধরে নিতে পারে।'] },
            mistakes: [['Money as a float in the database.', 'ডেটাবেসে টাকা float হিসেবে রাখা।'], ['new Date("2005-03-26") for a birthday, shown in New York as 25 March.', 'জন্মদিনের জন্য new Date("2005-03-26") ব্যবহার করা। New York-এ বসে দেখলে তখন ২৫ মার্চ দেখায়।']],
            task: ['Split 100 taka between three people in paisa. Who gets the extra one? Write the rule and a test.', '১০০ টাকা তিনজনের মধ্যে পয়সায় ভাগ করুন। একটি পয়সা বাড়তি থাকে, সেটি কে পাবেন? নিয়মটি ঠিক করে একটি test লিখুন।'], link: 'realworld',
            quiz: [{ q: ['How do you store 99.50 taka?', '৯৯.৫০ টাকা কীভাবে রাখবেন?'], right: '9950', wrong: ['99.5', '"99.50 tk"'], why: ['Whole numbers add up exactly.', 'পূর্ণ সংখ্যার যোগে ভুল হয় না।'] },
                { q: ['10:00 UTC in Dhaka is', '10:00 UTC মানে ঢাকায়'], right: '16:00', wrong: ['04:00', '10:00'], why: ['Dhaka is six hours ahead.', 'ঢাকা ছয় ঘণ্টা এগিয়ে।'] }] },
        { id: 'change-safely', title: ['Change the contract without breaking people', 'কাউকে না ভেঙে চুক্তি বদলানো'], min: 20,
            idea: [['Old pages stay open in tabs for days, and old phone apps for months. So the API must serve old and new at once. Adding a field is safe, if clients ignore what they do not know. Removing, renaming or changing a type breaks.', 'মানুষের ব্রাউজারে পুরোনো পেজ কয়েক দিন খোলা থাকে, আর ফোনে পুরোনো অ্যাপ থাকে কয়েক মাস। তাই API-কে একসঙ্গে নতুন আর পুরোনো, দুটির কথাই বুঝতে হয়। নতুন ঘর যোগ করা নিরাপদ, যদি অচেনা ঘর দেখলে অন্যরা সেটি এড়িয়ে যায়। কিন্তু ঘর বাদ দিলে, নাম বদলালে বা ধরন বদলালে অন্যদের কাজ ভেঙে যায়।'],
                ['Use three steps. Add the new field beside the old one. Move every client to it and watch who still uses the old. Remove it when nobody does. Real breaks go to a new version, such as /v2.', 'তিন ধাপে এগোন। আগে পুরোনো ঘরের পাশে নতুনটি যোগ করুন। তারপর সবাইকে নতুনটিতে আনুন, আর দেখুন কে এখনো পুরোনোটি ব্যবহার করছেন। কেউ না থাকলে তবেই পুরোনোটি বাদ দিন। যেসব বদলে কাজ ভাঙবেই, সেগুলো দিন নতুন ভার্সনে, যেমন /v2।']],
            example: { code: `Step 1  { "name": "Mina Akter", "firstName": "Mina", "lastName": "Akter" }
Step 2  pages use firstName and lastName, log every use of name
Step 3  no use for 30 days: remove "name"`, note: ['For a while the answer says the same thing twice. That is the price of calm.', 'কিছুদিন একই তথ্য উত্তরে দুবার থাকে। কারও কাজ না ভেঙে বদলানোর জন্য এটুকু দাম দেওয়াই যায়।'] },
            mistakes: [['Making an optional field required.', 'ঐচ্ছিক ঘরকে হঠাৎ বাধ্যতামূলক করা।'], ['Thinking that page and API are released in the same second.', 'পেজ আর API ঠিক একই সেকেন্ডে বদলে যায়, এমন ধরে নেওয়া।']],
            task: ['Your API sends price: 250 in taka. Plan the change to pricePaisa: 25000 in three steps, with a check for each.', 'আপনার API টাকায় price: 250 পাঠায়। এটিকে pricePaisa: 25000 করতে হবে। তিনটি ধাপ লিখুন, আর প্রতিটির পরে কী দেখে বুঝবেন সব ঠিক আছে, তা-ও লিখুন।'], link: 'openapi',
            quiz: [{ q: ['Which change is safe for old clients?', 'পুরোনো client-এর জন্য কোন বদল নিরাপদ?'], right: ['A new extra field in the answer', 'উত্তরে নতুন বাড়তি ঘর'], wrong: [['price from number to text', 'price সংখ্যা থেকে লেখা করা'], ['A new required field in the request', 'রিকোয়েস্টে নতুন বাধ্যতামূলক ঘর']], why: ['Old clients simply do not read it.', 'পুরোনো client সেটি পড়েই না।'] },
                { q: ['When may you remove the old field?', 'পুরোনো ঘর কখন মুছবেন?'], right: ['When the logs show that nobody uses it', 'লগে যখন দেখা যায় কেউ নেয় না'], wrong: [['As soon as the new one works', 'নতুনটি চললেই'], ['On the first of the month', 'মাসের প্রথম দিনে']], why: ['Measure instead of hoping.', 'আশা নয়, মেপে দেখুন।'] }] }
    ],
    connect: [
        { id: 'four-states', title: ['Loading, empty, error, ready', 'আসছে, খালি, এরর, তৈরি'], min: 20,
            idea: [['Every screen with data has four states. Loading: tell people to wait. Empty: it worked, but there is nothing yet, so show the first step. Error: say what happened and offer another try. Ready: the design you drew.', 'যে স্ক্রিনে তথ্য দেখানো হয়, তার চারটি অবস্থা থাকে। লোড হচ্ছে: মানুষকে একটু অপেক্ষা করতে বলুন। খালি: সব ঠিক আছে, শুধু এখনো কিছু নেই, তাই প্রথমে কী করতে হবে দেখান। এরর: কী হয়েছে বলুন, আর আবার চেষ্টা করার সুযোগ দিন। তৈরি: যে ডিজাইনটি আপনি এঁকেছেন।'],
                ['Keep the state as one word, not three booleans. With isLoading, isError and data you can reach the nonsense "loading and failed at once". With one status you cannot.', 'অবস্থাটি রাখুন একটি শব্দে, তিনটি boolean-এ নয়। isLoading, isError আর data আলাদা থাকলে “লোডও হচ্ছে, আবার ব্যর্থও হয়েছে”, এমন অদ্ভুত অবস্থাও হয়ে যেতে পারে। একটি status থাকলে তা সম্ভব নয়।']],
            example: { code: `const [view, setView] = useState({ status: 'loading' });

if (view.status === 'loading') return <p role="status">Loading reviews...</p>;
if (view.status === 'error')   return <Retry onClick={load} />;
if (view.reviews.length === 0) return <p>No reviews yet. Write the first one.</p>;
return <ReviewList items={view.reviews} />;`, note: ['Empty is not an error. It is an invitation.', 'খালি মানে এরর নয়, এটি একটি আমন্ত্রণ।'] },
            mistakes: [['A spinner that turns for ever after an error.', 'এরর হয়ে যাওয়ার পরেও spinner ঘুরতেই থাকা।'], ['Showing "No reviews" while they are still loading.', 'তথ্য এখনো আসছে, অথচ “কোনো রিভিউ নেই” দেখিয়ে দেওয়া।']],
            task: ['Set the network to Slow in DevTools, then to Offline. Take a picture of all four states of one page of yours.', 'DevTools-এ ইন্টারনেট প্রথমে Slow, পরে Offline করুন। আপনার একটি পেজের চারটি অবস্থারই ছবি তুলুন।'], link: 'fso2',
            quiz: [{ q: ['The API answers 200 with []. Which state?', 'API 200 দিয়ে [] পাঠাল। কোন অবস্থা?'], right: ['Empty', 'খালি'], wrong: [['Error', 'Error'], ['Loading', 'আসছে']], why: ['The request worked. There is just nothing yet.', 'রিকোয়েস্ট ঠিকই কাজ করেছে, শুধু দেখানোর মতো এখনো কিছু নেই।'] },
                { q: ['Why one status word instead of three booleans?', 'তিনটি boolean-এর বদলে একটি status রাখা ভালো কেন?'], right: ['Impossible mixes cannot happen', 'অসম্ভব মিশ্রণ আর হয় না'], wrong: [['It is faster', 'দ্রুত চলে'], ['React demands it', 'React এটাই চায়']], why: ['A single value is only one thing at a time.', 'একটি মান একসময়ে একটিই হয়।'] }] },
        { id: 'fetch-errors', title: ['fetch does not fail on 500', '500 এলেও fetch ব্যর্থ হয় না'], min: 20,
            idea: [['For fetch, any answer is a success, also 404 and 500. Only a broken network throws. So write one small helper for the whole app that checks ok, reads the body safely and throws a useful error.', 'fetch-এর কাছে যেকোনো উত্তরই সফল, এমনকি 404 বা 500 হলেও। শুধু নেটওয়ার্ক না থাকলে সে এরর দেয়। তাই পুরো অ্যাপের জন্য ছোট একটি helper লিখুন, যা ok দেখে, উত্তরটি সাবধানে পড়ে, আর সমস্যা হলে কাজের একটি এরর দেয়।'],
                ['Different failures need different reactions. 401: go to login. 422: show the messages at the fields. 429 or 503: wait and try again. No network: say so. An endless wait is a failure too, so set a time limit.', 'একেক সমস্যায় একেক কাজ করতে হয়। 401 এলে লগইন পেজে পাঠান। 422 এলে যে ঘরে ভুল, তার পাশে মেসেজ দেখান। 429 বা 503 এলে একটু পরে আবার চেষ্টা করুন। ইন্টারনেট না থাকলে সেটিই বলুন। আর অনন্তকাল অপেক্ষা করাও একটি সমস্যা, তাই সময়ের সীমা দিন।']],
            example: { code: `async function api(path, options = {}) {
  const res = await fetch('/api' + path, {
    signal: AbortSignal.timeout(10000), ...options });
  const body = await res.json().catch(() => null);
  if (!res.ok) throw Object.assign(
    new Error(body?.error ?? 'Request failed'),
    { status: res.status, fields: body?.fields });
  return body;
}`, note: ['A proxy may answer with an HTML page. The catch keeps that from crashing you.', 'মাঝপথের কোনো সার্ভার JSON-এর বদলে HTML পেজ পাঠিয়ে দিতে পারে। catch থাকায় তখনও অ্যাপ ভেঙে পড়ে না।'] },
            mistakes: [['The same "Something went wrong" for all cases.', 'যা-ই হোক না কেন, সব সময় একই “কিছু একটা ভুল হয়েছে” দেখানো।'], ['Trying a POST again by yourself without an idempotency key.', 'Idempotency key ছাড়াই একটি POST নিজে থেকে আবার পাঠানো।']],
            task: ['Write the helper for your app and replace every direct fetch. Test it with 401, 422, 500 and no network.', 'আপনার অ্যাপের জন্য helper-টি লিখুন, আর যেখানে যেখানে সরাসরি fetch আছে সেখানে এটি বসান। তারপর 401, 422, 500 আর ইন্টারনেট ছাড়া পরীক্ষা করুন।'], link: 'fso2',
            quiz: [{ q: ['When does fetch itself throw?', 'fetch নিজে কখন এরর দেয়?'], right: ['When no answer arrives', 'কোনো উত্তর না এলে'], wrong: ['404', '500'], why: ['Every answer counts as success for fetch.', 'fetch-এর কাছে যেকোনো উত্তরই সফল।'] },
                { q: ['The answer is 422 with fields. The page should', '422 এল, সঙ্গে fields। পেজ কী করবে?'], right: ['show each message at its field', 'প্রতিটি বার্তা তার ঘরের পাশে দেখাবে'], wrong: [['go to the login', 'লগইনে নেবে'], ['send it again', 'আবার পাঠাবে']], why: ['The person can fix it at once.', 'মানুষ তখনই ঠিক করতে পারেন।'] }] },
        { id: 'keep-input', title: ['Never lose what people typed', 'মানুষের লেখা কখনো হারাবেন না'], min: 20,
            idea: [['Someone writes a review for ten minutes on a phone. The bus enters a tunnel, the request fails, and the form is empty. They will not write it again. Clear a form only after the server has said yes.', 'কেউ বাসে বসে ফোনে দশ মিনিট ধরে একটি রিভিউ লিখলেন। বাস টানেলে ঢুকল, রিকোয়েস্ট ব্যর্থ হলো, আর ফর্মটিও খালি হয়ে গেল। তিনি আর কখনো সেটি লিখবেন না। তাই সার্ভার “হয়েছে” বলার পরেই ফর্ম খালি করুন, তার আগে নয়।'],
                ['While sending, disable the button, so there is no second send. For long texts, keep a draft in localStorage and delete it after success. On an error move the focus to the message, so a screen reader reads it too.', 'পাঠানোর সময় বোতামটি বন্ধ রাখুন, যেন দুবার না যায়। লেখা লম্বা হলে localStorage-এ একটি খসড়া রাখুন, আর কাজ হয়ে গেলে মুছে দিন। এরর হলে focus মেসেজটির ওপর নিয়ে যান, তাহলে screen reader-ও সেটি পড়ে শোনাবে।']],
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
}`, note: ['setText("") comes after await. That order is the whole lesson.', 'setText(\'\') লেখা আছে await-এর পরে। এই ক্রমটুকুই পুরো পাঠের মূল কথা।'] },
            mistakes: [['Clearing the form at the start of submit.', 'Submit-এর শুরুতেই form খালি করা।'], ['Saving card numbers or passwords as a draft.', 'কার্ডের নম্বর বা পাসওয়ার্ড খসড়া হিসেবে জমা রাখা।']],
            task: ['Go offline and send every form you have built. Which ones lose the text? Fix them.', 'ইন্টারনেট বন্ধ করে আপনার বানানো প্রতিটি ফর্ম পাঠিয়ে দেখুন। কোন কোন ফর্মের লেখা হারিয়ে গেল? সেগুলো ঠিক করুন।'], link: 'fso2',
            quiz: [{ q: ['When do you clear the form?', 'Form কখন খালি করবেন?'], right: ['After the server confirms', 'সার্ভার নিশ্চিত করার পরে'], wrong: [['When the button is pressed', 'বোতাম চাপলেই'], ['After three seconds', 'তিন সেকেন্ড পরে']], why: ['Until then the text exists only here.', 'তার আগে লেখাটি শুধু এখানেই আছে।'] },
                { q: ['Which draft must never go to localStorage?', 'কোন লেখার খসড়া কখনো localStorage-এ রাখবেন না?'], right: ['A password', 'Password'], wrong: [['A review', 'Review'], ['A search word', 'খোঁজার শব্দ']], why: ['Every script on the page can read it.', 'পেজের যেকোনো স্ক্রিপ্ট localStorage পড়তে পারে।'] }] },
        { id: 'where-render', title: ['Where is the page built?', 'পেজ কোথায় তৈরি হয়?'], min: 25,
            idea: [['Three choices. Static: built once before anyone asks, for a page that is the same for all. On the server: built for each request, for fresh or personal pages that must appear fast or be found by Google. In the browser: for tools that people click in all day.', 'পেজ বানানোর তিনটি উপায় আছে। Static: কেউ চাওয়ার আগেই একবার বানিয়ে রাখা, যখন সবাই একই জিনিস দেখেন। সার্ভারে: প্রতিটি রিকোয়েস্টে নতুন করে বানানো, যখন তথ্য টাটকা বা ব্যক্তিগত, দ্রুত দেখাতে হয়, বা Google-এ খুঁজে পেতে হয়। ব্রাউজারে: যেসব টুলে মানুষ সারা দিন ক্লিক করেন।'],
                ['You can mix them on one page. In React, a server component can read the database and sends no JavaScript of its own. A client component handles clicks. Never pass a secret from server to client: whatever reaches the browser is public.', 'একই পেজে এগুলো মিশিয়েও ব্যবহার করা যায়। React-এ server component ডেটাবেস থেকে পড়তে পারে, আর ব্রাউজারে নিজের কোনো JavaScript পাঠায় না। ক্লিকের কাজ সামলায় client component। সার্ভার থেকে client-এ কখনো গোপন কিছু দেবেন না, কারণ ব্রাউজারে যা যায় তা সবাই দেখতে পারেন।']],
            example: { code: `/about           static       changes twice a year
/books/7         server       search engines, fresh stock
/books/7 "Like"  client       one small button
/dashboard       client       charts and filters all day`, note: ['Only the Like button of the book page needs JavaScript of its own.', 'বইয়ের পেজটিতে নিজের JavaScript লাগছে শুধু Like বোতামটির জন্য।'] },
            mistakes: [['"use client" at the top of every file.', 'প্রতিটি ফাইলের শুরুতেই "use client" লিখে দেওয়া।'], ['Rendering the time on the server and again in the browser, so the two do not match.', 'সার্ভার আর ব্রাউজারে আলাদা আলাদা করে এখনকার সময় বসানো। তখন দুই জায়গার লেখা মেলে না।']],
            task: ['Take five pages of a news site. For each one choose static, server or client, with one reason.', 'খবরের একটি সাইট থেকে পাঁচটি পেজ নিন। প্রতিটির জন্য static, সার্ভার নাকি client ভালো হবে, কারণসহ লিখুন।'], link: 'nextlearn',
            quiz: [{ q: ['A "Contact us" page that rarely changes. Best?', '“যোগাযোগ” পেজটি বছরে এক-দুবার বদলায়। কোন উপায়টি ভালো?'], right: 'Static', wrong: ['Server', 'Client'], why: ['Build it once and serve it to all.', 'একবার বানিয়ে সবাইকে দিন।'] },
                { q: ['An API key is passed to a client component. Then', 'Client component-এ একটি API key দেওয়া হলো। তাহলে কী হবে?'], right: ['everyone can read it', 'সবাই সেটি পড়তে পারে'], wrong: [['only admins can read it', 'শুধু অ্যাডমিন পড়তে পারে'], ['React hides it', 'React লুকিয়ে রাখে']], why: ['It is part of what the browser downloads.', 'ব্রাউজার যা নামায়, এটি তারই অংশ।'] }] }
    ],
    consistency: [
        { id: 'double-click', title: ['Two clicks, one order', 'দুই ক্লিক, এক অর্ডার'], min: 20,
            idea: [['People double-click. Phones send again after a weak signal. A disabled button helps against the first and not the second. Only the server can make sure, with an idempotency key: a random id that the page creates once for each order.', 'মানুষ দুবার ক্লিক করেন। আবার সিগন্যাল দুর্বল হলে ফোন নিজেই আরেকবার পাঠায়। বোতাম বন্ধ রাখলে প্রথমটি আটকায়, দ্বিতীয়টি নয়। নিশ্চিত করতে পারে শুধু সার্ভার, একটি idempotency key দিয়ে। এটি একটি এলোমেলো id, যা পেজ প্রতিটি অর্ডারের জন্য একবারই বানায়।'],
                ['The server stores the key with UNIQUE. If the same key arrives again, it returns the first answer. Make the key when the form opens, not when the button is pressed. Otherwise two clicks have two keys.', 'সার্ভার key-টি UNIQUE হিসেবে জমা রাখে। একই key আবার এলে সে আগের উত্তরটিই ফেরত দেয়। Key বানান ফর্ম খোলার সময়, বোতাম চাপার সময় নয়। নইলে দুবার ক্লিক করলে দুটি আলাদা key হয়ে যাবে।']],
            example: { code: `// page: once, when the checkout opens
const [orderKey] = useState(() => crypto.randomUUID());

// server
const row = await db.oneOrNone(
  \`INSERT INTO orders (key, user_id, total) VALUES ($1, $2, $3)
   ON CONFLICT (user_id, key) DO NOTHING RETURNING *\`, [key, me, total]);
const order = row ?? await db.one(
  'SELECT * FROM orders WHERE key = $1 AND user_id = $2', [key, me]);`, note: ['The database decides who was first. The code needs no lock of its own.', 'কোনটি আগে এল, তা ডেটাবেসই ঠিক করে। কোডে আলাদা কোনো lock লাগে না।'] },
            mistakes: [['Comparing amount and time to guess whether it is the same order.', 'টাকার পরিমাণ আর সময় দেখে আন্দাজ করা যে এটি আগের অর্ডারটিই।'], ['Only disabling the button.', 'শুধু বোতাম বন্ধ রাখা।']],
            task: ['Send the same order twice from the terminal at the same moment. How many rows are in your table?', 'Terminal থেকে একই মুহূর্তে একই অর্ডার দুবার পাঠান। টেবিলে কয়টি সারি হলো?'], link: 'stripe',
            quiz: [{ q: ['When is the key made?', 'Key কখন বানানো হয়?'], right: ['Once, when the order form opens', 'একবার, অর্ডারের form খোলার সময়'], wrong: [['At every click', 'প্রতি ক্লিকে'], ['After the answer', 'উত্তর আসার পরে']], why: ['All clicks for one order share it.', 'এক অর্ডারের সব ক্লিকে একই key থাকে।'] },
                { q: ['The same key arrives again. The server', 'একই key আবার এল। সার্ভার'], right: ['returns the first order', 'প্রথম অর্ডারটিই ফেরত দেয়'], wrong: [['makes a second order', 'আরেকটি অর্ডার বানায়'], ['deletes the first', 'প্রথমটি মুছে দেয়']], why: ['For the person it is one order.', 'মানুষের কাছে অর্ডার একটাই।'] }] },
        { id: 'conflicts', title: ['Two people edit the same thing', 'দুজন একই জিনিস বদলাচ্ছেন'], min: 20,
            idea: [['Mina and Rahim open the same page of a wiki. Mina saves. Rahim saves a minute later and wipes out the work of Mina without knowing. This is a lost update.', 'Mina আর Rahim একই wiki পেজ খুললেন। Mina সেভ করলেন। এক মিনিট পরে Rahim-ও সেভ করলেন, আর না জেনেই Mina-র সব কাজ মুছে দিলেন। একে বলে lost update।'],
                ['Give each row a version number. The page sends back the version it has read. The server saves only if it is still the same; otherwise it answers 409. Then show both texts and let the person choose. Never decide silently.', 'প্রতিটি সারিতে একটি ভার্সন নম্বর রাখুন। পেজ যে ভার্সনটি পড়েছিল, সেভ করার সময় সেটিও পাঠাবে। নম্বর এখনো একই থাকলে তবেই সার্ভার সেভ করবে, নইলে 409 দেবে। তখন দুটি লেখাই দেখান, আর মানুষকে বেছে নিতে দিন। চুপচাপ নিজে সিদ্ধান্ত নেবেন না।']],
            example: { code: `UPDATE pages
SET body = $1, version = version + 1
WHERE id = 7 AND version = 3;

1 row changed  -> saved, version is now 4
0 rows changed -> 409 { "error": "Someone changed this page", "current": {...} }`, note: ['It is the same trick as with stock > 0: check and change in one step.', 'stock > 0-এর মতো একই কৌশল: দেখা আর বদলানো, দুটিই হয় এক ধাপে।'] },
            mistakes: [['Locking the page for an hour because someone opened it.', 'কেউ একবার খুলেছেন বলে পেজটি অন্যদের জন্য এক ঘণ্টা আটকে রাখা।'], ['Answering 409 and throwing away the text of the second person.', '409 দিয়ে দ্বিতীয় মানুষটির লেখা ফেলে দেওয়া।']],
            task: ['Open one record of your app in two windows. Change both and save. What is lost? Add a version and try again.', 'আপনার অ্যাপের একটি জিনিস দুটি window-তে খুলুন, দুটিতেই বদলে সেভ করুন। কী হারিয়ে গেল? এবার ভার্সন নম্বর যোগ করে আবার করুন।'], link: 'commerce',
            quiz: [{ q: ['Rahim sends version 3, the row has version 4. Answer?', 'Rahim পাঠালেন ভার্সন 3, কিন্তু সারিতে এখন 4। সার্ভার কী উত্তর দেবে?'], right: '409', wrong: ['200', '404'], why: ['Someone has changed it in between.', 'মাঝখানে কেউ বদলে ফেলেছে।'] },
                { q: ['What should the page do then?', 'পেজ তখন কী করবে?'], right: ['Show both texts and ask', 'দুটি লেখা দেখিয়ে জিজ্ঞেস করবে'], wrong: [['Overwrite the newer one', 'নতুনটির ওপর লিখে দেবে'], ['Drop the text of Rahim', 'Rahim-এর লেখা ফেলে দেবে']], why: ['Only a person knows what is right.', 'কোনটি ঠিক, তা মানুষই জানেন।'] }] },
        { id: 'optimistic', title: ['Show it at once, undo it if it fails', 'আগে দেখান, ব্যর্থ হলে ফেরান'], min: 20,
            idea: [['A like that waits 400 ms feels broken. So the page fills the heart at once and sends the request in the background. If the server says no, the page puts back the old state and says why. This is an optimistic update.', 'Like চাপার পরে ৪০০ ms চুপ থাকলে মনে হয় বোতামটি নষ্ট। তাই পেজ সঙ্গে সঙ্গে হৃদয়টি লাল করে দেয়, আর রিকোয়েস্ট পাঠায় পেছনে। সার্ভার “না” বললে আগের অবস্থায় ফিরে যায়, আর কারণটি জানায়। একে বলে optimistic update।'],
                ['Use it where failure is rare and harmless: likes, ticks, order of a list. Never for money, seats or deleting. There, people should see the real answer. Keep the old state before you change anything.', 'এটি ব্যবহার করুন যেখানে ব্যর্থতা কম হয় আর হলেও ক্ষতি নেই, যেমন like, টিক চিহ্ন বা তালিকার ক্রম। টাকা, সিট বা মুছে ফেলার কাজে কখনো নয়। সেখানে মানুষকে আসল উত্তরটিই দেখান। আর কিছু বদলানোর আগে পুরোনো অবস্থাটি রেখে দিন।']],
            example: { code: `async function toggleLike() {
  const before = liked;
  setLiked(!before);
  try {
    await api('/books/7/like', { method: before ? 'DELETE' : 'PUT' });
  } catch {
    setLiked(before);
    say('Your like was not saved.');
  }
}`, note: ['PUT and DELETE can be sent again safely. A "toggle" request could not.', 'PUT আর DELETE দুবার গেলেও সমস্যা হয় না। কিন্তু রিকোয়েস্টটি “উল্টে দাও” (toggle) হলে দুবারে গোলমাল হতো।'] },
            mistakes: [['No way back: the heart stays red though nothing was saved.', 'আগের অবস্থায় ফেরার ব্যবস্থা না রাখা। তখন সেভ না হলেও হৃদয়টি লালই থেকে যায়।'], ['"Payment done" before the bank has answered.', 'Bank কিছু জানানোর আগেই “টাকা দেওয়া হয়েছে” দেখানো।']],
            task: ['Build a like button and make the server fail every third time. Does the page always tell the truth in the end?', 'একটি like বোতাম বানান, আর সার্ভারকে প্রতি তৃতীয়বার ব্যর্থ হতে দিন। শেষে পেজটি কি সব সময় সত্যি অবস্থাটাই দেখায়?'], link: 'commerce',
            quiz: [{ q: ['Which action fits an optimistic update?', 'কোনটিতে optimistic update মানায়?'], right: ['Ticking a to-do', 'To-do-তে টিক দেওয়া'], wrong: [['Paying', 'টাকা দেওয়া'], ['Booking the last seat', 'শেষ সিট নেওয়া']], why: ['It rarely fails, and undoing it hurts nobody.', 'এখানে ব্যর্থতা খুব কম হয়, আর আগের অবস্থায় ফিরলেও কারও ক্ষতি হয় না।'] },
                { q: ['What do you keep before changing the screen?', 'স্ক্রিন বদলানোর আগে কী রাখবেন?'], right: ['The old state', 'পুরোনো অবস্থা'], wrong: [['The password', 'Password'], ['Nothing', 'কিছুই না']], why: ['You need it to go back.', 'ফিরতে হলে এটি লাগবে।'] }] },
        { id: 'payments', title: ['Taking money: trust the webhook', 'টাকা নেওয়া: webhook-এ ভরসা'], min: 25,
            idea: [['Card numbers never touch your server. The person pays on the page of the payment company, and comes back to yours. But "came back" is not "paid": they can close the tab after paying, or open your thank-you page without paying.', 'কার্ডের নম্বর কখনো আপনার সার্ভারে আসবে না। মানুষ টাকা দেন পেমেন্ট কোম্পানির পেজে, তারপর আপনার পেজে ফিরে আসেন। কিন্তু ফিরে আসা মানেই টাকা দেওয়া নয়। কেউ টাকা দিয়ে tab বন্ধ করে দিতে পারেন, আবার কেউ টাকা না দিয়েই সরাসরি ধন্যবাদ পেজটি খুলতে পারেন।'],
                ['The truth comes by webhook: the payment company calls an address of yours. Check the signature, because anyone can call that address. Check amount and currency. Expect the same message twice and in any order. Practise only in test mode.', 'আসল খবর আসে webhook দিয়ে: পেমেন্ট কোম্পানি আপনার একটি ঠিকানায় রিকোয়েস্ট পাঠায়। Signature মিলিয়ে নিন, কারণ ওই ঠিকানায় যে কেউ রিকোয়েস্ট পাঠাতে পারে। টাকার পরিমাণ আর মুদ্রাও মেলান। একই খবর দুবার আসতে পারে, আগে-পরেও আসতে পারে। আর অনুশীলন করুন শুধু test mode-এ।']],
            example: { code: `1  page   -> server    create order 91, status "waiting"
2  server -> payment   amount from OUR database, order 91
3  person pays there
4  payment -> server   POST /webhooks/pay  (signed)
      signature ok? amount ok? already done? then "paid"
5  page asks our server: is order 91 paid?`, note: ['Step 4 can arrive after step 5. So the page says "we are checking" and asks again.', 'কখনো ধাপ ৫ হয়ে যাওয়ার পরে ধাপ ৪ আসে। তাই পেজটি “দেখছি” লিখে আবার জিজ্ঞেস করে।'] },
            mistakes: [['Marking an order as paid on the thank-you page.', 'কেউ ধন্যবাদ পেজ খুললেই অর্ডারটিকে paid ধরে নেওয়া।'], ['A webhook without a signature check.', 'Signature না মিলিয়ে webhook নেওয়া।']],
            task: ['Do a test payment with the Stripe test cards. Then send the same webhook twice. Is the order paid only once?', 'Stripe-এর test কার্ড দিয়ে একবার টাকা দিয়ে দেখুন। তারপর একই webhook দুবার পাঠান। অর্ডারটি কি একবারই paid হলো?'], link: 'stripe',
            quiz: [{ q: ['When is an order paid?', 'অর্ডার কখন paid ধরা হবে?'], right: ['When a checked webhook says so', 'যাচাই করা webhook বললে'], wrong: [['When the thank-you page opens', 'ধন্যবাদ পেজ খুললে'], ['When the button is pressed', 'বোতাম চাপলে']], why: ['Only the payment company knows.', 'আসল খবর শুধু পেমেন্ট কোম্পানি জানে।'] },
                { q: ['Why check the signature?', 'Signature কেন মেলাবেন?'], right: ['Anyone can send a request to that address', 'ওই ঠিকানায় যে কেউ রিকোয়েস্ট পাঠাতে পারে'], wrong: [['It makes it faster', 'দ্রুত হয়'], ['It hides the amount', 'টাকার পরিমাণ লুকায়']], why: ['A forged message would give goods for free.', 'তা না হলে কেউ নকল খবর পাঠিয়ে টাকা না দিয়েই জিনিস নিয়ে যেত।'] }] }
    ],
    'login-across': [
        { id: 'page-helps-server-decides', title: ['The page helps, the server decides', 'পেজ সাহায্য করে, সিদ্ধান্ত নেয় সার্ভার'], min: 15,
            idea: [['Hiding the Delete button from students is kind: they do not see what they cannot use. It is not protection. Anyone can send DELETE by hand. So the same rule must stand in the API, every time.', 'যাঁরা মুছতে পারবেন না, তাঁদের Delete বোতাম না দেখানো ভালো। কাজে লাগবে না এমন কিছু তাঁদের দেখতে হয় না। কিন্তু এটি নিরাপত্তা নয়, কারণ যে কেউ নিজের হাতে DELETE রিকোয়েস্ট পাঠাতে পারেন। তাই একই নিয়ম API-তেও থাকতে হবে, প্রতিবার।'],
                ['Let the server tell the page what is allowed, for example canEdit: true. Then the rule lives in one place and the two cannot disagree. A route guard in the page only gives a nicer way to the login.', 'কী করা যাবে তা সার্ভারই পেজকে বলে দিক, যেমন canEdit: true। তাহলে নিয়মটি এক জায়গায় থাকে, আর দুই জায়গায় দুরকম হতে পারে না। পেজের route guard শুধু মানুষকে সুন্দরভাবে লগইনে নিয়ে যায়, এর বেশি কিছু নয়।']],
            example: { code: `GET /api/reviews/12
{ "id": 12, "text": "Lovely", "can": { "edit": true, "delete": false } }

{review.can.edit && <button>Edit</button>}

// and still, in the API
if (review.userId !== me.id) return res.sendStatus(403);`, note: ['The page uses can only to draw. The API never reads it back.', 'can দেখে পেজ শুধু ঠিক করে কী আঁকবে। API ওই মান আর ফেরত নেয় না, নিজেই আবার যাচাই করে।'] },
            mistakes: [['An admin page that is safe only because nobody knows the address.', 'ঠিকানাটি কেউ জানেন না, শুধু এই ভরসায় অ্যাডমিন পেজ খোলা রেখে দেওয়া।'], ['if (user.role === "admin") copied into 30 components.', 'if (user.role === "admin") লাইনটি ৩০টি component-এ কপি করে রাখা।']],
            task: ['Copy a delete request of your app as cURL. Send it with the login of another test user. What comes back?', 'আপনার অ্যাপের একটি delete রিকোয়েস্ট cURL হিসেবে কপি করুন। এবার আরেকজন টেস্ট ইউজারের লগইন দিয়ে সেটি পাঠান। কী উত্তর আসে?'], link: 'nextauth',
            quiz: [{ q: ['The Delete button is hidden. Is the data safe?', 'ডিলিট বোতাম লুকানো। তথ্য কি নিরাপদ?'], right: ['Only if the API checks too', 'শুধু API-ও যাচাই করলে'], wrong: [['Yes', 'হ্যাঁ'], ['Yes, on phones', 'হ্যাঁ, ফোনে']], why: ['Requests can be sent without your page.', 'আপনার পেজ না খুলেও রিকোয়েস্ট পাঠানো যায়।'] },
                { q: ['Why send can.edit with the answer?', 'উত্তরের সঙ্গে can.edit কেন পাঠাবেন?'], right: ['The rule stays in one place', 'নিয়ম এক জায়গায় থাকে'], wrong: [['The page is then secure', 'পেজ তখন নিরাপদ হয়'], ['It saves a request', 'একটি রিকোয়েস্ট বাঁচে']], why: ['Page and server cannot disagree.', 'পেজ আর সার্ভারের মধ্যে অমিল হয় না।'] }] },
        { id: 'cookies', title: ['The login cookie and its three words', 'Login cookie আর তার তিনটি শব্দ'], min: 20,
            idea: [['After login the browser sends the cookie by itself with each request to your site. Three words protect it. HttpOnly: page scripts cannot read it. Secure: only over HTTPS. SameSite=Lax: other sites cannot make the browser send it with a POST.', 'লগইনের পরে আপনার সাইটে যত রিকোয়েস্ট যায়, ব্রাউজার নিজেই তার সঙ্গে cookie পাঠায়। তিনটি শব্দ একে পাহারা দেয়। HttpOnly: পেজের স্ক্রিপ্ট এটি পড়তে পারে না। Secure: শুধু HTTPS-এ যায়। SameSite=Lax: অন্য সাইট থেকে POST এলে ব্রাউজার এটি পাঠায় না।'],
                ['The last one is about CSRF: a strange page secretly posts a form to your bank, and your browser adds your cookie. SameSite stops most of it. For important actions add a CSRF token or check the Origin header. A token in localStorage has another risk: any injected script can steal it.', 'শেষেরটি CSRF আটকায়। এতে অচেনা একটি পেজ লুকিয়ে আপনার ব্যাংকে ফর্ম পাঠায়, আর ব্রাউজার নিজে থেকেই আপনার cookie জুড়ে দেয়। SameSite এর বেশির ভাগ থামিয়ে দেয়। জরুরি কাজে সঙ্গে একটি CSRF token রাখুন, বা Origin header দেখুন। টোকেন localStorage-এ রাখলে আরেক বিপদ: পেজে ঢুকে পড়া যেকোনো স্ক্রিপ্ট সেটি চুরি করতে পারে।']],
            example: { code: `Set-Cookie: sid=9f2c81...; HttpOnly; Secure; SameSite=Lax;
            Path=/; Max-Age=604800

document.cookie        // sid does not appear here
fetch('/api/me')       // same site: the cookie goes along by itself`, note: ['604800 seconds are seven days.', '৬০৪৮০০ সেকেন্ড মানে সাত দিন।'] },
            mistakes: [['SameSite=None because "then it works", without knowing why.', 'কেন লাগছে তা না বুঝে, শুধু “এতে কাজ হয়” বলে SameSite=None দেওয়া।'], ['GET /logout or GET /delete. Lax still sends the cookie with a link.', 'GET /logout বা GET /delete রাখা। লিংক খুললে Lax থাকলেও cookie চলে যায়।']],
            task: ['Look at the cookies of three sites where you have an account. Make a table: HttpOnly, Secure, SameSite, end date.', 'আপনার অ্যাকাউন্ট আছে এমন তিনটি সাইটের cookie দেখুন। প্রতিটির HttpOnly, Secure, SameSite আর মেয়াদ দিয়ে একটি টেবিল বানান।'], link: 'cookies',
            quiz: [{ q: ['Which word keeps page scripts away from the cookie?', 'কোন শব্দটি থাকলে পেজের স্ক্রিপ্ট cookie পড়তে পারে না?'], right: 'HttpOnly', wrong: ['Secure', 'SameSite'], why: ['document.cookie does not show it.', 'document.cookie-তে সেটি দেখা যায় না।'] },
                { q: ['A strange page posts a form to your site. What helps?', 'অচেনা একটি পেজ আপনার সাইটে ফর্ম পাঠাচ্ছে। কোনটি এটি আটকাতে সাহায্য করে?'], right: 'SameSite=Lax', wrong: ['HttpOnly', 'Max-Age'], why: ['The cookie stays at home, so nobody is logged in.', 'Cookie সঙ্গে যায় না, তাই রিকোয়েস্টটি লগইন করা কারও বলে ধরা হয় না।'] }] },
        { id: 'cors', title: ['CORS: why the browser says no', 'CORS: ব্রাউজার কেন মানা করে'], min: 20,
            idea: [['A page from site A may send requests to site B, but may not read the answer, unless B allows it with a header. That is CORS. It protects the visitor: a random page cannot read their mail.', 'A সাইটের পেজ B সাইটে রিকোয়েস্ট পাঠাতে পারে, কিন্তু B একটি header দিয়ে অনুমতি না দিলে উত্তরটি পড়তে পারে না। একে বলে CORS। এটি দর্শককে বাঁচায়, যেন যেকোনো একটি পেজ খুললেই সেটি তাঁর ইমেইল পড়ে ফেলতে না পারে।'],
                ['CORS is a rule of browsers. curl and other servers ignore it, so it is not a login. For JSON or DELETE the browser first asks with an OPTIONS request, the preflight. The simplest cure is to serve page and API from the same address.', 'CORS শুধু ব্রাউজারের নিয়ম। curl বা অন্য সার্ভার এটি মানে না, তাই একে লগইনের বদলে ভাববেন না। JSON বা DELETE পাঠানোর আগে ব্রাউজার একটি OPTIONS রিকোয়েস্ট দিয়ে অনুমতি চায়, যার নাম preflight। সবচেয়ে সহজ সমাধান হলো পেজ আর API একই ঠিকানা থেকে দেওয়া।']],
            example: { code: `Page  https://shop.example     API  https://api.shop.example

OPTIONS /orders
Origin: https://shop.example
Access-Control-Request-Method: POST

204
Access-Control-Allow-Origin: https://shop.example
Access-Control-Allow-Methods: GET, POST
Access-Control-Allow-Headers: Content-Type
Access-Control-Allow-Credentials: true`, note: ['With cookies, the origin must be named. A star is not accepted.', 'সঙ্গে cookie গেলে অনুমতি দেওয়া ঠিকানাটি নাম ধরে লিখতেই হয়। তখন * দিলে চলে না।'] },
            mistakes: [['Reflecting every Origin back to make the error go away.', 'এরর সরানোর জন্য যে Origin-ই আসুক, সেটিকেই অনুমতি দিয়ে দেওয়া।'], ['Trying to fix it in the page. The server must send the header.', 'পেজের কোডে এটি ঠিক করার চেষ্টা করা। Header তো পাঠাতে হয় সার্ভারকে।']],
            task: ['Run the page on port 5173 and the API on 3000. Read the error, allow exactly this origin, and look at the preflight.', 'পেজ চালান 5173 port-এ, আর API 3000 port-এ। এররটি পড়ুন, শুধু ওই ঠিকানাটিকে অনুমতি দিন, আর Network-এ preflight খুঁজে দেখুন।'], link: 'cors',
            quiz: [{ q: ['curl works, the browser shows a CORS error. Why?', 'curl দিয়ে কাজ করে, অথচ ব্রাউজারে CORS এরর আসে। কেন?'], right: ['Only browsers apply CORS', 'CORS শুধু ব্রাউজার মানে'], wrong: [['curl is an admin', 'curl admin'], ['The API is down', 'API বন্ধ']], why: ['It protects people who use a browser.', 'ব্রাউজার ব্যবহারকারীকে বাঁচাতেই এটি।'] },
                { q: ['Who must fix it?', 'কে ঠিক করবে?'], right: ['The server, with a header', 'সার্ভার, header দিয়ে'], wrong: [['The page, with JavaScript', 'পেজ, JavaScript দিয়ে'], ['The visitor', 'যিনি সাইট দেখছেন']], why: ['The owner of the data gives the permission.', 'যার তথ্য, অনুমতি সে-ই দেয়।'] }] },
        { id: 'secrets-client', title: ['What the browser gets is public', 'ব্রাউজারে যা যায়, তা সবার'], min: 15,
            idea: [['Everything in the page can be read: JavaScript, settings, even fields you do not show. Names such as NEXT_PUBLIC_ or VITE_ mean exactly that: this value is put into the page. A key for AI, SMS or payment must never have such a name.', 'পেজে যা আছে তার সবই পড়া যায়: JavaScript, সেটিংস, এমনকি যে ঘর আপনি দেখান না সেটিও। NEXT_PUBLIC_ বা VITE_ দিয়ে শুরু হওয়া নামের মানেই হলো, এই মান পেজে বসানো হবে। তাই AI, SMS বা পেমেন্টের key-তে কখনো এমন নাম দেবেন না।'],
                ['Need a service with a secret key? The page asks your server, the server adds the key and asks the service. There you can also check the login, limit the number of calls and hide errors.', 'গোপন key লাগে এমন service দরকার? পেজ তাহলে আপনার সার্ভারকে বলবে, আর সার্ভার key জুড়ে ওই service-এর কাছে যাবে। তাতে সার্ভারেই লগইন দেখা যায়, কতবার ডাকা যাবে তার সীমা দেওয়া যায়, আর ভেতরের এরর আড়াল করা যায়।']],
            example: { code: `Wrong   page ---- key sk-... ----> AI service

Right   page ---> /api/summary ---> AI service
                  login?   key from process.env
                  20 calls a day for each person`, note: ['The limit protects your bill as well.', 'এই সীমা আপনার বিলও বাঁচায়।'] },
            mistakes: [['"The code is minified, nobody will find the key."', '“কোড তো minify করা, key কেউ খুঁজে পাবে না”, এমন ভাবা।'], ['Turning a secret into VITE_SECRET because the page could not read it.', 'পেজ মানটি পাচ্ছে না বলে নাম বদলে VITE_SECRET করে দেওয়া।']],
            task: ['Build your project and search the output folder for your key names and values. Nothing secret should appear.', 'আপনার প্রজেক্ট build করুন, তারপর output folder-এ key-গুলোর নাম আর মান খুঁজুন। গোপন কিছু যেন সেখানে না থাকে।'], link: 'nextauth',
            quiz: [{ q: ['Which value may start with NEXT_PUBLIC_?', 'কোন মানটির নাম NEXT_PUBLIC_ দিয়ে শুরু হলে সমস্যা নেই?'], right: ['The address of the site', 'সাইটের ঠিকানা'], wrong: [['The database password', 'ডেটাবেসের পাসওয়ার্ড'], ['The key of the SMS service', 'SMS service-এর key']], why: ['Everyone knows it anyway.', 'এটি তো সবাই জানে।'] },
                { q: ['The page needs an AI answer. The call goes', 'পেজে AI-এর উত্তর লাগবে। কল যাবে'], right: ['through your server', 'আপনার সার্ভার হয়ে'], wrong: [['straight from the page with the key', 'Key-সহ সরাসরি পেজ থেকে'], ['by email', 'ইমেইলে']], why: ['Only there the key stays secret.', 'শুধু সেখানেই key গোপন থাকে।'] }] }
    ],
    'ship-and-trace': [
        { id: 'request-id', title: ['One id through all layers', 'সব স্তরে একটি id'], min: 20,
            idea: [['"It said saved, but my review is gone." Where do you look? Give each request an id at the start, write it in every log line and send it back to the page. Then one search shows the whole story.', 'কেউ বললেন, “সেভ হয়েছে দেখাল, কিন্তু আমার রিভিউ নেই।” কোথায় খুঁজবেন? শুরুতেই প্রতিটি রিকোয়েস্টকে একটি id দিন, লগের প্রতিটি লাইনে সেটি লিখুন, আর পেজেও ফেরত পাঠান। তাহলে একবার খুঁজলেই পুরো ঘটনা চোখের সামনে চলে আসে।'],
                ['Then narrow it down like a doctor. Did the page send it? Did the API get it? Did it say success? Is the row there? Is it there and not shown? Each answer cuts the search in half.', 'এরপর ডাক্তারের মতো একে একে প্রশ্ন করে কারণ খুঁজুন। পেজ কি পাঠিয়েছিল? API কি পেয়েছিল? সে কি বলেছিল কাজ হয়েছে? সারিটি কি টেবিলে আছে? আছে, কিন্তু দেখানো হচ্ছে না? প্রতিটি উত্তরে খোঁজার জায়গা অর্ধেক হয়ে যায়।']],
            example: { code: `page     Something went wrong. Code: a91f
api      a91f POST /reviews user=7
api      a91f validation ok
db       a91f INSERT reviews ... 1 row
worker   a91f spam check: score 0.93, status = hidden

The review was saved. The spam check has hidden it.`, note: ['No layer was broken. The page only did not say what had happened.', 'কোনো স্তরই নষ্ট হয়নি। শুধু পেজটি মানুষকে জানায়নি আসলে কী হয়েছে।'] },
            mistakes: [['Starting to change code before you know the layer.', 'কোন স্তরে সমস্যা না জেনেই কোড বদলানো।'], ['Showing people a stack trace instead of a short code.', 'ছোট একটি কোড না দিয়ে মানুষকে পুরো stack trace দেখানো।']],
            task: ['Add a request id to your app and show it in every error message. Ask a friend to break something and find it by the id.', 'আপনার অ্যাপে request id যোগ করুন, আর প্রতিটি এররের সঙ্গে দেখান। একজন বন্ধুকে কিছু একটা ভাঙতে বলুন, তারপর শুধু ওই id দিয়ে কারণটি খুঁজে বের করুন।'], link: 'network',
            quiz: [{ q: ['The row is in the database but the page does not show it. Where do you look next?', 'সারিটি ডেটাবেসে আছে, কিন্তু পেজে দেখা যাচ্ছে না। এবার কোথায় খুঁজবেন?'], right: ['The query that reads the list', 'তালিকা পড়ার query'], wrong: [['The form that sends it', 'পাঠানোর form'], ['The login', 'Login']], why: ['Writing worked, so reading is the suspect.', 'লেখা হয়েছে, তাই সন্দেহ পড়ার দিকে।'] },
                { q: ['What do you show the user?', 'মানুষকে কী দেখাবেন?'], right: ['A clear sentence and a short code', 'পরিষ্কার একটি বাক্য আর ছোট কোড'], wrong: [['The SQL error', 'SQL-এর এরর'], ['Nothing', 'কিছুই না']], why: ['They can tell you the code, and you find the log.', 'তাঁরা কোড বললে আপনি লগ পাবেন।'] }] },
        { id: 'e2e-tests', title: ['End-to-end tests for the paths that matter', 'জরুরি পথের end-to-end test'], min: 25,
            idea: [['An end-to-end test opens a real browser and does what a person does, through all layers. It finds what other tests miss: the wrong address, the missing cookie, the button that is covered. It is also slow. So keep a few: sign up, buy, pay.', 'End-to-end test সত্যিকারের একটি ব্রাউজার খুলে মানুষের মতো সব স্তরের ভেতর দিয়ে কাজ করে। অন্য test যা ধরতে পারে না, এটি তা ধরে: ভুল ঠিকানা, না পাওয়া cookie, অন্য কিছুর নিচে ঢাকা পড়া বোতাম। তবে এটি ধীর। তাই অল্প কয়েকটি রাখুন: অ্যাকাউন্ট খোলা, কেনা, টাকা দেওয়া।'],
                ['Never wait a fixed time. Wait for what you expect to see. Each test makes its own user, so tests can run at the same time. A test that fails sometimes teaches the team to ignore red. Fix it or remove it.', 'কখনো নির্দিষ্ট কয়েক সেকেন্ড বসে থাকবেন না। যা দেখার কথা, সেটি আসা পর্যন্ত অপেক্ষা করুন। প্রতিটি test নিজের ইউজার নিজেই বানাবে, তাহলে সব একসঙ্গে চালানো যায়। যে test মাঝে মাঝে ব্যর্থ হয়, সেটি দলকে লাল দেখেও চুপ থাকতে শেখায়। তাই ঠিক করুন, নয়তো বাদ দিন।']],
            example: { code: `test('a reader can add a review', async ({ page }) => {
  await loginAsNewUser(page);
  await page.goto('/books/7');
  await page.getByLabel('Your review').fill('Lovely');
  await page.getByRole('button', { name: 'Save review' }).click();
  await expect(page.getByText('Lovely')).toBeVisible();
  await page.reload();
  await expect(page.getByText('Lovely')).toBeVisible();
});`, note: ['The reload proves that it was saved, not only drawn.', 'Reload-এর পরেও লেখাটি থাকলে বোঝা যায় সেটি সত্যিই সেভ হয়েছে, শুধু স্ক্রিনে আঁকা হয়নি।'] },
            mistakes: [['waitForTimeout(3000).', 'waitForTimeout(3000) লেখা।'], ['200 end-to-end tests that take an hour.', 'এক ঘণ্টা ধরে চলে এমন ২০০টি end-to-end test রাখা।']],
            task: ['Write one Playwright test for the most important path of your app. Run it ten times in a row. Does it always pass?', 'আপনার অ্যাপের সবচেয়ে জরুরি পথটির জন্য একটি Playwright test লিখুন। টানা দশবার চালান। প্রতিবার কি পাস করে?'], link: 'playwright',
            quiz: [{ q: ['Why reload in the test?', 'টেস্টে reload কেন?'], right: ['To see that it was really saved', 'সত্যিই সেভ হলো কি না দেখতে'], wrong: [['To make it faster', 'দ্রুত করতে'], ['To log out', 'Logout করতে']], why: ['After a reload the page comes from the server.', 'Reload-এর পরে পেজ আসে সার্ভার থেকে।'] },
                { q: ['Best way to wait?', 'অপেক্ষার ভালো উপায়?'], right: ['Expect the text to be visible', 'লেখাটি দেখা যাওয়া পর্যন্ত'], wrong: [['Sleep three seconds', 'তিন সেকেন্ড ঘুম'], ['Do not wait', 'অপেক্ষা না করা']], why: ['Fast when it is fast, patient when it is slow.', 'দ্রুত হলে দ্রুত, ধীর হলে ধৈর্য ধরে।'] }] },
        { id: 'ci-cd', title: ['CI and CD: a robot that checks every change', 'CI ও CD: প্রতিটি বদল যাচাই করে দেয় যে রোবট'], min: 25,
            idea: [['CI runs your checks on a clean computer at every push: install, lint, types, tests, build. "It works on my laptop" then no longer counts. If it is red, nobody merges.', 'প্রতিবার push করলে CI একদম পরিষ্কার একটি কম্পিউটারে আপনার সব যাচাই চালায়: install, lint, type, test, build। তখন “আমার ল্যাপটপে তো চলে” বলে আর পার পাওয়া যায় না। লাল হলে কেউ merge করেন না।'],
                ['CD takes a green change to the live site in the same way each time. Small and frequent releases are safer, because you know what broke. Know the way back before you go: how do you return to the last version in two minutes?', 'যাচাইয়ে সবুজ হওয়া বদলটি CD প্রতিবার একই নিয়মে সাইটে তুলে দেয়। অল্প অল্প করে ঘন ঘন ছাড়া বেশি নিরাপদ, কারণ কিছু ভাঙলে জানা থাকে কোনটির জন্য ভাঙল। আর ছাড়ার আগেই ঠিক করে রাখুন, দুই মিনিটে আগের ভার্সনে কীভাবে ফিরবেন।']],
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
      - run: npm run lint && npm test && npm run build`, note: ['npm ci installs exactly what the lock file says. Check the newest version of each action when you copy this.', 'lock file-এ যা লেখা আছে, npm ci ঠিক তা-ই ইনস্টল করে। কপি করার আগে action-গুলোর এখনকার ভার্সন দেখে নিন।'] },
            mistakes: [['Writing a key into the workflow file. Use the secrets of the repository.', 'ওয়ার্কফ্লো ফাইলের ভেতরে key লিখে দেওয়া। তার বদলে repository-র secrets ব্যবহার করুন।'], ['Turning off a red test on Thursday evening to release.', 'বৃহস্পতিবার সন্ধ্যায় তাড়াহুড়ো করে ছাড়ার জন্য লাল test-টি বন্ধ করে দেওয়া।']],
            task: ['Add this file to a project. Then open a pull request with a broken test and watch what happens.', 'একটি প্রজেক্টে এই ফাইলটি যোগ করুন। তারপর ইচ্ছা করে একটি test ভেঙে pull request খুলুন, আর দেখুন কী হয়।'], link: 'ghskills',
            quiz: [{ q: ['Why run checks on a clean computer?', 'পরিষ্কার কম্পিউটারে যাচাই কেন?'], right: ['It shows what is missing from the repository', 'Repository-তে কী বাদ আছে ধরা পড়ে'], wrong: [['It is always faster', 'সবসময় দ্রুত'], ['It writes the tests', 'টেস্ট লিখে দেয়']], why: ['Your laptop has things that others do not have.', 'আপনার ল্যাপটপে এমন কিছু ইনস্টল করা আছে, যা অন্যদের কম্পিউটারে নেই।'] },
                { q: ['Where does the deploy key go?', 'Deploy key কোথায় থাকবে?'], right: ['In the secrets of the repository', 'Repository-র secrets-এ'], wrong: [['In the workflow file', 'ওয়ার্কফ্লো ফাইলে'], ['In the README', 'README-তে']], why: ['Files are visible to everyone with access.', 'ফাইল সবাই দেখতে পায়।'] }] },
        { id: 'release-order', title: ['Release in the right order', 'ঠিক ক্রমে রিলিজ'], min: 20,
            idea: [['Database, API and page do not change in the same second. So each step must work with the old version of its neighbours. When you add something: database first, then API, then page. When you remove something: the other way round.', 'ডেটাবেস, API আর পেজ ঠিক একই সেকেন্ডে বদলায় না। তাই প্রতিটি ধাপকে পাশের অংশের পুরোনো ভার্সনের সঙ্গেও চলতে হবে। কিছু যোগ করলে আগে ডেটাবেস, তারপর API, তারপর পেজ। আর কিছু বাদ দিলে ঠিক উল্টো ক্রমে।'],
                ['After each step look at the error rate and one real page before you go on. Write the plan for the way back first. Data that has been deleted does not come back with old code, so the last step waits some days.', 'প্রতিটি ধাপের পরে এররের হার দেখুন, আর সত্যিকারের একটি পেজ খুলে দেখুন, তারপর এগোন। কীভাবে ফিরবেন, সেই পরিকল্পনা আগে লিখুন। পুরোনো কোড ফিরিয়ে আনলেও মুছে ফেলা তথ্য ফেরে না, তাই শেষ ধাপটি কয়েক দিন পরে করুন।']],
            example: { code: `Add "stars" to reviews
1 database  ALTER TABLE reviews ADD COLUMN stars INTEGER   (may be empty)
2 api       accepts stars, sends stars or null
3 page      shows stars, hides them when null
4 later     fill old rows, then SET NOT NULL

Remove "stars"
1 page stops using it  2 api stops sending it  3 column goes`, note: ['At every moment, old and new parts understand each other.', 'যেকোনো মুহূর্তে পুরোনো আর নতুন অংশগুলো একে অন্যের কথা বোঝে।'] },
            mistakes: [['A new column NOT NULL while the old API still inserts without it.', 'পুরোনো API এখনো ঘরটি ছাড়াই লিখছে, অথচ নতুন কলামে NOT NULL দিয়ে দেওয়া।'], ['A big release on Thursday at 6 pm.', 'বৃহস্পতিবার সন্ধ্যা ৬টায় বড় রিলিজ।']],
            task: ['Plan the release of "reviews can have a photo" with order, check and way back for each step.', '“রিভিউতে ছবি দেওয়া যাবে”, এই ফিচারটি ছাড়ার পরিকল্পনা লিখুন: ধাপগুলোর ক্রম, প্রতিটির পরে কী দেখবেন, আর দরকার হলে কীভাবে ফিরবেন।'], link: 'ghskills',
            quiz: [{ q: ['You add a field. What is released first?', 'নতুন ঘর যোগ হবে। আগে কী বদলাবে?'], right: ['The database', 'Database'], wrong: [['The page', 'পেজ'], ['All at once', 'সব একসঙ্গে']], why: ['The API needs a place to write.', 'API-র লেখার জায়গা আগে লাগবে।'] },
                { q: ['You remove a field. What is released first?', 'ঘর সরানো হবে। আগে কী বদলাবে?'], right: ['The page', 'পেজ'], wrong: [['The database', 'Database'], ['The API', 'API']], why: ['Nobody may still ask for it when it goes.', 'সরানোর সময় যেন কেউ আর সেটি না চায়।'] }] }
    ],
    'live-and-launch': [
        { id: 'live-updates', title: ['Live updates: ask again or be told', 'Live update: বারবার জিজ্ঞেস করবেন, নাকি খবর আসবে?'], min: 25,
            idea: [['Polling: the page asks every few seconds. Simple, works everywhere, good enough for a bus map. Server-sent events: the server keeps one line open and sends news to the page. WebSocket: both sides talk, for chat and games.', 'Polling: পেজ কয়েক সেকেন্ড পরপর জিজ্ঞেস করে। এটি সহজ, সবখানে চলে, আর বাসের ম্যাপের জন্য যথেষ্ট। Server-sent events: সার্ভার একটি লাইন খোলা রেখে পেজকে খবর পাঠাতে থাকে। WebSocket: দুই দিকই কথা বলতে পারে, যেমন চ্যাট বা গেমে।'],
                ['Count before you choose: 1,000 people asking every 5 seconds are 200 requests a second. Lines break, so the page must connect again and then ask what it has missed. Stop polling when the tab is hidden.', 'বেছে নেওয়ার আগে হিসাব করুন: ১,০০০ জন প্রতি ৫ সেকেন্ডে জিজ্ঞেস করলে সেকেন্ডে ২০০টি রিকোয়েস্ট হয়। লাইন মাঝে মাঝে কাটবেই, তাই পেজকে আবার যুক্ত হয়ে জানতে হবে মাঝখানে কী কী হয়েছে। আর tab আড়ালে থাকলে জিজ্ঞেস করা বন্ধ রাখুন।']],
            example: { code: `const news = new EventSource('/api/orders/91/events');
news.addEventListener('status', e => show(JSON.parse(e.data)));

server sends:
id: 57
event: status
data: {"status": "on the way"}

after a break the browser sends  Last-Event-ID: 57`, note: ['EventSource connects again by itself. Your server must send what came after 57.', 'EventSource নিজেই আবার যুক্ত হয়ে যায়। তবে ৫৭ নম্বরের পরে যা যা হয়েছে, তা পাঠানো আপনার সার্ভারের কাজ।'] },
            mistakes: [['WebSocket for a number that changes once an hour.', 'ঘণ্টায় একবার বদলায় এমন একটি সংখ্যার জন্য WebSocket বসানো।'], ['No plan for missed messages after a break.', 'লাইন কাটা থাকার সময়ে যেসব খবর এসেছে, সেগুলোর কী হবে তা না ভাবা।']],
            task: ['Build an order status page with polling, then with server-sent events. Switch the wifi off for a minute in both. What is missing?', 'অর্ডারের অবস্থা দেখানোর একটি পেজ একবার polling দিয়ে, আরেকবার server-sent events দিয়ে বানান। দুটিতেই এক মিনিট wifi বন্ধ রাখুন। কী বাদ পড়ল?'], link: 'fsoe2e',
            quiz: [{ q: ['600 people poll every 3 seconds. Requests per second?', '৬০০ জন মানুষ ৩ সেকেন্ড পরপর জিজ্ঞেস করছেন। সেকেন্ডে কতটি রিকোয়েস্ট হয়?'], right: '200', wrong: ['600', '1,800'], why: ['600 / 3 = 200.', '৬০০ / ৩ = ২০০।'] },
                { q: ['A chat where both sides write all the time. Best fit?', 'চ্যাটে দুজনেই সারাক্ষণ লিখছেন। এখানে কোনটি মানায়?'], right: 'WebSocket', wrong: [['Polling once a minute', 'মিনিটে একবার polling'], ['A static page', 'Static পেজ']], why: ['Both sides can send at any time.', 'দুই দিক থেকে যেকোনো সময় পাঠানো যায়।'] }] },
        { id: 'feature-flags', title: ['Feature flags: release without risk', 'Feature flag: কম ঝুঁকিতে রিলিজ'], min: 20,
            idea: [['A flag is a switch around new code. The code is live but off. Turn it on for yourself, then for 5 percent of the people, then for all. If errors go up, turn it off in seconds, without a new release.', 'Flag হলো নতুন কোডের চারপাশে একটি সুইচ। কোডটি সাইটে আছে, কিন্তু বন্ধ। প্রথমে শুধু নিজের জন্য চালু করুন, তারপর ৫ শতাংশ মানুষের জন্য, শেষে সবার জন্য। এরর বাড়লে কয়েক সেকেন্ডেই বন্ধ করে দিন, নতুন কিছু ছাড়তেও হবে না।'],
                ['The choice must stay the same for each person, so work it out from their id, not by chance on each visit. Decide on the server if the feature must be secret. Every flag is a second version of your app, so remove it when the launch is over.', 'একজন মানুষ যেন প্রতিবার একই জিনিস দেখেন। তাই এলোমেলোভাবে নয়, তাঁর id থেকে হিসাব করে ঠিক করুন। ফিচারটি গোপন রাখতে হলে সিদ্ধান্ত নিন সার্ভারে। আর প্রতিটি flag মানে অ্যাপের দুটি রূপ, তাই সবার জন্য চালু হয়ে গেলে flag-টি সরিয়ে ফেলুন।']],
            example: { code: `function isOn(flag, userId) {
  if (flag.people.includes(userId)) return true;
  const n = hash(flag.name + ':' + userId) % 100;   // always 0 to 99
  return n < flag.percent;
}

new-checkout   percent: 5   remove by 30 January`, note: ['From 5 to 20 percent, the first 5 percent stay in.', '৫ থেকে বাড়িয়ে ২০ শতাংশ করলেও প্রথম ৫ শতাংশ মানুষ আগের মতোই থেকে যান।'] },
            mistakes: [['Math.random() on every visit. The page changes each time.', 'প্রতিবার Math.random() দিয়ে ঠিক করা। তখন একই মানুষ একেকবার একেক রকম পেজ দেখেন।'], ['Forty old flags that nobody dares to touch.', '৪০টি পুরোনো flag জমিয়ে রাখা, যেগুলোতে হাত দিতে সবাই ভয় পান।']],
            task: ['Write isOn and test 10,000 made-up ids with 5 percent. How many are in? Do the same ids stay in at 20 percent?', 'isOn লিখে বানানো ১০,০০০টি id দিয়ে ৫ শতাংশে পরীক্ষা করুন। কতজন পড়লেন? ২০ শতাংশ করলে তাঁরা সবাই কি এখনো আছেন?'], link: 'commerce',
            quiz: [{ q: ['Errors go up after you turn on a flag. First step?', 'Flag চালু করতেই এরর বাড়ল। প্রথম কাজ?'], right: ['Turn the flag off', 'Flag বন্ধ করা'], wrong: [['Write a fix first', 'আগে কোড ঠিক করা'], ['Wait a day', 'এক দিন অপেক্ষা']], why: ['First stop the harm, then look for the cause.', 'আগে ক্ষতি থামান, পরে কারণ খুঁজুন।'] },
                { q: ['Why hash the user id?', 'User id থেকে hash কেন?'], right: ['Each person always gets the same version', 'প্রত্যেকে সবসময় একই রূপ পান'], wrong: [['To hide the id', 'Id লুকাতে'], ['To make it random each time', 'প্রতিবার এলোমেলো করতে']], why: ['The same input gives the same number.', 'একই input-এ একই সংখ্যা আসে।'] }] },
        { id: 'offline-sync', title: ['Weak internet: work offline, sync later', 'দুর্বল ইন্টারনেট: অফলাইনে কাজ, পরে মিলিয়ে নেওয়া'], min: 25,
            idea: [['Outside big cities, and in lifts and buses, the network comes and goes. A good app keeps working: it saves the change on the phone, shows "waiting to send", and sends it when the network is back.', 'বড় শহরের বাইরে, লিফটে বা বাসে ইন্টারনেট আসে আর যায়। ভালো অ্যাপ তবু চলতে থাকে। সে বদলটি ফোনেই রেখে দেয়, “পাঠানো বাকি” দেখায়, আর ইন্টারনেট ফিরলে পাঠিয়ে দেয়।'],
                ['Save each change as an entry with its own id, so that sending twice does no harm. Then comes the hard question: two phones changed the same note. The last one wins is simple and loses work. Merging field by field is better. If both changed the same field, ask.', 'প্রতিটি বদল আলাদা করে সেভ করুন, নিজের একটি id-সহ, তাহলে দুবার গেলেও ক্ষতি নেই। কঠিন প্রশ্নটি আসে এরপর: দুটি ফোন যদি একই নোট বদলায়? যেটি শেষে এল সেটিই রাখা সহজ, কিন্তু তাতে একজনের কাজ হারায়। ঘর ধরে ধরে মেলানো ভালো। আর দুজনে একই ঘর বদলালে মানুষকেই জিজ্ঞেস করুন।']],
            example: { code: `base    { title: "Trip", place: "Sylhet",  day: "Fri" }
phone A { title: "Trip", place: "Sajek",   day: "Fri" }
phone B { title: "Trip", place: "Sylhet",  day: "Sat" }

merged  { title: "Trip", place: "Sajek",   day: "Sat" }
A and B both change place -> show both and ask`, note: ['You need the base version. Without it you cannot see who changed what.', 'বদলের আগের লেখাটি (base) লাগবেই। সেটি ছাড়া বোঝা যায় না কে কী বদলেছেন।'] },
            mistakes: [['Trusting the clock of each phone to decide who was last.', 'কে শেষে লিখেছেন, তা ফোনের ঘড়ি দেখে ঠিক করা। ফোনের ঘড়ি ভুলও হতে পারে।'], ['Telling people "Saved" when it is only on the phone.', 'শুধু ফোনে আছে, অথচ “Saved” বলা।']],
            task: ['Write merge(base, a, b) for flat objects. Return the result and the list of fields where a person must decide.', 'সাধারণ object-এর জন্য merge(base, a, b) লিখুন। এটি মেলানো ফলটি দেবে, সঙ্গে দেবে কোন কোন ঘরে মানুষকে সিদ্ধান্ত নিতে হবে তার তালিকা।'], link: 'commerce',
            quiz: [{ q: ['A changed only the place, B only the day. Merge gives', 'A শুধু জায়গা বদলেছেন, B শুধু দিন। ঘর ধরে মেলালে কী হবে?'], right: ['both changes', 'দুটি বদলই থাকে'], wrong: [['only the change of A', 'শুধু A-রটি থাকে'], ['a conflict', 'সংঘাত হয়']], why: ['They touched different fields.', 'তাঁরা আলাদা ঘরে হাত দিয়েছেন।'] },
                { q: ['What should the app say while offline?', 'অফলাইন থাকলে অ্যাপ কী বলবে?'], right: ['Saved on this phone, waiting to send', 'এই ফোনে আছে, পাঠানো বাকি'], wrong: [['Saved', 'সেভ হয়েছে'], ['Nothing', 'কিছুই না']], why: ['It is true, and people can decide what to do.', 'কথাটি সত্যি, আর এটি জেনে মানুষ নিজেই ঠিক করতে পারেন কী করবেন।'] }] },
        { id: 'do-less', title: ['Launch, and make it faster by doing less', 'Launch, আর কম কাজ করে দ্রুত হওয়া'], min: 25,
            idea: [['A slow page is a chain. The page loads scripts, asks the API, the API asks the database six times. Look at the whole time in the Network panel first. Then remove steps before you speed up steps: one answer instead of five, no request that nobody uses.', 'ধীর একটি পেজ আসলে একটি শিকল। পেজ স্ক্রিপ্ট আনে, তারপর API-কে জিজ্ঞেস করে, আর API ছয়বার ডেটাবেসকে জিজ্ঞেস করে। আগে Network-এ পুরো সময়টা দেখুন। কোনো ধাপ দ্রুত করার আগে ধাপ কমান: পাঁচটি উত্তরের বদলে একটি, আর কাজে লাগে না এমন রিকোয়েস্ট একটিও নয়।'],
                ['A launch is not the end. On the day itself have ready: who watches, what numbers are normal, how to go back, and where users can write. In the first week, watch five people use it without helping. You will learn more than from a month of guessing.', 'সাইট চালু হলেই কাজ শেষ নয়। সেদিনের জন্য ঠিক করে রাখুন: কে নজর রাখবেন, কোন সংখ্যা স্বাভাবিক, কীভাবে আগের ভার্সনে ফিরবেন, আর মানুষ কোথায় জানাবেন। প্রথম সপ্তাহে পাঁচজনকে ব্যবহার করতে দেখুন, কিন্তু কিছু বলে দেবেন না। এক মাস আন্দাজ করার চেয়ে এতে অনেক বেশি শিখবেন।']],
            example: { code: `Made-up numbers for a product page

Before   page 300 ms -> /product -> /price -> /reviews -> /user   1,900 ms
After    one answer with product, price and 3 reviews              700 ms
         reviews 4 to 40 only when people scroll down

Launch list: watcher, normal numbers, way back, feedback form`, note: ['Nothing was made quicker. Three waits were just removed.', 'কোনো কিছুই আলাদা করে দ্রুত করা হয়নি। শুধু তিনটি অপেক্ষা বাদ দেওয়া হয়েছে।'] },
            mistakes: [['Adding a cache to hide five useless requests.', 'পাঁচটি অদরকারি রিকোয়েস্ট বাদ না দিয়ে সেগুলো ঢাকতে cache বসানো।'], ['Launching and then going on a trip.', 'Launch দিয়েই বেড়াতে চলে যাওয়া।']],
            task: ['Draw the chain of your slowest page with the time for each step. Remove one step and measure again.', 'আপনার সবচেয়ে ধীর পেজটির শিকল আঁকুন, প্রতিটি ধাপে কত সময় লাগে তা-সহ। একটি ধাপ বাদ দিয়ে আবার মাপুন।'], link: 'ibm',
            quiz: [{ q: ['Four requests wait for each other, 300 ms each. Best first idea?', 'চারটি রিকোয়েস্ট একটির পরে একটি যায়, প্রতিটিতে ৩০০ ms লাগে। সবার আগে কী ভাববেন?'], right: ['Answer them with one request', 'এক রিকোয়েস্টে সব উত্তর দেওয়া'], wrong: [['Buy a faster server', 'দ্রুত সার্ভার কেনা'], ['Add a spinner', 'Spinner বসানো']], why: ['Three waits disappear.', 'তিনটি অপেক্ষা চলে যায়।'] },
                { q: ['What do you need before the launch?', 'Launch-এর আগে কী লাগবে?'], right: ['A tested way back', 'পরীক্ষা করা ফেরার পথ'], wrong: [['A perfect product', 'নিখুঁত প্রোডাক্ট'], ['More features', 'আরও ফিচার']], why: ['Something will go wrong, and then you are calm.', 'কিছু না কিছু ভুল হবেই। আগে থেকে ভেবে রাখলে তখন মাথা ঠান্ডা রাখা যায়।'] }] }
    ]
});
