// Lessons of the networking and systems sector. Format: careers/sector-lessons.js.
SectorLessons.add('networking', {
    'how-data-moves': [
        { id: 'layers', title: ['Five layers, like a letter in envelopes', 'পাঁচটি স্তর, খামের ভেতর চিঠির মতো'], min: 20,
            idea: [
                ['Your message is a letter. The app writes it. TCP puts it in a numbered envelope, so that nothing gets lost. IP writes the address of the city and house on the next one. Ethernet or Wi-Fi adds the name of the next post office. At the bottom, cables and radio carry the signals.', 'আপনার বার্তাটি একটি চিঠি। অ্যাপ সেটি লেখে। TCP নম্বর দেওয়া খামে ভরে, যেন কিছু না হারায়। IP পরের খামে শহর আর বাড়ির ঠিকানা লেখে। Ethernet বা Wi-Fi তার ওপর লেখে পাশের ডাকঘরের নাম। আর সবার নিচে তার বা বেতার সংকেত বয়ে নিয়ে যায়।'],
                ['On the other side the envelopes are opened in the reverse order. The use of all this: each layer relies on the one below. When the cable is out, no setting in the browser helps. So search for faults from the bottom to the top. You will need this order your whole working life.', 'ওপাশে খামগুলো খোলা হয় উল্টো ক্রমে। এসব জেনে লাভ কী? প্রতিটি স্তর তার নিচেরটির ওপর দাঁড়িয়ে আছে। তার খুলে গেলে ব্রাউজারের কোনো সেটিংয়েই কাজ হবে না। তাই সমস্যা খুঁজুন নিচ থেকে ওপরে। এই ক্রমটি সারা কর্মজীবনেই আপনার কাজে লাগবে।'],
            ],
            example: { code: `Layer          Adds                     Typical fault
5 app          HTTP, DNS                wrong password, 500
4 transport    port, number (TCP)       port blocked
3 network      IP address               wrong gateway
2 link         MAC address              wrong VLAN, wrong Wi-Fi
1 physical     signal                   cable out, no radio

OSI has 7 layers: there layer 5 is split into three.`,
                note: ['When people at work say "a layer 2 problem", they mean the second line from below.', 'কাজের জায়গায় কেউ “layer 2-এর সমস্যা” বললে নিচ থেকে দ্বিতীয় লাইনটির কথা বোঝান।'] },
            mistakes: [['Reinstalling the browser while the Wi-Fi is off.', 'Wi-Fi বন্ধ, অথচ ব্রাউজার আবার ইনস্টল করা।'], ['Learning the names by heart without knowing a fault for each.', 'প্রতিটি স্তরের একটি সমস্যাও না জেনে শুধু নাম মুখস্থ করা।']],
            task: ['Open Wireshark, load a page, and click on one packet. Find the envelopes in it and write what each one contains.', 'Wireshark খুলে একটি পেজ আনুন, আর একটি packet-এ ক্লিক করুন। তার ভেতরের খামগুলো খুঁজে বের করুন, কোনটিতে কী আছে লিখুন।'], link: 'thmnet',
            quiz: [
                { q: ['Where do you begin to search for a fault?', 'সমস্যা খোঁজা কোথা থেকে শুরু করবেন?'], right: ['At the bottom, with the cable or Wi-Fi', 'নিচ থেকে, তার বা Wi-Fi দিয়ে'], wrong: [['At the top, in the app', 'ওপর থেকে, অ্যাপে'], ['Anywhere', 'যেকোনো জায়গা থেকে']], why: ['Everything above needs the layers below.', 'ওপরের সবকিছুই নিচের স্তরের ওপর নির্ভর করে।'] },
                { q: ['Which layer uses IP addresses?', 'IP address কোন স্তরে কাজ করে?'], right: ['The network layer', 'Network স্তরে'], wrong: [['The physical layer', 'Physical স্তরে'], ['The app', 'অ্যাপের স্তরে']], why: ['It finds the way between networks.', 'এক নেটওয়ার্ক থেকে আরেকটিতে যাওয়ার পথ এটিই খোঁজে।'] },
            ] },
        { id: 'mac-ip-arp', title: ['Name and address: MAC and IP', 'নাম আর ঠিকানা: MAC ও IP'], min: 20,
            idea: [
                ['The MAC address is set in the network card and works only inside the local network. The IP address depends on where you are, like the address of a flat, and works across the world. When you carry your laptop from home to the café, the IP changes. The MAC could stay, but phones today often use a random one for each Wi-Fi.', 'MAC address থাকে network card-এ, আর কাজ করে শুধু নিজের local নেটওয়ার্কে। IP address নির্ভর করে আপনি কোথায় আছেন তার ওপর, বাসার ঠিকানার মতো, আর সারা পৃথিবীতে কাজ করে। ল্যাপটপ নিয়ে বাসা থেকে ক্যাফেতে গেলে IP বদলে যায়। MAC একই থাকতে পারে, তবে এখনকার ফোন প্রায়ই প্রতিটি Wi-Fi-এ আলাদা এলোমেলো MAC ব্যবহার করে।'],
                ['To send something nearby, a computer needs the MAC. So it calls out: "Who has 192.168.1.1?" That is ARP, and the answer is remembered for some minutes. If the target is far away, it asks for the MAC of the gateway instead. On the way the IP addresses stay, while the MAC addresses change at each router.', 'কাছের কোনো যন্ত্রে কিছু পাঠাতে কম্পিউটারের MAC জানা দরকার। তাই সে ডাক দেয়: “192.168.1.1 কার?” এটিই ARP, আর উত্তরটি কয়েক মিনিট মনে রাখা হয়। গন্তব্য দূরে হলে সে চায় gateway-র MAC। পথে IP address একই থাকে, কিন্তু প্রতিটি router-এ MAC address বদলে যায়।'],
            ],
            example: { code: `Laptop 192.168.1.20  ->  site 203.0.113.10

ARP:  Who has 192.168.1.1?   aa:bb:cc:00:00:01 (router)

in your home       to MAC of the router   to IP 203.0.113.10
at the provider    to MAC of the next     to IP 203.0.113.10
at the goal        to MAC of the server   to IP 203.0.113.10

$ ip neigh          (Windows: arp -a)`,
                note: ['The middle column changes at each hop. That is why no site sees your MAC address.', 'মাঝের কলামটি প্রতি ধাপে বদলায়। এ কারণেই কোনো ওয়েবসাইট আপনার MAC address দেখতে পায় না।'] },
            mistakes: [['Using a list of MAC addresses as the only protection of a Wi-Fi. They are easy to copy.', 'Wi-Fi বাঁচাতে শুধু MAC address-এর তালিকার ওপর ভরসা করা। এগুলো সহজেই নকল করা যায়।'], ['Giving two devices the same fixed IP. Both then fail now and then.', 'দুটি যন্ত্রে একই স্থির IP দেওয়া। তখন দুটিই মাঝে মাঝে কাজ করে না।']],
            task: ['Print the ARP list of your computer. Which entry is your router, and which devices of your home do you recognise?', 'নিজের কম্পিউটারের ARP তালিকা দেখুন। কোনটি আপনার router, আর বাসার কোন কোন যন্ত্র চিনতে পারলেন?'], link: 'thmintro',
            quiz: [
                { q: ['You take your laptop to another network. What surely changes?', 'ল্যাপটপ নিয়ে অন্য নেটওয়ার্কে গেলেন। কোনটি নিশ্চয়ই বদলাবে?'], right: ['The IP address it was given', 'পাওয়া IP address'], wrong: [['The serial number', 'Serial number'], ['The size of the disk', 'ডিস্কের মাপ']], why: ['It belongs to the place, not to the device.', 'এটি জায়গার ঠিকানা, যন্ত্রের নয়।'] },
                { q: ['The target is in another country. Whose MAC does your laptop ask for?', 'গন্তব্য অন্য দেশে। ল্যাপটপ কার MAC জানতে চাইবে?'], right: ['The gateway', 'Gateway-র'], wrong: [['The target server', 'গন্তব্যের সার্ভারের'], ['Nobody', 'কারও না']], why: ['MAC addresses work only in the local network.', 'MAC address কাজ করে শুধু local নেটওয়ার্কে।'] },
            ] },
        { id: 'dhcp', title: ['Four messages until you have an address', 'চারটি বার্তায় একটি ঠিকানা পাওয়া'], min: 15,
            idea: [
                ['A new device knows nothing. It shouts: "Is there someone who gives out addresses?" (Discover). A server answers: "You could have .57" (Offer). The device says: "I take it" (Request). The server confirms (Acknowledge). With the address come the mask, the gateway and the DNS server, for a limited time, the lease.', 'নতুন একটি যন্ত্র কিছুই জানে না। সে ডাক দেয়: “ঠিকানা দেন এমন কেউ আছেন?” (Discover)। একটি সার্ভার বলে: “তুমি .57 নিতে পারো” (Offer)। যন্ত্রটি বলে: “আমি এটিই নিলাম” (Request)। সার্ভার নিশ্চিত করে (Acknowledge)। ঠিকানার সঙ্গে আসে mask, gateway আর DNS সার্ভার, নির্দিষ্ট একটি সময়ের জন্য, যাকে বলে lease।'],
                ['Two faults are worth knowing. An address that begins with 169.254 means: nobody answered, the device invented one. And if somebody plugs their own home router into the office, a second server gives out wrong gateways. Then some people have internet and others do not.', 'দুটি সমস্যা চিনে রাখা ভালো। ঠিকানা 169.254 দিয়ে শুরু হলে বুঝবেন, কেউ উত্তর দেয়নি, যন্ত্রটি নিজেই একটি বানিয়ে নিয়েছে। আবার কেউ বাসার router এনে অফিসে লাগালে দ্বিতীয় একটি সার্ভার ভুল gateway বিলি করতে থাকে। তখন কারও ইন্টারনেট থাকে, কারও থাকে না।'],
            ],
            example: { code: `Good                          Nobody answered
IPv4      192.168.1.57        169.254.83.12
Mask      255.255.255.0       255.255.0.0
Gateway   192.168.1.1         (empty)
DNS       192.168.1.1         (empty)

$ ipconfig /all               Windows
$ ip addr ; ip route          Linux`,
                note: ['169.254 sends you straight to cable, Wi-Fi, VLAN or the DHCP server.', '169.254 দেখলে সোজা দেখুন তার, Wi-Fi, VLAN বা DHCP সার্ভার।'] },
            mistakes: [['Giving a printer a changing address. Tomorrow nobody finds it.', 'প্রিন্টারে বদলাতে থাকা ঠিকানা রাখা। কাল আর কেউ সেটি খুঁজে পাবেন না।'], ['Making a pool of 50 addresses for 80 phones.', '৮০টি ফোনের জন্য মাত্র ৫০টি ঠিকানা রাখা।']],
            task: ['Release and renew the address of your computer while Wireshark is running. Find the four messages.', 'Wireshark চালু রেখে নিজের কম্পিউটারের ঠিকানা ছেড়ে আবার নিন। চারটি বার্তাই খুঁজে বের করুন।'], link: 'tracer',
            quiz: [
                { q: ['A laptop has 169.254.10.4. What does it mean?', 'একটি ল্যাপটপের ঠিকানা 169.254.10.4। এর মানে কী?'], right: ['No DHCP server answered', 'কোনো DHCP সার্ভার উত্তর দেয়নি'], wrong: [['The internet is fast', 'ইন্টারনেট দ্রুত'], ['It is a server', 'এটি একটি সার্ভার']], why: ['The laptop gave this address to itself.', 'ল্যাপটপ নিজেই নিজেকে এই ঠিকানা দিয়েছে।'] },
                { q: ['What comes second in the four messages?', 'চারটি বার্তার দ্বিতীয়টি কী?'], right: 'Offer', wrong: ['Request', 'Acknowledge'], why: ['Discover, Offer, Request, Acknowledge.', 'ক্রমটি হলো Discover, Offer, Request, Acknowledge।'] },
            ] },
        { id: 'tcp-or-udp', title: ['TCP or UDP: registered letter or a call across the street', 'TCP নাকি UDP: রেজিস্ট্রি চিঠি, নাকি রাস্তার ওপারে ডাক'], min: 20,
            idea: [
                ['TCP numbers everything, waits for confirmation and sends lost parts again. So a file arrives complete, even over a bad line. The price is waiting. UDP just sends. If a piece is lost, it is lost. In a phone call that is right: a word that arrives two seconds late is worse than one that is missing.', 'TCP সবকিছুতে নম্বর দেয়, পৌঁছেছে কি না জানার অপেক্ষা করে, আর হারানো অংশ আবার পাঠায়। তাই খারাপ লাইনেও ফাইল পুরোটা পৌঁছায়। এর দাম হলো অপেক্ষা। UDP শুধু পাঠিয়ে দেয়। কোনো টুকরো হারালে হারাল। ফোনে কথা বলার সময় এটিই ঠিক: দুই সেকেন্ড দেরিতে আসা একটি শব্দ, না আসা শব্দের চেয়েও খারাপ।'],
                ['Today the border is softer. HTTP/3 runs over QUIC, which uses UDP underneath and does the counting itself, so that one lost piece does not stop all others. For your work remember: a firewall that lets TCP 443 through but not UDP 443 makes pages work, only a little slower.', 'এখন সীমাটি এত কড়া নয়। HTTP/3 চলে QUIC দিয়ে, যা নিচে UDP ব্যবহার করে আর গোনার কাজটি নিজেই করে, তাই একটি টুকরো হারালে বাকিগুলো থেমে থাকে না। কাজের জন্য মনে রাখুন: firewall যদি TCP 443 ছাড়ে কিন্তু UDP 443 আটকায়, পেজ তবু চলবে, শুধু একটু ধীরে।'],
            ],
            example: { code: `Use                     Choice   Why
download, email, SSH    TCP      nothing may be missing
video call, game        UDP      late is worse than missing
DNS question            UDP      one short question (TCP if long)
web page                TCP, or QUIC over UDP

TCP:  1 2 3 _ 5   "3 arrived, 4 is missing"   4
UDP:  1 2 3 _ 5   goes on`,
                note: ['In a video call you see the missing 4 as a short flicker, and the talk goes on.', 'ভিডিও কলে হারানো 4 নম্বরটি দেখা যায় ছোট একটি ঝিলিক হিসেবে, আর কথা চলতেই থাকে।'] },
            mistakes: [['Saying "UDP is bad because it loses data".', '“UDP খারাপ, কারণ তথ্য হারায়” বলা।'], ['Opening only TCP for a service that needs UDP, such as WireGuard.', 'WireGuard-এর মতো UDP লাগে এমন সেবার জন্য শুধু TCP খোলা।']],
            task: ['Record a video call and a download in Wireshark. Which protocol does each use, and how many packets were sent again in the download?', 'Wireshark-এ একটি ভিডিও কল আর একটি ডাউনলোড রেকর্ড করুন। কোনটি কোন protocol ব্যবহার করে, আর ডাউনলোডে কয়টি packet আবার পাঠাতে হয়েছে?'], link: 'shark',
            quiz: [
                { q: ['Which fits a video call?', 'ভিডিও কলে কোনটি মানায়?'], right: 'UDP', wrong: ['TCP', 'ARP'], why: ['It is better to lose a moment than to wait for it.', 'অপেক্ষা করার চেয়ে এক মুহূর্ত হারানো ভালো।'] },
                { q: ['What does TCP do when a piece is lost?', 'একটি টুকরো হারালে TCP কী করে?'], right: ['It sends it again', 'আবার পাঠায়'], wrong: [['It ignores it', 'পাত্তা দেয় না'], ['It ends the program', 'প্রোগ্রাম বন্ধ করে দেয়']], why: ['That is why files arrive complete.', 'তাই ফাইল পুরোটা পৌঁছায়।'] },
            ] },
    ],
    addressing: [
        { id: 'prefix', title: ['What /24 and /26 really say', '/24 আর /26 আসলে কী বলে'], min: 25,
            idea: [
                ['An IPv4 address has 32 bits. The number after the slash says how many of them name the network; the rest counts the devices. /24 leaves 8 bits, so 256 addresses. Each step up halves: /25 has 128, /26 has 64, /27 has 32. Learn this short row, and you can do most tasks in your head.', 'একটি IPv4 address-এ ৩২টি bit থাকে। Slash-এর পরের সংখ্যাটি বলে, তার কয়টি নেটওয়ার্কের নাম। বাকিগুলো দিয়ে যন্ত্র গোনা হয়। /24 হলে থাকে ৮ bit, মানে ২৫৬টি ঠিকানা। প্রতি ধাপে অর্ধেক হয়: /25-এ ১২৮, /26-এ ৬৪, /27-এ ৩২। এই ছোট সারিটি শিখে নিলে বেশির ভাগ হিসাব মনে মনেই হয়।'],
                ['Two addresses in each network are taken: the first names the network, the last calls everyone, the broadcast. A /26 therefore has 62 for devices. To find the network of an address, count in blocks: with /26 the blocks begin at 0, 64, 128 and 192. The address .77 lies in the block from 64 to 127.', 'প্রতি নেটওয়ার্কে দুটি ঠিকানা আগে থেকেই নেওয়া: প্রথমটি নেটওয়ার্কের নাম, শেষটি সবাইকে ডাকার জন্য, মানে broadcast। তাই /26-এ যন্ত্রের জন্য থাকে ৬২টি। কোনো ঠিকানা কোন নেটওয়ার্কের, তা বের করতে ব্লক ধরে গুনুন: /26 হলে ব্লক শুরু হয় 0, 64, 128 আর 192-তে। .77 পড়ে 64 থেকে 127-এর ব্লকে।'],
            ],
            example: { code: `192.168.10.77/26

block size   64           (256 - 192)
blocks       0  64  128  192
network      192.168.10.64
first host   192.168.10.65
last host    192.168.10.126
broadcast    192.168.10.127
mask         255.255.255.192      62 hosts`,
                note: ['Check yourself: 126 - 65 + 1 = 62.', 'নিজেই মিলিয়ে নিন: 126 - 65 + 1 = 62।'] },
            mistakes: [['Giving a device the first or the last address of its block.', 'যন্ত্রে ব্লকের প্রথম বা শেষ ঠিকানাটি দেওয়া।'], ['Thinking a bigger number after the slash means a bigger network.', 'Slash-এর পরের সংখ্যা বড় মানেই নেটওয়ার্ক বড়, এমন ভাবা।']],
            task: ['Find network, first, last and broadcast for 10.0.0.200/27, 172.16.5.9/25 and 192.168.1.130/28 on paper. Then check with a calculator.', '10.0.0.200/27, 172.16.5.9/25 আর 192.168.1.130/28-এর নেটওয়ার্ক, প্রথম, শেষ আর broadcast কাগজে বের করুন। তারপর ক্যালকুলেটরে মেলান।'], link: 'ipquiz',
            quiz: [
                { q: ['How many devices fit into a /27?', '/27-এ কয়টি যন্ত্র বসানো যায়?'], right: '30', wrong: ['32', '62'], why: ['32 addresses minus the first and the last.', '৩২টি ঠিকানা থেকে প্রথম আর শেষটি বাদ।'] },
                { q: ['In which network is 192.168.1.130/26?', '192.168.1.130/26 কোন নেটওয়ার্কে পড়ে?'], right: '192.168.1.128', wrong: ['192.168.1.64', '192.168.1.130'], why: ['The blocks begin at 0, 64, 128 and 192.', 'ব্লক শুরু হয় 0, 64, 128 আর 192-তে।'] },
            ] },
        { id: 'plan-subnets', title: ['Cut an office into subnets', 'একটি অফিসকে subnet-এ ভাগ করুন'], min: 30,
            idea: [
                ['Why cut at all? So that guests cannot reach the salaries, so that a noisy device disturbs only its own group, and so that rules are short: "staff may reach servers, guests may not". A plan starts with people and things, not with numbers.', 'ভাগ করবেন কেন? যেন অতিথিরা বেতনের হিসাবে পৌঁছাতে না পারেন, একটি গোলমেলে যন্ত্র শুধু নিজের দলকেই জ্বালায়, আর নিয়মগুলো ছোট হয়: “কর্মীরা সার্ভারে যেতে পারবেন, অতিথিরা নয়”। পরিকল্পনা শুরু হয় মানুষ আর যন্ত্র দিয়ে, সংখ্যা দিয়ে নয়।'],
                ['Count the devices per group and add room to grow, about half again. Choose the smallest block that fits. Give out the biggest first, then the smaller ones behind it, or blocks will overlap. And leave gaps: an address plan lives for ten years, and changing it later hurts.', 'প্রতি দলে কয়টি যন্ত্র গুনুন, আর বাড়ার জন্য প্রায় অর্ধেক বাড়তি রাখুন। যেটিতে ধরে, এমন সবচেয়ে ছোট ব্লক নিন। আগে সবচেয়ে বড়টি বসান, তারপর একে একে ছোটগুলো, নইলে ব্লক একটির ওপর আরেকটি পড়ে যায়। ফাঁকাও রাখুন: ঠিকানার পরিকল্পনা দশ বছর চলে, আর পরে বদলানো খুব কষ্টের।'],
            ],
            example: { code: `Office gets 10.20.0.0/24
Group     now  with room   block   network            hosts
staff      60      90      /25     10.20.0.0/25        126
guests     30      45      /26     10.20.0.128/26       62
servers     8      12      /28     10.20.0.192/28       14
cameras     6       9      /28     10.20.0.208/28       14
free                               10.20.0.224/27`,
                note: ['Servers and cameras have 14 places each. With 12 and 9 planned, both fit.', 'সার্ভার আর ক্যামেরার জন্য ১৪টি করে জায়গা। লাগবে ১২ আর ৯, তাই দুটিই ধরে।'] },
            mistakes: [['Placing the small blocks first and finding no room for the big one.', 'ছোট ব্লকগুলো আগে বসিয়ে বড়টির জায়গা না পাওয়া।'], ['Using 192.168.1.0/24 for the office. Every home has it, and the VPN gets confused.', 'অফিসে 192.168.1.0/24 ব্যবহার করা। সব বাসাতেই এটি থাকে, তাই VPN গুলিয়ে ফেলে।']],
            task: ['Plan a school: 180 students, 25 teachers, 10 servers, 40 cameras. Choose the main block, cut it, and draw the result.', 'একটি স্কুলের পরিকল্পনা করুন: ১৮০ জন শিক্ষার্থী, ২৫ জন শিক্ষক, ১০টি সার্ভার, ৪০টি ক্যামেরা। বড় ব্লকটি ঠিক করুন, ভাগ করুন, আর ফলটি এঁকে দেখান।'], link: 'nacsub',
            quiz: [
                { q: ['You need room for 50 devices. What is the smallest block?', '৫০টি যন্ত্রের জায়গা দরকার। সবচেয়ে ছোট কোন ব্লক?'], right: '/26', wrong: ['/27', '/24'], why: ['/26 has 62 places, /27 only 30.', '/26-এ ৬২টি জায়গা, /27-এ মাত্র ৩০টি।'] },
                { q: ['Which block do you place first?', 'কোন ব্লকটি আগে বসাবেন?'], right: ['The biggest', 'সবচেয়ে বড়টি'], wrong: [['The smallest', 'সবচেয়ে ছোটটি'], ['The one for guests', 'অতিথিদেরটি']], why: ['Then the small ones fit neatly behind it.', 'তাহলে ছোটগুলো তার পেছনে সুন্দর বসে যায়।'] },
            ] },
        { id: 'nat-ipv6', title: ['One address for the whole house, and the way out: IPv6', 'পুরো বাসার জন্য এক ঠিকানা, আর তার সমাধান IPv6'], min: 25,
            idea: [
                ['There are about 4.3 billion IPv4 addresses, too few for everyone. So homes use private ones (10.x, 172.16 to 172.31, 192.168.x), and the router replaces them on the way out with its single public one. It remembers in a table which answer belongs to whom. That is NAT. Many providers do it a second time, and then nobody can reach you from outside.', 'IPv4 address আছে প্রায় ৪৩০ কোটি, সবার জন্য তা কম। তাই বাসায় ব্যবহার হয় ব্যক্তিগত ঠিকানা (10.x, 172.16 থেকে 172.31, 192.168.x), আর router বাইরে যাওয়ার সময় সেগুলো বদলে নিজের একটিমাত্র public ঠিকানা বসায়। কোন উত্তর কার, তা একটি টেবিলে মনে রাখে। এটিই NAT। অনেক ইন্টারনেট কোম্পানি এটি আরও একবার করে, তখন বাইরে থেকে কেউ আপনার কাছে পৌঁছাতে পারে না।'],
                ['IPv6 has 128 bits, so each device can have its own public address. It is written in groups of hex digits, and one row of zeros may be shortened to two colons. A normal network is always a /64, so there is no calculating of hosts. But no NAT does not mean no protection: the firewall must still block what nobody asked for.', 'IPv6-এ ১২৮টি bit, তাই প্রতিটি যন্ত্রই নিজের public ঠিকানা পেতে পারে। এটি লেখা হয় hex অঙ্কের দলে, আর শূন্যের একটি সারি দুটি কোলন দিয়ে ছোট করা যায়। সাধারণ নেটওয়ার্ক সব সময় /64, তাই যন্ত্র গোনার হিসাব লাগে না। তবে NAT নেই মানে সুরক্ষা নেই, তা নয়: না চাওয়া সবকিছু firewall-কে তবু আটকাতে হবে।'],
            ],
            example: { code: `NAT table of a home router
inside                  outside                 to
192.168.1.20:51000      203.0.113.7:40001       site :443
192.168.1.35:51000      203.0.113.7:40002       site :443

IPv6, long and short
2001:0db8:0000:0000:0000:0000:0000:0042
2001:db8::42

fe80::...   only for the local cable, every device has one`,
                note: ['Both laptops use port 51000. The router keeps them apart by its own port numbers.', 'দুটি ল্যাপটপই 51000 port ব্যবহার করছে। Router নিজের port নম্বর দিয়ে এদের আলাদা রাখে।'] },
            mistakes: [['Calling NAT a firewall. It hides, it does not check.', 'NAT-কে firewall বলা। এটি আড়াল করে, যাচাই করে না।'], ['Shortening zeros twice in one address: 2001::5::1 is not allowed.', 'এক ঠিকানায় দুবার শূন্য ছোট করা: 2001::5::1 লেখা যায় না।']],
            task: ['Find out if your home has IPv6 and if your provider uses a second NAT: compare the address in your router with the one a website shows.', 'আপনার বাসায় IPv6 আছে কি না, আর কোম্পানি দ্বিতীয়বার NAT করে কি না বের করুন: router-এর ভেতরে দেখানো ঠিকানা আর ওয়েবসাইটে দেখানো ঠিকানা মেলান।'], link: 'nactrouble',
            quiz: [
                { q: ['Which address is private?', 'কোনটি ব্যক্তিগত ঠিকানা?'], right: '172.20.1.5', wrong: ['172.40.1.5', '8.8.4.4'], why: ['172.16 to 172.31 is private, 172.40 is not.', '172.16 থেকে 172.31 ব্যক্তিগত, 172.40 নয়।'] },
                { q: ['How do you shorten 2001:db8:0:0:0:0:0:7?', '2001:db8:0:0:0:0:0:7 ছোট করে কীভাবে লেখে?'], right: '2001:db8::7', wrong: ['2001:db8:7', '2001::db8::7'], why: ['Two colons stand for one row of zeros.', 'দুটি কোলন শূন্যের একটি সারির জায়গা নেয়।'] },
            ] },
    ],
    'switching-routing': [
        { id: 'switch-learns', title: ['How a switch learns, and how a loop kills it', 'Switch কীভাবে শেখে, আর loop কীভাবে তাকে শেষ করে'], min: 25,
            idea: [
                ['A switch reads the sender of each frame and notes: this MAC lives on port 3. Next time it sends only there. If it does not know the target, it sends to all ports and learns from the answer. So a new switch works without any settings.', 'Switch প্রতিটি frame-এর প্রেরক দেখে আর লিখে রাখে: এই MAC আছে ৩ নম্বর port-এ। পরের বার শুধু সেখানেই পাঠায়। গন্তব্য না চিনলে সব port-এ পাঠায়, আর উত্তর দেখে শিখে নেয়। তাই নতুন switch কোনো সেটিং ছাড়াই চলে।'],
                ['Now connect two switches with two cables. A call to everybody goes over one, comes back over the other, and circles for ever, because Ethernet frames have no counter that ends them. In seconds the whole network stands still. Spanning Tree prevents this by blocking one cable until it is needed. Never turn it off to "make it faster".', 'এবার দুটি switch দুটি তার দিয়ে জুড়ুন। সবাইকে পাঠানো একটি বার্তা এক তার দিয়ে যায়, আরেক তার দিয়ে ফেরে, আর ঘুরতেই থাকে, কারণ Ethernet frame-এ থামার মতো কোনো গণনা নেই। কয়েক সেকেন্ডেই পুরো নেটওয়ার্ক অচল। Spanning Tree একটি তার আটকে রেখে এটি ঠেকায়, আর দরকার হলে সেটি খুলে দেয়। “দ্রুত করার জন্য” এটি কখনো বন্ধ করবেন না।'],
            ],
            example: { code: `Table of a switch
MAC               port
aa:..:01          3
aa:..:07          5
aa:..:15          24    (another switch behind it)

Signs of a loop
- all lights blink at the same time, very fast
- every device is slow, also with full Wi-Fi
- it began when someone "tidied the cables"`,
                note: ['Pull the last cable that was plugged in. In many offices this ends the trouble at once.', 'সবশেষে যে তারটি লাগানো হয়েছে, সেটি খুলুন। অনেক অফিসে এতেই সমস্যা সঙ্গে সঙ্গে শেষ।'] },
            mistakes: [['Plugging both ends of a cable into the same switch.', 'একটি তারের দুই মাথাই একই switch-এ লাগানো।'], ['Leaving unused wall sockets active in public rooms.', 'সবার যাওয়া-আসার ঘরে ব্যবহার হয় না এমন socket চালু রাখা।']],
            task: ['In Packet Tracer connect two switches with two cables. Find out which port is blocked, then remove the other cable and watch.', 'Packet Tracer-এ দুটি switch দুটি তার দিয়ে জুড়ুন। কোন port আটকানো আছে বের করুন, তারপর অন্য তারটি খুলে কী হয় দেখুন।'], link: 'tracer',
            quiz: [
                { q: ['The switch does not know the target. What does it do?', 'Switch গন্তব্য চেনে না। কী করে?'], right: ['It sends to all other ports', 'বাকি সব port-এ পাঠায়'], wrong: [['It throws the frame away', 'Frame ফেলে দেয়'], ['It asks the internet', 'ইন্টারনেটে জিজ্ঞেস করে']], why: ['It learns the right port from the answer.', 'উত্তর দেখে সে ঠিক port-টি শিখে নেয়।'] },
                { q: ['What does Spanning Tree do?', 'Spanning Tree কী করে?'], right: ['It blocks a cable that would make a loop', 'Loop হতে পারে এমন তার আটকে রাখে'], wrong: [['It gives out IP addresses', 'IP address দেয়'], ['It makes Wi-Fi stronger', 'Wi-Fi শক্তিশালী করে']], why: ['If the other cable fails, the blocked one is opened.', 'অন্য তারটি নষ্ট হলে আটকানোটি খুলে যায়।'] },
            ] },
        { id: 'vlans', title: ['One switch, several separate networks', 'এক switch, আলাদা আলাদা কয়েকটি নেটওয়ার্ক'], min: 25,
            idea: [
                ['With a VLAN you cut one switch into several, without buying any. Ports 1 to 10 belong to staff, 11 to 16 to guests. A guest calls out to everybody, and staff do not hear it. To get from one VLAN to another, the traffic must pass a router, and there you can set rules.', 'VLAN দিয়ে নতুন কিছু না কিনেই একটি switch-কে কয়েকটিতে ভাগ করা যায়। ১ থেকে ১০ নম্বর port কর্মীদের, ১১ থেকে ১৬ অতিথিদের। অতিথি সবাইকে ডাক দিলেও কর্মীরা শুনতে পান না। এক VLAN থেকে আরেকটিতে যেতে হলে router পার হতে হয়, আর সেখানেই নিয়ম বসানো যায়।'],
                ['A port for one device is an access port and belongs to one VLAN. The cable between two switches is a trunk: it carries several VLANs, and each frame gets a small label with its number. Most errors are here: the new VLAN was made, but nobody allowed it on the trunk.', 'একটি যন্ত্রের port-কে বলে access port, সেটি একটি VLAN-এরই। দুই switch-এর মাঝের তারটি trunk: সেখানে কয়েকটি VLAN একসঙ্গে যায়, আর প্রতিটি frame-এ নম্বর লেখা ছোট একটি চিহ্ন থাকে। বেশির ভাগ ভুল এখানেই: নতুন VLAN বানানো হয়েছে, কিন্তু trunk-এ কেউ তার অনুমতি দেননি।'],
            ],
            example: { code: `interface g0/5                      a desk
  switchport mode access
  switchport access vlan 10

interface g0/24                     to the next switch
  switchport mode trunk
  switchport trunk allowed vlan 10,20,30

Guests (VLAN 20) work on floor 1, not on floor 2.
"allowed vlan 10,30"   <- 20 is missing on the trunk`,
                note: ['It works on one floor and not on the other: look at the cable between them.', 'এক তলায় চলে, আরেক তলায় চলে না: তাহলে দুই তলার মাঝের তারের সেটিং দেখুন।'] },
            mistakes: [['Making VLANs and then allowing everything between them at the router.', 'VLAN বানিয়ে router-এ সবার মধ্যে সবকিছু খুলে দেওয়া।'], ['Typing "allowed vlan 40" on a Cisco trunk instead of "add 40". It removes the others.', 'Cisco-র trunk-এ “add 40” না লিখে “allowed vlan 40” লেখা। তাতে বাকিগুলো বাদ পড়ে যায়।']],
            task: ['Build two switches with staff and guests on both in Packet Tracer. Show that staff reach each other across switches and that guests do not reach staff.', 'Packet Tracer-এ দুটি switch নিন, দুটিতেই কর্মী আর অতিথি থাকবেন। দেখান, কর্মীরা এক switch থেকে আরেকটিতে পৌঁছান, কিন্তু অতিথিরা কর্মীদের কাছে পৌঁছান না।'], link: 'nacdev',
            quiz: [
                { q: ['Two devices are in different VLANs. What do they need to talk?', 'দুটি যন্ত্র আলাদা VLAN-এ। কথা বলতে কী লাগবে?'], right: ['A router', 'একটি router'], wrong: [['A longer cable', 'আরও লম্বা তার'], ['The same colour', 'একই রঙের তার']], why: ['For the switch they are separate networks.', 'Switch-এর চোখে এ দুটি আলাদা নেটওয়ার্ক।'] },
                { q: ['What is a trunk?', 'Trunk কী?'], right: ['A connection that carries several VLANs', 'যে সংযোগে কয়েকটি VLAN একসঙ্গে যায়'], wrong: [['A port for a printer', 'প্রিন্টারের port'], ['A kind of virus', 'এক রকম ভাইরাস']], why: ['Each frame is labelled with its VLAN.', 'প্রতিটি frame-এ তার VLAN-এর চিহ্ন থাকে।'] },
            ] },
        { id: 'routing-table', title: ['Read a routing table: the most exact line wins', 'Routing table পড়া: সবচেয়ে নির্দিষ্ট লাইনটি জেতে'], min: 25,
            idea: [
                ['A router knows no map of the world. It has a list: for these addresses, go that way. For each packet it looks for all lines that fit and takes the most exact one, the longest prefix. 0.0.0.0/0 fits everything and is the least exact, so it is used only when nothing else fits. That is the default route.', 'Router পৃথিবীর ম্যাপ জানে না। তার আছে একটি তালিকা: এই ঠিকানাগুলোর জন্য ওই দিকে যাও। প্রতিটি packet-এর জন্য সে মিলে যায় এমন সব লাইন দেখে, আর সবচেয়ে নির্দিষ্টটি নেয়, মানে যার prefix সবচেয়ে লম্বা। 0.0.0.0/0 সবার সঙ্গেই মেলে, আর সবচেয়ে কম নির্দিষ্ট, তাই আর কিছু না মিললে তবেই সেটি ব্যবহার হয়। এটিই default route।'],
                ['A way needs a way back. If your packet reaches the server but the router there does not know your network, the answer is lost, and it looks like "no connection". So test from both sides. This forgotten return route is one of the most frequent faults of all.', 'যাওয়ার পথ থাকলে ফেরার পথও লাগে। আপনার packet সার্ভারে পৌঁছাল, কিন্তু ওখানকার router আপনার নেটওয়ার্ক চেনে না, তাহলে উত্তর হারিয়ে যায়, আর দেখে মনে হয় “সংযোগই নেই”। তাই দুই দিক থেকেই পরীক্ষা করুন। ফেরার পথ ভুলে যাওয়া সবচেয়ে বেশি দেখা সমস্যাগুলোর একটি।'],
            ],
            example: { code: `Destination       next stop
10.0.0.0/8        192.168.1.2
10.20.0.0/16      192.168.1.3
10.20.5.0/24      192.168.1.4
0.0.0.0/0         192.168.1.1

to 10.20.5.9      -> .4    (/24 is the most exact)
to 10.20.9.9      -> .3
to 10.99.1.1      -> .2
to 8.8.8.8        -> .1    (only the default fits)`,
                note: ['The order of the lines does not matter. Only the length of the prefix counts.', 'লাইনগুলোর ক্রমে কিছু যায় আসে না। শুধু prefix কত লম্বা, সেটিই দেখা হয়।'] },
            mistakes: [['Reading the table from top to bottom like firewall rules.', 'Firewall-এর নিয়মের মতো তালিকাটি ওপর থেকে নিচে পড়া।'], ['Testing only from one side.', 'শুধু এক দিক থেকে পরীক্ষা করা।']],
            task: ['Print the routing table of your computer. For five addresses predict which line is used, and check with traceroute.', 'নিজের কম্পিউটারের routing table দেখুন। পাঁচটি ঠিকানার জন্য কোন লাইন ব্যবহার হবে আন্দাজ করুন, তারপর traceroute দিয়ে মেলান।'], link: 'ccna',
            quiz: [
                { q: ['10.0.0.0/8 and 10.1.0.0/16 both fit. Which one is used?', '10.0.0.0/8 আর 10.1.0.0/16, দুটিই মেলে। কোনটি ব্যবহার হবে?'], right: '10.1.0.0/16', wrong: ['10.0.0.0/8', ['Both in turn', 'পালা করে দুটিই']], why: ['The longer prefix is more exact.', 'লম্বা prefix বেশি নির্দিষ্ট।'] },
                { q: ['The office reaches its own servers but not the internet. What may be missing?', 'অফিস নিজের সার্ভারে পৌঁছায়, কিন্তু ইন্টারনেটে নয়। কী বাদ পড়ে থাকতে পারে?'], right: ['The default route', 'Default route'], wrong: [['The VLAN name', 'VLAN-এর নাম'], ['The printer', 'প্রিন্টার']], why: ['Without it there is no way for unknown addresses.', 'এটি না থাকলে অচেনা ঠিকানার কোনো পথ থাকে না।'] },
            ] },
        { id: 'ospf-bgp', title: ['When routers talk: OSPF and BGP', 'Router যখন নিজেরা কথা বলে: OSPF আর BGP'], min: 25,
            idea: [
                ['Writing routes by hand works for three routers, not for thirty. With OSPF each router tells the others which networks it knows and how costly its lines are. All draw the same map, and each calculates its shortest ways. If a cable breaks, they find a new way in seconds, and nobody has to get up.', 'হাতে route লেখা তিনটি router-এ চলে, ত্রিশটিতে নয়। OSPF-এ প্রতিটি router অন্যদের জানায় সে কোন কোন নেটওয়ার্ক চেনে, আর তার লাইনগুলোর খরচ কত। সবাই একই ম্যাপ আঁকে, আর প্রতিটি নিজের সবচেয়ে কম খরচের পথ বের করে। একটি তার ছিঁড়লে কয়েক সেকেন্ডেই নতুন পথ বের হয়, কাউকে ঘুম থেকে উঠতে হয় না।'],
                ['BGP works between organisations: providers, universities, big companies. There it is not about the shortest way but about contracts and trust: "I take your traffic to these networks." It is the glue of the internet. When someone announces wrong routes, whole countries can lose a service for an hour.', 'BGP কাজ করে এক প্রতিষ্ঠান থেকে আরেকটির মধ্যে: ইন্টারনেট কোম্পানি, বিশ্ববিদ্যালয়, বড় কোম্পানি। সেখানে ছোট পথ নয়, চুক্তি আর বিশ্বাসই আসল: “এই নেটওয়ার্কগুলোর জন্য তোমার তথ্য আমি নিয়ে যাব।” ইন্টারনেটকে জুড়ে রেখেছে এটিই। কেউ ভুল route জানিয়ে দিলে পুরো একটি দেশ ঘণ্টাখানেকের জন্য কোনো সেবা হারাতে পারে।'],
            ],
            example: { code: `Three offices, cost of each line
Dhaka - Chattogram     10
Dhaka - Sylhet         10
Sylhet - Chattogram    30

Dhaka to Chattogram:   direct 10
The direct cable breaks.
New way:  Dhaka - Sylhet - Chattogram = 10 + 30 = 40

$ show ip ospf neighbor       State must be FULL (or 2WAY)
$ show ip route ospf`,
                note: ['If two routers do not become neighbours, compare area, mask and timers.', 'দুটি router “neighbor” না হলে area, mask আর timer মিলিয়ে দেখুন।'] },
            mistakes: [['Letting OSPF speak on ports where only desks are. Anyone could join in.', 'যে port-এ শুধু ডেস্ক আছে, সেখানেও OSPF চালু রাখা। যে কেউ তাতে ঢুকে পড়তে পারেন।'], ['Thinking the way there and the way back are always the same.', 'যাওয়া আর ফেরার পথ সব সময় একই, এমন ভাবা।']],
            task: ['Build a triangle of three routers with OSPF in Packet Tracer. Send a constant ping, cut a line, and count how many answers are lost.', 'Packet Tracer-এ OSPF দিয়ে তিন router-এর একটি ত্রিভুজ বানান। টানা ping চালিয়ে একটি লাইন কাটুন, আর কয়টি উত্তর হারাল গুনুন।'], link: 'ccna',
            quiz: [
                { q: ['Which one works between organisations?', 'এক প্রতিষ্ঠান থেকে আরেকটির মধ্যে কোনটি কাজ করে?'], right: 'BGP', wrong: ['OSPF', 'ARP'], why: ['OSPF stays inside one organisation.', 'OSPF থাকে একটি প্রতিষ্ঠানের ভেতরেই।'] },
                { q: ['A direct line costs 50, the way over a third office 10 + 20. Which does OSPF take?', 'সরাসরি লাইনের খরচ ৫০, তৃতীয় অফিস হয়ে ১০ + ২০। OSPF কোনটি নেবে?'], right: ['The way over the third office', 'তৃতীয় অফিস হয়ে'], wrong: [['The direct line', 'সরাসরি লাইন'], ['Neither', 'কোনোটিই না']], why: ['30 is less than 50.', '৩০ তো ৫০-এর চেয়ে কম।'] },
            ] },
    ],
    services: [
        { id: 'dns-records', title: ['DNS: the phone book with a memory', 'DNS: যে ফোনবুক কিছুদিন মনে রাখে'], min: 25,
            idea: [
                ['People remember names, machines need numbers. A record gives the IPv4 address, an AAAA the IPv6 one. CNAME says "same as that name", MX says where mail goes, TXT holds notes such as SPF. The question travels: your computer, the resolver of the provider, a root server, the .com servers, and at last the server of the domain.', 'মানুষ মনে রাখে নাম, মেশিনের লাগে সংখ্যা। A record দেয় IPv4 address, AAAA দেয় IPv6। CNAME বলে “ওই নামের মতোই”, MX বলে ইমেইল কোথায় যাবে, আর TXT-তে থাকে SPF-এর মতো নোট। প্রশ্নটি ঘুরে বেড়ায়: আপনার কম্পিউটার, ইন্টারনেট কোম্পানির resolver, root সার্ভার, .com-এর সার্ভার, আর শেষে domain-এর নিজের সার্ভার।'],
                ['Each answer has a TTL, the seconds it may be remembered. With 86400 the old address lives on for a day after your change. So lower the TTL to 300 the day before you move a server, and raise it later. "It works for me and not for you" is often just an old memory.', 'প্রতিটি উত্তরের একটি TTL থাকে, মানে কত সেকেন্ড মনে রাখা যাবে। 86400 হলে আপনার বদলের পরেও পুরোনো ঠিকানা এক দিন বেঁচে থাকে। তাই সার্ভার সরানোর আগের দিন TTL কমিয়ে 300 করুন, পরে আবার বাড়ান। “আমার এখানে চলে, তোমার ওখানে চলে না” প্রায়ই শুধু পুরোনো স্মৃতির ব্যাপার।'],
            ],
            example: { code: `$ dig shop.example +noall +answer
shop.example.      300  IN  A      203.0.113.10
$ dig www.shop.example +noall +answer
www.shop.example.  300  IN  CNAME  shop.example.
$ dig MX shop.example +short
10 mail.shop.example.

$ dig @1.1.1.1 shop.example     ask another resolver directly`,
                note: ['If two resolvers give different answers, one of them still remembers the old one.', 'দুটি resolver দুই রকম উত্তর দিলে তাদের একটি এখনো পুরোনোটি মনে রেখেছে।'] },
            mistakes: [['Lowering the TTL at the same moment as moving. The old long time is still running.', 'সরানোর মুহূর্তেই TTL কমানো। আগের লম্বা সময়টি তখনো চলছে।'], ['Setting a CNAME for the bare domain next to an MX record.', 'মূল domain-এ MX-এর পাশাপাশি CNAME বসানো।']],
            task: ['On the practice site, create an A record and a CNAME, change the address, and watch when you see the new one. Explain the delay.', 'অনুশীলনের সাইটে একটি A record আর একটি CNAME বানান, ঠিকানা বদলান, আর নতুনটি কখন দেখা যায় লক্ষ করুন। দেরির কারণ বুঝিয়ে লিখুন।'], link: 'messdns',
            quiz: [
                { q: ['Which record says where mail goes?', 'ইমেইল কোথায় যাবে, কোন record বলে?'], right: 'MX', wrong: ['A', 'CNAME'], why: ['MX stands for mail exchange.', 'MX মানে mail exchange।'] },
                { q: ['You move a server tomorrow. What do you do today?', 'কাল সার্ভার সরাবেন। আজ কী করবেন?'], right: ['Lower the TTL', 'TTL কমাব'], wrong: [['Raise the TTL', 'TTL বাড়াব'], ['Delete the domain', 'Domain মুছে দেব']], why: ['Then the old address is forgotten quickly tomorrow.', 'তাহলে কাল পুরোনো ঠিকানাটি সবাই তাড়াতাড়ি ভুলে যাবে।'] },
            ] },
        { id: 'bottom-up', title: ['Five questions from the bottom up', 'নিচ থেকে ওপরে পাঁচটি প্রশ্ন'], min: 25,
            idea: [
                ['"The internet is not working" can mean fifty things. Five questions, always in the same order, split them up. Do I have an address? Do I reach the gateway? Do I reach an address outside? Does a name become an address? Does the app answer? The first "no" shows where to look, and everything above it can wait.', '“ইন্টারনেট চলছে না” কথাটির পঞ্চাশ রকম মানে হতে পারে। একই ক্রমে পাঁচটি প্রশ্ন করলে সেগুলো আলাদা হয়ে যায়। আমার কি ঠিকানা আছে? Gateway-তে পৌঁছাই? বাইরের একটি ঠিকানায় পৌঁছাই? নাম থেকে ঠিকানা পাওয়া যায়? অ্যাপ উত্তর দেয়? প্রথম যেখানে “না”, সেখানেই খুঁজুন। তার ওপরের সবকিছু পরে।'],
                ['Two traps. Some servers do not answer ping although they work, so test the port as well. And ask before you type: since when, for whom, what was changed? If only one person has the trouble, it is rarely the router of the building.', 'দুটি ফাঁদ আছে। কোনো কোনো সার্ভার ঠিকঠাক চললেও ping-এর উত্তর দেয় না, তাই port-ও পরীক্ষা করুন। আর কিছু টাইপ করার আগে জিজ্ঞেস করুন: কখন থেকে, কার কার, আর কী বদলানো হয়েছে? সমস্যা একজনেরই হলে দোষ খুব কমই পুরো ভবনের router-এর।'],
            ],
            example: { code: `1 address?    ip addr                      192.168.1.57   yes
2 gateway?    ping 192.168.1.1             2 ms           yes
3 outside?    ping 1.1.1.1                 28 ms          yes
4 name?       nslookup shop.example        timed out      NO
5 app?        curl -I https://shop.example

Fault: DNS. Test: nslookup shop.example 1.1.1.1  -> works
So the DNS server from DHCP is the problem.`,
                note: ['Three "yes" saved you from looking at cables, Wi-Fi and the provider.', 'তিনটি “yes” পাওয়ায় তার, Wi-Fi আর ইন্টারনেট কোম্পানির দিকে তাকাতেই হলো না।'] },
            mistakes: [['Restarting everything first. The fault is gone, and so is the reason.', 'আগেই সব বন্ধ করে চালু করা। সমস্যাও গেল, কারণটিও আর জানা গেল না।'], ['Saying "the server is down" because ping gets no answer.', 'Ping-এর উত্তর নেই বলেই “সার্ভার বন্ধ” বলা।']],
            task: ['Write the five commands for your system on a card. Ask a friend to break one thing on your test machine and find it with the card.', 'নিজের সিস্টেমের জন্য পাঁচটি কমান্ড একটি কার্ডে লিখুন। বন্ধুকে বলুন আপনার পরীক্ষার মেশিনে একটি জিনিস নষ্ট করতে, তারপর কার্ড দেখে সেটি খুঁজে বের করুন।'], link: 'nactrouble',
            quiz: [
                { q: ['ping 1.1.1.1 works, names do not. What is the fault?', 'ping 1.1.1.1 চলে, কিন্তু নাম দিয়ে কিছু খোলে না। সমস্যা কোথায়?'], right: 'DNS', wrong: [['The cable', 'তারে'], ['The gateway', 'Gateway-তে']], why: ['The way outside works, only the phone book is missing.', 'বাইরে যাওয়ার পথ ঠিক আছে, শুধু ফোনবুকটি নেই।'] },
                { q: ['A server ignores ping. Is it down?', 'একটি সার্ভার ping-এর উত্তর দেয় না। সেটি কি বন্ধ?'], right: ['Not necessarily: test its port', 'তা না-ও হতে পারে: port পরীক্ষা করুন'], wrong: [['Yes, certainly', 'হ্যাঁ, নিশ্চিত'], ['Yes, for ever', 'হ্যাঁ, চিরদিনের জন্য']], why: ['Many firewalls block ping on purpose.', 'অনেক firewall ইচ্ছা করেই ping আটকায়।'] },
            ] },
        { id: 'http-codes', title: ['4 is you, 5 is me: HTTP status codes', '4 মানে আপনার, 5 মানে আমার: HTTP status code'], min: 15,
            idea: [
                ['The first digit tells whose turn it is. 2: it worked. 3: go to another address. 4: the request has a problem, such as 404 not found, 401 not logged in, 403 not allowed, 429 too many. 5: the server has a problem. So a 4 sends you to the address and the login, a 5 to the logs of the server.', 'প্রথম অঙ্কটিই বলে দেয় সমস্যা কার দিকে। 2: কাজ হয়েছে। 3: অন্য ঠিকানায় যান। 4: রিকোয়েস্টে সমস্যা, যেমন 404 পাওয়া যায়নি, 401 লগইন নেই, 403 অনুমতি নেই, 429 বেশি বেশি চাওয়া হয়েছে। 5: সার্ভারে সমস্যা। তাই 4 দেখলে ঠিকানা আর লগইন দেখুন, 5 দেখলে সার্ভারের লগ।'],
                ['Behind most sites stand two programs: a front server such as Nginx and the app behind it. 502 means the front could not reach the app: is it running, is the port right? 504 means the app was reached but took too long. In both cases the front server works. Do not restart that one.', 'বেশির ভাগ সাইটের পেছনে দুটি প্রোগ্রাম থাকে: সামনে Nginx-এর মতো একটি সার্ভার, আর তার পেছনে অ্যাপ। 502 মানে সামনেরটি অ্যাপের কাছে পৌঁছাতে পারেনি: অ্যাপ কি চলছে, port কি ঠিক? 504 মানে পৌঁছেছে, কিন্তু অ্যাপ উত্তর দিতে বেশি দেরি করেছে। দুই ক্ষেত্রেই সামনের সার্ভার ঠিক আছে। সেটি আবার চালু করে লাভ নেই।'],
            ],
            example: { code: `$ curl -I https://shop.example/orders
HTTP/2 502

on the server
$ ss -tlnp | grep 3000                nothing listens
$ systemctl status shop               failed
$ journalctl -u shop -n 5
  Error: cannot open /etc/shop/key.pem: Permission denied

502 -> app is not running -> file rights`,
                note: ['From the code to the cause in four steps, and Nginx was innocent all the time.', 'Code থেকে কারণ পর্যন্ত চার ধাপ, আর পুরো সময় Nginx-এর কোনো দোষই ছিল না।'] },
            mistakes: [['Searching the code of the site when a 404 is only a typing mistake.', '404 আসলে ঠিকানা ভুল টাইপ করার জন্য, অথচ সাইটের কোডে খোঁজা।'], ['Sending 200 together with the text "error".', 'লেখায় “error” দিয়ে সঙ্গে 200 পাঠানো।']],
            task: ['On your own server, cause 404, 403, 502 and 504 on purpose. For each write the line in the log that shows it.', 'নিজের সার্ভারে ইচ্ছা করে 404, 403, 502 আর 504 ঘটান। প্রতিটির জন্য লগের যে লাইনে তা দেখা যায়, সেটি লিখুন।'], link: 'nginx',
            quiz: [
                { q: ['You see 502. Where do you look?', '502 দেখলেন। কোথায় খুঁজবেন?'], right: ['At the app behind the front server', 'সামনের সার্ভারের পেছনের অ্যাপে'], wrong: [['At the Wi-Fi of the visitor', 'দর্শকের Wi-Fi-এ'], ['At the spelling of the address', 'ঠিকানার বানানে']], why: ['The front server answered, the app did not.', 'সামনের সার্ভার উত্তর দিয়েছে, অ্যাপ দেয়নি।'] },
                { q: ['Which code means "too many requests"?', '“বেশি বেশি চাওয়া হয়েছে” কোন code?'], right: '429', wrong: ['301', '500'], why: ['Slow down and try again later.', 'একটু থেমে পরে আবার চেষ্টা করতে হয়।'] },
            ] },
    ],
    firewalls: [
        { id: 'rule-order', title: ['First match wins: order your rules', 'প্রথম যেটি মেলে সেটিই জেতে: নিয়ম সাজান'], min: 25,
            idea: [
                ['Many firewalls read from the top and stop at the first rule that fits. What stands below is never read for this packet. So the exact rules come first and the general ones after. Below everything stands one last rule: whatever was not allowed is thrown away.', 'অনেক firewall নিয়ম পড়ে ওপর থেকে, আর প্রথম যেটি মেলে সেখানেই থামে। তার নিচে কী আছে, ওই packet-এর জন্য আর পড়াই হয় না। তাই নির্দিষ্ট নিয়ম আগে, সাধারণ নিয়ম পরে। আর সবার নিচে থাকে শেষ একটি নিয়ম: যা অনুমতি পায়নি, তা ফেলে দাও।'],
                ['Write each rule as a sentence: who, to where, on which port, why. If you cannot say why, the rule should not exist. A modern firewall remembers connections, so you allow the question, and the answer gets back in by itself. You do not need a second rule for it.', 'প্রতিটি নিয়ম বাক্য করে লিখুন: কে, কোথায়, কোন port-এ, আর কেন। “কেন” বলতে না পারলে নিয়মটি থাকারই কথা নয়। এখনকার firewall সংযোগ মনে রাখে। তাই আপনি শুধু প্রশ্নের অনুমতি দিলেই উত্তর নিজে থেকে ফিরে আসে, এর জন্য দ্বিতীয় নিয়ম লাগে না।'],
            ],
            example: { code: `Wrong order
1  allow   staff      -> any          any
2  deny    staff      -> payroll      any       never reached!

Right order
1  allow   accounts   -> payroll      443       pay day
2  deny    staff      -> payroll      any
3  allow   staff      -> any          80, 443
4  deny    any        -> any          any       log it`,
                note: ['In the wrong order everybody in the office can open the payroll, and the list still looks strict.', 'ভুল ক্রমে অফিসের সবাই বেতনের সার্ভারে ঢুকতে পারেন, অথচ তালিকাটি দেখতে কড়াই লাগে।'] },
            mistakes: [['Adding every new rule at the end, below the last deny.', 'প্রতিটি নতুন নিয়ম সবার শেষে, শেষ deny-এরও নিচে যোগ করা।'], ['Opening "any to any" for a test and forgetting it.', 'পরীক্ষার জন্য “any to any” খুলে ভুলে যাওয়া।']],
            task: ['Set up ufw on a test machine with three rules. Test each one from a second machine, also the things that should not work.', 'পরীক্ষার একটি মেশিনে ufw দিয়ে তিনটি নিয়ম বসান। দ্বিতীয় একটি মেশিন থেকে প্রতিটি পরীক্ষা করুন, যেগুলো কাজ না করার কথা সেগুলোও।'], link: 'ufw',
            quiz: [
                { q: ['Rule 1 allows, rule 5 denies the same packet. What happens?', 'একই packet ১ নম্বর নিয়মে অনুমতি পায়, ৫ নম্বরে নিষেধ। কী হবে?'], right: ['It passes', 'ঢুকে যাবে'], wrong: [['It is blocked', 'আটকে যাবে'], ['The firewall asks you', 'Firewall আপনাকে জিজ্ঞেস করবে']], why: ['The first match wins, rule 5 is never read.', 'প্রথম যেটি মেলে সেটিই জেতে, ৫ নম্বর আর পড়া হয় না।'] },
                { q: ['What stands at the very end?', 'সবার শেষে কোন নিয়মটি থাকে?'], right: ['Deny everything else', 'বাকি সব আটকে দাও'], wrong: [['Allow everything else', 'বাকি সব ছেড়ে দাও'], ['Nothing', 'কিছুই না']], why: ['So a forgotten thing is closed, not open.', 'তাহলে ভুলে যাওয়া জিনিসটি খোলা নয়, বন্ধ থাকে।'] },
            ] },
        { id: 'vpn', title: ['A tunnel to the office', 'অফিস পর্যন্ত একটি সুড়ঙ্গ'], min: 20,
            idea: [
                ['A VPN packs your traffic into an encrypted envelope and sends it to a gate in the office. From there it looks as if you sat inside. So file servers, SSH and admin pages need not stand open on the internet: only one door is visible, and that one is well guarded.', 'VPN আপনার তথ্য encrypt করা খামে ভরে অফিসের একটি দরজায় পাঠায়। সেখান থেকে দেখলে মনে হয় আপনি ভেতরেই বসে আছেন। তাই file server, SSH বা অ্যাডমিন পেজ ইন্টারনেটে খোলা রাখতে হয় না। বাইরে থেকে দেখা যায় শুধু একটি দরজা, আর সেটি ভালোভাবে পাহারা দেওয়া।'],
                ['But inside the tunnel is not automatically safe. An infected laptop brings its trouble along. So use a second login step, keep the VPN device updated (attackers love these), and let each group reach only what it needs. Many companies go further and check each access anew, wherever you sit. That is called zero trust.', 'তবে সুড়ঙ্গের ভেতরে থাকা মানেই নিরাপদ নয়। আক্রান্ত ল্যাপটপ তার সমস্যাও সঙ্গে আনে। তাই লগইনে দ্বিতীয় ধাপ রাখুন, VPN-এর যন্ত্রটি আপডেট রাখুন (আক্রমণকারীদের খুব পছন্দের লক্ষ্য এটি), আর প্রতিটি দলকে শুধু দরকারি জায়গাতেই যেতে দিন। অনেক কোম্পানি আরও এগিয়ে প্রতিবার ঢোকার সময় নতুন করে যাচাই করে, আপনি যেখানেই থাকুন। একে বলে zero trust।'],
            ],
            example: { code: `# WireGuard on the laptop
[Interface]
PrivateKey = (stays here)
Address    = 10.8.0.5/32

[Peer]
PublicKey  = (from the office)
Endpoint   = vpn.shop.example:51820
AllowedIPs = 10.20.0.0/16        only the office
           # 0.0.0.0/0           everything`,
                note: ['AllowedIPs decides what goes into the tunnel. With the first line your videos do not travel through the office.', 'কোন তথ্য সুড়ঙ্গ দিয়ে যাবে, AllowedIPs তা ঠিক করে। প্রথম লাইনটি দিলে আপনার ভিডিও দেখার চাপ অফিসের ওপর পড়ে না।'] },
            mistakes: [['Thinking a paid VPN makes you invisible. Now its owner sees what the provider saw before.', 'টাকা দিয়ে কেনা VPN আপনাকে অদৃশ্য করে, এমন ভাবা। আগে ইন্টারনেট কোম্পানি যা দেখত, এখন তা দেখে VPN-এর মালিক।'], ['Leaving the access of people who left the company.', 'চাকরি ছেড়ে যাওয়া মানুষদের ঢোকার অনুমতি রেখে দেওয়া।']],
            task: ['Connect two machines of your own with WireGuard. Show with Wireshark that only UDP packets with unreadable content are visible outside.', 'নিজের দুটি মেশিন WireGuard দিয়ে জুড়ুন। Wireshark-এ দেখান, বাইরে থেকে শুধু UDP packet দেখা যায় আর ভেতরের কিছু পড়া যায় না।'], link: 'nacsec',
            quiz: [
                { q: ['Why put SSH behind a VPN?', 'SSH-কে VPN-এর পেছনে রাখা হয় কেন?'], right: ['So that it is not open to the whole internet', 'যেন পুরো ইন্টারনেটের জন্য খোলা না থাকে'], wrong: [['So that it is faster', 'যেন দ্রুত হয়'], ['SSH is not encrypted', 'SSH encrypt করা নয় বলে']], why: ['Password guessers then cannot even see it.', 'তখন যারা পাসওয়ার্ড আন্দাজ করে, তারা এটি দেখতেই পায় না।'] },
                { q: ['AllowedIPs is 10.20.0.0/16. Does a video from the internet go through the tunnel?', 'AllowedIPs হলো 10.20.0.0/16। ইন্টারনেটের ভিডিও কি সুড়ঙ্গ দিয়ে যাবে?'], right: ['No', 'না'], wrong: [['Yes', 'হ্যাঁ'], ['Only at night', 'শুধু রাতে']], why: ['Only addresses of the office are in the list.', 'তালিকায় শুধু অফিসের ঠিকানাগুলো আছে।'] },
            ] },
        { id: 'safe-wifi', title: ['Wi-Fi that is quick and safe', 'দ্রুত আর নিরাপদ Wi-Fi'], min: 20,
            idea: [
                ['Radio is a shared room: only one speaks at a time, and the neighbours are in the same room. On 2.4 GHz only the channels 1, 6 and 11 do not overlap; choose the one with the fewest neighbours. 5 GHz has more room and is faster, but walls stop it earlier. 6 GHz has the most, where the country allows it and the device can use it.', 'বেতার হলো সবার একটি ঘর: একবারে একজনই কথা বলতে পারে, আর প্রতিবেশীরাও একই ঘরে। ২.৪ GHz-এ শুধু channel 1, 6 আর 11 একটির ওপর আরেকটি পড়ে না। যেটিতে প্রতিবেশী সবচেয়ে কম, সেটি নিন। ৫ GHz-এ জায়গা বেশি, গতিও বেশি, তবে দেয়ালে তাড়াতাড়ি আটকে যায়। ৬ GHz-এ জায়গা সবচেয়ে বেশি, যদি দেশে অনুমতি থাকে আর যন্ত্রটি পারে।'],
                ['For safety: WPA3, or WPA2 with a long password, never WEP or an open network. Guests get their own network without a way to yours. Turn off WPS, the button with the short number. In companies each person logs in with their own account, so one departure does not mean a new password for all.', 'নিরাপত্তার জন্য: WPA3, অথবা লম্বা পাসওয়ার্ডসহ WPA2। WEP বা খোলা নেটওয়ার্ক কখনো নয়। অতিথিদের জন্য আলাদা নেটওয়ার্ক, যেখান থেকে আপনারটিতে যাওয়া যায় না। WPS, মানে ছোট নম্বর দিয়ে যুক্ত হওয়ার ব্যবস্থাটি বন্ধ রাখুন। কোম্পানিতে প্রত্যেকে নিজের অ্যাকাউন্ট দিয়ে ঢোকেন, তাই একজন চলে গেলে সবার পাসওয়ার্ড বদলাতে হয় না।'],
            ],
            example: { code: `Measured in a flat (closer to 0 is stronger)
-45 dBm   beside the router        very good
-65 dBm   next room                good
-75 dBm   kitchen                  weak, video stops
-85 dBm   balcony                  hardly anything

Neighbours on 2.4 GHz:  channel 1: 7    6: 2    11: 5
Choice: channel 6, width 20 MHz`,
                note: ['Moving the router out of the cupboard often helps more than buying a new one.', 'নতুন router কেনার চেয়ে পুরোনোটি আলমারি থেকে বের করে রাখলে প্রায়ই বেশি কাজ হয়।'] },
            mistakes: [['Choosing channel 3 because nobody uses it. It disturbs 1 and 6 and is disturbed by both.', 'কেউ নেয়নি বলে channel 3 নেওয়া। এটি 1 আর 6, দুটিকেই জ্বালায়, আর নিজেও জ্বালা পায়।'], ['Raising the power to the maximum. The phone still cannot shout back.', 'শক্তি সর্বোচ্চ করে দেওয়া। ফোন তো তবু অত জোরে উত্তর দিতে পারে না।']],
            task: ['Measure the signal in five places at home and list the channels of the neighbours. Suggest one change that costs nothing.', 'বাসার পাঁচ জায়গায় signal মাপুন, আর প্রতিবেশীদের channel-এর তালিকা করুন। টাকা লাগে না এমন একটি বদলের কথা বলুন।'], link: 'messer',
            quiz: [
                { q: ['Which 2.4 GHz channels do not overlap?', '২.৪ GHz-এ কোন channel-গুলো একটির ওপর আরেকটি পড়ে না?'], right: '1, 6, 11', wrong: ['1, 2, 3', '5, 6, 7'], why: ['Each needs about five channels of room.', 'প্রতিটির প্রায় পাঁচ channel জায়গা লাগে।'] },
                { q: ['Which signal is stronger?', 'কোন signal বেশি শক্তিশালী?'], right: '-50 dBm', wrong: ['-70 dBm', '-90 dBm'], why: ['Closer to zero is stronger.', 'শূন্যের যত কাছে, তত শক্তিশালী।'] },
            ] },
    ],
    'linux-server': [
        { id: 'systemd', title: ['A program that starts by itself', 'যে প্রোগ্রাম নিজে থেকেই চালু হয়'], min: 25,
            idea: [
                ['A program that you start in the terminal dies when you close it. A service does not. systemd starts it, watches it and starts it again when it falls. You describe it in a small file: what to run, as which user, what to do when it fails.', 'Terminal-এ চালানো প্রোগ্রাম terminal বন্ধ করলেই থেমে যায়। সার্ভিস থামে না। systemd সেটি চালু করে, নজর রাখে, আর পড়ে গেলে আবার তোলে। ছোট একটি ফাইলে লিখে দিতে হয়: কী চালাতে হবে, কোন ব্যবহারকারী হিসেবে, আর ব্যর্থ হলে কী করতে হবে।'],
                ['Keep two words apart. "start" starts now and is forgotten after a reboot. "enable" starts at each reboot, but not now. With "enable --now" you get both. The most typical fault after a power cut is a service that somebody started by hand months ago and never enabled.', 'দুটি শব্দ আলাদা করে মনে রাখুন। “start” এখন চালু করে, কিন্তু মেশিন আবার চালু হলে আর মনে থাকে না। “enable” প্রতিবার মেশিন চালু হলে চালায়, কিন্তু এখন নয়। “enable --now” দিলে দুটিই হয়। বিদ্যুৎ যাওয়ার পরে সবচেয়ে চেনা সমস্যা: কেউ কয়েক মাস আগে সার্ভিসটি হাতে চালু করেছিলেন, enable করেননি।'],
            ],
            example: { code: `# /etc/systemd/system/shop.service
[Unit]
Description=Shop
After=network-online.target
Wants=network-online.target

[Service]
User=shop
WorkingDirectory=/srv/shop
ExecStart=/usr/bin/node server.js
Restart=on-failure

[Install]
WantedBy=multi-user.target

$ sudo systemctl daemon-reload
$ sudo systemctl enable --now shop
$ systemctl status shop`,
                note: ['daemon-reload is needed after each change in the file, or systemd uses the old one.', 'ফাইল বদলালে প্রতিবার daemon-reload লাগে, নইলে systemd পুরোনোটিই ব্যবহার করে।'] },
            mistakes: [['Leaving out User= so that the program runs as root.', 'User= বাদ দেওয়া, ফলে প্রোগ্রামটি root হিসেবে চলে।'], ['Never testing a reboot until the power fails.', 'বিদ্যুৎ যাওয়ার আগে কখনো reboot করে পরীক্ষা না করা।']],
            task: ['Turn a small program into a service. Kill it and watch it return, then restart the machine and check again.', 'ছোট একটি প্রোগ্রামকে সার্ভিস বানান। সেটি মেরে দেখুন ফিরে আসে কি না, তারপর মেশিন আবার চালু করে আরেকবার দেখুন।'], link: 'upskill',
            quiz: [
                { q: ['After a reboot the service is not running, although you had started it. What was missing?', 'আপনি সার্ভিসটি চালু করেছিলেন, কিন্তু reboot-এর পরে আর চলছে না। কী বাদ পড়েছিল?'], right: 'systemctl enable', wrong: ['systemctl status', 'systemctl stop'], why: ['start is only for now.', 'start শুধু এখনকার জন্য।'] },
                { q: ['You changed the service file. What comes next?', 'সার্ভিসের ফাইল বদলেছেন। এরপর কী?'], right: ['daemon-reload, then restart', 'daemon-reload, তারপর restart'], wrong: [['Nothing', 'কিছুই না'], ['Reinstall Linux', 'Linux আবার ইনস্টল']], why: ['systemd must read the file again.', 'systemd-কে ফাইলটি আবার পড়তে হয়।'] },
            ] },
        { id: 'logs-first', title: ['Read the log before you restart', 'আবার চালুর আগে লগ পড়ুন'], min: 25,
            idea: [
                ['Restarting is tempting, and sometimes it even helps. But it wipes the traces, and the fault returns on Friday evening. Look first: status shows the state and the last lines, journalctl shows more. The reason usually stands in plain words: a port in use, a missing file, no permission.', 'আবার চালু করতে ইচ্ছা করে, কখনো কখনো কাজও হয়। কিন্তু তাতে চিহ্নগুলো মুছে যায়, আর সমস্যা ফিরে আসে শুক্রবার সন্ধ্যায়। আগে দেখুন: status অবস্থা আর শেষ কয়েকটি লাইন দেখায়, journalctl আরও বেশি দেখায়। কারণটি সাধারণত সহজ কথাতেই লেখা থাকে: port অন্য কেউ নিয়েছে, ফাইল নেই, অনুমতি নেই।'],
                ['Then test the settings before you use them. Many programs can check their own file: nginx -t, sshd -t. A wrong bracket is then found while the old version still serves the visitors. Use "reload" where it exists, because it takes the new settings without throwing anyone out.', 'এরপর নতুন সেটিংস কাজে লাগানোর আগে পরীক্ষা করুন। অনেক প্রোগ্রাম নিজের ফাইল নিজেই যাচাই করতে পারে: nginx -t, sshd -t। তাহলে ভুল একটি bracket ধরা পড়ে, অথচ পুরোনো ভার্সন তখনো দর্শকদের সেবা দিয়ে যাচ্ছে। যেখানে আছে সেখানে “reload” ব্যবহার করুন, তাতে কাউকে বের না করেই নতুন সেটিংস চালু হয়।'],
            ],
            example: { code: `$ systemctl status nginx
Active: failed (Result: exit-code)

$ journalctl -u nginx -n 20 --no-pager
bind() to 0.0.0.0:80 failed (98: Address already in use)

$ sudo ss -tlnp | grep ':80 '
LISTEN  0.0.0.0:80   users:(("apache2",pid=812))

Reason: Apache was installed yesterday and took the port.`,
                note: ['Ten restarts would not have helped. One line of the log did.', 'দশবার আবার চালু করেও লাভ হতো না। কাজ হলো লগের একটি লাইনে।'] },
            mistakes: [['Reading only the last line. The first error is often 30 lines above.', 'শুধু শেষ লাইনটি পড়া। আসল error প্রায়ই ৩০ লাইন ওপরে থাকে।'], ['Editing a setting on the live server without a copy of the old file.', 'পুরোনো ফাইলের কপি না রেখে চালু সার্ভারে সেটিং বদলানো।']],
            task: ['Break Nginx in three ways on a test machine: a wrong bracket, a used port, a folder without rights. Write the decisive line for each.', 'পরীক্ষার মেশিনে তিনভাবে Nginx নষ্ট করুন: ভুল bracket, আগে থেকেই ব্যবহার হচ্ছে এমন port, অনুমতি নেই এমন folder। প্রতিটির আসল লাইনটি লিখুন।'], link: 'sad',
            quiz: [
                { q: ['"Address already in use": what do you look for?', '“Address already in use” দেখলে কী খুঁজবেন?'], right: ['The program that holds the port', 'কোন প্রোগ্রাম port-টি ধরে আছে'], wrong: [['A new cable', 'নতুন তার'], ['A bigger disk', 'বড় ডিস্ক']], why: ['ss -tlnp shows it with its name.', 'ss -tlnp দিলে নামসহ দেখা যায়।'] },
                { q: ['What does nginx -t do?', 'nginx -t কী করে?'], right: ['It checks the settings', 'সেটিংস ঠিক আছে কি না দেখে'], wrong: [['It turns Nginx off', 'Nginx বন্ধ করে'], ['It tests the speed', 'গতি মাপে']], why: ['So you find a mistake before it counts.', 'তাই ক্ষতি হওয়ার আগেই ভুল ধরা পড়ে।'] },
            ] },
        { id: 'disk-memory-load', title: ['Three numbers: disk, memory, load', 'তিনটি সংখ্যা: ডিস্ক, মেমোরি, চাপ'], min: 25,
            idea: [
                ['When a server behaves strangely, look at three numbers. df -h: is a disk full? Then databases stop and logins fail, and the messages rarely say why. free -h: is memory left? Look at "available", not at "free", because Linux uses spare memory for files. uptime: how much work is waiting?', 'সার্ভার অদ্ভুত আচরণ করলে তিনটি সংখ্যা দেখুন। df -h: ডিস্ক কি ভরে গেছে? তাহলে ডেটাবেস থামে, লগইন হয় না, আর বার্তায় কারণটি প্রায়ই লেখা থাকে না। free -h: মেমোরি কি বাকি আছে? “free” নয়, “available” দেখুন, কারণ Linux ফাঁকা মেমোরি ফাইল রাখতে কাজে লাগায়। uptime: কত কাজ অপেক্ষায় আছে?'],
                ['The load has three values: the last 1, 5 and 15 minutes. Compare them with the number of cores. Load 4 on 4 cores is busy, load 12 is a queue. If the first value is the biggest, it is getting worse; if the last one is, the worst is over.', 'চাপের তিনটি মান থাকে: গত ১, ৫ আর ১৫ মিনিটের। Core-এর সংখ্যার সঙ্গে মেলান। ৪টি core-এ চাপ ৪ মানে ব্যস্ত, ১২ মানে লাইন পড়ে গেছে। প্রথম মানটি সবচেয়ে বড় হলে অবস্থা খারাপ হচ্ছে, আর শেষেরটি বড় হলে সবচেয়ে খারাপ সময় পার হয়ে গেছে।'],
            ],
            example: { code: `$ df -h /
Size 50G   Used 50G   Avail 0   Use% 100%
$ sudo du -xh / --max-depth=2 | sort -h | tail -3
31G  /var/log
$ ls -lhS /var/log | head -2
29G  shop-debug.log

$ sudo truncate -s 0 /var/log/shop-debug.log
Then: turn off debug, set up logrotate.`,
                note: ['Emptying keeps the file for the program. If you delete an open file, the space stays taken until it closes.', 'ফাইলটি খালি করলে প্রোগ্রাম সেটি আগের মতোই পায়। খোলা ফাইল মুছলে, প্রোগ্রাম সেটি না ছাড়া পর্যন্ত জায়গা ফাঁকা হয় না।'] },
            mistakes: [['Panicking because "free" is small while "available" is large.', '“available” অনেক, তবু “free” কম দেখে ঘাবড়ে যাওয়া।'], ['Deleting files under /var without looking at what they are.', 'কী জিনিস তা না দেখেই /var-এর ফাইল মুছে ফেলা।']],
            task: ['Fill the disk of a virtual machine on purpose with a big file. Which programs complain, and how? Find the file with du and clean up.', 'একটি virtual machine-এর ডিস্ক ইচ্ছা করে বড় একটি ফাইল দিয়ে ভরে ফেলুন। কোন প্রোগ্রাম কী অভিযোগ করে দেখুন। তারপর du দিয়ে ফাইলটি খুঁজে সরান।'], link: 'lfcs',
            quiz: [
                { q: ['4 cores, load 15, 9, 4. What is happening?', '৪টি core, চাপ 15, 9, 4। কী হচ্ছে?'], right: ['It is overloaded and getting worse', 'চাপ বেশি, আর অবস্থা আরও খারাপ হচ্ছে'], wrong: [['It is asleep', 'সার্ভার প্রায় বসে আছে'], ['It is recovering', 'আস্তে আস্তে ঠিক হচ্ছে']], why: ['The value of the last minute is the biggest.', 'শেষ এক মিনিটের মানটিই সবচেয়ে বড়।'] },
                { q: ['Which value shows the memory that programs can still get?', 'প্রোগ্রাম আর কতটা মেমোরি পেতে পারে, কোন মানে বোঝা যায়?'], right: 'available', wrong: ['free', 'shared'], why: ['Linux gives back the memory used for files.', 'ফাইলের জন্য নেওয়া মেমোরি Linux দরকারে ছেড়ে দেয়।'] },
            ] },
        { id: 'updates', title: ['Updates without fear', 'ভয় ছাড়া আপডেট'], min: 20,
            idea: [
                ['Install programs from the package manager of the system. Then one command updates all of them, and each comes signed. A program copied from a website is an orphan: nobody will ever tell you that it has a hole. If you need one, write it on a list.', 'প্রোগ্রাম ইনস্টল করুন সিস্টেমের package manager দিয়ে। তাহলে এক কমান্ডেই সব আপডেট হয়, আর প্রতিটির সঙ্গে সই থাকে। ওয়েবসাইট থেকে কপি করা প্রোগ্রাম এতিমের মতো: তাতে ফাঁক ধরা পড়লে কেউ আপনাকে জানাবে না। একান্ত লাগলে একটি তালিকায় লিখে রাখুন।'],
                ['Two fears stand against each other: an update could break something, and no update leaves a known hole open. The answer is a routine. Security updates come automatically or within days. Bigger ones are tried on a copy first, then done at a fixed hour, with a backup and a way back. Afterwards check if a restart is needed, or the old kernel keeps running.', 'দুটি ভয় মুখোমুখি দাঁড়ায়: আপডেটে কিছু ভেঙে যেতে পারে, আবার আপডেট না দিলে জানা ফাঁক খোলা থাকে। সমাধান হলো একটি নিয়ম। নিরাপত্তার আপডেট নিজে থেকে, বা কয়েক দিনের মধ্যেই। বড়গুলো আগে একটি কপিতে চালিয়ে দেখুন, তারপর নির্দিষ্ট সময়ে দিন, ব্যাকআপ আর ফেরার পথ রেখে। শেষে দেখুন reboot লাগবে কি না, নইলে পুরোনো kernel-ই চলতে থাকে।'],
            ],
            example: { code: `Every month, Tuesday 22:00
[ ] read what will change     apt list --upgradable
[ ] backup is from today and was tested
[ ] copy of the server: update, test the shop
[ ] real server: sudo apt update && sudo apt upgrade
[ ] restart needed?           ls /run/reboot-required
[ ] test login, order, mail
[ ] note: date, what changed, who`,
                note: ['The note is gold when something is odd on Thursday: what changed on Tuesday?', 'বৃহস্পতিবার কিছু অদ্ভুত লাগলে এই নোটটিই সোনার মতো দামি: মঙ্গলবার কী বদলেছিল?'] },
            mistakes: [['Running curl ... | sudo bash from an unknown page.', 'অচেনা পেজ থেকে curl ... | sudo bash চালানো।'], ['Updating on Thursday evening before a holiday.', 'ছুটির আগের বৃহস্পতিবার সন্ধ্যায় আপডেট দেওয়া।']],
            task: ['Write such a routine for your own server or laptop, do it once, and note what you would change in the list.', 'নিজের সার্ভার বা ল্যাপটপের জন্য এমন একটি নিয়ম লিখুন, একবার করে দেখুন, আর তালিকায় কী বদলাতে চান লিখুন।'], link: 'upskill',
            quiz: [
                { q: ['What is the good side of the package manager?', 'Package manager-এর সুবিধা কী?'], right: ['It keeps all programs up to date and checks signatures', 'সব প্রোগ্রাম আপডেট রাখে আর সই যাচাই করে'], wrong: [['It writes the programs', 'প্রোগ্রাম নিজেই লেখে'], ['It needs no disk', 'ডিস্ক লাগে না']], why: ['One command is enough for everything.', 'সবকিছুর জন্য এক কমান্ডই যথেষ্ট।'] },
                { q: ['The kernel was updated. What is still needed?', 'Kernel আপডেট হয়েছে। আর কী করতে হবে?'], right: ['A restart', 'মেশিন আবার চালু করা'], wrong: [['A new disk', 'নতুন ডিস্ক'], ['Nothing', 'কিছুই না']], why: ['Until then the old one keeps running.', 'তার আগে পর্যন্ত পুরোনোটিই চলতে থাকে।'] },
            ] },
    ],
    operate: [
        { id: 'active-directory', title: ['One place for all users: Active Directory', 'সব ব্যবহারকারীর এক জায়গা: Active Directory'], min: 25,
            idea: [
                ['With five computers you can create accounts by hand. With five hundred you need one place that knows who works here, in which group, and what the group may do. On Windows that is Active Directory. A person has one login for all machines, and when they leave, one click closes every door.', 'পাঁচটি কম্পিউটারে হাতে অ্যাকাউন্ট বানানো যায়। পাঁচশোটিতে এমন একটি জায়গা লাগে, যেখানে লেখা থাকে কে এখানে কাজ করেন, কোন দলে আছেন, আর সেই দল কী করতে পারে। Windows-এ সেটি Active Directory। একজন মানুষের সব মেশিনে একটিই লগইন, আর চাকরি ছাড়লে এক ক্লিকেই সব দরজা বন্ধ।'],
                ['The golden rule: never give rights to a person, only to a group. Mina is in "accounts", and "accounts" may read the folder "invoices". When Mina changes the department, you change one membership. Settings for many machines come as Group Policy. Test each on a small group first, because a mistake reaches everyone too.', 'সোনার নিয়ম: অনুমতি কখনো মানুষকে নয়, দলকে দিন। Mina আছেন “accounts” দলে, আর “accounts” দল “invoices” folder পড়তে পারে। Mina বিভাগ বদলালে শুধু একটি সদস্যপদ বদলাতে হয়। অনেক মেশিনের সেটিংস যায় Group Policy দিয়ে। প্রতিটি আগে ছোট একটি দলে পরীক্ষা করুন, কারণ ভুলও সবার কাছে পৌঁছায়।'],
            ],
            example: { code: `Mina leaves accounts and goes to sales

Rights given to persons          Rights given to groups
search 14 folders                 remove Mina from "accounts"
search 3 printers                 add Mina to "sales"
search 2 programs                 done
two are forgotten

PS> Get-ADUser mina -Properties MemberOf`,
                note: ['The two forgotten folders on the left are found by an auditor, or by someone worse.', 'বাঁ পাশে ভুলে যাওয়া দুটি folder একদিন কোনো অডিটর খুঁজে পান, অথবা তার চেয়ে খারাপ কেউ।'] },
            mistakes: [['Doing daily work with a domain administrator account.', 'রোজকার কাজ domain administrator অ্যাকাউন্ট দিয়ে করা।'], ['Running a single domain controller. If it fails, nobody can log in.', 'মাত্র একটি domain controller রাখা। সেটি থামলে কেউ লগইন করতে পারেন না।']],
            task: ['Design the groups for a school with a head, 20 teachers, an office and 300 students. Who may read, who may write in four folders?', 'একটি স্কুলের জন্য দলগুলো ঠিক করুন: প্রধান শিক্ষক, ২০ জন শিক্ষক, অফিস আর ৩০০ শিক্ষার্থী। চারটি folder-এ কে পড়তে আর কে লিখতে পারবেন?'], link: 'msad',
            quiz: [
                { q: ['To whom do you give rights to a folder?', 'একটি folder-এর অনুমতি কাকে দেবেন?'], right: ['To a group', 'একটি দলকে'], wrong: [['To each person', 'প্রতিটি মানুষকে'], ['To everyone', 'সবাইকে']], why: ['Then you change only the membership later.', 'তাহলে পরে শুধু সদস্যপদ বদলালেই হয়।'] },
                { q: ['Why have two domain controllers?', 'দুটি domain controller রাখা হয় কেন?'], right: ['If one fails, people can still log in', 'একটি থামলেও মানুষ লগইন করতে পারেন'], wrong: [['One is for guests', 'একটি অতিথিদের জন্য'], ['It looks tidy', 'দেখতে গোছানো লাগে']], why: ['Without one nobody could start to work.', 'একটিও না থাকলে কেউ কাজ শুরু করতে পারতেন না।'] },
            ] },
        { id: 'useful-alarms', title: ['Watch the network, sleep at night', 'নেটওয়ার্কে নজর রাখুন, রাতে ঘুমান'], min: 20,
            idea: [
                ['Good monitoring tells you before the phone rings. Ask each device regularly: do you answer, how full are you, how many errors? SNMP or a small agent gives the numbers, syslog collects the messages in one place. Draw them over weeks, because a line that slowly climbs says more than today\'s value.', 'ভালো নজরদারি আপনাকে জানায় ফোন বাজার আগেই। প্রতিটি যন্ত্রকে নিয়মিত জিজ্ঞেস করুন: সাড়া দিচ্ছ? কতটা ভরে গেছ? কয়টি ভুল হয়েছে? SNMP বা ছোট একটি agent সংখ্যাগুলো দেয়, আর syslog সব বার্তা এক জায়গায় জমায়। কয়েক সপ্তাহের ছবি আঁকুন, কারণ আস্তে আস্তে ওপরে ওঠা একটি রেখা আজকের মানের চেয়ে বেশি কথা বলে।'],
                ['One lost ping is nothing. Three in a row may be something. So let an alarm wait for several failures, and send only one message when a router dies, not forty for all devices behind it. If a device is flapping, up and down each minute, first look at the cable and the power supply.', 'একটি ping হারানো কিছুই নয়। পরপর তিনটি হারালে কিছু একটা হতে পারে। তাই সতর্কতা দেওয়ার আগে কয়েকটি ব্যর্থতার অপেক্ষা করুন। আর একটি router বন্ধ হলে একটিই বার্তা পাঠান, তার পেছনের চল্লিশটি যন্ত্রের জন্য চল্লিশটি নয়। কোনো যন্ত্র প্রতি মিনিটে একবার চালু একবার বন্ধ হলে আগে তার আর বিদ্যুতের দিকটি দেখুন।'],
            ],
            example: { code: `ping every 60 s:  ok ok x ok ok x x x x ok

Rule "alarm at each x"         5 messages
Rule "alarm at 3 in a row"     1 message, at the 8th ping

Router R1 down -> 40 devices behind it are silent
without dependence:  41 messages
with dependence:      1 message, "R1 down (40 behind it)"`,
                note: ['The second rule comes three minutes late and is read. The first comes at once and is ignored.', 'দ্বিতীয় নিয়মের বার্তা তিন মিনিট দেরিতে আসে, আর মানুষ সেটি পড়েন। প্রথমটির বার্তা সঙ্গে সঙ্গে আসে, আর কেউ পাত্তা দেন না।'] },
            mistakes: [['Running the monitoring on the very server that it should watch.', 'যে সার্ভারে নজর রাখার কথা, নজরদারির প্রোগ্রামটি সেখানেই চালানো।'], ['Using SNMP version 2 with the password "public".', '“public” পাসওয়ার্ড দিয়ে SNMP version 2 চালানো।']],
            task: ['Write a small script that pings three addresses each minute and reports only after three failures in a row. Test it by pulling a cable.', 'ছোট একটি স্ক্রিপ্ট লিখুন, যা প্রতি মিনিটে তিনটি ঠিকানায় ping করে আর পরপর তিনবার ব্যর্থ হলে তবেই জানায়। একটি তার খুলে পরীক্ষা করুন।'], link: 'mtik',
            quiz: [
                { q: ['Pattern: ok x ok x x ok. The rule is "3 in a row". How many alarms?', 'ফল এসেছে: ok x ok x x ok। নিয়ম “পরপর ৩টি”। কয়টি সতর্কতা আসবে?'], right: '0', wrong: ['1', '3'], why: ['At most two failures stand side by side.', 'পাশাপাশি ব্যর্থতা সর্বোচ্চ দুটি।'] },
                { q: ['A router fails and 40 devices are silent. What is a good message?', 'একটি router বন্ধ, ৪০টি যন্ত্র চুপ। ভালো বার্তা কোনটি?'], right: ['One: the router is down', 'একটি: router বন্ধ'], wrong: [['41 messages', '৪১টি বার্তা'], ['None', 'কোনো বার্তা নয়']], why: ['The others are only consequences.', 'বাকিগুলো তো শুধু তার ফল।'] },
            ] },
        { id: 'backup-321', title: ['A backup counts only when it was restored', 'ফিরিয়ে আনা গেলে তবেই সেটি ব্যাকআপ'], min: 20,
            idea: [
                ['3-2-1: three copies of the data, on two kinds of storage, one of them in another place. That covers a broken disk, a mistake and a fire. Against ransomware add one copy that cannot be changed or is not connected, because the attacker looks for the backups first.', '3-2-1: তথ্যের তিনটি কপি, দুই রকম মাধ্যমে, আর একটি অন্য জায়গায়। এতে ডিস্ক নষ্ট, মানুষের ভুল আর আগুন, তিনটিই সামলানো যায়। Ransomware-এর জন্য আরও একটি কপি রাখুন, যা বদলানো যায় না বা নেটওয়ার্কে যুক্তই নয়। কারণ আক্রমণকারী সবার আগে ব্যাকআপই খোঁজে।'],
                ['Two numbers belong to the owner, not to you. RPO: how much work may be lost? If the answer is one hour, a nightly backup is not enough. RTO: how long may it take until it runs again? Then test: restore on another machine, take the time, open the files. A backup that nobody ever restored is a hope.', 'দুটি সংখ্যা ঠিক করবেন মালিক, আপনি নন। RPO: কতটুকু কাজ হারালে চলবে? উত্তর এক ঘণ্টা হলে রাতে একবারের ব্যাকআপ যথেষ্ট নয়। RTO: আবার চালু হতে কতক্ষণ লাগলে চলবে? তারপর পরীক্ষা করুন: অন্য মেশিনে ফিরিয়ে আনুন, সময় মাপুন, ফাইলগুলো খুলুন। যে ব্যাকআপ কেউ কখনো ফিরিয়ে দেখেননি, সেটি শুধু একটি আশা।'],
            ],
            example: { code: `Backup each night at 02:00, failure at 17:00
lost:       15 hours of work            RPO wanted: 4 hours  -> no
restore:    3 h copy + 1 h setup = 4 h  RTO wanted: 8 hours  -> yes

Better: every 4 hours a small one, at night the full one

Test of 3 May: restored 214 of 214 files, 2 h 50 min,
password for the archive was missing in the handbook -> added`,
                note: ['Without the test, the missing password would have been found on the worst day of the year.', 'পরীক্ষা না করলে হারানো পাসওয়ার্ডটির কথা জানা যেত বছরের সবচেয়ে খারাপ দিনটিতে।'] },
            mistakes: [['Calling a synchronised folder a backup. The deletion is synchronised too.', 'Sync করা folder-কে ব্যাকআপ বলা। মুছে ফেলাটাও তো sync হয়ে যায়।'], ['Keeping the only key of an encrypted backup on the server that burned.', 'Encrypt করা ব্যাকআপের একমাত্র key সেই সার্ভারেই রাখা, যেটি পুড়ে গেছে।']],
            task: ['Set up 3-2-1 for your own study files. Then delete one folder and restore it. Write how long it took.', 'নিজের পড়াশোনার ফাইলের জন্য 3-2-1 চালু করুন। তারপর একটি folder মুছে ফিরিয়ে আনুন। কত সময় লাগল লিখুন।'], link: 'lfcs',
            quiz: [
                { q: ['A backup each night at 02:00, failure at 10:00. How much is lost?', 'প্রতি রাত ২টায় ব্যাকআপ হয়, সকাল ১০টায় সব নষ্ট। কতটা হারাল?'], right: ['8 hours', '৮ ঘণ্টা'], wrong: [['2 hours', '২ ঘণ্টা'], ['Nothing', 'কিছুই না']], why: ['Everything since the last copy is gone.', 'শেষ কপির পরের সবকিছুই গেছে।'] },
                { q: ['What does the 1 in 3-2-1 mean?', '3-2-1-এর 1 মানে কী?'], right: ['One copy in another place', 'একটি কপি অন্য জায়গায়'], wrong: [['One backup a year', 'বছরে একবার ব্যাকআপ'], ['One password for all', 'সবার এক পাসওয়ার্ড']], why: ['A fire takes everything in one building.', 'আগুন লাগলে এক ভবনের সবই যায়।'] },
            ] },
        { id: 'ansible', title: ['The third time, let a script do it', 'তৃতীয়বার থেকে কাজটি স্ক্রিপ্ট করুক'], min: 25,
            idea: [
                ['What you do by hand on thirty machines is done in thirty slightly different ways. Ansible writes the wished state into a file and brings each machine there over SSH. If something is already right, nothing happens. So you can run the same file ten times without harm. This is called idempotent.', 'ত্রিশটি মেশিনে হাতে কাজ করলে সেটি ত্রিশ রকম একটু একটু আলাদা হয়। Ansible-এ একটি ফাইলে চাওয়া অবস্থাটি লেখা থাকে, আর SSH দিয়ে প্রতিটি মেশিনকে সেখানে আনা হয়। যা আগে থেকেই ঠিক, তাতে কিছু হয় না। তাই একই ফাইল দশবার চালালেও ক্ষতি নেই। একে বলে idempotent।'],
                ['Automation makes mistakes as fast as it makes progress. So look first with --check --diff, try one machine with --limit, then the rest. AI helpers can write a first version for you, and new network exams ask about them too. But read every line: you, not the helper, answer for the thirty machines.', 'Automation কাজ যত দ্রুত করে, ভুলও তত দ্রুত ছড়ায়। তাই আগে --check --diff দিয়ে দেখুন, --limit দিয়ে একটি মেশিনে চালান, তারপর বাকিগুলোতে। AI সহকারী আপনার হয়ে প্রথম খসড়া লিখে দিতে পারে, নতুন নেটওয়ার্ক পরীক্ষাতেও এ নিয়ে প্রশ্ন থাকছে। তবে প্রতিটি লাইন পড়ুন: ত্রিশটি মেশিনের জবাব সহকারী নয়, আপনাকেই দিতে হবে।'],
            ],
            example: { code: `- name: Web servers
  hosts: web
  become: true
  tasks:
    - name: Nginx is installed
      ansible.builtin.apt: { name: nginx, state: present }
    - name: Our settings are in place
      ansible.builtin.copy:
        src: shop.conf
        dest: /etc/nginx/conf.d/shop.conf
      notify: reload nginx
  handlers:
    - name: reload nginx
      ansible.builtin.service: { name: nginx, state: reloaded }

$ ansible-playbook web.yml --check --diff --limit web01`,
                note: ['The names read like wishes: "is installed", not "install". Nginx is reloaded only if the file changed.', 'নামগুলো পড়তে ইচ্ছার মতো: “ইনস্টল করো” নয়, “ইনস্টল করা আছে”। আর ফাইল বদলালে তবেই Nginx নতুন সেটিংস নেয়।'] },
            mistakes: [['Running a new playbook on all machines at once.', 'নতুন playbook একবারে সব মেশিনে চালানো।'], ['Writing passwords into the file. Use Ansible Vault or a secret store.', 'ফাইলেই পাসওয়ার্ড লেখা। Ansible Vault বা secret store ব্যবহার করুন।']],
            task: ['Write a playbook for two virtual machines: a user, a package, a file. Run it twice and compare the word "changed" in both results.', 'দুটি virtual machine-এর জন্য একটি playbook লিখুন: একজন ব্যবহারকারী, একটি package, একটি ফাইল। দুবার চালান, আর দুই ফলে “changed” কয়টি মিলিয়ে দেখুন।'], link: 'ansible',
            quiz: [
                { q: ['You run a correct playbook a second time. What should "changed" show?', 'ঠিকঠাক একটি playbook দ্বিতীয়বার চালালেন। “changed” কত দেখানোর কথা?'], right: '0', wrong: [['The same as before', 'আগের মতোই'], ['30', '30']], why: ['Everything is already as wished.', 'সবকিছু তো চাওয়া অবস্থাতেই আছে।'] },
                { q: ['What do you do before the run on 30 machines?', '৩০টি মেশিনে চালানোর আগে কী করবেন?'], right: ['Check, then try one machine', 'আগে দেখে নেব, তারপর একটি মেশিনে চালাব'], wrong: [['Hope', 'ভাগ্যের ওপর ছেড়ে দেব'], ['Turn the backups off', 'ব্যাকআপ বন্ধ করব']], why: ['A mistake spreads as fast as the right thing.', 'ঠিক কাজ যত দ্রুত ছড়ায়, ভুলও তত দ্রুত।'] },
            ] },
    ],
});
