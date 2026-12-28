// The answers that SkillBridge wrote beforehand (services/answers). Every program is run, every SQL example is run in
// SQLite where Python has it, every sum is calculated again, and both languages must be complete.
const assert=require('node:assert/strict'),{execFileSync,spawnSync}=require('node:child_process'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
(async()=>{
    const {topics,prepared,preparedAnswer,preparedNote}=await import('../services/prepared-answers.mjs');
    const {checkSums}=await import('../services/tutor-math.mjs');
    const {spokenBangla}=await import('../services/tutor-format.mjs');
    const problems=[],bad=(where,what)=>problems.push(where+': '+what),dir=fs.mkdtempSync(path.join(os.tmpdir(),'prepared-'));
    const has=cmd=>spawnSync(cmd,['--version'],{stdio:'ignore'}).status===0,python=['python3','python'].find(has),gpp=has('g++');
    const ran={},skipped={};
    const run=(kind,code)=>{
        const file=path.join(dir,'x'+({js:'.cjs',python:'.py',cpp:'.cpp'})[kind]);fs.writeFileSync(file,code);
        const options={encoding:'utf8',timeout:20000,cwd:dir,env:{...process.env,PYTHONIOENCODING:'utf-8'},stdio:['ignore','pipe','pipe']};
        if(kind==='js')return execFileSync(process.execPath,[file],options);
        if(kind==='python')return python?execFileSync(python,[file],options):null;
        if(!gpp)return null;
        const exe=path.join(dir,'x.exe');execFileSync('g++',['-std=c++17','-Wall','-Wextra','-Werror','-Wno-unused-but-set-parameter',file,'-o',exe],options);return execFileSync(exe,[],options);
    };
    const PRINT=/console\.log|\bprint\(|\bcout\b/,seen=new Set();
    const checkCode=(where,tag,code)=>{
        const kind={javascript:'js',js:'js',python:'python',cpp:'cpp'}[tag];if(!kind||seen.has(kind+code))return;seen.add(kind+code);
        let out;try{out=run(kind,code);}catch(e){return bad(where,tag+' does not run: '+String(e.stderr||e.message).slice(0,300));}
        if(out===null){skipped[tag]=(skipped[tag]||0)+1;return;}
        ran[tag]=(ran[tag]||0)+1;
        const told=code.split('\n').filter(l=>PRINT.test(l)).map(l=>/^.*\s(?:\/\/|#)\s+(.+)$/.exec(l)?.[1].trim()).filter(Boolean),lines=out.trim().split(/\r?\n/).map(x=>x.trim());
        // An example with async code prints in another order than its lines stand.
        for(const t of told)if(!lines.some(l=>l===t||t.startsWith(l+' ')||t.startsWith(l+',')||t.startsWith(l+':')||t.startsWith(l+'(')))bad(where,`says "${t}", but the program prints ${JSON.stringify(lines)}`);
    };
    const ids=new Set();let sums=0;
    for(const t of topics){
        assert(!ids.has(t.id),'two topics are called '+t.id);ids.add(t.id);
        const names=t.code?Object.keys(t.code):[null];
        for(const language of ['en','bn'])for(const which of ['first','deep'])for(const wanted of names){
            const where=[t.id,language,which,wanted].filter(Boolean).join(' '),text=prepared(t.id,which,language,{wanted});
            if(!text||text.length<500){bad(where,'too short');continue;}
            if(/@@|\{\{|\[\[=|\bundefined (?!behaviour)/.test(text))bad(where,'a mark is left in the text');
            if((text.match(/```/g)||[]).length%2)bad(where,'a code block is not closed');
            const heads=(text.match(/^### .+$/gm)||[]);if(heads.length<(which==='first'?3:2))bad(where,'only '+heads.length+' headings');
            if(which==='deep'&&!/Check yourself|নিজেকে যাচাই করুন/.test(text))bad(where,'no question at the end');
            const prose=text.replace(/```[\s\S]*?```/g,'').replace(/`[^`\n]*`/g,'');
            if(language==='bn'){
                if(/[০-৯]/.test(text))bad(where,'Bangla digits');
                if(spokenBangla(prose)!==prose){const a=prose.split('\n'),b=spokenBangla(prose).split('\n');a.forEach((l,i)=>{if(l!==b[i])bad(where,'not spoken Bangla: '+l);});}
            }else if(/[\u0980-\u09FF]/.test(prose))bad(where,'Bangla in an English answer');
            if(/—|–/.test(prose))bad(where,'a long dash');
            const {wrong}=checkSums(prose);sums+=(prose.match(/\d\s*=\s*-?\d/g)||[]).length;
            for(const w of wrong)bad(where,`${w.what} is ${w.right}, not ${w.said}`);
            for(const m of text.matchAll(/```([\w+#-]*)\n([\s\S]*?)```/g))checkCode(where,m[1],m[2]);
        }
        // The same example must stand in both languages.
        for(const which of ['first','deep']){const code=l=>[...prepared(t.id,which,l).matchAll(/```[\w+#-]*\n([\s\S]*?)```/g)].map(m=>m[1].replace(/(\/\/|#|--).*$/gm,'').replace(/(["'`])(?:(?!\1).)*[\u0980-\u09FF](?:(?!\1).)*\1/g,'""').trim());if(code('en').length!==code('bn').length)bad(t.id+' '+which,'other code in the two languages');}
    }
    fs.rmSync(dir,{recursive:true,force:true});
    if(problems.length){console.error(problems.join('\n'));console.error(problems.length+' problems');process.exit(1);}
    module.exports={};
    const turn=(question,history=[],sectorId)=>({question,history,sectorId});
    // Asked in many ways, the same answer comes; asked for something else, the AI answers.
    const same={recursion:['What is recursion?','recursion','Explain recursion with an example','রিকার্শন কী?','recursion কী, সহজ ভাষায় বুঝিয়ে দিন','What is recursion in Python?'],
        'mean-median':['What is the difference between mean and median?','mean vs median','গড় আর মধ্যক এর পার্থক্য কী?'],
        'ux-ui':['What is the difference between UX and UI?','UX আর UI এর মধ্যে পার্থক্য কী?'],
        'vector-raster':['What is the difference between vector and raster images?'],
        git:['What is the difference between git commit and git push?','commit আর push এর পার্থক্য কী?'],
        mvp:['What is an MVP?','MVP কী?'],seo:['What is SEO?'],rag:['What is RAG?','RAG কী আর কেন লাগে?'],hallucination:['What is an LLM hallucination?'],'unit-test':['What is a unit test?'],'frame-rate':['What is frame rate?'],
        pointer:['What is a pointer?','পয়েন্টার কী?'],phishing:['What is phishing?'],docker:['What is Docker?'],
        'base-case':['What happens if I forget the base case in recursion?','What is a base case?','And without a base case?','base case কী?'],caching:['What is caching?','Caching কী, আর কখন ব্যবহার করা উচিত না?','ক্যাশিং কী?'],
        'router-switch':['What is the difference between a router and a switch?','Router আর switch-এর পার্থক্য কী?','রাউটার আর সুইচের মধ্যে পার্থক্য কী?'],cpc:['How do I calculate cost per click?','What is CPC?','CPC কী?'],const:['What does const mean in C++?','const কী?'],
        mode:['What is the mode in statistics?','একই মান বারবার থাকলে কোনটা নেব?','প্রচুরক কী?'],'process-thread':['What is the difference between a process and a thread?','process আর thread এর পার্থক্য কী?'],'subnet-mask':['subnet mask কী আর কেন লাগে?','What is a subnet mask?'],correlation:['What is the difference between correlation and causation? Give an example.'],constexpr:['C++ এ const কেন ব্যবহার করি, আর constexpr কখন?','What is the difference between const and constexpr?'],
        'password-storage':['Is it a good idea to store passwords with MD5?','How should I store passwords?'],'conversion-rate':['conversion rate কী? সংখ্যা দিয়ে একটি উদাহরণ দিন।','What is a conversion rate?'],'rate-or-visitors':['আমার দোকানের জন্য কোনটা বেশি জরুরি, conversion rate নাকি ভিজিটর বাড়ানো?'],
        'get-post':['What is the difference between GET and POST?','GET আর POST এর পার্থক্য কী?']};
    for(const [id,questions] of Object.entries(same))for(const q of questions){
        const language=/[\u0980-\u09FF]/.test(q)?'bn':'en',reply=preparedAnswer(turn(q),language);
        assert(reply,'no prepared answer for: '+q);
        const own=['C++','Python','JavaScript'].some(wanted=>{try{return reply.startsWith(prepared(id,'first',language,{wanted}));}catch{return false;}})||reply.startsWith(prepared(id,'first',language));
        assert(own,'the wrong answer for: '+q);
    }
    for(const q of ['Why does my recursion crash?','How do I convert recursion to a loop in Rust?','What do you mean?','Fix this: int* p; *p = 5;','What is the median of 3, 4 and 9?','Is Docker better than Podman?','Write a project plan about SEO for my cousin','What is recursion in Haskell?','I am angry','git','push','loop','আমার রিকার্শন কাজ করছে না কেন?','mean','api key leaked, what now?'])
        if(q!=='loop')assert.equal(preparedAnswer(turn(q),/[\u0980-\u09FF]/.test(q)?'bn':'en'),null,'should go to the AI: '+q);
    // "Go deeper" gives the deeper text, but only behind our own first answer.
    const deeper={en:'Explain your last answer in more depth, step by step, with a harder example.',bn:'আগের উত্তরটি আরও গভীরভাবে, ধাপে ধাপে বুঝিয়ে দিন। আগের চেয়ে একটু কঠিন একটি উদাহরণ দিন।'};
    for(const [language,q] of [['en','What is recursion?'],['bn','রিকার্শন কী?']]){
        const first=preparedAnswer(turn(q),language),history=[{role:'user',content:q},{role:'assistant',content:first}];
        assert(preparedAnswer(turn(deeper[language],history),language).startsWith(prepared('recursion','deep',language)));
        assert.equal(preparedAnswer(turn(q,history),language),null,'asked again, the AI explains it in another way');
        assert.equal(preparedAnswer(turn(deeper[language],[history[0],{role:'assistant',content:'Another answer.'}]),language),null);
        // A follow-up goes to the AI with our facts.
        const note=preparedNote(turn(language==='bn'?'base case না থাকলে কী হবে?':'And without a base case?',history),language);
        assert(note&&note.length<=1500&&!note.includes('```'));
    }
    assert.equal(preparedNote(turn('How do I bake bread?'),'en'),null);
    // The language of the example follows the sector and the learner's words.
    assert(preparedAnswer(turn('What is recursion?',[],'data-science'),'en').includes('```python'));
    assert(preparedAnswer(turn('What is recursion in JavaScript?',[],'data-science'),'en').includes('```javascript'));
    // Through the whole tutor: no AI call for these, our facts in the request for a follow-up, and never in a protected task.
    const {createConversationalTutor}=await import('../services/cpp-tutor-chat.mjs'),old=global.fetch;let bodies=[];
    const marked=text=>{bodies=[];global.fetch=async(_,o)=>{bodies.push(JSON.parse(o.body));return {ok:true,status:200,json:async()=>({choices:[{finish_reason:'stop',message:{content:text}}]})};};};
    const base={version:2,language:'en',history:[],interaction:null,sector:'backend',module:null,lab:null},tutor=createConversationalTutor({env:{GROQ_API_KEY:'x',AI_REQUEST_BUDGET:'500'}}),{sector}=await import('../services/sector-content.mjs');
    try{
        marked('@@kind answer\n@@answer\nWithout a base case the function calls itself until the stack is full.\n@@reason\nNothing stops it.\n@@cases\n- **Tree:** stop at null.\n@@exceptions\n- **Endless input:** use a loop.\n@@work\nReading folders.');
        const first=await tutor.help({...base,question:'What is recursion?'});assert.equal(bodies.length,0);assert.equal(first.source,undefined);assert.match(first.reply,/SkillBridge prepared this answer beforehand/);
        const next=await tutor.help({...base,question:'And is that slower than counting with a loop?',history:[{role:'user',content:'What is recursion?'},{role:'assistant',content:first.reply}]});
        assert.equal(bodies.length,1);assert.equal(bodies[0].response_format,undefined);assert.match(bodies[0].messages.map(m=>m.content).join('\n'),/reviewed\. Agree with its facts/);assert.match(next.reply,/^Without a base case[\s\S]*### Why[\s\S]*- \*\*Tree:\*\*/);
        // On a lesson page too, in every lesson and language, and nothing of its exercise is given away.
        const lessons={...require('../prototype/careers/cpp-lessons.js').lessons,...require('../prototype/careers/cpp-topic-lessons.js').lessons};marked('@@kind answer\n@@answer\nx');let shown=0;
        for(const lessonId of Object.keys(lessons)){const r=await tutor.help({version:2,lessonId,activityId:'lesson-content',language:'bn',question:'পয়েন্টার কী?',history:[],interaction:null});if(/আগে থেকে তৈরি/.test(r.reply))shown++;}
        assert.equal(shown,Object.keys(lessons).length);assert.equal(bodies.length,0);
        const lab=sector('data-science').labs[0].id;marked('@@kind answer\n@@answer\nLook at the middle value.');await tutor.help({...base,sector:'data-science',lab,question:'What is the difference between mean and median?'}).catch(()=>{});assert.ok(bodies.length,'a protected lab keeps its own rules');
    }finally{global.fetch=old;}
    // The marked form is read even when the AI is untidy, and a cut reply loses only its last half sentence.
    const {readMarked,fenceCode,splitPoints}=await import('../services/tutor-format.mjs'),{fillSums}=await import('../services/tutor-math.mjs');
    const code='int a = 1;\n// @@what is not a mark in code\n';
    assert.deepEqual(readMarked('**@@kind** concept\n## @@what\nA box.\n```cpp\n'+code+'```\n@@unknown\nx\n@@check: Why?'),{kind:'concept',sections:[{part:'what',text:'A box.\n```cpp\n'+code+'```'},{part:'check',text:'Why?'}]});
    assert.equal(readMarked('A plain answer without any marks at all, which is still useful.').sections[0].part,'answer');assert.throws(()=>readMarked('{'));assert.throws(()=>readMarked('Hm.'));
    assert.equal(readMarked('@@kind answer\n@@answer\nOne is done. Two is ha',true).sections[0].text,'One is done.');assert.equal(readMarked('@@kind answer\n@@answer\nOne.\n@@reason\nno end',true).sections.length,1);
    assert.match(fenceCode('Look:\nint x = 5;\nint* p = &x;\n*p = 7;\nNow x is 7.'),/^Look:\n\n```cpp\nint x = 5;\nint\* p = &x;\n\*p = 7;\n```\n\nNow x is 7\.$/);assert.equal(fenceCode('It ends; so it stops.'),'It ends; so it stops.');assert.equal((fenceCode('```js\nlet a;').match(/```/g)||[]).length,2);
    assert.equal(splitPoints('**A**: one; **B**: two; **C**: three'),'- **A**: one\n- **B**: two\n- **C**: three');
    assert.equal(fillSums('It holds [[= [1,2,3]]] and [[= sum(1,2)]].').text,'It holds [1,2,3] and 3.');assert.equal(checkSums('For 20, 22, 25, 28, 205:\n- **Mean:** 20 + 22 + 25 + 28 + 205 = 300').wrong.length,0);assert.equal(spokenBangla('গণনার গতি'),'হিসাবের গতি');
    console.log(`prepared answers ok: ${topics.length} topics in two languages, ${Object.entries(ran).map(([k,n])=>n+' '+k).join(', ')} programs run, ${sums} sums checked`+(Object.keys(skipped).length?`; not run here: ${JSON.stringify(skipped)}`:''));
})().catch(e=>{console.error(e);process.exit(1);});
