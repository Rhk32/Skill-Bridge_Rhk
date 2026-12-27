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
        { from: '198.51.100.20', port: 443, name: ['A customer opens the shop', 'একজন customer দোকান খুলছেন'], good: true }, { from: '10.0.5.8', port: 22, name: ['Your administrator logs in', 'আপনাদের administrator login করছেন'], good: true },
        { from: '192.0.2.99', port: 22, name: ['A stranger tries SSH', 'অচেনা কেউ SSH দিয়ে ঢুকতে চাইছেন'], good: false }, { from: '192.0.2.99', port: 3306, name: ['A stranger tries the database', 'অচেনা কেউ database-এ ঢুকতে চাইছেন'], good: false },
        { from: '198.51.100.31', port: 8081, name: ['Someone finds a forgotten test page', 'সবাই ভুলে গেছেন এমন একটি test পেজ কেউ খুঁজে পেয়েছেন'], good: false }, { from: '203.0.113.66', port: 443, name: ['A known attacker opens the shop', 'চেনা একজন আক্রমণকারী দোকান খুলছেন'], good: false }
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
        intro: ['Every app needs a network that carries it and a server that stays awake. Learn to build both, and to find the fault calmly when something stops.', 'প্রতিটি অ্যাপের দুটি জিনিস লাগে: একটি network, যা তাকে মানুষের কাছে পৌঁছে দেয়, আর একটি server, যা সব সময় চালু থাকে। দুটিই বানাতে শিখুন। আর কিছু বন্ধ হয়ে গেলে মাথা ঠান্ডা রেখে কীভাবে কারণ খুঁজবেন, তা-ও শিখুন।'],
        jobs: ['Network operations centre (NOC) engineer, network support engineer, junior system administrator, IT support officer.', 'Network operations centre (NOC)-এর engineer, network support engineer, জুনিয়র system administrator, IT support officer।'],
        start: ['No experience needed. A computer that can run a virtual machine helps from module 5.', 'আগে কিছু জানা না থাকলেও চলবে। ৫ নম্বর মডিউল থেকে এমন কম্পিউটার থাকলে সুবিধা, যাতে virtual machine চালানো যায়।'],
        rules: [
            ['Practise on your own devices, in a simulator or on a practice site. Do not scan or change your university or office network without written permission.', 'নিজের device-এ, simulator-এ বা অনুশীলনের সাইটে শিখুন। লিখিত অনুমতি ছাড়া বিশ্ববিদ্যালয় বা অফিসের network scan করবেন না, কিছু বদলাবেনও না।'],
            ['Before any change on a live system, save the current settings and decide how you will go back.', 'চালু system-এ কিছু বদলানোর আগে এখনকার setting save করে রাখুন, আর ঠিক করে নিন কীভাবে আগের অবস্থায় ফিরবেন।']
        ],
        university: { buet: ['CSE321 Computer Networks', 'CSE311 Data Communication', 'CSE313 Operating System', 'CSE457 Wireless Networks'], du: ['CSE 3201 Computer Network', 'CSE 3109 Operating System', 'CSE 3221 Wireless Networks', 'CSE 3205 Information Security'] },
        resources: {
            nacbasic: { name: 'Networking Basics', by: 'Cisco Networking Academy', kind: 'course', access: 'account', url: 'https://www.netacad.com/courses/networking-basics' },
            tracer: { name: 'Packet Tracer', by: 'Cisco Networking Academy', kind: 'tool', access: 'account', url: 'https://www.netacad.com/cisco-packet-tracer', note: ['Network simulator you install. It needs a free account', 'কম্পিউটারে install করে চালানোর network simulator। একটি ফ্রি account লাগে'] },
            thmnet: { name: 'Room: What is Networking?', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/whatisnetworking' },
            thmintro: { name: 'Room: Introductory Networking', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/introtonetworking' },
            shark: { name: 'Wireshark labs', by: 'Kurose and Ross', kind: 'lab', access: 'free', url: 'https://gaia.cs.umass.edu/kurose_ross/wireshark.php', note: ['From the authors of the well-known textbook “Computer Networking: A Top-Down Approach”', 'নামকরা পাঠ্যবই “Computer Networking: A Top-Down Approach”-এর লেখকদের বানানো'] },
            nacsub: { name: 'Subnetting Mastery (beta)', by: 'Cisco Networking Academy', kind: 'course', access: 'account', url: 'https://www.netacad.com/courses/subnetting-mastery' },
            ipquiz: { name: 'Subnetting questions with answers', by: 'IPCisco', kind: 'lab', access: 'mixed', url: 'https://ipcisco.com/subnetting-quizes/', note: ['Worked examples on the page are free. The full quiz page is paid', 'পেজের উদাহরণ আর সমাধান ফ্রি। পুরো quiz পেজটি পেতে টাকা লাগে'] },
            nacdev: { name: 'Networking Devices and Initial Configuration', by: 'Cisco Networking Academy', kind: 'course', access: 'account', url: 'https://www.netacad.com/courses/networking-devices-and-initial-configuration' },
            messer: { name: 'Network+ N10-009 video course', by: 'Professor Messer', kind: 'video', access: 'free', url: 'https://www.professormesser.com/network-plus/n10-009/n10-009-video/n10-009-training-course/', note: ['The videos are free. Notes and practice exams are sold separately', 'ভিডিও ফ্রি। Note আর practice exam আলাদা কিনতে হয়'] },
            ccna: { name: 'CCNA (200-301) and its v2.0 topics', by: 'Cisco', kind: 'cert', access: 'paid', url: 'https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301_CCNA_v2.0_Exam_Topics_PDF.pdf', note: ['The exam is paid, this topic list is open. A new version begins in February 2027, so choose study material for the version you will take', 'পরীক্ষা দিতে টাকা লাগে, তবে কী কী পড়তে হবে তা সবাই দেখতে পারেন। ফেব্রুয়ারি ২০২৭ থেকে নতুন version আসছে, তাই যেটিতে পরীক্ষা দেবেন সেটি ধরে পড়ুন'] },
            mtik: { name: 'MikroTik training and MTCNA', by: 'MikroTik', kind: 'cert', access: 'paid', url: 'https://mikrotik.com/training', note: ['Classes with trainers and an exam. Prices differ by trainer', 'Trainer-এর কাছে ক্লাস আর পরীক্ষা। কত টাকা লাগবে, তা trainer-ভেদে আলাদা'] },
            thmdns: { name: 'Room: DNS in Detail', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/dnsindetail' },
            messdns: { name: 'Mess with DNS', by: 'Julia Evans', kind: 'lab', access: 'free', url: 'https://messwithdns.net/about.html', note: ['Make real DNS records and watch who asks for them', 'সত্যিকারের DNS record বানান, আর দেখুন কে তা খুঁজছে'] },
            nactrouble: { name: 'Network Addressing and Basic Troubleshooting', by: 'Cisco Networking Academy', kind: 'course', access: 'account', url: 'https://www.netacad.com/courses/network-addressing-and-basic-troubleshooting' },
            ufw: { name: 'UFW essentials: common firewall rules', by: 'DigitalOcean', kind: 'docs', access: 'free', url: 'https://www.digitalocean.com/community/tutorials/ufw-essentials-common-firewall-rules-and-commands' },
            nacsec: { name: 'Network Defense', by: 'Cisco Networking Academy', kind: 'course', access: 'account', url: 'https://www.netacad.com/courses/network-defense' },
            upskill: { name: 'Linux Upskill Challenge', by: 'Community project', kind: 'course', access: 'free', url: 'https://linuxupskillchallenge.org/', note: ['The lessons are free. You need a Linux server, for example a virtual machine at home', 'Lesson ফ্রি। একটি Linux server লাগবে, যেমন নিজের কম্পিউটারে একটি virtual machine'] },
            sad: { name: 'Scenario “Saint John”: what is writing to this log?', by: 'SadServers', kind: 'lab', access: 'mixed', url: 'https://sadservers.com/scenario/saint-john', note: ['A real broken server in your browser. Many scenarios are free, some need Pro', 'Browser-এই সত্যিকারের একটি নষ্ট server ঠিক করুন। অনেকগুলো ফ্রি, কয়েকটিতে Pro লাগে'] },
            nginx: { name: 'Install Nginx on Ubuntu', by: 'DigitalOcean', kind: 'docs', access: 'free', url: 'https://www.digitalocean.com/community/tutorials/install-nginx-ubuntu' },
            lfcs: { name: 'LFCS certificate', by: 'Linux Foundation', kind: 'cert', access: 'paid', url: 'https://training.linuxfoundation.org/certification/linux-foundation-certified-sysadmin-lfcs/', note: ['Paid, hands-on Linux exam. The page lists every skill it tests', 'Linux-এর হাতে-কলমে পরীক্ষা, দিতে টাকা লাগে। কী কী পারতে হবে, সব পেজে লেখা আছে'] },
            msad: { name: 'Active Directory Domain Services path', by: 'Microsoft Learn', kind: 'course', access: 'free', url: 'https://learn.microsoft.com/en-us/training/paths/active-directory-domain-services/' },
            ansible: { name: 'Creating your first playbook', by: 'Ansible', kind: 'docs', access: 'free', url: 'https://docs.ansible.com/projects/ansible/latest/getting_started/get_started_playbook.html' }
        },
        modules: [
            { id: 'how-data-moves', level: 1, title: ['How data travels', 'Data এক জায়গা থেকে আরেক জায়গায় কীভাবে যায়'],
                why: ['When you know the order of events, “the internet is not working” becomes a question you can answer.', 'কোনটির পর কী হয় জানা থাকলে “internet কাজ করছে না” শুনেও ঘাবড়াতে হয় না। একে একে দেখে কারণ বের করা যায়।'],
                plan: [
                { days: 3, text: ['Learn the layers by following one page load. Capture it in Wireshark and label every packet: DNS, TCP, TLS, HTTP.', 'একটি পেজ খুললে কী কী হয়, তা দেখে layer-গুলো শিখুন। Wireshark-এ packet ধরে প্রতিটিতে লিখুন কোনটি DNS, TCP, TLS আর HTTP।'] },
                { days: 2, text: ['Do the lab. Write down your own computer’s address, gateway, DNS server and ARP table, and draw your home network.', 'ল্যাবটি করুন। তারপর নিজের কম্পিউটারের address, gateway, DNS server আর ARP table লিখে নিন, আর বাসার network-টি আঁকুন।'] },
                { days: 3, text: ['Cables, switches, access points, signal and speed. Measure your Wi-Fi in five places and explain the differences.', 'Cable, switch, access point, signal আর গতি নিয়ে শিখুন। পাঁচটি জায়গায় Wi-Fi মেপে দেখুন, আর কেন আলাদা হলো লিখুন।'] }],
            build: ['A labelled drawing of one page load with real packets from your own capture.', 'একটি পেজ খোলার ছবি, যাতে কোন ধাপে কী হয় লেখা আছে। Packet-গুলো আপনার নিজের ধরা।'],
            done: [
                ['Explain what happens after you press Enter, layer by layer', 'Enter চাপার পর কোন layer-এ কী হয়, বলতে পারেন'],
                ['Tell MAC and IP addresses apart by their jobs', 'MAC address আর IP address-এর কাজ আলাদা করে বলতে পারেন'],
                ['Find the first broken hop', 'কোন ধাপটিতে প্রথম সমস্যা, খুঁজে পান']],
            concepts: [
                    { name: ['Layers', 'Layer'], text: ['Cable and Wi-Fi, then local addresses, then IP, then TCP or UDP, then the app. Each layer trusts the one below it.', 'সবার নিচে cable আর Wi-Fi, তারপর কাছের address, তারপর IP, তারপর TCP বা UDP, সবার ওপরে অ্যাপ। প্রতিটি layer তার নিচেরটির ওপর ভরসা করে।'] },
                    { name: ['MAC and IP address', 'MAC address আর IP address'], text: ['The MAC address works inside one local network. The IP address works across the world.', 'MAC address কাজে লাগে একই local network-এর ভেতরে। আর IP address দিয়ে সারা দুনিয়ার যেকোনো জায়গায় পৌঁছানো যায়।'] },
                    { name: ['DHCP and ARP', 'DHCP আর ARP'], text: ['DHCP gives your device an address. ARP asks “who has this IP?” to find the right MAC address nearby.', 'DHCP আপনার device-কে একটি address দেয়। ARP আশপাশে জিজ্ঞেস করে “এই IP কার?”, আর তার MAC address জেনে নেয়।'] },
                    { name: ['TCP or UDP', 'TCP, নাকি UDP'], text: ['TCP checks that everything arrives, good for files and pages. UDP just sends, good for calls and games.', 'TCP দেখে নেয় সবকিছু পৌঁছেছে কি না, তাই file আর পেজের জন্য ভালো। UDP শুধু পাঠিয়ে দেয়, তাই কল আর game-এর জন্য ভালো।'] }],
                labs: ['one-laptop'],
                practice: [{ key: 'nacbasic', do: ['Take the first modules in order.', 'প্রথম দিকের মডিউলগুলো একটির পর একটি করুন।'] }, { key: 'thmnet', do: ['Learn IP and MAC addresses with a small game.', 'ছোট একটি game খেলে IP আর MAC address শিখুন।'] }, { key: 'shark', do: ['Do the Intro and HTTP labs and see your own packets.', 'Intro আর HTTP-র ল্যাব দুটি করুন, আর নিজের packet নিজেই দেখুন।'] }] },
            { id: 'addressing', level: 1, title: ['IP addresses and subnets', 'IP address আর subnet'],
                why: ['Splitting a network keeps guests away from office machines and stops one department from using every address.', 'Network ভাগ করে রাখলে অতিথিরা অফিসের কম্পিউটারে ঢুকতে পারেন না। আর একটি বিভাগ একাই সব address নিয়ে ফেলতে পারে না।'],
                plan: [
                { days: 3, text: ['Binary, prefixes, network and broadcast. Solve 60 subnet questions, then again with a timer.', 'Binary, prefix, network আর broadcast শিখুন। ৬০টি subnet-এর প্রশ্ন করুন, পরে ঘড়ি ধরে আবার করুন।'] },
                { days: 2, text: ['Do the lab. Plan addresses for a school with four groups and room to grow.', 'ল্যাবটি করুন। তারপর একটি স্কুলের চারটি দলের জন্য address ভাগ করুন, পরে বাড়ানোর জায়গাও রাখুন।'] },
                { days: 3, text: ['NAT, DHCP and IPv6: set each up in Packet Tracer, and break each once.', 'NAT, DHCP আর IPv6: Packet Tracer-এ প্রতিটি বসান, তারপর একবার করে ইচ্ছা করে ভেঙে দেখুন।'] }],
            build: ['An address plan for a made-up college on one page, with no overlap and a reason for each size.', 'একটি কাল্পনিক কলেজের address-এর পরিকল্পনা, এক পেজে। কোনো দুটি network একে অন্যের ওপর পড়েনি, আর কেন কোনটি কত বড় তার কারণ লেখা আছে।'],
            done: [
                ['Split a /24 for four groups in five minutes', 'পাঁচ মিনিটে একটি /24 চার দলের মধ্যে ভাগ করতে পারেন'],
                ['Say if two addresses are in the same network', 'দুটি address একই network-এর কি না, বলতে পারেন'],
                ['Read an IPv6 address without fear', 'IPv6 address দেখে ভয় পান না, পড়তে পারেন']],
            concepts: [
                    { name: ['Prefix', 'Prefix'], text: ['/24 means the first 24 bits name the network and 8 bits remain for devices. Each step up halves the size.', '/24 মানে প্রথম ২৪ bit দিয়ে network বোঝায়, আর বাকি ৮ bit device-এর জন্য। সংখ্যাটি এক বাড়ালে network-এর মাপ অর্ধেক হয়ে যায়।'] },
                    { name: ['Two addresses are taken', 'দুটি address device পায় না'], text: ['The first names the network, the last is the broadcast. A /26 has 64 addresses and 62 usable ones.', 'প্রথমটি network-এর নাম, শেষটি broadcast। তাই /26-এ address ৬৪টি হলেও ব্যবহার করা যায় ৬২টি।'] },
                    { name: ['Private addresses and NAT', 'Private address আর NAT'], text: ['10.x, 172.16 to 172.31 and 192.168.x are for inside use. NAT lets many of them share one public address.', '10.x, 172.16 থেকে 172.31, আর 192.168.x হলো ভেতরে ব্যবহারের জন্য। NAT থাকায় অনেক device মিলে একটিই public address দিয়ে চলতে পারে।'] },
                    { name: ['IPv6', 'IPv6'], text: ['Addresses with 128 bits, so there are enough for every device. A home network usually gets a /64.', 'Address ১২৮ bit-এর, তাই সব device-এর জন্যই যথেষ্ট আছে। বাসার একটি network সাধারণত একটি /64 পায়।'] }],
                labs: ['subnet-plan'],
                practice: [{ key: 'nacsub', do: ['Learn a fast method and repeat it daily.', 'তাড়াতাড়ি হিসাব করার একটি উপায় শিখুন, আর প্রতিদিন অনুশীলন করুন।'] }, { key: 'ipquiz', do: ['Solve the free worked examples on paper before you read each answer.', 'উত্তর দেখার আগে ফ্রি উদাহরণগুলো কাগজে করে নিন।'] }] },
            { id: 'switching-routing', level: 2, title: ['Switches, VLANs and routing', 'Switch, VLAN আর routing'],
                why: ['Offices, internet providers and banks run on these three. NOC work is mostly checking them.', 'অফিস, internet কোম্পানি আর ব্যাংক, সব জায়গাই এই তিনটির ওপর চলে। NOC-এর চাকরিতে মূলত এগুলোই দেখতে হয়।'],
                plan: [
                { days: 4, text: ['Switches, VLANs, trunks and spanning tree in Packet Tracer. Do the VLAN lab, then build it again from memory.', 'Packet Tracer-এ switch, VLAN, trunk আর spanning tree শিখুন। VLAN-এর ল্যাবটি করুন, তারপর না দেখে আবার বানান।'] },
                { days: 3, text: ['Do the route lab. Static routes, default route, and how a router chooses between them.', 'Route-এর ল্যাবটি করুন। Static route, default route, আর router কীভাবে একটি পথ বেছে নেয় শিখুন।'] },
                { days: 4, text: ['OSPF with three routers. Cut a link and watch the path change. Read why the internet uses BGP.', 'তিনটি router-এ OSPF চালান। একটি link কেটে দিয়ে দেখুন কীভাবে অন্য পথ নেয়। Internet কেন BGP দিয়ে চলে, পড়ুন।'] }],
            build: ['A two-building network in Packet Tracer with three VLANs and a backup path that really works.', 'Packet Tracer-এ দুই ভবনের একটি network: তিনটি VLAN, আর একটি বাড়তি পথ, যা দরকারের সময় সত্যিই কাজ করে।'],
            done: [
                ['Configure a VLAN and a trunk without notes', 'কোথাও না দেখে VLAN আর trunk বসাতে পারেন'],
                ['Predict which route a packet takes', 'Packet কোন পথে যাবে, আগেই বলতে পারেন'],
                ['Find a loop before it stops the office', 'অফিসের কাজ বন্ধ হওয়ার আগেই loop খুঁজে পান']],
            concepts: [
                    { name: ['Switch', 'Switch'], text: ['Connects devices in one local network and remembers which MAC address is on which port.', 'একই local network-এর device-গুলোকে জোড়ে, আর মনে রাখে কোন MAC address কোন port-এ আছে।'] },
                    { name: ['VLAN', 'VLAN'], text: ['Splits one switch into separate networks. Devices in different VLANs need a router to talk.', 'একটি switch-কে কয়েকটি আলাদা network-এ ভাগ করে। দুটি VLAN-এর device একে অন্যের সঙ্গে কথা বলতে চাইলে মাঝে router লাগে।'] },
                    { name: ['Route', 'Route'], text: ['A line that says “for these addresses, go that way”. If several fit, the most exact one wins.', 'একটি লাইন, যা বলে “এই address-এ যেতে হলে ওই পথে যাও”। একাধিক লাইন মিললে সবচেয়ে নির্দিষ্টটি নেওয়া হয়।'] },
                    { name: ['Default route', 'Default route'], text: ['0.0.0.0/0 means everything else. Without it the office can reach itself but not the internet.', '0.0.0.0/0 মানে বাকি সবকিছু। এটি না থাকলে অফিসের ভেতরে সব চলে, কিন্তু internet পাওয়া যায় না।'] },
                    { name: ['OSPF and BGP', 'OSPF আর BGP'], text: ['Routers tell each other about routes. OSPF works inside one organisation, BGP between organisations.', 'Router-রা একে অন্যকে পথের খবর দেয়। OSPF চলে একটি প্রতিষ্ঠানের ভেতরে, আর BGP চলে আলাদা আলাদা প্রতিষ্ঠানের মধ্যে।'] }],
                labs: ['vlan-fix', 'route-choice'],
                practice: [{ key: 'tracer', do: ['Rebuild this module’s lab: two VLANs, one router.', 'এই মডিউলের ল্যাবটি নিজে বানান: দুটি VLAN আর একটি router।'] }, { key: 'nacdev', do: ['Learn the switch and router commands.', 'Switch আর router-এর command-গুলো শিখুন।'] }, { key: 'ccna', do: ['Use the open topic list as your checklist.', 'কী কী পড়তে হবে তার তালিকাটি দেখে নিজেকে মিলিয়ে নিন।'] }, { key: 'mtik', do: ['MikroTik routers appear in many local job adverts. See what the course covers.', 'বাংলাদেশে অনেক চাকরির বিজ্ঞাপনে MikroTik router জানতে বলা হয়। কোর্সে কী কী আছে দেখুন।'] }] },
            { id: 'services', level: 2, title: ['DNS, HTTP and calm troubleshooting', 'DNS, HTTP আর মাথা ঠান্ডা রেখে সমস্যা খোঁজা'],
                why: ['Most calls for help sound the same. A fixed order of checks finds the cause in minutes.', 'সাহায্য চেয়ে যাঁরা ফোন করেন, তাঁদের কথা প্রায় একই রকম শোনায়। একটি ক্রম ধরে দেখলে কয়েক মিনিটেই কারণ পাওয়া যায়।'],
                plan: [
                { days: 3, text: ['DNS from root to record with dig. Do the lab. Change a record and watch how long the old answer lives.', 'dig দিয়ে দেখুন DNS কীভাবে root থেকে শুরু করে record পর্যন্ত পৌঁছায়। ল্যাবটি করুন। একটি record বদলে দেখুন, পুরোনো উত্তর আর কতক্ষণ থাকে।'] },
                { days: 3, text: ['Troubleshooting method: ten broken networks, one written path for each: sign, test, cause, fix, check.', 'সমস্যা খোঁজার একটি নিয়ম শিখুন। দশটি নষ্ট network ঠিক করুন, আর প্রতিটির জন্য লিখুন: কী দেখলেন, কী পরীক্ষা করলেন, কারণ কী ছিল, কীভাবে ঠিক হলো, আর কীভাবে নিশ্চিত হলেন।'] },
                { days: 2, text: ['HTTP, TLS certificates, mail records and time. Find out why a site works on one computer only.', 'HTTP, TLS certificate, mail record আর ঘড়ির সময় নিয়ে শিখুন। একটি সাইট কেন শুধু একটি কম্পিউটারেই খুলছে, বের করুন।'] }],
            build: ['A troubleshooting guide with a decision tree that a new colleague can follow.', 'সমস্যা খোঁজার একটি guide, ছবি এঁকে দেখানো “এমন হলে এটি করুন”। নতুন একজন সহকর্মীও তা দেখে কাজ করতে পারেন।'],
            done: [
                ['Prove whether it is DNS', 'সমস্যাটি DNS-এ কি না, দেখাতে পারেন'],
                ['Change one thing at a time', 'একবারে একটিই জিনিস বদলান'],
                ['Explain the cause to a user kindly', 'ব্যবহারকারীকে ভদ্রভাবে কারণটি বুঝিয়ে বলতে পারেন']],
            concepts: [
                    { name: ['DNS records', 'DNS record'], text: ['A gives an IPv4 address, AAAA an IPv6 one, CNAME another name, MX the mail server. TTL says how long to remember it.', 'A দেয় IPv4 address, AAAA দেয় IPv6 address, CNAME দেয় আরেকটি নাম, আর MX বলে mail server কোনটি। TTL বলে উত্তরটি কতক্ষণ মনে রাখা যাবে।'] },
                    { name: ['Bottom up', 'নিচ থেকে ওপরে যান'], text: ['Own address, then gateway, then an outside IP, then a name, then the app. The first step that fails is where to look.', 'আগে নিজের address, তারপর gateway, তারপর বাইরের একটি IP, তারপর নাম, শেষে অ্যাপ। যে ধাপ প্রথম কাজ করে না, সমস্যা সেখানেই।'] },
                    { name: ['HTTP status codes', 'HTTP status code'], text: ['4xx: the request has a problem. 5xx: the server has a problem. 502 means the front server cannot reach the app behind it.', '4xx মানে সমস্যা request-এ, 5xx মানে সমস্যা server-এ। 502 মানে সামনের server তার পেছনের অ্যাপের কাছে পৌঁছাতে পারছে না।'] },
                    { name: ['ping can lie', 'ping সব সময় ঠিক বলে না'], text: ['Some servers ignore ping. No answer to ping does not prove that a machine is down.', 'কিছু server ইচ্ছা করেই ping-এর উত্তর দেয় না। তাই উত্তর না এলেই machine বন্ধ, এমন নয়।'] }],
                labs: ['site-offline'],
                practice: [{ key: 'thmdns', do: ['Follow a DNS question from your computer to its answer.', 'একটি DNS প্রশ্ন আপনার কম্পিউটার থেকে উত্তর পর্যন্ত কোন কোন জায়গা ঘোরে, দেখুন।'] }, { key: 'messdns', do: ['Create an A record, change it, and watch the TTL at work.', 'একটি A record বানান, বদলে দিন, আর দেখুন TTL কীভাবে কাজ করে।'] }, { key: 'nactrouble', do: ['Practise a method for finding faults.', 'সমস্যা খোঁজার একটি নিয়ম অনুশীলন করুন।'] }, { key: 'thmintro', do: ['Use ping, traceroute, whois and dig.', 'ping, traceroute, whois আর dig চালিয়ে দেখুন।'] }] },
            { id: 'firewalls', level: 2, title: ['Firewalls, VPN and safe Wi-Fi', 'Firewall, VPN আর নিরাপদ Wi-Fi'],
                why: ['A firewall with its rules in the wrong order looks safe and protects nothing.', 'Rule-এর ক্রম ভুল হলে firewall দেখে নিরাপদ মনে হয়, কিন্তু আসলে কিছুই আটকায় না।'],
                plan: [
                { days: 3, text: ['Do the lab. Write rules for the school: guests to the internet only, office to the printer, nothing else. Test every arrow.', 'ল্যাবটি করুন। তারপর একটি স্কুলের জন্য rule লিখুন: অতিথি শুধু internet পাবেন, অফিস printer পাবে, আর কিছু নয়। ছবির প্রতিটি তীর পরীক্ষা করে দেখুন।'] },
                { days: 3, text: ['Build a VPN between two virtual machines. Secure a Wi-Fi access point. Learn the signs of an attack in logs.', 'দুটি virtual machine-এর মধ্যে VPN বানান। একটি Wi-Fi access point নিরাপদ করুন। Log-এ আক্রমণের কোন কোন চিহ্ন থাকে, শিখুন।'] }],
            build: ['A rule table with a test for each line, including the traffic that must fail.', 'সব rule-এর একটি টেবিল। প্রতিটি লাইন পরীক্ষা করা, আর যা আটকে যাওয়ার কথা তা সত্যিই আটকেছে কি না তা-ও দেখা।'],
            done: [
                ['Read a rule list and find the rule that never matches', 'তালিকার কোন rule কখনো কাজে লাগে না, খুঁজে পান'],
                ['Allow the minimum and write why', 'যতটুকু দরকার শুধু ততটুকু খোলেন, আর কেন খুললেন লিখে রাখেন'],
                ['Set up a VPN with keys', 'Key দিয়ে একটি VPN বসাতে পারেন']],
            concepts: [
                    { name: ['First match wins', 'প্রথমে যেটি মেলে সেটিই নেওয়া হয়'], text: ['Many firewalls read rules from the top and stop at the first one that fits. Put exact rules above general ones.', 'অনেক firewall ওপর থেকে rule পড়ে, আর প্রথম যেটি মেলে সেখানেই থামে। তাই নির্দিষ্ট rule ওপরে রাখুন, আর সবার জন্য লেখা rule নিচে।'] },
                    { name: ['Deny by default', 'শুরুতে সব বন্ধ'], text: ['Open only what is needed and close the rest with one last rule.', 'যা দরকার শুধু তা-ই খুলুন, আর সবার শেষে একটি rule দিয়ে বাকি সব বন্ধ করুন।'] },
                    { name: ['VPN', 'VPN'], text: ['An encrypted tunnel to the office network, so services such as SSH need not be open to the world.', 'অফিসের network পর্যন্ত encrypt করা একটি পথ। তাই SSH-এর মতো service সবার জন্য খোলা রাখতে হয় না।'] },
                    { name: ['Wi-Fi', 'Wi-Fi'], text: ['Use WPA3 or WPA2, a separate guest network and channels that do not overlap.', 'WPA3 বা WPA2 দিন, অতিথিদের জন্য আলাদা network রাখুন, আর এমন channel নিন যা অন্যেরটির ওপর গিয়ে পড়ে না।'] }],
                labs: ['firewall-rules'],
                practice: [{ key: 'ufw', do: ['Set these rules on your own Linux machine. Allow SSH first, or you lock yourself out.', 'নিজের Linux machine-এ rule-গুলো দিন। আগে SSH খুলে নিন, নইলে নিজেই আর ঢুকতে পারবেন না।'] }, { key: 'nacsec', do: ['Study access lists and wireless security.', 'Access list আর wireless security নিয়ে পড়ুন।'] }] },
            { id: 'linux-server', level: 3, title: ['Run a Linux server', 'Linux server চালানো'],
                why: ['Someone must know what to do at 9 in the morning when the site is down. After this module, you do.', 'সকাল ৯টায় সাইট বন্ধ, এখন কী করতে হবে তা কাউকে তো জানতে হয়। এই মডিউল শেষে আপনি জানবেন।'],
                plan: [
                { days: 4, text: ['Follow the free Linux challenge day by day: users, packages, services, logs, disks, scripts.', 'ফ্রি Linux challenge-টি প্রতিদিন একটু একটু করে করুন: user, package, service, log, disk আর script।'] },
                { days: 3, text: ['Do the lab, then solve ten broken servers on a practice site. Write the first three commands for each kind.', 'ল্যাবটি করুন। তারপর অনুশীলনের সাইটে দশটি নষ্ট server ঠিক করুন। কোন ধরনের সমস্যায় প্রথম তিনটি command কী হবে, লিখে রাখুন।'] },
                { days: 3, text: ['Set up a web server with a certificate, a firewall, updates and least rights. Rebuild it from your notes.', 'একটি web server বসান: certificate, firewall, update আর যতটুকু দরকার ততটুকু অধিকারসহ। তারপর নিজের নোট দেখে শূন্য থেকে আবার বানান।'] }],
            build: ['A documented web server that you can rebuild from nothing in one hour.', 'একটি web server আর তার নোট। তা দেখে শূন্য থেকে এক ঘণ্টায় আবার বানানো যায়।'],
            done: [
                ['Find why a service does not start', 'একটি service কেন চালু হচ্ছে না, বের করতে পারেন'],
                ['Free a full disk without deleting what matters', 'জরুরি কিছু না মুছেই ভরে যাওয়া disk খালি করতে পারেন'],
                ['Write a script with checks and messages', 'এমন script লেখেন, যা আগে সব দেখে নেয় আর কী হলো জানায়']],
            concepts: [
                    { name: ['Services', 'Service'], text: ['systemctl starts, stops and shows programs that run in the background. enable makes them start after a reboot.', 'পেছনে চলতে থাকা program চালু করা, থামানো আর অবস্থা দেখার কাজ করে systemctl। enable দিলে reboot-এর পরও নিজে নিজে চালু হয়।'] },
                    { name: ['Logs first', 'আগে log পড়ুন'], text: ['journalctl -u NAME usually tells you the exact reason. Read before you restart.', 'journalctl -u NAME দিলে সাধারণত ঠিক কারণটিই লেখা থাকে। Restart করার আগে পড়ে নিন।'] },
                    { name: ['Disk, memory, load', 'Disk, memory, load'], text: ['df, free and uptime. A full disk stops databases and web servers in strange ways.', 'df, free আর uptime দিয়ে দেখুন। Disk ভরে গেলে database আর web server এমনভাবে থেমে যায় যে কারণ বোঝা কঠিন।'] },
                    { name: ['Updates and packages', 'Update আর package'], text: ['Install from the system’s package manager, update on a schedule, and test on a copy first.', 'System-এর package manager দিয়ে install করুন। নিয়ম করে update দিন, তবে আগে একটি copy-তে দেখে নিন।'] }],
                labs: ['web-down'],
                practice: [{ key: 'upskill', do: ['Follow the daily lessons on your own server.', 'নিজের একটি server-এ প্রতিদিনের lesson করুন।'] }, { key: 'sad', do: ['Repair a real server against the clock.', 'সময় ধরে সত্যিকারের একটি server ঠিক করুন।'] }, { key: 'nginx', do: ['Install a web server and serve your own page.', 'Web server install করুন, আর তাতে নিজের একটি পেজ দেখান।'] }, { key: 'lfcs', do: ['Compare its skill list with what you can do alone.', 'এর দক্ষতার তালিকার সঙ্গে নিজেরটা মিলিয়ে দেখুন।'] }] },
            { id: 'operate', level: 3, title: ['Users, monitoring, backup and automation', 'User, নজর রাখা, backup আর নিজে নিজে চলা কাজ'],
                why: ['Good administrators hear about a fault from their own alarm, before anyone calls.', 'কারও ফোন আসার আগেই ভালো একজন administrator নিজের alarm থেকে সমস্যার কথা জেনে যান।'],
                plan: [
                { days: 3, text: ['Active Directory basics or an open directory: users, groups, policies. Remove a leaver in five minutes.', 'Active Directory বা open directory-র শুরুটা শিখুন: user, group আর policy। কেউ চাকরি ছাড়লে পাঁচ মিনিটের মধ্যে তাঁর account বন্ধ করুন।'] },
                { days: 2, text: ['Do the lab. Monitor three services. Delete every alarm that nobody would act on.', 'ল্যাবটি করুন। তিনটি service-এর ওপর নজর রাখুন। যে alarm পেয়ে কেউ কিছু করেন না, তা মুছে দিন।'] },
                { days: 3, text: ['Backups with the 3-2-1 idea and a real restore. Automate two servers with Ansible and run it twice.', '3-2-1 নিয়মে backup নিন, আর সত্যি সত্যি ফিরিয়ে এনে দেখুন। Ansible দিয়ে দুটি server বসান, আর একই কাজ দুবার চালিয়ে দেখুন।'] },
                { days: 5, text: ['Finish the final project: the school network, the server, the alarm, the backup, and the guide a stranger can use.', 'শেষ project-টি শেষ করুন: স্কুলের network, server, alarm আর backup। সঙ্গে এমন একটি guide, যা অচেনা কেউও দেখে কাজ করতে পারেন।'] }],
            build: ['The full school project with a restore video and a guide tested by someone else.', 'স্কুলের পুরো project। সঙ্গে backup ফিরিয়ে আনার video, আর এমন একটি guide যা অন্য একজন পরীক্ষা করে দেখেছেন।'],
            done: [
                ['Restore a file and prove it is right', 'File ফিরিয়ে আনতে পারেন, আর দেখাতে পারেন সেটি ঠিক আছে'],
                ['Set up a second server with no hand work', 'হাতে কিছু না করেই দ্বিতীয় server বসাতে পারেন'],
                ['Hand over a network with clear documents', 'পরিষ্কার করে লিখে network-টি অন্যকে বুঝিয়ে দিতে পারেন']],
            concepts: [
                    { name: ['Active Directory', 'Active Directory'], text: ['The Windows system that keeps users, groups and rules for a whole organisation in one place.', 'পুরো প্রতিষ্ঠানের user, group আর নিয়ম এক জায়গায় রাখার জন্য Windows-এর ব্যবস্থা।'] },
                    { name: ['Useful alarms', 'কাজে লাগে এমন alarm'], text: ['Alarm on what users feel, and wait for a few failures in a row so that one lost packet wakes nobody.', 'এমন জিনিসে alarm দিন, যা ব্যবহারকারী টের পান। আর পরপর কয়েকবার fail করলে তবেই বাজান, যাতে একটি packet হারালে কারও ঘুম না ভাঙে।'] },
                    { name: ['3-2-1 backup', '3-2-1 backup'], text: ['Three copies, on two kinds of storage, one of them somewhere else. Test the restore, not only the backup.', 'তিনটি copy রাখুন, দুই রকম storage-এ, আর একটি অন্য জায়গায়। শুধু backup নিলেই হবে না, ফিরিয়ে আনা যায় কি না তা-ও দেখুন।'] },
                    { name: ['Automation', 'Automation'], text: ['If you do a task three times, script it. Ansible repeats the same settings on a hundred machines.', 'একই কাজ তিনবার করতে হলে একটি script লিখুন। Ansible দিয়ে একশটি machine-এ একই setting বসানো যায়।'] }],
                labs: ['ping-watch'],
                practice: [{ key: 'msad', do: ['Learn domains, users and group policy.', 'Domain, user আর group policy শিখুন।'] }, { key: 'ansible', do: ['Write a playbook that pings your own machine.', 'এমন একটি playbook লিখুন, যা আপনার নিজের machine-গুলোকে ping করে।'] }, { key: 'messer', do: ['Watch the network operations videos.', 'Network চালানো নিয়ে ভিডিওগুলো দেখুন।'] }] }
        ],
        project: ['Design the network of a small school in Packet Tracer: three VLANs (lab, office, guests), one router, DHCP, and guests who can reach only the internet. Then run a Linux virtual machine with a web page, a firewall, a daily backup and one alarm. Publish the address plan, a diagram, and a one-page guide that a stranger could use to repair it.', 'Packet Tracer-এ ছোট একটি স্কুলের network বানান: তিনটি VLAN (lab, office আর guest), একটি router, DHCP, আর অতিথিরা পাবেন শুধু internet। তারপর একটি Linux virtual machine-এ একটি web পেজ, firewall, প্রতিদিনের backup আর একটি alarm চালান। Address-এর পরিকল্পনা, ছবি আর এক পেজের একটি guide প্রকাশ করুন, যা দেখে অচেনা কেউও সমস্যা ঠিক করতে পারবেন।'],
        questions: [
            { q: ['A user says “the internet is down”. What do you check, and in what order?', 'একজন বললেন “internet নেই”। কী কী দেখবেন, কোনটির পর কোনটি?'], a: ['First whether it is one person or everyone. Then from the bottom: link, own IP address, gateway, an outside IP, a name lookup, then the site itself. I stop at the first step that fails.', 'আগে জানব সমস্যা একজনের নাকি সবার। তারপর নিচ থেকে শুরু করব: cable বা Wi-Fi, নিজের IP address, gateway, বাইরের একটি IP, নাম থেকে address পাওয়া যায় কি না, শেষে সাইট। যে ধাপ প্রথম কাজ করবে না, সেখানেই থামব।'] },
            { q: ['How many usable addresses does a /27 have, and why?', 'একটি /27-এ কয়টি address ব্যবহার করা যায়, আর কেন?'], a: ['Five bits remain, so 32 addresses. One is the network and one is the broadcast, which leaves 30.', 'পাঁচ bit বাকি থাকে, তাই address ৩২টি। একটি network-এর নাম আর একটি broadcast, তাই ব্যবহার করা যায় ৩০টি।'] },
            { q: ['Two computers on the same switch cannot reach each other. Give three possible causes.', 'একই switch-এ থাকা দুটি কম্পিউটার একে অন্যকে খুঁজে পাচ্ছে না। তিনটি কারণ কী হতে পারে?'], a: ['They are in different VLANs, one has a wrong address or mask, or a firewall on one of them blocks the traffic. I would look at the VLAN of both ports first.', 'দুটি আলাদা VLAN-এ থাকতে পারে, একটির address বা mask ভুল হতে পারে, বা একটির firewall আটকে দিতে পারে। আমি আগে দেখব দুটি port কোন VLAN-এ আছে।'] },
            { q: ['A web server returns 502. Where is the problem likely to be?', 'একটি web server 502 দিচ্ছে। সমস্যা কোথায় হতে পারে?'], a: ['Network, DNS and the front web server work, because I received an answer. The app behind it is stopped, too slow or on another port, so I check that service and its log.', 'উত্তর যেহেতু এসেছে, network, DNS আর সামনের web server ঠিক আছে। পেছনের অ্যাপটি বন্ধ, খুব ধীর, বা অন্য port-এ আছে। তাই ওই service আর তার log দেখব।'] },
            { q: ['What do you do before changing a router that is in use?', 'চালু একটি router-এ কিছু বদলানোর আগে কী করবেন?'], a: ['Save the current configuration, write the exact commands and the way back, choose a quiet hour, tell the people affected, and test right after the change.', 'এখনকার setting save করব। ঠিক কোন command দেব আর কীভাবে আগের অবস্থায় ফিরব, লিখে রাখব। এমন সময় বেছে নেব যখন কাজ কম থাকে, আর যাঁদের সমস্যা হতে পারে তাঁদের জানাব। বদলানোর পরপরই পরীক্ষা করব।'] }
        ],
        labs: [
        { id: 'subnet-plan', type: 'studio', minutes: 10, title: ['Divide one network into three', 'একটি network তিন ভাগ করুন'],
                goal: ['A made-up college has the block 10.10.5.0/24, which is 256 addresses. Give the lab room for 100 devices, the office 50 and guests 20, and keep something free for next year. Each small square is one address.', 'একটি কাল্পনিক কলেজের আছে 10.10.5.0/24, মানে ২৫৬টি address। Lab-এর ১০০টি, office-এর ৫০টি আর guest-এর ২০টি device-এর জন্য জায়গা দিন, আর আগামী বছরের জন্যও কিছু ফাঁকা রাখুন। প্রতিটি ছোট ঘর একটি address।'],
                learn: ['/25 = 128 addresses, /26 = 64, /27 = 32, /28 = 16. Two are never for devices. A block may start only at a multiple of its own size.', '/25 = ১২৮টি address, /26 = ৬৪, /27 = ৩২, /28 = ১৬। দুটি address কখনো device-কে দেওয়া যায় না। আর একটি block শুরু হতে পারে শুধু নিজের মাপের গুণিতকে।'],
                controls: NETS.flatMap((n, i) => [
                    { id: n.id, label: [`${n.name[0]}: size`, `${n.name[1]}: কত বড়`], type: 'select', value: '26', options: SIZES },
                    { id: n.id + 'at', label: [`${n.name[0]}: starts at .`, `${n.name[1]}: শুরু .`], type: 'range', min: 0, max: 240, step: 8, value: i * 24 }]),
                view: (v, p) => {
                    const r = plan(v); let s = '';
                    for (let i = 0; i < 256; i++) { const x = i % 32, y = Math.floor(i / 32), n = r.used[i]; s += `<rect x="${34 + x * 12}" y="${4 + y * 21}" width="10.5" height="17" rx="2" fill="${n ? n.colour : 'var(--line)'}"/>`; }
                    for (let y = 0; y < 8; y++) s += `<text x="29" y="${17 + y * 21}" text-anchor="end" font-size="12" fill="var(--ink-soft)">.${y * 32}</text>`;
                    const cards = r.list.map(n => {
                        const problem = !n.inside ? ['runs past the end of the block', 'block-এর শেষ পেরিয়ে গেছে'] : !n.aligned ? [`a /${n.bits} cannot start at .${n.start}`, `/${n.bits} কখনো .${n.start}-এ শুরু হয় না`] : n.hosts < n.need ? [`${n.need - n.hosts} devices get no address`, `${n.need - n.hosts}টি device address পাবে না`] : null;
                        return `<li style="border-left:6px solid ${n.colour};padding:.2rem .6rem;margin:.5rem 0"><b>${p(n.name)}: 10.10.5.${n.start}/${n.bits}</b><br>${problem ? `<span style="color:var(--lab-bad);font-weight:700">✗ ${p(problem)}</span>` : `✓ ${p(['devices', 'device'])} .${n.start + 1} – .${n.end - 1} (${n.hosts}, ${p(['needs', 'লাগবে'])} ${n.need}), broadcast .${n.end}`}</li>`;
                    }).join('');
                    return `<svg viewBox="0 0 420 174" width="100%" role="img" aria-label="${p(['256 addresses as squares', '২৫৬টি address, প্রতিটি একটি ঘর'])}">${s}</svg><ul style="list-style:none;margin:0;padding:0">${cards}</ul><p style="margin:.4rem 0">${r.clash ? `<b style="color:var(--lab-bad)">✗ ${p(['Two networks share the same addresses', 'একই address দুটি network-এ পড়ে গেছে'])}</b>` : `✓ ${p(['No overlap', 'কেউ কারও ওপর পড়েনি'])}`} · ${p(['Free blocks of 32', '৩২টির ফাঁকা block'])}: ${r.free}</p>`;
                },
                tasks: [
                    { text: ['Give every network enough room for its devices', 'প্রতিটি network-কে তার সব device-এর জন্য যথেষ্ট জায়গা দিন'], hint: ['The lab needs 100. A /26 has only 62 usable addresses.', 'Lab-এ লাগবে ১০০টি। /26-এ ব্যবহার করা যায় মাত্র ৬২টি।'], check: v => plan(v).list.every(n => n.hosts >= n.need) },
                    { text: ['Place them so that none overlap and each starts at an allowed address', 'এমনভাবে বসান, যাতে কেউ কারও ওপর না পড়ে আর প্রতিটি ঠিক address থেকে শুরু হয়'], hint: ['Place the largest first, at 0. The next can start where it ends.', 'সবচেয়ে বড়টি আগে 0-তে বসান। পরেরটি শুরু করুন তার শেষ যেখানে, তার পর থেকে।'], check: v => { const r = plan(v); return r.valid && !r.clash; } },
                    { text: ['Meet all the needs and still keep a free block of 32', 'সবাইকে জায়গা দিয়েও ৩২টির একটি block ফাঁকা রাখুন'], hint: ['Guests need 20. Which is the smallest size that holds 20?', 'Guest-এর লাগবে ২০টি। সবচেয়ে ছোট কোন মাপে ২০টি ধরে?'], check: v => { const r = plan(v); return r.valid && !r.clash && r.free >= 1 && r.list.every(n => n.hosts >= n.need); } }],
                solution: { lab: '25', labat: 0, office: '26', officeat: 128, guest: '27', guestat: 192 },
                after: ['Giving each group only the size it needs is called VLSM. Placing the largest first avoids gaps. In real work, add growth: 100 devices today may be 130 next year, and a /25 holds only 126.', 'যার যতটুকু দরকার তাকে ততটুকু মাপ দেওয়াকে বলে VLSM। সবচেয়ে বড়টি আগে বসালে মাঝে ফাঁক থাকে না। আসল কাজে পরে কত বাড়তে পারে তা-ও ভাবুন। আজ ১০০টি device আছে, আগামী বছর ১৩০টি হতে পারে, অথচ /25-এ ধরে ১২৬টি।'] },
        { id: 'vlan-fix', type: 'terminal', minutes: 12, title: ['Repair a small office network', 'ছোট একটি অফিসের network ঠিক করুন'],
                goal: ['A made-up office reports two problems: Karim cannot reach Rima’s computer, and nobody has internet. You sit at the console of a practice device that is both switch and router. Tests with ping are sent from PC-Rima.', 'একটি কাল্পনিক অফিসে দুটি সমস্যা: Karim-এর কম্পিউটার Rima-র কম্পিউটারকে খুঁজে পাচ্ছে না, আর কেউই internet পাচ্ছেন না। আপনি একটি অনুশীলনের device-এর console-এ আছেন, যা একসঙ্গে switch আর router। ping যায় PC-Rima থেকে।'],
                learn: ['Look first with show, then change. configure terminal opens the settings, interface chooses a port, and the next command changes that port.', 'আগে show দিয়ে দেখুন, তারপর বদলান। configure terminal দিয়ে setting খোলে, interface দিয়ে একটি port বেছে নেন, আর পরের command-গুলো সেই port বদলায়।'],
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
                    { text: ['Read plan.txt, then list the VLANs and their ports', 'plan.txt পড়ুন, তারপর VLAN আর port-এর তালিকা দেখুন'], hint: ['cat plan.txt, then show vlan brief. Compare the two.', 'cat plan.txt, তারপর show vlan brief। দুটি মিলিয়ে দেখুন।'], check: c => /^show vlan/i.test(c.cmd) && c.out.includes('Accounts') },
                    { text: ['Put Karim’s port in the right VLAN and prove it with ping PC-Karim', 'Karim-এর port ঠিক VLAN-এ দিন, আর ping PC-Karim দিয়ে দেখান কাজ হয়েছে'], hint: ['configure terminal, interface fa0/2, switchport access vlan 10', 'configure terminal, interface fa0/2, switchport access vlan 10'], check: c => /^ping (pc-)?karim/i.test(c.cmd) && c.out.startsWith('Reply') },
                    { text: ['Find out why the internet is unreachable: ping it, then read the routes', 'Internet কেন পাওয়া যাচ্ছে না, খুঁজুন: আগে ping করুন, তারপর route পড়ুন'], hint: ['ping 192.0.2.10 and show ip route. What is “not set”?', 'ping 192.0.2.10 আর show ip route। কোনটিতে “not set” লেখা?'], check: c => /^show ip r/i.test(c.cmd) && c.history.some(h => /ping 192\.0\.2\.10/.test(h)) },
                    { text: ['Add the default route and reach 192.0.2.10', 'একটি default route যোগ করুন, যাতে 192.0.2.10-এ পৌঁছানো যায়'], hint: ['ip route 0.0.0.0 0.0.0.0 and then the address of the provider router', 'ip route 0.0.0.0 0.0.0.0, তারপর internet কোম্পানির router-এর address'], check: c => /^ping 192\.0\.2\.10/.test(c.cmd) && c.out.startsWith('Reply') },
                    { text: ['Switch off the unused port', 'যে port-টি কেউ ব্যবহার করছেন না, সেটি বন্ধ করুন'], hint: ['interface fa0/4, then shutdown', 'interface fa0/4, তারপর shutdown'], check: c => c.state.down['fa0/4'] === true && !c.state.down['fa0/1'] && !c.state.down['fa0/2'] && !c.state.down['fa0/3'] },
                    { text: ['Save everything, or a power cut will undo your work', 'সব save করুন, নইলে বিদ্যুৎ গেলে সব কাজ মুছে যাবে'], hint: ['write memory', 'write memory'], check: c => c.state.saved && c.state.route && c.state.vlan['fa0/2'] === 10 && c.state.down['fa0/4'] === true }],
                solution: ['cat plan.txt', 'show vlan brief', 'configure terminal', 'interface fa0/2', 'switchport access vlan 10', 'ping PC-Karim', 'ping 192.0.2.10', 'show ip route', 'ip route 0.0.0.0 0.0.0.0 203.0.113.1', 'ping 192.0.2.10', 'interface fa0/4', 'shutdown', 'write memory'],
                after: ['Two small faults, two different layers: a wrong VLAN is a switch problem, a missing default route is a router problem. The unused port matters too, because a visitor could plug in there.', 'ছোট দুটি ভুল, দুটি আলাদা layer-এ: ভুল VLAN হলো switch-এর সমস্যা, আর default route না থাকা router-এর। ব্যবহার না করা port-ও বন্ধ রাখা জরুরি, কারণ সেখানে যে কেউ cable লাগিয়ে দিতে পারেন।'] },
        { id: 'site-offline', type: 'terminal', minutes: 12, title: ['“The website does not open”', '“Website খুলছে না”'],
                goal: ['Mitu in the accounts room cannot open http://shop.padma.example, a made-up shop. Her colleagues can. You sit at her Linux computer. Climb from the bottom to the top and find the fault.', 'Accounts রুমের Mitu কাল্পনিক দোকান http://shop.padma.example খুলতে পারছেন না, কিন্তু অন্যরা পারছেন। আপনি তাঁর Linux কম্পিউটারে বসেছেন। নিচ থেকে ওপরে উঠে সমস্যাটি খুঁজুন।'],
                learn: ['ping tests the road, dig tests the name, curl tests the site. If an IP works but a name does not, the road is fine and DNS is the suspect.', 'ping দিয়ে পথ দেখা যায়, dig দিয়ে নাম, আর curl দিয়ে সাইট। IP দিয়ে কাজ হয় কিন্তু নাম দিয়ে হয় না, এমন হলে পথ ঠিক আছে, সমস্যা সম্ভবত DNS-এ।'],
                user: 'mitu', home: '/home/mitu',
                files: { '/etc/resolv.conf': 'nameserver 192.168.1.250\n', 'note.txt': 'From the network team (practice):\nMy PC      192.168.1.34\nGateway    192.168.1.1\nDNS server 192.168.1.53  (the old one, .250, was removed last night)\nShop       192.0.2.10\n' },
                commands: {
                    ip: a => /^r/.test(a[0] || '') ? 'default via 192.168.1.1 dev eth0\n192.168.1.0/24 dev eth0' : 'eth0: UP\n    inet 192.168.1.34/24', sed,
                    ping: (a, ctx) => { const t = a.filter(x => !x.startsWith('-') && !/^\d+$/.test(x))[0]; if (!t) return 'ping: give an address'; const dns = /nameserver 192\.168\.1\.53/.test(ctx.read('/etc/resolv.conf') || ''); const ip = DNS[t] ? (dns ? DNS[t] : null) : t; if (!/^[\d.]+$/.test(ip || '')) return `ping: ${t}: Temporary failure in name resolution`; return ['192.168.1.1', '192.168.1.53', '192.0.2.10', '192.168.1.34'].includes(ip) ? `64 bytes from ${ip}: time=2 ms\n3 packets sent, 3 received, 0% loss` : `3 packets sent, 0 received, 100% loss`; },
                    dig: (a, ctx) => { const at = a.find(x => x.startsWith('@')), name = a.find(x => /[a-z]/i.test(x) && !/^[@+-]/.test(x) && !/^(A|AAAA|MX)$/.test(x)), server = at ? at.slice(1) : (ctx.read('/etc/resolv.conf') || '').match(/nameserver ([\d.]+)/)?.[1]; if (!name) return 'dig: give a name, for example: dig @192.168.1.53 shop.padma.example'; if (server !== '192.168.1.53') return `;; communications error to ${server || 'nobody'}: timed out\n;; no servers could be reached`; return DNS[name] ? `;; ANSWER SECTION:\n${name}.  300  IN  A  ${DNS[name]}\n;; SERVER: ${server}` : `;; status: NXDOMAIN\n;; SERVER: ${server}`; },
                    curl: (a, ctx) => { const url = a.find(x => !x.startsWith('-')); if (!url) return 'curl: give an address'; const m = url.match(/^(?:https?:\/\/)?([^/]+)(\/.*)?$/), dns = /nameserver 192\.168\.1\.53/.test(ctx.read('/etc/resolv.conf') || ''); if (m[1] !== '192.0.2.10' && !(DNS[m[1]] && dns)) return `curl: (6) Could not resolve host: ${m[1]}`; const path = m[2] || '/'; const status = path === '/' ? '200 OK' : path.startsWith('/orders') ? '502 Bad Gateway' : '404 Not Found'; return `HTTP/1.1 ${status}\nServer: nginx\n${path === '/' ? '\n<h1>Padma Shop</h1> <a href="/orders">My orders</a>' : path.startsWith('/orders') ? '\nThe web server is running, but the orders app behind it did not answer.' : ''}`; }
                },
                tasks: [
                    { text: ['Check the nearest step: does the gateway answer?', 'সবচেয়ে কাছেরটি আগে দেখুন: gateway কি উত্তর দেয়?'], hint: ['cat note.txt gives its address. Then ping it.', 'cat note.txt দিলে address পাবেন। তারপর ping করুন।'], check: c => /^ping/.test(c.cmd) && /from 192\.168\.1\.1:/.test(c.out) },
                    { text: ['Can this PC reach the shop by its IP address?', 'এই PC কি শুধু IP address দিয়ে দোকানে পৌঁছাতে পারে?'], hint: ['ping 192.0.2.10', 'ping 192.0.2.10'], check: c => /^(ping|curl)/.test(c.cmd) && /192\.0\.2\.10/.test(c.cmd) && /0% loss|200 OK/.test(c.out) },
                    { text: ['Ask the correct DNS server directly for shop.padma.example', 'ঠিক DNS server-টিকে সরাসরি shop.padma.example-এর কথা জিজ্ঞেস করুন'], hint: ['dig @SERVER NAME. The right server is in note.txt.', 'dig @SERVER NAME। ঠিক server-টির address note.txt-এ আছে।'], check: c => /^dig .*@192\.168\.1\.53/.test(c.cmd) && /192\.0\.2\.10/.test(c.out) },
                    { text: ['Correct the DNS setting of this PC and open the shop by name', 'এই PC-র DNS setting ঠিক করুন, তারপর নাম দিয়ে দোকান খুলুন'], hint: ['The setting is in /etc/resolv.conf. Write the new line with echo "nameserver ..." > /etc/resolv.conf, then use curl.', 'Setting-টি আছে /etc/resolv.conf-এ। echo "nameserver ..." > /etc/resolv.conf দিয়ে নতুন লাইন লিখুন, তারপর curl দিন।'], check: c => /^curl .*shop\.padma\.example/.test(c.cmd) && /200 OK/.test(c.out) },
                    { text: ['Now /orders shows an error. Whose problem is it? Submit pc, dns or server', 'এবার /orders-এ error আসছে। সমস্যা কোথায়? pc, dns বা server লিখে submit করুন'], hint: ['curl http://shop.padma.example/orders. Did you receive an answer from the web server?', 'curl http://shop.padma.example/orders। কোনো web server থেকে কি উত্তর এসেছে?'], check: c => c.answer?.toLowerCase() === 'server' && c.history.some(h => /\/orders/.test(h)) }],
                solution: ['cat note.txt', 'ping 192.168.1.1', 'ping 192.0.2.10', 'dig @192.168.1.53 shop.padma.example', 'echo "nameserver 192.168.1.53" > /etc/resolv.conf', 'curl http://shop.padma.example', 'curl http://shop.padma.example/orders', 'submit server'],
                after: ['One PC had an old DNS server typed in by hand, which is why only Mitu was affected. DHCP would have given her the new one. The 502 belongs to the shop’s team: send them the time and the exact address. On many modern Linux systems resolv.conf is written by a service, so there you change that service.', 'একটি PC-তে হাতে পুরোনো DNS server লেখা ছিল, তাই সমস্যা হচ্ছিল শুধু Mitu-র। DHCP থাকলে নতুনটি নিজেই পেয়ে যেত। আর 502 ঠিক করবে দোকানের team। তাদের জানান ঠিক কখন আর কোন address-এ হয়েছে। এখনকার অনেক Linux-এ resolv.conf লেখে অন্য একটি service, তাই সেখানে ওই service-এর setting বদলাতে হয়।'] },
        { id: 'firewall-rules', type: 'studio', minutes: 8, title: ['Rules in the right order', 'Rule রাখুন ঠিক ক্রমে'],
                goal: ['A made-up shop has one server with a website (443), SSH (22), a database (3306) and a forgotten test page (8081). Choose four rules so that the right people get in and nobody else does.', 'একটি কাল্পনিক দোকানের একটিই server-এ আছে website (443), SSH (22), database (3306) আর সবাই ভুলে গেছেন এমন একটি test পেজ (8081)। চারটি rule এমনভাবে বেছে নিন, যাতে যাঁদের ঢোকার কথা শুধু তাঁরাই ঢুকতে পারেন।'],
                learn: ['The firewall reads from rule 1 down and stops at the first rule that fits. In this practice firewall, traffic that no rule mentions is let in.', 'Firewall ১ নম্বর rule থেকে নিচে পড়ে, আর প্রথম যেটি মেলে সেখানেই থামে। এই অনুশীলনের firewall-এ কোনো rule না মিললে ঢুকতে দেওয়া হয়।'],
                controls: [1, 2, 3, 4].map(n => ({ id: 'r' + n, label: [`Rule ${n}`, `Rule ${'১২৩৪'[n - 1]}`], type: 'select', value: n === 1 ? 'allowall' : 'none', options: Object.entries(RULES).map(([id, r]) => ({ id, text: r.text })) })),
                view: (v, p) => {
                    const rows = pass(v).map(k => { const right = k.ok === k.good; return `<tr><td style="padding:.4rem .5rem .4rem 0">${p(k.name)}<br><small style="color:var(--ink-soft)">${k.from} → ${k.port}</small></td><td style="padding:.4rem .5rem;white-space:nowrap"><b>${k.ok ? '→ ' + p(['gets in', 'ঢুকতে পারছেন']) : '✕ ' + p(['blocked', 'আটকে গেছেন'])}</b><br><small style="color:var(--ink-soft)">${k.rule ? p([`by rule ${k.rule}`, `${'১২৩৪'[k.rule - 1]} নম্বর rule`]) : p(['no rule fits', 'কোনো rule মেলেনি'])}</small></td><td style="padding:.4rem 0;font-weight:800;color:${right ? 'var(--lab-good)' : 'var(--lab-bad)'}">${right ? '✓' : '✗'}</td></tr>`; });
                    return `<table style="width:100%;border-collapse:collapse;font-size:.95rem"><thead><tr style="text-align:left"><th style="padding:0">${p(['Who knocks', 'কে আসছেন'])}</th><th style="padding:0 .5rem">${p(['Result', 'ফল'])}</th><th></th></tr></thead><tbody>${rows.map(r => r.replace('<tr>', '<tr style="border-top:1px solid var(--line)">')).join('')}</tbody></table>`;
                },
                tasks: [
                    { text: ['Replace the wide-open rule 1. Customers must still reach the shop, and your administrator (office, 10.0.5.x) must still reach SSH', '১ নম্বর rule-এ এখন সবাই ঢুকতে পারেন, সেটি বদলান। Customer যেন দোকান পান, আর administrator (অফিস, 10.0.5.x) যেন SSH পান'], hint: ['Both already work at the start. Keep them working while you tighten the rest.', 'শুরুতে দুটিই কাজ করে। বাকি সব বন্ধ করার সময় খেয়াল রাখুন, এই দুটি যেন চলতেই থাকে।'], check: v => pass(v).slice(0, 2).every(k => k.ok) && v.r1 !== 'allowall' },
                    { text: ['Strangers cannot reach SSH, the database or the test page', 'অচেনা কেউ যেন SSH, database বা test পেজে ঢুকতে না পারেন'], hint: ['Allow only what is needed, then use the last rule for everything else.', 'যা দরকার শুধু তা-ই খুলুন, তারপর শেষ rule দিয়ে বাকি সব বন্ধ করুন।'], check: v => pass(v).slice(2, 5).every(k => !k.ok) },
                    { text: ['The known attacker cannot open even the shop', 'চেনা আক্রমণকারী যেন দোকানও খুলতে না পারেন'], hint: ['His visit also fits the rule for port 443. Which rule must be read earlier?', 'তাঁর request port 443-এর rule-এর সঙ্গেও মেলে। তাহলে কোন rule-টি আগে পড়াতে হবে?'], check: v => !pass(v)[5].ok }],
                solution: { r1: 'badguy', r2: 'web', r3: 'sshoffice', r4: 'denyall' },
                after: ['Exact rules on top, “deny everything” at the bottom. Before you apply rules over SSH, be sure your own address is allowed, or you will lock yourself out of the server.', 'নির্দিষ্ট rule ওপরে, আর “বাকি সব বন্ধ” সবার নিচে। SSH দিয়ে rule বসানোর আগে দেখে নিন আপনার নিজের address খোলা আছে। নইলে নিজের server-এ নিজেই আর ঢুকতে পারবেন না।'] },
        { id: 'web-down', type: 'terminal', minutes: 15, title: ['The web server will not start', 'Web server চালু হচ্ছে না'],
                goal: ['Monday, 9 in the morning. The site of a made-up library, books.example, is down after someone “made a small change” on Friday. Bring it back, and make sure it survives a reboot.', 'সোমবার সকাল ৯টা। শুক্রবার কেউ “ছোট একটি বদল” করেছিলেন, তারপর থেকে একটি কাল্পনিক library-র সাইট books.example বন্ধ। সাইটটি চালু করুন, আর এমন ব্যবস্থা করুন যাতে reboot-এর পরও চলে।'],
                learn: ['Status, log, configuration test, repair, start. Read the message before you try anything.', 'আগে অবস্থা দেখুন, তারপর log, তারপর configuration পরীক্ষা, তারপর ঠিক করে চালু করুন। কিছু করার আগে কী লেখা আছে পড়ে নিন।'],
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
                    { text: ['Look at the state of the service nginx', 'nginx service-এর কী অবস্থা, দেখুন'], hint: ['systemctl status nginx', 'systemctl status nginx'], check: c => /systemctl/.test(c.cmd) && c.out.includes('failed. See') },
                    { text: ['Find the exact reason in its log', 'Log থেকে ঠিক কারণটি বের করুন'], hint: ['journalctl -u nginx', 'journalctl -u nginx'], check: c => /journalctl/.test(c.cmd) && /invalid port/.test(c.out) },
                    { text: ['Repair the port and pass the configuration test', 'Port ঠিক করুন, যাতে configuration পরীক্ষায় পাস করে'], hint: ["The port contains the letter O. sed -i 's/8O/80/' /etc/nginx/sites/books.conf, then nginx -t", "Port-এ শূন্যের জায়গায় O অক্ষর আছে। sed -i 's/8O/80/' /etc/nginx/sites/books.conf, তারপর nginx -t"], check: c => /nginx -t/.test(c.cmd) && /successful/.test(c.out) && /listen 80;/.test(c.read('/etc/nginx/sites/books.conf')) },
                    { text: ['It still fails. Find what fills the disk, and remove only that', 'তবু চালু হচ্ছে না। Disk কী দিয়ে ভরে গেছে খুঁজুন, আর শুধু সেটুকুই সরান'], hint: ['Start it, read the log again, then df -h and du -sh /var/log/books/*', 'চালু করুন আর log আবার পড়ুন, তারপর df -h আর du -sh /var/log/books/*'], check: c => (!c.exists('/var/log/books/debug-friday.log') || c.read('/var/log/books/debug-friday.log') === '') && c.exists('/var/log/books/access.log') },
                    { text: ['Start the service and open http://books.example', 'Service-টি চালু করুন, আর http://books.example খুলুন'], hint: ['systemctl start nginx, then curl http://books.example', 'systemctl start nginx, তারপর curl http://books.example'], check: c => /curl/.test(c.cmd) && /200 OK/.test(c.out) },
                    { text: ['Make it start by itself after a reboot', 'Reboot-এর পর যেন নিজে নিজে চালু হয়, সে ব্যবস্থা করুন'], hint: ['The status said “disabled at boot”. systemctl has a word for the opposite.', 'Status-এ লেখা ছিল “disabled at boot”। এর উল্টো শব্দটি systemctl-এর সঙ্গে দিন।'], check: c => c.state.enabled && c.state.running }],
                solution: ['systemctl status nginx', 'journalctl -u nginx', "sed -i 's/8O/80/' /etc/nginx/sites/books.conf", 'nginx -t', 'systemctl start nginx', 'journalctl -u nginx', 'df -h', 'du -sh /var/log/books/*', 'rm /var/log/books/debug-friday.log', 'systemctl start nginx', 'curl http://books.example', 'systemctl enable nginx'],
                after: ['There were two faults, and the second was hidden behind the first. Prevent both: test the configuration before every restart, rotate logs with logrotate, and set an alarm when a disk is 80% full.', 'আসলে সমস্যা ছিল দুটি, আর দ্বিতীয়টি প্রথমটির আড়ালে ছিল। দুটিই আগে থেকে ঠেকানো যায়: প্রতিবার restart-এর আগে configuration পরীক্ষা করুন, logrotate দিয়ে পুরোনো log সরান, আর disk ৮০% ভরলে যেন alarm বাজে।'] },
        { id: 'ping-watch', type: 'code', minutes: 12, title: ['Write an alarm that does not cry wolf', 'অকারণে বাজে না এমন alarm লিখুন'],
                goal: ['A made-up internet provider checks each router once a minute: true means it answered, false means it did not. Wake the engineer only for a real outage, and say when it ends.', 'একটি কাল্পনিক internet কোম্পানি প্রতি মিনিটে একটি router পরীক্ষা করে: true মানে উত্তর দিয়েছে, false মানে দেয়নি। শুধু সত্যিকারের সমস্যা হলে engineer-কে জাগান, আর সমস্যা কখন শেষ হলো তা-ও জানান।'],
                learn: ['Keep the current state and a counter. Change to DOWN after 3 failures in a row, and back to UP after 2 answers in a row. Any opposite result sets the counter to zero.', 'এখনকার অবস্থা আর একটি counter রাখুন। পরপর ৩ বার উত্তর না এলে DOWN, আর পরপর ২ বার উত্তর এলে আবার UP। উল্টো ফল এলে counter আবার শূন্য।'],
                fn: 'alarms',
                starter: "// checks: for example [true, false, false, false]\n// return a list such as [{ minute: 3, state: 'DOWN' }], minute = position in the list, from 0\n// The router starts as UP.\nfunction alarms(checks) {\n  const events = [];\n  let state = 'UP';\n  checks.forEach((answered, minute) => {\n    if (!answered) events.push({ minute, state: 'DOWN' });\n  });\n  return events;\n}\n",
                solution: "function alarms(checks) {\n  const events = [];\n  let state = 'UP', count = 0;\n  checks.forEach((answered, minute) => {\n    const against = state === 'UP' ? !answered : answered;\n    count = against ? count + 1 : 0;\n    if (count === (state === 'UP' ? 3 : 2)) {\n      state = state === 'UP' ? 'DOWN' : 'UP';\n      count = 0;\n      events.push({ minute, state });\n    }\n  });\n  return events;\n}\n",
                tests: [
                    { args: [[true, true, true, true]], want: [], label: ['All answers: no alarm', 'সব উত্তর এলে alarm নেই'] },
                    { args: [[true, false, true, false, false, true]], want: [], label: ['Single lost packets wake nobody', 'একটি-দুটি packet হারালে কাউকে জাগায় না'] },
                    { args: [[true, false, false, false, false]], want: [{ minute: 3, state: 'DOWN' }], label: ['Three in a row: one alarm, once', 'পরপর তিনবার না এলে একবারই alarm'] },
                    { args: [[false, false, false, true, true, true]], want: [{ minute: 2, state: 'DOWN' }, { minute: 4, state: 'UP' }], label: ['Two answers in a row: it is back', 'পরপর দুবার উত্তর এলে আবার ঠিক'] },
                    { args: [[false, false, false, true, false, true, false, true, true, false, false, false]], want: [{ minute: 2, state: 'DOWN' }, { minute: 8, state: 'UP' }, { minute: 11, state: 'DOWN' }], label: ['A weak link that comes and goes stays one outage', 'একবার আসে একবার যায় এমন সংযোগ একটিই সমস্যা হিসেবে থাকে'] },
                    { args: [[]], want: [], label: ['Nothing measured yet', 'এখনো একবারও পরীক্ষা হয়নি'] }],
                after: ['Real tools such as Zabbix and Nagios work this way. The price of calm is delay: with 3 checks a minute apart, you hear about an outage after about 3 minutes. Choose the numbers to match how much the service matters.', 'Zabbix আর Nagios-এর মতো আসল tool-ও এভাবেই কাজ করে। তবে এতে একটু দেরি হয়: এক মিনিট পরপর ৩ বার দেখলে খবর পাবেন প্রায় ৩ মিনিট পর। Service-টি কতটা জরুরি, তা ভেবে সংখ্যা ঠিক করুন।'] },
        { id: 'one-laptop', type: 'terminal', minutes: 25, title: ['One laptop cannot open anything', 'একটি laptop থেকে কিছুই খোলে না'],
 goal: ['In a made-up lab room every computer works except PC-7. You sit at PC-7. Go up the layers, find the wrong value and prove it.', 'একটি কাল্পনিক lab-এ সব কম্পিউটার চলে, শুধু PC-7 ছাড়া। আপনি PC-7-এর সামনে বসে আছেন। নিচ থেকে একেকটি layer দেখে ওপরে উঠুন, ভুল মানটি খুঁজুন, আর প্রমাণ দেখান।'],
 learn: ['Go up step by step: is the cable up, do I have an address, can I reach the gateway, can I reach the internet by number, do names work? The first step that fails is where the problem is.', 'সিঁড়ির মতো একেক ধাপ উঠুন: cable কি চালু? Address আছে? Gateway উত্তর দেয়? নম্বর দিয়ে internet পাওয়া যায়? নাম দিয়ে? যে ধাপে প্রথম আটকাবেন, সমস্যা সেখানেই।'],
 after: ['The gateway had one wrong digit. Local computers answered, so “the network works” was half true. Going in order found it in five commands.', 'Gateway-তে একটি অঙ্ক ভুল ছিল। কাছের কম্পিউটার উত্তর দিচ্ছিল, তাই “network তো চলছে” কথাটি অর্ধেক সত্যি ছিল। একটি ক্রম ধরে দেখায় পাঁচটি command-এই পাওয়া গেল।'],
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
 { text: ['Is the cable up, and does PC-7 have an address in the room’s network?', 'Cable কি চালু? আর PC-7-এর address কি এই ঘরের network-এর?'], hint: ['ip addr shows both. room.txt says which addresses are right.', 'ip addr দিলে দুটিই দেখা যায়। কোন address ঠিক, room.txt-এ লেখা আছে।'], check: ctx => ctx.cmd.startsWith('ip ') && /inet 192\.168\.20\.37/.test(ctx.out) },
 { text: ['Reach the teacher’s computer, to prove that the local network works.', 'শিক্ষকের কম্পিউটারে পৌঁছান, তাহলে বোঝা যাবে কাছের network চলছে।'], hint: ['Its address is in room.txt.', 'তার address room.txt-এ আছে।'], check: ctx => ctx.cmd.startsWith('ping ') && ctx.args.includes('192.168.20.10') && /1 received/.test(ctx.out) },
 { text: ['Show that the internet address 203.0.113.8 cannot be reached.', 'দেখান যে internet-এর address 203.0.113.8-এ পৌঁছানো যাচ্ছে না।'], hint: ['ping the number, not a name. That leaves DNS out of it.', 'নাম নয়, নম্বর দিয়ে ping করুন। তাহলে বোঝা যাবে সমস্যা DNS-এ নয়।'], check: ctx => ctx.cmd.startsWith('ping ') && ctx.args.includes('203.0.113.8') && /100% packet loss/.test(ctx.out) },
 { text: ['Find the wrong value and submit it, for example: submit 10.0.0.1', 'ভুল মানটি খুঁজে submit করুন, যেমন: submit 10.0.0.1'], hint: ['Compare ip route with ip neigh. Which address never answers?', 'ip route আর ip neigh মিলিয়ে দেখুন। কোন address কখনো উত্তর দেয় না?'], check: ctx => ctx.answer === '192.168.20.100' },
 { text: ['The teacher agrees. Set the gateway that answers, then reach news.example.', 'শিক্ষক অনুমতি দিয়েছেন। যে gateway উত্তর দেয় সেটি বসান, তারপর news.example-এ পৌঁছান।'], hint: ['ip route replace default via and the router’s address. A router often has the first address.', 'ip route replace default via, তারপর router-এর address। Router সাধারণত প্রথম address-টিই নেয়।'], check: ctx => ctx.cmd.startsWith('ping ') && ctx.args.includes('news.example') && /1 received/.test(ctx.out) }],
 solution: ['cat room.txt', 'ip addr', 'ping -c 1 192.168.20.10', 'ping -c 1 203.0.113.8', 'ip route', 'ip neigh', 'submit 192.168.20.100', 'ip route replace default via 192.168.20.1', 'ping -c 1 news.example'] },
        { id: 'route-choice', type: 'code', minutes: 45, title: ['Think like a router', 'Router-এর মতো করে ভাবুন'],
 goal: ['A made-up company router has several routes that match the same address. Write how it chooses, and find routes that can never be used.', 'একটি কাল্পনিক অফিসের router-এ একই address-এর জন্য কয়েকটি route মেলে। Router কীভাবে একটি বেছে নেয়, লিখুন। আর কোন route কখনো কাজে লাগে না, খুঁজে বের করুন।'],
 learn: ['Turn an address into one 32-bit number. A route matches if the first prefix bits are equal. The longest matching prefix wins, whatever the order of the list. With equal length the lowest metric wins.', 'Address-কে ৩২ bit-এর একটি সংখ্যা বানান। Prefix যত, শুরুর তত bit এক হলে route-টি মেলে। তালিকায় কোনটি আগে আছে তাতে কিছু আসে যায় না, সবচেয়ে লম্বা prefix-টিই নেওয়া হয়। Prefix সমান হলে যার metric ছোট, সেটি।'],
 after: ['This is why one wrong /32 can steal the traffic of a single server while everything else works. Look for the longest match first.', 'এ জন্যই ভুল একটি /32 শুধু একটি server-এর traffic অন্য দিকে নিয়ে যেতে পারে, আর বাকি সব ঠিক দেখায়। সমস্যা খুঁজতে আগে দেখুন সবচেয়ে লম্বা কোনটি মিলেছে।'],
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
 { args: [[{ net: '0.0.0.0/0', via: 'internet', metric: 1 }, { net: '10.1.0.0/16', via: 'office', metric: 1 }], ['10.1.2.3', '8.8.8.8']], want: { via: ['office', 'internet'], unused: [] }, label: ['The default route takes only what is left', 'বাকিগুলো না মিললে তবেই default route'] },
 { args: [[{ net: '10.1.0.0/16', via: 'office', metric: 1 }, { net: '10.1.5.0/24', via: 'lab', metric: 9 }, { net: '10.1.5.77/32', via: 'trap', metric: 9 }], ['10.1.5.4', '10.1.5.77', '10.2.0.1']], want: { via: ['lab', 'trap', null], unused: [] }, label: ['Longer beats cheaper; no match means no route', 'সস্তার আগে লম্বা prefix, আর কিছু না মিললে route নেই'] },
 { args: [[{ net: '192.168.4.0/22', via: 'a', metric: 5 }, { net: '192.168.4.0/22', via: 'b', metric: 2 }], ['192.168.7.255', '192.168.8.0']], want: { via: ['b', null], unused: ['192.168.4.0/22 a'] }, label: ['/22 ends inside a byte: 4 to 7', '/22 একটি byte-এর মাঝখানে শেষ হয়: ৪ থেকে ৭'] },
 { args: [[{ net: '10.1.9.9/16', via: 'old', metric: 7 }, { net: '10.1.0.0/16', via: 'new', metric: 3 }, { net: '200.0.0.0/8', via: 'far', metric: 1 }], ['10.1.0.1', '200.1.1.1']], want: { via: ['new', 'far'], unused: ['10.1.9.9/16 old'] }, label: ['The same network written in two ways, and a number above 127', 'একই network দুইভাবে লেখা, আর ১২৭-এর চেয়ে বড় সংখ্যা'] }] }
    ]
    });
}
