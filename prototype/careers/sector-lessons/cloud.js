// Lessons of the cloud and DevOps sector. Format: careers/sector-lessons.js.
SectorLessons.add('cloud', {
    'cloud-basics': [
        { id: 'service-models', title: ['How much do you want to do yourself?', 'কতটুকু কাজ নিজে করতে চান?'], min: 15,
            idea: [
                ['Think of a flat. With IaaS you rent the empty rooms and bring the furniture: a virtual machine, where you install and update everything. With PaaS the flat is furnished: you bring only your code. With SaaS you live in a hotel: you just use the finished program, such as Gmail.', 'একটি ফ্ল্যাটের কথা ভাবুন। IaaS মানে খালি ঘর ভাড়া নেওয়া, আসবাব আপনার: একটি virtual machine পেলেন, সবকিছু ইনস্টল আর আপডেট করবেন নিজে। PaaS মানে সাজানো ফ্ল্যাট: আপনি আনবেন শুধু নিজের কোড। আর SaaS মানে হোটেলে থাকা: তৈরি প্রোগ্রামটি শুধু ব্যবহার করবেন, যেমন Gmail।'],
                ['Each step takes work off you and also takes away freedom. A small team should begin as far to the right as it can, because every server that you do not run needs no update at night. Move to the left only when you can name what you are missing.', 'প্রতিটি ধাপে আপনার কাজ কমে, সঙ্গে স্বাধীনতাও কমে। ছোট দলের উচিত যতটা পারা যায় তৈরি সেবা দিয়ে শুরু করা, কারণ যে সার্ভার আপনি চালান না, রাতে সেটির আপডেটও দিতে হয় না। ঠিক কোন জিনিসটির অভাব হচ্ছে তা বলতে পারলে তবেই নিজে বেশি দায়িত্ব নিন।'],
            ],
            example: { code: `Who looks after it?      IaaS       PaaS       SaaS
building, hardware       provider   provider   provider
operating system         you        provider   provider
your program             you        you        provider
your data, your users    you        you        you`,
                note: ['The last row never changes. Your data stays your job everywhere.', 'শেষ সারিটি কখনো বদলায় না। তথ্যের দায়িত্ব সবখানেই আপনার।'] },
            mistakes: [['Renting a machine for a small website, because "real engineers do that".', '“আসল ইঞ্জিনিয়াররা এমনই করেন” ভেবে ছোট একটি ওয়েবসাইটের জন্য পুরো মেশিন ভাড়া নেওয়া।'], ['Thinking that with SaaS even the data and accounts are the problem of the provider.', 'SaaS নিলে তথ্য আর অ্যাকাউন্টের দায়িত্বও কোম্পানির, এমন ভাবা।']],
            task: ['List eight online services that you or your college use. Sort them into IaaS, PaaS and SaaS, and write who has to install the updates.', 'আপনি বা আপনার কলেজ ব্যবহার করে এমন আটটি অনলাইন সেবার তালিকা করুন। কোনটি IaaS, PaaS আর SaaS, আর আপডেট দেওয়ার দায়িত্ব কার, লিখুন।'], link: 'azure',
            quiz: [
                { q: ['You upload your code and the service runs it. What is this?', 'আপনি শুধু কোড আপলোড করেন, সেবাটি তা চালায়। এটি কী?'], right: 'PaaS', wrong: ['IaaS', 'SaaS'], why: ['The machine and its system belong to the provider, the program is yours.', 'মেশিন আর সিস্টেম কোম্পানির, প্রোগ্রামটি আপনার।'] },
                { q: ['With IaaS, who updates the operating system?', 'IaaS-এ operating system আপডেট করেন কে?'], right: ['You', 'আপনি'], wrong: [['The provider', 'Cloud কোম্পানি'], ['Nobody has to', 'কারও করার দরকার নেই']], why: ['You rented only the empty rooms.', 'আপনি তো শুধু খালি ঘর ভাড়া নিয়েছেন।'] },
            ] },
        { id: 'regions-zones', title: ['Where does the cloud stand?', 'Cloud আসলে কোথায় দাঁড়িয়ে আছে?'], min: 20,
            idea: [
                ['The cloud is a building full of computers. A region is a part of the world, such as Mumbai or Singapore. Inside it are several zones: separate data centres with their own power. If you run two copies in two zones, one may burn down and your site still answers.', 'Cloud আসলে কম্পিউটারে ভরা দালান। Region হলো পৃথিবীর একটি এলাকা, যেমন মুম্বাই বা সিঙ্গাপুর। তার ভেতরে থাকে কয়েকটি zone: আলাদা আলাদা data centre, প্রতিটির নিজের বিদ্যুৎ। দুটি zone-এ দুটি কপি চালালে একটিতে আগুন লাগলেও আপনার সাইট চালু থাকে।'],
                ['Choose the region by three questions. Where are the users? Light and cables need time, so near is fast. What does the law say about where the data may lie? What does it cost, as prices differ? Data that travels between regions, or out to the internet, usually costs extra.', 'Region বেছে নিন তিনটি প্রশ্ন দিয়ে। ব্যবহারকারীরা কোথায় থাকেন? তথ্য যেতে সময় লাগে, তাই কাছে হলে দ্রুত। তথ্য কোথায় রাখা যাবে, আইন কী বলে? আর দাম কত, কারণ সব জায়গায় দাম এক নয়। এক region থেকে আরেকটিতে, বা ইন্টারনেটে তথ্য পাঠালে সাধারণত আলাদা টাকা লাগে।'],
            ],
            example: { code: `Made-up measurement from Dhaka (there and back)
Mumbai       about  50 ms
Singapore    about  60 ms
Frankfurt    about 160 ms
Virginia     about 250 ms

A page that asks the server 10 times, one after the other:
Mumbai 0.5 s     Virginia 2.5 s`,
                note: ['The distance is paid for every question. Fewer questions help as much as a nearer region.', 'প্রতিবার প্রশ্ন করলেই দূরত্বের দাম দিতে হয়। তাই কাছের region নেওয়ার মতোই কাজে দেয় কম প্রশ্ন করা।'] },
            mistakes: [['Putting both copies in the same zone and calling it safe.', 'দুটি কপিই একই zone-এ রেখে নিরাপদ ভাবা।'], ['Taking the region that the website offers first, without looking.', 'ওয়েবসাইটে প্রথমে যে region দেখায়, না দেখেই সেটি নিয়ে নেওয়া।']],
            task: ['Choose a region for a clinic app with patients in Dhaka and Chattogram. Give your reasons on speed, law and price in five sentences.', 'ঢাকা আর চট্টগ্রামের রোগীদের জন্য একটি ক্লিনিকের অ্যাপ হবে। কোন region নেবেন? গতি, আইন আর দাম নিয়ে পাঁচ বাক্যে কারণ লিখুন।'], link: 'awsfree',
            quiz: [
                { q: ['What does a second zone protect against?', 'দ্বিতীয় একটি zone কিসের হাত থেকে বাঁচায়?'], right: ['The loss of one data centre', 'একটি data centre বন্ধ হয়ে যাওয়া থেকে'], wrong: [['A mistake in your code', 'কোডের ভুল থেকে'], ['A stolen password', 'পাসওয়ার্ড চুরি থেকে']], why: ['A mistake in the code runs in both zones.', 'কোডে ভুল থাকলে তা দুই zone-এই চলবে।'] },
                { q: ['60 ms for each question, 10 questions in a row. How long?', 'প্রতি প্রশ্নে ৬০ ms, পরপর ১০টি প্রশ্ন। মোট কত সময়?'], right: ['0.6 seconds', '০.৬ সেকেন্ড'], wrong: [['0.06 seconds', '০.০৬ সেকেন্ড'], ['6 seconds', '৬ সেকেন্ড']], why: ['10 x 60 ms is 600 ms.', '১০ × ৬০ ms = ৬০০ ms।'] },
            ] },
        { id: 'shared-duty', title: ['The lock is theirs, the key is yours', 'তালা তাদের, চাবি আপনার'], min: 15,
            idea: [
                ['Providers guard buildings, cables and hardware very well. Most accidents in the cloud happen on the other side: a storage area open to everybody, a key in public code, an administrator without a second login step. That side is yours. This division is called shared responsibility.', 'Cloud কোম্পানিগুলো দালান, তার আর যন্ত্র খুব ভালোভাবে পাহারা দেয়। বেশির ভাগ দুর্ঘটনা ঘটে অন্য দিকে: সবার জন্য খোলা একটি storage, সবার দেখা কোডে একটি key, দ্বিতীয় ধাপ ছাড়া অ্যাডমিনের লগইন। সেই দিকটি আপনার। দায়িত্বের এই ভাগকে বলে shared responsibility।'],
                ['So do four things on the first day. Protect the root account with a second step and then do not use it. Create an own user for daily work. Set an alarm for the bill. Turn on the log of who did what. That takes half an hour and prevents the typical horror stories.', 'তাই প্রথম দিনেই চারটি কাজ করুন। Root অ্যাকাউন্টে দ্বিতীয় ধাপ চালু করুন, তারপর সেটি আর ব্যবহার করবেন না। রোজকার কাজের জন্য আলাদা ব্যবহারকারী বানান। বিলের জন্য সতর্কতা বসান। কে কী করলেন তার লগ চালু করুন। আধা ঘণ্টার কাজ, অথচ চেনা ভয়ংকর গল্পগুলো এতেই ঠেকানো যায়।'],
            ],
            example: { code: `Day one in a new account
[ ] root: long password, second step, no access keys
[ ] own user for daily work, also with a second step
[ ] budget alarm at 1, 5 and 10 dollars
[ ] activity log on
[ ] write down which region you use`,
                note: ['The last line sounds small. Forgotten machines are usually in a region nobody looks at.', 'শেষ লাইনটি ছোট মনে হয়। কিন্তু ভুলে যাওয়া মেশিনগুলো সাধারণত এমন region-এই থাকে, যেদিকে কেউ তাকান না।'] },
            mistakes: [['Working every day with the root account.', 'প্রতিদিন root অ্যাকাউন্ট দিয়েই কাজ করা।'], ['Believing that a budget alarm stops the spending. It only tells you.', 'বাজেটের সতর্কতা খরচ থামিয়ে দেয়, এমন ভাবা। সেটি শুধু জানায়।']],
            task: ['Do the five steps in a free account, or write them as a guide with pictures if you have none.', 'একটি ফ্রি অ্যাকাউন্টে পাঁচটি ধাপ করুন। অ্যাকাউন্ট না থাকলে অন্যের জন্য ছবিসহ একটি নির্দেশিকা লিখুন।'], link: 'awscert',
            quiz: [
                { q: ['A storage area is open to everybody and data leaks. Whose side is it?', 'একটি storage সবার জন্য খোলা ছিল, তথ্য বেরিয়ে গেছে। এটি কার দিকের দায়িত্ব?'], right: ['The customer', 'গ্রাহকের'], wrong: [['The provider', 'Cloud কোম্পানির'], ['Nobody', 'কারও না']], why: ['The settings of your things are your job.', 'নিজের জিনিসের সেটিংস ঠিক রাখা আপনার কাজ।'] },
                { q: ['What do you do with the root account after day one?', 'প্রথম দিনের পরে root অ্যাকাউন্ট দিয়ে কী করবেন?'], right: ['Leave it alone, except for rare tasks', 'খুব দরকার ছাড়া আর ছোঁব না'], wrong: [['Use it for everything', 'সব কাজেই ব্যবহার করব'], ['Share it with the team', 'দলের সবাইকে দেব']], why: ['It can do everything, so its loss costs everything.', 'এটি সব করতে পারে, তাই হারালে সবই যায়।'] },
            ] },
        { id: 'scale-and-cost', title: ['Grow by day, shrink at night', 'দিনে বাড়ুক, রাতে কমুক'], min: 20,
            idea: [
                ['In the cloud you pay by the hour, so machines should come and go with the visitors. Autoscaling follows a rule: average load above 60 percent, add one; below 30 percent for ten minutes, remove one. Always set a lowest and a highest number. The highest protects your wallet.', 'Cloud-এ টাকা দিতে হয় ঘণ্টা হিসেবে, তাই মেশিনের সংখ্যাও দর্শকের সঙ্গে বাড়া-কমা উচিত। Autoscaling একটি নিয়ম মেনে চলে: গড় চাপ ৬০ শতাংশের বেশি হলে একটি বাড়াও, দশ মিনিট ধরে ৩০ শতাংশের কম থাকলে একটি কমাও। সব সময় সবচেয়ে কম আর সবচেয়ে বেশি কয়টি, ঠিক করে দিন। বেশির সীমাটি আপনার পকেট বাঁচায়।'],
                ['A new machine needs a minute or more before it can help. So leave headroom, or add machines before a known rush such as exam results at ten o\'clock. And look at the bill each week. The usual waste is dull: test machines that run at night, old disks, addresses nobody uses.', 'নতুন মেশিন কাজে নামতে এক মিনিট বা তারও বেশি নেয়। তাই একটু বাড়তি জায়গা রাখুন, অথবা জানা ভিড়ের আগেই মেশিন বাড়িয়ে দিন, যেমন দশটায় পরীক্ষার ফল। আর প্রতি সপ্তাহে বিল দেখুন। অপচয়গুলো সাধারণত খুব সাদামাটা: রাতভর চলা পরীক্ষার মেশিন, পুরোনো ডিস্ক, কেউ ব্যবহার করেন না এমন ঠিকানা।'],
            ],
            example: { code: `Made-up price: 0.05 dollars an hour for one machine
Always 10 machines        10 x 24 h x 0.05          = 12.00 a day
10 for 6 h, 2 for 18 h    (60 + 36) h x 0.05        =  4.80 a day
Difference in 30 days     (12.00 - 4.80) x 30       = 216 dollars

Test machine left on:     24 x 30 x 0.05            = 36 dollars`,
                note: ['Nobody noticed a difference on the site. Only the bill noticed.', 'সাইটে কেউ কোনো তফাত টের পাননি। টের পেয়েছে শুধু বিল।'] },
            mistakes: [['Setting no highest number. An error in the code can then start a hundred machines.', 'সর্বোচ্চ সংখ্যা না দেওয়া। তখন কোডের একটি ভুলে একশো মেশিন চালু হয়ে যেতে পারে।'], ['Adding machines when the database is the slow part.', 'ধীর আসলে ডেটাবেস, অথচ মেশিন বাড়িয়ে যাওয়া।']],
            task: ['Take a site with 200 visitors a minute at noon and 10 at night. Decide the lowest and highest number and calculate the cost of a month.', 'একটি সাইটে দুপুরে মিনিটে ২০০ জন আসেন, রাতে ১০ জন। সবচেয়ে কম আর বেশি কয়টি মেশিন রাখবেন ঠিক করুন, আর এক মাসের খরচ হিসাব করুন।'], link: 'gcp',
            quiz: [
                { q: ['4 machines, 24 hours, 0.05 dollars an hour. What does a day cost?', '৪টি মেশিন, ২৪ ঘণ্টা, ঘণ্টায় ০.০৫ ডলার। এক দিনে কত?'], right: ['4.80 dollars', '৪.৮০ ডলার'], wrong: [['1.20 dollars', '১.২০ ডলার'], ['48 dollars', '৪৮ ডলার']], why: ['4 x 24 x 0.05 is 4.80.', '৪ × ২৪ × ০.০৫ = ৪.৮০।'] },
                { q: ['Results come at ten o\'clock sharp. What is best?', 'ঠিক দশটায় ফল বেরোবে। কোনটি সবচেয়ে ভালো?'], right: ['Add machines before ten', 'দশটার আগেই মেশিন বাড়ানো'], wrong: [['Wait for the rule to react', 'নিয়মটি কখন টের পায় তার অপেক্ষা'], ['Close the site', 'সাইট বন্ধ রাখা']], why: ['New machines start too late for a sudden rush.', 'হঠাৎ ভিড় হলে নতুন মেশিন চালু হতে হতে দেরি হয়ে যায়।'] },
            ] },
    ],
    'identity-storage': [
        { id: 'read-policy', title: ['Read a policy like a sentence', 'Policy পড়ুন একটি বাক্যের মতো'], min: 20,
            idea: [
                ['Every permission in the cloud is a sentence: who may do what to which thing. The program "receipts" may read objects in the storage "invoices". If one of the three parts is a star, the sentence says "anyone", "anything" or "everything". Read it aloud, and the danger becomes audible.', 'Cloud-এর প্রতিটি অনুমতি একটি বাক্য: কে, কোন জিনিসের ওপর, কী করতে পারবে। যেমন “receipts” প্রোগ্রামটি “invoices” storage-এর ফাইল পড়তে পারবে। তিনটির কোনোটির জায়গায় তারা চিহ্ন থাকলে বাক্যটি হয়ে যায় “যে কেউ”, “যেকোনো কাজ” বা “সবকিছু”। জোরে পড়ে দেখুন, বিপদটি নিজের কানেই শুনবেন।'],
                ['Two rules decide nearly every case. What is not allowed is forbidden. And an explicit "deny" beats every "allow". So when something is refused, first look for the missing allow, then for a deny somewhere above. Do not solve it with a star.', 'দুটি নিয়মেই প্রায় সব ঠিক হয়। যা অনুমতি দেওয়া হয়নি, তা নিষেধ। আর পরিষ্কার লেখা একটি “deny” সব “allow”-কে হারিয়ে দেয়। তাই কোনো কাজ আটকে গেলে আগে দেখুন কোন allow নেই, তারপর দেখুন ওপরে কোথাও deny আছে কি না। তারা চিহ্ন বসিয়ে সমাধান করবেন না।'],
            ],
            example: { code: `Too broad                     Enough
"Effect":   "Allow"           "Effect":   "Allow"
"Action":   "s3:*"            "Action":   "s3:GetObject"
"Resource": "*"               "Resource": "arn:aws:s3:::invoices/*"

Aloud: may do everything      Aloud: may read the files
       with all storage              in "invoices"`,
                note: ['The star at the end of the right side is fine: it means the files inside this one storage.', 'ডান পাশের শেষের তারাটি ঠিক আছে: তার মানে শুধু এই একটি storage-এর ভেতরের ফাইলগুলো।'] },
            mistakes: [['Giving a star "for now" and never coming back.', '“আপাতত থাক” বলে তারা চিহ্ন দেওয়া, আর কখনো ফিরে না দেখা।'], ['Copying a policy from a blog without reading it aloud.', 'ব্লগ থেকে policy কপি করা, একবারও পড়ে না দেখে।']],
            task: ['Write three sentences of your own in the form who, what, which thing. Turn one of them into a policy and remove every star that is not needed.', 'কে, কী, কোন জিনিস, এভাবে নিজের তিনটি বাক্য লিখুন। একটিকে policy বানান, আর যে তারাগুলো লাগে না সেগুলো সরিয়ে দিন।'], link: 'thmcloud',
            quiz: [
                { q: ['One rule allows, another one denies. What happens?', 'একটি নিয়ম অনুমতি দেয়, আরেকটি নিষেধ করে। কী হবে?'], right: ['It is refused', 'কাজটি আটকে যাবে'], wrong: [['It is allowed', 'কাজটি হবে'], ['The newer rule wins', 'নতুন নিয়মটি জিতবে']], why: ['An explicit deny always wins.', 'পরিষ্কার করে লেখা deny সব সময় জেতে।'] },
                { q: ['Which question does "Resource" answer?', '“Resource” কোন প্রশ্নের উত্তর দেয়?'], right: ['To which thing?', 'কোন জিনিসের ওপর?'], wrong: [['Who?', 'কে?'], ['When?', 'কখন?']], why: ['Action is the "what", principal the "who".', 'Action বলে কী, আর principal বলে কে।'] },
            ] },
        { id: 'roles-not-keys', title: ['Lend a badge instead of copying a key', 'চাবি কপি না করে পরিচয়পত্র ধার দিন'], min: 20,
            idea: [
                ['An access key is a long password for a program. It lives for years, and it lands in code, in chats and on old laptops. A role is a badge that is lent for an hour. The machine gets it by itself, and when the hour is over it is worthless.', 'Access key হলো প্রোগ্রামের জন্য লম্বা একটি পাসওয়ার্ড। এটি বছরের পর বছর চলে, আর ঢুকে পড়ে কোডে, চ্যাটে, পুরোনো ল্যাপটপে। Role হলো এক ঘণ্টার জন্য ধার দেওয়া পরিচয়পত্র। মেশিন নিজেই সেটি পেয়ে যায়, আর সময় শেষ হলে তার কোনো দাম থাকে না।'],
                ['Start each role with nothing. Run the program, see what is refused, add exactly that. After a month look at the list of rights that were never used and take them away. If a key has already leaked, do not only delete it from the code: make it invalid first, then look in the log what was done with it.', 'প্রতিটি role শুরু করুন কোনো অনুমতি ছাড়া। প্রোগ্রাম চালান, কী আটকাচ্ছে দেখুন, ঠিক সেটুকুই দিন। এক মাস পরে দেখুন কোন অনুমতিগুলো কখনো লাগেনি, সেগুলো তুলে নিন। কোনো key ফাঁস হয়ে গেলে শুধু কোড থেকে মুছলে হবে না। আগে key-টি অচল করুন, তারপর লগে দেখুন সেটি দিয়ে কী কী করা হয়েছে।'],
            ],
            example: { code: `Access key                       Role
in a file or a setting           given to the machine
valid until someone deletes it   valid for about an hour
the same on five machines        each machine has its own
leaked: open for years           leaked: soon worthless

Leaked key, in this order:
1 disable   2 read the log   3 replace   4 clean the code history`,
                note: ['Public code is searched for keys by machines all the time. Minutes count, not days.', 'সবার দেখা কোডে সারাক্ষণই যন্ত্র দিয়ে key খোঁজা হয়। তাই হিসাব করুন মিনিটে, দিনে নয়।'] },
            mistakes: [['Deleting the key in a new commit and thinking it is gone. It is still in the history.', 'নতুন commit-এ key মুছে ভাবা যে সেটি আর নেই। আগের history-তে রয়েই গেছে।'], ['Giving five programs the same role, because it is quicker.', 'তাড়াতাড়ি হবে বলে পাঁচটি প্রোগ্রামকে একই role দেওয়া।']],
            task: ['Play the first levels of the flAWS challenge. For each write which wrong setting opened the door and how the owner should repair it.', 'flAWS challenge-এর প্রথম কয়েকটি level খেলুন। প্রতিটির জন্য লিখুন কোন ভুল সেটিংয়ে দরজা খুলে গেল, আর মালিকের কীভাবে ঠিক করা উচিত।'], link: 'flaws',
            quiz: [
                { q: ['A key was published by mistake. What comes first?', 'ভুল করে একটি key প্রকাশ হয়ে গেছে। প্রথম কাজ কী?'], right: ['Make it invalid', 'সেটি অচল করা'], wrong: [['Delete the commit', 'Commit মুছে ফেলা'], ['Wait and watch', 'অপেক্ষা করে দেখা']], why: ['It may already have been copied.', 'এতক্ষণে কেউ হয়তো কপি করে ফেলেছে।'] },
                { q: ['Why is a role better than a key?', 'Key-এর চেয়ে role ভালো কেন?'], right: ['The access ends by itself after a short time', 'অল্প সময় পরে নিজে থেকেই শেষ হয়ে যায়'], wrong: [['It is faster', 'এটি দ্রুত'], ['It may do everything', 'এটি সবকিছু করতে পারে']], why: ['There is nothing to lose that lasts for years.', 'বছরের পর বছর চলে এমন কিছু হারানোর ভয় থাকে না।'] },
            ] },
        { id: 'storage-kinds', title: ['Shelf, disk or cabinet: three kinds of storage', 'তিন রকম storage, কোনটি কখন'], min: 20,
            idea: [
                ['Object storage is a huge shelf for whole files with a name: photos, videos, backups. It is cheap and almost endless, but you replace a file, you do not change one line in it. Block storage is a disk for one machine: fast, for a running system or database. A database is a cabinet with sorted records that you can ask questions.', 'Object storage হলো বিশাল একটি তাক, যেখানে নামসহ পুরো পুরো ফাইল থাকে: ছবি, ভিডিও, ব্যাকআপ। এটি সস্তা আর প্রায় সীমাহীন, তবে ফাইলের একটি লাইন বদলানো যায় না, পুরো ফাইলই বদলাতে হয়। Block storage একটি মেশিনের ডিস্ক: দ্রুত, চালু সিস্টেম বা ডেটাবেসের জন্য। আর ডেটাবেস হলো সাজানো তথ্যের আলমারি, যাকে প্রশ্ন করা যায়।'],
                ['Ask how the data will be read. Whole files by name: object. Many small changes by one machine: block. "All orders of Mina since March": database. And think about the end: old files can move by a rule to a cheaper class and be deleted after a year. Without such a rule the shelf only ever grows.', 'ভাবুন, তথ্যটি পড়া হবে কীভাবে। নাম ধরে পুরো ফাইল: object। একটি মেশিন থেকে ছোট ছোট অনেক বদল: block। “মার্চের পর থেকে Mina-র সব অর্ডার”: ডেটাবেস। শেষটাও ভাবুন: নিয়ম করে দিলে পুরোনো ফাইল সস্তা জায়গায় চলে যায়, আর এক বছর পরে মুছে যায়। এমন নিয়ম না থাকলে তাকটি শুধু ভরতেই থাকে।'],
            ],
            example: { code: `A photo app
the photos themselves          object storage
who may see which photo        database
disk of the database machine   block storage
last night's backup            object storage, other region
photos in the bin              rule: delete after 30 days

Private by default. A visitor gets a link that works for 10 minutes.`,
                note: ['The link with a time limit lets you keep the shelf closed and still show a photo.', 'সময় বাঁধা লিংক দিলে তাকটি বন্ধই থাকে, অথচ ছবিও দেখানো যায়।'] },
            mistakes: [['Storing photos inside database rows.', 'ডেটাবেসের সারির ভেতরেই ছবি রাখা।'], ['Opening the whole shelf to the public because one picture must be visible.', 'একটি ছবি দেখাতে হবে বলে পুরো storage সবার জন্য খুলে দেওয়া।']],
            task: ['For a university, name six kinds of data. Choose the storage for each, who may read it, and when it is deleted.', 'একটি বিশ্ববিদ্যালয়ের ছয় রকম তথ্যের নাম লিখুন। প্রতিটি কোন storage-এ থাকবে, কে পড়তে পারবেন, আর কবে মুছবেন, ঠিক করুন।'], link: 'awsfree',
            quiz: [
                { q: ['Where do 2 million photos go?', '২০ লাখ ছবি কোথায় রাখবেন?'], right: ['Object storage', 'Object storage-এ'], wrong: [['The disk of one machine', 'একটি মেশিনের ডিস্কে'], ['A table row', 'টেবিলের সারিতে']], why: ['Whole files, read by name.', 'পুরো ফাইল, আর পড়া হয় নাম ধরে।'] },
                { q: ['How do you show one private file to a visitor?', 'একজন দর্শককে ব্যক্তিগত একটি ফাইল দেখাবেন কীভাবে?'], right: ['With a link that soon ends', 'অল্প সময় চলে এমন একটি লিংক দিয়ে'], wrong: [['By making everything public', 'সবকিছু সবার জন্য খুলে দিয়ে'], ['By sending the admin key', 'অ্যাডমিনের key পাঠিয়ে']], why: ['Everything else stays closed.', 'বাকি সবকিছু বন্ধই থাকে।'] },
            ] },
    ],
    containers: [
        { id: 'image-container', title: ['The packed lunch: image and container', 'Image আর container: টিফিন বাক্সের গল্প'], min: 20,
            idea: [
                ['"It works on my computer" happens because the other computer has another version of something. An image packs the program together with everything that it needs. A container is one running copy of that image. You can start ten from the same image, and all ten behave alike.', '“আমার কম্পিউটারে তো চলে” কথাটি শোনা যায়, কারণ অন্য কম্পিউটারে কোনো একটি জিনিসের ভার্সন আলাদা। Image প্রোগ্রামের সঙ্গে তার দরকারি সবকিছু এক বাক্সে ভরে রাখে। Container হলো সেই image-এর চলতে থাকা একটি কপি। একই image থেকে দশটি চালানো যায়, দশটিই একই রকম কাজ করে।'],
                ['A container is not a small virtual machine. It shares the kernel of the host, so it starts in a second and is light, but it is also less separated. Treat it as something you throw away: never repair a running container by hand. Change the recipe, build a new image and start again.', 'Container ছোট virtual machine নয়। এটি host-এর kernel ভাগ করে ব্যবহার করে, তাই এক সেকেন্ডে চালু হয় আর হালকা থাকে, তবে আলাদাও থাকে কিছুটা কম। একে ফেলে দেওয়ার জিনিস হিসেবে দেখুন: চলতে থাকা container হাতে হাতে সারাবেন না। রেসিপি বদলান, নতুন image বানান, আবার চালু করুন।'],
            ],
            example: { code: `$ docker build -t shop:1.4 .
$ docker run -d -p 8080:3000 --name shop shop:1.4
                    |    |
       your computer    inside the container

$ docker ps                 which ones run?
$ docker logs shop          what does it say?
$ docker exec -it shop sh   look inside (do not repair)`,
                note: ['8080:3000 is read from outside to inside. Mixing them up is the most common first error.', '8080:3000 পড়তে হয় বাইরে থেকে ভেতরে। শুরুতে সবচেয়ে বেশি ভুল হয় এ দুটি উল্টে ফেলায়।'] },
            mistakes: [['Installing something in the running container and wondering why it is gone tomorrow.', 'চলতে থাকা container-এ কিছু ইনস্টল করা, আর পরদিন সেটি নেই দেখে অবাক হওয়া।'], ['Tagging everything as "latest". Then nobody knows what is running.', 'সবকিছুতে “latest” নাম দেওয়া। তখন কী চলছে কেউ জানেন না।']],
            task: ['Put a small web app of yours in a container. Start two copies on two ports, stop one, and show that the other goes on.', 'নিজের ছোট একটি ওয়েব অ্যাপ container-এ ভরুন। দুটি port-এ দুটি কপি চালান, একটি থামান, আর দেখান অন্যটি চলছেই।'], link: 'dockstart',
            quiz: [
                { q: ['What is a container?', 'Container কী?'], right: ['A running copy of an image', 'Image-এর চলতে থাকা একটি কপি'], wrong: [['A recipe in a text file', 'লেখার ফাইলে একটি রেসিপি'], ['A kind of database', 'এক রকম ডেটাবেস']], why: ['The recipe is the Dockerfile, the packed result the image.', 'রেসিপি হলো Dockerfile, আর ভরা বাক্সটি হলো image।'] },
                { q: ['With -p 8080:3000, which address do you open in your browser?', '-p 8080:3000 দিলে ব্রাউজারে কোন port খুলবেন?'], right: '8080', wrong: ['3000', '80'], why: ['The left number is on your computer.', 'বাঁ পাশের সংখ্যাটি আপনার কম্পিউটারের।'] },
            ] },
        { id: 'layers-cache', title: ['A Dockerfile that builds in seconds', 'যে Dockerfile কয়েক সেকেন্ডেই build হয়'], min: 25,
            idea: [
                ['Each line of a Dockerfile makes a layer, and Docker remembers it. If a line has not changed, the layer is taken from the cache. But as soon as one line changes, it and everything after it are built again. So put what rarely changes at the top and your code near the bottom.', 'Dockerfile-এর প্রতিটি লাইন একটি স্তর বানায়, আর Docker সেটি মনে রাখে। লাইনটি না বদলালে স্তরটি আসে cache থেকে। কিন্তু একটি লাইন বদলালেই সেটি আর তার পরের সবকিছু নতুন করে build হয়। তাই যা কম বদলায় তা রাখুন ওপরে, আর নিজের কোড রাখুন নিচের দিকে।'],
                ['The classic step: copy only the list of packages, install them, and copy the code afterwards. Then a change in the code does not install 400 packages again. A second trick is the multi-stage build: one image with all tools builds the program, and a second small one receives only the result.', 'সবচেয়ে চেনা কৌশল: আগে শুধু package-এর তালিকা কপি করুন, ইনস্টল করুন, তারপর কোড কপি করুন। তাহলে কোড বদলালে ৪০০টি package আবার ইনস্টল হয় না। দ্বিতীয় কৌশল multi-stage build: সব টুলসহ একটি image প্রোগ্রামটি বানায়, আর ছোট আরেকটি image নেয় শুধু ফলটুকু।'],
            ],
            example: { code: `Slow after each change         Fast after each change
FROM node:22-alpine            FROM node:22-alpine
WORKDIR /app                   WORKDIR /app
COPY . .                       COPY package*.json ./
RUN npm ci                     RUN npm ci
CMD ["node", "server.js"]      COPY . .
                               CMD ["node", "server.js"]

.dockerignore:  node_modules  .git  .env`,
                note: ['The same five steps in another order. .dockerignore also keeps your .env out of the image.', 'একই কাজ, শুধু ক্রমটি আলাদা। .dockerignore আপনার .env ফাইলকেও image-এর বাইরে রাখে।'] },
            mistakes: [['Copying a secret in and deleting it in a later line. It stays in the earlier layer.', 'গোপন কিছু কপি করে পরের লাইনে মুছে দেওয়া। আগের স্তরে সেটি থেকেই যায়।'], ['Having no .dockerignore, so that gigabytes are copied.', '.dockerignore না রাখা, ফলে কয়েক গিগাবাইট অকারণে কপি হয়।']],
            task: ['Measure the build of your own image twice after a change in the code: with the slow order and with the fast one. Write both times.', 'কোডে একটি বদল করে নিজের image দুভাবে build করুন: ধীর ক্রমে, আর দ্রুত ক্রমে। দুটির সময় লিখুন।'], link: 'dockbuild',
            quiz: [
                { q: ['Line 3 of 6 has changed. What is built again?', '৬ লাইনের ৩ নম্বরটি বদলেছে। কোনগুলো আবার build হবে?'], right: ['Lines 3 to 6', '৩ থেকে ৬'], wrong: [['Only line 3', 'শুধু ৩'], ['Lines 1 to 3', '১ থেকে ৩']], why: ['Everything after a change is built again.', 'বদলের পরের সবকিছুই নতুন করে build হয়।'] },
                { q: ['Why is the package list copied before the code?', 'কোডের আগে package-এর তালিকা কপি করা হয় কেন?'], right: ['So that a code change does not install everything again', 'যেন কোড বদলালে সব আবার ইনস্টল না হয়'], wrong: [['Because of the alphabet', 'বর্ণমালার ক্রমের জন্য'], ['Docker demands it', 'Docker এটি বাধ্যতামূলক করেছে']], why: ['The install layer comes from the cache.', 'ইনস্টলের স্তরটি তখন cache থেকেই আসে।'] },
            ] },
        { id: 'volumes-compose', title: ['Keep the data, connect the parts', 'তথ্য বাঁচান, অংশগুলো জুড়ুন'], min: 25,
            idea: [
                ['When a container is removed, its own files are gone. For a program that is good, for a database it is a disaster. A volume is a storage place outside the container. The next container with the same volume finds everything as it was.', 'Container সরিয়ে দিলে তার নিজের ফাইলও শেষ। প্রোগ্রামের জন্য এটি ভালো, কিন্তু ডেটাবেসের জন্য সর্বনাশ। Volume হলো container-এর বাইরে রাখা একটি জায়গা। একই volume নিয়ে নতুন container চালালে সবকিছু আগের মতোই পাওয়া যায়।'],
                ['Most apps have several parts. Docker Compose describes them in one file: the app, the database, the volume. They share a network and find each other by name, so the app connects to "db", not to an IP address. "localhost" inside a container means that container itself.', 'বেশির ভাগ অ্যাপের কয়েকটি অংশ থাকে। Docker Compose একটি ফাইলেই সব লিখে রাখে: অ্যাপ, ডেটাবেস, volume। এরা একই নেটওয়ার্কে থাকে, আর একে অন্যকে খুঁজে পায় নাম দিয়ে। তাই অ্যাপ যুক্ত হয় “db” নামে, IP address দিয়ে নয়। আর container-এর ভেতরে “localhost” মানে সেই container নিজেই।'],
            ],
            example: { code: `services:
  app:
    build: .
    ports: ["8080:3000"]
    environment:
      DATABASE_URL: postgres://shop:\${DB_PASSWORD}@db:5432/shop
    depends_on: [db]
  db:
    image: postgres:17
    environment:
      POSTGRES_USER: shop
      POSTGRES_PASSWORD: \${DB_PASSWORD}
    volumes: ["data:/var/lib/postgresql/data"]
volumes:
  data:`,
                note: ['The password comes from outside. "docker compose down" keeps the volume, "down -v" deletes it.', 'পাসওয়ার্ড আসে বাইরে থেকে। “docker compose down” দিলে volume থাকে, আর “down -v” দিলে মুছে যায়।'] },
            mistakes: [['Using localhost in the app to reach the database container.', 'অ্যাপ থেকে ডেটাবেসের container-এ যেতে localhost লেখা।'], ['Thinking a volume is a backup. It lies on the same machine.', 'Volume-কেই ব্যাকআপ ভাবা। এটি তো একই মেশিনে থাকে।']],
            task: ['Build an app with a database in Compose. Save an entry, remove the containers, start again, and show that the entry is still there.', 'Compose দিয়ে ডেটাবেসসহ একটি অ্যাপ বানান। একটি তথ্য রাখুন, container-গুলো সরান, আবার চালু করুন, আর দেখান তথ্যটি আছে।'], link: 'kode',
            quiz: [
                { q: ['The app must reach the service "db". Which host name does it use?', 'অ্যাপকে “db” সার্ভিসে যেতে হবে। Host-এর নাম কী দেবে?'], right: 'db', wrong: ['localhost', '127.0.0.1'], why: ['In Compose the parts find each other by service name.', 'Compose-এ অংশগুলো একে অন্যকে খোঁজে সার্ভিসের নাম দিয়ে।'] },
                { q: ['A database container without a volume is removed. What happens to the data?', 'Volume ছাড়া একটি ডেটাবেস container সরিয়ে দিলেন। তথ্যের কী হবে?'], right: ['It is gone', 'হারিয়ে যাবে'], wrong: [['It is in the image', 'Image-এ থাকবে'], ['Docker sends it by mail', 'Docker ইমেইলে পাঠাবে']], why: ['Its files lived only inside the container.', 'ফাইলগুলো তো শুধু container-এর ভেতরেই ছিল।'] },
            ] },
        { id: 'small-safe-image', title: ['Small, not root, and checked', 'ছোট, root ছাড়া, আর যাচাই করা'], min: 20,
            idea: [
                ['Everything in an image can have a weakness, also the things you never use. A full system brings hundreds of packages, a slim one a few dozen. Less to download, less to update, less to attack. Pick an official base image, name its version, and rebuild regularly so that repairs get in.', 'Image-এর ভেতরের যেকোনো জিনিসেই দুর্বলতা থাকতে পারে, যেটি কখনো ব্যবহার করেন না সেটিতেও। পুরো একটি সিস্টেমে থাকে কয়েকশো package, ছোট সংস্করণে কয়েক ডজন। তাতে ডাউনলোড কম, আপডেট কম, আক্রমণের জায়গাও কম। অফিসিয়াল base image নিন, ভার্সন লিখে দিন, আর নিয়মিত নতুন করে build করুন, যেন সমাধানগুলো ঢোকে।'],
                ['Then take rights away. By default many images run as root. One line, USER node, changes that. If a hole in your program is used, the intruder is a small user in a small box without tools. Scan the image in the pipeline and stop only for serious findings that have a repair.', 'এরপর অনুমতি কমান। অনেক image এমনিতেই root হিসেবে চলে। USER node, এই একটি লাইনেই তা বদলে যায়। তখন প্রোগ্রামের কোনো ফাঁক দিয়ে কেউ ঢুকলেও তিনি টুল ছাড়া ছোট একটি বাক্সে ছোট একজন ব্যবহারকারী মাত্র। Pipeline-এ image scan করুন, আর শুধু সেই গুরুতর সমস্যাগুলোতে থামুন যেগুলোর সমাধান আছে।'],
            ],
            example: { code: `FROM node:22 AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build && npm prune --omit=dev

FROM node:22-alpine
WORKDIR /app
COPY --from=build /app/dist ./dist
COPY --from=build /app/node_modules ./node_modules
USER node
CMD ["node", "dist/server.js"]`,
                note: ['The first part has all tools and is thrown away. Only the second one is delivered.', 'প্রথম অংশে সব টুল থাকে, কাজ শেষে সেটি ফেলে দেওয়া হয়। সার্ভারে যায় শুধু দ্বিতীয়টি।'] },
            mistakes: [['Taking an unknown image from a stranger because it has the right name.', 'নাম মিলে গেছে বলে অচেনা কারও image নিয়ে নেওয়া।'], ['Building once and running the same image for two years.', 'একবার build করে একই image দুই বছর চালানো।']],
            task: ['Take one of your images. Make it smaller and run it without root. Write size and number of findings before and after.', 'নিজের একটি image নিন। সেটি ছোট করুন আর root ছাড়া চালান। আগে আর পরে মাপ কত, কয়টি সমস্যা পাওয়া গেল, লিখুন।'], link: 'thmdso',
            quiz: [
                { q: ['What does USER node do?', 'USER node লাইনটি কী করে?'], right: ['The program no longer runs as root', 'প্রোগ্রাম আর root হিসেবে চলে না'], wrong: [['It installs Node', 'Node ইনস্টল করে'], ['It creates a login page', 'লগইনের পেজ বানায়']], why: ['A break-in then brings far fewer rights.', 'তখন কেউ ঢুকলেও ক্ষমতা পায় অনেক কম।'] },
                { q: ['Why does a small image have fewer weak parts?', 'ছোট image-এ দুর্বল জায়গা কম থাকে কেন?'], right: ['There are fewer packages in it', 'এর ভেতরে package-ই কম'], wrong: [['Small files cannot be attacked', 'ছোট ফাইলে আক্রমণ করা যায় না'], ['It has a password', 'এতে পাসওয়ার্ড দেওয়া']], why: ['What is not there cannot be attacked.', 'যা নেই, তাতে আক্রমণও করা যায় না।'] },
            ] },
    ],
    cicd: [
        { id: 'ci-first', title: ['A clean machine checks every push', 'প্রতিটি push পরীক্ষা করে পরিষ্কার একটি মেশিন'], min: 25,
            idea: [
                ['Continuous integration means: small changes, brought together many times a day, and each one tested by a machine that knows nothing about your laptop. If you forgot to commit a file, it notices. The best moment to find a mistake is five minutes after you made it.', 'Continuous integration মানে ছোট ছোট বদল, দিনে বহুবার এক জায়গায় আনা, আর প্রতিটি পরীক্ষা করা এমন মেশিনে, যে আপনার ল্যাপটপের কথা কিছুই জানে না। কোনো ফাইল commit করতে ভুলে গেলে সেটি ধরে ফেলে। ভুল ধরার সবচেয়ে ভালো সময় হলো ভুলটি করার পাঁচ মিনিট পরে।'],
                ['Order the steps by speed: first the quick checks, then the tests, then the long ones. So a missing comma fails after twenty seconds and not after ten minutes. And agree on one rule: when the main branch is red, repairing it comes before everything else.', 'ধাপগুলো সাজান গতি দেখে: আগে দ্রুত পরীক্ষা, তারপর টেস্ট, শেষে সময় লাগে এমনগুলো। তাহলে একটি কমা বাদ পড়লে তা বিশ সেকেন্ডেই জানা যায়, দশ মিনিট পরে নয়। আর দলে একটি নিয়ম ঠিক করুন: main branch লাল হলে সবার আগে সেটি ঠিক করা হবে।'],
            ],
            example: { code: `name: check
on: [push, pull_request]
permissions:
  contents: read
jobs:
  test:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npm run lint
      - run: npm test`,
                note: ['permissions: read and a time limit are two short lines that prevent expensive surprises.', 'permissions: read আর সময়ের সীমা, এই ছোট দুটি লাইন দামি অনেক চমক ঠেকিয়ে দেয়।'] },
            mistakes: [['Running a failing test again until it is green by chance.', 'ব্যর্থ টেস্ট বারবার চালানো, যতক্ষণ না ভাগ্যক্রমে সবুজ হয়।'], ['Working for two weeks on a branch and then joining everything at once.', 'দুই সপ্তাহ আলাদা branch-এ কাজ করে একবারে সব জোড়া দেওয়া।']],
            task: ['Give one of your projects such a file. Break a test on purpose and take a picture of the red and of the green run.', 'নিজের একটি প্রজেক্টে এমন একটি ফাইল যোগ করুন। ইচ্ছা করে একটি টেস্ট ভাঙুন, আর লাল ও সবুজ দুটি ফলেরই ছবি রাখুন।'], link: 'ghskills',
            quiz: [
                { q: ['Which check should run first?', 'কোন পরীক্ষাটি আগে চলা উচিত?'], right: ['The quickest one', 'যেটি সবচেয়ে দ্রুত'], wrong: [['The longest one', 'যেটিতে সবচেয়ে বেশি সময় লাগে'], ['It never matters', 'তাতে কিছু যায় আসে না']], why: ['Simple mistakes are then found in seconds.', 'তাহলে সহজ ভুলগুলো কয়েক সেকেন্ডেই ধরা পড়ে।'] },
                { q: ['The main branch is red. What does the team do?', 'Main branch লাল হয়ে আছে। দল কী করবে?'], right: ['Repair it before other work', 'অন্য কাজের আগে সেটি ঠিক করবে'], wrong: [['Continue and look on Friday', 'কাজ চালিয়ে শুক্রবারে দেখবে'], ['Turn the tests off', 'টেস্ট বন্ধ করে দেবে']], why: ['On a red branch nobody can tell which change broke what.', 'লাল অবস্থায় কোন বদলে কী ভাঙল, তা আর বোঝা যায় না।'] },
            ] },
        { id: 'build-once', title: ['Build once, deliver the same box everywhere', 'একবার build, সবখানে একই বাক্স'], min: 20,
            idea: [
                ['If you build again for each environment, you test one thing and deliver another. A package may have changed in between. So build one image, give it a number that belongs to the commit, and carry exactly this image from the test environment to the real one. Only the settings differ.', 'প্রতিটি পরিবেশের জন্য আলাদা build করলে আপনি পরীক্ষা করেন একটি জিনিস, আর পাঠান আরেকটি। মাঝখানে কোনো package বদলে যেতে পারে। তাই একটিই image বানান, তাতে commit-এর নম্বর দিন, আর পরীক্ষার পরিবেশ থেকে আসল পরিবেশ পর্যন্ত ঠিক সেই image-টিই নিয়ে যান। আলাদা থাকবে শুধু সেটিংস।'],
                ['Settings come from outside: address of the database, name of the environment. Secrets do too, but from a secret store and only at the moment they are needed. They never stand in the file and never in the log. If the pipeline can log in to the cloud with a short-lived identity, there is not even a key to store.', 'সেটিংস আসে বাইরে থেকে: ডেটাবেসের ঠিকানা, পরিবেশের নাম। গোপন জিনিসও তা-ই, তবে সেগুলো আসে secret store থেকে, আর শুধু দরকারের মুহূর্তে। ফাইলেও থাকে না, লগেও না। Pipeline যদি অল্প সময়ের পরিচয় দিয়ে cloud-এ ঢুকতে পারে, তাহলে জমা রাখার মতো কোনো key-ই থাকে না।'],
            ],
            example: { code: `commit 7f3a9c1
   build once  ->  shop:7f3a9c1
        test      shop:7f3a9c1  +  settings "test"
        staging   shop:7f3a9c1  +  settings "staging"
        real      shop:7f3a9c1  +  settings "real"

"What is running?"   shop:7f3a9c1   -> exactly this commit
Going back:          start shop:4be2d07 again, no new build`,
                note: ['Going back takes a minute, because the old box is still on the shelf.', 'আগের ভার্সনে ফিরতে এক মিনিট লাগে, কারণ পুরোনো বাক্সটি তাকেই আছে।'] },
            mistakes: [['Writing a secret to the log "just to check".', '“একটু দেখে নিই” বলে গোপন মান লগে লিখে ফেলা।'], ['Changing something by hand on the real server after the release.', 'Release-এর পরে আসল সার্ভারে হাতে হাতে কিছু বদলানো।']],
            task: ['Draw the way of one commit in your project up to the user. Mark every place where something is built or changed a second time.', 'আপনার প্রজেক্টে একটি commit কীভাবে ব্যবহারকারীর কাছে পৌঁছায়, এঁকে ফেলুন। যেখানে যেখানে দ্বিতীয়বার build বা বদল হয়, দাগ দিন।'], link: 'thmdso',
            quiz: [
                { q: ['What may differ between test and real?', 'পরীক্ষার পরিবেশ আর আসল পরিবেশে কী আলাদা হতে পারে?'], right: ['The settings', 'সেটিংস'], wrong: [['The image', 'Image'], ['The code', 'কোড']], why: ['The tested box itself stays the same.', 'পরীক্ষা করা বাক্সটি একই থাকে।'] },
                { q: ['Why name the image after the commit?', 'Image-এর নামে commit-এর নম্বর রাখা হয় কেন?'], right: ['So you know exactly what is running', 'যেন ঠিক কী চলছে তা জানা যায়'], wrong: [['It gets smaller', 'তাতে image ছোট হয়'], ['It looks professional', 'দেখতে পেশাদার লাগে']], why: ['You can find the code and go back to it.', 'তখন কোডটি খুঁজে পাওয়া যায়, আবার ফিরেও যাওয়া যায়।'] },
            ] },
        { id: 'release-safely', title: ['Show it to five in a hundred first', 'আগে একশোজনে পাঁচজনকে দেখান'], min: 25,
            idea: [
                ['Tests never find everything. So release in a way that a mistake stays small. Canary: 5 percent of the visitors get the new version, you compare the errors, then 25, then all. Blue-green: the old version keeps running beside the new one, and a switch moves everyone over, or back.', 'টেস্টে কখনো সব ধরা পড়ে না। তাই এমনভাবে release করুন, যেন ভুল হলেও ক্ষতি ছোট থাকে। Canary: ৫ শতাংশ দর্শক নতুন ভার্সন পান, আপনি ভুলের হার মেলান, তারপর ২৫ শতাংশ, তারপর সবাই। Blue-green: নতুনটির পাশে পুরোনোটিও চলতে থাকে, আর একটি সুইচে সবাইকে নতুনে নেওয়া যায়, আবার ফেরানোও যায়।'],
                ['The hard part is the database, because both versions use it at the same time. So change it in steps: first add the new column, then use it, and remove the old one weeks later. Decide before the release which number means "go back". At three in the morning nobody argues well.', 'কঠিন অংশটি ডেটাবেস, কারণ দুই ভার্সনই একসঙ্গে সেটি ব্যবহার করে। তাই ধাপে ধাপে বদলান: আগে নতুন কলাম যোগ করুন, তারপর ব্যবহার শুরু করুন, আর পুরোনোটি সরান কয়েক সপ্তাহ পরে। কোন সংখ্যা দেখলে ফিরে যাবেন, তা release-এর আগেই ঠিক করুন। রাত তিনটায় কেউ ভালো তর্ক করতে পারেন না।'],
            ],
            example: { code: `Canary, made-up numbers, 10 minutes
              visitors   errors   error rate
old version    9,500       19       0.2 %
new version      500       15       3.0 %

Rule from yesterday: more than 1 % -> back
Result: 15 people saw an error, not 300`,
                note: ['3 percent of all 10,000 visitors would have been 300 people.', '১০,০০০ দর্শকের ৩ শতাংশ হলে সংখ্যাটি হতো ৩০০।'] },
            mistakes: [['Deleting a column in the same release that stops using it.', 'যে release-এ কলামটির ব্যবহার বন্ধ হলো, সেই release-এই কলাম মুছে ফেলা।'], ['Looking at the average of all visitors. The 5 percent disappear in it.', 'সব দর্শকের গড় দেখা। তাতে ৫ শতাংশের সমস্যা হারিয়ে যায়।']],
            task: ['Write a release plan for a payment page: steps, how long each lasts, which numbers you watch, and when you go back.', 'টাকা দেওয়ার একটি পেজের জন্য release-এর পরিকল্পনা লিখুন: ধাপ, প্রতিটি কতক্ষণ চলবে, কোন সংখ্যাগুলো দেখবেন, আর কখন ফিরে যাবেন।'], link: 'projects',
            quiz: [
                { q: ['500 visitors, 15 errors. What is the error rate?', '৫০০ দর্শক, ১৫টি ভুল। ভুলের হার কত?'], right: ['3 percent', '৩ শতাংশ'], wrong: [['0.3 percent', '০.৩ শতাংশ'], ['15 percent', '১৫ শতাংশ']], why: ['15 divided by 500 is 0.03.', '১৫-কে ৫০০ দিয়ে ভাগ করলে ০.০৩।'] },
                { q: ['What is the good side of blue-green?', 'Blue-green-এর সুবিধা কী?'], right: ['You can switch back at once', 'সঙ্গে সঙ্গে আগের ভার্সনে ফেরা যায়'], wrong: [['It needs only half a machine', 'অর্ধেক মেশিনেই চলে'], ['No tests are needed', 'কোনো টেস্ট লাগে না']], why: ['The old version is still running beside it.', 'পুরোনো ভার্সনটি তো পাশেই চলছে।'] },
            ] },
    ],
    iac: [
        { id: 'describe-result', title: ['Write what should exist, not how to click', 'কী থাকা উচিত লিখুন, কোথায় ক্লিক করবেন তা নয়'], min: 25,
            idea: [
                ['A server that was clicked together exists only in the memory of the person who clicked. With infrastructure as code you write the wish in a file: one network, two machines, one database. The tool compares the wish with reality and works out the steps. Run it again, and nothing happens, because the wish is already true.', 'ক্লিক করে বানানো সার্ভারের কথা মনে থাকে শুধু যিনি ক্লিক করেছেন তাঁর। Infrastructure as code-এ ইচ্ছাটি ফাইলে লেখা থাকে: একটি নেটওয়ার্ক, দুটি মেশিন, একটি ডেটাবেস। টুলটি ইচ্ছার সঙ্গে বাস্তব মিলিয়ে নিজেই ধাপগুলো বের করে। আবার চালালে কিছুই হয় না, কারণ ইচ্ছা তো পূরণ হয়েই আছে।'],
                ['Now the file can do what code can do. A colleague reviews it, Git remembers who changed what, and the test environment is a second copy with smaller machines. Terraform and OpenTofu are written almost the same way; OpenTofu is the open-source branch.', 'এখন ফাইলটি দিয়ে কোডের সব সুবিধাই পাওয়া যায়। সহকর্মী দেখে মতামত দেন, কে কী বদলালেন Git মনে রাখে, আর পরীক্ষার পরিবেশ হয় ছোট মেশিনের আরেকটি কপি। Terraform আর OpenTofu প্রায় একইভাবে লেখা হয়। OpenTofu হলো এর open-source শাখা।'],
            ],
            example: { code: `resource "docker_image" "web" {
  name = "nginx:1.27"
}

resource "docker_container" "web" {
  name  = "shop-web"
  image = docker_image.web.image_id
  ports {
    internal = 80
    external = 8080
  }
}

terraform init    ->  plan  ->  apply  ->  destroy`,
                note: ['The container names the image, so the tool knows by itself which one comes first.', 'Container-এর ভেতরে image-এর নাম আছে, তাই কোনটি আগে বানাতে হবে টুলটি নিজেই বোঝে।'] },
            mistakes: [['Building half in the file and half by clicking.', 'অর্ধেক ফাইলে লেখা, অর্ধেক ক্লিক করে বানানো।'], ['Copying one file four times for four environments instead of using variables.', 'চারটি পরিবেশের জন্য একই ফাইল চারবার কপি করা, অথচ variable দিয়েই হতো।']],
            task: ['With the tutorial, start a container on your own computer through Terraform or OpenTofu. Change the port and watch what the tool wants to do.', 'টিউটোরিয়াল দেখে নিজের কম্পিউটারে Terraform বা OpenTofu দিয়ে একটি container চালান। Port বদলে দেখুন টুলটি কী করতে চায়।'], link: 'tfdocker',
            quiz: [
                { q: ['You run the same file a second time. What happens?', 'একই ফাইল দ্বিতীয়বার চালালেন। কী হবে?'], right: ['Nothing, the wish is already true', 'কিছুই না, যা চাওয়া হয়েছে তা আছেই'], wrong: [['Everything exists twice', 'সবকিছু দুটি করে হবে'], ['Everything is deleted', 'সব মুছে যাবে']], why: ['The tool acts only on differences.', 'টুলটি কাজ করে শুধু তফাত থাকলে।'] },
                { q: ['What is written in the file?', 'ফাইলে কী লেখা থাকে?'], right: ['The result that should exist', 'শেষে কী কী থাকা উচিত'], wrong: [['Every click', 'প্রতিটি ক্লিক'], ['Only passwords', 'শুধু পাসওয়ার্ড']], why: ['The way there is worked out by the tool.', 'সেখানে পৌঁছানোর পথ টুলটিই বের করে।'] },
            ] },
        { id: 'plan-carefully', title: ['Read the plan before you press yes', '“yes” চাপার আগে plan-টি পড়ুন'], min: 20,
            idea: [
                ['The plan lists what will happen. A plus creates, a minus destroys, a tilde changes in place, and minus-plus means: destroy and create again. That last sign is the dangerous one. Changing the name of a database sounds harmless, but it can mean a new, empty database.', 'কী কী ঘটতে যাচ্ছে, plan তার তালিকা। যোগ চিহ্ন মানে বানাবে, বিয়োগ মানে মুছবে, ঢেউ চিহ্ন মানে জায়গায় রেখেই বদলাবে, আর বিয়োগ-যোগ একসঙ্গে মানে মুছে নতুন করে বানাবে। শেষ চিহ্নটিই বিপজ্জনক। ডেটাবেসের নাম বদলানো নিরীহ শোনায়, কিন্তু তার মানে হতে পারে নতুন, খালি একটি ডেটাবেস।'],
                ['Read the last line first: how many to add, change, destroy? If you expected zero destroyed and see one, stop. Then search for "forces replacement", which names the guilty line. Protect important things with prevent_destroy, and let the pipeline apply exactly the plan that was approved.', 'আগে শেষ লাইনটি পড়ুন: কয়টি যোগ, কয়টি বদল, কয়টি মোছা? আপনি ভাবছেন কিছুই মুছবে না, অথচ দেখছেন একটি, তাহলে থামুন। এরপর “forces replacement” খুঁজুন, কোন লাইনের জন্য এমন হচ্ছে তা সেখানেই লেখা। জরুরি জিনিসে prevent_destroy দিন, আর যে plan অনুমোদন পেয়েছে, pipeline যেন ঠিক সেটিই চালায়।'],
            ],
            example: { code: `  ~ aws_instance.web        instance_type: "t3.small" -> "t3.medium"
-/+ aws_db_instance.shop    must be replaced
      ~ identifier: "shop" -> "shop-db"   # forces replacement

Plan: 1 to add, 1 to change, 1 to destroy.

Stop! We only wanted a nicer name.`,
                note: ['One word in the plan stands between you and the loss of all orders.', 'সব অর্ডার হারানো আর না হারানোর মাঝে দাঁড়িয়ে আছে plan-এর একটিমাত্র শব্দ।'] },
            mistakes: [['Using -auto-approve on real systems.', 'আসল সিস্টেমে -auto-approve ব্যবহার করা।'], ['Reading only the first page of a long plan.', 'লম্বা plan-এর শুধু প্রথম অংশটুকু পড়া।']],
            task: ['Make three changes in your practice file: one that adds, one that changes, one that replaces. Predict the signs, then run the plan.', 'অনুশীলনের ফাইলে তিনটি বদল করুন: একটিতে যোগ হবে, একটিতে বদলাবে, একটিতে মুছে নতুন হবে। আগে চিহ্নগুলো আন্দাজ করুন, তারপর plan চালান।'], link: 'tfdocker',
            quiz: [
                { q: ['What does -/+ mean in a plan?', 'Plan-এ -/+ মানে কী?'], right: ['Destroy and create again', 'মুছে নতুন করে বানাবে'], wrong: [['Change in place', 'জায়গায় রেখে বদলাবে'], ['No change', 'কোনো বদল নেই']], why: ['Whatever was inside is lost.', 'ভেতরে যা ছিল তা হারিয়ে যায়।'] },
                { q: ['You wanted to change a size, the plan says "1 to destroy". What now?', 'আপনি শুধু মাপ বদলাতে চান, plan বলছে “1 to destroy”। কী করবেন?'], right: ['Stop and find out why', 'থামব, আর কারণ খুঁজব'], wrong: [['Apply quickly', 'তাড়াতাড়ি চালিয়ে দেব'], ['Delete the plan', 'Plan মুছে দেব']], why: ['The plan is the last chance to notice it.', 'টের পাওয়ার শেষ সুযোগ এই plan।'] },
            ] },
        { id: 'state-drift', title: ['State and drift: when file and reality disagree', 'State আর drift: ফাইল আর বাস্তব যখন মেলে না'], min: 20,
            idea: [
                ['The tool writes down what it has made. This notebook is the state. If two people work with two copies, each destroys the work of the other. So keep it in one shared place with a lock: while one applies, the other waits. And keep it private, because passwords can stand in it as plain text.', 'টুলটি কী কী বানিয়েছে, তা একটি খাতায় লিখে রাখে। এই খাতাটিই state। দুজন দুটি কপি নিয়ে কাজ করলে একজন আরেকজনের কাজ নষ্ট করেন। তাই এটি রাখুন সবার এক জায়গায়, তালাসহ: একজন চালালে অন্যজন অপেক্ষা করবেন। আর গোপন রাখুন, কারণ এতে পাসওয়ার্ড খোলা লেখাতেই থাকতে পারে।'],
                ['Drift is when somebody changes the cloud by hand. At night, in an emergency, with good reasons. From then on the file lies. Run a plan every morning by machine: if it shows changes nobody wrote, take the change into the file or undo it, but decide.', 'কেউ যখন হাতে হাতে cloud-এ কিছু বদলান, তখন হয় drift। হয়তো রাতে, জরুরি মুহূর্তে, ভালো কারণেই। কিন্তু এরপর থেকে ফাইলটি আর সত্যি বলে না। প্রতিদিন সকালে যন্ত্র দিয়ে একবার plan চালান। কেউ লেখেননি এমন বদল দেখালে হয় সেটি ফাইলে তুলুন, নয়তো ফিরিয়ে দিন, তবে একটি সিদ্ধান্ত নিন।'],
            ],
            example: { code: `02:10  emergency: Rafi opens port 8080 by hand
09:00  the daily plan says:
       ~ aws_security_group.web
         - ingress 8080 from 0.0.0.0/0     (will be removed)

Three questions
Is it still needed?   no      -> apply, the port closes
Who knows why?        Rafi    -> note in the ticket
How to avoid it?      write the emergency way into the file`,
                note: ['Without the morning plan this port would still be open in a year.', 'সকালের plan না থাকলে এই port এক বছর পরেও খোলা থাকত।'] },
            mistakes: [['Committing the state file to Git.', 'State ফাইল Git-এ commit করা।'], ['Editing the state by hand to silence an error.', 'একটি error থামাতে state ফাইল হাতে বদলানো।']],
            task: ['Create drift on purpose in your practice setup: change the container by hand. Run the plan and write what the tool noticed.', 'অনুশীলনে ইচ্ছা করে drift তৈরি করুন: container-টি হাতে বদলান। তারপর plan চালিয়ে লিখুন টুলটি কী কী টের পেল।'], link: 'thmiac',
            quiz: [
                { q: ['Why does the state not belong in a public repository?', 'State ফাইল সবার দেখা repository-তে রাখা উচিত নয় কেন?'], right: ['It can contain passwords', 'এতে পাসওয়ার্ড থাকতে পারে'], wrong: [['It is too short', 'এটি খুব ছোট'], ['Git cannot store it', 'Git এটি রাখতে পারে না']], why: ['Values are often written in it as plain text.', 'মানগুলো সেখানে প্রায়ই খোলা লেখায় থাকে।'] },
                { q: ['What is drift?', 'Drift কী?'], right: ['Reality no longer fits the file', 'বাস্তব আর ফাইলের সঙ্গে মেলে না'], wrong: [['A slow network', 'ধীর নেটওয়ার্ক'], ['A new version of the tool', 'টুলের নতুন ভার্সন']], why: ['Usually somebody changed something by hand.', 'সাধারণত কেউ হাতে কিছু বদলেছেন।'] },
            ] },
    ],
    kubernetes: [
        { id: 'pod-deploy-service', title: ['Pod, deployment, service: the cook, the manager, the counter', 'Pod, deployment, service: রাঁধুনি, ম্যানেজার আর কাউন্টার'], min: 25,
            idea: [
                ['A pod is one cook at work: it runs your container and can disappear at any time. A deployment is the manager who makes sure that three cooks are always there and replaces those who leave. A service is the counter with a fixed place. Guests come to the counter and need not know the name of any cook.', 'Pod হলো কাজে থাকা একজন রাঁধুনি: আপনার container চালায়, আর যেকোনো সময় চলে যেতে পারে। Deployment হলো ম্যানেজার, যিনি দেখেন সব সময় তিনজন রাঁধুনি আছেন কি না, কেউ গেলে নতুন একজন আনেন। Service হলো একটি কাউন্টার, যার জায়গা বদলায় না। অতিথি কাউন্টারেই আসেন, রাঁধুনির নাম জানার দরকার হয় না।'],
                ['They find each other through labels. The service looks for all pods with app: shop. One letter wrong, and the counter has no cook: everything runs, and no guest is served. Remember also that you may not need Kubernetes. For one small app it brings more work than help.', 'এরা একে অন্যকে খুঁজে পায় label দিয়ে। Service খোঁজে app: shop লেখা সব pod। একটি অক্ষর ভুল হলেই কাউন্টারে কোনো রাঁধুনি নেই: সবকিছু চলছে, অথচ কোনো অতিথি খাবার পাচ্ছেন না। এটিও মনে রাখুন, আপনার হয়তো Kubernetes লাগবেই না। ছোট একটি অ্যাপের জন্য এটি যত সাহায্য করে, কাজ বাড়ায় তার চেয়ে বেশি।'],
            ],
            example: { code: `kind: Deployment                 kind: Service
metadata: { name: shop }         metadata: { name: shop }
spec:                            spec:
  replicas: 3                      selector: { app: shop }
  selector:                        ports:
    matchLabels: { app: shop }       - port: 80
  template:                            targetPort: 3000
    metadata:
      labels: { app: shop }
    spec:
      containers:
        - name: shop
          image: shop:7f3a9c1`,
                note: ['app: shop appears three times and must be the same each time.', 'app: shop তিন জায়গায় আছে, আর তিনটিই হুবহু এক হতে হবে।'] },
            mistakes: [['Starting single pods by hand. Nobody replaces them.', 'হাতে হাতে একটি করে pod চালানো। সেটি গেলে কেউ নতুন আনে না।'], ['Writing the IP address of a pod into a setting. It changes with every restart.', 'Pod-এর IP address সেটিংসে লিখে রাখা। প্রতিবার নতুন করে চালু হলে সেটি বদলে যায়।']],
            task: ['In a playground, run three copies, delete one pod and watch. Then change a label of the service and describe what a visitor sees.', 'Playground-এ তিনটি কপি চালান, একটি pod মুছে দেখুন কী হয়। তারপর service-এর label বদলে দিন, আর লিখুন দর্শক কী দেখেন।'], link: 'kbasics',
            quiz: [
                { q: ['Who replaces a pod that died?', 'একটি pod মরে গেলে নতুন আনে কে?'], right: ['The deployment', 'Deployment'], wrong: [['The service', 'Service'], ['Nobody', 'কেউ না']], why: ['It keeps the wanted number alive.', 'যত কপি চাওয়া হয়েছে, তত কপি চালু রাখা এর কাজ।'] },
                { q: ['All pods run, but the service reaches none. What do you check first?', 'সব pod চলছে, কিন্তু service কাউকে পায় না। আগে কী দেখবেন?'], right: ['If the labels fit', 'Label মেলে কি না'], wrong: [['The price of the cluster', 'Cluster-এর দাম'], ['The size of the image', 'Image-এর মাপ']], why: ['The service finds pods only by label.', 'Service pod খুঁজে পায় শুধু label দিয়ে।'] },
            ] },
        { id: 'wanted-actual', title: ['Say what you want, Kubernetes keeps repairing', 'কী চান বলুন, Kubernetes ঠিক করতেই থাকবে'], min: 20,
            idea: [
                ['You do not give orders such as "start one more". You declare: three copies of version 1.5. A loop compares wanted and actual, all the time, and repairs the difference. A machine dies at night, two pods go with it, and a minute later two new ones run elsewhere, while you sleep.', '“আরেকটি চালু করো”, এমন আদেশ আপনি দেন না। আপনি জানিয়ে রাখেন: ভার্সন 1.5-এর তিনটি কপি চাই। একটি চক্র সারাক্ষণ চাওয়া আর বাস্তব মিলিয়ে দেখে, তফাত থাকলে ঠিক করে। রাতে একটি মেশিন মরে গেল, সঙ্গে দুটি pod। মিনিটখানেক পরে অন্য মেশিনে নতুন দুটি চলছে, আর আপনি ঘুমাচ্ছেন।'],
                ['The same loop makes a release: change the image in the file, and pods are exchanged one after the other. It also explains a beginner surprise. If you delete a pod by hand, it returns. If you change something by hand, the next apply undoes it. Always change the file.', 'একই চক্র দিয়ে release-ও হয়: ফাইলে image বদলে দিন, pod-গুলো একটি একটি করে বদলে যায়। নতুনদের একটি অবাক হওয়ার কারণও এটিই। হাতে pod মুছলে সেটি ফিরে আসে। হাতে কিছু বদলালে পরের apply-এ তা আগের মতো হয়ে যায়। তাই সব সময় ফাইলটি বদলান।'],
            ],
            example: { code: `$ kubectl apply -f shop.yaml
$ kubectl get pods
shop-6d9f-a1   Running
shop-6d9f-b2   Running
shop-6d9f-c3   Running

$ kubectl delete pod shop-6d9f-b2
$ kubectl get pods
shop-6d9f-a1   Running
shop-6d9f-c3   Running
shop-6d9f-k8   ContainerCreating      2 are not 3, so repair

$ kubectl rollout undo deployment/shop     go back`,
                note: ['To really have fewer, change "replicas" to 2. Then two is what you want.', 'সত্যিই কম চাইলে “replicas” বদলে 2 করুন। তখন দুটিই আপনার চাওয়া।'] },
            mistakes: [['Fighting the loop by deleting pods again and again.', 'বারবার pod মুছে চক্রটির সঙ্গে লড়াই করা।'], ['Setting no limits for memory. One hungry pod then pushes others out.', 'মেমোরির সীমা না দেওয়া। তখন একটি লোভী pod অন্যগুলোকে সরিয়ে দেয়।']],
            task: ['Release a new version of a small app, watch the pods change, then go back. Write how many copies were available at each moment.', 'ছোট একটি অ্যাপের নতুন ভার্সন ছাড়ুন, pod-গুলো কীভাবে বদলায় দেখুন, তারপর আগের ভার্সনে ফিরুন। প্রতি মুহূর্তে কয়টি কপি চালু ছিল, লিখুন।'], link: 'kplay',
            quiz: [
                { q: ['You delete one of three pods. What happens?', 'তিনটির একটি pod মুছে দিলেন। কী হবে?'], right: ['A new one is started', 'নতুন একটি চালু হবে'], wrong: [['Two remain', 'দুটিই থাকবে'], ['The app is removed', 'অ্যাপটিই সরে যাবে']], why: ['Three are wanted, so the loop repairs it.', 'তিনটি চাওয়া হয়েছে, তাই চক্রটি ঠিক করে নেয়।'] },
                { q: ['Where do you change the number of copies for good?', 'কপির সংখ্যা স্থায়ীভাবে বদলাবেন কোথায়?'], right: ['In the file', 'ফাইলে'], wrong: [['By deleting pods', 'Pod মুছে'], ['In the browser of the visitor', 'দর্শকের ব্রাউজারে']], why: ['The file says what is wanted.', 'কী চাওয়া হচ্ছে, তা তো ফাইলেই লেখা।'] },
            ] },
        { id: 'read-failures', title: ['What the pod is trying to tell you', 'Pod আপনাকে কী বলতে চাইছে'], min: 25,
            idea: [
                ['Three states cover most trouble. ImagePullBackOff: the image was not found, so look at the name, the tag and the login. CrashLoopBackOff: the program starts and dies, so read what it said. Pending: no machine has room, so look at what the pod asks for.', 'বেশির ভাগ সমস্যা তিনটি অবস্থায় ধরা যায়। ImagePullBackOff: image পাওয়া যায়নি, তাই নাম, tag আর লগইন দেখুন। CrashLoopBackOff: প্রোগ্রাম চালু হয়েই মরে যাচ্ছে, তাই সে শেষে কী বলেছে পড়ুন। Pending: কোনো মেশিনে জায়গা নেই, তাই pod কতটুকু চাইছে দেখুন।'],
                ['Work in the same order every time: get, describe, logs. "get" shows the state, "describe" shows the events of Kubernetes at the bottom, "logs --previous" shows the last words of the program that died. Read first, change afterwards, and change one thing only.', 'প্রতিবার একই ক্রমে এগোন: get, describe, logs। “get” অবস্থা দেখায়, “describe”-এর নিচে থাকে Kubernetes-এর ঘটনাগুলো, আর “logs --previous” দেখায় মরে যাওয়া প্রোগ্রামটির শেষ কথা। আগে পড়ুন, পরে বদলান, আর একবারে একটি জিনিসই বদলান।'],
            ],
            example: { code: `$ kubectl get pods
shop-5c7d-x2   CrashLoopBackOff   restarts: 6

$ kubectl describe pod shop-5c7d-x2 | tail -3
  Normal   Pulled   Successfully pulled image
  Warning  BackOff  Back-off restarting failed container

$ kubectl logs shop-5c7d-x2 --previous
Error: DATABASE_URL is not set

Cause: a setting is missing. The image is fine.`,
                note: ['"describe" already ruled out the image. "logs" named the reason in one line.', '“describe”-ই বলে দিয়েছে image ঠিক আছে। আর “logs” এক লাইনে কারণটি জানিয়ে দিয়েছে।'] },
            mistakes: [['Reading "logs" without --previous and seeing an empty new start.', '--previous ছাড়া “logs” দেখা, আর নতুন করে চালু হওয়া ফাঁকা লগ পাওয়া।'], ['Changing five things at once. When it works, nobody knows why.', 'একসঙ্গে পাঁচটি জিনিস বদলানো। কাজ করলেও কেন করল কেউ জানেন না।']],
            task: ['In a playground, cause all three states on purpose: a wrong tag, a missing setting, a request for 500 GB of memory. Write the line that names each reason.', 'Playground-এ ইচ্ছা করে তিনটি অবস্থাই ঘটান: ভুল tag, একটি সেটিং বাদ, আর ৫০০ GB মেমোরি চাওয়া। প্রতিটির কারণ যে লাইনে লেখা, সেটি টুকে নিন।'], link: 'cka',
            quiz: [
                { q: ['ImagePullBackOff: where do you look?', 'ImagePullBackOff দেখলে কোথায় তাকাবেন?'], right: ['At the name and tag of the image', 'Image-এর নাম আর tag-এ'], wrong: [['At the SQL query', 'SQL query-তে'], ['At the colours of the page', 'পেজের রঙে']], why: ['The image could not be fetched.', 'Image-টি আনা যায়নি।'] },
                { q: ['Which command shows the last words of a crashed container?', 'মরে যাওয়া container-এর শেষ কথা কোন কমান্ডে দেখা যায়?'], right: 'kubectl logs --previous', wrong: ['kubectl get nodes', 'kubectl apply'], why: ['Without it you see the new attempt.', 'এটি না দিলে নতুন চেষ্টার লগ দেখা যায়।'] },
            ] },
        { id: 'probes', title: ['Two questions for a pod: ready? alive?', 'Pod-কে দুটি প্রশ্ন: তৈরি? বেঁচে আছ?'], min: 20,
            idea: [
                ['A program can run and still not work. So Kubernetes asks two questions at intervals. Readiness: may I send you visitors? If not, the pod gets none, but it lives on. Liveness: are you still healthy? If not, the pod is started again. The two answers have very different results.', 'প্রোগ্রাম চলতে থাকলেও কাজ না-ও করতে পারে। তাই Kubernetes একটু পরপর দুটি প্রশ্ন করে। Readiness: তোমার কাছে কি দর্শক পাঠাব? না হলে pod দর্শক পায় না, কিন্তু বেঁচে থাকে। Liveness: তুমি কি সুস্থ আছ? না হলে pod-টি আবার চালু করা হয়। দুই উত্তরের ফল একদম আলাদা।'],
                ['The classic accident: the liveness question also checks the database. The database is slow for a minute, all pods answer "not healthy", all are restarted at once, and a small problem becomes a big one. So liveness asks only about the program itself. Readiness may look at what it needs.', 'চেনা একটি দুর্ঘটনা: liveness প্রশ্নে ডেটাবেসও দেখা হচ্ছে। ডেটাবেস এক মিনিট ধীর হলো, সব pod বলল “সুস্থ নেই”, সবগুলো একসঙ্গে আবার চালু হলো, আর ছোট সমস্যা বড় হয়ে গেল। তাই liveness শুধু প্রোগ্রামের নিজের কথা জিজ্ঞেস করবে। Readiness চাইলে প্রয়োজনীয় অন্য জিনিসও দেখতে পারে।'],
            ],
            example: { code: `readinessProbe:
  httpGet: { path: /ready, port: 3000 }
  periodSeconds: 5
livenessProbe:
  httpGet: { path: /alive, port: 3000 }
  periodSeconds: 10
  failureThreshold: 3
startupProbe:
  httpGet: { path: /alive, port: 3000 }
  failureThreshold: 30
  periodSeconds: 2`,
                note: ['startupProbe gives a slow starter 30 x 2 = 60 seconds before liveness begins.', 'ধীরে চালু হয় এমন প্রোগ্রামকে startupProbe ৩০ × ২ = ৬০ সেকেন্ড সময় দেয়, তার আগে liveness শুরু হয় না।'] },
            mistakes: [['Checking the database in the liveness question.', 'Liveness প্রশ্নের ভেতরে ডেটাবেস দেখা।'], ['Having no readiness question. Visitors then reach pods that are still starting.', 'Readiness প্রশ্নই না রাখা। তখন চালু হতে থাকা pod-এও দর্শক চলে যান।']],
            task: ['Add /ready and /alive to a small app. Let /ready fail on purpose and show that the pod lives on but gets no visitors.', 'ছোট একটি অ্যাপে /ready আর /alive যোগ করুন। ইচ্ছা করে /ready ব্যর্থ করান, আর দেখান pod বেঁচে আছে কিন্তু দর্শক পাচ্ছে না।'], link: 'kbasics',
            quiz: [
                { q: ['Readiness fails. What happens?', 'Readiness ব্যর্থ হলো। কী হবে?'], right: ['The pod gets no visitors', 'Pod-টি আর দর্শক পাবে না'], wrong: [['The pod is restarted', 'Pod আবার চালু হবে'], ['The cluster stops', 'পুরো cluster থেমে যাবে']], why: ['A restart comes only from liveness.', 'আবার চালু হয় শুধু liveness ব্যর্থ হলে।'] },
                { q: ['The database is down. Should liveness fail?', 'ডেটাবেস বন্ধ। Liveness কি ব্যর্থ হওয়া উচিত?'], right: ['No, a restart would not help', 'না, আবার চালু করে লাভ নেই'], wrong: [['Yes, always', 'হ্যাঁ, সব সময়'], ['Yes, at night', 'হ্যাঁ, রাতে']], why: ['The program itself is healthy.', 'প্রোগ্রামটি নিজে তো সুস্থই আছে।'] },
            ] },
    ],
    reliability: [
        { id: 'three-signals', title: ['Metrics, logs and traces', 'Metrics, logs আর traces'], min: 20,
            idea: [
                ['Three kinds of data answer three questions. Metrics are numbers over time: is something wrong? Traces follow one request through all services: where is it slow? Logs are the words of the program: why? Go in this order, from the cheap overview to the expensive detail.', 'তিন রকম তথ্য তিনটি প্রশ্নের উত্তর দেয়। Metrics হলো সময়ের সঙ্গে সংখ্যা: কিছু কি গোলমাল? Trace একটি রিকোয়েস্টকে সব সার্ভিসের ভেতর দিয়ে অনুসরণ করে: কোথায় দেরি? Log হলো প্রোগ্রামের কথা: কেন? এই ক্রমেই এগোন, সস্তা মোট ছবি থেকে দামি খুঁটিনাটির দিকে।'],
                ['A log helps only if you can search it. Write it as fields, not as a novel, and give each request a number that every service passes on. OpenTelemetry is the common standard for producing all three, so you can change the tool behind it later. And never write passwords or card numbers.', 'লগ কাজে লাগে শুধু তখনই, যখন তাতে খোঁজা যায়। গল্প নয়, আলাদা আলাদা ঘর হিসেবে লিখুন। আর প্রতিটি রিকোয়েস্টে একটি নম্বর দিন, যা প্রতিটি সার্ভিস পরেরটিকে দেয়। তিনটিই তৈরি করার প্রচলিত মান OpenTelemetry, তাই পরে পেছনের টুল বদলানো যায়। আর পাসওয়ার্ড বা কার্ডের নম্বর কখনো লিখবেন না।'],
            ],
            example: { code: `Metric   checkout: slowest 5 % need 4.2 s (yesterday 0.6 s)

Trace    req 81f2     total 4,180 ms
         web            40 ms
         orders         90 ms
         payment     4,050 ms   <- here

Log      {"time":"10:14:03Z","service":"payment","req":"81f2",
          "level":"warn","msg":"bank timeout, attempt 3"}`,
                note: ['40 + 90 + 4,050 is 4,180. Three looks, and the reason is known: the bank answers slowly.', '40 + 90 + 4,050 = 4,180। তিনবার তাকিয়েই কারণ জানা গেল: ব্যাংক দেরিতে উত্তর দিচ্ছে।'] },
            mistakes: [['Looking for a problem by scrolling through logs from the start.', 'শুরু থেকেই লগ একে একে পড়ে সমস্যা খোঁজা।'], ['Watching only the average. The slow requests vanish in it.', 'শুধু গড় দেখা। ধীর রিকোয়েস্টগুলো তাতে হারিয়ে যায়।']],
            task: ['Give a small app logs with fields and a request number. Send ten requests and find all lines of one of them with a single search.', 'ছোট একটি অ্যাপে ঘর-ভাগ করা লগ আর রিকোয়েস্ট নম্বর যোগ করুন। দশটি রিকোয়েস্ট পাঠান, আর এক খোঁজেই একটির সব লাইন বের করুন।'], link: 'grafana',
            quiz: [
                { q: ['Which one shows in which service the time is lost?', 'কোন সার্ভিসে সময় নষ্ট হচ্ছে, কোনটি দেখায়?'], right: ['The trace', 'Trace'], wrong: [['The metric', 'Metric'], ['The invoice', 'বিল']], why: ['It follows one request from station to station.', 'এটি একটি রিকোয়েস্টকে ধাপে ধাপে অনুসরণ করে।'] },
                { q: ['What may never stand in a log?', 'লগে কোনটি কখনো থাকা উচিত নয়?'], right: ['A password', 'পাসওয়ার্ড'], wrong: [['The time', 'সময়'], ['The name of the service', 'সার্ভিসের নাম']], why: ['Many people and tools can read logs.', 'লগ অনেক মানুষ আর টুল পড়তে পারে।'] },
            ] },
        { id: 'slo-budget', title: ['How much failure may you spend?', 'কতটুকু ব্যর্থতা খরচ করা যাবে?'], min: 25,
            idea: [
                ['100 percent is the wrong goal. It costs endless money, and the phone network of the user fails more often anyway. So set a promise, an SLO: 99.9 percent of requests in 30 days work. The rest, 0.1 percent, is the error budget. It is there to be spent on releases and experiments.', '১০০ শতাংশ ভুল একটি লক্ষ্য। তাতে খরচের শেষ থাকে না, আর ব্যবহারকারীর মোবাইল নেটওয়ার্কই তো তার চেয়ে বেশি বন্ধ থাকে। তাই একটি প্রতিশ্রুতি ঠিক করুন, যাকে বলে SLO: ৩০ দিনে ৯৯.৯ শতাংশ রিকোয়েস্ট কাজ করবে। বাকি ০.১ শতাংশ হলো error budget। এটি খরচ করার জন্যই, নতুন release আর পরীক্ষায়।'],
                ['The budget ends old quarrels. Is there much left? Release boldly. Is it used up? Repair first, new features wait. Measure where the user feels it: "the order page answers within one second", not "the processor is at 40 percent".', 'এই বাজেট পুরোনো ঝগড়া মিটিয়ে দেয়। অনেকটা বাকি আছে? সাহস করে release করুন। শেষ হয়ে গেছে? আগে সারান, নতুন ফিচার পরে। আর মাপুন সেখানে, যেখানে ব্যবহারকারী টের পান: “অর্ডারের পেজ এক সেকেন্ডে উত্তর দেয়”, “প্রসেসর ৪০ শতাংশে আছে” নয়।'],
            ],
            example: { code: `30 days = 43,200 minutes
Promise     allowed downtime
99 %        432 minutes   = 7.2 hours
99.9 %      43.2 minutes
99.99 %     4.32 minutes

This month: one failure of 30 minutes at 99.9 %
used: 30 / 43.2 = 69 %     left: 13.2 minutes`,
                note: ['For 99.99 percent a person who wakes up and finds the laptop is already too late.', '৯৯.৯৯ শতাংশের বেলায়, একজন মানুষ ঘুম থেকে উঠে ল্যাপটপ খুঁজতে খুঁজতেই সময় শেষ।'] },
            mistakes: [['Promising 99.99 percent because it sounds good.', 'শুনতে ভালো লাগে বলে ৯৯.৯৯ শতাংশের কথা দেওয়া।'], ['Measuring the server and not what the user experiences.', 'ব্যবহারকারী কী পাচ্ছেন তা না মেপে শুধু সার্ভার মাপা।']],
            task: ['Write two promises for a result page of a university. Calculate the budget for 30 days and what a failure of ten minutes uses up.', 'বিশ্ববিদ্যালয়ের ফল দেখার পেজের জন্য দুটি প্রতিশ্রুতি লিখুন। ৩০ দিনের বাজেট কত, আর দশ মিনিট বন্ধ থাকলে কতটা খরচ হয়, হিসাব করুন।'], link: 'slo',
            quiz: [
                { q: ['99.9 percent in 30 days: how much downtime is allowed?', '৩০ দিনে ৯৯.৯ শতাংশ: কতক্ষণ বন্ধ থাকা চলে?'], right: ['43.2 minutes', '৪৩.২ মিনিট'], wrong: [['4.3 minutes', '৪.৩ মিনিট'], ['7.2 hours', '৭.২ ঘণ্টা']], why: ['0.1 percent of 43,200 minutes.', '৪৩,২০০ মিনিটের ০.১ শতাংশ।'] },
                { q: ['The budget is used up. What does the team do?', 'বাজেট শেষ। দল কী করবে?'], right: ['Repair before new features', 'নতুন ফিচারের আগে সারানোর কাজ করবে'], wrong: [['Release faster', 'আরও দ্রুত release করবে'], ['Lower the promise in secret', 'চুপচাপ প্রতিশ্রুতি কমিয়ে দেবে']], why: ['Every further failure breaks the promise.', 'এরপর আর একটু বন্ধ থাকলেই কথার খেলাপ হয়।'] },
            ] },
        { id: 'golden-alerts', title: ['Four signals, and alarms worth waking for', 'চারটি সংকেত, আর ঘুম ভাঙানোর মতো সতর্কতা'], min: 20,
            idea: [
                ['Four numbers describe the health of almost any service. Latency: how long do answers take? Traffic: how much is asked? Errors: how many fail? Saturation: how full is it? Start each dashboard with these four, and put everything else on a second page.', 'প্রায় যেকোনো সার্ভিসের স্বাস্থ্য চারটি সংখ্যায় বোঝা যায়। Latency: উত্তর দিতে কত সময় লাগে? Traffic: কতটা চাপ আসছে? Errors: কয়টি ব্যর্থ? Saturation: কতটা ভরে গেছে? প্রতিটি dashboard এই চারটি দিয়ে শুরু করুন, বাকি সব রাখুন দ্বিতীয় পাতায়।'],
                ['An alarm at night is allowed only when a user suffers and a person can do something now. "The disk will be full in six days" is a ticket for tomorrow. Each alarm needs a link to a short guide: what it means, what to look at first, how to go back. If an alarm rang five times and nobody did anything, delete it.', 'রাতে সতর্কতা বাজতে পারে শুধু তখনই, যখন ব্যবহারকারী ভুগছেন আর একজন মানুষ এখনই কিছু করতে পারেন। “ছয় দিনে ডিস্ক ভরে যাবে”, এটি কালকের কাজ। প্রতিটি সতর্কতার সঙ্গে ছোট একটি নির্দেশিকার লিংক থাকুক: এর মানে কী, আগে কী দেখবেন, কীভাবে আগের অবস্থায় ফিরবেন। পাঁচবার বেজেছে, অথচ কেউ কিছু করেননি, এমন সতর্কতা মুছে দিন।'],
            ],
            example: { code: `Alarm                                  Wake someone?
CPU at 85 %                            no, maybe it just works hard
5 % of orders fail for 5 minutes       yes
disk full in 6 days                    no, ticket
certificate ends in 20 days            no, ticket
certificate ended, page unreachable    yes, and why no ticket before?`,
                note: ['The first line is the most common false alarm in the world.', 'প্রথম লাইনটি সম্ভবত পৃথিবীর সবচেয়ে চেনা অকারণ সতর্কতা।'] },
            mistakes: [['Setting an alarm on every number that can be measured.', 'মাপা যায় এমন প্রতিটি সংখ্যায় সতর্কতা বসানো।'], ['Writing "service bad" and no link to a guide.', '“সার্ভিস খারাপ” লিখে রাখা, কোনো নির্দেশিকার লিংক ছাড়া।']],
            task: ['Design a dashboard with four charts for a bus ticket service. Write two alarms for the night and two tickets for the day.', 'বাসের টিকিটের একটি সেবার জন্য চারটি চার্টের dashboard ভাবুন। রাতের জন্য দুটি সতর্কতা, আর দিনের জন্য দুটি কাজ লিখুন।'], link: 'grafana',
            quiz: [
                { q: ['Which is one of the four golden signals?', 'কোনটি চারটি প্রধান সংকেতের একটি?'], right: 'Latency', wrong: [['Number of developers', 'ডেভেলপারের সংখ্যা'], ['Lines of code', 'কোডের লাইন সংখ্যা']], why: ['Latency, traffic, errors and saturation.', 'চারটি হলো latency, traffic, errors আর saturation।'] },
                { q: ['The disk will be full in six days. What do you do?', 'ছয় দিনে ডিস্ক ভরে যাবে। কী করবেন?'], right: ['Write a ticket for the day', 'দিনের কাজ হিসেবে লিখে রাখব'], wrong: [['Wake someone at 3', 'রাত ৩টায় কাউকে জাগাব'], ['Ignore it', 'পাত্তা দেব না']], why: ['It is important, but not urgent.', 'এটি জরুরি, তবে এখনই নয়।'] },
            ] },
        { id: 'incident-review', title: ['During the failure, and the calm hour after it', 'সমস্যার সময়, আর তার পরের শান্ত এক ঘণ্টা'], min: 20,
            idea: [
                ['When something is down, the first goal is not to understand but to help the users. What changed last? Take it back. One person leads and speaks, others search. Write down the time of each step in the chat; later this becomes the timeline.', 'কিছু বন্ধ হয়ে গেলে প্রথম লক্ষ্য কারণ বোঝা নয়, ব্যবহারকারীকে সাহায্য করা। শেষে কী বদলানো হয়েছে? সেটি ফিরিয়ে নিন। একজন নেতৃত্ব দেবেন আর কথা বলবেন, অন্যরা খুঁজবেন। প্রতিটি কাজের সময় চ্যাটে লিখে রাখুন, পরে এটিই সময়রেখা হয়ে যায়।'],
                ['Afterwards ask how the system allowed the mistake, not who made it. "Rafi deleted the table" is where the work begins, not where it ends. Why could one command do that? Why was there no question before it? Why did it take 40 minutes to notice? Each answer becomes a task with a name and a date.', 'পরে জিজ্ঞেস করুন সিস্টেম কীভাবে ভুলটি হতে দিল, কে করলেন তা নয়। “Rafi টেবিলটি মুছে ফেলেছে”, এখান থেকে কাজ শুরু হয়, শেষ হয় না। একটিমাত্র কমান্ডে এমন হতে পারল কেন? তার আগে কোনো প্রশ্ন এল না কেন? টের পেতে ৪০ মিনিট লাগল কেন? প্রতিটি উত্তর হয়ে যায় নাম আর তারিখসহ একটি কাজ।'],
            ],
            example: { code: `10:02  release 7f3a9c1
10:06  orders fail: 30 %
10:09  alarm, Tania leads
10:13  back to 4be2d07
10:15  errors at 0.1 %          13 minutes of trouble

Review
good     going back took 2 minutes
bad      no canary: everyone got it at once
tasks    canary for orders     Rafi    5 May
         test with old data    Tania   9 May`,
                note: ['At 10:13 nobody knew the reason yet. The users did not care: it worked again.', '১০:১৩-তে কারণটি কেউ জানতেন না। ব্যবহারকারীর তাতে কিছু যায় আসে না, সেটি আবার চলছে।'] },
            mistakes: [['Searching for the reason for an hour while a way back exists.', 'আগের ভার্সনে ফেরার পথ থাকতেও এক ঘণ্টা ধরে কারণ খোঁজা।'], ['Writing "human error" as the cause and closing the file.', 'কারণ হিসেবে “মানুষের ভুল” লিখে কাজ শেষ করা।']],
            task: ['Read one public report about a failure of a big company. Write the timeline in six lines and the two tasks that you find most useful.', 'বড় কোনো কোম্পানির সেবা বন্ধ হওয়ার একটি প্রকাশিত রিপোর্ট পড়ুন। ছয় লাইনে সময়রেখা লিখুন, আর সবচেয়ে কাজের মনে হওয়া দুটি পদক্ষেপ।'], link: 'sre',
            quiz: [
                { q: ['Orders fail right after a release. What is first?', 'Release-এর পরপরই অর্ডার ব্যর্থ হচ্ছে। আগে কী করবেন?'], right: ['Go back to the old version', 'আগের ভার্সনে ফিরব'], wrong: [['Read all the code', 'সব কোড পড়ব'], ['Look for who did it', 'কে করেছে খুঁজব']], why: ['First help the users, then understand.', 'আগে ব্যবহারকারীকে সাহায্য, তারপর কারণ বোঝা।'] },
                { q: ['Which question fits a review without blame?', 'দোষ না দিয়ে আলোচনায় কোন প্রশ্নটি মানায়?'], right: ['Why did the system allow it?', 'সিস্টেম এটি হতে দিল কেন?'], wrong: [['Who is guilty?', 'দোষী কে?'], ['Who pays?', 'টাকা দেবে কে?']], why: ['People tell more when nobody is punished.', 'শাস্তির ভয় না থাকলে মানুষ বেশি খুলে বলেন।'] },
            ] },
    ],
});
