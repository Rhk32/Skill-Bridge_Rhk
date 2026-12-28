// Prepared answers for the questions that got a wrong or no answer in the live test of version 5.6.
export default [
{id:'subnet-mask',ask:['subnet mask','subnet','subnetting'],around:'network networking ip address ipv4',
en:{first:`
@@kind concept
@@what
A **subnet mask** says which part of an IP address names the network and which part names the device. A **subnet** is one such network.
@@basis
In a phone number, the first digits name the area and the rest name one line in it. The subnet mask tells how many of the first digits belong to the area.
@@importance
Before your computer sends something, it must know: is the other device in my own network, or do I need the router? The mask answers that.
@@theory
- **32 bits:** first only ones, then only zeros. The ones cover the network part, the zeros the device part.
- **Short form:** \`255.255.255.0\` has 24 ones, so people write \`/24\`.
- **More ones, smaller subnet:** fewer bits are left for the devices.
- **Two addresses are reserved:** the first names the network itself, and the last (broadcast) reaches everybody in it.

Beginners most often think that /25 is larger than /24. It is half as large.
@@example
The address is 192.168.1.10 with the mask 255.255.255.0, so /24.
1. 24 bits are the network part: 192.168.1.
2. 32 - 24 = 8 bits are left for devices.
3. 8 bits give 2^8 = 256 addresses. Without the two reserved ones, 256 - 2 = 254 devices fit.
4. 192.168.1.77 is in the same network. 192.168.2.77 is not, so the way there goes through the router.
@@cases
- **Home or small office:** /24 is usual and has room for 254 devices.
- **A department with 50 devices:** /26 is enough, with 64 - 2 = 62 devices.
@@exceptions
- **A direct line between two routers:** /31 is allowed, and there both addresses are used. Nothing is reserved.
@@practice
A company gives the guests' Wi-Fi a subnet of its own. Then a rule in the firewall can keep guests away from the office computers.
@@check
How many devices fit into a /27 network?
`,deep:`
@@kind answer
@@answer
**A harder example: in which subnet is 192.168.1.77/26?**

1. /26 leaves 32 - 26 = 6 bits for devices. So each subnet has 2^6 = 64 addresses.
2. The subnets in the last number therefore start at 0, 64, 128 and 192.
3. 77 lies between 64 and 127. So the **network address is 192.168.1.64**.
4. The last address is 64 + 64 - 1 = 127, so the **broadcast address is 192.168.1.127**.
5. Devices can have 192.168.1.65 to 192.168.1.126.

As a mask, /26 is 255.255.255.192, because 256 - 64 = 192.
@@reason
**The computer does this with AND, bit by bit:** a bit of the address stays where the mask has a 1, and becomes 0 where the mask has a 0. 77 is 01001101 and 192 is 11000000. What stays is 01000000, and that is 64.
@@exceptions
- **Two devices on one cable with different masks:** one thinks the other is near, and the other sends to the router. Then the connection works only partly or not at all. Give all devices of a subnet the same mask.
- **IPv6** has no such mask in dotted form. It writes only the prefix length, and a normal network there is /64.
@@check
Are 10.0.0.30/27 and 10.0.0.35/27 in the same subnet?
`},
bn:{first:`
@@kind concept
@@what
**Subnet mask** বলে দেয়, IP address-এর কোন অংশটি network-এর আর কোন অংশটি যন্ত্রের। এমন একটি network-কেই বলে **subnet**।
@@basis
ফোন নম্বরের প্রথম কয়েকটি সংখ্যা এলাকার, বাকিগুলো সেই এলাকার একটি ফোনের। প্রথম কয়টি সংখ্যা এলাকার, subnet mask ঠিক সেটিই বলে দেয়।
@@importance
কিছু পাঠানোর আগে আপনার কম্পিউটারকে জানতে হয়: অন্য যন্ত্রটি কি আমার নিজের network-এ, নাকি router লাগবে? Mask দেখেই সে এটি বোঝে।
@@theory
- **32টি bit:** প্রথমে শুধু 1, তারপর শুধু 0। 1-গুলো network-এর অংশ, 0-গুলো যন্ত্রের অংশ।
- **ছোট করে লেখা:** \`255.255.255.0\`-তে 24টি 1 আছে, তাই লেখা হয় \`/24\`।
- **1 যত বেশি, subnet তত ছোট:** কারণ যন্ত্রের জন্য তত কম bit থাকে।
- **দুটি address আলাদা রাখা থাকে:** প্রথমটি network-এর নিজের নাম, আর শেষটি (broadcast) দিয়ে সবাইকে একসঙ্গে পাঠানো যায়।

নতুনরা প্রায়ই ভাবেন /25 বুঝি /24-এর চেয়ে বড়। আসলে সেটি অর্ধেক।
@@example
Address 192.168.1.10, mask 255.255.255.0, মানে /24।
1. প্রথম 24টি bit network-এর: 192.168.1।
2. যন্ত্রের জন্য থাকে 32 - 24 = 8টি bit।
3. 8টি bit-এ হয় 2^8 = 256টি address। দুটি আলাদা রাখা, তাই 256 - 2 = 254টি যন্ত্র বসতে পারে।
4. 192.168.1.77 একই network-এ আছে। 192.168.2.77 নেই, তাই সেখানে যেতে router লাগে।
@@cases
- **বাসা বা ছোট অফিস:** সাধারণত /24, যেখানে 254টি যন্ত্র বসে।
- **50টি যন্ত্রের একটি বিভাগ:** /26-ই যথেষ্ট, 64 - 2 = 62টি যন্ত্র বসে।
@@exceptions
- **দুটি router-এর মধ্যে সরাসরি সংযোগ:** এখানে /31 দেওয়া যায়। তখন দুটি address-ই যন্ত্রে বসে, কোনোটি আলাদা রাখা হয় না।
@@practice
একটি কোম্পানি অতিথিদের Wi-Fi-কে আলাদা subnet দেয়। তখন firewall-এর একটি নিয়মেই অতিথিদের অফিসের কম্পিউটার থেকে দূরে রাখা যায়।
@@check
একটি /27 network-এ কয়টি যন্ত্র বসতে পারে?
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: 192.168.1.77/26 কোন subnet-এ আছে?**

1. /26 হলে যন্ত্রের জন্য থাকে 32 - 26 = 6টি bit। তাই প্রতিটি subnet-এ 2^6 = 64টি address।
2. তাই শেষ সংখ্যায় subnet-গুলো শুরু হয় 0, 64, 128 আর 192 থেকে।
3. 77 আছে 64 আর 127-এর মাঝে। তাই **network address হলো 192.168.1.64**।
4. শেষ address 64 + 64 - 1 = 127, তাই **broadcast address হলো 192.168.1.127**।
5. যন্ত্রগুলো পেতে পারে 192.168.1.65 থেকে 192.168.1.126।

Mask হিসেবে লিখলে /26 হলো 255.255.255.192, কারণ 256 - 64 = 192।
@@reason
**কম্পিউটার কাজটি করে AND দিয়ে, একটি একটি করে bit ধরে:** mask-এ যেখানে 1, সেখানে address-এর bit থেকে যায়। যেখানে 0, সেখানে 0 হয়ে যায়। 77 হলো 01001101, আর 192 হলো 11000000। থাকে 01000000, মানে 64।
@@exceptions
- **একই জায়গার দুটি যন্ত্রে আলাদা mask:** একজন ভাবে অন্যজন কাছেই আছে, আর অন্যজন পাঠায় router-এর কাছে। তখন সংযোগ আধাআধি চলে, বা একদমই চলে না। একই subnet-এর সব যন্ত্রে একই mask দিন।
- **IPv6-এ** এভাবে চারটি সংখ্যা দিয়ে mask লেখা হয় না। শুধু prefix-এর দৈর্ঘ্য লেখা হয়, আর সাধারণ network হয় /64।
@@check
10.0.0.30/27 আর 10.0.0.35/27 কি একই subnet-এ?
`}},

{id:'correlation',ask:['correlation causation','correlation'],around:'statistics data science',
en:{first:`
@@kind compare
@@answer
**Correlation** means that two things change together. **Causation** means that one of them brings about the change in the other. From correlation alone you cannot tell whether there is causation.
@@names
Correlation | Causation
@@row
What it says | both change together | one changes the other
@@row
Direction | none | from the cause to the effect
@@row
How you find it | calculate it from the data | best with an experiment
@@example
In a town, more ice cream is sold in the same weeks in which more people get sunburn (a made-up example).
- **Correlation:** both numbers rise and fall together.
- **No causation between them:** ice cream does not burn the skin. Strong sun is behind both: it makes people buy ice cream, and it burns them.
- **The test:** if the town stopped selling ice cream, sunburn would not go away.
@@cases
- **You only want to predict:** correlation can be enough. Ice cream sales can help to guess how much sun cream will be sold.
- **You want to change something:** you need the cause. Otherwise you turn the wrong wheel.
@@exceptions
- Where an experiment is not possible or not allowed, such as with smoking, many different studies together can show a cause.
`,deep:`
@@kind answer
@@answer
**A harder example: do reminder emails bring more orders?** A shop finds (made-up figures) that customers with an email order in 20% of the cases, and those without in 5%.

1. First question: who got the email? The shop sent it only to customers who had bought recently.
2. These people order more often anyway. So the groups were already different before the email.
3. Now the shop decides by chance. 1,000 customers get the email, and 1,000 do not.
4. The result: 90 orders with the email and 80 without. 90 / 1000 = 9% and 80 / 1000 = 8%.

The large gap of the first table came mostly from the choice of customers. The email itself may bring 1 percentage point, and even that can still be chance with so few orders.
@@reason
**Four explanations fit every correlation:** A causes B, B causes A, something third causes both, or it is chance. Deciding by chance who gets the email makes the groups alike in everything else, so only the email and chance remain.
@@exceptions
- **No correlation does not prove "no cause".** Two effects can cancel each other, and the usual correlation number only sees straight lines.
- **B can cause A:** where many fire engines stand, the damage is large. But a large fire brings the engines, not the other way round.
@@check
Pupils with a tutor have worse marks on average. Give an explanation in which the tutor helps all the same.
`},
bn:{first:`
@@kind compare
@@answer
**Correlation** মানে দুটি জিনিস একসঙ্গে বাড়ে বা কমে। **Causation** মানে একটির কারণেই অন্যটি বদলায়। শুধু correlation দেখে বলা যায় না, একটি অন্যটির কারণ কি না।
@@names
Correlation | Causation
@@row
কী বলে | দুটি একসঙ্গে বদলায় | একটি অন্যটিকে বদলায়
@@row
দিক | নেই | কারণ থেকে ফলের দিকে
@@row
কীভাবে জানা যায় | ডেটা থেকে হিসাব করে | সবচেয়ে ভালো পরীক্ষা চালিয়ে
@@example
একটি শহরে যে সপ্তাহে আইসক্রিম বেশি বিক্রি হয়, সেই সপ্তাহেই বেশি মানুষের ত্বক রোদে পোড়ে (বানানো উদাহরণ)।
- **Correlation:** দুটি সংখ্যা একসঙ্গে বাড়ে, একসঙ্গে কমে।
- **একটি অন্যটির কারণ নয়:** আইসক্রিম ত্বক পোড়ায় না। দুটির পেছনেই আছে কড়া রোদ। রোদের জন্য মানুষ আইসক্রিম কেনে, আবার রোদেই ত্বক পোড়ে।
- **যাচাই:** শহরে আইসক্রিম বিক্রি বন্ধ করলেও ত্বক পোড়া বন্ধ হবে না।
@@cases
- **শুধু আগে থেকে আন্দাজ করতে চান:** correlation-ই যথেষ্ট হতে পারে। আইসক্রিমের বিক্রি দেখে সানস্ক্রিন কত লাগবে, তা আন্দাজ করা যায়।
- **কিছু বদলাতে চান:** আসল কারণটি জানতে হবে। না হলে ভুল জায়গায় খাটবেন।
@@exceptions
- যেখানে পরীক্ষা চালানো যায় না বা উচিত নয়, যেমন ধূমপান, সেখানে নানা রকম অনেক গবেষণা মিলে কারণ দেখাতে পারে।
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: মনে করিয়ে দেওয়ার ইমেইলে কি অর্ডার বাড়ে?** একটি দোকান দেখল (বানানো সংখ্যা), ইমেইল পাওয়া ক্রেতাদের 20% অর্ডার করে, আর না পাওয়াদের 5%।

1. প্রথম প্রশ্ন: ইমেইল পেয়েছিল কারা? দোকান পাঠিয়েছিল শুধু তাদের, যারা কিছুদিন আগেই কিনেছে।
2. এরা এমনিতেই বেশি অর্ডার করে। তাই ইমেইলের আগে থেকেই দুই দল আলাদা ছিল।
3. এবার দোকান লটারি করে ঠিক করল। 1,000 জন ইমেইল পেল, 1,000 জন পেল না।
4. ফল: ইমেইলসহ 90টি অর্ডার, ইমেইল ছাড়া 80টি। 90 / 1000 = 9% আর 80 / 1000 = 8%।

প্রথম হিসাবের বড় তফাতটি এসেছিল মূলত ক্রেতা বাছাই থেকে। ইমেইলের জন্য বেড়েছে হয়তো 1 শতাংশ পয়েন্ট। এত কম অর্ডারে সেটিও এমনিতেই হয়ে থাকতে পারে।
@@reason
**প্রতিটি correlation-এর চারটি ব্যাখ্যা হতে পারে:** A-র কারণে B, B-র কারণে A, তৃতীয় কিছুর কারণে দুটিই, অথবা এমনিতেই মিলে গেছে। লটারি করে ভাগ করলে দুই দল বাকি সব দিকে প্রায় একই রকম হয়। তখন বাকি থাকে শুধু ইমেইল আর ভাগ্য।
@@exceptions
- **Correlation না থাকলেই "কারণ নয়" প্রমাণ হয় না।** দুটি প্রভাব একে অন্যকে কেটে দিতে পারে। আবার correlation-এর সাধারণ সংখ্যাটি শুধু সরলরেখার মতো সম্পর্কই ধরতে পারে।
- **কারণটি উল্টো দিকেও হতে পারে:** যেখানে দমকলের গাড়ি বেশি, সেখানে ক্ষতিও বেশি। কিন্তু বড় আগুনের জন্যই গাড়ি বেশি আসে, গাড়ির জন্য আগুন বড় হয় না।
@@check
যেসব ছাত্রের গৃহশিক্ষক আছে, গড়ে তাদের নম্বর কম। এমন একটি ব্যাখ্যা দিন, যেখানে শিক্ষক আসলে উপকারই করছেন।
`}},

{id:'constexpr',ask:['constexpr','const constexpr','const constexpr cpp','constexpr cpp'],around:'keyword variable variables',
en:{first:`
@@kind compare
@@answer
**const** means: this value is not changed after it is set. **constexpr** on a variable means more: the compiler must also be able to work the value out before the program runs.
@@names
const | constexpr
@@row
Can be changed later | no | no
@@row
Value known by the compiler | sometimes | always
@@row
Value from user input | allowed | error
@@example
\`\`\`cpp
#include <iostream>

constexpr int area(int width, int height) { return width * height; }

int main(int argc, char**) {
    constexpr int cells = area(4, 5);   // worked out by the compiler
    int board[cells] = {};              // so it can be an array size
    const int started = argc + 2;       // known only when the program runs
    // constexpr int wrong = argc;      // error: argc is not known yet
    board[0] = started;
    std::cout << cells << " " << board[0] << "\\n"; // 20 3
}
\`\`\`
Started without extra words, \`argc\` is 1, so \`started\` is 1 + 2 = 3.
@@cases
- **Values from the program's start or from input:** const, so that nobody changes them by mistake.
- **Fixed numbers, array sizes and small tables:** constexpr.
@@exceptions
- \`const int size = 7;\` is known to the compiler too, so it may be an array size. const does not mean "only at run time".
`,deep:`
@@kind answer
@@answer
**A harder example: a constexpr function works in both worlds.**

\`\`\`cpp
#include <iostream>

constexpr int power(int base, int times) {
    int result = 1;
    for (int i = 0; i < times; ++i) result *= base;
    return result;
}

int main() {
    static_assert(power(2, 5) == 32);   // checked by the compiler
    int times = 3;                      // an ordinary variable
    std::cout << power(2, times) << "\\n"; // 8
}
\`\`\`
1. \`static_assert\` needs a value from the compiler, so \`power(2, 5)\` is worked out while compiling.
2. If the result were not 32, the program would not compile.
3. \`times\` is an ordinary variable, so \`power(2, times)\` is a normal call, and 2 × 2 × 2 = 8.
@@reason
**constexpr on a function is a permission, on a variable a demand.** The function may be worked out by the compiler if its inputs are known. A constexpr variable must get its value that way, otherwise there is an error.
@@exceptions
- **A loop inside a constexpr function** needs C++14 or newer, and static_assert without a text needs C++17.
- **consteval** (C++20) is the strict form for functions: every call must be worked out by the compiler.
- **Pointers:** \`constexpr const char* name = "Rin";\` needs const as well, because constexpr protects the pointer and const protects the letters.
@@check
Why does \`constexpr int n = power(2, times);\` not compile here?
`},
bn:{first:`
@@kind compare
@@answer
**const** মানে মানটি একবার বসানোর পর আর বদলানো হবে না। এটি ব্যবহার করি, যাতে ভুল করেও মান বদলে না যায়। Variable-এ **constexpr** আরও বেশি কিছু চায়: প্রোগ্রাম চলার আগেই compiler-কে মানটি বের করতে পারতে হবে।
@@names
const | constexpr
@@row
পরে বদলানো যায় | না | না
@@row
Compiler মানটি জানে | কখনো কখনো | সব সময়
@@row
ব্যবহারকারীর দেওয়া মান | চলে | error
@@example
\`\`\`cpp
#include <iostream>

constexpr int area(int width, int height) { return width * height; }

int main(int argc, char**) {
    constexpr int cells = area(4, 5);   // compiler নিজেই বের করে
    int board[cells] = {};              // তাই array-র আকার হতে পারে
    const int started = argc + 2;       // প্রোগ্রাম চললে তবেই জানা যায়
    // constexpr int wrong = argc;      // error: argc এখনো অজানা
    board[0] = started;
    std::cout << cells << " " << board[0] << "\\n"; // 20 3
}
\`\`\`
বাড়তি কিছু না লিখে চালালে \`argc\` হয় 1, তাই \`started\` হলো 1 + 2 = 3।
@@cases
- **যে মান প্রোগ্রাম চালু হলে বা input থেকে আসে:** const, যাতে কেউ ভুল করে বদলে না ফেলে।
- **বাঁধা সংখ্যা, array-র আকার, ছোট তালিকা:** constexpr।
@@exceptions
- \`const int size = 7;\` লিখলেও compiler মানটি জানে, তাই এটিও array-র আকার হতে পারে। const মানেই "প্রোগ্রাম চলার সময় জানা যাবে", তা নয়।
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: একটি constexpr function দুই সময়েই কাজ করে।**

\`\`\`cpp
#include <iostream>

constexpr int power(int base, int times) {
    int result = 1;
    for (int i = 0; i < times; ++i) result *= base;
    return result;
}

int main() {
    static_assert(power(2, 5) == 32);   // compiler মিলিয়ে দেখে
    int times = 3;                      // সাধারণ variable
    std::cout << power(2, times) << "\\n"; // 8
}
\`\`\`
1. \`static_assert\`-এর মান compiler-এর কাছ থেকেই লাগে। তাই \`power(2, 5)\` compile করার সময়ই বের হয়।
2. ফল 32 না হলে প্রোগ্রামটি compile-ই হতো না।
3. \`times\` সাধারণ variable, তাই \`power(2, times)\` সাধারণ একটি call। 2 × 2 × 2 = 8।
@@reason
**Function-এ constexpr মানে অনুমতি, variable-এ মানে শর্ত।** Input জানা থাকলে compiler function-টির ফল আগেই বের করতে পারে। কিন্তু constexpr variable-এর মান এভাবেই আসতে হবে, না হলে error।
@@exceptions
- **constexpr function-এর ভেতরে loop** লিখতে C++14 বা তার পরের version লাগে। লেখা ছাড়া static_assert-এর জন্য লাগে C++17।
- **consteval** (C++20) function-এর জন্য আরও কড়া: প্রতিটি call compiler-কেই হিসাব করতে হবে।
- **Pointer:** \`constexpr const char* name = "Rin";\` লেখায় const-ও লাগে। কারণ constexpr বাঁচায় pointer-কে, আর const বাঁচায় অক্ষরগুলোকে।
@@check
এখানে \`constexpr int n = power(2, times);\` compile হয় না কেন?
`}},

{id:'password-storage',ask:['store password','store password md5','save password','save password md5','password md5','md5','hash password'],around:'safe secure good database server users user storing saving way with idea hashing hash sha256 sha why stored কেন উচিত',
en:{first:`
@@kind answer
@@answer
**Never store passwords with MD5, and never as plain text either.** Use a slow password hash that was made for this job, such as Argon2id or bcrypt, with a separate random salt for each password.

Example: somebody steals the user table.
- **With MD5:** a graphics card tries billions of passwords per second. "dhaka123" is found almost at once.
- **With Argon2id or bcrypt:** each try is slow on purpose, for example a tenth of a second. Guessing many passwords then takes far too long.
@@reason
MD5 was made to be fast. That is good for a checksum and bad for a password. Without a salt there is a second problem: equal passwords have equal hashes, so whoever finds one has found them all.
@@cases
- **A new app:** use Argon2id from a well-known library. It makes the salt itself and stores it with the hash.
- **An old table full of MD5 hashes:** protect the old hashes at once by putting a slow hash around them, and make a clean new hash when a person signs in next.
@@exceptions
- MD5 may still find a file that was damaged by accident. It does not protect against somebody who changes the file on purpose. Take SHA-256 there.
@@work
When somebody signs in, the server calculates the slow hash again and compares. So nobody in the company can read a password, and "forgot password" sets a new one instead of sending the old one.
`,deep:`
@@kind answer
@@answer
**A harder example: how much does the slow hash bring?** A password has 6 small letters. That makes 26^6 = 308915776 possibilities.

1. Say an attacker tries 10 billion MD5 hashes per second (a made-up round figure). Then all are tried in about 0.03 seconds.
2. Say a slow hash allows 1,000 tries per second on the same machine. 308915776 / 1000 = 308915.776 seconds, so about 3.6 days, and that for only one user, because each has a different salt.
3. A longer password helps even more: each further small letter means 26 times as many tries.
@@reason
**Salt and slowness do different things.** The salt is not secret. It makes every hash unique, so that ready-made lists are useless and each user must be attacked alone. The slowness makes every single try expensive.
@@exceptions
- **Weak passwords stay weak.** "123456" is among the first tries, also with Argon2id. So refuse known weak passwords and offer a second factor.
- **bcrypt reads only the first 72 bytes** of a password. Limit the length, or use Argon2id.
- **SHA-256 with a salt is still too fast** for passwords.
@@check
Two users have the same password. What do you see in the table without a salt, and what with one?
`},
bn:{first:`
@@kind answer
@@answer
**MD5 দিয়ে কখনো পাসওয়ার্ড রাখবেন না। সরাসরি লেখা অবস্থায় তো নয়ই।** এই কাজের জন্যই বানানো ধীর একটি password hash নিন, যেমন Argon2id বা bcrypt। প্রতিটি পাসওয়ার্ডের জন্য আলাদা এলোমেলো salt দিন।

উদাহরণ: কেউ user table চুরি করল।
- **MD5 থাকলে:** একটি graphics card সেকেন্ডে কয়েক শ কোটি পাসওয়ার্ড মিলিয়ে দেখতে পারে। "dhaka123" প্রায় সঙ্গে সঙ্গেই বেরিয়ে যায়।
- **Argon2id বা bcrypt থাকলে:** প্রতিটি চেষ্টায় ইচ্ছা করেই সময় লাগানো হয়, যেমন এক সেকেন্ডের দশ ভাগের এক ভাগ। তাই অনেক পাসওয়ার্ড মিলিয়ে দেখতে খুব বেশি সময় লেগে যায়।
@@reason
MD5 বানানো হয়েছে দ্রুত চলার জন্য। Checksum-এর জন্য এটি ভালো, পাসওয়ার্ডের জন্য খারাপ। Salt না থাকলে আরেকটি সমস্যা হয়: একই পাসওয়ার্ডের hash-ও একই হয়। একটি জানা গেলে বাকিগুলোও জানা হয়ে যায়।
@@cases
- **নতুন অ্যাপ:** পরিচিত কোনো library থেকে Argon2id নিন। Salt সে নিজেই বানায়, hash-এর সঙ্গে রেখেও দেয়।
- **পুরোনো table-এ সব MD5:** পুরোনো hash-গুলোর ওপর এখনই একটি ধীর hash বসিয়ে দিন। পরে মানুষটি আবার sign in করলে পাসওয়ার্ড থেকে নতুন hash বানিয়ে রাখুন।
@@exceptions
- কোনো ফাইল নিজে থেকে নষ্ট হয়েছে কি না, তা দেখতে MD5 এখনো চলে। কেউ ইচ্ছা করে ফাইল বদলালে তা ঠেকাতে পারে না। সেখানে SHA-256 নিন।
@@work
কেউ sign in করলে server আবার ধীর hash-টি বের করে মিলিয়ে দেখে। তাই কোম্পানির কেউ পাসওয়ার্ড পড়তে পারে না। আর "পাসওয়ার্ড ভুলে গেছি" চাপলে পুরোনোটি না পাঠিয়ে নতুন একটি দিতে বলা হয়।
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: ধীর hash-এ আসলে কতটা লাভ?** একটি পাসওয়ার্ডে 6টি ছোট হাতের অক্ষর। মোট সম্ভাবনা 26^6 = 308915776টি।

1. ধরুন, আক্রমণকারী সেকেন্ডে এক হাজার কোটি MD5 মেলাতে পারে (বানানো সংখ্যা)। তাহলে সব মেলাতে লাগে প্রায় 0.03 সেকেন্ড।
2. ধরুন, একই যন্ত্রে ধীর hash মেলানো যায় সেকেন্ডে 1,000টি। 308915776 / 1000 = 308915.776 সেকেন্ড, মানে প্রায় 3.6 দিন। তা-ও শুধু একজনের জন্য, কারণ প্রত্যেকের salt আলাদা।
3. পাসওয়ার্ড লম্বা হলে আরও ভালো: প্রতিটি বাড়তি ছোট হাতের অক্ষরে চেষ্টা লাগে 26 গুণ।
@@reason
**Salt আর ধীরগতির কাজ আলাদা।** Salt গোপন কিছু নয়। এটি প্রতিটি hash-কে আলাদা করে দেয়, তাই আগে থেকে বানানো তালিকা কাজে আসে না, প্রত্যেককে আলাদা করে ভাঙতে হয়। আর ধীরগতির জন্য প্রতিটি চেষ্টাতেই অনেক সময় যায়।
@@exceptions
- **দুর্বল পাসওয়ার্ড দুর্বলই থাকে।** Argon2id থাকলেও "123456" প্রথম দিকের চেষ্টাতেই ধরা পড়ে। তাই পরিচিত দুর্বল পাসওয়ার্ড নেবেন না, আর দ্বিতীয় একটি ধাপ (second factor) রাখুন।
- **bcrypt পাসওয়ার্ডের শুধু প্রথম 72 byte পড়ে।** দৈর্ঘ্যের সীমা দিন, অথবা Argon2id নিন।
- **Salt-সহ SHA-256-ও** পাসওয়ার্ডের জন্য বেশি দ্রুত।
@@check
দুজনের পাসওয়ার্ড একই। Salt না থাকলে table-এ কী দেখবেন, আর থাকলে কী?
`}},

{id:'conversion-rate',ask:['conversion rate','conversion'],around:'calculate digital marketing numbers number সংখ্যা website',
en:{first:`
@@kind concept
@@what
The **conversion rate** is the share of visitors who do what you want, for example buy or sign up.
@@basis
100 people walk into a shop, and 3 leave with a bag. The conversion rate of the shop is 3%. How many people walk past outside does not count.
@@importance
Many visitors alone bring no income. The conversion rate shows whether the page turns the visit into a result.
@@theory
- **Formula:** conversions divided by visitors, times 100.
- **One goal:** decide first what counts, such as an order. A click on "more" is something else.
- **Same time and same group:** visitors and orders must belong together.

Beginners most often compare rates that count different things, for example visits in one and people in the other.
@@example
A shop has 2,000 visitors and 50 orders in a week (made-up figures).
1. 50 / 2000 = 0.025.
2. 0.025 × 100 = 2.5, so the conversion rate is 2.5%.
3. With the same visitors and 60 orders it would be 60 / 2000 × 100 = 3%.
@@cases
- **Order page:** if many people leave there, look at delivery costs, speed and the number of fields.
- **Advert:** compare the rate for each advert, so that you see which one brings buyers.
@@exceptions
- **Few visitors:** 1 order from 10 visitors is 10%, but one more or less changes everything. Wait for more data.
@@practice
A team tests a shorter order form. Half of the visitors see the old one, half the new one, and the team compares the two rates.
@@check
400 visitors, 12 sign-ups. What is the conversion rate?
`,deep:`
@@kind answer
@@answer
**A harder example: the rate falls, and the shop still earns more.** The figures are made up.

- **Before:** 2,000 visitors, 60 orders.
- **After a new advert:** 5,000 visitors, 100 orders.

1. Before: 60 / 2000 × 100 = 3%. After: 100 / 5000 × 100 = 2%.
2. The rate has fallen, but there are 100 - 60 = 40 more orders.
3. Look at the new visitors alone: 5000 - 2000 = 3000 visitors. If the old ones behaved as before, the new ones brought 40 orders: 40 / 3000 × 100 = 1.33%.
4. With 500 taka profit for each order that is 40 × 500 = 20000 taka. If the advert cost less than that, it was worth it.
@@reason
**A rate is an average of groups.** If a new group with a lower rate joins, the total falls, although nothing on the page got worse. So split the rate by source, device and new or returning visitors.
@@exceptions
- **A higher rate can be bad:** with a large discount more people buy, but each order may bring a loss. Look at the profit too.
- **Orders come later:** some people buy days after the first visit.
@@check
The rate on phones is 1% and on computers 4%. What do you look at first?
`},
bn:{first:`
@@kind concept
@@what
**Conversion rate** হলো, দর্শকদের কত ভাগ আপনার চাওয়া কাজটি করে, যেমন কেনে বা account খোলে।
@@basis
একটি দোকানে 100 জন ঢুকল, 3 জন ব্যাগ হাতে বের হলো। দোকানটির conversion rate 3%। বাইরে দিয়ে কত মানুষ হেঁটে গেল, তা ধরা হয় না।
@@importance
শুধু দর্শক বেশি হলেই আয় হয় না। পেজটি দেখে মানুষ সত্যিই কাজটি করছে কি না, conversion rate তা-ই দেখায়।
@@theory
- **সূত্র:** যতজন কাজটি করেছে, তাকে মোট দর্শক দিয়ে ভাগ, তারপর 100 দিয়ে গুণ।
- **একটি লক্ষ্য:** কোনটি ধরবেন আগে ঠিক করুন, যেমন অর্ডার। "আরও দেখুন"-এ ক্লিক আলাদা জিনিস।
- **একই সময়, একই মানুষ:** দর্শক আর অর্ডার একই সময়ের হতে হবে।

নতুনরা প্রায়ই এমন দুটি হার মেলান, যেখানে গোনার নিয়মই আলাদা। যেমন একটিতে কতবার আসা হয়েছে, আরেকটিতে কতজন এসেছে।
@@example
একটি দোকানের সাইটে সপ্তাহে 2,000 দর্শক, অর্ডার 50টি (বানানো সংখ্যা)।
1. 50 / 2000 = 0.025।
2. 0.025 × 100 = 2.5, তাই conversion rate 2.5%।
3. একই দর্শকে 60টি অর্ডার হলে হতো 60 / 2000 × 100 = 3%।
@@cases
- **অর্ডারের পেজ:** এখানে অনেকে চলে গেলে ডেলিভারি খরচ, পেজের গতি আর কয়টি ঘর পূরণ করতে হয়, তা দেখুন।
- **বিজ্ঞাপন:** প্রতিটি বিজ্ঞাপনের হার আলাদা করে দেখুন। তাহলে বোঝা যায় কোনটি ক্রেতা আনে।
@@exceptions
- **দর্শক খুব কম:** 10 জনে 1টি অর্ডার মানে 10%, কিন্তু একটি কম-বেশি হলেই সব বদলে যায়। আরও ডেটার অপেক্ষা করুন।
@@practice
একটি দল ছোট একটি অর্ডার ফরম পরীক্ষা করছে। অর্ধেক দর্শক দেখে পুরোনোটি, অর্ধেক নতুনটি। তারপর দুটি হার মেলানো হয়।
@@check
400 জন দর্শকের 12 জন account খুলেছে। Conversion rate কত?
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: হার কমল, তবু দোকানের আয় বাড়ল।** সংখ্যাগুলো বানানো।

- **আগে:** 2,000 দর্শক, 60টি অর্ডার।
- **নতুন বিজ্ঞাপনের পর:** 5,000 দর্শক, 100টি অর্ডার।

1. আগে: 60 / 2000 × 100 = 3%। পরে: 100 / 5000 × 100 = 2%।
2. হার কমেছে, কিন্তু অর্ডার বেড়েছে 100 - 60 = 40টি।
3. শুধু নতুন দর্শকদের দেখুন: 5000 - 2000 = 3000 জন। পুরোনোরা আগের মতোই কিনলে নতুনরা দিয়েছে 40টি অর্ডার: 40 / 3000 × 100 = 1.33%।
4. প্রতি অর্ডারে লাভ 500 টাকা হলে 40 × 500 = 20000 টাকা। বিজ্ঞাপনের খরচ এর চেয়ে কম হলে লাভই হয়েছে।
@@reason
**এই হার আসলে কয়েকটি দলের গড়।** কম হারের নতুন একটি দল যোগ হলে মোট হার কমে যায়, যদিও পেজে কিছুই খারাপ হয়নি। তাই কোথা থেকে এসেছে, ফোন না কম্পিউটার, নতুন না পুরোনো দর্শক, এভাবে ভাগ করে দেখুন।
@@exceptions
- **হার বেশি হলেও ক্ষতি হতে পারে:** বড় ছাড়ে বেশি মানুষ কেনে, কিন্তু প্রতি অর্ডারে লোকসান হতে পারে। তাই লাভটিও দেখুন।
- **অর্ডার পরেও আসে:** কেউ কেউ প্রথমবার দেখার কয়েক দিন পরে কেনে।
@@check
ফোনে হার 1%, কম্পিউটারে 4%। আপনি আগে কোনটি দেখবেন?
`}},

{id:'rate-or-visitors',ask:['conversion rate visitor','conversion rate traffic','conversion visitor'],around:'website shop more important increase raise my improve first দোকানের দোকানে জন্য আমার বেশি জরুরি বাড়ানো বাড়াব নাকি না আগে ওয়েবসাইটের',
en:{first:`
@@kind answer
@@answer
**First look at which of the two is holding your shop back. If enough people come and hardly anyone buys, improve the conversion rate first. If hardly anyone comes, bring visitors first.**

Example (made-up figures): 1,000 visitors, 10 orders, so 1%.
- **Double the visitors:** 2000 × 0.01 = 20 orders. You pay for the extra 1,000 visitors again and again.
- **Double the rate:** 1000 × 0.02 = 20 orders. The better page keeps working for every later visitor.
@@reason
Orders are visitors times conversion rate. So doubling either one brings the same number of orders. What differs is the cost, and which of the two can still grow.
@@cases
- **Many visitors, few orders:** clear pictures, the full price with delivery, few fields, fast pages, cash on delivery if your buyers expect it.
- **Good rate, few visitors:** now adverts, search and posts are worth the money, because the page sells.
@@exceptions
- **Only a few dozen visitors:** the rate then jumps by chance and tells you little. Ask five buyers what stopped them, and bring more visitors.
@@work
A small shop first makes ten test orders on a phone, repairs what gets in the way, and only then pays for adverts.
`,deep:`
@@kind answer
@@answer
**A harder example: 10,000 taka for the page or for adverts?** The shop has 4,000 visitors a month and a rate of 1%, and earns 400 taka on each order (made-up figures).

1. **Now:** 4000 × 0.01 = 40 orders.
2. **Adverts:** one visitor costs 10 taka, so 10000 / 10 = 1000 more visitors. 1000 × 0.01 = 10 more orders, once. That is 10 × 400 = 4000 taka, less than the adverts cost.
3. **The page:** say the rate rises to 1.5%. 4000 × 0.015 = 60 orders, so 60 - 40 = 20 more in each month. 20 × 400 = 8000 taka a month.
4. After two months the page has brought 2 × 8000 = 16000 taka, more than its 10000.

Here the page comes first. But step 3 is a hope and not a promise, so measure the rate before and after.
@@reason
**A better rate also makes adverts cheaper.** At 1% one order costs 10 / 0.01 = 1000 taka in adverts. At 2% it costs 10 / 0.02 = 500 taka.
@@exceptions
- **The page is already good:** then each further step brings less, and new visitors bring more.
- **The wrong visitors:** if people come who do not want the product, no page helps. Change the advert.
@@check
From which profit per order would the adverts in step 2 pay for themselves?
`},
bn:{first:`
@@kind answer
@@answer
**আগে দেখুন, আপনার দোকান কোথায় আটকে আছে। মানুষ আসে কিন্তু প্রায় কেউ কেনে না, এমন হলে আগে conversion rate বাড়ান। আর মানুষই যদি প্রায় না আসে, তাহলে আগে দর্শক আনুন।**

উদাহরণ (বানানো সংখ্যা): 1,000 দর্শক, 10টি অর্ডার, মানে 1%।
- **দর্শক দ্বিগুণ করলে:** 2000 × 0.01 = 20টি অর্ডার। বাড়তি 1,000 দর্শকের জন্য বারবার টাকা দিতে হয়।
- **হার দ্বিগুণ করলে:** 1000 × 0.02 = 20টি অর্ডার। পেজ একবার ভালো হলে পরের সব দর্শকের বেলায়ও কাজ করে।
@@reason
অর্ডার = দর্শক × conversion rate। তাই যেটিই দ্বিগুণ করুন, অর্ডার সমান বাড়ে। তফাত হয় খরচে, আর কোনটি এখনো বাড়ানোর সুযোগ আছে তাতে।
@@cases
- **দর্শক অনেক, অর্ডার কম:** পরিষ্কার ছবি দিন, ডেলিভারিসহ পুরো দাম দেখান, কম ঘর পূরণ করান, পেজ দ্রুত করুন। ক্রেতারা চাইলে cash on delivery রাখুন।
- **হার ভালো, দর্শক কম:** এবার বিজ্ঞাপন, search আর পোস্টে টাকা দেওয়া যায়, কারণ পেজটি বিক্রি করতে পারছে।
@@exceptions
- **দর্শক মাত্র কয়েক ডজন হলে** হার এমনিতেই ওঠানামা করে, তা দেখে তেমন কিছু বোঝা যায় না। পাঁচজন ক্রেতাকে জিজ্ঞেস করুন কোথায় আটকেছেন, আর দর্শক বাড়ান।
@@work
ছোট একটি দোকান আগে ফোন থেকে দশটি পরীক্ষামূলক অর্ডার দেয়, যেখানে আটকায় সেটি ঠিক করে, তারপর বিজ্ঞাপনে টাকা দেয়।
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: 10,000 টাকা পেজে দেবেন, নাকি বিজ্ঞাপনে?** দোকানে মাসে 4,000 দর্শক, হার 1%, প্রতি অর্ডারে লাভ 400 টাকা (বানানো সংখ্যা)।

1. **এখন:** 4000 × 0.01 = 40টি অর্ডার।
2. **বিজ্ঞাপন:** একজন দর্শক আনতে 10 টাকা লাগলে 10000 / 10 = 1000 জন বাড়ে। 1000 × 0.01 = 10টি বাড়তি অর্ডার, একবারই। লাভ 10 × 400 = 4000 টাকা, বিজ্ঞাপনের খরচের চেয়ে কম।
3. **পেজ:** ধরুন হার বেড়ে 1.5% হলো। 4000 × 0.015 = 60টি অর্ডার, মানে প্রতি মাসে 60 - 40 = 20টি বেশি। মাসে 20 × 400 = 8000 টাকা।
4. দুই মাসে পেজ থেকে আসে 2 × 8000 = 16000 টাকা, খরচের 10000 টাকার চেয়ে বেশি।

তাই এখানে আগে পেজ। তবে তিন নম্বর ধাপটি আশা, নিশ্চিত কিছু নয়। তাই আগে আর পরে হার মেপে দেখুন।
@@reason
**হার বাড়লে বিজ্ঞাপনও সস্তা পড়ে।** 1% হলে একটি অর্ডারের জন্য বিজ্ঞাপনে লাগে 10 / 0.01 = 1000 টাকা। 2% হলে লাগে 10 / 0.02 = 500 টাকা।
@@exceptions
- **পেজ আগে থেকেই ভালো হলে** আরও ভালো করে লাভ কম হয়, তখন নতুন দর্শক আনাই ভালো।
- **ভুল দর্শক এলে:** যারা পণ্যটি চায়ই না, তাদের জন্য কোনো পেজ কাজ করে না। বিজ্ঞাপনটি বদলান।
@@check
দুই নম্বর ধাপে প্রতি অর্ডারে কত টাকা লাভ থাকলে বিজ্ঞাপনের খরচ উঠে আসত?
`}}
];
