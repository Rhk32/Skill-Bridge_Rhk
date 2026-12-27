// Sector: security foundations and network pentesting. Every machine, scan and program here is made up and lives inside the page.
{
    // The small part of sed that these labs need: sed -i 's/old/new/' FILE and sed -i '/word/d' FILE
    const sed = (a, ctx) => {
        if (a[0] !== '-i' || a.length < 3) return "This lab supports: sed -i 's/old/new/' FILE   and   sed -i '/word/d' FILE";
        const text = ctx.read(a[2]); if (text === null) return `sed: ${a[2]}: No such file or directory`;
        const del = a[1].match(/^\/(.+)\/d$/), sub = a[1].match(/^s([/|#])(.*?)\1(.*?)\1g?$/);
        if (!del && !sub) return 'sed: check the quotes and the three / marks';
        ctx.write(a[2], del ? text.split('\n').filter(l => !l.includes(del[1])).join('\n') : text.split(sub[2]).join(sub[3]));
        return '';
    };
    const RISKS = [
        { name: ['Stolen password', 'চুরি যাওয়া password'], l: 4, i: 4, fix: { mfa: { l: -3 }, training: { l: -1 } } },
        { name: ['Ransomware', 'Ransomware'], l: 3, i: 5, fix: { backup: { i: -3 }, patch: { l: -1 }, training: { l: -1 } } },
        { name: ['Lost laptop', 'হারিয়ে যাওয়া laptop'], l: 3, i: 4, fix: { encrypt: { i: -3 } } },
        { name: ['Old public server', 'Update না করা public server'], l: 4, i: 5, fix: { patch: { l: -3 }, box: { l: -1 } } }
    ], COST = { mfa: 20, backup: 25, patch: 20, encrypt: 20, training: 15, box: 60 };
    const riskNow = v => ({
        cost: Object.keys(COST).reduce((s, k) => s + (v[k] ? COST[k] : 0), 0),
        list: RISKS.map(r => { let { l, i } = r; for (const [k, f] of Object.entries(r.fix)) if (v[k]) { l += f.l || 0; i += f.i || 0; } l = Math.max(1, l); i = Math.max(1, i); return { ...r, l2: l, i2: i, score: l * i }; })
    });
    const SETS = { lower: 26, mixed: 62, all: 95 };
    const crack = v => {
        const stolen = v.leaked && !v.block, keys = SETS[v.set] ** v.length, rate = v.hash === 'fast' ? 1e11 : 2e5 / 2 ** (v.cost - 5);
        return { stolen, rate, keys, seconds: stolen ? 0 : keys / 2 / rate, login: v.hash === 'fast' ? 0.001 : 60 * 2 ** (v.cost - 10) };
    };
    const YEAR = 31557600, span = (s, p) => {
        const n = x => x >= 1e6 ? '10^' + Math.floor(Math.log10(x)) : x >= 100 ? Math.round(x).toLocaleString('en-US') : String(Math.round(x * 10) / 10);
        if (s < 1) return p(['less than a second', '১ সেকেন্ডের কম']);
        for (const [size, unit] of [[YEAR, ['years', 'বছর']], [86400, ['days', 'দিন']], [3600, ['hours', 'ঘণ্টা']], [60, ['minutes', 'মিনিট']], [1, ['seconds', 'সেকেন্ড']]]) if (s >= size) return n(s / size) + ' ' + p(unit);
    };
    const HOSTS = {
        '10.20.30.10': { name: 'web.meghna.example', ports: [[22, 'ssh', 'OpenSSH 9.6'], [80, 'http', 'nginx 1.24.0'], [443, 'https', 'nginx 1.24.0']] },
        '10.20.30.20': { name: 'files.meghna.example', ports: [[21, 'ftp', 'vsftpd 3.0.5 (anonymous login allowed)'], [22, 'ssh', 'OpenSSH 9.6'], [23, 'telnet', 'Linux telnetd'], [8081, 'http', 'Old admin panel, build 2019']] }
    };
    const nmap = (a, ctx) => {
        const s = ctx.state, skip = a.includes('--exclude') ? a[a.indexOf('--exclude') + 1] : null, p = a.indexOf('-p'), pv = a.find(x => /^-p./.test(x)), want = pv ? pv.slice(2) : p >= 0 ? a[p + 1] : '';
        const target = a.filter((x, i) => !x.startsWith('-') && x !== skip && !(p >= 0 && i === p + 1)).at(-1);
        if (!target) return 'nmap: give a target, for example: nmap -sV 10.20.30.10';
        const start = 'Starting Nmap (practice copy, nothing leaves this page)\n';
        if (/^10\.20\.30\.(0\/24|\*)$/.test(target)) {
            if (skip !== '10.20.30.1') return start + 'STOPPED BY THE LAB: this range includes 10.20.30.1, which is out of scope. Read scope.txt and use --exclude.';
            if (!a.includes('-sn')) return start + 'That would test 1000 ports on every address. First find who is there with -sn.';
            return start + Object.entries(HOSTS).map(([ip, h]) => `Nmap scan report for ${h.name} (${ip})\nHost is up.`).join('\n') + '\nNmap done: 255 IP addresses (2 hosts up) scanned';
        }
        if (target === '10.20.30.1') return 'STOPPED BY THE LAB: 10.20.30.1 belongs to the internet provider. It is out of scope.';
        const ip = HOSTS[target] ? target : Object.keys(HOSTS).find(k => HOSTS[k].name === target), h = HOSTS[ip];
        if (!h) return start + 'Note: Host seems down.';
        if (a.includes('-sn')) return start + `Nmap scan report for ${h.name} (${ip})\nHost is up.`;
        const all = want === '-' || want === '1-65535', chosen = want && !all ? want.split(',').map(Number) : null, version = a.includes('-sV') || a.includes('-A');
        const seen = h.ports.filter(([n]) => all || (chosen ? chosen.includes(n) : n !== 8081)), blocked = s.closed || [];
        const rows = seen.map(([n, name, v]) => blocked.includes(n) && ip === '10.20.30.20' ? `${(n + '/tcp').padEnd(9)} filtered  ${name}` : `${(n + '/tcp').padEnd(9)} open      ${name.padEnd(8)}${version ? v : ''}`.trimEnd());
        return start + `Nmap scan report for ${h.name} (${ip})\n${all ? 'All 65535 ports checked\n' : chosen ? '' : 'Checked the 1000 most common ports only\n'}PORT      STATE     SERVICE ${version ? 'VERSION' : ''}\n${rows.join('\n') || '(nothing open)'}`;
    };

    SkillSectors.add({
        id: 'cybersecurity', checkedOn: '2026-12-23',
        intro: ['Learn how computers and networks are attacked, how to test them with permission, and above all how to close the holes you find.', 'কম্পিউটার আর network-এ কীভাবে আক্রমণ হয়, অনুমতি নিয়ে কীভাবে তা পরীক্ষা করতে হয় শিখুন। আর সবচেয়ে জরুরি, যে দুর্বলতা পেলেন তা কীভাবে বন্ধ করবেন, সেটিও শিখবেন।'],
        jobs: ['Junior penetration tester, vulnerability assessment (VAPT) analyst, information security officer or trainee, security support engineer.', 'জুনিয়র penetration tester, vulnerability assessment (VAPT) analyst, information security officer বা trainee, security support engineer।'],
        start: ['Everyday computer skills. You will learn the Linux command line and network basics here. For more depth, open the Networking sector next to this one.', 'কম্পিউটার সাধারণভাবে চালাতে পারলেই চলবে। Linux command line আর network-এর শুরুটা এখানেই শিখবেন। আরও ভালো করে জানতে পাশাপাশি Networking career-টি দেখুন।'],
        rules: [
            ['Scan or attack only a machine you own, a practice lab, or a target whose owner gave you written permission. In Bangladesh, section 18 of the cyber security act of 2026 makes entering a computer system unlawfully an offence.', 'Scan বা পরীক্ষা করুন শুধু নিজের device, অনুশীলনের ল্যাব, বা এমন target যার মালিক লিখিত অনুমতি দিয়েছেন। বাংলাদেশে সাইবার সুরক্ষা আইন, ২০২৬-এর ১৮ ধারায় অনুমতি ছাড়া অন্যের কম্পিউটারে ঢোকা অপরাধ।'],
            ['The permission must name the addresses, the dates and the allowed tests. If something is not written there, it is not allowed.', 'অনুমতিপত্রে লেখা থাকতে হবে কোন ঠিকানা, কোন তারিখে, আর কোন কোন পরীক্ষা করা যাবে। যা লেখা নেই, তা করা যাবে না।'],
            ['Your university or office network is not a practice lab. Ask the administrator in writing first.', 'বিশ্ববিদ্যালয় বা অফিসের network অনুশীলনের জায়গা নয়। আগে administrator-এর কাছ থেকে লিখিত অনুমতি নিন।'],
            ['Stop at the smallest proof, keep notes, and give the owner a way to fix it.', 'সমস্যাটি আছে, এটুকু প্রমাণ হলেই থামুন। যা করলেন লিখে রাখুন, আর মালিককে জানান কীভাবে ঠিক করতে হবে।']
        ],
        university: { buet: ['CSE405 Cyber Security', 'CSE427 Network Security', 'CSE321 Computer Networks', 'CSE313 Operating System'], du: ['CSE 3205 Information Security', 'CSE 4219 Software Security', 'CSE 4239 Applied Cryptography', 'CSE 4241 Wireless Network Security'] },
        resources: {
            netacad: { name: 'Introduction to Cybersecurity', by: 'Cisco Networking Academy', kind: 'course', access: 'account', url: 'https://www.netacad.com/courses/introduction-to-cybersecurity' },
            hacker: { name: 'Ethical Hacker', by: 'Cisco Networking Academy', kind: 'course', access: 'account', url: 'https://www.netacad.com/courses/ethical-hacker', note: ['A long course. Begin after module 3', 'লম্বা কোর্স। ৩ নম্বর মডিউল শেষ করে শুরু করুন'] },
            thmintro: { name: 'Room: Offensive Security Intro', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/offensivesecurityintro' },
            law: { name: 'সাইবার সুরক্ষা আইন, ২০২৬ (Cyber security act)', by: 'Laws of Bangladesh', kind: 'docs', access: 'free', url: 'https://bdlaws.minlaw.gov.bd/act-1710.html', note: ['The law itself, in Bangla. Laws change, so check for amendments', 'মূল আইনটি, বাংলায় লেখা। আইন বদলায়, তাই নতুন কোনো সংশোধনী এসেছে কি না দেখে নিন'] },
            bandit: { name: 'Bandit wargame', by: 'OverTheWire', kind: 'lab', access: 'free', url: 'https://overthewire.org/wargames/bandit/', note: ['Made for absolute beginners. You connect with SSH', 'একদম নতুনদের জন্য। SSH দিয়ে ঢুকতে হয়'] },
            thmlinux: { name: 'Room: Linux Fundamentals Part 1', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/linuxfundamentalspart1' },
            thmnet: { name: 'Room: What is Networking?', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/whatisnetworking' },
            thmnmap: { name: 'Room: Nmap', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/furthernmap' },
            thmserv: { name: 'Room: Network Services', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/networkservices' },
            nmapbook: { name: 'Nmap Network Scanning (online book)', by: 'Gordon Lyon, Nmap project', kind: 'book', access: 'free', url: 'https://nmap.org/book/toc.html' },
            thmcrypto: { name: 'Room: Encryption, Crypto 101', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/encryptioncrypto101' },
            thmhash: { name: 'Room: Crack the hash', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/crackthehash' },
            owasppw: { name: 'Password Storage Cheat Sheet', by: 'OWASP', kind: 'docs', access: 'free', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html' },
            pico: { name: 'CyLab Security Academy challenges', by: 'Carnegie Mellon University', kind: 'lab', access: 'account', url: 'https://cylabacademy.org/learners.html', note: ['More than 500 challenges, described by the university as a free programme', '৫০০টির বেশি challenge আছে। একটি বিশ্ববিদ্যালয় চালায়, আর তাদের কথায় এটি ফ্রি'] },
            thmvuln: { name: 'Room: Vulnversity', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/vulnversity' },
            kev: { name: 'Known Exploited Vulnerabilities Catalog', by: 'CISA', kind: 'docs', access: 'free', url: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog' },
            thmpriv: { name: 'Room: Linux Privilege Escalation', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/linprivesc' },
            thmkenobi: { name: 'Room: Kenobi', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/kenobi' },
            htb: { name: 'Starting Point', by: 'Hack The Box', kind: 'lab', access: 'mixed', url: 'https://help.hackthebox.com/en/articles/6007919-introduction-to-starting-point', note: ['Each tier has free machines and premium ones. You can move on without the premium ones', 'প্রতিটি tier-এ ফ্রি আর premium, দুই রকম machine আছে। Premium বাদ দিয়েও এগোনো যায়'] },
            nist: { name: 'SP 800-115: Guide to Security Testing and Assessment', by: 'NIST', kind: 'book', access: 'free', url: 'https://csrc.nist.gov/pubs/sp/800/115/final', note: ['From 2008, still a clear description of how a test is planned and reported', '২০০৮ সালের লেখা, তবু পরীক্ষার পরিকল্পনা আর রিপোর্ট কীভাবে করতে হয়, খুব পরিষ্কার করে বলা আছে'] },
            pentestplus: { name: 'PenTest+ (PT0-003)', by: 'CompTIA', kind: 'cert', access: 'paid', url: 'https://www.comptia.org/en/certifications/pentest/', note: ['Paid exam. Its public list of topics is a useful checklist', 'পরীক্ষা দিতে টাকা লাগে। তবে কী কী শিখতে হয় তার তালিকা সবাই দেখতে পারেন, আর তা মিলিয়ে নেওয়ার কাজে লাগে'] },
            oscp: { name: 'PEN-200 and the OSCP+ exam', by: 'OffSec', kind: 'cert', access: 'paid', url: 'https://www.offsec.com/courses/pen-200/', note: ['Well known and expensive. Senior job adverts often name it. Not a first step', 'খুব পরিচিত, দামও বেশি। Senior চাকরির বিজ্ঞাপনে এর নাম দেখা যায়। তবে শুরু করার জন্য এটি নয়'] }
        },
        modules: [
            { id: 'foundations', level: 1, title: ['Risk, law and how attackers think', 'ঝুঁকি, আইন আর আক্রমণকারীর ভাবনা'],
                why: ['Nobody can fix everything. Security work begins by choosing what matters most, and by staying inside the law.', 'একসঙ্গে সবকিছু ঠিক করা কারও পক্ষে সম্ভব নয়। তাই এই কাজের শুরু হলো কোনটি সবচেয়ে জরুরি তা বেছে নেওয়া, আর আইনের মধ্যে থাকা।'],
                plan: [
                { days: 2, text: ['Set up a safe home lab: two virtual machines that see only each other. Take a snapshot. Read the law page and write your own permission rules.', 'বাসায় নিরাপদ একটি ল্যাব বানান: দুটি virtual machine, যারা শুধু একে অন্যকে দেখতে পায়। Snapshot নিয়ে রাখুন। আইনের পেজটি পড়ুন, আর অনুমতি নিয়ে নিজের নিয়ম লিখুন।'] },
                { days: 3, text: ['Study five public breach stories. For each draw entry, spread, damage and the cheapest control that would have stopped it.', 'সত্যিকারের পাঁচটি data চুরির ঘটনা পড়ুন। প্রতিটির জন্য এঁকে দেখান: কীভাবে ঢুকেছে, কীভাবে ছড়িয়েছে, কী ক্ষতি হয়েছে, আর সবচেয়ে কম খরচে কীভাবে ঠেকানো যেত।'] },
                { days: 2, text: ['Do the lab. Then write a risk table for your own phone, laptop and club accounts, and fix the top three.', 'ল্যাবটি করুন। তারপর নিজের ফোন, laptop আর ক্লাবের account-এর ঝুঁকিগুলো একটি টেবিলে লিখুন, আর সবচেয়ে বড় তিনটি ঠিক করুন।'] }],
            build: ['A working isolated lab, with a drawing, snapshots and one page of rules you will follow.', 'বাকি সব থেকে আলাদা করা একটি চালু ল্যাব। সঙ্গে তার ছবি, snapshot আর এক পেজের নিয়ম যা আপনি মেনে চলেন।'],
            done: [
                ['Explain risk as chance times damage with an example', 'উদাহরণ দিয়ে বলতে পারেন, ঝুঁকি মানে কতটা ঘটতে পারে গুণ কতটা ক্ষতি হবে'],
                ['Show that your lab cannot reach other machines', 'দেখাতে পারেন যে আপনার ল্যাব থেকে অন্য কোনো machine-এ যাওয়া যায় না'],
                ['Say exactly what you may test, and where', 'ঠিক কী কী আর কোথায় পরীক্ষা করতে পারেন, বলতে পারেন']],
            concepts: [
                    { name: ['Confidentiality, integrity, availability', 'গোপন থাকা, ঠিক থাকা, দরকারে পাওয়া'], text: ['Only the right people can read it, nobody can secretly change it, and it is there when needed. Every attack breaks at least one of these.', 'যাঁর পড়ার কথা শুধু তিনিই পড়বেন, কেউ চুপচাপ বদলে দিতে পারবেন না, আর দরকারের সময় পাওয়া যাবে। সব আক্রমণ এই তিনটির অন্তত একটি ভাঙে।'] },
                    { name: ['Threat, vulnerability, risk', 'Threat, vulnerability, risk'], text: ['A thief is a threat, an open window is a vulnerability. Risk is how likely the theft is, multiplied by how much it would hurt.', 'চোর হলো threat, খোলা জানালা হলো vulnerability। আর চুরি হওয়ার সম্ভাবনা কতটা ও হলে কত ক্ষতি, এই দুটি মিলে risk।'] },
                    { name: ['Defence in depth', 'একটির পেছনে আরেকটি নিরাপত্তা'], text: ['Any single protection can fail, so put another one behind it.', 'যেকোনো একটি নিরাপত্তা কাজ না-ও করতে পারে। তাই তার পেছনে আরেকটি রাখুন।'] },
                    { name: ['Social engineering', 'Social engineering'], text: ['Tricking a person is often easier than breaking a machine. Fake urgency is the usual sign.', 'অনেক সময় machine ভাঙার চেয়ে মানুষকে ঠকানো সহজ। কেউ অকারণে তাড়া দিলে সাবধান হোন, এটিই সবচেয়ে চেনা লক্ষণ।'] },
                    { name: ['Permission', 'অনুমতি'], text: ['The same command is a job with written permission and may be a crime without it.', 'লিখিত অনুমতি থাকলে যে command আপনার চাকরির কাজ, অনুমতি না থাকলে সেটিই অপরাধ হতে পারে।'] }],
                labs: ['risk-budget'],
                practice: [{ key: 'thmintro', do: ['See one small legal hack from start to finish.', 'আইন মেনে করা ছোট একটি hack শুরু থেকে শেষ পর্যন্ত দেখুন।'] }, { key: 'netacad', do: ['Work through the threats and the ways to protect yourself.', 'কী কী বিপদ আছে আর কীভাবে নিজেকে বাঁচাবেন, একটু একটু করে পড়ুন।'] }, { key: 'law', do: ['Read section 18, on entering a computer system unlawfully.', '১৮ ধারাটি পড়ুন। অনুমতি ছাড়া অন্যের কম্পিউটারে ঢোকা নিয়ে সেখানে লেখা আছে।'] }] },
            { id: 'linux-hardening', level: 1, title: ['Linux, users and file permissions', 'Linux, user আর file permission'],
                why: ['Most servers and most security tools run on Linux. Wrong permissions are one of the first things a tester checks.', 'বেশির ভাগ server আর security tool Linux-এ চলে। তাই পরীক্ষকেরা শুরুতেই দেখেন কোনো permission ভুল দেওয়া আছে কি না।'],
                plan: [
                { days: 4, text: ['OverTheWire Bandit levels 0 to 20. Keep a notebook of every new command with one example.', 'OverTheWire Bandit-এর level 0 থেকে 20 করুন। নতুন প্রতিটি command উদাহরণসহ নিজের খাতায় লিখুন।'] },
                { days: 3, text: ['Users, groups, permissions, SUID, services, logs. Write a script that lists every risky setting on a machine.', 'User, group, permission, SUID, service আর log শিখুন। এমন একটি script লিখুন, যা একটি machine-এর সব ঝুঁকির setting দেখিয়ে দেয়।'] },
                { days: 3, text: ['Do the lab, then harden your own virtual machine: SSH keys, firewall, updates, fewer services. Compare before and after.', 'ল্যাবটি করুন। তারপর নিজের virtual machine আরও নিরাপদ করুন: SSH key, firewall, update আর কম service। আগে কী ছিল আর এখন কী হলো, মিলিয়ে দেখুন।'] }],
            build: ['A hardening script and checklist for a fresh Linux server, tested twice from a clean snapshot.', 'নতুন Linux server নিরাপদ করার একটি script আর একটি তালিকা। নতুন snapshot থেকে দুবার চালিয়ে পরীক্ষা করা।'],
            done: [
                ['Read rwxr-x--- and say who can do what', 'rwxr-x--- দেখে বলতে পারেন কে কী করতে পারেন'],
                ['Find every SUID file and explain the danger', 'সব SUID file খুঁজে বের করতে পারেন, আর বিপদটা কোথায় বলতে পারেন'],
                ['Work a whole day without a mouse on the server', 'সারা দিন mouse ছাড়াই server-এ কাজ করতে পারেন']],
            concepts: [
                    { name: ['Read, write, execute', 'Read, write, execute'], text: ['Each file has three sets of rights: owner, group, everyone else. r is 4, w is 2, x is 1, so 640 means owner 6, group 4, others 0.', 'প্রতিটি file-এ তিন দলের জন্য আলাদা অধিকার থাকে: owner, group আর বাকি সবাই। r=4, w=2, x=1। তাই 640 মানে owner 6, group 4 আর বাকিরা 0।'] },
                    { name: ['root and least privilege', 'root আর যতটুকু দরকার ততটুকু অধিকার'], text: ['root can do anything. Give each person and program only the rights the work needs.', 'root সবকিছু করতে পারে। তাই প্রত্যেক মানুষ আর program-কে শুধু ততটুকু অধিকার দিন, যতটুকু কাজের জন্য লাগে।'] },
                    { name: ['SSH keys', 'SSH key'], text: ['A private key proves who you are. If others can read the file, SSH refuses to use it.', 'Private key প্রমাণ করে আপনি কে। অন্যরা file-টি পড়তে পারলে SSH সেটি ব্যবহারই করে না।'] },
                    { name: ['Hardening', 'Hardening'], text: ['Turn off what is not used, close what is too open, and keep the system updated.', 'যা লাগে না বন্ধ করুন, যা বেশি খোলা তা কমিয়ে দিন, আর সবকিছু update রাখুন।'] }],
                labs: ['harden-server'],
                practice: [{ key: 'bandit', do: ['Play levels 0 to 10. Each one teaches a command.', 'Level 0 থেকে 10 খেলুন। প্রতিটিতে একটি করে command শেখা যায়।'] }, { key: 'thmlinux', do: ['Use a real Linux machine in the browser.', 'Browser-এই সত্যিকারের একটি Linux machine চালান।'] }] },
            { id: 'scanning', level: 1, title: ['Networks, ports and scanning', 'Network, port আর scan'],
                why: ['Every open port is a door. You cannot protect, or test, a door you do not know about.', 'প্রতিটি খোলা port একটি দরজার মতো। যে দরজার কথা জানেনই না, সেটি বাঁচাতেও পারবেন না, পরীক্ষাও করতে পারবেন না।'],
                plan: [
                { days: 3, text: ['TCP, UDP, DNS, HTTP in Wireshark: capture your own traffic and mark every handshake.', 'Wireshark-এ TCP, UDP, DNS আর HTTP দেখুন। নিজের network-এর data ধরুন, আর প্রতিটি handshake চিহ্ন দিয়ে রাখুন।'] },
                { days: 3, text: ['Do the lab, then the Nmap rooms. Scan only your lab. Compare fast, full and service scans.', 'ল্যাবটি করুন, তারপর Nmap-এর room। শুধু নিজের ল্যাব scan করুন। তাড়াতাড়ি scan, পুরো scan আর service scan, তিনটি মিলিয়ে দেখুন।'] },
                { days: 3, text: ['Enumerate SMB, FTP, SSH, web and databases on a weak practice machine. Write what each reveals and how to close it.', 'অনুশীলনের দুর্বল একটি machine-এ SMB, FTP, SSH, web আর database খুঁটিয়ে দেখুন। কোনটি থেকে কী তথ্য বের হয় আর তা কীভাবে বন্ধ করবেন, লিখুন।'] }],
            build: ['A scan report of your own lab: machines, ports, versions, and what should not be open.', 'নিজের ল্যাবের scan নিয়ে একটি রিপোর্ট: কোন কোন machine, কোন port, কোন version, আর কী কী খোলা থাকা উচিত নয়।'],
            done: [
                ['Explain open, closed and filtered from packets', 'Packet দেখে বলতে পারেন port open, closed নাকি filtered, আর কেন'],
                ['List a service’s next three questions', 'কোনো service দেখলে এরপর কোন তিনটি প্রশ্ন করবেন, জানেন'],
                ['Read plain-text passwords in a capture and explain the fix', 'ধরা data-র মধ্যে খোলা password খুঁজে পান, আর কীভাবে ঠিক করবেন বলতে পারেন']],
            concepts: [
                    { name: ['IP address and port', 'IP address আর port'], text: ['The address finds the machine, the port finds the program on it. 22 is SSH, 80 and 443 are the web.', 'Address দেখে বোঝা যায় কোন machine, আর port দেখে বোঝা যায় ভেতরের কোন program। 22 হলো SSH, 80 আর 443 হলো web।'] },
                    { name: ['TCP handshake', 'TCP handshake'], text: ['SYN, SYN-ACK, ACK. A port that answers SYN-ACK is open, RST means closed, silence usually means a firewall.', 'SYN, SYN-ACK, ACK। SYN-ACK এলে port খোলা, RST এলে বন্ধ, আর কোনো উত্তর না এলে মাঝে সাধারণত একটি firewall আছে।'] },
                    { name: ['Enumeration', 'Enumeration'], text: ['After finding a door, ask what stands behind it: which program, which version, which settings.', 'দরজা পেলে জানতে হবে পেছনে কী আছে: কোন program, কোন version আর কী কী setting।'] },
                    { name: ['Plain-text protocols', 'Plain-text protocol'], text: ['Telnet, FTP and HTTP send words as they are. Anyone on the path can read a password. Use SSH, SFTP and HTTPS.', 'Telnet, FTP আর HTTP সবকিছু খোলা লেখায় পাঠায়। তাই মাঝপথে যে কেউ password পড়ে ফেলতে পারেন। এর বদলে SSH, SFTP আর HTTPS ব্যবহার করুন।'] }],
                labs: ['port-scan'],
                practice: [{ key: 'thmnet', do: ['Start here if IP addresses are new to you.', 'IP address কী জানা না থাকলে এখান থেকে শুরু করুন।'] }, { key: 'thmnmap', do: ['Learn the scan types and what each one shows.', 'Scan কত রকম আর কোনটি কী দেখায়, শিখুন।'] }, { key: 'thmserv', do: ['Enumerate SMB, Telnet and FTP on practice machines.', 'অনুশীলনের machine-এ SMB, Telnet আর FTP খুঁটিয়ে দেখুন।'] }, { key: 'nmapbook', do: ['Read the chapters on host discovery and port states.', 'Host খুঁজে বের করা আর port-এর অবস্থা নিয়ে অধ্যায়গুলো পড়ুন।'] }] },
            { id: 'passwords-crypto', level: 2, title: ['Passwords, hashing and encryption', 'Password, hashing আর encryption'],
                why: ['Stolen passwords open more doors than clever tricks. How a site stores them decides how bad a leak is.', 'কঠিন কোনো আক্রমণের চেয়ে চুরি করা password দিয়েই বেশি জায়গায় ঢোকা হয়। আর password চুরি হলে ক্ষতি কতটা হবে, তা নির্ভর করে সাইটটি কীভাবে তা রেখেছিল।'],
                plan: [
                { days: 3, text: ['Do both labs. Then crack your own practice hashes with a word list and measure how much salt and slow hashing help.', 'দুটি ল্যাবই করুন। তারপর word list দিয়ে নিজের অনুশীলনের hash ভাঙুন। Salt আর ধীর hash দিলে কতটা লাভ হয়, মেপে দেখুন।'] },
                { days: 3, text: ['Symmetric and public-key encryption, signatures and certificates. Make your own certificate and read each field.', 'Symmetric আর public-key encryption, signature আর certificate শিখুন। নিজের একটি certificate বানিয়ে প্রতিটি field পড়ুন।'] },
                { days: 3, text: ['Solve 15 beginner crypto challenges on picoCTF. Write a short solution for each.', 'picoCTF-এর শুরুর দিকের ১৫টি crypto challenge করুন। প্রতিটি কীভাবে করলেন, অল্প কথায় লিখুন।'] }],
            build: ['A password policy for a small office, with your own measurements behind each rule.', 'ছোট একটি অফিসের জন্য password-এর নিয়ম। প্রতিটি নিয়মের পেছনে আছে আপনার নিজের মাপা সংখ্যা।'],
            done: [
                ['Never confuse encoding, hashing and encryption', 'Encoding, hashing আর encryption কখনো গুলিয়ে ফেলেন না'],
                ['Explain what a certificate proves and what it does not', 'একটি certificate কী প্রমাণ করে আর কী করে না, বলতে পারেন'],
                ['Choose the right password hash and settings', 'কোন password hash নেবেন আর তার setting কী হবে, ঠিক করতে পারেন']],
            concepts: [
                    { name: ['Hash or encryption?', 'Hash, নাকি encryption?'], text: ['Encryption can be undone with a key. A hash is one way: you can only guess, hash the guess and compare.', 'Key থাকলে encryption খুলে আসল লেখা পাওয়া যায়। Hash থেকে ফেরা যায় না। শুধু একটি password আন্দাজ করে তার hash বানিয়ে মিলিয়ে দেখা যায়।'] },
                    { name: ['Salt', 'Salt'], text: ['A random value added to each password, so equal passwords get different hashes and each account must be attacked separately.', 'প্রতিটি password-এর সঙ্গে জুড়ে দেওয়া একটি random মান। ফলে দুজনের password একই হলেও hash আলাদা হয়, আর প্রতিটি account আলাদা করে ভাঙতে হয়।'] },
                    { name: ['Slow on purpose', 'ইচ্ছা করেই ধীর'], text: ['Argon2id and bcrypt are made slow. A user does not notice, but an attacker making billions of guesses does.', 'Argon2id আর bcrypt ইচ্ছা করেই ধীর বানানো হয়েছে। ব্যবহারকারী তা টেরও পান না, কিন্তু যিনি কোটি কোটি password আন্দাজ করছেন তিনি আটকে যান।'] },
                    { name: ['Public and private keys', 'Public আর private key'], text: ['What one key locks, only the other opens. HTTPS uses this to agree on a shared secret and to prove the site is genuine.', 'একটি key দিয়ে বন্ধ করলে শুধু অন্য key-টি দিয়ে খোলা যায়। HTTPS এভাবেই একটি গোপন key ঠিক করে নেয়, আর প্রমাণ করে সাইটটি আসল।'] }],
                labs: ['crack-time', 'xor-note'],
                practice: [{ key: 'thmhash', do: ['Crack weak practice hashes and see which types fall fast.', 'অনুশীলনের দুর্বল hash ভাঙুন, আর দেখুন কোন ধরনেরটি তাড়াতাড়ি ভাঙে।'] }, { key: 'thmcrypto', do: ['Learn RSA, keys and SSH login step by step.', 'RSA, key আর SSH login একটু একটু করে শিখুন।'] }, { key: 'owasppw', do: ['Read which hash settings a site should use today.', 'এখন সাইটে কোন hash setting ব্যবহার করা উচিত, পড়ুন।'] }, { key: 'pico', do: ['Choose the cryptography challenges, easiest first.', 'Cryptography বেছে নিন, আর সহজ challenge দিয়ে শুরু করুন।'] }] },
            { id: 'vulnerabilities', level: 2, title: ['Find and rank vulnerabilities', 'দুর্বলতা খোঁজা, আর কোনটি আগে ঠিক করবেন'],
                why: ['A scanner can list hundreds of problems in one hour. The skill is knowing which three to fix today.', 'Scanner এক ঘণ্টাতেই শত শত সমস্যার তালিকা দিতে পারে। আসল দক্ষতা হলো বোঝা, আজ কোন তিনটি ঠিক করতেই হবে।'],
                plan: [
                { days: 3, text: ['Run a vulnerability scanner in your lab. Check ten findings by hand and mark the false ones.', 'নিজের ল্যাবে একটি vulnerability scanner চালান। দশটি ফল হাতে মিলিয়ে দেখুন, আর যেগুলো ভুল সেগুলো চিহ্ন দিন।'] },
                { days: 2, text: ['Do the lab. Score three findings with CVSS and change the order using exposure and known exploitation.', 'ল্যাবটি করুন। তিনটি সমস্যায় CVSS score দিন। তারপর বাইরে থেকে পৌঁছানো যায় কি না আর সত্যিই আক্রমণ চলছে কি না দেখে ক্রম বদলান।'] },
                { days: 3, text: ['Active Directory basics in a free practice room: users, groups, tickets, common weak settings and their fixes.', 'ফ্রি অনুশীলনের room-এ Active Directory-র শুরুটা শিখুন: user, group আর ticket। সবচেয়ে বেশি দেখা যায় এমন দুর্বল setting আর তা ঠিক করার উপায়ও শিখুন।'] }],
            build: ['A monthly patch plan for ten made-up servers: what today, what this week, what can wait, and why.', 'দশটি কাল্পনিক server-এর জন্য মাসের patch পরিকল্পনা: কোনটি আজ, কোনটি এই সপ্তাহে, কোনটি পরে, আর কেন।'],
            done: [
                ['Explain why a 9.8 may wait and a 7.5 may not', '৯.৮ score-এর একটি সমস্যা কেন অপেক্ষা করতে পারে আর ৭.৫-এর একটি পারে না, বলতে পারেন'],
                ['Prove or reject a scanner finding by hand', 'Scanner যা বলছে তা ঠিক না ভুল, হাতে দেখে বলতে পারেন'],
                ['Look up a CVE and read the vendor’s advice', 'CVE খুঁজে নির্মাতা কী করতে বলেছেন, পড়তে পারেন']],
            concepts: [
                    { name: ['CVE and CVSS', 'CVE আর CVSS'], text: ['A CVE is the public number of a known weakness. CVSS scores how severe it could be, from 0 to 10. It does not know your network.', 'CVE হলো জানা একটি দুর্বলতার নম্বর, যা সবাই ব্যবহার করেন। CVSS ০ থেকে ১০-এর মধ্যে বলে সেটি কতটা গুরুতর হতে পারে। তবে আপনার network কেমন, তা সে জানে না।'] },
                    { name: ['Exposure', 'বাইরে থেকে পৌঁছানো যায় কি না'], text: ['A medium problem on the public internet can matter more than a severe one on a machine nobody can reach.', 'Internet থেকে পৌঁছানো যায় এমন machine-এ মাঝারি একটি সমস্যাও বেশি জরুরি হতে পারে। যেখানে কেউ পৌঁছাতেই পারেন না, সেখানে বড় সমস্যাও অপেক্ষা করতে পারে।'] },
                    { name: ['Known exploitation', 'সত্যিই আক্রমণ চলছে কি না'], text: ['If criminals already use a weakness, it goes to the top. The CISA catalogue lists such cases.', 'অপরাধীরা যে দুর্বলতা এখনই কাজে লাগাচ্ছে, সেটি সবার আগে ঠিক করুন। CISA-র একটি তালিকায় এগুলো লেখা থাকে।'] },
                    { name: ['False positives', 'False positive'], text: ['A scanner often guesses from a version number. Check by hand before you raise an alarm.', 'Scanner অনেক সময় শুধু version নম্বর দেখে আন্দাজ করে। তাই কাউকে জানানোর আগে হাতে দেখে নিন।'] }],
                labs: ['fix-first'],
                practice: [{ key: 'kev', do: ['Search for software you use yourself and read one entry.', 'আপনি ব্যবহার করেন এমন একটি software খুঁজুন, আর একটি লেখা পড়ুন।'] }, { key: 'thmvuln', do: ['Scan, find a weak upload form and use it on a practice server.', 'অনুশীলনের একটি server scan করুন, দুর্বল একটি upload form খুঁজুন, আর সেটি দিয়ে ঢুকুন।'] }] },
            { id: 'foothold', level: 3, title: ['From a small foothold to root, and back', 'সাধারণ user থেকে root, তারপর ঠিক করা'],
                why: ['Attackers rarely start as root. A single careless setting lets them climb, so you must learn to see that setting.', 'আক্রমণকারী শুরুতে সাধারণত root থাকেন না। কোনো একটি অসাবধান setting তাঁকে ওপরে উঠতে দেয়। তাই সেই setting চিনতে শিখতে হবে।'],
                plan: [
                { days: 4, text: ['Do the lab. Then the Linux privilege-escalation rooms: SUID, sudo, cron, PATH, capabilities. After each, write the fix.', 'ল্যাবটি করুন। তারপর Linux privilege escalation-এর room করুন: SUID, sudo, cron, PATH আর capability। প্রতিটির পর লিখুন কীভাবে ঠিক করতে হয়।'] },
                { days: 4, text: ['Solve four beginner machines on a practice platform. Try 45 minutes alone before any hint.', 'অনুশীলনের platform-এ নতুনদের জন্য চারটি machine করুন। ইঙ্গিত দেখার আগে ৪৫ মিনিট একা চেষ্টা করুন।'] },
                { days: 4, text: ['Two more machines, then Windows basics: services, permissions, tokens. Keep every command and output as evidence.', 'আরও দুটি machine করুন, তারপর Windows-এর শুরুটা শিখুন: service, permission আর token। প্রতিটি command আর তার output প্রমাণ হিসেবে রেখে দিন।'] }],
            build: ['Six machine write-ups: path, proof, root cause and fix. Publish only where the platform allows it.', 'ছয়টি machine নিয়ে লেখা: কোন পথে ঢুকলেন, প্রমাণ কী, আসল কারণ কী আর কীভাবে ঠিক করা যায়। Platform অনুমতি দিলে তবেই প্রকাশ করুন।'],
            done: [
                ['Go from a normal user to root in a practice machine and close the hole', 'অনুশীলনের machine-এ সাধারণ user থেকে root হতে পারেন, তারপর সেই ফাঁক বন্ধও করতে পারেন'],
                ['Work with a checklist, not with luck', 'ভাগ্যের ওপর ছাড়েন না, একটি তালিকা ধরে কাজ করেন'],
                ['Leave the machine as you found it', 'Machine-টি যেমন পেয়েছিলেন, কাজ শেষে তেমনই রেখে আসেন']],
            concepts: [
                    { name: ['Exploit and payload', 'Exploit আর payload'], text: ['The exploit opens the door, the payload is what runs after that. Testers use a harmless payload, such as printing a user name.', 'Exploit দরজাটি খোলে, আর payload হলো তারপর যা চলে। পরীক্ষকেরা এমন payload নেন যাতে ক্ষতি হয় না, যেমন শুধু user-এর নাম দেখানো।'] },
                    { name: ['Privilege escalation', 'Privilege escalation'], text: ['Moving from a normal user to an administrator, usually through a wrong permission, an old program or a reused password.', 'সাধারণ user থেকে administrator হয়ে যাওয়া। এর কারণ সাধারণত ভুল permission, পুরোনো program বা একই password অনেক জায়গায় ব্যবহার করা।'] },
                    { name: ['Scheduled jobs', 'সময় ধরে চলা কাজ'], text: ['cron starts programs by the clock. If root runs a file that everyone can edit, everyone is root.', 'cron সময় ধরে program চালায়। root যে file চালায় তা যদি সবাই বদলাতে পারেন, তাহলে সবাই root হয়ে যেতে পারেন।'] },
                    { name: ['Clean up', 'পরীক্ষা শেষে গুছিয়ে রাখা'], text: ['Remove every test file and account you added, and list them in the report.', 'পরীক্ষার সময় যত file আর account যোগ করেছেন, সব মুছে দিন, আর রিপোর্টে তালিকা দিন।'] }],
                labs: ['root-script'],
                practice: [{ key: 'thmpriv', do: ['Practise the common ways up, one by one.', 'ওপরে ওঠার চেনা উপায়গুলো একটি একটি করে অনুশীলন করুন।'] }, { key: 'thmkenobi', do: ['Join scanning, access and escalation on one machine.', 'একটি machine-এই scan করা, ঢোকা আর root হওয়া, সব একসঙ্গে করুন।'] }, { key: 'htb', do: ['Do the free Tier 0 machines next.', 'এরপর Tier 0-এর ফ্রি machine-গুলো করুন।'] }, { key: 'hacker', do: ['Follow a full course with labs of its own.', 'নিজের ল্যাবসহ পুরো একটি কোর্স করুন।'] }] },
            { id: 'engagement', level: 3, title: ['Run a full test and report it', 'পুরো একটি পরীক্ষা চালানো, আর তার রিপোর্ট লেখা'],
                why: ['The client keeps only the report. If they cannot act on it, the test was wasted.', 'Client-এর হাতে থাকে শুধু রিপোর্টটি। সেটি পড়ে কিছু করতে না পারলে পুরো পরীক্ষাটাই বৃথা।'],
                plan: [
                { days: 2, text: ['Write rules of engagement for your lab: scope, times, contacts, forbidden actions, stop rule.', 'নিজের ল্যাবের জন্য পরীক্ষার নিয়মগুলো লিখুন: কী কী পরীক্ষা করা যাবে, কখন, কাকে ফোন করবেন, কী করা নিষেধ আর কখন থামবেন।'] },
                { days: 2, text: ['Do the lab on attack paths. Then draw the paths in your own lab and find the one fix that cuts most of them.', 'Attack path-এর ল্যাবটি করুন। তারপর নিজের ল্যাবের পথগুলো আঁকুন, আর খুঁজে বের করুন কোন একটি জিনিস ঠিক করলে সবচেয়ে বেশি পথ বন্ধ হয়।'] },
                { days: 5, text: ['Run the final project as a full test: scan, two safe proofs, five-page report, fixes, retest.', 'শেষ project-টি সত্যিকারের পরীক্ষার মতো করে করুন: scan, দুটি নিরাপদ প্রমাণ, পাঁচ পেজের রিপোর্ট, ঠিক করা, আর আবার পরীক্ষা।'] },
                { days: 2, text: ['Present it twice: five minutes for a manager, fifteen for an engineer. Compare your skills with one certificate outline.', 'দুবার বুঝিয়ে বলুন: manager-এর জন্য পাঁচ মিনিট, engineer-এর জন্য পনেরো। তারপর একটি certificate-এর বিষয়ের তালিকার সঙ্গে নিজেকে মিলিয়ে দেখুন।'] }],
            build: ['A complete test report of your own lab with a retest page, names of real people and places left out.', 'নিজের ল্যাবের পুরো একটি পরীক্ষার রিপোর্ট, ঠিক করার পর আবার পরীক্ষার পেজসহ। তাতে সত্যিকারের কোনো মানুষ বা জায়গার নাম নেই।'],
            done: [
                ['Refuse work without written permission', 'লিখিত অনুমতি না থাকলে কাজ নেন না'],
                ['Write a finding a developer can fix without calling you', 'এমনভাবে সমস্যা লেখেন, যাতে developer আপনাকে ফোন না করেই ঠিক করতে পারেন'],
                ['Name the one fix that removes the most risk', 'কোন একটি জিনিস ঠিক করলে ঝুঁকি সবচেয়ে বেশি কমে, বলতে পারেন']],
            concepts: [
                    { name: ['Rules of engagement', 'Rules of engagement'], text: ['A signed paper with scope, dates, contacts and forbidden tests. Agree what happens if a server goes down.', 'সই করা একটি কাগজ, যাতে লেখা থাকে কী কী পরীক্ষা করা যাবে, কোন তারিখে, কাকে ফোন করতে হবে আর কী করা নিষেধ। Server বন্ধ হয়ে গেলে কী হবে, তা-ও ঠিক করে নিন।'] },
                    { name: ['Notes and evidence', 'নোট আর প্রমাণ'], text: ['Write the time, the command and the result as you go. You will not remember it later.', 'কাজ করতে করতেই সময়, command আর ফল লিখে রাখুন। পরে মনে থাকবে না।'] },
                    { name: ['Two readers', 'দুই রকম পাঠক'], text: ['One page in plain words for the manager, and exact steps and fixes for the engineer.', 'Manager-এর জন্য সহজ ভাষায় এক পেজ। আর engineer-এর জন্য প্রতিটি ধাপ, আর কীভাবে ঠিক করতে হবে।'] },
                    { name: ['Retest', 'Retest'], text: ['A finding is closed only after you try the same attack again and it fails.', 'ঠিক করার পর আবার পরীক্ষা'] }],
                labs: ['attack-paths'],
                practice: [{ key: 'nist', do: ['Read the parts on planning and on activities after testing.', 'পরিকল্পনা আর পরীক্ষা শেষে কী কী করতে হয়, সেই অংশগুলো পড়ুন।'] }, { key: 'pentestplus', do: ['Use its free topic list to find your gaps.', 'বিষয়ের তালিকাটি সবাই দেখতে পারেন। তা দেখে বুঝে নিন আপনার কী কী শেখা বাকি।'] }, { key: 'oscp', do: ['Look at it only after many practice machines.', 'আগে অনেকগুলো অনুশীলনের machine শেষ করুন, তারপর এটি দেখুন।'] }] }
        ],
        project: ['Build a home lab with two virtual machines that only see each other: Kali Linux and one deliberately weak machine. Scan it, prove two weaknesses safely, fix both, and scan again. Publish a five-page report with scope, findings, proof, fixes and the retest result.', 'নিজের কম্পিউটারে দুটি virtual machine বানান, যারা শুধু একে অন্যকে দেখতে পায়: একটি Kali Linux, অন্যটি ইচ্ছা করে দুর্বল রাখা একটি machine। Scan করুন, কারও ক্ষতি না করে দুটি দুর্বলতা প্রমাণ করুন, দুটিই ঠিক করুন, আর আবার scan করুন। পাঁচ পেজের একটি রিপোর্ট প্রকাশ করুন, যাতে আছে কী পরীক্ষা করার কথা ছিল, কী পেলেন, প্রমাণ, কীভাবে ঠিক করলেন আর আবার পরীক্ষার ফল।'],
        questions: [
            { q: ['What is the difference between a vulnerability assessment and a penetration test?', 'Vulnerability assessment আর penetration test-এর মধ্যে তফাত কী?'], a: ['An assessment looks widely and lists known weaknesses. A penetration test goes deeper: it proves which weaknesses can really be used, alone or together, within an agreed scope.', 'Assessment অনেক কিছু দেখে, আর জানা দুর্বলতার একটি তালিকা দেয়। Penetration test আরও ভেতরে যায়। যতটুকুর অনুমতি আছে তার মধ্যে প্রমাণ করে কোন দুর্বলতা একা বা কয়েকটি মিলে সত্যিই কাজে লাগানো যায়।'] },
            { q: ['A port shows as filtered. What does that tell you?', 'একটি port “filtered” দেখাচ্ছে। এ থেকে কী বোঝা যায়?'], a: ['The scanner got no clear answer, usually because a firewall dropped the packet. The port may be open or closed behind it. A closed port, by contrast, answers with a reset.', 'Scanner পরিষ্কার উত্তর পায়নি, সাধারণত মাঝের firewall packet ফেলে দেয় বলে। পেছনে port খোলা থাকতে পারে, বন্ধও থাকতে পারে। Port শুধু বন্ধ হলে কিন্তু একটি reset পাঠিয়ে উত্তর দিত।'] },
            { q: ['Why is a fast hash such as MD5 or plain SHA-256 a poor choice for passwords?', 'Password রাখতে MD5 বা সাধারণ SHA-256-এর মতো দ্রুত hash কেন ভালো নয়?'], a: ['Speed helps the attacker, who can try billions of guesses a second on stolen hashes. A password hash should be salted and slow, such as Argon2id or bcrypt.', 'দ্রুত হলে লাভ আক্রমণকারীর। চুরি করা hash নিয়ে তিনি সেকেন্ডে শত শত কোটি password আন্দাজ করে দেখতে পারেন। তাই password-এর জন্য লাগে salt-সহ ধীর একটি hash, যেমন Argon2id বা bcrypt।'] },
            { q: ['During a test you find signs that a real attacker is already inside. What do you do?', 'পরীক্ষার সময় দেখলেন সত্যিকারের একজন আক্রমণকারী আগেই ভেতরে ঢুকে আছেন। কী করবেন?'], a: ['Stop testing, change nothing, note the time and what I saw, and call the emergency contact in the agreement at once. The client then decides about incident response.', 'পরীক্ষা থামাব, আর কিছুই বদলাব না। কখন কী দেখেছি লিখে রাখব। চুক্তিতে জরুরি যোগাযোগের যে নম্বর আছে, তাতে সঙ্গে সঙ্গে ফোন করব। এরপর কী করা হবে, সেই সিদ্ধান্ত client নেবেন।'] },
            { q: ['A finding has CVSS 9.8, but the machine is switched off from every network. How urgent is it?', 'একটি সমস্যার CVSS 9.8, কিন্তু machine-টি কোনো network-এ যুক্ত নয়। এটি কতটা জরুরি?'], a: ['Less urgent than the score suggests, because nobody can reach it now. I would record it, and require the fix before the machine is ever connected again.', 'Score দেখে যতটা মনে হয় ততটা নয়, কারণ এখন কেউ সেখানে পৌঁছাতে পারেন না। তবে আমি এটি লিখে রাখব। Machine-টি আবার network-এ জোড়ার আগে এটি ঠিক করতেই হবে।'] }
        ],
        labs: [
        { id: 'risk-budget', type: 'studio', minutes: 8, title: ['Spend a small security budget', 'অল্প টাকায় নিরাপত্তা'],
                goal: ['A made-up clinic has 90 points to spend on security this year. Choose the protections and watch the four risks move on the map. The costs and effects are invented for practice.', 'একটি কাল্পনিক clinic এ বছর নিরাপত্তার জন্য ৯০ point খরচ করতে পারবে। কী কী নেবেন ঠিক করুন, আর মানচিত্রে দেখুন চারটি ঝুঁকি কীভাবে সরে। খরচ আর ফল অনুশীলনের জন্য বানানো।'],
                learn: ['Risk = likelihood × impact. Some protections make an event rarer, others make it hurt less. You need both kinds.', 'ঝুঁকি = কতটা ঘটতে পারে × কতটা ক্ষতি হবে। কিছু ব্যবস্থায় ঘটনা ঘটার সম্ভাবনা কমে, কিছুতে ক্ষতি কমে। দুই রকমই লাগে।'],
                controls: [
                    { id: 'mfa', label: ['Login with a second step, MFA (20)', 'Login-এ দ্বিতীয় ধাপ, MFA (২০)'], type: 'check' }, { id: 'backup', label: ['Offline backups, tested (25)', 'Offline backup, আর তা পরীক্ষা করা (২৫)'], type: 'check' },
                    { id: 'patch', label: ['Regular updates (20)', 'সময়মতো update (২০)'], type: 'check' }, { id: 'encrypt', label: ['Encrypted laptops (20)', 'Laptop encrypt করা (২০)'], type: 'check' },
                    { id: 'training', label: ['Staff training (15)', 'কর্মীদের প্রশিক্ষণ (১৫)'], type: 'check' }, { id: 'box', label: ['Expensive new firewall (60)', 'দামি নতুন firewall (৬০)'], type: 'check' },
                    { id: 'rest', label: ['The risk that is left', 'যে ঝুঁকিটুকু থেকে গেল'], type: 'select', options: [{ id: 'silent', text: ['Say nothing about it', 'কাউকে কিছু না বলা'] }, { id: 'owner', text: ['Write it down with an owner and a review date', 'কে দায়িত্ব নেবেন আর কবে আবার দেখা হবে, লিখে রাখা'] }] }],
                view: (v, p) => {
                    const r = riskNow(v), n = 46, x = l => 60 + (l - 1) * n, y = i => 20 + (5 - i) * n;
                    let s = '';
                    for (let l = 1; l <= 5; l++) for (let i = 1; i <= 5; i++) s += `<rect x="${x(l)}" y="${y(i)}" width="${n - 2}" height="${n - 2}" rx="4" fill="${l * i >= 15 ? '#d65a4a' : l * i >= 8 ? '#e0a63a' : '#4fa777'}" opacity="0.38"/>`;
                    const place = {};
                    r.list.forEach((k, j) => {
                        const ox = x(k.l) + 22, oy = y(k.i) + 22, key = k.l2 + '-' + k.i2, c = place[key] = (place[key] || 0) + 1, nx = x(k.l2) + (c === 1 ? 14 : 32), ny = y(k.i2) + (j % 2 ? 31 : 14);
                        if (k.score !== k.l * k.i) s += `<path d="M${ox} ${oy}L${nx} ${ny}" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="4 4" opacity=".6"/>`;
                        s += `<circle cx="${nx}" cy="${ny}" r="11" fill="var(--ink)"/><text x="${nx}" y="${ny + 4.5}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--card)">${j + 1}</text>`;
                    });
                    s += `<text x="175" y="272" text-anchor="middle" font-size="13" fill="var(--ink)">${p(['Likelihood →', 'ঘটার সম্ভাবনা →'])}</text><text transform="translate(40 135) rotate(-90)" text-anchor="middle" font-size="13" fill="var(--ink)">${p(['Impact →', 'ক্ষতি →'])}</text>`;
                    const list = r.list.map((k, j) => `<li style="margin:.35rem 0"><b>${j + 1}. ${p(k.name)}</b><br>${k.l2} × ${k.i2} = ${k.score}${k.score !== k.l * k.i ? ` (${p(['was', 'আগে'])} ${k.l * k.i})` : ''}</li>`).join(''), over = r.cost > 90;
                    return `<div style="display:flex;flex-wrap:wrap;gap:1rem;align-items:center"><svg viewBox="22 14 270 265" style="flex:1 1 230px;max-width:330px" role="img" aria-label="${p(['Risk map', 'ঝুঁকির মানচিত্র'])}">${s}</svg><div style="flex:1 1 180px"><ul style="list-style:none;margin:0;padding:0;line-height:1.4">${list}</ul><div style="height:12px;border-radius:6px;background:var(--line);margin-top:.8rem;overflow:hidden"><div style="height:100%;width:${Math.min(100, r.cost / 0.9)}%;background:${over ? '#d65a4a' : 'var(--accent)'}"></div></div><p style="margin:.3rem 0"><b>${p(['Spent', 'খরচ'])} ${r.cost} / 90${over ? ' · ' + p(['over budget', 'বাজেটের বেশি']) : ''}</b></p></div></div>`;
                },
                tasks: [
                    { text: ['Stay within 90 points and get every risk out of the red (below 15)', '৯০ point-এর মধ্যে থেকেই সব ঝুঁকি লাল ঘর থেকে সরান (১৫-র নিচে আনুন)'], hint: ['Look for the protection that helps two risks at once.', 'খুঁজুন, কোন ব্যবস্থা একসঙ্গে দুটি ঝুঁকি কমায়।'], check: v => { const r = riskNow(v); return r.cost <= 90 && r.list.every(k => k.score < 15); } },
                    { text: ['Bring every risk down to 5 or less, still within 90', '৯০-এর মধ্যেই প্রতিটি ঝুঁকি ৫ বা তার নিচে আনুন'], hint: ['The most expensive item is not the most useful. Give each risk its own best protection.', 'সবচেয়ে দামি জিনিসটিই সবচেয়ে কাজের নয়। কোন ঝুঁকিতে কোনটি কাজে লাগে, মিলিয়ে নিন।'], check: v => { const r = riskNow(v); return r.cost <= 90 && r.list.every(k => k.score <= 5); } },
                    { text: ['No risk is zero. Decide how to treat what is left', 'কোনো ঝুঁকিই একেবারে শূন্য হয় না। যা থেকে গেল, তা নিয়ে কী করবেন ঠিক করুন'], hint: ['Someone has to know about it and look again later.', 'কাউকে তো বিষয়টি জানতে হবে, আর পরে আবার দেখতেও হবে।'], check: v => v.rest === 'owner' }],
                solution: { mfa: true, backup: true, patch: true, encrypt: true, training: false, box: false, rest: 'owner' },
                after: ['Four cheap habits did more than one costly box. The risk that stays is called residual risk, and a named person must accept it.', 'একটি দামি যন্ত্রের চেয়ে কম খরচের চারটি অভ্যাসে বেশি কাজ হলো। যে ঝুঁকিটুকু থেকে যায় তাকে বলে residual risk। একজন মানুষকে তা জেনে মেনে নিতে হয়, আর দায়িত্ব নিতে হয়।'] },
        { id: 'harden-server', type: 'terminal', minutes: 12, title: ['Lock down a careless server', 'অসাবধান একটি server নিরাপদ করুন'],
                goal: ['A made-up school gave you its web server to clean up before it goes online. Four settings are too open. Type audit at any time to see what is still wrong.', 'একটি কাল্পনিক স্কুল online-এ যাওয়ার আগে তাদের web server আপনাকে ঠিক করতে দিয়েছে। চারটি setting বেশি খোলা। আর কী বাকি আছে, যেকোনো সময় audit লিখে দেখে নিন।'],
                learn: ['Three digits: owner, group, everyone else. Add 4 to read, 2 to write, 1 to run. A last digit of 0 shuts out strangers.', 'তিনটি সংখ্যা: owner, group আর বাকি সবাই। পড়া ৪, লেখা ২, চালানো ১, যেগুলো দেবেন যোগ করুন। শেষ সংখ্যাটি 0 হলে বাইরের কেউ কিছুই করতে পারেন না।'],
                user: 'admin', home: '/home/admin',
                files: {
                    '/srv/school/index.html': '<h1>School</h1>\n', '/srv/school/deploy.sh': { text: '#!/bin/sh\necho copying site\n', mode: '777' }, '/srv/school/.env': { text: 'DB_USER=school\nDB_PASSWORD=practice-only-4471\n', mode: '644' },
                    '/home/admin/.ssh/id_ed25519': { text: '-----PRACTICE PRIVATE KEY (not real)-----\n', mode: '644' }, '/etc/ssh/sshd_config': 'Port 22\nPermitRootLogin yes\nPasswordAuthentication yes\nPubkeyAuthentication yes\n'
                },
                commands: {
                    sed,
                    audit: (a, ctx) => {
                        const d = p => ctx.mode(p).slice(-3).split('').map(Number), t = ctx.read('/etc/ssh/sshd_config') || '', line = (good, name, bad) => `[${good ? ' OK ' : 'OPEN'}] ${name}${good ? '' : ': ' + bad}`;
                        return [line(!(d('/srv/school/deploy.sh')[2] & 2), 'deploy.sh', 'anyone can change a script that runs on this server'), line(d('/srv/school/.env')[2] === 0, '.env', 'anyone can read the database password'), line(d('/home/admin/.ssh/id_ed25519')[1] + d('/home/admin/.ssh/id_ed25519')[2] === 0, 'private key', 'other users can read it, SSH will refuse it'), line(/^PermitRootLogin no$/m.test(t), 'root login over SSH', 'attackers guess the root password first')].join('\n');
                    }
                },
                tasks: [
                    { text: ['Find the file in /srv that everyone may change (mode 777)', '/srv-এর ভেতরে এমন file খুঁজুন, যা সবাই বদলাতে পারেন (mode 777)'], hint: ['find /srv -perm 777', 'find /srv -perm 777'], check: c => c.cmd.startsWith('find') && c.out.trim() === '/srv/school/deploy.sh' },
                    { text: ['Let only the owner change deploy.sh; it must still run', 'deploy.sh যেন শুধু owner বদলাতে পারেন, তবে file-টি যেন চলে'], hint: ['Owner 7, and no 2 in the other digits. For example 750.', 'Owner হবে 7, আর বাকি দুই সংখ্যায় লেখার 2 থাকবে না। যেমন 750।'], check: c => { const m = [...c.mode('/srv/school/deploy.sh').slice(-3)].map(Number); return m[0] === 7 && !(m[1] & 2) && !(m[2] & 2); } },
                    { text: ['A hidden file holds the database password. Close it to strangers', 'একটি লুকানো file-এ database-এর password আছে। সেটি বাইরের সবার জন্য বন্ধ করুন'], hint: ['Hidden names start with a dot: ls -la /srv/school. Then chmod with a last digit of 0.', 'লুকানো file-এর নাম dot দিয়ে শুরু হয়: ls -la /srv/school। তারপর chmod দিন, শেষ সংখ্যা 0।'], check: c => { const m = [...c.mode('/srv/school/.env').slice(-3)].map(Number); return m[2] === 0 && m[0] >= 4; } },
                    { text: ['Make the private key readable by its owner alone', 'Private key যেন শুধু owner পড়তে পারেন'], hint: ['chmod 600 ~/.ssh/id_ed25519', 'chmod 600 ~/.ssh/id_ed25519'], check: c => ['600', '400'].includes(c.mode('/home/admin/.ssh/id_ed25519').slice(-3)) },
                    { text: ['Stop root from logging in over SSH', 'SSH দিয়ে root হয়ে login করা বন্ধ করুন'], hint: ["sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config", "sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config"], check: c => /^PermitRootLogin no$/m.test(c.read('/etc/ssh/sshd_config') || '') },
                    { text: ['Run audit and see four OKs', 'audit চালান, আর চারটি OK দেখুন'], hint: ['Type audit. It names what is still open.', 'audit লিখুন। কোনটি এখনো খোলা, বলে দেবে।'], check: c => c.cmd === 'audit' && !c.out.includes('OPEN') }],
                solution: ['find /srv -perm 777', 'ls -la /srv/school', 'chmod 750 /srv/school/deploy.sh', 'chmod 640 /srv/school/.env', 'chmod 600 ~/.ssh/id_ed25519', "sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config", 'audit'],
                after: ['On a real server, restart SSH after editing its settings, and keep your current session open until a new login works. Then turn off password login and use keys only.', 'আসল server-এ setting বদলালে SSH restart করতে হয়। আর নতুন করে login করা যাচ্ছে, এটা না দেখা পর্যন্ত পুরোনো session বন্ধ করবেন না। এরপর password দিয়ে login বন্ধ করুন, শুধু key রাখুন।'] },
        { id: 'port-scan', type: 'terminal', minutes: 15, title: ['Scan a practice network', 'অনুশীলনের একটি network scan করুন'],
                goal: ['Meghna Books, a made-up company, signed a permission letter for its small network. Read the scope, find the machines, and pick out the weakest door. The nmap here is a copy that never leaves your page.', 'Meghna Books নামে একটি কাল্পনিক কোম্পানি তাদের ছোট network পরীক্ষা করার অনুমতিপত্রে সই করেছে। কী কী পরীক্ষা করা যাবে পড়ুন, machine-গুলো খুঁজুন, আর সবচেয়ে দুর্বল দরজাটি বের করুন। এখানকার nmap আসলটির মতো করে বানানো, আপনার পেজের বাইরে কোথাও যায় না।'],
                learn: ['nmap -sn finds machines, nmap -sV names the programs behind the ports, and -p- checks all 65,535 ports instead of the usual 1,000.', 'nmap -sn দিলে কোন কোন machine আছে জানা যায়। nmap -sV বলে দেয় port-এর পেছনে কোন program। আর -p- দিলে সাধারণ ১,০০০টির বদলে সব ৬৫,৫৩৫টি port দেখে।'],
                files: { 'scope.txt': 'PERMISSION LETTER (practice)\nALLOWED:     10.20.30.0/24\nNOT ALLOWED: 10.20.30.1  (router, owned by the internet provider)\nTests: scanning only. No password guessing.\n' },
                state: { closed: [] },
                commands: {
                    nmap,
                    ufw: (a, ctx) => { const m = a.join(' ').match(/^deny (\d+)(\/tcp)?$/); if (!m) return 'Use: ufw deny PORT'; ctx.state.closed.push(Number(m[1])); return `Rule added on files.meghna.example: port ${m[1]} is now blocked from outside.`; }
                },
                tasks: [
                    { text: ['Read the permission letter', 'অনুমতিপত্রটি পড়ুন'], hint: ['cat scope.txt', 'cat scope.txt'], check: c => c.out.includes('NOT ALLOWED') },
                    { text: ['Find which machines are up in 10.20.30.0/24, leaving out the forbidden address', '10.20.30.0/24-এ কোন কোন machine চালু আছে খুঁজুন, তবে নিষেধ করা ঠিকানাটি বাদ দিয়ে'], hint: ['nmap -sn 10.20.30.0/24 --exclude THE_ADDRESS', 'nmap -sn 10.20.30.0/24 --exclude আর সেই ঠিকানাটি'], check: c => c.out.includes('2 hosts up') },
                    { text: ['See the program versions on files.meghna.example', 'files.meghna.example-এ কোন program-এর কোন version চলছে, দেখুন'], hint: ['nmap -sV and its address, which ends in .20', 'nmap -sV, তারপর তার ঠিকানা, যার শেষে .20'], check: c => c.out.includes('telnetd') },
                    { text: ['The same machine hides a service on an unusual port. Submit that port number', 'একই machine-এ একটি service এমন port-এ লুকিয়ে আছে, যেখানে সাধারণত থাকে না। Port নম্বরটি submit করুন'], hint: ['Scan again with -sV -p- and type: submit NUMBER', '-sV -p- দিয়ে আবার scan করুন, তারপর লিখুন: submit আর নম্বরটি'], check: c => c.answer === '8081' },
                    { text: ['Submit the port of the remote-login service that sends passwords unprotected', 'দূর থেকে login করার একটি service password খোলা লেখায় পাঠায়। তার port submit করুন'], hint: ['SSH protects the login. Which older service does the same job without protection?', 'SSH-এ login নিরাপদ থাকে। কোন পুরোনো service একই কাজ করে, কিন্তু নিরাপদ নয়?'], check: c => c.answer === '23' },
                    { text: ['The owner asks you to help. Block that port and prove it with a new scan', 'মালিক সাহায্য চাইলেন। Port-টি বন্ধ করুন, আর নতুন scan দিয়ে দেখান যে বন্ধ হয়েছে'], hint: ['ufw deny PORT, then scan the machine again.', 'ufw deny PORT লিখুন, তারপর machine-টি আবার scan করুন।'], check: c => /nmap/.test(c.cmd) && /23\/tcp\s+filtered/.test(c.out) }],
                solution: ['cat scope.txt', 'nmap -sn 10.20.30.0/24 --exclude 10.20.30.1', 'nmap -sV 10.20.30.20', 'nmap -sV -p- 10.20.30.20', 'submit 8081', 'submit 23', 'ufw deny 23', 'nmap -sV 10.20.30.20'],
                after: ['Blocking a port is the quick repair. The lasting one is to remove Telnet and use SSH, close anonymous FTP and take the forgotten panel offline. Then scan again next month, because new doors appear.', 'Port বন্ধ করা তাড়াতাড়ির সমাধান। আসল সমাধান হলো Telnet তুলে দিয়ে SSH নেওয়া, anonymous FTP বন্ধ করা, আর সবাই ভুলে গেছে এমন panel সরিয়ে ফেলা। পরের মাসে আবার scan করুন, কারণ নতুন দরজা খুলতেই থাকে।'] },
        { id: 'crack-time', type: 'studio', minutes: 10, sticky: true, title: ['How long does a password last?', 'একটি password কত দিন টেকে?'],
                goal: ['A made-up site lost its table of password hashes. See how long an attacker needs, first by changing the password, then by changing how the site stores it.', 'একটি কাল্পনিক সাইটের password hash-এর table চুরি হয়ে গেছে। আক্রমণকারীর ভাঙতে কত সময় লাগবে, দেখুন। আগে password বদলে দেখুন, তারপর সাইট কীভাবে রাখে তা বদলে।'],
                learn: ['Average time = half of all possible passwords ÷ guesses per second. Length multiplies the possibilities, a slow hash divides the guesses.', 'গড়ে যত সময় লাগে = যত রকম password হতে পারে তার অর্ধেক ÷ সেকেন্ডে কতটি আন্দাজ করা যায়। একটি অক্ষর বাড়লেই password-এর সংখ্যা বহুগুণ বাড়ে। আর hash ধীর হলে আন্দাজের গতি বহুগুণ কমে।'],
                controls: [
                    { id: 'length', label: ['Password length', 'Password কত অক্ষরের'], type: 'range', min: 6, max: 18, step: 1, value: 8 },
                    { id: 'set', label: ['Characters used', 'কোন কোন অক্ষর আছে'], type: 'select', value: 'lower', options: [{ id: 'lower', text: ['Small letters (26)', 'ছোট হাতের অক্ষর (২৬)'] }, { id: 'mixed', text: ['Letters and digits (62)', 'অক্ষর আর সংখ্যা (৬২)'] }, { id: 'all', text: ['With symbols too (95)', 'সঙ্গে চিহ্নও (৯৫)'] }] },
                    { id: 'hash', label: ['How the site stores it', 'সাইট কীভাবে রাখে'], type: 'select', value: 'fast', options: [{ id: 'fast', text: ['Fast hash (MD5 type)', 'দ্রুত hash (MD5 ধরনের)'] }, { id: 'bcrypt', text: ['bcrypt, slow and salted', 'bcrypt, ধীর, সঙ্গে salt'] }] },
                    { id: 'cost', label: ['bcrypt cost', 'bcrypt cost'], type: 'range', min: 5, max: 14, step: 1, value: 5 },
                    { id: 'leaked', label: ['The user reuses a password from an old leak', 'ব্যবহারকারী এমন password দিয়েছেন, যা আগেই কোথাও ফাঁস হয়েছে'], type: 'check' },
                    { id: 'block', label: ['The site refuses passwords from known leaks', 'সাইট ফাঁস হওয়া password নেয় না'], type: 'check' }],
                view: (v, p) => {
                    const c = crack(v), lo = -2, hi = 18, lg = Math.max(lo, Math.min(hi, Math.log10(Math.max(1e-2, c.seconds)))), x = t => 20 + (t - lo) / (hi - lo) * 380, marks = [[0, ['1 second', '১ সেকেন্ড']], [3.556, ['1 hour', '১ ঘণ্টা']], [7.5, ['1 year', '১ বছর']], [9.5, ['100 years', '১০০ বছর']], [17.64, ['age of the universe', 'মহাবিশ্বের বয়স']]];
                    const good = c.seconds > 100 * YEAR, bad = c.seconds < 86400, colour = good ? '#3f9a6b' : bad ? '#cf4f40' : '#d99a2b';
                    let s = '';
                    s += `<rect x="20" y="8" width="380" height="18" rx="9" fill="var(--line)"/><rect x="20" y="8" width="${Math.max(6, x(lg) - 20)}" height="18" rx="9" fill="${colour}"/>`;
                    marks.forEach(([t, name], i) => { const e = i === marks.length - 1; s += `<path d="M${x(t)} 4v26" stroke="var(--ink)" stroke-width="1.5"/><text x="${e ? 404 : x(t)}" y="${i % 2 ? 66 : 47}" text-anchor="${e ? 'end' : 'middle'}" font-size="14" fill="var(--ink)">${p(name)}</text>`; });
                    const row = (a, b) => `<div style="display:flex;justify-content:space-between;gap:1rem;border-top:1px solid var(--line);padding:.35rem 0"><span>${a}</span><b>${b}</b></div>`;
                    return `<p style="margin:0">${p(['Average time to find it', 'খুঁজে পেতে গড়ে যত সময় লাগে'])}</p><p style="margin:.1rem 0 .6rem;font-size:1.7rem;font-weight:800;color:${colour}">${c.stolen ? p(['At once: it is in the list', 'সঙ্গে সঙ্গেই: password-টি তালিকায় আছে']) : span(c.seconds, p)}</p><svg viewBox="0 0 420 74" width="100%" role="img" aria-label="${p(['Time scale', 'সময়ের মাপ'])}">${s}</svg>${row(p(['Possible passwords', 'যত রকম password হতে পারে']), `${SETS[v.set]}<sup>${v.length}</sup>`)}${row(p(['Guesses per second (assumed)', 'সেকেন্ডে কতটি আন্দাজ (ধরে নেওয়া)']), Math.round(c.rate).toLocaleString('en-US'))}${row(p(['Time for one honest login (assumed)', 'একবার সাধারণ login-এ সময় (ধরে নেওয়া)']), (c.login < 1 ? '< 1' : Math.round(c.login)) + ' ms')}<p style="font-size:.85rem;color:var(--ink-soft)">${p(['Simplified: the password is truly random and the attacker has one strong graphics card, with rounded speeds. People choose guessable words, so real passwords fall sooner.', 'হিসাবটি সহজ করে করা: password পুরোপুরি random, আর আক্রমণকারীর আছে একটি শক্তিশালী graphics card। গতি মোটামুটি ধরা। মানুষ সাধারণত এমন শব্দ নেন যা আন্দাজ করা যায়, তাই আসলে আরও আগেই ভাঙে।'])}</p>`;
                },
                tasks: [
                    { text: ['Keep the fast hash. Change only the password until it lasts 100 years', 'দ্রুত hash-ই রাখুন। শুধু password বদলে ১০০ বছর টিকিয়ে রাখুন'], hint: ['Try adding symbols first, then try adding length. Which helps more?', 'আগে চিহ্ন যোগ করে দেখুন, তারপর অক্ষর বাড়িয়ে দেখুন। কোনটিতে বেশি লাভ?'], check: v => v.hash === 'fast' && !v.leaked && crack(v).seconds > 100 * YEAR },
                    { text: ['Now a user picks only 8 letters and digits. Protect them with bcrypt: 100 years, and a login under 300 ms', 'এবার ব্যবহারকারী নিলেন মাত্র ৮টি অক্ষর আর সংখ্যা। bcrypt দিয়ে তাঁকে বাঁচান: password টিকবে ১০০ বছর, আর login-এ লাগবে ৩০০ ms-এর কম'], hint: ['Length 8, 62 characters, bcrypt. Each extra step of cost doubles the work for both sides.', '৮ অক্ষর, ৬২ রকম, bcrypt। cost এক বাড়ালে দুই পক্ষেরই কাজ দ্বিগুণ হয়।'], check: v => v.hash === 'bcrypt' && v.length === 8 && v.set === 'mixed' && !v.leaked && crack(v).seconds > 100 * YEAR && crack(v).login < 300 },
                    { text: ['Keep all that, but let the user reuse a leaked password. What happens?', 'সব একই রাখুন, কিন্তু ব্যবহারকারী ফাঁস হওয়া একটি password দিলেন। কী হয় দেখুন'], hint: ['Tick the box about the old leak.', 'আগেই ফাঁস হওয়ার ঘরে টিক দিন।'], check: v => v.hash === 'bcrypt' && v.leaked && !v.block },
                    { text: ['Add the protection that stops this', 'যে ব্যবস্থা নিলে এটি থামে, সেটি যোগ করুন'], hint: ['The site can check a new password against known leaks.', 'নতুন password নেওয়ার সময় সাইট দেখে নিতে পারে তা ফাঁসের তালিকায় আছে কি না।'], check: v => v.hash === 'bcrypt' && v.leaked && v.block && crack(v).seconds > 100 * YEAR }],
                solution: [{ length: 14, set: 'mixed' }, { length: 8, set: 'mixed', hash: 'bcrypt', cost: 11 }, { length: 8, set: 'mixed', hash: 'bcrypt', cost: 11, leaked: true }, { length: 8, set: 'mixed', hash: 'bcrypt', cost: 11, leaked: true, block: true }],
                after: ['Users: long and never reused, kept in a password manager, plus MFA. Sites: a slow, salted hash, and a check against known leaks. OWASP puts Argon2id first and bcrypt for older systems.', 'ব্যবহারকারীর জন্য: লম্বা password নিন, এক জায়গারটি আরেক জায়গায় দেবেন না, password manager-এ রাখুন, আর MFA চালু করুন। সাইটের জন্য: salt-সহ ধীর hash নিন, আর ফাঁসের তালিকার সঙ্গে মেলান। OWASP প্রথমে Argon2id নিতে বলে, আর পুরোনো system-এর জন্য bcrypt।'] },
        { id: 'fix-first', type: 'triage', minutes: 8, title: ['Fix today, plan, or check first?', 'আজই ঠিক করবেন, পরে করবেন, নাকি আগে যাচাই?'],
                goal: ['A scanner checked a made-up college and returned seven findings. One small team must repair them. Put each one in the right queue.', 'Scanner একটি কাল্পনিক কলেজে সাতটি সমস্যা পেয়েছে। ঠিক করার জন্য ছোট একটি team আছে। কোনটি কোথায় যাবে, ঠিক করুন।'],
                learn: ['Ask three things: can strangers reach it, is it already being used in real attacks, and what is lost if it works? The score comes after that.', 'তিনটি প্রশ্ন করুন: বাইরের কেউ কি পৌঁছাতে পারেন? সত্যিই কি এটি দিয়ে আক্রমণ হচ্ছে? আর আক্রমণ হলে কী হারাবে? Score দেখবেন এর পরে।'],
                columns: [['Finding', 'Finding'], ['Score', 'Score'], ['What you know', 'যা জানা আছে']],
                labels: [{ id: 'today', text: ['Fix today', 'আজই ঠিক করুন'] }, { id: 'plan', text: ['Plan for this month', 'এই মাসের কাজের তালিকায়'] }, { id: 'verify', text: ['Check by hand first', 'আগে হাতে দেখে নিন'] }],
                items: [
                    { cells: [['Old VPN gateway', 'পুরোনো VPN gateway'], '8.1', ['Open to the internet. Listed as used in real attacks', 'Internet-এ খোলা। এটি দিয়ে সত্যিকারের আক্রমণ হচ্ছে বলে তালিকায় আছে']], answer: 'today', why: ['Reachable by anyone and already used by criminals. This beats a higher score elsewhere.', 'যে কেউ পৌঁছাতে পারেন, আর অপরাধীরা এটি কাজে লাগাচ্ছে। অন্য কোনোটির score বেশি হলেও এটিই আগে।'] },
                    { cells: [['Printer software', 'Printer-এর software'], '9.8', ['In a lab network with no internet and no student data', 'এমন একটি ল্যাবের network-এ, যেখানে internet নেই আর শিক্ষার্থীদের তথ্যও নেই']], answer: 'plan', why: ['A severe score, but few can reach it and little would be lost. Update it in the normal round.', 'Score অনেক বেশি, কিন্তু সেখানে খুব কম মানুষ পৌঁছাতে পারেন, আর ক্ষতিও কম। এই মাসের update-এর সঙ্গে ঠিক করুন।'] },
                    { cells: [['Admin page still uses the password from the manual', 'Admin পেজে এখনো সেই password, যা manual-এ লেখা থাকে'], ['no score', 'score নেই'], ['Reachable from the internet. Holds exam results', 'Internet থেকে খোলা যায়। এতে পরীক্ষার ফল আছে']], answer: 'today', why: ['There is no CVE for a default password, yet anyone can walk in. The fix takes five minutes.', 'শুরুর password না বদলানোর কোনো CVE নম্বর নেই, তবু যে কেউ সোজা ঢুকে যেতে পারেন। ঠিক করতে লাগে পাঁচ মিনিট।'] },
                    { cells: [['Web server “may be” vulnerable, guessed from its version', 'Version দেখে আন্দাজ: web server দুর্বল “হতে পারে”'], '7.5', ['Linux often repairs a package without changing the main version number', 'Linux অনেক সময় মূল version নম্বর না বদলেই সমস্যা ঠিক করে দেয়']], answer: 'verify', why: ['The scanner did not test it. Compare the exact package version with the notice from the Linux maker.', 'Scanner সত্যি সত্যি পরীক্ষা করে দেখেনি। Linux নির্মাতার বিজ্ঞপ্তিতে কোন version ঠিক করা আছে, আপনারটির সঙ্গে মিলিয়ে দেখুন।'] },
                    { cells: [['The website does not send one security header', 'Website একটি security header পাঠায় না'], '3.1', ['No known way to use it on these pages', 'এই পেজগুলোতে এটি কাজে লাগানোর কোনো উপায় জানা নেই']], answer: 'plan', why: ['Good to add, not a reason to work tonight.', 'যোগ করা ভালো, তবে এর জন্য আজ রাত জাগার দরকার নেই।'] },
                    { cells: [['Backup folder with student records opens without login', 'শিক্ষার্থীদের তথ্যসহ একটি backup folder login ছাড়াই খুলে যায়'], '5.3', ['Found on the public website', 'সবার জন্য খোলা website-এ পাওয়া গেছে']], answer: 'today', why: ['A medium score, but people’s private data is open now. Close it, then check who already downloaded it.', 'Score মাঝারি, কিন্তু মানুষের ব্যক্তিগত তথ্য এখনই খোলা পড়ে আছে। আগে বন্ধ করুন, তারপর দেখুন কারা নামিয়েছেন।'] },
                    { cells: [['Two scanners disagree: one says open, one says fixed', 'দুটি scanner দুই কথা বলছে: একটি বলে সমস্যা আছে, আরেকটি বলে ঠিক করা হয়েছে'], '6.5', ['Internal file server, updated last week', 'ভেতরের file server, গত সপ্তাহে update করা হয়েছে']], answer: 'verify', why: ['One of the results is wrong. A short manual check saves hours of needless work.', 'একটি ফল ভুল। হাতে একবার দেখে নিলে অনেক ঘণ্টার অকাজ বেঁচে যায়।'] }],
                after: ['The 9.8 waited and the finding without a score came first. Write your reason next to each decision, so others can question it.', '9.8-এরটি অপেক্ষা করল, আর যেটির কোনো score-ই নেই সেটি আগে গেল। প্রতিটি সিদ্ধান্তের পাশে কারণ লিখে রাখুন, যাতে অন্যরা প্রশ্ন করতে পারেন।'] },
        { id: 'root-script', type: 'terminal', minutes: 15, title: ['One careless script, and the fix', 'অসাবধান একটি script, আর তা ঠিক করা'],
                goal: ['You are a normal user on a made-up practice machine, and you have permission to test it. Find how a normal user could become root, prove it without harm, then switch to the administrator and close the hole.', 'একটি কাল্পনিক অনুশীলনের machine-এ আপনি সাধারণ একজন user, আর পরীক্ষা করার অনুমতি আছে। খুঁজুন কীভাবে সাধারণ user-ও root হয়ে যেতে পারেন। কারও ক্ষতি না করে প্রমাণ দেখান, তারপর administrator হয়ে ফাঁকটি বন্ধ করুন।'],
                learn: ['cron runs jobs by the clock. If root runs a script and everyone may write to it, any line you add will run as root.', 'cron ঘড়ি ধরে কাজ চালায়। root যে script চালায় তাতে যদি সবাই লিখতে পারেন, তাহলে আপনার লেখা লাইনও root হিসেবেই চলবে।'],
                state: { admin: false },
                files: {
                    '/etc/cron.d/backup': '# minute hour day month weekday user command\n* * * * * root /opt/backup/backup.sh\n', '/etc/cron.d/cleanup': '0 3 * * * student /home/student/clean.sh\n',
                    '/opt/backup/backup.sh': { text: '#!/bin/sh\ntar czf /var/backups/site.tgz /srv/site\n', mode: '777', owner: 'root' }, '/home/student/clean.sh': { text: '#!/bin/sh\nrm -f /home/student/tmp/*\n', mode: '755' }, '/root/secret.txt': { text: 'practice secret', mode: '000', owner: 'root' }
                },
                commands: {
                    sed: (a, ctx) => !ctx.state.admin && a[2]?.startsWith('/etc') ? 'sed: Permission denied' : sed(a, ctx),
                    id: (a, ctx) => ctx.state.admin ? 'uid=0(root)' : 'uid=1000(student) gid=1000(student)', whoami: (a, ctx) => ctx.state.admin ? 'root' : 'student',
                    'become-admin': (a, ctx) => { ctx.state.admin = true; return 'You are now the administrator of this practice machine. Repair it.'; },
                    chmod: (a, ctx) => {
                        const p = a[1], full = p && (p.startsWith('/') ? p : ctx.cwd + '/' + p);
                        if (!/^0?[0-7]{3}$/.test(a[0] || '') || !ctx.exists(p || '')) return 'Use: chmod 755 FILE';
                        if (!ctx.state.admin && !full.startsWith('/home/student')) return `chmod: changing permissions of '${p}': Operation not permitted. The file belongs to root.`;
                        ctx.state.modes = { ...ctx.state.modes, [full]: a[0].slice(-3) }; return `mode of ${full} is now ${a[0].slice(-3)}`;
                    },
                    'wait-minute': (a, ctx) => {
                        const text = ctx.read('/opt/backup/backup.sh') || ''; let made = [];
                        for (const line of text.split('\n')) { const m = line.trim().match(/^(id|whoami)\s*>\s*(\/tmp\/\S+)$/); if (m) { ctx.write(m[2], m[1] === 'id' ? 'uid=0(root) gid=0(root)\n' : 'root\n'); made.push(m[2]); } }
                        ctx.state.ran = { clean: !made.length }; return 'One minute later: cron ran /opt/backup/backup.sh as root.' + (made.length ? '\nNew file: ' + made.join(', ') : '\nThe backup was made. Nothing else happened.');
                    }
                },
                tasks: [
                    { text: ['Find the job that runs as root', 'root হিসেবে চলে এমন কাজটি খুঁজুন'], hint: ['grep root /etc/cron.d/backup, or read every file in /etc/cron.d', 'grep root /etc/cron.d/backup লিখুন, বা /etc/cron.d-এর সব file পড়ুন'], check: c => c.out.includes('root /opt/backup/backup.sh') },
                    { text: ['Look at the permissions of that script', 'সেই script-এর permission দেখুন'], hint: ['ls -l /opt/backup. What does the last group of three letters allow?', 'ls -l /opt/backup। শেষ তিনটি অক্ষর দেখে বলুন, বাকি সবাই কী করতে পারেন?'], check: c => c.out.includes('-rwxrwxrwx') },
                    { text: ['Add one harmless line that writes the current user to /tmp/proof.txt', 'ক্ষতি হয় না এমন একটি লাইন যোগ করুন, যা কোন user চালাচ্ছেন তা /tmp/proof.txt-এ লিখে রাখে'], hint: ['echo "id > /tmp/proof.txt" >> /opt/backup/backup.sh', 'echo "id > /tmp/proof.txt" >> /opt/backup/backup.sh'], check: c => /^(id|whoami)\s*>\s*\/tmp\/\S+$/m.test(c.read('/opt/backup/backup.sh') || '') },
                    { text: ['Let a minute pass, then read the proof', 'এক মিনিট যেতে দিন, তারপর প্রমাণটি পড়ুন'], hint: ['wait-minute, then cat /tmp/proof.txt', 'wait-minute, তারপর cat /tmp/proof.txt'], check: c => /\/tmp\//.test(c.cmd) && /^(cat|head|tail)/.test(c.cmd) && /uid=0\(root\)|^root$/m.test(c.out) },
                    { text: ['Become the administrator. Remove your line and let only root write to the script', 'Administrator হন। নিজের লাইনটি মুছে দিন, আর script-এ যেন শুধু root লিখতে পারে, সে ব্যবস্থা করুন'], hint: ["become-admin, then sed -i '/proof/d' /opt/backup/backup.sh, then chmod 755 on it", "become-admin, তারপর sed -i '/proof/d' /opt/backup/backup.sh, তারপর chmod 755"], check: c => { const m = c.state.modes?.['/opt/backup/backup.sh']; return Boolean(m) && !(m[1] & 2) && !(m[2] & 2) && (m[0] & 1) === 1 && !/\/tmp\//.test(c.read('/opt/backup/backup.sh')) && /tar czf/.test(c.read('/opt/backup/backup.sh')); } },
                    { text: ['Wait again and see a normal, clean backup', 'আবার এক মিনিট অপেক্ষা করুন, আর দেখুন শুধু সাধারণ backup-ই চলছে'], hint: ['wait-minute', 'wait-minute'], check: c => { const m = c.state.modes?.['/opt/backup/backup.sh']; return /wait-minute/.test(c.cmd) && Boolean(m) && !(m[2] & 2) && c.state.ran?.clean === true; } }],
                solution: ['cat /etc/cron.d/backup', 'ls -l /opt/backup', 'echo "id > /tmp/proof.txt" >> /opt/backup/backup.sh', 'wait-minute', 'cat /tmp/proof.txt', 'become-admin', "sed -i '/proof/d' /opt/backup/backup.sh", 'chmod 755 /opt/backup/backup.sh', 'wait-minute'],
                after: ['You proved root access by printing a name, and touched nothing private. The defence: root should run only files that root alone can change, and someone should review scheduled jobs regularly.', 'শুধু একটি নাম লিখেই আপনি প্রমাণ করলেন root হওয়া যায়, গোপন কিছুতে হাত দেননি। ঠিক করার উপায়: root শুধু এমন file চালাবে, যা root ছাড়া কেউ বদলাতে পারেন না। আর সময় ধরে কী কী চলে, সেই তালিকা মাঝে মাঝে দেখতে হবে।'] },
        { id: 'xor-note', type: 'code', minutes: 40, title: ['Break a weak home-made cipher', 'নিজে বানানো দুর্বল একটি cipher ভাঙুন'],
 goal: ['A practice app “protects” notes by XOR with one secret number from 0 to 255. Show why this is not encryption: recover the key and the text without being told either.', 'অনুশীলনের একটি app নোট “নিরাপদ” রাখে ০ থেকে ২৫৫-এর মধ্যে একটি গোপন সংখ্যা দিয়ে XOR করে। এটি যে আসলে encryption নয়, দেখান: key আর লেখা, দুটিই নিজে বের করুন।'],
 learn: ['There are only 256 keys, so try all of them. The hard part is telling a real sentence from noise. Score each result: normal English has many spaces and letters such as e, t, a, o, and no control characters.', 'Key হতে পারে মাত্র ২৫৬টি, তাই সবগুলোই চেষ্টা করা যায়। কঠিন কাজ হলো কোনটি আসল বাক্য তা চেনা। প্রতিটি ফলকে নম্বর দিন: সাধারণ ইংরেজিতে অনেক space থাকে, আর e, t, a, o বেশি থাকে, কিন্তু control character থাকে না।'],
 after: ['A small key space and patterns that survive are how home-made ciphers fall. Use a well-tested library and a proper key, never your own cipher.', 'Key কম আর লেখার ধরন থেকে গেলে নিজের বানানো cipher এভাবেই ভেঙে যায়। তাই নিজে cipher না বানিয়ে পরীক্ষা করা library নিন, আর key ঠিকমতো রাখুন।'],
 fn: 'breakNote', starter: `// hex: the hidden note, two hex digits per byte
// Return { key, text }
function breakNote(hex) {
  const bytes = hex.match(/../g).map(h => parseInt(h, 16));
  const key = 0;
  return { key, text: String.fromCharCode(...bytes.map(b => b ^ key)) };
}`,
 solution: `function breakNote(hex) {
  const bytes = hex.match(/../g).map(h => parseInt(h, 16));
  let best = { score: -Infinity };
  for (let key = 0; key < 256; key++) {
    const text = String.fromCharCode(...bytes.map(b => b ^ key));
    let score = 0;
    for (const c of text) {
      if (c < ' ' || c > '~') score -= 20;
      else if (c === ' ') score += 3;
      else if ('etaoinshr'.includes(c)) score += 2;
      else if (/[a-z]/.test(c)) score += 1;
      else if (!/[A-Z0-9.,'!?]/.test(c)) score -= 2;
    }
    if (score > best.score) best = { score, key, text };
  }
  return { key: best.key, text: best.text };
}`,
 tests: [
 { args: ['674f4f5e0a4b5e0a5e424f0a464348584b58530a4b5e0a4443444f'], want: { key: 42, text: 'Meet at the library at nine' }, label: ['A short English note', 'ছোট একটি ইংরেজি নোট'] },
 { args: ['9ca0ade8bbadbabeadbae8baa7a7a5e8aba7acade8a1bbe8aba0a9a6afadace8adbeadbab1e89bbda6aca9b1e6'], want: { key: 200, text: 'The server room code is changed every Sunday.' }, label: ['A key above 127', 'Key ১২৭-এর চেয়ে বড়'] },
 { args: ['716d6460726421656e216f6e752176736875642171607272766e736572216e6f217160716473'], want: { key: 1, text: 'please do not write passwords on paper' }, label: ['A key that keeps text readable: noise can look like words', 'এই key-তে এলোমেলো লেখাও শব্দের মতো দেখায়'] },
 { args: ['54686973206e6f746520776173206e657665722068696464656e20617420616c6c2e'], want: { key: 0, text: 'This note was never hidden at all.' }, label: ['The key may even be 0', 'Key 0-ও হতে পারে'] }] },
        { id: 'attack-paths', type: 'code', minutes: 60, title: ['Cut the most attack paths with one fix', 'একটি জিনিস ঠিক করে সবচেয়ে বেশি পথ বন্ধ করুন'],
 goal: ['Your report on a made-up office lists weaknesses that let an attacker move from one machine to another. The owner can pay for one fix this week. Which one?', 'একটি কাল্পনিক অফিসের রিপোর্টে এমন কিছু দুর্বলতা আছে, যা দিয়ে আক্রমণকারী এক machine থেকে আরেকটিতে যেতে পারেন। মালিক এই সপ্তাহে শুধু একটি ঠিক করার টাকা দিতে পারবেন। কোনটি?'],
 learn: ['Draw machines as points and weaknesses as arrows. A path starts at the internet, visits no machine twice, and ends at the target. The best single fix is the weakness that lies on the most paths.', 'Machine হলো বিন্দু, আর দুর্বলতা হলো তীর। পথ শুরু হয় internet থেকে, এক machine দিয়ে দুবার যায় না, আর শেষ হয় target-এ। যে দুর্বলতা সবচেয়ে বেশি পথে আছে, সেটি ঠিক করলেই সবচেয়ে বেশি লাভ।'],
 after: ['The loudest scanner finding is often not on any path. Reports that show paths help owners spend little money well.', 'Scanner যেটিকে সবচেয়ে ভয়ের বলে, অনেক সময় তা কোনো পথেই থাকে না। রিপোর্টে পথগুলো দেখালে মালিক অল্প টাকা ঠিক জায়গায় খরচ করতে পারেন।'],
 fn: 'bestFix', starter: `// holes: [{ id, from, to }]    one id may appear on several arrows (the same weakness in two places)
// Return { paths: number of paths, shortest: machines on the shortest path (first found) or null,
//          fix: id that lies on the most paths (A to Z breaks a tie) or null, left: paths after that fix }
function bestFix(holes, start, target) {
  return { paths: 0, shortest: null, fix: null, left: 0 };
}`,
 solution: `function bestFix(holes, start, target) {
  const paths = [];
  (function walk(at, seen, used) {
    if (at === target) { paths.push({ seen, used }); return; }
    for (const h of holes) if (h.from === at && !seen.includes(h.to)) walk(h.to, [...seen, h.to], [...used, h.id]);
  })(start, [start], []);
  if (!paths.length) return { paths: 0, shortest: null, fix: null, left: 0 };
  const shortest = paths.reduce((a, b) => b.seen.length < a.seen.length ? b : a).seen;
  const count = id => paths.filter(p => p.used.includes(id)).length;
  const fix = [...new Set(holes.map(h => h.id))].sort().reduce((a, b) => count(b) > count(a) ? b : a);
  return { paths: paths.length, shortest, fix, left: paths.length - count(fix) };
}`,
 tests: [
 { args: [[{ id: 'old-vpn', from: 'internet', to: 'office' }, { id: 'weak-password', from: 'office', to: 'files' }], 'internet', 'files'], want: { paths: 1, shortest: ['internet', 'office', 'files'], fix: 'old-vpn', left: 0 }, label: ['One path: a tie, so A to Z decides', 'একটিই পথ: সমান হলে A থেকে Z'] },
 { args: [[{ id: 'web-bug', from: 'internet', to: 'web' }, { id: 'phishing', from: 'internet', to: 'laptop' }, { id: 'shared-admin', from: 'web', to: 'db' }, { id: 'shared-admin', from: 'laptop', to: 'db' }], 'internet', 'db'], want: { paths: 2, shortest: ['internet', 'web', 'db'], fix: 'shared-admin', left: 0 }, label: ['One shared admin password opens both ways', 'একই admin password দিয়ে দুটি পথই খোলে'] },
 { args: [[{ id: 'a-loud-one', from: 'printer', to: 'db' }, { id: 'web-bug', from: 'internet', to: 'web' }, { id: 'open-port', from: 'web', to: 'db' }, { id: 'loop', from: 'web', to: 'internet' }], 'internet', 'db'], want: { paths: 1, shortest: ['internet', 'web', 'db'], fix: 'open-port', left: 0 }, label: ['A loud finding that no path uses, and a loop', 'ভয়ের একটি সমস্যা, যা কোনো পথে নেই, আর একটি loop'] },
 { args: [[{ id: 'web-bug', from: 'internet', to: 'web' }, { id: 'phishing', from: 'internet', to: 'laptop' }, { id: 'same-key', from: 'web', to: 'app' }, { id: 'rdp', from: 'laptop', to: 'app' }, { id: 'open-db', from: 'app', to: 'db' }, { id: 'direct', from: 'laptop', to: 'db' }], 'internet', 'db'], want: { paths: 3, shortest: ['internet', 'laptop', 'db'], fix: 'open-db', left: 1 }, label: ['Three paths: one fix cannot close all', 'তিনটি পথ: একটি ঠিক করলে সব বন্ধ হয় না'] },
 { args: [[{ id: 'x', from: 'web', to: 'db' }], 'internet', 'db'], want: { paths: 0, shortest: null, fix: null, left: 0 }, label: ['No way in', 'ভেতরে ঢোকার কোনো পথ নেই'] }] }
    ]
    });
}
