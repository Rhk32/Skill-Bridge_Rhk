// Lessons of the ai-ml sector. Format: careers/sector-lessons.js.
SectorLessons.add('ai-ml', {
    'maths-and-tools': [
        { id: 'vectors-matrices', title: ['Vectors and matrices without fear', 'ভয় ছাড়া vector ও matrix'], min: 25,
            idea: [['A flat with 80 square metres, 3 rooms and 5 km to the centre is the list [80, 3, 5]. That is a vector. Many flats under each other are a matrix. Most models do one thing with it: multiply each number by a weight and add up.', 'ধরুন একটি ফ্ল্যাট ৮০ বর্গমিটারের, তাতে ৩টি ঘর, আর শহরের কেন্দ্র ৫ কিলোমিটার দূরে। এই তিনটি সংখ্যা পরপর লিখলে হয় [80, 3, 5], আর একেই বলে vector। অনেক ফ্ল্যাটের এমন সারি নিচে নিচে সাজালে হয় একটি matrix। বেশির ভাগ মডেল এগুলো নিয়ে একটাই কাজ করে: প্রতিটি সংখ্যাকে একটি weight দিয়ে গুণ করে, তারপর সব যোগ করে।'],
                ['This multiply and add is the dot product. For all flats at once it is a matrix times a vector. The rule for sizes saves hours: (rows, 3) times (3) works, (rows, 3) times (4) does not. When a program fails, print the shapes first.', 'এই গুণ করে যোগ করার নাম dot product। সব ফ্ল্যাটের হিসাব একসঙ্গে করলে সেটি হয় matrix আর vector-এর গুণ। মাপের একটি নিয়ম মনে রাখলে অনেক সময় বাঁচবে: (সারি, 3) আর (3) গুণ করা যায়, কিন্তু (সারি, 3) আর (4) গুণ করা যায় না। তাই প্রোগ্রামে ভুল এলে সবার আগে shape-গুলো প্রিন্ট করে দেখুন।']],
            example: { code: `import numpy as np
X = np.array([[80, 3, 5],
              [50, 2, 1]])          # shape (2, 3)
w = np.array([1.0, 10.0, -2.0])     # shape (3,)
b = 20

print(X @ w + b)      # [120.  88.]

by hand: 80*1 + 3*10 + 5*(-2) + 20 = 120`, note: ['Do one row by hand each time you meet a new formula. After that trust NumPy.', 'নতুন কোনো সূত্র পেলে একটি সারি নিজের হাতে হিসাব করে দেখুন। মিলে গেলে তারপর NumPy-র ওপর ভরসা করুন।'] },
            mistakes: [['X * w instead of X @ w. The first only multiplies place by place and does not add.', 'X @ w-এর জায়গায় X * w লেখা। দ্বিতীয়টি শুধু জায়গায় জায়গায় গুণ করে, যোগ করে না।'], ['Learning all of linear algebra before the first model.', 'প্রথম মডেল বানানোর আগেই পুরো linear algebra শিখে ফেলতে চাওয়া।']],
            task: ['Invent four flats and weights. Calculate all prices by hand and then with one line of NumPy.', 'চারটি ফ্ল্যাট আর কিছু weight ভেবে নিন। আগে সব দাম হাতে বের করুন, তারপর NumPy-র এক লাইনে মিলিয়ে দেখুন।'], link: 'cs229',
            quiz: [{ q: ['[2, 3] and [4, 1]: the dot product?', '[2, 3] আর [4, 1]: dot product কত?'], right: '11', wrong: ['10', '[8, 3]'], why: ['2 × 4 + 3 × 1.', '২ × ৪ + ৩ × ১।'] },
                { q: ['X has shape (100, 5). Which weight vector fits?', 'X-এর shape (100, 5)। কোন weight-এর সঙ্গে গুণ করা যাবে?'], right: '(5,)', wrong: ['(100,)', '(6,)'], why: ['One weight per feature.', 'প্রতি ফিচারে একটি weight।'] }] },
        { id: 'slope-idea', title: ['The slope: which way is down?', 'ঢাল: নিচে কোন দিকে?'], min: 20,
            idea: [['You stand on a hill in fog and want to go down. You feel with your foot where it falls and take a step there. Training is the same: the height is the error, and the slope says for each weight in which direction the error falls.', 'ধরুন কুয়াশার মধ্যে পাহাড়ে দাঁড়িয়ে আছেন, নিচে নামতে চান, কিন্তু কিছু দেখা যাচ্ছে না। তখন পা দিয়ে বুঝে নেন কোন দিকটা ঢালু, আর সেদিকে এক পা এগোন। মডেল শেখানোও ঠিক এমন। পাহাড়ের উচ্চতা হলো ভুলের পরিমাণ, আর ঢাল বলে দেয় প্রতিটি weight কোন দিকে সরালে ভুল কমবে।'],
                ['You do not need to know all rules of calculus. You can measure a slope: change the number a tiny bit and see how much the result changes. If the slope is positive, make the weight smaller. If it is negative, larger. Near zero you are at the bottom, or on a flat place.', 'এর জন্য calculus-এর সব নিয়ম জানতে হবে না। ঢাল মেপেই বের করা যায়: সংখ্যাটি একটুখানি বদলান, আর দেখুন ফল কতটা বদলাল। ঢাল ধনাত্মক হলে weight কমান, ঋণাত্মক হলে বাড়ান। ঢাল শূন্যের কাছাকাছি হলে হয় আপনি একদম নিচে পৌঁছে গেছেন, নয়তো সমতল কোনো জায়গায় আছেন।']],
            example: { code: `def error(w):
    return (3 * w - 12) ** 2        # best at w = 4

def slope(f, w, h=1e-5):
    return (f(w + h) - f(w - h)) / (2 * h)

print(slope(error, 2))    # about -36   -> make w larger
print(slope(error, 5))    # about  18   -> make w smaller
print(slope(error, 4))    # about   0   -> at the bottom`, note: ['With this trick you can also check whether a formula you derived is right.', 'নিজে হাতে বের করা সূত্র ঠিক হয়েছে কি না, তা-ও এই কৌশলে মিলিয়ে দেখা যায়।'] },
            mistakes: [['Going up the slope: w + instead of w −.', 'ঢাল বেয়ে ওপরে ওঠা: w − এর বদলে w +।'], ['Thinking slope zero always means the best place.', 'ঢাল শূন্য মানেই সেরা জায়গা ভাবা।']],
            task: ['Draw the error for w from 0 to 8. Mark the three points and their slopes.', 'w-এর মান ০ থেকে ৮ পর্যন্ত নিয়ে ভুলের একটি ছবি আঁকুন। ছবিতে তিনটি বিন্দু আর তাদের ঢাল দেখান।'], link: 'mlcc',
            quiz: [{ q: ['The slope is −8. What do you do with the weight?', 'ঢাল −৮। Weight কী করবেন?'], right: ['Make it larger', 'বাড়াব'], wrong: [['Make it smaller', 'কমাব'], ['Leave it', 'রেখে দেব']], why: ['The error falls to the right.', 'ডান দিকে গেলে ভুল কমে।'] },
                { q: ['What does a very steep slope mean?', 'খুব খাড়া ঢাল মানে কী?'], right: ['This weight changes the error strongly', 'এই weight ভুলকে অনেক বদলায়'], wrong: [['The model is finished', 'মডেল শেষ'], ['The data is empty', 'ডেটা খালি']], why: ['A small step has a large effect.', 'ছোট এক পায়েও বড় ফল।'] }] },
        { id: 'look-first', title: ['Look at the numbers before any model', 'মডেলের আগে সংখ্যা দেখুন'], min: 25,
            idea: [['Print for each column: smallest, largest, mean, spread, number of gaps. An age of −1, a price of 999999, a "country" column with 40 spellings: a model does not complain, it quietly learns the nonsense. One hour here is worth more than a week of tuning.', 'প্রতিটি কলামের সবচেয়ে ছোট মান, সবচেয়ে বড় মান, গড়, ছড়ানো কতটা, আর কয়টি ঘর খালি, প্রিন্ট করে দেখুন। বয়স −১, দাম 999999, বা একই দেশের নাম ৪০ রকম বানানে, এমন জিনিস থাকবেই। মডেল এ নিয়ে অভিযোগ করে না, চুপচাপ ভুলটাই শিখে নেয়। তাই এখানে এক ঘণ্টা দেওয়া এক সপ্তাহের tuning-এর চেয়েও বেশি কাজের।'],
                ['Then look at the label. How often is it yes? 3 percent yes needs other numbers than half and half. And read 30 examples with your own eyes, wrong labels included. If you cannot tell which answer is right, the model cannot learn it either.', 'এরপর label দেখুন। কত ভাগ “হ্যাঁ”? মাত্র ৩ শতাংশ “হ্যাঁ” হলে যেভাবে মাপতে হবে, আধাআধি হলে সেভাবে নয়। আর ৩০টি উদাহরণ নিজের চোখে পড়ে দেখুন, কিছু label ভুলও পাবেন। কোন উত্তরটি ঠিক, তা আপনি নিজেই বুঝতে না পারলে মডেলও শিখতে পারবে না।']],
            example: { code: `import pandas as pd
df = pd.read_csv("patients.csv")
print(df.describe().T[["count", "min", "mean", "std", "max"]])
print(df["sick"].value_counts(normalize=True))
df.sample(30, random_state=1)

          count   min   mean   std    max
age         980    -1   41.2  18.9    204      <- two impossible values
pulse       760    48   77.0  11.0    131      <- 240 are missing
sick  0  0.97   1  0.03`, note: ['Why are 240 pulses missing? Perhaps they were only measured for people who looked ill.', '২৪০টি pulse খালি কেন? হয়তো শুধু যাঁদের অসুস্থ মনে হয়েছে, তাঁদেরই মাপা হয়েছে।'] },
            mistakes: [['Going to the model at once because it is more fun.', 'মজা বেশি বলে সোজা মডেলে যাওয়া।'], ['Filling gaps without asking why they are there.', 'কেন ফাঁক, না ভেবেই ভরে দেওয়া।']],
            task: ['Take a public data set. Write ten things that surprise you before you train anything.', 'সবার জন্য খোলা একটি ডেটা সেট নিন। মডেলে হাত দেওয়ার আগে অবাক করার মতো দশটি জিনিস খুঁজে লিখুন।'], link: 'kpandas',
            quiz: [{ q: ['Largest age is 204. You', 'সবচেয়ে বড় বয়স ২০৪। আপনি'], right: ['find out where it comes from', 'কোথা থেকে এল খুঁজবেন'], wrong: [['train quickly', 'দ্রুত train করবেন'], ['multiply all by two', 'সব দ্বিগুণ করবেন']], why: ['It may be one error of many.', 'এমন ভুল আরও থাকতে পারে।'] },
                { q: ['Only 3 percent are yes. "Always no" is right in', 'মাত্র ৩ শতাংশ “হ্যাঁ”। মডেল সব সময় “না” বললে কত ভাগ ঠিক হবে?'], right: '97 %', wrong: ['3 %', '50 %'], why: ['So accuracy alone says little.', 'তাই শুধু accuracy প্রায় কিছু বলে না।'] }] },
        { id: 'sklearn-pattern', title: ['fit, predict: the pattern of scikit-learn', 'fit, predict: scikit-learn-এর ছাঁচ'], min: 25,
            idea: [['Nearly every classic model works with the same words: make it, fit it on training data, predict for new data, score. So you can exchange a model in one line. Learn the pattern once, not twenty libraries.', 'প্রায় সব পুরোনো ধাঁচের মডেল একই কয়েকটি শব্দে চলে: মডেলটি বানান, ট্রেনিং ডেটা দিয়ে fit করুন, নতুন ডেটার জন্য predict করুন, তারপর score দেখুন। তাই এক লাইন বদলালেই অন্য মডেল ব্যবহার করা যায়। বিশটি library আলাদা করে শেখার দরকার নেই, এই ছাঁচটি একবার শিখলেই হলো।'],
                ['Put preparation and model into one Pipeline. It fills gaps, turns words into columns (one-hot) and scales numbers, and learns all this only from the training part. This prevents the commonest hidden mistake. A fixed random_state makes your result repeatable.', 'ডেটা তৈরি করার কাজ আর মডেল, দুটোই একটি Pipeline-এ রাখুন। এটি খালি ঘর পূরণ করে, শব্দকে কলামে বদলায় (one-hot), সংখ্যাগুলোকে একই মাপে আনে, আর এসব শেখে শুধু ট্রেনিং অংশ থেকে। এতে সবচেয়ে চেনা লুকানো ভুলটি আর হয় না। আর random_state ঠিক করে দিলে প্রতিবার একই ফল পাবেন।']],
            example: { code: `from sklearn.compose import make_column_transformer
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

prep = make_column_transformer(
    (make_pipeline(SimpleImputer(strategy="median"), StandardScaler()), ["age", "pulse"]),
    (OneHotEncoder(handle_unknown="ignore"), ["city"]))
model = make_pipeline(prep, LogisticRegression())

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=7)
model.fit(X_train, y_train)
print(model.predict_proba(X_test)[:3, 1])`, note: ['City becomes one column per city with 0 or 1. The numbers 1, 2, 3 would pretend an order.', 'City কলামটি ভেঙে প্রতিটি শহরের জন্য একটি কলাম হয়, যার মান ০ বা ১। শহরগুলোকে ১, ২, ৩ দিলে মনে হতো তাদের মধ্যে ছোট-বড় আছে, যা সত্যি নয়।'] },
            mistakes: [['fit_transform on all data before the split.', 'ভাগ করার আগে সব ডেটাতে fit_transform।'], ['Calling fit again on the test data.', 'Test data-তে আবার fit করা।']],
            task: ['Train with this pattern, then replace the model by a RandomForestClassifier. How many lines changed?', 'এই ছাঁচে একটি মডেল বানান, তারপর সেটি বদলে RandomForestClassifier বসান। কয়টি লাইন বদলাতে হলো?'], link: 'inria',
            quiz: [{ q: ['On which data do you call fit?', 'fit কোন ডেটাতে?'], right: ['Training data', 'Training data'], wrong: [['Test data', 'Test data'], ['All data', 'সব ডেটা']], why: ['The rest must stay unknown.', 'বাকিটা অজানা থাকতে হবে।'] },
                { q: ['How do you give "city" to a linear model?', 'Linear model-কে “city” কীভাবে দেবেন?'], right: 'one-hot', wrong: ['1, 2, 3, 4', ['Not at all', 'দেওয়াই যায় না']], why: ['Cities have no order.', 'শহরের কোনো ক্রম নেই।'] }] }
    ],
    'data-and-leakage': [
        { id: 'frame-problem', title: ['Turn a wish into a prediction', 'চাওয়াকে prediction বানান'], min: 20,
            idea: [['"Use AI for our school" is a wish. "In week 4, predict which students will probably stop coming before week 8, so that a teacher calls the ten most likely" is a problem you can solve. It has features, a label, a moment and an action.', '“আমাদের স্কুলের জন্য AI ব্যবহার করব”, এটি একটি ইচ্ছা। “চতুর্থ সপ্তাহেই আন্দাজ করব কোন শিক্ষার্থীরা অষ্টম সপ্তাহের আগে আসা বন্ধ করতে পারে, যেন একজন শিক্ষক সবচেয়ে ঝুঁকিতে থাকা দশজনকে ফোন করতে পারেন”, এটি একটি সমস্যা, যার সমাধান করা যায়। এখানে ফিচার আছে, label আছে, সময় ঠিক করা আছে, আর ফল দেখে কী করা হবে তা-ও বলা আছে।'],
                ['Ask also whether you need learning at all. If a rule such as "missed three days" does it, take the rule: it is free and everybody understands it. Learning pays when there are many examples, many small hints and a mistake is not a catastrophe.', 'এটাও ভাবুন, মডেল কি আসলেই লাগবে? “পরপর তিন দিন আসেনি” এমন একটি নিয়মেই কাজ হলে সেটিই নিন, কারণ তাতে খরচ নেই আর সবাই বোঝেন। মডেল তখনই কাজে লাগে, যখন উদাহরণ অনেক, ছোট ছোট ইঙ্গিত অনেক, আর মাঝেমধ্যে ভুল হলে বড় বিপদ হয় না।']],
            example: { code: `Who acts?     class teacher, every Monday of week 4
Predict       stops before week 8: yes or no
Features      days present, homework, distance, marks so far
Not allowed   final mark, date of leaving, "reason for leaving"
Action        phone call to the 10 with the highest score
If wrong      one friendly call too many         -> acceptable
Rule today    "3 days missing"  finds 22 of 40`, note: ['The last line is the number that your model has to beat.', 'শেষ লাইনের সংখ্যাটির চেয়ে ভালো করাই আপনার মডেলের কাজ।'] },
            mistakes: [['A prediction on which nobody acts.', 'এমন জিনিস আন্দাজ করা, যা জেনে কেউ কিছু করবেন না।'], ['A label that only looks like the goal, such as clicks for satisfaction.', 'যা চাই তার বদলে শুধু দেখতে কাছাকাছি এমন label নেওয়া, যেমন সন্তুষ্টি মাপতে গিয়ে ক্লিক গোনা।']],
            task: ['Frame three problems of your surroundings in these seven lines. For which one is a rule enough?', 'আপনার আশপাশের তিনটি সমস্যা এই সাত লাইনে লিখুন। কোনটিতে মডেল ছাড়া শুধু নিয়মেই কাজ চলে?'], link: 'mlcc',
            quiz: [{ q: ['What is the label here?', 'এখানে label কোনটি?'], right: ['Stops before week 8', 'অষ্টম সপ্তাহের আগে বন্ধ করে'], wrong: [['Days present', 'কত দিন এসেছে'], ['Distance', 'দূরত্ব']], why: ['It is what you want to know.', 'আপনি এটিই জানতে চান।'] },
                { q: ['A simple rule already does the job. You', 'সহজ নিয়মেই কাজ হয়। আপনি'], right: ['use the rule', 'নিয়মটিই নেবেন'], wrong: [['build a deep network', 'গভীর নেটওয়ার্ক বানাবেন'], ['collect a year of data', 'এক বছর ডেটা জমাবেন']], why: ['It is cheap and easy to explain.', 'সস্তা আর সহজে বোঝানো যায়।'] }] },
        { id: 'moment-leakage', title: ['The answer hidden in the question', 'প্রশ্নের ভেতরেই উত্তর'], min: 25,
            idea: [['Your model has 99 percent. Do not celebrate, search. Often a column contains the answer: "date of leaving" is only filled for those who left. In real use this column is empty, and the model is worthless. This is leakage.', 'মডেলের স্কোর এল ৯৯ শতাংশ। খুশি না হয়ে আগে কারণ খুঁজুন। প্রায়ই দেখা যায় কোনো একটি কলামের ভেতরেই উত্তরটি লেখা আছে। যেমন “ছেড়ে যাওয়ার তারিখ” ঘরটি শুধু যাঁরা চলে গেছেন তাঁদের বেলাতেই ভরা থাকে। বাস্তবে আন্দাজ করার সময় এই ঘর খালি থাকবে, আর মডেল কোনো কাজেই আসবে না। একে বলে leakage।'],
                ['The cure is one question for each column: did I already know this at the moment of the prediction? Leakage also comes by the back door: the same patient in training and test, scaling before the split, a random split of data in time. If one feature is far stronger than all others, look at it first.', 'এর ওষুধ হলো প্রতিটি কলামের জন্য একটি প্রশ্ন: আন্দাজ করার মুহূর্তে কি আমি এটা জানতাম? Leakage পেছনের দরজা দিয়েও আসে। যেমন একই রোগী ট্রেনিং আর test দুই জায়গাতেই থাকলে, ভাগ করার আগেই scale করলে, বা সময় ধরে সাজানো ডেটা এলোমেলো করে ভাগ করলে। কোনো একটি ফিচার বাকি সবগুলোর চেয়ে অনেক বেশি শক্তিশালী হলে আগে সেটিকেই সন্দেহ করুন।']],
            example: { code: `Moment: Monday of week 4

attendance weeks 1 to 3       known         ok
average of all 12 weeks       weeks 4-12!   leak
number of reminder letters    sent later    leak
distance to school            known         ok
status = "inactive"           set afterwards leak

all columns       accuracy 0.99
without leaks     accuracy 0.81     <- the honest number`, note: ['0.81 is worse on paper and the only one that works on Monday.', '০.৮১ দেখতে কম, কিন্তু সোমবার সকালে সত্যিকারের কাজে লাগে শুধু এই মডেলটিই।'] },
            mistakes: [['Being glad about a perfect score.', 'নিখুঁত স্কোর দেখে খুশি হওয়া।'], ['Photos of the same person in both parts.', 'একই মানুষের ছবি দুই অংশেই থাকা।']],
            task: ['Do the lab. Then write behind each column of your own table when it becomes known.', 'ল্যাবটি করুন। তারপর নিজের টেবিলের প্রতিটি কলামের পাশে লিখুন, তথ্যটি কখন জানা যায়।'], link: 'pitfalls',
            quiz: [{ q: ['Predict illness. Which feature leaks?', 'অসুখ predict করবেন। কোন ফিচারে leak?'], right: ['Medicine given for it', 'এর জন্য দেওয়া ওষুধ'], wrong: [['Age', 'বয়স'], ['Temperature on arrival', 'আসার সময়ের তাপমাত্রা']], why: ['It is given after the diagnosis.', 'রোগ ধরা পড়ার পরেই ওষুধ দেওয়া হয়।'] },
                { q: ['10 pictures of each patient. How do you split?', 'একেকজন রোগীর ১০টি করে ছবি আছে। ডেটা কীভাবে ভাগ করবেন?'], right: ['By patient', 'রোগী ধরে'], wrong: [['By picture at random', 'ছবি ধরে এলোমেলো'], ['By file size', 'ফাইলের মাপ ধরে']], why: ['Else the model recognises the person.', 'না হলে মডেল মানুষটিকেই চিনে ফেলে।'] }] },
        { id: 'three-parts', title: ['Train, validation, test', 'তিন ভাগ: train, validation, test'], min: 20,
            idea: [['Practice questions, a trial exam and the real exam. With the training part the model learns. With the validation part you choose: which model, which settings. The test part you open once at the end. If you look ten times and choose each time, it has become a trial exam.', 'ব্যাপারটা অনুশীলনের প্রশ্ন, মডেল টেস্ট আর আসল পরীক্ষার মতো। Training অংশ থেকে মডেল শেখে। Validation অংশ দেখে আপনি ঠিক করেন কোন মডেল আর কোন সেটিং নেবেন। আর test অংশটি খুলবেন একবারই, একেবারে শেষে। দশবার খুলে প্রতিবার সেটি দেখে মডেল বাছলে, সেটি আর আসল পরীক্ষা থাকে না।'],
                ['Often 70, 15 and 15 percent. With millions of rows 1 percent is enough for a test. Use stratify when yes is rare. And if the model will work in the future, cut by time: learn from January to October, choose in November, test in December.', 'সাধারণত ৭০, ১৫ আর ১৫ শতাংশ করে ভাগ করা হয়। লাখ লাখ সারি থাকলে test-এর জন্য ১ শতাংশই যথেষ্ট। “হ্যাঁ” খুব কম হলে stratify ব্যবহার করুন, যেন সব ভাগে তা সমান হারে থাকে। আর মডেল যদি ভবিষ্যতের জন্য হয়, তাহলে সময় ধরে ভাগ করুন: জানুয়ারি থেকে অক্টোবর দিয়ে শেখান, নভেম্বর দেখে বাছুন, আর ডিসেম্বরে পরীক্ষা করুন।']],
            example: { code: `train = df[df.day <  "2026-11-01"]
valid = df[(df.day >= "2026-11-01") & (df.day < "2026-12-01")]
test  = df[df.day >= "2026-12-01"]

                 valid   test
baseline         0.71
logistic         0.80
forest, depth 8  0.83    0.81     <- opened once, reported
forest, depth 30 0.79`, note: ['The test is usually a little lower. If it is much lower, look for a reason before you go on.', 'Test-এর স্কোর সাধারণত একটু কম হয়। কিন্তু অনেক কম হলে সামনে এগোনোর আগে কারণটা খুঁজে বের করুন।'] },
            mistakes: [['Reporting the best validation number as the result.', 'সবচেয়ে ভালো validation স্কোরটিকেই চূড়ান্ত ফল বলে জানানো।'], ['Random split for a forecast.', 'ভবিষ্যৎ বলার কাজে এলোমেলো ভাগ।']],
            task: ['Split one table once at random and once by time. How different are the scores, and why?', 'একই টেবিল একবার এলোমেলো করে, আরেকবার সময় ধরে ভাগ করুন। দুই স্কোরে কত তফাত, আর কেন?'], link: 'mlcc',
            quiz: [{ q: ['With which part do you choose the settings?', 'সেটিং বাছবেন কোন অংশে?'], right: 'Validation', wrong: ['Test', ['All together', 'সব একসঙ্গে']], why: ['The test must stay new.', 'Test নতুন থাকতে হবে।'] },
                { q: ['Forecast of next month\'s sales. The split?', 'আগামী মাসের বিক্রির forecast। ভাগ?'], right: ['By time', 'সময় ধরে'], wrong: [['At random', 'এলোমেলো'], ['By shop name', 'দোকানের নাম ধরে']], why: ['In life you do not know the future either.', 'বাস্তবেও তো ভবিষ্যৎ জানা থাকে না।'] }] },
        { id: 'baseline-first', title: ['Beat the simplest rule first', 'আগে সবচেয়ে সহজ নিয়মকে হারান'], min: 15,
            idea: [['"Our model is 95 percent right" says nothing until you know what a stupid rule reaches. For yes or no: always the more frequent answer. For a number: the mean, or for a series the value of yesterday or of last week. These are written in a minute.', '“আমাদের মডেল ৯৫ শতাংশ ঠিক”, এ কথা শুনে কিছুই বোঝা যায় না, যতক্ষণ না জানা যায় একদম সাদামাটা একটি নিয়ম কতটা ঠিক। হ্যাঁ-না প্রশ্নে সেই নিয়ম হলো যেটি বেশি আসে সব সময় সেটিই বলা। সংখ্যার বেলায় সব সময় গড় বলা, আর সময় ধরে আসা ডেটায় গতকালের বা গত সপ্তাহের মানটাই বলা। এক মিনিটেই এগুলো লেখা যায়।'],
                ['Many proud models lose against "same as last Monday". Better to know that on the first day. The baseline also tests your whole path: loading, splitting, scoring. And it shows how much there is to win, and if it is worth the work.', 'অনেক বড়সড় মডেলও “গত সোমবার যা ছিল আজও তা-ই” নিয়মের কাছে হেরে যায়। সেটা প্রথম দিনেই জেনে যাওয়া ভালো। Baseline বানালে আপনার পুরো পথটাও পরীক্ষা হয়ে যায়: ডেটা আনা, ভাগ করা, স্কোর বের করা। আর বোঝা যায় মডেল দিয়ে কতটা উন্নতি সম্ভব, কষ্টটা আদৌ পোষাবে কি না।']],
            example: { code: `from sklearn.dummy import DummyClassifier
dummy = DummyClassifier(strategy="most_frequent").fit(X_train, y_train)
print(dummy.score(X_valid, y_valid))            # 0.95

Sales of tomorrow, average error in pieces
  always the mean           38
  same as yesterday         29
  same day last week        17      <- strong!
  our first model           19      <- not good enough yet
  our model + last week     13`, note: ['The strong rule became a feature of the model. That is a very common way to improve.', 'ভালো নিয়মটিই পরে মডেলের একটি ফিচার হয়ে গেল। মডেল এভাবেই প্রায়ই ভালো হয়।'] },
            mistakes: [['Hiding the baseline from the report.', 'রিপোর্টে baseline-এর কথা না লেখা।'], ['Comparing with a baseline measured on other data.', 'আলাদা ডেটায় মাপা baseline-এর সঙ্গে তুলনা করা।']],
            task: ['Write two stupid rules for your problem and measure them. Only then train.', 'আপনার সমস্যার জন্য দুটি সাদামাটা নিয়ম লিখে আগে সেগুলোর স্কোর মাপুন। মডেল বানাবেন তারপর।'], link: 'kintro',
            quiz: [{ q: ['95 percent are "no". A model with 95 percent accuracy is', '৯৫ শতাংশ উত্তরই “না”। আপনার মডেলের accuracy-ও ৯৫ শতাংশ। তাহলে মডেলটি'], right: ['no better than always "no"', '“সব সময় না”-এর চেয়ে ভালো নয়'], wrong: [['very good', 'খুব ভালো'], ['perfect', 'নিখুঁত']], why: ['The rule reaches the same.', 'নিয়মটিও একই পায়।'] },
                { q: ['A good baseline for bread sales on Friday?', 'শুক্রবার রুটি বিক্রির ভালো baseline?'], right: ['Last Friday', 'গত শুক্রবার'], wrong: [['Always 0', 'সব সময় ০'], ['A random number', 'এলোমেলো সংখ্যা']], why: ['Weekdays repeat.', 'সপ্তাহের দিনগুলো ঘুরে আসে।'] }] }
    ],
    'linear-models': [
        { id: 'linear-regression', title: ['A line through the cloud', 'বিন্দুর মেঘে একটি রেখা'], min: 25,
            idea: [['Linear regression draws the line that lies best between the points: price = 0.9 × size + 15. A weight tells you how much the answer changes when this feature grows by one and all others stay. That is why this model is still loved: you can read it.', 'Linear regression বিন্দুগুলোর মাঝ দিয়ে সবচেয়ে মানানসই একটি সরলরেখা টানে। যেমন: দাম = 0.9 × মাপ + 15। Weight বলে দেয় বাকি সব একই রেখে এই ফিচারটি এক বাড়ালে উত্তর কতটা বদলাবে। মডেলটি কী ভাবছে তা এভাবে পড়ে বোঝা যায় বলেই এটি আজও সবার প্রিয়।'],
                ['It only knows straight lines. If the world bends, give it bent features, such as size squared or the logarithm. Do not trust it far outside your data: the line says that a flat of 0 square metres costs 15. And a weight is not a cause.', 'তবে এটি শুধু সোজা রেখাই চেনে। সম্পর্কটা বাঁকা হলে ফিচারটিকেও বাঁকিয়ে দিন, যেমন মাপের বর্গ বা logarithm। আপনার ডেটার অনেক বাইরের কিছুতে একে বিশ্বাস করবেন না। যেমন এই রেখা বলছে ০ বর্গমিটারের ফ্ল্যাটেরও দাম ১৫! আর মনে রাখুন, weight বড় মানেই যে সেটি দাম বাড়ার কারণ, তা নয়।']],
            example: { code: `from sklearn.linear_model import LinearRegression
size  = [[30], [50], [70], [90]]
price = [42, 60, 78, 96]              # in lakh, made-up

m = LinearRegression().fit(size, price)
print(m.coef_, m.intercept_)          # [0.9] 15.0
print(m.predict([[60]]))              # [69.]
print(m.predict([[1000]]))            # [915.]  do not believe this`, note: ['60 lies between the examples, 1000 far outside.', '৬০ উদাহরণগুলোর মাঝে, ১০০০ অনেক বাইরে।'] },
            mistakes: [['Comparing weights of features with different units.', 'আলাদা একক-এর ফিচারের weight মেলানো।'], ['Two features that say the same, such as size in metres and in feet. Their weights then become wild.', 'একই কথা বলে এমন দুটি ফিচার রাখা, যেমন মিটারে মাপ আর ফুটে মাপ। তখন weight-গুলোর আর কোনো মানে থাকে না।']],
            task: ['Collect ten prices of used phones with age. Fit a line. What does the weight say in one sentence?', 'পুরোনো দশটি ফোনের বয়স আর দাম নিয়ে একটি রেখা টানুন। এক বাক্যে বলুন, weight-টি থেকে কী বোঝা যায়?'], link: 'mlspec',
            quiz: [{ q: ['price = 2 × size + 10. Size 20?', 'দাম = ২ × মাপ + ১০। মাপ ২০ হলে?'], right: '50', wrong: ['40', '32'], why: ['2 × 20 + 10.', '২ × ২০ + ১০।'] },
                { q: ['What does the weight 2 mean?', 'Weight ২ মানে কী?'], right: ['One more in size adds 2 to the price', 'মাপ এক বাড়লে দাম ২ বাড়ে'], wrong: [['The price is 2', 'দাম ২'], ['2 examples', '২টি উদাহরণ']], why: ['With everything else unchanged.', 'বাকি সব একই থাকলে।'] }] },
        { id: 'loss-functions', title: ['How wrong is the model?', 'মডেল কতটা ভুল?'], min: 20,
            idea: [['The model needs one number to make smaller: the loss. For numbers take the mean of the squared errors (MSE). A mistake of 10 counts a hundred times a mistake of 1, so it fears large errors. The mean absolute error (MAE) counts them simply and is not pulled by one crazy value.', 'মডেলের এমন একটি সংখ্যা দরকার, যেটি সে কমাতে চাইবে। একে বলে loss। উত্তর যখন সংখ্যা, তখন ভুলগুলোর বর্গ করে গড় নেওয়া হয় (MSE)। এতে ১০-এর একটি ভুলকে ১-এর ভুলের চেয়ে একশ গুণ বড় ধরা হয়, তাই মডেল বড় ভুলকে ভয় পায়। বর্গ না করে শুধু ভুলের পরিমাণের গড় নিলে হয় MAE। একটি-দুটি অদ্ভুত মান একে খুব একটা টানতে পারে না।'],
                ['For yes or no there is log loss: being surely wrong is punished very hard. Saying 0.99 and being wrong costs far more than 0.6 and being wrong. The loss is for the machine. For people report something they can feel: "on average 6 minutes off".', 'হ্যাঁ-না প্রশ্নের জন্য আছে log loss। এতে নিশ্চিত হয়ে ভুল বললে শাস্তি খুব বেশি: ০.৬ বলে ভুল হওয়ার চেয়ে ০.৯৯ বলে ভুল হওয়ার দাম অনেক বেশি। তবে loss হলো মেশিনের জন্য। মানুষকে বলুন এমন কিছু, যা তাঁরা বুঝতে পারেন, যেমন “গড়ে ৬ মিনিট এদিক-ওদিক হয়”।']],
            example: { code: `true      10   20   30
model A   12   18   33     errors 2, 2, 3
model B   10   20   37     errors 0, 0, 7

        MAE     MSE
A       2.33    5.67
B       2.33    16.33     the same mean error, but one large miss

log loss when the truth is yes
said 0.9 -> 0.11      said 0.6 -> 0.51      said 0.01 -> 4.61`, note: ['For an ambulance B is worse. For the length of a film it may not matter.', 'অ্যাম্বুলেন্স কখন পৌঁছাবে, সেখানে B-এর মতো ভুল খুব খারাপ। সিনেমা কত লম্বা, সেখানে হয়তো তেমন কিছু যায় আসে না।'] },
            mistakes: [['Telling the customer "MSE is 5.67".', 'গ্রাহককে “MSE ৫.৬৭” বলা।'], ['MSE with a few wrong giant values in the data.', 'ডেটাতে ভুল করে ঢোকা কয়েকটি বিশাল মান রেখেই MSE ব্যবহার করা।']],
            task: ['Calculate MAE and MSE by hand for five predictions of your own. Change one value into a giant and compare.', 'নিজের পাঁচটি আন্দাজের MAE আর MSE হাতে বের করুন। তারপর একটি মান খুব বড় করে দিয়ে দেখুন কোনটি বেশি বদলায়।'], link: 'mlcc',
            quiz: [{ q: ['Errors 1 and 3. MSE?', 'ভুল ১ আর ৩। MSE কত?'], right: '5', wrong: ['2', '4'], why: ['(1 + 9) / 2.', '(১ + ৯) / ২।'] },
                { q: ['Which loss is pulled strongly by one giant value?', 'একটি বিশাল মান কোন loss-কে বেশি টানে?'], right: 'MSE', wrong: ['MAE', ['Neither', 'কোনোটিই না']], why: ['It is squared.', 'কারণ বর্গ করা হয়।'] }] },
        { id: 'learning-rate', title: ['The size of the step', 'এক পা কত বড়?'], min: 25,
            idea: [['New weight = old weight − learning rate × slope. If the rate is too small, it takes for ever. If it is too large, you jump over the valley, land higher on the other side, and the loss explodes. The curve of the loss tells you which it is.', 'নতুন weight = পুরোনো weight − learning rate × ঢাল। এই learning rate মানে আপনি কত বড় পা ফেলছেন। পা খুব ছোট হলে পৌঁছাতে অনেক সময় লাগবে। খুব বড় হলে উপত্যকা ডিঙিয়ে ওপারের আরও উঁচু জায়গায় গিয়ে পড়বেন, আর loss হু হু করে বাড়বে। Loss-এর রেখাটি দেখলেই বোঝা যায় কোনটি হচ্ছে।'],
                ['Try 0.1, 0.01, 0.001, each ten times smaller, and look at the curves. Usually one does not take all data for a step but a small batch: quicker, with a bit of wobble. One round through all data is an epoch. Scaled features make the valley round, and the walk short.', '০.১, ০.০১, ০.০০১, এভাবে দশ গুণ করে কমিয়ে চেষ্টা করুন আর রেখাগুলো দেখুন। প্রতি পায়ে সাধারণত পুরো ডেটা না নিয়ে ছোট একটি ভাগ নেওয়া হয়, যাকে বলে batch। এতে পথটা একটু কাঁপে, কিন্তু কাজ দ্রুত হয়। পুরো ডেটা একবার ঘুরে এলে হয় এক epoch। আর ফিচারগুলো একই মাপে আনলে উপত্যকাটি গোল হয়, তাই পথও ছোট হয়ে যায়।']],
            example: { code: `w = 0.0                       # error (3w - 12)^2, best at 4
for step in range(5):
    slope = 2 * (3 * w - 12) * 3
    w -= rate * slope

rate 0.001   0.07  0.14  0.21  0.28  0.35      too slow
rate 0.05    3.60  3.96  4.00  4.00  4.00      good
rate 0.12    8.64 -1.38 10.24 -3.24 12.40      flies away

loss: falls slowly        -> larger rate
      falls, then flat    -> done, or a smaller rate
      nan or ever larger  -> smaller rate`, note: ['Run it yourself with 0.1. It swings, but arrives.', 'নিজে ০.১ দিয়ে চালিয়ে দেখুন। একটু এদিক-ওদিক দোলে, কিন্তু শেষে পৌঁছে যায়।'] },
            mistakes: [['Changing five settings at once.', 'একসঙ্গে পাঁচটি সেটিং বদলানো।'], ['Not looking at the curve, only at the last number.', 'রেখা না দেখে শুধু শেষ সংখ্যা দেখা।']],
            task: ['Do the lab. Then draw the three loss curves in one picture and label them.', 'ল্যাবটি করুন। তারপর তিনটি learning rate-এর loss একই ছবিতে এঁকে প্রতিটির নাম লিখুন।'], link: 'mlccex',
            quiz: [{ q: ['The loss becomes nan after a few steps. First try', 'কয়েক পা যেতেই loss হয়ে গেল nan। আগে কী চেষ্টা করবেন?'], right: ['a smaller learning rate', 'ছোট learning rate'], wrong: [['a larger one', 'বড় rate'], ['more epochs', 'আরও epoch']], why: ['The steps jump out of the valley.', 'পা এত বড় যে উপত্যকার বাইরে চলে যায়।'] },
                { q: ['1,000 examples, batch 50. Steps per epoch?', '১,০০০টি উদাহরণ, batch ৫০। এক epoch-এ কয়টি পা হবে?'], right: '20', wrong: ['50', '1000'], why: ['1000 / 50.', '১০০০ / ৫০।'] }] },
        { id: 'logistic', title: ['Logistic regression: how likely?', 'Logistic regression: সম্ভাবনা কত?'], min: 25,
            idea: [['For yes or no a line is no good, it runs over 1 and under 0. So one bends it with the sigmoid into an S between 0 and 1. The result reads like a probability: 0.83 yes. Where "yes" begins, you decide later.', 'হ্যাঁ-না প্রশ্নে সোজা রেখা চলে না, কারণ সেটি ১-এর ওপরেও ওঠে, ০-র নিচেও নামে। তাই sigmoid দিয়ে রেখাটিকে বাঁকিয়ে S-এর মতো করা হয়, যা সব সময় ০ আর ১-এর মাঝে থাকে। ফলটা তখন সম্ভাবনার মতো পড়া যায়, যেমন “হ্যাঁ” হওয়ার সম্ভাবনা ০.৮৩। কত থেকে “হ্যাঁ” ধরা হবে, তা আপনি পরে ঠিক করবেন।'],
                ['It is quick, readable and often surprisingly hard to beat. A positive weight pushes towards yes. For several classes, softmax makes the shares add up to 1. Check whether you can believe the numbers: of all cases with about 0.8, roughly 80 percent should really be yes.', 'এটি দ্রুত, কী ভাবছে তা বোঝা যায়, আর একে হারানো প্রায়ই অবাক করার মতো কঠিন। Weight ধনাত্মক হলে উত্তর “হ্যাঁ”-র দিকে যায়। দুটির বেশি ভাগ থাকলে softmax ব্যবহার হয়, তখন সব ভাগের সম্ভাবনা যোগ করলে ১ হয়। সংখ্যাগুলো বিশ্বাস করা যায় কি না, তা-ও দেখে নিন: মডেল যাদের বেলায় প্রায় ০.৮ বলেছে, তাদের মোটামুটি ৮০ শতাংশের উত্তর সত্যিই “হ্যাঁ” হওয়া উচিত।']],
            example: { code: `z = 0.8 * hours - 4            p = 1 / (1 + e^-z)

hours   z      p(pass)
 3     -1.6    0.17
 5      0.0    0.50
 7      1.6    0.83
 9      3.2    0.96

from 5 to 7 hours   +33 points
from 7 to 9 hours   +13 points      the S becomes flat`, note: ['Made-up weights. The shape is what matters.', 'Weight-গুলো বানানো। আকৃতিটাই আসল।'] },
            mistakes: [['Being misled by the name: it classifies.', 'নামে regression আছে বলে ভুল বোঝা। এটি আসলে হ্যাঁ বা না-এর মতো ভাগ করার কাজ করে।'], ['Taking 0.5 as a law of nature.', '০.৫-কে প্রকৃতির নিয়ম ভাবা।']],
            task: ['Calculate p for 4, 6 and 8 hours. Then train the same on made-up data and compare the weights.', '৪, ৬ আর ৮ ঘণ্টা পড়লে p কত হয়, হাতে বের করুন। তারপর বানানো ডেটা দিয়ে মডেল বানিয়ে weight-গুলো মিলিয়ে দেখুন।'], link: 'statquest',
            quiz: [{ q: ['z = 0. The probability?', 'z = 0। সম্ভাবনা কত?'], right: '0.5', wrong: ['0', '1'], why: ['Exactly in the middle of the S.', 'S-এর ঠিক মাঝখানে।'] },
                { q: ['Logistic regression answers', 'Logistic regression উত্তর দেয়'], right: ['how likely is yes', '“হ্যাঁ” কতটা সম্ভাব্য'], wrong: [['the price of a flat', 'ফ্ল্যাটের দাম'], ['which groups exist', 'কী কী দল আছে']], why: ['It is a model for classes.', 'এটি শ্রেণি বলার মডেল।'] }] }
    ],
    overfitting: [
        { id: 'under-over', title: ['Learned or learned by heart?', 'বুঝেছে, না মুখস্থ করেছে?'], min: 25,
            idea: [['A student who learns the old exam papers by heart gets full marks in them and fails the new one. So does a model that is too flexible: overfitting. One that is too simple is bad everywhere: underfitting. You see it only by comparing two numbers, training and validation.', 'যে শিক্ষার্থী পুরোনো প্রশ্নের উত্তর মুখস্থ করে, সে পুরোনো প্রশ্নে পুরো নম্বর পায়, কিন্তু নতুন প্রশ্ন এলে আটকে যায়। মডেল খুব বেশি নমনীয় হলেও এমন হয়, একে বলে overfitting। আবার মডেল বেশি সরল হলে সবখানেই খারাপ করে, সেটি underfitting। কোনটি হচ্ছে তা বোঝার একটাই উপায়: training আর validation, দুটি স্কোর পাশাপাশি রাখা।'],
                ['Both bad: give more features or a larger model. Training very good, validation bad: more data, simpler model, a penalty, or stop earlier. Draw the learning curve with 10, 30 and 100 percent of the data. If validation is still rising, more examples will help.', 'দুটিই খারাপ হলে আরও ফিচার দিন, বা বড় মডেল নিন। Training খুব ভালো কিন্তু validation খারাপ হলে আরও ডেটা আনুন, মডেল সরল করুন, penalty দিন, বা আগেই থামান। ডেটার ১০, ৩০ আর ১০০ শতাংশ দিয়ে learning curve আঁকুন। Validation-এর রেখা তখনও উঠতে থাকলে বুঝবেন, আরও উদাহরণ পেলে লাভ হবে।']],
            example: { code: `tree depth    train   valid
 1            0.70    0.69     underfitting: both low
 4            0.84    0.82     good
12            0.97    0.77     overfitting: far apart
30            1.00    0.74     learned by heart

What now?
0.70 / 0.69   more features, deeper tree
0.97 / 0.77   less depth, more data`, note: ['Choose depth 4, although 12 looks better on the training data.', 'ট্রেনিংে ১২ ভালো দেখালেও ৪ বেছে নিন।'] },
            mistakes: [['Showing the training score to others.', 'অন্যদের ট্রেনিং স্কোর দেখানো।'], ['More layers against overfitting.', 'Overfitting ঠেকাতে আরও layer দেওয়া।']],
            task: ['Do the lab. Then make this table for a tree on your own data, depth 1 to 20.', 'ল্যাবটি করুন। তারপর নিজের ডেটায় depth ১ থেকে ২০ পর্যন্ত নিয়ে এমন একটি ছক বানান।'], link: 'inria',
            quiz: [{ q: ['Train 0.99, validation 0.70. This is', 'Train ০.৯৯, validation ০.৭০। এটি'], right: 'overfitting', wrong: ['underfitting', ['perfect', 'নিখুঁত']], why: ['It is only good with what it has seen.', 'দেখা জিনিসেই শুধু ভালো।'] },
                { q: ['Train 0.61, validation 0.60. What helps?', 'Train ০.৬১, validation ০.৬০। এখন কী করলে কাজ হতে পারে?'], right: ['Better features or a stronger model', 'ভালো ফিচার বা শক্তিশালী মডেল'], wrong: [['A stronger penalty', 'আরও কড়া penalty'], ['Less data', 'কম ডেটা']], why: ['It has not even learned the training data.', 'ট্রেনিং ডেটাই তো ঠিকমতো শেখেনি।'] }] },
        { id: 'regularisation', title: ['A price for large weights', 'বড় weight-এর দাম'], min: 20,
            idea: [['Overfitted models often have huge weights that cancel each other out. So one adds a price: loss + strength × size of the weights. The model takes a large weight only if it really pays. L2 (Ridge) makes all smaller, L1 (Lasso) puts some to exactly 0 and so chooses features.', 'Overfit করা মডেলে প্রায়ই বিশাল বিশাল weight থাকে, যেগুলো একটি আরেকটিকে কাটাকাটি করে। তাই বড় weight-এর জন্য একটি জরিমানা ধরা হয়: loss + strength × weight-গুলোর মাপ। তখন সত্যিই লাভ না হলে মডেল আর বড় weight নেয় না। L2 (Ridge) সব weight ছোট করে দেয়। L1 (Lasso) কিছু weight একেবারে ০ করে দেয়, ফলে দরকারি ফিচারগুলো নিজে থেকেই বাছাই হয়ে যায়।'],
                ['The strength is chosen with the validation data. Scale before, or the penalty hits a weight only because of its unit. Other models have their own brake: depth and leaf size in trees, dropout and early stopping in networks, and more or varied data everywhere.', 'জরিমানা কতটা কড়া হবে, তা validation ডেটা দেখে ঠিক করুন। আগে সব ফিচার একই মাপে আনুন, না হলে শুধু এককের কারণেই কোনো weight বেশি জরিমানা খাবে। অন্য মডেলেরও নিজের মতো ব্রেক আছে: tree-তে depth আর পাতার মাপ, নেটওয়ার্কে dropout আর আগেভাগে থামা। আর বেশি বা নানা রকম ডেটা সব মডেলেরই কাজে লাগে।']],
            example: { code: `Ridge(alpha=...)           weights                train   valid
0.0                        [ 91, -88, 40, ...]    0.98    0.61
1                          [ 6.1, 3.0, 1.2, ...]  0.90    0.84
1000                       [ 0.1, 0.0, 0.0, ...]  0.55    0.54

LogisticRegression(C=...)  careful: C is the opposite
C small = strong penalty   C large = weak penalty`, note: ['Too much brake is underfitting again. Numbers are an example.', 'ব্রেক বেশি চাপলে আবার underfitting শুরু হয়। এখানকার সংখ্যাগুলো শুধু উদাহরণ।'] },
            mistakes: [['Mixing up alpha and C.', 'alpha আর C গুলিয়ে ফেলা।'], ['Penalty without scaling.', 'Scale না করে penalty দেওয়া।']],
            task: ['Try six strengths from 0.001 to 1000, each ten or more times larger, and draw train and validation.', '০.০০১ থেকে ১০০০-এর মধ্যে ছয় রকম strength নিন, প্রতিবার দশ গুণ বা তার বেশি বাড়িয়ে। Train আর validation দুটোই এঁকে দেখুন।'], link: 'cs229',
            quiz: [{ q: ['Which one can put weights to exactly 0?', 'কোনটি weight ঠিক ০ করতে পারে?'], right: 'L1', wrong: ['L2', ['Neither', 'কোনোটিই না']], why: ['So it leaves features out.', 'এভাবে সে ফিচার বাদ দেয়।'] },
                { q: ['The penalty is far too strong. You get', 'Penalty অনেক বেশি কড়া। ফল'], right: 'underfitting', wrong: ['overfitting', ['nothing changes', 'কিছু বদলায় না']], why: ['The weights may hardly move.', 'Weight প্রায় নড়তেই পারে না।'] }] },
        { id: 'cross-validation', title: ['Take turns: cross-validation', 'পালা করে: cross-validation'], min: 20,
            idea: [['With 200 rows, one split is a lottery: perhaps the easy cases landed in validation. So cut the data into five parts. Each part checks once while the other four teach. You get five scores: their mean, and how far apart they are.', 'মাত্র ২০০টি সারি থাকলে একবার ভাগ করে মাপা অনেকটা লটারির মতো। হয়তো সহজ ঘটনাগুলোই validation-এ পড়েছে। তাই ডেটা পাঁচ ভাগ করুন। প্রতিবার একটি ভাগ দিয়ে পরীক্ষা হবে, বাকি চারটি দিয়ে মডেল শিখবে। এতে পাঁচটি স্কোর পাবেন, আর সেখান থেকে গড় কত আর স্কোরগুলো কতটা ওঠানামা করে, দুটোই জানা যাবে।'],
                ['The spread is worth gold. If A has 0.82 ± 0.04 and B 0.83 ± 0.05, there is no winner. Take the simpler one. Use groups when several rows belong to one person, and a time split for time. The final test set stays out of it all the same.', 'ওঠানামাটা জানা খুব দামি। A যদি হয় 0.82 ± 0.04 আর B হয় 0.83 ± 0.05, তাহলে কেউই জেতেনি, সরলটিই নিন। একজনের কয়েকটি সারি থাকলে সেগুলো একই ভাগে রাখুন, আর সময়ের ডেটা হলে সময় ধরে ভাগ করুন। এত কিছুর পরেও শেষ পরীক্ষার test set আলাদাই থাকবে, ছোঁয়া যাবে না।']],
            example: { code: `from sklearn.model_selection import cross_val_score, GroupKFold

s = cross_val_score(model, X, y, cv=5, scoring="roc_auc")
print(s.round(2), s.mean().round(3), s.std().round(3))
# [0.78 0.85 0.81 0.88 0.79] 0.822 0.038

# several visits per patient
s = cross_val_score(model, X, y, groups=patient, cv=GroupKFold(5))

fold 1  [test ][learn][learn][learn][learn]
fold 2  [learn][test ][learn][learn][learn]   ...`, note: ['Pass the whole pipeline, then filling and scaling are learned anew in each round.', 'পুরো পাইপলাইনটাই দিন। তাহলে খালি ঘর পূরণ আর scale করা প্রতিটি পালায় নতুন করে শেখা হয়।'] },
            mistakes: [['Choosing B because of 0.01.', '০.০১ বেশি দেখে B বাছা।'], ['Choosing features on all data before.', 'আগেই সব ডেটা দেখে ফিচার বাছা।']],
            task: ['Compare two models with five folds. Write one sentence: is one really better?', 'পাঁচ ভাগ করে দুটি মডেল মিলিয়ে দেখুন। তারপর এক বাক্যে লিখুন, একটি কি সত্যিই আরেকটির চেয়ে ভালো?'], link: 'cv',
            quiz: [{ q: ['5 folds. How often is each row used for checking?', 'ডেটা ৫ ভাগ করা হলো। প্রতিটি সারি কয়বার পরীক্ষায় লাগে?'], right: ['Once', 'একবার'], wrong: [['Five times', 'পাঁচবার'], ['Never', 'কখনো না']], why: ['And four times for learning.', 'আর চারবার শেখানোয়।'] },
                { q: ['A 0.82 ± 0.04, B 0.83 ± 0.05. You choose', 'A ০.৮২ ± ০.০৪, B ০.৮৩ ± ০.০৫। আপনি কোনটি নেবেন?'], right: ['the simpler one', 'সরলটি'], wrong: [['always B', 'সব সময় B'], ['neither', 'কোনোটিই না']], why: ['The difference lies within the wobble.', 'তফাতটা ওঠানামার ভেতরেই।'] }] }
    ],
    metrics: [
        { id: 'precision-recall', title: ['Precision and recall', 'Precision ও recall'], min: 25,
            idea: [['A smoke alarm that always rings misses no fire and is still useless. Precision: of all alarms, how many were real? Recall: of all real fires, how many did it report? Accuracy hides both when the yes is rare.', 'ধোঁয়ার অ্যালার্ম যদি সারাক্ষণ বাজতেই থাকে, কোনো আগুন বাদ যাবে না, তবু সেটি কোনো কাজের নয়। Precision বলে, যতবার অ্যালার্ম বেজেছে তার কতবার সত্যিই আগুন ছিল। Recall বলে, যত আগুন লেগেছে তার কতগুলোতে অ্যালার্ম বেজেছে। “হ্যাঁ” যখন খুব কম আসে, accuracy দেখে এই দুটির কোনোটিই বোঝা যায় না।'],
                ['Which matters more depends on the mistake. A missed illness is worse than a second examination, so high recall. A good email in the spam folder is worse than one more advert, so high precision. F1 joins both in one number. Always show the four fields as well.', 'কোনটি বেশি জরুরি, তা নির্ভর করে কোন ভুলে বেশি ক্ষতি। অসুখ ধরতে না পারা আরেকবার পরীক্ষা করানোর চেয়ে খারাপ, তাই সেখানে recall বেশি চাই। দরকারি ইমেইল spam-এ চলে যাওয়া একটি বাড়তি বিজ্ঞাপন দেখার চেয়ে খারাপ, তাই সেখানে precision বেশি চাই। F1 দুটিকে মিলিয়ে একটি সংখ্যা দেয়। তবে সব সময় চারটি ঘরের ছকটিও দেখান।']],
            example: { code: `1000 messages, 50 are spam. The model flags 60.

              flagged   not flagged
spam             40          10
not spam         20         930

precision  40 / 60  = 0.67     a third of the flags were wrong
recall     40 / 50  = 0.80     10 spam messages got through
accuracy  970 / 1000 = 0.97    "never spam" already has 0.95
F1         2 * 0.67 * 0.80 / (0.67 + 0.80) = 0.73`, note: ['20 good messages were lost. Is this acceptable? The number 0.97 does not tell you.', '২০টি দরকারি মেসেজ হারিয়ে গেল। এটি কি মেনে নেওয়া যায়? ০.৯৭ সংখ্যাটি দেখে তা বোঝার উপায় নেই।'] },
            mistakes: [['Only accuracy with rare events.', 'বিরল ঘটনায় শুধু accuracy দেওয়া।'], ['Mixing up the two: divide by what was flagged, or by what is real?', 'দুটি গুলিয়ে ফেলা। মনে রাখুন, precision-এ ভাগ হয় যতগুলো ধরা হয়েছে তা দিয়ে, আর recall-এ যতগুলো সত্যি আছে তা দিয়ে।']],
            task: ['Fill in the four fields for an example with 200 patients, 20 ill, and calculate all four numbers.', '২০০ জন রোগীর মধ্যে ২০ জন অসুস্থ, এমন একটি উদাহরণ বানান। চারটি ঘর ভরুন, তারপর চারটি সংখ্যাই বের করুন।'], link: 'mlcc',
            quiz: [{ q: ['Flagged 20, of these 15 right, 30 real cases. Recall?', '২০টি ধরা হয়েছে, তার ১৫টি ঠিক, আর সত্যি আছে ৩০টি। Recall কত?'], right: '0.50', wrong: ['0.75', '0.67'], why: ['15 / 30.', '১৫ / ৩০।'] },
                { q: ['First check for a dangerous illness. More important?', 'বিপজ্জনক একটি অসুখের প্রথম পরীক্ষা। এখানে কোনটি বেশি জরুরি?'], right: 'Recall', wrong: ['Precision', ['The colour of the report', 'রিপোর্টের রং']], why: ['A missed person is not examined again.', 'বাদ পড়া মানুষের আর পরীক্ষা হয় না।'] }] },
        { id: 'threshold-cost', title: ['Where does yes begin?', '“হ্যাঁ” শুরু কোথায়?'], min: 25,
            idea: [['The model gives 0.37. Is that yes? That is not a mathematical question but one of costs. Lower the threshold: you catch more and disturb more people. Raise it: fewer false alarms, more misses. One model, many behaviours.', 'মডেল বলল ০.৩৭। এটি কি “হ্যাঁ”? এর উত্তর অঙ্কে নেই, আছে কোন ভুলে কত ক্ষতি তার হিসাবে। Threshold কমালে বেশি ঘটনা ধরা পড়ে, কিন্তু অকারণে বেশি মানুষকে বিরক্ত করা হয়। বাড়ালে মিথ্যা অ্যালার্ম কমে, কিন্তু আসল ঘটনা বেশি বাদ যায়। মডেল একটাই, অথচ আচরণ অনেক রকম হতে পারে।'],
                ['Give each mistake a price and choose the threshold with the smallest sum on the validation data. Sometimes capacity decides: the team can call 50 people a day, so take the 50 highest. AUC says how well the model orders in general, without a threshold: 0.5 is guessing, 1 is perfect.', 'প্রতিটি ভুলের একটি দাম ধরুন, আর validation ডেটায় যে threshold-এ মোট দাম সবচেয়ে কম হয়, সেটি নিন। কখনো আবার সামর্থ্য দেখে ঠিক হয়: দল যদি দিনে ৫০ জনকে ফোন করতে পারে, তাহলে সবচেয়ে বেশি স্কোরের ৫০ জনকেই নিন। Threshold বাদ দিয়ে মডেল সব মিলিয়ে কতটা ভালো সাজাতে পারে, তা বলে AUC: ০.৫ মানে আন্দাজে বলা, আর ১ মানে নিখুঁত।']],
            example: { code: `false alarm costs 1, a miss costs 10

threshold   false alarms   misses   cost
0.7               5           22     225
0.5              14           15     164
0.3              38            6      98   <- best
0.1             160            2     180

If a miss cost only 2:
0.7: 49    0.5: 44 <- best    0.3: 50    0.1: 164`, note: ['The model is the same. The price of a miss moved the threshold.', 'মডেল একই আছে। শুধু একটি ঘটনা বাদ পড়ার দাম বদলানোয় threshold সরে গেছে।'] },
            mistakes: [['Leaving 0.5 because it is the default.', 'আগে থেকে আছে বলে ০.৫ রেখে দেওয়া।'], ['Choosing the threshold on the test data.', 'Test data দেখে threshold বাছা।']],
            task: ['Do both labs. Then ask a person who will use the model what each mistake costs.', 'দুটি ল্যাবই করুন। তারপর যিনি মডেলটি ব্যবহার করবেন তাঁকে জিজ্ঞেস করুন, কোন ভুলে কতটা ক্ষতি হয়।'], link: 'mlccex',
            quiz: [{ q: ['You lower the threshold. Recall', 'Threshold কমালেন। Recall'], right: ['rises or stays', 'বাড়ে বা একই থাকে'], wrong: [['falls', 'কমে'], ['becomes 0', '০ হয়']], why: ['More cases become yes.', 'আরও ঘটনা “হ্যাঁ” হয়।'] },
                { q: ['AUC 0.5 means', 'AUC ০.৫ মানে'], right: ['like guessing', 'আন্দাজের মতো'], wrong: [['half perfect', 'অর্ধেক নিখুঁত'], ['50 percent precision', 'Precision ৫০ শতাংশ']], why: ['Its order is no better than chance.', 'তার সাজানো ভাগ্যের চেয়ে ভালো নয়।'] }] },
        { id: 'group-fairness', title: ['A good average can hide harm', 'ভালো গড়ের আড়ালে ক্ষতি'], min: 25,
            idea: [['A model finds 90 percent of the ill. For men 95, for women 70. The average never showed it. So calculate each score per group: gender, age, region, language, device. Report the number of cases as well, since 3 of 4 is not a result.', 'ধরুন একটি মডেল ৯০ শতাংশ অসুস্থ মানুষকে ধরতে পারে। কিন্তু আলাদা করে দেখলে পুরুষদের ৯৫ শতাংশ, আর নারীদের মাত্র ৭০ শতাংশ। গড় দেখে এটা কখনো বোঝা যেত না। তাই প্রতিটি দলের স্কোর আলাদা করে বের করুন: লিঙ্গ, বয়স, এলাকা, ভাষা, ফোনের ধরন। সঙ্গে লিখুন কতজনকে নিয়ে হিসাব, কারণ ৪ জনের মধ্যে ৩ জন দিয়ে কিছু প্রমাণ হয় না।'],
                ['The reason often lies in the data: few examples of a group, or labels that repeat old injustice. Removing the column "gender" does not help, other columns such as school or area betray it. Better: more examples, better labels, and people of the group at the table. Not every kind of fairness is possible at the same time, so say which one you chose.', 'কারণটা প্রায়ই থাকে ডেটার ভেতরে। হয়তো কোনো দলের উদাহরণ কম, নয়তো label-এই পুরোনো অন্যায়টা রয়ে গেছে। “লিঙ্গ” কলামটি বাদ দিলেই সমাধান হয় না, কারণ স্কুল বা এলাকার মতো অন্য কলাম থেকেও সেটি বোঝা যায়। বরং আরও উদাহরণ আনুন, label ঠিক করুন, আর ওই দলের মানুষকে আলোচনায় রাখুন। সব রকম ন্যায্যতা একসঙ্গে মেটানো যায় না, তাই আপনি কোনটি বেছেছেন তা জানিয়ে দিন।']],
            example: { code: `for name, part in valid.groupby("region"):
    ill = part[part.sick == 1]
    print(name, len(ill), round((ill.pred == 1).mean(), 2))

region        ill    found
city          420    0.94
village        80    0.69     <- looked at 80 of 500 only
all           500    0.90

Why?  village clinics write other words in the notes`, note: ['The solution was 600 more notes from villages, not a larger model.', 'বড় মডেল দিয়ে নয়, গ্রাম থেকে আরও ৬০০টি নোট এনে সমস্যাটির সমাধান হয়েছিল।'] },
            mistakes: [['"The model is maths, so it is neutral."', '“Model তো অঙ্ক, তাই নিরপেক্ষ” ভাবা।'], ['Finding a gap and not mentioning it.', 'ফাঁক পেয়েও কাউকে না বলা।']],
            task: ['Split the score of one of your models by two groups. Write down one possible reason for a gap.', 'আপনার একটি মডেলের স্কোর দুই দলে ভাগ করে দেখুন। তফাত থাকলে তার একটি সম্ভাব্য কারণ লিখুন।'], link: 'fairness',
            quiz: [{ q: ['You remove "gender". Is the model fair now?', '“লিঙ্গ” কলামটি বাদ দিলেন। মডেল কি এখন সবার প্রতি ন্যায্য?'], right: ['Not surely, other columns betray it', 'নিশ্চিত নয়, অন্য কলামে তা ধরা পড়ে'], wrong: [['Yes', 'হ্যাঁ'], ['Only at night', 'শুধু রাতে']], why: ['You also lose the possibility to check.', 'উল্টো পরীক্ষা করার উপায়টাও হারায়।'] },
                { q: ['Group A 0.94, B 0.69. What do you do first?', 'দল A ০.৯৪, B ০.৬৯। আগে কী করবেন?'], right: ['Look at the wrong cases of B', 'B-র ভুলগুলো দেখব'], wrong: [['Report the mean', 'গড় জানাব'], ['Delete B', 'B মুছে দেব']], why: ['There you see the reason.', 'কারণটা সেখানেই দেখা যায়।'] }] }
    ],
    'classic-models': [
        { id: 'knn-scaling', title: ['Ask the neighbours, but scale first', 'প্রতিবেশীকে জিজ্ঞেস করুন, আগে scale'], min: 25,
            idea: [['k-nearest neighbours has no real training. For a new case it looks up the k most similar ones and lets them vote. With k = 1 it believes every single error, with a large k it no longer sees details. Try odd numbers and choose with validation.', 'k-nearest neighbours আসলে আগে থেকে কিছু শেখে না। নতুন কেউ এলে সে সবচেয়ে মিল আছে এমন k জনকে খুঁজে বের করে, আর তাদের ভোট নেয়। k = 1 হলে একটি ভুল উদাহরণও সে বিশ্বাস করে বসে, আবার k খুব বড় হলে ছোট ছোট তফাত আর চোখে পড়ে না। তাই বিজোড় কয়েকটি সংখ্যা চেষ্টা করে validation দেখে বাছুন।'],
                ['Similar means a small distance, and here lies the trap: income in taka runs to 100,000, age to 80. Then only income counts. Scaling gives every feature a voice: subtract the mean and divide by the spread. Trees do not need it; neighbours, linear models with penalty and networks do.', 'মিল মানে এখানে দূরত্ব কম, আর ফাঁদটা এখানেই। আয় হয়তো ১,০০,০০০ টাকা পর্যন্ত যায়, অথচ বয়স বড়জোর ৮০। তখন আয় ছাড়া আর কিছুরই গুরুত্ব থাকে না। Scale করলে সব ফিচার সমান গুরুত্ব পায়: প্রতিটি মান থেকে গড় বাদ দিয়ে ছড়ানোর মাপ দিয়ে ভাগ করুন। Tree-র এটি লাগে না, কিন্তু neighbours, penalty দেওয়া linear মডেল আর নেটওয়ার্কের লাগে।']],
            example: { code: `            age   income
new          25    30000
A            26    31000      distance 1000.0
B            60    30100      distance  106.0   <- "nearest"?!

scaled with spread 15 and 10000
A            0.07  0.10       distance 0.12     <- nearest
B            2.33  0.01       distance 2.33

make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=7))`, note: ['Without scaling, a 60-year-old was the twin of a 25-year-old.', 'Scale না করায় ২৫ বছরের একজনের সবচেয়ে কাছের “মিল” হয়ে গেলেন ৬০ বছরের একজন মানুষ।'] },
            mistakes: [['Learning the scaling from all data, test included.', 'Test-সহ সব ডেটা থেকে scale শেখা।'], ['kNN with millions of rows for each request.', 'লাখ লাখ সারি নিয়ে প্রতিটি রিকোয়েস্টে kNN চালানো।']],
            task: ['Do the lab. Then compare kNN with and without scaling on one data set.', 'ল্যাবটি করুন। তারপর একই ডেটায় একবার scale করে, আরেকবার না করে kNN চালিয়ে মিলিয়ে দেখুন।'], link: 'inria',
            quiz: [{ q: ['k = 3, neighbours: yes, no, yes. The answer?', 'k = 3, আর তিন প্রতিবেশী বলছে: হ্যাঁ, না, হ্যাঁ। উত্তর কী হবে?'], right: ['Yes', 'হ্যাঁ'], wrong: [['No', 'না'], ['Draw', 'সমান']], why: ['Two against one.', 'দুই বনাম এক।'] },
                { q: ['Which model does not need scaling?', 'কোন মডেলে scale লাগে না?'], right: ['Decision tree', 'Decision tree'], wrong: ['kNN', ['Neural network', 'Neural network']], why: ['It only asks: larger or smaller than?', 'সে শুধু একটি কথাই জিজ্ঞেস করে: মানটি এর চেয়ে বড়, নাকি ছোট?'] }] },
        { id: 'trees-forests', title: ['From one tree to a forest', 'এক tree থেকে forest'], min: 25,
            idea: [['A decision tree asks questions one after another, like a doctor: fever over 38? cough over a week? Everybody can read it. But one tree, let grow, learns by heart, and a few other rows give quite another tree.', 'Decision tree ডাক্তারের মতো একটার পর একটা প্রশ্ন করে: জ্বর কি ৩৮-এর ওপরে? কাশি কি এক সপ্তাহের বেশি? যে কেউ এটি পড়ে বুঝতে পারেন। কিন্তু একটি tree-কে ইচ্ছামতো বাড়তে দিলে সে সব মুখস্থ করে ফেলে, আর কয়েকটি সারি বদলালেই একেবারে আলাদা একটি tree তৈরি হয়।'],
                ['A random forest grows hundreds, each on other random rows and features, and takes the mean. Single mistakes cancel out. It works well with almost no tuning, copes with strange values and is a very good second model after the linear one. You can no longer read it, though, and it cannot predict beyond what it has seen.', 'Random forest এমন কয়েকশ tree বানায়। প্রতিটি আলাদা আলাদা সারি আর ফিচার নিয়ে শেখে, তারপর সবার উত্তরের গড় নেওয়া হয়। এতে একেকটির ভুল কাটাকাটি হয়ে যায়। প্রায় কোনো tuning ছাড়াই এটি ভালো চলে, অদ্ভুত মান থাকলেও সমস্যা হয় না। তাই linear মডেলের পরে দ্বিতীয় মডেল হিসেবে এটি দারুণ। তবে এটি আর পড়ে বোঝা যায় না, আর যা কখনো দেখেনি তার বাইরের কিছু বলতে পারে না।']],
            example: { code: `fever > 38 ?
 |- no  -> healthy   (92 of 100)
 |- yes -> cough > 7 days ?
            |- no  -> flu    (40 of 52)
            |- yes -> to the doctor (18 of 20)

RandomForestClassifier(n_estimators=300, min_samples_leaf=5,
                       n_jobs=-1, random_state=7)

one tree   valid 0.77        forest   valid 0.84`, note: ['min_samples_leaf=5: no answer may rest on fewer than five examples.', 'min_samples_leaf=5 মানে অন্তত পাঁচটি উদাহরণ না থাকলে সে আলাদা কোনো উত্তর বানায় না।'] },
            mistakes: [['Reading "important feature" as "cause".', '“জরুরি feature”-কে “কারণ” ভাবা।'], ['A forest for a price that rises every year. It never goes above the largest it has seen.', 'প্রতিবছর বাড়তে থাকে এমন দামের জন্য forest নেওয়া। সে যত বড় মান দেখেছে, তার ওপরে কখনো যেতে পারে না।']],
            task: ['Draw a tree of three questions for "take an umbrella?". Then train one and compare.', '“আজ ছাতা নেব কি?” নিয়ে তিনটি প্রশ্নের একটি tree আঁকুন। তারপর ডেটা দিয়ে একটি বানিয়ে মিলিয়ে দেখুন।'], link: 'statquest',
            quiz: [{ q: ['Why is a forest steadier than one tree?', 'এক tree-র চেয়ে forest স্থির কেন?'], right: ['Different mistakes cancel out', 'আলাদা আলাদা ভুল কাটাকাটি হয়'], wrong: [['It is greener', 'এটি বেশি সবুজ'], ['It has only one question', 'এতে একটিই প্রশ্ন']], why: ['Each tree saw other data.', 'প্রতি tree আলাদা ডেটা দেখেছে।'] },
                { q: ['Largest price in training: 90. A forest can predict at most', 'ট্রেনিং ডেটায় সবচেয়ে বড় দাম ৯০। Forest সর্বোচ্চ কত বলতে পারে?'], right: '90', wrong: ['180', ['Any price', 'যেকোনো দাম']], why: ['It takes means of what it has seen.', 'সে দেখা মানেরই গড় নেয়।'] }] },
        { id: 'boosting', title: ['Boosting: learn from the mistakes', 'Boosting: ভুল থেকে শেখা'], min: 25,
            idea: [['In a forest the trees work side by side. In gradient boosting they work one after another: the second learns what the first got wrong, the third the rest of that. Each adds only a little. For tables with rows and columns this is often the best there is.', 'Forest-এ সব tree পাশাপাশি কাজ করে। Gradient boosting-এ তারা কাজ করে একের পর এক: প্রথমটি যা ভুল করে দ্বিতীয়টি সেটুকু শেখে, তারপরও যা বাকি থাকে তা শেখে তৃতীয়টি। প্রতিটি শুধু একটু একটু করে যোগ করে। সারি আর কলামের সাধারণ টেবিলের জন্য প্রায়ই এর চেয়ে ভালো কিছু পাওয়া যায় না।'],
                ['Its danger: with too many trees it learns the noise. So stop early: when the validation has not improved for 20 rounds, finish. Small learning rate and more trees is mostly better and slower. Begin with HistGradientBoosting from scikit-learn; it is quick and deals with gaps itself.', 'বিপদ হলো, tree বেশি হয়ে গেলে এটি অকারণ ওঠানামাও শিখে ফেলে। তাই সময়মতো থামান: পরপর ২০টি tree যোগ করেও validation ভালো না হলে আর এগোবেন না। Learning rate কমিয়ে tree বাড়ালে ফল সাধারণত ভালো হয়, তবে সময় বেশি লাগে। শুরু করুন scikit-learn-এর HistGradientBoosting দিয়ে। এটি দ্রুত, আর খালি ঘর নিজেই সামলায়।']],
            example: { code: `true price 100
start: mean 70          error 30
tree 1 says +30, add 0.1 * 30 = 3      73.0   error 27.0
tree 2 says +27, add 2.7               75.7   error 24.3
tree 3 says +24.3, add 2.43            78.13  error 21.87

from sklearn.ensemble import HistGradientBoostingClassifier
m = HistGradientBoostingClassifier(
        learning_rate=0.05, max_iter=1000,
        early_stopping=True, n_iter_no_change=20, random_state=7)`, note: ['Each tree takes a tenth of what is left. That is the learning rate 0.1.', 'প্রতিটি tree বাকি ভুলের দশ ভাগের এক ভাগ কমায়। এটিই learning rate ০.১-এর মানে।'] },
            mistakes: [['Two days of tuning for 0.002 with a weak feature list.', 'ফিচারগুলোই দুর্বল, অথচ স্কোর ০.০০২ বাড়াতে দুই দিন tuning করা।'], ['Boosting for pictures and long texts. There networks are better.', 'ছবি বা লম্বা লেখার জন্য boosting নেওয়া। সেখানে নেটওয়ার্ক ভালো কাজ করে।']],
            task: ['Enter the Titanic practice competition with baseline, logistic, forest and boosting. Write the four scores in a table.', 'Titanic নামের অনুশীলন প্রতিযোগিতায় baseline, logistic, forest আর boosting চালান। চারটি স্কোর একটি ছকে লিখুন।'], link: 'titanic',
            quiz: [{ q: ['Error 40, learning rate 0.1. The tree adds', 'ভুল ৪০, learning rate ০.১। পরের tree কতটা যোগ করবে?'], right: '4', wrong: ['40', '0.4'], why: ['A tenth of what is left.', 'বাকি অংশের দশ ভাগের এক ভাগ।'] },
                { q: ['Train still improves, validation gets worse. You', 'Train আরও ভালো হচ্ছে, কিন্তু validation খারাপ হচ্ছে। আপনি কী করবেন?'], right: ['stop earlier', 'আগেই থামবেন'], wrong: [['add 1,000 trees', 'আরও ১,০০০ tree দেবেন'], ['delete the validation', 'Validation মুছবেন']], why: ['It is learning noise now.', 'এখন এলোমেলোটাই শিখছে।'] }] },
        { id: 'clustering', title: ['Groups without answers: clustering', 'উত্তর ছাড়া দল: clustering'], min: 20,
            idea: [['Sometimes there is no label: which kinds of customers do we have? k-means sets k centres, gives each point to the nearest, moves the centres to the middle of their points, and repeats until nothing moves. It always finds k groups, even in pure noise.', 'কখনো কোনো label থাকে না, শুধু জানতে চাই, আমাদের গ্রাহকেরা কয় রকমের? k-means প্রথমে k-টি কেন্দ্র বসায়, আর প্রতিটি বিন্দুকে সবচেয়ে কাছের কেন্দ্রের দলে দেয়। তারপর কেন্দ্রটিকে দলের মাঝখানে সরায়, আর কিছু না নড়া পর্যন্ত একই কাজ করতে থাকে। মনে রাখুন, একদম এলোমেলো বিন্দু দিলেও সে সব সময় k-টি দলই বানাবে।'],
                ['So the judgement is yours. Are the groups the same with another start? Can you describe each in one sentence? Would you treat them differently? If not, they are of no use. Scale first here too. The names, such as "careful savers", are your invention and not a fact about people.', 'তাই দলগুলোর মানে আছে কি না, সেই বিচার আপনার। অন্য জায়গা থেকে শুরু করলেও কি একই দল হয়? প্রতিটি দলকে কি এক বাক্যে বোঝানো যায়? তাদের সঙ্গে কি আলাদা কিছু করবেন? উত্তর “না” হলে এই ভাগ কোনো কাজের নয়। এখানেও আগে scale করে নিন। আর “সাবধানী সঞ্চয়কারী”-র মতো নামগুলো আপনারই দেওয়া, মানুষগুলো সম্পর্কে প্রমাণিত সত্য নয়।']],
            example: { code: `points 1, 2, 3, 10, 11, 12      k = 2, start at 1 and 2

round 1   {1}           {2,3,10,11,12}     centres 1 and 7.6
round 2   {1,2,3}       {10,11,12}         centres 2 and 11
round 3   nothing changes -> ready

k     inertia (how far from the centres)
1     125.5
2       4.0      <- the bend: a third group hardly helps
3       2.5`, note: ['The bend in the curve is a hint for k, not a proof.', 'রেখার বাঁকটি k-র ইঙ্গিত, প্রমাণ নয়।'] },
            mistakes: [['Believing in groups because the computer coloured them.', 'কম্পিউটার রং করেছে বলেই দল আছে ভাবা।'], ['Making offers by groups that follow religion or illness.', 'মানুষের ধর্ম বা অসুখের ওপর দাঁড়ানো দল দেখে আলাদা অফার দেওয়া।']],
            task: ['Cluster random points with k = 4 and look at the picture. Then do it with real data and describe each group.', 'এলোমেলো বিন্দু নিয়ে k = 4 চালিয়ে ছবিটি দেখুন। তারপর আসল ডেটায় চালান, আর প্রতিটি দলকে এক বাক্যে বর্ণনা করুন।'], link: 'inria',
            quiz: [{ q: ['k-means on pure noise with k = 5 gives', 'একদম এলোমেলো ডেটায় k = 5 দিলে k-means কী দেবে?'], right: ['5 groups', '৫টি দল'], wrong: [['an error', 'error'], ['no groups', 'কোনো দল নয়']], why: ['It always does what you ask for.', 'যা চান তা-ই সে করে।'] },
                { q: ['Points 2, 4, 9. The centre?', 'বিন্দু ২, ৪, ৯। কেন্দ্র?'], right: '5', wrong: ['4', '9'], why: ['The mean: 15 / 3.', 'গড়: ১৫ / ৩।'] }] }
    ],
    'neural-networks': [
        { id: 'neurons-activation', title: ['A neuron is a sum with a bend', 'Neuron মানে একটি যোগ আর একটি বাঁক'], min: 25,
            idea: [['A neuron multiplies its inputs by weights, adds them and a bias, and sends the result through a bend, the activation. The usual one, ReLU, says: below zero it is zero, above it stays. A layer is many neurons side by side, a network is layers one after another.', 'একটি neuron তার ইনপুটগুলোকে weight দিয়ে গুণ করে, যোগ করে, সঙ্গে একটি bias মেলায়, তারপর ফলটিকে একটি বাঁকের ভেতর দিয়ে পাঠায়। এই বাঁকটির নাম activation। সবচেয়ে চেনা হলো ReLU, যার নিয়ম সোজা: শূন্যের নিচে হলে শূন্য, ওপরে হলে যা আছে তা-ই। পাশাপাশি অনেক neuron মিলে হয় একটি layer, আর একের পর এক layer মিলে হয় নেটওয়ার্ক।'],
                ['Why the bend? Without it, two layers of multiplying and adding are again only one. A hundred layers would still be a straight line. With bends, a network can build corners and curves, and with enough neurons nearly any shape. That is its strength and also its danger: it can learn everything by heart.', 'বাঁকটা কেন লাগে? কারণ শুধু গুণ আর যোগ করলে দুটি layer মিলেও আসলে একটির মতোই হয়। একশটি layer দিলেও ফল সেই সোজা রেখাই থাকত। বাঁক থাকায় নেটওয়ার্ক কোনা আর বক্ররেখা বানাতে পারে, আর neuron যথেষ্ট হলে প্রায় যেকোনো আকার। এটাই তার শক্তি, আবার এটাই বিপদ, কারণ সে সবকিছু মুখস্থও করে ফেলতে পারে।']],
            example: { code: `inputs 2, 3     weights 0.5, -1     bias 1
sum   2*0.5 + 3*(-1) + 1 = -1       ReLU -> 0
with inputs 4, 1: 2 - 1 + 1 = 2     ReLU -> 2

without a bend:  3 * (2x + 1) + 4  =  6x + 7     one line again

import torch.nn as nn
net = nn.Sequential(nn.Linear(2, 16), nn.ReLU(), nn.Linear(16, 1))
# weights: 2*16 + 16  +  16*1 + 1  =  65`, note: ['Count the weights of each network you build. It shows how much it can learn by heart.', 'আপনার নেটওয়ার্কে মোট কত weight আছে, গুনে দেখুন। তাহলে বুঝবেন সে কতটা মুখস্থ করতে পারে।'] },
            mistakes: [['Thinking of a brain. It is multiplication.', 'মস্তিষ্ক ভাবা। এটি আসলে গুণ।'], ['A bend at the end where any number may come out, such as a price below the mean.', 'উত্তর যেখানে যেকোনো সংখ্যা হতে পারে, সেখানে একেবারে শেষেও বাঁক বসানো।']],
            task: ['Do the lab. Then calculate a network with two neurons in the middle by hand for two inputs.', 'ল্যাবটি করুন। তারপর মাঝখানে দুটি neuron আছে এমন একটি নেটওয়ার্ক নিয়ে দুটি ইনপুটের উত্তর হাতে বের করুন।'], link: 'cs231n',
            quiz: [{ q: ['ReLU of −4?', '−৪-এর ReLU কত?'], right: '0', wrong: ['4', '-4'], why: ['Below zero becomes zero.', 'শূন্যের নিচে হলে শূন্য।'] },
                { q: ['A layer from 3 inputs to 5 neurons with bias. Weights?', '৩টি ইনপুট থেকে ৫টি neuron, bias-সহ। মোট কয়টি সংখ্যা শিখতে হবে?'], right: '20', wrong: ['15', '8'], why: ['3 × 5 + 5.', '৩ × ৫ + ৫।'] }] },
        { id: 'backpropagation', title: ['Backpropagation: who is to blame?', 'Backpropagation: দোষ কার?'], min: 30,
            idea: [['The network was wrong. Which of the million weights should change, and how? Go backwards from the error. Each part knows only its own slope. Multiply the slopes along the way, and you have the slope of the error for each weight. That is the chain rule and the whole secret.', 'নেটওয়ার্ক ভুল উত্তর দিল। লাখ লাখ weight-এর কোনটি বদলাবেন, আর কতটা? ভুলের জায়গা থেকে পেছন দিকে হাঁটুন। পথের প্রতিটি অংশ শুধু নিজের ঢালটুকু জানে। চলতে চলতে ঢালগুলো গুণ করে গেলে প্রতিটি weight-এর জন্য ভুলের ঢাল পাওয়া যায়। এর নাম chain rule, আর পুরো রহস্যটা এটুকুই।'],
                ['In PyTorch you write the way forwards and call backward(). A training loop always has the same five lines: predict, loss, clear the old slopes, backward, step. When slopes become tiny over many layers, the first ones hardly learn; good starting weights, normalisation and shortcuts help.', 'PyTorch-এ আপনি শুধু সামনের দিকের হিসাবটা লেখেন, তারপর backward() ডাকেন। শেখানোর loop-এ সব সময় একই পাঁচটি লাইন থাকে: উত্তর বের করা, loss হিসাব করা, পুরোনো ঢাল মুছে ফেলা, backward, আর এক পা এগোনো। অনেক layer পেরিয়ে ঢাল যদি খুব ছোট হয়ে যায়, তাহলে প্রথম দিকের layer প্রায় কিছুই শেখে না। শুরুর weight ঠিকমতো বাছা, normalisation আর shortcut এতে সাহায্য করে।']],
            example: { code: `x = 3, w = 2, truth 10
forwards    pred = w*x = 6       loss = (6 - 10)^2 = 16
backwards   d loss/d pred = 2*(6 - 10) = -8
            d pred/d w    = x = 3
            d loss/d w    = -8 * 3 = -24
step 0.01   w = 2 + 0.24 = 2.24  pred = 6.72   loss = 10.76

for xb, yb in loader:
    loss = loss_fn(net(xb), yb)
    opt.zero_grad()
    loss.backward()
    opt.step()`, note: ['The loss fell from 16 to 10.76 with one step. Repeat a few thousand times.', 'মাত্র এক পায়েই loss ১৬ থেকে নেমে ১০.৭৬ হলো। এবার ভাবুন, এমন কয়েক হাজার পা।'] },
            mistakes: [['Forgetting zero_grad(): old slopes are added.', 'zero_grad() লিখতে ভুলে যাওয়া। তখন আগের ঢালগুলো জমতেই থাকে।'], ['Training for hours without first learning ten examples by heart. If it cannot do that, there is a bug.', 'মডেল দশটি উদাহরণ মুখস্থ করতে পারে কি না, তা না দেখেই ঘণ্টার পর ঘণ্টা ট্রেনিং চালানো। এটুকুও না পারলে বুঝবেন কোডে ভুল আছে।']],
            task: ['Do the lab. Then check one slope with the little trick from the lesson about slopes.', 'ল্যাবটি করুন। তারপর ঢালের পাঠে শেখা “একটু বদলে দেখা”-র কৌশল দিয়ে একটি ঢাল মিলিয়ে নিন।'], link: 'cs231n',
            quiz: [{ q: ['Slopes along the way: −8 and 3. Together?', 'পথের ঢাল −৮ আর ৩। একসঙ্গে?'], right: '-24', wrong: ['-5', '24'], why: ['One multiplies them.', 'এগুলো গুণ করা হয়।'] },
                { q: ['First test of a new network?', 'নতুন নেটওয়ার্কের প্রথম পরীক্ষা?'], right: ['Can it learn ten examples by heart?', 'দশটি উদাহরণ মুখস্থ করতে পারে?'], wrong: [['Train for a week', 'এক সপ্তাহ train'], ['Buy a graphics card', 'গ্রাফিক্স কার্ড কেনা']], why: ['This finds most bugs in a minute.', 'বেশির ভাগ বাগ এক মিনিটেই ধরা পড়ে।'] }] },
        { id: 'cnn-images', title: ['How a network sees: CNNs', 'নেটওয়ার্ক কীভাবে দেখে: CNN'], min: 25,
            idea: [['A photo of 224 × 224 with three colours has 150,528 numbers. If each were joined with each neuron, there would be far too many weights, and a cat on the left would be something else than a cat on the right. A CNN slides a small window over the picture and looks for the same pattern everywhere.', '২২৪ × ২২৪ মাপের একটি রঙিন ছবিতে থাকে ১,৫০,৫২৮টি সংখ্যা। প্রতিটি সংখ্যাকে প্রতিটি neuron-এর সঙ্গে জুড়লে weight হয়ে যেত অনেক বেশি, আর ছবির বাঁ দিকের বিড়াল আর ডান দিকের বিড়ালকে আলাদা জিনিস মনে হতো। CNN তাই ছোট একটি জানালা পুরো ছবির ওপর দিয়ে সরিয়ে সরিয়ে সবখানে একই নকশা খোঁজে।'],
                ['The first layers find edges, the next corners and textures, the later ones eyes and wheels. Nobody writes these filters, they are learned. More pictures help, and so do cheap changes: flip, crop, brighten. Only such changes that keep the truth: a mirrored "b" is a "d".', 'প্রথম দিকের layer কিনারা খুঁজে পায়, পরেরগুলো কোনা আর বুনট, আরও পরেরগুলো চোখ বা চাকার মতো জিনিস। এই ফিল্টারগুলো কেউ লিখে দেয় না, মডেল নিজেই শেখে। বেশি ছবি দিলে উপকার হয়, আবার একই ছবি উল্টে, কেটে বা উজ্জ্বল করে দিলেও হয়। তবে এমনভাবে বদলাবেন, যাতে মানে না বদলায়। যেমন “b” উল্টে দিলে সেটি “d” হয়ে যায়।']],
            example: { code: `picture          filter        result
0 0 9 9          -1 1          0 9 0
0 0 9 9                        0 9 0
0 0 9 9                        0 9 0       <- found the edge

dense layer    150,528 x 100         = 15 million weights
conv layer     3*3*3 weights + 1, 32 filters = 896 weights

nn.Conv2d(3, 32, kernel_size=3, padding=1)`, note: ['Do one place by hand: −1 × 0 + 1 × 9 = 9.', 'একটি জায়গা নিজের হাতে হিসাব করে দেখুন: −১ × ০ + ১ × ৯ = ৯।'] },
            mistakes: [['Training pictures only in daylight, use at night.', 'দিনের আলোর ছবিতে train, ব্যবহার রাতে।'], ['The network learned the background: all cows stood on grass.', 'নেটওয়ার্ক গরু না চিনে পেছনের ঘাস চিনতে শিখে ফেলা, কারণ সব ছবিতেই গরু ঘাসের ওপর দাঁড়ানো।']],
            task: ['Take a grid of 5 × 5 and a filter for horizontal edges and calculate the result by hand.', '৫ × ৫ মাপের একটি ছক আর আড়াআড়ি কিনারা খোঁজার একটি ফিল্টার নিন। ফল কী হবে, হাতে বের করুন।'], link: 'cs231n',
            quiz: [{ q: ['Why does a CNN need fewer weights?', 'CNN-এ weight কম লাগে কেন?'], right: ['The same filter is used everywhere', 'একই ফিল্টার সবখানে ব্যবহার হয়'], wrong: [['Pictures are small', 'ছবি ছোট'], ['It has no layers', 'এতে layer নেই']], why: ['A pattern is a pattern on the left and on the right.', 'বাঁয়ে হোক ডানে হোক, ছাঁচ একই।'] },
                { q: ['Which change is bad for reading letters?', 'অক্ষর পড়ার কাজে কোন বদল খারাপ?'], right: ['Mirror the picture', 'ছবি আয়নার মতো উল্টানো'], wrong: [['A little brighter', 'একটু উজ্জ্বল'], ['A little larger', 'একটু বড়']], why: ['b becomes d, and the label is wrong.', 'b হয়ে যায় d, label ভুল হয়।'] }] },
        { id: 'embeddings-transformers', title: ['Embeddings, attention, transformers', 'Embedding, attention ও transformer'], min: 30,
            idea: [['A network needs numbers, so each word (or piece of a word) gets a list of learned numbers, an embedding. Words used in similar ways lie close together. You can search with it: "cheap phone" finds "budget mobile" although no word is the same.', 'নেটওয়ার্ক শুধু সংখ্যা বোঝে। তাই প্রতিটি শব্দ, বা শব্দের একটি টুকরো, একটি সংখ্যার তালিকা পায়, যেটি মডেল শিখে নেয়। একে বলে embedding। যেসব শব্দ একই রকম জায়গায় বসে, তাদের তালিকাও কাছাকাছি হয়। এ দিয়ে খোঁজাও যায়: “সস্তা ফোন” লিখলে “কম বাজেটের মোবাইল” পাওয়া যায়, যদিও একটি শব্দও মেলে না।'],
                ['But "bank" by the river is not the bank with money. Attention lets each word look at all others and take in what it needs. A transformer is many such layers. Language models are large transformers trained to guess the next piece of text. So they sound right, which is not the same as being right. Our LLM engineering sector goes on from here.', 'কিন্তু ইংরেজি “bank” শব্দটি নদীর পাড়ও হতে পারে, আবার টাকার ব্যাংকও। Attention প্রতিটি শব্দকে বাকি শব্দগুলোর দিকে তাকিয়ে নিজের দরকারি অংশটুকু নিতে দেয়, তাই মানেটা পরিষ্কার হয়। এমন অনেকগুলো layer মিলে হয় transformer। Language model হলো বড় transformer, যাকে শেখানো হয়েছে লেখার পরের টুকরোটি আন্দাজ করতে। তাই তার কথা শুনতে ঠিক লাগে, কিন্তু শুনতে ঠিক লাগা আর ঠিক হওয়া এক কথা নয়। এর পরের গল্প আমাদের LLM ইঞ্জিনিয়ারিং ক্যারিয়ারে।']],
            example: { code: `            [animal, size]     made-up, real ones have hundreds
cat          0.9   0.2
kitten       0.9   0.1
bus          0.0   0.9

similarity (cosine)   cat-kitten 0.99     cat-bus 0.22

"She sat on the bank and watched the river"
 bank looks at:   river 0.61   sat 0.17   watched 0.09  ...

"The capital of Bangladesh is" -> Dhaka 0.97  a 0.01 ...`, note: ['The model gives a chance to each next piece. One of them is chosen, then it goes on.', 'পরের টুকরো কী কী হতে পারে, মডেল প্রতিটির একটি সম্ভাবনা দেয়। সেখান থেকে একটি বেছে নিয়ে আবার শুরু করে।'] },
            mistakes: [['Believing that a fluent answer is a true one.', 'সাবলীল উত্তর মানেই সত্যি ভাবা।'], ['Training an own language model where a small ready one is enough.', 'ছোট একটি তৈরি মডেলেই কাজ চলে, অথচ নিজে language model বানাতে বসা।']],
            task: ['Turn 50 sentences into embeddings with a free model and find the nearest three to a question of yours.', 'ফ্রি একটি মডেল দিয়ে ৫০টি বাক্যের embedding বানান। তারপর দেখুন আপনার একটি প্রশ্নের সবচেয়ে কাছে কোন তিনটি।'], link: 'mlcc',
            quiz: [{ q: ['What does attention do?', 'Attention কী করে?'], right: ['Each word takes in what it needs from others', 'প্রতিটি শব্দকে অন্য শব্দগুলো থেকে দরকারি অংশটুকু নিতে দেয়'], wrong: [['It makes the text shorter', 'লেখা ছোট করে'], ['It checks facts', 'তথ্য যাচাই করে']], why: ['So "bank" gets its meaning from the sentence.', 'তাই পুরো বাক্য দেখে “bank”-এর ঠিক মানেটা বোঝা যায়।'] },
                { q: ['What was a language model trained to do?', 'Language model কী করতে শেখে?'], right: ['Guess the next piece of text', 'লেখার পরের টুকরো আন্দাজ করা'], wrong: [['Say only true things', 'শুধু সত্যি বলা'], ['Search the web', 'ওয়েব খোঁজা']], why: ['Truth has to be checked separately.', 'সত্যি কি না, আলাদা করে দেখতে হয়।'] }] },
        { id: 'transfer-learning', title: ['Do not start from zero', 'শূন্য থেকে শুরু নয়'], min: 25,
            idea: [['Somebody already trained a network on more than a million pictures. It knows edges, textures, shapes. Take it, remove the last layer, add your own, and train only this with your 300 pictures of leaf diseases. It takes minutes instead of weeks.', 'অন্য কেউ আগেই দশ লাখের বেশি ছবি দিয়ে একটি নেটওয়ার্ককে শিখিয়ে রেখেছেন। সেটি কিনারা, বুনট আর আকার চেনে। আপনি সেটি নিয়ে শেষের layer-টি সরিয়ে নিজের একটি বসান। তারপর আপনার ৩০০টি অসুস্থ পাতার ছবি দিয়ে শুধু ওই অংশটুকু শেখান। কয়েক সপ্তাহের কাজ কয়েক মিনিটেই হয়ে যায়।'],
                ['If it is still not enough, thaw the upper layers and train them with a very small learning rate, or the old knowledge is destroyed. Prepare the pictures as the original did. Look at the licence and at which data it was trained with: prejudices come along too.', 'তাতেও না হলে ওপরের দিকের কয়েকটি layer খুলে দিয়ে খুব ছোট learning rate-এ শেখান। Learning rate বড় হলে আগের শেখা জিনিস নষ্ট হয়ে যাবে। ছবিগুলোও তৈরি করুন মূল মডেলের বেলায় যেভাবে করা হয়েছিল, ঠিক সেভাবে। আর licence দেখে নিন, কোন ডেটায় সে শিখেছে তা-ও দেখুন, কারণ সেই ডেটার পক্ষপাতও সঙ্গে চলে আসে।']],
            example: { code: `from torchvision import models
import torch.nn as nn

w = models.ResNet18_Weights.DEFAULT
net = models.resnet18(weights=w)
for p in net.parameters():
    p.requires_grad = False                 # keep what it knows
net.fc = nn.Linear(net.fc.in_features, 4)   # 4 leaf diseases, new
prepare = w.transforms()                    # the same preparation

300 pictures      from zero 0.41     transfer 0.88
to train          11 million weights      2,052 weights`, note: ['512 × 4 + 4 = 2,052. The two scores are an example, measure your own.', '৫১২ × ৪ + ৪ = ২,০৫২। স্কোর দুটি শুধু উদাহরণ, আপনারটি নিজে মেপে দেখুন।'] },
            mistakes: [['Thawing everything at once with a large rate.', 'বড় rate-এ একবারেই সব খুলে দেওয়া।'], ['Other preparation than the original.', 'আসলটির চেয়ে আলাদাভাবে ছবি তৈরি করা।']],
            task: ['Collect 40 photos each of two things in your kitchen and train with transfer. Then test with photos of a friend.', 'রান্নাঘরের দুটি জিনিসের ৪০টি করে ছবি তুলুন, আর transfer learning দিয়ে মডেল বানান। তারপর বন্ধুর তোলা ছবি দিয়ে পরীক্ষা করুন।'], link: 'fastai',
            quiz: [{ q: ['You have 300 pictures. The best way?', 'আপনার ৩০০ ছবি আছে। ভালো উপায়?'], right: ['A trained network, new last layer', 'Train করা নেটওয়ার্ক, নতুন শেষ layer'], wrong: [['A huge network from zero', 'শূন্য থেকে বিশাল নেটওয়ার্ক'], ['No validation, there are too few', 'কম বলে validation বাদ']], why: ['The general knowledge is already there.', 'সাধারণ জ্ঞানটা আগেই আছে।'] },
                { q: ['Why a small rate for the old layers?', 'পুরোনো layer-এ ছোট rate কেন?'], right: ['So as not to destroy what they know', 'যেন শেখা জিনিস নষ্ট না হয়'], wrong: [['To use more electricity', 'বেশি বিদ্যুৎ খরচ করতে'], ['They are at the end', 'সেগুলো শেষে থাকে']], why: ['They only need a fine adjustment.', 'তাদের শুধু সামান্য ঠিকঠাক লাগে।'] }] }
    ],
    'ship-and-care': [
        { id: 'save-and-serve', title: ['From the notebook to a service', 'নোটবুক থেকে সার্ভিস'], min: 30,
            idea: [['In the notebook age was filled with the median, in the app with 0. Nobody noticed, and all answers became worse. So save cleaning and model as one pipeline and use the same thing in both places. Write next to it: version, date, data, scores, versions of the libraries.', 'Notebook-এ বয়সের খালি ঘরে বসানো হয়েছিল মাঝামাঝি মান, অথচ অ্যাপে বসানো হলো ০। কেউ খেয়াল করেনি, আর সব উত্তর খারাপ হয়ে গেল। তাই ডেটা পরিষ্কার করা আর মডেল, দুটো মিলিয়ে একটি পাইপলাইন হিসেবে জমা রাখুন, আর দুই জায়গাতেই সেটিই ব্যবহার করুন। পাশে লিখে রাখুন ভার্সন, তারিখ, কোন ডেটা, স্কোর, আর কোন library-র কোন ভার্সন।'],
                ['Then: at once for each request, or once a night for all? If the list is needed on Monday, a nightly file is enough and much simpler. For a service check the input, answer with a version, and have a rule in case the model fails. Begin in the shadow: it predicts, nobody acts, you compare.', 'এরপর ভাবুন, উত্তর কি প্রতিটি রিকোয়েস্টে সঙ্গে সঙ্গে লাগবে, নাকি রাতে একবার সবার জন্য বের করলেই হয়? তালিকাটি শুধু সোমবারে লাগলে রাতে একটি ফাইল বানানোই যথেষ্ট, আর অনেক সহজ। সার্ভিস হিসেবে চালালে ইনপুট যাচাই করুন, উত্তরের সঙ্গে ভার্সন দিন, আর মডেল কাজ না করলে কী হবে তার একটি নিয়ম রাখুন। শুরু করুন আড়ালে: মডেল আন্দাজ করবে, কিন্তু কেউ সে অনুযায়ী কাজ করবেন না, আপনি শুধু মিলিয়ে দেখবেন।']],
            example: { code: `joblib.dump(model, "stop-2027-01-05.joblib")     # the WHOLE pipeline

class Student(BaseModel):
    days_present: int = Field(ge=0, le=15)
    distance_km: float = Field(ge=0, le=100)

@app.post("/score")
def score(s: Student):
    row = pd.DataFrame([s.model_dump()])
    p = float(model.predict_proba(row)[0, 1])
    return {"score": round(p, 2), "version": "2027-01-05"}

Test: 20 saved rows must give the same score in both places`, note: ['Load such files only from yourself. A joblib file from a stranger can run code.', 'এমন ফাইল শুধু নিজেরটাই খুলুন। অচেনা কারও joblib ফাইল খুললে তার ভেতরের কোড আপনার কম্পিউটারে চলতে পারে।'] },
            mistakes: [['Writing the cleaning again in another language.', 'ডেটা পরিষ্কারের কাজটি আরেক ভাষায় নতুন করে লেখা।'], ['An answer without a version. Later nobody knows who said it.', 'উত্তরের সঙ্গে ভার্সন না দেওয়া। পরে আর জানা যায় না কোন মডেল উত্তরটি দিয়েছিল।']],
            task: ['Put your best model behind an address on your computer and write the test with 20 rows.', 'আপনার সেরা মডেলটি নিজের কম্পিউটারে একটি ঠিকানায় চালান। তারপর ২০টি সারি দিয়ে একটি test লিখুন।'], link: 'zoomcamp',
            quiz: [{ q: ['Why save the whole pipeline?', 'পুরো পাইপলাইন সেভ করবেন কেন?'], right: ['New data is prepared in the same way', 'নতুন ডেটাও একইভাবে তৈরি হয়'], wrong: [['The file is prettier', 'ফাইল সুন্দর'], ['It learns by itself', 'নিজে নিজে শেখে']], why: ['Else training and use drift apart.', 'না হলে শেখানোর সময় এক রকম হয়, আর ব্যবহারের সময় আরেক রকম।'] },
                { q: ['A list is needed every Monday. The simplest?', 'প্রতি সোমবার একটি তালিকা লাগে। সবচেয়ে সহজ উপায় কোনটি?'], right: ['A job on Sunday night', 'রবিবার রাতে একটি কাজ'], wrong: [['A service with 10 servers', '১০ সার্ভারের সার্ভিস'], ['A phone app', 'ফোনের অ্যাপ']], why: ['Nobody waits for a single answer.', 'কেউ তো একেকটি উত্তরের অপেক্ষায় নেই।'] }] },
        { id: 'watch-drift', title: ['The world moves on: drift', 'জগৎ বদলায়: drift'], min: 25,
            idea: [['A model is a photo of the past. New products, a festival, a price rise, another phone camera: the inputs change, and the score falls without any error message. Watch three things: the inputs, the share of yes, and, as soon as the truth is known, the real score.', 'মডেল হলো অতীতের একটি ছবি। এরপর নতুন পণ্য আসে, উৎসব আসে, দাম বাড়ে, ফোনের ক্যামেরা বদলায়। ইনপুট বদলে যায়, আর কোনো এরর না দেখিয়েই স্কোর কমতে থাকে। তাই তিনটি জিনিস চোখে রাখুন: ইনপুটগুলো কেমন আসছে, কত ভাগ উত্তর “হ্যাঁ” হচ্ছে, আর আসল ফল জানা গেলে সত্যিকারের স্কোর কত।'],
                ['The truth often comes late: whether somebody stops coming, you know after four weeks. Until then the inputs are your early warning. Decide beforehand what to do: look, train anew with fresh data, compare with the old one, and be able to go back. Not every change is harmful, so look before you retrain.', 'আসল ফল প্রায়ই দেরিতে জানা যায়। কেউ আসা বন্ধ করলেন কি না, তা বোঝা যায় চার সপ্তাহ পরে। ততদিন ইনপুটই আপনাকে আগাম সতর্ক করে। সমস্যা দেখলে কী করবেন, আগেই ঠিক রাখুন: আগে কারণ দেখা, নতুন ডেটা দিয়ে আবার শেখানো, পুরোনো মডেলের সঙ্গে মেলানো, আর দরকার হলে পুরোনোটিতে ফিরে যাওয়া। সব বদলই ক্ষতিকর নয়, তাই না দেখে আবার শেখাতে বসবেন না।']],
            example: { code: `week    mean distance   missing   share yes   recall (4 weeks later)
 1          3.1 km         2 %       8 %        0.81
 2          3.2            2 %       9 %        0.80
 3          3.1           31 %      17 %        ?      <- alarm
 4          6.8           30 %      24 %        ?

Week 3: the form got a new field name -> distance empty
Week 4: a second school joined        -> really other students

Week 3: repair the pipeline, NOT retrain
Week 4: collect labels, train anew, compare`, note: ['Half of all "drift" is a broken pipeline. Look there first.', 'অনেক সময় যাকে “drift” ভাবা হয়, সেটি আসলে কোথাও পাইপলাইন ভেঙে যাওয়া। তাই আগে সেখানেই দেখুন।'] },
            mistakes: [['Retraining automatically with broken data.', 'ভাঙা ডেটা দিয়ে মডেলকে নিজে নিজে আবার শিখতে দেওয়া।'], ['Watching the server and never the answers.', 'শুধু সার্ভার চলছে কি না দেখা, কিন্তু উত্তরগুলো কেমন আসছে তা কখনো না দেখা।']],
            task: ['Do the lab. Then write for your model: three numbers per week, a limit for each, and who looks at them.', 'ল্যাবটি করুন। তারপর আপনার মডেলের জন্য লিখুন: প্রতি সপ্তাহে কোন তিনটি সংখ্যা দেখবেন, প্রতিটির সীমা কত, আর কে দেখবেন।'], link: 'awsml',
            quiz: [{ q: ['Suddenly 31 percent of a feature is missing. First', 'হঠাৎ একটি ফিচারের ৩১ শতাংশ নেই। আগে'], right: ['check the pipeline', 'পাইপলাইন দেখব'], wrong: [['retrain', 'আবার train করব'], ['wait a year', 'এক বছর অপেক্ষা']], why: ['Probably something was renamed or broke.', 'সম্ভবত কিছুর নাম বদলেছে বা ভেঙেছে।'] },
                { q: ['Why watch the inputs if you want the score?', 'স্কোর জানতে চাইলে ইনপুট দেখবেন কেন?'], right: ['The truth arrives late', 'সত্যিটা দেরিতে জানা যায়'], wrong: [['It is more beautiful', 'দেখতে সুন্দর'], ['The score is secret', 'স্কোর গোপন']], why: ['Inputs warn weeks earlier.', 'ইনপুট কয়েক সপ্তাহ আগেই সতর্ক করে।'] }] },
        { id: 'model-card-lesson', title: ['The model card: one honest page', 'মডেল কার্ড: এক সৎ পাতা'], min: 20,
            idea: [['A medicine has a leaflet: what for, how much, for whom not. A model needs one too. Purpose, data, scores for each group, known weaknesses, where it must not be used, who answers questions. One page, in plain words.', 'ওষুধের সঙ্গে একটি কাগজ থাকে: কীসের জন্য, কতটুকু খাবেন, কারা খাবেন না। মডেলের সঙ্গেও এমন একটি কাগজ দরকার। তাতে থাকবে কেন বানানো হয়েছে, কোন ডেটা দিয়ে, প্রতিটি দলের স্কোর কত, জানা দুর্বলতা কী কী, কোথায় ব্যবহার করা যাবে না, আর প্রশ্ন থাকলে কাকে জিজ্ঞেস করবেন। এক পাতায়, সহজ কথায়।'],
                ['Write it while you build and not afterwards. The line "not for" protects people best: a model that orders phone calls will one day be used to expel students if nobody forbids it. In a portfolio such a page shows more maturity than another hundredth in the score.', 'এটি মডেল বানানোর সময়ই লিখুন, শেষে গিয়ে নয়। মানুষকে সবচেয়ে বেশি বাঁচায় “কোথায় ব্যবহার করা যাবে না” লাইনটি। কাদের আগে ফোন করতে হবে তা ঠিক করার মডেল দিয়ে একদিন কেউ শিক্ষার্থী বের করেও দিতে পারে, যদি আগে থেকে মানা না থাকে। আর portfolio-তে স্কোর আরও ০.০১ বাড়ানোর চেয়ে এমন একটি পাতা অনেক বেশি পরিণত মনের পরিচয় দেয়।']],
            example: { code: `STOP-RISK 2027-01-05
For        choosing 10 friendly phone calls in week 4
Not for    marks, punishment, expulsion, other schools
Data       3 schools, 2024 to 2026, 2,140 students, 9 % yes
Scores     recall 0.81 city, 0.70 village (n = 61, uncertain)
           rule "3 days missing": 0.55
Weak       new students, long illness
Changes    checked weekly, trained anew each term
Contact    a named teacher; a student may object`, note: ['It names the weak group and how uncertain the number is.', 'কোন দলের বেলায় মডেল দুর্বল তা লেখা আছে, আর সংখ্যাটি কতটা অনিশ্চিত তা-ও।'] },
            mistakes: [['Only advertising: "state of the art".', 'শুধু বিজ্ঞাপন: “সর্বাধুনিক”।'], ['Scores without the number of cases.', 'কয়টি ঘটনা, না লিখে স্কোর দেওয়া।']],
            task: ['Write the card for one of your models. Let somebody without technical knowledge tell you what it is for and what not.', 'আপনার একটি মডেলের জন্য এমন কার্ড লিখুন। তারপর প্রযুক্তি জানেন না এমন কাউকে পড়তে দিন। তিনি কি বলতে পারেন মডেলটি কোন কাজে লাগে আর কোন কাজে নয়?'], link: 'cards',
            quiz: [{ q: ['Which line protects people most?', 'কোন লাইনটি মানুষকে সবচেয়ে বেশি বাঁচায়?'], right: ['Not for', '“এ কাজে নয়”'], wrong: [['The name', 'নাম'], ['The date', 'তারিখ']], why: ['Models are happily used for other things.', 'মডেল প্রায়ই অন্য কাজে লাগানো হয়।'] },
                { q: ['When do you write it?', 'কখন লিখবেন?'], right: ['While building', 'বানানোর সময়'], wrong: [['After the first scandal', 'প্রথম কেলেঙ্কারির পরে'], ['Never', 'কখনো না']], why: ['Then you still know what you decided and why.', 'তখনও মনে থাকে কী ঠিক করেছিলেন আর কেন।'] }] },
        { id: 'human-review', title: ['A way to say no', '“না” বলার পথ'], min: 20,
            idea: [['A model refuses a loan. The person asks: why? And whom can I talk to? If the answer is "the computer", you built something bad. For decisions about money, health, school and work, a person must be able to look at it, understand it and change it.', 'মডেল একজনের ঋণের আবেদন ফিরিয়ে দিল। তিনি জানতে চাইলেন, কেন? আর এ নিয়ে কার সঙ্গে কথা বলব? উত্তর যদি হয় “কম্পিউটার বলেছে”, তাহলে আপনি খারাপ কিছু বানিয়েছেন। টাকা, স্বাস্থ্য, স্কুল আর চাকরির সিদ্ধান্তে এমন একজন মানুষ থাকতেই হবে, যিনি ব্যাপারটা দেখতে, বুঝতে আর বদলাতে পারেন।'],
                ['A person who only clicks "ok" 400 times a day is not a check. Give them time, the reasons and the right to disagree, and count how often they do. Let the model decide alone only in clear, harmless cases, pass on the uncertain ones, and learn from the corrections. In many countries laws demand this too; look up the rules for your field.', 'যিনি দিনে ৪০০ বার শুধু “ok” চাপেন, তিনি আসলে কিছুই যাচাই করছেন না। তাঁকে সময় দিন, কারণ দেখান, দ্বিমত করার অধিকার দিন, আর গুনে দেখুন কতবার তিনি দ্বিমত করছেন। মডেলকে একা সিদ্ধান্ত নিতে দিন শুধু যেখানে ব্যাপারটা পরিষ্কার আর ক্ষতির ভয় নেই। অনিশ্চিত ঘটনা মানুষের কাছে পাঠান, আর তাঁদের সংশোধন থেকে মডেলকে শেখান। অনেক দেশে আইনও এটাই চায়, তাই আপনার ক্ষেত্রের নিয়মগুলো দেখে নিন।']],
            example: { code: `score of the loan helper
0.00 - 0.20   approve by itself (small sums)
0.20 - 0.60   a person decides, sees the 3 strongest reasons
0.60 - 1.00   a person decides, NEVER an automatic no

Letter: "The main reason was the short time in your present job.
 If something is wrong, call ... A person will look at it again
 within 5 days."

Counted per month: 212 looked at, 31 changed, 9 complaints, 4 right`, note: ['31 changes are not a failure. They are the best new examples you can get.', '৩১টি সিদ্ধান্ত বদলানো ব্যর্থতা নয়। মডেলকে পরে শেখানোর জন্য এগুলোই সবচেয়ে ভালো উদাহরণ।'] },
            mistakes: [['A complaint address that nobody reads.', 'এমন অভিযোগের ঠিকানা, যা কেউ পড়ে না।'], ['Reasons made up afterwards that do not come from the model.', 'পরে বানানো কারণ, যা মডেল থেকে আসেনি।']],
            task: ['Take a model about people. Write the three zones, the letter and what you count every month.', 'মানুষকে নিয়ে সিদ্ধান্ত নেয় এমন একটি মডেল ভাবুন। তার তিনটি পথ, মানুষটির কাছে যে চিঠি যাবে, আর প্রতি মাসে কী কী গুনবেন, লিখুন।'], link: 'fairness',
            quiz: [{ q: ['When may the model decide alone?', 'মডেল একা কখন সিদ্ধান্ত নিতে পারে?'], right: ['In clear, harmless cases', 'পরিষ্কার, নিরীহ ঘটনায়'], wrong: [['Always, it is quicker', 'সব সময়, দ্রুত বলে'], ['When refusing medical help', 'চিকিৎসা না দেওয়ার বেলায়']], why: ['A mistake can then easily be repaired.', 'তখন ভুল সহজে শোধরানো যায়।'] },
                { q: ['A reviewer never disagrees in 400 cases. This may mean', '৪০০টি ঘটনায় যিনি দেখছেন তিনি একবারও দ্বিমত করেননি। এর মানে কী হতে পারে?'], right: ['nobody really looks', 'কেউ আসলে দেখছেন না'], wrong: [['the model is surely perfect', 'মডেল নিশ্চিত নিখুঁত'], ['there were no cases', 'কোনো ঘটনাই ছিল না']], why: ['Check with a few planted mistakes.', 'ইচ্ছা করে কয়েকটি ভুল ঢুকিয়ে দেখুন, তিনি ধরতে পারেন কি না।'] }] }
    ]
});
