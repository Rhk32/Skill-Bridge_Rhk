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
        { name: ['Lost laptop', 'হারানো laptop'], l: 3, i: 4, fix: { encrypt: { i: -3 } } },
        { name: ['Old public server', 'পুরোনো public server'], l: 4, i: 5, fix: { patch: { l: -3 }, box: { l: -1 } } }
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
        intro: ['Learn how computers and networks are attacked, how to test them with permission, and above all how to close the holes you find.', 'কম্পিউটার ও network কীভাবে আক্রান্ত হয়, অনুমতি নিয়ে কীভাবে পরীক্ষা করতে হয়, আর সবচেয়ে জরুরি, পাওয়া দুর্বলতা কীভাবে বন্ধ করতে হয় তা শিখুন।'],
        jobs: ['Junior penetration tester, vulnerability assessment (VAPT) analyst, information security officer or trainee, security support engineer.', 'জুনিয়র penetration tester, vulnerability assessment (VAPT) analyst, information security officer বা trainee, security support engineer।'],
        start: ['Everyday computer skills. You will learn the Linux command line and network basics here. For more depth, open the Networking sector next to this one.', 'কম্পিউটার চালানোর সাধারণ দক্ষতা। Linux command line ও network-এর ভিত্তি এখানেই শিখবেন। আরও গভীরে যেতে পাশাপাশি Networking সেক্টরটি খুলুন।'],
        rules: [
            ['Scan or attack only a machine you own, a practice lab, or a target whose owner gave you written permission. In Bangladesh, section 18 of the cyber security act of 2026 makes entering a computer system unlawfully an offence.', 'শুধু নিজের যন্ত্র, অনুশীলনের ল্যাব, বা মালিকের লিখিত অনুমতি আছে এমন target-এ scan বা পরীক্ষা করুন। বাংলাদেশে সাইবার সুরক্ষা আইন, ২০২৬-এর ১৮ ধারায় কম্পিউটার সিস্টেমে বে-আইনি প্রবেশ অপরাধ।'],
            ['The permission must name the addresses, the dates and the allowed tests. If something is not written there, it is not allowed.', 'অনুমতিপত্রে ঠিকানা, তারিখ ও কোন কোন পরীক্ষা করা যাবে তা লেখা থাকতে হবে। যা লেখা নেই, তা করা যাবে না।'],
            ['Your university or office network is not a practice lab. Ask the administrator in writing first.', 'বিশ্ববিদ্যালয় বা অফিসের network অনুশীলনের জায়গা নয়। আগে administrator-এর কাছে লিখিত অনুমতি নিন।'],
            ['Stop at the smallest proof, keep notes, and give the owner a way to fix it.', 'সবচেয়ে ছোট প্রমাণেই থামুন, নোট রাখুন, আর মালিককে ঠিক করার উপায় জানান।']
        ],
        university: { buet: ['CSE405 Cyber Security', 'CSE427 Network Security', 'CSE321 Computer Networks', 'CSE313 Operating System'], du: ['CSE 3205 Information Security', 'CSE 4219 Software Security', 'CSE 4239 Applied Cryptography', 'CSE 4241 Wireless Network Security'] },
        resources: {
            netacad: { name: 'Introduction to Cybersecurity', by: 'Cisco Networking Academy', kind: 'course', access: 'account', url: 'https://www.netacad.com/courses/introduction-to-cybersecurity' },
            hacker: { name: 'Ethical Hacker', by: 'Cisco Networking Academy', kind: 'course', access: 'account', url: 'https://www.netacad.com/courses/ethical-hacker', note: ['A long course. Begin after module 3', 'লম্বা কোর্স। ৩ নম্বর মডিউলের পর শুরু করুন'] },
            thmintro: { name: 'Room: Offensive Security Intro', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/offensivesecurityintro' },
            law: { name: 'সাইবার সুরক্ষা আইন, ২০২৬ (Cyber security act)', by: 'Laws of Bangladesh', kind: 'docs', access: 'free', url: 'https://bdlaws.minlaw.gov.bd/act-1710.html', note: ['The law itself, in Bangla. Laws change, so check for amendments', 'মূল আইন, বাংলায়। আইন বদলায়, তাই সংশোধনী আছে কি না দেখুন'] },
            bandit: { name: 'Bandit wargame', by: 'OverTheWire', kind: 'lab', access: 'free', url: 'https://overthewire.org/wargames/bandit/', note: ['Made for absolute beginners. You connect with SSH', 'একেবারে নতুনদের জন্য। SSH দিয়ে ঢুকতে হয়'] },
            thmlinux: { name: 'Room: Linux Fundamentals Part 1', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/linuxfundamentalspart1' },
            thmnet: { name: 'Room: What is Networking?', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/whatisnetworking' },
            thmnmap: { name: 'Room: Nmap', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/furthernmap' },
            thmserv: { name: 'Room: Network Services', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/networkservices' },
            nmapbook: { name: 'Nmap Network Scanning (online book)', by: 'Gordon Lyon, Nmap project', kind: 'book', access: 'free', url: 'https://nmap.org/book/toc.html' },
            thmcrypto: { name: 'Room: Encryption, Crypto 101', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/encryptioncrypto101' },
            thmhash: { name: 'Room: Crack the hash', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/crackthehash' },
            owasppw: { name: 'Password Storage Cheat Sheet', by: 'OWASP', kind: 'docs', access: 'free', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html' },
            pico: { name: 'CyLab Security Academy challenges', by: 'Carnegie Mellon University', kind: 'lab', access: 'account', url: 'https://cylabacademy.org/learners.html', note: ['More than 500 challenges, described by the university as a free programme', '৫০০-র বেশি challenge, বিশ্ববিদ্যালয়ের ভাষায় বিনামূল্যের কর্মসূচি'] },
            thmvuln: { name: 'Room: Vulnversity', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/vulnversity' },
            kev: { name: 'Known Exploited Vulnerabilities Catalog', by: 'CISA', kind: 'docs', access: 'free', url: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog' },
            thmpriv: { name: 'Room: Linux Privilege Escalation', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/linprivesc' },
            thmkenobi: { name: 'Room: Kenobi', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/kenobi' },
            htb: { name: 'Starting Point', by: 'Hack The Box', kind: 'lab', access: 'mixed', url: 'https://help.hackthebox.com/en/articles/6007919-introduction-to-starting-point', note: ['Each tier has free machines and premium ones. You can move on without the premium ones', 'প্রতিটি tier-এ ফ্রি ও premium machine আছে। Premium বাদ দিয়েও এগোনো যায়'] },
            nist: { name: 'SP 800-115: Guide to Security Testing and Assessment', by: 'NIST', kind: 'book', access: 'free', url: 'https://csrc.nist.gov/pubs/sp/800/115/final', note: ['From 2008, still a clear description of how a test is planned and reported', '২০০৮ সালের, তবু পরীক্ষার পরিকল্পনা ও রিপোর্টের পরিষ্কার বর্ণনা'] },
            pentestplus: { name: 'PenTest+ (PT0-003)', by: 'CompTIA', kind: 'cert', access: 'paid', url: 'https://www.comptia.org/en/certifications/pentest/', note: ['Paid exam. Its public list of topics is a useful checklist', 'পরীক্ষাটি টাকা দিয়ে দিতে হয়। বিষয়ের তালিকাটি সবার জন্য খোলা, checklist হিসেবে কাজে লাগে'] },
            oscp: { name: 'PEN-200 and the OSCP+ exam', by: 'OffSec', kind: 'cert', access: 'paid', url: 'https://www.offsec.com/courses/pen-200/', note: ['Well known and expensive. Senior job adverts often name it. Not a first step', 'পরিচিত, দামও বেশি। Senior পদের বিজ্ঞাপনে নাম দেখা যায়। প্রথম ধাপ নয়'] }
        },
        modules: [
            { id: 'foundations', level: 1, title: ['Risk, law and how attackers think', 'ঝুঁকি, আইন ও আক্রমণকারীর চিন্তা'],
                why: ['Nobody can fix everything. Security work begins by choosing what matters most, and by staying inside the law.', 'সবকিছু ঠিক করা কারও পক্ষে সম্ভব নয়। তাই নিরাপত্তার কাজ শুরু হয় কোনটি সবচেয়ে জরুরি তা বেছে, আর আইনের ভেতরে থেকে।'],
                plan: [
                { days: 2, text: ['Set up a safe home lab: two virtual machines that see only each other. Take a snapshot. Read the law page and write your own permission rules.', 'নিরাপদ home lab বানান: দুটি virtual machine যারা শুধু একে অন্যকে দেখে। Snapshot নিন। আইনের পাতা পড়ে নিজের অনুমতির নিয়ম লিখুন।'] },
                { days: 3, text: ['Study five public breach stories. For each draw entry, spread, damage and the cheapest control that would have stopped it.', 'পাঁচটি প্রকাশিত breach-এর গল্প পড়ুন। প্রতিটিতে ঢোকা, ছড়ানো, ক্ষতি ও সবচেয়ে সস্তা প্রতিরোধ আঁকুন।'] },
                { days: 2, text: ['Do the lab. Then write a risk table for your own phone, laptop and club accounts, and fix the top three.', 'ল্যাবটি করুন। তারপর নিজের ফোন, laptop ও ক্লাবের account-এর risk table লিখে সেরা তিনটি ঠিক করুন।'] }],
            build: ['A working isolated lab, with a drawing, snapshots and one page of rules you will follow.', 'আলাদা করা চালু lab, সঙ্গে drawing, snapshot আর মেনে চলার নিয়মের এক পাতা।'],
            done: [
                ['Explain risk as chance times damage with an example', 'উদাহরণ দিয়ে risk মানে সম্ভাবনা গুণ ক্ষতি বোঝাতে পারেন'],
                ['Show that your lab cannot reach other machines', 'আপনার lab অন্য machine-এ পৌঁছায় না দেখাতে পারেন'],
                ['Say exactly what you may test, and where', 'ঠিক কী কোথায় test করতে পারেন বলতে পারেন']],
            concepts: [
                    { name: ['Confidentiality, integrity, availability', 'গোপনীয়তা, সঠিকতা, প্রাপ্যতা'], text: ['Only the right people can read it, nobody can secretly change it, and it is there when needed. Every attack breaks at least one of these.', 'শুধু সঠিক মানুষ পড়তে পারবেন, কেউ গোপনে বদলাতে পারবেন না, আর দরকারের সময় পাওয়া যাবে। প্রতিটি আক্রমণ এর অন্তত একটি ভাঙে।'] },
                    { name: ['Threat, vulnerability, risk', 'Threat, vulnerability, risk'], text: ['A thief is a threat, an open window is a vulnerability. Risk is how likely the theft is, multiplied by how much it would hurt.', 'চোর হলো threat, খোলা জানালা হলো vulnerability। আর চুরির সম্ভাবনা কতটা এবং ক্ষতি কত বড়, এই দুই মিলে risk।'] },
                    { name: ['Defence in depth', 'স্তরে স্তরে সুরক্ষা'], text: ['Any single protection can fail, so put another one behind it.', 'যেকোনো একটি সুরক্ষা ব্যর্থ হতে পারে, তাই তার পেছনে আরেকটি রাখুন।'] },
                    { name: ['Social engineering', 'Social engineering'], text: ['Tricking a person is often easier than breaking a machine. Fake urgency is the usual sign.', 'যন্ত্র ভাঙার চেয়ে মানুষকে ঠকানো অনেক সময় সহজ। মিথ্যা তাড়াহুড়া এর সাধারণ লক্ষণ।'] },
                    { name: ['Permission', 'অনুমতি'], text: ['The same command is a job with written permission and may be a crime without it.', 'লিখিত অনুমতি থাকলে যে command চাকরির কাজ, অনুমতি না থাকলে সেটিই অপরাধ হতে পারে।'] }],
                labs: ['risk-budget'],
                practice: [{ key: 'thmintro', do: ['See one small legal hack from start to finish.', 'ছোট একটি বৈধ hack শুরু থেকে শেষ পর্যন্ত দেখুন।'] }, { key: 'netacad', do: ['Work through the threats and the ways to protect yourself.', 'হুমকি ও নিজেকে রক্ষার উপায়গুলো ধাপে ধাপে পড়ুন।'] }, { key: 'law', do: ['Read section 18, on entering a computer system unlawfully.', 'কম্পিউটার সিস্টেমে বে-আইনি প্রবেশ নিয়ে ১৮ ধারা পড়ুন।'] }] },
            { id: 'linux-hardening', level: 1, title: ['Linux, users and file permissions', 'Linux, user ও file permission'],
                why: ['Most servers and most security tools run on Linux. Wrong permissions are one of the first things a tester checks.', 'বেশিরভাগ server ও security tool Linux-এ চলে। ভুল permission আছে কি না, পরীক্ষক শুরুতেই তা দেখেন।'],
                plan: [
                { days: 4, text: ['OverTheWire Bandit levels 0 to 20. Keep a notebook of every new command with one example.', 'OverTheWire Bandit-এর 0 থেকে 20 level। প্রতিটি নতুন command উদাহরণসহ খাতায় লিখুন।'] },
                { days: 3, text: ['Users, groups, permissions, SUID, services, logs. Write a script that lists every risky setting on a machine.', 'User, group, permission, SUID, service, log। একটি machine-এর সব ঝুঁকির setting দেখায় এমন script লিখুন।'] },
                { days: 3, text: ['Do the lab, then harden your own virtual machine: SSH keys, firewall, updates, fewer services. Compare before and after.', 'ল্যাবটি করুন, তারপর নিজের virtual machine শক্ত করুন: SSH key, firewall, update, কম service। আগে ও পরে তুলনা করুন।'] }],
            build: ['A hardening script and checklist for a fresh Linux server, tested twice from a clean snapshot.', 'নতুন Linux server-এর জন্য hardening script ও checklist, পরিষ্কার snapshot থেকে দুবার পরীক্ষা করা।'],
            done: [
                ['Read rwxr-x--- and say who can do what', 'rwxr-x--- পড়ে কে কী পারে বলতে পারেন'],
                ['Find every SUID file and explain the danger', 'সব SUID file খুঁজে বিপদ বোঝাতে পারেন'],
                ['Work a whole day without a mouse on the server', 'Server-এ mouse ছাড়া সারা দিন কাজ করতে পারেন']],
            concepts: [
                    { name: ['Read, write, execute', 'Read, write, execute'], text: ['Each file has three sets of rights: owner, group, everyone else. r is 4, w is 2, x is 1, so 640 means owner 6, group 4, others 0.', 'প্রতিটি file-এ তিন দলের অধিকার থাকে: owner, group, বাকি সবাই। r=4, w=2, x=1। তাই 640 মানে owner 6, group 4, বাকিরা 0।'] },
                    { name: ['root and least privilege', 'root ও least privilege'], text: ['root can do anything. Give each person and program only the rights the work needs.', 'root সবকিছু পারে। প্রত্যেক মানুষ ও program-কে শুধু কাজের জন্য যতটুকু লাগে ততটুকু অধিকার দিন।'] },
                    { name: ['SSH keys', 'SSH key'], text: ['A private key proves who you are. If others can read the file, SSH refuses to use it.', 'Private key প্রমাণ করে আপনি কে। অন্যরা file-টি পড়তে পারলে SSH তা ব্যবহারই করে না।'] },
                    { name: ['Hardening', 'Hardening'], text: ['Turn off what is not used, close what is too open, and keep the system updated.', 'যা লাগে না বন্ধ করুন, যা বেশি খোলা তা আঁটুন, আর system update রাখুন।'] }],
                labs: ['harden-server'],
                practice: [{ key: 'bandit', do: ['Play levels 0 to 10. Each one teaches a command.', 'Level 0 থেকে 10 খেলুন। প্রতিটি একটি করে command শেখায়।'] }, { key: 'thmlinux', do: ['Use a real Linux machine in the browser.', 'Browser-এ আসল Linux machine চালান।'] }] },
            { id: 'scanning', level: 1, title: ['Networks, ports and scanning', 'Network, port ও scan'],
                why: ['Every open port is a door. You cannot protect, or test, a door you do not know about.', 'প্রতিটি খোলা port একটি দরজা। যে দরজার কথা জানেনই না, তা রক্ষা করা বা পরীক্ষা করা যায় না।'],
                plan: [
                { days: 3, text: ['TCP, UDP, DNS, HTTP in Wireshark: capture your own traffic and mark every handshake.', 'Wireshark-এ TCP, UDP, DNS, HTTP: নিজের traffic ধরে প্রতিটি handshake চিহ্নিত করুন।'] },
                { days: 3, text: ['Do the lab, then the Nmap rooms. Scan only your lab. Compare fast, full and service scans.', 'ল্যাবটি করুন, তারপর Nmap room। শুধু নিজের lab scan করুন। দ্রুত, পুরো ও service scan তুলনা করুন।'] },
                { days: 3, text: ['Enumerate SMB, FTP, SSH, web and databases on a weak practice machine. Write what each reveals and how to close it.', 'দুর্বল অনুশীলনের machine-এ SMB, FTP, SSH, web ও database enumerate করুন। প্রতিটি কী ফাঁস করে, কীভাবে বন্ধ হবে লিখুন।'] }],
            build: ['A scan report of your own lab: machines, ports, versions, and what should not be open.', 'নিজের lab-এর scan report: machine, port, version, আর কী খোলা থাকা উচিত নয়।'],
            done: [
                ['Explain open, closed and filtered from packets', 'Packet দেখে open, closed ও filtered বোঝাতে পারেন'],
                ['List a service’s next three questions', 'কোনো service দেখলে পরের তিনটি প্রশ্ন বলতে পারেন'],
                ['Read plain-text passwords in a capture and explain the fix', 'Capture-এ খোলা password দেখিয়ে সমাধান বলতে পারেন']],
            concepts: [
                    { name: ['IP address and port', 'IP address ও port'], text: ['The address finds the machine, the port finds the program on it. 22 is SSH, 80 and 443 are the web.', 'Address দিয়ে machine চেনা যায়, port দিয়ে তার ভেতরের program। 22 হলো SSH, 80 ও 443 হলো web।'] },
                    { name: ['TCP handshake', 'TCP handshake'], text: ['SYN, SYN-ACK, ACK. A port that answers SYN-ACK is open, RST means closed, silence usually means a firewall.', 'SYN, SYN-ACK, ACK। SYN-ACK এলে port খোলা, RST এলে বন্ধ, কোনো উত্তর না এলে সাধারণত firewall আছে।'] },
                    { name: ['Enumeration', 'Enumeration'], text: ['After finding a door, ask what stands behind it: which program, which version, which settings.', 'দরজা পেলে জানতে হবে পেছনে কী আছে: কোন program, কোন version, কোন setting।'] },
                    { name: ['Plain-text protocols', 'Plain-text protocol'], text: ['Telnet, FTP and HTTP send words as they are. Anyone on the path can read a password. Use SSH, SFTP and HTTPS.', 'Telnet, FTP ও HTTP লেখা যেমন আছে তেমনই পাঠায়। পথের যে কেউ password পড়তে পারে। এর বদলে SSH, SFTP ও HTTPS ব্যবহার করুন।'] }],
                labs: ['port-scan'],
                practice: [{ key: 'thmnet', do: ['Start here if IP addresses are new to you.', 'IP address নতুন লাগলে এখান থেকে শুরু করুন।'] }, { key: 'thmnmap', do: ['Learn the scan types and what each one shows.', 'Scan-এর ধরন ও কোনটি কী দেখায় শিখুন।'] }, { key: 'thmserv', do: ['Enumerate SMB, Telnet and FTP on practice machines.', 'অনুশীলনের machine-এ SMB, Telnet ও FTP খুঁটিয়ে দেখুন।'] }, { key: 'nmapbook', do: ['Read the chapters on host discovery and port states.', 'Host discovery ও port-এর অবস্থা নিয়ে অধ্যায়গুলো পড়ুন।'] }] },
            { id: 'passwords-crypto', level: 2, title: ['Passwords, hashing and encryption', 'Password, hashing ও encryption'],
                why: ['Stolen passwords open more doors than clever tricks. How a site stores them decides how bad a leak is.', 'কৌশলী আক্রমণের চেয়ে চুরি যাওয়া password অনেক সহজে দরজা খোলে। সাইট কীভাবে password রাখে, তার ওপর নির্ভর করে ফাঁস হলে ক্ষতি কতটা।'],
                plan: [
                { days: 3, text: ['Do both labs. Then crack your own practice hashes with a word list and measure how much salt and slow hashing help.', 'দুটি ল্যাবই করুন। তারপর word list দিয়ে নিজের অনুশীলনের hash ভাঙুন, salt ও ধীর hash কতটা সাহায্য করে মাপুন।'] },
                { days: 3, text: ['Symmetric and public-key encryption, signatures and certificates. Make your own certificate and read each field.', 'Symmetric ও public-key encryption, signature ও certificate। নিজের certificate বানিয়ে প্রতিটি field পড়ুন।'] },
                { days: 3, text: ['Solve 15 beginner crypto challenges on picoCTF. Write a short solution for each.', 'picoCTF-এর ১৫টি শুরুর crypto challenge করুন। প্রতিটির ছোট সমাধান লিখুন।'] }],
            build: ['A password policy for a small office, with your own measurements behind each rule.', 'ছোট অফিসের password policy, প্রতিটি নিয়মের পেছনে নিজের মাপা সংখ্যা।'],
            done: [
                ['Never confuse encoding, hashing and encryption', 'Encoding, hashing ও encryption গুলিয়ে ফেলেন না'],
                ['Explain what a certificate proves and what it does not', 'Certificate কী প্রমাণ করে আর কী করে না বলতে পারেন'],
                ['Choose the right password hash and settings', 'সঠিক password hash ও setting বাছতে পারেন']],
            concepts: [
                    { name: ['Hash or encryption?', 'Hash না encryption?'], text: ['Encryption can be undone with a key. A hash is one way: you can only guess, hash the guess and compare.', 'Key থাকলে encryption খোলা যায়। Hash একমুখী: শুধু অনুমান করে, তার hash বানিয়ে মিলিয়ে দেখা যায়।'] },
                    { name: ['Salt', 'Salt'], text: ['A random value added to each password, so equal passwords get different hashes and each account must be attacked separately.', 'প্রতিটি password-এর সঙ্গে জোড়া random মান। ফলে একই password-এর hash আলাদা হয়, আর প্রতিটি account আলাদা করে ভাঙতে হয়।'] },
                    { name: ['Slow on purpose', 'ইচ্ছা করে ধীর'], text: ['Argon2id and bcrypt are made slow. A user does not notice, but an attacker making billions of guesses does.', 'Argon2id ও bcrypt ইচ্ছা করে ধীর বানানো। ব্যবহারকারী টের পান না, কিন্তু কোটি কোটি অনুমান করা আক্রমণকারী আটকে যায়।'] },
                    { name: ['Public and private keys', 'Public ও private key'], text: ['What one key locks, only the other opens. HTTPS uses this to agree on a shared secret and to prove the site is genuine.', 'এক key দিয়ে আটকানো জিনিস শুধু অন্য key দিয়ে খোলে। HTTPS এভাবে একটি গোপন key ঠিক করে ও সাইটটি আসল কি না প্রমাণ করে।'] }],
                labs: ['crack-time', 'xor-note'],
                practice: [{ key: 'thmhash', do: ['Crack weak practice hashes and see which types fall fast.', 'অনুশীলনের দুর্বল hash ভাঙুন, কোন ধরন দ্রুত ভাঙে দেখুন।'] }, { key: 'thmcrypto', do: ['Learn RSA, keys and SSH login step by step.', 'RSA, key ও SSH login ধাপে ধাপে শিখুন।'] }, { key: 'owasppw', do: ['Read which hash settings a site should use today.', 'আজকের দিনে সাইটের কোন hash setting নেওয়া উচিত পড়ুন।'] }, { key: 'pico', do: ['Choose the cryptography challenges, easiest first.', 'Cryptography challenge বেছে সহজটি দিয়ে শুরু করুন।'] }] },
            { id: 'vulnerabilities', level: 2, title: ['Find and rank vulnerabilities', 'Vulnerability খোঁজা ও ক্রম ঠিক করা'],
                why: ['A scanner can list hundreds of problems in one hour. The skill is knowing which three to fix today.', 'Scanner এক ঘণ্টায় শত শত সমস্যার তালিকা দিতে পারে। আসল দক্ষতা হলো আজ কোন তিনটি ঠিক করতে হবে তা বোঝা।'],
                plan: [
                { days: 3, text: ['Run a vulnerability scanner in your lab. Check ten findings by hand and mark the false ones.', 'নিজের lab-এ vulnerability scanner চালান। দশটি ফল হাতে যাচাই করে ভুলগুলো চিহ্নিত করুন।'] },
                { days: 2, text: ['Do the lab. Score three findings with CVSS and change the order using exposure and known exploitation.', 'ল্যাবটি করুন। তিনটি সমস্যায় CVSS score দিন, তারপর কতটা খোলা ও আক্রমণ হচ্ছে কি না দেখে ক্রম বদলান।'] },
                { days: 3, text: ['Active Directory basics in a free practice room: users, groups, tickets, common weak settings and their fixes.', 'বিনামূল্যের অনুশীলন room-এ Active Directory-র ভিত্তি: user, group, ticket, প্রচলিত দুর্বল setting ও সমাধান।'] }],
            build: ['A monthly patch plan for ten made-up servers: what today, what this week, what can wait, and why.', 'দশটি কাল্পনিক server-এর মাসিক patch পরিকল্পনা: কী আজ, কী এই সপ্তাহে, কী পরে, কেন।'],
            done: [
                ['Explain why a 9.8 may wait and a 7.5 may not', '৯.৮ কেন অপেক্ষা করতে পারে আর ৭.৫ পারে না বলতে পারেন'],
                ['Prove or reject a scanner finding by hand', 'Scanner-এর ফল হাতে প্রমাণ বা বাতিল করতে পারেন'],
                ['Look up a CVE and read the vendor’s advice', 'CVE খুঁজে নির্মাতার পরামর্শ পড়তে পারেন']],
            concepts: [
                    { name: ['CVE and CVSS', 'CVE ও CVSS'], text: ['A CVE is the public number of a known weakness. CVSS scores how severe it could be, from 0 to 10. It does not know your network.', 'CVE হলো জানা দুর্বলতার প্রকাশ্য নম্বর। CVSS ০ থেকে ১০-এ বলে সেটি কতটা গুরুতর হতে পারে। তবে আপনার network সে চেনে না।'] },
                    { name: ['Exposure', 'কতটা খোলা'], text: ['A medium problem on the public internet can matter more than a severe one on a machine nobody can reach.', 'যে machine-এ কেউ পৌঁছাতে পারে না তার গুরুতর সমস্যার চেয়ে internet-এ খোলা machine-এর মাঝারি সমস্যা বেশি জরুরি হতে পারে।'] },
                    { name: ['Known exploitation', 'আসল আক্রমণ চলছে কি না'], text: ['If criminals already use a weakness, it goes to the top. The CISA catalogue lists such cases.', 'অপরাধীরা কোনো দুর্বলতা ইতিমধ্যে ব্যবহার করলে সেটি সবার ওপরে যায়। CISA-র তালিকায় এমন ঘটনা থাকে।'] },
                    { name: ['False positives', 'False positive'], text: ['A scanner often guesses from a version number. Check by hand before you raise an alarm.', 'Scanner অনেক সময় version নম্বর দেখে অনুমান করে। জানানোর আগে হাতে যাচাই করুন।'] }],
                labs: ['fix-first'],
                practice: [{ key: 'kev', do: ['Search for software you use yourself and read one entry.', 'নিজের ব্যবহারের কোনো software খুঁজে একটি entry পড়ুন।'] }, { key: 'thmvuln', do: ['Scan, find a weak upload form and use it on a practice server.', 'অনুশীলনের server scan করে দুর্বল upload form খুঁজে কাজে লাগান।'] }] },
            { id: 'foothold', level: 3, title: ['From a small foothold to root, and back', 'ছোট প্রবেশ থেকে root, তারপর প্রতিকার'],
                why: ['Attackers rarely start as root. A single careless setting lets them climb, so you must learn to see that setting.', 'আক্রমণকারী শুরুতে root থাকে না। একটি অসাবধান setting তাকে ওপরে ওঠায়, তাই সেই setting চিনতে শিখতে হবে।'],
                plan: [
                { days: 4, text: ['Do the lab. Then the Linux privilege-escalation rooms: SUID, sudo, cron, PATH, capabilities. After each, write the fix.', 'ল্যাবটি করুন। তারপর Linux privilege-escalation room: SUID, sudo, cron, PATH, capability। প্রতিটির পর সমাধান লিখুন।'] },
                { days: 4, text: ['Solve four beginner machines on a practice platform. Try 45 minutes alone before any hint.', 'অনুশীলনের platform-এ চারটি শুরুর machine সমাধান করুন। ইঙ্গিতের আগে ৪৫ মিনিট একা চেষ্টা করুন।'] },
                { days: 4, text: ['Two more machines, then Windows basics: services, permissions, tokens. Keep every command and output as evidence.', 'আরও দুটি machine, তারপর Windows-এর ভিত্তি: service, permission, token। প্রতিটি command ও output প্রমাণ হিসেবে রাখুন।'] }],
            build: ['Six machine write-ups: path, proof, root cause and fix. Publish only where the platform allows it.', 'ছয়টি machine-এর write-up: পথ, প্রমাণ, মূল কারণ ও সমাধান। Platform অনুমতি দিলে তবেই প্রকাশ করুন।'],
            done: [
                ['Go from a normal user to root in a practice machine and close the hole', 'অনুশীলনের machine-এ সাধারণ user থেকে root হয়ে সেই ফাঁক বন্ধ করতে পারেন'],
                ['Work with a checklist, not with luck', 'ভাগ্যে নয়, checklist ধরে কাজ করেন'],
                ['Leave the machine as you found it', 'Machine আগের মতো রেখে আসেন']],
            concepts: [
                    { name: ['Exploit and payload', 'Exploit ও payload'], text: ['The exploit opens the door, the payload is what runs after that. Testers use a harmless payload, such as printing a user name.', 'Exploit দরজা খোলে, payload তার পরে যা চলে। পরীক্ষক নিরীহ payload নেন, যেমন user-এর নাম দেখানো।'] },
                    { name: ['Privilege escalation', 'Privilege escalation'], text: ['Moving from a normal user to an administrator, usually through a wrong permission, an old program or a reused password.', 'সাধারণ user থেকে administrator হওয়া, সাধারণত ভুল permission, পুরোনো program বা একই password বারবার ব্যবহারের কারণে।'] },
                    { name: ['Scheduled jobs', 'নির্ধারিত সময়ের কাজ'], text: ['cron starts programs by the clock. If root runs a file that everyone can edit, everyone is root.', 'cron সময় ধরে program চালায়। root যে file চালায় তা সবাই বদলাতে পারলে সবাই-ই root।'] },
                    { name: ['Clean up', 'পরিষ্কার করা'], text: ['Remove every test file and account you added, and list them in the report.', 'পরীক্ষার সময় যোগ করা প্রতিটি file ও account মুছুন, রিপোর্টে তালিকা দিন।'] }],
                labs: ['root-script'],
                practice: [{ key: 'thmpriv', do: ['Practise the common ways up, one by one.', 'ওপরে ওঠার প্রচলিত পথগুলো একে একে অনুশীলন করুন।'] }, { key: 'thmkenobi', do: ['Join scanning, access and escalation on one machine.', 'এক machine-এ scan, প্রবেশ ও escalation একসঙ্গে করুন।'] }, { key: 'htb', do: ['Do the free Tier 0 machines next.', 'এরপর Tier 0-এর ফ্রি machine করুন।'] }, { key: 'hacker', do: ['Follow a full course with labs of its own.', 'নিজস্ব ল্যাবসহ পুরো একটি কোর্স করুন।'] }] },
            { id: 'engagement', level: 3, title: ['Run a full test and report it', 'পুরো একটি পরীক্ষা চালানো ও রিপোর্ট করা'],
                why: ['The client keeps only the report. If they cannot act on it, the test was wasted.', 'গ্রাহকের হাতে থাকে শুধু রিপোর্ট। তা দেখে কাজ করতে না পারলে পুরো পরীক্ষাই বৃথা।'],
                plan: [
                { days: 2, text: ['Write rules of engagement for your lab: scope, times, contacts, forbidden actions, stop rule.', 'নিজের lab-এর rules of engagement লিখুন: scope, সময়, যোগাযোগ, নিষিদ্ধ কাজ, থামার নিয়ম।'] },
                { days: 2, text: ['Do the lab on attack paths. Then draw the paths in your own lab and find the one fix that cuts most of them.', 'Attack path ল্যাবটি করুন। তারপর নিজের lab-এর পথগুলো এঁকে যে একটি সমাধান সবচেয়ে বেশি পথ কাটে তা খুঁজুন।'] },
                { days: 5, text: ['Run the final project as a full test: scan, two safe proofs, five-page report, fixes, retest.', 'চূড়ান্ত project পুরো পরীক্ষার মতো করুন: scan, দুটি নিরাপদ প্রমাণ, পাঁচ পাতার report, সমাধান, retest।'] },
                { days: 2, text: ['Present it twice: five minutes for a manager, fifteen for an engineer. Compare your skills with one certificate outline.', 'দুবার উপস্থাপন করুন: manager-এর জন্য পাঁচ মিনিট, engineer-এর জন্য পনেরো। একটি certificate-এর বিষয়সূচির সঙ্গে নিজেকে মেলান।'] }],
            build: ['A complete test report of your own lab with a retest page, names of real people and places left out.', 'নিজের lab-এর পুরো test report, retest পাতাসহ, আসল মানুষ বা জায়গার নাম ছাড়া।'],
            done: [
                ['Refuse work without written permission', 'লিখিত অনুমতি ছাড়া কাজ ফিরিয়ে দেন'],
                ['Write a finding a developer can fix without calling you', 'এমন finding লেখেন যা developer আপনাকে ফোন না করেই ঠিক করতে পারেন'],
                ['Name the one fix that removes the most risk', 'যে একটি সমাধান সবচেয়ে বেশি ঝুঁকি কমায় বলতে পারেন']],
            concepts: [
                    { name: ['Rules of engagement', 'Rules of engagement'], text: ['A signed paper with scope, dates, contacts and forbidden tests. Agree what happens if a server goes down.', 'Scope, তারিখ, যোগাযোগ ও নিষিদ্ধ পরীক্ষাসহ সই করা কাগজ। Server বন্ধ হয়ে গেলে কী হবে তাও ঠিক করুন।'] },
                    { name: ['Notes and evidence', 'নোট ও প্রমাণ'], text: ['Write the time, the command and the result as you go. You will not remember it later.', 'কাজের সঙ্গে সঙ্গে সময়, command ও ফল লিখুন। পরে মনে থাকবে না।'] },
                    { name: ['Two readers', 'দুই ধরনের পাঠক'], text: ['One page in plain words for the manager, and exact steps and fixes for the engineer.', 'ম্যানেজারের জন্য সহজ ভাষায় এক পৃষ্ঠা, engineer-এর জন্য হুবহু ধাপ ও সমাধান।'] },
                    { name: ['Retest', 'Retest'], text: ['A finding is closed only after you try the same attack again and it fails.', 'একই আক্রমণ আবার চালিয়ে ব্যর্থ হলে তবেই একটি finding বন্ধ হয়।'] }],
                labs: ['attack-paths'],
                practice: [{ key: 'nist', do: ['Read the parts on planning and on activities after testing.', 'পরিকল্পনা ও পরীক্ষার পরের কাজ নিয়ে অংশগুলো পড়ুন।'] }, { key: 'pentestplus', do: ['Use its free topic list to find your gaps.', 'বিষয়ের খোলা তালিকা দিয়ে নিজের ঘাটতি খুঁজুন।'] }, { key: 'oscp', do: ['Look at it only after many practice machines.', 'অনেক অনুশীলনের machine শেষ করার পরেই এটি দেখুন।'] }] }
        ],
        project: ['Build a home lab with two virtual machines that only see each other: Kali Linux and one deliberately weak machine. Scan it, prove two weaknesses safely, fix both, and scan again. Publish a five-page report with scope, findings, proof, fixes and the retest result.', 'নিজের কম্পিউটারে দুটি virtual machine বসান, যারা শুধু একে অন্যকে দেখে: Kali Linux ও ইচ্ছা করে দুর্বল রাখা একটি machine। Scan করুন, দুটি দুর্বলতা নিরাপদে প্রমাণ করুন, দুটিই ঠিক করুন, আবার scan করুন। Scope, finding, প্রমাণ, সমাধান ও retest-এর ফলসহ পাঁচ পৃষ্ঠার রিপোর্ট প্রকাশ করুন।'],
        questions: [
            { q: ['What is the difference between a vulnerability assessment and a penetration test?', 'Vulnerability assessment ও penetration test-এর পার্থক্য কী?'], a: ['An assessment looks widely and lists known weaknesses. A penetration test goes deeper: it proves which weaknesses can really be used, alone or together, within an agreed scope.', 'Assessment বিস্তৃতভাবে দেখে জানা দুর্বলতার তালিকা দেয়। Penetration test আরও গভীরে যায়: নির্ধারিত scope-এর মধ্যে কোন দুর্বলতা আলাদা বা একসঙ্গে সত্যিই কাজে লাগানো যায় তা প্রমাণ করে।'] },
            { q: ['A port shows as filtered. What does that tell you?', 'একটি port “filtered” দেখাচ্ছে। এতে কী বোঝা যায়?'], a: ['The scanner got no clear answer, usually because a firewall dropped the packet. The port may be open or closed behind it. A closed port, by contrast, answers with a reset.', 'Scanner স্পষ্ট উত্তর পায়নি, সাধারণত firewall packet ফেলে দেওয়ায়। এর পেছনে port খোলাও থাকতে পারে, বন্ধও। বন্ধ port কিন্তু reset পাঠিয়ে উত্তর দেয়।'] },
            { q: ['Why is a fast hash such as MD5 or plain SHA-256 a poor choice for passwords?', 'Password রাখতে MD5 বা সাধারণ SHA-256-এর মতো দ্রুত hash কেন ভালো নয়?'], a: ['Speed helps the attacker, who can try billions of guesses a second on stolen hashes. A password hash should be salted and slow, such as Argon2id or bcrypt.', 'গতি আক্রমণকারীর কাজে লাগে। চুরি করা hash-এর ওপর সে সেকেন্ডে শত শত কোটি অনুমান চালাতে পারে। Password-এর hash হতে হবে salt-সহ ও ধীর, যেমন Argon2id বা bcrypt।'] },
            { q: ['During a test you find signs that a real attacker is already inside. What do you do?', 'পরীক্ষার সময় দেখলেন আসল আক্রমণকারী আগেই ভেতরে আছে। কী করবেন?'], a: ['Stop testing, change nothing, note the time and what I saw, and call the emergency contact in the agreement at once. The client then decides about incident response.', 'পরীক্ষা থামাব, কিছু বদলাব না, সময় ও যা দেখেছি লিখে রাখব, আর চুক্তির জরুরি যোগাযোগে সঙ্গে সঙ্গে ফোন করব। এরপর incident response নিয়ে গ্রাহক সিদ্ধান্ত নেবেন।'] },
            { q: ['A finding has CVSS 9.8, but the machine is switched off from every network. How urgent is it?', 'একটি finding-এর CVSS 9.8, কিন্তু machine-টি কোনো network-এ যুক্ত নয়। কতটা জরুরি?'], a: ['Less urgent than the score suggests, because nobody can reach it now. I would record it, and require the fix before the machine is ever connected again.', 'Score যতটা বলছে ততটা জরুরি নয়, কারণ এখন কেউ সেখানে পৌঁছাতে পারে না। আমি এটি লিখে রাখব, আর machine আবার যুক্ত করার আগে ঠিক করা বাধ্যতামূলক করব।'] }
        ],
        labs: [
        { id: 'risk-budget', type: 'studio', minutes: 8, title: ['Spend a small security budget', 'ছোট বাজেটে নিরাপত্তা'],
                goal: ['A made-up clinic has 90 points to spend on security this year. Choose the protections and watch the four risks move on the map. The costs and effects are invented for practice.', 'কাল্পনিক একটি clinic এ বছর নিরাপত্তায় ৯০ point খরচ করতে পারবে। সুরক্ষা বাছুন, আর মানচিত্রে চারটি ঝুঁকি কীভাবে সরে দেখুন। খরচ ও প্রভাব অনুশীলনের জন্য বানানো।'],
                learn: ['Risk = likelihood × impact. Some protections make an event rarer, others make it hurt less. You need both kinds.', 'Risk = সম্ভাবনা × ক্ষতি। কিছু সুরক্ষা ঘটনার সম্ভাবনা কমায়, কিছু ক্ষতি কমায়। দুই ধরনেরই দরকার আছে।'],
                controls: [
                    { id: 'mfa', label: ['Login with a second step, MFA (20)', 'Login-এ দ্বিতীয় ধাপ, MFA (২০)'], type: 'check' }, { id: 'backup', label: ['Offline backups, tested (25)', 'Offline backup, পরীক্ষা করা (২৫)'], type: 'check' },
                    { id: 'patch', label: ['Regular updates (20)', 'নিয়মিত update (২০)'], type: 'check' }, { id: 'encrypt', label: ['Encrypted laptops (20)', 'Laptop encrypt করা (২০)'], type: 'check' },
                    { id: 'training', label: ['Staff training (15)', 'কর্মীদের প্রশিক্ষণ (১৫)'], type: 'check' }, { id: 'box', label: ['Expensive new firewall (60)', 'দামি নতুন firewall (৬০)'], type: 'check' },
                    { id: 'rest', label: ['The risk that is left', 'যে ঝুঁকি রয়ে গেল'], type: 'select', options: [{ id: 'silent', text: ['Say nothing about it', 'কাউকে কিছু না বলা'] }, { id: 'owner', text: ['Write it down with an owner and a review date', 'দায়িত্বপ্রাপ্ত ব্যক্তি ও পর্যালোচনার তারিখসহ লিখে রাখা'] }] }],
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
                    s += `<text x="175" y="272" text-anchor="middle" font-size="13" fill="var(--ink)">${p(['Likelihood →', 'সম্ভাবনা →'])}</text><text transform="translate(40 135) rotate(-90)" text-anchor="middle" font-size="13" fill="var(--ink)">${p(['Impact →', 'ক্ষতি →'])}</text>`;
                    const list = r.list.map((k, j) => `<li style="margin:.35rem 0"><b>${j + 1}. ${p(k.name)}</b><br>${k.l2} × ${k.i2} = ${k.score}${k.score !== k.l * k.i ? ` (${p(['was', 'আগে'])} ${k.l * k.i})` : ''}</li>`).join(''), over = r.cost > 90;
                    return `<div style="display:flex;flex-wrap:wrap;gap:1rem;align-items:center"><svg viewBox="22 14 270 265" style="flex:1 1 230px;max-width:330px" role="img" aria-label="${p(['Risk map', 'ঝুঁকির মানচিত্র'])}">${s}</svg><div style="flex:1 1 180px"><ul style="list-style:none;margin:0;padding:0;line-height:1.4">${list}</ul><div style="height:12px;border-radius:6px;background:var(--line);margin-top:.8rem;overflow:hidden"><div style="height:100%;width:${Math.min(100, r.cost / 0.9)}%;background:${over ? '#d65a4a' : 'var(--accent)'}"></div></div><p style="margin:.3rem 0"><b>${p(['Spent', 'খরচ'])} ${r.cost} / 90${over ? ' · ' + p(['over budget', 'বাজেটের বেশি']) : ''}</b></p></div></div>`;
                },
                tasks: [
                    { text: ['Stay within 90 points and get every risk out of the red (below 15)', '৯০ point-এর মধ্যে থেকে সব ঝুঁকি লাল ঘর থেকে সরান (১৫-র নিচে)'], hint: ['Look for the protection that helps two risks at once.', 'কোন সুরক্ষা একসঙ্গে দুটি ঝুঁকি কমায় খুঁজুন।'], check: v => { const r = riskNow(v); return r.cost <= 90 && r.list.every(k => k.score < 15); } },
                    { text: ['Bring every risk down to 5 or less, still within 90', '৯০-এর মধ্যেই প্রতিটি ঝুঁকি ৫ বা তার কমে নামান'], hint: ['The most expensive item is not the most useful. Give each risk its own best protection.', 'সবচেয়ে দামি জিনিসটি সবচেয়ে কাজের নয়। প্রতিটি ঝুঁকির জন্য তার উপযুক্ত সুরক্ষা নিন।'], check: v => { const r = riskNow(v); return r.cost <= 90 && r.list.every(k => k.score <= 5); } },
                    { text: ['No risk is zero. Decide how to treat what is left', 'কোনো ঝুঁকিই শূন্য হয় না। যা রয়ে গেল তার ব্যবস্থা ঠিক করুন'], hint: ['Someone has to know about it and look again later.', 'কাউকে বিষয়টি জানতে হবে, পরে আবার দেখতেও হবে।'], check: v => v.rest === 'owner' }],
                solution: { mfa: true, backup: true, patch: true, encrypt: true, training: false, box: false, rest: 'owner' },
                after: ['Four cheap habits did more than one costly box. The risk that stays is called residual risk, and a named person must accept it.', 'একটি দামি যন্ত্রের চেয়ে চারটি সস্তা অভ্যাস বেশি কাজ করল। যে ঝুঁকি রয়ে যায় তার নাম residual risk, নির্দিষ্ট একজনকে তা মেনে নিয়ে দায়িত্ব নিতে হয়।'] },
        { id: 'harden-server', type: 'terminal', minutes: 12, title: ['Lock down a careless server', 'অসাবধান server-কে আঁটসাঁট করা'],
                goal: ['A made-up school gave you its web server to clean up before it goes online. Four settings are too open. Type audit at any time to see what is still wrong.', 'কাল্পনিক একটি স্কুল online-এ যাওয়ার আগে তাদের web server ঠিক করতে দিয়েছে। চারটি setting বেশি খোলা। কী বাকি আছে দেখতে যেকোনো সময় audit লিখুন।'],
                learn: ['Three digits: owner, group, everyone else. Add 4 to read, 2 to write, 1 to run. A last digit of 0 shuts out strangers.', 'তিনটি সংখ্যা: owner, group, বাকি সবাই। পড়া ৪, লেখা ২, চালানো ১ যোগ করুন। শেষ সংখ্যা 0 হলে বাইরের কেউ কিছুই পারে না।'],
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
                    { text: ['Find the file in /srv that everyone may change (mode 777)', '/srv-এ যে file সবাই বদলাতে পারে (mode 777) তা খুঁজুন'], hint: ['find /srv -perm 777', 'find /srv -perm 777'], check: c => c.cmd.startsWith('find') && c.out.trim() === '/srv/school/deploy.sh' },
                    { text: ['Let only the owner change deploy.sh; it must still run', 'deploy.sh শুধু owner বদলাতে পারবে, তবে file-টি যেন চলে'], hint: ['Owner 7, and no 2 in the other digits. For example 750.', 'Owner 7, অন্য সংখ্যায় লেখার 2 থাকবে না। যেমন 750।'], check: c => { const m = [...c.mode('/srv/school/deploy.sh').slice(-3)].map(Number); return m[0] === 7 && !(m[1] & 2) && !(m[2] & 2); } },
                    { text: ['A hidden file holds the database password. Close it to strangers', 'একটি লুকানো file-এ database-এর password আছে। বাইরের সবার জন্য বন্ধ করুন'], hint: ['Hidden names start with a dot: ls -la /srv/school. Then chmod with a last digit of 0.', 'লুকানো নাম dot দিয়ে শুরু হয়: ls -la /srv/school। তারপর শেষ সংখ্যা 0 দিয়ে chmod।'], check: c => { const m = [...c.mode('/srv/school/.env').slice(-3)].map(Number); return m[2] === 0 && m[0] >= 4; } },
                    { text: ['Make the private key readable by its owner alone', 'Private key যেন শুধু owner পড়তে পারে'], hint: ['chmod 600 ~/.ssh/id_ed25519', 'chmod 600 ~/.ssh/id_ed25519'], check: c => ['600', '400'].includes(c.mode('/home/admin/.ssh/id_ed25519').slice(-3)) },
                    { text: ['Stop root from logging in over SSH', 'SSH দিয়ে root-এর login বন্ধ করুন'], hint: ["sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config", "sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config"], check: c => /^PermitRootLogin no$/m.test(c.read('/etc/ssh/sshd_config') || '') },
                    { text: ['Run audit and see four OKs', 'audit চালিয়ে চারটি OK দেখুন'], hint: ['Type audit. It names what is still open.', 'audit লিখুন। কী এখনো খোলা তা বলে দেবে।'], check: c => c.cmd === 'audit' && !c.out.includes('OPEN') }],
                solution: ['find /srv -perm 777', 'ls -la /srv/school', 'chmod 750 /srv/school/deploy.sh', 'chmod 640 /srv/school/.env', 'chmod 600 ~/.ssh/id_ed25519', "sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config", 'audit'],
                after: ['On a real server, restart SSH after editing its settings, and keep your current session open until a new login works. Then turn off password login and use keys only.', 'আসল server-এ setting বদলানোর পর SSH restart করতে হয়, আর নতুন login কাজ করছে নিশ্চিত না হওয়া পর্যন্ত পুরোনো session বন্ধ করবেন না। এরপর password login বন্ধ করে শুধু key ব্যবহার করুন।'] },
        { id: 'port-scan', type: 'terminal', minutes: 15, title: ['Scan a practice network', 'অনুশীলনের network scan করা'],
                goal: ['Meghna Books, a made-up company, signed a permission letter for its small network. Read the scope, find the machines, and pick out the weakest door. The nmap here is a copy that never leaves your page.', 'কাল্পনিক কোম্পানি Meghna Books তাদের ছোট network পরীক্ষার অনুমতিপত্রে সই করেছে। Scope পড়ুন, machine খুঁজুন, সবচেয়ে দুর্বল দরজাটি বের করুন। এখানকার nmap একটি অনুকরণ, আপনার পেজের বাইরে যায় না।'],
                learn: ['nmap -sn finds machines, nmap -sV names the programs behind the ports, and -p- checks all 65,535 ports instead of the usual 1,000.', 'nmap -sn machine খোঁজে, nmap -sV port-এর পেছনের program-এর নাম বলে, আর -p- সাধারণ ১,০০০-এর বদলে সব ৬৫,৫৩৫ port দেখে।'],
                files: { 'scope.txt': 'PERMISSION LETTER (practice)\nALLOWED:     10.20.30.0/24\nNOT ALLOWED: 10.20.30.1  (router, owned by the internet provider)\nTests: scanning only. No password guessing.\n' },
                state: { closed: [] },
                commands: {
                    nmap,
                    ufw: (a, ctx) => { const m = a.join(' ').match(/^deny (\d+)(\/tcp)?$/); if (!m) return 'Use: ufw deny PORT'; ctx.state.closed.push(Number(m[1])); return `Rule added on files.meghna.example: port ${m[1]} is now blocked from outside.`; }
                },
                tasks: [
                    { text: ['Read the permission letter', 'অনুমতিপত্রটি পড়ুন'], hint: ['cat scope.txt', 'cat scope.txt'], check: c => c.out.includes('NOT ALLOWED') },
                    { text: ['Find which machines are up in 10.20.30.0/24, leaving out the forbidden address', '10.20.30.0/24-এ কোন কোন machine চালু আছে খুঁজুন, নিষিদ্ধ ঠিকানা বাদ দিয়ে'], hint: ['nmap -sn 10.20.30.0/24 --exclude THE_ADDRESS', 'nmap -sn 10.20.30.0/24 --exclude ঠিকানাটি'], check: c => c.out.includes('2 hosts up') },
                    { text: ['See the program versions on files.meghna.example', 'files.meghna.example-এর program-গুলোর version দেখুন'], hint: ['nmap -sV and its address, which ends in .20', 'nmap -sV, তারপর তার ঠিকানা, শেষে .20'], check: c => c.out.includes('telnetd') },
                    { text: ['The same machine hides a service on an unusual port. Submit that port number', 'একই machine-এ অস্বাভাবিক port-এ একটি service লুকিয়ে আছে। Port নম্বরটি submit করুন'], hint: ['Scan again with -sV -p- and type: submit NUMBER', '-sV -p- দিয়ে আবার scan করে লিখুন: submit নম্বর'], check: c => c.answer === '8081' },
                    { text: ['Submit the port of the remote-login service that sends passwords unprotected', 'যে remote-login service password খোলা অবস্থায় পাঠায় তার port submit করুন'], hint: ['SSH protects the login. Which older service does the same job without protection?', 'SSH login সুরক্ষিত রাখে। কোন পুরোনো service একই কাজ সুরক্ষা ছাড়া করে?'], check: c => c.answer === '23' },
                    { text: ['The owner asks you to help. Block that port and prove it with a new scan', 'মালিক সাহায্য চাইলেন। Port-টি বন্ধ করে নতুন scan দিয়ে প্রমাণ দিন'], hint: ['ufw deny PORT, then scan the machine again.', 'ufw deny PORT লিখে machine-টি আবার scan করুন।'], check: c => /nmap/.test(c.cmd) && /23\/tcp\s+filtered/.test(c.out) }],
                solution: ['cat scope.txt', 'nmap -sn 10.20.30.0/24 --exclude 10.20.30.1', 'nmap -sV 10.20.30.20', 'nmap -sV -p- 10.20.30.20', 'submit 8081', 'submit 23', 'ufw deny 23', 'nmap -sV 10.20.30.20'],
                after: ['Blocking a port is the quick repair. The lasting one is to remove Telnet and use SSH, close anonymous FTP and take the forgotten panel offline. Then scan again next month, because new doors appear.', 'Port বন্ধ করা দ্রুত সমাধান। স্থায়ী সমাধান হলো Telnet সরিয়ে SSH ব্যবহার, anonymous FTP বন্ধ, আর ভুলে যাওয়া panel নামিয়ে ফেলা। পরের মাসে আবার scan করুন, কারণ নতুন দরজা খোলে।'] },
        { id: 'crack-time', type: 'studio', minutes: 10, sticky: true, title: ['How long does a password last?', 'একটি password কতক্ষণ টেকে?'],
                goal: ['A made-up site lost its table of password hashes. See how long an attacker needs, first by changing the password, then by changing how the site stores it.', 'কাল্পনিক একটি সাইটের password hash-এর table চুরি গেছে। আক্রমণকারীর কত সময় লাগবে দেখুন, আগে password বদলে, তারপর সাইটের রাখার পদ্ধতি বদলে।'],
                learn: ['Average time = half of all possible passwords ÷ guesses per second. Length multiplies the possibilities, a slow hash divides the guesses.', 'গড় সময় = সম্ভাব্য সব password-এর অর্ধেক ÷ সেকেন্ডে অনুমান। দৈর্ঘ্য বাড়লে সম্ভাবনা গুণ হয়, ধীর hash হলে অনুমানের গতি ভাগ হয়।'],
                controls: [
                    { id: 'length', label: ['Password length', 'Password-এর দৈর্ঘ্য'], type: 'range', min: 6, max: 18, step: 1, value: 8 },
                    { id: 'set', label: ['Characters used', 'কোন অক্ষর'], type: 'select', value: 'lower', options: [{ id: 'lower', text: ['Small letters (26)', 'ছোট হাতের অক্ষর (২৬)'] }, { id: 'mixed', text: ['Letters and digits (62)', 'অক্ষর ও সংখ্যা (৬২)'] }, { id: 'all', text: ['With symbols too (95)', 'চিহ্নসহ (৯৫)'] }] },
                    { id: 'hash', label: ['How the site stores it', 'সাইট কীভাবে রাখে'], type: 'select', value: 'fast', options: [{ id: 'fast', text: ['Fast hash (MD5 type)', 'দ্রুত hash (MD5 ধরনের)'] }, { id: 'bcrypt', text: ['bcrypt, slow and salted', 'bcrypt, ধীর ও salt-সহ'] }] },
                    { id: 'cost', label: ['bcrypt cost', 'bcrypt cost'], type: 'range', min: 5, max: 14, step: 1, value: 5 },
                    { id: 'leaked', label: ['The user reuses a password from an old leak', 'ব্যবহারকারী পুরোনো ফাঁস হওয়া password-ই দেন'], type: 'check' },
                    { id: 'block', label: ['The site refuses passwords from known leaks', 'ফাঁস হওয়া password সাইট নেয় না'], type: 'check' }],
                view: (v, p) => {
                    const c = crack(v), lo = -2, hi = 18, lg = Math.max(lo, Math.min(hi, Math.log10(Math.max(1e-2, c.seconds)))), x = t => 20 + (t - lo) / (hi - lo) * 380, marks = [[0, ['1 second', '১ সেকেন্ড']], [3.556, ['1 hour', '১ ঘণ্টা']], [7.5, ['1 year', '১ বছর']], [9.5, ['100 years', '১০০ বছর']], [17.64, ['age of the universe', 'মহাবিশ্বের বয়স']]];
                    const good = c.seconds > 100 * YEAR, bad = c.seconds < 86400, colour = good ? '#3f9a6b' : bad ? '#cf4f40' : '#d99a2b';
                    let s = '';
                    s += `<rect x="20" y="8" width="380" height="18" rx="9" fill="var(--line)"/><rect x="20" y="8" width="${Math.max(6, x(lg) - 20)}" height="18" rx="9" fill="${colour}"/>`;
                    marks.forEach(([t, name], i) => { const e = i === marks.length - 1; s += `<path d="M${x(t)} 4v26" stroke="var(--ink)" stroke-width="1.5"/><text x="${e ? 404 : x(t)}" y="${i % 2 ? 66 : 47}" text-anchor="${e ? 'end' : 'middle'}" font-size="14" fill="var(--ink)">${p(name)}</text>`; });
                    const row = (a, b) => `<div style="display:flex;justify-content:space-between;gap:1rem;border-top:1px solid var(--line);padding:.35rem 0"><span>${a}</span><b>${b}</b></div>`;
                    return `<p style="margin:0">${p(['Average time to find it', 'খুঁজে পেতে গড় সময়'])}</p><p style="margin:.1rem 0 .6rem;font-size:1.7rem;font-weight:800;color:${colour}">${c.stolen ? p(['At once: it is in the list', 'সঙ্গে সঙ্গে: তালিকাতেই আছে']) : span(c.seconds, p)}</p><svg viewBox="0 0 420 74" width="100%" role="img" aria-label="${p(['Time scale', 'সময়ের মাপকাঠি'])}">${s}</svg>${row(p(['Possible passwords', 'সম্ভাব্য password']), `${SETS[v.set]}<sup>${v.length}</sup>`)}${row(p(['Guesses per second (assumed)', 'সেকেন্ডে অনুমান (ধরে নেওয়া)']), Math.round(c.rate).toLocaleString('en-US'))}${row(p(['Time for one honest login (assumed)', 'একটি সাধারণ login-এ সময় (ধরে নেওয়া)']), (c.login < 1 ? '< 1' : Math.round(c.login)) + ' ms')}<p style="font-size:.85rem;color:var(--ink-soft)">${p(['Simplified: the password is truly random and the attacker has one strong graphics card, with rounded speeds. People choose guessable words, so real passwords fall sooner.', 'সরল হিসাব: password পুরোপুরি random, আর আক্রমণকারীর একটি শক্তিশালী graphics card, গতি মোটামুটি ধরা। মানুষ অনুমানযোগ্য শব্দ বাছে, তাই বাস্তবে আরও আগে ভাঙে।'])}</p>`;
                },
                tasks: [
                    { text: ['Keep the fast hash. Change only the password until it lasts 100 years', 'দ্রুত hash-ই রাখুন। শুধু password বদলে ১০০ বছর টেকান'], hint: ['Try adding symbols first, then try adding length. Which helps more?', 'আগে চিহ্ন যোগ করে দেখুন, তারপর দৈর্ঘ্য বাড়ান। কোনটিতে বেশি লাভ?'], check: v => v.hash === 'fast' && !v.leaked && crack(v).seconds > 100 * YEAR },
                    { text: ['Now a user picks only 8 letters and digits. Protect them with bcrypt: 100 years, and a login under 300 ms', 'এবার ব্যবহারকারী মাত্র ৮টি অক্ষর ও সংখ্যা নিলেন। bcrypt দিয়ে বাঁচান: ১০০ বছর টিকবে, login ৩০০ ms-এর কম'], hint: ['Length 8, 62 characters, bcrypt. Each extra step of cost doubles the work for both sides.', 'দৈর্ঘ্য ৮, ৬২ অক্ষর, bcrypt। cost এক ধাপ বাড়ালে দুই পক্ষেরই কাজ দ্বিগুণ হয়।'], check: v => v.hash === 'bcrypt' && v.length === 8 && v.set === 'mixed' && !v.leaked && crack(v).seconds > 100 * YEAR && crack(v).login < 300 },
                    { text: ['Keep all that, but let the user reuse a leaked password. What happens?', 'সব একই রেখে ব্যবহারকারীকে ফাঁস হওয়া password দিতে দিন। কী হয়?'], hint: ['Tick the box about the old leak.', 'পুরোনো ফাঁসের ঘরে টিক দিন।'], check: v => v.hash === 'bcrypt' && v.leaked && !v.block },
                    { text: ['Add the protection that stops this', 'যে সুরক্ষা এটি থামায় তা যোগ করুন'], hint: ['The site can check a new password against known leaks.', 'নতুন password ফাঁসের তালিকায় আছে কি না সাইট মিলিয়ে দেখতে পারে।'], check: v => v.hash === 'bcrypt' && v.leaked && v.block && crack(v).seconds > 100 * YEAR }],
                solution: [{ length: 14, set: 'mixed' }, { length: 8, set: 'mixed', hash: 'bcrypt', cost: 11 }, { length: 8, set: 'mixed', hash: 'bcrypt', cost: 11, leaked: true }, { length: 8, set: 'mixed', hash: 'bcrypt', cost: 11, leaked: true, block: true }],
                after: ['Users: long and never reused, kept in a password manager, plus MFA. Sites: a slow, salted hash, and a check against known leaks. OWASP puts Argon2id first and bcrypt for older systems.', 'ব্যবহারকারী: লম্বা password, এক জায়গারটি অন্য জায়গায় নয়, password manager-এ রাখা, সঙ্গে MFA। সাইট: salt-সহ ধীর hash, আর ফাঁসের তালিকা মিলিয়ে দেখা। OWASP প্রথমে Argon2id, পুরোনো system-এর জন্য bcrypt বলে।'] },
        { id: 'fix-first', type: 'triage', minutes: 8, title: ['Fix today, plan, or check first?', 'আজই ঠিক, পরিকল্পনা, না আগে যাচাই?'],
                goal: ['A scanner checked a made-up college and returned seven findings. One small team must repair them. Put each one in the right queue.', 'Scanner কাল্পনিক একটি কলেজ পরীক্ষা করে সাতটি finding দিল। ঠিক করবে ছোট একটি দল। প্রতিটিকে ঠিক সারিতে রাখুন।'],
                learn: ['Ask three things: can strangers reach it, is it already being used in real attacks, and what is lost if it works? The score comes after that.', 'তিনটি প্রশ্ন করুন: বাইরের কেউ পৌঁছাতে পারে কি, আসল আক্রমণে ব্যবহার হচ্ছে কি, আর সফল হলে কী হারাবে? Score আসে এর পরে।'],
                columns: [['Finding', 'Finding'], ['Score', 'Score'], ['What you know', 'যা জানা আছে']],
                labels: [{ id: 'today', text: ['Fix today', 'আজই ঠিক'] }, { id: 'plan', text: ['Plan for this month', 'এ মাসের পরিকল্পনায়'] }, { id: 'verify', text: ['Check by hand first', 'আগে হাতে যাচাই'] }],
                items: [
                    { cells: [['Old VPN gateway', 'পুরোনো VPN gateway'], '8.1', ['Open to the internet. Listed as used in real attacks', 'Internet-এ খোলা। আসল আক্রমণে ব্যবহৃত বলে তালিকায় আছে']], answer: 'today', why: ['Reachable by anyone and already used by criminals. This beats a higher score elsewhere.', 'যে কেউ পৌঁছাতে পারে, অপরাধীরা ব্যবহারও করছে। অন্য কোথাও বেশি score থাকলেও এটিই আগে।'] },
                    { cells: [['Printer software', 'Printer-এর software'], '9.8', ['In a lab network with no internet and no student data', 'Internet ও শিক্ষার্থীর data নেই এমন ল্যাব network-এ']], answer: 'plan', why: ['A severe score, but few can reach it and little would be lost. Update it in the normal round.', 'Score গুরুতর, তবে খুব কম মানুষ পৌঁছাতে পারে, ক্ষতিও সামান্য। নিয়মিত update-এর সময় ঠিক করুন।'] },
                    { cells: [['Admin page still uses the password from the manual', 'Admin পেজে এখনো manual-এর password'], ['no score', 'score নেই'], ['Reachable from the internet. Holds exam results', 'Internet থেকে খোলা যায়। পরীক্ষার ফল আছে']], answer: 'today', why: ['There is no CVE for a default password, yet anyone can walk in. The fix takes five minutes.', 'Default password-এর কোনো CVE নেই, তবু যে কেউ ঢুকে পড়তে পারে। ঠিক করতে লাগে পাঁচ মিনিট।'] },
                    { cells: [['Web server “may be” vulnerable, guessed from its version', 'Version দেখে অনুমান: web server দুর্বল “হতে পারে”'], '7.5', ['Linux often repairs a package without changing the main version number', 'Linux অনেক সময় মূল version নম্বর না বদলেই package ঠিক করে']], answer: 'verify', why: ['The scanner did not test it. Compare the exact package version with the notice from the Linux maker.', 'Scanner আসলে পরীক্ষা করেনি। Linux নির্মাতার বিজ্ঞপ্তির সঙ্গে package-এর হুবহু version মেলান।'] },
                    { cells: [['The website does not send one security header', 'Website একটি security header পাঠায় না'], '3.1', ['No known way to use it on these pages', 'এই পেজগুলোতে কাজে লাগানোর জানা উপায় নেই']], answer: 'plan', why: ['Good to add, not a reason to work tonight.', 'যোগ করা ভালো, তবে আজ রাত জাগার কারণ নেই।'] },
                    { cells: [['Backup folder with student records opens without login', 'শিক্ষার্থীদের record-সহ backup folder login ছাড়াই খোলে'], '5.3', ['Found on the public website', 'Public website-এ পাওয়া গেছে']], answer: 'today', why: ['A medium score, but people’s private data is open now. Close it, then check who already downloaded it.', 'Score মাঝারি, কিন্তু মানুষের ব্যক্তিগত data এখনই খোলা। বন্ধ করুন, তারপর দেখুন কে কে নামিয়েছে।'] },
                    { cells: [['Two scanners disagree: one says open, one says fixed', 'দুই scanner দুই কথা বলছে: একটি বলে সমস্যা আছে, একটি বলে ঠিক হয়েছে'], '6.5', ['Internal file server, updated last week', 'ভেতরের file server, গত সপ্তাহে update হয়েছে']], answer: 'verify', why: ['One of the results is wrong. A short manual check saves hours of needless work.', 'একটি ফল ভুল। হাতে ছোট একটি পরীক্ষা অনেক ঘণ্টার অযথা কাজ বাঁচায়।'] }],
                after: ['The 9.8 waited and the finding without a score came first. Write your reason next to each decision, so others can question it.', '9.8 অপেক্ষায় রইল, score ছাড়া finding-টি আগে এল। প্রতিটি সিদ্ধান্তের পাশে কারণ লিখুন, যাতে অন্যরা প্রশ্ন করতে পারেন।'] },
        { id: 'root-script', type: 'terminal', minutes: 15, title: ['One careless script, and the fix', 'একটি অসাবধান script ও তার সমাধান'],
                goal: ['You are a normal user on a made-up practice machine, and you have permission to test it. Find how a normal user could become root, prove it without harm, then switch to the administrator and close the hole.', 'কাল্পনিক অনুশীলনের machine-এ আপনি সাধারণ user, পরীক্ষার অনুমতি আছে। সাধারণ user কীভাবে root হতে পারে খুঁজুন, ক্ষতি না করে প্রমাণ দিন, তারপর administrator হয়ে ফাঁকটি বন্ধ করুন।'],
                learn: ['cron runs jobs by the clock. If root runs a script and everyone may write to it, any line you add will run as root.', 'cron ঘড়ি ধরে কাজ চালায়। root যে script চালায় তাতে সবাই লিখতে পারলে, আপনার যোগ করা লাইনও root হিসেবে চলবে।'],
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
                    { text: ['Find the job that runs as root', 'যে কাজটি root হিসেবে চলে তা খুঁজুন'], hint: ['grep root /etc/cron.d/backup, or read every file in /etc/cron.d', 'grep root /etc/cron.d/backup, অথবা /etc/cron.d-এর সব file পড়ুন'], check: c => c.out.includes('root /opt/backup/backup.sh') },
                    { text: ['Look at the permissions of that script', 'সেই script-এর permission দেখুন'], hint: ['ls -l /opt/backup. What does the last group of three letters allow?', 'ls -l /opt/backup। শেষ তিনটি অক্ষর কী অনুমতি দেয়?'], check: c => c.out.includes('-rwxrwxrwx') },
                    { text: ['Add one harmless line that writes the current user to /tmp/proof.txt', 'একটি নিরীহ লাইন যোগ করুন, যা এখনকার user-এর নাম /tmp/proof.txt-এ লেখে'], hint: ['echo "id > /tmp/proof.txt" >> /opt/backup/backup.sh', 'echo "id > /tmp/proof.txt" >> /opt/backup/backup.sh'], check: c => /^(id|whoami)\s*>\s*\/tmp\/\S+$/m.test(c.read('/opt/backup/backup.sh') || '') },
                    { text: ['Let a minute pass, then read the proof', 'এক মিনিট যেতে দিন, তারপর প্রমাণ পড়ুন'], hint: ['wait-minute, then cat /tmp/proof.txt', 'wait-minute, তারপর cat /tmp/proof.txt'], check: c => /\/tmp\//.test(c.cmd) && /^(cat|head|tail)/.test(c.cmd) && /uid=0\(root\)|^root$/m.test(c.out) },
                    { text: ['Become the administrator. Remove your line and let only root write to the script', 'Administrator হন। নিজের লাইনটি মুছুন, script-এ লেখার অধিকার শুধু root-কে দিন'], hint: ["become-admin, then sed -i '/proof/d' /opt/backup/backup.sh, then chmod 755 on it", "become-admin, তারপর sed -i '/proof/d' /opt/backup/backup.sh, তারপর chmod 755"], check: c => { const m = c.state.modes?.['/opt/backup/backup.sh']; return Boolean(m) && !(m[1] & 2) && !(m[2] & 2) && (m[0] & 1) === 1 && !/\/tmp\//.test(c.read('/opt/backup/backup.sh')) && /tar czf/.test(c.read('/opt/backup/backup.sh')); } },
                    { text: ['Wait again and see a normal, clean backup', 'আবার অপেক্ষা করে দেখুন সাধারণ backup-ই হচ্ছে'], hint: ['wait-minute', 'wait-minute'], check: c => { const m = c.state.modes?.['/opt/backup/backup.sh']; return /wait-minute/.test(c.cmd) && Boolean(m) && !(m[2] & 2) && c.state.ran?.clean === true; } }],
                solution: ['cat /etc/cron.d/backup', 'ls -l /opt/backup', 'echo "id > /tmp/proof.txt" >> /opt/backup/backup.sh', 'wait-minute', 'cat /tmp/proof.txt', 'become-admin', "sed -i '/proof/d' /opt/backup/backup.sh", 'chmod 755 /opt/backup/backup.sh', 'wait-minute'],
                after: ['You proved root access by printing a name, and touched nothing private. The defence: root should run only files that root alone can change, and someone should review scheduled jobs regularly.', 'শুধু একটি নাম লিখে root access প্রমাণ করলেন, গোপন কিছুতে হাত দেননি। প্রতিকার: root শুধু এমন file চালাবে যা root ছাড়া কেউ বদলাতে পারে না, আর নির্ধারিত কাজের তালিকা নিয়মিত দেখতে হবে।'] },
        { id: 'xor-note', type: 'code', minutes: 40, title: ['Break a weak home-made cipher', 'নিজে বানানো দুর্বল cipher ভাঙুন'],
 goal: ['A practice app “protects” notes by XOR with one secret number from 0 to 255. Show why this is not encryption: recover the key and the text without being told either.', 'অনুশীলনের একটি app ০ থেকে ২৫৫-এর একটি গোপন সংখ্যা দিয়ে XOR করে নোট “রক্ষা” করে। এটি কেন encryption নয় দেখান: key ও লেখা দুটিই নিজে বের করুন।'],
 learn: ['There are only 256 keys, so try all of them. The hard part is telling a real sentence from noise. Score each result: normal English has many spaces and letters such as e, t, a, o, and no control characters.', 'Key মাত্র ২৫৬টি, তাই সব চেষ্টা করা যায়। কঠিন অংশ হলো আসল বাক্য চেনা। প্রতিটি ফলে নম্বর দিন: সাধারণ ইংরেজিতে অনেক space আর e, t, a, o থাকে, control character থাকে না।'],
 after: ['A small key space and patterns that survive are how home-made ciphers fall. Use a well-tested library and a proper key, never your own cipher.', 'ছোট key space আর থেকে যাওয়া pattern, এভাবেই নিজের বানানো cipher ভাঙে। পরীক্ষিত library ও ঠিকমতো key ব্যবহার করুন, নিজের cipher নয়।'],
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
 { args: ['674f4f5e0a4b5e0a5e424f0a464348584b58530a4b5e0a4443444f'], want: { key: 42, text: 'Meet at the library at nine' }, label: ['A short English note', 'ছোট ইংরেজি নোট'] },
 { args: ['9ca0ade8bbadbabeadbae8baa7a7a5e8aba7acade8a1bbe8aba0a9a6afadace8adbeadbab1e89bbda6aca9b1e6'], want: { key: 200, text: 'The server room code is changed every Sunday.' }, label: ['A key above 127', '১২৭-এর বড় key'] },
 { args: ['716d6460726421656e216f6e752176736875642171607272766e736572216e6f217160716473'], want: { key: 1, text: 'please do not write passwords on paper' }, label: ['A key that keeps text readable: noise can look like words', 'যে key-তে লেখা পড়ার মতোই থাকে: noise-ও শব্দের মতো দেখায়'] },
 { args: ['54686973206e6f746520776173206e657665722068696464656e20617420616c6c2e'], want: { key: 0, text: 'This note was never hidden at all.' }, label: ['The key may even be 0', 'Key 0-ও হতে পারে'] }] },
        { id: 'attack-paths', type: 'code', minutes: 60, title: ['Cut the most attack paths with one fix', 'এক সমাধানে সবচেয়ে বেশি attack path কাটুন'],
 goal: ['Your report on a made-up office lists weaknesses that let an attacker move from one machine to another. The owner can pay for one fix this week. Which one?', 'কাল্পনিক অফিসের report-এ এমন দুর্বলতা আছে যা দিয়ে আক্রমণকারী এক machine থেকে আরেকটিতে যায়। মালিক এই সপ্তাহে একটি সমাধানের খরচ দিতে পারবেন। কোনটি?'],
 learn: ['Draw machines as points and weaknesses as arrows. A path starts at the internet, visits no machine twice, and ends at the target. The best single fix is the weakness that lies on the most paths.', 'Machine হলো বিন্দু, দুর্বলতা হলো তীর। পথ internet থেকে শুরু, কোনো machine দুবার নয়, target-এ শেষ। যে দুর্বলতা সবচেয়ে বেশি পথে আছে, সেটিই সেরা একক সমাধান।'],
 after: ['The loudest scanner finding is often not on any path. Reports that show paths help owners spend little money well.', 'Scanner-এর সবচেয়ে ভয়ের ফল প্রায়ই কোনো পথে থাকে না। পথ দেখানো report মালিককে অল্প টাকা ঠিক জায়গায় খরচ করতে সাহায্য করে।'],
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
 { args: [[{ id: 'old-vpn', from: 'internet', to: 'office' }, { id: 'weak-password', from: 'office', to: 'files' }], 'internet', 'files'], want: { paths: 1, shortest: ['internet', 'office', 'files'], fix: 'old-vpn', left: 0 }, label: ['One path: a tie, so A to Z decides', 'একটি পথ: সমান হলে A থেকে Z'] },
 { args: [[{ id: 'web-bug', from: 'internet', to: 'web' }, { id: 'phishing', from: 'internet', to: 'laptop' }, { id: 'shared-admin', from: 'web', to: 'db' }, { id: 'shared-admin', from: 'laptop', to: 'db' }], 'internet', 'db'], want: { paths: 2, shortest: ['internet', 'web', 'db'], fix: 'shared-admin', left: 0 }, label: ['One shared admin password opens both ways', 'একই admin password দুই পথই খোলে'] },
 { args: [[{ id: 'a-loud-one', from: 'printer', to: 'db' }, { id: 'web-bug', from: 'internet', to: 'web' }, { id: 'open-port', from: 'web', to: 'db' }, { id: 'loop', from: 'web', to: 'internet' }], 'internet', 'db'], want: { paths: 1, shortest: ['internet', 'web', 'db'], fix: 'open-port', left: 0 }, label: ['A loud finding that no path uses, and a loop', 'কোনো পথে নেই এমন ভয়ের ফল, আর একটি loop'] },
 { args: [[{ id: 'web-bug', from: 'internet', to: 'web' }, { id: 'phishing', from: 'internet', to: 'laptop' }, { id: 'same-key', from: 'web', to: 'app' }, { id: 'rdp', from: 'laptop', to: 'app' }, { id: 'open-db', from: 'app', to: 'db' }, { id: 'direct', from: 'laptop', to: 'db' }], 'internet', 'db'], want: { paths: 3, shortest: ['internet', 'laptop', 'db'], fix: 'open-db', left: 1 }, label: ['Three paths: one fix cannot close all', 'তিনটি পথ: এক সমাধানে সব বন্ধ হয় না'] },
 { args: [[{ id: 'x', from: 'web', to: 'db' }], 'internet', 'db'], want: { paths: 0, shortest: null, fix: null, left: 0 }, label: ['No way in', 'ঢোকার পথ নেই'] }] }
    ]
    });
}
