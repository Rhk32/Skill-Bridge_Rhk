/* Bangla versions of the topic lessons. Code, identifiers, commands and test values stay
   in English; the shared code blocks come from careers/cpp-topic-lessons.js. */
const CPP_TOPIC_LESSONS_BN = {
    cpp_variables: {
        title: "Variable, data type আর যোগ-বিয়োগ-গুণ-ভাগ",
        objectives: ["ঠিক type বেছে variable declare করতে ও শুরুর মান দিতে পারবেন।", "integer division, type conversion ও বড় সংখ্যার হিসাবে কী ফল আসবে, তা আগেই বলতে পারবেন।"],
        blocks: [
            { title: "প্রতিটি variable-এর একটি type, একটি নাম ও একটি মান থাকে", text: "একটি variable কী ধরনের মান রাখবে আর তা দিয়ে কী করা যাবে, সেটি type ঠিক করে দেয়। int রাখে পূর্ণসংখ্যা, double রাখে দশমিক সংখ্যা, char রাখে একটি অক্ষর, bool রাখে true বা false, আর std::string (<string> থেকে) রাখে লেখা। Variable declare করার সময়েই মান দিন। মান না দিলে local int-এ কী আছে তা কেউ জানে না, আর সেটি পড়া undefined behavior। const লিখলে মানটি আর বদলানো যায় না।" },
            { title: "Integer division ও type conversion", text: "দুটি সংখ্যাই integer হলে / দশমিকের পরের অংশ ফেলে দেয় (শূন্যের দিকে কাটে)। একে integer division বলে। % দেয় ভাগশেষ। দশমিকসহ ফল চাইলে ভাগ করার আগে একটি সংখ্যাকে double বানিয়ে নিন। double থেকে int বানালেও দশমিক অংশ কেটে যায়, round হয় না।" },
            { title: "সংখ্যা কত বড় হতে পারে, তা ভেবে type বেছে নিন", text: "প্রতিটি type-এর একটি সীমা আছে। সাধারণ কম্পিউটারে int হয় 32 bit, তাই এতে সবচেয়ে বড় 2,147,483,647 রাখা যায়। Signed integer এই সীমা পার হলে তাকে overflow বলে, আর সেটি undefined behavior। তাই বড় যোগফলের জন্য long long নিন, যেমন পয়সায় গোনা টাকা বা অনেক মানের যোগফল। auto লিখলে শুরুর মান দেখে type ঠিক হয়: auto x = 5; লিখলেও x একটি int-ই থাকে।" }
        ],
        mistakes: ["দুটি সংখ্যাই int, তবু 7 / 2 থেকে 3.5 আশা করা।", "মান দেওয়ার আগেই local variable পড়া।", "ভাবা যে double থেকে int বানালে round হয়। আসলে দশমিক অংশ কেটে যায়।"],
        takeaways: ["কী মান রাখবেন আর তা দিয়ে কী করবেন, সেটি দেখে type বেছে নিন। Declare করার সময়েই মান দিন।", "Integer division দশমিক অংশ ফেলে দেয়। দশমিক দরকার হলে আগে একটি সংখ্যাকে double বানান।"],
        questions: [
            { prompt: "int a = 9; int b = 4; a / b-এর মান কত?", options: ["2.25", "2", "3"], explanation: "দুটিই int, তাই integer division .25 অংশ ফেলে দেয়। ফল 2।" },
            { prompt: "কোন expression-এর মান 2.5?", options: ["5 / 2", "static_cast<double>(5 / 2)", "static_cast<double>(5) / 2"], explanation: "ভাগের আগেই 5-কে double বানালে দশমিকসহ ভাগ হয়। static_cast<double>(5 / 2)-এ আগে ভাগ হয়ে 2 হয়, পরে সেটি শুধু 2.0 হয়।" }
        ],
        exercise: {
            title: "বিল ঠিকভাবে ভাগ করুন",
            detail: "কয়েকজন বন্ধু রেস্টুরেন্টের বিল ভাগ করবে। বিল ভাগ করার একটি C++ প্রোগ্রাম লিখুন।\n\nধাপ ১ — শুরু করুন int billTaka = 1250; এবং int friends = 4; দিয়ে।\nধাপ ২ — তিনটি জিনিস print করুন: double দিয়ে ঠিক ভাগ (312.5), integer division দিয়ে পুরো টাকার ভাগ (312) এবং % দিয়ে বাকি টাকা (2)।\nধাপ ৩ — আরও দুটি হিসাব পরীক্ষা করুন: 4 জনের জন্য 1000 টাকা (250, 250, 0) এবং 3 জনের জন্য 7 টাকা (2.333..., 2, 1)।\nধাপ ৪ — বুঝিয়ে লিখুন, billTaka / friends আর static_cast<double>(billTaka) / friends কেন আলাদা ফল দেয়।",
            proof: "আপনার C++ প্রোগ্রাম, তিনটি হিসাবের output আর integer division নিয়ে এক বাক্যের ব্যাখ্যা পেস্ট করুন।"
        }
    },
    cpp_flow: {
        title: "Control flow: condition, loop ও return",
        objectives: ["if/else, for loop ও while loop কোন ধাপে কী করে, তা হাতে হাতে মিলিয়ে দেখতে পারবেন।", "Condition দেখে loop কখন থামে আর return কীভাবে function শেষ করে, তা বুঝিয়ে বলতে পারবেন।"],
        blocks: [
            { title: "Condition ঠিক করে কোন পথে যাবে", text: "if / else if ওপর থেকে নিচে একে একে দেখা হয়। প্রথম যেটি সত্য, শুধু সেটিই চলে। তাই কোনটি আগে লিখছেন তা জরুরি: marks >= 40 আগে লিখলে 85 পেলেও ভুল করে “Pass” আসবে। দুটি মান মেলাতে == লিখুন, = নয়। if (marks = 80) লিখলে marks-এ 80 বসে যায় আর condition সত্য হয়ে যায়।" },
            { title: "Condition যতক্ষণ সত্য, loop ততক্ষণ চলে", text: "কতবার চলবে জানা থাকলে for loop সুবিধার: শুরু, যাচাই, তারপর মান বদল। কোনো কিছু না হওয়া পর্যন্ত চালাতে চাইলে while loop সুবিধার, যেমন “আর কোনো অঙ্ক বাকি নেই”। প্রতিবার loop-কে থামার দিকে একটু এগোতে হয়, নইলে সেটি কখনো থামে না। Loop বুঝতে প্রতিবারের পরে variable-গুলোর মান একটি ছোট টেবিলে লিখুন। একেবারে শেষ সীমার মানও দেখুন: n = 0 হলে এই while loop 0টি অঙ্ক গোনে, যা হয়তো আপনি চান না।" },
            { title: "return, break ও continue", text: "continue এবারের বাকি অংশ বাদ দিয়ে পরের বারে যায়, break সবচেয়ে ভেতরের loop থেকে বের হয়, আর return একটি মান নিয়ে পুরো function থেকে বের হয়। একটি খুব সাধারণ bug হলো loop-এর ভেতরে else return -1; লেখা। এতে শুধু প্রথম element দেখেই কাজ থেমে যায়। সব element দেখা শেষ হলে তবেই “পাওয়া যায়নি” বলুন।" }
        ],
        mistakes: ["if (x = 5) লেখা। এতে তুলনা হয় না, x-এ 5 বসে যায়।", "else-if এমন ক্রমে লেখা যে আগের condition-ই সব ধরে ফেলে, পরেরটি আর সুযোগ পায় না।", "সব element দেখার আগেই loop-এর ভেতর থেকে “পাওয়া যায়নি” ফেরত দেওয়া।", "Loop-এর মান বদলাতে ভুলে যাওয়া, ফলে condition কখনো মিথ্যা হয় না।"],
        takeaways: ["সত্যিকারের মান বসিয়ে প্রতি ধাপে variable-এর টেবিল বানালে কোড কোন পথে যায় তা বোঝা যায়।", "প্রতিবার loop-কে থামার দিকে এগোতে হবে। return সঙ্গে সঙ্গে function শেষ করে।"],
        questions: [
            { prompt: "int count = 0; for (int i = 0; i < 10; i += 3) ++count; count-এর মান কত?", options: ["3", "4", "10"], explanation: "i হয় 0, 3, 6 ও 9। এরপর 12 হলে i < 10 মিথ্যা, তাই loop চারবার চলে।" },
            { prompt: "খোঁজার একটি loop-এ লেখা আছে if (v[i] == target) return i; else return -1;। ভুলটা কোথায়?", options: ["প্রথম element না মিললেই -1 ফেরত দেয়, বাকিগুলো আর দেখে না", "এটি কখনো return করে না", "কোনো ভুল নেই, loop-এর পরে -1 ফেরত দেওয়া আর এটি একই কথা"], explanation: "প্রথমবারেই দুই পথে return আছে, তাই পরের element-গুলো আর দেখা হয় না। -1 ফেরত দিন loop শেষ হওয়ার পরে।" }
        ],
        exercise: {
            title: "কতজন পাস করেছে গুনুন",
            detail: "ধাপ ১ — int countPassing(const std::vector<int>& marks, int passMark) লিখুন। কতগুলো নম্বর passMark-এর সমান বা বেশি, সেটি এটি ফেরত দেবে।\nধাপ ২ — std::string label(int marks) লিখুন। 80 বা বেশি হলে \"A+\", 70–79 হলে \"A\", 40–69 হলে \"Pass\" আর 40-এর কম হলে \"Fail\" ফেরত দেবে।\nধাপ ৩ — main()-এ পরীক্ষা করুন: countPassing({35, 40, 72, 90}, 40) → 3; countPassing({}, 40) → 0; label(80) → \"A+\"; label(79) → \"A\"; label(40) → \"Pass\"; label(39) → \"Fail\"।\nধাপ ৪ — countPassing({35, 40, 72, 90}, 40)-এর জন্য একটি টেবিল বানান। Loop প্রতিবার চলার পরে loop variable ও count কত হলো, তা লিখুন।",
            proof: "আপনার C++ function, পরীক্ষাসহ main() আর টেবিলটি পেস্ট করুন।"
        }
    },
    cpp_functions: {
        title: "Function দিয়ে বড় সমস্যাকে ছোট করা",
        objectives: ["একটি নির্দিষ্ট কাজের জন্য function লিখতে পারবেন, যার parameter ও return type স্পষ্ট।", "সমস্যাকে ছোট ছোট function-এ ভাগ করতে পারবেন, যেগুলো আলাদা করে পরীক্ষা করা যায়।"],
        blocks: [
            { title: "একটি function-এ কী কী থাকে", text: "Function-এর প্রথম লাইন বলে দেয় কী ঢুকবে (parameter) আর কী বের হবে (return type)। return type void হলে কোনো মান ফেরত আসে না। Function call করার সময় যে মানগুলো দেন (argument), সেগুলোই parameter-এ বসে। যে লাইনে call করবেন, তার আগেই function-টি declare থাকতে হবে। তাই main()-এর ওপরে function লিখুন, অথবা ওপরে double average(int total, int count); এর মতো একটি prototype দিন।" },
            { title: "কাজকে ছোট ছোট function-এ ভাগ করুন", text: "একটি লম্বা main() না লিখে প্রতিটি function-কে একটি করে কাজ দিন, আর নামটি এমন দিন যাতে কাজটি বোঝা যায়। ছোট function পড়া, আবার ব্যবহার করা ও পরীক্ষা করা সহজ। যেমন পুরো প্রোগ্রাম না চালিয়েই sum({}) == 0 কি না দেখা যায়। কোনো শর্ত থাকলে লিখে রাখুন, যেমন maxValue-এ খালি vector দেওয়া যাবে না। যেখান থেকে call করছেন, সেখানে শর্তটি মানা হচ্ছে কি না দেখুন।" },
            { title: "Overloading ও default argument", text: "একই নামে কয়েকটি function থাকতে পারে, যদি তাদের parameter আলাদা হয়। একে overloading বলে। কী argument দিলেন তা দেখে compiler ঠিক function-টি বেছে নেয়। কোনো argument না দিলে default argument কাজে লাগে, আর সেগুলো parameter list-এর শেষে থাকতে হয়। এগুলো কম ব্যবহার করুন। অনেক সময় আলাদা নামের দুটি function বোঝা বেশি সহজ।" }
        ],
        mistakes: ["একই function-এ হিসাব আর print দুটোই করা। এতে পরীক্ষা করা ও আবার ব্যবহার করা কঠিন হয়।", "যে function-এর মান ফেরত দেওয়ার কথা, তার শেষে return না লেখা। এটি undefined behavior।", "Function declare করার আগেই তাকে call করা।"],
        takeaways: ["ভালো function একটি কাজ করে, নামটি বোঝা যায়, আর কী ঢোকে কী বের হয় তা স্পষ্ট।", "কাজ ভাগ করলে প্রতিটি অংশ ছোট input দিয়ে পরীক্ষা করা যায়।"],
        questions: [
            { prompt: "int twice(int x) { return x * 2; } হলে twice(twice(3))-এর মান কত?", options: ["6", "12", "9"], explanation: "ভেতরের call দেয় 6, আর বাইরেরটি সেটিকে দ্বিগুণ করে 12 বানায়।" },
            { prompt: "মোট মান print করা function-এর চেয়ে মান ফেরত দেওয়া function কেন ভালো?", options: ["ফেরত আসা মানটি পরীক্ষা করা, আবার ব্যবহার করা বা নিজের মতো সাজানো যায়", "Function-এর ভেতরে print করা নিষেধ", "void function parameter নিতে পারে না"], explanation: "ফেরত আসা মান test-এ মেলানো যায়, রেখে দেওয়া যায় বা নানাভাবে দেখানো যায়। শুধু print করলে সেই মান আর অন্য কাজে লাগানো যায় না।" }
        ],
        exercise: {
            title: "নম্বরের রিপোর্টকে ছোট function-এ ভাগ করুন",
            detail: "ধাপ ১ — তিনটি function লিখুন: int sum(const std::vector<int>& v), double average(const std::vector<int>& v) (খালি vector হলে 0.0 ফেরত দিন) এবং int countAbove(const std::vector<int>& v, int limit)।\nধাপ ২ — void printReport(const std::vector<int>& v) লিখুন। এটি শুধু ওপরের তিনটি function call করে ফল print করবে।\nধাপ ৩ — প্রতিটি function আলাদা করে পরীক্ষা করুন: sum({}) → 0; average({}) → 0.0; average({70, 80, 95}) → 81.666...; countAbove({70, 80, 95}, 75) → 2।\nধাপ ৪ — বুঝিয়ে লিখুন, একটি বড় main() পরীক্ষা করার চেয়ে sum ও average আলাদা করে পরীক্ষা করা কেন সহজ।",
            proof: "আপনার C++ function, পরীক্ষা ও ব্যাখ্যা পেস্ট করুন।"
        }
    },
    cpp_pointers: {
        title: "Pointer, object কতক্ষণ থাকে আর তার মালিক কে",
        objectives: ["Pointer কী রাখে আর & ও * কীভাবে কাজ করে, তা বুঝিয়ে বলতে পারবেন।", "Null ও dangling pointer চিনতে পারবেন, আর reference, container বা smart pointer দিয়ে মালিকানা ঠিক রাখতে পারবেন।"],
        blocks: [
            { title: "Pointer একটি address রাখে", text: "&score দেয় score-এর address। int* মানে “int-এর pointer”। *p লিখলে pointer যে object-এর দিকে তাকিয়ে আছে, সেটিতে পৌঁছানো যায়। একে dereference বলে। Reference-এর সঙ্গে তফাত হলো, pointer null হতে পারে আর পরে অন্য object-ও দেখাতে পারে। nullptr dereference করা undefined behavior। তাই null হতে পারে এমন pointer ব্যবহারের আগে যাচাই করুন।" },
            { title: "Pointer থাকলেই object বেঁচে থাকে না", text: "Local variable তার scope শেষ হলে মুছে যায়, আর তার দিকে তাকিয়ে থাকা সব pointer dangling হয়ে যায়। delete করার পরেও তাই হয়। std::vector বড় হওয়ার সময় element সরিয়ে নিলে সেগুলোর পুরোনো pointer-ও আর কাজের থাকে না। Dangling pointer থাকা কোড একবার ঠিক চলতে পারে, পরে ভেঙে পড়তে পারে। তাই একবারের output দেখে ভরসা করবেন না। Object-টি তখনো বেঁচে আছে কি না, সেটি ভাবুন।" },
            { title: "std::unique_ptr দিয়ে মালিকানা", text: "নিজে new ও delete লিখলে memory leak হতে পারে, বা একই জিনিস দুবার delete হতে পারে। std::unique_ptr একটি object-এর একমাত্র মালিক। সে নিজে scope-এর বাইরে গেলে object-টিও মুছে দেয়। একে move করা যায়, copy করা যায় না। সাধারণ local variable আর std::vector-এর মতো container ব্যবহার করুন। Null হবে না এমন কিছুতে পৌঁছাতে reference নিন, আর একজন মালিক দরকার হলে unique_ptr নিন। Raw pointer নিন শুধু দেখার জন্য, যখন সে মালিক নয় আর null হতে পারে।" }
        ],
        mistakes: ["nullptr হতে পারে এমন pointer যাচাই না করেই dereference করা।", "Local variable-এর address ফেরত দেওয়া।", "int* p আর *p গুলিয়ে ফেলা। প্রথমটি pointer declare করে, দ্বিতীয়টি dereference করে।"],
        takeaways: ["Pointer একটি address রাখে। & দিয়ে address পাওয়া যায়, * দিয়ে object-এ পৌঁছানো যায়।", "Pointer থাকলেই object বেশি দিন বাঁচে না। Memory-র মালিকানা container ও unique_ptr-কে দিন।"],
        questions: [
            { prompt: "int a = 3; int* p = &a; *p += 4; a-এর মান কত?", options: ["3", "7", "a-এর address-এর সঙ্গে 4 যোগ"], explanation: "p দেখাচ্ছে a-কে, তাই *p += 4 সরাসরি a-কে 3 থেকে 7 করে।" },
            { prompt: "Function থেকে &local ফেরত দিলে সমস্যা কী?", options: ["কোনো সমস্যা নেই, address ঠিকই থাকে", "Function থেকে address ফেরত দেওয়া যায় না", "Function শেষ হলে local মুছে যায়, তাই pointer dangling হয়ে যায়"], explanation: "Pointer থেকে যায়, কিন্তু যে object-কে সে দেখাচ্ছিল সেটি আর নেই। পরে সেটি ব্যবহার করা undefined behavior।" }
        ],
        exercise: {
            title: "Pointer দিয়ে মান অদল-বদল ও খোঁজা",
            detail: "ধাপ ১ — void swapValues(int* a, int* b) লিখুন। এটি pointer দিয়ে দুটি int-এর মান অদল-বদল করবে। কোনো pointer nullptr হলে কিছুই করবে না।\nধাপ ২ — int* findFirst(std::vector<int>& v, int target) লিখুন। এটি প্রথম যে element মেলে তার pointer ফেরত দেবে, না পেলে nullptr।\nধাপ ৩ — পরীক্ষা করুন: x = 3 ও y = 8 swap করলে 8 ও 3 হয়; swapValues(&x, nullptr) x-কে বদলায় না; std::vector<int> v = {4, 9, 9}-এর জন্য findFirst(v, 9) দেখায় index 1, আর *result = 0 করলে v হয় {4, 0, 9}; findFirst(v, 7) দেয় nullptr।\nধাপ ৪ — বুঝিয়ে লিখুন, পরে v.push_back(5) করলে findFirst থেকে পাওয়া pointer কেন আর কাজের না-ও থাকতে পারে।",
            proof: "আপনার C++ কোড, পরীক্ষা আর pointer কেন নষ্ট হয় তার ব্যাখ্যা পেস্ট করুন।"
        }
    },
    cpp_oop: {
        title: "Class, invariant ও composition",
        objectives: ["Private member ও public member function দিয়ে এমন class বানাতে পারবেন, যার data সবসময় ঠিক থাকে।", "Constructor ও composition দিয়ে ছোট object জুড়ে বড় object বানাতে পারবেন।"],
        blocks: [
            { title: "Encapsulation একটি নিয়মকে (invariant) ভাঙতে দেয় না", text: "Invariant মানে এমন নিয়ম, যা সবসময় সত্য থাকতে হবে। এখানে নিয়মটি হলো, balance কখনো শূন্যের নিচে যাবে না। balance_ private, তাই শুধু member function-ই তাকে বদলাতে পারে, আর প্রতিটি member function আগে নিয়মটি দেখে নেয়। বাইরের কোড public function ব্যবহার করে, balance_ = -500 লিখতে পারে না। balance()-এর পরে const মানে, এটি call করলে object বদলাবে না।" },
            { title: "Constructor object-কে ঠিক অবস্থায় শুরু করায়", text: "Object তৈরি হওয়ার সময় constructor চলে। তার কাজ object-কে ঠিক অবস্থায় শুরু করানো। Member initializer list (: balance_(...)) constructor-এর body চলার আগেই member-এ মান বসায়। const ও reference member-এ মান সেখানেই দিতে হয়। explicit লিখলে ভুল করে রূপান্তর হয় না, যেমন 500 সংখ্যাটিকে BankAccount ধরে নেওয়া।" },
            { title: "আগে composition, একই interface দরকার হলে inheritance", text: "Composition মানে অন্য object দিয়ে একটি class বানানো: একজন customer-এর একটি account আছে। Inheritance মানে একটি type আরেকটিরই একটি ধরন। virtual function থাকলে আলাদা আলাদা type-কে একই base-class interface দিয়ে চালানো যায়, যেমন কয়েকটি Shape class, যাদের প্রত্যেকে area() দেয়। Inheritance class-গুলোকে শক্ত করে বেঁধে ফেলে। তাই composition দিয়ে শুরু করুন, আর type-গুলোর interface সত্যিই এক হলে তবেই inheritance নিন।" }
        ],
        mistakes: ["সব data member public রাখা, ফলে যেকোনো কোড নিয়মটি ভাঙতে পারে।", "Constructor-এ কোনো member-এর মান দিতে ভুলে যাওয়া।", "যেখানে composition-ই ঠিক মানায়, সেখানে শুধু কোড আবার ব্যবহার করতে inheritance নেওয়া।"],
        takeaways: ["Data private রাখলে আর public function-এ নিয়ম যাচাই করলে object সবসময় ঠিক থাকে।", "Constructor শুরুতেই নিয়মটি ঠিক করে দেয়। “একটির ভেতরে আরেকটি আছে” বোঝাতে composition ব্যবহার করুন।"],
        questions: [
            { prompt: "BankAccount-এ balance_ কেন private?", options: ["যাতে শুধু সেই member function-ই একে বদলাতে পারে, যেগুলো নিয়ম যাচাই করে", "Private member দ্রুত চলে", "যাতে class-টি copy করা না যায়"], explanation: "বাইরে থেকে balance বদলাতে হলে withdraw বা deposit দিয়েই যেতে হয়। তারা দেখে balance যেন শূন্যের নিচে না যায়।" },
            { prompt: "BankAccount a(1000); a.withdraw(1500); এর পরে a.balance() কত?", options: ["-500", "1000", "0"], explanation: "Balance-এর চেয়ে বেশি টাকা তুলতে চাইলে withdraw false ফেরত দেয়, balance বদলায় না।" }
        ],
        exercise: {
            title: "লাইব্রেরির বইয়ের জন্য একটি class তৈরি করুন",
            detail: "Book নামে একটি class লিখুন। এর private member হলো title_ (std::string), totalCopies_ ও available_ (int)।\n\nধাপ ১ — Constructor নেবে একটি title ও কপির সংখ্যা। সংখ্যা শূন্যের কম হলে 0 ধরবে। শুরুতে available_ আর totalCopies_ সমান থাকবে।\nধাপ ২ — bool borrow() (কোনো কপি না থাকলে false), bool giveBack() (সব কপি আগেই ফেরত এসে থাকলে false) এবং int available() const যোগ করুন।\nধাপ ৩ — পরীক্ষা করুন: 2 কপির বই দুবার ধার দেওয়া যায়, তৃতীয়বার যায় না; এরপর giveBack দুবার কাজ করে, তৃতীয়বার করে না; Book(\"X\", -3)-এ available থাকে 0।\nধাপ ৪ — আপনার class কোন নিয়মটি (invariant) সবসময় ঠিক রাখে, এক বাক্যে লিখুন।",
            proof: "আপনার C++ class, পরীক্ষা আর invariant পেস্ট করুন।"
        }
    },
    dsa_collections: {
        title: "Vector, sorting ও ঠিক container বেছে নেওয়া",
        objectives: ["std::vector ও std::sort দিয়ে data রাখতে, একে একে দেখতে ও সাজাতে পারবেন।", "কোন কাজটি বেশি করতে হবে আর তাতে কত সময় লাগে, তা দেখে vector, set ও unordered_map থেকে বেছে নিতে পারবেন।"],
        blocks: [
            { title: "std::vector: পাশাপাশি রাখা, দরকারে বড় হয়", text: "Vector তার element-গুলো memory-তে পাশাপাশি রাখে। তাই index দিয়ে যেকোনোটিতে সঙ্গে সঙ্গে পৌঁছানো যায় (O(1)), আর একে একে দেখাও দ্রুত হয়। push_back শেষে নতুন element যোগ করে, গড়ে O(1) সময়ে (amortized)। শুরুতে বা মাঝখানে insert বা erase করলে পরের সব element সরাতে হয়, তাই O(n) লাগে। বড় vector যাতে copy না হয়, সে জন্য const std::vector<int>& হিসেবে পাঠান।" },
            { title: "std::sort দিয়ে সাজানো", text: "std::sort-এর সময় লাগে O(n log n)। নিজের comparator শুধু তখনই true দেবে, যখন a-কে b-এর আগে রাখতে হবে। এখানে > এর জায়গায় >= লিখলে নিয়ম (strict ordering) ভাঙে আর undefined behavior হয়। সমান element-গুলোর আগের ক্রম std::sort ঠিক না-ও রাখতে পারে। সেটি দরকার হলে std::stable_sort নিন। আগে sort করে নিলে binary search করা যায়, আর একই মানগুলো পাশাপাশি চলে আসে।" },
            { title: "কোন কাজ বেশি করবেন, তা দেখে container বেছে নিন", text: "নিজেকে জিজ্ঞেস করুন, প্রোগ্রামটি কোন কাজ সবচেয়ে বেশি করে। std::vector: index দিয়ে পৌঁছানো ও একে একে দেখা দ্রুত, কিন্তু sort করা না থাকলে খোঁজা O(n)। std::set: একই মান একবারই রাখে, সাজিয়ে রাখে; insert, erase ও find O(log n)। std::unordered_map: key দিয়ে মান খোঁজা গড়ে O(1), তবে কোনো ক্রম নেই। std::map: key-value জোড়া key অনুযায়ী সাজিয়ে রাখে, O(log n)। কোনো ID আগে দেখেছেন কি না জানতে set নিন, শব্দ গুনতে unordered_map নিন।" }
        ],
        mistakes: ["<= বা >= দিয়ে comparator লেখা। এতে strict ordering-এর নিয়ম ভাঙে।", "Sort না করা vector-এ loop-এর ভেতরে বারবার খোঁজা। এতে O(n²) কাজ হয়, অথচ set বা map নিলেই হতো।", "push_back-এর পরেও vector-এর পুরোনো index, pointer বা iterator ব্যবহার করা। Vector তখন নতুন জায়গায় চলে গিয়ে থাকতে পারে।"],
        takeaways: ["সাধারণ কাজে vector নিন। std::sort দিয়ে O(n log n)-এ সাজান।", "অভ্যাসে নয়, কীভাবে খুঁজবেন তা ভেবে set বা map নিন।"],
        questions: [
            { prompt: "অনেক ID আছে। “এই ID কি আগে দেখেছি?”, এর দ্রুত উত্তর দেয় কোন container?", options: ["std::vector<int>, যেখানে প্রতিবার শুরু থেকে খোঁজা হয়", "std::unordered_set<int>", "std::vector<int>, যেখানে প্রতিবার insert-এর পরে আবার sort করা হয়"], explanation: "Hash set গড়ে O(1)-এ উত্তর দেয়। শুরু থেকে খুঁজলে প্রতিবার O(n) লাগে, আর প্রতি insert-এর পরে sort করলে O(n log n) লাগে।" },
            { prompt: "n টি element সাজাতে std::sort-এর time complexity কত?", options: ["O(n log n)", "O(log n)", "সবসময় O(n²)"], explanation: "C++ standard-এ বলা আছে, std::sort O(n log n) বার তুলনা করে কাজ শেষ করে।" }
        ],
        exercise: {
            title: "শিক্ষার্থীদের সাজান, একই ID বাদ দিন",
            detail: "ধাপ ১ — std::vector<Student> rank(std::vector<Student> list) লিখুন। এটি বেশি নম্বর থেকে কম নম্বরে সাজাবে। নম্বর সমান হলে নামের বর্ণক্রমে সাজাবে।\nধাপ ২ — std::vector<int> uniqueSorted(const std::vector<int>& ids) লিখুন। একই ID একবার রেখে, সাজিয়ে ফেরত দেবে (std::set নিন, অথবা std::sort-এর পরে std::unique ও erase)।\nধাপ ৩ — পরীক্ষা করুন: rank({{\"Rafi\", 80}, {\"Ema\", 92}, {\"Jui\", 80}}) → Ema, Jui, Rafi; uniqueSorted({7, 3, 7, 1}) → {1, 3, 7}; খালি input দিলে দুটি function-ই খালি vector ফেরত দেয়।\nধাপ ৪ — প্রতিটি function-এর time complexity লিখুন।",
            proof: "আপনার C++ function, পরীক্ষা আর complexity-র হিসাব পেস্ট করুন।"
        }
    },
    testing_general: {
        title: "Test বানানো, assertion ও regression test",
        objectives: ["Requirement পড়ে test case বের করতে পারবেন, যেখানে সীমার মান ও ভুল input-ও থাকবে।", "এমন test লিখতে পারবেন যা নিজে নিজে চলে, আর কোড বদলানোর সময় সেগুলো regression test হিসেবে কাজে লাগাতে পারবেন।"],
        blocks: [
            { title: "Test আসে requirement থেকে", text: "আপনার লেখা কোড দেখে নয়, কোডটির কী করার কথা তা থেকে test শুরু করুন। চার ধরনের test কাজে লাগে: সাধারণ মান, প্রতিটি সীমার দুই পাশ, খালি input ও ভুল input। সীমার মান off-by-one ভুল ধরে, যেমন >= এর জায়গায় >। কোন ফল আসার কথা, তা নিজে হিসাব করুন। প্রোগ্রামের output থেকে নকল করলে test-এও একই bug থেকে যাবে।" },
            { title: "Assertion: নিজে নিজে যাচাই", text: "condition মিথ্যা হলে assert একটি বার্তা দিয়ে প্রোগ্রাম থামিয়ে দেয়। তাই চুপচাপ শেষ হলে বুঝবেন সব ঠিক আছে। NDEBUG define করা থাকলে assert কাজ করে না, যেমন অনেক release build-এ। তাই বাস্তব প্রজেক্টে GoogleTest বা Catch2-এর মতো test framework নেওয়া হয়, যেখানে কোন test ব্যর্থ হলো তার নাম দেখা যায়। নিয়মটি একই: input ঠিক করুন, কোড call করুন, ফল মিলিয়ে দেখুন।" },
            { title: "Regression test পুরোনো কাজ ঠিক রাখে", text: "আগে ঠিক চলত, এখন ভেঙে গেছে, এমন নতুন bug-কে regression বলে। Bug ঠিক করার সময় আগে এমন test লিখুন যা bug-টির কারণে ব্যর্থ হয়। তারপর কোড ঠিক করুন আর দেখুন test পাস করছে। Test-টি রেখে দিন। Bug ফিরে এলে সেটি সঙ্গে সঙ্গে ধরা পড়বে। প্রতিটি commit-এর আগে সব test চালান। Test-গুলো দ্রুত রাখুন, আর একটি যেন আরেকটির ওপর নির্ভর না করে, তাহলে ঘন ঘন চালানো যায়। Test পাস করা মানে যা পরীক্ষা করেছেন তা কাজ করে। কোডে আর কোনো bug নেই, তা এতে প্রমাণ হয় না।" }
        ],
        mistakes: ["প্রোগ্রামের নিজের output দেখে ঠিক উত্তর বসানো। এতে test-ও একই bug মেনে নেয়।", "শুধু সাধারণ মান পরীক্ষা করা, আর সীমা, খালি input ও ভুল input বাদ দেওয়া।", "সব পাস দেখাতে ব্যর্থ test মুছে ফেলা বা সহজ করে দেওয়া।"],
        takeaways: ["Requirement থেকে test বের করুন: সাধারণ, সীমা, খালি ও ভুল input।", "যে bug-ই ঠিক করুন, তার একটি regression test সবসময়ের জন্য রেখে দিন।"],
        questions: [
            { prompt: "500 টাকা বা তার বেশি অর্ডারে ডেলিভারি ফ্রি। সীমাটি যাচাই করতে কোন দুটি মান সবচেয়ে ভালো?", options: ["100 ও 2000", "499 ও 500", "500 ও 501"], explanation: "499 ও 500 হলো সীমার ঠিক দুই পাশ। তাই > আর >= গুলিয়ে ফেলা এবং off-by-one ভুল, দুটোই ধরা পড়ে।" },
            { prompt: "Bug ঠিক করার আগেই ব্যর্থ test লেখা হয় কেন?", options: ["এতে নিশ্চিত হওয়া যায় test-টি bug ধরতে পারে, আর bug ফিরে এলে টের পাওয়া যাবে", "এভাবে test দ্রুত চলে", "Compiler এটি বাধ্যতামূলক করে"], explanation: "যে test কখনো ব্যর্থ হয়নি, সেটি হয়তো bug-টি দেখছেই না। আগে ব্যর্থ, পরে পাস হতে দেখলে বোঝা যায় test-টি ঠিক জিনিস যাচাই করছে।" }
        ],
        exercise: {
            title: "Password-এর নিয়ম পরীক্ষা করুন",
            detail: "Requirement: password ঠিক আছে ধরা হবে, যদি এতে অন্তত 8টি অক্ষর আর অন্তত একটি অঙ্ক থাকে।\n\nধাপ ১ — অন্তত ছয়টি test case-এর একটি টেবিল লিখুন, পাশে কী ফল আসার কথা তা-ও। টেবিলে 7 ও 8 অক্ষরের password, অঙ্ক ছাড়া password, শুধু অঙ্ক আর খালি string রাখুন।\nধাপ ২ — bool isValidPassword(const std::string& p) লিখুন। তারপর টেবিলের প্রতিটি সারির জন্য main()-এ একটি assert দিন।\nধাপ ৩ — ইচ্ছা করে একটি bug ঢোকান (>= 8 এর জায়গায় > 8)। কোন test ব্যর্থ হয় দেখান, তারপর ঠিক করুন।\nধাপ ৪ — বুঝিয়ে লিখুন, আপনার কোন test ওই bug-এর regression test।",
            proof: "আপনার test টেবিল, C++ কোড, আর আগে ব্যর্থ ও পরে পাস হওয়ার ব্যাখ্যা পেস্ট করুন।"
        }
    },
    career_contribute: {
        title: "Branch, pull request ও code review",
        objectives: ["Branch, push ও pull request দিয়ে একটি পরিবর্তন অন্যদের দেখতে দিতে পারবেন।", "নিরাপদে merge করতে, সহজ conflict মেটাতে আর review-এর মন্তব্যের উত্তর দিতে পারবেন।"],
        blocks: [
            { title: "Pull request কীভাবে কাজ করে", text: "Pull request (PR) মানে প্রজেক্টের দায়িত্বে থাকা মানুষদের বলা, “আমার branch-টি দেখুন, ঠিক থাকলে merge করুন”। একটি PR-এ একটি পরিবর্তনই রাখুন, তাহলে দেখা সহজ হয়। বিবরণে লিখুন কী বদলেছেন, কেন বদলেছেন, কীভাবে পরীক্ষা করেছেন। কোনো issue ঠিক করলে তার link দিন। দলে review-এর নিয়ম থাকলে সবার main branch-এ সরাসরি commit করবেন না। Open-source প্রজেক্টে সাধারণত আগে repository fork করতে হয়, তারপর নিজের fork থেকে PR খুলতে হয়।" },
            { title: "Merge করা ও conflict মেটানো", text: "দুটি branch একই লাইন দুভাবে বদলালে conflict হয়। Git তখন দুটি লেখাই দেখায়, মাঝে কিছু চিহ্ন (marker) দিয়ে। কোনটি থাকবে আপনি ঠিক করেন, চিহ্নগুলো মুছে দেন, test চালান, তারপর commit করেন। Review চাওয়ার আগে main-এর নতুন পরিবর্তন নিজের branch-এ আনলে পরে চমকে যেতে হয় না। অন্যরা যে history নিয়ে গেছে, তা বদলাবেন না। সবার branch-এ force-push না করে নতুন commit (বা git revert) দিন।" },
            { title: "Review দেওয়া ও নেওয়া", text: "Reviewer দেখেন কোড ঠিক কি না, test আছে কি না, পড়তে সহজ কি না, আর প্রজেক্টের সঙ্গে মানায় কি না। প্রতিটি মন্তব্যের উত্তর দিন। হয় বদলে দিন, না হলে ভদ্রভাবে বলুন কেন বদলাবেন না। একই branch-এ নতুন commit push করলে PR নিজে থেকেই নতুন হয়ে যায়। অন্যের কোড দেখার সময় মানুষকে নয়, কোডকে নিয়ে বলুন, আর কীভাবে ভালো হবে তা স্পষ্ট করে বলুন। কোনো open-source প্রজেক্টে কাজ শুরুর আগে তার CONTRIBUTING ফাইল পড়ুন আর good first issue লেবেলের issue খুঁজুন।" }
        ],
        mistakes: ["একটির সঙ্গে আরেকটির সম্পর্ক নেই, এমন অনেক পরিবর্তন মিশিয়ে একটি বিশাল PR খোলা।", "ফাইলে conflict marker রেখে দেওয়া, বা আবার test না চালিয়েই commit করা।", "সবার branch-এ force-push করা, যখন অন্যরা সেটি নিয়ে কাজ করছে।"],
        takeaways: ["একটি পরিবর্তনের জন্য একটি branch ও একটি PR। বিবরণে লিখুন কী, কেন আর কীভাবে পরীক্ষা করেছেন।", "বুঝে-শুনে conflict মেটান, আবার test চালান, আর প্রতিটি মন্তব্যের উত্তর দিন।"],
        questions: [
            { prompt: "Conflict হওয়া ফাইল ঠিক করার পরে কী করবেন?", options: ["Branch মুছে ফেলবেন", "সঙ্গে সঙ্গে force-push করবেন", "Marker মুছে, test চালিয়ে, git add করে commit করবেন"], explanation: "ফাইলে ঠিক লেখাটি থাকলে, test পাস করলে আর সেটি commit করলে তবেই merge শেষ হয়।" },
            { prompt: "একটি pull request-এ একটিই পরিবর্তন রাখবেন কেন?", options: ["এতে দেখা, পরীক্ষা করা ও ফিরিয়ে নেওয়া (revert) সহজ হয়", "GitHub একটি PR-এ একটি ফাইলের বেশি দেয় না", "ছোট PR-এর review লাগে না"], explanation: "ছোট PR reviewer তাড়াতাড়ি বোঝেন। সমস্যা হলে অন্য কাজ বাদ না দিয়েই সেটি ফিরিয়ে নেওয়া যায়।" }
        ],
        exercise: {
            title: "Review করার মতো একটি পরিবর্তন বানিয়ে দেখুন",
            detail: "নিজের একটি practice repository-তে করুন (আসল প্রজেক্টে নয়):\n\nধাপ ১ — feature/greeting branch বানান। README.md-তে একটি শুভেচ্ছার লাইন যোগ করে commit করুন।\nধাপ ২ — main-এ গিয়ে README-র একই লাইন অন্যভাবে বদলে commit করুন। তারপর feature/greeting-এ ফিরে main merge করুন, তাহলে একটি conflict হবে।\nধাপ ৩ — Conflict মিটিয়ে commit করুন আর git log --oneline --graph দেখান।\nধাপ ৪ — PR খুললে বিবরণে কী লিখতেন (কী, কেন, কীভাবে পরীক্ষা) তা লিখুন, আর conflict কীভাবে মেটালেন বুঝিয়ে বলুন। অন্যদের সঙ্গে ভাগ করা কোনো repository-তে push করবেন না।",
            proof: "পরপর যে command-গুলো দিয়েছেন, git log graph আর PR-এর বিবরণ জমা দিন। এটি C++ কোড নয়।"
        }
    },
    dsa_graphs: {
        title: "Linked list, tree ও graph",
        objectives: ["Linked list, binary search tree ও graph কীভাবে link দিয়ে data জোড়া লাগায়, তা বলতে পারবেন।", "Graph-কে adjacency list হিসেবে রাখতে আর breadth-first search দিয়ে ঘুরে দেখতে পারবেন।"],
        blocks: [
            { title: "Linked list", text: "Linked list-এ প্রতিটি মান থাকে একটি node-এ, আর প্রতিটি node পরের node-কে দেখায়। হাতে একটি node থাকলে তার পরে নতুন কিছু বসানো O(1), কারণ কিছুই সরাতে হয় না। কিন্তু k নম্বর element-এ যেতে k টি link পার হতে হয়, তাই index দিয়ে পৌঁছানো O(n)। বাস্তবে std::vector-ই সাধারণত বেশি দ্রুত। জানা জায়গায় মাঝখানে বারবার insert বা remove করতে হলে linked list ভালো। List খালি হলে কী হবে, অর্থাৎ head == nullptr, তা সবসময় সামলান।" },
            { title: "Tree ও binary search tree", text: "Tree-তেও node-গুলো link দিয়ে জোড়া। Root ছাড়া প্রতিটি node-এর ঠিক একটি parent থাকে। Binary search tree-তে (BST) একটি node-এর বাঁ দিকে সব ছোট মান, ডান দিকে সব বড় মান। তাই খোঁজার সময় প্রতি ধাপে এক পাশ বাদ দেওয়া যায়, binary search-এর মতো। Balanced BST-তে খোঁজা O(log n)। কিন্তু আগে থেকেই সাজানো মান একে একে insert করলে BST লম্বা শিকলের মতো হয়ে যায়, আর খোঁজা O(n) হয়। std::set ও std::map balanced tree দিয়ে তৈরি।" },
            { title: "Graph ও breadth-first search", text: "Graph-এ থাকে node ও edge। এর কোনো root নেই, আর ঘুরে আবার একই জায়গায় আসা যেতে পারে (cycle)। শহরের মধ্যে রাস্তা বা এক কোর্সের আগে আরেক কোর্স, এগুলো graph। Adjacency list-এ প্রতিটি node-এর পাশে তার সঙ্গে যুক্ত node-গুলো লেখা থাকে, memory লাগে O(V + E)। BFS একটি queue দিয়ে কাছের node আগে, দূরের node পরে দেখে। তাই unweighted graph-এ O(V + E) সময়ে সবচেয়ে কম edge-এর পথ পাওয়া যায়। কোনো node প্রথমবার পেলেই চিহ্ন দিয়ে রাখুন, তাহলে cycle থাকলেও loop চলতেই থাকবে না।" }
        ],
        mistakes: ["List-এর শেষে nullptr কি না না দেখেই cur->next-এ যাওয়া।", "ভাবা যে সব BST-তেই খোঁজা O(log n), balanced না হলেও।", "Cycle থাকা graph-এ দেখা node চিহ্নিত করতে ভুলে যাওয়া, ফলে ঘোরা কখনো শেষ হয় না।"],
        takeaways: ["Linked কাঠামোতে জানা জায়গায় সহজে insert করা যায়, কিন্তু index দিয়ে দ্রুত পৌঁছানো যায় না।", "সবচেয়ে কম edge-এর পথ চাইলে adjacency list আর BFS নিন, সঙ্গে distance বা visited array।"],
        questions: [
            { prompt: "Unweighted graph-এ BFS কেন সবচেয়ে কম edge-এর পথ পায়?", options: ["এটি আগে একটি পথ ধরে যত গভীরে যাওয়া যায় যায়", "এটি সবসময় সবচেয়ে ছোট নম্বরের node আগে নেয়", "এটি শুরুর কাছের node আগে, দূরের node পরে দেখে"], explanation: "Queue d দূরত্বের সব node দেখে শেষ করে, তারপর d + 1 দূরত্বে যায়। তাই কোনো node প্রথমবার পাওয়া যায় সবচেয়ে ছোট পথেই।" },
            { prompt: "Singly linked list-এর head থেকে 1000 নম্বর element-এ যেতে কত সময় লাগে?", options: ["O(1)", "O(n): একটি একটি করে link ধরে যেতে হয়", "O(log n)"], explanation: "Linked list-এ সরাসরি index নেই। একটির পর একটি next pointer ধরে যেতে হয়।" }
        ],
        exercise: {
            title: "আগে কোন কোর্স লাগবে, তার সবচেয়ে ছোট পথ খুঁজুন",
            detail: "কোর্সগুলো হলো node 0–4। Edge u → v মানে v-এর আগে u নিতে হবে: 0→1, 0→2, 1→3, 2→3, 3→4।\n\nধাপ ১ — std::vector<std::vector<int>> দিয়ে adjacency list বানান।\nধাপ ২ — bfs(adj, start) লিখুন। প্রতিটি node-এ যেতে কতটি edge লাগে তা এটি ফেরত দেবে, পৌঁছানো না গেলে -1।\nধাপ ৩ — পরীক্ষা করুন: 0 থেকে দূরত্ব {0, 1, 1, 2, 3}; 3 থেকে {-1, -1, -1, 0, 1}; একটি node ও কোনো edge না থাকলে {0}।\nধাপ ৪ — 4→0 edge যোগ করে একটি cycle বানান। বুঝিয়ে লিখুন, তবু আপনার function কেন থামে।",
            proof: "আপনার C++ কোড, পরীক্ষা ও ব্যাখ্যা পেস্ট করুন।"
        }
    },
    java_objects: {
        title: "Java class, object ও reference",
        objectives: ["Field, constructor ও method-সহ Java class লিখতে আর new দিয়ে object বানাতে পারবেন।", "Java-তে primitive মান আর object reference-এর তফাত বুঝিয়ে বলতে পারবেন।"],
        blocks: [
            { title: "Java-তে একটি class", text: "Java-তে সব কোড class-এর ভেতরে থাকে। Field-এ object-এর তথ্য থাকে। Constructor-এর নাম class-এর নামেই হয়, এর কোনো return type নেই, আর এটি শুরুর মান দেয়। Method বলে দেয় object কী কী করতে পারে। Field private আর method public রাখলে C++-এর মতোই encapsulation হয়। final মানে object তৈরির পরে field-টিতে আর নতুন মান দেওয়া যাবে না। Public class-কে একই নামের ফাইলে রাখতে হয়, এখানে Student.java।" },
            { title: "Object-এ পৌঁছাতে হয় reference দিয়ে", text: "Class type-এর variable নিজে object রাখে না, new দিয়ে বানানো object-এর reference রাখে। একে আরেকটি variable-এ দিলে object নয়, reference copy হয়। Primitive type (int, long, double, boolean, char) সরাসরি মান রাখে, তাই মানটিই copy হয়। Reference null হতে পারে, আর null-এর ওপর method call করলে NullPointerException হয়। যে object আর লাগে না, Java নিজে থেকেই তা সরিয়ে দেয়। একে garbage collection বলে, তাই delete লিখতে হয় না।" },
            { title: "Object তুলনা: == আর equals-এর তফাত", text: "Object-এর বেলায় == দেখে দুটি reference একই object-কে দেখাচ্ছে কি না। equals দেখে ভেতরের মান এক কি না, যদি class-টিতে তা লেখা থাকে, যেমন String-এ আছে। আপনার নিজের class-এ equals না লিখলে সেটি == এর মতোই কাজ করে। তাই equals লিখে নিন (override), সঙ্গে hashCode-ও। String সবসময় equals দিয়ে মেলান।" }
        ],
        mistakes: ["String মেলাতে equals-এর বদলে == ব্যবহার করা।", "b = a লিখলে object-টির copy হবে বলে ভাবা। আসলে দুটি নামই তখন একই object-কে দেখায়।", "Reference এখনো null, তবু তার ওপর method call করা।"],
        takeaways: ["Java class-এ থাকে private field, constructor আর method। Object বানাতে new লিখতে হয়।", "Object variable-এ থাকে reference, আর primitive variable-এ থাকে সরাসরি মান।"],
        questions: [
            { prompt: "Student a = new Student(\"Ali\"); Student b = a; b.addCredits(4); এরপর a.getCredits() কত ফেরত দেবে?", options: ["0", "এটি compile হয় না", "4"], explanation: "a আর b একই Student object-কে দেখায়। তাই b দিয়ে credit যোগ করলে a দিয়েও তা দেখা যায়।" },
            { prompt: "দুটি String-এ একই লেখা আছে কি না, কোন expression তা ঠিকভাবে দেখে?", options: ["s1.equals(s2)", "s1 == s2", "s1 = s2"], explanation: "equals অক্ষরগুলো মিলিয়ে দেখে। == দেখে দুটি একই object কি না, আর = দিয়ে মান বসানো হয়।" }
        ],
        exercise: {
            title: "কোর্সে ভর্তির একটি class বানান",
            detail: "Course নামে একটি Java class লিখুন। এর private field তিনটি: code (String), capacity (int) আর enrolled (int)।\n\nধাপ ১ — Constructor-এ code আর capacity বসান (capacity ঋণাত্মক হলে 0 ধরুন)। enrolled শুরু হবে 0 থেকে।\nধাপ ২ — boolean enroll() লিখুন, যা কোর্স ভরে গেলে false দেবে। সঙ্গে int seatsLeft() লিখুন।\nধাপ ৩ — main-এ Course c = new Course(\"CSE101\", 2) বানিয়ে তিনবার enroll() call করুন। প্রতিবারের ফল (true, true, false) আর শেষে seatsLeft() (0) print করুন।\nধাপ ৪ — Course e = new Course(\"CSE102\", 3); Course f = e; লিখে f.enroll() call করুন, তারপর e.seatsLeft() (2) print করুন। f-এ ভর্তি করলেন, তবু e কেন বদলাল, বুঝিয়ে লিখুন।",
            proof: "আপনার Java কোড, output আর ব্যাখ্যা এখানে পেস্ট করুন।"
        }
    },
    java_collections: {
        title: "Java collection আর exception",
        objectives: ["কোন কাজে ArrayList আর কোন কাজে HashMap লাগে, তা বুঝে generics-সহ ব্যবহার করতে পারবেন।", "সামলানো যায় এমন ভুলে উল্টাপাল্টা মান ফেরত না দিয়ে exception throw আর catch করতে পারবেন।"],
        blocks: [
            { title: "ArrayList: যে list-এর ক্রম থাকে, আর আকার বাড়ে-কমে", text: "List<String> হলো এমন একটি list, যেখানে শুধু String রাখা যায়। <> চিহ্নের ভেতরের type-টিকে বলে generic parameter। Collection-এ থাকে object, তাই primitive মানকে মুড়িয়ে (box করে) রাখা হয়: List<int> নয়, লিখতে হয় List<Integer>। get(i) দিয়ে যেকোনো index-এ সরাসরি যাওয়া যায়, আর ঠিক index হলো 0 থেকে size() - 1 পর্যন্ত। ভুল index দিলে C++-এর মতো undefined behavior হয় না, IndexOutOfBoundsException হয়।" },
            { title: "HashMap: key দিয়ে মান খুঁজে পাওয়া", text: "HashMap-এ থাকে key আর value-র জোড়া, আর key দিলে গড়ে প্রায় সমান সময়েই মান পাওয়া যায়। একটি key একবারই থাকে, তাই একই key-তে আবার put করলে পুরোনো মানের জায়গায় নতুনটি বসে। যে key নেই, তার জন্য get দেয় null। সেই null-কে int বানাতে গেলে NullPointerException হয়, তাই getOrDefault ব্যবহার করুন। ক্রম বা অবস্থান দরকার হলে list নিন, আর নাম বা ID দিয়ে খুঁজতে হলে map নিন।" },
            { title: "সামলানো যায় এমন ভুলের জন্য exception", text: "Exception হলে প্রোগ্রামের স্বাভাবিক চলা থেমে যায়, আর মানানসই catch block না পাওয়া পর্যন্ত সেটি call stack ধরে ওপরে উঠতে থাকে। কোনো method নিজের কাজ করতে না পারলে -1-এর মতো বিভ্রান্ত করা মান না দিয়ে exception throw করুন। আর catch করুন সেখানে, যেখানে সত্যিই কিছু করার আছে, যেমন ব্যবহারকারীকে আবার জিজ্ঞেস করা। IOException-এর মতো checked exception হয় catch করতে হয়, নয়তো throws দিয়ে জানিয়ে দিতে হয়। IllegalArgumentException-এর মতো unchecked exception-এ তা লাগে না।" }
        ],
        mistakes: ["List<int> লেখা। Collection-এ লিখতে হয় Integer।", "Key না-ও থাকতে পারে জেনেও map.get(key)-কে সরাসরি int-এ নেওয়া। তখন NullPointerException হয়।", "Exception catch করে চুপ করে থাকা। এতে আসল bug লুকিয়ে যায়।"],
        takeaways: ["ক্রম দরকার হলে ArrayList, আর key দিয়ে খুঁজতে হলে HashMap ব্যবহার করুন।", "যে সমস্যা সামলানোর দায়িত্ব caller-এর, তার জন্য exception throw করুন। আর catch করুন সেখানে, যেখানে সমস্যাটি সত্যিই সামলানো যায়।"],
        questions: [
            { prompt: "Map<String, Integer> m = new HashMap<>(); m.put(\"a\", 1); m.put(\"a\", 5); এরপর m.size() কত?", options: ["1", "2", "5"], explanation: "একটি key একবারই থাকে। দ্বিতীয় put শুধু \"a\"-এর মানটি বদলেছে, তাই map-এ এখনো একটিই জোড়া আছে।" },
            { prompt: "নাম দিয়ে ফোন নম্বর খুঁজতে হবে। কোন collection সবচেয়ে মানানসই?", options: ["ArrayList<String>", "HashMap<String, String>", "int[]"], explanation: "নাম থেকে নম্বরের map থাকলে নাম দিলেই নম্বর পাওয়া যায়। List হলে একটি একটি করে খুঁজতে হতো।" }
        ],
        exercise: {
            title: "কোন শব্দ কতবার আছে, গুনুন",
            detail: "ধাপ ১ — Map<String, Integer> countWords(List<String> words) নামে একটি Java method লিখুন। বড় হাতের আর ছোট হাতের অক্ষর এক ধরে এটি গুনবে কোন শব্দ কতবার আছে। HashMap ব্যবহার করুন, সঙ্গে getOrDefault বা merge।\nধাপ ২ — int parsePositive(String text) লিখুন। ঋণাত্মক সংখ্যা পেলে এটি IllegalArgumentException throw করবে, আর লেখাটি সংখ্যা না হলে NumberFormatException বাইরে যেতে দেবে।\nধাপ ৩ — পরীক্ষা করুন: countWords(List.of(\"Dhaka\", \"dhaka\", \"Sylhet\")) দেবে dhaka=2 আর sylhet=1; countWords(List.of()) দেবে খালি map; parsePositive(\"7\") দেবে 7; আর parsePositive(\"-2\") ও parsePositive(\"abc\") main-এ catch হবে, দুটির বার্তা আলাদা।\nধাপ ৪ — এই কাজে list-এর চেয়ে map কেন ভালো, বুঝিয়ে লিখুন।",
            proof: "আপনার Java কোড, output আর ব্যাখ্যা এখানে পেস্ট করুন।"
        }
    },
    linux_shell: {
        title: "Linux shell: এক folder থেকে আরেকটিতে যাওয়া, ফাইল আর permission",
        objectives: ["pwd, ls আর cd দিয়ে এক folder থেকে আরেক folder-এ যেতে পারবেন, absolute আর relative দুই রকম path দিয়েই।", "ls -l আর chmod দিয়ে ফাইলের permission দেখতে আর বদলাতে পারবেন।"],
        blocks: [
            { title: "আমি এখন কোথায়, আর এখানে কী আছে?", text: "Shell সব সময় কোনো একটি folder-এ থাকে, একে বলে current working directory। / দিয়ে শুরু হলে path-টি absolute, আর অন্য সব path এখনকার folder থেকে ধরা হয়, অর্থাৎ relative। . মানে এখনকার folder, আর .. মানে তার ওপরের folder। .gitignore-এর মতো ডট দিয়ে শুরু হওয়া নাম সাধারণত দেখা যায় না, দেখতে হলে ls -a লিখুন। নাম টাইপ করতে গিয়ে ভুল এড়াতে Tab চাপুন, shell নিজেই নামটি পূরণ করে দেবে।" },
            { title: "ফাইল নিয়ে সাবধানে কাজ", text: "mv দিয়ে ফাইল সরানো যায়, আবার নামও বদলানো যায়। rm সঙ্গে সঙ্গে মুছে ফেলে, আর rm -r পুরো folder ও তার ভেতরের সবকিছু মুছে দেয়। তাই মোছার আগে ls দিয়ে path-টি দেখে নিন। grep লেখার ভেতরে খোঁজে, আর server-এর log পড়ার সময় এটি খুব কাজে লাগে। কোনো command-এর option জানতে man ls বা ls --help লিখুন।" },
            { title: "Permission: কে পড়বে, কে লিখবে, কে চালাবে", text: "প্রথম অক্ষরটি বলে এটি কী ধরনের ফাইল। তারপর আসে rwx-এর তিনটি দল: ফাইলের মালিক (user), তার group, আর বাকি সবাই। সংখ্যায় r = 4, w = 2, x = 1। তাই 640 মানে মালিক পড়তে আর লিখতে পারেন (6), group শুধু পড়তে পারে (4), বাকিরা কিছুই পারে না (0)। ./deploy.sh লিখে script চালাতে হলে execute permission লাগে। chmod 777 দেবেন না, কারণ তাতে যে কেউ ফাইলটি বদলাতে পারে। sudo দিলে command চলে administrator হিসেবে, তাই command-টি কী করে বুঝলে তবেই ব্যবহার করুন।" }
        ],
        mistakes: ["আগে ls দিয়ে না দেখেই rm -r চালানো।", "Relative আর absolute path গুলিয়ে ভুল ফাইল বদলে ফেলা।", "Error সরাতে chmod 777 দেওয়া। যতটুকু permission দরকার, শুধু ততটুকুই দিন।"],
        takeaways: ["এখন কোন folder-এ আছেন জেনে নিন, আর path-টি absolute নাকি relative, সেটিও বুঝে নিন।", "Permission হলো user, group আর others-এর জন্য rwx। যতটুকু দরকার, শুধু ততটুকুই দিন।"],
        questions: [
            { prompt: "আপনি এখন /home/mitu/projects-এ আছেন। cd ../docs লিখলে কোথায় যাবেন?", options: ["/home/mitu/projects/docs", "/home/mitu/docs", "/docs"], explanation: ".. আপনাকে এক ধাপ ওপরে /home/mitu-তে নেয়, তারপর সেখানকার docs-এ ঢোকায়।" },
            { prompt: "chmod 750 app.sh দিলে group কী কী করতে পারে?", options: ["পড়তে আর চালাতে", "পড়তে, লিখতে আর চালাতে", "কিছুই না"], explanation: "মাঝের অঙ্কটি group-এর। 5 = 4 (পড়া) + 1 (চালানো)।" }
        ],
        exercise: {
            title: "Shell দিয়ে একটি অনুশীলনের প্রজেক্ট গুছিয়ে নিন",
            detail: "Linux, macOS বা WSL ব্যবহার করুন। Windows হলে WSL-ই ভালো, কারণ Git Bash সব Linux permission ঠিকমতো দেখায় না।\n\nধাপ ১ — একটি command দিয়েই practice/src আর practice/logs বানান।\nধাপ ২ — practice/run.sh নামে একটি ফাইল বানান, যাতে লেখা থাকবে echo \"Build started\"। শুধু নিজেকে চালানোর অনুমতি দিন, তারপর ./run.sh দিয়ে চালান।\nধাপ ৩ — practice/logs/app.log-এ দুটি লাইন লিখুন, একটিতে ERROR থাকবে। grep -n দিয়ে ওই লাইনটি খুঁজে বের করুন।\nধাপ ৪ — run.sh-এর ls -l output দেখান, আর rwx-এর প্রতিটি দলের মানে লিখুন। sudo বা chmod 777 ব্যবহার করবেন না।",
            proof: "যে command-গুলো চালিয়েছেন, সেগুলোর output আর permission-এর ব্যাখ্যা এখানে পেস্ট করুন।"
        }
    },
    linux_bash: {
        title: "Bash script লেখার শুরু",
        objectives: ["Variable, argument, শর্ত আর loop দিয়ে একটি Bash script লিখতে পারবেন।", "Exit code আর set -euo pipefail ব্যবহার করে এমন script লিখতে পারবেন, যা ভুল হলে চুপ করে থাকে না, জানিয়ে দেয়।"],
        blocks: [
            { title: "প্রথম script", text: "প্রথম লাইনটিকে বলে shebang। কোন প্রোগ্রাম script-টি চালাবে, সেটি তা বলে দেয়। Variable-এ মান দেওয়ার সময় = চিহ্নের দুই পাশে ফাঁকা রাখবেন না, আর পড়ার সময় লিখবেন $name। \"$name\" এভাবে quote-এর ভেতরে রাখুন, তাহলে মানের মধ্যে ফাঁকা থাকলেও সেটি একটিই argument থাকে। $1, $2 হলো argument, $# বলে কয়টি argument এসেছে, আর ${1:-world} মানে কিছু না দিলে world ধরা হবে। set -e থাকলে কোনো command ব্যর্থ হলেই script থামে। -u থাকলে মান না দেওয়া variable-কে ভুল ধরা হয়। আর -o pipefail থাকলে pipeline-এর যেকোনো অংশ ব্যর্থ হলে পুরোটাই ব্যর্থ ধরা হয়।" },
            { title: "শর্ত আর exit code", text: "প্রতিটি command শেষে একটি exit code দেয়: 0 মানে কাজ হয়েছে, অন্য যেকোনো সংখ্যা মানে হয়নি। if একটি command চালিয়ে তার exit code দেখে কোন দিকে যাবে ঠিক করে, তাই if grep -q লেখা যায়। [[ -f path ]] দেখে ফাইলটি আছে কি না, আর [[ -d path ]] দেখে folder-টি আছে কি না। ভুলের বার্তা >&2 দিয়ে standard error-এ পাঠান, আর 0 নয় এমন code দিয়ে exit করুন। তাহলে অন্য tool-ও বুঝতে পারে script-টি ব্যর্থ হয়েছে।" },
            { title: "একের পর এক ফাইল আর লাইন নিয়ে loop", text: "logs/*.log-এর মতো pattern দিলে for loop মিলে যাওয়া প্রতিটি ফাইলের নাম ধরে ধরে চলে। $(command) কোনো command-এর output ধরে রাখে। grep -c কিছু না পেলে 0 দেখায়, কিন্তু exit code দেয় 1। তাই || true লিখে দিন, নইলে set -e script থামিয়ে দেবে। while IFS= read -r একটি ফাইল লাইন ধরে ধরে পড়ে, আর ফাঁকা জায়গা বা backslash যেমন আছে তেমনই রাখে।" }
        ],
        mistakes: ["name = \"x\" লিখে = চিহ্নের পাশে ফাঁকা রাখা। Bash তখন name-কে একটি command ভেবে চালাতে যায়।", "Variable-এ quote না দেওয়া। তখন ফাঁকা থাকা একটি ফাইলের নাম কয়েক টুকরো হয়ে যায়।", "Exit code না দেখা। তখন একটি ধাপ ব্যর্থ হলেও script চলতেই থাকে।"],
        takeaways: ["Variable-এ quote দিন, argument যাচাই করুন, আর ভুল হলে 0 নয় এমন code দিয়ে exit করুন।", "set -euo pipefail থাকলে ভুল চাপা থাকে না, সঙ্গে সঙ্গে চোখে পড়ে।"],
        questions: [
            { prompt: "Bash-এ কোনো command-এর exit code 0 হলে কী বোঝায়?", options: ["কাজ হয়েছে", "কাজ হয়নি", "Command-টি কিছুই print করেনি"], explanation: "নিয়ম হলো, 0 মানে কাজ হয়েছে। অন্য যেকোনো সংখ্যা মানে কোনো সমস্যা হয়েছে।" },
            { prompt: "Bash-এ কোন লাইনটি variable-এ ঠিকভাবে মান দেয়?", options: ["count = 5", "count=5", "$count=5"], explanation: "Bash-এ মান দেওয়ার সময় = চিহ্নের দুই পাশে ফাঁকা থাকে না। $ লাগে শুধু variable পড়ার সময়।" }
        ],
        exercise: {
            title: "Log পরীক্ষা করার একটি script লিখুন",
            detail: "check_logs.sh লিখুন। প্রথম argument হিসেবে এটি একটি folder নেবে।\n\nধাপ ১ — শুরুতে লিখুন #!/usr/bin/env bash আর set -euo pipefail। \"${1:-}\" ব্যবহার করুন, তাহলে argument না দিলেও set -u ভুল ধরবে না।\nধাপ ২ — Argument না দিলে বা folder-টি না থাকলে standard error-এ একটি বার্তা দিয়ে exit 1 করুন।\nধাপ ৩ — Folder-এর প্রতিটি .log ফাইলের নাম আর তাতে কয়টি লাইনে ERROR আছে, print করুন।\nধাপ ৪ — কোনো ফাইলে ERROR থাকলে code 2 দিয়ে, না থাকলে 0 দিয়ে exit করুন।\nএমন একটি folder দিয়ে পরীক্ষা করুন, যেখানে একটি log-এ কোনো ERROR নেই, আরেকটিতে দুটি লাইনে ERROR আছে। তারপর এমন folder দিন, যা আসলে নেই। প্রতিবার চালানোর পরে echo $? দেখান।",
            proof: "আপনার script, পরীক্ষার output আর exit code এখানে পেস্ট করুন।"
        }
    },
    sql_basics: {
        title: "SQL আর relational database",
        objectives: ["Table, row, primary key আর foreign key কী, বুঝিয়ে বলতে পারবেন।", "WHERE, ORDER BY, JOIN আর GROUP BY দিয়ে SELECT query লিখতে পারবেন।"],
        blocks: [
            { title: "Table, key আর সম্পর্ক", text: "Relational database-এ data থাকে table-এ, row আর column সাজিয়ে। Primary key দিয়ে প্রতিটি row আলাদা করে চেনা যায়। Foreign key (REFERENCES) একটি row-কে অন্য table-এর একটি row-এর সঙ্গে জুড়ে দেয়। যে student নেই, তার সঙ্গে জুড়তে গেলে database তা মানে না। NOT NULL আর CHECK-এর মতো constraint ভুল data ঢুকতে দেয় না। SQLite-এ foreign key কাজ করে PRAGMA foreign_keys = ON; চালানোর পরে।" },
            { title: "Row পড়া আর বদলানো", text: "SELECT বলে কোন column লাগবে, FROM বলে কোন table থেকে, WHERE বেছে নেয় কোন কোন row, আর ORDER BY ফলটি সাজায়। লেখার মান থাকে single quote-এর ভেতরে। WHERE ছাড়া UPDATE বা DELETE চালালে table-এর সব row বদলে যায়। তাই আগে WHERE-টি লিখে একটি SELECT দিয়ে দেখে নিন। কোডের ভেতরে string জোড়া দিয়ে SQL বানাবেন না, মানগুলো query parameter হিসেবে পাঠান। এতে SQL injection আটকায়।" },
            { title: "JOIN আর GROUP BY", text: "ON-এর শর্ত যেখানে মেলে, JOIN সেখানে দুই table-এর row জোড়া দেয়। Inner JOIN-এ যেসব student-এর কোনো enrollment নেই, তারা বাদ পড়ে। LEFT JOIN তাদেরও রাখে, আর enrollment-এর column-এ বসায় NULL। GROUP BY প্রতিটি দলের জন্য একটি row দেয়, আর COUNT, SUM, AVG-এর মতো aggregate function দলটির হিসাব দেয়। WHERE কাজ করে দল বানানোর আগে, আর HAVING কাজ করে হিসাব হয়ে যাওয়ার পরে।" }
        ],
        mistakes: ["WHERE না দিয়ে UPDATE বা DELETE চালানো।", "AVG(marks)-এর মতো হিসাব দিয়ে বাছতে গিয়ে HAVING-এর বদলে WHERE লেখা।", "ব্যবহারকারীর লেখা সরাসরি query-র সঙ্গে জোড়া দেওয়া। এতে SQL injection-এর পথ খুলে যায়।"],
        takeaways: ["Key আর constraint জানায় কোন table কার সঙ্গে জোড়া, আর data ঠিক রাখে।", "SELECT, JOIN, WHERE, GROUP BY, HAVING আর ORDER BY দিয়ে data নিয়ে বেশির ভাগ প্রশ্নের উত্তর পাওয়া যায়।"],
        questions: [
            { prompt: "AVG হিসাব হয়ে যাওয়ার পরে দল বাছতে কোনটি লাগে?", options: ["WHERE", "ORDER BY", "HAVING"], explanation: "WHERE চলে দল বানানোর আগে, তাই তখন গড়ের হিসাব থাকে না। HAVING বানানো দলগুলো থেকে বেছে নেয়।" },
            { prompt: "একজন student-এর কোনো enrollment নেই। কোন join দিলে তবু তার নাম দেখা যাবে?", options: ["students LEFT JOIN enrollments", "students JOIN enrollments", "enrollments JOIN students"], explanation: "LEFT JOIN বাঁ দিকের table-এর সব row রাখে, আর যেখানে enrollment নেই সেখানে NULL বসায়।" }
        ],
        exercise: {
            title: "কোর্সের একটি database-এ query চালান",
            detail: "SQLite (sqlite3 tool বা অনলাইনের কোনো SQL playground) বা PostgreSQL ব্যবহার করুন।\n\nধাপ ১ — পাঠের students আর enrollments table বানান। 4 জন student (একজনের কোনো enrollment নেই) আর অন্তত 6টি enrollment ঢোকান।\nধাপ ২ — এই query-গুলো লিখুন: (a) CSE-র student-দের তালিকা, নাম ধরে সাজানো; (b) প্রতিটি student-এর গড় নম্বর; (c) যাদের গড় 70 বা তার বেশি; (d) প্রতিটি student কয়টি কোর্স নিয়েছে, আর enrollment না থাকলে 0।\nধাপ ৩ — প্রতিটি query-র output দেখান।\nধাপ ৪ — Query (d)-তে কেন COUNT(*) চলে না, কেন LEFT JOIN আর COUNT(e.course) লাগে, বুঝিয়ে লিখুন।",
            proof: "আপনার SQL, তার output আর ব্যাখ্যা এখানে পেস্ট করুন।"
        }
    },
    db_schema: {
        title: "Table-এর নকশা আর constraint",
        objectives: ["একই তথ্য বারবার রাখলে কী ঝামেলা হয়, table দেখেই চিনতে পারবেন।", "Data-কে কয়েকটি table-এ ভাগ করে (normalize) key, constraint আর দরকারি index দিয়ে জুড়তে পারবেন।"],
        blocks: [
            { title: "সবকিছু এক বড় table-এ রাখলে সমস্যা কোথায়", text: "একই তথ্য অনেক row-তে থাকলে একসময় একেক জায়গায় একেক রকম হয়ে যায়। Rina-র ফোন নম্বর বদলালে তার প্রতিটি order-এ গিয়ে বদলাতে হয় (update anomaly)। তার শেষ order-টি মুছলে ফোন নম্বরও হারিয়ে যায় (deletion anomaly)। আর order না করা পর্যন্ত কোনো customer রাখাই যায় না (insertion anomaly)। Normalization প্রতিটি তথ্য এক জায়গায় রেখে এই সমস্যা দূর করে।" },
            { title: "Normalize: একটি তথ্য, একটি জায়গা", text: "একটি table শুধু এক ধরনের জিনিসের কথা বলে, আর foreign key table-গুলোকে জুড়ে দেয়। একটি order-এ অনেক product থাকে, আবার একটি product অনেক order-এ থাকে। এমন many-to-many সম্পর্কের জন্য মাঝে আরেকটি table লাগে, একে বলে junction table (order_items)। এখানে unit_price ইচ্ছা করেই আবার রাখা হয়েছে, কারণ এটি বিক্রির দিনের দাম। এটি পুনরাবৃত্তি নয়, ইতিহাস। Normal form-এর কথায়, একটি column-এ একটিই মান থাকে, আর key নয় এমন প্রতিটি column নির্ভর করে key-এর ওপর, পুরো key-এর ওপর, আর শুধু key-এর ওপর।" },
            { title: "Constraint আর index", text: "PRIMARY KEY, UNIQUE, NOT NULL, CHECK আর FOREIGN KEY হলো constraint। এগুলো থাকলে কোডে bug থাকলেও database ভুল data নেয় না। Index হলো আলাদা করে রাখা একটি সাজানো তালিকা, সাধারণত B-tree, বইয়ের শেষের সূচির মতো। এতে ওই column-এ খোঁজা দ্রুত হয়, কিন্তু বাড়তি জায়গা লাগে, আর নতুন data লিখতে সময় বাড়ে। যে column দিয়ে বারবার খোঁজেন বা join করেন, শুধু সেখানেই index দিন। Primary key আর UNIQUE column-এ বেশির ভাগ database নিজে থেকেই index রাখে।" }
        ],
        mistakes: ["এক column-এ কমা দিয়ে কয়েকটি মান রাখা, যেমন products = 'Pen,Book'।", "Constraint না দিয়ে data ঠিক রাখার পুরো দায়িত্ব কোডের ওপর ছেড়ে দেওয়া।", "সব column-এ index দেওয়া। এতে insert আর update ধীর হয়ে যায়।"],
        takeaways: ["প্রতিটি তথ্য এক জায়গায় রাখুন, আর key দিয়ে table জুড়ুন। Many-to-many সম্পর্কে junction table লাগবে।", "Constraint data ঠিক রাখে, আর index বারবার করা খোঁজা দ্রুত করে।"],
        questions: [
            { prompt: "একজন student অনেক কোর্স নেয়, আবার একটি কোর্সে অনেক student থাকে। Table কীভাবে সাজাবেন?", options: ["enrollments(student_id, course_id)-এর মতো একটি junction table দিয়ে", "students-এ একটি courses column রেখে, যাতে পুরো তালিকা থাকবে", "প্রতিটি কোর্সের জন্য student-এর row আবার কপি করে"], explanation: "Junction table-এ প্রতিটি student-কোর্স জোড়ার জন্য একটি row থাকে, আর দুই দিকেই foreign key থাকে।" },
            { prompt: "Index যোগ করলে সবচেয়ে বড় ক্ষতি কী?", options: ["Query ভুল ফল দেয়", "বাড়তি জায়গা লাগে, আর insert ও update ধীর হয়", "Table-এ আর primary key রাখা যায় না"], explanation: "প্রতিবার data লেখার সময় index-ও ঠিক করতে হয়, আর index রাখতে জায়গা লাগে। তবে ওই column-এ খোঁজা দ্রুত হয়।" }
        ],
        exercise: {
            title: "ক্লিনিকের appointment রাখার table সাজান",
            detail: "ছোট একটি ক্লিনিক তিন ধরনের তথ্য রাখে: patient (নাম, ফোন), doctor (নাম, কোন রোগের ডাক্তার) আর appointment (patient, doctor, তারিখ ও সময়, status)।\n\nধাপ ১ — CREATE TABLE লিখুন। তাতে থাকবে primary key, foreign key, NOT NULL, UNIQUE ফোন, আর একটি CHECK, যা দেখবে status 'booked', 'done' বা 'cancelled'-এর একটি কি না।\nধাপ ২ — একটি UNIQUE constraint দিন, যেন একজন doctor-এর একই সময়ে দুটি appointment না হয়।\nধাপ ৩ — “এই patient-এর সব appointment দেখাও” query-টি দ্রুত করতে একটি index দিন।\nধাপ ৪ — যে patient নেই, তার নামে appointment ঢোকাতে গেলে যে ভুল হয়, তা দেখান (SQLite-এ আগে PRAGMA foreign_keys = ON; চালান)। আর প্রতিটি constraint কেন দিয়েছেন, লিখুন।",
            proof: "আপনার SQL, যে insert-টি ব্যর্থ হলো আর ব্যাখ্যা এখানে পেস্ট করুন।"
        }
    },
    http_basics: {
        title: "HTTP, DNS আর একটি web request-এর পুরো পথ",
        objectives: ["URL লেখার পর থেকে পেজ আসা পর্যন্ত কী কী হয়, বলতে পারবেন: DNS, TCP, TLS আর HTTP।", "HTTP request আর response পড়ে method, status code আর header বুঝতে পারবেন।"],
        blocks: [
            { title: "URL লেখা থেকে উত্তর পাওয়া পর্যন্ত", text: "Browser আগে DNS-কে জিজ্ঞেস করে এই নামের IP address কত। তারপর সেই address-এর port 443-এ TCP connection খোলে। এরপর হয় TLS handshake: server-এর certificate যাচাই হয়, আর connection encrypt হয়, যেন মাঝপথে কেউ পড়তে না পারে। তারপরই browser HTTP request পাঠায়, যেখানে path হলো /courses আর query string হলো level=1। সাধারণ http চলে port 80-তে, আর সেখানে কিছুই encrypt করা থাকে না।" },
            { title: "Request আর response", text: "একটি request-এ থাকে method, path, header, আর কখনো কখনো body। GET দিয়ে data পড়া হয়, POST দিয়ে নতুন কিছু জমা দেওয়া হয়, PUT পুরোটা বদলে দেয়, PATCH কিছুটা বদলায়, আর DELETE মুছে ফেলে। GET, PUT আর DELETE হওয়া উচিত idempotent: একবার করলে যা হয়, বারবার করলেও তা-ই হয়। Header-এ থাকে বাড়তি তথ্য, যেমন body কী ধরনের (Content-Type), পরিচয়ের প্রমাণ, আর caching-এর নিয়ম। HTTP নিজে আগের request মনে রাখে না, একে বলে stateless। তাই প্রতিটি request-এ দরকারি সব তথ্য পাঠাতে হয়, আর এই জন্যই login-এ cookie বা token লাগে।" },
            { title: "Status code বলে দেয় সমস্যা কোন দিকে", text: "2xx মানে কাজ হয়েছে, 3xx মানে অন্য ঠিকানায় যেতে বলছে, 4xx মানে request-এ সমস্যা, আর 5xx মানে server-এ সমস্যা। তাই কোথায় আগে দেখবেন, status code-ই বলে দেয়: 4xx হলে request ঠিক করুন, 5xx হলে server আর তার log দেখুন। আসল আদান-প্রদান দেখতে browser-এর developer tools-এর Network tab খুলুন, বা curl -i দিয়ে URL-টি চালান।" }
        ],
        mistakes: ["401 আর 403-কে একই ভাবা। 401 মানে আপনি কে তা জানা যায়নি। 403 মানে আপনাকে চেনা গেছে, কিন্তু অনুমতি নেই।", "Data বদলায় এমন কাজে GET ব্যবহার করা। Cache বা link prefetcher তখন কাজটি আবার চালিয়ে দিতে পারে।", "https-এর বদলে সাধারণ http দিয়ে password বা token পাঠানো।"],
        takeaways: ["DNS বলে দেয় server কোথায়, TCP আর TLS তার সঙ্গে নিরাপদ connection বানায়, আর HTTP নিয়ে যায় request, নিয়ে আসে response।", "Method বলে কী করতে হবে। Status code বলে কী হলো, আর ভুল হলে সমস্যা কোন দিকে।"],
        questions: [
            { prompt: "Request-এ কোনো ভুল নেই, তবু API 503 দিচ্ছে। আগে কোথায় দেখবেন?", options: ["আপনার পাঠানো request body", "আপনার DNS setting", "Server চলছে কি না, আর তার log"], explanation: "5xx code মানে সমস্যা server-এর দিকে। 503 সাধারণত তখন আসে, যখন service বন্ধ থাকে বা একসঙ্গে অনেক চাপ পড়ে।" },
            { prompt: "DNS-এর কাজ কী?", options: ["Host-এর নাম থেকে IP address বের করা", "Connection encrypt করা", "HTTP method বেছে নেওয়া"], explanation: "DNS নাম থেকে address বের করে। Encrypt করার কাজ TLS-এর, আর method বেছে নেয় client।" }
        ],
        exercise: {
            title: "সত্যিকারের HTTP request দেখুন",
            detail: "curl (Windows 10 ও তার পরের Windows, macOS আর Linux-এ আগে থেকেই থাকে) বা browser-এর developer tools ব্যবহার করুন।\n\nধাপ ১ — curl -i https://example.com চালান। Output থেকে status line, Content-Type আর আরেকটি response header খুঁজে বের করুন।\nধাপ ২ — আপনি ব্যবহার করেন এমন কোনো site-এ এমন একটি path চান, যা সেখানে নেই। কোন status code পেলেন, আর এমনটিই ভেবেছিলেন কি না, লিখুন।\nধাপ ৩ — nslookup example.com চালান (বা Network tab দেখুন), আর DNS যে IP address দিল তা লিখুন।\nধাপ ৪ — এই চারটি অবস্থায় API-র কোন status code দেওয়া উচিত, আর কেন, লিখুন: password ভুল; login করা একজন আরেকজনের ব্যক্তিগত data চাইছেন; নতুন কোর্স তৈরি হলো; database crash করল।",
            proof: "আপনার command, output-এর দরকারি অংশ আর কারণসহ চারটি উত্তর এখানে পেস্ট করুন।"
        }
    },
    engineering_modularity: {
        title: "কোড module-এ ভাগ করা, যাতে পরে বদলানো সহজ হয়",
        objectives: ["প্রোগ্রামকে এমন module-এ ভাগ করতে পারবেন, যার প্রতিটির কাজ একটি আর interface স্পষ্ট।", "কোথায় কোড বেশি জড়িয়ে আছে বা একই কথা বারবার লেখা, তা ধরে কাজ ঠিক রেখে refactor করতে পারবেন।"],
        blocks: [
            { title: "প্রতিটি module-এর কাজ একটি", text: "একটি module (function, class বা ফাইল) বদলানোর কারণ একটিই থাকা উচিত। প্রথম কোডে input-এর ধরন, discount-এর নিয়ম বা output-এর লেখা, যেটিই বদলান, একই function-এ হাত দিতে হয়। আবার input টাইপ না করে discount পরীক্ষাও করা যায় না। হিসাবের নিয়মকে input আর output থেকে আলাদা করলে প্রতিটি অংশ সহজ হয়, আলাদা করে পরীক্ষা করা যায়, আর অন্য জায়গাতেও কাজে লাগে।" },
            { title: "Interface ভেতরের খুঁটিনাটি আড়ালে রাখে", text: "Interface বলে একটি module কী করে, আর implementation বলে কীভাবে করে। C++-এ interface সাধারণত লেখা হয় header ফাইলে, বা pure virtual function-সহ abstract class দিয়ে। এখানে checkout যেকোনো gateway-এর সঙ্গে কাজ করে: আসল mobile payment হোক, বা test-এর জন্য বানানো নকল gateway। তাই payment-এর সেবা বদলালেও বাকি কোডে হাত দিতে হয় না। লক্ষ্য দুটি: একই কাজের কোড একসঙ্গে রাখা (high cohesion), আর module-গুলোকে একে অন্যের ওপর যত কম পারা যায় নির্ভর করানো (low coupling)।" },
            { title: "ছোট ছোট নিরাপদ ধাপে refactor", text: "Refactoring মানে কোডের কাজ একই রেখে তার গঠন ভালো করা। আগে দেখে নিন, এখনকার কাজ ঠিক আছে কি না ধরার মতো test আছে। তারপর একটি ছোট বদল করুন, যেমন একটি function আলাদা করা বা variable-এর নাম বদলানো, আর প্রতিটি ধাপের পরে test চালান। একই নিয়ম কয়েক জায়গায় লেখা থাকলে এক জায়গায় আনুন, নইলে পরে হয়তো একটি বদলাবেন আর অন্যটি ভুলে যাবেন। খারাপ নামের পাশে comment লেখার চেয়ে ভালো একটি নাম দেওয়াই ভালো। আর এখন দরকার নেই, এমন বাড়তি স্তর যোগ করবেন না।" }
        ],
        mistakes: ["Input, হিসাবের নিয়ম আর output এক function-এ মেশানো। তখন কোনো অংশই আলাদা করে পরীক্ষা করা যায় না।", "একই নিয়ম এক জায়গায় নাম দিয়ে না রেখে কয়েক জায়গায় কপি করা।", "Test ছাড়াই refactor করা, আর একই ধাপে কোডের কাজও বদলে ফেলা।"],
        takeaways: ["প্রতিটি module-কে একটিই কাজ দিন, আর ভেতরের খুঁটিনাটির ওপর নয়, interface-এর ওপর নির্ভর করুন।", "কোডের কাজ একই রেখে ছোট ধাপে refactor করুন, আর প্রতি ধাপে test চালান।"],
        questions: [
            { prompt: "orderTotal-কে input আর output থেকে আলাদা করে লাভ কী?", options: ["কিছু টাইপ না করেই discount-এর নিয়ম পরীক্ষা করা যায়, আর অন্য জায়গাতেও ব্যবহার করা যায়", "প্রোগ্রাম আরও দ্রুত চলে", "C++-এ function ছোট না হলে চলে না"], explanation: "Pure function-কে test থেকে সরাসরি call করা যায়, আবার প্রোগ্রামের অন্য জায়গা থেকেও।" },
            { prompt: "Refactor করার সময় কোনটি একই থাকতে হবে?", options: ["ফাইলের নাম", "বাইরে থেকে দেখলে প্রোগ্রাম যা করে", "Function কয়টি আছে"], explanation: "Refactoring-এ কাজ একই থাকে, শুধু গঠন ভালো হয়। Test দেখিয়ে দেয় যে বাইরে থেকে কিছু বদলায়নি।" }
        ],
        exercise: {
            title: "Grade হিসাবের কোড refactor করুন",
            detail: "এই function দিয়ে শুরু করুন:\nvoid run() { int a, b, c; std::cin >> a >> b >> c; double avg = (a + b + c) / 3.0; if (avg >= 80) std::cout << \"A+\"; else if (avg >= 60) std::cout << \"A\"; else std::cout << \"F\"; }\n\nধাপ ১ — কোড বদলানোর আগে একটি টেবিলে লিখুন, (80, 80, 80), (79, 80, 80) আর (59, 59, 59) নম্বরে কোন grade আসা উচিত।\nধাপ ২ — double average(int a, int b, int c) আর std::string grade(double avg) নামে দুটি pure function আলাদা করুন। run() শুধু input নেবে আর output দেখাবে।\nধাপ ৩ — assert দিয়ে পরীক্ষা করুন: average(80, 80, 80) দেয় 80 আর grade \"A+\"; average(79, 80, 80) দেয় প্রায় 79.67 আর grade \"A\"; grade(59.0) দেয় \"F\"।\nধাপ ৪ — এখন কোন কোন অংশ একে অন্যকে না ছুঁয়ে বদলানো যায়, বুঝিয়ে লিখুন।",
            proof: "আপনার refactor করা C++ কোড, assert আর ব্যাখ্যা এখানে পেস্ট করুন।"
        }
    },
    delivery_releases: {
        title: "Build, version আর এমন release, যা আবার বানানো যায়",
        objectives: ["Source code থেকে পরীক্ষা করা আর version দেওয়া release কীভাবে হয়, বুঝিয়ে বলতে পারবেন।", "Semantic versioning, Git tag আর script দিয়ে এমনভাবে build করতে পারবেন, যেন অন্য যে কেউ তা আবার করতে পারে।"],
        blocks: [
            { title: "Source code থেকে release", text: "Build মানে source code থেকে চালানোর মতো কিছু বানানো, যেমন C++ compile করে executable, বা web app-এর ফাইলগুলো এক করা (bundle)। Release হলো ব্যবহারকারীদের হাতে দেওয়া একটি নির্দিষ্ট build, যা পরীক্ষা করা হয়েছে আর যার একটি version নম্বর আছে। কাজগুলো সাধারণত এই ক্রমে হয়: commit, build, test, package, version tag, তারপর release notes প্রকাশ। কোনো ধাপে সমস্যা হলে release করবেন না, আগে সেটি ঠিক করুন।" },
            { title: "Semantic versioning", text: "Version নম্বর দেখেই ব্যবহারকারী বোঝেন বদলটি কত বড়, এই নিয়মকে বলে semantic versioning। পুরোনো কোড ঠিকই চলবে, এমন ভুল ঠিক করলে PATCH বাড়ান। পুরোনো কোড চলবে, সঙ্গে নতুন feature এলে MINOR বাড়ান (তখন PATCH আবার 0)। আর পুরোনো কোড ভেঙে যেতে পারে, এমন বদলে MAJOR বাড়ান (তখন বাকি দুটিই 0)। Git tag একটি version-কে একটি commit-এর সঙ্গে বেঁধে রাখে, তাই যা প্রকাশ করেছিলেন, পরে তা দেখতে বা আবার build করতে পারবেন। প্রতিটি version-এ ব্যবহারকারীর জন্য কী বদলাল, CHANGELOG ফাইলে লিখে রাখুন।" },
            { title: "এমন build, যা যে কেউ আবার করতে পারে", text: "একই commit থেকে যেকোনো কম্পিউটারে একই ফল পাওয়া গেলে তাকে বলে reproducible build। এর জন্য dependency-র version ঠিক করে রাখুন (যেমন package-lock.json-এর মতো lock ফাইলে), কোন command-এ build হয় তা script বা README-তে লিখুন, আর password বা key রাখুন environment variable-এ, repository-তে নয়। শুধু নিজের laptop-এ নয়, একদম পরিষ্কার একটি কম্পিউটারে বা CI server-এও build করে দেখুন। তাতে ধরা পড়ে, আপনার অজান্তে কিছুর ওপর নির্ভর করা হচ্ছিল কি না। Release-এ সমস্যা হলে চালু server-এ হাতে কিছু বদলাবেন না, আগের tag-এ ফিরে যান।" }
        ],
        mistakes: ["নিজের laptop-এ commit না করা বদলসহ build করে সেটিই release করা।", "নতুন version না দিয়ে পুরোনো tag সরিয়ে দেওয়া, বা একই version নম্বর আবার ব্যবহার করা।", "API key বা .env ফাইল repository-তে commit করা।"],
        takeaways: ["Release হলো পরীক্ষা করা একটি build, যার version আছে আর যা tag দিয়ে একটি commit-এর সঙ্গে বাঁধা।", "Dependency-র version ঠিক করে রাখুন, আর build-এর জন্য script লিখুন, যেন যে কেউ আবার তা বানাতে পারে।"],
        questions: [
            { prompt: "Version 2.3.1-এ একটি নতুন feature এলো, পুরোনো কোডও আগের মতোই চলে। পরের version কত হবে?", options: ["2.3.2", "3.0.0", "2.4.0"], explanation: "পুরোনো কোড না ভেঙে নতুন feature এলে MINOR বাড়ে, আর PATCH আবার 0 হয়।" },
            { prompt: "v1.2.0-এর মতো একটি Git tag দিয়ে কী পাওয়া যায়?", options: ["যে commit-টি release করা হয়েছে, তার একটি স্থায়ী নাম", "Server-এর একটি backup", "নিজে নিজে চলা test"], explanation: "Tag একটি commit-এর নাম দেয়। তাই release করা source যেকোনো সময় খুঁজে বের করে আবার build করা যায়।" }
        ],
        exercise: {
            title: "অনুশীলনের জন্য একটি release বানান",
            detail: "আসল প্রজেক্টে নয়, অনুশীলনের জন্য আলাদা একটি repository-তে করুন:\n\nধাপ ১ — build.sh নামে একটি script লিখুন, যা ছোট একটি C++ প্রোগ্রাম compile করে একটি self-test চালায়। তারপর commit করুন।\nধাপ ২ — v0.1.0 নামে একটি annotated tag দিন, আর CHANGELOG.md-তে এই version-এর কথা লিখুন।\nধাপ ৩ — ছোট একটি bug ঠিক করে commit করুন, আর v0.1.1 tag দিন। এরপর ছোট একটি feature যোগ করে ঠিক করুন পরের version নম্বর কী হবে।\nধাপ ৪ — tag-সহ git log --oneline --decorate দেখান, আর হুবহু v0.1.0 আবার কীভাবে build করবেন, বুঝিয়ে লিখুন। অন্যদের সঙ্গে ভাগ করা কোনো repository-তে push করবেন না।",
            proof: "আপনার command, git log-এর output আর version নম্বর কেন এমন দিলেন, তার ব্যাখ্যা এখানে পেস্ট করুন।"
        }
    },
    career_portfolio: {
        title: "Portfolio-র প্রজেক্ট আর README",
        objectives: ["এমন প্রজেক্ট বেছে নিয়ে দেখাতে পারবেন, যাতে বোঝা যায় আপনি engineering-এর সিদ্ধান্ত নিতে জানেন।", "এমন README লিখতে পারবেন, যা পড়ে অন্য কেউ অল্প সময়ে প্রজেক্টটি চালাতে আর বুঝতে পারেন।"],
        blocks: [
            { title: "ভালো portfolio প্রজেক্ট কেমন হয়", text: "Tutorial দেখে কপি করা দশটি প্রজেক্টের চেয়ে নিজের শেষ করা দুই-তিনটি প্রজেক্ট অনেক বেশি বিশ্বাস জাগায়, যদি সেগুলো ভালো করে বোঝানো থাকে। ভালো প্রজেক্ট এমন একটি সমস্যার সমাধান করে, যা আপনি নিজের কথায় বলতে পারেন। তাতে test থাকে, commit-এর বার্তা পড়ে কাজ বোঝা যায়, আর প্রজেক্টটি online-এ থাকে বা সহজে চালানো যায়। চারপাশের দরকার নিয়ে কাজ করুন, যেমন বাসের সময়সূচি খোঁজা, দোকানের stock-এর হিসাব বা বাংলা লেখার tool। তাহলে interview-এ বলার মতো একটি সত্যিকারের গল্প থাকবে।" },
            { title: "যে README পড়লে সব প্রশ্নের উত্তর মেলে", text: "যাঁরা প্রজেক্ট দেখেন, তাঁরা একটি repository-তে প্রায়ই মাত্র কয়েক মিনিট সময় দেন। তাই প্রথম লাইনেই লিখুন প্রজেক্টটি কী করে আর কার জন্য। তারপর লিখুন কীভাবে চালাতে হয়, কোন বড় সিদ্ধান্তগুলো নিয়েছেন আর তাতে কী পেলেন, কী ছাড়তে হলো (trade-off)। শেষে কী কী এখনো পারে না, তা-ও সৎভাবে লিখুন। সীমাবদ্ধতা মেনে নেওয়া দুর্বলতা নয়। এতে বোঝা যায়, আপনি বিচার করতে জানেন।" },
            { title: "একটি সিদ্ধান্তের গল্প বলুন", text: "Interview-এ প্রজেক্টের কথা STAR-এর মতো গুছিয়ে বলুন: Situation (কী অবস্থা ছিল), Task (কী করতে হতো), Action (আপনি কী করলেন, আর অন্যটি না নিয়ে এটিই কেন নিলেন) আর Result (কী বদলাল, পারলে সংখ্যা দিয়ে)। তিনটি গল্প তৈরি রাখুন: একটি নিজের খুঁজে পাওয়া bug নিয়ে, একটি নকশার সিদ্ধান্ত নিয়ে, আর একটি অন্যদের সঙ্গে কাজ করা নিয়ে। কোন কাজটি আপনি নিজে করেছেন, আর কোনটি সহকর্মী বা কোনো tool করেছে, পরিষ্কার করে বলুন।" }
        ],
        mistakes: ["কোনো ব্যাখ্যা ছাড়া অনেকগুলো অসম্পূর্ণ বা কপি করা প্রজেক্ট দেখানো।", "এমন README দেওয়া, যা পড়ে বোঝা যায় না প্রজেক্টটি কী করে বা কীভাবে চালাতে হয়।", "দলের কাজ বা AI-এর করা কাজকে পুরোটাই নিজের বলে চালানো।"],
        takeaways: ["অনেকগুলো দায়সারা প্রজেক্টের চেয়ে পরীক্ষা করা আর ভালো করে বোঝানো কয়েকটি শেষ করা প্রজেক্ট ভালো।", "সিদ্ধান্তগুলো কেন নিয়েছেন বুঝিয়ে বলুন। কী পারে না, আর কে কোন কাজ করেছে, তা নিয়ে সৎ থাকুন।"],
        questions: [
            { prompt: "প্রজেক্টের README-র প্রথম লাইনে কী থাকা উচিত?", options: ["ব্যবহার করা সব library-র তালিকা", "প্রজেক্টটি কী করে আর কার জন্য", "লেখকের পুরো CV"], explanation: "যিনি পড়ছেন, তাঁর আগে জানা দরকার এটি কী আর কেন বানানো। চালানোর নিয়ম আর বিস্তারিত পরে আসে।" },
            { prompt: "STAR-এর Action অংশে কী বলতে হয়?", options: ["আপনি কী করেছেন, আর কেন সেভাবে করেছেন", "প্রতিষ্ঠানের ইতিহাস", "শুধু শেষে পাওয়া grade"], explanation: "Action থেকে বোঝা যায় আপনি নিজে কী করেছেন আর কীভাবে ভেবেছেন। Interviewer এটিই জানতে চান।" }
        ],
        exercise: {
            title: "Portfolio-র জন্য একটি প্রজেক্ট তৈরি করুন",
            detail: "নিজের বানানো একটি প্রজেক্ট বেছে নিন। ক্লাসের প্রজেক্ট হলেও চলবে।\n\nধাপ ১ — একটি README লিখুন। তাতে থাকবে এক বাক্যে প্রজেক্টের কথা, কীভাবে চালাতে হয়, দুটি বড় সিদ্ধান্ত আর তাতে কী পেলেন ও কী ছাড়লেন, আর অন্তত দুটি সীমাবদ্ধতা, সৎভাবে লেখা।\nধাপ ২ — Repository-তে গোপন কিছু (.env ফাইল, password, API key) আছে কি না দেখুন, থাকলে সরিয়ে ফেলুন। কোনো আসল key আগে কখনো commit হয়ে থাকলে সেটি বাতিল করে নতুন key নিন।\nধাপ ৩ — প্রজেক্টের একটি bug বা সিদ্ধান্ত নিয়ে ৫–৮ বাক্যে একটি STAR গল্প লিখুন।\nধাপ ৪ — একজন বন্ধুকে বলুন শুধু README দেখে প্রজেক্টটি চালাতে। কোথায় কোথায় আটকে গেল, লিখে রাখুন।",
            proof: "আপনার README-র লেখা আর STAR গল্পটি এখানে পেস্ট করুন। ব্যক্তিগত repository-র link বা গোপন কিছু দেবেন না।"
        }
    },
    career_interviews: {
        title: "Technical interview-এর অনুশীলন",
        objectives: ["গুছিয়ে, মুখে বলতে বলতে একটি coding সমস্যার সমাধান করতে পারবেন।", "Interview চলার সময়ই time আর space complexity বলতে পারবেন, আর নিজের সমাধান পরীক্ষা করতে পারবেন।"],
        blocks: [
            { title: "যেকোনো coding প্রশ্নে যেভাবে এগোবেন", text: "সমাধান শেষ হলো কি না, interviewer শুধু তা দেখেন না। আপনি কীভাবে ভাবছেন, সেটিও দেখেন। তাই শুরুতে প্রশ্ন করে সমস্যাটি পরিষ্কার করে নিন, তারপর একটি সহজ সমাধান আর তার খরচ বলুন। এতে বোঝা যায় আপনি গুছিয়ে ভাবেন। আটকে গেলে বলুন কী চেষ্টা করছেন, আর একটি hint চান। চুপ করে থাকলে interviewer আপনার ভাবনার কিছুই জানতে পারেন না।" },
            { title: "উদাহরণ: এমন দুটি সংখ্যা, যাদের যোগফল target", text: "সহজ সমাধান (brute force) প্রতিটি জোড়া দেখে: সময় O(n²), বাড়তি জায়গা O(1)। আরও ভালো করতে হলে ভাবুন, এই সংখ্যাটির সঙ্গে যেটি যোগ করলে target হয়, সেটি কি আগেই দেখেছি? Hash map গড়ে O(1)-এ এর উত্তর দেয়, তাই পুরো কাজে সময় O(n) আর জায়গা O(n)। আগে খুঁজে তারপর insert করলে কোনো element নিজের সঙ্গে জোড়া হয় না। মুখে বলতে বলতে পরীক্ষা করুন: target 9 হলে {2, 7, 11, 15} দেয় {0, 1}; target 6 হলে {3, 3} দেয় {0, 1}; খালি vector দেয় {-1, -1}।" },
            { title: "নিজের কাজ আর system নকশা নিয়ে প্রশ্ন", text: "অনেক interview-এ “একটি কঠিন bug-এর কথা বলুন” বা “একটি URL shortener কীভাবে বানাবেন?”-এর মতো প্রশ্নও আসে। নিজের কাজ নিয়ে প্রশ্ন হলে একটি STAR গল্প বলুন। নকশার প্রশ্নে আগে জেনে নিন কী কী করতে হবে আর কতজন ব্যবহার করবে। তারপর বড় অংশগুলো (client, API, database, cache) এঁকে দেখান, আর কোনটির সুবিধা-অসুবিধা কী বলুন। ঘড়ি ধরে অনুশীলন করুন, পারলে একজন বন্ধুকে interviewer বানিয়ে। শেষে ভাবুন, পরেরবার কোন কথাটি আরও ভালো করে বলতেন।" }
        ],
        mistakes: ["Input কত বড় হতে পারে আর বিশেষ অবস্থাগুলো কী, না জেনেই কোড লেখা শুরু করা।", "ভাবার সময় চুপ করে থাকা। তখন interviewer বুঝতে পারেন না আপনি কীভাবে এগোচ্ছেন।", "একটি উদাহরণও হাতে মিলিয়ে না দেখে, complexity না বলে কাজ শেষ বলে দেওয়া।"],
        takeaways: ["প্রশ্ন করে পরিষ্কার হোন, সহজ সমাধান বলুন, সেটি ভালো করুন, কোড লিখুন, তারপর পরীক্ষা করে complexity বলুন। সবটাই মুখে বলতে বলতে।", "যে data structure নিচ্ছেন, তাতে কতটা সময় আর জায়গা লাগে, জেনে রাখুন।"],
        questions: [
            { prompt: "twoSum-এ v[i] insert করার আগে target - v[i] খোঁজা হয় কেন?", options: ["কারণ খোঁজার চেয়ে insert ধীর", "যাতে কোনো element নিজের সঙ্গে জোড়া না হয়", "কারণ unordered_map key সাজিয়ে রাখে"], explanation: "আগে v[i] insert করলে, target যখন 2 * v[i], তখন element-টি নিজের সঙ্গেই মিলে যেত। আগে খুঁজলে শুধু আগের element-গুলোই পাওয়া যায়।" },
            { prompt: "Hash map দিয়ে twoSum করলে time আর space complexity কত?", options: ["সময় O(n²), জায়গা O(1)", "সময় O(n log n), জায়গা O(1)", "গড়ে সময় O(n), জায়গা O(n)"], explanation: "প্রতিটি element একবার খোঁজা আর একবার insert করা হয়, দুটিই গড়ে O(1)। আর map-এ সবচেয়ে বেশি n টি জিনিস থাকতে পারে।" }
        ],
        exercise: {
            title: "Mock interview: প্রথম যে অক্ষর আবার আসে",
            detail: "সত্যিকারের interview ভেবে সমাধান করুন, আর কীভাবে ভাবছেন তা comment-এ লিখুন।\nসমস্যা: একটি string-এ যে অক্ষরটি সবার আগে দ্বিতীয়বার আসে, সেটি ফেরত দিন। কোনো অক্ষর দুবার না এলে '\\0' দিন। উদাহরণ: \"swiss\" → 's', কারণ বাঁ থেকে পড়তে গেলে index 3-এর 's'-ই প্রথম অক্ষর, যা আগেও এসেছে।\n\nধাপ ১ — সমস্যাটি পরিষ্কার করতে কী কী জিজ্ঞেস করতেন, আর দুটি বিশেষ অবস্থা (edge case) লিখুন।\nধাপ ২ — একটি সহজ brute-force সমাধান আর তার complexity লিখুন।\nধাপ ৩ — একটি set বা 256 ঘরের bool array দিয়ে C++-এ O(n) সমাধান লিখুন।\nধাপ ৪ — পরীক্ষা করুন: \"swiss\" → 's', \"abc\" → '\\0', \"\" → '\\0' আর \"abba\" → 'b'। শেষে time আর space complexity লিখুন।",
            proof: "আপনার comment, C++ কোড, পরীক্ষা আর complexity-র হিসাব এখানে পেস্ট করুন।"
        }
    },
    rest_api_basics: {
        title: "REST API-র শুরু: নকশা করা, বানানো আর যাচাই",
        objectives: ["ছোট একটি app-এর জন্য পরিষ্কার REST endpoint সাজাতে পারবেন: resource, method আর status code।", "এমন ছোট API বানাতে পারবেন, যা input যাচাই করে। সেটি কীভাবে নিরাপদ রাখা যায়, তা-ও বলতে পারবেন।"],
        blocks: [
            { title: "URL-এ কাজের নাম নয়, জিনিসের নাম দিন", text: "API হলো একটি চুক্তি, যা মেনে একটি প্রোগ্রাম আরেকটিকে ব্যবহার করে। REST ধাঁচের API-তে URL একটি জিনিসের নাম বলে (একে বলে resource, নামটি সাধারণত বহুবচন), আর সেটি নিয়ে কী করতে হবে তা বলে HTTP method। তাই /deleteCourse?id=7-এর চেয়ে DELETE দিয়ে /courses/7 লেখা বেশি পরিষ্কার। উত্তরে থাকে একটি status code, আর সাধারণত JSON। সব জায়গায় নাম আর error-এর গঠন একই রকম রাখুন, তাহলে অন্য developer না দেখেই বুঝবেন পরের endpoint-টি কেমন হবে।" },
            { title: "ছোট একটি API, নিজে চালিয়ে দেখুন", text: "এই server-এ শুধু Node.js আছে, কোনো framework নেই। কোডটি JavaScript-এ, তবে Java, Python বা C#-এও ধাপগুলো একই: method আর path মেলানো, body পড়া, যাচাই করা, কাজ করা, তারপর উত্তর দেওয়া। খেয়াল করুন, ভুল input এলে 400 যায়, আর কিছুই জমা হয় না। তালিকাটি থাকে memory-তে, তাই server বন্ধ করে আবার চালালে নতুন কোর্সগুলো আর থাকে না। আসল API data রাখে database-এ। এটি শেখার জন্য বানানো। সবার জন্য খোলা API-তে body কত বড় হতে পারবে, তারও একটি সীমা দেওয়া থাকে।" },
            { title: "API নিরাপদ রাখুন", text: "Client যা পাঠায়, চোখ বুজে তা বিশ্বাস করবেন না। Browser-এর যাচাই ব্যবহারকারীর সুবিধার জন্য। কিন্তু যে কেউ browser ছাড়াই সরাসরি API call করতে পারে, তাই server-কে আবার যাচাই করতে হয়। Database-এ মান পাঠান parameter হিসেবে। SQL লেখার সঙ্গে জোড়া দিলে SQL injection হতে পারে। দেখুন কে call করছে (জানা না গেলে 401), আর তার এই কাজের অনুমতি আছে কি না (না থাকলে 403)। Server-এ কোনো ভুল হলে বিস্তারিত নিজেদের log-এ রাখুন। বাইরে পাঠান সহজ একটি 500 বার্তা, যাতে password, ফাইলের path বা SQL থাকবে না।" }
        ],
        mistakes: ["ভেতরে error বার্তা দিয়েও 200 পাঠানো। তখন অন্য প্রোগ্রাম ভাবে কাজটি হয়ে গেছে।", "শুধু browser-এ input যাচাই করা, আর server-এ যা আসে তা-ই মেনে নেওয়া।", "Parameter ব্যবহার না করে লেখা জোড়া দিয়ে SQL বানানো।"],
        takeaways: ["URL বলে কোন জিনিস, method বলে কী করতে হবে, আর status code বলে ফল কী হলো।", "Server প্রতিটি request-এ তিনটি জিনিস দেখে: input ঠিক আছে কি না, কে call করছে, আর তার অনুমতি আছে কি না।"],
        questions: [
            { prompt: "Client খালি title দিয়ে POST /courses পাঠাল। কোন উত্তরটি সবচেয়ে ভালো?", options: ["200, সঙ্গে একটি খালি কোর্স", "400, সঙ্গে পরিষ্কার একটি বার্তা, আর কিছু জমা না করা", "500, কারণ server আর এগোতে পারেনি"], explanation: "Request-টিই ঠিক নয়, তাই ভুলটি client-এর। 500 দিলে মনে হবে server নষ্ট, যা সত্যি নয়।" },
            { prompt: "৭ নম্বর কোর্স মুছতে REST ধাঁচের API-তে কোন request সবচেয়ে মানানসই?", options: ["DELETE /courses/7", "GET /deleteCourse?id=7", "POST /courses/remove-now"], explanation: "URL বলে কোন জিনিস, আর DELETE বলে কী করতে হবে। GET দিয়ে data বদলানো উচিত নয়, কারণ cache বা link preview সেটি আবার চালিয়ে দিতে পারে।" }
        ],
        exercise: {
            title: "কোর্সের API-তে নতুন কিছু যোগ করুন",
            detail: "Node.js লাগবে। Windows-এ Command Prompt, আর macOS বা Linux-এ terminal ব্যবহার করুন।\n\nধাপ ১ — এই lesson-এর server-টি server.mjs নামে রাখুন আর node server.mjs চালান। আরেকটি window-তে চালান curl -i localhost:3000/courses।\nধাপ ২ — curl -i -X POST localhost:3000/courses -d \"{\\\"title\\\":\\\"Git\\\"}\" দিয়ে একটি কোর্স তৈরি করুন, আর 201 এলো কি না দেখুন।\nধাপ ৩ — GET /courses/{id} যোগ করুন। এটি ওই কোর্সটি ফেরত দেবে, আর id না থাকলে 404 দেবে।\nধাপ ৪ — চারটি ভুল অবস্থা পরীক্ষা করুন: title খালি, লেখাটি JSON নয়, এমন id যা নেই, আর এমন path যা নেই। প্রতিটিতে কোন status code আসার কথা ছিল আর কোনটি এলো, লিখুন।",
            proof: "আপনার নতুন কোড আর status code-সহ curl command-গুলো এখানে পেস্ট করুন। সঙ্গে এক বাক্যে লিখুন, সত্যিকারের ব্যবহারকারীর হাতে দেওয়ার আগে এই API-তে আর কী যোগ করতেন।"
        }
    },
    os_basics: {
        title: "Operating system-এর শুরু: process, thread আর memory",
        objectives: ["Process আর thread-এর তফাত বলতে পারবেন, আর কোনটি কখন লাগে তা-ও।", "Race condition আর deadlock কী, আর stack ও heap memory-র তফাত কোথায়, বুঝিয়ে বলতে পারবেন।"],
        blocks: [
            { title: "Process আর thread", text: "Processor-এ core থাকে অল্প কয়েকটি, অথচ operating system চালায় অনেক প্রোগ্রাম। সে একটি core-এ অল্প সময় একটি thread চালায়, তারপর আরেকটিতে যায়। এই বদলকে বলে context switch। চলতে থাকা একটি প্রোগ্রামকে বলে process। প্রতিটি process-এর নিজের memory আছে, তাই একটি crash করলে সাধারণত অন্যটির ক্ষতি হয় না। Thread চলে একটি process-এর ভেতরে, আর সেই process-এর সব thread একই memory ব্যবহার করে। এতে data দেওয়া-নেওয়া সহজ আর দ্রুত, কিন্তু এক thread অন্যটির data এলোমেলোও করে দিতে পারে।" },
            { title: "Race condition, lock আর deadlock", text: "++counter দেখতে একটি কাজ, আসলে তিনটি ধাপ: পড়া, এক যোগ করা, লেখা। Lock না থাকলে দুটি thread একই পুরোনো মান পড়ে ফেলতে পারে, আর তখন একটি যোগ হারিয়ে যায়। একে বলে race condition, কারণ ফল নির্ভর করে কে কখন চলল তার ওপর। C++-এ lock ছাড়া এভাবে লিখলে undefined behavior হয়। Lock (mutex) একবারে একটি thread-কে ঢুকতে দেয়। তবে lock-এরও ঝুঁকি আছে। ধরুন thread A-র হাতে lock 1, সে চায় lock 2। আর thread B-র হাতে lock 2, সে চায় lock 1। তখন দুজনই চিরকাল অপেক্ষা করবে, একে বলে deadlock। সব জায়গায় একই ক্রমে lock নিলে এমন হয় না।" },
            { title: "Stack, heap আর virtual memory", text: "প্রতিটি thread-এর একটি stack থাকে, সেখানে থাকে function call আর local variable। এটি দ্রুত কিন্তু ছোট, তাই recursion না থামলে stack ভরে যায়। একে বলে stack overflow। Heap-এ থাকে এমন data, যা কত বড় হবে বা কতক্ষণ থাকবে তা প্রোগ্রাম চলার সময় ঠিক হয়। যে memory নেওয়ার পরে আর ছাড়া হয় না, তাকে বলে leak। প্রোগ্রাম সরাসরি আসল memory-র address ব্যবহার করে না। Operating system আর processor প্রতিটি process-কে তার নিজের virtual address দেয়। Memory-কে page নামের সমান মাপের টুকরায় ভাগ করে সেই address আসল memory-র সঙ্গে মেলানো হয়। এভাবেই process-গুলো আলাদা থাকে।" }
        ],
        mistakes: ["Thread আর process-কে একই জিনিস ভাবা।", "কয়েকবার ঠিক চলেছে বলে lock ছাড়াই কয়েকটি thread-কে একই data ব্যবহার করতে দেওয়া।", "একেক function-এ একেক ক্রমে দুটি lock নেওয়া।"],
        takeaways: ["প্রতিটি process-এর memory আলাদা, আর একই process-এর সব thread একই memory ব্যবহার করে।", "যে data কয়েকটি thread ব্যবহার করে, সেটি lock দিয়ে বাঁচান। আর একাধিক lock লাগলে সব সময় একই ক্রমে নিন।"],
        questions: [
            { prompt: "দুটি thread lock ছাড়া একই bank balance বদলায়, আর মাঝে মাঝে টাকা উধাও হয়ে যায়। একে কী বলে?", options: ["Stack overflow", "Race condition", "Context switch"], explanation: "দুটি thread একই পুরোনো balance পড়ে ফেলতে পারে, তখন একটি বদল হারিয়ে যায়। কখন এমন হবে, তা নির্ভর করে কে কখন চলল তার ওপর।" },
            { prompt: "একটি প্রোগ্রাম crash করলেও অন্যগুলো সাধারণত চলতে থাকে কেন?", options: ["সব প্রোগ্রাম মিলে একটি stack ব্যবহার করে", "দ্বিতীয় প্রোগ্রামে thread বেশি", "প্রতিটি process-এর নিজের আলাদা memory আছে"], explanation: "Operating system প্রতিটি process-এর memory আলাদা রাখে। তাই একটি process সাধারণত আরেকটির ক্ষতি করতে পারে না।" }
        ],
        exercise: {
            title: "টিকিট কাউন্টার নিরাপদ করুন",
            detail: "দুটি কাউন্টার একই শো-র টিকিট বিক্রি করে। C++-এ লিখুন, আর g++ -std=c++17 -pthread tickets.cpp দিয়ে compile করুন।\n\nধাপ ১ — int tickets = 1000 দিয়ে শুরু করুন। sell() নামে একটি function লিখুন, যার loop ৬০০ বার চলে, আর tickets শূন্যের বেশি থাকলেই শুধু ১ কমায়।\nধাপ ২ — একটি std::mutex দিয়ে টিকিট আছে কি না দেখা আর কমানো, দুটি কাজই একসঙ্গে বাঁচান। শুধু কমানোর জায়গায় lock দিলে কেন হয় না, comment-এ লিখুন।\nধাপ ৩ — দুটি thread-এ sell() চালান, দুটিকেই join করুন, তারপর কত টিকিট বাকি print করুন। দুটি thread মিলে ১২০০ বার বিক্রির চেষ্টা করে, তাই উত্তর হতে হবে 0, কখনো ঋণাত্মক নয়।\nধাপ ৪ — দুটি lock নিয়ে deadlock হতে পারে, এমন একটি উদাহরণ comment-এ লিখুন, আর তা কীভাবে ঠেকাবেন বলুন।",
            proof: "আপনার C++ কোড, তিনবার চালানোর output আর comment দুটি এখানে পেস্ট করুন।"
        }
    },
    cpp_recursion: {
        title: "Recursion: যে function নিজেকে call করে",
        objectives: ["Base case আর তার দিকে এগোনোর ধাপসহ একটি recursive function লিখতে পারবেন।", "কাগজে call-গুলো ধরে ধরে দেখতে পারবেন, আর কখন loop-ই ভালো তা বলতে পারবেন।"],
        blocks: [
            { title: "একটি base case, আর একই সমস্যার ছোট রূপ", text: "Recursive function একটি সমস্যা সমাধান করতে গিয়ে নিজেকেই call করে, তবে একই সমস্যার ছোট একটি রূপ দিয়ে। এর দুটি অংশ লাগে। Base case হলো সবচেয়ে ছোট সমস্যা, যার উত্তর আর কোনো call ছাড়াই সরাসরি দেওয়া যায়। আর recursive ধাপ সমস্যাটিকে একটু ছোট করে, তাই call-গুলো ধীরে ধীরে base case-এর দিকে যায়। এই দুটির যেকোনো একটি ভুল হলে call আর থামে না।" },
            { title: "Call-গুলো ধরে ধরে দেখুন", text: "প্রতিটি call অপেক্ষা করে তার ভেতরের call-টি উত্তর নিয়ে ফেরা পর্যন্ত। অপেক্ষায় থাকা প্রতিটি call-এর parameter তখন stack-এ থাকে। তারপর উত্তরগুলো উল্টো দিক থেকে ফিরে আসে। ভুল খুঁজে পাওয়ার সবচেয়ে সহজ উপায় হলো এই সিঁড়িটি এঁকে ফেলা। Interview-এও প্রায়ই মুখে বলে এটি করতে বলে। খুব গভীর recursion অনেক stack memory নেয়, তাতে প্রোগ্রাম crash করতে পারে।" },
            { title: "কখন recursion-ই মানায়", text: "সংখ্যার তালিকা যোগ করার মতো সোজা কাজে loop ব্যবহার করুন। আর data-র ভেতরে যখন তার নিজেরই ছোট রূপ থাকে, তখন recursion দিয়ে কোড পরিষ্কার হয়। যেমন একটি tree-র বাঁয়ে আর ডানে আরও tree থাকে, folder-এর ভেতরে আরও folder থাকে। Merge sort, depth-first search আর dynamic programming-ও এর ওপর দাঁড়িয়ে। এগুলো এই সিলেবাসে পরে আসবে।" }
        ],
        mistakes: ["Base case না লেখা, বা এমন base case লেখা যেখানে কিছু input কখনো পৌঁছায় না। যেমন n ঋণাত্মক হতে পারে, অথচ দেখা হচ্ছে শুধু n == 0।", "একই মান দিয়ে আবার call করা। তখন সমস্যাটি আর ছোট হয় না।", "খুব লম্বা কিন্তু সোজা গণনায় recursion ব্যবহার করা। সেখানে loop বেশি নিরাপদ।"],
        takeaways: ["প্রতিটি recursive function-এ একটি base case লাগে, আর তার দিকে এগোনোর একটি ধাপ লাগে।", "কোড চালানোর আগে 0, 1 আর 3-এর মতো ছোট input নিয়ে কাগজে মিলিয়ে দেখুন।"],
        questions: [
            { prompt: "n == 0 হলে f(n) দেয় 1, নইলে দেয় n * f(n - 1)। তাহলে f(3) কত?", options: ["3", "6", "এটি কখনো থামে না"], explanation: "f(3) = 3 * 2 * 1 * f(0) = 6। এই function factorial বের করে।" },
            { prompt: "একটি recursive function 5 দিলে ঠিক চলে, কিন্তু -1 দিলে crash করে। কারণটি খুব সম্ভবত কী?", options: ["ঋণাত্মক সংখ্যা দিলে base case-এ কখনো পৌঁছায় না", "Recursion int ফেরত দিতে পারে না", "Compiler function-টি মুছে দিয়েছে"], explanation: "Base case যদি শুধু n == 0 দেখে, তাহলে -1 থেকে -2, -3 হতেই থাকে, আর একসময় stack ভরে যায়।" }
        ],
        exercise: {
            title: "তিনটি ধাপে recursion-এর অনুশীলন",
            detail: "C++-এ প্রতিটি function loop ছাড়া লিখুন।\n\nধাপ ১ — exp >= 0 ধরে power(base, exp) লিখুন। পরীক্ষা করুন: power(2, 5) দেবে 32 আর power(7, 0) দেবে 1।\nধাপ ২ — isPalindrome(text, left, right) লিখুন। এটি দুই প্রান্তের অক্ষর মিলিয়ে ভেতরের দিকে এগোবে। \"level\" (true), \"hello\" (false) আর \"\" (true) দিয়ে পরীক্ষা করুন।\nধাপ ৩ — power(2, 3)-এর call-গুলো comment-এ সিঁড়ির মতো করে আঁকুন।\nধাপ ৪ — সত্যিকারের কাজে দুটির কোনটি loop দিয়ে লিখতেন আর কেন, এক বাক্যে বলুন।",
            proof: "আপনার C++ কোড, পরীক্ষার output, সিঁড়ির ছবি আর শেষের বাক্যটি এখানে পেস্ট করুন।"
        }
    },
    cpp_inheritance: {
        title: "Inheritance আর polymorphism",
        objectives: ["Base class আর virtual function দিয়ে একই কোডকে অনেক type-এর সঙ্গে কাজ করাতে পারবেন।", "একটি উদাহরণ দিয়ে encapsulation, inheritance, polymorphism আর abstraction বুঝিয়ে বলতে পারবেন।"],
        blocks: [
            { title: "একটি interface, অনেক type", text: "Payment বলে একটি payment কী করতে পারে, কিন্তু কীভাবে করে তা বলে না। যে function-এ virtual আর = 0 লেখা থাকে, সাধারণত তার body এখানে থাকে না। তাই Payment হলো abstract, শুধু Payment-এর কোনো object বানানো যায় না। CardPayment আর WalletPayment তার থেকে inherit করে, আর দুটিই নিজের মতো করে pay লেখে। override লিখলে compiler দেখে নেয়, function-টি সত্যিই base class-এর কোনো virtual function-এর সঙ্গে মেলে কি না।" },
            { title: "Polymorphism কাজে লাগানো", text: "Loop-টি শুধু Payment type চেনে, তবু প্রতিটি object-এর নিজের pay-টিই চলে। প্রোগ্রাম চলার সময় object-টি আসলে কোন type-এর, তা দেখে এটি ঠিক হয়। একে বলে runtime polymorphism। কাল আরেক ধরনের payment যোগ করলেও এই loop বদলাতে হবে না। আর Payment pointer দিয়ে object মুছলে সেটি যেন ঠিকভাবে পরিষ্কার হয়, সেই কাজ করে virtual destructor।" },
            { title: "চারটি ধারণা, আর একটি সতর্কতা", text: "\"B হলো এক ধরনের A\" কথাটি সব সময় সত্যি হলেই inheritance ব্যবহার করুন। যেমন wallet payment এক ধরনের payment। কিন্তু গাড়ি তো engine নয়, গাড়ির একটি engine আছে। তাই Car-এর ভেতরে একটি Engine object রাখুন। একে বলে composition, আর পরে এটি বদলানো বেশির ভাগ সময় সহজ হয়। Class-এর নিচে class, তার নিচে আবার class, এভাবে লম্বা করলে কোড বোঝা কঠিন হয়। তাই ছোট রাখুন।" }
        ],
        mistakes: ["Base function-এ virtual না লেখা। তখন base pointer দিয়ে call করলে base-এর function-টিই চলে।", "Base class-এ virtual destructor না রেখে base pointer দিয়ে object মুছে ফেলা।", "\"এক ধরনের\" কথাটি সত্যি নয়, তবু শুধু কোড আবার ব্যবহার করতে inheritance নেওয়া।"],
        takeaways: ["Virtual function থাকলে একই কোড অনেক type-এর সঙ্গে কাজ করতে পারে।", "আগে composition-এর কথা ভাবুন। সত্যিই \"এক ধরনের\" হলে তবেই inheritance নিন।"],
        questions: [
            { prompt: "একটি Payment pointer একটি WalletPayment-কে দেখাচ্ছে। pay() virtual, আর WalletPayment-এ override করা। কোন pay() চলবে?", options: ["Payment-এরটি", "দুটিই, একটির পর আরেকটি", "WalletPayment-এরটি"], explanation: "Virtual function call করলে object-টি আসলে কোন type-এর, তা দেখা হয়। Pointer কোন type-এর, তা দেখা হয় না।" },
            { prompt: "কোন জোড়ায় inheritance মানায়?", options: ["Circle এক ধরনের Shape", "Car এক ধরনের Engine", "Student এক ধরনের Address"], explanation: "যেখানে একটি shape লাগে, সেখানে circle দেওয়া যায়। কিন্তু গাড়ির একটি engine আছে, আর student-এর একটি address আছে, তাই ওগুলো composition।" }
        ],
        exercise: {
            title: "কয়েকটি আকৃতির ক্ষেত্রফল বের করুন",
            detail: "C++-এ লিখুন, আর g++ -std=c++17 দিয়ে compile করুন।\n\nধাপ ১ — Shape নামে একটি abstract class বানান, তাতে থাকবে virtual destructor আর double area() const = 0।\nধাপ ২ — Rectangle আর Circle যোগ করুন। দুটিই নিজের মাপ private রাখবে আর area() override করবে।\nধাপ ৩ — দুটিকেই একটি std::vector<std::unique_ptr<Shape>>-এ রেখে এক loop-এ ক্ষেত্রফল যোগ করুন। ৩ × ৪ আয়তক্ষেত্র আর ১ ব্যাসার্ধের বৃত্ত মিলে হবে প্রায় 15.14।\nধাপ ৪ — Loop-এ হাত না দিয়ে Triangle যোগ করুন। চারটি ধারণা আপনার কোডের কোথায় কোথায় আছে, comment-এ লিখুন।",
            proof: "আপনার C++ কোড, output আর comment এখানে পেস্ট করুন।"
        }
    },
    dsa_stack_dfs: {
        title: "Stack আর depth-first search",
        objectives: ["যে সমস্যায় শেষে ঢোকা জিনিসটি আগে বের হয়, সেখানে stack ব্যবহার করতে পারবেন।", "Depth-first search দিয়ে graph ঘুরতে পারবেন, আর কখন DFS আর কখন BFS লাগবে তা ঠিক করতে পারবেন।"],
        blocks: [
            { title: "Stack: যে শেষে ঢোকে, সে আগে বের হয়", text: "Stack হলো প্লেটের স্তূপের মতো: ওপরে রাখেন, আবার ওপর থেকেই নেন। push, top আর pop, প্রতিটিতে সময় O(1)। যে কাজে সবার শেষে শুরু করা জিনিসটি আগে শেষ করতে হয়, সেখানে এটি মানায়। যেমন bracket মেলানো, undo বোতাম বা browser-এর Back বোতাম। top বা pop call করার আগে সব সময় দেখে নিন stack খালি কি না।" },
            { title: "Depth-first search", text: "Depth-first search একটি পথ ধরে যত দূর পারে যায়, তারপর পিছিয়ে এসে অন্য পথ ধরে। অনেকটা গোলকধাঁধায় হাঁটার মতো। Function call-গুলো নিজেরাই একটি stack বানায়, তাই পিছিয়ে আসার কাজটি recursion-ই করে দেয়। seen তালিকা থাকায় একই জায়গায় বারবার ঘুরতে হয় না। Adjacency list থাকলে সময় লাগে O(V + E)। যে node-এ এখনো যাওয়া হয়নি, countGroups সেখান থেকে নতুন করে search শুরু করে। তাই কয়টি আলাদা দল আছে, তা গোনা হয়ে যায়।" },
            { title: "DFS নেবেন, নাকি BFS?", text: "BFS একটি queue নিয়ে কাছ থেকে দূরে স্তরে স্তরে এগোয়, তাই সবচেয়ে কম ধাপের পথটি পায়। DFS একটি stack নিয়ে আগে গভীরে যায়, তাই graph-টির গঠন কেমন, এমন প্রশ্নে মানায়: কোনো cycle আছে কি না, বা কোন কাজের পরে কোনটি। রাস্তাগুলোর দৈর্ঘ্য আলাদা হলে এদের কোনোটিই সবচেয়ে কম দূরত্ব দেয় না। তখন লাগে Dijkstra-র algorithm। এই মডিউলের জন্য আমাদের বেছে দেওয়া কোর্সে এরপর সেটি শিখুন।" }
        ],
        mistakes: ["Stack খালি, তবু top() বা pop() call করা।", "প্রতিবেশীদের দেখার আগে node-টিকে seen না করা। তখন cycle থাকলে search আর শেষ হয় না।", "DFS-এ প্রথম যে পথ পাওয়া গেল, তাকেই সবচেয়ে ছোট পথ ভাবা।"],
        takeaways: ["সবচেয়ে নতুন জিনিসটি নিয়ে আগে কাজ করতে হলে stack ব্যবহার করুন।", "Graph-এর গঠন জানতে DFS, আর সবচেয়ে কম ধাপ জানতে BFS।"],
        questions: [
            { prompt: "Undo বোতামের জন্য কোন data structure সবচেয়ে মানানসই?", options: ["Queue", "Stack", "সাজানো array"], explanation: "Undo সবার আগে ফেরায় সবচেয়ে নতুন কাজটি, আর stack-ও সবচেয়ে নতুন জিনিসটিই আগে দেয়।" },
            { prompt: "বন্ধুদের একটি network-এ কোনো weight নেই। দুজনের মধ্যে সবচেয়ে কম কত ধাপ, তা কোন search বের করে?", options: ["DFS", "দুটিই সবসময় একই পথ দেয়", "BFS"], explanation: "BFS কাছের মানুষদের আগে দেখে, তারপর দূরের। DFS কারও কাছে লম্বা পথ ঘুরেও আগে পৌঁছে যেতে পারে।" }
        ],
        exercise: {
            title: "বন্ধুদের কয়টি দল, গুনুন",
            detail: "ছয়জন শিক্ষার্থীর নম্বর 0 থেকে 5। বন্ধু হলো 0-1, 1-2 আর 3-4। 5 নম্বরের এখনো কোনো বন্ধু নেই।\n\nধাপ ১ — C++-এ adjacency list বানান। বন্ধুত্ব দুই দিকেরই, তাই প্রতিটি জোড়া দুবার যোগ করুন।\nধাপ ২ — DFS দিয়ে countGroups লিখুন। উত্তর হতে হবে 3।\nধাপ ৩ — 2-3 বন্ধুত্ব যোগ করুন, আর দেখুন উত্তর 2 হয় কি না।\nধাপ ৪ — Recursion-এর বদলে std::stack<int> দিয়ে dfs আবার লিখুন, আর দেখুন উত্তর একই থাকে কি না। Time complexity লিখুন।",
            proof: "আপনার C++ কোড, দুটি output আর complexity এখানে পেস্ট করুন।"
        }
    },
    dsa_dynamic: {
        title: "ধাপে ধাপে dynamic programming",
        objectives: ["একই ছোট সমস্যা বারবার আসছে কি না, দেখে চিনতে পারবেন।", "State, নিয়ম আর শুরুর মান ঠিক করে dynamic programming-এর table বানাতে পারবেন।"],
        blocks: [
            { title: "একই হিসাব দুবার করবেন না", text: "সাধারণ recursion দিয়ে Fibonacci বের করলে একই হিসাব বারবার হয়, তাই সময় খুব দ্রুত (exponential হারে) বাড়ে। প্রথমবারই প্রতিটি উত্তর জমা রাখলে 0 থেকে n পর্যন্ত প্রতিটি হিসাব একবারই হয়, আর সময় লাগে O(n)। Dynamic programming (DP) মানে এটিই: ছোট সমস্যার উত্তর জমা রেখে আবার কাজে লাগানো। Recursion-এর ভেতরে উত্তর জমা রাখলে তাকে বলে memoization।" },
            { title: "State, নিয়ম আর শুরু", text: "কোড লেখার আগে তিনটি প্রশ্নের উত্তর দিন। State: table-এর একটি ঘরে কী থাকে? এখানে best[a] মানে a টাকা বানাতে সবচেয়ে কম কয়টি কয়েন লাগে। নিয়ম: একটি ঘরের মান ছোট ঘরগুলো থেকে কীভাবে আসে? প্রতিটি কয়েন c নিয়ে best[a - c] + 1 দেখুন, আর সবচেয়ে ছোটটি নিন। শুরু: কোন ঘরের মান আগে থেকেই জানা? best[0] হলো 0। এরপর ছোট থেকে বড় দিকে table ভরুন। সময় O(amount × কয়েনের ধরন)।" },
            { title: "সব সময় সবচেয়ে বড় কয়েনটি আগে নিলেই তো হয়?", text: "প্রতিবার সামনে যেটি সবচেয়ে ভালো মনে হয় সেটি নেওয়াকে বলে greedy পদ্ধতি। এটি দ্রুত, কিন্তু ভুল হতে পারে, যেমন এই উদাহরণে হয়েছে। Dynamic programming সব পথ মিলিয়ে দেখে, তাই সেরা উত্তরটিই পায়। প্রশ্নে যদি সবচেয়ে কম, সবচেয়ে বেশি বা কতভাবে করা যায় জানতে চায়, আর একই ছোট প্রশ্ন বারবার আসে, তখন DP-র কথা ভাবুন।" }
        ],
        mistakes: ["Table-এর একটি ঘরে কী থাকে, এক বাক্যে বলতে না পেরেই কোড লেখা শুরু করা।", "ছোট একটি উদাহরণে ভুল হয় কি না না দেখেই greedy পদ্ধতি নিয়ে নেওয়া।", "কোনো উত্তরই নেই, এমন অবস্থার কথা ভুলে যাওয়া। যেমন শুধু ২ টাকার কয়েন দিয়ে ৩ টাকা।"],
        takeaways: ["DP = state + নিয়ম + শুরুর মান, আর table ভরা হয় ছোট থেকে বড় দিকে।", "কোড বিশ্বাস করার আগে ছোট input নিয়ে table-টি হাতে মিলিয়ে দেখুন।"],
        questions: [
            { prompt: "সমস্যাটি কেমন হলে dynamic programming কাজে লাগে?", options: ["Input আগে থেকেই সাজানো থাকলে", "একই ছোট সমস্যা বারবার এলে", "প্রোগ্রামে দুটি thread লাগলে"], explanation: "DP প্রতিটি ছোট সমস্যার উত্তর জমা রাখে, পরে আবার হিসাব না করে সেটিই কাজে লাগায়। তাই সময় বাঁচে।" },
            { prompt: "1, 3 ও 4 টাকার কয়েন দিয়ে 6 টাকা বানাতে সবচেয়ে কম কয়টি কয়েন লাগে?", options: ["2", "3", "6"], explanation: "3 + 3 নিলে লাগে দুটি কয়েন। আগে 4 নিলে হয় 4 + 1 + 1, মানে তিনটি।" }
        ],
        exercise: {
            title: "কোন কোন সন্ধ্যায় পড়তে যাবেন, ঠিক করুন",
            detail: "প্রতি সন্ধ্যায় একটি পড়ার session আছে, আর প্রতিটির কিছু point আছে। কিন্তু বিশ্রাম লাগে, তাই পরপর দুই সন্ধ্যায় যাওয়া যাবে না। সব মিলিয়ে সবচেয়ে বেশি কত point পাওয়া যায়, বের করুন। উদাহরণ: {3, 10, 4, 8} হলে 18, মানে 10 + 8।\n\nধাপ ১ — State এক বাক্যে লিখুন, যেমন \"best[i] হলো প্রথম i সন্ধ্যা থেকে সবচেয়ে বেশি যত point পাওয়া যায়\"।\nধাপ ২ — নিয়ম লিখুন: হয় i নম্বর সন্ধ্যা বাদ দিন, নয়তো সেটি নিয়ে দুই সন্ধ্যা আগের সেরা মোটের সঙ্গে যোগ করুন।\nধাপ ৩ — C++-এ লিখুন। পরীক্ষা করুন {3, 10, 4, 8} (18), {5, 1, 1, 5} (10), {7} (7) আর {} (0)।\nধাপ ৪ — সময় আর memory কত লাগে লিখুন। পুরো table না রেখে শুধু দুটি variable দিয়ে কীভাবে কাজ চলে, বুঝিয়ে লিখুন।",
            proof: "আপনার state, নিয়ম, C++ কোড, পরীক্ষার output আর ব্যাখ্যা এখানে পেস্ট করুন।"
        }
    },
    math_basics: {
        title: "Programmer-দের জন্য discrete maths",
        objectives: ["Logic দিয়ে শর্ত সহজ করতে পারবেন, আর প্রোগ্রামকে কয়টি অবস্থা সামলাতে হবে গুনে বলতে পারবেন।", "Remainder operator ঠিকভাবে ব্যবহার করতে পারবেন, আর যোগফল দেখে বুঝবেন algorithm-এর সময় কত দ্রুত বাড়ে।"],
        blocks: [
            { title: "Logic: শর্তগুলো সহজ করুন", text: "প্রতিটি if আসলে ছোট একটি logic। ওপরের নিয়ম দুটিকে বলে De Morgan-এর সূত্র। Bracket-এর সামনের \"not\" পড়তে গুলিয়ে যায়, এই নিয়মে সেটি সরানো যায়। খেয়াল করুন, \"and\" তখন \"or\" হয়ে যায়। কোনো শর্ত পড়ে বুঝতে কষ্ট হলে true আর false-এর সব অবস্থা দিয়ে একটি ছক বানান। তিনটি শর্ত থাকলে 2 × 2 × 2 = 8টি অবস্থা হয়, আর সেটিই আপনার test-এর ভালো একটি তালিকা।" },
            { title: "গণনা: মোট কয়টি অবস্থা?", text: "সহজ সমাধানটি যথেষ্ট দ্রুত হবে কি না, গুনে দেখলে তা কোড লেখার আগেই জানা যায়। দুটি nested loop দিয়ে প্রতিটি জোড়া দেখলে প্রায় n² / 2 ধাপ লাগে, তাই এটি O(n²)। আর সব subset দেখলে একটি item বাড়লেই কাজ দ্বিগুণ হয়: 30টি item-এই subset একশ কোটির বেশি। সংখ্যাটি খুব বড় হয়ে গেলে দ্রুত কম্পিউটার দিয়ে লাভ নেই, আরও ভালো একটি পদ্ধতি লাগবে।" },
            { title: "Remainder: ঘড়ি, পালা আর hash table", text: "যা ঘুরে আবার প্রথম থেকে শুরু হয়, তার সবকিছুতে remainder operator % লাগে: ঘড়ি, সপ্তাহের দিন, পালা করে কাজ, আর hash table-এর কোন ঘরে যাবে তা ঠিক করা। n % 2 == 0 হলে সংখ্যাটি জোড়। C++-এ বাঁ পাশের সংখ্যা ঋণাত্মক হলে ফলও ঋণাত্মক হতে পারে, আর তখন array-র index ভুল হয়ে যায়। m খুব বড় না হলে এখানকার ছোট wrap function-টি দিয়েই তা ঠিক করা যায়।" }
        ],
        mistakes: ["not (A and B)-কে (not A) and (not B) লেখা। মাঝের and-টি or হবে।", "n % 2 == 1 দিয়ে বিজোড় কি না দেখা। সংখ্যাটি ঋণাত্মক বিজোড় হলে এটি ভুল হয়। লিখুন n % 2 != 0।", "মোট কয়টি subset হবে না গুনেই সব subset দেখতে যাওয়া।"],
        takeaways: ["আগে গুনে দেখুন কয়টি অবস্থা, তারপর ঠিক করুন সহজ সমাধানটি যথেষ্ট দ্রুত কি না।", "C++-এ % করলে বাঁ পাশের সংখ্যার চিহ্ন থেকে যায়, তাই ঋণাত্মক মান নিজে ঠিক করে নিন।"],
        questions: [
            { prompt: "!(isOpen && hasSeat) আর কোনটি একই কথা?", options: ["!isOpen && !hasSeat", "!isOpen || !hasSeat", "isOpen || hasSeat"], explanation: "De Morgan-এর সূত্রে \"and\" হয়ে যায় \"or\", আর দুটি অংশই উল্টে যায়।" },
            { prompt: "দশটি দলের প্রতিটি অন্য সব দলের সঙ্গে একবার করে খেলে। মোট কয়টি ম্যাচ?", options: ["100", "90", "45"], explanation: "জোড়া হয় 10 × 9 / 2 = 45টি। 2 দিয়ে ভাগ করা হয়, যাতে A বনাম B আর B বনাম A দুবার গোনা না হয়।" }
        ],
        exercise: {
            title: "একটি tournament আর রান্নার পালা",
            detail: "C++-এ লিখুন।\n\nধাপ ১ — একটি tournament-এ প্রতিটি দল অন্য সব দলের সঙ্গে একবার খেলে। মোট কয়টি ম্যাচ, তা বের করতে long long matches(int teams) লিখুন। পরীক্ষা করুন: 0 (0), 1 (0), 5 (10) আর 10 (45)।\nধাপ ২ — দুটি nested loop দিয়ে প্রতিটি জোড়া গুনে উত্তর যাচাই করুন। 0 থেকে 50 দল পর্যন্ত দুটি উত্তর মেলে কি না দেখুন।\nধাপ ৩ — পাঁচ বন্ধু পালা করে রান্না করে। cookOnDay(day) লিখুন, যেখানে day 0-তে রান্না করে বন্ধু 0। আগের দিনের জন্যও এটি ঠিক চলতে হবে: day 7 মানে বন্ধু 2, আর day -1 মানে বন্ধু 4।\nধাপ ৪ — !(isAdmin || (isOwner && !isLocked)) শর্তটি এমনভাবে লিখুন, যেন bracket-এর আগে কোনো \"not\" না থাকে। তারপর loop দিয়ে 8টি অবস্থাই মিলিয়ে দেখুন।",
            proof: "আপনার C++ কোড, output আর সহজ করা শর্তটি এখানে পেস্ট করুন।"
        }
    },
    sql_transactions: {
        title: "Subquery আর transaction",
        objectives: ["একটি query-র ভেতরে আরেকটি query লিখে কোনো row-কে হিসাব করা মানের সঙ্গে মেলাতে পারবেন।", "যে বদলগুলো একসঙ্গে হওয়া দরকার, transaction দিয়ে সেগুলো একসঙ্গে রাখতে পারবেন, আর ACID সহজ কথায় বোঝাতে পারবেন।"],
        blocks: [
            { title: "Query-র ভেতরে query", text: "একটি SELECT-এর ভেতরে আরেকটি SELECT থাকলে তাকে বলে subquery। Database আগে ভেতরের query-র ফল বের করে, তারপর বাইরেরটিতে কাজে লাগায়। একটি row-কে যখন অনেক row থেকে হিসাব করা কোনো মানের সঙ্গে মেলাতে হয়, তখন এটি লাগে। কারণ WHERE-এ সরাসরি AVG বা MAX লেখা যায় না। দ্বিতীয় সর্বোচ্চ মান বের করা interview-এর পরিচিত একটি প্রশ্ন। সবার নম্বর একই হলে এই query দেয় NULL।" },
            { title: "হয় সবটা, নয়তো কিছুই না", text: "টাকা পাঠাতে দুটি update লাগে। মাঝখানে system থেমে গেলে 500 টাকা হারিয়ে যাবে। Transaction দুটিকে একটি কাজ বানিয়ে দেয়: COMMIT করলে সবটা জমা হয়, আর ROLLBACK করলে সবটা বাতিল হয়। প্রতিটি UPDATE-এর পরে দেখে নিন সত্যিই একটি row বদলেছে কি না। কারণ যে account নেই তার নম্বর দিলে কোনো error আসে না, শুধু একটি row-ও বদলায় না।" },
            { title: "ACID, আর একসঙ্গে দুজন ব্যবহারকারী", text: "Interview-এ ACID প্রায়ই আসে, তাই প্রতিটি অক্ষরের জন্য একটি করে সহজ বাক্য শিখে রাখুন। Isolation-এর কয়েকটি স্তর আছে। স্তর যত কড়া, তত বেশি সমস্যা আটকায়, কিন্তু transaction-কে তখন অপেক্ষা করতে বা আবার চেষ্টা করতে হতে পারে। খুব পরিচিত একটি ভুল হলো: কয়টি আসন আছে পড়া, প্রোগ্রামে সিদ্ধান্ত নেওয়া, তারপর একটু পরে লেখা। এতে দুজন মিলে শেষ আসনটি কিনে ফেলতে পারে। শর্তসহ একটিমাত্র UPDATE দিলে এমন হয় না।" }
        ],
        mistakes: ["WHERE marks > AVG(marks) লেখা। AVG-এর মতো হিসাব রাখতে হয় subquery বা HAVING-এ।", "ব্যবহারকারী কখন click করবেন সেই অপেক্ষায় transaction খোলা রাখা। এতে অন্যরা আটকে যেতে পারে।", "কোনো সুরক্ষা ছাড়াই একটি মান পড়া, প্রোগ্রামে বদলানো, তারপর আবার লেখা।"],
        takeaways: ["একটি row-কে অনেক row থেকে হিসাব করা মানের সঙ্গে মেলাতে হলে subquery ব্যবহার করুন।", "যে বদলগুলো একসঙ্গে হতেই হবে, সেগুলো এক transaction-এ রাখুন।"],
        questions: [
            { prompt: "দুটি update-এর প্রথমটি হয়েছে, COMMIT হওয়ার আগেই system crash করল। Database-এ কী থাকবে?", options: ["শুধু প্রথম update-টি", "কোনো update-ই থাকবে না", "দুটি update-ই থাকবে"], explanation: "Atomicity মানে হয় সবটা, নয়তো কিছুই না। COMMIT না হলে প্রথম বদলটিও ফিরিয়ে নেওয়া হয়।" },
            { prompt: "দুজন একই মুহূর্তে শেষ আসনটি কিনতে চাইছেন। কোন উপায়টি সবচেয়ে নিরাপদ?", options: ["WHERE left_count > 0 দিয়ে একটি UPDATE করা, তারপর কোনো row বদলাল কি না দেখা", "SELECT দিয়ে সংখ্যাটি পড়া, আর এক সেকেন্ড পরে UPDATE করা", "দুজনকেই পেজটি refresh করতে বলা"], explanation: "এখানে দেখা আর বদলানো একসঙ্গে হয়, তাই দুটি update-এর মধ্যে একটিই row-টি বদলাতে পারে।" }
        ],
        exercise: {
            title: "ফলাফল খুঁজুন, আর নিরাপদে টাকা পাঠান",
            detail: "SQLite, PostgreSQL বা online-এর যেকোনো SQL editor ব্যবহার করুন।\n\nধাপ ১ — results(name, marks) বানান: Rahim 60, Karim 80, Nila 90 আর Tania 50। যারা গড়ের বেশি পেয়েছে, তাদের খুঁজুন। গড় 70, তাই উত্তর Karim আর Nila।\nধাপ ২ — দ্বিতীয় সর্বোচ্চ নম্বর (80) বের করুন। 90 পাওয়া আরেকজন যোগ করে দেখুন, উত্তর তখনো 80 থাকে কি না।\nধাপ ৩ — CHECK (balance >= 0) নিয়মসহ accounts(id, balance) বানান, আর দুটি account-এ 1000 আর 200 টাকা রাখুন। একটি transaction-এর ভেতরে 500 পাঠান, আর দেখুন মোট তখনো 1200 আছে কি না।\nধাপ ৪ — একটি transaction শুরু করে 5000 পাঠানোর চেষ্টা করুন, আর নিয়মটি কীভাবে তা আটকায় দেখুন। এরপর ROLLBACK চালিয়ে দেখুন, কারও balance বদলায়নি।",
            proof: "আপনার SQL, প্রতিটি ধাপের ফল আর ACID-এর প্রতিটি অক্ষর নিয়ে একটি করে বাক্য এখানে পেস্ট করুন।"
        }
    },
    net_transport: {
        title: "TCP, UDP আর network-এর স্তর",
        objectives: ["রোজকার একটি উদাহরণ দিয়ে network-এর চারটি মূল স্তর বোঝাতে পারবেন।", "কোন কাজে TCP আর কোন কাজে UDP লাগবে, কারণসহ বলতে পারবেন।"],
        blocks: [
            { title: "স্তর: প্রতিটির কাজ একটিই", text: "চিঠি পাঠানোর কথা ভাবুন। আপনি চিঠিটি লেখেন (application), সাধারণ ডাক না রেজিস্টার্ড ডাক তা ঠিক করেন (transport), ঠিকানা লেখেন (internet), আর গাড়ি সেটি পরের অফিসে নিয়ে যায় (link)। প্রতিটি স্তর তার নিচের স্তরকে কাজে লাগায়, কিন্তু সেটি ভেতরে কীভাবে চলে তা জানতে হয় না। তাই একই web page Wi-Fi-তেও খোলে, তার দিয়েও খোলে। IP address বলে কোন কম্পিউটার, আর port number বলে সেই কম্পিউটারের কোন প্রোগ্রাম।" },
            { title: "TCP আর UDP", text: "TCP শুরু হয় তিন ধাপের handshake দিয়ে: SYN, SYN-ACK, ACK। এরপর সে data-র প্রতিটি অংশে নম্বর দেয়, কিছু হারালে আবার চায়, আর network-এ চাপ বাড়লে গতি কমায়। UDP শুধু আলাদা আলাদা packet পাঠিয়ে দেয়। তাই এটি সহজ, অপেক্ষাও কম, কিন্তু কোনো packet হারাতে পারে বা আগে-পরে পৌঁছাতে পারে। HTTP-র সবচেয়ে নতুন version HTTP/3 চলে QUIC-এর ওপর। QUIC নিজে UDP-র ওপর চলে, আর কিছু যেন না হারায় সেই ব্যবস্থা নিজেই রাখে।" },
            { title: "সমস্যা কোন স্তরে, খুঁজে বের করুন", text: "কোনো site না খুললে আন্দাজ না করে একটি একটি করে স্তর দেখুন। nslookup-এ কাজ না হলে সমস্যা নামে বা DNS-এ। নাম ঠিক আছে, কিন্তু curl অপেক্ষা করতে করতে থেমে গেল? তাহলে network, firewall বা বন্ধ server-এর দিকে দেখুন। curl যদি 500-এর মতো status code দেখায়, network ঠিকই আছে, সমস্যা application-এ। শুধু ping কাজ না করলে তেমন কিছু বোঝা যায় না, কারণ অনেক server ping-এর উত্তরই দেয় না।" }
        ],
        mistakes: ["UDP সব সময় ভালো আর দ্রুত ভাবা। এতে অপেক্ষা কম, কিন্তু data হারালে application-কেই তা সামলাতে হয়।", "ping কাজ না করলেই website বন্ধ ভাবা।", "IP address (কোন কম্পিউটার) আর port (কোন প্রোগ্রাম) গুলিয়ে ফেলা।"],
        takeaways: ["যে data পুরোটা আর ঠিক ক্রমে পৌঁছাতেই হবে, তার জন্য TCP। আর যেখানে একটু হারালেও চলে কিন্তু দেরি হলে চলে না, সেখানে UDP।", "আগে দেখুন নাম, তারপর connection, তারপর application।"],
        questions: [
            { prompt: "সরাসরি voice call-এ প্রায়ই UDP ব্যবহার করা হয় কেন?", options: ["UDP কথাগুলো encrypt করে", "UDP-তে কখনো packet হারায় না", "শব্দ একটু হারানোর চেয়ে দেরিতে আসা বেশি খারাপ"], explanation: "হারানো শব্দ আবার আসার অপেক্ষায় থাকলে কথার মাঝে ফাঁক পড়ে যেত। তাই call থেমে না থেকে চলতেই থাকে।" },
            { prompt: "nslookup একটি IP address দিল, আর curl দেখাল status 500। সমস্যা কোথায়?", options: ["DNS-এ", "Server-এর application-এ", "আপনার Wi-Fi-তে"], explanation: "নাম পাওয়া গেছে, server উত্তরও দিয়েছে, তাই network ঠিক আছে। 5xx code মানে সমস্যা application-এ।" }
        ],
        exercise: {
            title: "একটি website স্তরে স্তরে পরীক্ষা করুন",
            detail: "Windows-এ Command Prompt, আর macOS বা Linux-এ terminal ব্যবহার করুন। পছন্দের একটি public website বেছে নিন।\n\nধাপ ১ — তার নাম দিয়ে nslookup চালান, আর একটি IP address লিখে রাখুন।\nধাপ ২ — tracert (Windows) বা traceroute (macOS বা Linux; Linux-এ install করতে হতে পারে) চালিয়ে গুনুন কয়টি hop। কোনো লাইনে তারকা চিহ্ন থাকলে বুঝবেন ওই router উত্তর দেয়নি।\nধাপ ৩ — https address দিয়ে curl -I চালান, আর status code লিখুন। তারপর https://no-such-site.invalid-এর মতো ভুল নাম দিয়ে দেখুন, error-টি কেমন আলাদা।\nধাপ ৪ — ফাইল download, সরাসরি video call আর ব্যাংকের payment, কোনটিতে TCP আর কোনটিতে UDP নেবেন, একটি করে কারণসহ লিখুন।",
            proof: "আপনার command, প্রতিটি output-এর ছোট একটি অংশ আর কারণসহ তিনটি উত্তর এখানে পেস্ট করুন।"
        }
    },
    web_basics: {
        title: "Web page-এর শুরু: HTML, CSS আর JavaScript",
        objectives: ["এমন ছোট পেজ বানাতে পারবেন, যার গঠন পরিষ্কার, ফোনে ঠিকমতো দেখায়, আর যেখানে click করলে কিছু হয়।", "কোন কাজ HTML-এর, কোনটি CSS-এর আর কোনটি JavaScript-এর, বলতে পারবেন।"],
        blocks: [
            { title: "HTML বলে পেজের কোন অংশ কী", text: "HTML বলে কোন অংশটি কী: শিরোনাম, form, বোতাম না তালিকা। দেখতে কেমন হবে তা ভেবে নয়, জিনিসটি আসলে কী তা ভেবে tag বেছে নিন। আসল button keyboard আর screen reader দিয়েও চলে, রং করা div চলে না। প্রতিটি input-এর সঙ্গে একটি label দিন। আর viewport লাইনটি থাকলে ফোন চওড়া পেজকে ছোট করে দেখায় না, নিজের পর্দার মাপেই দেখায়।" },
            { title: "CSS ঠিক করে দেখতে কেমন হবে", text: "CSS কোনো element বেছে নিয়ে তার চেহারা ঠিক করে। আগে ছোট পর্দার জন্য লিখুন, তারপর @media দিয়ে চওড়া পর্দার নিয়ম যোগ করুন। Grid আর flexbox জিনিসগুলোকে সারি আর কলামে সাজিয়ে দেয়, তাই কোনটি ঠিক কোথায় বসবে তা মেপে লিখতে হয় না। পাঠক লেখা বড় করলে যা সঙ্গে সঙ্গে বড় হওয়া উচিত, তার জন্য rem ব্যবহার করুন। পেজটি প্রায় 360 pixel চওড়া পর্দায় দেখে নিন, কারণ অনেকেই ফোনে খুলবেন।" },
            { title: "ব্যবহারকারী কিছু করলে সাড়া দেয় JavaScript", text: "JavaScript click বা form জমা দেওয়ার মতো event-এর জন্য অপেক্ষা করে, তারপর পেজে কিছু বদলায়। কোডটি একটি script tag-এ রাখুন, body শেষ হওয়ার ঠিক আগে। ব্যবহারকারীর লেখা দেখাতে textContent ব্যবহার করুন। সেই লেখা innerHTML-এ দিলে browser তা কোড ভেবে চালিয়ে ফেলতে পারে। নিরাপত্তার এই ফাঁককে বলে cross-site scripting। React-এর মতো framework পরে শিখবেন, আর সেগুলোও এই ধারণাগুলোর ওপরই দাঁড়িয়ে।" }
        ],
        mistakes: ["আসল button-এর বদলে div-এ click বসানো।", "শুধু চওড়া পর্দার জন্য বানানো, আর ফোনের কথা ভুলে যাওয়া।", "ব্যবহারকারীর লেখা innerHTML-এ বসানো।"],
        takeaways: ["HTML দেয় গঠন, CSS দেয় চেহারা, আর JavaScript বলে কী করলে কী হবে।", "ফোনের layout, প্রতিটি input-এর label আর আসল button, শুরু করুন এগুলো দিয়ে।"],
        questions: [
            { prompt: "\"Topic যোগ করুন\"-এর মতো কাজে কোন element সবচেয়ে ভালো?", options: ["<button>", "<div class=\"button\">", "<h2>"], explanation: "Button এমনিতেই keyboard আর screen reader দিয়ে চলে। Div দিয়ে একই কাজ করাতে বাড়তি কোড লিখতে হয়।" },
            { prompt: "ব্যবহারকারী topic হিসেবে <b>hi</b> লিখলেন। textContent কী দেখাবে?", options: ["মোটা অক্ষরে hi", "কিছুই না", "ঠিক যা লেখা হয়েছে, <b>hi</b>"], explanation: "textContent সবকিছুকে সাধারণ লেখা ধরে। তাই tag-টি লেখার মতোই দেখা যায়, কাজ করে না।" }
        ],
        exercise: {
            title: "পড়ার পরিকল্পনার একটি পেজ বানান",
            detail: "plan.html নামে একটি ফাইল বানিয়ে browser-এ খুলুন।\n\nধাপ ১ — এই lesson-এর তিনটি অংশ এক করুন: CSS থাকবে একটি style tag-এ, JavaScript একটি script tag-এ। Topic যোগ করা যায় কি না দেখুন।\nধাপ ২ — প্রতিটি topic-এ একটি Remove বোতাম দিন। বোতামটি Tab আর Enter key দিয়েও চলতে হবে।\nধাপ ৩ — মোট কয়টি topic আছে দেখান, আর কিছু বদলালেই সংখ্যাটিও বদলান। তালিকা খালি থাকলে সহজ একটি বার্তা দেখান।\nধাপ ৪ — Browser-এর developer tools-এ 360 pixel চওড়া পর্দায় পেজটি দেখুন। পাশে scroll করতে হলে ঠিক করুন।",
            proof: "আপনার কোড এখানে পেস্ট করুন। Keyboard দিয়ে আর 360 pixel-এ কী কী পরীক্ষা করেছেন, তা-ও লিখুন।"
        }
    },
    web_react: {
        title: "React-এর শুরু: component, state আর data",
        objectives: ["পেজকে component-এ ভাগ করতে পারবেন, আর props দিয়ে data পাঠাতে পারবেন।", "যে data বদলায় তার জন্য state ব্যবহার করতে পারবেন, আর API থেকে data আনার সময় loading আর error-এর বার্তা দেখাতে পারবেন।"],
        blocks: [
            { title: "Component আর props", text: "React component হলো একটি JavaScript function, যা বলে দেয় পেজে কী দেখাতে হবে। Props হলো তার input, function-এর parameter-এর মতো। Component নিজে props বদলাতে পারে না। দেখতে HTML-এর মতো এই লেখাকে বলে JSX। তালিকা দেখানোর সময় প্রতিটি item-কে একটি key দিন, যা কখনো বদলায় না, যেমন id। তাহলে তালিকা বদলালেও React বুঝতে পারে কোনটি কোন item।" },
            { title: "State: যে data বদলায়", text: "State হলো component-এর স্মৃতি। setCount call করলে React component-টি আবার চালায়, আর পেজের যেটুকু বদলেছে শুধু সেটুকু নতুন করে দেখায়। আপনি শুধু বলেন এখনকার state-এ পেজটি কেমন দেখাবে, বাকি কাজ React করে। State সরাসরি বদলাবেন না। তালিকার বেলায় নতুন একটি তালিকা বানান, যেমন [...items, newItem]। যেসব component-এর এই state লাগে, state-টি রাখুন তাদের সবচেয়ে কাছের parent-এ।" },
            { title: "API থেকে data আনার তিনটি অবস্থা", text: "প্রতিটি request-এ অন্তত তিনটি অবস্থার কথা ভাবতে হয়: data এখনো আসছে, আনা যায়নি, আর এসে গেছে। নতুনরা প্রায়ই শুধু শেষেরটি বানান। খেয়াল করুন, fetch 404 বা 500-কে error ধরে না, তাই কোডে res.ok দেখা হয়। useEffect-এর শেষে খালি তালিকা মানে, component প্রথমবার দেখানোর পরে এটি চলবে। বড় app-এ এই কাজে প্রায়ই আলাদা library নেওয়া হয়, কিন্তু অবস্থা এই তিনটিই থাকে।" }
        ],
        mistakes: ["State সরাসরি বদলানো, যেমন items.push(x)। তখন পেজে কিছু বদলায় না।", "Item যোগ, বাদ বা সাজানো যায়, তবু তালিকায় কত নম্বরে আছে সেটিকেই key বানানো।", "Data আসার সময়, বা request-এ সমস্যা হলে, পেজে কিছুই না দেখানো।"],
        takeaways: ["Props আসে parent থেকে, আর state হলো component-এর নিজের স্মৃতি।", "প্রতিটি request-এর জন্য তিনটি অবস্থাই বানান: loading, error আর data এসে যাওয়া।"],
        questions: [
            { prompt: "items.push(newItem) call করলেন, কিন্তু পর্দায় কিছু বদলাল না। কেন?", options: ["State setter-কে নতুন একটি তালিকা দিতে হয়", "push শুধু সংখ্যা নিয়ে কাজ করে", "Component-এ props বেশি হয়ে গেছে"], explanation: "তালিকাটি আগের সেই একই object, তাই React জানেই না যে কিছু বদলেছে। setItems([...items, newItem]) call করুন।" },
            { prompt: "Server দিল status 500। fetch তখন নিজে কী করে?", options: ["তিনবার আবার চেষ্টা করে", "এমন একটি response দেয়, যার ok হলো false", "পেজে error দেখিয়ে দেয়"], explanation: "Network-এ সমস্যা হলে, মানে কোনো response-ই না এলে তবেই fetch ব্যর্থ হয়। তাই res.ok আপনার কোডকেই দেখতে হবে।" }
        ],
        exercise: {
            title: "এমন কোর্স তালিকা বানান, যেখানে খোঁজা যায়",
            detail: "Node.js লাগবে। npm create vite@latest course-list -- --template react দিয়ে project বানান, তারপর পর্দায় যা করতে বলে তা করুন।\n\nধাপ ১ — CourseCard আর CourseList বানিয়ে একটি array থেকে পাঁচটি কোর্স দেখান।\nধাপ ২ — একটি search box দিন। তার লেখাটি state-এ রাখুন, আর যে কোর্সগুলো মেলে শুধু সেগুলো দেখান। বাছাই করা তালিকাটি state-এ রাখবেন না, কারণ হিসাব করলেই তা পাওয়া যায়।\nধাপ ৩ — পাঁচটি কোর্স public/courses.json-এ রেখে fetch('/courses.json') দিয়ে আনুন। loading আর error হলে কী দেখাবে, তা-ও বানান।\nধাপ ৪ — fetch-এ ইচ্ছা করে ভুল ফাইলের নাম দিন। আপনার error বার্তাটি দেখা যায় কি না দেখুন, আর কেন দেখা গেল বুঝিয়ে লিখুন। মনে রাখুন: ভুল path-এ Vite-এর development server একটি HTML পেজ পাঠাতে পারে, তাই JSON পড়তে গিয়ে ভুল হয়।",
            proof: "আপনার component এখানে পেস্ট করুন। loading, error, data এসে যাওয়া আর খালি search, এই চার অবস্থায় কী দেখেছেন, তা-ও লিখুন।"
        }
    },
    rest_auth_testing: {
        title: "Login, অনুমতি আর API test",
        objectives: ["Password নিরাপদে রাখতে পারবেন, আর login session কীভাবে চলে বুঝিয়ে বলতে পারবেন।", "ব্যবহারকারী কে আর তিনি কী করতে পারেন, তা যাচাই করতে পারবেন, আর test লিখে তা প্রমাণ করতে পারবেন।"],
        blocks: [
            { title: "আসল password কখনো জমা রাখবেন না", text: "Password যেমন আছে তেমনই রাখলে, database ফাঁস হওয়া মাত্র সব ব্যবহারকারী বিপদে পড়েন। তাই রাখুন তার hash, যা থেকে আবার password বের করা যায় না। Password-এর জন্য বানানো ধীর function নিন, যেমন scrypt, bcrypt বা Argon2। শুধু SHA-256-এর মতো দ্রুত কিছু নেবেন না। Salt হলো প্রতিটি ব্যবহারকারীর জন্য আলাদা একটি random মান। এর জন্য দুজনের password এক হলেও hash আলাদা হয়। আসল project-এ ভালোভাবে পরীক্ষা করা library বা login service ব্যবহার করুন।" },
            { title: "প্রতিটি request-এ দুটি প্রশ্ন", text: "Authentication জানতে চায় আপনি কে। Authorization জানতে চায় আপনি কী করতে পারেন। দুটি প্রশ্নই করতে হয় server-এ, আর প্রতিটি request-এ। Cookie-তে HttpOnly থাকলে পেজের script সেটি পড়তে পারে না, আর Secure থাকলে cookie শুধু HTTPS-এ যায়। কিছু system session id-র বদলে JWT-র মতো স্বাক্ষর করা token ব্যবহার করে, তবে সময় শেষ হওয়ার আগে token বাতিল করা কঠিন। সবচেয়ে বেশি যে ভুল হয়, তা হলো দ্বিতীয় প্রশ্নটি ভুলে যাওয়া। তখন login করা কেউ URL-এর id বদলে অন্যের order দেখে ফেলেন।" },
            { title: "নিয়মগুলো ঠিক আছে কি না, test দিয়ে দেখুন", text: "Unit test ছোট একটি অংশ পরীক্ষা করে, যেমন এখানে। Integration test API চালিয়ে সত্যিকারের request পাঠায়, আর status code মেলায়। যেসব endpoint-এ login লাগে, তার প্রতিটিতে অন্তত চারটি অবস্থা পরীক্ষা করুন: login নেই (401), অন্যের data (403 বা 404), ভুল input (400), আর সব ঠিক থাকলে। কোড বদলাতে গিয়ে নিরাপত্তার নিয়ম সহজেই ভেঙে যায়, কেউ টেরও পায় না। তাই এগুলোর test সব সময় রাখুন।" }
        ],
        mistakes: ["Password সরাসরি জমা রাখা, বা salt ছাড়া দ্রুত hash দিয়ে রাখা।", "ব্যবহারকারী login করেছেন কি না দেখা, কিন্তু data-টি তাঁর কি না না দেখা।", "পেজে বোতাম লুকিয়ে রেখে ভাবা, API নিরাপদ হয়ে গেছে।"],
        takeaways: ["জমা রাখুন salt দেওয়া ধীর hash, কখনো আসল password নয়।", "Server-এ প্রতিবার দুটি প্রশ্ন করুন: আপনি কে, আর এই কাজটি করার অনুমতি আপনার আছে কি না।"],
        questions: [
            { prompt: "Karim login করে /orders/91 খুললেন, কিন্তু order-টি Nila-র। Server-এর কী করা উচিত?", options: ["দেখিয়ে দেওয়া, কারণ Karim login করেছেন", "403 বা 404 দেওয়া", "Karim-কে আবার login করতে বলা"], explanation: "Karim কে, তা জানা আছে। কিন্তু এই order দেখার অনুমতি তাঁর নেই। Order-টি কার, server-কে তা দেখতে হবে।" },
            { prompt: "প্রতিটি ব্যবহারকারীর জন্য আলাদা salt লাগে কেন?", options: ["তাতে login পেজ দ্রুত খোলে", "তাতে server পরে password পড়তে পারে", "তাতে একই password-এর hash আলাদা হয়, আগে থেকে বানানো hash-এর তালিকা দিয়ে আক্রমণ করা যায় না"], explanation: "আক্রমণকারীকে তখন প্রতিটি ব্যবহারকারীর জন্য আলাদা করে চেষ্টা করতে হয়। Salt গোপন রাখা জরুরি নয়।" }
        ],
        exercise: {
            title: "Password-এর কোডটি পরীক্ষা করুন",
            detail: "Node.js লাগবে।\n\nধাপ ১ — এই lesson-এর দুটি ফাইল রেখে node --test চালান। দুটি test-ই pass করতে হবে।\nধাপ ২ — Password খালি হলে কী হওয়া উচিত ঠিক করুন, আর তার জন্য একটি test লিখুন। hashPassword বদলে দিন, যেন 8 অক্ষরের ছোট password সে না নেয়। যে test-এ ছোট password আছে, সেটিও ঠিক করুন।\nধাপ ৩ — ইচ্ছা করে checkPassword-কে এমন করুন, যেন সব সময় true দেয়। কোনো test তা ধরতে পারে কি না দেখুন, তারপর আবার ঠিক করুন।\nধাপ ৪ — GET /orders/{id}-এর জন্য চারটি অবস্থার একটি ছক লিখুন: login নেই, অন্যের order, এমন id যা নেই, আর নিজের order। প্রতিটিতে কোন status code আসা উচিত, লিখুন।",
            proof: "আপনার কোড, node --test-এর output আর ছকটি এখানে পেস্ট করুন।"
        }
    },
    security_basics: {
        title: "সব developer-এর জানা দরকার, web security-র এমন শুরু",
        objectives: ["তিনটি পরিচিত ফাঁক চিনতে পারবেন: injection, cross-site scripting আর broken access control।", "Web app প্রকাশ করার আগে ছোট একটি checklist দিয়ে দেখে নিতে পারবেন।"],
        blocks: [
            { title: "Data যেন কখনো কোড হয়ে না যায়", text: "অনেক আক্রমণের কৌশল একই: ব্যবহারকারীর লেখা command-এর সঙ্গে মিশে যায়, আর কম্পিউটার তা চালিয়ে ফেলে। Email-এর ঘরে কেউ ' OR '1'='1 লিখলে খারাপ query-টি সব ব্যবহারকারীর তথ্য দিয়ে দেয়। Parameter হিসেবে পাঠালে একই লেখা হয় শুধু একটি অদ্ভুত email। একইভাবে web page-এ যাচাই না করা লেখা অন্যের browser-এ script চালাতে পারে। তাই data আর কোড আলাদা রাখুন। আর input নিজের পেজ থেকে এলেও চোখ বুজে বিশ্বাস করবেন না।" },
            { title: "Broken access control", text: "Web app-এর সবচেয়ে বড় ঝুঁকিগুলোর একটি পরিচিত তালিকা হলো OWASP Top 10। তার ২০২৫ সালের version-এ এক নম্বরে আছে broken access control। এর মানে, কেউ এমন কিছু দেখতে বা বদলাতে পারছেন যা তাঁর নয়, প্রায়ই address-এর একটি সংখ্যা বদলেই। Link লুকিয়ে রাখলে লাভ হয় না। Server-কে প্রতিবার দেখতে হবে জিনিসটি কার, বা এই ব্যবহারকারীর role কী। আর সন্দেহ থাকলে অনুমতি না দেওয়াই নিরাপদ।" },
            { title: "গোপন key, update আর ছোট একটি checklist", text: "Public repository-তে key চলে গেলে scanner প্রোগ্রাম খুব দ্রুত তা খুঁজে পেতে পারে। এমন হলে সবার আগে key-টি বাতিল করে নতুন একটি বানান। শুধু ফাইল মুছলে হবে না, কারণ Git history-তে সেটি থেকে যায়। Key আর password রাখুন environment variable বা secret manager-এ। আপনার app-এ অন্যদের লেখা কোডও আছে, তাই library-গুলো নিয়মিত update করুন। আর আক্রমণের অনুশীলন করুন শুধু শেখার জন্য বানানো site-এ, বা যেখানে পরিষ্কার অনুমতি আছে।" }
        ],
        mistakes: ["শুধু browser-এ input যাচাই করা, অথচ যে কেউ সরাসরি API call করতে পারে।", "ফাঁস হওয়া key বাতিল না করে শুধু কোড থেকে মুছে দেওয়া।", "অনুমতি ছাড়া সত্যিকারের website-এ আক্রমণ চালিয়ে দেখা। এটি বেআইনি হতে পারে।"],
        takeaways: ["Data আর কোড আলাদা রাখুন: query parameter আর textContent ব্যবহার করুন।", "প্রতিটি record দেখার অনুমতি আছে কি না, server-এ দেখুন। সন্দেহ হলে অনুমতি দেবেন না।"],
        questions: [
            { prompt: "দুই মিনিট আগে ভুল করে একটি API key public repository-তে push করে ফেলেছেন। সবার আগে কী করবেন?", options: ["Key-টি বাতিল করে নতুন একটি বানাব", "ফাইলটি মুছে আবার commit করব", "Repository private করে একই key রেখে দেব"], explanation: "এতক্ষণে কেউ হয়তো key-টি কপি করে নিয়েছে, আর Git history-তেও সেটি রয়ে গেছে। শুধু বাতিল করলেই key-টি আর কাজ করবে না।" },
            { prompt: "SQL injection আটকানোর সবচেয়ে ভালো উপায় কী?", options: ["Input থেকে SELECT শব্দটি মুছে ফেলা", "Search box লুকিয়ে রাখা", "Query parameter ব্যবহার করা, যাতে input সব সময় data হিসেবেই থাকে"], explanation: "নিষিদ্ধ শব্দের তালিকা সহজেই ফাঁকি দেওয়া যায়, আবার তাতে সাধারণ লেখাও আটকে যায়। Parameter দিলে input কখনো command-এর সঙ্গে মেশে না।" }
        ],
        exercise: {
            title: "ছোট একটি app-এর ফাঁকগুলো খুঁজুন",
            detail: "এই server-এর কোডটি পড়ুন। এতে অন্তত চারটি সমস্যা আছে।\n\nconst API_KEY = 'sk-live-12345';\napp.get('/invoice', async (req, res) => {\n  try {\n    const row = await db.query(\"SELECT * FROM invoices WHERE id = \" + req.query.id);\n    res.send('<h1>Invoice for ' + row.customerName + '</h1>');\n  } catch (e) { res.status(500).send(e.stack); }\n});\n\nধাপ ১ — অন্তত চারটি সমস্যা লিখুন, আর কোনটি কোন ধরনের বলুন: injection, cross-site scripting, broken access control, ফাঁস হওয়া key, নাকি এমন error যা বেশি তথ্য দেখিয়ে দেয়।\nধাপ ২ — প্রতিটি সমস্যা কাজে লাগিয়ে আক্রমণকারী কী করতে পারে, এক বাক্যে লিখুন।\nধাপ ৩ — কোডটি আবার লিখুন। এবার query parameter ব্যবহার করুন, invoice-টি কার তা দেখুন, output নিরাপদ রাখুন, আর error-এর বার্তা সহজ রাখুন।\nধাপ ৪ — এমন তিনটি test লিখুন, যা এই সমস্যাগুলো ধরতে পারত।",
            proof: "আপনার তালিকা, নিরাপদ কোড আর তিনটি test এখানে পেস্ট করুন।"
        }
    },
    os_scheduling: {
        title: "Scheduling, paging আর ফাইল",
        objectives: ["Operating system processor-এর সময় যে তিনভাবে ভাগ করে, সেগুলো মিলিয়ে দেখতে পারবেন।", "Paging আর page fault কী, আর disk থেকে ফাইল কীভাবে খুঁজে পাওয়া যায়, বুঝিয়ে বলতে পারবেন।"],
        blocks: [
            { title: "এবার কার পালা?", text: "কোন কাজ এখন processor পাবে, তা ঠিক করে scheduler। আগে এলে আগে পাবে, এই নিয়মটি সহজ, কিন্তু একটি লম্বা কাজ থাকলে সবাইকে বসে থাকতে হয়। সব কাজ একসঙ্গে এলে সবচেয়ে ছোট কাজটি আগে করলে গড় সময় সবচেয়ে কম হয়। তবে কোন কাজ কত লম্বা, তা সাধারণত আগে জানা যায় না, আর লম্বা কাজের পালা কখনো না-ও আসতে পারে। Round robin সব কাজকে পালা করে অল্প অল্প সময় দেয়। এতে গড় সময় বেশি হতে পারে, কিন্তু প্রতিটি প্রোগ্রাম দ্রুত সাড়া দেয়। মানুষ যখন সামনে বসে অপেক্ষা করছেন, তখন এটিই বেশি দরকার।" },
            { title: "Paging: memory-কে ছোট টুকরায় ভাগ করা", text: "System প্রোগ্রামের memory-কে সমান মাপের page-এ ভাগ করে, প্রায়ই 4096 byte করে। আসল memory-কেও একই মাপে ভাগ করে, সেগুলোকে বলে frame। কোন page কোন frame-এ আছে, তা লেখা থাকে page table-এ। দরকারি page-টি memory-তে না থাকলে processor জানায়, একে বলে page fault। System তখন সেটি disk থেকে আনে, আর disk memory-র চেয়ে অনেক ধীর। কম্পিউটারের বেশির ভাগ সময় page আনা-নেওয়াতেই চলে গেলে মনে হয় সেটি আটকে গেছে। একে বলে thrashing।" },
            { title: "ফাইল: নাম, inode আর block", text: "Linux আর macOS-এ folder হলো নাম আর inode নম্বরের একটি তালিকা। Inode-এ থাকে ফাইলটির তথ্য, আর তার block-গুলো কোথায় আছে সেই হিসাব। কিন্তু নামটি সেখানে থাকে না। তাই একই disk-এ বিশাল ফাইলের নামও এক মুহূর্তে বদলানো যায়। System নতুন লেখা কিছুক্ষণ memory-তেও রাখে, তাই হঠাৎ বিদ্যুৎ গেলে data হারাতে পারে। Journaling file system ছোট একটি log রাখে, যাতে crash হলেও file system ঠিক থাকে।" }
        ],
        mistakes: ["Round robin-এ গড় সময় সব সময় সবচেয়ে কম ভাবা। এর আসল গুণ হলো দ্রুত সাড়া।", "Page fault মানেই কিছু ভুল হয়েছে ভাবা। বেশির ভাগই প্রোগ্রাম চালু হওয়ার সময়ের স্বাভাবিক ঘটনা।", "write call শেষ হলেই ফাইল নিরাপদে disk-এ পৌঁছে গেছে ভাবা।"],
        takeaways: ["Scheduling-এ তিনটি জিনিস একসঙ্গে সামলাতে হয়: গড় সময়, সবার সমান সুযোগ আর দ্রুত সাড়া। একটি বাড়ালে অন্যটি কিছুটা ছাড়তে হয়।", "Address = page নম্বর আর offset। কোন page কোন frame-এ আছে, তা বলে page table।"],
        questions: [
            { prompt: "প্রতিটি page 4096 byte হলে address 5000-এর page নম্বর আর offset কত?", options: ["Page 5, offset 0", "Page 1, offset 904", "Page 0, offset 5000"], explanation: "5000 / 4096 = 1, আর ভাগশেষ 5000 - 4096 = 904।" },
            { prompt: "মানুষ সামনে বসে চালায়, এমন প্রোগ্রামের বেলায় round robin এত চলে কেন?", options: ["প্রতিটি প্রোগ্রাম একটু পরপরই ছোট একটি পালা পায়, তাই দ্রুত সাড়া দেয়", "এতে কখনো এক প্রোগ্রাম থেকে আরেকটিতে যেতে হয় না", "কোন কাজ কত লম্বা, তা এর আগে থেকে জানা থাকে"], explanation: "একটি প্রোগ্রামের অনেক কাজ থাকলেও ছোট ছোট পালার জন্য বাকিগুলো থেমে যায় না।" }
        ],
        exercise: {
            title: "একটি round robin simulator লিখুন",
            detail: "C++-এ লিখুন। ধরে নিন সব কাজ 0 সময়ে আসে।\n\nধাপ ১ — struct Job বানান, তাতে থাকবে নাম আর কত সময় বাকি। একটি std::queue-তে A 5, B 2 আর C 3 রাখুন।\nধাপ ২ — Loop-এ প্রথম কাজটি নিন। Slice আর বাকি সময়ের মধ্যে যেটি কম, ততক্ষণ চালান। কাজ শেষ না হলে আবার queue-তে রাখুন।\nধাপ ৩ — Slice 2 ধরে কোন কাজ কখন শেষ হলো print করুন। আসার কথা B 4, C 9 আর A 10।\nধাপ ৪ — Slice 1 আর slice 100 দিয়েও দেখুন। Slice 100 হলে এটি আসলে কোন নিয়মের মতো হয়ে যায়, আর সত্যিকারের কম্পিউটারে খুব ছোট slice-ও কেন খারাপ, comment-এ লিখুন।",
            proof: "আপনার C++ কোড, তিনটি slice-এর output আর comment এখানে পেস্ট করুন।"
        }
    },
    design_solid: {
        title: "SOLID আর কাজে লাগে এমন design pattern",
        objectives: ["SOLID-এর প্রতিটি নীতি সহজ এক বাক্যে বলতে পারবেন।", "Strategy pattern দিয়ে পুরোনো কোডে হাত না দিয়েই নতুন কিছু যোগ করতে পারবেন।"],
        blocks: [
            { title: "সহজ কথায় SOLID", text: "SOLID হলো পাঁচটি ধারণা, যা মানলে প্রোগ্রাম পরে বদলানো সহজ হয়। S: একটি class বদলানোর কারণ থাকবে একটিই। O: চালু কোডে হাত না দিয়েই নতুন কিছু যোগ করা যাবে। L: যেখানে parent চলে, সেখানে child-ও চলবে। I: বিশাল একটি interface-এর বদলে কয়েকটি ছোট interface থাকবে। D: কোনো নির্দিষ্ট class-এর ওপর নয়, interface-এর ওপর নির্ভর করবে। এগুলো পরামর্শ, আইন নয়। ছোট একটি script-এ পাঁচটি interface লাগে না। যে সমস্যার জন্য নীতিটি বানানো, সেই সমস্যায় পড়লে তবেই সেটি কাজে লাগান।" },
            { title: "Strategy: নিয়মটি বাইরে থেকে দেওয়া", text: "Checkout জানে না তার কাছে কোন নিয়মটি আছে। সে শুধু জানে, এই নিয়ম fee হিসাব করতে পারে। নতুন নিয়ম লাগলে নতুন একটি class লেখেন, Checkout-এ হাত দিতে হয় না। এখানে open/closed আর dependency inversion একসঙ্গে কাজ করছে। Test করাও সহজ, কারণ নকল একটি সহজ নিয়ম দিয়ে দেওয়া যায়। কোথাও যদি দেখেন লম্বা if-এর সারি দিয়ে কয়েক রকম কাজের একটি বেছে নেওয়া হচ্ছে, সেখানে strategy pattern কাজে লাগতে পারে।" },
            { title: "Pattern হলো পরিচিত একটি সমাধানের নাম", text: "Design pattern হলো পরিচিত একটি সমাধান, যার একটি নাম আছে। তাই দলের কেউ \"এখানে observer দিন\" বললেই সবাই বোঝে। Strategy একটি নিয়মের জায়গায় আরেকটি বসাতে দেয়। Factory ঠিক করে কোন object বানানো হবে। Observer কিছু বদলালে অনেককে খবর দেয়। Adapter পুরোনো interface-কে নতুনটির সঙ্গে মেলায়। আর decorator কোনো object-কে মুড়িয়ে তাতে বাড়তি কাজ যোগ করে। Interview-এ সংজ্ঞা মুখস্থ বলার চেয়ে নিজের project থেকে ছোট একটি উদাহরণ দেওয়া ভালো। আগে সমস্যাটি দেখুন, সহজভাবে লিখুন, আর সত্যিই দরকার হলে তবেই pattern আনুন।" }
        ],
        mistakes: ["একটিও উদাহরণ দিতে না পেরে শুধু পাঁচটি নাম মুখস্থ বলা।", "একটিই রূপ থাকবে জেনেও প্রতিটি class-এর জন্য interface বানানো।", "Parent-এ যে function আছে, child class-এ সেটি call করলে \"not supported\" error দেওয়া।"],
        takeaways: ["SOLID-এর প্রতিটি নীতি আসলে একটিই প্রশ্ন করে: পরের বদলটি করতে কত কষ্ট হবে?", "সহজভাবে শুরু করুন, আর সত্যিকারের সমস্যা এলে তবেই pattern আনুন।"],
        questions: [
            { prompt: "নতুন কোনো payment type যোগ করতে গেলেই Checkout-এর লম্বা if-এর সারি বদলাতে হয়। কোন নীতিটি সবচেয়ে স্পষ্টভাবে ভাঙছে?", options: ["Open/closed", "Liskov substitution", "কোনোটিই নয়, লম্বা if-এর সারি সবসময় ঠিক"], explanation: "Checkout-এ হাত না দিয়েই নতুন payment type নেওয়া যাওয়ার কথা। এখানে strategy বা factory কাজে লাগতে পারে।" },
            { prompt: "Bird-এ fly() আছে। Penguin, Bird থেকে inherit করেছে, কিন্তু fly() call করলে error দেয়। সমস্যাটি কী?", options: ["Penguin-এর interface বেশি হয়ে গেছে", "যেখানে Bird লাগে, তার সব জায়গায় Penguin দেওয়া যায় না", "fly() private হওয়া উচিত ছিল"], explanation: "এতে Liskov substitution ভাঙে। সব পাখি ওড়ে না, তাই Bird-এ fly() থাকাই উচিত নয়।" }
        ],
        exercise: {
            title: "Checkout-এ হাত না দিয়ে discount যোগ করুন",
            detail: "এই lesson-এর কোড দিয়ে শুরু করুন, আর g++ -std=c++17 দিয়ে compile করুন।\n\nধাপ ১ — Discount নামে একটি interface যোগ করুন, তাতে থাকবে int apply(int taka) const। এরপর NoDiscount আর StudentDiscount (১০ শতাংশ ছাড়) বানান।\nধাপ ২ — Checkout যেন একটি delivery নিয়ম আর একটি discount নেয়। আগে discount দিন, তারপর কমে যাওয়া দাম ধরে delivery fee হিসাব করুন।\nধাপ ৩ — পরীক্ষা করুন: student discount আর FreeOverLimit থাকলে 1000 টাকা হবে 900 + 80 = 980। Discount না থাকলে হবে 1000।\nধাপ ৪ — Checkout-এ হাত না দিয়ে FestivalDiscount (200 টাকা ছাড়, তবে কখনো 0-এর নিচে নয়) যোগ করুন। কোন দুটি SOLID নীতির জন্য কাজটি সহজ হলো, comment-এ লিখুন।",
            proof: "আপনার C++ কোড, পরীক্ষার output আর comment এখানে পেস্ট করুন।"
        }
    },
    design_system: {
        title: "System design-এর শুরু: একটি URL shortener",
        objectives: ["System design-এর প্রশ্নে ধাপে ধাপে এগোতে পারবেন: কী করতে হবে, সংখ্যা কত, কী data থাকবে, নকশা, আর কোথায় চাপ পড়বে।", "Cache, load balancer, replica বা queue কখন কাজে লাগে, বুঝিয়ে বলতে পারবেন।"],
        blocks: [
            { title: "শুরু করুন কী দরকার আর আনুমানিক সংখ্যা দিয়ে", text: "আগেই ছবি আঁকতে বসবেন না। আগে জিজ্ঞেস করুন system-কে কী করতে হবে আর কতজন ব্যবহার করবে, তারপর মোটামুটি একটি হিসাব করুন। এখানকার সংখ্যাগুলো আমাদের বানানো উদাহরণ। Interview-এ আপনি কী ধরে নিচ্ছেন বলুন, আর interviewer-এর সঙ্গে মিলিয়ে নিন। এই হিসাব থেকে একটি দরকারি কথা জানা যায়: মানুষ link যত বানায়, খোলে তার প্রায় ১০০ গুণ, আর সব data সাধারণ একটি database-এই ধরে যায়। তাই নকশায় সবার আগে পড়ার কাজটি দ্রুত হতে হবে।" },
            { title: "Data, API আর সহজ একটি নকশা", text: "একটি random code বানিয়ে unique key দিয়ে রাখুন। Code-টি আগে থেকেই থাকলে আরেকটি বানান। 302 redirect দিলে প্রতিটি visit গোনা যায়। কিন্তু 301 দিলে browser সেটি মনে রাখে, পরের বার হয়তো আপনার server-এ আর আসেই না। App server নিজের memory-তে জরুরি কিছু রাখে না, তাই load balancer-এর পেছনে সহজেই আরও server বসানো যায়। জনপ্রিয় link-গুলো cache-এ তৈরি থাকে, তাই বেশির ভাগ সময় database পর্যন্ত যেতেই হয় না।" },
            { title: "কোথায় চাপ পড়বে, খুঁজে বের করুন", text: "প্রতিটি উন্নতির বদলে কিছু ছাড়তে হয়, আর interviewer সেটিই শুনতে চান। Cache পুরোনো data দেখাতে পারে, তাই একটি তথ্য সেখানে কতক্ষণ থাকবে ঠিক করুন। Replica মূল database-এর চেয়ে একটু পিছিয়ে থাকতে পারে। Queue থাকলে ব্যবহারকারী তাড়াতাড়ি উত্তর পান, কিন্তু কাজটি শেষ হয় একটু পরে। সংখ্যা দেখে দরকার মনে হলে তবেই নতুন কিছু যোগ করুন। এই উদাহরণে backup-সহ একটি database আর ছোট একটি cache দিয়েই ভালো শুরু হয়।" }
        ],
        mistakes: ["কতজন ব্যবহার করবেন তা না জেনেই দশটি বাক্স এঁকে ফেলা।", "সেকেন্ডে মাত্র একটি request আসে, তবু microservice, queue আর ভাগ করা database বসানো।", "একটি tool-এর নাম বলা, কিন্তু সেটি কোন সমস্যা মেটায় আর তার বদলে কী ছাড়তে হয়, না বলা।"],
        takeaways: ["ধাপগুলো এই ক্রমে: কী দরকার, সংখ্যা কত, data আর API, সহজ নকশা, আর কোথায় চাপ পড়বে।", "নতুন প্রতিটি অংশ একটি সমস্যা মেটায়, আবার নতুন একটি ঝামেলাও আনে।"],
        questions: [
            { prompt: "মানুষ link যত বানায়, খোলে তার ১০০ গুণ। সবার আগে কোনটি কাজে দেবে?", options: ["জনপ্রিয় link-গুলোর জন্য একটি cache", "Application-কে ১২টি service-এ ভাগ করা", "Short code আরও লম্বা করা"], explanation: "এখানে পড়ার কাজটিই বেশি, আর একই জনপ্রিয় link বারবার পড়া হয়। Cache থাকলে database-এ না গিয়েই উত্তর দেওয়া যায়।" },
            { prompt: "Welcome email পাঠাতে ৪ সেকেন্ড লাগে, আর sign-up-এর সময় ব্যবহারকারীকে ততক্ষণ বসে থাকতে হয়। কী বদলালে ভালো হয়?", options: ["ব্যবহারকারীকে একটু ধৈর্য ধরতে বলা", "আরও বড় database নেওয়া", "Email-টি queue-তে রেখে দেওয়া, পরে worker পাঠাবে"], explanation: "Email পাঠানো শেষ না হলেও পেজে উত্তর দেখানো যায়। আর কোনো সমস্যা হলে worker পরে আবার চেষ্টা করতে পারে।" }
        ],
        exercise: {
            title: "ডাক্তারের appointment নেওয়ার system সাজান",
            detail: "রোগী দেখেন কোন সময়গুলো খালি, আর একটি বেছে নেন। দুজন কখনো একই সময় পাবেন না।\n\nধাপ ১ — System-কে করতেই হবে, এমন তিনটি কাজ লিখুন। আর মালিককে জিজ্ঞেস করার মতো দুটি প্রশ্ন লিখুন।\nধাপ ২ — ধরে নিন ডাক্তার 200 জন, প্রত্যেকের দিনে 20টি appointment, আর প্রতিটি booking-এর জন্য পেজ দেখা হয় 50 বার। দিনে কয়টি booking, দিনে কতবার পেজ দেখা হয়, আর সেকেন্ডে কতবার, হিসাব করুন।\nধাপ ৩ — মূল table-গুলো আর চারটি API endpoint লিখুন। একই সময় দুজনকে দেওয়া আটকায়, database-এর এমন নিয়মটি দেখান।\nধাপ ৪ — তীরচিহ্ন দিয়ে সহজ একটি নকশা লিখে দেখান। কোন দুটি জায়গায় চাপ পড়তে পারে, প্রতিটির একটি সমাধান কী, আর তাতে কী ছাড়তে হবে, লিখুন।",
            proof: "কী দরকার, সংখ্যার হিসাব, table, endpoint, নকশা আর চাপ পড়ার জায়গাগুলো এখানে পেস্ট করুন।"
        }
    },
    delivery_docker_ci: {
        title: "Docker আর continuous integration",
        objectives: ["ছোট একটি app-কে Docker image বানিয়ে container হিসেবে চালাতে পারবেন।", "প্রতিটি push আর pull request-এ GitHub দিয়ে নিজে থেকেই test চালাতে পারবেন।"],
        blocks: [
            { title: "Image, container, Dockerfile", text: "Image হলো একটি তৈরি package: তাতে থাকে আপনার app, তার library আর দরকারি ফাইল। Container হলো সেই image-এর চলতে থাকা একটি কপি, যা অন্য প্রোগ্রাম থেকে আলাদা থাকে। এটি host-এর kernel-ই ব্যবহার করে, তাই পুরো একটি virtual machine-এর চেয়ে অনেক তাড়াতাড়ি চালু হয়। Package-এর ফাইলগুলো বাকি সবকিছুর আগে কপি করুন। Docker আগে করা ধাপ আবার কাজে লাগায়, তাই তখন শুধু library বদলালেই npm ci আবার চলে। আর USER node লিখলে app administrator হিসেবে চলে না।" },
            { title: "Container-এ নতুনরা যেখানে আটকে যান", text: "Container-এর ভেতরে 127.0.0.1 মানে container নিজে, আপনার কম্পিউটার নয়। পেজ না খুললে বেশির ভাগ সময় কারণ এটিই। App-কে 0.0.0.0-তে listen করান, আর চালানোর সময় -p দিন। Container বানানোই হয় ফেলে দিয়ে আবার চালু করার জন্য, তাই জরুরি data তার ভেতরে রাখবেন না। তার জন্য volume বা বাইরের একটি database নিন। .env ফাইল image-এ কপি করবেন না, কারণ image যার হাতে যাবে, সে-ই তা পড়তে পারবে। Password বা key দিন container চালানোর সময়।" },
            { title: "GitHub Actions দিয়ে continuous integration", text: "Continuous integration (CI) মানে, কেউ কিছু বদলালেই পরিষ্কার একটি কম্পিউটারে নিজে থেকে build আর test হয়ে যায়। Test-এ সমস্যা হলে merge করার আগেই pull request-এ লাল চিহ্ন দেখা যায়। Continuous delivery আরও এক ধাপ এগিয়ে: যে version সব test-এ pass করে, সেটি প্রকাশের জন্য তৈরিও থাকে। শুরু করুন এই ছোট ফাইলটি দিয়ে। পরে Docker image বানানোর ধাপও যোগ করতে পারেন। আর protected branch চালু করলে, test-এ আটকে যাওয়া কাজ কেউ merge করতে পারবেন না।" }
        ],
        mistakes: ["Container-এর ভেতরে শুধু 127.0.0.1-এ listen করা।", ".env, node_modules বা .git-ও image-এ কপি করে ফেলা।", "CI-তে test-এ সমস্যা হলে কারণ ঠিক না করে test-টিকে এমন করে দেওয়া, যেন ফেল করলেও কিছু না হয়।"],
        takeaways: ["Image হলো তৈরি package, আর container হলো তার চলতে থাকা একটি কপি।", "যে-ই যা বদলান, CI প্রতিবার একই পরীক্ষা চালায়।"],
        questions: [
            { prompt: "একটি container মুছে একই image থেকে নতুন একটি চালু করলেন। যে ফাইল শুধু পুরোনো container-এর ভেতরে ছিল, তার কী হবে?", options: ["নতুন container-এ চলে আসবে", "হারিয়ে যাবে", "Image-এর অংশ হয়ে যাবে"], explanation: "নতুন container আবার image থেকেই শুরু হয়। যে data রাখতে হবে, তা volume বা database-এ রাখুন।" },
            { prompt: "Dockerfile-এ অন্য ফাইলের আগে package*.json কপি করা হয় কেন?", options: ["Node.js নামের ক্রম ধরে ফাইল পড়ে, তাই", "এতে source code লুকানো থাকে, তাই", "শুধু আপনার কোড বদলালে Docker যেন আগে install করা library আবার কাজে লাগাতে পারে"], explanation: "কোনো ধাপ যা যা ব্যবহার করে, সেগুলো না বদলালে Docker ধাপটি আর নতুন করে করে না। তাই পরের build অনেক দ্রুত হয়।" }
        ],
        exercise: {
            title: "আপনার API-টিকে Docker-এ চালান আর test করুন",
            detail: "REST lesson-এর API বা নিজের যেকোনো ছোট app নিন। একটি GitHub account লাগবে। প্রথম দুই ধাপে Docker-ও লাগবে।\n\nধাপ ১ — npm init -y আর npm install চালান, তাতে package.json আর package-lock.json তৈরি হবে। Server-কে 0.0.0.0-তে listen করান। Dockerfile আর .dockerignore ফাইল যোগ করুন।\nধাপ ২ — Image build করে container চালান। নিজের কম্পিউটার থেকে curl দিয়ে দেখুন উত্তর আসে কি না।\nধাপ ৩ — package.json-এ test script হিসেবে node --test লিখুন, ছোট একটি test লিখুন, আর workflow ফাইলটি যোগ করুন। Push করে Actions tab খুলুন।\nধাপ ৪ — নতুন একটি branch-এ ইচ্ছা করে test ভাঙুন, আর একটি pull request খুলুন। লাল চিহ্ন দেখুন, test ঠিক করুন, তারপর দেখুন সেটি সবুজ হয়।",
            proof: "আপনার Dockerfile আর workflow ফাইল এখানে পেস্ট করুন। সঙ্গে দুটি run-এর link বা output দিন: একটি যেখানে test আটকে গেছে, আরেকটি যেখানে pass করেছে।"
        }
    },
    delivery_cloud: {
        title: "Cloud-এর শুরু: আপনার app আসলে কোথায় চলে",
        objectives: ["Virtual machine, app platform আর function-এর তফাত বলতে পারবেন, আর cloud-এর মূল অংশগুলোর নাম জানবেন।", "খরচের সীমা, backup আর সহজ monitoring রেখে ছোট একটি app প্রকাশ করতে পারবেন।"],
        blocks: [
            { title: "App চালানোর পরিচিত তিনটি উপায়", text: "Cloud মানে internet দিয়ে কম্পিউটার আর নানা সেবা ভাড়া নেওয়া। যতটুকু ব্যবহার করেন, দাম দেন ততটুকুর। একেক কোম্পানি একেক নাম দেয়, কিন্তু মূল অংশ একই: compute কোড চালায়, storage ফাইল রাখে, database তথ্য রাখে, আর network এগুলোকে জোড়া দেয় ও নিরাপদ রাখে। নিজে যত কম সামলাবেন, তত তাড়াতাড়ি শুরু করতে পারবেন, তবে নিজের মতো বদলানোর সুযোগও তত কম। প্রথমবারের জন্য app platform ভালো। Git repository বা container দিলেই সেটি app চালায়, আর HTTPS-ও দিয়ে দেয়।" },
            { title: "Region, setting আর গোপন key", text: "ব্যবহারকারীদের কাছের region বেছে নিন। Data কোন দেশে রাখতে হবে, তা নিয়ে আইন বা গ্রাহকের কোনো শর্ত আছে কি না, আগে দেখে নিন। Region-এর ভেতরের আলাদা আলাদা জায়গাকে বলে zone। দুটি zone-এ রাখলে একটি বন্ধ হলেও app চলতে পারে। নিজের কম্পিউটার, পরীক্ষার site আর live site, সব জায়গায় একই কোড রাখুন, শুধু setting বদলান। জরুরি কোনো setting না থাকলে app যেন শুরুতেই থেমে যায়। পরে অদ্ভুত error খোঁজার চেয়ে শুরুতেই পরিষ্কার error পাওয়া ভালো। আর যার যতটুকু অনুমতি দরকার, তাকে শুধু ততটুকুই দিন।" },
            { title: "প্রকাশ করার পরে", text: "Site খুলল মানেই কাজ শেষ নয়। তিনটি জিনিসে চোখ রাখুন: কয়টি request-এ সমস্যা হচ্ছে, উত্তর আসতে কত সময় লাগছে, আর server-এর ওপর কত চাপ। Backup থেকে কখনো data ফিরিয়ে এনে না দেখলে জানবেন না সেটি কাজ করে কি না। খরচও হঠাৎ বেড়ে যেতে পারে। ভুলে চালু রেখে দেওয়া server প্রতি ঘণ্টায় টাকা কাটে, তাই প্রথম দিনেই budget alert দিন। অনেক কোম্পানির free plan আছে, কিন্তু তার সীমা বদলায়। তাই শুরু করার আগে এখনকার পেজটি পড়ে নিন।" }
        ],
        mistakes: ["Budget alert না দিয়ে পরীক্ষার server সপ্তাহের পর সপ্তাহ চালু রাখা।", "রোজকার কাজে মূল administrator account ব্যবহার করা।", "এমন backup রাখা, যা থেকে কেউ কখনো data ফিরিয়ে এনে দেখেননি।"],
        takeaways: ["যে উপায়ে নিজেকে সবচেয়ে কম সামলাতে হয়, সেটি দিয়েই শুরু করুন।", "প্রকাশ করার আগে পাঁচটি জিনিস লাগে: খরচের সীমা, health check, log, backup আর আগের version-এ ফেরার উপায়।"],
        questions: [
            { prompt: "দুজন শিক্ষার্থী এই সপ্তাহেই ছোট একটি web app online-এ দিতে চান। শুরুতে কোনটি নেওয়া ভালো?", options: ["Server কিনে নিজেদের data centre বানানো", "এমন app platform, যা Git repository থেকেই app চালায়", "Private network-সহ পাঁচটি virtual machine"], explanation: "এতে নিজেদের সবচেয়ে কম সামলাতে হয়। পরে আরও নিয়ন্ত্রণ দরকার হলে তখন বদলে নেওয়া যায়।" },
            { prompt: "Live site-এর database password কোথায় রাখা উচিত?", options: ["Hosting service-এর secret setting-এ", "কোডের একটি comment-এ", "README-তে, যাতে দলের সবাই খুঁজে পায়"], explanation: "তাহলে কোড অন্যকে দেওয়া নিরাপদ, আর নতুন version না বানিয়েই password বদলানো যায়।" }
        ],
        exercise: {
            title: "আপনার app কীভাবে প্রকাশ করবেন, লিখুন",
            detail: "এটি করতে cloud account বা payment card লাগবে না।\n\nধাপ ১ — নিজের project-এর জন্য virtual machine, app platform বা function-এর একটি বেছে নিন। দুটি কারণ আর একটি অসুবিধা লিখুন।\nধাপ ২ — একটি কোম্পানির এখনকার দামের পেজটি পড়ুন। Free plan-এ কী কী আছে, সীমা কত, আর কোন তারিখে পড়েছেন, লিখুন।\nধাপ ৩ — আপনার app-এ কোন কোন setting আর গোপন key লাগে, তালিকা করুন। এই lesson-এ শুরুতেই যেভাবে setting যাচাই করা হয়েছে, প্রতিটির জন্য তা যোগ করুন। একটি /health পেজও রাখুন।\nধাপ ৪ — কোনো release খারাপ হলে কী করবেন, লিখুন: কীভাবে টের পাবেন, কে সিদ্ধান্ত নেবেন, আর আগের ভালো version-এ ফিরতে ঠিক কী কী করবেন।",
            proof: "কোনটি বেছে নিলেন, তারিখ আর link-সহ দামের তথ্য, setting আর /health-এর কোড, আর আপনার পরিকল্পনা এখানে পেস্ট করুন।"
        }
    },
    team_agile: {
        title: "Requirement, Agile আর দলে কাজ করা",
        objectives: ["অস্পষ্ট একটি চাওয়াকে ছোট ছোট user story-তে ভাগ করতে পারবেন, যার প্রতিটিতে লেখা থাকবে কাজ শেষ হয়েছে কীভাবে বুঝবেন।", "Agile আর Scrum সহজ কথায় বোঝাতে পারবেন, আর ছোট একটি sprint-এর পরিকল্পনা করতে পারবেন।"],
        blocks: [
            { title: "ইচ্ছা থেকে পরিষ্কার কাজ", text: "ধরুন কেউ বললেন, \"Booking সহজ করুন।\" এটি একটি ইচ্ছা। User story হলো এমন: রোগী হিসেবে আমি শুধু খালি সময়গুলো দেখতে চাই, যাতে অন্য কেউ নিয়ে ফেলেছে এমন সময় বেছে না ফেলি। Project-এর বেশির ভাগ ঝামেলা শুরু হয় এমন চাওয়া থেকে, যা দুজন দুভাবে বোঝেন। তাই জিজ্ঞেস করুন কার দরকার, কেন দরকার, আর কাজ শেষ হয়েছে তা দুজনেই কীভাবে বুঝবেন। \"শেষ হবে যখন\" তালিকাটিই পরে আপনার test হয়ে যায়। এখন কী বানাবেন না, সেটিও লিখে রাখুন।" },
            { title: "Agile আর Scrum", text: "Waterfall পদ্ধতিতে দল আগে সবটা পরিকল্পনা করে, তারপর সবটা বানায়, তারপর সবটা পরীক্ষা করে। যখন চাওয়া প্রায় বদলায় না, তখন এটি চলে। Agile দল আগে ছোট কিন্তু কাজে লাগে এমন একটি অংশ বানায়, দেখায়, মতামত শোনে, তারপর ঠিক করে নেয়। Agile-এর একটি জনপ্রিয় নিয়ম হলো Scrum। এতে ১ থেকে ৪ সপ্তাহের ছোট ছোট সময় ধরে কাজ হয়, একে বলে sprint। শুরুতে পরিকল্পনা হয়, প্রতিদিন ১৫ মিনিটের একটি আলোচনা হয়, আর শেষে কাজ দেখানো হয় এবং পরেরবার কীভাবে আরও ভালো করা যায় তা নিয়ে কথা হয়। আরেকটি পদ্ধতি হলো Kanban। সেখানে board-এ কাজের card এক ঘর থেকে আরেক ঘরে যায়, আর একসঙ্গে কয়টি কাজ চলবে তার একটি সীমা থাকে।" },
            { title: "ভালো সহকর্মী হওয়া", text: "দল তাঁর ওপরই ভরসা করে, যিনি নিজের কাজের খবর সবাইকে জানান। কী শেষ হলো, এরপর কী করবেন, আর কোথায় আটকে আছেন, বলুন, আর দেরি না করে বলুন। প্রায় এক ঘণ্টা আটকে থাকলে সাহায্য চান, আর কী কী চেষ্টা করেছেন তা দেখান। কত সময় লাগবে, তা আসলে একটি অনুমান। তাই বড় কাজকে এমন ছোট ছোট অংশে ভাগ করুন, যার প্রতিটি এক দিন বা তার কমে শেষ হয়। অনুমান ভুল হলে দলকে জানান। আর code review-তে কথা বলুন কোড নিয়ে, মানুষটিকে নিয়ে নয়।" }
        ],
        mistakes: ["কাজ শেষ হয়েছে কীভাবে বোঝা যাবে, কেউ তা বলতে পারার আগেই কোড শুরু করা।", "প্রতিদিনের ছোট আলোচনাকে manager-এর কাছে লম্বা report বানিয়ে ফেলা।", "দেরি হবে জেনেও শেষ দিন পর্যন্ত চেপে রাখা।"],
        takeaways: ["ভালো user story বলে কার দরকার, কী দরকার আর কেন। আর কাজ শেষ হলো কি না, তা পরীক্ষা করার উপায়ও লেখা থাকে।", "ছোট ছোট অংশে কাজ করুন, তাড়াতাড়ি দেখান, আর আটকে গেলে দেরি না করে বলুন।"],
        questions: [
            { prompt: "কোন \"শেষ হবে যখন\" কথাটি পরীক্ষা করা সবচেয়ে সহজ?", options: ["পেজটি ব্যবহার করতে আরাম লাগে", "Search দ্রুত আর আধুনিক", "যে নাম নেই তা খুঁজলে \"কিছু পাওয়া যায়নি\" দেখায়"], explanation: "নিজে করে দেখলেই বোঝা যায় কথাটি সত্যি কি না। কিন্তু \"আরাম\" বা \"আধুনিক\" একেকজনের কাছে একেক রকম।" },
            { prompt: "Sprint review কেন করা হয়?", options: ["শেষ হওয়া কাজ দেখিয়ে মতামত নেওয়ার জন্য", "কে ভুল করেছেন তা বের করার জন্য", "পরের sprint-এর কোড লেখার জন্য"], explanation: "মতামত শুনে দল ঠিক করে এরপর কী করবে। আর দল কীভাবে কাজ করছে, সে কথা হয় retrospective-এ।" }
        ],
        exercise: {
            title: "এক সপ্তাহের একটি sprint সাজান",
            detail: "নিজের project নিন, নয়তো এটি: hostel-এ কে কবে রান্না করবে, তা ভাগ করার ছোট একটি app।\n\nধাপ ১ — কিছু বানানোর আগে ব্যবহারকারীকে জিজ্ঞেস করবেন, এমন তিনটি প্রশ্ন লিখুন।\nধাপ ২ — পাঁচটি user story লিখুন। প্রতিটিতে দুই-তিনটি \"শেষ হবে যখন\" কথা দিন। যেটি সবচেয়ে বেশি কাজে লাগবে, সেটি ওপরে রেখে সাজান।\nধাপ ৩ — এক সপ্তাহের জন্য একটি লক্ষ্য ঠিক করুন, আর শুধু সেই লক্ষ্যের story-গুলো নিন। এক দিন বা তার কমে শেষ হয়, এমন ছোট কাজে ভাগ করুন।\nধাপ ৪ — ধরুন একদিন কোথাও আটকে গেছেন। সেদিন দলকে কী জানাবেন, পরিষ্কার করে লিখুন। আর retrospective-এ বলার মতো একটি কথাও লিখুন।",
            proof: "আপনার প্রশ্ন, সাজানো story, sprint-এর লক্ষ্য, ছোট কাজগুলো, দলকে জানানো কথা আর retrospective-এর কথাটি এখানে পেস্ট করুন।"
        }
    },
    ai_engineering: {
        title: "Software engineer-এর জন্য AI: ব্যবহার, যাচাই আর তৈরি",
        objectives: ["Language model কী করে আর কেন ভুল করতে পারে, সহজ কথায় বলতে পারবেন।", "নিরাপদে AI-এর সাহায্য নিতে পারবেন, আর model-এর উত্তর প্রোগ্রামে ব্যবহারের আগে যাচাই করতে পারবেন।"],
        blocks: [
            { title: "Language model আসলে কী করে", text: "Machine learning-এ মানুষ সব নিয়ম লিখে দেয় না, প্রোগ্রাম অনেক উদাহরণ দেখে নিজেই ধরন শিখে নেয়। Large language model শিখেছে বিপুল পরিমাণ লেখা থেকে। এরপর কী আসতে পারে, তা অনুমান করে সে টুকরো টুকরো করে (token) উত্তর লেখে। কোনো উৎসের সঙ্গে জুড়ে না দিলে সে তথ্য খুঁজে দেখে না। তাই খুব নিশ্চিত শোনালেও উত্তর ভুল হতে পারে, একে বলে hallucination। আবার একই প্রশ্নে দুবার দুরকম উত্তরও আসতে পারে।" },
            { title: "নিজের দক্ষতা না হারিয়ে AI দিয়ে কোড করা", text: "আগে নিজে চেষ্টা করুন, তারপর hint বা ব্যাখ্যা চান। এতে বেশি শেখা হয়, আর সব interview-এ তো AI পাবেন না। কী করতে চান, ঠিক কোন error এসেছে, আপনার কোড আর কী কী চেষ্টা করেছেন, সব জানান। যে কোড পেলেন, তাকে অচেনা কারও লেখা কোডের মতো দেখুন: পড়ুন, পরীক্ষা করুন, আর যে library-র কথা বলেছে তা সত্যিই আছে কি না দেখুন। Password, গ্রাহকের data বা গোপন কোড দেবেন না। যা জমা দিচ্ছেন তার দায়িত্ব আপনার, তাই কোর্স বা কোম্পানির নিয়ম মেনে চলুন।" },
            { title: "Feature বানানোর সময় model-এর উত্তর চোখ বুজে মানবেন না", text: "Model-এর উত্তরকে ব্যবহারকারীর input-এর মতোই ধরুন: গঠন আর মান ঠিক আছে কি না দেখুন, আর ঠিক না হলে কী হবে তা আগেই ঠিক করে রাখুন। Feature-এ নিজের document লাগলে আগে দরকারি অংশটি খুঁজে বের করুন, তারপর প্রশ্নের সঙ্গে model-কে দিন। একে বলে retrieval-augmented generation (RAG)। প্রশ্নের একটি নির্দিষ্ট তালিকা দিয়ে feature-টি বারবার পরীক্ষা করুন, খরচে চোখ রাখুন, আর API key রাখুন server-এ। যে সিদ্ধান্তে কারও জীবনে প্রভাব পড়ে, সেটি একজন মানুষের দেখে দেওয়া উচিত।" }
        ],
        mistakes: ["AI-এর এমন কোড কপি করা, যা নিজে বুঝিয়ে বলতে পারেন না।", "Password, গ্রাহকের data বা গোপন কোড সবার জন্য খোলা কোনো AI tool-এ দেওয়া।", "যাচাই না করেই model-এর উত্তর প্রোগ্রামে ব্যবহার করা।"],
        takeaways: ["Language model লেখা অনুমান করে। তাই একই সঙ্গে এটি কাজেও লাগতে পারে, আবার ভুলও হতে পারে।", "AI-এর উত্তর ব্যবহারকারীর input-এর মতোই যাচাই করুন, আর উত্তর ঠিক না হলে কী হবে তা আগেই ঠিক রাখুন।"],
        questions: [
            { prompt: "AI tool এমন একটি library function-এর কথা বলল, যা আগে কখনো দেখেননি। সবার আগে কী করবেন?", options: ["ব্যবহার করে ফেলব, কারণ tool-টি বেশ নিশ্চিত হয়ে বলেছে", "Official documentation-এ খুঁজব, আর ছোট একটি test চালাব", "Tool-কেই জিজ্ঞেস করব সে নিশ্চিত কি না, আর তার কথা মেনে নেব"], explanation: "Model এমন function বানিয়ে বলতে পারে, যা দেখতে একদম আসলের মতো। Documentation আর ছোট একটি test দেখলেই সত্যিটা জানা যায়।" },
            { prompt: "Model-এর দেওয়ার কথা মিনিটের সংখ্যা, দিল \"প্রায় এক ঘণ্টা\"। আপনার প্রোগ্রামের কী করা উচিত?", options: ["উত্তরটি বাদ দিয়ে আগে থেকে ঠিক করা নিরাপদ একটি পরিকল্পনা নেওয়া", "লেখাটি যেমন আছে তেমনই database-এ রাখা", "পুরো প্রোগ্রাম বন্ধ করে দেওয়া"], explanation: "Model-এর উত্তর যেকোনো সময় ভুল গঠনে আসতে পারে। যাচাই থাকলে আর বিকল্প কিছু তৈরি থাকলে feature-টি তবু চলতে থাকে।" }
        ],
        exercise: {
            title: "AI-এর উত্তর যাচাই করুন, আর feature-টি নিরাপদ করুন",
            detail: "Node.js লাগবে। AI chat tool থাকলে ভালো, না থাকলেও চলবে।\n\nধাপ ১ — এই lesson-এর readPlan কোডটি plan.mjs নামে রাখুন। node:test দিয়ে এগুলোর test লিখুন: ঠিক উত্তর, JSON নয় এমন লেখা, এমন level যা নেই, আর minutes যখন 0, 20.5 বা \"20\"।\nধাপ ২ — Model কখনো কখনো বাড়তি লেখার মধ্যে JSON দেয়, যেমন Here is your plan: {...}। পুরোটা বাদ দেবেন, নাকি শুধু JSON অংশটি নেবেন, ঠিক করুন। তার test লিখুন, আর কেন এমন করলেন বলুন।\nধাপ ৩ — আগে লেখা নিজের ছোট একটি function নিন। AI tool বা কোনো বন্ধুকে বলুন তাতে একটি bug বা বাদ পড়া edge case খুঁজতে। কথাটি সত্যি কি না, test দিয়ে দেখুন, আর কী পেলেন লিখুন।\nধাপ ৪ — পরের project-এ আপনার দল কীভাবে AI ব্যবহার করবে, তার তিনটি নিয়ম লিখুন।",
            proof: "Output-সহ আপনার test, ধাপ ২-এর সিদ্ধান্ত, ধাপ ৩-এ যা পেলেন আর নিয়ম তিনটি এখানে পেস্ট করুন।"
        }
    },
    career_hr: {
        title: "HR আর behavioural interview-এর অনুশীলন",
        objectives: ["এক মিনিটে পরিষ্কার করে নিজের পরিচয় দিতে পারবেন, আর STAR দিয়ে behavioural প্রশ্নের উত্তর দিতে পারবেন।", "নিজের দুর্বলতা, বেতন আর কোম্পানিকে কী জিজ্ঞেস করবেন, এসবের সৎ উত্তর তৈরি রাখতে পারবেন।"],
        blocks: [
            { title: "এক মিনিটে আপনার পরিচয়", text: "\"নিজের সম্পর্কে বলুন\", সাধারণত এটিই প্রথম প্রশ্ন। তাই বলতে সহজ লাগা পর্যন্ত অনুশীলন করুন। তিনটি কথা রাখুন: এখন আপনি কী করছেন, একটি project যা তার প্রমাণ, আর এরপর এই চাকরিটিই কেন চান। CV পড়ে শোনাবেন না, জীবনের গল্পও নয়। কোন কাজটি আপনি নিজে করেছেন, পরিষ্কার করে বলুন। এখানকার উদাহরণের মানুষটি বানানো। আপনি শুধু নিজের সত্যি কথা বলুন, কারণ interviewer খুঁটিয়ে জানতে চাইবেন। ঘড়ি ধরে মুখে বলে দেখুন, প্রায় এক মিনিটই যথেষ্ট।" },
            { title: "STAR: ছোট একটি সত্যি গল্প বলুন", text: "Behavioural প্রশ্ন প্রায়ই শুরু হয় \"এমন একটি সময়ের কথা বলুন, যখন\" দিয়ে। STAR মানে কী অবস্থা ছিল, আপনার দায়িত্ব কী ছিল, আপনি কী করলেন, আর ফল কী হলো। পাঁচটি সত্যি গল্প তৈরি রাখুন: একটি কঠিন bug, কারও সঙ্গে মতের অমিল, নিজের একটি ভুল, সময়ের চাপ, আর তাড়াতাড়ি শিখে নেওয়া কিছু। একটি গল্প দিয়েই কয়েকটি প্রশ্নের উত্তর হয়ে যেতে পারে। নিজের কাজে বলুন \"আমি\", দলের কাজে \"আমরা\"। বেশির ভাগ সময় বলুন আপনি কী করেছেন। ভুলের গল্পে অন্যকে দোষ দেবেন না, বলুন তারপর নিজে কী বদলেছেন।" },
            { title: "কঠিন প্রশ্ন, সৎ উত্তর", text: "\"আমি বেশি পরিশ্রম করি\"-র মতো মুখস্থ উত্তর interviewer সহজেই ধরে ফেলেন। এর চেয়ে ছোট একটি সত্যিকারের দুর্বলতা বলুন, আর তা কাটাতে কী করছেন সেটিও বলুন। বেতনের প্রশ্ন আসার আগেই জেনে নিন এমন কাজে সাধারণত কত দেয়, তারপর ভদ্রভাবে একটি range বলুন। Interview-এর আগে কোম্পানির website পড়ুন আর তাদের product ব্যবহার করে দেখুন। তাহলে কেন সেখানে কাজ করতে চান, নির্দিষ্ট করে বলতে পারবেন। সব সময় জিজ্ঞেস করার মতো দুটি প্রশ্ন নিয়ে যান, যেমন কোড কীভাবে review হয়। যে ভাষায় interview হবে, সেই ভাষাতেই অনুশীলন করুন। শেষে কী কী প্রশ্ন এসেছিল লিখে রাখুন।" }
        ],
        mistakes: ["নিখুঁত একটি উত্তর মুখস্থ করা, আর প্রশ্ন একটু ঘুরিয়ে করলেই খেই হারানো।", "শুধু \"আমরা\" বলা। তখন কেউ বোঝেন না আপনি নিজে কী করেছেন।", "বানানো অভিজ্ঞতার কথা বলা। পরের প্রশ্নেই তা ধরা পড়ে যায়।"],
        takeaways: ["নিজের পরিচয় আর পাঁচটি সত্যি STAR গল্প তৈরি রাখুন।", "সৎ থাকুন, নির্দিষ্ট করে বলুন, আর শেষে ভালো দুটি প্রশ্ন করুন।"],
        questions: [
            { prompt: "STAR দিয়ে উত্তর দিতে গিয়ে কোন অংশে সবচেয়ে বেশি সময় দেবেন?", options: ["কী অবস্থা ছিল (Situation)", "আপনি কী করেছেন (Action)", "ফল কী হলো (Result)"], explanation: "আপনি কীভাবে ভাবেন আর কাজ করেন, তা Action থেকেই বোঝা যায়। অবস্থার কথা ছোট করে বলুন, আর শেষ করুন পরিষ্কার একটি ফল দিয়ে।" },
            { prompt: "\"আপনার সবচেয়ে বড় দুর্বলতা কী?\" এর কোন উত্তরটি সবচেয়ে ভালো?", options: ["\"আমার কোনো দুর্বলতা নেই।\"", "\"আমি সবকিছু নিখুঁত চাই, আর বেশি পরিশ্রম করি।\"", "\"কোন কাজে কত সময় লাগবে, আমি আগে কম ধরতাম। তাই এখন কাজ ভাগ করে নিই, আর শেষে মিলিয়ে দেখি আসলে কত লাগল।\""], explanation: "এটি সত্যিকারের একটি দুর্বলতা, কথাটিও নির্দিষ্ট। আর তা কাটাতে কী করছেন, সেটিও বোঝা যায়।" }
        ],
        exercise: {
            title: "উত্তর তৈরি করুন আর record করে শুনুন",
            detail: "শুধু নিজের সত্যি কথা লিখুন।\n\nধাপ ১ — এক মিনিটের পরিচয় লিখুন তিন ভাগে: এখন কী করছেন, তার প্রমাণ, আর এরপর কী চান। ফোনে record করে একবার শুনুন। যে বাক্য কাজে লাগছে না, বাদ দিন।\nধাপ ২ — তিনটি STAR গল্প লিখুন: একটি কঠিন bug, কারও সঙ্গে মতের অমিল, আর নিজের একটি ভুল। প্রতিটিতে ফল কী হলো আর কী শিখলেন, পরিষ্কার করে লিখুন।\nধাপ ৩ — বন্ধুকে এই তালিকা থেকে দুটি প্রশ্ন বেছে নিতে বলুন: এই কোম্পানিতেই কেন? এমন একটি সময়ের কথা বলুন, যখন আপনি পারেননি। দলের কেউ নিজের কাজটুকু না করলে কী করেন? নোট না দেখে প্রতিটির উত্তর দুই মিনিটের কমে দিন।\nধাপ ৪ — সত্যিই কাজ করতে চান, এমন একটি কোম্পানির website পড়ুন, আর তাদের জিজ্ঞেস করার মতো দুটি প্রশ্ন লিখুন।",
            proof: "আপনার পরিচয়, গল্প তিনটি আর প্রশ্ন দুটি এখানে পেস্ট করুন। অন্য কারও ব্যক্তিগত তথ্য দেবেন না।"
        }
    }
};
if (typeof CPP_TOPIC_LESSONS !== "undefined") {
    for (const [id, bn] of Object.entries(CPP_TOPIC_LESSONS_BN)) if (Object.hasOwn(CPP_TOPIC_LESSONS, id)) CPP_TOPIC_LESSONS[id].bn = bn;
}
if (typeof module !== "undefined" && module.exports) module.exports = { bn: CPP_TOPIC_LESSONS_BN };
