// Lessons of the security foundations and network pentesting sector. Format: careers/sector-lessons.js.
SectorLessons.add('cybersecurity', {
    foundations: [
        { id: 'cia-triad', title: ['Three things worth protecting', 'যে তিনটি জিনিস রক্ষা করতে হয়'], min: 15,
            idea: [
                ['Security protects three things. Confidentiality: only the right people can read it. Integrity: nobody can change it in secret. Availability: it is there when you need it. Every attack breaks at least one of the three, so they are a quick way to describe any problem.', 'নিরাপত্তা মানে তিনটি জিনিস রক্ষা করা। Confidentiality: শুধু যাঁর দেখার কথা তিনিই পড়তে পারবেন। Integrity: কেউ গোপনে বদলাতে পারবে না। Availability: দরকারের সময় জিনিসটি পাওয়া যাবে। প্রতিটি আক্রমণ এর অন্তত একটি ভাঙে, তাই যেকোনো সমস্যা বোঝাতে এগুলো কাজে লাগে।'],
                ['The three pull against each other. A password on every page protects secrets and slows a nurse down in an emergency. There is no perfect setting. Ask which of the three matters most for this system, and accept a little less of the others.', 'তিনটি একে অন্যকে টানে। প্রতিটি পেজে পাসওয়ার্ড দিলে গোপন কথা বাঁচে, কিন্তু জরুরি মুহূর্তে একজন নার্সের দেরি হয়ে যায়। সবদিক ঠিক রাখা কোনো সেটিং নেই। ভাবুন, এই সিস্টেমে তিনটির কোনটি সবচেয়ে জরুরি, আর অন্যগুলোতে একটু ছাড় দিন।'],
            ],
            example: { code: `What happened                             What broke
A list of patients is published           confidentiality
Exam marks are changed from 38 to 83      integrity
The ticket site is down before Eid        availability
Ransomware locks and steals all files     confidentiality and availability`,
                note: ['One attack can break more than one. Name all of them in a report.', 'একটি আক্রমণে একাধিক জিনিস ভাঙতে পারে। রিপোর্টে সবগুলোর নামই লিখুন।'] },
            mistakes: [['Thinking security is only about keeping secrets.', 'নিরাপত্তা মানে শুধু কথা গোপন রাখা, এমন ভাবা।'], ['Protecting a system so strongly that people find a way around it.', 'সিস্টেমে এত কড়াকড়ি করা যে মানুষ এড়িয়ে যাওয়ার পথ খুঁজে নেন।']],
            task: ['Take three services you use, such as a bank app, a class group and an electricity bill site. Which of the three matters most for each, and why?', 'রোজকার তিনটি সেবা নিন, যেমন ব্যাংকের অ্যাপ, ক্লাসের গ্রুপ আর বিদ্যুৎ বিলের সাইট। প্রতিটির জন্য তিনটির কোনটি সবচেয়ে জরুরি, আর কেন?'], link: 'netacad',
            quiz: [
                { q: ['Someone secretly changes marks in a database. What broke?', 'কেউ গোপনে ডেটাবেসে পরীক্ষার নম্বর বদলে দিলেন। কোনটি ভাঙল?'], right: ['Integrity', 'Integrity'], wrong: [['Availability', 'Availability'], ['Only the budget', 'শুধু বাজেট']], why: ['The data is there, but it is no longer true.', 'তথ্য আছে ঠিকই, কিন্তু সেটি আর সত্যি নয়।'] },
                { q: ['A site is flooded with requests until it stops. What broke?', 'এত রিকোয়েস্ট পাঠানো হলো যে সাইটটি বন্ধ হয়ে গেল। কোনটি ভাঙল?'], right: ['Availability', 'Availability'], wrong: [['Confidentiality', 'Confidentiality'], ['Integrity', 'Integrity']], why: ['Nothing was read or changed, but nobody can use it.', 'কিছু পড়াও হয়নি, বদলানোও হয়নি, কিন্তু কেউ ব্যবহার করতে পারছেন না।'] },
            ] },
        { id: 'risk', title: ['Threat, vulnerability and risk', 'Threat, vulnerability আর risk'], min: 20,
            idea: [
                ['A thief is a threat. An open window is a vulnerability. Risk is how likely the theft is, multiplied by how much it would hurt. You can rarely remove the thief, but you can close the window, or keep less money at home.', 'চোর হলো threat। খোলা জানালা হলো vulnerability। আর risk হলো চুরি হওয়ার সম্ভাবনা কতটা, গুণ চুরি হলে ক্ষতি কতটা। চোরকে সাধারণত দূর করা যায় না, কিন্তু জানালাটি বন্ধ করা যায়, বা ঘরে কম টাকা রাখা যায়।'],
                ['Nobody has money for everything, so compare. For each risk there are four answers: reduce it, pass it on (for example insurance), avoid it by not doing the thing, or accept it knowingly. "We forgot about it" is not one of the four.', 'সবকিছুর জন্য টাকা কারও থাকে না, তাই তুলনা করতে হয়। প্রতিটি ঝুঁকির চারটি উত্তর হতে পারে: কমানো, অন্যের ওপর দেওয়া (যেমন বীমা), কাজটিই না করে এড়ানো, অথবা জেনেশুনে মেনে নেওয়া। “আমরা ভুলে গিয়েছিলাম” এই চারটির মধ্যে পড়ে না।'],
            ],
            example: { code: `Made-up shop                 Likely (1-5)  Harm (1-5)  Risk
Staff click on a fake mail        4            4        16
Laptop with customer list lost    3            4        12
Website defaced                   2            2         4
Earthquake in the server room     1            5         5`,
                note: ['Training and a second login step come first here. The numbers are guesses, but the order helps.', 'এখানে আগে দরকার প্রশিক্ষণ আর লগইনের দ্বিতীয় ধাপ। সংখ্যাগুলো আন্দাজ, তবু কোনটি আগে করতে হবে তা বোঝা যায়।'] },
            mistakes: [['Spending the whole budget on the most frightening risk instead of the biggest.', 'সবচেয়ে বড় ঝুঁকির বদলে সবচেয়ে ভয়ের ঝুঁকিটির পেছনে সব টাকা খরচ করা।'], ['Calling every weakness a risk, without asking who would use it and what it would cost.', 'কে কাজে লাগাবে আর ক্ষতি কত, তা না ভেবেই প্রতিটি দুর্বলতাকে ঝুঁকি বলা।']],
            task: ['Make such a table for your college or a family shop with six risks. Choose what you would do with 10,000 taka.', 'আপনার কলেজ বা পারিবারিক দোকানের জন্য ছয়টি ঝুঁকির এমন একটি টেবিল বানান। হাতে ১০,০০০ টাকা থাকলে কী কী করতেন, বেছে নিন।'], link: 'nist',
            quiz: [
                { q: ['A server has an old program with a known hole. What is the hole?', 'একটি সার্ভারে পুরোনো প্রোগ্রাম আছে, যার একটি জানা ফাঁক আছে। ফাঁকটি কী?'], right: ['A vulnerability', 'Vulnerability'], wrong: [['A threat', 'Threat'], ['A backup', 'ব্যাকআপ']], why: ['It is the open window, not the thief.', 'এটি খোলা জানালা, চোর নয়।'] },
                { q: ['Likelihood 2, harm 5, or likelihood 4, harm 4. Which risk is bigger?', 'একটির সম্ভাবনা ২ আর ক্ষতি ৫, আরেকটির সম্ভাবনা ৪ আর ক্ষতি ৪। কোন ঝুঁকিটি বড়?'], right: ['The second: 16', 'দ্বিতীয়টি: ১৬'], wrong: [['The first: 10', 'প্রথমটি: ১০'], ['They are equal', 'দুটি সমান']], why: ['Multiply: 2 x 5 is 10, 4 x 4 is 16.', 'গুণ করুন: ২ × ৫ = ১০, আর ৪ × ৪ = ১৬।'] },
            ] },
        { id: 'layers-people', title: ['Many walls, and the person inside', 'অনেকগুলো দেয়াল, আর ভেতরের মানুষটি'], min: 20,
            idea: [
                ['Every protection fails one day. So put another one behind it: a filter for mail, then a trained person, then a second login step, then few rights for each account, then a backup. An attacker must pass all of them, and each one gives you a chance to notice.', 'প্রতিটি সুরক্ষাই একদিন না একদিন ব্যর্থ হয়। তাই একটির পেছনে আরেকটি রাখুন: আগে মেইলের ফিল্টার, তারপর সচেতন মানুষ, তারপর লগইনের দ্বিতীয় ধাপ, তারপর প্রতিটি অ্যাকাউন্টে কম অনুমতি, শেষে ব্যাকআপ। আক্রমণকারীকে সবগুলোই পার হতে হবে, আর প্রতিটিতে ধরা পড়ার সুযোগ থাকে।'],
                ['Tricking a person is often easier than breaking a machine. The signs are nearly always the same: hurry, fear or a prize, someone important, and a way that is not the usual one. The best defence is a simple habit: stop, and ask back on a number you already know.', 'মেশিন ভাঙার চেয়ে মানুষকে ঠকানো প্রায়ই সহজ। লক্ষণগুলোও প্রায় সব সময় একই: তাড়া, ভয় বা পুরস্কার, গুরুত্বপূর্ণ কারও নাম, আর নিয়মের বাইরের কোনো পথ। সবচেয়ে ভালো প্রতিরক্ষা সহজ একটি অভ্যাস: থামুন, আর আগে থেকে জানা নম্বরে নিজে ফোন করে জেনে নিন।'],
            ],
            example: { code: `"This is the bKash office. Your account closes in 10 minutes.
 Tell me the code that you just received."

hurry            10 minutes
fear             the account closes
importance       "the office"
unusual way      nobody from an office ever needs your code`,
                note: ['Four signs in two sentences. You do not need to know technology to see them.', 'দুই বাক্যে চারটি লক্ষণ। এগুলো চিনতে প্রযুক্তি জানতে হয় না।'] },
            mistakes: [['Laughing at people who were tricked. Then the next one tells you nothing.', 'ঠকে যাওয়া মানুষকে নিয়ে হাসা। তখন পরের জন আর কিছু জানানই না।'], ['Buying one expensive tool and calling the company safe.', 'দামি একটি টুল কিনেই কোম্পানিকে নিরাপদ ভাবা।']],
            task: ['Collect three trick messages from your family or friends. Mark the signs in each and write one sentence that a grandmother could remember.', 'পরিবার বা বন্ধুদের কাছ থেকে প্রতারণার তিনটি মেসেজ জোগাড় করুন। প্রতিটিতে লক্ষণগুলোতে দাগ দিন, আর এমন একটি বাক্য লিখুন যা আপনার দাদি-নানিও মনে রাখতে পারবেন।'], link: 'thmintro',
            quiz: [
                { q: ['Why put several protections behind each other?', 'একটির পেছনে আরেকটি সুরক্ষা রাখা হয় কেন?'], right: ['Because any single one can fail', 'কারণ যেকোনো একটি ব্যর্থ হতে পারে'], wrong: [['Because it looks better', 'কারণ দেখতে ভালো লাগে'], ['Because the law wants five', 'কারণ আইনে পাঁচটি চাওয়া হয়']], why: ['The next one then stops or shows the attack.', 'তখন পরেরটি আক্রমণ থামায়, বা অন্তত ধরিয়ে দেয়।'] },
                { q: ['"Your boss" writes: buy gift cards at once, tell nobody. What do you do?', '“আপনার বস” লিখেছেন: এখনই gift card কিনুন, কাউকে বলবেন না। কী করবেন?'], right: ['Call the boss on the number you know', 'বসকে নিজের জানা নম্বরে ফোন করব'], wrong: [['Buy them quickly', 'তাড়াতাড়ি কিনে ফেলব'], ['Answer in the same chat to check', 'যাচাই করতে একই চ্যাটে উত্তর দেব']], why: ['The same chat belongs to the one who may be tricking you.', 'ওই চ্যাটটি তো হয়তো প্রতারকের হাতেই।'] },
            ] },
        { id: 'law-permission', title: ['The same command, a job or a crime', 'একই কমান্ড, চাকরি নাকি অপরাধ'], min: 15,
            idea: [
                ['A scan with written permission is a job. The same scan without it may be a crime, also when you wanted to help. In Bangladesh and in most countries the law speaks about access without permission, not about your intentions. Read the law of your country before you touch a system of someone else.', 'লিখিত অনুমতি নিয়ে scan করলে সেটি চাকরি। একই scan অনুমতি ছাড়া করলে সেটি অপরাধ হতে পারে, আপনি সাহায্য করতে চাইলেও। বাংলাদেশসহ বেশির ভাগ দেশের আইনে দেখা হয় অনুমতি ছিল কি না, আপনার মনে কী ছিল তা নয়। অন্যের সিস্টেমে হাত দেওয়ার আগে নিজের দেশের আইনটি পড়ুন।'],
                ['For learning you need nobody else. Practice platforms such as TryHackMe and OverTheWire are made for this, and on your own computer you can run a small network of virtual machines. If you stumble on a hole elsewhere, stop, do not look deeper, and report it to the owner or the national CERT.', 'শেখার জন্য অন্যের সিস্টেম লাগেই না। TryHackMe বা OverTheWire-এর মতো জায়গা এ জন্যই বানানো, আর নিজের কম্পিউটারে virtual machine দিয়ে ছোট একটি নেটওয়ার্কও চালানো যায়। অন্য কোথাও হঠাৎ কোনো ফাঁক চোখে পড়লে থামুন, আর গভীরে যাবেন না, মালিক বা জাতীয় CERT-কে জানান।'],
            ],
            example: { code: `Situation                                        Allowed?
Your own virtual machine                         yes
A TryHackMe room, inside its rules               yes
The college server, a friend said it is fine     no, a friend is not the owner
A client, signed paper, only 10.0.5.0/24         yes, but only these addresses`,
                note: ['The third line is the classic trap. Ask who may really give permission.', 'তৃতীয় লাইনটিই চেনা ফাঁদ। অনুমতি দেওয়ার অধিকার আসলে কার, সেটি জিজ্ঞেস করুন।'] },
            mistakes: [['Testing the college wifi "just to learn".', '“শুধু শেখার জন্য” কলেজের wifi পরীক্ষা করা।'], ['Accepting permission in a phone call, with nothing written.', 'ফোনে মুখে মুখে অনুমতি নেওয়া, কিছুই লিখে না নেওয়া।']],
            task: ['Read the summary of the cyber security law of your country. Write three things that are forbidden, in your own words.', 'নিজের দেশের সাইবার সুরক্ষা আইনটি দেখুন। কোন তিনটি কাজ নিষেধ, নিজের ভাষায় লিখুন।'], link: 'law',
            quiz: [
                { q: ['Who can allow a test of the college server?', 'কলেজের সার্ভার পরীক্ষার অনুমতি কে দিতে পারেন?'], right: ['The college itself, in writing', 'কলেজ কর্তৃপক্ষ, লিখিতভাবে'], wrong: [['Any teacher in the corridor', 'করিডরে দেখা হওয়া যেকোনো শিক্ষক'], ['A friend who studies there', 'সেখানে পড়েন এমন একজন বন্ধু']], why: ['Only the owner of the system can give it.', 'অনুমতি দিতে পারেন শুধু সিস্টেমের মালিক।'] },
                { q: ['You see a hole on a site by chance. What now?', 'একটি সাইটে হঠাৎ একটি ফাঁক চোখে পড়ল। এখন কী করবেন?'], right: ['Stop and report it', 'থামব, আর জানাব'], wrong: [['Look how deep it goes', 'কত গভীরে যায় দেখব'], ['Share it with friends', 'বন্ধুদের দেখাব']], why: ['Going on would be access without permission.', 'আরও এগোলে সেটি অনুমতি ছাড়া ঢোকা হয়ে যাবে।'] },
            ] },
    ],
    'linux-hardening': [
        { id: 'permissions', title: ['rwx: who may do what with a file', 'rwx: একটি ফাইল নিয়ে কে কী করতে পারেন'], min: 25,
            idea: [
                ['Each file in Linux has three sets of rights: for the owner, for the group and for everyone else. In each set, r means read, w write and x run. As numbers r is 4, w is 2 and x is 1. Add them: 6 is read and write, 5 is read and run.', 'Linux-এ প্রতিটি ফাইলের তিন সেট অনুমতি থাকে: মালিকের, গ্রুপের আর বাকি সবার। প্রতিটি সেটে r মানে পড়া, w মানে লেখা, x মানে চালানো। সংখ্যায় r হলো 4, w হলো 2, x হলো 1। যোগ করলেই হয়: 6 মানে পড়া আর লেখা, 5 মানে পড়া আর চালানো।'],
                ['So 640 says: the owner may read and write, the group may read, others nothing. That fits a file with settings. The dangerous digit is the last one. If it is 2, 3, 6 or 7, everyone on the machine can change the file.', 'তাই 640 মানে: মালিক পড়তে আর লিখতে পারেন, গ্রুপ শুধু পড়তে পারে, অন্যরা কিছুই পারেন না। সেটিংসের ফাইলের জন্য এটি মানানসই। বিপজ্জনক হলো শেষ অঙ্কটি। সেটি 2, 3, 6 বা 7 হলে মেশিনের যে কেউ ফাইলটি বদলাতে পারেন।'],
            ],
            example: { code: `$ ls -l
-rw-r-----  mina  web    app.conf      640
-rwxr-xr-x  root  root   backup.sh     755
-rwxrwxrwx  root  root   clean.sh      777   everyone can change it

$ chmod 750 clean.sh
$ find /srv -type f -perm -0002        files that everyone can write`,
                note: ['The last command is a good habit on every server you look after.', 'আপনার দেখাশোনার প্রতিটি সার্ভারে শেষ কমান্ডটি মাঝে মাঝে চালানো ভালো অভ্যাস।'] },
            mistakes: [['Solving "permission denied" with chmod 777.', '“permission denied” দেখলেই chmod 777 দিয়ে সমাধান করা।'], ['Looking at the file and not at its folder. Who can write the folder can replace the file.', 'শুধু ফাইল দেখা, folder না দেখা। Folder-এ লিখতে পারলে ফাইলটি বদলে অন্য একটি রাখাও যায়।']],
            task: ['Translate by hand: 600, 644, 755, 660, 777. Then find all files on your own Linux machine that everyone may write in your home folder.', 'হাতে লিখে অর্থ বের করুন: 600, 644, 755, 660, 777। তারপর নিজের Linux মেশিনের home folder-এ যেসব ফাইলে সবাই লিখতে পারে, সেগুলো খুঁজুন।'], link: 'thmlinux',
            quiz: [
                { q: ['What does 640 give to the group?', '640 হলে গ্রুপ কী করতে পারে?'], right: ['Read only', 'শুধু পড়তে পারে'], wrong: [['Read and write', 'পড়তে আর লিখতে পারে'], ['Nothing', 'কিছুই না']], why: ['The middle digit is 4, and 4 is read.', 'মাঝের অঙ্ক 4, আর 4 মানে পড়া।'] },
                { q: ['Which one can everyone change?', 'কোনটি যে কেউ বদলাতে পারেন?'], right: '666', wrong: ['644', '755'], why: ['The last digit 6 contains 2, which is write.', 'শেষের 6-এর মধ্যে 2 আছে, আর 2 মানে লেখা।'] },
            ] },
        { id: 'least-privilege', title: ['root, sudo and as few rights as possible', 'root, sudo আর যত কম অনুমতি তত ভালো'], min: 20,
            idea: [
                ['root can read, change and delete everything. So work as a normal user and borrow the power for one command with sudo. Then each step is written in the log with a name, and a typing mistake destroys less.', 'root সবকিছু পড়তে, বদলাতে আর মুছতে পারে। তাই কাজ করুন সাধারণ ব্যবহারকারী হিসেবে, আর দরকার হলে sudo দিয়ে একটি কমান্ডের জন্য ক্ষমতাটি ধার নিন। তাহলে কে কী করলেন তা নামসহ লগে থাকে, আর টাইপে ভুল হলেও ক্ষতি কম হয়।'],
                ['The same goes for programs. A web server needs to read its pages, not to change the passwords of the machine. Give each service its own user. If someone breaks in through the website, they are then only that small user.', 'প্রোগ্রামের বেলাতেও একই কথা। ওয়েব সার্ভারের কাজ নিজের পেজ পড়া, মেশিনের পাসওয়ার্ড বদলানো নয়। তাই প্রতিটি সার্ভিসকে আলাদা একটি ব্যবহারকারী দিন। কেউ ওয়েবসাইট দিয়ে ঢুকে পড়লেও তখন তিনি শুধু সেই ছোট ব্যবহারকারীর ক্ষমতাটুকুই পান।'],
            ],
            example: { code: `Too much:   deploy ALL=(ALL) NOPASSWD: ALL
Enough:     deploy ALL=(root) NOPASSWD: /usr/bin/systemctl restart shop

$ sudo -l        what may I run with sudo?
$ ps aux         which program runs as which user?`,
                note: ['The second line lets deploy restart one service, and nothing else.', 'দ্বিতীয় লাইনে deploy শুধু একটি সার্ভিস আবার চালু করতে পারে, আর কিছু নয়।'] },
            mistakes: [['Running a website as root because the port was refused.', 'Port খোলা যাচ্ছিল না বলে ওয়েবসাইটটিই root হিসেবে চালানো।'], ['Allowing sudo for an editor. From it one can open a root shell.', 'কোনো editor-এ sudo-র অনুমতি দেওয়া। সেখান থেকেই root shell খোলা যায়।']],
            task: ['List the services on your Linux machine and the user of each. Which run as root? For two of them find out if that is needed.', 'নিজের Linux মেশিনে কোন সার্ভিস কোন ব্যবহারকারী হিসেবে চলছে, তালিকা করুন। কোনগুলো root? তার মধ্যে দুটির জন্য খুঁজে দেখুন, আসলেই তা দরকার কি না।'], link: 'bandit',
            quiz: [
                { q: ['Why should a web server not run as root?', 'ওয়েব সার্ভার root হিসেবে চালানো উচিত নয় কেন?'], right: ['A hole in the site would give away the whole machine', 'সাইটে ফাঁক থাকলে পুরো মেশিনই হাতছাড়া হবে'], wrong: [['It would be slower', 'সেটি ধীর হয়ে যাবে'], ['root has no network', 'root-এর নেটওয়ার্ক নেই']], why: ['The intruder gets the rights of the program.', 'যিনি ঢোকেন, তিনি ওই প্রোগ্রামের ক্ষমতাটুকুই পান।'] },
                { q: ['What is good about sudo compared with a shared root password?', 'সবাই মিলে একটি root পাসওয়ার্ড ব্যবহারের চেয়ে sudo ভালো কেন?'], right: ['The log shows who did what', 'কে কী করেছেন তা লগে থাকে'], wrong: [['It needs no user', 'কোনো ব্যবহারকারী লাগে না'], ['It is a firewall', 'এটি একটি firewall']], why: ['And each person can get only the commands needed.', 'আর প্রত্যেককে শুধু দরকারি কমান্ডগুলোই দেওয়া যায়।'] },
            ] },
        { id: 'ssh-keys', title: ['Log in with a key, not a password', 'পাসওয়ার্ড নয়, key দিয়ে লগইন'], min: 20,
            idea: [
                ['A server on the internet gets password guesses all day. With keys that ends. You make a pair: the public key goes to the server, the private key never leaves your computer. The server checks that you hold the private one, without ever seeing it.', 'ইন্টারনেটে থাকা একটি সার্ভারে সারা দিনই কেউ না কেউ পাসওয়ার্ড আন্দাজ করে। Key ব্যবহার করলে সেটি আর কাজ করে না। আপনি এক জোড়া key বানান: public key যায় সার্ভারে, private key কখনো আপনার কম্পিউটার ছাড়ে না। সার্ভার private key না দেখেই যাচাই করে যে সেটি আপনার কাছে আছে।'],
                ['Protect the private key with a passphrase and with file rights 600. If others can read it, SSH refuses to use it, and that is good. Test the key login in a second window before you turn the passwords off, or you lock yourself out.', 'Private key-তে একটি passphrase দিন, আর ফাইলের অনুমতি রাখুন 600। অন্যরা পড়তে পারলে SSH সেটি ব্যবহারই করে না, আর সেটিই ভালো। পাসওয়ার্ড বন্ধ করার আগে আরেকটি window-তে key দিয়ে ঢুকে দেখুন। নইলে নিজেই বাইরে আটকে যাবেন।'],
            ],
            example: { code: `$ ssh-keygen -t ed25519
$ ssh-copy-id mina@server.example
$ ssh mina@server.example            test this first

/etc/ssh/sshd_config
  PasswordAuthentication no
  PermitRootLogin no

$ sudo sshd -t && sudo systemctl reload ssh`,
                note: ['sshd -t checks the settings for mistakes before they are used. On some systems the service is called sshd.', 'sshd -t নতুন সেটিংসে ভুল আছে কি না, চালুর আগেই দেখে নেয়। কোনো কোনো সিস্টেমে সার্ভিসটির নাম sshd।'] },
            mistakes: [['Sending the private key by email or putting it on GitHub.', 'Private key ইমেইলে পাঠানো বা GitHub-এ রেখে দেওয়া।'], ['Closing the last open session before the new login has been tested.', 'নতুনভাবে ঢোকা যায় কি না তা না দেখেই খোলা শেষ window-টি বন্ধ করে দেওয়া।']],
            task: ['Set up key login between two virtual machines of your own. Turn passwords off, and show that a password login is refused.', 'নিজের দুটি virtual machine-এর মধ্যে key দিয়ে লগইন চালু করুন। পাসওয়ার্ড বন্ধ করুন, আর দেখান যে পাসওয়ার্ড দিয়ে আর ঢোকা যায় না।'], link: 'thmlinux',
            quiz: [
                { q: ['Which key goes to the server?', 'কোন key সার্ভারে যায়?'], right: ['The public key', 'Public key'], wrong: [['The private key', 'Private key'], ['Both', 'দুটিই']], why: ['The private one never leaves your computer.', 'Private key কখনো আপনার কম্পিউটার ছাড়ে না।'] },
                { q: ['SSH says the rights of the key file are too open. What do you do?', 'SSH বলছে key ফাইলের অনুমতি বেশি খোলা। কী করবেন?'], right: 'chmod 600', wrong: ['chmod 777', 'chmod 644'], why: ['Only the owner may read a private key.', 'Private key শুধু মালিকই পড়তে পারবেন।'] },
            ] },
        { id: 'harden-list', title: ['Harden a server in five steps', 'পাঁচ ধাপে সার্ভার শক্ত করুন'], min: 25,
            idea: [
                ['Hardening means leaving fewer doors. Update everything. See what listens on the network, and stop what nobody needs. Close the rest with a firewall. Tighten the logins. Then write down the state, so you notice a change later.', 'Hardening মানে দরজা কমানো। সবকিছু আপডেট করুন। নেটওয়ার্কে কোন কোন প্রোগ্রাম কান পেতে আছে দেখুন, আর যেটি লাগে না সেটি বন্ধ করুন। বাকিটা firewall দিয়ে আটকান। লগইন শক্ত করুন। শেষে সার্ভারের অবস্থা লিখে রাখুন, যেন পরে কিছু বদলালে টের পান।'],
                ['Most break-ins use no secret trick. They use an update that was never installed or a service that nobody remembered. So the boring list, done every month, beats the clever tool that was set up once. Change one thing at a time and check that the server still does its job.', 'বেশির ভাগ অনুপ্রবেশে গোপন কোনো কৌশল থাকে না। থাকে এমন আপডেট যা কেউ দেননি, বা এমন সার্ভিস যার কথা কেউ মনে রাখেননি। তাই প্রতি মাসে করা একঘেয়ে একটি তালিকা, একবার বসানো চালাক টুলের চেয়ে ভালো। একবারে একটি জিনিস বদলান, আর দেখুন সার্ভার নিজের কাজ ঠিকমতো করছে কি না।'],
            ],
            example: { code: `$ sudo apt update && sudo apt upgrade
$ sudo ss -tulpn
0.0.0.0:22     sshd      needed
0.0.0.0:443    nginx     needed
0.0.0.0:3306   mysqld    should listen only on 127.0.0.1
0.0.0.0:21     vsftpd    nobody uses it: remove

$ sudo ufw default deny incoming
$ sudo ufw allow 22/tcp && sudo ufw allow 443/tcp
$ sudo ufw enable`,
                note: ['0.0.0.0 means "open to every network". A database for one website does not need that.', '0.0.0.0 মানে “সব নেটওয়ার্কের জন্য খোলা”। একটি ওয়েবসাইটের ডেটাবেসের তা দরকার নেই।'] },
            mistakes: [['Turning on the firewall over SSH before port 22 is allowed.', 'SSH দিয়ে ঢুকে port 22-এর অনুমতি দেওয়ার আগেই firewall চালু করা।'], ['Hardening once and never looking again.', 'একবার শক্ত করে আর কখনো না দেখা।']],
            task: ['Install a fresh Linux virtual machine. Write the open ports before and after your five steps, with a reason for each that stays open.', 'নতুন একটি Linux virtual machine বসান। পাঁচ ধাপের আগে আর পরে কোন কোন port খোলা, লিখুন। যেগুলো খোলা রাখলেন তার প্রতিটির কারণ দিন।'], link: 'pico',
            quiz: [
                { q: ['A database is used only by the website on the same machine. Where should it listen?', 'একটি ডেটাবেস শুধু ওই মেশিনের ওয়েবসাইটই ব্যবহার করে। সেটি কোথায় শুনবে?'], right: '127.0.0.1', wrong: ['0.0.0.0', '8.8.8.8'], why: ['127.0.0.1 can be reached only from the machine itself.', '127.0.0.1-এ শুধু ওই মেশিনের ভেতর থেকেই পৌঁছানো যায়।'] },
                { q: ['What is the first of the five steps?', 'পাঁচ ধাপের প্রথমটি কী?'], right: ['Install the updates', 'আপডেট দেওয়া'], wrong: [['Buy a new server', 'নতুন সার্ভার কেনা'], ['Change the server name', 'সার্ভারের নাম বদলানো']], why: ['Known holes with a ready repair are used most.', 'সমাধান আছে এমন জানা ফাঁকগুলোই সবচেয়ে বেশি কাজে লাগানো হয়।'] },
            ] },
    ],
    scanning: [
        { id: 'ip-ports', title: ['Address and door: IP and port', 'ঠিকানা আর দরজা: IP ও port'], min: 20,
            idea: [
                ['An IP address finds the machine, like a house on a street. A port finds the program on it, like a door of the house. There are 65,535 possible ports for each of TCP and UDP. 22 is usually SSH, 53 DNS, 80 and 443 the web, 3306 MySQL.', 'IP address দিয়ে মেশিনটি খুঁজে পাওয়া যায়, যেমন রাস্তার একটি বাড়ি। Port দিয়ে পাওয়া যায় তার ভেতরের প্রোগ্রাম, যেমন বাড়ির একটি দরজা। TCP আর UDP, প্রতিটিতে 65,535টি পর্যন্ত port হতে পারে। সাধারণত 22 হলো SSH, 53 DNS, 80 আর 443 ওয়েব, 3306 MySQL।'],
                ['Some addresses are only for inside: 10.x.x.x, 192.168.x.x and 172.16 to 172.31. Nobody can reach them directly from the internet. 10.0.5.0/24 means the 256 addresses from 10.0.5.0 to 10.0.5.255, and a scope is often written this way.', 'কিছু ঠিকানা শুধু ভেতরের নেটওয়ার্কের জন্য: 10.x.x.x, 192.168.x.x, আর 172.16 থেকে 172.31। ইন্টারনেট থেকে সরাসরি এগুলোতে পৌঁছানো যায় না। 10.0.5.0/24 মানে 10.0.5.0 থেকে 10.0.5.255 পর্যন্ত ২৫৬টি ঠিকানা। Scope প্রায়ই এভাবে লেখা থাকে।'],
            ],
            example: { code: `shop.example  ->  203.0.113.10
  :22    SSH      the admins
  :80    HTTP     sends visitors on to 443
  :443   HTTPS    the shop
  :3306  MySQL    why is this open to the world?`,
                note: ['The number is only a habit. A program can listen on any port, so check what really answers.', 'নম্বরটি শুধু একটি প্রচলিত নিয়ম। প্রোগ্রাম যেকোনো port-এ চলতে পারে, তাই আসলে কে উত্তর দেয় তা দেখে নিন।'] },
            mistakes: [['Reading /24 as 24 addresses. It is 256.', '/24 দেখে ২৪টি ঠিকানা ভাবা। আসলে ২৫৬টি।'], ['Believing that a service on port 2222 is hidden.', 'সার্ভিসটি 2222 port-এ রাখলেই সেটি লুকানো থাকে, এমন ভাবা।']],
            task: ['Find the inside and the outside address of your own computer. Then list the ports that are open on it and the program behind each.', 'নিজের কম্পিউটারের ভেতরের আর বাইরের ঠিকানা বের করুন। তারপর কোন কোন port খোলা আর প্রতিটির পেছনে কোন প্রোগ্রাম, তালিকা করুন।'], link: 'thmnet',
            quiz: [
                { q: ['Which address is only for inside networks?', 'কোন ঠিকানাটি শুধু ভেতরের নেটওয়ার্কের জন্য?'], right: '192.168.1.20', wrong: ['8.8.8.8', '203.0.113.10'], why: ['192.168.x.x is a private range.', '192.168.x.x হলো ব্যক্তিগত নেটওয়ার্কের ঠিকানা।'] },
                { q: ['How many addresses are in 10.0.5.0/24?', '10.0.5.0/24-এ কয়টি ঠিকানা আছে?'], right: '256', wrong: ['24', '1,024'], why: ['The last 8 bits are free: 2 to the power of 8.', 'শেষ ৮টি bit ফাঁকা, তাই ২-এর ঘাত ৮।'] },
            ] },
        { id: 'handshake', title: ['The handshake, and three kinds of answers', 'তিন ধাপের পরিচয়, আর তিন রকম উত্তর'], min: 20,
            idea: [
                ['A TCP connection starts with three short messages: SYN ("may I?"), SYN-ACK ("yes"), ACK ("good"). A scanner sends the first and watches the reply. SYN-ACK means open. RST means closed: the machine is there, but no program listens. Silence usually means that a firewall threw the message away.', 'TCP সংযোগ শুরু হয় ছোট তিনটি বার্তায়: SYN (“আসতে পারি?”), SYN-ACK (“আসুন”), ACK (“ধন্যবাদ”)। Scanner প্রথমটি পাঠিয়ে উত্তর দেখে। SYN-ACK এলে port খোলা। RST এলে বন্ধ, মানে মেশিনটি আছে কিন্তু ওই port-এ কোনো প্রোগ্রাম নেই। আর কোনো উত্তর না এলে সাধারণত বুঝবেন firewall বার্তাটি ফেলে দিয়েছে।'],
                ['UDP has no handshake. No answer can mean "open but quiet" or "blocked", so UDP scans are slow and uncertain. This is worth knowing when you write a report: say "filtered" or "no answer", not "closed", when you did not get a clear no.', 'UDP-তে এমন পরিচয়ের ধাপ নেই। উত্তর না এলে সেটি “খোলা কিন্তু চুপ”, আবার “আটকানো”, দুটিই হতে পারে। তাই UDP scan ধীর, আর নিশ্চিত হওয়াও কঠিন। রিপোর্টে এটি মনে রাখুন: পরিষ্কার “না” না পেলে “closed” নয়, লিখুন “filtered” বা “উত্তর আসেনি”।'],
            ],
            example: { code: `port 443   SYN ->   <- SYN-ACK      open
port 8080  SYN ->   <- RST          closed
port 3306  SYN ->   ... nothing     filtered

For the defender: many SYN from one address to many
ports within a minute is a port scan in the log.`,
                note: ['The scanner and the defender look at the same three answers, from two sides.', 'যিনি scan করেন আর যিনি পাহারা দেন, দুজনেই একই তিনটি উত্তর দেখেন, শুধু দুই দিক থেকে।'] },
            mistakes: [['Writing "closed" when nothing came back.', 'কোনো উত্তর না পেয়েও “closed” লিখে দেওয়া।'], ['Thinking a scan is invisible. It is clear in every firewall log.', 'Scan কেউ টের পায় না, এমন ভাবা। Firewall-এর লগে এটি পরিষ্কার দেখা যায়।']],
            task: ['Open Wireshark on your own computer and load a web page. Find the three messages of the handshake and take a picture with your notes.', 'নিজের কম্পিউটারে Wireshark খুলে একটি ওয়েব পেজ আনুন। পরিচয়ের তিনটি বার্তা খুঁজে বের করুন, আর নোটসহ একটি ছবি রাখুন।'], link: 'thmnet',
            quiz: [
                { q: ['A SYN is answered with RST. What does it mean?', 'SYN পাঠিয়ে উত্তরে RST এল। এর মানে কী?'], right: ['The port is closed', 'Port-টি বন্ধ'], wrong: [['The port is open', 'Port-টি খোলা'], ['The machine does not exist', 'মেশিনটিই নেই']], why: ['The machine answered, but no program listens there.', 'মেশিন উত্তর দিয়েছে, কিন্তু সেখানে কোনো প্রোগ্রাম নেই।'] },
                { q: ['In which order does the handshake go?', 'পরিচয়ের তিন ধাপের ক্রম কোনটি?'], right: 'SYN, SYN-ACK, ACK', wrong: ['ACK, SYN, SYN-ACK', 'SYN, ACK, RST'], why: ['Ask, agree, confirm.', 'আগে জিজ্ঞাসা, তারপর সম্মতি, শেষে নিশ্চিত করা।'] },
            ] },
        { id: 'nmap-enum', title: ['Nmap: find the door, then ask who is behind it', 'Nmap: দরজা খুঁজুন, তারপর জানুন ভেতরে কে'], min: 30,
            idea: [
                ['Nmap is the best-known scanner. Work from wide to narrow: which machines are alive, which ports are open, what runs behind them. The last part is enumeration, and it takes the most time. A program name with its version is worth more than a hundred open ports without names.', 'সবচেয়ে পরিচিত scanner হলো Nmap। কাজ করুন বড় থেকে ছোটতে: আগে কোন মেশিনগুলো চালু, তারপর কোন port খোলা, শেষে তার পেছনে কী চলছে। শেষ অংশটিকে বলে enumeration, আর সময়ও এতেই সবচেয়ে বেশি লাগে। নাম ছাড়া একশো খোলা port-এর চেয়ে ভার্সনসহ একটি প্রোগ্রামের নামের দাম বেশি।'],
                ['Save every result in a file and write the time. Be gentle with old devices such as printers and machines in hospitals or factories, which can stop when they are scanned. Ask the owner about them first. And scan only what is in the scope.', 'প্রতিটি ফল সময়সহ একটি ফাইলে রাখুন। প্রিন্টারের মতো পুরোনো যন্ত্র, বা হাসপাতাল ও কারখানার মেশিনের বেলায় সাবধান থাকুন, scan করলেই এগুলো থেমে যেতে পারে। আগে মালিককে জিজ্ঞেস করে নিন। আর scan করুন শুধু scope-এর ভেতরে।'],
            ],
            example: { code: `Practice network only:
nmap -sn 10.0.5.0/24                  who is alive?
nmap -p- 10.0.5.12                    all TCP ports of one machine
nmap -sV -sC -p 22,80,445 10.0.5.12 -oN shop.txt

22/tcp   open  ssh     OpenSSH 9.6
80/tcp   open  http    nginx 1.24
445/tcp  open  smb     Samba 4.19     a file share: who may open it?`,
                note: ['-sV asks for versions, -sC runs safe standard scripts, -oN saves the text.', '-sV ভার্সন জানতে চায়, -sC সাধারণ কিছু স্ক্রিপ্ট চালায়, আর -oN ফলটি ফাইলে রাখে।'] },
            mistakes: [['Scanning only the 1,000 usual ports and missing the program on 47808.', 'শুধু চেনা ১,০০০টি port দেখা, আর 47808-এ চলা প্রোগ্রামটি চোখ এড়িয়ে যাওয়া।'], ['Collecting results in the terminal and closing it.', 'ফলগুলো শুধু terminal-এ দেখে সেটি বন্ধ করে দেওয়া।']],
            task: ['Do the Nmap room. Then scan your own virtual machine and write one question for every open port.', 'Nmap room-টি করুন। তারপর নিজের virtual machine scan করুন, আর প্রতিটি খোলা port-এর জন্য একটি করে প্রশ্ন লিখুন।'], link: 'thmnmap',
            quiz: [
                { q: ['What does -sV do?', '-sV কী করে?'], right: ['Asks which program and version answers', 'কোন প্রোগ্রাম আর কোন ভার্সন উত্তর দিচ্ছে তা জানে'], wrong: [['Hides the scan', 'Scan লুকিয়ে রাখে'], ['Scans only one port', 'শুধু একটি port দেখে']], why: ['The version tells you where to read further.', 'ভার্সন জানলে বোঝা যায় এরপর কী নিয়ে পড়তে হবে।'] },
                { q: ['There is an old machine in a hospital network. What do you do?', 'হাসপাতালের নেটওয়ার্কে পুরোনো একটি যন্ত্র আছে। কী করবেন?'], right: ['Ask the owner before scanning it', 'Scan করার আগে মালিককে জিজ্ঞেস করব'], wrong: [['Scan it at full speed', 'সর্বোচ্চ গতিতে scan করব'], ['Turn it off', 'সেটি বন্ধ করে দেব']], why: ['Some devices stop working when they are scanned.', 'কোনো কোনো যন্ত্র scan করলেই থেমে যায়।'] },
            ] },
        { id: 'plain-text', title: ['When the network can read along', 'নেটওয়ার্ক যখন আপনার কথা পড়তে পারে'], min: 20,
            idea: [
                ['Telnet, FTP and HTTP send words as they are. Everyone on the way can read them: the wifi in the café, the network of the office, a machine in between. A password in such a connection must be seen as known to others.', 'Telnet, FTP আর HTTP কথাগুলো যেমন আছে তেমনই পাঠায়। তাই পথের মাঝে থাকা যে কেউ সেগুলো পড়তে পারেন: ক্যাফের wifi, অফিসের নেটওয়ার্ক, মাঝখানের একটি মেশিন। এমন সংযোগে পাসওয়ার্ড পাঠালে ধরে নিন অন্যরাও সেটি জেনে গেছেন।'],
                ['The repair is almost always a swap: SSH for Telnet, SFTP for FTP, HTTPS for HTTP. Encryption does two more things: it notices changes on the way, and with a certificate it shows that you reached the right machine. So take the warning of the browser seriously.', 'সমাধান প্রায় সব সময়ই বদলে নেওয়া: Telnet-এর জায়গায় SSH, FTP-র জায়গায় SFTP, HTTP-র জায়গায় HTTPS। Encryption আরও দুটি কাজ করে: পথে কিছু বদলালে ধরা পড়ে, আর certificate দিয়ে বোঝা যায় ঠিক মেশিনেই পৌঁছেছেন। তাই ব্রাউজারের সতর্কবার্তা হালকাভাবে নেবেন না।'],
            ],
            example: { code: `Seen in Wireshark, own practice network

FTP                          SFTP (over SSH)
220 Welcome                  SSH-2.0-OpenSSH_9.6
USER mina                    encrypted packet, 48 bytes
PASS rosogolla12             encrypted packet, 64 bytes`,
                note: ['On the right you still see who talks to whom, when and how much. Only the content is hidden.', 'ডান পাশেও দেখা যায় কে কার সঙ্গে, কখন আর কতটুকু কথা বলছে। লুকানো থাকে শুধু ভেতরের কথা।'] },
            mistakes: [['Recording the traffic of other people in a public network.', 'সবার জন্য খোলা নেটওয়ার্কে অন্যের কথাবার্তা রেকর্ড করা।'], ['Using the old FTP "only inside", where a visitor laptop is also connected.', '“শুধু ভেতরেই তো” বলে পুরোনো FTP চালানো, অথচ অতিথির ল্যাপটপও একই নেটওয়ার্কে যুক্ত।']],
            task: ['Between two virtual machines of your own, send a file by FTP and then by SFTP. Record both in Wireshark and compare what you can read.', 'নিজের দুটি virtual machine-এর মধ্যে একটি ফাইল একবার FTP, আরেকবার SFTP দিয়ে পাঠান। Wireshark-এ দুটিই রেকর্ড করুন, আর কোনটিতে কী পড়া যায় মিলিয়ে দেখুন।'], link: 'thmserv',
            quiz: [
                { q: ['What replaces FTP?', 'FTP-র বদলে কী ব্যবহার করবেন?'], right: 'SFTP', wrong: ['Telnet', 'HTTP'], why: ['SFTP runs inside the encrypted SSH connection.', 'SFTP চলে SSH-এর encrypt করা সংযোগের ভেতর দিয়ে।'] },
                { q: ['With HTTPS, what can the café wifi still see?', 'HTTPS থাকলেও ক্যাফের wifi কী দেখতে পায়?'], right: ['Which site you talk to, and how much', 'কোন সাইটের সঙ্গে আর কতটুকু কথা হচ্ছে'], wrong: [['Your password', 'আপনার পাসওয়ার্ড'], ['The text of the page', 'পেজের লেখা']], why: ['The content is hidden, the addresses and sizes are not.', 'ভেতরের কথা লুকানো থাকে, কিন্তু ঠিকানা আর মাপ লুকানো থাকে না।'] },
            ] },
    ],
    'passwords-crypto': [
        { id: 'hash-vs-encrypt', title: ['Hash or encrypt: can you go back?', 'Hash নাকি encrypt: আগের লেখায় ফেরা যায়?'], min: 20,
            idea: [
                ['Encryption is a locked box: with the key you get the content back. A hash is a fingerprint: always the same length, and there is no way back. Change one letter and the hash is completely different. So a hash shows whether something is the same, without showing what it is.', 'Encryption হলো তালা দেওয়া বাক্স: key থাকলে ভেতরের জিনিস ফেরত পাওয়া যায়। Hash হলো আঙুলের ছাপ: সব সময় একই দৈর্ঘ্যের, আর এর থেকে আগের লেখায় ফেরার পথ নেই। একটি অক্ষর বদলালেই পুরো hash আলাদা হয়ে যায়। তাই লেখাটি কী তা না দেখিয়েই hash বলে দেয়, দুটি জিনিস এক কি না।'],
                ['Use encryption for what you must read again: files, messages, backups. Use a hash for what you only compare: passwords and downloads. Encoding, such as Base64, is neither. It only writes data in other letters, and everyone can undo it.', 'যা আবার পড়তে হবে, তা encrypt করুন: ফাইল, মেসেজ, ব্যাকআপ। যা শুধু মিলিয়ে দেখলেই চলে, তার hash রাখুন: পাসওয়ার্ড, ডাউনলোড করা ফাইল। Base64-এর মতো encoding এর কোনোটিই নয়। সেটি শুধু একই তথ্য অন্য অক্ষরে লেখে, আর যে কেউ তা ফিরিয়ে আনতে পারেন।'],
            ],
            example: { code: `$ printf 'cha'  | sha256sum      64 letters and digits
$ printf 'chai' | sha256sum      64 others, nothing alike

$ sha256sum download.iso         compare with the value on the
                                 official page

$ echo cGFzczEyMw== | base64 -d
pass123                          this was never a secret`,
                note: ['If the value of a download differs, the file is damaged or was changed. Do not open it.', 'ডাউনলোড করা ফাইলের মান না মিললে ফাইলটি নষ্ট, অথবা কেউ বদলেছে। সেটি খুলবেন না।'] },
            mistakes: [['Saying "we encrypt the passwords" and being proud of it. They should be hashed.', '“আমরা পাসওয়ার্ড encrypt করি” বলে গর্ব করা। আসলে hash করা উচিত।'], ['Thinking Base64 hides something.', 'Base64 করলে কিছু লুকানো হয়, এমন ভাবা।']],
            task: ['Hash a text file, change one comma, hash it again. Then check the SHA-256 value of a real download against the official page.', 'একটি লেখার ফাইলের hash বের করুন, একটি কমা বদলে আবার বের করুন। তারপর সত্যিকারের একটি ডাউনলোডের SHA-256 মান অফিসিয়াল পেজের সঙ্গে মেলান।'], link: 'thmcrypto',
            quiz: [
                { q: ['How should a website store passwords?', 'একটি ওয়েবসাইট পাসওয়ার্ড কীভাবে রাখবে?'], right: ['As a slow hash', 'ধীর একটি hash হিসেবে'], wrong: [['Encrypted, key beside it', 'Encrypt করে, পাশেই key রেখে'], ['In Base64', 'Base64-এ']], why: ['Nobody, not even the site, needs to read them again.', 'পাসওয়ার্ড আবার পড়ার দরকার কারোরই নেই, সাইটেরও না।'] },
                { q: ['Can you get the text back from a SHA-256 hash?', 'SHA-256 hash থেকে কি আগের লেখাটি ফিরে পাওয়া যায়?'], right: ['No, only guess and compare', 'না, শুধু আন্দাজ করে মেলানো যায়'], wrong: [['Yes, with the key', 'হ্যাঁ, key থাকলে'], ['Yes, with Base64', 'হ্যাঁ, Base64 দিয়ে']], why: ['A hash has no key and no way back.', 'Hash-এর কোনো key নেই, ফেরার পথও নেই।'] },
            ] },
        { id: 'salt-slow', title: ['Salt, and slow on purpose', 'Salt, আর ইচ্ছা করে ধীর করা'], min: 25,
            idea: [
                ['Someone steals the table of hashes. Now they guess: hash a word, compare, next word. Without salt, equal passwords have equal hashes, and one guess is checked against everybody at once. A salt is a random value for each account, so every account must be attacked separately.', 'কেউ hash-এর পুরো টেবিলটি চুরি করলেন। এবার তিনি আন্দাজ শুরু করেন: একটি শব্দের hash বের করে মেলানো, তারপর পরের শব্দ। Salt না থাকলে একই পাসওয়ার্ডের hash-ও একই হয়, আর একটি আন্দাজ একসঙ্গে সবার সঙ্গে মিলিয়ে দেখা যায়। Salt হলো প্রতিটি অ্যাকাউন্টের আলাদা এলোমেলো মান, তাই প্রতিটিকে আলাদা করে আক্রমণ করতে হয়।'],
                ['Then there is speed. Graphics cards try billions of SHA-256 values in a second. Argon2id and bcrypt are slow on purpose: a quarter of a second does not bother a person who logs in, but it makes a million guesses take days on the same machine. For new systems, OWASP recommends Argon2id.', 'এরপর গতির কথা। Graphics card সেকেন্ডে শত শত কোটি SHA-256 চেষ্টা করতে পারে। Argon2id আর bcrypt ইচ্ছা করেই ধীর। লগইনের সময় সিকি সেকেন্ড দেরি হলে মানুষের কিছু যায় আসে না, কিন্তু একই মেশিনে দশ লাখ আন্দাজ করতে কয়েক দিন লেগে যায়। নতুন সিস্টেমের জন্য OWASP Argon2id ব্যবহার করতে বলে।'],
            ],
            example: { code: `Made-up speeds, one million guesses for one account
fast hash   1,000,000,000 a second     0.001 seconds
slow hash   4 a second                 250,000 seconds = about 2.9 days

1,000 accounts without salt     the same work once
1,000 accounts with salt        1,000 times the work`,
                note: ['Both together matter: the salt multiplies the work, the slow hash makes each step expensive.', 'দুটি একসঙ্গে লাগে: salt কাজ বাড়ায় বহু গুণ, আর ধীর hash প্রতিটি ধাপকে দামি করে।'] },
            mistakes: [['Using one salt for the whole site.', 'পুরো সাইটের জন্য একটিই salt ব্যবহার করা।'], ['Writing your own hash method. Use a known library.', 'নিজে hash-এর পদ্ধতি বানানো। পরিচিত লাইব্রেরি ব্যবহার করুন।']],
            task: ['With a library, hash the same password twice with Argon2id. Measure the time and explain why the two results differ.', 'একটি লাইব্রেরি দিয়ে একই পাসওয়ার্ড দুবার Argon2id-তে hash করুন। কত সময় লাগে মাপুন, আর দুটি ফল আলাদা কেন তা বুঝিয়ে লিখুন।'], link: 'owasppw',
            quiz: [
                { q: ['What does a salt do?', 'Salt কী কাজ করে?'], right: ['Equal passwords get different hashes', 'একই পাসওয়ার্ডের hash-ও আলাদা হয়'], wrong: [['It makes the password longer to type', 'পাসওয়ার্ড টাইপ করতে বেশি সময় লাগায়'], ['It encrypts the table', 'টেবিলটি encrypt করে']], why: ['So one guess can be checked against only one account.', 'তাই একটি আন্দাজ শুধু একটি অ্যাকাউন্টের সঙ্গেই মেলানো যায়।'] },
                { q: ['Why is a slow hash good for passwords?', 'পাসওয়ার্ডের জন্য ধীর hash ভালো কেন?'], right: ['Each guess of an attacker costs much time', 'আক্রমণকারীর প্রতিটি আন্দাজে অনেক সময় লাগে'], wrong: [['Users like to wait', 'মানুষ অপেক্ষা করতে ভালোবাসেন'], ['It saves electricity', 'বিদ্যুৎ বাঁচে']], why: ['A user logs in once, an attacker guesses millions of times.', 'মানুষ লগইন করেন একবার, আক্রমণকারী আন্দাজ করে লাখ লাখ বার।'] },
            ] },
        { id: 'good-passwords', title: ['What makes a password strong today', 'এখনকার দিনে কেমন পাসওয়ার্ড শক্ত'], min: 20,
            idea: [
                ['Length beats strange signs. P@ssw0rd! looks complicated and is in every list of attackers. Four unusual words are longer and easier to remember. The new NIST guideline (SP 800-63B-4) asks for at least 15 characters if the password is the only step, or 8 together with a second step.', 'অদ্ভুত চিহ্নের চেয়ে দৈর্ঘ্যের দাম বেশি। P@ssw0rd! দেখতে জটিল, কিন্তু আক্রমণকারীদের সব তালিকাতেই আছে। আলাদা চারটি শব্দ পাশাপাশি রাখলে লম্বাও হয়, মনেও থাকে। NIST-এর নতুন নির্দেশনায় (SP 800-63B-4) শুধু পাসওয়ার্ড থাকলে অন্তত ১৫ অক্ষর চাওয়া হয়, আর সঙ্গে দ্বিতীয় ধাপ থাকলে ৮।'],
                ['It also says what to stop: no rules such as "one big letter and one sign", and no forced change every 90 days. Both make people choose worse passwords. Instead, compare with a list of stolen passwords. And never use one twice: a password manager remembers them for you.', 'কী বন্ধ করতে হবে তা-ও সেখানে আছে: “একটি বড় হাতের অক্ষর আর একটি চিহ্ন” জাতীয় নিয়ম নয়, প্রতি ৯০ দিনে জোর করে বদলানোও নয়। দুটিতেই মানুষ আরও দুর্বল পাসওয়ার্ড বেছে নেন। তার বদলে চুরি হওয়া পাসওয়ার্ডের তালিকার সঙ্গে মেলান। আর এক পাসওয়ার্ড কখনো দুই জায়গায় নয়, password manager আপনার হয়ে মনে রাখবে।'],
            ],
            example: { code: `Random letters a-z only
 8 letters     26^8  = about 209 billion
12 letters     26^12 = about 95 million billion

Four random words from a list of 7,776
7,776^4 = about 3.7 million billion, and you can remember it`,
                note: ['This counts only if the words are chosen by chance, not from your favourite song.', 'হিসাবটি খাটে শুধু শব্দগুলো এলোমেলোভাবে বেছে নিলে, প্রিয় গান থেকে নিলে নয়।'] },
            mistakes: [['Changing Summer2026! to Summer2027! and feeling safe.', 'Summer2026! বদলে Summer2027! করেই নিশ্চিন্ত হওয়া।'], ['Using the same password for mail and for a small forum. The forum loses it, and the mail is open.', 'ইমেইলে আর ছোট একটি ফোরামে একই পাসওয়ার্ড দেওয়া। ফোরাম থেকে চুরি গেলে ইমেইলও খুলে যায়।']],
            task: ['Write a password rule for your college in five lines that follows the new guideline. Explain each line in one sentence.', 'নতুন নির্দেশনা মেনে আপনার কলেজের জন্য পাঁচ লাইনের একটি পাসওয়ার্ডের নিয়ম লিখুন। প্রতিটি লাইনের কারণ এক বাক্যে বুঝিয়ে দিন।'], link: 'thmhash',
            quiz: [
                { q: ['Which password is strongest?', 'কোন পাসওয়ার্ডটি সবচেয়ে শক্ত?'], right: ['Four words chosen by chance', 'এলোমেলোভাবে বেছে নেওয়া চারটি শব্দ'], wrong: [['P@ssw0rd!', 'P@ssw0rd!'], ['Your birthday twice', 'দুবার লেখা জন্মতারিখ']], why: ['It is long and in no list.', 'এটি লম্বা, আর কোনো তালিকায় নেই।'] },
                { q: ['What does the new guideline say about a forced change every 90 days?', 'প্রতি ৯০ দিনে জোর করে বদলানো নিয়ে নতুন নির্দেশনা কী বলে?'], right: ['Do not ask for it without a reason', 'কারণ ছাড়া এটি চাইবেন না'], wrong: [['Make it 30 days', '৩০ দিন করুন'], ['Only for students', 'শুধু শিক্ষার্থীদের জন্য করুন']], why: ['People then only add a number at the end.', 'তখন মানুষ শেষে শুধু একটি সংখ্যা বাড়িয়ে দেন।'] },
            ] },
        { id: 'keys-https', title: ['Two keys, and how HTTPS uses them', 'দুটি key, আর HTTPS এগুলো কীভাবে ব্যবহার করে'], min: 25,
            idea: [
                ['With one shared key you have a problem: how do you send the key itself? Public-key methods solve it with a pair. Everyone may know the public key. Only you hold the private one. What is locked with the public key opens only with the private one, and what you sign with the private key everyone can check.', 'একটিমাত্র key দুজনে ভাগ করলে একটি সমস্যা থাকে: key-টাই বা পাঠাবেন কীভাবে? এর সমাধান হলো এক জোড়া key। Public key সবাই জানতে পারেন। Private key থাকে শুধু আপনার কাছে। Public key দিয়ে তালা দিলে শুধু private key দিয়েই খোলে, আর আপনি private key দিয়ে সই করলে সবাই তা মিলিয়ে দেখতে পারেন।'],
                ['HTTPS mixes both. First the server shows a certificate: a trusted office signed "this public key belongs to shop.example". Then both sides agree on a fresh secret key for this visit and use fast encryption with it. The lock in the browser says you talk to shop.example. It does not say the shop is honest.', 'HTTPS দুটিই মিলিয়ে ব্যবহার করে। আগে সার্ভার একটি certificate দেখায়, যেখানে বিশ্বস্ত একটি প্রতিষ্ঠান সই করে বলেছে “এই public key shop.example-এর”। তারপর দুই পক্ষ এই সংযোগের জন্য নতুন একটি গোপন key ঠিক করে নেয়, আর তা দিয়ে দ্রুত encrypt করে। ব্রাউজারের তালা চিহ্ন বলে আপনি shop.example-এর সঙ্গেই কথা বলছেন। দোকানটি সৎ কি না, তা বলে না।'],
            ],
            example: { code: `1  browser   hello, I want shop.example
2  server    here is my certificate, signed by a trusted office
3  browser   checks: name, date, signature
4  both      agree on a new secret key for this visit
5  both      talk with this key, fast and hidden

padmabank-secure.example can also have a lock.`,
                note: ['The last line is why you read the address, not only the lock.', 'শেষ লাইনটির জন্যই শুধু তালা নয়, ঠিকানাটিও পড়তে হয়।'] },
            mistakes: [['Clicking through a certificate warning because the page "worked yesterday".', '“গতকালও তো চলেছে” বলে certificate-এর সতর্কবার্তা পার হয়ে যাওয়া।'], ['Thinking the lock means the site is safe and honest.', 'তালা চিহ্ন দেখেই সাইটটি নিরাপদ আর সৎ ভাবা।']],
            task: ['Open the certificate of three sites. Write the name, who signed it and until when it is valid. Draw the five steps from memory.', 'তিনটি সাইটের certificate খুলুন। নাম, কে সই করেছে আর কত দিন চলবে, লিখুন। তারপর না দেখে পাঁচটি ধাপ এঁকে ফেলুন।'], link: 'hacker',
            quiz: [
                { q: ['Someone wants to send you a secret. What do they need?', 'কেউ আপনাকে গোপন কিছু পাঠাতে চান। তাঁর কী লাগবে?'], right: ['Your public key', 'আপনার public key'], wrong: [['Your private key', 'আপনার private key'], ['Your password', 'আপনার পাসওয়ার্ড']], why: ['Only your private key can open it then.', 'তাহলে শুধু আপনার private key দিয়েই সেটি খোলা যাবে।'] },
                { q: ['A site shows the lock. What do you know?', 'একটি সাইটে তালা চিহ্ন আছে। এতে কী বোঝা যায়?'], right: ['The connection is encrypted and the address is genuine', 'সংযোগটি encrypt করা, আর ঠিকানাটি আসল'], wrong: [['The owner is honest', 'মালিক সৎ মানুষ'], ['The site has no bugs', 'সাইটে কোনো বাগ নেই']], why: ['A trickster can also get a certificate for their own address.', 'প্রতারকও নিজের ঠিকানার জন্য certificate নিতে পারে।'] },
            ] },
    ],
    vulnerabilities: [
        { id: 'cve-cvss', title: ['CVE and CVSS: a name and a number', 'CVE আর CVSS: একটি নাম, একটি নম্বর'], min: 20,
            idea: [
                ['When a weakness becomes public, it gets a CVE number, so that everyone talks about the same thing. CVE-2021-44228, for example, is Log4Shell. The entry says which versions are affected and where the repair is. Read it before you read a blog about it.', 'একটি দুর্বলতা প্রকাশ হলে সেটি একটি CVE নম্বর পায়, যেন সবাই একই জিনিস নিয়ে কথা বলেন। যেমন CVE-2021-44228 হলো Log4Shell। কোন কোন ভার্সনে সমস্যা আর সমাধান কোথায়, সেখানে লেখা থাকে। ব্লগ পড়ার আগে মূল তথ্যটি পড়ুন।'],
                ['CVSS gives a score from 0 to 10: does it work over the network, is a login needed, what is lost? Seven or more is high, nine or more critical. But the score describes the weakness, not your company. It does not know if the program is on the internet or in a locked room.', 'CVSS দেয় ০ থেকে ১০-এর একটি নম্বর: নেটওয়ার্ক দিয়ে করা যায় কি না, লগইন লাগে কি না, কী হারায়। ৭ বা তার বেশি মানে গুরুতর, ৯ বা তার বেশি মানে সবচেয়ে গুরুতর। কিন্তু নম্বরটি দুর্বলতার কথা বলে, আপনার কোম্পানির নয়। প্রোগ্রামটি ইন্টারনেটে আছে, নাকি তালা দেওয়া ঘরে, তা সে জানে না।'],
            ],
            example: { code: `CVE-2021-44228   Log4Shell   score 10.0
Affected:   Log4j 2, from 2.0-beta9 to 2.14.1
Question 1  do we use Log4j at all?
Question 2  which version, in which program?
Question 3  can someone from outside reach it?
Question 4  is the repair already installed?`,
                note: ['Many teams failed at question 1 in 2021, because nobody had a list of what was installed.', '২০২১ সালে অনেক দল প্রথম প্রশ্নেই আটকে গিয়েছিল, কারণ কোথায় কী বসানো আছে তার তালিকা কারও কাছে ছিল না।'] },
            mistakes: [['Repairing strictly by score, from ten downwards.', 'শুধু নম্বর দেখে, দশ থেকে নিচের দিকে সারাতে থাকা।'], ['Having no list of the programs you use.', 'কোন কোন প্রোগ্রাম ব্যবহার করেন, তার কোনো তালিকা না রাখা।']],
            task: ['Look up one CVE of a program you use. Answer the four questions for your own computer.', 'আপনার ব্যবহার করা একটি প্রোগ্রামের কোনো একটি CVE খুঁজে বের করুন। নিজের কম্পিউটারের জন্য চারটি প্রশ্নের উত্তর দিন।'], link: 'kev',
            quiz: [
                { q: ['What does a CVSS score not know?', 'CVSS নম্বর কোনটি জানে না?'], right: ['If your system can be reached from outside', 'বাইরে থেকে আপনার সিস্টেমে পৌঁছানো যায় কি না'], wrong: [['If a login is needed', 'লগইন লাগে কি না'], ['If it works over the network', 'নেটওয়ার্ক দিয়ে করা যায় কি না']], why: ['It describes the weakness, not your network.', 'এটি দুর্বলতার কথা বলে, আপনার নেটওয়ার্কের কথা নয়।'] },
                { q: ['What is a CVE?', 'CVE কী?'], right: ['A public number for one known weakness', 'একটি জানা দুর্বলতার সবার জানা নম্বর'], wrong: [['A virus', 'একটি ভাইরাস'], ['A repair program', 'সারানোর প্রোগ্রাম']], why: ['It lets everyone talk about the same thing.', 'এর জন্যই সবাই একই জিনিস নিয়ে কথা বলতে পারেন।'] },
            ] },
        { id: 'prioritise', title: ['What do you repair on Monday?', 'সোমবারে আগে কোনটি সারাবেন?'], min: 25,
            idea: [
                ['A scan of a small company can show 800 findings. Nobody repairs 800 things. Ask three questions. Is it already used by criminals? The KEV catalogue of CISA lists such cases. Can it be reached from outside? What stands behind it: a test page or the salaries?', 'ছোট একটি কোম্পানি scan করলেও ৮০০টি সমস্যা দেখাতে পারে। ৮০০টি জিনিস কেউ সারান না। তিনটি প্রশ্ন করুন। অপরাধীরা কি এটি এখনই ব্যবহার করছে? CISA-র KEV তালিকায় এমনগুলো থাকে। বাইরে থেকে কি পৌঁছানো যায়? আর এর পেছনে কী আছে: একটি পরীক্ষার পেজ, নাকি সবার বেতনের হিসাব?'],
                ['So a 7.5 on the public website that is being used right now comes before a 9.8 on a machine without a network. If there is no repair yet, lower the risk another way: close the port, turn the function off, watch it closely. Write down what you left open, and until when.', 'তাই সবার জন্য খোলা ওয়েবসাইটের একটি 7.5, যা এখনই ব্যবহার হচ্ছে, সেটি আসবে নেটওয়ার্ক ছাড়া মেশিনের 9.8-এর আগে। সমাধান এখনো না এলে ঝুঁকি অন্যভাবে কমান: port বন্ধ করুন, ফিচারটি বন্ধ রাখুন, কাছ থেকে নজর রাখুন। কোনটি খোলা রেখে দিলেন, আর কত দিন, লিখে রাখুন।'],
            ],
            example: { code: `Finding              Score  Used now?  From outside?  Behind it    Order
VPN device            8.6    yes        yes            everything   1
Website plugin        7.5    yes        yes            customers    2
Database              9.8    no         no             salaries     3
Printer               9.1    no         no             paper        4`,
                note: ['Sorted by score alone, the database would be first and the VPN third.', 'শুধু নম্বর দেখে সাজালে ডেটাবেস থাকত প্রথমে, আর VPN তৃতীয়।'] },
            mistakes: [['Sending the owner a list of 800 lines without an order.', 'কোনটি আগে তা না বলে মালিককে ৮০০ লাইনের একটি তালিকা পাঠানো।'], ['"We will do it later", without a date and a name.', 'তারিখ আর দায়িত্বে কে, কিছুই না লিখে “পরে করব” বলা।']],
            task: ['Take ten entries from the KEV catalogue. Which three would hurt your college most? Give a reason for each.', 'KEV তালিকা থেকে দশটি দুর্বলতা নিন। কোন তিনটিতে আপনার কলেজের সবচেয়ে বেশি ক্ষতি হতো? প্রতিটির কারণ লিখুন।'], link: 'kev',
            quiz: [
                { q: ['7.5, public and in use now, or 9.8 on a machine without a network. Which first?', '7.5, বাইরে থেকে খোলা আর এখনই ব্যবহার হচ্ছে, নাকি 9.8, কিন্তু মেশিনে নেটওয়ার্ক নেই। আগে কোনটি?'], right: ['The 7.5', '7.5-এরটি'], wrong: [['The 9.8', '9.8-এরটি'], ['Neither', 'কোনোটিই না']], why: ['It can be attacked today by anyone.', 'এটিতে আজই যে কেউ আক্রমণ করতে পারে।'] },
                { q: ['There is no repair yet for a hole. What can you do?', 'একটি ফাঁকের সমাধান এখনো আসেনি। কী করতে পারেন?'], right: ['Close the port or turn the function off', 'Port বা ফিচারটি বন্ধ রাখতে পারি'], wrong: [['Nothing at all', 'কিছুই করার নেই'], ['Hide the finding', 'সমস্যাটি চেপে যেতে পারি']], why: ['Less reach means less risk.', 'পৌঁছানো কঠিন হলে ঝুঁকিও কমে।'] },
            ] },
        { id: 'false-positives', title: ['A scanner guesses, a person checks', 'Scanner আন্দাজ করে, মানুষ যাচাই করেন'], min: 20,
            idea: [
                ['A scanner often reads only a version number and says "vulnerable". But many Linux systems put the repair into the old version and leave the number as it is. That is backporting. The scanner cries, and there is no fire: a false positive.', 'Scanner অনেক সময় শুধু ভার্সন নম্বর দেখেই বলে দেয় “দুর্বল”। কিন্তু অনেক Linux সিস্টেম পুরোনো ভার্সনের ভেতরেই সমাধানটি বসিয়ে দেয়, নম্বর একই রাখে। একে বলে backporting। তখন scanner চেঁচায়, অথচ আগুন নেই। এটিই false positive।'],
                ['Check by hand, in the least harmful way: look at the package on the machine, read the settings, compare with the page of the maker. The opposite also happens. A scanner knows only old problems, so "0 findings" means "none of the known ones were seen", not "safe".', 'নিজে যাচাই করুন, যেভাবে সবচেয়ে কম ক্ষতির ভয়: মেশিনের package দেখুন, সেটিংস পড়ুন, নির্মাতার পেজের সঙ্গে মেলান। উল্টোটাও হয়। Scanner চেনে শুধু জানা সমস্যা, তাই “০টি সমস্যা” মানে “জানাগুলোর কোনোটি চোখে পড়েনি”, “নিরাপদ” নয়।'],
            ],
            example: { code: `Scanner:   OpenSSH 8.9p1 is vulnerable to CVE-2024-6387

$ dpkg -l openssh-server
openssh-server  1:8.9p1-3ubuntu0.10

Ubuntu page for this CVE:  repaired in 1:8.9p1-3ubuntu0.10
Result:    false positive, checked on 12 March`,
                note: ['The first part of the number is the same. The part after the line shows the repair.', 'নম্বরের প্রথম অংশ একই আছে। সমাধানটি বোঝা যায় দাগের পরের অংশ দেখে।'] },
            mistakes: [['Copying the scanner output into the report without checking.', 'যাচাই না করেই scanner-এর লেখা রিপোর্টে বসিয়ে দেওয়া।'], ['Trying an attack on a live server to check, when reading the version is enough.', 'ভার্সন দেখলেই চলে, তবু চালু সার্ভারে আক্রমণ করে যাচাই করা।']],
            task: ['Scan your own virtual machine. Take three findings and prove for each if it is real, with the command you used.', 'নিজের virtual machine scan করুন। তিনটি সমস্যা নিয়ে প্রমাণ করুন প্রতিটি সত্যি কি না, কোন কমান্ডে জানলেন তা-সহ।'], link: 'thmvuln',
            quiz: [
                { q: ['The scan shows 0 findings. What do you write?', 'Scan-এ ০টি সমস্যা দেখা গেল। কী লিখবেন?'], right: ['No known problems were seen, with the limits of the scan', 'জানা কোনো সমস্যা চোখে পড়েনি, আর scan-এর সীমা কী ছিল'], wrong: [['The system is safe', 'সিস্টেমটি নিরাপদ'], ['Nothing at all', 'কিছুই লিখব না']], why: ['A scanner finds only what it knows.', 'Scanner যা চেনে, শুধু তা-ই খুঁজে পায়।'] },
                { q: ['The version looks old, but the maker put the repair into it. What is the finding?', 'ভার্সন পুরোনো দেখায়, কিন্তু নির্মাতা তাতে সমাধান বসিয়ে দিয়েছেন। সমস্যাটি তাহলে কী?'], right: ['A false positive', 'False positive'], wrong: [['A false negative', 'False negative'], ['A new CVE', 'নতুন একটি CVE']], why: ['The alarm was wrong: there is no hole.', 'সতর্কতাটি ভুল ছিল, আসলে কোনো ফাঁক নেই।'] },
            ] },
    ],
    foothold: [
        { id: 'exploit-payload', title: ['Exploit and payload, explained calmly', 'Exploit আর payload, সহজ করে'], min: 20,
            idea: [
                ['An exploit uses a weakness to make a program do something it should not. The payload is what runs then. Think of a badly closed window and what you do once inside. A tester uses the smallest payload that proves the point, such as printing the user name.', 'Exploit একটি দুর্বলতা কাজে লাগিয়ে প্রোগ্রামকে দিয়ে এমন কিছু করায়, যা তার করার কথা নয়। এরপর যা চলে, সেটি payload। ভাবুন, ঠিকমতো বন্ধ না হওয়া একটি জানালা, আর ভেতরে ঢুকে আপনি কী করলেন। টেস্টার ব্যবহার করেন সবচেয়ে ছোট payload, যেমন শুধু ব্যবহারকারীর নামটি দেখানো।'],
                ['Never run code from the internet that you have not read. Some of it is broken, some of it attacks the person who runs it. In a test you first ask: can this stop the server? If yes, you agree on a time with the owner, or you prove the weakness without the exploit.', 'ইন্টারনেট থেকে পাওয়া কোড না পড়ে কখনো চালাবেন না। কিছু কোড ভাঙা, আবার কিছু কোড যে চালায় তাকেই আক্রমণ করে। পরীক্ষার সময় আগে ভাবুন, এতে কি সার্ভার থেমে যেতে পারে? পারলে মালিকের সঙ্গে সময় ঠিক করে নিন, অথবা exploit ছাড়াই দুর্বলতাটি প্রমাণ করুন।'],
            ],
            example: { code: `Practice machine only

Proof with little risk        What it shows
print the user name           code runs, and as whom
print the machine name        it is the right machine
write one empty file in /tmp  writing is possible (delete it later)

Not needed: opening real files, adding users, turning protection off`,
                note: ['Three lines of output are enough for the report. More only adds danger.', 'রিপোর্টের জন্য তিন লাইনের ফলই যথেষ্ট। এর বেশি করলে শুধু বিপদ বাড়ে।'] },
            mistakes: [['Running a downloaded script as root on your own laptop.', 'ডাউনলোড করা স্ক্রিপ্ট নিজের ল্যাপটপে root হিসেবে চালানো।'], ['Trying many exploits in the hope that one works.', 'কোনো একটি কাজ করবে, এই আশায় একের পর এক exploit চালানো।']],
            task: ['Do the Vulnversity room. For each step write: which weakness, which proof, and how the owner should repair it.', 'Vulnversity room-টি করুন। প্রতিটি ধাপের জন্য লিখুন: কোন দুর্বলতা, কী প্রমাণ, আর মালিকের কীভাবে সারানো উচিত।'], link: 'thmvuln',
            quiz: [
                { q: ['What is the payload?', 'Payload কোনটি?'], right: ['What runs after the weakness was used', 'দুর্বলতা কাজে লাগানোর পরে যা চলে'], wrong: [['The weakness itself', 'দুর্বলতাটি নিজে'], ['The report', 'রিপোর্ট']], why: ['The exploit opens, the payload acts.', 'Exploit দরজা খোলে, payload কাজটি করে।'] },
                { q: ['You find an exploit on a forum. What comes first?', 'একটি ফোরামে একটি exploit পেলেন। সবার আগে কী করবেন?'], right: ['Read the code completely', 'পুরো কোডটি পড়ব'], wrong: [['Run it as root', 'root হিসেবে চালাব'], ['Send it to the client', 'গ্রাহককে পাঠাব']], why: ['It may attack you.', 'সেটি হয়তো আপনাকেই আক্রমণ করবে।'] },
            ] },
        { id: 'privilege-paths', title: ['How a small user becomes root, and how to stop it', 'ছোট ব্যবহারকারী কীভাবে root হয়, আর কীভাবে থামাবেন'], min: 25,
            idea: [
                ['After a break-in, the intruder is usually a small user. The next goal is more rights. The way there is rarely magic: a sudo rule that is too generous, a program with the SUID bit that should not have it, a password in a settings file, an old kernel.', 'ঢুকে পড়ার পরে অনুপ্রবেশকারী সাধারণত ছোট একজন ব্যবহারকারী। এরপর তার লক্ষ্য আরও ক্ষমতা। পথটি প্রায় কখনোই জাদু নয়: বেশি উদার একটি sudo নিয়ম, SUID bit আছে কিন্তু থাকার কথা নয় এমন প্রোগ্রাম, সেটিংসের ফাইলে লেখা পাসওয়ার্ড, বা পুরোনো kernel।'],
                ['The defender can look for the same things first, and has more time. Go through the list every month, and remove what nobody can explain. A passwords file that only the right program may read, and different passwords for each machine, stop most of these paths.', 'যিনি রক্ষা করেন, তিনি একই জিনিসগুলো আগেই খুঁজে দেখতে পারেন, তাঁর হাতে সময়ও বেশি। প্রতি মাসে তালিকাটি দেখুন, আর যার কারণ কেউ বলতে পারেন না তা সরিয়ে দিন। পাসওয়ার্ডের ফাইল শুধু ঠিক প্রোগ্রামটিই পড়তে পারবে, আর প্রতিটি মেশিনে আলাদা পাসওয়ার্ড থাকবে, এতেই বেশির ভাগ পথ বন্ধ হয়ে যায়।'],
            ],
            example: { code: `Check your own server               Repair
sudo -l for each user               only the commands needed
find / -perm -4000 -type f          remove SUID where nobody needs it
grep -ri "password" /etc /srv       move it out, change it, chmod 640
uname -r                            update and restart
same password on two machines?      make them different`,
                note: ['SUID means: the program runs with the rights of its owner, whoever starts it.', 'SUID মানে, যে-ই চালান না কেন, প্রোগ্রামটি চলে তার মালিকের ক্ষমতা নিয়ে।'] },
            mistakes: [['Thinking a break-in into a small account does not matter.', 'ছোট একটি অ্যাকাউন্টে কেউ ঢুকলে কিছু যায় আসে না, এমন ভাবা।'], ['Removing SUID from system programs without knowing what they do. Test it first.', 'কী কাজ করে তা না জেনেই সিস্টেমের প্রোগ্রাম থেকে SUID তুলে দেওয়া। আগে পরীক্ষা করুন।']],
            task: ['Run the five checks on your own virtual machine. Write a table: what you found, if it is needed, and what you changed.', 'নিজের virtual machine-এ পাঁচটি পরীক্ষাই করুন। একটি টেবিলে লিখুন: কী পেলেন, সেটি লাগে কি না, আর কী বদলালেন।'], link: 'thmpriv',
            quiz: [
                { q: ['What does privilege escalation mean?', 'Privilege escalation মানে কী?'], right: ['Getting more rights than you should have', 'যতটা পাওয়ার কথা, তার চেয়ে বেশি ক্ষমতা পেয়ে যাওয়া'], wrong: [['Making a backup', 'ব্যাকআপ নেওয়া'], ['Restarting a server', 'সার্ভার আবার চালু করা']], why: ['For example from a normal user to root.', 'যেমন সাধারণ ব্যবহারকারী থেকে root হয়ে যাওয়া।'] },
                { q: ['Two servers have the same admin password. Why is that bad?', 'দুটি সার্ভারের অ্যাডমিন পাসওয়ার্ড একই। এতে সমস্যা কী?'], right: ['One break-in opens both', 'একটিতে ঢুকলেই দুটি খুলে যায়'], wrong: [['It is hard to remember', 'মনে রাখা কঠিন'], ['They get slower', 'সার্ভার ধীর হয়ে যায়']], why: ['The intruder simply tries it on the next machine.', 'অনুপ্রবেশকারী পরের মেশিনেও একই পাসওয়ার্ড দিয়ে দেখে।'] },
            ] },
        { id: 'cron-cleanup', title: ['Scheduled jobs, and leaving things clean', 'সময় ধরে চলা কাজ, আর সব গুছিয়ে যাওয়া'], min: 20,
            idea: [
                ['cron starts programs by the clock, often as root. If root runs a script every night and everyone may edit this script, then everyone can give orders to root. Check three things: the script, the folder it lies in, and every program it calls without a full path.', 'cron ঘড়ি ধরে প্রোগ্রাম চালায়, আর প্রায়ই root হিসেবে। root যদি প্রতি রাতে একটি স্ক্রিপ্ট চালায়, আর সেই স্ক্রিপ্ট সবাই বদলাতে পারেন, তাহলে সবাই root-কে আদেশ দিতে পারেন। তিনটি জিনিস দেখুন: স্ক্রিপ্টটি, সেটি যে folder-এ আছে, আর পুরো path ছাড়া যেসব প্রোগ্রাম ডাকে।'],
                ['At the end of a test you clean up. Every file, account and setting you added goes away, and the list goes into the report. A forgotten test account with an easy password is a gift for the next real attacker. So note each change in the moment you make it.', 'পরীক্ষার শেষে সব গুছিয়ে যেতে হয়। আপনি যত ফাইল, অ্যাকাউন্ট আর সেটিং যোগ করেছেন, সব সরিয়ে দিন, আর তার তালিকা রিপোর্টে দিন। সহজ পাসওয়ার্ডের একটি ভুলে যাওয়া টেস্ট অ্যাকাউন্ট পরের আসল আক্রমণকারীর জন্য উপহার। তাই যা বদলাচ্ছেন, সঙ্গে সঙ্গে লিখে রাখুন।'],
            ],
            example: { code: `/etc/crontab
0 2 * * *  root  /opt/tools/backup.sh

$ ls -l /opt/tools/backup.sh
-rwxrwxrwx root root backup.sh      everyone can change it

Repair:  chown root:root, chmod 700, folder 755,
         full paths inside the script

Clean-up list:  /tmp/proof.txt deleted 16:40
                user "ptest" deleted   16:42`,
                note: ['0 2 * * * means every night at 02:00.', '0 2 * * * মানে প্রতি রাতে ২টায়।'] },
            mistakes: [['Repairing the script and leaving its folder open to everyone.', 'স্ক্রিপ্টটি ঠিক করে তার folder সবার জন্য খোলা রেখে দেওয়া।'], ['Trying to remember at the end what you changed in five days.', 'পাঁচ দিনে কী কী বদলেছেন, শেষে এসে মনে করার চেষ্টা করা।']],
            task: ['On your own machine, build a cron job with this mistake, explain why it is dangerous, repair it, and write the clean-up list.', 'নিজের মেশিনে এই ভুলসহ একটি cron job বানান, কেন বিপজ্জনক তা লিখুন, ঠিক করুন, আর শেষে কী কী সরালেন তার তালিকা দিন।'], link: 'thmkenobi',
            quiz: [
                { q: ['root runs a script that everyone may edit. What is the danger?', 'root এমন একটি স্ক্রিপ্ট চালায়, যা সবাই বদলাতে পারেন। বিপদ কী?'], right: ['Everyone can run commands as root', 'যে কেউ root হিসেবে কমান্ড চালাতে পারেন'], wrong: [['The script gets slow', 'স্ক্রিপ্টটি ধীর হয়ে যায়'], ['cron stops', 'cron থেমে যায়']], why: ['Whatever stands in the file is done as root.', 'ফাইলে যা লেখা থাকে, root ঠিক তা-ই করে।'] },
                { q: ['When do you write down a change during a test?', 'পরীক্ষার সময় কিছু বদলালে কখন লিখবেন?'], right: ['In the moment you make it', 'বদলানোর সঙ্গে সঙ্গেই'], wrong: [['On the last day', 'শেষ দিনে'], ['Only if someone asks', 'কেউ জিজ্ঞেস করলে']], why: ['Later you will not remember all of them.', 'পরে সবগুলো আর মনে থাকে না।'] },
            ] },
    ],
    engagement: [
        { id: 'rules-engagement', title: ['Before the first scan: rules of engagement', 'প্রথম scan-এর আগে: কাজের নিয়ম ঠিক করা'], min: 20,
            idea: [
                ['A test starts with a signed paper. It names the owner, the addresses, the dates and hours, what is forbidden, and two phone numbers that are answered at night. It also says how findings are sent, because an open list of holes in a normal email is a hole itself.', 'একটি পরীক্ষা শুরু হয় সই করা কাগজ দিয়ে। সেখানে থাকে মালিকের নাম, কোন কোন ঠিকানা, কোন তারিখে কোন সময়ে, কী কী নিষেধ, আর রাতেও ধরা হয় এমন দুটি ফোন নম্বর। সমস্যাগুলো কীভাবে পাঠানো হবে, তা-ও লেখা থাকে। কারণ সাধারণ ইমেইলে ফাঁকের তালিকা পাঠানোটাই আরেকটি ফাঁক।'],
                ['Think of the bad day in advance: a server goes down, you find traces of a real intruder, you see private data by accident. For each, write who is called and if you stop. When a service belongs to someone else, such as a cloud company, their rules count too.', 'খারাপ দিনটির কথা আগেই ভাবুন: একটি সার্ভার বন্ধ হয়ে গেল, সত্যিকারের একজন অনুপ্রবেশকারীর চিহ্ন পেলেন, বা হঠাৎ কারও ব্যক্তিগত তথ্য চোখে পড়ল। প্রতিটির জন্য লিখে রাখুন কাকে জানাবেন, আর কাজ থামাবেন কি না। সার্ভিসটি অন্য কারও হলে, যেমন cloud কোম্পানির, তাদের নিয়মও মানতে হবে।'],
            ],
            example: { code: `Owner:       Example Ltd, signed by the director
Addresses:   10.0.5.0/24 without 10.0.5.40 (payroll)
Time:        5 to 9 April, 20:00 to 06:00
Forbidden:   overload, tricking staff, changing data
Emergency:   two numbers, tested on 4 April
If a real intruder is found:  stop, call, keep all logs
Results:     encrypted file, only to two named people`,
                note: ['"Tested on 4 April" is a good habit. A wrong number at 3 at night helps nobody.', '৪ এপ্রিলেই নম্বরগুলো পরীক্ষা করা হয়েছে, এটি ভালো অভ্যাস। রাত ৩টায় ভুল নম্বর কারও কাজে লাগে না।'] },
            mistakes: [['Starting on a Friday evening before the paper is signed, "because it will come on Monday".', '“কাগজ তো সোমবারেই আসবে” বলে সই হওয়ার আগেই কাজ শুরু করা।'], ['Forgetting that part of the system belongs to another company.', 'সিস্টেমের একটি অংশ যে অন্য কোম্পানির, তা ভুলে যাওয়া।']],
            task: ['Write rules of engagement for a test of a made-up college. Give them to a friend, who looks for three gaps.', 'বানানো একটি কলেজের পরীক্ষার জন্য কাজের নিয়মগুলো লিখুন। একজন বন্ধুকে দিন, তিনি যেন তিনটি ফাঁক খুঁজে বের করেন।'], link: 'nist',
            quiz: [
                { q: ['You find traces of a real intruder. What do you do?', 'সত্যিকারের একজন অনুপ্রবেশকারীর চিহ্ন পেলেন। কী করবেন?'], right: ['Stop and call the contact at once', 'থামব, আর সঙ্গে সঙ্গে দায়িত্বে থাকা মানুষটিকে ফোন করব'], wrong: [['Write it on the last page', 'রিপোর্টের শেষ পাতায় লিখে দেব'], ['Chase the intruder', 'তাকে তাড়া করব']], why: ['Now it is an incident, and your steps could destroy traces.', 'এখন এটি একটি দুর্ঘটনা, আর আপনার কাজেই প্রমাণ নষ্ট হতে পারে।'] },
                { q: ['The paper is not signed yet. May you do a small scan?', 'কাগজে এখনো সই হয়নি। ছোট একটি scan কি করা যাবে?'], right: ['No', 'না'], wrong: [['Yes, a small one', 'হ্যাঁ, ছোট হলে'], ['Yes, at night', 'হ্যাঁ, রাতে']], why: ['Without the paper there is no permission.', 'কাগজ না থাকলে অনুমতিও নেই।'] },
            ] },
        { id: 'notes-paths', title: ['Notes, evidence and paths through the network', 'নোট, প্রমাণ আর নেটওয়ার্কের ভেতরের পথ'], min: 20,
            idea: [
                ['Write the time, the command and the result as you go. In two weeks someone asks, "Was that you, at 02:14 on Tuesday?" With notes you answer in a minute. Keep passwords and private data out of pictures, and store the notes encrypted.', 'কাজ করতে করতেই সময়, কমান্ড আর ফল লিখে রাখুন। দুই সপ্তাহ পরে কেউ জিজ্ঞেস করবেন, “মঙ্গলবার রাত ২টা ১৪-তে ওটা কি আপনি ছিলেন?” নোট থাকলে এক মিনিটেই উত্তর দিতে পারবেন। ছবিতে পাসওয়ার্ড বা ব্যক্তিগত তথ্য রাখবেন না, আর নোটগুলো encrypt করে রাখুন।'],
                ['Single findings become clear when you draw them as a path: from the open website to a small user, from there to a password in a file, from there to the salaries. Then you see which one repair cuts most paths. This drawing convinces a manager more than fifty lines of a table.', 'আলাদা আলাদা সমস্যা পরিষ্কার হয় যখন একটি পথ হিসেবে আঁকেন: খোলা ওয়েবসাইট থেকে ছোট একজন ব্যবহারকারী, সেখান থেকে ফাইলে লেখা একটি পাসওয়ার্ড, সেখান থেকে বেতনের হিসাব। তখন বোঝা যায় কোন একটি জায়গা সারালে সবচেয়ে বেশি পথ বন্ধ হয়। ৫০ লাইনের টেবিলের চেয়ে এমন একটি ছবি ম্যানেজারকে বেশি বোঝায়।'],
            ],
            example: { code: `website plugin -> user "www" -> password in backup.conf -> payroll
printer        -> nothing found behind it
old VPN        -> user "guest" -> password in backup.conf -> payroll

Two paths meet at backup.conf.
Repair this one file first: both paths end there.`,
                note: ['The plugin and the VPN still need a repair. But today one change protects the salaries.', 'Plugin আর VPN-ও সারাতে হবে। তবে আজই একটি বদলে বেতনের তথ্য রক্ষা পায়।'] },
            mistakes: [['Writing notes in the evening from memory.', 'সন্ধ্যায় বসে মনে করে করে নোট লেখা।'], ['Listing findings one by one and never saying how they connect.', 'সমস্যাগুলো একটি একটি করে লেখা, কিন্তু একটির সঙ্গে আরেকটির যোগ কোথায় তা না বলা।']],
            task: ['Take your notes from two practice rooms. Draw each as a path and mark the one repair that would have stopped you earliest.', 'অনুশীলনের দুটি room-এর নোট নিন। প্রতিটি একটি পথ হিসেবে আঁকুন, আর দাগ দিন কোন একটি সমাধান থাকলে আপনি সবার আগে আটকে যেতেন।'], link: 'htb',
            quiz: [
                { q: ['Why note the exact time?', 'ঠিক সময়টি লিখে রাখবেন কেন?'], right: ['To tell your test apart from a real attack', 'আপনার পরীক্ষা আর আসল আক্রমণ আলাদা করতে'], wrong: [['To be paid by the minute', 'মিনিট হিসেবে টাকা পেতে'], ['It is not needed', 'এর দরকার নেই']], why: ['The logs of the owner can be compared with your notes.', 'মালিকের লগ আপনার নোটের সঙ্গে মিলিয়ে দেখা যায়।'] },
                { q: ['Three paths go through one file with a password. What is repaired first?', 'তিনটি পথই গেছে পাসওয়ার্ড লেখা একটি ফাইলের ভেতর দিয়ে। আগে কোনটি সারাবেন?'], right: ['That file', 'ওই ফাইলটি'], wrong: [['The printer', 'প্রিন্টার'], ['The longest path', 'সবচেয়ে লম্বা পথটি']], why: ['One change then cuts all three.', 'তাহলে এক বদলেই তিনটি পথ বন্ধ হয়।'] },
            ] },
        { id: 'report-retest', title: ['One report for two readers, then test again', 'এক রিপোর্ট, দুই পাঠক, তারপর আবার পরীক্ষা'], min: 25,
            idea: [
                ['The manager reads one page: what could happen, how bad it is, what to do first and what it costs roughly. No commands. The engineer reads the rest: exact steps, addresses, pictures and the repair. Write both parts for the reader, not to show how clever you were.', 'ম্যানেজার পড়েন এক পাতা: কী হতে পারত, কতটা খারাপ, আগে কী করতে হবে, আর মোটামুটি কত খরচ। সেখানে কোনো কমান্ড নয়। ইঞ্জিনিয়ার পড়েন বাকিটা: ঠিক ঠিক ধাপ, ঠিকানা, ছবি আর সমাধান। দুটি অংশই লিখুন পাঠকের জন্য, নিজে কত চালাক তা দেখাতে নয়।'],
                ['Say what was good, too. "The backup worked, and the payroll server refused every login" helps people keep it. And a finding is closed only when you try the same attack again and it fails. Then try it with one small change, because many repairs stop only the first version.', 'কী কী ভালো ছিল, তা-ও লিখুন। “ব্যাকআপ কাজ করেছে, বেতনের সার্ভার প্রতিটি ভুল লগইন ফিরিয়ে দিয়েছে”, এমন কথা জানলে মানুষ সেগুলো ধরে রাখেন। একটি সমস্যা শেষ হয় তখনই, যখন একই আক্রমণ আবার করলে আর কাজ করে না। এরপর একটু বদলে আবার করুন, কারণ অনেক সমাধান শুধু প্রথমটিই থামায়।'],
            ],
            example: { code: `For the manager
  With one free account a stranger could have read all salaries.
  We advise repairing one file this week and the VPN this month.
For the engineer
  Finding 2: password in /srv/backup.conf, readable by everyone
  Steps 1 to 4, picture, repair: move, change, chmod 640
Retest on 2 May
  same steps: refused     other user: refused     closed`,
                note: ['The first sentence has no technical word at all, and it is the most important one.', 'প্রথম বাক্যটিতে প্রযুক্তির একটিও কঠিন শব্দ নেই, অথচ সবচেয়ে জরুরি কথা সেটিই।'] },
            mistakes: [['Sending 90 pages of scanner output as a report.', 'রিপোর্ট হিসেবে scanner-এর ৯০ পাতার লেখা পাঠিয়ে দেওয়া।'], ['Closing a finding because the team said "it is done".', 'দল “হয়ে গেছে” বলেছে শুনেই সমস্যাটি বন্ধ বলে লেখা।']],
            task: ['Write the manager page for one of your practice rooms, at most 150 words. Read it to someone outside technology and ask what they would do first.', 'অনুশীলনের একটি room-এর জন্য ম্যানেজারের পাতাটি লিখুন, সর্বোচ্চ ১৫০ শব্দে। প্রযুক্তির বাইরের কাউকে পড়ে শোনান, আর জিজ্ঞেস করুন তিনি হলে আগে কী করতেন।'], link: 'pentestplus',
            quiz: [
                { q: ['What belongs on the page for the manager?', 'ম্যানেজারের পাতায় কী থাকবে?'], right: ['What could happen and what to do first', 'কী হতে পারত, আর আগে কী করতে হবে'], wrong: [['All commands', 'সব কমান্ড'], ['The settings of the scanner', 'Scanner-এর সেটিংস']], why: ['A decision is made with it, not a repair.', 'এই পাতা পড়ে সিদ্ধান্ত নেওয়া হয়, সারানোর কাজ করা হয় না।'] },
                { q: ['When is a finding closed?', 'একটি সমস্যা কখন শেষ বলে ধরবেন?'], right: ['When the same attack fails in a new test', 'আবার পরীক্ষা করে একই আক্রমণ ব্যর্থ হলে'], wrong: [['When the report is sent', 'রিপোর্ট পাঠানো হলে'], ['After 30 days', '৩০ দিন পরে']], why: ['Only a new test shows that the repair works.', 'সমাধান কাজ করছে কি না, তা শুধু নতুন পরীক্ষাতেই বোঝা যায়।'] },
            ] },
    ],
});
