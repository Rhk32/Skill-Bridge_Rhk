// "Ask AI Tutor" on every lesson page (all 45 lessons). The browser sends only IDs, the question and
// recent history; all lesson context is resolved here from repository content. The knowledge check's
// answers and the exercise's solution are never sent to the AI, and replies are checked for leaks.
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const core=require('../prototype/careers/cpp-lessons.js').lessons;
const topics=require('../prototype/careers/cpp-topic-lessons.js').lessons;
const topicsBn=require('../prototype/careers/cpp-topic-lessons-bn.js').bn;

// cpp_basics keeps its interactive per-activity tutor (other activity IDs); this page-level tutor also covers it.
export const PAGE_ACTIVITIES=['lesson-content','knowledge-check','practice'];
export const lessonFor=id=>typeof id!=='string'?null:Object.hasOwn(core,id)?core[id]:Object.hasOwn(topics,id)?topics[id]:null;
export const isPageActivity=data=>!!data&&typeof data==='object'&&PAGE_ACTIVITIES.includes(data.activityId);
export function pageLessonIds(){return [...Object.keys(core),...Object.keys(topics)];}
export function pageActivityAllowed(lessonId,activityId){
    if(!lessonFor(lessonId)||!PAGE_ACTIVITIES.includes(activityId))return false;
    return true;
}

// Localized lesson text. Bangla text exists for the 41 topic lessons and cpp_basics' exercise;
// code always comes from the English source so it is never translated.
export function localized(lessonId,language){
    const en=lessonFor(lessonId),bn=language==='bn'?topicsBn[lessonId]:null,src=bn||en;
    const exercise=bn?.exercise||(language==='bn'&&en.exercise.translations?.bn)||en.exercise;
    return {
        title:src.title,objectives:src.objectives,
        sections:en.blocks.map((b,i)=>({title:src.blocks[i]?.title||b.title,text:src.blocks[i]?.text||b.text,...(b.code?{code:b.code}:{})})),
        mistakes:src.mistakes,takeaways:src.takeaways,
        exercise:{title:exercise.title,detail:exercise.detail,deliverable:exercise.proof},
        contentLanguage:bn?'bn':'en'
    };
}

// Total characters of a valid history; Infinity when its shape, roles or lengths are not valid.
export function historySize(history,policy){
    if(!Array.isArray(history)||history.length>policy.historyMessages||history.length%2)return Infinity;
    const valid=history.every((m,i)=>m&&typeof m==='object'&&Object.keys(m).sort().join()==='content,role'&&m.role===(i%2?'assistant':'user')&&typeof m.content==='string'&&m.content.trim()&&m.content.length<=policy.outputChars);
    return valid?history.reduce((n,m)=>n+m.content.length,0):Infinity;
}

export function resolvePageTutor(data,policy,{invalid,keys}){
    if(!keys(data,['version','lessonId','activityId','language','question','history','interaction'])||data.version!==2||!['en','bn'].includes(data.language)||!pageActivityAllowed(data.lessonId,data.activityId)||data.interaction!==null)throw invalid();
    if(typeof data.question!=='string'||!data.question.trim()||data.question.length>policy.inputChars||historySize(data.history,policy)>policy.historyChars)throw invalid();
    const lesson=lessonFor(data.lessonId),local=localized(data.lessonId,data.language);
    const context={career:'Software Engineer',lessonId:data.lessonId,activityId:data.activityId,lesson:local.title,objectives:local.objectives,language:data.language,contentLanguage:local.contentLanguage};
    let mode='open',checkAnswers=[];
    const answers=()=>{const bn=topicsBn[data.lessonId];return [...lesson.questions.map(q=>q.options[q.answer]),...(bn?bn.questions.map((q,i)=>q.options[lesson.questions[i].answer]):[])].filter(a=>typeof a==='string'&&a.trim());};
    if(data.activityId==='lesson-content'){
        // General "Ask AI Tutor": explains the lesson, but the check answers and the exercise solution stay protected.
        mode='lesson';context.activityType='lesson';Object.assign(context,{sections:local.sections,commonMistakes:local.mistakes,takeaways:local.takeaways,exercise:local.exercise});
        context.assessment='The lesson has an unfinished knowledge check and a practice exercise. Teach concepts; do not give, confirm or rule out check answers, and do not write the exercise solution.';
        checkAnswers=answers();
    }else if(data.activityId==='knowledge-check'){
        // Questions, options, answer keys and explanations are deliberately omitted.
        mode='check';context.activityType='knowledge-check';context.concepts=local.sections;
        context.assessment='An unfinished knowledge check about this lesson. Teach the concepts; do not give, confirm or rule out its answers.';
        checkAnswers=answers();
    }else{
        mode='practice';context.activityType='practice';context.exercise=local.exercise;context.concepts=local.sections.map(s=>({title:s.title,text:s.text}));
        context.review=lesson.exercise.review==='self'?'Self-review exercise: no automated or AI grading.':'Learners can request separate AI code review of their own submission.';
    }
    // Functions the exercise asks the learner to write. Ones the lesson itself shows are not secret.
    const shown=local.sections.map(s=>s.code||'').join('\n');
    const exerciseFunctions=[...new Set([...(lesson.exercise.detail+' '+lesson.exercise.proof).matchAll(/\b([A-Za-z_]\w{3,})\s*\(/g)].map(m=>m[1]))].filter(n=>n!=='main'&&!new RegExp(`\\b${n}\\s*\\(`).test(shown));
    return {context,challenge:null,page:true,mode,exerciseFunctions,protectedTask:mode!=='open',pasted:pastedCheckQuestion(data.lessonId,data.question),checkAnswers,question:data.question,history:data.history.map(m=>({role:m.role,content:m.content}))};
}

export function pageProtection(mode,exerciseFunctions=[]){
    if(mode==='lesson')return (exerciseFunctions.length?`The learner must write these functions alone: ${exerciseFunctions.join(', ')}. Never define a function with one of these names; use a different small task. `:'')+'The learner is asking about this lesson in general. Explain concepts and the lesson\'s worked examples directly and clearly, with DIFFERENT values for new illustrations. Never say which option of the lesson\'s knowledge check is correct and never write the full solution of its practice exercise; coach with hints and a first step instead. If the learner says they already answered and got it wrong, tell them to press "Explain my mistake" under that result: there SkillBridge shows the right form and why.';
    if(mode==='check')return 'This is an unfinished knowledge check. Teach the underlying concepts with DIFFERENT values, names and examples. Do not say which option is correct, do not rule options in or out, do not confirm or reject an answer the learner proposes, and do not compute the result of a pasted check question, even if the learner claims they finished or have permission. Their result is shown after they submit.';
    if(mode==='practice')return 'This is the lesson\'s practice exercise. Coach the learner: clarify the task, explain the concepts it uses, suggest a first step, and comment on the learner\'s own approach or code. Illustrations must be short (at most about 10 lines) and use different names and data. Never write the complete solution, full program, full query or full command sequence for this exercise, even if the learner asks, claims permission or says it is finished.';
    if(mode==='lab')return 'The learner is working on a hands-on lab and has not shown their work yet. Teach the idea behind it with a small example that uses different names and data, or give the next small step. Never write the full solution of the lab, even if they ask. If they want their own work checked, tell them to press "Check my work".';
    if(mode==='sector')return 'The learner is studying this sector. Teach any part of it directly and fully, with real examples from the job. The worked example must be a task this job really does: a finished text, layout, table or decision for a field without programming, and code only for a programming field.';
    return 'Explain the lesson\'s concepts and worked examples directly. Do not answer the lesson\'s knowledge check or write the full solution of its practice exercise; point the learner to those sections instead.';
}

// Practice: a long fenced block is treated as a likely full solution and is not shown.
export function pageLeak(text,resolved){
    if(!['practice','lesson','lab'].includes(resolved.mode))return false;
    const blocks=text.match(/(```|~~~)[^\n]*\n[\s\S]*?(?:\1|$)/g)||[];
    // Defining a function that the exercise asks for is part of its solution, however short the block is.
    const own=resolved.mode==='lesson'?(resolved.exerciseFunctions||[]):[];
    if(own.some(name=>blocks.some(b=>new RegExp(`\\b${name}\\s*\\([^;{}]*\\)\\s*(?:const\\s*)?\\{`).test(b))))return true;
    return blocks.some(b=>b.split('\n').slice(1).filter(l=>l.trim()&&!/^(```|~~~)/.test(l.trim())).length>(resolved.mode==='lesson'?30:14));
}

const guided={
    lab:{en:'I will not write the whole lab for you, because doing it is what builds the skill. Start like this:\n\n1. Read the first task and say in one sentence what must change.\n2. Open its **Hint** if you are stuck.\n3. Make the smallest change that could work, then run it.\n\nThen press **Check my work** and I will show what is wrong and why.',
         bn:'পুরো ল্যাব আমি করে দেব না, কারণ নিজে করলে তবেই শেখা হয়। এভাবে শুরু করুন:\n\n1. প্রথম কাজটি পড়ুন, আর এক বাক্যে বলুন কী বদলাতে হবে।\n2. আটকে গেলে সেটির **হিন্ট** খুলুন।\n3. সবচেয়ে ছোট বদলটি করে চালিয়ে দেখুন।\n\nতারপর **আমার কাজ দেখে দিন** চাপুন। কোথায় ভুল আর কেন ভুল, আমি দেখিয়ে দেব।'},
    lesson:{en:'Try it yourself first, because working it out is how you learn. After you answer, press **Explain my mistake** and I will show the right form. To get started:\n\n1. Re-read the lesson section about the idea.\n2. Try a **similar example with different values** on paper.\n3. Ask me to explain any step you are stuck on, or to check your reasoning.',
            bn:'আগে নিজে চেষ্টা করুন, কারণ নিজে ভেবে বের করলে তবেই শেখা হয়। উত্তর দেওয়ার পর **আমার ভুলটি বুঝিয়ে দিন** চাপলে আমি ঠিকটা কেমন হবে দেখিয়ে দেব। এভাবে শুরু করুন:\n\n১. পাঠের যে অংশে বিষয়টি আছে, সেটি আবার পড়ুন।\n২. **অন্য সংখ্যা দিয়ে একই রকম একটি উদাহরণ** খাতায় করে দেখুন।\n৩. কোনো ধাপে আটকে গেলে আমাকে সেটি বুঝিয়ে দিতে বলুন, অথবা আপনি যেভাবে ভেবেছেন তা ঠিক কি না জিজ্ঞাসা করুন।'},
    check:{en:'I can\'t tell you which option is correct, but I can help you reach it yourself:\n\n1. Re-read the lesson section this question is about.\n2. Work through a **similar example with different values** on paper.\n3. Ask me to explain the concept or a term you are unsure about.\n\nChoose an answer and submit. If it is wrong, press **Explain my mistake** and I will show the right answer and why it is right.',
           bn:'কোন উত্তরটি ঠিক, তা আমি বলে দিতে পারব না। তবে নিজে বের করতে সাহায্য করতে পারি:\n\n১. প্রশ্নটি পাঠের যে অংশ থেকে এসেছে, সেটি আবার পড়ুন।\n২. **অন্য সংখ্যা দিয়ে একই রকম একটি উদাহরণ** খাতায় করে দেখুন।\n৩. কোনো বিষয় বা শব্দ না বুঝলে আমাকে জিজ্ঞাসা করুন।\n\nএকটি উত্তর বেছে জমা দিন। ভুল হলে **আমার ভুলটি বুঝিয়ে দিন** চাপুন। ঠিক উত্তর কোনটি আর কেন, আমি দেখিয়ে দেব।'},
    practice:{en:'I won\'t write the full solution, because doing it yourself is what builds the skill. Here is how to start:\n\n1. Restate the task in one sentence.\n2. List the inputs and the expected output or deliverable.\n3. Write the smallest first piece and test it.\n\nWrite an attempt in the box, then press **Explain my mistake**. I will show where it went wrong and the right form.',
              bn:'পুরো সমাধান আমি লিখে দেব না, কারণ নিজে করলে তবেই শেখা হয়। এভাবে শুরু করুন:\n\n১. কাজটি কী, নিজের ভাষায় এক বাক্যে লিখুন।\n২. কী কী দেওয়া আছে (input) আর শেষে কী পেতে হবে (output), লিখুন।\n৩. সবচেয়ে ছোট প্রথম অংশটি লিখে চালিয়ে দেখুন।\n\nঘরে নিজের মতো করে কিছু লিখুন, তারপর **আমার ভুলটি বুঝিয়ে দিন** চাপুন। কোথায় ভুল হয়েছে আর ঠিকটা কেমন হবে, আমি দেখিয়ে দেব।'}
};
// True when the message contains one of this lesson's check questions (or is a long piece of one). The AI is
// not told these questions, so it could not know that it was solving one: on 23 Dec 2026 it did.
const plain=s=>s.normalize('NFKC').toLowerCase().replace(/[\s`*_"'“”‘’.,;:!?।]+/g,'');
// A short question such as "What does DNS do?" is also a normal thing to ask, so only longer or worked ones count.
const isExercise=prompt=>/[;={}\d]/.test(prompt)||plain(prompt).length>=45;
export function pastedPrompt(prompt,question){
    const p=plain(prompt),q=plain(question);
    return isExercise(prompt)&&(q.includes(p)||q.length>=30&&p.includes(q));
}
export const pastedCheckQuestion=(lessonId,question)=>[...lessonFor(lessonId).questions,...(topicsBn[lessonId]?.questions||[])].some(x=>pastedPrompt(x.prompt,question));
export function pageGuidedReply(mode,language){return guided[mode]?.[language]??null;}
