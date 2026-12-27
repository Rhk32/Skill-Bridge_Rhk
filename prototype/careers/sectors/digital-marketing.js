// Sector: digital marketing and SEO. Every shop, number and message in the labs is made up; no lab contacts a real ad or email system.
(() => {
// Rough width of Arial text in em, only to draw a believable search result.
const WIDTH = c => /[ijl.,:;'|! ]/.test(c) ? .26 : /[frt()\-]/.test(c) ? .34 : /[mwMW]/.test(c) ? .84 : /[A-Z&%]/.test(c) ? .69 : .55;
const px = (text, size) => Math.round([...String(text)].reduce((a, c) => a + WIDTH(c), 0) * size);
const words = text => String(text).trim().split(/\s+/).filter(Boolean).length;
const count = (text, re) => (String(text).match(re) || []).length;
const EMPTY_CLAIM = /\b(best|cheapest|number one|no\.? ?1|guaranteed?|100%|world.?class)\b|#1/i;
const FACTS = [/900/, /(one|1|a) day/i, /free delivery|free inside|deliver\w* free/i, /photo|name on/i];
// Simplified ad model: each channel runs out of interested people, so later clicks cost more.
const PAGE = { slow: 1, ok: 1.6, good: 2.2 };
function ads(v) {
    const make = (spend, price, crowd, rate) => { const clicks = crowd * (1 - Math.exp(-spend / (price * crowd))), orders = clicks * rate * PAGE[v.page]; return { spend, clicks, orders }; };
    const search = make(v.budget * v.share / 100, 18, 900, .03), social = make(v.budget * (100 - v.share) / 100, 6, 9000, .007), orders = search.orders + social.orders;
    return { search, social, orders, cpa: v.budget / orders, roas: orders * 1200 / v.budget, profit: orders * 480 - v.budget };
}
const taka = n => (n < 0 ? '-' : '') + 'Tk ' + Math.abs(Math.round(n)).toLocaleString('en-US');
// A/B test: 16 p(1-p) / d² visitors in each group (80% power, 5% false alarms).
const BASE = .04, needFor = lift => Math.ceil(16 * BASE * (1 - BASE) / (BASE * lift / 100) ** 2);
const seenB = day => day < 5 ? .052 : day < 10 ? .044 : day < 14 ? .0475 : .0496;
function result(v) {
    const n = v.traffic / 2 * v.days, b = seenB(v.days), diff = b - BASE, half = 1.96 * Math.sqrt(BASE * (1 - BASE) / n + b * (1 - b) / n);
    return { n, b, low: diff - half, high: diff + half, diff };
}

SkillSectors.add({
    id: 'digital-marketing', checkedOn: '2026-12-23',
    intro: ['Learn to bring the right people to a product, tell them the truth about it, and prove with numbers what worked.', 'ঠিক মানুষটিকে পণ্যের কাছে আনতে শিখুন, পণ্য নিয়ে সত্যি কথা বলতে শিখুন, আর কোনটি কাজ করেছে তা সংখ্যা দিয়ে দেখাতে শিখুন।'],
    jobs: ['Junior digital marketer, SEO executive, social media executive, paid ads (media buying) assistant, email marketing assistant, freelancer.', 'জুনিয়র digital marketer, SEO executive, social media executive, paid ads (media buying) assistant, email marketing assistant, freelancer।'],
    start: ['Clear writing, basic percentages and a spreadsheet. A little HTML helps with SEO, and you can learn it on the way.', 'গুছিয়ে লেখা, শতকরা হিসাব আর spreadsheet-এর একদম শুরুর কাজ। SEO-তে একটু HTML লাগে, তবে তা শিখতে শিখতেই হয়ে যায়।'],
    rules: [
        ['Say only what you can prove. No invented discounts, results, customers or deadlines.', 'যা প্রমাণ করতে পারবেন, শুধু তা-ই বলুন। বানানো ছাড়, ফল, customer বা “আজই শেষ” কখনো লিখবেন না।'],
        ['Email or message people only if they agreed to it, and let them leave with one click. Ask before you track them.', 'যাঁরা রাজি হয়েছেন শুধু তাঁদেরই email বা message পাঠান, আর এক click-এই যেন বের হয়ে যেতে পারেন। কাউকে track করার আগে অনুমতি নিন।'],
        ['Never buy followers, likes, links or reviews. Say clearly when a post is paid for.', 'কখনো follower, like, link বা review কিনবেন না। টাকা নিয়ে post করলে তা পরিষ্কার করে লিখুন।']
    ],
    university: { buet: ['CSE200 Technical Writing and Presentation', 'CSE437 Data Science and Big Data Analytics', 'MATH243 Probability and Statistics'], du: ['BUS 4205 ICT Business Entrepreneurship', 'CSE 3103 Web Engineering and Technology', 'STAT 2207 Probability and Statistics'] },
    resources: {
        fodm: { name: 'Fundamentals of Digital Marketing', by: 'Google Skillshop', kind: 'course', access: 'account', url: 'https://support.google.com/skillshop/answer/18072892', note: ['This help page links to the course. It moved here from Google Digital Garage and now gives a badge, not a certificate', 'এই help পেজে কোর্সের link আছে। আগে এটি Google Digital Garage-এ ছিল। এখন certificate-এর বদলে badge দেয়'] },
        adlib: { name: 'Meta Ad Library: what it shows', by: 'Meta', kind: 'tool', access: 'free', url: 'https://transparency.meta.com/researchtools/ad-library-tools' },
        gcert: { name: 'Digital Marketing & E-commerce Certificate', by: 'Google, on Coursera', kind: 'cert', access: 'paid', url: 'https://www.coursera.org/professional-certificates/google-digital-marketing-ecommerce', note: ['The page showed 49 US dollars a month in the US after a 7-day trial. The price can differ by country, and financial aid exists', 'যুক্তরাষ্ট্রের পেজে লেখা ছিল, ৭ দিনের trial-এর পর মাসে ৪৯ ডলার। একেক দেশে দাম একেক রকম, আর financial aid-এর জন্য আবেদন করা যায়'] },
        seoguide: { name: 'SEO Starter Guide', by: 'Google Search Central', kind: 'docs', access: 'free', url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide' },
        titles: { name: 'Influencing title links', by: 'Google Search Central', kind: 'docs', access: 'free', url: 'https://developers.google.com/search/docs/appearance/title-link' },
        trends: { name: 'Google Trends lesson', by: 'Google News Initiative', kind: 'course', access: 'free', url: 'https://newsinitiative.withgoogle.com/resources/trainings/google-trends-lesson' },
        ahrefsseo: { name: 'SEO Course for Beginners', by: 'Ahrefs Academy', kind: 'video', access: 'free', url: 'https://ahrefs.com/academy/seo-training-course', note: ['14 lessons, about 2 hours, no sign-up', '১৪টি lesson, প্রায় ২ ঘণ্টা, sign-up লাগে না'] },
        semrush: { name: 'SEO courses with exams', by: 'Semrush Academy', kind: 'course', access: 'account', url: 'https://semrush.com/academy/courses/seo', note: ['The courses are free. The Semrush tool itself is a paid product', 'কোর্সগুলো ফ্রি। তবে Semrush tool-টি ব্যবহার করতে টাকা লাগে'] },
        spam: { name: 'Spam policies for Google web search', by: 'Google Search Central', kind: 'docs', access: 'free', url: 'https://developers.google.com/search/docs/essentials/spam-policies' },
        lighthouse: { name: 'Lighthouse page checker', by: 'Chrome for Developers', kind: 'tool', access: 'free', url: 'https://developer.chrome.com/docs/lighthouse/overview' },
        techseo: { name: 'Technical SEO Course', by: 'Ahrefs Academy', kind: 'video', access: 'free', url: 'https://ahrefs.com/academy/technical-seo-course' },
        hssocial: { name: 'Social Media course', by: 'HubSpot Academy', kind: 'course', access: 'account', url: 'https://academy.hubspot.com/courses/social-media' },
        hsemail: { name: 'Email Marketing course', by: 'HubSpot Academy', kind: 'course', access: 'account', url: 'https://academy.hubspot.com/courses/email-marketing' },
        gmailrules: { name: 'Email subscription guidelines for senders', by: 'Gmail Help', kind: 'docs', access: 'free', url: 'https://support.google.com/mail/answer/15263077' },
        ftc: { name: 'Fake reviews rule: questions and answers', by: 'US Federal Trade Commission', kind: 'docs', access: 'free', url: 'https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers', note: ['A rule of the United States, useful if your clients sell there', 'এটি যুক্তরাষ্ট্রের নিয়ম। আপনার client সেখানে বিক্রি করলে কাজে লাগবে'] },
        gads: { name: 'Google Ads certifications', by: 'Google Skillshop', kind: 'cert', access: 'account', url: 'https://support.google.com/google-ads/answer/9702955', note: ['A timed online assessment, 80% to pass, valid for one year', 'সময় ধরে online পরীক্ষা। পাস করতে ৮০% লাগে, আর মেয়াদ এক বছর'] },
        metacert: { name: 'Meta certification exams', by: 'Meta, through Pearson VUE', kind: 'cert', access: 'paid', url: 'https://www.pearsonvue.com/meta', note: ['Each exam has a fee that depends on the exam and country. Check it before you book', 'প্রতিটি পরীক্ষায় fee লাগে, আর তা পরীক্ষা আর দেশ ভেদে আলাদা। Booking-এর আগে দেখে নিন'] },
        gaacademy: { name: 'Analytics Academy', by: 'Google', kind: 'course', access: 'account', url: 'https://support.google.com/analytics/answer/15440208' },
        gademo: { name: 'Google Analytics demo account', by: 'Google', kind: 'lab', access: 'account', url: 'https://support.google.com/analytics/answer/6367342', note: ['Data of a real shop and a game, view only. You need a Google account', 'একটি আসল দোকান আর একটি game-এর data, শুধু দেখা যায়। Google account লাগে'] },
        utm: { name: 'Campaign URL Builder', by: 'Google', kind: 'tool', access: 'free', url: 'https://ga-dev-tools.web.app/ga4/campaign-url-builder/' },
        utmdoc: { name: 'Collect campaign data with custom URLs', by: 'Google Analytics Help', kind: 'docs', access: 'free', url: 'https://support.google.com/analytics/answer/10917952' },
        miller: { name: 'How Not To Run an A/B Test', by: 'Evan Miller', kind: 'docs', access: 'free', url: 'https://www.evanmiller.org/how-not-to-run-an-ab-test.html' }
    },
    modules: [
        { id: 'audience-and-message', level: 1, title: ['Audience, offer and an honest message', 'কাকে বলছেন, কী দিচ্ছেন আর সত্যি কথা'],
            why: ['Ads and posts only carry a message. If it is for the wrong person or is not true, more budget makes things worse.', 'Ad আর post শুধু আপনার কথাটি পৌঁছে দেয়। কথাটি ভুল মানুষের জন্য হলে বা সত্যি না হলে যত টাকা ঢালবেন তত ক্ষতি।'],
            plan: [
                { days: 2, text: ['Interview five people who might buy from your practice shop. Write their exact words, what they tried before and what worries them.', 'অনুশীলনের জন্য একটি দোকান ঠিক করুন। সেখান থেকে কিনতে পারেন এমন পাঁচজনের সঙ্গে কথা বলুন। তাঁরা নিজের মুখে কী বলেন, আগে কী করে দেখেছেন আর কী নিয়ে ভয়, সব লিখুন।'] },
                { days: 3, text: ['Study 30 real ads in an ad library. For each note the audience, promise, proof and action. Rewrite ten weak ones.', 'Ad library-তে ৩০টি আসল বিজ্ঞাপন দেখুন। প্রতিটিতে লিখুন কাকে বলা হচ্ছে, কী কথা দেওয়া হচ্ছে, কী প্রমাণ আছে আর কী করতে বলা হচ্ছে। দুর্বল দশটি নিজে নতুন করে লিখুন।'] },
                { days: 2, text: ['Do the lab. Then write one goal with one number and one date for your shop, and a page about what you will not claim.', 'ল্যাবটি করুন। তারপর দোকানের জন্য একটি লক্ষ্য লিখুন, সঙ্গে একটি সংখ্যা আর তারিখ। আর এক পেজে লিখুন কোন কথাগুলো কখনো বলবেন না।'] }],
            build: ['A one-page brief: audience in their own words, offer, proof, goal and three messages to test.', 'এক পেজের brief: customer-রা নিজের মুখে কী বলেন, আপনি কী দিচ্ছেন, প্রমাণ, লক্ষ্য আর যে তিনটি কথা test করবেন।'],
            done: [
                ['Describe a buyer without age and city only', 'শুধু বয়স আর শহর না বলে customer কেমন মানুষ, বলতে পারেন'],
                ['Support every claim with proof', 'যা দাবি করেন, তার প্রমাণ দেন'],
                ['Tie each activity to one number', 'প্রতিটি কাজ কোন সংখ্যা বাড়াবে, বলতে পারেন']],
            concepts: [
                { name: ['Audience', 'কাকে বলছেন (audience)'], text: ['A group with the same problem at the same moment, such as “students who need a cheap lunch near campus”. Age alone is not enough.', 'এমন কিছু মানুষ, যাঁদের একই সময়ে একই সমস্যা। যেমন “campus-এর কাছে কম দামে দুপুরের খাবার খুঁজছেন এমন শিক্ষার্থী”। শুধু বয়স জানলে কিছুই বোঝা যায় না।'] },
                { name: ['The path to buying', 'কেনার আগের ধাপগুলো'], text: ['People first notice a problem, then compare answers, then buy. Each stage needs a different message.', 'মানুষ আগে সমস্যাটি টের পান, তারপর কয়েকটি সমাধান মিলিয়ে দেখেন, তারপর কেনেন। একেক ধাপে একেক রকম কথা বলতে হয়।'] },
                { name: ['Offer and proof', 'Offer আর প্রমাণ'], text: ['An offer says what the person gets, for how much, and what to do next. Proof is something they can check.', 'Offer-এ লেখা থাকে মানুষটি কী পাবেন, কত টাকায়, আর এরপর কী করতে হবে। প্রমাণ এমন কিছু, যা তিনি নিজে যাচাই করতে পারেন।'] },
                { name: ['One goal, one number', 'একটি লক্ষ্য, একটি সংখ্যা'], text: ['Write the goal so that anyone can tell if you reached it: “60 orders in March”, not “more awareness”.', 'লক্ষ্য এমনভাবে লিখুন, যাতে পূরণ হলো কি না যে কেউ বলতে পারেন। যেমন “মার্চে ৬০টি order”, শুধু “মানুষ আমাদের চিনবে” নয়।'] }],
            labs: ['message-match'],
            practice: [{ key: 'fodm', do: ['Take this course first. It shows how all the parts fit together.', 'এই কোর্স দিয়ে শুরু করুন। কোন অংশের সঙ্গে কোনটি কীভাবে জোড়া লাগে, এতে বোঝা যায়।'] }, { key: 'adlib', do: ['Look up three brands you know. Note who each ad speaks to and what it promises.', 'চেনা তিনটি brand খুঁজুন। তাদের প্রতিটি ad কাকে বলছে আর কী কথা দিচ্ছে, লিখুন।'] }, { key: 'gcert', do: ['A longer guided route, if you want a certificate and can pay or get aid.', 'লম্বা কিন্তু গোছানো একটি কোর্স। Certificate চাইলে, আর টাকা বা aid-এর ব্যবস্থা থাকলে নিন।'] }] },
        { id: 'search-words', level: 1, title: ['SEO 1: what people search for', 'SEO ১: মানুষ কী লিখে খোঁজেন'],
            why: ['Someone who searches has already told you what they need. Your page has to answer exactly that.', 'কেউ search করলে নিজেই বলে দেন তাঁর কী দরকার। আপনার পেজকে ঠিক সেই উত্তরটিই দিতে হবে।'],
            plan: [
                { days: 3, text: ['Collect 100 search phrases for one topic. Sort them by what the person wants: learn, compare, buy or find a place.', 'একটি বিষয় নিয়ে মানুষ যা যা লিখে খোঁজেন, এমন ১০০টি জোগাড় করুন। তাঁরা আসলে কী চান, সেই অনুযায়ী ভাগ করুন: শিখতে, মিলিয়ে দেখতে, কিনতে, না জায়গা খুঁজতে।'] },
                { days: 2, text: ['Do the lab. Write titles and descriptions for ten pages, then compare each with the first five real results.', 'ল্যাবটি করুন। তারপর দশটি পেজের title আর description লিখুন, আর Google-এ এখন যে পাঁচটি ওপরে আছে তাদের সঙ্গে মিলিয়ে দেখুন।'] },
                { days: 3, text: ['Write one really useful page in Bangla and one in English that answer a question better than today’s first result.', 'একটি বাংলা আর একটি ইংরেজি পেজ লিখুন। প্রতিটি যেন একটি প্রশ্নের উত্তর দেয়, আর Google-এ এখন যেটি সবার ওপরে তার চেয়ে ভালোভাবে।'] }],
            build: ['A keyword map: 100 phrases, their intent, one page for each group, and which three to write first.', 'একটি keyword map: ১০০টি search, কে কী চান, প্রতি দলের জন্য একটি পেজ, আর কোন তিনটি আগে বানাবেন।'],
            done: [
                ['Tell the intent from the first page of results', 'Google-এর প্রথম পেজ দেখেই বলতে পারেন মানুষ কী চাইছেন'],
                ['Write a title that is clear and true', 'পরিষ্কার আর সত্যি title লিখতে পারেন'],
                ['Avoid two pages fighting for one phrase', 'নিজের দুটি পেজ যেন একই search-এর জন্য লড়াই না করে, খেয়াল রাখেন']],
            concepts: [
                { name: ['Search intent', 'মানুষ আসলে কী চাইছেন (search intent)'], text: ['“How to bake a cake” wants a recipe. “Birthday cake delivery Sylhet” wants a shop. Do not mix the two on one page.', '“How to bake a cake” যিনি লেখেন, তিনি রেসিপি চান। “Birthday cake delivery Sylhet” যিনি লেখেন, তিনি দোকান চান। দুটি এক পেজে মেশাবেন না।'] },
                { name: ['Keyword research', 'Keyword খোঁজা'], text: ['List the words customers really use, in Bangla, English and Banglish, then see what already ranks for them.', 'Customer-রা আসলে কী লেখেন, বাংলা, English আর Banglish-এ, তার একটি তালিকা করুন। তারপর দেখুন এখন কোন পেজগুলো ওপরে আসে।'] },
                { name: ['Title', 'Title'], text: ['The clickable line in the results. Make it unique, clear and true for that page.', 'Search-এর ফলে যে লাইনে click করা যায়, সেটি। প্রতিটি পেজে আলাদা title দিন, পরিষ্কার আর সত্যি।'] },
                { name: ['Meta description', 'Meta description'], text: ['One or two sentences about the page. Google may show it under the title, or may pick text from the page.', 'পেজে কী আছে, এক-দুই বাক্যে। Google এটি title-এর নিচে দেখাতে পারে, আবার পেজ থেকে অন্য লেখাও তুলে নিতে পারে।'] }],
            labs: ['search-result'],
            practice: [{ key: 'seoguide', do: ['Read it fully. It also lists what does not matter, such as the keywords meta tag.', 'পুরোটা পড়ুন। কোন কাজগুলোতে সময় নষ্ট করবেন না তা-ও লেখা আছে, যেমন keywords meta tag।'] }, { key: 'titles', do: ['Compare your title with this list of mistakes.', 'এই ভুলগুলোর সঙ্গে নিজের title মিলিয়ে দেখুন।'] }, { key: 'trends', do: ['Compare a Bangla word and its English form for Bangladesh.', 'বাংলাদেশে একটি শব্দ বাংলায় বেশি খোঁজা হয়, না English-এ, মিলিয়ে দেখুন।'] }, { key: 'ahrefsseo', do: ['Do the keyword research module and use it on a local shop.', 'Keyword research-এর অংশটি করুন, তারপর এলাকার একটি দোকানের জন্য করে দেখুন।'] }] },
        { id: 'search-site', level: 1, title: ['SEO 2: a page search engines can read', 'SEO ২: পেজটি যেন search engine পড়তে পারে'],
            why: ['A great page that is blocked, slow or confusing stays invisible. These faults are easy to find once you know the list.', 'পেজ যত ভালোই হোক, বন্ধ, ধীর বা এলোমেলো হলে কেউ খুঁজে পান না। কী কী দেখতে হয় জানা থাকলে এসব ভুল সহজেই ধরা যায়।'],
            plan: [
                { days: 3, text: ['Learn enough HTML to read a page: headings, links, images, canonical, structured data. Do the lab.', 'একটি পেজ পড়তে যতটুকু HTML লাগে, শিখুন: heading, link, ছবি, canonical আর structured data। ল্যাবটি করুন।'] },
                { days: 3, text: ['Audit one small site you own or may check: crawl, speed, phone view, broken links. List 15 problems by value.', 'নিজের বা অনুমতি আছে এমন ছোট একটি site খুঁটিয়ে দেখুন: crawl, গতি, ফোনে কেমন দেখায় আর ভাঙা link। যে ১৫টি সমস্যা পেলেন, সবচেয়ে জরুরিটি আগে দিয়ে লিখুন।'] },
                { days: 3, text: ['Fix five of them. Learn why bought links and copied text are risky. Check how AI answers show your topic.', 'পাঁচটি ঠিক করুন। Link কেনা আর নকল লেখায় কী বিপদ, জানুন। AI-এর উত্তরে আপনার বিষয়টি কীভাবে আসে, দেখুন।'] }],
            build: ['An SEO audit with 15 findings, five fixes and before-and-after screenshots.', 'একটি SEO audit: ১৫টি সমস্যা, পাঁচটি ঠিক করা, আর আগে ও পরের screenshot।'],
            done: [
                ['Explain crawl, index and rank as three steps', 'Crawl, index আর rank কী, তিন ধাপে বোঝাতে পারেন'],
                ['Find why a page is not in Google', 'একটি পেজ কেন Google-এ আসছে না, খুঁজে পান'],
                ['Say no to spam tricks, with the reason', 'Spam কৌশলে না বলতে পারেন, আর কেন তা-ও']],
            concepts: [
                { name: ['Crawl and index', 'Crawl আর index'], text: ['Google must reach the page and be allowed to keep it. A forgotten noindex tag hides a page completely.', 'Google-কে আগে পেজটিতে পৌঁছাতে হয়, তারপর রাখার অনুমতি পেতে হয়। ভুলে একটি noindex tag রয়ে গেলে পুরো পেজটি আর দেখা যায় না।'] },
                { name: ['Structure', 'পেজ কীভাবে সাজানো'], text: ['One clear main heading, short sections, links that say where they go, and alt text that describes the picture.', 'পরিষ্কার একটি মূল heading, ছোট ছোট অংশ, এমন link যা পড়েই বোঝা যায় কোথায় যাবে, আর ছবিতে কী আছে তা বলা alt text।'] },
                { name: ['Speed', 'গতি'], text: ['Many visitors come on phones. Large pictures are often the first thing to fix.', 'অনেকে ফোন থেকে আসেন। বেশির ভাগ সময় আগে ঠিক করতে হয় বেশি বড় ছবিগুলো।'] },
                { name: ['Links and trust', 'Link আর বিশ্বাস'], text: ['A link from a respected site helps because someone chose to give it. Buying links breaks Google’s spam policy.', 'নাম আছে এমন site থেকে link এলে কাজে লাগে, কারণ কেউ নিজে থেকে সেটি দিয়েছেন। Link কিনলে Google-এর spam policy ভাঙা হয়।'] },
                { name: ['AI answers', 'AI-এর দেওয়া উত্তর'], text: ['Search now shows AI summaries too. Clear facts, a named author and first-hand experience are still the work you control.', 'Search-এ এখন AI-এর লেখা সারাংশও আসে। আপনার হাতে আছে তিনটি জিনিস: পরিষ্কার তথ্য, লেখকের নাম আর নিজের অভিজ্ঞতা।'] }],
            labs: ['fix-page'],
            practice: [{ key: 'lighthouse', do: ['Run the SEO check on a page you built or own.', 'নিজের বানানো বা নিজের একটি পেজে SEO check চালান।'] }, { key: 'techseo', do: ['Learn crawling, indexing and redirects.', 'Crawling, indexing আর redirect শিখুন।'] }, { key: 'semrush', do: ['Take the on-page course and its exam.', 'On-page কোর্সটি করে পরীক্ষা দিন।'] }, { key: 'spam', do: ['Know the banned tricks, so you can refuse them.', 'কোন কৌশলগুলো নিষেধ, জেনে রাখুন। তাহলে কেউ বললে না বলতে পারবেন।'] }] },
        { id: 'content-social-email', level: 2, title: ['Content, social media and email', 'Content, social media আর email'],
            why: ['Search brings people once. Useful posts and wanted emails bring them back.', 'Search মানুষকে একবার আনে। কাজের post, আর এমন email যা তাঁরা নিজে চেয়েছেন, তাঁদের আবার আনে।'],
            plan: [
                { days: 4, text: ['Plan and publish two weeks of posts for one real small place, with permission. Test three hooks and note what people did.', 'অনুমতি নিয়ে ছোট একটি জায়গার জন্য দুই সপ্তাহের post সাজান আর প্রকাশ করুন। তিন রকম শুরু test করুন, আর দেখে মানুষ কী করলেন লিখুন।'] },
                { days: 3, text: ['Make ten designs or short videos from one idea, each made for its place. Answer every comment within a day.', 'একটি idea থেকে দশটি ডিজাইন বা ছোট video বানান, যেটি যেখানে যাবে সেখানকার মতো করে। সব comment-এর উত্তর এক দিনের মধ্যে দিন।'] },
                { days: 4, text: ['Do the lab. Build a welcome series of three emails with clear permission, a real sender and one-click unsubscribe.', 'ল্যাবটি করুন। তারপর তিনটি welcome email লিখুন। কেউ রাজি হয়েছেন কি না পরিষ্কার থাকবে, পাঠানোর নামটি আসল হবে, আর এক click-এ বের হওয়া যাবে।'] }],
            build: ['A month calendar with 12 published pieces, their numbers, and one page on what you would repeat.', 'এক মাসের calendar, প্রকাশ করা ১২টি লেখা বা ছবি, সেগুলোর সংখ্যা, আর কোনগুলো আবার করবেন তা নিয়ে এক পেজ।'],
            done: [
                ['Reuse one idea in five places without copying', 'একই idea পাঁচ জায়গায় দিতে পারেন, হুবহু copy না করে'],
                ['Write an email that says who, why and how to leave', 'Email-এ লিখে দেন কে পাঠাচ্ছেন, কেন, আর কীভাবে বন্ধ করা যায়'],
                ['Choose how often to send from numbers', 'সংখ্যা দেখে ঠিক করেন কত দিন পরপর পাঠাবেন']],
            concepts: [
                { name: ['Content plan', 'Content-এর পরিকল্পনা'], text: ['Pick three or four themes your audience cares about. Write down the topic, format, date and goal of every post.', 'Audience-এর কাজে লাগে এমন তিন-চারটি বিষয় বেছে নিন। প্রতিটি post-এর বিষয়, ধরন, তারিখ আর লক্ষ্য লিখে রাখুন।'] },
                { name: ['Made for the place', 'যেখানে যাবে, সেখানকার মতো করে বানানো'], text: ['A short vertical video, a carousel and a group post are used in different ways. Change the form, keep the promise.', 'ছোট লম্বাটে video, carousel আর group-এর post মানুষ একেকভাবে দেখেন। তাই চেহারা বদলান, কিন্তু কথা একই রাখুন।'] },
                { name: ['Answering people', 'মানুষকে উত্তর দেওয়া'], text: ['Comments and messages are part of the work. A calm public answer to a complaint is read by many others.', 'Comment আর message-এর উত্তর দেওয়াও কাজের অংশ। একটি অভিযোগের উত্তর ঠান্ডা মাথায় সবার সামনে দিলে আরও অনেকে তা পড়েন।'] },
                { name: ['Permission', 'মানুষ কি রাজি হয়েছেন'], text: ['Gmail advises senders to have people confirm their address first. Buying something is not a request for weekly offers.', 'Gmail বলে, কাউকে email পাঠানোর আগে তাঁকে দিয়ে ঠিকানাটি confirm করিয়ে নিতে। কেউ একবার কিছু কিনেছেন মানে এই নয় যে তিনি প্রতি সপ্তাহে offer চান।'] },
                { name: ['An honest subject line', 'সত্যি subject line'], text: ['It tells what is inside. “Re: your payment” on an advert earns one open and many spam reports.', 'Email-এর ভেতরে যা আছে, subject-এ তা-ই লিখুন। বিজ্ঞাপনে “Re: your payment” লিখলে মানুষ হয়তো একবার খোলেন, কিন্তু তারপর অনেকেই spam বলে report করেন।'] }],
            labs: ['send-plan'],
            practice: [{ key: 'hssocial', do: ['Make a two-week plan for a student club while you study.', 'শিখতে শিখতেই একটি student club-এর জন্য দুই সপ্তাহের পরিকল্পনা বানান।'] }, { key: 'hsemail', do: ['Learn lists, segments and testing.', 'List, segment আর testing শিখুন।'] }, { key: 'gmailrules', do: ['Read the rules about confirming and leaving a list.', 'কাউকে list-এ নেওয়ার আগে নিশ্চিত হওয়া আর list থেকে বের হতে দেওয়ার নিয়ম পড়ুন।'] }, { key: 'ftc', do: ['See which kinds of reviews are banned, and why.', 'কোন ধরনের review নিষেধ আর কেন, পড়ুন।'] }] },
        { id: 'paid-ads', level: 2, title: ['Paid ads and budgets', 'টাকা দিয়ে ad আর বাজেট'],
            why: ['Ads spend real money every hour. You must know at any moment if each taka comes back.', 'Ad চললে প্রতি ঘণ্টায় আসল টাকা খরচ হয়। তাই যেকোনো সময় বলতে পারা চাই, টাকাটা ফিরে আসছে কি না।'],
            plan: [
                { days: 3, text: ['Learn the auction, campaign types and match types from the official free course. Build a campaign on paper, or in a paused account.', 'ফ্রি official কোর্স থেকে auction, campaign আর match-এর ধরন শিখুন। কাগজে বা থামিয়ে রাখা একটি account-এ campaign সাজান।'] },
                { days: 3, text: ['Do the lab. Then make a budget sheet: CPC, conversion, CPA, profit, and the point where more money stops helping.', 'ল্যাবটি করুন। তারপর বাজেটের একটি sheet বানান: CPC, conversion, CPA, লাভ, আর কোন জায়গার পর টাকা বাড়িয়েও লাভ নেই।'] },
                { days: 4, text: ['Write 15 ads and three landing pages. Test the pages with five people before any money is spent.', '১৫টি বিজ্ঞাপন আর তিনটি landing page লিখুন। টাকা খরচ করার আগে পেজগুলো পাঁচজনকে দিয়ে দেখিয়ে নিন।'] }],
            build: ['A complete campaign plan with structure, ads, landing page, budget and a rule for stopping.', 'পুরো একটি campaign-এর পরিকল্পনা: কীভাবে সাজানো, বিজ্ঞাপন, landing page, বাজেট আর কখন থামবেন।'],
            done: [
                ['Work out the highest click price you can afford', 'একটি click-এর জন্য সবচেয়ে বেশি কত দেওয়া যায়, বের করতে পারেন'],
                ['Find where money leaks in a campaign', 'Campaign-এ কোথায় টাকা নষ্ট হচ্ছে, খুঁজে পান'],
                ['Stop a campaign without waiting for luck', '“কাল হয়তো ভালো হবে” না ভেবে campaign থামাতে পারেন']],
            concepts: [
                { name: ['CTR and CPC', 'CTR আর CPC'], text: ['CTR = clicks ÷ times shown. CPC = money spent ÷ clicks. They describe the ad, not the profit.', 'CTR = click ÷ কতবার দেখানো হয়েছে। CPC = খরচ ÷ click। এগুলো দেখে বোঝা যায় ad কেমন চলছে, লাভ হচ্ছে কি না তা নয়।'] },
                { name: ['CPA', 'CPA'], text: ['Money spent ÷ orders. Compare it with what you earn from one order after paying for the product.', 'খরচ ÷ order। পণ্যের দাম বাদ দিয়ে একটি order থেকে যা থাকে, তার সঙ্গে মিলিয়ে দেখুন।'] },
                { name: ['ROAS', 'ROAS'], text: ['Sales ÷ ad spend. With a 40% margin you need 2.5 just to break even, because 1 ÷ 0.4 = 2.5.', 'বিক্রি ÷ ad-এর খরচ। Margin ৪০% হলে শুধু খরচ ওঠাতেই ২.৫ লাগে, কারণ ১ ÷ ০.৪ = ২.৫।'] },
                { name: ['Diminishing returns', 'টাকা বাড়লেও ফল তত বাড়ে না'], text: ['The first money reaches the most interested people. Later money costs more for each order.', 'প্রথম টাকাটা যায় তাঁদের কাছে, যাঁদের আগ্রহ সবচেয়ে বেশি। এরপর যত টাকা দেবেন, প্রতিটি order-এর খরচ তত বাড়বে।'] },
                { name: ['Landing page', 'Landing page'], text: ['The page after the click. If it is slow or breaks the ad’s promise, you pay for visits that leave.', 'Click করার পর যে পেজ খোলে। পেজ ধীর হলে, বা ad-এ যা বলা হয়েছে তা না থাকলে মানুষ চলে যান। অথচ তাঁদের আনতে আপনি টাকা দিয়েছেন।'] }],
            labs: ['campaign-budget'],
            practice: [{ key: 'gads', do: ['Prepare for the Search certification. Make a sample campaign on paper before you spend money.', 'Search certification-এর জন্য তৈরি হোন। টাকা খরচের আগে কাগজে একটি নমুনা campaign বানান।'] }, { key: 'metacert', do: ['Consider this exam only after you have run real ads.', 'আসল ad চালানোর পরেই এই পরীক্ষার কথা ভাবুন।'] }] },
        { id: 'measure', level: 3, title: ['Measure, test and report', 'মাপা, test করা আর report লেখা'],
            why: ['Marketing without measurement is a guess. Good measurement also shows an employer how you think.', 'না মেপে marketing করা মানে আন্দাজে চলা। আর পরিষ্কার করে মাপতে পারলে, যিনি চাকরি দেবেন তিনিও দেখতে পান আপনি কীভাবে ভাবেন।'],
            plan: [
                { days: 4, text: ['Google Analytics on the demo account: events, traffic sources, funnels. Answer 20 questions and save the reports.', 'Demo account-এ Google Analytics শিখুন: event, মানুষ কোথা থেকে আসেন আর funnel। ২০টি প্রশ্নের উত্তর দিন, আর report-গুলো save করুন।'] },
                { days: 3, text: ['Do the UTM and A/B labs. Tag every link of your project and keep one naming sheet.', 'UTM আর A/B ল্যাব দুটি করুন। আপনার project-এর সব link-এ tag দিন, আর নামগুলো একটি sheet-এ লিখে রাখুন।'] },
                { days: 3, text: ['Do the attribution lab. Write why two tools give two numbers, and which one you will use for decisions.', 'Attribution ল্যাবটি করুন। দুটি tool কেন দুই রকম সংখ্যা দেখায়, আর সিদ্ধান্ত নিতে কোনটি দেখবেন, লিখুন।'] }],
            build: ['A one-page monthly report a busy owner reads in two minutes: goal, result, reason, next step.', 'এক পেজের মাসিক report, যা একজন ব্যস্ত মালিক দুই মিনিটে পড়তে পারেন: লক্ষ্য, ফল, কেন এমন হলো আর এরপর কী।'],
            done: [
                ['Trace a sale back to its link', 'একটি বিক্রি কোন link থেকে এসেছে, খুঁজে বের করতে পারেন'],
                ['Say when a test needs more people', 'কখন test-এ আরও মানুষ লাগবে, বলতে পারেন'],
                ['Report a bad month honestly', 'মাস খারাপ গেলেও সত্যি report দেন']],
            concepts: [
                { name: ['UTM tags', 'UTM tag'], text: ['Words added to a link that tell analytics where a visitor came from. “Facebook” and “facebook” are counted as two sources.', 'Link-এর সঙ্গে জোড়া কিছু শব্দ, যা দেখে analytics বোঝে মানুষটি কোথা থেকে এসেছেন। “Facebook” আর “facebook” দুটি আলাদা জায়গা হিসেবে গোনা হয়।'] },
                { name: ['Key events', 'Key event'], text: ['The few actions that matter, such as an order or a sign-up. Page views alone do not pay anyone.', 'অল্প কয়টি কাজ, যেগুলো সত্যিই জরুরি। যেমন order বা sign-up। শুধু পেজ দেখলে তো টাকা আসে না।'] },
                { name: ['A/B test', 'A/B test'], text: ['Show two versions at the same time to random halves. Fix the number of visitors before you start, then wait for it.', 'দুটি version একই সময়ে দুই দল মানুষকে দেখান, আর কে কোন দলে যাবেন তা যেন এলোমেলোভাবে ঠিক হয়। কতজন লাগবে আগে ঠিক করুন, তারপর অপেক্ষা করুন।'] },
                { name: ['Report', 'Report লেখা'], text: ['Goal, result, reason, next step. One page is enough.', 'লক্ষ্য, ফল, কেন এমন হলো আর এরপর কী। এক পেজই যথেষ্ট।'] }],
            labs: ['utm-link', 'ab-test', 'attribution'],
            practice: [{ key: 'gaacademy', do: ['Learn the reports, then take the certification.', 'Report-গুলো শিখুন, তারপর certification দিন।'] }, { key: 'gademo', do: ['Find which channel brings the most orders, and write three sentences about it.', 'কোন channel থেকে সবচেয়ে বেশি order আসে, বের করে তিন বাক্যে লিখুন।'] }, { key: 'utm', do: ['Tag three links for one event: a post, an email and a poster QR code.', 'একটি অনুষ্ঠানের তিনটি link-এ tag দিন: post, email আর poster-এর QR code।'] }, { key: 'utmdoc', do: ['See which tags are always needed.', 'কোন tag-গুলো সব সময় লাগে, দেখে নিন।'] }, { key: 'miller', do: ['Learn why looking early gives false winners.', 'তাড়াতাড়ি ফল দেখে ফেললে কেন ভুলটিকে ভালো মনে হয়, পড়ুন।'] }] },
        { id: 'growth-plan', level: 3, title: ['Keep customers and plan growth', 'Customer ধরে রাখা আর বাড়ার পরিকল্পনা'],
            why: ['Finding a new customer costs money every time. A marketer who understands repeat sales and profit can plan a year, not only a post.', 'নতুন customer আনতে প্রতিবার টাকা লাগে। যিনি বোঝেন কেন মানুষ আবার কেনেন আর লাভ কোথা থেকে আসে, তিনি শুধু একটি post নয়, পুরো বছরের পরিকল্পনা করতে পারেন।'],
            plan: [
                { days: 3, text: ['Do the lab. Then group the customers of a made-up shop by how recently, how often and how much they buy, and write to each group differently.', 'ল্যাবটি করুন। তারপর একটি কাল্পনিক দোকানের customer-দের ভাগ করুন: শেষ কবে কিনেছেন, কতবার কিনেছেন আর কত টাকার। প্রতি দলের জন্য আলাদা বার্তা লিখুন।'] },
                { days: 2, text: ['Plan a reminder, a thank-you and a “we miss you” message, each with a limit so nobody is annoyed.', 'মনে করিয়ে দেওয়া, ধন্যবাদ আর “অনেক দিন আসেন না” বার্তাগুলোর পরিকল্পনা করুন। প্রতিটি কতবার যাবে ঠিক করে দিন, যাতে কেউ বিরক্ত না হন।'] },
                { days: 5, text: ['Finish the final project: ten phrases, one better page, two weeks of posts, tagged links and an honest report.', 'শেষ project-টি শেষ করুন: মানুষ যা লিখে খোঁজেন এমন দশটি search, ভালো করা একটি পেজ, দুই সপ্তাহের post, tag দেওয়া link আর একটি সত্যি report।'] },
                { days: 2, text: ['Build your portfolio and practise a case: “A bakery has 20,000 taka and one month.”', 'Portfolio বানান। আর এই case-টি অনুশীলন করুন: “একটি bakery-র হাতে ২০,০০০ টাকা আর এক মাস সময় আছে।”'] }],
            build: ['A 90-day plan for one real small business: goal, channels, budget, calendar, numbers, risks.', 'সত্যিকারের ছোট একটি ব্যবসার ৯০ দিনের পরিকল্পনা: লক্ষ্য, channel, বাজেট, calendar, সংখ্যা আর কী কী খারাপ হতে পারে।'],
            done: [
                ['Explain why cheap customers may be expensive', 'কম খরচে আসা customer-ও কেন শেষে দামি পড়ে, বলতে পারেন'],
                ['Show when an ad pays itself back', 'Ad-এর টাকা কবে উঠে আসবে, দেখাতে পারেন'],
                ['Defend a plan with numbers and doubts', 'নিজের পরিকল্পনা বোঝাতে পারেন, সংখ্যা দিয়ে আর কোথায় নিশ্চিত নন তা-ও বলে']],
            concepts: [
 { name: ['Customer value', 'একজন customer থেকে মোট লাভ'], text: ['The profit one customer brings over the whole time they stay, not only on the first order.', 'একজন customer যত দিন থাকেন, তত দিনে মোট কত লাভ দেন। শুধু প্রথম order-এর লাভ নয়।'] },
 { name: ['Cost to win a customer', 'একজন customer আনার খরচ'], text: ['All money spent to get new customers, divided by how many came. Include your own time and tools.', 'নতুন customer আনতে মোট যত খরচ হয়েছে, তাকে নতুন কতজন এলেন তা দিয়ে ভাগ করুন। নিজের সময় আর tool-এর খরচও ধরুন।'] },
 { name: ['Payback time', 'টাকা উঠতে কত দিন'], text: ['How many months until a customer has paid back what it cost to find them. A small shop needs this to be short.', 'একজন customer আনতে যত খরচ হয়েছে, তা উঠতে কত মাস লাগে। ছোট দোকানের হাতে টাকা কম, তাই তাড়াতাড়ি ওঠা দরকার।'] },
 { name: ['Segments', 'Customer-দের ভাগ করা (segment)'], text: ['New, regular and sleeping customers need different words. One message for all is easy to ignore.', 'নতুন, নিয়মিত আর অনেক দিন আসেন না, এই তিন দলকে তিন রকম কথা বলতে হয়। সবাইকে একই বার্তা পাঠালে কেউ পড়েন না।'] }],
            labs: ['customer-value'],
            practice: [{ key: 'hsemail', do: ['Learn segments and automatic messages.', 'Customer-দের ভাগ করা আর নিজে নিজে যায় এমন message শিখুন।'] }, { key: 'gaacademy', do: ['Learn the reports about returning visitors.', 'যাঁরা আবার আসেন, তাঁদের report পড়তে শিখুন।'] }] }
    ],
    project: ['Choose a real student club or a small shop, and ask for permission. Find ten search phrases, improve one page, plan two weeks of posts, and tag every link. After two weeks write a one-page report with the goal, the numbers, what surprised you and what to do next. Put it in your portfolio without private customer data.', 'সত্যিকারের একটি student club বা ছোট দোকান বেছে নিন, আর অনুমতি নিন। মানুষ যা লিখে খোঁজেন এমন দশটি search বের করুন, একটি পেজ ভালো করুন, দুই সপ্তাহের post-এর পরিকল্পনা করুন, আর সব link-এ tag দিন। দুই সপ্তাহ পর এক পেজের report লিখুন: লক্ষ্য কী ছিল, সংখ্যা কী বলছে, কী দেখে অবাক হলেন আর এরপর কী করবেন। Customer-দের ব্যক্তিগত তথ্য বাদ দিয়ে portfolio-তে রাখুন।'],
    questions: [
        { q: ['A campaign has a ROAS of 2. Is that good?', 'একটি campaign-এর ROAS 2। এটি কি ভালো?'], a: ['It depends on the margin. With a 60% margin, 2 is above the break-even point of 1.67, so it earns. With a 40% margin the break-even point is 2.5, so it loses money.', 'সেটা margin-এর ওপর নির্ভর করে। Margin ৬০% হলে ১.৬৭-তেই খরচ উঠে যায়, তাই ২ মানে লাভ। কিন্তু margin ৪০% হলে খরচ উঠতে ২.৫ লাগে, তাই ২ মানে লোকসান।'] },
        { q: ['Traffic from search fell by half this week. What do you check first?', 'এই সপ্তাহে search থেকে মানুষ আসা অর্ধেক হয়ে গেছে। আগে কী দেখবেন?'], a: ['First whether the measurement broke, for example a removed tag. Then whether the fall is on all pages or a few. Then changes on our side, such as noindex or a new design. After that, season, competitors and Google updates.', 'আগে দেখব মাপাতেই কোনো গোলমাল হয়েছে কি না, যেমন একটি tag মুছে গেছে। তারপর দেখব সব পেজে কমেছে, না কয়েকটিতে। এরপর দেখব আমরা কিছু বদলেছি কি না, যেমন noindex বা নতুন ডিজাইন। সবশেষে দেখব বছরের এই সময়ে এমনিতেই কমে কি না, অন্য দোকান কী করছে, আর Google-এর কোনো update এসেছে কি না।'] },
        { q: ['Your manager asks you to buy 10,000 followers. What do you say?', 'Manager ১০,০০০ follower কিনতে বললেন। কী বলবেন?'], a: ['I would explain that bought followers do not buy, they spoil our numbers and they mislead customers. I would offer a small test instead: the same money on a post that already does well, measured by orders.', 'বুঝিয়ে বলব যে কেনা follower কিছুই কেনেন না। তাঁরা আমাদের হিসাব নষ্ট করেন, আর customer-রাও ভুল বোঝেন। এর বদলে ছোট একটি পরীক্ষা করতে বলব: একই টাকা এমন একটি post-এ দিই যেটি ভালো চলছে, আর দেখি কয়টি order আসে।'] },
        { q: ['Can you promise the first place in Google?', 'আপনি কি কথা দিতে পারেন যে Google-এ আমরা প্রথমে থাকব?'], a: ['No. Nobody controls the results, and they differ by person and place. I can promise the work: fixed errors, better pages for chosen searches, and a monthly report of clicks and orders.', 'না। কোন পেজ আগে আসবে তা কারও হাতে নেই, আর একেকজন একেক জায়গা থেকে একেক রকম ফল দেখেন। তবে কাজের কথা দিতে পারি: ভুলগুলো ঠিক করব, বেছে নেওয়া search-গুলোর জন্য পেজ ভালো করব, আর প্রতি মাসে click আর order-এর report দেব।'] }
    ],
    labs: [
        { id: 'message-match', type: 'triage', minutes: 8, title: ['Right message, right moment', 'ঠিক সময়ে ঠিক কথা'],
            goal: ['PathKhata is a made-up app that helps students plan their study week. It is free for one course and costs Tk 99 a month for more. It is two months old and has no reviews yet. Place each line where it fits, and stop the ones that must not go out.', 'PathKhata একটি কাল্পনিক অ্যাপ। শিক্ষার্থীরা এতে সপ্তাহের পড়া সাজান। একটি কোর্সের জন্য ফ্রি, বেশি হলে মাসে ৯৯ টাকা। অ্যাপটির বয়স দুই মাস, এখনো কোনো review নেই। প্রতিটি লাইন ঠিক জায়গায় রাখুন। আর যেগুলো প্রকাশ করা উচিত নয়, সেগুলো আটকান।'],
            learn: ['First ask “is it true, and can we prove it?”. Then ask what the reader already knows: only the problem, some possible answers, or our product.', 'আগে ভাবুন, “এটি কি সত্যি? প্রমাণ দিতে পারব?” তারপর ভাবুন যিনি পড়বেন তিনি কতটা জানেন: শুধু সমস্যাটি, কয়েকটি সমাধান, নাকি আমাদের পণ্যটিও।'],
            columns: [['Line for an ad or post', 'Ad বা post-এর লাইন']],
            labels: [{ id: 'notice', text: ['For people who only feel the problem', 'শুধু সমস্যাটি টের পাচ্ছেন'] }, { id: 'compare', text: ['For people comparing answers', 'কয়েকটি সমাধান মিলিয়ে দেখছেন'] }, { id: 'buy', text: ['For people ready to start', 'শুরু করতে তৈরি'] }, { id: 'stop', text: ['Do not publish', 'প্রকাশ করবেন না'] }],
            items: [
                { cells: [['Three assignments due in one week? Here is a 10-minute way to plan it on paper.', 'এক সপ্তাহে তিনটি assignment? কাগজে ১০ মিনিটে কীভাবে সাজাবেন, দেখুন।']], answer: 'notice', why: ['It helps with the problem and does not expect the reader to know the app.', 'সমস্যাটি মেটাতে সাহায্য করে, আর পাঠক অ্যাপটি চেনেন বলে ধরে নেয় না।'] },
                { cells: [['Paper planner, calendar app or PathKhata: what each does well and badly', 'কাগজের planner, calendar অ্যাপ নাকি PathKhata: কোনটির কী ভালো, কী খারাপ']], answer: 'compare', why: ['The reader already wants a tool and is choosing one.', 'পাঠক একটি tool চান, এখন ভাবছেন কোনটি নেবেন।'] },
                { cells: [['Add your first course free. No card needed.', 'প্রথম কোর্সটি ফ্রি যোগ করুন। কোনো card লাগবে না।']], answer: 'buy', why: ['It gives one next step and removes the last worry.', 'এরপর কী করতে হবে বলে দেয়, আর শেষ চিন্তাটিও দূর করে।'] },
                { cells: [['“It changed my life!” Rafi, BUET (we wrote this ourselves until real reviews come)', '“জীবনটাই বদলে গেছে!” রাফি, BUET (আসল review আসার আগে আমরাই লিখেছি)']], answer: 'stop', why: ['An invented review is a lie, and in some countries it brings a legal penalty.', 'বানানো review মানে মিথ্যা বলা। কোনো কোনো দেশে এর জন্য শাস্তিও হয়।'] },
                { cells: [['Why do we remember exam dates but forget lab reports?', 'পরীক্ষার তারিখ মনে থাকে, কিন্তু lab report-এর কথা কেন ভুলে যাই?']], answer: 'notice', why: ['It names a feeling the reader knows. There is no product in it yet.', 'এমন একটি কথা, যা পাঠকের নিজের সঙ্গেও হয়। পণ্যের কথা এখনো আসেনি।'] },
                { cells: [['Offer ends tonight! (the same offer returns every day)', 'Offer আজ রাতেই শেষ! (একই offer প্রতিদিন আবার আসে)']], answer: 'stop', why: ['A false deadline tricks people into hurrying.', 'মিথ্যা “আজই শেষ” বলে মানুষকে ঠকিয়ে তাড়া দেওয়া হয়।'] },
                { cells: [['See the free and Tk 99 plans side by side', 'ফ্রি আর ৯৯ টাকার plan পাশাপাশি মিলিয়ে দেখুন']], answer: 'compare', why: ['It helps a person judge if the paid plan is worth it.', 'টাকা দিয়ে plan নেওয়া ঠিক হবে কি না, বুঝতে সাহায্য করে।'] },
                { cells: [['Students who use PathKhata get 40% better grades', 'PathKhata ব্যবহার করলে result ৪০% ভালো হয়']], answer: 'stop', why: ['Nobody measured this. A two-month-old app cannot know it.', 'এটি কেউ মেপে দেখেননি। অ্যাপটির বয়স মাত্র দুই মাস, এমন কথা জানার উপায়ই নেই।'] },
                { cells: [['Your semester starts Sunday. Set up your week in the app today.', 'রবিবার semester শুরু। আজই অ্যাপে সপ্তাহটি সাজিয়ে নিন।']], answer: 'buy', why: ['The date is real and the reader is asked to begin.', 'তারিখটি আসল, আর পাঠককে শুরু করতে বলা হচ্ছে।'] }],
            after: ['A true line shown to the wrong person is wasted money. A false line shown to the right person costs you their trust. Check both before every post.', 'সত্যি কথা ভুল মানুষকে বললে টাকা নষ্ট হয়। আর মিথ্যা কথা ঠিক মানুষকে বললে বিশ্বাস নষ্ট হয়। প্রতিটি post-এর আগে দুটিই ভেবে দেখুন।'] },
        { id: 'search-result', type: 'studio', minutes: 12, title: ['Write a search result people click', 'এমন search result লিখুন, যাতে মানুষ click করেন'],
            goal: ['Shapla Bakery is a made-up shop in Sylhet. Its page sells birthday cakes: from Tk 900, order one day ahead, free delivery inside the city, and you can send a photo to print on the cake. Someone searches “birthday cake delivery Sylhet”. Write the title and description, in English.', 'সিলেটের একটি কাল্পনিক দোকান, Shapla Bakery। এই পেজে birthday cake বিক্রি হয়। দাম ৯০০ টাকা থেকে শুরু, এক দিন আগে order দিতে হয়, শহরের ভেতরে free delivery, আর ছবি দিলে cake-এর ওপর ছাপিয়ে দেয়। কেউ লিখে খুঁজছেন “birthday cake delivery Sylhet”। Title আর description English-এ লিখুন।'],
            learn: ['Google gives no fixed character limit. It cuts a title to fit the screen, so the important words go first. The picture below uses about 580 pixels for a computer, which is only an estimate.', 'Google বলে না ঠিক কত অক্ষর লেখা যাবে। Screen-এ যতটা ধরে ততটা দেখায়, বাকিটা কেটে দেয়। তাই জরুরি শব্দগুলো আগে লিখুন। নিচের ছবিতে কম্পিউটারের জন্য প্রায় ৫৮০ pixel ধরা হয়েছে, এটি শুধু একটি আন্দাজ।'],
            controls: [
                { id: 'title', label: ['Page title', 'পেজের title'], type: 'text', value: 'Home | Shapla Bakery', max: 120 },
                { id: 'desc', label: ['Meta description', 'Meta description'], type: 'text', long: true, value: 'Welcome to the best bakery. Best cake, cake shop, cheap cake, cake Sylhet, best cake Sylhet.', max: 320 }],
            view: (v, pick) => {
                const w = px(v.title, 20), d = v.desc.trim(), fits = w <= 580, bold = s => LabCore.esc(s).replace(/(birthday cakes?|delivery|sylhet)/gi, '<b>$1</b>'), facts = FACTS.filter(f => f.test(d)).length;
                const result = (width, size) => `<div style="max-width:${width}px;border:1px solid #dadce0;border-radius:12px;background:#fff;color:#202124;padding:14px 16px;font-family:Arial,sans-serif;margin:0 0 6px;box-sizing:content-box"><div style="font-size:13px;color:#4d5156">shapla-bakery.example › birthday-cakes</div><div style="font-size:${size}px;line-height:1.35;color:#1a0dab;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${LabCore.esc(v.title) || '&nbsp;'}</div><div style="font-size:14px;line-height:1.5;color:#4d5156;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${bold(d) || pick(['(Google would pick text from the page)', '(Google নিজেই পেজ থেকে লেখা তুলে নিত)'])}</div></div>`;
                return `<p>${pick(['On a computer', 'কম্পিউটারে'])}</p>${result(580, 20)}<p>${pick(['On a phone (narrower)', 'ফোনে (সরু)'])}</p>${result(300, 18)}
<svg viewBox="0 0 600 66" width="100%" style="max-width:612px" role="img" aria-label="title width"><rect x="0" y="22" width="600" height="14" rx="7" fill="var(--line)"/><rect x="0" y="22" width="${Math.min(600, w * 580 / 600)}" height="14" rx="7" fill="${fits ? 'var(--accent)' : '#d9534f'}"/><line x1="561" y1="14" x2="561" y2="44" stroke="var(--ink)" stroke-width="2"/><text x="561" y="62" text-anchor="end" font-size="17" fill="var(--ink-soft)">${pick(['about 580 px', 'প্রায় ৫৮০ px'])}</text><text x="0" y="16" font-size="17" fill="var(--ink)">${pick(['Title width: about', 'Title কতটা লম্বা: প্রায়'])} ${w} px</text></svg>
<p>${pick(['Useful facts in the description', 'Description-এ কাজের কয়টি তথ্য'])}: <b>${facts}</b> / 4 (${pick(['price, one day ahead, free delivery, photo', 'দাম, এক দিন আগে, free delivery, ছবি'])}). ${pick(['Letters', 'অক্ষর'])}: ${d.length}.</p>`;
            },
            tasks: [
                { text: ['The title says what is sold and where', 'Title পড়ে যেন বোঝা যায় কী বিক্রি হয় আর কোথায়'], hint: ['Use the words of the searcher: birthday cake, and Sylhet.', 'যিনি খুঁজছেন, তিনি যে শব্দ লিখেছেন সেগুলোই লিখুন: birthday cake আর Sylhet।'], check: v => /birthday cake/i.test(v.title) && /sylhet/i.test(v.title) },
                { text: ['The title is not cut on a computer, and says “cake” once or twice only', 'কম্পিউটারে title যেন কেটে না যায়, আর “cake” শব্দটি যেন দুইবারের বেশি না থাকে'], hint: ['Watch the bar. Put the shop name at the end, after a line: … | Shapla Bakery', 'Bar-টি দেখুন। দোকানের নাম শেষে দিন, একটি দাগের পর: … | Shapla Bakery'], check: v => words(v.title) >= 3 && px(v.title, 20) <= 580 && count(v.title, /cake/gi) >= 1 && count(v.title, /cake/gi) <= 2 },
                { text: ['The description gives at least three facts in one or two short sentences (70 to 160 letters)', 'Description-এ এক-দুইটি ছোট বাক্যে অন্তত তিনটি তথ্য দিন (৭০ থেকে ১৬০ অক্ষর)'], hint: ['Answer the questions a buyer has: how much, how soon, who brings it?', 'যিনি কিনবেন তিনি যা জানতে চান, তা-ই লিখুন: দাম কত, কবে পাবেন, কে পৌঁছে দেবে?'], check: v => { const d = v.desc.trim(), s = d.split(/[.!?]+(?:\s|$)/).filter(x => x.trim()).length; return d.length >= 70 && d.length <= 160 && s >= 1 && s <= 3 && FACTS.filter(f => f.test(d)).length >= 3; } },
                { text: ['No empty boast such as “best” or “No. 1”, and “cake” at most twice in the description', '“Best” বা “No. 1”-এর মতো ফাঁকা কথা যেন না থাকে, আর description-এ “cake” দুইবারের বেশি নয়'], hint: ['A price is stronger than an adjective. Remove the repeated words.', 'সুন্দর সুন্দর বিশেষণের চেয়ে একটি দাম লিখলে বেশি কাজ হয়। একই শব্দ বারবার থাকলে মুছে দিন।'], check: v => v.desc.trim() && !EMPTY_CLAIM.test(v.title + ' ' + v.desc) && count(v.desc, /cake/gi) <= 2 }],
            solution: { title: 'Birthday Cake Delivery in Sylhet | Shapla Bakery', desc: 'Birthday cakes from Tk 900 with free delivery inside Sylhet city. Order one day ahead, and send a photo to print on top.' },
            after: ['The searcher sees their own words, a price and a time. Google may still write a different title or snippet, so the page itself must say the same things.', 'যিনি খুঁজছেন তিনি এখন নিজের লেখা শব্দগুলোই দেখেন, সঙ্গে দাম আর কবে পাবেন। তবু Google অন্য title বা লেখা দেখাতে পারে। তাই মূল পেজেও একই কথা থাকতে হবে।'] },
        { id: 'fix-page', type: 'web', minutes: 15, title: ['Fix a page that Google cannot use', 'Google যে পেজ কাজে লাগাতে পারছে না, সেটি ঠিক করুন'],
            goal: ['The new page of a made-up shop gets no visitors from search. Find the faults in the HTML and repair them. The first one alone hides the whole page.', 'একটি কাল্পনিক দোকানের নতুন পেজে search থেকে কেউই আসেন না। HTML পড়ে ভুলগুলো খুঁজুন আর ঠিক করুন। একটি ভুল একাই পুরো পেজটি লুকিয়ে রেখেছে।'],
            learn: ['Search engines read the code. They look for permission to index, a title, one main heading, picture descriptions and links with meaning.', 'Search engine পেজের code পড়ে। দেখে index করার অনুমতি আছে কি না, title কী, মূল heading একটিই কি না, ছবিতে কী আছে লেখা আছে কি না, আর link পড়ে কিছু বোঝা যায় কি না।'],
            starter: `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="robots" content="noindex">
  <title>Untitled</title>
  <style>body{font:16px/1.6 system-ui;margin:24px;max-width:560px}img{background:#ffe3ec;width:100%;height:120px}</style>
</head>
<body>
  <h1>Welcome</h1>
  <h1>Birthday cakes</h1>
  <p>Fresh birthday cakes from Tk 900, delivered free in Sylhet.</p>
  <p style="color:#fff;font-size:1px">cake cake cake best cake cheap cake sylhet cake cake</p>
  <img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" alt="">
  <p>To see sizes and prices <a href="/sizes">click here</a>.</p>
</body>
</html>`,
            solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Birthday Cake Delivery in Sylhet | Shapla Bakery</title>
  <meta name="description" content="Birthday cakes from Tk 900 with free delivery inside Sylhet city. Order one day ahead.">
  <style>body{font:16px/1.6 system-ui;margin:24px;max-width:560px}img{background:#ffe3ec;width:100%;height:120px}</style>
</head>
<body>
  <h1>Birthday cakes, delivered in Sylhet</h1>
  <p>Fresh birthday cakes from Tk 900, delivered free in Sylhet.</p>
  <img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" alt="Pink birthday cake with a printed family photo">
  <p>See our <a href="/sizes">cake sizes and prices</a>.</p>
</body>
</html>`,
            tasks: [
                { text: ['Let search engines keep the page', 'Search engine যেন পেজটি রাখতে পারে'], hint: ['Look for the robots line in the head. noindex means “do not show this page”.', 'Head-এর robots লাইনটি দেখুন। noindex মানে “এই পেজ কাউকে দেখিও না”।'], check: d => ![...d.querySelectorAll('meta[name="robots" i],meta[name="googlebot" i]')].some(m => /noindex|none/i.test(m.content)) },
                { text: ['Set the page language, a real title and a meta description', 'পেজের ভাষা, ঠিক একটি title আর একটি meta description দিন'], hint: ['<html lang="en">, a title with product and place, and <meta name="description" content="…">', '<html lang="en">, title-এ পণ্যের নাম আর জায়গা, আর <meta name="description" content="…">'], check: d => { const m = d.querySelector('meta[name="description" i]'); return Boolean(d.documentElement.lang) && /cake/i.test(d.title) && /sylhet/i.test(d.title) && Boolean(m) && m.content.trim().length >= 50; } },
                { text: ['Keep one main heading that names the product', 'মূল heading একটিই রাখুন, আর তাতে পণ্যের নাম দিন'], hint: ['Remove one h1. “Welcome” tells nobody what the page is about.', 'একটি h1 সরিয়ে দিন। শুধু “Welcome” পড়ে বোঝা যায় না পেজটি কী নিয়ে।'], check: d => { const h = d.querySelectorAll('h1'); return h.length === 1 && /cake/i.test(h[0].textContent); } },
                { text: ['Describe the picture', 'ছবিতে কী আছে, লিখে দিন'], hint: ['Write in alt what a person would see, in a few words. No keyword list.', 'ছবিটি দেখলে যা দেখা যেত, alt-এ অল্প কথায় লিখুন। Keyword-এর তালিকা বানাবেন না।'], check: d => { const i = d.querySelector('img'); return Boolean(i) && i.alt.trim().split(/\s+/).length >= 3 && (i.alt.match(/cake/gi) || []).length <= 1; } },
                { text: ['Make the link say where it goes', 'Link পড়েই যেন বোঝা যায় কোথায় যাবে'], hint: ['Put the meaningful words inside the <a> tag.', 'যে শব্দগুলো পড়ে বোঝা যায়, সেগুলো <a> tag-এর ভেতরে রাখুন।'], check: d => { const a = d.querySelector('a[href="/sizes"]'); return Boolean(a) && /size|price/i.test(a.textContent) && !/click here/i.test(d.body.innerText); } },
                { text: ['Remove the hidden words, and keep the price for readers', 'লুকানো শব্দগুলো মুছে দিন, আর দামটি রাখুন, কারণ মানুষের তা দরকার'], hint: ['White text on white is against Google’s spam policy.', 'সাদার ওপর সাদা লেখা রাখলে Google-এর spam policy ভাঙা হয়।'], check: d => { const t = d.body.innerText; return /900/.test(t) && !/cake\s+cake/i.test(t) && ![...d.body.querySelectorAll('*:not(script):not(style)')].some(e => e.textContent.trim() && (parseFloat(getComputedStyle(e).fontSize) < 6 || getComputedStyle(e).display === 'none' || getComputedStyle(e).color === 'rgb(255, 255, 255)')); } }],
            after: ['A noindex tag from the test site is a classic launch mistake, so check it first. Every other repair here helps people too, above all people who use a screen reader.', 'Test site-এর noindex tag ভুলে রয়ে যাওয়া খুব চেনা একটি ভুল, তাই আগে এটিই দেখুন। বাকি যা ঠিক করলেন তা মানুষেরও কাজে লাগে, বিশেষ করে যাঁরা screen reader ব্যবহার করেন।'] },
        { id: 'campaign-budget', type: 'studio', sticky: true, minutes: 14, title: ['Split a budget and make it pay', 'বাজেট এমনভাবে ভাগ করুন, যাতে লাভ হয়'],
            goal: ['A made-up shop sells a bag for Tk 1,200. After paying for the bag it keeps Tk 480, a 40% margin. Search ads reach few people who want a bag now. Social ads are cheaper per click and reach many who are only looking. Decide where the money goes.', 'একটি কাল্পনিক দোকান ১,২০০ টাকায় একটি ব্যাগ বিক্রি করে। ব্যাগের খরচ বাদ দিলে থাকে ৪৮০ টাকা, মানে margin ৪০%। Search ad দেখেন অল্প কিছু মানুষ, কিন্তু তাঁরা এখনই ব্যাগ চান। Social ad-এর click সস্তা, অনেকে দেখেন, কিন্তু বেশির ভাগই শুধু ঘুরে দেখছেন। কোথায় কত টাকা দেবেন, ঠিক করুন।'],
            learn: ['CPA = budget ÷ orders. ROAS = sales ÷ budget. This shop breaks even at a CPA of Tk 480, which is a ROAS of 2.5. The model is simplified: each channel slowly runs out of interested people.', 'CPA = বাজেট ÷ order। ROAS = বিক্রি ÷ বাজেট। এই দোকানের খরচ ঠিক উঠে যায় CPA ৪৮০ টাকা হলে, মানে ROAS ২.৫-এ। হিসাবটি সহজ করে বানানো: প্রতিটি channel-এ আগ্রহী মানুষ আস্তে আস্তে ফুরিয়ে যান।'],
            controls: [
                { id: 'budget', label: ['Budget', 'বাজেট'], type: 'range', min: 5000, max: 60000, step: 1000, value: 30000, unit: ' Tk' },
                { id: 'share', label: ['Share for search ads', 'Search ad-এ কত ভাগ'], type: 'range', min: 0, max: 100, step: 5, value: 80, unit: '%' },
                { id: 'page', label: ['Landing page', 'Landing page'], type: 'select', value: 'slow', options: [{ id: 'slow', text: ['Slow, price hidden', 'ধীর, দাম লুকানো'] }, { id: 'ok', text: ['Fast, price hidden', 'দ্রুত, দাম লুকানো'] }, { id: 'good', text: ['Fast, clear price and photos', 'দ্রুত, দাম আর ছবি পরিষ্কার'] }] }],
            view: (v, pick) => {
                const r = ads(v), n = x => Math.round(x).toLocaleString('en-US'), good = r.profit >= 0, X = b => 50 + (b - 5000) / 55000 * 530, profits = Array.from({ length: 56 }, (_, i) => 5000 + i * 1000).map(b => [b, ads({ ...v, budget: b }).profit]);
                const top = Math.max(2000, ...profits.map(p => p[1])), low = Math.min(-2000, ...profits.map(p => p[1])), Y = p => 24 + (top - p) / (top - low) * 150;
                const row = (name, c, price, color, y) => `<text x="0" y="${y + 15}" font-size="17" fill="var(--ink)">${name}</text><rect x="100" y="${y}" width="${Math.max(0, c.spend / 60000 * 130)}" height="20" rx="4" fill="${color}"/><text x="${108 + c.spend / 60000 * 130}" y="${y + 15}" font-size="17" fill="var(--ink-soft)">${taka(c.spend)} → ${n(c.clicks)} ${pick(['clicks', 'click'])} → ${c.orders.toFixed(1)} ${pick(['orders', 'order'])}</text>`;
                return `<svg viewBox="0 0 600 62" width="100%" role="img" aria-label="channels">${row(pick(['Search', 'Search']), r.search, 18, 'var(--accent)', 2)}${row(pick(['Social', 'Social']), r.social, 6, '#d08a1f', 32)}</svg>
<table style="width:100%;border-collapse:collapse;margin:10px 0"><tr style="text-align:left;color:var(--ink-soft)"><td>${pick(['Orders', 'Order'])}</td><td>CPA</td><td>ROAS</td><td>${pick(['Profit after bags and ads', 'ব্যাগ আর ad-এর খরচ বাদ দিয়ে লাভ'])}</td></tr><tr style="font-size:1.25em;font-weight:700"><td>${r.orders.toFixed(1)}</td><td>${taka(r.cpa)}</td><td>${r.roas.toFixed(2)}</td><td style="color:${good ? 'var(--lab-good)' : 'var(--lab-bad)'}">${taka(r.profit)}</td></tr></table>
<svg viewBox="0 0 600 214" width="100%" role="img" aria-label="profit by budget"><text x="50" y="14" font-size="17" fill="var(--ink-soft)">${pick(['Profit at every budget, with your split and page', 'আপনার ভাগ আর পেজ রেখে কোন বাজেটে কত লাভ'])}</text><rect x="50" y="24" width="530" height="${Math.max(0, Y(0) - 24)}" fill="var(--mint)" opacity=".6"/><line x1="50" x2="580" y1="${Y(0)}" y2="${Y(0)}" stroke="var(--ink-soft)" stroke-dasharray="4 4"/><text x="44" y="${Y(0) + 4}" text-anchor="end" font-size="17" fill="var(--ink-soft)">0</text><polyline fill="none" stroke="var(--accent)" stroke-width="3" points="${profits.map(([b, p]) => X(b).toFixed(1) + ',' + Y(p).toFixed(1)).join(' ')}"/><circle cx="${X(v.budget)}" cy="${Y(r.profit)}" r="7" fill="${good ? '#1b7f4b' : '#c0392b'}" stroke="var(--card)" stroke-width="2"/><text x="50" y="200" font-size="17" fill="var(--ink-soft)">Tk 5,000</text><text x="580" y="200" text-anchor="end" font-size="17" fill="var(--ink-soft)">Tk 60,000</text></svg>`;
            },
            tasks: [
                { text: ['Keep Tk 30,000 and the slow page. Put all the money on one channel and read the loss', '৩০,০০০ টাকা আর ধীর পেজ রেখে সব টাকা একটি channel-এ দিন, আর দেখুন কত লোকসান হয়'], hint: ['Move the share to 0% or 100%.', 'ভাগটি ০% বা ১০০% করুন।'], check: v => v.budget === 30000 && v.page === 'slow' && (v.share === 0 || v.share === 100) },
                { text: ['Same money, same page: find a split with a CPA of Tk 945 or less', 'একই টাকা, একই পেজ। এমন একটি ভাগ খুঁজুন, যাতে CPA ৯৪৫ টাকা বা তার কম হয়'], hint: ['Both channels get weaker as you add money, so use some of each. Try between 20% and 60%.', 'বেশি টাকা দিলে দুটি channel-ই দুর্বল হয়ে যায়, তাই দুটিতেই কিছু কিছু দিন। ২০% থেকে ৬০%-এর মধ্যে দেখুন।'], check: v => v.budget === 30000 && v.page === 'slow' && ads(v).cpa <= 945 },
                { text: ['No split saves this page. Keep Tk 30,000 and make a profit', 'এই পেজ দিয়ে যেভাবেই ভাগ করুন, লাভ হয় না। ৩০,০০০ টাকা রেখেই লাভ আনুন'], hint: ['The clicks are already paid for. What happens after the click?', 'Click-এর টাকা তো দেওয়া হয়েই গেছে। Click করার পর কী হয়?'], check: v => v.budget === 30000 && ads(v).profit > 0 },
                { text: ['The owner says “double it!”. Set Tk 60,000 with the good page and see what happens', 'মালিক বললেন “টাকা দ্বিগুণ করো!” ভালো পেজটি রেখে ৬০,০০০ টাকা দিন, আর দেখুন কী হয়'], hint: ['Only move the budget. Watch the dot on the curve.', 'শুধু বাজেট সরান। রেখার ওপরের বিন্দুটি দেখুন।'], check: v => v.budget === 60000 && v.page === 'good' && ads(v).profit < 0 },
                { text: ['Find a plan with a profit of Tk 4,300 or more', 'এমন একটি পরিকল্পনা খুঁজুন, যাতে লাভ ৪,৩০০ টাকা বা তার বেশি হয়'], hint: ['Follow the curve to its top, then adjust the split a little.', 'আগে রেখার সবচেয়ে উঁচু জায়গায় যান, তারপর ভাগটি একটু বদলান।'], check: v => ads(v).profit >= 4300 }],
            solution: [{ share: 100 }, { share: 40 }, { share: 40, page: 'good' }, { budget: 60000, share: 40, page: 'good' }, { budget: 20000, share: 45, page: 'good' }],
            after: ['The best budget here is smaller than the biggest one, and the page mattered more than the split. In real work you do not see the curve. You raise the budget in small steps and watch the CPA.', 'এখানে সবচেয়ে বড় বাজেটটি সবচেয়ে ভালো ছিল না। আর টাকা কীভাবে ভাগ করলেন, তার চেয়ে পেজটি ভালো করাতেই বেশি লাভ হয়েছে। আসল কাজে এই রেখা দেখা যায় না। তাই বাজেট একটু একটু করে বাড়ান, আর CPA-র দিকে চোখ রাখুন।'] },
        { id: 'utm-link', type: 'code', minutes: 14, fn: 'campaignLink', title: ['Build campaign links that never break the report', 'এমন campaign link, যা report নষ্ট করে না'],
            goal: ['A made-up team writes tags by hand, so the report shows “Facebook”, “facebook ” and “FB Ads” as different things. Write a small tool that makes every link the same way.', 'একটি কাল্পনিক team হাতে tag লেখে। তাই report-এ “Facebook”, “facebook ” আর “FB Ads” তিনটি আলাদা জায়গা হয়ে গেছে। ছোট একটি tool লিখুন, যা সব link একই নিয়মে বানায়।'],
            learn: ['utm_source says where (facebook), utm_medium says what kind (paid_social), utm_campaign says which campaign (eid_sale). Values are case sensitive. The tags go after ? and before #.', 'utm_source বলে কোথা থেকে (facebook), utm_medium বলে কোন ধরনের (paid_social), আর utm_campaign বলে কোন campaign (eid_sale)। বড় হাতের আর ছোট হাতের অক্ষর আলাদা ধরা হয়। Tag বসে ?-এর পরে আর #-এর আগে।'],
            starter: `// page: the link to share, for example 'https://shop.example/bags'
// tags: { source, medium, campaign }
// sharedOn: the site or app where the link will be placed, for example 'facebook.example'
function campaignLink(page, tags, sharedOn) {
  return page + '?utm_source=' + tags.source
    + '&utm_medium=' + tags.medium
    + '&utm_campaign=' + tags.campaign;
}`,
            solution: `function campaignLink(page, tags, sharedOn) {
  const url = new URL(page);
  if (url.hostname === sharedOn) return page;
  const clean = text => text.trim().toLowerCase().replace(/\\s+/g, '_');
  for (const name of ['source', 'medium', 'campaign']) {
    url.searchParams.set('utm_' + name, clean(tags[name]));
  }
  return url.toString();
}`,
            tests: [
                { label: ['A simple link', 'সাধারণ link'], args: ['https://shop.example/bags', { source: 'facebook', medium: 'paid_social', campaign: 'eid_sale' }, 'facebook.example'], want: 'https://shop.example/bags?utm_source=facebook&utm_medium=paid_social&utm_campaign=eid_sale' },
                { label: ['Small letters, no extra spaces, _ between words', 'সব ছোট হাতের অক্ষর, বাড়তি space নেই, শব্দের মাঝে _'], args: ['https://shop.example/bags', { source: ' Facebook ', medium: 'Paid Social', campaign: 'Eid  Sale' }, 'facebook.example'], want: 'https://shop.example/bags?utm_source=facebook&utm_medium=paid_social&utm_campaign=eid_sale' },
                { label: ['The link already has a ? part', 'Link-এ আগে থেকেই ? আছে'], args: ['https://shop.example/bags?color=red', { source: 'newsletter', medium: 'email', campaign: 'march' }, 'mail.example'], want: 'https://shop.example/bags?color=red&utm_source=newsletter&utm_medium=email&utm_campaign=march' },
                { label: ['The link ends with a #section', 'Link-এর শেষে #section আছে'], args: ['https://shop.example/bags#sizes', { source: 'poster', medium: 'qr', campaign: 'campus_fair' }, 'print'], want: 'https://shop.example/bags?utm_source=poster&utm_medium=qr&utm_campaign=campus_fair#sizes' },
                { label: ['Old tags are replaced, not repeated', 'পুরোনো tag বদলে যায়, দুইবার বসে না'], args: ['https://shop.example/bags?utm_source=old', { source: 'youtube', medium: 'video', campaign: 'launch' }, 'youtube.example'], want: 'https://shop.example/bags?utm_source=youtube&utm_medium=video&utm_campaign=launch' },
                { label: ['A link on our own site gets no tags', 'নিজের site-এর ভেতরের link-এ tag বসে না'], args: ['https://shop.example/bags', { source: 'homepage', medium: 'banner', campaign: 'eid_sale' }, 'shop.example'], want: 'https://shop.example/bags' }],
            after: ['Tags on links inside your own site overwrite the real source, so a visitor from an ad looks as if they came from your home page. One tool and one written list of names keep a whole team’s report clean.', 'নিজের site-এর ভেতরের link-এ tag দিলে মানুষটি আসলে কোথা থেকে এসেছিলেন তা মুছে যায়। তখন যিনি ad থেকে এসেছেন, মনে হয় তিনি home page থেকে এসেছেন। একটি tool আর নামের একটি লেখা তালিকা থাকলে পুরো team-এর report পরিষ্কার থাকে।'] },
        { id: 'ab-test', type: 'studio', sticky: true, minutes: 14, title: ['Which button wins? Do not decide too early', 'কোন বোতামটি ভালো? তাড়াহুড়ো করে বলবেন না'],
            goal: ['A made-up shop tests two buttons. Today 4 of every 100 visitors order with button A. The team hopes that button B does better. You plan the test, watch it, and decide. All numbers are invented for practice.', 'একটি কাল্পনিক দোকান দুটি বোতাম test করছে। এখন A বোতামে প্রতি ১০০ জনে ৪ জন order দেন। Team ভাবছে B আরও ভালো করবে। আপনি test-টির পরিকল্পনা করবেন, দেখবেন আর সিদ্ধান্ত নেবেন। সব সংখ্যা অনুশীলনের জন্য বানানো।'],
            learn: ['Small samples jump around. Visitors needed in each group ≈ 16 × p × (1 − p) ÷ d², where p is today’s rate and d is the smallest change you care about. The grey bar shows where the true difference may lie. If it crosses 0, you do not know yet.', 'অল্প মানুষ দিয়ে দেখলে ফল একবার ওপরে যায়, একবার নিচে। প্রতি দলে মানুষ লাগে ≈ ১৬ × p × (১ − p) ÷ d²। এখানে p হলো এখন কত ভাগ order দেন, আর d হলো সবচেয়ে ছোট যে তফাত আপনার কাছে জরুরি। ধূসর দাগটি দেখায় আসল তফাত কোথা থেকে কোথায় হতে পারে। দাগটি ০ পার হলে বুঝবেন এখনো কিছু বলা যায় না।'],
            controls: [
                { id: 'traffic', label: ['Visitors a day, both groups together', 'দিনে কতজন আসেন, দুই দল মিলিয়ে'], type: 'range', min: 400, max: 4000, step: 200, value: 1000 },
                { id: 'lift', label: ['Smallest improvement worth finding', 'সবচেয়ে ছোট যে উন্নতি ধরতে চান'], type: 'range', min: 5, max: 50, step: 5, value: 50, unit: '%' },
                { id: 'days', label: ['Days the test has run', 'Test কত দিন ধরে চলছে'], type: 'range', min: 1, max: 42, step: 1, value: 1 },
                { id: 'decision', label: ['Your decision', 'আপনার সিদ্ধান্ত'], type: 'select', value: 'none', options: [{ id: 'none', text: ['Not decided', 'এখনো ঠিক করিনি'] }, { id: 'wait', text: ['Keep the test running', 'Test চলতে থাকুক'] }, { id: 'b', text: ['Use button B', 'B বোতামটি নিন'] }, { id: 'idea', text: ['Stop, test a bolder idea', 'থামুন, আর আরও বড় একটি idea test করুন'] }] }],
            view: (v, pick) => {
                const need = needFor(v.lift), days = Math.ceil(need * 2 / v.traffic), r = result(v), n = x => Math.round(x).toLocaleString('en-US'), X = d => 300 + Math.max(-2.9, Math.min(2.9, d * 100)) * 95, done = Math.min(1, r.n / need), sure = r.low > 0, pp = x => (x * 100 >= 0 ? '+' : '') + (x * 100).toFixed(2);
                return `<p>${pick(['Plan: to notice a', 'পরিকল্পনা:'])} <b>${v.lift}%</b> ${pick([`improvement (from 4% to ${(4 * (1 + v.lift / 100)).toFixed(1)}%) you need`, `উন্নতি (৪% থেকে ${(4 * (1 + v.lift / 100)).toFixed(1)}%) ধরতে লাগবে`])} <b>${n(need)}</b> ${pick(['visitors in each group, about', 'জন প্রতি দলে, প্রায়'])} <b>${n(days)}</b> ${pick(['days.', 'দিন।'])}</p>
<svg viewBox="0 0 600 48" width="100%" role="img" aria-label="progress"><rect x="0" y="6" width="600" height="16" rx="8" fill="var(--line)"/><rect x="0" y="6" width="${600 * done}" height="16" rx="8" fill="${done >= 1 ? '#1b7f4b' : 'var(--accent)'}"/><text x="0" y="41" font-size="17" fill="var(--ink-soft)">${n(r.n)} / ${n(need)} ${pick(['visitors in each group so far', 'জন প্রতি দলে, এখন পর্যন্ত'])}</text></svg>
<table style="width:100%;border-collapse:collapse;margin:8px 0"><tr style="color:var(--ink-soft);text-align:left"><td>${pick(['Button', 'বোতাম'])}</td><td>${pick(['Orders', 'Order'])}</td><td>${pick(['Rate', 'কত ভাগ'])}</td></tr><tr><td>A</td><td>${n(r.n * BASE)}</td><td>4.0%</td></tr><tr><td>B</td><td>${n(r.n * r.b)}</td><td>${(r.b * 100).toFixed(1)}%</td></tr></table>
<svg viewBox="0 0 600 122" width="100%" role="img" aria-label="difference"><text x="0" y="14" font-size="17" fill="var(--ink-soft)">${pick(['Difference B − A, in points (95% range)', 'তফাত B − A, point-এ (৯৫% সীমা)'])}</text><line x1="300" x2="300" y1="24" y2="92" stroke="var(--ink)" stroke-width="2"/><rect x="${X(r.low)}" y="44" width="${Math.max(2, X(r.high) - X(r.low))}" height="22" rx="6" fill="${sure ? '#1b7f4b' : 'var(--ink-soft)'}" opacity=".45"/><circle cx="${X(r.diff)}" cy="55" r="7" fill="${sure ? '#1b7f4b' : 'var(--ink-soft)'}"/><text x="300" y="110" text-anchor="middle" font-size="17" fill="var(--ink)">0</text>${[-2, -1, 1, 2].map(k => `<line x1="${X(k / 100)}" x2="${X(k / 100)}" y1="80" y2="90" stroke="var(--ink-soft)"/><text x="${X(k / 100)}" y="110" text-anchor="middle" font-size="17" fill="var(--ink-soft)">${k > 0 ? '+' : ''}${k}</text>`).join('')}<text x="600" y="14" text-anchor="end" font-size="17" fill="var(--ink)">${pp(r.low)} … ${pp(r.high)}</text></svg>
<p>${sure ? pick(['The range is above 0.', 'পুরো দাগটি ০-এর ওপরে।']) : pick(['The range crosses 0: B may be better, the same or worse.', 'দাগটি ০ পার হয়েছে, মানে B ভালো, সমান বা খারাপ, সবই হতে পারে।'])} ${done < 1 ? pick(['The planned number of visitors is not reached.', 'যতজন লাগবে ঠিক করেছিলেন, এখনো ততজন হয়নি।']) : pick(['The planned number of visitors is reached.', 'যতজন লাগবে ঠিক করেছিলেন, ততজন হয়ে গেছে।'])}</p>`;
            },
            tasks: [
                { text: ['Plan for a 20% improvement with 1,000 visitors a day, and note the days needed', 'দিনে ১,০০০ জন ধরে ২০% উন্নতির পরিকল্পনা করুন, আর দেখুন কত দিন লাগে'], hint: ['Set the improvement slider to 20%.', 'উন্নতির slider ২০%-এ আনুন।'], check: v => v.lift === 20 && v.traffic === 1000 },
                { text: ['It is day 3 and B looks 30% better. The boss wants to stop. Choose the right answer', 'আজ ৩ নম্বর দিন, আর B ৩০% ভালো দেখাচ্ছে। Boss এখনই থামাতে চান। ঠিক উত্তরটি বেছে নিন'], hint: ['Set 3 days and look at the grey bar. Does it cross 0?', '৩ দিন দিন, আর ধূসর দাগটি দেখুন। ০ পার হয়েছে কি?'], check: v => v.lift === 20 && v.days === 3 && v.traffic === 1000 && v.decision === 'wait' },
                { text: ['Run the planned time, in whole weeks, and decide', 'পরিকল্পনায় যত দিন আছে তত দিন চালান, পুরো সপ্তাহ ধরে ধরে। তারপর সিদ্ধান্ত নিন'], hint: ['People shop differently on Fridays, so use a multiple of 7 that is not shorter than the plan.', 'শুক্রবারে মানুষ অন্যভাবে কেনাকাটা করেন। তাই ৭-এর এমন একটি গুণিতক নিন, যা পরিকল্পনার দিনের চেয়ে কম নয়।'], check: v => v.lift === 20 && v.traffic === 1000 && v.days % 7 === 0 && result(v).n >= needFor(20) && v.decision === 'b' },
                { text: ['Next idea: a new comma on the page, worth 5% at best. See the days needed and choose', 'পরের idea: পেজে একটি নতুন comma বসানো, বড়জোর ৫% লাভ। কত দিন লাগে দেখুন, তারপর সিদ্ধান্ত নিন'], hint: ['Set the improvement to 5% with 1,000 visitors a day. Would you wait that long?', 'দিনে ১,০০০ জন রেখে উন্নতি ৫% করুন। এত দিন কি অপেক্ষা করবেন?'], check: v => v.lift === 5 && v.traffic === 1000 && v.decision === 'idea' }],
            solution: [{ lift: 20 }, { lift: 20, days: 3, decision: 'wait' }, { lift: 20, days: 21, decision: 'b' }, { lift: 5, days: 21, decision: 'idea' }],
            after: ['Decide the length before you start and do not stop at the first good day. A small shop cannot measure tiny changes, so it should test big, useful ones.', 'কত দিন চালাবেন শুরুর আগেই ঠিক করুন, আর প্রথম ভালো দিনেই থেমে যাবেন না। খুব ছোট বদল ছোট দোকানের পক্ষে মাপা যায় না। তাই বড় আর কাজে লাগে এমন বদল test করুন।'] },
        { id: 'send-plan', type: 'studio', minutes: 25, title: ['How many emails are too many?', 'কয়টি email পাঠালে বেশি হয়ে যায়?'],
 goal: ['A made-up book club has 2,000 readers on its list. Every email brings some orders and also makes some people leave. Plan three months.', 'একটি কাল্পনিক book club-এর list-এ ২,০০০ পাঠক আছেন। প্রতিটি email-এ কিছু order আসে, আবার কিছু মানুষ list ছেড়ে যান। তিন মাসের পরিকল্পনা করুন।'],
 learn: ['In this simple model each extra email in a month sells less than the one before, and more people leave. A useful email to the right group keeps people. The numbers are invented; the shape is the lesson.', 'এই সহজ হিসাবে মাসে যত বেশি email পাঠাবেন, প্রতিটি থেকে বিক্রি তত কমবে, আর তত বেশি মানুষ চলে যাবেন। ঠিক দলকে কাজের email পাঠালে মানুষ থেকে যান। সংখ্যাগুলো বানানো, শেখার বিষয় হলো কোনটি বাড়লে কোনটি কমে।'],
 after: ['The plan with the most sales this month was not the best plan for the year. Always look at orders and at the size of the list together.', 'যে পরিকল্পনায় এ মাসে সবচেয়ে বেশি বিক্রি, সেটি পুরো বছরের জন্য ভালো ছিল না। তাই order আর list-এ কতজন আছেন, সব সময় দুটি একসঙ্গে দেখুন।'],
 controls: [{ id: 'n', type: 'range', label: ['Emails per month', 'মাসে কয়টি email'], min: 1, max: 12, step: 1, value: 10 }, { id: 'useful', type: 'range', label: ['Useful, not selling', 'কতটা কাজের কথা, বিক্রির কথা নয়'], min: 0, max: 100, step: 10, value: 0, unit: '%' }, { id: 'group', type: 'check', label: ['Send each group only its topic', 'প্রতি দলকে শুধু তাদের পছন্দের বিষয় পাঠান'], value: false }],
 ...(() => {
 const run = v => {
  let list = 2000, orders = 0; const lists = [list], useful = v.useful / 100;
  for (let m = 0; m < 3; m++) {
   let pull = 0; for (let i = 0; i < v.n; i++) pull += 0.012 * 0.8 ** i;
   orders += list * pull * (1 - useful * 0.75) * (v.group ? 1.35 : 1) * (1 + useful * 0.35);
   list *= 1 - Math.min(0.6, 0.004 * v.n ** 1.5 * (1 - useful * 0.6) * (v.group ? 0.6 : 1)); lists.push(list);
  }
  return { orders: Math.round(orders), list: Math.round(list), lists };
 };
 return { view: (v, pick) => {
  const now = run(v);
  const x = i => 70 + i * 140, y = n => 210 - n / 2000 * 160;
  return '<svg viewBox="0 0 560 260" width="100%" role="img" aria-label="' + pick(['Readers left on the list after each month', 'প্রতি মাস শেষে তালিকায় কতজন পাঠক থাকেন']) + '"><line x1="50" y1="210" x2="520" y2="210" stroke="var(--line)" stroke-width="2"/>' + now.lists.map((n, i) => '<rect x="' + (x(i) - 34) + '" y="' + y(n) + '" width="68" height="' + (210 - y(n)) + '" rx="6" fill="var(--accent)" opacity="' + (i ? 0.85 : 0.4) + '"/><text x="' + x(i) + '" y="' + (y(n) - 8) + '" text-anchor="middle" font-size="15" fill="var(--ink)">' + Math.round(n) + '</text><text x="' + x(i) + '" y="232" text-anchor="middle" font-size="14" fill="var(--ink-soft)">' + (i ? pick(['Month ', 'মাস ']) + i : pick(['Start', 'শুরু'])) + '</text>').join('') + '</svg><p><strong>' + pick(['Orders in three months: ', 'তিন মাসে মোট order: ']) + now.orders + '</strong> · ' + pick(['Readers left: ', 'পাঠক আছেন: ']) + now.list + '</p>'; },
 tasks: [
 { text: ['Get at least 250 orders in three months.', 'তিন মাসে অন্তত ২৫০টি order আনুন।'], hint: ['More emails help, but each one helps less.', 'বেশি email পাঠালে লাভ হয়, তবে প্রতিটি নতুন email-এ লাভ একটু করে কমে।'], check: v => run(v).orders >= 250 },
 { text: ['Still have at least 1,850 readers at the end.', 'শেষে যেন অন্তত ১,৮৫০ জন পাঠক থাকেন।'], hint: ['Look at what grouping does to the people who leave.', 'পাঠকদের দলে ভাগ করে পাঠালে কতজন চলে যান, দেখুন।'], check: v => run(v).list >= 1850 },
 { text: ['Keep the promise of the club: at least 40% of what you send is useful, not selling.', 'Club যে কথা দিয়েছে তা রাখুন: যা পাঠান তার অন্তত ৪০% যেন কাজের লেখা হয়, বিক্রির নয়।'], hint: ['Useful emails sell a little less now and keep readers longer.', 'কাজের email-এ এখন বিক্রি একটু কম হয়, কিন্তু পাঠক বেশি দিন থাকেন।'], check: v => v.useful >= 40 }] };
 })(), solution: { n: 5, useful: 40, group: true } },
        { id: 'attribution', type: 'code', minutes: 45, title: ['Who earned the sale?', 'বিক্রিটা কার জন্য হলো?'],
 goal: ['In a made-up shop the ads team, the email team and the search team all claim the same sale. Write three ways to share the credit and see how the story changes.', 'একটি কাল্পনিক দোকানে ads, email আর search, তিন team-ই বলছে একই বিক্রি তাদের জন্য হয়েছে। কৃতিত্ব ভাগ করার তিনটি নিয়ম লিখুন, আর দেখুন নিয়ম বদলালে গল্পও কীভাবে বদলায়।'],
 learn: ['First touch gives all the money to the first visit, last touch to the last one, linear shares it equally between all visits. A visit called direct gets credit only if there is nothing else.', 'First touch-এ সব টাকা পায় প্রথম visit, last touch-এ পায় শেষ visit, আর linear-এ সব visit সমান ভাগ পায়। Direct visit কৃতিত্ব পায় শুধু তখনই, যখন আর কিছু নেই।'],
 after: ['No rule is the truth: each is a point of view. Decide the rule before you see the numbers, and test big decisions by switching a channel off.', 'কোনো নিয়মই পুরো সত্যি বলে না, প্রতিটি এক দিক থেকে দেখায়। তাই সংখ্যা দেখার আগেই নিয়ম ঠিক করুন। আর বড় সিদ্ধান্তের আগে একটি channel কিছুদিন বন্ধ রেখে দেখুন।'],
 fn: 'credit', starter: `// buyers: [{ visits: ['ads', 'email', ...] in time order, taka }]
// rule: 'first' | 'last' | 'linear'
// Return { channel: taka }, rounded to whole taka. Leave out channels that get 0.
function credit(buyers, rule) {
  return {};
}`,
 solution: `function credit(buyers, rule) {
  const out = {};
  for (const { visits, taka } of buyers) {
    const real = visits.filter(v => v !== 'direct');
    const use = real.length ? real : ['direct'];
    const share = rule === 'first' ? [use[0]] : rule === 'last' ? [use[use.length - 1]] : use;
    for (const c of share) out[c] = (out[c] || 0) + taka / share.length;
  }
  for (const c of Object.keys(out)) { out[c] = Math.round(out[c]); if (!out[c]) delete out[c]; }
  return out;
}`,
 tests: [
 { args: [[{ visits: ['ads', 'email', 'search'], taka: 900 }], 'first'], want: { ads: 900 }, label: ['First touch: ads win', 'First touch: ads সবচেয়ে বেশি পায়'] },
 { args: [[{ visits: ['ads', 'email', 'search'], taka: 900 }], 'last'], want: { search: 900 }, label: ['Last touch: search wins', 'Last touch: search সবচেয়ে বেশি পায়'] },
 { args: [[{ visits: ['ads', 'email', 'search'], taka: 900 }], 'linear'], want: { ads: 300, email: 300, search: 300 }, label: ['Linear: everyone shares', 'Linear: সবাই ভাগ পায়'] },
 { args: [[{ visits: ['ads', 'direct', 'direct'], taka: 500 }, { visits: ['direct'], taka: 200 }], 'last'], want: { ads: 500, direct: 200 }, label: ['Direct counts only when it is alone', 'Direct গোনা হয় শুধু একা থাকলে'] },
 { args: [[{ visits: ['email', 'ads', 'email'], taka: 300 }, { visits: ['ads'], taka: 100 }], 'linear'], want: { email: 200, ads: 200 }, label: ['Two emails get two shares', 'দুটি email হলে দুই ভাগ পায়'] }] },
        { id: 'customer-value', type: 'code', minutes: 45, title: ['The cheap customer who costs more', 'কম খরচে আসা customer, যিনি শেষে দামি পড়েন'],
 goal: ['A made-up tea shop wants to put all its money into the channel with the cheapest customers. Check value and payback time before it does.', 'একটি কাল্পনিক চায়ের দোকান সব টাকা সেই channel-এ দিতে চায়, যেখানে সবচেয়ে কম খরচে customer আসেন। তার আগে দেখুন একজন customer থেকে মোট কত লাভ হয়, আর টাকা উঠতে কত দিন লাগে।'],
 learn: ['Each month a share of customers stays. Profit in month m = orders × profit per order × (stay share to the power m), starting with m = 0. Add months until the sum covers the cost of winning the customer.', 'প্রতি মাসে কিছু customer থেকে যান, বাকিরা চলে যান। m নম্বর মাসের লাভ = order × প্রতি order-এ লাভ × (যত ভাগ থাকেন, m বার গুণ), শুরু m = 0 থেকে। যত দিন না customer আনার খরচ ওঠে, মাসগুলো যোগ করতে থাকুন।'],
 after: ['A channel with dearer customers can win because they stay. Compare value, payback and how much money you really have, together.', 'বেশি খরচে customer আসেন এমন channel-ও ভালো হতে পারে, কারণ তাঁরা থেকে যান। তিনটি জিনিস একসঙ্গে দেখুন: মোট লাভ, টাকা উঠতে কত দিন, আর হাতে কত টাকা আছে।'],
 fn: 'judge', starter: `// channels: [{ name, spent, customers, orders: per month, profit: per order, stay: 0 to 1 }]
// months: how long we look, maxPayback: longest payback the shop can survive
// Return { rows: [{ name, cost, value, payback }], best: name or null }
//  cost    = spent / customers, whole taka
//  value   = profit of one customer over all months, whole taka
//  payback = months needed until the unrounded profit covers the unrounded cost, or null
//  best    = largest value - cost (rounded numbers) among channels with payback <= maxPayback
function judge(channels, months, maxPayback) {
  return { rows: [], best: null };
}`,
 solution: `function judge(channels, months, maxPayback) {
  const rows = channels.map(c => {
    const cost = c.spent / c.customers;
    let sum = 0, payback = null;
    for (let m = 0; m < months; m++) {
      sum += c.orders * c.profit * c.stay ** m;
      if (payback === null && sum >= cost - 1e-9) payback = m + 1;
    }
    return { name: c.name, cost: Math.round(cost), value: Math.round(sum), payback };
  });
  const ok = rows.filter(r => r.payback !== null && r.payback <= maxPayback);
  return { rows, best: ok.length ? ok.reduce((a, b) => b.value - b.cost > a.value - a.cost ? b : a).name : null };
}`,
 tests: [
 { args: [[{ name: 'ads', spent: 10000, customers: 100, orders: 2, profit: 40, stay: 0.5 }], 3, 3], want: { rows: [{ name: 'ads', cost: 100, value: 140, payback: 2 }], best: 'ads' }, label: ['80 + 40 + 20 taka: the money is back in month 2', '৮০ + ৪০ + ২০ টাকা: দ্বিতীয় মাসে টাকা উঠে যায়'] },
 { args: [[{ name: 'coupon', spent: 4000, customers: 100, orders: 1, profit: 50, stay: 0 }, { name: 'friends', spent: 9000, customers: 50, orders: 2, profit: 50, stay: 0.9 }], 3, 3], want: { rows: [{ name: 'coupon', cost: 40, value: 50, payback: 1 }, { name: 'friends', cost: 180, value: 271, payback: 2 }], best: 'friends' }, label: ['Coupon customers are cheap and never return', 'Coupon-এ আসা customer-দের আনতে খরচ কম, কিন্তু তাঁরা আর ফেরেন না'] },
 { args: [[{ name: 'tv', spent: 100000, customers: 100, orders: 1, profit: 100, stay: 1 }, { name: 'post', spent: 1000, customers: 20, orders: 1, profit: 60, stay: 0.5 }], 12, 6], want: { rows: [{ name: 'tv', cost: 1000, value: 1200, payback: 10 }, { name: 'post', cost: 50, value: 120, payback: 1 }], best: 'post' }, label: ['More total value, but the shop would run out of cash', 'মোট লাভ বেশি, কিন্তু তার আগেই দোকানের টাকা ফুরিয়ে যাবে'] },
 { args: [[{ name: 'lost', spent: 9000, customers: 10, orders: 1, profit: 30, stay: 0.2 }], 6, 6], want: { rows: [{ name: 'lost', cost: 900, value: 37, payback: null }], best: null }, label: ['Never pays back: choose nothing', 'টাকা কখনোই ওঠে না: একটিও নেবেন না'] }] }
    ]
});
})();
