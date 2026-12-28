// The fixed answer shapes. The AI fills named fields; this file orders them and adds the headings, so
// every reply has the same short, complete structure in English and Bangla.
// The AI returns a list holding only the parts it needs. An earlier version had one required field per
// part, "left empty" when unused; on 23 Dec 2026 the live model dropped the empty fields and Groq
// refused every concept answer, so no part may ever be required to be empty.
import {checkSums,fillSums,onceEach} from './tutor-math.mjs';
const text={type:'string'};
const object=(properties)=>({type:'object',additionalProperties:false,properties,required:Object.keys(properties)});
const CONCEPT=['what','basis','importance','theory','example','cases','exceptions','practice','check'];
// Every other question gets the direct answer first, then why, the cases, the exceptions and real life (Mahdi, 28 Dec 2026).
const ANSWER=['answer','reason','cases','exceptions','work'];
const LESSON=['goal','steps','example','work','mistakes','check','next'];
// Honest feedback on the learner's own plan, answer or opinion.
const FEEDBACK=['wrong','cost','instead','next'];
// "What is the difference" gets a table, one example that shows it, and when to choose which. In 5.1 a plain AI was
// clearer here, because our answer said the same thing in five parts.
const COMPARE=['answer','names','row','example','cases','exceptions'];
const PARTS=[...new Set([...ANSWER,...CONCEPT,...LESSON,...FEEDBACK]),'ask','option'];
const MISTAKE=['use','where','mistake','right','why','avoid'];

const sections=parts=>({type:'array',items:object({part:{type:'string',enum:parts},text})});
// A comparison gets a comparison: on 28 Dec 2026 the live model answered "what is the difference" with the six parts of one idea.
export const compares=question=>/\b(?:differences?|differ|vs\.?|versus|compared? (?:to|with)|better than)\b|পার্থক্য|তফাত|তফাৎ/i.test(question)&&!/\b(?:teach|lesson|plan)\b|শেখান|পাঠ/i.test(question);
export const preparedEnd=l=>l==='bn'?'*উত্তরটি SkillBridge আগে থেকে তৈরি করে রেখেছে। এটি নিয়ে যা জানতে চান লিখুন, সেখান থেকে AI টিউটর বুঝিয়ে দেবে।*':'*SkillBridge prepared this answer beforehand. Ask anything about it, and the AI tutor goes on from here.*';
export const nextLesson=(title,l)=>'\n\n'+block(HEAD[l].onSite,l==='bn'?`এই বিষয়ের পাঠ আছে: **${title}**। সেখানে উদাহরণ, কুইজ আর নিজে করার কাজও পাবেন।`:`There is a lesson on this: **${title}**. It has an example, a quiz and a task to try yourself.`);
// In Bangla the model made mistakes about facts that it had right in English, such as "take the mean for incomes"
// (28 Dec 2026). So it first writes the facts in English, and the Bangla follows them. Learners do not see this part.
export const factRules=compare=>`First write the part facts: 3 to 6 short, exact English lines that you are sure of and that the Bangla must follow: ${compare?'how each thing works or is worked out, for each situation in cases which one to choose and because of what, and the exception':'what it is, what each part does and until when, the usual mistake, and for each case and exception what to do'}. Then write the parts in Bangla. Each Bangla sentence must say the same as its English line, with nothing turned round. An off_topic message needs no facts.`;
// Until 5.4 an answer came as strict JSON. On 28 Dec 2026 Groq refused three of nine live answers because of one wrong
// bracket ("Failed to validate JSON"), and each refusal used up the free minute. Plain text with marked lines cannot be refused.
export const formatRules=(mayAsk=true,compare=false,language='en',only='')=>`Form of the reply: plain text, no JSON. The first line is "@@kind" and the kind: ${(only?[only]:compare?['compare','answer']:['concept','lesson','feedback','answer']).concat(mayAsk&&!only?['ask_first']:[],['off_topic']).join(', ')}. Then every part starts with a line that holds only @@ and its name, such as "@@${compare?'answer':'what'}", and its text follows on the next lines.${language==='bn'?' The first part is "@@facts".':''} Write nothing before the first line. Put all code between \`\`\` lines.`;
const MARK=/^[ \t]*[*#>_`-]{0,4}[ \t]*@@[ \t]*([a-z_]+)[ \t]*[*_`]{0,3}[ \t]*:?[ \t]*(.*)$/i;
// `cut`: the reply reached its length limit, so its last sentence may be half.
export function readMarked(raw,cut=false){
    const text=String(raw).trim();
    if(/^\{/.test(text)||/^```(?:json)?\s*\{/.test(text)){const {kind,sections}=JSON.parse(text.replace(/^```(?:json)?\s*|\s*```$/g,''));return {kind,sections};}
    let kind='',code=false;const sections=[];
    for(const line of text.split(/\r?\n/)){
        const m=code?null:MARK.exec(line),name=m?.[1].toLowerCase();
        if(/^\s*```/.test(line))code=!code;
        if(name==='kind')kind=m[2].toLowerCase().replace(/[^a-z_]/g,'');
        else if(m)sections.push({part:name,text:m[2].replace(/^[*_`]+$/,'')});
        else if(sections.length)sections.at(-1).text+='\n'+line;
    }
    if(!kind&&!sections.length){
        if(text.length<40)throw new Error('No answer.');
        return {kind:'answer',sections:[{part:'answer',text}]};
    }
    if(cut&&sections.length){
        const last=sections.at(-1),kept=(last.text.match(/^[\s\S]*[.।!?](?=\s|$)/)||[''])[0];
        if(kept&&(kept.split('```').length%2))last.text=kept;else sections.pop();
    }
    const known=new Set([...PARTS,'names','row']),shown=sections.map(s=>({...s,text:s.text.trim()})).filter(s=>known.has(s.part)&&s.text);
    return {kind:kind||(shown.some(s=>s.part==='row')?'compare':shown.some(s=>s.part==='what')?'concept':'answer'),sections:shown};
}
// For written work the AI first lists what it checked, so the verdict follows from the evidence. Learners do not see this list.
export const mistakeSchema=type=>({name:'tutor_mistake',strict:true,schema:object({...(type==='work'?{checked:{type:'array',items:object({requirement:text,result:{type:'string',enum:['met','style_only','wrong','missing']}})}}:{}),verdict:{type:'string',enum:VERDICTS[type]},sections:sections(MISTAKE)})});
const VERDICTS={check:['mistake'],work:['mistake','looks_right','no_real_attempt']};

const HEAD={
    en:{what:'What it is',basis:'Think of it like this',importance:'Why it matters at work',theory:'In theory: how it works',practice:'In practice: where you use it',reason:'Why',cases:'How it is used in different cases',exceptions:'Exceptions and limits',
        goal:'What you will be able to do',steps:'Step by step',example:'Worked example',work:'Where you use it at work',mistakes:'Mistakes to avoid',check:'Check yourself',next:'What to learn next',ask:'One question first',wrong:'What is wrong with it',cost:'What it would cost you',instead:'Do this instead',
        use:'What this idea is for',where:'Where it went wrong',mistake:'The mistake',right:'The right form',why:'Why this is right',avoid:'How to avoid it next time',missing:'Still missing from your work',
        own:'Rewrite it with your own true facts:\n\n> I [what you did yourself] with [tool or method], so that [result or number].',
        ownWhy:'It shows what you did yourself, how you did it and what changed. Use only facts you can explain if the interviewer asks more.',
        yours:'Your answer',correct:'Right answer',good:'What I checked',stronger:'What a strict reviewer would still ask for',ok:'I found no mistake against the task. I read it but did not run it, so please test it too.',unclear:'I need a real attempt before I can show the right form. Write what you can, even if it is only a few lines.',nextStep:'Your next step',
        choose:'Which one to use, and when',shown:'One example',onSite:'Learn it properly on SkillBridge',
        reviewed:'The AI is not available right now, so this is the explanation written for this question.'},
    bn:{what:'এটি কী',basis:'সহজ করে ভাবলে',importance:'কাজে এটি কেন জরুরি',theory:'এটি কীভাবে কাজ করে',practice:'আসল কাজে কোথায় ব্যবহার করবেন',reason:'কেন এমন হয়',cases:'কোন অবস্থায় কীভাবে ব্যবহার করবেন',exceptions:'যেখানে এই নিয়ম খাটে না',
        goal:'শেষে আপনি যা পারবেন',steps:'ধাপে ধাপে',example:'একটি উদাহরণ করে দেখানো হলো',work:'চাকরিতে এটি কোথায় লাগে',mistakes:'যেসব ভুল করবেন না',check:'নিজেকে যাচাই করুন',next:'এরপর যা শিখবেন',ask:'আগে একটি প্রশ্ন',wrong:'এতে কী ভুল আছে',cost:'এতে আপনার কী ক্ষতি হবে',instead:'এর বদলে যা করবেন',
        use:'এটি কী কাজে লাগে',where:'কোথায় ভুল হয়েছে',mistake:'ভুলটি কী',right:'ঠিকটা যেমন হবে',why:'এটি কেন ঠিক',avoid:'পরের বার এই ভুল এড়াতে যা করবেন',missing:'আপনার কাজে এখনো যা বাকি',
        own:'নিজের সত্যি কথা দিয়ে আবার লিখুন:\n\n> আমি [নিজে যা করেছেন] করেছি, [যে টুল বা পদ্ধতি] দিয়ে। তাতে [ফল বা সংখ্যা] হয়েছে।',
        ownWhy:'এতে বোঝা যায় আপনি নিজে কী করেছেন, কীভাবে করেছেন আর তাতে কী বদলেছে। শুধু এমন কথা লিখুন, যা নিয়ে কেউ আরও প্রশ্ন করলে বুঝিয়ে বলতে পারবেন।',
        yours:'আপনার উত্তর',correct:'ঠিক উত্তর',good:'আমি যা যা দেখেছি',stronger:'কড়া একজন পরীক্ষক তবু যা চাইতেন',ok:'কাজটিতে যা চাওয়া হয়েছে, তার সঙ্গে মিলিয়ে কোনো ভুল পাইনি। আমি শুধু পড়েছি, চালিয়ে দেখিনি। তাই নিজেও চালিয়ে দেখুন।',unclear:'ঠিকটা দেখানোর আগে আপনার নিজের একটি চেষ্টা দরকার। যতটুকু পারেন লিখুন, কয়েক লাইন হলেও চলবে।',nextStep:'এরপর আপনি যা করবেন',
        choose:'কখন কোনটি ব্যবহার করবেন',shown:'একটি উদাহরণ',onSite:'SkillBridge-এ আরও ভালো করে শিখুন',
        reviewed:'AI এখন উত্তর দিতে পারছে না। তাই এই প্রশ্নের জন্য আগে থেকে লেখা ব্যাখ্যাটি দেখানো হলো।'}
};
// Words the live model kept using that no teacher says aloud. Only outside code; the meaning stays the same.
const SPOKEN=[[/এবং/g,'আর'],[/([\u0980-\u09FF)]) ও (?=[\u0980-\u09FFA-Za-z*`])/g,'$1 আর '],
    // Words the live tutor used for data on 28 Dec 2026 that no teacher says.
    [/ডেটা(?:র)? (?:সমমিততা|প্রতিসাম্য)/g,'ডেটা কেমন ছড়ানো'],[/ডেটা (?:সমমিত|প্রতিসম) হলে/g,'ডেটা সমানভাবে ছড়ানো হলে'],[/(?:সমমিত|প্রতিসম) ডেটা/g,'সমানভাবে ছড়ানো ডেটা'],[/ডেটা (?:বিকৃত|বাঁকানো) হলে/g,'ডেটা একদিকে হেলে থাকলে'],[/(?:বিকৃত|বাঁকানো) ডেটা/g,'একদিকে হেলে থাকা ডেটা'],[/ডেটা সমতল/g,'মানগুলো কাছাকাছি'],[/(গড়|গড়)কে বিকৃত করে/g,'$1কে একদিকে টেনে নেয়'],[/ব্যবহারের typical ডেটা/g,'কোন ডেটায় মানায়'],[/সব মানের যোগ ভাগ সংখ্যা/g,'সব মানের যোগফলকে কয়টি মান আছে তা দিয়ে ভাগ'],[/সঠিক/g,'ঠিক'],[/কেবলমাত্র|কেবল(?!\s*tv)/g,'শুধু'],[/সেক্ষেত্রে|সে ক্ষেত্রে/g,'তখন'],[/পুনঃগণনা/g,'আবার হিসাব'],[/গণনার/g,'হিসাবের'],[/গণনায়|গণনায়/g,'হিসাবে'],[/গণনাকে/g,'হিসাবকে'],[/গণনা কর/g,'হিসাব কর'],[/অনির্দিষ্ট লুপে/g,'কখনো না থামা loop-এ'],[/রিকর্শন|রিকার্শন|রিকারশন/g,'recursion'],[/ট্র্যাভার্সাল|ট্রাভার্সাল/g,'traversal'],[/ইটারেটিভ/g,'iterative'],[/রিকর্শিভ|রিকার্সিভ|রিকর্সিভ|রিকার্শিভ/g,'recursive'],[/মেমোইজেশন/g,'memoization'],[/আউটলাইয়ার|আউটলাইয়ার|আউটলায়ার|আউটলায়ার/g,'outlier'],[/মিডিয়ান|মিডিয়ান/g,'median'],[/ট্র্যাভার্স করা|ট্রাভার্স করা/g,'ঘুরে দেখা'],[/ঐ ক্ষেত্রে|ওই ক্ষেত্রে|এ ক্ষেত্রে|এক্ষেত্রে/g,'তখন'],[/উত্তম/g,'ভালো'],[/সঞ্চিত/g,'জমা'],[/অনির্দিষ্টভাবে চলতে/g,'চলতেই'],[/(^|[\s*‑-])হল(?= (?:একটি|এক|এমন|সব|যা|সেই|মাঝের))/g,'$1হলো'],[/নিজেই নিজেরকে|নিজেরকে/g,'নিজেকে'],[/(?:সাব|উপ)[-‑ ]?(?:প্রোব্লেম|প্রব্লেম|সমস্যা)(?:ে|য়|য়)/g,'সমস্যায়'],[/(?:সাব|উপ)[-‑ ]?(?:প্রোব্লেম|প্রব্লেম)/g,'সমস্যা'],[/(ছোট থেকে বড়|ছোট থেকে বড়|বড় থেকে ছোট|বড় থেকে ছোট) ক্রমানুসারে/g,'$1'],[/ক্রমানুসারে/g,'পরপর'],[/বিক্রয়|বিক্রয়/g,'বিক্রি'],[/গণনা/g,'হিসাব'],[/(হিসাব|বিক্রি)য়|(হিসাব|বিক্রি)য়/g,(_,a,b)=>(a||b)+(( a||b)==='হিসাব'?'ে':'তে')],[/([A-Za-z])(এর|ের|কে|তে)(?=[\s,।;?]|$)/g,(_,c,end)=>c+'-'+(end==='ের'?'এর':end)],[/([\u0980-\u09FF]) (গুলো(?:কে|র|তে)?)(?=[\s,।;]|$)/g,'$1$2'],
    // From the live answers of version 5.4.
    [/বেশি নতুনরা/g,'নতুনরা প্রায়ই'],[/গ্লাইডার/g,'debugger'],[/রিট্রিভ (?:হয়|হয়)/g,'পাওয়া যায়'],[/রিট্রিভ কর/g,'বের কর'],[/রেন্ডার করা/g,'দেখানো'],[/পার্স করতে/g,'পড়তে'],[/(?:হায়ারারকি|হায়ারারকি)/g,'hierarchy'],[/আপডেটেড/g,'বদলানো'],[/রেটার্ন/g,'return'],[/ইম্প্লিমেন্ট কর/g,'তৈরি কর'],[/নবীনরা/g,'নতুনরা'],[/গোনতে/g,'গুনতে'],[/বারংবার/g,'বারবার'],[/প্রারম্ভে/g,'শুরুতে'],[/সংরক্ষণ কর/g,'জমা কর'],[/(?:পরিবর্তন|পরিবর্তন) কর/g,'বদল কর'],[/বৃদ্ধি (?:পেয়েছে|পেয়েছে)/g,'বেড়েছে'],[/একসাথে/g,'একসঙ্গে'],[/(^|\s)সাথে(?=\s)/g,'$1সঙ্গে']];
// The live model writes English terms in Bangla letters, one a sentence, which is hard to read. The platform keeps them in
// English. The ending stays: "ক্যাশে" becomes "cache-এ".
const LETTERS={'ক্যাশিং':'caching','ক্যাশ':'cache','রেসপন্স':'response','রিকোয়েস্ট':'request','লেটেন্সি':'latency','কুইরি':'query','কোয়েরি':'query','টোকেন':'token','থ্রেড':'thread','প্রসেস':'process','ফ্রেম':'frame','প্যাকেট':'packet','সাবনেট':'subnet','কম্পাইলার':'compiler','কম্পাইল':'compile','ভেরিয়েবল':'variable','ভ্যারিয়েবল':'variable','প্যারামিটার':'parameter','পারামিটার':'parameter','আর্গুমেন্ট':'argument','পয়েন্টার':'pointer','রেফারেন্স':'reference','কনস্ট্যান্ট':'constant','মেথড':'method','অবজেক্ট':'object','অ্যারে':'array','কীওয়ার্ড':'keyword','মেমরি':'memory','মেমোরি':'memory','সার্ভার':'server','ডাটাবেসে':'database-এ','ডাটাবেস':'database','ডেটাবেস':'database','ডেটাবেজ':'database','স্ট্যাক':'stack','কিউ':'queue','রাউটার':'router','রাউটিং':'routing','রুটিং':'routing','ডিবাগার':'debugger','ডিবাগিং':'debugging','ইটারেশন':'iteration','ডুপ্লিকেট':'duplicate','ক্র্যাশ':'crash','স্ট্রিং':'string','আউটপুট':'output','ইনপুট':'input'};
const LETTER_RULES=Object.entries(LETTERS).sort((a,b)=>b[0].length-a[0].length).map(([bn,en])=>[new RegExp(`(?<![\\u0980-\\u09FF])${bn.split('').map(c=>c==='\u09DF'?'(?:\\u09DF|\\u09AF\\u09BC)':c).join('').replace(/\u09AF\u09BC/g,'(?:\u09DF|\u09AF\u09BC)')}(গুলো(?:কে|র|তে)?|টির|টিকে|টি|টা|ের|ে|র|কে|তে)?(?![\\u0980-\\u09FF])`,'g'),(_,end='')=>en+({'ের':'-এর','র':'-র','ে':'-এ'}[end]||(end&&'-'+end))]);
// The learner is always আপনি. "নাও" is also "may not", so it changes only at the end of a thought.
const POLITE=[[/(^|[\s(])তুমি(?=[\s,।]|$)/g,'$1আপনি'],[/(^|[\s(])তোমার(?=[\s,।]|$)/g,'$1আপনার'],[/(^|[\s(])তোমাকে(?=[\s,।]|$)/g,'$1আপনাকে'],[/(যোগ|ভাগ|হিসাব|ব্যবহার|তৈরি|বের|চেষ্টা|গুণ|তুলনা) কর(?=\s*(?:[,;।]|$))/gm,'$1 করুন'],[/ সাজাও(?=\s*(?:[,;।]|$))/gm,' সাজান'],[/ (?:নাও|নেও)(?=\s*(?:[,;।]|$))/gm,' নিন'],[/ দাও(?=\s*(?:[,;।]|$))/gm,' দিন'],[/ দেখো(?=\s*(?:[,;।]|$))/gm,' দেখুন'],[/ লেখো(?=\s*(?:[,;।]|$))/gm,' লিখুন']];
export const spokenBangla=s=>s.split(/(```[\s\S]*?```|`[^`\n]*`)/).map((piece,i)=>i%2?piece:SPOKEN.reduce((t,[from,to])=>t.replace(from,to),piece)).join('');
// Only for what the AI writes: our own texts chose their words one by one.
export const plainTerms=s=>s.split(/(```[\s\S]*?```|`[^`\n]*`)/).map((piece,i)=>i%2?piece:[...LETTER_RULES,...POLITE].reduce((t,[from,to])=>t.replace(from,to),piece)).join('');
// Works on the AI's raw parts: puts the calculated numbers in, corrects sums it worked out itself and simplifies
// the Bangla. `spread` means a wrong number was used more than once, so the sentences around it need a new try.
// Program lines that came without ``` around them ran together as one paragraph (28 Dec 2026), so they get their block.
const CODE_LINE=/(?:[;{}]|\*\/)\s*(?:\/\/.*)?$|^\s*(?:\/\/|#include\b|\/\*)/,CODE_END=/[;{}]\s*(?:\/\/.*)?$|^\s*#include\b/;
export function fenceCode(text){
    const out=[];let run=[],inside=false;
    const flush=()=>{
        while(run.length&&!run.at(-1).trim()){run.pop();run.blank=(run.blank||0)+1;}
        if(run.filter(l=>CODE_END.test(l)).length>1){const code=run.join('\n');out.push('','```'+(/std::|#include|\bint[*&]|nullptr|\bcout\b/.test(code)?'cpp':''),...run,'```','');}
        else out.push(...run);
        if(run.blank)out.push('');
        run=[];
    };
    for(const line of text.split('\n')){
        if(/^\s*```/.test(line)){if(!inside)flush();inside=!inside;out.push(line);continue;}
        if(!inside&&(CODE_LINE.test(line)&&!/^\s*(?:[-*>] |\d+[.)] |\*\*)/.test(line)&&!/^[^/]*[\u0980-\u09FF]/.test(line)||run.length&&!line.trim()))run.push(line);
        else if(inside)out.push(line);
        else{flush();out.push(line);}
    }
    flush();
    return inside?out.join('\n')+'\n```':out.join('\n');
}
// "**A**: ...; **B**: ...; **C**: ..." in one long line becomes a list.
export const splitPoints=text=>text.split(/(```[\s\S]*?```)/).map((piece,i)=>i%2?piece:piece.split('\n').map(line=>{
    const bare=line.replace(/^\s*[-*] /,''),items=bare.split(/\s*[;।.]\s+(?=\*\*[^*\n]{1,60}\*\*\s*[:–—-])/);
    return /^\*\*[^*\n]{1,60}\*\*\s*[:–—-]/.test(bare)&&items.length>1?items.map(x=>'- '+x.trim().replace(/;$/,'')).join('\n'):line;
}).join('\n')).join('');
// The page shows no LaTeX, and models write it by habit in mathematics and physics.
const TEX={times:'×',cdot:'·',div:'÷',pm:'±',le:'≤',leq:'≤',ge:'≥',geq:'≥',ne:'≠',neq:'≠',approx:'≈',infty:'∞',pi:'π',theta:'θ',alpha:'α',beta:'β',lambda:'λ',mu:'μ',rho:'ρ',omega:'ω',sigma:'σ',Delta:'Δ',Omega:'Ω',Sigma:'Σ',sum:'Σ',rightarrow:'→',to:'→',degree:'°'};
const tex=s=>{
    for(let i=0;i<3;i++)s=s.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g,(_,a,b)=>[a,b].map(x=>/^[\w.²³]+$/.test(x)?x:`(${x})`).join('/')).replace(/\\sqrt\{([^{}]*)\}/g,(_,a)=>/^[\w.]+$/.test(a)?'√'+a:`√(${a})`).replace(/\\(?:text|mathrm|mathbf|vec)\{([^{}]*)\}/g,'$1');
    return s.replace(/\\([A-Za-z]+)/g,(all,name)=>TEX[name]||all).replace(/\^\{?2\}?(?!\d)/g,'²').replace(/\^\{?3\}?(?!\d)/g,'³').replace(/([\^_])\{([^{}]*)\}/g,'$1$2').replace(/\\[,;!]/g,' ').trim();
};
export const plainFormulas=text=>text.split(/(```[\s\S]*?```|`[^`\n]*`)/).map((piece,i)=>i%2?piece:piece.replace(/\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]|\$\$([\s\S]*?)\$\$/g,(_,a,b,c)=>tex(a??b??c)).replace(/\$([^$\n]*\\[A-Za-z]+[^$\n]*)\$/g,(_,a)=>tex(a))).join('');
export function polish(value,{known='',sums=true}={}){
    let spread=false,wrong=[];
    if(Array.isArray(value?.sections))value={...value,sections:value.sections.map(s=>{
        if(typeof s?.text!=='string')return s;
        const plain=plainFormulas(s.text),filled=fillSums(s.part==='row'||s.part==='names'?plain:splitPoints(fenceCode(plain))),checked=sums?checkSums(filled.text,known):{text:filled.text,wrong:[],spread:false};
        spread||=checked.spread;wrong.push(...checked.wrong);
        return {...s,text:spokenBangla(s.part==='facts'?checked.text:plainTerms(onceEach(checked.text)))};
    })};
    return {value,wrong,spread};
}
// Groq refuses a reply that is not valid JSON, mostly one that was cut off, but sends the text along. The finished
// parts are still good, so they are used instead of being thrown away.
export function rescue(raw){
    if(typeof raw!=='string'||raw.length>40000)return null;
    const kind=/"kind"\s*:\s*"([a-z_]+)"/.exec(raw)?.[1],verdict=/"verdict"\s*:/.test(raw);
    if(!kind||verdict)return null;
    const sections=[];
    for(const m of raw.matchAll(/\{\s*"part"\s*:\s*"([a-z]+)"\s*,\s*"text"\s*:\s*("(?:[^"\\]|\\[\s\S])*")\s*\}/g)){try{sections.push({part:m[1],text:JSON.parse(m[2].replace(/[\n\r\t]/g,c=>({'\n':'\\n','\r':'','\t':'\\t'})[c]))});}catch{/* a broken part is left out */}}
    return sections.length?{kind,sections}:null;
}
const exact=(value,names)=>value&&typeof value==='object'&&!Array.isArray(value)&&Object.keys(value).sort().join()===[...names].sort().join();
// In three live rounds on 23 Dec 2026 the model gave a "1-2% keyword density" rule, whatever the instructions
// said. Search engines publish no such number, so that sentence is replaced.
const noKeywordQuota=s=>s.replace(/[^.।!?\n]*[^.।!?\n]*/g,line=>/[\d০-৯]\s*[%٪]/.test(line)&&/(density|ঘনত্ব|(keyword|কীওয়ার্ড|কীওয়ার্ড)[^.।]*(use|keep|repeat|ব্যবহার|রাখ|বজায়|বজায়))/i.test(line)&&!/CTR|click|ক্লিক/i.test(line)
    ?(/[\u0980-\u09FF]/.test(line)?' পাঠকের জন্য স্বাভাবিকভাবে লিখুন; কীওয়ার্ড কত শতাংশ হবে, গুগলের এমন কোনো নিয়ম নেই':' Write naturally for the reader; Google has no target percentage for keywords'):line);
// Puts every fenced block on its own lines; the smaller model sometimes starts or ends one inside a sentence.
// "26.৪": a number half in English and half in Bangla digits becomes one the learner can read (28 Dec 2026).
const oneDigits=s=>s.replace(/[\d০-৯](?:[\d০-৯]|[.,](?=[\d০-৯]))*/g,n=>/\d/.test(n)&&/[০-৯]/.test(n)?n.replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d)):n);
const ownLines=s=>oneDigits(noKeywordQuota(s)).replace(/。/g,'।').replace(/[ \t]*```([\w+#-]*)[ \t]*\n([\s\S]*?)\n?[ \t]*```[ \t]*/g,'\n\n```$1\n$2\n```\n\n').replace(/\n{3,}(?=```)|(?<=```)\n{3,}/g,'\n\n').trim();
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
const LISTS=['steps','cases','exceptions','mistakes','wrong','instead'];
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
// "Mean | Median" and "Uses | every value | only the middle" become a table. When a cell holds a | itself, for example
// in code, a list says the same without breaking the table.
const cellsOf=text=>text.trim().replace(/\s*\n\s*/g,' ').replace(/^\|\s*|\s*\|$/g,'').split(/\s\|\s/).map(c=>c.trim());
function table(sections){
    const names=cellsOf(sections.find(s=>s?.part==='names'&&typeof s.text==='string')?.text||''),rows=sections.filter(s=>s?.part==='row'&&typeof s.text==='string').map(s=>cellsOf(s.text)).filter(r=>r.length===names.length+1&&r.every(Boolean)).slice(0,5);
    if(names.length<2||names.length>4||!names.every(Boolean)||rows.length<2)return '';
    if([names,...rows].flat().some(c=>/\|/.test(c)))return rows.map(([what,...rest])=>`- **${what.replace(/\*\*/g,'')}:** ${rest.map((c,i)=>`${names[i]}: ${c}`).join('; ')}`).join('\n');
    return [['',...names],names.concat('').map(()=>'---'),...rows].map(r=>`| ${r.join(' | ')} |`).join('\n');
}
function readComparison(value,part,list){
    const grid=table(list),example=part.example,rest=[['cases','choose'],['exceptions','exceptions']].filter(([k])=>part[k]);
    return {kind:'compare',parts:['answer',...(grid?['row']:[]),...(example?['example']:[]),...rest.map(([k])=>k)],prose:[part.answer,grid,example,...rest.map(([k])=>part[k])].filter(Boolean).join('\n\n'),
        reply:l=>[part.answer,grid,...(example?[block(HEAD[l].shown,example)]:[]),...rest.map(([k,h])=>block(HEAD[l][h],part[k]))].filter(Boolean).join('\n\n')};
}
export function readQuestionAnswer(value,mayAsk=true,compare=false){
    if(!exact(value,['kind','sections']))return null;
    // Options are separate lines of the same part, so take them out before the parts are joined.
    const list=Array.isArray(value.sections)?value.sections:null;
    const options=(list||[]).filter(s=>s?.part==='option'&&typeof s.text==='string').map(s=>s.text.trim().replace(/\s+/g,' ')).filter(o=>o&&o.length<=120).slice(0,4);
    const part=list&&list.length<=24&&readSections(list.filter(s=>!['option','names','row'].includes(s?.part)),PARTS,24);
    if(!part)return null;
    // A comparison that Groq refused because it came as one idea still holds the parts that are asked for.
    if(value.kind==='compare'||compare&&value.kind==='concept'){if(!part.answer)part.answer=part.what;return part.answer?readComparison(value,part,list):null;}
    if(value.kind==='off_topic')return {kind:'off_topic'};
    if(value.kind==='ask_first'&&mayAsk&&part.ask)return {kind:'ask_first',options:options.length>1?options:[],prose:part.ask,reply:l=>[block(HEAD[l].ask,part.ask),...(options.length>1?[options.map(o=>'- '+o).join('\n')]:[])].join('\n\n')};
    const order=ORDER[value.kind]||CONCEPT,filled=order.filter(k=>part[k]);
    if(NEEDED[value.kind]?.every(k=>part[k]))
        return {kind:value.kind,parts:filled,prose:filled.map(k=>part[k]).join('\n\n'),reply:language=>filled.map(k=>block(HEAD[language][k],part[k])).join('\n\n')};
    if(part.answer&&value.kind==='answer'){
        const rest=ANSWER.slice(1).filter(k=>part[k]);
        return {kind:'answer',parts:['answer',...rest],prose:['answer',...rest].map(k=>part[k]).join('\n\n'),reply:l=>[part.answer,...[...rest,...(part.check?['check']:[])].map(k=>block(HEAD[l][k],part[k]))].join('\n\n')};
    }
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

const PRECISE=`Be precise: name the exact line, value, rule or word that matters, and use real numbers instead of "some" or "properly". Each sentence must add a fact the learner needs; never say the same thing in two parts. Never calculate in your head: write every sum, total, average or percentage as [[= expression]] with plain numbers, for example [[= mean(4, 8, 9)]] or [[= 250 * 3 / 100]], and SkillBridge puts the result there. It knows + - * / % ^ and mean, median, sum, min, max, count, stdev, sqrt, round. Trace code before you state its result. Code examples must be correct, complete enough to read alone and at most 12 lines, in a fenced block that names its language. When you write about the learner's task or lesson, copy column, function and file names exactly as they are given there; never make one up. Every statement must be true as written: before sending, re-check each definition, order of steps, inequality and use of "always" or "never", and remove or correct any that has an exception. One true exception is better than three doubtful ones. If you are not sure, say what to check instead of guessing. Never present a rule of thumb, an invented figure or a popular myth as an official rule, and never promise a result, a rank or a job. Say that example figures are made up.`;
// Worked examples show the AI the expected precision, and natural Bangla wording, better than rules do.
const CONCEPT_EXAMPLE={
    en:[['what','A **checksum** is a short number calculated from data, used to notice when that data has changed.'],['basis','You count the pages before you post a document, and the receiver counts again. The pages are the data and the count is the checksum: a different count means that something got lost.'],['importance','Download tools compare checksums. Without one, a file damaged on the way would still install and crash later.'],['theory','- **Calculate:** the sender works out the number and sends it with the file.\n- **Compare:** the receiver works it out again; without this step damage stays hidden.\n\nThe usual mistake is to think it proves who sent the file; it only shows that something changed.'],['example','```python\ndata = [3, 5, 9]\nsent = sum(data)\ndata[1] = 6        # damaged on the way\nprint(sent, sum(data), sent == sum(data))\n```\n1. `sum([3, 5, 9])` is [[= 3 + 5 + 9]], so `sent` is [[= 3 + 5 + 9]].\n2. The 5 becomes 6, and the sum is now [[= 3 + 6 + 9]].\n3. The two differ, so it prints `17 18 False`: the file is damaged.'],['cases','- **Download:** compare the number after the file arrives.\n- **Backup:** calculate it again each month to find a file that went bad on the disk.'],['exceptions','- Two different files can have the same checksum, so a match makes a change unlikely, not impossible.\n- Someone who changes the file on purpose can change the checksum too. Use a signature for that.'],['practice','A phone updates itself over a weak connection. It compares the checksum before it installs, and downloads the update again when the two differ.'],['check','A file has bytes 2, 2, 6 and arrives as 2, 6, 2. Does this checksum notice the change, and why?']],
    bn:[['what','**Checksum** হলো ডেটা থেকে হিসাব করা একটি ছোট সংখ্যা, যা দিয়ে বোঝা যায় ডেটা বদলে গেছে কি না।'],['basis','ডাকে কাগজ পাঠানোর আগে আপনি পাতা গুনে লিখে দিলেন, আর যে পেল সে আবার গুনল। এখানে পাতাগুলো হলো ডেটা, আর গোনা সংখ্যাটি checksum। সংখ্যা না মিললে বোঝা যায়, কিছু হারিয়েছে।'],['importance','ফাইল ডাউনলোডের সময় checksum মিলিয়ে দেখা হয়। এটি না থাকলে পথে নষ্ট হওয়া ফাইলও install হয়ে যেত, পরে অ্যাপ crash করত।'],['theory','- **হিসাব করা:** যে পাঠায়, সে সংখ্যাটি হিসাব করে ফাইলের সঙ্গে পাঠায়।\n- **মিলিয়ে দেখা:** যে পায়, সে আবার হিসাব করে মেলায়। এটি না করলে ফাইল নষ্ট হলেও ধরা পড়ে না।\n\nনতুনরা প্রায়ই ভাবে এতে প্রেরকের পরিচয় প্রমাণ হয়; আসলে শুধু বোঝা যায় কিছু বদলেছে কি না।'],['example','```python\ndata = [3, 5, 9]\nsent = sum(data)\ndata[1] = 6        # পথে নষ্ট হলো\nprint(sent, sum(data), sent == sum(data))\n```\n1. `sum([3, 5, 9])` হলো [[= 3 + 5 + 9]], তাই `sent`-এ থাকে [[= 3 + 5 + 9]]।\n2. 5 বদলে 6 হয়ে গেল। এখন যোগফল [[= 3 + 6 + 9]]।\n3. দুটি মিলল না, তাই দেখায় `17 18 False`। মানে ফাইলটি নষ্ট হয়েছে।'],['cases','- **ডাউনলোড:** ফাইল আসার পর সংখ্যাটি মিলিয়ে দেখা হয়।\n- **ব্যাকআপ:** প্রতি মাসে আবার হিসাব করলে নষ্ট হয়ে যাওয়া ফাইল ধরা পড়ে।'],['exceptions','- দুটি আলাদা ফাইলের checksum এক হয়ে যেতে পারে। তাই মিলে গেলে ফাইল ঠিক থাকার সম্ভাবনা বেশি, কিন্তু নিশ্চিত নয়।\n- কেউ ইচ্ছা করে ফাইল বদলালে checksum-ও বদলে দিতে পারে। তখন signature দরকার।'],['practice','দুর্বল ইন্টারনেটে একটি ফোন নিজেকে আপডেট করছে। Install করার আগে সে checksum মিলিয়ে দেখে, না মিললে আপডেটটি আবার ডাউনলোড করে।'],['check','একটি ফাইলের বাইট 2, 2, 6, কিন্তু পৌঁছাল 2, 6, 2 হয়ে। এই checksum কি বদলটি ধরতে পারবে? কেন?']]
};
const MISTAKE_EXAMPLE={
    en:[['use','`%` gives the remainder of a division, for example to check whether an order number is even.'],['where','`3` is how many times 5 fits into 17. The question asks for `17 % 5`, which is what is left over.'],['mistake','It looks like you read `%` as `/`. The two give different numbers, so an even/odd check would fail.'],['right','`17 % 5` is `2`, and `17 / 5` is `3`.'],['why','5 × 3 = 15, and 17 − 15 = 2. So 2 is left over.'],['avoid','Multiply back: quotient × 5 + remainder must give 17. Here 3 × 5 + 2 = 17.']],
    bn:[['use','ভাগ করার পর কত বাকি থাকে, `%` সেটি দেয়। যেমন অর্ডার নম্বর জোড় কি না দেখতে এটি লাগে।'],['where','১৭-এর মধ্যে ৫ মোট `3` বার যায়। কিন্তু প্রশ্নে `17 % 5` চাওয়া হয়েছে, মানে কত বাকি থাকে।'],['mistake','মনে হচ্ছে আপনি `%`-কে `/` ভেবেছেন। দুটির ফল আলাদা, তাই জোড়-বিজোড় পরীক্ষাও ভুল হবে।'],['right','`17 % 5` হলো `2`, আর `17 / 5` হলো `3`।'],['why','5 × 3 = 15, আর 17 − 15 = 2। তাই বাকি থাকে 2।'],['avoid','উল্টো করে মিলিয়ে দেখুন: ভাগফল × 5 + বাকি = 17 হতে হবে। এখানে 3 × 5 + 2 = 17।']]
};
const example=(head,list,language)=>head.kind?`
@@kind ${head.kind}
${language==='bn'?'@@facts\n(3 to 6 English lines)\n':''}${list[language].map(([part,text])=>`@@${part}\n${text}`).join('\n')}`:JSON.stringify({...head,sections:list[language].map(([part,text])=>({part,text}))});
const BANGLA='Bangla style: short everyday sentences, the way a friendly teacher in Bangladesh speaks. Address the learner as আপনি. Keep common technical words in English or in their usual Bangla spelling (loop, function, array, লুপ, ফাংশন); never invent literal translations of them. "যতক্ষণ না" means until: for something that continues while a condition holds, write "যতক্ষণ শর্তটি সত্য থাকে, ততক্ষণ". One idea in each sentence, joined with আর, তাই, কিন্তু or কারণ, never a word-by-word translation from English: if a sentence would sound odd aloud, say the idea in other words. Use the everyday word (গড়, মোট, বদলানো, জিজ্ঞেস, দরকার), not the bookish one. Technical terms without a common Bangla word stay in English letters: recursion, base case, traversal, stack overflow, iterative; not রিকর্শন, ট্র্যাভার্সাল, ইটারেটিভ. For a loop or call that never ends, write "কখনো থামে না", not অনির্দিষ্ট. Use one name for one thing in the whole reply. In a table the row names and the cells are Bangla too; only the technical terms in them are English. Say what to do, not what happens if one does not: "শেয়ারের দাম cache করবেন না, কারণ পুরোনো দাম দেখাবে", never a sentence with two negatives. For a mean write "সব মান যোগ করে, কয়টি মান আছে তা দিয়ে ভাগ". Write all numbers with English digits.';
// The expected comparison: short cells, one example in which the two really behave differently, a clear choice.
const COMPARE_EXAMPLE={
    en:[['answer','An **array** keeps its values side by side, while in a **linked list** each value only remembers where the next one is. So an array is quick to read, and a linked list is quick to insert into.'],['names','Array | Linked list'],['row','Read value number 500 | one step, its place is calculated | 499 steps from the start'],['row','Insert at the start | every other value moves by one place | one address changes'],['row','Extra memory | none | one address for each value'],['example','A queue at a clinic holds 1000 names, and an urgent patient must go to the front.\n- **Array:** 1000 names move by one place.\n- **Linked list:** 0 names move, the new name just points to the old first one.\n\nThe work differs because only the array must keep its values side by side.'],['cases','- **You mostly read, such as the marks of a class:** array.\n- **You often insert at the front, such as the undo steps of an editor:** linked list.'],['exceptions','- With a few dozen values an array is usually faster at everything, because the processor reads neighbouring memory quickly.']],
    bn:[['answer','**Array**-তে সব মান পাশাপাশি থাকে, আর **linked list**-এ প্রতিটি মান শুধু মনে রাখে পরেরটি কোথায় আছে। তাই array থেকে মান পড়া দ্রুত, আর linked list-এ নতুন মান ঢোকানো দ্রুত।'],['names','Array | Linked list'],['row','500 নম্বর মানটি পড়া | এক ধাপেই পাওয়া যায় | শুরু থেকে 499 ধাপ এগোতে হয়'],['row','শুরুতে নতুন মান ঢোকানো | বাকি সব মান এক ঘর করে সরে | শুধু একটি ঠিকানা বদলায়'],['row','বাড়তি memory | লাগে না | প্রতিটি মানের সঙ্গে একটি ঠিকানা রাখতে হয়'],['example','একটি ক্লিনিকের সিরিয়ালে 1000 জনের নাম আছে। জরুরি একজন রোগীকে সবার আগে রাখতে হবে।\n- **Array:** 1000টি নাম এক ঘর করে সরাতে হয়।\n- **Linked list:** একটি নামও সরে না, নতুন নামটি শুধু আগের প্রথম নামের ঠিকানা রাখে।\n\nArray-কে সব মান পাশাপাশি রাখতে হয় বলেই এই তফাত।'],['cases','- **বেশির ভাগ সময় শুধু পড়বেন, যেমন ক্লাসের নম্বর:** array নিন।\n- **বারবার শুরুতে ঢোকাবেন, যেমন এডিটরের undo:** linked list নিন।'],['exceptions','- মাত্র কয়েক ডজন মান থাকলে সব কাজেই সাধারণত array দ্রুত, কারণ পাশাপাশি থাকা memory processor তাড়াতাড়ি পড়তে পারে।']]
};
// The learner asked for an example and the answer has none. A short reply without one is asked for again, once.
const WANTS_EXAMPLE=/\b(?:example|for instance|show me|with (?:a )?code|sample)\b|উদাহরণ|যেমন দিয়ে|দেখিয়ে দিন/i,NO_EXAMPLE=/\b(?:without|no) (?:an? |any )?examples?\b|উদাহরণ (?:ছাড়া|লাগবে না)/i;
export const missesExample=(question,text)=>WANTS_EXAMPLE.test(question)&&!NO_EXAMPLE.test(question)&&!/```|\b(?:for example|for instance|e\.g\.|example|suppose|say you|imagine)\b|উদাহরণ|যেমন|ধরুন|মনে করুন/i.test(text);
// What a usable answer still lacks, in words for the AI. Empty when it is complete.
export const lacks=(question,answer)=>[...(!answer.parts?.includes('example')&&missesExample(question,answer.prose)?['one tiny example with its result, which the learner asked for']:[]),...(answer.kind==='concept'?[['example','the part example with a traced result'],['cases','the part cases'],['exceptions','the part exceptions']].filter(([k])=>!answer.parts.includes(k)).map(([,name])=>name):[]),...(answer.kind==='compare'?[['row','the parts names and row, with kind compare'],['example','the part example, which shows the difference with real values'],['cases','the part cases']].filter(([k])=>!answer.parts.includes(k)).map(([,name])=>name):[])];
export const lacksNote=list=>`Your last reply left out: ${list.join('; ')}. Send the whole answer again with that included.`;
const style=language=>PRECISE+(language==='bn'?'\n'+BANGLA:'');
const HONEST='Be honest, not flattering. Never write praise such as "great question", "good job" or "well done". When the learner shows an answer of their own, say first exactly what is wrong, weak or missing in it, then how to fix it. If it is right, say so in a few words and give the next harder thing.';
const ASKED=`- "ask_first": only when you cannot tell what is to be compared. Send ask (one short question) and two to four option parts.
`,OFF=`- "off_topic": the message does not ask to learn or understand anything, such as small talk, gossip, jokes, love letters, today's weather, news or match scores, betting, or an errand. Every subject of school, college, university, exams or work is a study question and gets a full answer, also when this lesson is about something else: mathematics, physics, chemistry, biology, English and Bangla grammar, literature, history, geography, economics, business, computing, design, marketing and all others. When in doubt, answer. Send only the kind line.
`;
function compareRules(language,mayAsk){
    return `Choose kind, then send only the parts that kind needs. Never send an empty part.
- "compare": the learner asks how two or more things differ or which is better. Send these parts in this order: answer (the one difference that causes all the others, in one or two sentences a beginner understands, with each thing in bold), names (the names of the things, separated by " | "), row (send 3 or 4 row parts, one for each real difference: what is compared, then one cell for each thing in the order of names, separated by " | "; at most 12 words in a cell, concrete, no two rows with the same point; the first row says how each one works or is worked out), example (ONE example for all of them with the same small input or the same real situation, chosen so that they clearly give different results; one line for each with its working and result, then one sentence that says why they differ), cases (a list of 2 or 3 situations from real jobs, each in bold, and which one to choose there), exceptions (a list of 1 or 2: where the usual choice is wrong, or the mix-up beginners make). Say each thing once: what stands in the table does not come again below it.
- "answer": only when nothing is really being compared. Send answer with the direct reply and a tiny example, then reason, cases, exceptions and work.
${mayAsk?ASKED:''}${OFF}Length: about 150 to 230 words in total. When the learner asks for something short, 3 rows, 2 cases and 1 exception. No greeting, no repeated question, no closing offer. Do not write headings; SkillBridge adds them and draws the table.
${language==='bn'?factRules(true)+'\n':''}${HONEST}
${style(language)}
Example of the expected form, for "What is the difference between an array and a linked list?": ${example({kind:'compare'},COMPARE_EXAMPLE,language)}`;
}
// "What is recursion?" needs no rules for whole lessons and plans, which leaves more room for the answer.
const oneIdea=question=>question.length<=80&&/^(?:what(?:'s| is| are)|explain|define)\b|(?:কী|কি|কাকে বলে|মানে কী)\s*[?।]?$/i.test(question.trim())&&!/\b(?:lesson|module|topic|plan|start|course)\b|পাঠ|মডিউল|পরিকল্পনা|প্ল্যান/i.test(question);
const TEACH=/\b(?:teach|lesson|plan|explain|understand|good idea)\b|শেখান|পাঠ|পরিকল্পনা|প্ল্যান|বুঝিয়ে|বুঝিয়ে|বুঝিনি/i;
export function questionRules(language,mayAsk=true,compare=false,question='',talking=false){
    // Later in a conversation the earlier answers show the form, so the long example makes room for them.
    const short=text=>talking?text.replace(/\nExample of the expected (?:form|precision), for [\s\S]*/,''):text;
    if(compare)return short(compareRules(language,mayAsk))+'\n'+formatRules(mayAsk,compare,language);
    // "What is X?" is a concept, and a follow-up such as "which one do I take?" wants a decision, not the definitions once
    // more (28 Dec 2026). Fewer rules also leave the model room to think.
    const idea=oneIdea(question),follow=talking&&!idea&&!TEACH.test(question),only=idea?'concept':follow?'answer':'';
    let all=allRules(language,mayAsk);
    if(only)all=all.replace(/^- "([a-z_]+)": .*\n/gm,(line,kind)=>[only,'off_topic'].includes(kind)?line:'').replace('Choose kind, then send','The kind is "'+only+'", unless the message is off topic. Send');
    return short(all)+'\n'+formatRules(mayAsk,compare,language,only);
}
function allRules(language,mayAsk){
    return `Choose kind, then send only the parts that kind needs. Never send an empty part.
- "concept": the learner asks what ONE idea is, asks to be taught one idea, or says they do not understand it. Send these parts in this order: what (a plain definition), basis (one everyday thing that works the same way, and which part of it matches which part of the idea; it must really behave like the idea), importance (what real work uses it for in the field the learner asks about, and one concrete problem that happens without it), theory (how it works: its 2 to 4 parts or steps as a list, each with a bold name and what goes wrong without it; then one sentence with the mistake beginners make most often), example (one small complete example that a beginner can run or redo by hand: code of 4 to 12 lines when the idea is used in code, otherwise a real case with its numbers or a before and after; then a numbered trace of 3 to 5 short lines that follows the real values from start to final result; do not reuse the example of the supplied lesson), cases (a list of exactly 2 different situations, each with a bold name and how the idea is used there), exceptions (a list of 1 or 2, only those you are sure of: a bold situation in which it is the wrong choice, then what to do instead), practice (one real product or job task from real life and what the idea does there, in one or two sentences, no second example), check (one short question that shows whether they understood; do not answer it).
- "lesson": the learner asks to be taught a whole topic, lesson, module or part ("teach me this lesson", "explain this topic from the start", "how do I learn X"). Send these parts in this order: goal (what they will be able to do, and what they must know first), steps (a numbered list of 3 to 6 steps from easy to hard, each on its own line; each step has a bold name, the idea in one or two sentences and a tiny example), example (one small worked example that joins the steps, with its result traced; code at most 10 lines, with every #include it needs; invent a new small task for it, never the lesson's practice exercise or one of its functions), work (who uses it in a real job, and for what), mistakes (a list of 2 or 3 common mistakes, each with its fix), check (one small task or question to try now; do not answer it), next (the one thing to learn after this). Teach the supplied material when they say "this lesson", "this module" or "this part".
- "feedback": the learner shows their own plan, idea, goal or opinion and wants to know if it is good. Send these parts in this order: wrong (a list of the real gaps, most serious first), cost (what happens in real work or in a job search if they go on like this), instead (three to five numbered steps, each with a bold name, a realistic amount of time and something finished to show), next (the first thing to do today). If it is already good, say in wrong what is still missing for a professional.
- "answer": any other study question, including a follow-up and questions that ask when, which, how to, the difference, or why something happens. Send answer: the direct reply in the first sentence (for "which one", "when" or "should I" it names the choice; explain no term again that the conversation already explained), then the reason, then a tiny example with its result worked out, always when they ask for one. When they ask for one example, give exactly one and no other set of numbers in any part. Then send these parts too, unless the message only asks for a quiz question, replies to one, or is about one small slip in code: reason (why it is so, or why people use it), cases (a list of exactly 2 different situations, each in bold, and what to use or do in each), exceptions (one case where this answer does not hold, and what to do then), work (one real product or job where it matters, with what happens there). Keep answer itself short and put nothing in two parts. When there are three or more points, write them as a short list, each with a bold name of two to four words; never one long block of text. Compare things with a short list, one line for each difference. For broken code, name the exact faulty expression, say when it fails and show the corrected line as code. When they ask to be tested or quizzed, answer holds one new question about the supplied material and nothing else; when they then reply to it, say first whether the reply is right, wrong or incomplete, and why.
${mayAsk?`- "ask_first": only when you cannot give a useful answer without ONE missing fact, for example "fix my code" with no code, "is this right?" with nothing shown, or "what should I learn", "where do I start" or "make me a plan" when neither the message nor the history says what they already know or how much time they have. Send ask (one short question, and in a few words why you need it) and two to four option parts (short answers the learner can press, each a real fact about them or their problem, written as the learner would say it: "It does not compile", "It prints a wrong value", "I am a complete beginner"; never "Here is my code"). When code is missing, ask them to paste it and say what goes wrong. If the supplied lesson, module or lab already tells you what they mean, or a normal answer would help most learners, do not ask: teach.
`:`- Your previous message was a question to the learner and this message is their reply to it. Now answer their ORIGINAL question fully, using that reply. Do not ask for anything else.
`}${OFF}Length: precise, not long and not thin. One to three short sentences per part, code extra. About 130 to 200 words in total for "answer", about 260 to 360 words in total for "concept", about 170 to 240 words in total for "feedback" and about 280 to 420 words in total for "lesson". No greeting, no repeated question, no closing offer. Do not write headings; SkillBridge adds them.
${language==='bn'?factRules(false)+'\n':''}${HONEST}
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
- Read the learner's message again. Every part of it must be answered: each question, each thing to compare, and the example if they asked for one.
- A "concept" has example, cases, exceptions and practice; an "answer" to a question about an idea has reason, cases, exceptions and work.
- When the learner asks for more depth or a more exact answer, do not repeat the earlier text. Go one level further: the inner working, exact terms, a harder example traced with its result, and what the first answer left out. Up to about 350 words.
- Every result of a calculation is written as [[= expression]], also in a list or a trace. None is worked out by you.
- For each cause and effect, check the direction with small numbers: which value grows, and which one falls. Read each exception once more: a missing or extra "not" turns it into its opposite.
- Delete every percentage, score, threshold or "at least N" that is a rule of thumb. SEO, design, marketing and hiring have no such official numbers. Mark an example figure as made up.
- Correct every "always" and "never" that has an exception. In C++, if (x = 5) is true but if (x = 0) is false, so "= is always true" is wrong.
- Say until when something stays or lasts: a call keeps its values on the stack until that same call returns.
- When recursion can get too deep, the advice is a loop or an explicit stack. Tail recursion does not save the stack in JavaScript (Node.js), Python or Java. Everything recursion does can also be done with a loop and a stack, so never call it impossible without recursion.
- In a table that compares two things, each row name fits both columns: "How it is worked out", not a name that belongs to one side.
- Trace each code example once more, show its result, and include every header it uses. The part practice or work must really use the idea. At most 10 lines of code.
- Put every step, gap or mistake on its own line.
- Do not recommend retired tools: Create React App (use Vite), Google Optimize, Universal Analytics, InVision, Atom, Protractor. Name a menu, setting or web address only when the supplied material names it or you are sure it exists.
- An A/B test ends when the number of visitors fixed before the start is reached, not after a few days.
- No praise and no promise of a result, a rank or a job.`;
// Only the checks that the question can need: the model follows ten rules better than eighteen, and has more room to think.
const WHEN=[[/^- Delete every percentage/,/seo|market|design|ux|\bui\b|sector|product|hiring|career|job|interview|মার্কেটিং|ডিজাইন|চাকরি/i],[/^- An A\/B test/,/a\/b|test|experiment|market|product|পরীক্ষা/i],[/^- When recursion/,/recurs|stack|রিকার|রিকর/i],[/^- Say until when/,/recurs|stack|scope|lifetime|const|memory|pointer|রিকার/i],[/^- Do not recommend/,/react|tool|seo|market|design|test|analytics|start|app|টুল/i]];
export const finalCheck=(compare,about='',language='en')=>[(compare?FINAL_CHECK.replace(/- A "concept" has.*\n/,'- A "compare" has names, 3 or 4 row parts, example, cases and exceptions, and its example gives clearly different results.\n'):FINAL_CHECK).split('\n').filter(line=>!about||!WHEN.some(([rule,topic])=>rule.test(line)&&!topic.test(about))).join('\n'),...(language==='bn'?['- Read each Bangla sentence as a learner in Dhaka would: complete, polite (করুন, নিন, never কর or নাও), and the same meaning as its English fact. No English sentence outside code.']:[])].join('\n');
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
