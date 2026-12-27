// Sector: AI and machine learning. The studio labs really train small models in the page, on made-up data.
(() => {
    const keep = f => { let last, out; return v => { const k = JSON.stringify(v); if (k !== last) { last = k; out = f(v); } return out; }; };
    const noise = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };

    // Gradient descent on one weight: mark = w × hours.
    const HOURS = [1, 2, 3, 4, 5], MARKS = [9, 23, 28, 42, 51], loss = w => HOURS.reduce((s, x, i) => s + (w * x - MARKS[i]) ** 2, 0) / 5, BEST = HOURS.reduce((s, x, i) => s + x * MARKS[i], 0) / HOURS.reduce((s, x) => s + x * x, 0);
    const descend = keep(({ rate, steps }) => { let w = 1; const path = [w]; for (let k = 0; k < steps; k++) { w -= rate * 2 * HOURS.reduce((s, x, i) => s + x * (w * x - MARKS[i]), 0) / 5; path.push(w); } return { path, w, loss: loss(w) }; });

    // Polynomial fit by least squares with an L2 penalty.
    const truth = x => Math.sin(2.6 * x) * 0.8 + 0.2 * x, sample = (n, seed) => Array.from({ length: n }, (_, i) => { const x = -1 + 2 * (i + 0.5 * noise(i + 1, seed)) / (n - 0.5); return [x, truth(x) + (noise(i + 3, seed + 9) - 0.5) * 0.75]; });
    const VAL = sample(16, 5);
    const fit = keep(({ degree, ridge, points }) => {
        const train = sample(points, 2), n = degree + 1, lam = [0, 0.001, 0.01, 0.1, 1, 10][ridge], A = Array.from({ length: n }, () => Array(n + 1).fill(0));
        for (const [x, y] of train) for (let r = 0; r < n; r++) { for (let c = 0; c < n; c++) A[r][c] += x ** (r + c); A[r][n] += y * x ** r; }
        for (let r = 1; r < n; r++) A[r][r] += lam;
        for (let c = 0; c < n; c++) { let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r; [A[c], A[p]] = [A[p], A[c]]; for (let r = 0; r < n; r++) if (r !== c) { const f = A[r][c] / (A[c][c] || 1e-12); for (let k = c; k <= n; k++) A[r][k] -= f * A[c][k]; } }
        const w = A.map((r, i) => r[n] / (r[i] || 1e-12)), f = x => w.reduce((s, a, i) => s + a * x ** i, 0), err = set => Math.sqrt(set.reduce((s, [x, y]) => s + (f(x) - y) ** 2, 0) / set.length);
        return { train, f, inTrain: err(train), inVal: err(VAL) };
    });

    // 40 made-up screening results: [score, really ill].
    const CASES = [[.03, 0], [.05, 0], [.06, 0], [.08, 0], [.1, 0], [.12, 0], [.13, 0], [.15, 0], [.17, 0], [.18, 0], [.2, 0], [.22, 0], [.24, 0], [.26, 0], [.28, 0], [.29, 1], [.31, 0], [.33, 0], [.35, 0], [.37, 0], [.39, 0], [.41, 0], [.43, 1], [.45, 0], [.47, 0], [.49, 0], [.52, 0], [.55, 1], [.57, 0], [.6, 0], [.62, 0], [.66, 1], [.69, 0], [.72, 1], [.75, 0], [.79, 1], [.84, 0], [.88, 1], [.93, 1], [.97, 1]];
    const judge = th => { const c = { tp: 0, fp: 0, fn: 0, tn: 0 }; for (const [s, y] of CASES) c[s >= th ? (y ? 'tp' : 'fp') : (y ? 'fn' : 'tn')]++; const called = c.tp + c.fp; return { ...c, called, accuracy: (c.tp + c.tn) / CASES.length, precision: called ? c.tp / called : null, recall: c.tp / (c.tp + c.fn) }; };

    // A real one-hidden-layer network trained by full-batch gradient descent on two rings.
    const rings = (n, seed) => Array.from({ length: n }, (_, i) => { const y = i % 2, a = 2 * Math.PI * noise(i + 1, seed), r = y ? 0.12 + 0.4 * noise(i + 1, seed + 1) : 0.72 + 0.25 * noise(i + 1, seed + 1); return [r * Math.cos(a), r * Math.sin(a), y]; });
    const RT = rings(60, 21), RV = rings(40, 77);
    const train = keep(({ hidden, act, epochs }) => {
        const H = hidden, g = act === 'tanh' ? Math.tanh : x => x, W = Array.from({ length: H }, (_, h) => [0, 1, 2].map(k => (noise(h + 1, k + 40) - 0.5) * 2)), out = Array.from({ length: H + 1 }, (_, h) => (noise(h + 1, 60) - 0.5)), rate = act === 'tanh' ? 1.5 : 0.3;
        const run = (x, y) => { const a = W.map(w => g(w[0] * x + w[1] * y + w[2])); return [a, 1 / (1 + Math.exp(-(a.reduce((s, v, h) => s + v * out[h], 0) + out[H])))]; };
        for (let e = 0; e < epochs; e++) {
            const dW = W.map(() => [0, 0, 0]), dO = Array(H + 1).fill(0);
            for (const [x, y, t] of RT) { const [a, p] = run(x, y), d = p - t; for (let h = 0; h < H; h++) { dO[h] += d * a[h]; const b = d * out[h] * (act === 'tanh' ? 1 - a[h] * a[h] : 1); dW[h][0] += b * x; dW[h][1] += b * y; dW[h][2] += b; } dO[H] += d; }
            for (let h = 0; h < H; h++) { out[h] -= rate * dO[h] / RT.length; for (let k = 0; k < 3; k++) W[h][k] -= rate * dW[h][k] / RT.length; } out[H] -= rate * dO[H] / RT.length;
        }
        const p = (x, y) => run(x, y)[1], score = set => set.filter(([x, y, t]) => (p(x, y) >= 0.5) === Boolean(t)).length / set.length;
        return { p, train: score(RT), val: score(RV) };
    });
    const pct = n => Math.round(n * 100) + '%';

    SkillSectors.add({
        id: 'ai-ml', checkedOn: '2026-12-23',
        intro: ['Teach a computer from examples, then find out honestly how well it learned. You go from a straight line to a small neural network, and you see each idea move before you meet its formula.', 'উদাহরণ দেখিয়ে কম্পিউটারকে শেখান, তারপর সৎভাবে মাপুন সে কতটা শিখল। সরলরেখা থেকে শুরু করে ছোট neural network পর্যন্ত যাবেন, আর সূত্র দেখার আগে প্রতিটি ধারণা নিজের চোখে দেখবেন।'],
        jobs: ['Junior machine learning engineer, ML intern, research assistant, data scientist. Many first roles also need solid software and data skills.', 'জুনিয়র machine learning engineer, ML intern, research assistant, data scientist। প্রথম চাকরিতে প্রায়ই software আর data-র কাজও ভালো জানতে হয়।'],
        start: ['Python basics, school algebra and simple statistics. Vectors, derivatives and probability grow along the way.', 'Python-এর শুরুটা, স্কুলের বীজগণিত আর সহজ statistics জানা থাকতে হবে। Vector, derivative আর probability পথে যেতে যেতে শিখবেন।'],
        rules: [
            ['Use data you are allowed to use. Personal data about health, faces or money needs consent and a good reason.', 'যে data ব্যবহারের অনুমতি আছে, শুধু সেটিই নিন। কারও স্বাস্থ্য, মুখের ছবি বা টাকার তথ্য নিতে হলে তাঁর সম্মতি আর ভালো একটি কারণ লাগে।'],
            ['Report the result on data the model never saw. A high score without that means nothing.', 'Model কখনো দেখেনি এমন data-তে ফল কেমন, সেটিই জানান। তা না হলে score যত বেশিই হোক, তার কোনো দাম নেই।']
        ],
        university: { buet: ['CSE329 Machine Learning', 'CSE429 Deep Learning', 'CSE433 Image Processing and Computer Vision', 'MATH143 Linear Algebra'], du: ['CSE 4101 Machine Learning', 'CSE 4211 Deep Neural Network', 'CSE 4231 Computer Vision', 'MATH 1207 Linear Algebra'] },
        resources: {
            mlcc: { name: 'Machine Learning Crash Course', by: 'Google', kind: 'course', access: 'free', url: 'https://developers.google.com/machine-learning/crash-course' },
            mlccex: { name: 'Crash Course exercises', by: 'Google', kind: 'lab', access: 'free', url: 'https://developers.google.com/machine-learning/crash-course/exercises', note: ['Some notebooks open in Google Colab and need a Google account', 'কিছু notebook Google Colab-এ খোলে, আর তাতে Google account লাগে'] },
            fairness: { name: 'Crash Course: Fairness', by: 'Google', kind: 'course', access: 'free', url: 'https://developers.google.com/machine-learning/crash-course/fairness' },
            kintro: { name: 'Intro to Machine Learning', by: 'Kaggle Learn', kind: 'lab', access: 'account', url: 'https://www.kaggle.com/learn/intro-to-machine-learning', note: ['Reading is open. An account runs the exercises', 'সবাই পড়তে পারেন। অনুশীলন চালাতে account লাগে'] },
            kpandas: { name: 'Pandas', by: 'Kaggle Learn', kind: 'lab', access: 'account', url: 'https://www.kaggle.com/learn/pandas' },
            titanic: { name: 'Titanic practice competition', by: 'Kaggle', kind: 'lab', access: 'account', url: 'https://www.kaggle.com/competitions/titanic' },
            khan: { name: 'Statistics and Probability', by: 'Khan Academy', kind: 'course', access: 'free', url: 'https://www.khanacademy.org/math/statistics-probability' },
            statquest: { name: 'Video index', by: 'StatQuest', kind: 'video', access: 'free', url: 'https://statquest.org/video_index.html', note: ['Short, friendly videos. Printed guides and books are paid', 'ছোট ছোট সহজ ভিডিও। Study guide আর বই কিনতে হয়'] },
            inria: { name: 'Machine learning in Python with scikit-learn', by: 'Inria', kind: 'course', access: 'free', url: 'https://inria.github.io/scikit-learn-mooc/' },
            pitfalls: { name: 'Common pitfalls and recommended practices', by: 'scikit-learn', kind: 'docs', access: 'free', url: 'https://scikit-learn.org/stable/common_pitfalls.html' },
            cv: { name: 'Cross-validation guide', by: 'scikit-learn', kind: 'docs', access: 'free', url: 'https://scikit-learn.org/stable/modules/cross_validation.html' },
            cs229: { name: 'CS229: Machine Learning', by: 'Stanford', kind: 'course', access: 'free', url: 'https://cs229.stanford.edu/', note: ['University level, with much mathematics. The outline is open; some course files are only for Stanford students.', 'বিশ্ববিদ্যালয়ের কোর্স, গণিত বেশি। বিষয়সূচি সবাই দেখতে পারেন, তবে কিছু ফাইল শুধু Stanford-এর শিক্ষার্থীদের জন্য।'] },
            mlspec: { name: 'Machine Learning Specialization', by: 'Stanford and DeepLearning.AI, on Coursera', kind: 'course', access: 'paid', url: 'https://www.coursera.org/specializations/machine-learning-introduction', note: ['A Coursera subscription. Financial aid may be available', 'Coursera-র subscription লাগে। Financial aid-এর জন্য আবেদন করতে পারেন'] },
            fastai: { name: 'Practical Deep Learning for Coders', by: 'fast.ai', kind: 'course', access: 'free', url: 'https://course.fast.ai/' },
            cs231n: { name: 'CS231n course notes', by: 'Stanford', kind: 'docs', access: 'free', url: 'https://cs231n.github.io/' },
            mit: { name: '6.S191: Introduction to Deep Learning', by: 'MIT', kind: 'course', access: 'free', url: 'https://introtodeeplearning.com/' },
            zoomcamp: { name: 'Machine Learning Zoomcamp', by: 'DataTalks.Club', kind: 'course', access: 'free', url: 'https://github.com/DataTalksClub/machine-learning-zoomcamp' },
            cards: { name: 'Model cards', by: 'Hugging Face', kind: 'docs', access: 'free', url: 'https://huggingface.co/docs/hub/model-cards' },
            awsml: { name: 'AWS Certified Machine Learning Engineer, Associate', by: 'AWS', kind: 'cert', access: 'paid', url: 'https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/', note: ['A paid exam meant for people who already work with ML on AWS', 'টাকা দিয়ে দিতে হয় এমন পরীক্ষা। যাঁরা আগে থেকেই AWS-এ ML-এর কাজ করেন, তাঁদের জন্য'] }
        },
        modules: [
            { id: 'maths-and-tools', level: 1, title: ['The maths and tools you really need', 'যতটুকু গণিত আর যে tool সত্যিই লাগে'],
                why: ['You do not need all of mathematics before you start. You need to read a table, a slope and a probability.', 'শুরু করতে সব গণিত জানা লাগে না। টেবিল, ঢাল আর probability পড়ে বুঝতে পারলেই চলে।'],
                plan: [
                { days: 4, text: ['NumPy: arrays, shapes, slices, broadcasting. Redo ten loops as array operations and compare the speed.', 'NumPy শিখুন: array, shape, slice আর broadcasting। দশটি loop-কে array-র হিসাব দিয়ে আবার লিখুন, আর দেখুন কতটা দ্রুত হলো।'] },
                { days: 4, text: ['Vectors, dot product and matrices: solve 30 exercises on paper, then check each one in NumPy.', 'Vector, dot product আর matrix নিয়ে কাগজে ৩০টি অঙ্ক করুন। প্রতিটির উত্তর NumPy দিয়ে মিলিয়ে নিন।'] },
                { days: 3, text: ['Slope and derivative: draw five curves, find the slope by hand and by small steps in code.', 'ঢাল আর derivative শিখুন: পাঁচটি curve আঁকুন। প্রতিটির ঢাল হাতে বের করুন, আবার code-এ ছোট ধাপ দিয়েও।'] },
                { days: 3, text: ['pandas and charts: load an open dataset, describe each column and draw six plots with one sentence under each.', 'pandas আর chart শিখুন: একটি খোলা dataset নিন, কোন column-এ কী আছে লিখুন, ছয়টি chart আঁকুন, আর প্রতিটির নিচে এক বাক্যে লিখুন কী দেখা যাচ্ছে।'] }],
            build: ['A notebook that explores one open dataset: shape, missing values, six charts and three questions worth asking.', 'একটি খোলা dataset নিয়ে notebook: কত বড়, কোথায় ফাঁকা, ছয়টি chart, আর তিনটি প্রশ্ন যার উত্তর জানতে ইচ্ছা করে।'],
            done: [
                ['Say the shape of a matrix product before you run it', 'দুটি matrix গুণ করলে shape কী হবে, চালানোর আগেই বলতে পারেন'],
                ['Explain a dot product with a picture', 'ছবি এঁকে dot product বুঝিয়ে বলতে পারেন'],
                ['Load, filter, group and plot a table without searching for each command', 'প্রতিটি command না খুঁজেই একটি টেবিল load, filter, group আর plot করতে পারেন']],
            concepts: [
                    { name: ['Vectors and matrices', 'Vector আর matrix'], text: ['A row of features is a vector. A table is a matrix. Most models multiply them.', 'একটি সারির সব feature মিলে হয় vector, আর পুরো টেবিলটি হলো matrix। বেশির ভাগ model এগুলো গুণ করেই চলে।'] },
                    { name: ['Slope', 'ঢাল (derivative)'], text: ['It says how much the error changes when you nudge a number, and in which direction.', 'একটি সংখ্যা একটু নাড়ালে error কোন দিকে আর কতটা বদলায়, ঢাল তা বলে দেয়।'] },
                    { name: ['Mean and spread', 'গড়, আর মান কতটা ছড়ানো'], text: ['Look at both before any model. A strange minimum often means dirty data.', 'Model বানানোর আগে দুটিই দেখুন। সবচেয়ে ছোট মানটি অদ্ভুত হলে বুঝবেন data-তে হয়তো ভুল আছে।'] },
                    { name: ['NumPy, pandas, scikit-learn', 'NumPy, pandas, scikit-learn'], text: ['NumPy does array maths, pandas handles tables and scikit-learn trains classic models with the same few commands.', 'NumPy হিসাব করে array দিয়ে, pandas টেবিল সামলায়, আর scikit-learn একই কয়েকটি command দিয়ে চেনা model-গুলো train করে।'] }],
                labs: ['matrix-by-hand'],
                practice: [{ key: 'kpandas', do: ['Do every exercise. You will use these commands daily.', 'সব অনুশীলন করুন। এই command-গুলো প্রতিদিন লাগবে।'] }, { key: 'khan', do: ['Study averages, spread and probability first.', 'আগে গড়, মান কতটা ছড়ানো আর probability শিখুন।'] }, { key: 'statquest', do: ['Watch when a word such as “variance” is unclear.', '“Variance”-এর মতো কোনো শব্দ না বুঝলে এখানে দেখুন।'] }] },
            { id: 'data-and-leakage', level: 1, title: ['Frame the problem and guard the data', 'সমস্যাটি ঠিক করে বোঝা, আর data আলাদা রাখা'],
                why: ['A model that has seen the answer looks brilliant in the lab and useless in life. This is the most common beginner disaster.', 'উত্তর আগেই দেখে ফেলা model ল্যাবে দারুণ করে, কিন্তু আসল কাজে কিছুই পারে না। নতুনরা সবচেয়ে বেশি এই ভুলটিই করেন।'],
                plan: [
                { days: 2, text: ['Turn five real questions into features, label, moment of prediction and cost of a mistake.', 'সত্যিকারের পাঁচটি প্রশ্ন নিন। প্রতিটির জন্য লিখুন: feature কী, label কী, ঠিক কখন অনুমান করতে হবে, আর ভুল হলে কী ক্ষতি।'] },
                { days: 3, text: ['Split data three ways: random, by group, by date. Show how the score changes when the split is wrong.', 'Data তিনভাবে ভাগ করুন: এলোমেলো, group ধরে, আর তারিখ ধরে। ভুলভাবে ভাগ করলে score কীভাবে বদলে যায়, দেখান।'] },
                { days: 2, text: ['Do the lab. Then hide a leak in a small dataset, swap with a friend and find theirs.', 'ল্যাবটি করুন। তারপর ছোট একটি dataset-এ একটি leak লুকিয়ে রেখে বন্ধুর সঙ্গে বদল করুন, আর তাঁরটা খুঁজে বের করুন।'] }],
            build: ['A problem card and a clean split for your project, with a baseline that uses no machine learning.', 'আপনার project-এর জন্য এক পেজে সমস্যাটির বর্ণনা, আর ঠিকমতো ভাগ করা data। সঙ্গে একটি baseline, যাতে machine learning নেই।'],
            done: [
                ['Name the moment of prediction for any problem', 'যেকোনো সমস্যায় ঠিক কখন অনুমান করতে হবে, বলতে পারেন'],
                ['Spot a leak from a list of columns', 'Column-এর তালিকা দেখেই leak ধরতে পারেন'],
                ['Defend your split to someone who disagrees', 'Data কেন এভাবে ভাগ করেছেন, একমত নন এমন মানুষকেও বোঝাতে পারেন']],
            concepts: [
                    { name: ['Features and label', 'Feature আর label'], text: ['Features are what you know. The label is what you want to predict.', 'Feature হলো যা আপনি জানেন। Label হলো যা আপনি অনুমান করতে চান।'] },
                    { name: ['Moment of prediction', 'ঠিক কখন অনুমান করবেন'], text: ['Write down exactly when the prediction is made. Anything learned later is forbidden.', 'ঠিক কোন মুহূর্তে অনুমান করতে হবে, লিখে রাখুন। তার পরে যা জানা যায়, তা ব্যবহার করা যাবে না।'] },
                    { name: ['Train, validation, test', 'Train, validation, test'], text: ['Learn on the first, choose on the second, and open the third once, at the end.', 'প্রথম ভাগ দিয়ে শেখান, দ্বিতীয় ভাগ দেখে বেছে নিন, আর তৃতীয় ভাগ খুলুন একবারই, একদম শেষে।'] },
                    { name: ['Baseline', 'Baseline'], text: ['First try the simplest rule, such as “always say no”. Your model must beat it.', 'আগে সবচেয়ে সহজ নিয়মটি চেষ্টা করুন, যেমন “সব সময় না”। আপনার model-কে এর চেয়ে ভালো করতে হবে।'] }],
                labs: ['leakage'],
                practice: [{ key: 'pitfalls', do: ['Read the part on data leakage and copy the pipeline pattern.', 'Data leakage-এর অংশ পড়ুন, আর pipeline কীভাবে লিখতে হয় শিখুন।'] }, { key: 'kintro', do: ['Do the lessons on validation.', 'Validation নিয়ে lesson-টি করুন।'] }] },
            { id: 'linear-models', level: 1, title: ['Linear models and gradient descent', 'Linear model আর gradient descent'],
                why: ['The same small loop that fits a line also trains the largest networks: guess, measure the error, step downhill.', 'যে ছোট loop দিয়ে সরলরেখা মেলানো হয়, সবচেয়ে বড় network-ও শেখে সেটি দিয়েই: অনুমান করো, কতটা ভুল মাপো, ঢাল বেয়ে একটু নামো।'],
                plan: [
                { days: 3, text: ['Derive the gradient of squared error on paper. Code linear regression from zero with NumPy.', 'কাগজে squared error-এর gradient বের করুন। তারপর শুধু NumPy দিয়ে linear regression লিখুন।'] },
                { days: 2, text: ['Do the lab. Plot the loss for five learning rates and explain every curve.', 'ল্যাবটি করুন। পাঁচটি learning rate নিয়ে loss-এর curve আঁকুন, আর কোনটি কেন এমন হলো লিখুন।'] },
                { days: 3, text: ['Logistic regression from zero: sigmoid, log loss, decision line. Compare with scikit-learn.', 'নিজে logistic regression লিখুন: sigmoid, log loss আর decision line। ফল scikit-learn-এর সঙ্গে মিলিয়ে দেখুন।'] }],
            build: ['Your own linear and logistic regression, matching scikit-learn to three decimals on one dataset.', 'নিজের লেখা linear আর logistic regression, যা একটি dataset-এ scikit-learn-এর সঙ্গে দশমিকের পরে তিন ঘর পর্যন্ত মেলে।'],
            done: [
                ['Write the update rule without looking', 'না দেখে লিখতে পারেন weight কীভাবে বদলায়'],
                ['Tell from a loss curve that the learning rate is too high', 'Loss-এর curve দেখে বলতে পারেন learning rate বেশি কি না'],
                ['Explain what one coefficient means and what it does not', 'একটি coefficient থেকে কী বোঝা যায় আর কী বোঝা যায় না, বলতে পারেন']],
            concepts: [
                    { name: ['Linear regression', 'Linear regression'], text: ['Predict a number as a weighted sum of the features.', 'প্রতিটি feature-কে একটি ওজন দিয়ে গুণ করে যোগ করে, আর তা থেকে একটি সংখ্যা অনুমান করে।'] },
                    { name: ['Loss', 'Loss'], text: ['One number for how wrong the model is. Training means making it smaller.', 'Model কতটা ভুল করছে, তা একটিমাত্র সংখ্যায়। Training মানে এই সংখ্যাটি কমানো।'] },
                    { name: ['Learning rate', 'Learning rate'], text: ['The size of each step. Too small is slow. Too large jumps over the valley.', 'প্রতিটি ধাপ কত বড় হবে। খুব ছোট হলে অনেক সময় লাগে, খুব বড় হলে নিচের জায়গাটি পার হয়ে যায়।'] },
                    { name: ['Logistic regression', 'Logistic regression'], text: ['The weighted sum becomes a probability between 0 and 1. A strong first model for yes or no.', 'যোগফলটিকে ০ থেকে ১-এর মধ্যে একটি probability বানায়। হ্যাঁ বা না অনুমান করতে এটি দিয়ে শুরু করা ভালো।'] }],
                labs: ['gradient-descent'],
                practice: [{ key: 'mlcc', do: ['Finish the linear and logistic regression modules.', 'Linear আর logistic regression-এর module শেষ করুন।'] }, { key: 'mlccex', do: ['Do the programming exercise on linear regression.', 'Linear regression-এর code-এর অনুশীলনটি করুন।'] }, { key: 'cs229', do: ['Read the first notes if you enjoy proofs.', 'প্রমাণ দেখতে ভালো লাগলে শুরুর দিকের notes পড়ুন।'] }] },
            { id: 'overfitting', level: 2, title: ['Overfitting and validation', 'Overfitting আর validation'],
                why: ['A model can memorise its examples, like a student who learns old answers by heart and fails a new question.', 'Model উদাহরণ মুখস্থ করে ফেলতে পারে। যেমন একজন শিক্ষার্থী পুরোনো প্রশ্নের উত্তর মুখস্থ করলেন, কিন্তু নতুন প্রশ্নে আটকে গেলেন।'],
                plan: [
                { days: 2, text: ['Do the lab, then draw learning curves for a model that is too simple and one that is too free.', 'ল্যাবটি করুন। তারপর দুটি model-এর learning curve আঁকুন: একটি খুব সরল, আরেকটি যা যত খুশি বাঁকতে পারে।'] },
                { days: 3, text: ['Cross-validation, ridge, lasso and early stopping. Tune one setting properly and report the spread, not only the best.', 'Cross-validation, ridge, lasso আর early stopping শিখুন। একটি setting ঠিকমতো বেছে নিন, আর শুধু সেরা score নয়, score কতটা কমবেশি হয় তা-ও লিখুন।'] },
                { days: 2, text: ['Build a pipeline so that scaling is learned only from training folds. Show the score with and without the mistake.', 'এমন একটি pipeline বানান, যেখানে scaling শেখে শুধু training-এর অংশ থেকে। ভুলভাবে করলে আর ঠিকভাবে করলে score কত, দুটিই দেখান।'] }],
            build: ['A tuning report: three models, five folds, mean and spread, and one honest choice.', 'একটি report: তিনটি model, পাঁচ fold, গড় score আর তা কতটা কমবেশি হয়। শেষে সৎ একটি সিদ্ধান্ত।'],
            done: [
                ['Read a learning curve and choose the next step', 'Learning curve দেখে বুঝতে পারেন এরপর কী করতে হবে'],
                ['Keep the test set closed until the end', 'শেষ পর্যন্ত test set না খুলে থাকতে পারেন'],
                ['Explain why the best of 200 trials looks better than it is', '২০০ বার চেষ্টার সেরাটি কেন আসলের চেয়ে ভালো দেখায়, বলতে পারেন']],
            concepts: [
                    { name: ['Underfitting', 'Underfitting'], text: ['Too simple: bad on training data and on new data.', 'Model বেশি সরল। তাই training data-তেও খারাপ করে, নতুন data-তেও।'] },
                    { name: ['Overfitting', 'Overfitting'], text: ['Too flexible: very good on training data, bad on new data.', 'Model বেশি বাঁকতে পারে। তাই training data-তে খুব ভালো করে, কিন্তু নতুন data-তে খারাপ।'] },
                    { name: ['Regularisation', 'Regularisation'], text: ['A penalty for large weights. It keeps a flexible model calm.', 'Weight বেশি বড় হলে শাস্তি দেওয়া। এতে model অকারণে বেশি বাঁকে না।'] },
                    { name: ['Cross-validation', 'Cross-validation'], text: ['Take turns: each part of the data is used once for checking. Useful when data is scarce.', 'Data কয়েক ভাগ করে পালা করে একেক ভাগ দিয়ে যাচাই করা। Data কম থাকলে খুব কাজে লাগে।'] }],
                labs: ['overfit'],
                practice: [{ key: 'inria', do: ['Do the module on overfitting and underfitting.', 'Overfitting আর underfitting-এর module-টি করুন।'] }, { key: 'cv', do: ['Learn which split fits grouped or dated data.', 'একই group-এর অনেক সারি বা তারিখ থাকলে data কীভাবে ভাগ করতে হয়, শিখুন।'] }, { key: 'mlcc', do: ['Read the module on datasets and overfitting.', 'Dataset আর overfitting-এর module পড়ুন।'] }] },
            { id: 'metrics', level: 2, title: ['Choose the right score', 'কী দিয়ে মাপবেন, ঠিক করা'],
                why: ['If 2 people in 100 are ill, a model that always says “healthy” is 98% accurate and helps nobody.', '১০০ জনে ২ জন অসুস্থ হলে, যে model সব সময় “সুস্থ” বলে সেটিও ৯৮% ঠিক। অথচ তা কারও কোনো কাজে লাগে না।'],
                plan: [
                { days: 2, text: ['Work out precision, recall, F1 and specificity by hand from three confusion matrices.', 'তিনটি confusion matrix থেকে হাতে হিসাব করে precision, recall, F1 আর specificity বের করুন।'] },
                { days: 2, text: ['Do both labs: choose a threshold by cost, then write the ranking metric yourself.', 'দুটি ল্যাবই করুন: আগে ক্ষতি দেখে threshold বেছে নিন, তারপর নিজে একটি ranking metric লিখুন।'] },
                { days: 3, text: ['Calibration, rare classes and errors by group. Find one group your model serves badly.', 'Calibration, খুব কম দেখা যায় এমন class, আর আলাদা আলাদা দলে ভুল কত, শিখুন। আপনার model কোন দলের জন্য সবচেয়ে খারাপ, খুঁজে বের করুন।'] }],
            build: ['A one-page metric choice for your project: costs, threshold, errors by group and what nobody should use the model for.', 'আপনার project কী দিয়ে মাপছেন, তা নিয়ে এক পেজ: ভুলের ক্ষতি, threshold, কোন দলে কত ভুল, আর কোন কাজে এই model ব্যবহার করা ঠিক নয়।'],
            done: [
                ['Explain why 99% accuracy can be useless', '৯৯% accuracy-ও কেন কাজে না লাগতে পারে, বলতে পারেন'],
                ['Choose a threshold from costs, not from 0.5', 'শুধু 0.5 না নিয়ে, ক্ষতি দেখে threshold ঠিক করতে পারেন'],
                ['Say what ROC AUC means as a sentence about two people', 'দুজন মানুষের উদাহরণ দিয়ে এক বাক্যে বলতে পারেন ROC AUC মানে কী']],
            concepts: [
                    { name: ['Precision', 'Precision'], text: ['Of the cases you flagged, how many were right?', 'যাঁদের আপনি বেছে নিলেন, তাঁদের কত ভাগ আসলেই ঠিক?'] },
                    { name: ['Recall', 'Recall'], text: ['Of the real cases, how many did you catch?', 'আসলে যতগুলো ছিল, তার কত ভাগ আপনি ধরতে পেরেছেন?'] },
                    { name: ['Threshold', 'Threshold'], text: ['The model gives a score. You choose where “yes” begins, and that choice is about costs.', 'Model শুধু একটি score দেয়। কত থেকে “হ্যাঁ” ধরবেন, তা ঠিক করেন আপনি। আর সেটি আসলে কোন ভুলে কত ক্ষতি, তার হিসাব।'] },
                    { name: ['Errors for groups', 'কোন দলে কত ভুল'], text: ['Check the score for each group of people. A good average can hide harm to a few.', 'মানুষের প্রতিটি দলের জন্য আলাদা করে score দেখুন। গড় ভালো হলেও তার আড়ালে অল্প কিছু মানুষের ক্ষতি লুকিয়ে থাকতে পারে।'] }],
                labs: ['threshold', 'auc-ranking'],
                practice: [{ key: 'mlcc', do: ['Play with the threshold in the classification module.', 'Classification module-এ threshold নেড়ে দেখুন কী হয়।'] }, { key: 'fairness', do: ['See how one overall score can hide bias.', 'একটিমাত্র score কীভাবে bias লুকিয়ে রাখে, দেখুন।'] }, { key: 'statquest', do: ['Watch the videos on the confusion matrix and ROC.', 'Confusion matrix আর ROC-এর ভিডিও দেখুন।'] }] },
            { id: 'classic-models', level: 2, title: ['Neighbours, trees and groups', 'কাছের উদাহরণ, tree আর দল খোঁজা'],
                why: ['For tables, tree-based models are often the best place to start, and they train in seconds.', 'টেবিলের data-তে tree দিয়ে বানানো model দিয়ে শুরু করাই প্রায়ই সবচেয়ে ভালো। Train করতেও কয়েক সেকেন্ড লাগে।'],
                plan: [
                { days: 3, text: ['Do the lab, then add scaling and weighted voting to your neighbours model.', 'ল্যাবটি করুন। তারপর নিজের neighbours model-এ scaling দিন, আর যে যত কাছে তার ভোটের ওজন তত বেশি করুন।'] },
                { days: 4, text: ['Decision trees: compute one split by hand, then random forest and gradient boosting on Titanic. Try 15 ideas and log every score.', 'Decision tree-র একটি split হাতে বের করুন। তারপর Titanic-এ random forest আর gradient boosting চালান। ১৫টি আইডিয়া চেষ্টা করুন, আর সব score লিখে রাখুন।'] },
                { days: 3, text: ['k-means and PCA: write k-means yourself, choose k, and say when the groups mean nothing.', 'k-means আর PCA শিখুন: নিজে k-means লিখুন, k বেছে নিন, আর বলুন কখন দলগুলোর কোনো মানে থাকে না।'] },
                { days: 2, text: ['Feature work: dates, categories, text counts, missing flags. Remove features and see which ones matter.', 'নতুন feature বানান: তারিখ থেকে, category থেকে, শব্দ গুনে, আর মান ফাঁকা ছিল কি না তা থেকে। তারপর একটি একটি করে বাদ দিয়ে দেখুন কোনটি সত্যিই কাজে লাগে।'] }],
            build: ['A tabular competition entry with an experiment log of at least 15 runs and an error analysis of 30 wrong rows.', 'টেবিলের data-র একটি competition-এ আপনার submission। সঙ্গে অন্তত ১৫ বার চেষ্টার হিসাব, আর ৩০টি ভুল সারি দেখে কী বুঝলেন তা লেখা।'],
            done: [
                ['Compute information gain or Gini for one split', 'একটি split-এর information gain বা Gini বের করতে পারেন'],
                ['Beat your baseline on validation and explain why', 'Validation-এ baseline-এর চেয়ে ভালো করে কারণ বলতে পারেন'],
                ['Name two cases where a tree beats a neural network', 'কোন দুটি জায়গায় tree neural network-এর চেয়ে ভালো, বলতে পারেন']],
            concepts: [
                    { name: ['k-nearest neighbours', 'k-nearest neighbours'], text: ['Look at the k most similar examples and let them vote.', 'সবচেয়ে বেশি মেলে এমন k-টি উদাহরণ খুঁজুন, আর তাদের ভোট নিন।'] },
                    { name: ['Scaling', 'সব feature এক মাপে আনা'], text: ['Without it, a feature with big numbers drowns the others.', 'এটি না করলে যে feature-এর সংখ্যা বড়, সেটিই বাকি সবাইকে ঢেকে দেয়।'] },
                    { name: ['Decision trees and forests', 'Decision tree আর forest'], text: ['A tree asks yes-or-no questions. A forest averages many different trees and overfits less.', 'Tree একের পর এক হ্যাঁ-না প্রশ্ন করে। Forest অনেকগুলো আলাদা tree-র গড় নেয়, তাই overfit কম হয়।'] },
                    { name: ['Gradient boosting', 'Gradient boosting'], text: ['Trees built one after another, each correcting the last. XGBoost and LightGBM are well-known tools.', 'একটির পর একটি tree, আর প্রতিটি আগেরটির ভুল ঠিক করে। XGBoost আর LightGBM খুব চেনা দুটি tool।'] },
                    { name: ['Clustering', 'Clustering'], text: ['Finds groups when there is no label. You must judge whether the groups mean anything.', 'Label না থাকলেও একই রকম জিনিসের দল খুঁজে দেয়। দলগুলোর সত্যিই কোনো মানে আছে কি না, তা আপনাকেই দেখতে হবে।'] }],
                labs: ['knn'],
                practice: [{ key: 'kintro', do: ['Train a decision tree and a random forest.', 'একটি decision tree আর একটি random forest train করুন।'] }, { key: 'titanic', do: ['Make a first submission with a baseline, then improve it.', 'আগে baseline দিয়ে একবার submit করুন, তারপর ভালো করতে থাকুন।'] }, { key: 'inria', do: ['Compare forests and boosting on the same data.', 'একই data-তে forest আর boosting চালিয়ে মিলিয়ে দেখুন।'] }, { key: 'mlspec', do: ['A well-known paid path if you prefer graded courses.', 'নম্বর আর assignment-সহ কোর্স চাইলে এটি টাকা দিয়ে করার চেনা একটি পথ।'] }] },
            { id: 'neural-networks', level: 3, title: ['Neural networks and deep learning', 'Neural network আর deep learning'],
                why: ['Images, sound and language have patterns that are too tangled for hand-made features. Networks learn the features themselves.', 'ছবি, শব্দ আর ভাষা এত জটিল যে হাতে feature বানিয়ে পারা যায় না। Network নিজেই feature শিখে নেয়।'],
                plan: [
                { days: 3, text: ['Do both labs: feel what a hidden layer adds, then write backpropagation for a two-layer network and check it with small steps.', 'দুটি ল্যাবই করুন। আগে দেখুন hidden layer থাকলে কী বাড়তি পাওয়া যায়। তারপর দুই layer-এর backpropagation লিখুন, আর ছোট ধাপ দিয়ে মিলিয়ে দেখুন।'] },
                { days: 4, text: ['PyTorch: tensors, autograd, dataset, training loop, saving. Write the loop from memory three times.', 'PyTorch শিখুন: tensor, autograd, dataset, training loop আর save করা। না দেখে তিনবার loop-টি লিখুন।'] },
                { days: 4, text: ['Images: train a small CNN, then fine-tune a pretrained model on 200 photos you took. Look at every mistake.', 'ছবি নিয়ে কাজ করুন: ছোট একটি CNN train করুন। তারপর নিজের তোলা ২০০টি ছবি দিয়ে একটি pretrained model fine-tune করুন। যেগুলো ভুল হলো, প্রতিটি দেখুন।'] },
                { days: 5, text: ['Text: embeddings, attention by hand for four words, a tiny transformer block, then fine-tune a small language model.', 'লেখা নিয়ে কাজ করুন: embedding, চারটি শব্দ নিয়ে হাতে attention, ছোট একটি transformer block, তারপর ছোট একটি language model fine-tune।'] }],
            build: ['An image or text classifier on data you collected, with a fine-tuned model, a confusion matrix and ten explained mistakes.', 'নিজের জোগাড় করা data দিয়ে ছবি বা লেখা চেনার একটি classifier: fine-tune করা model, confusion matrix, আর দশটি ভুল কেন হলো তা লেখা।'],
            done: [
                ['Write a training loop without help', 'কারও সাহায্য ছাড়াই training loop লিখতে পারেন'],
                ['Find why a network does not learn: data, rate, shapes or labels', 'Network কেন শিখছে না, খুঁজে বের করতে পারেন: data, learning rate, shape, নাকি label'],
                ['Explain attention with your own small numbers', 'নিজের বানানো ছোট সংখ্যা দিয়ে attention বুঝিয়ে বলতে পারেন']],
            concepts: [
                    { name: ['Neuron and layer', 'Neuron আর layer'], text: ['A neuron is a weighted sum followed by a bend. A layer is many of them side by side.', 'Neuron input-গুলোকে ওজন দিয়ে গুণ করে যোগ করে, তারপর ফলটি একটু বাঁকিয়ে দেয়। Layer মানে পাশাপাশি অনেক neuron।'] },
                    { name: ['Activation', 'Activation'], text: ['The bend. Without it, a hundred layers are still only one straight line.', 'বাঁকানোর এই অংশটি না থাকলে একশো layer মিলেও একটি সরলরেখাই হয়।'] },
                    { name: ['Backpropagation', 'Backpropagation'], text: ['Finds the slope for every weight by working back from the error.', 'শেষের error থেকে পেছনের দিকে গিয়ে বের করে প্রতিটি weight-এর ঢাল কত।'] },
                    { name: ['CNNs and transformers', 'CNN আর transformer'], text: ['CNNs look for small patterns across an image. Transformers let every part of the input look at every other part.', 'CNN পুরো ছবিতে ছোট ছোট নকশা খোঁজে। Transformer-এ input-এর প্রতিটি অংশ অন্য সব অংশকে দেখতে পারে।'] },
                    { name: ['Transfer learning', 'Transfer learning'], text: ['Start from a trained model and adjust it with your small dataset. It saves time and electricity.', 'আগে থেকে train করা একটি model নিয়ে নিজের ছোট dataset দিয়ে তাকে আরেকটু শেখান। এতে সময় আর বিদ্যুৎ দুটিই বাঁচে।'] }],
                labs: ['tiny-network', 'backprop'],
                practice: [{ key: 'fastai', do: ['Train an image model in the first lesson.', 'প্রথম lesson-এই ছবি চেনার একটি model train করুন।'] }, { key: 'mit', do: ['Watch the lectures and run the software labs.', 'Lecture দেখুন, আর software lab-গুলো চালান।'] }, { key: 'cs231n', do: ['Read the notes on backpropagation and on convolution.', 'Backpropagation আর convolution-এর notes পড়ুন।'] }] },
            { id: 'ship-and-care', level: 3, title: ['Put a model to work, with care', 'যত্ন করে model কাজে লাগানো'],
                why: ['A notebook helps only you. A model behind an API, watched and explained, can help others.', 'Notebook শুধু আপনারই কাজে লাগে। কিন্তু model-কে API-র পেছনে রেখে নজর রাখলে, আর কীভাবে চলে তা লিখে দিলে, অন্যরাও ব্যবহার করতে পারেন।'],
                plan: [
                { days: 3, text: ['Put the model behind an API with input checks and a “not sure” answer. Save the preprocessing with the model.', 'Model-কে একটি API-র পেছনে রাখুন। Input ঠিক আছে কি না দেখুন, আর model যেন “নিশ্চিত নই” বলতে পারে। Data গোছানোর ধাপগুলোও model-এর সঙ্গে save করুন।'] },
                { days: 2, text: ['Do the drift lab. Then log inputs and scores for your own model and set one alarm.', 'Drift-এর ল্যাবটি করুন। তারপর নিজের model-এ কী input আসছে আর কী score দিচ্ছে, log রাখুন, আর একটি alarm দিন।'] },
                { days: 5, text: ['Finish the final project: baseline, two models, one opening of the test set, error analysis, model card, demo page.', 'শেষ project-টি শেষ করুন: baseline, দুটি model, একবার খোলা test set, ভুলগুলো নিয়ে লেখা, model card আর একটি demo পেজ।'] },
                { days: 2, text: ['Present it in five minutes to two people. Answer: when is it wrong, and who is hurt then?', 'দুজন মানুষকে পাঁচ মিনিটে দেখান। এই প্রশ্নের উত্তর দিন: model কখন ভুল করে, আর তখন কার ক্ষতি হয়?'] }],
            build: ['The full sector project online, with a model card that a non-technical reader understands.', 'এই career-এর পুরো project online-এ। সঙ্গে এমন একটি model card, যা সাধারণ মানুষও পড়ে বোঝেন।'],
            done: [
                ['Rebuild the model from the repository on a clean computer', 'নতুন একটি কম্পিউটারে repository থেকে model-টি আবার বানাতে পারেন'],
                ['Show when the inputs have changed since training', 'Training-এর পরে input বদলে গেছে কি না, দেখাতে পারেন'],
                ['Tell a user clearly what the model must not decide', 'কোন সিদ্ধান্ত model-এর ওপর ছাড়া ঠিক নয়, ব্যবহারকারীকে পরিষ্কার বলতে পারেন']],
            concepts: [
                    { name: ['Same steps in training and use', 'Training আর ব্যবহার, দুই সময়েই একই ধাপ'], text: ['Save the cleaning and the model together, so new data is treated the same way.', 'Data গোছানোর ধাপ আর model একসঙ্গে save করুন। তাহলে নতুন data-ও ঠিক একইভাবে গোছানো হবে।'] },
                    { name: ['Drift', 'Drift'], text: ['The world changes and scores fall quietly. Watch the inputs and check fresh labels.', 'সময়ের সঙ্গে সবকিছু বদলায়, আর score চুপচাপ কমে যায়। তাই input-এর ওপর নজর রাখুন, আর নতুন label দিয়ে মিলিয়ে দেখুন।'] },
                    { name: ['Model card', 'Model card'], text: ['A short page: what it is for, what data it learned from, how well it works, and where it should not be used.', 'ছোট একটি পেজ: এটি কোন কাজের, কোন data থেকে শিখেছে, কতটা ভালো, আর কোথায় ব্যবহার করা ঠিক নয়।'] },
                    { name: ['A way to say no', 'আপত্তি জানানোর উপায়'], text: ['People affected by a decision need a person who can review it.', 'যাঁদের ওপর সিদ্ধান্তটি পড়ে, তাঁরা যেন একজন মানুষকে আবার দেখতে বলতে পারেন।'] }],
                labs: ['drift-alarm'],
                practice: [{ key: 'zoomcamp', do: ['Follow the deployment weeks and put one model behind an API.', 'Deployment-এর সপ্তাহগুলো করুন, আর একটি model API-র পেছনে বসান।'] }, { key: 'cards', do: ['Write a model card for your own project.', 'নিজের project-এর জন্য একটি model card লিখুন।'] }, { key: 'awsml', do: ['A later goal, once you run models on AWS.', 'পরে যখন AWS-এ model চালাবেন, তখন এটি আপনার লক্ষ্য হতে পারে।'] }] }
        ],
        project: ['Choose a question from daily life in Bangladesh with an open dataset, such as predicting air quality or crop price. Show a baseline, two models, a correct split by date, the final test score opened once, an error analysis and a model card. Put it behind a small web page so a friend can try it.', 'বাংলাদেশের প্রতিদিনের জীবন থেকে একটি প্রশ্ন নিন, সঙ্গে একটি খোলা dataset। যেমন বাতাস কতটা ভালো থাকবে, বা ফসলের দাম কত হবে। দেখান baseline, দুটি model, তারিখ মেনে ঠিকমতো ভাগ করা data, একবারই খোলা test-এর score, কোথায় কেন ভুল হলো আর একটি model card। ছোট একটি web page বানিয়ে একজন বন্ধুকে চালাতে দিন।'],
        questions: [
            { q: ['Your model has 99% training accuracy and 71% on validation. What do you do?', 'Model-এর training accuracy ৯৯%, কিন্তু validation-এ ৭১%। কী করবেন?'], a: ['It is overfitting. I first check the split for mistakes. Then I try more data, a simpler model, regularisation or earlier stopping, one at a time, and compare on validation.', 'Model overfit করছে। আগে দেখি data ভাগ করায় কোনো ভুল আছে কি না। তারপর একটি একটি করে চেষ্টা করি: বেশি data, আরও সহজ model, regularisation, বা আগে থামা। প্রতিবার validation-এ মিলিয়ে দেখি।'] },
            { q: ['When is accuracy a bad measure?', 'Accuracy দেখে model বিচার করা কখন ঠিক নয়?'], a: ['When one class is rare or when mistakes have different costs. Then I look at precision, recall and the cost of each kind of mistake.', 'যখন একটি class খুব কম দেখা যায়, বা সব ভুলে সমান ক্ষতি হয় না। তখন precision, recall আর কোন ভুলে কত ক্ষতি, তা দেখি।'] },
            { q: ['What is data leakage? Give an example.', 'Data leakage কী? একটি উদাহরণ দিন।'], a: ['The model learns from information that will not exist at prediction time. For example, using “refund date” to predict whether an order will be returned, or scaling with the test data included.', 'অনুমান করার সময় যে তথ্য হাতে থাকবে না, model সেটি থেকেই শিখে ফেলেছে। যেমন order ফেরত আসবে কি না অনুমান করতে “refund-এর তারিখ” ব্যবহার করা, বা test data-সহ scale করা।'] },
            { q: ['Why do neural networks need an activation function?', 'Neural network-এ activation function লাগে কেন?'], a: ['Without one, layers of weighted sums collapse into a single weighted sum, so the network can draw only a straight boundary. The activation adds the bend.', 'এটি না থাকলে যত layer-ই দিই, সব মিলে একটি সাধারণ যোগফলই হয়। তাই network শুধু সোজা দাগ টানতে পারে। Activation দিলে দাগটি বাঁকতে পারে।'] }
        ],
        labs: [
        { id: 'leakage', type: 'triage', minutes: 9, title: ['Has the model seen the answer?', 'Model কি উত্তর আগেই দেখে ফেলেছে?'],
                goal: ['A made-up online shop wants to predict, at the moment an order is placed, whether it will be returned. A teammate’s model is right 99% of the time. You are suspicious. Check each column and each step.', 'একটি কাল্পনিক online দোকান order দেওয়ার মুহূর্তেই অনুমান করতে চায়, পণ্যটি ফেরত আসবে কি না। সহকর্মীর model ৯৯% ঠিক, আর তাতেই আপনার সন্দেহ হচ্ছে। প্রতিটি column আর ধাপ দেখে নিন।'],
                learn: ['Ask two questions. Do we already know this when the order is placed? Did any information from the test rows reach the training?', 'দুটি প্রশ্ন করুন। Order দেওয়ার মুহূর্তে কি এটি জানা থাকে? আর test-এর সারি থেকে কিছু কি training-এ ঢুকে গেছে?'],
                columns: [['Column or step', 'Column বা ধাপ'], ['Detail', 'বিস্তারিত']],
                labels: [{ id: 'fine', text: ['Safe to use', 'ব্যবহার করা যায়'] }, { id: 'future', text: ['Known only later', 'পরে জানা যায়'] }, { id: 'mixed', text: ['Test data leaked into training', 'Test data training-এ ঢুকে গেছে'] }],
                items: [
                    { cells: [['delivery_city', 'delivery_city'], ['The customer types it in the order form', 'Customer order form-এ লেখেন']], answer: 'fine', why: ['It exists before the prediction.', 'অনুমান করার আগেই এটি জানা থাকে।'] },
                    { cells: [['refund_reference', 'refund_reference'], ['Empty for orders that were kept', 'ফেরত না এলে ঘরটি ফাঁকা থাকে']], answer: 'future', why: ['It is filled only after a return, so it is the answer in disguise.', 'ফেরত আসার পরেই এটি লেখা হয়। তাই এটি আসলে উত্তরটাই, শুধু অন্য নামে।'] },
                    { cells: [['returns_before_today', 'returns_before_today'], ['This customer’s returns up to the order date', 'Order-এর দিন পর্যন্ত এই customer কতবার ফেরত দিয়েছেন']], answer: 'fine', why: ['It counts only the past.', 'এতে শুধু আগের ঘটনা গোনা হয়েছে।'] },
                    { cells: [['returns_total', 'returns_total'], ['This customer’s returns up to now, read from today’s database', 'এই customer এ পর্যন্ত মোট কতবার ফেরত দিয়েছেন, আজকের database থেকে নেওয়া']], answer: 'future', why: ['For an old order it includes later returns, even this one.', 'পুরোনো order-এর বেলায় এতে পরের ফেরতগুলোও ঢুকে আছে, এমনকি এই order-এরটিও।'] },
                    { cells: [['Scaling', 'সব feature এক মাপে আনা'], ['Mean and spread computed on all rows, then split', 'সব সারি নিয়ে গড় আর কতটা ছড়ানো বের করে, তারপর data ভাগ করা হয়েছে']], answer: 'mixed', why: ['Split first. Learn the mean from training rows only.', 'আগে ভাগ করুন। গড় শিখুন শুধু training-এর সারি থেকে।'] },
                    { cells: [['Duplicate orders', 'একই order দুবার'], ['Copies were removed after the split', 'Data ভাগ করার পরে, দুই ভাগে আলাদা করে copy সরানো হয়েছে']], answer: 'mixed', why: ['A copy can stay on both sides, so the model meets test rows during training.', 'একটি copy দুই ভাগেই থেকে যেতে পারে। তাহলে model training-এর সময়ই test-এর সারি দেখে ফেলে।'] },
                    { cells: [['Picking the model', 'Model বেছে নেওয়া'], ['40 models were tried and the best on the test set was kept', '৪০টি model চেষ্টা করে, test set-এ যেটি সেরা সেটি রাখা হয়েছে']], answer: 'mixed', why: ['The test set was used for choosing. Use validation data for that and open the test once.', 'এখানে test set দেখে বেছে নেওয়া হয়েছে। বেছে নিন validation data দেখে, আর test খুলুন একবারই।'] },
                    { cells: [['order_weekday', 'order_weekday'], ['Taken from the order date', 'Order-এর তারিখ থেকে নেওয়া']], answer: 'fine', why: ['Known at once.', 'Order দেওয়ার সঙ্গে সঙ্গেই এটি জানা যায়।'] }],
                after: ['When a score looks too good, look for a leak before you celebrate. In scikit-learn, put cleaning, scaling and the model in one Pipeline, so each split learns only from its own training part.', 'Score অবিশ্বাস্য রকম ভালো হলে খুশি হওয়ার আগে leak খুঁজুন। scikit-learn-এ data গোছানো, scale আর model একটি Pipeline-এ রাখুন। তাহলে প্রতিবার ভাগ করলে শেখা হবে শুধু training-এর অংশ থেকে।'] },
        { id: 'gradient-descent', type: 'studio', minutes: 9, sticky: true, title: ['Walk down to the smallest error', 'ঢাল বেয়ে নামুন, যেখানে error সবচেয়ে কম'],
                goal: ['Five made-up students, their study hours and their marks. The model is: mark = w × hours. Training starts at w = 1 and really runs in your page. Choose the step size.', 'পাঁচজন কাল্পনিক শিক্ষার্থী কত ঘণ্টা পড়েছেন আর কত নম্বর পেয়েছেন, দেওয়া আছে। Model হলো: নম্বর = w × ঘণ্টা। Training শুরু হয় w = 1 থেকে, আর তা সত্যিই আপনার পেজে চলে। আপনি ঠিক করবেন ধাপ কত বড় হবে।'],
                learn: ['New w = old w − learning rate × slope. On the right, the curve shows the error for each w. The dots are the steps you take.', 'নতুন w = আগের w − learning rate × ঢাল। ডানের ছবিতে দেখা যায় কোন w-তে error কত। প্রতিটি বিন্দু আপনার একেকটি ধাপ।'],
                controls: [{ id: 'rate', label: ['Learning rate', 'Learning rate'], type: 'range', min: 0.005, max: 0.1, step: 0.005, value: 0.02 }, { id: 'steps', label: ['Steps', 'ধাপ'], type: 'range', min: 1, max: 30, value: 2 }],
                view: (v, t) => {
                    const r = descend(v), dx = h => 34 + h * 34, dy = m => 190 - Math.max(-6, Math.min(62, m)) * 2.7, wx = w => 262 + Math.max(-4, Math.min(24, w)) * 7.4 + 30, ly = l => 190 - Math.min(l, 1500) / 1500 * 165;
                    const curve = Array.from({ length: 57 }, (_, i) => -4 + i * 0.5).filter(w => loss(w) <= 1500).map(w => `${wx(w).toFixed(1)},${ly(loss(w)).toFixed(1)}`).join(' '), off = Math.abs(r.w) > 1000 ? r.w.toExponential(1) : r.w.toFixed(2);
                    const shown = r.path.filter(w => w >= -4 && w <= 24);
                    return `<svg viewBox="0 0 480 262" width="100%" role="img" aria-label="${t(['Line and error curve', 'সরলরেখা, আর error-এর curve'])}" font-size="13" fill="var(--ink)">
<text x="34" y="16" font-weight="700" font-size="14">${t(['The line', 'রেখা'])}</text><line x1="34" y1="190" x2="222" y2="190" stroke="var(--ink)"/><line x1="34" y1="24" x2="34" y2="190" stroke="var(--ink)"/>
${HOURS.map((h, i) => `<circle cx="${dx(h)}" cy="${dy(MARKS[i])}" r="5" fill="#c9742b"/>`).join('')}<line x1="${dx(0)}" y1="${dy(0)}" x2="${dx(5.3)}" y2="${dy(r.w * 5.3)}" stroke="var(--accent)" stroke-width="3"/><text x="128" y="208" text-anchor="middle">${t(['study hours', 'পড়ার ঘণ্টা'])}</text>
<text x="262" y="16" font-weight="700" font-size="14">${t(['The error for each w', 'কোন w-তে error কত'])}</text><line x1="262" y1="190" x2="474" y2="190" stroke="var(--ink)"/><polyline points="${curve}" fill="none" stroke="var(--muted)" stroke-width="2"/>
<polyline points="${shown.map(w => `${wx(w).toFixed(1)},${ly(loss(w)).toFixed(1)}`).join(' ')}" fill="none" stroke="var(--accent)" stroke-dasharray="4 3"/>${shown.map((w, i) => `<circle cx="${wx(w).toFixed(1)}" cy="${ly(loss(w)).toFixed(1)}" r="${i === shown.length - 1 ? 6 : 4}" fill="${i === 0 ? '#c9742b' : 'var(--accent)'}"/>`).join('')}<text x="368" y="208" text-anchor="middle">w (${t(['best', 'সেরা'])} ${BEST.toFixed(2)})</text>
<text x="8" y="236" font-size="15">w = <tspan font-weight="700">${off}</tspan> · ${t(['mean squared error', 'গড় বর্গ error'])} = <tspan font-weight="700">${r.loss > 1e5 ? r.loss.toExponential(1) : r.loss.toFixed(2)}</tspan></text><text x="8" y="256">${t(['start', 'শুরুতে'])}: ${loss(1).toFixed(0)} · ${t(['smallest possible', 'সবচেয়ে কম যত হতে পারে'])}: ${loss(BEST).toFixed(2)}${r.path.length !== shown.length ? ' · ' + t(['some steps left the picture', 'কিছু ধাপ ছবির বাইরে চলে গেছে'])  : ''}</text></svg>`;
                },
                tasks: [
                    { text: ['Too careful: take 10 steps and still have an error above 50', 'খুব সাবধানে চলুন: ১০টি ধাপ নিয়েও error যেন ৫০-এর ওপরে থাকে'], hint: ['Use the smallest learning rate.', 'সবচেয়ে ছোট learning rate নিন।'], check: v => v.steps === 10 && descend(v).loss > 50 },
                    { text: ['Too bold: make the error larger than at the start', 'খুব জোরে চলুন: error যেন শুরুর চেয়েও বড় হয়ে যায়'], hint: ['Go near the largest learning rate and watch the dots climb.', 'সবচেয়ে বড় learning rate-এর দিকে যান, আর দেখুন বিন্দুগুলো ওপরে উঠে যাচ্ছে।'], check: v => descend(v).loss > loss(1) },
                    { text: ['Find a rate where the dots jump from side to side but still settle, with an error under 4', 'এমন rate খুঁজুন, যেখানে বিন্দু এপাশ-ওপাশ লাফায় কিন্তু শেষে থামে, আর error ৪-এর নিচে নামে'], hint: ['Somewhere between 0.06 and 0.09, with enough steps.', '০.০৬ থেকে ০.০৯-এর মধ্যে দেখুন, আর যথেষ্ট ধাপ দিন।'], check: v => v.rate >= 0.06 && v.steps > 1 && descend(v).loss < 4 },
                    { text: ['Get the error under 4 in 2 steps or fewer', 'মাত্র ২ ধাপ বা তার কমে error ৪-এর নিচে আনুন'], hint: ['The right rate sits between “too slow” and “jumping”.', 'ভালো rate-টি আছে “খুব ধীর” আর “লাফাচ্ছে”, এই দুইয়ের মাঝখানে।'], check: v => v.steps <= 2 && descend(v).loss < 4 }],
                solution: [{ rate: 0.005, steps: 10 }, { rate: 0.1, steps: 10 }, { rate: 0.075, steps: 15 }, { rate: 0.045, steps: 2 }],
                after: ['With one weight you can see the valley. With a million you cannot, so people plot the error after each step. A falling curve is healthy; a flat one asks for a larger rate, a rising one for a smaller rate.', 'একটিমাত্র weight থাকলে নিচের জায়গাটি চোখে দেখা যায়। দশ লাখ weight থাকলে যায় না। তাই সবাই প্রতি ধাপে error কত, তা এঁকে দেখেন। দাগ নামতে থাকলে ভালো। একই জায়গায় থাকলে rate বাড়ান, উঠতে থাকলে কমান।'] },
        { id: 'overfit', type: 'studio', minutes: 12, sticky: true, title: ['Memorise or understand?', 'মুখস্থ করছে, নাকি বুঝছে?'],
                goal: ['Fit a curve to made-up measurements. Filled dots are for training, hollow dots are new data the model never sees. The fit is computed for real in your page.', 'বানানো কিছু মাপের ওপর একটি curve বসান। ভরাট বিন্দুগুলো training-এর। ফাঁপা বিন্দুগুলো নতুন data, যা model কখনো দেখে না। হিসাবটি সত্যিই আপনার পেজে হয়।'],
                learn: ['A higher degree lets the curve bend more. Only the error on the hollow dots tells you whether the bends are real.', 'Degree বাড়ালে curve আরও বেশি বাঁকতে পারে। বাঁকগুলো আসল কি না, তা বোঝা যায় শুধু ফাঁপা বিন্দুর error দেখে।'],
                controls: [{ id: 'degree', label: ['Degree of the curve', 'Curve-এর degree'], type: 'range', min: 1, max: 9, value: 2 }, { id: 'ridge', label: ['Regularisation', 'Regularisation'], type: 'range', min: 0, max: 5, value: 0 }, { id: 'points', label: ['Training examples', 'Training-এর উদাহরণ'], type: 'range', min: 10, max: 60, step: 10, value: 10 }],
                view: (v, t) => {
                    const r = fit(v), X = x => 240 + x * 215, Y = y => 105 - Math.max(-1.75, Math.min(1.75, y)) * 54, line = Array.from({ length: 101 }, (_, i) => -1 + i / 50).map(x => `${X(x).toFixed(1)},${Y(r.f(x)).toFixed(1)}`).join(' '), bar = (e, y, name, fill) => `<text x="8" y="${y + 13}">${name}</text><rect x="150" y="${y}" width="${(Math.min(e, 1) * 230).toFixed(1)}" height="16" rx="3" fill="${fill}"/><text x="${(158 + Math.min(e, 1) * 230).toFixed(1)}" y="${y + 13}" font-weight="700">${e.toFixed(2)}</text>`;
                    return `<svg viewBox="0 0 480 268" width="100%" role="img" aria-label="${t(['Fitted curve and errors', 'Curve, আর তার error'])}" font-size="14" fill="var(--ink)"><rect x="20" y="8" width="440" height="194" rx="8" fill="var(--surface)"/><polyline points="${line}" fill="none" stroke="var(--accent)" stroke-width="3"/>${r.train.map(([x, y]) => `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="5" fill="#c9742b"/>`).join('')}${VAL.map(([x, y]) => `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="5" fill="none" stroke="var(--ink)" stroke-width="2"/>`).join('')}
${bar(r.inTrain, 214, t(['Training error', 'Training error']), '#c9742b')}${bar(r.inVal, 242, t(['New-data error', 'নতুন data-তে error']), 'var(--ink-soft)')}</svg>`;
                },
                tasks: [
                    { text: ['Underfit: use a straight line and see both errors stay high (above 0.3)', 'Underfit দেখুন: সরলরেখা নিন, আর দেখুন দুটি error-ই বেশি (০.৩-এর ওপরে)'], hint: ['A straight line has degree 1.', 'সরলরেখা মানে degree 1।'], check: v => v.degree === 1 && fit(v).inTrain > 0.3 && fit(v).inVal > 0.3 },
                    { text: ['Overfit: training error under 0.1 while the new-data error is at least four times larger', 'Overfit দেখুন: training-এ error ০.১-এর নিচে, অথচ নতুন data-তে তার অন্তত চার গুণ'], hint: ['Few examples, a very bendy curve, no regularisation.', 'উদাহরণ কম দিন, curve খুব বাঁকতে দিন, আর regularisation বন্ধ রাখুন।'], check: v => fit(v).inTrain < 0.1 && fit(v).inVal > 4 * fit(v).inTrain },
                    { text: ['With 10 examples and no regularisation, find the degree with the smallest new-data error', '১০টি উদাহরণ নিন, regularisation বন্ধ রাখুন। এবার এমন degree খুঁজুন, যাতে নতুন data-তে error সবচেয়ে কম'], hint: ['Try every degree and read only the lower bar.', 'একটি একটি করে সব degree দেখুন, আর শুধু নিচের দাগটির দিকে তাকান।'], check: v => v.points === 10 && v.ridge === 0 && [1, 2, 3, 4, 5, 6, 7, 8, 9].every(d => fit(v).inVal <= fit({ degree: d, ridge: 0, points: 10 }).inVal) },
                    { text: ['Keep degree 9, but tame it: new-data error under 0.3', 'Degree 9-ই রাখুন, কিন্তু বেশি বাঁকতে দেবেন না: নতুন data-তে error ০.৩-এর নিচে আনুন'], hint: ['Two tools can do it: a little regularisation or more examples.', 'দুটি উপায় আছে: একটু regularisation দিন, বা উদাহরণ বাড়ান।'], check: v => v.degree === 9 && fit(v).inVal < 0.3 }],
                solution: [{ degree: 1, ridge: 0, points: 10 }, { degree: 9, ridge: 0, points: 10 }, { degree: 3, ridge: 0, points: 10 }, { degree: 9, ridge: 2, points: 60 }],
                after: ['You used the hollow dots to choose, so they are validation data now. Before you tell anyone a final number, measure it on a third set that you never used for choosing.', 'ফাঁপা বিন্দু দেখে আপনি বেছে নিয়েছেন, তাই ওগুলো এখন validation data। কাউকে শেষ সংখ্যাটি জানানোর আগে তৃতীয় একটি set-এ মাপুন, যা বাছাইয়ের সময় একবারও দেখেননি।'] },
        { id: 'threshold', type: 'studio', minutes: 10, sticky: true, title: ['Where does “yes” begin?', 'কত থেকে “হ্যাঁ” ধরবেন?'],
                goal: ['A model gave 40 made-up patients a score from 0 to 1. Nine of them are really ill. You choose the threshold: everyone at or above it is called for a full test. This is practice data, not medical advice.', 'একটি model ৪০ জন কাল্পনিক রোগীকে ০ থেকে ১-এর মধ্যে score দিয়েছে। তাঁদের নয়জন সত্যিই অসুস্থ। Threshold ঠিক করবেন আপনি। যাঁদের score তার সমান বা বেশি, তাঁদের পুরো পরীক্ষার জন্য ডাকা হবে। এটি অনুশীলনের data, চিকিৎসার পরামর্শ নয়।'],
                learn: ['Precision = ill among the people called. Recall = called among the people who are ill. Moving the line usually helps one and hurts the other.', 'Precision = যাঁদের ডাকা হলো, তাঁদের কত ভাগ সত্যিই অসুস্থ। Recall = যাঁরা অসুস্থ, তাঁদের কত ভাগকে ডাকা হলো। দাগটি সরালে সাধারণত একটি বাড়ে, অন্যটি কমে।'],
                controls: [{ id: 'line', label: ['Threshold', 'Threshold'], type: 'range', min: 0, max: 1, step: 0.01, value: 0.5 }],
                view: (v, t) => {
                    const r = judge(v.line), X = s => 20 + s * 440, col = CASES.map(([s, y], i) => `<circle cx="${X(s).toFixed(1)}" cy="${y ? 44 : 78 + (i % 3) * 14}" r="6" fill="${y ? '#c9742b' : 'none'}" stroke="${y ? '#c9742b' : 'var(--ink-soft)'}" stroke-width="2"/>`).join(''), box = (x, y, n, a, good) => `<rect x="${x}" y="${y}" width="222" height="38" rx="8" fill="${good ? 'var(--mint)' : 'var(--surface)'}" stroke="${good ? 'none' : '#c9742b'}"/><text x="${x + 12}" y="${y + 25}"><tspan font-weight="700" font-size="17">${n}</tspan> ${a}</text>`, show = x => x === null ? t(['none called', 'কেউ নেই']) : pct(x);
                    return `<svg viewBox="0 0 480 268" width="100%" role="img" aria-label="${t(['Scores and threshold', 'Score আর threshold'])}" font-size="14" fill="var(--ink)"><rect x="${X(v.line).toFixed(1)}" y="26" width="${(460 - X(v.line)).toFixed(1)}" height="94" fill="var(--mint)"/>${col}<line x1="${X(v.line).toFixed(1)}" x2="${X(v.line).toFixed(1)}" y1="20" y2="124" stroke="var(--ink)" stroke-width="3"/><text x="20" y="16">● ${t(['ill', 'অসুস্থ'])}  ○ ${t(['healthy', 'সুস্থ'])}</text><text x="460" y="16" text-anchor="end">${t(['shaded: called', 'রঙিন অংশ মানে ডাকা হবে'])}</text><text x="20" y="140" font-size="13">0</text><text x="460" y="140" text-anchor="end" font-size="13">1</text>
${box(8, 150, r.tp, t(['ill, called', 'অসুস্থ, ডাকা হলো']), true)}${box(8, 194, r.fn, t(['ill, missed', 'অসুস্থ, বাদ পড়ল']), false)}${box(244, 150, r.fp, t(['healthy, called', 'সুস্থ, ডাকা হলো']), false)}${box(244, 194, r.tn, t(['healthy, left alone', 'সুস্থ, ডাকা হয়নি']), true)}
<text x="8" y="256">Precision <tspan font-weight="700">${show(r.precision)}</tspan> · Recall <tspan font-weight="700">${pct(r.recall)}</tspan> · Accuracy <tspan font-weight="700">${pct(r.accuracy)}</tspan></text></svg>`;
                },
                tasks: [
                    { text: ['The accuracy trap: call nobody and read the accuracy', 'Accuracy-র ফাঁদটি দেখুন: কাউকে না ডাকলেও accuracy কত হয়'], hint: ['Move the line above every score.', 'দাগটি সব score-এর ওপরে নিয়ে যান।'], check: v => judge(v.line).called === 0 },
                    { text: ['The illness is dangerous: miss nobody, but call no more people than you must', 'রোগটি খুব বিপজ্জনক। তাই অসুস্থ কাউকে বাদ দেওয়া যাবে না, আবার অকারণে বেশি মানুষও ডাকবেন না'], hint: ['Recall must be 100%. Then push the line as far right as it goes.', 'Recall ১০০% হতে হবে। তারপর দাগটি যতটা পারেন ডানে নিন।'], check: v => judge(v.line).recall === 1 && judge(v.line).called === 25 },
                    { text: ['The full test is painful: at least 75% of the people called must be ill, and catch as many as you can', 'পুরো পরীক্ষাটি বেশ কষ্টের। তাই যাঁদের ডাকবেন তাঁদের অন্তত ৭৫% যেন সত্যিই অসুস্থ হন, আর এর মধ্যে যত বেশি জনকে পারেন ধরুন'], hint: ['Look for precision of 75% or more with 4 ill people called.', 'এমন জায়গা খুঁজুন, যেখানে precision ৭৫% বা তার বেশি, আর ৪ জন অসুস্থ মানুষ ধরা পড়েন।'], check: v => judge(v.line).precision >= 0.75 && judge(v.line).tp >= 4 },
                    { text: ['The clinic has room for 13 people. Use the places to catch the most ill people', 'ক্লিনিকে ১৩ জনের জায়গা আছে। এর মধ্যে যত বেশি অসুস্থ মানুষকে পারেন ডাকুন'], hint: ['Lower the line until 13 are called.', '১৩ জনকে ডাকা না হওয়া পর্যন্ত দাগটি নামাতে থাকুন।'], check: v => judge(v.line).called <= 13 && judge(v.line).tp >= 7 }],
                solution: [{ line: 1 }, { line: 0.29 }, { line: 0.79 }, { line: 0.55 }],
                after: ['Calling nobody gave 78% accuracy and helped no one. The threshold is a decision about harm, so make it together with the people who know the harm, and write down why.', 'কাউকে না ডেকেও accuracy ছিল ৭৮%, অথচ কারও কোনো উপকার হয়নি। Threshold ঠিক করা মানে কোন ভুলে কত ক্ষতি, তা ঠিক করা। তাই যাঁরা ক্ষতিটা বোঝেন তাঁদের সঙ্গে বসে ঠিক করুন, আর কারণ লিখে রাখুন।'] },
        { id: 'knn', type: 'code', minutes: 15, title: ['Ask the nearest neighbours', 'কাছের উদাহরণদের জিজ্ঞেস করুন'],
                goal: ['A made-up shop wants to guess whether a visitor will buy, from age and monthly income. Write k-nearest neighbours from scratch, with scaling.', 'একটি কাল্পনিক দোকান বয়স আর মাসের আয় দেখে অনুমান করতে চায় ক্রেতা কিনবেন কি না। নিজে k-nearest neighbours লিখুন, scaling-সহ।'],
                learn: ['Scale each feature first: (value − min) ÷ (max − min). Then distance = square root of the sum of squared differences. Without scaling, income in taka drowns age in years.', 'আগে প্রতিটি feature এক মাপে আনুন: (মান − min) ÷ (max − min)। তারপর দূরত্ব = তফাতগুলোর বর্গ যোগ করে বর্গমূল। এক মাপে না আনলে টাকায় লেখা আয়ের সামনে বছরে লেখা বয়সের কোনো গুরুত্বই থাকে না।'],
                fn: 'predict',
                starter: '// train:  [{ x: [22, 30000], y: "buy" }, ...]     point: [age, income]\n// ranges: [[18, 68], [10000, 110000]]  (min and max of each feature)\n// Return the label most of the k nearest examples have.\n// If two labels tie, return the label of the single nearest example.\nfunction predict(train, point, k, ranges) {\n  const near = train.map(e => {\n    let sum = 0;\n    for (let i = 0; i < point.length; i++) {\n      const gap = e.x[i] - point[i]; // scale this gap\n      sum += gap * gap;\n    }\n    return { y: e.y, d: Math.sqrt(sum) };\n  });\n  // sort by distance, keep k, count the votes\n  return near[0].y;\n}\n',
                solution: 'function predict(train, point, k, ranges) {\n  const near = train.map(e => {\n    let sum = 0;\n    for (let i = 0; i < point.length; i++) {\n      const gap = (e.x[i] - point[i]) / (ranges[i][1] - ranges[i][0]);\n      sum += gap * gap;\n    }\n    return { y: e.y, d: Math.sqrt(sum) };\n  }).sort((a, b) => a.d - b.d).slice(0, k);\n  const votes = {};\n  for (const n of near) votes[n.y] = (votes[n.y] || 0) + 1;\n  const most = Math.max(...Object.values(votes));\n  const winners = Object.keys(votes).filter(y => votes[y] === most);\n  return winners.length === 1 ? winners[0] : near[0].y;\n}\n',
                tests: (() => { const T = [{ x: [62, 41000], y: 'skip' }, { x: [22, 30000], y: 'buy' }, { x: [25, 52000], y: 'buy' }, { x: [28, 36000], y: 'buy' }, { x: [58, 40500], y: 'skip' }, { x: [60, 70000], y: 'skip' }, { x: [55, 39000], y: 'skip' }, { x: [50, 90000], y: 'skip' }], R = [[18, 68], [10000, 110000]]; return [
                    { args: [T, [24, 41000], 1, R], want: 'buy', label: ['A 24-year-old with 41,000 taka: age must count as much as income', '২৪ বছর, আয় ৪১,০০০ টাকা: বয়স আর আয় দুটিরই সমান গুরুত্ব থাকতে হবে'] },
                    { args: [T, [24, 41000], 3, R], want: 'buy', label: ['Three neighbours vote', 'কাছের তিনজনের ভোট'] },
                    { args: [T, [59, 45000], 3, R], want: 'skip', label: ['An older visitor', 'বয়স বেশি এমন একজন ক্রেতা'] },
                    { args: [[{ x: [40, 50000], y: 'skip' }, { x: [32, 50000], y: 'buy' }], [34, 50000], 2, R], want: 'buy', label: ['One vote each: the nearest example decides', 'ভোট এক-এক হলে সবচেয়ে কাছেরজনের উত্তরই ধরা হয়'] },
                    { args: [T, [24, 41000], 8, R], want: 'skip', label: ['With k = 8 everybody votes, and the larger group always wins', 'k = 8 হলে সবাই ভোট দেন, আর তখন বড় দলটিই সব সময় জেতে'] }]; })(),
                after: ['The last check shows the danger of a large k: the model stops looking at the person and repeats the majority. A small k follows every noisy example. Choose k with validation data.', 'শেষ test-এ দেখা যায় k বেশি বড় হলে কী বিপদ: model মানুষটিকে না দেখে বেশির ভাগ মানুষের উত্তরই বলে দেয়। আবার k খুব ছোট হলে একটি অদ্ভুত উদাহরণেও উত্তর বদলে যায়। তাই validation data দেখে k বেছে নিন।'] },
        { id: 'tiny-network', type: 'studio', minutes: 11, sticky: true, title: ['Train a tiny neural network', 'ছোট একটি neural network train করুন'],
                goal: ['Separate the inner dots from the outer ring. A real network with one hidden layer trains in your page on 60 made-up dots and is checked on 40 new ones.', 'ভেতরের বিন্দু আর বাইরের গোল অংশটি আলাদা করুন। এক hidden layer-এর সত্যিকারের একটি network আপনার পেজেই ৬০টি বানানো বিন্দু দিয়ে শেখে, আর ৪০টি নতুন বিন্দু দিয়ে তাকে পরীক্ষা করা হয়।'],
                learn: ['Each hidden neuron draws one line. An activation such as tanh bends the result, so several lines can join into a closed shape.', 'প্রতিটি hidden neuron একটি দাগ টানে। tanh-এর মতো activation দিলে ফলটি বাঁকে, তাই কয়েকটি দাগ মিলে একটি জায়গা ঘিরে ফেলতে পারে।'],
                controls: [{ id: 'hidden', label: ['Hidden neurons', 'Hidden neuron'], type: 'range', min: 1, max: 8, value: 2 }, { id: 'act', label: ['Activation', 'Activation'], type: 'select', value: 'linear', options: [{ id: 'linear', text: ['None (linear)', 'নেই (linear)'] }, { id: 'tanh', text: ['tanh', 'tanh'] }] }, { id: 'epochs', label: ['Training rounds (epochs)', 'কতবার পুরো data দেখবে (epoch)'], type: 'range', min: 0, max: 600, step: 50, value: 0 }],
                view: (v, t) => {
                    const r = train(v), S = 220, n = 22, X = x => (x + 1.1) / 2.2 * S, cells = []; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const p = r.p(-1.1 + (i + 0.5) * 2.2 / n, 1.1 - (j + 0.5) * 2.2 / n); if (p >= 0.5) cells.push(`<rect x="${i * S / n}" y="${j * S / n}" width="${S / n + 0.5}" height="${S / n + 0.5}"/>`); }
                    const dots = (set, hollow) => set.map(([x, y, c]) => c ? `<circle cx="${X(x).toFixed(1)}" cy="${X(-y).toFixed(1)}" r="4" fill="${hollow ? 'none' : '#c9742b'}" stroke="#c9742b" stroke-width="2"/>` : `<rect x="${(X(x) - 4).toFixed(1)}" y="${(X(-y) - 4).toFixed(1)}" width="8" height="8" fill="${hollow ? 'none' : 'var(--ink-soft)'}" stroke="var(--ink-soft)" stroke-width="2"/>`).join('');
                    const net = Array.from({ length: v.hidden }, (_, h) => { const y = 24 + (h + 0.5) * 118 / v.hidden; return `<line x1="272" y1="58" x2="350" y2="${y}" stroke="var(--muted)"/><line x1="272" y1="108" x2="350" y2="${y}" stroke="var(--muted)"/><line x1="350" y1="${y}" x2="430" y2="83" stroke="var(--muted)"/>`; }).join('') + Array.from({ length: v.hidden }, (_, h) => `<circle cx="350" cy="${24 + (h + 0.5) * 118 / v.hidden}" r="7" fill="${v.act === 'tanh' ? 'var(--accent)' : 'var(--card)'}" stroke="var(--accent)" stroke-width="2"/>`).join('');
                    return `<svg viewBox="0 0 480 236" width="100%" role="img" aria-label="${t(['Dots and what the network decided', 'বিন্দু, আর network কী ভাবছে'])}" font-size="14" fill="var(--ink)"><g transform="translate(6,8)"><rect width="${S}" height="${S}" fill="var(--surface)"/><g fill="var(--accent)" opacity=".28">${cells.join('')}</g>${dots(RT)}${dots(RV, true)}<rect width="${S}" height="${S}" fill="none" stroke="var(--line)"/></g>
${net}<circle cx="272" cy="58" r="9" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><circle cx="272" cy="108" r="9" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><circle cx="430" cy="83" r="9" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/>
<text x="246" y="172">${t(['Training dots right', 'Training-এ কত ঠিক'])}: <tspan font-weight="700">${pct(r.train)}</tspan></text><text x="246" y="194">${t(['New dots right', 'নতুন বিন্দুতে কত ঠিক'])}: <tspan font-weight="700" font-size="17">${pct(r.val)}</tspan></text><text x="246" y="218" font-size="13">${t(['shaded = “inner”, hollow = new', 'রঙিন = “ভেতর”, ফাঁপা = নতুন'])}</text></svg>`;
                },
                tasks: [
                    { text: ['Give a network without activation 8 neurons and 600 rounds. See it fail', 'Activation ছাড়াই network-কে ৮টি neuron আর ৬০০ epoch দিন, তারপর দেখুন তবু পারে না'], hint: ['Set everything to the maximum and leave the activation off.', 'সব সবচেয়ে বেশি করে দিন, শুধু activation বন্ধ রাখুন।'], check: v => v.act === 'linear' && v.hidden === 8 && v.epochs === 600 },
                    { text: ['Get at least 95% of the new dots right', 'নতুন বিন্দুর অন্তত ৯৫% ঠিক করুন'], hint: ['Switch the activation on.', 'Activation চালু করুন।'], check: v => train(v).val >= 0.95 },
                    { text: ['Do it with the fewest hidden neurons that work', 'এবার সবচেয়ে কম hidden neuron দিয়ে করুন'], hint: ['How many straight lines do you need to fence in a circle?', 'একটি গোল জায়গা ঘিরতে অন্তত কয়টি সোজা দাগ লাগে?'], check: v => v.hidden === 3 && train(v).val >= 0.95 }],
                solution: [{ hidden: 8, act: 'linear', epochs: 600 }, { hidden: 6, act: 'tanh', epochs: 600 }, { hidden: 3, act: 'tanh', epochs: 600 }],
                after: ['Three lines make a triangle, the smallest closed shape. Bigger networks do the same thing with thousands of lines in hundreds of dimensions. Start small: a small network that works is easier to trust and cheaper to run.', 'তিনটি দাগ দিয়ে ত্রিভুজ হয়, আর সেটিই সবচেয়ে সহজ ঘেরা আকার। বড় network-ও একই কাজ করে, শুধু হাজার হাজার দাগ দিয়ে। তাই ছোট দিয়ে শুরু করুন। ছোট network-এ কাজ হলে তাকে বোঝা সহজ, চালাতেও খরচ কম।'] },
        { id: 'matrix-by-hand', type: 'code', minutes: 25, title: ['Standardise, then multiply', 'আগে এক মাপে আনুন, তারপর গুণ করুন'],
 goal: ['Before a model sees a table, every column is put on the same scale and multiplied by weights. Write both steps without a library.', 'Model টেবিলটি দেখার আগে প্রতিটি column এক মাপে আনা হয়, তারপর weight দিয়ে গুণ করা হয়। Library ছাড়াই দুটি ধাপ লিখুন।'],
 learn: ['Standard score = (value − column mean) ÷ column standard deviation, dividing by n. Then each row’s score is the dot product with the weights, plus the bias. A column with no spread becomes 0.', 'Standard score = (মান − column-এর গড়) ÷ standard deviation, আর এখানে ভাগ হবে n দিয়ে। তারপর প্রতিটি সারির score হলো weight-এর সঙ্গে dot product, যোগ bias। কোনো column-এর সব মান সমান হলে তা 0 হবে।'],
 after: ['This is the first line of almost every model: XW + b. If shapes and scales are clear to you, the rest is easier.', 'প্রায় সব model-এর প্রথম লাইন এটাই: XW + b। Shape আর scale ঠিক থাকলে বাকিটা সহজ।'],
 fn: 'scores', starter: `// X: rows of numbers, w: one weight per column, b: bias
// Return one number per row.
function scores(X, w, b) {
  return X.map(row => row.reduce((sum, x, j) => sum + x * w[j], b));
}`,
 solution: `function scores(X, w, b) {
  const n = X.length;
  const mean = w.map((_, j) => X.reduce((s, r) => s + r[j], 0) / n);
  const sd = w.map((_, j) => Math.sqrt(X.reduce((s, r) => s + (r[j] - mean[j]) ** 2, 0) / n));
  return X.map(r => r.reduce((s, x, j) => s + (sd[j] ? (x - mean[j]) / sd[j] : 0) * w[j], b));
}`,
 tests: [
 { args: [[[1], [3]], [1], 0], want: [-1, 1], label: ['One column: 1 and 3 become −1 and 1', 'এক column: 1 আর 3 হয়ে যায় −1 আর 1'] },
 { args: [[[1, 10], [3, 30]], [2, 1], 5], want: [2, 8], label: ['Two columns with very different sizes', 'দুটি column-এর মাপ একদম আলাদা'] },
 { args: [[[4, 7], [4, 9]], [10, 1], 0], want: [-1, 1], label: ['A column with no spread adds nothing and never gives NaN', 'সব মান সমান হলে column-টি কিছু যোগ করে না, আর NaN-ও আসে না'] },
 { args: [[[2, 0], [4, 0], [4, 6], [6, 6]], [1, -1], 1], want: [0.5857864376, 2, 0, 1.4142135624], label: ['Four rows with a negative weight', 'চারটি সারি, একটি weight ঋণাত্মক'] }] },
        { id: 'auc-ranking', type: 'code', minutes: 35, title: ['Write ROC AUC from its meaning', 'মানে বুঝে নিজেই ROC AUC লিখুন'],
 goal: ['A made-up clinic model gives each person a risk score. The team wants one number that does not depend on a threshold.', 'একটি কাল্পনিক ক্লিনিকের model প্রত্যেককে একটি risk score দেয়। Team এমন একটি সংখ্যা চায়, যা threshold বদলালেও বদলায় না।'],
 learn: ['AUC is the chance that a random sick person gets a higher score than a random healthy one. An equal score counts as half. With 10,000 people, comparing every pair is slow, so sort first and use ranks.', 'একজন অসুস্থ আর একজন সুস্থ মানুষ এলোমেলোভাবে নিন। অসুস্থজনের score বেশি হওয়ার সম্ভাবনাই AUC। দুজনের score সমান হলে অর্ধেক ধরা হয়। ১০,০০০ জন হলে সব জোড়া মেলাতে অনেক সময় লাগে, তাই আগে sort করে rank ব্যবহার করুন।'],
 after: ['AUC judges the order, not the numbers themselves. A model can have a high AUC and still give badly calibrated risks.', 'AUC দেখে শুধু ক্রম ঠিক আছে কি না, সংখ্যাগুলো নয়। তাই AUC বেশি হলেও model যে risk বলছে, তা ভুল হতে পারে।'],
 fn: 'auc', starter: `// labels: 1 = sick, 0 = healthy. scores: same length.
// Return the AUC, or null when one of the two groups is empty.
function auc(labels, scores) {
  return 0.5;
}`,
 solution: `function auc(labels, scores) {
  const pos = labels.filter(y => y === 1).length, neg = labels.length - pos;
  if (!pos || !neg) return null;
  const order = scores.map((s, i) => i).sort((a, b) => scores[a] - scores[b]);
  let rankSum = 0;
  for (let i = 0; i < order.length;) {
    let j = i;
    while (j < order.length && scores[order[j]] === scores[order[i]]) j++;
    const rank = (i + 1 + j) / 2; // the mean rank of a tie
    for (let k = i; k < j; k++) if (labels[order[k]] === 1) rankSum += rank;
    i = j;
  }
  return (rankSum - pos * (pos + 1) / 2) / (pos * neg);
}`,
 tests: [
 { args: [[0, 0, 1, 1], [0.1, 0.2, 0.7, 0.9]], want: 1, label: ['A perfect order gives 1', 'ক্রম একদম ঠিক হলে 1'] },
 { args: [[1, 1, 0, 0], [0.1, 0.2, 0.7, 0.9]], want: 0, label: ['A reversed order gives 0', 'ক্রম একদম উল্টো হলে 0'] },
 { args: [[0, 1, 0, 1], [0.1, 0.4, 0.5, 0.8]], want: 0.75, label: ['One wrong pair out of four gives 0.75', 'চারটি জোড়ার একটি ভুল হলে 0.75'] },
 { args: [[0, 1, 1, 0], [0.5, 0.5, 0.5, 0.5]], want: 0.5, label: ['All scores equal: no better than chance', 'সব score সমান হলে তা আন্দাজে বলার মতোই'] },
 { args: [[0, 1, 1, 0, 1], [0.2, 0.2, 0.6, 0.6, 0.9]], want: 0.6666666667, label: ['Ties count as half', 'সমান হলে অর্ধেক ধরা হয়'] },
 { args: [[1, 1], [0.2, 0.3]], want: null, label: ['No healthy person: the number does not exist', 'সুস্থ কেউ না থাকলে AUC বের করাই যায় না'] }] },
        { id: 'backprop', type: 'code', minutes: 60, title: ['Backpropagation by your own hand', 'নিজের হাতে backpropagation লিখুন'],
 goal: ['A tiny network has two inputs, two hidden tanh neurons and one linear output. Return the loss and the gradient of every weight.', 'ছোট একটি network: দুটি input, দুটি hidden tanh neuron আর একটি linear output। Loss আর প্রতিটি weight-এর gradient ফেরত দিন।'],
 learn: ['Forward: h = tanh(W·x), y = v·h, loss = (y − target)². Backward: start from 2(y − target) and multiply by each local slope on the way back. The slope of tanh is 1 − h².', 'সামনে যান: h = tanh(W·x), y = v·h, loss = (y − target)²। পেছনে ফিরুন: 2(y − target) দিয়ে শুরু করুন, আর পথে যত ঢাল পড়ে তা দিয়ে গুণ করতে থাকুন। tanh-এর ঢাল 1 − h²।'],
 after: ['Every deep learning library does exactly this, layer after layer. If training goes wrong, you now know where a gradient can die: when h is near 1 or −1, 1 − h² is near 0.', 'সব deep learning library প্রতিটি layer-এ ঠিক এটাই করে। Training ঠিকমতো না হলে এখন আপনি জানেন gradient কোথায় হারিয়ে যায়: h যখন 1 বা −1-এর কাছে, তখন 1 − h² প্রায় 0।'],
 fn: 'backprop', starter: `// x: [x0, x1]   W: [[w00, w01], [w10, w11]]  row = one hidden neuron   v: [v0, v1]
// Return { loss, dv: [..], dW: [[..], [..]] }
function backprop(x, W, v, target) {
  const h = W.map(row => Math.tanh(row[0] * x[0] + row[1] * x[1]));
  const y = v[0] * h[0] + v[1] * h[1];
  return { loss: (y - target) ** 2, dv: [0, 0], dW: [[0, 0], [0, 0]] };
}`,
 solution: `function backprop(x, W, v, target) {
  const h = W.map(row => Math.tanh(row[0] * x[0] + row[1] * x[1]));
  const y = v[0] * h[0] + v[1] * h[1];
  const g = 2 * (y - target);
  return {
    loss: (y - target) ** 2,
    dv: h.map(value => g * value),
    dW: h.map((value, i) => x.map(input => g * v[i] * (1 - value * value) * input))
  };
}`,
 tests: [
 { args: [[1, 2], [[0, 0], [0, 0]], [1, 1], 1], want: { loss: 1, dv: [0, 0], dW: [[-2, -4], [-2, -4]] }, label: ['All hidden weights are zero: follow the chain by hand', 'সব hidden weight শূন্য: হাতে একটি একটি ধাপ করে দেখুন'] },
 { args: [[1, 2], [[0, 0], [0, 0]], [3, -1], 1], want: { loss: 1, dv: [0, 0], dW: [[-6, -12], [2, 4]] }, label: ['The output weights scale the gradient', 'Output-এর weight-এর জন্য gradient বাড়ে বা কমে'] },
 { args: [[0, 0], [[1, 2], [3, 4]], [1, 1], 0], want: { loss: 0, dv: [0, 0], dW: [[0, 0], [0, 0]] }, label: ['No input, no mistake, no change', 'Input নেই, ভুল নেই, তাই কিছু বদলায় না'] },
 { args: [[1, 0], [[0.5, 9], [-0.5, 9]], [1, 1], 1], want: { loss: 1, dv: [-0.9242343145, 0.9242343145], dW: [[-1.5728954659, 0], [-1.5728954659, 0]] }, label: ['The slope of tanh is needed here', 'এখানে tanh-এর ঢাল লাগবে'] }] },
        { id: 'drift-alarm', type: 'code', minutes: 40, title: ['Raise an alarm when the world changes', 'আগের মতো আর না থাকলে alarm দিন'],
 goal: ['A made-up loan model was trained last year. Compare this week’s ages with the training ages and decide if someone must look.', 'একটি কাল্পনিক ঋণের model গত বছর train করা হয়েছে। এই সপ্তাহে যাঁরা এসেছেন তাঁদের বয়স training-এর বয়সের সঙ্গে মিলিয়ে দেখুন, আর ঠিক করুন কোনো মানুষকে দেখতে বলতে হবে কি না।'],
 learn: ['Put both groups into the same bins and turn counts into shares. PSI is the sum of (now − then) × ln(now ÷ then). Use 0.0001 for an empty share. A common rule of thumb: under 0.1 is calm, 0.1 to 0.25 needs watching, above that needs action.', 'দুই দলের বয়স একই bin-এ ভাগ করুন, আর প্রতিটি bin-এ মোটের কত ভাগ আছে বের করুন। PSI = (এখন − তখন) × ln(এখন ÷ তখন), সব bin-এর যোগফল। কোনো bin ফাঁকা হলে 0.0001 ধরুন। অনেকে এই নিয়ম মানেন: 0.1-এর নিচে হলে ঠিক আছে, 0.1 থেকে 0.25 হলে নজর রাখুন, এর বেশি হলে কিছু একটা করুন।'],
 after: ['Drift in the inputs is a warning, not proof that answers are worse. The next step is to collect fresh labels and measure the real score.', 'Input বদলে যাওয়া একটি সতর্কতা। উত্তর খারাপ হচ্ছে, তার প্রমাণ নয়। এরপর নতুন label জোগাড় করে আসল score মাপতে হবে।'],
 fn: 'drift', starter: `// edges [30, 50] make three bins: below 30, 30 to below 50, 50 and above
// Return { psi, action: 'calm' | 'watch' | 'act' }
function drift(train, now, edges) {
  return { psi: 0, action: 'calm' };
}`,
 solution: `function drift(train, now, edges) {
  const share = values => {
    const bins = Array(edges.length + 1).fill(0);
    for (const v of values) bins[edges.filter(e => v >= e).length] += 1;
    return bins.map(n => Math.max(n / values.length, 0.0001));
  };
  const a = share(train), b = share(now);
  const psi = a.reduce((s, x, i) => s + (b[i] - x) * Math.log(b[i] / x), 0);
  return { psi, action: psi > 0.25 ? 'act' : psi >= 0.1 ? 'watch' : 'calm' };
}`,
 tests: [
 { args: [[20, 35, 60, 25], [60, 22, 28, 41], [30, 50]], want: { psi: 0, action: 'calm' }, label: ['Same shares, other order: calm', 'ভাগ একই, শুধু ক্রম আলাদা: ঠিক আছে'] },
 { args: [[20, 20, 40, 40], [20, 40, 40, 40], [30]], want: { psi: 0.2746530722, action: 'act' }, label: ['Half becomes a quarter: act', 'অর্ধেক থেকে কমে চার ভাগের এক ভাগ: কিছু একটা করুন'] },
 { args: [[20, 20, 20, 20, 20, 40, 40, 40, 40, 40], [20, 20, 20, 40, 40, 40, 40, 40, 40, 40], [30]], want: { psi: 0.1694595721, action: 'watch' }, label: ['A smaller move: watch', 'অল্প বদলেছে: নজর রাখুন'] },
 { args: [[30, 30], [29, 29], [30]], want: { psi: 18.418838675878, action: 'act' }, label: ['An empty bin must not break the sum, and 30 belongs to the upper bin', 'ফাঁকা bin থাকলেও হিসাব ভাঙে না, আর 30 পড়ে ওপরের bin-এ'] }] }
    ]
    });
})();
