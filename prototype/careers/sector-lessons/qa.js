// Lessons of the qa sector. Format: careers/sector-lessons.js.
SectorLessons.add('qa', {
    'tester-mind': [
        { id: 'what-testing-shows', title: ['What testing can and cannot show', 'Testing কী দেখাতে পারে, কী পারে না'], min: 15,
            idea: [['Testing can show that there are bugs. It can never prove that there are none. Even a form with three small fields has more combinations than you could try in your life. So a tester chooses: where is the risk, and what would hurt people most?', 'পরীক্ষা করে দেখানো যায় যে বাগ আছে, কিন্তু একটিও বাগ নেই, তা কখনো প্রমাণ করা যায় না। ছোট তিনটি ঘরের একটি ফর্মেও এত রকম মান দেওয়া যায় যে সারা জীবনেও সব চেষ্টা করে শেষ হবে না। তাই টেস্টারকে বেছে নিতে হয়: ঝুঁকি কোথায়, আর কোনটি ভাঙলে মানুষের সবচেয়ে বেশি ক্ষতি?'],
                ['Your product is information. "I tested paying with four methods on two phones, refunds are not tested yet" helps the team decide. "All OK" does not. Start early: a question about the plan on Monday is cheaper than a bug found by a customer.', 'আপনি আসলে যা তৈরি করেন তা হলো তথ্য। “দুটি ফোনে চারভাবে টাকা দেওয়া দেখেছি, টাকা ফেরত দেওয়া এখনো দেখিনি”, এ কথা শুনে দল সিদ্ধান্ত নিতে পারে। শুধু “সব ঠিক আছে” শুনে পারে না। আর শুরু করুন আগেভাগে। সোমবারে পরিকল্পনা নিয়ে করা একটি প্রশ্নের খরচ, পরে গ্রাহকের খুঁজে পাওয়া বাগের চেয়ে অনেক কম।']],
            example: { code: `Field      possible values
age        0 to 120              121
amount     1 to 50,000        50,000
city       64 choices             64

121 x 50,000 x 64 = 387,200,000 combinations
one per second, day and night = more than 12 years`, note: ['And this is only the valid input of one small form.', 'তা-ও এটি ছোট একটি ফর্মের শুধু ঠিক ইনপুটগুলোর হিসাব।'] },
            mistakes: [['Reporting "no bugs" when you mean "I found none in two hours".', '“দুই ঘণ্টা খুঁজে কিছু পাইনি” না বলে “কোনো বাগ নেই” বলে দেওয়া।'], ['Waiting until everything is built before you look.', 'সবকিছু বানানো শেষ না হওয়া পর্যন্ত পরীক্ষা শুরু না করা।']],
            task: ['Take an app you use daily. Write the five things that would hurt people most if they broke. Test only these for 30 minutes.', 'রোজ ব্যবহার করেন এমন একটি অ্যাপ নিন। কোন পাঁচটি জিনিস নষ্ট হলে মানুষের সবচেয়ে ক্ষতি হবে, লিখুন। তারপর ৩০ মিনিট শুধু সেগুলোই পরীক্ষা করুন।'], link: 'syllabus',
            quiz: [{ q: ['All 300 tests pass. What do you know?', '৩০০টি টেস্টই pass করেছে। কী জানা গেল?'], right: ['These 300 checks found no problem', 'এই ৩০০টি পরীক্ষায় কোনো সমস্যা চোখে পড়েনি'], wrong: [['There are no bugs', 'কোনো বাগ নেই'], ['Testing is not needed again', 'আর testing লাগবে না']], why: ['What nobody checked is still unknown.', 'যা দেখা হয়নি তা এখনো অজানা।'] },
                { q: ['When should a tester join?', 'টেস্টার কখন যোগ দেবেন?'], right: ['When the feature is being planned', 'ফিচারের পরিকল্পনার সময়'], wrong: [['One day before the release', 'রিলিজের এক দিন আগে'], ['After the first complaint', 'প্রথম অভিযোগের পরে']], why: ['A wrong idea is cheapest to change on paper.', 'ভাবনাটি কাগজে থাকতেই ভুল ঠিক করার খরচ সবচেয়ে কম।'] }] },
        { id: 'error-defect-failure', title: ['Error, defect, failure', 'এরর, defect ও failure'], min: 15,
            idea: [['Three words that people mix up. A person makes an error, for example misreads a rule. That leaves a defect, also called bug, in the code. When that code runs in the right situation, people see a failure.', 'তিনটি শব্দ মানুষ প্রায়ই গুলিয়ে ফেলেন। একজন মানুষ ভুল করেন, যেমন একটি নিয়ম ভুল পড়লেন, সেটি error। তার ফলে কোডে যে ত্রুটি থেকে যায়, সেটি defect বা বাগ। আর ঠিক সেই অবস্থায় কোডটি চললে মানুষ চোখের সামনে যে সমস্যা দেখেন, সেটি failure।'],
                ['A defect can sleep for years, such as a wrong leap year rule. And a failure does not always come from the code: a full disk can cause one too. When you find a defect, ask for the root cause, so that the next ten are not made.', 'একটি defect বছরের পর বছর চুপচাপ থাকতে পারে, যেমন leap year-এর ভুল নিয়ম। আবার সব failure কোডের দোষে হয় না, ডিস্ক ভরে গেলেও হতে পারে। তাই একটি defect পেলে মূল কারণটাও খুঁজুন, যেন একই কারণে আরও দশটি তৈরি না হয়।']],
            example: { code: `Error     the developer reads "over 60" as "60 and over"
Defect    if (age >= 60) discount = 20;
Failure   a customer of exactly 60 pays too little

Root cause   the rule was told by phone and never written down`, note: ['Correcting the line helps once. Writing rules down helps every time.', 'লাইনটি ঠিক করলে লাভ একবার। নিয়মটি লিখে রাখলে লাভ প্রতিবার।'] },
            mistakes: [['Blaming a person instead of asking how it could happen.', 'ভুলটা কীভাবে হলো তা না খুঁজে কোনো একজনকে দোষ দেওয়া।'], ['Thinking a defect that nobody has seen does not exist.', 'কেউ দেখেনি বলে defect নেই ভাবা।']],
            task: ['Think of three app problems you met this month. For each write a possible error, defect and failure.', 'এ মাসে কোনো অ্যাপে পাওয়া তিনটি সমস্যা মনে করুন। প্রতিটির পেছনে error, defect আর failure কী হতে পারে, লিখুন।'], link: 'syllabus',
            quiz: [{ q: ['The app closes when Rina presses Pay. This is', 'রিনা Pay চাপলে অ্যাপ বন্ধ হয়। এটি'], right: 'failure', wrong: ['error', 'defect'], why: ['It is what the user sees.', 'ব্যবহারকারী যা দেখেন তা-ই failure।'] },
                { q: ['A wrong line of code that has never run is', 'কখনো চলেনি এমন ভুল কোড হলো'], right: 'defect', wrong: ['failure', ['nothing', 'কিছু না']], why: ['It waits for its situation.', 'এটি সঠিক মুহূর্তের অপেক্ষায় থাকে।'] }] },
        { id: 'test-levels', title: ['Levels: from one function to the whole system', 'স্তর: একটি ফাংশন থেকে পুরো সিস্টেম'], min: 20,
            idea: [['Component tests look at one part alone. Integration tests look at two parts talking. System tests look at the whole product. Acceptance tests ask: is this what people need? Each level finds problems that the others miss.', 'Component test শুধু একটি অংশ দেখে। Integration test দেখে দুটি অংশ ঠিকমতো কথা বলছে কি না। System test দেখে পুরো জিনিসটা। আর acceptance test জিজ্ঞেস করে, মানুষের কি আসলেই এটি দরকার ছিল? প্রতিটি স্তর এমন কিছু সমস্যা ধরে, যা অন্যগুলোর চোখ এড়িয়ে যায়।'],
                ['Small tests are fast and point at the exact place. Large tests are slow and closer to real life. So many teams have many small ones, some in the middle and few large ones. This is the test pyramid. It is a guide, not a law.', 'ছোট test দ্রুত চলে, আর ঠিক কোথায় ভুল তা দেখিয়ে দেয়। বড় test ধীর, কিন্তু বাস্তবের বেশি কাছাকাছি। তাই অনেক দল ছোট test রাখে অনেক, মাঝারি কিছু, আর বড় অল্প কয়েকটি। একে বলে test pyramid। এটি একটি দিকনির্দেশনা, আইন নয়।']],
            example: { code: `Component     fare(3 seats, student) returns 1050
Integration   the booking service saves the fare in the database
System        search, choose a seat, pay, get the ticket
Acceptance    the counter staff can serve a queue with it

Bug: fare in paisa, database expects taka
-> both component tests pass, integration finds it`, note: ['The two parts are right alone and wrong together.', 'আলাদা আলাদা দুটিই ঠিক, একসঙ্গে ভুল।'] },
            mistakes: [['Testing everything through the screen.', 'সবকিছু স্ক্রিন দিয়ে পরীক্ষা করা।'], ['No acceptance test, because "the customer will tell us".', '“সমস্যা থাকলে গ্রাহকই বলবেন” ভেবে acceptance test বাদ দেওয়া।']],
            task: ['For a login, write two checks for each of the four levels.', 'একটি লগইনের কথা ভাবুন। চারটি স্তরের প্রতিটির জন্য দুটি করে পরীক্ষা লিখুন।'], link: 'syllabus',
            quiz: [{ q: ['Which level finds that two services use different units?', 'একটি সার্ভিস মিটারে হিসাব করে, আরেকটি কিলোমিটারে। কোন স্তরে এটি ধরা পড়বে?'], right: 'Integration', wrong: ['Component', ['None', 'কোনোটিতে না']], why: ['It is where the two meet.', 'এখানেই দুটি একসঙ্গে কাজ করে।'] },
                { q: ['Why have many small tests?', 'ছোট টেস্ট বেশি রাখা হয় কেন?'], right: ['They are fast and show the exact place', 'দ্রুত চলে, ভুলের জায়গা দেখায়'], wrong: [['They look like real use', 'বাস্তব ব্যবহারের মতো'], ['They need no thinking', 'ভাবতে হয় না']], why: ['You get an answer in seconds.', 'কয়েক সেকেন্ডে উত্তর পাওয়া যায়।'] }] },
        { id: 'good-bug-report', title: ['A bug report that gets repaired', 'যে বাগ রিপোর্ট পড়ে বাগ সারানো হয়'], min: 25,
            idea: [['A good report lets a stranger see the bug in two minutes. Title: what happens, where, when. Then numbered steps from a known start, what you expected and why, what you got, version and device, and a picture or log.', 'ভালো একটি রিপোর্ট পড়ে অচেনা কেউও দুই মিনিটে বাগটি নিজের চোখে দেখতে পারেন। শিরোনামে লিখুন কী হচ্ছে, কোথায়, কখন। তারপর চেনা একটি জায়গা থেকে শুরু করে নম্বর দেওয়া ধাপ, কী হওয়ার কথা ছিল আর কেন, আসলে কী হলো, কোন ভার্সন আর কোন ফোন বা কম্পিউটার, সঙ্গে একটি ছবি বা লগ।'],
                ['Before you send it: do it again. Take steps away until only the needed ones remain. Change one thing, such as browser or account, to see what matters. Search for the same bug. And write kindly: you describe the software, not a person.', 'পাঠানোর আগে নিজে আরেকবার করে দেখুন। যে ধাপগুলো ছাড়াও বাগটি হয়, সেগুলো বাদ দিন। ব্রাউজার বা অ্যাকাউন্টের মতো একটি জিনিস বদলে দেখুন তফাত হয় কি না। একই বাগ কেউ আগে জানিয়েছেন কি না, খুঁজে নিন। আর ভদ্র ভাষায় লিখুন, কারণ আপনি সফটওয়্যারের কথা বলছেন, কোনো মানুষের নয়।']],
            example: { code: `Title     Fare is doubled when going back from the pay page
Version   2.4.1, Chrome 143, Windows 11
Steps     1. Book 1 seat Dhaka to Sylhet (700 taka)
          2. Open the pay page
          3. Press the browser's Back button
          4. Open the pay page again
Expected  700 taka (rule F-3: one booking, one fare)
Actual    1400 taka
How often 5 of 5. Not with the Back link in the page.`, note: ['The last line already tells the developer where to look.', 'কোথায় খুঁজতে হবে, শেষ লাইনটি পড়েই ডেভেলপার তা বুঝে যান।'] },
            mistakes: [['"Payment does not work!!!"', '“Payment কাজ করে না!!!” লেখা।'], ['Three bugs in one report.', 'এক রিপোর্টে তিনটি বাগ।']],
            task: ['Find a real bug on a practice site. Write the report and give it to a friend. Can they repeat the bug without asking you?', 'অনুশীলনের কোনো সাইটে একটি বাগ খুঁজে রিপোর্ট লিখুন, আর বন্ধুকে দিন। আপনাকে কিছু না জিজ্ঞেস করে তিনি কি বাগটি দেখতে পেলেন?'], link: 'bug101',
            quiz: [{ q: ['Best title?', 'কোন শিরোনামটি ভালো?'], right: ['Search is empty when the name has a space at the end', 'নামের শেষে একটি space থাকলে search-এ কিছুই আসে না'], wrong: [['Search broken', 'Search নষ্ট'], ['Please repair quickly', 'দ্রুত ঠিক করুন']], why: ['It says what and when.', 'কী হয় আর কখন হয়, দুটিই আছে।'] },
                { q: ['Why write what you expected?', 'কী হওয়ার কথা ছিল তা লিখবেন কেন?'], right: ['Otherwise nobody knows why it is a bug', 'না হলে কেন এটি বাগ, বোঝা যায় না'], wrong: [['To make the report longer', 'রিপোর্ট লম্বা করতে'], ['It is not needed', 'লেখা লাগে না']], why: ['Sometimes the rule itself is unclear, and then this shows it.', 'কখনো দেখা যায় নিয়মটাই অস্পষ্ট। সেটি ধরা পড়ে এখানেই।'] }] },
        { id: 'bug-life', title: ['Life of a bug and work in a sprint', 'একটি বাগের জীবন ও sprint-এর কাজ'], min: 20,
            idea: [['A bug has a path: new, accepted, being repaired, ready to test, closed. It can also be rejected, a duplicate, or put off. You close it only after you tested the repair in the new version, and also looked at what is next to it.', 'একটি বাগেরও পথ আছে: নতুন, মেনে নেওয়া হয়েছে, সারানো হচ্ছে, পরীক্ষার জন্য তৈরি, বন্ধ। আবার সেটি বাতিলও হতে পারে, আগেরটির মতোই হতে পারে, বা পরের জন্য রেখে দেওয়া হতে পারে। নতুন ভার্সনে নিজে পরীক্ষা করে, আর আশপাশের জিনিসগুলোও দেখে, তবেই সেটি বন্ধ করবেন।'],
                ['Many teams work in sprints of about two weeks. Testing is not the last day. You ask questions when a story is planned, write examples with the developer, test each piece when it is ready, and say what is still open. Tools such as Jira only hold the list.', 'অনেক দল প্রায় দুই সপ্তাহের একেকটি sprint ধরে কাজ করে। পরীক্ষা মানে শেষ দিনের কাজ নয়। একটি story পরিকল্পনা করার সময়ই আপনি প্রশ্ন করেন, ডেভেলপারের সঙ্গে বসে উদাহরণ লেখেন, প্রতিটি অংশ তৈরি হলেই পরীক্ষা করেন, আর কী বাকি আছে জানান। Jira-র মতো টুল শুধু তালিকাটা রাখে।']],
            example: { code: `Story     A student gets 25 % off
Questions before coding:
  Off which part, fare or fare plus fee?
  What if the student card has expired today?
  Together with a coupon?
Agreed examples:
  fare 700, fee 20, valid card     -> 525 + 20 = 545
  card valid until today           -> discount
  card valid until yesterday       -> no discount`, note: ['Three questions prevented three bugs, before a line was written.', 'এক লাইন কোড লেখার আগেই তিনটি প্রশ্ন তিনটি বাগ আটকে দিল।'] },
            mistakes: [['Closing a bug because the developer says "fixed".', 'ডেভেলপার “fixed” বললেই বাগ বন্ধ করা।'], ['Getting all stories to test on the last afternoon.', 'Sprint-এর শেষ বিকেলে সব story একসঙ্গে পরীক্ষার জন্য হাতে পাওয়া।']],
            task: ['Take a feature request of one sentence. Write six questions and turn the answers into examples with numbers.', 'এক বাক্যে লেখা একটি ফিচার নিন। সেটি নিয়ে ছয়টি প্রশ্ন করুন, আর উত্তরগুলো সংখ্যাসহ উদাহরণ হিসেবে লিখুন।'], link: 'syllabus',
            quiz: [{ q: ['Who may close a bug?', 'বাগ কখন বন্ধ করা যায়?'], right: ['After a test of the new version', 'নতুন ভার্সনে পরীক্ষার পরে'], wrong: [['When the code is written', 'কোড লেখা হলেই'], ['When the sprint ends', 'Sprint শেষ হলে']], why: ['The repair may be missing in the build or break something else.', 'সারানো অংশটি এই build-এ না-ও থাকতে পারে, আবার অন্য কিছুও ভেঙে যেতে পারে।'] },
                { q: ['Best moment for "what if the card expired today?"', '“আজই কার্ডের মেয়াদ শেষ হলে কী হবে?” এই প্রশ্ন করার সবচেয়ে ভালো সময় কখন?'], right: ['Before coding', 'কোড লেখার আগে'], wrong: [['After the release', 'রিলিজের পরে'], ['Never', 'কখনো না']], why: ['It costs one minute then.', 'তখন লাগে মাত্র এক মিনিট।'] }] }
    ],
    'test-design': [
        { id: 'partitions', title: ['Equivalence partitions', 'Equivalence partition: একই দলের ইনপুট'], min: 20,
            idea: [['Put inputs that should behave the same into one group and test one from each. If the discount is the same from 13 to 59, then 20 and 40 teach you the same. The groups that are not allowed count too: negative, empty, text.', 'যেসব ইনপুটে একই রকম ফল হওয়ার কথা, সেগুলো এক দলে রাখুন, আর প্রতিটি দল থেকে একটি করে পরীক্ষা করুন। ১৩ থেকে ৫৯ বছর পর্যন্ত ছাড় যদি একই হয়, তাহলে ২০ দিয়ে যা জানবেন, ৪০ দিয়েও তা-ই জানবেন। যেগুলো দেওয়া যাবে না, সেগুলোরও দল আছে: ঋণাত্মক সংখ্যা, খালি ঘর, অক্ষর।'],
                ['Look for groups in the output as well: which inputs give each message? Test wrong groups one at a time. Two wrong values together can hide each other, because the program stops at the first.', 'দল খুঁজুন ফলের দিক থেকেও: কোন ইনপুটে কোন মেসেজ আসে? ভুল দলগুলো একবারে একটি করে পরীক্ষা করুন। দুটি ভুল মান একসঙ্গে দিলে একটি আরেকটিকে ঢেকে দিতে পারে, কারণ প্রোগ্রাম প্রথম ভুলেই থেমে যায়।']],
            example: { code: `Rule: 0 to 5 free, 6 to 12 half, 13 to 59 full, 60 and over 20 % off

Group         test with   expected
below 0       -3          error
0 to 5        4           free
6 to 12       9           half
13 to 59      35          full
60 and over   71          20 % off
not a number  "abc"       error
empty                     error`, note: ['Seven tests cover all groups once.', 'মাত্র সাতটি পরীক্ষায় প্রতিটি দল একবার করে দেখা হয়ে গেল।'] },
            mistakes: [['Ten values from the same group.', 'একই দল থেকে দশটি মান নেওয়া।'], ['Forgetting empty and text.', 'খালি আর লেখা, এই দুটি ভুলে যাওয়া।']],
            task: ['Write the groups for a phone number field in Bangladesh: valid, too short, too long, with +880, with letters, empty.', 'বাংলাদেশের ফোন নম্বরের একটি ঘরের জন্য দলগুলো লিখুন: ঠিক, বেশি ছোট, বেশি বড়, +880-সহ, অক্ষর মেশানো, আর খালি।'], link: 'mot99',
            quiz: [{ q: ['A field accepts 1 to 100. How many groups of whole numbers?', 'একটি ঘরে ১ থেকে ১০০ দেওয়া যায়। পূর্ণসংখ্যার জন্য কয়টি দল হবে?'], right: '3', wrong: ['1', '100'], why: ['Below 1, 1 to 100, above 100.', '১-এর নিচে, ১ থেকে ১০০, ১০০-র ওপরে।'] },
                { q: ['Why test wrong groups one at a time?', 'ভুল দল একটি একটি করে দেখবেন কেন?'], right: ['One error can hide the other', 'একটি ভুল আরেকটিকে ঢাকতে পারে'], wrong: [['It is faster', 'দ্রুত হয়'], ['The form allows only one', 'ফর্ম একটিই নেয়']], why: ['The program may stop at the first error.', 'প্রোগ্রাম প্রথম ভুলেই থামতে পারে।'] }] },
        { id: 'boundary-values', title: ['Boundary values', 'সীমার মান'], min: 20,
            idea: [['Bugs love edges, because < and <= are easy to mix up. So for each border test the last value of one group and the first value of the next. For 13 to 59 that is 12, 13, 59 and 60.', 'বাগ সবচেয়ে বেশি থাকে কিনারায়, কারণ < আর <= গুলিয়ে ফেলা খুব সহজ। তাই প্রতিটি সীমানায় এক দলের শেষ মান আর পরের দলের প্রথম মান, দুটোই পরীক্ষা করুন। ১৩ থেকে ৫৯-এর জন্য সেগুলো হলো ১২, ১৩, ৫৯ আর ৬০।'],
                ['Edges are not only numbers. The longest name allowed, an empty list and a list with one item, the last second of the month, the last free seat, a file of exactly the largest size. Ask what the smallest step is: one year, one paisa, one second.', 'কিনারা শুধু সংখ্যায় থাকে না। যত লম্বা নাম দেওয়া যায়, খালি তালিকা, একটিমাত্র জিনিসের তালিকা, মাসের শেষ সেকেন্ড, শেষ খালি সিট, ঠিক সর্বোচ্চ মাপের একটি ফাইল, এগুলোও কিনারা। ভাবুন সবচেয়ে ছোট ধাপ কতটুকু: এক বছর, এক পয়সা, নাকি এক সেকেন্ড?']],
            example: { code: `Free delivery from 1000 taka

999.99   60 taka delivery
1000.00  free
1000.01  free

code:  if (total > 1000) delivery = 0;
1000.00 gives 60 taka   -> found by one test`, note: ['Testing with 500 and 2000 would never have found it.', 'শুধু ৫০০ আর ২০০০ দিয়ে দেখলে এই বাগ কোনো দিন ধরা পড়ত না।'] },
            mistakes: [['Testing only the middle.', 'শুধু মাঝের মান পরীক্ষা করা।'], ['Taking 999 when paisa are possible.', 'পয়সাও দেওয়া যায়, অথচ সীমার নিচে শুধু ৯৯৯ দিয়ে পরীক্ষা করা।']],
            task: ['Write all edges for: password 8 to 64 characters, at most 5 photos, booking until 30 minutes before departure.', 'তিনটির সব সীমা লিখুন: পাসওয়ার্ড ৮ থেকে ৬৪ অক্ষর, ছবি সর্বোচ্চ ৫টি, আর ছাড়ার ৩০ মিনিট আগ পর্যন্ত booking।'], link: 'triangle',
            quiz: [{ q: ['Allowed: 1 to 10 seats. Best four tests?', '১ থেকে ১০ সিট চলে। সেরা চারটি টেস্ট?'], right: '0, 1, 10, 11', wrong: ['1, 2, 3, 4', '5, 6, 7, 8'], why: ['Both sides of both borders.', 'দুই সীমার দুই পাশ।'] },
                { q: ['Which bug do boundary tests find best?', 'সীমার টেস্ট কোন বাগ ভালো ধরে?'], right: '< / <=', wrong: [['A slow page', 'ধীর পেজ'], ['A wrong colour', 'ভুল রং']], why: ['The mix-up shows only exactly on the border.', 'গোলমালটা শুধু ঠিক সীমাতেই দেখা যায়।'] }] },
        { id: 'decision-tables', title: ['Decision tables', 'Decision table: শর্তের ছক'], min: 25,
            idea: [['When several conditions together decide, write a table: each condition a row, each combination a column, the result below. Three yes or no conditions make eight columns. Now nobody can forget a case.', 'কয়েকটি শর্ত মিলে যখন ফল ঠিক হয়, তখন একটি টেবিল লিখুন। প্রতিটি শর্ত একটি সারি, প্রতিটি মিশ্রণ একটি কলাম, আর নিচে ফল। তিনটি হ্যাঁ-না শর্ত থেকে হয় আটটি কলাম। এভাবে লিখলে কোনো ঘটনা আর বাদ পড়ে না।'],
                ['Often the table already finds a bug in the rule: a column where nobody knows the answer. Ask then, not later. If there are too many columns, join those where one condition no longer matters, or test all pairs of values instead of all combinations.', 'প্রায়ই টেবিল বানাতে গিয়েই নিয়মের ভুল ধরা পড়ে: এমন একটি কলাম পাওয়া যায়, যার উত্তর কেউ জানেন না। তখনই জিজ্ঞেস করুন, পরে নয়। কলাম বেশি হয়ে গেলে, যেখানে কোনো শর্তের আর গুরুত্ব নেই সেগুলো জুড়ে দিন। অথবা সব মিশ্রণ না দেখে শুধু প্রতি দুটি মানের জোড়া পরীক্ষা করুন।']],
            example: { code: `                     1    2    3    4
Student card valid   yes  yes  no   no
Has a coupon         yes  no   yes  no
----------------------------------------
Student 25 % off     ?    yes  no   no
Coupon 100 taka off  ?    no   yes  no

Question for the product owner: both together in column 1?`, note: ['The question mark is the most valuable thing in this table.', 'এই টেবিলের সবচেয়ে দামি জিনিসটি হলো প্রশ্নচিহ্ন।'] },
            mistakes: [['Guessing the answer in the unclear column.', 'অস্পষ্ট কলামের উত্তর আন্দাজে বসানো।'], ['A table with ten conditions. Split the rule.', 'দশটি শর্ত নিয়ে একটি বিশাল টেবিল বানানো। তার বদলে নিয়মটিকে কয়েক ভাগে ভাগ করুন।']],
            task: ['Make a table for: logged in, seat free, balance enough. What does the person see in each of the eight columns?', 'তিনটি শর্ত নিয়ে টেবিল বানান: লগইন করা আছে, সিট খালি আছে, balance যথেষ্ট। আটটি কলামের প্রতিটিতে মানুষ কী দেখবেন?'], link: 'exama',
            quiz: [{ q: ['Four yes or no conditions. How many combinations?', 'চারটি হ্যাঁ-না শর্ত। কয়টি মিশ্রণ?'], right: '16', wrong: ['8', '4'], why: ['2 × 2 × 2 × 2.', '২ × ২ × ২ × ২।'] },
                { q: ['A column has no known result. What do you do?', 'একটি কলামের ফল কেউ জানে না। কী করবেন?'], right: ['Ask the owner of the rule', 'নিয়ম যিনি ঠিক করেন তাঁকে জিজ্ঞেস করব'], wrong: [['Delete the column', 'কলাম মুছব'], ['Write "OK"', '“OK” লিখব']], why: ['The developer would have to guess otherwise.', 'না হলে ডেভেলপারকে আন্দাজ করতে হবে।'] }] },
        { id: 'state-changes', title: ['State changes', 'অবস্থার বদল'], min: 20,
            idea: [['Some things remember: an order is new, paid, sent, returned. Draw the states as boxes and the allowed moves as arrows. Test every arrow once. Then test the moves that have no arrow: pay twice, send an order that was cancelled.', 'কিছু জিনিস নিজের অবস্থা মনে রাখে। যেমন একটি অর্ডার নতুন, টাকা দেওয়া, পাঠানো বা ফেরত আসা হতে পারে। অবস্থাগুলো বাক্স দিয়ে আঁকুন, আর যেভাবে বদলানো যায় তা তীর দিয়ে। প্রতিটি তীর একবার পরীক্ষা করুন। এরপর পরীক্ষা করুন যেখানে তীর নেই: দুবার টাকা দেওয়া, বাতিল করা অর্ডার পাঠানো।'],
                ['People move in ways that a developer does not: Back button, two tabs, closing the laptop in the middle, a slow double click. These are state tests. Many expensive bugs live here, because each single page works well.', 'মানুষ এমনভাবে চলেন, যা ডেভেলপার ভাবেননি: Back বোতাম চাপেন, দুটি tab খোলেন, মাঝপথে ল্যাপটপ বন্ধ করেন, আস্তে আস্তে দুবার ক্লিক করেন। এসবই অবস্থার পরীক্ষা। অনেক বড় ক্ষতির বাগ এখানেই থাকে, কারণ আলাদা করে দেখলে প্রতিটি পেজই ঠিকঠাক চলে।']],
            example: { code: `          pay        send        receive
new ------> paid ------> sent ------> done
 |            |                         |
 | cancel     | cancel (refund)         | return (7 days)
 v            v                         v
cancelled  refunded                  returned

No arrow, so must be refused:
  cancelled + pay      sent + cancel      done + pay`, note: ['The second list finds more bugs than the first.', 'প্রথম তালিকার চেয়ে দ্বিতীয়টিতে প্রায়ই বেশি বাগ পাওয়া যায়।'] },
            mistakes: [['Testing only the happy path from left to right.', 'শুধু বাঁ থেকে ডানে ঠিক পথটি দেখা।'], ['Hiding the button and thinking the move is forbidden. The API may still allow it.', 'বোতাম লুকিয়ে দিলেই কাজটি বন্ধ হয়ে গেল ভাবা। API দিয়ে হয়তো তখনো করা যায়।']],
            task: ['Draw the states of a library book. Write five moves that must be refused and try them.', 'লাইব্রেরির একটি বই কোন কোন অবস্থায় থাকতে পারে, আঁকুন। হওয়া উচিত নয় এমন পাঁচটি বদল লিখুন, তারপর সেগুলো করার চেষ্টা করুন।'], link: 'umn',
            quiz: [{ q: ['Which is a test of a forbidden move?', 'কোনটি নিষিদ্ধ বদলের টেস্ট?'], right: ['Pay for a cancelled order', 'বাতিল অর্ডারে pay করা'], wrong: [['Pay for a new order', 'নতুন অর্ডারে pay করা'], ['Send a paid order', 'Paid order পাঠানো']], why: ['There is no arrow for it.', 'এর কোনো তীর নেই।'] },
                { q: ['Two tabs show the same order. Tab 1 cancels, tab 2 pays. What do you test?', 'দুই tab-এ একই অর্ডার খোলা। একটিতে cancel, অন্যটিতে pay চাপা হলো। এখানে কী পরীক্ষা করা হচ্ছে?'], right: ['A state change', 'অবস্থার বদল'], wrong: [['The colours', 'রং'], ['A boundary value', 'সীমার মান']], why: ['The second tab does not know the new state.', 'দ্বিতীয় tab নতুন অবস্থা জানে না।'] }] },
        { id: 'coverage', title: ['Coverage: a torch, not a prize', 'কভারেজ: টর্চ, পুরস্কার নয়'], min: 20,
            idea: [['Coverage tells which code ran during the tests. Statement coverage counts lines, branch coverage counts both ways of every if. Branch is stronger: one test can run every line and still never take the else.', 'কভারেজ জানায়, test চলার সময় কোন কোন কোড চলেছে। Statement coverage লাইন গোনে, আর branch coverage দেখে প্রতিটি if-এর দুই দিকেই যাওয়া হয়েছে কি না। Branch বেশি শক্ত, কারণ একটি test সব লাইন চালিয়েও else-এর দিকে একবারও না যেতে পারে।'],
                ['Low coverage shows dark places. High coverage does not show that the results were checked: a test without an assertion also covers. So use it to find what you forgot, and never as a target that people can trick.', 'কভারেজ কম হলে বোঝা যায় কোথায় অন্ধকার রয়ে গেছে। কিন্তু বেশি হলেই যে ফল মিলিয়ে দেখা হয়েছে, তা নয়। যে test কিছুই যাচাই করে না, সেটিও কভারেজ বাড়ায়। তাই কী বাদ পড়েছে তা খুঁজতে এটি ব্যবহার করুন। একে লক্ষ্য বানাবেন না, কারণ সংখ্যাটি ফাঁকি দিয়েও বাড়ানো যায়।']],
            example: { code: `function fare(price, student) {
    let total = price;
    if (student) total = total * 0.75;
    return total;
}

fare(700, true)     statements 100 %, branches 50 %
fare(700, false)    now branches 100 %

100 %, but would -5 as a price be a problem? Coverage cannot say.`, note: ['Missing code cannot be covered. Only thinking finds it.', 'যে কোড লেখাই হয়নি, কভারেজ তার কথা বলতে পারে না। সেটি খুঁজে পেতে নিজেকেই ভাবতে হয়।'] },
            mistakes: [['"We need 90 percent" and tests that check nothing.', '“৯০ শতাংশ চাই” শুনে এমন test লেখা, যা কিছুই মিলিয়ে দেখে না।'], ['Ignoring the uncovered error handling.', 'এরর সামলানোর কোডে কভারেজ নেই দেখেও সেটি এড়িয়ে যাওয়া।']],
            task: ['Run a coverage report on a small project. Choose the most dangerous uncovered line and write its test.', 'ছোট একটি প্রজেক্টে কভারেজ রিপোর্ট চালান। যে লাইনগুলো চলেনি, তার মধ্যে সবচেয়ে বিপজ্জনকটির জন্য একটি test লিখুন।'], link: 'ctfl',
            quiz: [{ q: ['One if without else. One test goes inside. Branch coverage?', 'একটি if আছে, else নেই। একটি test ভেতরে ঢোকে। Branch coverage কত?'], right: '50 %', wrong: ['100 %', '0 %'], why: ['The other way was never taken.', 'অন্য পথে যাওয়াই হয়নি।'] },
                { q: ['100 percent coverage means', '১০০ শতাংশ কভারেজ মানে'], right: ['all code ran at least once', 'সব কোড অন্তত একবার চলেছে'], wrong: [['no bugs', 'বাগ নেই'], ['all results are checked', 'সব ফল মেলানো হয়েছে']], why: ['Running is not checking.', 'চলা আর মেলানো এক নয়।'] }] }
    ],
    explore: [
        { id: 'exploratory-session', title: ['A session with a mission', 'লক্ষ্য নিয়ে খোঁজা'], min: 25,
            idea: [['Exploratory testing is not clicking around. You learn, design and test at the same time, with a mission and a time box: "Explore the coupon box with strange codes to find wrong prices, 45 minutes".', 'Exploratory testing মানে এদিক-ওদিক ক্লিক করা নয়। এখানে আপনি একই সঙ্গে শেখেন, ভাবেন আর পরীক্ষা করেন, তবে একটি লক্ষ্য আর নির্দিষ্ট সময় নিয়ে। যেমন: “কুপনের ঘরে অদ্ভুত সব কোড দিয়ে ভুল দাম খুঁজব, ৪৫ মিনিট।”'],
                ['Take short notes while you go: what you tried, what surprised you, what you did not reach. Each answer gives you the next question. Afterwards tell the team in five minutes. What you found important becomes a fixed test.', 'চলতে চলতে ছোট ছোট নোট রাখুন: কী চেষ্টা করলেন, কোথায় অবাক হলেন, কোথায় যাওয়া হয়নি। একটি উত্তর থেকেই পরের প্রশ্ন আসে। শেষে পাঁচ মিনিটে দলকে বলুন কী পেলেন। যেটি জরুরি মনে হলো, সেটি নিয়মিত test হয়ে যাবে।']],
            example: { code: `Mission   Explore coupons to find wrong prices     45 min
10:00  SAVE100 on 700 taka         600, fine
10:04  same code twice             500 !  -> bug 1
10:11  " save100 " with spaces     refused, no reason shown  ?
10:20  code on a 60 taka item      -40 taka !!  -> bug 2
10:31  remove item after coupon    discount stays  -> bug 3
Not reached   expired codes, mobile`, note: ['Bug 1 gave the idea for bug 3: what else is not counted again?', 'প্রথম বাগটি থেকেই তৃতীয়টির ভাবনা এল: আর কোন হিসাব নতুন করে করা হয় না?'] },
            mistakes: [['No notes, so nobody can repeat the find.', 'নোট না রাখা। তখন একই জিনিস আবার করে দেখানো যায় না।'], ['A mission such as "test everything".', '“সব পরীক্ষা করব”-র মতো লক্ষ্য নেওয়া।']],
            task: ['Do a 30 minute session on a practice shop. Write the mission first, and three new questions at the end.', 'অনুশীলনের কোনো দোকানে ৩০ মিনিট পরীক্ষা করুন। শুরুতে লক্ষ্যটি লিখুন, আর শেষে তিনটি নতুন প্রশ্ন।'], link: 'testpages',
            quiz: [{ q: ['Which is a good mission?', 'কোন লক্ষ্যটি ভালো?'], right: ['Explore refunds with two tabs to find double payments', 'দুটি tab দিয়ে দেখব, একই টাকা দুবার ফেরত নেওয়া যায় কি না'], wrong: [['Test the app', 'অ্যাপ পরীক্ষা করব'], ['Click for an hour', 'এক ঘণ্টা ক্লিক করব']], why: ['It names a place, a way and a risk.', 'এতে কোথায় দেখবেন, কীভাবে দেখবেন আর ঝুঁকি কী, তিনটিই বলা আছে।'] },
                { q: ['What do you do with an important find?', 'জরুরি কিছু পেলে কী করবেন?'], right: ['Report it and make a fixed test', 'জানাব, স্থায়ী টেস্ট বানাব'], wrong: [['Only remember it', 'শুধু মনে রাখব'], ['Test it every hour by hand', 'প্রতি ঘণ্টায় হাতে দেখব']], why: ['It must not come back unseen.', 'এটি যেন চুপচাপ ফিরে না আসে।'] }] },
        { id: 'useful-attacks', title: ['Useful attacks on a form', 'ফর্মকে কাজের আক্রমণ'], min: 20,
            idea: [['Some inputs break many programs. Nothing, only spaces, very long text, Bangla and emoji, a name with an apostrophe, a negative or huge number, 29 February, 0, a file of the wrong type. Keep your own list and use it everywhere.', 'কিছু ইনপুটে অনেক প্রোগ্রামই ভেঙে পড়ে। যেমন কিছুই না দেওয়া, শুধু space, খুব লম্বা লেখা, বাংলা আর emoji, apostrophe আছে এমন নাম, ঋণাত্মক বা বিশাল সংখ্যা, ২৯ ফেব্রুয়ারি, ০, আর ভুল ধরনের ফাইল। নিজের একটি তালিকা বানান, আর সবখানে সেটি ব্যবহার করুন।'],
                ['Then attack the time: a double click on Pay, the network off in the middle, two people taking the last seat, the clock changed. Only on systems you may test. On a live site, a strange order gives a real person real work.', 'এরপর সময় নিয়ে পরীক্ষা করুন: Pay বোতামে দুবার ক্লিক, মাঝপথে ইন্টারনেট বন্ধ, একই সঙ্গে দুজনের শেষ সিট নেওয়া, ঘড়ির সময় বদলে দেওয়া। তবে শুধু সেখানেই, যেখানে পরীক্ষা করার অনুমতি আছে। চালু সাইটে অদ্ভুত একটি অর্ডার দিলে সত্যিকারের একজন মানুষের ঝামেলা বাড়ে।']],
            example: { code: `My list
  (empty)      "   "       O'Neil       মোঃ রহিম
  a x 5000     -1          0            99999999999
  1,5          1e5         ০১৭         😀
  29/02/2027   31/04/2027
  photo.jpg.exe    a file with 0 bytes
  double click    back button    flight mode`, note: ['2027 has no 29 February. A good form says so in kind words.', '২০২৭ সালে ২৯ ফেব্রুয়ারি নেই। ভালো ফর্ম সেটি ভদ্রভাবে জানিয়ে দেয়।'] },
            mistakes: [['Trying these on a live shop without permission.', 'অনুমতি না নিয়ে চালু কোনো দোকানে এগুলো চেষ্টা করা।'], ['Stopping at the first error message without reading it.', 'প্রথম এরর মেসেজটি দেখেই না পড়ে থেমে যাওয়া।']],
            task: ['Use the list on one form of your own project. Note for each: accepted, refused with a clear message, or broken.', 'নিজের প্রজেক্টের একটি ফর্মে তালিকাটি চালান। প্রতিটির পাশে লিখুন ফর্ম কী করল: মেনে নিল, পরিষ্কার মেসেজ দিয়ে ফিরিয়ে দিল, নাকি ভেঙে পড়ল।'], link: 'testpages',
            quiz: [{ q: ['Why try the name O\'Neil?', 'O\'Neil নামটি দিয়ে দেখেন কেন?'], right: ['The apostrophe can break bad code', 'Apostrophe খারাপ কোড ভাঙতে পারে'], wrong: [['It is long', 'এটি লম্বা'], ['It is a common name here', 'এখানে খুব চেনা নাম']], why: ['It is also a normal name, so it must work.', 'এটি সাধারণ নামও, তাই চলতেই হবে।'] },
                { q: ['Where may you do these attacks?', 'এগুলো কোথায় করা যায়?'], right: ['Where I have permission', 'যেখানে অনুমতি আছে'], wrong: [['On any site', 'যেকোনো সাইটে'], ['On my bank\'s site', 'আমার ব্যাংকের সাইটে']], why: ['Practice sites are made for this.', 'অনুশীলনের সাইট এ জন্যই আছে।'] }] },
        { id: 'severity-and-priority', title: ['Severity and priority', 'Severity আর priority'], min: 15,
            idea: [['Severity says how bad the damage is. Priority says how soon we repair it. The tester can judge the first, the product owner usually decides the second. They are often equal, but not always.', 'Severity বলে ক্ষতি কতটা বড়, আর priority বলে কত তাড়াতাড়ি সারাতে হবে। প্রথমটি টেস্টার নিজেই বিচার করতে পারেন, দ্বিতীয়টি সাধারণত ঠিক করেন product owner। দুটি প্রায়ই একই রকম হয়, তবে সব সময় নয়।'],
                ['A wrong company name on the first page: small damage, repair today. A crash in a report that one person opens once a year: big damage, can wait a little. Give reasons with numbers: how many people, how much money, is there a way around?', 'প্রথম পাতায় কোম্পানির নাম ভুল? ক্ষতি ছোট, কিন্তু আজই সারাতে হবে। বছরে একবার একজন খোলেন এমন রিপোর্ট crash করে? ক্ষতি বড়, কিন্তু একটু পরে সারালেও চলে। কারণ দেখান সংখ্যা দিয়ে: কতজনের সমস্যা, কত টাকার ব্যাপার, আর অন্য কোনোভাবে কাজ চালানো যায় কি না।']],
            example: { code: `Bug                                   Severity  Priority
Payment is taken twice                high      high
Logo spelled wrong on the first page  low       high
Yearly report crashes, export works   high      low
Icon 1 pixel too low in settings      low       low`, note: ['The two in the middle are the ones that interviews ask about.', 'ইন্টারভিউতে সাধারণত মাঝের দুটি নিয়েই প্রশ্ন করা হয়।'] },
            mistakes: [['Everything is "critical". Then nobody believes it any more.', 'সবকিছুতে “critical” লেখা। কিছুদিন পরে আর কেউ বিশ্বাস করেন না।'], ['Lowering severity because the repair is difficult.', 'সারানো কঠিন বলে severity কমানো।']],
            task: ['Give severity and priority to ten bugs you know, with one sentence of reason each.', 'আপনার জানা দশটি বাগের severity আর priority ঠিক করুন। প্রতিটির কারণ এক বাক্যে লিখুন।'], link: 'exama',
            quiz: [{ q: ['The festival banner shows the wrong date, today is the festival.', 'উৎসবের banner-এ তারিখ ভুল, আর উৎসব আজই। এটি কেমন বাগ?'], right: ['Low severity, high priority', 'Severity কম, priority বেশি'], wrong: [['High severity, low priority', 'Severity বেশি, priority কম'], ['Both low', 'দুটিই কম']], why: ['Nothing is broken, but tomorrow it is too late.', 'কিছু ভেঙে পড়েনি, কিন্তু কাল সারালে আর কোনো লাভ নেই।'] },
                { q: ['Who usually decides the priority?', 'Priority সাধারণত কে ঠিক করেন?'], right: ['The product owner', 'Product owner'], wrong: [['The person who shouts most', 'যিনি বেশি চেঁচান'], ['Nobody', 'কেউ না']], why: ['They weigh it against the other work.', 'তিনি অন্য কাজের সঙ্গে মিলিয়ে দেখেন।'] }] },
        { id: 'test-for-everyone', title: ['Does it work for everyone?', 'সবার জন্য কি চলে?'], min: 20,
            idea: [['Put the mouse away. Can you reach and use everything with Tab, Enter and Escape, and do you see where you are? Then enlarge the page to 200 percent, look at the contrast, and listen with a screen reader such as NVDA, which is free.', 'মাউস সরিয়ে রাখুন। শুধু Tab, Enter আর Escape দিয়ে কি সব জায়গায় যাওয়া আর সব কাজ করা যায়? এখন কোথায় আছেন, তা কি চোখে দেখা যায়? এরপর পেজটি ২০০ শতাংশ বড় করুন, লেখার রং ঠিকমতো ফোটে কি না দেখুন, আর একটি screen reader দিয়ে শুনুন, যেমন NVDA, এটি ফ্রি।'],
                ['Tools find only a part of the problems: a missing label, weak contrast. They cannot say whether a label makes sense. Also think of a cheap phone, bright sun, one hand, slow internet and the Bangla version with longer words.', 'টুল দিয়ে সমস্যার একটি অংশই ধরা পড়ে, যেমন label নেই বা রং ফিকে। কিন্তু label-টির কোনো মানে হয় কি না, টুল তা বলতে পারে না। আরও ভাবুন সস্তা ফোন, কড়া রোদ, এক হাতে ব্যবহার, ধীর ইন্টারনেট, আর লম্বা লম্বা শব্দের বাংলা ভার্সনের কথা।']],
            example: { code: `10 minute check
[ ] Tab through the page: order makes sense, focus is visible
[ ] no trap: Escape closes the dialog
[ ] every field says its name
[ ] error is text, not only red
[ ] 200 % zoom: nothing is cut off
[ ] text contrast 4.5 to 1 or more
[ ] screen reader: buttons say what they do`, note: ['Report these as normal bugs, with steps and severity.', 'এগুলোও অন্য বাগের মতোই লিখুন, ধাপ আর severity-সহ।'] },
            mistakes: [['Running a tool, getting 100 and stopping.', 'টুলে ১০০ পেয়ে থেমে যাওয়া।'], ['Leaving it for the end of the project.', 'প্রজেক্টের শেষের জন্য ফেলে রাখা।']],
            task: ['Do the ten minute check on a site you like. Write the two worst problems as bug reports.', 'পছন্দের একটি সাইটে দশ মিনিট ধরে এই পরীক্ষাগুলো করুন। সবচেয়ে খারাপ দুটি সমস্যা বাগ রিপোর্টের মতো করে লিখুন।'], link: 'testpages',
            quiz: [{ q: ['What can an automatic tool not judge?', 'স্বয়ংক্রিয় টুল এর মধ্যে কোনটি বিচার করতে পারে না?'], right: ['Whether a label makes sense', 'Label-এর মানে হয় কি না'], wrong: [['Whether a label exists', 'Label আছে কি না'], ['The contrast number', 'Contrast-এর সংখ্যা']], why: ['Meaning needs a person.', 'মানে বুঝতে মানুষ লাগে।'] },
                { q: ['First step of the check?', 'পরীক্ষার প্রথম কাজ?'], right: ['Use the page with only the keyboard', 'শুধু কিবোর্ড দিয়ে চালানো'], wrong: [['Change the colours', 'রং বদলানো'], ['Read the code', 'কোড পড়া']], why: ['It finds many problems in two minutes.', 'দুই মিনিটেই অনেক সমস্যা ধরা পড়ে।'] }] }
    ],
    'api-testing': [
        { id: 'api-contract', title: ['The contract of an API', 'API-এর চুক্তি'], min: 25,
            idea: [['Behind the screen, programs talk in requests and answers. The contract says: this method, this address, these fields, this answer. Testing here is fast, and it finds bugs that the screen hides.', 'স্ক্রিনের আড়ালে প্রোগ্রামগুলো একে অন্যকে রিকোয়েস্ট পাঠায় আর উত্তর দেয়। কী পাঠাতে হবে আর কী ফেরত আসবে, তা লেখা থাকে একটি চুক্তিতে: এই method, এই ঠিকানা, এই ঘরগুলো, এই উত্তর। এখানে পরীক্ষা দ্রুত হয়, আর এমন বাগও ধরা পড়ে, যা স্ক্রিনে দেখা যায় না।'],
                ['Check more than the code 200. Is the type right, number or text? Are all promised fields there? Is there something that should not be there, such as a password hash? Does the answer agree with what the database holds?', 'শুধু 200 এসেছে কি না দেখলেই হবে না। ধরনটা কি ঠিক, সংখ্যা নাকি লেখা? যেসব ঘর থাকার কথা, সব কি আছে? থাকার কথা নয় এমন কিছু কি আছে, যেমন পাসওয়ার্ডের hash? আর ডেটাবেসে যা আছে, উত্তর কি তার সঙ্গে মেলে?']],
            example: { code: `GET /bookings/42      ->  200
{ "id": 42, "to": "Sylhet", "fare": "700", "seats": 1,
  "customer": { "name": "Rina", "passwordHash": "$2b$10$..." } }

Contract: fare is a number, customer has only a name
-> bug 1: fare is text
-> bug 2: the password hash is sent out (severe)`, note: ['The page looks perfect. Only the answer shows both bugs.', 'পেজ দেখতে একদম ঠিক। বাগ দুটি চোখে পড়ে শুধু উত্তরটি পড়লে।'] },
            mistakes: [['Checking only the status code.', 'শুধু status code দেখা।'], ['Testing against what the API does instead of what it promises.', 'কী হওয়ার কথা ছিল তা না দেখে, API যা করছে সেটিকেই ঠিক ধরে নেওয়া।']],
            task: ['Open the Network tab on a practice site and read three answers. Is there a field that the page does not need?', 'অনুশীলনের একটি সাইটে Network tab খুলে তিনটি উত্তর পড়ুন। এমন কোনো ঘর কি আছে, যা পেজটির লাগে না?'], link: 'booker',
            quiz: [{ q: ['Status 200, but the list is empty and should have 3 items. Is it a pass?', 'Status 200, কিন্তু তিনটি জিনিস থাকার কথা, এসেছে খালি তালিকা। টেস্ট কি পাস?'], right: ['No', 'না'], wrong: [['Yes', 'হ্যাঁ'], ['Only on Sundays', 'শুধু রবিবার']], why: ['The code is right, the content is not.', 'কোড ঠিক, ভেতরের জিনিস ঠিক নয়।'] },
                { q: ['What is most serious in an answer?', 'উত্তরে কোনটি সবচেয়ে গুরুতর?'], right: ['A password hash', 'Password hash'], wrong: [['A long name', 'লম্বা নাম'], ['An extra space', 'বাড়তি space']], why: ['It helps an attacker.', 'এটি আক্রমণকারীর কাজে লাগে।'] }] },
        { id: 'status-codes-qa', title: ['Status codes tell a story', 'Status code কী বলে'], min: 15,
            idea: [['2xx worked. 4xx: the request is wrong. 5xx: the server is wrong. A tester loves this difference. Send nonsense and expect 400 or 422. If you get 500, the server fell over your input, and that is always a bug.', '2xx মানে কাজ হয়েছে। 4xx মানে রিকোয়েস্টে ভুল। 5xx মানে সার্ভারের ভুল। টেস্টারের কাছে এই তফাত খুব দামি। আবোলতাবোল কিছু পাঠিয়ে 400 বা 422 আশা করুন। যদি 500 আসে, তাহলে আপনার ইনপুটে সার্ভার হোঁচট খেয়েছে, আর সেটি সব সময়ই একটি বাগ।'],
                ['Two that people mix up: 401 means "I do not know who you are", 403 means "I know you, but no". And be careful with a 200 that has an error text inside: programs believe that everything went well.', 'দুটি কোড মানুষ গুলিয়ে ফেলেন। 401 মানে “আপনি কে, আমি জানি না”, আর 403 মানে “আপনাকে চিনি, কিন্তু অনুমতি নেই”। আরেকটি ব্যাপারে সাবধান: উত্তরের কোড 200, অথচ ভেতরে এররের কথা লেখা। প্রোগ্রাম তখন ভাবে সব ঠিকঠাক হয়েছে।']],
            example: { code: `Send                                  Expect
POST valid booking                    201
POST without a date                   400 (or 422)
GET without login                     401
GET someone else's booking            403 or 404
GET /bookings/999999                  404
POST for a seat just taken            409
100 calls in a second                 429
anything                              never 500`, note: ['404 for a foreign booking is fine too: it does not even say that it exists.', 'অন্যের booking দেখতে চাইলে 404 দেওয়াও ঠিক আছে। তাতে booking-টি যে আছে, সেটুকুও জানা যায় না।'] },
            mistakes: [['Accepting 500 because "the input was wrong anyway".', '“ইনপুট তো ভুলই ছিল” ভেবে 500 মেনে নেওয়া।'], ['Not checking which code the team has agreed on.', 'দল কোন কোড ঠিক করেছে, তা না দেখা।']],
            task: ['For one endpoint try to get five different codes on purpose. Write down how you got each.', 'একটি endpoint থেকে ইচ্ছা করে পাঁচ রকম কোড বের করে আনুন। কোনটি কীভাবে পেলেন, লিখুন।'], link: 'utest',
            quiz: [{ q: ['You send text instead of a number and get 500.', 'সংখ্যার বদলে লেখা পাঠালেন, এল 500।'], right: ['It is a bug', 'এটি বাগ'], wrong: [['It is correct', 'এটি ঠিক'], ['Your internet is slow', 'ইন্টারনেট ধীর']], why: ['The server should answer 400.', 'সার্ভারের 400 দেওয়া উচিত।'] },
                { q: ['Logged in as a student, you open the admin list. Expected?', 'একজন student লগইন করে অ্যাডমিনদের তালিকা খুলতে চাইলেন। কোন কোড আসা উচিত?'], right: '403', wrong: ['200', '500'], why: ['You are known, but not allowed.', 'চেনা, কিন্তু অনুমতি নেই।'] }] },
        { id: 'negative-api-tests', title: ['Negative tests: what must not work', 'Negative test: যা চলা উচিত নয়'], min: 25,
            idea: [['For every "it works" write three "it is refused". Leave a field out. Send the wrong type. Send too much. Send no token, an old token, the token of another person. The last one finds the most dangerous API bug: seeing the data of others.', 'প্রতিটি “কাজ হলো” পরীক্ষার বিপরীতে তিনটি “ফিরিয়ে দিল” পরীক্ষা লিখুন। একটি ঘর বাদ দিন। ভুল ধরনের মান পাঠান। বেশি পাঠান। Token ছাড়া, পুরোনো token দিয়ে, আর অন্য একজনের token দিয়ে পাঠান। শেষেরটি API-র সবচেয়ে বিপজ্জনক বাগটি ধরে: অন্যের তথ্য দেখে ফেলা।'],
                ['After a refusal look again: did something change anyway? An API can answer 400 and still save half of it. And read the message: it should say which field is wrong, without showing SQL or file names.', 'ফিরিয়ে দেওয়ার পরে আবার দেখুন, তবু কি কিছু বদলেছে? API 400 পাঠিয়েও অর্ধেক তথ্য সেভ করে ফেলতে পারে। মেসেজটিও পড়ুন। কোন ঘরটি ভুল তা বলা থাকবে, কিন্তু SQL বা ফাইলের নাম দেখা যাবে না।']],
            example: { code: `pm.test("Rina cannot read Karim's booking", () => {
    // request: GET /bookings/{{karimBooking}} with Rina's token
    pm.expect(pm.response.code).to.be.oneOf([403, 404]);
    pm.expect(pm.response.text()).to.not.include("Karim");
});`, note: ['Two test users are all you need for this check. Do it for every address with an id.', 'এর জন্য দুজন টেস্ট ইউজারই যথেষ্ট। ঠিকানায় id আছে, এমন সব জায়গায় এটি করে দেখুন।'] },
            mistakes: [['Testing only with an admin account. It may do everything.', 'শুধু অ্যাডমিন অ্যাকাউন্ট দিয়ে পরীক্ষা করা। তার তো সব অনুমতিই আছে।'], ['Not looking whether the refused request changed something.', 'রিকোয়েস্ট ফিরিয়ে দেওয়ার পরেও কিছু বদলে গেছে কি না, তা না দেখা।']],
            task: ['Choose one POST and write ten negative tests. How many give a clear message?', 'একটি POST বেছে নিয়ে দশটি negative test লিখুন। কয়টিতে পরিষ্কার মেসেজ আসে?'], link: 'dojo',
            quiz: [{ q: ['How do you test that people see only their own data?', 'মানুষ শুধু নিজের তথ্যই দেখতে পান কি না, কীভাবে পরীক্ষা করবেন?'], right: ['With the token of a second user', 'দ্বিতীয় ইউজারের টোকেন দিয়ে'], wrong: [['As admin', 'অ্যাডমিন হয়ে'], ['By looking at the page', 'পেজ দেখে']], why: ['Only then the server must say no.', 'তবেই সার্ভারকে “না” বলতে হয়।'] },
                { q: ['The answer was 400. What else do you check?', 'উত্তর 400। আর কী দেখবেন?'], right: ['That nothing was saved', 'কিছু সেভ হয়নি তো'], wrong: [['The colour of the button', 'বোতামের রং'], ['Nothing', 'কিছু না']], why: ['Half saved data is worse than an error.', 'সোজাসুজি এররের চেয়েও খারাপ হলো অর্ধেক সেভ হয়ে থাকা ডেটা।'] }] },
        { id: 'api-state-data', title: ['State, order and test data', 'অবস্থা, ক্রম আর টেস্ট ডেটা'], min: 20,
            idea: [['A good API test makes its own data, uses it and cleans up. Then it can run alone, in any order, and twice. A test that needs "booking 42" dies on the day somebody deletes booking 42.', 'ভালো API test নিজের ডেটা নিজে বানায়, ব্যবহার করে, শেষে মুছে দেয়। তাহলে সেটি একা চলে, যেকোনো ক্রমে চলে, আবার পরপর দুবারও চলে। যে test-এর “42 নম্বর booking” লাগে, কেউ ওই booking মুছে দিলে সেদিনই সেটি ভেঙে যায়।'],
                ['Test the whole life: create, read, change, read again, delete, read and expect 404. Send the same request twice: does it make two bookings? For test data use made-up people. Real customer data does not belong in a test system.', 'পুরো জীবনটা পরীক্ষা করুন: বানানো, পড়া, বদলানো, আবার পড়া, মোছা, তারপর পড়তে গিয়ে 404 পাওয়া। একই রিকোয়েস্ট দুবার পাঠান, দুটি booking হয়ে যায় কি না দেখুন। আর ডেটায় ব্যবহার করুন বানানো মানুষ। আসল গ্রাহকের তথ্য টেস্টের জায়গায় থাকা উচিত নয়।']],
            example: { code: `POST   /bookings  { name: "Test 8f3a" }     201, keep the id
GET    /bookings/{id}                       200, name is the same
PATCH  /bookings/{id}  { seats: 2 }         200
GET    /bookings/{id}                       seats is 2, name unchanged
DELETE /bookings/{id}                       204
GET    /bookings/{id}                       404`, note: ['"Name unchanged" is easy to forget, and it finds real bugs.', '“নামটা বদলায়নি”, এটুকু মিলিয়ে দেখার কথা সহজেই ভুলে যাওয়া যায়, অথচ এতে আসল বাগ ধরা পড়ে।'] },
            mistakes: [['Tests that must run in one fixed order.', 'বাঁধা ক্রমেই চালাতে হয় এমন টেস্ট।'], ['Copying the live database with real phone numbers.', 'আসল ফোন নম্বরসহ চালু ডেটাবেস কপি করা।']],
            task: ['Write the six requests above as one collection. Run it three times in a row without repairs.', 'ওপরের ছয়টি রিকোয়েস্ট একটি collection-এ লিখুন। কিছু না বদলে পরপর তিনবার চালান।'], link: 'postman',
            quiz: [{ q: ['Test B fails when test A did not run. The problem?', 'Test A না চললে B fail করে। সমস্যা কী?'], right: ['B depends on the data of A', 'B নির্ভর করে A-র ডেটার ওপর'], wrong: [['B is too short', 'B খুব ছোট'], ['A is wrong', 'A ভুল']], why: ['Each test should make what it needs.', 'প্রতিটি test তার দরকারি ডেটা নিজেই বানাবে।'] },
                { q: ['After DELETE, what should GET give?', 'DELETE-এর পরে GET কী দেবে?'], right: '404', wrong: ['200', '500'], why: ['The booking no longer exists.', 'Booking-টি আর নেই।'] }] }
    ],
    'ui-automation': [
        { id: 'first-ui-test', title: ['The first automatic browser test', 'ব্রাউজারের প্রথম স্বয়ংক্রিয় টেস্ট'], min: 30,
            idea: [['A tool such as Playwright, Cypress or Selenium opens a browser, does what a person does and checks the result. Three parts: go somewhere, do something, expect something. Without the last part it is only a film.', 'Playwright, Cypress বা Selenium-এর মতো টুল একটি ব্রাউজার খোলে, মানুষ যা করেন তা-ই করে, আর ফল মিলিয়ে দেখে। প্রতিটি test-এ তিনটি অংশ থাকে: কোথাও যাওয়া, কিছু করা, আর কিছু আশা করা। শেষেরটি না থাকলে সেটি test নয়, শুধু একটি ভিডিও।'],
                ['The question in an interview is not "which tool" but "what do you automate?". Good: paths that are important, stable and repeated. Bad: a page that changes every week or a check of beauty. Do it by hand first, then you know what matters.', 'ইন্টারভিউতে আসল প্রশ্ন “কোন টুল” নয়, বরং “কোন কাজগুলো অটোমেট করবেন?” ভালো বাছাই হলো যে পথ জরুরি, সহজে বদলায় না আর বারবার পরীক্ষা করতে হয়। খারাপ বাছাই হলো প্রতি সপ্তাহে বদলানো পেজ, বা দেখতে সুন্দর কি না। আগে নিজের হাতে একবার করুন, তাহলেই বুঝবেন কোনটি জরুরি।']],
            example: { code: `import { test, expect } from '@playwright/test';

test('a visitor can book a seat', async ({ page }) => {
    await page.goto('https://shop.example/trips');
    await page.getByLabel('To').fill('Sylhet');
    await page.getByRole('button', { name: 'Search' }).click();
    await page.getByRole('button', { name: 'Book' }).first().click();
    await expect(page.getByText('Your seat is booked')).toBeVisible();
});`, note: ['It reads almost like the steps of a bug report.', 'পড়তে প্রায় বাগ রিপোর্টের ধাপের মতো।'] },
            mistakes: [['A test without expect.', 'expect ছাড়া টেস্ট।'], ['Beginning with 200 old manual tests. Begin with five.', 'শুরুতেই হাতে করা ২০০টি পুরোনো পরীক্ষা অটোমেট করতে যাওয়া। পাঁচটি দিয়ে শুরু করুন।']],
            task: ['Write a test for the login of a practice site: once with the right and once with the wrong password.', 'অনুশীলনের সাইটের লগইন নিয়ে দুটি test লিখুন, একটি ঠিক পাসওয়ার্ড দিয়ে, আরেকটি ভুল পাসওয়ার্ড দিয়ে।'], link: 'tau',
            quiz: [{ q: ['Which part makes it a test?', 'কোন অংশ একে টেস্ট বানায়?'], right: 'expect', wrong: ['goto', 'click'], why: ['It compares the result with what should be.', 'এটি যা হলো, তার সঙ্গে যা হওয়ার কথা ছিল মিলিয়ে দেখে।'] },
                { q: ['What do you automate first?', 'প্রথমে কী অটোমেট করবেন?'], right: ['An important path that is repeated at each release', 'প্রতি রিলিজে লাগে এমন জরুরি পথ'], wrong: [['A page that changes weekly', 'প্রতি সপ্তাহে বদলানো পেজ'], ['Whether it is beautiful', 'দেখতে সুন্দর কি না']], why: ['There you win back the time soonest.', 'সেখানেই সময়টা সবচেয়ে আগে উঠে আসে।'] }] },
        { id: 'strong-locator', title: ['Locators that survive', 'যে locator টিকে থাকে'], min: 20,
            idea: [['A locator tells the test which element to use. Search like a person: the button named "Book", the field labelled "Email". That stays when the design changes, and it fails when the page becomes unusable for a screen reader, which is good.', 'Locator বলে দেয় test কোন জিনিসটি ব্যবহার করবে। মানুষ যেভাবে খোঁজেন সেভাবেই খুঁজুন: “Book” লেখা বোতাম, “Email” লেখা ঘর। নকশা বদলালেও এটি ঠিক থাকে। আর screen reader দিয়ে পেজটি ব্যবহার করা না গেলে test ব্যর্থ হয়, যা আসলে ভালোই।'],
                ['If there is no good name, ask for a data-testid. Weak are long paths through the HTML and class names made by a tool. If there are two hits, do not simply take the first, say which one: the Book button in the row "Sylhet".', 'মানানসই নাম না থাকলে ডেভেলপারকে একটি data-testid দিতে বলুন। HTML-এর ভেতর দিয়ে লম্বা পথ, বা টুলের বানানো class-এর নাম সহজেই ভেঙে যায়। একই রকম দুটি জিনিস পাওয়া গেলে চোখ বুজে প্রথমটি নেবেন না। বলে দিন কোনটি, যেমন “Sylhet” লেখা সারির Book বোতাম।']],
            example: { code: `Weak    page.locator('div > div:nth-child(3) > button.css-1x9ab2')
Better  page.getByTestId('book-sylhet')
Best    page.getByRole('listitem')
            .filter({ hasText: 'Sylhet' })
            .getByRole('button', { name: 'Book' })`, note: ['The last one says in words what a person would do.', 'মানুষ যা করত, শেষটিতে ঠিক তা-ই লেখা।'] },
            mistakes: [['Copying the XPath from the browser.', 'ব্রাউজার থেকে XPath কপি করে বসানো।'], ['Putting .first() everywhere until it is quiet.', 'এরর থামানোর জন্য সব জায়গায় .first() বসিয়ে দেওয়া।']],
            task: ['Write locators for six elements of a page. Then change a class and the order in the HTML. Which survive?', 'একটি পেজের ছয়টি জিনিসের জন্য locator লিখুন। তারপর HTML-এ class আর ক্রম বদলে দিন। কোনগুলো তবু কাজ করে?'], link: 'locators',
            quiz: [{ q: ['Which locator is strongest?', 'কোন locator সবচেয়ে শক্ত?'], right: "getByRole('button', { name: 'Pay' })", wrong: ["'div:nth-child(4) button'", "'.css-8fj2k'"], why: ['It does not depend on the design.', 'এটি ডিজাইনের ওপর নির্ভর করে না।'] },
                { q: ['There are three buttons "Delete". What do you do?', '“Delete” বোতাম তিনটি। কী করবেন?'], right: ['Search inside the right row', 'ঠিক সারির ভেতরে খুঁজব'], wrong: [['Take the first', 'প্রথমটি নেব'], ['Click all', 'সব ক্লিক করব']], why: ['The first may be another one tomorrow.', 'কাল প্রথমটি অন্য কিছু হতে পারে।'] }] },
        { id: 'waiting-right', title: ['Wait for a thing, not for a time', 'সময়ের নয়, জিনিসের অপেক্ষা'], min: 20,
            idea: [['A page needs a moment. sleep(3000) is always wrong: too short on a slow day, wasted on a fast one. Wait for what a person waits for: the text appears, the spinner is gone, the button can be pressed.', 'পেজ খুলতে একটু সময় লাগে। কিন্তু sleep(3000) সব সময়ই ভুল: যেদিন সব ধীর সেদিন কম পড়ে, যেদিন দ্রুত সেদিন সময় নষ্ট। মানুষ যার জন্য অপেক্ষা করেন, আপনিও তার জন্যই অপেক্ষা করুন: লেখাটি এসেছে, ঘুরতে থাকা চাকাটি চলে গেছে, বোতামটি চাপা যাচ্ছে।'],
                ['Modern tools do much of it: Playwright waits before a click until the button is visible and enabled, and expect tries again until it is true or the time is over. So write the expectation, and the waiting is already there.', 'আধুনিক টুল এর অনেকটাই নিজে করে। Playwright ক্লিক করার আগে বোতামটি দেখা যাওয়া আর চালু হওয়া পর্যন্ত অপেক্ষা করে। আর expect বারবার চেষ্টা করে, যতক্ষণ না কথাটি সত্যি হয় বা সময় শেষ হয়। তাই শুধু লিখুন কী আশা করছেন, অপেক্ষাটা তার ভেতরেই আছে।']],
            example: { code: `// 200 tests x 3 seconds = 10 minutes of sleep
await page.waitForTimeout(3000);
expect(await page.locator('.price').textContent()).toBe('700');

// ready in 0.2 s? goes on after 0.2 s
await expect(page.getByTestId('price')).toHaveText('700');`, note: ['The first line reads once and compares. The last one keeps looking.', 'প্রথমটি একবার পড়েই মিলিয়ে ফেলে। শেষেরটি না মেলা পর্যন্ত দেখতেই থাকে।'] },
            mistakes: [['A longer sleep as a repair for a flaky test.', 'Flaky test ঠিক করতে sleep আরও লম্বা করে দেওয়া।'], ['Forgetting await in front of expect.', 'expect-এর আগে await লিখতে ভোলা।']],
            task: ['Take a page that loads slowly. Write the test with sleep and with a waiting expect. Run each 20 times and compare.', 'ধীরে আসে এমন একটি পেজ নিন। একটি test লিখুন sleep দিয়ে, আরেকটি অপেক্ষা করা expect দিয়ে। প্রতিটি ২০ বার চালিয়ে মিলিয়ে দেখুন।'], link: 'locators',
            quiz: [{ q: ['What is wrong with sleep(5000)?', 'sleep(5000)-এর সমস্যা কী?'], right: ['Too long or too short, never right', 'হয় বেশি, নয় কম'], wrong: [['It is forbidden', 'এটি নিষিদ্ধ'], ['It works only on Windows', 'শুধু Windows-এ চলে']], why: ['The page does not know your number.', 'পেজ আপনার সংখ্যা জানে না।'] },
                { q: ['What do you wait for after "Save"?', '“Save”-এর পরে কীসের অপেক্ষা করবেন?'], right: ['The message "Saved" is visible', '“Saved” বার্তা দেখা যাওয়া'], wrong: [['Three seconds', 'তিন সেকেন্ড'], ['The end of the day', 'দিন শেষ হওয়া']], why: ['This is what the person waits for too.', 'মানুষও এটির অপেক্ষাই করে।'] }] },
        { id: 'page-objects', title: ['Independent tests and page objects', 'স্বাধীন টেস্ট ও page object'], min: 25,
            idea: [['Each test starts fresh: own user, own data, own browser window. Then they can run at the same time, and one failure does not pull down ten others. Prepare through the API, not by clicking: it is faster and safer.', 'প্রতিটি test শুরু হবে একদম নতুন করে: নিজের ইউজার, নিজের ডেটা, নিজের ব্রাউজার window। তাহলে সবগুলো একসঙ্গে চালানো যায়, আর একটি ব্যর্থ হলে সঙ্গে আরও দশটি পড়ে যায় না। শুরুর ডেটা ক্লিক করে নয়, API দিয়ে বানান। সেটি দ্রুত, আর ঝামেলাও কম।'],
                ['When the login page changes, you want to repair one place, not forty tests. A page object is a class that knows the locators and steps of one page. The test says what, the page object knows how. Keep the expectations in the test.', 'লগইন পেজ বদলালে আপনি একটি জায়গায় ঠিক করতে চান, চল্লিশটি test-এ নয়। Page object হলো একটি class, যা একটি পেজের locator আর ধাপগুলো জানে। Test বলে কী করতে হবে, আর কীভাবে করতে হবে তা জানে page object। তবে ফল মেলানোর কাজটি test-এর ভেতরেই রাখুন।']],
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
            mistakes: [['One long test that checks the whole shop.', 'পুরো দোকান দেখে এমন একটি লম্বা টেস্ট।'], ['A page object for every tiny box before you need it.', 'দরকার পড়ার আগেই পেজের প্রতিটি ছোট অংশের জন্য page object বানিয়ে ফেলা।']],
            task: ['Take three of your tests that share steps. Move the steps into a page object and run the tests in another order.', 'একই রকম ধাপ আছে এমন তিনটি test নিন। ধাপগুলো একটি page object-এ সরান, তারপর test-গুলো অন্য ক্রমে চালিয়ে দেখুন।'], link: 'rwa',
            quiz: [{ q: ['Where does expect belong?', 'expect কোথায় থাকবে?'], right: ['In the test', 'টেস্টে'], wrong: [['In the browser', 'ব্রাউজারে'], ['Nowhere', 'কোথাও না']], why: ['The reader of the test sees what is checked.', 'টেস্ট পড়লেই বোঝা যায় কী দেখা হচ্ছে।'] },
                { q: ['What is won with a page object?', 'Page object-এ লাভ কী?'], right: ['A change is repaired in one place', 'বদল হলে এক জায়গায় ঠিক করা যায়'], wrong: [['The page is faster', 'পেজ দ্রুত হয়'], ['No tests are needed', 'টেস্ট লাগে না']], why: ['Forty tests use the same steps.', 'চল্লিশটি টেস্ট একই ধাপ ব্যবহার করে।'] }] },
        { id: 'flaky-tests', title: ['Flaky tests', 'Flaky test: কখনো সবুজ, কখনো লাল'], min: 20,
            idea: [['A flaky test is green, red, green without a change in the code. It is dangerous, because people learn to press "run again", also on the day when the bug is real. Usual reasons: waiting, shared data, order, time and date, outside services.', 'কোড না বদলালেও যে test একবার সবুজ, একবার লাল, আবার সবুজ হয়, তাকে বলে flaky। এটি বিপজ্জনক, কারণ মানুষ “আরেকবার চালাই” চাপতে অভ্যস্ত হয়ে যান, আর যেদিন সত্যিই বাগ থাকে সেদিনও তা-ই করেন। সাধারণ কারণগুলো হলো অপেক্ষা, ভাগ করা ডেটা, কোনটির পরে কোনটি চলছে, তারিখ-সময়, আর বাইরের সার্ভিস।'],
                ['Hunt it like a bug: run it 50 times, alone and with the others, and look at the trace of a failed run. Repair it or remove it from the gate for a short time, with a name and a date. Retries hide the problem, they do not solve it.', 'এটিকেও বাগের মতো করে খুঁজুন। ৫০ বার চালান, একা আর অন্যদের সঙ্গে, আর ব্যর্থ হওয়া একটি run-এর trace দেখুন। হয় ঠিক করুন, নয়তো অল্প দিনের জন্য সরিয়ে রাখুন, সঙ্গে লিখুন কে আর কবের মধ্যে ঠিক করবেন। বারবার নিজে থেকে চেষ্টা করার ব্যবস্থা সমস্যাটি ঢেকে রাখে, সমাধান করে না।']],
            example: { code: `npx playwright test cart.spec.js --repeat-each=50

48 passed, 2 failed
Alone: 50 of 50 pass
Together with order.spec.js: fails sometimes
-> both use the user "test@mail.example" and share one cart
Repair: each test makes its own user`, note: ['"Passes alone, fails together" almost always means shared data.', '“একা চালালে চলে, একসঙ্গে চালালে চলে না” মানে প্রায় সব সময়ই test-গুলো একই ডেটা ভাগ করছে।'] },
            mistakes: [['retries: 5 and forget it.', 'retries: 5 দিয়ে ভুলে যাওয়া।'], ['Deleting the test without asking whether the app is flaky.', 'গোলমালটা অ্যাপের ভেতরেই কি না তা না ভেবে test-টি মুছে ফেলা।']],
            task: ['Run your tests 30 times. Is one flaky? Find the reason and write it in two sentences.', 'আপনার test-গুলো ৩০ বার চালান। কোনোটি কি flaky? কারণ খুঁজে দুই বাক্যে লিখুন।'], link: 'cypress',
            quiz: [{ q: ['A test passes alone and fails with others. First suspicion?', 'একা চালালে পাস করে, অন্যদের সঙ্গে চালালে করে না। সবার আগে কী সন্দেহ করবেন?'], right: ['Shared data', 'ভাগ করা ডেটা'], wrong: [['The colour of the page', 'পেজের রং'], ['An old mouse', 'পুরোনো মাউস']], why: ['The tests disturb each other.', 'একটি টেস্ট আরেকটিকে বিরক্ত করে।'] },
                { q: ['Why are flaky tests dangerous?', 'Flaky test বিপজ্জনক কেন?'], right: ['People stop believing red', 'মানুষ লাল দেখেও আর বিশ্বাস করে না'], wrong: [['They delete data', 'ডেটা মোছে'], ['They cost money for each run', 'প্রতিবার টাকা লাগে']], why: ['Then a real bug passes too.', 'তখন আসল বাগও পার হয়ে যায়।'] }] }
    ],
    release: [
        { id: 'regression-risk', title: ['Regression and risk', 'Regression ও ঝুঁকি'], min: 20,
            idea: [['A regression is something that worked and now does not, because something else was changed. You cannot test all again each time. Look at two things: what does this change touch, and what would be terrible?', 'Regression মানে যা আগে চলত, অন্য কিছু বদলানোর কারণে এখন আর চলছে না। প্রতিবার তো সবকিছু পরীক্ষা করা যায় না। তাই দুটি প্রশ্ন করুন: এই বদলের প্রভাব কোথায় কোথায় পড়তে পারে, আর কোনটি ভাঙলে সর্বনাশ?'],
                ['Risk is how likely times how bad. Payment changed a lot and hurts a lot: test deeply. The "About us" page did not change and hurts nobody: a glance. Keep a small smoke test for every release: open, log in, main path, pay.', 'ঝুঁকি মানে হওয়ার সম্ভাবনা কত, গুণ হলে ক্ষতি কত। পেমেন্ট অনেক বদলেছে, আর ভাঙলে ক্ষতিও অনেক, তাই ভালো করে পরীক্ষা করুন। “আমাদের সম্পর্কে” পেজ বদলায়নি, ভাঙলেও ক্ষতি নেই, তাই একবার চোখ বোলালেই চলে। আর প্রতিটি release-এর জন্য ছোট একটি smoke test রাখুন: খোলা, লগইন, মূল কাজটি করা, টাকা দেওয়া।']],
            example: { code: `Change: new coupon rule in the price module
Time:   3 hours

Area        likely  bad  risk   plan
price         3      3    9     60 min, all rules and edges
payment       2      3    6     45 min, amounts, refund
e-mail        2      2    4     15 min, amount in the ticket mail
search        1      2    2     smoke test only
about us      1      1    1     nothing`, note: ['The table also shows what you leave out, so the team can say no.', 'কী বাদ দিচ্ছেন সেটিও টেবিলে লেখা থাকে, তাই দলের কেউ চাইলে আপত্তি করতে পারেন।'] },
            mistakes: [['Testing the changed page only and not the ones that use the same code.', 'শুধু বদলানো পেজটি দেখা, অথচ একই কোড আর যেসব পেজ ব্যবহার করে সেগুলো না দেখা।'], ['Repeating the same 300 tests without thinking.', 'না ভেবে প্রতিবার একই ৩০০টি test চালিয়ে যাওয়া।']],
            task: ['Make such a table for the last change in your project. You have one hour. What do you leave out?', 'আপনার প্রজেক্টে শেষ যা বদলেছেন, তার জন্য এমন একটি টেবিল বানান। হাতে আছে এক ঘণ্টা। কী বাদ দেবেন?'], link: 'ctfl',
            quiz: [{ q: ['What is a regression?', 'Regression কী?'], right: ['Something that worked before is broken now', 'আগে চলত, এখন ভাঙা'], wrong: [['A new feature', 'নতুন ফিচার'], ['A slow test', 'ধীর টেস্ট']], why: ['Another change caused it.', 'অন্য একটি বদলের কারণে হয়েছে।'] },
                { q: ['Likely 3, bad 2. Which risk?', 'সম্ভাবনা ৩, ক্ষতি ২। ঝুঁকি কত?'], right: '6', wrong: ['5', '1'], why: ['You multiply.', 'গুণ করতে হয়।'] }] },
        { id: 'what-to-automate', title: ['What to automate and what not', 'কী অটোমেট করবেন, কী নয়'], min: 20,
            idea: [['Automation costs twice: writing and keeping it alive. It pays when a check is repeated often and has a clear yes or no. Count: 20 minutes by hand, 40 releases a year, is 13 hours. If writing and care take 6 hours, do it.', 'অটোমেশনের খরচ দুবার: একবার লিখতে, আরেকবার ঠিকঠাক রাখতে। যে পরীক্ষা বারবার করতে হয় আর যার উত্তর পরিষ্কার হ্যাঁ বা না, সেখানেই এটি পোষায়। হিসাব করুন: হাতে করলে ২০ মিনিট, বছরে ৪০টি release, মানে প্রায় ১৩ ঘণ্টা। লেখা আর দেখাশোনায় যদি ৬ ঘণ্টা লাগে, তাহলে করে ফেলুন।'],
                ['People stay better at judging: is it confusing, is it ugly, is this what the customer meant? And push a check down when you can: ten fare rules are ten fast function tests plus one browser test, not ten browser tests.', 'তবে বিচার করার কাজে মানুষই ভালো: ব্যাপারটা কি গোলমেলে, দেখতে কি বাজে, গ্রাহক কি এটাই চেয়েছিলেন? আর পারলে পরীক্ষাটি নিচের স্তরে নামান। ভাড়ার দশটি নিয়মের জন্য দশটি দ্রুত function test আর একটি ব্রাউজার test লিখুন, দশটি ব্রাউজার test নয়।']],
            example: { code: `Check                         where
10 fare rules                 function tests, 0.1 s
booking is saved              API test, 0.5 s
book and pay in the browser   1 browser test, 15 s
is the text friendly?         a person
new page, still changing      by hand, automate later`, note: ['The slow browser test only proves that the parts are connected.', 'ধীর ব্রাউজার test-টি শুধু দেখে যে অংশগুলো ঠিকমতো জোড়া লেগেছে।'] },
            mistakes: [['"We automate 100 percent".', '“১০০ শতাংশ অটোমেট করব” বলা।'], ['Counting tests instead of asking what they protect.', 'কী রক্ষা করছে না দেখে টেস্ট গোনা।']],
            task: ['List ten checks of your project. For each: function, API, browser or person? Count the time saved for the best one.', 'আপনার প্রজেক্টের দশটি পরীক্ষা লিখুন। প্রতিটি কোথায় করবেন: function-এ, API-তে, ব্রাউজারে, নাকি একজন মানুষ দেখবেন? সবচেয়ে লাভজনকটিতে কত সময় বাঁচবে, হিসাব করুন।'], link: 'tau',
            quiz: [{ q: ['30 minutes by hand, 50 times a year. How many hours?', 'হাতে ৩০ মিনিট, বছরে ৫০ বার। কত ঘণ্টা?'], right: '25', wrong: ['15', '80'], why: ['0.5 × 50.', '০.৫ × ৫০।'] },
                { q: ['What should a person check?', 'কোনটি মানুষ দেখবেন?'], right: ['Whether the message is easy to understand', 'বার্তা সহজে বোঝা যায় কি না'], wrong: [['Whether 2 + 2 is 4', '২ + ২ = ৪ কি না'], ['Whether all 500 links open', '৫০০ লিংক খোলে কি না']], why: ['It needs judgement.', 'এতে বিচারবুদ্ধি লাগে।'] }] },
        { id: 'ci-gate', title: ['Tests that run by themselves', 'নিজে নিজে চলা টেস্ট'], min: 25,
            idea: [['CI runs the tests at every push. Fast ones first, so that a developer knows in two minutes. The browser tests after that, in several parts at once. Red means nobody merges. That works only when red is always real.', 'CI প্রতিবার push করলেই test-গুলো চালায়। দ্রুতগুলো আগে, যেন ডেভেলপার দুই মিনিটেই জানতে পারেন। তারপর ব্রাউজার test, কয়েক ভাগে একসঙ্গে। লাল হলে কেউ merge করবেন না। তবে এটি তখনই কাজ করে, যখন লাল মানে সত্যিই কোনো সমস্যা।'],
                ['When a test fails there, nobody sits at the screen. So keep a trace, a picture and the log as files of the run. The test machine starts empty: install, start the app, wait until it answers, then test. Docker makes that the same everywhere.', 'সেখানে test ব্যর্থ হলে স্ক্রিনের সামনে কেউ বসে থাকেন না। তাই ওই run-এর trace, ছবি আর লগ ফাইল হিসেবে রেখে দিন। যে মেশিনে চলে, সেটি শুরুতে একদম খালি থাকে। তাই আগে সব ইনস্টল করুন, অ্যাপ চালু করুন, সাড়া দেওয়া পর্যন্ত অপেক্ষা করুন, তারপর test। Docker এই পরিবেশকে সবখানে একই রকম রাখে।']],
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
        with: { name: traces, path: test-results }`, note: ['if: failure() keeps the evidence exactly when you need it. Look up the newest version numbers of the actions.', 'if: failure() থাকায় ঠিক দরকারের সময় প্রমাণটি থেকে যায়। Action-গুলোর এখনকার ভার্সন নম্বর দেখে নিন।'] },
            mistakes: [['A run of 50 minutes. People stop waiting for it.', '৫০ মিনিট ধরে চলে এমন run রাখা। মানুষ তখন আর অপেক্ষা করেন না।'], ['Real passwords in the workflow file.', 'ওয়ার্কফ্লো ফাইলে আসল পাসওয়ার্ড।']],
            task: ['Put your tests into CI. Break something on purpose and find the reason only from the files of the run.', 'আপনার test-গুলো CI-তে চালান। ইচ্ছা করে কিছু ভাঙুন, তারপর শুধু ওই run-এর ফাইলগুলো দেখে কারণ বের করুন।'], link: 'ci',
            quiz: [{ q: ['Which tests run first in CI?', 'CI-তে কোন টেস্ট আগে চলবে?'], right: ['The fast ones', 'দ্রুতগুলো'], wrong: [['The slowest', 'সবচেয়ে ধীরগুলো'], ['None', 'কোনোটিই না']], why: ['Most mistakes are seen after a minute.', 'বেশির ভাগ ভুল এক মিনিটেই দেখা যায়।'] },
                { q: ['Why keep traces of failed runs?', 'Fail হওয়া run-এর trace রাখবেন কেন?'], right: ['Nobody was watching the screen', 'তখন স্ক্রিন কেউ দেখছিল না'], wrong: [['To fill the disk', 'ডিস্ক ভরতে'], ['For the customer', 'গ্রাহকের জন্য']], why: ['The trace shows every step again.', 'Trace প্রতিটি ধাপ আবার দেখায়।'] }] },
        { id: 'test-plan-report', title: ['A plan and a report on one page', 'এক পাতায় পরিকল্পনা ও রিপোর্ট'], min: 20,
            idea: [['A plan answers: what do we test, what not, how, who, until when, and when do we stop? One page is enough for most projects. The most useful line is "not tested", because it makes the risk visible.', 'একটি পরিকল্পনা কয়েকটি প্রশ্নের উত্তর দেয়: কী পরীক্ষা করব, কী করব না, কীভাবে, কে, কবের মধ্যে, আর কখন থামব? বেশির ভাগ প্রজেক্টের জন্য এক পাতাই যথেষ্ট। সবচেয়ে কাজের লাইনটি হলো “যা পরীক্ষা করা হয়নি”, কারণ তাতে ঝুঁকিটা চোখে পড়ে।'],
                ['At the end write for a busy reader: your advice first, then the open risks, then numbers. You do not decide the release alone. You give the facts so that others can decide well. Say it clearly, also when it is not welcome.', 'শেষের রিপোর্ট লিখুন ব্যস্ত একজন মানুষের জন্য: আগে আপনার পরামর্শ, তারপর যেসব ঝুঁকি রয়ে গেছে, তারপর সংখ্যা। ছাড়া হবে কি না, সেই সিদ্ধান্ত আপনার একার নয়। আপনি তথ্য দেন, যেন অন্যরা ভালো সিদ্ধান্ত নিতে পারেন। শুনতে কারও ভালো না লাগলেও কথাটা পরিষ্কার করে বলুন।']],
            example: { code: `Release 2.5: my advice is to WAIT ONE DAY
Why        A refund over 10,000 taka fails (bug 311, 3 of 3)
Tested     booking, payment (4 ways), coupons, e-mail
Not tested iPhone, more than 200 people at once
Open bugs  1 high, 4 low (list)
Next       repair is ready, 2 hours of testing tomorrow at 10`, note: ['A manager understands it in 20 seconds.', 'একজন manager ২০ সেকেন্ডে বুঝে যান।'] },
            mistakes: [['"312 of 320 passed" without saying what the 8 are.', 'বাকি ৮টি কী তা না বলে শুধু “৩২০টির ৩১২টি পাস” লেখা।'], ['A plan of 40 pages that nobody opens.', '৪০ পাতার পরিকল্পনা, যা কেউ খোলে না।']],
            task: ['Write a one-page plan for your project and, after testing, a report in the form above.', 'আপনার প্রজেক্টের জন্য এক পাতার একটি পরিকল্পনা লিখুন, আর পরীক্ষা শেষে ওপরের মতো একটি রিপোর্ট।'], link: 'syllabus',
            quiz: [{ q: ['What stands first in the report?', 'রিপোর্টে সবার আগে কী থাকবে?'], right: ['The advice', 'পরামর্শ'], wrong: [['The names of all tests', 'সব টেস্টের নাম'], ['The history of testing', 'Testing-এর ইতিহাস']], why: ['The reader has to decide.', 'পাঠককে সিদ্ধান্ত নিতে হবে।'] },
                { q: ['Why write "not tested"?', '“যা দেখা হয়নি” লিখবেন কেন?'], right: ['It shows the remaining risk', 'বাকি ঝুঁকি দেখা যায়'], wrong: [['To look lazy', 'অলস দেখাতে'], ['It is not needed', 'লাগে না']], why: ['Otherwise people think it was checked.', 'না হলে মানুষ ভাবে এটিও দেখা হয়েছে।'] }] }
    ],
    'speed-and-attack': [
        { id: 'percentiles', title: ['Percentiles, not averages', 'গড় নয়, percentile'], min: 20,
            idea: [['Ten requests: nine take 100 ms, one takes 5 seconds. The average is 590 ms, a time that nobody had. p50 is the middle, p95 means 95 of 100 were at least this fast. Look at p95 and p99: there the unhappy people are.', 'দশটি রিকোয়েস্টের নয়টিতে লাগল ১০০ ms, একটিতে ৫ সেকেন্ড। গড় হলো ৫৯০ ms, অথচ ঠিক এত সময় কারও লাগেনি। p50 হলো মাঝের মান। p95 মানে ১০০টির মধ্যে ৯৫টি এর মধ্যেই শেষ হয়েছে। p95 আর p99 দেখুন, যাঁরা বিরক্ত হচ্ছেন তাঁরা সেখানেই।'],
                ['Set the target before the test, in words that can be checked: "p95 of the search under 500 ms with 200 people". Look also at errors. A server that refuses everything quickly has beautiful times.', 'লক্ষ্যটি পরীক্ষার আগেই ঠিক করুন, আর এমনভাবে লিখুন যেন মিলিয়ে দেখা যায়: “২০০ জন থাকলে search-এর p95 হবে ৫০০ ms-এর কম।” সঙ্গে এররও দেখুন। যে সার্ভার সবাইকে দ্রুত ফিরিয়ে দেয়, তার সময়ও দেখতে চমৎকার লাগে।']],
            example: { code: `20 times in ms, sorted:
 80  82  85  88  90  91  93  95  97  99
101 104 108 110 115 120 130 150 900 2400

average   257 ms
p50       99 ms     (10th of 20)
p95       900 ms    (19th of 20)

Target p95 under 500 ms: NOT reached`, note: ['The average looks fine and hides the two bad ones.', 'গড়টা মোটামুটি ভালোই দেখায়, কিন্তু খারাপ দুটি সময় তার আড়ালে ঢাকা পড়ে যায়।'] },
            mistakes: [['Only the average in the report.', 'রিপোর্টে শুধু গড় দেওয়া।'], ['Taking the average of several p95 values.', 'কয়েকটি p95-এর আবার গড় করা।']],
            task: ['Measure one page 30 times. Work out p50 and p95 by hand and compare them with the average.', 'একটি পেজ খুলতে কত সময় লাগে, ৩০ বার মাপুন। হাতে হিসাব করে p50 আর p95 বের করুন, তারপর গড়ের সঙ্গে মেলান।'], link: 'k6',
            quiz: [{ q: ['p95 = 800 ms means', 'p95 = ৮০০ ms মানে'], right: ['95 of 100 took 800 ms or less', '১০০-র ৯৫টিতে ৮০০ ms বা কম লেগেছে'], wrong: [['95 of 100 took more', '৯৫টিতে বেশি লেগেছে'], ['the average is 800', 'গড় ৮০০']], why: ['Five of 100 waited longer.', '১০০-র পাঁচটিতে আরও বেশি লেগেছে।'] },
                { q: ['Fast times, but 40 percent errors. Good?', 'সময় ভালো, কিন্তু ৪০ শতাংশ এরর। ভালো?'], right: ['No', 'না'], wrong: [['Yes', 'হ্যাঁ'], ['Only at night', 'শুধু রাতে']], why: ['A quick refusal is not a service.', 'দ্রুত ফিরিয়ে দেওয়া কোনো সেবা নয়।'] }] },
        { id: 'load-shapes', title: ['Shapes of load', 'চাপের নানা রকম'], min: 25,
            idea: [['Load test: the crowd you expect. Stress test: more and more until it breaks, to know where. Spike test: everybody at once, as when results are published. Soak test: normal load for hours, to find memory that is never given back.', 'Load test-এ দেওয়া হয় যতটা ভিড় আশা করেন ঠিক ততটাই। Stress test-এ বাড়াতে বাড়াতে দেখা হয় কোথায় গিয়ে ভেঙে পড়ে। Spike test-এ সবাই একসঙ্গে আসেন, যেমন পরীক্ষার ফল বের হলে। Soak test-এ স্বাভাবিক চাপ চলে ঘণ্টার পর ঘণ্টা, যেন ধরা পড়ে কোথাও মেমোরি নিয়ে আর ফেরত দেওয়া হচ্ছে না কি না।'],
                ['Behave like people: pauses between clicks, different searches, not one page 10,000 times. Test only your own system and tell the team before. A load test on a foreign site is an attack, and even your own cloud may have rules and costs.', 'মানুষের মতো আচরণ করান: ক্লিকের মাঝে বিরতি থাকবে, একেকজন একেক জিনিস খুঁজবেন, একই পেজ ১০,০০০ বার খোলা নয়। পরীক্ষা করুন শুধু নিজের সিস্টেম, আর দলকে আগে জানান। অন্যের সাইটে load test চালানো মানে আক্রমণ। নিজের ক্লাউডেও এ নিয়ে নিয়ম আর খরচ থাকতে পারে।']],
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
}`, note: ['Start it with k6 run -e SITE=(address of your own project) load.js. If a threshold is missed, k6 ends with an error, so CI can stop the release.', 'চালান k6 run -e SITE=(নিজের প্রজেক্টের ঠিকানা) load.js দিয়ে। Threshold না মিললে k6 এরর দিয়ে শেষ হয়, তাই CI তখন release থামিয়ে দিতে পারে।'] },
            mistakes: [['Testing from the same weak laptop that runs the server.', 'যে দুর্বল ল্যাপটপে সার্ভার চলছে, সেখান থেকেই চাপ তৈরি করা।'], ['No pause, so 50 "people" make the load of 5,000.', 'ক্লিকের মাঝে বিরতি না রাখা। তখন ৫০ জনের চাপই হাজার হাজার মানুষের মতো হয়ে যায়।']],
            task: ['Run the script against your own local project with 10, 50 and 200 people. Where does p95 jump?', 'নিজের কম্পিউটারে চলা প্রজেক্টে ১০, ৫০ আর ২০০ জন দিয়ে স্ক্রিপ্টটি চালান। p95 হঠাৎ কোথায় লাফ দেয়?'], link: 'k6',
            quiz: [{ q: ['Exam results at 12:00 and all come at once. Which test?', 'দুপুর ১২টায় ফল বের হবে, সবাই একসঙ্গে ঢুকবেন। কোন test লাগবে?'], right: 'Spike', wrong: ['Soak', 'Unit'], why: ['The load jumps within seconds.', 'কয়েক সেকেন্ডে চাপ লাফিয়ে ওঠে।'] },
                { q: ['The server gets slower after eight hours. Which test finds it?', 'আট ঘণ্টা চলার পরে সার্ভার ধীর হয়ে যায়। কোন test-এ এটি ধরা পড়বে?'], right: 'Soak', wrong: ['Smoke', 'Spike'], why: ['It runs long enough.', 'এটি যথেষ্ট সময় ধরে চলে।'] }] },
        { id: 'abuse-cases', title: ['Abuse cases: think like a cheater', 'Abuse case: ঠগের মতো ভাবুন'], min: 25,
            idea: [['A use case says what a person wants. An abuse case says what a cheater wants: free tickets, the data of others, to block the shop for everybody. Take each feature and ask: how could somebody win here in a way we do not want?', 'Use case বলে সাধারণ মানুষ কী করতে চান। Abuse case বলে একজন প্রতারক কী করতে চায়: ফ্রি টিকিট, অন্যের তথ্য, বা সবার জন্য দোকান আটকে দেওয়া। প্রতিটি ফিচার নিয়ে ভাবুন, এখানে কেউ এমন কোন সুবিধা নিতে পারে, যা আমরা চাই না?'],
                ['You need no hacker tools for the first round: change an id in the address, send -1 seats, use a coupon from two tabs, ask for 1,000 codes. Each abuse case becomes a test and a defence. Only on your own or a permitted system.', 'প্রথম দফায় hacker-দের কোনো টুল লাগে না। ঠিকানার id বদলে দিন, -1টি সিট পাঠান, দুটি tab থেকে একই কুপন ব্যবহার করুন, ১,০০০টি কোড চেয়ে বসুন। প্রতিটি abuse case থেকে পাওয়া যায় একটি test আর একটি প্রতিরক্ষা। তবে শুধু নিজের সিস্টেমে, বা যেখানে অনুমতি আছে।']],
            example: { code: `Feature          abuse                         defence to test
Coupon           use it twice in two tabs      one use, locked in database
Seats            hold all, never pay           free again after 10 minutes
OTP              try all 6-digit codes         5 tries, then wait
Booking page     change id in the address      only the owner can see it
Refund           refund more than was paid     server knows the amount`, note: ['The last column is a list of tests that the team can use at once.', 'শেষ কলামটিই test-এর তৈরি তালিকা, দল সঙ্গে সঙ্গে সেটি নিয়ে কাজ শুরু করতে পারে।'] },
            mistakes: [['"Nobody would do that."', '“এমন কেউ করবে না” ভাবা।'], ['Publishing a security bug before the team could repair it.', 'দল সারিয়ে ফেলার আগেই নিরাপত্তার একটি বাগ সবাইকে জানিয়ে দেওয়া।']],
            task: ['Write eight abuse cases for your project. Try the three most dangerous on your local copy.', 'আপনার প্রজেক্টের জন্য আটটি abuse case লিখুন। সবচেয়ে বিপজ্জনক তিনটি নিজের কম্পিউটারের কপিতে চেষ্টা করে দেখুন।'], link: 'dojo',
            quiz: [{ q: ['Which is an abuse case?', 'কোনটি abuse case?'], right: ['Someone holds all seats and never pays', 'কেউ সব সিট ধরে রেখে pay করে না'], wrong: [['A person books a seat', 'কেউ সিট book করেন'], ['The page opens', 'পেজ খোলে']], why: ['The feature works, and still it does harm.', 'ফিচার ঠিক চলে, তবু ক্ষতি হয়।'] },
                { q: ['You find a severe security bug. What do you do?', 'গুরুতর একটি নিরাপত্তার বাগ খুঁজে পেলেন। এখন কী করবেন?'], right: ['Tell the team privately at once', 'সঙ্গে সঙ্গে দলকে আলাদা করে জানাব'], wrong: [['Post it on Facebook', 'Facebook-এ দেব'], ['Use it a few times', 'কয়েকবার ব্যবহার করব']], why: ['People are in danger until it is repaired.', 'না সারানো পর্যন্ত মানুষ ঝুঁকিতে থাকে।'] }] },
        { id: 'mobile-field-testing', title: ['Testing on phones and in the field', 'ফোনে আর মাঠে পরীক্ষা'], min: 20,
            idea: [['Most people here come by phone. You cannot own all phones, so choose three to five from your statistics: a cheap old one, a common middle one, a new one and an iPhone. Add emulators for more sizes.', 'এ দেশে বেশির ভাগ মানুষ ঢোকেন ফোন দিয়ে। সব রকম ফোন তো আর কেনা যায় না। তাই নিজেদের পরিসংখ্যান দেখে তিন থেকে পাঁচটি বাছুন: পুরোনো সস্তা একটি, সবাই ব্যবহার করেন এমন মাঝারি একটি, নতুন একটি আর একটি iPhone। অন্য মাপের স্ক্রিন দেখুন emulator দিয়ে।'],
                ['Test what a desk does not show: turning, a call in the middle, weak signal, full storage, power saving, large text, an update over an old version. In the browser tools you can slow the network to see what a village sees.', 'টেবিলে বসে যা বোঝা যায় না, সেগুলো পরীক্ষা করুন: ফোন কাত করা, মাঝখানে কল আসা, দুর্বল সিগন্যাল, ভরা storage, চার্জ বাঁচানোর মোড, বড় অক্ষর, আর পুরোনো ভার্সনের ওপর আপডেট। ব্রাউজারের টুল দিয়ে ইন্টারনেট ধীর করে দেখুন, গ্রামে বসে একজন কী দেখতে পান।']],
            example: { code: `Our visitors (made-up)      choose
Android 13 to 15    71 %    1 cheap (3 GB), 1 middle
Android 9 to 12     17 %    1 old
iPhone              12 %    1

Field list
[ ] call during payment       [ ] flight mode, then back
[ ] 1 bar of signal           [ ] update from version 2.3
[ ] storage full, take photo  [ ] largest text, Bangla`, note: ['Four phones cover nearly all visitors here, not all problems.', 'এই চারটি ফোন দিয়ে প্রায় সব দর্শকের অবস্থা বোঝা যায়, তবে সব সমস্যা নয়।'] },
            mistakes: [['Making the browser window narrow and calling it a phone test.', 'ব্রাউজারের window সরু করে সেটিকেই ফোনে পরীক্ষা বলা।'], ['Testing only a fresh install and never an update.', 'শুধু নতুন করে install করে দেখা, আপডেট করে কখনো না দেখা।']],
            task: ['Do the field list with an app of your choice. Which point brought the most surprising result?', 'পছন্দের একটি অ্যাপ নিয়ে বাইরে গিয়ে এই তালিকাটি করে দেখুন। কোনটিতে সবচেয়ে অবাক হলেন?'], link: 'exama',
            quiz: [{ q: ['How do you choose test phones?', 'পরীক্ষার ফোন কীভাবে বাছবেন?'], right: ['By what our people really use', 'আমাদের মানুষ যা ব্যবহার করেন তা দেখে'], wrong: [['By the newest model', 'সবচেয়ে নতুন মডেল'], ['By colour', 'রং দেখে']], why: ['Your statistics know it.', 'আপনার হিসাবেই তা আছে।'] },
                { q: ['Why test an update over an old version?', 'পুরোনো ভার্সনের ওপর আপডেট দেখবেন কেন?'], right: ['Old saved data can break the new version', 'পুরোনো ডেটা নতুন ভার্সন ভাঙতে পারে'], wrong: [['It is faster', 'দ্রুত হয়'], ['The store demands a video', 'Store ভিডিও চায়']], why: ['Most people update, few install new.', 'বেশির ভাগ মানুষ অ্যাপ আপডেট করেন, নতুন করে install করেন কম।'] }] }
    ]
});
