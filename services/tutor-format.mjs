// The fixed answer shapes. The AI fills named fields; this file orders them and adds the headings, so
// every reply has the same short, complete structure in English and Bangla.
// The AI returns a list holding only the parts it needs. An earlier version had one required field per
// part, "left empty" when unused; on 23 Dec 2026 the live model dropped the empty fields and Groq
// refused every concept answer, so no part may ever be required to be empty.
const text={type:'string'};
const object=(properties)=>({type:'object',additionalProperties:false,properties,required:Object.keys(properties)});
const CONCEPT=['what','basis','importance','theory','practice','check'];
const LESSON=['goal','steps','example','work','mistakes','check','next'];
// Honest feedback on the learner's own plan, answer or opinion.
const FEEDBACK=['wrong','cost','instead','next'];
const PARTS=['answer',...new Set([...CONCEPT,...LESSON,...FEEDBACK]),'ask','option'];
const MISTAKE=['use','where','mistake','right','why','avoid'];

const sections=parts=>({type:'array',items:object({part:{type:'string',enum:parts},text})});
export const questionSchema=(mayAsk=true)=>({name:'tutor_answer',strict:true,schema:object({kind:{type:'string',enum:['concept','lesson','feedback','answer',...(mayAsk?['ask_first']:[]),'off_topic']},sections:sections(mayAsk?PARTS:PARTS.filter(p=>!['ask','option'].includes(p)))})});
// For written work the AI first lists what it checked, so the verdict follows from the evidence. Learners do not see this list.
export const mistakeSchema=type=>({name:'tutor_mistake',strict:true,schema:object({...(type==='work'?{checked:{type:'array',items:object({requirement:text,result:{type:'string',enum:['met','style_only','wrong','missing']}})}}:{}),verdict:{type:'string',enum:VERDICTS[type]},sections:sections(MISTAKE)})});
const VERDICTS={check:['mistake'],work:['mistake','looks_right','no_real_attempt']};

const HEAD={
    en:{what:'What it is',basis:'What it is based on',importance:'Why it matters at work',theory:'In theory: how it works',practice:'In practice: where you use it',
        goal:'What you will be able to do',steps:'Step by step',example:'Worked example',work:'Where you use it at work',mistakes:'Mistakes to avoid',check:'Check yourself',next:'What to learn next',ask:'One question first',wrong:'What is wrong with it',cost:'What it would cost you',instead:'Do this instead',
        use:'What this idea is for',where:'Where it went wrong',mistake:'The mistake',right:'The right form',why:'Why this is right',avoid:'How to avoid it next time',missing:'Still missing from your work',
        own:'Rewrite it with your own true facts:\n\n> I [what you did yourself] with [tool or method], so that [result or number].',
        ownWhy:'It shows what you did yourself, how you did it and what changed. Use only facts you can explain if the interviewer asks more.',
        yours:'Your answer',correct:'Right answer',good:'What I checked',stronger:'What a strict reviewer would still ask for',ok:'I found no mistake against the task. I read it but did not run it, so please test it too.',unclear:'I need a real attempt before I can show the right form. Write what you can, even if it is only a few lines.',nextStep:'Your next step',
        reviewed:'The AI is not available right now, so this is the explanation written for this question.'},
    bn:{what:'এটি কী',basis:'এটি কোন ধারণার ওপর দাঁড়িয়ে',importance:'কাজে এটি কেন জরুরি',theory:'এটি কীভাবে কাজ করে',practice:'আসল কাজে কোথায় ব্যবহার করবেন',
        goal:'শেষে আপনি যা পারবেন',steps:'ধাপে ধাপে',example:'একটি উদাহরণ করে দেখানো হলো',work:'চাকরিতে এটি কোথায় লাগে',mistakes:'যেসব ভুল করবেন না',check:'নিজেকে যাচাই করুন',next:'এরপর যা শিখবেন',ask:'আগে একটি প্রশ্ন',wrong:'এতে কী ভুল আছে',cost:'এতে আপনার কী ক্ষতি হবে',instead:'এর বদলে যা করবেন',
        use:'এটি কী কাজে লাগে',where:'কোথায় ভুল হয়েছে',mistake:'ভুলটি কী',right:'ঠিকটা যেমন হবে',why:'এটি কেন ঠিক',avoid:'পরের বার এই ভুল এড়াতে যা করবেন',missing:'আপনার কাজে এখনো যা বাকি',
        own:'নিজের সত্যি কথা দিয়ে আবার লিখুন:\n\n> আমি [নিজে যা করেছেন] করেছি, [যে টুল বা পদ্ধতি] দিয়ে। তাতে [ফল বা সংখ্যা] হয়েছে।',
        ownWhy:'এতে বোঝা যায় আপনি নিজে কী করেছেন, কীভাবে করেছেন আর তাতে কী বদলেছে। শুধু এমন কথা লিখুন, যা নিয়ে কেউ আরও প্রশ্ন করলে বুঝিয়ে বলতে পারবেন।',
        yours:'আপনার উত্তর',correct:'সঠিক উত্তর',good:'আমি যা যা দেখেছি',stronger:'কড়া একজন পরীক্ষক তবু যা চাইতেন',ok:'কাজটিতে যা চাওয়া হয়েছে, তার সঙ্গে মিলিয়ে কোনো ভুল পাইনি। আমি শুধু পড়েছি, চালিয়ে দেখিনি। তাই নিজেও চালিয়ে দেখুন।',unclear:'ঠিকটা দেখানোর আগে আপনার নিজের একটি চেষ্টা দরকার। যতটুকু পারেন লিখুন, কয়েক লাইন হলেও চলবে।',nextStep:'এরপর আপনি যা করবেন',
        reviewed:'AI এখন উত্তর দিতে পারছে না। তাই এই প্রশ্নের জন্য আগে থেকে লেখা ব্যাখ্যাটি দেখানো হলো।'}
};
const exact=(value,names)=>value&&typeof value==='object'&&!Array.isArray(value)&&Object.keys(value).sort().join()===[...names].sort().join();
// In three live rounds on 23 Dec 2026 the model gave a "1-2% keyword density" rule, whatever the instructions
// said. Search engines publish no such number, so that sentence is replaced.
const noKeywordQuota=s=>s.replace(/[^.।!?\n]*[^.।!?\n]*/g,line=>/[\d০-৯]\s*[%٪]/.test(line)&&/(density|ঘনত্ব|(keyword|কীওয়ার্ড|কীওয়ার্ড)[^.।]*(use|keep|repeat|ব্যবহার|রাখ|বজায়|বজায়))/i.test(line)&&!/CTR|click|ক্লিক/i.test(line)
    ?(/[\u0980-\u09FF]/.test(line)?' পাঠকের জন্য স্বাভাবিকভাবে লিখুন; কীওয়ার্ড কত শতাংশ হবে, গুগলের এমন কোনো নিয়ম নেই':' Write naturally for the reader; Google has no target percentage for keywords'):line);
// Puts every fenced block on its own lines; the smaller model sometimes starts or ends one inside a sentence.
const ownLines=s=>noKeywordQuota(s).replace(/。/g,'।').replace(/[ \t]*```([\w+#-]*)[ \t]*\n([\s\S]*?)\n?[ \t]*```[ \t]*/g,'\n\n```$1\n$2\n```\n\n').replace(/\n{3,}(?=```)|(?<=```)\n{3,}/g,'\n\n').trim();
// Turns the list into {part:text}, with '' for parts that were not sent. Null if the list is malformed.
function readSections(list,parts,limit=parts.length*2){
    if(!Array.isArray(list)||list.length>limit||!list.every(s=>exact(s,['part','text'])&&parts.includes(s.part)&&typeof s.text==='string'))return null;
    return Object.fromEntries(parts.map(k=>[k,list.filter(s=>s.part===k).map(s=>LISTS.includes(k)?listLines(ownLines(s.text)):ownLines(s.text)).filter(Boolean).join(LISTS.includes(k)?'\n':'\n\n')]));
}
const block=(title,body)=>`### ${title}\n\n${body.trim()}`;
// An option such as "std::vector<int>& v" is shown as code; a sentence is shown as text.
const option=value=>/[;{}()<>=&]|::/.test(value)&&!value.includes('`')&&!value.includes('\n')?'`'+value+'`':value;

// `prose` is what the AI wrote (used for the leak and language checks). `reply` is what the learner sees.
const NEEDED={concept:['what','importance','practice'],lesson:['goal','steps','check'],feedback:['wrong','instead']};
const ORDER={concept:CONCEPT,lesson:LESSON,feedback:FEEDBACK};
const LISTS=['steps','mistakes','wrong','instead'];
// The model often writes a whole list in one line, or numbers it in Bangla digits. Put each item on its own line.
export function listLines(s){
    if(s.includes('```'))return s;
    const digits=t=>t.replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d));
    let out=s.replace(/^(\*\*)?([০-৯]+)[.।)]\s*/gm,(_,b,n)=>digits(n)+'. '+(b||'')).replace(/^\*\*(\d+)[.)]\s*/gm,'$1. **').replace(/(\S)[ \t]+-[ \t]+(?=\*\*)/g,(all,c,at,whole)=>/^\s*- /.test(whole)?c+'\n- ':all);
    // Only a run that really counts 1, 2, 3 is split, so "use 3. Then" stays as it is.
    for(let n=2;/^\s*1\. /.test(out)&&n<=8;n++){
        const mark=new RegExp(`(\\S)[ \\t]+(?:${n}|${String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d])})[.।)][ \\t]+`);
        if(new RegExp(`^${n}\\. `,'m').test(out))continue;
        if(!mark.test(out))break;
        out=out.replace(mark,`$1\n${n}. `);
    }
    return out;
}
export function readQuestionAnswer(value,mayAsk=true){
    if(!exact(value,['kind','sections']))return null;
    // Options are separate lines of the same part, so take them out before the parts are joined.
    const list=Array.isArray(value.sections)?value.sections:null;
    const options=(list||[]).filter(s=>s?.part==='option'&&typeof s.text==='string').map(s=>s.text.trim().replace(/\s+/g,' ')).filter(o=>o&&o.length<=120).slice(0,4);
    const part=list&&list.length<=24&&readSections(list.filter(s=>s?.part!=='option'),PARTS,24);
    if(!part)return null;
    if(value.kind==='off_topic')return {kind:'off_topic'};
    if(value.kind==='ask_first'&&mayAsk&&part.ask)return {kind:'ask_first',options:options.length>1?options:[],prose:part.ask,reply:l=>[block(HEAD[l].ask,part.ask),...(options.length>1?[options.map(o=>'- '+o).join('\n')]:[])].join('\n\n')};
    const order=ORDER[value.kind]||CONCEPT,filled=order.filter(k=>part[k]);
    if(NEEDED[value.kind]?.every(k=>part[k]))
        return {kind:value.kind,prose:filled.map(k=>part[k]).join('\n\n'),reply:language=>filled.map(k=>block(HEAD[language][k],part[k])).join('\n\n')};
    const prose=part.answer||filled.map(k=>part[k]).join('\n\n');
    if(!prose||!['answer','concept','lesson','feedback'].includes(value.kind))return null;
    return {kind:'answer',prose,reply:l=>part.answer&&part.check?prose+'\n\n'+block(HEAD[l].check,part.check):prose};
}
// True when the tutor's last message was its own question, so that it must answer now.
export const askedLast=history=>{const last=history.at(-1);return last?.role==='assistant'&&[HEAD.en.ask,HEAD.bn.ask].some(h=>last.content.startsWith('### '+h));};
export function readMistakeAnswer(value,attempt){
    const work=attempt.type==='work';
    const part=exact(value,[...(work?['checked']:[]),'verdict','sections'])&&VERDICTS[attempt.type].includes(value.verdict)&&readSections(value.sections,MISTAKE);
    if(!part)return null;
    if(value.verdict==='no_real_attempt'){
        // Without an attempt no code is shown: on 23 Dec 2026 a live "first step" held the whole solution.
        const step=part.avoid.replace(/(```|~~~)[\s\S]*?(?:\1|$)/g,'').replace(/\n{3,}/g,'\n\n').trim().replace(/[:：]$/,'.');
        return step?{kind:'mistake',prose:step,reply:l=>HEAD[l].unclear+'\n\n'+block(HEAD[l].nextStep,step)}:null;
    }
    // Work whose only findings are about style is correct work, whatever verdict the AI gave it.
    if(work&&value.verdict==='mistake'&&Array.isArray(value.checked)&&value.checked.length&&value.checked.every(c=>['met','style_only'].includes(c?.result)))return part.avoid?{kind:'mistake',prose:part.avoid,reply:l=>HEAD[l].ok+'\n\n'+block(HEAD[l].stronger,part.avoid)}:null;
    if(value.verdict==='looks_right')return part.where&&part.avoid?{kind:'mistake',prose:part.where+'\n\n'+part.avoid,reply:l=>[HEAD[l].ok,block(HEAD[l].good,part.where),block(HEAD[l].stronger,part.avoid)].join('\n\n')}:null;
    if(!MISTAKE.every(k=>part[k]))return null;
    // About the learner's own life the AI must leave blanks. On 23 Dec 2026 it invented experience instead,
    // which a learner might repeat in an interview, so a sentence without a blank is replaced, together with its explanation.
    const invented=attempt.personal&&!/\[[^\]\n]{3,}\]/.test(part.right);
    const body=(k,l)=>invented&&k==='right'?HEAD[l].own:invented&&k==='why'?HEAD[l].ownWhy:part[k];
    const missing=work&&Array.isArray(value.checked)?value.checked.filter(c=>c?.result==='missing'&&typeof c.requirement==='string'&&c.requirement.trim()).slice(0,6).map(c=>'- '+c.requirement.trim().replace(/\s+/g,' ').slice(0,200)):[];
    return {kind:'mistake',prose:MISTAKE.map(k=>part[k]).join('\n\n'),reply:l=>[...(work?[]:[verdict(attempt,l)]),...MISTAKE.map(k=>block(HEAD[l][k],body(k,l))),...(missing.length?[block(HEAD[l].missing,missing.join('\n'))]:[])].join('\n\n')};
}
// Both answers come from the question bank, never from the AI.
const verdict=(attempt,l)=>`- **${HEAD[l].yours}:** ${option(attempt.chosen[l])}\n- **${HEAD[l].correct}:** ${option(attempt.correct[l])}`;
export function reviewedMistake(attempt,l){return [HEAD[l].reviewed,verdict(attempt,l),block(HEAD[l].why,attempt.explanation[l])].join('\n\n');}

const PRECISE=`Be precise: name the exact line, value, rule or word that matters, and use real numbers instead of "some" or "properly". Each sentence must add a fact the learner needs; never say the same thing in two parts. Trace code before you state its result. Code examples must be correct, complete enough to read alone and at most 8 lines, in a fenced block that names its language. When you write about the learner's task or lesson, copy column, function and file names exactly as they are given there; never make one up. Every statement must be true as written: before sending, re-check each definition, order of steps, inequality and use of "always" or "never", and remove or correct any that has an exception. If you are not sure, say what to check instead of guessing. Never present a rule of thumb, an invented figure or a popular myth as an official rule, and never promise a result, a rank or a job. Say that example figures are made up.`;
// Worked examples show the AI the expected precision, and natural Bangla wording, better than rules do.
const CONCEPT_EXAMPLE={
    en:[['what','A **checksum** is a short number calculated from data, used to notice when that data has changed.'],['basis','It is built on one rule: the same data always gives the same number.'],['importance','Download tools compare checksums. Without one, a file damaged on the way would still install and crash later.'],['theory','The sender calculates the number and sends it too. The receiver calculates it again and compares the two. The usual mistake is to think it proves who sent the file; it only shows that something changed.'],['practice','An app downloads the bytes 3, 5, 9 with checksum 3 + 5 + 9 = 17. If the 5 arrives as 6, the sum is 18, not 17, so the app downloads the file again.'],['check','A file has bytes 2, 2, 6 and arrives as 2, 6, 2. Does this checksum notice the change, and why?']],
    bn:[['what','**Checksum** হলো ডেটা থেকে হিসাব করা একটি ছোট সংখ্যা, যা দিয়ে বোঝা যায় ডেটা বদলে গেছে কি না।'],['basis','এর নিয়ম একটাই: একই ডেটা থেকে সব সময় একই সংখ্যা আসে।'],['importance','ফাইল ডাউনলোডের সময় checksum মিলিয়ে দেখা হয়। এটি না থাকলে পথে নষ্ট হওয়া ফাইলও install হয়ে যেত, পরে অ্যাপ crash করত।'],['theory','যে পাঠায়, সে সংখ্যাটি হিসাব করে ফাইলের সঙ্গে পাঠায়। যে পায়, সে আবার হিসাব করে দুটি মিলিয়ে দেখে। নতুনরা প্রায়ই ভাবে এতে প্রেরকের পরিচয় প্রমাণ হয়; আসলে শুধু বোঝা যায় কিছু বদলেছে কি না।'],['practice','একটি অ্যাপ 3, 5, 9 বাইট ডাউনলোড করল, checksum 3 + 5 + 9 = 17। যদি 5-এর জায়গায় 6 আসে, যোগফল হয় 18। 17-এর সঙ্গে মিলল না, তাই অ্যাপ ফাইলটি আবার ডাউনলোড করে।'],['check','একটি ফাইলের বাইট 2, 2, 6, কিন্তু পৌঁছাল 2, 6, 2 হয়ে। এই checksum কি বদলটি ধরতে পারবে? কেন?']]
};
const MISTAKE_EXAMPLE={
    en:[['use','`%` gives the remainder of a division, for example to check whether an order number is even.'],['where','`3` is how many times 5 fits into 17. The question asks for `17 % 5`, which is what is left over.'],['mistake','It looks like you read `%` as `/`. The two give different numbers, so an even/odd check would fail.'],['right','`17 % 5` is `2`, and `17 / 5` is `3`.'],['why','5 × 3 = 15, and 17 − 15 = 2. So 2 is left over.'],['avoid','Multiply back: quotient × 5 + remainder must give 17. Here 3 × 5 + 2 = 17.']],
    bn:[['use','ভাগ করার পর কত বাকি থাকে, `%` সেটি দেয়। যেমন অর্ডার নম্বর জোড় কি না দেখতে এটি লাগে।'],['where','১৭-এর মধ্যে ৫ মোট `3` বার যায়। কিন্তু প্রশ্নে `17 % 5` চাওয়া হয়েছে, মানে কত বাকি থাকে।'],['mistake','মনে হচ্ছে আপনি `%`-কে `/` ভেবেছেন। দুটির ফল আলাদা, তাই জোড়-বিজোড় পরীক্ষাও ভুল হবে।'],['right','`17 % 5` হলো `2`, আর `17 / 5` হলো `3`।'],['why','5 × 3 = 15, আর 17 − 15 = 2। তাই বাকি থাকে 2।'],['avoid','উল্টো করে মিলিয়ে দেখুন: ভাগফল × 5 + বাকি = 17 হতে হবে। এখানে 3 × 5 + 2 = 17।']]
};
const example=(head,list,language)=>JSON.stringify({...head,sections:list[language].map(([part,text])=>({part,text}))});
const BANGLA='Bangla style: short everyday sentences, the way a friendly teacher in Bangladesh speaks. Address the learner as আপনি. Keep common technical words in English or in their usual Bangla spelling (loop, function, array, লুপ, ফাংশন); never invent literal translations of them. "যতক্ষণ না" means until: for something that continues while a condition holds, write "যতক্ষণ শর্তটি সত্য থাকে, ততক্ষণ".';
const style=language=>PRECISE+(language==='bn'?'\n'+BANGLA:'');
const HONEST='Be honest, not flattering. Never write praise such as "great question", "good job" or "well done". When the learner shows an answer of their own, say first exactly what is wrong, weak or missing in it, then how to fix it. If it is right, say so in a few words and give the next harder thing.';
export function questionRules(language,mayAsk=true){
    return `Choose kind, then send only the parts that kind needs. Never send an empty part.
- "concept": the learner asks what ONE idea is, asks to be taught one idea, or says they do not understand it. Send these parts in this order: what (a plain definition), basis (the simpler idea it is built on, and how), importance (what real work uses it for in the field the learner asks about, and one concrete problem that happens without it), theory (how it works, step by step, with the rule beginners most often get wrong), practice (one real product or job task, then one tiny example of it and its result; do not reuse the example of the supplied lesson), check (one short question that shows whether they understood; do not answer it).
- "lesson": the learner asks to be taught a whole topic, lesson, module or part ("teach me this lesson", "explain this topic from the start", "how do I learn X"). Send these parts in this order: goal (what they will be able to do, and what they must know first), steps (a numbered list of 3 to 6 steps from easy to hard, each on its own line; each step has a bold name, the idea in one or two sentences and a tiny example), example (one small worked example that joins the steps, with its result traced; code at most 10 lines, with every #include it needs; invent a new small task for it, never the lesson's practice exercise or one of its functions), work (who uses it in a real job, and for what), mistakes (a list of 2 or 3 common mistakes, each with its fix), check (one small task or question to try now; do not answer it), next (the one thing to learn after this). Teach the supplied material when they say "this lesson", "this module" or "this part".
- "feedback": the learner shows their own plan, idea, goal or opinion and wants to know if it is good. Send these parts in this order: wrong (a list of the real gaps, most serious first), cost (what happens in real work or in a job search if they go on like this), instead (three to five numbered steps, each with a bold name, a realistic amount of time and something finished to show), next (the first thing to do today). If it is already good, say in wrong what is still missing for a professional.
- "answer": any other study question, including a follow-up and questions that ask when, which, how to, the difference, or why something happens. Send answer: the direct reply in the first sentence, then the reason, then a tiny example only if it helps. When there are three or more points, write them as a short list, each with a bold name of two to four words; never one long block of text. Compare things with a short list, one line for each difference. For broken code, name the exact faulty expression, say when it fails and show the corrected line as code. When they ask to be tested or quizzed, answer holds one new question about the supplied material and nothing else; when they then reply to it, say first whether the reply is right, wrong or incomplete, and why.
${mayAsk?`- "ask_first": only when you cannot give a useful answer without ONE missing fact, for example "fix my code" with no code, "is this right?" with nothing shown, or "what should I learn", "where do I start" or "make me a plan" when neither the message nor the history says what they already know or how much time they have. Send ask (one short question, and in a few words why you need it) and two to four option parts (short answers the learner can press, each a real fact about them or their problem, written as the learner would say it: "It does not compile", "It prints a wrong value", "I am a complete beginner"; never "Here is my code"). When code is missing, ask them to paste it and say what goes wrong. If the supplied lesson, module or lab already tells you what they mean, or a normal answer would help most learners, do not ask: teach.
`:`- Your previous message was a question to the learner and this message is their reply to it. Now answer their ORIGINAL question fully, using that reply. Do not ask for anything else.
`}- "off_topic": the message is not about learning, this lesson, or a computing, data, AI, security, networking, hardware, design, video, marketing or product topic or career. A question about one of those fields is a study question, even if it is not part of this lesson. Send an empty sections list.
Length: precise, not long and not thin. One to three short sentences per part, code extra. About 60 to 120 words for "answer", about 170 to 240 words in total for "concept" and "feedback" and about 280 to 420 words in total for "lesson". No greeting, no repeated question, no closing offer. Do not write headings; SkillBridge adds them.
${HONEST}
${style(language)}
Example of the expected precision, for "What is a checksum?": ${example({kind:'concept'},CONCEPT_EXAMPLE,language)}`;
}
// Products that no longer exist, which the live model still taught as current (Google Optimize, 23 Dec 2026).
const RETIRED=/google optimize|গুগল (?:optimize|অপটিমাইজ)|universal analytics|create[- ]react[- ]app|\binvision\b|\bprotractor\b/i,ENDED=/retired|discontinued|shut ?down|deprecated|no longer|replaced|instead of|বন্ধ|আর নেই|বদলে|পুরোনো/i;
export const teachesRetired=(text,asked)=>text.split(/\n|(?<=[.।!?])\s/).some(line=>RETIRED.test(line)&&!ENDED.test(line))&&!RETIRED.test(asked);
// An English reply may name a Bangla word, but not run on in Bangla.
export const mixesBangla=(text,language,asked)=>language==='en'&&/[\u0980-\u09ff]+(?:\s+[\u0980-\u09ff]+){2}/.test(text)&&!/[\u0980-\u09ff]/.test(asked);
// Sent after the question, because the live model followed the last rules it read best (23 Dec 2026).
export const FINAL_CHECK=`Before you send, check your reply:
- Delete every percentage, score, threshold or "at least N" that is a rule of thumb. SEO, design, marketing and hiring have no such official numbers. Mark an example figure as made up.
- Correct every "always" and "never" that has an exception. In C++, if (x = 5) is true but if (x = 0) is false, so "= is always true" is wrong.
- Trace each code example once more, show its result, and include every header it uses. At most 10 lines of code.
- Put every step, gap or mistake on its own line.
- Do not recommend retired tools: Create React App (use Vite), Google Optimize, Universal Analytics, InVision, Atom, Protractor. Name a menu, setting or web address only when the supplied material names it or you are sure it exists.
- An A/B test ends when the number of visitors fixed before the start is reached, not after a few days.
- No praise and no promise of a result, a rank or a job.`;
// Only the phrase of the reply language is sent: with both, an English reply once began in Bangla.
const THOUGHT={en:'It looks like you thought',bn:'মনে হচ্ছে আপনি ভেবেছেন'};
export function mistakeRules(type,language,unknown=false){
    const check=type==='check';
    return `The learner has already made an attempt, so now explain the mistake fully and show the right form. A mistake needs these six parts, in this order: use (what this idea is for, one sentence with a real task), where (${unknown?'the exact word or fact in the question that decides it; the learner chose nothing, so never say that a choice was wrong':check?'the exact step, value or word at which the chosen option stops being true':"the exact place it went wrong in THIS learner's work; quote it"}), mistake (${unknown?'the one idea the learner is missing, in plain words, and what goes wrong in real work without it; never guess what they thought':check?'the wrong belief that most likely made the learner pick that option, and why it is false; the learner only picked an option and wrote no code':'the wrong idea behind it, and what it causes'}; ${unknown?'they said honestly that they do not know':check?`start with "${THOUGHT[language]}"`:'say "it looks like" because you cannot read minds'}), right (the right form: ${check?'start with the correct value or statement itself; add code only if the question asks how code should be written':'the corrected line or lines, in a code block when it is code'}), why (why that is right, traced step by step with the real values), avoid (one or two checks for this exact type of question that take a few seconds, such as a value to try).
Length: one to three short sentences per part, code extra, about 150 to 230 words in total. No greeting, no praise, no closing offer. Do not write headings; SkillBridge adds them. Never send an empty part.
${style(language)}
${check?`The supplied correct answer and explanation are reviewed and final: agree with them. SkillBridge already shows both options above your text, so do not write "you chose" or "the correct answer is"; explain the difference between them. Code in the question was given by the question, not written by the learner. Do not discuss other questions of this check.
Example of the expected precision, for "What is 17 % 5?" with the chosen option 3 and the correct option 2: ${example({verdict:'mistake'},MISTAKE_EXAMPLE,language)}`:`First fill checked: one entry for each step and deliverable of the supplied task, including the ones the learner has not started, in a few words of the reply language, after testing the learner's work by hand with the task's own example values, especially boundary values. Judge only what the task asks for. Use "style_only" for spacing, labels or separators in printed output, layout, names and missing #include lines: for example, results printed as 30 instead of 3 0 are correct results, so that is "style_only", never "wrong". A value, trace or note the learner wrote counts as part of the work.
Then choose the verdict from that list:
- "no_real_attempt": the work is blank, random, only the task text, or only a request for the answer. Send only avoid: one small first step in words, without any code and without the solution.
- "mistake": at least one entry is "wrong" or "missing". Send all six parts about the most important one only; wrong comes before missing. In right show only the corrected part (at most about 15 lines), never a full rewrite and never the missing parts. SkillBridge lists the missing entries under your text, so do not repeat them.
- "looks_right": every entry is "met" or "style_only". Send only two parts: where (what you checked, with the values you traced) and avoid (the most important weakness a strict reviewer would still name: an untested edge case, a poor name, a slow step, a missing explanation). Never invent a mistake and never praise.
For writing about the learner's own life (introductions, STAR stories, CVs, portfolios), improve one of THEIR sentences and put a blank in square brackets wherever a fact is missing. You do not know what they did, so every new detail must be a blank. For "Action: we worked hard", right is: "Action: I [the part you did yourself] using [tool or method], and tested it by [how you checked]."; "Action: I fixed a slow query" would be invented and wrong.
You did not run the code; never say you did.`}`;
}
