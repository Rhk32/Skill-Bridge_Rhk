// Lessons of the product and project management sector. Format: careers/sector-lessons.js.
SectorLessons.add('product', {
    discovery: [
        { id: 'problem-first', title: ['Fall in love with the problem', 'সমাধান নয়, সমস্যাটিকে ভালোবাসুন'], min: 20,
            idea: [
                ['"We need an app for the canteen." That is already a solution, and perhaps the wrong one. First write three things: who has the problem, when does it happen, and what do they do now? If students bring bread from home because the queue eats their break, a second cash desk may help more than any app.', '“ক্যান্টিনের জন্য একটি অ্যাপ দরকার।” এটি তো আগেই একটি সমাধান, হয়তো ভুলটি। আগে তিনটি জিনিস লিখুন: সমস্যাটি কার, কখন হয়, আর এখন তাঁরা কী করেন? লাইনে দাঁড়িয়েই বিরতি শেষ হয় বলে শিক্ষার্থীরা যদি বাসা থেকে রুটি আনেন, তাহলে যেকোনো অ্যাপের চেয়ে দ্বিতীয় একটি ক্যাশ কাউন্টার বেশি কাজে লাগতে পারে।'],
                ['What people do now is the most honest signal. Someone who keeps an Excel list, pays a helper or walks a detour really has a problem. Someone who only says "yes, annoying" does not. Then write why it matters to the organisation as well, for a problem without an owner is never solved.', 'মানুষ এখন কী করছেন, সেটিই সবচেয়ে সৎ সংকেত। যিনি এর জন্য Excel তালিকা রাখেন, কাউকে টাকা দেন বা ঘুরপথে যান, তাঁর সত্যিই সমস্যা আছে। যিনি শুধু বলেন “হ্যাঁ, বিরক্তিকর”, তাঁর হয়তো নেই। এরপর লিখুন প্রতিষ্ঠানের কাছেও এটি কেন জরুরি, কারণ যে সমস্যার কোনো দায়িত্বশীল নেই, তার সমাধান হয় না।'],
            ],
            example: { code: `Wish         "Build a canteen app"
Who          about 600 students with a 30-minute break
When         12:30 to 1:00; the wait is 14 minutes (measured, 3 days)
Now          1 in 4 brings bread; some skip the next class
Why for us   the canteen throws away 40 meals a day

Problem      Students lose half of their break in the queue,
             so they stop coming, and food is thrown away.
Answers      second desk | order until 11 | prepaid card |
             two break times | app           <- one of five`,
                note: ['14 minutes were measured with a watch, not taken from complaints. (Numbers made up for the lesson.)', '১৪ মিনিট মাপা হয়েছে ঘড়ি ধরে, অভিযোগ শুনে নয়। (সংখ্যাগুলো পাঠের জন্য বানানো।)'] },
            mistakes: [['Hiding the solution in the problem: "students lack an app".', 'সমস্যার ভেতরে সমাধান লুকানো: “শিক্ষার্থীদের কাছে অ্যাপ নেই”।'], ['Starting because a competitor has it.', 'প্রতিযোগীর আছে বলেই শুরু করা।']],
            task: ['Take a wish you often hear at your college. Write who, when, now and why, and five different answers.', 'আপনার কলেজে প্রায়ই শোনা একটি আবদার নিন। কার, কখন, এখন কী করেন আর কেন জরুরি লিখুন, সঙ্গে পাঁচ রকম সমাধান।'], link: 'pendo',
            quiz: [
                { q: ['Which sentence describes a problem?', 'কোন বাক্যটি সমস্যার কথা বলে?'], right: ['Students lose half of their break in the queue', 'লাইনে দাঁড়িয়ে শিক্ষার্থীদের অর্ধেক বিরতি শেষ হয়'], wrong: [['We need an app', 'আমাদের একটি অ্যাপ দরকার'], ['Add a dashboard', 'একটি dashboard বসান']], why: ['It names who, what and when, and leaves the answer open.', 'কার, কী আর কখন বলা আছে, উত্তরটি খোলা।'] },
                { q: ['What shows best that a problem is real?', 'সমস্যাটি যে সত্যি, কীসে সবচেয়ে ভালো বোঝা যায়?'], right: ['People already spend time or money on it', 'মানুষ এর পেছনে এখনই সময় বা টাকা দিচ্ছেন'], wrong: [['They say "nice idea"', 'তাঁরা বলেন “ভালো ভাবনা”'], ['The boss likes it', 'বসের পছন্দ']], why: ['Behaviour is stronger than politeness.', 'ভদ্রতার চেয়ে কাজ বেশি সত্যি বলে।'] },
            ] },
        { id: 'customer-talks', title: ['Interviews that do not flatter you', 'যে সাক্ষাৎকারে মন রাখা কথা নেই'], min: 25,
            idea: [
                ['People do not want to hurt you. If you describe your idea, they say "great". So do not mention it. Ask about the last time: "When did you last buy lunch here? What happened then?" Follow the story to details, for details can hardly be invented: which day, who was there, what did you do instead?', 'মানুষ আপনাকে কষ্ট দিতে চান না। নিজের ভাবনাটি বললে তাঁরা বলবেন “দারুণ”। তাই সেটির কথা তুলবেনই না। শেষবারের কথা জিজ্ঞেস করুন: “শেষ কবে এখানে দুপুরে খেয়েছেন? তখন কী হয়েছিল?” গল্পটি ধরে খুঁটিনাটিতে যান, কারণ খুঁটিনাটি বানানো কঠিন: কোন দিন, সঙ্গে কে ছিলেন, তার বদলে কী করলেন?'],
                ['Two people are ideal: one asks, one writes word for word. Talk also with those who left or never came. Five to eight talks of one group usually show the main patterns. Afterwards separate three things on paper: what they did, what they said, what you think. Mixed together they become a dream.', 'দুজন হলে সবচেয়ে ভালো: একজন জিজ্ঞেস করবেন, একজন হুবহু লিখবেন। যাঁরা চলে গেছেন বা কখনো আসেননি, তাঁদের সঙ্গেও কথা বলুন। এক দলের পাঁচ থেকে আটজনের সঙ্গে কথা বললেই সাধারণত মূল ধরনগুলো দেখা যায়। পরে কাগজে তিনটি জিনিস আলাদা করুন: তাঁরা কী করেছেন, কী বলেছেন, আর আপনি কী ভাবছেন। তিনটি মিশে গেলে সেটি স্বপ্ন হয়ে যায়।'],
            ],
            example: { code: `Guide, 25 minutes
2   who we are, what happens with the notes, may I write?
15  last time: when, with whom, first step, then, then
5   what was the worst minute? what else have you tried?
3   what should I have asked? whom else should I ask?

Notes, Rafi, 2nd year
did      came at 12:50, saw the queue, bought biscuits
said     "I would pay more for faster food"
we think he hates the queue more than the price   (check!)`,
                note: ['"I would pay" is a sentence about the future. It stands under "said", not under "did".', '“বেশি টাকা দিতাম” ভবিষ্যতের কথা। তাই এটি “said”-এর ঘরে, “did”-এর ঘরে নয়।'] },
            mistakes: [['Asking "Would you use it?" and counting the yeses.', '“এটা ব্যবহার করতেন?” জিজ্ঞেস করে হ্যাঁ গোনা।'], ['Defending the idea when someone criticises it.', 'কেউ সমালোচনা করলে ভাবনাটির পক্ষে তর্ক করা।']],
            task: ['Interview three people with this guide about their last bus journey. Write did, said and think separately and compare.', 'এই নির্দেশিকা দিয়ে তিনজনকে তাঁদের শেষ বাসযাত্রা নিয়ে জিজ্ঞেস করুন। কী করেছেন, কী বলেছেন আর আপনি কী ভাবছেন, আলাদা করে লিখে মেলান।'], link: 'nng',
            quiz: [
                { q: ['Which question gives the most reliable answer?', 'কোন প্রশ্নের উত্তর সবচেয়ে বিশ্বাস করা যায়?'], right: ['What did you do the last time?', 'শেষবার কী করেছিলেন?'], wrong: [['Would you pay for this?', 'এর জন্য টাকা দিতেন?'], ['Isn\'t this a great idea?', 'ভাবনাটা দারুণ না?']], why: ['It has really happened.', 'এটি সত্যিই ঘটেছে।'] },
                { q: ['"I would pay more for faster food." Where do you note it?', '“তাড়াতাড়ি পেলে বেশি টাকা দিতাম।” কোন ঘরে লিখবেন?'], right: ['Under "said"', '“কী বলেছেন”-এর ঘরে'], wrong: [['Under "did"', '“কী করেছেন”-এর ঘরে'], ['As proof of the price', 'দামের প্রমাণ হিসেবে']], why: ['Nobody has paid anything yet.', 'এখনো কেউ কোনো টাকা দেননি।'] },
            ] },
        { id: 'risks-small-tests', title: ['Test the scariest thing first', 'সবচেয়ে ভয়ের জিনিসটি আগে পরীক্ষা করুন'], min: 25,
            idea: [
                ['An idea can fail in four ways: nobody wants it, nobody understands it, we cannot build it, or it does not fit the business. Teams like to begin with the building, because they can do it. But the most frequent death is the first one. So write the four risks down and begin where failure is most likely and would hurt most.', 'একটি ভাবনা চারভাবে মরতে পারে: কেউ চায় না, কেউ বোঝে না, আমরা বানাতে পারি না, কিংবা ব্যবসার সঙ্গে মেলে না। দলগুলো বানানো দিয়ে শুরু করতে ভালোবাসে, কারণ সেটা তারা পারে। অথচ সবচেয়ে বেশি মৃত্যু হয় প্রথমটিতে। তাই চারটি ঝুঁকি লিখুন, আর যেখানে ব্যর্থ হওয়ার সম্ভাবনা আর ক্ষতি দুটিই বেশি, সেখান থেকে শুরু করুন।'],
                ['A test should cost less than being wrong. Take orders by phone for one week and carry the food yourself; if nobody orders, you saved three months. Write beforehand which result means stop, for afterwards every number looks encouraging. And stay honest with people: say that it is a trial, and never take money for something that does not exist.', 'পরীক্ষার খরচ হবে ভুল করার খরচের চেয়ে কম। এক সপ্তাহ ফোনে অর্ডার নিয়ে নিজেই খাবার পৌঁছে দিন। কেউ অর্ডার না করলে তিন মাস বেঁচে গেল। কোন ফল দেখলে থামবেন আগেই লিখুন, কারণ পরে সব সংখ্যাই আশার মনে হয়। আর মানুষের সঙ্গে সৎ থাকুন: বলুন এটি পরীক্ষা, আর যা নেই তার জন্য কখনো টাকা নেবেন না।'],
            ],
            example: { code: `"Order until 11, collect at 12:30"
risk       question                        likely  harm  test
wanted     will they order so early?         4      5    phone list, 5 days
usable     do they find the collection desk? 2      2    paper sign, watch
buildable  form + list for the kitchen       1      3    later
business   does the cook agree?              3      5    talk TODAY

Decision before the test, 5 days, one class of 120 students
30 or more orders a day   -> build the simple form
10 to 29                  -> ask why, change once
under 10                  -> stop`,
                note: ['The talk with the cook costs ten minutes and can end the project. So it comes first.', 'রাঁধুনির সঙ্গে কথা বলতে লাগে দশ মিনিট, আর এতেই পুরো প্রজেক্ট শেষ হতে পারে। তাই এটি সবার আগে।'] },
            mistakes: [['Building for three months "so that we can test properly".', '“ঠিকমতো পরীক্ষা করতে” তিন মাস ধরে বানানো।'], ['Moving the limit after seeing the result.', 'ফল দেখে সীমাটি সরিয়ে দেওয়া।']],
            task: ['Write the four risks for an idea of yours with numbers from 1 to 5. Design a test for the biggest one that takes at most five days and 500 taka.', 'নিজের একটি ভাবনার চারটি ঝুঁকি ১ থেকে ৫ নম্বর দিয়ে লিখুন। সবচেয়ে বড়টির জন্য সর্বোচ্চ পাঁচ দিন আর ৫০০ টাকার একটি পরীক্ষা ভাবুন।'], link: 'svpg',
            quiz: [
                { q: ['Which risk do you test first?', 'কোন ঝুঁকিটি আগে পরীক্ষা করবেন?'], right: ['The most likely one with the greatest harm', 'যেটির সম্ভাবনা আর ক্ষতি সবচেয়ে বেশি'], wrong: [['The easiest one', 'সবচেয়ে সহজটি'], ['Always the technical one', 'সব সময় প্রযুক্তিরটি']], why: ['If that fails, the rest was in vain.', 'সেটি ব্যর্থ হলে বাকি সব পরিশ্রম বৃথা।'] },
                { q: ['When do you fix the result that means "stop"?', '“থামব”, এমন ফল কোনটি, তা কখন ঠিক করবেন?'], right: ['Before the test', 'পরীক্ষার আগে'], wrong: [['After the test', 'পরীক্ষার পরে'], ['Never', 'কখনোই না']], why: ['Later we talk ourselves into every number.', 'পরে আমরা যেকোনো সংখ্যাকেই ভালো বলে মেনে নিই।'] },
            ] },
    ],
    requirements: [
        { id: 'stakeholders', title: ['Who can stop us?', 'কে আমাদের থামাতে পারেন?'], min: 20,
            idea: [
                ['The app is finished, then the finance office says: "Nobody told us. Not allowed." Stakeholders are all people whom the work touches: users, staff, support, law, money. Ask at the start: who decides, who has to work with it every day, who loses something, and who can stop it?', 'অ্যাপ তৈরি, তখন হিসাব বিভাগ বলল: “আমাদের কেউ জানায়নি। চলবে না।” Stakeholder মানে কাজটি যাঁদের ছুঁয়ে যায়, সবাই: ব্যবহারকারী, কর্মী, support, আইন, টাকা। শুরুতেই জিজ্ঞেস করুন: কে সিদ্ধান্ত নেন, কে প্রতিদিন এটি নিয়ে কাজ করবেন, কার ক্ষতি হবে, আর কে থামাতে পারেন?'],
                ['Sort them by power and by how much they are touched. The powerful ones who are touched you meet early and often. Those with little power who are touched are easily forgotten: the woman at the cash desk knows why the last system failed. Ask her before you draw anything.', 'ক্ষমতা কত আর কাজটি তাঁদের কতটা ছোঁয়, এই দুই মাপে সাজান। যাঁদের ক্ষমতা বেশি আর কাজটিও ছোঁয়, তাঁদের সঙ্গে শুরু থেকেই বারবার বসুন। যাঁদের ক্ষমতা কম অথচ কাজটি ছোঁয়, তাঁদের কথাই সহজে ভুলে যাওয়া হয়: আগের ব্যবস্থাটি কেন টেকেনি, ক্যাশে বসা মানুষটি জানেন। কিছু আঁকার আগে তাঁকে জিজ্ঞেস করুন।'],
            ],
            example: { code: `Canteen orders         power  touched  what we do
Head of college          5       2     1 page, approve before start
Cook                     4       5     weekly, tries it first
Finance office           4       3     asks: receipts? -> before week 2
Cash desk, Ms Salma      1       5     watch her for one lunch break
Students                 2       5     5 talks, test with a class
IT support               2       3     who resets the list at night?

Found by asking Ms Salma: at 12:30 the network is always down.`,
                note: ['The most valuable sentence came from the person with the least power.', 'সবচেয়ে দামি কথাটি এসেছে সবচেয়ে কম ক্ষমতার মানুষটির কাছ থেকে।'] },
            mistakes: [['Inviting all 14 people to each meeting.', 'প্রতিটি সভায় ১৪ জনকেই ডাকা।'], ['Avoiding the one who is against it. That person knows the risks.', 'যিনি বিপক্ষে, তাঁকে এড়িয়ে চলা। ঝুঁকিগুলো তো তিনিই জানেন।']],
            task: ['Make such a table for a new library system at your college. Whom would you have forgotten?', 'আপনার কলেজের নতুন একটি লাইব্রেরি ব্যবস্থার জন্য এমন টেবিল বানান। কার কথা প্রায় ভুলেই যাচ্ছিলেন?'], link: 'barole',
            quiz: [
                { q: ['Who is easily forgotten?', 'কার কথা সহজে ভুলে যাওয়া হয়?'], right: ['People with little power who use it every day', 'যাঁরা রোজ ব্যবহার করেন কিন্তু ক্ষমতা কম'], wrong: [['The director', 'পরিচালক'], ['The loudest person', 'সবচেয়ে জোরে কথা বলা মানুষ']], why: ['Nobody invites them, although they know most.', 'কেউ তাঁদের ডাকেন না, অথচ সবচেয়ে বেশি তাঁরাই জানেন।'] },
                { q: ['Finance could stop the project. When do you talk to them?', 'হিসাব বিভাগ প্রজেক্ট থামাতে পারে। কখন কথা বলবেন?'], right: ['At the beginning', 'একদম শুরুতে'], wrong: [['After the launch', 'চালু করার পরে'], ['Only if they call', 'তাঁরা ফোন করলে তবেই']], why: ['A no is cheapest on the first day.', '“না” শোনার খরচ প্রথম দিনেই সবচেয়ে কম।'] },
            ] },
        { id: 'user-stories', title: ['A story starts a conversation', 'Story দিয়ে আলাপ শুরু হয়'], min: 25,
            idea: [
                ['"As a student with a short break, I want to order before 11, so that I do not wait in the queue." Person, need, reason. The reason is the most important part, for it allows the team to find a better way. "As a user I want a button" is only a task in a costume.', '“ছোট বিরতির একজন শিক্ষার্থী হিসেবে আমি ১১টার আগে অর্ডার দিতে চাই, যেন লাইনে দাঁড়াতে না হয়।” মানুষ, দরকার, কারণ। কারণটিই সবচেয়ে জরুরি, কারণ সেটি জানলে দল আরও ভালো পথ খুঁজে পায়। “একজন ব্যবহারকারী হিসেবে আমি একটি বোতাম চাই”, এটি story-র পোশাক পরা একটি কাজ মাত্র।'],
                ['A story is an invitation to talk, so three people meet: one who knows the need, one who builds, one who tests. If it is too big, do not cut it into database, screen and server, but into thin slices that each already help someone: first one dish and pay at the desk, later the menu, later paying online.', 'Story হলো কথা বলার আমন্ত্রণ, তাই তিনজন বসেন: যিনি দরকারটি জানেন, যিনি বানান, আর যিনি পরীক্ষা করেন। বেশি বড় হলে database, পর্দা আর server, এভাবে কাটবেন না। পাতলা ফালি করে কাটুন, যার প্রতিটিই কারও কাজে লাগে: আগে একটি খাবার আর কাউন্টারে টাকা, পরে পুরো মেনু, তারপর অনলাইনে টাকা।'],
            ],
            example: { code: `Too big    Order food online

Wrong cut  1 database   2 screens   3 server   4 test
           after 1, 2 and 3 nobody can eat anything

Thin cut   1 order dish of the day by 11, pay at the desk
           2 choose from the menu
           3 cancel until 11
           4 pay with a mobile wallet
           after 1 the first student already skips the queue

Check      independent? useful alone? small enough for a few days?
           can it be tested?`,
                note: ['If money runs out after slice 2, the canteen still has something that works.', 'দ্বিতীয় ফালির পরে টাকা ফুরিয়ে গেলেও ক্যান্টিনের হাতে কাজ করা একটি জিনিস থাকে।'] },
            mistakes: [['Writing 200 stories before the first is built.', 'প্রথমটি বানানোর আগেই ২০০টি story লেখা।'], ['Handing over the card without talking.', 'কথা না বলে শুধু কার্ডটি ধরিয়ে দেওয়া।']],
            task: ['Write three stories for a library and cut the biggest into four slices that are each useful alone.', 'একটি লাইব্রেরির জন্য তিনটি story লিখুন, আর সবচেয়ে বড়টিকে এমন চার ফালি করুন, যার প্রতিটি একাই কাজে লাগে।'], link: 'stories',
            quiz: [
                { q: ['Which cut is good?', 'কোনভাবে কাটা ভালো?'], right: ['One dish, pay at the desk', 'একটি খাবার, টাকা কাউন্টারে'], wrong: [['First only the database', 'আগে শুধু database'], ['First all the colours', 'আগে সব রং']], why: ['It already helps somebody.', 'এতেই কারও না কারও উপকার হয়।'] },
                { q: ['Which part of a story must not be missing?', 'Story-র কোন অংশটি বাদ দেওয়া চলে না?'], right: ['The reason', 'কারণটি'], wrong: [['The colour', 'রং'], ['The number of the card', 'কার্ডের নম্বর']], why: ['It lets the team find a better way.', 'কারণ জানলে দল আরও ভালো পথ খুঁজে পায়।'] },
            ] },
        { id: 'acceptance-quality', title: ['When is it right, and how well?', 'কখন ঠিক হলো, আর কতটা ভালো?'], min: 25,
            idea: [
                ['"The order should be easy and fast." Three people imagine three things. An acceptance criterion can be answered with yes or no by someone who was not in the meeting. Use examples: given a situation, when somebody does something, then this happens. Always include the unpleasant cases: too late, sold out, twice.', '“অর্ডার দেওয়া হবে সহজ আর দ্রুত।” তিনজন তিন রকম ভাবেন। Acceptance criterion এমন হবে, যেন সভায় না থাকা মানুষও হ্যাঁ বা না বলতে পারেন। উদাহরণ দিয়ে লিখুন: এই অবস্থায়, কেউ এটা করলে, এই হবে। অপ্রিয় ঘটনাগুলোও রাখুন: দেরি হয়ে গেছে, ফুরিয়ে গেছে, দুবার চাপা হয়েছে।'],
                ['Then the qualities nobody mentions, because they seem obvious: how fast, for how many at once, in which languages, usable for a blind student, who may see the data, how long is it kept? Give them numbers as well. Otherwise you hear about them on the day of the launch, and then loudly.', 'এরপর আসে সেই গুণগুলো, যা “বোঝাই যায়” ভেবে কেউ বলেন না: কত দ্রুত, একসঙ্গে কতজন, কোন কোন ভাষায়, দৃষ্টিহীন শিক্ষার্থী পারবেন কি, তথ্য কে দেখবেন, কতদিন রাখা হবে? এগুলোতেও সংখ্যা দিন। নইলে চালুর দিনেই এগুলোর কথা শুনবেন, আর বেশ জোরে।'],
            ],
            example: { code: `Story: order by 11
1 Given it is 10:59 and dal is available
  When Mina orders dal
  Then she sees number, dish, price and "collect 12:30"
2 Given it is 11:00
  When she opens the order page
  Then ordering is closed and the desk hours are shown
3 Given one portion is left and two order together
  Then exactly one gets it, the other sees "sold out"

How well   200 orders between 10:50 and 11:00, answer under 2 s
           Bangla and English | screen reader | names deleted
           after 30 days | only the kitchen sees the list`,
                note: ['11:00 exactly: open or closed? Without the second line two people would decide differently.', 'ঠিক ১১:০০টায় খোলা, নাকি বন্ধ? দ্বিতীয়টি লেখা না থাকলে দুজন দুই রকম ঠিক করতেন।'] },
            mistakes: [['Writing "user-friendly" as a criterion.', 'শর্ত হিসেবে “ব্যবহার করা সহজ” লেখা।'], ['Describing the button colour instead of the result.', 'ফল না বলে বোতামের রঙের বর্ণনা দেওয়া।']],
            task: ['Write four examples for "return a library book", two of them unpleasant, and three qualities with numbers. Let a friend answer yes or no to each.', '“লাইব্রেরির বই ফেরত” নিয়ে চারটি উদাহরণ লিখুন, দুটি অপ্রিয় ঘটনার, আর সংখ্যাসহ তিনটি গুণ। একজন বন্ধুকে প্রতিটির উত্তর হ্যাঁ বা না-তে দিতে বলুন।'], link: 'criteria',
            quiz: [
                { q: ['Which one can be checked?', 'কোনটি যাচাই করা যায়?'], right: ['The answer appears within 2 seconds', '২ সেকেন্ডের মধ্যে উত্তর দেখা যাবে'], wrong: [['It is fast', 'এটি দ্রুত'], ['It feels modern', 'দেখতে আধুনিক লাগে']], why: ['Everyone gets the same yes or no.', 'সবাই একই হ্যাঁ বা না পাবেন।'] },
                { q: ['Two people order the last portion together. Why write this down?', 'দুজন একসঙ্গে শেষ খাবারটি অর্ডার করলেন। এটি লিখে রাখবেন কেন?'], right: ['It will happen, and someone must decide', 'এমন হবেই, আর কাউকে সিদ্ধান্ত নিতে হবে'], wrong: [['To fill the page', 'পাতা ভরাতে'], ['It can never happen', 'এমন কখনো হবে না']], why: ['Otherwise the programmer decides alone at night.', 'নইলে রাতে একা প্রোগ্রামারকে ঠিক করতে হয়।'] },
            ] },
        { id: 'process-map', title: ['Draw how it really runs today', 'আজ কাজটি সত্যিই কীভাবে হয়, আঁকুন'], min: 20,
            idea: [
                ['Ask five people how an order is handled, and you hear five versions, all from the handbook. Go along and watch. Draw each step, who does it, and above all every wait and every hand-over. Write the minutes beside it. In most processes the working takes minutes and the waiting takes days.', 'পাঁচজনকে জিজ্ঞেস করুন একটি অর্ডার কীভাবে চলে, পাঁচ রকম শুনবেন, সবই নিয়মের বইয়ের কথা। সঙ্গে গিয়ে দেখুন। প্রতিটি ধাপ আঁকুন, কে করেন, আর সবচেয়ে জরুরি, প্রতিটি অপেক্ষা আর হাতবদল। পাশে সময় লিখুন। বেশির ভাগ প্রক্রিয়ায় কাজে লাগে কয়েক মিনিট, আর অপেক্ষায় কয়েক দিন।'],
                ['Then ask at every box: what would happen if we left it out? A signature that has never been refused checks nothing. Only when the way is clean do you make it digital. Otherwise you get the same nonsense, only faster and more expensive to change.', 'তারপর প্রতিটি বাক্সে জিজ্ঞেস করুন: এটি বাদ দিলে কী হতো? যে সই কখনো আটকায়নি, সেটি কিছুই যাচাই করে না। পথটি পরিষ্কার হলে তবেই সেটিকে ডিজিটাল করুন। নইলে একই ঝামেলা থেকে যায়, শুধু আরও দ্রুত, আর বদলানোর খরচ আরও বেশি।'],
            ],
            example: { code: `Certificate for a student           work     wait
student writes a letter             20 min    -
letter lies in the tray              -       1 day
clerk checks the name                3 min    -
goes to the head for signature       -       3 days
head signs (refused so far: 0)       1 min    -
back to the clerk, print, stamp      6 min   1 day
                                    30 min   5 days

Without the signature for standard cases: 5 days -> 2 days.
No software was needed.`,
                note: ['30 minutes of work in five days. A quicker printer would have changed nothing.', 'পাঁচ দিনের মধ্যে কাজ মাত্র ৩০ মিনিটের। দ্রুত একটি প্রিন্টার দিয়ে কিছুই বদলাত না।'] },
            mistakes: [['Drawing the process as it should be.', 'যেমন হওয়া উচিত, তেমন করে আঁকা।'], ['Blaming the people in the boxes instead of the wait between them.', 'মাঝের অপেক্ষাকে না ধরে বাক্সের মানুষগুলোকে দোষ দেওয়া।']],
            task: ['Follow one real form through an office or a shop and draw the map with times. Which one step would you remove?', 'একটি অফিস বা দোকানে আসল একটি ফর্মের পেছন পেছন যান, আর সময়সহ ম্যাপ আঁকুন। কোন একটি ধাপ বাদ দিতেন?'], link: 'barole',
            quiz: [
                { q: ['30 minutes of work, 5 days in total. Where do you begin?', 'কাজ ৩০ মিনিটের, মোট লাগে ৫ দিন। কোথা থেকে শুরু করবেন?'], right: ['At the waiting', 'অপেক্ষার জায়গাগুলো থেকে'], wrong: [['With a faster printer', 'দ্রুত একটি প্রিন্টার থেকে'], ['With people working faster', 'মানুষকে তাড়া দেওয়া থেকে']], why: ['Almost all the time is lost there.', 'প্রায় সব সময় তো সেখানেই যায়।'] },
                { q: ['When do you make a process digital?', 'প্রক্রিয়াটি কখন ডিজিটাল করবেন?'], right: ['After removing the needless steps', 'অদরকারি ধাপ বাদ দেওয়ার পরে'], wrong: [['Before looking at it', 'দেখার আগেই'], ['Never', 'কখনোই না']], why: ['Otherwise the nonsense gets built in.', 'নইলে ঝামেলাগুলোও সফটওয়্যারে ঢুকে যায়।'] },
            ] },
    ],
    prioritise: [
        { id: 'rice-score', title: ['Make the guessing visible', 'আন্দাজগুলো চোখের সামনে আনুন'], min: 25,
            idea: [
                ['In the meeting the loudest one wins. RICE asks everyone the same four things: how many people per quarter does it reach, how much does it help each (3 massive, 2 high, 1 medium, 0.5 low, 0.25 minimal), how sure are we, how many person-months does it cost? Multiply the first three and divide by the effort.', 'সভায় জেতেন সবচেয়ে জোরে কথা বলা মানুষটি। RICE সবাইকে একই চারটি প্রশ্ন করে: তিন মাসে কতজনের কাছে পৌঁছাবে, প্রতিজনের কতটা উপকার (৩ বিরাট, ২ বেশি, ১ মাঝারি, ০.৫ কম, ০.২৫ সামান্য), আমরা কতটা নিশ্চিত, আর কত person-month লাগবে? প্রথম তিনটি গুণ করুন, তারপর effort দিয়ে ভাগ করুন।'],
                ['The number is not the truth. It is worth it because of the talk: "Why do you believe 2,000 people?" The confidence, 100, 80 or 50 percent, lets honest doubt lower the score. If something is at 50, a small test may be better than building. It can lift the score, or save you the work.', 'সংখ্যাটি সত্য নয়। এর আসল লাভ আলাপে: “২,০০০ জন হবে ভাবছেন কেন?” Confidence, অর্থাৎ ১০০, ৮০ বা ৫০ শতাংশ, সৎ সন্দেহকে নম্বর কমাতে দেয়। কোনোটি ৫০-এ থাকলে বানানোর চেয়ে ছোট একটি পরীক্ষা ভালো হতে পারে। এতে নম্বর বাড়তেও পারে, আবার পুরো কাজটাই বেঁচে যেতে পারে।'],
            ],
            example: { code: `Idea                 reach   impact  conf.  effort   score
remind at 10:30       600      1      0.8     0.5     960
pay by wallet         400      2      0.8     2       320
choose from menu      600      2      0.5     3       200
dark theme            300      0.25   1.0     1        75

600 x 1 x 0.8 / 0.5 = 960

If a 3-day test lifts the menu from 0.5 to 0.8:
600 x 2 x 0.8 / 3 = 320      -> as good as the wallet`,
                note: ['The small reminder beats the big menu, because it takes only half a month. Nobody had shouted for it.', 'ছোট একটি মনে করিয়ে দেওয়ার বার্তা বড় মেনুকে হারায়, কারণ লাগে মাত্র আধা মাস। অথচ এটির জন্য কেউ চেঁচাননি।'] },
            mistakes: [['Changing the numbers until your favourite is on top.', 'পছন্দেরটি ওপরে না আসা পর্যন্ত সংখ্যা বদলানো।'], ['Discussing 317 against 320 for an hour.', '৩১৭ নাকি ৩২০, তা নিয়ে এক ঘণ্টা তর্ক করা।']],
            task: ['Score five wishes for your student club with two friends, each alone first. Where did the numbers differ most? Talk about just that one.', 'আপনার ক্লাবের পাঁচটি আবদারে দুজন বন্ধুর সঙ্গে নম্বর দিন, আগে আলাদা আলাদা। কোথায় সবচেয়ে বেশি অমিল? শুধু সেটি নিয়ে কথা বলুন।'], link: 'rice',
            quiz: [
                { q: ['Reach 500, impact 2, confidence 80 percent, effort 4. The score?', 'Reach ৫০০, impact ২, confidence ৮০ শতাংশ, effort ৪। Score কত?'], right: '200', wrong: ['800', '1,000'], why: ['500 x 2 x 0.8 = 800, divided by 4.', '৫০০ x ২ x ০.৮ হয় ৮০০, তাকে ৪ দিয়ে ভাগ।'] },
                { q: ['An idea has only 50 percent confidence. What is often wise?', 'একটি ভাবনায় confidence মাত্র ৫০ শতাংশ। প্রায়ই কোনটি বুদ্ধিমানের কাজ?'], right: ['A small test first', 'আগে ছোট একটি পরীক্ষা'], wrong: [['Write 100 instead', 'তার বদলে ১০০ লেখা'], ['Build it at once', 'সঙ্গে সঙ্গে বানিয়ে ফেলা']], why: ['A few days can replace the guess.', 'কয়েক দিনেই আন্দাজের জায়গায় তথ্য পাওয়া যায়।'] },
            ] },
        { id: 'score-not-order', title: ['A score advises, people decide', 'Score পরামর্শ দেয়, সিদ্ধান্ত নেন মানুষ'], min: 20,
            idea: [
                ['On 1 July a new rule about receipts comes into force. Its score is 12, because it delights nobody. It still has to come first. The same goes for safety holes and for work that three other teams are waiting for. The score compares wishes; it does not know about duties and deadlines.', '১ জুলাই থেকে রসিদ নিয়ে নতুন নিয়ম চালু হচ্ছে। তার score ১২, কারণ এতে কেউ খুশি হন না। তবু এটিই আগে করতে হবে। নিরাপত্তার ফাঁক, আর যে কাজের জন্য আরও তিনটি দল বসে আছে, সেগুলোও তাই। Score শুধু আবদারগুলোর তুলনা করে, দায়িত্ব আর শেষ তারিখ সে জানে না।'],
                ['So break the order openly and write one sentence why. Then learn to say no without war: thank, show what is being done instead and why, and say when you will look at it again. "Yes, somewhen" is worse than a clear no, because the other person goes on planning with it.', 'তাই ক্রমটি ভাঙুন সবার সামনে, আর এক বাক্যে কারণ লিখুন। এরপর ঝগড়া ছাড়া “না” বলতে শিখুন: ধন্যবাদ দিন, তার বদলে কী করা হচ্ছে আর কেন তা দেখান, আর কবে আবার দেখবেন বলুন। “হ্যাঁ, কোনো একসময়” পরিষ্কার “না”-এর চেয়েও খারাপ, কারণ সেটি ধরে নিয়েই অন্যজন পরিকল্পনা করতে থাকেন।'],
            ],
            example: { code: `Rank by score        Order we chose    Why
1 reminder  960      1 receipts        law from 1 July
2 wallet    320      2 reminder        best score
3 menu      200      3 data hole       names visible to all: now fixed
4 receipts   12      4 wallet          waits for the finance office
                     - menu            not this quarter, test first

No, politely
"Thank you, Imran. The menu is a good wish. This quarter we do the
receipts and the wallet, because of the law and because 400 people
wait for it. We test the menu in May and decide on 2 June."`,
                note: ['In the answer to Imran there is a date. Without it, it would only be a friendly delay.', 'ইমরানকে দেওয়া উত্তরে একটি তারিখ আছে। সেটি না থাকলে তা হতো শুধু ভদ্রভাবে সময় কাটানো।'] },
            mistakes: [['Quietly letting the boss\'s wish jump to the front.', 'বসের আবদারটি চুপচাপ সবার আগে নিয়ে আসা।'], ['Having nine "top priorities".', 'নয়টি কাজকেই “সবচেয়ে জরুরি” বলা।']],
            task: ['Write a friendly no to a real request that you have been putting off. Include reason, alternative and date.', 'অনেক দিন ধরে ঝুলিয়ে রাখা আসল একটি অনুরোধের জবাবে ভদ্র একটি “না” লিখুন। কারণ, বিকল্প আর তারিখ রাখুন।'], link: 'rice',
            quiz: [
                { q: ['A law applies from 1 July; the score is 12. What now?', 'নিয়মটি ১ জুলাই থেকে চালু, score ১২। এখন কী করবেন?'], right: ['Do it first and note why', 'আগে করব, আর কারণ লিখে রাখব'], wrong: [['Do it last', 'সবার শেষে করব'], ['Write 1,000 as the score', 'Score ১,০০০ লিখে দেব']], why: ['Duties are not compared with wishes.', 'দায়িত্বকে আবদারের সঙ্গে মেলানো হয় না।'] },
                { q: ['Why is "yes, somewhen" bad?', '“হ্যাঁ, কোনো একসময়” বলা খারাপ কেন?'], right: ['The other person relies on it', 'অন্যজন তার ওপর ভরসা করে বসে থাকেন'], wrong: [['It is too short', 'কথাটি খুব ছোট'], ['It is too honest', 'কথাটি বেশি সৎ']], why: ['A clear no lets them find another way.', 'পরিষ্কার “না” শুনলে তিনি অন্য পথ খুঁজতে পারেন।'] },
            ] },
        { id: 'roadmap-now-next', title: ['Now, next, later', 'এখন, এরপর, পরে'], min: 20,
            idea: [
                ['A roadmap with 30 features and exact dates for the next 12 months is a novel. Better: three columns. Now: what we are working on, clear and small. Next: problems we want to solve, roughly. Later: directions. The further away, the vaguer it may be, for you will learn something in between.', 'আগামী ১২ মাসের জন্য ৩০টি feature আর ঠিক ঠিক তারিখের roadmap আসলে একটি উপন্যাস। তার চেয়ে ভালো তিনটি কলাম। এখন: যা নিয়ে কাজ চলছে, পরিষ্কার আর ছোট। এরপর: যে সমস্যাগুলো মেটাতে চাই, মোটামুটি। পরে: কোন দিকে যাচ্ছি। যত দূরের, তত ঝাপসা হতে পারে, কারণ মাঝখানে আপনি অনেক কিছু শিখবেন।'],
                ['Write problems with a number instead of features: "waiting time from 14 to 5 minutes", not "app version 2". Then the team can change the way without breaking a promise. Some dates are real, such as Ramadan or the law; mark those as fixed. And tell people what has been removed from the map, not only what is new.', 'Feature না লিখে সংখ্যাসহ সমস্যা লিখুন: “অপেক্ষা ১৪ থেকে ৫ মিনিটে নামানো”, “অ্যাপ সংস্করণ ২” নয়। তাহলে কথা না ভেঙেই দল পথ বদলাতে পারে। কিছু তারিখ সত্যিই নির্দিষ্ট, যেমন রমজান বা নতুন নিয়ম। সেগুলো আলাদা করে চিহ্ন দিন। আর শুধু নতুন কী এল তা নয়, কী বাদ গেল, তাও জানান।'],
            ],
            example: { code: `NOW (April)              NEXT (to July)           LATER
receipts, FIXED 1 July   queue 14 -> 5 min        parents see and pay
order dish of the day    waste 40 -> 15 meals     other colleges
measure the queue        pay without cash

Taken off: own delivery riders. Reason: 2 of 60 wanted it.

Someone asks "When does the menu come?"
"It is one of three ways to the 5 minutes. We decide on 2 June."`,
                note: ['The question about a feature is answered with the goal and a decision date. That is honest and still concrete.', 'Feature-এর প্রশ্নের উত্তর দেওয়া হলো লক্ষ্য আর সিদ্ধান্তের তারিখ দিয়ে। কথাটি সৎ, আবার নির্দিষ্টও।'] },
            mistakes: [['Turning a rough idea into a date because a salesperson needs one.', 'বিক্রয়কর্মীর দরকার বলে ঝাপসা একটি ভাবনায় তারিখ বসানো।'], ['Making the map once a year and hanging it on the wall.', 'বছরে একবার বানিয়ে দেয়ালে টাঙিয়ে রাখা।']],
            task: ['Write a roadmap with three columns for your own learning until the summer. Goals with numbers, and one thing that you take off.', 'গ্রীষ্ম পর্যন্ত নিজের শেখার জন্য তিন কলামের roadmap লিখুন। সংখ্যাসহ লক্ষ্য রাখুন, আর একটি জিনিস বাদ দিন।'], link: 'roadmap',
            quiz: [
                { q: ['What belongs in the column "next"?', '“এরপর” কলামে কী থাকবে?'], right: ['A problem with a goal number', 'লক্ষ্যের সংখ্যাসহ একটি সমস্যা'], wrong: [['30 features with days', 'দিন-তারিখসহ ৩০টি feature'], ['Only the word "app"', 'শুধু “অ্যাপ” শব্দটি']], why: ['The way there may still change.', 'সেখানে যাওয়ার পথটি এখনো বদলাতে পারে।'] },
                { q: ['Which date is really fixed?', 'কোন তারিখটি সত্যিই নির্দিষ্ট?'], right: ['The day a law starts', 'আইন চালু হওয়ার দিন'], wrong: [['The menu, in eleven months', 'এগারো মাস পরের মেনু'], ['A wish of the sales team', 'বিক্রয় দলের একটি ইচ্ছা']], why: ['It does not wait for us.', 'সেটি আমাদের জন্য অপেক্ষা করে না।'] },
            ] },
    ],
    schedule: [
        { id: 'break-down', title: ['Cut until you can estimate', 'আন্দাজ করা যায়, এতটা ছোট করুন'], min: 25,
            idea: [
                ['"Launch the canteen system: about two months." Nobody can judge that. Split the result into parts, and the parts into tasks, until each one has an owner and takes a few days. Name things, not activities: "menu checked by the cook" is either done or not; "working on the menu" never ends.', '“ক্যান্টিনের ব্যবস্থা চালু করা: প্রায় দুই মাস।” এটি কেউ যাচাই করতে পারেন না। ফলটিকে অংশে ভাগ করুন, অংশকে কাজে, যতক্ষণ না প্রতিটির একজন দায়িত্বশীল থাকে আর কয়েক দিনে শেষ হয়। কাজের বদলে ফলের নাম লিখুন: “রাঁধুনির দেখে দেওয়া মেনু” হয় শেষ, নয়তো শেষ নয়। “মেনু নিয়ে কাজ চলছে” কখনো শেষ হয় না।'],
                ['Then estimate with three numbers: if everything goes well, normally, if it goes badly. (good + 4 x normal + bad) / 6 gives a sober value. Let the person who does the work estimate it. And look for the invisible tasks: approvals, training, moving old data, holidays. They are missing in nearly each plan.', 'তারপর তিনটি সংখ্যা দিয়ে আন্দাজ করুন: সব ভালো চললে, স্বাভাবিক চললে, খারাপ চললে। (ভালো + ৪ x স্বাভাবিক + খারাপ) / ৬ করলে বাস্তবের কাছাকাছি একটি সংখ্যা পাওয়া যায়। আন্দাজ করবেন তিনিই, যিনি কাজটি করবেন। আর অদৃশ্য কাজগুলো খুঁজুন: অনুমতি, শেখানো, পুরোনো তথ্য আনা, ছুটি। প্রায় সব পরিকল্পনাতেই এগুলো বাদ পড়ে।'],
            ],
            example: { code: `Part            result                      who    good/normal/bad
order form      form tested with 5 people    Rafi     3 / 5 / 13
kitchen list    prints at 11:01              Rafi     2 / 3 / 4
rules           signed by finance            Tania    2 / 5 / 20
people          Ms Salma has done it twice   Tania    1 / 2 / 3
poster          hangs at 4 doors             Mina     1 / 2 / 3

form     (3 + 4 x 5 + 13) / 6 = 36 / 6 = 6 days
rules    (2 + 4 x 5 + 20) / 6 = 42 / 6 = 7 days`,
                note: ['The signature takes longer than the programming. It should therefore start on the first day.', 'প্রোগ্রাম লেখার চেয়ে সই পেতে বেশি সময় লাগে। তাই সেটি শুরু হওয়া উচিত প্রথম দিনেই।'] },
            mistakes: [['Halving the estimate of the team because the date is fixed.', 'তারিখ ঠিক করা আছে বলে দলের আন্দাজ অর্ধেক করে দেওয়া।'], ['Letting a task go to "90 percent" for three weeks.', 'একটি কাজকে তিন সপ্তাহ ধরে “৯০ শতাংশ শেষ” থাকতে দেওয়া।']],
            task: ['Break down a class picnic into at least twelve results with owner and three numbers. Which invisible tasks did you find?', 'ক্লাসের একটি পিকনিককে অন্তত বারোটি ফলে ভাগ করুন, দায়িত্বশীল আর তিনটি সংখ্যাসহ। কোন অদৃশ্য কাজগুলো পেলেন?'], link: 'kickoff',
            quiz: [
                { q: ['Good 2, normal 4, bad 12. What is the estimate?', 'ভালো ২, স্বাভাবিক ৪, খারাপ ১২। আন্দাজ কত হবে?'], right: '5', wrong: ['4', '6'], why: ['(2 + 16 + 12) / 6 = 5.', '২, ১৬ আর ১২ যোগ করলে ৩০, তাকে ৬ দিয়ে ভাগ।'] },
                { q: ['Which entry can be clearly finished?', 'কোনটি শেষ হলো কি না পরিষ্কার বোঝা যায়?'], right: ['Menu checked by the cook', 'রাঁধুনির দেখে দেওয়া মেনু'], wrong: [['Work on the menu', 'মেনু নিয়ে কাজ করা'], ['Support the kitchen', 'রান্নাঘরকে সাহায্য করা']], why: ['It is a result, either there or not.', 'এটি একটি ফল, হয় আছে, নয়তো নেই।'] },
            ] },
        { id: 'critical-chain', title: ['The longest chain sets the date', 'সবচেয়ে লম্বা শিকলেই ঠিক হয় তারিখ'], min: 30,
            idea: [
                ['Some tasks can run side by side, others must wait. You cannot train people before the form exists. Draw arrows from each task to those that need it, and add up the days along each chain. The longest one is the critical path: it says when you finish at the earliest. A day lost there is a day lost for everybody.', 'কিছু কাজ পাশাপাশি চলতে পারে, কিছু কাজকে অপেক্ষা করতে হয়। ফর্ম তৈরি না হলে মানুষকে শেখানো যায় না। প্রতিটি কাজ থেকে তার ওপর নির্ভর করা কাজগুলোর দিকে তীর আঁকুন, আর প্রতিটি শিকলের দিন যোগ করুন। সবচেয়ে লম্বাটিই critical path: সবচেয়ে তাড়াতাড়ি কবে শেষ হতে পারে, সেটি তা বলে। সেখানে এক দিন দেরি মানে সবার এক দিন দেরি।'],
                ['Tasks on other chains have slack: they may be late a little without harm. This shows where help is useful. Making the poster faster gains nothing. But be careful: if you shorten the longest chain, another one becomes the longest, and you have to look again.', 'অন্য শিকলের কাজগুলোর হাতে বাড়তি সময় থাকে, যাকে বলে slack: একটু দেরি হলেও ক্ষতি নেই। এতে বোঝা যায় কোথায় সাহায্য দিলে লাভ। পোস্টার তাড়াতাড়ি বানিয়ে কিছুই পাওয়া যায় না। তবে সাবধান: সবচেয়ে লম্বাটি ছোট করলে আরেকটি সবচেয়ে লম্বা হয়ে যায়, তখন আবার দেখতে হয়।'],
            ],
            example: { code: `Task             days   needs
A form             6     -
B kitchen list     3     A
C signature        7     -
D training         2     B, C
E poster           2     C
F first day        1     D, E

A-B-D-F   6 + 3 + 2 + 1 = 12     <- critical path
C-D-F     7 + 2 + 1     = 10     slack 2
C-E-F     7 + 2 + 1     = 10     E may be 2 days late

A shortened to 3 days:  A-B-D-F = 9, now C-D-F with 10 decides.
Three days of work saved, only two days won.`,
                note: ['That is the surprise in each project: the gain is smaller than the effort, because the next chain is waiting behind.', 'প্রতিটি প্রজেক্টে এই চমকটি থাকে: পরিশ্রমের চেয়ে লাভ কম, কারণ পেছনে পরের শিকলটি দাঁড়িয়ে আছে।'] },
            mistakes: [['Adding up all days of all tasks: 21 instead of 12.', 'সব কাজের সব দিন যোগ করা: ১২-এর জায়গায় ২১।'], ['Forgetting that one person cannot do two parallel tasks.', 'একজন মানুষ যে একসঙ্গে দুটি কাজ করতে পারেন না, তা ভুলে যাওয়া।']],
            task: ['Draw the arrows for your picnic, find the critical path and the slack of two tasks. What changes if the bus booking takes four days longer?', 'আপনার পিকনিকের তীরগুলো আঁকুন, critical path আর দুটি কাজের slack বের করুন। বাস ঠিক করতে চার দিন বেশি লাগলে কী বদলায়?'], link: 'textbook',
            quiz: [
                { q: ['Chains of 12, 10 and 9 days run side by side. When are you finished at the earliest?', '১২, ১০ আর ৯ দিনের তিনটি শিকল পাশাপাশি চলছে। সবচেয়ে তাড়াতাড়ি কবে শেষ হবে?'], right: ['After 12 days', '১২ দিন পরে'], wrong: [['After 31 days', '৩১ দিন পরে'], ['After 9 days', '৯ দিন পরে']], why: ['The longest one decides.', 'ঠিক করে সবচেয়ে লম্বাটি।'] },
                { q: ['A chain of 10 days beside a critical one of 12. How much slack does it have?', '১২ দিনের critical path-এর পাশে ১০ দিনের একটি শিকল। এর slack কত?'], right: ['2 days', '২ দিন'], wrong: [['10 days', '১০ দিন'], ['None', 'একটুও না']], why: ['12 minus 10.', '১২ থেকে ১০ বাদ দিলেই পাওয়া যায়।'] },
            ] },
        { id: 'risk-status', title: ['Bad news on Monday, not on the last day', 'খারাপ খবর সোমবারে, শেষ দিনে নয়'], min: 20,
            idea: [
                ['A risk is something that has not happened yet. Write it as a sentence: because of..., it could happen that..., and then.... Give likelihood and harm from 1 to 5 and multiply. For the greatest ones choose: avoid it, make it smaller, hand it over, or accept it with open eyes. Each gets a name and a sign by which you notice it early.', 'ঝুঁকি মানে এমন কিছু, যা এখনো ঘটেনি। এক বাক্যে লিখুন: এই কারণে, এমন হতে পারে, আর তাহলে এই ক্ষতি হবে। সম্ভাবনা আর ক্ষতিকে ১ থেকে ৫ নম্বর দিয়ে গুণ করুন। বড়গুলোর জন্য ঠিক করুন: এড়াব, কমাব, অন্যের হাতে দেব, নাকি জেনেশুনে মেনে নেব। প্রতিটির একজন দায়িত্বশীল থাকবে, আর এমন একটি লক্ষণ, যা দেখে আগেভাগেই টের পাওয়া যায়।'],
                ['Look at the list ten minutes each week; otherwise it is decoration. And report honestly with three colours: green is on the way, yellow is in danger, but we have a plan, red needs a decision from you. Projects that are green for twelve weeks and red in the thirteenth were never green.', 'প্রতি সপ্তাহে দশ মিনিট তালিকাটি দেখুন, নইলে সেটি শুধু সাজসজ্জা। আর তিন রঙে সৎভাবে জানান: সবুজ মানে ঠিক পথে, হলুদ মানে বিপদ আছে তবে আমাদের পরিকল্পনাও আছে, লাল মানে আপনার সিদ্ধান্ত লাগবে। যে প্রজেক্ট বারো সপ্তাহ সবুজ থেকে তেরোতে লাল হয়, সেটি কখনোই সবুজ ছিল না।'],
            ],
            example: { code: `Risk                                            L x H    what, who
Because the network fails at 12:30, the list     4 x 5   print at 11:01,
might not open, and the kitchen stands still.     = 20   paper copy (Rafi)
Because finance changes staff, the signature     3 x 4   ask now, name a
could be late, and training moves.                = 12   deputy (Tania)
Because of rain fewer come on the first day.     3 x 1   accept
                                                  = 3
Status, week 3
YELLOW  signature 4 days late. Plan: temporary permit until 30 May.
        I need from you: a call to finance by Wednesday.`,
                note: ['The status ends with one clear request. The boss can help in two minutes.', 'খবরটি শেষ হয় একটি পরিষ্কার অনুরোধ দিয়ে। বস দুই মিনিটেই সাহায্য করতে পারেন।'] },
            mistakes: [['Writing "risk: delay". From what, and what then?', '“ঝুঁকি: দেরি” লেখা। কীসের জন্য, আর তাহলে কী হবে?'], ['Punishing the person who brings bad news. Next time nobody will.', 'খারাপ খবর আনা মানুষটিকে শাস্তি দেওয়া। পরের বার আর কেউ আনবেন না।']],
            task: ['Write five risks for your picnic in full sentences, multiply, and give the two greatest a measure, a name and an early sign.', 'আপনার পিকনিকের পাঁচটি ঝুঁকি পুরো বাক্যে লিখুন, গুণ করুন, আর সবচেয়ে বড় দুটির ব্যবস্থা, দায়িত্বশীল আর আগাম লক্ষণ ঠিক করুন।'], link: 'uva',
            quiz: [
                { q: ['Likelihood 3, harm 4. What is the value?', 'সম্ভাবনা ৩, ক্ষতি ৪। মান কত?'], right: '12', wrong: ['7', '34'], why: ['The two are multiplied.', 'দুটি গুণ করা হয়।'] },
                { q: ['What does yellow mean in a status report?', 'রিপোর্টে হলুদ মানে কী?'], right: ['In danger, but there is a plan', 'বিপদ আছে, তবে পরিকল্পনাও আছে'], wrong: [['Everything is finished', 'সব শেষ'], ['Nobody knows', 'কেউ জানে না']], why: ['Red would mean: we need your decision.', 'লাল হলে বোঝাত, আপনার সিদ্ধান্ত লাগবে।'] },
            ] },
    ],
    agile: [
        { id: 'scrum-roles', title: ['One team, three jobs', 'এক দল, তিন দায়িত্ব'], min: 20,
            idea: [
                ['Scrum is a small frame: a team of usually ten people or fewer that delivers something usable in short cycles. The Product Owner decides the order of the work. The Developers decide how it is done and how much fits in. The Scrum Master makes sure that the team works well and removes obstacles. None of them is the boss of the others.', 'Scrum ছোট একটি কাঠামো: সাধারণত দশজন বা তার কম মানুষের একটি দল, যারা ছোট ছোট চক্রে ব্যবহার করার মতো কিছু তৈরি করে। Product Owner ঠিক করেন কোন কাজ আগে। Developers ঠিক করেন কীভাবে হবে, আর কতটুকু আঁটবে। Scrum Master দেখেন দলটি যেন ভালোভাবে কাজ করে, আর বাধা সরান। কেউ কারও বস নন।'],
                ['Trouble begins when the jobs mix. If the Product Owner is three people, there are three orders. If the boss puts in "just this small thing", the plan is worthless. Questions about "what" go to one, questions about "how" go to the others. The official guide has only about 13 pages; read it yourself before you believe a video.', 'দায়িত্ব মিশে গেলেই ঝামেলা শুরু হয়। Product Owner তিনজন হলে ক্রমও হয় তিনটি। বস যদি “শুধু এই ছোট কাজটা” ঢুকিয়ে দেন, পরিকল্পনার আর দাম থাকে না। “কী করব” প্রশ্ন যায় একজনের কাছে, “কীভাবে করব” যায় বাকিদের কাছে। মূল নির্দেশিকাটি মাত্র ১৩ পাতার মতো। ভিডিও বিশ্বাস করার আগে নিজে পড়ে নিন।'],
            ],
            example: { code: `Question                                    Who answers
Reminder or wallet first?                   Product Owner
How long does the wallet take?              Developers
Which database?                             Developers
We wait 4 days for access. Who helps?       Scrum Master, with others
May we release it on Thursday?              Product Owner, if it is "done"
The boss wants a report by tonight          to the Product Owner:
                                            what goes out instead?`,
                note: ['"What goes out instead?" is the most useful question of a Product Owner.', '“তার বদলে কোনটা বাদ যাবে?”, Product Owner-এর সবচেয়ে কাজের প্রশ্ন এটি।'] },
            mistakes: [['Making the Scrum Master the secretary who books rooms.', 'Scrum Master-কে সভার ঘর ঠিক করা সহকারী বানিয়ে ফেলা।'], ['Letting the Product Owner tell the Developers how many days they need.', 'Developers-এর কত দিন লাগবে, তা Product Owner-কে দিয়ে বলানো।']],
            task: ['Watch a team or club for a week. Who decides about the order, who about the way, who removes obstacles? Where is it mixed up?', 'এক সপ্তাহ একটি দল বা ক্লাবকে দেখুন। ক্রম কে ঠিক করেন, পথ কে, আর বাধা কে সরান? কোথায় সব গুলিয়ে যায়?'], link: 'guide',
            quiz: [
                { q: ['Who decides what is built first?', 'কোনটি আগে বানানো হবে, কে ঠিক করেন?'], right: 'Product Owner', wrong: ['Scrum Master', ['The loudest person', 'সবচেয়ে জোরে কথা বলা মানুষ']], why: ['One person is responsible for the order.', 'ক্রমের দায়িত্ব একজনেরই।'] },
                { q: ['Who says how much work fits in a cycle?', 'এক চক্রে কতটুকু কাজ আঁটবে, কে বলবেন?'], right: ['The Developers', 'Developers'], wrong: [['The customer', 'গ্রাহক'], ['The finance office', 'হিসাব বিভাগ']], why: ['They do the work.', 'কাজটি তো তাঁরাই করবেন।'] },
            ] },
        { id: 'sprint-cycle', title: ['Two weeks, one goal', 'দুই সপ্তাহ, একটি লক্ষ্য'], min: 25,
            idea: [
                ['A Sprint is a box of fixed length, at most one month, often two weeks. It never gets longer; if there is too much, content goes out. It has one goal: "a class can order the dish of the day". At the beginning you plan, each day you meet for 15 minutes, at the end you show it to real people, and then you talk about how you worked.', 'Sprint হলো নির্দিষ্ট মাপের একটি বাক্স, সর্বোচ্চ এক মাস, প্রায়ই দুই সপ্তাহ। এটি কখনো লম্বা হয় না, বেশি হয়ে গেলে কাজ কমে। এর লক্ষ্য একটিই: “একটি ক্লাস আজকের খাবার অর্ডার করতে পারবে”। শুরুতে পরিকল্পনা, প্রতিদিন ১৫ মিনিটের দেখা, শেষে আসল মানুষকে দেখানো, আর তারপর নিজেদের কাজের ধরন নিয়ে কথা।'],
                ['The daily meeting is not a report to the boss. It asks: do we still reach the goal, and what do we change today? The review at the end is not a theatre with slides but the thing itself. And the retrospective should lead to one change that you really try in the next two weeks, not to twelve wishes.', 'প্রতিদিনের সভা বসকে রিপোর্ট দেওয়া নয়। সেখানে প্রশ্ন একটিই: লক্ষ্যে পৌঁছাব তো, আর আজ কী বদলাব? শেষের review স্লাইডের নাটক নয়, আসল জিনিসটাই দেখানো। আর retrospective থেকে আসবে একটি বদল, যা পরের দুই সপ্তাহে সত্যিই করে দেখা হবে, বারোটি ইচ্ছার তালিকা নয়।'],
            ],
            example: { code: `Sprint 4, two weeks
Goal     class 11-B orders the dish of the day by itself
Mon      plan: 6 items, 2 kept out on purpose
daily    9:00-9:15 at the board: "the printer blocks the goal"
         -> two people solve it today, the poster waits
day 6    too much: item 5 goes out, the goal stays
Fri      review: 11-B orders live; 3 of 25 look for "cancel"
         -> new item, the Product Owner decides on the place
Fri      looking back: tests always come last
         -> from Monday: only 3 items open at once`,
                note: ['On day 6 content was given up, not the goal and not the Friday.', 'ষষ্ঠ দিনে ছাড়া হলো কাজ, লক্ষ্যও নয়, শুক্রবারও নয়।'] },
            mistakes: [['Extending the Sprint by three days "only this time".', '“শুধু এবারই” বলে Sprint তিন দিন বাড়ানো।'], ['Having a Sprint with nine items and no goal.', 'নয়টি কাজ আছে, অথচ কোনো লক্ষ্য নেই, এমন Sprint চালানো।']],
            task: ['Plan a one-week Sprint for a study group with one goal. Meet 10 minutes a day, show the result to someone, and choose one change.', 'পড়ার দলের জন্য এক লক্ষ্যের এক সপ্তাহের একটি Sprint ভাবুন। দিনে ১০ মিনিট বসুন, ফল কাউকে দেখান, আর একটি বদল ঠিক করুন।'], link: 'guide',
            quiz: [
                { q: ['There is too much work in the Sprint. What do you do?', 'Sprint-এ কাজ বেশি হয়ে গেছে। কী করবেন?'], right: ['Take content out, keep the goal', 'কাজ কমাব, লক্ষ্য ঠিক রাখব'], wrong: [['Extend the Sprint', 'Sprint লম্বা করব'], ['Leave out the testing', 'পরীক্ষা বাদ দেব']], why: ['The length is fixed.', 'দৈর্ঘ্য তো নির্দিষ্ট।'] },
                { q: ['How long may a Sprint be at most?', 'Sprint সর্বোচ্চ কত লম্বা হতে পারে?'], right: ['One month', 'এক মাস'], wrong: [['Three months', 'তিন মাস'], ['As long as needed', 'যত দরকার']], why: ['So the Scrum Guide says; many choose two weeks.', 'Scrum Guide তাই বলে, অনেকে দুই সপ্তাহ নেন।'] },
            ] },
        { id: 'done-means-done', title: ['"Done, only testing is missing"', '“হয়ে গেছে, শুধু পরীক্ষা বাকি”'], min: 20,
            idea: [
                ['Two people say "done". One means "it runs on my laptop", the other "a student can use it". The Definition of Done is a short list that holds for every item: reviewed, tested, texts in both languages, accessible, documented, usable. What does not meet it is not done, is not shown, and goes back into the list.', 'দুজন বলেন “হয়ে গেছে”। একজন বোঝান “আমার ল্যাপটপে চলে”, আরেকজন বোঝান “একজন শিক্ষার্থী ব্যবহার করতে পারেন”। Definition of Done হলো ছোট একটি তালিকা, যা প্রতিটি কাজের জন্য খাটে: আরেকজন দেখেছেন, পরীক্ষা হয়েছে, দুই ভাষায় লেখা আছে, সবাই ব্যবহার করতে পারেন, নোট আছে, চালু করা যায়। তালিকা না মিললে কাজটি শেষ নয়, দেখানো হয় না, আবার তালিকায় ফেরে।'],
                ['It seems strict and it makes you faster, because half-finished things pile up and explode at the end. Distinguish it from the acceptance criteria: those belong to one story ("closed at 11:00"), Done belongs to all. Begin with five points that you can really keep, and add one when you have been bitten.', 'কড়া মনে হলেও এতে কাজ দ্রুত হয়, কারণ আধা-শেষ জিনিস জমতে জমতে শেষে বিস্ফোরণ ঘটায়। Acceptance criteria-র সঙ্গে গুলিয়ে ফেলবেন না: সেগুলো একটি story-র (“১১টায় বন্ধ”), আর Done সবার জন্য। সত্যিই মানতে পারবেন এমন পাঁচটি দিয়ে শুরু করুন, আর কোথাও ঠকলে একটি যোগ করুন।'],
            ],
            example: { code: `Our Done (valid for every item)
[ ] a second person has looked at it
[ ] all tests are green, also the old ones
[ ] texts in Bangla and English, read by a human
[ ] works with keyboard and on a 360-pixel phone
[ ] the kitchen knows about it
[ ] switched on in the test system

Sprint 4: 6 items started
4 fulfil all six -> 4 done
"Wallet, 95 %"   -> not done, counts 0, goes back to the list`,
                note: ['95 percent counts as zero. It sounds hard, but a bridge of 95 percent helps nobody either.', '৯৫ শতাংশ মানে শূন্য। শুনতে কড়া, কিন্তু ৯৫ শতাংশ তৈরি সেতু দিয়েও তো কেউ পার হতে পারেন না।'] },
            mistakes: [['Dropping the list in the last week because of the date.', 'তারিখের চাপে শেষ সপ্তাহে তালিকাটি বাদ দেওয়া।'], ['Writing 40 points that everybody ticks blindly.', '৪০টি পয়েন্ট লেখা, যেগুলোতে সবাই না দেখেই টিক দেন।']],
            task: ['Write a Done list with five points for homework or a club poster. Check your last three works with it honestly.', 'বাড়ির কাজ বা ক্লাবের পোস্টারের জন্য পাঁচ পয়েন্টের একটি Done তালিকা লিখুন। নিজের শেষ তিনটি কাজ সৎভাবে মিলিয়ে দেখুন।'], link: 'open',
            quiz: [
                { q: ['An item is 95 percent finished at the end. How do you count it?', 'শেষে একটি কাজ ৯৫ শতাংশ হয়েছে। কীভাবে গুনবেন?'], right: ['Not done', 'শেষ হয়নি'], wrong: [['As 0.95', '০.৯৫ ধরব'], ['As done, with a note', 'শেষ, সঙ্গে একটি নোট']], why: ['Nobody can use it yet.', 'এখনো কেউ সেটি ব্যবহার করতে পারেন না।'] },
                { q: ['"Ordering closes at 11:00": where does it belong?', '“অর্ডার ১১টায় বন্ধ হবে”: এটি কোথায় থাকবে?'], right: ['In the acceptance criteria of that story', 'ওই story-র acceptance criteria-তে'], wrong: ['Definition of Done', ['In the roadmap', 'Roadmap-এ']], why: ['It holds only for this one story.', 'এটি শুধু ওই একটি story-র জন্য খাটে।'] },
            ] },
        { id: 'kanban-flow', title: ['Stop starting, start finishing', 'শুরু করা থামান, শেষ করা শুরু করুন'], min: 25,
            idea: [
                ['Whoever washes one plate, begins with the floor and peels potatoes in between, has nothing ready after an hour. Kanban makes the work visible on a board and limits how much may be open: for example two items in "doing". When the column is full, you do not begin something new; you help finish.', 'একটি থালা ধুতে ধুতে মেঝে মোছা শুরু করে, মাঝে আলু ছিললে এক ঘণ্টা পরে কিছুই শেষ হয় না। Kanban কাজগুলো একটি বোর্ডে চোখের সামনে আনে, আর একসঙ্গে কতটা খোলা থাকবে তার সীমা বসায়: যেমন “চলছে” ঘরে সর্বোচ্চ দুটি। ঘর ভরা থাকলে নতুন কিছু শুরু করবেন না, অন্যেরটি শেষ করতে সাহায্য করবেন।'],
                ['A simple law stands behind it, Little\'s law: average time per item = items open / items finished per day. With 12 open and 2 finished each day an item takes 6 days. With 6 open, only 3. Nobody worked faster. Look at the board from right to left, for the item nearest to the finish is worth most.', 'এর পেছনে আছে সহজ একটি নিয়ম, Little-এর সূত্র: একটি কাজের গড় সময় = খোলা কাজের সংখ্যা / প্রতিদিন শেষ হওয়া কাজ। ১২টি খোলা আর দিনে ২টি শেষ হলে একটি কাজে লাগে ৬ দিন। ৬টি খোলা থাকলে মাত্র ৩ দিন। কেউ কিন্তু জোরে কাজ করেননি। বোর্ডটি দেখুন ডান থেকে বাঁয়ে, কারণ শেষের সবচেয়ে কাছের কাজটির দামই সবচেয়ে বেশি।'],
            ],
            example: { code: `TODO        DOING (max 2)   CHECK (max 2)     DONE
wallet      menu  Rafi      cancel  FULL      reminder
poster      list  Mina      receipt FULL      order form
report

Mina finishes "list". CHECK is full. What now?
no    take "wallet" and begin
yes   test "cancel", then there is room again

time = open / finished per day     12 / 2 = 6     6 / 2 = 3`,
                note: ['The full column shows where the real bottleneck lies: in checking, not in programming.', 'ভরা ঘরটি দেখিয়ে দেয় আসল আটকানোর জায়গা কোথায়: প্রোগ্রাম লেখায় নয়, পরীক্ষায়।'] },
            mistakes: [['Setting limits and ignoring them on the first busy day.', 'সীমা বসিয়ে প্রথম ব্যস্ত দিনেই তা না মানা।'], ['Having a column "blocked" where cards go to die.', '“আটকে আছে” নামে একটি ঘর রাখা, যেখানে কার্ডগুলো পড়েই থাকে।']],
            task: ['Put your own tasks on a board with at most two in "doing" for one week. Count what is finished per day before and after.', 'এক সপ্তাহ নিজের কাজগুলো একটি বোর্ডে রাখুন, “চলছে” ঘরে সর্বোচ্চ দুটি। আগে আর পরে দিনে কয়টি শেষ হয়, গুনুন।'], link: 'jira',
            quiz: [
                { q: ['15 items are open, 3 are finished each day. How long does one take on average?', '১৫টি কাজ খোলা, দিনে ৩টি শেষ হয়। একটিতে গড়ে কত দিন লাগে?'], right: ['5 days', '৫ দিন'], wrong: [['45 days', '৪৫ দিন'], ['3 days', '৩ দিন']], why: ['15 divided by 3.', '১৫-কে ৩ দিয়ে ভাগ করলেই পাওয়া যায়।'] },
                { q: ['The next column is full. What do you do?', 'পরের ঘরটি ভরা। কী করবেন?'], right: ['Help to finish something there', 'সেখানকার কিছু শেষ করতে সাহায্য করব'], wrong: [['Begin something new', 'নতুন কিছু শুরু করব'], ['Raise the limit', 'সীমা বাড়িয়ে দেব']], why: ['Finishing makes room for everything behind it.', 'একটি শেষ হলেই পেছনের সবকিছুর জায়গা হয়।'] },
            ] },
    ],
    metrics: [
        { id: 'activation-retention', title: ['They came. Did they stay?', 'এলেন তো, থাকলেন কি?'], min: 25,
            idea: [
                ['"1,000 registrations!" It sounds great and says little. Two better questions. Activation: how many reach the first moment at which they feel the benefit, for example the first collected meal? Retention: how many come back in the second, fourth, eighth week? If nobody returns, more advertising only fills a bucket with a hole.', '“১,০০০ জন নিবন্ধন করেছেন!” শুনতে দারুণ, বলে কম। দুটি ভালো প্রশ্ন আছে। Activation: কতজন প্রথম সেই মুহূর্তে পৌঁছান, যখন উপকারটা টের পান, যেমন প্রথম খাবারটি হাতে পাওয়া? Retention: দ্বিতীয়, চতুর্থ, অষ্টম সপ্তাহে কতজন ফিরে আসেন? কেউ না ফিরলে আরও বিজ্ঞাপন মানে ফুটো বালতিতে পানি ঢালা।'],
                ['Draw the way as steps with numbers and look for the biggest fall. And follow groups by the week in which they started, called cohorts. If the curve becomes flat, there are people for whom it has become a habit; talk to them. If it falls to zero, do not repair the colours, but ask again whether the problem is real.', 'পথটি সংখ্যাসহ ধাপে ধাপে আঁকুন, আর সবচেয়ে বড় পতনটি খুঁজুন। কোন সপ্তাহে শুরু করেছেন, সেই অনুযায়ী মানুষদের দলে ভাগ করে অনুসরণ করুন, যাকে বলে cohort। রেখাটি একসময় সমান হলে বুঝবেন, কারও কারও এটি অভ্যাস হয়ে গেছে; তাঁদের সঙ্গে কথা বলুন। শূন্যে নেমে গেলে রং ঠিক করবেন না, আবার ভাবুন সমস্যাটি আদৌ সত্যি কি না।'],
            ],
            example: { code: `Way                       people   of the step before
registered                 400
opened the menu            320      80 %
ordered once               128      40 %   <- biggest fall
collected the meal         120      94 %
activation 120 / 400 = 30 %

Started in    week 1   week 2   week 4   week 8
March (120)    100 %     55 %     41 %     40 %    flat: a habit
April  (90)    100 %     38 %     20 %      6 %    what changed?`,
                note: ['In April the collection desk was moved to the second floor. The table shows it before anybody complains.', 'এপ্রিলে খাবার নেওয়ার জায়গা দোতলায় সরানো হয়েছিল। কেউ অভিযোগ করার আগেই টেবিলটি তা দেখিয়ে দেয়।'] },
            mistakes: [['Defining activation as "has clicked somewhere".', '“কোথাও একটা ক্লিক করেছেন”, একেই activation ধরা।'], ['Mixing all months in one average, so that April disappears.', 'সব মাস এক গড়ে মেশানো, ফলে এপ্রিলের সমস্যা চাপা পড়ে।']],
            task: ['Choose an app you gave up. What would its first useful moment have been, and at which step did you leave?', 'ছেড়ে দেওয়া একটি অ্যাপের কথা ভাবুন। তার প্রথম কাজের মুহূর্তটি কী হতে পারত, আর কোন ধাপে আপনি চলে গেলেন?'], link: 'northstar',
            quiz: [
                { q: ['500 registered, 150 reached the first benefit. What is the activation?', '৫০০ জন নিবন্ধন করেছেন, ১৫০ জন প্রথম উপকার পেয়েছেন। Activation কত?'], right: '30 %', wrong: ['15 %', '3.3 %'], why: ['150 divided by 500.', '১৫০-কে ৫০০ দিয়ে ভাগ করলে পাওয়া যায়।'] },
                { q: ['Retention falls to nearly zero. What helps least?', 'Retention প্রায় শূন্যে নেমেছে। কোনটিতে সবচেয়ে কম লাভ?'], right: ['Buying more visitors', 'আরও দর্শক কেনা'], wrong: [['Talking to people who left', 'চলে যাওয়া মানুষের সঙ্গে কথা বলা'], ['Checking the problem again', 'সমস্যাটি আবার যাচাই করা']], why: ['They would leave as well.', 'তাঁরাও তো চলে যাবেন।'] },
            ] },
        { id: 'north-star', title: ['One star and one guard', 'একটি ধ্রুবতারা, একটি পাহারাদার'], min: 20,
            idea: [
                ['With 40 numbers on the wall everyone finds one that has risen. Choose one that grows only when people have a real benefit: not "registrations" but "meals collected without waiting per week". It belongs between user and business: if it rises, both are better off a little later.', 'দেয়ালে ৪০টি সংখ্যা থাকলে সবাই এমন একটি খুঁজে পান, যা বেড়েছে। এমন একটি বাছুন, যা কেবল মানুষের সত্যিকারের উপকার হলেই বাড়ে: “নিবন্ধন” নয়, “প্রতি সপ্তাহে অপেক্ষা ছাড়া নেওয়া খাবার”। এটি থাকবে ব্যবহারকারী আর ব্যবসার মাঝখানে: বাড়লে কিছুদিন পরে দুই পক্ষেরই ভালো হয়।'],
                ['Every number can be cheated. Free meals make this one rise as well. So set a guard beside it that must not get worse, such as profit per meal or complaints. Under the star hang three or four numbers which the team can move directly: more orders at 10:30, fewer cancelled ones, quicker desk.', 'যেকোনো সংখ্যাকেই ফাঁকি দেওয়া যায়। বিনা মূল্যে খাবার দিলেও এটি বাড়ে। তাই পাশে একটি পাহারাদার রাখুন, যেটি খারাপ হতে পারবে না, যেমন প্রতি খাবারে লাভ বা অভিযোগের সংখ্যা। ধ্রুবতারার নিচে থাকবে তিন-চারটি সংখ্যা, যা দল সরাসরি নাড়াতে পারে: সাড়ে দশটার অর্ডার বাড়ানো, বাতিল কমানো, কাউন্টার দ্রুত করা।'],
            ],
            example: { code: `Candidates                       grows without any benefit?
registrations                    yes, through advertising
time in the app                  yes, if it is confusing!
orders                           partly: ordered, not collected
meals collected in under 3 min   hardly                     <- star

Guard     complaints per 100 meals stay under 2
Levers    orders per student | share collected | speed of the desk

Week 14   820 meals (+9 %)   complaints 1.4   ok
Week 15   990 meals (+21 %)  complaints 4.1   STOP: cook is overloaded`,
                note: ['Without the guard week 15 would have been celebrated with cake.', 'পাহারাদার না থাকলে ১৫ নম্বর সপ্তাহটি কেক কেটে উদ্‌যাপন করা হতো।'] },
            mistakes: [['Choosing a number that comes only once a year.', 'বছরে একবার আসে এমন সংখ্যা বেছে নেওয়া।'], ['Tying the salary to the one number. People will bend it.', 'ওই এক সংখ্যার সঙ্গে বেতন জুড়ে দেওয়া। তখন মানুষ সেটিকে বাঁকিয়ে ফেলবেন।']],
            task: ['Find a star, a guard and three levers for a library. How could someone cheat the star?', 'একটি লাইব্রেরির জন্য একটি ধ্রুবতারা, একটি পাহারাদার আর নাড়ানো যায় এমন তিনটি সংখ্যা ঠিক করুন। ধ্রুবতারাকে কীভাবে ফাঁকি দেওয়া যেত?'], link: 'northstar',
            quiz: [
                { q: ['Which number suits as the main measure of a learning app?', 'শেখার অ্যাপের মূল সংখ্যা কোনটি হতে পারে?'], right: ['Exercises solved correctly per week', 'সপ্তাহে ঠিকভাবে করা অনুশীলন'], wrong: [['Downloads', 'Download সংখ্যা'], ['Minutes with the app open', 'অ্যাপ খোলা থাকার মিনিট']], why: ['It grows only when somebody learns.', 'কেউ সত্যিই শিখলে তবেই এটি বাড়ে।'] },
                { q: ['What is the guard number for?', 'পাহারাদার সংখ্যাটি কেন রাখা হয়?'], right: ['It shows damage caused by chasing the star', 'মূল সংখ্যার পেছনে ছুটতে গিয়ে ক্ষতি হচ্ছে কি না দেখায়'], wrong: [['It protects the building', 'ভবন পাহারা দেয়'], ['It replaces the star', 'মূল সংখ্যার বদলে কাজ করে']], why: ['One number alone can always be cheated.', 'একা একটি সংখ্যাকে সব সময়ই ফাঁকি দেওয়া যায়।'] },
            ] },
        { id: 'compare-groups', title: ['The average hides the news', 'গড়ের আড়ালে আসল খবর'], min: 25,
            idea: [
                ['On average the waiting time fell. Wonderful, until you separate: for those who order in advance it fell from 14 to 2 minutes, for all others it rose from 14 to 19. Always split before you decide: by new and old users, by phone, by day, by language. The most important message is often in the smallest group.', 'গড়ে অপেক্ষার সময় কমেছে। চমৎকার, যতক্ষণ না আলাদা করে দেখেন: আগে অর্ডার করা মানুষের ১৪ থেকে ২ মিনিটে নেমেছে, আর বাকিদের ১৪ থেকে উঠেছে ১৯-এ। সিদ্ধান্তের আগে সব সময় ভাগ করে দেখুন: নতুন আর পুরোনো, ফোন, দিন, ভাষা। সবচেয়ে জরুরি খবরটি প্রায়ই থাকে সবচেয়ে ছোট দলে।'],
                ['And "after" does not mean "because of". Orders rose after the new poster, but also after the exam week. If you can, let chance decide who sees the new version, and compare at the same time. If not, compare with a group that has not changed. And before reading a result ask: how many people is it, really?', 'আর “পরে” মানেই “কারণে” নয়। নতুন পোস্টারের পরে অর্ডার বেড়েছে, কিন্তু পরীক্ষার সপ্তাহও তো তখনই শেষ হলো। সম্ভব হলে লটারি করে ঠিক করুন কে নতুনটি দেখবেন, আর একই সময়ে তুলনা করুন। না পারলে এমন একটি দলের সঙ্গে মেলান, যাদের কিছুই বদলায়নি। আর ফল পড়ার আগে জিজ্ঞেস করুন: আসলে এরা কয়জন?'],
            ],
            example: { code: `Waiting time in minutes     before   after   people
all together                  14      12.2    500
ordered in advance            14       2      200
queue without order           14      19      300

(200 x 2 + 300 x 19) / 500 = 6,100 / 500 = 12.2

Orders after the poster       building with   building without
before                             60               58
after                              84               80
growth                            +24              +22   -> poster: +2`,
                note: ['+24 looked like a success of the poster. The second building shows: it was the end of the exams.', '+২৪ দেখে মনে হয়েছিল পোস্টারের সাফল্য। দ্বিতীয় ভবন দেখিয়ে দিল: আসলে পরীক্ষা শেষ হয়েছিল।'] },
            mistakes: [['Splitting so long until some tiny group shows what you hoped for.', 'যা আশা করেছিলেন তা কোনো ছোট দলে না পাওয়া পর্যন্ত ভাগ করতেই থাকা।'], ['Presenting only the average, although you know the groups.', 'দলগুলোর খবর জেনেও শুধু গড় দেখানো।']],
            task: ['Collect the way to college of 20 people in minutes. Compare the average with the averages by bus, foot and motorbike. Which story does the total hide?', '২০ জনের কলেজে আসার সময় মিনিটে জোগাড় করুন। মোট গড়ের সঙ্গে বাস, হাঁটা আর মোটরসাইকেলের গড় মেলান। মোট গড় কোন গল্পটি লুকায়?'], link: 'gpm',
            quiz: [
                { q: ['100 people wait 2 minutes, 300 wait 10. What is the average?', '১০০ জন ২ মিনিট আর ৩০০ জন ১০ মিনিট অপেক্ষা করেন। গড় কত?'], right: ['8 minutes', '৮ মিনিট'], wrong: [['6 minutes', '৬ মিনিট'], ['12 minutes', '১২ মিনিট']], why: ['(200 + 3,000) / 400 = 8.', '২০০ আর ৩,০০০ যোগ করে ৪০০ দিয়ে ভাগ।'] },
                { q: ['Orders rose after the poster. What do you check?', 'পোস্টারের পরে অর্ডার বেড়েছে। কী মিলিয়ে দেখবেন?'], right: ['Whether they also rose where no poster hung', 'যেখানে পোস্টার ছিল না, সেখানেও বেড়েছে কি না'], wrong: [['Nothing, it worked', 'কিছু না, কাজ হয়েছে'], ['The colour of the poster', 'পোস্টারের রং']], why: ['Only the difference between both belongs to the poster.', 'দুইয়ের তফাতটুকুই শুধু পোস্টারের কৃতিত্ব।'] },
            ] },
    ],
    'money-launch': [
        { id: 'contribution-churn', title: ['Does each sale bring us forward?', 'প্রতিটি বিক্রিতে কি আমরা এগোই?'], min: 25,
            idea: [
                ['Take one sale and subtract everything that comes only with it: material, delivery, payment fee, support. What remains is the contribution. It has to carry rent and salaries. If it is below zero, each new customer makes you poorer, and "we make it up in quantity" is a sad joke.', 'একটি বিক্রি নিন, আর শুধু সেটির জন্য যা যা খরচ হয় সব বাদ দিন: উপকরণ, ডেলিভারি, টাকা নেওয়ার ফি, support। যা থাকে, তা-ই contribution। এটি দিয়েই চলবে ভাড়া আর বেতন। শূন্যের নিচে হলে প্রতিটি নতুন গ্রাহক আপনাকে আরও গরিব করেন, আর “বেশি বেচে পুষিয়ে নেব” তখন দুঃখের একটি কৌতুক।'],
                ['With monthly customers there are two more questions. Churn: how many leave each month? At 10 percent a customer stays about 1 / 0.10 = 10 months. Payback: after how many months has the cost of winning come back? If they leave before that, you have paid for the pleasure of knowing them.', 'মাসে মাসে টাকা দেওয়া গ্রাহক হলে আরও দুটি প্রশ্ন আসে। Churn: প্রতি মাসে কত শতাংশ চলে যান? ১০ শতাংশ হলে একজন গ্রাহক থাকেন প্রায় ১ / ০.১০ = ১০ মাস। Payback: তাঁকে আনার খরচ কত মাসে ওঠে? তার আগেই চলে গেলে আপনি শুধু পরিচয়ের আনন্দটুকুর জন্যই টাকা দিলেন।'],
            ],
            example: { code: `Lunch by subscription, one customer a month (made-up numbers)
price                         1,500
food            -900
packing         -120
payment fee 2 %  -30
support          -50
contribution     400

won with        1,000 taka     payback 1,000 / 400 = 2.5 months
churn 10 %      stays 10 months   10 x 400 = 4,000 - 1,000 = 3,000
churn 40 %      stays 2.5 months  2.5 x 400 = 1,000 - 1,000 = 0

rent + salaries 60,000    60,000 / 400 = 150 customers to break even`,
                note: ['Same product, same price. Only the churn decides between 3,000 and nothing.', 'একই পণ্য, একই দাম। ৩,০০০ টাকা আর শূন্যের তফাত গড়ে দেয় শুধু churn।'] },
            mistakes: [['Forgetting discounts and returns in the price.', 'দামের হিসাবে ছাড় আর ফেরত ভুলে যাওয়া।'], ['Spreading the rent over the sales and then deciding about one more sale with it.', 'ভাড়া সব বিক্রিতে ভাগ করে বসিয়ে, তারপর বাড়তি একটি বিক্রি নিয়ে সিদ্ধান্ত নেওয়া।']],
            task: ['Calculate the contribution of a cup of tea at a stall by asking the owner. How many cups pay the rent?', 'একটি চায়ের দোকানের মালিককে জিজ্ঞেস করে এক কাপ চায়ের contribution হিসাব করুন। কত কাপে ভাড়া ওঠে?'], link: 'gpm',
            quiz: [
                { q: ['5 percent leave each month. How long does a customer stay on average?', 'প্রতি মাসে ৫ শতাংশ চলে যান। একজন গ্রাহক গড়ে কত দিন থাকেন?'], right: ['About 20 months', 'প্রায় ২০ মাস'], wrong: [['5 months', '৫ মাস'], ['50 months', '৫০ মাস']], why: ['1 divided by 0.05.', '১-কে ০.০৫ দিয়ে ভাগ করলেই পাওয়া যায়।'] },
                { q: ['Price 200, costs that come with each sale 230. What happens with more sales?', 'দাম ২০০, প্রতিটি বিক্রির সঙ্গে খরচ ২৩০। বিক্রি বাড়লে কী হবে?'], right: ['The loss grows', 'লোকসান বাড়বে'], wrong: [['The profit grows', 'লাভ বাড়বে'], ['Nothing changes', 'কিছুই বদলাবে না']], why: ['Every sale costs 30 taka.', 'প্রতিটি বিক্রিতে ৩০ টাকা যায়।'] },
            ] },
        { id: 'launch-plan', title: ['Open the door a little first', 'আগে দরজাটি একটু খুলুন'], min: 25,
            idea: [
                ['A launch with fireworks for all has one disadvantage: all see the mistakes too. Open in steps: the own team, one class, a quarter, everyone. Between the steps stands a door with a condition: complaints under 2 of 100, the list printed five days in a row. Whoever does not fulfil it stays before the door.', 'আতশবাজি ফুটিয়ে সবার জন্য একসঙ্গে চালু করার একটি অসুবিধা আছে: ভুলগুলোও সবাই একসঙ্গে দেখেন। ধাপে ধাপে খুলুন: নিজের দল, একটি ক্লাস, চার ভাগের এক ভাগ, তারপর সবাই। প্রতি ধাপের মাঝে থাকবে শর্তসহ একটি দরজা: ১০০-তে ২টির কম অভিযোগ, টানা পাঁচ দিন তালিকা ঠিকমতো ছাপা হয়েছে। শর্ত না মিললে দরজা খোলে না।'],
                ['Plan the way back as well: who may switch it off, how long does it take, what do people see then? Prepare those who get the questions, such as support and the cash desk, before the first poster hangs. And decide on the day of the launch when you will look: after a day, a week, a month, with which number.', 'ফেরার পথও ভেবে রাখুন: কে বন্ধ করতে পারবেন, কতক্ষণ লাগবে, তখন মানুষ কী দেখবেন? প্রশ্নগুলো যাঁদের কাছে যাবে, যেমন support আর ক্যাশ কাউন্টার, তাঁদের তৈরি করুন প্রথম পোস্টার ওঠার আগেই। আর চালুর দিনেই ঠিক করুন কবে ফিরে দেখবেন: এক দিন, এক সপ্তাহ, এক মাস পরে, আর কোন সংখ্যা দিয়ে।'],
            ],
            example: { code: `Step         who          door to the next step
1 week 1     team, 8      5 days without a manual repair
2 week 2     class 11-B   collected 90 %, complaints under 2 %
3 week 3-4   150 people   cook says yes, wait under 3 min
4 week 5     all 600

Way back     Tania or Rafi, 5 minutes: ordering closed,
             page says "Please come to the desk today"
Before       desk trained, 6 answers on paper, phone number hangs
Look back    day 1, day 7, day 30: meals, complaints, waste

Step 3, day 2: wait 6 min -> door closed, second desk, 3 days later open`,
                note: ['The delay of three days was seen by 150 people. With fireworks it would have been 600.', 'তিন দিনের দেরিটা টের পেলেন ১৫০ জন। আতশবাজি ফুটিয়ে শুরু করলে পেতেন ৬০০ জন।'] },
            mistakes: [['Launching on Thursday evening before a long weekend.', 'লম্বা ছুটির আগের বৃহস্পতিবার সন্ধ্যায় চালু করা।'], ['Celebrating the launch as the goal. It is the beginning of learning.', 'চালু হওয়াকেই লক্ষ্য ভেবে উৎসব করা। আসলে শেখা শুরু হয় এখান থেকেই।']],
            task: ['Write a four-step launch with doors and a way back for a new library card. Who has to be trained before?', 'নতুন লাইব্রেরি কার্ডের জন্য দরজা আর ফেরার পথসহ চার ধাপের চালু করার পরিকল্পনা লিখুন। আগে কাকে শেখাতে হবে?'], link: 'drop',
            quiz: [
                { q: ['The condition of step 2 is not fulfilled. What do you do?', 'দ্বিতীয় ধাপের শর্ত পূরণ হয়নি। কী করবেন?'], right: ['Stay there and repair', 'সেখানেই থেমে ঠিক করব'], wrong: [['Open for everyone anyway', 'তবু সবার জন্য খুলে দেব'], ['Change the condition quietly', 'চুপচাপ শর্ত বদলে দেব']], why: ['That is what the door is for.', 'দরজাটি তো এই জন্যই রাখা।'] },
                { q: ['Who has to be prepared before the first poster?', 'প্রথম পোস্টার ওঠার আগে কাদের তৈরি করতে হবে?'], right: ['Those who will get the questions', 'প্রশ্নগুলো যাঁদের কাছে যাবে'], wrong: [['Only the director', 'শুধু পরিচালক'], ['Nobody', 'কাউকে না']], why: ['People ask at the desk, not in the office.', 'মানুষ জিজ্ঞেস করেন কাউন্টারে, অফিসে নয়।'] },
            ] },
        { id: 'lead-without-power', title: ['Leading people who do not have to obey', 'যাঁরা আপনার কথা মানতে বাধ্য নন, তাঁদের নিয়ে চলা'], min: 25,
            idea: [
                ['A product manager is responsible for the result and is nobody\'s boss. What works is not orders but clarity: a goal everyone can repeat, open numbers, reasons, and the credit for others. Talk alone with each important person before the big meeting. There should be no surprise there, for in front of others nobody likes to change their mind.', 'Product manager ফলের জন্য দায়ী, কিন্তু কারও বস নন। এখানে আদেশ নয়, কাজ করে স্পষ্টতা: এমন লক্ষ্য যা সবাই মুখে বলতে পারেন, খোলা সংখ্যা, কারণ, আর কৃতিত্ব অন্যদের দেওয়া। বড় সভার আগে প্রতিটি জরুরি মানুষের সঙ্গে আলাদা কথা বলুন। সভায় যেন কোনো চমক না থাকে, কারণ সবার সামনে কেউ মত বদলাতে চান না।'],
                ['Write decisions down in five lines: what, why, which other ways, who decided, when we look again. That ends the eternal "but we said". And collect such pages for your portfolio: the problem, your numbers, a decision you had to correct, what you learned. That convinces more than any certificate, and be honest about what was only practice.', 'সিদ্ধান্ত লিখে রাখুন পাঁচ লাইনে: কী, কেন, আর কী কী পথ ছিল, কে ঠিক করেছেন, কবে আবার দেখব। এতে “কিন্তু আমরা তো বলেছিলাম”, এই অনন্ত তর্ক শেষ হয়। আর এমন পাতাগুলো portfolio-র জন্য জমান: সমস্যা, আপনার সংখ্যা, শুধরাতে হয়েছে এমন একটি সিদ্ধান্ত, কী শিখেছেন। যেকোনো সার্টিফিকেটের চেয়ে এতে বেশি বিশ্বাস জন্মায়। কোনটি শুধু অনুশীলন ছিল, তাও সৎভাবে বলুন।'],
            ],
            example: { code: `Decision 7, 2 June
What      no menu this term; second desk instead
Why       desk: 14 -> 5 min in the 3-day test, 4,000 taka
          menu: 3 person-months, effect unknown (confidence 50 %)
Others    app with pictures | two break times
Decided   Tania, after talks with cook, finance and Rafi
Against   Rafi: "The menu brings more in the long run."  noted
Again     1 October, if the wait is over 5 min

Before the meeting: cook (Mon), finance (Tue), Rafi (Tue, 40 min)
Meeting: 12 minutes`,
                note: ['Rafi lost, but his sentence stands there. Therefore he helps with the desk.', 'রাফির মত টেকেনি, কিন্তু তাঁর কথাটি লেখা আছে। তাই তিনি কাউন্টারের কাজে সাহায্য করছেন।'] },
            mistakes: [['Presenting the work of the team with "I".', 'দলের কাজ “আমি” বলে দেখানো।'], ['Asking for votes on everything until nobody is responsible.', 'সবকিছুতেই ভোট নেওয়া, ফলে শেষে কেউই দায়ী থাকেন না।']],
            task: ['Write a decision from your last group work in this form, including the voice against it. Then make a one-page case study from this course.', 'শেষ দলগত কাজের একটি সিদ্ধান্ত এই ছকে লিখুন, বিপক্ষের কথাটিসহ। তারপর এই কোর্সের কাজ থেকে এক পাতার একটি case study বানান।'], link: 'capm',
            quiz: [
                { q: ['When do you talk to someone who is against it?', 'যিনি বিপক্ষে, তাঁর সঙ্গে কখন কথা বলবেন?'], right: ['Alone, before the meeting', 'সভার আগে, আলাদা করে'], wrong: [['Never', 'কখনোই না'], ['Only in front of everyone', 'শুধু সবার সামনে']], why: ['Alone it is easier to change one\'s mind, also for you.', 'আলাদা বসলে মত বদলানো সহজ, আপনার জন্যও।'] },
                { q: ['Why does a written decision contain a date for looking again?', 'লেখা সিদ্ধান্তে আবার দেখার তারিখ থাকে কেন?'], right: ['Because we may have been wrong', 'কারণ আমাদের ভুলও হতে পারে'], wrong: [['For decoration', 'সাজানোর জন্য'], ['Because the law wants it', 'আইনে লাগে বলে']], why: ['Then correcting it is normal and no defeat.', 'তাহলে শুধরানো স্বাভাবিক ব্যাপার হয়, হার নয়।'] },
            ] },
    ],
});
