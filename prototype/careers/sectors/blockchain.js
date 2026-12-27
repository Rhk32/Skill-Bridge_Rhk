// Sector: blockchain and smart contracts. No lab touches a real wallet, coin or network. The hash in the first lab is a toy.
SkillSectors.add({
    id: 'blockchain', checkedOn: '2026-12-23',
    intro: ['Learn to write programs that nobody can quietly change, and that hold value from the first minute. That means careful code, hard testing and honest limits.', 'এমন program লিখতে শিখুন, যা কেউ চুপচাপ বদলে দিতে পারেন না, আর যা প্রথম মিনিট থেকেই দামি জিনিস সামলায়। তাই লাগে সাবধানে লেখা code, কড়া পরীক্ষা আর নিজের সীমা সৎভাবে মেনে নেওয়া।'],
    jobs: ['Junior smart contract developer, blockchain backend or frontend developer, smart contract tester, later security auditor. The field is small and often remote, and many adverts ask for earlier software experience.', 'জুনিয়র smart contract developer, blockchain backend বা frontend developer, smart contract tester, পরে security auditor। চাকরির সংখ্যা কম, কাজ অনেক সময় ঘরে বসে, আর অনেক বিজ্ঞাপনে আগে software বানানোর অভিজ্ঞতা চায়।'],
    start: ['One programming language you know well, preferably JavaScript, and basic Git. If you are new to coding, begin with the software engineer path.', 'একটি programming ভাষা ভালো করে জানা থাকতে হবে, JavaScript হলে সবচেয়ে ভালো। Git-এর শুরুটাও জানা দরকার। Code লেখা একদম নতুন হলে আগে software engineer পথ দিয়ে শুরু করুন।'],
    rules: [
        ['Learn on test networks and your own computer only. Test coins are free and have no value. You never need to buy a coin for this course.', 'শিখুন শুধু test network আর নিজের কম্পিউটারে। Test coin ফ্রিতে পাওয়া যায়, এর কোনো দাম নেই। এই কোর্সের জন্য কখনো coin কিনতে হবে না।'],
        ['Never show anyone your seed phrase or private key: no teacher, no support staff, no website, no AI. Use a new, empty wallet for learning.', 'Seed phrase বা private key কাউকে দেখাবেন না। শিক্ষক, support-এর লোক, ওয়েবসাইট, AI, কাউকেই নয়। শেখার জন্য নতুন, খালি একটি wallet নিন।'],
        ['Law: in January 2026 Bangladesh Bank’s spokesperson told Dhaka Tribune that it does not view cryptocurrency positively, and the report says authorities treat its use as illegal under financial laws. Rules can change. Do not buy, sell or take pay in coins before checking the current law. The report is linked in module 2. This is not legal advice.', 'আইনের কথা: ২০২৬-এর জানুয়ারিতে বাংলাদেশ ব্যাংকের মুখপাত্র Dhaka Tribune-কে বলেছেন, ব্যাংক এখন cryptocurrency-কে ভালো চোখে দেখছে না। প্রতিবেদনে আছে, আর্থিক আইন অনুযায়ী কর্তৃপক্ষ এর ব্যবহারকে বেআইনি মনে করে। নিয়ম বদলাতে পারে। তাই এখনকার আইন না জেনে coin কিনবেন না, বেচবেন না, কাজের টাকা হিসেবেও নেবেন না। প্রতিবেদনের link আছে মডিউল ২-এ। এটি আইনি পরামর্শ নয়।'],
        ['Writing contracts is a software job. Trading coins is gambling with your savings, and this course does not teach it.', 'Contract লেখা software বানানোর কাজ। Coin কেনাবেচা মানে নিজের জমানো টাকা নিয়ে বড় ঝুঁকি নেওয়া। এই কোর্সে তা শেখানো হয় না।']
    ],
    university: { buet: ['CSE447 Introduction to Blockchain', 'CSE405 Cyber Security', 'CSE423 Fault Tolerant Systems'], du: ['CSE 4239 Applied Cryptography', 'CSE 4201 Parallel and Distributed Systems', 'CSE 4219 Software Security'] },
    resources: {
        demo: { name: 'Blockchain demo', by: 'Anders Brownworth', kind: 'lab', access: 'free', url: 'https://andersbrownworth.com/blockchain/hash' },
        book: { name: 'Bitcoin and Cryptocurrency Technologies', by: 'Princeton University', kind: 'book', access: 'free', url: 'https://bitcoinbook.cs.princeton.edu', note: ['A free draft of the textbook and links to the lectures. Old but strong on ideas', 'পাঠ্যবইয়ের ফ্রি খসড়া আর lecture-এর link। পুরোনো, তবে মূল ধারণা শিখতে খুব ভালো'] },
        cs251: { name: 'CS 251: Blockchain Technologies', by: 'Stanford University', kind: 'course', access: 'free', url: 'https://cs251.stanford.edu/syllabus.html', note: ['Slides and readings are open; some student areas are not', 'Slide আর পড়ার তালিকা সবাই দেখতে পারেন। কিছু অংশ শুধু তাঁদের শিক্ষার্থীদের জন্য'] },
        intro: { name: 'Introduction to Ethereum', by: 'ethereum.org', kind: 'docs', access: 'free', url: 'https://ethereum.org/developers/docs/intro-to-ethereum/' },
        scams: { name: 'How to spot crypto scams', by: 'ethereum.org', kind: 'docs', access: 'free', url: 'https://ethereum.org/security/scams/' },
        law: { name: 'Report on crypto and the law in Bangladesh, 30 January 2026', by: 'Dhaka Tribune', kind: 'docs', access: 'free', url: 'https://www.dhakatribune.com/bangladesh/dhaka/402188/young-bangladeshis-turn-to-cryptocurrency-despite' },
        zombies: { name: 'Lesson 1: making the zombie factory', by: 'CryptoZombies', kind: 'lab', access: 'free', url: 'https://cryptozombies.io/en/lesson/1', note: ['Fun and quick, but some syntax is older than today’s Solidity', 'মজার, আর তাড়াতাড়ি শেষ হয়। তবে কিছু syntax এখনকার Solidity-র চেয়ে পুরোনো'] },
        updraft: { name: 'Solidity smart contract development', by: 'Cyfrin Updraft', kind: 'course', access: 'account', url: 'https://updraft.cyfrin.io/courses/solidity' },
        foundryc: { name: 'Foundry fundamentals', by: 'Cyfrin Updraft', kind: 'course', access: 'account', url: 'https://updraft.cyfrin.io/courses/foundry' },
        remix: { name: 'Remix: create and deploy a contract', by: 'Remix project', kind: 'tool', access: 'free', url: 'https://remix-ide.readthedocs.io/en/latest/create_deploy.html', note: ['Runs in the browser with a pretend chain called Remix VM', 'Browser-এই চলে। সঙ্গে Remix VM নামে একটি নকল chain আছে'] },
        oz: { name: 'OpenZeppelin Contracts', by: 'OpenZeppelin', kind: 'docs', access: 'free', url: 'https://docs.openzeppelin.com/contracts' },
        gas: { name: 'Gas and fees: technical overview', by: 'ethereum.org', kind: 'docs', access: 'free', url: 'https://ethereum.org/developers/docs/gas/' },
        speedrun: { name: 'Challenge: crowdfunding', by: 'Speedrun Ethereum', kind: 'lab', access: 'free', url: 'https://speedrunethereum.com/challenge/crowdfunding', note: ['Runs on your computer; submitting your work needs a wallet used only for learning', 'নিজের কম্পিউটারে চলে। কাজ জমা দিতে একটি wallet লাগে, যা শুধু শেখার জন্য রাখবেন'] },
        solsec: { name: 'Security considerations', by: 'Solidity documentation', kind: 'docs', access: 'free', url: 'https://docs.soliditylang.org/en/latest/security-considerations.html' },
        ethernaut: { name: 'The Ethernaut', by: 'OpenZeppelin', kind: 'lab', access: 'free', url: 'https://ethernaut.openzeppelin.com/', note: ['A hacking game on a test network. It needs a learning wallet and free test coins', 'Test network-এ hacking-এর খেলা। শেখার wallet আর ফ্রি test coin লাগে'] },
        dvd: { name: 'Damn Vulnerable DeFi', by: 'The Red Guild', kind: 'lab', access: 'free', url: 'https://www.damnvulnerabledefi.xyz', note: ['Hard. Come here after most Ethernaut levels', 'কঠিন। আগে Ethernaut-এর বেশির ভাগ level শেষ করে আসুন'] },
        owasp: { name: 'Smart Contract Top 10', by: 'OWASP', kind: 'docs', access: 'free', url: 'https://owasp.org/projects/smart-contract-top-10' },
        forge: { name: 'Fuzz testing with Forge', by: 'Foundry', kind: 'docs', access: 'free', url: 'https://book.getfoundry.sh/forge/fuzz-testing' },
        testing: { name: 'Testing smart contracts', by: 'ethereum.org', kind: 'docs', access: 'free', url: 'https://ethereum.org/developers/docs/smart-contracts/testing/' },
        cert: { name: 'Solidity Developer Certification (SSCD+)', by: 'Cyfrin', kind: 'cert', access: 'paid', url: 'https://updraft.cyfrin.io/certifications/solidity-certification', note: ['The courses are the main thing; employers look at your code first', 'আসল জিনিস হলো কোর্সগুলো। চাকরিদাতা আগে আপনার code দেখেন'] }
    },
    modules: [
        { id: 'blocks', level: 1, title: ['Hashes, blocks and agreement', 'Hash, block আর সবাই মিলে একমত হওয়া'],
            why: ['A blockchain is a shared record book. You must see how it catches a changed page before you trust it with anything.', 'Blockchain হলো সবাই মিলে রাখা একটি হিসাবের খাতা। কেউ একটি পাতা বদলালে তা কীভাবে ধরা পড়ে, এর ওপর ভরসা করার আগে সেটি নিজে দেখে নিন।'],
            plan: [
                { days: 3, text: ['Play with the visual demo, then do the lab. Write a tiny chain in your own language with blocks, a hash link and a simple proof of work.', 'ছবির demo দেখুন, তারপর ল্যাবটি করুন। এরপর আপনার জানা ভাষায় ছোট একটি chain লিখুন, যাতে block, hash-এর জোড়া আর সহজ proof of work আছে।'] },
                { days: 3, text: ['Read about proof of work and proof of stake. Draw what happens when two blocks arrive at once, and what an attacker needs.', 'Proof of work আর proof of stake নিয়ে পড়ুন। একসঙ্গে দুটি block এলে কী হয়, আর আক্রমণ করতে হলে কী কী লাগে, এঁকে দেখুন।'] },
                { days: 2, text: ['Take ten ideas from the news and decide for each: blockchain, ordinary database, or nothing. Write one reason each.', 'খবর থেকে দশটি আইডিয়া নিন। প্রতিটির জন্য ঠিক করুন: blockchain লাগবে, সাধারণ database হলেই চলবে, নাকি কিছুই লাগবে না। একটি করে কারণ লিখুন।'] }],
            build: ['Your own mini chain with a check that finds a changed block, plus a page that explains it to a friend.', 'আপনার নিজের ছোট chain, যা কোনো block বদলালে ধরে ফেলে। সঙ্গে এক পেজের লেখা, যা পড়ে একজন বন্ধু বুঝতে পারেন।'],
            done: [
                ['Show why changing one old block breaks all later ones', 'পুরোনো একটি block বদলালে পরের সব কেন ভেঙে যায়, দেখাতে পারেন'],
                ['Explain finality without the word magic', 'Finality কী, সহজ ভাষায় বলতে পারেন'],
                ['Say no to a blockchain when a database is enough', 'Database হলেই চললে blockchain-কে না বলতে পারেন']],
            concepts: [
                { name: ['Hash', 'Hash'], text: ['A short fingerprint of data. Change one letter and the whole fingerprint changes.', 'Data-র ছোট একটি আঙুলের ছাপের মতো। একটি অক্ষর বদলালেই পুরো ছাপ বদলে যায়।'] },
                { name: ['Chain', 'Chain'], text: ['Each block stores the hash of the block before it. An old change breaks every later link.', 'প্রতিটি block তার আগের block-এর hash রাখে। তাই পুরোনো কিছু বদলালে পরের সব জোড়া ভেঙে যায়।'] },
                { name: ['Consensus', 'Consensus'], text: ['Rules by which strangers agree on the next block. Ethereum uses proof of stake, Bitcoin uses proof of work.', 'যে নিয়মে অচেনা মানুষেরা একমত হন পরের block কোনটি। Ethereum-এ এর নাম proof of stake, Bitcoin-এ proof of work।'] },
                { name: ['Do you need one?', 'আদৌ কি দরকার আছে?'], text: ['If one trusted office keeps the records, an ordinary database is cheaper, faster and easier to correct.', 'একটি অফিসকে সবাই ভরসা করলে, আর সেখানেই হিসাব রাখা গেলে, সাধারণ database সস্তা আর দ্রুত। ভুল হলে ঠিক করাও সহজ।'] }],
            labs: ['broken-chain'],
            practice: [{ key: 'demo', do: ['Change one letter in a block and follow the red blocks.', 'একটি block-এ একটি অক্ষর বদলান, আর দেখুন কোন কোন block লাল হয়ে যায়।'] }, { key: 'book', do: ['Read chapters 1 and 2.', 'অধ্যায় ১ আর ২ পড়ুন।'] }, { key: 'cs251', do: ['Follow the first lectures on hashes and consensus.', 'Hash আর consensus নিয়ে প্রথম lecture-গুলো দেখুন।'] }] },
        { id: 'keys-and-safety', level: 1, title: ['Keys, wallets, scams and the law', 'Key, wallet, প্রতারণা আর আইন'],
            why: ['There is no “forgot password” here. One wrong signature can empty a wallet for good.', 'এখানে “password ভুলে গেছি” বলে কোনো বোতাম নেই। একবার ভুল জায়গায় sign করলে wallet সারা জীবনের জন্য খালি হয়ে যেতে পারে।'],
            plan: [
                { days: 2, text: ['Create a wallet for test networks only. Send test coins, read every field in the block explorer.', 'শুধু test network-এর জন্য একটি wallet বানান। Test coin পাঠান, আর block explorer-এ কোন ঘরে কী লেখা থাকে পড়ুন।'] },
                { days: 3, text: ['Study ten known scams, do the lab, and read the legal notes for Bangladesh before you touch anything with real value.', 'দশটি চেনা প্রতারণার কথা পড়ুন, আর ল্যাবটি করুন। সত্যিকারের দাম আছে এমন কিছুতে হাত দেওয়ার আগে বাংলাদেশের আইন নিয়ে লেখা অংশটি পড়ুন।'] }],
            build: ['A one-page safety guide for a beginner in your family, in Bangla.', 'পরিবারে যিনি এসবে একদম নতুন, তাঁর জন্য বাংলায় এক পেজের নিরাপত্তার guide।'],
            done: [
                ['Explain the difference between signing and paying', 'Sign করা আর টাকা দেওয়া যে এক নয়, বলতে পারেন'],
                ['Spot an unlimited approval before you sign', 'Sign করার আগেই সীমা ছাড়া approval ধরতে পারেন'],
                ['Work only with test money, and say why', 'শুধু test-এর টাকা দিয়ে কাজ করেন, আর কেন করেন তা জানেন']],
            concepts: [
                { name: ['Public and private key', 'Public key আর private key'], text: ['The private key signs and the address receives. Whoever knows the private key owns everything at that address.', 'Private key দিয়ে sign করা হয়, আর address-এ জমা হয়। Private key যাঁর হাতে, ওই address-এর সবকিছু তাঁর।'] },
                { name: ['Seed phrase', 'Seed phrase'], text: ['12 or 24 words that can rebuild every key in the wallet. Only a thief asks for them.', '১২ বা ২৪টি শব্দ, যা দিয়ে wallet-এর সব key আবার বানানো যায়। এই শব্দগুলো শুধু চোরেরাই চায়।'] },
                { name: ['Approval', 'Approval'], text: ['A signature that lets a contract take your tokens later. Read the amount and to whom.', 'এমন একটি signature, যা দিলে contract পরে আপনার token নিতে পারে। কত নিতে পারবে আর কে নেবে, পড়ে দেখুন।'] },
                { name: ['Public for ever', 'সারা জীবন সবাই দেখতে পাবেন'], text: ['Everyone can read the chain. Never write names, phone numbers or results on it.', 'Chain-এ যা লেখা হয়, সবাই পড়তে পারেন। তাই কখনো নাম, ফোন নম্বর বা পরীক্ষার ফল এতে লিখবেন না।'] }],
            labs: ['sign-or-stop'],
            practice: [{ key: 'scams', do: ['Learn the common tricks and share them at home.', 'চেনা কৌশলগুলো শিখুন, আর বাসার সবাইকে জানান।'] }, { key: 'law', do: ['Read the report, then look for newer news from Bangladesh Bank.', 'প্রতিবেদনটি পড়ুন, তারপর বাংলাদেশ ব্যাংকের আরও নতুন কোনো খবর আছে কি না খুঁজুন।'] }, { key: 'intro', do: ['Read accounts and transactions in simple words.', 'Account আর transaction কী, সহজ ভাষায় পড়ুন।'] }] },
        { id: 'solidity', level: 1, title: ['Solidity: your first contracts', 'Solidity: আপনার প্রথম contract'],
            why: ['Solidity looks like JavaScript, but here a small mistake is public and very hard to repair.', 'Solidity দেখতে JavaScript-এর মতো। কিন্তু এখানে ছোট ভুলও সবাই দেখতে পান, আর তা ঠিক করা খুব কঠিন।'],
            plan: [
                { days: 4, text: ['CryptoZombies or Remix lessons: types, mappings, structs, functions, events. Deploy ten tiny contracts in Remix.', 'CryptoZombies বা Remix-এর পাঠ করুন: type, mapping, struct, function আর event। তারপর Remix-এ দশটি ছোট contract deploy করুন।'] },
                { days: 3, text: ['Do the lab. Then write the same token in Solidity without a library and compare it with OpenZeppelin line by line.', 'ল্যাবটি করুন। তারপর library ছাড়া Solidity-তে একই token লিখুন, আর OpenZeppelin-এর সঙ্গে লাইন ধরে মিলিয়ে দেখুন।'] },
                { days: 4, text: ['Write a voting contract, an escrow and a simple auction. For each, list who may call what and when.', 'ভোটের একটি contract, একটি escrow আর সহজ একটি নিলাম লিখুন। প্রতিটির জন্য লিখে রাখুন কে কখন কোন function call করতে পারবেন।'] }],
            build: ['A class fund contract: members, deposits, a vote to spend, and events for everything.', 'ক্লাসের তহবিলের একটি contract: সদস্য, টাকা জমা, খরচের জন্য ভোট, আর সবকিছুর event।'],
            done: [
                ['Write require checks before any change of state', 'State বদলানোর আগেই require লিখতে পারেন'],
                ['Explain msg.sender in a call through another contract', 'মাঝে আরেকটি contract থাকলে msg.sender কী হয়, বলতে পারেন'],
                ['Read an unknown 100-line contract and explain it', 'অচেনা ১০০ লাইনের একটি contract পড়ে বুঝিয়ে বলতে পারেন']],
            concepts: [
                { name: ['State and functions', 'State আর function'], text: ['State variables live on the chain. A function that changes them costs gas; reading from outside is free.', 'State variable chain-এ জমা থাকে। যে function তা বদলায়, তাতে gas লাগে। বাইরে থেকে শুধু পড়লে কিছু লাগে না।'] },
                { name: ['require and revert', 'require আর revert'], text: ['If a check fails, everything the call did is undone, as if it never happened.', 'শর্ত না মিললে ওই call-এ যা যা হয়েছিল সব ফিরে যায়, যেন কিছুই হয়নি।'] },
                { name: ['msg.sender', 'msg.sender'], text: ['The address that called the function. It is your login system.', 'কোন address function-টি call করেছে। এটিই আপনার login-এর কাজ করে।'] },
                { name: ['Token standards', 'Token-এর নিয়ম'], text: ['ERC-20 describes equal coins, ERC-721 single items. Use tested library code instead of writing your own.', 'ERC-20 হলো এমন token, যার প্রতিটির দাম সমান। ERC-721 আলাদা আলাদা জিনিসের জন্য। নিজে না লিখে পরীক্ষা করা library ব্যবহার করুন।'] }],
            labs: ['token-rules'],
            practice: [{ key: 'zombies', do: ['Write your first contract in the browser.', 'আপনার প্রথম contract browser-এই লিখুন।'] }, { key: 'remix', do: ['Deploy a small contract to the pretend Remix VM.', 'Remix VM নামের নকল chain-এ ছোট একটি contract deploy করুন।'] }, { key: 'updraft', do: ['Take the full modern course, project by project.', 'এখনকার পুরো কোর্সটি একটি একটি project ধরে করুন।'] }] },
        { id: 'gas-and-design', level: 2, title: ['Gas, storage and good design', 'Gas, storage আর ভালো design'],
            why: ['Every stored word is paid for by a user. Good designs keep almost everything off the chain.', 'যা-ই জমা রাখেন, তার দাম দেন একজন ব্যবহারকারী। তাই ভালো design-এ প্রায় সবকিছু chain-এর বাইরে থাকে।'],
            plan: [
                { days: 3, text: ['Do the gas lab. Measure gas for storage, memory and events in your own contract and cut one function by a third.', 'Gas-এর ল্যাবটি করুন। নিজের contract-এ storage, memory আর event-এ কত gas লাগে মাপুন। একটি function-এর gas তিন ভাগের এক ভাগ কমান।'] },
                { days: 3, text: ['Do the Merkle lab. Then check the same proof in Solidity, with the hash the chain uses.', 'Merkle-এর ল্যাবটি করুন। তারপর chain যে hash ব্যবহার করে, সেটি দিয়ে Solidity-তে একই proof যাচাই করুন।'] },
                { days: 3, text: ['Read how layer 2 networks work. Deploy one contract on a layer 2 test network and compare the fees.', 'Layer 2 কীভাবে কাজ করে, পড়ুন। একটি layer 2 test network-এ contract deploy করে দেখুন খরচ কত কম।'] }],
            build: ['A certificate registry that stores one root for a whole class and checks a single certificate.', 'Certificate-এর এমন একটি খাতা, যা পুরো ক্লাসের জন্য একটি মাত্র root রাখে, আর যেকোনো একটি certificate যাচাই করতে পারে।'],
            done: [
                ['Guess which of two functions costs more, then measure', 'দুটি function-এর কোনটিতে বেশি খরচ, আগে আন্দাজ করেন, তারপর মেপে দেখেন'],
                ['Prove membership without publishing the list', 'পুরো তালিকা না দেখিয়েও প্রমাণ করতে পারেন যে কেউ সেই তালিকায় আছেন'],
                ['Decide what stays off the chain', 'কোন জিনিস chain-এর বাইরে থাকবে, ঠিক করতে পারেন']],
            concepts: [
                { name: ['Gas', 'Gas'], text: ['A count of work. Fee = gas used × (base fee + tip). The base fee rises when blocks are full.', 'কতটুকু কাজ হলো তার হিসাব। খরচ = gas × (base fee + tip)। Block ভরা থাকলে base fee বাড়ে।'] },
                { name: ['Store a proof, not the file', 'File নয়, প্রমাণ জমা রাখুন'], text: ['Keep the document elsewhere and only its hash on the chain.', 'Document অন্য কোথাও রাখুন, আর chain-এ রাখুন শুধু তার hash।'] },
                { name: ['Merkle root', 'Merkle root'], text: ['One hash that stands for a whole list. Later you can prove that one item was in it.', 'একটি hash, যা পুরো একটি তালিকার হয়ে কাজ করে। পরে এটি দিয়ে প্রমাণ করা যায় কোনো একটি জিনিস সেই তালিকায় ছিল।'] },
                { name: ['Layer 2', 'Layer 2'], text: ['Networks that do the work cheaply and post a summary to Ethereum. They add their own trust questions.', 'এমন network, যা কম খরচে কাজ করে আর Ethereum-এ শুধু সারাংশ জমা দেয়। এর ওপর কতটা ভরসা করা যায়, সেটি আলাদা করে ভেবে দেখতে হয়।'] }],
            labs: ['gas-budget', 'merkle-proof'],
            practice: [{ key: 'gas', do: ['Read how the base fee and tip work.', 'Base fee আর tip কীভাবে কাজ করে, পড়ুন।'] }, { key: 'speedrun', do: ['Build a crowdfunding app on your own computer.', 'নিজের কম্পিউটারে টাকা তোলার (crowdfunding) একটি অ্যাপ বানান।'] }] },
        { id: 'security', level: 2, title: ['Attacks and safe patterns', 'আক্রমণ, আর নিরাপদ করে লেখা'],
            why: ['Attackers can read your code and may earn money by breaking it. Security is most of the job.', 'আক্রমণকারী আপনার code পড়তে পারেন, আর ভাঙতে পারলে টাকা পান। তাই এই কাজের বেশির ভাগটাই নিরাপত্তা।'],
            plan: [
                { days: 3, text: ['Do the lab. Write a weak vault, attack it from a second contract on a local chain, then fix it.', 'ল্যাবটি করুন। দুর্বল একটি vault লিখুন, নিজের কম্পিউটারের chain-এ আরেকটি contract দিয়ে তাতে আক্রমণ করুন, তারপর ঠিক করুন।'] },
                { days: 5, text: ['Ethernaut levels 1 to 15. After each, write the weakness, the attack and the fix in three lines.', 'Ethernaut-এর level ১ থেকে ১৫ করুন। প্রতিটির পর তিন লাইনে লিখুন: দুর্বলতা কী, কীভাবে আক্রমণ হয়, আর সমাধান কী।'] },
                { days: 4, text: ['Damn Vulnerable DeFi, first four challenges: flash loans, prices, rounding. Read two public audit reports.', 'Damn Vulnerable DeFi-এর প্রথম চারটি করুন: flash loan, দাম আর rounding নিয়ে। প্রকাশ করা দুটি audit report-ও পড়ুন।'] }],
            build: ['A weakness notebook: 15 patterns, each with a short bad example and a fixed one.', 'আপনার দুর্বলতার খাতা: ১৫ রকম দুর্বলতা, প্রতিটির ছোট একটি ভুল উদাহরণ, আর ঠিক করা code।'],
            done: [
                ['Find re-entrancy in code you have never seen', 'অচেনা code-এ re-entrancy ধরতে পারেন'],
                ['Explain why a price from one pool is dangerous', 'শুধু একটি pool-এর দাম দেখা কেন বিপজ্জনক, বলতে পারেন'],
                ['Attack only practice contracts or programmes with written permission', 'আক্রমণ করেন শুধু অনুশীলনের contract-এ, বা যেখানে লিখিত অনুমতি আছে']],
            concepts: [
                { name: ['Re-entrancy', 'Re-entrancy'], text: ['You send money before writing it down, and the receiver calls you again in between.', 'হিসাব লেখার আগেই টাকা পাঠিয়ে দিলেন, আর যিনি টাকা পেলেন তিনি মাঝখানেই আবার আপনার function call করলেন।'] },
                { name: ['Checks, effects, interactions', 'আগে যাচাই, তারপর লেখা, শেষে বাইরে যাওয়া'], text: ['Check the rules, change your own records, and only then call anyone else.', 'আগে শর্ত দেখুন, তারপর নিজের হিসাব বদলান, সবশেষে অন্য contract call করুন।'] },
                { name: ['Access control', 'Access control'], text: ['Every function that can take money or change rules must ask who is calling.', 'যে function টাকা নেয় বা নিয়ম বদলায়, তাকে দেখতেই হবে কে call করছেন।'] },
                { name: ['Prices from outside', 'বাইরে থেকে আসা দাম'], text: ['A price from one small market can be pushed for a moment. Use a strong oracle and set limits.', 'ছোট বাজারে অল্প সময়ের জন্য দাম টেনে বাড়ানো যায়। তাই ভালো একটি oracle ব্যবহার করুন, আর সীমা দিয়ে রাখুন।'] }],
            labs: ['reentry'],
            practice: [{ key: 'solsec', do: ['Read the re-entrancy part, then compare with your fix.', 'Re-entrancy-র অংশটি পড়ুন, আর নিজের সমাধানের সঙ্গে মিলিয়ে দেখুন।'] }, { key: 'ethernaut', do: ['Play the first five levels, then level 10 on re-entrancy.', 'প্রথম পাঁচটি level খেলুন, তারপর re-entrancy নিয়ে level 10।'] }, { key: 'dvd', do: ['Try these when Ethernaut feels easy.', 'Ethernaut সহজ লাগলে এগুলো করে দেখুন।'] }] },
        { id: 'testing', level: 3, title: ['Test, review and release', 'পরীক্ষা, review আর release'],
            why: ['After release you usually cannot change the code. All your care must come before.', 'Release-এর পর সাধারণত code আর বদলানো যায় না। তাই সব যত্ন আগেই নিতে হয়।'],
            plan: [
                { days: 3, text: ['Foundry: unit tests, cheatcodes, fuzz tests. Reach every branch of your class fund contract.', 'Foundry শিখুন: unit test, cheatcode আর fuzz test। ক্লাসের তহবিলের contract-এ যত রকম পথ আছে, সবগুলোর test লিখুন।'] },
                { days: 3, text: ['Do the lab, then write three invariants for your own contract and let the tool search for a break.', 'ল্যাবটি করুন। তারপর নিজের contract-এর জন্য তিনটি invariant লিখুন, আর tool-কে সেগুলো ভাঙার চেষ্টা করতে দিন।'] },
                { days: 3, text: ['Swap contracts with a friend. Write an audit report with severity, proof and fix for each finding.', 'একজন বন্ধুর সঙ্গে contract বদলাবদলি করুন। তারপর একটি audit report লিখুন। প্রতিটি সমস্যার জন্য লিখুন কত গুরুতর, প্রমাণ কী আর সমাধান কী।'] }],
            build: ['An audit report of a practice contract with at least five findings and a failing test for each.', 'একটি অনুশীলনের contract-এর audit report। তাতে অন্তত পাঁচটি সমস্যা আছে, আর প্রতিটির জন্য এমন একটি test আছে যা ফেল করে।'],
            done: [
                ['State an invariant in one sentence and test it', 'একটি invariant এক বাক্যে বলতে পারেন, আর তা test করতে পারেন'],
                ['Turn a finding into a test that fails first', 'সমস্যা পেলে আগে এমন test লেখেন, যা সেই সমস্যার জন্য ফেল করে'],
                ['Explain what an audit does not promise', 'Audit হলেও কোন জিনিসের নিশ্চয়তা পাওয়া যায় না, বলতে পারেন']],
            concepts: [
                { name: ['Unit and fuzz tests', 'Unit test আর fuzz test'], text: ['A unit test tries one case. A fuzz test tries hundreds of random ones and looks for the one that breaks you.', 'Unit test একটি ঘটনা দেখে। Fuzz test শত শত random মান দিয়ে খোঁজে কোনটিতে ভাঙে।'] },
                { name: ['Invariants', 'Invariant'], text: ['A sentence that must always be true, such as “the vault never owes more than it holds”.', 'এমন একটি কথা, যা সব সময় সত্যি থাকতে হবে। যেমন “ভল্টে যত জমা, তার চেয়ে বেশি পাওনা হতে পারে না”।'] },
                { name: ['Audit', 'Audit'], text: ['Other experts read the code before release. It lowers risk and never removes it.', 'Release-এর আগে অন্য বিশেষজ্ঞরা code পড়ে দেখেন। এতে ঝুঁকি কমে, তবে পুরোপুরি যায় না।'] },
                { name: ['Upgrades and pause', 'Upgrade আর pause'], text: ['A way to change or stop the contract helps in trouble, and gives power to whoever holds it. Tell users who that is.', 'Contract বদলানো বা থামানোর উপায় থাকলে বিপদে কাজে লাগে। কিন্তু যাঁর হাতে সেই উপায়, তাঁর ক্ষমতাও অনেক। তিনি কে, ব্যবহারকারীদের জানান।'] }],
            labs: ['invariant-hunt'],
            practice: [{ key: 'foundryc', do: ['Learn to test and deploy from the command line.', 'Command line থেকে test আর deploy করা শিখুন।'] }, { key: 'forge', do: ['Write a fuzz test for a withdraw function.', 'Withdraw function-এর জন্য একটি fuzz test লিখুন।'] }, { key: 'owasp', do: ['Use the list as your review checklist.', 'নিজের code review করার সময় এই তালিকা ধরে মিলিয়ে দেখুন।'] }, { key: 'testing', do: ['See which kinds of tests and tools exist.', 'কত রকম test আর টুল আছে, দেখুন।'] }] },
        { id: 'apps-and-work', level: 3, title: ['Complete apps and honest work', 'পুরো অ্যাপ, আর সৎভাবে কাজ করা'],
            why: ['A contract alone is not a product. People need a clear page, a clear warning and someone who answers.', 'শুধু contract দিয়ে মানুষের কাজ হয় না। তাঁদের লাগে পরিষ্কার পেজ, পরিষ্কার সতর্কতা, আর এমন কেউ যিনি প্রশ্নের উত্তর দেন।'],
            plan: [
                { days: 3, text: ['Connect a page to your contract: read, write, wait, and show each failure in plain words.', 'পেজকে contract-এর সঙ্গে জুড়ুন: পড়া, লেখা আর অপেক্ষা করা। কাজ না হলে কেন হলো না, প্রতিবার সহজ ভাষায় জানান।'] },
                { days: 3, text: ['Do the event lab. Then keep a local copy of your contract’s events and check it against the chain.', 'Event-এর ল্যাবটি করুন। তারপর contract-এর event-গুলোর একটি কপি নিজের কাছে রাখুন, আর chain-এর সঙ্গে মিলিয়ে দেখুন।'] },
                { days: 5, text: ['Finish the certificate project on a test network, with tests, roles, a cancel option and a written reason for using a chain.', 'Certificate-এর project-টি test network-এ শেষ করুন: test, role, certificate বাতিল করার উপায়, আর chain কেন লাগছে তার লিখিত কারণ।'] },
                { days: 2, text: ['Prepare for work: explain the project in five minutes, read two real job descriptions and list what you still lack.', 'চাকরির প্রস্তুতি নিন: পাঁচ মিনিটে project-টি বুঝিয়ে বলুন। দুটি আসল চাকরির বিজ্ঞাপন পড়ুন, আর আপনার কী শেখা বাকি লিখুন।'] }],
            build: ['The full certificate checker, tested, online on a test network, with a user guide.', 'Certificate যাচাইয়ের পুরো অ্যাপ। Test করা, test network-এ চলছে, আর কীভাবে ব্যবহার করতে হয় তা-ও লেখা আছে।'],
            done: [
                ['Handle a rejected or slow transaction on the page', 'Transaction বাতিল হলে বা দেরি হলে পেজে তা সামলাতে পারেন'],
                ['Rebuild balances from events, even after a reorganisation', 'Chain বদলে গেলেও event থেকে balance আবার বের করতে পারেন'],
                ['Describe the job market without promises of easy money', 'সহজে টাকা আসবে এমন কথা না দিয়ে চাকরির বাজারটা বুঝিয়ে বলতে পারেন']],
            concepts: [
                { name: ['Front end and wallet', 'পেজ আর wallet'], text: ['Show in plain words what the user is about to sign, on which network, and what it costs.', 'ব্যবহারকারী কী sign করছেন, কোন network-এ আর কত খরচ হবে, সহজ ভাষায় দেখান।'] },
                { name: ['Events and indexing', 'Event আর index'], text: ['Contracts write events. Your app reads them to show history quickly.', 'Contract event লিখে রাখে। অ্যাপ সেগুলো পড়ে তাড়াতাড়ি আগের সব হিসাব দেখায়।'] },
                { name: ['Private chains', 'Private chain'], text: ['Some companies share records on a closed network such as Hyperledger Fabric, without any coin.', 'কিছু কোম্পানি Hyperledger Fabric-এর মতো বন্ধ network-এ হিসাব ভাগাভাগি করে। তাতে কোনো coin লাগে না।'] },
                { name: ['Choosing a job', 'চাকরি বেছে নেওয়া'], text: ['Walk away from any offer that asks you to pay, to recruit others or to test a file on your main computer.', 'কোনো চাকরিতে আগে টাকা দিতে বললে, লোক জোগাড় করতে বললে বা নিজের মূল কম্পিউটারে অচেনা file চালাতে বললে সরে আসুন।'] }],
            labs: ['reorg-index'],
            practice: [{ key: 'speedrun', do: ['Finish the challenge with a clear page of your own.', 'একটি challenge শেষ করুন, সঙ্গে নিজের একটি পরিষ্কার পেজ বানান।'] }, { key: 'oz', do: ['Build on library contracts and read their source.', 'Library-র contract নিয়ে তার ওপর কাজ করুন, আর তার code পড়ে দেখুন।'] }, { key: 'cert', do: ['Optional and paid. Two reviewed projects say more.', 'না করলেও চলে, আর টাকা লাগে। অন্যরা দেখে দিয়েছেন এমন দুটি project এর চেয়ে বেশি কাজে আসে।'] }] }
    ],
    project: ['Build a certificate checker on a test network. A course gives certificates, only a hash goes on the chain, and anyone can check a file on your page. Add roles, a way to cancel a certificate, unit and fuzz tests, and a page that explains in plain words why this needs, or does not need, a blockchain.', 'একটি test network-এ certificate যাচাইয়ের অ্যাপ বানান। একটি কোর্স certificate দেবে, chain-এ যাবে শুধু hash, আর যে কেউ আপনার পেজে একটি file যাচাই করতে পারবেন। Role আর certificate বাতিল করার উপায় রাখুন, unit আর fuzz test লিখুন। সঙ্গে একটি পেজে সহজ ভাষায় লিখুন এতে blockchain কেন লাগে, বা কেন লাগে না।'],
    questions: [
        { q: ['What is re-entrancy, and how do you prevent it?', 'Re-entrancy কী, আর কীভাবে ঠেকাবেন?'], a: ['An outside contract calls back into mine before I have finished updating my records, so an old balance is used again. I check, then update state, then make the outside call. I also use a re-entrancy guard and test with an attacking contract.', 'আমি হিসাব বদলে শেষ করার আগেই বাইরের একটি contract আবার আমার contract call করে। তাই পুরোনো balance দ্বিতীয়বার ব্যবহার হয়ে যায়। আমি আগে শর্ত দেখি, তারপর state বদলাই, সবশেষে বাইরে call করি। একটি re-entrancy guard-ও দিই, আর আক্রমণকারী একটি contract বানিয়ে test করি।'] },
        { q: ['When should a project not use a blockchain?', 'কোন project-এ blockchain ব্যবহার করা ঠিক নয়?'], a: ['When one organisation is trusted to keep the data, when data must stay private or be corrected often, or when speed and cost matter most. A normal database with an audit log fits those better.', 'যখন data রাখার জন্য একটি প্রতিষ্ঠানকে ভরসা করা যায়, যখন data গোপন রাখতে হয় বা ঘন ঘন ঠিক করতে হয়, কিংবা যখন গতি আর খরচ সবচেয়ে জরুরি। তখন audit log-সহ সাধারণ database-ই ভালো।'] },
        { q: ['What is the difference between storage, memory and calldata in Solidity?', 'Solidity-তে storage, memory আর calldata-র মধ্যে তফাত কী?'], a: ['Storage stays on the chain and is expensive to write. Memory lives only during the call. Calldata is the read-only input of an external call and is the cheapest for large inputs.', 'Storage chain-এ থেকে যায়, আর তাতে লিখতে অনেক খরচ। Memory থাকে শুধু call চলার সময়। Calldata হলো বাইরে থেকে আসা input, যা শুধু পড়া যায়। বড় input-এ এটিই সবচেয়ে সস্তা।'] },
        { q: ['You find a serious bug in a contract that is already live. What do you do?', 'মানুষ ব্যবহার করছেন এমন একটি contract-এ বড় bug পেলেন। কী করবেন?'], a: ['I do not post it or try it on the live contract. I tell the owner privately through their security contact, with a proof on a local copy. If it is my contract, I pause it if I can, warn users honestly and follow the incident plan.', 'কাউকে খোলাখুলি জানাব না, আর চালু contract-এ চেষ্টাও করব না। মালিকের security-র ঠিকানায় গোপনে জানাব, আর নিজের কম্পিউটারের একটি কপি দিয়ে প্রমাণ দেখাব। আমার নিজের contract হলে, পারলে pause করব, ব্যবহারকারীদের সত্যি কথা জানাব, আর আগে থেকে ঠিক করা পরিকল্পনা মেনে চলব।'] }
    ],
    labs: [
        { id: 'broken-chain', type: 'code', minutes: 15, title: ['Find the changed block', 'কোন block বদলানো হয়েছে, খুঁজুন'],
            goal: ['A made-up village market keeps its sales in a small chain of blocks. Someone may have changed an old sale. Write the check that finds the first bad block.', 'একটি কাল্পনিক গ্রামের বাজার বিক্রির হিসাব রাখে ছোট একটি chain-এ। কেউ হয়তো পুরোনো একটি হিসাব বদলে দিয়েছেন। এমন code লিখুন, যা প্রথম নষ্ট block-টি খুঁজে দেয়।'],
            learn: ['A block is good when two things are true: its own hash matches its content, and its prev equals the hash of the block before it. The first block has prev "0". toyHash is a toy for learning: real chains use strong functions such as SHA-256 or Keccak-256.', 'একটি block ঠিক আছে, যদি দুটি কথা সত্যি হয়: তার hash নিজের লেখার সঙ্গে মেলে, আর তার prev আগের block-এর hash-এর সমান। প্রথম block-এর prev "0"। toyHash শুধু শেখার জন্য একটি খেলনা। আসল chain-এ SHA-256 বা Keccak-256-এর মতো শক্ত function থাকে।'],
            fn: 'firstBadBlock',
            starter: `// A TOY hash, only for learning. It is easy to break. Do not change it.
function toyHash(text) {
  let h = 2166136261;
  for (const ch of text) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619) >>> 0; }
  return h.toString(16).padStart(8, "0");
}
// The hash of a block covers its number, its data and its link.
const hashOf = b => toyHash(b.n + "|" + b.data + "|" + b.prev);

// blocks: [{ n, data, prev, hash }, ...]
// Return the position (0, 1, 2 ...) of the first bad block, or -1 if all are good.
function firstBadBlock(blocks) {
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    // Check the hash, and check the link to the block before.
  }
  return -1;
}`,
            solution: `function toyHash(text) {
  let h = 2166136261;
  for (const ch of text) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619) >>> 0; }
  return h.toString(16).padStart(8, "0");
}
const hashOf = b => toyHash(b.n + "|" + b.data + "|" + b.prev);
function firstBadBlock(blocks) {
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    const before = i === 0 ? "0" : blocks[i - 1].hash;
    if (b.prev !== before || b.hash !== hashOf(b)) return i;
  }
  return -1;
}`,
            tests: (() => {
                const hash = text => { let h = 2166136261; for (const ch of text) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619) >>> 0; } return h.toString(16).padStart(8, '0'); };
                const seal = b => ({ ...b, hash: hash(b.n + '|' + b.data + '|' + b.prev) }), build = list => { let prev = '0'; return list.map((data, n) => { const b = seal({ n, data, prev }); prev = b.hash; return b; }); };
                const sales = ['Rima sells rice 500', 'Karim sells fish 300', 'Joya sells eggs 120', 'Mitu sells tea 80'], good = build(sales);
                return [
                    { label: ['An honest chain', 'সব ঠিক আছে এমন chain'], args: [good], want: -1 },
                    { label: ['A sale was changed', 'একটি বিক্রি বদলানো হয়েছে'], args: [good.map((b, i) => i === 1 ? { ...b, data: 'Karim sells fish 900' } : b)], want: 1 },
                    { label: ['The cheater also made a new hash for that block, so the next link breaks', 'প্রতারক ওই block-এর hash-ও নতুন করে বানিয়েছেন, তাই পরের জোড়াটি ভেঙেছে'], args: [good.map((b, i) => i === 1 ? seal({ ...b, data: 'Karim sells fish 900' }) : b)], want: 2 },
                    { label: ['The first block was cut off', 'প্রথম block কেটে ফেলা হয়েছে'], args: [good.slice(1)], want: 0 },
                    { label: ['The cheater rebuilt every block: the chain alone looks fine', 'প্রতারক সব block নতুন করে বানিয়েছেন: শুধু chain দেখলে সব ঠিক মনে হয়'], args: [build(sales.map((s, i) => i === 1 ? 'Karim sells fish 900' : s))], want: -1 }];
            })(),
            after: ['The last check is the lesson. Hashes alone do not stop someone who rebuilds everything. What stops them is that thousands of other people hold the honest copy, and that making new blocks is costly.', 'আসল শিক্ষা শেষ test-টিতে। কেউ সবকিছু নতুন করে বানালে শুধু hash দিয়ে তা ধরা যায় না। ধরা পড়ে দুটি কারণে: হাজারো মানুষের কাছে ঠিক কপি আছে, আর নতুন block বানাতে অনেক খরচ।'] },
        { id: 'sign-or-stop', type: 'triage', minutes: 8, title: ['Sign, or stop?', 'Sign করবেন, নাকি থামবেন?'],
            goal: ['You have a learning wallet. Eight made-up situations appear on your screen this week. Sort them before you touch anything.', 'আপনার শেখার জন্য একটি wallet আছে। এই সপ্তাহে screen-এ আটটি কাল্পনিক ঘটনা এল। কিছু করার আগে সেগুলো ভাগ করুন।'],
            learn: ['Thieves want one of two things: your secret words, or your signature on something harmful. Urgency, prizes and “support” are the usual cover.', 'চোর চায় দুটির একটি: আপনার গোপন শব্দ, বা ক্ষতিকর কিছুতে আপনার signature। আর তার চেনা মুখোশ হলো তাড়া দেওয়া, পুরস্কারের লোভ আর “support”।'],
            columns: [['What you see', 'আপনি যা দেখছেন']],
            labels: [{ id: 'fine', text: ['Fine for learning', 'শেখার জন্য ঠিক আছে'] }, { id: 'words', text: ['Stop: it wants my secret words or key', 'থামুন: গোপন শব্দ বা key চাইছে'] }, { id: 'sign', text: ['Stop: it wants a harmful signature or payment', 'থামুন: ক্ষতিকর signature বা টাকা চাইছে'] }],
            items: [
                { cells: [['A “support agent” messages you: “Your wallet has an error. Type your 12 words here to repair it.”', 'একজন “support agent” লিখলেন: “আপনার wallet-এ সমস্যা হয়েছে। ঠিক করতে ১২টি শব্দ এখানে লিখুন।”']], answer: 'words', why: ['Nobody needs those words to help you. Real support never asks.', 'সাহায্য করতে কারও ওই শব্দ লাগে না। সত্যিকারের support কখনো তা চায় না।'] },
                { cells: [['You copy the test network settings from the official documentation, which you opened from your own bookmark', 'নিজের bookmark থেকে official documentation খুলেছেন, আর সেখান থেকে test network-এর setting কপি করছেন']], answer: 'fine', why: ['A trusted source, a test network and nothing secret given.', 'উৎসটি ভরসা করার মতো, এটি test network, আর গোপন কিছু দেননি।'] },
                { cells: [['A game page asks you to approve “unlimited” of a token to an address you do not know', 'একটি গেমের পেজ একটি অচেনা address-কে আপনার একটি token-এর জন্য “unlimited” approval দিতে বলছে']], answer: 'sign', why: ['That signature lets the address take all of that token, today or next year.', 'Sign করলে ওই address আজ বা আগামী বছর, যখন ইচ্ছা, আপনার ওই token সবটা নিয়ে নিতে পারবে।'] },
                { cells: [['“Send 1 coin and get 2 back today only”, in a video with a famous face', 'বিখ্যাত একজন মানুষের মুখ দেখিয়ে video-তে বলছে: “আজই ১ coin পাঠান, ২ coin ফেরত পান”']], answer: 'sign', why: ['Nobody doubles your money. Such videos are often stolen or made with AI, and a sent coin cannot be called back.', 'কেউ আপনার টাকা দ্বিগুণ করে দেন না। এমন video অনেক সময় চুরি করা বা AI দিয়ে বানানো। আর একবার coin পাঠালে তা ফেরত আনা যায় না।'] },
                { cells: [['You write your 12 words on paper and keep it in a locked drawer', '১২টি শব্দ কাগজে লিখে তালা দেওয়া ড্রয়ারে রাখছেন']], answer: 'fine', why: ['Paper cannot be hacked from far away. A photo or a cloud note can.', 'কাগজ দূর থেকে hack করা যায় না। কিন্তু ছবি বা cloud-এর নোট hack হতে পারে।'] },
                { cells: [['Your history shows a payment from an address that starts and ends like your friend’s. You are about to copy it for the next payment', 'History-তে একটি address দেখছেন, যার শুরু আর শেষ বন্ধুর address-এর মতো। পরেরবার টাকা পাঠাতে সেটিই কপি করতে যাচ্ছেন']], answer: 'sign', why: ['Thieves plant look-alike addresses in your history. Compare every character, or ask your friend again.', 'চোরেরা আপনার history-তে একই রকম দেখতে address ঢুকিয়ে রাখে। তাই প্রতিটি অক্ষর মিলিয়ে দেখুন, বা বন্ধুর কাছ থেকে আবার চেয়ে নিন।'] },
                { cells: [['A job interviewer asks you to paste your private key into their “test tool” so they can see your level', 'চাকরির interview-তে বলা হলো, আপনার দক্ষতা দেখতে তাঁদের “test tool”-এ private key দিতে হবে']], answer: 'words', why: ['A private key is the wallet itself. An honest test uses a new key made for the test.', 'Private key দেওয়া মানে পুরো wallet দিয়ে দেওয়া। সৎ পরীক্ষায় শুধু ওই পরীক্ষার জন্য বানানো নতুন key ব্যবহার করা হয়।'] },
                { cells: [['A practice site on a test network asks you to sign a readable message: “Log in to practice.example, no payment”. The wallet holds only test coins', 'Test network-এর একটি অনুশীলনের সাইট এই বার্তাটি sign করতে বলছে: “practice.example-এ login, কোনো payment নয়”। বার্তাটি পড়া যায়, আর wallet-এ শুধু test coin আছে']], answer: 'fine', why: ['You can read it, the name matches the site, and there is nothing to lose.', 'বার্তাটি পড়ে বোঝা যায়, নামটি সাইটের সঙ্গে মেলে, আর হারানোর মতো কিছু নেই।'] }],
            after: ['Three habits protect you: a separate empty wallet for learning, reading every request before signing, and closing the page when someone hurries you.', 'তিনটি অভ্যাস আপনাকে বাঁচাবে: শেখার জন্য আলাদা একটি খালি wallet রাখা, sign করার আগে প্রতিটি request পড়া, আর কেউ তাড়া দিলেই পেজ বন্ধ করে দেওয়া।'] },
        { id: 'token-rules', type: 'code', minutes: 20, title: ['Write the rules of a token', 'একটি token-এর নিয়ম লিখুন'],
            goal: ['A made-up campus uses “tea points”. Write the three rules that every ERC-20 token has: transfer, approve and transferFrom. JavaScript stands in for Solidity here, and the points have no value.', 'একটি কাল্পনিক campus-এ “চা point” চলে। প্রতিটি ERC-20 token-এ যে তিনটি নিয়ম থাকে, সেগুলো লিখুন: transfer, approve আর transferFrom। এখানে Solidity-র বদলে JavaScript, আর point-এর কোনো দাম নেই।'],
            learn: ['approve lets someone take up to a limit from you. transferFrom uses that permission and lowers what is left. If a rule is broken, throw an error: the machine around your code then undoes the call, just like revert.', 'approve দিলে একজন আপনার কাছ থেকে একটি সীমা পর্যন্ত নিতে পারেন। transferFrom সেই অনুমতি ব্যবহার করে, আর বাকি সীমা কমিয়ে দেয়। নিয়ম ভাঙলে error দিন। তাহলে পুরো call-টি ফিরে যায়, ঠিক revert-এর মতো।'],
            fn: 'runToken',
            starter: `// balance.rima is Rima's points. allowance["rima>shop"] is what the shop may still take from Rima.
const rules = {
  transfer(s, sender, to, amount) {
    // Rule: the sender must have enough. Otherwise: throw new Error("not enough");
    s.balance[sender] -= amount;
    s.balance[to] = (s.balance[to] || 0) + amount;
  },
  approve(s, sender, spender, amount) {
    s.allowance[sender + ">" + spender] = amount;
  },
  transferFrom(s, sender, from, to, amount) {
    // Rules: sender needs a large enough allowance from "from", and "from" needs enough points.
    // Then move the points AND lower the allowance.
  }
};

// The machine: runs each call. When your rule throws, the call is undone and its position is noted.
function runToken(balance, calls) {
  let state = { balance, allowance: {} };
  const refused = [];
  calls.forEach(([name, ...args], i) => {
    const copy = JSON.parse(JSON.stringify(state));
    try { rules[name](copy, ...args); state = copy; } catch { refused.push(i); }
  });
  return { balance: state.balance, refused };
}`,
            solution: `const rules = {
  transfer(s, sender, to, amount) {
    if ((s.balance[sender] || 0) < amount) throw new Error("not enough");
    s.balance[sender] -= amount;
    s.balance[to] = (s.balance[to] || 0) + amount;
  },
  approve(s, sender, spender, amount) {
    s.allowance[sender + ">" + spender] = amount;
  },
  transferFrom(s, sender, from, to, amount) {
    const key = from + ">" + sender;
    if ((s.allowance[key] || 0) < amount) throw new Error("not allowed");
    s.allowance[key] -= amount;
    rules.transfer(s, from, to, amount);
  }
};
function runToken(balance, calls) {
  let state = { balance, allowance: {} };
  const refused = [];
  calls.forEach(([name, ...args], i) => {
    const copy = JSON.parse(JSON.stringify(state));
    try { rules[name](copy, ...args); state = copy; } catch { refused.push(i); }
  });
  return { balance: state.balance, refused };
}`,
            tests: [
                { label: ['A normal transfer', 'সাধারণ একটি transfer'], args: [{ rima: 100, karim: 0 }, [['transfer', 'rima', 'karim', 30]]], want: { balance: { rima: 70, karim: 30 }, refused: [] } },
                { label: ['Sending more than you have is refused', 'যত আছে, তার বেশি পাঠানো যায় না'], args: [{ rima: 100, karim: 0 }, [['transfer', 'rima', 'karim', 101], ['transfer', 'rima', 'karim', 100]]], want: { balance: { rima: 0, karim: 100 }, refused: [0] } },
                { label: ['The shop takes only what was approved', 'দোকান শুধু ততটুকুই নেয়, যতটুকুর অনুমতি আছে'], args: [{ rima: 100, shop: 0 }, [['approve', 'rima', 'shop', 25], ['transferFrom', 'shop', 'rima', 'shop', 20], ['transferFrom', 'shop', 'rima', 'shop', 20]]], want: { balance: { rima: 80, shop: 20 }, refused: [2] } },
                { label: ['A stranger without approval gets nothing', 'অনুমতি না থাকলে অচেনা কেউ কিছু পান না'], args: [{ rima: 100, thief: 0 }, [['transferFrom', 'thief', 'rima', 'thief', 5]]], want: { balance: { rima: 100, thief: 0 }, refused: [0] } },
                { label: ['Approved, but the points are not there', 'অনুমতি আছে, কিন্তু point নেই'], args: [{ rima: 10, shop: 0 }, [['approve', 'rima', 'shop', 50], ['transferFrom', 'shop', 'rima', 'shop', 40]]], want: { balance: { rima: 10, shop: 0 }, refused: [1] } },
                { label: ['“Unlimited” approval: the game takes everything, and no rule is broken', '“Unlimited” approval: গেমটি সব নিয়ে যায়, অথচ কোনো নিয়মও ভাঙে না'], args: [{ rima: 500, game: 0 }, [['approve', 'rima', 'game', 1000000], ['transferFrom', 'game', 'rima', 'game', 5], ['transferFrom', 'game', 'rima', 'game', 495]]], want: { balance: { rima: 0, game: 500 }, refused: [] } }],
            after: ['Look at the last check again. The code did exactly what Rima signed. That is why the wallet page must show the amount clearly, and why you approve only what one purchase needs.', 'শেষ test-টি আবার দেখুন। Rima যা sign করেছেন, code ঠিক তা-ই করেছে। তাই wallet-এর পেজে পরিমাণটি পরিষ্কার দেখানো দরকার। আর একবার কিনতে যতটুকু লাগে, শুধু ততটুকুই approve করা উচিত।'] },
        { id: 'gas-budget', type: 'studio', minutes: 12, title: ['Put 200 certificates on a chain, cheaply', 'কম খরচে ২০০টি certificate chain-এ রাখুন'],
            goal: ['A made-up training centre wants anyone to be able to check its 200 certificates. Choose what goes on the chain so that no private detail is public and the fee is tiny.', 'একটি কাল্পনিক training centre চায়, তাদের ২০০টি certificate যেন যে কেউ যাচাই করতে পারেন। Chain-এ কী রাখবেন, বেছে নিন। কারও ব্যক্তিগত কিছু যেন সবাই দেখতে না পান, আর খরচ যেন খুব কম হয়।'],
            learn: ['Every transaction costs 21,000 gas before it does anything. Writing one new 32-byte storage slot costs about 22,100 more. Fee = gas × (base fee + tip). One gwei is a billionth of an ether.', 'প্রতিটি transaction শুরু করতেই ২১,০০০ gas লাগে। ৩২ byte-এর নতুন একটি storage slot লিখতে লাগে আরও প্রায় ২২,১০০। খরচ = gas × (base fee + tip)। এক gwei মানে এক ether-এর একশ কোটি ভাগের এক ভাগ।'],
            controls: [
                { id: 'what', label: ['What to store', 'কী রাখবেন'], type: 'select', value: 'text', options: [{ id: 'text', text: ['Name, course and grade as text', 'নাম, কোর্স আর grade, সরাসরি লিখে'] }, { id: 'hash', text: ['One hash for each certificate', 'প্রতিটি certificate-এর একটি hash'] }, { id: 'root', text: ['One Merkle root for the whole list', 'পুরো তালিকার জন্য একটি Merkle root'] }] },
                { id: 'batch', label: ['Certificates in one transaction', 'এক transaction-এ কয়টি certificate'], type: 'range', min: 1, max: 50, step: 1, value: 1 },
                { id: 'base', label: ['Base fee when you send', 'পাঠানোর সময় base fee কত'], type: 'range', min: 5, max: 120, step: 1, unit: 'gwei', value: 80 }],
            view(v, pick) {
                const tx = v.what === 'root' ? 1 : Math.ceil(200 / v.batch), slots = { text: 1000, hash: 200, root: 1 }[v.what], start = tx * 21000, data = slots * 512, write = slots * 22100, gas = start + data + write, eth = gas * (v.base + 1) / 1e9;
                const n = (x, d = 0) => pick([x.toLocaleString('en-US', { maximumFractionDigits: d }), x.toLocaleString('bn-BD', { maximumFractionDigits: d })]), ok = 'var(--accent)', bad = '#c2572b', full = 26812000, W = 478, w = x => x / full * W;
                const cells = Array.from({ length: 200 }, (_, i) => { const x = 6 + (i % 40) * 11.95, y = 30 + Math.floor(i / 40) * 13; return `<rect x="${x.toFixed(1)}" y="${y}" width="9.5" height="10.5" rx="2" fill="${v.what === 'text' ? bad : ok}" opacity="${v.what === 'root' ? 0.35 : 0.9}"/>`; }).join('');
                const legend = [[start, 'var(--ink-soft)', ['start of transactions', 'transaction শুরু']], [data, '#c98a2b', ['sending data', 'data পাঠানো']], [write, ok, ['storing', 'জমা রাখা']]];
                let x = 6; const bars = legend.map(([g, c]) => { const r = `<rect x="${x.toFixed(1)}" y="190" width="${Math.max(0, w(g)).toFixed(1)}" height="26" fill="${c}"/>`; x += w(g); return r; }).join('');
                return `<svg viewBox="0 0 490 330" width="100%" role="img" aria-label="${pick(['What is stored and what it costs', 'কী জমা হচ্ছে আর কত খরচ'])}" font-family="inherit" font-size="14" fill="var(--ink)">
<text x="6" y="18">${v.what === 'root' ? pick(['200 certificates, joined into one hash', '২০০ certificate মিলে একটি hash']) : pick(['200 certificates on the chain', 'chain-এ ২০০ certificate'])}</text>${cells}${v.what === 'root' ? `<path d="M6 100 L245 122 L484 100" fill="none" stroke="var(--ink-soft)" stroke-width="2"/><rect x="190" y="112" width="110" height="24" rx="6" fill="${ok}"/><text x="245" y="129" text-anchor="middle" fill="var(--card)" font-weight="700">root</text>` : ''}
<text x="6" y="${v.what === 'root' ? 160 : 122}" font-size="15" font-weight="700">${v.what === 'text' ? '✗ ' + pick(['Names and grades are public for ever', 'নাম আর grade সারা জীবন সবাই দেখতে পাবেন']) : '✓ ' + pick(['No name or grade can be read', 'নাম বা grade পড়া যায় না'])}</text>
<text x="6" y="182" font-size="15" font-weight="700">Gas: ${n(gas)}   (${n(tx)} ${pick([tx === 1 ? 'transaction' : 'transactions', 'transaction'])})</text><rect x="6" y="190" width="${W}" height="26" fill="var(--line)" opacity="0.6"/>${bars}
${legend.map(([g, c, l], i) => `<rect x="6" y="${226 + i * 19}" width="12" height="12" fill="${c}"/><text x="24" y="${237 + i * 19}" font-size="13">${pick(l)}: ${n(g)}</text>`).join('')}
<text x="6" y="308" font-size="18" font-weight="700">${eth <= 0.001 ? '✓' : '✗'} ${pick(['Fee', 'খরচ'])}: ${n(eth, 5)} ether</text></svg>
<p style="font-size:13px;color:var(--ink-soft)">${pick(['Simplified: real contracts add some gas for checks and events, and text length varies (here 5 slots each). The base fee is a practice number; the tip is fixed at 1 gwei.', 'এটি সহজ হিসাব। আসল contract-এ যাচাই আর event-এর জন্য আরও কিছু gas লাগে, আর লেখা কত বড় তার ওপরও নির্ভর করে (এখানে প্রতিটিতে ৫ slot ধরা)। Base fee অনুশীলনের জন্য বানানো, আর tip ধরা হয়েছে ১ gwei।'])}</p>`;
            },
            tasks: [
                { text: ['Keep every name and grade off the chain', 'সব নাম আর grade chain-এর বাইরে রাখুন'], hint: ['A hash lets people check a file without showing what is inside.', 'Hash থাকলে ভেতরে কী লেখা তা না দেখিয়েও file যাচাই করা যায়।'], check: v => v.what !== 'text' },
                { text: ['Bring the total below 100,000 gas', 'মোট gas ১,০০,০০০-এর নিচে নামান'], hint: ['Try hashes in batches first and see which part stays large. How few storage slots could be enough?', 'আগে hash নিয়ে এক transaction-এ অনেকগুলো পাঠিয়ে দেখুন, কোন অংশটি তবু বড় থাকে। সবচেয়ে কম কয়টি storage slot হলে কাজ চলে?'], check: v => { const s = { text: 1000, hash: 200, root: 1 }[v.what]; return (v.what === 'root' ? 1 : Math.ceil(200 / v.batch)) * 21000 + s * 22612 < 100000; } },
                { text: ['Send it when the fee is 0.001 ether or less', 'এমন সময়ে পাঠান যখন খরচ ০.০০১ ether বা তার কম'], hint: ['The gas stays the same. Only the price of gas moves, so wait for a quiet hour.', 'Gas একই থাকে, বদলায় শুধু তার দাম। তাই ভিড় কম এমন সময়ের জন্য অপেক্ষা করুন।'], check: v => { const s = { text: 1000, hash: 200, root: 1 }[v.what]; return ((v.what === 'root' ? 1 : Math.ceil(200 / v.batch)) * 21000 + s * 22612) * (v.base + 1) / 1e9 <= 0.001; } }],
            solution: { what: 'root', batch: 50, base: 15 },
            after: ['From 26.8 million gas to about 44 thousand. The price: each student must keep a small proof file, and the centre must keep the list. Also ask the honest question: would a signed file on the centre’s website be enough?', '২ কোটি ৬৮ লাখ gas থেকে নেমে এল প্রায় ৪৪ হাজারে। এর জন্য প্রত্যেক শিক্ষার্থীকে ছোট একটি প্রমাণের file রাখতে হবে, আর centre-কে রাখতে হবে তালিকাটি। সৎভাবে আরেকটি প্রশ্নও করুন: centre-এর ওয়েবসাইটে sign করা একটি file রাখলেই কি হতো না?'] },
        { id: 'reentry', type: 'code', minutes: 20, title: ['Stop the vault from paying twice', 'ভল্ট যেন দুবার টাকা না দেয়'],
            goal: ['A made-up vault holds points for many people. A thief deposits 10 and leaves with everyone’s. The thief’s trick is already written below. Repair withdraw, and only withdraw.', 'একটি কাল্পনিক ভল্টে অনেকের point জমা আছে। এক চোর ১০ জমা রেখে সবারটা নিয়ে চলে যায়। তার কৌশলটি নিচে লেখাই আছে। শুধু withdraw ঠিক করুন, আর কিছু নয়।'],
            learn: ['Paying someone runs their code. That code can call withdraw again before your next line runs. So write down the change first, and pay last. If the payment fails, undo everything by throwing.', 'কাউকে টাকা পাঠালে তার code চলে। আপনার পরের লাইন চলার আগেই সেই code আবার withdraw call করতে পারে। তাই আগে হিসাব লিখুন, আর টাকা পাঠান সবার শেষে। টাকা না গেলে error দিন, যাতে সব আগের মতো হয়ে যায়।'],
            fn: 'story',
            starter: `// vault.balance: what each person may take.  vault.cash: points really inside.
// pay(who, amount) hands points over and returns true, or false when the receiver cannot accept.
function withdraw(vault, who, pay) {
  const amount = vault.balance[who] || 0;
  if (amount === 0 || vault.cash < amount) return;
  const ok = pay(who, amount);           // the receiver's code runs here!
  vault.balance[who] = 0;                // too late?
}

// ---- Do not change below. "person" is honest, "thief" calls withdraw again while being paid,
// ---- and "closed" is a wallet that cannot receive.
function story(balance, who) {
  let vault = { balance, cash: Object.values(balance).reduce((a, b) => a + b, 0) };
  const got = {}, before = JSON.stringify(vault), gotBefore = JSON.stringify(got);
  const pay = (to, amount) => {
    if (to === "closed") return false;
    vault.cash -= amount;
    got[to] = (got[to] || 0) + amount;
    if (to === "thief") withdraw(vault, to, pay);
    return true;
  };
  let undone = false;
  try { withdraw(vault, who, pay); }
  catch { vault = JSON.parse(before); Object.assign(got, JSON.parse(gotBefore)); undone = true; }
  return { got: got[who] || 0, stillOwed: vault.balance[who], cash: vault.cash, undone };
}`,
            solution: `function withdraw(vault, who, pay) {
  const amount = vault.balance[who] || 0;
  if (amount === 0 || vault.cash < amount) return;
  vault.balance[who] = 0;
  const ok = pay(who, amount);
  if (!ok) throw new Error("payment failed");
}
function story(balance, who) {
  let vault = { balance, cash: Object.values(balance).reduce((a, b) => a + b, 0) };
  const got = {}, before = JSON.stringify(vault), gotBefore = JSON.stringify(got);
  const pay = (to, amount) => {
    if (to === "closed") return false;
    vault.cash -= amount;
    got[to] = (got[to] || 0) + amount;
    if (to === "thief") withdraw(vault, to, pay);
    return true;
  };
  let undone = false;
  try { withdraw(vault, who, pay); }
  catch { vault = JSON.parse(before); Object.assign(got, JSON.parse(gotBefore)); undone = true; }
  return { got: got[who] || 0, stillOwed: vault.balance[who], cash: vault.cash, undone };
}`,
            tests: [
                { label: ['An honest person takes out 30', 'সৎ একজন মানুষ ৩০ তুলছেন'], args: [{ person: 30, thief: 10, others: 60 }, 'person'], want: { got: 30, stillOwed: 0, cash: 70, undone: false } },
                { label: ['The thief gets 10, not 100', 'চোর পায় ১০, ১০০ নয়'], args: [{ person: 30, thief: 10, others: 60 }, 'thief'], want: { got: 10, stillOwed: 0, cash: 90, undone: false } },
                { label: ['A larger vault is safe too', 'ভল্ট বড় হলেও নিরাপদ'], args: [{ thief: 25, others: 975 }, 'thief'], want: { got: 25, stillOwed: 0, cash: 975, undone: false } },
                { label: ['If the payment fails, the person must not lose the points', 'টাকা না গেলেও মানুষটির point যেন না হারায়'], args: [{ closed: 40, others: 60 }, 'closed'], want: { got: 0, stillOwed: 40, cash: 100, undone: true } },
                { label: ['Nothing to take, nothing happens', 'তোলার মতো কিছু না থাকলে কিছুই হয় না'], args: [{ person: 0, others: 60 }, 'person'], want: { got: 0, stillOwed: 0, cash: 60, undone: false } }],
            after: ['The fix moved one line. This order is called checks, effects, interactions. In Solidity, add OpenZeppelin’s ReentrancyGuard as a second lock, and write a test in which an attacking contract tries exactly this.', 'সমাধানে শুধু একটি লাইন জায়গা বদলেছে, আর টাকা না গেলে সব ফিরিয়ে নেওয়া হয়েছে। এই ক্রমকে বলে checks, effects, interactions। Solidity-তে দ্বিতীয় তালা হিসেবে OpenZeppelin-এর ReentrancyGuard দিন। আর এমন একটি test লিখুন, যেখানে আক্রমণকারী contract ঠিক এই চেষ্টাই করে।'] },
        { id: 'merkle-proof', type: 'code', minutes: 40, title: ['Prove one certificate with a Merkle root', 'Merkle root দিয়ে একটি certificate যাচাই করুন'],
 goal: ['A made-up course puts one short root on the chain for all its certificates. Build the root, then check a proof. The practice hash H is given and is far too weak for real use.', 'একটি কাল্পনিক কোর্স তার সব certificate-এর জন্য chain-এ একটি মাত্র ছোট root রাখে। আগে root বানান, তারপর proof যাচাই করুন। অনুশীলনের hash H দেওয়া আছে। আসল কাজের জন্য এটি একদমই যথেষ্ট শক্ত নয়।'],
 learn: ['Hash every leaf. Then join neighbours in sorted order (small first) and hash again until one value is left. A value with no neighbour moves up unchanged. A proof is the list of neighbours on the way up.', 'প্রতিটি leaf-এর hash বের করুন। তারপর পাশাপাশি দুটি নিয়ে ছোটটি আগে রেখে জুড়ুন, আবার hash করুন, যতক্ষণ না একটি বাকি থাকে। কোনোটির জোড়া না থাকলে সেটি যেমন আছে তেমনই ওপরে যায়। ওপরে ওঠার পথে পাশে যে মানগুলো পড়ে, সেগুলোই proof।'],
 after: ['A list of a million needs a proof of only about 20 hashes. The chain stores one root, and private names stay off the chain.', 'তালিকায় দশ লাখ জিনিস থাকলেও proof-এ লাগে মাত্র প্রায় ২০টি hash। Chain-এ থাকে একটি root, আর মানুষের নাম থাকে chain-এর বাইরে।'],
 fn: 'merkle', starter: `function H(text) { // practice hash only
  let h = 2166136261;
  for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  return h.toString(16).padStart(8, '0');
}
const join = (a, b) => H(a < b ? a + b : b + a);

// leaves: texts. claim: a text. proof: list of hashes, or null.
// Return { root, valid }. valid is null when proof is null,
// otherwise: does the claim with this proof lead to the root?
function merkle(leaves, claim, proof) {
  return { root: H(leaves[0]), valid: null };
}`,
 solution: `function H(text) {
  let h = 2166136261;
  for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  return h.toString(16).padStart(8, '0');
}
const join = (a, b) => H(a < b ? a + b : b + a);
function merkle(leaves, claim, proof) {
  let level = leaves.map(H);
  while (level.length > 1) {
    const next = [];
    for (let i = 0; i < level.length; i += 2) next.push(i + 1 < level.length ? join(level[i], level[i + 1]) : level[i]);
    level = next;
  }
  const root = level[0];
  return { root, valid: proof === null ? null : proof.reduce(join, H(claim)) === root };
}`,
 tests: [
 { args: [['Rima: Networks','Tuhin: Networks'], 'Rima: Networks', null], want: { root: '930245b9', valid: null }, label: ['Two certificates make one root', 'দুটি certificate থেকে একটি root'] },
 { args: [['Rima: Networks','Tuhin: Networks','Mitu: Networks'], 'Rima: Networks', null], want: { root: 'c7edb934', valid: null }, label: ['Three: the lonely one moves up unchanged', 'তিনটি: যেটির জোড়া নেই, সেটি না বদলে ওপরে যায়'] },
 { args: [['Rima: Networks','Tuhin: Networks','Mitu: Networks','Sajib: Networks','Nadia: Networks'], 'Mitu: Networks', ['cecdef13','930245b9','897aeadf']], want: { root: '7f2d296d', valid: true }, label: ['A correct proof is accepted', 'ঠিক proof হলে মেনে নেয়'] },
 { args: [['Rima: Networks','Tuhin: Networks','Mitu: Networks','Sajib: Networks','Nadia: Networks'], 'Fake: Networks', ['cecdef13','930245b9','897aeadf']], want: { root: '7f2d296d', valid: false }, label: ['A false name with a real proof is refused', 'Proof আসল কিন্তু নাম ভুয়া, তাই মেনে নেয় না'] },
 { args: [['Rima: Networks','Tuhin: Networks','Mitu: Networks','Sajib: Networks','Nadia: Networks'], 'Nadia: Networks', ['ceaecccd']], want: { root: '7f2d296d', valid: true }, label: ['The last leaf needs a shorter proof', 'শেষ leaf-এর proof ছোট হয়'] }] },
        { id: 'invariant-hunt', type: 'code', minutes: 45, title: ['Find the step that broke the vault', 'কোন ধাপে vault-এর নিয়ম ভাঙল, খুঁজুন'],
 goal: ['A made-up savings vault gives shares for coins. Someone lost money. Replay its history and find the first step where a promise was broken.', 'টাকা জমানোর একটি কাল্পনিক vault coin নিয়ে share দেয়। কেউ একজন টাকা হারিয়েছেন। শুরু থেকে সব ধাপ আবার চালান, আর দেখুন কোন ধাপে নিয়ম প্রথম ভাঙে।'],
 learn: ['Two invariants must hold after every step. One: the sum of all shares equals total. Two: a deposit of coins above 0 must give more than 0 shares. The contract uses shares = floor(coins × total ÷ held), or shares = coins when total is 0.', 'প্রতিটি ধাপের পর দুটি invariant ঠিক থাকতে হবে। এক: সব share যোগ করলে total-এর সমান হবে। দুই: কেউ ০-এর বেশি coin জমা দিলে ০-এর বেশি share পাবেন। Contract হিসাব করে এভাবে: shares = floor(coins × total ÷ held)। total ০ হলে shares = coins।'],
 after: ['The second break is a real attack: a first user with one share gives the vault coins, so the next deposit rounds down to zero. Fuzz tools find such steps if you write the invariant.', 'দ্বিতীয় সমস্যাটি সত্যিকারের একটি আক্রমণ। প্রথম ব্যবহারকারীর কাছে মাত্র একটি share, আর তিনি vault-এ অনেক coin দান করে দেন। তাই পরে কেউ জমা দিলে হিসাব করে তাঁর share দাঁড়ায় শূন্য। Invariant লিখে রাখলে fuzz tool এমন ধাপ নিজেই খুঁজে পায়।'],
 fn: 'hunt', starter: `// steps: { do: 'deposit', who, coins }          coins enter, shares are given by the formula
//        { do: 'donate', coins }                coins enter, no shares
//        { do: 'withdraw', who, shares }        gives floor(shares * held / total) coins back
//        { do: 'move', from, to, shares }       a buggy function: it adds to "to" and subtracts from
//                                               "from", but when from === to it only adds
// Return { step: index of the first broken step, rule: 'sum' | 'zero' } or { step: -1, rule: null }
function hunt(steps) {
  return { step: -1, rule: null };
}`,
 solution: `function hunt(steps) {
  const shares = {};
  let total = 0, held = 0;
  for (const [i, s] of steps.entries()) {
    if (s.do === 'deposit') {
      const got = total === 0 ? s.coins : Math.floor(s.coins * total / held);
      shares[s.who] = (shares[s.who] || 0) + got;
      total += got; held += s.coins;
      if (s.coins > 0 && got === 0) return { step: i, rule: 'zero' };
    }
    if (s.do === 'donate') held += s.coins;
    if (s.do === 'withdraw') {
      held -= Math.floor(s.shares * held / total);
      shares[s.who] -= s.shares; total -= s.shares;
    }
    if (s.do === 'move') {
      shares[s.to] = (shares[s.to] || 0) + s.shares;
      if (s.from !== s.to) shares[s.from] -= s.shares;
    }
    if (Object.values(shares).reduce((a, b) => a + b, 0) !== total) return { step: i, rule: 'sum' };
  }
  return { step: -1, rule: null };
}`,
 tests: [
 { args: [[{ do: 'deposit', who: 'asha', coins: 100 }, { do: 'deposit', who: 'babu', coins: 50 }, { do: 'withdraw', who: 'asha', shares: 40 }]], want: { step: -1, rule: null }, label: ['Normal use breaks nothing', 'সাধারণভাবে ব্যবহার করলে কিছু ভাঙে না'] },
 { args: [[{ do: 'deposit', who: 'asha', coins: 100 }, { do: 'move', from: 'asha', to: 'babu', shares: 30 }, { do: 'move', from: 'babu', to: 'babu', shares: 30 }]], want: { step: 2, rule: 'sum' }, label: ['Moving shares to yourself creates shares', 'নিজেকেই share পাঠালে নতুন share তৈরি হয়ে যায়'] },
 { args: [[{ do: 'deposit', who: 'thief', coins: 1 }, { do: 'donate', coins: 1000 }, { do: 'deposit', who: 'asha', coins: 900 }]], want: { step: 2, rule: 'zero' }, label: ['A gift makes the next deposit worth nothing', 'কেউ দান করলে পরের জমার জন্য কোনো share পাওয়া যায় না'] },
 { args: [[{ do: 'deposit', who: 'thief', coins: 1 }, { do: 'donate', coins: 1000 }, { do: 'deposit', who: 'asha', coins: 2002 }, { do: 'withdraw', who: 'asha', shares: 2 }]], want: { step: -1, rule: null }, label: ['A bigger deposit still gets shares', 'বেশি জমা দিলে share পাওয়া যায়'] },
 { args: [[{ do: 'deposit', who: 'a', coins: 10 }, { do: 'withdraw', who: 'a', shares: 10 }, { do: 'deposit', who: 'b', coins: 5 }, { do: 'donate', coins: 45 }, { do: 'deposit', who: 'c', coins: 9 }]], want: { step: 4, rule: 'zero' }, label: ['An emptied vault can be attacked again', 'Vault খালি হয়ে গেলে আবার আক্রমণ করা যায়'] }] },
        { id: 'reorg-index', type: 'code', minutes: 50, title: ['Balances that survive a chain reorganisation', 'Chain বদলে গেলেও balance ঠিক রাখুন'],
 goal: ['Your made-up app keeps balances from Transfer events. Sometimes the network replaces its newest blocks. Keep the balances right.', 'আপনার কাল্পনিক অ্যাপ Transfer event থেকে balance হিসাব করে। মাঝে মাঝে network সবচেয়ে নতুন block-গুলো বদলে দেয়। তখনও যেন balance ঠিক থাকে।'],
 learn: ['Each block names its parent. If a new block’s parent is not your newest block, go back until you find the parent and undo everything after it. A block whose parent you never saw must be reported, not guessed.', 'প্রতিটি block বলে দেয় তার parent কে। নতুন block-এর parent যদি আপনার শেষ block না হয়, তাহলে parent পাওয়া পর্যন্ত পেছনে যান, আর তার পরের সব বাদ দিন। যে parent কখনো দেখেননি, তা আন্দাজ না করে জানিয়ে দিন।'],
 after: ['Real apps wait for a number of confirmations before they ship goods, because the newest blocks can still change.', 'আসল অ্যাপ পণ্য পাঠানোর আগে কয়েকটি confirmation-এর জন্য অপেক্ষা করে, কারণ সবচেয়ে নতুন block তখনও বদলে যেতে পারে।'],
 fn: 'indexChain', starter: `// blocks arrive in this order: { id, parent, transfers: [[from, to, amount], ...] }
// The first block is the start. 'mint' as "from" creates coins and has no balance of its own.
// Return { head: id of the newest block, balances: { name: amount }, undone: [ids removed, newest first],
//          unknown: [ids of blocks whose parent was never on your chain] }
// Leave out names whose balance is 0.
function indexChain(blocks) {
  return { head: null, balances: {}, undone: [], unknown: [] };
}`,
 solution: `function indexChain(blocks) {
  const chain = [], undone = [], unknown = [], balances = {};
  for (const b of blocks) {
    if (chain.length) {
      const at = chain.findIndex(x => x.id === b.parent);
      if (at < 0) { unknown.push(b.id); continue; }
      while (chain.length > at + 1) undone.push(chain.pop().id);
    }
    chain.push(b);
  }
  for (const [from, to, n] of chain.flatMap(b => b.transfers)) {
    if (from !== 'mint') balances[from] = (balances[from] || 0) - n;
    balances[to] = (balances[to] || 0) + n;
  }
  for (const k of Object.keys(balances)) if (!balances[k]) delete balances[k];
  return { head: chain.length ? chain[chain.length - 1].id : null, balances, undone, unknown };
}`,
 tests: [
 { args: [[{ id: 'a', parent: null, transfers: [['mint', 'rima', 100]] }, { id: 'b', parent: 'a', transfers: [['rima', 'tuhin', 30]] }]], want: { head: 'b', balances: { rima: 70, tuhin: 30 }, undone: [], unknown: [] }, label: ['A simple chain', 'সাধারণ একটি chain'] },
 { args: [[{ id: 'a', parent: null, transfers: [['mint', 'rima', 100]] }, { id: 'b', parent: 'a', transfers: [['rima', 'tuhin', 30]] }, { id: 'c', parent: 'a', transfers: [['rima', 'shop', 10]] }]], want: { head: 'c', balances: { rima: 90, shop: 10 }, undone: ['b'], unknown: [] }, label: ['Block b is replaced, so Tuhin was never paid', 'b বদলে গেছে, তাই তুহিন টাকা পাননি'] },
 { args: [[{ id: 'a', parent: null, transfers: [['mint', 'rima', 50]] }, { id: 'b', parent: 'a', transfers: [] }, { id: 'c', parent: 'b', transfers: [['rima', 'x', 50]] }, { id: 'd', parent: 'a', transfers: [['rima', 'y', 50]] }]], want: { head: 'd', balances: { y: 50 }, undone: ['c', 'b'], unknown: [] }, label: ['Two blocks fall away, and a zero balance is left out', 'দুটি block বাদ যায়, আর শূন্য balance দেখানো হয় না'] },
 { args: [[{ id: 'a', parent: null, transfers: [['mint', 'rima', 5]] }, { id: 'z', parent: 'q', transfers: [['rima', 'x', 5]] }]], want: { head: 'a', balances: { rima: 5 }, undone: [], unknown: ['z'] }, label: ['A block from nowhere is reported', 'অচেনা block থেকে শুরু হলে জানিয়ে দেয়'] }] }
    ]
});
