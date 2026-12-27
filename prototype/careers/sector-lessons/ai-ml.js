// Lessons of the ai-ml sector. Format: careers/sector-lessons.js.
SectorLessons.add('ai-ml', {
    'maths-and-tools': [
        { id: 'vectors-matrices', title: ['Vectors and matrices without fear', 'ভয় ছাড়া vector ও matrix'], min: 25,
            idea: [['A flat with 80 square metres, 3 rooms and 5 km to the centre is the list [80, 3, 5]. That is a vector. Many flats under each other are a matrix. Most models do one thing with it: multiply each number by a weight and add up.', '৮০ বর্গমিটার, ৩ ঘর, শহর থেকে ৫ কিমি দূরের একটি ফ্ল্যাট মানে তালিকা [80, 3, 5]। এটিই vector। অনেক ফ্ল্যাট একটির নিচে একটি রাখলে matrix। বেশির ভাগ model একটিই কাজ করে: প্রতি সংখ্যাকে একটি weight দিয়ে গুণ করে যোগ করে।'],
                ['This multiply and add is the dot product. For all flats at once it is a matrix times a vector. The rule for sizes saves hours: (rows, 3) times (3) works, (rows, 3) times (4) does not. When a program fails, print the shapes first.', 'এই গুণ আর যোগের নাম dot product। সব ফ্ল্যাটের জন্য একসঙ্গে করলে matrix গুণ vector। মাপের নিয়মটি অনেক সময় বাঁচায়: (সারি, 3) গুণ (3) হয়, (সারি, 3) গুণ (4) হয় না। প্রোগ্রাম না চললে আগে shape দেখুন।']],
            example: { code: `import numpy as np
X = np.array([[80, 3, 5],
              [50, 2, 1]])          # shape (2, 3)
w = np.array([1.0, 10.0, -2.0])     # shape (3,)
b = 20

print(X @ w + b)      # [120.  88.]

by hand: 80*1 + 3*10 + 5*(-2) + 20 = 120`, note: ['Do one row by hand each time you meet a new formula. After that trust NumPy.', 'নতুন সূত্র পেলে এক সারি হাতে করে দেখুন। তারপর NumPy-কে বিশ্বাস করুন।'] },
            mistakes: [['X * w instead of X @ w. The first only multiplies place by place and does not add.', 'X @ w-এর বদলে X * w লেখা। প্রথমটি শুধু জায়গা ধরে গুণ করে, যোগ করে না।'], ['Learning all of linear algebra before the first model.', 'প্রথম model-এর আগেই পুরো linear algebra শিখতে যাওয়া।']],
            task: ['Invent four flats and weights. Calculate all prices by hand and then with one line of NumPy.', 'চারটি ফ্ল্যাট আর weight ভেবে নিন। সব দাম হাতে বের করুন, তারপর NumPy-র এক লাইনে।'], link: 'cs229',
            quiz: [{ q: ['[2, 3] and [4, 1]: the dot product?', '[2, 3] আর [4, 1]: dot product কত?'], right: '11', wrong: ['10', '[8, 3]'], why: ['2 × 4 + 3 × 1.', '২ × ৪ + ৩ × ১।'] },
                { q: ['X has shape (100, 5). Which weight vector fits?', 'X-এর shape (100, 5)। কোন weight মিলবে?'], right: '(5,)', wrong: ['(100,)', '(6,)'], why: ['One weight per feature.', 'প্রতি feature-এ একটি weight।'] }] },
        { id: 'slope-idea', title: ['The slope: which way is down?', 'ঢাল: নিচে কোন দিকে?'], min: 20,
            idea: [['You stand on a hill in fog and want to go down. You feel with your foot where it falls and take a step there. Training is the same: the height is the error, and the slope says for each weight in which direction the error falls.', 'কুয়াশায় পাহাড়ে দাঁড়িয়ে নিচে নামতে চান। পা দিয়ে দেখেন কোন দিকে নামে, সেদিকে এক পা দেন। Training ঠিক এমন: উচ্চতা হলো ভুল, আর ঢাল বলে প্রতি weight কোন দিকে নিলে ভুল কমে।'],
                ['You do not need to know all rules of calculus. You can measure a slope: change the number a tiny bit and see how much the result changes. If the slope is positive, make the weight smaller. If it is negative, larger. Near zero you are at the bottom, or on a flat place.', 'Calculus-এর সব নিয়ম লাগে না। ঢাল মেপেই দেখা যায়: সংখ্যাটি একটু বদলে দেখুন ফল কত বদলায়। ঢাল ধনাত্মক হলে weight কমান, ঋণাত্মক হলে বাড়ান। শূন্যের কাছে হলে আপনি তলায়, অথবা সমান জায়গায়।']],
            example: { code: `def error(w):
    return (3 * w - 12) ** 2        # best at w = 4

def slope(f, w, h=1e-5):
    return (f(w + h) - f(w - h)) / (2 * h)

print(slope(error, 2))    # about -36   -> make w larger
print(slope(error, 5))    # about  18   -> make w smaller
print(slope(error, 4))    # about   0   -> at the bottom`, note: ['With this trick you can also check whether a formula you derived is right.', 'এই কৌশলে নিজের বের করা সূত্র ঠিক কি না, তা-ও মিলিয়ে দেখা যায়।'] },
            mistakes: [['Going up the slope: w + instead of w −.', 'ঢাল বেয়ে ওপরে ওঠা: w − এর বদলে w +।'], ['Thinking slope zero always means the best place.', 'ঢাল শূন্য মানেই সেরা জায়গা ভাবা।']],
            task: ['Draw the error for w from 0 to 8. Mark the three points and their slopes.', 'w ০ থেকে ৮ পর্যন্ত নিয়ে ভুলের ছবি আঁকুন। তিনটি বিন্দু আর তাদের ঢাল দেখান।'], link: 'mlcc',
            quiz: [{ q: ['The slope is −8. What do you do with the weight?', 'ঢাল −৮। Weight কী করবেন?'], right: ['Make it larger', 'বাড়াব'], wrong: [['Make it smaller', 'কমাব'], ['Leave it', 'রেখে দেব']], why: ['The error falls to the right.', 'ডান দিকে গেলে ভুল কমে।'] },
                { q: ['What does a very steep slope mean?', 'খুব খাড়া ঢাল মানে কী?'], right: ['This weight changes the error strongly', 'এই weight ভুলকে অনেক বদলায়'], wrong: [['The model is finished', 'Model শেষ'], ['The data is empty', 'Data খালি']], why: ['A small step has a large effect.', 'ছোট এক পায়েও বড় ফল।'] }] },
        { id: 'look-first', title: ['Look at the numbers before any model', 'Model-এর আগে সংখ্যা দেখুন'], min: 25,
            idea: [['Print for each column: smallest, largest, mean, spread, number of gaps. An age of −1, a price of 999999, a "country" column with 40 spellings: a model does not complain, it quietly learns the nonsense. One hour here is worth more than a week of tuning.', 'প্রতি কলামে দেখুন: সবচেয়ে ছোট, সবচেয়ে বড়, গড়, ছড়ানো, কয়টি ফাঁক। বয়স −1, দাম 999999, দেশের নামের ৪০ রকম বানান: model অভিযোগ করে না, চুপচাপ আজেবাজেটাই শেখে। এখানকার এক ঘণ্টা এক সপ্তাহের tuning-এর চেয়ে দামি।'],
                ['Then look at the label. How often is it yes? 3 percent yes needs other numbers than half and half. And read 30 examples with your own eyes, wrong labels included. If you cannot tell which answer is right, the model cannot learn it either.', 'তারপর label দেখুন। কতবার “হ্যাঁ”? ৩ শতাংশ হলে মাপার উপায় আলাদা, অর্ধেক-অর্ধেক হলে আলাদা। আর ৩০টি উদাহরণ নিজের চোখে পড়ুন, ভুল label সহ। আপনি নিজেই ঠিক উত্তর বলতে না পারলে model-ও শিখতে পারবে না।']],
            example: { code: `import pandas as pd
df = pd.read_csv("patients.csv")
print(df.describe().T[["count", "min", "mean", "std", "max"]])
print(df["sick"].value_counts(normalize=True))
df.sample(30, random_state=1)

          count   min   mean   std    max
age         980    -1   41.2  18.9    204      <- two impossible values
pulse       760    48   77.0  11.0    131      <- 240 are missing
sick  0  0.97   1  0.03`, note: ['Why are 240 pulses missing? Perhaps they were only measured for people who looked ill.', '২৪০টি pulse নেই কেন? হয়তো শুধু অসুস্থ মনে হলে মাপা হয়েছে।'] },
            mistakes: [['Going to the model at once because it is more fun.', 'মজা বেশি বলে সোজা model-এ যাওয়া।'], ['Filling gaps without asking why they are there.', 'কেন ফাঁক, না ভেবেই ভরে দেওয়া।']],
            task: ['Take a public data set. Write ten things that surprise you before you train anything.', 'খোলা একটি data set নিন। কিছু train করার আগে অবাক করা দশটি জিনিস লিখুন।'], link: 'kpandas',
            quiz: [{ q: ['Largest age is 204. You', 'সবচেয়ে বড় বয়স ২০৪। আপনি'], right: ['find out where it comes from', 'কোথা থেকে এল খুঁজবেন'], wrong: [['train quickly', 'দ্রুত train করবেন'], ['multiply all by two', 'সব দ্বিগুণ করবেন']], why: ['It may be one error of many.', 'এমন ভুল আরও থাকতে পারে।'] },
                { q: ['Only 3 percent are yes. "Always no" is right in', 'মাত্র ৩ শতাংশ “হ্যাঁ”। “সব সময় না” বললে ঠিক হয়'], right: '97 %', wrong: ['3 %', '50 %'], why: ['So accuracy alone says little.', 'তাই শুধু accuracy প্রায় কিছু বলে না।'] }] },
        { id: 'sklearn-pattern', title: ['fit, predict: the pattern of scikit-learn', 'fit, predict: scikit-learn-এর ছাঁচ'], min: 25,
            idea: [['Nearly every classic model works with the same words: make it, fit it on training data, predict for new data, score. So you can exchange a model in one line. Learn the pattern once, not twenty libraries.', 'প্রায় সব classic model একই শব্দে চলে: বানান, training data-তে fit, নতুন data-তে predict, তারপর score। তাই এক লাইনেই model বদলানো যায়। বিশটি library নয়, ছাঁচটি একবার শিখুন।'],
                ['Put preparation and model into one Pipeline. It fills gaps, turns words into columns (one-hot) and scales numbers, and learns all this only from the training part. This prevents the commonest hidden mistake. A fixed random_state makes your result repeatable.', 'প্রস্তুতি আর model এক Pipeline-এ রাখুন। এটি ফাঁক ভরে, শব্দকে কলাম বানায় (one-hot), সংখ্যা scale করে, আর এসব শেখে শুধু training অংশ থেকে। সবচেয়ে বেশি হওয়া লুকানো ভুলটি এতে আটকায়। random_state ঠিক করে দিলে ফল আবার একই আসে।']],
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
print(model.predict_proba(X_test)[:3, 1])`, note: ['City becomes one column per city with 0 or 1. The numbers 1, 2, 3 would pretend an order.', 'City থেকে হয় শহরপ্রতি এক কলাম, মান ০ বা ১। ১, ২, ৩ লিখলে মিথ্যা একটি ক্রম তৈরি হতো।'] },
            mistakes: [['fit_transform on all data before the split.', 'ভাগ করার আগে সব data-তে fit_transform।'], ['Calling fit again on the test data.', 'Test data-তে আবার fit করা।']],
            task: ['Train with this pattern, then replace the model by a RandomForestClassifier. How many lines changed?', 'এই ছাঁচে train করুন, তারপর model বদলে RandomForestClassifier দিন। কয় লাইন বদলাল?'], link: 'inria',
            quiz: [{ q: ['On which data do you call fit?', 'fit কোন data-তে?'], right: ['Training data', 'Training data'], wrong: [['Test data', 'Test data'], ['All data', 'সব data']], why: ['The rest must stay unknown.', 'বাকিটা অজানা থাকতে হবে।'] },
                { q: ['How do you give "city" to a linear model?', 'Linear model-কে “city” কীভাবে দেবেন?'], right: 'one-hot', wrong: ['1, 2, 3, 4', ['Not at all', 'দেওয়াই যায় না']], why: ['Cities have no order.', 'শহরের কোনো ক্রম নেই।'] }] }
    ],
    'data-and-leakage': [
        { id: 'frame-problem', title: ['Turn a wish into a prediction', 'চাওয়াকে prediction বানান'], min: 20,
            idea: [['"Use AI for our school" is a wish. "In week 4, predict which students will probably stop coming before week 8, so that a teacher calls the ten most likely" is a problem you can solve. It has features, a label, a moment and an action.', '“আমাদের স্কুলে AI চাই” একটি চাওয়া। “চতুর্থ সপ্তাহে বলুন কোন ছাত্ররা সম্ভবত অষ্টম সপ্তাহের আগে আসা বন্ধ করবে, যেন শিক্ষক সবচেয়ে ঝুঁকির দশজনকে ফোন করেন”, এটি সমাধান করা যায়। এতে feature আছে, label আছে, সময় আছে, কাজ আছে।'],
                ['Ask also whether you need learning at all. If a rule such as "missed three days" does it, take the rule: it is free and everybody understands it. Learning pays when there are many examples, many small hints and a mistake is not a catastrophe.', 'ভাবুন machine learning আদৌ লাগে কি না। “তিন দিন আসেনি”, এমন নিয়মেই কাজ হলে নিয়মটিই নিন: বিনামূল্যে, আর সবাই বোঝে। Learning পোষায় যখন উদাহরণ অনেক, ছোট ছোট ইঙ্গিত অনেক, আর ভুলে বিপর্যয় হয় না।']],
            example: { code: `Who acts?     class teacher, every Monday of week 4
Predict       stops before week 8: yes or no
Features      days present, homework, distance, marks so far
Not allowed   final mark, date of leaving, "reason for leaving"
Action        phone call to the 10 with the highest score
If wrong      one friendly call too many         -> acceptable
Rule today    "3 days missing"  finds 22 of 40`, note: ['The last line is the number that your model has to beat.', 'শেষ লাইনের সংখ্যাটিই আপনার model-কে হারাতে হবে।'] },
            mistakes: [['A prediction on which nobody acts.', 'এমন prediction, যা দেখে কেউ কিছু করে না।'], ['A label that only looks like the goal, such as clicks for satisfaction.', 'লক্ষ্যের মতো শুধু দেখতে এমন label, যেমন সন্তুষ্টির জায়গায় click।']],
            task: ['Frame three problems of your surroundings in these seven lines. For which one is a rule enough?', 'আশপাশের তিনটি সমস্যা এই সাত লাইনে লিখুন। কোনটিতে নিয়মই যথেষ্ট?'], link: 'mlcc',
            quiz: [{ q: ['What is the label here?', 'এখানে label কোনটি?'], right: ['Stops before week 8', 'অষ্টম সপ্তাহের আগে বন্ধ করে'], wrong: [['Days present', 'কত দিন এসেছে'], ['Distance', 'দূরত্ব']], why: ['It is what you want to know.', 'আপনি এটিই জানতে চান।'] },
                { q: ['A simple rule already does the job. You', 'সহজ নিয়মেই কাজ হয়। আপনি'], right: ['use the rule', 'নিয়মটিই নেবেন'], wrong: [['build a deep network', 'গভীর network বানাবেন'], ['collect a year of data', 'এক বছর data জমাবেন']], why: ['It is cheap and easy to explain.', 'সস্তা আর সহজে বোঝানো যায়।'] }] },
        { id: 'moment-leakage', title: ['The answer hidden in the question', 'প্রশ্নের ভেতরেই উত্তর'], min: 25,
            idea: [['Your model has 99 percent. Do not celebrate, search. Often a column contains the answer: "date of leaving" is only filled for those who left. In real use this column is empty, and the model is worthless. This is leakage.', 'Model ৯৯ শতাংশ ঠিক। উৎসব নয়, খোঁজ করুন। প্রায়ই কোনো কলামেই উত্তর লুকানো: “ছাড়ার তারিখ” শুধু যারা ছেড়েছে তাদেরই আছে। আসল ব্যবহারে কলামটি খালি, আর model অকাজের। এর নাম leakage।'],
                ['The cure is one question for each column: did I already know this at the moment of the prediction? Leakage also comes by the back door: the same patient in training and test, scaling before the split, a random split of data in time. If one feature is far stronger than all others, look at it first.', 'ওষুধ একটিই প্রশ্ন, প্রতি কলামের জন্য: prediction-এর মুহূর্তে এটি কি জানা ছিল? Leakage পেছনের দরজা দিয়েও আসে: একই রোগী training আর test-এ, ভাগের আগে scale, সময়ের data এলোমেলো ভাগ। একটি feature বাকিদের চেয়ে অনেক শক্তিশালী হলে আগে সেটিই দেখুন।']],
            example: { code: `Moment: Monday of week 4

attendance weeks 1 to 3       known         ok
average of all 12 weeks       weeks 4-12!   leak
number of reminder letters    sent later    leak
distance to school            known         ok
status = "inactive"           set afterwards leak

all columns       accuracy 0.99
without leaks     accuracy 0.81     <- the honest number`, note: ['0.81 is worse on paper and the only one that works on Monday.', 'কাগজে ০.৮১ খারাপ, কিন্তু সোমবারে কাজ করে শুধু এটিই।'] },
            mistakes: [['Being glad about a perfect score.', 'নিখুঁত score দেখে খুশি হওয়া।'], ['Photos of the same person in both parts.', 'একই মানুষের ছবি দুই অংশেই থাকা।']],
            task: ['Do the lab. Then write behind each column of your own table when it becomes known.', 'Lab-টি করুন। তারপর নিজের table-এর প্রতি কলামের পাশে লিখুন কবে জানা যায়।'], link: 'pitfalls',
            quiz: [{ q: ['Predict illness. Which feature leaks?', 'অসুখ predict করবেন। কোন feature-এ leak?'], right: ['Medicine given for it', 'এর জন্য দেওয়া ওষুধ'], wrong: [['Age', 'বয়স'], ['Temperature on arrival', 'আসার সময়ের তাপমাত্রা']], why: ['It is given after the diagnosis.', 'রোগ ধরা পড়ার পরেই ওষুধ দেওয়া হয়।'] },
                { q: ['10 pictures of each patient. How do you split?', 'প্রতি রোগীর ১০টি ছবি। কীভাবে ভাগ করবেন?'], right: ['By patient', 'রোগী ধরে'], wrong: [['By picture at random', 'ছবি ধরে এলোমেলো'], ['By file size', 'ফাইলের মাপ ধরে']], why: ['Else the model recognises the person.', 'না হলে model মানুষটিকেই চিনে ফেলে।'] }] },
        { id: 'three-parts', title: ['Train, validation, test', 'তিন ভাগ: train, validation, test'], min: 20,
            idea: [['Practice questions, a trial exam and the real exam. With the training part the model learns. With the validation part you choose: which model, which settings. The test part you open once at the end. If you look ten times and choose each time, it has become a trial exam.', 'অনুশীলনের প্রশ্ন, model test, আসল পরীক্ষা। Training অংশে model শেখে। Validation অংশে আপনি বাছেন: কোন model, কোন setting। Test অংশ খুলবেন একবার, শেষে। দশবার দেখে প্রতিবার বাছলে সেটিও model test হয়ে গেছে।'],
                ['Often 70, 15 and 15 percent. With millions of rows 1 percent is enough for a test. Use stratify when yes is rare. And if the model will work in the future, cut by time: learn from January to October, choose in November, test in December.', 'প্রায়ই ৭০, ১৫ ও ১৫ শতাংশ। লাখ লাখ সারি হলে test-এ ১ শতাংশই যথেষ্ট। “হ্যাঁ” কম হলে stratify দিন। আর model ভবিষ্যতে কাজ করবে, এমন হলে সময় ধরে কাটুন: জানুয়ারি থেকে অক্টোবর শেখা, নভেম্বরে বাছা, ডিসেম্বরে test।']],
            example: { code: `train = df[df.day <  "2026-11-01"]
valid = df[(df.day >= "2026-11-01") & (df.day < "2026-12-01")]
test  = df[df.day >= "2026-12-01"]

                 valid   test
baseline         0.71
logistic         0.80
forest, depth 8  0.83    0.81     <- opened once, reported
forest, depth 30 0.79`, note: ['The test is usually a little lower. If it is much lower, look for a reason before you go on.', 'Test সাধারণত একটু কম হয়। অনেক কম হলে এগোনোর আগে কারণ খুঁজুন।'] },
            mistakes: [['Reporting the best validation number as the result.', 'সেরা validation সংখ্যাকেই ফল হিসেবে দেওয়া।'], ['Random split for a forecast.', 'ভবিষ্যৎ বলার কাজে এলোমেলো ভাগ।']],
            task: ['Split one table once at random and once by time. How different are the scores, and why?', 'একই table একবার এলোমেলো, একবার সময় ধরে ভাগ করুন। Score কত আলাদা, কেন?'], link: 'mlcc',
            quiz: [{ q: ['With which part do you choose the settings?', 'Setting বাছবেন কোন অংশে?'], right: 'Validation', wrong: ['Test', ['All together', 'সব একসঙ্গে']], why: ['The test must stay new.', 'Test নতুন থাকতে হবে।'] },
                { q: ['Forecast of next month\'s sales. The split?', 'আগামী মাসের বিক্রির forecast। ভাগ?'], right: ['By time', 'সময় ধরে'], wrong: [['At random', 'এলোমেলো'], ['By shop name', 'দোকানের নাম ধরে']], why: ['In life you do not know the future either.', 'বাস্তবেও তো ভবিষ্যৎ জানা থাকে না।'] }] },
        { id: 'baseline-first', title: ['Beat the simplest rule first', 'আগে সবচেয়ে সহজ নিয়মকে হারান'], min: 15,
            idea: [['"Our model is 95 percent right" says nothing until you know what a stupid rule reaches. For yes or no: always the more frequent answer. For a number: the mean, or for a series the value of yesterday or of last week. These are written in a minute.', '“আমাদের model ৯৫ শতাংশ ঠিক”, এতে কিছু বোঝা যায় না, যতক্ষণ না জানা যায় একটি বোকা নিয়ম কত পায়। হ্যাঁ-না হলে: সব সময় বেশি আসা উত্তর। সংখ্যা হলে: গড়, আর সময়ের data হলে গতকাল বা গত সপ্তাহের মান। লিখতে এক মিনিট।'],
                ['Many proud models lose against "same as last Monday". Better to know that on the first day. The baseline also tests your whole path: loading, splitting, scoring. And it shows how much there is to win, and if it is worth the work.', 'অনেক গর্বের model-ও “গত সোমবারের মতোই”-এর কাছে হারে। প্রথম দিনেই তা জানা ভালো। Baseline আপনার পুরো পথটাও পরীক্ষা করে: load, ভাগ, score। আর দেখায় কতটুকু জেতার আছে, খাটুনি পোষায় কি না।']],
            example: { code: `from sklearn.dummy import DummyClassifier
dummy = DummyClassifier(strategy="most_frequent").fit(X_train, y_train)
print(dummy.score(X_valid, y_valid))            # 0.95

Sales of tomorrow, average error in pieces
  always the mean           38
  same as yesterday         29
  same day last week        17      <- strong!
  our first model           19      <- not good enough yet
  our model + last week     13`, note: ['The strong rule became a feature of the model. That is a very common way to improve.', 'শক্ত নিয়মটিই model-এর feature হয়ে গেল। উন্নতির খুব চেনা একটি পথ।'] },
            mistakes: [['Hiding the baseline from the report.', 'Report-এ baseline-এর কথা না লেখা।'], ['Comparing with a baseline measured on other data.', 'অন্য data-তে মাপা baseline-এর সঙ্গে তুলনা।']],
            task: ['Write two stupid rules for your problem and measure them. Only then train.', 'আপনার সমস্যার দুটি বোকা নিয়ম লিখে মাপুন। তারপরেই train করুন।'], link: 'kintro',
            quiz: [{ q: ['95 percent are "no". A model with 95 percent accuracy is', '৯৫ শতাংশ “না”। ৯৫ শতাংশ accuracy-র model'], right: ['no better than always "no"', '“সব সময় না”-এর চেয়ে ভালো নয়'], wrong: [['very good', 'খুব ভালো'], ['perfect', 'নিখুঁত']], why: ['The rule reaches the same.', 'নিয়মটিও একই পায়।'] },
                { q: ['A good baseline for bread sales on Friday?', 'শুক্রবার রুটি বিক্রির ভালো baseline?'], right: ['Last Friday', 'গত শুক্রবার'], wrong: [['Always 0', 'সব সময় ০'], ['A random number', 'এলোমেলো সংখ্যা']], why: ['Weekdays repeat.', 'সপ্তাহের দিনগুলো ঘুরে আসে।'] }] }
    ],
    'linear-models': [
        { id: 'linear-regression', title: ['A line through the cloud', 'বিন্দুর মেঘে একটি রেখা'], min: 25,
            idea: [['Linear regression draws the line that lies best between the points: price = 0.9 × size + 15. A weight tells you how much the answer changes when this feature grows by one and all others stay. That is why this model is still loved: you can read it.', 'Linear regression বিন্দুগুলোর মাঝে সবচেয়ে মানানসই রেখা টানে: দাম = ০.৯ × মাপ + ১৫। Weight বলে, বাকি সব এক রেখে এই feature এক বাড়লে উত্তর কত বদলায়। তাই model-টি এখনো প্রিয়: একে পড়া যায়।'],
                ['It only knows straight lines. If the world bends, give it bent features, such as size squared or the logarithm. Do not trust it far outside your data: the line says that a flat of 0 square metres costs 15. And a weight is not a cause.', 'এটি শুধু সোজা রেখা চেনে। বাস্তব বাঁকা হলে বাঁকা feature দিন, যেমন মাপের বর্গ বা logarithm। Data-র অনেক বাইরে বিশ্বাস করবেন না: রেখা বলে ০ বর্গমিটার ফ্ল্যাটের দাম ১৫। আর weight মানেই কারণ নয়।']],
            example: { code: `from sklearn.linear_model import LinearRegression
size  = [[30], [50], [70], [90]]
price = [42, 60, 78, 96]              # in lakh, made-up

m = LinearRegression().fit(size, price)
print(m.coef_, m.intercept_)          # [0.9] 15.0
print(m.predict([[60]]))              # [69.]
print(m.predict([[1000]]))            # [915.]  do not believe this`, note: ['60 lies between the examples, 1000 far outside.', '৬০ উদাহরণগুলোর মাঝে, ১০০০ অনেক বাইরে।'] },
            mistakes: [['Comparing weights of features with different units.', 'আলাদা একক-এর feature-এর weight মেলানো।'], ['Two features that say the same, such as size in metres and in feet. Their weights then become wild.', 'একই কথা বলা দুটি feature, যেমন মিটারে ও ফুটে মাপ। তখন weight এলোমেলো হয়।']],
            task: ['Collect ten prices of used phones with age. Fit a line. What does the weight say in one sentence?', 'পুরোনো দশটি ফোনের দাম আর বয়স নিন। রেখা বসান। Weight-টি এক বাক্যে কী বলে?'], link: 'mlspec',
            quiz: [{ q: ['price = 2 × size + 10. Size 20?', 'দাম = ২ × মাপ + ১০। মাপ ২০ হলে?'], right: '50', wrong: ['40', '32'], why: ['2 × 20 + 10.', '২ × ২০ + ১০।'] },
                { q: ['What does the weight 2 mean?', 'Weight ২ মানে কী?'], right: ['One more in size adds 2 to the price', 'মাপ এক বাড়লে দাম ২ বাড়ে'], wrong: [['The price is 2', 'দাম ২'], ['2 examples', '২টি উদাহরণ']], why: ['With everything else unchanged.', 'বাকি সব একই থাকলে।'] }] },
        { id: 'loss-functions', title: ['How wrong is the model?', 'Model কতটা ভুল?'], min: 20,
            idea: [['The model needs one number to make smaller: the loss. For numbers take the mean of the squared errors (MSE). A mistake of 10 counts a hundred times a mistake of 1, so it fears large errors. The mean absolute error (MAE) counts them simply and is not pulled by one crazy value.', 'Model-এর কমানোর জন্য একটি সংখ্যা লাগে: loss। সংখ্যা predict করলে নিন ভুলের বর্গের গড় (MSE)। ১০-এর ভুল ১-এর ভুলের একশ গুণ গোনা হয়, তাই এটি বড় ভুলকে ভয় পায়। ভুলের সাধারণ গড় (MAE) সোজাসুজি গোনে, একটি পাগলাটে মান একে টানে না।'],
                ['For yes or no there is log loss: being surely wrong is punished very hard. Saying 0.99 and being wrong costs far more than 0.6 and being wrong. The loss is for the machine. For people report something they can feel: "on average 6 minutes off".', 'হ্যাঁ-না হলে আছে log loss: নিশ্চিত হয়ে ভুল করলে কড়া শাস্তি। ০.৯৯ বলে ভুল করলে ০.৬ বলে ভুল করার চেয়ে অনেক বেশি খরচ। Loss machine-এর জন্য। মানুষকে বলুন যা বোঝা যায়: “গড়ে ৬ মিনিট এদিক-ওদিক”।']],
            example: { code: `true      10   20   30
model A   12   18   33     errors 2, 2, 3
model B   10   20   37     errors 0, 0, 7

        MAE     MSE
A       2.33    5.67
B       2.33    16.33     the same mean error, but one large miss

log loss when the truth is yes
said 0.9 -> 0.11      said 0.6 -> 0.51      said 0.01 -> 4.61`, note: ['For an ambulance B is worse. For the length of a film it may not matter.', 'Ambulance-এর সময়ে B খারাপ। সিনেমার দৈর্ঘ্যে হয়তো কিছু যায় আসে না।'] },
            mistakes: [['Telling the customer "MSE is 5.67".', 'গ্রাহককে “MSE ৫.৬৭” বলা।'], ['MSE with a few wrong giant values in the data.', 'Data-তে কয়েকটি ভুল বিশাল মান রেখে MSE নেওয়া।']],
            task: ['Calculate MAE and MSE by hand for five predictions of your own. Change one value into a giant and compare.', 'নিজের পাঁচটি prediction-এর MAE আর MSE হাতে বের করুন। একটি মান বিশাল করে মেলান।'], link: 'mlcc',
            quiz: [{ q: ['Errors 1 and 3. MSE?', 'ভুল ১ আর ৩। MSE কত?'], right: '5', wrong: ['2', '4'], why: ['(1 + 9) / 2.', '(১ + ৯) / ২।'] },
                { q: ['Which loss is pulled strongly by one giant value?', 'একটি বিশাল মানে কোন loss বেশি টানা খায়?'], right: 'MSE', wrong: ['MAE', ['Neither', 'কোনোটিই না']], why: ['It is squared.', 'কারণ বর্গ করা হয়।'] }] },
        { id: 'learning-rate', title: ['The size of the step', 'এক পা কত বড়?'], min: 25,
            idea: [['New weight = old weight − learning rate × slope. If the rate is too small, it takes for ever. If it is too large, you jump over the valley, land higher on the other side, and the loss explodes. The curve of the loss tells you which it is.', 'নতুন weight = পুরোনো weight − learning rate × ঢাল। Rate খুব ছোট হলে অনন্তকাল লাগে। খুব বড় হলে উপত্যকা টপকে ওপারে আরও ওপরে পড়েন, loss ফেটে যায়। Loss-এর রেখা দেখলেই বোঝা যায় কোনটি হচ্ছে।'],
                ['Try 0.1, 0.01, 0.001, each ten times smaller, and look at the curves. Usually one does not take all data for a step but a small batch: quicker, with a bit of wobble. One round through all data is an epoch. Scaled features make the valley round, and the walk short.', '০.১, ০.০১, ০.০০১, প্রতিবার দশ গুণ ছোট নিয়ে রেখাগুলো দেখুন। এক পায়ের জন্য সাধারণত সব data নয়, ছোট একটি batch নেওয়া হয়: দ্রুত, একটু কাঁপে। সব data একবার ঘোরা মানে এক epoch। Feature scale করলে উপত্যকা গোল হয়, পথ ছোট হয়।']],
            example: { code: `w = 0.0                       # error (3w - 12)^2, best at 4
for step in range(5):
    slope = 2 * (3 * w - 12) * 3
    w -= rate * slope

rate 0.001   0.07  0.14  0.21  0.28  0.35      too slow
rate 0.05    3.60  3.96  4.00  4.00  4.00      good
rate 0.12    8.64 -1.38 10.24 -3.24 12.40      flies away

loss: falls slowly        -> larger rate
      falls, then flat    -> done, or a smaller rate
      nan or ever larger  -> smaller rate`, note: ['Run it yourself with 0.1. It swings, but arrives.', 'নিজে ০.১ দিয়ে চালান। দোলে, তবে পৌঁছায়।'] },
            mistakes: [['Changing five settings at once.', 'একসঙ্গে পাঁচটি setting বদলানো।'], ['Not looking at the curve, only at the last number.', 'রেখা না দেখে শুধু শেষ সংখ্যা দেখা।']],
            task: ['Do the lab. Then draw the three loss curves in one picture and label them.', 'Lab-টি করুন। তারপর তিনটি loss-এর রেখা এক ছবিতে এঁকে নাম দিন।'], link: 'mlccex',
            quiz: [{ q: ['The loss becomes nan after a few steps. First try', 'কয়েক পায়েই loss nan। আগে চেষ্টা করুন'], right: ['a smaller learning rate', 'ছোট learning rate'], wrong: [['a larger one', 'বড় rate'], ['more epochs', 'আরও epoch']], why: ['The steps jump out of the valley.', 'পা এত বড় যে উপত্যকার বাইরে চলে যায়।'] },
                { q: ['1,000 examples, batch 50. Steps per epoch?', '১,০০০ উদাহরণ, batch ৫০। এক epoch-এ কয় পা?'], right: '20', wrong: ['50', '1000'], why: ['1000 / 50.', '১০০০ / ৫০।'] }] },
        { id: 'logistic', title: ['Logistic regression: how likely?', 'Logistic regression: সম্ভাবনা কত?'], min: 25,
            idea: [['For yes or no a line is no good, it runs over 1 and under 0. So one bends it with the sigmoid into an S between 0 and 1. The result reads like a probability: 0.83 yes. Where "yes" begins, you decide later.', 'হ্যাঁ-না বলতে সোজা রেখা চলে না, ১-এর ওপরে আর ০-র নিচে চলে যায়। তাই sigmoid দিয়ে একে ০ আর ১-এর মাঝে S-এর মতো বাঁকানো হয়। ফল পড়া যায় সম্ভাবনার মতো: ০.৮৩ হ্যাঁ। কোথা থেকে “হ্যাঁ”, তা পরে আপনি ঠিক করেন।'],
                ['It is quick, readable and often surprisingly hard to beat. A positive weight pushes towards yes. For several classes, softmax makes the shares add up to 1. Check whether you can believe the numbers: of all cases with about 0.8, roughly 80 percent should really be yes.', 'এটি দ্রুত, পড়া যায়, আর অনেক সময় একে হারানো কঠিন। ধনাত্মক weight “হ্যাঁ”-র দিকে ঠেলে। কয়েকটি শ্রেণি হলে softmax এমন ভাগ দেয় যার যোগফল ১। সংখ্যাগুলো বিশ্বাস করা যায় কি না দেখুন: ০.৮-এর মতো পাওয়া সব ঘটনার প্রায় ৮০ শতাংশ সত্যিই “হ্যাঁ” হওয়া উচিত।']],
            example: { code: `z = 0.8 * hours - 4            p = 1 / (1 + e^-z)

hours   z      p(pass)
 3     -1.6    0.17
 5      0.0    0.50
 7      1.6    0.83
 9      3.2    0.96

from 5 to 7 hours   +33 points
from 7 to 9 hours   +13 points      the S becomes flat`, note: ['Made-up weights. The shape is what matters.', 'Weight-গুলো বানানো। আকৃতিটাই আসল।'] },
            mistakes: [['Being misled by the name: it classifies.', 'নাম দেখে ভুল বোঝা: এটি আসলে শ্রেণি ভাগ করে।'], ['Taking 0.5 as a law of nature.', '০.৫-কে প্রকৃতির নিয়ম ভাবা।']],
            task: ['Calculate p for 4, 6 and 8 hours. Then train the same on made-up data and compare the weights.', '৪, ৬ ও ৮ ঘণ্টার p বের করুন। তারপর বানানো data-তে train করে weight মেলান।'], link: 'statquest',
            quiz: [{ q: ['z = 0. The probability?', 'z = 0। সম্ভাবনা কত?'], right: '0.5', wrong: ['0', '1'], why: ['Exactly in the middle of the S.', 'S-এর ঠিক মাঝখানে।'] },
                { q: ['Logistic regression answers', 'Logistic regression উত্তর দেয়'], right: ['how likely is yes', '“হ্যাঁ” কতটা সম্ভাব্য'], wrong: [['the price of a flat', 'ফ্ল্যাটের দাম'], ['which groups exist', 'কী কী দল আছে']], why: ['It is a model for classes.', 'এটি শ্রেণি বলার model।'] }] }
    ],
    overfitting: [
        { id: 'under-over', title: ['Learned or learned by heart?', 'বুঝেছে, না মুখস্থ করেছে?'], min: 25,
            idea: [['A student who learns the old exam papers by heart gets full marks in them and fails the new one. So does a model that is too flexible: overfitting. One that is too simple is bad everywhere: underfitting. You see it only by comparing two numbers, training and validation.', 'যে ছাত্র পুরোনো প্রশ্ন মুখস্থ করে, সে তাতে পূর্ণ নম্বর পায়, নতুনটিতে ফেল। খুব নমনীয় model-ও তা-ই করে: overfitting। খুব সরল model সবখানেই খারাপ: underfitting। ধরা পড়ে শুধু দুটি সংখ্যা মেলালে, training আর validation।'],
                ['Both bad: give more features or a larger model. Training very good, validation bad: more data, simpler model, a penalty, or stop earlier. Draw the learning curve with 10, 30 and 100 percent of the data. If validation is still rising, more examples will help.', 'দুটিই খারাপ: আরও feature বা বড় model। Training দারুণ, validation খারাপ: আরও data, সরল model, penalty, বা আগে থামা। ১০, ৩০ আর ১০০ শতাংশ data দিয়ে learning curve আঁকুন। Validation তখনো বাড়তে থাকলে আরও উদাহরণে লাভ হবে।']],
            example: { code: `tree depth    train   valid
 1            0.70    0.69     underfitting: both low
 4            0.84    0.82     good
12            0.97    0.77     overfitting: far apart
30            1.00    0.74     learned by heart

What now?
0.70 / 0.69   more features, deeper tree
0.97 / 0.77   less depth, more data`, note: ['Choose depth 4, although 12 looks better on the training data.', 'Training-এ ১২ ভালো দেখালেও ৪ বেছে নিন।'] },
            mistakes: [['Showing the training score to others.', 'অন্যদের training score দেখানো।'], ['More layers against overfitting.', 'Overfitting ঠেকাতে আরও layer দেওয়া।']],
            task: ['Do the lab. Then make this table for a tree on your own data, depth 1 to 20.', 'Lab-টি করুন। তারপর নিজের data-তে depth ১ থেকে ২০-র এই ছক বানান।'], link: 'inria',
            quiz: [{ q: ['Train 0.99, validation 0.70. This is', 'Train ০.৯৯, validation ০.৭০। এটি'], right: 'overfitting', wrong: ['underfitting', ['perfect', 'নিখুঁত']], why: ['It is only good with what it has seen.', 'দেখা জিনিসেই শুধু ভালো।'] },
                { q: ['Train 0.61, validation 0.60. What helps?', 'Train ০.৬১, validation ০.৬০। কী কাজে দেবে?'], right: ['Better features or a stronger model', 'ভালো feature বা শক্তিশালী model'], wrong: [['A stronger penalty', 'আরও কড়া penalty'], ['Less data', 'কম data']], why: ['It has not even learned the training data.', 'Training data-ই তো ঠিকমতো শেখেনি।'] }] },
        { id: 'regularisation', title: ['A price for large weights', 'বড় weight-এর দাম'], min: 20,
            idea: [['Overfitted models often have huge weights that cancel each other out. So one adds a price: loss + strength × size of the weights. The model takes a large weight only if it really pays. L2 (Ridge) makes all smaller, L1 (Lasso) puts some to exactly 0 and so chooses features.', 'Overfit model-এ প্রায়ই বিশাল বিশাল weight থাকে, যা একে অন্যকে কাটাকাটি করে। তাই একটি দাম যোগ করা হয়: loss + শক্তি × weight-এর মাপ। তখন model বড় weight নেয় শুধু সত্যিই লাভ হলে। L2 (Ridge) সব ছোট করে, L1 (Lasso) কিছু ঠিক ০ করে দেয়, মানে feature বাছে।'],
                ['The strength is chosen with the validation data. Scale before, or the penalty hits a weight only because of its unit. Other models have their own brake: depth and leaf size in trees, dropout and early stopping in networks, and more or varied data everywhere.', 'শক্তি কত হবে তা ঠিক হয় validation data দিয়ে। আগে scale করুন, না হলে শুধু এককের কারণেই কোনো weight শাস্তি পায়। অন্য model-এর নিজের brake আছে: tree-তে depth আর leaf-এর মাপ, network-এ dropout আর আগে থামা, আর সবখানেই আরও বা নানা রকম data।']],
            example: { code: `Ridge(alpha=...)           weights                train   valid
0.0                        [ 91, -88, 40, ...]    0.98    0.61
1                          [ 6.1, 3.0, 1.2, ...]  0.90    0.84
1000                       [ 0.1, 0.0, 0.0, ...]  0.55    0.54

LogisticRegression(C=...)  careful: C is the opposite
C small = strong penalty   C large = weak penalty`, note: ['Too much brake is underfitting again. Numbers are an example.', 'বেশি brake মানে আবার underfitting। সংখ্যাগুলো উদাহরণ।'] },
            mistakes: [['Mixing up alpha and C.', 'alpha আর C গুলিয়ে ফেলা।'], ['Penalty without scaling.', 'Scale না করে penalty দেওয়া।']],
            task: ['Try six strengths from 0.001 to 1000, each ten or more times larger, and draw train and validation.', '০.০০১ থেকে ১০০০ পর্যন্ত ছয়টি শক্তি নিন, প্রতিবার দশ গুণ বা বেশি, train আর validation আঁকুন।'], link: 'cs229',
            quiz: [{ q: ['Which one can put weights to exactly 0?', 'কোনটি weight ঠিক ০ করতে পারে?'], right: 'L1', wrong: ['L2', ['Neither', 'কোনোটিই না']], why: ['So it leaves features out.', 'এভাবে সে feature বাদ দেয়।'] },
                { q: ['The penalty is far too strong. You get', 'Penalty অনেক বেশি কড়া। ফল'], right: 'underfitting', wrong: ['overfitting', ['nothing changes', 'কিছু বদলায় না']], why: ['The weights may hardly move.', 'Weight প্রায় নড়তেই পারে না।'] }] },
        { id: 'cross-validation', title: ['Take turns: cross-validation', 'পালা করে: cross-validation'], min: 20,
            idea: [['With 200 rows, one split is a lottery: perhaps the easy cases landed in validation. So cut the data into five parts. Each part checks once while the other four teach. You get five scores: their mean, and how far apart they are.', '২০০ সারিতে একবার ভাগ করা মানে লটারি: হয়তো সহজগুলোই validation-এ পড়ল। তাই data পাঁচ ভাগ করুন। প্রতিটি একবার পরীক্ষা নেয়, বাকি চারটি শেখায়। পাওয়া যায় পাঁচটি score: গড়, আর কতটা দূরে দূরে।'],
                ['The spread is worth gold. If A has 0.82 ± 0.04 and B 0.83 ± 0.05, there is no winner. Take the simpler one. Use groups when several rows belong to one person, and a time split for time. The final test set stays out of it all the same.', 'এই ছড়ানোটা সোনার মতো দামি। A ০.৮২ ± ০.০৪ আর B ০.৮৩ ± ০.০৫ হলে কেউ জেতেনি। সরলটি নিন। একজনের কয়েকটি সারি থাকলে group ধরে, সময়ের data হলে সময় ধরে ভাগ করুন। শেষ test অংশ তবু এর বাইরে থাকবে।']],
            example: { code: `from sklearn.model_selection import cross_val_score, GroupKFold

s = cross_val_score(model, X, y, cv=5, scoring="roc_auc")
print(s.round(2), s.mean().round(3), s.std().round(3))
# [0.78 0.85 0.81 0.88 0.79] 0.822 0.038

# several visits per patient
s = cross_val_score(model, X, y, groups=patient, cv=GroupKFold(5))

fold 1  [test ][learn][learn][learn][learn]
fold 2  [learn][test ][learn][learn][learn]   ...`, note: ['Pass the whole pipeline, then filling and scaling are learned anew in each round.', 'পুরো pipeline দিন, তাহলে ফাঁক ভরা আর scale প্রতি পালায় নতুন করে শেখা হয়।'] },
            mistakes: [['Choosing B because of 0.01.', '০.০১ বেশি দেখে B বাছা।'], ['Choosing features on all data before.', 'আগেই সব data দেখে feature বাছা।']],
            task: ['Compare two models with five folds. Write one sentence: is one really better?', 'পাঁচ ভাগে দুটি model মেলান। এক বাক্যে লিখুন: একটি কি সত্যিই ভালো?'], link: 'cv',
            quiz: [{ q: ['5 folds. How often is each row used for checking?', '৫ ভাগ। প্রতি সারি কয়বার পরীক্ষায় লাগে?'], right: ['Once', 'একবার'], wrong: [['Five times', 'পাঁচবার'], ['Never', 'কখনো না']], why: ['And four times for learning.', 'আর চারবার শেখানোয়।'] },
                { q: ['A 0.82 ± 0.04, B 0.83 ± 0.05. You choose', 'A ০.৮২ ± ০.০৪, B ০.৮৩ ± ০.০৫। আপনি নেবেন'], right: ['the simpler one', 'সরলটি'], wrong: [['always B', 'সব সময় B'], ['neither', 'কোনোটিই না']], why: ['The difference lies within the wobble.', 'তফাতটা ওঠানামার ভেতরেই।'] }] }
    ],
    metrics: [
        { id: 'precision-recall', title: ['Precision and recall', 'Precision ও recall'], min: 25,
            idea: [['A smoke alarm that always rings misses no fire and is still useless. Precision: of all alarms, how many were real? Recall: of all real fires, how many did it report? Accuracy hides both when the yes is rare.', 'যে smoke alarm সব সময় বাজে, সে কোনো আগুন বাদ দেয় না, তবু অকাজের। Precision: যত alarm বাজল তার কয়টি সত্যি? Recall: যত সত্যিকারের আগুন লাগল তার কয়টি জানাল? “হ্যাঁ” কম হলে accuracy দুটিকেই লুকিয়ে ফেলে।'],
                ['Which matters more depends on the mistake. A missed illness is worse than a second examination, so high recall. A good email in the spam folder is worse than one more advert, so high precision. F1 joins both in one number. Always show the four fields as well.', 'কোনটি বেশি জরুরি, তা ভুলের ধরনে ঠিক হয়। অসুখ বাদ পড়া আরেকবার পরীক্ষার চেয়ে খারাপ, তাই recall বেশি চাই। ভালো mail spam-এ যাওয়া একটি বিজ্ঞাপন আসার চেয়ে খারাপ, তাই precision বেশি চাই। F1 দুটিকে এক সংখ্যায় আনে। সঙ্গে চারটি ঘরও দেখান।']],
            example: { code: `1000 messages, 50 are spam. The model flags 60.

              flagged   not flagged
spam             40          10
not spam         20         930

precision  40 / 60  = 0.67     a third of the flags were wrong
recall     40 / 50  = 0.80     10 spam messages got through
accuracy  970 / 1000 = 0.97    "never spam" already has 0.95
F1         2 * 0.67 * 0.80 / (0.67 + 0.80) = 0.73`, note: ['20 good messages were lost. Is this acceptable? The number 0.97 does not tell you.', '২০টি ভালো বার্তা হারাল। এটি কি মানা যায়? ০.৯৭ সংখ্যাটি তা বলে না।'] },
            mistakes: [['Only accuracy with rare events.', 'বিরল ঘটনায় শুধু accuracy দেওয়া।'], ['Mixing up the two: divide by what was flagged, or by what is real?', 'দুটি গুলিয়ে ফেলা: ভাগ হবে যা ধরা হলো তা দিয়ে, না যা সত্যি তা দিয়ে?']],
            task: ['Fill in the four fields for an example with 200 patients, 20 ill, and calculate all four numbers.', '২০০ রোগী, ২০ জন অসুস্থ, এমন উদাহরণের চারটি ঘর ভরে চারটি সংখ্যাই বের করুন।'], link: 'mlcc',
            quiz: [{ q: ['Flagged 20, of these 15 right, 30 real cases. Recall?', '২০টি ধরল, ১৫টি ঠিক, সত্যি আছে ৩০টি। Recall?'], right: '0.50', wrong: ['0.75', '0.67'], why: ['15 / 30.', '১৫ / ৩০।'] },
                { q: ['First check for a dangerous illness. More important?', 'বিপজ্জনক অসুখের প্রথম পরীক্ষা। কোনটি বেশি জরুরি?'], right: 'Recall', wrong: ['Precision', ['The colour of the report', 'Report-এর রং']], why: ['A missed person is not examined again.', 'বাদ পড়া মানুষের আর পরীক্ষা হয় না।'] }] },
        { id: 'threshold-cost', title: ['Where does yes begin?', '“হ্যাঁ” শুরু কোথায়?'], min: 25,
            idea: [['The model gives 0.37. Is that yes? That is not a mathematical question but one of costs. Lower the threshold: you catch more and disturb more people. Raise it: fewer false alarms, more misses. One model, many behaviours.', 'Model বলল ০.৩৭। এটি কি “হ্যাঁ”? এটি অঙ্কের নয়, খরচের প্রশ্ন। Threshold নামালে বেশি ধরা পড়ে, বেশি মানুষ বিরক্ত হন। বাড়ালে ভুল alarm কম, বাদ পড়ে বেশি। Model একটি, আচরণ অনেক।'],
                ['Give each mistake a price and choose the threshold with the smallest sum on the validation data. Sometimes capacity decides: the team can call 50 people a day, so take the 50 highest. AUC says how well the model orders in general, without a threshold: 0.5 is guessing, 1 is perfect.', 'প্রতি ভুলের দাম দিন, তারপর validation data-তে যে threshold-এ মোট খরচ সবচেয়ে কম সেটি নিন। কখনো সাধ্যই ঠিক করে: দল দিনে ৫০ জনকে ফোন করতে পারে, তাই ওপরের ৫০ জন। AUC বলে threshold ছাড়া model সাধারণভাবে কতটা ভালো সাজায়: ০.৫ মানে আন্দাজ, ১ মানে নিখুঁত।']],
            example: { code: `false alarm costs 1, a miss costs 10

threshold   false alarms   misses   cost
0.7               5           22     225
0.5              14           15     164
0.3              38            6      98   <- best
0.1             160            2     180

If a miss cost only 2:
0.7: 49    0.5: 44 <- best    0.3: 50    0.1: 164`, note: ['The model is the same. The price of a miss moved the threshold.', 'Model একই। বাদ পড়ার দামই threshold সরিয়ে দিল।'] },
            mistakes: [['Leaving 0.5 because it is the default.', 'আগে থেকে আছে বলে ০.৫ রেখে দেওয়া।'], ['Choosing the threshold on the test data.', 'Test data দেখে threshold বাছা।']],
            task: ['Do both labs. Then ask a person who will use the model what each mistake costs.', 'দুটি lab-ই করুন। তারপর যিনি model ব্যবহার করবেন তাঁকে জিজ্ঞেস করুন কোন ভুলের দাম কত।'], link: 'mlccex',
            quiz: [{ q: ['You lower the threshold. Recall', 'Threshold কমালেন। Recall'], right: ['rises or stays', 'বাড়ে বা একই থাকে'], wrong: [['falls', 'কমে'], ['becomes 0', '০ হয়']], why: ['More cases become yes.', 'আরও ঘটনা “হ্যাঁ” হয়।'] },
                { q: ['AUC 0.5 means', 'AUC ০.৫ মানে'], right: ['like guessing', 'আন্দাজের মতো'], wrong: [['half perfect', 'অর্ধেক নিখুঁত'], ['50 percent precision', 'Precision ৫০ শতাংশ']], why: ['Its order is no better than chance.', 'তার সাজানো ভাগ্যের চেয়ে ভালো নয়।'] }] },
        { id: 'group-fairness', title: ['A good average can hide harm', 'ভালো গড়ের আড়ালে ক্ষতি'], min: 25,
            idea: [['A model finds 90 percent of the ill. For men 95, for women 70. The average never showed it. So calculate each score per group: gender, age, region, language, device. Report the number of cases as well, since 3 of 4 is not a result.', 'Model ৯০ শতাংশ অসুস্থ মানুষ খুঁজে পায়। পুরুষে ৯৫, নারীতে ৭০। গড় সেটি কখনো দেখায়নি। তাই প্রতি দলের score আলাদা করে বের করুন: লিঙ্গ, বয়স, এলাকা, ভাষা, ফোন। কয়টি ঘটনা তা-ও লিখুন, কারণ ৪-এ ৩ কোনো ফল নয়।'],
                ['The reason often lies in the data: few examples of a group, or labels that repeat old injustice. Removing the column "gender" does not help, other columns such as school or area betray it. Better: more examples, better labels, and people of the group at the table. Not every kind of fairness is possible at the same time, so say which one you chose.', 'কারণ প্রায়ই data-তে: কোনো দলের উদাহরণ কম, বা label পুরোনো অবিচারই বলছে। “লিঙ্গ” কলাম সরালেই হয় না, স্কুল বা এলাকা থেকে তা বেরিয়ে আসে। ভালো উপায়: আরও উদাহরণ, ভালো label, আর সেই দলের মানুষকে আলোচনায় রাখা। সব রকম ন্যায্যতা একসঙ্গে হয় না, তাই কোনটি বেছেছেন বলুন।']],
            example: { code: `for name, part in valid.groupby("region"):
    ill = part[part.sick == 1]
    print(name, len(ill), round((ill.pred == 1).mean(), 2))

region        ill    found
city          420    0.94
village        80    0.69     <- looked at 80 of 500 only
all           500    0.90

Why?  village clinics write other words in the notes`, note: ['The solution was 600 more notes from villages, not a larger model.', 'সমাধান ছিল গ্রামের আরও ৬০০ নোট, বড় model নয়।'] },
            mistakes: [['"The model is maths, so it is neutral."', '“Model তো অঙ্ক, তাই নিরপেক্ষ” ভাবা।'], ['Finding a gap and not mentioning it.', 'ফাঁক পেয়েও কাউকে না বলা।']],
            task: ['Split the score of one of your models by two groups. Write down one possible reason for a gap.', 'আপনার একটি model-এর score দুই দলে ভাগ করুন। ফাঁকের একটি সম্ভাব্য কারণ লিখুন।'], link: 'fairness',
            quiz: [{ q: ['You remove "gender". Is the model fair now?', '“লিঙ্গ” কলাম সরালেন। Model কি এখন ন্যায্য?'], right: ['Not surely, other columns betray it', 'নিশ্চিত নয়, অন্য কলামে তা ধরা পড়ে'], wrong: [['Yes', 'হ্যাঁ'], ['Only at night', 'শুধু রাতে']], why: ['You also lose the possibility to check.', 'উল্টো পরীক্ষা করার উপায়টাও হারায়।'] },
                { q: ['Group A 0.94, B 0.69. What do you do first?', 'দল A ০.৯৪, B ০.৬৯। আগে কী করবেন?'], right: ['Look at the wrong cases of B', 'B-র ভুলগুলো দেখব'], wrong: [['Report the mean', 'গড় জানাব'], ['Delete B', 'B মুছে দেব']], why: ['There you see the reason.', 'কারণটা সেখানেই দেখা যায়।'] }] }
    ],
    'classic-models': [
        { id: 'knn-scaling', title: ['Ask the neighbours, but scale first', 'প্রতিবেশীকে জিজ্ঞেস করুন, আগে scale'], min: 25,
            idea: [['k-nearest neighbours has no real training. For a new case it looks up the k most similar ones and lets them vote. With k = 1 it believes every single error, with a large k it no longer sees details. Try odd numbers and choose with validation.', 'k-nearest neighbours-এ আসলে training নেই। নতুন কিছু এলে সবচেয়ে কাছের k-টি খুঁজে তাদের ভোট নেয়। k = 1 হলে প্রতিটি ভুলকেও বিশ্বাস করে, k বেশি হলে খুঁটিনাটি আর দেখে না। বিজোড় সংখ্যা চেষ্টা করুন, validation দিয়ে বাছুন।'],
                ['Similar means a small distance, and here lies the trap: income in taka runs to 100,000, age to 80. Then only income counts. Scaling gives every feature a voice: subtract the mean and divide by the spread. Trees do not need it; neighbours, linear models with penalty and networks do.', 'মিল মানে কম দূরত্ব, আর ফাঁদ এখানেই: আয় ১,০০,০০০ পর্যন্ত, বয়স ৮০ পর্যন্ত। তখন শুধু আয়ই গোনা হয়। Scale করলে সব feature কথা বলার সুযোগ পায়: গড় বাদ দিয়ে ছড়ানো দিয়ে ভাগ। Tree-তে এটি লাগে না। Neighbour, penalty-সহ linear model আর network-এ লাগে।']],
            example: { code: `            age   income
new          25    30000
A            26    31000      distance 1000.0
B            60    30100      distance  106.0   <- "nearest"?!

scaled with spread 15 and 10000
A            0.07  0.10       distance 0.12     <- nearest
B            2.33  0.01       distance 2.33

make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=7))`, note: ['Without scaling, a 60-year-old was the twin of a 25-year-old.', 'Scale ছাড়া ২৫ বছরের মানুষের যমজ হয়ে গেলেন ৬০ বছরের একজন।'] },
            mistakes: [['Learning the scaling from all data, test included.', 'Test-সহ সব data থেকে scale শেখা।'], ['kNN with millions of rows for each request.', 'প্রতি request-এ লাখ লাখ সারিতে kNN চালানো।']],
            task: ['Do the lab. Then compare kNN with and without scaling on one data set.', 'Lab-টি করুন। তারপর এক data set-এ scale-সহ ও ছাড়া kNN মেলান।'], link: 'inria',
            quiz: [{ q: ['k = 3, neighbours: yes, no, yes. The answer?', 'k = 3, প্রতিবেশী: হ্যাঁ, না, হ্যাঁ। উত্তর?'], right: ['Yes', 'হ্যাঁ'], wrong: [['No', 'না'], ['Draw', 'সমান']], why: ['Two against one.', 'দুই বনাম এক।'] },
                { q: ['Which model does not need scaling?', 'কোন model-এ scale লাগে না?'], right: ['Decision tree', 'Decision tree'], wrong: ['kNN', ['Neural network', 'Neural network']], why: ['It only asks: larger or smaller than?', 'সে শুধু জিজ্ঞেস করে: এর চেয়ে বড়, না ছোট?'] }] },
        { id: 'trees-forests', title: ['From one tree to a forest', 'এক tree থেকে forest'], min: 25,
            idea: [['A decision tree asks questions one after another, like a doctor: fever over 38? cough over a week? Everybody can read it. But one tree, let grow, learns by heart, and a few other rows give quite another tree.', 'Decision tree ডাক্তারের মতো একের পর এক প্রশ্ন করে: জ্বর ৩৮-এর বেশি? কাশি এক সপ্তাহের বেশি? সবাই পড়তে পারে। তবে একা একটি tree বাড়তে দিলে মুখস্থ করে, আর কয়েকটি সারি বদলালেই একদম অন্য tree হয়।'],
                ['A random forest grows hundreds, each on other random rows and features, and takes the mean. Single mistakes cancel out. It works well with almost no tuning, copes with strange values and is a very good second model after the linear one. You can no longer read it, though, and it cannot predict beyond what it has seen.', 'Random forest শত শত tree বানায়, প্রতিটি আলাদা এলোমেলো সারি আর feature-এ, তারপর গড় নেয়। একেকটির ভুল কাটাকাটি হয়ে যায়। প্রায় কিছু না বদলেই ভালো চলে, অদ্ভুত মানও সামলায়। Linear-এর পরে দারুণ দ্বিতীয় model। তবে একে আর পড়া যায় না, আর যা দেখেছে তার বাইরের মান বলতে পারে না।']],
            example: { code: `fever > 38 ?
 |- no  -> healthy   (92 of 100)
 |- yes -> cough > 7 days ?
            |- no  -> flu    (40 of 52)
            |- yes -> to the doctor (18 of 20)

RandomForestClassifier(n_estimators=300, min_samples_leaf=5,
                       n_jobs=-1, random_state=7)

one tree   valid 0.77        forest   valid 0.84`, note: ['min_samples_leaf=5: no answer may rest on fewer than five examples.', 'min_samples_leaf=5: পাঁচটির কম উদাহরণে কোনো উত্তর নয়।'] },
            mistakes: [['Reading "important feature" as "cause".', '“জরুরি feature”-কে “কারণ” ভাবা।'], ['A forest for a price that rises every year. It never goes above the largest it has seen.', 'প্রতি বছর বাড়ে এমন দামে forest। দেখা সবচেয়ে বড় মানের ওপরে সে কখনো যায় না।']],
            task: ['Draw a tree of three questions for "take an umbrella?". Then train one and compare.', '“ছাতা নেব?” নিয়ে তিন প্রশ্নের tree আঁকুন। তারপর একটি train করে মেলান।'], link: 'statquest',
            quiz: [{ q: ['Why is a forest steadier than one tree?', 'এক tree-র চেয়ে forest স্থির কেন?'], right: ['Different mistakes cancel out', 'আলাদা আলাদা ভুল কাটাকাটি হয়'], wrong: [['It is greener', 'এটি বেশি সবুজ'], ['It has only one question', 'এতে একটিই প্রশ্ন']], why: ['Each tree saw other data.', 'প্রতি tree আলাদা data দেখেছে।'] },
                { q: ['Largest price in training: 90. A forest can predict at most', 'Training-এ সবচেয়ে বড় দাম ৯০। Forest বলতে পারে বড়জোর'], right: '90', wrong: ['180', ['Any price', 'যেকোনো দাম']], why: ['It takes means of what it has seen.', 'সে দেখা মানেরই গড় নেয়।'] }] },
        { id: 'boosting', title: ['Boosting: learn from the mistakes', 'Boosting: ভুল থেকে শেখা'], min: 25,
            idea: [['In a forest the trees work side by side. In gradient boosting they work one after another: the second learns what the first got wrong, the third the rest of that. Each adds only a little. For tables with rows and columns this is often the best there is.', 'Forest-এ tree-গুলো পাশাপাশি কাজ করে। Gradient boosting-এ একটির পর একটি: প্রথমটি যেখানে ভুল, দ্বিতীয়টি তা শেখে, তৃতীয়টি বাকিটুকু। প্রতিটি অল্প অল্প যোগ করে। সারি-কলামের table-এ প্রায়ই এর চেয়ে ভালো কিছু নেই।'],
                ['Its danger: with too many trees it learns the noise. So stop early: when the validation has not improved for 20 rounds, finish. Small learning rate and more trees is mostly better and slower. Begin with HistGradientBoosting from scikit-learn; it is quick and deals with gaps itself.', 'বিপদ: tree বেশি হলে এলোমেলোটাও শেখে। তাই আগে থামুন: ২০ পালা validation ভালো না হলে শেষ। ছোট learning rate আর বেশি tree সাধারণত ভালো, তবে ধীর। শুরু করুন scikit-learn-এর HistGradientBoosting দিয়ে। এটি দ্রুত, ফাঁকও নিজে সামলায়।']],
            example: { code: `true price 100
start: mean 70          error 30
tree 1 says +30, add 0.1 * 30 = 3      73.0   error 27.0
tree 2 says +27, add 2.7               75.7   error 24.3
tree 3 says +24.3, add 2.43            78.13  error 21.87

from sklearn.ensemble import HistGradientBoostingClassifier
m = HistGradientBoostingClassifier(
        learning_rate=0.05, max_iter=1000,
        early_stopping=True, n_iter_no_change=20, random_state=7)`, note: ['Each tree takes a tenth of what is left. That is the learning rate 0.1.', 'প্রতি tree বাকি অংশের দশ ভাগের এক ভাগ নেয়। এটিই learning rate ০.১।'] },
            mistakes: [['Two days of tuning for 0.002 with a weak feature list.', 'দুর্বল feature নিয়ে ০.০০২-এর জন্য দুই দিন tuning।'], ['Boosting for pictures and long texts. There networks are better.', 'ছবি আর লম্বা লেখায় boosting। সেখানে network ভালো।']],
            task: ['Enter the Titanic practice competition with baseline, logistic, forest and boosting. Write the four scores in a table.', 'Titanic অনুশীলন প্রতিযোগিতায় baseline, logistic, forest আর boosting দিন। চার score-এর ছক লিখুন।'], link: 'titanic',
            quiz: [{ q: ['Error 40, learning rate 0.1. The tree adds', 'ভুল ৪০, learning rate ০.১। Tree যোগ করে'], right: '4', wrong: ['40', '0.4'], why: ['A tenth of what is left.', 'বাকি অংশের দশ ভাগের এক ভাগ।'] },
                { q: ['Train still improves, validation gets worse. You', 'Train ভালো হচ্ছে, validation খারাপ হচ্ছে। আপনি'], right: ['stop earlier', 'আগেই থামবেন'], wrong: [['add 1,000 trees', 'আরও ১,০০০ tree দেবেন'], ['delete the validation', 'Validation মুছবেন']], why: ['It is learning noise now.', 'এখন এলোমেলোটাই শিখছে।'] }] },
        { id: 'clustering', title: ['Groups without answers: clustering', 'উত্তর ছাড়া দল: clustering'], min: 20,
            idea: [['Sometimes there is no label: which kinds of customers do we have? k-means sets k centres, gives each point to the nearest, moves the centres to the middle of their points, and repeats until nothing moves. It always finds k groups, even in pure noise.', 'কখনো label থাকে না: আমাদের গ্রাহক কত ধরনের? k-means k-টি কেন্দ্র বসায়, প্রতি বিন্দুকে কাছেরটিতে দেয়, কেন্দ্রকে নিজের বিন্দুগুলোর মাঝে সরায়, আর নড়াচড়া থামা পর্যন্ত চালায়। একদম এলোমেলো data-তেও সে k-টি দল পাবেই।'],
                ['So the judgement is yours. Are the groups the same with another start? Can you describe each in one sentence? Would you treat them differently? If not, they are of no use. Scale first here too. The names, such as "careful savers", are your invention and not a fact about people.', 'তাই বিচার আপনার। অন্যভাবে শুরু করলে কি একই দল আসে? প্রতিটি এক বাক্যে বলা যায়? তাদের সঙ্গে কি আলাদা কিছু করবেন? না হলে দলগুলো অকাজের। এখানেও আগে scale। আর “সাবধানী সঞ্চয়ী”-র মতো নাম আপনার বানানো, মানুষ সম্পর্কে সত্য নয়।']],
            example: { code: `points 1, 2, 3, 10, 11, 12      k = 2, start at 1 and 2

round 1   {1}           {2,3,10,11,12}     centres 1 and 7.6
round 2   {1,2,3}       {10,11,12}         centres 2 and 11
round 3   nothing changes -> ready

k     inertia (how far from the centres)
1     125.5
2       4.0      <- the bend: a third group hardly helps
3       2.5`, note: ['The bend in the curve is a hint for k, not a proof.', 'রেখার বাঁকটি k-র ইঙ্গিত, প্রমাণ নয়।'] },
            mistakes: [['Believing in groups because the computer coloured them.', 'কম্পিউটার রং করেছে বলেই দল আছে ভাবা।'], ['Making offers by groups that follow religion or illness.', 'ধর্ম বা অসুখ ধরে হওয়া দল দেখে offer দেওয়া।']],
            task: ['Cluster random points with k = 4 and look at the picture. Then do it with real data and describe each group.', 'এলোমেলো বিন্দুতে k = 4 দিয়ে ছবি দেখুন। তারপর আসল data-তে করে প্রতি দলের বর্ণনা দিন।'], link: 'inria',
            quiz: [{ q: ['k-means on pure noise with k = 5 gives', 'একদম এলোমেলো data-তে k = 5 দিলে k-means দেয়'], right: ['5 groups', '৫টি দল'], wrong: [['an error', 'error'], ['no groups', 'কোনো দল নয়']], why: ['It always does what you ask for.', 'যা চান তা-ই সে করে।'] },
                { q: ['Points 2, 4, 9. The centre?', 'বিন্দু ২, ৪, ৯। কেন্দ্র?'], right: '5', wrong: ['4', '9'], why: ['The mean: 15 / 3.', 'গড়: ১৫ / ৩।'] }] }
    ],
    'neural-networks': [
        { id: 'neurons-activation', title: ['A neuron is a sum with a bend', 'Neuron মানে একটি যোগ আর একটি বাঁক'], min: 25,
            idea: [['A neuron multiplies its inputs by weights, adds them and a bias, and sends the result through a bend, the activation. The usual one, ReLU, says: below zero it is zero, above it stays. A layer is many neurons side by side, a network is layers one after another.', 'Neuron তার input-কে weight দিয়ে গুণ করে, যোগ করে, bias যোগ করে, তারপর ফলকে একটি বাঁকের ভেতর দিয়ে পাঠায়, যার নাম activation। সবচেয়ে চেনা ReLU বলে: শূন্যের নিচে হলে শূন্য, ওপরে হলে যেমন আছে তেমন। Layer মানে পাশাপাশি অনেক neuron, network মানে একের পর এক layer।'],
                ['Why the bend? Without it, two layers of multiplying and adding are again only one. A hundred layers would still be a straight line. With bends, a network can build corners and curves, and with enough neurons nearly any shape. That is its strength and also its danger: it can learn everything by heart.', 'বাঁক কেন? না থাকলে গুণ-যোগের দুই layer মিলে আবার একটিই হয়। একশ layer-ও সোজা রেখাই থাকে। বাঁক থাকলে network কোনা আর বাঁকা রেখা বানাতে পারে, neuron যথেষ্ট হলে প্রায় যেকোনো আকৃতি। এটিই শক্তি, বিপদও: সে সবকিছু মুখস্থ করতে পারে।']],
            example: { code: `inputs 2, 3     weights 0.5, -1     bias 1
sum   2*0.5 + 3*(-1) + 1 = -1       ReLU -> 0
with inputs 4, 1: 2 - 1 + 1 = 2     ReLU -> 2

without a bend:  3 * (2x + 1) + 4  =  6x + 7     one line again

import torch.nn as nn
net = nn.Sequential(nn.Linear(2, 16), nn.ReLU(), nn.Linear(16, 1))
# weights: 2*16 + 16  +  16*1 + 1  =  65`, note: ['Count the weights of each network you build. It shows how much it can learn by heart.', 'যে network বানাবেন তার weight গুনুন। কতটা মুখস্থ করতে পারে, তা বোঝা যায়।'] },
            mistakes: [['Thinking of a brain. It is multiplication.', 'মস্তিষ্ক ভাবা। এটি আসলে গুণ।'], ['A bend at the end where any number may come out, such as a price below the mean.', 'যেখানে যেকোনো সংখ্যা আসতে পারে, সেখানে শেষে বাঁক দেওয়া।']],
            task: ['Do the lab. Then calculate a network with two neurons in the middle by hand for two inputs.', 'Lab-টি করুন। তারপর মাঝে দুই neuron-এর একটি network দুটি input-এর জন্য হাতে হিসাব করুন।'], link: 'cs231n',
            quiz: [{ q: ['ReLU of −4?', '−৪-এর ReLU কত?'], right: '0', wrong: ['4', '-4'], why: ['Below zero becomes zero.', 'শূন্যের নিচে হলে শূন্য।'] },
                { q: ['A layer from 3 inputs to 5 neurons with bias. Weights?', '৩ input থেকে ৫ neuron, bias-সহ। মোট কয়টি?'], right: '20', wrong: ['15', '8'], why: ['3 × 5 + 5.', '৩ × ৫ + ৫।'] }] },
        { id: 'backpropagation', title: ['Backpropagation: who is to blame?', 'Backpropagation: দোষ কার?'], min: 30,
            idea: [['The network was wrong. Which of the million weights should change, and how? Go backwards from the error. Each part knows only its own slope. Multiply the slopes along the way, and you have the slope of the error for each weight. That is the chain rule and the whole secret.', 'Network ভুল করল। লাখ লাখ weight-এর কোনটি বদলাবে, কতটা? ভুল থেকে পেছনে হাঁটুন। প্রতি অংশ শুধু নিজের ঢাল জানে। পথের ঢালগুলো গুণ করলে প্রতি weight-এর জন্য ভুলের ঢাল পাওয়া যায়। এটিই chain rule, পুরো রহস্য এটুকুই।'],
                ['In PyTorch you write the way forwards and call backward(). A training loop always has the same five lines: predict, loss, clear the old slopes, backward, step. When slopes become tiny over many layers, the first ones hardly learn; good starting weights, normalisation and shortcuts help.', 'PyTorch-এ আপনি শুধু সামনের পথ লেখেন, তারপর backward() ডাকেন। Training loop-এ সব সময় একই পাঁচ লাইন: predict, loss, পুরোনো ঢাল মোছা, backward, step। অনেক layer-এ ঢাল খুব ছোট হয়ে গেলে প্রথমগুলো প্রায় শেখে না। তখন ভালো শুরুর weight, normalisation আর shortcut কাজে লাগে।']],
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
    opt.step()`, note: ['The loss fell from 16 to 10.76 with one step. Repeat a few thousand times.', 'এক পায়েই loss ১৬ থেকে ১০.৭৬। এবার কয়েক হাজারবার করুন।'] },
            mistakes: [['Forgetting zero_grad(): old slopes are added.', 'zero_grad() ভুলে যাওয়া: পুরোনো ঢাল যোগ হতে থাকে।'], ['Training for hours without first learning ten examples by heart. If it cannot do that, there is a bug.', 'আগে দশটি উদাহরণ মুখস্থ না করিয়েই ঘণ্টার পর ঘণ্টা training। সেটুকু না পারলে code-এ ভুল আছে।']],
            task: ['Do the lab. Then check one slope with the little trick from the lesson about slopes.', 'Lab-টি করুন। তারপর ঢালের পাঠের ছোট কৌশলে একটি ঢাল মিলিয়ে দেখুন।'], link: 'cs231n',
            quiz: [{ q: ['Slopes along the way: −8 and 3. Together?', 'পথের ঢাল −৮ আর ৩। একসঙ্গে?'], right: '-24', wrong: ['-5', '24'], why: ['One multiplies them.', 'এগুলো গুণ করা হয়।'] },
                { q: ['First test of a new network?', 'নতুন network-এর প্রথম পরীক্ষা?'], right: ['Can it learn ten examples by heart?', 'দশটি উদাহরণ মুখস্থ করতে পারে?'], wrong: [['Train for a week', 'এক সপ্তাহ train'], ['Buy a graphics card', 'Graphics card কেনা']], why: ['This finds most bugs in a minute.', 'বেশির ভাগ bug এক মিনিটেই ধরা পড়ে।'] }] },
        { id: 'cnn-images', title: ['How a network sees: CNNs', 'Network কীভাবে দেখে: CNN'], min: 25,
            idea: [['A photo of 224 × 224 with three colours has 150,528 numbers. If each were joined with each neuron, there would be far too many weights, and a cat on the left would be something else than a cat on the right. A CNN slides a small window over the picture and looks for the same pattern everywhere.', '২২৪ × ২২৪ মাপের তিন রঙের ছবিতে ১,৫০,৫২৮টি সংখ্যা। প্রতিটি প্রতি neuron-এর সঙ্গে জুড়লে weight অসম্ভব বেশি, আর বাঁ দিকের বিড়াল আর ডান দিকের বিড়াল আলাদা জিনিস হয়ে যায়। CNN ছোট একটি জানালা পুরো ছবিতে সরিয়ে সবখানে একই ছাঁচ খোঁজে।'],
                ['The first layers find edges, the next corners and textures, the later ones eyes and wheels. Nobody writes these filters, they are learned. More pictures help, and so do cheap changes: flip, crop, brighten. Only such changes that keep the truth: a mirrored "b" is a "d".', 'প্রথম layer-এ ধরা পড়ে কিনারা, তারপর কোনা আর বুনন, শেষের দিকে চোখ আর চাকা। এই filter কেউ লেখে না, শেখা হয়। বেশি ছবি কাজে দেয়, সস্তা বদলও: উল্টানো, কাটা, আলো বাড়ানো। তবে এমন বদল, যাতে সত্যি ঠিক থাকে: আয়নায় “b” হয়ে যায় “d”।']],
            example: { code: `picture          filter        result
0 0 9 9          -1 1          0 9 0
0 0 9 9                        0 9 0
0 0 9 9                        0 9 0       <- found the edge

dense layer    150,528 x 100         = 15 million weights
conv layer     3*3*3 weights + 1, 32 filters = 896 weights

nn.Conv2d(3, 32, kernel_size=3, padding=1)`, note: ['Do one place by hand: −1 × 0 + 1 × 9 = 9.', 'এক জায়গা হাতে করুন: −১ × ০ + ১ × ৯ = ৯।'] },
            mistakes: [['Training pictures only in daylight, use at night.', 'দিনের আলোর ছবিতে train, ব্যবহার রাতে।'], ['The network learned the background: all cows stood on grass.', 'Network background শিখে ফেলল: সব গরুই ঘাসে দাঁড়ানো ছিল।']],
            task: ['Take a grid of 5 × 5 and a filter for horizontal edges and calculate the result by hand.', '৫ × ৫-এর একটি ছক আর আড়াআড়ি কিনারার filter নিয়ে ফলটি হাতে বের করুন।'], link: 'cs231n',
            quiz: [{ q: ['Why does a CNN need fewer weights?', 'CNN-এ weight কম লাগে কেন?'], right: ['The same filter is used everywhere', 'একই filter সবখানে ব্যবহার হয়'], wrong: [['Pictures are small', 'ছবি ছোট'], ['It has no layers', 'এতে layer নেই']], why: ['A pattern is a pattern on the left and on the right.', 'বাঁয়ে হোক ডানে হোক, ছাঁচ একই।'] },
                { q: ['Which change is bad for reading letters?', 'অক্ষর পড়ার কাজে কোন বদল খারাপ?'], right: ['Mirror the picture', 'ছবি আয়নার মতো উল্টানো'], wrong: [['A little brighter', 'একটু উজ্জ্বল'], ['A little larger', 'একটু বড়']], why: ['b becomes d, and the label is wrong.', 'b হয়ে যায় d, label ভুল হয়।'] }] },
        { id: 'embeddings-transformers', title: ['Embeddings, attention, transformers', 'Embedding, attention ও transformer'], min: 30,
            idea: [['A network needs numbers, so each word (or piece of a word) gets a list of learned numbers, an embedding. Words used in similar ways lie close together. You can search with it: "cheap phone" finds "budget mobile" although no word is the same.', 'Network-এর সংখ্যা লাগে, তাই প্রতি শব্দ (বা শব্দের টুকরো) পায় শেখা সংখ্যার একটি তালিকা, যার নাম embedding। একইভাবে ব্যবহার হওয়া শব্দ কাছাকাছি থাকে। এ দিয়ে খোঁজাও যায়: “সস্তা ফোন” লিখলে “বাজেট মোবাইল” আসে, একটি শব্দও না মিললেও।'],
                ['But "bank" by the river is not the bank with money. Attention lets each word look at all others and take in what it needs. A transformer is many such layers. Language models are large transformers trained to guess the next piece of text. So they sound right, which is not the same as being right. Our LLM engineering sector goes on from here.', 'কিন্তু নদীর “bank” আর টাকার “bank” এক নয়। Attention প্রতি শব্দকে বাকি সব শব্দের দিকে তাকিয়ে দরকারটুকু নিতে দেয়। Transformer মানে এমন অনেক layer। Language model হলো বড় transformer, যা পরের টুকরো লেখা আন্দাজ করতে শেখে। তাই শুনতে ঠিক লাগে, তবে ঠিক হওয়া আলাদা কথা। এখান থেকে আমাদের LLM engineering sector এগোয়।']],
            example: { code: `            [animal, size]     made-up, real ones have hundreds
cat          0.9   0.2
kitten       0.9   0.1
bus          0.0   0.9

similarity (cosine)   cat-kitten 0.99     cat-bus 0.22

"She sat on the bank and watched the river"
 bank looks at:   river 0.61   sat 0.17   watched 0.09  ...

"The capital of Bangladesh is" -> Dhaka 0.97  a 0.01 ...`, note: ['The model gives a chance to each next piece. One of them is chosen, then it goes on.', 'Model প্রতি সম্ভাব্য পরের টুকরোর একটি সম্ভাবনা দেয়। একটি বাছা হয়, তারপর আবার।'] },
            mistakes: [['Believing that a fluent answer is a true one.', 'সাবলীল উত্তর মানেই সত্যি ভাবা।'], ['Training an own language model where a small ready one is enough.', 'ছোট তৈরি model-এই হয়, অথচ নিজে language model train করা।']],
            task: ['Turn 50 sentences into embeddings with a free model and find the nearest three to a question of yours.', 'বিনামূল্যের model দিয়ে ৫০টি বাক্যের embedding বানান, আর আপনার একটি প্রশ্নের কাছের তিনটি খুঁজুন।'], link: 'mlcc',
            quiz: [{ q: ['What does attention do?', 'Attention কী করে?'], right: ['Each word takes in what it needs from others', 'প্রতি শব্দ অন্যদের কাছ থেকে দরকারটুকু নেয়'], wrong: [['It makes the text shorter', 'লেখা ছোট করে'], ['It checks facts', 'তথ্য যাচাই করে']], why: ['So "bank" gets its meaning from the sentence.', 'তাই বাক্য থেকেই “bank”-এর মানে বোঝা যায়।'] },
                { q: ['What was a language model trained to do?', 'Language model কী করতে শেখে?'], right: ['Guess the next piece of text', 'লেখার পরের টুকরো আন্দাজ করা'], wrong: [['Say only true things', 'শুধু সত্যি বলা'], ['Search the web', 'Web খোঁজা']], why: ['Truth has to be checked separately.', 'সত্যি কি না, আলাদা করে দেখতে হয়।'] }] },
        { id: 'transfer-learning', title: ['Do not start from zero', 'শূন্য থেকে শুরু নয়'], min: 25,
            idea: [['Somebody already trained a network on more than a million pictures. It knows edges, textures, shapes. Take it, remove the last layer, add your own, and train only this with your 300 pictures of leaf diseases. It takes minutes instead of weeks.', 'কেউ আগেই দশ লাখের বেশি ছবিতে একটি network train করেছেন। সে কিনারা, বুনন, আকৃতি চেনে। সেটি নিন, শেষ layer সরিয়ে নিজেরটি বসান, আর পাতার রোগের ৩০০ ছবি দিয়ে শুধু সেটুকু train করুন। সপ্তাহের বদলে কয়েক মিনিট।'],
                ['If it is still not enough, thaw the upper layers and train them with a very small learning rate, or the old knowledge is destroyed. Prepare the pictures as the original did. Look at the licence and at which data it was trained with: prejudices come along too.', 'তাতেও না হলে ওপরের কয়েকটি layer খুলে খুব ছোট learning rate-এ train করুন, না হলে পুরোনো শেখা নষ্ট হয়। ছবি ঠিক আসল model-এর মতো করে তৈরি করুন। Licence দেখুন, আর কোন data-য় শেখা তা-ও: পক্ষপাতও সঙ্গে চলে আসে।']],
            example: { code: `from torchvision import models
import torch.nn as nn

w = models.ResNet18_Weights.DEFAULT
net = models.resnet18(weights=w)
for p in net.parameters():
    p.requires_grad = False                 # keep what it knows
net.fc = nn.Linear(net.fc.in_features, 4)   # 4 leaf diseases, new
prepare = w.transforms()                    # the same preparation

300 pictures      from zero 0.41     transfer 0.88
to train          11 million weights      2,052 weights`, note: ['512 × 4 + 4 = 2,052. The two scores are an example, measure your own.', '৫১২ × ৪ + ৪ = ২,০৫২। Score দুটি উদাহরণ, নিজেরটি মেপে দেখুন।'] },
            mistakes: [['Thawing everything at once with a large rate.', 'বড় rate-এ একবারেই সব খুলে দেওয়া।'], ['Other preparation than the original.', 'আসলটির চেয়ে আলাদাভাবে ছবি তৈরি করা।']],
            task: ['Collect 40 photos each of two things in your kitchen and train with transfer. Then test with photos of a friend.', 'রান্নাঘরের দুটি জিনিসের ৪০টি করে ছবি তুলে transfer দিয়ে train করুন। তারপর বন্ধুর তোলা ছবিতে test।'], link: 'fastai',
            quiz: [{ q: ['You have 300 pictures. The best way?', 'আপনার ৩০০ ছবি আছে। ভালো উপায়?'], right: ['A trained network, new last layer', 'Train করা network, নতুন শেষ layer'], wrong: [['A huge network from zero', 'শূন্য থেকে বিশাল network'], ['No validation, there are too few', 'কম বলে validation বাদ']], why: ['The general knowledge is already there.', 'সাধারণ জ্ঞানটা আগেই আছে।'] },
                { q: ['Why a small rate for the old layers?', 'পুরোনো layer-এ ছোট rate কেন?'], right: ['So as not to destroy what they know', 'যেন শেখা জিনিস নষ্ট না হয়'], wrong: [['To use more electricity', 'বেশি বিদ্যুৎ খরচ করতে'], ['They are at the end', 'সেগুলো শেষে থাকে']], why: ['They only need a fine adjustment.', 'তাদের শুধু সামান্য ঠিকঠাক লাগে।'] }] }
    ],
    'ship-and-care': [
        { id: 'save-and-serve', title: ['From the notebook to a service', 'Notebook থেকে service'], min: 30,
            idea: [['In the notebook age was filled with the median, in the app with 0. Nobody noticed, and all answers became worse. So save cleaning and model as one pipeline and use the same thing in both places. Write next to it: version, date, data, scores, versions of the libraries.', 'Notebook-এ ফাঁকা বয়সে বসানো হয়েছিল median, অ্যাপে ০। কেউ টের পাননি, সব উত্তর খারাপ হলো। তাই পরিষ্কার করা আর model এক pipeline হিসেবে সেভ করুন, দুই জায়গায় সেটিই চালান। পাশে লিখুন: version, তারিখ, data, score, library-র version।'],
                ['Then: at once for each request, or once a night for all? If the list is needed on Monday, a nightly file is enough and much simpler. For a service check the input, answer with a version, and have a rule in case the model fails. Begin in the shadow: it predicts, nobody acts, you compare.', 'তারপর ভাবুন: প্রতি request-এ সঙ্গে সঙ্গে, নাকি রাতে একবার সবার জন্য? তালিকা সোমবারে লাগলে রাতের একটি ফাইলই যথেষ্ট, অনেক সহজ। Service হলে input যাচাই করুন, উত্তরের সঙ্গে version দিন, আর model না চললে একটি সাধারণ নিয়ম রাখুন। শুরু হোক ছায়ায়: model বলে, কেউ কিছু করে না, আপনি মেলান।']],
            example: { code: `joblib.dump(model, "stop-2027-01-05.joblib")     # the WHOLE pipeline

class Student(BaseModel):
    days_present: int = Field(ge=0, le=15)
    distance_km: float = Field(ge=0, le=100)

@app.post("/score")
def score(s: Student):
    row = pd.DataFrame([s.model_dump()])
    p = float(model.predict_proba(row)[0, 1])
    return {"score": round(p, 2), "version": "2027-01-05"}

Test: 20 saved rows must give the same score in both places`, note: ['Load such files only from yourself. A joblib file from a stranger can run code.', 'এমন ফাইল শুধু নিজেরটাই খুলুন। অচেনা কারও joblib ফাইল code চালাতে পারে।'] },
            mistakes: [['Writing the cleaning again in another language.', 'পরিষ্কারের কাজটি আরেক ভাষায় নতুন করে লেখা।'], ['An answer without a version. Later nobody knows who said it.', 'Version ছাড়া উত্তর। পরে কেউ জানে না কোন model বলেছিল।']],
            task: ['Put your best model behind an address on your computer and write the test with 20 rows.', 'আপনার সেরা model-টি নিজের কম্পিউটারে একটি ঠিকানায় চালান, আর ২০ সারির test লিখুন।'], link: 'zoomcamp',
            quiz: [{ q: ['Why save the whole pipeline?', 'পুরো pipeline সেভ করবেন কেন?'], right: ['New data is prepared in the same way', 'নতুন data-ও একইভাবে তৈরি হয়'], wrong: [['The file is prettier', 'ফাইল সুন্দর'], ['It learns by itself', 'নিজে নিজে শেখে']], why: ['Else training and use drift apart.', 'না হলে training আর ব্যবহার আলাদা হয়ে যায়।'] },
                { q: ['A list is needed every Monday. The simplest?', 'প্রতি সোমবার একটি তালিকা লাগে। সবচেয়ে সহজ?'], right: ['A job on Sunday night', 'রবিবার রাতে একটি কাজ'], wrong: [['A service with 10 servers', '১০ server-এর service'], ['A phone app', 'ফোনের অ্যাপ']], why: ['Nobody waits for a single answer.', 'কেউ তো একেকটি উত্তরের অপেক্ষায় নেই।'] }] },
        { id: 'watch-drift', title: ['The world moves on: drift', 'জগৎ বদলায়: drift'], min: 25,
            idea: [['A model is a photo of the past. New products, a festival, a price rise, another phone camera: the inputs change, and the score falls without any error message. Watch three things: the inputs, the share of yes, and, as soon as the truth is known, the real score.', 'Model হলো অতীতের একটি ছবি। নতুন পণ্য, উৎসব, দাম বাড়া, ফোনের নতুন ক্যামেরা: input বদলায়, score পড়ে যায়, কোনো error আসে না। তিনটি জিনিস দেখুন: input, “হ্যাঁ”-র হার, আর সত্যিটা জানা গেলেই আসল score।'],
                ['The truth often comes late: whether somebody stops coming, you know after four weeks. Until then the inputs are your early warning. Decide beforehand what to do: look, train anew with fresh data, compare with the old one, and be able to go back. Not every change is harmful, so look before you retrain.', 'সত্যিটা প্রায়ই দেরিতে আসে: কেউ আসা বন্ধ করল কি না, জানবেন চার সপ্তাহ পরে। তার আগে input-ই আপনার আগাম সতর্কতা। কী করবেন আগেই ঠিক করুন: দেখা, নতুন data-তে আবার train, পুরোনোটির সঙ্গে মেলানো, আর ফেরার উপায় রাখা। সব বদল ক্ষতিকর নয়, তাই আবার train-এর আগে দেখুন।']],
            example: { code: `week    mean distance   missing   share yes   recall (4 weeks later)
 1          3.1 km         2 %       8 %        0.81
 2          3.2            2 %       9 %        0.80
 3          3.1           31 %      17 %        ?      <- alarm
 4          6.8           30 %      24 %        ?

Week 3: the form got a new field name -> distance empty
Week 4: a second school joined        -> really other students

Week 3: repair the pipeline, NOT retrain
Week 4: collect labels, train anew, compare`, note: ['Half of all "drift" is a broken pipeline. Look there first.', '“Drift”-এর বড় একটি অংশ আসলে ভাঙা pipeline। আগে সেখানে দেখুন।'] },
            mistakes: [['Retraining automatically with broken data.', 'ভাঙা data দিয়ে নিজে নিজে আবার train হতে দেওয়া।'], ['Watching the server and never the answers.', 'শুধু server দেখা, উত্তরগুলো কখনো না দেখা।']],
            task: ['Do the lab. Then write for your model: three numbers per week, a limit for each, and who looks at them.', 'Lab-টি করুন। তারপর আপনার model-এর জন্য লিখুন: সপ্তাহে তিনটি সংখ্যা, প্রতিটির সীমা, আর কে দেখবেন।'], link: 'awsml',
            quiz: [{ q: ['Suddenly 31 percent of a feature is missing. First', 'হঠাৎ একটি feature-এর ৩১ শতাংশ নেই। আগে'], right: ['check the pipeline', 'pipeline দেখব'], wrong: [['retrain', 'আবার train করব'], ['wait a year', 'এক বছর অপেক্ষা']], why: ['Probably something was renamed or broke.', 'সম্ভবত কিছুর নাম বদলেছে বা ভেঙেছে।'] },
                { q: ['Why watch the inputs if you want the score?', 'Score জানতে চাইলে input দেখবেন কেন?'], right: ['The truth arrives late', 'সত্যিটা দেরিতে জানা যায়'], wrong: [['It is more beautiful', 'দেখতে সুন্দর'], ['The score is secret', 'Score গোপন']], why: ['Inputs warn weeks earlier.', 'Input কয়েক সপ্তাহ আগেই সতর্ক করে।'] }] },
        { id: 'model-card-lesson', title: ['The model card: one honest page', 'Model card: এক সৎ পাতা'], min: 20,
            idea: [['A medicine has a leaflet: what for, how much, for whom not. A model needs one too. Purpose, data, scores for each group, known weaknesses, where it must not be used, who answers questions. One page, in plain words.', 'ওষুধের সঙ্গে কাগজ থাকে: কীসের জন্য, কতটা, কার জন্য নয়। Model-এরও তা লাগে। উদ্দেশ্য, data, প্রতি দলের score, জানা দুর্বলতা, কোথায় ব্যবহার নিষেধ, প্রশ্নের উত্তর কে দেবেন। এক পাতা, সহজ কথায়।'],
                ['Write it while you build and not afterwards. The line "not for" protects people best: a model that orders phone calls will one day be used to expel students if nobody forbids it. In a portfolio such a page shows more maturity than another hundredth in the score.', 'বানানোর সময়ই লিখুন, পরে নয়। “এ কাজে নয়” লাইনটিই মানুষকে সবচেয়ে বেশি বাঁচায়: কাকে ফোন করতে হবে তা বলা model একদিন ছাত্র বের করে দিতে ব্যবহার হবে, যদি কেউ মানা না করেন। Portfolio-তে এমন একটি পাতা score-এর আরও এক শতাংশের চেয়ে বেশি পরিপক্বতা দেখায়।']],
            example: { code: `STOP-RISK 2027-01-05
For        choosing 10 friendly phone calls in week 4
Not for    marks, punishment, expulsion, other schools
Data       3 schools, 2024 to 2026, 2,140 students, 9 % yes
Scores     recall 0.81 city, 0.70 village (n = 61, uncertain)
           rule "3 days missing": 0.55
Weak       new students, long illness
Changes    checked weekly, trained anew each term
Contact    a named teacher; a student may object`, note: ['It names the weak group and how uncertain the number is.', 'দুর্বল দলটির নাম আছে, আর সংখ্যাটি কতটা অনিশ্চিত তা-ও।'] },
            mistakes: [['Only advertising: "state of the art".', 'শুধু বিজ্ঞাপন: “সর্বাধুনিক”।'], ['Scores without the number of cases.', 'কয়টি ঘটনা, না লিখে score দেওয়া।']],
            task: ['Write the card for one of your models. Let somebody without technical knowledge tell you what it is for and what not.', 'আপনার একটি model-এর card লিখুন। প্রযুক্তি জানেন না এমন কেউ পড়ে বলুন, এটি কোন কাজে আর কোন কাজে নয়।'], link: 'cards',
            quiz: [{ q: ['Which line protects people most?', 'কোন লাইন মানুষকে সবচেয়ে বেশি বাঁচায়?'], right: ['Not for', '“এ কাজে নয়”'], wrong: [['The name', 'নাম'], ['The date', 'তারিখ']], why: ['Models are happily used for other things.', 'Model প্রায়ই অন্য কাজে লাগানো হয়।'] },
                { q: ['When do you write it?', 'কখন লিখবেন?'], right: ['While building', 'বানানোর সময়'], wrong: [['After the first scandal', 'প্রথম কেলেঙ্কারির পরে'], ['Never', 'কখনো না']], why: ['Then you still know what you decided and why.', 'তখন কী ঠিক করেছেন আর কেন, তা মনে থাকে।'] }] },
        { id: 'human-review', title: ['A way to say no', '“না” বলার পথ'], min: 20,
            idea: [['A model refuses a loan. The person asks: why? And whom can I talk to? If the answer is "the computer", you built something bad. For decisions about money, health, school and work, a person must be able to look at it, understand it and change it.', 'Model ঋণ দিতে মানা করল। মানুষটি জানতে চান: কেন? কার সঙ্গে কথা বলব? উত্তর যদি হয় “কম্পিউটার বলেছে”, তাহলে খারাপ কিছু বানিয়েছেন। টাকা, স্বাস্থ্য, স্কুল আর চাকরির সিদ্ধান্তে একজন মানুষ যেন দেখতে, বুঝতে আর বদলাতে পারেন।'],
                ['A person who only clicks "ok" 400 times a day is not a check. Give them time, the reasons and the right to disagree, and count how often they do. Let the model decide alone only in clear, harmless cases, pass on the uncertain ones, and learn from the corrections. In many countries laws demand this too; look up the rules for your field.', 'যে মানুষ দিনে ৪০০ বার শুধু “ok” চাপেন, তিনি কোনো পরীক্ষা নন। তাঁকে সময়, কারণ আর ভিন্নমতের অধিকার দিন, আর গুনুন কতবার তিনি দ্বিমত করেন। Model একা ঠিক করবে শুধু পরিষ্কার, নিরীহ ঘটনায়। অনিশ্চিতগুলো মানুষের কাছে দিন, আর সংশোধন থেকে শিখুন। অনেক দেশে আইনেও এটি লাগে, আপনার ক্ষেত্রের নিয়ম দেখে নিন।']],
            example: { code: `score of the loan helper
0.00 - 0.20   approve by itself (small sums)
0.20 - 0.60   a person decides, sees the 3 strongest reasons
0.60 - 1.00   a person decides, NEVER an automatic no

Letter: "The main reason was the short time in your present job.
 If something is wrong, call ... A person will look at it again
 within 5 days."

Counted per month: 212 looked at, 31 changed, 9 complaints, 4 right`, note: ['31 changes are not a failure. They are the best new examples you can get.', '৩১টি বদল ব্যর্থতা নয়। নতুন শেখার জন্য এগুলোই সেরা উদাহরণ।'] },
            mistakes: [['A complaint address that nobody reads.', 'এমন অভিযোগের ঠিকানা, যা কেউ পড়ে না।'], ['Reasons made up afterwards that do not come from the model.', 'পরে বানানো কারণ, যা model থেকে আসেনি।']],
            task: ['Take a model about people. Write the three zones, the letter and what you count every month.', 'মানুষ নিয়ে সিদ্ধান্তের একটি model নিন। তিনটি ভাগ, চিঠিটি আর মাসে কী গুনবেন লিখুন।'], link: 'fairness',
            quiz: [{ q: ['When may the model decide alone?', 'Model একা কখন সিদ্ধান্ত নিতে পারে?'], right: ['In clear, harmless cases', 'পরিষ্কার, নিরীহ ঘটনায়'], wrong: [['Always, it is quicker', 'সব সময়, দ্রুত বলে'], ['When refusing medical help', 'চিকিৎসা না দেওয়ার বেলায়']], why: ['A mistake can then easily be repaired.', 'তখন ভুল সহজে শোধরানো যায়।'] },
                { q: ['A reviewer never disagrees in 400 cases. This may mean', '৪০০ ঘটনায় reviewer একবারও দ্বিমত করেননি। এর মানে হতে পারে'], right: ['nobody really looks', 'কেউ আসলে দেখছেন না'], wrong: [['the model is surely perfect', 'Model নিশ্চিত নিখুঁত'], ['there were no cases', 'কোনো ঘটনাই ছিল না']], why: ['Check with a few planted mistakes.', 'ইচ্ছা করে কয়েকটি ভুল রেখে মিলিয়ে দেখুন।'] }] }
    ]
});
