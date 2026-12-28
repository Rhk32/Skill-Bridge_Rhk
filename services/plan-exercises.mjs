// Exercises that were written and tested by us. In the live test of 28 Dec 2026 the AI's debugging exercise did not
// compile, promised a crash that need not happen and gave the correction away. So the debugging exercise always comes
// from here, and another exercise of the AI is replaced when it shows one of these mistakes.
// scripts/test-plan-exercises.cjs compiles and runs each program: `shows` is what it really prints.
import {spokenBangla,plainTerms} from './tutor-format.mjs';

const AVERAGE=`#include <iostream>
#include <vector>

double average(const std::vector<int>& marks) {
    int sum = 0;
    for (int m : marks) sum += m;
    return sum / marks.size();
}

int main() {
    std::cout << average({2, 3}) << "\\n";
}`;
const HIGHEST=`#include <iostream>
#include <vector>

int highest(const std::vector<int>& values) {
    int best = 0;
    for (int v : values)
        if (v > best) best = v;
    return best;
}

int main() {
    std::cout << highest({-8, -3, -5}) << "\\n";
}`;
const REMOVE=`#include <iostream>
#include <vector>

void removeZeros(std::vector<int>& v) {
    for (std::size_t i = 0; i < v.size(); ++i)
        if (v[i] == 0) v.erase(v.begin() + i);
}

int main() {
    std::vector<int> v{4, 0, 0, 7};
    removeZeros(v);
    for (int x : v) std::cout << x << " ";
}`;
export const debuggingTasks=[
    {code:AVERAGE,shows:'2',wanted:'2.5',
        en:{title:'Find out why the average is wrong',before:'This program should print the average of 2 and 3, so 2.5. It prints 2.',after:'1. Run it. 2. Find the line where the .5 gets lost, and say why. 3. Correct it. 4. Test it with {2, 3}, {4} and {1, 2, 2}.',proof:'Paste the corrected function, one or two sentences about the cause, and the output of your three tests.'},
        bn:{title:'গড় ভুল আসছে কেন, খুঁজে বের করুন',before:'এই প্রোগ্রামের 2 আর 3-এর গড় দেখানোর কথা, মানে 2.5। কিন্তু দেখাচ্ছে 2।',after:'1. চালিয়ে দেখুন। 2. কোন লাইনে .5 হারিয়ে যাচ্ছে আর কেন, তা বের করুন। 3. ঠিক করুন। 4. {2, 3}, {4} আর {1, 2, 2} দিয়ে পরীক্ষা করুন।',proof:'ঠিক করা function, কারণ নিয়ে এক-দুটি বাক্য আর তিনটি পরীক্ষার output লিখে দিন।'}},
    {code:HIGHEST,shows:'0',wanted:'-3',
        en:{title:'Find the highest value, also below zero',before:'This program should print the highest of the values -8, -3 and -5, so -3. It prints 0, which is not even in the list.',after:'1. Follow best through the loop on paper. 2. Say which assumption is wrong. 3. Correct it. 4. Decide what should happen with an empty list, and test it.',proof:'Paste your function, the values of best in each step, and the output for {-8, -3, -5}, {4, 9, 1} and your empty list.'},
        bn:{title:'শূন্যের নিচের মানেও সবচেয়ে বড়টি খুঁজুন',before:'-8, -3 আর -5-এর মধ্যে সবচেয়ে বড় মান -3 দেখানোর কথা। কিন্তু প্রোগ্রাম দেখাচ্ছে 0, যা তালিকাতেই নেই।',after:'1. loop-এর প্রতি ধাপে best কত হয়, কাগজে লিখুন। 2. কোন ধারণাটি ভুল, বলুন। 3. ঠিক করুন। 4. তালিকা খালি হলে কী হবে, ঠিক করে পরীক্ষা করুন।',proof:'আপনার function, প্রতি ধাপে best-এর মান আর {-8, -3, -5}, {4, 9, 1} ও খালি তালিকার output লিখে দিন।'}},
    {code:REMOVE,shows:'4 0 7',wanted:'4 7',
        en:{title:'Find out why one zero stays in the list',before:'This program should remove every zero and print 4 7. It prints 4 0 7.',after:'1. Write down i, v[i] and v.size() for each round. 2. Say what happens to the places behind an erased value. 3. Correct it. 4. Test zeros at the start, at the end, and only zeros.',proof:'Paste your function, the table of the rounds, and the output of your three tests.'},
        bn:{title:'তালিকায় একটি শূন্য রয়ে যায় কেন, খুঁজুন',before:'সব শূন্য বাদ দিয়ে 4 7 দেখানোর কথা। কিন্তু প্রোগ্রাম দেখাচ্ছে 4 0 7।',after:'1. প্রতি ধাপে i, v[i] আর v.size() লিখুন। 2. একটি মান মুছলে তার পরের মানগুলোর জায়গা কী হয়, বলুন। 3. ঠিক করুন। 4. শুরুতে শূন্য, শেষে শূন্য আর শুধু শূন্য দিয়ে পরীক্ষা করুন।',proof:'আপনার function, প্রতি ধাপের হিসাব আর তিনটি পরীক্ষার output লিখে দিন।'}}
];
export const ownTasks={
    cpp_basics:{
        en:{title:'Write a function that turns marks into a grade',detail:'Write a function std::string grade(int marks). From 80 on it returns "A", from 60 on "B", from 40 on "C", and below that "F". Below 0 or above 100 it returns "invalid".\n\n1. Before you write code, list the values that lie exactly on a limit.\n2. Write the function and call it from main.\n3. Test 100, 80, 79, 40, 39, 0, -1 and 101.\n\nExample: grade(79) returns "B".',proof:'Paste your whole program and the output for the eight values. Say in one sentence why the order of your conditions matters.'},
        bn:{title:'নম্বর থেকে গ্রেড বের করার একটি function লিখুন',detail:'একটি function লিখুন: std::string grade(int marks)। 80 বা বেশি হলে "A", 60 বা বেশি হলে "B", 40 বা বেশি হলে "C", তার কম হলে "F" দেবে। 0-এর কম বা 100-এর বেশি হলে দেবে "invalid"।\n\n1. কোড লেখার আগে ঠিক সীমার ওপরের মানগুলো লিখে নিন।\n2. function লিখে main থেকে call করুন।\n3. 100, 80, 79, 40, 39, 0, -1 আর 101 দিয়ে পরীক্ষা করুন।\n\nউদাহরণ: grade(79) দেবে "B"।',proof:'পুরো প্রোগ্রাম আর আটটি মানের output লিখে দিন। শর্তগুলোর ক্রম কেন জরুরি, এক বাক্যে বলুন।'}},
    dsa:{
        en:{title:'Check whether brackets close in the right order',detail:'Write a function bool balanced(const std::string& s) that uses a std::stack<char>. It returns true when every (, [ and { is closed by the matching bracket in the right order. Ignore other characters.\n\n1. Follow "([)]" on paper first and write down the stack after each character.\n2. Write the function.\n3. Test "()", "([])", "([)]", "(", ")" and an empty string.\n\nExample: "([)]" gives false, because ] should come before ).',proof:'Paste your function, the stack after each character of "([)]", and the output of the six tests.'},
        bn:{title:'বন্ধনীগুলো ঠিক ক্রমে বন্ধ হয়েছে কি না, দেখুন',detail:'std::stack<char> দিয়ে একটি function লিখুন: bool balanced(const std::string& s)। প্রতিটি (, [ আর { যদি ঠিক ক্রমে নিজের জোড়া দিয়ে বন্ধ হয়, তাহলে true দেবে। অন্য অক্ষর বাদ দিন।\n\n1. আগে কাগজে "([)]" ধরে এগোন, প্রতিটি অক্ষরের পরে stack-এ কী আছে লিখুন।\n2. function-টি লিখুন।\n3. "()", "([])", "([)]", "(", ")" আর খালি string দিয়ে পরীক্ষা করুন।\n\nউদাহরণ: "([)]" দেবে false, কারণ )-এর আগে ] আসার কথা।',proof:'আপনার function, "([)]"-এর প্রতিটি অক্ষরের পরে stack-এর অবস্থা আর ছয়টি পরীক্ষার output লিখে দিন।'}},
    git:{
        en:{title:'Make two clear commits and take one back',detail:'Work in a new, empty folder.\n\n1. Run git init. Create notes.txt with one line, then use git add and git commit.\n2. Add a second line and commit it with its own message.\n3. Look at both with git log --oneline.\n4. Take the second commit back with git revert, so that the history stays complete.\n5. Look at the log and at notes.txt again.\n\nExample of a good message: "Add opening hours to notes".',proof:'Paste your commands and the last git log --oneline. It must show three commits. Explain in two sentences what git revert did.'},
        bn:{title:'দুটি পরিষ্কার commit করুন, তারপর একটি ফিরিয়ে নিন',detail:'নতুন একটি খালি ফোল্ডারে কাজ করুন।\n\n1. git init চালান। notes.txt ফাইলে এক লাইন লিখে git add আর git commit করুন।\n2. আরেকটি লাইন যোগ করে আলাদা message দিয়ে commit করুন।\n3. git log --oneline দিয়ে দুটি commit দেখুন।\n4. git revert দিয়ে দ্বিতীয় commit-টি ফিরিয়ে নিন, যাতে ইতিহাস পুরোটাই থাকে।\n5. log আর notes.txt আবার দেখুন।\n\nভালো message-এর উদাহরণ: "Add opening hours to notes"।',proof:'আপনার command-গুলো আর শেষের git log --oneline লিখে দিন। তাতে তিনটি commit থাকতে হবে। git revert কী করল, দুই বাক্যে বলুন।'}}
};
export function debuggingTask(level,language){
    const t=debuggingTasks[Math.max(0,Math.min(debuggingTasks.length-1,level))],{title,before,after,proof}=t[language];
    return {skill_id:'debugging',title,detail:`${before}\n\n${t.code}\n\n${after}`,proof};
}
// What makes an exercise unusable, or null.
export function taskProblem({detail,proof}){
    const text=detail+'\n'+proof,program=/\bmain\s*\(\s*(?:void|int[^)]*)?\)\s*\{/.test(detail);
    if(/\b(?:cout|cin|vector\s*<|endl)\b/.test(detail)&&/[;{]\s*$/m.test(detail)&&!/std::|using namespace std/.test(detail))return 'code without std::';
    if(program&&!/#include\s*</.test(detail))return 'program without #include';
    if(/(?:\bcrash(?:es)?\b|ক্র্যাশ (?:করে|করবে|হয়|হয়|হবে))/i.test(text)&&!/\b(?:may|might|could|can|without|not|no|never)\b[^.]{0,40}\bcrash|করতে পারে|হতে পারে|ছাড়া|ছাড়া|না করে/i.test(text))return 'promises a crash';
    if(/(?:correct|fixed) (?:code|loop|version|line) (?:will |should )?(?:use|be|is)\b|(?:সঠিক|ঠিক) কোডে/i.test(text))return 'gives the correction away';
    // std::cout prints 7 and not 7.0, so a learner with a right program would think it is wrong.
    if(/(?<![\d.])\d+\.0(?!\d)/.test(digits(text)))return 'wrong form of a whole number';
    return null;
}
const digits=s=>s.replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d));
// Our debugging exercise in place of the AI's, our own exercise where the AI's has a mistake, and spoken Bangla.
export function finishPlan(plan,{level=0,language='en'}={}){
    const say=s=>language==='bn'?spokenBangla(plainTerms(digits(s))):s;
    return {...plan,summary:say(plan.summary),tasks:plan.tasks.map(task=>{
        if(task.skill_id==='debugging')return debuggingTask(level,language);
        if(taskProblem(task)||language==='bn'&&!/[\u0980-\u09FF]/.test(task.title+task.detail))return {skill_id:task.skill_id,...ownTasks[task.skill_id][language]};
        return {...task,title:say(task.title),detail:say(task.detail),proof:say(task.proof)};
    })};
}
