// Lessons of the UI and UX design sector. Format: careers/sector-lessons.js.
SectorLessons.add('ui-ux', {
    foundations: [
        { id: 'ux-or-ui', title: ['The whole trip, and the door handle', 'পুরো যাত্রা, আর দরজার হাতল'], min: 15,
            idea: [
                ['Someone wants to pay an electricity bill. UX is the whole trip: finding the app, remembering the customer number, paying, and feeling sure that it worked. UI is what they touch on the way: buttons, letters, colours. A beautiful screen in a bad trip is a polished handle on a door that leads to a wall.', 'কেউ একজন বিদ্যুৎ বিল দিতে চান। UX হলো তাঁর পুরো যাত্রা: অ্যাপটি খুঁজে পাওয়া, গ্রাহক নম্বর মনে করা, টাকা দেওয়া, আর কাজটি হয়েছে বলে নিশ্চিন্ত হওয়া। UI হলো পথে যা যা ছুঁয়ে দেখেন: বোতাম, লেখা, রং। যাত্রাটি খারাপ হলে সুন্দর পর্দা যেন এমন দরজার চকচকে হাতল, যার ওপাশে শুধু দেয়াল।'],
                ['So start every task with the person, not the screen. Who is it, what do they want to get done, where are they, and what makes them nervous? Then follow them step by step. You will find that some of the best improvements are a sentence, a missing step, or no screen at all.', 'তাই প্রতিটি কাজ শুরু করুন মানুষটিকে দিয়ে, পর্দা দিয়ে নয়। তিনি কে, কী করতে চান, কোথায় আছেন, আর কীসে তাঁর ভয় লাগে? তারপর ধাপে ধাপে তাঁর সঙ্গে এগোন। দেখবেন, সবচেয়ে ভালো সমাধানগুলোর কয়েকটি হলো একটি বাক্য, বাদ দেওয়া একটি ধাপ, কিংবা কোনো পর্দাই না থাকা।'],
            ],
            example: { code: `Paying a bill, seen as a trip
step                    feeling        idea
finds paper bill        annoyed        save the number once
types 11 digits         nervous        show name + address to check
pays                    waits          "takes up to 20 seconds"
sees "Success"          is it true?    amount, month, receipt
next month              forgot         reminder 5 days before`,
                note: ['Only one of the five ideas is about how a screen looks.', 'পাঁচটির মধ্যে মাত্র একটি ভাবনা পর্দা দেখতে কেমন, তা নিয়ে।'] },
            mistakes: [['Opening Figma before you can name the person and the goal.', 'মানুষটি কে আর কী চান তা বলতে পারার আগেই Figma খোলা।'], ['Thinking you are the user. You know the app too well.', 'নিজেকেই ব্যবহারকারী ভাবা। অ্যাপটি তো আপনার বেশি চেনা।']],
            task: ['Watch a family member do one task on a phone. Write each step with the feeling, and one idea that needs no new screen.', 'পরিবারের কেউ ফোনে একটি কাজ করছেন, পাশে বসে দেখুন। প্রতিটি ধাপ আর তখনকার অনুভূতি লিখুন, আর এমন একটি ভাবনা দিন যাতে নতুন পর্দা লাগে না।'], link: 'nnbasics',
            quiz: [
                { q: ['Which question belongs to UX first of all?', 'কোন প্রশ্নটি সবার আগে UX-এর?'], right: ['What does the person want to get done?', 'মানুষটি আসলে কী করতে চান?'], wrong: [['Should the button be green?', 'বোতামটি কি সবুজ হবে?'], ['How round are the corners?', 'কোনাগুলো কতটা গোল?']], why: ['Colour and corners come after the goal is clear.', 'লক্ষ্য পরিষ্কার হওয়ার পরে আসে রং আর কোনার কথা।'] },
                { q: ['After paying, people call to ask if it worked. What is missing?', 'টাকা দেওয়ার পরে মানুষ ফোন করে জানতে চান কাজ হয়েছে কি না। কী নেই?'], right: ['A clear confirmation with details', 'বিস্তারিতসহ পরিষ্কার একটি নিশ্চয়তা'], wrong: [['A bigger logo', 'আরও বড় logo'], ['More animations', 'আরও animation']], why: ['The trip ends only when they feel sure.', 'মানুষ নিশ্চিন্ত হলে তবেই যাত্রা শেষ হয়।'] },
            ] },
        { id: 'heuristics', title: ['Ten rules that find trouble without a test', 'পরীক্ষা ছাড়াই সমস্যা ধরে এমন দশটি নিয়ম'], min: 25,
            idea: [
                ['Jakob Nielsen collected ten broad rules, called heuristics. Three of them already find much: show what is happening, speak the language of the user, let people undo. Walk through an app with the list, screen by screen, and note each break of a rule with a picture.', 'Jakob Nielsen দশটি সাধারণ নিয়ম সাজিয়েছেন, যাদের বলে heuristics। এর তিনটি দিয়েই অনেক সমস্যা ধরা যায়: কী হচ্ছে তা দেখান, ব্যবহারকারীর ভাষায় কথা বলুন, আর ভুল হলে ফিরিয়ে নিতে দিন। তালিকাটি হাতে নিয়ে একটি অ্যাপের পর্দা ধরে ধরে হাঁটুন, আর যেখানে নিয়ম ভাঙে সেখানে ছবিসহ লিখে রাখুন।'],
                ['Another useful idea is Jakob\'s law: people spend most of their time in other apps. They expect the basket at the top right and the search at the magnifying glass. Be different where it helps your user, not where it only helps you to look new.', 'আরেকটি কাজের কথা হলো Jakob-এর সূত্র: মানুষ বেশির ভাগ সময় কাটান অন্য অ্যাপে। তাই তাঁরা ধরে নেন ঝুড়ি থাকবে ওপরে ডানে, আর খোঁজার জায়গায় থাকবে আতশ কাচ। আলাদা হোন যেখানে ব্যবহারকারীর লাভ হয়, শুধু নতুন দেখানোর জন্য নয়।'],
            ],
            example: { code: `Seen                                  Rule broken
"Error 0x80004005"                    speak the user's language
button pressed, nothing for 6 s       show what is happening
photo deleted at one touch            let people undo
save is left here, right there        be consistent
form asks for the order number again  do not make people remember`,
                note: ['Write what you saw first and the rule second. The team wants to see the place, not the theory.', 'আগে লিখুন কী দেখেছেন, পরে নিয়মের নাম। দল জায়গাটি দেখতে চায়, তত্ত্ব নয়।'] },
            mistakes: [['Believing that this replaces a test with real people.', 'এটি করলেই আর আসল মানুষের পরীক্ষা লাগে না, এমন ভাবা।'], ['Reporting your taste as a broken rule.', 'নিজের পছন্দ-অপছন্দকে নিয়ম ভাঙা বলে চালানো।']],
            task: ['Check a ticket or bank app with the ten rules. Find six problems with pictures and name the rule for each.', 'টিকিট বা ব্যাংকের একটি অ্যাপ দশটি নিয়ম দিয়ে দেখুন। ছবিসহ ছয়টি সমস্যা বের করুন, আর প্রতিটির নিয়মের নাম লিখুন।'], link: 'heuristics',
            quiz: [
                { q: ['A button is pressed and nothing is seen for five seconds. Which rule is broken?', 'বোতাম চাপার পরে পাঁচ সেকেন্ড কিছুই দেখা যায় না। কোন নিয়ম ভাঙল?'], right: ['Show what is happening', 'কী হচ্ছে তা দেখানো'], wrong: [['Use few colours', 'কম রং ব্যবহার করা'], ['Be new', 'নতুন কিছু করা']], why: ['People press again and pay twice.', 'মানুষ তখন আবার চাপেন, আর দুবার টাকা দিয়ে ফেলেন।'] },
                { q: ['Where should the basket of a shop be?', 'দোকানের ঝুড়ির চিহ্ন কোথায় থাকা উচিত?'], right: ['Where other shops have it', 'অন্য দোকানের অ্যাপে যেখানে থাকে'], wrong: [['In a surprising place', 'অবাক করা কোনো জায়গায়'], ['Only in the settings', 'শুধু সেটিংসে']], why: ['People bring their habits along.', 'মানুষ নিজের অভ্যাস সঙ্গে নিয়েই আসেন।'] },
            ] },
        { id: 'five-states', title: ['One screen, five faces', 'এক পর্দার পাঁচ চেহারা'], min: 20,
            idea: [
                ['Beginners draw the screen on its best day: eight nice orders with nice photos. But on the first day it is empty, on a bad line it is loading, sometimes only half arrives, once there are 400 orders, and once it breaks. If you do not design these, a programmer has to invent them at night.', 'নতুন ডিজাইনাররা পর্দাটি আঁকেন তার সবচেয়ে ভালো দিনে: সুন্দর ছবিসহ আটটি অর্ডার। কিন্তু প্রথম দিনে সেটি ফাঁকা, খারাপ নেটে সেটি আসছেই, কখনো আসে অর্ধেক, একদিন থাকে ৪০০টি অর্ডার, আর একদিন সব ভেঙে পড়ে। এগুলো আপনি না ভাবলে রাত জেগে একজন প্রোগ্রামারকে বানিয়ে নিতে হয়।'],
                ['The empty one is a chance. It should say what will be here and offer the first step. The broken one should say what happened in plain words, what is still safe, and what to do. "Something went wrong" says none of the three.', 'ফাঁকা পর্দাটি আসলে একটি সুযোগ। সেখানে বলুন এখানে কী থাকবে, আর প্রথম কাজটি করার পথ দিন। ভাঙা পর্দায় সহজ কথায় বলুন কী হয়েছে, কী এখনো নিরাপদ আছে, আর এখন কী করতে হবে। “কিছু একটা ভুল হয়েছে” এই তিনটির কোনোটিই বলে না।'],
            ],
            example: { code: `Screen "My orders"
empty     No orders yet. Your first one will appear here. [See food]
loading   grey shapes of three rows
partly    list is here, pictures are missing: show a neutral icon
full      400 orders: search, months, 20 at a time
broken    We cannot load your orders. Nothing is lost.
          Check your connection and [try again].`,
                note: ['"Nothing is lost" is four seconds of work for you and a great relief for the person.', '“কিছু হারায়নি” লিখতে আপনার লাগে চার সেকেন্ড, আর মানুষটি পান বিরাট স্বস্তি।'] },
            mistakes: [['Showing an empty white page on the first day.', 'প্রথম দিনে শুধু সাদা একটি পর্দা দেখানো।'], ['Blaming the user in the error text.', 'ভুলের বার্তায় ব্যবহারকারীকে দোষ দেওয়া।']],
            task: ['Choose a screen from an app you like and draw all five faces on paper, with real words.', 'পছন্দের একটি অ্যাপের যেকোনো পর্দা নিন, আর কাগজে তার পাঁচটি চেহারাই আঁকুন, আসল লেখাসহ।'], link: 'laws',
            quiz: [
                { q: ['What does a good empty screen contain?', 'ভালো একটি ফাঁকা পর্দায় কী থাকে?'], right: ['What will be here, and a first step', 'এখানে কী থাকবে, আর প্রথম কাজটি'], wrong: [['Nothing', 'কিছুই না'], ['An error number', 'একটি error নম্বর']], why: ['On the first day everyone sees this screen.', 'প্রথম দিনে সবাই এই পর্দাটিই দেখেন।'] },
                { q: ['Which error text is best?', 'ভুলের কোন বার্তাটি সবচেয়ে ভালো?'], right: ['No connection. Your text is saved. Try again.', 'নেট নেই। আপনার লেখা রাখা আছে। আবার চেষ্টা করুন।'], wrong: [['Something went wrong', 'কিছু একটা ভুল হয়েছে'], ['Fatal error 502', 'মারাত্মক error 502']], why: ['It says what happened, what is safe and what to do.', 'কী হয়েছে, কী নিরাপদ আর কী করতে হবে, তিনটিই আছে।'] },
            ] },
    ],
    research: [
        { id: 'past-not-future', title: ['Ask about last Tuesday, not about the future', 'ভবিষ্যৎ নয়, গত মঙ্গলবারের কথা জিজ্ঞেস করুন'], min: 25,
            idea: [
                ['"Would you use an app for this?" Almost everybody says yes, because they are polite. Ask instead, "When did you last do this? Tell me from the beginning." Now you hear about the queue, the cousin who helped, and the paper note on the fridge. That is material for a design.', '“এমন একটি অ্যাপ হলে ব্যবহার করবেন?” প্রায় সবাই হ্যাঁ বলেন, কারণ তাঁরা ভদ্র। তার বদলে জিজ্ঞেস করুন, “শেষ কবে কাজটি করেছেন? শুরু থেকে বলুন তো।” এবার শুনবেন লাইনে দাঁড়ানোর কথা, সাহায্য করা চাচাতো ভাইয়ের কথা, ফ্রিজে লাগানো কাগজের কথা। ডিজাইনের আসল উপকরণ এগুলোই।'],
                ['Speak little. Your best questions are short: "And then?", "Why was that annoying?", "Can you show me?" Count silently to five after each answer, for the important thing often comes last. Before you begin, say what happens with the notes, ask if you may record, and accept a no.', 'কথা কম বলুন। সবচেয়ে ভালো প্রশ্নগুলো ছোট: “তারপর?”, “এতে বিরক্ত লাগল কেন?”, “একটু দেখাবেন?” প্রতিটি উত্তরের পরে মনে মনে পাঁচ পর্যন্ত গুনুন, কারণ জরুরি কথাটি প্রায়ই আসে সবার শেষে। শুরুর আগে বলে নিন নোটগুলো দিয়ে কী হবে, রেকর্ড করার অনুমতি চান, আর না বললে মেনে নিন।'],
            ],
            example: { code: `Weak                              Strong
Would you use this?               When did you last do it?
Do you like online doctors?       Tell me about the last visit
Is the form too long?             Show me how you fill it in
Why don't you use the app?        What did you do instead?

Plan for 30 minutes
3 greet, explain, permission   20 the last time, in detail
5 follow up                     2 thanks, what happens next`,
                note: ['The strong questions cannot be answered with yes or no.', 'ডান পাশের প্রশ্নগুলোর উত্তর হ্যাঁ বা না দিয়ে দেওয়া যায় না।'] },
            mistakes: [['Explaining your idea first. From then on people talk about your idea.', 'আগেই নিজের ভাবনাটি বলে দেওয়া। এরপর মানুষ শুধু আপনার ভাবনা নিয়েই কথা বলেন।'], ['Interviewing only friends.', 'শুধু বন্ধুদের সাক্ষাৎকার নেওয়া।']],
            task: ['Talk to three people about the last time they saw a doctor. Write down five sentences of each, word for word.', 'তিনজনের সঙ্গে তাঁদের শেষবার ডাক্তার দেখানোর কথা বলুন। প্রতিজনের পাঁচটি বাক্য হুবহু লিখে রাখুন।'], link: 'interviews',
            quiz: [
                { q: ['Which question gives facts?', 'কোন প্রশ্নে সত্যিকারের তথ্য পাওয়া যায়?'], right: ['How did you do it last time?', 'গতবার কীভাবে করেছিলেন?'], wrong: [['Would you pay for this?', 'এর জন্য টাকা দেবেন?'], ['Is this a good idea?', 'ভাবনাটি কি ভালো?']], why: ['The past happened, the future is a guess.', 'অতীত সত্যি ঘটেছে, ভবিষ্যৎ শুধু আন্দাজ।'] },
                { q: ['The person stops speaking. What do you do?', 'মানুষটি কথা থামালেন। কী করবেন?'], right: ['Wait a few seconds', 'কয়েক সেকেন্ড অপেক্ষা করব'], wrong: [['Suggest an answer', 'একটি উত্তর বলে দেব'], ['Go to the next topic at once', 'সঙ্গে সঙ্গে পরের প্রসঙ্গে যাব']], why: ['The most important sentence often follows.', 'সবচেয়ে জরুরি কথাটি প্রায়ই তখনই আসে।'] },
            ] },
        { id: 'interview-or-survey', title: ['Why, or how many?', 'কেন, নাকি কতজন?'], min: 20,
            idea: [
                ['An interview digs a deep hole in one place, a survey scratches the whole field. Interviews tell you why, with five to eight people of one kind. Surveys tell you how many, but only for things you already know to ask. So the order is usually: first talk, then count.', 'সাক্ষাৎকার এক জায়গায় গভীর গর্ত খোঁড়ে, আর জরিপ পুরো মাঠে হালকা আঁচড় কাটে। সাক্ষাৎকারে জানা যায় কেন, এক ধরনের পাঁচ থেকে আটজনের সঙ্গে কথা বললেই। জরিপে জানা যায় কতজন, তবে শুধু সেই বিষয়ে, যা জিজ্ঞেস করতে হবে আপনি আগেই জানেন। তাই ক্রমটি সাধারণত: আগে কথা, পরে গোনা।'],
                ['A survey is easy to spoil. "How great was our service?" pushes. "Is it quick and cheap?" asks two things at once. Answers without "does not apply" force people to lie. And always say who answered: 200 students from one group chat are not "the people of Bangladesh".', 'জরিপ নষ্ট করা খুব সহজ। “আমাদের সেবা কত চমৎকার ছিল?” প্রশ্নটিই মানুষকে এক দিকে ঠেলে দেয়। “এটি কি দ্রুত আর সস্তা?” একসঙ্গে দুটি প্রশ্ন। “আমার জন্য খাটে না” না থাকলে মানুষ ভুল উত্তর দিতে বাধ্য হন। আর সব সময় বলুন কারা উত্তর দিয়েছেন: এক গ্রুপ চ্যাটের ২০০ শিক্ষার্থী মানে “বাংলাদেশের মানুষ” নয়।'],
            ],
            example: { code: `You want to know                      Method
why people leave the form             watch and ask 5 people
how many leave at which step          numbers from the site
which of 6 known reasons is common    survey
if the new form is better             test, then compare numbers

Bad:   How satisfied are you with our fast delivery?
Good:  How long did your last delivery take?
       under 1 h / 1-2 h / over 2 h / I do not remember`,
                note: ['The good question has an answer that can be checked, and a way out.', 'ভালো প্রশ্নটির উত্তর যাচাই করা যায়, আর না জানলেও বলার জায়গা আছে।'] },
            mistakes: [['Writing "80 percent want this" after talking to five people.', 'পাঁচজনের সঙ্গে কথা বলে “৮০ শতাংশ এটি চান” লেখা।'], ['Sending 30 questions. Only the very patient finish them.', '৩০টি প্রশ্ন পাঠানো। শেষ করেন শুধু খুব ধৈর্যশীলরা।']],
            task: ['Write six questions for a survey about lunch at your college. Let two people answer aloud, and repair what they misunderstand.', 'আপনার কলেজের দুপুরের খাবার নিয়ে ছয় প্রশ্নের একটি জরিপ লিখুন। দুজনকে মুখে মুখে উত্তর দিতে বলুন, আর যেগুলো তাঁরা ভুল বোঝেন সেগুলো ঠিক করুন।'], link: 'nnbasics',
            quiz: [
                { q: ['You want to know why people give up. What do you do?', 'মানুষ কেন মাঝপথে ছেড়ে দেন, জানতে চান। কী করবেন?'], right: ['Watch and interview a few', 'কয়েকজনকে দেখব আর কথা বলব'], wrong: [['Ask 5,000 people yes or no', '৫,০০০ জনকে হ্যাঁ-না জিজ্ঞেস করব'], ['Guess', 'আন্দাজ করব']], why: ['A "why" needs a conversation.', '“কেন” জানতে হলে কথা বলতে হয়।'] },
                { q: ['What is wrong with "Is it quick and cheap?"', '“এটি কি দ্রুত আর সস্তা?” প্রশ্নে সমস্যা কী?'], right: ['It asks two things at once', 'একসঙ্গে দুটি জিনিস জানতে চায়'], wrong: [['It is too short', 'প্রশ্নটি খুব ছোট'], ['Nothing', 'কোনো সমস্যা নেই']], why: ['What should someone answer who finds it quick but expensive?', 'যাঁর কাছে দ্রুত কিন্তু দামি মনে হয়, তিনি কী উত্তর দেবেন?'] },
            ] },
        { id: 'patterns-problem', title: ['From forty notes to one sentence', 'চল্লিশটি নোট থেকে একটি বাক্য'], min: 25,
            idea: [
                ['Write one observation on each note, in the words of the person. Put them on a wall and move together what belongs together, without fixed boxes. Then give each group a name that is a sentence: not "time" but "people fear to be late and come an hour early".', 'প্রতিটি নোটে একটি করে কথা লিখুন, মানুষটির নিজের ভাষায়। দেয়ালে লাগান, আর যেগুলো একসঙ্গে মানায় কাছে আনুন, আগে থেকে কোনো ভাগ ঠিক না করে। তারপর প্রতিটি দলের নাম দিন একটি বাক্যে: “সময়” নয়, “মানুষ দেরি হওয়ার ভয়ে এক ঘণ্টা আগে চলে আসেন”।'],
                ['Then write the problem: who needs what, because of what. No solution inside. "Parents need an app" is a solution. "Parents of small children need to know when it is their turn, because waiting for two hours with a sick child is hard" is a problem, and it allows ten answers, not one.', 'এরপর সমস্যাটি লিখুন: কার, কী দরকার, কারণ কী। ভেতরে কোনো সমাধান নয়। “বাবা-মায়ের একটি অ্যাপ দরকার”, এটি সমাধান। “ছোট বাচ্চার বাবা-মায়ের জানা দরকার তাঁদের পালা কখন আসবে, কারণ অসুস্থ শিশু নিয়ে দুই ঘণ্টা বসে থাকা কষ্টের”, এটি সমস্যা। আর এর উত্তর একটি নয়, দশটি হতে পারে।'],
            ],
            example: { code: `Notes                                      Group
"I came at 7 to be the first"  (Mina)      People come far too early
"My husband held my place"     (Rina)      because nobody tells them
"The boy cried for an hour"    (Jamal)     when their turn is.
"They called us suddenly"      (Mina)      3 of 5 people

Problem:  Parents of small children need to know their turn,
          because long waiting with a sick child is hard.
Answers:  a call, a board, numbers by SMS, fixed times, ...`,
                note: ['"3 of 5" stays honest. It is a lead to follow, not a percentage.', '“৫ জনের ৩ জন” লিখলে কথাটি সৎ থাকে। এটি খোঁজার একটি সূত্র, শতকরা হিসাব নয়।'] },
            mistakes: [['Sorting the notes into boxes that you had before you talked to anyone.', 'কারও সঙ্গে কথা বলার আগেই ঠিক করা ভাগে নোটগুলো বসানো।'], ['Hiding a solution in the problem: "needs a dashboard".', 'সমস্যার ভেতরে সমাধান লুকিয়ে রাখা: “একটি dashboard দরকার”।']],
            task: ['Use the sentences from your three interviews. Make groups, name them, and write one problem sentence. Then list five different answers to it.', 'আপনার তিনটি সাক্ষাৎকারের বাক্যগুলো নিন। দল বানান, নাম দিন, আর একটি বাক্যে সমস্যাটি লিখুন। তারপর তার পাঁচ রকম সমাধান ভাবুন।'], link: 'chinterview',
            quiz: [
                { q: ['Which one is a problem sentence?', 'কোনটি সমস্যার বাক্য?'], right: ['Patients need to know their turn, because waiting is hard', 'রোগীর জানা দরকার পালা কখন, কারণ অপেক্ষা কষ্টের'], wrong: [['We need a queue app', 'আমাদের একটি লাইনের অ্যাপ দরকার'], ['Make the button bigger', 'বোতামটি বড় করুন']], why: ['It names who, what and why, and no solution.', 'এতে কার, কী আর কেন আছে, কিন্তু সমাধান নেই।'] },
                { q: ['What is a good name for a group of notes?', 'একদল নোটের ভালো নাম কোনটি?'], right: ['People come an hour early out of fear', 'মানুষ ভয়ে এক ঘণ্টা আগে আসেন'], wrong: [['Time', 'সময়'], ['Other', 'অন্যান্য']], why: ['A sentence says what you learned.', 'একটি বাক্যই বলে আপনি কী শিখলেন।'] },
            ] },
    ],
    structure: [
        { id: 'card-tree', title: ['Let people build your menu', 'মেনুটি মানুষকেই সাজাতে দিন'], min: 25,
            idea: [
                ['You sort by departments, because you know the college. A new student sorts by need: "money", "exam", "sick". Write 30 things on cards and let people make groups and name them. After about fifteen people you see which cards go together for almost everyone, and which float around.', 'আপনি সাজান বিভাগ ধরে, কারণ কলেজটি আপনার চেনা। নতুন একজন শিক্ষার্থী সাজান দরকার ধরে: “টাকা”, “পরীক্ষা”, “অসুস্থ”। ৩০টি জিনিস কার্ডে লিখুন, মানুষকে দল বানাতে আর নাম দিতে বলুন। প্রায় পনেরো জনের পরেই দেখা যায় কোন কার্ডগুলো প্রায় সবাই একসঙ্গে রাখেন, আর কোনগুলো ঘুরে বেড়ায়।'],
                ['Then test the other way round. Show only the words of the menu, no design, and give a task: "You lost your card. Where do you look?" That is tree testing. Note the first click. If the first one is right, most people arrive; if it is wrong, many never do. Say labels aloud: would you say this word to a friend?', 'এরপর উল্টো দিক থেকে পরীক্ষা করুন। কোনো ডিজাইন নয়, শুধু মেনুর শব্দগুলো দেখান, আর একটি কাজ দিন: “আপনার আইডি কার্ড হারিয়ে গেছে, কোথায় খুঁজবেন?” একে বলে tree testing। প্রথম ক্লিকটি লিখে রাখুন। প্রথমটি ঠিক হলে বেশির ভাগ মানুষ পৌঁছে যান, ভুল হলে অনেকে আর পৌঁছানই না। নামগুলো জোরে বলে দেখুন: বন্ধুকে কি এই শব্দটিই বলতেন?'],
            ],
            example: { code: `Before                      After
Administration              Money: fees, receipts, scholarship
Academic affairs            Exams: routine, results, admit card
Student services            Help: lost card, sick, contact
Miscellaneous               Campus: bus, library, map

Test "You lost your card", first click right
before   4 of 12            after   11 of 12`,
                note: ['Nothing was programmed for this. Paper and twelve short talks were enough.', 'এর জন্য এক লাইন কোডও লেখা হয়নি। কাগজ আর বারোটি ছোট আলাপই যথেষ্ট ছিল।'] },
            mistakes: [['Naming menu points after your departments.', 'মেনুর নাম নিজের বিভাগের নামে রাখা।'], ['Using "More" or "Other" for what you could not decide.', 'কোথায় যাবে ঠিক করতে না পেরে “আরও” বা “অন্যান্য”-তে ফেলে রাখা।']],
            task: ['Do a card sort with 20 cards for a pharmacy and five people. Draw a menu from it and test it with three tasks.', 'একটি ওষুধের দোকানের জন্য ২০টি কার্ড আর পাঁচজন মানুষ নিয়ে card sort করুন। সেখান থেকে মেনু আঁকুন, আর তিনটি কাজ দিয়ে পরীক্ষা করুন।'], link: 'chcards',
            quiz: [
                { q: ['What does a card sort show you?', 'Card sort থেকে কী জানা যায়?'], right: ['How people group things in their heads', 'মানুষ মনে মনে জিনিসগুলো কীভাবে ভাগ করেন'], wrong: [['Which colour they like', 'কোন রং তাঁদের পছন্দ'], ['How fast the app is', 'অ্যাপ কত দ্রুত']], why: ['And you learn their words as well.', 'সঙ্গে তাঁদের নিজেদের শব্দগুলোও জানা যায়।'] },
                { q: ['What do you show in a tree test?', 'Tree test-এ কী দেখানো হয়?'], right: ['Only the words of the menu', 'শুধু মেনুর শব্দগুলো'], wrong: [['The finished design', 'তৈরি ডিজাইন'], ['A video', 'একটি ভিডিও']], why: ['So you test the structure and not the look.', 'তাহলে পরীক্ষা হয় সাজানোর, দেখতে কেমন তার নয়।'] },
            ] },
        { id: 'user-flow', title: ['Draw the way, then remove steps', 'পথটি আঁকুন, তারপর ধাপ কমান'], min: 25,
            idea: [
                ['A user flow is a map from the wish to "done": each screen a box, each decision a diamond. Also draw the wrong turns: password forgotten, card refused, bus full. In a happy drawing with one straight line, the real trouble is missing.', 'User flow হলো ইচ্ছা থেকে “হয়ে গেছে” পর্যন্ত একটি ম্যাপ: প্রতিটি পর্দা একটি বাক্স, প্রতিটি সিদ্ধান্ত একটি হীরার আকার। ভুল মোড়গুলোও আঁকুন: পাসওয়ার্ড ভুলে গেছেন, কার্ড কাজ করছে না, বাসে সিট নেই। সোজা একটি লাইনের সুখী ছবিতে আসল ঝামেলাগুলোই বাদ পড়ে।'],
                ['Now ask at each box: what would happen without it? Can we know this already? Can it come later? An account before buying is the classic: many people leave there, although a phone number would do. But do not only count screens. Two easy ones can be better than one crowded one.', 'এবার প্রতিটি বাক্সের সামনে জিজ্ঞেস করুন: এটি না থাকলে কী হতো? এই তথ্য কি আগেই জানা? পরে নিলে চলে? কেনার আগেই অ্যাকাউন্ট খুলতে বলা সবচেয়ে চেনা উদাহরণ: অনেকে সেখানেই চলে যান, অথচ একটি ফোন নম্বরই যথেষ্ট ছিল। তবে শুধু পর্দার সংখ্যা গুনবেন না। গাদাগাদি একটির চেয়ে সহজ দুটি পর্দা ভালো হতে পারে।'],
            ],
            example: { code: `Before (9)                         After (5)
open -> register -> email code     open
-> search -> bus -> seat           -> search (last trip offered)
-> passenger form -> pay           -> bus and seat
-> ticket                          -> phone number and pay
                                   -> ticket (+ "save my data?")
wrong turns that were drawn
seat taken meanwhile -> offer the nearest one, keep the rest
payment unclear      -> "we are checking", no second payment`,
                note: ['The account is offered at the end, when the person has a reason to want it.', 'অ্যাকাউন্টের কথা আসে সবার শেষে, যখন মানুষটির সেটি চাওয়ার একটি কারণ আছে।'] },
            mistakes: [['Drawing only the way on which everything works.', 'শুধু সবকিছু ঠিকঠাক চলার পথটি আঁকা।'], ['Hiding costs until the last step to keep the flow "short".', 'পথ “ছোট” দেখাতে খরচের কথা শেষ ধাপ পর্যন্ত লুকিয়ে রাখা।']],
            task: ['Draw how someone books a doctor in an existing app, with three wrong turns. Remove or move three steps and explain why.', 'চালু একটি অ্যাপে ডাক্তারের সময় নেওয়ার পথটি আঁকুন, তিনটি ভুল মোড়সহ। তারপর তিনটি ধাপ বাদ দিন বা সরান, আর কারণ লিখুন।'], link: 'chflow',
            quiz: [
                { q: ['What do beginners often leave out of a flow?', 'নতুনরা flow আঁকতে গিয়ে প্রায়ই কী বাদ দেন?'], right: ['The wrong turns', 'ভুল মোড়গুলো'], wrong: [['The logo', 'Logo'], ['The first screen', 'প্রথম পর্দা']], why: ['That is where people get lost.', 'মানুষ তো হারিয়ে যান সেখানেই।'] },
                { q: ['When is the best moment to offer an account in a ticket app?', 'টিকিটের অ্যাপে অ্যাকাউন্ট খোলার কথা কখন বলা সবচেয়ে ভালো?'], right: ['After the ticket was bought', 'টিকিট কেনা হয়ে গেলে'], wrong: [['Before the first search', 'প্রথম খোঁজার আগেই'], ['In a letter', 'চিঠি পাঠিয়ে']], why: ['Now it helps: no typing next time.', 'এখন এর লাভ আছে: পরের বার আর টাইপ করতে হবে না।'] },
            ] },
        { id: 'labels-words', title: ['Words are part of the design', 'শব্দও ডিজাইনের অংশ'], min: 20,
            idea: [
                ['A button is a promise. "Submit" promises nothing. "Pay 320 taka" tells exactly what happens now. Begin with a verb, name the thing, and use the same word everywhere: do not call it "ticket" here and "booking" there. In Bangla too, take the word people really say, not the one from the dictionary.', 'বোতাম হলো একটি প্রতিশ্রুতি। “জমা দিন” কিছুই বলে না। “৩২০ টাকা দিন” ঠিক বলে দেয় এখন কী হবে। কী কাজ তা দিয়ে লিখুন, জিনিসটির নাম বলুন, আর সবখানে একই শব্দ রাখুন: এক জায়গায় “টিকিট”, আরেক জায়গায় “বুকিং” নয়। বাংলাতেও নিন মানুষের মুখের শব্দ, অভিধানের শব্দ নয়।'],
                ['Before a dangerous step, let the buttons carry the answer. "Are you sure? Yes / No" makes people think twice about what yes means. "Delete 12 photos / Keep them" needs no thinking. And write short. People scan, they do not read, least of all in a bus.', 'বিপজ্জনক কাজের আগে উত্তরটি বোতামেই লিখে দিন। “আপনি কি নিশ্চিত? হ্যাঁ / না” দেখলে ভাবতে হয় হ্যাঁ মানে কী। “১২টি ছবি মুছুন / রেখে দিন” দেখলে ভাবতে হয় না। আর ছোট করে লিখুন। মানুষ চোখ বোলান, পড়েন না, চলন্ত বাসে তো একেবারেই না।'],
            ],
            example: { code: `Before                         After
Submit                         Send application
Invalid input                  The phone number needs 11 digits
Session terminated             You were away for a while. Sign in again,
                               your text is saved.
Are you sure? Yes / No         Cancel this trip?  [Cancel trip] [Keep it]
Utilise the search facility    Search`,
                note: ['In the fourth line "Cancel" alone would be a trap: cancel the trip or the question?', 'চতুর্থ লাইনে শুধু “বাতিল” লিখলে ফাঁদ হতো: যাত্রা বাতিল, নাকি প্রশ্নটি?'] },
            mistakes: [['Making a joke in an error message. The person has just lost something.', 'ভুলের বার্তায় মজা করা। মানুষটি তো এইমাত্র কিছু হারিয়েছেন।'], ['Translating word by word. Let a person say it again in their own words.', 'এক এক শব্দ ধরে অনুবাদ করা। একজন মানুষকে নিজের ভাষায় কথাটি আবার বলতে দিন।']],
            task: ['Collect ten labels from Bangla apps that sound strange. Rewrite each as you would say it to your aunt.', 'বাংলা অ্যাপ থেকে শুনতে অদ্ভুত এমন দশটি লেখা জোগাড় করুন। প্রতিটি এমনভাবে লিখুন, যেভাবে আপনার খালাকে বলতেন।'], link: 'nnbasics',
            quiz: [
                { q: ['Which button is best at the end of a payment?', 'টাকা দেওয়ার শেষে কোন বোতামটি সবচেয়ে ভালো?'], right: ['Pay 320 taka', '৩২০ টাকা দিন'], wrong: [['OK', 'OK'], ['Submit', 'জমা দিন']], why: ['It says what happens and how much.', 'কী হবে আর কত টাকা, দুটিই বলা আছে।'] },
                { q: ['"Are you sure? Yes / No" before deleting. What is better?', 'মোছার আগে লেখা “আপনি কি নিশ্চিত? হ্যাঁ / না”। এর চেয়ে ভালো কোনটি?'], right: ['Delete 12 photos / Keep them', '১২টি ছবি মুছুন / রেখে দিন'], wrong: [['Yes / Yes', 'হ্যাঁ / হ্যাঁ'], ['Continue / Next', 'এগিয়ে যান / পরে']], why: ['The buttons themselves say what they do.', 'বোতামই বলে দেয় সেটি চাপলে কী হবে।'] },
            ] },
    ],
    interface: [
        { id: 'wireframe', title: ['Grey boxes and real words', 'ধূসর বাক্স আর আসল লেখা'], min: 25,
            idea: [
                ['A wireframe is a screen without make-up. With it the talk is about order and content: what comes first, what is missing? As soon as you add colour, everyone talks about the colour. Draw three different versions in fifteen minutes, because the first idea is rarely the best one.', 'Wireframe হলো সাজগোজ ছাড়া পর্দা। এটি নিয়ে বসলে কথা হয় ক্রম আর বিষয় নিয়ে: কোনটি আগে, কী বাদ পড়েছে? রং দিলেই সবাই রং নিয়ে কথা বলতে শুরু করেন। পনেরো মিনিটে তিন রকম আঁকুন, কারণ প্রথম ভাবনাটি খুব কমই সেরা হয়।'],
                ['Use real words from the beginning. "Lorem ipsum" always fits, real life does not: a name with 34 letters, a price of 1,24,500 taka, a Bangla title that needs a third line. A layout that survives these three is a good layout.', 'শুরু থেকেই আসল লেখা বসান। “Lorem ipsum” সব জায়গাতেই মানিয়ে যায়, বাস্তব মানায় না: ৩৪ অক্ষরের একটি নাম, ১,২৪,৫০০ টাকার একটি দাম, এমন একটি বাংলা শিরোনাম যার তিন লাইন লাগে। যে সাজানো এই তিনটিতেও টিকে যায়, সেটিই ভালো।'],
            ],
            example: { code: `+------------------------------+
| < Dhaka to Sylhet, Fri 14 Mar|
|------------------------------|
| 07:30  Shyamoli    820 taka  |   what people compare first
| 5 h 30 min      12 seats     |
|------------------------------|
| 08:15  Mohammad Abdul Karim..|   longest name: cut, not broken
| 6 h             2 seats left |
|------------------------------|
| [ Filter ]      [ Sort: time]|   near the thumb
+------------------------------+`,
                note: ['The time stands first, because in the interviews everyone began with "when".', 'সময় সবার আগে, কারণ সাক্ষাৎকারে সবাই কথা শুরু করেছেন “কখন” দিয়ে।'] },
            mistakes: [['Polishing the first idea for three days.', 'প্রথম ভাবনাটিই তিন দিন ধরে ঘষামাজা করা।'], ['Drawing for a big monitor when most people come with a small phone.', 'বেশির ভাগ মানুষ ছোট ফোনে আসেন, অথচ বড় মনিটরের জন্য আঁকা।']],
            task: ['Draw three clearly different versions of a "results" screen for your college. Show them to two people and ask what they see first.', 'আপনার কলেজের “ফলাফল” পর্দার স্পষ্ট তিন রকম সংস্করণ আঁকুন। দুজনকে দেখান, আর জিজ্ঞেস করুন তাঁদের চোখ আগে কোথায় যায়।'], link: 'figma',
            quiz: [
                { q: ['Why leave colour out of a wireframe?', 'Wireframe-এ রং রাখা হয় না কেন?'], right: ['So that people talk about content and order', 'যেন কথা হয় বিষয় আর ক্রম নিয়ে'], wrong: [['Colour is expensive', 'রঙের খরচ বেশি'], ['Screens have no colour', 'পর্দায় রং থাকে না']], why: ['Colour pulls the discussion away.', 'রং আলোচনাকে অন্য দিকে নিয়ে যায়।'] },
                { q: ['With what do you test a layout?', 'সাজানো ঠিক আছে কি না, কী দিয়ে পরীক্ষা করবেন?'], right: ['The longest name and the biggest number', 'সবচেয়ে লম্বা নাম আর সবচেয়ে বড় সংখ্যা দিয়ে'], wrong: [['Only short words', 'শুধু ছোট ছোট শব্দ দিয়ে'], ['Empty boxes', 'ফাঁকা বাক্স দিয়ে']], why: ['Real content is what breaks a screen.', 'পর্দা ভাঙে আসল লেখাতেই।'] },
            ] },
        { id: 'spacing-touch', title: ['Calm distances, big enough fingers', 'গোছানো ফাঁকা জায়গা, আঙুলের মতো বড় বোতাম'], min: 25,
            idea: [
                ['Use a small set of distances: 4, 8, 16, 24, 32. Then different screens look related, and you stop wondering between 13 and 14. The distance also carries meaning: what belongs together stands close, what does not stands apart. If the gap inside a card is as big as the gap between cards, the eye gets lost.', 'ফাঁকা জায়গার মাপ অল্প কয়েকটিতে রাখুন: 4, 8, 16, 24, 32। তাহলে আলাদা পর্দাগুলোও এক পরিবারের মনে হয়, আর 13 নাকি 14, তা নিয়ে ভাবতে হয় না। ফাঁকা জায়গা কথাও বলে: যা একসঙ্গের তা কাছে, যা আলাদা তা দূরে। কার্ডের ভেতরের ফাঁকা আর দুই কার্ডের মাঝের ফাঁকা সমান হলে চোখ গুলিয়ে ফেলে।'],
                ['Fingers are wide and buses shake. Apple advises 44 points for a control, Google 48 dp; WCAG 2.2 demands at least 24 CSS pixels or enough distance around. The visible icon can be smaller if the touchable area is big. And put important buttons where the thumb reaches: below, not at the top corner.', 'আঙুল চওড়া, আর বাস ঝাঁকুনি দেয়। Apple বোতামের জন্য 44 point রাখতে বলে, Google 48 dp। WCAG 2.2 চায় অন্তত 24 CSS pixel, বা চারপাশে যথেষ্ট ফাঁকা। চোখে দেখা চিহ্নটি ছোট হতে পারে, যদি ছোঁয়ার জায়গাটি বড় থাকে। আর জরুরি বোতাম রাখুন বুড়ো আঙুলের নাগালে: নিচে, ওপরের কোনায় নয়।'],
            ],
            example: { code: `Bad                           Good
title                         title
   12                            4      close: they belong together
subtitle                      subtitle
   12                            16
price                         price
   12                            24     far: a new thing begins
next card                     next card

icon 24 x 24, touch area 48 x 48:
   12 space on each side        (48 - 24) / 2 = 12`,
                note: ['On the left everything is equally far away, so nothing belongs to anything.', 'বাঁ পাশে সবকিছু সমান দূরে, তাই কোনটি কার সঙ্গে বোঝা যায় না।'] },
            mistakes: [['Placing "Delete" directly beside "Save".', '“মুছুন” বোতামটি ঠিক “রাখুন”-এর পাশে বসানো।'], ['Checking the design only on your own big screen.', 'ডিজাইনটি শুধু নিজের বড় পর্দাতেই দেখা।']],
            task: ['Rebuild a crowded card from an app with only the distances 4, 8, 16 and 24. Show both to someone for five seconds: what do they remember?', 'কোনো অ্যাপের গাদাগাদি একটি কার্ড শুধু 4, 8, 16 আর 24 মাপে আবার বানান। দুটিই একজনকে পাঁচ সেকেন্ড করে দেখান, কোনটি থেকে কী মনে থাকল জিজ্ঞেস করুন।'], link: 'target',
            quiz: [
                { q: ['An icon is 20 wide, the touch area should be 48. How much space on each side?', 'চিহ্নটি 20 চওড়া, ছোঁয়ার জায়গা হবে 48। প্রতি পাশে কত ফাঁকা?'], right: '14', wrong: ['28', '24'], why: ['48 - 20 = 28, shared by two sides.', '48 থেকে 20 বাদ দিলে 28, দুই পাশে সমান ভাগ।'] },
                { q: ['How do you show that two things belong together?', 'দুটি জিনিস একসঙ্গের, এটি কীভাবে বোঝাবেন?'], right: ['Put them close to each other', 'কাছাকাছি রেখে'], wrong: [['Make both red', 'দুটিকেই লাল করে'], ['Put them on two pages', 'দুই পেজে রেখে']], why: ['Closeness works even without lines and boxes.', 'দাগ বা বাক্স ছাড়াই কাছে থাকাটুকু কাজ করে।'] },
            ] },
        { id: 'components', title: ['Build the button once', 'বোতামটি একবারই বানান'], min: 25,
            idea: [
                ['If you draw a button on each of 40 screens, you will have 40 slightly different buttons. A component is one original with copies. Change the original, and all copies follow. In Figma it can have variants: size, kind, state. Auto layout lets it grow with the text, also with a long Bangla word.', '৪০টি পর্দায় আলাদা করে বোতাম আঁকলে শেষে ৪০ রকম একটু একটু আলাদা বোতাম হয়। Component হলো একটি আসল আর তার অনেক কপি। আসলটি বদলালে সব কপি বদলে যায়। Figma-তে এর কয়েকটি রূপ রাখা যায়: মাপ, ধরন, অবস্থা। Auto layout থাকলে লেখার সঙ্গে বোতামও বড় হয়, লম্বা বাংলা শব্দেও।'],
                ['Think of all states: normal, under the mouse, pressed, reached by keyboard, off, loading. The one for the keyboard is the most forgotten and for some people the most important. AI tools can now draft whole screens in a minute. Use them for first ideas, and check spacing, states and words yourself.', 'সব অবস্থার কথা ভাবুন: স্বাভাবিক, মাউস ওপরে, চাপা, keyboard দিয়ে পৌঁছানো, বন্ধ, আর লোড হচ্ছে। Keyboard-এরটি সবচেয়ে বেশি বাদ পড়ে, অথচ কারও কারও জন্য সেটিই সবচেয়ে জরুরি। AI টুল এখন এক মিনিটেই পুরো পর্দার খসড়া দিতে পারে। প্রথম ভাবনার জন্য ব্যবহার করুন, কিন্তু ফাঁকা জায়গা, অবস্থা আর লেখা নিজে দেখে নিন।'],
            ],
            example: { code: `Button
kind    main | second | danger
size    small 40 | normal 48
state   normal, hover, pressed, focus, off, loading

3 kinds x 2 sizes x 6 states = 36 pictures from one original

text    "Pay 320 taka"            grows with the text
        "পরিশোধ নিশ্চিত করুন"      still fits, 16 left and right`,
                note: ['Without variants you would look after 36 separate drawings.', 'এভাবে রূপ না বানালে ৩৬টি আলাদা ছবি সামলাতে হতো।'] },
            mistakes: [['Breaking a copy off the original because of one small wish.', 'ছোট একটি ইচ্ছার জন্য কপিটিকে আসল থেকে আলাদা করে ফেলা।'], ['Making 15 kinds of buttons, so that nobody knows which to use.', '১৫ রকম বোতাম বানানো, যেন কোনটি কোথায় দিতে হবে কেউ না বোঝেন।']],
            task: ['Build a button in Figma with two kinds and five states, using auto layout. Test it with the shortest and the longest text.', 'Figma-তে auto layout দিয়ে দুই ধরন আর পাঁচ অবস্থার একটি বোতাম বানান। সবচেয়ে ছোট আর সবচেয়ে লম্বা লেখা দিয়ে পরীক্ষা করুন।'], link: 'figmaedu',
            quiz: [
                { q: ['You change the original of a component. What happens to the copies?', 'Component-এর আসলটি বদলালেন। কপিগুলোর কী হবে?'], right: ['They change too', 'সেগুলোও বদলে যাবে'], wrong: [['Nothing', 'কিছুই হবে না'], ['They are deleted', 'মুছে যাবে']], why: ['That is the whole point of a component.', 'Component বানানোর আসল লাভ তো এটিই।'] },
                { q: ['Which state is forgotten most often?', 'কোন অবস্থাটির কথা সবচেয়ে বেশি ভুলে যাওয়া হয়?'], right: ['Reached by keyboard (focus)', 'Keyboard দিয়ে পৌঁছানো (focus)'], wrong: [['Normal', 'স্বাভাবিক'], ['The text', 'লেখা']], why: ['Mouse users never see it.', 'যাঁরা মাউস ব্যবহার করেন, তাঁরা এটি কখনো দেখেন না।'] },
            ] },
    ],
    forms: [
        { id: 'fewer-fields', title: ['Every field costs you people', 'প্রতিটি ঘরে কিছু মানুষ হারিয়ে যান'], min: 20,
            idea: [
                ['Take each field and ask: who uses this answer, and for what? "Marketing might need it one day" is not an answer. Asking for the birthday to book a bus makes people suspicious. What remains goes in the order of a normal talk, easy things first, in one column.', 'প্রতিটি ঘর ধরে জিজ্ঞেস করুন: এই উত্তরটি কে ব্যবহার করবেন, আর কী কাজে? “মার্কেটিংয়ের হয়তো একদিন লাগবে”, এটি উত্তর নয়। বাসের টিকিটে জন্মতারিখ চাইলে মানুষের সন্দেহ হয়। যা থেকে যায়, তা সাজান স্বাভাবিক কথাবার্তার ক্রমে, সহজগুলো আগে, এক কলামে।'],
                ['Labels stay above the field. A grey text inside it vanishes when you type, and then nobody knows what was asked. Use the right keyboard on the phone: numbers for numbers. And accept what people type: "01711-223344", with spaces or +880, is a computer\'s problem, not theirs.', 'ঘরের নাম থাকবে ঘরের ওপরে। ভেতরের ধূসর লেখা টাইপ করলেই উধাও হয়, তখন কী চাওয়া হয়েছিল কেউ জানেন না। ফোনে ঠিক keyboard দিন: সংখ্যার জন্য সংখ্যা। আর মানুষ যেভাবে লেখেন সেভাবেই নিন: “01711-223344”, মাঝে ফাঁকা বা +880, এগুলো সামলানো কম্পিউটারের কাজ, মানুষের নয়।'],
            ],
            example: { code: `Doctor's appointment
before 11 fields                    after 4 fields
first name, last name        ->     Name
father's name                       (nobody could say why)
birth date                   ->     Age of the patient
email, email again                  (removed)
phone                        ->     Phone (we send the time by SMS)
address, city, postcode             (asked in the clinic)
problem                      ->     What is wrong? (may stay empty)`,
                note: ['In brackets stands why the phone is needed. One short reason brings more honest answers.', 'ফোন নম্বর কেন লাগবে, তা bracket-এ লেখা। ছোট একটি কারণ বললে মানুষ সত্যি উত্তর দেন।'] },
            mistakes: [['Marking required fields only with a red colour.', 'আবশ্যক ঘর বোঝাতে শুধু লাল রং ব্যবহার করা।'], ['Offering a list with 64 districts and no way to type.', '৬৪ জেলার লম্বা তালিকা দেওয়া, টাইপ করার উপায় না রেখে।']],
            task: ['Take a real form with more than ten fields. Write for each who uses the answer. Draw the shortest version that still works.', 'দশটির বেশি ঘর আছে এমন একটি আসল ফর্ম নিন। প্রতিটি উত্তর কে ব্যবহার করেন লিখুন। তারপর কাজ চলে এমন সবচেয়ে ছোট রূপটি আঁকুন।'], link: 'forms',
            quiz: [
                { q: ['Nobody can say who needs the field "father\'s name". What do you do?', '“বাবার নাম” ঘরটি কার লাগে, কেউ বলতে পারছেন না। কী করবেন?'], right: ['Remove it', 'সরিয়ে দেব'], wrong: [['Make it required', 'আবশ্যক করে দেব'], ['Put it first', 'সবার আগে রাখব']], why: ['Each field makes some people give up.', 'প্রতিটি ঘরে কিছু মানুষ হাল ছেড়ে দেন।'] },
                { q: ['Where does the label belong?', 'ঘরের নাম কোথায় থাকবে?'], right: ['Above the field, always visible', 'ঘরের ওপরে, সব সময় দেখা যাবে'], wrong: [['Only inside the field', 'শুধু ঘরের ভেতরে'], ['On the next page', 'পরের পেজে']], why: ['Text inside disappears when you type.', 'ভেতরের লেখা টাইপ করলেই চলে যায়।'] },
            ] },
        { id: 'kind-errors', title: ['An error message that helps', 'যে ভুলের বার্তা সাহায্য করে'], min: 20,
            idea: [
                ['Three parts: what is wrong, how to repair it, right beside the field. "Invalid input" at the top of the page sends people searching. Keep everything they typed, also the wrong part, so they can correct one digit and not write all eleven again.', 'তিনটি অংশ লাগে: কী ভুল, কীভাবে ঠিক করবেন, আর বার্তাটি ঠিক ঘরের পাশে। পেজের মাথায় “Invalid input” লিখলে মানুষ খুঁজতে থাকেন। যা লিখেছেন সব রেখে দিন, ভুলটুকুও, যেন এগারোটি অঙ্ক আবার না লিখে একটি অঙ্ক বদলালেই হয়।'],
                ['The moment matters too. Do not shout while someone is still typing the third digit. Wait until they leave the field. Better still, prevent the error: offer the days on which the doctor is there, instead of letting people pick Friday and refusing it afterwards.', 'কখন বলছেন, সেটিও জরুরি। তৃতীয় অঙ্কটি টাইপ করার সময়ই চেঁচাবেন না। ঘর ছেড়ে যাওয়া পর্যন্ত অপেক্ষা করুন। তার চেয়েও ভালো হলো ভুল হতে না দেওয়া: মানুষকে শুক্রবার বেছে নিতে দিয়ে পরে “হবে না” না বলে, ডাক্তার যেদিন আছেন শুধু সেই দিনগুলো দেখান।'],
            ],
            example: { code: `Phone
[ 0171122334                 ]
(!) This number has 10 digits. It needs 11, for example 01711223344.

Date
before   any day, then "Doctor not available on this date"
after    Sat 15   Mon 17   Wed 19      only days that work

Screen reader hears:  "Phone, edit, invalid, this number has
                       10 digits, it needs 11"`,
                note: ['The sign (!) and the words work without red. The screen reader needs the message tied to the field.', '(!) চিহ্ন আর লেখা লাল রং ছাড়াও কাজ করে। আর screen reader-এর জন্য বার্তাটি ঘরের সঙ্গে জোড়া থাকতে হয়।'] },
            mistakes: [['Emptying the whole form after one error.', 'একটি ভুলের জন্য পুরো ফর্ম খালি করে দেওয়া।'], ['Showing errors one at a time, so that people press the button five times.', 'একবারে একটি করে ভুল দেখানো, ফলে পাঁচবার বোতাম চাপতে হয়।']],
            task: ['Collect five error messages from sites. Rewrite each with the three parts and say how it could have been prevented.', 'বিভিন্ন সাইট থেকে পাঁচটি ভুলের বার্তা জোগাড় করুন। তিনটি অংশ রেখে প্রতিটি আবার লিখুন, আর ভুলটি আগে থেকেই কীভাবে ঠেকানো যেত বলুন।'], link: 'forms',
            quiz: [
                { q: ['When should an error for a phone number appear?', 'ফোন নম্বরের ভুল কখন দেখানো উচিত?'], right: ['When the person leaves the field', 'মানুষটি ঘর ছেড়ে গেলে'], wrong: [['At the first digit', 'প্রথম অঙ্ক লিখতেই'], ['A day later', 'এক দিন পরে']], why: ['While typing, the number is always too short.', 'টাইপ করার সময় তো নম্বর ছোটই থাকে।'] },
                { q: ['What happens to the text already typed?', 'আগে যা লেখা হয়েছে তার কী হবে?'], right: ['It stays', 'থেকে যাবে'], wrong: [['It is deleted', 'মুছে যাবে'], ['It is translated', 'অনুবাদ হবে']], why: ['Then only the mistake must be repaired.', 'তাহলে শুধু ভুলটুকু ঠিক করলেই চলে।'] },
            ] },
        { id: 'accessible-design', title: ['Made for everyone, also on a sunny day', 'সবার জন্য, রোদের মধ্যেও'], min: 25,
            idea: [
                ['Accessibility helps people who cannot see, hear, or move well. It also helps you: in the sun, with one hand, with a broken screen, at sixty. Four checks find most trouble. Contrast: at least 4.5 to 1 for normal text, 3 to 1 for large text and for signs. Not by colour alone. Everything by keyboard. A name for every picture and button.', 'Accessibility তাঁদের সাহায্য করে, যাঁরা ভালো দেখতে, শুনতে বা নড়তে পারেন না। আপনাকেও করে: রোদে, এক হাতে, ভাঙা পর্দায়, ষাট বছর বয়সে। চারটি পরীক্ষাতেই বেশির ভাগ সমস্যা ধরা পড়ে। Contrast: সাধারণ লেখায় অন্তত 4.5 : 1, বড় লেখা আর চিহ্নে 3 : 1। শুধু রং দিয়ে কিছু বোঝানো নয়। সবকিছু keyboard দিয়ে করা যায়। আর প্রতিটি ছবি ও বোতামের একটি নাম আছে।'],
                ['Do not leave it to the end. Light grey on white looks elegant in Figma, and changing it after 40 screens hurts. Test it yourself: put the mouse away and use Tab, then switch on the screen reader of your phone (TalkBack or VoiceOver) and book something with your eyes closed.', 'এটি শেষের জন্য ফেলে রাখবেন না। সাদার ওপর হালকা ধূসর Figma-তে সুন্দর লাগে, কিন্তু ৪০টি পর্দার পরে সেটি বদলানো কষ্টের। নিজেই পরীক্ষা করুন: মাউস সরিয়ে শুধু Tab দিয়ে চলুন, তারপর ফোনের screen reader (TalkBack বা VoiceOver) চালু করে চোখ বন্ধ রেখে কিছু একটা বুক করুন।'],
            ],
            example: { code: `Grey text on white (#FFFFFF)
#999999   2.8 : 1    fails for text
#767676   4.5 : 1    just enough
#595959   7.0 : 1    comfortable

Not by colour alone
before   green dot / red dot
after    "Free" with tick   /   "Taken" with cross

Icon button     looks: (magnifying glass)   name: "Search buses"`,
                note: ['Without the name the screen reader only says "button". Which one of nine?', 'নাম না থাকলে screen reader শুধু বলে “বোতাম”। নয়টির মধ্যে কোনটি?'] },
            mistakes: [['Removing the frame around the element reached by keyboard, because it looks ugly.', 'দেখতে খারাপ লাগে বলে keyboard-এর focus-এর দাগটি তুলে দেওয়া।'], ['Adding an "accessibility mode" instead of making the normal design good.', 'মূল ডিজাইন ভালো না করে আলাদা একটি “accessibility mode” বসানো।']],
            task: ['Use an app you know with your eyes closed for ten minutes. Write the three moments when you were lost.', 'চেনা একটি অ্যাপ দশ মিনিট চোখ বন্ধ করে ব্যবহার করুন। যে তিন মুহূর্তে হারিয়ে গেলেন, লিখুন।'], link: 'a11y',
            quiz: [
                { q: ['What contrast does normal text need at least?', 'সাধারণ লেখার contrast অন্তত কত হতে হবে?'], right: '4.5 : 1', wrong: ['3 : 1', '1 : 1'], why: ['3 to 1 is enough only for large text.', '3 : 1 শুধু বড় লেখার জন্য যথেষ্ট।'] },
                { q: ['Free seats are green, taken ones red. What is missing?', 'ফাঁকা সিট সবুজ, নেওয়া সিট লাল। কী নেই?'], right: ['A sign or word besides the colour', 'রঙের পাশাপাশি একটি চিহ্ন বা শব্দ'], wrong: [['A third colour', 'তৃতীয় একটি রং'], ['Music', 'গান']], why: ['Some people cannot tell red from green.', 'কেউ কেউ লাল আর সবুজ আলাদা করতে পারেন না।'] },
            ] },
    ],
    testing: [
        { id: 'prototype-level', title: ['As real as the question needs', 'প্রশ্নের যতটুকু লাগে, ততটুকু আসল'], min: 20,
            idea: [
                ['A prototype is a question that people can touch. Is the order right? Paper is enough. Do they understand the words? Simple grey screens with links. Does the movement feel good? Then you need a polished one. The more beautiful it is, the more people praise, and the less they criticise.', 'Prototype হলো এমন একটি প্রশ্ন, যা মানুষ ছুঁয়ে দেখতে পারেন। ধাপের ক্রম ঠিক আছে? কাগজই যথেষ্ট। শব্দগুলো বোঝা যায়? লিংকসহ সাধারণ ধূসর পর্দা। নড়াচড়া কেমন লাগে? তখন লাগে ঘষামাজা করা একটি। যত সুন্দর হয়, মানুষ তত প্রশংসা করেন, আর তত কম সমালোচনা করেন।'],
                ['Build only the ways that your tasks need, plus one or two wrong turns. Fill it with believable data, not "User 1". And be ready to throw it away. If you worked on it for three weeks, you will defend it instead of listening.', 'বানান শুধু সেই পথগুলো, যা আপনার কাজগুলোর জন্য লাগে, সঙ্গে দু-একটি ভুল মোড়। ভেতরে রাখুন বিশ্বাস করার মতো তথ্য, “User 1” নয়। আর ফেলে দেওয়ার জন্য তৈরি থাকুন। তিন সপ্তাহ ধরে বানালে আপনি শোনার বদলে সেটির পক্ষে তর্ক করবেন।'],
            ],
            example: { code: `Question                              Prototype       Time
Is the order of steps right?          paper           1 hour
Do people find "cancel"?              grey, linked    half a day
Do they trust the payment page?       polished        2 days
Is it quick on an old phone?          real code       a week

Task "cancel the trip" needs 4 screens, not 40.`,
                note: ['The last question cannot be answered in Figma at all.', 'শেষ প্রশ্নটির উত্তর Figma দিয়ে দেওয়াই যায় না।'] },
            mistakes: [['Making 40 screens when the test uses four.', 'পরীক্ষায় লাগে চারটি, অথচ ৪০টি পর্দা বানানো।'], ['Explaining during the test, "this will work later".', 'পরীক্ষার মাঝে বোঝানো, “এটা পরে কাজ করবে”।']],
            task: ['Write three questions about your own design. For each choose the cheapest prototype that can answer it, and build the first one today.', 'নিজের ডিজাইন নিয়ে তিনটি প্রশ্ন লিখুন। প্রতিটির উত্তর দিতে পারে এমন সবচেয়ে সহজ prototype বেছে নিন, আর প্রথমটি আজই বানান।'], link: 'figma',
            quiz: [
                { q: ['You only want to know if the order of steps is right. What do you build?', 'শুধু জানতে চান ধাপের ক্রম ঠিক কি না। কী বানাবেন?'], right: ['Paper screens', 'কাগজের পর্দা'], wrong: [['The finished app', 'পুরো অ্যাপ'], ['A film', 'একটি ভিডিও']], why: ['It takes an hour and answers the question.', 'এক ঘণ্টা লাগে, আর উত্তরও পাওয়া যায়।'] },
                { q: ['Why can a very polished prototype be bad for a test?', 'খুব ঘষামাজা করা prototype পরীক্ষার জন্য খারাপ হতে পারে কেন?'], right: ['People hesitate to criticise it', 'মানুষ সমালোচনা করতে দ্বিধা করেন'], wrong: [['It is too heavy', 'এটি খুব ভারী'], ['It cannot be opened', 'এটি খোলা যায় না']], why: ['It looks finished, so they stay polite.', 'দেখে মনে হয় কাজ শেষ, তাই তাঁরা ভদ্রতা করেন।'] },
            ] },
        { id: 'run-test', title: ['Give a task and stay silent', 'একটি কাজ দিন, তারপর চুপ থাকুন'], min: 25,
            idea: [
                ['Tell a small story, not a way: "Your mother has a fever. Find a doctor for tomorrow." If you say "press the red button", you test their eyes, not your design. Ask people to think aloud. And say at the beginning: we test the design, not you.', 'পথ নয়, ছোট একটি গল্প বলুন: “আপনার মায়ের জ্বর। কালকের জন্য একজন ডাক্তার খুঁজুন।” “লাল বোতামটি চাপুন” বললে তাঁর চোখের পরীক্ষা হয়, আপনার ডিজাইনের নয়। যা ভাবছেন তা মুখে বলতে বলুন। আর শুরুতেই জানিয়ে দিন: আমরা ডিজাইন পরীক্ষা করছি, আপনাকে নয়।'],
                ['Then comes the hardest part: silence. When they get stuck, count to ten. If they ask "Should I press here?", ask back, "What would you expect?" Do not explain, do not defend, do not sigh. One person speaks with them, another writes down what they do, not only what they say.', 'এরপর সবচেয়ে কঠিন কাজ: চুপ থাকা। আটকে গেলে মনে মনে দশ পর্যন্ত গুনুন। “এখানে চাপব?” জিজ্ঞেস করলে উল্টো জানতে চান, “চাপলে কী হবে মনে হচ্ছে?” বোঝাবেন না, পক্ষ নেবেন না, দীর্ঘশ্বাসও ফেলবেন না। একজন কথা বলবেন, আরেকজন লিখবেন তিনি কী করছেন, শুধু কী বলছেন তা নয়।'],
            ],
            example: { code: `Minute  Did                              Said
0:20    opens the menu, closes it        "hm"
0:45    searches "fever"                 "no doctors?"
1:30    goes back, scrolls twice         "maybe here"
2:10    finds "General medicine"         "ah, that one"
3:00    booked

At the end:  "It was easy, very nice app."
Notes:       fever is not found by search, 1 min 25 s lost`,
                note: ['Believe the left column more than the right one. People are kind.', 'ডানেরটির চেয়ে বাঁয়ের কলামটি বেশি বিশ্বাস করুন। মানুষ তো দয়ালু।'] },
            mistakes: [['Helping after three seconds, because the silence is painful.', 'নীরবতা অস্বস্তির বলে তিন সেকেন্ডেই সাহায্য করে ফেলা।'], ['Asking at the end "Do you like it?" and writing down the yes.', 'শেষে “ভালো লেগেছে?” জিজ্ঞেস করে “হ্যাঁ”-টি লিখে রাখা।']],
            task: ['Write three tasks as small stories for an app of yours or a friend. Test with two people and use the table of the example.', 'নিজের বা বন্ধুর একটি অ্যাপের জন্য ছোট গল্প আকারে তিনটি কাজ লিখুন। দুজনকে দিয়ে পরীক্ষা করুন, আর উদাহরণের মতো টেবিলে লিখুন।'], link: 'moderated',
            quiz: [
                { q: ['Which task is good?', 'কোন কাজটি ভালোভাবে বলা?'], right: ['Your mother has a fever, find a doctor for tomorrow', 'আপনার মায়ের জ্বর, কালকের জন্য ডাক্তার খুঁজুন'], wrong: [['Press the red button', 'লাল বোতামটি চাপুন'], ['Look at our nice app', 'আমাদের সুন্দর অ্যাপটি দেখুন']], why: ['It gives a goal and hides the way.', 'এতে লক্ষ্য বলা আছে, পথ বলা নেই।'] },
                { q: ['The person asks, "Should I click here?" What do you say?', 'মানুষটি জিজ্ঞেস করলেন, “এখানে ক্লিক করব?” কী বলবেন?'], right: ['What would you expect to happen?', 'করলে কী হবে বলে মনে হচ্ছে?'], wrong: [['Yes', 'হ্যাঁ'], ['No, the other one', 'না, অন্যটি']], why: ['Now you hear what they think.', 'তাহলে তাঁর মনে কী আছে তা শোনা যায়।'] },
            ] },
        { id: 'severity', title: ['Which problem do we repair first?', 'কোন সমস্যাটি আগে ঠিক করব?'], min: 20,
            idea: [
                ['After five tests you have 20 findings and time for four. Judge each by three questions. How many people meet it? How badly are they hurt: a second lost, or money lost? Does it happen each time, or do they learn? A rare problem that costs money can stand above a frequent one that only annoys.', 'পাঁচটি পরীক্ষার পরে হাতে থাকে ২০টি সমস্যা, আর সময় চারটির। প্রতিটি বিচার করুন তিন প্রশ্নে। কতজন এর মুখে পড়েন? ক্ষতি কতটা: এক সেকেন্ড গেল, নাকি টাকা গেল? প্রতিবারই হয়, নাকি একবারে শিখে যান? কম ঘটে কিন্তু টাকা যায় এমন সমস্যা, বেশি ঘটে কিন্তু শুধু বিরক্ত করে এমনটির ওপরে থাকতে পারে।'],
                ['A common scale goes from 0, no problem, to 4, catastrophe that must be repaired before release. Let two or three people judge alone and compare. Then report shortly: what we saw, how often, a picture, a suggestion. After the repair test again, for a repair can create something new.', 'প্রচলিত একটি মাপকাঠি যায় ০ থেকে ৪ পর্যন্ত: ০ মানে সমস্যাই নয়, ৪ মানে সর্বনাশ, প্রকাশের আগেই ঠিক করতে হবে। দু-তিনজন আলাদা করে নম্বর দিন, তারপর মেলান। এরপর ছোট করে জানান: কী দেখেছি, কতবার, একটি ছবি, একটি পরামর্শ। ঠিক করার পরে আবার পরীক্ষা করুন, কারণ সমাধানও নতুন সমস্যা আনতে পারে।'],
            ],
            example: { code: `Finding                          People  Harm            Score
paid twice, button gave no sign   1 of 5  money            4
"fever" finds no doctor           4 of 5  1-2 minutes      3
date looks like a title           3 of 5  short doubt      2
icon is a little unclear          2 of 5  none             1

First repair: the button, although only one person met it.`,
                note: ['One of five in a test could be thousands in real life.', 'পরীক্ষায় পাঁচজনের একজন, বাস্তবে তা হাজার হাজার মানুষ হতে পারে।'] },
            mistakes: [['Repairing what is quickest and calling it the most important.', 'যেটি সবচেয়ে তাড়াতাড়ি হয় সেটি সারিয়ে বলা যে সেটিই সবচেয়ে জরুরি।'], ['Sending 40 pages. Nobody reads them.', '৪০ পাতার রিপোর্ট পাঠানো। কেউ পড়েন না।']],
            task: ['Score the findings of your own tests from 0 to 4 and let a friend do the same alone. Where do you differ, and why?', 'নিজের পরীক্ষায় পাওয়া সমস্যাগুলোকে ০ থেকে ৪ নম্বর দিন, আর একজন বন্ধুকে আলাদা করে দিতে বলুন। কোথায় মেলেনি, আর কেন?'], link: 'severity',
            quiz: [
                { q: ['One of five people paid twice. How serious is it?', 'পাঁচজনের একজন দুবার টাকা দিয়ে ফেলেছেন। এটি কতটা গুরুতর?'], right: ['Very: repair it before release', 'খুবই: প্রকাশের আগেই ঠিক করতে হবে'], wrong: [['Not at all, only one person', 'কিছুই না, মাত্র একজন তো'], ['A matter of taste', 'এটি রুচির ব্যাপার']], why: ['The harm is money and trust.', 'এখানে ক্ষতি হয় টাকা আর বিশ্বাসের।'] },
                { q: ['What comes after the repair?', 'ঠিক করার পরে কী করতে হয়?'], right: ['A new test', 'আবার পরীক্ষা'], wrong: [['Nothing', 'কিছুই না'], ['A new logo', 'নতুন logo']], why: ['Only then do you know that it helped.', 'তবেই জানা যায় সমাধানটি কাজ করেছে।'] },
            ] },
    ],
    systems: [
        { id: 'tokens', title: ['Give colours a job, not a number', 'রংকে নম্বর নয়, কাজ দিন'], min: 25,
            idea: [
                ['If 40 screens contain #1B7F5C, a change of colour is a week of searching. A token is a name for a decision. There are two layers: the paint box ("green 600") and the job ("main action", "text on surface"). Screens use only the job. Then one line changes everything.', '৪০টি পর্দায় #1B7F5C লেখা থাকলে রং বদলানো মানে এক সপ্তাহ ধরে খোঁজা। Token হলো একটি সিদ্ধান্তের নাম। এর দুটি স্তর: রঙের বাক্স (“green 600”) আর কাজ (“মূল বোতাম”, “জমিনের ওপরের লেখা”)। পর্দায় ব্যবহার হয় শুধু কাজের নামটি। তাহলে এক লাইন বদলালেই সব বদলে যায়।'],
                ['Not only colours: also distances, corners, letter sizes and speeds. In Figma they are called variables, in code CSS custom properties, and the two should carry the same names. Do not invent a token for each single case. If it is used once, it is not a decision but an exception.', 'শুধু রং নয়, ফাঁকা জায়গা, কোনা, লেখার মাপ আর নড়াচড়ার গতিও। Figma-তে এগুলোর নাম variables, কোডে CSS custom properties, আর দুই জায়গায় একই নাম থাকা উচিত। প্রতিটি একলা ঘটনার জন্য token বানাবেন না। মাত্র একবার ব্যবহার হলে সেটি সিদ্ধান্ত নয়, ব্যতিক্রম।'],
            ],
            example: { code: `Paint box           Job                    Light       Dark
green-600           action                 green-600   green-300
grey-900            text                   grey-900    grey-100
white               surface                white       grey-900
grey-100            surface-raised         white       grey-800

.button { background: var(--action); }     one line, both themes

bad name    --light-green      wrong as soon as it is dark green
good name   --action`,
                note: ['A name that describes the colour lies on the day the colour changes.', 'যে নামে রঙের কথা লেখা, রং বদলানোর দিনেই সেটি মিথ্যা হয়ে যায়।'] },
            mistakes: [['Using the paint box directly in a screen.', 'পর্দায় সরাসরি রঙের বাক্সের নাম ব্যবহার করা।'], ['Creating 200 tokens before the first screen exists.', 'প্রথম পর্দাটি বানানোর আগেই ২০০টি token বানানো।']],
            task: ['Take a small design and give every colour a job. How many jobs do you need? Change the main colour in one place.', 'ছোট একটি ডিজাইন নিয়ে প্রতিটি রংকে একটি কাজ দিন। কয়টি কাজ লাগল? তারপর এক জায়গায় মূল রংটি বদলে দেখুন।'], link: 'chsystem',
            quiz: [
                { q: ['Which token name is good?', 'কোন token-এর নামটি ভালো?'], right: 'text-on-surface', wrong: ['dark-grey-2', 'blue-button-new'], why: ['It names the job, which stays the same in every theme.', 'এটি কাজের নাম, সব theme-এ একই থাকে।'] },
                { q: ['What do screens use?', 'পর্দায় কোনটি ব্যবহার হবে?'], right: ['The name of the job', 'কাজের নাম'], wrong: [['The colour number', 'রঙের নম্বর'], ['The paint box', 'রঙের বাক্স']], why: ['Then a theme can change the value behind it.', 'তাহলে theme পেছনের মানটি বদলে দিতে পারে।'] },
            ] },
        { id: 'dark-theme', title: ['Dark is not inverted', 'Dark মানে উল্টে দেওয়া নয়'], min: 20,
            idea: [
                ['Turn every colour round and you get a negative of a photo. In the light, things that float throw a shadow. In the dark a shadow is invisible, so a raised card becomes a little lighter instead. The background is better a very dark grey than pure black if you want to show such steps.', 'সব রং উল্টে দিলে পাওয়া যায় ছবির negative। আলোতে ভেসে থাকা জিনিস ছায়া ফেলে। অন্ধকারে ছায়া দেখা যায় না, তাই উঁচু কার্ডটিকে একটু হালকা করতে হয়। এমন ধাপ দেখাতে চাইলে পুরো কালোর চেয়ে খুব গাঢ় ধূসর জমিন ভালো।'],
                ['Strong colours glow on dark and tire the eyes, so take a lighter, softer tone of the same colour. Pure white long text also dazzles; a light grey reads better. Check the contrast anew in both themes. Pictures, maps and logos need a look too: a black logo is simply gone.', 'গাঢ় জমিনে কড়া রং জ্বলজ্বল করে আর চোখ ক্লান্ত করে, তাই একই রঙের হালকা, নরম একটি রূপ নিন। লম্বা লেখা পুরো সাদা হলেও চোখে লাগে, হালকা ধূসর পড়তে আরাম। দুই theme-এই contrast নতুন করে মাপুন। ছবি, ম্যাপ আর logo-ও দেখে নিন: কালো logo তো একদম উধাও হয়ে যায়।'],
            ],
            example: { code: `              light       dark
background    #F6F7F9     #121417
card          #FFFFFF     #1C1F24    lighter = higher
menu on top   #FFFFFF     #262A31    even lighter
text          #16181D     #E6E8EC    not pure white
main action   #1B7F5C     #6FD3AC    softer and lighter
text on it    #FFFFFF     #0B2A1F    turned from light to dark`,
                note: ['The last line is often forgotten: white letters on the light green would hardly be readable.', 'শেষ লাইনটির কথা প্রায়ই ভুলে যাওয়া হয়: হালকা সবুজের ওপর সাদা লেখা প্রায় পড়াই যেত না।'] },
            mistakes: [['Choosing the theme for the user and ignoring the setting of the phone.', 'ফোনের সেটিং না মেনে নিজেই theme ঠিক করে দেওয়া।'], ['Checking the dark theme only on one screen.', 'Dark theme শুধু একটি পর্দায় দেখা।']],
            task: ['Give a small design of three screens a dark theme only by changing the values of the tokens. Which screen still breaks, and why?', 'তিন পর্দার ছোট একটি ডিজাইনে শুধু token-এর মান বদলে dark theme দিন। কোন পর্দাটি তবু ভাঙে, আর কেন?'], link: 'material',
            quiz: [
                { q: ['How do you show in the dark that a card is raised?', 'Dark theme-এ কার্ডটি উঁচু, তা কীভাবে দেখাবেন?'], right: ['It becomes a little lighter', 'একটু হালকা রং দিয়ে'], wrong: [['A bigger shadow', 'আরও বড় ছায়া দিয়ে'], ['It becomes darker', 'আরও গাঢ় করে']], why: ['Shadows cannot be seen on dark.', 'গাঢ় জমিনে ছায়া দেখা যায় না।'] },
                { q: ['What happens to a strong green on a dark background?', 'গাঢ় জমিনে কড়া সবুজকে কী করবেন?'], right: ['Take a lighter, softer tone', 'হালকা, নরম একটি রূপ নেব'], wrong: [['Make it stronger', 'আরও কড়া করব'], ['Leave it as it is', 'যেমন আছে তেমনই রাখব']], why: ['Strong colours seem to glow and tire the eyes.', 'কড়া রং জ্বলজ্বল করে, চোখ ক্লান্ত হয়।'] },
            ] },
        { id: 'motion-contract', title: ['Movement with a reason, components with rules', 'কারণ থাকলে নড়াচড়া, নিয়ম থাকলে component'], min: 20,
            idea: [
                ['Movement should answer a question: where did this come from, what has changed, is it still working? A basket that wobbles shortly says "added". Keep it short, about 150 to 300 milliseconds for small things. Who sees it twenty times a day does not want to wait for beauty.', 'নড়াচড়া একটি প্রশ্নের উত্তর দেবে: এটি কোথা থেকে এল, কী বদলাল, এখনো কি কাজ চলছে? ঝুড়িটি একটু নড়ে উঠলে বোঝা যায় “যোগ হয়েছে”। ছোট রাখুন, ছোট জিনিসের জন্য প্রায় ১৫০ থেকে ৩০০ millisecond। যিনি দিনে বিশবার দেখেন, তিনি সৌন্দর্যের জন্য অপেক্ষা করতে চান না।'],
                ['Some people get dizzy from big movements. Phones have a setting for "reduce motion"; respect it and use a soft fade instead. Write such rules into the page of each component: what it is for, what may be changed, all its states, how it behaves with a keyboard, and when to use something else.', 'বড় নড়াচড়ায় কারও কারও মাথা ঘোরে। ফোনে “reduce motion” নামে একটি সেটিং আছে। সেটি মানুন, আর তার বদলে আলতো করে ফুটে ওঠা ব্যবহার করুন। এমন নিয়মগুলো প্রতিটি component-এর পাতায় লিখুন: এটি কীসের জন্য, কী বদলানো যাবে, সব অবস্থা, keyboard-এ কেমন চলে, আর কখন অন্যটি ব্যবহার করতে হবে।'],
            ],
            example: { code: `Component: message at the bottom ("Saved")
for        short confirmation, nothing to decide
not for    errors, or anything that must be read
stays      5 s, longer while touched, never blocks a button
moves      up 16, 200 ms, slows down at the end
reduced    fades in, no movement
reader     announced politely, does not take the focus
may change text up to 2 lines, one action such as "Undo"`,
                note: ['The line "not for" prevents more mistakes than all the others together.', '“not for” লাইনটি বাকি সবগুলোর চেয়ে বেশি ভুল ঠেকায়।'] },
            mistakes: [['Letting every element of a page fly in one after the other.', 'পেজের প্রতিটি জিনিস একে একে উড়ে আসতে দেওয়া।'], ['Building a component and explaining it to nobody.', 'Component বানিয়ে কাউকে তার নিয়ম না জানানো।']],
            task: ['Write such a page for a date picker. Give it to a developer or friend and ask which question is still open.', 'তারিখ বাছার একটি component-এর জন্য এমন একটি পাতা লিখুন। একজন ডেভেলপার বা বন্ধুকে দিন, আর জিজ্ঞেস করুন কোন প্রশ্নটি রয়ে গেছে।'], link: 'chsystem',
            quiz: [
                { q: ['What is a good reason for movement?', 'নড়াচড়ার ভালো কারণ কোনটি?'], right: ['It shows what has changed', 'কী বদলেছে তা দেখায়'], wrong: [['The page is boring', 'পেজটি একঘেয়ে'], ['Others do it', 'অন্যরাও করে']], why: ['Without a reason it only costs time.', 'কারণ না থাকলে শুধু সময় নষ্ট।'] },
                { q: ['The phone is set to "reduce motion". What do you do?', 'ফোনে “reduce motion” চালু। কী করবেন?'], right: ['Use a soft fade', 'আলতো করে ফুটে ওঠা ব্যবহার করব'], wrong: [['Ignore it', 'পাত্তা দেব না'], ['Move more slowly', 'আরও ধীরে নড়াব']], why: ['Big movements make some people dizzy.', 'বড় নড়াচড়ায় কারও কারও মাথা ঘোরে।'] },
            ] },
    ],
    ethics: [
        { id: 'deceptive-patterns', title: ['Tricks that work, until people notice', 'যে কৌশল কাজ করে, যতদিন না মানুষ টের পান'], min: 20,
            idea: [
                ['An insurance is already ticked. The fee appears on the last page. The refusal reads "No, I do not care about my family". Cancelling needs a phone call between ten and twelve. These are deceptive patterns: design that uses your skill against the user. The numbers rise for a month, then complaints, refunds and bad reviews follow.', 'বীমার ঘরে আগে থেকেই টিক দেওয়া। বাড়তি খরচ দেখা যায় শেষ পেজে। না বলার বোতামে লেখা “না, পরিবার নিয়ে আমি ভাবি না”। বাতিল করতে হলে দশটা থেকে বারোটার মধ্যে ফোন করতে হয়। এগুলো deceptive pattern: আপনার দক্ষতা ব্যবহারকারীর বিরুদ্ধেই ব্যবহার করা ডিজাইন। এক মাস সংখ্যা বাড়ে, তারপর আসে অভিযোগ, টাকা ফেরত আর খারাপ মন্তব্য।'],
                ['Test yourself: would I explain this screen to the person, face to face, without blushing? In the EU and in India, for example, there are rules against such patterns. When a boss asks for one, bring numbers, not morals: how many refunds, how many calls, and an honest version to compare.', 'নিজেকে পরীক্ষা করুন: মানুষটির সামনে বসে, লজ্জা না পেয়ে, এই পর্দাটি কি বোঝাতে পারতাম? যেমন ইউরোপীয় ইউনিয়ন আর ভারতে এসব কৌশলের বিরুদ্ধে নিয়ম আছে। বস এমন কিছু চাইলে নীতিকথা নয়, সংখ্যা নিয়ে যান: কতজন টাকা ফেরত চেয়েছেন, কতগুলো ফোন এসেছে, আর তুলনার জন্য সৎ একটি সংস্করণ।'],
            ],
            example: { code: `Trick                               Honest
[x] add insurance 150 taka          [ ] add insurance 150 taka
"Only 2 left!" (not true)           "2 left" only if it is true
total appears on page 5             total visible from page 1
"No, I like paying more"            "No, thank you"
start: 1 click, cancel: a call      cancel as easily as you started`,
                note: ['The last line is a simple rule of thumb: the way out should be as wide as the way in.', 'শেষ লাইনটি সহজ একটি নিয়ম: বেরোনোর পথ ঢোকার পথের মতোই চওড়া হবে।'] },
            mistakes: [['Saying "everyone does it".', '“সবাই তো করে” বলা।'], ['Measuring only the clicks, not the complaints afterwards.', 'শুধু ক্লিক গোনা, পরের অভিযোগগুলো নয়।']],
            task: ['Find three tricks in apps on your phone. Take pictures and draw the honest version of each.', 'আপনার ফোনের অ্যাপে এমন তিনটি কৌশল খুঁজে বের করুন। ছবি তুলুন, আর প্রতিটির সৎ সংস্করণ আঁকুন।'], link: 'deceptive',
            quiz: [
                { q: ['Which one is honest?', 'কোনটি সৎ?'], right: ['The insurance box is empty at the start', 'বীমার ঘরটি শুরুতে ফাঁকা থাকে'], wrong: [['It is ticked in advance', 'আগে থেকেই টিক দেওয়া'], ['The fee comes on the last page', 'বাড়তি খরচ শেষ পেজে আসে']], why: ['The person decides, not the form.', 'সিদ্ধান্ত নেন মানুষটি, ফর্ম নয়।'] },
                { q: ['How easy should cancelling be?', 'বাতিল করা কতটা সহজ হওয়া উচিত?'], right: ['As easy as starting', 'শুরু করার মতোই সহজ'], wrong: [['Harder, to keep people', 'কঠিন, যেন মানুষ না যান'], ['Impossible', 'অসম্ভব']], why: ['Trapped people do not come back.', 'ফাঁদে পড়া মানুষ আর ফিরে আসেন না।'] },
            ] },
        { id: 'hand-off', title: ['Hand over the reasons, not only the pictures', 'শুধু ছবি নয়, কারণগুলোও দিন'], min: 20,
            idea: [
                ['A developer opens your file and has questions: what if the name is too long? What happens while loading? Why is this one bigger? If the answers are not in the file, they are guessed. So add states, the behaviour on small and large screens, the exact words, and one line of reason for unusual things.', 'ডেভেলপার আপনার ফাইল খুলে প্রশ্ন করেন: নাম খুব লম্বা হলে কী হবে? লোড হওয়ার সময় কী দেখাব? এটি বড় কেন? উত্তর ফাইলে না থাকলে তাঁকে আন্দাজ করতে হয়। তাই যোগ করুন সব অবস্থা, ছোট আর বড় পর্দায় কেমন হবে, ঠিক ঠিক লেখা, আর অস্বাভাবিক কিছু থাকলে এক লাইনের কারণ।'],
                ['Better still, talk at the start. A five-minute sketch together shows what is easy and what takes two weeks, while you can still change it. After it is built, look at it on a real phone and list the differences in order of importance. Pixel by pixel is less important than whether the task works.', 'তার চেয়েও ভালো হলো শুরুতেই কথা বলা। পাঁচ মিনিট একসঙ্গে আঁকলেই বোঝা যায় কোনটি সহজ, আর কোনটিতে দুই সপ্তাহ লাগবে, যখন বদলানোর সময় আছে। বানানো হয়ে গেলে আসল ফোনে দেখুন, আর তফাতগুলো গুরুত্ব অনুযায়ী লিখুন। প্রতিটি pixel মেলার চেয়ে কাজটি ঠিকমতো হয় কি না, সেটি বেশি জরুরি।'],
            ],
            example: { code: `Card "bus"
name       one line, cut with ...    full name on the detail page
price      never cut; name gives way
0 seats    grey, "Full", not pressable, reader says "full"
loading    3 grey cards, no spinner
< 360 px   duration moves below the time
why        time is biggest: 5 of 6 people compared time first

Questions? Tania, or come by. Not final: the colour of "Full".`,
                note: ['The honest last line saves someone from building a thing twice.', 'সৎ শেষ লাইনটির জন্যই কাউকে একই জিনিস দুবার বানাতে হয় না।'] },
            mistakes: [['Sending a link and disappearing.', 'একটি লিংক পাঠিয়ে উধাও হয়ে যাওয়া।'], ['Listing 60 tiny differences and hiding the one that breaks the task.', '৬০টি খুঁটিনাটি তফাত লেখা, যার ভিড়ে কাজ আটকে দেওয়া আসলটি হারিয়ে যায়।']],
            task: ['Write such notes for one screen of yours. Ask someone who programs which three questions remain.', 'নিজের একটি পর্দার জন্য এমন নোট লিখুন। প্রোগ্রাম লেখেন এমন কাউকে জিজ্ঞেস করুন, কোন তিনটি প্রশ্ন রয়ে গেছে।'], link: 'figmaedu',
            quiz: [
                { q: ['When do you first talk to the developer?', 'ডেভেলপারের সঙ্গে প্রথম কথা কখন বলবেন?'], right: ['While you still sketch', 'যখন এখনো খসড়া আঁকছেন'], wrong: [['After the last pixel', 'শেষ pixel বসানোর পরে'], ['Never', 'কখনোই না']], why: ['Then changes cost only a new sketch.', 'তখন বদলাতে লাগে শুধু নতুন একটি খসড়া।'] },
                { q: ['What do you write for the case "name too long"?', '“নাম খুব লম্বা” হলে কী হবে, সেটি নিয়ে কী করবেন?'], right: ['How it behaves, for example cut with dots', 'কেমন হবে লিখে দেব, যেমন শেষে তিন ডট'], wrong: [['Nothing, it will not happen', 'কিছুই না, এমন হবে না'], ['Forbid long names', 'লম্বা নাম নিষেধ করব']], why: ['It certainly happens, and otherwise someone guesses.', 'এমন হবেই, আর না লিখলে কেউ আন্দাজ করে নেবেন।'] },
            ] },
        { id: 'case-study', title: ['A case study shows how you think', 'Case study দেখায় আপনি কীভাবে ভাবেন'], min: 25,
            idea: [
                ['A gallery of pretty screens says that you can use Figma. A case study says that you can solve something. Five parts: the problem and for whom, what you learned from people, what you tried and threw away, the result, and what the test changed. Three good ones are enough.', 'সুন্দর পর্দার একটি গ্যালারি বলে আপনি Figma চালাতে পারেন। Case study বলে আপনি সমস্যার সমাধান করতে পারেন। পাঁচটি অংশ: সমস্যা আর সেটি কার, মানুষের কাছ থেকে কী শিখলেন, কী কী চেষ্টা করে বাদ দিলেন, ফল কী, আর পরীক্ষার পরে কী বদলালেন। ভালো তিনটিই যথেষ্ট।'],
                ['Recruiters skim. So put the result and one picture at the top, use headings that are sentences, and keep texts short. Say honestly what was your part, what was teamwork, where you used AI, and that a practice project is a practice project. The wrong turns are not a weakness; they are the proof that you listened.', 'যাঁরা চাকরি দেন, তাঁরা চোখ বোলান। তাই ফল আর একটি ছবি রাখুন সবার ওপরে, শিরোনাম লিখুন পুরো বাক্যে, আর লেখা ছোট রাখুন। সৎভাবে বলুন কোনটুকু আপনার কাজ, কোনটুকু দলের, কোথায় AI ব্যবহার করেছেন, আর অনুশীলনের প্রজেক্ট হলে সেটিও বলুন। ভুল মোড়গুলো দুর্বলতা নয়, আপনি যে মানুষের কথা শুনেছেন তার প্রমাণ।'],
            ],
            example: { code: `Title      Parents no longer wait two hours with a sick child
At a glance  practice project, 4 weeks, alone, 5 interviews, 2 tests
1 Problem    3 of 5 parents came an hour early out of fear
2 Tried      a live map of the queue -> confusing, thrown away
3 Result     an SMS "come in 20 minutes" + one simple screen
4 Test 1     2 of 5 did not see the button -> moved to the bottom
  Test 2     5 of 5 found it
5 Open       not tried in a real clinic yet`,
                note: ['The last line makes all the other lines believable.', 'শেষ লাইনটির জন্যই বাকি সব লাইন বিশ্বাস করা যায়।'] },
            mistakes: [['Inventing numbers such as "sales rose by 40 percent".', '“বিক্রি ৪০ শতাংশ বেড়েছে” জাতীয় সংখ্যা বানিয়ে লেখা।'], ['Showing ten projects of which seven are weak.', 'দশটি প্রজেক্ট দেখানো, যার সাতটিই দুর্বল।']],
            task: ['Write the case study of your best practice project with these five parts, at most 400 words and six pictures. Let someone read it for one minute and tell you the point.', 'আপনার সেরা অনুশীলনের প্রজেক্ট নিয়ে এই পাঁচ অংশে case study লিখুন, সর্বোচ্চ ৪০০ শব্দ আর ছয়টি ছবি। একজনকে এক মিনিট পড়তে দিন, আর জিজ্ঞেস করুন আসল কথাটি কী ছিল।'], link: 'google',
            quiz: [
                { q: ['What makes a case study believable?', 'Case study বিশ্বাসযোগ্য হয় কীসে?'], right: ['The wrong turns and honest limits', 'ভুল মোড় আর সীমার কথা সৎভাবে বললে'], wrong: [['Invented numbers', 'বানানো সংখ্যায়'], ['Many pictures of phones', 'ফোনের অনেক ছবিতে']], why: ['They show real work and real listening.', 'এতে বোঝা যায় সত্যিই কাজ হয়েছে, মানুষের কথা শোনা হয়েছে।'] },
                { q: ['What stands at the top?', 'সবার ওপরে কী থাকবে?'], right: ['The result and one picture', 'ফল আর একটি ছবি'], wrong: [['Your whole life', 'আপনার পুরো জীবনী'], ['The list of tools', 'টুলের তালিকা']], why: ['Many readers look for only a few seconds.', 'অনেকে তাকান মাত্র কয়েক সেকেন্ড।'] },
            ] },
    ],
});
