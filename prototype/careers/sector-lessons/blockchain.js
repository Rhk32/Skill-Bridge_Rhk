// Lessons of the blockchain sector. Format: careers/sector-lessons.js.
SectorLessons.add('blockchain', {
    blocks: [
        { id: 'hashes', title: ['A hash is a fingerprint', 'Hash হলো আঙুলের ছাপ'], min: 20,
            idea: [['A hash function turns any data into a short text of fixed length. The same data gives the same hash. Change one letter and everything looks different. And you cannot go back from the hash to the data, only try and compare.', 'Hash function যেকোনো ডেটাকে বাঁধা দৈর্ঘ্যের ছোট লেখায় বদলায়। একই ডেটাতে একই hash। একটি অক্ষর বদলালে সব আলাদা দেখায়। আর hash থেকে ডেটাতে ফেরা যায় না, শুধু আন্দাজ করে মেলানো যায়।'],
                ['So with 32 bytes you can prove that a file of 2 GB has not been changed. Bitcoin uses SHA-256, Ethereum Keccak-256. A hash hides nothing that can be guessed: hash all phone numbers of a country and you have a list to look them up.', 'তাই মাত্র ৩২ byte দিয়ে প্রমাণ করা যায় যে ২ GB-র ফাইল বদলায়নি। Bitcoin-এ SHA-256, Ethereum-এ Keccak-256। যা আন্দাজ করা যায় hash তা লুকায় না: দেশের সব ফোন নম্বর hash করলে মিলিয়ে দেখার তালিকা তৈরি হয়ে যায়।']],
            example: { code: `SHA-256 (first 16 of 64 characters)
"Rina gets 500"   fe1fb0dcb2bf7a8b...
"Rina gets 900"   f52e85eaa2ff0faa...

python3 -c "import hashlib; print(hashlib.sha256(b'Rina gets 500').hexdigest())"`, note: ['One digit changed, and no part of the fingerprint is alike.', 'একটি অঙ্ক বদলেছে, ছাপের কোনো অংশই আর মেলে না।'] },
            mistakes: [['Calling a hash encryption. Encryption can be opened with a key, a hash cannot.', 'Hash-কে encryption বলা। Encryption চাবি দিয়ে খোলা যায়, hash যায় না।'], ['Publishing the hash of a phone number and thinking it is hidden.', 'ফোন নম্বরের hash প্রকাশ করে সেটি গোপন ভাবা।']],
            task: ['Hash a text file, change one space and hash it again. Then hash your name in small and capital letters.', 'একটি টেক্সট ফাইলের hash নিন, একটি space বদলে আবার নিন। তারপর নিজের নামের ছোট ও বড় অক্ষরে hash দেখুন।'], link: 'demo',
            quiz: [{ q: ['One letter of the data changes. The hash', 'ডেটার একটি অক্ষর বদলাল। Hash'], right: ['is completely different', 'পুরোপুরি আলাদা'], wrong: [['changes one letter', 'একটি অক্ষর বদলায়'], ['stays the same', 'একই থাকে']], why: ['That makes every change visible.', 'তাই যেকোনো বদল চোখে পড়ে।'] },
                { q: ['Can you calculate the data from the hash?', 'Hash থেকে ডেটা বের করা যায়?'], right: ['No, only guess and compare', 'না, শুধু আন্দাজ করে মেলানো যায়'], wrong: [['Yes, with the key', 'হ্যাঁ, চাবি দিয়ে'], ['Yes, always', 'হ্যাঁ, সব সময়']], why: ['The way goes in one direction.', 'পথটি একমুখী।'] }] },
        { id: 'chain-of-blocks', title: ['Why old blocks are hard to change', 'পুরোনো ব্লক বদলানো কঠিন কেন'], min: 20,
            idea: [['A block holds transactions, a time and the hash of the block before. If someone changes block 5, its hash changes. Block 6 still holds the old hash, so the chain is broken there, and everyone can see it.', 'একটি ব্লকে থাকে transaction, সময় আর আগের ব্লকের hash। কেউ ৫ নম্বর ব্লক বদলালে তার hash বদলায়। ৬ নম্বরে তখনো পুরোনো hash, তাই চেইন সেখানে ভাঙা, আর সবাই তা দেখতে পায়।'],
                ['A cheater could recalculate 6, 7, 8 and so on. Hashes alone do not stop that. What stops it are thousands of copies and the cost of making blocks. A chain on one computer of one company is therefore only a slow database.', 'ঠগ চাইলে ৬, ৭, ৮ আবার হিসাব করতে পারে। শুধু hash তা আটকায় না। আটকায় হাজার হাজার কপি আর ব্লক বানানোর খরচ। তাই এক কোম্পানির এক কম্পিউটারে রাখা চেইন আসলে একটি ধীর ডেটাবেস।']],
            example: { code: `Block 5  prev 9a1c  "Rina 500"    hash 7be2
Block 6  prev 7be2  "Karim 80"    hash 13f0
Block 7  prev 13f0  "Mita 40"     hash c455

Change block 5 to "Rina 900"  ->  hash 04d8
Block 6 says prev 7be2, but it is 04d8   BROKEN`, note: ['The short hashes are made-up. Real ones have 64 characters.', 'ছোট hash-গুলো বানানো। আসলগুলোতে ৬৪ অক্ষর থাকে।'] },
            mistakes: [['"Blockchain data cannot be wrong." Wrong data stays wrong for ever.', '“Blockchain-এর ডেটা ভুল হতে পারে না।” ভুল লিখলে চিরকাল ভুলই থাকে।'], ['Believing that hashes alone make it safe.', 'শুধু hash-এই নিরাপদ ভাবা।']],
            task: ['In the demo change block 2 of 5 and repair the chain by mining. How many blocks did you have to redo?', 'Demo-তে ৫টির ২ নম্বর ব্লক বদলে mining করে চেইন ঠিক করুন। কয়টি ব্লক আবার করতে হলো?'], link: 'demo',
            quiz: [{ q: ['What connects block 6 to block 5?', '৬ নম্বর ব্লক কীভাবে ৫-এর সঙ্গে জোড়া?'], right: ['The hash of block 5 stands in it', 'তার ভেতরে ৫-এর hash আছে'], wrong: [['The same time', 'একই সময়'], ['The same owner', 'একই মালিক']], why: ['A change in 5 therefore breaks 6.', 'তাই ৫ বদলালে ৬-এ ভাঙে।'] },
                { q: ['A chain of one company on one computer is', 'এক কোম্পানির এক কম্পিউটারে চেইন মানে'], right: ['a slow database', 'একটি ধীর ডেটাবেস'], wrong: [['very safe', 'খুব নিরাপদ'], ['a new coin', 'নতুন কয়েন']], why: ['The owner can rewrite everything.', 'মালিক সবকিছু আবার লিখতে পারে।'] }] },
        { id: 'consensus', title: ['How strangers agree', 'অচেনারা কীভাবে একমত হয়'], min: 25,
            idea: [['Who may write the next block? With proof of work, computers race to find a hash that begins with enough zeros. That costs electricity, so cheating is dear. Bitcoin works like this. With proof of stake, people lock up coins and are chosen by chance; who cheats loses a part. Ethereum does this since September 2022.', 'পরের ব্লক কে লিখবে? Proof of work-এ কম্পিউটারগুলো এমন hash খোঁজে, যার শুরুতে যথেষ্ট শূন্য। এতে বিদ্যুৎ লাগে, তাই ঠকানোর খরচ বেশি। Bitcoin এভাবে চলে। Proof of stake-এ মানুষ কয়েন জমা রাখেন, লটারির মতো বাছাই হয়, ঠকালে একটি অংশ যায়। Ethereum ২০২২-এর সেপ্টেম্বর থেকে এভাবে।'],
                ['Shortly after a block, another one can still replace it (a reorg). So wait: for coffee one block, for a car many more. On Ethereum a block counts as final after about 13 minutes in normal times. Your app must show "waiting" honestly.', 'নতুন ব্লকের জায়গায় একটু পরে অন্যটি আসতে পারে (reorg)। তাই অপেক্ষা করুন: চায়ের দামে এক ব্লক, গাড়ির দামে অনেক বেশি। Ethereum-এ সাধারণ অবস্থায় প্রায় ১৩ মিনিট পরে ব্লক চূড়ান্ত ধরা হয়। আপনার অ্যাপে সৎভাবে “অপেক্ষা” দেখান।']],
            example: { code: `Ethereum: one slot 12 s, 32 slots = one epoch = 6.4 minutes
final after about two epochs = 12.8 minutes

App shows
0 s       "sent"
12 s      "in a block"
13 min    "final"        <- now hand over the car`, note: ['The times are for normal operation and can become longer.', 'সময়গুলো স্বাভাবিক অবস্থার। কখনো বেশিও লাগতে পারে।'] },
            mistakes: [['Giving goods away when a payment is only "sent".', 'পেমেন্ট শুধু “sent” দেখেই জিনিস দিয়ে দেওয়া।'], ['Saying "blockchain is green" or "is dirty" without saying which kind.', 'কোন ধরনের না বলে “পরিবেশবান্ধব” বা “ক্ষতিকর” বলা।']],
            task: ['Explain both ways to a friend in two minutes without the word "crypto". What did they not understand?', '“Crypto” শব্দটি না বলে দুই মিনিটে বন্ধুকে দুটি উপায় বোঝান। কোনটি বোঝেননি?'], link: 'cs251',
            quiz: [{ q: ['What can a cheater lose with proof of stake?', 'Proof of stake-এ ঠগ কী হারাতে পারে?'], right: ['A part of the locked coins', 'জমা রাখা কয়েনের একটি অংশ'], wrong: [['Only electricity', 'শুধু বিদ্যুৎ'], ['Nothing', 'কিছু না']], why: ['The stake is a deposit.', 'Stake হলো জামানত।'] },
                { q: ['What is a reorg?', 'Reorg কী?'], right: ['Recent blocks are replaced', 'নতুন কিছু ব্লক বদলে যায়'], wrong: [['A new wallet', 'নতুন ওয়ালেট'], ['A higher price', 'দাম বাড়া']], why: ['So "in a block" is not yet final.', 'তাই “ব্লকে আছে” মানেই চূড়ান্ত নয়।'] }] },
        { id: 'need-one', title: ['Do you need a blockchain at all?', 'আদৌ কি blockchain লাগবে?'], min: 15,
            idea: [['Ask four questions. Do several parties write the data? Do they not trust each other? Is there nobody they all accept as keeper? Must the history stay visible? Only with four times yes is a chain worth its cost. Most ideas end at question two.', 'চারটি প্রশ্ন করুন। একাধিক পক্ষ কি ডেটা লেখে? তারা কি একে অন্যকে বিশ্বাস করে না? সবাই মানে এমন কেউ কি নেই? ইতিহাস কি খোলা থাকতেই হবে? চারবারই হ্যাঁ হলে তবেই চেইনের খরচ পোষায়। বেশির ভাগ ভাবনা দ্বিতীয় প্রশ্নেই শেষ।'],
                ['And a chain knows only what is written to it. "This mango is organic" can be a lie on a blockchain as well. For proof that a file existed on a day, a hash with a signature is often enough. Saying this in a competition makes you stronger, not weaker.', 'আর চেইন শুধু জানে তাতে যা লেখা হয়। “এই আম বিষমুক্ত” কথাটি blockchain-এও মিথ্যা হতে পারে। কোনো দিন একটি ফাইল ছিল, এটুকু প্রমাণে সই-সহ hash-ই অনেক সময় যথেষ্ট। প্রতিযোগিতায় এটি বললে আপনি দুর্বল নন, শক্তিশালী হন।']],
            example: { code: `Idea                          1 many  2 no trust  3 no keeper  4 public   use
School marks                    no       -            -            -       database
One bank's accounts             no       -            -            -       database
Certificates of 40 unis        yes      little       no           yes      signed files,
                                                                           hash list
Payments between strangers     yes      yes          yes          yes      chain`, note: ['Line 3: a public list of hashes gives nearly everything without a coin.', 'তৃতীয় লাইন: কয়েন ছাড়া শুধু hash-এর খোলা তালিকাতেই প্রায় সব পাওয়া যায়।'] },
            mistakes: [['Adding a blockchain because the jury may like the word.', 'বিচারকদের শব্দটি ভালো লাগবে ভেবে blockchain জুড়ে দেওয়া।'], ['Personal data on a public chain.', 'খোলা চেইনে মানুষের ব্যক্তিগত তথ্য রাখা।']],
            task: ['Put five blockchain ideas from the internet through the four questions. How many are left?', 'ইন্টারনেট থেকে পাঁচটি blockchain ভাবনা নিয়ে চার প্রশ্ন করুন। কয়টি টেকে?'], link: 'book',
            quiz: [{ q: ['One trusted office keeps the records. Best choice?', 'বিশ্বস্ত একটি অফিস তথ্য রাখে। কোনটি ভালো?'], right: ['A database', 'Database'], wrong: [['A blockchain', 'Blockchain'], ['A new coin', 'নতুন কয়েন']], why: ['It is cheaper, faster and can be corrected.', 'সস্তা, দ্রুত, ভুলও ঠিক করা যায়।'] },
                { q: ['A false origin is written on the chain. Now it is', 'চেইনে মিথ্যা উৎস লেখা হলো। এখন এটি'], right: ['still false, and permanent', 'মিথ্যাই, আর চিরস্থায়ী'], wrong: [['true', 'সত্যি'], ['deleted by the network', 'নেটওয়ার্ক মুছে দেয়']], why: ['The chain protects the entry, not the truth.', 'চেইন লেখাটিকে রক্ষা করে, সত্যকে নয়।'] }] }
    ],
    'keys-and-safety': [
        { id: 'keys', title: ['The key is the owner', 'চাবি যার, সম্পদ তার'], min: 20,
            idea: [['A wallet holds no coins. It holds keys. The private key is a huge secret number, the public key and the address are calculated from it. You sign with the private key, everybody can check the signature with the public one.', 'ওয়ালেটে কয়েন থাকে না, থাকে চাবি। Private key হলো বিশাল এক গোপন সংখ্যা, তা থেকেই public key আর address হিসাব হয়। Private key দিয়ে আপনি সই করেন, public key দিয়ে সবাই তা মিলিয়ে দেখতে পারে।'],
                ['There is no "forgot password". Who has the key has everything, who loses it has nothing. The 12 or 24 words can rebuild all keys. Write them on paper, never in a photo, a chat or a cloud. For learning use a separate wallet with test coins only.', '“Password ভুলে গেছি” বলে কিছু নেই। যার কাছে চাবি, সব তার। হারালে কিছুই থাকে না। ১২ বা ২৪টি শব্দ দিয়ে সব চাবি আবার বানানো যায়। কাগজে লিখুন, ছবি, চ্যাট বা ক্লাউডে কখনো নয়। শেখার জন্য শুধু টেস্ট কয়েনের আলাদা ওয়ালেট রাখুন।']],
            example: { code: `private key  ->  public key  ->  address 0x71C7...976F
   secret         may be known      give it to others

sign("pay 5 to Karim", private key)  ->  signature
check("pay 5 to Karim",  signature, address)  ->  true
check("pay 50 to Karim", signature, address)  ->  false`, note: ['The signature fits only this text. Changing 5 to 50 makes it worthless.', 'সই শুধু এই লেখার জন্যই। ৫ বদলে ৫০ করলে সেটি আর কাজ করে না।'] },
            mistakes: [['A photo of the seed phrase "just for today".', '“শুধু আজকের জন্য” seed phrase-এর ছবি তোলা।'], ['A private key in the code on GitHub. Programs look for them all day.', 'GitHub-এর কোডে private key। এগুলো খুঁজতে সারা দিন প্রোগ্রাম চলে।']],
            task: ['Make a wallet for tests, sign a message and let a friend check it. Write down why the friend needs no secret.', 'পরীক্ষার ওয়ালেট বানিয়ে একটি বার্তা সই করুন, বন্ধু মিলিয়ে দেখুক। বন্ধুর কেন গোপন কিছু লাগে না, লিখুন।'], link: 'intro',
            quiz: [{ q: ['What do you give to someone who wants to pay you?', 'কেউ আপনাকে টাকা দিতে চাইলে কী দেবেন?'], right: ['The address', 'Address'], wrong: [['The seed phrase', 'Seed phrase'], ['The private key', 'Private key']], why: ['With the other two they could take everything.', 'বাকি দুটি পেলে সব নিয়ে যেতে পারে।'] },
                { q: ['Who can restore a lost private key?', 'হারানো private key কে ফেরাতে পারে?'], right: ['Only you, with the seed phrase', 'শুধু আপনি, seed phrase দিয়ে'], wrong: [['The support team', 'সাপোর্ট দল'], ['The police', 'পুলিশ']], why: ['Nobody else has a copy.', 'আর কারও কাছে কপি নেই।'] }] },
        { id: 'read-before-sign', title: ['Read before you sign', 'সইয়ের আগে পড়ুন'], min: 20,
            idea: [['A wallet window asks for different things. A payment sends now. An approval allows a contract to take tokens later, often without limit. A signature costs no fee and looks harmless, but can also give away tokens.', 'ওয়ালেটের window নানা জিনিস চায়। পেমেন্ট এখনই পাঠায়। Approval একটি কন্ট্রাক্টকে পরে টোকেন নেওয়ার অনুমতি দেয়, অনেক সময় সীমা ছাড়া। Signature-এ ফি লাগে না, নিরীহ দেখায়, কিন্তু এতেও টোকেন চলে যেতে পারে।'],
                ['Three questions before each click: which site is asking (read the address), what is allowed and how much, and to whom? If you do not understand it, the answer is no. Give only the amount you need, and take old approvals back.', 'প্রতিটি ক্লিকের আগে তিন প্রশ্ন: কোন সাইট চাইছে (ঠিকানা পড়ুন), কী অনুমতি আর কত, কাকে? না বুঝলে উত্তর “না”। যতটুকু লাগে ততটুকুই দিন, পুরোনো approval ফেরত নিন।']],
            example: { code: `Window says                                      Meaning
Send 0.1 ETH to 0x71C7...                        gone now
approve(0x9f2A..., 50 USDC)                      may take up to 50
approve(0x9f2A..., 115792089237316195...)        may take EVERYTHING, always
setApprovalForAll(0x9f2A..., true)               may take all your NFTs
Sign in: "shop.example wants you to sign in"     only a login, if the site is right`, note: ['The very long number is 2 to the power of 256 minus 1: without limit.', 'খুব লম্বা সংখ্যাটি হলো ২-এর ঘাত ২৫৬ বিয়োগ ১: মানে সীমা নেই।'] },
            mistakes: [['"It costs no fee, so it cannot hurt."', '“Fee লাগে না, তাই ক্ষতি নেই” ভাবা।'], ['Coming to a wallet site through an advert.', 'বিজ্ঞাপন থেকে ওয়ালেটের সাইটে যাওয়া।']],
            task: ['Do the lab, then write for your own app one plain sentence for each kind of window.', 'ল্যাবটি করুন, তারপর নিজের অ্যাপের জন্য প্রতিটি window-র একটি সহজ বাক্য লিখুন।'], link: 'scams',
            quiz: [{ q: ['approve with an endless amount means', 'সীমা ছাড়া approve মানে'], right: ['the contract may take all of this token later', 'কন্ট্রাক্ট পরে এই টোকেনের সব নিতে পারে'], wrong: [['you pay now', 'এখনই টাকা যায়'], ['you get tokens', 'আপনি টোকেন পান']], why: ['It stays valid until you take it back.', 'ফেরত না নেওয়া পর্যন্ত চালু থাকে।'] },
                { q: ['You do not understand the window. You', 'Window-টি বুঝছেন না। আপনি'], right: ['refuse', '“না” বলবেন'], wrong: [['sign quickly', 'দ্রুত সই করবেন'], ['try with a larger amount', 'বেশি টাকায় চেষ্টা করবেন']], why: ['A signature cannot be taken back.', 'সই ফেরত নেওয়া যায় না।'] }] },
        { id: 'scams-and-law', title: ['Scams, jobs and the law', 'প্রতারণা, চাকরি ও আইন'], min: 20,
            idea: [['The tricks repeat: double your coins, support that asks for your words, a friendly stranger with a sure investment, a job test that is a program. The signs are always hurry, secrecy and a promise. Nobody honest needs your seed phrase.', 'কৌশলগুলো ঘুরেফিরে একই: কয়েন দ্বিগুণ, সাপোর্ট সেজে শব্দগুলো চাওয়া, অচেনা বন্ধুর নিশ্চিত বিনিয়োগ, চাকরির পরীক্ষার নামে একটি প্রোগ্রাম। চিহ্ন সব সময় তিনটি: তাড়া, গোপনীয়তা, আর বড় প্রতিশ্রুতি। সৎ কারও আপনার seed phrase লাগে না।'],
                ['Law differs by country. In January 2026 a report said that the authorities in Bangladesh treat the use of crypto as illegal under financial laws. Learning to program with free test coins is another thing than trading. Rules change, so read the linked report and newer news, and ask a lawyer before money is involved.', 'আইন দেশভেদে আলাদা। ২০২৬-এর জানুয়ারির একটি প্রতিবেদন বলছে, বাংলাদেশে কর্তৃপক্ষ আর্থিক আইনে crypto-র ব্যবহারকে অবৈধ ধরে। ফ্রি টেস্ট কয়েন দিয়ে programming শেখা আর কেনাবেচা এক জিনিস নয়। নিয়ম বদলায়, তাই দেওয়া প্রতিবেদন আর নতুন খবর পড়ুন, টাকা জড়ানোর আগে আইনজীবীর পরামর্শ নিন।']],
            example: { code: `"Hi, we saw your GitHub. 6,000 USD a month, start today.
Please run our test project, npm install, before 18:00."

hurry            before 18:00
too good         6,000 for a beginner, no talk
runs on your PC  npm install can start any program

Answer: read the code first, run it only in a separate machine
without keys, or simply leave it`, note: ['Developers are a favourite target, because they have keys and run foreign code.', 'ডেভেলপাররা প্রিয় শিকার, কারণ তাঁদের কাছে চাবি থাকে, আর অন্যের কোড চালান।'] },
            mistakes: [['Taking a salary in coins without knowing the law.', 'আইন না জেনে কয়েনে বেতন নেওয়া।'], ['Being ashamed and telling nobody after a scam.', 'ঠকে গিয়ে লজ্জায় কাউকে না বলা।']],
            task: ['Collect five scam messages from the internet. Mark hurry, secrecy and promise in each.', 'ইন্টারনেট থেকে পাঁচটি প্রতারণার বার্তা জোগাড় করুন। প্রতিটিতে তাড়া, গোপনীয়তা আর প্রতিশ্রুতি চিহ্নিত করুন।'], link: 'law',
            quiz: [{ q: ['"Support" asks for your 12 words. This is', '“Support” আপনার ১২টি শব্দ চাইছে। এটি'], right: ['always a scam', 'সব সময় প্রতারণা'], wrong: [['normal', 'স্বাভাবিক'], ['needed for updates', 'আপডেটে লাগে']], why: ['The words are the whole wallet.', 'শব্দগুলোই পুরো ওয়ালেট।'] },
                { q: ['A safe way to learn?', 'শেখার নিরাপদ উপায়?'], right: ['Free test coins', 'ফ্রি টেস্ট কয়েন'], wrong: [['Your savings', 'আপনার সঞ্চয়'], ['A loan', 'ধার']], why: ['They have no value and work the same.', 'এগুলোর দাম নেই, কিন্তু কাজ একই।'] }] }
    ],
    solidity: [
        { id: 'first-contract', title: ['State, functions and visibility', 'State, ফাংশন ও visibility'], min: 25,
            idea: [['A contract is a small program with its own storage on the chain. State variables stay for ever, functions change them. view only reads. external and public can be called from outside, internal and private only from the code.', 'কন্ট্রাক্ট হলো চেইনে নিজের জমা জায়গাসহ একটি ছোট প্রোগ্রাম। State variable চিরকাল থাকে, ফাংশন সেগুলো বদলায়। view শুধু পড়ে। external আর public বাইরে থেকে ডাকা যায়, internal আর private শুধু কোডের ভেতর থেকে।'],
                ['"private" does not mean secret. Everyone can read the storage of the chain, private only stops other contracts from reading the name. Never store a password there. Numbers are whole: there is no 0.5, so count money in the smallest unit.', '“private” মানে গোপন নয়। চেইনের জমা তথ্য সবাই পড়তে পারে, private শুধু অন্য কন্ট্রাক্টকে নামটি পড়তে দেয় না। সেখানে পাসওয়ার্ড রাখবেন না। সংখ্যা সব পূর্ণ: ০.৫ নেই, তাই টাকা গুনুন সবচেয়ে ছোট এককে।']],
            example: { code: `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Counter {
    uint256 public count;              // can be read by all
    uint256 private lucky = 7;         // can be read as well, with a tool

    function add(uint256 n) external { count += n; }
    function twice() external view returns (uint256) { return count * 2; }
}`, note: ['public on a variable makes a reading function by itself.', 'Variable-এ public লিখলে পড়ার ফাংশন নিজে থেকেই তৈরি হয়।'] },
            mistakes: [['A secret answer of a quiz in a private variable.', 'Quiz-এর গোপন উত্তর private variable-এ রাখা।'], ['5 / 2 * 100. Whole numbers give 200. Multiply first.', '5 / 2 * 100 লেখা। পূর্ণসংখ্যায় হয় ২০০। আগে গুণ করুন।']],
            task: ['Write Counter in Remix, add reset() and a largest value. Deploy it in the test environment of the browser.', 'Remix-এ Counter লিখুন, reset() আর একটি সর্বোচ্চ সীমা যোগ করুন। ব্রাউজারের পরীক্ষার পরিবেশে deploy করুন।'], link: 'remix',
            quiz: [{ q: ['Is a private variable secret?', 'Private variable কি গোপন?'], right: ['No, everyone can read the chain', 'না, চেইন সবাই পড়তে পারে'], wrong: [['Yes', 'হ্যাঁ'], ['Only at night', 'শুধু রাতে']], why: ['private is a rule for code, not for people.', 'private নিয়মটি কোডের জন্য, মানুষের জন্য নয়।'] },
                { q: ['7 / 2 in Solidity with variables?', 'Solidity-তে variable-সহ 7 / 2 কত?'], right: '3', wrong: ['3.5', '4'], why: ['The rest is cut off.', 'ভাগশেষ বাদ যায়।'] }] },
        { id: 'require-revert', title: ['Rules: require, revert and undo', 'নিয়ম: require, revert ও ফেরত'], min: 20,
            idea: [['A call either works completely or leaves no trace. If a check fails, revert undoes all changes of the whole call. So check first and give a reason. Custom errors are cheaper than long texts and can carry values.', 'একটি কল হয় পুরোটা হয়, নয় কোনো চিহ্নই রাখে না। কোনো শর্ত না মিললে revert পুরো কলের সব বদল ফেরত নেয়। তাই আগে শর্ত দেখুন, কারণও বলুন। Custom error লম্বা লেখার চেয়ে সস্তা, সঙ্গে মানও দিতে পারে।'],
                ['Since version 0.8 a sum that gets too large also reverts by itself. The caller still pays for the gas used until then. So put the cheap checks at the beginning.', '0.8 ভার্সন থেকে যোগফল সীমার বাইরে গেলেও নিজে থেকে revert হয়। তবে তত দূর পর্যন্ত খরচ হওয়া gas-এর দাম দিতেই হয়। তাই সস্তা শর্তগুলো শুরুতে রাখুন।']],
            example: { code: `error TooLate(uint256 deadline);
error TooLittle(uint256 sent, uint256 needed);

function buy() external payable {
    if (block.timestamp > deadline) revert TooLate(deadline);
    if (msg.value < price) revert TooLittle(msg.value, price);
    owner = msg.sender;
}`, note: ['The app can turn TooLittle(3, 5) into a kind sentence for people.', 'অ্যাপ TooLittle(3, 5)-কে মানুষের জন্য সহজ বাক্যে বদলাতে পারে।'] },
            mistakes: [['if (wrong) return; The caller believes it worked.', 'if (wrong) return; লেখা। যে ডাকল সে ভাবে কাজ হয়েছে।'], ['Checking after the money has been sent.', 'টাকা পাঠানোর পরে শর্ত দেখা।']],
            task: ['Write a ticket contract with three rules and three errors. Break each rule in Remix and read the message.', 'তিন নিয়ম আর তিন এররসহ একটি টিকিটের কন্ট্রাক্ট লিখুন। Remix-এ প্রতিটি নিয়ম ভেঙে বার্তা পড়ুন।'], link: 'zombies',
            quiz: [{ q: ['Line 9 of a function reverts. What about the change in line 3?', 'ফাংশনের ৯ নম্বর লাইনে revert। ৩ নম্বরের বদল?'], right: ['It is undone', 'ফেরত যায়'], wrong: [['It stays', 'থেকে যায়'], ['It is doubled', 'দ্বিগুণ হয়']], why: ['All or nothing.', 'হয় সব, নয় কিছুই না।'] },
                { q: ['Who pays for a failed call?', 'ব্যর্থ কলের gas কে দেয়?'], right: ['The caller, for the gas used', 'যে ডেকেছে, যতটুকু gas লেগেছে'], wrong: [['Nobody', 'কেউ না'], ['The contract', 'Contract']], why: ['The computers did the work.', 'কম্পিউটারগুলো তো কাজ করেছেই।'] }] },
        { id: 'msg-sender', title: ['msg.sender: who is calling?', 'msg.sender: কে ডাকছে?'], min: 20,
            idea: [['There are no logins. The chain has checked the signature, so msg.sender is surely the address that calls. Your rules begin there: only the owner may pause, only the buyer may cancel. A modifier writes such a rule once.', 'এখানে লগইন নেই। চেইন আগেই সই মিলিয়ে নিয়েছে, তাই msg.sender নিশ্চিতভাবেই যে ডাকছে তার address। নিয়ম শুরু হয় এখান থেকে: শুধু মালিক থামাবে, শুধু ক্রেতা বাতিল করবে। Modifier-এ এমন নিয়ম একবার লিখলেই হয়।'],
                ['If contract B calls contract C, then C sees B as msg.sender, not the person. tx.origin would be the person, but never use it for rights: a bad contract that you call could then act in your name.', 'Contract B যদি contract C-কে ডাকে, C-এর কাছে msg.sender হলো B, মানুষটি নয়। tx.origin হলো মানুষটি, তবু অনুমতির জন্য এটি কখনো নেবেন না: আপনি যে খারাপ কন্ট্রাক্ট ডাকলেন, সে তখন আপনার নামে কাজ করতে পারে।']],
            example: { code: `address public immutable owner;
bool public paused;
constructor() { owner = msg.sender; }

error NotOwner();
modifier onlyOwner() {
    if (msg.sender != owner) revert NotOwner();
    _;
}
function pause() external onlyOwner { paused = true; }`, note: ['The underscore stands for the body of the function.', 'নিচের দাগটি মানে ফাংশনের ভেতরের কোড এখানে বসবে।'] },
            mistakes: [['Forgetting the modifier on one of ten functions.', 'দশটি ফাংশনের একটিতে modifier দিতে ভোলা।'], ['Giving the address as a parameter: pause(address me).', 'Address-কে parameter হিসেবে নেওয়া: pause(address me)।']],
            task: ['Add an owner and pause() to your ticket contract. Call it from a second test account and see it fail.', 'টিকিটের কন্ট্রাক্টে owner আর pause() যোগ করুন। দ্বিতীয় টেস্ট অ্যাকাউন্ট থেকে ডেকে ব্যর্থ হতে দেখুন।'], link: 'updraft',
            quiz: [{ q: ['Rina calls A, A calls B. Who is msg.sender in B?', 'রিনা A ডাকেন, A ডাকে B-কে। B-তে msg.sender কে?'], right: 'A', wrong: [['Rina', 'রিনা'], 'B'], why: ['It is always the direct caller.', 'এটি সব সময় সরাসরি যে ডাকছে সে।'] },
                { q: ['Why not trust a parameter "address me"?', '“address me” parameter বিশ্বাস করা যায় না কেন?'], right: ['Anyone can write any address', 'যে কেউ যেকোনো address লিখতে পারে'], wrong: [['It is too long', 'এটি লম্বা'], ['It costs nothing', 'এতে খরচ নেই']], why: ['Only msg.sender is proved by a signature.', 'সই দিয়ে প্রমাণিত শুধু msg.sender।'] }] },
        { id: 'tokens', title: ['Tokens: use tested code', 'টোকেন: পরীক্ষিত কোড নিন'], min: 25,
            idea: [['A token is only a table in a contract: address to number. ERC-20 says which functions it must have, so that every wallet can use it. ERC-721 is for single things: number to owner. The standard is a promise about names and behaviour.', 'টোকেন আসলে কন্ট্রাক্টের ভেতরে একটি ছক: address থেকে সংখ্যা। ERC-20 বলে কোন কোন ফাংশন থাকতে হবে, যেন সব ওয়ালেট ব্যবহার করতে পারে। ERC-721 আলাদা আলাদা জিনিসের জন্য: নম্বর থেকে মালিক। Standard মানে নাম আর আচরণের কথা দেওয়া।'],
                ['Do not write the table yourself, use OpenZeppelin. Think about the rules instead: how many may exist, who may make new ones, can it be stopped? 18 decimals means that 1 token is stored as 1 with 18 zeros. And remember the law before a token has a price.', 'ছকটি নিজে লিখবেন না, OpenZeppelin নিন। ভাবুন নিয়ম নিয়ে: কতগুলো হতে পারে, নতুন কে বানাবে, থামানো যায় কি না। ১৮ decimal মানে ১ টোকেন জমা থাকে ১-এর পরে ১৮টি শূন্য হিসেবে। আর টোকেনের দাম হওয়ার আগে আইনের কথা মনে রাখুন।']],
            example: { code: `import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract ClassPoint is ERC20, Ownable {
    uint256 public constant MAX = 1000 ether;      // 1000 with 18 zeros
    constructor() ERC20("Class Point", "CLP") Ownable(msg.sender) {}

    function mint(address to, uint256 amount) external onlyOwner {
        require(totalSupply() + amount <= MAX, "too many");
        _mint(to, amount);
    }
}`, note: ['"ether" is here only a short way to write 18 zeros.', '“ether” এখানে শুধু ১৮টি শূন্য লেখার ছোট উপায়।'] },
            mistakes: [['mint without onlyOwner. Everybody prints for themselves.', 'onlyOwner ছাড়া mint। সবাই নিজের জন্য বানিয়ে নেয়।'], ['Copying a token from a video with a hidden back door.', 'ভিডিও থেকে লুকানো দরজাসহ টোকেন কপি করা।']],
            task: ['Deploy ClassPoint on the test environment. Give points to three accounts and try to go over MAX.', 'পরীক্ষার পরিবেশে ClassPoint deploy করুন। তিন অ্যাকাউন্টে point দিন, MAX পার করার চেষ্টা করুন।'], link: 'oz',
            quiz: [{ q: ['What is an ERC-20 token inside?', 'ERC-20 টোকেনের ভেতরে কী?'], right: ['A table from address to amount', 'Address থেকে পরিমাণের ছক'], wrong: [['A file in your wallet', 'ওয়ালেটের একটি ফাইল'], ['A picture', 'একটি ছবি']], why: ['The wallet only shows your line of it.', 'ওয়ালেট শুধু আপনার লাইনটি দেখায়।'] },
                { q: ['18 decimals: how is 2 tokens stored?', '১৮ decimal: ২ টোকেন কীভাবে জমা থাকে?'], right: ['2 with 18 zeros', '২-এর পরে ১৮টি শূন্য'], wrong: ['2', '0.18'], why: ['There are only whole numbers.', 'এখানে শুধু পূর্ণসংখ্যা আছে।'] }] }
    ],
    'gas-and-design': [
        { id: 'gas-fees', title: ['Gas: what a call costs', 'Gas: একটি কলের খরচ'], min: 20,
            idea: [['Every step costs gas, a count of work. Fee = gas used × (base fee + tip). The base fee rises when blocks are full and is destroyed, the tip goes to the one who writes the block. A simple payment is 21,000 gas.', 'প্রতিটি ধাপে gas লাগে, মানে কাজের হিসাব। ফি = gas × (base fee + tip)। ব্লক ভরা থাকলে base fee বাড়ে, আর সেটি নষ্ট করে ফেলা হয়। Tip পায় যে ব্লক লেখে। সাধারণ একটি পেমেন্টে ২১,০০০ gas।'],
                ['Storing is the dear part: a new storage place costs about 22,000 gas, an addition 3. So a good design writes little. And a loop over a list that anybody can make longer will one day need more gas than a block has. Then the function is dead.', 'সবচেয়ে দামি হলো জমা রাখা: নতুন একটি জায়গায় প্রায় ২২,০০০ gas, একটি যোগে ৩। তাই ভালো ডিজাইন কম লেখে। আর যে তালিকা যে কেউ বাড়াতে পারে তার ওপর loop চালালে একদিন এক ব্লকের চেয়েও বেশি gas লাগবে। তখন ফাংশনটি অচল।']],
            example: { code: `payment   21,000 gas x (10 + 1) gwei = 231,000 gwei = 0.000231 ETH

Bad    function payAll() { for (uint i; i < people.length; i++) send(people[i]); }
       10,000 people x 30,000 gas = 300,000,000 gas     too much for a block

Good   mapping(address => uint256) public owed;
       function withdraw() external { ... }     each fetches the own share`, note: ['"Let people fetch it" also helps when one receiver does not accept money.', '“মানুষ নিজে এসে নিক”, এতে কেউ টাকা না নিলেও বাকিরা আটকায় না।'] },
            mistakes: [['Loops over lists without a limit.', 'সীমা ছাড়া তালিকার ওপর loop।'], ['Writing to storage in each round of a loop.', 'Loop-এর প্রতি পাকে storage-এ লেখা।']],
            task: ['Measure in Remix: a function that stores 1, 10 and 50 numbers. Draw the line of the gas.', 'Remix-এ মাপুন: ১, ১০ ও ৫০টি সংখ্যা জমা রাখে এমন ফাংশন। Gas-এর রেখা আঁকুন।'], link: 'gas',
            quiz: [{ q: ['50,000 gas, base fee 9, tip 1 gwei. Fee?', '৫০,০০০ gas, base fee ৯, tip ১ gwei। ফি কত?'], right: '500,000 gwei', wrong: ['50,010 gwei', '450,000 gwei'], why: ['50,000 × 10.', '৫০,০০০ × ১০।'] },
                { q: ['What is dearest?', 'কোনটি সবচেয়ে দামি?'], right: ['Writing to new storage', 'নতুন storage-এ লেখা'], wrong: [['Adding two numbers', 'দুটি সংখ্যার যোগ'], ['Comparing', 'তুলনা']], why: ['All computers keep it for ever.', 'সব কম্পিউটারকে এটি চিরকাল রাখতে হয়।'] }] },
        { id: 'merkle', title: ['One hash for a whole list', 'পুরো তালিকার জন্য এক hash'], min: 25,
            idea: [['You want to prove that Rina is on a list of 10,000, without storing the list. Hash each name, then hash the hashes in pairs until one is left: the Merkle root. Only this goes on the chain.', '১০,০০০ জনের তালিকায় রিনা আছেন, তালিকা জমা না রেখে এটি প্রমাণ করতে চান। প্রতিটি নামের hash নিন, তারপর জোড়ায় জোড়ায় আবার hash করুন, যতক্ষণ না একটি থাকে: Merkle root। চেইনে যায় শুধু এটি।'],
                ['As proof Rina brings the neighbours on the way up: for 10,000 names only 14 hashes. The contract calculates upwards and compares. The same idea stands behind light wallets, Git and Layer 2. For documents too: keep the file elsewhere and put its hash on the chain.', 'প্রমাণ হিসেবে রিনা আনেন ওপরে ওঠার পথের পাশের hash-গুলো: ১০,০০০ নামে মাত্র ১৪টি। কন্ট্রাক্ট ওপরের দিকে হিসাব করে মেলায়। হালকা ওয়ালেট, Git আর Layer 2-র পেছনেও একই ভাবনা। দলিলের জন্যও: ফাইল অন্য জায়গায়, চেইনে শুধু তার hash।']],
            example: { code: `            root = h(AB, CD)
           /                \\
      AB = h(A, B)      CD = h(C, D)
      /     \\           /     \\
     A       B         C       D
   Rina    Karim     Mita    Joy

Proof for Mita:  D, AB
h(h(C, D) with AB) == root ?   yes, Mita is on the list`, note: ['Two hashes prove one of four, 14 prove one of 16,384.', 'দুটি hash-এ চারজনের একজন, ১৪টিতে ১৬,৩৮৪ জনের একজন প্রমাণ হয়।'] },
            mistakes: [['Thinking that the root hides the list. Names can be guessed.', 'Root দেখেই তালিকা গোপন ভাবা। নাম আন্দাজ করা যায়।'], ['Letting the same proof be used twice for a payout.', 'একই প্রমাণে দুবার টাকা নিতে দেওয়া।']],
            task: ['Build the tree for four names on paper with short made-up hashes. Then do the lab.', 'কাগজে চার নামের গাছ বানান, ছোট বানানো hash দিয়ে। তারপর ল্যাবটি করুন।'], link: 'cs251',
            quiz: [{ q: ['How many hashes prove one of 8 names?', '৮ নামের একটির প্রমাণে কয়টি hash লাগে?'], right: '3', wrong: ['8', '1'], why: ['2 × 2 × 2 = 8, one per level.', '২ × ২ × ২ = ৮, প্রতি স্তরে একটি।'] },
                { q: ['What stands on the chain?', 'চেইনে কী থাকে?'], right: ['Only the root', 'শুধু root'], wrong: [['All names', 'সব নাম'], ['The files', 'ফাইলগুলো']], why: ['That is what saves the money.', 'এতেই খরচ বাঁচে।'] }] },
        { id: 'layer-two', title: ['Layer 2: cheaper, with questions', 'Layer 2: সস্তা, তবে প্রশ্নসহ'], min: 20,
            idea: [['Ethereum is safe and busy. Layer 2 networks do the work elsewhere and write a summary to it. Optimistic rollups say "it is right, object within some days". ZK rollups send a mathematical proof along. For the user the fee is much smaller.', 'Ethereum নিরাপদ, কিন্তু ব্যস্ত। Layer 2 কাজটি অন্য জায়গায় করে, আর সারাংশ সেখানে লেখে। Optimistic rollup বলে “ঠিক আছে, আপত্তি থাকলে কয়েক দিনের মধ্যে বলুন”। ZK rollup সঙ্গে গাণিতিক প্রমাণ পাঠায়। ব্যবহারকারীর ফি অনেক কমে।'],
                ['The questions: who orders the transactions, and what if this one stops? Who can change the contracts? How long does it take to get back? Bridges between networks hold a lot of money and have often been robbed. For a student project a test network of a Layer 2 is a good place.', 'প্রশ্নগুলো: transaction-এর ক্রম কে ঠিক করে, সে থেমে গেলে কী হবে? কন্ট্রাক্ট কে বদলাতে পারে? ফিরে আসতে কত সময়? দুই নেটওয়ার্কের মাঝের bridge-এ অনেক টাকা থাকে, আর সেগুলো বহুবার লুট হয়েছে। ছাত্রদের প্রজেক্টে Layer 2-র টেস্ট নেটওয়ার্ক ভালো জায়গা।']],
            example: { code: `Question                       Optimistic rollup     ZK rollup
why is it right?               nobody objected       proof is checked
way back to Ethereum           about 7 days          minutes to hours
who puts them in order?        often one company     often one company
fee for the user               small                 small

Our app: attendance points on a test network of a Layer 2
Reason:  cheap, same Solidity, no real money`, note: ['The times are typical and differ between networks. Look at the one you use.', 'সময়গুলো সাধারণ ধারণা, নেটওয়ার্ক ভেদে আলাদা। আপনারটির তথ্য দেখে নিন।'] },
            mistakes: [['Sending coins to the same address on the wrong network.', 'ভুল নেটওয়ার্কে একই address-এ কয়েন পাঠানো।'], ['"Layer 2 is as safe as Ethereum", without asking who can change it.', 'কে বদলাতে পারে না জেনে “Layer 2 Ethereum-এর মতোই নিরাপদ” বলা।']],
            task: ['Choose one Layer 2 and answer the four questions from its own documents. Which answer was hard to find?', 'একটি Layer 2 বেছে তার নিজের নথি থেকে চার প্রশ্নের উত্তর লিখুন। কোনটি খুঁজে পেতে কষ্ট হলো?'], link: 'intro',
            quiz: [{ q: ['Why does leaving an optimistic rollup take days?', 'Optimistic rollup থেকে বের হতে কয়েক দিন লাগে কেন?'], right: ['There is time to object', 'আপত্তি জানানোর সময় রাখা হয়'], wrong: [['The internet is slow', 'ইন্টারনেট ধীর'], ['Coins must be printed', 'কয়েন ছাপতে হয়']], why: ['Until then the summary could be wrong.', 'তত দিন সারাংশ ভুলও হতে পারে।'] },
                { q: ['What have thieves often robbed?', 'চোরেরা প্রায়ই কী লুট করেছে?'], right: ['Bridges', 'Bridge'], wrong: [['Block numbers', 'ব্লক নম্বর'], ['Test networks', 'Test network']], why: ['Much money lies in one place there.', 'সেখানে এক জায়গায় অনেক টাকা থাকে।'] }] }
    ],
    security: [
        { id: 'reentrancy', title: ['Re-entrancy: called back too early', 'Re-entrancy: আগেই আবার ডাকা'], min: 30,
            idea: [['Sending money to a contract runs its code. If your books are not yet up to date, this code can call you again, and you pay again. In 2016 the DAO lost about 3.6 million ETH in this way.', 'কন্ট্রাক্টে টাকা পাঠালে তার কোড চলে। আপনার হিসাব তখনো না লেখা হলে সেই কোড আবার আপনাকে ডাকতে পারে, আর আপনি আবার টাকা দেন। ২০১৬-তে DAO এভাবে প্রায় ৩৬ লাখ ETH হারায়।'],
                ['The order protects you: checks, effects, interactions. First check, then change your own numbers, and only then send. In addition use the nonReentrant guard of OpenZeppelin, because the call back can also come through another function.', 'ক্রমই রক্ষা করে: checks, effects, interactions। আগে শর্ত, তারপর নিজের হিসাব বদল, সবশেষে পাঠানো। সঙ্গে OpenZeppelin-এর nonReentrant নিন, কারণ অন্য ফাংশন দিয়েও ফিরে ডাকা যায়।']],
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
            mistakes: [['Protecting only withdraw and forgetting transfer.', 'শুধু withdraw রক্ষা করে transfer ভুলে যাওয়া।'], ['Trying such an attack on a real contract. That is theft.', 'আসল কন্ট্রাক্টে এমন আক্রমণ করা। এটি চুরি।']],
            task: ['Do the lab. Then solve the Re-entrancy level of Ethernaut on the test network and write the repair.', 'ল্যাবটি করুন। তারপর টেস্ট নেটওয়ার্কে Ethernaut-এর Re-entrancy level সমাধান করে প্রতিকার লিখুন।'], link: 'ethernaut',
            quiz: [{ q: ['Right order?', 'ঠিক ক্রম কোনটি?'], right: ['Check, change own numbers, send', 'শর্ত, নিজের হিসাব, পাঠানো'], wrong: [['Send, check, change', 'পাঠানো, শর্ত, হিসাব'], ['Send, change, check', 'পাঠানো, হিসাব, শর্ত']], why: ['A call back then finds correct books.', 'ফিরে ডাকলেও হিসাব তখন ঠিক।'] },
                { q: ['Why can the receiver do something at all?', 'যে টাকা পায় সে কিছু করতে পারে কেন?'], right: ['Its code runs when it gets money', 'টাকা পেলে তার কোড চলে'], wrong: [['It knows your key', 'সে আপনার চাবি জানে'], ['It is the owner', 'সে মালিক']], why: ['Contracts can react to a payment.', 'কন্ট্রাক্ট পেমেন্ট পেলে সাড়া দিতে পারে।'] }] },
        { id: 'access-control', title: ['Access control: the forgotten lock', 'Access control: ভুলে যাওয়া তালা'], min: 20,
            idea: [['In OWASP\'s list for smart contracts, access control stood first in 2025. Usually nothing clever is broken: a function that sets the owner or prints tokens simply has no check. So make a list of all functions that can be called from outside, with one question each: who may?', 'Smart contract-এর জন্য OWASP-এর ২০২৫-এর তালিকায় প্রথমেই আছে access control। সাধারণত চতুর কিছু ভাঙা হয় না: মালিক বদলানো বা টোকেন বানানোর ফাংশনে কোনো শর্তই নেই। তাই বাইরে থেকে ডাকা যায় এমন সব ফাংশনের তালিকা করুন, প্রতিটিতে এক প্রশ্ন: কে পারবে?'],
                ['One key for everything is the next danger. If it is stolen, all is lost. Give roles, let three of five people sign for large things (multisig), and wait a day before changes (timelock), so that users can leave.', 'সবকিছুর জন্য এক চাবি আরেক বিপদ। চুরি হলে সব শেষ। আলাদা role দিন, বড় কাজে পাঁচজনের তিনজনের সই নিন (multisig), আর বদলের আগে এক দিন অপেক্ষা রাখুন (timelock), যেন ব্যবহারকারীরা চাইলে চলে যেতে পারেন।']],
            example: { code: `Function          who may?              check in the code
buy()             everybody             price, time
cancel(id)        the buyer of id       owner of ticket == msg.sender
setPrice(p)       role PRICE            onlyRole(PRICE)
withdrawAll()     3 of 5 people         multisig is the owner
init(owner)       once, at deployment   NONE  <- found!`, note: ['An init without a lock lets the first passer-by become the owner.', 'তালা ছাড়া init থাকলে পথচলতি যে কেউ মালিক হয়ে যায়।'] },
            mistakes: [['cancel(id) without looking whose id it is.', 'id কার, না দেখেই cancel(id)।'], ['The admin key lies on the laptop of one person.', 'অ্যাডমিনের চাবি একজনের ল্যাপটপে।']],
            task: ['Make this table for a contract from the internet. Find one function where the answer surprises you.', 'ইন্টারনেটের একটি কন্ট্রাক্টের এই ছক বানান। কোন ফাংশনের উত্তরে অবাক হলেন?'], link: 'owasp',
            quiz: [{ q: ['What is a multisig?', 'Multisig কী?'], right: ['Several people must sign', 'কয়েকজনের সই লাগে'], wrong: [['One very long key', 'খুব লম্বা এক চাবি'], ['A quick signature', 'দ্রুত সই']], why: ['One stolen key is not enough.', 'একটি চাবি চুরি হলেই হয় না।'] },
                { q: ['What does a timelock give to users?', 'Timelock ব্যবহারকারীকে কী দেয়?'], right: ['Time to leave before a change', 'বদলের আগে চলে যাওয়ার সময়'], wrong: [['Cheaper gas', 'কম gas'], ['More tokens', 'বেশি টোকেন']], why: ['The change is announced before it works.', 'কাজ করার আগেই বদলটি জানা যায়।'] }] },
        { id: 'oracles', title: ['Prices from outside', 'বাইরের দাম'], min: 25,
            idea: [['A contract cannot look at the internet. An oracle brings prices in. If you take the price from one small exchange on the chain, somebody can push it for one transaction, often with a flash loan: money borrowed and given back within the same transaction.', 'কন্ট্রাক্ট ইন্টারনেট দেখতে পারে না। দাম ভেতরে আনে oracle। চেইনের একটি ছোট বাজার থেকে দাম নিলে কেউ এক transaction-এর জন্য তা ঠেলে দিতে পারে, প্রায়ই flash loan দিয়ে: একই transaction-এ নেওয়া আর ফেরত দেওয়া ধার।'],
                ['Better: a feed that joins many sources, an average over time, and your own limits. Check that the price is fresh and above zero, and stop if it jumps too far. The same goes for chance: a block number is no dice, because others can see or influence it.', 'ভালো উপায়: অনেক উৎস মেলানো feed, সময়ের গড়, আর নিজের সীমা। দাম টাটকা কি না, শূন্যের বেশি কি না দেখুন, বেশি লাফ দিলে থামুন। ভাগ্যের বেলাতেও তাই: ব্লক নম্বর ছক্কা নয়, অন্যরা তা দেখতে বা প্রভাবিত করতে পারে।']],
            example: { code: `Small pool:   100 A and 100 B      price of A = 1 B
Attacker buys 90 A with borrowed B  (pool keeps 100 x 100 = 10,000)
Pool now:     10 A and 1000 B      price of A = 100 B
Your contract: "one A is worth 100 B, borrow as much as you like"

(, int256 p, , uint256 at, ) = feed.latestRoundData();
require(p > 0 && block.timestamp - at < 1 hours, "bad price");`, note: ['Afterwards the attacker turns everything back. Only your money is missing.', 'পরে আক্রমণকারী সব আগের মতো করে দেয়। শুধু আপনার টাকা নেই।'] },
            mistakes: [['Reading the price at this very moment from one pool.', 'একটি pool থেকে ঠিক এই মুহূর্তের দাম পড়া।'], ['A lottery with block.timestamp as chance.', 'block.timestamp দিয়ে লটারি করা।']],
            task: ['Calculate the example with a pool of 10,000 and 10,000. How much must the attacker buy to double the price?', 'উদাহরণটি ১০,০০০ ও ১০,০০০-এর pool দিয়ে হিসাব করুন। দাম দ্বিগুণ করতে কতটা কিনতে হয়?'], link: 'dvd',
            quiz: [{ q: ['When must a flash loan be paid back?', 'Flash loan কখন ফেরত দিতে হয়?'], right: ['In the same transaction', 'একই transaction-এ'], wrong: [['After a year', 'এক বছর পরে'], ['Never', 'কখনো না']], why: ['Otherwise everything is undone.', 'না হলে সবকিছুই ফেরত যায়।'] },
                { q: ['Which price is hardest to push?', 'কোন দাম ঠেলে দেওয়া সবচেয়ে কঠিন?'], right: ['A feed of many sources', 'অনেক উৎসের feed'], wrong: [['One small pool', 'একটি ছোট pool'], ['A price typed by a user', 'ব্যবহারকারীর লেখা দাম']], why: ['All of them would have to be moved.', 'সবগুলোকে একসঙ্গে সরাতে হবে।'] }] },
        { id: 'logic-and-inputs', title: ['Logic errors and unchecked calls', 'যুক্তির ভুল ও না দেখা কল'], min: 20,
            idea: [['Many losses come from ordinary mistakes: rounding in favour of the user, a fee counted twice, a limit that is missing. Write the rule in one sentence next to the code and test the edges: 0, 1, the largest number, the same person twice, sender and receiver equal.', 'অনেক ক্ষতি আসে সাধারণ ভুল থেকে: ব্যবহারকারীর দিকে rounding, দুবার গোনা ফি, না দেওয়া সীমা। কোডের পাশে নিয়মটি এক বাক্যে লিখুন, আর সীমাগুলো পরীক্ষা করুন: ০, ১, সবচেয়ে বড় সংখ্যা, একই মানুষ দুবার, পাঠানো আর পাওয়া একই জন।'],
                ['A low-level call does not stop when it fails, it only gives back false. If you ignore this, your books say "paid" and nobody got anything. Some tokens also give no answer at all, so use SafeERC20.', 'Low-level call ব্যর্থ হলেও থামে না, শুধু false দেয়। সেটি না দেখলে আপনার হিসাবে “দেওয়া হয়েছে”, অথচ কেউ কিছু পায়নি। কিছু টোকেন আবার কোনো উত্তরই দেয় না, তাই SafeERC20 নিন।']],
            example: { code: `// fee 1 %, rule: "the shop never gets less than 1 %"
fee = amount / 100;               99 -> 0      free for small sums!
fee = (amount + 99) / 100;        99 -> 1      rounded up

to.call{value: 5};                              // false? nobody looks
(bool ok, ) = to.call{value: 5}(""); require(ok, "not paid");

token.transfer(to, 5);            // may fail silently with old tokens
token.safeTransfer(to, 5);        // SafeERC20 checks`, note: ['A thousand payments of 99 would have been free.', '৯৯-এর এক হাজার পেমেন্টে কোনো ফিই লাগত না।'] },
            mistakes: [['Rounding always down without asking who wins.', 'কার লাভ না ভেবে সব সময় নিচের দিকে rounding।'], ['Testing only with round amounts such as 100.', 'শুধু ১০০-র মতো গোল সংখ্যায় পরীক্ষা।']],
            task: ['Take a contract of your own. Write its three most important rules as sentences and try to break each.', 'নিজের একটি কন্ট্রাক্ট নিন। সবচেয়ে জরুরি তিনটি নিয়ম বাক্যে লিখে প্রতিটি ভাঙার চেষ্টা করুন।'], link: 'solsec',
            quiz: [{ q: ['A low-level call fails. What happens by itself?', 'Low-level call ব্যর্থ হলে নিজে থেকে কী হয়?'], right: ['It gives back false and goes on', 'false দেয়, কোড চলতে থাকে'], wrong: [['Everything is undone', 'সব ফেরত যায়'], ['It tries again', 'আবার চেষ্টা করে']], why: ['You must check the answer.', 'উত্তরটি আপনাকেই দেখতে হবে।'] },
                { q: ['50 / 100 with whole numbers?', 'পূর্ণসংখ্যায় 50 / 100 কত?'], right: '0', wrong: ['0.5', '1'], why: ['The rest is dropped.', 'ভাগশেষ বাদ যায়।'] }] }
    ],
    testing: [
        { id: 'unit-tests', title: ['Unit tests with Foundry', 'Foundry দিয়ে unit test'], min: 25,
            idea: [['After release you cannot simply correct a contract. So testing is not the end of the work, it is the work. In Foundry you write tests in Solidity as well. vm.prank changes the caller, vm.warp the time, vm.expectRevert expects a refusal.', 'রিলিজের পরে কন্ট্রাক্ট চাইলেই ঠিক করা যায় না। তাই testing কাজের শেষ অংশ নয়, এটিই কাজ। Foundry-তে টেস্টও লেখা হয় Solidity-তে। vm.prank কে ডাকছে বদলায়, vm.warp সময় বদলায়, vm.expectRevert ফিরিয়ে দেওয়া আশা করে।'],
                ['Test the refusals more than the successes: not the owner, too late, too little, twice. Each error in the code should have a test that causes it. forge coverage shows which lines were never visited.', 'সফল হওয়ার চেয়ে ফিরিয়ে দেওয়া বেশি পরীক্ষা করুন: মালিক নয়, দেরি, কম টাকা, দুবার। কোডের প্রতিটি এররের একটি টেস্ট থাকুক, যা সেটি ঘটায়। কোন লাইনে যাওয়াই হয়নি তা দেখায় forge coverage।']],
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
}`, note: ['setUp runs before each test, so none disturbs the other.', 'প্রতিটি টেস্টের আগে setUp চলে, তাই একটি আরেকটিকে বিরক্ত করে না।'] },
            mistakes: [['vm.expectRevert() without saying which error. It also accepts the wrong one.', 'কোন এরর না বলে vm.expectRevert()। ভুল এরর হলেও pass করে।'], ['Only one test: "it works".', 'একটিই টেস্ট: “চলে”।']],
            task: ['Write six tests for your ticket contract, at least four of them refusals.', 'টিকিটের কন্ট্রাক্টের ছয়টি টেস্ট লিখুন, অন্তত চারটি ফিরিয়ে দেওয়ার।'], link: 'foundryc',
            quiz: [{ q: ['How do you call as another person?', 'অন্য কেউ সেজে ডাকবেন কীভাবে?'], right: 'vm.prank(rina)', wrong: ['vm.warp(rina)', 'login(rina)'], why: ['It changes msg.sender for the next call.', 'পরের কলে msg.sender বদলে দেয়।'] },
                { q: ['What is vm.warp for?', 'vm.warp কেন?'], right: ['To change the time', 'সময় বদলাতে'], wrong: [['To send money', 'টাকা পাঠাতে'], ['To delete tests', 'টেস্ট মুছতে']], why: ['So you need not wait two days.', 'তাই দুই দিন বসে থাকতে হয় না।'] }] },
        { id: 'fuzz-invariant', title: ['Fuzz tests and invariants', 'Fuzz test ও invariant'], min: 30,
            idea: [['A unit test tries the numbers you thought of. A fuzz test tries hundreds you did not. Give the test a parameter and Foundry fills it, 256 times by default, and shows the smallest failing one it can find.', 'Unit test আপনার ভাবা সংখ্যাগুলো দেখে। Fuzz test দেখে এমন শত শত, যা আপনি ভাবেননি। টেস্টে একটি parameter দিন, Foundry সেটি নিজে থেকে ২৫৬ বার ভরে, আর ভাঙলে যতটা পারে ছোট উদাহরণ দেখায়।'],
                ['An invariant is a sentence that is always true: "the vault holds at least what it owes". Foundry calls your functions in random order, thousands of times, and checks the sentence after each. Finding good sentences is the art. Ask: what would be a catastrophe?', 'Invariant হলো সব সময় সত্যি একটি বাক্য: “vault যত টাকা দেনা, অন্তত তত টাকা তার কাছে আছে”। Foundry হাজারবার এলোমেলো ক্রমে ফাংশন ডাকে, প্রতিবার বাক্যটি মেলায়। ভালো বাক্য খুঁজে পাওয়াই আসল দক্ষতা। ভাবুন: কোনটি হলে সর্বনাশ?']],
            example: { code: `function testFuzz_FeeIsNeverZero(uint256 amount) public view {
    amount = bound(amount, 1, 1_000_000 ether);
    assertGt(shop.fee(amount), 0);
}
[FAIL: assertion failed: 0 <= 0; counterexample: args=[1]]

function invariant_VaultCanPay() public view {
    assertGe(address(vault).balance, vault.totalOwed());
}`, note: ['The counterexample 1 leads straight to the rounding error.', 'পাল্টা উদাহরণ ১ সোজা rounding-এর ভুলের দিকে নিয়ে যায়।'] },
            mistakes: [['Repeating the formula of the contract in the test. Both are then wrong together.', 'টেস্টে কন্ট্রাক্টের সূত্রই আবার লেখা। তখন দুটিই একসঙ্গে ভুল।'], ['Limits so narrow that nothing interesting is left.', 'এত ছোট সীমা দেওয়া যে দেখার মতো কিছু থাকে না।']],
            task: ['Write two fuzz tests and one invariant for ClassPoint. Then put in a mistake and see whether they find it.', 'ClassPoint-এর দুটি fuzz test আর একটি invariant লিখুন। তারপর একটি ভুল ঢুকিয়ে দেখুন ধরে কি না।'], link: 'forge',
            quiz: [{ q: ['Which is a good invariant for a token?', 'টোকেনের ভালো invariant কোনটি?'], right: ['The sum of all balances is the total supply', 'সব balance-এর যোগফল = total supply'], wrong: [['Rina has 5', 'রিনার আছে ৫'], ['Gas is cheap', 'Gas সস্তা']], why: ['It must be true after every action.', 'প্রতিটি কাজের পরেও এটি সত্যি থাকতে হবে।'] },
                { q: ['What does bound() do?', 'bound() কী করে?'], right: ['It brings the random number into a range', 'এলোমেলো সংখ্যাকে সীমার মধ্যে আনে'], wrong: [['It stops the test', 'টেস্ট থামায়'], ['It pays gas', 'Gas দেয়']], why: ['So no test run is wasted.', 'তাই কোনো চেষ্টা নষ্ট হয় না।'] }] },
        { id: 'audit-upgrade', title: ['Audit, pause, upgrade: be honest', 'Audit, pause, upgrade: সৎ থাকুন'], min: 20,
            idea: [['An audit means that experts read the code for some weeks and report what they find. It lowers the risk and proves nothing. Prepare it: tests, a short description, the known weak places. Before that, run Slither, a free tool that finds common mistakes.', 'Audit মানে বিশেষজ্ঞরা কয়েক সপ্তাহ কোড পড়ে যা পান জানান। এতে ঝুঁকি কমে, কিছু প্রমাণ হয় না। আগে তৈরি হোন: টেস্ট, ছোট বর্ণনা, জানা দুর্বল জায়গা। তারও আগে Slither চালান, ফ্রি টুলটি সাধারণ ভুল ধরে।'],
                ['A contract behind a proxy can be replaced. That repairs bugs and at the same time means: whoever holds the key can change all rules overnight. Neither way is "the right one". Say openly who can do what, and with how much warning.', 'Proxy-র পেছনে থাকা কন্ট্রাক্ট বদলানো যায়। এতে বাগ সারে, আবার এর মানে: চাবি যার হাতে, সে রাতারাতি সব নিয়ম বদলাতে পারে। কোনোটিই “একমাত্র ঠিক” নয়। খোলাখুলি বলুন কে কী করতে পারে, কত আগে জানিয়ে।']],
            example: { code: `Release list
[ ] all tests, fuzz and invariants pass
[ ] slither . looked at, each finding answered
[ ] one other person has read every line
[ ] two weeks on a test network, with real users
[ ] source published and verified
[ ] small limit at the start (at most 1,000 in the vault)
[ ] who can pause, who can upgrade, how much warning: on the page
[ ] whom to tell about a bug, and what we do then`, note: ['The small limit is the cheapest insurance on this list.', 'এই তালিকার সবচেয়ে সস্তা নিরাপত্তা হলো শুরুর ছোট সীমা।'] },
            mistakes: [['"Audited" as an advert, without a link to the report.', 'রিপোর্টের লিংক ছাড়া “audited” বলে বিজ্ঞাপন।'], ['A new version after the audit that nobody read.', 'Audit-এর পরে নতুন ভার্সন, যা কেউ পড়েনি।']],
            task: ['Read one public audit report. Write the most serious finding in your own words and how a test could have found it.', 'একটি খোলা audit report পড়ুন। সবচেয়ে গুরুতর ভুলটি নিজের ভাষায় লিখুন, আর কোন টেস্টে ধরা পড়ত তা-ও।'], link: 'testing',
            quiz: [{ q: ['The audit found nothing. The contract is', 'Audit-এ কিছু পাওয়া যায়নি। কন্ট্রাক্টটি'], right: ['less risky, not proven safe', 'কম ঝুঁকির, নিরাপদ বলে প্রমাণিত নয়'], wrong: [['perfect', 'নিখুঁত'], ['illegal', 'অবৈধ']], why: ['Audited projects have been robbed too.', 'Audit করা প্রজেক্টও লুট হয়েছে।'] },
                { q: ['What is the price of an upgrade key?', 'Upgrade-এর চাবি থাকার দাম কী?'], right: ['Users must trust its holder', 'যার হাতে চাবি তাকে বিশ্বাস করতে হয়'], wrong: [['Nothing', 'কিছু না'], ['Slower internet', 'ধীর ইন্টারনেট']], why: ['The rules can be changed.', 'নিয়ম বদলানো যায়।'] }] }
    ],
    'apps-and-work': [
        { id: 'wallet-front-end', title: ['A front end that explains', 'বুঝিয়ে বলে এমন front end'], min: 25,
            idea: [['Your page reads the chain through a node and asks the wallet to sign. Libraries such as viem or ethers do the work. Your page never sees the key. Say before the wallet opens what will happen: "You pay 5 points to Karim, network Sepolia, fee about 0.01".', 'আপনার পেজ একটি node দিয়ে চেইন পড়ে, আর ওয়ালেটকে সই করতে বলে। viem বা ethers-এর মতো লাইব্রেরি কাজটি করে। আপনার পেজ কখনো চাবি দেখে না। ওয়ালেট খোলার আগেই বলুন কী হবে: “করিমকে ৫ point দিচ্ছেন, network Sepolia, ফি প্রায় ০.০১”।'],
                ['There are more states than on a normal page: no wallet, wrong network, waiting for the signature, refused, sent, in a block, final, failed. Refused is not an error, the person decided. Try the call without sending first (simulate), then the reason comes before the fee.', 'সাধারণ পেজের চেয়ে এখানে অবস্থা বেশি: ওয়ালেট নেই, ভুল নেটওয়ার্ক, সইয়ের অপেক্ষা, না বলেছেন, পাঠানো, ব্লকে, চূড়ান্ত, ব্যর্থ। “না” বলা এরর নয়, মানুষটি সিদ্ধান্ত নিয়েছেন। আগে না পাঠিয়ে চেষ্টা করুন (simulate), তাহলে ফি দেওয়ার আগেই কারণ জানা যায়।']],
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
}`, note: ['viem gives shortMessage, for example "User rejected the request."', 'viem দেয় shortMessage, যেমন “User rejected the request.”'] },
            mistakes: [['Asking for the wallet as soon as the page opens.', 'পেজ খুলতেই ওয়ালেট চাওয়া।'], ['A field for the private key.', 'Private key লেখার ঘর রাখা।']],
            task: ['Build a page for your contract that shows all eight states. Refuse in the wallet and read your own message.', 'আপনার কন্ট্রাক্টের পেজ বানান, আটটি অবস্থাই দেখায় এমন। ওয়ালেটে “না” বলে নিজের বার্তাটি পড়ুন।'], link: 'speedrun',
            quiz: [{ q: ['The person refuses in the wallet. This is', 'মানুষটি ওয়ালেটে “না” বললেন। এটি'], right: ['their decision, answer calmly', 'তাঁর সিদ্ধান্ত, শান্তভাবে উত্তর দিন'], wrong: [['a red error', 'লাল এরর'], ['a reason to ask again at once', 'সঙ্গে সঙ্গে আবার চাওয়ার কারণ']], why: ['Nothing is broken.', 'কিছুই ভাঙেনি।'] },
                { q: ['Why simulate first?', 'আগে simulate কেন?'], right: ['To know the reason before paying a fee', 'ফি দেওয়ার আগেই কারণ জানতে'], wrong: [['To hide the call', 'কল লুকাতে'], ['To get the key', 'চাবি পেতে']], why: ['A failed transaction costs too.', 'ব্যর্থ transaction-এও খরচ হয়।'] }] },
        { id: 'events-indexing', title: ['Events and an index that can go back', 'Event, আর পেছনে ফিরতে পারে এমন index'], min: 25,
            idea: [['Contracts cannot answer "all payments of Rina last year". But they can write events, which are cheap and lie outside the storage. Your server reads them block by block into a normal database. Then the page is quick.', 'কন্ট্রাক্ট “গত বছর রিনার সব payment” বলতে পারে না। তবে event লিখতে পারে, যা সস্তা, storage-এর বাইরে থাকে। আপনার সার্ভার ব্লক ধরে ধরে সেগুলো পড়ে সাধারণ ডেটাবেসে রাখে। তখন পেজ দ্রুত হয়।'],
                ['The hard part is the reorg: the newest blocks can be replaced. So keep the hash of each block that you read. If the next block names another parent, go back until they agree, delete those events and read again. Mark young entries as "not final yet".', 'কঠিন অংশ reorg: একদম নতুন ব্লক বদলে যেতে পারে। তাই পড়া প্রতিটি ব্লকের hash রাখুন। পরের ব্লক অন্য parent-এর কথা বললে মিল না পাওয়া পর্যন্ত পেছনে যান, সেই event-গুলো মুছে আবার পড়ুন। নতুন লেখাগুলোতে “এখনো চূড়ান্ত নয়” দেখান।']],
            example: { code: `event Paid(address indexed from, address indexed to, uint256 amount);
emit Paid(msg.sender, to, amount);

Index has    100 aa   101 bb   102 cc
New block    103, parent = dd          dd is not cc!
Go back      102: chain says dd  -> delete events of 102
             101: chain says bb  -> agrees, stop
Read again   102 dd, 103`, note: ['"indexed" makes a field searchable, at most three per event.', '“indexed” দিলে সেই ঘর দিয়ে খোঁজা যায়, প্রতি event-এ সর্বোচ্চ তিনটি।'] },
            mistakes: [['Only ever adding and never going back.', 'শুধু যোগ করা, পেছনে না ফেরা।'], ['Reading an event twice and counting the money twice.', 'এক event দুবার পড়ে টাকা দুবার গোনা।']],
            task: ['Do the lab. Then draw as a flow what your server does with each new block.', 'ল্যাবটি করুন। তারপর নতুন ব্লক এলে সার্ভার কী করে, তার flow আঁকুন।'], link: 'cs251',
            quiz: [{ q: ['How do you notice a reorg?', 'Reorg বুঝবেন কীভাবে?'], right: ['The new block has another parent hash', 'নতুন ব্লকের parent hash মেলে না'], wrong: [['The page is slow', 'পেজ ধীর'], ['The price falls', 'দাম কমে']], why: ['Your last block is no longer in the chain.', 'আপনার শেষ ব্লক আর চেইনে নেই।'] },
                { q: ['Why use events?', 'Event ব্যবহার করবেন কেন?'], right: ['A cheap history for apps', 'অ্যাপের জন্য সস্তা ইতিহাস'], wrong: [['To keep secrets', 'গোপন রাখতে'], ['To stop the contract', 'কন্ট্রাক্ট থামাতে']], why: ['Storage would cost far more.', 'Storage-এ অনেক বেশি খরচ হতো।'] }] },
        { id: 'private-chains-work', title: ['Private chains and an honest career', 'Private chain ও সৎ ক্যারিয়ার'], min: 20,
            idea: [['Banks, ports and hospitals sometimes share records on a closed network such as Hyperledger Fabric: known members, no coin, rights for each. It fits when several companies write together and none may be the boss. Often a shared database with a contract on paper is still simpler.', 'ব্যাংক, বন্দর আর হাসপাতাল কখনো কখনো Hyperledger Fabric-এর মতো বন্ধ নেটওয়ার্কে তথ্য ভাগ করে: চেনা সদস্য, কয়েন নেই, প্রত্যেকের আলাদা অনুমতি। কয়েকটি কোম্পানি একসঙ্গে লিখলে, আর কেউ একা কর্তা হতে না পারলে এটি মানায়। অনেক সময় কাগজের চুক্তিসহ এক ডেটাবেসই সহজ।'],
                ['For work, build things that can be checked: three small contracts with tests, one audit report of your own, one app. The skills also count elsewhere: testing, security, distributed systems. Choose companies that say plainly where their money comes from.', 'চাকরির জন্য এমন কিছু বানান যা যাচাই করা যায়: টেস্টসহ তিনটি ছোট কন্ট্রাক্ট, নিজের লেখা একটি audit report, একটি অ্যাপ। দক্ষতাগুলো অন্য কাজেও লাগে: testing, নিরাপত্তা, distributed system। এমন কোম্পানি বাছুন, যারা টাকা কোথা থেকে আসে স্পষ্ট বলে।']],
            example: { code: `Portfolio                                   shows
vault with fuzz tests and invariants         care
audit report on a public practice contract   reading and writing
ticket app with all eight states             people come first
page "why no blockchain here"                judgement

Questions to a company
  What does the product earn, without the coin?
  Who can stop or change the contracts?
  In which currency and under which law am I paid?`, note: ['The fourth piece is rare, and interviewers remember it.', 'চার নম্বরটি বিরল, তাই ইন্টারভিউতে মনে থাকে।'] },
            mistakes: [['A portfolio of copied courses without own tests.', 'নিজের টেস্ট ছাড়া course থেকে কপি করা পোর্টফোলিও।'], ['Accepting work that needs you to recruit others.', 'অন্যদের টেনে আনতে হয় এমন কাজ নেওয়া।']],
            task: ['Write a one-page audit of a practice contract: summary, three findings, repair, and what you did not check.', 'অনুশীলনের একটি কন্ট্রাক্টের এক পাতার audit লিখুন: সারাংশ, তিনটি ভুল, প্রতিকার, আর কী দেখেননি।'], link: 'dvd',
            quiz: [{ q: ['When can a private chain fit?', 'Private chain কখন মানায়?'], right: ['Several companies write and none may be boss', 'কয়েকটি কোম্পানি লেখে, কেউ একা কর্তা নয়'], wrong: [['For your own notes', 'নিজের নোটের জন্য'], ['For one shop', 'এক দোকানের জন্য']], why: ['Otherwise a database is simpler.', 'না হলে ডেটাবেসই সহজ।'] },
                { q: ['A job asks you to bring five paying friends. You', 'চাকরিতে টাকা দেবে এমন পাঁচ বন্ধু আনতে বলছে। আপনি'], right: ['walk away', 'সরে আসবেন'], wrong: [['bring three', 'তিনজন আনবেন'], ['pay yourself', 'নিজে টাকা দেবেন']], why: ['That is the sign of a pyramid scheme.', 'এটি pyramid প্রতারণার চিহ্ন।'] }] }
    ]
});
