// "Why does the check come before the first lesson?" Shown at the start of every career's skills check, in both languages.
const SkillCheckWhy = (() => {
    const TEXT = {
        title: ['Why does this check come before you read anything?', 'কিছু পড়ার আগেই এই যাচাই কেন?'],
        lead: ['It is not an exam. Nobody passes or fails, and the result is only for you. It finds out where your learning should begin.', 'এটি কোনো পরীক্ষা নয়। এখানে পাস বা ফেল নেই, আর ফলটি শুধু আপনার জন্য। আপনার শেখা কোথা থেকে শুরু হওয়া উচিত, এই যাচাই সেটাই খুঁজে বের করে।'],
        points: [
            [['You do not read what you already know.', 'যা জানেন, তা আবার পড়তে হবে না।'], ['What you answer well moves to the end or is only offered as revision.', 'যেখানে ভালো করবেন, সেটি পরে আসবে, অথবা চাইলে শুধু ঝালিয়ে নেবেন।']],
            [['What you are missing comes first.', 'যা জানা বাকি, তা আগে আসবে।'], ['Your roadmap is built from your own answers, not from a guess.', 'আন্দাজে নয়, আপনার নিজের উত্তর দেখেই রোডম্যাপ তৈরি হয়।']],
            [['Later you can see what has changed.', 'পরে দেখতে পাবেন কতটা এগিয়েছেন।'], ['Take the check again after studying and compare it with today.', 'পড়াশোনার পরে আবার যাচাই দিন, আর আজকের ফলের সঙ্গে মিলিয়ে নিন।']]
        ],
        fresh: ['Completely new to this? That is fine.', 'এই বিষয়ে একদম নতুন? কোনো সমস্যা নেই।'],
        freshHow: { cpp: ['Choose “Not tried yet” in part 1. The questions then start easy, and a wrong answer only tells us what to teach you. Or skip the check and', 'প্রথম অংশে “চেষ্টা করিনি এখনো” বেছে নিন। তাহলে প্রশ্ন সহজ থেকে শুরু হবে। ভুল উত্তরে কোনো ক্ষতি নেই, তাতে শুধু বোঝা যায় আপনাকে কী শেখাতে হবে। চাইলে যাচাই বাদ দিয়ে'],
            sector: ['Choose “never done it” for each skill. You then get no questions about it, and your roadmap starts from the beginning. Or skip the check and', 'প্রতিটি দক্ষতায় “কখনো করিনি” বেছে নিন। তাহলে সেটি নিয়ে কোনো প্রশ্ন আসবে না, আর রোডম্যাপ একদম শুরু থেকে শুরু হবে। চাইলে যাচাই বাদ দিয়ে'] },
        start: ['go straight to the lessons', 'সরাসরি পাঠে চলে যান'],
        fixed: [
            ['What is this for?', 'এটি কী কাজে লাগে?'],
            ['The 16 questions above change with your answers, so two tries can never be compared fairly. The 16 questions here are the same for everyone. Answer them once before you study, and take the matching check after you study. The two results side by side show how far you have come.', 'ওপরের ১৬টি প্রশ্ন আপনার উত্তর দেখে বদলায়। তাই দুবারের ফল ঠিকমতো মেলানো যায় না। কিন্তু এখানকার ১৬টি প্রশ্ন সবার জন্য একই। পড়াশোনা শুরুর আগে একবার উত্তর দিন, শেখার পরে আবার যাচাই দিন। দুটি ফল পাশাপাশি রাখলেই বোঝা যাবে কতটা এগিয়েছেন।'],
            ['You do not need this for your roadmap. Leave it out if you do not want to measure before and after.', 'রোডম্যাপের জন্য এটি লাগবে না। আগে আর পরে মাপতে না চাইলে এটি বাদ দিতে পারেন।']
        ]
    };
    const add = (tag, text, parent, name) => { const node = document.createElement(tag); if (text) node.textContent = text; if (name) node.className = name; parent.append(node); return node; };
    // kind: 'cpp' or 'sector'. lessons: where the first lesson is.
    function draw(parent, lang, kind, lessons) {
        const i = lang === 'bn' ? 1 : 0, box = document.createElement('section'), id = 'check-why-title'; box.className = 'check-why'; box.dataset.ownLanguage = ''; box.setAttribute('aria-labelledby', id);
        add('h2', TEXT.title[i], box).id = id; add('p', TEXT.lead[i], box);
        const list = add('ol', '', box);
        for (const [head, more] of TEXT.points) { const li = add('li', '', list); add('strong', head[i], li); add('span', more[i], li); }
        const fresh = add('p', '', box, 'check-why-new'); add('strong', TEXT.fresh[i], fresh); fresh.append(' ' + TEXT.freshHow[kind][i] + ' ');
        const link = add('a', TEXT.start[i], fresh); link.href = lessons; fresh.append(lang === 'bn' ? '।' : '.');
        parent.append(box); return box;
    }
    function fixed(parent, lang) {
        const i = lang === 'bn' ? 1 : 0, box = document.createElement('div'); box.className = 'check-why-fixed'; box.dataset.ownLanguage = '';
        add('strong', TEXT.fixed[0][i], box); add('p', TEXT.fixed[1][i], box); add('p', TEXT.fixed[2][i], box);
        parent.append(box); return box;
    }
    return { TEXT, draw, fixed };
})();
if (typeof module !== 'undefined') module.exports = SkillCheckWhy;
