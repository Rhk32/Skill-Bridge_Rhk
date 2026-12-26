// Sector: networking and system administration. Every network, switch and server here is made up and lives inside the page.
{
    const sed = (a, ctx) => {
        if (a[0] !== '-i' || a.length < 3) return "This lab supports: sed -i 's/old/new/' FILE";
        const text = ctx.read(a[2]), sub = a[1].match(/^s([/|#])(.*?)\1(.*?)\1g?$/);
        if (text === null) return `sed: ${a[2]}: No such file or directory`;
        if (!sub) return 'sed: check the quotes and the three / marks';
        ctx.write(a[2], text.split(sub[2]).join(sub[3])); return '';
    };
    // Subnet planning inside 10.10.5.0/24.
    const NETS = [{ id: 'lab', need: 100, name: ['Student lab', 'Student lab'], colour: '#2f7fb8' }, { id: 'office', need: 50, name: ['Office', 'Office'], colour: '#c9772c' }, { id: 'guest', need: 20, name: ['Guest Wi-Fi', 'Guest Wi-Fi'], colour: '#8a5bb5' }];
    const plan = v => {
        const list = NETS.map(n => { const bits = Number(v[n.id]), size = 2 ** (32 - bits), start = v[n.id + 'at'], end = start + size - 1; return { ...n, bits, size, start, end, hosts: size - 2, aligned: start % size === 0, inside: end < 256 }; });
        const used = Array(256).fill(null); let clash = false;
        list.forEach(n => { for (let i = n.start; i <= Math.min(255, n.end); i++) { if (used[i]) clash = true; else used[i] = n; } });
        let free = 0; for (let i = 0; i < 256; i += 32) if (used.slice(i, i + 32).every(x => !x)) free++;
        return { list, used, clash, free, valid: list.every(n => n.aligned && n.inside) };
    };
    const SIZES = [25, 26, 27, 28].map(b => ({ id: String(b), text: [`/${b}`, `/${b}`] }));
    // Firewall rules are read from the top. The first match decides.
    const RULES = {
        none: { text: ['(empty)', '(ফাঁকা)'] },
        web: { text: ['ALLOW 443: anyone', 'ALLOW 443: যে কেউ'], ok: true, test: k => k.port === 443 }, sshoffice: { text: ['ALLOW 22: office only', 'ALLOW 22: শুধু অফিস'], ok: true, test: k => k.port === 22 && k.from.startsWith('10.0.5.') },
        sshall: { text: ['ALLOW 22: anyone', 'ALLOW 22: যে কেউ'], ok: true, test: k => k.port === 22 }, badguy: { text: ['DENY 203.0.113.66', 'DENY 203.0.113.66'], ok: false, test: k => k.from === '203.0.113.66' },
        allowall: { text: ['ALLOW everything', 'ALLOW সব'], ok: true, test: () => true }, denyall: { text: ['DENY everything', 'DENY সব'], ok: false, test: () => true }
    };
    const PACKETS = [
        { from: '198.51.100.20', port: 443, name: ['A customer opens the shop', 'একজন ক্রেতা দোকান খুলছেন'], good: true }, { from: '10.0.5.8', port: 22, name: ['Your administrator logs in', 'আপনাদের administrator login করছেন'], good: true },
        { from: '192.0.2.99', port: 22, name: ['A stranger tries SSH', 'অচেনা কেউ SSH চেষ্টা করছে'], good: false }, { from: '192.0.2.99', port: 3306, name: ['A stranger tries the database', 'অচেনা কেউ database চেষ্টা করছে'], good: false },
        { from: '198.51.100.31', port: 8081, name: ['Someone finds a forgotten test page', 'কেউ ভুলে যাওয়া test পেজ পেয়েছে'], good: false }, { from: '203.0.113.66', port: 443, name: ['A known attacker opens the shop', 'চেনা আক্রমণকারী দোকান খুলছে'], good: false }
    ];
    const pass = v => PACKETS.map(k => { const i = [1, 2, 3, 4].findIndex(n => v['r' + n] !== 'none' && RULES[v['r' + n]].test(k)); return { ...k, rule: i + 1, ok: i < 0 ? true : RULES[v['r' + (i + 1)]].ok }; });

    const PORTS = { 'fa0/1': 'PC-Rima', 'fa0/2': 'PC-Karim', 'fa0/3': 'Accounts-Server', 'fa0/4': '(nothing connected)' };
    const switchLab = {
        needConf: ctx => ctx.state.conf ? '' : '% Type "configure terminal" first.',
        show: (a, ctx) => {
            const s = ctx.state, q = a.join(' ').toLowerCase();
            if (/^vlan/.test(q)) return 'VLAN  Name       Ports\n' + [[1, 'default'], [10, 'Office'], [20, 'Accounts']].map(([n, name]) => `${String(n).padEnd(5)} ${name.padEnd(10)} ${Object.keys(PORTS).filter(p => s.vlan[p] === n).map(p => p[0].toUpperCase() + p.slice(1)).join(', ')}`).join('\n');
            if (/^int/.test(q)) return 'Port   Status       VLAN  Connected device\n' + Object.keys(PORTS).map(p => `${p[0].toUpperCase() + p.slice(1)}  ${(s.down[p] ? 'disabled' : p === 'fa0/4' ? 'notconnect' : 'connected').padEnd(12)} ${String(s.vlan[p]).padEnd(5)} ${PORTS[p]}`).join('\n');
            if (/^ip r/.test(q)) return 'C  10.10.10.0/24  directly connected, VLAN 10 (Office)\nC  10.10.20.0/24  directly connected, VLAN 20 (Accounts)\nC  203.0.113.0/30 directly connected, to the internet provider\n' + (s.route ? 'S* 0.0.0.0/0      via 203.0.113.1' : 'Gateway of last resort is not set');
            if (/^run/.test(q)) return Object.keys(PORTS).map(p => `interface ${p[0].toUpperCase() + p.slice(1)}\n switchport access vlan ${s.vlan[p]}${s.down[p] ? '\n shutdown' : ''}`).join('\n') + (s.route ? '\nip route 0.0.0.0 0.0.0.0 203.0.113.1' : '');
            return 'Use: show vlan brief | show interfaces status | show ip route | show running-config'.replaceAll(' |', ' ,');
        }
    };
    const DNS = { 'shop.padma.example': '192.0.2.10' };

    SkillSectors.add({
        id: 'networking', checkedOn: '2026-12-23',
        intro: ['Every app needs a network that carries it and a server that stays awake. Learn to build both, and to find the fault calmly when something stops.', 'প্রতিটি অ্যাপের দরকার একটি network যা তাকে পৌঁছে দেয়, আর একটি server যা জেগে থাকে। দুটিই বানাতে শিখুন, আর কিছু থেমে গেলে শান্তভাবে সমস্যা খুঁজতে শিখুন।'],
        jobs: ['Network operations centre (NOC) engineer, network support engineer, junior system administrator, IT support officer.', 'Network operations centre (NOC)-এর engineer, network support engineer, জুনিয়র system administrator, IT support officer।'],
        start: ['No experience needed. A computer that can run a virtual machine helps from module 5.', 'আগের অভিজ্ঞতা লাগবে না। ৫ নম্বর মডিউল থেকে virtual machine চালানো যায় এমন কম্পিউটার থাকলে সুবিধা হয়।'],
        rules: [
            ['Practise on your own devices, in a simulator or on a practice site. Do not scan or change your university or office network without written permission.', 'নিজের যন্ত্রে, simulator-এ বা অনুশীলনের সাইটে চর্চা করুন। লিখিত অনুমতি ছাড়া বিশ্ববিদ্যালয় বা অফিসের network scan বা বদল করবেন না।'],
            ['Before any change on a live system, save the current settings and decide how you will go back.', 'চালু system-এ যেকোনো বদলের আগে বর্তমান setting সংরক্ষণ করুন, আর কীভাবে আগের অবস্থায় ফিরবেন ঠিক করুন।']
        ],
        university: { buet: ['CSE321 Computer Networks', 'CSE311 Data Communication', 'CSE313 Operating System', 'CSE457 Wireless Networks'], du: ['CSE 3201 Computer Network', 'CSE 3109 Operating System', 'CSE 3221 Wireless Networks', 'CSE 3205 Information Security'] },
        resources: {
            nacbasic: { name: 'Networking Basics', by: 'Cisco Networking Academy', kind: 'course', access: 'account', url: 'https://www.netacad.com/courses/networking-basics' },
            tracer: { name: 'Packet Tracer', by: 'Cisco Networking Academy', kind: 'tool', access: 'account', url: 'https://www.netacad.com/cisco-packet-tracer', note: ['Network simulator you install. It needs a free account', 'Install করে চালানোর network simulator। ফ্রি account লাগে'] },
            thmnet: { name: 'Room: What is Networking?', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/whatisnetworking' },
            thmintro: { name: 'Room: Introductory Networking', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/introtonetworking' },
            shark: { name: 'Wireshark labs', by: 'Kurose and Ross', kind: 'lab', access: 'free', url: 'https://gaia.cs.umass.edu/kurose_ross/wireshark.php', note: ['From the authors of the well-known textbook “Computer Networking: A Top-Down Approach”', 'পরিচিত পাঠ্যবই “Computer Networking: A Top-Down Approach”-এর লেখকদের তৈরি'] },
            nacsub: { name: 'Subnetting Mastery (beta)', by: 'Cisco Networking Academy', kind: 'course', access: 'account', url: 'https://www.netacad.com/courses/subnetting-mastery' },
            ipquiz: { name: 'Subnetting questions with answers', by: 'IPCisco', kind: 'lab', access: 'mixed', url: 'https://ipcisco.com/subnetting-quizes/', note: ['Worked examples on the page are free. The full quiz page is paid', 'পেজের সমাধানসহ উদাহরণ ফ্রি। পুরো quiz পেজটি paid'] },
            nacdev: { name: 'Networking Devices and Initial Configuration', by: 'Cisco Networking Academy', kind: 'course', access: 'account', url: 'https://www.netacad.com/courses/networking-devices-and-initial-configuration' },
            messer: { name: 'Network+ N10-009 video course', by: 'Professor Messer', kind: 'video', access: 'free', url: 'https://www.professormesser.com/network-plus/n10-009/n10-009-video/n10-009-training-course/', note: ['The videos are free. Notes and practice exams are sold separately', 'ভিডিও ফ্রি। Note ও practice exam আলাদা বিক্রি হয়'] },
            ccna: { name: 'CCNA (200-301) and its v2.0 topics', by: 'Cisco', kind: 'cert', access: 'paid', url: 'https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301_CCNA_v2.0_Exam_Topics_PDF.pdf', note: ['The exam is paid, this topic list is open. A new version begins in February 2027, so choose study material for the version you will take', 'পরীক্ষা paid, বিষয়ের তালিকাটি খোলা। ফেব্রুয়ারি ২০২৭ থেকে নতুন সংস্করণ, তাই যে সংস্করণে পরীক্ষা দেবেন সেই অনুযায়ী পড়ুন'] },
            mtik: { name: 'MikroTik training and MTCNA', by: 'MikroTik', kind: 'cert', access: 'paid', url: 'https://mikrotik.com/training', note: ['Classes with trainers and an exam. Prices differ by trainer', 'প্রশিক্ষকের ক্লাস ও পরীক্ষা। দাম প্রশিক্ষকভেদে আলাদা'] },
            thmdns: { name: 'Room: DNS in Detail', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/dnsindetail' },
            messdns: { name: 'Mess with DNS', by: 'Julia Evans', kind: 'lab', access: 'free', url: 'https://messwithdns.net/about.html', note: ['Make real DNS records and watch who asks for them', 'আসল DNS record বানান, কে তা খুঁজছে দেখুন'] },
            nactrouble: { name: 'Network Addressing and Basic Troubleshooting', by: 'Cisco Networking Academy', kind: 'course', access: 'account', url: 'https://www.netacad.com/courses/network-addressing-and-basic-troubleshooting' },
            ufw: { name: 'UFW essentials: common firewall rules', by: 'DigitalOcean', kind: 'docs', access: 'free', url: 'https://www.digitalocean.com/community/tutorials/ufw-essentials-common-firewall-rules-and-commands' },
            nacsec: { name: 'Network Defense', by: 'Cisco Networking Academy', kind: 'course', access: 'account', url: 'https://www.netacad.com/courses/network-defense' },
            upskill: { name: 'Linux Upskill Challenge', by: 'Community project', kind: 'course', access: 'free', url: 'https://linuxupskillchallenge.org/', note: ['The lessons are free. You need a Linux server, for example a virtual machine at home', 'Lesson ফ্রি। একটি Linux server লাগবে, যেমন নিজের কম্পিউটারে virtual machine'] },
            sad: { name: 'Scenario “Saint John”: what is writing to this log?', by: 'SadServers', kind: 'lab', access: 'mixed', url: 'https://sadservers.com/scenario/saint-john', note: ['A real broken server in your browser. Many scenarios are free, some need Pro', 'Browser-এ আসল একটি নষ্ট server। অনেক scenario ফ্রি, কিছুতে Pro লাগে'] },
            nginx: { name: 'Install Nginx on Ubuntu', by: 'DigitalOcean', kind: 'docs', access: 'free', url: 'https://www.digitalocean.com/community/tutorials/install-nginx-ubuntu' },
            lfcs: { name: 'LFCS certificate', by: 'Linux Foundation', kind: 'cert', access: 'paid', url: 'https://training.linuxfoundation.org/certification/linux-foundation-certified-sysadmin-lfcs/', note: ['Paid, hands-on Linux exam. The page lists every skill it tests', 'Paid, হাতে-কলমে Linux পরীক্ষা। কোন দক্ষতা যাচাই হয় সব পেজে আছে'] },
            msad: { name: 'Active Directory Domain Services path', by: 'Microsoft Learn', kind: 'course', access: 'free', url: 'https://learn.microsoft.com/en-us/training/paths/active-directory-domain-services/' },
            ansible: { name: 'Creating your first playbook', by: 'Ansible', kind: 'docs', access: 'free', url: 'https://docs.ansible.com/projects/ansible/latest/getting_started/get_started_playbook.html' }
        },
        modules: [
            { id: 'how-data-moves', level: 1, title: ['How data travels', 'Data কীভাবে চলে'],
                why: ['When you know the order of events, “the internet is not working” becomes a question you can answer.', 'কোন ঘটনার পর কোনটি ঘটে জানলে “internet কাজ করছে না” কথাটিও এমন প্রশ্ন হয়ে যায়, যার উত্তর বের করা যায়।'],
                plan: [
                { days: 3, text: ['Learn the layers by following one page load. Capture it in Wireshark and label every packet: DNS, TCP, TLS, HTTP.', 'একটি পাতা খোলা অনুসরণ করে layer শিখুন। Wireshark-এ ধরে প্রতিটি packet চিহ্নিত করুন: DNS, TCP, TLS, HTTP।'] },
                { days: 2, text: ['Do the lab. Write down your own computer’s address, gateway, DNS server and ARP table, and draw your home network.', 'ল্যাবটি করুন। নিজের computer-এর address, gateway, DNS server ও ARP table লিখুন, বাসার network আঁকুন।'] },
                { days: 3, text: ['Cables, switches, access points, signal and speed. Measure your Wi-Fi in five places and explain the differences.', 'Cable, switch, access point, signal ও গতি। পাঁচ জায়গায় Wi-Fi মেপে পার্থক্য ব্যাখ্যা করুন।'] }],
            build: ['A labelled drawing of one page load with real packets from your own capture.', 'নিজের capture-এর আসল packet দিয়ে একটি পাতা খোলার চিহ্ন দেওয়া ছবি।'],
            done: [
                ['Explain what happens after you press Enter, layer by layer', 'Enter চাপার পর layer ধরে কী হয় বোঝাতে পারেন'],
                ['Tell MAC and IP addresses apart by their jobs', 'কাজ দেখে MAC ও IP address আলাদা করতে পারেন'],
                ['Find the first broken hop', 'প্রথম ভাঙা ধাপ খুঁজে পান']],
            concepts: [
                    { name: ['Layers', 'Layer বা স্তর'], text: ['Cable and Wi-Fi, then local addresses, then IP, then TCP or UDP, then the app. Each layer trusts the one below it.', 'আগে cable ও Wi-Fi, তারপর local address, তারপর IP, তারপর TCP বা UDP, শেষে অ্যাপ। প্রতিটি স্তর নিচেরটির ওপর ভরসা করে।'] },
                    { name: ['MAC and IP address', 'MAC ও IP address'], text: ['The MAC address works inside one local network. The IP address works across the world.', 'MAC address কাজ করে একটি local network-এর ভেতরে। IP address কাজ করে সারা দুনিয়ায়।'] },
                    { name: ['DHCP and ARP', 'DHCP ও ARP'], text: ['DHCP gives your device an address. ARP asks “who has this IP?” to find the right MAC address nearby.', 'DHCP আপনার যন্ত্রকে address দেয়। ARP “এই IP কার?” জিজ্ঞাসা করে আশপাশের সঠিক MAC address বের করে।'] },
                    { name: ['TCP or UDP', 'TCP না UDP'], text: ['TCP checks that everything arrives, good for files and pages. UDP just sends, good for calls and games.', 'TCP নিশ্চিত করে সব পৌঁছেছে, file ও পেজের জন্য ভালো। UDP শুধু পাঠায়, কল ও গেমের জন্য ভালো।'] }],
                labs: ['one-laptop'],
                practice: [{ key: 'nacbasic', do: ['Take the first modules in order.', 'প্রথম মডিউলগুলো ক্রম মেনে করুন।'] }, { key: 'thmnet', do: ['Learn IP and MAC addresses with a small game.', 'ছোট একটি গেমে IP ও MAC address শিখুন।'] }, { key: 'shark', do: ['Do the Intro and HTTP labs and see your own packets.', 'Intro ও HTTP ল্যাব করে নিজের packet দেখুন।'] }] },
            { id: 'addressing', level: 1, title: ['IP addresses and subnets', 'IP address ও subnet'],
                why: ['Splitting a network keeps guests away from office machines and stops one department from using every address.', 'Network ভাগ করলে অতিথিরা অফিসের machine থেকে দূরে থাকেন, আর এক বিভাগ সব address শেষ করে ফেলে না।'],
                plan: [
                { days: 3, text: ['Binary, prefixes, network and broadcast. Solve 60 subnet questions, then again with a timer.', 'Binary, prefix, network ও broadcast। ৬০টি subnet প্রশ্ন করুন, পরে ঘড়ি ধরে আবার।'] },
                { days: 2, text: ['Do the lab. Plan addresses for a school with four groups and room to grow.', 'ল্যাবটি করুন। চার দলের স্কুলের address পরিকল্পনা করুন, বাড়ার জায়গা রেখে।'] },
                { days: 3, text: ['NAT, DHCP and IPv6: set each up in Packet Tracer, and break each once.', 'NAT, DHCP ও IPv6: Packet Tracer-এ প্রতিটি বসান, একবার করে ভাঙুন।'] }],
            build: ['An address plan for a made-up college on one page, with no overlap and a reason for each size.', 'কাল্পনিক কলেজের এক পাতার address পরিকল্পনা, কোনো মিলে যাওয়া নেই, প্রতিটি আকারের কারণসহ।'],
            done: [
                ['Split a /24 for four groups in five minutes', 'পাঁচ মিনিটে চার দলের জন্য /24 ভাগ করতে পারেন'],
                ['Say if two addresses are in the same network', 'দুটি address একই network-এ কি না বলতে পারেন'],
                ['Read an IPv6 address without fear', 'ভয় ছাড়া IPv6 address পড়তে পারেন']],
            concepts: [
                    { name: ['Prefix', 'Prefix'], text: ['/24 means the first 24 bits name the network and 8 bits remain for devices. Each step up halves the size.', '/24 মানে প্রথম ২৪ bit network-এর নাম, বাকি ৮ bit যন্ত্রের জন্য। এক ধাপ বাড়ালে আকার অর্ধেক হয়।'] },
                    { name: ['Two addresses are taken', 'দুটি address বাদ যায়'], text: ['The first names the network, the last is the broadcast. A /26 has 64 addresses and 62 usable ones.', 'প্রথমটি network-এর নাম, শেষটি broadcast। /26-এ ৬৪টি address, ব্যবহার করা যায় ৬২টি।'] },
                    { name: ['Private addresses and NAT', 'Private address ও NAT'], text: ['10.x, 172.16 to 172.31 and 192.168.x are for inside use. NAT lets many of them share one public address.', '10.x, 172.16 থেকে 172.31 ও 192.168.x ভেতরের ব্যবহারের জন্য। NAT থাকলে অনেক যন্ত্র একটি public address ভাগ করে চলে।'] },
                    { name: ['IPv6', 'IPv6'], text: ['Addresses with 128 bits, so there are enough for every device. A home network usually gets a /64.', '১২৮ bit-এর address, তাই সব যন্ত্রের জন্য যথেষ্ট। একটি বাসার network সাধারণত /64 পায়।'] }],
                labs: ['subnet-plan'],
                practice: [{ key: 'nacsub', do: ['Learn a fast method and repeat it daily.', 'দ্রুত একটি পদ্ধতি শিখে প্রতিদিন চর্চা করুন।'] }, { key: 'ipquiz', do: ['Solve the free worked examples on paper before you read each answer.', 'উত্তর পড়ার আগে ফ্রি উদাহরণগুলো কাগজে সমাধান করুন।'] }] },
            { id: 'switching-routing', level: 2, title: ['Switches, VLANs and routing', 'Switch, VLAN ও routing'],
                why: ['Offices, internet providers and banks run on these three. NOC work is mostly checking them.', 'অফিস, internet provider ও ব্যাংক এই তিনটির ওপর চলে। NOC-এর কাজ মূলত এগুলোই দেখা।'],
                plan: [
                { days: 4, text: ['Switches, VLANs, trunks and spanning tree in Packet Tracer. Do the VLAN lab, then build it again from memory.', 'Packet Tracer-এ switch, VLAN, trunk ও spanning tree। VLAN ল্যাব করুন, তারপর না দেখে আবার বানান।'] },
                { days: 3, text: ['Do the route lab. Static routes, default route, and how a router chooses between them.', 'Route ল্যাবটি করুন। Static route, default route, আর router কীভাবে বাছে।'] },
                { days: 4, text: ['OSPF with three routers. Cut a link and watch the path change. Read why the internet uses BGP.', 'তিন router-এ OSPF। একটি link কেটে পথ বদলানো দেখুন। Internet কেন BGP ব্যবহার করে পড়ুন।'] }],
            build: ['A two-building network in Packet Tracer with three VLANs and a backup path that really works.', 'Packet Tracer-এ দুই ভবনের network: তিনটি VLAN আর সত্যিই কাজ করা বিকল্প পথ।'],
            done: [
                ['Configure a VLAN and a trunk without notes', 'নোট ছাড়া VLAN ও trunk বসাতে পারেন'],
                ['Predict which route a packet takes', 'Packet কোন পথে যাবে আগে বলতে পারেন'],
                ['Find a loop before it stops the office', 'অফিস থামার আগে loop খুঁজে পান']],
            concepts: [
                    { name: ['Switch', 'Switch'], text: ['Connects devices in one local network and remembers which MAC address is on which port.', 'এক local network-এর যন্ত্রগুলো যুক্ত করে, আর মনে রাখে কোন MAC address কোন port-এ।'] },
                    { name: ['VLAN', 'VLAN'], text: ['Splits one switch into separate networks. Devices in different VLANs need a router to talk.', 'এক switch-কে আলাদা আলাদা network-এ ভাগ করে। ভিন্ন VLAN-এর যন্ত্রের কথা বলতে router লাগে।'] },
                    { name: ['Route', 'Route'], text: ['A line that says “for these addresses, go that way”. If several fit, the most exact one wins.', '“এই address-এর জন্য ওই পথে যাও” বলা একটি লাইন। একাধিক মিললে সবচেয়ে নির্দিষ্টটি জেতে।'] },
                    { name: ['Default route', 'Default route'], text: ['0.0.0.0/0 means everything else. Without it the office can reach itself but not the internet.', '0.0.0.0/0 মানে বাকি সব। এটি না থাকলে অফিস নিজের ভেতরে চলে, কিন্তু internet পায় না।'] },
                    { name: ['OSPF and BGP', 'OSPF ও BGP'], text: ['Routers tell each other about routes. OSPF works inside one organisation, BGP between organisations.', 'Router-রা একে অন্যকে route জানায়। OSPF চলে এক প্রতিষ্ঠানের ভেতরে, BGP প্রতিষ্ঠানগুলোর মধ্যে।'] }],
                labs: ['vlan-fix', 'route-choice'],
                practice: [{ key: 'tracer', do: ['Rebuild this module’s lab: two VLANs, one router.', 'এই মডিউলের ল্যাবটি নিজে বানান: দুটি VLAN, একটি router।'] }, { key: 'nacdev', do: ['Learn the switch and router commands.', 'Switch ও router-এর command শিখুন।'] }, { key: 'ccna', do: ['Use the open topic list as your checklist.', 'বিষয়ের খোলা তালিকাটি checklist হিসেবে নিন।'] }, { key: 'mtik', do: ['MikroTik routers appear in many local job adverts. See what the course covers.', 'দেশের অনেক চাকরির বিজ্ঞাপনে MikroTik router চাওয়া হয়। কোর্সে কী আছে দেখুন।'] }] },
            { id: 'services', level: 2, title: ['DNS, HTTP and calm troubleshooting', 'DNS, HTTP ও ঠান্ডা মাথায় সমস্যা খোঁজা'],
                why: ['Most calls for help sound the same. A fixed order of checks finds the cause in minutes.', 'সাহায্য চেয়ে আসা বেশিরভাগ ফোনের কথা একই রকম। নির্দিষ্ট ক্রমে পরীক্ষা করলে কয়েক মিনিটেই কারণ মেলে।'],
                plan: [
                { days: 3, text: ['DNS from root to record with dig. Do the lab. Change a record and watch how long the old answer lives.', 'dig দিয়ে root থেকে record পর্যন্ত DNS। ল্যাবটি করুন। Record বদলে পুরোনো উত্তর কতক্ষণ থাকে দেখুন।'] },
                { days: 3, text: ['Troubleshooting method: ten broken networks, one written path for each: sign, test, cause, fix, check.', 'সমস্যা খোঁজার পদ্ধতি: দশটি ভাঙা network, প্রতিটির লেখা পথ: লক্ষণ, পরীক্ষা, কারণ, সমাধান, যাচাই।'] },
                { days: 2, text: ['HTTP, TLS certificates, mail records and time. Find out why a site works on one computer only.', 'HTTP, TLS certificate, mail record ও সময়। একটি site কেন শুধু এক computer-এ চলে বের করুন।'] }],
            build: ['A troubleshooting guide with a decision tree that a new colleague can follow.', 'Decision tree-সহ সমস্যা খোঁজার guide, নতুন সহকর্মী মেনে চলতে পারেন।'],
            done: [
                ['Prove whether it is DNS', 'সমস্যা DNS-এ কি না প্রমাণ করতে পারেন'],
                ['Change one thing at a time', 'একবারে একটি জিনিস বদলান'],
                ['Explain the cause to a user kindly', 'ব্যবহারকারীকে সুন্দরভাবে কারণ বোঝাতে পারেন']],
            concepts: [
                    { name: ['DNS records', 'DNS record'], text: ['A gives an IPv4 address, AAAA an IPv6 one, CNAME another name, MX the mail server. TTL says how long to remember it.', 'A দেয় IPv4 address, AAAA দেয় IPv6, CNAME অন্য নাম, MX mail server। TTL বলে কতক্ষণ মনে রাখতে হবে।'] },
                    { name: ['Bottom up', 'নিচ থেকে ওপরে'], text: ['Own address, then gateway, then an outside IP, then a name, then the app. The first step that fails is where to look.', 'নিজের address, তারপর gateway, তারপর বাইরের IP, তারপর নাম, তারপর অ্যাপ। যে ধাপ প্রথম ব্যর্থ হয় সমস্যা সেখানে।'] },
                    { name: ['HTTP status codes', 'HTTP status code'], text: ['4xx: the request has a problem. 5xx: the server has a problem. 502 means the front server cannot reach the app behind it.', '4xx: request-এ সমস্যা। 5xx: server-এ সমস্যা। 502 মানে সামনের server পেছনের অ্যাপের কাছে পৌঁছাতে পারছে না।'] },
                    { name: ['ping can lie', 'ping ভুল ধারণা দিতে পারে'], text: ['Some servers ignore ping. No answer to ping does not prove that a machine is down.', 'কিছু server ping-এর উত্তর দেয় না। তাই ping-এ সাড়া না পেলেই machine বন্ধ বলা যায় না।'] }],
                labs: ['site-offline'],
                practice: [{ key: 'thmdns', do: ['Follow a DNS question from your computer to its answer.', 'আপনার কম্পিউটার থেকে উত্তর পর্যন্ত একটি DNS প্রশ্নের পথ দেখুন।'] }, { key: 'messdns', do: ['Create an A record, change it, and watch the TTL at work.', 'একটি A record বানান, বদলান, TTL কীভাবে কাজ করে দেখুন।'] }, { key: 'nactrouble', do: ['Practise a method for finding faults.', 'সমস্যা খোঁজার একটি পদ্ধতি চর্চা করুন।'] }, { key: 'thmintro', do: ['Use ping, traceroute, whois and dig.', 'ping, traceroute, whois ও dig ব্যবহার করুন।'] }] },
            { id: 'firewalls', level: 2, title: ['Firewalls, VPN and safe Wi-Fi', 'Firewall, VPN ও নিরাপদ Wi-Fi'],
                why: ['A firewall with its rules in the wrong order looks safe and protects nothing.', 'Rule-এর ক্রম ভুল হলে firewall দেখতে নিরাপদ, কিন্তু কিছুই রক্ষা করে না।'],
                plan: [
                { days: 3, text: ['Do the lab. Write rules for the school: guests to the internet only, office to the printer, nothing else. Test every arrow.', 'ল্যাবটি করুন। স্কুলের নিয়ম লিখুন: guest শুধু internet-এ, office printer-এ, আর কিছু নয়। প্রতিটি তীর test করুন।'] },
                { days: 3, text: ['Build a VPN between two virtual machines. Secure a Wi-Fi access point. Learn the signs of an attack in logs.', 'দুটি virtual machine-এর মধ্যে VPN বানান। Wi-Fi access point নিরাপদ করুন। Log-এ আক্রমণের লক্ষণ শিখুন।'] }],
            build: ['A rule table with a test for each line, including the traffic that must fail.', 'নিয়মের টেবিল, প্রতিটি লাইনের test-সহ, যে traffic ব্যর্থ হওয়ার কথা সেটিও।'],
            done: [
                ['Read a rule list and find the rule that never matches', 'নিয়মের তালিকায় যেটি কখনো মেলে না খুঁজে পান'],
                ['Allow the minimum and write why', 'সবচেয়ে কম অনুমতি দিয়ে কারণ লেখেন'],
                ['Set up a VPN with keys', 'Key দিয়ে VPN বসাতে পারেন']],
            concepts: [
                    { name: ['First match wins', 'প্রথম মিল জেতে'], text: ['Many firewalls read rules from the top and stop at the first one that fits. Put exact rules above general ones.', 'অনেক firewall ওপর থেকে rule পড়ে, প্রথম মিলেই থামে। নির্দিষ্ট rule ওপরে, সাধারণ rule নিচে রাখুন।'] },
                    { name: ['Deny by default', 'শুরুতে সব বন্ধ'], text: ['Open only what is needed and close the rest with one last rule.', 'যা দরকার শুধু তা খুলুন, শেষে একটি rule দিয়ে বাকি সব বন্ধ করুন।'] },
                    { name: ['VPN', 'VPN'], text: ['An encrypted tunnel to the office network, so services such as SSH need not be open to the world.', 'অফিসের network পর্যন্ত encrypt করা সুড়ঙ্গ। ফলে SSH-এর মতো service সবার জন্য খোলা রাখতে হয় না।'] },
                    { name: ['Wi-Fi', 'Wi-Fi'], text: ['Use WPA3 or WPA2, a separate guest network and channels that do not overlap.', 'WPA3 বা WPA2, আলাদা guest network আর একে অন্যের ওপর না পড়া channel ব্যবহার করুন।'] }],
                labs: ['firewall-rules'],
                practice: [{ key: 'ufw', do: ['Set these rules on your own Linux machine. Allow SSH first, or you lock yourself out.', 'নিজের Linux machine-এ rule-গুলো দিন। আগে SSH খুলুন, নইলে নিজেই আটকে যাবেন।'] }, { key: 'nacsec', do: ['Study access lists and wireless security.', 'Access list ও wireless security পড়ুন।'] }] },
            { id: 'linux-server', level: 3, title: ['Run a Linux server', 'Linux server চালানো'],
                why: ['Someone must know what to do at 9 in the morning when the site is down. After this module, you do.', 'সকাল ৯টায় সাইট বন্ধ থাকলে কাউকে জানতে হবে কী করতে হয়। এই মডিউলের পর আপনি জানবেন।'],
                plan: [
                { days: 4, text: ['Follow the free Linux challenge day by day: users, packages, services, logs, disks, scripts.', 'বিনামূল্যের Linux challenge দিন ধরে করুন: user, package, service, log, disk, script।'] },
                { days: 3, text: ['Do the lab, then solve ten broken servers on a practice site. Write the first three commands for each kind.', 'ল্যাবটি করুন, তারপর অনুশীলনের site-এ দশটি ভাঙা server ঠিক করুন। প্রতি ধরনের প্রথম তিনটি command লিখুন।'] },
                { days: 3, text: ['Set up a web server with a certificate, a firewall, updates and least rights. Rebuild it from your notes.', 'Certificate, firewall, update ও কম অধিকারসহ web server বসান। নোট দেখে আবার বানান।'] }],
            build: ['A documented web server that you can rebuild from nothing in one hour.', 'লেখা নোটসহ web server, যা শূন্য থেকে এক ঘণ্টায় আবার বানানো যায়।'],
            done: [
                ['Find why a service does not start', 'Service কেন চালু হয় না খুঁজে পান'],
                ['Free a full disk without deleting what matters', 'জরুরি কিছু না মুছে ভরা disk খালি করতে পারেন'],
                ['Write a script with checks and messages', 'যাচাই ও বার্তাসহ script লিখতে পারেন']],
            concepts: [
                    { name: ['Services', 'Service'], text: ['systemctl starts, stops and shows programs that run in the background. enable makes them start after a reboot.', 'systemctl পেছনে চলা program চালায়, থামায় ও অবস্থা দেখায়। enable দিলে reboot-এর পরও নিজে চালু হয়।'] },
                    { name: ['Logs first', 'আগে log'], text: ['journalctl -u NAME usually tells you the exact reason. Read before you restart.', 'journalctl -u NAME সাধারণত হুবহু কারণ বলে দেয়। Restart-এর আগে পড়ুন।'] },
                    { name: ['Disk, memory, load', 'Disk, memory, load'], text: ['df, free and uptime. A full disk stops databases and web servers in strange ways.', 'df, free ও uptime। Disk ভরে গেলে database ও web server অদ্ভুতভাবে থেমে যায়।'] },
                    { name: ['Updates and packages', 'Update ও package'], text: ['Install from the system’s package manager, update on a schedule, and test on a copy first.', 'System-এর package manager থেকে install করুন, নিয়ম করে update দিন, আগে একটি কপিতে পরীক্ষা করুন।'] }],
                labs: ['web-down'],
                practice: [{ key: 'upskill', do: ['Follow the daily lessons on your own server.', 'নিজের server-এ প্রতিদিনের lesson করুন।'] }, { key: 'sad', do: ['Repair a real server against the clock.', 'সময় ধরে আসল একটি server ঠিক করুন।'] }, { key: 'nginx', do: ['Install a web server and serve your own page.', 'Web server install করে নিজের পেজ দেখান।'] }, { key: 'lfcs', do: ['Compare its skill list with what you can do alone.', 'এর দক্ষতার তালিকার সঙ্গে নিজের দক্ষতা মিলিয়ে দেখুন।'] }] },
            { id: 'operate', level: 3, title: ['Users, monitoring, backup and automation', 'User, monitoring, backup ও automation'],
                why: ['Good administrators hear about a fault from their own alarm, before anyone calls.', 'ভালো administrator সমস্যার কথা কারও ফোনের আগেই নিজের alarm থেকে জানেন।'],
                plan: [
                { days: 3, text: ['Active Directory basics or an open directory: users, groups, policies. Remove a leaver in five minutes.', 'Active Directory-র ভিত্তি বা open directory: user, group, policy। কেউ চলে গেলে পাঁচ মিনিটে সরান।'] },
                { days: 2, text: ['Do the lab. Monitor three services. Delete every alarm that nobody would act on.', 'ল্যাবটি করুন। তিনটি service নজরে রাখুন। কেউ কিছু করবে না এমন alarm মুছুন।'] },
                { days: 3, text: ['Backups with the 3-2-1 idea and a real restore. Automate two servers with Ansible and run it twice.', '3-2-1 ধারণায় backup ও সত্যিকার restore। Ansible দিয়ে দুটি server automate করে দুবার চালান।'] },
                { days: 5, text: ['Finish the final project: the school network, the server, the alarm, the backup, and the guide a stranger can use.', 'চূড়ান্ত project শেষ করুন: স্কুলের network, server, alarm, backup আর অচেনা কারও ব্যবহারের মতো guide।'] }],
            build: ['The full school project with a restore video and a guide tested by someone else.', 'স্কুলের পুরো project, restore-এর video আর অন্যের পরীক্ষা করা guide-সহ।'],
            done: [
                ['Restore a file and prove it is right', 'File ফিরিয়ে এনে ঠিক আছে প্রমাণ করতে পারেন'],
                ['Set up a second server with no hand work', 'হাতে কাজ ছাড়াই দ্বিতীয় server বসাতে পারেন'],
                ['Hand over a network with clear documents', 'স্পষ্ট document-সহ network হস্তান্তর করতে পারেন']],
            concepts: [
                    { name: ['Active Directory', 'Active Directory'], text: ['The Windows system that keeps users, groups and rules for a whole organisation in one place.', 'পুরো প্রতিষ্ঠানের user, group ও নিয়ম এক জায়গায় রাখার Windows ব্যবস্থা।'] },
                    { name: ['Useful alarms', 'কাজের alarm'], text: ['Alarm on what users feel, and wait for a few failures in a row so that one lost packet wakes nobody.', 'ব্যবহারকারী যা টের পান তার ওপর alarm দিন, আর পরপর কয়েকবার ব্যর্থ হলে তবেই বাজান, যাতে একটি হারানো packet-এর জন্য কেউ না জাগেন।'] },
                    { name: ['3-2-1 backup', '3-2-1 backup'], text: ['Three copies, on two kinds of storage, one of them somewhere else. Test the restore, not only the backup.', 'তিনটি কপি, দুই ধরনের storage-এ, একটি অন্য জায়গায়। শুধু backup নয়, ফিরিয়ে আনাও পরীক্ষা করুন।'] },
                    { name: ['Automation', 'Automation'], text: ['If you do a task three times, script it. Ansible repeats the same settings on a hundred machines.', 'একই কাজ তিনবার করতে হলে script লিখুন। Ansible একই setting একশ machine-এ বসায়।'] }],
                labs: ['ping-watch'],
                practice: [{ key: 'msad', do: ['Learn domains, users and group policy.', 'Domain, user ও group policy শিখুন।'] }, { key: 'ansible', do: ['Write a playbook that pings your own machine.', 'নিজের machine-কে ping করে এমন playbook লিখুন।'] }, { key: 'messer', do: ['Watch the network operations videos.', 'Network operations-এর ভিডিওগুলো দেখুন।'] }] }
        ],
        project: ['Design the network of a small school in Packet Tracer: three VLANs (lab, office, guests), one router, DHCP, and guests who can reach only the internet. Then run a Linux virtual machine with a web page, a firewall, a daily backup and one alarm. Publish the address plan, a diagram, and a one-page guide that a stranger could use to repair it.', 'Packet Tracer-এ ছোট একটি স্কুলের network ডিজাইন করুন: তিনটি VLAN (lab, office, guest), একটি router, DHCP, আর guest-রা শুধু internet পাবেন। এরপর একটি Linux virtual machine-এ web পেজ, firewall, প্রতিদিনের backup ও একটি alarm চালান। Address-এর পরিকল্পনা, চিত্র আর এক পৃষ্ঠার নির্দেশিকা প্রকাশ করুন, যা দেখে অপরিচিত কেউও ঠিক করতে পারবেন।'],
        questions: [
            { q: ['A user says “the internet is down”. What do you check, and in what order?', 'একজন বললেন “internet নেই”। কী কী দেখবেন, কোন ক্রমে?'], a: ['First whether it is one person or everyone. Then from the bottom: link, own IP address, gateway, an outside IP, a name lookup, then the site itself. I stop at the first step that fails.', 'আগে দেখব একজনের সমস্যা না সবার। তারপর নিচ থেকে: সংযোগ, নিজের IP address, gateway, বাইরের একটি IP, নাম থেকে address, শেষে সাইট। যে ধাপ প্রথম ব্যর্থ হয় সেখানেই থামব।'] },
            { q: ['How many usable addresses does a /27 have, and why?', '/27-এ কতটি address ব্যবহার করা যায়, কেন?'], a: ['Five bits remain, so 32 addresses. One is the network and one is the broadcast, which leaves 30.', 'পাঁচ bit বাকি থাকে, তাই ৩২টি address। একটি network, একটি broadcast, তাই থাকে ৩০টি।'] },
            { q: ['Two computers on the same switch cannot reach each other. Give three possible causes.', 'একই switch-এর দুটি কম্পিউটার একে অন্যকে পাচ্ছে না। তিনটি সম্ভাব্য কারণ বলুন।'], a: ['They are in different VLANs, one has a wrong address or mask, or a firewall on one of them blocks the traffic. I would look at the VLAN of both ports first.', 'দুটি আলাদা VLAN-এ আছে, একটির address বা mask ভুল, অথবা একটির firewall আটকাচ্ছে। আমি আগে দুই port-এর VLAN দেখব।'] },
            { q: ['A web server returns 502. Where is the problem likely to be?', 'Web server 502 দিচ্ছে। সমস্যা সম্ভবত কোথায়?'], a: ['Network, DNS and the front web server work, because I received an answer. The app behind it is stopped, too slow or on another port, so I check that service and its log.', 'উত্তর যেহেতু এসেছে, network, DNS ও সামনের web server ঠিক আছে। পেছনের অ্যাপ বন্ধ, খুব ধীর, বা অন্য port-এ। তাই সেই service ও তার log দেখব।'] },
            { q: ['What do you do before changing a router that is in use?', 'চালু router-এ বদল আনার আগে কী করবেন?'], a: ['Save the current configuration, write the exact commands and the way back, choose a quiet hour, tell the people affected, and test right after the change.', 'বর্তমান configuration সংরক্ষণ করব, হুবহু command ও ফেরার উপায় লিখব, কম ব্যস্ত সময় বাছব, যাঁদের ওপর প্রভাব পড়বে জানাব, আর বদলের পরপরই পরীক্ষা করব।'] }
        ],
        labs: [
        { id: 'subnet-plan', type: 'studio', minutes: 10, title: ['Divide one network into three', 'একটি network তিন ভাগ করা'],
                goal: ['A made-up college has the block 10.10.5.0/24, which is 256 addresses. Give the lab room for 100 devices, the office 50 and guests 20, and keep something free for next year. Each small square is one address.', 'কাল্পনিক একটি কলেজের আছে 10.10.5.0/24, অর্থাৎ ২৫৬টি address। Lab-এ ১০০টি, office-এ ৫০টি ও guest-এর জন্য ২০টি যন্ত্রের জায়গা দিন, আগামী বছরের জন্যও কিছু খালি রাখুন। প্রতিটি ছোট ঘর একটি address।'],
                learn: ['/25 = 128 addresses, /26 = 64, /27 = 32, /28 = 16. Two are never for devices. A block may start only at a multiple of its own size.', '/25 = ১২৮টি address, /26 = ৬৪, /27 = ৩২, /28 = ১৬। দুটি কখনো যন্ত্রের জন্য নয়। একটি block শুধু নিজের আকারের গুণিতকে শুরু হতে পারে।'],
                controls: NETS.flatMap((n, i) => [
                    { id: n.id, label: [`${n.name[0]}: size`, `${n.name[1]}: আকার`], type: 'select', value: '26', options: SIZES },
                    { id: n.id + 'at', label: [`${n.name[0]}: starts at .`, `${n.name[1]}: শুরু .`], type: 'range', min: 0, max: 240, step: 8, value: i * 24 }]),
                view: (v, p) => {
                    const r = plan(v); let s = '';
                    for (let i = 0; i < 256; i++) { const x = i % 32, y = Math.floor(i / 32), n = r.used[i]; s += `<rect x="${34 + x * 12}" y="${4 + y * 21}" width="10.5" height="17" rx="2" fill="${n ? n.colour : 'var(--line)'}"/>`; }
                    for (let y = 0; y < 8; y++) s += `<text x="29" y="${17 + y * 21}" text-anchor="end" font-size="12" fill="var(--ink-soft)">.${y * 32}</text>`;
                    const cards = r.list.map(n => {
                        const problem = !n.inside ? ['runs past the end of the block', 'block-এর শেষ পেরিয়ে গেছে'] : !n.aligned ? [`a /${n.bits} cannot start at .${n.start}`, `/${n.bits} কখনো .${n.start}-এ শুরু হয় না`] : n.hosts < n.need ? [`${n.need - n.hosts} devices get no address`, `${n.need - n.hosts}টি যন্ত্র address পাবে না`] : null;
                        return `<li style="border-left:6px solid ${n.colour};padding:.2rem .6rem;margin:.5rem 0"><b>${p(n.name)}: 10.10.5.${n.start}/${n.bits}</b><br>${problem ? `<span style="color:var(--lab-bad);font-weight:700">✗ ${p(problem)}</span>` : `✓ ${p(['devices', 'যন্ত্র'])} .${n.start + 1} – .${n.end - 1} (${n.hosts}, ${p(['needs', 'লাগবে'])} ${n.need}), broadcast .${n.end}`}</li>`;
                    }).join('');
                    return `<svg viewBox="0 0 420 174" width="100%" role="img" aria-label="${p(['256 addresses as squares', '২৫৬টি address, ঘর আকারে'])}">${s}</svg><ul style="list-style:none;margin:0;padding:0">${cards}</ul><p style="margin:.4rem 0">${r.clash ? `<b style="color:var(--lab-bad)">✗ ${p(['Two networks share the same addresses', 'দুটি network একই address নিয়েছে'])}</b>` : `✓ ${p(['No overlap', 'কেউ কারও ওপর পড়েনি'])}`} · ${p(['Free blocks of 32', '৩২-এর খালি block'])}: ${r.free}</p>`;
                },
                tasks: [
                    { text: ['Give every network enough room for its devices', 'প্রতিটি network-কে তার যন্ত্রের জন্য যথেষ্ট জায়গা দিন'], hint: ['The lab needs 100. A /26 has only 62 usable addresses.', 'Lab-এ লাগবে ১০০। /26-এ ব্যবহার করা যায় মাত্র ৬২টি।'], check: v => plan(v).list.every(n => n.hosts >= n.need) },
                    { text: ['Place them so that none overlap and each starts at an allowed address', 'এমনভাবে বসান যেন কেউ কারও ওপর না পড়ে, আর প্রতিটি ঠিক address-এ শুরু হয়'], hint: ['Place the largest first, at 0. The next can start where it ends.', 'সবচেয়ে বড়টি আগে 0-তে বসান। পরেরটি তার শেষের পর শুরু হতে পারে।'], check: v => { const r = plan(v); return r.valid && !r.clash; } },
                    { text: ['Meet all the needs and still keep a free block of 32', 'সব চাহিদা মিটিয়েও ৩২-এর একটি block খালি রাখুন'], hint: ['Guests need 20. Which is the smallest size that holds 20?', 'Guest-এর লাগবে ২০। কোন সবচেয়ে ছোট আকারে ২০টি ধরে?'], check: v => { const r = plan(v); return r.valid && !r.clash && r.free >= 1 && r.list.every(n => n.hosts >= n.need); } }],
                solution: { lab: '25', labat: 0, office: '26', officeat: 128, guest: '27', guestat: 192 },
                after: ['Giving each group only the size it needs is called VLSM. Placing the largest first avoids gaps. In real work, add growth: 100 devices today may be 130 next year, and a /25 holds only 126.', 'প্রতিটি দলকে শুধু দরকারি আকার দেওয়ার নাম VLSM। সবচেয়ে বড়টি আগে বসালে মাঝে ফাঁক থাকে না। আসল কাজে বৃদ্ধির কথাও ভাবুন: আজকের ১০০ যন্ত্র আগামী বছর ১৩০ হতে পারে, অথচ /25-এ ধরে ১২৬টি।'] },
        { id: 'vlan-fix', type: 'terminal', minutes: 12, title: ['Repair a small office network', 'ছোট অফিসের network ঠিক করা'],
                goal: ['A made-up office reports two problems: Karim cannot reach Rima’s computer, and nobody has internet. You sit at the console of a practice device that is both switch and router. Tests with ping are sent from PC-Rima.', 'কাল্পনিক একটি অফিসের দুটি সমস্যা: Karim Rima-র কম্পিউটার পাচ্ছেন না, আর কারও internet নেই। আপনি এমন একটি অনুশীলনের যন্ত্রের console-এ আছেন যা switch ও router দুটিই। ping পরীক্ষা যায় PC-Rima থেকে।'],
                learn: ['Look first with show, then change. configure terminal opens the settings, interface chooses a port, and the next command changes that port.', 'আগে show দিয়ে দেখুন, তারপর বদলান। configure terminal setting খোলে, interface একটি port বাছে, পরের command সেই port বদলায়।'],
                files: { 'plan.txt': 'OFFICE PLAN (practice)\nVLAN 10 Office:   PC-Rima (Fa0/1), PC-Karim (Fa0/2)\nVLAN 20 Accounts: Accounts-Server (Fa0/3)\nFa0/4 is not used and must be off\nInternet provider router: 203.0.113.1\nTest address on the internet: 192.0.2.10\n' },
                state: { conf: false, port: null, vlan: { 'fa0/1': 10, 'fa0/2': 1, 'fa0/3': 20, 'fa0/4': 1 }, down: {}, route: false, saved: false },
                commands: {
                    show: switchLab.show, enable: () => '', end: (a, ctx) => { ctx.state.conf = false; ctx.state.port = null; return ''; }, exit: (a, ctx) => { if (ctx.state.port) ctx.state.port = null; else ctx.state.conf = false; return ''; },
                    configure: (a, ctx) => { ctx.state.conf = true; return 'Settings are open. Close them with: end'; }, conf: (a, ctx) => { ctx.state.conf = true; return 'Settings are open. Close them with: end'; },
                    interface: (a, ctx) => { if (!ctx.state.conf) return switchLab.needConf(ctx); const p = a.join('').toLowerCase().replace('fastethernet', 'fa'); if (!PORTS[p]) return '% No such port. This device has Fa0/1 to Fa0/4.'; ctx.state.port = p; return `Now changing ${p[0].toUpperCase() + p.slice(1)} (${PORTS[p]})`; },
                    switchport: (a, ctx) => { const m = a.join(' ').match(/^access vlan (\d+)$/), s = ctx.state; if (!s.port) return '% Choose a port first, for example: interface fa0/2'; if (a.join(' ') === 'mode access') return ''; if (!m) return 'Use: switchport access vlan NUMBER'; if (!['1', '10', '20'].includes(m[1])) return `% VLAN ${m[1]} does not exist here.`; s.vlan[s.port] = Number(m[1]); s.saved = false; return `Port is now in VLAN ${m[1]}`; },
                    shutdown: (a, ctx) => { const s = ctx.state; if (!s.port) return '% Choose a port first.'; s.down[s.port] = true; s.saved = false; return 'Port is now off'; }, no: (a, ctx) => { const s = ctx.state; if (a[0] === 'shutdown' && s.port) { delete s.down[s.port]; s.saved = false; return 'Port is now on'; } return 'Use: no shutdown'; },
                    ip: (a, ctx) => { if (!ctx.state.conf) return switchLab.needConf(ctx); const t = a.join(' '); if (!/^route /.test(t)) return 'Use: ip route NETWORK MASK NEXT-ROUTER'; if (t !== 'route 0.0.0.0 0.0.0.0 203.0.113.1') return '% That route does not lead to the provider. Default route: network 0.0.0.0, mask 0.0.0.0, then the provider router.'; ctx.state.route = true; ctx.state.saved = false; return 'Default route added'; },
                    write: (a, ctx) => { ctx.state.saved = true; return 'Building configuration... [OK]'; }, copy: (a, ctx) => { if (!/^run/.test(a[0] || '') || !/^start/.test(a[1] || '')) return 'Use: copy running-config startup-config'; ctx.state.saved = true; return '[OK]'; },
                    ping: (a, ctx) => { const s = ctx.state, t = (a[0] || '').toLowerCase(), good = `Reply from ${a[0]}: 4 of 4 answered`, bad = `No reply from ${a[0]}: 0 of 4 answered`; if (t === 'pc-karim' || t === 'karim') return s.vlan['fa0/2'] === s.vlan['fa0/1'] && !s.down['fa0/2'] && !s.down['fa0/1'] ? good : bad; if (t === 'accounts-server') return s.vlan['fa0/3'] === 20 && !s.down['fa0/3'] ? good + ' (through the router)' : bad; if (t === '192.0.2.10') return s.route && s.vlan['fa0/1'] === 10 && !s.down['fa0/1'] ? good : bad + ' (router: no route to that network)'; return 'Use: ping PC-Karim, ping Accounts-Server or ping 192.0.2.10'; }
                },
                tasks: [
                    { text: ['Read plan.txt, then list the VLANs and their ports', 'plan.txt পড়ুন, তারপর VLAN ও port-এর তালিকা দেখুন'], hint: ['cat plan.txt, then show vlan brief. Compare the two.', 'cat plan.txt, তারপর show vlan brief। দুটি মিলিয়ে দেখুন।'], check: c => /^show vlan/i.test(c.cmd) && c.out.includes('Accounts') },
                    { text: ['Put Karim’s port in the right VLAN and prove it with ping PC-Karim', 'Karim-এর port ঠিক VLAN-এ দিন, ping PC-Karim দিয়ে প্রমাণ করুন'], hint: ['configure terminal, interface fa0/2, switchport access vlan 10', 'configure terminal, interface fa0/2, switchport access vlan 10'], check: c => /^ping (pc-)?karim/i.test(c.cmd) && c.out.startsWith('Reply') },
                    { text: ['Find out why the internet is unreachable: ping it, then read the routes', 'Internet কেন পাওয়া যাচ্ছে না বের করুন: ping করুন, তারপর route পড়ুন'], hint: ['ping 192.0.2.10 and show ip route. What is “not set”?', 'ping 192.0.2.10 ও show ip route। কোনটি “not set”?'], check: c => /^show ip r/i.test(c.cmd) && c.history.some(h => /ping 192\.0\.2\.10/.test(h)) },
                    { text: ['Add the default route and reach 192.0.2.10', 'Default route যোগ করে 192.0.2.10-এ পৌঁছান'], hint: ['ip route 0.0.0.0 0.0.0.0 and then the address of the provider router', 'ip route 0.0.0.0 0.0.0.0, তারপর provider router-এর address'], check: c => /^ping 192\.0\.2\.10/.test(c.cmd) && c.out.startsWith('Reply') },
                    { text: ['Switch off the unused port', 'অব্যবহৃত port-টি বন্ধ করুন'], hint: ['interface fa0/4, then shutdown', 'interface fa0/4, তারপর shutdown'], check: c => c.state.down['fa0/4'] === true && !c.state.down['fa0/1'] && !c.state.down['fa0/2'] && !c.state.down['fa0/3'] },
                    { text: ['Save everything, or a power cut will undo your work', 'সব সংরক্ষণ করুন, নইলে বিদ্যুৎ গেলে কাজ মুছে যাবে'], hint: ['write memory', 'write memory'], check: c => c.state.saved && c.state.route && c.state.vlan['fa0/2'] === 10 && c.state.down['fa0/4'] === true }],
                solution: ['cat plan.txt', 'show vlan brief', 'configure terminal', 'interface fa0/2', 'switchport access vlan 10', 'ping PC-Karim', 'ping 192.0.2.10', 'show ip route', 'ip route 0.0.0.0 0.0.0.0 203.0.113.1', 'ping 192.0.2.10', 'interface fa0/4', 'shutdown', 'write memory'],
                after: ['Two small faults, two different layers: a wrong VLAN is a switch problem, a missing default route is a router problem. The unused port matters too, because a visitor could plug in there.', 'দুটি ছোট ভুল, দুটি আলাদা স্তরে: ভুল VLAN হলো switch-এর সমস্যা, default route না থাকা router-এর সমস্যা। অব্যবহৃত port-ও জরুরি, কারণ সেখানে যে কেউ cable লাগাতে পারে।'] },
        { id: 'site-offline', type: 'terminal', minutes: 12, title: ['“The website does not open”', '“Website খুলছে না”'],
                goal: ['Mitu in the accounts room cannot open http://shop.padma.example, a made-up shop. Her colleagues can. You sit at her Linux computer. Climb from the bottom to the top and find the fault.', 'Accounts রুমের Mitu কাল্পনিক দোকান http://shop.padma.example খুলতে পারছেন না। সহকর্মীরা পারছেন। আপনি তাঁর Linux কম্পিউটারে বসেছেন। নিচ থেকে ওপরে উঠে সমস্যা খুঁজুন।'],
                learn: ['ping tests the road, dig tests the name, curl tests the site. If an IP works but a name does not, the road is fine and DNS is the suspect.', 'ping পথ পরীক্ষা করে, dig নাম, curl সাইট। IP কাজ করে অথচ নাম করে না, এমন হলে পথ ঠিক আছে, সন্দেহ DNS-এর ওপর।'],
                user: 'mitu', home: '/home/mitu',
                files: { '/etc/resolv.conf': 'nameserver 192.168.1.250\n', 'note.txt': 'From the network team (practice):\nMy PC      192.168.1.34\nGateway    192.168.1.1\nDNS server 192.168.1.53  (the old one, .250, was removed last night)\nShop       192.0.2.10\n' },
                commands: {
                    ip: a => /^r/.test(a[0] || '') ? 'default via 192.168.1.1 dev eth0\n192.168.1.0/24 dev eth0' : 'eth0: UP\n    inet 192.168.1.34/24', sed,
                    ping: (a, ctx) => { const t = a.filter(x => !x.startsWith('-') && !/^\d+$/.test(x))[0]; if (!t) return 'ping: give an address'; const dns = /nameserver 192\.168\.1\.53/.test(ctx.read('/etc/resolv.conf') || ''); const ip = DNS[t] ? (dns ? DNS[t] : null) : t; if (!/^[\d.]+$/.test(ip || '')) return `ping: ${t}: Temporary failure in name resolution`; return ['192.168.1.1', '192.168.1.53', '192.0.2.10', '192.168.1.34'].includes(ip) ? `64 bytes from ${ip}: time=2 ms\n3 packets sent, 3 received, 0% loss` : `3 packets sent, 0 received, 100% loss`; },
                    dig: (a, ctx) => { const at = a.find(x => x.startsWith('@')), name = a.find(x => /[a-z]/i.test(x) && !/^[@+-]/.test(x) && !/^(A|AAAA|MX)$/.test(x)), server = at ? at.slice(1) : (ctx.read('/etc/resolv.conf') || '').match(/nameserver ([\d.]+)/)?.[1]; if (!name) return 'dig: give a name, for example: dig @192.168.1.53 shop.padma.example'; if (server !== '192.168.1.53') return `;; communications error to ${server || 'nobody'}: timed out\n;; no servers could be reached`; return DNS[name] ? `;; ANSWER SECTION:\n${name}.  300  IN  A  ${DNS[name]}\n;; SERVER: ${server}` : `;; status: NXDOMAIN\n;; SERVER: ${server}`; },
                    curl: (a, ctx) => { const url = a.find(x => !x.startsWith('-')); if (!url) return 'curl: give an address'; const m = url.match(/^(?:https?:\/\/)?([^/]+)(\/.*)?$/), dns = /nameserver 192\.168\.1\.53/.test(ctx.read('/etc/resolv.conf') || ''); if (m[1] !== '192.0.2.10' && !(DNS[m[1]] && dns)) return `curl: (6) Could not resolve host: ${m[1]}`; const path = m[2] || '/'; const status = path === '/' ? '200 OK' : path.startsWith('/orders') ? '502 Bad Gateway' : '404 Not Found'; return `HTTP/1.1 ${status}\nServer: nginx\n${path === '/' ? '\n<h1>Padma Shop</h1> <a href="/orders">My orders</a>' : path.startsWith('/orders') ? '\nThe web server is running, but the orders app behind it did not answer.' : ''}`; }
                },
                tasks: [
                    { text: ['Check the nearest step: does the gateway answer?', 'সবচেয়ে কাছের ধাপ দেখুন: gateway সাড়া দেয় কি?'], hint: ['cat note.txt gives its address. Then ping it.', 'cat note.txt-এ address আছে। তারপর ping করুন।'], check: c => /^ping/.test(c.cmd) && /from 192\.168\.1\.1:/.test(c.out) },
                    { text: ['Can this PC reach the shop by its IP address?', 'এই PC কি IP address দিয়ে দোকানে পৌঁছাতে পারে?'], hint: ['ping 192.0.2.10', 'ping 192.0.2.10'], check: c => /^(ping|curl)/.test(c.cmd) && /192\.0\.2\.10/.test(c.cmd) && /0% loss|200 OK/.test(c.out) },
                    { text: ['Ask the correct DNS server directly for shop.padma.example', 'সঠিক DNS server-কে সরাসরি shop.padma.example-এর কথা জিজ্ঞাসা করুন'], hint: ['dig @SERVER NAME. The right server is in note.txt.', 'dig @SERVER NAME। সঠিক server-এর address note.txt-এ আছে।'], check: c => /^dig .*@192\.168\.1\.53/.test(c.cmd) && /192\.0\.2\.10/.test(c.out) },
                    { text: ['Correct the DNS setting of this PC and open the shop by name', 'এই PC-র DNS setting ঠিক করে নাম দিয়ে দোকান খুলুন'], hint: ['The setting is in /etc/resolv.conf. Write the new line with echo "nameserver ..." > /etc/resolv.conf, then use curl.', 'Setting আছে /etc/resolv.conf-এ। echo "nameserver ..." > /etc/resolv.conf দিয়ে নতুন লাইন লিখুন, তারপর curl।'], check: c => /^curl .*shop\.padma\.example/.test(c.cmd) && /200 OK/.test(c.out) },
                    { text: ['Now /orders shows an error. Whose problem is it? Submit pc, dns or server', 'এবার /orders-এ error আসছে। সমস্যা কার? submit করুন pc, dns বা server'], hint: ['curl http://shop.padma.example/orders. Did you receive an answer from the web server?', 'curl http://shop.padma.example/orders। Web server থেকে উত্তর পেয়েছেন কি?'], check: c => c.answer?.toLowerCase() === 'server' && c.history.some(h => /\/orders/.test(h)) }],
                solution: ['cat note.txt', 'ping 192.168.1.1', 'ping 192.0.2.10', 'dig @192.168.1.53 shop.padma.example', 'echo "nameserver 192.168.1.53" > /etc/resolv.conf', 'curl http://shop.padma.example', 'curl http://shop.padma.example/orders', 'submit server'],
                after: ['One PC had an old DNS server typed in by hand, which is why only Mitu was affected. DHCP would have given her the new one. The 502 belongs to the shop’s team: send them the time and the exact address. On many modern Linux systems resolv.conf is written by a service, so there you change that service.', 'একটি PC-তে পুরোনো DNS server হাতে লেখা ছিল, তাই শুধু Mitu-র সমস্যা হচ্ছিল। DHCP থাকলে নতুনটি নিজেই পেতেন। 502 দোকানের দলের কাজ: তাঁদের সময় ও হুবহু ঠিকানা পাঠান। অনেক আধুনিক Linux-এ resolv.conf অন্য একটি service লেখে, সেখানে ওই service-এর setting বদলাতে হয়।'] },
        { id: 'firewall-rules', type: 'studio', minutes: 8, title: ['Rules in the right order', 'ঠিক ক্রমে rule'],
                goal: ['A made-up shop has one server with a website (443), SSH (22), a database (3306) and a forgotten test page (8081). Choose four rules so that the right people get in and nobody else does.', 'কাল্পনিক একটি দোকানের এক server-এ আছে website (443), SSH (22), database (3306) ও ভুলে যাওয়া test পেজ (8081)। চারটি rule এমনভাবে বাছুন যেন শুধু সঠিক মানুষ ঢুকতে পারেন।'],
                learn: ['The firewall reads from rule 1 down and stops at the first rule that fits. In this practice firewall, traffic that no rule mentions is let in.', 'Firewall ১ নম্বর rule থেকে নিচে পড়ে, প্রথম মিলেই থামে। এই অনুশীলনের firewall-এ কোনো rule-এ না পড়লে traffic ঢুকে যায়।'],
                controls: [1, 2, 3, 4].map(n => ({ id: 'r' + n, label: [`Rule ${n}`, `Rule ${'১২৩৪'[n - 1]}`], type: 'select', value: n === 1 ? 'allowall' : 'none', options: Object.entries(RULES).map(([id, r]) => ({ id, text: r.text })) })),
                view: (v, p) => {
                    const rows = pass(v).map(k => { const right = k.ok === k.good; return `<tr><td style="padding:.4rem .5rem .4rem 0">${p(k.name)}<br><small style="color:var(--ink-soft)">${k.from} → ${k.port}</small></td><td style="padding:.4rem .5rem;white-space:nowrap"><b>${k.ok ? '→ ' + p(['gets in', 'ঢুকছে']) : '✕ ' + p(['blocked', 'আটকেছে'])}</b><br><small style="color:var(--ink-soft)">${k.rule ? p([`by rule ${k.rule}`, `${'১২৩৪'[k.rule - 1]} নম্বর rule`]) : p(['no rule fits', 'কোনো rule নেই'])}</small></td><td style="padding:.4rem 0;font-weight:800;color:${right ? 'var(--lab-good)' : 'var(--lab-bad)'}">${right ? '✓' : '✗'}</td></tr>`; });
                    return `<table style="width:100%;border-collapse:collapse;font-size:.95rem"><thead><tr style="text-align:left"><th style="padding:0">${p(['Who knocks', 'কে আসছে'])}</th><th style="padding:0 .5rem">${p(['Result', 'ফল'])}</th><th></th></tr></thead><tbody>${rows.map(r => r.replace('<tr>', '<tr style="border-top:1px solid var(--line)">')).join('')}</tbody></table>`;
                },
                tasks: [
                    { text: ['Replace the wide-open rule 1. Customers must still reach the shop, and your administrator (office, 10.0.5.x) must still reach SSH', 'সব খুলে দেওয়া ১ নম্বর rule বদলান। ক্রেতা যেন দোকান আর administrator (অফিস, 10.0.5.x) যেন SSH পান'], hint: ['Both already work at the start. Keep them working while you tighten the rest.', 'শুরুতে দুটিই চলে। বাকিটা আঁটার সময় এগুলো যেন চলতেই থাকে।'], check: v => pass(v).slice(0, 2).every(k => k.ok) && v.r1 !== 'allowall' },
                    { text: ['Strangers cannot reach SSH, the database or the test page', 'অচেনা কেউ SSH, database বা test পেজ পায় না'], hint: ['Allow only what is needed, then use the last rule for everything else.', 'শুধু দরকারি জিনিস খুলুন, তারপর শেষ rule দিয়ে বাকি সব বন্ধ করুন।'], check: v => pass(v).slice(2, 5).every(k => !k.ok) },
                    { text: ['The known attacker cannot open even the shop', 'চেনা আক্রমণকারী দোকানও খুলতে পারে না'], hint: ['His visit also fits the rule for port 443. Which rule must be read earlier?', 'তার request port 443-এর rule-এও মেলে। কোন rule-টি আগে পড়াতে হবে?'], check: v => !pass(v)[5].ok }],
                solution: { r1: 'badguy', r2: 'web', r3: 'sshoffice', r4: 'denyall' },
                after: ['Exact rules on top, “deny everything” at the bottom. Before you apply rules over SSH, be sure your own address is allowed, or you will lock yourself out of the server.', 'নির্দিষ্ট rule ওপরে, “সব বন্ধ” সবার নিচে। SSH দিয়ে rule বসানোর আগে নিশ্চিত হোন নিজের address খোলা আছে, নইলে নিজেই server-এর বাইরে আটকে যাবেন।'] },
        { id: 'web-down', type: 'terminal', minutes: 15, title: ['The web server will not start', 'Web server চালু হচ্ছে না'],
                goal: ['Monday, 9 in the morning. The site of a made-up library, books.example, is down after someone “made a small change” on Friday. Bring it back, and make sure it survives a reboot.', 'সোমবার সকাল ৯টা। শুক্রবার কেউ “ছোট একটি বদল” করার পর কাল্পনিক library-র সাইট books.example বন্ধ। সাইটটি চালু করুন, reboot-এর পরেও যেন চলে তা নিশ্চিত করুন।'],
                learn: ['Status, log, configuration test, repair, start. Read the message before you try anything.', 'অবস্থা, log, configuration পরীক্ষা, ঠিক করা, চালু করা। কিছু করার আগে বার্তাটি পড়ুন।'],
                user: 'admin', home: '/home/admin', state: { running: false, enabled: false },
                files: { '/etc/nginx/sites/books.conf': 'server {\n    listen 8O;\n    server_name books.example;\n    root /srv/books;\n}\n', '/srv/books/index.html': '<h1>Books</h1>\n', '/var/log/books/access.log': '09:00 GET / 200\n', '/var/log/books/debug-friday.log': { text: 'debug line repeated many million times (practice file, counts as 18 GB)\n', mode: '644' } },
                commands: (() => {
                    const bad = ctx => { const t = ctx.read('/etc/nginx/sites/books.conf') || '', m = t.match(/listen\s+([^;\s]+);/); return !m ? 'nginx: [emerg] no "listen" found in /etc/nginx/sites/books.conf' : /^\d+$/.test(m[1]) ? (m[1] === '80' ? '' : null) : `nginx: [emerg] invalid port in listen "${m[1]}" in /etc/nginx/sites/books.conf:2`; };
                    const full = ctx => ctx.exists('/var/log/books/debug-friday.log') && (ctx.read('/var/log/books/debug-friday.log') || '').length > 0;
                    const reason = ctx => bad(ctx) || (full(ctx) ? 'nginx: [emerg] open() "/var/log/books/access.log" failed (28: No space left on device)' : '');
                    const is = a => /^nginx(\.service)?$/.test(a || '');
                    return {
                        sed, nginx: (a, ctx) => a[0] === '-t' ? bad(ctx) || 'nginx: the configuration file syntax is ok\nnginx: configuration file test is successful' : 'Use: nginx -t to test the configuration',
                        journalctl: (a, ctx) => a.includes('nginx') ? (ctx.state.running ? 'nginx: started' : reason(ctx) + '\nsystemd: nginx.service: Failed with result \'exit-code\'.') : 'Use: journalctl -u nginx',
                        df: (a, ctx) => `Filesystem  Size  Used  Avail  Use%  Mounted on\n/dev/vda1   ${full(ctx) ? '20G   20G   0      100%' : '20G   2G    18G    10% '}  /`,
                        du: (a, ctx) => { const f = full(ctx); return `4K    /var/log/books/access.log${ctx.exists('/var/log/books/debug-friday.log') ? `\n${f ? '18G ' : '0   '}  /var/log/books/debug-friday.log` : ''}`; },
                        systemctl: (a, ctx) => {
                            const [act, name] = a.filter(x => !x.startsWith('-')); if (!is(name)) return 'Use: systemctl status nginx (or start, restart, enable)';
                            if (act === 'status') return `nginx.service - web server\n   Loaded: ${ctx.state.enabled ? 'enabled' : 'disabled'} at boot\n   Active: ${ctx.state.running ? 'active (running)' : 'failed. See: journalctl -u nginx'}`;
                            if (act === 'enable') { ctx.state.enabled = true; if (a.includes('--now') && !reason(ctx)) ctx.state.running = true; return 'nginx will now start at every boot.'; }
                            if (act === 'start' || act === 'restart') { if (reason(ctx)) { ctx.state.running = false; return 'Job for nginx.service failed. See: journalctl -u nginx'; } ctx.state.running = true; return ''; }
                            if (act === 'stop') { ctx.state.running = false; return ''; } return 'Use: status, start, restart, stop or enable';
                        },
                        curl: (a, ctx) => { const u = a.find(x => !x.startsWith('-')) || ''; if (!/^(http:\/\/)?books\.example\/?$/.test(u)) return 'curl: use http://books.example'; if (!ctx.state.running) return 'curl: (7) Failed to connect to books.example port 80: Connection refused'; const port = bad(ctx) === ''; return port ? 'HTTP/1.1 200 OK\nServer: nginx\n\n' + (ctx.read('/srv/books/index.html') || '') : 'curl: (7) Failed to connect to books.example port 80: Connection refused'; }
                    };
                })(),
                tasks: [
                    { text: ['Look at the state of the service nginx', 'nginx service-এর অবস্থা দেখুন'], hint: ['systemctl status nginx', 'systemctl status nginx'], check: c => /systemctl/.test(c.cmd) && c.out.includes('failed. See') },
                    { text: ['Find the exact reason in its log', 'Log-এ হুবহু কারণটি খুঁজুন'], hint: ['journalctl -u nginx', 'journalctl -u nginx'], check: c => /journalctl/.test(c.cmd) && /invalid port/.test(c.out) },
                    { text: ['Repair the port and pass the configuration test', 'Port ঠিক করে configuration পরীক্ষায় পাস করুন'], hint: ["The port contains the letter O. sed -i 's/8O/80/' /etc/nginx/sites/books.conf, then nginx -t", "Port-এ O অক্ষর আছে। sed -i 's/8O/80/' /etc/nginx/sites/books.conf, তারপর nginx -t"], check: c => /nginx -t/.test(c.cmd) && /successful/.test(c.out) && /listen 80;/.test(c.read('/etc/nginx/sites/books.conf')) },
                    { text: ['It still fails. Find what fills the disk, and remove only that', 'এখনো চালু হচ্ছে না। কী দিয়ে disk ভরেছে খুঁজে শুধু সেটিই সরান'], hint: ['Start it, read the log again, then df -h and du -sh /var/log/books/*', 'চালু করে আবার log পড়ুন, তারপর df -h ও du -sh /var/log/books/*'], check: c => (!c.exists('/var/log/books/debug-friday.log') || c.read('/var/log/books/debug-friday.log') === '') && c.exists('/var/log/books/access.log') },
                    { text: ['Start the service and open http://books.example', 'Service চালু করে http://books.example খুলুন'], hint: ['systemctl start nginx, then curl http://books.example', 'systemctl start nginx, তারপর curl http://books.example'], check: c => /curl/.test(c.cmd) && /200 OK/.test(c.out) },
                    { text: ['Make it start by itself after a reboot', 'Reboot-এর পর যেন নিজে চালু হয়'], hint: ['The status said “disabled at boot”. systemctl has a word for the opposite.', 'Status-এ লেখা ছিল “disabled at boot”। এর উল্টো শব্দটি systemctl-এ দিন।'], check: c => c.state.enabled && c.state.running }],
                solution: ['systemctl status nginx', 'journalctl -u nginx', "sed -i 's/8O/80/' /etc/nginx/sites/books.conf", 'nginx -t', 'systemctl start nginx', 'journalctl -u nginx', 'df -h', 'du -sh /var/log/books/*', 'rm /var/log/books/debug-friday.log', 'systemctl start nginx', 'curl http://books.example', 'systemctl enable nginx'],
                after: ['There were two faults, and the second was hidden behind the first. Prevent both: test the configuration before every restart, rotate logs with logrotate, and set an alarm when a disk is 80% full.', 'সমস্যা ছিল দুটি, দ্বিতীয়টি প্রথমটির আড়ালে লুকিয়ে ছিল। দুটিই ঠেকানো যায়: প্রতিটি restart-এর আগে configuration পরীক্ষা, logrotate দিয়ে পুরোনো log সরানো, আর disk ৮০% ভরলে alarm।'] },
        { id: 'ping-watch', type: 'code', minutes: 12, title: ['Write an alarm that does not cry wolf', 'অকারণে না বাজা alarm লিখুন'],
                goal: ['A made-up internet provider checks each router once a minute: true means it answered, false means it did not. Wake the engineer only for a real outage, and say when it ends.', 'কাল্পনিক একটি internet provider প্রতি মিনিটে router পরীক্ষা করে: true মানে সাড়া দিয়েছে, false মানে দেয়নি। শুধু আসল সমস্যায় engineer-কে জাগান, আর কখন শেষ হলো জানান।'],
                learn: ['Keep the current state and a counter. Change to DOWN after 3 failures in a row, and back to UP after 2 answers in a row. Any opposite result sets the counter to zero.', 'বর্তমান অবস্থা আর একটি counter রাখুন। পরপর ৩ বার ব্যর্থ হলে DOWN, পরপর ২ বার সাড়া পেলে আবার UP। উল্টো ফল এলে counter শূন্য।'],
                fn: 'alarms',
                starter: "// checks: for example [true, false, false, false]\n// return a list such as [{ minute: 3, state: 'DOWN' }], minute = position in the list, from 0\n// The router starts as UP.\nfunction alarms(checks) {\n  const events = [];\n  let state = 'UP';\n  checks.forEach((answered, minute) => {\n    if (!answered) events.push({ minute, state: 'DOWN' });\n  });\n  return events;\n}\n",
                solution: "function alarms(checks) {\n  const events = [];\n  let state = 'UP', count = 0;\n  checks.forEach((answered, minute) => {\n    const against = state === 'UP' ? !answered : answered;\n    count = against ? count + 1 : 0;\n    if (count === (state === 'UP' ? 3 : 2)) {\n      state = state === 'UP' ? 'DOWN' : 'UP';\n      count = 0;\n      events.push({ minute, state });\n    }\n  });\n  return events;\n}\n",
                tests: [
                    { args: [[true, true, true, true]], want: [], label: ['All answers: no alarm', 'সব সাড়া পেলে alarm নেই'] },
                    { args: [[true, false, true, false, false, true]], want: [], label: ['Single lost packets wake nobody', 'একটি-দুটি হারানো packet-এ কেউ জাগেন না'] },
                    { args: [[true, false, false, false, false]], want: [{ minute: 3, state: 'DOWN' }], label: ['Three in a row: one alarm, once', 'পরপর তিনবার: একবারই alarm'] },
                    { args: [[false, false, false, true, true, true]], want: [{ minute: 2, state: 'DOWN' }, { minute: 4, state: 'UP' }], label: ['Two answers in a row: it is back', 'পরপর দুবার সাড়া: ফিরে এসেছে'] },
                    { args: [[false, false, false, true, false, true, false, true, true, false, false, false]], want: [{ minute: 2, state: 'DOWN' }, { minute: 8, state: 'UP' }, { minute: 11, state: 'DOWN' }], label: ['A weak link that comes and goes stays one outage', 'আসা-যাওয়া করা দুর্বল সংযোগ একটিই সমস্যা হিসেবে থাকে'] },
                    { args: [[]], want: [], label: ['Nothing measured yet', 'এখনো কোনো মাপ নেই'] }],
                after: ['Real tools such as Zabbix and Nagios work this way. The price of calm is delay: with 3 checks a minute apart, you hear about an outage after about 3 minutes. Choose the numbers to match how much the service matters.', 'Zabbix ও Nagios-এর মতো আসল tool এভাবেই কাজ করে। শান্তির দাম হলো দেরি: এক মিনিট পরপর ৩টি পরীক্ষা মানে প্রায় ৩ মিনিট পরে খবর পাবেন। Service কতটা জরুরি তা দেখে সংখ্যা ঠিক করুন।'] },
        { id: 'one-laptop', type: 'terminal', minutes: 25, title: ['One laptop cannot open anything', 'একটি laptop কিছুই খুলতে পারে না'],
 goal: ['In a made-up lab room every computer works except PC-7. You sit at PC-7. Go up the layers, find the wrong value and prove it.', 'কাল্পনিক lab-এ সব computer চলে, শুধু PC-7 ছাড়া। আপনি PC-7-এ বসে আছেন। নিচ থেকে layer ধরে উঠুন, ভুল মানটি খুঁজে প্রমাণ করুন।'],
 learn: ['Go up step by step: is the cable up, do I have an address, can I reach the gateway, can I reach the internet by number, do names work? The first step that fails is where the problem is.', 'ধাপে ধাপে উঠুন: cable চালু, address আছে, gateway পাই, নম্বর দিয়ে internet পাই, নাম কাজ করে? প্রথম যে ধাপ ব্যর্থ হয় সমস্যা সেখানেই।'],
 after: ['The gateway had one wrong digit. Local computers answered, so “the network works” was half true. Going in order found it in five commands.', 'Gateway-তে একটি অঙ্ক ভুল ছিল। কাছের computer উত্তর দিচ্ছিল, তাই “network চলছে” কথাটি আধা সত্য। ক্রম ধরে পাঁচ command-এ পাওয়া গেল।'],
 user: 'student', home: '/home/student', files: { '/home/student/room.txt': 'Lab room, practice network\nAddresses: 192.168.20.0/24\nTeacher PC: 192.168.20.10\nPC-6 works. PC-7 does not.\nAsk before you change anything.\n' }, state: { gateway: '192.168.20.100' },
 commands: {
  ip: (args, ctx) => {
   const a = args.join(' ');
   if (/^(l|link)/.test(a)) return '2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 state UP\n    link/ether 02:00:00:aa:00:07';
   if (/^(a|addr|address)\b/.test(a)) return '2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 state UP\n    link/ether 02:00:00:aa:00:07\n    inet 192.168.20.37/24 brd 192.168.20.255 scope global eth0';
   if (/^(n|neigh)/.test(a)) return '192.168.20.1 dev eth0 lladdr 02:00:00:aa:00:01 REACHABLE\n192.168.20.10 dev eth0 lladdr 02:00:00:aa:00:10 REACHABLE\n192.168.20.100 dev eth0 FAILED';
   const m = a.match(/^(?:r|route) replace default via (\d+\.\d+\.\d+\.\d+)/); if (m) { ctx.state.gateway = m[1]; return ''; }
   if (/^(r|route)( show)?$/.test(a)) return 'default via ' + ctx.state.gateway + ' dev eth0\n192.168.20.0/24 dev eth0 scope link src 192.168.20.37';
   return 'Try: ip link, ip addr, ip route, ip neigh, or ip route replace default via ADDRESS';
  },
  ping: (args, ctx) => {
   const h = args.filter(x => !/^-|^\d+$/.test(x))[0], ok = ['192.168.20.1', '192.168.20.10', '192.168.20.37'].includes(h) || ctx.state.gateway === '192.168.20.1' && ['203.0.113.8', 'news.example'].includes(h);
   if (!h) return 'usage: ping ADDRESS';
   if (/[a-z]/.test(h) && ctx.state.gateway !== '192.168.20.1') return 'ping: ' + h + ': Temporary failure in name resolution';
   return ok ? 'PING ' + h + '\n64 bytes from ' + h + ': icmp_seq=1 time=1.2 ms\n--- 1 packets transmitted, 1 received, 0% packet loss' : 'PING ' + h + '\nFrom 192.168.20.37 icmp_seq=1 Destination Host Unreachable\n--- 1 packets transmitted, 0 received, 100% packet loss';
  }
 },
 tasks: [
 { text: ['Is the cable up, and does PC-7 have an address in the room’s network?', 'Cable কি চালু, আর PC-7-এর address কি ঘরের network-এর?'], hint: ['ip addr shows both. room.txt says which addresses are right.', 'ip addr দুটিই দেখায়। কোন address ঠিক তা room.txt-এ আছে।'], check: ctx => ctx.cmd.startsWith('ip ') && /inet 192\.168\.20\.37/.test(ctx.out) },
 { text: ['Reach the teacher’s computer, to prove that the local network works.', 'শিক্ষকের computer-এ পৌঁছান, প্রমাণ হোক কাছের network চলে।'], hint: ['Its address is in room.txt.', 'তার address room.txt-এ আছে।'], check: ctx => ctx.cmd.startsWith('ping ') && ctx.args.includes('192.168.20.10') && /1 received/.test(ctx.out) },
 { text: ['Show that the internet address 203.0.113.8 cannot be reached.', 'দেখান internet-এর address 203.0.113.8 পাওয়া যায় না।'], hint: ['ping the number, not a name. That leaves DNS out of it.', 'নাম নয়, নম্বর ping করুন। তাহলে DNS বাদ থাকে।'], check: ctx => ctx.cmd.startsWith('ping ') && ctx.args.includes('203.0.113.8') && /100% packet loss/.test(ctx.out) },
 { text: ['Find the wrong value and submit it, for example: submit 10.0.0.1', 'ভুল মানটি খুঁজে submit করুন, যেমন: submit 10.0.0.1'], hint: ['Compare ip route with ip neigh. Which address never answers?', 'ip route ও ip neigh মেলান। কোন address কখনো উত্তর দেয় না?'], check: ctx => ctx.answer === '192.168.20.100' },
 { text: ['The teacher agrees. Set the gateway that answers, then reach news.example.', 'শিক্ষক রাজি। যে gateway উত্তর দেয় সেটি বসান, তারপর news.example-এ পৌঁছান।'], hint: ['ip route replace default via and the router’s address. A router often has the first address.', 'ip route replace default via আর router-এর address। Router প্রায়ই প্রথম address নেয়।'], check: ctx => ctx.cmd.startsWith('ping ') && ctx.args.includes('news.example') && /1 received/.test(ctx.out) }],
 solution: ['cat room.txt', 'ip addr', 'ping -c 1 192.168.20.10', 'ping -c 1 203.0.113.8', 'ip route', 'ip neigh', 'submit 192.168.20.100', 'ip route replace default via 192.168.20.1', 'ping -c 1 news.example'] },
        { id: 'route-choice', type: 'code', minutes: 45, title: ['Think like a router', 'Router-এর মতো ভাবুন'],
 goal: ['A made-up company router has several routes that match the same address. Write how it chooses, and find routes that can never be used.', 'কাল্পনিক অফিসের router-এ একই address-এর সঙ্গে কয়েকটি route মেলে। এটি কীভাবে বাছে লিখুন, আর যেসব route কখনো কাজে লাগে না খুঁজুন।'],
 learn: ['Turn an address into one 32-bit number. A route matches if the first prefix bits are equal. The longest matching prefix wins, whatever the order of the list. With equal length the lowest metric wins.', 'Address-কে একটি ৩২-bit সংখ্যায় বদলান। প্রথম prefix-সংখ্যক bit সমান হলে route মেলে। তালিকার ক্রম যাই হোক, সবচেয়ে লম্বা prefix জেতে। দৈর্ঘ্য সমান হলে ছোট metric জেতে।'],
 after: ['This is why one wrong /32 can steal the traffic of a single server while everything else works. Look for the longest match first.', 'এ জন্যই একটি ভুল /32 শুধু একটি server-এর traffic নিয়ে যেতে পারে, বাকি সব ঠিক থাকে। আগে সবচেয়ে লম্বা মিল খুঁজুন।'],
 fn: 'choose', starter: `// routes: [{ net: '10.1.0.0/16', via: name, metric: number }]
// Return { via: [name or null for each address], unused: [net + ' ' + via of routes that can never win] }
// A route can never win when another route has exactly the same network and prefix and a lower metric.
// (Two texts like 10.1.0.0/16 and 10.1.9.9/16 mean the same network.) Keep the listed order.
function choose(routes, addresses) {
  return { via: addresses.map(() => null), unused: [] };
}`,
 solution: `function choose(routes, addresses) {
  const number = a => a.split('.').reduce((n, x) => n * 256 + Number(x), 0);
  const cut = (n, bits) => Math.floor(n / 2 ** (32 - bits));
  const list = routes.map(r => { const [a, bits] = r.net.split('/'); return { ...r, bits: Number(bits), head: cut(number(a), Number(bits)) }; });
  const via = addresses.map(a => {
    const fit = list.filter(r => cut(number(a), r.bits) === r.head).sort((x, y) => y.bits - x.bits || x.metric - y.metric);
    return fit.length ? fit[0].via : null;
  });
  const unused = list.filter(r => list.some(o => o.bits === r.bits && o.head === r.head && o.metric < r.metric)).map(r => r.net + ' ' + r.via);
  return { via, unused };
}`,
 tests: [
 { args: [[{ net: '0.0.0.0/0', via: 'internet', metric: 1 }, { net: '10.1.0.0/16', via: 'office', metric: 1 }], ['10.1.2.3', '8.8.8.8']], want: { via: ['office', 'internet'], unused: [] }, label: ['The default route takes only what is left', 'Default route শুধু বাকিটা নেয়'] },
 { args: [[{ net: '10.1.0.0/16', via: 'office', metric: 1 }, { net: '10.1.5.0/24', via: 'lab', metric: 9 }, { net: '10.1.5.77/32', via: 'trap', metric: 9 }], ['10.1.5.4', '10.1.5.77', '10.2.0.1']], want: { via: ['lab', 'trap', null], unused: [] }, label: ['Longer beats cheaper; no match means no route', 'লম্বা prefix সস্তার চেয়ে আগে, না মিললে route নেই'] },
 { args: [[{ net: '192.168.4.0/22', via: 'a', metric: 5 }, { net: '192.168.4.0/22', via: 'b', metric: 2 }], ['192.168.7.255', '192.168.8.0']], want: { via: ['b', null], unused: ['192.168.4.0/22 a'] }, label: ['/22 ends inside a byte: 4 to 7', '/22 একটি byte-এর মাঝে শেষ: ৪ থেকে ৭'] },
 { args: [[{ net: '10.1.9.9/16', via: 'old', metric: 7 }, { net: '10.1.0.0/16', via: 'new', metric: 3 }, { net: '200.0.0.0/8', via: 'far', metric: 1 }], ['10.1.0.1', '200.1.1.1']], want: { via: ['new', 'far'], unused: ['10.1.9.9/16 old'] }, label: ['The same network written in two ways, and a number above 127', 'একই network দুইভাবে লেখা, আর ১২৭-এর বড় সংখ্যা'] }] }
    ]
    });
}
