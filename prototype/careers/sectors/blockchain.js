// Sector: blockchain and smart contracts. No lab touches a real wallet, coin or network. The hash in the first lab is a toy.
SkillSectors.add({
    id: 'blockchain', checkedOn: '2026-12-23',
    intro: ['Learn to write programs that nobody can quietly change, and that hold value from the first minute. That means careful code, hard testing and honest limits.', 'এমন প্রোগ্রাম লিখতে শিখুন যা কেউ চুপচাপ বদলাতে পারে না, আর যার হাতে প্রথম মিনিট থেকেই মূল্যবান জিনিস থাকে। তাই দরকার সতর্ক code, কঠিন পরীক্ষা ও সৎভাবে সীমা মানা।'],
    jobs: ['Junior smart contract developer, blockchain backend or frontend developer, smart contract tester, later security auditor. The field is small and often remote, and many adverts ask for earlier software experience.', 'জুনিয়র smart contract developer, blockchain backend বা frontend developer, smart contract tester, পরে security auditor। ক্ষেত্রটি ছোট, কাজ অনেক সময় দূর থেকে, আর অনেক বিজ্ঞাপনে আগে software-এর অভিজ্ঞতা চাওয়া হয়।'],
    start: ['One programming language you know well, preferably JavaScript, and basic Git. If you are new to coding, begin with the software engineer path.', 'ভালোভাবে জানা একটি programming ভাষা, সম্ভব হলে JavaScript, আর Git-এর ভিত্তি। Coding নতুন হলে আগে software engineer পথ দিয়ে শুরু করুন।'],
    rules: [
        ['Learn on test networks and your own computer only. Test coins are free and have no value. You never need to buy a coin for this course.', 'শুধু test network ও নিজের কম্পিউটারে শিখুন। Test coin বিনা খরচে মেলে, এর কোনো দাম নেই। এই কোর্সের জন্য কখনো coin কিনতে হবে না।'],
        ['Never show anyone your seed phrase or private key: no teacher, no support staff, no website, no AI. Use a new, empty wallet for learning.', 'Seed phrase বা private key কাউকে দেখাবেন না: শিক্ষক, support কর্মী, ওয়েবসাইট, AI, কাউকেই নয়। শেখার জন্য নতুন, খালি একটি wallet নিন।'],
        ['Law: in January 2026 Bangladesh Bank’s spokesperson told Dhaka Tribune that it does not view cryptocurrency positively, and the report says authorities treat its use as illegal under financial laws. Rules can change. Do not buy, sell or take pay in coins before checking the current law. The report is linked in module 2. This is not legal advice.', 'আইন: ২০২৬-এর জানুয়ারিতে বাংলাদেশ ব্যাংকের মুখপাত্র Dhaka Tribune-কে বলেন, ব্যাংক এখন cryptocurrency-কে ইতিবাচকভাবে দেখছে না। প্রতিবেদন অনুযায়ী, কর্তৃপক্ষ আর্থিক আইনে এর ব্যবহারকে অবৈধ হিসেবে দেখে। নিয়ম বদলাতে পারে। বর্তমান আইন না জেনে coin কিনবেন না, বেচবেন না, পারিশ্রমিক হিসেবেও নেবেন না। প্রতিবেদনের link মডিউল ২-এ। এটি আইনি পরামর্শ নয়।'],
        ['Writing contracts is a software job. Trading coins is gambling with your savings, and this course does not teach it.', 'Contract লেখা software-এর কাজ। Coin কেনাবেচা মানে সঞ্চয় নিয়ে বড় ঝুঁকি, আর এই কোর্সে তা শেখানো হয় না।']
    ],
    university: { buet: ['CSE447 Introduction to Blockchain', 'CSE405 Cyber Security', 'CSE423 Fault Tolerant Systems'], du: ['CSE 4239 Applied Cryptography', 'CSE 4201 Parallel and Distributed Systems', 'CSE 4219 Software Security'] },
    resources: {
        demo: { name: 'Blockchain demo', by: 'Anders Brownworth', kind: 'lab', access: 'free', url: 'https://andersbrownworth.com/blockchain/hash' },
        book: { name: 'Bitcoin and Cryptocurrency Technologies', by: 'Princeton University', kind: 'book', access: 'free', url: 'https://bitcoinbook.cs.princeton.edu', note: ['A free draft of the textbook and links to the lectures. Old but strong on ideas', 'পাঠ্যবইয়ের বিনা খরচের খসড়া ও lecture-এর link। পুরোনো, তবে মূল ধারণায় খুব ভালো'] },
        cs251: { name: 'CS 251: Blockchain Technologies', by: 'Stanford University', kind: 'course', access: 'free', url: 'https://cs251.stanford.edu/syllabus.html', note: ['Slides and readings are open; some student areas are not', 'Slide ও পড়ার তালিকা খোলা; শিক্ষার্থীদের কিছু অংশ বন্ধ'] },
        intro: { name: 'Introduction to Ethereum', by: 'ethereum.org', kind: 'docs', access: 'free', url: 'https://ethereum.org/developers/docs/intro-to-ethereum/' },
        scams: { name: 'How to spot crypto scams', by: 'ethereum.org', kind: 'docs', access: 'free', url: 'https://ethereum.org/security/scams/' },
        law: { name: 'Report on crypto and the law in Bangladesh, 30 January 2026', by: 'Dhaka Tribune', kind: 'docs', access: 'free', url: 'https://www.dhakatribune.com/bangladesh/dhaka/402188/young-bangladeshis-turn-to-cryptocurrency-despite' },
        zombies: { name: 'Lesson 1: making the zombie factory', by: 'CryptoZombies', kind: 'lab', access: 'free', url: 'https://cryptozombies.io/en/lesson/1', note: ['Fun and quick, but some syntax is older than today’s Solidity', 'মজার ও দ্রুত, তবে কিছু syntax এখনকার Solidity-র চেয়ে পুরোনো'] },
        updraft: { name: 'Solidity smart contract development', by: 'Cyfrin Updraft', kind: 'course', access: 'account', url: 'https://updraft.cyfrin.io/courses/solidity' },
        foundryc: { name: 'Foundry fundamentals', by: 'Cyfrin Updraft', kind: 'course', access: 'account', url: 'https://updraft.cyfrin.io/courses/foundry' },
        remix: { name: 'Remix: create and deploy a contract', by: 'Remix project', kind: 'tool', access: 'free', url: 'https://remix-ide.readthedocs.io/en/latest/create_deploy.html', note: ['Runs in the browser with a pretend chain called Remix VM', 'Browser-এই চলে, Remix VM নামের কাল্পনিক chain-সহ'] },
        oz: { name: 'OpenZeppelin Contracts', by: 'OpenZeppelin', kind: 'docs', access: 'free', url: 'https://docs.openzeppelin.com/contracts' },
        gas: { name: 'Gas and fees: technical overview', by: 'ethereum.org', kind: 'docs', access: 'free', url: 'https://ethereum.org/developers/docs/gas/' },
        speedrun: { name: 'Challenge: crowdfunding', by: 'Speedrun Ethereum', kind: 'lab', access: 'free', url: 'https://speedrunethereum.com/challenge/crowdfunding', note: ['Runs on your computer; submitting your work needs a wallet used only for learning', 'নিজের কম্পিউটারে চলে; কাজ জমা দিতে শুধু শেখার জন্য রাখা একটি wallet লাগে'] },
        solsec: { name: 'Security considerations', by: 'Solidity documentation', kind: 'docs', access: 'free', url: 'https://docs.soliditylang.org/en/latest/security-considerations.html' },
        ethernaut: { name: 'The Ethernaut', by: 'OpenZeppelin', kind: 'lab', access: 'free', url: 'https://ethernaut.openzeppelin.com/', note: ['A hacking game on a test network. It needs a learning wallet and free test coins', 'Test network-এ hacking-এর খেলা। শেখার wallet ও বিনা খরচের test coin লাগে'] },
        dvd: { name: 'Damn Vulnerable DeFi', by: 'The Red Guild', kind: 'lab', access: 'free', url: 'https://www.damnvulnerabledefi.xyz', note: ['Hard. Come here after most Ethernaut levels', 'কঠিন। Ethernaut-এর বেশির ভাগ level শেষে আসুন'] },
        owasp: { name: 'Smart Contract Top 10', by: 'OWASP', kind: 'docs', access: 'free', url: 'https://owasp.org/projects/smart-contract-top-10' },
        forge: { name: 'Fuzz testing with Forge', by: 'Foundry', kind: 'docs', access: 'free', url: 'https://book.getfoundry.sh/forge/fuzz-testing' },
        testing: { name: 'Testing smart contracts', by: 'ethereum.org', kind: 'docs', access: 'free', url: 'https://ethereum.org/developers/docs/smart-contracts/testing/' },
        cert: { name: 'Solidity Developer Certification (SSCD+)', by: 'Cyfrin', kind: 'cert', access: 'paid', url: 'https://updraft.cyfrin.io/certifications/solidity-certification', note: ['The courses are the main thing; employers look at your code first', 'কোর্সগুলোই আসল; নিয়োগদাতা আগে আপনার code দেখেন'] }
    },
    modules: [
        { id: 'blocks', level: 1, title: ['Hashes, blocks and agreement', 'Hash, block ও একমত হওয়া'],
            why: ['A blockchain is a shared record book. You must see how it catches a changed page before you trust it with anything.', 'Blockchain হলো সবার ভাগ করা একটি হিসাবের খাতা। কোনো পাতা বদলালে কীভাবে ধরা পড়ে, বিশ্বাস করার আগে তা দেখা দরকার।'],
            plan: [
                { days: 3, text: ['Play with the visual demo, then do the lab. Write a tiny chain in your own language with blocks, a hash link and a simple proof of work.', 'ছবির demo দেখুন, তারপর ল্যাব করুন। নিজের ভাষায় block, hash link ও সহজ proof of work দিয়ে ছোট chain লিখুন।'] },
                { days: 3, text: ['Read about proof of work and proof of stake. Draw what happens when two blocks arrive at once, and what an attacker needs.', 'Proof of work ও proof of stake পড়ুন। একসঙ্গে দুটি block এলে কী হয় আর আক্রমণকারীর কী লাগে, আঁকুন।'] },
                { days: 2, text: ['Take ten ideas from the news and decide for each: blockchain, ordinary database, or nothing. Write one reason each.', 'খবর থেকে দশটি আইডিয়া নিন, প্রতিটির জন্য ঠিক করুন: blockchain, সাধারণ database, নাকি কিছুই না। একটি করে কারণ লিখুন।'] }],
            build: ['Your own mini chain with a check that finds a changed block, plus a page that explains it to a friend.', 'নিজের ছোট chain, যা বদলানো block ধরে, সঙ্গে বন্ধুকে বোঝানোর এক পাতা।'],
            done: [
                ['Show why changing one old block breaks all later ones', 'একটি পুরোনো block বদলালে পরের সব কেন ভাঙে দেখাতে পারেন'],
                ['Explain finality without the word magic', 'সহজ ভাষায় finality বোঝাতে পারেন'],
                ['Say no to a blockchain when a database is enough', 'Database যথেষ্ট হলে blockchain-কে না বলতে পারেন']],
            concepts: [
                { name: ['Hash', 'Hash'], text: ['A short fingerprint of data. Change one letter and the whole fingerprint changes.', 'Data-র ছোট একটি আঙুলের ছাপ। একটি অক্ষর বদলালেও পুরো ছাপ বদলে যায়।'] },
                { name: ['Chain', 'Chain'], text: ['Each block stores the hash of the block before it. An old change breaks every later link.', 'প্রতিটি block আগের block-এর hash রাখে। পুরোনো কিছু বদলালে পরের সব জোড়া ভেঙে যায়।'] },
                { name: ['Consensus', 'Consensus'], text: ['Rules by which strangers agree on the next block. Ethereum uses proof of stake, Bitcoin uses proof of work.', 'যে নিয়মে অপরিচিতরা পরের block নিয়ে একমত হন। Ethereum-এ proof of stake, Bitcoin-এ proof of work।'] },
                { name: ['Do you need one?', 'আদৌ দরকার আছে?'], text: ['If one trusted office keeps the records, an ordinary database is cheaper, faster and easier to correct.', 'বিশ্বস্ত একটি অফিসই যদি হিসাব রাখে, তাহলে সাধারণ database সস্তা, দ্রুত ও ঠিক করা সহজ।'] }],
            labs: ['broken-chain'],
            practice: [{ key: 'demo', do: ['Change one letter in a block and follow the red blocks.', 'একটি block-এ এক অক্ষর বদলে লাল হওয়া block-গুলো দেখুন।'] }, { key: 'book', do: ['Read chapters 1 and 2.', 'অধ্যায় ১ ও ২ পড়ুন।'] }, { key: 'cs251', do: ['Follow the first lectures on hashes and consensus.', 'Hash ও consensus নিয়ে প্রথম lecture-গুলো দেখুন।'] }] },
        { id: 'keys-and-safety', level: 1, title: ['Keys, wallets, scams and the law', 'Key, wallet, প্রতারণা ও আইন'],
            why: ['There is no “forgot password” here. One wrong signature can empty a wallet for good.', 'এখানে “password ভুলে গেছি” বলে কিছু নেই। একটি ভুল signature-এ wallet চিরতরে খালি হতে পারে।'],
            plan: [
                { days: 2, text: ['Create a wallet for test networks only. Send test coins, read every field in the block explorer.', 'শুধু test network-এর জন্য wallet বানান। Test coin পাঠান, block explorer-এর প্রতিটি field পড়ুন।'] },
                { days: 3, text: ['Study ten known scams, do the lab, and read the legal notes for Bangladesh before you touch anything with real value.', 'দশটি পরিচিত প্রতারণা পড়ুন, ল্যাব করুন, আর আসল মূল্যের কিছু ছোঁয়ার আগে বাংলাদেশের আইনের নোট পড়ুন।'] }],
            build: ['A one-page safety guide for a beginner in your family, in Bangla.', 'পরিবারের একজন নতুন মানুষের জন্য বাংলায় এক পাতার নিরাপত্তা guide।'],
            done: [
                ['Explain the difference between signing and paying', 'Sign করা আর টাকা দেওয়ার পার্থক্য বলতে পারেন'],
                ['Spot an unlimited approval before you sign', 'Sign করার আগে সীমাহীন approval ধরতে পারেন'],
                ['Work only with test money, and say why', 'শুধু test money দিয়ে কাজ করেন, কারণও জানেন']],
            concepts: [
                { name: ['Public and private key', 'Public ও private key'], text: ['The private key signs and the address receives. Whoever knows the private key owns everything at that address.', 'Private key দিয়ে sign হয়, address-এ জমা হয়। Private key যাঁর হাতে, ওই address-এর সবকিছু তাঁর।'] },
                { name: ['Seed phrase', 'Seed phrase'], text: ['12 or 24 words that can rebuild every key in the wallet. Only a thief asks for them.', '১২ বা ২৪টি শব্দ, যা দিয়ে wallet-এর সব key আবার বানানো যায়। শুধু চোরই এগুলো চায়।'] },
                { name: ['Approval', 'Approval'], text: ['A signature that lets a contract take your tokens later. Read the amount and to whom.', 'একটি signature, যা contract-কে পরে আপনার token নিতে দেয়। কত ও কাকে, পড়ে দেখুন।'] },
                { name: ['Public for ever', 'চিরকাল প্রকাশ্য'], text: ['Everyone can read the chain. Never write names, phone numbers or results on it.', 'Chain সবাই পড়তে পারে। কখনো নাম, ফোন নম্বর বা ফলাফল এতে লিখবেন না।'] }],
            labs: ['sign-or-stop'],
            practice: [{ key: 'scams', do: ['Learn the common tricks and share them at home.', 'সাধারণ কৌশলগুলো শিখুন, বাসায়ও জানান।'] }, { key: 'law', do: ['Read the report, then look for newer news from Bangladesh Bank.', 'প্রতিবেদনটি পড়ুন, তারপর বাংলাদেশ ব্যাংকের নতুন খবর খুঁজুন।'] }, { key: 'intro', do: ['Read accounts and transactions in simple words.', 'Account ও transaction সহজ ভাষায় পড়ুন।'] }] },
        { id: 'solidity', level: 1, title: ['Solidity: your first contracts', 'Solidity: প্রথম contract'],
            why: ['Solidity looks like JavaScript, but here a small mistake is public and very hard to repair.', 'Solidity দেখতে JavaScript-এর মতো, কিন্তু এখানে ছোট ভুলও সবার সামনে, আর ঠিক করা খুব কঠিন।'],
            plan: [
                { days: 4, text: ['CryptoZombies or Remix lessons: types, mappings, structs, functions, events. Deploy ten tiny contracts in Remix.', 'CryptoZombies বা Remix-এর পাঠ: type, mapping, struct, function, event। Remix-এ দশটি ছোট contract deploy করুন।'] },
                { days: 3, text: ['Do the lab. Then write the same token in Solidity without a library and compare it with OpenZeppelin line by line.', 'ল্যাবটি করুন। তারপর library ছাড়া Solidity-তে একই token লিখে OpenZeppelin-এর সঙ্গে লাইন ধরে মেলান।'] },
                { days: 4, text: ['Write a voting contract, an escrow and a simple auction. For each, list who may call what and when.', 'Voting contract, escrow ও সহজ auction লিখুন। প্রতিটিতে কে কখন কী call করতে পারে লিখুন।'] }],
            build: ['A class fund contract: members, deposits, a vote to spend, and events for everything.', 'ক্লাস তহবিলের contract: সদস্য, জমা, খরচের ভোট, আর সবকিছুর event।'],
            done: [
                ['Write require checks before any change of state', 'State বদলের আগে require লিখতে পারেন'],
                ['Explain msg.sender in a call through another contract', 'অন্য contract হয়ে এলে msg.sender কী হয় বলতে পারেন'],
                ['Read an unknown 100-line contract and explain it', 'অচেনা ১০০ লাইনের contract পড়ে বোঝাতে পারেন']],
            concepts: [
                { name: ['State and functions', 'State ও function'], text: ['State variables live on the chain. A function that changes them costs gas; reading from outside is free.', 'State variable chain-এ থাকে। যে function তা বদলায় তাতে gas লাগে; বাইরে থেকে পড়া বিনা খরচে।'] },
                { name: ['require and revert', 'require ও revert'], text: ['If a check fails, everything the call did is undone, as if it never happened.', 'যাচাই ব্যর্থ হলে ওই call-এর সব কাজ ফিরে যায়, যেন কিছুই হয়নি।'] },
                { name: ['msg.sender', 'msg.sender'], text: ['The address that called the function. It is your login system.', 'যে address function-টি ডেকেছে। এটিই আপনার login ব্যবস্থা।'] },
                { name: ['Token standards', 'Token-এর standard'], text: ['ERC-20 describes equal coins, ERC-721 single items. Use tested library code instead of writing your own.', 'ERC-20 সমান মানের token, ERC-721 আলাদা আলাদা জিনিস। নিজে না লিখে পরীক্ষিত library ব্যবহার করুন।'] }],
            labs: ['token-rules'],
            practice: [{ key: 'zombies', do: ['Write your first contract in the browser.', 'Browser-এ প্রথম contract লিখুন।'] }, { key: 'remix', do: ['Deploy a small contract to the pretend Remix VM.', 'কাল্পনিক Remix VM-এ ছোট একটি contract deploy করুন।'] }, { key: 'updraft', do: ['Take the full modern course, project by project.', 'এখনকার পুরো কোর্সটি project ধরে ধরে করুন।'] }] },
        { id: 'gas-and-design', level: 2, title: ['Gas, storage and good design', 'Gas, storage ও ভালো design'],
            why: ['Every stored word is paid for by a user. Good designs keep almost everything off the chain.', 'জমা রাখা প্রতিটি শব্দের দাম দেন একজন ব্যবহারকারী। ভালো design প্রায় সবকিছু chain-এর বাইরে রাখে।'],
            plan: [
                { days: 3, text: ['Do the gas lab. Measure gas for storage, memory and events in your own contract and cut one function by a third.', 'Gas ল্যাবটি করুন। নিজের contract-এ storage, memory ও event-এর gas মাপুন, একটি function-এর gas এক-তৃতীয়াংশ কমান।'] },
                { days: 3, text: ['Do the Merkle lab. Then check the same proof in Solidity, with the hash the chain uses.', 'Merkle ল্যাবটি করুন। তারপর chain যে hash ব্যবহার করে তা দিয়ে Solidity-তে একই proof যাচাই করুন।'] },
                { days: 3, text: ['Read how layer 2 networks work. Deploy one contract on a layer 2 test network and compare the fees.', 'Layer 2 কীভাবে কাজ করে পড়ুন। একটি layer 2 test network-এ contract deploy করে খরচ তুলনা করুন।'] }],
            build: ['A certificate registry that stores one root for a whole class and checks a single certificate.', 'এমন certificate registry, যা পুরো ক্লাসের জন্য একটি root রাখে আর একটি certificate যাচাই করে।'],
            done: [
                ['Guess which of two functions costs more, then measure', 'দুটি function-এর কোনটির খরচ বেশি আন্দাজ করে মেপে দেখেন'],
                ['Prove membership without publishing the list', 'তালিকা প্রকাশ না করেই সদস্যপদ প্রমাণ করতে পারেন'],
                ['Decide what stays off the chain', 'কী chain-এর বাইরে থাকবে ঠিক করতে পারেন']],
            concepts: [
                { name: ['Gas', 'Gas'], text: ['A count of work. Fee = gas used × (base fee + tip). The base fee rises when blocks are full.', 'কাজের একটি হিসাব। খরচ = gas × (base fee + tip)। Block ভরা থাকলে base fee বাড়ে।'] },
                { name: ['Store a proof, not the file', 'File নয়, প্রমাণ রাখুন'], text: ['Keep the document elsewhere and only its hash on the chain.', 'Document অন্য কোথাও রাখুন, chain-এ শুধু তার hash।'] },
                { name: ['Merkle root', 'Merkle root'], text: ['One hash that stands for a whole list. Later you can prove that one item was in it.', 'একটি hash, যা পুরো তালিকার প্রতিনিধি। পরে প্রমাণ করা যায় কোনো একটি জিনিস তালিকায় ছিল।'] },
                { name: ['Layer 2', 'Layer 2'], text: ['Networks that do the work cheaply and post a summary to Ethereum. They add their own trust questions.', 'যে network সস্তায় কাজ করে Ethereum-এ সারাংশ জমা দেয়। কতটা বিশ্বাস করা যায়, সেই প্রশ্ন এখানে নতুন করে আসে।'] }],
            labs: ['gas-budget', 'merkle-proof'],
            practice: [{ key: 'gas', do: ['Read how the base fee and tip work.', 'Base fee ও tip কীভাবে কাজ করে পড়ুন।'] }, { key: 'speedrun', do: ['Build a crowdfunding app on your own computer.', 'নিজের কম্পিউটারে crowdfunding app বানান।'] }] },
        { id: 'security', level: 2, title: ['Attacks and safe patterns', 'আক্রমণ ও নিরাপদ ধরন'],
            why: ['Attackers can read your code and may earn money by breaking it. Security is most of the job.', 'আক্রমণকারী আপনার code পড়তে পারে, ভাঙতে পারলে টাকা পায়। এই কাজের বড় অংশই নিরাপত্তা।'],
            plan: [
                { days: 3, text: ['Do the lab. Write a weak vault, attack it from a second contract on a local chain, then fix it.', 'ল্যাবটি করুন। দুর্বল vault লিখে local chain-এ আরেক contract থেকে আক্রমণ করুন, তারপর ঠিক করুন।'] },
                { days: 5, text: ['Ethernaut levels 1 to 15. After each, write the weakness, the attack and the fix in three lines.', 'Ethernaut-এর ১ থেকে ১৫ level। প্রতিটির পর তিন লাইনে দুর্বলতা, আক্রমণ ও সমাধান লিখুন।'] },
                { days: 4, text: ['Damn Vulnerable DeFi, first four challenges: flash loans, prices, rounding. Read two public audit reports.', 'Damn Vulnerable DeFi-এর প্রথম চারটি: flash loan, দাম, rounding। দুটি public audit report পড়ুন।'] }],
            build: ['A weakness notebook: 15 patterns, each with a short bad example and a fixed one.', 'দুর্বলতার খাতা: ১৫টি pattern, প্রতিটির ছোট ভুল উদাহরণ ও ঠিক করা রূপ।'],
            done: [
                ['Find re-entrancy in code you have never seen', 'অচেনা code-এ re-entrancy ধরতে পারেন'],
                ['Explain why a price from one pool is dangerous', 'এক pool-এর দাম কেন বিপজ্জনক বলতে পারেন'],
                ['Attack only practice contracts or programmes with written permission', 'শুধু অনুশীলনের contract বা লিখিত অনুমতির programme-এ আক্রমণ করেন']],
            concepts: [
                { name: ['Re-entrancy', 'Re-entrancy'], text: ['You send money before writing it down, and the receiver calls you again in between.', 'লিখে রাখার আগেই টাকা পাঠালেন, আর গ্রহীতা মাঝখানে আবার আপনাকে ডাকল।'] },
                { name: ['Checks, effects, interactions', 'যাচাই, লেখা, তারপর বাইরে যোগাযোগ'], text: ['Check the rules, change your own records, and only then call anyone else.', 'আগে নিয়ম যাচাই, তারপর নিজের হিসাব বদল, সবশেষে অন্য কাউকে ডাকা।'] },
                { name: ['Access control', 'Access control'], text: ['Every function that can take money or change rules must ask who is calling.', 'যে function টাকা নেয় বা নিয়ম বদলায়, তাকে জানতেই হবে কে ডাকছে।'] },
                { name: ['Prices from outside', 'বাইরের দাম'], text: ['A price from one small market can be pushed for a moment. Use a strong oracle and set limits.', 'ছোট একটি বাজারের দাম মুহূর্তের জন্য টেনে বাড়ানো যায়। শক্ত oracle ব্যবহার করুন, সীমা দিন।'] }],
            labs: ['reentry'],
            practice: [{ key: 'solsec', do: ['Read the re-entrancy part, then compare with your fix.', 'Re-entrancy অংশ পড়ুন, নিজের সমাধানের সঙ্গে মেলান।'] }, { key: 'ethernaut', do: ['Play the first five levels, then level 10 on re-entrancy.', 'প্রথম পাঁচটি level খেলুন, তারপর re-entrancy নিয়ে level 10।'] }, { key: 'dvd', do: ['Try these when Ethernaut feels easy.', 'Ethernaut সহজ লাগলে এগুলো চেষ্টা করুন।'] }] },
        { id: 'testing', level: 3, title: ['Test, review and release', 'পরীক্ষা, review ও release'],
            why: ['After release you usually cannot change the code. All your care must come before.', 'Release-এর পর সাধারণত code বদলানো যায় না। তাই সব যত্ন আগেই নিতে হয়।'],
            plan: [
                { days: 3, text: ['Foundry: unit tests, cheatcodes, fuzz tests. Reach every branch of your class fund contract.', 'Foundry: unit test, cheatcode, fuzz test। ক্লাস তহবিলের contract-এর প্রতিটি branch test করুন।'] },
                { days: 3, text: ['Do the lab, then write three invariants for your own contract and let the tool search for a break.', 'ল্যাবটি করুন, তারপর নিজের contract-এর তিনটি invariant লিখে tool-কে ভাঙতে দিন।'] },
                { days: 3, text: ['Swap contracts with a friend. Write an audit report with severity, proof and fix for each finding.', 'বন্ধুর সঙ্গে contract বদল করুন। প্রতিটি সমস্যার গুরুত্ব, প্রমাণ ও সমাধানসহ audit report লিখুন।'] }],
            build: ['An audit report of a practice contract with at least five findings and a failing test for each.', 'অনুশীলনের contract-এর audit report, অন্তত পাঁচটি সমস্যা আর প্রতিটির জন্য ব্যর্থ হওয়া test।'],
            done: [
                ['State an invariant in one sentence and test it', 'এক বাক্যে invariant বলে test করতে পারেন'],
                ['Turn a finding into a test that fails first', 'সমস্যাকে আগে ব্যর্থ হয় এমন test-এ বদলাতে পারেন'],
                ['Explain what an audit does not promise', 'Audit কী নিশ্চয়তা দেয় না বলতে পারেন']],
            concepts: [
                { name: ['Unit and fuzz tests', 'Unit ও fuzz test'], text: ['A unit test tries one case. A fuzz test tries hundreds of random ones and looks for the one that breaks you.', 'Unit test একটি ঘটনা দেখে। Fuzz test শত শত random মান দিয়ে খোঁজে কোনটিতে ভাঙে।'] },
                { name: ['Invariants', 'Invariant'], text: ['A sentence that must always be true, such as “the vault never owes more than it holds”.', 'যে কথা সবসময় সত্য থাকতে হবে, যেমন “ভল্টের দেনা কখনো জমার বেশি নয়”।'] },
                { name: ['Audit', 'Audit'], text: ['Other experts read the code before release. It lowers risk and never removes it.', 'Release-এর আগে অন্য বিশেষজ্ঞরা code পড়েন। এতে ঝুঁকি কমে, শেষ হয় না।'] },
                { name: ['Upgrades and pause', 'Upgrade ও pause'], text: ['A way to change or stop the contract helps in trouble, and gives power to whoever holds it. Tell users who that is.', 'Contract বদলানো বা থামানোর উপায় বিপদে কাজে লাগে, আবার যাঁর হাতে থাকে তাঁকে ক্ষমতাও দেয়। তিনি কে, ব্যবহারকারীদের জানান।'] }],
            labs: ['invariant-hunt'],
            practice: [{ key: 'foundryc', do: ['Learn to test and deploy from the command line.', 'Command line থেকে test ও deploy শিখুন।'] }, { key: 'forge', do: ['Write a fuzz test for a withdraw function.', 'Withdraw function-এর জন্য fuzz test লিখুন।'] }, { key: 'owasp', do: ['Use the list as your review checklist.', 'তালিকাটি review-এর checklist হিসেবে ব্যবহার করুন।'] }, { key: 'testing', do: ['See which kinds of tests and tools exist.', 'কত ধরনের test ও টুল আছে দেখুন।'] }] },
        { id: 'apps-and-work', level: 3, title: ['Complete apps and honest work', 'পুরো app ও সৎ কাজ'],
            why: ['A contract alone is not a product. People need a clear page, a clear warning and someone who answers.', 'শুধু contract দিয়ে পণ্য হয় না। মানুষের লাগে স্পষ্ট পেজ, স্পষ্ট সতর্কতা আর উত্তর দেওয়ার মতো কেউ।'],
            plan: [
                { days: 3, text: ['Connect a page to your contract: read, write, wait, and show each failure in plain words.', 'পেজকে contract-এর সঙ্গে জুড়ুন: পড়া, লেখা, অপেক্ষা, আর প্রতিটি ব্যর্থতা সহজ ভাষায় দেখান।'] },
                { days: 3, text: ['Do the event lab. Then keep a local copy of your contract’s events and check it against the chain.', 'Event ল্যাবটি করুন। তারপর contract-এর event-এর local কপি রেখে chain-এর সঙ্গে মেলান।'] },
                { days: 5, text: ['Finish the certificate project on a test network, with tests, roles, a cancel option and a written reason for using a chain.', 'Test network-এ certificate project শেষ করুন: test, role, বাতিলের ব্যবস্থা, আর chain ব্যবহারের লিখিত কারণ।'] },
                { days: 2, text: ['Prepare for work: explain the project in five minutes, read two real job descriptions and list what you still lack.', 'কাজের প্রস্তুতি: পাঁচ মিনিটে project বোঝান, দুটি আসল job description পড়ে কী বাকি লিখুন।'] }],
            build: ['The full certificate checker, tested, online on a test network, with a user guide.', 'পুরো certificate checker, test করা, test network-এ online, ব্যবহারের guide-সহ।'],
            done: [
                ['Handle a rejected or slow transaction on the page', 'বাতিল বা ধীর transaction পেজে সামলাতে পারেন'],
                ['Rebuild balances from events, even after a reorganisation', 'Chain বদলে গেলেও event থেকে balance আবার বানাতে পারেন'],
                ['Describe the job market without promises of easy money', 'সহজ টাকার প্রতিশ্রুতি ছাড়া কাজের বাজার বোঝাতে পারেন']],
            concepts: [
                { name: ['Front end and wallet', 'Front end ও wallet'], text: ['Show in plain words what the user is about to sign, on which network, and what it costs.', 'ব্যবহারকারী কী sign করছেন, কোন network-এ, কত খরচে, সহজ ভাষায় দেখান।'] },
                { name: ['Events and indexing', 'Event ও index'], text: ['Contracts write events. Your app reads them to show history quickly.', 'Contract event লেখে। App তা পড়ে দ্রুত ইতিহাস দেখায়।'] },
                { name: ['Private chains', 'Private chain'], text: ['Some companies share records on a closed network such as Hyperledger Fabric, without any coin.', 'কিছু কোম্পানি Hyperledger Fabric-এর মতো বন্ধ network-এ হিসাব ভাগ করে, কোনো coin ছাড়াই।'] },
                { name: ['Choosing a job', 'কাজ বাছাই'], text: ['Walk away from any offer that asks you to pay, to recruit others or to test a file on your main computer.', 'যে কাজে আগে টাকা দিতে, লোক জোগাড় করতে বা নিজের মূল কম্পিউটারে অচেনা file চালাতে বলে, তা থেকে সরে আসুন।'] }],
            labs: ['reorg-index'],
            practice: [{ key: 'speedrun', do: ['Finish the challenge with a clear page of your own.', 'নিজের একটি পরিষ্কার পেজসহ challenge শেষ করুন।'] }, { key: 'oz', do: ['Build on library contracts and read their source.', 'Library-র contract-এর ওপর বানান, তার source পড়ুন।'] }, { key: 'cert', do: ['Optional and paid. Two reviewed projects say more.', 'ঐচ্ছিক ও paid। Review করা দুটি project এর চেয়ে বেশি কথা বলে।'] }] }
    ],
    project: ['Build a certificate checker on a test network. A course gives certificates, only a hash goes on the chain, and anyone can check a file on your page. Add roles, a way to cancel a certificate, unit and fuzz tests, and a page that explains in plain words why this needs, or does not need, a blockchain.', 'একটি test network-এ certificate যাচাইয়ের app বানান। কোর্স certificate দেবে, chain-এ যাবে শুধু hash, আর যে কেউ আপনার পেজে file যাচাই করতে পারবেন। Role, certificate বাতিলের উপায়, unit ও fuzz test দিন, আর একটি পেজে সহজ ভাষায় লিখুন এতে blockchain কেন দরকার, বা কেন দরকার নেই।'],
    questions: [
        { q: ['What is re-entrancy, and how do you prevent it?', 'Re-entrancy কী, কীভাবে ঠেকাবেন?'], a: ['An outside contract calls back into mine before I have finished updating my records, so an old balance is used again. I check, then update state, then make the outside call. I also use a re-entrancy guard and test with an attacking contract.', 'আমার হিসাব বদলানো শেষ হওয়ার আগেই বাইরের contract আবার আমার contract-কে ডাকে, তাই পুরোনো balance আবার ব্যবহার হয়। আমি আগে যাচাই করি, তারপর state বদলাই, শেষে বাইরে ডাকি। Re-entrancy guard-ও দিই, আর আক্রমণকারী contract দিয়ে test করি।'] },
        { q: ['When should a project not use a blockchain?', 'কোন project-এ blockchain ব্যবহার করা উচিত নয়?'], a: ['When one organisation is trusted to keep the data, when data must stay private or be corrected often, or when speed and cost matter most. A normal database with an audit log fits those better.', 'যখন একটি প্রতিষ্ঠানকে data রাখার জন্য বিশ্বাস করা যায়, data গোপন রাখতে বা ঘন ঘন ঠিক করতে হয়, কিংবা গতি ও খরচ সবচেয়ে জরুরি। তখন audit log-সহ সাধারণ database বেশি মানায়।'] },
        { q: ['What is the difference between storage, memory and calldata in Solidity?', 'Solidity-তে storage, memory ও calldata-র পার্থক্য কী?'], a: ['Storage stays on the chain and is expensive to write. Memory lives only during the call. Calldata is the read-only input of an external call and is the cheapest for large inputs.', 'Storage chain-এ থেকে যায়, লেখা ব্যয়বহুল। Memory থাকে শুধু call চলার সময়। Calldata হলো বাইরের call-এর শুধু পড়ার input, বড় input-এ সবচেয়ে সস্তা।'] },
        { q: ['You find a serious bug in a contract that is already live. What do you do?', 'চালু একটি contract-এ বড় bug পেলেন। কী করবেন?'], a: ['I do not post it or try it on the live contract. I tell the owner privately through their security contact, with a proof on a local copy. If it is my contract, I pause it if I can, warn users honestly and follow the incident plan.', 'প্রকাশ করব না, চালু contract-এ চেষ্টাও করব না। Security যোগাযোগের মাধ্যমে মালিককে গোপনে জানাব, প্রমাণ দেব নিজের কম্পিউটারের copy-তে। নিজের contract হলে সম্ভব হলে pause করব, ব্যবহারকারীদের সত্যি কথা জানাব, আর আগে থেকে ঠিক করা পরিকল্পনা মেনে চলব।'] }
    ],
    labs: [
        { id: 'broken-chain', type: 'code', minutes: 15, title: ['Find the changed block', 'বদলে যাওয়া block খুঁজুন'],
            goal: ['A made-up village market keeps its sales in a small chain of blocks. Someone may have changed an old sale. Write the check that finds the first bad block.', 'কাল্পনিক একটি গ্রামের বাজার ছোট একটি block-এর chain-এ বিক্রির হিসাব রাখে। কেউ হয়তো পুরোনো একটি হিসাব বদলেছে। প্রথম নষ্ট block খুঁজে দেওয়ার যাচাই লিখুন।'],
            learn: ['A block is good when two things are true: its own hash matches its content, and its prev equals the hash of the block before it. The first block has prev "0". toyHash is a toy for learning: real chains use strong functions such as SHA-256 or Keccak-256.', 'দুটি কথা সত্য হলে block ঠিক: নিজের hash তার লেখার সঙ্গে মেলে, আর prev আগের block-এর hash-এর সমান। প্রথম block-এর prev "0"। toyHash শুধু শেখার খেলনা: আসল chain-এ SHA-256 বা Keccak-256-এর মতো শক্ত function থাকে।'],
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
                    { label: ['An honest chain', 'সৎ একটি chain'], args: [good], want: -1 },
                    { label: ['A sale was changed', 'একটি বিক্রি বদলানো হয়েছে'], args: [good.map((b, i) => i === 1 ? { ...b, data: 'Karim sells fish 900' } : b)], want: 1 },
                    { label: ['The cheater also made a new hash for that block, so the next link breaks', 'প্রতারক ওই block-এর নতুন hash-ও বানিয়েছে, তাই পরের জোড়া ভেঙেছে'], args: [good.map((b, i) => i === 1 ? seal({ ...b, data: 'Karim sells fish 900' }) : b)], want: 2 },
                    { label: ['The first block was cut off', 'প্রথম block কেটে ফেলা হয়েছে'], args: [good.slice(1)], want: 0 },
                    { label: ['The cheater rebuilt every block: the chain alone looks fine', 'প্রতারক সব block নতুন করে বানিয়েছে: শুধু chain দেখলে সব ঠিক মনে হয়'], args: [build(sales.map((s, i) => i === 1 ? 'Karim sells fish 900' : s))], want: -1 }];
            })(),
            after: ['The last check is the lesson. Hashes alone do not stop someone who rebuilds everything. What stops them is that thousands of other people hold the honest copy, and that making new blocks is costly.', 'শেষ যাচাইটিই আসল শিক্ষা। কেউ সব নতুন করে বানালে শুধু hash দিয়ে ঠেকানো যায় না। ঠেকায় এই যে হাজারো মানুষের কাছে সৎ copy আছে, আর নতুন block বানানো ব্যয়বহুল।'] },
        { id: 'sign-or-stop', type: 'triage', minutes: 8, title: ['Sign, or stop?', 'Sign করবেন, না থামবেন?'],
            goal: ['You have a learning wallet. Eight made-up situations appear on your screen this week. Sort them before you touch anything.', 'আপনার শেখার জন্য একটি wallet আছে। এই সপ্তাহে পর্দায় আটটি কাল্পনিক ঘটনা এল। কিছুতে হাত দেওয়ার আগে ভাগ করুন।'],
            learn: ['Thieves want one of two things: your secret words, or your signature on something harmful. Urgency, prizes and “support” are the usual cover.', 'চোর দুটির একটি চায়: আপনার গোপন শব্দ, অথবা ক্ষতিকর কিছুতে আপনার signature। তাড়া, পুরস্কার ও “support” হলো চেনা মুখোশ।'],
            columns: [['What you see', 'আপনি যা দেখছেন']],
            labels: [{ id: 'fine', text: ['Fine for learning', 'শেখার জন্য ঠিক আছে'] }, { id: 'words', text: ['Stop: it wants my secret words or key', 'থামুন: গোপন শব্দ বা key চায়'] }, { id: 'sign', text: ['Stop: it wants a harmful signature or payment', 'থামুন: ক্ষতিকর signature বা টাকা চায়'] }],
            items: [
                { cells: [['A “support agent” messages you: “Your wallet has an error. Type your 12 words here to repair it.”', '“Support agent” লিখলেন: “আপনার wallet-এ সমস্যা। ঠিক করতে ১২টি শব্দ এখানে লিখুন।”']], answer: 'words', why: ['Nobody needs those words to help you. Real support never asks.', 'সাহায্য করতে কারও ওই শব্দ লাগে না। আসল support কখনো চায় না।'] },
                { cells: [['You copy the test network settings from the official documentation, which you opened from your own bookmark', 'নিজের bookmark থেকে খোলা official documentation থেকে test network-এর setting copy করছেন']], answer: 'fine', why: ['A trusted source, a test network and nothing secret given.', 'বিশ্বস্ত উৎস, test network, আর গোপন কিছু দেননি।'] },
                { cells: [['A game page asks you to approve “unlimited” of a token to an address you do not know', 'একটি game-এর পেজ অচেনা address-কে একটি token-এর “unlimited” approval দিতে বলছে']], answer: 'sign', why: ['That signature lets the address take all of that token, today or next year.', 'ওই signature পেলে address-টি আজ বা আগামী বছর ওই token পুরোটা নিতে পারবে।'] },
                { cells: [['“Send 1 coin and get 2 back today only”, in a video with a famous face', 'বিখ্যাত মুখের ভিডিওতে: “আজই ১ coin পাঠান, ২ coin ফেরত পান”']], answer: 'sign', why: ['Nobody doubles your money. Such videos are often stolen or made with AI, and a sent coin cannot be called back.', 'কেউ টাকা দ্বিগুণ করে দেয় না। এমন ভিডিও প্রায়ই চুরি করা বা AI দিয়ে বানানো, আর পাঠানো coin ফেরত আনা যায় না।'] },
                { cells: [['You write your 12 words on paper and keep it in a locked drawer', '১২টি শব্দ কাগজে লিখে তালা দেওয়া ড্রয়ারে রাখছেন']], answer: 'fine', why: ['Paper cannot be hacked from far away. A photo or a cloud note can.', 'কাগজ দূর থেকে hack হয় না। ছবি বা cloud-এর নোট হতে পারে।'] },
                { cells: [['Your history shows a payment from an address that starts and ends like your friend’s. You are about to copy it for the next payment', 'History-তে এমন address দেখছেন, যার শুরু ও শেষ বন্ধুর address-এর মতো। পরের বার টাকা পাঠাতে সেটিই copy করতে যাচ্ছেন']], answer: 'sign', why: ['Thieves plant look-alike addresses in your history. Compare every character, or ask your friend again.', 'চোর History-তে একই রকম দেখতে address ঢুকিয়ে রাখে। প্রতিটি অক্ষর মেলান, বা বন্ধুর কাছে আবার চেয়ে নিন।'] },
                { cells: [['A job interviewer asks you to paste your private key into their “test tool” so they can see your level', 'চাকরির interviewer তাঁদের “test tool”-এ private key দিতে বলছেন, আপনার দক্ষতা দেখবেন']], answer: 'words', why: ['A private key is the wallet itself. An honest test uses a new key made for the test.', 'Private key মানেই পুরো wallet। সৎ পরীক্ষায় শুধু পরীক্ষার জন্য বানানো নতুন key থাকে।'] },
                { cells: [['A practice site on a test network asks you to sign a readable message: “Log in to practice.example, no payment”. The wallet holds only test coins', 'Test network-এর অনুশীলনের সাইট পড়া যায় এমন একটি বার্তা sign করতে বলছে: “practice.example-এ login, কোনো payment নয়”। Wallet-এ শুধু test coin']], answer: 'fine', why: ['You can read it, the name matches the site, and there is nothing to lose.', 'বার্তাটি পড়া যায়, নাম সাইটের সঙ্গে মেলে, আর হারানোর কিছু নেই।'] }],
            after: ['Three habits protect you: a separate empty wallet for learning, reading every request before signing, and closing the page when someone hurries you.', 'তিনটি অভ্যাস বাঁচায়: শেখার জন্য আলাদা খালি wallet, sign করার আগে প্রতিটি request পড়া, আর কেউ তাড়া দিলে পেজ বন্ধ করে দেওয়া।'] },
        { id: 'token-rules', type: 'code', minutes: 20, title: ['Write the rules of a token', 'একটি token-এর নিয়ম লিখুন'],
            goal: ['A made-up campus uses “tea points”. Write the three rules that every ERC-20 token has: transfer, approve and transferFrom. JavaScript stands in for Solidity here, and the points have no value.', 'কাল্পনিক একটি campus-এ “চা point” চলে। প্রতিটি ERC-20 token-এর তিনটি নিয়ম লিখুন: transfer, approve ও transferFrom। এখানে Solidity-র বদলে JavaScript, আর point-এর কোনো দাম নেই।'],
            learn: ['approve lets someone take up to a limit from you. transferFrom uses that permission and lowers what is left. If a rule is broken, throw an error: the machine around your code then undoes the call, just like revert.', 'approve দিলে কেউ আপনার কাছ থেকে একটি সীমা পর্যন্ত নিতে পারে। transferFrom সেই অনুমতি ব্যবহার করে, বাকি সীমা কমায়। নিয়ম ভাঙলে error দিন: চারপাশের যন্ত্রটি তখন call-টি ফিরিয়ে দেয়, ঠিক revert-এর মতো।'],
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
                { label: ['Sending more than you have is refused', 'যা আছে তার বেশি পাঠানো যায় না'], args: [{ rima: 100, karim: 0 }, [['transfer', 'rima', 'karim', 101], ['transfer', 'rima', 'karim', 100]]], want: { balance: { rima: 0, karim: 100 }, refused: [0] } },
                { label: ['The shop takes only what was approved', 'দোকান শুধু অনুমোদিত পরিমাণ নেয়'], args: [{ rima: 100, shop: 0 }, [['approve', 'rima', 'shop', 25], ['transferFrom', 'shop', 'rima', 'shop', 20], ['transferFrom', 'shop', 'rima', 'shop', 20]]], want: { balance: { rima: 80, shop: 20 }, refused: [2] } },
                { label: ['A stranger without approval gets nothing', 'অনুমতি ছাড়া অপরিচিত কিছু পায় না'], args: [{ rima: 100, thief: 0 }, [['transferFrom', 'thief', 'rima', 'thief', 5]]], want: { balance: { rima: 100, thief: 0 }, refused: [0] } },
                { label: ['Approved, but the points are not there', 'অনুমতি আছে, কিন্তু point নেই'], args: [{ rima: 10, shop: 0 }, [['approve', 'rima', 'shop', 50], ['transferFrom', 'shop', 'rima', 'shop', 40]]], want: { balance: { rima: 10, shop: 0 }, refused: [1] } },
                { label: ['“Unlimited” approval: the game takes everything, and no rule is broken', '“Unlimited” approval: game সব নিয়ে যায়, আর কোনো নিয়মও ভাঙে না'], args: [{ rima: 500, game: 0 }, [['approve', 'rima', 'game', 1000000], ['transferFrom', 'game', 'rima', 'game', 5], ['transferFrom', 'game', 'rima', 'game', 495]]], want: { balance: { rima: 0, game: 500 }, refused: [] } }],
            after: ['Look at the last check again. The code did exactly what Rima signed. That is why the wallet page must show the amount clearly, and why you approve only what one purchase needs.', 'শেষ যাচাইটি আবার দেখুন। Rima যা sign করেছেন, code ঠিক তা-ই করেছে। তাই wallet-এর পেজে পরিমাণ স্পষ্ট দেখানো দরকার, আর এক কেনাকাটায় যতটুকু লাগে ততটুকুই approve করা উচিত।'] },
        { id: 'gas-budget', type: 'studio', minutes: 12, title: ['Put 200 certificates on a chain, cheaply', 'কম খরচে ২০০ certificate chain-এ রাখা'],
            goal: ['A made-up training centre wants anyone to be able to check its 200 certificates. Choose what goes on the chain so that no private detail is public and the fee is tiny.', 'কাল্পনিক একটি training centre চায়, তাদের ২০০ certificate যে কেউ যাচাই করতে পারুক। Chain-এ কী যাবে বাছুন, যেন ব্যক্তিগত কিছু প্রকাশ না হয় আর খরচ খুব কম থাকে।'],
            learn: ['Every transaction costs 21,000 gas before it does anything. Writing one new 32-byte storage slot costs about 22,100 more. Fee = gas × (base fee + tip). One gwei is a billionth of an ether.', 'কিছু করার আগেই প্রতিটি transaction-এ ২১,০০০ gas লাগে। ৩২ byte-এর নতুন একটি storage slot লিখতে আরও প্রায় ২২,১০০। খরচ = gas × (base fee + tip)। এক gwei মানে এক ether-এর একশ কোটি ভাগের এক ভাগ।'],
            controls: [
                { id: 'what', label: ['What to store', 'কী রাখবেন'], type: 'select', value: 'text', options: [{ id: 'text', text: ['Name, course and grade as text', 'নাম, কোর্স ও grade লেখা হিসেবে'] }, { id: 'hash', text: ['One hash for each certificate', 'প্রতি certificate-এর একটি hash'] }, { id: 'root', text: ['One Merkle root for the whole list', 'পুরো তালিকার একটি Merkle root'] }] },
                { id: 'batch', label: ['Certificates in one transaction', 'এক transaction-এ certificate'], type: 'range', min: 1, max: 50, step: 1, value: 1 },
                { id: 'base', label: ['Base fee when you send', 'পাঠানোর সময় base fee'], type: 'range', min: 5, max: 120, step: 1, unit: 'gwei', value: 80 }],
            view(v, pick) {
                const tx = v.what === 'root' ? 1 : Math.ceil(200 / v.batch), slots = { text: 1000, hash: 200, root: 1 }[v.what], start = tx * 21000, data = slots * 512, write = slots * 22100, gas = start + data + write, eth = gas * (v.base + 1) / 1e9;
                const n = (x, d = 0) => pick([x.toLocaleString('en-US', { maximumFractionDigits: d }), x.toLocaleString('bn-BD', { maximumFractionDigits: d })]), ok = 'var(--accent)', bad = '#c2572b', full = 26812000, W = 478, w = x => x / full * W;
                const cells = Array.from({ length: 200 }, (_, i) => { const x = 6 + (i % 40) * 11.95, y = 30 + Math.floor(i / 40) * 13; return `<rect x="${x.toFixed(1)}" y="${y}" width="9.5" height="10.5" rx="2" fill="${v.what === 'text' ? bad : ok}" opacity="${v.what === 'root' ? 0.35 : 0.9}"/>`; }).join('');
                const legend = [[start, 'var(--ink-soft)', ['start of transactions', 'transaction শুরু']], [data, '#c98a2b', ['sending data', 'data পাঠানো']], [write, ok, ['storing', 'জমা রাখা']]];
                let x = 6; const bars = legend.map(([g, c]) => { const r = `<rect x="${x.toFixed(1)}" y="190" width="${Math.max(0, w(g)).toFixed(1)}" height="26" fill="${c}"/>`; x += w(g); return r; }).join('');
                return `<svg viewBox="0 0 490 330" width="100%" role="img" aria-label="${pick(['What is stored and what it costs', 'কী জমা হচ্ছে ও কত খরচ'])}" font-family="inherit" font-size="14" fill="var(--ink)">
<text x="6" y="18">${v.what === 'root' ? pick(['200 certificates, joined into one hash', '২০০ certificate মিলে একটি hash']) : pick(['200 certificates on the chain', 'chain-এ ২০০ certificate'])}</text>${cells}${v.what === 'root' ? `<path d="M6 100 L245 122 L484 100" fill="none" stroke="var(--ink-soft)" stroke-width="2"/><rect x="190" y="112" width="110" height="24" rx="6" fill="${ok}"/><text x="245" y="129" text-anchor="middle" fill="var(--card)" font-weight="700">root</text>` : ''}
<text x="6" y="${v.what === 'root' ? 160 : 122}" font-size="15" font-weight="700">${v.what === 'text' ? '✗ ' + pick(['Names and grades are public for ever', 'নাম ও grade চিরকাল প্রকাশ্য']) : '✓ ' + pick(['No name or grade can be read', 'নাম বা grade পড়া যায় না'])}</text>
<text x="6" y="182" font-size="15" font-weight="700">Gas: ${n(gas)}   (${n(tx)} ${pick([tx === 1 ? 'transaction' : 'transactions', 'transaction'])})</text><rect x="6" y="190" width="${W}" height="26" fill="var(--line)" opacity="0.6"/>${bars}
${legend.map(([g, c, l], i) => `<rect x="6" y="${226 + i * 19}" width="12" height="12" fill="${c}"/><text x="24" y="${237 + i * 19}" font-size="13">${pick(l)}: ${n(g)}</text>`).join('')}
<text x="6" y="308" font-size="18" font-weight="700">${eth <= 0.001 ? '✓' : '✗'} ${pick(['Fee', 'খরচ'])}: ${n(eth, 5)} ether</text></svg>
<p style="font-size:13px;color:var(--ink-soft)">${pick(['Simplified: real contracts add some gas for checks and events, and text length varies (here 5 slots each). The base fee is a practice number; the tip is fixed at 1 gwei.', 'সহজ হিসাব: আসল contract-এ যাচাই ও event-এর জন্য আরও কিছু gas লাগে, লেখার দৈর্ঘ্যও আলাদা হয় (এখানে প্রতিটিতে ৫ slot)। Base fee অনুশীলনের সংখ্যা; tip ১ gwei ধরা।'])}</p>`;
            },
            tasks: [
                { text: ['Keep every name and grade off the chain', 'সব নাম ও grade chain-এর বাইরে রাখুন'], hint: ['A hash lets people check a file without showing what is inside.', 'Hash থাকলে ভেতরের লেখা না দেখিয়েও file যাচাই করা যায়।'], check: v => v.what !== 'text' },
                { text: ['Bring the total below 100,000 gas', 'মোট gas ১,০০,০০০-এর নিচে আনুন'], hint: ['Try hashes in batches first and see which part stays large. How few storage slots could be enough?', 'আগে batch করে hash দিয়ে দেখুন কোন অংশ বড়ই থাকে। সবচেয়ে কম কয়টি storage slot হলে চলে?'], check: v => { const s = { text: 1000, hash: 200, root: 1 }[v.what]; return (v.what === 'root' ? 1 : Math.ceil(200 / v.batch)) * 21000 + s * 22612 < 100000; } },
                { text: ['Send it when the fee is 0.001 ether or less', 'এমন সময়ে পাঠান যখন খরচ ০.০০১ ether বা তার কম'], hint: ['The gas stays the same. Only the price of gas moves, so wait for a quiet hour.', 'Gas একই থাকে। বদলায় শুধু gas-এর দাম, তাই কম ব্যস্ত সময়ের অপেক্ষা করুন।'], check: v => { const s = { text: 1000, hash: 200, root: 1 }[v.what]; return ((v.what === 'root' ? 1 : Math.ceil(200 / v.batch)) * 21000 + s * 22612) * (v.base + 1) / 1e9 <= 0.001; } }],
            solution: { what: 'root', batch: 50, base: 15 },
            after: ['From 26.8 million gas to about 44 thousand. The price: each student must keep a small proof file, and the centre must keep the list. Also ask the honest question: would a signed file on the centre’s website be enough?', '২ কোটি ৬৮ লাখ gas থেকে প্রায় ৪৪ হাজার। বিনিময়ে প্রত্যেক শিক্ষার্থীকে ছোট একটি প্রমাণের file রাখতে হবে, centre-কে তালিকা রাখতে হবে। একটি সৎ প্রশ্নও করুন: centre-এর ওয়েবসাইটে sign করা একটি file হলেই কি চলত?'] },
        { id: 'reentry', type: 'code', minutes: 20, title: ['Stop the vault from paying twice', 'ভল্টের দুবার টাকা দেওয়া থামান'],
            goal: ['A made-up vault holds points for many people. A thief deposits 10 and leaves with everyone’s. The thief’s trick is already written below. Repair withdraw, and only withdraw.', 'কাল্পনিক একটি ভল্টে অনেকের point জমা। এক চোর ১০ জমা রেখে সবারটা নিয়ে চলে যায়। চোরের কৌশল নিচে লেখাই আছে। শুধু withdraw ঠিক করুন, আর কিছু নয়।'],
            learn: ['Paying someone runs their code. That code can call withdraw again before your next line runs. So write down the change first, and pay last. If the payment fails, undo everything by throwing.', 'কাউকে টাকা পাঠালে তার code চলে। সেই code আপনার পরের লাইন চলার আগেই আবার withdraw ডাকতে পারে। তাই আগে হিসাব লিখুন, টাকা পাঠান সবার শেষে। পাঠানো ব্যর্থ হলে error দিয়ে সব ফিরিয়ে নিন।'],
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
                { label: ['An honest person takes out 30', 'সৎ একজন ৩০ তুলছেন'], args: [{ person: 30, thief: 10, others: 60 }, 'person'], want: { got: 30, stillOwed: 0, cash: 70, undone: false } },
                { label: ['The thief gets 10, not 100', 'চোর পায় ১০, ১০০ নয়'], args: [{ person: 30, thief: 10, others: 60 }, 'thief'], want: { got: 10, stillOwed: 0, cash: 90, undone: false } },
                { label: ['A larger vault is safe too', 'বড় ভল্টও নিরাপদ'], args: [{ thief: 25, others: 975 }, 'thief'], want: { got: 25, stillOwed: 0, cash: 975, undone: false } },
                { label: ['If the payment fails, the person must not lose the points', 'টাকা পাঠানো ব্যর্থ হলে মানুষটির point হারানো চলবে না'], args: [{ closed: 40, others: 60 }, 'closed'], want: { got: 0, stillOwed: 40, cash: 100, undone: true } },
                { label: ['Nothing to take, nothing happens', 'তোলার কিছু নেই, কিছুই হয় না'], args: [{ person: 0, others: 60 }, 'person'], want: { got: 0, stillOwed: 0, cash: 60, undone: false } }],
            after: ['The fix moved one line. This order is called checks, effects, interactions. In Solidity, add OpenZeppelin’s ReentrancyGuard as a second lock, and write a test in which an attacking contract tries exactly this.', 'সমাধানে একটি লাইন সরেছে, আর ব্যর্থ payment ফিরিয়ে নেওয়া হয়েছে। এই ক্রমকে বলে checks, effects, interactions। Solidity-তে দ্বিতীয় তালা হিসেবে OpenZeppelin-এর ReentrancyGuard দিন, আর এমন test লিখুন যেখানে আক্রমণকারী contract ঠিক এই চেষ্টা করে।'] },
        { id: 'merkle-proof', type: 'code', minutes: 40, title: ['Prove one certificate with a Merkle root', 'Merkle root দিয়ে একটি certificate প্রমাণ করুন'],
 goal: ['A made-up course puts one short root on the chain for all its certificates. Build the root, then check a proof. The practice hash H is given and is far too weak for real use.', 'কাল্পনিক কোর্স সব certificate-এর জন্য chain-এ একটি ছোট root রাখে। Root বানান, তারপর proof যাচাই করুন। অনুশীলনের hash H দেওয়া আছে, আসল কাজের জন্য এটি খুবই দুর্বল।'],
 learn: ['Hash every leaf. Then join neighbours in sorted order (small first) and hash again until one value is left. A value with no neighbour moves up unchanged. A proof is the list of neighbours on the way up.', 'প্রতিটি leaf hash করুন। তারপর পাশাপাশি দুটি ছোট থেকে বড় সাজিয়ে জুড়ে আবার hash করুন, একটি বাকি থাকা পর্যন্ত। জোড়া না থাকলে মানটি না বদলে ওপরে যায়। Proof হলো ওপরে ওঠার পথের পাশের মানগুলো।'],
 after: ['A list of a million needs a proof of only about 20 hashes. The chain stores one root, and private names stay off the chain.', 'দশ লাখের তালিকাতেও proof মাত্র প্রায় ২০টি hash। Chain-এ থাকে একটি root, ব্যক্তিগত নাম থাকে chain-এর বাইরে।'],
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
 { args: [['Rima: Networks','Tuhin: Networks','Mitu: Networks'], 'Rima: Networks', null], want: { root: 'c7edb934', valid: null }, label: ['Three: the lonely one moves up unchanged', 'তিনটি: একা থাকা মানটি না বদলে ওপরে যায়'] },
 { args: [['Rima: Networks','Tuhin: Networks','Mitu: Networks','Sajib: Networks','Nadia: Networks'], 'Mitu: Networks', ['cecdef13','930245b9','897aeadf']], want: { root: '7f2d296d', valid: true }, label: ['A correct proof is accepted', 'সঠিক proof গ্রহণ হয়'] },
 { args: [['Rima: Networks','Tuhin: Networks','Mitu: Networks','Sajib: Networks','Nadia: Networks'], 'Fake: Networks', ['cecdef13','930245b9','897aeadf']], want: { root: '7f2d296d', valid: false }, label: ['A false name with a real proof is refused', 'আসল proof-এ ভুয়া নাম বাতিল'] },
 { args: [['Rima: Networks','Tuhin: Networks','Mitu: Networks','Sajib: Networks','Nadia: Networks'], 'Nadia: Networks', ['ceaecccd']], want: { root: '7f2d296d', valid: true }, label: ['The last leaf needs a shorter proof', 'শেষ leaf-এর proof ছোট'] }] },
        { id: 'invariant-hunt', type: 'code', minutes: 45, title: ['Find the step that broke the vault', 'কোন ধাপে vault ভাঙল, খুঁজুন'],
 goal: ['A made-up savings vault gives shares for coins. Someone lost money. Replay its history and find the first step where a promise was broken.', 'কাল্পনিক সঞ্চয় vault coin-এর বদলে share দেয়। কেউ টাকা হারিয়েছেন। ইতিহাস আবার চালিয়ে দেখুন কোন ধাপে প্রথম প্রতিশ্রুতি ভাঙে।'],
 learn: ['Two invariants must hold after every step. One: the sum of all shares equals total. Two: a deposit of coins above 0 must give more than 0 shares. The contract uses shares = floor(coins × total ÷ held), or shares = coins when total is 0.', 'প্রতিটি ধাপের পর দুটি invariant ঠিক থাকতে হবে। এক: সব share-এর যোগফল total-এর সমান। দুই: ০-এর বেশি coin জমা দিলে ০-এর বেশি share পেতে হবে। Contract-এর হিসাব: shares = floor(coins × total ÷ held), total ০ হলে shares = coins।'],
 after: ['The second break is a real attack: a first user with one share gives the vault coins, so the next deposit rounds down to zero. Fuzz tools find such steps if you write the invariant.', 'দ্বিতীয় ভাঙনটি সত্যিকারের আক্রমণ: এক share-এর প্রথম ব্যবহারকারী vault-কে coin দান করেন, ফলে পরের জমা গোল হয়ে শূন্য share হয়। Invariant লিখলে fuzz tool এমন ধাপ খুঁজে পায়।'],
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
 { args: [[{ do: 'deposit', who: 'asha', coins: 100 }, { do: 'deposit', who: 'babu', coins: 50 }, { do: 'withdraw', who: 'asha', shares: 40 }]], want: { step: -1, rule: null }, label: ['Normal use breaks nothing', 'সাধারণ ব্যবহারে কিছু ভাঙে না'] },
 { args: [[{ do: 'deposit', who: 'asha', coins: 100 }, { do: 'move', from: 'asha', to: 'babu', shares: 30 }, { do: 'move', from: 'babu', to: 'babu', shares: 30 }]], want: { step: 2, rule: 'sum' }, label: ['Moving shares to yourself creates shares', 'নিজেকে share পাঠালে নতুন share তৈরি হয়'] },
 { args: [[{ do: 'deposit', who: 'thief', coins: 1 }, { do: 'donate', coins: 1000 }, { do: 'deposit', who: 'asha', coins: 900 }]], want: { step: 2, rule: 'zero' }, label: ['A gift makes the next deposit worth nothing', 'দানের কারণে পরের জমার মূল্য শূন্য'] },
 { args: [[{ do: 'deposit', who: 'thief', coins: 1 }, { do: 'donate', coins: 1000 }, { do: 'deposit', who: 'asha', coins: 2002 }, { do: 'withdraw', who: 'asha', shares: 2 }]], want: { step: -1, rule: null }, label: ['A bigger deposit still gets shares', 'বড় জমায় share পাওয়া যায়'] },
 { args: [[{ do: 'deposit', who: 'a', coins: 10 }, { do: 'withdraw', who: 'a', shares: 10 }, { do: 'deposit', who: 'b', coins: 5 }, { do: 'donate', coins: 45 }, { do: 'deposit', who: 'c', coins: 9 }]], want: { step: 4, rule: 'zero' }, label: ['An emptied vault can be attacked again', 'খালি হওয়া vault-এ আবার আক্রমণ সম্ভব'] }] },
        { id: 'reorg-index', type: 'code', minutes: 50, title: ['Balances that survive a chain reorganisation', 'Chain বদলালেও ঠিক থাকা balance'],
 goal: ['Your made-up app keeps balances from Transfer events. Sometimes the network replaces its newest blocks. Keep the balances right.', 'আপনার কাল্পনিক app Transfer event থেকে balance রাখে। মাঝে মাঝে network নতুন block বদলে দেয়। Balance ঠিক রাখুন।'],
 learn: ['Each block names its parent. If a new block’s parent is not your newest block, go back until you find the parent and undo everything after it. A block whose parent you never saw must be reported, not guessed.', 'প্রতিটি block তার parent-এর নাম বলে। নতুন block-এর parent যদি আপনার সবশেষ block না হয়, parent পাওয়া পর্যন্ত পেছনে যান, তার পরের সব বাদ দিন। যে parent কখনো দেখেননি, তা আন্দাজ না করে জানান।'],
 after: ['Real apps wait for a number of confirmations before they ship goods, because the newest blocks can still change.', 'আসল app পণ্য পাঠানোর আগে কয়েকটি confirmation-এর অপেক্ষা করে, কারণ নতুন block তখনও বদলাতে পারে।'],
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
 { args: [[{ id: 'a', parent: null, transfers: [['mint', 'rima', 100]] }, { id: 'b', parent: 'a', transfers: [['rima', 'tuhin', 30]] }]], want: { head: 'b', balances: { rima: 70, tuhin: 30 }, undone: [], unknown: [] }, label: ['A simple chain', 'সাধারণ chain'] },
 { args: [[{ id: 'a', parent: null, transfers: [['mint', 'rima', 100]] }, { id: 'b', parent: 'a', transfers: [['rima', 'tuhin', 30]] }, { id: 'c', parent: 'a', transfers: [['rima', 'shop', 10]] }]], want: { head: 'c', balances: { rima: 90, shop: 10 }, undone: ['b'], unknown: [] }, label: ['Block b is replaced, so Tuhin was never paid', 'b বদলে গেছে, তাই তুহিন টাকা পাননি'] },
 { args: [[{ id: 'a', parent: null, transfers: [['mint', 'rima', 50]] }, { id: 'b', parent: 'a', transfers: [] }, { id: 'c', parent: 'b', transfers: [['rima', 'x', 50]] }, { id: 'd', parent: 'a', transfers: [['rima', 'y', 50]] }]], want: { head: 'd', balances: { y: 50 }, undone: ['c', 'b'], unknown: [] }, label: ['Two blocks fall away, and a zero balance is left out', 'দুটি block বাদ যায়, শূন্য balance দেখানো হয় না'] },
 { args: [[{ id: 'a', parent: null, transfers: [['mint', 'rima', 5]] }, { id: 'z', parent: 'q', transfers: [['rima', 'x', 5]] }]], want: { head: 'a', balances: { rima: 5 }, undone: [], unknown: ['z'] }, label: ['A block from nowhere is reported', 'অচেনা জায়গার block জানানো হয়'] }] }
    ]
});
