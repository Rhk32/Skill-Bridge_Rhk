/* One reviewed static lesson pack. C++ identifiers and syntax are never translated. */
const CPP_BILINGUAL_LESSONS = {
  cpp_basics: {
    version: 'references-v1',
    questions: { think: { id: 'copy-prediction-v1', answer: 0 }, check: { id: 'reference-bonus-v1', answer: 1 } },
    en: {
      practice: {
        title: 'Apply what you learned', submission: 'Submission: ',
        passed: 'You passed the knowledge check. Now try the exercise below. Run your code on your own computer, then write your answer in the box.',
        notPassed: 'You completed the check but have not passed yet. Review the explanations and retry. You can also use the exercise below to explore the concept.',
        source: 'This exercise was written for this lesson. After you save your answer, you can ask the AI to review it.',
        aiPractice: 'Generate or revisit AI practice exercises', beforeFollowup: 'After practising and reviewing feedback, ', followup: 'take the follow-up assessment', afterFollowup: '.'
      },
      title: 'Values, references, and function parameters',
      intro: 'Predict first, explore examples, then explain a new result. About 15–20 minutes.',
      labels: { language: 'Lesson language', think: 'Think first', attempt: 'Check my prediction', hint: 'Show a hint', continue: 'Open the lesson', hintFirst: 'Make a prediction before requesting a hint.', choose: 'Choose an answer first.', correct: 'Correct.', retry: 'Not quite. Trace which variable is changing, use a hint, and try again.', saved: 'Learning evidence saved in this browser.', unsaved: 'Learning evidence could not be saved. Existing records were kept; you can continue in this tab.', objectives: 'Learning objectives', examples: 'Three worked examples', output: 'Expected output', wrongRight: 'Wrong intention, right code', wrong: 'Common mistake', right: 'Corrected version', mistakes: 'Common mistakes', takeaways: 'Key takeaways', post: 'Check your understanding: a new situation', locked: 'Open and study the lesson, then mark it studied to unlock this question.', reveal: 'Explain the answer', answer: 'Answer explanation', evidence: 'Your learning evidence', caution: 'These short questions record practice evidence, not mastery or job readiness.', first: 'First prediction', attempts: 'Attempts', hints: 'Hints requested', correctLabel: 'correct', incorrectLabel: 'incorrect', pending: 'not attempted', oldCheck: 'The existing two-question check and practice workspace remain available below in English.' },
      objectives: ['Explain how a copy differs from a reference.', 'Trace which variable a function can change.', 'Choose a reference parameter when changing the caller’s variable is intentional.'],
      concepts: [
        { title: 'Start with a variable and a copy', text: 'An int variable stores an integer. In int copy = score;, copy receives score’s current value. It has its own storage: changing copy later does not change score. The assignment operator = sets a value; += adds to the current value and -= subtracts from it.' },
        { title: 'A reference is another name for the same object', text: 'int& alias = score; makes alias a reference: another name for the existing score variable. Writing through alias changes score itself. The & in this declaration means reference, not a new copy. Initialize a reference when declaring it. A reference cannot later be made to refer to a different object.' },
        { title: 'Functions can receive copies or references', text: 'A function groups reusable instructions. In void add(int value), value is a parameter: a local copy of the argument supplied by the caller. void means the function returns no value. In void add(int& value), the parameter refers to the caller’s variable. Two parameters are separated by a comma. Prefer a copy for a small input value; use a non-const reference when you intentionally change the caller’s object. A const int& parameter permits reading through that reference but prevents writing through it.' }
      ],
      examples: [
        { title: '1 · Copy versus alias', code: '#include <iostream>\nint main() {\n    int score = 10;\n    int copy = score;\n    int& alias = score;\n    copy += 5;\n    alias += 2;\n    std::cout << score << " " << copy << "\\n";\n}', output: '12 15', text: 'copy becomes 15 independently. alias names score, so adding 2 through alias changes score from 10 to 12. std::cout prints the values; " " adds a space and "\\n" starts a new line.' },
        { title: '2 · Two function calls', code: '#include <iostream>\nvoid changeCopy(int value) { value += 3; }\nvoid changeOriginal(int& value) { value += 3; }\nint main() {\n    int points = 4;\n    changeCopy(points);\n    std::cout << points << "\\n";\n    changeOriginal(points);\n    std::cout << points << "\\n";\n}', output: '4\n7', text: 'The first call changes only its local parameter, so points remains 4. The second call uses a reference parameter and changes points to 7. The parameter’s name can differ from the caller’s variable name.' },
        { title: '3 · Update a ticket budget', code: '#include <iostream>\nvoid buyTicket(int& balance, int cost) {\n    balance -= cost;\n}\nint main() {\n    int wallet = 100;\n    buyTicket(wallet, 30);\n    std::cout << "Balance: " << wallet << "\\n";\n}', output: 'Balance: 70', text: 'balance refers to wallet, while cost receives a copy of 30. Subtracting cost updates the caller’s wallet. This small example assumes the ticket is affordable; input validation is a later topic. No input or extra library is needed.' }
      ],
      wrongText: 'This is valid C++, but it fails the intention of adding points to the caller’s variable. The function changes a copy. It prints 10, not 15.',
      rightText: 'Add & to the parameter declaration. points now refers to score, so the program prints 15. When an update disappears after a function returns, inspect whether the parameter is a copy or a reference.',
      mistakes: ['Expecting a change to a copy to update the original.', 'Declaring a reference without initializing it.', 'Assuming a reference parameter is always better; it can change the caller’s data unexpectedly.'],
      takeaways: ['A copy is a separate value; a reference names the same object.', 'Trace each assignment and function parameter before predicting output.', 'Use a reference parameter only when its effects on the caller are intended.'],
      think: { prompt: 'What does this program print?', code: 'int apples = 4;\nint basket = apples;\nbasket = 9;\nstd::cout << apples;', options: ['4', '9', '13'], hint: 'apples and basket are separate int variables. Which name appears on the left of the second assignment?', explanation: 'It prints 4. basket received a copy, so assigning 9 to basket does not change apples.' },
      check: { prompt: 'A game awards a bonus. What is printed after the function call?', code: 'void addBonus(int& points) { points += 2; }\n// Inside main:\nint points = 6;\naddBonus(points);\nstd::cout << points;', options: ['6', '8', '2'], hint: 'Look at the & in the parameter declaration. Does the parameter name the caller’s variable or a separate copy?', explanation: 'It prints 8. The int& parameter refers to the caller’s points. Adding 2 changes that same variable from 6 to 8.' }
    },
    bn: {
      practice: {
        title: 'যা শিখলেন, তা করে দেখুন', submission: 'জমা দিন: ',
        passed: 'কুইজে পাস করেছেন! এবার নিচের অনুশীলনে বিষয়টি কাজে লাগান। নিজের কম্পিউটারে C++ প্রোগ্রামটি চালিয়ে দেখুন কী আসে।',
        notPassed: 'কুইজ শেষ, তবে এখনো পাস হয়নি। ব্যাখ্যাগুলো পড়ে আবার চেষ্টা করুন। বুঝতে সুবিধা হলে নিচের অনুশীলনটিও করতে পারেন।',
        source: 'এই অনুশীলনটি এই পাঠের জন্যই লেখা, AI এটি বানায়নি। এই পাঠের সঙ্গে মেলে এমন AI-এর বানানো অনুশীলন, যা আমরা মিলিয়ে দেখেছি, এখনো নেই। AI দিয়ে বানানো আপনার আগের অনুশীলন ও সমাধানগুলো আছে AI Practice-এ। সার্ভারে AI চালু থাকলে এখানে AI দিয়ে আপনার কোড দেখিয়ে নিতে পারবেন।',
        aiPractice: 'AI দিয়ে অনুশীলন বানান বা আগেরগুলো দেখুন', beforeFollowup: 'অনুশীলন শেষ করে মতামত দেখে নেওয়ার পর ', followup: 'পরের যাচাইটি দিন', afterFollowup: '।',
        solution: 'আপনার C++ সমাধান', placeholder: 'আপনার C++ সমাধান লিখুন বা পেস্ট করুন...', save: 'আমার সমাধান সেভ করুন',
        saved: 'আপনার সমাধান সেভ হয়েছে।', saveFailed: 'আপনার সমাধান সেভ করা যায়নি।',
        submissionHelp: 'আপনার কোড ও পরীক্ষার ফল এখানে লেখা হিসেবে পেস্ট করুন। ফাইল বা স্ক্রিনশট দেওয়া যায় না। পুরোনো কোনো অনুশীলনে ফাইল চাওয়া হলে তার বদলে দরকারি ফলটুকু এখানে লিখুন।',
        review: 'AI দিয়ে আমার কোড দেখান', privacy: 'আপনার কোড দেখে দেওয়ার জন্য একটি AI সেবায় পাঠানো হবে (GroqCloud, সেটি না চললে Google Gemini)। পাসওয়ার্ড, API key বা গোপন কোড দেবেন না।',
        empty: 'আগে আপনার C++ সমাধান লিখুন।', tooLong: 'আপনার উত্তর ৬০০০ অক্ষরের বেশি হতে পারবে না।', reviewing: 'AI আপনার কোড দেখছে...',
        correct: 'যা ঠিক মনে হচ্ছে', issues: 'যেখানে সমস্যা থাকতে পারে', hint: 'আরও ভালো করার হিন্ট', test: 'যা দিয়ে পরীক্ষা করে দেখতে পারেন',
        reviewed: 'AI আপনার কোড দেখেছে। এটি শুধু পরামর্শ, AI কোড compile করেনি বা চালিয়ে দেখেনি।', reviewFailed: 'AI কোডটি দেখতে পারেনি: '
      },
      title: 'Value, reference ও function-এর parameter',
      intro: 'আগে ভাবুন কী আসবে, তারপর উদাহরণ দেখুন, শেষে নতুন একটি প্রশ্নের উত্তর দিন। প্রায় ১৫–২০ মিনিট লাগবে।',
      labels: { language: 'পাঠের ভাষা', think: 'আগে নিজে ভাবুন', attempt: 'আমার উত্তর মিলিয়ে দেখুন', hint: 'একটি হিন্ট দেখুন', continue: 'পাঠটি খুলুন', hintFirst: 'হিন্ট দেখার আগে নিজে একটি উত্তর দিন।', choose: 'আগে একটি উত্তর বেছে নিন।', correct: 'ঠিক হয়েছে।', retry: 'এখনো ঠিক হয়নি। কোন variable বদলাচ্ছে, এক এক ধাপ করে দেখুন। হিন্ট নিন, তারপর আবার চেষ্টা করুন।', saved: 'আপনার উত্তর ও হিন্টের হিসাব এই ব্রাউজারে সেভ হয়েছে।', unsaved: 'হিসাবটি সেভ করা যায়নি। আগের তথ্য ঠিকই আছে। এই ট্যাবে পাঠ চালিয়ে যেতে পারেন।', objectives: 'এই পাঠে যা শিখবেন', examples: 'তিনটি উদাহরণ, এক এক ধাপ করে', output: 'যা দেখানোর কথা', wrongRight: 'ভুল উপায়, আর ঠিকটা কেমন', wrong: 'যে ভুলটি অনেকে করেন', right: 'ঠিক করা কোড', mistakes: 'যেসব ভুল করবেন না', takeaways: 'মূল কথা', post: 'দেখুন কতটা বুঝেছেন: নতুন একটি প্রশ্ন', locked: 'আগে পাঠটি খুলে পড়ুন। তারপর “I have studied this lesson” চাপলে প্রশ্নটি খুলবে।', reveal: 'উত্তরটি কেন এমন, দেখুন', answer: 'উত্তরটি কেন এমন', evidence: 'আপনার শেখার হিসাব', caution: 'এই ছোট প্রশ্নগুলো শুধু আপনার অনুশীলনের হিসাব রাখে। এতে প্রমাণ হয় না যে বিষয়টি পুরো শিখে ফেলেছেন বা চাকরির জন্য তৈরি।', first: 'প্রথম উত্তর', attempts: 'কতবার চেষ্টা করেছেন', hints: 'কতবার হিন্ট নিয়েছেন', correctLabel: 'ঠিক', incorrectLabel: 'ভুল', pending: 'এখনো চেষ্টা করেননি', oldCheck: 'আগের দুই প্রশ্নের কুইজ আর অনুশীলনের জায়গা নিচে ইংরেজিতে আছে।' },
      objectives: ['Copy আর reference-এর তফাত বুঝিয়ে বলতে পারবেন।', 'কোনো function কোন variable বদলাতে পারে, এক এক ধাপ করে বের করতে পারবেন।', 'Caller-এর variable বদলাতে হলে reference parameter বেছে নিতে পারবেন।'],
      concepts: [
        { title: 'আগে variable ও copy বুঝি', text: 'int variable-এ একটি পূর্ণসংখ্যা থাকে। int copy = score; লিখলে score-এ এখন যে মান আছে, তা copy-তে চলে যায়। copy-র নিজের আলাদা জায়গা আছে। তাই পরে copy বদলালেও score আগের মতোই থাকে। = দিলে নতুন মান বসে। += এখনকার মানের সঙ্গে যোগ করে, আর -= বিয়োগ করে।' },
        { title: 'Reference মানে একই জিনিসের আরেকটি নাম', text: 'int& alias = score; লিখলে alias হয়ে যায় score-এরই আরেকটি নাম। alias দিয়ে মান বদলালে আসলে score-ই বদলায়। এখানে & মানে reference, নতুন copy নয়। Reference বানানোর সময়ই বলে দিতে হয় সেটি কার নাম। পরে সেটিকে অন্য কিছুর reference করা যায় না।' },
        { title: 'Function-এ copy বা reference পাঠানো', text: 'Function হলো একসঙ্গে রাখা কিছু নির্দেশ, যা বারবার ব্যবহার করা যায়। যেখান থেকে function-কে ডাকা হয়, তাকে বলে caller। void add(int value)-তে value হলো parameter। Caller যে মান (argument) দেয়, value পায় তার একটি copy। এই copy শুধু function-এর ভেতরে থাকে। void মানে function কোনো মান ফেরত দেয় না। void add(int& value)-তে parameter সরাসরি caller-এর variable-কেই বোঝায়। কয়েকটি parameter থাকলে মাঝে কমা দিতে হয়। ছোট input-এর জন্য copy-ই যথেষ্ট। Caller-এর জিনিস ইচ্ছে করে বদলাতে চাইলে non-const reference ব্যবহার করুন। const int& দিলে ওই reference দিয়ে মান পড়া যায়, কিন্তু বদলানো যায় না।' }
      ],
      examples: [
        { title: '১ · একটি copy, আর একই variable-এর আরেকটি নাম', output: '12 15', text: 'copy আলাদা, তাই শুধু সেটিই 15 হয়। alias আসলে score-এরই নাম, তাই alias-এ 2 যোগ করলে score 10 থেকে 12 হয়। std::cout মান দেখায়। " " একটি ফাঁকা জায়গা দেয়, আর "\\n" নতুন লাইনে যায়।' },
        { title: '২ · Function দুবার ডাকা', output: '4\n7', text: 'প্রথমবার শুধু function-এর ভেতরের copy বদলায়, তাই points 4-ই থাকে। দ্বিতীয় function-এ reference parameter আছে, তাই points 7 হয়ে যায়। Parameter-এর নাম আর caller-এর variable-এর নাম আলাদা হলেও অসুবিধা নেই।' },
        { title: '৩ · টিকিট কেনার পর কত টাকা থাকল', output: 'Balance: 70', text: 'balance হলো wallet-এর reference, আর cost পায় 30-এর একটি copy। তাই balance থেকে cost বিয়োগ করলে caller-এর wallet কমে যায়। এই ছোট উদাহরণে ধরে নেওয়া হয়েছে টিকিট কেনার মতো টাকা আছে। Input ঠিক কি না দেখা পরের বিষয়। এখানে কোনো input বা বাড়তি library লাগে না।' }
      ],
      wrongText: 'এই কোড C++-এ চলে, কিন্তু যা চাওয়া হয়েছিল তা করে না: caller-এর variable-এ point যোগ হয় না। Function শুধু copy বদলায়। তাই 15 নয়, 10 দেখায়।',
      rightText: 'Parameter-এ & যোগ করুন। এখন points হলো score-এর reference, তাই 15 দেখাবে। Function শেষ হওয়ার পর মান না বদলালে দেখুন parameter-টি copy নাকি reference।',
      mistakes: ['Copy বদলালে আসল variable-ও বদলাবে, এমন ভাবা।', 'Reference বানানো, কিন্তু সেটি কার নাম তা না বলা।', 'Reference parameter সব সময় ভালো, এমন ভাবা। এতে caller-এর মান ভুল করে বদলে যেতে পারে।'],
      takeaways: ['Copy-র মান আলাদা। Reference একই জিনিসের আরেকটি নাম।', 'কী আসবে ভাবার আগে প্রতিটি = আর parameter এক এক করে দেখুন।', 'Caller-এর মান সত্যিই বদলাতে চাইলে তবেই reference parameter ব্যবহার করুন।'],
      think: { prompt: 'এই কোড কী দেখাবে?', options: ['4', '9', '13'], hint: 'apples আর basket দুটি আলাদা int variable। দ্বিতীয় = চিহ্নের বাঁ পাশে কোন নামটি আছে?', explanation: '4 দেখাবে। basket একটি copy পেয়েছে, তাই basket-এ 9 বসালে apples বদলায় না।' },
      check: { prompt: 'একটি গেমে বোনাস দেওয়া হচ্ছে। Function-টি চলার পর কী দেখাবে?', options: ['6', '8', '2'], hint: 'Parameter-এ & আছে কি না দেখুন। Parameter-টি কি caller-এর variable-এরই নাম, নাকি আলাদা copy?', explanation: '8 দেখাবে। int& parameter caller-এর points-কেই বোঝায়। তাই 2 যোগ করলে একই variable 6 থেকে 8 হয়।' }
    },
    wrongCode: '#include <iostream>\nvoid addPoints(int points) { points += 5; }\nint main() {\n    int score = 10;\n    addPoints(score);\n    std::cout << score << "\\n";\n}',
    rightCode: '#include <iostream>\nvoid addPoints(int& points) { points += 5; }\nint main() {\n    int score = 10;\n    addPoints(score);\n    std::cout << score << "\\n";\n}'
  }
};
if (typeof module !== 'undefined' && module.exports) module.exports = CPP_BILINGUAL_LESSONS;
