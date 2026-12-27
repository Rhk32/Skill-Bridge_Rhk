// Lessons of the qa sector. Format: careers/sector-lessons.js.
SectorLessons.add('qa', {
    'tester-mind': [
        { id: 'what-testing-shows', title: ['What testing can and cannot show', 'Testing কী দেখাতে পারে, কী পারে না'], min: 15,
            idea: [['Testing can show that there are bugs. It can never prove that there are none. Even a form with three small fields has more combinations than you could try in your life. So a tester chooses: where is the risk, and what would hurt people most?', 'Testing দেখাতে পারে যে bug আছে। Bug একটিও নেই, এটা কখনো প্রমাণ করতে পারে না। তিনটি ছোট ঘরের form-এরও এত রকম input হয় যে সারা জীবনেও শেষ হবে না। তাই tester বেছে নেন: ঝুঁকি কোথায়, কোনটি মানুষের বেশি ক্ষতি করবে?'],
                ['Your product is information. "I tested paying with four methods on two phones, refunds are not tested yet" helps the team decide. "All OK" does not. Start early: a question about the plan on Monday is cheaper than a bug found by a customer.', 'আপনার কাজের ফল হলো তথ্য। “দুটি ফোনে চার রকম payment দেখেছি, refund এখনো দেখিনি”, এই কথায় দল সিদ্ধান্ত নিতে পারে। “সব ঠিক আছে” বললে পারে না। শুরু করুন আগেভাগে: পরিকল্পনার সময় একটি প্রশ্ন, পরে গ্রাহকের পাওয়া bug-এর চেয়ে অনেক সস্তা।']],
            example: { code: `Field      possible values
age        0 to 120              121
amount     1 to 50,000        50,000
city       64 choices             64

121 x 50,000 x 64 = 387,200,000 combinations
one per second, day and night = more than 12 years`, note: ['And this is only the valid input of one small form.', 'আর এটি শুধু একটি ছোট form-এর ঠিক input-গুলোর হিসাব।'] },
            mistakes: [['Reporting "no bugs" when you mean "I found none in two hours".', '“দুই ঘণ্টায় কিছু পাইনি”-র বদলে “কোনো bug নেই” বলা।'], ['Waiting until everything is built before you look.', 'সব বানানো শেষ না হওয়া পর্যন্ত বসে থাকা।']],
            task: ['Take an app you use daily. Write the five things that would hurt people most if they broke. Test only these for 30 minutes.', 'রোজ ব্যবহার করেন এমন একটি অ্যাপ নিন। নষ্ট হলে মানুষের সবচেয়ে ক্ষতি হবে, এমন পাঁচটি জিনিস লিখুন। ৩০ মিনিট শুধু সেগুলো পরীক্ষা করুন।'], link: 'syllabus',
            quiz: [{ q: ['All 300 tests pass. What do you know?', '৩০০টি test-ই pass করেছে। কী জানা গেল?'], right: ['These 300 checks found no problem', 'এই ৩০০টি পরীক্ষায় সমস্যা পাওয়া যায়নি'], wrong: [['There are no bugs', 'কোনো bug নেই'], ['Testing is not needed again', 'আর testing লাগবে না']], why: ['What nobody checked is still unknown.', 'যা দেখা হয়নি তা এখনো অজানা।'] },
                { q: ['When should a tester join?', 'Tester কখন যোগ দেবেন?'], right: ['When the feature is being planned', 'Feature-এর পরিকল্পনার সময়'], wrong: [['One day before the release', 'Release-এর এক দিন আগে'], ['After the first complaint', 'প্রথম অভিযোগের পরে']], why: ['A wrong idea is cheapest to change on paper.', 'কাগজে থাকতেই ভুল বদলানো সবচেয়ে সস্তা।'] }] },
        { id: 'error-defect-failure', title: ['Error, defect, failure', 'Error, defect ও failure'], min: 15,
            idea: [['Three words that people mix up. A person makes an error, for example misreads a rule. That leaves a defect, also called bug, in the code. When that code runs in the right situation, people see a failure.', 'তিনটি শব্দ অনেকে গুলিয়ে ফেলেন। মানুষ করে error, যেমন একটি নিয়ম ভুল পড়া। তাতে code-এ থেকে যায় defect, মানে bug। ঠিক সেই পরিস্থিতিতে code চললে মানুষ দেখে failure।'],
                ['A defect can sleep for years, such as a wrong leap year rule. And a failure does not always come from the code: a full disk can cause one too. When you find a defect, ask for the root cause, so that the next ten are not made.', 'একটি defect বছরের পর বছর চুপ থাকতে পারে, যেমন leap year-এর ভুল নিয়ম। আবার সব failure code থেকে আসে না: disk ভরে গেলেও হয়। Defect পেলে মূল কারণ খুঁজুন, যেন একই রকম আরও দশটি তৈরি না হয়।']],
            example: { code: `Error     the developer reads "over 60" as "60 and over"
Defect    if (age >= 60) discount = 20;
Failure   a customer of exactly 60 pays too little

Root cause   the rule was told by phone and never written down`, note: ['Correcting the line helps once. Writing rules down helps every time.', 'লাইনটি ঠিক করলে একবার লাভ। নিয়ম লিখে রাখলে প্রতিবার লাভ।'] },
            mistakes: [['Blaming a person instead of asking how it could happen.', 'কীভাবে হলো তা না খুঁজে মানুষকে দোষ দেওয়া।'], ['Thinking a defect that nobody has seen does not exist.', 'কেউ দেখেনি বলে defect নেই ভাবা।']],
            task: ['Think of three app problems you met this month. For each write a possible error, defect and failure.', 'এ মাসে অ্যাপে পাওয়া তিনটি সমস্যা মনে করুন। প্রতিটির সম্ভাব্য error, defect ও failure লিখুন।'], link: 'syllabus',
            quiz: [{ q: ['The app closes when Rina presses Pay. This is', 'রিনা Pay চাপলে অ্যাপ বন্ধ হয়। এটি'], right: 'failure', wrong: ['error', 'defect'], why: ['It is what the user sees.', 'ব্যবহারকারী যা দেখেন তা-ই failure।'] },
                { q: ['A wrong line of code that has never run is', 'কখনো চলেনি এমন ভুল code হলো'], right: 'defect', wrong: ['failure', ['nothing', 'কিছু না']], why: ['It waits for its situation.', 'এটি সঠিক মুহূর্তের অপেক্ষায় থাকে।'] }] },
        { id: 'test-levels', title: ['Levels: from one function to the whole system', 'স্তর: একটি function থেকে পুরো system'], min: 20,
            idea: [['Component tests look at one part alone. Integration tests look at two parts talking. System tests look at the whole product. Acceptance tests ask: is this what people need? Each level finds problems that the others miss.', 'Component test একটি অংশ আলাদা করে দেখে। Integration test দেখে দুটি অংশ একসঙ্গে কথা বলছে কি না। System test দেখে পুরো product। Acceptance test জিজ্ঞেস করে: মানুষের কি এটাই দরকার? প্রতিটি স্তর এমন সমস্যা ধরে, যা অন্যটি ধরে না।'],
                ['Small tests are fast and point at the exact place. Large tests are slow and closer to real life. So many teams have many small ones, some in the middle and few large ones. This is the test pyramid. It is a guide, not a law.', 'ছোট test দ্রুত চলে, আর ভুলের জায়গা ঠিক দেখিয়ে দেয়। বড় test ধীর, কিন্তু বাস্তবের কাছাকাছি। তাই অনেক দলে ছোট test বেশি, মাঝারি কিছু, আর বড় অল্প। একে test pyramid বলে। এটি পরামর্শ, আইন নয়।']],
            example: { code: `Component     fare(3 seats, student) returns 1050
Integration   the booking service saves the fare in the database
System        search, choose a seat, pay, get the ticket
Acceptance    the counter staff can serve a queue with it

Bug: fare in paisa, database expects taka
-> both component tests pass, integration finds it`, note: ['The two parts are right alone and wrong together.', 'আলাদা আলাদা দুটিই ঠিক, একসঙ্গে ভুল।'] },
            mistakes: [['Testing everything through the screen.', 'সবকিছু স্ক্রিন দিয়ে পরীক্ষা করা।'], ['No acceptance test, because "the customer will tell us".', '“গ্রাহকই বলবে” ভেবে acceptance test বাদ দেওয়া।']],
            task: ['For a login, write two checks for each of the four levels.', 'একটি login-এর জন্য চার স্তরের প্রতিটিতে দুটি করে পরীক্ষা লিখুন।'], link: 'syllabus',
            quiz: [{ q: ['Which level finds that two services use different units?', 'দুটি service আলাদা একক নিচ্ছে, কোন স্তরে ধরা পড়ে?'], right: 'Integration', wrong: ['Component', ['None', 'কোনোটিতে না']], why: ['It is where the two meet.', 'এখানেই দুটি একসঙ্গে কাজ করে।'] },
                { q: ['Why have many small tests?', 'ছোট test বেশি রাখা হয় কেন?'], right: ['They are fast and show the exact place', 'দ্রুত চলে, ভুলের জায়গা দেখায়'], wrong: [['They look like real use', 'বাস্তব ব্যবহারের মতো'], ['They need no thinking', 'ভাবতে হয় না']], why: ['You get an answer in seconds.', 'কয়েক সেকেন্ডে উত্তর পাওয়া যায়।'] }] },
        { id: 'good-bug-report', title: ['A bug report that gets repaired', 'যে bug report পড়ে bug সারানো হয়'], min: 25,
            idea: [['A good report lets a stranger see the bug in two minutes. Title: what happens, where, when. Then numbered steps from a known start, what you expected and why, what you got, version and device, and a picture or log.', 'ভালো report পড়ে অচেনা কেউও দুই মিনিটে bug-টি দেখতে পান। শিরোনামে: কী হয়, কোথায়, কখন। তারপর জানা জায়গা থেকে নম্বর দেওয়া ধাপ, কী হওয়ার কথা ছিল ও কেন, কী হলো, version ও ফোন, আর ছবি বা log।'],
                ['Before you send it: do it again. Take steps away until only the needed ones remain. Change one thing, such as browser or account, to see what matters. Search for the same bug. And write kindly: you describe the software, not a person.', 'পাঠানোর আগে: আবার করে দেখুন। ধাপ কমাতে থাকুন, যতক্ষণ না শুধু দরকারিগুলো থাকে। Browser বা account-এর মতো একটি জিনিস বদলে দেখুন কোনটির প্রভাব আছে। একই bug আগে লেখা আছে কি না খুঁজুন। আর ভদ্রভাবে লিখুন: কথা software নিয়ে, মানুষ নিয়ে নয়।']],
            example: { code: `Title     Fare is doubled when going back from the pay page
Version   2.4.1, Chrome 143, Windows 11
Steps     1. Book 1 seat Dhaka to Sylhet (700 taka)
          2. Open the pay page
          3. Press the browser's Back button
          4. Open the pay page again
Expected  700 taka (rule F-3: one booking, one fare)
Actual    1400 taka
How often 5 of 5. Not with the Back link in the page.`, note: ['The last line already tells the developer where to look.', 'কোথায় খুঁজতে হবে, শেষ লাইনটিই developer-কে বলে দেয়।'] },
            mistakes: [['"Payment does not work!!!"', '“Payment কাজ করে না!!!” লেখা।'], ['Three bugs in one report.', 'এক report-এ তিনটি bug।']],
            task: ['Find a real bug on a practice site. Write the report and give it to a friend. Can they repeat the bug without asking you?', 'অনুশীলনের কোনো site-এ একটি bug খুঁজুন। Report লিখে বন্ধুকে দিন। আপনাকে কিছু না জিজ্ঞেস করে তিনি কি bug-টি দেখতে পান?'], link: 'bug101',
            quiz: [{ q: ['Best title?', 'কোন শিরোনামটি ভালো?'], right: ['Search is empty when the name has a space at the end', 'নামের শেষে space থাকলে search খালি আসে'], wrong: [['Search broken', 'Search নষ্ট'], ['Please repair quickly', 'দ্রুত ঠিক করুন']], why: ['It says what and when.', 'কী হয় আর কখন হয়, দুটিই আছে।'] },
                { q: ['Why write what you expected?', 'কী হওয়ার কথা ছিল তা লিখবেন কেন?'], right: ['Otherwise nobody knows why it is a bug', 'না হলে কেন এটি bug, বোঝা যায় না'], wrong: [['To make the report longer', 'Report লম্বা করতে'], ['It is not needed', 'লেখা লাগে না']], why: ['Sometimes the rule itself is unclear, and then this shows it.', 'কখনো নিয়মটাই অস্পষ্ট থাকে, তখন এখানেই ধরা পড়ে।'] }] },
        { id: 'bug-life', title: ['Life of a bug and work in a sprint', 'একটি bug-এর জীবন ও sprint-এর কাজ'], min: 20,
            idea: [['A bug has a path: new, accepted, being repaired, ready to test, closed. It can also be rejected, a duplicate, or put off. You close it only after you tested the repair in the new version, and also looked at what is next to it.', 'Bug-এর একটি পথ আছে: নতুন, মেনে নেওয়া, সারানো হচ্ছে, পরীক্ষার জন্য তৈরি, বন্ধ। কখনো বাতিল, আগেই লেখা, বা পরে করার জন্য রাখা হয়। নতুন version-এ নিজে দেখে, আর আশপাশটাও দেখে, তবেই বন্ধ করবেন।'],
                ['Many teams work in sprints of about two weeks. Testing is not the last day. You ask questions when a story is planned, write examples with the developer, test each piece when it is ready, and say what is still open. Tools such as Jira only hold the list.', 'অনেক দল প্রায় দুই সপ্তাহের sprint-এ কাজ করে। Testing শেষ দিনের কাজ নয়। Story ঠিক করার সময় প্রশ্ন করবেন, developer-এর সঙ্গে উদাহরণ লিখবেন, প্রতিটি অংশ তৈরি হলেই দেখবেন, আর কী বাকি জানাবেন। Jira-র মতো টুল শুধু তালিকা রাখে।']],
            example: { code: `Story     A student gets 25 % off
Questions before coding:
  Off which part, fare or fare plus fee?
  What if the student card has expired today?
  Together with a coupon?
Agreed examples:
  fare 700, fee 20, valid card     -> 525 + 20 = 545
  card valid until today           -> discount
  card valid until yesterday       -> no discount`, note: ['Three questions prevented three bugs, before a line was written.', 'এক লাইন লেখার আগেই তিনটি প্রশ্নে তিনটি bug আটকাল।'] },
            mistakes: [['Closing a bug because the developer says "fixed".', 'Developer “fixed” বললেই bug বন্ধ করা।'], ['Getting all stories to test on the last afternoon.', 'সব story শেষ বিকেলে একসঙ্গে পরীক্ষার জন্য পাওয়া।']],
            task: ['Take a feature request of one sentence. Write six questions and turn the answers into examples with numbers.', 'এক বাক্যের একটি feature নিন। ছয়টি প্রশ্ন লিখুন, আর উত্তরগুলো সংখ্যাসহ উদাহরণে বদলান।'], link: 'syllabus',
            quiz: [{ q: ['Who may close a bug?', 'Bug কখন বন্ধ করা যায়?'], right: ['After a test of the new version', 'নতুন version-এ পরীক্ষার পরে'], wrong: [['When the code is written', 'Code লেখা হলেই'], ['When the sprint ends', 'Sprint শেষ হলে']], why: ['The repair may be missing in the build or break something else.', 'সারানো অংশ build-এ না-ও থাকতে পারে, অন্য কিছুও ভাঙতে পারে।'] },
                { q: ['Best moment for "what if the card expired today?"', '“Card আজ শেষ হলে কী হবে?”, প্রশ্নটির সেরা সময়?'], right: ['Before coding', 'Code লেখার আগে'], wrong: [['After the release', 'Release-এর পরে'], ['Never', 'কখনো না']], why: ['It costs one minute then.', 'তখন লাগে মাত্র এক মিনিট।'] }] }
    ],
    'test-design': [
        { id: 'partitions', title: ['Equivalence partitions', 'Equivalence partition: একই দলের input'], min: 20,
            idea: [['Put inputs that should behave the same into one group and test one from each. If the discount is the same from 13 to 59, then 20 and 40 teach you the same. The groups that are not allowed count too: negative, empty, text.', 'যে input-গুলো একই রকম আচরণ করার কথা, তাদের এক দলে রাখুন, আর প্রতি দল থেকে একটি পরীক্ষা করুন। ১৩ থেকে ৫৯ পর্যন্ত একই ছাড় হলে ২০ আর ৪০ একই কথা শেখায়। যা দেওয়া যায় না তারও দল আছে: ঋণাত্মক, খালি, লেখা।'],
                ['Look for groups in the output as well: which inputs give each message? Test wrong groups one at a time. Two wrong values together can hide each other, because the program stops at the first.', 'Output-এও দল খুঁজুন: কোন input-এ কোন বার্তা আসে? ভুল দলগুলো একটি একটি করে দেখুন। দুটি ভুল একসঙ্গে দিলে একটি আরেকটিকে ঢাকতে পারে, কারণ প্রোগ্রাম প্রথমটিতেই থামে।']],
            example: { code: `Rule: 0 to 5 free, 6 to 12 half, 13 to 59 full, 60 and over 20 % off

Group         test with   expected
below 0       -3          error
0 to 5        4           free
6 to 12       9           half
13 to 59      35          full
60 and over   71          20 % off
not a number  "abc"       error
empty                     error`, note: ['Seven tests cover all groups once.', 'সাতটি test-এ সব দল একবার করে দেখা হলো।'] },
            mistakes: [['Ten values from the same group.', 'একই দল থেকে দশটি মান নেওয়া।'], ['Forgetting empty and text.', 'খালি আর লেখা, এই দুটি ভুলে যাওয়া।']],
            task: ['Write the groups for a phone number field in Bangladesh: valid, too short, too long, with +880, with letters, empty.', 'বাংলাদেশের ফোন নম্বরের ঘরের দলগুলো লিখুন: ঠিক, ছোট, বড়, +880-সহ, অক্ষরসহ, খালি।'], link: 'mot99',
            quiz: [{ q: ['A field accepts 1 to 100. How many groups of whole numbers?', 'একটি ঘরে ১ থেকে ১০০ চলে। পূর্ণসংখ্যার কয়টি দল?'], right: '3', wrong: ['1', '100'], why: ['Below 1, 1 to 100, above 100.', '১-এর নিচে, ১ থেকে ১০০, ১০০-র ওপরে।'] },
                { q: ['Why test wrong groups one at a time?', 'ভুল দল একটি একটি করে দেখবেন কেন?'], right: ['One error can hide the other', 'একটি ভুল আরেকটিকে ঢাকতে পারে'], wrong: [['It is faster', 'দ্রুত হয়'], ['The form allows only one', 'Form একটিই নেয়']], why: ['The program may stop at the first error.', 'প্রোগ্রাম প্রথম ভুলেই থামতে পারে।'] }] },
        { id: 'boundary-values', title: ['Boundary values', 'সীমার মান'], min: 20,
            idea: [['Bugs love edges, because < and <= are easy to mix up. So for each border test the last value of one group and the first value of the next. For 13 to 59 that is 12, 13, 59 and 60.', 'Bug সীমার কাছেই বেশি থাকে, কারণ < আর <= সহজে গুলিয়ে যায়। তাই প্রতিটি সীমায় এক দলের শেষ মান আর পরের দলের প্রথম মান দেখুন। ১৩ থেকে ৫৯ হলে সেগুলো ১২, ১৩, ৫৯ ও ৬০।'],
                ['Edges are not only numbers. The longest name allowed, an empty list and a list with one item, the last second of the month, the last free seat, a file of exactly the largest size. Ask what the smallest step is: one year, one paisa, one second.', 'সীমা শুধু সংখ্যায় থাকে না। সবচেয়ে লম্বা নাম, খালি তালিকা আর একটি জিনিসের তালিকা, মাসের শেষ সেকেন্ড, শেষ খালি সিট, ঠিক সর্বোচ্চ মাপের ফাইল। ভাবুন সবচেয়ে ছোট ধাপ কত: এক বছর, এক পয়সা, এক সেকেন্ড।']],
            example: { code: `Free delivery from 1000 taka

999.99   60 taka delivery
1000.00  free
1000.01  free

code:  if (total > 1000) delivery = 0;
1000.00 gives 60 taka   -> found by one test`, note: ['Testing with 500 and 2000 would never have found it.', '৫০০ আর ২০০০ দিয়ে দেখলে এটি কখনোই ধরা পড়ত না।'] },
            mistakes: [['Testing only the middle.', 'শুধু মাঝের মান পরীক্ষা করা।'], ['Taking 999 when paisa are possible.', 'পয়সা দেওয়া যায়, তবু শুধু ৯৯৯ নেওয়া।']],
            task: ['Write all edges for: password 8 to 64 characters, at most 5 photos, booking until 30 minutes before departure.', 'সব সীমা লিখুন: password ৮ থেকে ৬৪ অক্ষর, সর্বোচ্চ ৫টি ছবি, ছাড়ার ৩০ মিনিট আগ পর্যন্ত booking।'], link: 'triangle',
            quiz: [{ q: ['Allowed: 1 to 10 seats. Best four tests?', '১ থেকে ১০ সিট চলে। সেরা চারটি test?'], right: '0, 1, 10, 11', wrong: ['1, 2, 3, 4', '5, 6, 7, 8'], why: ['Both sides of both borders.', 'দুই সীমার দুই পাশ।'] },
                { q: ['Which bug do boundary tests find best?', 'সীমার test কোন bug ভালো ধরে?'], right: '< / <=', wrong: [['A slow page', 'ধীর page'], ['A wrong colour', 'ভুল রং']], why: ['The mix-up shows only exactly on the border.', 'গোলমালটা শুধু ঠিক সীমাতেই দেখা যায়।'] }] },
        { id: 'decision-tables', title: ['Decision tables', 'Decision table: শর্তের ছক'], min: 25,
            idea: [['When several conditions together decide, write a table: each condition a row, each combination a column, the result below. Three yes or no conditions make eight columns. Now nobody can forget a case.', 'কয়েকটি শর্ত মিলে ফল ঠিক হলে একটি table লিখুন: প্রতিটি শর্ত এক সারি, প্রতিটি মিশ্রণ এক কলাম, নিচে ফল। তিনটি হ্যাঁ-না শর্তে আটটি কলাম। তখন কোনো ঘটনা আর বাদ পড়ে না।'],
                ['Often the table already finds a bug in the rule: a column where nobody knows the answer. Ask then, not later. If there are too many columns, join those where one condition no longer matters, or test all pairs of values instead of all combinations.', 'অনেক সময় table-ই নিয়মের ভুল ধরে: এমন একটি কলাম, যার উত্তর কেউ জানে না। তখনই জিজ্ঞেস করুন। কলাম বেশি হলে যেখানে একটি শর্তের আর প্রভাব নেই সেগুলো জুড়ুন, বা সব মিশ্রণের বদলে মানের সব জোড়া দেখুন।']],
            example: { code: `                     1    2    3    4
Student card valid   yes  yes  no   no
Has a coupon         yes  no   yes  no
----------------------------------------
Student 25 % off     ?    yes  no   no
Coupon 100 taka off  ?    no   yes  no

Question for the product owner: both together in column 1?`, note: ['The question mark is the most valuable thing in this table.', 'এই table-এর সবচেয়ে দামি জিনিস প্রশ্নচিহ্নটি।'] },
            mistakes: [['Guessing the answer in the unclear column.', 'অস্পষ্ট কলামের উত্তর আন্দাজে বসানো।'], ['A table with ten conditions. Split the rule.', 'দশ শর্তের একটি table। নিয়মটি ভাগ করুন।']],
            task: ['Make a table for: logged in, seat free, balance enough. What does the person see in each of the eight columns?', 'Table বানান: login আছে, সিট খালি, balance যথেষ্ট। আটটি কলামের প্রতিটিতে মানুষ কী দেখেন?'], link: 'exama',
            quiz: [{ q: ['Four yes or no conditions. How many combinations?', 'চারটি হ্যাঁ-না শর্ত। কয়টি মিশ্রণ?'], right: '16', wrong: ['8', '4'], why: ['2 × 2 × 2 × 2.', '২ × ২ × ২ × ২।'] },
                { q: ['A column has no known result. What do you do?', 'একটি কলামের ফল কেউ জানে না। কী করবেন?'], right: ['Ask the owner of the rule', 'নিয়ম যিনি ঠিক করেন তাঁকে জিজ্ঞেস করব'], wrong: [['Delete the column', 'কলাম মুছব'], ['Write "OK"', '“OK” লিখব']], why: ['The developer would have to guess otherwise.', 'না হলে developer-কে আন্দাজ করতে হবে।'] }] },
        { id: 'state-changes', title: ['State changes', 'অবস্থার বদল'], min: 20,
            idea: [['Some things remember: an order is new, paid, sent, returned. Draw the states as boxes and the allowed moves as arrows. Test every arrow once. Then test the moves that have no arrow: pay twice, send an order that was cancelled.', 'কিছু জিনিস মনে রাখে: একটি order নতুন, paid, পাঠানো, ফেরত। অবস্থাগুলো বাক্সে আর যেসব বদল চলে তা তীর দিয়ে আঁকুন। প্রতিটি তীর একবার পরীক্ষা করুন। তারপর যে বদলের তীর নেই সেগুলো দেখুন: দুবার pay, বাতিল order পাঠানো।'],
                ['People move in ways that a developer does not: Back button, two tabs, closing the laptop in the middle, a slow double click. These are state tests. Many expensive bugs live here, because each single page works well.', 'মানুষ এমনভাবে চলে যা developer ভাবেন না: Back বোতাম, দুটি tab, মাঝপথে ল্যাপটপ বন্ধ, দুবার click। এগুলোই state test। অনেক দামি bug এখানে থাকে, কারণ আলাদা করে প্রতিটি page ঠিকই চলে।']],
            example: { code: `          pay        send        receive
new ------> paid ------> sent ------> done
 |            |                         |
 | cancel     | cancel (refund)         | return (7 days)
 v            v                         v
cancelled  refunded                  returned

No arrow, so must be refused:
  cancelled + pay      sent + cancel      done + pay`, note: ['The second list finds more bugs than the first.', 'প্রায়ই প্রথমটির চেয়ে দ্বিতীয় তালিকায় bug বেশি পাওয়া যায়।'] },
            mistakes: [['Testing only the happy path from left to right.', 'শুধু বাঁ থেকে ডানে ঠিক পথটি দেখা।'], ['Hiding the button and thinking the move is forbidden. The API may still allow it.', 'বোতাম লুকালেই কাজ বন্ধ ভাবা। API দিয়ে হয়তো তখনো করা যায়।']],
            task: ['Draw the states of a library book. Write five moves that must be refused and try them.', 'লাইব্রেরির একটি বইয়ের অবস্থাগুলো আঁকুন। পাঁচটি বদল লিখুন যা হতে দেওয়া যাবে না, তারপর চেষ্টা করুন।'], link: 'umn',
            quiz: [{ q: ['Which is a test of a forbidden move?', 'কোনটি নিষিদ্ধ বদলের test?'], right: ['Pay for a cancelled order', 'বাতিল order-এ pay করা'], wrong: [['Pay for a new order', 'নতুন order-এ pay করা'], ['Send a paid order', 'Paid order পাঠানো']], why: ['There is no arrow for it.', 'এর কোনো তীর নেই।'] },
                { q: ['Two tabs show the same order. Tab 1 cancels, tab 2 pays. What do you test?', 'দুই tab-এ একই order। একটিতে cancel, অন্যটিতে pay। কী পরীক্ষা হচ্ছে?'], right: ['A state change', 'অবস্থার বদল'], wrong: [['The colours', 'রং'], ['A boundary value', 'সীমার মান']], why: ['The second tab does not know the new state.', 'দ্বিতীয় tab নতুন অবস্থা জানে না।'] }] },
        { id: 'coverage', title: ['Coverage: a torch, not a prize', 'Coverage: টর্চ, পুরস্কার নয়'], min: 20,
            idea: [['Coverage tells which code ran during the tests. Statement coverage counts lines, branch coverage counts both ways of every if. Branch is stronger: one test can run every line and still never take the else.', 'Coverage বলে test-এর সময় কোন code চলেছে। Statement coverage লাইন গোনে, branch coverage গোনে প্রতিটি if-এর দুই পথ। Branch বেশি শক্ত: একটি test সব লাইন চালাতে পারে, অথচ else-এর পথে একবারও যায় না।'],
                ['Low coverage shows dark places. High coverage does not show that the results were checked: a test without an assertion also covers. So use it to find what you forgot, and never as a target that people can trick.', 'Coverage কম হলে অন্ধকার জায়গা দেখা যায়। বেশি হলেই ফল ঠিক দেখা হয়েছে, তা বোঝায় না: assertion ছাড়া test-ও coverage বাড়ায়। তাই কী বাদ পড়েছে খুঁজতে এটি ব্যবহার করুন, লক্ষ্যমাত্রা হিসেবে নয়।']],
            example: { code: `function fare(price, student) {
    let total = price;
    if (student) total = total * 0.75;
    return total;
}

fare(700, true)     statements 100 %, branches 50 %
fare(700, false)    now branches 100 %

100 %, but would -5 as a price be a problem? Coverage cannot say.`, note: ['Missing code cannot be covered. Only thinking finds it.', 'যে code লেখাই হয়নি, coverage তা দেখায় না। সেটি পেতে ভাবতে হয়।'] },
            mistakes: [['"We need 90 percent" and tests that check nothing.', '“৯০ শতাংশ চাই” বলে কিছুই না মেলানো test লেখা।'], ['Ignoring the uncovered error handling.', 'Error সামলানোর code-এ coverage নেই, তা এড়িয়ে যাওয়া।']],
            task: ['Run a coverage report on a small project. Choose the most dangerous uncovered line and write its test.', 'ছোট একটি project-এ coverage report চালান। না চলা লাইনের মধ্যে সবচেয়ে বিপজ্জনকটির test লিখুন।'], link: 'ctfl',
            quiz: [{ q: ['One if without else. One test goes inside. Branch coverage?', 'Else ছাড়া একটি if। একটি test ভেতরে যায়। Branch coverage কত?'], right: '50 %', wrong: ['100 %', '0 %'], why: ['The other way was never taken.', 'অন্য পথে যাওয়াই হয়নি।'] },
                { q: ['100 percent coverage means', '১০০ শতাংশ coverage মানে'], right: ['all code ran at least once', 'সব code অন্তত একবার চলেছে'], wrong: [['no bugs', 'bug নেই'], ['all results are checked', 'সব ফল মেলানো হয়েছে']], why: ['Running is not checking.', 'চলা আর মেলানো এক নয়।'] }] }
    ],
    explore: [
        { id: 'exploratory-session', title: ['A session with a mission', 'লক্ষ্য নিয়ে খোঁজা'], min: 25,
            idea: [['Exploratory testing is not clicking around. You learn, design and test at the same time, with a mission and a time box: "Explore the coupon box with strange codes to find wrong prices, 45 minutes".', 'Exploratory testing মানে এলোমেলো click নয়। একই সঙ্গে শেখা, পরীক্ষা ঠিক করা আর পরীক্ষা করা, একটি লক্ষ্য আর বাঁধা সময় নিয়ে: “ভুল দাম খুঁজতে অদ্ভুত code দিয়ে coupon-এর ঘর দেখব, ৪৫ মিনিট”।'],
                ['Take short notes while you go: what you tried, what surprised you, what you did not reach. Each answer gives you the next question. Afterwards tell the team in five minutes. What you found important becomes a fixed test.', 'চলতে চলতে ছোট নোট রাখুন: কী করলেন, কী দেখে অবাক হলেন, কোথায় পৌঁছাননি। প্রতিটি উত্তর পরের প্রশ্ন দেয়। শেষে পাঁচ মিনিটে দলকে জানান। জরুরি কিছু পেলে তা থেকে স্থায়ী test বানান।']],
            example: { code: `Mission   Explore coupons to find wrong prices     45 min
10:00  SAVE100 on 700 taka         600, fine
10:04  same code twice             500 !  -> bug 1
10:11  " save100 " with spaces     refused, no reason shown  ?
10:20  code on a 60 taka item      -40 taka !!  -> bug 2
10:31  remove item after coupon    discount stays  -> bug 3
Not reached   expired codes, mobile`, note: ['Bug 1 gave the idea for bug 3: what else is not counted again?', 'প্রথম bug থেকেই তৃতীয়টির ভাবনা: আর কোন হিসাব নতুন করে হয় না?'] },
            mistakes: [['No notes, so nobody can repeat the find.', 'নোট না রাখা। পরে আর কেউ একই জিনিস করতে পারে না।'], ['A mission such as "test everything".', '“সব পরীক্ষা করব”-র মতো লক্ষ্য নেওয়া।']],
            task: ['Do a 30 minute session on a practice shop. Write the mission first, and three new questions at the end.', 'অনুশীলনের কোনো দোকানে ৩০ মিনিটের session করুন। আগে লক্ষ্য লিখুন, শেষে তিনটি নতুন প্রশ্ন।'], link: 'testpages',
            quiz: [{ q: ['Which is a good mission?', 'কোন লক্ষ্যটি ভালো?'], right: ['Explore refunds with two tabs to find double payments', 'দুবার টাকা ফেরত হয় কি না, দুই tab দিয়ে refund দেখব'], wrong: [['Test the app', 'অ্যাপ পরীক্ষা করব'], ['Click for an hour', 'এক ঘণ্টা click করব']], why: ['It names a place, a way and a risk.', 'এতে জায়গা, উপায় আর ঝুঁকি তিনটিই আছে।'] },
                { q: ['What do you do with an important find?', 'জরুরি কিছু পেলে কী করবেন?'], right: ['Report it and make a fixed test', 'জানাব, স্থায়ী test বানাব'], wrong: [['Only remember it', 'শুধু মনে রাখব'], ['Test it every hour by hand', 'প্রতি ঘণ্টায় হাতে দেখব']], why: ['It must not come back unseen.', 'এটি যেন চুপচাপ ফিরে না আসে।'] }] },
        { id: 'useful-attacks', title: ['Useful attacks on a form', 'Form-কে কাজের আক্রমণ'], min: 20,
            idea: [['Some inputs break many programs. Nothing, only spaces, very long text, Bangla and emoji, a name with an apostrophe, a negative or huge number, 29 February, 0, a file of the wrong type. Keep your own list and use it everywhere.', 'কিছু input অনেক প্রোগ্রাম ভাঙে। কিছুই না, শুধু space, খুব লম্বা লেখা, বাংলা ও emoji, apostrophe-সহ নাম, ঋণাত্মক বা বিশাল সংখ্যা, ২৯ ফেব্রুয়ারি, ০, ভুল ধরনের ফাইল। নিজের একটি তালিকা রাখুন, সবখানে ব্যবহার করুন।'],
                ['Then attack the time: a double click on Pay, the network off in the middle, two people taking the last seat, the clock changed. Only on systems you may test. On a live site, a strange order gives a real person real work.', 'তারপর সময়কে আক্রমণ করুন: Pay-তে দুবার click, মাঝপথে network বন্ধ, দুজনের একই শেষ সিট, ঘড়ি বদলানো। শুধু যে system পরীক্ষার অনুমতি আছে সেখানে। চালু site-এ অদ্ভুত order দিলে আসল মানুষের কাজ বাড়ে।']],
            example: { code: `My list
  (empty)      "   "       O'Neil       মোঃ রহিম
  a x 5000     -1          0            99999999999
  1,5          1e5         ০১৭         😀
  29/02/2027   31/04/2027
  photo.jpg.exe    a file with 0 bytes
  double click    back button    flight mode`, note: ['2027 has no 29 February. A good form says so in kind words.', '২০২৭ সালে ২৯ ফেব্রুয়ারি নেই। ভালো form তা সুন্দর করে বলে দেয়।'] },
            mistakes: [['Trying these on a live shop without permission.', 'অনুমতি ছাড়া চালু দোকানে এগুলো চেষ্টা করা।'], ['Stopping at the first error message without reading it.', 'প্রথম error বার্তা না পড়েই থেমে যাওয়া।']],
            task: ['Use the list on one form of your own project. Note for each: accepted, refused with a clear message, or broken.', 'নিজের project-এর একটি form-এ তালিকাটি চালান। প্রতিটির পাশে লিখুন: নিল, পরিষ্কার বার্তা দিয়ে ফেরাল, না ভেঙে গেল।'], link: 'testpages',
            quiz: [{ q: ['Why try the name O\'Neil?', 'O\'Neil নামটি দিয়ে দেখেন কেন?'], right: ['The apostrophe can break bad code', 'Apostrophe খারাপ code ভাঙতে পারে'], wrong: [['It is long', 'এটি লম্বা'], ['It is a common name here', 'এখানে খুব চেনা নাম']], why: ['It is also a normal name, so it must work.', 'এটি সাধারণ নামও, তাই চলতেই হবে।'] },
                { q: ['Where may you do these attacks?', 'এগুলো কোথায় করা যায়?'], right: ['Where I have permission', 'যেখানে অনুমতি আছে'], wrong: [['On any site', 'যেকোনো site-এ'], ['On my bank\'s site', 'আমার ব্যাংকের site-এ']], why: ['Practice sites are made for this.', 'অনুশীলনের site এ জন্যই আছে।'] }] },
        { id: 'severity-and-priority', title: ['Severity and priority', 'Severity আর priority'], min: 15,
            idea: [['Severity says how bad the damage is. Priority says how soon we repair it. The tester can judge the first, the product owner usually decides the second. They are often equal, but not always.', 'Severity বলে ক্ষতি কত বড়। Priority বলে কত তাড়াতাড়ি সারাব। প্রথমটি tester বিচার করতে পারেন, দ্বিতীয়টি সাধারণত product owner ঠিক করেন। দুটি প্রায়ই মেলে, সব সময় নয়।'],
                ['A wrong company name on the first page: small damage, repair today. A crash in a report that one person opens once a year: big damage, can wait a little. Give reasons with numbers: how many people, how much money, is there a way around?', 'প্রথম page-এ কোম্পানির ভুল নাম: ক্ষতি ছোট, কিন্তু সারাতে হবে আজই। বছরে একবার একজন খোলেন এমন report-এ crash: ক্ষতি বড়, একটু অপেক্ষা চলে। সংখ্যা দিয়ে কারণ বলুন: কতজন, কত টাকা, অন্য কোনো পথ আছে কি না।']],
            example: { code: `Bug                                   Severity  Priority
Payment is taken twice                high      high
Logo spelled wrong on the first page  low       high
Yearly report crashes, export works   high      low
Icon 1 pixel too low in settings      low       low`, note: ['The two in the middle are the ones that interviews ask about.', 'Interview-তে সাধারণত মাঝের দুটি নিয়েই প্রশ্ন আসে।'] },
            mistakes: [['Everything is "critical". Then nobody believes it any more.', 'সবকিছু “critical” লেখা। তখন আর কেউ বিশ্বাস করে না।'], ['Lowering severity because the repair is difficult.', 'সারানো কঠিন বলে severity কমানো।']],
            task: ['Give severity and priority to ten bugs you know, with one sentence of reason each.', 'জানা দশটি bug-এর severity ও priority দিন, প্রতিটির কারণ এক বাক্যে।'], link: 'exama',
            quiz: [{ q: ['The festival banner shows the wrong date, today is the festival.', 'উৎসবের banner-এ ভুল তারিখ, আর উৎসব আজই।'], right: ['Low severity, high priority', 'Severity কম, priority বেশি'], wrong: [['High severity, low priority', 'Severity বেশি, priority কম'], ['Both low', 'দুটিই কম']], why: ['Nothing is broken, but tomorrow it is too late.', 'কিছু ভাঙেনি, কিন্তু কাল সারালে লাভ নেই।'] },
                { q: ['Who usually decides the priority?', 'Priority সাধারণত কে ঠিক করেন?'], right: ['The product owner', 'Product owner'], wrong: [['The person who shouts most', 'যিনি বেশি চেঁচান'], ['Nobody', 'কেউ না']], why: ['They weigh it against the other work.', 'তিনি অন্য কাজের সঙ্গে মিলিয়ে দেখেন।'] }] },
        { id: 'test-for-everyone', title: ['Does it work for everyone?', 'সবার জন্য কি চলে?'], min: 20,
            idea: [['Put the mouse away. Can you reach and use everything with Tab, Enter and Escape, and do you see where you are? Then enlarge the page to 200 percent, look at the contrast, and listen with a screen reader such as NVDA, which is free.', 'Mouse সরিয়ে রাখুন। Tab, Enter ও Escape দিয়ে কি সব করা যায়? আপনি কোথায় আছেন দেখা যায়? তারপর page ২০০ শতাংশ বড় করুন, contrast দেখুন, আর NVDA-র মতো ফ্রি screen reader দিয়ে শুনুন।'],
                ['Tools find only a part of the problems: a missing label, weak contrast. They cannot say whether a label makes sense. Also think of a cheap phone, bright sun, one hand, slow internet and the Bangla version with longer words.', 'টুল সমস্যার একটি অংশই ধরে: label নেই, contrast কম। Label-এর মানে হয় কি না, তা বলতে পারে না। সস্তা ফোন, কড়া রোদ, এক হাত, ধীর internet আর লম্বা শব্দের বাংলা version-এর কথাও ভাবুন।']],
            example: { code: `10 minute check
[ ] Tab through the page: order makes sense, focus is visible
[ ] no trap: Escape closes the dialog
[ ] every field says its name
[ ] error is text, not only red
[ ] 200 % zoom: nothing is cut off
[ ] text contrast 4.5 to 1 or more
[ ] screen reader: buttons say what they do`, note: ['Report these as normal bugs, with steps and severity.', 'এগুলোও সাধারণ bug-এর মতো ধাপ আর severity দিয়ে লিখুন।'] },
            mistakes: [['Running a tool, getting 100 and stopping.', 'টুলে ১০০ পেয়ে থেমে যাওয়া।'], ['Leaving it for the end of the project.', 'Project-এর শেষের জন্য ফেলে রাখা।']],
            task: ['Do the ten minute check on a site you like. Write the two worst problems as bug reports.', 'পছন্দের একটি site-এ দশ মিনিটের এই পরীক্ষা করুন। সবচেয়ে খারাপ দুটি সমস্যা bug report-এর মতো লিখুন।'], link: 'testpages',
            quiz: [{ q: ['What can an automatic tool not judge?', 'স্বয়ংক্রিয় টুল কোনটি বিচার করতে পারে না?'], right: ['Whether a label makes sense', 'Label-এর মানে হয় কি না'], wrong: [['Whether a label exists', 'Label আছে কি না'], ['The contrast number', 'Contrast-এর সংখ্যা']], why: ['Meaning needs a person.', 'মানে বুঝতে মানুষ লাগে।'] },
                { q: ['First step of the check?', 'পরীক্ষার প্রথম কাজ?'], right: ['Use the page with only the keyboard', 'শুধু keyboard দিয়ে চালানো'], wrong: [['Change the colours', 'রং বদলানো'], ['Read the code', 'Code পড়া']], why: ['It finds many problems in two minutes.', 'দুই মিনিটেই অনেক সমস্যা ধরা পড়ে।'] }] }
    ],
    'api-testing': [
        { id: 'api-contract', title: ['The contract of an API', 'API-এর চুক্তি'], min: 25,
            idea: [['Behind the screen, programs talk in requests and answers. The contract says: this method, this address, these fields, this answer. Testing here is fast, and it finds bugs that the screen hides.', 'স্ক্রিনের পেছনে প্রোগ্রামগুলো request আর উত্তর দিয়ে কথা বলে। চুক্তিতে লেখা থাকে: এই method, এই ঠিকানা, এই ঘরগুলো, এই উত্তর। এখানে পরীক্ষা দ্রুত হয়, আর স্ক্রিন যা ঢেকে রাখে সেই bug-ও ধরা পড়ে।'],
                ['Check more than the code 200. Is the type right, number or text? Are all promised fields there? Is there something that should not be there, such as a password hash? Does the answer agree with what the database holds?', 'শুধু 200 এসেছে দেখলে হবে না। Type ঠিক আছে, সংখ্যা না লেখা? কথামতো সব ঘর আছে? এমন কিছু আছে কি, যা থাকার কথা নয়, যেমন password hash? উত্তর কি database-এর সঙ্গে মেলে?']],
            example: { code: `GET /bookings/42      ->  200
{ "id": 42, "to": "Sylhet", "fare": "700", "seats": 1,
  "customer": { "name": "Rina", "passwordHash": "$2b$10$..." } }

Contract: fare is a number, customer has only a name
-> bug 1: fare is text
-> bug 2: the password hash is sent out (severe)`, note: ['The page looks perfect. Only the answer shows both bugs.', 'Page দেখতে একদম ঠিক। দুটি bug-ই শুধু উত্তরে দেখা যায়।'] },
            mistakes: [['Checking only the status code.', 'শুধু status code দেখা।'], ['Testing against what the API does instead of what it promises.', 'যা কথা দেওয়া আছে তা নয়, API যা করে তাকেই ঠিক ধরা।']],
            task: ['Open the Network tab on a practice site and read three answers. Is there a field that the page does not need?', 'অনুশীলনের site-এ Network tab খুলে তিনটি উত্তর পড়ুন। Page-এর লাগে না এমন কোনো ঘর আছে?'], link: 'booker',
            quiz: [{ q: ['Status 200, but the list is empty and should have 3 items. Is it a pass?', 'Status 200, কিন্তু তিনটির বদলে তালিকা খালি। Pass?'], right: ['No', 'না'], wrong: [['Yes', 'হ্যাঁ'], ['Only on Sundays', 'শুধু রবিবার']], why: ['The code is right, the content is not.', 'Code ঠিক, ভেতরের জিনিস ঠিক নয়।'] },
                { q: ['What is most serious in an answer?', 'উত্তরে কোনটি সবচেয়ে গুরুতর?'], right: ['A password hash', 'Password hash'], wrong: [['A long name', 'লম্বা নাম'], ['An extra space', 'বাড়তি space']], why: ['It helps an attacker.', 'এটি আক্রমণকারীর কাজে লাগে।'] }] },
        { id: 'status-codes-qa', title: ['Status codes tell a story', 'Status code কী বলে'], min: 15,
            idea: [['2xx worked. 4xx: the request is wrong. 5xx: the server is wrong. A tester loves this difference. Send nonsense and expect 400 or 422. If you get 500, the server fell over your input, and that is always a bug.', '2xx মানে হয়েছে। 4xx মানে request ভুল। 5xx মানে server-এর দোষ। এই তফাত tester-এর খুব কাজের। আবোলতাবোল পাঠিয়ে 400 বা 422 আশা করুন। 500 এলে বুঝবেন server আপনার input-এ হোঁচট খেয়েছে, আর সেটি সব সময় bug।'],
                ['Two that people mix up: 401 means "I do not know who you are", 403 means "I know you, but no". And be careful with a 200 that has an error text inside: programs believe that everything went well.', 'দুটি প্রায়ই গুলিয়ে যায়: 401 মানে “আপনি কে জানি না”, 403 মানে “চিনি, কিন্তু অনুমতি নেই”। আর 200-এর ভেতরে error লেখা থাকলে সাবধান: অন্য প্রোগ্রাম ভাববে সব ঠিক হয়েছে।']],
            example: { code: `Send                                  Expect
POST valid booking                    201
POST without a date                   400 (or 422)
GET without login                     401
GET someone else's booking            403 or 404
GET /bookings/999999                  404
POST for a seat just taken            409
100 calls in a second                 429
anything                              never 500`, note: ['404 for a foreign booking is fine too: it does not even say that it exists.', 'অন্যের booking-এ 404-ও ঠিক: এটি যে আছে, সেটাও জানা যায় না।'] },
            mistakes: [['Accepting 500 because "the input was wrong anyway".', '“Input তো ভুলই ছিল” ভেবে 500 মেনে নেওয়া।'], ['Not checking which code the team has agreed on.', 'দল কোন code ঠিক করেছে, তা না দেখা।']],
            task: ['For one endpoint try to get five different codes on purpose. Write down how you got each.', 'একটি endpoint থেকে ইচ্ছা করে পাঁচ রকম code আনুন। কীভাবে আনলেন লিখুন।'], link: 'utest',
            quiz: [{ q: ['You send text instead of a number and get 500.', 'সংখ্যার বদলে লেখা পাঠালেন, এল 500।'], right: ['It is a bug', 'এটি bug'], wrong: [['It is correct', 'এটি ঠিক'], ['Your internet is slow', 'Internet ধীর']], why: ['The server should answer 400.', 'Server-এর 400 দেওয়া উচিত।'] },
                { q: ['Logged in as a student, you open the admin list. Expected?', 'Student হিসেবে login করে admin তালিকা খুললেন। কী আসা উচিত?'], right: '403', wrong: ['200', '500'], why: ['You are known, but not allowed.', 'চেনা, কিন্তু অনুমতি নেই।'] }] },
        { id: 'negative-api-tests', title: ['Negative tests: what must not work', 'Negative test: যা চলা উচিত নয়'], min: 25,
            idea: [['For every "it works" write three "it is refused". Leave a field out. Send the wrong type. Send too much. Send no token, an old token, the token of another person. The last one finds the most dangerous API bug: seeing the data of others.', 'প্রতিটি “চলে”-র জন্য তিনটি “চলে না” লিখুন। একটি ঘর বাদ দিন। ভুল type পাঠান। বেশি পাঠান। Token ছাড়া, পুরোনো token, অন্যের token পাঠান। শেষটিতে ধরা পড়ে API-এর সবচেয়ে বিপজ্জনক bug-গুলোর একটি: অন্যের data দেখা।'],
                ['After a refusal look again: did something change anyway? An API can answer 400 and still save half of it. And read the message: it should say which field is wrong, without showing SQL or file names.', 'ফিরিয়ে দেওয়ার পরে আবার দেখুন: তবু কিছু বদলেছে কি? API 400 দিয়েও অর্ধেক সেভ করতে পারে। বার্তাও পড়ুন: কোন ঘর ভুল তা বলা উচিত, SQL বা ফাইলের নাম নয়।']],
            example: { code: `pm.test("Rina cannot read Karim's booking", () => {
    // request: GET /bookings/{{karimBooking}} with Rina's token
    pm.expect(pm.response.code).to.be.oneOf([403, 404]);
    pm.expect(pm.response.text()).to.not.include("Karim");
});`, note: ['Two test users are all you need for this check. Do it for every address with an id.', 'এর জন্য দুজন test user-ই যথেষ্ট। Id আছে এমন প্রতিটি ঠিকানায় করুন।'] },
            mistakes: [['Testing only with an admin account. It may do everything.', 'শুধু admin account দিয়ে পরীক্ষা। তার তো সব অনুমতিই আছে।'], ['Not looking whether the refused request changed something.', 'ফেরত দেওয়া request-এ কিছু বদলাল কি না, না দেখা।']],
            task: ['Choose one POST and write ten negative tests. How many give a clear message?', 'একটি POST বেছে দশটি negative test লিখুন। কয়টিতে পরিষ্কার বার্তা আসে?'], link: 'dojo',
            quiz: [{ q: ['How do you test that people see only their own data?', 'মানুষ শুধু নিজের data দেখে কি না, কীভাবে দেখবেন?'], right: ['With the token of a second user', 'দ্বিতীয় user-এর token দিয়ে'], wrong: [['As admin', 'Admin হয়ে'], ['By looking at the page', 'Page দেখে']], why: ['Only then the server must say no.', 'তবেই server-কে “না” বলতে হয়।'] },
                { q: ['The answer was 400. What else do you check?', 'উত্তর 400। আর কী দেখবেন?'], right: ['That nothing was saved', 'কিছু সেভ হয়নি তো'], wrong: [['The colour of the button', 'বোতামের রং'], ['Nothing', 'কিছু না']], why: ['Half saved data is worse than an error.', 'অর্ধেক সেভ হওয়া data error-এর চেয়েও খারাপ।'] }] },
        { id: 'api-state-data', title: ['State, order and test data', 'অবস্থা, ক্রম আর test data'], min: 20,
            idea: [['A good API test makes its own data, uses it and cleans up. Then it can run alone, in any order, and twice. A test that needs "booking 42" dies on the day somebody deletes booking 42.', 'ভালো API test নিজের data নিজে বানায়, ব্যবহার করে, শেষে মুছে দেয়। তাহলে একা চলে, যেকোনো ক্রমে চলে, দুবারও চলে। “booking 42” লাগে এমন test, কেউ সেটি মুছলেই শেষ।'],
                ['Test the whole life: create, read, change, read again, delete, read and expect 404. Send the same request twice: does it make two bookings? For test data use made-up people. Real customer data does not belong in a test system.', 'পুরো জীবনটা দেখুন: বানান, পড়ুন, বদলান, আবার পড়ুন, মুছুন, পড়ে 404 আশা করুন। একই request দুবার পাঠান: দুটি booking হয় কি? Test data-তে বানানো মানুষ নিন। গ্রাহকের আসল data test system-এ রাখা যায় না।']],
            example: { code: `POST   /bookings  { name: "Test 8f3a" }     201, keep the id
GET    /bookings/{id}                       200, name is the same
PATCH  /bookings/{id}  { seats: 2 }         200
GET    /bookings/{id}                       seats is 2, name unchanged
DELETE /bookings/{id}                       204
GET    /bookings/{id}                       404`, note: ['"Name unchanged" is easy to forget, and it finds real bugs.', '“নাম বদলায়নি”, এটুকু দেখতে ভোলা সহজ, অথচ এতে সত্যিকারের bug ধরা পড়ে।'] },
            mistakes: [['Tests that must run in one fixed order.', 'বাঁধা ক্রমেই চালাতে হয় এমন test।'], ['Copying the live database with real phone numbers.', 'আসল ফোন নম্বরসহ চালু database কপি করা।']],
            task: ['Write the six requests above as one collection. Run it three times in a row without repairs.', 'ওপরের ছয়টি request এক collection-এ লিখুন। কিছু না বদলে পরপর তিনবার চালান।'], link: 'postman',
            quiz: [{ q: ['Test B fails when test A did not run. The problem?', 'Test A না চললে B fail করে। সমস্যা কী?'], right: ['B depends on the data of A', 'B নির্ভর করে A-র data-র ওপর'], wrong: [['B is too short', 'B খুব ছোট'], ['A is wrong', 'A ভুল']], why: ['Each test should make what it needs.', 'প্রতিটি test নিজের দরকারি data নিজে বানাবে।'] },
                { q: ['After DELETE, what should GET give?', 'DELETE-এর পরে GET কী দেবে?'], right: '404', wrong: ['200', '500'], why: ['The booking no longer exists.', 'Booking-টি আর নেই।'] }] }
    ],
    'ui-automation': [
        { id: 'first-ui-test', title: ['The first automatic browser test', 'Browser-এর প্রথম স্বয়ংক্রিয় test'], min: 30,
            idea: [['A tool such as Playwright, Cypress or Selenium opens a browser, does what a person does and checks the result. Three parts: go somewhere, do something, expect something. Without the last part it is only a film.', 'Playwright, Cypress বা Selenium-এর মতো টুল browser খোলে, মানুষের মতো কাজ করে, ফল মেলায়। তিন ভাগ: কোথাও যাওয়া, কিছু করা, কিছু আশা করা। শেষ ভাগ না থাকলে এটি শুধু একটি ভিডিও।'],
                ['The question in an interview is not "which tool" but "what do you automate?". Good: paths that are important, stable and repeated. Bad: a page that changes every week or a check of beauty. Do it by hand first, then you know what matters.', 'Interview-র আসল প্রশ্ন “কোন টুল” নয়, “কী automate করবেন?”। ভালো: যে পথ জরুরি, স্থির আর বারবার লাগে। খারাপ: প্রতি সপ্তাহে বদলায় এমন page, বা সৌন্দর্যের বিচার। আগে হাতে করে দেখুন, তখন বুঝবেন কোনটি জরুরি।']],
            example: { code: `import { test, expect } from '@playwright/test';

test('a visitor can book a seat', async ({ page }) => {
    await page.goto('https://shop.example/trips');
    await page.getByLabel('To').fill('Sylhet');
    await page.getByRole('button', { name: 'Search' }).click();
    await page.getByRole('button', { name: 'Book' }).first().click();
    await expect(page.getByText('Your seat is booked')).toBeVisible();
});`, note: ['It reads almost like the steps of a bug report.', 'পড়তে প্রায় bug report-এর ধাপের মতো।'] },
            mistakes: [['A test without expect.', 'expect ছাড়া test।'], ['Beginning with 200 old manual tests. Begin with five.', 'শুরুতেই ২০০টি পুরোনো হাতের test ধরা। পাঁচটি দিয়ে শুরু করুন।']],
            task: ['Write a test for the login of a practice site: once with the right and once with the wrong password.', 'অনুশীলনের site-এর login-এর test লিখুন: একবার ঠিক, একবার ভুল password দিয়ে।'], link: 'tau',
            quiz: [{ q: ['Which part makes it a test?', 'কোন অংশ একে test বানায়?'], right: 'expect', wrong: ['goto', 'click'], why: ['It compares the result with what should be.', 'এটি ফলকে যা হওয়ার কথা তার সঙ্গে মেলায়।'] },
                { q: ['What do you automate first?', 'প্রথমে কী automate করবেন?'], right: ['An important path that is repeated at each release', 'প্রতি release-এ লাগে এমন জরুরি পথ'], wrong: [['A page that changes weekly', 'প্রতি সপ্তাহে বদলানো page'], ['Whether it is beautiful', 'দেখতে সুন্দর কি না']], why: ['There you win back the time soonest.', 'সেখানেই সময়টা সবচেয়ে আগে উঠে আসে।'] }] },
        { id: 'strong-locator', title: ['Locators that survive', 'যে locator টিকে থাকে'], min: 20,
            idea: [['A locator tells the test which element to use. Search like a person: the button named "Book", the field labelled "Email". That stays when the design changes, and it fails when the page becomes unusable for a screen reader, which is good.', 'Locator বলে দেয় test কোন element ধরবে। মানুষের মতো খুঁজুন: “Book” নামের বোতাম, “Email” label-এর ঘর। Design বদলালেও এটি টেকে। আর page screen reader-এ অচল হলে এটি fail করে, সেটাও ভালো।'],
                ['If there is no good name, ask for a data-testid. Weak are long paths through the HTML and class names made by a tool. If there are two hits, do not simply take the first, say which one: the Book button in the row "Sylhet".', 'ভালো নাম না থাকলে data-testid চেয়ে নিন। দুর্বল হলো HTML-এর লম্বা পথ আর টুলের বানানো class-এর নাম। দুটি মিললে চোখ বুজে প্রথমটি নেবেন না, কোনটি তা বলুন: “Sylhet” সারির Book বোতাম।']],
            example: { code: `Weak    page.locator('div > div:nth-child(3) > button.css-1x9ab2')
Better  page.getByTestId('book-sylhet')
Best    page.getByRole('listitem')
            .filter({ hasText: 'Sylhet' })
            .getByRole('button', { name: 'Book' })`, note: ['The last one says in words what a person would do.', 'মানুষ যা করত, শেষটিতে ঠিক তা-ই লেখা।'] },
            mistakes: [['Copying the XPath from the browser.', 'Browser থেকে XPath কপি করে বসানো।'], ['Putting .first() everywhere until it is quiet.', 'চুপ করানোর জন্য সব জায়গায় .first() বসানো।']],
            task: ['Write locators for six elements of a page. Then change a class and the order in the HTML. Which survive?', 'একটি page-এর ছয়টি element-এর locator লিখুন। তারপর HTML-এ class আর ক্রম বদলান। কোনগুলো টেকে?'], link: 'locators',
            quiz: [{ q: ['Which locator is strongest?', 'কোন locator সবচেয়ে শক্ত?'], right: "getByRole('button', { name: 'Pay' })", wrong: ["'div:nth-child(4) button'", "'.css-8fj2k'"], why: ['It does not depend on the design.', 'এটি design-এর ওপর নির্ভর করে না।'] },
                { q: ['There are three buttons "Delete". What do you do?', '“Delete” বোতাম তিনটি। কী করবেন?'], right: ['Search inside the right row', 'ঠিক সারির ভেতরে খুঁজব'], wrong: [['Take the first', 'প্রথমটি নেব'], ['Click all', 'সব click করব']], why: ['The first may be another one tomorrow.', 'কাল প্রথমটি অন্য কিছু হতে পারে।'] }] },
        { id: 'waiting-right', title: ['Wait for a thing, not for a time', 'সময়ের নয়, জিনিসের অপেক্ষা'], min: 20,
            idea: [['A page needs a moment. sleep(3000) is always wrong: too short on a slow day, wasted on a fast one. Wait for what a person waits for: the text appears, the spinner is gone, the button can be pressed.', 'Page-এর একটু সময় লাগে। sleep(3000) সব সময় ভুল: ধীর দিনে কম, দ্রুত দিনে অপচয়। মানুষ যার অপেক্ষা করে, তার অপেক্ষা করুন: লেখা এসেছে, ঘোরা চিহ্ন গেছে, বোতাম চাপা যায়।'],
                ['Modern tools do much of it: Playwright waits before a click until the button is visible and enabled, and expect tries again until it is true or the time is over. So write the expectation, and the waiting is already there.', 'আধুনিক টুল অনেকটাই নিজে করে: click-এর আগে Playwright অপেক্ষা করে বোতাম দেখা ও চাপা যাওয়া পর্যন্ত। expect বারবার দেখে, সত্যি না হওয়া বা সময় শেষ হওয়া পর্যন্ত। তাই কী আশা করেন লিখুন, অপেক্ষা এমনিতেই হয়ে যায়।']],
            example: { code: `// 200 tests x 3 seconds = 10 minutes of sleep
await page.waitForTimeout(3000);
expect(await page.locator('.price').textContent()).toBe('700');

// ready in 0.2 s? goes on after 0.2 s
await expect(page.getByTestId('price')).toHaveText('700');`, note: ['The first line reads once and compares. The last one keeps looking.', 'প্রথমটি একবার পড়ে মেলায়। শেষেরটি দেখতেই থাকে।'] },
            mistakes: [['A longer sleep as a repair for a flaky test.', 'Flaky test সারাতে sleep আরও লম্বা করা।'], ['Forgetting await in front of expect.', 'expect-এর আগে await লিখতে ভোলা।']],
            task: ['Take a page that loads slowly. Write the test with sleep and with a waiting expect. Run each 20 times and compare.', 'ধীরে আসে এমন একটি page নিন। একবার sleep দিয়ে, একবার অপেক্ষা করা expect দিয়ে test লিখুন। প্রতিটি ২০ বার চালিয়ে মেলান।'], link: 'locators',
            quiz: [{ q: ['What is wrong with sleep(5000)?', 'sleep(5000)-এর সমস্যা কী?'], right: ['Too long or too short, never right', 'হয় বেশি, নয় কম'], wrong: [['It is forbidden', 'এটি নিষিদ্ধ'], ['It works only on Windows', 'শুধু Windows-এ চলে']], why: ['The page does not know your number.', 'Page আপনার সংখ্যা জানে না।'] },
                { q: ['What do you wait for after "Save"?', '“Save”-এর পরে কীসের অপেক্ষা করবেন?'], right: ['The message "Saved" is visible', '“Saved” বার্তা দেখা যাওয়া'], wrong: [['Three seconds', 'তিন সেকেন্ড'], ['The end of the day', 'দিন শেষ হওয়া']], why: ['This is what the person waits for too.', 'মানুষও এটির অপেক্ষাই করে।'] }] },
        { id: 'page-objects', title: ['Independent tests and page objects', 'স্বাধীন test ও page object'], min: 25,
            idea: [['Each test starts fresh: own user, own data, own browser window. Then they can run at the same time, and one failure does not pull down ten others. Prepare through the API, not by clicking: it is faster and safer.', 'প্রতিটি test নতুন করে শুরু হয়: নিজের user, নিজের data, নিজের browser window। তাহলে একসঙ্গে চালানো যায়, আর একটির ভুলে দশটি পড়ে না। প্রস্তুতি নিন API দিয়ে, click করে নয়: দ্রুত, নিরাপদও।'],
                ['When the login page changes, you want to repair one place, not forty tests. A page object is a class that knows the locators and steps of one page. The test says what, the page object knows how. Keep the expectations in the test.', 'Login page বদলালে আপনি চাইবেন এক জায়গায় ঠিক করতে, চল্লিশটি test-এ নয়। Page object হলো একটি class, যা এক page-এর locator আর ধাপ জানে। Test বলে কী হবে, page object জানে কীভাবে। কী আশা করেন তা থাকুক test-এ।']],
            example: { code: `class LoginPage {
    constructor(page) { this.page = page; }
    async login(email, password) {
        await this.page.getByLabel('Email').fill(email);
        await this.page.getByLabel('Password').fill(password);
        await this.page.getByRole('button', { name: 'Sign in' }).click();
    }
}

test('wrong password', async ({ page }) => {
    await page.goto('/login');
    await new LoginPage(page).login('rina@mail.example', 'wrong');
    await expect(page.getByRole('alert')).toHaveText('Email or password is wrong');
});`, note: ['If "Sign in" becomes "Log in", you change one line.', '“Sign in” বদলে “Log in” হলে একটি লাইন বদলালেই চলে।'] },
            mistakes: [['One long test that checks the whole shop.', 'পুরো দোকান দেখে এমন একটি লম্বা test।'], ['A page object for every tiny box before you need it.', 'দরকারের আগেই প্রতিটি ছোট বাক্সের page object বানানো।']],
            task: ['Take three of your tests that share steps. Move the steps into a page object and run the tests in another order.', 'একই ধাপ আছে এমন তিনটি test নিন। ধাপগুলো page object-এ সরান, তারপর test অন্য ক্রমে চালান।'], link: 'rwa',
            quiz: [{ q: ['Where does expect belong?', 'expect কোথায় থাকবে?'], right: ['In the test', 'Test-এ'], wrong: [['In the browser', 'Browser-এ'], ['Nowhere', 'কোথাও না']], why: ['The reader of the test sees what is checked.', 'Test পড়লেই বোঝা যায় কী দেখা হচ্ছে।'] },
                { q: ['What is won with a page object?', 'Page object-এ লাভ কী?'], right: ['A change is repaired in one place', 'বদল হলে এক জায়গায় ঠিক করা যায়'], wrong: [['The page is faster', 'Page দ্রুত হয়'], ['No tests are needed', 'Test লাগে না']], why: ['Forty tests use the same steps.', 'চল্লিশটি test একই ধাপ ব্যবহার করে।'] }] },
        { id: 'flaky-tests', title: ['Flaky tests', 'Flaky test: কখনো সবুজ, কখনো লাল'], min: 20,
            idea: [['A flaky test is green, red, green without a change in the code. It is dangerous, because people learn to press "run again", also on the day when the bug is real. Usual reasons: waiting, shared data, order, time and date, outside services.', 'Flaky test code না বদলেও একবার সবুজ, একবার লাল। এটি বিপজ্জনক, কারণ মানুষ “আবার চালাও” চাপতে শেখে, আসল bug-এর দিনেও। সাধারণ কারণ: অপেক্ষা, ভাগ করা data, ক্রম, সময় ও তারিখ, বাইরের service।'],
                ['Hunt it like a bug: run it 50 times, alone and with the others, and look at the trace of a failed run. Repair it or remove it from the gate for a short time, with a name and a date. Retries hide the problem, they do not solve it.', 'Bug-এর মতোই খুঁজুন: ৫০ বার চালান, একা আর অন্যদের সঙ্গে, আর fail হওয়া একবারের trace দেখুন। সারান, বা অল্প সময়ের জন্য আলাদা রাখুন, কার দায়িত্ব আর কবের মধ্যে লিখে। Retry সমস্যা ঢাকে, সারায় না।']],
            example: { code: `npx playwright test cart.spec.js --repeat-each=50

48 passed, 2 failed
Alone: 50 of 50 pass
Together with order.spec.js: fails sometimes
-> both use the user "test@mail.example" and share one cart
Repair: each test makes its own user`, note: ['"Passes alone, fails together" almost always means shared data.', '“একা চলে, একসঙ্গে চলে না” মানে প্রায় সব সময়ই ভাগ করা data।'] },
            mistakes: [['retries: 5 and forget it.', 'retries: 5 দিয়ে ভুলে যাওয়া।'], ['Deleting the test without asking whether the app is flaky.', 'অ্যাপ নিজেই গোলমেলে কি না না ভেবে test মুছে ফেলা।']],
            task: ['Run your tests 30 times. Is one flaky? Find the reason and write it in two sentences.', 'আপনার test ৩০ বার চালান। কোনোটি কি flaky? কারণ খুঁজে দুই বাক্যে লিখুন।'], link: 'cypress',
            quiz: [{ q: ['A test passes alone and fails with others. First suspicion?', 'একা pass, অন্যদের সঙ্গে fail। প্রথম সন্দেহ?'], right: ['Shared data', 'ভাগ করা data'], wrong: [['The colour of the page', 'Page-এর রং'], ['An old mouse', 'পুরোনো mouse']], why: ['The tests disturb each other.', 'একটি test আরেকটিকে বিরক্ত করে।'] },
                { q: ['Why are flaky tests dangerous?', 'Flaky test বিপজ্জনক কেন?'], right: ['People stop believing red', 'মানুষ লাল দেখেও আর বিশ্বাস করে না'], wrong: [['They delete data', 'Data মোছে'], ['They cost money for each run', 'প্রতিবার টাকা লাগে']], why: ['Then a real bug passes too.', 'তখন আসল bug-ও পার হয়ে যায়।'] }] }
    ],
    release: [
        { id: 'regression-risk', title: ['Regression and risk', 'Regression ও ঝুঁকি'], min: 20,
            idea: [['A regression is something that worked and now does not, because something else was changed. You cannot test all again each time. Look at two things: what does this change touch, and what would be terrible?', 'Regression মানে যা আগে চলত, অন্য কিছু বদলানোয় এখন আর চলে না। প্রতিবার সব দেখা যায় না। দুটি জিনিস দেখুন: এই বদল কী কী ছোঁয়, আর কোনটি ভাঙলে সর্বনাশ?'],
                ['Risk is how likely times how bad. Payment changed a lot and hurts a lot: test deeply. The "About us" page did not change and hurts nobody: a glance. Keep a small smoke test for every release: open, log in, main path, pay.', 'ঝুঁকি হলো ঘটার সম্ভাবনা গুণ ক্ষতি। Payment অনেক বদলেছে, ক্ষতিও বড়: গভীরে দেখুন। “About us” বদলায়নি, কারও ক্ষতিও নেই: এক নজরই যথেষ্ট। প্রতি release-এ একটি ছোট smoke test রাখুন: খোলা, login, মূল পথ, pay।']],
            example: { code: `Change: new coupon rule in the price module
Time:   3 hours

Area        likely  bad  risk   plan
price         3      3    9     60 min, all rules and edges
payment       2      3    6     45 min, amounts, refund
e-mail        2      2    4     15 min, amount in the ticket mail
search        1      2    2     smoke test only
about us      1      1    1     nothing`, note: ['The table also shows what you leave out, so the team can say no.', 'কী বাদ দিচ্ছেন সেটাও table-এ দেখা যায়, দল চাইলে আপত্তি করতে পারে।'] },
            mistakes: [['Testing the changed page only and not the ones that use the same code.', 'শুধু বদলানো page দেখা, একই code ব্যবহার করা অন্যগুলো নয়।'], ['Repeating the same 300 tests without thinking.', 'না ভেবে প্রতিবার একই ৩০০ test চালানো।']],
            task: ['Make such a table for the last change in your project. You have one hour. What do you leave out?', 'আপনার project-এর শেষ বদলের জন্য এমন table বানান। সময় এক ঘণ্টা। কী বাদ দেবেন?'], link: 'ctfl',
            quiz: [{ q: ['What is a regression?', 'Regression কী?'], right: ['Something that worked before is broken now', 'আগে চলত, এখন ভাঙা'], wrong: [['A new feature', 'নতুন feature'], ['A slow test', 'ধীর test']], why: ['Another change caused it.', 'অন্য একটি বদলের কারণে হয়েছে।'] },
                { q: ['Likely 3, bad 2. Which risk?', 'সম্ভাবনা ৩, ক্ষতি ২। ঝুঁকি কত?'], right: '6', wrong: ['5', '1'], why: ['You multiply.', 'গুণ করতে হয়।'] }] },
        { id: 'what-to-automate', title: ['What to automate and what not', 'কী automate করবেন, কী নয়'], min: 20,
            idea: [['Automation costs twice: writing and keeping it alive. It pays when a check is repeated often and has a clear yes or no. Count: 20 minutes by hand, 40 releases a year, is 13 hours. If writing and care take 6 hours, do it.', 'Automation-এ খরচ দুবার: লেখা আর টিকিয়ে রাখা। যে পরীক্ষা বারবার লাগে আর উত্তর স্পষ্ট হ্যাঁ বা না, সেখানেই লাভ। হিসাব করুন: হাতে ২০ মিনিট, বছরে ৪০ release, মানে ১৩ ঘণ্টা। লেখা আর যত্নে ৬ ঘণ্টা লাগলে করুন।'],
                ['People stay better at judging: is it confusing, is it ugly, is this what the customer meant? And push a check down when you can: ten fare rules are ten fast function tests plus one browser test, not ten browser tests.', 'বিচারের কাজে মানুষই ভালো: বিভ্রান্তিকর কি না, বিশ্রী কি না, গ্রাহক কি এটাই চেয়েছিলেন? আর পারলে পরীক্ষা নিচের স্তরে নামান: ভাড়ার দশটি নিয়ম মানে দশটি দ্রুত function test আর একটি browser test, দশটি browser test নয়।']],
            example: { code: `Check                         where
10 fare rules                 function tests, 0.1 s
booking is saved              API test, 0.5 s
book and pay in the browser   1 browser test, 15 s
is the text friendly?         a person
new page, still changing      by hand, automate later`, note: ['The slow browser test only proves that the parts are connected.', 'ধীর browser test শুধু দেখায় যে অংশগুলো ঠিকমতো জোড়া।'] },
            mistakes: [['"We automate 100 percent".', '“১০০ শতাংশ automate করব” বলা।'], ['Counting tests instead of asking what they protect.', 'কী রক্ষা করছে না দেখে test গোনা।']],
            task: ['List ten checks of your project. For each: function, API, browser or person? Count the time saved for the best one.', 'আপনার project-এর দশটি পরীক্ষা লিখুন। প্রতিটি কোথায়: function, API, browser না মানুষ? সেরাটিতে কত সময় বাঁচে হিসাব করুন।'], link: 'tau',
            quiz: [{ q: ['30 minutes by hand, 50 times a year. How many hours?', 'হাতে ৩০ মিনিট, বছরে ৫০ বার। কত ঘণ্টা?'], right: '25', wrong: ['15', '80'], why: ['0.5 × 50.', '০.৫ × ৫০।'] },
                { q: ['What should a person check?', 'কোনটি মানুষ দেখবেন?'], right: ['Whether the message is easy to understand', 'বার্তা সহজে বোঝা যায় কি না'], wrong: [['Whether 2 + 2 is 4', '২ + ২ = ৪ কি না'], ['Whether all 500 links open', '৫০০ link খোলে কি না']], why: ['It needs judgement.', 'এতে বিচারবুদ্ধি লাগে।'] }] },
        { id: 'ci-gate', title: ['Tests that run by themselves', 'নিজে নিজে চলা test'], min: 25,
            idea: [['CI runs the tests at every push. Fast ones first, so that a developer knows in two minutes. The browser tests after that, in several parts at once. Red means nobody merges. That works only when red is always real.', 'প্রতিটি push-এ CI test চালায়। আগে দ্রুতগুলো, যেন developer দুই মিনিটেই জানতে পারেন। তারপর browser test, কয়েক ভাগে একসঙ্গে। লাল মানে কেউ merge করবে না। এটি কাজ করে তখনই, যখন লাল মানে সত্যিই ভুল।'],
                ['When a test fails there, nobody sits at the screen. So keep a trace, a picture and the log as files of the run. The test machine starts empty: install, start the app, wait until it answers, then test. Docker makes that the same everywhere.', 'সেখানে test fail করলে স্ক্রিনের সামনে কেউ থাকে না। তাই trace, ছবি আর log ফাইল হিসেবে রাখুন। Test-এর machine খালি শুরু হয়: install, অ্যাপ চালু, সাড়া না দেওয়া পর্যন্ত অপেক্ষা, তারপর test। Docker দিয়ে সব জায়গায় একই পরিবেশ পাওয়া যায়।']],
            example: { code: `on: [pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm test                      # 40 s
      - run: npx playwright install --with-deps chromium
      - run: npx playwright test           # 4 min
      - uses: actions/upload-artifact@v4
        if: failure()
        with: { name: traces, path: test-results }`, note: ['if: failure() keeps the evidence exactly when you need it. Look up the newest version numbers of the actions.', 'if: failure() ঠিক দরকারের সময় প্রমাণ রেখে দেয়। Action-এর নতুন version নম্বর দেখে নিন।'] },
            mistakes: [['A run of 50 minutes. People stop waiting for it.', '৫০ মিনিটের run। মানুষ আর অপেক্ষা করে না।'], ['Real passwords in the workflow file.', 'Workflow ফাইলে আসল password।']],
            task: ['Put your tests into CI. Break something on purpose and find the reason only from the files of the run.', 'আপনার test CI-তে দিন। ইচ্ছা করে কিছু ভাঙুন, আর শুধু run-এর ফাইল দেখে কারণ বের করুন।'], link: 'ci',
            quiz: [{ q: ['Which tests run first in CI?', 'CI-তে কোন test আগে চলবে?'], right: ['The fast ones', 'দ্রুতগুলো'], wrong: [['The slowest', 'সবচেয়ে ধীরগুলো'], ['None', 'কোনোটিই না']], why: ['Most mistakes are seen after a minute.', 'বেশির ভাগ ভুল এক মিনিটেই দেখা যায়।'] },
                { q: ['Why keep traces of failed runs?', 'Fail হওয়া run-এর trace রাখবেন কেন?'], right: ['Nobody was watching the screen', 'তখন স্ক্রিন কেউ দেখছিল না'], wrong: [['To fill the disk', 'Disk ভরতে'], ['For the customer', 'গ্রাহকের জন্য']], why: ['The trace shows every step again.', 'Trace প্রতিটি ধাপ আবার দেখায়।'] }] },
        { id: 'test-plan-report', title: ['A plan and a report on one page', 'এক পাতায় পরিকল্পনা ও report'], min: 20,
            idea: [['A plan answers: what do we test, what not, how, who, until when, and when do we stop? One page is enough for most projects. The most useful line is "not tested", because it makes the risk visible.', 'পরিকল্পনা বলে: কী দেখব, কী দেখব না, কীভাবে, কে, কবের মধ্যে, আর কখন থামব? বেশির ভাগ project-এ এক পাতাই যথেষ্ট। সবচেয়ে কাজের লাইন “যা দেখা হয়নি”, কারণ তাতে ঝুঁকিটা চোখে পড়ে।'],
                ['At the end write for a busy reader: your advice first, then the open risks, then numbers. You do not decide the release alone. You give the facts so that others can decide well. Say it clearly, also when it is not welcome.', 'শেষে ব্যস্ত পাঠকের জন্য লিখুন: আগে আপনার পরামর্শ, তারপর বাকি ঝুঁকি, তারপর সংখ্যা। Release-এর সিদ্ধান্ত আপনার একার নয়। আপনি তথ্য দেন, যেন অন্যরা ভালো সিদ্ধান্ত নিতে পারেন। কারও পছন্দ না হলেও পরিষ্কার করে বলুন।']],
            example: { code: `Release 2.5: my advice is to WAIT ONE DAY
Why        A refund over 10,000 taka fails (bug 311, 3 of 3)
Tested     booking, payment (4 ways), coupons, e-mail
Not tested iPhone, more than 200 people at once
Open bugs  1 high, 4 low (list)
Next       repair is ready, 2 hours of testing tomorrow at 10`, note: ['A manager understands it in 20 seconds.', 'একজন manager ২০ সেকেন্ডে বুঝে যান।'] },
            mistakes: [['"312 of 320 passed" without saying what the 8 are.', 'বাকি ৮টি কী না বলে শুধু “৩২০-এর ৩১২ pass” লেখা।'], ['A plan of 40 pages that nobody opens.', '৪০ পাতার পরিকল্পনা, যা কেউ খোলে না।']],
            task: ['Write a one-page plan for your project and, after testing, a report in the form above.', 'আপনার project-এর এক পাতার পরিকল্পনা লিখুন, আর পরীক্ষার পরে ওপরের মতো একটি report।'], link: 'syllabus',
            quiz: [{ q: ['What stands first in the report?', 'Report-এ সবার আগে কী থাকবে?'], right: ['The advice', 'পরামর্শ'], wrong: [['The names of all tests', 'সব test-এর নাম'], ['The history of testing', 'Testing-এর ইতিহাস']], why: ['The reader has to decide.', 'পাঠককে সিদ্ধান্ত নিতে হবে।'] },
                { q: ['Why write "not tested"?', '“যা দেখা হয়নি” লিখবেন কেন?'], right: ['It shows the remaining risk', 'বাকি ঝুঁকি দেখা যায়'], wrong: [['To look lazy', 'অলস দেখাতে'], ['It is not needed', 'লাগে না']], why: ['Otherwise people think it was checked.', 'না হলে মানুষ ভাবে এটিও দেখা হয়েছে।'] }] }
    ],
    'speed-and-attack': [
        { id: 'percentiles', title: ['Percentiles, not averages', 'গড় নয়, percentile'], min: 20,
            idea: [['Ten requests: nine take 100 ms, one takes 5 seconds. The average is 590 ms, a time that nobody had. p50 is the middle, p95 means 95 of 100 were at least this fast. Look at p95 and p99: there the unhappy people are.', 'দশটি request: নয়টিতে ১০০ ms, একটিতে ৫ সেকেন্ড। গড় ৫৯০ ms, অথচ কারও এত সময় লাগেনি। p50 হলো মাঝের মান, p95 মানে ১০০-র ৯৫টি এর মধ্যে শেষ। p95 আর p99 দেখুন: বিরক্ত মানুষগুলো সেখানেই।'],
                ['Set the target before the test, in words that can be checked: "p95 of the search under 500 ms with 200 people". Look also at errors. A server that refuses everything quickly has beautiful times.', 'পরীক্ষার আগেই লক্ষ্য ঠিক করুন, মেপে দেখা যায় এমনভাবে: “২০০ জন থাকলে search-এর p95 ৫০০ ms-এর নিচে”। Error-ও দেখুন। যে server সবকিছু দ্রুত ফিরিয়ে দেয়, তারও সময় খুব সুন্দর দেখায়।']],
            example: { code: `20 times in ms, sorted:
 80  82  85  88  90  91  93  95  97  99
101 104 108 110 115 120 130 150 900 2400

average   257 ms
p50       99 ms     (10th of 20)
p95       900 ms    (19th of 20)

Target p95 under 500 ms: NOT reached`, note: ['The average looks fine and hides the two bad ones.', 'গড় দেখে ভালোই লাগে, খারাপ দুটি তাতে ঢাকা পড়ে।'] },
            mistakes: [['Only the average in the report.', 'Report-এ শুধু গড় দেওয়া।'], ['Taking the average of several p95 values.', 'কয়েকটি p95-এর আবার গড় করা।']],
            task: ['Measure one page 30 times. Work out p50 and p95 by hand and compare them with the average.', 'একটি page ৩০ বার মাপুন। p50 আর p95 হাতে বের করে গড়ের সঙ্গে মেলান।'], link: 'k6',
            quiz: [{ q: ['p95 = 800 ms means', 'p95 = ৮০০ ms মানে'], right: ['95 of 100 took 800 ms or less', '১০০-র ৯৫টিতে ৮০০ ms বা কম লেগেছে'], wrong: [['95 of 100 took more', '৯৫টিতে বেশি লেগেছে'], ['the average is 800', 'গড় ৮০০']], why: ['Five of 100 waited longer.', '১০০-র পাঁচটিতে আরও বেশি লেগেছে।'] },
                { q: ['Fast times, but 40 percent errors. Good?', 'সময় ভালো, কিন্তু ৪০ শতাংশ error। ভালো?'], right: ['No', 'না'], wrong: [['Yes', 'হ্যাঁ'], ['Only at night', 'শুধু রাতে']], why: ['A quick refusal is not a service.', 'দ্রুত ফিরিয়ে দেওয়া কোনো সেবা নয়।'] }] },
        { id: 'load-shapes', title: ['Shapes of load', 'চাপের নানা রকম'], min: 25,
            idea: [['Load test: the crowd you expect. Stress test: more and more until it breaks, to know where. Spike test: everybody at once, as when results are published. Soak test: normal load for hours, to find memory that is never given back.', 'Load test: যত মানুষ আশা করেন। Stress test: বাড়াতে বাড়াতে কোথায় ভাঙে দেখা। Spike test: হঠাৎ সবাই একসঙ্গে, যেমন ফল প্রকাশের দিন। Soak test: ঘণ্টার পর ঘণ্টা সাধারণ চাপ, যেন ফেরত না দেওয়া memory ধরা পড়ে।'],
                ['Behave like people: pauses between clicks, different searches, not one page 10,000 times. Test only your own system and tell the team before. A load test on a foreign site is an attack, and even your own cloud may have rules and costs.', 'মানুষের মতো আচরণ করান: click-এর মাঝে বিরতি, আলাদা search, একই page ১০,০০০ বার নয়। শুধু নিজের system-এ করুন, দলকে আগে জানান। অন্যের site-এ load test মানে আক্রমণ। নিজের cloud-এও নিয়ম আর খরচ থাকতে পারে।']],
            example: { code: `import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
    stages: [{ duration: '2m', target: 200 },
             { duration: '5m', target: 200 },
             { duration: '1m', target: 0 }],
    thresholds: { http_req_duration: ['p(95)<500'],
                  http_req_failed: ['rate<0.01'] },
};
export default function () {
    const r = http.get(__ENV.SITE + '/trips?to=Sylhet');
    check(r, { 'is 200': (x) => x.status === 200 });
    sleep(1 + Math.random() * 3);
}`, note: ['Start it with k6 run -e SITE=(address of your own project) load.js. If a threshold is missed, k6 ends with an error, so CI can stop the release.', 'চালান k6 run -e SITE=(নিজের project-এর ঠিকানা) load.js দিয়ে। Threshold না মিললে k6 error দিয়ে শেষ হয়। তাই CI release থামাতে পারে।'] },
            mistakes: [['Testing from the same weak laptop that runs the server.', 'যে দুর্বল ল্যাপটপে server চলছে, সেখান থেকেই চাপ দেওয়া।'], ['No pause, so 50 "people" make the load of 5,000.', 'বিরতি না রাখা। তখন ৫০ “জন” হাজার হাজার মানুষের চাপ দেয়।']],
            task: ['Run the script against your own local project with 10, 50 and 200 people. Where does p95 jump?', 'নিজের local project-এ ১০, ৫০ ও ২০০ জন দিয়ে script চালান। p95 কোথায় লাফ দেয়?'], link: 'k6',
            quiz: [{ q: ['Exam results at 12:00 and all come at once. Which test?', '১২টায় ফল, সবাই একসঙ্গে আসবে। কোন test?'], right: 'Spike', wrong: ['Soak', 'Unit'], why: ['The load jumps within seconds.', 'কয়েক সেকেন্ডে চাপ লাফিয়ে ওঠে।'] },
                { q: ['The server gets slower after eight hours. Which test finds it?', 'আট ঘণ্টা পরে server ধীর হয়। কোন test-এ ধরা পড়ে?'], right: 'Soak', wrong: ['Smoke', 'Spike'], why: ['It runs long enough.', 'এটি যথেষ্ট সময় ধরে চলে।'] }] },
        { id: 'abuse-cases', title: ['Abuse cases: think like a cheater', 'Abuse case: ঠগের মতো ভাবুন'], min: 25,
            idea: [['A use case says what a person wants. An abuse case says what a cheater wants: free tickets, the data of others, to block the shop for everybody. Take each feature and ask: how could somebody win here in a way we do not want?', 'Use case বলে মানুষ কী চায়। Abuse case বলে ঠগ কী চায়: ফ্রি টিকিট, অন্যের data, সবার জন্য দোকান অচল করা। প্রতিটি feature নিয়ে ভাবুন: আমরা চাই না এমনভাবে কেউ এখানে কীভাবে লাভ করতে পারে?'],
                ['You need no hacker tools for the first round: change an id in the address, send -1 seats, use a coupon from two tabs, ask for 1,000 codes. Each abuse case becomes a test and a defence. Only on your own or a permitted system.', 'প্রথম দফায় hacker-এর টুল লাগে না: ঠিকানায় id বদলান, -১ সিট পাঠান, দুই tab থেকে এক coupon নিন, ১,০০০ বার code চান। প্রতিটি abuse case থেকে হয় একটি test আর একটি প্রতিরোধ। শুধু নিজের বা অনুমতি পাওয়া system-এ।']],
            example: { code: `Feature          abuse                         defence to test
Coupon           use it twice in two tabs      one use, locked in database
Seats            hold all, never pay           free again after 10 minutes
OTP              try all 6-digit codes         5 tries, then wait
Booking page     change id in the address      only the owner can see it
Refund           refund more than was paid     server knows the amount`, note: ['The last column is a list of tests that the team can use at once.', 'শেষ কলামটিই তৈরি test-এর তালিকা, দল সঙ্গে সঙ্গে কাজে লাগাতে পারে।'] },
            mistakes: [['"Nobody would do that."', '“এমন কেউ করবে না” ভাবা।'], ['Publishing a security bug before the team could repair it.', 'দল সারানোর আগেই নিরাপত্তার bug সবাইকে জানিয়ে দেওয়া।']],
            task: ['Write eight abuse cases for your project. Try the three most dangerous on your local copy.', 'আপনার project-এর আটটি abuse case লিখুন। সবচেয়ে বিপজ্জনক তিনটি নিজের local কপিতে চেষ্টা করুন।'], link: 'dojo',
            quiz: [{ q: ['Which is an abuse case?', 'কোনটি abuse case?'], right: ['Someone holds all seats and never pays', 'কেউ সব সিট ধরে রেখে pay করে না'], wrong: [['A person books a seat', 'কেউ সিট book করেন'], ['The page opens', 'Page খোলে']], why: ['The feature works, and still it does harm.', 'Feature ঠিক চলে, তবু ক্ষতি হয়।'] },
                { q: ['You find a severe security bug. What do you do?', 'গুরুতর নিরাপত্তার bug পেলেন। কী করবেন?'], right: ['Tell the team privately at once', 'সঙ্গে সঙ্গে দলকে আলাদা করে জানাব'], wrong: [['Post it on Facebook', 'Facebook-এ দেব'], ['Use it a few times', 'কয়েকবার ব্যবহার করব']], why: ['People are in danger until it is repaired.', 'না সারানো পর্যন্ত মানুষ ঝুঁকিতে থাকে।'] }] },
        { id: 'mobile-field-testing', title: ['Testing on phones and in the field', 'ফোনে আর মাঠে পরীক্ষা'], min: 20,
            idea: [['Most people here come by phone. You cannot own all phones, so choose three to five from your statistics: a cheap old one, a common middle one, a new one and an iPhone. Add emulators for more sizes.', 'এখানে বেশির ভাগ মানুষ ফোন দিয়ে আসেন। সব ফোন কেনা যায় না, তাই নিজের হিসাব দেখে তিন থেকে পাঁচটি বাছুন: একটি সস্তা পুরোনো, একটি মাঝারি চেনা, একটি নতুন, আর একটি iPhone। আরও মাপের জন্য emulator নিন।'],
                ['Test what a desk does not show: turning, a call in the middle, weak signal, full storage, power saving, large text, an update over an old version. In the browser tools you can slow the network to see what a village sees.', 'টেবিলে বসে যা দেখা যায় না তা দেখুন: ফোন ঘোরানো, মাঝখানে কল, দুর্বল signal, ভরা storage, power saving, বড় লেখা, পুরোনো version-এর ওপর update। Browser-এর টুলে network ধীর করে দেখুন গ্রামে কেমন লাগে।']],
            example: { code: `Our visitors (made-up)      choose
Android 13 to 15    71 %    1 cheap (3 GB), 1 middle
Android 9 to 12     17 %    1 old
iPhone              12 %    1

Field list
[ ] call during payment       [ ] flight mode, then back
[ ] 1 bar of signal           [ ] update from version 2.3
[ ] storage full, take photo  [ ] largest text, Bangla`, note: ['Four phones cover nearly all visitors here, not all problems.', 'চারটি ফোনে প্রায় সব দর্শক আসে, তবে সব সমস্যা নয়।'] },
            mistakes: [['Making the browser window narrow and calling it a phone test.', 'Browser window সরু করে সেটাকেই ফোনের পরীক্ষা বলা।'], ['Testing only a fresh install and never an update.', 'শুধু নতুন install দেখা, update কখনো নয়।']],
            task: ['Do the field list with an app of your choice. Which point brought the most surprising result?', 'পছন্দের একটি অ্যাপে মাঠের তালিকাটি করুন। কোনটিতে সবচেয়ে অবাক হলেন?'], link: 'exama',
            quiz: [{ q: ['How do you choose test phones?', 'পরীক্ষার ফোন কীভাবে বাছবেন?'], right: ['By what our people really use', 'আমাদের মানুষ যা ব্যবহার করেন তা দেখে'], wrong: [['By the newest model', 'সবচেয়ে নতুন model'], ['By colour', 'রং দেখে']], why: ['Your statistics know it.', 'আপনার হিসাবেই তা আছে।'] },
                { q: ['Why test an update over an old version?', 'পুরোনো version-এর ওপর update দেখবেন কেন?'], right: ['Old saved data can break the new version', 'পুরোনো data নতুন version ভাঙতে পারে'], wrong: [['It is faster', 'দ্রুত হয়'], ['The store demands a video', 'Store ভিডিও চায়']], why: ['Most people update, few install new.', 'বেশির ভাগ মানুষ update করেন, নতুন করে বসান কম।'] }] }
    ]
});
