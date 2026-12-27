// Lessons of the video editing sector. Format: careers/sector-lessons.js.
SectorLessons.add('video-editing', {
    story: [
        { id: 'shot-sizes', title: ['Wide, medium, close', 'দূর থেকে, মাঝামাঝি, কাছ থেকে'], min: 20,
            idea: [
                ['Imagine a friend tells you about a tea stall. First: "a narrow lane in the rain". Then: "an old man pours tea". Then: "his hand shakes". That is a wide shot, a medium shot and a close-up. The wide one says where, the medium one says who does what, the close one says how it feels.', 'ধরুন এক বন্ধু আপনাকে একটি চায়ের দোকানের কথা বলছেন। প্রথমে: “বৃষ্টির মধ্যে সরু একটি গলি”। তারপর: “এক বৃদ্ধ চা ঢালছেন”। তারপর: “তাঁর হাত কাঁপছে”। এগুলোই হলো wide, medium আর close-up। দূরের শট বলে কোথায়, মাঝামাঝি শট বলে কে কী করছেন, কাছের শট বলে কেমন লাগছে।'],
                ['An editor can only join what differs. If two shots of the same person have nearly the same size, the cut looks like a mistake. So choose a clear step, for example from medium to close. When you film yourself, collect all three of each action. You will be thankful at the computer.', 'একজন এডিটর জোড়া দিতে পারেন শুধু আলাদা জিনিস। একই মানুষের দুটি শট প্রায় সমান মাপের হলে কাটটি ভুল মনে হয়। তাই স্পষ্ট ধাপ রাখুন, যেমন মাঝামাঝি থেকে কাছে। নিজে ভিডিও করলে প্রতিটি কাজের তিন রকম শটই নিন। এডিট করতে বসে নিজেকেই ধন্যবাদ দেবেন।'],
            ],
            example: { code: `Scene "The last customer"                 length
wide      lane, rain, one lamp            4 s   where are we?
medium    man wipes the counter           3 s   who, what?
close     two cups, one still full        2 s   something is wrong
medium    he looks at the clock           2 s
close     hand pours the full cup away    3 s   now we feel it
wide      lamp goes out                   4 s   the end`,
                note: ['No word is spoken in these 18 seconds, and still you know what happened.', '১৮ সেকেন্ডে একটি কথাও নেই, তবু বোঝা যায় কী হয়েছে।'] },
            mistakes: [['Filming everything from the same distance.', 'সবকিছু একই দূরত্ব থেকে ভিডিও করা।'], ['Using a close-up at once, before anybody knows where we are.', 'কোথায় আছি কেউ জানার আগেই কাছের শট দেখিয়ে দেওয়া।']],
            task: ['Film someone making tea in six shots with three sizes. Put them in order without sound, and ask a friend to tell you the story.', 'একজনের চা বানানো ছয়টি শটে, তিন মাপে ভিডিও করুন। শব্দ ছাড়া সাজান, আর একজন বন্ধুকে গল্পটি বলতে বলুন।'], link: 'shots',
            quiz: [
                { q: ['Which shot shows best that a hand is shaking?', 'হাত কাঁপছে, কোন শটে সবচেয়ে ভালো বোঝা যায়?'], right: ['A close-up', 'কাছের শট'], wrong: [['A wide shot', 'দূরের শট'], ['A shot of the sky', 'আকাশের শট']], why: ['Small things need to be big in the picture.', 'ছোট জিনিস দেখাতে হয় বড় করে।'] },
                { q: ['Two shots of one person are nearly the same size. How does the cut look?', 'একজনের দুটি শট প্রায় সমান মাপের। কাটটি কেমন লাগবে?'], right: ['Like a mistake', 'ভুলের মতো'], wrong: [['Very smooth', 'খুব মসৃণ'], ['Invisible', 'চোখেই পড়বে না']], why: ['The person seems to jump a little.', 'মনে হয় মানুষটি একটু লাফিয়ে উঠলেন।'] },
            ] },
        { id: 'sequence', title: ['Skip time without losing anyone', 'কাউকে না হারিয়ে সময় কমানো'], min: 20,
            idea: [
                ['Frying an egg takes four minutes, your viewer gives you ten seconds. Cut between different views of the same action: egg, pan, face, plate. Between two views nobody notices how much time has gone. The hand moves in shot one and arrives in shot two; the movement glues both together.', 'ডিম ভাজতে লাগে চার মিনিট, আর দর্শক দেন দশ সেকেন্ড। একই কাজের আলাদা আলাদা দিক দেখিয়ে কাটুন: ডিম, কড়াই, মুখ, থালা। দুই দিকের মাঝে কতটা সময় গেল কেউ টের পান না। প্রথম শটে হাত নড়তে শুরু করে, দ্বিতীয় শটে পৌঁছে যায়, আর ওই নড়াচড়াই দুটিকে জোড়া লাগায়।'],
                ['Two things must stay the same: direction and details. If someone walks to the right, they keep walking to the right, or they seem to turn back. Imagine a line between two speakers and stay with the camera on one side. And look at the glass: full, half, full again makes people laugh at the wrong place.', 'দুটি জিনিস একই থাকতে হবে: দিক আর খুঁটিনাটি। কেউ ডানে হাঁটলে পরের শটেও ডানেই হাঁটবেন, নইলে মনে হয় ফিরে যাচ্ছেন। দুজন কথা বললে তাঁদের মাঝে একটি রেখা কল্পনা করুন, আর ক্যামেরা রাখুন এক পাশেই। গ্লাসটিও দেখুন: ভরা, অর্ধেক, আবার ভরা হলে মানুষ ভুল জায়গায় হাসেন।'],
            ],
            example: { code: `Real time                         Film
00:00 takes egg                   0-2 s   close: egg on the edge
00:20 waits for the oil           cut away
02:10 egg in the pan              2-4 s   from above: it falls in
02:10-03:40 waits                 4-5 s   face, looks down, smells
03:50 puts it on a plate          5-8 s   wide: sits down with plate

4 minutes -> 8 seconds. The face covers a gap of 90 seconds.`,
                note: ['Always film a face or a detail to spare. It covers every gap.', 'সব সময় একটি মুখ বা ছোট একটি জিনিসের বাড়তি শট তুলে রাখুন। এটি যেকোনো ফাঁক ঢেকে দেয়।'] },
            mistakes: [['Using a dissolve for each gap in time.', 'সময় কমানোর প্রতিটি জায়গায় dissolve দেওয়া।'], ['Cutting before the movement has started or after it is over.', 'নড়াচড়া শুরু হওয়ার আগে বা শেষ হওয়ার পরে কাটা।']],
            task: ['Film how somebody packs a bag, five minutes of it. Tell it in twelve seconds with at least five shots and cut on movement.', 'একজন ব্যাগ গোছাচ্ছেন, পাঁচ মিনিট ভিডিও করুন। অন্তত পাঁচটি শটে, নড়াচড়ার ওপর কেটে, বারো সেকেন্ডে গল্পটি বলুন।'], link: 'language',
            quiz: [
                { q: ['Where does a cut hide best?', 'কাট সবচেয়ে ভালো লুকায় কোথায়?'], right: ['In the middle of a movement', 'নড়াচড়ার মাঝখানে'], wrong: [['When nothing moves', 'যখন কিছুই নড়ে না'], ['In a black picture', 'কালো পর্দায়']], why: ['The eye follows the movement and not the join.', 'চোখ নড়াচড়ার পেছনে ছোটে, জোড়ার দিকে তাকায় না।'] },
                { q: ['A person walks to the right, in the next shot to the left. What do viewers think?', 'একজন ডানে হাঁটছেন, পরের শটে বাঁয়ে। দর্শক কী ভাববেন?'], right: ['The person turned back', 'তিনি ফিরে যাচ্ছেন'], wrong: [['Time has passed', 'সময় কেটে গেছে'], ['Nothing', 'কিছুই না']], why: ['Direction on the screen means direction in the story.', 'পর্দার দিকই গল্পের দিক।'] },
            ] },
        { id: 'hook', title: ['A promise in the first seconds', 'প্রথম কয়েক সেকেন্ডের কথা দেওয়া'], min: 20,
            idea: [
                ['Nobody clicks to see your logo turn. They want to know: is this for me? So begin with a question, a result or a surprise. "This chair costs 200 taka and carries three people." Now they want to see the three people. That is the promise, and at the end they must be sitting there.', 'আপনার logo ঘুরছে, সেটা দেখতে কেউ ক্লিক করেন না। তাঁরা জানতে চান: এটা কি আমার জন্য? তাই শুরু করুন একটি প্রশ্ন, একটি ফল বা একটি চমক দিয়ে। “এই চেয়ারের দাম ২০০ টাকা, আর তিনজনের ভার নেয়।” এখন সবাই ওই তিনজনকে দেখতে চান। এটাই কথা দেওয়া, আর শেষে তিনজনকে সত্যিই বসতে হবে।'],
                ['Good stories go on asking. The pattern is simple: someone wants something, something stands in the way, therefore they try something else. Listen to your joints: "and then, and then" is boring; "but" and "therefore" pull forward. If you lie in the hook, you get the click once and never again.', 'ভালো গল্প প্রশ্ন করেই চলে। গল্পের ছকটি সহজ: কেউ কিছু চান, পথে কিছু একটা বাধা দেয়, তাই তিনি অন্যভাবে চেষ্টা করেন। জোড়াগুলো কান পেতে শুনুন: “তারপর, তারপর” একঘেয়ে, “কিন্তু” আর “তাই” গল্পকে সামনে টানে। শুরুতে মিথ্যা বললে ক্লিক পাবেন একবার, আর কখনো নয়।'],
            ],
            example: { code: `Weak    0:00 logo   0:05 "Hello everybody, welcome back"
        0:15 "today I want to talk a little about..."

Strong  0:00 three people sit down slowly on a bamboo chair
        0:02 "This chair cost 200 taka."
        0:05 "But the first one broke after a minute." (crack)
        0:08 "Therefore I changed one knot."
        ...
        1:40 the three sit, nobody falls.          promise kept`,
                note: ['The end is shown a little at the start. That does not spoil it, it creates the wish.', 'শুরুতেই শেষটা একটু দেখানো হলো। এতে মজা নষ্ট হয় না, বরং দেখার ইচ্ছা জাগে।'] },
            mistakes: [['Beginning with greetings, logo and "please subscribe".', 'সালাম, logo আর “সাবস্ক্রাইব করুন” দিয়ে শুরু করা।'], ['Promising a secret that never comes.', 'এমন রহস্যের কথা দেওয়া, যা আর কখনো বলা হয় না।']],
            task: ['Take an old video of yours and write three different openings of five seconds. Cut all three and ask five people which one they would go on watching.', 'নিজের পুরোনো একটি ভিডিওর জন্য পাঁচ সেকেন্ডের তিন রকম শুরু লিখুন। তিনটিই কাটুন, আর পাঁচজনকে জিজ্ঞেস করুন কোনটি তাঁরা দেখে যেতেন।'], link: 'story',
            quiz: [
                { q: ['Which opening is a hook?', 'কোনটি ভালো শুরু?'], right: ['"This chair cost 200 taka and carries three people."', '“এই চেয়ারের দাম ২০০ টাকা, আর তিনজনের ভার নেয়।”'], wrong: [['A turning logo with music', 'গানের সঙ্গে ঘুরতে থাকা logo'], ['"Hello, welcome back to my channel"', '“হ্যালো, আমার চ্যানেলে আবার স্বাগত”']], why: ['It creates a question in the head.', 'এতে মনে একটি প্রশ্ন জাগে।'] },
                { q: ['Which word pulls a story forward?', 'কোন শব্দ গল্পকে সামনে টানে?'], right: ['But', 'কিন্তু'], wrong: [['And then', 'তারপর'], ['Also', 'এছাড়া']], why: ['It brings trouble, and we want to see how it ends.', 'এতে ঝামেলা আসে, আর শেষে কী হলো জানতে ইচ্ছা করে।'] },
            ] },
        { id: 'a-roll-b-roll', title: ['The voice and the pictures', 'কথা আর তার ছবি'], min: 20,
            idea: [
                ['A-roll carries the meaning, often a person speaking. B-roll shows what they speak about: the hands, the workshop, the river. Build the story from the voice first, with eyes closed if you like. When it works as a radio piece, add pictures. Many beginners do the reverse and get a pretty music clip that says nothing.', 'A-roll গল্পের অর্থ বহন করে, প্রায়ই একজন মানুষের কথা। B-roll দেখায় তিনি কী নিয়ে বলছেন: হাত, কারখানা, নদী। আগে কথা দিয়ে গল্পটি গড়ুন, চাইলে চোখ বন্ধ করে শুনুন। রেডিওর মতো শুনেই যখন বোঝা যায়, তখন ছবি বসান। নতুনরা প্রায়ই উল্টোটা করেন, আর পান সুন্দর একটি গানের ভিডিও, যা কিছুই বলে না।'],
                ['The best B-roll adds something instead of repeating. He says "business is hard", and we see an empty shelf. Hide cuts with it, let faces return for the important sentence, and leave each picture long enough to be understood. Use only pictures you filmed, bought or may use freely, and note the source.', 'সেরা B-roll কথাটি শুধু আবার বলে না, নতুন কিছু যোগ করে। তিনি বলেন “ব্যবসা কঠিন”, আর আমরা দেখি একটি খালি তাক। কাট লুকাতে এটি ব্যবহার করুন, জরুরি কথাটির সময় মুখে ফিরুন, আর প্রতিটি ছবি বোঝার মতো সময় দিন। নিজের তোলা, কেনা বা অনুমতি থাকা ছবিই শুধু ব্যবহার করুন, আর উৎস লিখে রাখুন।'],
            ],
            example: { code: `Voice                                    Picture
"I opened this shop with my father."     old photo, slow
"We had forty customers a day."          busy street
"Then the bridge was built."             bridge, trucks drive past
"Now I sometimes wait until noon."       HIS FACE, no B-roll
(silence, 2 s)                           empty chair

B-roll list before filming: hands, tools, sign, street,
clock, photo, chair, door from inside and outside`,
                note: ['At the hardest sentence the picture stays with the face. Nothing you could show would be stronger.', 'সবচেয়ে কঠিন কথাটির সময় ছবি থাকে মুখের ওপর। এর চেয়ে জোরালো কিছু দেখানোর নেই।'] },
            mistakes: [['Covering the whole interview, so that we never meet the person.', 'পুরো সাক্ষাৎকার ঢেকে দেওয়া, ফলে মানুষটিকে আর চেনাই হয় না।'], ['Using any pretty drone shot that has nothing to do with the sentence.', 'কথার সঙ্গে সম্পর্ক নেই এমন যেকোনো সুন্দর drone শট বসানো।']],
            task: ['Interview a shopkeeper for five minutes and film ten details. Make one minute that also works with closed eyes.', 'একজন দোকানদারের পাঁচ মিনিটের সাক্ষাৎকার নিন, আর দশটি খুঁটিনাটি শট তুলুন। এক মিনিটের এমন ভিডিও বানান, যা চোখ বন্ধ করেও বোঝা যায়।'], link: 'pexels',
            quiz: [
                { q: ['What do you build first?', 'আগে কোনটি গড়বেন?'], right: ['The voice', 'কথার অংশ'], wrong: [['The effects', 'Effect'], ['The drone shots', 'Drone শট']], why: ['The meaning lies in the words.', 'অর্থটি থাকে কথায়।'] },
                { q: ['He says "business is hard". Which picture adds something?', 'তিনি বলেন “ব্যবসা কঠিন”। কোন ছবি নতুন কিছু যোগ করে?'], right: ['An empty shelf', 'খালি একটি তাক'], wrong: [['A sunset', 'সূর্যাস্ত'], ['The word "business"', '“ব্যবসা” শব্দটি']], why: ['It shows what hard means here.', 'এখানে কঠিন মানে কী, তা চোখে দেখা যায়।'] },
            ] },
    ],
    cutting: [
        { id: 'organise', title: ['Order first, then genius', 'আগে গোছানো, পরে প্রতিভা'], min: 20,
            idea: [
                ['The saddest message in this job is "media offline". Copy the camera card completely, check that the clips play, copy it to a second disk, and only then clear the card. Use the same folders for each project. The editing program stores only a list of cuts; if you move the files, it cannot find them.', 'এই পেশার সবচেয়ে দুঃখের বার্তা হলো “media offline”। ক্যামেরার কার্ড পুরোটা কপি করুন, clip চলে কি না দেখুন, দ্বিতীয় একটি ডিস্কেও কপি রাখুন, তারপরই কার্ড খালি করুন। প্রতিটি প্রজেক্টে একই রকম ফোল্ডার রাখুন। এডিটিং প্রোগ্রাম শুধু কাটের তালিকা রাখে, ফাইল সরালে আর খুঁজে পায় না।'],
                ['Then watch everything once and note the good places: time, what, how good. It feels slow, and it is the quickest hour of the project. If your computer stutters, let it make small copies called proxies. You edit the light ones, and at the export the program takes the originals again.', 'তারপর সব একবার দেখুন, আর ভালো জায়গাগুলো লিখে রাখুন: কোন সময়ে, কী আছে, কতটা ভালো। ধীর মনে হয়, অথচ পুরো প্রজেক্টের সবচেয়ে বেশি সময় বাঁচানো ঘণ্টা এটিই। কম্পিউটার আটকে আটকে চললে তাকে ছোট কপি বানাতে দিন, যাদের বলে proxy। আপনি এডিট করেন হালকাগুলোতে, আর export-এর সময় প্রোগ্রাম আবার আসল ফাইল নেয়।'],
            ],
            example: { code: `2026-12_tea-stall/
  01_footage/  card1/  card2/
  02_sound/    interview/  music/  licences.txt
  03_pictures/
  04_project/  tea-stall_v01  _v02  _v03
  05_export/   tea-stall_v03_16x9.mp4

Three copies:  computer, second disk, one in another place

Log   card1 C0012  02:10  "waited until noon"   ***  use
      card1 C0012  04:35  lorry in the sound    x`,
                note: ['licences.txt takes one minute. In a year nobody remembers where the song came from.', 'licences.txt লিখতে লাগে এক মিনিট। এক বছর পরে গানটি কোথা থেকে এসেছিল কারও মনে থাকে না।'] },
            mistakes: [['Editing directly from the memory card.', 'সরাসরি memory card থেকে এডিট করা।'], ['Calling versions "final", "final new" and "final final".', 'সংস্করণের নাম “final”, “final new” আর “final final” দেওয়া।']],
            task: ['Set up this folder tree as a template and sort an old project into it. Find the best ten moments and write them in a log.', 'এই ফোল্ডারগুলো টেমপ্লেট হিসেবে বানান, আর পুরোনো একটি প্রজেক্ট তার ভেতরে গুছিয়ে নিন। সেরা দশটি মুহূর্ত খুঁজে তালিকা করুন।'], link: 'resolve',
            quiz: [
                { q: ['When may you clear the camera card?', 'ক্যামেরার কার্ড কখন খালি করা যাবে?'], right: ['After two checked copies exist', 'পরীক্ষা করা দুটি কপি থাকলে'], wrong: [['Directly after filming', 'ভিডিও করার পরপরই'], ['When the copy has begun', 'কপি শুরু হলেই']], why: ['Footage cannot be filmed twice.', 'একই মুহূর্ত দুবার তোলা যায় না।'] },
                { q: ['What is a proxy?', 'Proxy কী?'], right: ['A light copy for smooth editing', 'সহজে এডিটের জন্য হালকা কপি'], wrong: [['The final film', 'চূড়ান্ত ভিডিও'], ['A backup', 'Backup']], why: ['The export uses the originals.', 'Export-এ আসল ফাইলই ব্যবহার হয়।'] },
            ] },
        { id: 'rough-to-fine', title: ['Ugly first, beautiful last', 'আগে এলোমেলো, শেষে সুন্দর'], min: 20,
            idea: [
                ['Do not polish the first ten seconds for two days, for tomorrow you may delete them. Work in passes. First all usable parts in order, far too long. Then the rough cut: does the story work? Then the fine cut, frame by frame. Then you say "picture lock": no length changes any more. Only now sound, colour and titles.', 'প্রথম দশ সেকেন্ড দুই দিন ধরে ঘষামাজা করবেন না, কালই হয়তো সেটি বাদ যাবে। ধাপে ধাপে কাজ করুন। প্রথমে কাজে লাগার মতো সব অংশ পরপর, অনেক লম্বা হলেও। তারপর rough cut: গল্পটি কি দাঁড়ায়? তারপর fine cut, frame ধরে ধরে। এরপর বলুন “picture lock”: দৈর্ঘ্য আর বদলাবে না। তবেই শব্দ, রং আর শিরোনাম।'],
                ['After each pass sleep one night and watch the whole film without stopping, pen in hand. Where did you look at the clock? There something is too long. Most films get better when you remove the first and the last sentence of every scene. Save a new version before you delete much.', 'প্রতি ধাপের পরে এক রাত ঘুমিয়ে নিন, তারপর কলম হাতে পুরো ভিডিও না থামিয়ে দেখুন। কোথায় ঘড়ির দিকে তাকালেন? সেখানেই কিছু একটা বেশি লম্বা। প্রতিটি দৃশ্যের প্রথম আর শেষ বাক্য বাদ দিলে বেশির ভাগ ভিডিওই ভালো হয়। বেশি কিছু মোছার আগে নতুন একটি সংস্করণ সেভ করুন।'],
            ],
            example: { code: `Film of 3 minutes                Length    Question
all good parts                   14:20     what do we have?
rough cut                         5:10     is the order right?
second rough cut                  3:40     what can go?
fine cut                          3:02     does each join work?
PICTURE LOCK
sound                                      do I understand each word?
colour                                     do the shots match?
titles, captions, export                   is every name right?`,
                note: ['If the length changes after the lock, sound and captions must be moved again. That is why we lock.', 'Lock-এর পরে দৈর্ঘ্য বদলালে শব্দ আর caption আবার সরাতে হয়। এই কারণেই lock করা।'] },
            mistakes: [['Adding effects to a story that does not work yet.', 'গল্প না দাঁড়াতেই effect বসানো।'], ['Keeping a shot because it was hard to film.', 'তুলতে কষ্ট হয়েছে বলেই একটি শট রেখে দেওয়া।']],
            task: ['Take ten minutes of material and make only a rough cut in one hour. Watch it the next day and write five changes before touching anything.', 'দশ মিনিটের ভিডিও নিয়ে এক ঘণ্টায় শুধু একটি rough cut বানান। পরদিন দেখুন, আর কিছু ছোঁয়ার আগে পাঁচটি বদল লিখুন।'], link: 'premiere',
            quiz: [
                { q: ['When does colour work begin?', 'রঙের কাজ কখন শুরু হয়?'], right: ['After picture lock', 'Picture lock-এর পরে'], wrong: [['Before the rough cut', 'Rough cut-এর আগে'], ['While copying', 'কপি করার সময়']], why: ['Otherwise you colour shots that will be deleted.', 'নইলে এমন শটও রং করবেন, যা পরে বাদ যাবে।'] },
                { q: ['You looked at the clock at minute two. What does it tell you?', 'দুই মিনিটের মাথায় আপনি ঘড়ি দেখলেন। এতে কী বোঝা যায়?'], right: ['That part is too long', 'ওই অংশটি বেশি লম্বা'], wrong: [['The clock is wrong', 'ঘড়িটি ভুল'], ['More music is needed', 'আরও গান লাগবে']], why: ['If you are bored, others already left.', 'আপনারই একঘেয়ে লাগলে অন্যরা তো আগেই চলে গেছেন।'] },
            ] },
        { id: 'pauses-jump-cuts', title: ['Which silence stays?', 'কোন নীরবতাটি থাকবে?'], min: 20,
            idea: [
                ['People breathe, search for words, say "umm". Much of it can go, and the talk gets clear. But not every silence is dead. Before "and then he never came back" two seconds are worth gold. Ask: does this pause think, or does it only wait? The programs that remove silences by themselves do not know the difference.', 'মানুষ দম নেন, শব্দ খোঁজেন, “উমম” বলেন। এর অনেকটাই বাদ দেওয়া যায়, তাতে কথা পরিষ্কার হয়। কিন্তু সব নীরবতা মৃত নয়। “তারপর তিনি আর ফিরে আসেননি”, এই কথার আগের দুই সেকেন্ড সোনার মতো দামি। জিজ্ঞেস করুন: এই থামাটুকু কি ভাবছে, নাকি শুধু অপেক্ষা করছে? যে প্রোগ্রাম নিজে নিজে নীরবতা মোছে, সে এই তফাত জানে না।'],
                ['When you cut something out, the head jumps. This is a jump cut. Hide it with B-roll, change the size to about 120 percent, or do it openly and quickly as many online videos do. And be fair: never put together an answer that the person did not give. Shortening is allowed, twisting is not.', 'মাঝখান থেকে কেটে ফেললে মাথাটি লাফিয়ে ওঠে। একে বলে jump cut। B-roll দিয়ে ঢাকুন, পরের অংশটি প্রায় ১২০ শতাংশ বড় করুন, কিংবা অনলাইনের অনেক ভিডিওর মতো খোলাখুলি আর দ্রুত করুন। আর সৎ থাকুন: মানুষটি যে উত্তর দেননি, জোড়া দিয়ে তা বানাবেন না। ছোট করা চলে, কথা ঘোরানো চলে না।'],
            ],
            example: { code: `Raw 21 s   "So, umm, I, I started in, what was it, 2009,
            with one machine. (2 s) My brother left that year."

Cut  9 s   "I started in 2009 | with one machine. (2 s)
            My brother left that year."

first join   B-roll: the machine
second       face at 120 percent
the 2 s      stay: he is thinking of his brother

Zoom from 1080 out of a 4K film: 120 percent costs nothing.
Zoom from 1080 out of a 1080 film: a little softer.`,
                note: ['12 seconds shorter, and not one fact has changed.', '১২ সেকেন্ড ছোট হলো, অথচ একটি তথ্যও বদলায়নি।'] },
            mistakes: [['Removing every breath, so that the person talks like a machine.', 'প্রতিটি দম কেটে ফেলা, ফলে মানুষটি যন্ত্রের মতো কথা বলেন।'], ['Zooming from 100 to 103. That looks like an accident.', '১০০ থেকে ১০৩ শতাংশে zoom করা। দেখে মনে হয় ভুলে হয়েছে।']],
            task: ['Record yourself speaking freely for one minute. Cut it to 35 seconds, keep exactly one long pause, and explain why that one.', 'নিজের এক মিনিটের খোলামেলা কথা রেকর্ড করুন। কেটে ৩৫ সেকেন্ড করুন, লম্বা থামা রাখুন ঠিক একটি, আর কেন সেটিই রাখলেন বলুন।'], link: 'premiere',
            quiz: [
                { q: ['Which pause do you keep?', 'কোন থামাটুকু রাখবেন?'], right: ['The one before the hardest sentence', 'সবচেয়ে কঠিন কথাটির আগেরটি'], wrong: [['The one while looking for a date', 'তারিখ মনে করার সময়েরটি'], ['All of them', 'সব কটিই']], why: ['It gives the sentence weight.', 'এতে কথাটির ওজন বাড়ে।'] },
                { q: ['How can you hide a jump cut?', 'Jump cut কীভাবে ঢাকা যায়?'], right: ['With B-roll over the join', 'জোড়ার ওপর B-roll দিয়ে'], wrong: [['With a louder voice', 'আওয়াজ বাড়িয়ে'], ['With a zoom of 2 percent', '২ শতাংশ zoom দিয়ে']], why: ['We look at something else while the head jumps.', 'মাথা লাফানোর সময় আমরা অন্য কিছু দেখি।'] },
            ] },
        { id: 'j-l-cut', title: ['Hear it before you see it', 'দেখার আগে শোনা'], min: 20,
            idea: [
                ['In life you hear the train before you see it. Do the same: let the sound of the next scene start under the last picture. On the timeline this has the shape of a J. The other way round, when a voice goes on while we already see the listener, it is an L. Hard cuts of picture and sound together feel like a slide show.', 'বাস্তবে ট্রেন দেখার আগে তার শব্দ শোনা যায়। ভিডিওতেও তাই করুন: আগের ছবি থাকতেই পরের দৃশ্যের শব্দ শুরু হোক। Timeline-এ এর চেহারা J অক্ষরের মতো। উল্টোটা হলে, অর্থাৎ কথা চলছে আর আমরা শ্রোতাকে দেখছি, সেটি L। ছবি আর শব্দ একসঙ্গে কাটলে মনে হয় slide show চলছে।'],
                ['In a talk between two people, do not always show who speaks. The face of the person who listens often tells more. Start with 10 to 20 frames of overlap and move by feeling. To do it, unlink picture and sound, or drag only the edge of one, and check afterwards that the lips still match.', 'দুজনের আলাপে সব সময় যিনি বলছেন তাঁকে দেখাবেন না। যিনি শুনছেন, তাঁর মুখ প্রায়ই বেশি কথা বলে। শুরুতে ১০ থেকে ২০ frame আগে-পরে রাখুন, তারপর নিজের কানে মেলান। এর জন্য ছবি আর শব্দের জোড়া খুলে নিন, বা শুধু একটির কিনারা টানুন, আর শেষে দেখুন ঠোঁটের সঙ্গে কথা মিলছে কি না।'],
            ],
            example: { code: `J-cut        picture  |  mother in the kitchen |  station      |
             sound    |  pan          | train, voices ........|
                                      ^ train starts 1 s earlier

L-cut        picture  |  daughter speaks | mother listens      |
             sound    |  "I am leaving tomorrow, mother." ...  |
                                         ^ her voice goes on

25 frames = 1 second here, so 15 frames = 0.6 s`,
                note: ['In the second one the news lands on the mother\'s face, exactly while the word "tomorrow" is spoken.', 'দ্বিতীয়টিতে খবরটি এসে পড়ে মায়ের মুখে, ঠিক “কালকে” কথাটি বলার সময়।'] },
            mistakes: [['Cutting to the speaker at each single sentence, like at a tennis match.', 'টেনিস খেলার মতো প্রতি বাক্যে বক্তার দিকে কাটা।'], ['Shifting the sound and forgetting to bring the lips back together.', 'শব্দ সরিয়ে পরে ঠোঁটের সঙ্গে মেলাতে ভুলে যাওয়া।']],
            task: ['Take a scene of two people talking. Make one version with straight cuts and one with J- and L-cuts. Play both to someone and ask which feels more real.', 'দুজনের কথা বলার একটি দৃশ্য নিন। একটি সংস্করণ সোজা কাটে, আরেকটি J আর L কাটে বানান। কাউকে দুটিই দেখিয়ে জিজ্ঞেস করুন কোনটি বেশি সত্যি লাগে।'], link: 'resolve',
            quiz: [
                { q: ['The sound of the next scene starts early. What is it called?', 'পরের দৃশ্যের শব্দ আগে শুরু হয়। একে কী বলে?'], right: 'J-cut', wrong: ['L-cut', 'Jump cut'], why: ['The sound reaches out to the left, like the foot of a J.', 'শব্দটি বাঁ দিকে বেরিয়ে থাকে, J অক্ষরের পায়ের মতো।'] },
                { q: ['At 25 frames per second, how long are 15 frames?', 'সেকেন্ডে ২৫ frame হলে ১৫ frame কতক্ষণ?'], right: ['0.6 seconds', '০.৬ সেকেন্ড'], wrong: [['1.5 seconds', '১.৫ সেকেন্ড'], ['15 seconds', '১৫ সেকেন্ড']], why: ['15 divided by 25.', '১৫-কে ২৫ দিয়ে ভাগ করলেই পাওয়া যায়।'] },
            ] },
    ],
    sound: [
        { id: 'decibels', title: ['Zero is the ceiling', 'শূন্য হলো ছাদ'], min: 20,
            idea: [
                ['Digital sound is measured downwards from 0. A good voice has its peaks around -12 to -6. Whoever goes above 0 hits the ceiling: the wave is cut off flat and crackles, and no filter brings it back. So record a little too quietly rather than too loudly; that can be raised later.', 'ডিজিটাল শব্দ মাপা হয় শূন্য থেকে নিচের দিকে। ভালো রেকর্ড করা কথার সবচেয়ে জোরালো জায়গাগুলো থাকে -12 থেকে -6-এর কাছাকাছি। শূন্যের ওপরে গেলে মাথা ছাদে ঠেকে: ঢেউ সমান হয়ে কেটে যায়, শব্দ ফেটে যায়, আর কোনো ফিল্টারে তা ফেরে না। তাই রেকর্ডে একটু বেশি জোরের চেয়ে একটু কম জোর ভালো, পরে বাড়ানো যায়।'],
                ['Decibels are steps of feeling, not of counting: 6 less is half the wave, 20 less is a tenth. Peak tells you about the ceiling. How loud it feels over time is measured in LUFS. Video sites turn loud films down to their own level, so shouting brings no advantage. Read the current value in their help pages.', 'Decibel গোনার নয়, অনুভবের ধাপ: ৬ কমালে ঢেউ অর্ধেক, ২০ কমালে দশ ভাগের এক ভাগ। Peak বলে ছাদ কত দূরে। আর পুরো সময় ধরে কতটা জোরালো লাগে, তা মাপা হয় LUFS-এ। ভিডিও সাইটগুলো বেশি জোরালো ভিডিও নিজেদের মাপে নামিয়ে দেয়, তাই চেঁচিয়ে লাভ নেই। এখনকার সংখ্যাটি তাদের সাহায্য পাতায় দেখে নিন।'],
            ],
            example: { code: `Level     size of the wave      meaning
  0       1.00                  ceiling, never go above
 -6       0.50                  loudest place of a voice
-12       0.25                  normal peaks of a voice
-20       0.10
-26       0.05                  music under a voice
-60       0.001                 nearly silence

10 ^ (-20 / 20) = 0.1           10 ^ (-6 / 20) = 0.501`,
                note: ['The table explains why music at -26 is still audible, although the number looks tiny.', 'টেবিলটি দেখলে বোঝা যায় -26-এর গানও কেন শোনা যায়, সংখ্যাটি ছোট মনে হলেও।'] },
            mistakes: [['Judging the level by your own speakers. Look at the meter.', 'নিজের স্পিকার শুনে মাত্রা ঠিক করা। মিটারের দিকে তাকান।'], ['Letting the camera set the level automatically. It turns up the noise in each pause.', 'ক্যামেরাকে নিজে নিজে মাত্রা ঠিক করতে দেওয়া। প্রতিটি থামার সময় সে শোঁ শোঁ শব্দ বাড়িয়ে দেয়।']],
            task: ['Record one sentence at three distances from the microphone and look at the peaks. Which one has the clearest voice and still room to 0?', 'মাইক্রোফোন থেকে তিন দূরত্বে একই বাক্য রেকর্ড করুন আর peak দেখুন। কোনটিতে কথা সবচেয়ে পরিষ্কার, আবার শূন্য পর্যন্ত জায়গাও আছে?'], link: 'audacity',
            quiz: [
                { q: ['A recording crackles because it went above 0. Can you repair it well?', 'শূন্যের ওপরে যাওয়ায় রেকর্ড ফেটে গেছে। ভালোভাবে সারানো যাবে?'], right: ['No, record it again', 'না, আবার রেকর্ড করতে হবে'], wrong: [['Yes, make it quieter', 'হ্যাঁ, শব্দ কমালেই হবে'], ['Yes, add music', 'হ্যাঁ, গান দিলেই হবে']], why: ['The top of the wave is lost.', 'ঢেউয়ের মাথাটুকু হারিয়ে গেছে।'] },
                { q: ['How big is the wave at -20 compared with 0?', '০-এর তুলনায় -20-তে ঢেউ কত বড়?'], right: ['A tenth', 'দশ ভাগের এক ভাগ'], wrong: [['A half', 'অর্ধেক'], ['A twentieth', 'বিশ ভাগের এক ভাগ']], why: ['Every 20 decibels are a factor of ten.', 'প্রতি ২০ decibel মানে দশ গুণের তফাত।'] },
            ] },
        { id: 'speech-first', title: ['The voice is the guest of honour', 'কথাই প্রধান অতিথি'], min: 20,
            idea: [
                ['Set the voice first, alone, until each word is clear. Then bring up the music until you notice it, and take it a little lower again. The accessibility guide of the web advises about 20 decibels between voice and background. People with weak hearing, a cheap phone or a loud bus will thank you.', 'আগে শুধু কথাটুকু ঠিক করুন, যতক্ষণ না প্রতিটি শব্দ পরিষ্কার শোনা যায়। তারপর গান বাড়ান যতক্ষণ না টের পান, এরপর আবার একটু কমান। ওয়েবের accessibility নির্দেশিকা কথা আর পেছনের শব্দের মাঝে প্রায় ২০ decibel তফাত রাখতে বলে। যাঁরা কানে কম শোনেন, সস্তা ফোন চালান বা ভিড়ের বাসে আছেন, তাঁরা আপনাকে ধন্যবাদ দেবেন।'],
                ['In gaps without speech the music may rise. This is ducking: down when someone talks, up again afterwards. Let it move over half a second, otherwise it pumps. Prefer music without singing under speech, for two voices fight. And check the licence; a song from the radio is not free because it is short.', 'যেখানে কথা নেই, সেখানে গান একটু বাড়তে পারে। একেই বলে ducking: কথা এলে নামে, শেষ হলে আবার ওঠে। আধা সেকেন্ড ধরে বদলাতে দিন, নইলে শব্দ ধাক্কা দেয়। কথার নিচে গান দিলে গায়কের কণ্ঠ ছাড়া সুর নিন, কারণ দুটি কণ্ঠ একে অন্যের সঙ্গে লড়ে। আর লাইসেন্স দেখুন, রেডিওর গান ছোট করে নিলেই বিনা মূল্যে হয়ে যায় না।'],
            ],
            example: { code: `               voice    music    difference
intro           -       -16
he speaks      -10      -30      20          clear
pause 3 s       -       -18                  up in 0.5 s
he speaks      -10      -30      20          down 0.3 s before
street noise   -10      -34      24          stays, but far away

Test   phone speaker, half volume, kitchen tap running:
       write down what he says. All words?`,
                note: ['The music goes down before he speaks. If it starts together with him, the first word drowns.', 'তিনি কথা শুরু করার একটু আগেই গান নামে। একসঙ্গে নামলে প্রথম শব্দটি ডুবে যায়।'] },
            mistakes: [['Mixing only with good headphones.', 'শুধু ভালো হেডফোনে শুনে শব্দ মেলানো।'], ['Using music in every second of the film. Silence is a sound too.', 'ভিডিওর প্রতি সেকেন্ডে গান রাখা। নীরবতাও একটি শব্দ।']],
            task: ['Put music under one minute of speech with 6, 12 and 20 decibels of difference. Play them on a phone in a noisy room. From which one can somebody repeat every sentence?', 'এক মিনিটের কথার নিচে ৬, ১২ আর ২০ decibel তফাতে গান বসান। কোলাহলের ঘরে ফোনে বাজান। কোনটি শুনে একজন প্রতিটি বাক্য আবার বলতে পারেন?'], link: 'speech',
            quiz: [
                { q: ['The voice is at -10. Where should the music be under it?', 'কথা আছে -10-এ। নিচের গান কোথায় থাকবে?'], right: ['Around -30', 'প্রায় -30-এ'], wrong: [['Around -8', 'প্রায় -8-এ'], ['At -10 as well', 'সেও -10-এ']], why: ['20 decibels less than the voice.', 'কথার চেয়ে ২০ decibel কম।'] },
                { q: ['When does ducking begin?', 'Ducking কখন শুরু হবে?'], right: ['A little before the first word', 'প্রথম শব্দের একটু আগে'], wrong: [['After the first sentence', 'প্রথম বাক্যের পরে'], ['At the end of the film', 'ভিডিওর শেষে']], why: ['Then the first word is heard clearly.', 'তাহলে প্রথম শব্দটিও পরিষ্কার শোনা যায়।'] },
            ] },
        { id: 'noise', title: ['Clean gently', 'আলতো হাতে পরিষ্কার'], min: 20,
            idea: [
                ['A ceiling fan, a fridge, the street: the microphone hears all of it. If you raise a quiet voice by 15 decibels, the fan rises by 15 too. So the best noise reduction happens before: switch off the fan, bring the microphone close, hang blankets, and record ten seconds of the empty room.', 'সিলিং ফ্যান, ফ্রিজ, রাস্তা, মাইক্রোফোন সবই শোনে। আস্তে রেকর্ড করা কথা ১৫ decibel বাড়ালে ফ্যানের শব্দও ১৫ বাড়ে। তাই শব্দ পরিষ্কারের সেরা কাজটি হয় আগেই: ফ্যান বন্ধ করুন, মাইক্রোফোন কাছে আনুন, কম্বল ঝোলান, আর খালি ঘরের দশ সেকেন্ড শব্দ রেকর্ড করে রাখুন।'],
                ['At the computer cut the deep rumble first, below about 80 hertz, where no voice lives. Then reduce steady noise a little: 6 to 10 decibels, not all. If the voice begins to gurgle, go back. New AI cleaners can do wonders and can also swallow the ends of words, so compare with the original.', 'কম্পিউটারে আগে গভীর গুড়গুড় শব্দ কাটুন, প্রায় ৮০ hertz-এর নিচে, যেখানে মানুষের কণ্ঠ থাকে না। তারপর একটানা শব্দটি একটু কমান: ৬ থেকে ১০ decibel, পুরোটা নয়। কথা গড়গড় করতে শুরু করলে পিছিয়ে আসুন। নতুন AI টুলে চমৎকার কাজ হয়, আবার শব্দের শেষ অংশ গিলেও ফেলে, তাই আসলটির সঙ্গে মিলিয়ে শুনুন।'],
            ],
            example: { code: `Chain for a voice                 example values
1 cut the deep part               below 80 Hz
2 reduce steady noise             8 dB, not 30
3 make it even (compressor)       ratio 3 : 1
4 raise the level                 peaks at -6

Joins    the room tone lies under all cuts, so the
         background never disappears for a moment

Order matters: raise first and clean later = cleaning loud noise`,
                note: ['The ten seconds of the empty room are the glue. Total silence between two sentences sounds like a fault.', 'খালি ঘরের ওই দশ সেকেন্ডই আঠার কাজ করে। দুই বাক্যের মাঝে পুরো নিস্তব্ধতা শুনলে মনে হয় ভিডিও নষ্ট।'] },
            mistakes: [['Turning noise reduction to the maximum until the person sounds like under water.', 'Noise কমানোর মান সর্বোচ্চ করা, ফলে মনে হয় মানুষটি পানির নিচে কথা বলছেন।'], ['Recording with the phone two metres away.', 'দুই মিটার দূরে ফোন রেখে রেকর্ড করা।']],
            task: ['Record with the fan on, at two metres and at 20 centimetres. Clean both in Audacity and hear which one needed less repair.', 'ফ্যান চালিয়ে দুই মিটার আর ২০ সেন্টিমিটার দূর থেকে রেকর্ড করুন। দুটিই Audacity-তে পরিষ্কার করুন, আর শুনুন কোনটিতে কম কাজ লাগল।'], link: 'audacity',
            quiz: [
                { q: ['You raise a quiet voice by 15 dB. What happens to the fan?', 'আস্তে বলা কথা ১৫ dB বাড়ালেন। ফ্যানের শব্দের কী হবে?'], right: ['It rises by 15 dB too', 'সেটিও ১৫ dB বাড়বে'], wrong: [['It disappears', 'মিলিয়ে যাবে'], ['It stays the same', 'আগের মতোই থাকবে']], why: ['Both are in the same recording.', 'দুটি শব্দ তো একই রেকর্ডে।'] },
                { q: ['What is the ten seconds of empty room for?', 'খালি ঘরের দশ সেকেন্ডের শব্দ কী কাজে লাগে?'], right: ['To fill the gaps between cuts', 'কাটের মাঝের ফাঁক ভরতে'], wrong: [['As the title music', 'শিরোনামের গান হিসেবে'], ['To test the battery', 'ব্যাটারি পরীক্ষা করতে']], why: ['Then the background stays the same everywhere.', 'তাহলে পেছনের শব্দ সবখানে একই থাকে।'] },
            ] },
    ],
    colour: [
        { id: 'white-balance', title: ['Is the shirt really white?', 'শার্টটি কি সত্যিই সাদা?'], min: 20,
            idea: [
                ['Your brain corrects light all day: a white shirt seems white in the morning, under a lamp and in the shade. The camera does not. A lamp gives orange, shade gives blue. So before any style look for something that should be grey or white, and move temperature and tint until it is.', 'আপনার মস্তিষ্ক সারা দিন আলো ঠিক করে নেয়: সাদা শার্ট সকালে, বাতির নিচে, ছায়ায়, সবখানেই সাদা মনে হয়। ক্যামেরা তা করে না। বাতির আলোয় সব কমলা, ছায়ায় সব নীল। তাই কোনো style দেওয়ার আগে এমন কিছু খুঁজুন যা ধূসর বা সাদা হওয়ার কথা, আর temperature ও tint নাড়ুন যতক্ষণ না তা হয়।'],
                ['Now correct in a fixed order: white balance, brightness, contrast, then the strength of colours. Correction means "true", grading means "with a mood", and correction comes first. A sunset may stay orange. The question is not whether white is white, but whether the viewer believes the light.', 'এবার নির্দিষ্ট ক্রমে ঠিক করুন: white balance, উজ্জ্বলতা, contrast, তারপর রঙের জোর। Correction মানে “সত্যি দেখানো”, grading মানে “মেজাজ দেওয়া”, আর correction আগে। সূর্যাস্ত কমলা থাকতেই পারে। প্রশ্নটি সাদা সাদা হলো কি না তা নয়, দর্শক আলোটি বিশ্বাস করেন কি না।'],
            ],
            example: { code: `Grey card in the picture       R    G    B
as filmed under a lamp        150  128   96    too warm
temperature to the blue side  131  128  124    nearly
tint a little                 128  128  128    neutral

Order   1 white balance   2 exposure   3 contrast
        4 saturation      5 skin       6 only now the mood

One lamp, one window: two lights. Decide who matters: the face.`,
                note: ['Equal numbers for red, green and blue mean grey. You need not trust your eyes.', 'লাল, সবুজ আর নীলের সংখ্যা সমান হলে রংটি ধূসর। তখন চোখের ওপর ভরসা করতে হয় না।'] },
            mistakes: [['Laying a ready-made filter over a wrong white balance.', 'ভুল white balance-এর ওপর তৈরি filter বসানো।'], ['Leaving the camera on automatic. It changes the colour in the middle of the shot.', 'ক্যামেরা automatic-এ রাখা। শটের মাঝখানেই রং বদলে যায়।']],
            task: ['Film a white paper under a lamp, at the window and outside. Correct all three until the paper looks the same.', 'একটি সাদা কাগজ বাতির নিচে, জানালার পাশে আর বাইরে ভিডিও করুন। তিনটিই ঠিক করুন, যতক্ষণ না কাগজটি একই রকম দেখায়।'], link: 'resolve',
            quiz: [
                { q: ['A grey card shows R 150, G 128, B 96. What is the picture like?', 'ধূসর কার্ডে R 150, G 128, B 96 দেখাচ্ছে। ছবিটি কেমন?'], right: ['Too warm', 'বেশি উষ্ণ, কমলা ভাব'], wrong: [['Too blue', 'বেশি নীল'], ['Correct', 'ঠিক আছে']], why: ['Red is too high and blue too low.', 'লাল বেশি, নীল কম।'] },
                { q: ['What comes first?', 'কোনটি আগে করবেন?'], right: ['Correction', 'রং ঠিক করা (correction)'], wrong: [['A mood filter', 'মেজাজের filter'], ['Titles', 'শিরোনাম']], why: ['A mood on a wrong basis looks different in each shot.', 'ভিত ভুল হলে একই মেজাজ একেক শটে একেক রকম লাগে।'] },
            ] },
        { id: 'scopes', title: ['Trust the graph, not the screen', 'পর্দা নয়, গ্রাফে ভরসা রাখুন'], min: 25,
            idea: [
                ['Look at a red wall for two minutes and white turns green. Besides, every screen is different. Scopes show the real values. The waveform draws the picture from left to right: low is dark, high is bright. If the line sticks to the bottom, the shadows are gone; if it sticks to the top, the sky is only white.', 'দুই মিনিট লাল দেয়ালের দিকে তাকিয়ে থাকলে সাদা জিনিসও সবজে লাগে। তার ওপর প্রতিটি পর্দা আলাদা। Scope দেখায় আসল মান। Waveform ছবিটি বাঁ থেকে ডানে আঁকে: নিচে মানে গাঢ়, ওপরে মানে উজ্জ্বল। দাগ একদম তলায় লেগে থাকলে ছায়ার খুঁটিনাটি গেছে, একদম মাথায় লেগে থাকলে আকাশ শুধুই সাদা।'],
                ['The RGB parade shows three such graphs, red, green and blue. If the blue one is higher in the bright parts, your white is bluish. Use this to match two cameras: put both pictures side by side, bring the darkest and brightest places to the same height, then the middle. The eye judges only at the end.', 'RGB parade এমন তিনটি গ্রাফ দেখায়: লাল, সবুজ আর নীল। উজ্জ্বল অংশে নীলটি উঁচু হলে আপনার সাদা নীলচে। দুই ক্যামেরা মেলাতে এটি কাজে লাগান: দুটি ছবি পাশাপাশি রাখুন, সবচেয়ে গাঢ় আর সবচেয়ে উজ্জ্বল জায়গা একই উচ্চতায় আনুন, তারপর মাঝখানটা। চোখ বিচার করবে সবার শেষে।'],
            ],
            example: { code: `Waveform, 0 to 100          Camera A     Camera B    B after
darkest place (hair)            6            14           6
brightest (white cup)          88            76          88
face, bright side              62            60          63

1 shadows down   14 -> 6
2 highlights up  76 -> 88
3 middle         look at the face
Then the parade: B has blue 5 higher in the cup -> lower it`,
                note: ['Three points are enough: dark, bright, face. Nobody compares the rest.', 'তিনটি জায়গাই যথেষ্ট: গাঢ়, উজ্জ্বল আর মুখ। বাকিটা কেউ মেলান না।'] },
            mistakes: [['Grading at night in a dark room and being shocked in the morning.', 'রাতে অন্ধকার ঘরে রং করে সকালে দেখে চমকে ওঠা।'], ['Pushing every shot to fill 0 to 100, also the fog.', 'কুয়াশার দৃশ্যসহ প্রতিটি শট টেনে ০ থেকে ১০০ পর্যন্ত ভরিয়ে ফেলা।']],
            task: ['Film the same scene with two phones. Match them only with the scopes and three points, and then show the cut to someone.', 'একই দৃশ্য দুটি ফোনে ভিডিও করুন। শুধু scope আর তিনটি জায়গা দেখে মেলান, তারপর কাটটি কাউকে দেখান।'], link: 'resolve',
            quiz: [
                { q: ['The waveform sticks to the top on a wide area. What has happened?', 'Waveform অনেকটা জায়গায় মাথায় লেগে আছে। কী হয়েছে?'], right: ['Bright details are lost', 'উজ্জ্বল অংশের খুঁটিনাটি হারিয়ে গেছে'], wrong: [['The picture is too dark', 'ছবি বেশি গাঢ়'], ['The sound is too loud', 'শব্দ বেশি জোরে']], why: ['Everything there has become plain white.', 'ওখানকার সবকিছু শুধু সাদা হয়ে গেছে।'] },
                { q: ['Why not trust only your eyes?', 'শুধু চোখে ভরসা করা যায় না কেন?'], right: ['They get used to wrong colours', 'চোখ ভুল রঙেও অভ্যস্ত হয়ে যায়'], wrong: [['They are too slow', 'চোখ খুব ধীর'], ['They see only grey', 'চোখ শুধু ধূসর দেখে']], why: ['After some minutes a wrong picture looks normal.', 'কয়েক মিনিট পরে ভুল ছবিও স্বাভাবিক লাগে।'] },
            ] },
        { id: 'skin-mood', title: ['Save the faces, then the mood', 'আগে মুখ, তারপর মেজাজ'], min: 20,
            idea: [
                ['Nobody knows the exact green of your trees, but everybody knows how skin looks. Healthy skin of every shade, from very light to very dark, lies near the same direction on the vectorscope; programs draw a line there. Dark skin is not a mistake to be brightened. Give it good contrast and let it shine.', 'আপনার গাছের সবুজ ঠিক কেমন, কেউ জানেন না, কিন্তু মানুষের ত্বক কেমন, সবাই জানেন। খুব ফরসা থেকে খুব গাঢ়, সব রকম ত্বকই vectorscope-এ প্রায় একই দিকে থাকে, আর প্রোগ্রাম সেখানে একটি দাগ এঁকে দেয়। গাঢ় ত্বক ভুল নয় যে উজ্জ্বল করতে হবে। ভালো contrast দিন, আর নিজের মতো ফুটে উঠতে দিন।'],
                ['For a mood, cool the shadows a little and leave the skin alone, for example with a mask or a colour range. Do it on one shot, copy it to the scene, and then turn the strength down to 60 percent. You have looked at it for an hour, the audience sees it for the first time.', 'মেজাজ আনতে ছায়ার অংশটুকু একটু ঠান্ডা করুন, আর ত্বক বাদ রাখুন, যেমন mask বা রঙের সীমা দিয়ে। আগে এক শটে করুন, পুরো দৃশ্যে কপি করুন, তারপর জোর কমিয়ে ৬০ শতাংশে আনুন। আপনি এক ঘণ্টা ধরে দেখছেন, দর্শক দেখছেন প্রথমবার।'],
            ],
            example: { code: `Layers of one shot
1 correction     true colours
2 match          the same as the shot before
3 mood           shadows slightly blue, strength 60 %
4 skin           protected from 3, a little brighter
5 whole film     very light, the same everywhere

Check    switch off 3 and 4: is the picture still right?
         three faces of different shades in one frame: all fine?
         phone, laptop, television`,
                note: ['One layer for one job. When the client wants it "less blue", you know exactly where to go.', 'এক layer, এক কাজ। ক্লায়েন্ট “নীল একটু কম” চাইলে ঠিক জানেন কোথায় হাত দিতে হবে।'] },
            mistakes: [['Making skin lighter because someone thinks it is prettier.', 'ফরসা দেখালে সুন্দর লাগে ভেবে ত্বক উজ্জ্বল করা।'], ['Using a strong orange-and-blue look on a report about a flood.', 'বন্যার প্রতিবেদনে চড়া কমলা-নীল style দেওয়া।']],
            task: ['Grade the same scene as a happy morning and as a sad evening. In both versions the faces must look healthy.', 'একই দৃশ্য একবার আনন্দের সকাল, আরেকবার মন খারাপের সন্ধ্যা হিসেবে রং করুন। দুটিতেই মুখগুলো স্বাভাবিক দেখাতে হবে।'], link: 'resolve',
            quiz: [
                { q: ['What do you protect when cooling a scene?', 'দৃশ্যটি ঠান্ডা রঙের করার সময় কোনটি বাঁচাবেন?'], right: ['The skin', 'ত্বকের রং'], wrong: [['The sky', 'আকাশ'], ['The shoes', 'জুতা']], why: ['Blue faces look ill.', 'মুখ নীল হলে অসুস্থ মনে হয়।'] },
                { q: ['Your mood looks right after an hour of work. What is a good last step?', 'এক ঘণ্টা কাজের পর মেজাজটি ঠিক লাগছে। শেষ ধাপে কী করা ভালো?'], right: ['Reduce the strength', 'জোর একটু কমিয়ে দেওয়া'], wrong: [['Double the strength', 'জোর দ্বিগুণ করা'], ['Add a second filter', 'আরেকটি filter বসানো']], why: ['Your eyes have become used to it.', 'আপনার চোখ এতক্ষণে অভ্যস্ত হয়ে গেছে।'] },
            ] },
    ],
    motion: [
        { id: 'keyframe-easing', title: ['Two moments, and what lies between', 'দুটি মুহূর্ত, আর মাঝের পথ'], min: 20,
            idea: [
                ['Tell the program: at second 0 the title is left, at second 1 it is right. These are two keyframes, and the computer draws the frames between. Without more, every frame moves equally far. It looks like a machine, because nothing in nature starts and stops at full speed.', 'প্রোগ্রামকে বলুন: ০ সেকেন্ডে শিরোনাম বাঁয়ে, ১ সেকেন্ডে ডানে। এই দুটি হলো keyframe, আর মাঝের frame-গুলো কম্পিউটার আঁকে। আর কিছু না বললে প্রতি frame-এ সমান পথ এগোয়। দেখতে যন্ত্রের মতো লাগে, কারণ প্রকৃতিতে কিছুই পুরো গতিতে শুরু বা শেষ হয় না।'],
                ['Easing changes the spacing. Something that comes in arrives quickly and slows down gently: ease out. Something that leaves starts slowly and gets faster: ease in. Moves inside the picture get both. In the graph editor you see this as a curve; pull its handles until the movement feels right, and repeat the same curve everywhere.', 'Easing মাঝের ফাঁকগুলো বদলায়। যা পর্দায় ঢোকে, তা দ্রুত এসে আলতো করে থামে: ease out। যা বেরিয়ে যায়, তা ধীরে শুরু করে জোরে ছোটে: ease in। পর্দার ভেতরে নড়লে দুই দিকেই ধীর। Graph editor-এ এটি একটি বাঁকা দাগ। হাতল টেনে মনের মতো করুন, আর সবখানে ওই একই বাঁক রাখুন।'],
            ],
            example: { code: `From 0 to 100 in 5 steps
linear       0   20   40   60   80   100     equal steps
ease out     0   36   64   84   96   100     fast, then soft

formula ease out:  100 x (1 - (1 - t)^2)
t = 0.2  ->  1 - 0.64 = 0.36  ->  36
t = 0.4  ->  1 - 0.36 = 0.64  ->  64

Steps of ease out: 36, 28, 20, 12, 4    each smaller than the last`,
                note: ['The last row is the secret: the steps shrink, therefore it seems to brake.', 'শেষ সারিটিই আসল রহস্য: ধাপগুলো ছোট হতে থাকে, তাই মনে হয় জিনিসটি ব্রেক করছে।'] },
            mistakes: [['Leaving all keyframes linear.', 'সব keyframe সরল গতিতে রেখে দেওয়া।'], ['Using a different curve for each title.', 'প্রতিটি শিরোনামে আলাদা বাঁক দেওয়া।']],
            task: ['Let a circle cross the screen in one second, once linear, once with ease out and once with both. Which one is a robot, which one is a ball?', 'একটি গোল এক সেকেন্ডে পর্দা পার করান: একবার সরল গতিতে, একবার ease out, একবার দুই দিকেই ধীর। কোনটি রোবট, কোনটি বল মনে হয়?'], link: 'easings',
            quiz: [
                { q: ['A title comes into the picture. Which easing suits it?', 'একটি শিরোনাম পর্দায় ঢুকছে। কোন easing মানায়?'], right: ['Ease out: fast, then gentle', 'Ease out: দ্রুত এসে আলতো থামা'], wrong: [['Linear', 'সমান গতি'], ['Ease in: it gets faster at the end', 'Ease in: শেষে গিয়ে জোরে ছোটা']], why: ['It arrives and comes to rest.', 'পৌঁছে গিয়ে সেটি স্থির হয়।'] },
                { q: ['With 100 x (1 - (1 - t)^2), what is the value at t = 0.5?', '100 x (1 - (1 - t)^2) সূত্রে t = 0.5 হলে মান কত?'], right: '75', wrong: ['50', '25'], why: ['1 - 0.25 = 0.75. After half the time three quarters are done.', '1 থেকে 0.25 বাদ দিলে 0.75। অর্ধেক সময়েই চার ভাগের তিন ভাগ পথ শেষ।'] },
            ] },
        { id: 'timing-overshoot', title: ['How long is a glance?', 'এক পলক কতক্ষণ?'], min: 20,
            idea: [
                ['A small move takes about 8 to 14 frames; shorter seems like an error, longer like syrup. Text must stay until a slow reader has read it twice. Read it aloud calmly, and that is roughly the minimum. Then let things come one after another with 2 to 4 frames between them, so the eye knows where to look.', 'ছোট একটি নড়াচড়ায় লাগে প্রায় ৮ থেকে ১৪ frame। এর কম হলে ভুল মনে হয়, বেশি হলে আঠালো লাগে। লেখা ততক্ষণ থাকবে, যতক্ষণে ধীরে পড়া একজন মানুষ দুবার পড়তে পারেন। শান্তভাবে জোরে একবার পড়ুন, মোটামুটি সেটিই সবচেয়ে কম সময়। জিনিসগুলো একে একে আসুক, মাঝে ২ থেকে ৪ frame রেখে, তাহলে চোখ জানে কোথায় তাকাবে।'],
                ['Overshoot means going a little past the goal and coming back, like a drawer that you push. 5 to 10 percent makes a sticker lively. For a bank, a memorial or a warning leave it out. Before adding movement ask: what does it explain? If the answer is "nothing", let the text stand still.', 'Overshoot মানে লক্ষ্য একটু পেরিয়ে আবার ফিরে আসা, ঠেলে দেওয়া ড্রয়ারের মতো। ৫ থেকে ১০ শতাংশেই একটি sticker প্রাণ পায়। ব্যাংক, শোক বা সতর্কবার্তায় এটি বাদ দিন। নড়াচড়া যোগ করার আগে জিজ্ঞেস করুন: এতে কী বোঝা যায়? উত্তর “কিছুই না” হলে লেখাটি স্থির থাকুক।'],
            ],
            example: { code: `Lower third at 25 frames per second
frame   0   line grows from the left          10 frames
frame   4   name comes up                     10 frames, ease out
frame   7   job comes up                      10 frames, ease out
frame  17   everything stands
        stands 3.5 s, read calmly 1.6 s x 2 = 3.2 s   ok
        leaves in 8 frames, all together

Scale of a sticker   0 -> 108 -> 98 -> 100   (percent)`,
                note: ['It leaves more quickly than it comes. Nobody needs to read it any more.', 'আসার চেয়ে যাওয়া দ্রুত, কারণ তখন আর কারও পড়ার দরকার নেই।'] },
            mistakes: [['Letting each letter fly in singly in every title.', 'প্রতিটি শিরোনামে অক্ষর একটি একটি করে উড়িয়ে আনা।'], ['Showing the name after the person has finished speaking.', 'মানুষটির কথা শেষ হওয়ার পরে নাম দেখানো।']],
            task: ['Build a lower third with your name and job in both languages. Test the length with a slow reader and make a sober and a playful version.', 'দুই ভাষায় নিজের নাম আর পেশা দিয়ে একটি lower third বানান। ধীরে পড়েন এমন কাউকে দিয়ে সময় পরীক্ষা করুন, আর একটি গম্ভীর, একটি মজার সংস্করণ বানান।'], link: 'mograph',
            quiz: [
                { q: ['You need 1.6 seconds to read a text calmly. How long should it stay at least?', 'লেখাটি শান্তভাবে পড়তে ১.৬ সেকেন্ড লাগে। অন্তত কতক্ষণ রাখবেন?'], right: ['About 3.2 seconds', 'প্রায় ৩.২ সেকেন্ড'], wrong: [['0.8 seconds', '০.৮ সেকেন্ড'], ['1.6 seconds exactly', 'ঠিক ১.৬ সেকেন্ড']], why: ['Long enough to be read twice.', 'যেন দুবার পড়া যায়।'] },
                { q: ['Where does overshoot not belong?', 'Overshoot কোথায় মানায় না?'], right: ['In a condolence message', 'শোকবার্তায়'], wrong: [['On a toy shop sticker', 'খেলনার দোকানের sticker-এ'], ['In a game', 'গেমে']], why: ['It looks cheerful.', 'এটি দেখতে হাসিখুশি লাগে।'] },
            ] },
        { id: 'mask-track', title: ['Text behind the person', 'মানুষটির পেছনে লেখা'], min: 25,
            idea: [
                ['Two tools make graphics part of the picture. A mask shows only a part of a layer. Put the film twice, the title between them, and cut out the person in the upper copy: the title stands behind them. Tracking follows a point through the shot, so that a label sticks to a moving bus.', 'দুটি টুলে graphics ছবির অংশ হয়ে যায়। Mask একটি layer-এর শুধু কিছুটা দেখায়। ভিডিওটি দুবার বসান, মাঝে শিরোনাম, আর ওপরের কপিতে শুধু মানুষটিকে কেটে রাখুন: লেখাটি তাঁর পেছনে দাঁড়িয়ে যায়। Tracking একটি বিন্দুকে পুরো শট ধরে অনুসরণ করে, তাই চলন্ত বাসের গায়ে লেখা লেগে থাকে।'],
                ['For a good track choose a corner with contrast, not a smooth wall, and one that does not leave the picture. Look at it slowly afterwards and correct slips by hand. AI cut-outs save hours now, but hair and fast hands flicker. Hide weak places: a shorter shot, a softer edge, a calmer background.', 'ভালো tracking-এর জন্য এমন কোনা নিন যেখানে contrast আছে, মসৃণ দেয়াল নয়, আর যা ছবির বাইরে চলে যায় না। পরে ধীরে চালিয়ে দেখুন, সরে গেলে হাতে ঠিক করুন। AI দিয়ে কাটলে এখন ঘণ্টার পর ঘণ্টা বাঁচে, কিন্তু চুল আর দ্রুত নড়া হাতে কিনারা কাঁপে। দুর্বল জায়গা লুকান: ছোট শট, নরম কিনারা, শান্ত পটভূমি।'],
            ],
            example: { code: `Title behind a runner
V3   runner        [copy, cut out]     edge soft 3 px
V2   title "10 KM" follows the camera slightly
V1   full picture

Track a price onto a moving basket
point     dark label corner on the basket       good
          middle of a white wall                 slides away
check     every 10 frames; hand covers the point at 2:04
repair    set the point again from 2:09, smooth between`,
                note: ['The number 3 is on top. The order of the layers is the whole trick.', 'সবার ওপরে আছে V3। Layer-এর এই ক্রমটুকুই পুরো কৌশল।'] },
            mistakes: [['Using the trick although it hides half of the word.', 'শব্দের অর্ধেক ঢেকে গেলেও এই কৌশল ব্যবহার করা।'], ['Keeping the label sharp when the shot itself is blurred by movement.', 'নড়াচড়ায় শট ঝাপসা, অথচ লেখাটি একদম স্পষ্ট রেখে দেওয়া।']],
            task: ['Film a friend walking past a wall. Put one large word behind them and track an arrow with a name to their bag.', 'একজন বন্ধু দেয়ালের পাশ দিয়ে হাঁটছেন, ভিডিও করুন। তাঁর পেছনে বড় একটি শব্দ বসান, আর নামসহ একটি তীর তাঁর ব্যাগের সঙ্গে track করুন।'], link: 'blendermotion',
            quiz: [
                { q: ['Which point can be tracked well?', 'কোন বিন্দুটি ভালোভাবে track করা যায়?'], right: ['A dark corner on a light box', 'হালকা বাক্সের গাঢ় একটি কোনা'], wrong: [['The middle of a white wall', 'সাদা দেয়ালের মাঝখান'], ['The clear sky', 'পরিষ্কার আকাশ']], why: ['The program needs something it can recognise.', 'প্রোগ্রামের এমন কিছু লাগে, যা সে চিনতে পারে।'] },
                { q: ['The title should stand behind the person. What lies on top?', 'শিরোনাম মানুষটির পেছনে থাকবে। সবার ওপরে কোন layer?'], right: ['The cut-out person', 'কেটে নেওয়া মানুষটি'], wrong: [['The title', 'শিরোনাম'], ['The full picture', 'পুরো ছবি']], why: ['What is on top covers what is below.', 'ওপরেরটি নিচেরটিকে ঢেকে রাখে।'] },
            ] },
    ],
    'short-form': [
        { id: 'retention', title: ['The curve where people leave', 'মানুষ কোথায় চলে যান, তার রেখা'], min: 20,
            idea: [
                ['The retention graph shows how many viewers are still there at each second. A slow slope is normal, people have a life. A cliff is a message: there something went wrong. A small hill means that people went back to see it again. Look what happens in your film exactly two seconds before the cliff.', 'Retention graph দেখায় প্রতি সেকেন্ডে কতজন দর্শক এখনো আছেন। ধীরে নামা স্বাভাবিক, মানুষের তো আরও কাজ আছে। হঠাৎ খাড়া নামা একটি বার্তা: সেখানে কিছু একটা ভুল হয়েছে। ছোট একটি টিলা মানে মানুষ ফিরে গিয়ে আবার দেখেছেন। খাড়া নামার ঠিক দুই সেকেন্ড আগে আপনার ভিডিওতে কী হচ্ছে, দেখুন।'],
                ['Compare only videos of similar length, for a film of 20 seconds always keeps more people than one of 10 minutes. Change one thing in the next video and look again. One graph is an anecdote; five with the same cliff at "before we start" are a rule. And do not hunt only the curve: did the right people stay?', 'শুধু কাছাকাছি দৈর্ঘ্যের ভিডিও মেলান, কারণ ২০ সেকেন্ডের ভিডিও ১০ মিনিটেরটির চেয়ে সব সময় বেশি মানুষ ধরে রাখে। পরের ভিডিওতে একটি জিনিস বদলান, আবার দেখুন। একটি গ্রাফ শুধু একটি ঘটনা, কিন্তু “শুরু করার আগে” কথাটিতে পাঁচটি ভিডিওতেই খাড়া নামলে সেটি নিয়ম। আর শুধু রেখার পেছনে ছুটবেন না: ঠিক মানুষগুলো কি থেকেছেন?'],
            ],
            example: { code: `Second   still there   what happens
 0        100 %        "This chair cost 200 taka"
 3         78          question is asked
12         70          slow slope, fine
14         48          "but first a word about my channel"   CLIFF
40         41          chair breaks
41         46          HILL: people look at it again

70 - 48 = 22 of 100 viewers left in two seconds.
Next video: the word about the channel goes to the end.`,
                note: ['The hill tells you what to put at the beginning of the next video.', 'টিলাটি বলে দেয় পরের ভিডিওর শুরুতে কী দেখাতে হবে।'] },
            mistakes: [['Changing five things at once and learning nothing.', 'একসঙ্গে পাঁচটি জিনিস বদলে কিছুই না শেখা।'], ['Drawing conclusions from 30 views.', '৩০টি view দেখেই সিদ্ধান্ত নেওয়া।']],
            task: ['Take the graph of a video (yours or a friend\'s) and write beside each cliff and hill what is seen there. Name one change.', 'নিজের বা বন্ধুর একটি ভিডিওর গ্রাফ নিন। প্রতিটি খাড়া নামা আর টিলার পাশে লিখুন তখন কী দেখা যায়। একটি বদল ঠিক করুন।'], link: 'upload',
            quiz: [
                { q: ['What does a small hill in the graph mean?', 'গ্রাফে ছোট একটি টিলা দেখা গেল। এর মানে কী?'], right: ['People watched this place again', 'মানুষ জায়গাটি আবার দেখেছেন'], wrong: [['The video is broken', 'ভিডিওটি নষ্ট'], ['People left', 'মানুষ চলে গেছেন']], why: ['Going back raises the number at that place.', 'ফিরে গিয়ে দেখলে ওই জায়গার সংখ্যা বাড়ে।'] },
                { q: ['70 of 100 are there, two seconds later 48. What do you look at?', '১০০ জনের ৭০ জন ছিলেন, দুই সেকেন্ড পরে ৪৮। কী দেখবেন?'], right: ['What happens just before that moment', 'ঠিক তার আগে ভিডিওতে কী হচ্ছে'], wrong: [['The logo', 'Logo'], ['The last second', 'শেষ সেকেন্ড']], why: ['The reason stands directly in front of the cliff.', 'কারণটি থাকে খাড়া নামার ঠিক আগে।'] },
            ] },
        { id: 'shorts-from-a-talk', title: ['Four short ones out of one long', 'একটি লম্বা থেকে চারটি ছোট'], min: 25,
            idea: [
                ['A short video is not the first 40 seconds of a long one. Search in the transcript for a place that stands alone: a question, a mistake, a surprising number, with its answer. Put the strongest sentence first, then the necessary, then the answer. If somebody must know the long film to understand it, choose another place.', 'ছোট ভিডিও মানে লম্বাটির প্রথম ৪০ সেকেন্ড নয়। লেখা কথাগুলোর মধ্যে এমন জায়গা খুঁজুন যা একাই দাঁড়াতে পারে: একটি প্রশ্ন, একটি ভুল, একটি অবাক করা সংখ্যা, সঙ্গে তার উত্তর। সবচেয়ে জোরালো বাক্যটি আগে দিন, তারপর যতটুকু দরকার, তারপর উত্তর। বুঝতে হলে যদি লম্বা ভিডিওটি দেখা লাগে, অন্য জায়গা নিন।'],
                ['Then the shape: from 16:9 to 9:16 only about a third of the picture remains. At each cut decide who stays inside. With two people, cut between them or put them one above the other. Leave space for buttons and captions at the bottom. And be fair: do not cut off the half sentence that changes the meaning.', 'এরপর আকার: 16:9 থেকে 9:16 করলে ছবির মাত্র তিন ভাগের এক ভাগের মতো থাকে। প্রতিটি কাটে ঠিক করুন কে ভেতরে থাকবেন। দুজন থাকলে একজন থেকে আরেকজনে কাটুন, বা একজনের নিচে আরেকজনকে রাখুন। নিচে বোতাম আর caption-এর জায়গা ছাড়ুন। আর সৎ থাকুন: যে আধা বাক্যে অর্থ বদলে যায়, সেটি কেটে ফেলবেন না।'],
            ],
            example: { code: `Talk of 32 minutes, 1920 x 1080
9:16 from full height     1080 x 9 / 16 = 607 pixels wide
607 / 1920 = 32 percent of the picture

Place          sentence that stands alone                  use
04:10  "Most people charge their phone wrongly."            1
11:35  "I lost 40,000 taka with one click."                 2
19:02  "As I said before, this second way..."               no
27:44  "Do this tonight, it takes two minutes."             3

Short 2   "I lost..." (0-3) how (3-22) how to avoid it (22-38)`,
                note: ['The third sentence begins with "as I said before". It cannot stand alone.', 'তৃতীয় বাক্যটির শুরু “আগে যেমন বলেছি” দিয়ে। এটি একা দাঁড়াতে পারে না।'] },
            mistakes: [['Placing the wide film in a tall frame with two blurred stripes and small people.', 'চওড়া ভিডিওটি লম্বা ফ্রেমে বসানো, ওপরে-নিচে ঝাপসা দাগ আর ছোট ছোট মানুষ।'], ['Ending with "watch the full video" instead of the answer.', 'উত্তর না দিয়ে “পুরো ভিডিও দেখুন” বলে শেষ করা।']],
            task: ['Take a lecture you are allowed to use. Find three places that stand alone and make one of them a vertical video of under 45 seconds.', 'ব্যবহারের অনুমতি আছে এমন একটি লেকচার নিন। একা দাঁড়াতে পারে এমন তিনটি জায়গা খুঁজুন, আর একটি দিয়ে ৪৫ সেকেন্ডের কম একটি খাড়া ভিডিও বানান।'], link: 'capcut',
            quiz: [
                { q: ['How much of a 16:9 picture remains in 9:16 at full height?', 'পুরো উচ্চতা রেখে 16:9 থেকে 9:16 করলে ছবির কতটুকু থাকে?'], right: ['About a third', 'প্রায় তিন ভাগের এক ভাগ'], wrong: [['Everything', 'পুরোটাই'], ['About 90 percent', 'প্রায় ৯০ শতাংশ']], why: ['607 of 1920 pixels.', '১৯২০-এর মধ্যে ৬০৭ pixel থাকে।'] },
                { q: ['Which place suits a short video?', 'ছোট ভিডিওর জন্য কোন জায়গাটি মানায়?'], right: ['A question with its answer', 'উত্তরসহ একটি প্রশ্ন'], wrong: [['"As I said before..."', '“আগে যেমন বলেছি...”'], ['The greeting', 'সালাম-শুভেচ্ছা']], why: ['It can be understood alone.', 'এটি একাই বোঝা যায়।'] },
            ] },
        { id: 'series-honest', title: ['A series, not a lottery', 'লটারি নয়, একটি সিরিজ'], min: 20,
            idea: [
                ['One video that explodes is luck. A series is work you can plan: the same kind of opening, one question each, the same end. Viewers know what they get, and you become quicker. Film five in one afternoon with the same light. Write the hook and the answer of each before switching on the camera.', 'একটি ভিডিও হঠাৎ ছড়িয়ে পড়া ভাগ্যের ব্যাপার। সিরিজ হলো পরিকল্পনা করে করা যায় এমন কাজ: একই ধরনের শুরু, প্রতিটিতে একটি প্রশ্ন, একই রকম শেষ। দর্শক জানেন কী পাবেন, আর আপনিও দ্রুত হন। একই আলোয় এক বিকেলে পাঁচটি ভিডিও করুন। ক্যামেরা চালু করার আগে প্রতিটির শুরু আর উত্তর লিখে নিন।'],
                ['Now honesty. If someone pays you, say so clearly at the start. If a scene is acted or made with AI, and people could take it for real, mark it; the large platforms demand this for realistic content. Ask before showing people closely, and doubly before showing children. A quick click is not worth the trust.', 'এবার সততার কথা। কেউ টাকা দিলে শুরুতেই স্পষ্ট করে বলুন। দৃশ্যটি অভিনয় বা AI দিয়ে বানানো হলে, আর মানুষ সত্যি ভাবতে পারলে, সেটি জানিয়ে দিন। বাস্তবের মতো দেখতে এমন ভিডিওতে বড় প্ল্যাটফর্মগুলো এটি চায়। কাউকে কাছ থেকে দেখানোর আগে অনুমতি নিন, আর শিশুদের বেলায় দ্বিগুণ সাবধান হোন। দ্রুত একটি ক্লিকের দাম বিশ্বাসের চেয়ে বেশি নয়।'],
            ],
            example: { code: `Series "Repaired in 40 seconds"
always   0-3 broken thing + question | 3-30 repair | 30-40 it works
no  hook                                answer              ad?
1   "This zip is not broken."           bend the slider     no
2   "Why does the fan wobble?"          one screw           no
3   "Two taka saved this phone cable."  heat tube           no
4   "The best glue? I tested four."     table               PAID, said
5   "Do not repair this yourself."      gas stove: expert   no

After 5 videos: which one held most people until second 30?`,
                note: ['Number 5 advises against repairing. Such a video earns more trust than ten tricks.', '৫ নম্বরটি নিজে সারাতে নিষেধ করে। এমন একটি ভিডিওতে দশটি কৌশলের চেয়ে বেশি বিশ্বাস আসে।'] },
            mistakes: [['Copying a trend that does not fit your subject.', 'নিজের বিষয়ের সঙ্গে মানায় না এমন চলতি ধারা নকল করা।'], ['Hiding "advertisement" in the tenth hashtag.', '“বিজ্ঞাপন” কথাটি দশ নম্বর hashtag-এ লুকিয়ে রাখা।']],
            task: ['Plan a series of five with this table for something you can really do. Film the first two and show them to three strangers to the subject.', 'আপনি সত্যিই পারেন এমন কিছু নিয়ে এই টেবিল দিয়ে পাঁচ পর্বের একটি সিরিজ ভাবুন। প্রথম দুটি ভিডিও করুন, আর বিষয়টি জানেন না এমন তিনজনকে দেখান।'], link: 'upload',
            quiz: [
                { q: ['A glue maker pays for the video. Where do you say it?', 'আঠার কোম্পানি ভিডিওর জন্য টাকা দিয়েছে। কোথায় বলবেন?'], right: ['Clearly, at the start', 'শুরুতেই, স্পষ্ট করে'], wrong: [['Nowhere', 'কোথাও না'], ['In the last hashtag', 'শেষ hashtag-এ']], why: ['Viewers should know it before they judge.', 'বিচার করার আগেই দর্শকের এটি জানা দরকার।'] },
                { q: ['What is the advantage of a series?', 'সিরিজের লাভ কী?'], right: ['It can be planned and improved', 'পরিকল্পনা করা আর ভালো করা যায়'], wrong: [['It always explodes', 'সব সময় ছড়িয়ে পড়ে'], ['It needs no idea', 'কোনো ভাবনা লাগে না']], why: ['You compare the parts and learn.', 'পর্বগুলো মিলিয়ে দেখে শেখা যায়।'] },
            ] },
    ],
    delivery: [
        { id: 'captions', title: ['Words for the silent bus', 'শব্দ বন্ধ, তবু বোঝা যায়'], min: 20,
            idea: [
                ['Many people watch without sound: in the bus, beside a sleeping child, or because they cannot hear. Captions are for all of them. Automatic ones are a good start and make embarrassing mistakes, above all with Bangla, names and numbers. Read each word once while listening. "Not" is a small word with a big effect.', 'অনেকে শব্দ ছাড়াই দেখেন: বাসে, ঘুমন্ত শিশুর পাশে, কিংবা কানে শোনেন না বলে। Caption তাঁদের সবার জন্য। স্বয়ংক্রিয় caption শুরুর জন্য ভালো, কিন্তু লজ্জায় ফেলার মতো ভুল করে, সবচেয়ে বেশি বাংলায়, নামে আর সংখ্যায়। শুনতে শুনতে প্রতিটি শব্দ একবার পড়ুন। “না” ছোট একটি শব্দ, কিন্তু সব উল্টে দেয়।'],
                ['Make them comfortable: at most two lines, about 32 to 42 characters each, break where one breathes, and leave them long enough. Do not cover faces or names. Say important sounds too, like [door slams]. Burnt-in captions are always visible; a separate SRT file can be switched off, searched and translated. Often you need both.', 'পড়তে আরাম হয় এমন করুন: সর্বোচ্চ দুই লাইন, প্রতি লাইনে প্রায় ৩২ থেকে ৪২ অক্ষর, দম নেওয়ার জায়গায় ভাঙুন, আর যথেষ্ট সময় রাখুন। মুখ বা নাম ঢাকবেন না। জরুরি শব্দও লিখুন, যেমন [দরজা বন্ধ হলো]। ভিডিওতে বসানো caption সব সময় দেখা যায়। আলাদা SRT ফাইল বন্ধ করা, খোঁজা আর অনুবাদ করা যায়। প্রায়ই দুটিই লাগে।'],
            ],
            example: { code: `7
00:00:21,000 --> 00:00:24,000
I did not sell the shop.
My brother did.

characters   24 + 15 = 39
time         3.0 s  ->  39 / 3 = 13 per second     comfortable
limit here   17 per second

Bad break                     Good break
I did not sell the            I did not sell the shop.
shop. My brother did.         My brother did.`,
                note: ['The good break gives the second sentence its own line, and with it its weight.', 'ভালোভাবে ভাঙলে দ্বিতীয় বাক্যটি নিজের একটি লাইন পায়, সঙ্গে পায় তার ওজন।'] },
            mistakes: [['Uploading automatic captions unread.', 'না পড়েই স্বয়ংক্রিয় caption দিয়ে দেওয়া।'], ['Showing word after word in five colours, so nobody can read ahead.', 'পাঁচ রঙে একটি একটি শব্দ দেখানো, ফলে সামনে কী আছে পড়া যায় না।']],
            task: ['Caption one minute of Bangla speech by hand and compare it with the automatic version. How many mistakes, and which ones change the meaning?', 'এক মিনিটের বাংলা কথার caption হাতে লিখুন, তারপর স্বয়ংক্রিয়টির সঙ্গে মেলান। কয়টি ভুল, আর কোনগুলোতে অর্থ বদলে যায়?'], link: 'captions',
            quiz: [
                { q: ['A caption has 60 characters and stays 3 seconds. How fast must one read?', 'Caption-এ ৬০ অক্ষর, থাকে ৩ সেকেন্ড। কত দ্রুত পড়তে হবে?'], right: ['20 characters per second', 'সেকেন্ডে ২০ অক্ষর'], wrong: [['180 characters per second', 'সেকেন্ডে ১৮০ অক্ষর'], ['3 characters per second', 'সেকেন্ডে ৩ অক্ষর']], why: ['60 divided by 3. That is rather too fast.', '৬০-কে ৩ দিয়ে ভাগ। একটু বেশিই দ্রুত।'] },
                { q: ['What is the advantage of an SRT file?', 'SRT ফাইলের সুবিধা কী?'], right: ['It can be switched off and translated', 'বন্ধ করা আর অনুবাদ করা যায়'], wrong: [['It makes the picture sharper', 'ছবি বেশি স্পষ্ট হয়'], ['It contains the music', 'ভেতরে গান থাকে']], why: ['It is text and not part of the picture.', 'এটি আলাদা লেখা, ছবির অংশ নয়।'] },
            ] },
        { id: 'export-settings', title: ['Size, speed and shape', 'মাপ, গতি আর আকার'], min: 25,
            idea: [
                ['Three questions before exporting. Shape: 16:9 for television and laptop, 9:16 for the phone. Resolution: how many pixels, usually 1920 by 1080. Frame rate: how many pictures per second, the same as you filmed. If you turn 25 into 30, frames must be invented or repeated, and movements stutter.', 'Export-এর আগে তিনটি প্রশ্ন। আকার: টিভি আর ল্যাপটপের জন্য 16:9, ফোনের জন্য 9:16। Resolution: কত pixel, সাধারণত 1920 x 1080। Frame rate: সেকেন্ডে কয়টি ছবি, যেভাবে তুলেছেন ঠিক সেভাবেই। ২৫ থেকে ৩০ করতে গেলে frame বানাতে বা দুবার দেখাতে হয়, আর নড়াচড়া আটকে আটকে চলে।'],
                ['The fourth is the bitrate: how many bits each second may use. It decides the file size alone, and together with resolution and movement the quality. Rain, water and confetti need much, a talking head little. Video sites compress again, so give them rather a bit more. And always watch the finished file to the end before sending it.', 'চতুর্থটি হলো bitrate: প্রতি সেকেন্ডে কত bit খরচ করা যাবে। ফাইলের মাপ ঠিক হয় শুধু এতেই, আর resolution ও নড়াচড়ার সঙ্গে মিলে মান। বৃষ্টি, পানি আর রঙিন কাগজ ওড়ার দৃশ্যে অনেক লাগে, বসে কথা বলা মানুষে কম। ভিডিও সাইট আবার চেপে ছোট করে, তাই তাদের একটু বেশি দিন। আর পাঠানোর আগে তৈরি ফাইলটি সব সময় শেষ পর্যন্ত দেখুন।'],
            ],
            example: { code: `File size in MB = Mbit per second x seconds / 8

3 minutes at 10 Mbit/s    10 x 180 / 8 = 225 MB
audio 0.32 Mbit/s         0.32 x 180 / 8 = 7.2 MB

Mail allows 25 MB:  25 x 8 / 180 = 1.1 Mbit/s     ugly
                    -> send a link instead

For the client   H.264, MP4, 1920x1080, 25 fps, 10-16 Mbit/s
Archive          ProRes or DNxHR, big, best quality`,
                note: ['Divide by 8, because 8 bits are one byte. This is the most forgotten step.', '৮ দিয়ে ভাগ করুন, কারণ ৮ bit মিলে এক byte। এই ধাপটিই সবচেয়ে বেশি ভুলে যাওয়া হয়।'] },
            mistakes: [['Exporting a 1080 film as 4K and hoping for more detail.', '1080-র ভিডিও 4K-তে export করে বেশি খুঁটিনাটির আশা করা।'], ['Sending the file without having looked at it. There is a black second in the middle.', 'না দেখেই ফাইল পাঠানো। মাঝখানে এক সেকেন্ড কালো পর্দা রয়ে গেছে।']],
            task: ['Export one minute with rain or water at 2, 8 and 20 Mbit per second. Calculate the size first, then compare on a phone and a laptop.', 'বৃষ্টি বা পানির এক মিনিটের ভিডিও 2, 8 আর 20 Mbit/s-এ export করুন। আগে মাপ হিসাব করুন, তারপর ফোন আর ল্যাপটপে মিলিয়ে দেখুন।'], link: 'upload',
            quiz: [
                { q: ['2 minutes at 8 Mbit per second. How big is the picture part?', '২ মিনিট, সেকেন্ডে 8 Mbit। ছবির অংশের মাপ কত?'], right: '120 MB', wrong: ['960 MB', '16 MB'], why: ['8 times 120 divided by 8.', '8-কে 120 দিয়ে গুণ, তারপর 8 দিয়ে ভাগ।'] },
                { q: ['You filmed with 25 pictures per second. What do you export?', 'সেকেন্ডে ২৫ ছবিতে ভিডিও করেছেন। কততে export করবেন?'], right: '25', wrong: ['30', '60'], why: ['Other numbers need repeated or invented frames.', 'অন্য সংখ্যায় frame দুবার দেখাতে বা বানাতে হয়।'] },
            ] },
        { id: 'showreel', title: ['Ninety seconds about you', 'আপনাকে নিয়ে নব্বই সেকেন্ড'], min: 25,
            idea: [
                ['A producer opens twenty reels before lunch. Yours has ten seconds. So the best shot goes first, not a logo. Stay under 90 seconds, show different kinds of work, and leave out what is only "quite good": people remember the weakest one. At the end your name, what you did, and how to reach you.', 'একজন প্রযোজক দুপুরের আগেই বিশটি showreel খোলেন। আপনার হাতে দশ সেকেন্ড। তাই logo নয়, সেরা শটটি আগে। ৯০ সেকেন্ডের নিচে থাকুন, নানা ধরনের কাজ দেখান, আর “মোটামুটি ভালো”-গুলো বাদ দিন, কারণ মানুষ সবচেয়ে দুর্বলটিই মনে রাখেন। শেষে আপনার নাম, আপনি কী করেছেন, আর যোগাযোগের উপায়।'],
                ['Be exact about your part: "edit and sound, camera by Mina". Ask clients before you show their film. Music only with a licence. If you have no jobs yet, make three real small ones, for a shop, a club, a relative\'s business. A before and after of 15 seconds, raw and finished, shows your work better than any effect.', 'নিজের কাজটুকু ঠিকঠাক বলুন: “এডিট আর শব্দ আমার, ক্যামেরা মিনার”। দেখানোর আগে ক্লায়েন্টের অনুমতি নিন। গান দিন শুধু লাইসেন্সসহ। এখনো কাজ না পেলে সত্যিকারের ছোট তিনটি কাজ করুন, একটি দোকান, একটি ক্লাব আর এক আত্মীয়ের ব্যবসার জন্য। কাঁচা আর তৈরি, আগে-পরের ১৫ সেকেন্ড যেকোনো effect-এর চেয়ে আপনার কাজ ভালো দেখায়।'],
            ],
            example: { code: `0:00  strongest moment, with its original sound
0:08  interview, J-cut                      "edit"
0:22  short vertical video, three side by side
0:35  before | after, colour                "edit + colour"
0:50  title animation                       "motion"
1:05  a quiet scene, 10 s without a cut     shows patience
1:18  name, role, city, mail, link

Below the video: a list with minute, client, my part, year.
Delivery to clients: agreed file, licences, project after payment`,
                note: ['The ten seconds without a cut take courage. They say that you know when not to cut.', 'কাট ছাড়া দশ সেকেন্ড রাখতে সাহস লাগে। এতে বোঝা যায়, কখন কাটতে হয় না, সেটাও আপনি জানেন।'] },
            mistakes: [['Fast cuts to loud music that hide what you did yourself.', 'জোরালো গানের সঙ্গে দ্রুত কাট, যাতে আপনি নিজে কী করেছেন বোঝাই যায় না।'], ['Showing clips from films or tutorials that are not yours.', 'সিনেমা বা tutorial-এর clip নিজের কাজ বলে দেখানো।']],
            task: ['Make a first reel of 45 seconds from your exercises in this course. Show it to someone, stop after ten seconds, and ask what you are good at.', 'এই কোর্সের অনুশীলনগুলো দিয়ে ৪৫ সেকেন্ডের প্রথম showreel বানান। কাউকে দেখান, দশ সেকেন্ডে থামান, আর জিজ্ঞেস করুন আপনি কোন কাজে ভালো।'], link: 'acp',
            quiz: [
                { q: ['What stands at the beginning of a showreel?', 'Showreel-এর শুরুতে কী থাকবে?'], right: ['Your best moment', 'আপনার সেরা মুহূর্ত'], wrong: [['Your logo for 10 seconds', '১০ সেকেন্ড ধরে আপনার logo'], ['Your oldest work', 'আপনার সবচেয়ে পুরোনো কাজ']], why: ['Many people decide in a few seconds.', 'অনেকে কয়েক সেকেন্ডেই সিদ্ধান্ত নেন।'] },
                { q: ['You did only the sound. What do you write?', 'আপনি শুধু শব্দের কাজ করেছেন। কী লিখবেন?'], right: ['"Sound: me", and the names of the others', '“শব্দ: আমি”, সঙ্গে বাকিদের নাম'], wrong: [['"My film"', '“আমার সিনেমা”'], ['Nothing', 'কিছুই না']], why: ['The team is small and people know each other.', 'এই জগৎ ছোট, সবাই সবাইকে চেনেন।'] },
            ] },
    ],
});
