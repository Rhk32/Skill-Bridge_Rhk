// Lessons of the SOC analyst and digital forensics sector. Format: careers/sector-lessons.js.
SectorLessons.add('soc-forensics', {
    'soc-work': [
        { id: 'event-alert-incident', title: ['Event, alert, incident', 'Event, alert আর incident'], min: 15,
            idea: [
                ['A security operations centre, SOC, watches the systems of a company day and night. Three words keep the work in order. An event is anything that is logged: a login, an opened file. An alert is an event that a rule finds suspicious. An incident is an alert that proved to be real danger or harm.', 'Security operations centre, সংক্ষেপে SOC, দিনরাত একটি কোম্পানির সিস্টেমে নজর রাখে। তিনটি শব্দ কাজটিকে গুছিয়ে রাখে। Event মানে লগে লেখা যেকোনো ঘটনা, যেমন একটি লগইন বা একটি ফাইল খোলা। Alert মানে এমন event, যা কোনো নিয়মের চোখে সন্দেহজনক। আর incident মানে এমন alert, যেখানে সত্যিই বিপদ বা ক্ষতি পাওয়া গেছে।'],
                ['The numbers fall sharply from step to step: millions of events, some hundred alerts, perhaps one incident. Your work is the step from the second to the third. Too quick a "yes" wakes the whole company at night. Too quick a "no" lets a thief walk on.', 'এক ধাপ থেকে আরেক ধাপে সংখ্যা খুব দ্রুত কমে: লাখ লাখ event, কয়েকশো alert, আর হয়তো একটি incident। আপনার কাজ দ্বিতীয় থেকে তৃতীয় ধাপে যাওয়া। তাড়াহুড়ো করে “হ্যাঁ” বললে রাতে পুরো কোম্পানির ঘুম ভাঙে। আবার তাড়াহুড়ো করে “না” বললে চোর নিশ্চিন্তে হেঁটে যায়।'],
            ],
            example: { code: `Made-up day
2,000,000  events     logins, web pages, files
      300  alerts     rules found them suspicious
       12  looked at in depth
        1  incident   a stolen password was really used`,
                note: ['One analyst who checks 40 alerts in a shift has about 12 minutes for each.', 'একজন analyst এক শিফটে ৪০টি alert দেখলে প্রতিটির জন্য সময় পান প্রায় ১২ মিনিট।'] },
            mistakes: [['Calling every alert an incident.', 'প্রতিটি alert-কেই incident বলা।'], ['Deleting events to save space before anyone knows if they will be needed.', 'কাজে লাগবে কি না তা জানার আগেই জায়গা বাঁচাতে event মুছে ফেলা।']],
            task: ['Take ten things that happened on your phone today. Which are events, which would deserve an alert, and what would make one an incident?', 'আজ আপনার ফোনে ঘটা দশটি জিনিস লিখুন। কোনগুলো শুধু event, কোনটিতে alert হওয়া উচিত, আর কী হলে সেটি incident হতো?'], link: 'thmsoc',
            quiz: [
                { q: ['A rule marks a login from a new country. What is it now?', 'নতুন একটি দেশ থেকে লগইন হওয়ায় একটি নিয়ম সেটিতে দাগ দিল। এখন এটি কী?'], right: ['An alert', 'Alert'], wrong: [['An incident', 'Incident'], ['A backup', 'ব্যাকআপ']], why: ['Nobody has checked yet if there is real danger.', 'সত্যিই বিপদ আছে কি না, তা এখনো কেউ যাচাই করেননি।'] },
                { q: ['What turns an alert into an incident?', 'কখন একটি alert-কে incident বলা হয়?'], right: ['A check shows real danger or harm', 'যাচাই করে সত্যিকারের বিপদ বা ক্ষতি পাওয়া গেলে'], wrong: [['It is older than a day', 'এক দিনের বেশি পুরোনো হলে'], ['The colour is red', 'রং লাল হলে']], why: ['The proof decides, not the colour.', 'রং নয়, প্রমাণ দেখেই তা ঠিক হয়।'] },
            ] },
        { id: 'triage', title: ['Triage: which alert first?', 'Triage: কোন alert আগে দেখবেন?'], min: 25,
            idea: [
                ['Triage is a word from hospitals: who needs help first? For each alert ask three things. How bad would it be if it is true? Which machine or person is it about? How likely is it true? An alarm on the payroll server comes before the same alarm on a test machine.', 'Triage শব্দটি এসেছে হাসপাতাল থেকে: কার আগে চিকিৎসা দরকার? প্রতিটি alert নিয়ে তিনটি প্রশ্ন করুন। সত্যি হলে কতটা খারাপ? কোন মেশিন বা কোন মানুষের ব্যাপার? আর সত্যি হওয়ার সম্ভাবনা কতটা? বেতনের সার্ভারের একটি alert, পরীক্ষার মেশিনের একই alert-এর চেয়ে আগে আসে।'],
                ['Four results are possible. A true positive: a fire with an alarm. A false positive: an alarm without a fire. A true negative: quiet, and rightly so. A false negative: a fire without an alarm. The last is the dangerous one, because nobody comes to tell you about it.', 'ফল হতে পারে চার রকম। True positive: আগুন লেগেছে, ঘণ্টাও বেজেছে। False positive: ঘণ্টা বেজেছে, কিন্তু আগুন নেই। True negative: সব চুপ, আর চুপ থাকারই কথা। False negative: আগুন লেগেছে, কিন্তু ঘণ্টা বাজেনি। শেষেরটিই সবচেয়ে বিপজ্জনক, কারণ সেটির কথা আপনাকে কেউ জানায় না।'],
            ],
            example: { code: `Alert                             Machine       First check           Order
Virus found and removed           laptop        was it really removed? 3
Login from abroad, then download  mail of CFO   call: is she there?    1
200 failed logins                 test server   did one succeed?       2
Port scan from outside            firewall      blocked, happens daily 4`,
                note: ['The first check is always the one that decides most in the shortest time.', 'প্রথমে সেই জিনিসটিই দেখুন, যা সবচেয়ে কম সময়ে সবচেয়ে বেশি জানিয়ে দেয়।'] },
            mistakes: [['Working through the list from the oldest to the newest.', 'সবচেয়ে পুরোনোটি থেকে শুরু করে একে একে দেখে যাওয়া।'], ['Closing an alert because "it is always false", without looking this time.', '“এটা তো সব সময়ই ভুল হয়” বলে এবার না দেখেই alert বন্ধ করে দেওয়া।']],
            task: ['Invent eight alerts for a university. Give each an order and one first check. Let a friend order them too and discuss the differences.', 'একটি বিশ্ববিদ্যালয়ের জন্য আটটি alert ভাবুন। কোনটি আগে, আর প্রথমে কী দেখবেন, লিখুন। বন্ধুকেও সাজাতে দিন, তারপর কোথায় মেলেনি তা নিয়ে কথা বলুন।'], link: 'thmdef',
            quiz: [
                { q: ['A thief was in the system and no rule rang. What is this?', 'সিস্টেমে চোর ঢুকেছিল, কিন্তু কোনো নিয়মই জানায়নি। এটি কী?'], right: ['A false negative', 'False negative'], wrong: [['A false positive', 'False positive'], ['A true negative', 'True negative']], why: ['A fire without an alarm.', 'আগুন লেগেছে, কিন্তু ঘণ্টা বাজেনি।'] },
                { q: ['Two equal alerts: the payroll server and a test machine. Which first?', 'একই রকম দুটি alert: একটি বেতনের সার্ভারে, আরেকটি পরীক্ষার মেশিনে। কোনটি আগে?'], right: ['The payroll server', 'বেতনের সার্ভার'], wrong: [['The test machine', 'পরীক্ষার মেশিন'], ['The one with the shorter name', 'যেটির নাম ছোট']], why: ['The harm would be much bigger there.', 'সেখানে ক্ষতি হলে অনেক বড় হবে।'] },
            ] },
        { id: 'tickets-levels', title: ['Levels, handover and a good ticket', 'কাজের ধাপ, হাতবদল আর ভালো একটি ticket'], min: 20,
            idea: [
                ['Many teams work in levels. Level 1 checks and sorts. Level 2 looks deeply at what remains. Level 3 hunts for hidden things and builds new rules. Passing something up is not a weakness. Passing it up without notes is, because then the next person starts from zero.', 'অনেক দলে কাজ ভাগ থাকে কয়েক ধাপে। Level 1 দেখে আর বাছাই করে। যা থেকে যায়, level 2 তা গভীরভাবে দেখে। Level 3 লুকানো জিনিস খোঁজে আর নতুন নিয়ম বানায়। ওপরের ধাপে পাঠানো দুর্বলতা নয়। কিন্তু নোট ছাড়া পাঠানো দুর্বলতা, কারণ তখন পরের জনকে শূন্য থেকে শুরু করতে হয়।'],
                ['A good ticket answers: what happened, when (with the time zone), to which machine and user, what you checked, what you found, what you decided and why. Write also what you do not know. A colleague at three in the morning must understand it without calling you.', 'ভালো একটি ticket-এ থাকে: কী হয়েছে, কখন (সময় অঞ্চলসহ), কোন মেশিন আর কোন ব্যবহারকারী, কী কী দেখেছেন, কী পেয়েছেন, কী সিদ্ধান্ত নিয়েছেন আর কেন। কী জানেন না, তা-ও লিখুন। রাত তিনটায় একজন সহকর্মী যেন আপনাকে ফোন না করেই সব বুঝতে পারেন।'],
            ],
            example: { code: `Bad:   "Strange login, checked, ok."

Good:  14 Mar, 02:14 UTC (08:14 Dhaka): login of user karim to mail
       from an address in Portugal, never seen before.
       Checked: password correct, second step confirmed on his phone.
       Asked:   Karim is on a trip, confirmed on the known number.
       Decision: no danger, closed. Not checked: his laptop.`,
                note: ['Both say "no danger". Only the second can be believed a month later.', 'দুটিই বলছে বিপদ নেই। কিন্তু এক মাস পরে বিশ্বাস করা যাবে শুধু দ্বিতীয়টি।'] },
            mistakes: [['Asking the user by the same mailbox that may have been taken over.', 'যে mailbox হয়তো অন্যের হাতে চলে গেছে, সেখানেই ব্যবহারকারীকে প্রশ্ন পাঠানো।'], ['Writing the decision without the reason.', 'কারণ না লিখে শুধু সিদ্ধান্তটি লেখা।']],
            task: ['Write a good ticket for two of the alerts from the last lesson. Give one to a friend: which question is still open for them?', 'আগের পাঠের দুটি alert-এর জন্য ভালো ticket লিখুন। একটি বন্ধুকে পড়তে দিন। তাঁর মনে কোন প্রশ্নটি তবু রয়ে গেল?'], link: 'nacsoc',
            quiz: [
                { q: ['What is missing in "Strange login, checked, ok"?', '“অদ্ভুত লগইন, দেখেছি, ঠিক আছে”, এই লেখায় কী নেই?'], right: ['Who, when, what was checked and why it is ok', 'কে, কখন, কী দেখেছেন আর কেন ঠিক আছে'], wrong: [['Nothing', 'কিছু বাদ নেই'], ['A picture of the office', 'অফিসের ছবি']], why: ['Nobody else can check the decision.', 'অন্য কেউ সিদ্ধান্তটি যাচাই করতে পারবেন না।'] },
                { q: ['How do you ask a user if a login was theirs?', 'লগইনটি নিজের কি না, ব্যবহারকারীকে কীভাবে জিজ্ঞেস করবেন?'], right: ['On a phone number you already know', 'আগে থেকে জানা ফোন নম্বরে'], wrong: [['By the mailbox in question', 'ওই mailbox-এই ইমেইল করে'], ['Not at all', 'জিজ্ঞেসই করব না']], why: ['A thief in the mailbox would answer "yes, that was me".', 'Mailbox চোরের হাতে থাকলে সে-ই লিখবে “হ্যাঁ, আমিই ছিলাম”।'] },
            ] },
    ],
    logs: [
        { id: 'log-line', title: ['Six questions for every log line', 'লগের প্রতিটি লাইনকে ছয়টি প্রশ্ন'], min: 20,
            idea: [
                ['A log line looks like noise until you ask it the same six questions. When? Which machine? Which program? What was done? Which user? From which address? Mark the answers in colour for the first twenty lines you read. After that your eyes do it alone.', 'লগের একটি লাইন প্রথমে আবোলতাবোল মনে হয়। কিন্তু প্রতিবার একই ছয়টি প্রশ্ন করলে সেটি কথা বলে। কখন? কোন মেশিন? কোন প্রোগ্রাম? কী হয়েছে? কোন ব্যবহারকারী? কোন ঠিকানা থেকে? প্রথম বিশটি লাইনে উত্তরগুলো রং দিয়ে দাগ দিন। এরপর চোখ নিজে থেকেই খুঁজে নেয়।'],
                ['One line is a word, not a story. Read the ten lines before and after it. And note what is not there: a service that writes every minute and is silent for an hour is also a message. Somebody may have stopped it.', 'একটি লাইন শুধু একটি শব্দ, পুরো গল্প নয়। তার আগের আর পরের দশটি লাইনও পড়ুন। আর কী নেই, সেটিও খেয়াল করুন। যে সার্ভিস প্রতি মিনিটে লেখে, সেটি এক ঘণ্টা চুপ থাকলে সেটিও একটি খবর। কেউ হয়তো সেটি বন্ধ করে দিয়েছে।'],
            ],
            example: { code: `Mar 14 02:14:07 web01 sshd[811]: Failed password for root
    from 203.0.113.50 port 52144 ssh2

when      Mar 14, 02:14:07     (which time zone?)
machine   web01
program   sshd
action    failed password
user      root
address   203.0.113.50`,
                note: ['The line has no year and no time zone. Find both out before you compare it with other logs.', 'লাইনটিতে সাল নেই, সময় অঞ্চলও নেই। অন্য লগের সঙ্গে মেলানোর আগে দুটিই জেনে নিন।'] },
            mistakes: [['Searching for the word "attack". Logs do not name it.', 'লগে “attack” শব্দটি খোঁজা। লগ কখনো এভাবে নাম ধরে বলে না।'], ['Deciding from a single line.', 'একটিমাত্র লাইন দেখে সিদ্ধান্ত নেওয়া।']],
            task: ['Take 20 lines from the log of your own computer. Make a table with the six columns and write one sentence about what was happening.', 'নিজের কম্পিউটারের লগ থেকে ২০টি লাইন নিন। ছয় কলামের একটি টেবিল বানান, আর তখন কী হচ্ছিল তা এক বাক্যে লিখুন।'], link: 'winlog',
            quiz: [
                { q: ['In the example, which program wrote the line?', 'উদাহরণের লাইনটি কোন প্রোগ্রাম লিখেছে?'], right: 'sshd', wrong: ['web01', 'root'], why: ['The name before the square brackets is the program.', 'চারকোনা bracket-এর আগের নামটিই প্রোগ্রামের।'] },
                { q: ['A busy service writes nothing for an hour. What do you think?', 'ব্যস্ত একটি সার্ভিস এক ঘণ্টা কিছুই লেখেনি। কী ভাববেন?'], right: ['Worth checking: it may have been stopped', 'দেখা দরকার, কেউ হয়তো বন্ধ করেছে'], wrong: [['Good, no problems', 'ভালোই, কোনো সমস্যা নেই'], ['Logs are always like this', 'লগ এমনই হয়']], why: ['Silence is also a sign.', 'চুপ থাকাও একটি লক্ষণ।'] },
            ] },
        { id: 'windows-linux-logs', title: ['Where Windows and Linux write things down', 'Windows আর Linux কোথায় কী লিখে রাখে'], min: 25,
            idea: [
                ['Linux writes text. Logins are in /var/log/auth.log or, on newer systems, in the journal, which you read with journalctl. Red Hat systems use /var/log/secure. Web servers keep their own files, with one line for each request.', 'Linux সাধারণ লেখা হিসেবে লগ রাখে। লগইনের কথা থাকে /var/log/auth.log-এ, নতুন সিস্টেমে journal-এ, যা journalctl দিয়ে পড়তে হয়। Red Hat-এর সিস্টেমে থাকে /var/log/secure-এ। ওয়েব সার্ভারের লগ আলাদা, প্রতিটি রিকোয়েস্টের জন্য এক লাইন।'],
                ['Windows numbers its events, and you read them in the Event Viewer. Learn a few by heart: 4624 login worked, 4625 login failed, 4672 special rights were given, 4720 a user was created, 1102 the security log was cleared. The last is rare in normal life, so always ask why.', 'Windows প্রতিটি ঘটনার একটি নম্বর দেয়, আর সেগুলো পড়া যায় Event Viewer-এ। কয়েকটি মুখস্থ রাখুন: 4624 লগইন হয়েছে, 4625 লগইন হয়নি, 4672 বিশেষ ক্ষমতা দেওয়া হয়েছে, 4720 নতুন ব্যবহারকারী বানানো হয়েছে, 1102 নিরাপত্তার লগ মুছে ফেলা হয়েছে। শেষেরটি স্বাভাবিক সময়ে খুব কম হয়, তাই দেখলেই কারণ জিজ্ঞেস করুন।'],
            ],
            example: { code: `02:10  4625  user anika   from 10.0.5.77   x 31
02:12  4624  user anika   from 10.0.5.77   type 10 (remote desktop)
02:12  4672  user anika   special rights
02:15  4720  new user "helpdesk2"
02:21  1102  the security log was cleared`,
                note: ['Read from top to bottom this is a story: guess, get in, make a second key, wipe the floor.', 'ওপর থেকে নিচে পড়লে এটি একটি গল্প: আন্দাজ করা, ঢুকে পড়া, দ্বিতীয় একটি চাবি বানানো, আর শেষে পায়ের ছাপ মোছা।'] },
            mistakes: [['Looking only at failed logins. The success after them is the news.', 'শুধু ব্যর্থ লগইন দেখা। আসল খবর তো তার পরের সফল লগইনটি।'], ['Keeping logs only on the machine itself, where an intruder can delete them.', 'লগ শুধু ওই মেশিনেই রাখা, যেখানে অনুপ্রবেশকারী তা মুছে ফেলতে পারে।']],
            task: ['On your own Windows or Linux machine, type a wrong password twice and the right one once. Find the three entries in the log.', 'নিজের Windows বা Linux মেশিনে দুবার ভুল আর একবার ঠিক পাসওয়ার্ড দিন। তারপর লগে তিনটি ঘটনাই খুঁজে বের করুন।'], link: 'winlog',
            quiz: [
                { q: ['Which Windows event is a failed login?', 'Windows-এ ব্যর্থ লগইনের নম্বর কোনটি?'], right: '4625', wrong: ['4624', '4720'], why: ['4624 is the successful one, 4720 a new user.', '4624 মানে সফল লগইন, আর 4720 মানে নতুন ব্যবহারকারী।'] },
                { q: ['Why send logs to a second machine?', 'লগ অন্য একটি মেশিনেও পাঠাবেন কেন?'], right: ['An intruder cannot delete them so easily', 'অনুপ্রবেশকারী তখন সহজে মুছতে পারে না'], wrong: [['They look nicer there', 'সেখানে দেখতে সুন্দর লাগে'], ['It makes logins faster', 'লগইন দ্রুত হয়']], why: ['On the first machine 1102 can wipe everything.', 'প্রথম মেশিনে তো লগ মুছে ফেলাই যায়।'] },
            ] },
        { id: 'brute-spray', title: ['Many failures, and the success to fear', 'অনেক ব্যর্থ চেষ্টা, আর ভয়ের সেই সফলটি'], min: 25,
            idea: [
                ['Brute force looks simple: many failed logins from one address for one user. The line that matters comes after them. A success after 60 failures is either a person who finally remembered, or a thief who finally guessed. Look at the address, the hour and what happened next.', 'Brute force চেনা সহজ: একটি ঠিকানা থেকে একজন ব্যবহারকারীর নামে অনেকগুলো ব্যর্থ লগইন। আসল লাইনটি আসে তার পরে। ৬০ বার ব্যর্থ হওয়ার পরে সফল হলে, হয় মানুষটির শেষে মনে পড়েছে, নয়তো চোরের আন্দাজ মিলে গেছে। ঠিকানা, সময় আর এরপর কী হলো, তিনটি দেখুন।'],
                ['Password spraying is quieter. One common password is tried on 500 users, once each. For each user there is only one failure, so a rule for each user sees nothing. Count the other way: how many different users failed from this address?', 'Password spraying অনেক চুপচাপ। খুব চেনা একটি পাসওয়ার্ড ৫০০ জনের নামে একবার করে চেষ্টা করা হয়। প্রতিজনের ব্যর্থতা মাত্র একটি, তাই ব্যবহারকারী ধরে গোনা নিয়ম কিছুই টের পায় না। উল্টো দিক থেকে গুনুন: এই ঠিকানা থেকে কতজন আলাদা ব্যবহারকারীর লগইন ব্যর্থ হয়েছে?'],
            ],
            example: { code: `$ grep "Failed password" auth.log | awk '{print $(NF-3)}' \\
    | sort | uniq -c | sort -rn | head -3
   312 203.0.113.50
    14 198.51.100.7
     2 10.0.5.20

$ grep "Accepted" auth.log | grep 203.0.113.50
Mar 14 02:41:19 web01 sshd[902]: Accepted password for backup
    from 203.0.113.50 port 52990 ssh2`,
                note: ['312 failures are normal on the internet. The single Accepted line makes it an incident.', 'ইন্টারনেটে ৩১২টি ব্যর্থ চেষ্টা স্বাভাবিক ব্যাপার। কিন্তু একটিমাত্র Accepted লাইনই এটিকে incident বানিয়ে দেয়।'] },
            mistakes: [['Reporting the 312 failures and not searching for a success.', '৩১২টি ব্যর্থ চেষ্টার কথা জানিয়ে দেওয়া, কিন্তু সফল লগইন আছে কি না না খোঁজা।'], ['Counting only per user, and so missing the spraying.', 'শুধু ব্যবহারকারী ধরে গোনা। তখন spraying চোখ এড়িয়ে যায়।']],
            task: ['Use a practice log. Find the address with most failures, the one with most different users, and every success from both.', 'অনুশীলনের একটি লগ নিন। সবচেয়ে বেশি ব্যর্থতা কোন ঠিকানা থেকে, সবচেয়ে বেশি আলাদা ব্যবহারকারী কোনটি থেকে, আর এই দুটি থেকে কোনো সফল লগইন আছে কি না, খুঁজুন।'], link: 'nacsplunk',
            quiz: [
                { q: ['One address, 500 users, one failure each. What is it?', 'একটি ঠিকানা, ৫০০ জন ব্যবহারকারী, প্রতিজনের একটি করে ব্যর্থতা। এটি কী?'], right: ['Password spraying', 'Password spraying'], wrong: [['A normal Monday', 'স্বাভাবিক একটি সোমবার'], ['A full disk', 'ডিস্ক ভরে যাওয়া']], why: ['One password is tried on many people.', 'একটি পাসওয়ার্ড অনেকের নামে চেষ্টা করা হচ্ছে।'] },
                { q: ['After 300 failures, what do you look for first?', '৩০০টি ব্যর্থ লগইন দেখলেন। সবার আগে কী খুঁজবেন?'], right: ['A success from the same address', 'একই ঠিকানা থেকে সফল লগইন'], wrong: [['More failures', 'আরও ব্যর্থ লগইন'], ['The owner of the address', 'ঠিকানাটির মালিক কে']], why: ['It decides if someone got in.', 'কেউ ঢুকতে পেরেছে কি না, এতেই বোঝা যায়।'] },
            ] },
        { id: 'time-zones', title: ['One clock for all logs', 'সব লগের জন্য একটি ঘড়ি'], min: 15,
            idea: [
                ['The firewall writes in UTC, the Windows server in Dhaka time, and the cloud in the time of another country. Put side by side, the thief seems to leave before arriving. So first bring every log to one zone. UTC is the usual choice, because it has no summer time.', 'Firewall লেখে UTC-তে, Windows সার্ভার ঢাকার সময়ে, আর cloud অন্য কোনো দেশের সময়ে। এগুলো পাশাপাশি রাখলে মনে হয় চোর ঢোকার আগেই বেরিয়ে গেছে। তাই আগে সব লগ একটি সময়ে আনুন। সাধারণত UTC নেওয়া হয়, কারণ সেখানে গ্রীষ্ম-শীতে ঘড়ি বদলায় না।'],
                ['Dhaka is UTC+6, so 02:14 UTC is 08:14 in Dhaka. Careful around midnight: the date changes too. And clocks drift. If a server is four minutes wrong, write that down with the evidence, and do not correct the original.', 'ঢাকা হলো UTC+6, তাই 02:14 UTC মানে ঢাকায় সকাল 08:14। মধ্যরাতের কাছাকাছি সাবধান, তখন তারিখও বদলে যায়। আবার ঘড়ি একটু একটু করে ভুলও হয়। কোনো সার্ভার চার মিনিট ভুল হলে প্রমাণের সঙ্গে তা লিখে রাখুন, মূল লগটি বদলাবেন না।'],
            ],
            example: { code: `Source     Written as                 In UTC
firewall   2026-03-13T20:10:00Z       13 Mar 20:10
server     14 Mar 02:14 (Dhaka)       13 Mar 20:14
cloud      13 Mar 21:16 (+01:00)      13 Mar 20:16

In order:  20:10 connection, 20:14 login, 20:16 download`,
                note: ['Before the conversion the download looked five hours older than the login.', 'এক সময়ে আনার আগে মনে হচ্ছিল, ডাউনলোডটি হয়েছে লগইনের পাঁচ ঘণ্টা আগে।'] },
            mistakes: [['Writing a time in a report without the zone.', 'রিপোর্টে সময় অঞ্চল না লিখে শুধু সময় লেখা।'], ['Correcting the times inside the original log file.', 'মূল লগ ফাইলের ভেতরেই সময় বদলে ঠিক করা।']],
            task: ['Convert five times from three zones to UTC, one of them near midnight. Then check yourself with the date command.', 'তিনটি অঞ্চলের পাঁচটি সময় UTC-তে আনুন, একটি যেন মধ্যরাতের কাছাকাছি হয়। তারপর date কমান্ড দিয়ে মিলিয়ে দেখুন।'], link: 'thmhunt',
            quiz: [
                { q: ['It is 03:00 on 14 March in Dhaka. What is it in UTC?', 'ঢাকায় ১৪ মার্চ রাত ৩টা। UTC-তে তখন কত?'], right: ['13 March, 21:00', '১৩ মার্চ, ২১:০০'], wrong: [['14 March, 09:00', '১৪ মার্চ, ০৯:০০'], ['14 March, 21:00', '১৪ মার্চ, ২১:০০']], why: ['Take away six hours. The date goes back too.', 'ছয় ঘণ্টা বাদ দিন। তাতে তারিখও এক দিন পিছিয়ে যায়।'] },
                { q: ['The clock of a server is four minutes wrong. What do you do?', 'একটি সার্ভারের ঘড়ি চার মিনিট ভুল। কী করবেন?'], right: ['Note the difference and leave the log as it is', 'তফাতটি লিখে রাখব, লগ যেমন আছে তেমনই থাকবে'], wrong: [['Change the log', 'লগটি বদলে দেব'], ['Say nothing', 'কাউকে কিছু বলব না']], why: ['Originals are never changed.', 'মূল প্রমাণ কখনো বদলাতে নেই।'] },
            ] },
    ],
    phishing: [
        { id: 'mail-headers', title: ['The hidden part of an email', 'ইমেইলের লুকানো অংশ'], min: 25,
            idea: [
                ['The name you see on an email can be typed by anyone. The truth is in the headers. Received lines show the way from server to server; read them from the bottom up. Reply-To shows where your answer would go. Return-Path shows who gets the message when the mail cannot be delivered.', 'ইমেইলে যে নামটি দেখেন, তা যে কেউ লিখে দিতে পারে। আসল কথা থাকে header-এ। Received লাইনগুলো দেখায় ইমেইলটি কোন কোন সার্ভার হয়ে এসেছে। সেগুলো পড়তে হয় নিচ থেকে ওপরে। Reply-To বলে আপনার উত্তর আসলে কোথায় যাবে। আর Return-Path বলে, ইমেইল না পৌঁছালে খবরটি কে পাবে।'],
                ['Trust only the Received lines that your own mail server and known servers wrote. The lowest ones can be invented by the sender. Then compare: does the visible From fit the rest? A bank whose answers go to a free mailbox is not a bank.', 'বিশ্বাস করুন শুধু সেই Received লাইনগুলো, যেগুলো আপনার নিজের বা চেনা সার্ভার লিখেছে। সবচেয়ে নিচেরগুলো প্রেরক বানিয়েও লিখতে পারে। এরপর মেলান: চোখে দেখা From কি বাকি অংশের সঙ্গে মেলে? যে ব্যাংকের উত্তর যায় ফ্রি একটি mailbox-এ, সেটি ব্যাংক নয়।'],
            ],
            example: { code: `From:        "Padma Bank" <info@padmabank.example>
Reply-To:    padma.help@freemail.example
Return-Path: <x81@mailer-77.example>
Received:    from mailer-77.example (203.0.113.90)
             by mx.college.example; 14 Mar 2026 03:10:55 +0600
Subject:     Your account closes today`,
                note: ['Three different domains for one "bank". That alone is enough for a closer look.', 'একটি “ব্যাংক”-এর জন্য তিনটি আলাদা domain। আরও ভালো করে দেখার জন্য এটুকুই যথেষ্ট।'] },
            mistakes: [['Judging by the logo and the good language. Both are easy to copy now.', 'Logo আর সুন্দর ভাষা দেখে বিচার করা। এখন দুটিই সহজে নকল করা যায়।'], ['Asking the person to forward the mail. Forwarding loses the headers; ask for the original as a file.', 'ইমেইলটি forward করতে বলা। তাতে মূল header হারিয়ে যায়। আসলটি ফাইল হিসেবে চান।']],
            task: ['Open the original of three emails you received: one from a friend, one newsletter, one from spam. Write From, Reply-To and Return-Path for each.', 'আপনার পাওয়া তিনটি ইমেইলের original খুলুন: একটি বন্ধুর, একটি newsletter, একটি spam থেকে। প্রতিটির From, Reply-To আর Return-Path লিখুন।'], link: 'pond',
            quiz: [
                { q: ['Which line shows where your answer goes?', 'আপনার উত্তর কোথায় যাবে, কোন লাইনে লেখা থাকে?'], right: 'Reply-To', wrong: ['Subject', 'Received'], why: ['It can differ from the visible sender.', 'চোখে দেখা প্রেরকের সঙ্গে এটি না-ও মিলতে পারে।'] },
                { q: ['Which Received lines can you trust?', 'কোন Received লাইনগুলো বিশ্বাস করা যায়?'], right: ['Those written by your own and known servers', 'নিজের আর চেনা সার্ভারের লেখাগুলো'], wrong: [['All of them', 'সবগুলো'], ['Only the lowest', 'শুধু সবচেয়ে নিচেরটি']], why: ['The lowest ones can be made up by the sender.', 'সবচেয়ে নিচেরগুলো প্রেরক বানিয়ে লিখতে পারে।'] },
            ] },
        { id: 'spf-dkim-dmarc', title: ['SPF, DKIM and DMARC: allowed, not honest', 'SPF, DKIM আর DMARC: অনুমতি আছে, কিন্তু সৎ কি না জানা নেই'], min: 25,
            idea: [
                ['Three checks help the receiving server. SPF: was the mail sent from a server that this domain allows? DKIM: is the signature of the domain still valid, so nothing was changed? DMARC: does the checked domain fit the visible From, and what should happen if not?', 'তিনটি যাচাই গ্রহণকারী সার্ভারকে সাহায্য করে। SPF দেখে, domain-টি যে সার্ভারকে অনুমতি দিয়েছে, ইমেইল কি সেখান থেকেই এসেছে? DKIM দেখে, domain-এর সই ঠিক আছে কি না, মানে পথে কিছু বদলায়নি তো? DMARC দেখে, যাচাই করা domain আর চোখে দেখা From মেলে কি না, আর না মিললে কী করতে হবে।'],
                ['A "pass" means: this mail really comes from that domain. It does not mean that the domain is friendly. Anyone can buy padmabank-secure.example and set up all three correctly. So read the result together with the name of the domain, never alone.', '“pass” মানে ইমেইলটি সত্যিই ওই domain থেকে এসেছে। Domain-টি যে ভালো মানুষের, তা নয়। যে কেউ padmabank-secure.example কিনে তিনটিই ঠিকঠাক বসাতে পারে। তাই ফলটি পড়ুন domain-এর নামের সঙ্গে মিলিয়ে, আলাদা করে কখনো নয়।'],
            ],
            example: { code: `Mail 1   From: info@padmabank.example
         spf=fail  dkim=none  dmarc=fail (p=reject)
         -> somebody pretends to be the bank

Mail 2   From: info@padmabank-secure.example
         spf=pass  dkim=pass  dmarc=pass
         -> really from this domain, but it is not the bank`,
                note: ['Mail 2 is the more dangerous one, because everything looks green.', 'দ্বিতীয় ইমেইলটিই বেশি বিপজ্জনক, কারণ সেখানে সবকিছু সবুজ দেখায়।'] },
            mistakes: [['Closing a report because "SPF, DKIM and DMARC pass".', '“SPF, DKIM, DMARC সব pass” দেখেই তদন্ত শেষ করে দেওয়া।'], ['Calling a mail bad only because DKIM is missing. Small honest senders often have none.', 'শুধু DKIM নেই বলেই ইমেইলটিকে খারাপ বলা। ছোট সৎ প্রেরকদেরও অনেক সময় এটি থাকে না।']],
            task: ['Look up the SPF and DMARC records of three organisations with dig or a website. What does each say about mail that fails?', 'dig বা কোনো ওয়েবসাইট দিয়ে তিনটি প্রতিষ্ঠানের SPF আর DMARC দেখুন। যাচাইয়ে না টিকলে ইমেইলের কী হবে, প্রতিটি কী বলছে?'], link: 'pond',
            quiz: [
                { q: ['All three checks pass. What do you know for certain?', 'তিনটি যাচাইই pass। নিশ্চিতভাবে কী জানলেন?'], right: ['The mail comes from the domain it names', 'যে domain-এর নাম লেখা, ইমেইলটি সেখান থেকেই এসেছে'], wrong: [['The sender is honest', 'প্রেরক সৎ'], ['The link is safe', 'লিংকটি নিরাপদ']], why: ['A trickster can own a domain too.', 'প্রতারকেরও নিজের domain থাকতে পারে।'] },
                { q: ['Which check looks at a signature?', 'কোন যাচাইটি সই মিলিয়ে দেখে?'], right: 'DKIM', wrong: ['SPF', 'DNS'], why: ['The domain signs the mail, and changes break the signature.', 'Domain ইমেইলে সই করে, আর কিছু বদলালে সই আর মেলে না।'] },
            ] },
        { id: 'links-safely', title: ['Handle links and files with gloves', 'লিংক আর ফাইল ধরুন দস্তানা পরে'], min: 20,
            idea: [
                ['Read an address from right to left up to the first single slash. In padmabank.example.login-check.test/pay the real owner is login-check.test. Everything before it is decoration. Watch for swapped letters too: rn looks like m, and a zero looks like an o.', 'ঠিকানা পড়ুন প্রথম একক slash-এর আগ পর্যন্ত, ডান থেকে বাঁয়ে। padmabank.example.login-check.test/pay-এ আসল মালিক হলো login-check.test। তার আগের সবটুকু শুধু সাজানো। অক্ষর বদলানোর কৌশলও খেয়াল করুন: পাশাপাশি rn দেখতে m-এর মতো, আর শূন্য দেখতে o-র মতো।'],
                ['Never open a suspicious link or file on your work computer. Use an isolated machine or a service made for it. In notes, write hxxps and put the dot in brackets, so nobody clicks by accident. This is defanging. And do not upload private documents of the company to public checking sites.', 'সন্দেহজনক লিংক বা ফাইল কখনো কাজের কম্পিউটারে খুলবেন না। আলাদা করে রাখা একটি মেশিন, বা এ কাজের জন্য বানানো সেবা ব্যবহার করুন। নোটে লিখুন hxxps, আর ডটটি bracket-এ রাখুন, যেন ভুল করেও কেউ ক্লিক না করেন। একে বলে defanging। আর কোম্পানির গোপন কাগজ সবার জন্য খোলা যাচাইয়ের সাইটে আপলোড করবেন না।'],
            ],
            example: { code: `In the mail:   https://padmabank.example.login-check.test/pay
Real owner:    login-check.test
In the note:   hxxps://padmabank[.]example[.]login-check[.]test/pay

Attachment:    invoice.pdf.exe    the last part counts: a program
First step:    take the SHA-256 value and search for that,
               do not upload the file`,
                note: ['Searching for the fingerprint tells you if the file is known, without giving it to anyone.', 'শুধু আঙুলের ছাপ দিয়ে খুঁজলে জানা যায় ফাইলটি পরিচিত কি না, অথচ ফাইলটি কাউকে দিতে হয় না।'] },
            mistakes: [['Clicking "only to see what it is".', '“দেখি তো কী আছে” বলে ক্লিক করা।'], ['Uploading a contract with customer names to a public service.', 'গ্রাহকের নাম লেখা চুক্তিপত্র সবার জন্য খোলা সেবায় আপলোড করা।']],
            task: ['Find the real owner in ten addresses, five of them tricky ones you made up. Defang all ten.', 'দশটি ঠিকানায় আসল মালিক কে, বের করুন। পাঁচটি যেন আপনার বানানো কৌশলী ঠিকানা হয়। তারপর দশটিই defang করুন।'], link: 'thmcti',
            quiz: [
                { q: ['Who owns bank.example.help-now.test/login?', 'bank.example.help-now.test/login কার ঠিকানা?'], right: 'help-now.test', wrong: ['bank.example', 'login'], why: ['The last two parts before the slash count here.', 'এখানে slash-এর ঠিক আগের শেষ দুটি অংশই আসল।'] },
                { q: ['Why write hxxps in a note?', 'নোটে hxxps লেখা হয় কেন?'], right: ['So nobody opens it by accident', 'যেন ভুল করে কেউ খুলে না ফেলেন'], wrong: [['It is a safer protocol', 'এটি বেশি নিরাপদ protocol'], ['It is shorter', 'লিখতে ছোট']], why: ['The changed text is no longer a link.', 'বদলে দেওয়ায় লেখাটি আর লিংক থাকে না।'] },
            ] },
        { id: 'after-click', title: ['Someone clicked. What now?', 'কেউ ক্লিক করে ফেলেছেন। এখন?'], min: 20,
            idea: [
                ['Thank the person first. Whoever is scolded today says nothing tomorrow. Then ask calmly: did you only open the page, type a password, or start a file? The three answers lead to three different jobs, from "watch" to "take the laptop off the network now".', 'আগে মানুষটিকে ধন্যবাদ দিন। আজ যাঁকে বকা দেবেন, কাল তিনি আর কিছু জানাবেন না। তারপর শান্তভাবে জিজ্ঞেস করুন: শুধু পেজটি খুলেছিলেন, পাসওয়ার্ড লিখেছেন, নাকি কোনো ফাইল চালিয়েছেন? তিন উত্তরে কাজ তিন রকম, কোনোটিতে শুধু নজর রাখা, কোনোটিতে এখনই ল্যাপটপটি নেটওয়ার্ক থেকে সরানো।'],
                ['Then look sideways. One mail in the inbox of Mina means that others got it as well. Search all mailboxes for the same sender, subject or link, remove the mail, block the address, and check who opened it. If a password was typed, change it, end all sessions, and look for new forwarding rules.', 'এরপর আশপাশে দেখুন। Mina-র inbox-এ একটি ইমেইল এসে থাকলে অন্যরাও পেয়েছেন। সব mailbox-এ একই প্রেরক, শিরোনাম বা লিংক খুঁজুন, ইমেইলটি সরান, ঠিকানাটি আটকান, আর কে কে খুলেছেন দেখুন। পাসওয়ার্ড লেখা হয়ে থাকলে তা বদলান, সব session বন্ধ করুন, আর mailbox-এ নতুন কোনো forward নিয়ম বসানো হয়েছে কি না দেখুন।'],
            ],
            example: { code: `08:40  Mina calls: she typed her password
08:42  password changed, all sessions ended
08:45  forwarding rules: one new, to an unknown address -> deleted
08:50  search: 41 people got the mail, 6 opened the link
08:55  mail removed from 41 mailboxes, address blocked
09:10  the other 5 called; one more password changed
09:20  short, friendly note to everybody`,
                note: ['The forwarding rule is easy to forget. With it the thief reads on, even after the new password.', 'Forward নিয়মটির কথা সহজেই ভুলে যাওয়া যায়। সেটি থাকলে নতুন পাসওয়ার্ডের পরেও চোর সব ইমেইল পড়তে থাকে।'] },
            mistakes: [['Changing the password and leaving the old sessions open.', 'পাসওয়ার্ড বদলে পুরোনো session-গুলো খোলা রেখে দেওয়া।'], ['Naming the person who clicked in the message to everybody.', 'সবাইকে পাঠানো বার্তায় কে ক্লিক করেছিলেন তার নাম লেখা।']],
            task: ['Write a one-page plan for "someone typed a password": steps, who does them, and the friendly message to everybody.', '“কেউ পাসওয়ার্ড লিখে ফেলেছেন”, এর জন্য এক পাতার পরিকল্পনা লিখুন: ধাপ, কোনটি কে করবেন, আর সবাইকে পাঠানোর ভদ্র একটি বার্তা।'], link: 'btlo',
            quiz: [
                { q: ['The password was changed. What else must be ended?', 'পাসওয়ার্ড বদলানো হয়েছে। আর কী বন্ধ করতে হবে?'], right: ['All open sessions', 'খোলা সব session'], wrong: [['The internet', 'ইন্টারনেট'], ['The contract of the person', 'মানুষটির চাকরি']], why: ['An open session often works without the new password.', 'খোলা session অনেক সময় নতুন পাসওয়ার্ড ছাড়াই চলতে থাকে।'] },
                { q: ['Why search all mailboxes?', 'সব mailbox-এ খুঁজবেন কেন?'], right: ['Others probably got the same mail', 'অন্যরাও সম্ভবত একই ইমেইল পেয়েছেন'], wrong: [['To count the mails', 'ইমেইল গুনতে'], ['To punish people', 'মানুষকে শাস্তি দিতে']], why: ['Most of them will not call by themselves.', 'বেশির ভাগ মানুষ নিজে থেকে ফোন করেন না।'] },
            ] },
    ],
    siem: [
        { id: 'filter-group-compare', title: ['Filter, group, compare', 'বাছাই, দল, তুলনা'], min: 25,
            idea: [
                ['A SIEM collects the logs of all machines in one place, so that you can ask questions. Nearly every hunt is three moves. Filter: only failed logins of the last hour. Group: count them by address. Compare: which count is unusual? The languages differ, the thinking does not.', 'SIEM সব মেশিনের লগ এক জায়গায় জমা করে, যেন আপনি প্রশ্ন করতে পারেন। প্রায় প্রতিটি খোঁজই তিনটি ধাপ। বাছাই: শুধু গত এক ঘণ্টার ব্যর্থ লগইন। দল: ঠিকানা ধরে কয়টি, গোনা। তুলনা: কোন সংখ্যাটি অস্বাভাবিক? ভাষা আলাদা হয়, ভাবনা একই থাকে।'],
                ['Start with a question in plain words, then write the query. "Which user logged in from two countries within an hour?" is a good question. "Show me everything strange" is not. Limit the time first, because a search over a year is slow and costs money.', 'আগে সাধারণ ভাষায় একটি প্রশ্ন ঠিক করুন, তারপর query লিখুন। “কোন ব্যবহারকারী এক ঘণ্টার মধ্যে দুই দেশ থেকে লগইন করেছেন?” ভালো প্রশ্ন। “অদ্ভুত সবকিছু দেখাও” নয়। সবার আগে সময়ের সীমা দিন, কারণ এক বছরের লগে খুঁজলে দেরিও হয়, খরচও হয়।'],
            ],
            example: { code: `Question: which addresses failed more than 50 times in the last hour?

SPL (Splunk)
index=auth action=failure earliest=-1h
| stats count by src_ip | where count > 50

KQL (Microsoft)
SigninLogs
| where TimeGenerated > ago(1h) and ResultType != "0"
| summarize n = count() by IPAddress | where n > 50`,
                note: ['Read them side by side: filter, group, compare. Only the words are different.', 'দুটি পাশাপাশি পড়ুন: বাছাই, দল, তুলনা। আলাদা শুধু শব্দগুলো।'] },
            mistakes: [['Searching without a time limit.', 'সময়ের সীমা না দিয়ে খোঁজা।'], ['Trusting an empty result without testing that the log arrives at all.', 'লগ আদৌ আসছে কি না তা না দেখেই খালি ফল বিশ্বাস করা।']],
            task: ['Write five questions in plain words for the logs of a school. For two of them write the query in the language you are learning.', 'একটি স্কুলের লগের জন্য সাধারণ ভাষায় পাঁচটি প্রশ্ন লিখুন। দুটির জন্য আপনি যে ভাষা শিখছেন তাতে query লিখুন।'], link: 'kc7',
            quiz: [
                { q: ['What are the three moves of nearly every hunt?', 'প্রায় প্রতিটি খোঁজের তিনটি ধাপ কী কী?'], right: ['Filter, group, compare', 'বাছাই, দল, তুলনা'], wrong: [['Copy, paste, send', 'কপি, পেস্ট, পাঠানো'], ['Open, close, delete', 'খোলা, বন্ধ, মোছা']], why: ['They work in every query language.', 'সব query ভাষাতেই এই তিনটি কাজে লাগে।'] },
                { q: ['Your search returns nothing. What do you check?', 'খুঁজে কিছুই পেলেন না। কী দেখে নেবেন?'], right: ['If this log arrives at all', 'লগটি আদৌ আসছে কি না'], wrong: [['Nothing, all is well', 'কিছু না, সব ঠিক আছে'], ['The colour of the screen', 'স্ক্রিনের রং']], why: ['No data looks the same as no problem.', 'তথ্য না আসা আর সমস্যা না থাকা, দেখতে একই রকম।'] },
            ] },
        { id: 'correlation', title: ['Two weak clues make a strong one', 'দুটি দুর্বল সূত্র মিলে একটি শক্ত সূত্র'], min: 20,
            idea: [
                ['A login at night is weak evidence. Many people work late. A download of 4 GB is weak too. But the same user, on the same machine, within ten minutes, for the first time? Now it is strong. Joining logs like this is correlation.', 'রাতে লগইন করা দুর্বল প্রমাণ, অনেকেই তো রাত জেগে কাজ করেন। ৪ GB ডাউনলোডও দুর্বল। কিন্তু একই ব্যবহারকারী, একই মেশিনে, দশ মিনিটের মধ্যে, জীবনে প্রথমবার? এবার প্রমাণ শক্ত। এভাবে আলাদা লগ মিলিয়ে দেখাকে বলে correlation।'],
                ['To join, you need something common: a user name, a machine, an address, a time. Names are often written differently: mina, MINA@college, S-1-5-21. So a clean list that says "these are the same person" is worth more than another expensive tool.', 'মেলাতে হলে দুই লগে একই কিছু থাকতে হয়: ব্যবহারকারীর নাম, মেশিন, ঠিকানা বা সময়। একই মানুষের নাম একেক জায়গায় একেকভাবে লেখা থাকে: mina, MINA@college, S-1-5-21। তাই “এগুলো একই মানুষ”, এমন পরিষ্কার একটি তালিকার দাম আরেকটি দামি টুলের চেয়ে বেশি।'],
            ],
            example: { code: `VPN log      02:10  mina        from a new country
Mail log     02:14  mina@col    new forwarding rule
File server  02:19  COL\\mina    1,900 files opened
Alone:       each happens every week
Together:    9 minutes, one person, three first times`,
                note: ['Ask "is this new for this person?" That turns a normal event into a clue.', '“এই মানুষটির জন্য কি এটি নতুন?” এই প্রশ্নই সাধারণ একটি ঘটনাকে সূত্র বানিয়ে দেয়।'] },
            mistakes: [['Joining two events only because they happened on the same day.', 'শুধু একই দিনে ঘটেছে বলেই দুটি ঘটনাকে এক করে ফেলা।'], ['Forgetting the time zones before joining.', 'মেলানোর আগে সময় অঞ্চল এক করতে ভুলে যাওয়া।']],
            task: ['Invent three pairs of weak clues that are strong together. For each, name the common field and a harmless explanation.', 'এমন তিন জোড়া দুর্বল সূত্র ভাবুন, যেগুলো একসঙ্গে শক্ত। প্রতিটির জন্য লিখুন কোন জিনিসটি দুই লগে একই, আর নিরীহ কোন কারণেও এমন হতে পারে।'], link: 'nacinv',
            quiz: [
                { q: ['What do you need to join two logs?', 'দুটি লগ মেলাতে কী লাগে?'], right: ['Something common, such as user or machine', 'একই কিছু, যেমন ব্যবহারকারী বা মেশিন'], wrong: [['The same colour', 'একই রং'], ['The same number of lines', 'সমান সংখ্যক লাইন']], why: ['Otherwise you do not know that they belong together.', 'তা না হলে বোঝা যায় না এগুলো একই ঘটনার অংশ কি না।'] },
                { q: ['Night login, then a huge download, both for the first time. What is it?', 'রাতে লগইন, তারপর বিশাল ডাউনলোড, দুটিই জীবনে প্রথমবার। এটি কেমন সূত্র?'], right: ['Together a strong clue', 'একসঙ্গে একটি শক্ত সূত্র'], wrong: [['Proof of a crime', 'অপরাধের নিশ্চিত প্রমাণ'], ['Meaningless', 'এর কোনো অর্থ নেই']], why: ['Strong enough to look at once, but still not proof.', 'এখনই দেখার মতো শক্ত, তবে নিশ্চিত প্রমাণ নয়।'] },
            ] },
        { id: 'baseline-beacon', title: ['Know normal, then see the steady beat', 'স্বাভাবিকটা চিনুন, তাহলে তালটাও ধরা পড়বে'], min: 25,
            idea: [
                ['"Unusual" has no meaning until you know what is usual. Look at four weeks: how many logins does this server have on a Sunday, how much does this laptop send in an hour? That is the baseline. It differs for each user and hour, and it changes during exams or Ramadan.', 'স্বাভাবিক কী তা না জানলে “অস্বাভাবিক” কথাটির মানে থাকে না। চার সপ্তাহের লগ দেখুন: রোববারে এই সার্ভারে কতগুলো লগইন হয়, এই ল্যাপটপ ঘণ্টায় কতটুকু তথ্য পাঠায়? এটিই baseline। মানুষ আর সময় ভেদে এটি আলাদা, আবার পরীক্ষার সময় বা রমজানে বদলেও যায়।'],
                ['Malware often calls home to ask for orders. It does so like a clock: every 60 seconds, a few hundred bytes, day and night. That is beaconing. People click in bursts and sleep. So compare the gaps between connections: nearly equal gaps for hours are a good reason to look.', 'Malware প্রায়ই নতুন আদেশ নিতে তার মালিকের কাছে যোগাযোগ করে। আর তা করে ঘড়ির মতো: প্রতি ৬০ সেকেন্ডে কয়েকশো byte, দিনরাত। একে বলে beaconing। মানুষ ক্লিক করেন এলোমেলোভাবে, আবার ঘুমানও। তাই দুই সংযোগের মাঝের সময়টুকু মেলান। ঘণ্টার পর ঘণ্টা প্রায় সমান বিরতি দেখলে খুঁটিয়ে দেখার ভালো কারণ আছে।'],
            ],
            example: { code: `Laptop 14, connections to one address
Person   09:01  09:01  09:03  09:17  10:40       gaps 0, 2, 14, 83 min
Beacon   01:00:02  01:01:01  01:02:03  01:03:02  gaps 59, 62, 59 s

Steady for 7 hours, 480 bytes each time, nobody at the desk.
But: the clock, updates and chat programs also have a beat.`,
                note: ['The last line saves you from a false alarm. Look up what the address belongs to.', 'শেষ লাইনটি আপনাকে ভুল সতর্কতা থেকে বাঁচায়। ঠিকানাটি কার, আগে খুঁজে দেখুন।'] },
            mistakes: [['Building the baseline while the thief is already inside. Then the thief is "normal".', 'চোর ভেতরে থাকতেই baseline বানানো। তখন চোরই “স্বাভাবিক” হয়ে যায়।'], ['Looking for exactly equal gaps. Modern malware varies them a little.', 'একদম সমান বিরতি খোঁজা। এখনকার malware বিরতি একটু এদিক-ওদিক করে।']],
            task: ['Record the connections of your own computer for an hour without touching it. Which ones have a beat, and which program is behind each?', 'এক ঘণ্টা হাত না দিয়ে নিজের কম্পিউটারের সংযোগগুলো রেকর্ড করুন। কোনগুলো তাল মেনে চলে, আর প্রতিটির পেছনে কোন প্রোগ্রাম?'], link: 'thmhunt',
            quiz: [
                { q: ['Connections every 60 seconds all night. What might it be?', 'সারা রাত প্রতি ৬০ সেকেন্ডে একটি সংযোগ। এটি কী হতে পারে?'], right: ['Beaconing, or a harmless program: check', 'Beaconing, বা নিরীহ কোনো প্রোগ্রাম: যাচাই করতে হবে'], wrong: [['A person who reads much', 'কেউ রাত জেগে পড়ছেন'], ['Always a virus', 'নিশ্চয়ই ভাইরাস']], why: ['A steady beat means a machine, not yet a bad one.', 'সমান তাল মানে যন্ত্র, তবে সেটি খারাপ কি না তা এখনো জানা নেই।'] },
                { q: ['What is a baseline?', 'Baseline কী?'], right: ['What is normal for this user and time', 'এই মানুষ আর এই সময়ের জন্য যা স্বাভাবিক'], wrong: [['The lowest price', 'সবচেয়ে কম দাম'], ['The first alert', 'প্রথম alert']], why: ['Only against it can something be unusual.', 'এর সঙ্গে মিলিয়েই বোঝা যায় কোনটি অস্বাভাবিক।'] },
            ] },
    ],
    detection: [
        { id: 'signature-behaviour', title: ['Know the face, or know the behaviour', 'চেহারা চেনা, নাকি আচরণ চেনা'], min: 20,
            idea: [
                ['A signature knows one exact thing: this file, this address, this text. It is fast and rarely wrong. But if the attacker changes one byte, it is blind. A behaviour rule looks at what happens: an office program starts a command line. It also catches new tools, and it makes more noise.', 'Signature চেনে ঠিক একটি জিনিস: এই ফাইল, এই ঠিকানা, এই লেখা। এটি দ্রুত, ভুলও কম করে। কিন্তু আক্রমণকারী একটি byte বদলালেই এটি আর কিছু দেখে না। Behaviour rule দেখে কী ঘটছে: যেমন Word হঠাৎ একটি command line চালু করল। এটি নতুন টুলও ধরে, তবে ভুল সতর্কতাও বেশি দেয়।'],
                ['Think about how much it hurts the attacker to change something. A new file fingerprint takes a second, a new address a minute. Changing the whole way of working takes weeks. So rules about behaviour last longer. You need both kinds, one behind the other.', 'ভাবুন, কোনটি বদলাতে আক্রমণকারীর কত কষ্ট হয়। ফাইলের hash বদলাতে লাগে এক সেকেন্ড, ঠিকানা বদলাতে এক মিনিট। কিন্তু পুরো কাজের ধরন বদলাতে লাগে কয়েক সপ্তাহ। তাই আচরণ নিয়ে লেখা নিয়ম বেশি দিন টেকে। দুই রকমই দরকার, একটির পেছনে আরেকটি।'],
            ],
            example: { code: `Signature    file hash = 9f2c...                  easy to avoid
Signature    connects to 203.0.113.9              easy to avoid
Behaviour    winword.exe starts powershell.exe    hard to avoid
Behaviour    200 files renamed in one minute      hard to avoid

False alarm for the last one: somebody sorts holiday photos`,
                note: ['A good rule comes with its known false alarms written beside it.', 'ভালো একটি নিয়মের পাশেই লেখা থাকে, কোন কোন ক্ষেত্রে সেটি ভুল করে।'] },
            mistakes: [['Collecting a million bad addresses and thinking you are safe.', 'দশ লাখ খারাপ ঠিকানার তালিকা রেখেই নিজেকে নিরাপদ ভাবা।'], ['Turning a behaviour rule off after the first false alarm instead of making it more exact.', 'প্রথম ভুল সতর্কতার পরেই আচরণের নিয়মটি বন্ধ করে দেওয়া, আরও নিখুঁত না করে।']],
            task: ['For ransomware, write two signatures and three behaviours. For each behaviour name one harmless thing that looks the same.', 'Ransomware-এর জন্য দুটি signature আর তিনটি আচরণের নিয়ম লিখুন। প্রতিটি আচরণের জন্য এমন একটি নিরীহ কাজের নাম দিন, যা দেখতে একই রকম।'], link: 'thmsnort',
            quiz: [
                { q: ['The attacker changes one byte of the file. Which rule still works?', 'আক্রমণকারী ফাইলটির একটি byte বদলে দিল। কোন নিয়মটি তবু কাজ করবে?'], right: ['The one about behaviour', 'আচরণ দেখে যেটি'], wrong: [['The one with the hash', 'Hash দেখে যেটি'], ['None can ever', 'কোনোটিই না']], why: ['The file still does the same things.', 'ফাইলটি তো আগের মতোই একই কাজ করে।'] },
                { q: ['What is the price of behaviour rules?', 'আচরণের নিয়মের অসুবিধা কী?'], right: ['More false alarms', 'ভুল সতর্কতা বেশি আসে'], wrong: [['They work only by day', 'শুধু দিনে কাজ করে'], ['They need no logs', 'কোনো লগ লাগে না']], why: ['Harmless programs sometimes behave the same way.', 'নিরীহ প্রোগ্রামও কখনো কখনো একই আচরণ করে।'] },
            ] },
        { id: 'threshold-window', title: ['Two numbers inside a rule', 'একটি নিয়মের ভেতরের দুটি সংখ্যা'], min: 25,
            idea: [
                ['"10 failures in 60 minutes" contains two choices: the threshold and the window. A lower threshold catches more and rings more. A shorter window misses the patient attacker who tries once every ten minutes. There is no perfect pair, only one that fits your company.', '“৬০ মিনিটে ১০টি ব্যর্থতা”, এই নিয়মে দুটি সিদ্ধান্ত আছে: কয়টি, আর কত সময়ে। সংখ্যা কমালে বেশি ধরা পড়ে, আবার ঘণ্টাও বেশি বাজে। সময় কমালে ধৈর্যশীল আক্রমণকারী পার পেয়ে যায়, যে দশ মিনিটে একবার চেষ্টা করে। সবখানে খাটে এমন কোনো জোড়া নেই, আপনার কোম্পানির জন্য মানানসইটি খুঁজতে হয়।'],
                ['So tune with data. Run the rule over the last 30 days: how often would it have rung, and how many were real? Two numbers help. Precision: how many of my alarms were real? Recall: how many of the real attacks did I catch? Write down why you chose a number, so the next person can change it wisely.', 'তাই সংখ্যা ঠিক করুন তথ্য দেখে। গত ৩০ দিনের লগে নিয়মটি চালিয়ে দেখুন: কতবার বাজত, আর তার মধ্যে কয়টি সত্যি? দুটি হিসাব কাজে লাগে। Precision: আমার সতর্কতাগুলোর কতটা সত্যি ছিল? Recall: সত্যিকারের আক্রমণের কতটা ধরতে পেরেছি? কেন এই সংখ্যা নিলেন তা লিখে রাখুন, যেন পরের জন বুঝেশুনে বদলাতে পারেন।'],
            ],
            example: { code: `30 days, made-up, 10 real attacks happened
Rule               Rings   Real   Precision   Recall
5 in 60 minutes     400      10      2.5 %     100 %
10 in 60 minutes     60       9     15 %        90 %
50 in 60 minutes      5       4     80 %        40 %`,
                note: ['400 alarms a month mean that nobody reads them. 40 percent caught means six attacks unseen.', 'মাসে ৪০০টি সতর্কতা এলে কেউ আর পড়েন না। আবার ৪০ শতাংশ ধরা মানে ছয়টি আক্রমণ চোখ এড়িয়ে গেল।'] },
            mistakes: [['Changing the number only to make the screen quiet.', 'শুধু স্ক্রিন শান্ত রাখার জন্য সংখ্যা বদলানো।'], ['Never testing a rule with a harmless attack of your own.', 'নিজে নিরীহ একটি আক্রমণ করে নিয়মটি কখনো পরীক্ষা না করা।']],
            task: ['Take the table. Which rule would you choose for a team of two people, which for a bank with ten analysts? Give reasons with numbers.', 'টেবিলটি দেখুন। দুজনের একটি দলের জন্য কোন নিয়ম নিতেন, আর দশজন analyst আছেন এমন ব্যাংকের জন্য কোনটি? সংখ্যা দিয়ে কারণ বোঝান।'], link: 'sigma',
            quiz: [
                { q: ['60 alarms, 9 of them real. What is the precision?', '৬০টি সতর্কতার ৯টি সত্যি। Precision কত?'], right: ['15 percent', '১৫ শতাংশ'], wrong: [['90 percent', '৯০ শতাংশ'], ['60 percent', '৬০ শতাংশ']], why: ['9 divided by 60 is 0.15.', '৯-কে ৬০ দিয়ে ভাগ করলে ০.১৫।'] },
                { q: ['An attacker tries once every ten minutes. Which rule sees it?', 'আক্রমণকারী দশ মিনিটে একবার চেষ্টা করে। কোন নিয়মে ধরা পড়বে?'], right: ['20 failures in 24 hours', '২৪ ঘণ্টায় ২০টি ব্যর্থতা'], wrong: [['10 failures in 5 minutes', '৫ মিনিটে ১০টি ব্যর্থতা'], ['5 failures in 1 minute', '১ মিনিটে ৫টি ব্যর্থতা']], why: ['A patient attacker needs a long window.', 'ধৈর্যশীল আক্রমণকারীকে ধরতে লম্বা সময় ধরে গুনতে হয়।'] },
            ] },
        { id: 'attack-map', title: ['ATT&CK: a map of what attackers do', 'ATT&CK: আক্রমণকারীরা কী কী করে, তার ম্যাপ'], min: 20,
            idea: [
                ['MITRE ATT&CK is a free, public map. The columns are goals, called tactics: first access, staying in, moving on, stealing. Under each stand the methods, called techniques, with a number. Brute force is T1110, phishing is T1566. With numbers, teams all over the world mean the same thing.', 'MITRE ATT&CK হলো সবার জন্য খোলা, ফ্রি একটি ম্যাপ। ওপরে সারি ধরে আছে লক্ষ্যগুলো, যাকে বলে tactic: প্রথম ঢোকা, টিকে থাকা, ভেতরে ছড়ানো, তথ্য চুরি। প্রতিটির নিচে আছে উপায়গুলো, যাকে বলে technique, আর প্রতিটির একটি নম্বর। Brute force হলো T1110, phishing হলো T1566। নম্বর থাকায় সারা পৃথিবীর দল একই জিনিস বোঝে।'],
                ['Use it in two ways. After an incident, mark what happened: you see the steps and also the gaps, where you saw nothing. Before an incident, mark which techniques your rules can see. Do not try to fill the whole map. Begin with those used against companies like yours.', 'দুইভাবে এটি ব্যবহার করুন। ঘটনার পরে কী কী হয়েছে তাতে দাগ দিন। তখন ধাপগুলো দেখা যায়, আবার যেখানে কিছুই টের পাননি সেই ফাঁকগুলোও। ঘটনার আগে দাগ দিন, আপনার নিয়মগুলো কোন কোন technique ধরতে পারে। পুরো ম্যাপ ভরার চেষ্টা করবেন না। আপনার মতো কোম্পানির বিরুদ্ধে যেগুলো ব্যবহার হয়, সেগুলো দিয়ে শুরু করুন।'],
            ],
            example: { code: `Our incident                     Technique                  Seen by a rule?
mail with a false link           T1566 Phishing             yes
login with the stolen password   T1078 Valid Accounts       no
new forwarding rule              T1114 Email Collection     no
files copied to a cloud drive    T1567 Exfiltration         yes, too late`,
                note: ['Two "no" in the middle are the plan for the next month.', 'মাঝখানের দুটি “না”-ই হলো আগামী মাসের কাজের পরিকল্পনা।'] },
            mistakes: [['Colouring a technique green because one rule sees one form of it.', 'একটি নিয়ম একটি রূপ ধরতে পারে বলেই পুরো technique-টি সবুজ করে দেওয়া।'], ['Learning numbers by heart instead of understanding the steps.', 'ধাপগুলো না বুঝে শুধু নম্বর মুখস্থ করা।']],
            task: ['Read the report of one public incident. Put its steps into a table like this one and write which single rule would have helped earliest.', 'প্রকাশিত একটি ঘটনার রিপোর্ট পড়ুন। ধাপগুলো এমন একটি টেবিলে সাজান, আর লিখুন কোন একটি নিয়ম থাকলে সবার আগে ধরা পড়ত।'], link: 'attack',
            quiz: [
                { q: ['What is T1110 in ATT&CK?', 'ATT&CK-এ T1110 কী?'], right: 'Brute force', wrong: ['Phishing', 'A firewall'], why: ['Phishing is T1566.', 'Phishing-এর নম্বর T1566।'] },
                { q: ['You mark an incident on the map. What do empty places show?', 'একটি ঘটনা ম্যাপে দাগ দিলেন। ফাঁকা জায়গাগুলো কী বোঝায়?'], right: ['Steps that you did not see', 'যে ধাপগুলো আপনি টের পাননি'], wrong: [['Steps that never exist', 'এমন ধাপ কখনো হয়ই না'], ['Errors of the map', 'ম্যাপের ভুল']], why: ['There you need a new rule or a new log.', 'সেখানে নতুন একটি নিয়ম বা নতুন লগ লাগবে।'] },
            ] },
        { id: 'packets', title: ['What packets still tell you', 'Packet এখনো যা যা বলে দেয়'], min: 25,
            idea: [
                ['Logs tell what a program chose to write. Packets show what really went over the wire. Wireshark displays each one. Begin with the overview: who talks most, which protocols, which names are asked in DNS. Only then follow a single conversation.', 'লগে থাকে প্রোগ্রাম যা লিখতে চেয়েছে। আর packet দেখায় তার দিয়ে আসলে কী গেছে। Wireshark প্রতিটি packet দেখায়। শুরু করুন ওপর থেকে: কে সবচেয়ে বেশি কথা বলছে, কোন কোন protocol, DNS-এ কোন কোন নাম চাওয়া হয়েছে। তারপর একটি কথাবার্তা ধরে এগোন।'],
                ['Most traffic is encrypted today, so the content stays hidden. But addresses, times, sizes and often the name of the site remain visible. A machine that sends 9 GB at night to an address it never knew before tells you enough, even without a word of content.', 'এখন বেশির ভাগ তথ্যই encrypt করা, তাই ভেতরের কথা দেখা যায় না। কিন্তু ঠিকানা, সময়, মাপ আর প্রায়ই সাইটের নাম দেখা যায়। যে মেশিন রাতে অচেনা একটি ঠিকানায় ৯ GB পাঠায়, ভেতরের একটি শব্দ না পড়েও তা দেখে অনেক কিছু বোঝা যায়।'],
            ],
            example: { code: `Useful filters in Wireshark
ip.addr == 10.0.5.77                   one machine
dns                                    which names were asked
tcp.flags.syn == 1 && tcp.flags.ack == 0     attempts to connect
http.request.method == "POST"          data sent without encryption

Menu: Statistics, Conversations, sort by bytes`,
                note: ['The menu in the last line is often the quickest way to the interesting machine.', 'কৌতূহলের মেশিনটি খুঁজে পাওয়ার দ্রুততম পথ প্রায়ই শেষ লাইনের এই menu।'] },
            mistakes: [['Scrolling through 400,000 packets from the top.', '৪ লাখ packet ওপর থেকে একে একে দেখা।'], ['Recording the network of others without permission. Packets contain private things.', 'অনুমতি ছাড়া অন্যের নেটওয়ার্ক রেকর্ড করা। Packet-এ ব্যক্তিগত অনেক কিছু থাকে।']],
            task: ['Take an exercise file from the link. Answer: which machine is infected, at what time did it begin, and which name did it ask for in DNS?', 'লিংক থেকে অনুশীলনের একটি ফাইল নিন। উত্তর দিন: কোন মেশিনটি আক্রান্ত, কখন শুরু হয়েছে, আর DNS-এ সেটি কোন নাম চেয়েছিল?'], link: 'mta',
            quiz: [
                { q: ['The traffic is encrypted. What can you still see?', 'তথ্য encrypt করা। তবু কী দেখা যায়?'], right: ['Addresses, times and sizes', 'ঠিকানা, সময় আর মাপ'], wrong: [['The passwords', 'পাসওয়ার্ড'], ['Nothing at all', 'কিছুই না']], why: ['Only the content is hidden.', 'লুকানো থাকে শুধু ভেতরের কথাটুকু।'] },
                { q: ['You open a file with 400,000 packets. What do you do first?', '৪ লাখ packet-এর একটি ফাইল খুললেন। আগে কী করবেন?'], right: ['Look at the overview: who talks most?', 'পুরো ছবিটা দেখব: কে সবচেয়ে বেশি কথা বলছে?'], wrong: [['Read packet 1, then packet 2', '১ নম্বর packet, তারপর ২ নম্বর পড়ব'], ['Delete half', 'অর্ধেক মুছে দেব']], why: ['The big picture leads you to the right conversation.', 'বড় ছবিটিই আপনাকে ঠিক কথাবার্তার কাছে নিয়ে যায়।'] },
            ] },
    ],
    response: [
        { id: 'contain', title: ['Contain first, but do not pull the plug', 'আগে আটকান, তবে বিদ্যুৎ বন্ধ করবেন না'], min: 20,
            idea: [
                ['A laptop is infected and spreading. The first job is to stop the spread: take it off the network, by cable, wifi or with the security software. But leave it switched on. Its memory holds running programs, connections and sometimes keys, and all that is gone when it goes off.', 'একটি ল্যাপটপ আক্রান্ত, আর সেখান থেকে ছড়াচ্ছে। প্রথম কাজ ছড়ানো থামানো: তার খুলে, wifi বন্ধ করে বা নিরাপত্তার সফটওয়্যার দিয়ে সেটিকে নেটওয়ার্ক থেকে সরান। তবে মেশিনটি চালু রাখুন। তার মেমোরিতে থাকে চলতে থাকা প্রোগ্রাম, সংযোগ, কখনো key-ও। বন্ধ করলেই সব হারিয়ে যায়।'],
                ['Then ask how far it went before you clean anything. If you clean one machine and the thief sits on three, you only told the thief that you know. There are exceptions: when files are being locked right now, stop it by any means. Decide such cases on a quiet day, on paper.', 'এরপর কিছু পরিষ্কার করার আগে জানুন কতদূর ছড়িয়েছে। চোর যদি তিনটি মেশিনে থাকে আর আপনি একটি পরিষ্কার করেন, তাহলে শুধু তাকে জানিয়ে দিলেন যে আপনি টের পেয়েছেন। ব্যতিক্রমও আছে: এই মুহূর্তে ফাইল একের পর এক আটকে যাচ্ছে, এমন হলে যেভাবে পারেন থামান। এমন সিদ্ধান্তগুলো শান্ত কোনো দিনে কাগজে লিখে রাখুন।'],
            ],
            example: { code: `Situation                              First step
laptop calls a bad address             network off, power on
ransomware is locking files now        stop it at once, even power off
stolen mail password                   end sessions, change password
main database server acts strangely    limit who can reach it, call the owner`,
                note: ['A server that keeps a hospital running is not simply switched off. The owner decides with you.', 'যে সার্ভারে একটি হাসপাতাল চলে, সেটি হুট করে বন্ধ করা যায় না। মালিক আপনার সঙ্গে বসে ঠিক করবেন।'] },
            mistakes: [['Switching the machine off by reflex.', 'কিছু না ভেবেই মেশিন বন্ধ করে দেওয়া।'], ['Logging in to the infected machine with the strongest admin account. The password may be read there.', 'আক্রান্ত মেশিনে সবচেয়ে ক্ষমতাবান অ্যাডমিন অ্যাকাউন্ট দিয়ে ঢোকা। সেখান থেকে পাসওয়ার্ডটি চুরি হতে পারে।']],
            task: ['Write a small table for your college with six situations, the first step for each, and who may decide it.', 'আপনার কলেজের জন্য ছয়টি পরিস্থিতির ছোট একটি টেবিল বানান: প্রতিটিতে প্রথম কাজ কী, আর সিদ্ধান্ত কে নিতে পারবেন।'], link: 'nist61',
            quiz: [
                { q: ['An infected laptop: what is usually the first step?', 'একটি ল্যাপটপ আক্রান্ত। সাধারণত প্রথম কাজ কী?'], right: ['Off the network, but power on', 'নেটওয়ার্ক থেকে সরানো, কিন্তু চালু রাখা'], wrong: [['Power off', 'বন্ধ করে দেওয়া'], ['Delete everything', 'সব মুছে ফেলা']], why: ['The spread stops and the memory stays.', 'তাতে ছড়ানো থামে, আর মেমোরির তথ্যও থাকে।'] },
                { q: ['Why not clean the first machine at once?', 'প্রথম মেশিনটি তখনই পরিষ্কার করবেন না কেন?'], right: ['You must first know how far the attack went', 'আগে জানতে হবে আক্রমণ কতদূর ছড়িয়েছে'], wrong: [['Cleaning is expensive', 'পরিষ্কার করা খরচের ব্যাপার'], ['Nobody is allowed to', 'কারও অনুমতি নেই']], why: ['Otherwise the thief moves on from the next machine.', 'নইলে চোর পরের মেশিন থেকে কাজ চালিয়ে যাবে।'] },
            ] },
        { id: 'eradicate-recover', title: ['Remove the cause, then come back slowly', 'কারণটি সরান, তারপর আস্তে আস্তে ফিরুন'], min: 25,
            idea: [
                ['Removing means more than deleting a file. Close the door through which they came: install the update, change the password, delete the extra account and the scheduled job. When an intruder had full rights on a machine, do not repair it. Rebuild it from a clean source, because you will never find everything.', 'সরানো মানে শুধু একটি ফাইল মোছা নয়। যে দরজা দিয়ে ঢুকেছে সেটি বন্ধ করুন: আপডেট দিন, পাসওয়ার্ড বদলান, বাড়তি অ্যাকাউন্ট আর সময় ধরে চলা কাজটি মুছুন। অনুপ্রবেশকারী কোনো মেশিনে পুরো ক্ষমতা পেয়ে থাকলে সেটি সারাতে যাবেন না। পরিষ্কার উৎস থেকে নতুন করে বানান, কারণ সবকিছু খুঁজে পাওয়া যাবে না।'],
                ['Check the backup before you trust it: from which day is it, and was the thief already in then? Bring systems back in an order that you chose, the most important first, and watch them closely for some weeks. Many intruders try the same door again.', 'ব্যাকআপ বিশ্বাস করার আগে দেখুন: কোন দিনের, আর চোর কি তখনই ভেতরে ছিল? সিস্টেমগুলো ফেরান নিজের ঠিক করা ক্রমে, সবচেয়ে জরুরিটি আগে। তারপর কয়েক সপ্তাহ কাছ থেকে নজর রাখুন। অনেক অনুপ্রবেশকারী আবার একই দরজায় টোকা দেয়।'],
            ],
            example: { code: `First sign of the thief in the logs:  3 March
Backups:  1 March (clean)   8 March (thief inside)

Plan
1. new server from a fresh image, all updates
2. data from 1 March, later orders checked by hand
3. new passwords and keys, everywhere the old ones were used
4. back online on Tuesday, extra rules for 30 days`,
                note: ['The newest backup is not always the right one. The date of the first sign decides.', 'সবচেয়ে নতুন ব্যাকআপটিই সব সময় ঠিক নয়। কোনটি নেবেন, তা ঠিক করে প্রথম চিহ্নের তারিখ।'] },
            mistakes: [['Restoring the server with the same old hole.', 'পুরোনো ফাঁকটি রেখেই সার্ভার ফিরিয়ে আনা।'], ['Forgetting keys and tokens and changing only passwords.', 'শুধু পাসওয়ার্ড বদলানো, key আর token-এর কথা ভুলে যাওয়া।']],
            task: ['Restore a backup of your own project on another machine. How long did it take, and what was missing? Write a plan that a friend could follow.', 'নিজের একটি প্রজেক্টের ব্যাকআপ অন্য মেশিনে ফিরিয়ে আনুন। কত সময় লাগল, আর কী কী ছিল না? এমন পরিকল্পনা লিখুন যা দেখে একজন বন্ধুও কাজটি করতে পারবেন।'], link: 'nist61',
            quiz: [
                { q: ['The thief had full rights on a server. What is best?', 'চোর একটি সার্ভারে পুরো ক্ষমতা পেয়েছিল। কোনটি সবচেয়ে ভালো?'], right: ['Rebuild it from a clean source', 'পরিষ্কার উৎস থেকে নতুন করে বানানো'], wrong: [['Delete the one file you found', 'পাওয়া ফাইলটি মুছে ফেলা'], ['Restart it', 'আবার চালু করা']], why: ['You can never be sure that you found everything.', 'সবকিছু খুঁজে পেয়েছেন, এমন নিশ্চয়তা কখনোই নেই।'] },
                { q: ['First sign on 3 March. Which backup do you use?', 'প্রথম চিহ্ন ৩ মার্চের। কোন ব্যাকআপটি নেবেন?'], right: ['The one from 1 March', '১ মার্চেরটি'], wrong: [['The one from 8 March', '৮ মার্চেরটি'], ['Any of them', 'যেকোনোটি']], why: ['On 8 March the thief was already inside.', '৮ মার্চে চোর ভেতরেই ছিল।'] },
            ] },
        { id: 'tell-people', title: ['Who must be told, and who speaks', 'কাকে জানাতে হবে, আর কথা বলবেন কে'], min: 20,
            idea: [
                ['During an incident everyone asks the same question at the same time. So decide beforehand: who leads, who writes the record, who speaks to customers, who calls the lawyer, who tells the authorities. One person speaks to the outside. The people who repair are left in peace.', 'ঘটনার সময় সবাই একসঙ্গে একই প্রশ্ন করেন। তাই আগেই ঠিক করুন: নেতৃত্ব দেবেন কে, লিখে রাখবেন কে, গ্রাহকের সঙ্গে কথা বলবেন কে, আইনজীবীকে কে ডাকবেন, কর্তৃপক্ষকে কে জানাবেন। বাইরের সঙ্গে কথা বলবেন একজনই। আর যাঁরা সারাচ্ছেন, তাঁদের কাজ করতে দিন।'],
                ['A good message says what happened, what it means for the reader, what you are doing, what they should do, and when they will hear again. Say what you do not know yet. Do not use the hacked mailbox for it. Laws often set a time limit for telling people whose data was lost, so ask early.', 'ভালো একটি বার্তায় থাকে কী হয়েছে, পাঠকের জন্য এর মানে কী, আপনারা কী করছেন, তাঁকে কী করতে হবে, আর আবার কখন জানানো হবে। যা এখনো জানেন না, তা-ও বলুন। যে mailbox-এ চোর ঢুকেছে, সেখান থেকে বার্তা পাঠাবেন না। কারও তথ্য হারালে কত সময়ের মধ্যে জানাতে হবে, আইনে অনেক সময় তা বাঁধা থাকে, তাই আগেভাগে জেনে নিন।'],
            ],
            example: { code: `Bad:   "We take security very seriously. There was an issue."

Good:  On 14 March someone read the names and phone numbers of
       1,200 customers. Passwords and payments were not touched.
       The door is closed. You do not have to change anything,
       but be careful with calls that claim to be from us.
       Next news: Friday, 5 pm, on this page.`,
                note: ['The second one is uncomfortable to write. It is also the one that keeps trust.', 'দ্বিতীয়টি লিখতে অস্বস্তি লাগে। কিন্তু মানুষের বিশ্বাস ধরে রাখে সেটিই।'] },
            mistakes: [['Promising "no data was lost" on the first day, before you know.', 'নিশ্চিত হওয়ার আগেই প্রথম দিনে “কোনো তথ্য হারায়নি” বলে দেওয়া।'], ['Planning the answer in the chat that the thief may be reading.', 'যে চ্যাট চোরও পড়তে পারে, সেখানেই সব পরিকল্পনা করা।']],
            task: ['Write the message for customers of a made-up shop that lost 300 addresses. At most 100 words, with all five parts.', 'বানানো একটি দোকান থেকে ৩০০ জনের ঠিকানা চুরি গেছে। গ্রাহকদের জন্য সর্বোচ্চ ১০০ শব্দে বার্তা লিখুন, পাঁচটি অংশই রেখে।'], link: 'cysa',
            quiz: [
                { q: ['You do not know yet if data was lost. What do you write?', 'তথ্য চুরি গেছে কি না এখনো জানেন না। কী লিখবেন?'], right: ['We are still checking, and tell you by Friday', 'আমরা এখনো দেখছি, শুক্রবারের মধ্যে জানাব'], wrong: [['No data was lost', 'কোনো তথ্য হারায়নি'], ['Nothing', 'কিছুই লিখব না']], why: ['An honest "not yet" keeps trust, a wrong promise breaks it.', 'সৎভাবে “এখনো জানি না” বললে বিশ্বাস থাকে, ভুল কথা দিলে ভেঙে যায়।'] },
                { q: ['How many people should speak to the outside?', 'বাইরের সঙ্গে কতজন কথা বলবেন?'], right: ['One, chosen beforehand', 'একজন, যাঁকে আগেই ঠিক করা হয়েছে'], wrong: [['Everybody', 'সবাই'], ['Whoever answers the phone', 'যিনি ফোন ধরেন']], why: ['Five people tell five different stories.', 'পাঁচজন কথা বললে পাঁচ রকম গল্প শোনা যায়।'] },
            ] },
        { id: 'lessons-learned', title: ['After the storm: change one thing', 'ঝড়ের পরে: একটি জিনিস বদলান'], min: 15,
            idea: [
                ['Meet within a few days, while everybody remembers. Do not ask "who was it?" but "why did it make sense at that moment?" People who fear blame leave things out, and then you learn nothing. Follow the timeline: what did we see, when could we have seen it, what slowed us down?', 'কয়েক দিনের মধ্যেই বসুন, যখন সবার মনে আছে। “কে করল?” নয়, জিজ্ঞেস করুন “তখন এটি করা কেন ঠিক মনে হয়েছিল?” দোষের ভয় থাকলে মানুষ কথা চেপে যান, আর তখন কিছুই শেখা যায় না। সময়রেখা ধরে এগোন: কী দেখেছিলাম, কখন দেখা যেত, আর কোথায় দেরি হলো?'],
                ['End with few, concrete changes, each with a name and a date. "Be more careful" is not a change. "Second login step for all by 1 April, Rafiq" is one. In the current guide, NIST SP 800-61 Rev. 3, learning is not the last step any more: it feeds all the others, all the time.', 'শেষ করুন অল্প কয়েকটি পরিষ্কার বদল দিয়ে, প্রতিটির সঙ্গে নাম আর তারিখ। “আরও সাবধান হব” কোনো বদল নয়। “১ এপ্রিলের মধ্যে সবার লগইনে দ্বিতীয় ধাপ, দায়িত্বে Rafiq”, এটি বদল। এখনকার নির্দেশনা NIST SP 800-61 Rev. 3-এ শেখা আর শেষ ধাপ নয়, এটি সব সময় বাকি সব কাজকে আরও ভালো করে।'],
            ],
            example: { code: `Timeline            What we learn
02:14 login         no rule for a new country
02:21 1,900 files   log was there, nobody looked at night
08:40 Mina calls    she knew the number: good, keep it
Changes
  rule "new country plus many files"     Tania    20 March
  second login step for everybody        Rafiq    1 April`,
                note: ['The good thing is in the list too. It should not get lost in the next change.', 'ভালো জিনিসটিও তালিকায় আছে, যেন পরের কোনো বদলে সেটি হারিয়ে না যায়।'] },
            mistakes: [['Writing twenty changes, of which none has a name.', 'বিশটি বদলের কথা লেখা, যার একটিরও দায়িত্বে কেউ নেই।'], ['Skipping the meeting because "all is running again".', '“সব তো আবার চলছে” বলে বসাটাই বাদ দেওয়া।']],
            task: ['Take a mistake from your own last group project. Hold a small meeting without blame and write two changes with a name and a date.', 'আপনার শেষ দলীয় কাজের একটি ভুল নিন। কাউকে দোষ না দিয়ে ছোট একটি আলোচনা করুন, আর নাম ও তারিখসহ দুটি বদল লিখুন।'], link: 'nist61',
            quiz: [
                { q: ['Which one is a real change?', 'কোনটি সত্যিকারের একটি বদল?'], right: ['Second login step for all by 1 April, Rafiq', '১ এপ্রিলের মধ্যে সবার লগইনে দ্বিতীয় ধাপ, দায়িত্বে Rafiq'], wrong: [['Be more careful', 'আরও সাবধান হওয়া'], ['Security is important', 'নিরাপত্তা জরুরি']], why: ['It has an action, a name and a date.', 'এতে কাজ, নাম আর তারিখ, তিনটিই আছে।'] },
                { q: ['Why is nobody blamed in the meeting?', 'আলোচনায় কাউকে দোষ দেওয়া হয় না কেন?'], right: ['So that people tell everything', 'যেন সবাই সব কথা খুলে বলেন'], wrong: [['Because nobody made a mistake', 'কারণ কেউ ভুল করেননি'], ['To save time', 'সময় বাঁচাতে']], why: ['Hidden facts cannot be repaired.', 'যা চেপে যাওয়া হয়, তা ঠিকও করা যায় না।'] },
            ] },
    ],
    forensics: [
        { id: 'volatility-order', title: ['Collect first what disappears first', 'যা আগে হারায়, তা আগে জোগাড় করুন'], min: 20,
            idea: [
                ['Evidence disappears at different speeds. Memory and network connections are gone in seconds after switching off. Temporary files last hours. The disk lasts years, and logs on other machines and backups longer still. So work in this order. RFC 3227 calls it the order of volatility.', 'প্রমাণ একেক গতিতে হারায়। মেশিন বন্ধ করলে মেমোরি আর নেটওয়ার্ক সংযোগের তথ্য কয়েক সেকেন্ডেই শেষ। সাময়িক ফাইল থাকে কয়েক ঘণ্টা। ডিস্ক থাকে কয়েক বছর, আর অন্য মেশিনে রাখা লগ বা ব্যাকআপ আরও বেশি। তাই এই ক্রমেই কাজ করুন। RFC 3227 একে বলে order of volatility।'],
                ['Each step you take also changes the machine a little. Use tools from your own clean drive, not those on the suspicious computer. Write every action with the time. If you are not trained and it could go to court, take a photo of the screen, touch nothing and call someone who is.', 'আপনার প্রতিটি কাজেও মেশিনটি একটু একটু বদলায়। সন্দেহের কম্পিউটারের টুল নয়, নিজের পরিষ্কার drive-এর টুল ব্যবহার করুন। প্রতিটি কাজ সময়সহ লিখুন। আপনি যদি প্রশিক্ষিত না হন, আর ব্যাপারটি আদালতে যেতে পারে, তাহলে স্ক্রিনের ছবি তুলুন, কিছু ছোঁবেন না, আর প্রশিক্ষিত কাউকে ডাকুন।'],
            ],
            example: { code: `Order                              Lives for
1. memory, running programs        until power off
2. network connections             seconds to minutes
3. temporary files                 hours to days
4. disk                            years
5. logs on other machines          as long as the rule says
6. backups                         longest`,
                note: ['This is why "off the network, but power on" stands at the start of the response.', 'এ কারণেই শুরুতে বলা হয়, “নেটওয়ার্ক থেকে সরান, কিন্তু চালু রাখুন”।'] },
            mistakes: [['Copying the disk for four hours and only then thinking of the memory.', 'চার ঘণ্টা ধরে ডিস্ক কপি করে তারপর মেমোরির কথা মনে পড়া।'], ['Installing a new program on the suspicious disk. It overwrites deleted files.', 'সন্দেহের ডিস্কেই নতুন প্রোগ্রাম ইনস্টল করা। তাতে মুছে ফেলা ফাইলের জায়গা নষ্ট হয়।']],
            task: ['For your own laptop, write what you would collect in the first ten minutes, in which order, and with which tool.', 'নিজের ল্যাপটপের কথা ভেবে লিখুন, প্রথম দশ মিনিটে কী কী জোগাড় করতেন, কোন ক্রমে, আর কোন টুল দিয়ে।'], link: 'rfc',
            quiz: [
                { q: ['What do you collect first?', 'সবার আগে কী জোগাড় করবেন?'], right: ['Memory', 'মেমোরির তথ্য'], wrong: [['Backups', 'ব্যাকআপ'], ['The disk', 'ডিস্ক']], why: ['It is gone when the power goes.', 'বিদ্যুৎ গেলেই এটি হারিয়ে যায়।'] },
                { q: ['Why use tools from your own drive?', 'নিজের drive-এর টুল ব্যবহার করবেন কেন?'], right: ['Those on the machine may have been changed', 'ওই মেশিনের টুলগুলো হয়তো কেউ বদলে রেখেছে'], wrong: [['They are more beautiful', 'সেগুলো দেখতে সুন্দর'], ['The machine has none', 'মেশিনে কোনো টুল নেই']], why: ['A changed tool can hide the thief.', 'বদলে দেওয়া টুল চোরকে আড়াল করতে পারে।'] },
            ] },
        { id: 'hash-custody', title: ['A fingerprint, and who held it when', 'আঙুলের ছাপ, আর কখন কার হাতে ছিল'], min: 20,
            idea: [
                ['You never work on the original. Make an exact copy, an image, with a write blocker in between, so that nothing is written back. Then compute SHA-256 of the original and of the copy. Equal values show that every bit is the same. If somebody changes one letter later, the value no longer fits.', 'মূল জিনিসে কখনো কাজ করবেন না। মাঝখানে একটি write blocker রেখে হুবহু একটি কপি, মানে image বানান, যেন মূলটিতে কিছু লেখা না হয়। তারপর মূল আর কপি, দুটিরই SHA-256 বের করুন। মান এক হলে বোঝা যায় প্রতিটি bit একই। পরে কেউ একটি অক্ষর বদলালেও মান আর মিলবে না।'],
                ['The second half is people. The chain of custody is a list: what it is, who took it, when, from whom to whom, and where it was kept. One gap of a night is enough for the other side to ask, "Who had it then?" Both halves together make the evidence believable.', 'বাকি অর্ধেক হলো মানুষ। Chain of custody একটি তালিকা: জিনিসটি কী, কে নিয়েছেন, কখন, কার হাত থেকে কার হাতে গেছে, আর কোথায় রাখা ছিল। মাঝে এক রাতের হিসাব না থাকলেই অন্য পক্ষ জিজ্ঞেস করবে, “তখন এটি কার কাছে ছিল?” দুটি অংশ একসঙ্গে থাকলে তবেই প্রমাণ বিশ্বাসযোগ্য হয়।'],
            ],
            example: { code: `Item 7: laptop disk, serial 5CD-114, SHA-256 of the image: 3b1f...

14 Mar 09:20  taken by Tania from the desk of user karim
14 Mar 11:05  image made, original sealed, bag 0092
14 Mar 11:30  to the safe, room 4, received by Rafiq
18 Mar 10:00  image checked again: value is the same`,
                note: ['Four lines, no gap. The last one proves that nothing changed in the four days.', 'চারটি লাইন, মাঝে কোনো ফাঁক নেই। শেষ লাইনটি দেখায়, চার দিনে কিছুই বদলায়নি।'] },
            mistakes: [['Opening files on the original "only to look". That already changes times.', '“শুধু একটু দেখার জন্য” মূল ডিস্কের ফাইল খোলা। তাতেই ফাইলের সময় বদলে যায়।'], ['Writing the list afterwards, from memory.', 'তালিকাটি পরে মনে করে করে লেখা।']],
            task: ['Make an image of an old USB stick, compute both values, change one file in a copy and compare again. Write a custody list for it.', 'পুরোনো একটি USB stick-এর image বানান, দুটির মান বের করুন, একটি কপির ভেতরে একটি ফাইল বদলে আবার মেলান। তারপর এর জন্য কার হাতে কখন ছিল তার তালিকা লিখুন।'], link: 'autopsy',
            quiz: [
                { q: ['Two SHA-256 values are equal. What does it show?', 'দুটি SHA-256 মান একই। এতে কী বোঝা যায়?'], right: ['The copy is exactly like the original', 'কপিটি হুবহু মূলটির মতো'], wrong: [['The file is not dangerous', 'ফাইলটি বিপজ্জনক নয়'], ['The owner is known', 'মালিক কে তা জানা গেছে']], why: ['One changed letter would give another value.', 'একটি অক্ষর আলাদা হলেও মান আলাদা হতো।'] },
                { q: ['What does the chain of custody record?', 'Chain of custody-তে কী লেখা থাকে?'], right: ['Who had the evidence, and when', 'প্রমাণটি কখন কার কাছে ছিল'], wrong: [['The price of the laptop', 'ল্যাপটপের দাম'], ['The passwords', 'পাসওয়ার্ড']], why: ['A gap makes the evidence doubtful.', 'মাঝে ফাঁক থাকলে প্রমাণ নিয়ে সন্দেহ ওঠে।'] },
            ] },
        { id: 'artifacts', title: ['Traces that a system leaves by itself', 'সিস্টেম নিজেই যে চিহ্ন রেখে যায়'], min: 25,
            idea: [
                ['A computer writes a diary without being asked. Browser history, recently opened files, connected USB drives, programs that were started, deleted files in the bin. Such traces are called artifacts. Nobody made them as evidence, and that is why they are so useful.', 'কম্পিউটার না চাইতেই একটি ডায়েরি লিখে যায়। ব্রাউজারের history, কিছুদিন আগে খোলা ফাইল, কোন USB drive লাগানো হয়েছে, কোন প্রোগ্রাম চালানো হয়েছে, bin-এ থাকা মোছা ফাইল। এসব চিহ্নকে বলে artifact। প্রমাণ হিসেবে কেউ এগুলো বানায়নি, আর সে কারণেই এগুলো এত কাজের।'],
                ['Know where each one lives and what it really says. The Windows registry lists USB drives, Prefetch shows that a program ran, LNK files show which document was opened. But "the file was opened under the account of Karim" is not "Karim opened it". Somebody else may have sat there.', 'কোনটি কোথায় থাকে, আর আসলে কী বলে, দুটিই জানতে হবে। Windows-এর registry-তে থাকে USB drive-এর তালিকা, Prefetch দেখায় একটি প্রোগ্রাম চলেছিল, আর LNK ফাইল দেখায় কোন কাগজ খোলা হয়েছিল। তবে “Karim-এর অ্যাকাউন্ট থেকে ফাইলটি খোলা হয়েছে” আর “Karim ফাইলটি খুলেছেন” এক কথা নয়। চেয়ারে অন্য কেউও বসে থাকতে পারেন।'],
            ],
            example: { code: `Question                         Where to look (Windows)
Which USB drives were connected?  registry, USBSTOR
Was this program ever started?    Prefetch, for example TOOL.EXE-1A2B.pf
Which file was opened lately?     Recent folder, LNK files
Who logged in, when?              security log, 4624
What was deleted?                 $Recycle.Bin

On Linux: .bash_history, /var/log, journal, cron files`,
                note: ['Prefetch is often switched off on servers. No entry does not prove that nothing ran.', 'সার্ভারে Prefetch প্রায়ই বন্ধ থাকে। তাই সেখানে কিছু না পেলেই প্রমাণ হয় না যে কিছু চলেনি।'] },
            mistakes: [['Reading more private things than the case needs.', 'তদন্তে যতটুকু লাগে, তার চেয়ে বেশি ব্যক্তিগত জিনিস পড়া।'], ['Believing one artifact alone. Look for a second that says the same.', 'একটিমাত্র চিহ্ন দেখেই বিশ্বাস করা। একই কথা বলে এমন দ্বিতীয় একটি খুঁজুন।']],
            task: ['On your own Windows computer, find the last three USB drives and five recently opened files. Does it fit your memory?', 'নিজের Windows কম্পিউটারে শেষ তিনটি USB drive আর কিছুদিন আগে খোলা পাঁচটি ফাইল খুঁজে বের করুন। আপনার মনে থাকা কথার সঙ্গে কি মেলে?'], link: 'thmwinfor',
            quiz: [
                { q: ['What does a Prefetch file for a program show?', 'একটি প্রোগ্রামের Prefetch ফাইল থেকে কী বোঝা যায়?'], right: ['That the program was started here', 'প্রোগ্রামটি এই মেশিনে চালানো হয়েছিল'], wrong: [['Who sat at the desk', 'চেয়ারে কে বসে ছিলেন'], ['That it is a virus', 'এটি একটি ভাইরাস']], why: ['It says something about the machine, not about the person.', 'এটি মেশিনের কথা বলে, মানুষের কথা নয়।'] },
                { q: ['There is no Prefetch entry on a server. Did nothing run?', 'একটি সার্ভারে Prefetch-এ কিছু নেই। তাহলে কি কিছুই চলেনি?'], right: ['You cannot say, it is often switched off', 'বলা যায় না, সেখানে এটি প্রায়ই বন্ধ থাকে'], wrong: [['Right, nothing ran', 'হ্যাঁ, কিছুই চলেনি'], ['The disk is broken', 'ডিস্ক নষ্ট']], why: ['A missing trace is not proof.', 'চিহ্ন না থাকা কোনো প্রমাণ নয়।'] },
            ] },
        { id: 'timeline-facts', title: ['Build the timeline, keep facts and opinions apart', 'সময়রেখা বানান, তথ্য আর মত আলাদা রাখুন'], min: 25,
            idea: [
                ['Put all traces from all sources into one table, in one time zone, sorted by time. Suddenly the pieces talk to each other. The best questions come from gaps ("why is there nothing between 02:20 and 02:50?") and from overlaps ("how could she log in from two cities?").', 'সব উৎসের সব চিহ্ন একটি টেবিলে রাখুন, একই সময় অঞ্চলে, সময় ধরে সাজিয়ে। হঠাৎ টুকরোগুলো একে অন্যের সঙ্গে কথা বলতে শুরু করে। সবচেয়ে ভালো প্রশ্ন আসে ফাঁক থেকে (“02:20 থেকে 02:50 পর্যন্ত কিছু নেই কেন?”), আর একসঙ্গে পড়া ঘটনা থেকে (“একই সময়ে দুই শহর থেকে লগইন হলো কীভাবে?”)।'],
                ['In the report write two separate parts. Facts: what the data shows, with the source. Opinion: what you think it means, and how certain you are. Name other explanations too. A reader who does not share your opinion can then still use your facts.', 'রিপোর্টে দুটি আলাদা অংশ লিখুন। তথ্য: লগ বা ফাইল কী দেখায়, কোথা থেকে পেলেন তা-সহ। মত: আপনার মতে এর মানে কী, আর আপনি কতটা নিশ্চিত। অন্য কী কারণ হতে পারে, তা-ও লিখুন। তাহলে আপনার মত যিনি মানেন না, তিনিও তথ্যগুলো কাজে লাগাতে পারবেন।'],
            ],
            example: { code: `UTC     Source        Fact
20:10   VPN log       login of karim from 203.0.113.50
20:14   file server   1,900 files opened under this account
20:20   registry      USB drive "KINGSTON 64" connected
20:52   door system   badge of karim used, main door

Opinion: the login at 20:10 was probably not Karim himself,
because he came in at 20:52. Certainty: medium.
Other explanation: he gave his badge or password to someone.`,
                note: ['The word "probably" and the last line make the report honest and stronger.', '“সম্ভবত” শব্দটি আর শেষ লাইনটি রিপোর্টকে সৎ করে, আর তাতে সেটি আরও শক্তও হয়।'] },
            mistakes: [['Looking only for traces that fit your first idea.', 'শুধু নিজের প্রথম ধারণার সঙ্গে মেলে এমন চিহ্ন খোঁজা।'], ['Writing "Karim stole the files" when the data shows only an account.', 'তথ্যে শুধু একটি অ্যাকাউন্ট দেখা যায়, তবু “Karim ফাইল চুরি করেছেন” লিখে দেওয়া।']],
            task: ['Solve one free blue team lab. Hand in a timeline with at least ten lines, then half a page: facts, opinion, certainty, other explanations.', 'ফ্রি একটি blue team lab সমাধান করুন। অন্তত দশ লাইনের একটি সময়রেখা দিন, তারপর আধা পাতায় লিখুন: তথ্য, মত, কতটা নিশ্চিত, আর অন্য কী কারণ হতে পারে।'], link: 'cdef',
            quiz: [
                { q: ['Which sentence is a fact?', 'কোন বাক্যটি তথ্য?'], right: ['The account karim opened 1,900 files at 20:14 UTC', '20:14 UTC-তে karim অ্যাকাউন্ট থেকে ১,৯০০ ফাইল খোলা হয়েছে'], wrong: [['Karim wanted to sell the files', 'Karim ফাইলগুলো বিক্রি করতে চেয়েছিলেন'], ['Karim is not to be trusted', 'Karim-কে বিশ্বাস করা যায় না']], why: ['It names the source of the data and no intention.', 'এতে লগে যা আছে শুধু তা-ই বলা, কারও উদ্দেশ্য নয়।'] },
                { q: ['Nothing is logged between 02:20 and 02:50. What do you do?', '02:20 থেকে 02:50 পর্যন্ত লগে কিছুই নেই। কী করবেন?'], right: ['Ask why: a gap is also a clue', 'কারণ খুঁজব: ফাঁকও একটি সূত্র'], wrong: [['Skip it', 'বাদ দিয়ে এগোব'], ['Fill it with guesses', 'আন্দাজ দিয়ে ভরে দেব']], why: ['The log may have been stopped or deleted.', 'হয়তো লগ বন্ধ করা বা মুছে ফেলা হয়েছে।'] },
            ] },
    ],
});
