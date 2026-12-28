// Keeps the AI limit for learning. Small talk and clearly unrelated requests are answered here, without
// an AI call. The rules are strict on purpose: when unsure, the question goes to the AI, which is also
// told to stay on study topics.
const clean=text=>String(text).normalize('NFKC').toLowerCase().replace(/[’`]/g,"'").replace(/[^\p{L}\p{M}\p{N}'+#&<>=;(){}\s]/gu,' ').replace(/\s+/g,' ').trim();

const PHRASES=[
    // English
    "(?:hi+|hello+|hey+|hlw|helo|yo|greetings)","assala?mu?\\s?(?:o\\s|u\\s)?alaikum","salam","good (?:morning|afternoon|evening|night|day)",
    "how(?:'s| is| are|re|r)?(?: you| u| ya)?(?: all)?(?: doing| going| feeling)?(?: today| now)?","how(?:'s| is) (?:it going|life|everything|your day)(?: going)?","what'?s up","whats up","sup","wassup",
    "(?:i'?m|i am|im|we are)(?: also| doing| feeling| very| so| quite)* (?:fine|good|ok|okay|great|well|happy|bored|tired)","(?:and|what about|how about) (?:you|u)",
    "(?:thanks?|thank (?:you|u)|thx|tnx|ty)(?: (?:so|very) much| a lot)?","(?:good)?bye+","see (?:you|u|ya)(?: later| soon| tomorrow)?","nice to meet (?:you|u)","have a (?:nice|good|great) day","welcome",
    "who (?:are|r) (?:you|u)","who (?:made|created|built) (?:you|u)","what(?:'s| is) your name","my name is \\p{L}+","are you (?:a )?(?:human|real|robot|bot|ai|chatgpt|gpt)","how old are you","where are you from","do you (?:love|like) me","i (?:love|like|miss|hate) (?:you|u)","you are (?:nice|cute|smart|great|good|awesome|the best|amazing)",
    // Bangla typed in English letters
    "k[ei]mon (?:acho|achen|asen|aso|achis|asis)","ki (?:khobor|obostha|koro|korcho|korchen)","kemon cholche","(?:ami|amio) (?:bhalo|valo|vhalo)(?: achi| asi)?","(?:bhalo|valo|vhalo) (?:achi|asi)","(?:tumi|apni) (?:ke|k)","tomar nam ki","apnar nam ki","dhonn?obad","shu(?:v|bh)o (?:sokal|ratri)",
    // Bangla
    "হ্যালো","হাই","হেই","আসসালামু আলাইকুম","সালাম","নমস্কার","শুভ (?:সকাল|রাত্রি|সন্ধ্যা|অপরাহ্ন)","কেমন (?:আছ|আছো|আছেন|আছিস)","কেমন চলছে","কী খবর","কি খবর","কী অবস্থা","কি অবস্থা","(?:আমি|আমিও)?\\s?(?:ভালো|ভাল) আছি","তুমি কে","আপনি কে","তোমার নাম (?:কী|কি)","আপনার নাম (?:কী|কি)","ধন্যবাদ","অনেক ধন্যবাদ","বিদায়","আমি তোমাকে ভালোবাসি","কী করছ(?:ো|েন)?","কি করছ(?:ো|েন)?"
];
const FILLER=/(?<![\p{L}\p{M}\p{N}])(?:ok|okay|so|well|bro|brother|sir|madam|mam|dear|friend|buddy|bot|ai|tutor|teacher|there|please|plz|very|much|and|you|today|now|too|also|vai|bhai|vaia|bhaiya|apu|ভাই|আপু|স্যার|আজ|আজকে|ও|তো|আপনি|তুমি)(?![\p{L}\p{M}\p{N}])/gu;
const phrase=new RegExp(`(?<![\\p{L}\\p{M}\\p{N}])(?:${PHRASES.sort((a,b)=>b.length-a.length).join('|')})(?![\\p{L}\\p{M}\\p{N}])`,'gu');
function smallTalk(q){
    if(q.length>160)return false;
    const rest=q.replace(phrase,' ');
    return rest!==q&&!rest.replace(FILLER,' ').trim();
}

// Whole requests that have nothing to do with studying. Ignored if the message mentions study or code.
const STUDY=/c\+\+|[#&<>=;(){}]|\b(?:code|coding|program\w*|function|class|array|vector|loop|string|variable|pointer|reference|sql|query|database|table|git|linux|http|api|java|python|algorithm|data|test|debug\w*|error|bug|compile\w*|lesson|exercise|practice|question|answer|exam|interview|career|job|project|learn|study|syllabus|example|explain|app|software|website|print|input|output|course|skill\w*|lab|security|cyber\w*|hack\w*|pentest\w*|ctf|phishing|malware|network\w*|router|cloud|docker|devops|server|machine learning|ai model|llm|prompt\w*|rag|automation|automate|n8n|chatbot|design\w*|logo|poster|figma|ux|ui|typography|colou?r\w*|video|edit\w*|footage|premiere|capcut|animation|motion|marketing|seo|ads?|campaign|brand\w*|audience|unity|godot|game dev\w*|blockchain|robot\w*|arduino|iot|sensor|product manage\w*|backlog)\b|কোড|প্রোগ্রাম|ফাংশন|পাঠ|অনুশীলন|প্রশ্ন|উদাহরণ|চাকরি|ক্যারিয়ার|শিখ|পড়|নিরাপত্তা|সিকিউরিটি|হ্যাকিং|নেটওয়ার্ক|ডিজাইন|লোগো|পোস্টার|ভিডিও|এডিটিং|মার্কেটিং|বিজ্ঞাপন|অটোমেশন|রোবট|ল্যাব/iu;
// A school or university question can hold the same words: "Who won the Battle of Plassey?", "How is weather predicted?".
const SUBJECT=/\b(?:why|war|battle|histor\w*|physics|chemi\w*|biolog\w*|scien\w*|math\w*|geograph\w*|econom\w*|grammar|tense|paragraph|essay|composition|letter format|summar\w*|poem|poet\w*|liter\w*|translat\w*|probabilit\w*|statistic\w*|average|formula|equation|temperature|heat|energy|diffusion|reaction|climate|predict\w*|forecast\w*|difference|meaning|definition|describe|univers\w*|school|college|homework|assignment)\b|কেন|যুদ্ধ|ইতিহাস|বিজ্ঞান|পদার্থ|রসায়ন|জীববিজ্ঞান|গণিত|অঙ্ক|ভূগোল|অর্থনীতি|ব্যাকরণ|রচনা|অনুচ্ছেদ|সারমর্ম|সারাংশ|ভাবসম্প্রসারণ|কবিতা|সাহিত্য|অনুবাদ|সম্ভাবনা|গড়|সূত্র|জলবায়ু|তাপমাত্রা|লিখতে|লেখার/iu;
const UNRELATED=[
    /\b(?:tell|say|give)\b.{0,12}\b(?:joke|jokes|funny story|bedtime story|love story|riddle|horoscope)\b/,/\bsing\b.{0,12}\bsong\b/,/\b(?:write|give)\b.{0,12}\b(?:love letter|love poem|song lyrics|lyrics)\b/,
    /\b(?:what'?s|what is|how'?s|how is) the weather\b(?! (?:predict|measur|form))/,/\bweather (?:today|tomorrow|now|tonight)\b/,/\bwho (?:will win|is winning)\b/,/\bwho won\b.{0,25}\b(?:match|game|ipl|bpl|cup|series|today|yesterday|last night)\b/,/\b(?:cricket|football|ipl|bpl|world cup)\b.{0,15}\b(?:score|news|today|yesterday|live)\b/,
    /\b(?:recommend|suggest)\b.{0,15}\b(?:movie|movies|song|songs|restaurant|drama|anime)\b/,/\bhow (?:do i|to|can i) (?:cook|make (?:biryani|tea|coffee|cake|pizza))\b/,/\b(?:be|are you) my (?:girlfriend|boyfriend|gf|bf|friend)\b/,/\b(?:lottery|betting|casino)\b/,
    /\b(?:joke|jokes|gan|golpo)\b.{0,10}\b(?:bolo|bolen|shonao|sonao|gao)\b/,/(?:কৌতুক|জোকস|জোক|গান|গল্প)\s*(?:বলো|বলুন|শোনাও|শোনান|গাও)\s*$/,/আবহাওয়া কেমন(?!\s*(?:হলে|হয়))/,/(?:খেলার|ম্যাচের) (?:স্কোর|ফলাফল|খবর)/,/রান্না (?:করব|করবো)/
];
// Someone in distress must never get the "study questions only" line.
const DISTRESS=/\b(?:kill(?:ing)? myself|suicid\w*|end my life|want to die|hurt(?:ing)? myself|harm(?:ing)? myself|self[- ]harm|don'?t want to live|more? jete chai|moreh? jabo|attohotta)\b|আত্মহত্যা|মরে যেতে (?:চাই|ইচ্ছা)|বাঁচতে (?:চাই না|ইচ্ছা করে না)|নিজেকে (?:শেষ|আঘাত)/iu;

export function scopeCheck(question){
    const raw=String(question).normalize('NFKC').toLowerCase().replace(/[’`]/g,"'");
    if(DISTRESS.test(raw))return 'distress';
    const q=clean(question);
    if(!q)return null;
    if(smallTalk(q))return 'off_topic';
    if(!STUDY.test(raw)&&!SUBJECT.test(raw)&&UNRELATED.some(p=>p.test(q)))return 'off_topic';
    return null;
}
const REPLIES={
    off_topic:{
        tutor:{en:'I only answer study questions. Ask me about this lesson or any other subject you are studying, a question you got wrong, or your practice work.',bn:'আমি শুধু পড়াশোনার প্রশ্নের উত্তর দিই। এই পাঠ বা পড়াশোনার অন্য যেকোনো বিষয়, আপনার ভুল হওয়া কোনো প্রশ্ন, বা আপনার অনুশীলন নিয়ে জিজ্ঞাসা করুন।'},
        career:{en:'I only answer questions about careers and learning in computing, design and digital work. Ask me what a career is like, how two careers differ, or what to learn first.',bn:'আমি শুধু কম্পিউটার, ডিজাইন ও ডিজিটাল কাজের ক্যারিয়ার আর সেগুলো শেখা নিয়ে প্রশ্নের উত্তর দিই। কোন ক্যারিয়ারে কেমন কাজ, দুটি ক্যারিয়ারের তফাত কী, বা আগে কী শিখবেন, এসব জিজ্ঞাসা করুন।'}
    },
    distress:{en:'I am sorry you are feeling this way. I am only a study tool and cannot give you the help you deserve, but a person can. Please talk to someone you trust right now, such as a family member, a friend or a doctor. If you are in danger, call your local emergency number (999 in Bangladesh).',bn:'আপনার এমন লাগছে শুনে আমার খারাপ লাগছে। আমি শুধু পড়াশোনার একটি টুল। আপনার যে সাহায্য দরকার, তা আমি দিতে পারব না, কিন্তু একজন মানুষ পারবেন। এখনই বিশ্বাস করেন এমন কারও সঙ্গে কথা বলুন, যেমন পরিবারের কেউ, বন্ধু বা ডাক্তার। বিপদে থাকলে জরুরি নম্বরে ফোন করুন (বাংলাদেশে ৯৯৯)।'}
};
export const scopeReply=(kind,language,where='tutor')=>kind==='distress'?REPLIES.distress[language]:REPLIES.off_topic[where][language];
