// Prepared answers: programming basics. The comment behind each print line is its real output; the test runs the code.
const js=s=>'```javascript\n'+s.trim()+'\n```',cpp=s=>'```cpp\n'+s.trim()+'\n```',py=s=>'```python\n'+s.trim()+'\n```';
export default [
{id:'recursion',ask:['recursion','recursive function','recursive'],around:'programming function code',
code:{
JavaScript:{first:js(`
function total(prices) {
  if (prices.length === 0) return 0;         // base case
  return prices[0] + total(prices.slice(1)); // a smaller list
}
console.log(total([20, 50, 30])); // 100
`),deep:js(`
function countFiles(folder) {
  let count = folder.files;
  for (const inner of folder.folders) count += countFiles(inner);
  return count;
}
const photos = { files: 4, folders: [] };
const work = { files: 1, folders: [{ files: 2, folders: [] }] };
const home = { files: 3, folders: [photos, work] };
console.log(countFiles(home)); // 10
`)},
Python:{first:py(`
def total(prices):
    if len(prices) == 0:                 # base case
        return 0
    return prices[0] + total(prices[1:]) # a smaller list

print(total([20, 50, 30]))  # 100
`),deep:py(`
def count_files(folder):
    count = folder["files"]
    for inner in folder["folders"]:
        count += count_files(inner)
    return count

photos = {"files": 4, "folders": []}
work = {"files": 1, "folders": [{"files": 2, "folders": []}]}
home = {"files": 3, "folders": [photos, work]}
print(count_files(home))  # 10
`)},
'C++':{first:cpp(`
#include <iostream>
#include <vector>

int total(const std::vector<int>& prices, std::size_t from = 0) {
  if (from == prices.size()) return 0;           // base case
  return prices[from] + total(prices, from + 1); // a smaller part
}
int main() {
  std::cout << total({20, 50, 30}) << "\\n"; // 100
}
`),deep:cpp(`
#include <iostream>
#include <vector>

struct Folder { int files; std::vector<Folder> folders; };

int countFiles(const Folder& folder) {
  int count = folder.files;
  for (const Folder& inner : folder.folders) count += countFiles(inner);
  return count;
}
int main() {
  Folder photos{4, {}}, work{1, {Folder{2, {}}}};
  Folder home{3, {photos, work}};
  std::cout << countFiles(home) << "\\n"; // 10
}
`)}},
en:{first:`
@@kind concept
@@what
**Recursion** means that a function calls itself to solve a smaller part of the same problem, until the part is so small that it can answer directly.
@@basis
You stand in a queue and want to know your place, but you can only see the person in front. You ask them for their number, they ask the next one, and so on. The first person says "1", and each person adds 1 on the way back. Asking is the call, the first person is the end, and the answers come back in reverse order.
@@importance
Some data contains itself: folders in folders, replies under replies, categories in categories. You do not know beforehand how deep it goes. A recursive function handles any depth with a few lines, because each level is treated in the same way.
@@theory
- **Base case:** the smallest input, answered without another call. Without it the calls go on until the program stops with a stack overflow.
- **Smaller step:** each call must get a smaller input. If the input stays the same, the base case is never reached.
- **Call stack:** each call keeps its own values in memory until that same call returns.

Beginners most often forget the base case, or write one that is never reached.
@@example
{{code}}

1. The first call has 20 and asks for the total of 50 and 30.
2. The second call has 50 and asks for the total of 30.
3. The third call has 30 and asks for the total of nothing.
4. The last call reaches the base case and returns 0.
5. On the way back: 30 + 0 = 30, then 50 + 30 = 80, then 20 + 80 = 100.
@@cases
- **Folders and menus:** handle one level, then call the function for each inner level.
- **Merge sort and binary search:** cut the data in half and solve each needed half in the same way.
- **Puzzles such as sudoku:** try a number, call the function for the rest, and take the number back if it fails.
@@exceptions
- **A simple list:** a loop is clearer and uses less memory. The example above is only for learning.
- **Very deep data:** thousands of open calls can overflow the stack. Use a loop with your own stack. Everything that recursion does can also be done that way.
@@practice
A comment section shows replies under replies. One function draws a comment and calls itself for each reply, so two levels and ten levels need the same code.
@@check
What would happen in the example if the line with the base case were deleted?
`,deep:`
@@kind answer
@@answer
**What the computer does.** Each call puts a *stack frame* on the call stack: its parameters, its local variables and the place to go back to. The frame leaves the stack when that same call returns, not earlier. So the calls open from the outside in, and they finish from the inside out.

**A harder example:** a folder that holds folders. Here one call can make several calls.

{{code}}

1. \`home\` starts with its own 3 files.
2. It calls the function for \`photos\`: 4 files, no inner folders, so it returns 4. Now \`home\` has 3 + 4 = 7.
3. It calls the function for \`work\`: 1 file, and one inner folder with 2 files. That inner call returns 2, so \`work\` returns 1 + 2 = 3.
4. \`home\` returns 7 + 3 = 10.

There is no visible \`if\` for the base case. A folder without inner folders makes no further call, because its loop runs zero times. That is the base case.
@@reason
**Depth and number of calls are two different costs.** Here the function is called 4 times, once for each folder, but never more than 3 calls are open together. Time grows with the number of calls, memory grows with the depth.
@@exceptions
- **Repeated work:** a simple recursive Fibonacci works out the same values again and again. Keep the results in a table (memoization) or use a loop.
- **Data with a circle:** if a folder link points back to its parent, the calls never end. Remember which items were already visited.
- **Tail calls:** Python, Java and Node.js do not save stack space for them, so rewriting it as tail recursion does not help there.
@@check
How many calls are open at the moment when the folder with 2 files is counted?
`},
bn:{first:`
@@kind concept
@@what
**Recursion** মানে হলো, একটি function একই সমস্যার ছোট একটি অংশ সমাধান করতে নিজেকেই আবার call করে। অংশটি যখন এত ছোট হয় যে সরাসরি উত্তর দেওয়া যায়, তখন সে থামে।
@@basis
ধরুন, আপনি একটি লাইনে দাঁড়িয়ে আছেন আর জানতে চান আপনি কত নম্বরে। আপনি শুধু সামনের জনকে দেখতে পান, তাই তাকে জিজ্ঞেস করলেন। সে জিজ্ঞেস করল তার সামনের জনকে। এভাবে প্রথম জন বলল "1"। এরপর ফেরার পথে প্রত্যেকে 1 যোগ করে পেছনের জনকে জানাল। এখানে জিজ্ঞেস করাটা হলো call, আর প্রথম জন হলো থামার জায়গা।
@@importance
কিছু ডেটার ভেতরে একই রকম ডেটা থাকে। যেমন ফোল্ডারের ভেতরে ফোল্ডার, বা কমেন্টের উত্তরের নিচে আরও উত্তর। কত ধাপ ভেতরে যেতে হবে, তা আগে জানা থাকে না। Recursion দিয়ে কয়েক লাইনেই যেকোনো গভীরতার ডেটা সামলানো যায়, কারণ প্রতিটি ধাপে একই কাজ হয়।
@@theory
- **Base case:** সবচেয়ে ছোট input, যার উত্তর আর call না করেই দেওয়া যায়। এটি না থাকলে call চলতেই থাকে, শেষে stack overflow হয়ে প্রোগ্রাম থেমে যায়।
- **ছোট করার ধাপ:** প্রতিবার আগের চেয়ে ছোট input দিয়ে call করতে হয়। Input ছোট না হলে base case পর্যন্ত কখনো পৌঁছানো যায় না।
- **Call stack:** প্রতিটি call নিজের মানগুলো memory-তে রাখে। সেই call নিজে return করলে তবেই মানগুলো মুছে যায়।

নতুনরা বেশির ভাগ সময় base case লিখতে ভুলে যান, অথবা এমন base case লেখেন যেখানে কখনো পৌঁছানো যায় না।
@@example
{{code}}

1. প্রথম call-এর হাতে আছে 20। সে 50 আর 30-এর যোগফল জানতে চায়।
2. দ্বিতীয় call-এর হাতে আছে 50। সে 30-এর যোগফল জানতে চায়।
3. তৃতীয় call-এর হাতে আছে 30। এরপর আর কিছু বাকি নেই।
4. শেষ call base case-এ পৌঁছে 0 ফেরত দেয়।
5. ফেরার পথে যোগ হয়: 30 + 0 = 30, তারপর 50 + 30 = 80, তারপর 20 + 80 = 100।
@@cases
- **ফোল্ডার বা মেনু:** একটি স্তরের কাজ করুন, তারপর ভেতরের প্রতিটি স্তরের জন্য function-টিকে আবার call করুন।
- **Merge sort আর binary search:** ডেটা অর্ধেক করে নিন, তারপর দরকারি অর্ধেকের জন্য একই কাজ করুন।
- **সুডোকুর মতো ধাঁধা:** একটি সংখ্যা বসিয়ে বাকিটার জন্য call করুন। না মিললে সংখ্যাটি তুলে নিন।
@@exceptions
- **সাধারণ একটি তালিকা:** এখানে loop লেখা সহজ, memory-ও কম লাগে। ওপরের উদাহরণটি শুধু শেখার জন্য।
- **খুব গভীর ডেটা:** একসঙ্গে হাজার হাজার call খোলা থাকলে stack overflow হতে পারে। তখন loop আর নিজের একটি stack ব্যবহার করুন। Recursion দিয়ে যা করা যায়, তার সবই এভাবেও করা যায়।
@@practice
একটি ওয়েবসাইটে কমেন্টের নিচে উত্তর, তার নিচে আবার উত্তর থাকে। একটি function একটি কমেন্ট দেখায়, তারপর প্রতিটি উত্তরের জন্য নিজেকে call করে। তাই দুই স্তর হোক বা দশ স্তর, কোড একই থাকে।
@@check
উদাহরণে base case-এর লাইনটি মুছে দিলে কী হবে?
`,deep:`
@@kind answer
@@answer
**কম্পিউটার ভেতরে যা করে।** প্রতিটি call-এর জন্য call stack-এ একটি *stack frame* তৈরি হয়। সেখানে থাকে ওই call-এর parameter, local variable আর কাজ শেষে কোথায় ফিরতে হবে, তার ঠিকানা। সেই call নিজে return করলে তবেই frame-টি মুছে যায়, তার আগে নয়। তাই call খোলে বাইরে থেকে ভেতরে, আর শেষ হয় ভেতর থেকে বাইরে।

**একটু কঠিন উদাহরণ:** ফোল্ডারের ভেতরে ফোল্ডার। এখানে একটি call থেকে একাধিক call হতে পারে।

{{code}}

1. \`home\` শুরু করে নিজের 3টি ফাইল দিয়ে।
2. এরপর \`photos\`-এর জন্য call হয়। সেখানে 4টি ফাইল, ভেতরে আর ফোল্ডার নেই, তাই 4 ফেরত আসে। এখন \`home\`-এর হাতে 3 + 4 = 7।
3. এরপর \`work\`-এর জন্য call হয়। তার নিজের ফাইল 1টি, আর ভেতরের ফোল্ডারে 2টি। ভেতরের call 2 ফেরত দেয়, তাই \`work\` ফেরত দেয় 1 + 2 = 3।
4. সবশেষে \`home\` ফেরত দেয় 7 + 3 = 10।

এখানে base case-এর জন্য আলাদা কোনো \`if\` নেই। যে ফোল্ডারের ভেতরে ফোল্ডার নেই, তার loop একবারও চলে না, তাই নতুন call-ও হয় না। সেটিই base case।
@@reason
**মোট কতবার call হলো আর একসঙ্গে কতগুলো call খোলা থাকল, এই দুটি আলাদা খরচ।** এখানে 4টি ফোল্ডারের জন্য মোট 4 বার call হয়, কিন্তু একসঙ্গে সবচেয়ে বেশি 3টি call খোলা থাকে। মোট call বাড়লে সময় বাড়ে, আর গভীরতা বাড়লে memory বেশি লাগে।
@@exceptions
- **একই কাজ বারবার:** সহজ recursive Fibonacci একই মান অনেকবার হিসাব করে। তখন ফলগুলো একটি টেবিলে জমা রাখুন (memoization), অথবা loop ব্যবহার করুন।
- **ঘুরে ফিরে আসা ডেটা:** ফোল্ডারের কোনো link যদি আবার ওপরের ফোল্ডারে নিয়ে যায়, তাহলে call কখনো থামে না। কোনগুলো দেখা হয়ে গেছে, তা মনে রাখুন।
- **Tail call:** Python, Java আর Node.js এতে stack-এর জায়গা বাঁচায় না। তাই সেখানে tail recursion করে লেখায় লাভ নেই।
@@check
যখন 2টি ফাইলের ফোল্ডারটি গোনা হচ্ছে, তখন একসঙ্গে কতগুলো call খোলা আছে?
`}},

{id:'pointer',ask:['pointer','raw pointer'],around:'cpp c programming variable',
en:{first:`
@@kind concept
@@what
A **pointer** is a variable that stores the memory address of another object. It does not hold the value itself. It says where the value is.
@@basis
A house has a number on its door. The note in your hand says "House 12". The note is not the house, but with it you can go there and change something inside. The note is the pointer, the house is the variable, and "12" is the address.
@@importance
With a pointer a function can work on the original data without copying it, and a program can say "there is nothing here" with \`nullptr\`. Linked lists, trees and most operating system interfaces are built with pointers.
@@theory
- **\`&score\`** gives the address of \`score\`.
- **\`int* p\`** declares a pointer to an \`int\`.
- **\`*p\`** goes to that address and reads or changes the value. This is called dereferencing.
- **\`nullptr\`** means that the pointer points to nothing. Dereferencing it is undefined behaviour: the program may crash, or it may do something wrong without a message.

Beginners most often mix up \`p\`, the address, and \`*p\`, the value at that address.
@@example
\`\`\`cpp
#include <iostream>

int main() {
  int score = 40;
  int* p = &score;   // p holds the address of score
  *p = 55;           // changes score itself
  std::cout << score << "\\n"; // 55
  std::cout << *p << "\\n";    // 55
}
\`\`\`

1. \`score\` is 40.
2. \`p\` gets the address of \`score\`. Nothing is copied.
3. \`*p = 55\` goes to that address and writes 55 there.
4. So both \`score\` and \`*p\` now give 55. It is one value, reached in two ways.
@@cases
- **Something may be missing:** a search function returns a pointer to the found item, or \`nullptr\` when there is none.
- **The target changes later:** a pointer can first point to one object and then to another, for example to the current item of a list.
- **Hardware and C libraries:** their functions expect addresses, so you pass pointers.
@@exceptions
- **It must always refer to an object:** use a reference (\`int&\`), which has no null state to check.
- **You create objects that must be deleted:** use \`std::vector\` or \`std::unique_ptr\`. A plain pointer does not say who has to delete the object, which leads to memory leaks.
@@practice
A text editor keeps a pointer to the active document. When you open another tab, only the pointer changes. No document is copied.
@@check
After \`int a = 3; int* p = &a; a = 9;\`, what does \`*p\` give, and why?
`,deep:`
@@kind answer
@@answer
**A pointer is a value too.** It has its own place in memory and can be copied. If a function gets a pointer, it gets a copy of the address. So it can change the object at that address, but setting its own copy to something else changes nothing outside.

**A harder example:** walk through a linked list, where each node points to the next one.

\`\`\`cpp
#include <iostream>

struct Node { int value; Node* next; };

int main() {
  Node third{30, nullptr};
  Node second{20, &third};
  Node first{10, &second};

  int sum = 0;
  for (Node* now = &first; now != nullptr; now = now->next) {
    sum += now->value;
  }
  std::cout << sum << "\\n"; // 60
}
\`\`\`

1. \`now\` starts at \`first\`. \`now->value\` is short for \`(*now).value\`, so \`sum\` becomes 10.
2. \`now = now->next\` copies the address of \`second\` into \`now\`. The sum becomes 10 + 20 = 30.
3. The same happens with \`third\`: 30 + 30 = 60.
4. \`third.next\` is \`nullptr\`, so the loop ends before anything is read there.
@@reason
**A pointer does not keep its object alive.** When a local variable goes out of scope, or after \`delete\`, a pointer to it still holds the old address. It is now a *dangling pointer*. Using it is undefined behaviour, and it can seem to work in a test and fail later.
@@exceptions
- **Never return the address of a local variable.** Return the value instead.
- **\`std::vector\` may move its elements when it grows,** so a pointer to an element can become invalid after \`push_back\`. Keep the index instead.
- **\`p + 1\` moves by one element, not by one byte,** and it is only valid inside the same array, or one step past its end.
@@check
A function has the parameter \`int* p\` and does \`p = nullptr;\`. Is the caller's pointer null afterwards?
`},
bn:{first:`
@@kind concept
@@what
**Pointer** হলো এমন একটি variable, যেখানে অন্য একটি object-এর memory address রাখা হয়। এর ভেতরে মানটি থাকে না, মানটি কোথায় আছে সেটি থাকে।
@@basis
একটি বাসার দরজায় নম্বর লেখা আছে, আর আপনার হাতের কাগজে লেখা "বাসা 12"। কাগজটি নিজে বাসা নয়, কিন্তু এটি দেখে আপনি সেখানে গিয়ে কিছু বদলাতে পারেন। এখানে কাগজটি হলো pointer, বাসাটি হলো variable, আর "12" হলো address।
@@importance
Pointer থাকলে একটি function ডেটা copy না করেই আসল ডেটা নিয়ে কাজ করতে পারে। আবার "এখানে কিছু নেই" কথাটিও \`nullptr\` দিয়ে বলা যায়। Linked list, tree আর অপারেটিং সিস্টেমের অনেক কিছু pointer দিয়ে তৈরি।
@@theory
- **\`&score\`** লিখলে \`score\`-এর address পাওয়া যায়।
- **\`int* p\`** লিখলে একটি pointer তৈরি হয়, যা একটি \`int\`-এর address রাখবে।
- **\`*p\`** লিখলে সেই address-এ গিয়ে মান পড়া বা বদলানো যায়। একে dereference বলে।
- **\`nullptr\`** মানে pointer-টি কোনো কিছুর address রাখছে না। এটি dereference করলে undefined behaviour হয়। প্রোগ্রাম crash করতে পারে, আবার কিছু না জানিয়ে ভুল কাজও করতে পারে।

নতুনরা বেশির ভাগ সময় \`p\` আর \`*p\` গুলিয়ে ফেলেন। \`p\` হলো address, আর \`*p\` হলো সেই address-এ থাকা মান।
@@example
\`\`\`cpp
#include <iostream>

int main() {
  int score = 40;
  int* p = &score;   // p holds the address of score
  *p = 55;           // changes score itself
  std::cout << score << "\\n"; // 55
  std::cout << *p << "\\n";    // 55
}
\`\`\`

1. শুরুতে \`score\` হলো 40।
2. \`p\`-তে \`score\`-এর address রাখা হলো। কোনো মান copy হয়নি।
3. \`*p = 55\` সেই address-এ গিয়ে 55 লিখে দিল।
4. তাই এখন \`score\` আর \`*p\` দুটিতেই 55 পাওয়া যায়। মান একটিই, শুধু পৌঁছানোর পথ দুটি।
@@cases
- **কিছু না-ও থাকতে পারে:** খোঁজার function জিনিসটি পেলে তার pointer ফেরত দেয়, না পেলে \`nullptr\` ফেরত দেয়।
- **পরে অন্য object ধরতে হবে:** একই pointer এখন একটি object-এর address রাখতে পারে, পরে আরেকটির।
- **হার্ডওয়্যার আর C library:** এদের function-গুলো address চায়, তাই pointer দিতে হয়।
@@exceptions
- **সব সময় একটি object থাকবেই:** তখন reference (\`int&\`) নিন। এতে null আছে কি না দেখতে হয় না।
- **Object তৈরি করে পরে মুছতে হবে:** তখন \`std::vector\` বা \`std::unique_ptr\` নিন। সাধারণ pointer দেখে বোঝা যায় না object-টি কে মুছবে, তাই memory leak হয়ে যায়।
@@practice
একটি text editor-এ এখন যে ফাইলটি খোলা আছে, তার pointer রাখা হয়। আপনি অন্য tab-এ গেলে শুধু pointer-টি বদলায়, পুরো ফাইল copy করতে হয় না।
@@check
\`int a = 3; int* p = &a; a = 9;\` এই কোডের পরে \`*p\` কত হবে, আর কেন?
`,deep:`
@@kind answer
@@answer
**Pointer নিজেও একটি মান।** Memory-তে তার নিজের জায়গা আছে, আর তাকে copy করা যায়। Function-এ pointer পাঠালে address-টির একটি copy যায়। তাই function সেই address-এর object বদলাতে পারে, কিন্তু নিজের copy-টি অন্য কিছু করে দিলে বাইরের pointer বদলায় না।

**একটু কঠিন উদাহরণ:** একটি linked list ঘুরে দেখা, যেখানে প্রতিটি node পরের node-এর address রাখে।

\`\`\`cpp
#include <iostream>

struct Node { int value; Node* next; };

int main() {
  Node third{30, nullptr};
  Node second{20, &third};
  Node first{10, &second};

  int sum = 0;
  for (Node* now = &first; now != nullptr; now = now->next) {
    sum += now->value;
  }
  std::cout << sum << "\\n"; // 60
}
\`\`\`

1. \`now\` শুরু হয় \`first\` থেকে। \`now->value\` হলো \`(*now).value\` লেখার ছোট রূপ। তাই \`sum\` হয় 10।
2. \`now = now->next\` লাইনে \`now\`-এর ভেতরে \`second\`-এর address আসে। এখন যোগফল 10 + 20 = 30।
3. \`third\`-এর জন্যও একই কাজ হয়: 30 + 30 = 60।
4. \`third.next\` হলো \`nullptr\`, তাই সেখান থেকে কিছু পড়ার আগেই loop থেমে যায়।
@@reason
**Pointer থাকলেই object বেঁচে থাকে না।** Local variable-এর scope শেষ হলে বা \`delete\` করার পরেও pointer-এ পুরোনো address-টি থেকে যায়। তখন একে *dangling pointer* বলে। এটি ব্যবহার করলে undefined behaviour হয়। টেস্টে ঠিক চলছে মনে হলেও পরে সমস্যা হতে পারে।
@@exceptions
- **Local variable-এর address কখনো return করবেন না।** মানটিই return করুন।
- **\`std::vector\` বড় হওয়ার সময় element-গুলো অন্য জায়গায় সরাতে পারে।** তাই \`push_back\`-এর পরে পুরোনো pointer আর কাজে না-ও লাগতে পারে। Pointer-এর বদলে index মনে রাখুন।
- **\`p + 1\` মানে এক byte নয়, একটি element সামনে যাওয়া।** এটি শুধু একই array-র ভেতরে বা তার শেষের ঠিক পরের জায়গা পর্যন্ত করা যায়।
@@check
একটি function-এর parameter \`int* p\`, আর ভেতরে লেখা আছে \`p = nullptr;\`। এরপর যে call করেছিল, তার pointer-ও কি null হয়ে যাবে?
`}},

{id:'pointer-reference',ask:['pointer reference'],around:'cpp c',
en:{first:`
@@kind compare
@@answer
A **pointer** is its own variable that stores an address, so it can be empty and can point to something else later. A **reference** is a second name for an object that already exists, so it always belongs to that one object.
@@names
Pointer | Reference
@@row
How you create it | \`int* p = &x;\` | \`int& r = x;\`
@@row
Can it be empty? | yes, with \`nullptr\` | no, it must be bound to an object at once
@@row
Can it change its target? | yes, \`p = &y;\` | no, \`r = y;\` copies the value of \`y\` into \`x\`
@@row
How you reach the value | \`*p\` | \`r\`, like a normal variable
@@example
\`\`\`cpp
#include <iostream>

int main() {
  int x = 5, y = 9;
  int* p = &x;
  int& r = x;
  p = &y;   // p now points to y, x stays 5
  std::cout << x << " " << *p << "\\n"; // 5 9
  r = y;    // copies 9 into x, r is still x
  std::cout << x << " " << r << "\\n";  // 9 9
}
\`\`\`

The two lines \`p = &y\` and \`r = y\` look alike, but the first one changes the pointer and the second one changes \`x\`.
@@cases
- **A function reads a large object:** \`const std::string&\`. Nothing is copied, and there is no null to check.
- **A function must change the caller's variable:** a reference (\`int&\`) when there is always an object.
- **There may be no object, or it changes later:** a pointer, for example the next node of a linked list.
@@exceptions
- A reference can also become invalid. If a function returns a reference to its own local variable, that object is gone, and using the reference is undefined behaviour.
- A container such as \`std::vector\` cannot hold references. Store values, or pointers when you really need them.
`,deep:`
@@kind answer
@@answer
**The difference that matters in function calls** is what the function can do with the caller's data.

\`\`\`cpp
#include <iostream>

void byCopy(int n)       { n = 100; }
void byReference(int& n) { n = 100; }
void byPointer(int* n)   { if (n != nullptr) *n = 100; }

int main() {
  int a = 1, b = 1, c = 1;
  byCopy(a);
  byReference(b);
  byPointer(&c);
  byPointer(nullptr);   // allowed: the function checks it
  std::cout << a << " " << b << " " << c << "\\n"; // 1 100 100
}
\`\`\`

1. \`byCopy\` gets its own \`n\`. It changes the copy, so \`a\` stays 1.
2. In \`byReference\`, \`n\` is another name for \`b\`, so \`b\` becomes 100.
3. \`byPointer\` gets a copy of the address of \`c\`. With \`*n\` it reaches \`c\` itself, so \`c\` becomes 100.
4. The call with \`nullptr\` is legal, but only because the function checks before it uses \`*n\`.
@@reason
**The call site also tells the reader something.** In \`byPointer(&c)\` the \`&\` shows that \`c\` may change. In \`byReference(b)\` nothing shows it. So use \`const T&\` when the function only reads, and give functions that change their argument a clear name.
@@exceptions
- \`const int&\` can be bound to a temporary value such as \`5\`. A plain \`int&\` cannot.
- The language has no null reference. Code such as \`int& r = *p;\` with a null \`p\` is already undefined behaviour, so check the pointer first.
@@check
Which parameter type would you choose for a function that prints a long \`std::string\`, and why?
`},
bn:{first:`
@@kind compare
@@answer
**Pointer** নিজেই একটি variable, যেখানে address রাখা হয়। তাই এটি খালি থাকতে পারে, আর পরে অন্য object-এর address-ও রাখতে পারে। **Reference** হলো আগে থেকে থাকা একটি object-এর দ্বিতীয় নাম, তাই এটি সব সময় সেই একটি object-এরই থাকে।
@@names
Pointer | Reference
@@row
যেভাবে তৈরি করেন | \`int* p = &x;\` | \`int& r = x;\`
@@row
খালি থাকতে পারে? | হ্যাঁ, \`nullptr\` দিয়ে | না, শুরুতেই একটি object দিতে হয়
@@row
পরে অন্য object ধরতে পারে? | হ্যাঁ, \`p = &y;\` | না, \`r = y;\` লিখলে \`y\`-এর মান \`x\`-এ copy হয়
@@row
মান পাবেন যেভাবে | \`*p\` | \`r\`, সাধারণ variable-এর মতো
@@example
\`\`\`cpp
#include <iostream>

int main() {
  int x = 5, y = 9;
  int* p = &x;
  int& r = x;
  p = &y;   // p now points to y, x stays 5
  std::cout << x << " " << *p << "\\n"; // 5 9
  r = y;    // copies 9 into x, r is still x
  std::cout << x << " " << r << "\\n";  // 9 9
}
\`\`\`

\`p = &y\` আর \`r = y\` দেখতে প্রায় একই রকম। কিন্তু প্রথমটি pointer-কে বদলায়, আর দ্বিতীয়টি \`x\`-এর মান বদলায়।
@@cases
- **Function শুধু বড় একটি object পড়বে:** \`const std::string&\` নিন। কিছু copy হয় না, আর null আছে কি না দেখতেও হয় না।
- **Function বাইরের variable বদলাবে:** object সব সময় থাকলে reference (\`int&\`) নিন।
- **Object না-ও থাকতে পারে, বা পরে বদলাবে:** pointer নিন। যেমন linked list-এর পরের node।
@@exceptions
- Reference-ও নষ্ট হতে পারে। কোনো function যদি নিজের local variable-এর reference ফেরত দেয়, তাহলে সেই object আর থাকে না। তখন reference-টি ব্যবহার করলে undefined behaviour হয়।
- \`std::vector\`-এর মতো container-এ reference রাখা যায় না। সেখানে মান রাখুন, আর সত্যিই দরকার হলে pointer রাখুন।
`,deep:`
@@kind answer
@@answer
**Function call করার সময় আসল তফাতটি বোঝা যায়।** প্রশ্ন হলো, function-টি বাইরের ডেটা নিয়ে কী করতে পারে।

\`\`\`cpp
#include <iostream>

void byCopy(int n)       { n = 100; }
void byReference(int& n) { n = 100; }
void byPointer(int* n)   { if (n != nullptr) *n = 100; }

int main() {
  int a = 1, b = 1, c = 1;
  byCopy(a);
  byReference(b);
  byPointer(&c);
  byPointer(nullptr);   // allowed: the function checks it
  std::cout << a << " " << b << " " << c << "\\n"; // 1 100 100
}
\`\`\`

1. \`byCopy\` নিজের আলাদা একটি \`n\` পায়। সে শুধু copy-টি বদলায়, তাই \`a\` থাকে 1।
2. \`byReference\`-এ \`n\` হলো \`b\`-এর আরেকটি নাম। তাই \`b\` হয়ে যায় 100।
3. \`byPointer\` পায় \`c\`-এর address-এর একটি copy। \`*n\` লিখে সে আসল \`c\`-তে পৌঁছায়, তাই \`c\`-ও হয় 100।
4. \`nullptr\` দিয়ে call করলেও সমস্যা হয় না, কারণ function-টি \`*n\` ব্যবহারের আগে যাচাই করে নেয়।
@@reason
**Call-এর লাইনটি দেখেও পাঠক কিছু বুঝতে পারেন।** \`byPointer(&c)\` লেখায় \`&\` দেখে বোঝা যায়, \`c\` বদলাতে পারে। \`byReference(b)\` দেখে সেটি বোঝা যায় না। তাই function শুধু পড়লে \`const T&\` নিন, আর যে function মান বদলায় তার নামটি পরিষ্কার রাখুন।
@@exceptions
- \`const int&\` দিয়ে \`5\`-এর মতো অস্থায়ী মানও ধরা যায়। সাধারণ \`int&\` দিয়ে যায় না।
- C++-এ null reference বলে কিছু নেই। \`p\` null থাকলে \`int& r = *p;\` লেখাটাই undefined behaviour। তাই আগে pointer যাচাই করুন।
@@check
একটি function শুধু লম্বা একটি \`std::string\` print করবে। তার parameter-এর type কী দেবেন, আর কেন?
`}},

{id:'loop',ask:['loop','loops'],around:'programming cpp javascript code',
code:{
JavaScript:{first:js(`
const sales = [120, 80, 200];
let total = 0;
for (const sale of sales) {
  total = total + sale;
}
console.log(total); // 400
`),deep:js(`
let balance = 1000;
let months = 0;
while (balance < 1500) {
  balance = balance + 200;
  months = months + 1;
}
console.log(months, balance); // 3 1600
`)},
Python:{first:py(`
sales = [120, 80, 200]
total = 0
for sale in sales:
    total = total + sale
print(total)  # 400
`),deep:py(`
balance = 1000
months = 0
while balance < 1500:
    balance = balance + 200
    months = months + 1
print(months, balance)  # 3 1600
`)},
'C++':{first:cpp(`
#include <iostream>
#include <vector>

int main() {
  std::vector<int> sales{120, 80, 200};
  int total = 0;
  for (int sale : sales) {
    total = total + sale;
  }
  std::cout << total << "\\n"; // 400
}
`),deep:cpp(`
#include <iostream>

int main() {
  int balance = 1000, months = 0;
  while (balance < 1500) {
    balance = balance + 200;
    months = months + 1;
  }
  std::cout << months << " " << balance << "\\n"; // 3 1600
}
`)}},
en:{first:`
@@kind concept
@@what
A **loop** runs the same lines of code again and again: once for each item, or as long as a condition is true.
@@basis
A teacher checks a pile of exam papers. For each paper they do the same steps, and they stop when the pile is empty. The pile is the data, checking one paper is the body of the loop, and the empty pile is the end.
@@importance
Without a loop you would write one line for each customer, file or pixel, and you would need to know their number beforehand. With a loop the same few lines work for 3 items and for 3 million.
@@theory
- **Start:** set the values before the loop, such as \`total = 0\`.
- **Condition or list:** decides whether there is another round.
- **Body:** the lines that run in each round.
- **Step:** something must move towards the end. If nothing does, the loop never stops.

Beginners most often go one round too far or too few, for example \`i <= n\` instead of \`i < n\`.
@@example
{{code}}

1. \`total\` starts at 0.
2. Round 1: 0 + 120 = 120.
3. Round 2: 120 + 80 = 200.
4. Round 3: 200 + 200 = 400. The list is finished, so the loop ends.
@@cases
- **You have a list, or you know the number of rounds:** use a \`for\` loop.
- **You only know when to stop:** use a \`while\` loop, for example until the user types "exit".
@@exceptions
- **A ready function exists:** for a sum, a filter or a sort, the function of your language is shorter and well tested.
- **A database holds the data:** let one SQL query add up the rows. Loading a million rows only to loop over them is slow.
@@practice
A shopping site goes through the cart with a loop, multiplies price and quantity for each item, and adds the result to the bill.
@@check
What would the example print if \`total\` were set to 0 inside the loop?
`,deep:`
@@kind answer
@@answer
**A loop you cannot count beforehand.** Here the number of rounds is not written anywhere. It follows from the values.

{{code}}

1. Before round 1 the balance is 1000. That is below 1500, so the body runs: 1200, month 1.
2. 1200 is below 1500: 1400, month 2.
3. 1400 is still below 1500: 1600, month 3.
4. 1600 is not below 1500, so the loop ends. The condition is tested before each round, never in the middle of one. That is why the balance can go past 1500.
@@reason
**One question finds most loop mistakes: what is true at the start of every round?** Here it is "\`months\` counts how often 200 was added". If that is true before the first round and each round keeps it true, the result at the end is right. Then test three inputs: no items, one item, and the last item.
@@exceptions
- **A condition with decimal numbers:** adding 0.1 ten times does not give exactly 1.0, so \`while x != 1.0\` may never stop. Use \`<\`, or count with whole numbers.
- **Changing a list while you loop over it:** items are skipped, or the program breaks. Loop over a copy, or build a new list.
- **A loop in a loop:** 1,000 items with 1,000 inner rounds are already 1,000,000 steps.
@@check
With a start balance of 1500, how many rounds does the loop run?
`},
bn:{first:`
@@kind concept
@@what
**Loop** দিয়ে একই কোড বারবার চালানো যায়। হয় প্রতিটি জিনিসের জন্য একবার করে, না হয় যতক্ষণ একটি শর্ত সত্য থাকে, ততক্ষণ।
@@basis
একজন শিক্ষক এক গাদা পরীক্ষার খাতা দেখছেন। প্রতিটি খাতার জন্য তিনি একই কাজ করেন, আর খাতা শেষ হলে থামেন। এখানে খাতার গাদা হলো ডেটা, একটি খাতা দেখা হলো loop-এর একবার চলা, আর খাতা ফুরিয়ে যাওয়া হলো loop-এর শেষ।
@@importance
Loop না থাকলে প্রতিটি ক্রেতা, ফাইল বা ছবির জন্য আলাদা লাইন লিখতে হতো। কয়টি আছে, সেটিও আগে জানতে হতো। Loop থাকলে 3টি জিনিসের জন্য যে কোড, 30 লাখের জন্যও সেই একই কোড।
@@theory
- **শুরু:** loop-এর আগে মান ঠিক করে নিতে হয়, যেমন \`total = 0\`।
- **শর্ত বা তালিকা:** এটি দেখে ঠিক হয় আরেকবার চলবে কি না।
- **ভেতরের কোড:** প্রতিবার যে লাইনগুলো চলে।
- **এগোনো:** প্রতিবার কিছু একটা শেষের দিকে এগোতে হবে। না এগোলে loop কখনো থামে না।

নতুনরা বেশির ভাগ সময় একবার বেশি বা একবার কম চালিয়ে ফেলেন। যেমন \`i < n\`-এর জায়গায় \`i <= n\` লেখেন।
@@example
{{code}}

1. শুরুতে \`total\` হলো 0।
2. প্রথমবার: 0 + 120 = 120।
3. দ্বিতীয়বার: 120 + 80 = 200।
4. তৃতীয়বার: 200 + 200 = 400। তালিকা শেষ, তাই loop থেমে যায়।
@@cases
- **একটি তালিকা আছে, বা কতবার চলবে তা জানা:** \`for\` loop নিন।
- **শুধু জানেন কখন থামতে হবে:** \`while\` loop নিন। যেমন ব্যবহারকারী "exit" না লেখা পর্যন্ত চলবে।
@@exceptions
- **তৈরি function আছে:** যোগ করা, বাছাই করা বা সাজানোর জন্য ভাষার নিজের function ব্যবহার করুন। সেটি ছোট, আর অনেকবার পরীক্ষা করা।
- **ডেটা আছে ডেটাবেজে:** একটি SQL query দিয়েই যোগফল বের করুন। শুধু যোগ করার জন্য দশ লাখ সারি এনে loop চালালে অনেক সময় লাগে।
@@practice
একটি অনলাইন দোকান কার্টের প্রতিটি পণ্যের ওপর loop চালায়। দাম আর পরিমাণ গুণ করে, তারপর ফলটি বিলে যোগ করে।
@@check
উদাহরণে \`total = 0\` লাইনটি loop-এর ভেতরে লিখলে শেষে কত print হতো?
`,deep:`
@@kind answer
@@answer
**এমন একটি loop, যেটি কতবার চলবে তা আগে বলা যায় না।** সংখ্যাটি কোথাও লেখা নেই, মানগুলো থেকেই বোঝা যায়।

{{code}}

1. শুরুতে balance 1000। এটি 1500-এর চেয়ে কম, তাই ভেতরের কোড চলে: 1200, মাস 1।
2. 1200-ও 1500-এর চেয়ে কম: 1400, মাস 2।
3. 1400 এখনো 1500-এর চেয়ে কম: 1600, মাস 3।
4. 1600 আর 1500-এর চেয়ে কম নয়, তাই loop থামে। শর্তটি প্রতিবার শুরুর আগে দেখা হয়, মাঝখানে কখনো নয়। এজন্যই balance 1500 পেরিয়ে যেতে পারে।
@@reason
**একটি প্রশ্ন করলেই loop-এর বেশির ভাগ ভুল ধরা পড়ে: প্রতিবার শুরুতে কোন কথাটি সত্য থাকে?** এখানে কথাটি হলো, "\`months\` বলে দেয় কতবার 200 যোগ হয়েছে"। প্রথমবারের আগে কথাটি সত্য হলে আর প্রতিবার সত্য থাকলে শেষের ফলও ঠিক হবে। এরপর তিনটি input দিয়ে দেখুন: কিছুই নেই, একটি জিনিস আছে, আর সবার শেষের জিনিসটি।
@@exceptions
- **শর্তে দশমিক সংখ্যা:** 0.1 দশবার যোগ করলে ঠিক 1.0 হয় না। তাই \`while x != 1.0\` কখনো না-ও থামতে পারে। \`<\` ব্যবহার করুন, অথবা পূর্ণসংখ্যা দিয়ে গুনুন।
- **যে তালিকার ওপর loop চলছে, সেটিই বদলানো:** এতে কিছু জিনিস বাদ পড়ে বা প্রোগ্রাম ভেঙে যায়। একটি copy-র ওপর loop চালান, অথবা নতুন তালিকা বানান।
- **Loop-এর ভেতরে loop:** 1,000টি জিনিসের প্রতিটির জন্য ভেতরে 1,000 বার চললে মোট 1,000,000 ধাপ হয়।
@@check
শুরুর balance 1500 হলে loop-টি কতবার চলবে?
`}},

{id:'class-object',ask:['class object','class','oop','object oriented programming','object oriented','object'],around:'programming cpp javascript python java',
code:{
JavaScript:{first:js(`
class Account {
  constructor(owner) { this.owner = owner; this.balance = 0; }
  deposit(amount) { this.balance += amount; }
}
const rina = new Account("Rina");
const karim = new Account("Karim");
rina.deposit(500);
console.log(rina.balance, karim.balance); // 500 0
`),deep:js(`
class Account {
  #balance = 0;
  deposit(amount) {
    if (amount <= 0) return false;
    this.#balance += amount;
    return true;
  }
  get balance() { return this.#balance; }
}
const a = new Account();
console.log(a.deposit(500), a.deposit(-900)); // true false
console.log(a.balance); // 500
`)},
Python:{first:py(`
class Account:
    def __init__(self, owner):
        self.owner = owner
        self.balance = 0
    def deposit(self, amount):
        self.balance += amount

rina = Account("Rina")
karim = Account("Karim")
rina.deposit(500)
print(rina.balance, karim.balance)  # 500 0
`),deep:py(`
class Account:
    def __init__(self):
        self._balance = 0
    def deposit(self, amount):
        if amount <= 0:
            return False
        self._balance += amount
        return True
    @property
    def balance(self):
        return self._balance

a = Account()
print(a.deposit(500), a.deposit(-900))  # True False
print(a.balance)  # 500
`)},
'C++':{first:cpp(`
#include <iostream>
#include <string>

class Account {
public:
  explicit Account(std::string owner) : owner(owner) {}
  void deposit(int amount) { balance += amount; }
  std::string owner;
  int balance = 0;
};
int main() {
  Account rina("Rina"), karim("Karim");
  rina.deposit(500);
  std::cout << rina.balance << " " << karim.balance << "\\n"; // 500 0
}
`),deep:cpp(`
#include <iostream>

class Account {
public:
  bool deposit(int amount) {
    if (amount <= 0) return false;
    money += amount;
    return true;
  }
  int balance() const { return money; }
private:
  int money = 0;
};
int main() {
  Account a;
  a.deposit(500);
  std::cout << a.deposit(-900) << "\\n"; // 0
  std::cout << a.balance() << "\\n"; // 500
}
`)}},
en:{first:`
@@kind concept
@@what
A **class** is a plan that says which data something has and what it can do. An **object** is one real thing made from that plan. Writing programs with classes and objects is called object-oriented programming (OOP).
@@basis
A bank prints one empty form for a new account. Every customer gets their own filled form. The empty form is the class, each filled form is an object, and writing on Rina's form does not change Karim's.
@@importance
Data and the functions that change it stay together. In a large program you then know where to look when a balance is wrong, instead of searching all files that touch it.
@@theory
- **Fields:** the data of each object, such as \`balance\`.
- **Methods:** the functions that work with this data, such as \`deposit\`.
- **Constructor:** runs once when an object is created and gives the fields their first values.
- **Separate state:** every object has its own copy of the fields.

Beginners most often expect that changing one object also changes the others.
@@example
{{code}}

1. Two objects are created from one class. Both start with the balance 0.
2. \`rina.deposit(500)\` changes only Rina's object: 0 + 500 = 500.
3. Karim's object was not touched, so its balance is still 0.
@@cases
- **Many things of the same kind:** players in a game, products in a shop. One class, many objects.
- **Data with rules:** a balance that must not become negative. The class checks it in one place.
@@exceptions
- **Only data, no rules:** a simple record or dictionary is enough.
- **One small calculation:** a plain function is clearer than a class with a single method.
@@practice
In a ride-sharing app each trip is an object with its driver, price and status. The method that ends a trip changes the status of that trip only.
@@check
If you create a third account and never use \`deposit\`, what is its balance, and why?
`,deep:`
@@kind answer
@@answer
**The real strength of a class is that it protects its own rules.** In the first example anybody could write a wrong value straight into \`balance\`. Here the balance can only change through \`deposit\`, and that checks the amount.

{{code}}

1. \`deposit(500)\`: 500 is more than 0, so the balance becomes 500.
2. \`deposit(-900)\`: refused at the \`if\`. The balance does not change.
3. The balance can be read from outside, but it cannot be set there. This is called **encapsulation**. (In C++ a refused deposit prints 0, which means false. In Python the underscore is only an agreement between programmers.)
@@reason
**The four words you will meet in interviews:**

- **Encapsulation:** the object guards its own data.
- **Abstraction:** you use \`deposit\` without knowing how it works inside.
- **Inheritance:** a \`SavingsAccount\` takes over everything from \`Account\` and adds interest.
- **Polymorphism:** the same call, for example \`monthlyFee()\`, does the right thing for each kind of account.
@@exceptions
- **Inheritance only for "is a".** A savings account is an account. A car is not an engine, it has one, so the car should contain an engine object.
- **Deep family trees are hard to change.** Many teams prefer small classes that contain other objects.
@@check
An \`Order\` has a \`Customer\`. Would you use inheritance here? Give your reason.
`},
bn:{first:`
@@kind concept
@@what
**Class** হলো একটি নকশা। সেখানে লেখা থাকে একটি জিনিসের কী কী ডেটা আছে আর সে কী কী করতে পারে। সেই নকশা থেকে তৈরি আসল একটি জিনিস হলো **object**। Class আর object দিয়ে প্রোগ্রাম লেখাকে বলে object-oriented programming বা OOP।
@@basis
ব্যাংকে নতুন হিসাব খোলার একটি খালি ফরম থাকে। প্রত্যেক গ্রাহক নিজের জন্য একটি করে ফরম পূরণ করেন। খালি ফরমটি হলো class, আর পূরণ করা প্রতিটি ফরম একটি object। রিনার ফরমে কিছু লিখলে করিমের ফরম বদলায় না।
@@importance
ডেটা আর যে function-গুলো সেই ডেটা বদলায়, দুটি এক জায়গায় থাকে। তাই বড় প্রোগ্রামে balance ভুল দেখালে কোথায় খুঁজতে হবে, তা জানা থাকে। সব ফাইল ঘাঁটতে হয় না।
@@theory
- **Field:** প্রতিটি object-এর ডেটা, যেমন \`balance\`।
- **Method:** এই ডেটা নিয়ে কাজ করার function, যেমন \`deposit\`।
- **Constructor:** object তৈরির সময় একবার চলে আর field-গুলোর প্রথম মান বসায়।
- **আলাদা ডেটা:** প্রতিটি object-এর field আলাদা থাকে।

নতুনরা প্রায়ই ভাবেন, একটি object বদলালে বাকিগুলোও বদলে যাবে। আসলে তা হয় না।
@@example
{{code}}

1. একটি class থেকে দুটি object তৈরি হলো। দুটিরই balance শুরুতে 0।
2. \`rina.deposit(500)\` শুধু রিনার object বদলায়: 0 + 500 = 500।
3. করিমের object-এ কেউ হাত দেয়নি, তাই তার balance এখনো 0।
@@cases
- **একই রকম অনেক জিনিস:** গেমের খেলোয়াড় বা দোকানের পণ্য। Class একটি, object অনেকগুলো।
- **ডেটার সঙ্গে নিয়ম আছে:** যেমন balance কখনো শূন্যের নিচে যাবে না। Class এক জায়গায় সেটি যাচাই করে।
@@exceptions
- **শুধু ডেটা, কোনো নিয়ম নেই:** তখন সাধারণ একটি record বা dictionary-ই যথেষ্ট।
- **ছোট একটি হিসাব:** একটিমাত্র method নিয়ে class বানানোর চেয়ে সাধারণ function লেখা পরিষ্কার।
@@practice
রাইড শেয়ারিং অ্যাপে প্রতিটি যাত্রা একটি object। তার ভেতরে থাকে চালক, ভাড়া আর যাত্রার অবস্থা। যাত্রা শেষ করার method শুধু ওই যাত্রার অবস্থাই বদলায়।
@@check
আরেকটি account তৈরি করে \`deposit\` একবারও ব্যবহার না করলে তার balance কত হবে, আর কেন?
`,deep:`
@@kind answer
@@answer
**Class-এর আসল শক্তি হলো, সে নিজের নিয়ম নিজে পাহারা দেয়।** প্রথম উদাহরণে যে কেউ সরাসরি \`balance\`-এ ভুল মান লিখে দিতে পারত। এখানে balance শুধু \`deposit\` দিয়েই বদলায়, আর \`deposit\` আগে টাকার পরিমাণ যাচাই করে।

{{code}}

1. \`deposit(500)\`: 500 শূন্যের চেয়ে বেশি, তাই balance হয় 500।
2. \`deposit(-900)\`: \`if\`-এর কাছেই আটকে যায়। Balance বদলায় না।
3. বাইরে থেকে balance দেখা যায়, কিন্তু বসানো যায় না। একে বলে **encapsulation**। (C++-এ বাতিল হওয়া deposit-এর জন্য 0 print হয়, মানে false। Python-এ নামের শুরুর underscore শুধু প্রোগ্রামারদের মধ্যে একটি বোঝাপড়া।)
@@reason
**ইন্টারভিউতে যে চারটি শব্দ পাবেন:**

- **Encapsulation:** object নিজের ডেটা নিজে পাহারা দেয়।
- **Abstraction:** ভেতরে কীভাবে কাজ হয় তা না জেনেও আপনি \`deposit\` ব্যবহার করতে পারেন।
- **Inheritance:** \`SavingsAccount\` তার সবকিছু \`Account\` থেকে পায়, আর নিজে সুদের হিসাব যোগ করে।
- **Polymorphism:** \`monthlyFee()\`-এর মতো একই call একেক ধরনের account-এ তার নিজের মতো কাজ করে।
@@exceptions
- **"এটি এক ধরনের ওটি" হলে তবেই inheritance নিন।** Savings account এক ধরনের account। কিন্তু গাড়ি কোনো engine নয়, গাড়ির একটি engine আছে। তাই গাড়ির ভেতরে একটি engine object রাখুন।
- **অনেক ধাপের inheritance পরে বদলানো কঠিন।** তাই অনেক টিম ছোট ছোট class বানিয়ে একটির ভেতরে আরেকটি object রাখে।
@@check
একটি \`Order\`-এর একজন \`Customer\` থাকে। এখানে কি inheritance ব্যবহার করবেন? কারণ বলুন।
`}},

{id:'stack-queue',ask:['stack queue'],around:'data structure structures',
code:{
JavaScript:{first:js(`
const stack = [], queue = [];
for (const page of ["A", "B", "C"]) { stack.push(page); queue.push(page); }
console.log(stack.pop());   // C
console.log(queue.shift()); // A
`)},
Python:{first:py(`
from collections import deque
stack, queue = [], deque()
for page in ["A", "B", "C"]:
    stack.append(page)
    queue.append(page)
print(stack.pop())      # C
print(queue.popleft())  # A
`)},
'C++':{first:cpp(`
#include <iostream>
#include <queue>
#include <stack>

int main() {
  std::stack<char> stack;
  std::queue<char> queue;
  for (char page : {'A', 'B', 'C'}) { stack.push(page); queue.push(page); }
  std::cout << stack.top() << "\\n";   // C
  std::cout << queue.front() << "\\n"; // A
}
`)}},
en:{first:`
@@kind compare
@@answer
Both keep things in a line. A **stack** gives back the newest item first (last in, first out). A **queue** gives back the oldest item first (first in, first out).
@@names
Stack | Queue
@@row
Which item comes out | the newest one | the oldest one
@@row
Where you add and take | both at the top | add at the back, take at the front
@@row
In everyday life | a pile of plates | a line at a ticket counter
@@row
Usual names | push, pop | enqueue, dequeue
@@example
The same three pages go into both, in the order A, B, C.

{{code}}

The stack gives C, because C was added last. The queue gives A, because A waited longest.
@@cases
- **Undo in an editor, or the back button:** stack, because the last action must be taken back first.
- **Print jobs, customer requests, messages:** queue, because it is fair to serve whoever came first.
- **Searching a maze or a network:** a queue finds the path with the fewest steps (breadth-first). A stack goes deep into one path first (depth-first).
@@exceptions
- When urgent items must go first, neither of them fits. Use a priority queue, as a hospital emergency room does.
- In JavaScript, \`shift()\` on a very long array can be slow, because the other items may have to move. Use a real queue structure there.
`,deep:`
@@kind answer
@@answer
**A harder example: are the brackets in a text balanced?** Editors and compilers do this with a stack. Take the text \`{ ( ) [ }\`.

1. \`{\` opens: push it. The stack holds \`{\`.
2. \`(\` opens: push it. The stack holds \`{ (\`.
3. \`)\` closes: the top is \`(\`, which fits. Pop it. The stack holds \`{\`.
4. \`[\` opens: push it. The stack holds \`{ [\`.
5. \`}\` closes: the top is \`[\`, which does not fit. So the text is wrong, and we know the exact place.

A queue would compare \`}\` with the oldest open bracket \`{\` and would wrongly say that everything is fine. The bracket that was opened last must be closed first, and that is exactly the order of a stack.
@@reason
**Speed:** adding and taking one item takes constant time in both, however many items they hold. Finding an item in the middle is not what they are made for. You would have to take out all items before it.
@@exceptions
- **An empty stack or queue:** in C++ \`top()\`, \`front()\` or \`pop()\` on an empty one is undefined behaviour. Test \`empty()\` first.
- **A queue that only grows:** if requests arrive faster than they are handled, memory fills up. Real systems set a maximum length.
@@check
What must be true about the stack when the end of the text is reached, so that the brackets are balanced?
`},
bn:{first:`
@@kind compare
@@answer
দুটিতেই জিনিস সারি করে রাখা হয়। **Stack** থেকে সবচেয়ে নতুন জিনিসটি আগে বের হয় (last in, first out)। **Queue** থেকে সবচেয়ে পুরোনো জিনিসটি আগে বের হয় (first in, first out)।
@@names
Stack | Queue
@@row
কোনটি আগে বের হয় | সবচেয়ে নতুনটি | সবচেয়ে পুরোনোটি
@@row
কোথায় রাখা আর তোলা হয় | দুটিই ওপর থেকে | পেছনে রাখা হয়, সামনে থেকে তোলা হয়
@@row
রোজকার জীবনে | একটির ওপর একটি রাখা প্লেট | টিকিট কাউন্টারের লাইন
@@row
কাজগুলোর নাম | push, pop | enqueue, dequeue
@@example
একই তিনটি পেজ A, B, C পরপর দুটিতেই রাখা হলো।

{{code}}

Stack দেয় C, কারণ C সবার শেষে এসেছে। Queue দেয় A, কারণ A সবচেয়ে বেশি সময় অপেক্ষা করেছে।
@@cases
- **Editor-এর undo বা ব্রাউজারের back বাটন:** stack, কারণ শেষের কাজটি আগে ফিরিয়ে নিতে হয়।
- **Print-এর কাজ, গ্রাহকের অনুরোধ বা মেসেজ:** queue, কারণ যে আগে এসেছে তাকে আগে সেবা দেওয়াই ন্যায্য।
- **গোলকধাঁধা বা network-এ পথ খোঁজা:** queue সবচেয়ে কম ধাপের পথ খুঁজে দেয় (breadth-first)। Stack আগে একটি পথের শেষ পর্যন্ত যায় (depth-first)।
@@exceptions
- জরুরি কাজ আগে করতে হলে দুটির কোনোটিই মানায় না। হাসপাতালের জরুরি বিভাগের মতো তখন priority queue লাগে।
- JavaScript-এ খুব লম্বা array-তে \`shift()\` ধীর হতে পারে, কারণ বাকিগুলোকে সরাতে হতে পারে। সেখানে আসল queue structure ব্যবহার করুন।
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: একটি লেখার bracket-গুলো ঠিকমতো বন্ধ হয়েছে কি?** Editor আর compiler এই কাজটি stack দিয়ে করে। লেখাটি ধরুন \`{ ( ) [ }\`।

1. \`{\` খুলল, তাই push। Stack-এ আছে \`{\`।
2. \`(\` খুলল, তাই push। Stack-এ আছে \`{ (\`।
3. \`)\` বন্ধ করছে। সবার ওপরে আছে \`(\`, মিলে গেছে, তাই pop। Stack-এ আছে \`{\`।
4. \`[\` খুলল, তাই push। Stack-এ আছে \`{ [\`।
5. \`}\` বন্ধ করছে। কিন্তু সবার ওপরে আছে \`[\`, মেলে না। তাই লেখাটিতে ভুল আছে, আর ভুলটি ঠিক কোথায় তা-ও জানা গেল।

Queue দিয়ে করলে \`}\`-কে মেলানো হতো সবচেয়ে পুরোনো \`{\`-এর সঙ্গে। তখন মনে হতো সব ঠিক আছে, অথচ তা নয়। যে bracket সবার শেষে খুলেছে, সেটিই আগে বন্ধ হওয়ার কথা। Stack ঠিক এই নিয়মেই চলে।
@@reason
**গতি:** ভেতরে যত জিনিসই থাকুক, একটি রাখা বা তোলার সময় দুটিতেই প্রায় একই থাকে। তবে মাঝখানের জিনিস খোঁজার জন্য এগুলো তৈরি হয়নি। সেখানে পৌঁছাতে আগের সবগুলো তুলে ফেলতে হয়।
@@exceptions
- **খালি stack বা queue:** C++-এ খালি অবস্থায় \`top()\`, \`front()\` বা \`pop()\` করলে undefined behaviour হয়। আগে \`empty()\` দেখে নিন।
- **শুধু বড় হতে থাকা queue:** যত দ্রুত কাজ আসে, তত দ্রুত শেষ না হলে memory ভরে যায়। তাই আসল system-এ queue-র সর্বোচ্চ দৈর্ঘ্য ঠিক করে দেওয়া হয়।
@@check
Bracket-গুলো ঠিক থাকলে লেখার শেষে পৌঁছে stack-এর অবস্থা কেমন হওয়ার কথা?
`}},

{id:'big-o',ask:['big o','big o notation','time complexity'],around:'notation algorithm algorithms',
en:{first:`
@@kind concept
@@what
**Big O** describes how the work of a program grows when the input grows. It does not give seconds. It answers the question: if the data gets ten times larger, how much more work is it?
@@basis
You look for a name in a phone book with 1,000 pages. Page by page you may need 1,000 steps. If you always open the middle and throw away the wrong half, you need about 10. With a book twice as thick, the first way needs up to 1,000 more steps, the second way needs one more.
@@importance
Code that is quick with 100 test rows can stand still with a million real ones. Big O shows this before the product goes live.
@@theory
- **O(1):** the work stays the same, such as reading \`list[5]\`.
- **O(log n):** each step halves the rest, such as binary search.
- **O(n):** each item is looked at once, such as a sum.
- **O(n log n):** good sorting methods.
- **O(n²):** a loop over all items inside a loop over all items.

Constant factors are left out: 3n steps are still O(n). Beginners most often think that O(n) is always faster than O(n²), but for small inputs it may not be.
@@example
Find out whether a list with n names has a name twice.

- **Compare every pair:** n × (n − 1) / 2 comparisons. For 1,000 names that is 1000 × 999 / 2 = 499500.
- **Remember seen names in a set:** one look into the set for each name, so about 1,000 looks.

With 10 times more names the first way needs about 100 times more work, and the second about 10 times more. The first is O(n²), the second is O(n) on average.
@@cases
- **One loop over the data:** O(n).
- **Two loops one after the other:** n + n steps, still O(n).
- **A loop inside a loop over the same data:** O(n²).
@@exceptions
- **Small data:** with 20 items the simplest code is usually the best choice.
- **Same Big O, different speed:** two O(n) programs can differ a lot in real time. Measure when it matters.
@@practice
A shop search that compares the search word with every product gets slower with each new product. A database index brings the work from O(n) down to about O(log n).
@@check
A function has one loop over n items, and in each round it runs a binary search in a sorted list of n items. What is its Big O?
`,deep:`
@@kind answer
@@answer
**A harder example: count the steps instead of guessing from the look of the code.**

\`\`\`javascript
function steps(n) {
  let count = 0;
  for (let i = 0; i < n; i++) {
    for (let j = 1; j < n; j = j * 2) count++;
  }
  return count;
}
console.log(steps(8));  // 24
console.log(steps(16)); // 64
\`\`\`

1. The outer loop runs n times.
2. The inner loop does not count 1, 2, 3. It doubles: for n = 8 it takes the values 1, 2, 4, which is 3 rounds. For n = 16 it is 1, 2, 4, 8, which is 4 rounds.
3. Together: 8 × 3 = 24 and 16 × 4 = 64.
4. The number of doublings up to n is log₂ n, so the function is O(n log n). Two loops in each other do not always mean O(n²).
@@reason
**Best, average and worst case are three different questions.** Looking for a value in a list can end at the first item, but in the worst case it needs n steps. When people say only "Big O", they usually mean the worst case. For hash tables they usually quote the average, O(1), while the worst case is O(n).
@@exceptions
- **Memory grows too.** The set in the first example is faster, but it needs O(n) extra memory.
- **A dynamic array** such as \`std::vector\` adds an item in O(1) on average over many additions. A single addition can take O(n), when everything must move to a larger place.
- **Hidden loops:** \`list.includes(x)\` is itself O(n). Inside a loop over the same list this becomes O(n²).
@@check
What is the Big O of a function that sorts n items with a good method and then goes through them once?
`},
bn:{first:`
@@kind concept
@@what
**Big O** বলে দেয়, input বড় হলে প্রোগ্রামের কাজ কতটা বাড়ে। এটি সেকেন্ডের হিসাব নয়। প্রশ্নটি হলো, ডেটা দশ গুণ হলে কাজ কত গুণ হবে?
@@basis
1,000 পাতার একটি ফোনবইয়ে আপনি একটি নাম খুঁজছেন। এক পাতা এক পাতা করে দেখলে 1,000 ধাপ লাগতে পারে। কিন্তু প্রতিবার মাঝখানে খুলে ভুল অর্ধেকটা বাদ দিলে মোটামুটি 10 ধাপেই পাওয়া যায়। বই দ্বিগুণ মোটা হলে প্রথম উপায়ে আরও 1,000 ধাপ পর্যন্ত লাগতে পারে, দ্বিতীয় উপায়ে লাগে মাত্র আর এক ধাপ।
@@importance
100টি সারি দিয়ে পরীক্ষা করার সময় যে কোড দ্রুত চলে, আসল দশ লাখ সারিতে সেটি আটকে যেতে পারে। Big O জানলে চালু করার আগেই তা বোঝা যায়।
@@theory
- **O(1):** ডেটা যত বড়ই হোক, কাজ একই থাকে। যেমন \`list[5]\` পড়া।
- **O(log n):** প্রতি ধাপে বাকি ডেটা অর্ধেক হয়। যেমন binary search।
- **O(n):** প্রতিটি জিনিস একবার করে দেখা হয়। যেমন যোগফল বের করা।
- **O(n log n):** ভালো sorting পদ্ধতিগুলো।
- **O(n²):** সব জিনিসের ওপর একটি loop, তার ভেতরে আবার সব জিনিসের ওপর loop।

সামনের ছোট গুণিতক বাদ দেওয়া হয়, তাই 3n ধাপও O(n)। নতুনরা প্রায়ই ভাবেন, O(n) সব সময় O(n²)-এর চেয়ে দ্রুত। ছোট ডেটায় কিন্তু তা না-ও হতে পারে।
@@example
n টি নামের তালিকায় কোনো নাম দুবার আছে কি না, সেটি দেখতে হবে।

- **প্রতিটি জোড়া মিলিয়ে দেখা:** n × (n − 1) / 2 বার মেলাতে হয়। 1,000 নামের জন্য 1000 × 999 / 2 = 499500 বার।
- **আগে দেখা নামগুলো একটি set-এ রাখা:** প্রতিটি নামের জন্য set-এ একবার দেখলেই চলে, মানে মোটামুটি 1,000 বার।

নাম 10 গুণ হলে প্রথম উপায়ে কাজ প্রায় 100 গুণ হয়, আর দ্বিতীয় উপায়ে প্রায় 10 গুণ। তাই প্রথমটি O(n²), আর দ্বিতীয়টি গড়ে O(n)।
@@cases
- **ডেটার ওপর একটি loop:** O(n)।
- **একটির পরে আরেকটি loop:** n + n ধাপ, তবু O(n)।
- **একই ডেটার ওপর loop-এর ভেতরে loop:** O(n²)।
@@exceptions
- **ডেটা ছোট:** 20টি জিনিসের জন্য সবচেয়ে সহজ কোডটিই সাধারণত ভালো।
- **Big O এক, গতি আলাদা:** দুটি O(n) প্রোগ্রামের আসল সময় অনেক আলাদা হতে পারে। দরকার হলে সময় মেপে দেখুন।
@@practice
একটি দোকানের search যদি প্রতিটি পণ্যের সঙ্গে শব্দটি মেলায়, তাহলে পণ্য বাড়লে search ধীর হয়। ডেটাবেজে index দিলে কাজ O(n) থেকে কমে মোটামুটি O(log n) হয়ে যায়।
@@check
একটি function-এ n টি জিনিসের ওপর একটি loop আছে, আর প্রতিবার সে n টি সাজানো জিনিসের মধ্যে binary search করে। এর Big O কত?
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: কোড দেখে আন্দাজ না করে ধাপ গুনুন।**

\`\`\`javascript
function steps(n) {
  let count = 0;
  for (let i = 0; i < n; i++) {
    for (let j = 1; j < n; j = j * 2) count++;
  }
  return count;
}
console.log(steps(8));  // 24
console.log(steps(16)); // 64
\`\`\`

1. বাইরের loop চলে n বার।
2. ভেতরের loop 1, 2, 3 করে গোনে না, প্রতিবার দ্বিগুণ হয়। n = 8 হলে মানগুলো 1, 2, 4, মানে 3 বার। n = 16 হলে 1, 2, 4, 8, মানে 4 বার।
3. মোট হলো 8 × 3 = 24 আর 16 × 4 = 64।
4. দ্বিগুণ করতে করতে n পর্যন্ত যেতে log₂ n বার লাগে। তাই function-টি O(n log n)। Loop-এর ভেতরে loop থাকলেই সেটি O(n²) হয় না।
@@reason
**সবচেয়ে ভালো, গড় আর সবচেয়ে খারাপ অবস্থা তিনটি আলাদা প্রশ্ন।** তালিকায় একটি মান খুঁজতে গিয়ে প্রথমেই পাওয়া যেতে পারে, আবার সবচেয়ে খারাপ হলে n ধাপ লাগে। মানুষ শুধু "Big O" বললে সাধারণত সবচেয়ে খারাপ অবস্থাটি বোঝায়। Hash table-এর বেলায় সাধারণত গড়টি বলা হয়, O(1)। তার সবচেয়ে খারাপ অবস্থা কিন্তু O(n)।
@@exceptions
- **Memory-ও বাড়ে।** প্রথম উদাহরণের set দ্রুত, কিন্তু তাতে O(n) বাড়তি memory লাগে।
- **Dynamic array:** \`std::vector\`-এ অনেকবার যোগ করলে গড়ে প্রতিবার O(1) লাগে। তবে জায়গা ফুরালে সবকিছু বড় জায়গায় সরাতে হয়, তখন ওই একবার O(n) লাগে।
- **লুকানো loop:** \`list.includes(x)\` নিজেই O(n)। একই তালিকার ওপর loop-এর ভেতরে এটি লিখলে মোট O(n²) হয়ে যায়।
@@check
একটি function n টি জিনিস ভালো পদ্ধতিতে সাজায়, তারপর একবার সবগুলো দেখে। এর Big O কত?
`}},
];
