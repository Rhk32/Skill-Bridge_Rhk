// Sector: SOC analyst and digital forensics. All logs, mails, people and companies are made up.
{
    const two = n => String(n).padStart(2, '0');
    // A short auth.log: one patient attacker, one lazy scanner and two honest users.
    const AUTH = (() => {
        const out = [], add = (h, m, s, text) => out.push(`Jan 12 ${two(h)}:${two(m)}:${two(s)} web01 ${text}`), bad = '203.0.113.77';
        add(1, 50, 3, 'sshd[790]: Failed password for root from 198.51.100.9 port 40112 ssh2'); add(1, 50, 9, 'sshd[790]: Failed password for root from 198.51.100.9 port 40118 ssh2');
        ['root', 'root', 'root', 'invalid user admin', 'invalid user admin', 'invalid user test', 'karim', 'karim', 'rima', 'rima', 'rima', 'rima', 'rima', 'rima'].forEach((u, i) => add(2, 14 + Math.floor(i / 4), (i * 13) % 60, `sshd[811]: Failed password for ${u} from ${bad} port ${50122 + i * 2} ssh2`));
        add(2, 18, 41, `sshd[811]: Accepted password for rima from ${bad} port 50160 ssh2`);
        add(2, 21, 10, 'sudo:     rima : TTY=pts/0 ; USER=root ; COMMAND=/usr/sbin/useradd -m svc-update'); add(2, 21, 11, 'useradd[902]: new user: name=svc-update, UID=1007'); add(2, 25, 30, 'sshd[811]: Disconnected from user rima ' + bad);
        add(9, 2, 12, 'sshd[1204]: Failed password for karim from 10.0.0.15 port 51800 ssh2'); add(9, 2, 20, 'sshd[1204]: Accepted password for karim from 10.0.0.15 port 51804 ssh2'); add(9, 30, 2, 'sshd[1250]: Accepted publickey for rima from 10.0.0.22 port 52010 ssh2');
        return out.join('\n') + '\n';
    })();
    const LOGINS = (() => {
        const r = [], add = (t, u, ip, c, ok) => r.push(`('2026-03-04 ${t}','${u}','${ip}','${c}','${ok ? 'ok' : 'fail'}')`);
        for (let i = 0; i < 9; i++) add(`03:${two(10 + i)}`, 'nadia', '203.0.113.50', 'NL', false);
        add('03:20', 'nadia', '203.0.113.50', 'NL', true); add('08:55', 'nadia', '10.1.4.20', 'BD', true); add('09:01', 'nadia', '10.1.4.20', 'BD', true);
        for (let i = 0; i < 7; i++) add(`11:${two(3 + i * 2)}`, 'print-service', '10.1.4.9', 'BD', false);
        add('09:12', 'tanvir', '10.1.4.31', 'BD', false); add('09:13', 'tanvir', '10.1.4.31', 'BD', true); add('09:20', 'sumi', '10.1.4.40', 'BD', true); add('13:40', 'sumi', '10.1.4.40', 'BD', true); add('10:05', 'farhan', '10.1.4.22', 'BD', false); add('10:06', 'farhan', '10.1.4.22', 'BD', true);
        return r.join(',');
    })();
    const WEB = (() => {
        const r = [];
        for (let i = 0; i < 12; i++) r.push(`('2026-03-04 ${two(9 + Math.floor(i / 2))}:${i % 2 ? '35' : '05'}','pc-nadia','cdn-sync.example',${i === 9 ? 48000000 : 2100})`);
        ['pc-nadia', 'pc-sumi', 'pc-tanvir', 'pc-farhan'].forEach((h, k) => { for (let i = 0; i < 4; i++) r.push(`('2026-03-04 ${two(9 + i)}:${two(7 + k * 11)}','${h}','mail.example',${12000 + k * 900 + i * 350})`); });
        for (let i = 0; i < 3; i++) r.push(`('2026-03-04 1${i}:41','pc-sumi','recipes.example',${3000 + i * 200})`);
        r.push("('2026-03-04 14:10','pc-tanvir','news.example',5400)", "('2026-03-04 14:20','pc-farhan','news.example',5100)");
        return r.join(',');
    })();
    // Real SHA-256, so the learner sees the same value a real tool would print.
    const sha256 = text => {
        const K = [], H = [], frac = x => (x - Math.floor(x)) * 4294967296 | 0; for (let n = 2; K.length < 64; n++) { let prime = true; for (let d = 2; d * d <= n; d++) if (n % d === 0) prime = false; if (prime) { if (H.length < 8) H.push(frac(Math.sqrt(n))); K.push(frac(Math.cbrt(n))); } }
        const b = [...new TextEncoder().encode(text)], bits = b.length * 8; b.push(128); while (b.length % 64 !== 56) b.push(0); for (let i = 7; i >= 0; i--) b.push(Math.floor(bits / 256 ** i) & 255);
        const rot = (x, n) => x >>> n | x << 32 - n;
        for (let o = 0; o < b.length; o += 64) {
            const w = Array.from({ length: 16 }, (_, i) => b[o + i * 4] << 24 | b[o + i * 4 + 1] << 16 | b[o + i * 4 + 2] << 8 | b[o + i * 4 + 3]); for (let i = 16; i < 64; i++) { const x = w[i - 15], y = w[i - 2]; w[i] = w[i - 16] + (rot(x, 7) ^ rot(x, 18) ^ x >>> 3) + w[i - 7] + (rot(y, 17) ^ rot(y, 19) ^ y >>> 10) | 0; }
            let [a, c, d, e, f, g, h, k] = H; for (let i = 0; i < 64; i++) { const t1 = k + (rot(f, 6) ^ rot(f, 11) ^ rot(f, 25)) + (f & g ^ ~f & h) + K[i] + w[i] | 0, t2 = (rot(a, 2) ^ rot(a, 13) ^ rot(a, 22)) + (a & c ^ a & d ^ c & d) | 0; k = h; h = g; g = f; f = e + t1 | 0; e = d; d = c; c = a; a = t1 + t2 | 0; }
            [a, c, d, e, f, g, h, k].forEach((v, i) => { H[i] = H[i] + v | 0; });
        }
        return H.map(v => (v >>> 0).toString(16).padStart(8, '0')).join('');
    };
    const USB = 'PRACTICE DISK IMAGE\nfile: notes.txt     created 2026-11-03 09:10\nfile: question.pdf  created 2026-11-03 22:16\nfile: photo.jpg     created 2026-11-01 18:40\n';
    // Minutes at which failed logins arrived from each address, in one made-up hour.
    const SOURCES = [
        { id: 'fast', evil: true, name: ['Attacker 1: fast guessing', 'আক্রমণকারী ১: দ্রুত অনুমান'], at: Array.from({ length: 20 }, (_, i) => 8 + i * 0.1) },
        { id: 'spray', evil: true, name: ['Attacker 2: one try on each of 15 accounts', 'আক্রমণকারী ২: ১৫টি account-এ একবার করে'], at: Array.from({ length: 15 }, (_, i) => 20 + i) },
        { id: 'slow', evil: true, name: ['Attacker 3: patient, every 5 minutes', 'আক্রমণকারী ৩: ধৈর্যশীল, ৫ মিনিট পরপর'], at: Array.from({ length: 12 }, (_, i) => 2 + i * 5) },
        { id: 'rima', name: ['Rima forgot her new password', 'Rima নতুন password ভুলে গেছেন'], at: [31, 31.6, 32.4, 33.5] },
        { id: 'phone', name: ['An old phone still using last month’s password', 'পুরোনো phone, গত মাসের password দিয়ে চেষ্টা করছে'], at: Array.from({ length: 6 }, (_, i) => 4 + i * 10) },
        { id: 'office', name: ['A branch office, 40 people behind one address', 'একটি শাখা অফিস, এক ঠিকানার পেছনে ৪০ জন'], at: [3, 9, 17, 24, 30, 38, 47, 55] }
    ];
    // First minute at which the rule fires for this source, or null.
    const fires = (s, v) => { for (let i = v.count - 1; i < s.at.length; i++) if (s.at[i] - s.at[i - v.count + 1] <= v.window) return { from: s.at[i - v.count + 1], to: s.at[i] }; return null; };
    const rule = v => { const r = SOURCES.map(s => ({ ...s, hit: fires(s, v) })); return { r, caught: r.filter(s => s.evil && s.hit).length, noise: r.filter(s => !s.evil && s.hit).length, late: Math.max(...r.filter(s => s.evil).map(s => s.hit ? s.hit.to - s.at[0] : 99)) }; };

    SkillSectors.add({
        id: 'soc-forensics', checkedOn: '2026-12-23',
        intro: ['A security operations centre (SOC) watches the logs of an organisation day and night. Learn to tell a real attack from noise, react calmly, and keep evidence that others can trust.', 'Security operations centre (SOC) দিন-রাত একটি প্রতিষ্ঠানের log-এর ওপর নজর রাখে। আসল আক্রমণ আর সাধারণ শোরগোল আলাদা করতে, শান্তভাবে ব্যবস্থা নিতে, আর অন্যেরা ভরসা করতে পারে এমন প্রমাণ রাখতে শিখুন।'],
        jobs: ['SOC analyst level 1, security monitoring analyst, incident response trainee, digital forensics assistant. SOC work often includes night shifts.', 'SOC analyst level 1, security monitoring analyst, incident response trainee, digital forensics assistant। SOC-এর কাজে অনেক সময় রাতের shift থাকে।'],
        start: ['Basic networking and the Linux command line. The first modules of the Security foundations and Networking sectors are enough.', 'Network-এর ভিত্তি ও Linux command line। Security foundations ও Networking সেক্টরের প্রথম কয়েকটি মডিউলই যথেষ্ট।'],
        rules: [
            ['Logs and disks contain people’s private lives. Look only at what your case needs, and never share it outside the team.', 'Log ও disk-এ মানুষের ব্যক্তিগত জীবন থাকে। তদন্তে যতটুকু লাগে শুধু ততটুকু দেখুন, দলের বাইরে কখনো দেবেন না।'],
            ['Never work on the original evidence. Record its hash, make a copy, and examine the copy.', 'মূল প্রমাণের ওপর কখনো কাজ করবেন না। তার hash লিখে রাখুন, কপি বানান, কপিটি পরীক্ষা করুন।'],
            ['Write down who touched the evidence, when and why. A gap in this record, the chain of custody, can make evidence useless.', 'কে, কখন, কেন প্রমাণে হাত দিলেন লিখে রাখুন। এই তালিকার নাম chain of custody। এতে ফাঁক থাকলে প্রমাণ মূল্যহীন হয়ে যেতে পারে।'],
            ['Examine a phone or computer only when its owner, your organisation’s policy or a legal order allows it. An account name does not prove which person was at the keyboard.', 'মালিকের অনুমতি, প্রতিষ্ঠানের নীতি বা আইনি আদেশ থাকলে তবেই কারও phone বা কম্পিউটার পরীক্ষা করুন। Account-এর নাম থেকে প্রমাণ হয় না কে keyboard-এ ছিলেন।']
        ],
        university: { buet: ['CSE405 Cyber Security', 'CSE427 Network Security', 'CSE321 Computer Networks'], du: ['CSE 4217 Digital Forensics', 'CSE 3205 Information Security', 'CSE 3201 Computer Network'] },
        resources: {
            thmdef: { name: 'Room: Defensive Security Intro', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/defensivesecurityintro' },
            thmsoc: { name: 'Room: SOC Fundamentals', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/socfundamentals' },
            nacsoc: { name: 'Security Operations and the Defense Analyst', by: 'Splunk on Cisco Networking Academy', kind: 'course', access: 'account', url: 'https://www.netacad.com/courses/splunk-security-operations-and-the-defense-analyst' },
            winlog: { name: 'Room: Windows Fundamentals 2', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/windowsfundamentals2x0x' },
            nacsplunk: { name: 'Introduction to Splunk', by: 'Splunk on Cisco Networking Academy', kind: 'course', access: 'account', url: 'https://www.netacad.com/courses/splunk-introduction-to-splunk' },
            nacinv: { name: 'SOC Essentials: Investigating with Splunk', by: 'Splunk on Cisco Networking Academy', kind: 'course', access: 'account', url: 'https://www.netacad.com/courses/soc-essentials-investigating-with-splunk' },
            pond: { name: 'Room: Phishing Pond', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/phishingpond' },
            thmcti: { name: 'Room: Threat Intelligence Tools', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/threatinteltools' },
            kc7: { name: 'KC7 Cyber Detective: KQL 101', by: 'KC7 Foundation', kind: 'lab', access: 'account', url: 'https://kc7cyber.com/module/kql101', note: ['A detective game with the query language used by Microsoft security tools', 'Microsoft-এর security tool-এর query ভাষা নিয়ে গোয়েন্দা গেম'] },
            sigma: { name: 'Sigma detection rules', by: 'SigmaHQ', kind: 'tool', access: 'free', url: 'https://github.com/SigmaHQ/sigma', note: ['Thousands of open rules you can read', 'পড়ার মতো হাজার হাজার খোলা rule'] },
            attack: { name: 'ATT&CK: get started', by: 'MITRE', kind: 'docs', access: 'free', url: 'https://attack.mitre.org/resources/' },
            thmhunt: { name: 'Room: Threat Hunting, Foothold', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/threathuntingfoothold' },
            thmtraf: { name: 'Room: Traffic Analysis Essentials', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/trafficanalysisessentials' },
            thmsnort: { name: 'Room: Snort', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/snort' },
            mta: { name: 'Traffic analysis exercises', by: 'malware-traffic-analysis.net', kind: 'lab', access: 'free', url: 'https://www.malware-traffic-analysis.net/training-exercises.html', note: ['The files hold traces of real malware. Read the site’s warning and use a virtual machine', 'File-গুলোতে আসল malware-এর চিহ্ন আছে। সাইটের সতর্কতা পড়ুন, virtual machine-এ খুলুন'] },
            nist61: { name: 'SP 800-61 Rev. 3: Incident response', by: 'NIST', kind: 'book', access: 'free', url: 'https://csrc.nist.gov/pubs/sp/800/61/r3/final', note: ['The 2025 version. Older courses still teach the 2012 one', '২০২৫ সালের সংস্করণ। পুরোনো কোর্সে এখনো ২০১২ সালেরটি পড়ায়'] },
            cdef: { name: 'Blue team labs', by: 'CyberDefenders', kind: 'lab', access: 'mixed', url: 'https://cyberdefenders.org/blueteam-ctf-challenges/', note: ['Choose the labs marked free. The others need a Pro plan', 'Free লেখা ল্যাবগুলো বাছুন। বাকিগুলোতে Pro plan লাগে'] },
            btlo: { name: 'Blue Team Labs Online', by: 'Security Blue Team', kind: 'lab', access: 'mixed', url: 'https://blueteamlabs.online/', note: ['Some challenges are free, the rest need Pro', 'কিছু challenge ফ্রি, বাকিতে Pro লাগে'] },
            thmwinfor: { name: 'Room: Windows Forensics 1', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/windowsforensics1' },
            autopsy: { name: 'Autopsy', by: 'Sleuth Kit Labs', kind: 'tool', access: 'free', url: 'https://www.autopsy.com/', note: ['Free, open source program for examining disks. Its official training is separate', 'Disk পরীক্ষার ফ্রি, open source program। এর official training আলাদা'] },
            rfc: { name: 'RFC 3227: Evidence collection guidelines', by: 'IETF', kind: 'docs', access: 'free', url: 'https://www.rfc-editor.org/info/rfc3227' },
            cysa: { name: 'CySA+ (CS0-003)', by: 'CompTIA', kind: 'cert', access: 'paid', url: 'https://www.comptia.org/en/certifications/cybersecurity-analyst/v3/', note: ['Paid exam for analysts. Security+ usually comes first', 'Analyst-দের জন্য paid পরীক্ষা। সাধারণত আগে Security+ দেওয়া হয়'] }
        },
        modules: [
            { id: 'soc-work', level: 1, title: ['How a SOC works and how to triage', 'SOC কীভাবে চলে ও triage কীভাবে করে'],
                why: ['An analyst sees many alerts in one shift and most are harmless. Spotting the few that matter is the whole job.', 'এক shift-এ একজন analyst অনেক alert দেখেন, বেশিরভাগই নিরীহ। কোন কয়টি জরুরি তা চেনাই আসল কাজ।'],
                plan: [
                { days: 3, text: ['Refresh networks, Linux and Windows basics. Learn what a normal day looks like on your own computer: processes, logins, connections.', 'Network, Linux ও Windows-এর ভিত্তি ঝালিয়ে নিন। নিজের computer-এর সাধারণ দিন কেমন জানুন: process, login, সংযোগ।'] },
                { days: 3, text: ['Do the lab and the free SOC rooms. Write 20 tickets: what happened, evidence, decision, next step.', 'ল্যাবটি ও বিনামূল্যের SOC room করুন। ২০টি ticket লিখুন: কী হয়েছে, প্রমাণ, সিদ্ধান্ত, পরের কাজ।'] }],
            build: ['A one-page triage guide for five common alerts, with questions, checks and when to call for help.', 'পাঁচটি সাধারণ alert-এর এক পাতার triage guide: প্রশ্ন, যাচাই, আর কখন সাহায্য ডাকবেন।'],
            done: [
                ['Close a false alarm with evidence', 'প্রমাণসহ মিথ্যা alarm বন্ধ করতে পারেন'],
                ['Hand over a ticket that needs no phone call', 'ফোন না লাগা ticket হস্তান্তর করতে পারেন'],
                ['Say what is normal before you call something strange', 'অদ্ভুত বলার আগে স্বাভাবিক কী জানেন']],
            concepts: [
                    { name: ['Event, alert, incident', 'Event, alert, incident'], text: ['An event is anything that is logged. An alert is an event a rule finds suspicious. An incident is an alert that proved to be real harm or danger.', 'Log-এ যা লেখা হয় সবই event। Rule-এর চোখে সন্দেহজনক event হলো alert। আসল ক্ষতি বা বিপদ প্রমাণিত হলে তা incident।'] },
                    { name: ['False positive, false negative', 'False positive, false negative'], text: ['A false positive is an alarm without a fire. A false negative is a fire without an alarm, and it is the dangerous one.', 'False positive হলো আগুন ছাড়া alarm। False negative হলো alarm ছাড়া আগুন, এটিই বেশি বিপজ্জনক।'] },
                    { name: ['Levels', 'Level'], text: ['Level 1 checks and sorts, level 2 investigates deeply, level 3 hunts and builds new rules.', 'Level 1 যাচাই ও বাছাই করে, level 2 গভীরে তদন্ত করে, level 3 নিজে খোঁজে ও নতুন rule বানায়।'] },
                    { name: ['A good ticket', 'ভালো ticket'], text: ['What happened, when, to which machine and user, what you checked, what you decided and why.', 'কী হয়েছে, কখন, কোন machine ও user, কী কী দেখেছেন, কী সিদ্ধান্ত নিলেন ও কেন।'] }],
                labs: ['alert-triage'],
                practice: [{ key: 'thmdef', do: ['See what the defending side does.', 'রক্ষাকারী পক্ষ কী করে দেখুন।'] }, { key: 'thmsoc', do: ['Learn the people, steps and tools of a SOC.', 'SOC-এর মানুষ, ধাপ ও tool চিনুন।'] }, { key: 'nacsoc', do: ['Study the analyst’s role in a short course.', 'ছোট কোর্সে analyst-এর ভূমিকা পড়ুন।'] }] },
            { id: 'logs', level: 1, title: ['Read logs like a story', 'Log-কে গল্পের মতো পড়া'],
                why: ['Attackers leave lines in logs. Put the lines in time order and they tell you what happened.', 'আক্রমণকারী log-এ লাইন রেখে যায়। সময় অনুযায়ী সাজালে সেগুলোই বলে দেয় কী ঘটেছে।'],
                plan: [
                { days: 3, text: ['grep, awk, sort, uniq, cut and simple regular expressions: 40 questions on practice logs.', 'grep, awk, sort, uniq, cut ও সহজ regular expression: অনুশীলনের log নিয়ে ৪০টি প্রশ্ন।'] },
                { days: 3, text: ['Do the lab. Windows event logs: logins, new users, services, PowerShell. Learn the ten most useful event numbers.', 'ল্যাবটি করুন। Windows event log: login, নতুন user, service, PowerShell। সবচেয়ে কাজের দশটি event নম্বর শিখুন।'] },
                { days: 2, text: ['Web, DNS and firewall logs. Join three logs with different time zones into one story.', 'Web, DNS ও firewall log। আলাদা time zone-এর তিনটি log জুড়ে একটি গল্প বানান।'] }],
            build: ['A script that turns a login log into a daily summary: failures, new places, new accounts.', 'Login log থেকে দৈনিক সারাংশ বানানো script: ব্যর্থতা, নতুন জায়গা, নতুন account।'],
            done: [
                ['Answer a question from a million lines', 'দশ লাখ লাইন থেকে প্রশ্নের উত্তর দিতে পারেন'],
                ['Put events of three logs in the right order', 'তিন log-এর ঘটনা ঠিক ক্রমে সাজাতে পারেন'],
                ['Notice when a log is missing', 'Log না থাকলে টের পান']],
            concepts: [
                    { name: ['Parts of a log line', 'Log লাইনের অংশ'], text: ['Time, machine, program, action, user and address. Always find these six first.', 'সময়, machine, program, কাজ, user ও ঠিকানা। সব সময় আগে এই ছয়টি খুঁজুন।'] },
                    { name: ['Linux and Windows', 'Linux ও Windows'], text: ['Linux keeps logins in auth.log or the journal. Windows numbers its events: 4625 is a failed login, 4624 a successful one.', 'Linux login-এর হিসাব রাখে auth.log বা journal-এ। Windows event-এর নম্বর দেয়: 4625 ব্যর্থ login, 4624 সফল login।'] },
                    { name: ['Brute force', 'Brute force'], text: ['Many failures from one address. The line to fear is the success that follows them.', 'এক ঠিকানা থেকে অনেক ব্যর্থ চেষ্টা। ভয়ের লাইন হলো এর পরের সফল login।'] },
                    { name: ['Time zones', 'Time zone'], text: ['Compare logs only after bringing them to one zone, usually UTC. Dhaka is UTC+6.', 'সব log এক zone-এ এনে তবেই মেলান, সাধারণত UTC। ঢাকা UTC+6।'] }],
                labs: ['brute-force'],
                practice: [{ key: 'nacsplunk', do: ['Learn to search logs with the tool many SOCs use.', 'অনেক SOC যে tool ব্যবহার করে তাতে log খোঁজা শিখুন।'] }, { key: 'winlog', do: ['Get to know the Windows system tools first.', 'আগে Windows-এর system tool-গুলো চিনে নিন।'] }] },
            { id: 'phishing', level: 1, title: ['Investigate a suspicious email', 'সন্দেহজনক email তদন্ত'],
                why: ['Many break-ins begin with one email. A calm check of headers and links stops them early.', 'অনেক অনুপ্রবেশ শুরু হয় একটি email দিয়ে। ঠান্ডা মাথায় header ও link দেখলে শুরুতেই থামানো যায়।'],
                plan: [
                { days: 2, text: ['Do the lab. Read the full headers of ten of your own emails, and explain SPF, DKIM and DMARC for each.', 'ল্যাবটি করুন। নিজের দশটি email-এর পুরো header পড়ে প্রতিটির SPF, DKIM ও DMARC বোঝান।'] },
                { days: 3, text: ['Investigate practice phishing cases: links, attachments, domains, in safe tools only. Write a warning people will read.', 'শুধু নিরাপদ tool-এ অনুশীলনের phishing দেখুন: link, attachment, domain। মানুষ পড়বেন এমন সতর্কতা লিখুন।'] }],
            build: ['Three phishing reports and one friendly warning poster in Bangla.', 'তিনটি phishing report ও বাংলায় একটি সহজ সতর্কতা poster।'],
            done: [
                ['Judge an email without clicking', 'Click না করেই email বিচার করতে পারেন'],
                ['Find everyone who received the same message', 'একই message কে কে পেয়েছেন খুঁজে পান'],
                ['Write safe links in a report', 'Report-এ নিরাপদভাবে link লিখতে পারেন']],
            concepts: [
                    { name: ['Headers', 'Header'], text: ['The hidden part of an email that shows which servers it passed through and where a reply really goes.', 'Email-এর লুকানো অংশ। কোন কোন server ঘুরে এসেছে আর উত্তর আসলে কোথায় যাবে তা এতে থাকে।'] },
                    { name: ['SPF, DKIM, DMARC', 'SPF, DKIM, DMARC'], text: ['They check that the mail comes from servers allowed for that domain. They do not check that the domain is honest.', 'Mail-টি সেই domain-এর অনুমোদিত server থেকে এসেছে কি না দেখে। Domain-টি সৎ কি না তা দেখে না।'] },
                    { name: ['Lookalike domains', 'দেখতে একই রকম domain'], text: ['padmabank-secure.example has nothing to do with padmabank.example. Anyone can register it and pass every check.', 'padmabank-secure.example-এর সঙ্গে padmabank.example-এর কোনো সম্পর্ক নেই। যে কেউ এটি নিয়ে সব পরীক্ষা পাস করতে পারে।'] },
                    { name: ['Defanging', 'Defang করা'], text: ['Write hxxp and [.] when you note a bad link, so nobody clicks it by mistake.', 'খারাপ link লেখার সময় hxxp ও [.] ব্যবহার করুন, যাতে ভুল করে কেউ click না করেন।'] }],
                labs: ['phishing-mail'],
                practice: [{ key: 'thmcti', do: ['Check links, addresses and files with open tools.', 'খোলা tool দিয়ে link, ঠিকানা ও file যাচাই করুন।'] }, { key: 'pond', do: ['Decide quickly which mails are bad.', 'কোন mail খারাপ দ্রুত ঠিক করুন।'] }] },
            { id: 'siem', level: 2, title: ['Ask questions of a SIEM', 'SIEM-কে প্রশ্ন করা'],
                why: ['A SIEM collects the logs of every machine in one place. Your questions decide what it can show you.', 'SIEM সব machine-এর log এক জায়গায় জমায়। আপনি কী প্রশ্ন করছেন তার ওপর নির্ভর করে সে কী দেখাতে পারে।'],
                plan: [
                { days: 4, text: ['Set up a free SIEM at home and send it logs from two machines. Write 25 searches.', 'বাসায় বিনামূল্যের SIEM বসান, দুটি machine-এর log পাঠান। ২৫টি search লিখুন।'] },
                { days: 3, text: ['Do the lab. Solve two KC7 cases from the first email to the last action of the attacker.', 'ল্যাবটি করুন। দুটি KC7 case প্রথম email থেকে আক্রমণকারীর শেষ কাজ পর্যন্ত সমাধান করুন।'] },
                { days: 4, text: ['Baselines, joins and dashboards. Hunt without an alert: rare processes, new places, regular calls home.', 'Baseline, join ও dashboard। Alert ছাড়া খুঁজুন: বিরল process, নতুন জায়গা, নিয়মিত বাইরে call।'] }],
            build: ['A home SIEM with one dashboard and five hunts, each with its question, search and result.', 'বাসার SIEM: একটি dashboard ও পাঁচটি hunt, প্রতিটির প্রশ্ন, search ও ফলসহ।'],
            done: [
                ['Turn a suspicion into a search', 'সন্দেহকে search-এ বদলাতে পারেন'],
                ['Find a pattern that repeats every ten minutes', 'প্রতি দশ মিনিটে ফেরা pattern খুঁজে পান'],
                ['Explain a search to a colleague', 'সহকর্মীকে search বোঝাতে পারেন']],
            concepts: [
                    { name: ['Filter, group, compare', 'বাছা, দল করা, মেলানো'], text: ['Nearly every hunt is these three moves. Splunk SPL, Microsoft KQL and SQL write them differently, the thinking is the same.', 'প্রায় সব অনুসন্ধান এই তিনটি কাজ। Splunk SPL, Microsoft KQL ও SQL-এ লেখার ধরন আলাদা, চিন্তা একই।'] },
                    { name: ['Correlation', 'Correlation'], text: ['One log is weak evidence. A strange login plus a strange download on the same machine is a strong clue.', 'একটি log দুর্বল সূত্র। একই machine-এ অদ্ভুত login আর অদ্ভুত download একসঙ্গে হলে তা জোরালো।'] },
                    { name: ['Beaconing', 'Beaconing'], text: ['Malware calls home at a steady beat. People do not browse by the clock.', 'Malware নির্দিষ্ট তালে নিজের ঘাঁটিতে যোগাযোগ করে। মানুষ ঘড়ি ধরে browse করে না।'] },
                    { name: ['Baseline', 'স্বাভাবিক অবস্থা'], text: ['Learn what normal looks like for each user and hour. Only then can “unusual” mean something.', 'প্রতিটি user ও সময়ের জন্য স্বাভাবিক কী তা জানুন। তবেই “অস্বাভাবিক” কথাটির মানে থাকে।'] }],
                labs: ['siem-hunt'],
                practice: [{ key: 'kc7', do: ['Solve cases by writing KQL queries.', 'KQL query লিখে case সমাধান করুন।'] }, { key: 'nacinv', do: ['Follow an investigation in Splunk.', 'Splunk-এ একটি তদন্ত ধাপে ধাপে করুন।'] }, { key: 'thmhunt', do: ['Hunt for the first steps of an intruder.', 'অনুপ্রবেশকারীর প্রথম পদক্ষেপগুলো খুঁজুন।'] }] },
            { id: 'detection', level: 2, title: ['Network traffic and detection rules', 'Network traffic ও detection rule'],
                why: ['A rule that shouts all day is soon ignored. A rule that never shouts protects nobody.', 'যে rule সারাদিন চেঁচায়, কেউ আর তা শোনে না। যে rule কখনো চেঁচায় না, সে কাউকে রক্ষা করে না।'],
                plan: [
                { days: 3, text: ['Traffic analysis with Wireshark: ten practice captures, one page each.', 'Wireshark দিয়ে traffic বিশ্লেষণ: দশটি অনুশীলনের capture, প্রতিটির এক পাতা।'] },
                { days: 3, text: ['Do both labs. Write five Sigma rules and one network rule. Test each with a good and a bad sample.', 'দুটি ল্যাবই করুন। পাঁচটি Sigma rule ও একটি network rule লিখুন। ভালো ও খারাপ নমুনায় test করুন।'] },
                { days: 4, text: ['Map your rules to ATT&CK. Simulate three techniques in your own lab and see what stays silent.', 'Rule-গুলো ATT&CK-এ মেলান। নিজের lab-এ তিনটি কৌশল করে দেখুন কোনটিতে কিছু বাজে না।'] }],
            build: ['A small rule set with tests, a coverage map and a note on every blind spot.', 'Test-সহ ছোট rule set, coverage map আর প্রতিটি অন্ধ জায়গার নোট।'],
            done: [
                ['Write a rule and prove that it fires', 'Rule লিখে বাজে তা প্রমাণ করতে পারেন'],
                ['Lower false alarms without going blind', 'অন্ধ না হয়ে মিথ্যা alarm কমাতে পারেন'],
                ['Name what your rules cannot see', 'আপনার rule কী দেখতে পায় না বলতে পারেন']],
            concepts: [
                    { name: ['Signature or behaviour', 'Signature না আচরণ'], text: ['A signature knows one exact bad thing. A behaviour rule looks for a pattern, so it also finds new tools but makes more noise.', 'Signature নির্দিষ্ট একটি খারাপ জিনিস চেনে। আচরণের rule ধরন খোঁজে, তাই নতুন জিনিসও ধরে, তবে শোরগোল বেশি।'] },
                    { name: ['Threshold and window', 'Threshold ও window'], text: ['“10 failures in 60 minutes” has two numbers. Changing either one changes what you catch and what you miss.', '“৬০ মিনিটে ১০টি ব্যর্থ চেষ্টা”-তে দুটি সংখ্যা। যেকোনো একটি বদলালে কী ধরা পড়বে আর কী বাদ যাবে তা বদলায়।'] },
                    { name: ['ATT&CK', 'ATT&CK'], text: ['A public map of what attackers do, with an id for each method. Brute force is T1110.', 'আক্রমণকারীরা কী কী করে তার প্রকাশ্য মানচিত্র, প্রতিটি পদ্ধতির id আছে। Brute force হলো T1110।'] },
                    { name: ['Packets', 'Packet'], text: ['Wireshark shows each packet, Snort compares them with rules. Encryption hides the content, yet names, sizes and times remain visible.', 'Wireshark প্রতিটি packet দেখায়, Snort সেগুলো rule-এর সঙ্গে মেলায়। Encryption ভেতরের লেখা লুকায়, তবু অনেক নাম, আকার ও সময় দেখা যায়।'] }],
                labs: ['tune-alert', 'rule-engine'],
                practice: [{ key: 'thmsnort', do: ['Write and test your first detection rules.', 'প্রথম detection rule লিখে পরীক্ষা করুন।'] }, { key: 'thmtraf', do: ['Find an attack in a stream of traffic.', 'Traffic-এর স্রোতে আক্রমণ খুঁজুন।'] }, { key: 'sigma', do: ['Read three rules and explain them in one sentence each.', 'তিনটি rule পড়ে প্রতিটি এক বাক্যে বুঝিয়ে লিখুন।'] }, { key: 'attack', do: ['Look up T1110 and read how it is detected.', 'T1110 খুঁজে কীভাবে ধরা যায় পড়ুন।'] }, { key: 'mta', do: ['Later, investigate a real infection from packets.', 'পরে packet দেখে আসল সংক্রমণের তদন্ত করুন।'] }] },
            { id: 'response', level: 3, title: ['Respond to an incident', 'Incident-এ সাড়া দেওয়া'],
                why: ['The first hour decides how much is lost. A plan made in advance keeps people from guessing.', 'প্রথম এক ঘণ্টাই ঠিক করে কতটা ক্ষতি হবে। আগে থেকে পরিকল্পনা থাকলে আন্দাজে কাজ করতে হয় না।'],
                plan: [
                { days: 3, text: ['Write playbooks for a stolen password, ransomware and a lost laptop. Run each as a table exercise with friends.', 'চুরি হওয়া password, ransomware ও হারানো laptop-এর playbook লিখুন। বন্ধুদের নিয়ে টেবিলে মহড়া করুন।'] },
                { days: 3, text: ['Do the scope lab. Practise containment that does not destroy evidence. Decide who must be told and when.', 'Scope ল্যাবটি করুন। প্রমাণ নষ্ট না করে আটকানোর অনুশীলন করুন। কাকে কখন জানাতে হবে ঠিক করুন।'] },
                { days: 3, text: ['Free blue-team cases: solve three alone. Write a report without blame and with owners for every action.', 'বিনামূল্যের blue-team case: একা তিনটি করুন। কাউকে দোষ না দিয়ে, প্রতিটি কাজের দায়িত্বসহ report লিখুন।'] }],
            build: ['A complete incident report from one practice case: timeline, scope, actions, lessons.', 'একটি অনুশীলনের case-এর পুরো incident report: সময়রেখা, পরিধি, কাজ, শিক্ষা।'],
            done: [
                ['Choose the first three actions under stress', 'চাপের মধ্যে প্রথম তিনটি কাজ বাছতে পারেন'],
                ['Find how far an attacker went', 'আক্রমণকারী কত দূর গেছে বের করতে পারেন'],
                ['Talk to a manager without jargon', 'কঠিন শব্দ ছাড়া manager-কে বোঝাতে পারেন']],
            concepts: [
                    { name: ['Contain first', 'আগে আটকান'], text: ['Cut the infected machine off the network but leave it switched on, since its memory holds evidence.', 'আক্রান্ত machine-কে network থেকে আলাদা করুন, কিন্তু বন্ধ করবেন না, কারণ memory-তে প্রমাণ থাকে।'] },
                    { name: ['Eradicate and recover', 'নির্মূল ও পুনরুদ্ধার'], text: ['Remove the cause, change stolen passwords, rebuild from a clean copy, then watch closely.', 'মূল কারণ সরান, চুরি যাওয়া password বদলান, পরিষ্কার কপি থেকে আবার বানান, তারপর কড়া নজর রাখুন।'] },
                    { name: ['Tell people', 'মানুষকে জানানো'], text: ['Managers, lawyers, customers and sometimes the authorities. Decide in advance who speaks.', 'ম্যানেজার, আইনজীবী, গ্রাহক, কখনো কর্তৃপক্ষ। কে কথা বলবেন আগে ঠিক রাখুন।'] },
                    { name: ['Lessons learned', 'শিক্ষা নেওয়া'], text: ['Meet within days, blame no one, and change one rule or process so it cannot happen the same way again.', 'কয়েক দিনের মধ্যে বসুন, কাউকে দোষ দেবেন না, আর অন্তত একটি rule বা নিয়ম বদলান, যাতে একইভাবে আবার না ঘটে।'] }],
                labs: ['how-far'],
                practice: [{ key: 'nist61', do: ['Read how response fits into the whole security plan.', 'পুরো নিরাপত্তা পরিকল্পনায় incident response কোথায় বসে পড়ুন।'] }, { key: 'cdef', do: ['Take one free lab and write a one-page report.', 'একটি ফ্রি ল্যাব করে এক পৃষ্ঠার রিপোর্ট লিখুন।'] }, { key: 'cysa', do: ['Compare its topic list with what you can already do.', 'এর বিষয়ের তালিকার সঙ্গে নিজের দক্ষতা মিলিয়ে দেখুন।'] }] },
            { id: 'forensics', level: 3, title: ['Collect and examine digital evidence', 'ডিজিটাল প্রমাণ সংগ্রহ ও পরীক্ষা'],
                why: ['Evidence must survive questions months later. If you cannot show it is unchanged, it proves nothing.', 'কয়েক মাস পরের প্রশ্নেও প্রমাণ টিকতে হবে। তা অপরিবর্তিত আছে দেখাতে না পারলে কিছুই প্রমাণ হয় না।'],
                plan: [
                { days: 3, text: ['Do the evidence lab. Image a USB stick, prove the copy is equal and keep the chain of custody.', 'Evidence ল্যাবটি করুন। USB stick-এর image নিন, copy সমান প্রমাণ করুন, chain of custody রাখুন।'] },
                { days: 4, text: ['Autopsy and Windows artifacts: browser, registry, prefetch, deleted files. Build a timeline of one day.', 'Autopsy ও Windows artifact: browser, registry, prefetch, মোছা file। এক দিনের timeline বানান।'] },
                { days: 3, text: ['Memory analysis on a practice image: processes, connections, injected code. Compare with the disk.', 'অনুশীলনের image-এ memory বিশ্লেষণ: process, সংযোগ, ঢোকানো code। Disk-এর সঙ্গে মেলান।'] },
                { days: 5, text: ['Finish the final project: home SOC, one real detection, a week of tuning, and a full report.', 'চূড়ান্ত project শেষ করুন: বাসার SOC, একটি আসল detection, এক সপ্তাহ tuning আর পুরো report।'] }],
            build: ['The full home SOC project with hashes of all evidence and a report that separates fact from opinion.', 'বাসার SOC-এর পুরো project, সব প্রমাণের hash-সহ, report-এ তথ্য ও মত আলাদা।'],
            done: [
                ['Collect in the right order and prove it', 'ঠিক ক্রমে সংগ্রহ করে প্রমাণ দিতে পারেন'],
                ['Support each claim with two sources', 'প্রতিটি দাবির দুটি উৎস দেন'],
                ['Work only on devices you are allowed to touch', 'শুধু অনুমতির যন্ত্রে কাজ করেন']],
            concepts: [
                    { name: ['Order of volatility', 'কোনটি আগে হারায়'], text: ['Collect what disappears first: memory and connections, then disk, then backups and logs kept elsewhere.', 'যা আগে হারায় তা আগে নিন: memory ও চালু connection, তারপর disk, তারপর backup ও অন্য জায়গার log।'] },
                    { name: ['Hash', 'Hash'], text: ['SHA-256 gives a file a fingerprint. One changed letter gives a completely different value.', 'SHA-256 একটি file-এর আঙুলের ছাপ দেয়। একটি অক্ষর বদলালেও মান পুরো আলাদা হয়।'] },
                    { name: ['Artifacts', 'Artifact'], text: ['Traces a system leaves by itself: browser history, recent files, registry keys, connected USB drives.', 'System নিজে থেকে যে চিহ্ন রাখে: browser history, সাম্প্রতিক file, registry key, লাগানো USB।'] },
                    { name: ['Timeline', 'Timeline'], text: ['Merge the traces in time order. The gaps and the overlaps raise the best questions.', 'সব চিহ্ন সময় অনুযায়ী মেলান। ফাঁক আর মিল থেকেই সেরা প্রশ্ন আসে।'] },
                    { name: ['Fact or opinion', 'তথ্য না মত'], text: ['Report what the data shows, then separately what you think it means.', 'আগে লিখুন data কী দেখায়, তারপর আলাদা করে লিখুন আপনার মতে তার মানে কী।'] }],
                labs: ['evidence-chain'],
                practice: [{ key: 'thmwinfor', do: ['Read the Windows registry as evidence.', 'Windows registry-কে প্রমাণ হিসেবে পড়ুন।'] }, { key: 'autopsy', do: ['Install it and examine an image of your own USB drive.', 'Install করে নিজের USB-র image পরীক্ষা করুন।'] }, { key: 'rfc', do: ['Read the short section on the order of volatility.', 'Order of volatility নিয়ে ছোট অংশটি পড়ুন।'] }, { key: 'btlo', do: ['Try the free digital forensics challenges.', 'Digital forensics-এর ফ্রি challenge চেষ্টা করুন।'] }] }
        ],
        project: ['Set up a small home SOC: one Linux virtual machine that sends its logs to a free tool such as Wazuh or Splunk Free. Fail the login on purpose from a second machine you own, write a rule that detects it, tune it for one week, and publish an incident report with a timeline, evidence hashes and lessons learned.', 'ঘরে ছোট একটি SOC বানান: একটি Linux virtual machine, যার log যায় Wazuh বা Splunk Free-এর মতো ফ্রি tool-এ। নিজের দ্বিতীয় machine থেকে ইচ্ছা করে ভুল login দিন, তা ধরার rule লিখুন, এক সপ্তাহ ধরে ঠিকঠাক করুন, আর timeline, প্রমাণের hash ও শিক্ষাসহ একটি incident report প্রকাশ করুন।'],
        questions: [
            { q: ['You see 200 failed logins and then one success from the same address. What are your first steps?', 'একই ঠিকানা থেকে ২০০টি ব্যর্থ login-এর পর একটি সফল login দেখলেন। প্রথমে কী করবেন?'], a: ['Treat it as a likely break-in. Check what that account did after the success, disable the account and end its sessions, block the address, and escalate with the exact times. Then look for the same address on other machines.', 'সম্ভাব্য অনুপ্রবেশ ধরে নেব। সফল login-এর পর account-টি কী করেছে দেখব, account ও তার session বন্ধ করব, ঠিকানাটি block করব, আর হুবহু সময়সহ ওপরের level-এ জানাব। এরপর অন্য machine-এ একই ঠিকানা খুঁজব।'] },
            { q: ['A mail passes SPF, DKIM and DMARC. Is it safe?', 'একটি mail SPF, DKIM ও DMARC পাস করেছে। এটি কি নিরাপদ?'], a: ['Not by that alone. The checks show the mail truly came from that domain. The attacker may own a lookalike domain, or may have broken into a real mailbox. I still check the link, the request and the sender’s history.', 'শুধু এটুকু দেখে বলা যায় না। এতে বোঝা যায় mail-টি সত্যিই ওই domain থেকে এসেছে। কিন্তু domain-টি আক্রমণকারীর নিজের হতে পারে, বা আসল mailbox দখল হয়ে থাকতে পারে। তাই link, কী চাওয়া হচ্ছে ও প্রেরকের আগের mail-ও দেখব।'] },
            { q: ['Why not simply switch off an infected computer?', 'আক্রান্ত কম্পিউটার সরাসরি বন্ধ করে দিলে সমস্যা কী?'], a: ['Its memory is lost, along with running programs, open connections and sometimes encryption keys. Cutting the network stops the spread and keeps that evidence. If it is destroying data right now, switching off can still be the right choice.', 'Memory হারিয়ে যায়, সঙ্গে চালু program, খোলা connection, কখনো encryption key। Network থেকে আলাদা করলে ছড়ানো থামে, প্রমাণও থাকে। তবে সেই মুহূর্তে data ধ্বংস হতে থাকলে বন্ধ করাই ঠিক হতে পারে।'] },
            { q: ['How do you reduce false positives without going blind?', 'আসল আক্রমণ না হারিয়ে false positive কীভাবে কমাবেন?'], a: ['Find the cause of the noise, then add a narrow exception, for example one service account from one address. I test the new rule on old data that includes a known attack, and I give the exception a review date.', 'শোরগোলের কারণ খুঁজে ছোট একটি ব্যতিক্রম যোগ করব, যেমন এক ঠিকানা থেকে একটি service account। জানা আক্রমণ আছে এমন পুরোনো data-য় নতুন rule পরীক্ষা করব, আর ব্যতিক্রমটি পরে আবার দেখার তারিখ রাখব।'] },
            { q: ['What is a chain of custody?', 'Chain of custody কী?'], a: ['The written record of everyone who held the evidence, with time, reason and hash. It lets another person check that the evidence is the same as on the day it was collected.', 'কে কে প্রমাণটি হাতে নিয়েছেন তার লিখিত হিসাব, সময়, কারণ ও hash-সহ। এতে অন্য কেউ যাচাই করতে পারেন যে প্রমাণটি সংগ্রহের দিনের মতোই আছে।'] }
        ],
        labs: [
        { id: 'alert-triage', type: 'triage', minutes: 8, title: ['Your first eight alerts', 'আপনার প্রথম আটটি alert'],
                goal: ['It is 9 in the morning at a made-up hospital. The night shift left eight alerts. Close the harmless ones, look deeper where facts are missing, and escalate what cannot wait.', 'কাল্পনিক একটি হাসপাতালে সকাল ৯টা। রাতের shift আটটি alert রেখে গেছে। নিরীহগুলো বন্ধ করুন, তথ্য কম থাকলে আরও দেখুন, আর যা অপেক্ষা করতে পারে না তা ওপরে জানান।'],
                learn: ['Ask in this order: is it expected, did it succeed, and how important is the machine? A blocked attack on a laptop is not the same as a successful login on the patient database.', 'এই ক্রমে ভাবুন: এটি কি প্রত্যাশিত, সফল হয়েছে কি, machine-টি কত জরুরি? Laptop-এ আটকে যাওয়া আক্রমণ আর রোগীর database-এ সফল login এক কথা নয়।'],
                columns: [['Alert', 'Alert'], ['What else you know', 'আর যা জানা আছে']],
                labels: [{ id: 'close', text: ['Close: harmless', 'বন্ধ: নিরীহ'] }, { id: 'look', text: ['Investigate more', 'আরও তদন্ত'] }, { id: 'up', text: ['Escalate now', 'এখনই ওপরে জানান'] }],
                items: [
                    { cells: [['Port scan inside the network, 02:00', 'Network-এর ভেতরে port scan, রাত ২টা'], ['Comes from the vulnerability scanner. It runs every Sunday at 2, and today is Sunday', 'Vulnerability scanner থেকে এসেছে। প্রতি রবিবার ২টায় চলে, আজ রবিবার']], answer: 'close', why: ['Planned work, right machine, right time. Suggest an exception for this one scanner.', 'পরিকল্পিত কাজ, machine ও সময় ঠিক। শুধু এই scanner-টির জন্য ব্যতিক্রম রাখার প্রস্তাব দিন।'] },
                    { cells: [['Files renamed to .locked, 40 per second', 'প্রতি সেকেন্ডে ৪০টি file-এর নাম বদলে .locked'], ['On the shared drive of the radiology department', 'Radiology বিভাগের shared drive-এ']], answer: 'up', why: ['This looks like ransomware in action. Every minute costs files, so call first and write later.', 'Ransomware চলছে বলে মনে হয়। প্রতি মিনিটে file হারাচ্ছে, তাই আগে ফোন, পরে লেখা।'] },
                    { cells: [['Malware blocked on a laptop', 'Laptop-এ malware আটকানো হয়েছে'], ['Antivirus deleted the file before it ran. No other alert from that laptop', 'চলার আগেই antivirus file মুছেছে। ওই laptop থেকে আর কোনো alert নেই']], answer: 'close', why: ['The protection worked and nothing ran. Note where the file came from, then close.', 'সুরক্ষা কাজ করেছে, কিছু চলেনি। File কোথা থেকে এসেছিল লিখে বন্ধ করুন।'] },
                    { cells: [['Login from a new country', 'নতুন দেশ থেকে login'], ['A doctor’s account, successful, MFA approved. You do not know if she is travelling', 'একজন ডাক্তারের account, সফল, MFA অনুমোদিত। তিনি ভ্রমণে আছেন কি না জানা নেই']], answer: 'look', why: ['One phone call or the leave calendar decides it. Do not guess in either direction.', 'একটি ফোন বা ছুটির তালিকা দেখলেই বোঝা যাবে। কোনো দিকেই আন্দাজ করবেন না।'] },
                    { cells: [['New administrator account created, 03:12', 'নতুন administrator account তৈরি, রাত ৩:১২'], ['On the server with patient records. No change request exists. The maker was “backup”, an account that never does this', 'রোগীর record-এর server-এ। কোনো change request নেই। বানিয়েছে “backup” account, যা কখনো এ কাজ করে না']], answer: 'up', why: ['An important server, a success, and nobody planned it. This is how intruders make sure they can return.', 'গুরুত্বপূর্ণ server, কাজটি সফল, আর কেউ পরিকল্পনা করেনি। অনুপ্রবেশকারীরা এভাবেই ফিরে আসার পথ রাখে।'] },
                    { cells: [['Five failed logins, then success', 'পাঁচটি ব্যর্থ login, তারপর সফল'], ['A nurse, from her usual computer, one day after a forced password change', 'একজন nurse, নিজের নিয়মিত কম্পিউটার থেকে, বাধ্যতামূলক password বদলের পরদিন']], answer: 'close', why: ['Usual person, usual machine and a clear reason.', 'পরিচিত মানুষ, পরিচিত machine, কারণও স্পষ্ট।'] },
                    { cells: [['A computer contacts the same unknown site every 10 minutes', 'একটি কম্পিউটার প্রতি ১০ মিনিটে একই অচেনা সাইটে যোগাযোগ করে'], ['Started yesterday. Small amounts of data. It may be a new program', 'গতকাল শুরু। Data অল্প। নতুন কোনো program হতে পারে']], answer: 'look', why: ['A steady beat can be malware or a normal updater. Find out which program does it and how old the site is.', 'নিয়মিত তাল malware-ও হতে পারে, সাধারণ updater-ও হতে পারে। কোন program করছে আর সাইটটি কত পুরোনো তা খুঁজুন।'] },
                    { cells: [['Attack on the web server: SQL injection', 'Web server-এ আক্রমণ: SQL injection'], ['1,200 requests. The firewall answered 1,198 with 403, and two got 200 with very large answers', '১,২০০ request। Firewall ১,১৯৮টিতে 403 দিয়েছে, দুটিতে 200, উত্তর খুব বড়']], answer: 'up', why: ['“Mostly blocked” hides the two that worked. Large answers may mean data left the building.', '“বেশিরভাগ আটকেছে” কথার আড়ালে দুটি সফল। বড় উত্তর মানে data বেরিয়ে যেতে পারে।'] }],
                after: ['Three closed, two under study, three escalated. In your ticket write the reason, because the next analyst will meet the same alert again.', 'তিনটি বন্ধ, দুটি তদন্তে, তিনটি ওপরে জানানো। Ticket-এ কারণ লিখুন, কারণ পরের analyst একই alert আবার পাবেন।'] },
        { id: 'brute-force', type: 'terminal', minutes: 12, title: ['Hunt a break-in in auth.log', 'auth.log-এ অনুপ্রবেশ খোঁজা'],
                goal: ['The made-up server web01 was slow last night. Its login log is in the file auth.log. Find who came in, how, and what they left behind. Then lock them out.', 'কাল্পনিক server web01 গত রাতে ধীর ছিল। Login-এর log আছে auth.log file-এ। কে ঢুকেছে, কীভাবে, আর কী রেখে গেছে খুঁজুন। তারপর পথ বন্ধ করুন।'],
                learn: ['grep picks the lines, grep -o picks only the matching words, and sort | uniq -c | sort -rn turns a long list into a ranking.', 'grep লাইন বাছে, grep -o শুধু মিলে যাওয়া শব্দ নেয়, আর sort | uniq -c | sort -rn লম্বা তালিকাকে ক্রম অনুযায়ী সাজায়।'],
                files: { 'auth.log': AUTH, 'README': 'Practice log. The addresses are reserved for documentation and belong to nobody.\nTools for the last step: block ADDRESS, disable USER\n' },
                state: { blocked: [], disabled: [] },
                commands: {
                    block: (a, ctx) => { if (!/^\d+\.\d+\.\d+\.\d+$/.test(a[0] || '')) return 'Use: block 192.0.2.1'; if (a[0].startsWith('10.')) return 'That is a computer in your own office. Check again.'; ctx.state.blocked.push(a[0]); return `Firewall: ${a[0]} is blocked.`; },
                    disable: (a, ctx) => { if (!['rima', 'karim', 'svc-update', 'root'].includes(a[0])) return 'disable: no such user'; ctx.state.disabled.push(a[0]); return `Account ${a[0]} is disabled and its sessions are closed.${a[0] === 'rima' ? ' Call Rima and give her a new password.' : ''}`; }
                },
                tasks: [
                    { text: ['Count the failed logins', 'কতটি login ব্যর্থ হয়েছে গুনুন'], hint: ['grep -c "Failed password" auth.log', 'grep -c "Failed password" auth.log'], check: c => c.out.trim() === '17' },
                    { text: ['Rank the addresses by number of failures', 'কোন ঠিকানা থেকে কতবার ব্যর্থ, ক্রম অনুযায়ী সাজান'], hint: ['grep Failed auth.log | grep -o "from [0-9.]*" | sort | uniq -c | sort -rn', 'grep Failed auth.log | grep -o "from [0-9.]*" | sort | uniq -c | sort -rn'], check: c => /^\s*14 .*203\.0\.113\.77/.test(c.out) },
                    { text: ['Did that address get in? Submit the user name it used', 'ওই ঠিকানা কি ঢুকতে পেরেছে? যে user দিয়ে ঢুকেছে তার নাম submit করুন'], hint: ['Search the same log for Accepted and look at the address.', 'একই log-এ Accepted খুঁজে ঠিকানাটি দেখুন।'], check: c => c.answer?.toLowerCase() === 'rima' },
                    { text: ['The intruder made a way back. Submit the name of the new account', 'অনুপ্রবেশকারী ফিরে আসার পথ রেখেছে। নতুন account-এর নাম submit করুন'], hint: ['Read what happened after 02:18. Which command makes a user?', '02:18-এর পর কী হয়েছে পড়ুন। কোন command user বানায়?'], check: c => c.answer === 'svc-update' },
                    { text: ['Contain it: block the address and disable both accounts', 'আটকান: ঠিকানাটি block করুন, দুটি account-ই disable করুন'], hint: ['block ADDRESS, then disable USER for each account.', 'block ঠিকানা, তারপর প্রতিটি account-এর জন্য disable নাম।'], check: c => c.state.blocked.includes('203.0.113.77') && c.state.disabled.includes('rima') && c.state.disabled.includes('svc-update') }],
                solution: ['grep -c "Failed password" auth.log', 'grep Failed auth.log | grep -o "from [0-9.]*" | sort | uniq -c | sort -rn', 'grep Accepted auth.log', 'submit rima', 'grep "Jan 12 02:2" auth.log', 'submit svc-update', 'block 203.0.113.77', 'disable rima', 'disable svc-update'],
                after: ['If you had only blocked the address, the intruder could have returned through svc-update from another one. The lasting defence is to log in with keys, limit attempts, and raise an alarm when a success follows many failures.', 'শুধু ঠিকানাটি block করলে অনুপ্রবেশকারী অন্য ঠিকানা থেকে svc-update দিয়ে ফিরতে পারত। স্থায়ী প্রতিকার: key দিয়ে login, চেষ্টার সীমা, আর অনেক ব্যর্থতার পর সফল login হলে alarm।'] },
        { id: 'phishing-mail', type: 'terminal', minutes: 12, title: ['Three emails, one genuine', 'তিনটি email, একটি আসল'],
                goal: ['Staff of a made-up college forwarded three mails that claim to be from Padma Bank, a pretend bank at padmabank.example. Find out which is real and protect the others who received the bad ones.', 'কাল্পনিক একটি কলেজের কর্মীরা তিনটি mail পাঠিয়েছেন, সবগুলো নাকি কাল্পনিক Padma Bank (padmabank.example) থেকে এসেছে। কোনটি আসল বের করুন, আর খারাপগুলো যাঁরা পেয়েছেন তাঁদের বাঁচান।'],
                learn: ['Read three things: the From domain, the Authentication-Results line, and the real address behind the link. All three must point to the same honest place.', 'তিনটি জিনিস পড়ুন: From-এর domain, Authentication-Results লাইন, আর link-এর আসল ঠিকানা। তিনটিকেই একই সৎ জায়গা দেখাতে হবে।'],
                files: {
                    'mail/a.eml': 'From: Padma Bank <alert@padmabank.example>\nReply-To: help-desk@mailbox-free.example\nTo: accounts@college.example\nAuthentication-Results: mx.college.example; spf=fail; dkim=none; dmarc=fail header.from=padmabank.example\nSubject: Your account closes TODAY\n\nVerify now or lose your money: http://198.51.100.24/padma/login\n',
                    'mail/b.eml': 'From: Padma Bank <statement@padmabank.example>\nTo: accounts@college.example\nAuthentication-Results: mx.college.example; spf=pass; dkim=pass; dmarc=pass header.from=padmabank.example\nSubject: Your November statement is ready\n\nLog in the way you normally do. We never put a login link in an email.\n',
                    'mail/c.eml': 'From: Padma Bank Security <care@padmabank-secure.example>\nTo: accounts@college.example\nAuthentication-Results: mx.college.example; spf=pass; dkim=pass; dmarc=pass header.from=padmabank-secure.example\nSubject: New device added, please confirm\n\nConfirm here: https://padmabank-secure.example/confirm\n',
                    'mail-server.log': '09:02 to=accounts@college.example from=care@padmabank-secure.example delivered\n09:02 to=library@college.example from=care@padmabank-secure.example delivered\n09:03 to=exam@college.example from=statement@padmabank.example delivered\n09:05 to=registrar@college.example from=care@padmabank-secure.example delivered\n', 'web-proxy.log': '09:11 library@college.example GET https://padmabank-secure.example/confirm 200\n09:12 library@college.example POST https://padmabank-secure.example/confirm 200\n09:20 exam@college.example GET https://padmabank.example/ 200\n'
                },
                commands: {
                    whois: a => ({ 'padmabank.example': 'Domain: padmabank.example\nRegistered: 2009-05-18\nOwner: Padma Bank (practice record)', 'padmabank-secure.example': 'Domain: padmabank-secure.example\nRegistered: 2 days ago\nOwner: hidden by privacy service (practice record)', 'mailbox-free.example': 'Domain: mailbox-free.example\nRegistered: 2015-01-20\nOwner: a free mailbox service (practice record)' })[a[0]] || 'whois: give one domain, for example: whois padmabank.example'
                },
                tasks: [
                    { text: ['Show the authentication result of all three mails together', 'তিনটি mail-এর authentication ফল একসঙ্গে দেখান'], hint: ['grep Authentication mail/*.eml', 'grep Authentication mail/*.eml'], check: c => /a\.eml/.test(c.out) && /b\.eml/.test(c.out) && /c\.eml/.test(c.out) && /dmarc=fail/.test(c.out) && !/Subject/.test(c.out) },
                    { text: ['Submit the letter of the mail that lies about its sender (a, b or c)', 'কোন mail প্রেরকের ব্যাপারে মিথ্যা বলছে, তার অক্ষর submit করুন (a, b বা c)'], hint: ['Which one failed DMARC?', 'কোনটি DMARC-এ fail করেছে?'], check: c => c.answer?.toLowerCase().replace('.eml', '') === 'a' },
                    { text: ['Another mail passes every check, but its domain is two days old. Look it up', 'আরেকটি mail সব পরীক্ষায় পাস, কিন্তু তার domain-এর বয়স দুই দিন। খুঁজে দেখুন'], hint: ['Compare the From lines with grep From mail/*.eml, then use whois DOMAIN', 'grep From mail/*.eml দিয়ে From লাইন মেলান, তারপর whois DOMAIN'], check: c => /Registered: 2 days ago/.test(c.out) },
                    { text: ['Write that link into iocs.txt so that nobody can click it (hxxps and [.])', 'link-টি iocs.txt-এ এমনভাবে লিখুন যেন কেউ click করতে না পারেন (hxxps ও [.])'], hint: ['echo "hxxps://padmabank-secure[.]example/confirm" > iocs.txt', 'echo "hxxps://padmabank-secure[.]example/confirm" > iocs.txt'], check: c => { const t = c.read('iocs.txt') || ''; return /hxxps?:\/\/padmabank-secure\[\.\]example/.test(t) && !/https?:/.test(t); } },
                    { text: ['One person typed something into the false page. Submit that email address', 'একজন ভুয়া পেজে কিছু লিখে পাঠিয়েছেন। তাঁর email submit করুন'], hint: ['GET opens a page, POST sends what was typed. Look in web-proxy.log.', 'GET পেজ খোলে, POST লেখা পাঠায়। web-proxy.log দেখুন।'], check: c => c.answer === 'library@college.example' }],
                solution: ['grep Authentication mail/*.eml', 'submit a', 'grep From mail/*.eml', 'whois padmabank-secure.example', 'echo "hxxps://padmabank-secure[.]example/confirm" > iocs.txt', 'grep POST web-proxy.log', 'submit library@college.example'],
                after: ['Next steps in a real case: call the library, reset that password and end its sessions, remove the mail from three mailboxes, block the domain, and thank the person who reported it. Never open the link to “just check”.', 'আসল ঘটনায় এরপর: library-তে ফোন, password বদল ও session বন্ধ, তিনটি mailbox থেকে mail সরানো, domain block, আর যিনি জানিয়েছেন তাঁকে ধন্যবাদ। “শুধু দেখতে” কখনো link খুলবেন না।'] },
        { id: 'siem-hunt', type: 'sql', minutes: 15, title: ['Hunt through one day of logs', 'একদিনের log-এ অনুসন্ধান'],
                goal: ['A made-up company keeps its logs in two tables: logins (time, user, ip, country, result) and web (time, computer, site, bytes_out). Follow the trail from a noisy login to the data that left.', 'কাল্পনিক একটি কোম্পানির log দুটি table-এ: logins (time, user, ip, country, result) ও web (time, computer, site, bytes_out)। সন্দেহজনক login থেকে শুরু করে বেরিয়ে যাওয়া data পর্যন্ত সূত্র ধরে যান।'],
                learn: ['GROUP BY makes one row per user, and HAVING keeps only the groups that match. In Splunk you would write stats count by user, then where count > 5.', 'GROUP BY প্রতি user-এর জন্য একটি সারি বানায়, HAVING শুধু মিলে যাওয়া দল রাখে। Splunk-এ লিখতেন stats count by user, তারপর where count > 5।'],
                seed: `CREATE TABLE logins(time TEXT, user TEXT, ip TEXT, country TEXT, result TEXT); INSERT INTO logins VALUES ${LOGINS}; CREATE TABLE web(time TEXT, computer TEXT, site TEXT, bytes_out INT); INSERT INTO web VALUES ${WEB};`,
                starter: "SELECT * FROM logins WHERE result = 'fail';",
                tasks: [
                    { text: ['Show user and number of failed logins, only for users with more than 5', 'user ও ব্যর্থ login-এর সংখ্যা দেখান, শুধু যাঁদের ৫-এর বেশি'], hint: ["SELECT user, COUNT(*) FROM logins WHERE result = 'fail' GROUP BY user HAVING COUNT(*) > 5", "SELECT user, COUNT(*) FROM logins WHERE result = 'fail' GROUP BY user HAVING COUNT(*) > 5"], want: "SELECT user, COUNT(*) FROM logins WHERE result='fail' GROUP BY user HAVING COUNT(*)>5" },
                    { text: ['One of the two is a printer with an old password. Show user, ip and country of successful logins from outside BD', 'দুটির একটি পুরোনো password-ওয়ালা printer। BD-র বাইরে থেকে সফল login-এর user, ip ও country দেখান'], hint: ["Two conditions joined by AND: result = 'ok' and country <> 'BD'", "AND দিয়ে দুটি শর্ত: result = 'ok' ও country <> 'BD'"], want: "SELECT user, ip, country FROM logins WHERE result='ok' AND country<>'BD'" },
                    { text: ['Which site was visited by only one computer, at least 10 times? Show site and number of visits', 'কোন সাইটে শুধু একটি কম্পিউটার গেছে, অন্তত ১০ বার? site ও কতবার দেখান'], hint: ['GROUP BY site HAVING COUNT(DISTINCT computer) = 1 AND ...', 'GROUP BY site HAVING COUNT(DISTINCT computer) = 1 AND ...'], want: 'SELECT site, COUNT(*) FROM web GROUP BY site HAVING COUNT(DISTINCT computer)=1 AND COUNT(*)>=10' },
                    { text: ['List time and bytes_out for that site, oldest first. Notice the beat and the one that is different', 'ওই সাইটের time ও bytes_out দেখান, পুরোনো আগে। তালটি আর আলাদা সারিটি খেয়াল করুন'], hint: ["WHERE site = '...' ORDER BY time", "WHERE site = '...' ORDER BY time"], ordered: true, want: "SELECT time, bytes_out FROM web WHERE site='cdn-sync.example' ORDER BY time" },
                    { text: ['For the report: show computer and total bytes sent to that site', 'রিপোর্টের জন্য: computer ও ওই সাইটে মোট কত byte গেছে দেখান'], hint: ['SUM(bytes_out) with GROUP BY computer', 'SUM(bytes_out), সঙ্গে GROUP BY computer'], want: "SELECT computer, SUM(bytes_out) FROM web WHERE site='cdn-sync.example' GROUP BY computer" }],
                after: ['The story: nine guesses, one success from abroad at 03:20, then a computer that calls out every 30 minutes and sends 48 million bytes at 13:35. Disable the account, isolate pc-nadia, and turn the third query into an alert that runs every hour.', 'গল্পটি: নয়বার অনুমান, 03:20-এ বিদেশ থেকে একবার সফল, তারপর একটি কম্পিউটার ৩০ মিনিট পরপর বাইরে যোগাযোগ করে, 13:35-এ ৪ কোটি ৮০ লাখ byte পাঠায়। Account বন্ধ করুন, pc-nadia আলাদা করুন, আর তৃতীয় query-টিকে প্রতি ঘণ্টার alert বানান।'] },
        { id: 'tune-alert', type: 'studio', minutes: 10, sticky: true, title: ['Tune a noisy alert', 'বেশি শোরগোল করা alert ঠিক করা'],
                goal: ['Your rule says: alert when one address fails to log in N times within M minutes. The picture shows one made-up hour with three attackers and three harmless sources. Catch the attackers and let the others work.', 'আপনার rule: কোনো ঠিকানা থেকে M মিনিটের মধ্যে N বার login ব্যর্থ হলে alert। ছবিতে কাল্পনিক এক ঘণ্টা, তিনজন আক্রমণকারী ও তিনটি নিরীহ উৎস। আক্রমণকারীদের ধরুন, বাকিদের কাজ করতে দিন।'],
                learn: ['A low number catches everything, including honest mistakes. A short window forgets, so a patient attacker walks past it.', 'সংখ্যা কম হলে সব ধরা পড়ে, সাধারণ ভুলও। Window ছোট হলে rule তাড়াতাড়ি ভুলে যায়, তাই ধৈর্যশীল আক্রমণকারী পার হয়ে যায়।'],
                controls: [{ id: 'count', label: ['Failures needed (N)', 'কতবার ব্যর্থ হলে (N)'], type: 'range', min: 2, max: 20, step: 1, value: 3 }, { id: 'window', label: ['Within (M)', 'কত সময়ে (M)'], type: 'range', min: 1, max: 60, step: 1, value: 10, unit: ' min' }],
                view: (v, p) => {
                    const { r, caught, noise } = rule(v), x = m => 10 + m / 60 * 400;
                    const rows = r.map((s, i) => {
                        const y = 10 + i * 48, colour = s.evil ? '#cf4f40' : 'var(--accent)', good = Boolean(s.hit) === Boolean(s.evil), word = s.hit ? (s.evil ? ['caught', 'ধরা পড়েছে'] : ['false alarm', 'মিথ্যা alarm']) : (s.evil ? ['missed', 'বাদ গেছে'] : ['quiet', 'শান্ত']);
                        return `<text x="10" y="${y + 9}" font-size="12.5" fill="var(--ink)">${p(s.name)}</text><text x="410" y="${y + 9}" text-anchor="end" font-size="12.5" font-weight="700" fill="${good ? '#2f8a5b' : '#cf4f40'}">${good ? '✓' : '✗'} ${p(word)}</text><path d="M10 ${y + 25}H410" stroke="var(--line)" stroke-width="2"/>${s.hit ? `<rect x="${x(s.hit.from) - 6}" y="${y + 15}" width="${x(s.hit.to) - x(s.hit.from) + 12}" height="20" rx="8" fill="${colour}" opacity=".22"/>` : ''}${s.at.map(m => `<circle cx="${x(m).toFixed(1)}" cy="${y + 25}" r="4" fill="${colour}"/>`).join('')}`;
                    }).join('');
                    const axis = [0, 15, 30, 45, 60].map(m => `<text x="${x(m)}" y="308" text-anchor="${m === 0 ? 'start' : m === 60 ? 'end' : 'middle'}" font-size="12" fill="var(--ink-soft)">${m} min</text>`).join('');
                    return `<p style="margin:0 0 .5rem"><b>${p(['Attackers caught', 'আক্রমণকারী ধরা'])}: ${caught}/3 · ${p(['False alarms', 'মিথ্যা alarm'])}: ${noise}</b></p><svg viewBox="0 0 420 314" width="100%" role="img" aria-label="${p(['Failed logins in one hour', 'এক ঘণ্টার ব্যর্থ login'])}">${rows}${axis}</svg><p style="margin:0;font-size:.85rem;color:var(--ink-soft)">${p(['Each dot is a failed login. The shaded part is what set off the rule for the first time.', 'প্রতিটি বিন্দু একটি ব্যর্থ login। রঙিন অংশটি দেখে rule প্রথম বেজেছে।'])}</p>`;
                },
                tasks: [
                    { text: ['Silence the false alarms but still catch attacker 1', 'মিথ্যা alarm থামান, কিন্তু আক্রমণকারী ১-কে ধরুন'], hint: ['Rima fails 4 times. Raise N above that.', 'Rima ৪ বার ভুল করেন। N তার চেয়ে বাড়ান।'], check: v => { const s = rule(v); return s.noise === 0 && Boolean(s.r[0].hit); } },
                    { text: ['Catch all three attackers with no false alarm', 'কোনো মিথ্যা alarm ছাড়া তিনজনকেই ধরুন'], hint: ['Attacker 3 needs a long window. Then the office shows up too, so N must be higher than its 8.', 'আক্রমণকারী ৩-এর জন্য লম্বা window লাগে। তখন অফিসও চলে আসে, তাই N হতে হবে তার ৮-এর বেশি।'], check: v => { const s = rule(v); return s.caught === 3 && s.noise === 0; } },
                    { text: ['Now be quick: catch the patient attacker within 40 minutes of his first try', 'এবার দ্রুত হোন: ধৈর্যশীল আক্রমণকারীকে প্রথম চেষ্টার ৪০ মিনিটের মধ্যে ধরুন'], hint: ['Every extra failure costs him 5 minutes. What is the lowest N without a false alarm?', 'প্রতিটি বাড়তি চেষ্টায় তাঁর ৫ মিনিট লাগে। মিথ্যা alarm ছাড়া সবচেয়ে কম N কত?'], check: v => { const s = rule(v); return s.caught === 3 && s.noise === 0 && s.late <= 40; } }],
                solution: [{ count: 5, window: 5 }, { count: 11, window: 60 }, { count: 9, window: 45 }],
                after: ['Your rule sits just one step above the office of 40 people, so one bad morning there will set it off. Real teams add a second signal, such as “many different accounts from one address”, and use more than one rule.', 'আপনার rule ৪০ জনের অফিসটির মাত্র এক ধাপ ওপরে, তাই সেখানে একদিন একটু বেশি ভুল হলেই বাজবে। আসল দল আরেকটি সূত্র যোগ করে, যেমন “এক ঠিকানা থেকে অনেক আলাদা account”, আর একাধিক rule রাখে।'] },
        { id: 'evidence-chain', type: 'terminal', minutes: 15, title: ['Keep evidence that can be trusted', 'ভরসা করার মতো প্রমাণ রাখা'],
                goal: ['A made-up university thinks an exam question left the office on a USB drive. You received a copy of the drive and two logs, with written permission. Protect the evidence, then build the timeline.', 'কাল্পনিক একটি বিশ্ববিদ্যালয়ের ধারণা, পরীক্ষার প্রশ্ন USB drive-এ অফিস থেকে বেরিয়ে গেছে। লিখিত অনুমতিসহ আপনি drive-এর কপি ও দুটি log পেয়েছেন। আগে প্রমাণ রক্ষা করুন, তারপর timeline বানান।'],
                learn: ['Hash the original first, copy it, and hash the copy. If both values match, the copy is exact. The sha256sum here does the real calculation.', 'আগে মূল file-এর hash নিন, কপি করুন, কপিরও hash নিন। দুটি মিললে কপি হুবহু। এখানকার sha256sum আসল হিসাবই করে।'],
                user: 'examiner', home: '/home/examiner',
                files: {
                    'evidence/usb.img': USB, 'evidence/door.txt': '2026-11-03 21:58 door exam-office opened with card 1182\n2026-11-03 22:31 door exam-office opened with card 1182\n2026-11-03 08:55 door exam-office opened with card 1040\n', 'evidence/computer.txt': '2026-11-03 22:05 login account=office-shared computer=exam-pc-2\n2026-11-03 22:16 file question.pdf copied to USB drive\n2026-11-03 22:29 logout account=office-shared computer=exam-pc-2\n2026-11-03 09:02 login account=nasrin computer=exam-pc-2\n',
                    'case/custody.txt': 'CHAIN OF CUSTODY (practice case)\n2026-11-05 10:00 received usb.img, door.txt, computer.txt from the registrar - examiner\n'
                },
                commands: { sha256sum: (a, ctx, stdin) => { if (!a.length) return stdin === null || stdin === undefined ? 'sha256sum: give a file name' : sha256(stdin) + '  -'; return a.map(p => ctx.isDir(p) ? `sha256sum: ${p}: Is a directory` : ctx.read(p) === null ? `sha256sum: ${p}: No such file or directory` : `${sha256(ctx.read(p))}  ${p}`).join('\n'); } },
                tasks: [
                    { text: ['Save the hash of evidence/usb.img in case/hash.txt before anything else', 'সবার আগে evidence/usb.img-এর hash case/hash.txt-এ রাখুন'], hint: ['sha256sum evidence/usb.img > case/hash.txt', 'sha256sum evidence/usb.img > case/hash.txt'], check: c => (c.read('~/case/hash.txt') || '').includes(sha256(USB)) },
                    { text: ['Make a working copy in the folder case', 'case folder-এ কাজের কপি বানান'], hint: ['cp evidence/usb.img case/', 'cp evidence/usb.img case/'], check: c => c.exists('~/case/usb.img') },
                    { text: ['Prove that the copy equals the original', 'কপি আর মূল file এক, তা প্রমাণ করুন'], hint: ['Give sha256sum both files in one command and compare.', 'এক command-এ sha256sum-কে দুটি file দিন, মিলিয়ে দেখুন।'], check: c => c.cmd.startsWith('sha256sum') && c.out.split(sha256(USB)).length === 3 },
                    { text: ['Join both logs in time order and save them as case/timeline.txt', 'দুটি log সময় অনুযায়ী মিলিয়ে case/timeline.txt-এ রাখুন'], hint: ['cat evidence/door.txt evidence/computer.txt | sort > case/timeline.txt', 'cat evidence/door.txt evidence/computer.txt | sort > case/timeline.txt'], check: c => { const l = (c.read('~/case/timeline.txt') || '').trim().split('\n'); return l.length === 7 && l.every((x, i) => !i || l[i - 1] <= x); } },
                    { text: ['Submit the card number that opened the door just before the copy was made', 'কপি হওয়ার ঠিক আগে যে card দিয়ে দরজা খোলা হয়েছে তার নম্বর submit করুন'], hint: ['Read case/timeline.txt around 22:16.', 'case/timeline.txt-এ 22:16-এর আশপাশ পড়ুন।'], check: c => c.answer === '1182' },
                    { text: ['Add a line to case/custody.txt: date, what you did, and your name', 'case/custody.txt-এ একটি লাইন যোগ করুন: তারিখ, কী করেছেন, আপনার নাম'], hint: ['echo "2026-11-05 11:20 hashed and copied usb.img, original untouched - examiner" >> case/custody.txt. Use >> so that the old lines stay.', 'echo "2026-11-05 11:20 hashed and copied usb.img, original untouched - examiner" >> case/custody.txt। পুরোনো লাইন রাখতে >> ব্যবহার করুন।'], check: c => { const l = (c.read('~/case/custody.txt') || '').trim().split('\n'); return l.length >= 3 && l[1].includes('from the registrar') && /^20\d\d-\d\d-\d\d .{15,}/.test(l.at(-1)) && c.read('~/evidence/usb.img') === USB; } }],
                solution: ['sha256sum evidence/usb.img > case/hash.txt', 'cp evidence/usb.img case/', 'sha256sum evidence/usb.img case/usb.img', 'cat evidence/door.txt evidence/computer.txt | sort > case/timeline.txt', 'cat case/timeline.txt', 'submit 1182', 'echo "2026-11-05 11:20 hashed and copied usb.img, original untouched - examiner" >> case/custody.txt'],
                after: ['You can state that card 1182 opened the door and that question.pdf was copied at 22:16. You cannot state who held the card, and the login was a shared account. Say both in the report, and advise personal accounts and a block on USB drives.', 'আপনি বলতে পারেন card 1182 দিয়ে দরজা খোলা হয়েছে, আর 22:16-এ question.pdf কপি হয়েছে। কিন্তু card কার হাতে ছিল বলতে পারেন না, আর login ছিল সবার ব্যবহৃত account-এ। রিপোর্টে দুটিই লিখুন, আর ব্যক্তিগত account ও USB বন্ধ রাখার পরামর্শ দিন।'] },
        { id: 'rule-engine', type: 'code', minutes: 50, title: ['Write a detection rule that counts', 'গুনতে পারে এমন detection rule লিখুন'],
 goal: ['A made-up bank wants one alert for password spraying: one address tries many different users, a few times each, so nobody is locked out. The old rule counts failures per user and stays silent.', 'কাল্পনিক ব্যাংক password spraying-এর alert চায়: এক address অনেক user-এ অল্প কয়বার করে চেষ্টা করে, তাই কারও account বন্ধ হয় না। পুরোনো rule user ধরে গোনে, তাই চুপ থাকে।'],
 learn: ['Group by address and count different users inside a sliding window. Move the start of the window forward as new events arrive. After an alert, stay quiet for that address for a while, or the analyst drowns.', 'Address ধরে ভাগ করে চলমান window-তে আলাদা user গুনুন। নতুন event এলে window-এর শুরু এগোন। Alert-এর পর ওই address-এ কিছুক্ষণ চুপ থাকুন, নইলে analyst ডুবে যান।'],
 after: ['A success right after the spray is the real emergency, so the rule raises its level. In Sigma this kind of rule is called a correlation.', 'Spray-এর ঠিক পরে সফল login-ই আসল জরুরি অবস্থা, তাই rule তার মাত্রা বাড়ায়। Sigma-তে এমন rule-কে correlation বলে।'],
 fn: 'detect', starter: `// events in time order: { t: second, ip, user, ok: true|false }
// window: seconds, users: how many different users with a failure, quiet: seconds
// Medium alert: when a failure makes at least 'users' different users fail from one ip, looking at
//   failures with time > t - window. No second medium alert for that ip while t < last alert + quiet.
// High alert: an ok login from an ip that had a medium alert at most 'window' seconds before.
// Return [{ t, ip, level: 'medium' | 'high', count }]   count = different users in the window,
//   or 1 for a high alert
function detect(events, window, users, quiet) {
  return [];
}`,
 solution: `function detect(events, window, users, quiet) {
  const fails = {}, last = {}, out = [];
  for (const { t, ip, user, ok } of events) {
    if (ok) {
      if (last[ip] !== undefined && t - last[ip] <= window) out.push({ t, ip, level: 'high', count: 1 });
      continue;
    }
    fails[ip] = (fails[ip] || []).filter(f => f.t > t - window);
    fails[ip].push({ t, user });
    const count = new Set(fails[ip].map(f => f.user)).size;
    if (count >= users && !(last[ip] !== undefined && t < last[ip] + quiet)) { last[ip] = t; out.push({ t, ip, level: 'medium', count }); }
  }
  return out;
}`,
 tests: [
 { args: [[{ t: 0, ip: 'x', user: 'a', ok: false }, { t: 5, ip: 'x', user: 'b', ok: false }, { t: 9, ip: 'x', user: 'c', ok: false }], 60, 3, 300], want: [{ t: 9, ip: 'x', level: 'medium', count: 3 }], label: ['Three users from one address', 'এক address থেকে তিন user'] },
 { args: [[{ t: 0, ip: 'x', user: 'a', ok: false }, { t: 1, ip: 'x', user: 'a', ok: false }, { t: 2, ip: 'x', user: 'a', ok: false }, { t: 3, ip: 'y', user: 'b', ok: false }], 60, 3, 300], want: [], label: ['One person who forgot a password is not a spray', 'একজন password ভুলেছেন, এটি spray নয়'] },
 { args: [[{ t: 0, ip: 'x', user: 'a', ok: false }, { t: 40, ip: 'x', user: 'b', ok: false }, { t: 60, ip: 'x', user: 'c', ok: false }, { t: 70, ip: 'x', user: 'd', ok: false }], 60, 3, 300], want: [{ t: 70, ip: 'x', level: 'medium', count: 3 }], label: ['The window slides: second 0 is too old at 60', 'Window এগোয়: ৬০-এ ০ সেকেন্ড আর গোনা হয় না'] },
 { args: [[{ t: 0, ip: 'x', user: 'a', ok: false }, { t: 1, ip: 'x', user: 'b', ok: false }, { t: 2, ip: 'x', user: 'c', ok: false }, { t: 3, ip: 'x', user: 'd', ok: false }, { t: 4, ip: 'x', user: 'd', ok: true }, { t: 5, ip: 'y', user: 'd', ok: true }], 60, 3, 300], want: [{ t: 2, ip: 'x', level: 'medium', count: 3 }, { t: 4, ip: 'x', level: 'high', count: 1 }], label: ['Quiet after the first alert, loud when a login works', 'প্রথম alert-এর পর চুপ, login সফল হলে জোরে'] }] },
        { id: 'how-far', type: 'code', minutes: 50, title: ['How far did the intruder go?', 'অনুপ্রবেশকারী কত দূর গেছে?'],
 goal: ['In a made-up company one password was stolen. Before you cut anything off, find every machine and account the intruder may control.', 'কাল্পনিক কোম্পানিতে একটি password চুরি হয়েছে। কিছু বন্ধ করার আগে অনুপ্রবেশকারী কোন কোন machine ও account নিয়ন্ত্রণ করতে পারে বের করুন।'],
 learn: ['From the moment an account is stolen, every machine it logs in to is suspect. From the moment a machine is suspect, every account that logs in to it later may be stolen too. Time matters: logins before that moment are clean.', 'Account চুরির মুহূর্ত থেকে যে machine-এ সে login করে তা সন্দেহের। Machine সন্দেহের হওয়ার পর যে account সেখানে login করে তাও চুরি হয়ে থাকতে পারে। সময় জরুরি: তার আগের login পরিষ্কার।'],
 after: ['Now you can cut everything at once, so the intruder cannot jump back. This list is what is possible, not what is proven; evidence decides the rest.', 'এখন সব একসঙ্গে বন্ধ করতে পারবেন, যাতে অনুপ্রবেশকারী ফিরতে না পারে। এই তালিকা সম্ভাবনার, প্রমাণিত নয়। বাকিটা প্রমাণ ঠিক করবে।'],
 fn: 'scope', starter: `// logins (any order): { t: minute, user, from: machine, to: machine }
// The user sits at "from" and logs in to "to": the account is used on both machines.
// stolen: { user, t }  the first stolen account and when
// Two logins never have the same t.
// Return { users: [[name, minute it became suspect], ...], machines: [[name, minute], ...] }
//  both sorted by minute, then name
function scope(logins, stolen) {
  return { users: [[stolen.user, stolen.t]], machines: [] };
}`,
 solution: `function scope(logins, stolen) {
  const users = new Map([[stolen.user, stolen.t]]), machines = new Map();
  for (const { t, user, from, to } of [...logins].sort((a, b) => a.t - b.t)) {
    const byUser = users.has(user) && users.get(user) <= t;
    const byMachine = machines.has(from) || machines.has(to);
    if (!byUser && !byMachine) continue;
    if (!users.has(user)) users.set(user, t);
    for (const m of [from, to]) if (!machines.has(m)) machines.set(m, t);
  }
  const list = map => [...map].sort((a, b) => a[1] - b[1] || (a[0] < b[0] ? -1 : 1));
  return { users: list(users), machines: list(machines) };
}`,
 tests: [
 { args: [[{ t: 5, user: 'rima', from: 'pc1', to: 'files' }, { t: 20, user: 'rima', from: 'pc9', to: 'files' }], { user: 'rima', t: 10 }], want: { users: [['rima', 10]], machines: [['files', 20], ['pc9', 20]] }, label: ['The login before the theft is clean', 'চুরির আগের login পরিষ্কার'] },
 { args: [[{ t: 20, user: 'rima', from: 'pc9', to: 'files' }, { t: 25, user: 'admin', from: 'pc2', to: 'files' }, { t: 30, user: 'admin', from: 'pc2', to: 'bank' }], { user: 'rima', t: 10 }], want: { users: [['rima', 10], ['admin', 25]], machines: [['files', 20], ['pc9', 20], ['pc2', 25], ['bank', 30]] }, label: ['An admin logs in to an infected server and opens the way', 'Admin সংক্রমিত server-এ login করে পথ খুলে দেন'] },
 { args: [[{ t: 30, user: 'admin', from: 'pc2', to: 'bank' }, { t: 15, user: 'admin', from: 'pc2', to: 'files' }, { t: 20, user: 'rima', from: 'pc9', to: 'files' }], { user: 'rima', t: 10 }], want: { users: [['rima', 10]], machines: [['files', 20], ['pc9', 20]] }, label: ['The admin was there before: still clean. The log is not sorted', 'Admin আগে গিয়েছিলেন: এখনো পরিষ্কার। Log সাজানো নেই'] },
 { args: [[], { user: 'rima', t: 10 }], want: { users: [['rima', 10]], machines: [] }, label: ['No login at all', 'কোনো login নেই'] }] }
    ]
    });
}
