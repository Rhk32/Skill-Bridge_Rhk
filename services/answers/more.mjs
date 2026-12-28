// Prepared answers for questions that a live answer got wrong on 28 Dec 2026, and some that are asked just as often.
export default [
{id:'base-case',ask:['base case','base case recursion'],around:'forget missing without happens if no function stop recursion না থাকলে ভুলে গেলে হবে',
en:{first:`
@@kind answer
@@answer
**A base case is the input for which a recursive function answers directly, without calling itself.** If you forget it, the calls do not stop by themselves. Each waiting call keeps its place on the call stack until the stack is full. Then the program usually ends with a stack overflow.

\`\`\`cpp
#include <iostream>

int sumTo(int n) {
    if (n == 0) return 0;      // base case
    return n + sumTo(n - 1);   // one step closer to 0
}

int main() {
    std::cout << sumTo(3) << "\\n"; // 6
}
\`\`\`
1. \`sumTo(3)\` waits for \`sumTo(2)\`, which waits for \`sumTo(1)\`, which waits for \`sumTo(0)\`.
2. \`sumTo(0)\` returns 0 at once.
3. Now the waiting calls finish: 1, then 3, then 6.

Without the line with the base case, \`sumTo(0)\` would call \`sumTo(-1)\`, then \`sumTo(-2)\`, and so on.
@@cases
- **Base case missing:** Python stops with a \`RecursionError\`, JavaScript with a \`RangeError\`. In C++ the program usually crashes.
- **Base case never reached:** \`sumTo(-1)\` never becomes 0, although the line is there. Write \`n <= 0\`, or refuse negative numbers.
- **Input too large:** a correct function can fill the stack too. Use a loop.
@@exceptions
- If a C++ compiler turns the calls into a loop, the stack may stay small. But then the program can run without an end instead of crashing. It is still wrong.
@@work
A program that searches folders calls itself for each folder inside. Its base case is a folder without subfolders. A link that points back to an upper folder breaks this, so such programs remember where they have already been.
`,deep:`
@@kind answer
@@answer
**A harder example: one base case is not enough.** Fibonacci numbers need the two numbers before them.

\`\`\`cpp
#include <iostream>

int fib(int n) {
    if (n <= 0) return 0;
    if (n == 1) return 1;
    return fib(n - 1) + fib(n - 2);
}

int main() {
    std::cout << fib(6) << "\\n"; // 8
}
\`\`\`
1. \`fib(2)\` calls \`fib(1)\` and \`fib(0)\`. Both must have an answer.
2. If \`n == 1\` were missing, \`fib(1)\` would call \`fib(0)\` and \`fib(-1)\`. Both give 0 here, so the calls stop, but \`fib(1)\` would be 0, and every result would be 0.
3. So a forgotten base case does not always crash. Sometimes it quietly gives a wrong number.
@@reason
**Two questions prove that a recursion ends.** Which value gets smaller with each call? Does it always reach a base case, without jumping over it? With \`n - 2\` and only \`n == 0\`, the start value 5 goes 5, 3, 1, -1 and jumps over 0.
@@exceptions
- **It ends, but far too late:** \`fib(50)\` has its base cases and still needs billions of calls, because it works out the same values again and again. Keep results that you already know (memoization), or use a loop.
@@check
A function halves a whole number with \`n / 2\` and stops only at \`n == 1\`. For which start value does it never stop?
`},
bn:{first:`
@@kind answer
@@answer
**Base case হলো সেই input, যার উত্তর recursive function নিজেকে আর call না করে সরাসরি দেয়।** এটি ভুলে গেলে call নিজে থেকে আর থামে না। অপেক্ষায় থাকা প্রতিটি call তার জায়গা stack-এ ধরে রাখে। একসময় stack ভরে যায়, আর প্রোগ্রাম সাধারণত stack overflow দিয়ে বন্ধ হয়ে যায়।

\`\`\`cpp
#include <iostream>

int sumTo(int n) {
    if (n == 0) return 0;      // base case
    return n + sumTo(n - 1);   // প্রতিবার 0-র এক ধাপ কাছে
}

int main() {
    std::cout << sumTo(3) << "\\n"; // 6
}
\`\`\`
1. \`sumTo(3)\` অপেক্ষা করে \`sumTo(2)\`-এর জন্য, সে \`sumTo(1)\`-এর জন্য, আর সে \`sumTo(0)\`-র জন্য।
2. \`sumTo(0)\` সঙ্গে সঙ্গে 0 ফেরত দেয়।
3. এবার অপেক্ষায় থাকা call-গুলো একে একে শেষ হয়: 1, তারপর 3, তারপর 6।

Base case-এর লাইনটি না থাকলে \`sumTo(0)\` call করত \`sumTo(-1)\`-কে, সে \`sumTo(-2)\`-কে, এভাবে চলতেই থাকত।
@@cases
- **Base case নেই:** Python থামে \`RecursionError\` দিয়ে, JavaScript থামে \`RangeError\` দিয়ে। C++-এ প্রোগ্রাম সাধারণত crash করে।
- **Base case আছে, কিন্তু সেখানে পৌঁছায় না:** \`sumTo(-1)\` কখনো 0 হয় না। তাই \`n <= 0\` লিখুন, অথবা ঋণাত্মক সংখ্যা নেবেনই না।
- **Input অনেক বড়:** function ঠিক থাকলেও stack ভরে যেতে পারে। তখন loop নিন।
@@exceptions
- C++ compiler কখনো কখনো call-গুলোকে loop বানিয়ে ফেলে, তখন stack ভরে না। কিন্তু তাতে প্রোগ্রাম crash না করে চলতেই থাকতে পারে। ভুলটি থেকেই যায়।
@@work
ফোল্ডার খোঁজার প্রোগ্রাম ভেতরের প্রতিটি ফোল্ডারের জন্য নিজেকে আবার call করে। যে ফোল্ডারের ভেতরে আর ফোল্ডার নেই, সেটিই তার base case। কোনো লিংক ওপরের ফোল্ডারে ফিরিয়ে নিলে সে আর থামত না। তাই এসব প্রোগ্রাম মনে রাখে কোথায় কোথায় যাওয়া হয়ে গেছে।
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: একটি base case-এ সব সময় চলে না।** Fibonacci সংখ্যা বের করতে আগের দুটি সংখ্যা লাগে।

\`\`\`cpp
#include <iostream>

int fib(int n) {
    if (n <= 0) return 0;
    if (n == 1) return 1;
    return fib(n - 1) + fib(n - 2);
}

int main() {
    std::cout << fib(6) << "\\n"; // 8
}
\`\`\`
1. \`fib(2)\` call করে \`fib(1)\` আর \`fib(0)\`-কে। দুটিরই উত্তর থাকতে হবে।
2. \`n == 1\` লাইনটি না থাকলে \`fib(1)\` call করত \`fib(0)\` আর \`fib(-1)\`-কে। এখানে দুটিই 0 দেয়, তাই call থামে। কিন্তু \`fib(1)\` হয়ে যায় 0, আর সব ফলই হয় 0।
3. তাই base case ভুলে গেলে সব সময় crash হয় না। কখনো কখনো চুপচাপ ভুল সংখ্যা আসে।
@@reason
**দুটি প্রশ্ন করলেই বোঝা যায় recursion থামবে কি না।** প্রতিটি call-এ কোন মানটি ছোট হচ্ছে? সেটি কি base case-এ পৌঁছাবেই, নাকি পাশ কাটিয়ে যেতে পারে? ধরুন \`n - 2\` করে কমছে, আর থামার শর্ত শুধু \`n == 0\`। তাহলে 5 থেকে শুরু করলে আসে 5, 3, 1, -1। 0-কে পাশ কাটিয়ে চলে যায়।
@@exceptions
- **থামে, কিন্তু অনেক দেরিতে:** \`fib(50)\`-এর base case আছে, তবু কয়েক হাজার কোটি call লাগে। কারণ একই মান সে বারবার বের করে। যা একবার বের হয়েছে, জমা রাখুন (memoization), অথবা loop নিন।
@@check
একটি function পূর্ণসংখ্যাকে \`n / 2\` দিয়ে অর্ধেক করে, আর থামে শুধু \`n == 1\` হলে। কোন মান দিয়ে শুরু করলে সেটি কখনো থামবে না?
`}},

{id:'caching',ask:['caching','cache'],around:'server backend web when not avoid don t না উচিত',
en:{first:`
@@kind concept
@@what
**Caching** means keeping a copy of a result close by, so that the next request does not have to fetch it or work it out again.
@@basis
You write the phone number of your doctor on a note at the door. The next time you do not open the thick phone book. But if the doctor gets a new number, your note is wrong until you change it. The note is the cache, and the phone book is the database.
@@importance
A product page is opened 10,000 times a day, but changes twice. Without a cache the database works out the same answer 10,000 times.
@@theory
- **Hit:** the copy is there and is used.
- **Miss:** there is no copy, so the program asks the database and stores the answer.
- **Lifetime (TTL):** after this time the copy no longer counts.
- **Delete on change:** when the data changes, the program deletes the copy.

Beginners most often store something and forget the last two points. Then people see old data.
@@example
\`\`\`javascript
const cache = new Map();
let asked = 0;
const fromDatabase = id => { asked++; return "product " + id; };

function getProduct(id) {
  if (!cache.has(id)) cache.set(id, fromDatabase(id));
  return cache.get(id);
}

getProduct(7); getProduct(7); getProduct(7);
console.log(asked); // 1
\`\`\`
1. The first call finds nothing (miss) and asks the database.
2. The second and third call find the copy (hit).
3. So three calls need the database only once. In a real program a lifetime is still missing here.
@@cases
- **Read often, changed rarely:** product lists, settings, pictures. Use a cache.
- **Slow calculation, same input:** a monthly report. Store the result.
@@exceptions
- **Do not cache what must be exact right now:** the balance before a payment, or the last seat. Ask the database.
- **Never store personal pages in a shared cache:** otherwise one person sees the data of another.
- **Every request is different:** then there are hardly any hits, and the cache only costs memory.
@@practice
A browser keeps the logo and the style files of a site. So the second page opens faster and uses less mobile data.
@@check
A price is cached for 10 minutes. The shop changes it after 2 minutes. What do visitors see, and what could the program do when the price changes?
`,deep:`
@@kind answer
@@answer
**A harder example: is a cache worth it?** A database query takes 50 ms, and a look into the cache takes 1 ms (made-up figures). Of 100 requests, 90 are hits.

1. A hit costs 1 ms. 90 hits cost 90 × 1 = 90 ms.
2. A miss costs both: 1 + 50 = 51 ms. 10 misses cost 10 × 51 = 510 ms.
3. Together that is 90 + 510 = 600 ms, so on average 600 / 100 = 6 ms instead of 50 ms.
4. With only 10 hits it is 10 × 1 + 90 × 51 = 4600 ms, so on average 46 ms. The cache now brings almost nothing.

So measure the share of hits before you add more memory.
@@reason
**The hard part is the change.** Update the database first, and then delete the copy. The next request fetches the new value. If you delete first, another request can put the old value back into the cache before the database has changed.
@@exceptions
- **Even the right order leaves a small gap.** A request that read the old value just before the change can still store it just after the delete. A short lifetime limits the damage.
- **Many copies end at the same moment:** all requests then hit the database together. Give the lifetimes a small random difference.
- **Several servers with their own memory:** each has its own copy. A shared cache such as Redis avoids different answers.
@@check
Your cache has 95% hits, but customers complain about old prices. What do you change: the size, the lifetime or the deleting?
`},
bn:{first:`
@@kind concept
@@what
**Caching** মানে কোনো ফলের একটি copy হাতের কাছে রেখে দেওয়া, যাতে পরের বার সেটি আবার আনতে বা হিসাব করতে না হয়।
@@basis
আপনি ডাক্তারের ফোন নম্বর একটি কাগজে লিখে দরজায় লাগিয়ে রাখলেন। পরের বার আর মোটা ফোন বই খুলতে হয় না। কিন্তু ডাক্তারের নম্বর বদলে গেলে কাগজটি না বদলানো পর্যন্ত আপনি ভুল নম্বরই দেখবেন। কাগজটি হলো cache, আর ফোন বইটি database।
@@importance
একটি পণ্যের পেজ দিনে 10,000 বার খোলা হয়, কিন্তু বদলায় মাত্র দুবার। Cache না থাকলে database একই উত্তর 10,000 বার তৈরি করে।
@@theory
- **Hit:** copy আছে, সেটিই ব্যবহার হলো।
- **Miss:** copy নেই, তাই প্রোগ্রাম database থেকে এনে জমা রাখল।
- **মেয়াদ (TTL):** এই সময় পার হলে copy আর চলে না।
- **বদলালে মুছে ফেলা:** আসল ডেটা বদলালে প্রোগ্রাম copy-টি মুছে দেয়।

নতুনরা প্রায়ই জমা রাখেন, কিন্তু শেষ দুটি কথা ভুলে যান। তখন মানুষ পুরোনো তথ্য দেখে।
@@example
\`\`\`javascript
const cache = new Map();
let asked = 0;
const fromDatabase = id => { asked++; return "product " + id; };

function getProduct(id) {
  if (!cache.has(id)) cache.set(id, fromDatabase(id));
  return cache.get(id);
}

getProduct(7); getProduct(7); getProduct(7);
console.log(asked); // 1
\`\`\`
1. প্রথম call কিছু পায় না (miss), তাই database-কে জিজ্ঞেস করে।
2. দ্বিতীয় আর তৃতীয় call copy-টি পেয়ে যায় (hit)।
3. তাই তিনটি call-এ database লাগে মাত্র একবার। আসল প্রোগ্রামে এর সঙ্গে মেয়াদও দিতে হবে।
@@cases
- **বারবার পড়া হয়, কম বদলায়:** পণ্যের তালিকা, সেটিংস, ছবি। এখানে cache রাখুন।
- **হিসাবে সময় লাগে, input একই:** মাসের রিপোর্ট। ফলটি জমা রাখুন।
@@exceptions
- **যা এই মুহূর্তে একদম ঠিক হওয়া চাই, তা cache করবেন না:** টাকা কাটার আগে account-এর ব্যালেন্স, বা শেষ সিটটি। সরাসরি database-কে জিজ্ঞেস করুন।
- **কারও ব্যক্তিগত পেজ সবার cache-এ রাখবেন না:** রাখলে একজনের তথ্য আরেকজন দেখে ফেলতে পারে।
- **প্রতিটি request আলাদা হলে:** hit প্রায় হয়ই না, cache শুধু memory খরচ করে।
@@practice
Browser একটি সাইটের লোগো আর style ফাইল নিজের কাছে রেখে দেয়। তাই দ্বিতীয় পেজটি তাড়াতাড়ি খোলে, মোবাইল ডেটাও কম লাগে।
@@check
একটি দাম 10 মিনিটের জন্য cache করা আছে। দোকান 2 মিনিট পরে দাম বদলাল। দর্শক কোন দাম দেখবে? দাম বদলালে প্রোগ্রাম কী করতে পারে?
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: cache রেখে কি সত্যিই লাভ হচ্ছে?** Database-এ একটি query লাগে 50 ms, আর cache-এ দেখতে লাগে 1 ms (বানানো সংখ্যা)। 100টি request-এর 90টি hit।

1. একটি hit-এ লাগে 1 ms। 90টিতে লাগে 90 × 1 = 90 ms।
2. একটি miss-এ দুটিই লাগে: 1 + 50 = 51 ms। 10টিতে লাগে 10 × 51 = 510 ms।
3. সব মিলিয়ে 90 + 510 = 600 ms। তাই গড়ে 600 / 100 = 6 ms, আগে লাগত 50 ms।
4. Hit মাত্র 10টি হলে লাগত 10 × 1 + 90 × 51 = 4600 ms, মানে গড়ে 46 ms। তখন cache রেখে প্রায় কোনো লাভ নেই।

তাই memory বাড়ানোর আগে মেপে দেখুন, কত ভাগ request hit হচ্ছে।
@@reason
**কঠিন কাজটি হলো বদল সামলানো।** আগে database বদলান, তারপর copy-টি মুছুন। পরের request তখন নতুন মানটি আনবে। আগে copy মুছলে সমস্যা হতে পারে: database বদলানোর আগেই অন্য কোনো request পুরোনো মানটি আবার cache-এ রেখে দেয়।
@@exceptions
- **ঠিক ক্রমে করলেও ছোট একটি ফাঁক থাকে।** কোনো request বদলের ঠিক আগে পুরোনো মান পড়ে, copy মোছার ঠিক পরে তা জমা রাখতে পারে। মেয়াদ ছোট রাখলে ক্ষতি কম হয়।
- **অনেক copy-র মেয়াদ একসঙ্গে শেষ হলে:** সব request একসঙ্গে database-এ গিয়ে পড়ে। তাই মেয়াদগুলো একটু এদিক-ওদিক করে দিন।
- **কয়েকটি server, প্রতিটির আলাদা memory:** প্রতিটিতে আলাদা copy থাকে। Redis-এর মতো একটি cache সবাই মিলে ব্যবহার করলে আলাদা আলাদা উত্তর আসে না।
@@check
আপনার cache-এ hit 95%, তবু ক্রেতারা পুরোনো দামের অভিযোগ করছেন। কোনটি বদলাবেন: cache-এর আকার, মেয়াদ, নাকি মোছার নিয়ম?
`}},

{id:'router-switch',ask:['router switch'],around:'network networking device',
en:{first:`
@@kind compare
@@answer
A **switch** connects devices inside one network and looks at their MAC addresses. A **router** connects different networks with each other and looks at the IP address.
@@names
Switch | Router
@@row
Connects | devices in the same network | different networks, such as home and internet
@@row
Decides by | MAC address | IP address
@@row
What it remembers | which device is behind which port | which way leads to which network
@@row
A message to everybody (broadcast) | goes to all ports of the network | normally stops here
@@example
An office has the network 192.168.1.0/24. Your computer is 192.168.1.10.
- **Printing on 192.168.1.20:** same network. The switch passes the data straight to the printer. The router is not needed.
- **Opening a website:** the address lies outside. Your computer sends the data to the router, usually 192.168.1.1, and the router sends it on to the internet.
@@cases
- **Ten computers and a printer in one room:** a switch with enough ports.
- **The office must reach the internet or another branch:** a router.
- **Two departments shall be separate:** two VLANs on the switch. For traffic between them you need something that routes.
@@exceptions
- The box at home is several devices in one: router, small switch and Wi-Fi access point.
- A layer 3 switch can also route between networks inside a company. For the way to the internet a router or a firewall is still usual.
`,deep:`
@@kind answer
@@answer
**A harder example: follow the addresses of one packet.** Computer A (192.168.1.10) sends something to server B (10.0.0.5) in another network. One router lies between them.

1. A compares: B is not in 192.168.1.0/24. So the packet must go to the router, 192.168.1.1.
2. A asks by ARP: "Which MAC address has 192.168.1.1?" It does not ask for the MAC address of B.
3. A sends the frame. **Destination MAC: the router. Destination IP: B.**
4. The switch reads only the MAC address and passes the frame to the port of the router.
5. The router removes the old frame, looks up the way to 10.0.0.0, lowers the TTL by 1 and builds a new frame. **Destination MAC: now B. Destination IP: still B.**

So the MAC addresses change on each section, while the IP addresses stay the same from start to end, as long as no NAT is in between.
@@reason
**Why both addresses exist:** a MAC address says who a device is, but not where it stands. An IP address contains the network, so a router needs only one entry for thousands of devices.
@@exceptions
- **NAT at home:** the router replaces your private source address with its public one. So here one IP address does change.
- **A switch does not know a MAC address yet:** it sends the frame to all other ports of the same VLAN and learns from the reply.
@@check
Two computers on the same switch have the addresses 192.168.1.5/24 and 192.168.2.5/24. Why can they not reach each other without a router?
`},
bn:{first:`
@@kind compare
@@answer
**Switch** একই network-এর ভেতরের যন্ত্রগুলোকে জোড়ে, আর দেখে তাদের MAC address। **Router** আলাদা আলাদা network-কে একে অন্যের সঙ্গে জোড়ে, আর দেখে IP address।
@@names
Switch | Router
@@row
কী জোড়ে | একই network-এর যন্ত্র | আলাদা network, যেমন বাসা আর ইন্টারনেট
@@row
কী দেখে পাঠায় | MAC address | IP address
@@row
কী মনে রাখে | কোন port-এ কোন যন্ত্র আছে | কোন network-এ কোন পথে যেতে হয়
@@row
সবার জন্য পাঠানো বার্তা (broadcast) | network-এর সব port-এ যায় | সাধারণত এখানেই থেমে যায়
@@example
একটি অফিসের network 192.168.1.0/24। আপনার কম্পিউটার 192.168.1.10।
- **192.168.1.20-এর প্রিন্টারে ছাপালেন:** একই network। Switch ডেটা সোজা প্রিন্টারে পাঠায়, router লাগে না।
- **একটি ওয়েবসাইট খুললেন:** ঠিকানাটি বাইরের। আপনার কম্পিউটার ডেটা পাঠায় router-কে, সাধারণত 192.168.1.1। Router সেটি ইন্টারনেটে পাঠায়।
@@cases
- **এক ঘরে দশটি কম্পিউটার আর একটি প্রিন্টার:** যথেষ্ট port আছে এমন একটি switch।
- **অফিস থেকে ইন্টারনেট বা অন্য শাখায় যেতে হবে:** router।
- **দুটি বিভাগকে আলাদা রাখতে হবে:** switch-এ দুটি VLAN। তাদের মধ্যে ডেটা পাঠাতে হলে এমন কিছু লাগবে, যা route করতে পারে।
@@exceptions
- বাসার বাক্সটির ভেতরে আসলে কয়েকটি যন্ত্র একসঙ্গে: router, ছোট switch আর Wi-Fi access point।
- Layer 3 switch কোম্পানির ভেতরের network-গুলোর মধ্যে route-ও করতে পারে। ইন্টারনেটে যাওয়ার পথে তবু সাধারণত router বা firewall থাকে।
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: একটি packet-এর ঠিকানাগুলো ধরে এগোনো।** কম্পিউটার A (192.168.1.10) অন্য network-এর server B-কে (10.0.0.5) কিছু পাঠাচ্ছে। মাঝে আছে একটি router।

1. A মিলিয়ে দেখে, B তো 192.168.1.0/24-এ নেই। তাই packet যাবে router-এর কাছে, 192.168.1.1।
2. A জিজ্ঞেস করে (ARP), "192.168.1.1-এর MAC address কী?" B-এর MAC address সে চায় না।
3. A frame পাঠায়। **গন্তব্যের MAC: router-এর। গন্তব্যের IP: B-এর।**
4. Switch শুধু MAC address পড়ে, আর frame-টি router-এর port-এ দেয়।
5. Router পুরোনো frame খুলে ফেলে, 10.0.0.0-এ যাওয়ার পথ দেখে, TTL 1 কমায়, তারপর নতুন frame বানায়। **গন্তব্যের MAC: এবার B-এর। গন্তব্যের IP: আগের মতোই B-এর।**

তাই পথের প্রতিটি অংশে MAC address বদলায়। কিন্তু মাঝে NAT না থাকলে IP address শুরু থেকে শেষ পর্যন্ত একই থাকে।
@@reason
**দুই রকম ঠিকানা কেন লাগে:** MAC address বলে যন্ত্রটি কে, কিন্তু কোথায় আছে তা বলে না। IP address-এর ভেতরেই network-এর পরিচয় থাকে। তাই হাজার হাজার যন্ত্রের জন্য router-এর একটি লাইন মনে রাখলেই চলে।
@@exceptions
- **বাসার NAT:** router আপনার ভেতরের ঠিকানার জায়গায় নিজের বাইরের ঠিকানা বসায়। তাই এখানে একটি IP address বদলায়।
- **Switch কোনো MAC address এখনো চেনে না:** তখন একই VLAN-এর বাকি সব port-এ frame-টি পাঠায়, আর উত্তর এলে শিখে নেয়।
@@check
একই switch-এ দুটি কম্পিউটার: 192.168.1.5/24 আর 192.168.2.5/24। Router ছাড়া তারা একে অন্যকে পায় না কেন?
`}},

{id:'cpc',ask:['cost per click','cpc','cost per click cpc'],around:'calculate digital marketing ads ad advert numbers number out',
en:{first:`
@@kind answer
@@answer
**Cost per click (CPC) is what you spent divided by the clicks you got.**

Example (made-up figures): an advert costs 6,000 taka and brings 150 clicks.

1. 6000 / 150 = 40, so one click costs 40 taka.
2. Of the 150 visitors, 6 buy something. 150 / 6 = 25, so you need 25 clicks for one sale.
3. 25 × 40 = 1000, so one sale costs 1,000 taka in advertising.
@@reason
The price of a click alone does not say whether the advert is worth it. If you earn 1,500 taka on each sale before advertising, 500 taka are left. If you earn 800 taka, you lose 200 with each sale.
@@cases
- **Two adverts for the same product:** compare the cost per sale, not only the CPC. The cheaper click can bring people who do not buy.
- **You pay per 1,000 views (CPM):** you can still work out the CPC: what you spent, divided by the clicks.
- **You want to set a limit:** profit per sale × share of visitors who buy. With 1,500 taka and 4% that is 1500 × 0.04 = 60 taka for a click at most.
@@exceptions
- No clicks: the CPC cannot be calculated, because you cannot divide by zero.
- The goal is only to become known: then views and reach say more than clicks.
@@work
Somebody who looks after search adverts compares CPC and cost per sale for each keyword. They stop the keywords that bring clicks, but no sales.
`,deep:`
@@kind answer
@@answer
**A harder example: which advert is better?** Both cost 10,000 taka (made-up figures).

- **Advert A:** 100,000 views, 500 clicks, 5 sales.
- **Advert B:** 40,000 views, 200 clicks, 8 sales.

1. CPC of A: 10000 / 500 = 20 taka. CPC of B: 10000 / 200 = 50 taka. A looks better.
2. Click rate: 500 / 100000 = 0.5% and 200 / 40000 = 0.5%. No difference.
3. Buyers among the visitors: 5 / 500 = 1% and 8 / 200 = 4%.
4. Cost per sale: 10000 / 5 = 2000 taka and 10000 / 8 = 1250 taka. **B is better,** although each click costs more.
@@reason
**The CPC mixes two things:** the price of 1,000 views and the click rate. A costs 100 taka for 1,000 views, and B costs 250. With a click rate of 0.5%, 1,000 views bring 5 clicks. So 100 / 5 = 20 and 250 / 5 = 50. If the CPC rises, first look which of the two has changed.
@@exceptions
- **5 and 8 sales are few.** The difference can be chance. Wait for more sales before you move the whole budget.
- **Some people buy days later.** Look at both adverts with the same time window.
- **Clicks by mistake** make the CPC look good, and nobody stays on the page.
@@check
Your CPC falls from 30 to 15 taka, and the cost per sale rises. What probably happened to the people who click?
`},
bn:{first:`
@@kind answer
@@answer
**Cost per click (CPC) বের করতে মোট খরচকে ক্লিকের সংখ্যা দিয়ে ভাগ করুন।**

উদাহরণ (বানানো সংখ্যা): একটি বিজ্ঞাপনে খরচ 6,000 টাকা, ক্লিক এসেছে 150টি।

1. 6000 / 150 = 40, তাই একটি ক্লিকের খরচ 40 টাকা।
2. 150 জন দর্শকের 6 জন কিছু কিনেছে। 150 / 6 = 25, মানে একটি বিক্রির জন্য 25টি ক্লিক লাগে।
3. 25 × 40 = 1000, তাই একটি বিক্রিতে বিজ্ঞাপনের খরচ 1,000 টাকা।
@@reason
শুধু ক্লিকের দাম দেখে বোঝা যায় না বিজ্ঞাপনে লাভ হচ্ছে কি না। বিজ্ঞাপনের খরচ বাদে প্রতি বিক্রিতে 1,500 টাকা থাকলে আপনার লাভ 500 টাকা। আর 800 টাকা থাকলে প্রতি বিক্রিতে 200 টাকা ক্ষতি।
@@cases
- **একই পণ্যের দুটি বিজ্ঞাপন:** শুধু CPC নয়, প্রতি বিক্রির খরচ মেলান। সস্তা ক্লিকে এমন মানুষও আসতে পারে, যারা কেনে না।
- **প্রতি 1,000 বার দেখানোর জন্য টাকা দেন (CPM):** তবু CPC বের করা যায়, মোট খরচকে ক্লিক দিয়ে ভাগ করে।
- **একটি সীমা ঠিক করতে চান:** প্রতি বিক্রির লাভ × দর্শকদের কত ভাগ কেনে। 1,500 টাকা আর 4% হলে 1500 × 0.04 = 60 টাকা। একটি ক্লিকে এর বেশি দেবেন না।
@@exceptions
- একটিও ক্লিক না এলে CPC বের করা যায় না, কারণ শূন্য দিয়ে ভাগ হয় না।
- শুধু পরিচিতি বাড়ানোই লক্ষ্য হলে ক্লিকের চেয়ে কত মানুষ দেখল, সেটি বেশি কাজে লাগে।
@@work
যিনি search বিজ্ঞাপন দেখাশোনা করেন, তিনি প্রতিটি keyword-এর CPC আর প্রতি বিক্রির খরচ মেলান। যে keyword-এ ক্লিক আসে কিন্তু বিক্রি হয় না, সেটি বন্ধ করে দেন।
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: কোন বিজ্ঞাপনটি ভালো?** দুটিতেই খরচ 10,000 টাকা (বানানো সংখ্যা)।

- **বিজ্ঞাপন A:** 100,000 বার দেখানো, 500 ক্লিক, 5টি বিক্রি।
- **বিজ্ঞাপন B:** 40,000 বার দেখানো, 200 ক্লিক, 8টি বিক্রি।

1. A-এর CPC: 10000 / 500 = 20 টাকা। B-এর CPC: 10000 / 200 = 50 টাকা। দেখে মনে হয় A ভালো।
2. ক্লিকের হার: 500 / 100000 = 0.5%, আর 200 / 40000 = 0.5%। কোনো তফাত নেই।
3. দর্শকদের মধ্যে ক্রেতা: 5 / 500 = 1%, আর 8 / 200 = 4%।
4. প্রতি বিক্রির খরচ: 10000 / 5 = 2000 টাকা, আর 10000 / 8 = 1250 টাকা। তাই **B-ই ভালো,** যদিও তার প্রতিটি ক্লিকের দাম বেশি।
@@reason
**CPC-র ভেতরে দুটি জিনিস মিশে থাকে:** 1,000 বার দেখানোর দাম আর ক্লিকের হার। 1,000 বার দেখাতে A-তে লাগে 100 টাকা, B-তে 250। ক্লিকের হার 0.5% হলে 1,000 বার দেখালে আসে 5টি ক্লিক। তাই 100 / 5 = 20 আর 250 / 5 = 50। CPC বাড়লে আগে দেখুন, দুটির মধ্যে কোনটি বদলেছে।
@@exceptions
- **5টি আর 8টি বিক্রি খুব কম।** তফাতটি এমনিতেও হতে পারে। পুরো বাজেট সরানোর আগে আরও বিক্রির অপেক্ষা করুন।
- **কেউ কেউ কয়েক দিন পরে কেনে।** দুটি বিজ্ঞাপনই একই সময় ধরে দেখুন।
- **ভুল করে চাপা ক্লিকে** CPC দেখতে ভালো লাগে, কিন্তু কেউ পেজে থাকে না।
@@check
আপনার CPC 30 থেকে কমে 15 টাকা হয়েছে, কিন্তু প্রতি বিক্রির খরচ বেড়েছে। যারা ক্লিক করছে, তাদের ব্যাপারে কী বোঝা যায়?
`}},

{id:'const',ask:['const','const cpp'],around:'keyword variable variables',
en:{first:`
@@kind concept
@@what
**const** in C++ is a promise: through this name the value will not be changed. The compiler checks the promise and stops you when you break it.
@@basis
A library lets you read a rare book in the reading room, but the desk takes your pen away. You can read everything and change nothing. The function that gets the book is the reader, and const is the missing pen.
@@importance
In a large program many functions see the same data. Without const you must read every one of them to know who changes a price. With const the compiler has already checked it.
@@theory
- **Variable:** \`const int maxUsers = 50;\` needs its value at once and keeps it.
- **Parameter:** \`const std::string& name\` reads the original without copying it, and cannot change it.
- **Member function:** \`int size() const\` promises not to change the object.

Beginners most often leave const out of parameters that are only read. Then nobody can see what the function will do.
@@example
\`\`\`cpp
#include <iostream>
#include <string>

std::size_t countLetters(const std::string& word) {
    // word += "!";   // error: word is const
    return word.size();
}

int main() {
    const std::string city = "Dhaka";
    std::cout << countLetters(city) << "\\n"; // 5
}
\`\`\`
1. \`city\` gets its value once.
2. \`word\` is another name for \`city\`. Nothing is copied.
3. \`word.size()\` only reads, so it is allowed, and 5 is printed.
@@cases
- **Fixed values:** \`const double vat = 0.15;\` has a name and cannot be changed by mistake.
- **Large objects:** pass them as \`const T&\` when the function only reads.
@@exceptions
- **A function has to change its parameter:** then leave const out.
- **Pointers have two places for it:** \`const int* p\` protects the number, \`int* const p\` protects the pointer. In the second case \`*p = 7\` is allowed, but \`p\` must always point to the same variable.
@@practice
A game has \`int score() const\` for the display and \`void addPoints(int points)\` for the rules. The display receives the game as \`const Game&\`, so it can show the score but cannot change it.
@@check
Which line fails, and why: \`const int a = 5;\` or \`a = 6;\`?
`,deep:`
@@kind answer
@@answer
**A harder example: const with an object and with pointers.**

\`\`\`cpp
#include <iostream>

class Counter {
public:
    void add() { ++value; }
    int get() const { return value; }
private:
    int value = 0;
};

void show(const Counter& c) {
    std::cout << c.get() << "\\n"; // 1
    // c.add();                    // error: add() is not const
}

int main() {
    Counter c;
    c.add();
    show(c);
    int a = 1, b = 2;
    int* const p = &a;
    *p = 7;                        // allowed: the number changes
    // p = &b;                     // error: the pointer is const
    std::cout << a + b << "\\n";   // 9
}
\`\`\`
1. \`show\` sees \`c\` as const, so it may call only member functions with const behind them.
2. If you forget const behind \`get()\`, \`show\` no longer compiles, although \`get\` changes nothing.
3. \`p\` always points to \`a\`. Through \`*p\` it changes \`a\` to 7, and 7 + 2 = 9.
@@reason
**Read it from right to left:** \`int* const p\` is "p is a constant pointer to int". \`const int* p\` is "p is a pointer to an int that is const".
@@exceptions
- **const belongs to the name, not always to the value.** With \`int x = 1; const int& r = x;\` you cannot change \`x\` through \`r\`, but \`x = 2;\` is still allowed, and then \`r\` shows 2.
- **const or constexpr:** \`constexpr\` asks for a value that the compiler can work out. A const value may be known only when the program runs.
- **mutable** allows a const function to change one marked member, for example a stored result.
@@check
Why may \`const int& r = 5;\` be written, but not \`int& r = 5;\`?
`},
bn:{first:`
@@kind concept
@@what
C++-এ **const** হলো একটি কথা দেওয়া: এই নাম দিয়ে মানটি আর বদলানো হবে না। Compiler সেটি মিলিয়ে দেখে, কথা না রাখলে থামিয়ে দেয়।
@@basis
লাইব্রেরি আপনাকে দামি একটি বই পড়তে দিল, কিন্তু দরজায় কলমটি রেখে দিল। আপনি সব পড়তে পারবেন, কিছু বদলাতে পারবেন না। যে function বইটি পেল সে হলো পাঠক, আর const মানে তার হাতে কলম নেই।
@@importance
বড় প্রোগ্রামে অনেক function একই ডেটা দেখে। const না থাকলে কে দাম বদলাচ্ছে তা জানতে সবগুলো পড়তে হয়। const থাকলে compiler আগেই তা দেখে রেখেছে।
@@theory
- **Variable:** \`const int maxUsers = 50;\` মানটি শুরুতেই দিতে হয়, পরে আর বদলায় না।
- **Parameter:** \`const std::string& name\` copy না করেই আসলটি পড়ে, কিন্তু বদলাতে পারে না।
- **Member function:** \`int size() const\` কথা দেয়, object-টি বদলাবে না।

যে parameter শুধু পড়া হয়, নতুনরা প্রায়ই তাতে const দিতে ভুলে যান। তখন বোঝা যায় না function-টি কী করবে।
@@example
\`\`\`cpp
#include <iostream>
#include <string>

std::size_t countLetters(const std::string& word) {
    // word += "!";   // error: word is const
    return word.size();
}

int main() {
    const std::string city = "Dhaka";
    std::cout << countLetters(city) << "\\n"; // 5
}
\`\`\`
1. \`city\` একবারই মান পায়।
2. \`word\` হলো \`city\`-রই আরেকটি নাম। কিছু copy হয় না।
3. \`word.size()\` শুধু পড়ে, তাই চলে, আর দেখায় 5।
@@cases
- **বাঁধা মান:** \`const double vat = 0.15;\` মানটির একটি নাম হলো, ভুল করেও আর বদলানো যাবে না।
- **বড় object:** function শুধু পড়লে \`const T&\` দিয়ে পাঠান।
@@exceptions
- **Function-এর কাজই parameter বদলানো:** তখন const দেবেন না।
- **Pointer-এ const দুই জায়গায় বসতে পারে:** \`const int* p\` সংখ্যাটিকে বাঁচায়, \`int* const p\` বাঁচায় pointer-কে। দ্বিতীয়টিতে \`*p = 7\` লেখা যায়, কিন্তু \`p\` সব সময় একই variable-এর দিকে থাকে।
@@practice
একটি গেমে পর্দার জন্য আছে \`int score() const\`, আর নিয়মের জন্য \`void addPoints(int points)\`। পর্দার অংশটি গেমকে পায় \`const Game&\` হিসেবে। তাই সে score দেখাতে পারে, বদলাতে পারে না।
@@check
কোন লাইনে ভুল হবে, আর কেন: \`const int a = 5;\` নাকি \`a = 6;\`?
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: object আর pointer-এর সঙ্গে const।**

\`\`\`cpp
#include <iostream>

class Counter {
public:
    void add() { ++value; }
    int get() const { return value; }
private:
    int value = 0;
};

void show(const Counter& c) {
    std::cout << c.get() << "\\n"; // 1
    // c.add();                    // error: add() is not const
}

int main() {
    Counter c;
    c.add();
    show(c);
    int a = 1, b = 2;
    int* const p = &a;
    *p = 7;                        // allowed: the number changes
    // p = &b;                     // error: the pointer is const
    std::cout << a + b << "\\n";   // 9
}
\`\`\`
1. \`show\`-এর কাছে \`c\` হলো const। তাই সে শুধু সেই member function-ই call করতে পারে, যার পেছনে const লেখা আছে।
2. \`get()\`-এর পেছনে const লিখতে ভুলে গেলে \`show\` আর compile হয় না, যদিও \`get\` কিছুই বদলায় না।
3. \`p\` সব সময় \`a\`-র দিকেই থাকে। \`*p\` দিয়ে সে \`a\`-কে 7 করে দেয়, আর 7 + 2 = 9।
@@reason
**ডান দিক থেকে বাঁ দিকে পড়ুন:** \`int* const p\` মানে "p একটি const pointer, যা int-এর দিকে থাকে"। \`const int* p\` মানে "p একটি pointer, যার int-টি const"।
@@exceptions
- **const থাকে নামের সঙ্গে, সব সময় মানের সঙ্গে নয়।** \`int x = 1; const int& r = x;\` লিখলে \`r\` দিয়ে \`x\` বদলানো যায় না। কিন্তু \`x = 2;\` লেখা যায়, আর তখন \`r\`-ও 2 দেখায়।
- **const নাকি constexpr:** \`constexpr\`-এর মান compiler-কেই বের করতে পারতে হয়। const মান প্রোগ্রাম চলার সময়ও জানা যেতে পারে।
- **mutable** লেখা থাকলে const function-ও সেই একটি member বদলাতে পারে, যেমন জমা রাখা কোনো ফল।
@@check
\`const int& r = 5;\` লেখা যায়, কিন্তু \`int& r = 5;\` লেখা যায় না। কেন?
`}},

{id:'mode',ask:['mode','mode statistics','mean median mode','mode data','mode repeated'],around:'average value values same data repeated statistics which take choose আমার থাকলে এলে নেব নেবো',
en:{first:`
@@kind answer
@@answer
**If you want to know which value comes most often, take the mode.** If you want a typical value in the middle, take the median. If the total matters, take the mean. Repeated values alone are no reason to avoid the mean or the median: each repeat simply counts as one more value.

Example: seven customers buy shoes in the sizes 38, 38, 38, 40, 41, 42, 43.
- **Mode:** 38, because it comes 3 times.
- **Median:** 40, the fourth of the seven sorted values.
- **Mean:** 280 / 7 = 40.

A shop that wants to order more needs the mode here. The mean says 40, but size 40 was sold only once.
@@cases
- **Sizes, colours, answers in a survey:** mode. For colours it is the only one of the three that works.
- **Salaries or waiting times:** median, because a few values are often very large.
- **Use for each day, when you need the total:** mean.
@@exceptions
- **Two values come equally often:** then there are two modes. Name both.
- **Hardly any value repeats,** such as exact weights: then the mode says nothing. Make groups first, for example 50 to 59 kg.
@@work
A clothes shop looks at the most sold size of each model before it orders. An average size of 39.6 cannot be put on any shelf.
`,deep:`
@@kind answer
@@answer
**A harder example: are the repeats real or a mistake?** A table of delivery times holds 20, 25, 25, 25, 60 minutes (made-up figures).

1. **Look at the order numbers.** If the three 25s belong to three orders, they are real. Keep all of them.
2. Then the mean is (20 + 25 + 25 + 25 + 60) / 5 = 31, and the median is 25.
3. If the same order was stored three times, keep it once: 20, 25, 60.
4. Now the mean is (20 + 25 + 60) / 3 = 35, and the median is still 25.

So first find out where the repeats come from. Never delete rows only because a value is the same.
@@reason
**A repeated value is a fact about how often something happens.** If 60 of 100 customers wait 25 minutes, that belongs in the average. Only a row that was stored twice by mistake counts something that did not happen.
@@exceptions
- **Many zeros:** if 80 of 100 people buy nothing, the median is 0 and hides the buyers. Report two numbers: the share of buyers, and the average of the buyers.
- **A value such as 999 or -1 repeated:** this often means "not known". Take it out before you calculate.
@@check
In a table the age 0 comes 400 times. What could it mean, and how do you find out?
`},
bn:{first:`
@@kind answer
@@answer
**কোন মানটি সবচেয়ে বেশি বার এসেছে তা জানতে চাইলে প্রচুরক (mode) নিন।** মাঝামাঝি একটি সাধারণ মান চাইলে মধ্যক নিন। আর মোট কত, সেটি জরুরি হলে গড় নিন। একই মান বারবার এলেই গড় বা মধ্যক বাদ দিতে হয় না। যতবার আসে, ততটি মান হিসেবেই ধরা হয়।

উদাহরণ: সাতজন ক্রেতা যে মাপের জুতা কিনেছেন: 38, 38, 38, 40, 41, 42, 43।
- **প্রচুরক:** 38, কারণ এটি এসেছে 3 বার।
- **মধ্যক:** 40, সাজানো সাতটি মানের চতুর্থটি।
- **গড়:** 280 / 7 = 40।

দোকান নতুন জুতা আনতে চাইলে এখানে প্রচুরক লাগবে। গড় বলছে 40, কিন্তু 40 মাপের জুতা বিক্রি হয়েছে মাত্র একটি।
@@cases
- **মাপ, রং বা জরিপের উত্তর:** প্রচুরক। রঙের বেলায় তিনটির মধ্যে শুধু এটিই কাজ করে।
- **বেতন বা অপেক্ষার সময়:** মধ্যক, কারণ কয়েকটি মান প্রায়ই খুব বড় হয়।
- **প্রতিদিনের খরচ, যেখানে মোট জানা দরকার:** গড়।
@@exceptions
- **দুটি মান সমান বার এলে** প্রচুরক দুটি। দুটিই জানান।
- **কোনো মান প্রায় ফিরেই আসে না,** যেমন একদম মাপা ওজন: তখন প্রচুরক কিছু বলে না। আগে ভাগ করে নিন, যেমন 50 থেকে 59 কেজি।
@@work
একটি কাপড়ের দোকান অর্ডার দেওয়ার আগে দেখে, কোন মাপটি সবচেয়ে বেশি বিক্রি হয়েছে। গড় মাপ 39.6 দিয়ে কোনো তাক ভরা যায় না।
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: মানগুলো সত্যিই বারবার এসেছে, নাকি ভুল করে?** ডেলিভারির সময়ের একটি তালিকায় আছে 20, 25, 25, 25, 60 মিনিট (বানানো সংখ্যা)।

1. **অর্ডার নম্বর দেখুন।** তিনটি 25 তিনটি আলাদা অর্ডারের হলে সেগুলো আসল। সবগুলো রাখুন।
2. তখন গড় (20 + 25 + 25 + 25 + 60) / 5 = 31, আর মধ্যক 25।
3. একই অর্ডার ভুল করে তিনবার জমা হলে একবার রাখুন: 20, 25, 60।
4. এবার গড় (20 + 25 + 60) / 3 = 35, আর মধ্যক আগের মতোই 25।

তাই আগে জানুন, একই মান কেন বারবার এসেছে। শুধু মান এক বলেই কোনো সারি মুছবেন না।
@@reason
**একটি মান বারবার আসা মানে ঘটনাটি আসলেই বেশি ঘটে।** 100 জনের 60 জন 25 মিনিট অপেক্ষা করলে গড়ে তা থাকতেই হবে। শুধু ভুল করে দুবার জমা হওয়া সারিই এমন কিছু গোনে, যা ঘটেনি।
@@exceptions
- **অনেক শূন্য থাকলে:** 100 জনের 80 জন কিছু না কিনলে মধ্যক হয় 0, আর ক্রেতারা আড়ালে পড়ে যায়। দুটি সংখ্যা জানান: কত ভাগ মানুষ কেনে, আর যারা কেনে তাদের গড়।
- **999 বা -1 বারবার এলে:** এর মানে প্রায়ই "জানা নেই"। হিসাবের আগে এগুলো বাদ দিন।
@@check
একটি তালিকায় বয়স 0 এসেছে 400 বার। এর মানে কী হতে পারে? আপনি কীভাবে জানবেন?
`}},

{id:'process-thread',ask:['process thread'],around:'operating system os programming',
en:{first:`
@@kind compare
@@answer
A **process** is a running program with its own memory. A **thread** is one line of work inside a process, and all threads of a process share its memory.
@@names
Process | Thread
@@row
Memory | its own, separated from others | shared with the other threads of the process
@@row
Starting one | takes more time and memory | quicker and lighter
@@row
If it crashes | other processes usually go on | usually the whole process ends
@@row
Passing data on | needs a way such as a pipe or a socket | reads the same variables, but needs locks
@@example
A program must make 100 photos smaller on a computer with 4 cores.
- **4 threads:** all of them see the same list of photos. They need a lock, so that no two take the same photo.
- **4 processes:** each gets 25 photos. Nothing can be mixed up, but each process loads the program for itself.

If one damaged photo crashes the work, the 4 threads end together, while of the 4 processes the other 3 go on.
@@cases
- **Parts must be protected from each other,** such as the tabs of a browser: processes.
- **Parts work on the same data in memory,** such as a game: threads.
@@exceptions
- In the usual version of Python (CPython) only one thread at a time runs Python code. For heavy calculation processes help there, while threads help with waiting for the network.
`,deep:`
@@kind answer
@@answer
**A harder example: two threads count together and lose something.** Both do \`count = count + 1\`. The start value is 5.

1. Thread A reads 5.
2. Before A writes, thread B also reads 5.
3. A writes 6.
4. B writes 6 too.

Two additions, but the result is 6 instead of 7. This is called a race condition. It happens rarely and at random, so a test can pass a hundred times.

**The solution:** a lock (mutex) around the three steps read, add and write. B then has to wait until A is finished, reads 6 and writes 7.
@@reason
**Two processes do not have this problem with normal variables,** because each has its own \`count\`. But then the results must be joined at the end. So you pay either with locks or with passing data on.
@@exceptions
- **Two locks can block each other:** A holds lock 1 and waits for 2, and B holds 2 and waits for 1. This is a deadlock. Always take the locks in the same order.
- **More threads are not always faster.** With 4 cores and pure calculation, 40 threads bring little, and changing between them costs time.
- **Processes meet again at shared things** such as a file or a database. There they need rules too.
@@check
Two threads only read the same list, and nobody changes it. Do they need a lock?
`},
bn:{first:`
@@kind compare
@@answer
**Process** হলো চালু থাকা একটি প্রোগ্রাম, যার নিজের আলাদা memory আছে। **Thread** হলো process-এর ভেতরে চলা একটি কাজের ধারা। একই process-এর সব thread একই memory ব্যবহার করে।
@@names
Process | Thread
@@row
Memory | নিজের, অন্যদের থেকে আলাদা | process-এর বাকি thread-দের সঙ্গে একই
@@row
চালু করা | সময় আর memory বেশি লাগে | দ্রুত আর হালকা
@@row
একটি crash করলে | অন্য process সাধারণত চলতে থাকে | সাধারণত পুরো process বন্ধ হয়
@@row
ডেটা দেওয়া-নেওয়া | pipe বা socket-এর মতো পথ লাগে | একই variable পড়ে, তবে lock লাগে
@@example
4 core-এর একটি কম্পিউটারে 100টি ছবি ছোট করতে হবে।
- **4টি thread:** সবাই ছবির একই তালিকা দেখে। দুজন যেন একই ছবি না নেয়, তাই lock লাগে।
- **4টি process:** প্রতিটি 25টি করে ছবি পায়। কিছু মিশে যাওয়ার ভয় নেই, কিন্তু প্রতিটিকে প্রোগ্রামটি আলাদা করে load করতে হয়।

নষ্ট একটি ছবির জন্য crash হলে 4টি thread একসঙ্গে বন্ধ হয়। আর 4টি process-এর বাকি 3টি চলতেই থাকে।
@@cases
- **একটির সমস্যা যেন অন্যটিতে না যায়,** যেমন browser-এর tab: process।
- **সবাই memory-র একই ডেটা নিয়ে কাজ করে,** যেমন গেম: thread।
@@exceptions
- সাধারণ Python-এ (CPython) এক সময়ে একটি thread-ই Python কোড চালায়। তাই ভারী হিসাবে process ভালো, আর network-এর জন্য অপেক্ষার কাজে thread চলে।
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: দুটি thread একসঙ্গে গুনতে গিয়ে একটি হারিয়ে ফেলে।** দুজনই করে \`count = count + 1\`। শুরুতে মান 5।

1. Thread A পড়ে 5।
2. A লেখার আগেই thread B-ও পড়ে 5।
3. A লেখে 6।
4. B-ও লেখে 6।

দুবার যোগ হলো, কিন্তু ফল 7 না হয়ে 6। একে বলে race condition। এটি কম ঘটে, আর কখন ঘটবে বলা যায় না। তাই পরীক্ষা একশবার পাসও করতে পারে।

**সমাধান:** পড়া, যোগ করা আর লেখা, এই তিন ধাপ একটি lock-এর (mutex) ভেতরে রাখুন। তখন A শেষ না করা পর্যন্ত B অপেক্ষা করে, তারপর 6 পড়ে 7 লেখে।
@@reason
**দুটি process-এ সাধারণ variable নিয়ে এই সমস্যা হয় না,** কারণ প্রতিটির নিজের \`count\` আছে। কিন্তু শেষে ফলগুলো জোড়া দিতে হয়। তাই হয় lock সামলাতে হয়, নয়তো ডেটা দেওয়া-নেওয়া।
@@exceptions
- **দুটি lock একে অন্যকে আটকে দিতে পারে:** A ধরে আছে lock 1, চায় 2। B ধরে আছে 2, চায় 1। একে বলে deadlock। তাই সব সময় একই ক্রমে lock নিন।
- **Thread বাড়ালেই দ্রুত হয় না।** 4 core-এ শুধু হিসাবের কাজে 40টি thread দিয়ে তেমন লাভ নেই, উল্টো এক thread থেকে আরেকটিতে যেতে সময় নষ্ট হয়।
- **ফাইল বা database সবার জন্য একই।** সেখানে process-দেরও নিয়ম মেনে চলতে হয়।
@@check
দুটি thread একই তালিকা শুধু পড়ে, কেউ বদলায় না। তাদের কি lock লাগবে?
`}},

{id:'get-post',ask:['get post','get post request','get post http','get post method','get post http request','get post http method'],around:'api web rest',
en:{first:`
@@kind compare
@@answer
**GET** asks a server for something and should change nothing there. **POST** sends something to the server, usually so that it creates or changes something.
@@names
GET | POST
@@row
Purpose | read | send or create
@@row
Where the data stands | in the address, behind the ? | usually in the body of the request
@@row
Sent twice | should do no harm | can create the thing twice
@@row
Bookmark and cache | works well | normally not
@@example
An online shop:
- **GET** \`/products?colour=red\` shows red products. You can reload the page or send the link to a friend, and nothing changes.
- **POST** \`/orders\` with the body \`{"product": 7, "amount": 1}\` places an order. Sent twice, it can become two orders.
@@cases
- **Search, filter, open a page:** GET. So people can share the address.
- **Sign in, upload, pay:** POST. A password must not stand in the address, because addresses are kept in the browser history and in server logs.
@@exceptions
- **POST is not secret by itself.** Without HTTPS others on the way can read both.
- **Never delete with a GET link.** Programs that follow or preload links would trigger it.
`,deep:`
@@kind answer
@@answer
**A harder example: the payment that arrives twice.** Somebody presses "Pay", and the connection breaks before the answer comes. Has it worked? The app does not know.

1. With GET it could simply ask again. With POST, a second try could take the money twice.
2. So the app creates a random key before the first try, and sends it along: \`Idempotency-Key: 8f3a\`.
3. The server stores the key together with the result.
4. The second try carries the same key. The server finds it and sends the stored result, without a second payment.
@@reason
**The words behind this:** *safe* means that a request is only for reading (GET). *Idempotent* means that sending it several times has the same effect as once. GET, PUT and DELETE should be idempotent, while POST does not promise it. That is why the browser asks before it sends a form again.
@@exceptions
- **This is an agreement, not a lock.** A badly written server can change data with GET. The programmer has to keep the rule.
- **PUT and PATCH:** PUT replaces the whole thing, PATCH changes a part of it.
- **Very long searches** may not fit into an address. Then many APIs use POST for reading.
@@check
Why is \`GET /account/delete\` dangerous, even if only signed-in people can open it?
`},
bn:{first:`
@@kind compare
@@answer
**GET** দিয়ে server-এর কাছে কিছু চাওয়া হয়, তাতে সেখানে কিছু বদলানোর কথা নয়। **POST** দিয়ে server-কে কিছু পাঠানো হয়, সাধারণত নতুন কিছু তৈরি করতে বা বদলাতে।
@@names
GET | POST
@@row
কাজ | পড়া | পাঠানো বা তৈরি করা
@@row
ডেটা কোথায় থাকে | ঠিকানায়, ?-এর পরে | সাধারণত request-এর body-তে
@@row
দুবার পাঠালে | ক্ষতি হওয়ার কথা নয় | জিনিসটি দুবার তৈরি হতে পারে
@@row
Bookmark আর cache | ভালোভাবে হয় | সাধারণত হয় না
@@example
একটি অনলাইন দোকান:
- **GET** \`/products?colour=red\` লাল পণ্যগুলো দেখায়। পেজ আবার খুলুন বা বন্ধুকে লিংক পাঠান, কিছুই বদলায় না।
- **POST** \`/orders\`, body-তে \`{"product": 7, "amount": 1}\`, একটি অর্ডার দেয়। দুবার গেলে দুটি অর্ডার হয়ে যেতে পারে।
@@cases
- **খোঁজা, বাছাই করা, পেজ খোলা:** GET। তাই ঠিকানাটি অন্যকে পাঠানো যায়।
- **Sign in, ফাইল পাঠানো, টাকা দেওয়া:** POST। পাসওয়ার্ড ঠিকানায় রাখা যাবে না, কারণ ঠিকানা browser-এর history আর server-এর log-এ থেকে যায়।
@@exceptions
- **POST নিজে থেকে গোপন নয়।** HTTPS না থাকলে পথে অন্যরা দুটিই পড়তে পারে।
- **GET লিংক দিয়ে কখনো কিছু মুছবেন না।** যেসব প্রোগ্রাম লিংক ধরে ধরে যায় বা আগে থেকে খুলে রাখে, তারাই মুছে ফেলবে।
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: একই টাকা দুবার চলে যাওয়া।** কেউ "Pay" চাপলেন, আর উত্তর আসার আগেই সংযোগ কেটে গেল। টাকা গেছে কি? অ্যাপ জানে না।

1. GET হলে আবার জিজ্ঞেস করলেই চলত। POST দ্বিতীয়বার পাঠালে টাকা দুবার কাটতে পারে।
2. তাই অ্যাপ প্রথমবারের আগেই একটি এলোমেলো key তৈরি করে সঙ্গে পাঠায়: \`Idempotency-Key: 8f3a\`।
3. Server ফলের সঙ্গে key-টিও জমা রাখে।
4. দ্বিতীয়বার একই key আসে। Server সেটি চিনে জমা রাখা ফলটি পাঠায়, টাকা আর কাটে না।
@@reason
**এর পেছনের দুটি শব্দ:** *safe* মানে request-টি শুধু পড়ার জন্য (GET)। *Idempotent* মানে কয়েকবার পাঠালেও ফল একবারের মতোই। GET, PUT আর DELETE এমন হওয়ার কথা, কিন্তু POST সেই কথা দেয় না। এজন্যই ফরম আবার পাঠানোর আগে browser জিজ্ঞেস করে নেয়।
@@exceptions
- **এটি একটি নিয়ম, তালা নয়।** খারাপভাবে লেখা server GET দিয়েও ডেটা বদলাতে পারে। নিয়মটি মানতে হয় প্রোগ্রামারকেই।
- **PUT আর PATCH:** PUT পুরো জিনিসটি বদলে দেয়, PATCH বদলায় একটি অংশ।
- **খুব লম্বা search** ঠিকানায় না-ও ধরতে পারে। তখন অনেক API পড়ার কাজেও POST ব্যবহার করে।
@@check
শুধু sign in করা মানুষই খুলতে পারে, তবু \`GET /account/delete\` বিপজ্জনক কেন?
`}}
];
