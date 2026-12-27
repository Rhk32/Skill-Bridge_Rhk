// Lessons of the blockchain sector. Format: careers/sector-lessons.js.
SectorLessons.add('blockchain', {
    blocks: [
        { id: 'hashes', title: ['A hash is a fingerprint', 'Hash হলো আঙুলের ছাপ'], min: 20,
            idea: [['A hash function turns any data into a short text of fixed length. The same data gives the same hash. Change one letter and everything looks different. And you cannot go back from the hash to the data, only try and compare.', 'Hash function যেকোনো তথ্যকে নির্দিষ্ট মাপের ছোট একটি লেখায় বদলে দেয়, অনেকটা আঙুলের ছাপের মতো। একই তথ্য দিলে সব সময় একই hash আসে। একটিমাত্র অক্ষর বদলালেও পুরোটা অন্য রকম হয়ে যায়। আর hash দেখে মূল তথ্যটি বের করার উপায় নেই, শুধু আন্দাজ করে করে মিলিয়ে দেখা যায়।'],
                ['So with 32 bytes you can prove that a file of 2 GB has not been changed. Bitcoin uses SHA-256, Ethereum Keccak-256. A hash hides nothing that can be guessed: hash all phone numbers of a country and you have a list to look them up.', 'তাই মাত্র ৩২ byte দিয়েই প্রমাণ করা যায় যে ২ GB-র একটি ফাইলে কেউ হাত দেয়নি। Bitcoin ব্যবহার করে SHA-256, আর Ethereum ব্যবহার করে Keccak-256। তবে যা আন্দাজ করা যায়, hash তা লুকাতে পারে না। একটি দেশের সব ফোন নম্বরের hash বানিয়ে নিলেই মিলিয়ে দেখার একটি তালিকা তৈরি হয়ে যায়।']],
            example: { code: `SHA-256 (first 16 of 64 characters)
"Rina gets 500"   fe1fb0dcb2bf7a8b...
"Rina gets 900"   f52e85eaa2ff0faa...

python3 -c "import hashlib; print(hashlib.sha256(b'Rina gets 500').hexdigest())"`, note: ['One digit changed, and no part of the fingerprint is alike.', 'মাত্র একটি অঙ্ক বদলেছে, অথচ দুই ছাপের কোথাও আর মিল নেই।'] },
            mistakes: [['Calling a hash encryption. Encryption can be opened with a key, a hash cannot.', 'Hash আর encryption-কে এক জিনিস ভাবা। Encryption চাবি দিয়ে খোলা যায়, hash খোলা যায় না।'], ['Publishing the hash of a phone number and thinking it is hidden.', 'ফোন নম্বরের hash প্রকাশ করে ভাবা যে নম্বরগুলো গোপন আছে।']],
            task: ['Hash a text file, change one space and hash it again. Then hash your name in small and capital letters.', 'একটি টেক্সট ফাইলের hash বের করুন, তারপর একটি space বদলে আবার বের করুন। এরপর নিজের নাম ছোট হাতের আর বড় হাতের অক্ষরে লিখে দুটি hash মেলান।'], link: 'demo',
            quiz: [{ q: ['One letter of the data changes. The hash', 'ডেটার একটি অক্ষর বদলাল। Hash'], right: ['is completely different', 'পুরোপুরি আলাদা'], wrong: [['changes one letter', 'একটি অক্ষর বদলায়'], ['stays the same', 'একই থাকে']], why: ['That makes every change visible.', 'তাই যেকোনো বদল চোখে পড়ে।'] },
                { q: ['Can you calculate the data from the hash?', 'Hash থেকে ডেটা বের করা যায়?'], right: ['No, only guess and compare', 'না, শুধু আন্দাজ করে মেলানো যায়'], wrong: [['Yes, with the key', 'হ্যাঁ, চাবি দিয়ে'], ['Yes, always', 'হ্যাঁ, সব সময়']], why: ['The way goes in one direction.', 'পথটি একমুখী।'] }] },
        { id: 'chain-of-blocks', title: ['Why old blocks are hard to change', 'পুরোনো ব্লক বদলানো কঠিন কেন'], min: 20,
            idea: [['A block holds transactions, a time and the hash of the block before. If someone changes block 5, its hash changes. Block 6 still holds the old hash, so the chain is broken there, and everyone can see it.', 'একটি ব্লকের ভেতরে থাকে কিছু লেনদেন, সময়, আর আগের ব্লকের hash। কেউ ৫ নম্বর ব্লকে কিছু বদলালে তার hash বদলে যায়। কিন্তু ৬ নম্বর ব্লকে তো আগের hash-টিই লেখা আছে। তাই শিকলটি ওখানে ছিঁড়ে যায়, আর সবাই সেটা দেখতে পান।'],
                ['A cheater could recalculate 6, 7, 8 and so on. Hashes alone do not stop that. What stops it are thousands of copies and the cost of making blocks. A chain on one computer of one company is therefore only a slow database.', 'প্রতারক চাইলে ৬, ৭, ৮ নম্বর ব্লকও নতুন করে হিসাব করতে পারে, শুধু hash দিয়ে সেটি আটকানো যায় না। আটকায় দুটি জিনিস: হাজার হাজার জায়গায় রাখা কপি, আর নতুন ব্লক বানানোর খরচ। তাই একটিমাত্র কোম্পানির একটিমাত্র কম্পিউটারে রাখা চেইন আসলে ধীরগতির একটি ডেটাবেস ছাড়া কিছু নয়।']],
            example: { code: `Block 5  prev 9a1c  "Rina 500"    hash 7be2
Block 6  prev 7be2  "Karim 80"    hash 13f0
Block 7  prev 13f0  "Mita 40"     hash c455

Change block 5 to "Rina 900"  ->  hash 04d8
Block 6 says prev 7be2, but it is 04d8   BROKEN`, note: ['The short hashes are made-up. Real ones have 64 characters.', 'এখানকার ছোট hash-গুলো বানানো। আসল hash-এ ৬৪টি অক্ষর থাকে।'] },
            mistakes: [['"Blockchain data cannot be wrong." Wrong data stays wrong for ever.', '“Blockchain-এর ডেটা ভুল হতে পারে না” ভাবা। কেউ ভুল তথ্য লিখলে সেটি চিরকাল ভুলই থেকে যায়।'], ['Believing that hashes alone make it safe.', 'শুধু hash-এই নিরাপদ ভাবা।']],
            task: ['In the demo change block 2 of 5 and repair the chain by mining. How many blocks did you have to redo?', 'Demo-তে ৫টি ব্লকের ২ নম্বরটি বদলে দিন, তারপর mining করে চেইনটি ঠিক করুন। কয়টি ব্লক নতুন করে বানাতে হলো?'], link: 'demo',
            quiz: [{ q: ['What connects block 6 to block 5?', '৬ নম্বর ব্লক কীভাবে ৫-এর সঙ্গে জোড়া?'], right: ['The hash of block 5 stands in it', 'তার ভেতরে ৫-এর hash আছে'], wrong: [['The same time', 'একই সময়'], ['The same owner', 'একই মালিক']], why: ['A change in 5 therefore breaks 6.', 'তাই ৫ বদলালে ৬-এ ভাঙে।'] },
                { q: ['A chain of one company on one computer is', 'এক কোম্পানির এক কম্পিউটারে চেইন মানে'], right: ['a slow database', 'একটি ধীর ডেটাবেস'], wrong: [['very safe', 'খুব নিরাপদ'], ['a new coin', 'নতুন কয়েন']], why: ['The owner can rewrite everything.', 'মালিক সবকিছু আবার লিখতে পারে।'] }] },
        { id: 'consensus', title: ['How strangers agree', 'অচেনারা কীভাবে একমত হয়'], min: 25,
            idea: [['Who may write the next block? With proof of work, computers race to find a hash that begins with enough zeros. That costs electricity, so cheating is dear. Bitcoin works like this. With proof of stake, people lock up coins and are chosen by chance; who cheats loses a part. Ethereum does this since September 2022.', 'পরের ব্লকটি কে লিখবে? Proof of work-এ কম্পিউটারগুলো পাল্লা দিয়ে এমন একটি hash খোঁজে, যার শুরুতে যথেষ্ট শূন্য আছে। এতে অনেক বিদ্যুৎ লাগে, তাই প্রতারণা করতে গেলে খরচ অনেক। Bitcoin এভাবে চলে। Proof of stake-এ মানুষ নিজের কয়েন জমা রাখেন, আর লটারির মতো করে একজন বাছা হন। প্রতারণা করলে জমার একটি অংশ হারাতে হয়। Ethereum সেপ্টেম্বর ২০২২ থেকে এভাবে চলছে।'],
                ['Shortly after a block, another one can still replace it (a reorg). So wait: for coffee one block, for a car many more. On Ethereum a block counts as final after about 13 minutes in normal times. Your app must show "waiting" honestly.', 'নতুন একটি ব্লক এলেও একটু পরে আরেকটি এসে তার জায়গা নিতে পারে। একে বলে reorg। তাই অপেক্ষা করতে হয়: এক কাপ কফির দাম হলে একটি ব্লকই যথেষ্ট, গাড়ির দাম হলে অনেকগুলো। Ethereum-এ স্বাভাবিক সময়ে প্রায় ১৩ মিনিট পরে একটি ব্লককে চূড়ান্ত ধরা হয়। ততক্ষণ আপনার অ্যাপ সৎভাবে “অপেক্ষা করছে” দেখাবে।']],
            example: { code: `Ethereum: one slot 12 s, 32 slots = one epoch = 6.4 minutes
final after about two epochs = 12.8 minutes

App shows
0 s       "sent"
12 s      "in a block"
13 min    "final"        <- now hand over the car`, note: ['The times are for normal operation and can become longer.', 'সময়গুলো স্বাভাবিক অবস্থার জন্য। কখনো কখনো এর চেয়ে বেশিও লাগে।'] },
            mistakes: [['Giving goods away when a payment is only "sent".', 'পেমেন্টের পাশে শুধু “sent” লেখা দেখেই জিনিস দিয়ে দেওয়া।'], ['Saying "blockchain is green" or "is dirty" without saying which kind.', 'কোন ধরনের blockchain তা না বলেই “পরিবেশের জন্য ভালো” বা “খারাপ” বলে দেওয়া।']],
            task: ['Explain both ways to a friend in two minutes without the word "crypto". What did they not understand?', '“Crypto” শব্দটি না বলে বন্ধুকে দুই মিনিটে দুটি উপায় বোঝান। কোন জায়গাটা তিনি বোঝেননি?'], link: 'cs251',
            quiz: [{ q: ['What can a cheater lose with proof of stake?', 'Proof of stake-এ ঠগ কী হারাতে পারে?'], right: ['A part of the locked coins', 'জমা রাখা কয়েনের একটি অংশ'], wrong: [['Only electricity', 'শুধু বিদ্যুৎ'], ['Nothing', 'কিছু না']], why: ['The stake is a deposit.', 'Stake হলো জামানত।'] },
                { q: ['What is a reorg?', 'Reorg কী?'], right: ['Recent blocks are replaced', 'নতুন কিছু ব্লক বদলে যায়'], wrong: [['A new wallet', 'নতুন ওয়ালেট'], ['A higher price', 'দাম বাড়া']], why: ['So "in a block" is not yet final.', 'তাই “ব্লকে আছে” মানেই চূড়ান্ত নয়।'] }] },
        { id: 'need-one', title: ['Do you need a blockchain at all?', 'আদৌ কি blockchain লাগবে?'], min: 15,
            idea: [['Ask four questions. Do several parties write the data? Do they not trust each other? Is there nobody they all accept as keeper? Must the history stay visible? Only with four times yes is a chain worth its cost. Most ideas end at question two.', 'চারটি প্রশ্ন করুন। কয়েকটি আলাদা পক্ষ কি তথ্য লেখে? তারা কি একে অন্যকে বিশ্বাস করে না? সবাই মেনে নেয় এমন কেউ কি নেই, যিনি তথ্যগুলো রাখতে পারেন? আর পুরো ইতিহাস কি সবার দেখা দরকার? চারটির উত্তরই “হ্যাঁ” হলে তবেই চেইনের খরচ পোষায়। বেশির ভাগ ভাবনা দ্বিতীয় প্রশ্নেই আটকে যায়।'],
                ['And a chain knows only what is written to it. "This mango is organic" can be a lie on a blockchain as well. For proof that a file existed on a day, a hash with a signature is often enough. Saying this in a competition makes you stronger, not weaker.', 'আরেকটি কথা, চেইনে যা লেখা হয় সে শুধু সেটুকুই জানে। “এই আম রাসায়নিক ছাড়া চাষ করা”, এই মিথ্যাটি blockchain-এও লেখা যায়। কোনো ফাইল নির্দিষ্ট একটি দিনে ছিল কি না, তা প্রমাণ করতে প্রায়ই একটি hash আর একটি সই-ই যথেষ্ট। প্রতিযোগিতায় এ কথা সোজাসুজি বললে আপনি দুর্বল নন, বরং শক্ত অবস্থানে থাকবেন।']],
            example: { code: `Idea                          1 many  2 no trust  3 no keeper  4 public   use
School marks                    no       -            -            -       database
One bank's accounts             no       -            -            -       database
Certificates of 40 unis        yes      little       no           yes      signed files,
                                                                           hash list
Payments between strangers     yes      yes          yes          yes      chain`, note: ['Line 3: a public list of hashes gives nearly everything without a coin.', 'তৃতীয় লাইনটি দেখুন। কোনো কয়েন ছাড়াই, শুধু hash-এর একটি খোলা তালিকা দিয়েই প্রায় সব সুবিধা পাওয়া যায়।'] },
            mistakes: [['Adding a blockchain because the jury may like the word.', 'বিচারকেরা শব্দটি পছন্দ করবেন ভেবে blockchain জুড়ে দেওয়া।'], ['Personal data on a public chain.', 'সবার জন্য খোলা চেইনে মানুষের ব্যক্তিগত তথ্য রাখা।']],
            task: ['Put five blockchain ideas from the internet through the four questions. How many are left?', 'ইন্টারনেট থেকে blockchain-এর পাঁচটি ভাবনা নিন আর এই চারটি প্রশ্ন করুন। শেষ পর্যন্ত কয়টি টেকে?'], link: 'book',
            quiz: [{ q: ['One trusted office keeps the records. Best choice?', 'সবাই বিশ্বাস করেন এমন একটি অফিস তথ্যগুলো রাখে। কোনটি ভালো?'], right: ['A database', 'Database'], wrong: [['A blockchain', 'Blockchain'], ['A new coin', 'নতুন কয়েন']], why: ['It is cheaper, faster and can be corrected.', 'সস্তা, দ্রুত, ভুলও ঠিক করা যায়।'] },
                { q: ['A false origin is written on the chain. Now it is', 'চেইনে মিথ্যা উৎস লেখা হলো। এখন এটি'], right: ['still false, and permanent', 'মিথ্যাই, আর চিরস্থায়ী'], wrong: [['true', 'সত্যি'], ['deleted by the network', 'নেটওয়ার্ক মুছে দেয়']], why: ['The chain protects the entry, not the truth.', 'চেইন লেখাটিকে রক্ষা করে, সত্যকে নয়।'] }] }
    ],
    'keys-and-safety': [
        { id: 'keys', title: ['The key is the owner', 'চাবি যার, সম্পদ তার'], min: 20,
            idea: [['A wallet holds no coins. It holds keys. The private key is a huge secret number, the public key and the address are calculated from it. You sign with the private key, everybody can check the signature with the public one.', 'ওয়ালেটের ভেতরে কোনো কয়েন থাকে না, থাকে চাবি। Private key হলো বিশাল একটি গোপন সংখ্যা। Public key আর address সেখান থেকেই হিসাব করে পাওয়া যায়। আপনি সই করেন private key দিয়ে, আর public key দিয়ে যে কেউ মিলিয়ে দেখতে পারেন সইটি আসল কি না।'],
                ['There is no "forgot password". Who has the key has everything, who loses it has nothing. The 12 or 24 words can rebuild all keys. Write them on paper, never in a photo, a chat or a cloud. For learning use a separate wallet with test coins only.', 'এখানে “পাসওয়ার্ড ভুলে গেছি” বলে কিছু নেই। চাবি যার হাতে, সবকিছুই তার। চাবি হারালে সব শেষ। ১২ বা ২৪টি শব্দ দিয়ে সব চাবি আবার বানানো যায়। তাই শব্দগুলো কাগজে লিখে রাখুন, কখনো ছবি তুলে, চ্যাটে বা ক্লাউডে নয়। শেখার জন্য আলাদা একটি ওয়ালেট নিন, যাতে শুধু পরীক্ষার কয়েন থাকবে।']],
            example: { code: `private key  ->  public key  ->  address 0x71C7...976F
   secret         may be known      give it to others

sign("pay 5 to Karim", private key)  ->  signature
check("pay 5 to Karim",  signature, address)  ->  true
check("pay 50 to Karim", signature, address)  ->  false`, note: ['The signature fits only this text. Changing 5 to 50 makes it worthless.', 'সইটি শুধু ঠিক এই লেখাটির জন্যই। ৫ বদলে ৫০ করলে সেটি আর মিলবে না।'] },
            mistakes: [['A photo of the seed phrase "just for today".', '“শুধু আজকের জন্য” ভেবে seed phrase-এর ছবি তুলে রাখা।'], ['A private key in the code on GitHub. Programs look for them all day.', 'GitHub-এ রাখা কোডে private key থেকে যাওয়া। এগুলো খুঁজতে সারা দিন প্রোগ্রাম চলে।']],
            task: ['Make a wallet for tests, sign a message and let a friend check it. Write down why the friend needs no secret.', 'পরীক্ষার জন্য একটি ওয়ালেট বানিয়ে একটি মেসেজ সই করুন, আর বন্ধুকে মিলিয়ে দেখতে দিন। এর জন্য বন্ধুর কেন গোপন কিছু লাগে না, লিখুন।'], link: 'intro',
            quiz: [{ q: ['What do you give to someone who wants to pay you?', 'কেউ আপনাকে টাকা দিতে চাইলে কী দেবেন?'], right: ['The address', 'Address'], wrong: [['The seed phrase', 'Seed phrase'], ['The private key', 'Private key']], why: ['With the other two they could take everything.', 'বাকি দুটি পেলে সব নিয়ে যেতে পারে।'] },
                { q: ['Who can restore a lost private key?', 'হারানো private key কে ফেরাতে পারে?'], right: ['Only you, with the seed phrase', 'শুধু আপনি, seed phrase দিয়ে'], wrong: [['The support team', 'সাপোর্ট দল'], ['The police', 'পুলিশ']], why: ['Nobody else has a copy.', 'আর কারও কাছে কপি নেই।'] }] },
        { id: 'read-before-sign', title: ['Read before you sign', 'সইয়ের আগে পড়ুন'], min: 20,
            idea: [['A wallet window asks for different things. A payment sends now. An approval allows a contract to take tokens later, often without limit. A signature costs no fee and looks harmless, but can also give away tokens.', 'ওয়ালেট যখন একটি জানালা খুলে অনুমতি চায়, সব সময় একই জিনিস চায় না। Payment হলে কয়েন এখনই চলে যাবে। Approval দিলে একটি কন্ট্রাক্ট পরে আপনার টোকেন নিতে পারবে, অনেক সময় কোনো সীমা ছাড়াই। Signature-এ কোনো ফি লাগে না, দেখতেও নিরীহ, কিন্তু তা দিয়েও আপনার টোকেন চলে যেতে পারে।'],
                ['Three questions before each click: which site is asking (read the address), what is allowed and how much, and to whom? If you do not understand it, the answer is no. Give only the amount you need, and take old approvals back.', 'প্রতিবার চাপার আগে তিনটি প্রশ্ন করুন। কোন সাইট চাইছে, ঠিকানাটা কি ঠিক? কীসের অনুমতি, আর কতটুকু? কার কাছে যাবে? বুঝতে না পারলে উত্তর “না”। যতটুকু দরকার ততটুকুরই অনুমতি দিন, আর পুরোনো অনুমতিগুলো ফিরিয়ে নিন।']],
            example: { code: `Window says                                      Meaning
Send 0.1 ETH to 0x71C7...                        gone now
approve(0x9f2A..., 50 USDC)                      may take up to 50
approve(0x9f2A..., 115792089237316195...)        may take EVERYTHING, always
setApprovalForAll(0x9f2A..., true)               may take all your NFTs
Sign in: "shop.example wants you to sign in"     only a login, if the site is right`, note: ['The very long number is 2 to the power of 256 minus 1: without limit.', 'ওই খুব লম্বা সংখ্যাটি হলো ২-এর ঘাত ২৫৬ বিয়োগ ১। অর্থাৎ কোনো সীমাই নেই।'] },
            mistakes: [['"It costs no fee, so it cannot hurt."', '“Fee লাগে না, তাই ক্ষতি নেই” ভাবা।'], ['Coming to a wallet site through an advert.', 'বিজ্ঞাপন থেকে ওয়ালেটের সাইটে যাওয়া।']],
            task: ['Do the lab, then write for your own app one plain sentence for each kind of window.', 'ল্যাবটি করুন। তারপর আপনার অ্যাপের প্রতিটি অনুমতির জানালার জন্য সহজ একটি করে বাক্য লিখুন।'], link: 'scams',
            quiz: [{ q: ['approve with an endless amount means', 'সীমা ছাড়া approve মানে'], right: ['the contract may take all of this token later', 'কন্ট্রাক্টটি পরে আপনার এই টোকেনের সবটাই নিতে পারবে'], wrong: [['you pay now', 'এখনই টাকা যায়'], ['you get tokens', 'আপনি টোকেন পান']], why: ['It stays valid until you take it back.', 'ফেরত না নেওয়া পর্যন্ত চালু থাকে।'] },
                { q: ['You do not understand the window. You', 'Window-টি বুঝছেন না। আপনি'], right: ['refuse', '“না” বলবেন'], wrong: [['sign quickly', 'দ্রুত সই করবেন'], ['try with a larger amount', 'বেশি টাকায় চেষ্টা করবেন']], why: ['A signature cannot be taken back.', 'সই ফেরত নেওয়া যায় না।'] }] },
        { id: 'scams-and-law', title: ['Scams, jobs and the law', 'প্রতারণা, চাকরি ও আইন'], min: 20,
            idea: [['The tricks repeat: double your coins, support that asks for your words, a friendly stranger with a sure investment, a job test that is a program. The signs are always hurry, secrecy and a promise. Nobody honest needs your seed phrase.', 'প্রতারণার কৌশলগুলো ঘুরেফিরে একই: কয়েন দ্বিগুণ করে দেওয়ার কথা, “সাপোর্ট” সেজে আপনার শব্দগুলো চাওয়া, নিশ্চিত লাভের খোঁজ দেওয়া বন্ধুসুলভ অচেনা মানুষ, আর চাকরির পরীক্ষার নামে একটি প্রোগ্রাম পাঠানো। চেনার উপায়ও একই: তাড়া দেওয়া, গোপন রাখতে বলা, আর বড় প্রতিশ্রুতি। সৎ কোনো মানুষের আপনার seed phrase লাগে না।'],
                ['Law differs by country. In January 2026 a report said that the authorities in Bangladesh treat the use of crypto as illegal under financial laws. Learning to program with free test coins is another thing than trading. Rules change, so read the linked report and newer news, and ask a lawyer before money is involved.', 'আইন একেক দেশে একেক রকম। জানুয়ারি ২০২৬-এর একটি প্রতিবেদনে বলা হয়েছে, বাংলাদেশের কর্তৃপক্ষ আর্থিক আইনের আওতায় crypto ব্যবহারকে অবৈধ মনে করে। ফ্রি পরীক্ষার কয়েন দিয়ে প্রোগ্রাম লিখতে শেখা আর কেনাবেচা করা এক জিনিস নয়। নিয়ম বদলাতে পারে। তাই লিংকের প্রতিবেদনটি আর নতুন খবর পড়ুন, আর সত্যিকারের টাকা জড়ানোর আগে একজন আইনজীবীর সঙ্গে কথা বলুন।']],
            example: { code: `"Hi, we saw your GitHub. 6,000 USD a month, start today.
Please run our test project, npm install, before 18:00."

hurry            before 18:00
too good         6,000 for a beginner, no talk
runs on your PC  npm install can start any program

Answer: read the code first, run it only in a separate machine
without keys, or simply leave it`, note: ['Developers are a favourite target, because they have keys and run foreign code.', 'প্রতারকেরা ডেভেলপারদের খুব পছন্দ করে। কারণ তাঁদের কাছে চাবি থাকে, আর তাঁরা অন্যের কোড চালান।'] },
            mistakes: [['Taking a salary in coins without knowing the law.', 'আইন না জেনে কয়েনে বেতন নেওয়া।'], ['Being ashamed and telling nobody after a scam.', 'ঠকে গিয়ে লজ্জায় কাউকে না বলা।']],
            task: ['Collect five scam messages from the internet. Mark hurry, secrecy and promise in each.', 'ইন্টারনেট থেকে প্রতারণার পাঁচটি মেসেজ জোগাড় করুন। প্রতিটিতে কোথায় তাড়া, কোথায় গোপন রাখার কথা আর কোথায় প্রতিশ্রুতি আছে, দাগ দিন।'], link: 'law',
            quiz: [{ q: ['"Support" asks for your 12 words. This is', '“Support” আপনার ১২টি শব্দ চাইছে। এটি'], right: ['always a scam', 'সব সময় প্রতারণা'], wrong: [['normal', 'স্বাভাবিক'], ['needed for updates', 'আপডেটে লাগে']], why: ['The words are the whole wallet.', 'শব্দগুলোই পুরো ওয়ালেট।'] },
                { q: ['A safe way to learn?', 'শেখার নিরাপদ উপায়?'], right: ['Free test coins', 'ফ্রি টেস্ট কয়েন'], wrong: [['Your savings', 'আপনার সঞ্চয়'], ['A loan', 'ধার']], why: ['They have no value and work the same.', 'এগুলোর দাম নেই, কিন্তু কাজ একই।'] }] }
    ],
    solidity: [
        { id: 'first-contract', title: ['State, functions and visibility', 'State, ফাংশন ও visibility'], min: 25,
            idea: [['A contract is a small program with its own storage on the chain. State variables stay for ever, functions change them. view only reads. external and public can be called from outside, internal and private only from the code.', 'কন্ট্রাক্ট হলো ছোট একটি প্রোগ্রাম, যার তথ্য রাখার নিজস্ব জায়গা চেইনেই আছে। State variable-গুলো সেখানে স্থায়ীভাবে থাকে, আর ফাংশন দিয়ে সেগুলো বদলানো হয়। view লেখা ফাংশন শুধু পড়ে। external আর public ফাংশন বাইরে থেকে ডাকা যায়, internal আর private শুধু কোডের ভেতর থেকে।'],
                ['"private" does not mean secret. Everyone can read the storage of the chain, private only stops other contracts from reading the name. Never store a password there. Numbers are whole: there is no 0.5, so count money in the smallest unit.', '“private” মানে কিন্তু গোপন নয়। চেইনে যা রাখা আছে, যে কেউ তা পড়তে পারেন। private শুধু অন্য কন্ট্রাক্টকে ওই নামটি ব্যবহার করতে দেয় না। তাই সেখানে কখনো পাসওয়ার্ড রাখবেন না। আর এখানে সব সংখ্যাই পূর্ণসংখ্যা, ০.৫ বলে কিছু নেই। তাই টাকার হিসাব করুন সবচেয়ে ছোট এককে।']],
            example: { code: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Counter {
    uint256 public count;              // can be read by all
    uint256 private lucky = 7;         // can be read as well, with a tool

    function add(uint256 n) external { count += n; }
    function twice() external view returns (uint256) { return count * 2; }
}`, note: ['public on a variable makes a reading function by itself.', 'Variable-এর সঙ্গে public লিখলে সেটি পড়ার ফাংশন নিজে থেকেই তৈরি হয়ে যায়।'] },
            mistakes: [['A secret answer of a quiz in a private variable.', 'Quiz-এর গোপন উত্তর private variable-এ রেখে নিশ্চিন্ত থাকা।'], ['5 / 2 * 100. Whole numbers give 200. Multiply first.', '5 / 2 * 100 লেখা। পূর্ণসংখ্যায় হিসাব হয় বলে ফল আসে ২০০। তাই আগে গুণ, পরে ভাগ করুন।']],
            task: ['Write Counter in Remix, add reset() and a largest value. Deploy it in the test environment of the browser.', 'Remix-এ Counter লিখুন, সঙ্গে reset() আর একটি সর্বোচ্চ সীমা যোগ করুন। তারপর ব্রাউজারের পরীক্ষার পরিবেশে deploy করে দেখুন।'], link: 'remix',
            quiz: [{ q: ['Is a private variable secret?', 'Private variable কি গোপন?'], right: ['No, everyone can read the chain', 'না, চেইন সবাই পড়তে পারে'], wrong: [['Yes', 'হ্যাঁ'], ['Only at night', 'শুধু রাতে']], why: ['private is a rule for code, not for people.', 'private নিয়মটি অন্য কোডকে আটকায়, মানুষকে নয়।'] },
                { q: ['7 / 2 in Solidity with variables?', 'Solidity-তে variable-সহ 7 / 2 কত?'], right: '3', wrong: ['3.5', '4'], why: ['The rest is cut off.', 'ভাগশেষ বাদ যায়।'] }] },
        { id: 'require-revert', title: ['Rules: require, revert and undo', 'নিয়ম: require, revert ও ফেরত'], min: 20,
            idea: [['A call either works completely or leaves no trace. If a check fails, revert undoes all changes of the whole call. So check first and give a reason. Custom errors are cheaper than long texts and can carry values.', 'একটি কল হয় পুরোপুরি সফল হবে, নয়তো কোনো চিহ্নই রেখে যাবে না। কোনো শর্ত না মিললে revert ওই কলের সব বদল আগের মতো করে দেয়। তাই শুরুতেই যাচাই করুন, আর কারণটা জানিয়ে দিন। লম্বা লেখার চেয়ে custom error সস্তা, আর তার সঙ্গে মানও পাঠানো যায়।'],
                ['Since version 0.8 a sum that gets too large also reverts by itself. The caller still pays for the gas used until then. So put the cheap checks at the beginning.', '0.8 ভার্সন থেকে যোগফল সীমা ছাড়িয়ে গেলেও নিজে থেকেই revert হয়। তবে ওই পর্যন্ত যত gas খরচ হয়েছে, তার দাম দিতেই হয়। তাই যে শর্তগুলো যাচাই করতে কম খরচ, সেগুলো একেবারে শুরুতে রাখুন।']],
            example: { code: `error TooLate(uint256 deadline);
error TooLittle(uint256 sent, uint256 needed);

function buy() external payable {
    if (block.timestamp > deadline) revert TooLate(deadline);
    if (msg.value < price) revert TooLittle(msg.value, price);
    owner = msg.sender;
}`, note: ['The app can turn TooLittle(3, 5) into a kind sentence for people.', 'TooLittle(3, 5) দেখে অ্যাপটি মানুষের জন্য সহজ একটি বাক্য বানিয়ে দেখাতে পারে।'] },
            mistakes: [['if (wrong) return; The caller believes it worked.', 'if (wrong) return; লেখা। তখন যিনি ডেকেছেন, তিনি ভাবেন কাজটি হয়ে গেছে।'], ['Checking after the money has been sent.', 'টাকা পাঠানোর পরে শর্ত দেখা।']],
            task: ['Write a ticket contract with three rules and three errors. Break each rule in Remix and read the message.', 'তিনটি নিয়ম আর তিনটি এরর দিয়ে টিকিটের একটি কন্ট্রাক্ট লিখুন। তারপর Remix-এ প্রতিটি নিয়ম ভেঙে কী মেসেজ আসে, পড়ুন।'], link: 'zombies',
            quiz: [{ q: ['Line 9 of a function reverts. What about the change in line 3?', 'ফাংশনের ৯ নম্বর লাইনে revert হলো। ৩ নম্বর লাইনে যা বদলেছিল, তার কী হবে?'], right: ['It is undone', 'ফেরত যায়'], wrong: [['It stays', 'থেকে যায়'], ['It is doubled', 'দ্বিগুণ হয়']], why: ['All or nothing.', 'হয় সব, নয় কিছুই না।'] },
                { q: ['Who pays for a failed call?', 'ব্যর্থ কলের gas কে দেয়?'], right: ['The caller, for the gas used', 'যে ডেকেছে, যতটুকু gas লেগেছে'], wrong: [['Nobody', 'কেউ না'], ['The contract', 'Contract']], why: ['The computers did the work.', 'কম্পিউটারগুলো তো কাজ করেছেই।'] }] },
        { id: 'msg-sender', title: ['msg.sender: who is calling?', 'msg.sender: কে ডাকছে?'], min: 20,
            idea: [['There are no logins. The chain has checked the signature, so msg.sender is surely the address that calls. Your rules begin there: only the owner may pause, only the buyer may cancel. A modifier writes such a rule once.', 'এখানে লগইন বলে কিছু নেই। চেইন আগেই সই যাচাই করে নিয়েছে, তাই msg.sender মানে নিশ্চিতভাবেই যে address থেকে ডাকা হয়েছে সেটি। আপনার নিয়ম শুরু হয় সেখান থেকে: শুধু মালিক থামাতে পারবেন, শুধু ক্রেতা বাতিল করতে পারবেন। এমন নিয়ম একবার লিখে বারবার ব্যবহার করতে modifier লাগে।'],
                ['If contract B calls contract C, then C sees B as msg.sender, not the person. tx.origin would be the person, but never use it for rights: a bad contract that you call could then act in your name.', 'B কন্ট্রাক্ট যদি C কন্ট্রাক্টকে ডাকে, তাহলে C-এর কাছে msg.sender হলো B, মানুষটি নন। tx.origin লিখলে মানুষটিকেই পাওয়া যায়, কিন্তু অনুমতি দেওয়ার কাজে সেটি কখনো ব্যবহার করবেন না। তাহলে আপনি ভুল করে খারাপ কোনো কন্ট্রাক্টকে ডাকলে, সেটি আপনার নামে কাজ করে ফেলতে পারবে।']],
            example: { code: `address public immutable owner;
bool public paused;
constructor() { owner = msg.sender; }

error NotOwner();
modifier onlyOwner() {
    if (msg.sender != owner) revert NotOwner();
    _;
}
function pause() external onlyOwner { paused = true; }`, note: ['The underscore stands for the body of the function.', 'নিচের দাগটির মানে হলো, ফাংশনের ভেতরের কোড এই জায়গায় বসবে।'] },
            mistakes: [['Forgetting the modifier on one of ten functions.', 'দশটি ফাংশনের একটিতে modifier দিতে ভুলে যাওয়া।'], ['Giving the address as a parameter: pause(address me).', 'যিনি ডাকছেন তাঁর address বাইরে থেকে নেওয়া, যেমন pause(address me)।']],
            task: ['Add an owner and pause() to your ticket contract. Call it from a second test account and see it fail.', 'টিকিটের কন্ট্রাক্টে owner আর pause() যোগ করুন। তারপর পরীক্ষার দ্বিতীয় একটি অ্যাকাউন্ট থেকে pause() ডেকে দেখুন, সেটি আটকে যায় কি না।'], link: 'updraft',
            quiz: [{ q: ['Rina calls A, A calls B. Who is msg.sender in B?', 'রিনা A-কে ডাকেন, আর A ডাকে B-কে। B-এর ভেতরে msg.sender কে?'], right: 'A', wrong: [['Rina', 'রিনা'], 'B'], why: ['It is always the direct caller.', 'এটি সব সময় সরাসরি যে ডাকছে সে।'] },
                { q: ['Why not trust a parameter "address me"?', '“address me” হিসেবে যা আসে, তা বিশ্বাস করা যায় না কেন?'], right: ['Anyone can write any address', 'যে কেউ যেকোনো address লিখতে পারে'], wrong: [['It is too long', 'এটি লম্বা'], ['It costs nothing', 'এতে খরচ নেই']], why: ['Only msg.sender is proved by a signature.', 'সই দিয়ে প্রমাণিত শুধু msg.sender।'] }] },
        { id: 'tokens', title: ['Tokens: use tested code', 'টোকেন: পরীক্ষিত কোড নিন'], min: 25,
            idea: [['A token is only a table in a contract: address to number. ERC-20 says which functions it must have, so that every wallet can use it. ERC-721 is for single things: number to owner. The standard is a promise about names and behaviour.', 'টোকেন আসলে কন্ট্রাক্টের ভেতরের একটি তালিকা: কোন address-এর কাছে কত আছে। ERC-20 বলে দেয় কোন কোন ফাংশন থাকতেই হবে, যেন সব ওয়ালেট টোকেনটি ব্যবহার করতে পারে। ERC-721 আলাদা আলাদা জিনিসের জন্য, যেখানে লেখা থাকে কোন নম্বরটির মালিক কে। এই standard হলো নাম আর আচরণ নিয়ে সবার মেনে নেওয়া একটি কথা।'],
                ['Do not write the table yourself, use OpenZeppelin. Think about the rules instead: how many may exist, who may make new ones, can it be stopped? 18 decimals means that 1 token is stored as 1 with 18 zeros. And remember the law before a token has a price.', 'এই তালিকা নিজে লিখতে যাবেন না, OpenZeppelin ব্যবহার করুন। আপনি বরং নিয়মগুলো নিয়ে ভাবুন: মোট কতটি থাকবে, নতুন কে বানাতে পারবেন, দরকারে থামানো যাবে কি না। 18 decimals মানে ১টি টোকেন জমা থাকে ১-এর পরে ১৮টি শূন্য দিয়ে। আর টোকেনের কোনো দাম ঠিক করার আগে আইনের কথা মনে রাখুন।']],
            example: { code: `import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract ClassPoint is ERC20, Ownable {
    uint256 public constant MAX = 1000 ether;      // 1000 with 18 zeros
    constructor() ERC20("Class Point", "CLP") Ownable(msg.sender) {}

    function mint(address to, uint256 amount) external onlyOwner {
        require(totalSupply() + amount <= MAX, "too many");
        _mint(to, amount);
    }
}`, note: ['"ether" is here only a short way to write 18 zeros.', 'এখানে “ether” শুধু ১৮টি শূন্য লেখার ছোট একটি উপায়।'] },
            mistakes: [['mint without onlyOwner. Everybody prints for themselves.', 'mint-এ onlyOwner না দেওয়া। তখন যে কেউ নিজের জন্য টোকেন বানিয়ে নিতে পারে।'], ['Copying a token from a video with a hidden back door.', 'ভিডিও দেখে এমন টোকেনের কোড কপি করা, যার ভেতরে লুকানো দরজা আছে।']],
            task: ['Deploy ClassPoint on the test environment. Give points to three accounts and try to go over MAX.', 'পরীক্ষার পরিবেশে ClassPoint deploy করুন। তিনটি অ্যাকাউন্টে point দিন, তারপর MAX-এর বেশি দেওয়ার চেষ্টা করে দেখুন কী হয়।'], link: 'oz',
            quiz: [{ q: ['What is an ERC-20 token inside?', 'ERC-20 টোকেনের ভেতরে কী?'], right: ['A table from address to amount', 'Address থেকে পরিমাণের ছক'], wrong: [['A file in your wallet', 'ওয়ালেটের একটি ফাইল'], ['A picture', 'একটি ছবি']], why: ['The wallet only shows your line of it.', 'ওয়ালেট শুধু আপনার লাইনটি দেখায়।'] },
                { q: ['18 decimals: how is 2 tokens stored?', '১৮ decimal: ২ টোকেন কীভাবে জমা থাকে?'], right: ['2 with 18 zeros', '২-এর পরে ১৮টি শূন্য'], wrong: ['2', '0.18'], why: ['There are only whole numbers.', 'এখানে শুধু পূর্ণসংখ্যা আছে।'] }] }
    ],
    'gas-and-design': [
        { id: 'gas-fees', title: ['Gas: what a call costs', 'Gas: একটি কলের খরচ'], min: 20,
            idea: [['Every step costs gas, a count of work. Fee = gas used × (base fee + tip). The base fee rises when blocks are full and is destroyed, the tip goes to the one who writes the block. A simple payment is 21,000 gas.', 'চেইনে প্রতিটি কাজের জন্য gas লাগে, যা কাজের পরিমাণ মাপে। ফি = gas × (base fee + tip)। ব্লকগুলো ভরে গেলে base fee বাড়ে, আর এই অংশটি নষ্ট করে ফেলা হয়। Tip পান যিনি ব্লকটি লেখেন। কাউকে সাধারণভাবে কয়েন পাঠাতে লাগে ২১,০০০ gas।'],
                ['Storing is the dear part: a new storage place costs about 22,000 gas, an addition 3. So a good design writes little. And a loop over a list that anybody can make longer will one day need more gas than a block has. Then the function is dead.', 'সবচেয়ে বেশি খরচ হয় তথ্য জমা রাখতে। নতুন একটি ঘরে কিছু লিখতে লাগে প্রায় ২২,০০০ gas, আর একটি যোগ করতে মাত্র ৩। তাই ভালো নকশায় লেখার কাজ কম থাকে। আরেকটি বিপদ আছে: যে তালিকা যে কেউ লম্বা করতে পারে, তার ওপর loop চালালে একদিন এত gas লাগবে যে একটি ব্লকেও আঁটবে না। সেদিন থেকে ফাংশনটি আর চলবেই না।']],
            example: { code: `payment   21,000 gas x (10 + 1) gwei = 231,000 gwei = 0.000231 ETH

Bad    function payAll() { for (uint i; i < people.length; i++) send(people[i]); }
       10,000 people x 30,000 gas = 300,000,000 gas     too much for a block

Good   mapping(address => uint256) public owed;
       function withdraw() external { ... }     each fetches the own share`, note: ['"Let people fetch it" also helps when one receiver does not accept money.', '“যাঁর টাকা, তিনি এসে নিয়ে যাবেন”, এভাবে করলে একজনের পেমেন্টে সমস্যা হলেও বাকিরা আটকে যান না।'] },
            mistakes: [['Loops over lists without a limit.', 'সীমা ছাড়া তালিকার ওপর loop।'], ['Writing to storage in each round of a loop.', 'Loop-এর প্রতি পাকে storage-এ লেখা।']],
            task: ['Measure in Remix: a function that stores 1, 10 and 50 numbers. Draw the line of the gas.', 'Remix-এ মেপে দেখুন: ১, ১০ আর ৫০টি সংখ্যা জমা রাখতে কত gas লাগে। তিনটি দিয়ে একটি রেখা আঁকুন।'], link: 'gas',
            quiz: [{ q: ['50,000 gas, base fee 9, tip 1 gwei. Fee?', '৫০,০০০ gas, base fee ৯ gwei, tip ১ gwei। ফি কত?'], right: '500,000 gwei', wrong: ['50,010 gwei', '450,000 gwei'], why: ['50,000 × 10.', '৫০,০০০ × ১০।'] },
                { q: ['What is dearest?', 'কোনটি সবচেয়ে দামি?'], right: ['Writing to new storage', 'নতুন storage-এ লেখা'], wrong: [['Adding two numbers', 'দুটি সংখ্যার যোগ'], ['Comparing', 'তুলনা']], why: ['All computers keep it for ever.', 'সব কম্পিউটারকে এটি চিরকাল রাখতে হয়।'] }] },
        { id: 'merkle', title: ['One hash for a whole list', 'পুরো তালিকার জন্য এক hash'], min: 25,
            idea: [['You want to prove that Rina is on a list of 10,000, without storing the list. Hash each name, then hash the hashes in pairs until one is left: the Merkle root. Only this goes on the chain.', 'ধরুন ১০,০০০ জনের একটি তালিকায় রিনার নাম আছে, সেটি প্রমাণ করতে চান, কিন্তু পুরো তালিকা চেইনে রাখতে চান না। প্রতিটি নামের hash করুন। তারপর hash-গুলো দুটি দুটি করে জুড়ে আবার hash করতে থাকুন, যতক্ষণ না একটিমাত্র বাকি থাকে। এর নাম Merkle root, আর চেইনে রাখতে হয় শুধু এটুকুই।'],
                ['As proof Rina brings the neighbours on the way up: for 10,000 names only 14 hashes. The contract calculates upwards and compares. The same idea stands behind light wallets, Git and Layer 2. For documents too: keep the file elsewhere and put its hash on the chain.', 'প্রমাণ হিসেবে রিনা দেন ওপরে ওঠার পথে পাশে পাশে থাকা hash-গুলো। ১০,০০০ নামের জন্য লাগে মাত্র ১৪টি। কন্ট্রাক্ট সেগুলো দিয়ে নিচ থেকে ওপরে হিসাব করে, আর root-এর সঙ্গে মেলায়। হালকা ওয়ালেট, Git আর Layer 2-ও এই একই ভাবনায় চলে। ডকুমেন্টের বেলাতেও তা-ই: ফাইল রাখুন অন্য জায়গায়, চেইনে রাখুন শুধু তার hash।']],
            example: { code: `            root = h(AB, CD)
           /                \\
      AB = h(A, B)      CD = h(C, D)
      /     \\           /     \\
     A       B         C       D
   Rina    Karim     Mita    Joy

Proof for Mita:  D, AB
h(h(C, D) with AB) == root ?   yes, Mita is on the list`, note: ['Two hashes prove one of four, 14 prove one of 16,384.', 'দুটি hash দিয়ে চারজনের একজনকে প্রমাণ করা যায়, আর ১৪টি দিয়ে ১৬,৩৮৪ জনের একজনকে।'] },
            mistakes: [['Thinking that the root hides the list. Names can be guessed.', 'শুধু root প্রকাশ করা হয়েছে বলে তালিকাটি গোপন ভাবা। নাম আন্দাজ করে মিলিয়ে দেখা যায়।'], ['Letting the same proof be used twice for a payout.', 'একই প্রমাণে দুবার টাকা নিতে দেওয়া।']],
            task: ['Build the tree for four names on paper with short made-up hashes. Then do the lab.', 'কাগজে চারটি নামের একটি গাছ আঁকুন, ছোট ছোট বানানো hash দিয়ে। তারপর ল্যাবটি করুন।'], link: 'cs251',
            quiz: [{ q: ['How many hashes prove one of 8 names?', '৮টি নামের একটি প্রমাণ করতে কয়টি hash লাগে?'], right: '3', wrong: ['8', '1'], why: ['2 × 2 × 2 = 8, one per level.', '২ × ২ × ২ = ৮, প্রতি স্তরে একটি।'] },
                { q: ['What stands on the chain?', 'চেইনে কী থাকে?'], right: ['Only the root', 'শুধু root'], wrong: [['All names', 'সব নাম'], ['The files', 'ফাইলগুলো']], why: ['That is what saves the money.', 'এতেই খরচ বাঁচে।'] }] },
        { id: 'layer-two', title: ['Layer 2: cheaper, with questions', 'Layer 2: সস্তা, তবে প্রশ্নসহ'], min: 20,
            idea: [['Ethereum is safe and busy. Layer 2 networks do the work elsewhere and write a summary to it. Optimistic rollups say "it is right, object within some days". ZK rollups send a mathematical proof along. For the user the fee is much smaller.', 'Ethereum নিরাপদ, কিন্তু সেখানে খুব ভিড়। তাই Layer 2 নেটওয়ার্কগুলো কাজটা অন্য জায়গায় করে শুধু একটি সারাংশ Ethereum-এ লিখে দেয়। Optimistic rollup বলে, “ধরে নিন সব ঠিক আছে, আপত্তি থাকলে কয়েক দিনের মধ্যে জানান।” ZK rollup সঙ্গে গণিতের একটি প্রমাণ পাঠিয়ে দেয়। যিনি ব্যবহার করেন, তাঁর ফি অনেক কমে যায়।'],
                ['The questions: who orders the transactions, and what if this one stops? Who can change the contracts? How long does it take to get back? Bridges between networks hold a lot of money and have often been robbed. For a student project a test network of a Layer 2 is a good place.', 'তবে কিছু প্রশ্ন করতে হবে। লেনদেনগুলোর ক্রম কে ঠিক করে, আর সে থেমে গেলে কী হবে? কন্ট্রাক্টগুলো কে বদলাতে পারে? টাকা ফেরত আনতে কত দিন লাগে? এক নেটওয়ার্ক থেকে আরেকটিতে যাওয়ার bridge-এ অনেক টাকা জমা থাকে, তাই সেগুলো বহুবার লুট হয়েছে। শিক্ষার্থীদের প্রজেক্টের জন্য কোনো Layer 2-এর পরীক্ষার নেটওয়ার্ক ভালো জায়গা।']],
            example: { code: `Question                       Optimistic rollup     ZK rollup
why is it right?               nobody objected       proof is checked
way back to Ethereum           about 7 days          minutes to hours
who puts them in order?        often one company     often one company
fee for the user               small                 small

Our app: attendance points on a test network of a Layer 2
Reason:  cheap, same Solidity, no real money`, note: ['The times are typical and differ between networks. Look at the one you use.', 'সময়গুলো মোটামুটি ধারণা দেওয়ার জন্য। নেটওয়ার্ক অনুযায়ী আলাদা হয়, তাই আপনারটির তথ্য দেখে নিন।'] },
            mistakes: [['Sending coins to the same address on the wrong network.', 'একই address দেখে ভুল নেটওয়ার্কে কয়েন পাঠিয়ে দেওয়া।'], ['"Layer 2 is as safe as Ethereum", without asking who can change it.', 'নিয়ম কে বদলাতে পারে তা না জেনেই “Layer 2 তো Ethereum-এর মতোই নিরাপদ” বলা।']],
            task: ['Choose one Layer 2 and answer the four questions from its own documents. Which answer was hard to find?', 'একটি Layer 2 বেছে নিন, আর তাদের নিজেদের লেখা নথি থেকে চারটি প্রশ্নের উত্তর খুঁজুন। কোনটি খুঁজে পেতে সবচেয়ে কষ্ট হলো?'], link: 'intro',
            quiz: [{ q: ['Why does leaving an optimistic rollup take days?', 'Optimistic rollup থেকে টাকা ফেরত আনতে কয়েক দিন লাগে কেন?'], right: ['There is time to object', 'আপত্তি জানানোর সময় রাখা হয়'], wrong: [['The internet is slow', 'ইন্টারনেট ধীর'], ['Coins must be printed', 'কয়েন ছাপতে হয়']], why: ['Until then the summary could be wrong.', 'তত দিন সারাংশ ভুলও হতে পারে।'] },
                { q: ['What have thieves often robbed?', 'চোরেরা প্রায়ই কী লুট করেছে?'], right: ['Bridges', 'Bridge'], wrong: [['Block numbers', 'ব্লক নম্বর'], ['Test networks', 'Test network']], why: ['Much money lies in one place there.', 'সেখানে এক জায়গায় অনেক টাকা থাকে।'] }] }
    ],
    security: [
        { id: 'reentrancy', title: ['Re-entrancy: called back too early', 'Re-entrancy: আগেই আবার ডাকা'], min: 30,
            idea: [['Sending money to a contract runs its code. If your books are not yet up to date, this code can call you again, and you pay again. In 2016 the DAO lost about 3.6 million ETH in this way.', 'কোনো কন্ট্রাক্টে টাকা পাঠালে তার ভেতরের কোড চলতে শুরু করে। আপনার হিসাবের খাতা তখনও ঠিক করা না থাকলে, ওই কোড আপনাকে আবার ডেকে আবার টাকা নিতে পারে। এভাবেই ২০১৬ সালে The DAO প্রায় ৩৬ লাখ ETH হারিয়েছিল।'],
                ['The order protects you: checks, effects, interactions. First check, then change your own numbers, and only then send. In addition use the nonReentrant guard of OpenZeppelin, because the call back can also come through another function.', 'বাঁচায় কাজের ক্রম: checks, effects, interactions। আগে যাচাই করুন, তারপর নিজের হিসাব বদলান, আর টাকা পাঠান সবার শেষে। এর সঙ্গে OpenZeppelin-এর nonReentrant ব্যবহার করুন, কারণ ফিরতি ডাকটি অন্য কোনো ফাংশন দিয়েও আসতে পারে।']],
            example: { code: `// Bad
uint256 amount = balance[msg.sender];
(bool ok, ) = msg.sender.call{value: amount}("");   // receiver calls again
require(ok);
balance[msg.sender] = 0;                            // too late

// Good
uint256 amount = balance[msg.sender];
require(amount > 0, "nothing");
balance[msg.sender] = 0;                            // first the books
(bool ok, ) = msg.sender.call{value: amount}("");
require(ok, "failed");`, note: ['On the second visit the balance is already 0.', 'দ্বিতীয়বার এলে balance আগেই ০।'] },
            mistakes: [['Protecting only withdraw and forgetting transfer.', 'শুধু withdraw সামলানো, আর transfer-এর কথা ভুলে যাওয়া।'], ['Trying such an attack on a real contract. That is theft.', 'আসল কোনো কন্ট্রাক্টে এটি চেষ্টা করা। সেটি চুরি।']],
            task: ['Do the lab. Then solve the Re-entrancy level of Ethernaut on the test network and write the repair.', 'ল্যাবটি করুন। তারপর টেস্ট নেটওয়ার্কে Ethernaut-এর Re-entrancy level সমাধান করুন, আর কীভাবে ঠেকানো যায় তা লিখুন।'], link: 'ethernaut',
            quiz: [{ q: ['Right order?', 'ঠিক ক্রম কোনটি?'], right: ['Check, change own numbers, send', 'শর্ত, নিজের হিসাব, পাঠানো'], wrong: [['Send, check, change', 'পাঠানো, শর্ত, হিসাব'], ['Send, change, check', 'পাঠানো, হিসাব, শর্ত']], why: ['A call back then finds correct books.', 'ফিরে ডাকলেও হিসাব তখন ঠিক।'] },
                { q: ['Why can the receiver do something at all?', 'যে টাকা পায় সে কিছু করতে পারে কেন?'], right: ['Its code runs when it gets money', 'টাকা পেলে তার কোড চলে'], wrong: [['It knows your key', 'সে আপনার চাবি জানে'], ['It is the owner', 'সে মালিক']], why: ['Contracts can react to a payment.', 'পেমেন্ট পেলে কন্ট্রাক্টও নিজে থেকে কিছু করতে পারে।'] }] },
        { id: 'access-control', title: ['Access control: the forgotten lock', 'Access control: ভুলে যাওয়া তালা'], min: 20,
            idea: [['In OWASP\'s list for smart contracts, access control stood first in 2025. Usually nothing clever is broken: a function that sets the owner or prints tokens simply has no check. So make a list of all functions that can be called from outside, with one question each: who may?', 'Smart contract-এর ঝুঁকি নিয়ে OWASP-এর ২০২৫ সালের তালিকায় access control ছিল সবার ওপরে। বেশির ভাগ সময় খুব চালাক কিছু ঘটে না। মালিক বদলানো বা টোকেন বানানোর ফাংশনে শুধু কোনো যাচাই লেখা থাকে না। তাই বাইরে থেকে ডাকা যায় এমন সব ফাংশনের একটি তালিকা বানান, আর প্রতিটির পাশে লিখুন, এটি কে ডাকতে পারবেন?'],
                ['One key for everything is the next danger. If it is stolen, all is lost. Give roles, let three of five people sign for large things (multisig), and wait a day before changes (timelock), so that users can leave.', 'সবকিছু একটিমাত্র চাবিতে রাখাও বিপদ, কারণ সেটি চুরি গেলে সব শেষ। তাই আলাদা আলাদা দায়িত্ব দিন, বড় কাজে পাঁচজনের মধ্যে তিনজনের সই লাগুক (multisig), আর বদল কার্যকর হওয়ার আগে এক দিন অপেক্ষা রাখুন (timelock)। তাহলে কেউ রাজি না থাকলে আগেই টাকা তুলে চলে যেতে পারেন।']],
            example: { code: `Function          who may?              check in the code
buy()             everybody             price, time
cancel(id)        the buyer of id       owner of ticket == msg.sender
setPrice(p)       role PRICE            onlyRole(PRICE)
withdrawAll()     3 of 5 people         multisig is the owner
init(owner)       once, at deployment   NONE  <- found!`, note: ['An init without a lock lets the first passer-by become the owner.', 'init-এ তালা না থাকলে পথচলতি যে কেউ এসে মালিক হয়ে যেতে পারে।'] },
            mistakes: [['cancel(id) without looking whose id it is.', 'id কার, না দেখেই cancel(id)।'], ['The admin key lies on the laptop of one person.', 'অ্যাডমিনের চাবি একজনের ল্যাপটপে।']],
            task: ['Make this table for a contract from the internet. Find one function where the answer surprises you.', 'ইন্টারনেট থেকে একটি কন্ট্রাক্ট নিয়ে এই ছকটি বানান। কোন ফাংশনের উত্তর দেখে অবাক হলেন?'], link: 'owasp',
            quiz: [{ q: ['What is a multisig?', 'Multisig কী?'], right: ['Several people must sign', 'কয়েকজনের সই লাগে'], wrong: [['One very long key', 'খুব লম্বা এক চাবি'], ['A quick signature', 'দ্রুত সই']], why: ['One stolen key is not enough.', 'একটি চাবি চুরি হলেই হয় না।'] },
                { q: ['What does a timelock give to users?', 'Timelock ব্যবহারকারীকে কী দেয়?'], right: ['Time to leave before a change', 'বদলের আগে চলে যাওয়ার সময়'], wrong: [['Cheaper gas', 'কম gas'], ['More tokens', 'বেশি টোকেন']], why: ['The change is announced before it works.', 'কাজ করার আগেই বদলটি জানা যায়।'] }] },
        { id: 'oracles', title: ['Prices from outside', 'বাইরের দাম'], min: 25,
            idea: [['A contract cannot look at the internet. An oracle brings prices in. If you take the price from one small exchange on the chain, somebody can push it for one transaction, often with a flash loan: money borrowed and given back within the same transaction.', 'কন্ট্রাক্ট নিজে ইন্টারনেট দেখতে পারে না। বাইরের দাম তার কাছে এনে দেয় oracle। চেইনের ছোট একটিমাত্র বাজার থেকে দাম নিলে কেউ এক লেনদেনের জন্য সেই দাম ঠেলে ওপরে তুলে দিতে পারে। এর জন্য প্রায়ই flash loan নেওয়া হয়, মানে এমন ধার, যা একই লেনদেনের মধ্যেই নেওয়া আর শোধ করা হয়।'],
                ['Better: a feed that joins many sources, an average over time, and your own limits. Check that the price is fresh and above zero, and stop if it jumps too far. The same goes for chance: a block number is no dice, because others can see or influence it.', 'এর চেয়ে ভালো হলো অনেক উৎস মিলিয়ে বানানো feed, কিছু সময়ের গড় দাম, আর নিজের কিছু সীমা। দামটি নতুন কি না আর শূন্যের বেশি কি না দেখে নিন, আর হঠাৎ অনেক লাফ দিলে থেমে যান। লটারির বেলাতেও সাবধান। ব্লকের নম্বর দিয়ে লটারি করা যায় না, কারণ অন্যরা সেটি আগে থেকে দেখতে বা বদলাতে পারে।']],
            example: { code: `Small pool:   100 A and 100 B      price of A = 1 B
Attacker buys 90 A with borrowed B  (pool keeps 100 x 100 = 10,000)
Pool now:     10 A and 1000 B      price of A = 100 B
Your contract: "one A is worth 100 B, borrow as much as you like"

(, int256 p, , uint256 at, ) = feed.latestRoundData();
require(p > 0 && block.timestamp - at < 1 hours, "bad price");`, note: ['Afterwards the attacker turns everything back. Only your money is missing.', 'এরপর আক্রমণকারী দাম আগের জায়গায় ফিরিয়ে দেয়। শুধু আপনার টাকাটা আর ফেরে না।'] },
            mistakes: [['Reading the price at this very moment from one pool.', 'একটিমাত্র pool থেকে ঠিক এই মুহূর্তের দাম নেওয়া।'], ['A lottery with block.timestamp as chance.', 'block.timestamp দিয়ে লটারি করা।']],
            task: ['Calculate the example with a pool of 10,000 and 10,000. How much must the attacker buy to double the price?', '১০,০০০ আর ১০,০০০-এর একটি pool ধরে উদাহরণটি নিজে হিসাব করুন। দাম দ্বিগুণ করতে কতটা কিনতে হবে?'], link: 'dvd',
            quiz: [{ q: ['When must a flash loan be paid back?', 'Flash loan কখন ফেরত দিতে হয়?'], right: ['In the same transaction', 'একই transaction-এ'], wrong: [['After a year', 'এক বছর পরে'], ['Never', 'কখনো না']], why: ['Otherwise everything is undone.', 'না হলে সবকিছুই ফেরত যায়।'] },
                { q: ['Which price is hardest to push?', 'কোন দাম ঠেলে দেওয়া সবচেয়ে কঠিন?'], right: ['A feed of many sources', 'অনেক উৎসের feed'], wrong: [['One small pool', 'একটি ছোট pool'], ['A price typed by a user', 'ব্যবহারকারীর লেখা দাম']], why: ['All of them would have to be moved.', 'সবগুলোকে একসঙ্গে সরাতে হবে।'] }] },
        { id: 'logic-and-inputs', title: ['Logic errors and unchecked calls', 'যুক্তির ভুল ও না দেখা কল'], min: 20,
            idea: [['Many losses come from ordinary mistakes: rounding in favour of the user, a fee counted twice, a limit that is missing. Write the rule in one sentence next to the code and test the edges: 0, 1, the largest number, the same person twice, sender and receiver equal.', 'অনেক ক্ষতির পেছনে থাকে খুব সাধারণ ভুল: ভাঙতি হিসাবে গ্রাহকের দিকে সুবিধা যাওয়া, একই ফি দুবার গোনা, বা কোথাও একটি সীমা না দেওয়া। তাই কোডের পাশে নিয়মটি এক বাক্যে লিখে রাখুন। তারপর কিনারার ঘটনাগুলো পরীক্ষা করুন: ০, ১, সবচেয়ে বড় সংখ্যা, একই মানুষ দুবার, আর নিজেই নিজেকে পাঠানো।'],
                ['A low-level call does not stop when it fails, it only gives back false. If you ignore this, your books say "paid" and nobody got anything. Some tokens also give no answer at all, so use SafeERC20.', 'Low-level call ব্যর্থ হলে থামে না, শুধু false ফেরত দেয়। সেটি না দেখলে আপনার খাতায় লেখা থাকবে “টাকা দেওয়া হয়েছে”, অথচ কেউ কিছুই পাননি। কিছু টোকেন আবার কোনো উত্তরই দেয় না। তাই SafeERC20 ব্যবহার করুন।']],
            example: { code: `// fee 1 %, rule: "the shop never gets less than 1 %"
fee = amount / 100;               99 -> 0      free for small sums!
fee = (amount + 99) / 100;        99 -> 1      rounded up

to.call{value: 5};                              // false? nobody looks
(bool ok, ) = to.call{value: 5}(""); require(ok, "not paid");

token.transfer(to, 5);            // may fail silently with old tokens
token.safeTransfer(to, 5);        // SafeERC20 checks`, note: ['A thousand payments of 99 would have been free.', '৯৯ করে এক হাজারবার পাঠালে একবারও ফি দিতে হতো না।'] },
            mistakes: [['Rounding always down without asking who wins.', 'কার লাভ হচ্ছে তা না ভেবেই সব সময় নিচের দিকে rounding করা।'], ['Testing only with round amounts such as 100.', 'শুধু ১০০-র মতো গোল সংখ্যায় পরীক্ষা।']],
            task: ['Take a contract of your own. Write its three most important rules as sentences and try to break each.', 'নিজের একটি কন্ট্রাক্ট নিন। সবচেয়ে জরুরি তিনটি নিয়ম বাক্যে লিখুন, তারপর প্রতিটি ভাঙার চেষ্টা করুন।'], link: 'solsec',
            quiz: [{ q: ['A low-level call fails. What happens by itself?', 'Low-level call ব্যর্থ হলে নিজে থেকে কী ঘটে?'], right: ['It gives back false and goes on', 'false দেয়, কোড চলতে থাকে'], wrong: [['Everything is undone', 'সব ফেরত যায়'], ['It tries again', 'আবার চেষ্টা করে']], why: ['You must check the answer.', 'উত্তরটি আপনাকেই দেখতে হবে।'] },
                { q: ['50 / 100 with whole numbers?', 'পূর্ণসংখ্যায় 50 / 100 কত?'], right: '0', wrong: ['0.5', '1'], why: ['The rest is dropped.', 'ভাগশেষ বাদ যায়।'] }] }
    ],
    testing: [
        { id: 'unit-tests', title: ['Unit tests with Foundry', 'Foundry দিয়ে unit test'], min: 25,
            idea: [['After release you cannot simply correct a contract. So testing is not the end of the work, it is the work. In Foundry you write tests in Solidity as well. vm.prank changes the caller, vm.warp the time, vm.expectRevert expects a refusal.', 'একবার চালু করে দিলে কন্ট্রাক্টের ভুল আর সহজে ঠিক করা যায় না। তাই test লেখা কাজের শেষ অংশ নয়, এটাই আসল কাজ। Foundry-তে test-ও Solidity দিয়েই লেখা হয়। vm.prank দিয়ে কে ডাকছে তা বদলানো যায়, vm.warp দিয়ে সময়, আর vm.expectRevert বলে যে কলটি আটকে যাওয়ার কথা।'],
                ['Test the refusals more than the successes: not the owner, too late, too little, twice. Each error in the code should have a test that causes it. forge coverage shows which lines were never visited.', 'কাজ হওয়ার চেয়ে আটকে যাওয়াগুলো বেশি পরীক্ষা করুন: মালিক নন, দেরি হয়ে গেছে, টাকা কম, একই কাজ দুবার। কোডে যত এরর আছে, প্রতিটির জন্য অন্তত একটি test থাকা চাই, যা সেটি ঘটায়। কোন লাইনগুলো কোনো test-ই ছুঁয়ে দেখেনি, তা দেখায় forge coverage।']],
            example: { code: `contract TicketTest is Test {
    Ticket t;
    address rina = makeAddr("rina");

    function setUp() public { t = new Ticket(1 ether, block.timestamp + 1 days); }

    function test_StrangerCannotPause() public {
        vm.prank(rina);
        vm.expectRevert(Ticket.NotOwner.selector);
        t.pause();
    }
    function test_TooLate() public {
        vm.warp(block.timestamp + 2 days);
        vm.expectRevert();
        t.buy{value: 1 ether}();
    }
}`, note: ['setUp runs before each test, so none disturbs the other.', 'প্রতিটি test-এর আগে setUp নতুন করে চলে, তাই একটির ফল আরেকটিকে নষ্ট করে না।'] },
            mistakes: [['vm.expectRevert() without saying which error. It also accepts the wrong one.', 'কোন এরর আসার কথা তা না বলে শুধু vm.expectRevert() লেখা। তখন ভুল এরর এলেও test পাস করে যায়।'], ['Only one test: "it works".', 'একটিই টেস্ট: “চলে”।']],
            task: ['Write six tests for your ticket contract, at least four of them refusals.', 'টিকিটের কন্ট্রাক্টের জন্য ছয়টি test লিখুন। অন্তত চারটি হবে এমন, যেখানে কন্ট্রাক্টের “না” বলার কথা।'], link: 'foundryc',
            quiz: [{ q: ['How do you call as another person?', 'অন্য কেউ সেজে ডাকবেন কীভাবে?'], right: 'vm.prank(rina)', wrong: ['vm.warp(rina)', 'login(rina)'], why: ['It changes msg.sender for the next call.', 'পরের কলে msg.sender বদলে দেয়।'] },
                { q: ['What is vm.warp for?', 'vm.warp কেন?'], right: ['To change the time', 'সময় বদলাতে'], wrong: [['To send money', 'টাকা পাঠাতে'], ['To delete tests', 'টেস্ট মুছতে']], why: ['So you need not wait two days.', 'তাই দুই দিন বসে থাকতে হয় না।'] }] },
        { id: 'fuzz-invariant', title: ['Fuzz tests and invariants', 'Fuzz test ও invariant'], min: 30,
            idea: [['A unit test tries the numbers you thought of. A fuzz test tries hundreds you did not. Give the test a parameter and Foundry fills it, 256 times by default, and shows the smallest failing one it can find.', 'Unit test শুধু সেই সংখ্যাগুলো দেখে, যেগুলো আপনার মাথায় এসেছে। Fuzz test এমন কয়েকশ সংখ্যা চেষ্টা করে, যেগুলো আপনি ভাবেননি। Test-এর একটি parameter রাখলেই Foundry সেখানে নানা মান বসায়, সাধারণত ২৫৬ বার, আর যেটিতে ব্যর্থ হয় তার সবচেয়ে ছোট উদাহরণটি খুঁজে দেখায়।'],
                ['An invariant is a sentence that is always true: "the vault holds at least what it owes". Foundry calls your functions in random order, thousands of times, and checks the sentence after each. Finding good sentences is the art. Ask: what would be a catastrophe?', 'Invariant হলো এমন একটি বাক্য, যা সব সময় সত্যি থাকবে, যেমন “সিন্দুকে অন্তত তত টাকা আছে, যতটা মানুষের পাওনা।” Foundry আপনার ফাংশনগুলো এলোমেলো ক্রমে হাজার হাজার বার ডাকে, আর প্রতিবার বাক্যটি মিলিয়ে দেখে। ভালো বাক্য খুঁজে পাওয়াটাই আসল দক্ষতা। নিজেকে জিজ্ঞেস করুন, কী হলে সর্বনাশ হয়ে যাবে?']],
            example: { code: `function testFuzz_FeeIsNeverZero(uint256 amount) public view {
    amount = bound(amount, 1, 1_000_000 ether);
    assertGt(shop.fee(amount), 0);
}
[FAIL: assertion failed: 0 <= 0; counterexample: args=[1]]

function invariant_VaultCanPay() public view {
    assertGe(address(vault).balance, vault.totalOwed());
}`, note: ['The counterexample 1 leads straight to the rounding error.', '১ দিয়েই ব্যর্থ হচ্ছে দেখে বোঝা যায়, ভুলটা rounding-এ।'] },
            mistakes: [['Repeating the formula of the contract in the test. Both are then wrong together.', 'কন্ট্রাক্টের সূত্রটিই test-এ আবার লেখা। তখন দুটোই একসঙ্গে ভুল হয়।'], ['Limits so narrow that nothing interesting is left.', 'মানের সীমা এত ছোট করে দেওয়া যে পরীক্ষা করার মতো কিছু থাকে না।']],
            task: ['Write two fuzz tests and one invariant for ClassPoint. Then put in a mistake and see whether they find it.', 'ClassPoint-এর জন্য দুটি fuzz test আর একটি invariant লিখুন। তারপর ইচ্ছা করে একটি ভুল ঢুকিয়ে দেখুন ধরা পড়ে কি না।'], link: 'forge',
            quiz: [{ q: ['Which is a good invariant for a token?', 'টোকেনের ভালো invariant কোনটি?'], right: ['The sum of all balances is the total supply', 'সব balance-এর যোগফল = total supply'], wrong: [['Rina has 5', 'রিনার আছে ৫'], ['Gas is cheap', 'Gas সস্তা']], why: ['It must be true after every action.', 'প্রতিটি কাজের পরেও কথাটি সত্যি থাকতে হবে।'] },
                { q: ['What does bound() do?', 'bound() কী করে?'], right: ['It brings the random number into a range', 'এলোমেলো সংখ্যাকে সীমার মধ্যে আনে'], wrong: [['It stops the test', 'টেস্ট থামায়'], ['It pays gas', 'Gas দেয়']], why: ['So no test run is wasted.', 'তাই কোনো চেষ্টা নষ্ট হয় না।'] }] },
        { id: 'audit-upgrade', title: ['Audit, pause, upgrade: be honest', 'Audit, pause, upgrade: সৎ থাকুন'], min: 20,
            idea: [['An audit means that experts read the code for some weeks and report what they find. It lowers the risk and proves nothing. Prepare it: tests, a short description, the known weak places. Before that, run Slither, a free tool that finds common mistakes.', 'Audit মানে অভিজ্ঞ কয়েকজন কয়েক সপ্তাহ ধরে কোড পড়েন, আর কী পেলেন তা লিখে জানান। এতে ঝুঁকি কমে, কিন্তু সব ঠিক আছে এমন প্রমাণ হয় না। তাঁদের কাছে যাওয়ার আগে তৈরি হোন: test, ছোট একটি বর্ণনা, আর যে দুর্বলতাগুলো আপনি জানেন। তারও আগে Slither চালান। এটি একটি ফ্রি টুল, যা চেনা ভুলগুলো ধরে দেয়।'],
                ['A contract behind a proxy can be replaced. That repairs bugs and at the same time means: whoever holds the key can change all rules overnight. Neither way is "the right one". Say openly who can do what, and with how much warning.', 'Proxy-র পেছনে রাখা কন্ট্রাক্ট বদলানো যায়। তাতে ভুল ঠিক করা যায়, আবার যাঁর হাতে চাবি আছে তিনি রাতারাতি সব নিয়মও বদলে দিতে পারেন। দুটি পথের কোনোটিই একমাত্র “ঠিক” পথ নয়। কে কী করতে পারেন, আর কত আগে জানাবেন, সেটি সবাইকে খোলাখুলি বলুন।']],
            example: { code: `Release list
[ ] all tests, fuzz and invariants pass
[ ] slither . looked at, each finding answered
[ ] one other person has read every line
[ ] two weeks on a test network, with real users
[ ] source published and verified
[ ] small limit at the start (at most 1,000 in the vault)
[ ] who can pause, who can upgrade, how much warning: on the page
[ ] whom to tell about a bug, and what we do then`, note: ['The small limit is the cheapest insurance on this list.', 'এই তালিকায় সবচেয়ে কম খরচের নিরাপত্তা হলো শুরুতে টাকার ছোট একটি সীমা রাখা।'] },
            mistakes: [['"Audited" as an advert, without a link to the report.', 'রিপোর্টের লিংক না দিয়েই “audited” বলে প্রচার করা।'], ['A new version after the audit that nobody read.', 'Audit শেষে এমন নতুন ভার্সন চালু করা, যা কেউ পড়ে দেখেনি।']],
            task: ['Read one public audit report. Write the most serious finding in your own words and how a test could have found it.', 'সবার জন্য খোলা একটি audit report পড়ুন। সবচেয়ে গুরুতর ভুলটি নিজের ভাষায় লিখুন, আর কোন test থাকলে সেটি ধরা পড়ত তা-ও।'], link: 'testing',
            quiz: [{ q: ['The audit found nothing. The contract is', 'Audit-এ কিছু পাওয়া যায়নি। তার মানে কন্ট্রাক্টটি'], right: ['less risky, not proven safe', 'কম ঝুঁকির, নিরাপদ বলে প্রমাণিত নয়'], wrong: [['perfect', 'নিখুঁত'], ['illegal', 'অবৈধ']], why: ['Audited projects have been robbed too.', 'Audit করা প্রজেক্টও লুট হয়েছে।'] },
                { q: ['What is the price of an upgrade key?', 'Upgrade-এর চাবি থাকার দাম কী?'], right: ['Users must trust its holder', 'যার হাতে চাবি তাকে বিশ্বাস করতে হয়'], wrong: [['Nothing', 'কিছু না'], ['Slower internet', 'ধীর ইন্টারনেট']], why: ['The rules can be changed.', 'নিয়ম বদলানো যায়।'] }] }
    ],
    'apps-and-work': [
        { id: 'wallet-front-end', title: ['A front end that explains', 'বুঝিয়ে বলে এমন front end'], min: 25,
            idea: [['Your page reads the chain through a node and asks the wallet to sign. Libraries such as viem or ethers do the work. Your page never sees the key. Say before the wallet opens what will happen: "You pay 5 points to Karim, network Sepolia, fee about 0.01".', 'আপনার পেজ একটি node-এর মাধ্যমে চেইন থেকে পড়ে, আর সই দরকার হলে ওয়ালেটকে বলে। কাজটা করে দেয় viem বা ethers-এর মতো library। আপনার পেজ কখনো চাবিটি দেখতে পায় না। ওয়ালেট খোলার আগেই জানিয়ে দিন কী হতে যাচ্ছে, যেমন “আপনি করিমকে ৫ point দিচ্ছেন, নেটওয়ার্ক Sepolia, ফি প্রায় ০.০১।”'],
                ['There are more states than on a normal page: no wallet, wrong network, waiting for the signature, refused, sent, in a block, final, failed. Refused is not an error, the person decided. Try the call without sending first (simulate), then the reason comes before the fee.', 'সাধারণ পেজের চেয়ে এখানে অবস্থা অনেক বেশি: ওয়ালেট নেই, ভুল নেটওয়ার্ক, সইয়ের অপেক্ষা, মানা করেছেন, পাঠানো হয়েছে, ব্লকে উঠেছে, চূড়ান্ত, ব্যর্থ। মানুষটি মানা করলে সেটি এরর নয়, তাঁর সিদ্ধান্ত। পাঠানোর আগে কলটি একবার মহড়া দিয়ে নিন (simulate)। তাহলে ফি দেওয়ার আগেই জানা যায় কেন হবে না।']],
            example: { code: `try {
    const { request } = await publicClient.simulateContract({
        address, abi, functionName: 'buy', account, value: parseEther('0.01') });
    show('Please confirm in your wallet');
    const hash = await walletClient.writeContract(request);
    show('Sent. Waiting for a block...');
    const receipt = await publicClient.waitForTransactionReceipt({ hash });
    show(receipt.status === 'success' ? 'You have a ticket' : 'It failed. Only the fee is gone');
} catch (e) {
    show(e.shortMessage ?? 'That did not work');
}`, note: ['viem gives shortMessage, for example "User rejected the request."', 'viem থেকে shortMessage পাওয়া যায়, যেমন “User rejected the request.”'] },
            mistakes: [['Asking for the wallet as soon as the page opens.', 'পেজ খুলতেই ওয়ালেট চাওয়া।'], ['A field for the private key.', 'Private key লেখার ঘর রাখা।']],
            task: ['Build a page for your contract that shows all eight states. Refuse in the wallet and read your own message.', 'আপনার কন্ট্রাক্টের জন্য একটি পেজ বানান, যেখানে আটটি অবস্থাই দেখা যায়। তারপর ওয়ালেটে “না” চেপে নিজের লেখা মেসেজটি পড়ুন।'], link: 'speedrun',
            quiz: [{ q: ['The person refuses in the wallet. This is', 'মানুষটি ওয়ালেটে “না” বললেন। এটি'], right: ['their decision, answer calmly', 'তাঁর সিদ্ধান্ত, শান্তভাবে উত্তর দিন'], wrong: [['a red error', 'লাল এরর'], ['a reason to ask again at once', 'সঙ্গে সঙ্গে আবার চাওয়ার কারণ']], why: ['Nothing is broken.', 'কিছুই ভাঙেনি।'] },
                { q: ['Why simulate first?', 'আগে simulate কেন?'], right: ['To know the reason before paying a fee', 'ফি দেওয়ার আগেই কারণ জানতে'], wrong: [['To hide the call', 'কল লুকাতে'], ['To get the key', 'চাবি পেতে']], why: ['A failed transaction costs too.', 'ব্যর্থ transaction-এও খরচ হয়।'] }] },
        { id: 'events-indexing', title: ['Events and an index that can go back', 'Event, আর পেছনে ফিরতে পারে এমন index'], min: 25,
            idea: [['Contracts cannot answer "all payments of Rina last year". But they can write events, which are cheap and lie outside the storage. Your server reads them block by block into a normal database. Then the page is quick.', '“রিনার গত বছরের সব পেমেন্ট দেখাও”, কন্ট্রাক্ট এমন প্রশ্নের উত্তর দিতে পারে না। তবে সে event লিখতে পারে, যা সস্তা আর storage-এর বাইরে থাকে। আপনার সার্ভার ব্লক ধরে ধরে সেগুলো পড়ে সাধারণ একটি ডেটাবেসে রাখে। তখন পেজ দ্রুত খোলে।'],
                ['The hard part is the reorg: the newest blocks can be replaced. So keep the hash of each block that you read. If the next block names another parent, go back until they agree, delete those events and read again. Mark young entries as "not final yet".', 'কঠিন অংশটি হলো reorg, কারণ নতুন ব্লকগুলো বদলে যেতে পারে। তাই যত ব্লক পড়বেন, প্রতিটির hash রেখে দিন। পরের ব্লকটি যদি আগের ব্লক হিসেবে অন্য কিছু বলে, তাহলে যেখানে মিল আছে সেই পর্যন্ত পেছান, ওই event-গুলো মুছে আবার পড়ুন। আর একদম নতুন তথ্যের পাশে লিখুন “এখনো চূড়ান্ত নয়”।']],
            example: { code: `event Paid(address indexed from, address indexed to, uint256 amount);
emit Paid(msg.sender, to, amount);

Index has    100 aa   101 bb   102 cc
New block    103, parent = dd          dd is not cc!
Go back      102: chain says dd  -> delete events of 102
             101: chain says bb  -> agrees, stop
Read again   102 dd, 103`, note: ['"indexed" makes a field searchable, at most three per event.', '“indexed” লিখলে ওই ঘরটি ধরে খোঁজা যায়। একটি event-এ এমন ঘর সর্বোচ্চ তিনটি হতে পারে।'] },
            mistakes: [['Only ever adding and never going back.', 'শুধু যোগ করা, পেছনে না ফেরা।'], ['Reading an event twice and counting the money twice.', 'এক event দুবার পড়ে টাকা দুবার গোনা।']],
            task: ['Do the lab. Then draw as a flow what your server does with each new block.', 'ল্যাবটি করুন। তারপর নতুন ব্লক এলে সার্ভার কী কী করে, তার একটি ছবি আঁকুন।'], link: 'cs251',
            quiz: [{ q: ['How do you notice a reorg?', 'Reorg বুঝবেন কীভাবে?'], right: ['The new block has another parent hash', 'নতুন ব্লকের parent hash মেলে না'], wrong: [['The page is slow', 'পেজ ধীর'], ['The price falls', 'দাম কমে']], why: ['Your last block is no longer in the chain.', 'আপনার শেষ ব্লক আর চেইনে নেই।'] },
                { q: ['Why use events?', 'Event ব্যবহার করবেন কেন?'], right: ['A cheap history for apps', 'অ্যাপের জন্য সস্তা ইতিহাস'], wrong: [['To keep secrets', 'গোপন রাখতে'], ['To stop the contract', 'কন্ট্রাক্ট থামাতে']], why: ['Storage would cost far more.', 'Storage-এ অনেক বেশি খরচ হতো।'] }] },
        { id: 'private-chains-work', title: ['Private chains and an honest career', 'Private chain ও সৎ ক্যারিয়ার'], min: 20,
            idea: [['Banks, ports and hospitals sometimes share records on a closed network such as Hyperledger Fabric: known members, no coin, rights for each. It fits when several companies write together and none may be the boss. Often a shared database with a contract on paper is still simpler.', 'ব্যাংক, বন্দর বা হাসপাতাল কখনো কখনো Hyperledger Fabric-এর মতো বন্ধ নেটওয়ার্কে তথ্য ভাগ করে। সেখানে কারা আছেন সবাই জানেন, কোনো কয়েন নেই, আর প্রত্যেকের আলাদা অধিকার আছে। কয়েকটি কোম্পানি একসঙ্গে লিখবে, কিন্তু কেউ একা কর্তা হবে না, এমন হলে এটি মানায়। তবে অনেক সময় একটি ভাগাভাগি করা ডেটাবেস আর কাগজের একটি চুক্তিই বেশি সহজ।'],
                ['For work, build things that can be checked: three small contracts with tests, one audit report of your own, one app. The skills also count elsewhere: testing, security, distributed systems. Choose companies that say plainly where their money comes from.', 'চাকরির জন্য এমন কিছু বানান, যা অন্যরা যাচাই করতে পারেন: test-সহ ছোট তিনটি কন্ট্রাক্ট, নিজের লেখা একটি audit report, আর একটি অ্যাপ। এই দক্ষতাগুলো অন্য কাজেও লাগে, যেমন test লেখা, নিরাপত্তা, আর অনেক কম্পিউটার মিলে চলা সিস্টেম। এমন কোম্পানি বাছুন, যারা পরিষ্কার বলে তাদের টাকা কোথা থেকে আসে।']],
            example: { code: `Portfolio                                   shows
vault with fuzz tests and invariants         care
audit report on a public practice contract   reading and writing
ticket app with all eight states             people come first
page "why no blockchain here"                judgement

Questions to a company
  What does the product earn, without the coin?
  Who can stop or change the contracts?
  In which currency and under which law am I paid?`, note: ['The fourth piece is rare, and interviewers remember it.', 'চার নম্বরটি খুব কম মানুষ করেন, তাই ইন্টারভিউতে সেটিই মনে থাকে।'] },
            mistakes: [['A portfolio of copied courses without own tests.', 'কোর্স থেকে কপি করা পোর্টফোলিও, যাতে নিজের লেখা কোনো test নেই।'], ['Accepting work that needs you to recruit others.', 'অন্যদের টেনে আনতে হয় এমন কাজ নেওয়া।']],
            task: ['Write a one-page audit of a practice contract: summary, three findings, repair, and what you did not check.', 'অনুশীলনের একটি কন্ট্রাক্ট নিয়ে এক পাতার audit লিখুন: সারাংশ, তিনটি ভুল, কীভাবে ঠিক হবে, আর কোন অংশ আপনি দেখেননি।'], link: 'dvd',
            quiz: [{ q: ['When can a private chain fit?', 'Private chain কখন মানায়?'], right: ['Several companies write and none may be boss', 'কয়েকটি কোম্পানি একসঙ্গে লেখে, কেউ একা কর্তা নয়'], wrong: [['For your own notes', 'নিজের নোটের জন্য'], ['For one shop', 'এক দোকানের জন্য']], why: ['Otherwise a database is simpler.', 'না হলে ডেটাবেসই সহজ।'] },
                { q: ['A job asks you to bring five paying friends. You', 'চাকরি দেওয়ার আগে বলা হলো, টাকা দেবে এমন পাঁচজন বন্ধু আনতে হবে। আপনি কী করবেন?'], right: ['walk away', 'সরে আসবেন'], wrong: [['bring three', 'তিনজন আনবেন'], ['pay yourself', 'নিজে টাকা দেবেন']], why: ['That is the sign of a pyramid scheme.', 'এটি pyramid প্রতারণার চিহ্ন।'] }] }
    ]
});
