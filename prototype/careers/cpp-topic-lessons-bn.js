/* Bangla versions of the topic lessons. Code, identifiers, commands and test values stay
   in English; the shared code blocks come from careers/cpp-topic-lessons.js. */
const CPP_TOPIC_LESSONS_BN = {
    cpp_variables: {
        title: "Variable, data type আর যোগ-বিয়োগ-গুণ-ভাগ",
        objectives: ["সঠিক type বেছে variable declare করতে ও শুরুর মান দিতে পারবেন।", "integer division, type conversion ও বড় সংখ্যার হিসাবে কী ফল আসবে, তা আগেই বলতে পারবেন।"],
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
        mistakes: ["String মেলাতে equals-এর বদলে == ব্যবহার করা।", "b = a লিখলে object copy হবে বলে ভাবা, অথচ দুটি নামই একটি object নির্দেশ করে।", "এখনও null থাকা reference-এর ওপর method call করা।"],
        takeaways: ["Java class-এ থাকে private field, constructor ও method; object তৈরি হয় new দিয়ে।", "Object variable reference রাখে; primitive variable মান রাখে।"],
        questions: [
            { prompt: "Student a = new Student(\"Ali\"); Student b = a; b.addCredits(4); a.getCredits() কী ফেরত দেয়?", options: ["0", "এটি compile হয় না", "4"], explanation: "a ও b একই Student object নির্দেশ করে, তাই b দিয়ে যোগ করা credit a দিয়েও দেখা যায়।" },
            { prompt: "দুটি String-এ একই লেখা আছে কি না তা ঠিকভাবে কোন expression যাচাই করে?", options: ["s1.equals(s2)", "s1 == s2", "s1 = s2"], explanation: "equals অক্ষরগুলো তুলনা করে। == object-এর পরিচয় তুলনা করে, আর = হলো assignment।" }
        ],
        exercise: {
            title: "কোর্সে ভর্তির একটি মডেল তৈরি করুন",
            detail: "Course নামে একটি Java class লিখুন, যার private field হলো code (String), capacity (int) ও enrolled (int)।\n\nধাপ ১ — Constructor code ও capacity ঠিক করে (capacity ঋণাত্মক হলে 0) এবং enrolled শুরু করে 0 থেকে।\nধাপ ২ — boolean enroll() যোগ করুন, যা কোর্স পূর্ণ হলে ব্যর্থ হয়, এবং int seatsLeft()।\nধাপ ৩ — main-এ Course c = new Course(\"CSE101\", 2) তৈরি করে তিনবার enroll() call করুন, প্রতিটি ফল (true, true, false) এবং তারপর seatsLeft() (0) print করুন।\nধাপ ৪ — Course e = new Course(\"CSE102\", 3); Course f = e; লিখে f.enroll() call করুন এবং e.seatsLeft() (2) print করুন। e কেন বদলাল তা ব্যাখ্যা করুন।",
            proof: "আপনার Java কোড, output ও ব্যাখ্যা পেস্ট করুন।"
        }
    },
    java_collections: {
        title: "Java collection ও exception",
        objectives: ["কাজ অনুযায়ী ArrayList ও HashMap-এর মধ্যে বেছে নিয়ে generics-সহ ব্যবহার করতে পারবেন।", "বিভ্রান্তিকর মান ফেরত না দিয়ে, পুনরুদ্ধারযোগ্য ত্রুটির জন্য exception throw ও catch করতে পারবেন।"],
        blocks: [
            { title: "ArrayList: ক্রমানুসারী, আকার বদলায় এমন list", text: "List<String> এমন একটি list যা শুধু String রাখে; কোণ বন্ধনীর ভেতরের type হলো generic parameter। Collection object রাখে, তাই primitive box করা হয়: List<int> নয়, List<Integer> লিখুন। get(i) দিয়ে index-এ দ্রুত পৌঁছানো যায়, আর বৈধ index 0 থেকে size() - 1। অবৈধ index দিলে C++-এর মতো undefined behavior হয় না, IndexOutOfBoundsException হয়।" },
            { title: "HashMap: key দিয়ে মান খোঁজা", text: "HashMap key-value জোড়া রাখে এবং key দিয়ে গড়ে স্থির সময়ে মান খুঁজে দেয়। প্রতিটি key একবারই থাকে, তাই আগের key-তে put করলে মান বদলে যায়। অনুপস্থিত key-র জন্য get null দেয়; ফলটি int-এ unbox করার সময় NullPointerException এড়াতে getOrDefault ব্যবহার করুন। ক্রম ও অবস্থান গুরুত্বপূর্ণ হলে list, আর নাম বা ID দিয়ে খুঁজতে হলে map ব্যবহার করুন।" },
            { title: "পুনরুদ্ধারযোগ্য ত্রুটির জন্য exception", text: "Exception স্বাভাবিক চলা থামিয়ে দেয় এবং মিলে যাওয়া catch block না পাওয়া পর্যন্ত call stack বেয়ে ওপরে যায়। কোনো method তার কাজ করতে না পারলে -1-এর মতো বিভ্রান্তিকর মান না দিয়ে exception throw করুন। যেখানে অর্থবহভাবে সাড়া দেওয়া যায়, যেমন ব্যবহারকারীকে আবার জিজ্ঞেস করা, সেখানে catch করুন। IOException-এর মতো checked exception catch করতে হয় বা throws দিয়ে ঘোষণা করতে হয়; IllegalArgumentException-এর মতো unchecked exception-এর জন্য তা লাগে না।" }
        ],
        mistakes: ["List<int> লেখা; collection-এ wrapper type Integer লাগে।", "key অনুপস্থিত থাকতে পারে জেনেও map.get(key)-কে int-এ unbox করা, ফলে NullPointerException।", "Exception catch করে উপেক্ষা করা, যা আসল bug লুকিয়ে রাখে।"],
        takeaways: ["ক্রমানুসারী item-এর জন্য ArrayList আর key দিয়ে খোঁজার জন্য HashMap ব্যবহার করুন।", "যে ব্যর্থতা caller-এর সামলানো উচিত তার জন্য exception throw করুন; যেখানে পুনরুদ্ধার সম্ভব সেখানে catch করুন।"],
        questions: [
            { prompt: "Map<String, Integer> m = new HashMap<>(); m.put(\"a\", 1); m.put(\"a\", 5); m.size() কত?", options: ["1", "2", "5"], explanation: "Key অনন্য। দ্বিতীয় put \"a\"-এর মান বদলে দেয়, তাই map-এ এখনও একটিই entry।" },
            { prompt: "নাম দিয়ে খোঁজা হবে এমন ফোন নম্বর রাখতে কোন collection সবচেয়ে ভালো?", options: ["ArrayList<String>", "HashMap<String, String>", "int[]"], explanation: "নাম থেকে নম্বরের map key দিয়ে সরাসরি খোঁজা দেয়; list হলে খুঁজে দেখতে হতো।" }
        ],
        exercise: {
            title: "শব্দের পুনরাবৃত্তি গুনুন",
            detail: "ধাপ ১ — Java method Map<String, Integer> countWords(List<String> words) লিখুন, যা বড়-ছোট হাতের অক্ষর উপেক্ষা করে প্রতিটি শব্দ কতবার আছে তা গোনে। getOrDefault বা merge-সহ HashMap ব্যবহার করুন।\nধাপ ২ — int parsePositive(String text) লিখুন, যা ঋণাত্মক সংখ্যার জন্য IllegalArgumentException throw করে এবং সংখ্যা নয় এমন লেখার জন্য NumberFormatException বাইরে যেতে দেয়।\nধাপ ৩ — পরীক্ষা করুন: countWords(List.of(\"Dhaka\", \"dhaka\", \"Sylhet\")) দেয় dhaka=2 ও sylhet=1; countWords(List.of()) খালি; parsePositive(\"7\") 7 ফেরত দেয়; parsePositive(\"-2\") ও parsePositive(\"abc\") main-এ ভিন্ন বার্তাসহ catch হয়।\nধাপ ৪ — ব্যাখ্যা করুন কেন এই কাজে list-এর চেয়ে map বেশি উপযুক্ত।",
            proof: "আপনার Java কোড, output ও ব্যাখ্যা পেস্ট করুন।"
        }
    },
    linux_shell: {
        title: "Linux shell: চলাফেরা, ফাইল ও permission",
        objectives: ["Absolute ও relative path দিয়ে pwd, ls ও cd ব্যবহার করে file system-এ চলাফেরা করতে পারবেন।", "ls -l ও chmod দিয়ে ফাইলের permission পড়তে ও বদলাতে পারবেন।"],
        blocks: [
            { title: "আমি কোথায়, এখানে কী আছে?", text: "Shell-এর সবসময় একটি current working directory থাকে। / দিয়ে শুরু হওয়া path absolute; অন্য যেকোনো path বর্তমান directory থেকে relative। . মানে বর্তমান directory, আর .. মানে তার parent। .gitignore-এর মতো ডট দিয়ে শুরু হওয়া নাম ls -a না দিলে লুকানো থাকে। টাইপের ভুল এড়াতে Tab চেপে ফাইলের নাম সম্পূর্ণ করুন।" },
            { title: "সাবধানে ফাইল নিয়ে কাজ", text: "mv ফাইল সরায় আবার নামও বদলায়। rm সঙ্গে সঙ্গে মুছে ফেলে, আর rm -r একটি folder ও তার ভেতরের সবকিছু মুছে দেয়, তাই আগে ls দিয়ে path যাচাই করুন। grep লেখার মধ্যে খোঁজে এবং server-এ log পড়ার সবচেয়ে কাজের tool-গুলোর একটি। কোনো command-এর option জানতে man ls বা ls --help পড়ুন।" },
            { title: "Permission: কে পড়তে, লিখতে বা চালাতে পারবে", text: "ফাইলের type-এর অক্ষরের পর আসে rwx-এর তিনটি দল: owner (user), group এবং বাকি সবাই। সংখ্যায় r = 4, w = 2, x = 1, তাই 640 মানে owner পড়তে-লিখতে পারবে (6), group শুধু পড়তে পারবে (4), অন্যরা কিছুই না (0)। ./deploy.sh হিসেবে চালাতে script-এর execute permission লাগে। chmod 777 এড়িয়ে চলুন, এতে প্রত্যেক ব্যবহারকারী ফাইল বদলাতে পারে। sudo administrator হিসেবে command চালায়; command-টি বুঝলে তবেই ব্যবহার করুন।" }
        ],
        mistakes: ["আগে ls দিয়ে যাচাই না করা path-এ rm -r চালানো।", "Relative ও absolute path গুলিয়ে ভুল ফাইল বদলে ফেলা।", "শুধু যতটুকু দরকার ততটুকু permission না দিয়ে, error সরাতে chmod 777 ব্যবহার করা।"],
        takeaways: ["আপনার working directory জানুন, আর path absolute নাকি relative তা বুঝুন।", "Permission হলো user, group ও others-এর জন্য rwx; যতটুকু দরকার কেবল ততটুকু দিন।"],
        questions: [
            { prompt: "আপনি /home/mitu/projects-এ আছেন। cd ../docs কোন directory খোলে?", options: ["/home/mitu/projects/docs", "/home/mitu/docs", "/docs"], explanation: ".. ওপরে /home/mitu-তে নিয়ে যায়, তারপর সেখানে docs খোঁজা হয়।" },
            { prompt: "chmod 750 app.sh group-কে কী permission দেয়?", options: ["পড়া ও চালানো", "পড়া, লেখা ও চালানো", "কিছুই না"], explanation: "মাঝের অঙ্ক 5 = 4 (পড়া) + 1 (চালানো)।" }
        ],
        exercise: {
            title: "Shell থেকে একটি practice প্রকল্প সাজান",
            detail: "Linux, macOS বা WSL ব্যবহার করুন (Windows-এ WSL ভালো; Git Bash Linux permission পুরোপুরি দেখাতে পারে না)।\n\nধাপ ১ — একটি command দিয়ে practice/src ও practice/logs তৈরি করুন।\nধাপ ২ — echo \"Build started\" লেখা practice/run.sh তৈরি করুন, শুধু নিজের জন্য চালানোর অনুমতি দিন এবং ./run.sh দিয়ে চালান।\nধাপ ৩ — practice/logs/app.log-এ দুটি লাইন লিখুন, যার একটিতে ERROR আছে, এবং grep -n দিয়ে সেই লাইন খুঁজুন।\nধাপ ৪ — run.sh-এর ls -l output দেখান এবং প্রতিটি rwx দলের মানে ব্যাখ্যা করুন। sudo বা chmod 777 ব্যবহার করবেন না।",
            proof: "আপনার চালানো command, তাদের output এবং permission-এর ব্যাখ্যা পেস্ট করুন।"
        }
    },
    linux_bash: {
        title: "Bash scripting-এর মৌলিক বিষয়",
        objectives: ["Variable, argument, condition ও loop-সহ একটি Bash script লিখতে পারবেন।", "Exit code ও set -euo pipefail ব্যবহার করে script-কে নীরবে নয়, স্পষ্টভাবে ব্যর্থ হতে দেবেন।"],
        blocks: [
            { title: "প্রথম script", text: "প্রথম লাইন (shebang) interpreter বেছে নেয়। = এর দুই পাশে space না দিয়ে variable-এ মান দিন, আর $name দিয়ে পড়ুন; \"$name\" এভাবে quote করুন যাতে space-যুক্ত মান একটি argument-ই থাকে। $1, $2 ইত্যাদি হলো argument, $# তাদের সংখ্যা, আর ${1:-world} একটি default মান দেয়। set -e কোনো command ব্যর্থ হলে script থামায়, -u unset variable-কে ত্রুটি ধরে, আর -o pipefail pipeline-এর যেকোনো অংশ ব্যর্থ হলে পুরো pipeline-কে ব্যর্থ ধরে।" },
            { title: "Condition ও exit code", text: "প্রতিটি command একটি exit code ফেরত দেয়: 0 মানে সফল, অন্য যেকোনো মান মানে ব্যর্থ। if একটি command চালিয়ে তার exit code দেখে branch বেছে নেয়, এ কারণেই if grep -q কাজ করে। [[ -f path ]] সাধারণ ফাইল আছে কি না, আর [[ -d path ]] directory আছে কি না যাচাই করে। ত্রুটির বার্তা >&2 দিয়ে standard error-এ পাঠান এবং অশূন্য code দিয়ে exit করুন, যাতে অন্য tool বুঝতে পারে script ব্যর্থ হয়েছে।" },
            { title: "ফাইল ও লাইনের ওপর loop", text: "for loop logs/*.log-এর মতো pattern থেকে পাওয়া ফাইলের নামগুলোর ওপর চলে। $(command) একটি command-এর output ধরে রাখে। কোনো মিল না পেলে grep -c 0 print করে কিন্তু exit code 1 দেয়, তাই || true লিখলে set -e script থামায় না। while IFS= read -r একটি ফাইল লাইন ধরে ধরে পড়ে, space বা backslash না বদলে।" }
        ],
        mistakes: ["name = \"x\" লিখে space দেওয়া, যা Bash name নামের command হিসেবে চালায়।", "Variable quote না করা, ফলে space-যুক্ত ফাইলের নাম কয়েকটি argument-এ ভেঙে যায়।", "Exit code উপেক্ষা করা, ফলে কোনো ধাপ ব্যর্থ হলেও script চলতে থাকে।"],
        takeaways: ["Variable quote করুন, argument যাচাই করুন এবং ত্রুটিতে অশূন্য code দিয়ে exit করুন।", "set -euo pipefail ব্যর্থতাকে নীরব না রেখে দৃশ্যমান করে।"],
        questions: [
            { prompt: "Bash-এ কোনো command-এর exit code 0 মানে কী?", options: ["সফল", "ব্যর্থ", "Command কিছু print করেনি"], explanation: "প্রচলিত নিয়মে 0 মানে সফল; যেকোনো অশূন্য exit code ব্যর্থতা বোঝায়।" },
            { prompt: "Bash-এ কোন লাইনটি ঠিকভাবে variable-এ মান দেয়?", options: ["count = 5", "count=5", "$count=5"], explanation: "Bash assignment-এ = এর দুই পাশে space থাকে না, আর $ কেবল variable পড়ার সময় লাগে।" }
        ],
        exercise: {
            title: "একটি log যাচাইকারী script লিখুন",
            detail: "check_logs.sh লিখুন, যা প্রথম argument হিসেবে একটি folder নেয়।\n\nধাপ ১ — #!/usr/bin/env bash ও set -euo pipefail দিয়ে শুরু করুন। \"${1:-}\" ব্যবহার করুন যাতে argument না থাকলে set -u ত্রুটি না দেয়।\nধাপ ২ — কোনো argument না দিলে বা folder না থাকলে standard error-এ একটি বার্তা দিয়ে exit 1 করুন।\nধাপ ৩ — Folder-এর প্রতিটি .log ফাইলের নাম এবং ERROR থাকা লাইনের সংখ্যা print করুন।\nধাপ ৪ — কোনো ফাইলে ত্রুটি থাকলে code 2, না থাকলে 0 দিয়ে exit করুন।\nএকটি পরিষ্কার log ও দুটি ERROR লাইনসহ একটি log-ওয়ালা folder দিয়ে, এবং অনুপস্থিত folder দিয়ে পরীক্ষা করুন। প্রতিবার চালানোর পর echo $? দেখান।",
            proof: "আপনার script, পরীক্ষার run এবং exit code পেস্ট করুন।"
        }
    },
    sql_basics: {
        title: "SQL ও relational database",
        objectives: ["Table, row, primary key ও foreign key ব্যাখ্যা করতে পারবেন।", "WHERE, ORDER BY, JOIN ও GROUP BY-সহ SELECT query লিখতে পারবেন।"],
        blocks: [
            { title: "Table, key ও সম্পর্ক", text: "Relational database row ও column-এর table-এ data রাখে। Primary key প্রতিটি row-কে অনন্যভাবে চিহ্নিত করে। Foreign key (REFERENCES) একটি row-কে অন্য table-এর row-এর সঙ্গে যুক্ত করে, আর অস্তিত্বহীন student-এর সঙ্গে link database প্রত্যাখ্যান করে। NOT NULL ও CHECK-এর মতো constraint অবৈধ data ঢুকতে দেয় না। SQLite-এ PRAGMA foreign_keys = ON; চালানোর পরেই foreign key কার্যকর হয়।" },
            { title: "Row পড়া ও বদলানো", text: "SELECT column বেছে নেয়, FROM table বেছে নেয়, WHERE row ছাঁকে, আর ORDER BY ফল সাজায়। লেখার মান single quote-এ থাকে। WHERE ছাড়া UPDATE ও DELETE table-এর প্রতিটি row বদলে দেয়, তাই আগে WHERE লিখে একটি SELECT দিয়ে পরীক্ষা করুন। Application কোডে string জোড়া দিয়ে SQL না বানিয়ে query parameter হিসেবে মান পাঠান; এতে SQL injection আটকায়।" },
            { title: "JOIN ও GROUP BY", text: "ON condition যেখানে মেলে, JOIN সেখানে দুটি table-এর row জোড়া দেয়। Inner JOIN-এ enrollment নেই এমন student বাদ পড়ে; LEFT JOIN তাদের রাখে, enrollment column-এ NULL দিয়ে। GROUP BY প্রতিটি দলের জন্য একটি row দেয়, আর COUNT, SUM ও AVG-এর মতো aggregate function প্রতিটি দলের সারাংশ দেয়। WHERE দল গঠনের আগে row ছাঁকে; HAVING aggregate হিসাবের পরে দল ছাঁকে।" }
        ],
        mistakes: ["WHERE ছাড়া UPDATE বা DELETE চালানো।", "AVG(marks)-এর মতো aggregate দিয়ে HAVING-এর বদলে WHERE-এ ছাঁকা।", "ব্যবহারকারীর input query string-এ জোড়া দিয়ে SQL বানানো, যা SQL injection-এর সুযোগ দেয়।"],
        takeaways: ["Key ও constraint বোঝায় table-গুলো কীভাবে সম্পর্কিত, এবং data বৈধ রাখে।", "SELECT, JOIN, WHERE, GROUP BY, HAVING ও ORDER BY মিলে data নিয়ে বেশিরভাগ প্রশ্নের উত্তর দেয়।"],
        questions: [
            { prompt: "AVG হিসাবের পরে কোন clause দল ছাঁকে?", options: ["WHERE", "ORDER BY", "HAVING"], explanation: "WHERE দল গঠনের আগে চলে, তাই aggregate ব্যবহার করতে পারে না। HAVING দল করা ফল ছাঁকে।" },
            { prompt: "একজন student-এর enrollments-এ কোনো row নেই। কোন join তবুও তাকে দেখায়?", options: ["students LEFT JOIN enrollments", "students JOIN enrollments", "enrollments JOIN students"], explanation: "LEFT JOIN বাঁ দিকের table-এর প্রতিটি row রাখে এবং অনুপস্থিত enrollment column NULL দিয়ে পূরণ করে।" }
        ],
        exercise: {
            title: "একটি কোর্স database-এ query করুন",
            detail: "SQLite (sqlite3 tool বা কোনো online SQL playground) অথবা PostgreSQL ব্যবহার করুন।\n\nধাপ ১ — পাঠের students ও enrollments table তৈরি করুন এবং 4 জন student (একজনের কোনো enrollment নেই) ও অন্তত 6টি enrollment insert করুন।\nধাপ ২ — এই query-গুলো লিখুন: (a) নাম অনুযায়ী সাজানো CSE student; (b) প্রতিটি student-এর গড় নম্বর; (c) যাদের গড় 70 বা বেশি; (d) প্রতিটি student ও তার কোর্সের সংখ্যা, যেখানে enrollment নেই এমন student-এর জন্য 0 দেখাবে।\nধাপ ৩ — প্রতিটি query-র output দেখান।\nধাপ ৪ — ব্যাখ্যা করুন কেন query (d)-তে COUNT(*) নয়, LEFT JOIN ও COUNT(e.course) লাগে।",
            proof: "আপনার SQL statement, তাদের output ও ব্যাখ্যা পেস্ট করুন।"
        }
    },
    db_schema: {
        title: "Relational schema নকশা ও constraint",
        objectives: ["Table নকশায় অপ্রয়োজনীয় পুনরাবৃত্তি ও update anomaly চিনতে পারবেন।", "Key, constraint ও একটি কাজের index-সহ data-কে সম্পর্কিত table-এ normalize করতে পারবেন।"],
        blocks: [
            { title: "একটি বড় table কেন সমস্যা তৈরি করে", text: "একই তথ্য অনেক row-তে রাখলে কপিগুলো একে অপরের সঙ্গে না মিলতে পারে। Rina-র ফোন বদলাতে হলে তার প্রতিটি order হালনাগাদ করতে হয় (update anomaly); তার শেষ order মুছলে যোগাযোগের তথ্যও হারায় (deletion anomaly); আর order করার আগে কোনো customer রাখা যায় না (insertion anomaly)। Normalization প্রতিটি তথ্য একবার রেখে এই পুনরাবৃত্তি দূর করে।" },
            { title: "Normalize: একটি তথ্য এক জায়গায়", text: "প্রতিটি table এক ধরনের জিনিস বর্ণনা করে, আর foreign key তাদের যুক্ত করে। Order ও product-এর মতো many-to-many সম্পর্কের জন্য একটি junction table (order_items) লাগে। unit_price ইচ্ছা করেই order_items-এ কপি করা হয়েছে: এটি বিক্রির সময়ের দাম রাখে, যা পুনরাবৃত্তি নয় বরং ইতিহাস। Normal form-এর ভাষায়, প্রতিটি column একটি মান রাখে, আর প্রতিটি non-key column নির্ভর করে key-এর ওপর, পুরো key-এর ওপর এবং কেবল key-এর ওপর।" },
            { title: "Constraint ও index", text: "Constraint (PRIMARY KEY, UNIQUE, NOT NULL, CHECK ও FOREIGN KEY) থাকলে application কোডে bug থাকলেও database অবৈধ data প্রত্যাখ্যান করে। Index হলো আলাদা একটি সাজানো কাঠামো, সাধারণত B-tree, যা তার column-এ খোঁজা দ্রুত করে, তবে বাড়তি জায়গা নেয় এবং লেখা ধীর করে। যে column দিয়ে প্রায়ই ছাঁকেন বা join করেন সেগুলোতে index দিন, প্রতিটি column-এ নয়। সাধারণ database-এ primary key ও UNIQUE column-এ নিজে থেকেই index থাকে।" }
        ],
        mistakes: ["একটি column-এ কমা দিয়ে আলাদা করা list রাখা, যেমন products = 'Pen,Book'।", "Constraint না দিয়ে data বৈধ রাখার দায়িত্ব শুধু application কোডের ওপর ছেড়ে দেওয়া।", "প্রতিটি column-এ index দেওয়া, যা insert ও update ধীর করে।"],
        takeaways: ["প্রতিটি তথ্য একবার রাখুন এবং key দিয়ে table যুক্ত করুন; many-to-many সম্পর্কের জন্য junction table ব্যবহার করুন।", "Constraint data-র মান রক্ষা করে, আর index ঘনঘন খোঁজা দ্রুত করে।"],
        questions: [
            { prompt: "একজন student অনেক কোর্স নেয়, আর একটি কোর্সে অনেক student থাকে। এটি কীভাবে মডেল করবেন?", options: ["enrollments(student_id, course_id)-এর মতো একটি junction table", "students-এ একটি courses column, যাতে list থাকবে", "প্রতিটি কোর্সের জন্য student-এর row একবার করে কপি"], explanation: "Junction table প্রতিটি student-কোর্স জোড়ার জন্য একটি row রাখে, যার দুই পাশে foreign key থাকে।" },
            { prompt: "Index যোগ করার প্রধান খরচ কী?", options: ["Query ভুল ফল দেয়", "বাড়তি জায়গা এবং ধীর insert ও update", "Table-এ আর primary key রাখা যায় না"], explanation: "প্রতিটি লেখার সময় index-ও হালনাগাদ করতে হয়, আর index জায়গা নেয়। Index করা column-এ পড়া দ্রুত হয়।" }
        ],
        exercise: {
            title: "একটি ক্লিনিকের appointment schema নকশা করুন",
            detail: "একটি ছোট ক্লিনিক রাখে patient (নাম, ফোন), doctor (নাম, বিশেষত্ব) এবং appointment (patient, doctor, তারিখ-সময়, status)।\n\nধাপ ১ — Primary key, foreign key, NOT NULL, UNIQUE ফোন এবং status 'booked', 'done' বা 'cancelled'-এর একটি কি না তা যাচাইয়ের CHECK-সহ CREATE TABLE statement লিখুন।\nধাপ ২ — একটি UNIQUE constraint দিয়ে আটকান যাতে একজন doctor-এর একই তারিখ-সময়ে দুটি appointment না থাকে।\nধাপ ৩ — “একজন patient-এর সব appointment দেখাও” দ্রুত করতে একটি index যোগ করুন।\nধাপ ৪ — দেখান যে অস্তিত্বহীন patient-এর জন্য appointment insert ব্যর্থ হয় (SQLite-এ আগে PRAGMA foreign_keys = ON; চালান), এবং প্রতিটি constraint কেন দিয়েছেন ব্যাখ্যা করুন।",
            proof: "আপনার SQL schema, ব্যর্থ insert ও ব্যাখ্যা পেস্ট করুন।"
        }
    },
    http_basics: {
        title: "HTTP, DNS ও একটি web request কীভাবে কাজ করে",
        objectives: ["URL লেখা থেকে response পাওয়া পর্যন্ত কী ঘটে তা বর্ণনা করতে পারবেন: DNS, TCP, TLS ও HTTP।", "Method, status code ও header-সহ একটি HTTP request ও response পড়তে পারবেন।"],
        blocks: [
            { title: "URL থেকে response পর্যন্ত", text: "Browser প্রথমে DNS-কে host-এর নাম IP address-এ রূপান্তর করতে বলে। তারপর সেই address-এর port 443-এ TCP connection খোলে এবং TLS handshake করে, যা server-এর certificate যাচাই করে connection-কে encrypt করে। এরপরই সে /courses path ও level=1 query string-এর জন্য HTTP request পাঠায়। সাধারণ http port 80 ব্যবহার করে এবং encrypt করা থাকে না।" },
            { title: "Request ও response", text: "একটি request-এ থাকে method, path, header এবং ঐচ্ছিক body। GET data পড়ে, POST তৈরি বা জমা দেয়, PUT প্রতিস্থাপন করে, PATCH resource-এর অংশ হালনাগাদ করে, আর DELETE মুছে ফেলে। GET, PUT ও DELETE idempotent হওয়ার কথা: বারবার করলেও একবার করার মতোই প্রভাব। Header বহন করে metadata, যেমন body-র Content-Type, credential ও caching-এর নিয়ম। HTTP stateless, তাই প্রতিটি request-এ server-এর দরকারি সব তথ্য থাকতে হয়; এ কারণে login-এ cookie বা token ব্যবহার হয়।" },
            { title: "Status code দেখায় কোন পক্ষ ব্যর্থ হয়েছে", text: "2xx মানে সফল, 3xx redirect, 4xx request-এ সমস্যা, আর 5xx server-এ সমস্যা। Debug করার সময় status code বলে আগে কোথায় দেখতে হবে: 4xx হলে request ঠিক করুন; 5xx হলে server ও তার log দেখুন। Browser-এর developer tools-এর Network tab-এ বা curl -i দিয়ে URL চালিয়ে আসল traffic দেখতে পারেন।" }
        ],
        mistakes: ["401 ও 403 এক ভাবা: 401 মানে পরিচয় যাচাই হয়নি, 403 মানে পরিচয় যাচাই হয়েছে কিন্তু অনুমতি নেই।", "Data বদলায় এমন কাজে GET ব্যবহার করা, যা cache বা link prefetcher আবার চালাতে পারে।", "https-এর বদলে সাধারণ http দিয়ে password বা token পাঠানো।"],
        takeaways: ["DNS server খুঁজে দেয়, TCP ও TLS নিরাপদে যুক্ত করে, আর HTTP request ও response বহন করে।", "Method বলে কী করতে হবে; status code বলে কী ঘটেছে এবং কোন পক্ষ ব্যর্থ হয়েছে।"],
        questions: [
            { prompt: "একটি বৈধ request-এর জবাবে API 503 দিচ্ছে। আগে কোথায় দেখবেন?", options: ["আপনার request body", "আপনার DNS setting", "Server-এর অবস্থা ও log"], explanation: "5xx code server-এর দিকের ব্যর্থতা জানায়; 503 সাধারণত মানে service বন্ধ বা অতিরিক্ত চাপে আছে।" },
            { prompt: "DNS কী করে?", options: ["Host-এর নামকে IP address-এ রূপান্তর করে", "Connection encrypt করে", "HTTP method বেছে নেয়"], explanation: "DNS নামকে address-এ রূপান্তর করে। Encrypt করে TLS, আর method বেছে নেয় client।" }
        ],
        exercise: {
            title: "আসল HTTP traffic পরীক্ষা করুন",
            detail: "curl (Windows 10 ও পরের সংস্করণ, macOS ও Linux-এ থাকে) বা browser-এর developer tools ব্যবহার করুন।\n\nধাপ ১ — curl -i https://example.com চালিয়ে status line, Content-Type এবং আরেকটি response header চিহ্নিত করুন।\nধাপ ২ — আপনি ব্যবহার করেন এমন কোনো site-এ অস্তিত্বহীন একটি path request করুন, কোন status code পেলেন এবং তা প্রত্যাশামতো কি না লিখুন।\nধাপ ৩ — nslookup example.com চালান (বা Network tab দেখুন) এবং DNS যে IP address দিয়েছে তা লিখুন।\nধাপ ৪ — প্রতিটি পরিস্থিতিতে একটি API কোন status code দেবে এবং কেন, তা লিখুন: ভুল password; logged-in কোনো ব্যবহারকারী অন্য ব্যবহারকারীর ব্যক্তিগত data চাইছে; নতুন কোর্স তৈরি; database crash।",
            proof: "Command, প্রাসঙ্গিক output এবং কারণসহ আপনার চারটি উত্তর পেস্ট করুন।"
        }
    },
    engineering_modularity: {
        title: "Modularity ও রক্ষণাবেক্ষণযোগ্য নকশা",
        objectives: ["প্রোগ্রামকে এমন module-এ ভাগ করতে পারবেন যার প্রতিটির একটি দায়িত্ব ও স্পষ্ট interface আছে।", "অতিরিক্ত নির্ভরতা ও পুনরাবৃত্তি চিনে আচরণ না বদলে refactor করতে পারবেন।"],
        blocks: [
            { title: "প্রতিটি module-এর একটি দায়িত্ব", text: "একটি module (function, class বা ফাইল) বদলানোর কারণ একটিই হওয়া উচিত। প্রথম সংস্করণে নতুন input format, নতুন discount নিয়ম বা নতুন output লেখা, সবকিছুর জন্য একই function বদলাতে হয়, আর input টাইপ না করে discount পরীক্ষা করা যায় না। Business rule-কে input ও output থেকে আলাদা করলে প্রতিটি অংশ সহজ, পুনর্ব্যবহারযোগ্য ও পরীক্ষাযোগ্য হয়।" },
            { title: "Interface খুঁটিনাটি লুকিয়ে রাখে", text: "Interface বলে একটি module কী করে, আর implementation ঠিক করে কীভাবে করে। C++-এ header ফাইল এবং pure virtual function-সহ abstract class interface প্রকাশের প্রচলিত উপায়। checkout যেকোনো gateway-এর সঙ্গে কাজ করে, যেমন আসল mobile-payment provider বা test-এর জন্য নকল একটি, তাই provider বদলালে পুরো কোডে পরিবর্তন ছড়ায় না। লক্ষ্য হলো high cohesion (সম্পর্কিত কোড একসঙ্গে) এবং low coupling (module-গুলোর মধ্যে কম নির্ভরতা)।" },
            { title: "ছোট, নিরাপদ ধাপে refactor", text: "Refactoring আচরণ না বদলে কাঠামো বদলায়। আগে নিশ্চিত করুন test আচরণটি ঢেকে রেখেছে, তারপর একটি ছোট পরিবর্তন করুন, যেমন একটি function আলাদা করা বা variable-এর নাম বদলানো, এবং প্রতিটি ধাপের পর test আবার চালান। একই নিয়ম কয়েক জায়গায় থাকলে পুনরাবৃত্তি দূর করুন, কারণ পরে কোনো পরিবর্তন হয়তো একটি কপিতেই হবে। অস্পষ্ট নাম ব্যাখ্যা করা comment-এর চেয়ে স্পষ্ট নাম ভালো, আর বর্তমান সমস্যায় যা দরকার নেই এমন abstraction-এর স্তর যোগ করবেন না।" }
        ],
        mistakes: ["Input, business rule ও output এক function-এ মেশানো, ফলে কোনো অংশই আলাদাভাবে পরীক্ষা করা যায় না।", "একই নিয়ম একবার নাম দিয়ে না রেখে কয়েক জায়গায় কপি করা।", "Test ছাড়া একই ধাপে refactor ও আচরণ বদল করা।"],
        takeaways: ["প্রতিটি module-কে একটি দায়িত্ব দিন এবং খুঁটিনাটির বদলে interface-এর ওপর নির্ভর করুন।", "আচরণ একই রেখে ছোট, পরীক্ষিত ধাপে refactor করুন।"],
        questions: [
            { prompt: "orderTotal-কে input ও output থেকে আলাদা করলে কী লাভ?", options: ["Console input ছাড়াই discount-এর নিয়ম পরীক্ষা ও পুনর্ব্যবহার করা যায়", "প্রোগ্রাম দ্রুত চলে", "C++-এ function ছোট হওয়া বাধ্যতামূলক"], explanation: "Pure function সরাসরি test থেকে এবং প্রোগ্রামের অন্য অংশ থেকে call করা যায়।" },
            { prompt: "Refactoring-এর সময় কী একই থাকতে হবে?", options: ["ফাইলের নাম", "প্রোগ্রামের বাইরে থেকে দেখা আচরণ", "Function-এর সংখ্যা"], explanation: "Refactoring আচরণ একই রেখে কাঠামো উন্নত করে; test নিশ্চিত করে যে দৃশ্যমান কিছু বদলায়নি।" }
        ],
        exercise: {
            title: "একটি grade calculator refactor করুন",
            detail: "এই function দিয়ে শুরু করুন:\nvoid run() { int a, b, c; std::cin >> a >> b >> c; double avg = (a + b + c) / 3.0; if (avg >= 80) std::cout << \"A+\"; else if (avg >= 60) std::cout << \"A\"; else std::cout << \"F\"; }\n\nধাপ ১ — কোনো কোড বদলানোর আগে (80, 80, 80), (79, 80, 80) ও (59, 59, 59) নম্বরের প্রত্যাশিত grade-এর একটি টেবিল লিখুন।\nধাপ ২ — double average(int a, int b, int c) এবং std::string grade(double avg)-কে pure function হিসেবে আলাদা করুন; run()-কে শুধু input ও output-এর জন্য রাখুন।\nধাপ ৩ — assert দিয়ে পরীক্ষা করুন: average(80, 80, 80) হলো 80 এবং grade \"A+\"; average(79, 80, 80) প্রায় 79.67 এবং grade \"A\"; grade(59.0) হলো \"F\"।\nধাপ ৪ — ব্যাখ্যা করুন এখন কোন অংশগুলো একে অপরের থেকে আলাদাভাবে বদলানো যায়।",
            proof: "আপনার refactor করা C++ কোড, assert ও ব্যাখ্যা পেস্ট করুন।"
        }
    },
    delivery_releases: {
        title: "Build, version ও পুনরুৎপাদনযোগ্য release",
        objectives: ["Source code কীভাবে পরীক্ষিত, version দেওয়া release হয় তা ব্যাখ্যা করতে পারবেন।", "Semantic versioning, Git tag এবং যে কেউ পুনরায় চালাতে পারে এমন script করা build ব্যবহার করতে পারবেন।"],
        blocks: [
            { title: "Source code থেকে release", text: "Build source code-কে চলার উপযোগী কিছুতে রূপান্তর করে, যেমন C++ compile করে executable বানানো বা web app bundle করা। Release হলো একটি নির্দিষ্ট, পরীক্ষিত build যা ব্যবহারকারীদের দেওয়া হয় এবং version নম্বর দিয়ে চেনা যায়। সাধারণ ক্রম: commit, build, test, package, version tag এবং release notes প্রকাশ। কোনো ধাপ ব্যর্থ হলে release না করে থেমে ঠিক করুন।" },
            { title: "Semantic versioning", text: "Semantic versioning ব্যবহারকারীকে জানায় পরিবর্তন কতটা বড়। পুরোনো ব্যবহারের সঙ্গে সামঞ্জস্যপূর্ণ fix-এ PATCH বাড়ান, সামঞ্জস্যপূর্ণ নতুন feature-এ MINOR (PATCH 0 হয়), আর অসামঞ্জস্যপূর্ণ পরিবর্তনে MAJOR (দুটিই 0 হয়)। Git tag একটি version-কে একটি নির্দিষ্ট commit-এর সঙ্গে বেঁধে দেয়, ফলে যা প্রকাশ করেছেন তা সবসময় দেখা বা আবার build করা যায়। প্রতিটি version-এ ব্যবহারকারীর চোখে পড়া পরিবর্তনগুলো একটি CHANGELOG-এ লিখে রাখুন।" },
            { title: "পুনরুৎপাদনযোগ্য build", text: "পুনরুৎপাদনযোগ্য build একই commit থেকে যেকোনো কম্পিউটারে একই ফল দেয়। Dependency-র version নির্দিষ্ট করে রাখুন (যেমন package-lock.json-এর মতো lock ফাইল দিয়ে), সঠিক build command একটি script বা README-তে লিখুন, এবং environment variable ব্যবহার করে গোপন তথ্য repository-র বাইরে রাখুন। লুকানো নির্ভরতা ধরতে শুধু নিজের laptop নয়, একটি পরিষ্কার কম্পিউটার বা CI server-এ build করুন। Release ভেঙে গেলে live server-এ হাতে বদল না করে আগের tag-এ ফিরে যান।" }
        ],
        mistakes: ["এক laptop-এ commit না করা local পরিবর্তনসহ বানানো build release করা।", "নতুন version প্রকাশ না করে পুরোনো tag সরানো বা একই version নম্বর আবার ব্যবহার করা।", "API key বা .env ফাইল repository-তে commit করা।"],
        takeaways: ["Release হলো tag দিয়ে একটি commit-এর সঙ্গে বাঁধা, পরীক্ষিত ও version দেওয়া build।", "Dependency নির্দিষ্ট রাখুন এবং build script করুন যাতে যে কেউ তা পুনরায় তৈরি করতে পারে।"],
        questions: [
            { prompt: "Version 2.3.1-এ পুরোনো ব্যবহারের সঙ্গে সামঞ্জস্যপূর্ণ একটি নতুন feature যোগ হলো। পরের version কত?", options: ["2.3.2", "3.0.0", "2.4.0"], explanation: "সামঞ্জস্যপূর্ণ feature-এ MINOR বাড়ে এবং PATCH 0 হয়।" },
            { prompt: "v1.2.0-এর মতো একটি Git tag কী দেয়?", options: ["Release করা নির্দিষ্ট commit-এর একটি স্থায়ী নাম", "Server-এর একটি backup", "স্বয়ংক্রিয় test"], explanation: "Tag একটি commit-এর নাম দেয়, ফলে release করা source সবসময় খুঁজে পাওয়া ও আবার build করা যায়।" }
        ],
        exercise: {
            title: "একটি practice release তৈরি করুন",
            detail: "আলাদা একটি practice repository-তে (আপনার আসল প্রকল্পে নয়):\n\nধাপ ১ — একটি build.sh script যোগ করুন, যা একটি ছোট C++ প্রোগ্রাম compile করে একটি self-test চালায়, তারপর commit করুন।\nধাপ ২ — একটি annotated tag v0.1.0 এবং তার জন্য CHANGELOG.md-তে একটি entry তৈরি করুন।\nধাপ ৩ — একটি ছোট bug ঠিক করে commit করুন এবং v0.1.1 tag দিন। তারপর একটি ছোট feature যোগ করে পরের version নম্বর কী হবে ঠিক করুন।\nধাপ ৪ — tag-সহ git log --oneline --decorate দেখান এবং ব্যাখ্যা করুন কীভাবে হুবহু v0.1.0 আবার build করবেন। কোনো shared repository-তে push করবেন না।",
            proof: "আপনার command, git log output এবং versioning-এর ব্যাখ্যা জমা দিন।"
        }
    },
    career_portfolio: {
        title: "Portfolio প্রকল্প ও README",
        objectives: ["বাস্তব engineering সিদ্ধান্ত দেখায় এমন portfolio প্রকল্প বেছে নিয়ে উপস্থাপন করতে পারবেন।", "এমন README লিখতে পারবেন যা দিয়ে একজন reviewer দ্রুত প্রকল্পটি চালাতে, বুঝতে ও মূল্যায়ন করতে পারেন।"],
        blocks: [
            { title: "শক্তিশালী portfolio প্রকল্প কেমন", text: "দশটি কপি করা tutorial-এর চেয়ে দুই-তিনটি সম্পূর্ণ ও ভালোভাবে ব্যাখ্যা করা প্রকল্প বেশি বিশ্বাসযোগ্য। শক্তিশালী প্রকল্প এমন সমস্যার সমাধান করে যা আপনি বর্ণনা করতে পারেন, এতে test থাকে, অর্থবহ commit-সহ version control ব্যবহার হয়, এবং এটি deploy করা বা সহজে চালানো যায়। বাসের সময়সূচি খোঁজা, দোকানের stock হিসাব বা বাংলা লেখার tool-এর মতো স্থানীয় প্রয়োজনের প্রকল্প interview-এ বলার মতো নির্দিষ্ট গল্প দেয়।" },
            { title: "Reviewer-এর প্রশ্নের উত্তর দেয় এমন README", text: "Reviewer-রা প্রায়ই একটি repository-তে মাত্র কয়েক মিনিট দেন। প্রথম লাইনে থাকা উচিত প্রকল্পটি কী করে এবং কার জন্য, তারপর কীভাবে চালাতে হয়, প্রধান নকশার সিদ্ধান্ত ও তাদের trade-off, এবং সৎভাবে সীমাবদ্ধতা। সীমাবদ্ধতা স্বীকার করা দুর্বলতা নয়, engineering বিচারবুদ্ধির প্রমাণ।" },
            { title: "একটি সিদ্ধান্তের গল্প বলুন", text: "Interview-এ প্রকল্প বর্ণনা করুন STAR-এর মতো স্পষ্ট কাঠামোয়: Situation, Task, Action (আপনি কী করেছেন এবং অন্য বিকল্পের বদলে কেন সেটি বেছে নিয়েছেন) এবং Result (কী বদলেছে, সম্ভব হলে মাপসহ)। একটি গল্প তৈরি রাখুন আপনার খুঁজে বের করা কোনো bug নিয়ে, একটি নকশার trade-off নিয়ে এবং একটি অন্যদের সঙ্গে কাজ করা নিয়ে। কোন অংশ আপনি নিজে করেছেন আর কোনটি সহকর্মী বা কোনো tool করেছে, তা নির্দিষ্ট করে বলুন।" }
        ],
        mistakes: ["ব্যাখ্যা ছাড়া অনেক অসম্পূর্ণ বা কপি করা tutorial প্রকল্প দেখানো।", "এমন README যা বলে না প্রকল্পটি কী করে বা কীভাবে চালাতে হয়।", "দলের কাজ বা AI-এর তৈরি কাজকে পুরোপুরি নিজের বলে উপস্থাপন করা।"],
        takeaways: ["কয়েকটি সম্পূর্ণ, পরীক্ষিত ও ভালোভাবে নথিভুক্ত প্রকল্প অনেকগুলো অগভীর প্রকল্পের চেয়ে ভালো।", "সিদ্ধান্ত ও trade-off ব্যাখ্যা করুন, এবং সীমাবদ্ধতা ও কে কী করেছে তা নিয়ে সৎ থাকুন।"],
        questions: [
            { prompt: "প্রকল্পের README-র প্রথম লাইনে কী থাকা উচিত?", options: ["ব্যবহৃত প্রতিটি library-র তালিকা", "প্রকল্পটি কী করে এবং কার জন্য", "লেখকের পূর্ণ CV"], explanation: "Reviewer-এর আগে জানা দরকার প্রকল্পটি কী এবং কেন; setup ও বিস্তারিত পরে আসে।" },
            { prompt: "STAR পদ্ধতিতে Action অংশে কী থাকে?", options: ["আপনি কী করেছেন এবং কেন সেই পদ্ধতি বেছে নিয়েছেন", "প্রতিষ্ঠানের ইতিহাস", "শুধু চূড়ান্ত grade"], explanation: "Action আপনার নিজের যুক্তি ও অবদান দেখায়, যা interviewer যাচাই করতে চান।" }
        ],
        exercise: {
            title: "একটি portfolio প্রকল্প প্রস্তুত করুন",
            detail: "আপনার তৈরি একটি প্রকল্প বেছে নিন; ক্লাসের প্রকল্প হলেও চলবে।\n\nধাপ ১ — একটি README লিখুন, যাতে থাকবে এক বাক্যের সারাংশ, কীভাবে চালাতে হয়, trade-off-সহ দুটি নকশার সিদ্ধান্ত এবং অন্তত দুটি সৎ সীমাবদ্ধতা।\nধাপ ২ — Repository-তে গোপন তথ্য (.env ফাইল, password, API key) আছে কি না দেখুন এবং সরিয়ে ফেলুন; কোনো আসল key কখনো commit হয়ে থাকলে সেটি বদলে নতুন key নিন।\nধাপ ৩ — প্রকল্পের একটি bug বা সিদ্ধান্ত নিয়ে ৫–৮ বাক্যের একটি STAR গল্প লিখুন।\nধাপ ৪ — একজন বন্ধুকে শুধু আপনার README দেখে প্রকল্পটি চালাতে বলুন, এবং কোথায় আটকে গেলেন লিখে রাখুন।",
            proof: "আপনার README-র লেখা ও STAR গল্প পেস্ট করুন। ব্যক্তিগত repository-র link বা গোপন তথ্য দেবেন না।"
        }
    },
    career_interviews: {
        title: "Technical interview অনুশীলন",
        objectives: ["একটি নির্দিষ্ট কাঠামো মেনে জোরে ভেবে coding সমস্যা সমাধান করতে পারবেন।", "Interview চলাকালে time ও space complexity বিশ্লেষণ করে নিজের সমাধান পরীক্ষা করতে পারবেন।"],
        blocks: [
            { title: "যেকোনো coding প্রশ্নের জন্য একটি কাঠামো", text: "Interviewer শুধু আপনি শেষ করলেন কি না তা নয়, আপনি কীভাবে ভাবছেন তা দেখেন। স্পষ্টীকরণের প্রশ্ন করা এবং খরচসহ একটি সহজ প্রথম পদ্ধতি ব্যাখ্যা করা গোছানো যুক্তি দেখায়। আটকে গেলে বলুন কী চেষ্টা করছেন এবং একটি ইঙ্গিত চান; চুপ করে থাকলে interviewer-এর যাচাই করার মতো কিছু থাকে না।" },
            { title: "উদাহরণ: যোগফল target হয় এমন দুটি সংখ্যা", text: "Brute force প্রতিটি জোড়া যাচাই করে: O(n²) সময় ও O(1) বাড়তি জায়গা। উন্নতির প্রশ্ন হলো, প্রতিটি সংখ্যার জন্য তার পরিপূরক কি আগে দেখা হয়েছে? Hash map গড়ে O(1)-এ উত্তর দেয়, ফলে O(n) সময় ও O(n) জায়গা লাগে। Insert-এর আগে খুঁজলে কোনো element নিজের সঙ্গে জোড়া হয় না। জোরে বলে পরীক্ষা করুন: target 9-সহ {2, 7, 11, 15} দেয় {0, 1}; target 6-সহ {3, 3} দেয় {0, 1}; খালি vector দেয় {-1, -1}।" },
            { title: "আচরণগত ও নকশার প্রশ্ন", text: "অনেক interview-এ “একটি কঠিন bug-এর কথা বলুন” বা “একটি URL shortener কীভাবে নকশা করবেন?”-এর মতো প্রশ্নও থাকে। আচরণগত প্রশ্নের উত্তর দিন STAR গল্প দিয়ে। নকশার প্রশ্নে requirement ও প্রত্যাশিত পরিসর দিয়ে শুরু করুন, প্রধান অংশগুলো (client, API, database, cache) আঁকুন, তারপর trade-off নিয়ে আলোচনা করুন। টাইমার ধরে অনুশীলন করুন, সম্ভব হলে একজন বন্ধুকে interviewer বানিয়ে, তারপর ভাবুন পরেরবার কী অন্যভাবে ব্যাখ্যা করবেন।" }
        ],
        mistakes: ["Input-এর সীমা ও edge case স্পষ্ট না করেই কোড লেখা শুরু করা।", "ভাবার সময় চুপ থাকা, ফলে interviewer আপনার যুক্তি অনুসরণ করতে পারেন না।", "কোনো উদাহরণ trace না করে বা complexity না বলেই সমাধান শেষ বলে ঘোষণা করা।"],
        takeaways: ["স্পষ্ট করুন, সহজ পদ্ধতি দিন, উন্নত করুন, কোড লিখুন, পরীক্ষা ও বিশ্লেষণ করুন, সবই জোরে বলে।", "যে data structure বেছে নেন, তার time ও space trade-off জানুন।"],
        questions: [
            { prompt: "twoSum-এ v[i] insert করার আগে কেন target - v[i] খোঁজা হয়?", options: ["কারণ insert খোঁজার চেয়ে ধীর", "যাতে কোনো element নিজের সঙ্গে জোড়া না হয়", "কারণ unordered_map key সাজিয়ে রাখে"], explanation: "আগে v[i] insert করলে target যদি 2 * v[i] হয়, একই element-এর সঙ্গেই মিলে যেত। আগে খুঁজলে শুধু আগের element পাওয়া যায়।" },
            { prompt: "Hash-map দিয়ে twoSum-এর time ও space complexity কত?", options: ["O(n²) সময়, O(1) জায়গা", "O(n log n) সময়, O(1) জায়গা", "গড়ে O(n) সময়, O(n) জায়গা"], explanation: "প্রতিটি element একবার খোঁজা ও insert করা হয় গড়ে O(1)-এ, আর map-এ সর্বোচ্চ n টি entry থাকতে পারে।" }
        ],
        exercise: {
            title: "Mock interview: প্রথম পুনরাবৃত্ত অক্ষর",
            detail: "Interview-এর মতো করে সমাধান করুন এবং আপনার যুক্তি comment হিসেবে লিখুন।\nসমস্যা: একটি string-এ যে অক্ষর প্রথম দ্বিতীয়বার আসে তা ফেরত দিন, কোনো অক্ষর পুনরাবৃত্ত না হলে '\\0'। উদাহরণ: \"swiss\" → 's', কারণ scan করার সময় index 3-এর 's'-ই প্রথম পাওয়া পুনরাবৃত্তি।\n\nধাপ ১ — আপনার স্পষ্টীকরণের প্রশ্ন এবং দুটি edge case লিখুন।\nধাপ ২ — একটি brute-force পদ্ধতি ও তার complexity বর্ণনা করুন।\nধাপ ৩ — একটি set বা 256 element-এর bool array দিয়ে C++-এ O(n) সমাধান লিখুন।\nধাপ ৪ — পরীক্ষা করুন \"swiss\" → 's', \"abc\" → '\\0', \"\" → '\\0' এবং \"abba\" → 'b', এবং time ও space complexity লিখুন।",
            proof: "আপনার comment, C++ কোড, পরীক্ষা ও complexity বিশ্লেষণ পেস্ট করুন।"
        }
    },
    rest_api_basics: {
        title: "REST API-র ভিত্তি: নকশা, তৈরি ও যাচাই",
        objectives: ["ছোট app-এর জন্য স্পষ্ট REST endpoint নকশা করতে পারবেন: resource, method ও status code।", "Input যাচাই করে এমন ছোট API বানাতে এবং তা কীভাবে নিরাপদ রাখা যায় ব্যাখ্যা করতে পারবেন।"],
        blocks: [
            { title: "কাজ নয়, জিনিস ধরে নকশা করুন", text: "API হলো এমন চুক্তি যা দিয়ে একটি প্রোগ্রাম আরেকটিকে ব্যবহার করে। REST ধাঁচের API-তে URL একটি জিনিসের নাম বলে (resource, সাধারণত বহুবচন বিশেষ্য), আর HTTP method বলে তা দিয়ে কী করতে হবে। তাই /deleteCourse?id=7-এর চেয়ে DELETE দিয়ে /courses/7 বেশি স্পষ্ট। Response-এ থাকে status code এবং সাধারণত JSON। সব জায়গায় একই ধরনের নাম ও error-এর গঠন রাখুন, যাতে অন্য developer পরের endpoint কেমন হবে তা অনুমান করতে পারেন।" },
            { title: "একটি ছোট, চালানো যায় এমন API", text: "এই server শুধু Node.js ব্যবহার করে, কোনো framework নেই। এটি JavaScript-এ লেখা, তবে Java, Python বা C#-এও ধাপ একই: method ও path মেলানো, body পড়া, যাচাই করা, কাজ করা, তারপর উত্তর দেওয়া। লক্ষ করুন, ভুল input পেলে 400 যায় এবং কিছুই সংরক্ষণ হয় না। তালিকাটি memory-তে থাকে, তাই server আবার চালু করলে নতুন কোর্সগুলো থাকে না; আসল API database-এ data রাখে। এটি শেখার উদাহরণ: সবার জন্য খোলা API কত বড় body নেবে তারও সীমা রাখে।" },
            { title: "নিরাপদ রাখুন", text: "Client-কে কখনো অন্ধভাবে বিশ্বাস করবেন না। Browser-এর যাচাই ব্যবহারকারীকে সাহায্য করে, কিন্তু যে কেউ সরাসরি API call করতে পারে, তাই server-কে আবার যাচাই করতে হবে। Database-এ মান parameter হিসেবে পাঠান, SQL লেখার সঙ্গে জোড়া দিয়ে নয়; জোড়া দিলে SQL injection হতে পারে। কে call করছে দেখুন (অচেনা হলে 401) এবং তার এই কাজের অনুমতি আছে কি না দেখুন (না থাকলে 403)। Server-এর ত্রুটি হলে বিস্তারিত নিজেদের log-এ রাখুন, আর password, ফাইলের path বা SQL ছাড়া একটি সহজ 500 বার্তা পাঠান।" }
        ],
        mistakes: ["ভেতরে error বার্তা রেখে 200 পাঠানো, ফলে অন্য প্রোগ্রাম ভাবে কাজটি হয়েছে।", "শুধু browser-এ input যাচাই করা এবং server-এ যা আসে তা বিশ্বাস করা।", "Parameter ব্যবহার না করে লেখা জোড়া দিয়ে SQL বানানো।"],
        takeaways: ["URL resource-এর নাম বলে, method কাজটি বলে, আর status code ফল জানায়।", "Server প্রতিটি request যাচাই করে: input কি সঠিক, কে call করছে, আর তার কি অনুমতি আছে?"],
        questions: [
            { prompt: "Client খালি title দিয়ে POST /courses পাঠাল। সবচেয়ে ভালো response কোনটি?", options: ["খালি কোর্সসহ 200", "স্পষ্ট বার্তাসহ 400, আর কিছু সংরক্ষণ না করা", "500, কারণ server এগোতে পারেনি"], explanation: "Request-টি সঠিক নয়, তাই এটি client-এর ভুল। 500 দিলে ভুলভাবে বোঝাবে যে server নষ্ট।" },
            { prompt: "৭ নম্বর কোর্স মুছতে REST ধাঁচের API-তে কোন request সবচেয়ে মানানসই?", options: ["DELETE /courses/7", "GET /deleteCourse?id=7", "POST /courses/remove-now"], explanation: "URL resource-এর নাম বলে আর DELETE কাজটি বলে। GET দিয়ে data বদলানো উচিত নয়, কারণ cache ও link preview তা আবার চালাতে পারে।" }
        ],
        exercise: {
            title: "কোর্স API-টি বাড়ান",
            detail: "Node.js লাগবে। Windows-এ Command Prompt, অথবা macOS বা Linux-এ terminal ব্যবহার করুন।\n\nধাপ ১ — এই lesson-এর server-টি server.mjs নামে রাখুন, node server.mjs চালান, আর আরেকটি window-তে curl -i localhost:3000/courses চালান।\nধাপ ২ — curl -i -X POST localhost:3000/courses -d \"{\\\"title\\\":\\\"Git\\\"}\" দিয়ে একটি কোর্স তৈরি করুন এবং 201 পেলেন কি না দেখুন।\nধাপ ৩ — GET /courses/{id} যোগ করুন। কোর্সটি ফেরত দিন, আর id না থাকলে 404 দিন।\nধাপ ৪ — চারটি ভুল অবস্থা পরীক্ষা করুন: খালি title, JSON নয় এমন লেখা, অচেনা id ও অচেনা path। প্রতিটির প্রত্যাশিত ও পাওয়া status code লিখুন।",
            proof: "আপনার নতুন কোড, status code-সহ curl command, এবং আসল ব্যবহারকারীর আগে এই API-তে কী যোগ করতেন তা এক বাক্যে পেস্ট করুন।"
        }
    },
    os_basics: {
        title: "Operating system-এর ভিত্তি: process, thread ও memory",
        objectives: ["Process ও thread তুলনা করতে এবং কোনটি কখন ব্যবহার হয় বলতে পারবেন।", "Race condition, deadlock এবং stack ও heap memory-র পার্থক্য ব্যাখ্যা করতে পারবেন।"],
        blocks: [
            { title: "Process ও thread", text: "Operating system অল্প কয়েকটি processor core-এ অনেক প্রোগ্রাম চালায়। সে প্রতিটি core-কে অল্প সময়ের জন্য একটি thread চালাতে দেয়, তারপর আরেকটিতে যায়; এই বদলকে context switch বলে। Process হলো চলমান প্রোগ্রাম, যার নিজের memory আছে, তাই একটি crash করলে সাধারণত অন্যটির ক্ষতি হয় না। Thread একটি process-এর ভেতরে চলে এবং তার memory ভাগ করে। এতে data ভাগ করা সহজ ও দ্রুত, কিন্তু এক thread অন্যটির data এলোমেলোও করতে পারে।" },
            { title: "Race condition, lock ও deadlock", text: "++counter আসলে তিনটি ধাপ: পড়া, এক যোগ করা, লেখা। Lock না থাকলে দুটি thread একই পুরোনো মান পড়তে পারে, আর একটি যোগ হারিয়ে যায়। এটি race condition: ফল নির্ভর করে সময়ের ওপর। C++-এ এমন অরক্ষিত ব্যবহার undefined behavior। Lock (mutex) একবারে একটি thread-কে ঢুকতে দেয়। তবে lock নতুন ঝুঁকিও আনে: thread A যদি lock 1 ধরে lock 2-এর অপেক্ষা করে, আর thread B lock 2 ধরে lock 1-এর অপেক্ষা করে, দুজনই চিরকাল অপেক্ষা করবে। এটি deadlock। সব জায়গায় একই ক্রমে lock নিলে এটি ঠেকানো যায়।" },
            { title: "Stack, heap ও virtual memory", text: "প্রতিটি thread-এর function call ও local variable-এর জন্য একটি stack থাকে। এটি দ্রুত কিন্তু ছোট, তাই শেষ না হওয়া recursion একে ভরে ফেলে: একে stack overflow বলে। Heap-এ থাকে এমন data যার আকার বা আয়ু প্রোগ্রাম চলার সময় ঠিক হয়। যে memory কখনো ছাড়া হয় না তা হলো leak। প্রোগ্রাম সরাসরি আসল memory-র address ব্যবহার করে না: operating system ও processor প্রতিটি process-কে নিজস্ব virtual address দেয় এবং page নামের নির্দিষ্ট আকারের খণ্ডে তা আসল memory-র সঙ্গে মেলায়। এতে process-গুলো আলাদা থাকে।" }
        ],
        mistakes: ["Thread ও process একই জিনিস বলা।", "কয়েকবার পরীক্ষায় ঠিক চলেছে বলে lock ছাড়া thread-এর মধ্যে data ভাগ করা।", "আলাদা function-এ আলাদা ক্রমে দুটি lock নেওয়া।"],
        takeaways: ["Process-এর memory আলাদা; একই process-এর thread memory ভাগ করে।", "ভাগ করা data lock দিয়ে রক্ষা করুন, আর একাধিক lock সবসময় একই ক্রমে নিন।"],
        questions: [
            { prompt: "দুটি thread lock ছাড়া একই bank balance বদলায়, আর মাঝে মাঝে টাকা হারিয়ে যায়। একে কী বলে?", options: ["Stack overflow", "Race condition", "Context switch"], explanation: "দুটি thread একই পুরোনো balance পড়তে পারে, তাই একটি update হারিয়ে যায়। ফল নির্ভর করে সময়ের ওপর।" },
            { prompt: "একটি প্রোগ্রাম crash করলেও অন্যটি সাধারণত চলতে থাকে কেন?", options: ["সব প্রোগ্রাম একটি stack ভাগ করে", "দ্বিতীয় প্রোগ্রামে thread বেশি", "প্রতিটি process-এর নিজস্ব আলাদা memory আছে"], explanation: "Operating system process-গুলোর memory আলাদা রাখে, তাই একটি process সাধারণত অন্যটির ক্ষতি করতে পারে না।" }
        ],
        exercise: {
            title: "টিকিট কাউন্টারকে নিরাপদ করুন",
            detail: "দুটি কাউন্টার একই শো-র টিকিট বিক্রি করে। C++-এ লিখুন এবং g++ -std=c++17 -pthread tickets.cpp দিয়ে compile করুন।\n\nধাপ ১ — int tickets = 1000 এবং একটি function sell() দিয়ে শুরু করুন, যা ৬০০ বার loop চালায় এবং tickets শূন্যের বেশি হলেই কেবল ১ কমায়।\nধাপ ২ — একটি std::mutex দিয়ে যাচাই ও পরিবর্তন দুটোকে একসঙ্গে রক্ষা করুন। শুধু পরিবর্তনের চারপাশে lock দেওয়া কেন যথেষ্ট নয় তা comment-এ লিখুন।\nধাপ ৩ — দুটি thread-এ sell() চালান, দুটিকেই join করুন এবং কত টিকিট বাকি তা print করুন। দুটি thread মোট ১২০০ বার বিক্রির চেষ্টা করে, তাই উত্তর 0 হতে হবে, কখনো ঋণাত্মক নয়।\nধাপ ৪ — deadlock হতে পারে এমন দুই lock-এর একটি উদাহরণ comment-এ লিখুন এবং কীভাবে ঠেকাবেন তা বলুন।",
            proof: "আপনার C++ কোড, তিনবার চালানোর output ও দুটি comment পেস্ট করুন।"
        }
    },
    cpp_recursion: {
        title: "Recursion: যে function নিজেকে call করে",
        objectives: ["base case এবং তার দিকে এগোনো একটি ধাপসহ recursive function লিখতে পারবেন।", "কাগজে call-গুলো অনুসরণ করতে এবং কখন loop ভালো তা বলতে পারবেন।"],
        blocks: [
            { title: "একটি base case ও একটি ছোট সমস্যা", text: "Recursive function একটি সমস্যা সমাধান করতে নিজেকেই একই সমস্যার ছোট রূপ সমাধান করতে বলে। এর দুটি অংশ লাগে। Base case সবচেয়ে ছোট সমস্যার উত্তর সরাসরি দেয়, আর কোনো call ছাড়াই। Recursive ধাপ সমস্যাটিকে ছোট করে, তাই call-গুলো সবসময় base case-এর দিকে এগোয়। যেকোনো একটি অংশ ভুল হলে call আর থামে না।" },
            { title: "Call-গুলো অনুসরণ করুন", text: "প্রতিটি call তার ভেতরের call ফেরত না আসা পর্যন্ত অপেক্ষা করে, আর অপেক্ষায় থাকা প্রতিটি call stack-এ নিজের parameter রাখে। তারপর উত্তরগুলো উল্টো ক্রমে ফিরে আসে। ভুল খুঁজে পাওয়ার সবচেয়ে সহজ উপায় হলো এই সিঁড়িটি আঁকা, আর interview-তেও প্রায়ই মুখে বলে এটি করতে বলা হয়। খুব গভীর recursion অনেক stack memory নেয় এবং প্রোগ্রাম crash করাতে পারে।" },
            { title: "কখন recursion স্বাভাবিক পছন্দ", text: "সংখ্যার তালিকা যোগ করার মতো সহজ পুনরাবৃত্তিতে loop ব্যবহার করুন। Data-র ভেতরে যখন তার নিজেরই ছোট রূপ থাকে, তখন recursion বেশি পরিষ্কার: একটি tree-র বাম ও ডান পাশে আরও tree থাকে, আর folder-এর ভেতরে folder থাকে। Merge sort, depth-first search ও dynamic programming-এর ভিত্তিও এটি। সেগুলো এই সিলেবাসে পরে আসবে।" }
        ],
        mistakes: ["Base case ভুলে যাওয়া, অথবা এমন base case লেখা যেখানে কিছু input কখনো পৌঁছায় না; যেমন n ঋণাত্মক হতে পারে, অথচ শুধু n == 0 দেখা।", "একই মান দিয়ে আবার call করা, ফলে সমস্যা কখনো ছোট হয় না।", "খুব লম্বা সহজ গণনায় recursion ব্যবহার করা, যেখানে loop বেশি নিরাপদ।"],
        takeaways: ["প্রতিটি recursive function-এ একটি base case ও তার দিকে এগোনো একটি ধাপ লাগে।", "কোড চালানোর আগে 0, 1 ও 3-এর মতো ছোট input কাগজে অনুসরণ করুন।"],
        questions: [
            { prompt: "n == 0 হলে f(n) যদি 1 ফেরত দেয়, আর না হলে n * f(n - 1) দেয়, তবে f(3) কত?", options: ["3", "6", "এটি কখনো থামে না"], explanation: "f(3) = 3 * 2 * 1 * f(0) = 6। এই function factorial হিসাব করে।" },
            { prompt: "একটি recursive function 5-এর জন্য কাজ করে, কিন্তু -1 দিলে crash করে। সবচেয়ে সম্ভাব্য কারণ কী?", options: ["ঋণাত্মক সংখ্যার জন্য base case-এ কখনো পৌঁছায় না", "Recursion int ফেরত দিতে পারে না", "Compiler function-টি মুছে ফেলেছে"], explanation: "Base case শুধু n == 0 দেখলে -1 থেকে -2, -3 হতে থাকে, যতক্ষণ না stack ভরে যায়।" }
        ],
        exercise: {
            title: "তিন ধাপে recursion অনুশীলন",
            detail: "প্রতিটি function C++-এ loop ছাড়া লিখুন।\n\nধাপ ১ — exp >= 0-এর জন্য power(base, exp) লিখুন। পরীক্ষা: power(2, 5) হবে 32 এবং power(7, 0) হবে 1।\nধাপ ২ — isPalindrome(text, left, right) লিখুন, যা দুই প্রান্ত মিলিয়ে ভেতরের দিকে এগোয়। \"level\" (true), \"hello\" (false) ও \"\" (true) পরীক্ষা করুন।\nধাপ ৩ — power(2, 3)-এর call-গুলো comment-এ সিঁড়ির মতো আঁকুন।\nধাপ ৪ — বাস্তব কাজে দুটির কোনটি loop দিয়ে লিখতেন এবং কেন, এক বাক্যে বলুন।",
            proof: "আপনার C++ কোড, পরীক্ষার output, সিঁড়ি ও বাক্যটি পেস্ট করুন।"
        }
    },
    cpp_inheritance: {
        title: "Inheritance ও polymorphism",
        objectives: ["Base class ও virtual function দিয়ে একই কোডকে অনেক type-এর সঙ্গে কাজ করাতে পারবেন।", "একটি উদাহরণ দিয়ে encapsulation, inheritance, polymorphism ও abstraction ব্যাখ্যা করতে পারবেন।"],
        blocks: [
            { title: "একটি interface, অনেক type", text: "Payment বলে প্রতিটি payment কী করতে পারে, কিন্তু কীভাবে করে তা বলে না। virtual লেখা এবং = 0 দেওয়া function-এর এখানে কোনো body নেই, তাই Payment abstract; শুধু Payment-এর object বানানো যায় না। CardPayment ও WalletPayment এর থেকে inherit করে এবং প্রত্যেকে pay-এর নিজস্ব রূপ দেয়। override শব্দটি compiler-কে যাচাই করতে বলে যে function-টি সত্যিই base class-এর কোনো function-এর সঙ্গে মেলে।" },
            { title: "Polymorphism-এর ব্যবহার", text: "Loop-টি শুধু Payment type চেনে, তবু প্রতিটি object-এর জন্য সঠিক pay চলে। প্রোগ্রাম চলার সময় object-এর আসল type দেখে এই বাছাই হয়। একে runtime polymorphism বলে। কাল তৃতীয় একটি payment type যোগ করলেও এই loop বদলাতে হবে না। Payment pointer দিয়ে object মুছলে virtual destructor নিশ্চিত করে যে সেটি ঠিকভাবে পরিষ্কার হয়।" },
            { title: "চারটি ধারণা ও একটি সতর্কতা", text: "\"B হলো এক ধরনের A\" বাক্যটি সব জায়গায় সত্য হলেই inheritance ব্যবহার করুন: wallet payment এক ধরনের payment। গাড়ি নিজে engine নয়, গাড়ির engine আছে, তাই Car-এর ভেতরে একটি Engine object রাখুন। একে composition বলে, আর পরে এটি বদলানো প্রায়ই সহজ হয়। Class-এর গভীর বংশতালিকা বোঝা কঠিন, তাই ছোট রাখুন।" }
        ],
        mistakes: ["Base function-এ virtual না দেওয়া, ফলে base pointer দিয়ে call করলে base-এর রূপটিই চলে।", "Base class-এ virtual destructor ছাড়া base pointer দিয়ে object মুছে ফেলা।", "\"এক ধরনের\" বাক্যটি সত্য না হলেও শুধু কোড পুনর্ব্যবহারের জন্য inheritance ব্যবহার করা।"],
        takeaways: ["Virtual function একই কোডকে অনেক type-এর সঙ্গে কাজ করতে দেয়।", "আগে composition ভাবুন, আর প্রকৃত \"এক ধরনের\" সম্পর্কে inheritance।"],
        questions: [
            { prompt: "একটি Payment pointer একটি WalletPayment-কে দেখায়। pay() virtual ও override করা হলে কোনটি চলবে?", options: ["Payment-এর রূপ", "দুটিই, একটির পর একটি", "WalletPayment-এর রূপ"], explanation: "Virtual call চলার সময় object-এর আসল type ব্যবহার করে, pointer-এর type নয়।" },
            { prompt: "কোন জোড়াটি inheritance-এর ভালো ব্যবহার?", options: ["Circle এক ধরনের Shape", "Car এক ধরনের Engine", "Student এক ধরনের Address"], explanation: "যেখানে shape দরকার সেখানে circle ব্যবহার করা যায়। গাড়ির engine আছে, আর student-এর address আছে, তাই সেগুলো composition।" }
        ],
        exercise: {
            title: "বিভিন্ন আকৃতির ক্ষেত্রফল বের করুন",
            detail: "C++-এ লিখুন এবং g++ -std=c++17 দিয়ে compile করুন।\n\nধাপ ১ — virtual destructor ও double area() const = 0 সহ একটি abstract class Shape বানান।\nধাপ ২ — Rectangle ও Circle যোগ করুন। প্রত্যেকে নিজের মাপ private রাখবে এবং area() override করবে।\nধাপ ৩ — দুটিকেই std::vector<std::unique_ptr<Shape>>-এ রেখে এক loop-এ ক্ষেত্রফল যোগ করুন। ৩ × ৪ আয়তক্ষেত্র ও ১ ব্যাসার্ধের বৃত্তের যোগফল প্রায় 15.14।\nধাপ ৪ — loop না বদলে Triangle যোগ করুন। চারটি ধারণা আপনার কোডের কোথায় আছে তা comment-এ লিখুন।",
            proof: "আপনার C++ কোড, output ও comment পেস্ট করুন।"
        }
    },
    dsa_stack_dfs: {
        title: "Stack ও depth-first search",
        objectives: ["শেষে ঢোকা জিনিস আগে বের হতে হবে এমন সমস্যায় stack ব্যবহার করতে পারবেন।", "Depth-first search দিয়ে graph ঘুরতে এবং DFS ও BFS-এর মধ্যে বেছে নিতে পারবেন।"],
        blocks: [
            { title: "Stack: শেষে ঢোকে, আগে বের হয়", text: "Stack অনেকটা প্লেটের স্তূপের মতো: ওপরে রাখেন, ওপর থেকেই নেন। push, top ও pop প্রতিটির সময় O(1)। যেসব সমস্যায় সবচেয়ে নতুন খোলা জিনিসটি আগে শেষ করতে হয় সেখানে এটি মানায়, যেমন bracket মেলানো, undo বোতাম বা browser-এর Back বোতাম। top বা pop call করার আগে সবসময় দেখুন stack খালি কি না।" },
            { title: "Depth-first search", text: "Depth-first search একটি পথ ধরে যত দূর পারে যায়, তারপর পিছিয়ে এসে পরের পথ ধরে, যেন গোলকধাঁধায় হাঁটা। Function call-গুলো নিজেরাই একটি stack তৈরি করে, তাই পিছিয়ে আসার কাজটি recursion করে দেয়। seen তালিকা একই জায়গায় ঘুরতে থাকা ঠেকায়। Adjacency list দিয়ে সময় লাগে O(V + E)। যে node-এ এখনো পৌঁছানো হয়নি, countGroups তার প্রতিটি থেকে নতুন search শুরু করে, তাই এটি আলাদা দলের সংখ্যা গোনে।" },
            { title: "DFS না BFS?", text: "BFS queue ব্যবহার করে এবং স্তরে স্তরে বাইরে যায়, তাই এটি সবচেয়ে কম ধাপ খুঁজে পায়। DFS stack ব্যবহার করে আগে গভীরে যায়, তাই graph-এর গঠন নিয়ে প্রশ্নে মানায়, যেমন cycle আছে কি না বা কাজের ক্রম কী। রাস্তার দৈর্ঘ্য আলাদা হলে কোনোটিই সবচেয়ে কম দূরত্ব দেয় না: এরপর Dijkstra-র algorithm শিখুন, এই মডিউলের জন্য আমাদের বাছাই করা কোর্সে।" }
        ],
        mistakes: ["খালি stack-এ top() বা pop() call করা।", "প্রতিবেশী দেখার আগে node-কে seen না করা, ফলে cycle কখনো শেষ হয় না।", "DFS-এ প্রথম পাওয়া পথকেই সবচেয়ে ছোট পথ বলা।"],
        takeaways: ["সবচেয়ে নতুন জিনিসটি আগে সামলাতে হলে stack ব্যবহার করুন।", "DFS গঠন নিয়ে প্রশ্নের উত্তর দেয়, আর BFS সবচেয়ে কম ধাপ খুঁজে দেয়।"],
        questions: [
            { prompt: "Undo বোতামের জন্য কোন structure সবচেয়ে মানানসই?", options: ["Queue", "Stack", "সাজানো array"], explanation: "Undo সবচেয়ে নতুন কাজটি আগে ফেরায়, আর stack সবচেয়ে নতুন জিনিসটি আগে দেয়।" },
            { prompt: "বন্ধুদের network-এ কোনো weight নেই। দুজনের মধ্যে সবচেয়ে কম ধাপ কোন search খুঁজে পায়?", options: ["DFS", "দুটিই সবসময় একই পথ দেয়", "BFS"], explanation: "BFS দূরত্বের ক্রমে মানুষদের দেখে। DFS আগে লম্বা পথ দিয়েও পৌঁছাতে পারে।" }
        ],
        exercise: {
            title: "বন্ধুদের দল গুনুন",
            detail: "ছয়জন শিক্ষার্থীর নম্বর 0 থেকে 5। বন্ধুত্ব: 0-1, 1-2 ও 3-4। 5 নম্বরের এখনো কোনো বন্ধু নেই।\n\nধাপ ১ — C++-এ adjacency list বানান। বন্ধুত্ব দুই দিকেই, তাই প্রতিটি জোড়া দুবার যোগ করুন।\nধাপ ২ — DFS দিয়ে countGroups লিখুন। উত্তর 3 হতে হবে।\nধাপ ৩ — 2-3 বন্ধুত্ব যোগ করুন এবং উত্তর 2 হয় কি না দেখুন।\nধাপ ৪ — recursion-এর বদলে std::stack<int> দিয়ে dfs আবার লিখুন এবং উত্তর একই থাকে কি না দেখুন। Time complexity লিখুন।",
            proof: "আপনার C++ কোড, দুটি output ও complexity পেস্ট করুন।"
        }
    },
    dsa_dynamic: {
        title: "ধাপে ধাপে dynamic programming",
        objectives: ["একই ছোট সমস্যা বারবার সমাধান করতে হয় এমন সমস্যা চিনতে পারবেন।", "স্পষ্ট state, নিয়ম ও শুরুর মান থেকে dynamic programming-এর table বানাতে পারবেন।"],
        blocks: [
            { title: "একই জিনিস দুবার সমাধান করবেন না", text: "Fibonacci-র সাধারণ recursion একই কাজ বারবার করে, তাই সময় খুব দ্রুত (exponential হারে) বাড়ে। প্রথমবারেই প্রতিটি উত্তর জমা রাখলে 0 থেকে n পর্যন্ত প্রতিটি মান একবারই হিসাব হয়, আর সময় হয় O(n)। Dynamic programming (DP) এই ধারণাই: ছোট সমস্যার উত্তর জমা রেখে আবার ব্যবহার করা। Recursion-এর ভেতরে উত্তর জমা রাখাকে memoization বলে।" },
            { title: "State, নিয়ম, শুরু", text: "কোড লেখার আগে তিনটি প্রশ্নের উত্তর দিন। State: table-এর একটি ঘর কী বোঝায়? এখানে best[a] হলো a টাকা বানাতে সবচেয়ে কম কয়েনের সংখ্যা। নিয়ম: একটি ঘর ছোট ঘরগুলো কীভাবে ব্যবহার করে? প্রতিটি কয়েন c নিয়ে best[a - c] + 1 দেখুন। শুরু: কোন ঘর আগেই জানা? best[0] হলো 0। তারপর ছোট থেকে বড় দিকে table ভরুন। সময় O(amount × কয়েনের ধরন)।" },
            { title: "সবচেয়ে বড় কয়েনটিই আগে নিই না কেন?", text: "প্রতি মুহূর্তে যেটি সবচেয়ে ভালো দেখায় সেটি নেওয়াকে greedy পদ্ধতি বলে। এটি দ্রুত, কিন্তু ভুল হতে পারে, যেমন এই উদাহরণে। Dynamic programming সব বিকল্প তুলনা করে, তাই সেরা উত্তরটি পায়। প্রশ্নে সবচেয়ে কম, সবচেয়ে বেশি বা কতভাবে করা যায় চাওয়া হলে, আর একই ছোট প্রশ্ন বারবার এলে DP ভাবুন।" }
        ],
        mistakes: ["Table-এর একটি ঘর কী বোঝায় তা এক বাক্যে বলতে পারার আগেই কোড লেখা।", "ছোট একটি বিপরীত উদাহরণ দিয়ে যাচাই না করে greedy পছন্দ ব্যবহার করা।", "উত্তর নেই এমন অবস্থা ভুলে যাওয়া, যেমন শুধু ২ টাকার কয়েন দিয়ে ৩ টাকা।"],
        takeaways: ["DP = state + নিয়ম + শুরুর মান, ছোট থেকে বড় দিকে ভরা।", "কোডে ভরসা করার আগে ছোট input-এ table হাতে মিলিয়ে দেখুন।"],
        questions: [
            { prompt: "কোন বৈশিষ্ট্য থাকলে dynamic programming কাজে লাগে?", options: ["Input আগে থেকেই সাজানো", "একই ছোট সমস্যা অনেকবার আসে", "প্রোগ্রামে দুটি thread লাগে"], explanation: "DP প্রতিটি ছোট সমস্যার উত্তর জমা রেখে আবার ব্যবহার করে সময় বাঁচায়।" },
            { prompt: "1, 3 ও 4 টাকার কয়েন দিয়ে 6 টাকা বানাতে সবচেয়ে কম কয়টি কয়েন লাগে?", options: ["2", "3", "6"], explanation: "3 + 3-এ দুটি কয়েন লাগে। আগে 4 নিলে হয় 4 + 1 + 1, অর্থাৎ তিনটি।" }
        ],
        exercise: {
            title: "পড়ার session বাছাই করুন",
            detail: "প্রতি সন্ধ্যায় একটি পড়ার session আছে যার কিছু point আছে, কিন্তু বিশ্রাম দরকার, তাই পরপর দুই সন্ধ্যায় যাওয়া যাবে না। সর্বোচ্চ মোট বের করুন। উদাহরণ: {3, 10, 4, 8} হলে 18, অর্থাৎ 10 + 8।\n\nধাপ ১ — State এক বাক্যে লিখুন, যেমন \"best[i] হলো প্রথম i সন্ধ্যা ব্যবহার করে সর্বোচ্চ মোট\"।\nধাপ ২ — নিয়ম লিখুন: i নম্বর সন্ধ্যা বাদ দিন, অথবা নিয়ে দুই সন্ধ্যা আগের সেরা মোট যোগ করুন।\nধাপ ৩ — C++-এ লিখুন। পরীক্ষা করুন {3, 10, 4, 8} (18), {5, 1, 1, 5} (10), {7} (7) ও {} (0)।\nধাপ ৪ — সময় ও memory লিখুন। পুরো table-এর বদলে দুটি variable কীভাবে যথেষ্ট হতে পারে তা ব্যাখ্যা করুন।",
            proof: "আপনার state, নিয়ম, C++ কোড, পরীক্ষার output ও ব্যাখ্যা পেস্ট করুন।"
        }
    },
    math_basics: {
        title: "Programmer-দের জন্য discrete maths",
        objectives: ["Logic দিয়ে শর্ত সহজ করতে এবং প্রোগ্রামকে কতগুলো অবস্থা সামলাতে হবে গুনতে পারবেন।", "Remainder operator নিরাপদে ব্যবহার করতে এবং যোগফল থেকে algorithm-এর বৃদ্ধি বুঝতে পারবেন।"],
        blocks: [
            { title: "Logic: শর্ত সহজ করুন", text: "প্রতিটি if আসলে ছোট একটি logic। ওপরের দুটি নিয়মকে De Morgan-এর সূত্র বলে; এগুলো দিয়ে bracket-এর সামনের বিভ্রান্তিকর \"not\" সরানো যায়। লক্ষ করুন, \"and\" বদলে \"or\" হয়। কোনো শর্ত পড়তে কঠিন হলে true ও false-এর সব অবস্থার একটি ছক লিখুন। তিনটি শর্ত থাকলে 2 × 2 × 2 = 8টি অবস্থা, আর সেটিই ভালো একটি test তালিকা।" },
            { title: "গণনা: কতগুলো অবস্থা?", text: "সহজ সমাধানটি যথেষ্ট দ্রুত হবে কি না তা কোড লেখার আগেই গণনা বলে দেয়। প্রতিটি জোড়া দেখা দুটি nested loop প্রায় n² / 2 ধাপ নেয়, তাই এটি O(n²)। সব subset দেখলে প্রতিটি নতুন item-এ কাজ দ্বিগুণ হয়: 30টি item-এই একশ কোটির বেশি subset। সংখ্যাটি খুব বড় হলে দ্রুত কম্পিউটার নয়, আরও ভালো ধারণা দরকার।" },
            { title: "Remainder: ঘড়ি, পালা ও hash table", text: "যা ঘুরে আবার শুরু হয় তার সবকিছুতে remainder operator % লাগে: ঘড়ি, সপ্তাহের দিন, পালা করে কাজ, আর hash table-এর ঘর বাছাই। n % 2 == 0 হলে সংখ্যাটি জোড়। C++-এ বাম পাশ ঋণাত্মক হলে ফলও ঋণাত্মক হতে পারে, তখন array-র index ভুল হয়। m খুব বড় না হলে ছোট wrap function-টি এটি ঠিক করে।" }
        ],
        mistakes: ["not (A and B)-কে (not A) and (not B) বানানো।", "n % 2 == 1 দিয়ে বিজোড় দেখা, যা ঋণাত্মক বিজোড় সংখ্যায় ভুল হয়। n % 2 != 0 ব্যবহার করুন।", "কতগুলো subset আছে তা আগে না গুনে সব subset দেখার চেষ্টা করা।"],
        takeaways: ["আগে অবস্থাগুলো গুনুন, তারপর ঠিক করুন সহজ সমাধানটি যথেষ্ট দ্রুত কি না।", "C++-এ % বাম পাশের চিহ্ন রাখে, তাই ঋণাত্মক মান নিজে ঠিক করুন।"],
        questions: [
            { prompt: "!(isOpen && hasSeat)-এর সমান কোন শর্ত?", options: ["!isOpen && !hasSeat", "!isOpen || !hasSeat", "isOpen || hasSeat"], explanation: "De Morgan-এর সূত্রে \"and\" হয়ে যায় \"or\", আর প্রতিটি অংশ উল্টে যায়।" },
            { prompt: "দশটি দল প্রত্যেকে অন্য সব দলের সঙ্গে একবার খেলে। মোট কয়টি ম্যাচ?", options: ["100", "90", "45"], explanation: "জোড়ার সংখ্যা 10 × 9 / 2 = 45। 2 দিয়ে ভাগ করলে A বনাম B দুবার গোনা হয় না।" }
        ],
        exercise: {
            title: "একটি tournament ও পালার তালিকা",
            detail: "C++-এ লিখুন।\n\nধাপ ১ — প্রতিটি দল অন্য সব দলের সঙ্গে একবার খেলে এমন tournament-এর জন্য long long matches(int teams) লিখুন। পরীক্ষা: 0 (0), 1 (0), 5 (10) ও 10 (45)।\nধাপ ২ — প্রতিটি জোড়া গোনে এমন দুটি nested loop দিয়ে উত্তর যাচাই করুন। 0 থেকে 50 দল পর্যন্ত দুটি উত্তর মিলিয়ে দেখুন।\nধাপ ৩ — পাঁচ বন্ধু পালা করে রান্না করে। cookOnDay(day) লিখুন, যেখানে day 0 হলো বন্ধু 0। আগের দিনের জন্যও কাজ করতে হবে: day 7 হলো বন্ধু 2 এবং day -1 হলো বন্ধু 4।\nধাপ ৪ — bracket-এর আগে \"not\" না রেখে !(isAdmin || (isOwner && !isLocked)) আবার লিখুন এবং loop দিয়ে 8টি অবস্থাই মিলিয়ে দেখুন।",
            proof: "আপনার C++ কোড, output ও সহজ করা শর্তটি পেস্ট করুন।"
        }
    },
    sql_transactions: {
        title: "Subquery ও transaction",
        objectives: ["একটি query-র ভেতরে আরেকটি query দিয়ে row-কে হিসাব করা মানের সঙ্গে তুলনা করতে পারবেন।", "সম্পর্কিত পরিবর্তন একসঙ্গে রাখতে transaction ব্যবহার করতে এবং সহজ ভাষায় ACID ব্যাখ্যা করতে পারবেন।"],
        blocks: [
            { title: "Query-র ভেতরে query", text: "Subquery হলো একটি SELECT-এর ভেতরে আরেকটি SELECT। Database ভেতরের query-র ফল বের করে বাইরেরটিতে ব্যবহার করে। একটি row-কে যখন অনেক row থেকে হিসাব করা কিছুর সঙ্গে তুলনা করতে হয় তখন এটি লাগে, কারণ WHERE সরাসরি AVG বা MAX ব্যবহার করতে পারে না। দ্বিতীয় সর্বোচ্চ মান বের করা একটি জনপ্রিয় অনুশীলনের প্রশ্ন। আলাদা নম্বর একটিই থাকলে এই query NULL দেয়।" },
            { title: "সব, না হলে কিছুই না", text: "টাকা পাঠাতে দুটি update লাগে। মাঝখানে system থেমে গেলে 500 টাকা হারিয়ে যায়। Transaction দুটিকে এক একক বানায়: COMMIT সবগুলো সংরক্ষণ করে, আর ROLLBACK সবগুলো বাতিল করে। প্রতিটি UPDATE-এর পর আপনার প্রোগ্রামের দেখা উচিত সত্যিই একটি row বদলেছে কি না, কারণ যে account নেই তার নম্বর দিলে কোনো error ছাড়াই শূন্যটি row বদলায়।" },
            { title: "ACID, আর একসঙ্গে দুজন ব্যবহারকারী", text: "ACID interview-র একটি সাধারণ বিষয়, তাই প্রতিটি অক্ষরের জন্য একটি সহজ বাক্য শিখুন। Isolation-এর কয়েকটি স্তর আছে: শক্ত স্তর বেশি সমস্যা ঠেকায়, কিন্তু transaction-কে অপেক্ষা করাতে বা আবার চেষ্টা করাতে পারে। পরিচিত একটি ভুল হলো কত আসন আছে তা পড়া, প্রোগ্রামে সিদ্ধান্ত নেওয়া, তারপর পরে লেখা; এতে দুজন শেষ আসনটি কিনে ফেলতে পারে। শর্তসহ একটিমাত্র UPDATE এটি ঠেকায়।" }
        ],
        mistakes: ["WHERE marks > AVG(marks) লেখা। Aggregate থাকতে হবে subquery বা HAVING-এ।", "কারও click-এর অপেক্ষায় transaction খোলা রাখা, যা অন্য ব্যবহারকারীদের আটকাতে পারে।", "সুরক্ষা ছাড়া মান পড়া, প্রোগ্রামে বদলানো এবং আবার লেখা।"],
        takeaways: ["অনেক row থেকে হিসাব করা মানের সঙ্গে একটি row তুলনা করতে subquery ব্যবহার করুন।", "যে পরিবর্তনগুলো একসঙ্গে হওয়া দরকার, সেগুলো এক transaction-এ রাখুন।"],
        questions: [
            { prompt: "দুটি update-এর প্রথমটির পর, COMMIT-এর আগে system crash করল। Database কী রাখে?", options: ["শুধু প্রথম update", "কোনো update-ই নয়", "দুটি update-ই"], explanation: "Atomicity মানে সব, না হলে কিছুই না। COMMIT না হলে প্রথম পরিবর্তনও ফিরিয়ে নেওয়া হয়।" },
            { prompt: "দুজন একই মুহূর্তে শেষ আসনটি কিনছেন। কোন পদ্ধতি সবচেয়ে নিরাপদ?", options: ["WHERE left_count > 0 সহ একটি UPDATE, তারপর row বদলেছে কি না দেখা", "SELECT দিয়ে সংখ্যা পড়া, এক সেকেন্ড পরে UPDATE করা", "দুজনকেই পাতা refresh করতে বলা"], explanation: "যাচাই ও পরিবর্তন একসঙ্গে হয়, তাই দুটির মধ্যে একটি update-ই row বদলাতে পারে।" }
        ],
        exercise: {
            title: "ফলাফল খুঁজুন ও নিরাপদে টাকা পাঠান",
            detail: "SQLite, PostgreSQL বা যেকোনো online SQL editor ব্যবহার করুন।\n\nধাপ ১ — results(name, marks) বানান: Rahim 60, Karim 80, Nila 90 ও Tania 50। গড়ের বেশি পাওয়া সবাইকে খুঁজুন। গড় 70, তাই উত্তর Karim ও Nila।\nধাপ ২ — দ্বিতীয় সর্বোচ্চ নম্বর (80) বের করুন। 90 পাওয়া আরেকজন যোগ করে দেখুন উত্তর এখনো 80 কি না।\nধাপ ৩ — CHECK (balance >= 0) নিয়মসহ accounts(id, balance) বানান এবং দুটি account-এ 1000 ও 200 টাকা দিন। Transaction-এর ভেতরে 500 পাঠান এবং মোট এখনো 1200 কি না দেখুন।\nধাপ ৪ — একটি transaction শুরু করে 5000 পাঠানোর চেষ্টা করুন এবং নিয়মটি কীভাবে থামায় দেখুন। ROLLBACK চালিয়ে দেখুন কোনো balance বদলায়নি।",
            proof: "আপনার SQL, প্রতিটি ধাপের ফল এবং ACID-এর প্রতিটি অক্ষরের জন্য এক বাক্য পেস্ট করুন।"
        }
    },
    net_transport: {
        title: "TCP, UDP ও network-এর স্তর",
        objectives: ["প্রতিদিনের একটি উদাহরণ দিয়ে network-এর চারটি মূল স্তর ব্যাখ্যা করতে পারবেন।", "কারণসহ TCP ও UDP-র মধ্যে বেছে নিতে পারবেন।"],
        blocks: [
            { title: "স্তর: প্রতিটির একটিই কাজ", text: "চিঠি পাঠানোর কথা ভাবুন। আপনি বার্তা লেখেন (application), সাধারণ না রেজিস্টার্ড ডাক তা বাছেন (transport), ঠিকানা লেখেন (internet), আর গাড়ি সেটি পরের অফিসে নেয় (link)। প্রতিটি স্তর নিচের স্তরকে ব্যবহার করে, তার খুঁটিনাটি না জেনেই। তাই একই web page Wi-Fi বা তার, দুটিতেই চলে। IP address কম্পিউটারটি খুঁজে দেয়, আর port number তার ভেতরের সঠিক প্রোগ্রামটি।" },
            { title: "TCP ও UDP", text: "TCP শুরু হয় তিন ধাপের handshake দিয়ে: SYN, SYN-ACK, ACK। তারপর এটি data-তে নম্বর দেয়, হারানো অংশ আবার চায় এবং network ব্যস্ত হলে গতি কমায়। UDP শুধু আলাদা আলাদা packet পাঠায়, তাই এটি সহজ ও দ্রুত, কিন্তু কিছু packet হারাতে বা ক্রম ভেঙে পৌঁছাতে পারে। HTTP-র সবচেয়ে নতুন সংস্করণ HTTP/3 চলে QUIC-এর ওপর, যা UDP-র ওপরে নিজে নির্ভরযোগ্যতা যোগ করে।" },
            { title: "সংযোগ কোথায় ব্যর্থ হচ্ছে খুঁজুন", text: "কোনো site না খুললে অনুমান না করে একবারে একটি স্তর পরীক্ষা করুন। nslookup ব্যর্থ হলে সমস্যা নামে বা DNS-এ। নাম ঠিক আছে কিন্তু curl সময় পেরিয়ে থেমে গেলে network, firewall বা বন্ধ server দেখুন। curl যদি 500-এর মতো status code দেখায়, network ঠিক আছে, সমস্যা application-এ। শুধু ping ব্যর্থ হলে তেমন কিছু প্রমাণ হয় না, কারণ অনেক server এর উত্তর দেয় না।" }
        ],
        mistakes: ["UDP সবসময় দ্রুত বলা। এতে অপেক্ষা কম, কিন্তু হারানো data application-কেই সামলাতে হয়।", "ping ব্যর্থ মানেই website বন্ধ ভাবা।", "IP address (কোন কম্পিউটার) আর port (কোন প্রোগ্রাম) গুলিয়ে ফেলা।"],
        takeaways: ["যে data পুরো ও ক্রমানুসারে পৌঁছাতে হবে তার জন্য TCP। যেখানে দেরি হওয়া হারানোর চেয়ে খারাপ সেখানে UDP।", "আগে নাম, তারপর সংযোগ, তারপর application দেখুন।"],
        questions: [
            { prompt: "সরাসরি voice call-এ প্রায়ই UDP ব্যবহার হয় কেন?", options: ["UDP কণ্ঠ encrypt করে", "UDP কখনো packet হারায় না", "দেরিতে আসা শব্দ হারানো শব্দের চেয়ে খারাপ"], explanation: "হারানো শব্দ আবার আসার অপেক্ষা করলে কথায় ফাঁক তৈরি হতো, তাই call চলতেই থাকে।" },
            { prompt: "nslookup একটি IP address দিল, আর curl দেখাল status 500। সমস্যা কোথায়?", options: ["DNS-এ", "Server-এর application-এ", "আপনার Wi-Fi-তে"], explanation: "নাম পাওয়া গেছে এবং server উত্তর দিয়েছে, তাই network ঠিক আছে। 5xx code মানে application ব্যর্থ হয়েছে।" }
        ],
        exercise: {
            title: "একটি website-কে স্তরে স্তরে অনুসরণ করুন",
            detail: "Windows-এ Command Prompt, অথবা macOS বা Linux-এ terminal ব্যবহার করুন। পছন্দের একটি public website বাছুন।\n\nধাপ ১ — তার নাম দিয়ে nslookup চালান এবং একটি IP address লিখে রাখুন।\nধাপ ২ — tracert (Windows) বা traceroute (macOS বা Linux; Linux-এ install করতে হতে পারে) চালিয়ে কয়টি hop তা গুনুন। তারকা চিহ্নের লাইন মানে সেই router উত্তর দেয়নি।\nধাপ ৩ — https address দিয়ে curl -I চালান এবং status code লিখুন। তারপর https://no-such-site.invalid-এর মতো ভুল নাম দিয়ে error কীভাবে আলাদা তা লিখুন।\nধাপ ৪ — ফাইল download, সরাসরি video call ও ব্যাংকের payment-এর জন্য TCP না UDP তা বাছুন এবং একটি করে কারণ দিন।",
            proof: "আপনার command, প্রতিটি output-এর ছোট অংশ এবং কারণসহ তিনটি পছন্দ পেস্ট করুন।"
        }
    },
    web_basics: {
        title: "Web page-এর ভিত্তি: HTML, CSS ও JavaScript",
        objectives: ["স্পষ্ট গঠন, ফোনে মানানসই layout ও একটি interactive অংশসহ ছোট পাতা বানাতে পারবেন।", "কোন কাজ HTML-এর, কোনটি CSS-এর আর কোনটি JavaScript-এর তা বলতে পারবেন।"],
        blocks: [
            { title: "HTML পাতাকে অর্থ দেয়", text: "HTML বলে প্রতিটি অংশ কী: শিরোনাম, form, বোতাম, তালিকা। দেখতে কেমন তা দিয়ে নয়, অর্থ দিয়ে tag বাছুন। আসল button keyboard ও screen reader দিয়ে কাজ করে, রঙিন div করে না। প্রতিটি input-এর একটি label দরকার। viewport লাইনটির কারণে ফোন চওড়া পাতা ছোট না করে নিজের আসল প্রস্থ ব্যবহার করে।" },
            { title: "CSS দেখতে কেমন হবে তা ঠিক করে", text: "CSS element বেছে তাদের চেহারা দেয়। আগে ছোট পর্দার জন্য লিখুন, তারপর @media দিয়ে চওড়া পর্দার নিয়ম যোগ করুন। Grid ও flexbox জিনিসগুলোকে সারি ও কলামে সাজায়, তাই নির্দিষ্ট অবস্থান লিখে দিতে হয় না। পাঠকের লেখার আকারের সঙ্গে যা বড় হওয়া উচিত তার জন্য rem ব্যবহার করুন। পাতাটি প্রায় 360 pixel প্রস্থে পরীক্ষা করুন, কারণ অনেকে ফোনে খুলবেন।" },
            { title: "JavaScript ব্যবহারকারীর কাজে সাড়া দেয়", text: "JavaScript click বা form জমা দেওয়ার মতো event-এর অপেক্ষা করে, তারপর পাতা বদলায়। কোডটি body শেষ হওয়ার ঠিক আগে একটি script tag-এ রাখুন। ব্যবহারকারীর লেখা দেখাতে textContent ব্যবহার করুন। সেই লেখা innerHTML-এ দিলে browser তা কোড ভেবে চালাতে পারে, আর এতে cross-site scripting নামের নিরাপত্তার ফাঁক তৈরি হয়। React-এর মতো framework পরে আসে এবং এই ধারণাগুলোর ওপরই তৈরি।" }
        ],
        mistakes: ["আসল button-এর জায়গায় click দেওয়া div ব্যবহার করা।", "শুধু চওড়া পর্দার জন্য নকশা করা এবং ফোন ভুলে যাওয়া।", "ব্যবহারকারীর লেখা innerHTML-এ বসানো।"],
        takeaways: ["HTML হলো গঠন, CSS চেহারা, JavaScript আচরণ।", "ফোনের layout, প্রতিটি input-এর label ও আসল button দিয়ে শুরু করুন।"],
        questions: [
            { prompt: "\"Topic যোগ করুন\"-এর মতো কাজের জন্য কোন element সবচেয়ে ভালো?", options: ["<button>", "<div class=\"button\">", "<h2>"], explanation: "Button এমনিতেই keyboard ও screen reader দিয়ে কাজ করে। Div দিয়ে একই কাজ করাতে বাড়তি পরিশ্রম লাগে।" },
            { prompt: "ব্যবহারকারী topic হিসেবে <b>hi</b> লিখলেন। textContent কী দেখাবে?", options: ["মোটা অক্ষরে hi", "কিছুই না", "ঠিক <b>hi</b> অক্ষরগুলোই"], explanation: "textContent মানটিকে সাধারণ লেখা ধরে, তাই tag দেখা যায়, কখনো চলে না।" }
        ],
        exercise: {
            title: "পড়ার পরিকল্পনার পাতা বানান",
            detail: "plan.html নামে একটি ফাইল বানিয়ে browser-এ খুলুন।\n\nধাপ ১ — এই lesson-এর তিনটি অংশ জুড়ুন: CSS একটি style tag-এ, JavaScript একটি script tag-এ। topic যোগ করা যায় কি না দেখুন।\nধাপ ২ — প্রতিটি topic-এ একটি Remove বোতাম যোগ করুন। এটি Tab ও Enter key দিয়েও কাজ করতে হবে।\nধাপ ৩ — কয়টি topic আছে দেখান এবং প্রতি পরিবর্তনের পর সংখ্যাটি হালনাগাদ করুন। তালিকা খালি হলে একটি সহজ বার্তা দেখান।\nধাপ ৪ — Browser-এর developer tools-এ 360 pixel প্রস্থে পাতাটি দেখুন। পাশে scroll করতে হওয়া উচিত নয়।",
            proof: "আপনার কোড পেস্ট করুন এবং keyboard দিয়ে ও 360 pixel-এ কী পরীক্ষা করেছেন তা লিখুন।"
        }
    },
    web_react: {
        title: "React-এর ভিত্তি: component, state ও data",
        objectives: ["পাতাকে component-এ ভাগ করতে এবং props দিয়ে data পাঠাতে পারবেন।", "বদলায় এমন data-র জন্য state ব্যবহার করতে এবং API থেকে data আনার সময় loading ও error বার্তা দেখাতে পারবেন।"],
        blocks: [
            { title: "Component ও props", text: "React component হলো একটি JavaScript function, যা পাতায় কী দেখাবে তা ফেরত দেয়। Props হলো তার input, function-এর parameter-এর মতো, আর component এগুলো বদলাতে পারে না। HTML-এর মতো এই লেখাকে JSX বলে। তালিকা দেখানোর সময় প্রতিটি item-কে id-র মতো একটি অপরিবর্তনীয় key দিন, যাতে পরিবর্তনের পর কোনটি কোন item তা React বোঝে।" },
            { title: "State: যে data বদলায়", text: "State হলো component-এর স্মৃতি। setCount call করলে React component-টি আবার চালায় এবং পাতার যে অংশ বদলেছে তা হালনাগাদ করে। বর্তমান state-এ পাতা কেমন দেখাবে তা আপনি বলেন, হালনাগাদের কাজ React করে। State সরাসরি বদলাবেন না: তালিকার জন্য নতুন তালিকা বানান, যেমন [...items, newItem]। যে parent-এর দরকার, তার সবচেয়ে কাছেরটিতে state রাখুন।" },
            { title: "API-র data-র তিনটি অবস্থা", text: "প্রতিটি request-এর অন্তত তিনটি ফলের জন্য নকশা দরকার: এখনো আসছে, ব্যর্থ হয়েছে, এবং এসে গেছে। নতুনরা প্রায়ই শুধু শেষেরটি বানান। লক্ষ করুন, fetch 404 বা 500-কে error ধরে না, তাই কোড res.ok দেখে। useEffect-এর শেষে খালি তালিকার মানে, component প্রথম দেখা দেওয়ার পর এটি চলে। বড় app-এ প্রায়ই data library ব্যবহার হয়, কিন্তু এই তিন অবস্থা একই থাকে।" }
        ],
        mistakes: ["সরাসরি state বদলানো, যেমন items.push(x), ফলে পাতা হালনাগাদ হয় না।", "Item যোগ, বাদ বা সাজানো গেলেও তালিকার অবস্থানকে key হিসেবে ব্যবহার করা।", "Data আসার সময় বা request ব্যর্থ হলে কিছুই না দেখানো।"],
        takeaways: ["Props আসে parent থেকে। State component-এর নিজের স্মৃতি।", "প্রতিটি request-এর জন্য loading, error ও শেষ হওয়া, তিনটি রূপই নকশা করুন।"],
        questions: [
            { prompt: "items.push(newItem) call করলেন, কিন্তু পর্দা বদলাল না। কেন?", options: ["State setter-এ একটি নতুন তালিকা দিতে হয়", "push শুধু সংখ্যায় কাজ করে", "Component-এ props বেশি"], explanation: "তালিকাটি একই object, তাই React পরিবর্তনের কথা জানে না। setItems([...items, newItem]) call করুন।" },
            { prompt: "Server status 500 দিল। fetch নিজে কী করে?", options: ["তিনবার আবার চেষ্টা করে", "ok-এর মান false এমন response ফেরত দেয়", "পাতায় error দেখায়"], explanation: "Network সমস্যার মতো কারণে কোনো response না এলে তবেই fetch ব্যর্থ হয়। আপনার কোডকে res.ok দেখতে হবে।" }
        ],
        exercise: {
            title: "খোঁজা যায় এমন কোর্স তালিকা বানান",
            detail: "Node.js লাগবে। npm create vite@latest course-list -- --template react দিয়ে project বানান, তারপর যে নির্দেশনা দেখায় তা অনুসরণ করুন।\n\nধাপ ১ — CourseCard ও CourseList বানিয়ে একটি array থেকে পাঁচটি কোর্স দেখান।\nধাপ ২ — একটি search box যোগ করুন। তার লেখা state-এ রাখুন এবং শুধু মিল থাকা কোর্স দেখান। বাছাই করা তালিকা state-এ রাখবেন না, কারণ সেটি হিসাব করেই পাওয়া যায়।\nধাপ ৩ — পাঁচটি কোর্স public/courses.json-এ রেখে fetch('/courses.json') দিয়ে আনুন। loading ও error-এর রূপ যোগ করুন।\nধাপ ৪ — fetch-এর ফাইলের নাম বদলে ভুল নাম দিন। আপনার error বার্তা দেখা যায় কি না দেখুন এবং কেন তা ব্যাখ্যা করুন। মনে রাখুন: ভুল path-এ Vite-এর development server একটি HTML পাতা দিতে পারে, তাই JSON পড়া ব্যর্থ হয়।",
            proof: "আপনার component পেস্ট করুন এবং loading, error, শেষ হওয়া ও খালি search-এ কী দেখেছেন তা লিখুন।"
        }
    },
    rest_auth_testing: {
        title: "Login, অনুমতি ও API test",
        objectives: ["Password নিরাপদে রাখতে এবং login session কীভাবে কাজ করে ব্যাখ্যা করতে পারবেন।", "ব্যবহারকারী কে এবং কী করতে পারেন তা যাচাই করতে ও স্বয়ংক্রিয় test দিয়ে প্রমাণ করতে পারবেন।"],
        blocks: [
            { title: "Password নিজে কখনো জমা রাখবেন না", text: "Database ফাঁস হলে সাধারণ লেখায় রাখা password প্রতিটি ব্যবহারকারীর ক্ষতি করে। তার বদলে hash রাখুন: একমুখী ফল, যা থেকে password ফেরানো যায় না। Password-এর জন্য তৈরি ধীর function ব্যবহার করুন, যেমন scrypt, bcrypt বা Argon2; শুধু SHA-256-এর মতো দ্রুতটি নয়। Salt প্রতি ব্যবহারকারীর জন্য আলাদা ও random, তাই দুজনের একই password হলেও hash আলাদা হয়। আসল project-এ ভালোভাবে পরীক্ষিত library বা login service ব্যবহার করুন।" },
            { title: "প্রতিটি request-এ দুটি প্রশ্ন", text: "Authentication জিজ্ঞেস করে আপনি কে। Authorization জিজ্ঞেস করে আপনি কী করতে পারেন। দুটিই server-এ, প্রতিটি request-এ লাগে। HttpOnly থাকলে পাতার script cookie পড়তে পারে না, আর Secure থাকলে এটি শুধু HTTPS-এ যায়। কিছু system session id-র বদলে JWT-র মতো স্বাক্ষর করা token ব্যবহার করে; token সময়ের আগে বাতিল করা কঠিন। সবচেয়ে সাধারণ ফাঁক হলো দ্বিতীয় প্রশ্নটি ভুলে যাওয়া: login করা ব্যবহারকারী URL-এর id বদলে অন্যের order দেখে ফেলেন।" },
            { title: "নিয়মগুলো test দিয়ে যাচাই করুন", text: "Unit test একটি ছোট অংশ দেখে, যেমন এখানে। Integration test API চালু করে আসল request পাঠায় এবং status code দেখে। প্রতিটি সুরক্ষিত endpoint-এ অন্তত চারটি অবস্থা পরীক্ষা করুন: login নেই (401), অন্যের data (403 বা 404), ভুল input (400), এবং স্বাভাবিক অবস্থা। নিরাপত্তার নিয়ম পরে ভুল করে সহজেই ভেঙে যায়, তাই সেগুলো স্বয়ংক্রিয় test-এ রাখাই সবচেয়ে ভালো।" }
        ],
        mistakes: ["সাধারণ লেখায়, অথবা salt ছাড়া দ্রুত hash দিয়ে password রাখা।", "ব্যবহারকারী login করেছেন কি না দেখা, কিন্তু data তাঁর কি না তা না দেখা।", "পাতায় বোতাম লুকিয়ে ভাবা যে API সুরক্ষিত হয়েছে।"],
        takeaways: ["Salt-সহ ধীর hash রাখুন, password কখনো নয়।", "Server-এ প্রতিবার দুটি প্রশ্ন করুন: আপনি কে, আর আপনার কি এই কাজের অনুমতি আছে?"],
        questions: [
            { prompt: "Karim login করে /orders/91 খুললেন, যা Nila-র। Server-এর কী করা উচিত?", options: ["দেখানো, কারণ Karim login করেছেন", "403 বা 404 দিয়ে ফিরিয়ে দেওয়া", "Karim-কে আবার login করতে বলা"], explanation: "Karim কে তা জানা আছে, কিন্তু এই order দেখার অনুমতি তাঁর নেই। Order-টি কার, server-কে তা দেখতে হবে।" },
            { prompt: "প্রতি ব্যবহারকারীর জন্য আলাদা salt কেন?", options: ["Login পাতা দ্রুত খোলে", "Server পরে password পড়তে পারে", "একই password-এ আলাদা hash হয়, তাই আগে বানানো hash-এর তালিকা আক্রমণকারীর কাজে আসে না"], explanation: "আক্রমণকারীকে প্রতিটি ব্যবহারকারীর জন্য আলাদা করে চেষ্টা করতে হয়। Salt নিজে গোপন রাখা জরুরি নয়।" }
        ],
        exercise: {
            title: "Password-এর কোড পরীক্ষা করুন",
            detail: "Node.js লাগবে।\n\nধাপ ১ — এই lesson-এর দুটি ফাইল রেখে node --test চালান। দুটি test-ই pass করতে হবে।\nধাপ ২ — খালি password-এর জন্য test যোগ করুন এবং কী হওয়া উচিত ঠিক করুন। 8 অক্ষরের ছোট password না নেওয়ার জন্য hashPassword বদলান, তারপর যে test-এ ছোট password আছে তা ঠিক করুন।\nধাপ ৩ — ইচ্ছা করে checkPassword ভেঙে সবসময় true ফেরত দিন। কোনো test ব্যর্থ হয় কি না দেখুন, তারপর ঠিক করুন।\nধাপ ৪ — GET /orders/{id}-এর জন্য চারটি অবস্থার ছক লিখুন: login নেই, অন্যের order, অচেনা id ও নিজের order। প্রতিটির প্রত্যাশিত status code দিন।",
            proof: "আপনার কোড, node --test-এর output ও ছকটি পেস্ট করুন।"
        }
    },
    security_basics: {
        title: "প্রতিটি developer-এর জন্য web security-র ভিত্তি",
        objectives: ["তিনটি সাধারণ ফাঁক চিনতে পারবেন: injection, cross-site scripting ও broken access control।", "Web app প্রকাশের আগে একটি ছোট checklist ব্যবহার করতে পারবেন।"],
        blocks: [
            { title: "Data যেন কখনো কোড না হয়", text: "অনেক আক্রমণের কৌশল একটিই: ব্যবহারকারীর লেখা command-এর সঙ্গে মিশে যায়, আর কম্পিউটার তা চালায়। কেউ email-এর ঘরে ' OR '1'='1 লিখলে খারাপ query সব ব্যবহারকারীকে ফেরত দেয়। Parameter দিলে একই লেখা শুধু একটি অদ্ভুত email। Web page-এ অনিরাপদ লেখা অন্যের browser-এ script চালাতে পারে। Data ও কোড আলাদা রাখুন, আর নিজের পাতা থেকে এলেও প্রতিটি input-কে অবিশ্বস্ত ধরুন।" },
            { title: "Broken access control", text: "Web application-এর সবচেয়ে গুরুত্বপূর্ণ ঝুঁকির প্রকাশিত তালিকা OWASP Top 10-এর ২০২৫ সংস্করণে broken access control এক নম্বরে। এর মানে ব্যবহারকারী এমন কিছু দেখতে বা বদলাতে পারেন যা তাঁর নয়, প্রায়ই শুধু address-এর একটি সংখ্যা বদলে। Link লুকিয়ে লাভ নেই। Server-কে প্রতিবার মালিকানা বা role দেখতে হবে, আর নিরাপদ নিয়ম হলো সন্দেহ থাকলে ফিরিয়ে দেওয়া।" },
            { title: "Secret, হালনাগাদ ও ছোট checklist", text: "Public repository-তে key দিলে স্বয়ংক্রিয় scanner তা দ্রুত খুঁজে পেতে পারে। এমন হলে আগে key-টি বাতিল করে নতুন বানান, কারণ ফাইল মুছলেও Git history থেকে তা যায় না। Secret রাখুন environment variable বা secret manager-এ। আপনার app-এ অন্যদের কোডও আছে, তাই library নিয়মিত হালনাগাদ করুন। আক্রমণের অনুশীলন শুধু প্রশিক্ষণের site-এ, বা যেখানে স্পষ্ট অনুমতি আছে সেখানে করুন।" }
        ],
        mistakes: ["শুধু browser-এ input যাচাই করা, অথচ যে কেউ সরাসরি API call করতে পারেন।", "ফাঁস হওয়া key বাতিল না করে শুধু কোড থেকে মুছে ফেলা।", "অনুমতি ছাড়া আসল website-এ আক্রমণ পরীক্ষা করা, যা বেআইনি হতে পারে।"],
        takeaways: ["Data-কে কোড থেকে আলাদা রাখুন: query parameter ও textContent ব্যবহার করুন।", "প্রতিটি record-এর অনুমতি server-এ দেখুন, আর সন্দেহ হলে ফিরিয়ে দিন।"],
        questions: [
            { prompt: "দুই মিনিট আগে আপনি একটি API key public repository-তে push করেছেন। আগে কী করবেন?", options: ["Key বাতিল করে নতুন বানাবেন", "ফাইল মুছে আবার commit করবেন", "Repository private করে একই key রাখবেন"], explanation: "Key-টি হয়তো ইতিমধ্যে কপি হয়ে গেছে, আর Git history-তেও থাকে। শুধু বাতিল করলেই এটি অকেজো হয়।" },
            { prompt: "SQL injection ঠেকানোর সবচেয়ে ভালো উপায় কী?", options: ["Input থেকে SELECT শব্দটি মুছে ফেলা", "Search box লুকানো", "Query parameter, যাতে input সবসময় data হিসেবে ধরা হয়"], explanation: "নিষিদ্ধ শব্দের তালিকা ফাঁকি দেওয়া যায়, আর তা স্বাভাবিক লেখাও আটকায়। Parameter input-কে command থেকে আলাদা রাখে।" }
        ],
        exercise: {
            title: "ছোট একটি app-এর ফাঁক খুঁজুন",
            detail: "এই server-এর কোড পড়ুন। এতে অন্তত চারটি সমস্যা আছে।\n\nconst API_KEY = 'sk-live-12345';\napp.get('/invoice', async (req, res) => {\n  try {\n    const row = await db.query(\"SELECT * FROM invoices WHERE id = \" + req.query.id);\n    res.send('<h1>Invoice for ' + row.customerName + '</h1>');\n  } catch (e) { res.status(500).send(e.stack); }\n});\n\nধাপ ১ — অন্তত চারটি সমস্যা লিখুন এবং প্রতিটির নাম দিন: injection, cross-site scripting, broken access control, ফাঁস হওয়া secret, অথবা বেশি তথ্য দেখানো error।\nধাপ ২ — প্রতিটি সমস্যায় আক্রমণকারী কী করতে পারে তা এক বাক্যে লিখুন।\nধাপ ৩ — query parameter, মালিকানা যাচাই, নিরাপদ output ও সহজ error বার্তা দিয়ে কোডটি আবার লিখুন।\nধাপ ৪ — এই সমস্যাগুলো ধরতে পারত এমন তিনটি test লিখুন।",
            proof: "আপনার তালিকা, নিরাপদ কোড ও তিনটি test পেস্ট করুন।"
        }
    },
    os_scheduling: {
        title: "Scheduling, paging ও ফাইল",
        objectives: ["Operating system কীভাবে processor ভাগ করে তার তিনটি উপায় তুলনা করতে পারবেন।", "Paging, page fault এবং disk-এ ফাইল কীভাবে খুঁজে পাওয়া যায় ব্যাখ্যা করতে পারবেন।"],
        blocks: [
            { title: "এরপর কে চলবে?", text: "Scheduler ঠিক করে কোন কাজ processor পাবে। আগে এলে আগে পাবে নিয়মটি সহজ, কিন্তু একটি লম্বা কাজ সবাইকে অপেক্ষা করায়। সব কাজ একসঙ্গে এলে সবচেয়ে ছোট কাজ আগে করলে গড় সময় সবচেয়ে কম হয়, তবে কাজ কত লম্বা তা সাধারণত জানা থাকে না, আর লম্বা কাজ চিরকাল অপেক্ষায় থাকতে পারে। Round robin প্রতিটি কাজকে পালা করে অল্প সময় দেয়। এর গড় খারাপ হতে পারে, কিন্তু প্রতিটি প্রোগ্রাম দ্রুত সাড়া দেয়, যা মানুষ অপেক্ষা করলে গুরুত্বপূর্ণ।" },
            { title: "Paging: ছোট খণ্ডে memory", text: "System প্রোগ্রামের memory-কে নির্দিষ্ট আকারের page-এ ভাগ করে, প্রায়ই 4096 byte, আর আসল memory-কে একই আকারের frame-এ। কোন page কোন frame-এ আছে তা page table বলে। Page memory-তে না থাকলে processor page fault জানায়, আর system সেটি disk থেকে আনে, যা memory-র চেয়ে অনেক ধীর। কম্পিউটারের বেশিরভাগ সময় page আনা-নেওয়ায় গেলে মনে হয় সেটি আটকে গেছে। একে thrashing বলে।" },
            { title: "ফাইল: নাম, inode ও block", text: "Linux ও macOS-এ folder হলো নাম ও inode নম্বরের তালিকা। Inode-এ ফাইলের তথ্য ও তার block কোথায় আছে তা থাকে, কিন্তু নাম থাকে না। তাই একই disk-এর ভেতরে বিশাল ফাইলের নামও মুহূর্তে বদলানো যায়। System নতুন লেখা কিছুক্ষণ memory-তেও রাখে, তাই বিদ্যুৎ গেলে data হারাতে পারে। Journaling file system ছোট একটি log রাখে, যাতে crash-এর পর file system ঠিক থাকে।" }
        ],
        mistakes: ["Round robin সবসময় সেরা গড় সময় দেয় বলা। এর শক্তি হলো দ্রুত সাড়া।", "Page fault মানেই ভুল ভাবা। বেশিরভাগই প্রোগ্রাম চালু হওয়ার স্বাভাবিক অংশ।", "write call শেষ হলেই ফাইল নিরাপদে disk-এ চলে গেছে ভাবা।"],
        takeaways: ["Scheduling হলো গড় সময়, সমতা ও দ্রুত সাড়ার মধ্যে সমঝোতা।", "Address = page নম্বর ও offset। Page table page-কে frame-এ বদলায়।"],
        questions: [
            { prompt: "Page-এর আকার 4096 byte হলে address 5000-এর page ও offset কত?", options: ["Page 5, offset 0", "Page 1, offset 904", "Page 0, offset 5000"], explanation: "5000 / 4096 = 1, আর ভাগশেষ 5000 - 4096 = 904।" },
            { prompt: "মানুষ সরাসরি ব্যবহার করে এমন প্রোগ্রামে round robin প্রচলিত কেন?", options: ["প্রতিটি প্রোগ্রাম শিগগির ছোট পালা পায়, তাই দ্রুত সাড়া দেয়", "এটি কখনো প্রোগ্রাম বদলায় না", "প্রতিটি কাজ কত লম্বা তা এর জানতে হয়"], explanation: "একটি প্রোগ্রামের অনেক কাজ থাকলেও ছোট পালা সব প্রোগ্রামকে সচল রাখে।" }
        ],
        exercise: {
            title: "Round robin simulator লিখুন",
            detail: "C++-এ লিখুন। সব কাজ 0 সময়ে আসে।\n\nধাপ ১ — নাম ও বাকি সময়সহ একটি struct Job বানান। A 5, B 2 ও C 3 একটি std::queue-তে রাখুন।\nধাপ ২ — loop-এ প্রথম কাজটি নিন, slice ও বাকি সময়ের মধ্যে যেটি ছোট তত সময় চালান, আর শেষ না হলে আবার queue-তে রাখুন।\nধাপ ৩ — slice 2 দিয়ে প্রতিটি কাজ শেষের সময় print করুন। B 4, C 9 ও A 10 পেতে হবে।\nধাপ ৪ — slice 1 ও slice 100 দিয়ে দেখুন। slice 100 কিসে পরিণত হয় এবং আসল কম্পিউটারে খুব ছোট slice-ও কেন খারাপ তা comment-এ লিখুন।",
            proof: "আপনার C++ কোড, তিনটি slice-এর output ও comment পেস্ট করুন।"
        }
    },
    design_solid: {
        title: "SOLID নীতি ও দরকারি design pattern",
        objectives: ["প্রতিটি SOLID নীতি এক বাক্যে সহজ করে বলতে পারবেন।", "পুরোনো কোড না বদলে নতুন আচরণ যোগ করতে strategy pattern ব্যবহার করতে পারবেন।"],
        blocks: [
            { title: "সহজ কথায় SOLID", text: "SOLID হলো পাঁচটি ধারণা, যা প্রোগ্রাম বদলানো সহজ রাখে। S: একটি class বদলানোর কারণ একটিই হবে। O: চালু কোড না বদলে নতুন আচরণ যোগ করা যাবে। L: parent যেখানে চলে, child-ও সেখানে চলবে। I: একটি বিশাল interface-এর বদলে কয়েকটি ছোট interface। D: নির্দিষ্ট class নয়, interface-এর ওপর নির্ভর করা। এগুলো পরামর্শ, আইন নয়। ছোট script-এ পাঁচটি interface লাগে না। যে সমস্যা একটি নীতি সমাধান করে, সেটি টের পেলেই তা ব্যবহার করুন।" },
            { title: "Strategy: আচরণ বাইরে থেকে বাছুন", text: "Checkout জানে না তার কাছে কোন নিয়ম আছে। সে শুধু জানে নিয়মটি fee হিসাব করতে পারে। নতুন নিয়ম মানে নতুন class, Checkout বদলায় না: এখানে open/closed ও dependency inversion একসঙ্গে কাজ করছে। Test-ও সহজ হয়, কারণ একটি সহজ নকল নিয়ম দেওয়া যায়। কয়েক রকম আচরণের মধ্যে বাছতে লম্বা if-এর সারি দেখলে strategy pattern কাজে লাগতে পারে।" },
            { title: "Pattern হলো পরিচিত সমাধানের নাম", text: "Design pattern হলো নামসহ একটি পরিচিত সমাধান, তাই টিমে কেউ \"এখানে observer দিন\" বললে সবাই বোঝে। Strategy একটি নিয়মের বদলে আরেকটি বসায়, factory ঠিক করে কোন object বানানো হবে, observer পরিবর্তনের খবর অনেককে জানায়, adapter পুরোনো interface-কে নতুনটির সঙ্গে মেলায়, আর decorator কোনো object-এর চারপাশে আচরণ যোগ করে। Interview-তে সংজ্ঞার চেয়ে নিজের project-এর ছোট উদাহরণের দাম বেশি। আগে সমস্যা দেখুন, সহজ রূপটি লিখুন, সত্যিকারের দরকার হলে বদলান।" }
        ],
        mistakes: ["একটিও উদাহরণ ছাড়া শুধু পাঁচটি নাম মুখস্থ বলা।", "একটিই রূপ থাকবে জেনেও প্রতিটি class-এর জন্য interface বানানো।", "Parent যে function-এর প্রতিশ্রুতি দেয়, child class-এ সেটি \"not supported\" error দেওয়া।"],
        takeaways: ["প্রতিটি SOLID নীতি একটি প্রশ্নের উত্তর দেয়: পরের পরিবর্তনটি কত কঠিন হবে?", "সহজভাবে শুরু করুন, আর সত্যিকারের সমস্যা এলে pattern ব্যবহার করুন।"],
        questions: [
            { prompt: "প্রতিটি নতুন payment type যোগ করতে Checkout-এর লম্বা if-এর সারি বদলাতে হয়। কোন নীতিটি সবচেয়ে স্পষ্টভাবে ভাঙছে?", options: ["Open/closed", "Liskov substitution", "কোনোটিই নয়, লম্বা if-এর সারি সবসময় ঠিক"], explanation: "Checkout না বদলেই নতুন payment type নেওয়া যাওয়া উচিত। Strategy বা factory সাহায্য করতে পারে।" },
            { prompt: "Bird-এ fly() আছে, আর Penguin, Bird থেকে inherit করে fly()-এ error দেয়। সমস্যা কী?", options: ["Penguin-এর interface বেশি", "যেখানে Bird দরকার তার সব জায়গায় Penguin ব্যবহার করা যায় না", "fly() private হওয়া উচিত"], explanation: "এটি Liskov substitution ভাঙে। সব পাখি ওড়ে না, তাই ওড়া Bird-এর প্রতিশ্রুতি হওয়া উচিত নয়।" }
        ],
        exercise: {
            title: "Checkout না বদলে discount যোগ করুন",
            detail: "এই lesson-এর কোড দিয়ে শুরু করুন এবং g++ -std=c++17 দিয়ে compile করুন।\n\nধাপ ১ — int apply(int taka) const সহ একটি Discount interface যোগ করুন। NoDiscount ও StudentDiscount (১০ শতাংশ ছাড়) বানান।\nধাপ ২ — Checkout-কে একটি delivery নিয়ম ও একটি discount নিতে দিন। আগে discount দিন, তারপর কমানো দাম দিয়ে delivery fee হিসাব করুন।\nধাপ ৩ — পরীক্ষা: student discount ও FreeOverLimit-সহ 1000 টাকা হবে 900 + 80 = 980। discount ছাড়া হবে 1000।\nধাপ ৪ — Checkout না বদলে FestivalDiscount (200 টাকা ছাড়, কখনো 0-এর নিচে নয়) যোগ করুন। কোন দুটি SOLID নীতি কাজটি সহজ করল তা comment-এ লিখুন।",
            proof: "আপনার C++ কোড, পরীক্ষার output ও comment পেস্ট করুন।"
        }
    },
    design_system: {
        title: "System design-এর ভিত্তি: একটি URL shortener",
        objectives: ["System design প্রশ্নে স্পষ্ট একটি ক্রম মানতে পারবেন: প্রয়োজন, সংখ্যা, data, নকশা, দুর্বল জায়গা।", "Cache, load balancer, replica বা queue কখন সাহায্য করে ব্যাখ্যা করতে পারবেন।"],
        blocks: [
            { title: "প্রয়োজন ও মোটামুটি সংখ্যা দিয়ে শুরু করুন", text: "আগেই বাক্স আঁকবেন না। System-কে কী করতে হবে ও তা কত বড় হবে জিজ্ঞেস করুন, তারপর মোটামুটি হিসাব করুন। এই সংখ্যাগুলো আমাদের নিজের উদাহরণ; interview-তে আপনার অনুমান বলে interviewer-এর সঙ্গে মিলিয়ে নিন। এগুলো একটি জরুরি কথা বলে: মানুষ link তৈরির চেয়ে প্রায় ১০০ গুণ বেশি খোলে, আর data সাধারণ একটি database-এই ধরে। তাই নকশায় পড়া দ্রুত হওয়া দরকার।" },
            { title: "Data, API ও সহজ নকশা", text: "একটি random code বানিয়ে unique key-সহ রাখুন। Code আগে থেকে থাকলে আরেকটি চেষ্টা করুন। 302 redirect দিলে প্রতিটি visit গোনা যায়, কিন্তু 301 browser মনে রেখে পরের বার আপনার server এড়িয়ে যেতে পারে। App server নিজের memory-তে জরুরি কিছু রাখে না, তাই load balancer-এর পেছনে আরও server যোগ করা যায়। Cache জনপ্রিয় link তৈরি রাখে, তাই বেশিরভাগ খোলা database পর্যন্ত যায় না।" },
            { title: "দুর্বল জায়গা খুঁজুন", text: "প্রতিটি উন্নতির একটি দাম আছে, আর interviewer সেটি শুনতে চান। Cache পুরোনো data দেখাতে পারে, তাই একটি তথ্য কতক্ষণ থাকবে ঠিক করুন। Replica মূল database-এর একটু পেছনে থাকতে পারে। Queue ব্যবহারকারীর request দ্রুত শেষ করে, কিন্তু কাজটি পরে শেষ হয়। সংখ্যা দরকার দেখালে তবেই নতুন অংশ যোগ করুন। এই উদাহরণে backup-সহ একটি database ও ছোট একটি cache ভালো শুরু।" }
        ],
        mistakes: ["কতজন ব্যবহার করবেন তা জিজ্ঞেস না করেই দশটি বাক্স আঁকা।", "সেকেন্ডে একটি request আসে এমন system-এ microservice, queue ও ভাগ করা database যোগ করা।", "একটি টুলের নাম বলা, কিন্তু তা কোন সমস্যা সমাধান করে ও দাম কী তা না বলা।"],
        takeaways: ["ক্রম: প্রয়োজন, সংখ্যা, data ও API, সহজ নকশা, দুর্বল জায়গা।", "প্রতিটি নতুন অংশ একটি সমস্যা মেটায় এবং একটি নতুন দাম আনে।"],
        questions: [
            { prompt: "মানুষ link তৈরির চেয়ে ১০০ গুণ বেশি খোলে। আগে কোনটি সাহায্য করবে?", options: ["জনপ্রিয় link-এর জন্য cache", "Application-কে ১২টি service-এ ভাগ করা", "আরও লম্বা short code"], explanation: "পড়ার কাজটিই ভারী, আর একই জনপ্রিয় link বারবার পড়া হয়। Cache database ছাড়াই উত্তর দেয়।" },
            { prompt: "Welcome email পাঠাতে ৪ সেকেন্ড লাগে, আর sign-up-এর সময় ব্যবহারকারী অপেক্ষা করেন। ভালো পরিবর্তন কোনটি?", options: ["ব্যবহারকারীকে ধৈর্য ধরতে বলা", "বড় database ব্যবহার করা", "Email-টি queue-তে রেখে worker দিয়ে পাঠানো"], explanation: "পাতার উত্তর পেতে email পাঠানো শেষ হওয়ার দরকার নেই। ব্যর্থ হলে worker আবার চেষ্টাও করতে পারে।" }
        ],
        exercise: {
            title: "ডাক্তারের appointment system নকশা করুন",
            detail: "রোগী খালি সময় দেখেন এবং একটি নেন। দুজন কখনো একই সময় পাবেন না।\n\nধাপ ১ — System-কে করতেই হবে এমন তিনটি কাজ এবং মালিককে করার মতো দুটি প্রশ্ন লিখুন।\nধাপ ২ — সংখ্যা ধরুন: 200 জন ডাক্তার, প্রত্যেকের দিনে 20টি appointment, আর প্রতিটি booking-এর জন্য 50 বার পাতা দেখা। দিনে কত booking ও কত বার পাতা দেখা, এবং সেকেন্ডে কত বার পাতা দেখা হয় হিসাব করুন।\nধাপ ৩ — মূল table ও চারটি API endpoint লিখুন। একই সময় দুবার booking ঠেকায় database-এর এমন নিয়মটি দেখান।\nধাপ ৪ — লেখার তীর দিয়ে সহজ নকশা আঁকুন। দুটি দুর্বল জায়গা, প্রতিটির একটি সমাধান ও তার দাম লিখুন।",
            proof: "আপনার প্রয়োজন, সংখ্যা, table, endpoint, নকশা ও দুর্বল জায়গাগুলো পেস্ট করুন।"
        }
    },
    delivery_docker_ci: {
        title: "Docker ও continuous integration",
        objectives: ["ছোট app-কে Docker image-এ ভরে container হিসেবে চালাতে পারবেন।", "প্রতিটি push ও pull request-এ GitHub দিয়ে test চালাতে পারবেন।"],
        blocks: [
            { title: "Image, container, Dockerfile", text: "Image হলো সংরক্ষিত package: আপনার app, তার library ও দরকারি ফাইল। Container হলো image-এর চলমান কপি, যা অন্য প্রোগ্রাম থেকে আলাদা থাকে। এটি host-এর kernel ভাগ করে, তাই পুরো virtual machine-এর চেয়ে অনেক দ্রুত চালু হয়। বাকি ফাইলের আগে package ফাইল কপি করুন: Docker শেষ হওয়া ধাপ আবার ব্যবহার করে, তাই library বদলালেই কেবল npm ci আবার চলে। USER node দিলে app administrator হিসেবে চলে না।" },
            { title: "Container-এর পরিচিত চমক", text: "Container-এর ভেতরে 127.0.0.1 মানে container নিজে, আপনার কম্পিউটার নয়। পাতা না খোলার সবচেয়ে সাধারণ কারণ এটিই; app-কে 0.0.0.0-তে listen করান এবং -p দিন। Container ফেলে দিয়ে আবার চালু করার জন্যই তৈরি, তাই জরুরি data ভেতরে রাখবেন না; volume বা বাইরের database ব্যবহার করুন। .env ফাইল image-এ কপি করবেন না, কারণ image যার কাছে আছে সে তা পড়তে পারে। Container চালুর সময় secret দিন।" },
            { title: "GitHub Actions দিয়ে continuous integration", text: "Continuous integration (CI) মানে প্রতিটি পরিবর্তন পরিষ্কার একটি কম্পিউটারে নিজে থেকেই build ও test হয়। Test ব্যর্থ হলে কেউ merge করার আগেই pull request-এ লাল চিহ্ন দেখা যায়। Continuous delivery পরের ধাপ যোগ করে: pass করা প্রতিটি version প্রকাশের জন্য তৈরি থাকে। এই ছোট ফাইলটি দিয়ে শুরু করুন। পরে Docker image build-এর ধাপ যোগ করতে পারেন, আর protected branch দিলে ব্যর্থ কাজ কেউ merge করতে পারবেন না।" }
        ],
        mistakes: ["Container-এর ভেতরে শুধু 127.0.0.1-এ listen করা।", ".env, node_modules বা .git image-এ কপি করা।", "কারণ ঠিক না করে CI-তে ব্যর্থ test-কে ঐচ্ছিক বানানো।"],
        takeaways: ["Image হলো package, আর container তার চলমান কপি।", "CI সবার জন্য, প্রতিটি পরিবর্তনে, একই যাচাই চালায়।"],
        questions: [
            { prompt: "একটি container মুছে একই image থেকে নতুন একটি চালু করলেন। শুধু পুরোনো container-এর ভেতরে রাখা ফাইলের কী হবে?", options: ["নতুন container-এ চলে যাবে", "হারিয়ে যাবে", "Image-এর অংশ হয়ে যাবে"], explanation: "নতুন container আবার image থেকে শুরু হয়। স্থায়ী data volume বা database-এ রাখুন।" },
            { prompt: "Dockerfile অন্য ফাইলের আগে package*.json কপি করে কেন?", options: ["Node.js বর্ণানুক্রমে ফাইল পড়ে", "এতে source code লুকানো থাকে", "শুধু আপনার কোড বদলালে Docker আগে install করা library আবার ব্যবহার করতে পারে"], explanation: "কোনো ধাপ যার ওপর নির্ভর করে তা না বদলানো পর্যন্ত Docker সেটি আবার ব্যবহার করে। এতে পরের build অনেক দ্রুত হয়।" }
        ],
        exercise: {
            title: "আপনার API-কে package ও test করুন",
            detail: "REST lesson-এর API বা যেকোনো ছোট app ব্যবহার করুন। GitHub account লাগবে। প্রথম দুটি ধাপে Docker লাগবে।\n\nধাপ ১ — npm init -y ও npm install চালান, যাতে package.json ও package-lock.json তৈরি হয়। Server-কে 0.0.0.0-তে listen করান। Dockerfile ও .dockerignore ফাইল যোগ করুন।\nধাপ ২ — Image build করে container চালান। নিজের কম্পিউটার থেকে curl দিয়ে দেখুন।\nধাপ ৩ — package.json-এ test script হিসেবে node --test দিন, একটি ছোট test লিখুন এবং workflow ফাইলটি যোগ করুন। Push করে Actions tab খুলুন।\nধাপ ৪ — নতুন branch-এ test ভেঙে একটি pull request খুলুন। লাল চিহ্ন দেখুন, test ঠিক করুন এবং সবুজ হতে দেখুন।",
            proof: "আপনার Dockerfile, workflow ফাইল এবং একটি ব্যর্থ ও একটি সফল run-এর link বা output পেস্ট করুন।"
        }
    },
    delivery_cloud: {
        title: "Cloud-এর ভিত্তি: আপনার app কোথায় চলে",
        objectives: ["Virtual machine, app platform ও function তুলনা করতে এবং cloud-এর মূল অংশগুলোর নাম বলতে পারবেন।", "খরচের সীমা, backup ও সহজ monitoring-সহ ছোট app প্রকাশ করতে পারবেন।"],
        blocks: [
            { title: "App চালানোর তিনটি সাধারণ উপায়", text: "Cloud মানে internet দিয়ে কম্পিউটার ও সেবা ভাড়া নেওয়া এবং যতটুকু ব্যবহার ততটুকুর দাম দেওয়া। Provider-ভেদে নাম আলাদা, কিন্তু মূল অংশ একই: compute কোড চালায়, storage ফাইল রাখে, database তথ্য রাখে, network এগুলোকে যুক্ত ও সুরক্ষিত করে। আপনার সামলানোর কাজ যত কম, শুরু তত দ্রুত, তবে নিয়ন্ত্রণও কম। App platform ভালো প্রথম পছন্দ, কারণ এটি Git repository বা container থেকে app চালায় এবং HTTPS দেয়।" },
            { title: "Region, setting ও secret", text: "ব্যবহারকারীর কাছের region বাছুন, আর data কোথায় রাখতে হবে তা নিয়ে আইন বা গ্রাহকের কোনো শর্ত আছে কি না দেখুন। Zone হলো region-এর ভেতরে আলাদা জায়গা; দুটি zone থাকলে একটি বন্ধ হলেও app চলে। নিজের কম্পিউটার, পরীক্ষার site ও live site-এ একই কোড রাখুন, শুধু setting বদলান। জরুরি setting না থাকলে শুরুতেই app থামান, কারণ পরে অদ্ভুত error-এর চেয়ে শুরুতে স্পষ্ট error ভালো। প্রত্যেককে শুধু প্রয়োজনীয় অনুমতি দিন।" },
            { title: "প্রকাশের পরে", text: "Site খুললেই কাজ শেষ নয়। তিনটি জিনিস দেখুন: কত request ব্যর্থ হয়, কত সময় লাগে, আর server কত ব্যস্ত। যে backup কখনো ফিরিয়ে এনে দেখেননি তা কেবল একটি আশা। খরচ চমকে দিতে পারে: ভুলে যাওয়া server প্রতি ঘণ্টায় টাকা কাটে, তাই প্রথম দিনেই budget alert দিন। অনেক provider-এর free plan আছে, কিন্তু সীমা বদলায়, তাই শুরুর আগে বর্তমান পাতাটি পড়ুন।" }
        ],
        mistakes: ["Budget alert ছাড়া পরীক্ষার server সপ্তাহের পর সপ্তাহ চালু রাখা।", "প্রতিদিনের কাজে মূল administrator account ব্যবহার করা।", "এমন backup রাখা যা কেউ কখনো ফিরিয়ে এনে দেখেননি।"],
        takeaways: ["যেটিতে আপনার সামলানোর কাজ সবচেয়ে কম সেটি দিয়ে শুরু করুন।", "প্রকাশের জন্য লাগে খরচের সীমা, health check, log, backup ও ফেরার পথ।"],
        questions: [
            { prompt: "দুজন শিক্ষার্থী এই সপ্তাহে ছোট একটি web app online-এ দিতে চান। যুক্তিসঙ্গত প্রথম পছন্দ কোনটি?", options: ["Server কিনে data centre বানানো", "Git repository থেকে চালায় এমন app platform", "Private network-সহ পাঁচটি virtual machine"], explanation: "এতে সামলানোর কাজ সবচেয়ে কম। বেশি নিয়ন্ত্রণ লাগলে পরে বদলানো যায়।" },
            { prompt: "Live site-এর database password কোথায় রাখা উচিত?", options: ["Hosting service-এর secret setting-এ", "কোডের একটি comment-এ", "README-তে, যাতে টিম খুঁজে পায়"], explanation: "তখন কোড নিরাপদে ভাগ করা যায়, আর নতুন version ছাড়াই password বদলানো যায়।" }
        ],
        exercise: {
            title: "আপনার app-এর প্রকাশের পরিকল্পনা লিখুন",
            detail: "Cloud account বা payment card ছাড়াই এটি করা যায়।\n\nধাপ ১ — নিজের project-এর জন্য virtual machine, app platform বা function বাছুন। দুটি কারণ ও একটি অসুবিধা লিখুন।\nধাপ ২ — একটি provider-এর বর্তমান দামের পাতা পড়ুন। Free plan-এ কী আছে, তার সীমা এবং কোন তারিখে পড়েছেন তা লিখুন।\nধাপ ৩ — আপনার app-এর কোন setting ও secret লাগে তার তালিকা করুন। প্রতিটির জন্য এই lesson-এর শুরুর যাচাইটি এবং একটি /health পাতা যোগ করুন।\nধাপ ৪ — খারাপ একটি release-এর পরিকল্পনা লিখুন: কীভাবে টের পাবেন, কে সিদ্ধান্ত নেবেন, আর আগের কাজ করা version-এ ফেরার সঠিক ধাপ।",
            proof: "আপনার পছন্দ, তারিখ ও link-সহ দামের নোট, setting ও /health-এর কোড এবং পরিকল্পনা পেস্ট করুন।"
        }
    },
    team_agile: {
        title: "Requirement, Agile ও টিমে কাজ করা",
        objectives: ["অস্পষ্ট একটি চাওয়াকে স্পষ্ট যাচাইসহ ছোট user story-তে বদলাতে পারবেন।", "সহজ ভাষায় Agile ও Scrum ব্যাখ্যা করতে এবং ছোট একটি sprint পরিকল্পনা করতে পারবেন।"],
        blocks: [
            { title: "ইচ্ছা থেকে স্পষ্ট কাজ", text: "উদাহরণ: \"Booking সহজ করুন\" একটি ইচ্ছা। গল্পটি হলো: রোগী হিসেবে আমি শুধু খালি সময় দেখতে চাই, যাতে নেওয়া হয়ে গেছে এমন সময় না বাছি। Project-এর বেশিরভাগ সমস্যা শুরু হয় এমন চাওয়া থেকে, যা দুজন দুভাবে বোঝেন। কার দরকার, কেন দরকার, আর কীভাবে দুজনেই বুঝবেন যে কাজ শেষ, তা জিজ্ঞেস করুন। \"শেষ হবে যখন\" তালিকাটিই আপনার test হয়। এখন কী বানাবেন না তা-ও লিখে রাখুন।" },
            { title: "Agile ও Scrum", text: "Waterfall পদ্ধতিতে টিম আগে সব পরিকল্পনা, তারপর সব তৈরি, তারপর সব পরীক্ষা শেষ করে। প্রয়োজন প্রায় না বদলালে এটি মানায়। Agile টিম ছোট একটি দরকারি অংশ বানায়, দেখায়, শেখে এবং ঠিক করে নেয়। Scrum একটি জনপ্রিয় Agile কাঠামো, যেখানে ১ থেকে ৪ সপ্তাহের ছোট সময়কে sprint বলে। শুরুতে পরিকল্পনা, প্রতিদিন ১৫ মিনিটের আলোচনা, শেষে কাজ দেখানো ও কাজের ধরন উন্নত করার আলোচনা হয়। Kanban আরেকটি পদ্ধতি: board-এ card এগোয়, আর একসঙ্গে কয়টি কাজ চলবে তার সীমা থাকে।" },
            { title: "ভালো সহকর্মী হওয়া", text: "যাঁরা নিজের কাজ সবার কাছে পরিষ্কার রাখেন, টিম তাঁদের ওপর ভরসা করে। কী শেষ, এরপর কী, আর কী আপনাকে আটকে রেখেছে তা বলুন, এবং আগে আগে বলুন। প্রায় এক ঘণ্টা আটকে থাকলে সাহায্য চান, আর কী কী চেষ্টা করেছেন দেখান। সময়ের হিসাব একটি অনুমান, তাই বড় কাজকে এক দিন বা তার কম সময়ের অংশে ভাগ করুন, আর অনুমান ভুল হলে টিমকে জানান। Review-তে কোড নিয়ে কথা বলুন, মানুষকে নিয়ে নয়।" }
        ],
        mistakes: ["কাজ শেষ হয়েছে কীভাবে বুঝবেন তা কেউ বলতে পারার আগেই কোড শুরু করা।", "প্রতিদিনের ছোট আলোচনাকে manager-এর কাছে লম্বা report বানানো।", "শেষ দিন পর্যন্ত দেরির কথা লুকিয়ে রাখা।"],
        takeaways: ["ভালো story বলে কে, কী ও কেন, আর তাতে পরীক্ষা করা যায় এমন যাচাই থাকে।", "ছোট অংশে কাজ করুন, আগে দেখান, আর আটকে গেলে দ্রুত বলুন।"],
        questions: [
            { prompt: "কোন \"শেষ হবে যখন\" লাইনটি পরীক্ষা করা সবচেয়ে সহজ?", options: ["পাতাটি ব্যবহারকারীবান্ধব", "Search দ্রুত ও আধুনিক", "নেই এমন নাম খুঁজলে \"কিছু পাওয়া যায়নি\" দেখায়"], explanation: "কাজটি করে সত্য কি না দেখা যায়। \"ব্যবহারকারীবান্ধব\" ও \"আধুনিক\" একেকজনের কাছে একেক রকম।" },
            { prompt: "Sprint review-এর মূল উদ্দেশ্য কী?", options: ["শেষ হওয়া কাজ দেখিয়ে মতামত নেওয়া", "কে ভুল করেছেন তা ঠিক করা", "পরের sprint-এর কোড লেখা"], explanation: "মতামত থেকে টিম ঠিক করে এরপর কী করবে। টিম কীভাবে কাজ করে তা retrospective-এর বিষয়।" }
        ],
        exercise: {
            title: "এক সপ্তাহের sprint পরিকল্পনা করুন",
            detail: "নিজের project ব্যবহার করুন, অথবা এটি: hostel-এ রান্নার দায়িত্ব ভাগ করার ছোট একটি app।\n\nধাপ ১ — কিছু বানানোর আগে ব্যবহারকারীকে করার মতো তিনটি প্রশ্ন লিখুন।\nধাপ ২ — পাঁচটি user story লিখুন এবং প্রতিটিতে দুই বা তিনটি \"শেষ হবে যখন\" যাচাই দিন। মূল্য অনুযায়ী সাজান।\nধাপ ৩ — এক সপ্তাহের একটি লক্ষ্য ঠিক করুন এবং শুধু সেই লক্ষ্যের story নিন। এক দিন বা তার কম সময়ের কাজে ভাগ করুন।\nধাপ ৪ — কিছু আপনাকে আটকে রেখেছে এমন এক দিনের একটি স্পষ্ট update এবং retrospective-এর জন্য একটি ধারণা লিখুন।",
            proof: "আপনার প্রশ্ন, সাজানো story, sprint-এর লক্ষ্য, কাজ, update ও ধারণা পেস্ট করুন।"
        }
    },
    ai_engineering: {
        title: "Software engineer-এর জন্য AI: ব্যবহার, যাচাই ও তৈরি",
        objectives: ["Language model কী করে এবং কেন ভুল হতে পারে তা সহজ ভাষায় বলতে পারবেন।", "AI-এর সাহায্য নিরাপদে নিতে এবং প্রোগ্রামে ব্যবহারের আগে model-এর উত্তর যাচাই করতে পারবেন।"],
        blocks: [
            { title: "Language model কী করে", text: "Machine learning মানে মানুষের লেখা নিয়ম না মেনে প্রোগ্রাম উদাহরণ থেকে pattern শেখে। Large language model বিশাল পরিমাণ লেখা থেকে শিখেছে, আর এরপর কী আসা উচিত তা অনুমান করে টুকরো টুকরো করে (token) উত্তর লেখে। কোনো উৎসের সঙ্গে যুক্ত না করলে এটি তথ্য খুঁজে দেখে না। তাই নিশ্চিত শোনালেও এটি ভুল হতে পারে (একে hallucination বলে), আর একই প্রশ্নে আলাদা উত্তর আসতে পারে।" },
            { title: "দক্ষতা না হারিয়ে AI দিয়ে কোড করা", text: "আগে নিজে চেষ্টা করুন, তারপর ইঙ্গিত বা ব্যাখ্যা চান। এতে বেশি শিখবেন, আর সব interview-তে এই সাহায্য থাকবে না। লক্ষ্য, সঠিক error, কোড এবং কী চেষ্টা করেছেন তা দিন। উত্তরটিকে অচেনা মানুষের কোডের মতো ধরুন: পড়ুন, পরীক্ষা করুন, আর তার library সত্যিই আছে কি না দেখুন। Password, গ্রাহকের data বা গোপন কোড দেবেন না। যা জমা দেন তার দায়িত্ব আপনার, তাই কোর্স বা কোম্পানির নিয়ম মেনে চলুন।" },
            { title: "Feature বানানো: output-কে কখনো অন্ধভাবে বিশ্বাস নয়", text: "Model-এর উত্তরকে ব্যবহারকারীর input-এর মতো ধরুন: তার গঠন ও মান যাচাই করুন, আর ব্যর্থ হলে কী হবে তা ঠিক রাখুন। Feature-এ নিজের document লাগলে আগে সঠিক অংশ খুঁজে প্রশ্নের সঙ্গে model-কে দিন। একে retrieval-augmented generation (RAG) বলে। নির্দিষ্ট প্রশ্নের তালিকা দিয়ে feature পরীক্ষা করুন, খরচ দেখুন, আর API key server-এ রাখুন। মানুষের ওপর প্রভাব ফেলে এমন সিদ্ধান্ত একজন মানুষের যাচাই করা উচিত।" }
        ],
        mistakes: ["ব্যাখ্যা করতে পারেন না এমন AI-এর কোড কপি করা।", "Password, গ্রাহকের data বা গোপন কোড public AI টুলে দেওয়া।", "যাচাই না করে model-এর উত্তর প্রোগ্রামে ব্যবহার করা।"],
        takeaways: ["Language model লেখা অনুমান করে। এটি একই সঙ্গে কাজের ও ভুল হতে পারে।", "AI-এর output ব্যবহারকারীর input-এর মতো যাচাই করুন, আর ব্যর্থ হলে কী হবে ঠিক রাখুন।"],
        questions: [
            { prompt: "AI টুল এমন একটি library function-এর কথা বলল যা আগে দেখেননি। আগে কী করবেন?", options: ["ব্যবহার করবেন, কারণ টুলটি নিশ্চিত শোনাল", "Official documentation-এ খুঁজবেন এবং ছোট একটি test চালাবেন", "টুলকে জিজ্ঞেস করবেন সে নিশ্চিত কি না, এবং তা মেনে নেবেন"], explanation: "Model আসলের মতো দেখতে function বানিয়ে ফেলতে পারে। Documentation ও ছোট test সত্যটা দেখায়।" },
            { prompt: "Model-এর মিনিটের সংখ্যা দেওয়ার কথা, কিন্তু দিল \"প্রায় এক ঘণ্টা\"। আপনার প্রোগ্রাম কী করবে?", options: ["এটি বাদ দিয়ে নিরাপদ সাধারণ পরিকল্পনা ব্যবহার করবে", "কাঁচা লেখাটি database-এ দেখাবে", "কাজ বন্ধ করে দেবে"], explanation: "Output যেকোনো সময় ভুল গঠনে আসতে পারে। যাচাই ও বিকল্প ব্যবস্থা থাকলে feature চলতে থাকে।" }
        ],
        exercise: {
            title: "AI-এর উত্তর যাচাই করুন ও feature সুরক্ষিত করুন",
            detail: "Node.js লাগবে। AI chat টুল ঐচ্ছিক।\n\nধাপ ১ — এই lesson-এর readPlan, plan.mjs নামে রাখুন। node:test দিয়ে test লিখুন: সঠিক উত্তর, JSON নয় এমন লেখা, অচেনা level, এবং minutes 0, 20.5 ও \"20\"।\nধাপ ২ — Model কখনো কখনো বাড়তি লেখার মধ্যে JSON দেয়, যেমন Here is your plan: {...}। এটি বাদ দেবেন না JSON অংশটুকু নেবেন ঠিক করুন, তার test লিখুন এবং কারণ বলুন।\nধাপ ৩ — আগে লেখা ছোট একটি function নিন। AI টুল বা বন্ধুকে একটি bug বা বাদ পড়া edge case খুঁজতে বলুন। কথাটি test দিয়ে যাচাই করুন এবং সত্য ছিল কি না লিখুন।\nধাপ ৪ — পরের project-এ টিম কীভাবে AI ব্যবহার করবে তার তিনটি নিয়ম লিখুন।",
            proof: "Output-সহ আপনার test, সিদ্ধান্ত, ধাপ ৩-এ যা পেয়েছেন এবং তিনটি নিয়ম পেস্ট করুন।"
        }
    },
    career_hr: {
        title: "HR ও behavioural interview অনুশীলন",
        objectives: ["স্পষ্ট এক মিনিটের পরিচয় দিতে এবং STAR দিয়ে behavioural প্রশ্নের উত্তর দিতে পারবেন।", "দুর্বলতা, বেতন ও কোম্পানিকে করার প্রশ্ন নিয়ে সৎ উত্তর তৈরি করতে পারবেন।"],
        blocks: [
            { title: "আপনার এক মিনিটের পরিচয়", text: "\"নিজের সম্পর্কে বলুন\" সাধারণত প্রথম প্রশ্ন, তাই স্বাভাবিক না হওয়া পর্যন্ত অনুশীলন করুন। তিনটি অংশ রাখুন: এখন আপনি কে, প্রমাণ হিসেবে একটি project, আর এরপর কেন এই চাকরি। CV পড়ে শোনাবেন না বা জীবনের গল্প বলবেন না। নিজের অংশটি স্পষ্ট করুন। উদাহরণের মানুষটি বানানো, তাই শুধু নিজের সত্যি তথ্য ব্যবহার করুন, কারণ interviewer বিস্তারিত জানতে চাইবেন। ঘড়ি ধরে জোরে বলুন: প্রায় এক মিনিটই যথেষ্ট।" },
            { title: "STAR: ছোট, সত্যি একটি গল্প বলুন", text: "Behavioural প্রশ্ন প্রায়ই শুরু হয় \"এমন একটি সময়ের কথা বলুন যখন\" দিয়ে। STAR মানে পরিস্থিতি, আপনার দায়িত্ব, আপনি কী করেছেন, আর ফল। পাঁচটি সত্যি গল্প তৈরি রাখুন: কঠিন bug, মতভেদ, একটি ভুল, কম সময়ের চাপ, আর দ্রুত শেখা কিছু। এক গল্প কয়েকটি প্রশ্নের উত্তর হতে পারে। নিজের কাজে \"আমি\" আর টিমের কাজে \"আমরা\" বলুন। বেশিরভাগ সময় দিন কী করেছেন তাতে। ভুলের গল্পে পরে কী বদলেছেন তা বলুন, অন্যকে দোষ দেবেন না।" },
            { title: "কঠিন প্রশ্ন, সৎ উত্তর", text: "\"আমি বেশি পরিশ্রম করি\"-র মতো মুখস্থ উত্তর interviewer ধরতে পারেন। ছোট একটি সত্যিকারের দুর্বলতা ও তার উন্নতি অনেক শক্তিশালী। বেতনের প্রশ্নের আগে সাধারণ সীমা জেনে নিন এবং ভদ্রভাবে একটি range বলুন। Interview-র আগে কোম্পানির website পড়ুন ও তাদের product ব্যবহার করে দেখুন, যাতে আপনার কারণগুলো নির্দিষ্ট হয়। সবসময় দুটি প্রশ্ন নিয়ে যান, যেমন কোড কীভাবে review হয়। Interview যে ভাষায় হবে সেই ভাষাতেই অনুশীলন করুন। শেষে প্রশ্নগুলো লিখে রাখুন।" }
        ],
        mistakes: ["নিখুঁত উত্তর মুখস্থ করা, আর প্রশ্ন একটু বদলালেই হারিয়ে ফেলা।", "শুধু \"আমরা\" বলা, ফলে আপনি কী করেছেন তা কেউ বোঝেন না।", "বানানো অভিজ্ঞতা বলা, যা পরের প্রশ্নেই ধরা পড়ে।"],
        takeaways: ["একটি পরিচয় ও পাঁচটি সত্যি STAR গল্প তৈরি রাখুন।", "সৎ ও নির্দিষ্ট থাকুন, আর শেষে দুটি ভালো প্রশ্ন করুন।"],
        questions: [
            { prompt: "STAR উত্তরের কোন অংশে সবচেয়ে বেশি সময় দেওয়া উচিত?", options: ["পরিস্থিতি (Situation)", "আপনি কী করেছেন (Action)", "ফল (Result)"], explanation: "Action দেখায় আপনি কীভাবে ভাবেন ও কাজ করেন। পরিস্থিতি ছোট রাখুন, আর স্পষ্ট ফল দিয়ে শেষ করুন।" },
            { prompt: "\"আপনার সবচেয়ে বড় দুর্বলতা কী?\" কোন উত্তরটি সবচেয়ে ভালো?", options: ["\"আমার কোনো দুর্বলতা নেই।\"", "\"আমি খুব নিখুঁত কাজ চাই, বেশি পরিশ্রম করি।\"", "\"আমি কাজের সময় কম ধরতাম, তাই এখন কাজ ভাগ করি এবং অনুমানের সঙ্গে আসল সময় মেলাই।\""], explanation: "এটি সত্যিকারের ও নির্দিষ্ট, আর উন্নতির জন্য কী করছেন তা দেখায়।" }
        ],
        exercise: {
            title: "উত্তর তৈরি করুন ও record করুন",
            detail: "শুধু নিজের সত্যি তথ্য ব্যবহার করুন।\n\nধাপ ১ — এখন, প্রমাণ ও এরপর, এই তিন অংশে এক মিনিটের পরিচয় লিখুন। ফোনে record করে একবার শুনুন। কাজে লাগে না এমন প্রতিটি বাক্য বাদ দিন।\nধাপ ২ — তিনটি STAR গল্প লিখুন: কঠিন bug, একটি মতভেদ ও একটি ভুল। প্রতিটিতে স্পষ্ট ফল ও একটি শিক্ষা দিন।\nধাপ ৩ — বন্ধুকে এই তালিকা থেকে দুটি প্রশ্ন বাছতে বলুন: এই কোম্পানি কেন? ব্যর্থ হয়েছেন এমন একটি সময়ের কথা বলুন। কোনো সহকর্মী নিজের অংশ না করলে কী করেন? নোট ছাড়া প্রতিটির উত্তর দুই মিনিটের কম সময়ে দিন।\nধাপ ৪ — সত্যিই যোগ দিতে চান এমন একটি কোম্পানির website পড়ে তাদের করার মতো দুটি প্রশ্ন লিখুন।",
            proof: "আপনার পরিচয়, তিনটি গল্প ও দুটি প্রশ্ন পেস্ট করুন। অন্যের ব্যক্তিগত তথ্য বাদ দিন।"
        }
    }
};
if (typeof CPP_TOPIC_LESSONS !== "undefined") {
    for (const [id, bn] of Object.entries(CPP_TOPIC_LESSONS_BN)) if (Object.hasOwn(CPP_TOPIC_LESSONS, id)) CPP_TOPIC_LESSONS[id].bn = bn;
}
if (typeof module !== "undefined" && module.exports) module.exports = { bn: CPP_TOPIC_LESSONS_BN };
