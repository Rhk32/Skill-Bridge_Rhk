const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const http = require('node:http');
const {spawn} = require('node:child_process');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '../prototype');
const assessment = require('../prototype/cpp-assessment.js');
const ratings = {cpp_basics:3,dsa:1,debugging:1,git:1};
const baseline = assessment.score('baseline', Object.fromEntries(assessment.bank.baseline.map(q=>[q.id,q.correctIndex])), ratings);
let requests=0, reviews=0, fail=false, groups=0;
let tutorRequests=0,tutorMode='success',tutorBodies=[];
let tutorModelCalls=0;
let liveCalls=[],liveFail=false;
let careerCalls=0,careerMode='success',careerBodies=[];
const tutorActivities=require('../prototype/careers/cpp-lesson-activities.js').cpp_basics.activities;
const tutorChallenges=require('../prototype/careers/cpp-code-challenges.js');
const tutorProtection=import('../services/cpp-tutor-protection.mjs');
const plan = n => ({summary:'Mock personalized exercise set '+n,tasks:['cpp_basics','dsa','git'].map(skill_id=>({skill_id,title:skill_id+' exercise '+n,detail:'Work through example input and explain your solution.',proof:'Show the solution and edge cases.'}))});
const server = http.createServer(async (req,res)=>{
    if(req.url==='/data/industry-evidence.v1.json'){res.setHeader('Content-Type','application/json');res.end(fs.readFileSync(path.join(root,'../data/industry-evidence.v1.json')));return;}
    if(req.url==='/data/job-adverts.v1.json'){res.setHeader('Content-Type','application/json');res.end(fs.readFileSync(path.join(root,'../data/job-adverts.v1.json')));return;}
    if(req.url.startsWith('/api/jobs/live')){
        liveCalls.push(req.url);res.writeHead(liveFail?503:200,{'Content-Type':'application/json'});
        const job=(title,level,skills)=>({title,company:'Mock company',url:'https://himalayas.app/companies/mock/jobs/'+level,posted:new Date(Date.now()-7200000).toISOString(),expires:null,type:'Full Time',places:[],placeCount:0,level,salary:null,skills});
        res.end(JSON.stringify(liveFail?{error:'down'}:{source:{name:'Himalayas',url:'https://himalayas.app'},checkedAt:new Date().toISOString(),stale:false,jobs:[job('Junior <b>Developer</b>','entry',['python','git','sql']),job('Senior Developer','senior',['kubernetes','cloud'])]}));return;
    }
    if(req.url==='/api/career/guide'){
        careerCalls++;let raw='';for await(const part of req)raw+=part;const data=JSON.parse(raw);careerBodies.push(data);
        setTimeout(()=>{res.setHeader('Content-Type','application/json');res.statusCode=careerMode==='fail'?503:200;res.end(JSON.stringify(careerMode==='fail'?{error:'Unavailable'}:{guide:{reply:data.language==='bn'?'**পরামর্শ:** ছোট project দিয়ে শুরু করুন। এটি চাকরির নিশ্চয়তা নয়।':'**Suggestion:** explore daily work with a small project. <script>window.careerInjected=true</script>',careerIds:['backend']}}));},180);return;
    }
    if(req.url==='/api/cpp/tutor/config'){res.setHeader('Content-Type','application/json');res.end(JSON.stringify({inputChars:3000,historyMessages:16,historyChars:16000,outputChars:16000,timeoutMs:20000}));return;}
    if(req.url==='/api/cpp/tutor'){
        tutorRequests++;let body='';for await(const chunk of req)body+=chunk;tutorBodies.push(JSON.parse(body));
        const mode=tutorMode;
        const data=tutorBodies.at(-1);
        const {solutionRequest,guidedReply}=await tutorProtection;
        const challengeId=tutorActivities.find(a=>a.id===data.activityId)?.challengeId;
        if(data.version===2&&challengeId&&solutionRequest(data.question)){res.writeHead(200,{'Content-Type':'application/json'});res.end(JSON.stringify({help:{reply:guidedReply(tutorChallenges[challengeId],data.language),source:'guided'}}));return;}
        tutorModelCalls++;
        const formatted='# Simple example\n\n**coins** is a value. Use `int& alias` for another name.\n\n```cpp\nint original = 3;\nint& alias = original;\nstd::cout << original;\n```\n\n- Trace the names\n- Try a different example\n\n1. Predict\n2. Check\n\n<img src=x onerror="window.tutorInjected=true">\n[unsafe](javascript:alert(1))';
        setTimeout(()=>{res.writeHead(mode==='rate'?429:mode==='protected'?502:200,{'Content-Type':'application/json'});res.end(JSON.stringify(mode==='rate'?{error:'Demo limit'}:mode==='protected'?{error:'AI is temporarily unavailable.'}:{help:mode==='invalid'?{reply:42}:data.version===2?{reply:mode==='markdown'?formatted:(data.language==='bn'?'বাংলা ব্যাখ্যা: ':'Dynamic explanation: ')+data.question+' | Recent turns: '+data.history.length+' <img src=x onerror="window.tutorInjected=true">'}:{hintId:'parameter'}}));},300);
        return;
    }
    if(req.url==='/api/cpp/plan') {
        requests++; req.resume(); const n=requests;
        setTimeout(()=>{res.writeHead(fail?503:200,{'Content-Type':'application/json'});res.end(JSON.stringify(fail?{error:'Mock service unavailable'}:{plan:plan(n)}));},220);
        return;
    }
    if(req.url==='/api/cpp/review') {reviews++;req.resume();res.setHeader('Content-Type','application/json');res.end(JSON.stringify({review:{language:'en',verdict:'has_mistakes',summary:'Empty input is not handled.',requirements:[{requirement:'Handle empty input',result:'wrong'}],lines:[{from:1,to:1,code:'int x;',does:'Creates x.',mark:'mistake'}],mistakes:[{line:1,code:'int x;',wrong:'x has no value',why:'It prints garbage',hint:'What does x start as?',fix:'int x = 0;'}],weaknesses:['No boundary test'],test:{input:'Empty vector',expected:'0'},next:'Practise boundary cases'}}));return;}
    const file=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname);
    if(!file.startsWith(root+path.sep)){res.writeHead(403);res.end();return;}
    try {const data=fs.readFileSync(file);res.setHeader('Content-Type',file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':'text/html');res.end(data);} catch {res.writeHead(404);res.end();}
});
const pause=ms=>new Promise(r=>setTimeout(r,ms));
async function until(fn,message,tries=120){for(let i=0;i<tries;i++){if(await fn())return;await pause(40);}throw Error(message);}
(async()=>{
    const executable=[process.env.CHROME_PATH,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].filter(Boolean).find(fs.existsSync);
    assert.ok(executable,'Chrome or Edge must already be installed (or set CHROME_PATH); no packages are installed by this test.');
    await new Promise(r=>server.listen(0,'127.0.0.1',r));
    const origin='http://127.0.0.1:'+server.address().port;
    const profile=fs.mkdtempSync(path.join(os.tmpdir(),'skillbridge-ui-'));
    const chrome=spawn(executable,['--headless=new','--no-sandbox','--disable-gpu','--disable-extensions','--disable-background-networking','--no-first-run','--no-default-browser-check','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{windowsHide:true,stdio:'ignore'});
    let ws;
    try {
        let port;
        await until(()=>{try{port=fs.readFileSync(path.join(profile,'DevToolsActivePort'),'utf8').split('\n')[0];return /^\d+$/.test(port);}catch{return false;}},'Browser did not start',300);
        const targets=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();
        ws=new WebSocket(targets.find(t=>t.type==='page').webSocketDebuggerUrl);
        await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;setTimeout(()=>j(Error('WebSocket open timeout')),10000).unref();});
        let id=0;const pending=new Map(),errors=[],dialogs=[];
        ws.onmessage=e=>{const data=JSON.parse(e.data);if(data.id){const p=pending.get(data.id);if(!p)return;pending.delete(data.id);data.error?p.reject(Error(data.error.message)):p.resolve(data.result);}else if(data.method==='Page.javascriptDialogOpening'){dialogs.push(data.params.type);ws.send(JSON.stringify({id:++id,method:'Page.handleJavaScriptDialog',params:{accept:true}}));}else if(data.method==='Runtime.exceptionThrown')errors.push(data.params.exceptionDetails.text);};
        const send=(method,params={})=>new Promise((resolve,reject)=>{const n=++id;const timer=setTimeout(()=>reject(Error('CDP timeout: '+method)),10000); pending.set(n,{resolve:v=>{clearTimeout(timer);resolve(v)},reject:e=>{clearTimeout(timer);reject(e)}});ws.send(JSON.stringify({id:n,method,params}));});
        const evaluate=async expression=>{const result=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(result.exceptionDetails)throw Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);return result.result.value;};
        const click=selector=>evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`);
        const text=selector=>evaluate(`document.querySelector(${JSON.stringify(selector)}).textContent`);
        const load=async url=>{const old=await evaluate('performance.timeOrigin');/* Same-document hash navigation followed by an immediate reload raced in newer Chrome; leave the document first so every load is a fresh page load. */if((await evaluate('location.href')).split('#')[0]===url.split('#')[0])await send('Page.navigate',{url:'about:blank'});await send('Page.navigate',{url});await until(async()=>{try{return await evaluate(`performance.timeOrigin!==${old} && document.readyState==='complete' && !!document.querySelector('.platform-nav')`)}catch{return false}},'Page did not load');};
        const test=async(name,fn)=>{await fn();groups++;console.log('PASS',name);};
        await send('Runtime.enable');await send('Page.enable');
        await send('Emulation.setDeviceMetricsOverride',{width:1280,height:900,deviceScaleFactor:1,mobile:false});
        await load(origin+'/cpp.html#practice');
        await evaluate(`localStorage.setItem('skillbridge.cpp.ratings.v1',${JSON.stringify(JSON.stringify({ratings}))})`);
        // Save through the model's own versioned storage API to match its current schema.
        await evaluate(`CppAssessment.append(${JSON.stringify(baseline)})`);
        await test('loading guards repeated clicks; success changes to View and scrolls below sticky header',async()=>{
            assert.match(await text('#generate-cpp-ai-plan'),/Create my exercises/);
            await click('#generate-cpp-ai-plan');
            assert.equal(await evaluate(`document.querySelector('#generate-cpp-ai-plan').disabled`),true);
            assert.equal(await evaluate(`document.querySelector('#cpp-ai-loading').hidden`),false);
            assert.match(await text('#cpp-ai-plan-status'),/Generating your personalised exercises/);
            await evaluate(`for(let i=0;i<8;i++)document.querySelector('#generate-cpp-ai-plan').click()`);
            await until(async()=>/View My/.test(await text('#generate-cpp-ai-plan')),'Generation failed');
            assert.equal(requests,1);
            await pause(700); assert.ok(await evaluate(`((h,o)=>h.right<=o.left||o.top>=h.bottom)(document.querySelector('.sticky-platform-header').getBoundingClientRect(),document.querySelector('#cpp-ai-plan-output').getBoundingClientRect()) && document.querySelector('#cpp-ai-plan-output').getBoundingClientRect().top < innerHeight`),'Exercises visible below sticky header');
            assert.equal(await evaluate(`document.activeElement.id`),'cpp-ai-plan-output');
            await click('#generate-cpp-ai-plan');assert.equal(requests,1);
        });
        await test('saved solutions and View state survive refresh without a new AI request; review remains connected',async()=>{
            await evaluate(`document.querySelector('#cpp-ai-plan-output textarea').value='int main() { return 0; }'; [...document.querySelectorAll('#cpp-ai-plan-output button')].find(b=>b.textContent==='Save My Solution').click()`);
            await load(origin+'/cpp.html#practice');
            assert.equal(await text('#generate-cpp-ai-plan'),'View My Exercises');assert.equal(requests,1);
            assert.equal(await evaluate(`document.querySelector('#cpp-ai-plan-output textarea').value`),'int main() { return 0; }');
            await evaluate(`[...document.querySelectorAll('#cpp-ai-plan-output button')].find(b=>b.textContent==='Review My Code with AI').click()`);
            await until(()=>reviews===1,'Review request missing');
            await until(()=>evaluate(`!!document.querySelector('.code-review .code-review-lines li.is-mistake')`),'The line-by-line review is not shown');
            assert.equal(await evaluate(`document.querySelector('.code-review details').open`),false,'the corrected line waits for a click');assert.match(await text('.code-review .chat-live'),/It can contain mistakes/);
        });
        await test('regeneration requires confirmation, cancel costs no request, and archives saved work plus current drafts',async()=>{
            await click('#regenerate-cpp-exercises');assert.equal(requests,1);
            await click('#cancel-cpp-regeneration');assert.equal(requests,1);
            await evaluate(`document.querySelector('#cpp-ai-plan-output textarea').value='unsaved valuable draft'`);
            await click('#regenerate-cpp-exercises');await click('#confirm-cpp-regeneration');
            await click('#confirm-cpp-regeneration');await click('#regenerate-cpp-exercises');
            await until(()=>evaluate(`!document.querySelector('#generate-cpp-ai-plan').disabled`),'Regeneration did not finish');
            assert.equal(requests,2);
            const history=await evaluate(`JSON.parse(localStorage.getItem('skillbridge.cpp.aiHistory.v1'))`);
            assert.equal(history.length,1);assert.equal(history[0].drafts[0],'unsaved valuable draft');assert.equal(history[0].work.solutions[0],'int main() { return 0; }');
            assert.match(await text('#cpp-ai-history'),/unsaved valuable draft/);
            await load(origin+'/cpp.html#practice');assert.match(await text('#cpp-ai-history'),/unsaved valuable draft/);
        });
        await test('failed regeneration preserves plan, saved solutions and drafts; initial failure re-enables Generate',async()=>{
            fail=true;
            const old=await evaluate(`localStorage.getItem('skillbridge.cpp.aiPlan.v1')`);
            await evaluate(`document.querySelector('#cpp-ai-plan-output textarea').value='keep me'`);
            await click('#regenerate-cpp-exercises');await click('#confirm-cpp-regeneration');
            await until(()=>evaluate(`!document.querySelector('#generate-cpp-ai-plan').disabled`),'Error not handled');
            assert.match(await text('#cpp-ai-plan-status'),/Mock service unavailable/);
            assert.equal(await evaluate(`localStorage.getItem('skillbridge.cpp.aiPlan.v1')`),old);
            assert.equal(await evaluate(`document.querySelector('#cpp-ai-plan-output textarea').value`),'keep me');
            assert.equal(await text('#generate-cpp-ai-plan'),'View My Exercises');
            await evaluate(`localStorage.removeItem('skillbridge.cpp.aiPlan.v1')`);await load(origin+'/cpp.html#practice');
            await click('#generate-cpp-ai-plan');await until(()=>evaluate(`!document.querySelector('#generate-cpp-ai-plan').disabled`),'Initial error not handled');
            assert.equal(await text('#generate-cpp-ai-plan'),'Create my exercises');
        });
        await test('corrupt history stops regeneration before an AI request and preserves existing data',async()=>{
            await evaluate(`localStorage.setItem('skillbridge.cpp.aiPlan.v1',${JSON.stringify(JSON.stringify({plan:plan(2)}))}); localStorage.setItem('skillbridge.cpp.aiHistory.v1','broken')`);await load(origin+'/cpp.html#practice');
            const count=requests;await click('#regenerate-cpp-exercises');await click('#confirm-cpp-regeneration');
            await until(()=>evaluate(`!document.querySelector('#generate-cpp-ai-plan').disabled`),'Corrupt storage not handled');
            assert.equal(requests,count);assert.equal(await evaluate(`localStorage.getItem('skillbridge.cpp.aiHistory.v1')`),'broken');
        });
        await test('question legends, options and code fit cards across baseline, follow-up and knowledge checks in both themes and mobile',async()=>{
            for(const width of [1280,390])for(const theme of ['light','dark']){
                await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width===390});
                await load(origin+'/cpp.html#assessment'); await evaluate(`localStorage.setItem('skillbridge.cpp.baseline.v1',JSON.stringify({careerId:'cpp',score:0,totalQuestions:4,results:CPP_BASELINE_QUESTIONS.map(q=>({questionId:q.id,skillId:q.skillId,isCorrect:false})),completedAt:new Date().toISOString()}))`);
                await evaluate(`document.querySelector('#fixed-diagnostic').open=true`);
                await evaluate(`localStorage.setItem('skillbridge.cpp.theme.v1',${JSON.stringify(theme)})`);
                // Toggle through the actual theme control when necessary.
                if(await evaluate(`document.documentElement.dataset.cppTheme`)!==theme)await click('.theme-toggle');
                for(const route of ['assessment','followup','legacy']){
                    await evaluate(`location.hash=${JSON.stringify(route)}`);await pause(60);
                    for(let page=0;page<4;page++){
                        const result=await evaluate(`(()=>{const cards=[...document.querySelectorAll('fieldset.skill-card')].filter(c=>c.getBoundingClientRect().height>0);return cards.map(c=>{const r=c.getBoundingClientRect(),l=c.querySelector('legend').getBoundingClientRect();return {inside:l.left>=r.left&&l.top>=r.top&&l.right<=r.right+1&&l.bottom<=r.bottom,options:[...c.querySelectorAll('label')].every(o=>o.getBoundingClientRect().top>=l.bottom-1),code:[...c.querySelectorAll('pre')].every(p=>{const b=p.getBoundingClientRect();return b.left>=r.left&&b.right<=r.right+1&&b.top>=l.bottom-1&&b.bottom<=r.bottom})}})})()`);
                        assert.ok(result.length>=4,route+' visible questions');assert.ok(result.every(r=>r.inside&&r.options&&r.code),`${route} ${width} ${theme} headings outside cards`);
                        await evaluate(`[...document.querySelectorAll('#${route==='assessment'?'cpp-assessment-form':'expanded-followup-form'} .question-navigation button')].find(b=>b.textContent==='Next subject')?.click()`);
                    }
                }
                await load(origin+'/cpp-lesson.html?skill=cpp_basics#check');
                await evaluate(`document.querySelector('#lesson-check-fields').disabled=false`);
                const checks=await evaluate(`(()=>{return [...document.querySelectorAll('fieldset.lesson-check')].map(c=>{const r=c.getBoundingClientRect(),l=c.querySelector('legend').getBoundingClientRect();return l.left>=r.left&&l.top>=r.top&&l.right<=r.right+1&&l.bottom<=r.bottom})})()`);
                assert.equal(checks.length,2);assert.ok(checks.every(Boolean));
                assert.equal(await evaluate(`document.documentElement.scrollWidth<=innerWidth`),true,'No mobile horizontal page overflow');
            }
        });
        const activity=async id=>{await until(()=>evaluate(`document.querySelector('.activity-view')?.dataset.activityId===${JSON.stringify(id)}`),'Activity '+id+' missing');await pause(210);};
        const next=async id=>{await until(()=>evaluate(`!document.querySelector('[data-player-next]').disabled`),'Next remained locked');await click('[data-player-next]');await activity(id);};
        const challengeClick=async selector=>click('.code-challenge '+selector);
        const activateByKeyboard=async selector=>{
            await send('Page.bringToFront');
            await until(()=>evaluate('(()=>{const node=document.querySelector('+JSON.stringify(selector)+');if(!node||node.disabled)return false;node.scrollIntoView({block:"nearest"});node.focus();return document.activeElement===node})()'),'Keyboard target must hold focus: '+selector);
            await send('Input.dispatchKeyEvent',{type:'keyDown',text:String.fromCharCode(13),key:'Enter',code:'Enter',windowsVirtualKeyCode:13});
            await send('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});
        };
        await test('player gates future hashes and practice, retains Think First evidence and restores language',async()=>{
            await load(origin+'/cpp-lesson.html?skill=cpp_basics#activity=summary');await activity('think');
            assert.equal(await evaluate(`document.querySelector('[data-player-next]').disabled`),true);
            await evaluate(`location.hash='practice'`);await activity('think');
            assert.equal(await evaluate(`document.querySelector('#interactive-think-answer-button').disabled`),true);
            await evaluate(`document.querySelector('#interactive-think-form').requestSubmit()`);assert.equal(await evaluate(`CppLessonEvidence.read().lessons.cpp_basics.events.length`),0);
            await click('#interactive-think-form input[value="1"]');await evaluate(`document.querySelector('#interactive-think-form').requestSubmit()`);await click('#interactive-think-hint-button');
            await evaluate(`document.querySelector('#interactive-language').value='bn';document.querySelector('#interactive-language').dispatchEvent(new Event('change'))`);
            assert.equal(await evaluate(`document.querySelector('#interactive-think-form input[value="1"]').checked`),true);
            await load(origin+'/cpp-lesson.html?skill=cpp_basics#lesson');await activity('think');assert.equal(await evaluate(`document.querySelector('#interactive-language').value`),'bn');
            await next('concept-1');assert.equal(await evaluate(`document.querySelectorAll('.activity-view').length`),1);assert.equal(await evaluate(`document.querySelectorAll('.interactive-example').length`),0);
        });
        await test('focused example/challenge activities enforce gates and preserve independent Challenge 1 success',async()=>{
            await next('example-1');assert.equal(await evaluate(`document.querySelectorAll('.interactive-example').length`),1);assert.equal(await text('.example-output'),'12 15');
            await next('challenge-1');await evaluate(`location.hash='activity=challenge-3'`);await activity('challenge-1');
            assert.equal(await evaluate(`document.querySelector('[data-player-next]').disabled`),true);
            await activateByKeyboard('.code-challenge [data-block-id="block-c"]');await challengeClick('[data-challenge-action="check"]');
            assert.equal(await evaluate(`CppLessonEvidence.read().lessons.cpp_basics.challenges['cpp.copy-reference.coins.v1'].summary.status`),'solved_independently');
            await challengeClick('[data-challenge-action="continue"]');await activity('concept-2');
            await load(origin+'/cpp-lesson.html?skill=cpp_basics#lesson');await activity('concept-2');
            await click('[data-player-previous]');await activity('challenge-1');assert.equal(await evaluate(`document.querySelector('.code-challenge [data-challenge-action="check"]').disabled`),true);
            await next('concept-2');await next('example-2');assert.equal(await text('.example-output'),'4\n7');await next('challenge-2');
        });
        await test('sequencing supports incorrect order, removal, refresh recovery, language changes and assisted success',async()=>{
            await activateByKeyboard('.code-challenge [data-block-id="sequence-reference"]');
            for(const id of ['sequence-start','sequence-copy'])await challengeClick('[data-block-id="'+id+'"]');
            await challengeClick('[data-challenge-action="check"]');
            assert.equal(await evaluate(`CppLessonEvidence.read().lessons.cpp_basics.challenges['cpp.parameters.sequence.v1'].summary.firstAttemptCorrect`),false);
            await load(origin+'/cpp-lesson.html?skill=cpp_basics#lesson');await activity('challenge-2');assert.equal(await evaluate(`document.querySelectorAll('.challenge-sequence li').length`),3);
            await evaluate(`document.querySelector('#interactive-language').value='en';document.querySelector('#interactive-language').dispatchEvent(new Event('change'))`);
            assert.match(await text('.code-challenge [data-challenge-feedback]'),/selected order/);
            await challengeClick('[data-sequence-index="0"]');assert.equal(await evaluate(`document.querySelectorAll('.challenge-sequence li').length`),2);
            await challengeClick('[data-block-id="sequence-reference"]');await challengeClick('[data-challenge-action="check"]');
            assert.equal(await evaluate(`CppLessonEvidence.read().lessons.cpp_basics.challenges['cpp.parameters.sequence.v1'].summary.status`),'solved_with_assistance');
            await next('concept-3');await next('example-3');assert.equal(await text('.example-output'),'Balance: 70');await next('challenge-3');
        });
        await test('multiple blanks support individual edits, graduated feedback and explained reveal without invented correctness',async()=>{
            await activateByKeyboard('.code-challenge [data-blank-id="parameter"]');await activateByKeyboard('.code-challenge [data-block-id="param-copy"]');
            for(const [blank,block] of [['update','add-cost'],['call','snapshot-call']]){await challengeClick('[data-blank-id="'+blank+'"]');await challengeClick('[data-block-id="'+block+'"]');}
            await challengeClick('[data-challenge-action="check"]');assert.equal(await evaluate(`document.querySelectorAll('.code-challenge [data-challenge-guidance] p').length`),1);
            await challengeClick('[data-blank-id="parameter"]');await challengeClick('[data-block-id="param-ref"]');
            await challengeClick('[data-challenge-action="check"]');assert.equal(await evaluate(`document.querySelectorAll('.code-challenge [data-challenge-guidance] p').length`),2);
            await challengeClick('[data-challenge-action="check"]');await challengeClick('[data-challenge-action="reveal"]');
            const record=await evaluate(`CppLessonEvidence.read().lessons.cpp_basics.challenges['cpp.parameters.budget.v1']`);assert.equal(record.type,'multi');assert.equal(record.summary.status,'solution_revealed');assert.equal(record.summary.finalCorrect,false);assert.equal(record.summary.firstAttemptCorrect,false);
            await next('comparison');assert.equal(await evaluate(`document.querySelectorAll('.activity-columns section').length`),2);await next('knowledge');
        });
        await test('final knowledge check is fully localized, reuses original scoring and yields a factual learning summary',async()=>{
            await evaluate(`document.querySelector('#interactive-language').value='bn';document.querySelector('#interactive-language').dispatchEvent(new Event('change'))`);
            assert.match(await text('#lesson-check-form'),/[\u0980-\u09FF]/);assert.match(await text('#lesson-questions fieldset:nth-child(1) legend'),/a = 6/);
            assert.equal(await evaluate(`document.querySelector('[data-player-next]').disabled`),true);
            await click('#mark-studied');await click('#interactive-check-form input[value="1"]');await evaluate(`document.querySelector('#interactive-check-form').requestSubmit()`);
            await click('#lesson-check-form input[name="check-0"][value="0"]');await click('#lesson-check-form input[name="check-1"][value="1"]');await evaluate(`document.querySelector('#lesson-check-form').requestSubmit()`);
            assert.equal(await evaluate(`readCppLearning().cpp_basics.check.score`),1);assert.equal(await evaluate(`readCppLearning().cpp_basics.check.passed`),false);assert.match(await text('#lesson-check-feedback'),/[\u0980-\u09FF]/);
            await next('summary');const metrics=await evaluate(`[...document.querySelectorAll('.learning-summary dd')].map(n=>n.textContent)`);assert.deepEqual(metrics.slice(0,4),['3/3','1','1','1']);assert.match(await text('.activity-view'),/1\/2/);
        });
        await test('review, browser history and corrected original checks preserve first-attempt evidence and roadmap compatibility',async()=>{
            const initial=await evaluate(`CppLessonEvidence.read().lessons.cpp_basics.challenges['cpp.parameters.sequence.v1'].summary.firstAttemptCorrect`);
            await click('.activity-view ul button');await activity('challenge-2');
            await evaluate('history.back()');await activity('summary');await evaluate('history.forward()');await activity('challenge-2');
            await evaluate(`location.hash='activity=knowledge'`);await activity('knowledge');await click('#lesson-check-form input[name="check-1"][value="2"]');await evaluate(`document.querySelector('#lesson-check-form').requestSubmit()`);
            assert.equal(await evaluate(`readCppLearning().cpp_basics.check.passed`),true);await next('summary');
            assert.equal(await evaluate(`CppLessonEvidence.read().lessons.cpp_basics.challenges['cpp.parameters.sequence.v1'].summary.firstAttemptCorrect`),initial);
            const dialogsBeforeRefresh=dialogs.length;await load(origin+'/cpp-lesson.html?skill=cpp_basics#lesson');assert.equal(dialogs.length,dialogsBeforeRefresh,'Saved Bangla checks must not trigger unsaved-work warnings');await activity('summary');assert.match(await text('.activity-view'),/2\/2/);
            await click('.activity-view a[href="#practice"]');await until(()=>evaluate(`document.body.dataset.activity==='practice'`),'Practice route unavailable');assert.ok(await evaluate(`document.querySelector('#lesson-exercise-output textarea')!==null`));
        });
        await test('player uses desktop width, remains mobile-safe, respects reduced motion and ignores rapid navigation clicks',async()=>{
            for(const width of [1440,768,390])for(const theme of ['light','dark']){
                await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<740});
                await load(origin+'/cpp-lesson.html?skill=cpp_basics#activity=concept-1');await activity('concept-1');if(await evaluate('document.documentElement.dataset.cppTheme')!==theme)await click('.theme-toggle');
                assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth'),true);if(width===1440)assert.ok(await evaluate(`document.querySelector('.page-shell').getBoundingClientRect().width>1000`));
                await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
                await evaluate(`for(let i=0;i<8;i++)document.querySelector('[data-player-next]').click()`);await activity('example-1');
                assert.equal(await evaluate(`getComputedStyle(document.querySelector('.activity-view')).animationName`),'none');
                await next('challenge-1');assert.equal(await evaluate('document.documentElement.scrollWidth<=innerWidth'),true);
                await until(()=>evaluate(`!document.querySelector('[data-player-previous]').disabled`),'Previous remained locked');
                await activateByKeyboard('[data-player-previous]');await activity('example-1');
            }
            await send('Emulation.setEmulatedMedia',{features:[]});await load(origin+'/cpp-lesson.html?skill=git#lesson');assert.equal(await evaluate(`document.querySelector('.activity-view')===null`),true);
        });

        await test('lesson practice rejects broad-competency vowel tasks, restores authored work and leaves general AI caching/review intact',async()=>{
            await load(origin+'/cpp-lesson.html?skill=cpp_basics#lesson');
            const fixtures=await evaluate(`(()=>{
                localStorage.setItem(CppLessonEvidence.languageKey,'en');
                const general={summary:'General competency practice',tasks:[{skill_id:'cpp_basics',title:'Count vowels in a string',detail:'Count vowels in an input string.',proof:'Previously requested screenshot'},...['dsa','git'].map(skill_id=>({skill_id,title:'General '+skill_id,detail:'General practice',proof:'Text result'}))]};
                const planRecord=JSON.stringify({plan:general});const generalWork=JSON.stringify({planSignature:JSON.stringify(general),solutions:{0:'// preserved vowel solution'}});
                localStorage.setItem('skillbridge.cpp.aiPlan.v1',planRecord);localStorage.setItem('skillbridge.cpp.work.v1',generalWork);
                const authored={summary:'Guided practice',tasks:[{skill_id:'cpp_basics',title:'Update a score through a reference',detail:"Write void addBonus(int& score, int bonus). Demonstrate that score = 10 becomes 15 after a bonus of 5. Also test bonus 0 and bonus -3. Add a pass-by-value version and explain why it does not update the caller's score.",proof:'Submit the C++ functions, a main function with the three tests, and a short explanation.'}]};
                localStorage.setItem('skillbridge.cpp.lessonWork.cpp_basics.v1',JSON.stringify({planSignature:JSON.stringify(authored),solutions:{0:'// preserved reference solution'}}));
                return {planRecord,generalWork,progress:localStorage.getItem('skillbridge.cpp.learning.v1'),assessment:localStorage.getItem('skillbridge.cpp.assessments.v2')};
            })()`);
            const beforeRequests=requests;
            for(let visit=0;visit<2;visit++){
                await load(origin+'/cpp-lesson.html?skill=cpp_basics#practice');
                assert.match(await text('#lesson-exercise-output'),/Increase a Score Using a Function/);
                assert.doesNotMatch(await text('#lesson-exercise-output'),/vowel/i);
                assert.match(await text('#practice-source'),/exercise was written for this lesson/);
                assert.match(await text('#lesson-exercise-output'),/File and screenshot uploads are not supported/);
                assert.equal(await evaluate(`document.querySelector('#lesson-exercise-output textarea').value`),'// preserved reference solution');
                assert.equal(await evaluate(`localStorage.getItem('skillbridge.cpp.aiPlan.v1')`),fixtures.planRecord);
                assert.equal(await evaluate(`localStorage.getItem('skillbridge.cpp.work.v1')`),fixtures.generalWork);
                assert.equal(await evaluate(`localStorage.getItem('skillbridge.cpp.learning.v1')`),fixtures.progress);
                assert.equal(await evaluate(`localStorage.getItem('skillbridge.cpp.assessments.v2')`),fixtures.assessment);
            }
            assert.equal(requests,beforeRequests,'Revisiting a lesson must not generate AI practice');
            await evaluate(`document.querySelector('#lesson-exercise-output textarea').value='// updated lesson-only reference work';[...document.querySelectorAll('#lesson-exercise-output button')].find(b=>b.textContent==='Save My Solution').click()`);
            assert.equal(await evaluate(`localStorage.getItem('skillbridge.cpp.work.v1')`),fixtures.generalWork,'Lesson saves must not replace general solutions');
            await evaluate(`document.querySelector('#lesson-exercise-output textarea').value='// unsaved draft';const select=document.querySelector('#practice-language');select.value='bn';select.dispatchEvent(new Event('change'))`);
            assert.equal(await text('.practice-exercise-title'),'ফাংশন ব্যবহার করে স্কোর বাড়ান');
            assert.match(await text('.practice-exercise-detail'),/void addBonusByValue\(int score, int bonus\)/);
            assert.match(await text('.practice-exercise-detail'),/প্রতিটি পরীক্ষার শুরুতে স্কোর নতুন করে 10/);
            assert.equal(await evaluate(`document.querySelector('#lesson-exercise-output textarea').value`),'// unsaved draft','Language changes must keep unsaved code');
            // Restore the saved text before navigating, avoiding a deliberate unsaved-work warning.
            await evaluate(`document.querySelector('#lesson-exercise-output textarea').value='// updated lesson-only reference work'`);
            await load(origin+'/cpp-lesson.html?skill=cpp_basics#practice');
            assert.equal(await text('.practice-exercise-title'),'ফাংশন ব্যবহার করে স্কোর বাড়ান');
            assert.equal(await evaluate(`document.querySelector('#lesson-exercise-output textarea').value`),'// updated lesson-only reference work');
            await evaluate(`(()=>{const select=document.querySelector('#practice-language');select.value='en';select.dispatchEvent(new Event('change'))})()`);
            assert.equal(await text('.practice-exercise-title'),'Increase a Score Using a Function');
            await load(origin+'/cpp.html#practice');assert.match(await text('#cpp-ai-plan-output'),/Count vowels/);assert.equal(await text('#generate-cpp-ai-plan'),'View My Exercises');
            assert.equal(await evaluate(`document.querySelector('#cpp-ai-plan-output textarea').value`),'// preserved vowel solution');
            const beforeReviews=reviews;await evaluate(`[...document.querySelectorAll('#cpp-ai-plan-output button')].find(b=>b.textContent==='Review My Code with AI').click()`);await until(()=>reviews===beforeReviews+1,'Saved general AI review no longer connected');
            assert.equal(requests,beforeRequests);
        });
        await test('visible practice selector supports keyboard, shared language, drafts, saved work, refresh and responsive themes',async()=>{
            await load(origin+'/cpp-lesson.html?skill=cpp_basics#practice');
            const snapshot=()=>evaluate(`JSON.stringify(Object.fromEntries(Object.keys(localStorage).filter(k=>k!==CppLessonEvidence.languageKey).sort().map(k=>[k,localStorage.getItem(k)])))`);
            const original=await snapshot(),beforeRequests=requests,beforeReviews=reviews;
            const expectedCode='// unsaved C++ draft: addBonus(score, 5);';
            const editorHandle=await evaluate(`window.practiceTestEditor=document.querySelector('#lesson-exercise-output textarea');practiceTestEditor.value=${JSON.stringify(expectedCode)};practiceTestEditor.dispatchEvent(new Event('input',{bubbles:true}));true`);
            assert.equal(editorHandle,true);
            await send('Page.bringToFront');
            await evaluate(`document.querySelector('#practice-language').focus()`);
            await send('Input.dispatchKeyEvent',{type:'keyDown',key:'ArrowDown',code:'ArrowDown',windowsVirtualKeyCode:40});
            await send('Input.dispatchKeyEvent',{type:'keyUp',key:'ArrowDown',code:'ArrowDown',windowsVirtualKeyCode:40});
            await until(()=>evaluate(`document.querySelector('#practice-language').value==='bn'`),'Keyboard language selection failed');
            assert.equal(await evaluate(`document.activeElement.id`),'practice-language');
            assert.equal(await text('.practice-exercise-title'),'ফাংশন ব্যবহার করে স্কোর বাড়ান');
            assert.equal(await text('#lesson-exercise-output button'),'আমার সমাধান সেভ করুন');
            assert.match(await text('.practice-exercise-detail'),/void addBonus\(int& score, int bonus\)/);
            assert.match(await text('.practice-exercise-detail'),/void addBonusByValue\(int score, int bonus\)/);
            assert.match(await text('.practice-exercise-proof'),/জমা দিন/);
            assert.equal(await evaluate(`document.querySelector('#interactive-language').value`),'bn');
            assert.equal(await evaluate(`document.querySelector('#lesson-exercise-output textarea')===window.practiceTestEditor`),true);
            assert.equal(await evaluate(`practiceTestEditor.value`),expectedCode);
            assert.equal(await snapshot(),original,'Language changes must not mutate progress, evidence, assessments or saved work');
            for(const width of [1440,390])for(const theme of ['light','dark']){
                await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<740});
                if(await evaluate('document.documentElement.dataset.cppTheme')!==theme)await click('.theme-toggle');
                const visible=await evaluate(`(()=>{const s=document.querySelector('#practice-language'),r=s.getBoundingClientRect();return r.width>0&&r.height>0&&!s.closest('[hidden]')&&!!document.querySelector('label[for="practice-language"]')})()`);
                assert.equal(visible,true,'Practice language selector must be visible and labelled');
                assert.equal(await evaluate(`document.documentElement.scrollWidth<=innerWidth`),true,'Practice must fit mobile and desktop');
                assert.equal(await evaluate(`practiceTestEditor.value`),expectedCode);
            }
            await click('#lesson-exercise-output button');
            const dialogsBeforeRefresh=dialogs.length;
            await load(origin+'/cpp-lesson.html?skill=cpp_basics#practice');
            assert.equal(dialogs.length,dialogsBeforeRefresh,'Saving in Bangla must clear unsaved-work navigation warnings');
            assert.equal(await evaluate(`document.querySelector('#practice-language').value`),'bn');
            assert.equal(await text('.practice-exercise-title'),'ফাংশন ব্যবহার করে স্কোর বাড়ান');
            assert.equal(await evaluate(`document.querySelector('#lesson-exercise-output textarea').value`),expectedCode);
            await send('Page.bringToFront');await evaluate(`document.querySelector('#practice-language').focus()`);
            await send('Input.dispatchKeyEvent',{type:'keyDown',key:'ArrowUp',code:'ArrowUp',windowsVirtualKeyCode:38});
            await send('Input.dispatchKeyEvent',{type:'keyUp',key:'ArrowUp',code:'ArrowUp',windowsVirtualKeyCode:38});
            await until(()=>evaluate(`document.querySelector('#practice-language').value==='en'`),'Keyboard switch back failed');
            assert.equal(await text('.practice-exercise-title'),'Increase a Score Using a Function');
            await until(async()=>await text('#lesson-exercise-output button')==='Save My Solution','The rest of the page must follow the language');
            assert.equal(await evaluate(`document.querySelector('#lesson-exercise-output textarea').value`),expectedCode);
            await evaluate(`location.hash='#activity=think'`);await activity('think');
            assert.equal(await evaluate(`document.querySelector('#interactive-language').value`),'en');
            await evaluate(`(()=>{const select=document.querySelector('#interactive-language');select.value='bn';select.dispatchEvent(new Event('change'));location.hash='#practice'})()`);
            await until(()=>evaluate(`document.body.dataset.activity==='practice'`),'Practice navigation failed');
            assert.equal(await evaluate(`document.querySelector('#practice-language').value`),'bn');
            assert.equal(await text('.practice-exercise-title'),'ফাংশন ব্যবহার করে স্কোর বাড়ান');
            assert.equal(requests,beforeRequests);assert.equal(reviews,beforeReviews,'Language switching must not call AI');
        });
        await test('blocked storage never overwrites historical records or permanently traps the lesson in this tab',async()=>{
            await load(origin+'/cpp-lesson.html?skill=cpp_basics#lesson');
            await evaluate(`localStorage.removeItem(CppLessonEvidence.key);localStorage.removeItem('skillbridge.cpp.learning.v1')`);
            await load(origin+'/cpp-lesson.html?skill=cpp_basics#lesson');await activity('think');
            await evaluate(`window.restoreTestStorage=Storage.prototype.setItem;Storage.prototype.setItem=function(){throw new Error('test quota')}`);
            try{
                await click('#interactive-think-form input[value="0"]');await evaluate(`document.querySelector('#interactive-think-form').requestSubmit()`);
                for(const id of ['concept-1','example-1','challenge-1'])await next(id);
                for(let number=1;number<=3;number++){
                    const config=await evaluate(`CPP_CODE_CHALLENGES[CPP_LESSON_ACTIVITIES.cpp_basics.activities.find(a=>a.id==='challenge-${number}').challengeId]`);
                    for(const blank of config.blanks){if(config.type==='multi')await challengeClick('[data-blank-id="'+blank.id+'"]');await challengeClick('[data-block-id="'+config.solution[blank.id]+'"]');}
                    await challengeClick('[data-challenge-action="check"]');
                    if(number<3){await next('concept-'+(number+1));await next('example-'+(number+1));await next('challenge-'+(number+1));}
                }
                await next('comparison');await next('knowledge');await click('#mark-studied');await click('#interactive-check-form input[value="1"]');await evaluate(`document.querySelector('#interactive-check-form').requestSubmit()`);
                await click('#lesson-check-form input[name="check-0"][value="0"]');await click('#lesson-check-form input[name="check-1"][value="2"]');await evaluate(`document.querySelector('#lesson-check-form').requestSubmit()`);await next('summary');
                assert.ok((await text('#interactive-storage-status')).length>0);
                assert.equal(await evaluate(`readCppLearning().cpp_basics.check===undefined`),true,'Failed writes must not fabricate saved progress');
            }finally{await evaluate(`Storage.prototype.setItem=window.restoreTestStorage`);}
        });
        await test('Data Analyst HTML and scripts load without new browser exceptions',async()=>{
            const before=errors.length;await send('Page.navigate',{url:origin+'/index.html'});await until(()=>evaluate(`document.readyState==='complete' && !!document.querySelector('#skills-list')`),'Data Analyst did not load');assert.equal(errors.length,before);
        });
        let tutorLoads=0;
        const prepareTutor=async number=>{
            await load(origin+'/cpp-lesson.html?skill=cpp_basics#lesson');
            await evaluate(`(()=>{
                localStorage.removeItem(CppLessonEvidence.key);CppLessonEvidence.setLanguage('en');
                CppLessonEvidence.append('cpp_basics',{kind:'attempt',phase:'think',answerIndex:0,language:'en'});
                CppLessonEvidence.append('cpp_basics',{kind:'explanation',phase:'think',language:'en'});
                const activities=CPP_LESSON_ACTIVITIES.cpp_basics.activities,target=activities.findIndex(a=>a.id==='challenge-${number}');
                for(const activity of activities.slice(0,target).filter(a=>a.type==='challenge')){
                    const c=CPP_CODE_CHALLENGES[activity.challengeId];
                    for(const blank of c.blanks)CppLessonEvidence.appendChallenge('cpp_basics',c.id,c.type==='sequence'?{kind:'add',blockId:c.solution[blank.id],language:'en'}:{kind:'select',blankId:blank.id,blockId:c.solution[blank.id],language:'en'});
                    CppLessonEvidence.appendChallenge('cpp_basics',c.id,{kind:'attempt',language:'en'});
                }
                CppLessonEvidence.savePlayer('cpp_basics','challenge-${number}',activities.slice(0,target).map(a=>a.id));
            })()`);
            await load(origin+'/cpp-lesson.html?skill=cpp_basics&tutor_test='+(++tutorLoads)+'#activity=challenge-'+number);await activity('challenge-'+number);
        };
        const chooseTutorAnswer=async(number,correct)=>{
            await evaluate(`(()=>{const c=CPP_CODE_CHALLENGES[CPP_LESSON_ACTIVITIES.cpp_basics.activities.find(a=>a.id==='challenge-${number}').challengeId],root=document.querySelector('.code-challenge');
                if(c.type==='sequence'){
                    while(root.querySelector('[data-challenge-action="remove"]'))root.querySelector('[data-challenge-action="remove"]').click();
                    const ids=c.blanks.map(b=>c.solution[b.id]);if(!${correct})[ids[0],ids[1]]=[ids[1],ids[0]];
                    ids.forEach(id=>root.querySelector('[data-block-id="'+id+'"]').click());
                }else c.blanks.forEach((b,i)=>{if(c.type==='multi')root.querySelector('[data-blank-id="'+b.id+'"]').click();const block=${correct}||i>0?c.solution[b.id]:c.blocks.find(x=>x.id!==c.solution[b.id]&&(!b.allowedBlocks||b.allowedBlocks.includes(x.id))).id;root.querySelector('[data-block-id="'+block+'"]').click();});
                root.querySelector('[data-challenge-action="check"]').click();
            })()`);
        };
        const openChat=async()=>{await click('[data-tutor-action="open"]');await until(()=>evaluate(`!!document.querySelector('[data-tutor-input]')`),'Tutor input missing');};
        const askChat=async question=>{
            await evaluate(`(()=>{const input=document.querySelector('[data-tutor-input]');input.value=${JSON.stringify(question)};input.dispatchEvent(new Event('input',{bubbles:true}));input.form.requestSubmit()})()`);
            await until(()=>evaluate(`document.querySelector('.tutor-transcript').textContent.includes(${JSON.stringify(question)})&&!document.querySelector('[data-tutor-send]').disabled`),'Tutor request did not settle');
        };
        await test('the career pages are fully in Bangla in Bangla mode and return to English, with the reason for the check first',async()=>{
            const left=()=>evaluate(`(()=>{document.querySelectorAll('details').forEach(d=>d.open=true);const w=document.createTreeWalker(document.body,4),out=[];while(w.nextNode()){const e=w.currentNode.parentElement,t=w.currentNode.data.trim();if(e.closest('script,style,pre,code,textarea,.brand')||!e.getClientRects().length||/[\\u0980-\\u09ff]/.test(t))continue;if((t.match(/[a-z]{3,}/gi)||[]).length>3)out.push(t.slice(0,90))}return out})()`);
            for(const page of ['/cpp.html#assessment','/cpp.html#practice','/cpp.html#progress','/cpp-roadmap.html','/cpp-roadmap.html#stage=backend','/cpp-roadmap.html#topic=backend.rest','/cpp-roadmap.html#project=project.console','/cpp-lesson.html?skill=dsa']){
                await evaluate(`localStorage.setItem('skillbridge.cpp.lessonLanguage.v1','bn')`);await load(origin+page);await pause(150);
                assert.deepEqual(await left(),[],page);assert.match(await text('.platform-nav a'),/[\u0980-\u09ff]/);assert.match(await text('[data-theme-toggle]'),/মোড/);
                await click('#syllabus-language [data-language="en"]');await pause(60);assert.deepEqual(await evaluate(`(()=>{const w=document.createTreeWalker(document.querySelector('main'),4),o=[];while(w.nextNode())if(/[\\u0980-\\u09ff]/.test(w.currentNode.data)&&w.currentNode.data.trim()!=='বাংলা')o.push(w.currentNode.data.trim().slice(0,120));return o})()`),[],page+' back to English');assert.match(await text('[data-theme-toggle]'),/mode/);
            }
            await load(origin+'/cpp.html#assessment');assert.match(await text('.check-why'),/before you read anything/);assert.equal(await evaluate(`document.querySelector('.check-why').compareDocumentPosition(document.querySelector('#skill-ratings'))&4`),4);
            await load(origin+'/sector-plan.html#frontend/check');await until(()=>evaluate(`!!document.querySelector('.check-why')`),'reason missing');assert.match(await text('.check-why'),/not an exam/);
        });
        await test('conversation opens before attempts, generates contextual replies and remembers follow-ups beyond three turns',async()=>{
            await prepareTutor(1);await send('Emulation.setDeviceMetricsOverride',{width:1280,height:900,deviceScaleFactor:1,mobile:false});
            await evaluate(`sessionStorage.removeItem(CppTutorSession.key)`);await load(origin+'/cpp-lesson.html?skill=cpp_basics#activity=challenge-1');await activity('challenge-1');
            const before=tutorRequests,permanent=await evaluate(`localStorage.getItem(CppLessonEvidence.key)`);
            await activateByKeyboard('[data-tutor-action="open"]');assert.equal(await evaluate(`document.activeElement.matches('[data-tutor-input]')`),true);assert.equal(tutorRequests,before);
            assert.equal(await evaluate(`localStorage.getItem(CppLessonEvidence.key)`),permanent,'Opening alone must not record assistance');
            await evaluate(`document.querySelector('[data-tutor-input]').value='What does int& mean?';document.querySelector('[data-tutor-input]').dispatchEvent(new Event('input',{bubbles:true}));for(let i=0;i<8;i++)document.querySelector('[data-tutor-input]').form.requestSubmit()`);
            await until(()=>tutorRequests===before+1,'Explicit question was not sent');
            assert.equal(await evaluate(`document.querySelector('[data-block-id]').disabled`),false);
            await until(()=>evaluate(`document.querySelectorAll('.tutor-transcript article').length===2`),'Dynamic reply missing');
            assert.equal(tutorRequests,before+1);assert.match(await text('.tutor-transcript'),/Dynamic explanation/);
            assert.equal(await evaluate(`document.querySelector('.tutor-transcript img')===null&&!window.tutorInjected`),true,'Model HTML must be plain text');
            assert.equal(tutorBodies.at(-1).activityId,'challenge-1');assert.equal(tutorBodies.at(-1).interaction.attemptCount,0);
            await askChat('Then why does the original variable change?');assert.equal(tutorBodies.at(-1).history.length,2);assert.match(tutorBodies.at(-1).history[0].content,/int&/);
            for(const question of ['Explain it with a simpler analogy.','Show the idea step by step.','How is it different from a pointer?'])await askChat(question);
            // The box stays at the newest question with its answer below it, and the two sides cannot be mixed up.
            await pause(900);const chat=await evaluate(`(()=>{const log=document.querySelector('.tutor-transcript'),mine=[...log.querySelectorAll('.chat-learner')].at(-1),reply=[...log.querySelectorAll('.chat-tutor')].at(-1),l=log.getBoundingClientRect(),m=mine.getBoundingClientRect(),r=reply.getBoundingClientRect(),color=n=>(s=>s.backgroundColor+s.color)(getComputedStyle(n));return {top:Math.round(m.top-l.top),end:log.scrollTop+log.clientHeight>=log.scrollHeight-2,seen:m.top>=0&&m.top<innerHeight,below:r.top>=m.bottom-1,right:m.right-r.right,left:m.left-r.left,mine:color(mine),reply:color(reply)}})()`);
            assert.ok(chat.seen&&chat.below&&(Math.abs(chat.top)<40||chat.end),'newest question stays in view '+JSON.stringify(chat));assert.notEqual(chat.mine,chat.reply);assert.ok(chat.left>20,'learner on the right '+JSON.stringify(chat));
            assert.equal(tutorRequests,before+5,'No permanent three-question limit');
            const summary=await evaluate(`CppLessonEvidence.read().lessons.cpp_basics.challenges['cpp.copy-reference.coins.v1'].summary`);
            assert.equal(summary.tutor.successfulResponses,5);assert.equal(summary.firstAttemptCorrect,null);assert.equal(summary.completed,false);
            await chooseTutorAnswer(1,true);assert.equal(await evaluate(`CppLessonEvidence.read().lessons.cpp_basics.challenges['cpp.copy-reference.coins.v1'].summary.status`),'solved_with_ai');
        });
        await test('conversation switching, close/reopen, refresh, clearing and activity boundaries preserve progress and language',async()=>{
            await askChat('Explain a reference again.');const before=tutorRequests;
            await evaluate(`(()=>{const s=document.querySelector('#interactive-language');s.value='bn';s.dispatchEvent(new Event('change'))})()`);
            assert.match(await text('[data-tutor-panel]'),/AI শিক্ষক/);await askChat('এটি আরও সহজভাবে বুঝিয়ে দিন।');
            assert.equal(tutorBodies.at(-1).language,'bn');assert.ok(tutorBodies.at(-1).history.length>=2);assert.match(await text('.tutor-transcript'),/বাংলা ব্যাখ্যা/);
            await click('[data-tutor-action="close"]');assert.equal(await evaluate(`document.activeElement.matches('[data-tutor-action="open"]')`),true);
            await openChat();assert.match(await text('.tutor-transcript'),/বাংলা ব্যাখ্যা/);const count=await evaluate(`document.querySelectorAll('.tutor-transcript article').length`);
            const dialogsBefore=dialogs.length;await load(origin+'/cpp-lesson.html?skill=cpp_basics#activity=challenge-1');await activity('challenge-1');
            assert.equal(dialogs.length,dialogsBefore);assert.equal(await evaluate(`document.querySelectorAll('.tutor-transcript article').length`),count);assert.equal(tutorRequests,before+1);
            const evidenceBefore=await evaluate(`localStorage.getItem(CppLessonEvidence.key)`);await click('[data-tutor-action="clear"]');assert.equal(await evaluate(`document.querySelectorAll('.tutor-transcript article').length`),0);assert.equal(await evaluate(`localStorage.getItem(CppLessonEvidence.key)`),evidenceBefore,'Clearing chat must not clear assistance evidence');
            await evaluate(`location.hash='#activity=concept-1'`);await activity('concept-1');await openChat();await askChat('What is a variable?');assert.equal(tutorBodies.at(-1).activityId,'concept-1');assert.equal(tutorBodies.at(-1).interaction,null);assert.equal(tutorBodies.at(-1).history.length,0);
            await evaluate(`location.hash='#activity=example-1'`);await activity('example-1');assert.equal(await evaluate(`document.querySelector('.tutor-transcript')===null`),true);await openChat();await askChat('Explain this code.');assert.equal(tutorBodies.at(-1).activityId,'example-1');
        });
        await test('tutor follows different incorrect selections on all challenges and fits mobile in both themes',async()=>{
            for(const n of [2,3]){
                await prepareTutor(n);await send('Emulation.setDeviceMetricsOverride',{width:390,height:850,deviceScaleFactor:1,mobile:true});if(await evaluate('document.documentElement.dataset.cppTheme')!==(n===2?'light':'dark'))await click('.theme-toggle');
                await chooseTutorAnswer(n,false);await openChat();await askChat('Why might my selection be wrong?');
                assert.equal(tutorBodies.at(-1).interaction.incorrectAttempts.length,1);assert.equal(tutorBodies.at(-1).activityId,'challenge-'+n);
                assert.equal(await evaluate(`document.documentElement.scrollWidth<=innerWidth`),true);assert.equal(await evaluate(`document.querySelector('[data-block-id]:not(:disabled),[data-challenge-action="remove"]:not(:disabled)')!==null`),true);
                await chooseTutorAnswer(n,true);assert.equal(await evaluate(`CppLessonEvidence.read().lessons.cpp_basics.challenges[CPP_LESSON_ACTIVITIES.cpp_basics.activities.find(a=>a.id==='challenge-${n}').challengeId].summary.status`),'solved_with_ai');
            }
        });
        await test('rate, invalid output and network fallback allow retry and preserve predefined hints and reveal',async()=>{
            await prepareTutor(1);await openChat();const before=tutorRequests;
            for(const mode of ['rate','invalid','network']){
                tutorMode=mode;
                if(mode==='network')await evaluate(`window.restoreTutorFetch=window.fetch;window.fetch=(...args)=>args[0]==='/api/cpp/tutor'?Promise.reject(new TypeError('Mock network failure')):window.restoreTutorFetch(...args)`);
                await askChat('Help me understand '+mode);if(mode==='network')await evaluate(`window.fetch=window.restoreTutorFetch`);
                assert.ok((await text('[data-tutor-status]')).length>0);assert.match(await text('[data-tutor-panel]'),/fallback/);assert.equal(await evaluate(`document.querySelector('[data-tutor-action="retry"]')!==null`),true);
            }
            assert.equal(tutorRequests,before+2);tutorMode='success';await click('[data-tutor-action="retry"]');await until(()=>evaluate(`!document.querySelector('[data-tutor-send]').disabled&&document.querySelectorAll('.tutor-transcript article').length===2`),'Retry did not recover');
            await chooseTutorAnswer(1,false);await chooseTutorAnswer(1,false);await chooseTutorAnswer(1,false);await click('[data-challenge-action="reveal"]');
            assert.equal(await evaluate(`CppLessonEvidence.read().lessons.cpp_basics.challenges['cpp.copy-reference.coins.v1'].summary.status`),'solution_revealed');assert.equal(await evaluate(`document.querySelector('[data-player-next]').disabled`),false);
        });
        await test('an in-flight tutor reply stays with its originating activity when the learner navigates',async()=>{
            await evaluate(`location.hash='#activity=concept-1'`);await activity('concept-1');await openChat();const before=tutorRequests;
            await evaluate(`(()=>{const q=document.querySelector('[data-tutor-input]');q.value='Explain this pending context carefully.';q.dispatchEvent(new Event('input',{bubbles:true}));q.form.requestSubmit()})()`);
            await until(()=>tutorRequests===before+1,'Pending request did not start');
            await evaluate(`location.hash='#activity=example-1'`);await activity('example-1');
            await until(()=>evaluate(`JSON.parse(sessionStorage.getItem(CppTutorSession.key)).activities['cpp_basics:concept-1'].messages.at(-1).role==='assistant'`),'Old activity reply was lost');
            assert.equal(await evaluate(`document.querySelector('.activity-view').dataset.activityId`),'example-1');
            assert.equal((await text('[data-tutor-panel]')).includes('pending context carefully'),false);
            await evaluate(`location.hash='#activity=concept-1'`);await activity('concept-1');assert.match(await text('.tutor-transcript'),/pending context carefully/);assert.equal(tutorRequests,before+1);
        });
        await test('safe Markdown formats C++ replies, keeps stored strings intact and provides a compact expanding composer',async()=>{
            tutorMode='markdown';await click('[data-tutor-action="clear"]');
            for(const width of [1280,390]){
                await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<740});
                const initial=await evaluate(`document.querySelector('[data-tutor-input]').getBoundingClientRect().height`);assert.ok(initial<=80,'Composer should be compact by default');
                await evaluate(`(()=>{const input=document.querySelector('[data-tutor-input]');input.value=Array(7).fill('A longer question about a reference.').join('\\n');input.dispatchEvent(new Event('input',{bubbles:true}))})()`);
                assert.ok(await evaluate(`document.querySelector('[data-tutor-input]').getBoundingClientRect().height>${initial}`));
                assert.equal(await evaluate(`document.querySelector('[data-tutor-input]').scrollHeight<=document.querySelector('[data-tutor-input]').clientHeight+1`),true);
                await click('[data-tutor-action="clear"]');
            }
            await askChat('Show a formatted example.');
            assert.equal(await text('.tutor-message h4'),'Simple example');assert.equal(await text('.tutor-message strong'),'coins');
            assert.equal(await text('.tutor-message pre code'),'int original = 3;\nint& alias = original;\nstd::cout << original;');
            assert.equal(await evaluate(`document.querySelectorAll('.tutor-message ul li').length`),2);assert.equal(await evaluate(`document.querySelectorAll('.tutor-message ol li').length`),2);
            assert.equal(await evaluate(`document.querySelector('.tutor-message :is(img,script,a,iframe)')===null&&!window.tutorInjected`),true);
            const stored=await evaluate(`sessionStorage.getItem(CppTutorSession.key)`);assert.ok(stored.includes('**coins**'));assert.ok(stored.includes('```cpp'));
            await load(origin+'/cpp-lesson.html?skill=cpp_basics#activity=concept-1');await activity('concept-1');assert.equal(await text('.tutor-message h4'),'Simple example');assert.equal(await evaluate(`sessionStorage.getItem(CppTutorSession.key)`),stored);
            assert.equal(await evaluate(`document.documentElement.scrollWidth<=innerWidth`),true);tutorMode='success';
        });
        await test('a language switch while send awaits configuration uses the latest shared preference and keeps conversation',async()=>{
            await click('[data-tutor-action="clear"]');
            await evaluate(`(()=>{const s=document.querySelector('#interactive-language');s.value='en';s.dispatchEvent(new Event('change'));CppAiTutorUI.configPromise=new Promise(resolve=>window.releaseTutorConfig=resolve)})()`);
            const before=tutorRequests;
            await evaluate(`(()=>{const input=document.querySelector('[data-tutor-input]');input.value='Explain int& in a mixed-language question: কেন?';input.dispatchEvent(new Event('input',{bubbles:true}));input.form.requestSubmit();const s=document.querySelector('#interactive-language');s.value='bn';s.dispatchEvent(new Event('change'));window.releaseTutorConfig()})()`);
            await until(()=>tutorRequests===before+1,'Language-race question not sent');assert.equal(tutorBodies.at(-1).language,'bn');
            assert.match(await text('[data-tutor-panel]'),/AI শিক্ষক/);await until(()=>evaluate(`document.querySelectorAll('.tutor-transcript article').length===2`),'Bangla response missing');
            const earlier=await text('.tutor-transcript');await askChat('Can you explain it another way?');assert.equal(tutorBodies.at(-1).language,'bn');assert.equal(tutorBodies.at(-1).history.length,2);
            const after=tutorRequests;
            await evaluate(`(()=>{const s=document.querySelector('#interactive-language');s.value='en';s.dispatchEvent(new Event('change'))})()`);assert.equal(tutorRequests,after);assert.ok((await text('.tutor-transcript')).includes('বাংলা ব্যাখ্যা'));assert.ok(earlier.includes('বাংলা ব্যাখ্যা'));
            await askChat('Now explain in the selected language.');assert.equal(tutorBodies.at(-1).language,'en');assert.equal(tutorBodies.at(-1).history.length,4);
        });
        await test('direct solution policy is localized, uses no model calls, records guided help and preserves fallback/reveal',async()=>{
            await prepareTutor(2);await openChat();await click('[data-tutor-action="clear"]');const before=tutorModelCalls;
            await askChat('What is the exact correct order of all the code blocks? Give me the complete answer.');
            assert.equal(tutorModelCalls,before);assert.match(await text('.tutor-transcript'),/Guided help/);assert.doesNotMatch(await text('.tutor-transcript'),/tryCopy|award\(/);
            let record=await evaluate(`CppLessonEvidence.read().lessons.cpp_basics.challenges['cpp.parameters.sequence.v1']`);
            assert.equal(record.events.at(-1).source,'guided');assert.equal(record.summary.tutor.successfulResponses,0);assert.equal(record.summary.completed,false);assert.equal(record.summary.firstAttemptCorrect,null);
            await evaluate(`(()=>{const s=document.querySelector('#interactive-language');s.value='bn';s.dispatchEvent(new Event('change'))})()`);
            await askChat('সঠিক ক্রমটা দেখাও।');assert.equal(tutorModelCalls,before);assert.match(await text('.tutor-transcript'),/AI ছাড়াই/);
            await askChat('Why was my choice incorrect?');assert.equal(tutorModelCalls,before+1);
            tutorMode='protected';await askChat('Explain the value parameter another way.');assert.match(await text('[data-tutor-panel]'),/আগে থেকে দেখে রাখা সাহায্য/);tutorMode='success';
            for(let i=0;i<3;i++)await chooseTutorAnswer(2,false);await click('[data-challenge-action="reveal"]');
            const modelBefore=tutorModelCalls;await askChat('Tell me the correct block order.');assert.equal(tutorModelCalls,modelBefore);
            record=await evaluate(`CppLessonEvidence.read().lessons.cpp_basics.challenges['cpp.parameters.sequence.v1']`);assert.equal(record.summary.status,'solution_revealed');assert.equal(record.summary.tutor.successfulResponses,1);assert.equal(record.events.at(-1).source,'guided');
            assert.equal(await evaluate(`document.querySelector('[data-player-next]').disabled`),false);
        });
        await test('adaptive diagnostic is default, validates a selection, resumes and switches shared language without changing questions',async()=>{
            await load(origin+'/cpp.html#assessment');
            assert.equal(await evaluate(`document.querySelector('#fixed-diagnostic').open`),false);
            await evaluate(`localStorage.setItem('skillbridge.cpp.ratings.v1',JSON.stringify({ratings:{cpp_basics:3,dsa:2,debugging:0,git:0}}));localStorage.setItem('skillbridge.cpp.lessonLanguage.v1','en')`);
            await load(origin+'/cpp.html#assessment');
            await evaluate(`[...document.querySelectorAll('#adaptive-assessment button')].find(b=>b.textContent==='Start the 16 questions').click()`);
            const first=await evaluate(`document.querySelector('#adaptive-form fieldset').dataset.questionId`);
            await evaluate(`document.querySelector('#adaptive-form').requestSubmit()`);
            assert.match(await text('#adaptive-status'),/Choose one answer/);assert.equal(await evaluate(`CppAdaptive.readDraft().results.length`),0);
            await evaluate(`document.querySelector('#adaptive-form input[value="0"]').click()`);
            await click('[data-language="bn"]');assert.equal(await evaluate(`localStorage.getItem('skillbridge.cpp.lessonLanguage.v1')`),'bn');assert.match(await text('#adaptive-form'),/[\u0980-\u09FF]/);
            assert.equal(await evaluate(`document.querySelector('#adaptive-form fieldset').dataset.questionId`),first);assert.equal(await evaluate(`document.querySelector('#adaptive-form input:checked').value`),'0');
            await evaluate(`document.querySelector('#adaptive-form').requestSubmit()`);
            const draft=await evaluate(`CppAdaptive.readDraft()`);assert.equal(draft.results.length,1);
            await load(origin+'/cpp.html#assessment');assert.equal(await evaluate(`localStorage.getItem('skillbridge.cpp.lessonLanguage.v1')`),'bn');assert.deepEqual(await evaluate(`CppAdaptive.readDraft()`),draft);
            const next=await evaluate(`document.querySelector('#adaptive-form fieldset').dataset.questionId`);
            await click('[data-language="en"]');assert.equal(await evaluate(`document.querySelector('#adaptive-form fieldset').dataset.questionId`),next);assert.match(await text('#adaptive-form'),/Submit answer/);
        });
        await test('adaptive cards fit desktop/mobile and both themes; keyboard submission, results, persistence and tree retain progress',async()=>{
            const before=await evaluate(`localStorage.getItem('skillbridge.cpp.learning.v1')`);
            for(const width of [1280,390])for(const theme of ['light','dark']){
                await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width===390});
                if(await evaluate(`document.documentElement.dataset.cppTheme`)!==theme)await click('.theme-toggle');
                assert.equal(await evaluate(`document.documentElement.scrollWidth<=innerWidth`),true);
                assert.equal(await evaluate(`(()=>{const f=document.querySelector('#adaptive-form fieldset'),r=f.getBoundingClientRect(),l=f.querySelector('legend').getBoundingClientRect();return l.top>=r.top&&l.bottom<=r.bottom&&l.left>=r.left&&l.right<=r.right+1})()`),true);
            }
            await evaluate(`document.querySelector('#adaptive-form input').focus()`);
            await send('Input.dispatchKeyEvent',{type:'keyDown',key:' ',code:'Space',windowsVirtualKeyCode:32});await send('Input.dispatchKeyEvent',{type:'keyUp',key:' ',code:'Space',windowsVirtualKeyCode:32});
            assert.equal(await evaluate(`document.querySelector('#adaptive-form input').checked`),true);
            const calls=tutorRequests+requests;
            await evaluate(`while(CppAdaptive.readDraft().status!=='completed'){const s=CppAdaptive.readDraft(),q=CppAdaptive.next(s);document.querySelector('#adaptive-form input[value="'+q.correctIndex+'"]').click();document.querySelector('#adaptive-form').requestSubmit();}`);
            assert.equal(await evaluate(`CppAdaptive.latest().results.length`),16);assert.match(await text('#adaptive-results'),/You answered \d+ of 16|১৬টির মধ্যে \d+টি উত্তর ঠিক/);assert.match(await text('#adaptive-results'),/not comparable|তুলনা/);assert.equal(tutorRequests+requests,calls);
            const history=await evaluate(`localStorage.getItem(CppAdaptive.key)`);await load(origin+'/cpp.html#assessment');assert.equal(await evaluate(`localStorage.getItem(CppAdaptive.key)`),history);assert.ok(await evaluate(`!!document.querySelector('#adaptive-results')`));
            assert.equal(await evaluate(`localStorage.getItem('skillbridge.cpp.learning.v1')`),before);
            await load(origin+'/cpp-roadmap.html#subject=cpp-language');assert.match(await text('#tree-content'),/Recommended|Optional revision|Foundations deprioritized|Not assessed/);
            assert.equal(await evaluate(`localStorage.getItem('skillbridge.cpp.learning.v1')`),before);
        });
        await test('career entry/search/filter/shortlist/comparison work and retain existing learner data',async()=>{
            const old=await evaluate(`({learning:localStorage.getItem('skillbridge.cpp.learning.v1'),work:localStorage.getItem('skillbridge.cpp.work.v1'),adaptive:localStorage.getItem(CppAdaptive.key)})`);
            await evaluate(`localStorage.setItem('skillbridge.cpp.lessonLanguage.v1','en')`);await load(origin+'/journey.html#home');assert.match(await text('#journey-content'),/Where are you/);assert.equal(careerCalls,0);
            await evaluate(`document.querySelector('#journey-content .journey-card button').click()`);await pause(80);assert.equal(await evaluate('location.hash'),'#explore');
            assert.equal(await evaluate(`document.querySelectorAll('#career-results .journey-card').length`),12);
            await evaluate(`(()=>{const search=document.querySelector('#career-search');search.value='cybersecurity';search.dispatchEvent(new Event('input'))})()`);assert.match(await text('#career-results'),/Cybersecurity/);
            await evaluate(`document.querySelector('#career-search').value='';document.querySelector('#career-search').dispatchEvent(new Event('input'))`);
            for(const title of ['Backend Software Engineering','Software Quality Assurance'])await evaluate(`[...document.querySelectorAll('#career-results .journey-card')].find(c=>c.querySelector('h2').textContent===${JSON.stringify(title)}).querySelector('button').click()`);
            await evaluate(`location.hash='compare'`);await pause(60);assert.match(await text('#career-comparison'),/Backend Software Engineering/);assert.match(await text('#career-comparison'),/Software Quality Assurance/);
            const current=await evaluate(`({learning:localStorage.getItem('skillbridge.cpp.learning.v1'),work:localStorage.getItem('skillbridge.cpp.work.v1'),adaptive:localStorage.getItem(CppAdaptive.key)})`);assert.deepEqual(current,old);
        });
        await test('career profiles say what is ready for each career, selection persists and browser history returns to exploration',async()=>{
            await evaluate(`location.hash='career=backend'`);await pause(60);assert.match(await text('#journey-content'),/skills check, a personal roadmap, learning modules and hands-on labs are ready.*not whether you are ready for a job/);assert.equal(await evaluate(`!!document.querySelector('#journey-content a[href="cpp.html#assessment"]')`),false);
            await evaluate(`[...document.querySelectorAll('#journey-content button')].find(b=>b.textContent==='Select this career goal').click()`);await pause(60);assert.equal(await evaluate(`CareerJourney.read().goal`),'backend');assert.match(await text('#skills-check-dialog'),/what you have done with each essential skill/);assert.match(await text('#skills-check-start'),/start the skills check/);assert.equal(await text('#sector-start'),'Skip, open the modules');await click('#skills-check-skip');await pause(60);assert.match(await text('#journey-content'),/REST API development.{0,60}Available introductory lesson \(partial coverage\)/);
            // Skills without a lesson keep the honest independent-study label (frontend needs JavaScript, which has no lesson).
            await evaluate(`localStorage.setItem('test.savedJourney',localStorage.getItem('skillbridge.careerJourney.v1'));CareerJourney.save({goal:'frontend'})`);await load(origin+'/journey.html#plan');assert.match(await text('#journey-content'),/independent study\/project/);
            await evaluate(`localStorage.setItem('skillbridge.careerJourney.v1',localStorage.getItem('test.savedJourney'));localStorage.removeItem('test.savedJourney')`);
            await load(origin+'/journey.html#plan');assert.equal(await evaluate(`CareerJourney.read().goal`),'backend');
            await evaluate(`location.hash='explore'`);await pause(40);await evaluate(`location.hash='career=frontend'`);await pause(40);await evaluate(`history.back()`);await until(()=>evaluate(`location.hash==='#explore'`),'Career browser back failed');assert.ok(await evaluate(`!!document.querySelector('#career-search')`));
        });
        await test('industry filters show real occupational source only for US, gaps avoid invented API competence and plan responds to study time',async()=>{
            await evaluate(`CareerJourney.save({goal:'software-engineer',market:'BD'})`);await load(origin+'/journey.html#industry');await until(async()=>/We read 7 real job adverts/.test(await text('#journey-content')),'Industry evidence did not load');assert.doesNotMatch(await evaluate(`document.querySelector('#journey-content').textContent`),/O\*NET/);
            await evaluate(`(()=>{const market=[...document.querySelectorAll('select')].find(s=>[...s.options].some(o=>o.value==='US'));market.value='US';market.dispatchEvent(new Event('change'))})()`);await pause(60);assert.match(await evaluate(`document.querySelector('#jobs-sources').textContent`),/O\*NET/);assert.match(await text('#journey-content'),/We found only 2 adverts here/);
            await evaluate(`location.hash='gaps'`);await pause(60);assert.match(await text('#journey-content'),/Not yet assessed/);assert.match(await text('#journey-content'),/REST API/);
            await evaluate(`location.hash='plan'`);await pause(60);const before=await text('#journey-content');await evaluate(`(()=>{const h=document.querySelector('#preference-hours');h.value='1';h.dispatchEvent(new Event('change'))})()`);await pause(60);assert.notEqual(await text('#journey-content'),before);assert.equal(await evaluate(`CareerJourney.read().hours`),1);
            await evaluate(`location.hash='impact'`);await pause(60);assert.match(await text('#journey-content'),/not comparable evidence of improvement/);assert.match(await text('#journey-content'),/Independent challenge/);
        });
        await test('career guide is explicit, duplicate guarded, safely formatted, bilingual with retained history and graceful failure',async()=>{
            await evaluate(`location.hash='guide'`);await pause(60);const count=careerCalls;assert.equal(careerCalls,count);
            await evaluate(`(()=>{const input=document.querySelector('#career-guide-form textarea');input.value='Explain backend work';input.dispatchEvent(new Event('input'));input.form.requestSubmit();input.form.requestSubmit()})()`);await until(()=>careerCalls===count+1,'Career guide request missing');await until(()=>evaluate(`!!document.querySelector('.guide-messages strong')`),'Guide reply missing');assert.equal(careerCalls,count+1);assert.equal(await evaluate(`window.careerInjected`),undefined);assert.ok(await evaluate(`!!document.querySelector('.guide-messages article strong')`));
            const transcript=await evaluate(`sessionStorage.getItem('skillbridge.careerGuide.v1')`);await click('[data-language="bn"]');assert.equal(await evaluate(`sessionStorage.getItem('skillbridge.careerGuide.v1')`),transcript);assert.equal(careerCalls,count+1);
            await evaluate(`(()=>{const input=document.querySelector('#career-guide-form textarea');input.value='আরও ব্যাখ্যা করুন';input.dispatchEvent(new Event('input'));input.form.requestSubmit()})()`);await until(()=>careerCalls===count+2,'Bangla career request missing');await until(()=>evaluate(`document.querySelectorAll('.guide-messages article').length===4`),'Bangla guide response missing');assert.equal(careerBodies.at(-1).language,'bn');assert.equal(careerBodies.at(-1).history.length,2);
            careerMode='fail';await evaluate(`(()=>{const input=document.querySelector('#career-guide-form textarea');input.value='Explain more';input.dispatchEvent(new Event('input'));input.form.requestSubmit()})()`);await until(()=>evaluate(`!document.querySelector('#career-guide-form button').disabled`),'Guide failure did not recover');assert.match(await text('#journey-content'),/গাইড এখন উত্তর দিতে পারছে না/);careerMode='success';
            await load(origin+'/journey.html#guide');assert.equal(await evaluate(`document.querySelectorAll('.guide-messages article').length`),4);assert.equal(await evaluate(`document.querySelectorAll('.guide-messages article .chat-live').length`),2,'each guide answer says that AI can be wrong');
        });
        await test('new journey views support both themes, shared language, mobile, keyboard and existing direct routes',async()=>{
            for(const width of [1280,390])for(const theme of ['light','dark']){
                await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width===390});
                if(await evaluate(`document.documentElement.dataset.cppTheme`)!==theme)await click('.theme-toggle');
                for(const route of ['home','explore','career=software-engineer','gaps','plan','industry','impact','guide','academic']){await evaluate(`location.hash=${JSON.stringify(route)}`);await pause(35);assert.equal(await evaluate(`document.documentElement.scrollWidth<=innerWidth`),true,route+' '+width+' '+theme);}
            }
            await activateByKeyboard('[data-language="en"]');assert.equal(await evaluate(`localStorage.getItem('skillbridge.cpp.lessonLanguage.v1')`),'en');
            await load(origin+'/cpp-roadmap.html');assert.ok(await evaluate(`!!document.querySelector('.platform-nav a[href="journey.html#home"]')`));await load(origin+'/cpp-lesson.html?skill=cpp_basics');assert.ok(await evaluate(`!!document.querySelector('#cpp-lesson-content')`));
        });
        await test('first screen shows the journey to new visitors, sends saved C++ progress to the roadmap, and one theme setting applies on every page',async()=>{
            await load(origin+'/journey.html');await evaluate(`localStorage.clear()`);
            await load(origin+'/journey.html?start=1');await until(async()=>/journey\.html$/.test(await evaluate('location.href')),'start marker not removed');
            assert.equal(await evaluate(`document.querySelectorAll('#journey-content .journey-card').length`),3);assert.equal(await evaluate(`document.querySelector('[data-nav="home"]').getAttribute('aria-current')`),'page');
            await load(origin+'/cpp-roadmap.html');assert.match(await text('.career-intro .eyebrow'),/^CAREER LEARNING PATH$/);assert.match(await text('.path-not-chosen'),/not chosen a career yet/);
await evaluate(`localStorage.setItem('skillbridge.careerJourney.v1',JSON.stringify({version:1,goal:'software-engineer',shortlist:[],interests:[],journey:'develop',year:1,hours:5,months:12,market:'BD',experience:'beginner',mode:'flexible'}))`);
            await load(origin+'/cpp-roadmap.html');assert.equal(await text('.career-intro .eyebrow'),'YOUR CAREER LEARNING PATH');assert.equal(await evaluate(`!!document.querySelector('.path-not-chosen')`),false);
            await evaluate(`localStorage.setItem('skillbridge.cpp.learning.v1',JSON.stringify({cpp_basics:{openedAt:new Date().toISOString()}}))`);
            await load(origin+'/journey.html?start=1');await until(async()=>/cpp-roadmap\.html$/.test(await evaluate('location.href')),'returning learner not sent to roadmap');
            await load(origin+'/journey.html');assert.match(await evaluate('location.href'),/journey\.html$/,'plain journey links never bounce');
            for(const theme of ['dark','light']){
                if(await evaluate(`document.documentElement.dataset.cppTheme`)!==theme)await click('.theme-toggle');
                for(const page of ['/cpp-roadmap.html','/cpp.html','/cpp-lesson.html?skill=cpp_basics','/journey.html#impact']){await load(origin+page);assert.equal(await evaluate(`document.documentElement.dataset.cppTheme`),theme,page);
                    assert.equal(await evaluate(`getComputedStyle(document.body).backgroundColor`),theme==='dark'?'rgb(18, 18, 20)':'rgb(255, 255, 255)',page);}
            }
        });
        await test('one shared menu on every page names no single career, marks the current page, and the pages of one career show their own row',async()=>{
            const expected=['home','explore','sectors','sectorplan','industry','gaps','plan','impact'];
            for(const [page,active,own] of [['/journey.html#industry','industry'],['/journey.html#career=software-engineer','explore'],['/cpp-roadmap.html','sectors','roadmap'],['/syllabus.html','sectors','syllabus'],['/sectors.html#frontend','sectors'],['/lab.html#database/x','sectors'],['/sector-plan.html#database','sectorplan'],['/cpp.html','sectorplan','assessment'],['/cpp.html#practice','sectorplan','practice'],['/cpp.html#progress','sectorplan','progress'],['/cpp-lesson.html?skill=cpp_variables','sectors','roadmap']]){
                await load(origin+page);
                assert.deepEqual(await evaluate(`[...document.querySelectorAll('.platform-nav [data-nav]')].map(a=>a.dataset.nav)`),expected,page);
                assert.equal(await evaluate(`document.querySelectorAll('.platform-nav').length`),1,page);
                assert.deepEqual(await evaluate(`[...document.querySelectorAll('.platform-nav [aria-current="page"]')].map(a=>a.dataset.nav)`),[active],page);
                assert.equal(await text('.platform-nav [data-nav="home"]'),'Career home',page);assert.doesNotMatch(await evaluate(`document.querySelector('.platform-nav').textContent`),/Software Engineer|C\+\+/,page);
                assert.deepEqual(await evaluate(`[...document.querySelectorAll('.career-pages a')].map(a=>a.dataset.careerPage)`),own?['roadmap','syllabus','assessment','practice','progress']:[],page);
                if(own)assert.deepEqual(await evaluate(`[...document.querySelectorAll('.career-pages [aria-current="page"]')].map(a=>a.dataset.careerPage)`),[own],page);
            }
            await load(origin+'/journey.html#plan');await click('[data-language="bn"]');assert.equal(await text('.platform-nav [data-nav="sectors"]'),'পাঠ ও ল্যাব');assert.equal(await text('.platform-nav [data-nav="home"]'),'শুরুর পাতা');await click('[data-language="en"]');
        });
        await test('syllabus page: 16 modules in both languages, lesson progress, direct links and no overflow on desktop or mobile in both themes',async()=>{
            await load(origin+'/syllabus.html');const saved=await evaluate(`JSON.stringify([localStorage.getItem('skillbridge.cpp.learning.v1'),localStorage.getItem('skillbridge.cpp.lessonLanguage.v1'),localStorage.getItem('skillbridge.cpp.theme.v1')])`);
            await evaluate(`localStorage.setItem('skillbridge.cpp.lessonLanguage.v1','en');localStorage.removeItem('skillbridge.cpp.learning.v1');updateCppLearning('sql_basics','opened');updateCppLearning('sql_basics','studied');updateCppLearning('sql_basics','check',CPP_TOPIC_LESSONS.sql_basics.questions.map(q=>q.answer))`);
            await load(origin+'/syllabus.html#module-databases');
            assert.equal(await evaluate(`document.querySelectorAll('.syllabus-module').length`),16);assert.equal(await evaluate(`document.querySelector('#module-databases').open`),true);
            assert.match(await text('#module-databases summary'),/1 of 3 lessons completed/);assert.match(await text('#module-databases .syllabus-evidence'),/Job posts, Bangladesh\s*11 of 15/);assert.match(await text('#module-rest-api summary'),/0 of 2 lessons completed/);
            assert.match(await text('.syllabus-hero'),/1 of 45 lessons completed/);assert.equal(await evaluate(`document.querySelector('#syllabus-next').getAttribute('href')`),'cpp-lesson.html?skill=cpp_variables','next lesson is the first one not passed');
            await click('#syllabus-toggle');assert.equal(await evaluate(`document.querySelectorAll('.syllabus-module[open]').length`),16,'open all');await click('#syllabus-toggle');assert.equal(await evaluate(`document.querySelectorAll('.syllabus-module[open]').length`),0,'close all');
            for(const theme of ['light','dark'])for(const width of [1280,390]){
                await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width===390});await evaluate(`localStorage.setItem('skillbridge.cpp.theme.v1','${theme}')`);await load(origin+'/syllabus.html');
                await evaluate(`document.querySelectorAll('details').forEach(d=>d.open=true)`);assert.equal(await evaluate(`document.documentElement.scrollWidth<=innerWidth`),true,theme+' '+width);
            }
            await send('Emulation.setDeviceMetricsOverride',{width:1280,height:900,deviceScaleFactor:1,mobile:false});
            await click('[data-language="bn"]');assert.match(await text('#syllabus-content h1'),/সিলেবাস/);assert.equal(await text('.career-pages [data-career-page="syllabus"]'),'সিলেবাস');assert.equal(await evaluate(`document.querySelectorAll('.syllabus-module[open]').length`),16,'language switch keeps modules open');
            assert.equal(await evaluate(`localStorage.getItem('skillbridge.cpp.lessonLanguage.v1')`),'bn');
            await evaluate(`${JSON.stringify(['skillbridge.cpp.learning.v1','skillbridge.cpp.lessonLanguage.v1','skillbridge.cpp.theme.v1'])}.forEach((k,i)=>{const v=JSON.parse(${JSON.stringify('SAVED')})[i];v===null?localStorage.removeItem(k):localStorage.setItem(k,v);})`.replace(JSON.stringify('SAVED'),JSON.stringify(saved)));
        });
        await test('sectors and labs: list, search, one sector, a lab of each main type, saved progress, both languages and phone width',async()=>{
            await evaluate(`localStorage.removeItem('skillbridge.sectors.v1');localStorage.setItem('skillbridge.cpp.lessonLanguage.v1','en')`);
            await load(origin+'/sectors.html');assert.equal(await evaluate(`document.querySelectorAll('.sector-card').length`),25);assert.doesNotMatch(await text('#sectors-content'),/undefined|NaN/);
            await evaluate(`(()=>{const s=document.querySelector('.sector-search input');s.value='marketing';s.dispatchEvent(new Event('input'));})()`);assert.equal(await evaluate(`document.querySelectorAll('.sector-card').length`),1);
            for(const id of await evaluate(`SECTORS.filter(s=>!s.page).map(s=>s.id)`)){
                await load(origin+'/sectors.html#'+id);await until(async()=>await evaluate(`!!document.querySelector('.syllabus-module')`),id+' did not open');
                assert.equal(await evaluate(`document.querySelectorAll('.syllabus-module').length===SECTORS.find(s=>s.id==='${id}').modules`),true,id);assert.doesNotMatch(await text('#sectors-content'),/undefined|NaN|\[object/,id);
                assert.equal(await evaluate(`[1,2,3].every(l=>SkillSectors.loaded['${id}'].modules.some(m=>m.level===l))&&!/study days|Days? \\d/.test(document.querySelector('#sectors-content').textContent)`),true,id+' has three levels and no fixed number of study days');assert.equal(await evaluate(`[...document.querySelectorAll('#sectors-content a[target]')].every(a=>a.rel.includes('noopener'))`),true,id);
            }
            const solve=async(key,fill,button)=>{await load(origin+'/lab.html#'+key);await until(async()=>await evaluate(`!!document.querySelector('#lab-content h1')`),key+' did not open');await until(async()=>await evaluate(`!!document.querySelector('#lab-content textarea')`),key+' has no editor');
                await evaluate(`(()=>{const s=SkillSectors.loaded[${JSON.stringify('KEY')}],e=document.querySelector('#lab-content textarea');e.value=s.labs.find(l=>l.id===${JSON.stringify('LAB')}).solution;e.dispatchEvent(new Event('input',{bubbles:true}));})()`.replace('KEY',key.split('/')[0]).replace('LAB',key.split('/')[1]));
                await evaluate(`[...document.querySelectorAll('#lab-content button')].find(b=>/check$/i.test(b.textContent.trim())).click()`);await until(async()=>await evaluate(`!!SkillSectors.progress().labs['${key}']`),key+' was not saved as finished');};
            await solve('game/hitbox');await solve('frontend/accessible-form');
            await load(origin+'/sectors.html#game');await until(async()=>/1 of 8 labs finished/.test(await text('#sectors-content')),'progress not shown');
            await evaluate(`localStorage.setItem('skillbridge.cpp.lessonLanguage.v1','bn')`);await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
            for(const page of ['/sectors.html','/sectors.html#llm-engineering','/lab.html#game/jump-feel','/lab.html#web-pentesting/'+(await evaluate(`fetch('careers/sectors/web-pentesting.js').then(r=>r.text()).then(t=>t.match(/labs: \\['([a-z-]+)'/)[1])`))]){
                await load(origin+page);await until(async()=>await evaluate(`!!document.querySelector('main h1')`),page+' did not open');await evaluate(`document.querySelectorAll('details').forEach(d=>d.open=true)`);assert.equal(await evaluate(`document.documentElement.scrollWidth<=innerWidth`),true,page);assert.match(await text('main'),/[ঀ-৿]/);
            }
            await send('Emulation.setDeviceMetricsOverride',{width:1280,height:900,deviceScaleFactor:1,mobile:false});
            await evaluate(`localStorage.removeItem('skillbridge.sectors.v1');localStorage.setItem('skillbridge.cpp.lessonLanguage.v1','en')`);await load(origin+'/journey.html#home');
        });
        await test('sector skills check, roadmap and proof: a saved draft, an explained result, real dates, honest review and no praise without proof, in both languages and on a phone',async()=>{
            const clean=()=>evaluate(`['skillbridge.sectors.v1','skillbridge.sectorPlans.v1'].forEach(k=>localStorage.removeItem(k));localStorage.setItem('skillbridge.cpp.lessonLanguage.v1','en')`),ready=async sel=>until(async()=>await evaluate(`!!document.querySelector(${JSON.stringify(sel)})`),sel+' did not appear');
            await load(origin+'/journey.html#home');await clean();await load(origin+'/sector-plan.html');await ready('#plan-content a[href="#database"]');
            await load(origin+'/sector-plan.html#database/check');await ready('.claim');const essential=await evaluate(`SectorChecks.loaded.database.skills.length`);assert.ok(essential>=12);assert.equal(await evaluate(`document.querySelectorAll('.claim').length`),essential);
            await click('#check-next');assert.match(await text('#plan-content'),/skills have no answer yet/);
            // Step 1: module 1 alone, the last module never done, the rest with help. Step 2 asks only about what was claimed.
            await evaluate(`(()=>{const c=SectorChecks.loaded.database,ms=SkillSectors.loaded.database.modules;c.skills.forEach(k=>document.querySelector('[data-skill="'+k.id+'"] input[value="'+(k.module===ms[0].id?2:k.module===ms.at(-1).id?0:1)+'"]').click());})()`);
            await load(origin+'/sector-plan.html#database/check');await ready('.check-question');assert.equal(await evaluate(`Object.keys(SectorPlan.read('database').draft.claims).length`),essential,'the claims survive a reload');
            await click('#check-next');assert.match(await text('#plan-content'),/Answer every question first/);
            // Everything right, except the first module: one confident mistake and one honest “I don't know”.
            const fill=()=>evaluate(`(()=>{const c=SectorChecks.loaded.database;document.querySelectorAll('.check-question').forEach(f=>{const q=c.questions.find(q=>q.id===f.dataset.question),i=c.questions.indexOf(q),want=i===0?1:i===1?-1:q.answer;[...f.querySelectorAll('input')].find(x=>Number(x.value)===want).click();});})()`);
            await fill();await load(origin+'/sector-plan.html#database/check');await ready('.check-question');assert.equal(await evaluate(`Object.keys(SectorPlan.read('database').draft.picks).length`),2,'the draft survives a reload');
            for(let i=0;i<30&&await evaluate(`!!document.querySelector('.check-question')`);i++){await fill();await click('#check-next');await pause(80);}
            await ready('#result-plan');assert.equal(await text('.level-name'),'Beginner','missed must-have basics hold the level down');assert.match(await text('.check-answer'),/Your answer[\s\S]*Right answer[\s\S]*Why/);
            const last=await evaluate(`(()=>{const r=SectorPlan.read('database').checks.at(-1),ms=SkillSectors.loaded.database.modules;return {first:Object.keys(r.results).filter(k=>k.startsWith(ms[0].id+'-')).length,none:Object.keys(r.results).filter(k=>k.startsWith(ms.at(-1).id+'-')).length,deep:Object.keys(r.results).filter(k=>k.endsWith('-deep')).length,modules:ms.length};})()`);
            assert.equal(last.first,2,'no harder question after a miss');assert.equal(last.none,0,'no question about a skill never done');assert.equal(last.deep,last.modules-2);
            await click('#result-plan');await ready('#plan-summary');assert.match(await text('#plan-summary'),/hours a day.*you finish around/);assert.match(await text('#plan-content'),/Your level is “Beginner”/);assert.match(await text('#plan-content'),/You said you can do this alone, but missed/);assert.match(await text('#plan-content'),/No lab finished yet/);
            const before=await text('#plan-summary');await evaluate(`(()=>{const h=document.querySelector('#plan-hours');h.value='1';h.dispatchEvent(new Event('change'));})()`);await pause(80);assert.notEqual(await text('#plan-summary'),before);assert.match(await text('#plan-content'),/At 1 hour a day/);
            // A tick alone is not proof; labs, goals and a link are.
            const first=await evaluate(`SkillSectors.loaded.database.modules[0].id`);await load(origin+'/sectors.html#database/'+first);await ready('.proof-lines');
            await evaluate(`document.querySelector('.sector-done input').click()`);await pause(60);assert.match(await text('.sector-done + .proof-status'),/Not proved yet/);
            await evaluate(`(()=>{const m=SkillSectors.loaded.database.modules[0],b=document.querySelector('.proof-lines');b.querySelectorAll('input').forEach(x=>{if(!x.checked)x.click();});const l=document.querySelector('.proof-link input');l.value='https://example.com/my-work';l.dispatchEvent(new Event('change',{bubbles:true}));m.labs.forEach(id=>SkillSectors.save?.('labs','database/'+id));})()`);
            await evaluate(`(()=>{const p=SkillSectors.progress();SkillSectors.loaded.database.modules[0].labs.forEach(id=>p.labs['database/'+id]=new Date().toISOString());localStorage.setItem('skillbridge.sectors.v1',JSON.stringify(p));})()`);
            await load(origin+'/sector-plan.html#database');await ready('#plan-summary');assert.match(await text('#plan-content'),/1 of \d+ modules proved/);
            await load(origin+'/journey.html#home');assert.equal(await evaluate(`localStorage.getItem('skillbridge.sectorPlans.v1').includes('https://example.com/my-work')`),true);
            await send('Emulation.setDeviceMetricsOverride',{width:360,height:780,deviceScaleFactor:1,mobile:true});await evaluate(`localStorage.setItem('skillbridge.cpp.lessonLanguage.v1','bn')`);
            for(const page of ['','#database','#database/check','#database/result']){await load(origin+'/sector-plan.html'+page);await ready('#plan-content h1');assert.equal(await evaluate(`document.documentElement.scrollWidth<=innerWidth`),true,page);assert.match(await text('main'),/[ঀ-৿]/);assert.doesNotMatch(await text('main'),/undefined|NaN|\[object/);}
            await send('Emulation.setDeviceMetricsOverride',{width:1280,height:900,deviceScaleFactor:1,mobile:false});await clean();
            await evaluate(`localStorage.setItem('skillbridge.sectorPlans.v1','{broken')`);await load(origin+'/sector-plan.html#database');await ready('#plan-content h1');assert.match(await text('#plan-content'),/could not be read/);assert.equal(await evaluate(`localStorage.getItem('skillbridge.sectorPlans.v1')`),'{broken');
            // The older, shorter check keeps its result and asks for the new one. The Software Engineer has the same check.
            await evaluate(`localStorage.setItem('skillbridge.sectorPlans.v1',JSON.stringify({database:{checks:[{at:'2026-12-20T08:00:00Z',results:{'x-1':'right'},picks:{'x-1':0}}],start:'2026-12-20'}}))`);
            for(const page of ['#database','#database/result']){await load(origin+'/sector-plan.html'+page);await ready('#plan-content h1');assert.doesNotMatch(await text('main'),/undefined|NaN/);}await load(origin+'/sector-plan.html#database');await ready('#plan-summary');assert.match(await text('#plan-content'),/older, shorter check/);
            await clean();await load(origin+'/sector-plan.html#software-engineer/check');await ready('.claim');assert.equal(await evaluate(`document.querySelectorAll('.claim').length`),16);
            await evaluate(`document.querySelectorAll('.claim').forEach(f=>f.querySelector('input[value="0"]').click())`);await click('#check-next');await ready('#result-plan');assert.equal(await text('.level-name'),'New to this field');
            await evaluate(`(()=>{const c=SectorChecks.loaded['software-engineer'],claims={},picks={};c.skills.forEach((k,i)=>claims[k.id]=i?0:2);picks[c.skills[0].id]=1;SectorPlan.save('software-engineer',{checks:[SectorPlan.grade(c,claims,picks)]});})()`);await load(origin+'/sector-plan.html#software-engineer/result');await ready('.check-answer.is-missed [data-sector-mistake] button');
            await click('#result-plan');await ready('#plan-summary');assert.equal(await evaluate(`document.querySelectorAll('main a[href^="cpp-lesson.html"]').length>0`),true,'lessons in the plan');
            await load(origin+'/syllabus.html');await ready('#syllabus-check');for(const page of ['gaps','plan']){await evaluate(`localStorage.removeItem('skillbridge.careerJourney.v1')`);await load(origin+'/journey.html#'+page);await ready('#no-career');}
            await clean();await load(origin+'/journey.html#home');
        });
        await test('blocked or full browser storage: every page still opens and says that nothing is saved',async()=>{
            const kinds={blocked:`for(const n of ['localStorage','sessionStorage'])Object.defineProperty(window,n,{get(){throw new DOMException('denied','SecurityError')},configurable:true})`,full:`Storage.prototype.setItem=()=>{throw new DOMException('full','QuotaExceededError')}`};
            for(const source of Object.values(kinds)){
                const {identifier}=await send('Page.addScriptToEvaluateOnNewDocument',{source});
                try{for(const page of ['journey.html#home','journey.html#plan','cpp.html','cpp-roadmap.html','cpp-lesson.html?skill=git','syllabus.html','sectors.html#frontend','sector-plan.html#frontend/check','lab.html#frontend/contrast-focus']){await load(origin+'/'+page);await until(async()=>await evaluate(`!!document.querySelector('main h1,main h2')&&document.querySelector('main').innerText.length>150`),page+' stayed empty');assert.match(await text('#storage-warning'),/not saving anything[\s\S]*কিছু সেভ হচ্ছে না/,page);}}
                finally{await send('Page.removeScriptToEvaluateOnNewDocument',{identifier});}
            }
            await load(origin+'/journey.html#home');assert.equal(await evaluate(`!!document.querySelector('#storage-warning')`),false);
        });
        await test('every lesson page has an always-visible Ask AI Tutor at the bottom, in English and Bangla',async()=>{
            for(const id of ['cpp_basics','dsa','debugging','git','cpp_flow','sql_basics','career_interviews']){
                await load(origin+'/cpp-lesson.html?skill='+id);
                assert.equal(await evaluate(`!!document.querySelector('main > #lesson-tutor') && (document.querySelector('#lesson-practice').compareDocumentPosition(document.querySelector('#lesson-tutor'))&Node.DOCUMENT_POSITION_FOLLOWING)>0 && !document.querySelector('#lesson-tutor').hidden`),true,id);
                assert.match(await text('#lesson-tutor h2'),/Ask AI Tutor/);assert.equal(await evaluate(`!!document.querySelector('#lesson-tutor textarea') && !!document.querySelector('#lesson-tutor button[type=submit]')`),true,id);
            }
            await evaluate(`localStorage.setItem('skillbridge.cpp.lessonLanguage.v1','bn')`);await load(origin+'/cpp-lesson.html?skill=cpp_flow');assert.match(await text('#lesson-tutor h2'),/AI টিউটরকে জিজ্ঞেস করুন/);
            await evaluate(`localStorage.setItem('skillbridge.cpp.lessonLanguage.v1','en')`);await load(origin+'/journey.html#home');
        });
        await test('Explain my mistake: only under wrong answers, right request, follow-ups, Bangla, and practice attempts',async()=>{
            const help=async()=>{await until(async()=>await evaluate(`!!document.querySelector('.mistake-help article') && !document.querySelector('[data-explain-mistake]').disabled`),'Mistake explanation did not appear');};
            await evaluate(`localStorage.setItem('skillbridge.cpp.lessonLanguage.v1','en');localStorage.removeItem('skillbridge.cpp.learning.v1')`);
            await load(origin+'/cpp-lesson.html?skill=cpp_flow');
            await evaluate(`updateCppLearning('cpp_flow','opened');updateCppLearning('cpp_flow','studied');updateCppLearning('cpp_flow','check',[0,0])`);await load(origin+'/cpp-lesson.html?skill=cpp_flow#check');
            assert.equal(await evaluate(`document.querySelectorAll('#lesson-check-feedback [data-explain-mistake]').length`),1,'one wrong answer, one button');
            await click('#lesson-check-feedback [data-explain-mistake]');await help();
            let sent=tutorBodies.at(-1);assert.deepEqual([sent.lessonId,sent.activityId,sent.interaction],['cpp_flow','knowledge-check',{type:'check',question:0,answer:0,followUp:false}]);
            assert.equal(await evaluate(`window.tutorInjected`),undefined);
            const calls=tutorRequests;await evaluate(`(()=>{const f=document.querySelector('.mistake-help form'),i=f.querySelector('textarea');i.value='Why does 9 count?';i.dispatchEvent(new Event('input'));f.requestSubmit();})()`);
            await until(async()=>await evaluate(`document.querySelectorAll('.mistake-help article').length`)===3,'Follow-up reply missing');sent=tutorBodies.at(-1);assert.equal(tutorRequests,calls+1);assert.equal(sent.interaction.followUp,true);assert.equal(sent.history.length,2);
            await evaluate(`(()=>{const s=document.querySelector('#topic-lesson-language');s.value='bn';s.dispatchEvent(new Event('change'));})()`);
            assert.equal(await text('#lesson-check-feedback [data-explain-mistake]'),'আমার ভুলটি বুঝিয়ে দিন');assert.equal(await evaluate(`document.querySelectorAll('.mistake-help .chat-tutor .chat-live').length===document.querySelectorAll('.mistake-help .chat-tutor').length`),true,'each explanation says that AI can be wrong');assert.equal(await evaluate(`document.querySelectorAll('.mistake-help article').length`),3,'the explanation survives a language switch');
            const before=tutorRequests;await load(origin+'/cpp-lesson.html?skill=cpp_flow#practice');await click('#lesson-practice [data-explain-mistake]');assert.match(await text('#lesson-practice .mistake-status'),/নিজের মতো করে কিছু লিখুন/);assert.equal(tutorRequests,before,'no call without an attempt');
            await evaluate(`document.querySelector('#lesson-exercise-output textarea').value='int countPassing() { return 0; }'`);await click('#lesson-practice [data-explain-mistake]');await until(async()=>tutorRequests===before+1,'Practice request missing');
            sent=tutorBodies.at(-1);assert.equal(sent.activityId,'practice');assert.equal(sent.language,'bn');assert.equal(sent.interaction.submission,'int countPassing() { return 0; }');
            await evaluate(`localStorage.setItem('skillbridge.cpp.lessonLanguage.v1','en');localStorage.setItem('skillbridge.cpp.aiPlan.v1',${JSON.stringify(JSON.stringify({plan:plan(99)}))})`);await load(origin+'/cpp.html#practice');await until(async()=>await evaluate(`!!document.querySelector('#cpp-ai-plan-output .mistake-help')`),'AI practice has no mistake help');
            await evaluate(`document.querySelector('#cpp-ai-plan-output textarea').value='int main() { return 1; }'`);await click('#cpp-ai-plan-output [data-explain-mistake]');await until(async()=>tutorRequests===before+2,'AI practice request missing');
            sent=tutorBodies.at(-1);assert.equal(sent.activityId,'ai-practice');assert.ok(sent.interaction.exercise.title&&sent.interaction.exercise.detail);
            await evaluate(`localStorage.removeItem('skillbridge.cpp.learning.v1');localStorage.removeItem('skillbridge.cpp.aiPlan.v1')`);await load(origin+'/journey.html#home');
        });
        await test('jobs page: every skill has a colour and a way to learn it, live jobs are plain text, nothing repeats or judges, unchecked adverts are labelled, and a dead feed shows no jobs',async()=>{
            await evaluate(`CareerJourney.save({goal:'software-engineer',market:'BD'});sessionStorage.removeItem('skillbridge.jobs.sector')`);liveCalls=[];await load(origin+'/journey.html#industry');await until(async()=>/We read 7 real job adverts/.test(await text('#journey-content')),'Industry evidence did not load');
            const sources=()=>evaluate(`document.querySelector('#jobs-sources').textContent`);assert.equal(await evaluate(`document.querySelector('#jobs-sources').open`),false);assert.match(await sources(),/The project lead checked them\./);assert.match(await sources(),/small sample/);assert.equal(await evaluate(`document.querySelectorAll('#jobs-sources li a').length`),7);
            assert.equal(await evaluate(`[...document.querySelectorAll('#jobs-demand li .skill-chip')].every(x=>x.matches('a[href]')&&/skill-(language|ai|systems|design|people|tool)/.test(x.className))`),true,'every skill in the chart opens something to learn from');assert.match(await evaluate(`[...document.querySelectorAll('#jobs-demand .skill-chip')].find(x=>/Spring Boot/.test(x.textContent)).href`),/spring\.io/);assert.match(await text('#jobs-start'),/Start with Python/);
            assert.equal(await evaluate(`new Set([...document.querySelectorAll('#jobs-demand li .skill-chip')].map(x=>getComputedStyle(x).color)).size>=3`),true,'kinds of skill look different');
            assert.doesNotMatch(await evaluate(`document.querySelector('#journey-content').textContent`),/Not tested|proof for|Not ready|undefined|NaN/i);
            assert.match(await text('#jobs-demand'),/Python/);assert.match(await text('#jobs-demand'),/3 of 7/);
            assert.equal(await evaluate(`[...document.querySelectorAll('#jobs-demand .bar-fill')].every(b=>parseFloat(b.style.width)>0&&parseFloat(b.style.width)<=100)`),true);
            await until(()=>evaluate(`document.querySelectorAll('#jobs-live .job-card').length===2`),'Live jobs missing');assert.match(await text('#jobs-live'),/Checked just now/);assert.match(await text('#jobs-live'),/Junior <b>Developer<\/b>/);assert.equal(await evaluate(`document.querySelectorAll('#jobs-live b').length`),0,'feed text is never HTML');
            assert.deepEqual(liveCalls,['/api/jobs/live?sector=software-engineer&market=BD'],'one request, only field and market');
            assert.equal(await evaluate(`[...document.querySelectorAll('#journey-content a[href^="https://"]')].every(a=>a.rel.includes('noopener'))`),true);
            await click('[data-language="bn"]');await pause(60);assert.match(await text('#jobs-demand'),/সবচেয়ে বেশি চায়/);await click('[data-language="en"]');
            const pick=async(sel,v)=>{await evaluate(`(()=>{const x=document.querySelector('${sel}');x.value='${v}';x.dispatchEvent(new Event('change'))})()`);await pause(150);};
            liveFail=true;await pick('#jobs-sector','cybersecurity');await until(async()=>/did not answer/.test(await text('#jobs-live')),'Feed failure not shown');assert.equal(await evaluate(`document.querySelectorAll('#jobs-live .job-card').length`),0);
            assert.match(await sources(),/no person has checked them yet/);assert.equal(await evaluate(`CareerJourney.read().goal`),'software-engineer','looking at another field does not change the goal');
            await pick('#jobs-sector','blockchain');assert.match(await text('#jobs-demand'),/no recent advert/);liveFail=false;await evaluate(`sessionStorage.removeItem('skillbridge.jobs.sector')`);
        });
        await test('impact page: an empty learner gets no praise, the example is labelled and never saved, and another tab updates it',async()=>{
            const keep=await evaluate(`JSON.stringify(Object.fromEntries(Object.entries(localStorage)))`);
            await evaluate(`localStorage.clear();CareerJourney.save({goal:'software-engineer'})`);await load(origin+'/journey.html#impact');
            assert.match(await text('#impact-answer'),/no proof of learning yet/);assert.match(await text('#impact-proved'),/Nothing yet/);assert.equal(await evaluate(`!!document.querySelector('#impact-sample')`),false);
            const before=await evaluate(`JSON.stringify(Object.entries(localStorage).sort())`);await click('#impact-example');assert.match(await text('#impact-sample'),/EXAMPLE\. Made-up numbers/);assert.equal(await evaluate(`JSON.stringify(Object.entries(localStorage).sort())`),before);
            await click('#impact-sample button');assert.equal(await evaluate(`!!document.querySelector('#impact-sample')`),false);
            await evaluate(`localStorage.setItem(CPP_LEARNING_KEY,JSON.stringify({git:{openedAt:new Date().toISOString(),studiedAt:new Date().toISOString()}}));window.dispatchEvent(new StorageEvent('storage',{key:CPP_LEARNING_KEY}))`);
            await until(async()=>/marked as studied without a passed check/.test(await text('#impact-problems')),'Impact did not update');assert.match(await text('#impact-answer'),/not on track yet/);
            await evaluate(`(()=>{localStorage.clear();for(const [k,v] of Object.entries(JSON.parse(${JSON.stringify(keep)})))localStorage.setItem(k,v)})()`);
        });
        await test('the menu stays the same for every career goal and the first screen follows the chosen career',async()=>{
            await load(origin+'/cpp-roadmap.html');const menus=[];
            for(const goal of [null,'software-engineer','backend','cybersecurity']){
                await evaluate(`localStorage.removeItem('skillbridge.careerJourney.v1')`);if(goal){await load(origin+'/journey.html#home');await evaluate(`CareerJourney.save({goal:'${goal}'})`);}
                await load(origin+'/journey.html#industry');menus.push(await evaluate(`document.querySelector('.platform-nav').innerText`));
            }
            assert.equal(new Set(menus).size,1);
            await evaluate(`document.querySelector('.platform-nav [data-nav="sectorplan"]').click()`);await until(async()=>/sector-plan\.html$/.test(await evaluate('location.href')),'menu link did not open');await until(async()=>evaluate(`!!document.querySelector('main .sector-card')`),'career list did not appear');
            assert.doesNotMatch(await text('main'),/C\+\+/);
        });
        await test('Select this career goal asks about the skills check (Software Engineer) and the Industry cards hide notes behind a Note link',async()=>{
            await evaluate(`localStorage.removeItem('skillbridge.careerJourney.v1')`);await load(origin+'/journey.html#career=software-engineer');
            assert.match(await text('#skills-check-button'),/Check my skills and get a personal plan/);assert.doesNotMatch(await text('#journey-content'),/partial C\+\+ diagnostic/);
            await evaluate(`[...document.querySelectorAll('#journey-content button')].find(b=>b.textContent==='Select this career goal').click()`);await pause(60);
            assert.equal(await evaluate(`CareerJourney.read().goal`),'software-engineer');
            const d=await text('#skills-check-dialog');assert.match(d,/16 questions/);assert.match(d,/C\+\+ basics/);assert.match(d,/partial/);assert.equal(await evaluate(`document.querySelector('#skills-check-dialog [role=dialog]').getAttribute('aria-modal')`),'true');
            await click('[data-language="bn"]');await pause(60);
            await evaluate(`[...document.querySelectorAll('#journey-content button')].find(b=>b.id==='skills-check-button').click()`);await pause(60);assert.match(await text('#skills-check-dialog'),/১৬টি প্রশ্ন/);await click('[data-language="en"]');
            await evaluate(`document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}))`);await pause(60);assert.equal(await evaluate(`!!document.getElementById('skills-check-dialog')`),false,'Escape closes it');
            await evaluate(`document.getElementById('skills-check-button').click()`);await pause(60);await click('#skills-check-skip');await pause(80);
            assert.equal(await evaluate(`location.hash`),'#plan');assert.equal(await evaluate(`!!document.getElementById('skills-check-dialog')`),false);
            await load(origin+'/journey.html#career=software-engineer');await evaluate(`document.getElementById('skills-check-button').click()`);await pause(60);await evaluate(`document.getElementById('skills-check-start').click()`);await pause(150);
            assert.equal(await evaluate(`location.pathname.endsWith('cpp.html')&&location.hash==='#assessment'`),true,'start goes to the assessment');
            await load(origin+'/journey.html#industry');await until(()=>evaluate(`!!document.querySelector('#jobs-sources')`),'Industry evidence did not load');
            assert.equal(await evaluate(`[...document.querySelectorAll('#journey-content p')].filter(p=>!p.closest('details')&&/team review|not an independent|project lead/.test(p.textContent)).length`),0,'how it was checked stays inside the closed part');
        });
        await test('Explore careers cards have long descriptions in both languages and clearly separated buttons; preferences are laid out in a roomy grid',async()=>{
            await load(origin+'/journey.html#explore');
            assert.equal(await evaluate(`document.querySelectorAll('.career-card .career-facts').length`),12);
            const first=await text('.career-card .career-facts');assert.match(first,/A typical day/);assert.match(first,/Common tools/);assert.match(first,/Who it tends to suit/);assert.match(first,/How it differs/);
            assert.match(await text('.career-card .support-label'),/What SkillBridge covers today/);
            assert.equal(await evaluate(`(()=>{const a=document.querySelector('.card-actions .card-link').getBoundingClientRect(),b=document.querySelector('.card-actions .button').getBoundingClientRect();return b.left-a.right>=16||b.top>=a.bottom;})()`),true,'link and Shortlist do not touch');
            await click('[data-language="bn"]');await pause(60);assert.match(await text('.career-card .career-facts'),/সাধারণ একটি দিন/);await click('[data-language="en"]');
            await evaluate(`CareerJourney.save({goal:'software-engineer'})`);await load(origin+'/journey.html#plan');
            assert.equal(await evaluate(`getComputedStyle(document.querySelector('.preferences-grid')).display`),'grid');
            assert.equal(await evaluate(`document.querySelectorAll('.preferences-grid > label').length`),7);
            assert.equal(await evaluate(`parseFloat(getComputedStyle(document.querySelector('.preferences-grid')).columnGap)>=20`),true);
            assert.equal(await evaluate(`(()=>{const r=[...document.querySelectorAll('.preferences-grid > label')].map(l=>l.getBoundingClientRect());return r.every((x,i)=>r.every((y,j)=>i===j||x.right<=y.left+1||y.right<=x.left+1||x.bottom<=y.top+1||y.bottom<=x.top+1));})()`),true,'no overlapping fields');
        });
        await test('marking a lesson studied shows a saved confirmation and moves to the knowledge check',async()=>{
            await load(origin+'/cpp-lesson.html?skill=cpp_variables');await evaluate(`localStorage.removeItem('skillbridge.cpp.learning.v1')`);await load(origin+'/cpp-lesson.html?skill=cpp_variables#lesson');
            assert.equal(await evaluate(`!!document.querySelector('#studied-confirmation')`),false);
            await click('#mark-studied');
            assert.match(await text('#studied-confirmation'),/Saved\. You marked this lesson as studied/);assert.equal(await evaluate(`document.querySelector('#studied-confirmation').dataset.state`),'saved');
            await until(()=>evaluate(`location.hash==='#check'||document.activeElement?.closest?.('#lesson-check-form')!==null`),'did not move to the knowledge check');
            assert.equal(await evaluate(`document.querySelector('#lesson-check-fields').disabled`),false);
            assert.ok(await evaluate(`JSON.parse(localStorage.getItem('skillbridge.cpp.learning.v1')).cpp_variables.studiedAt`));
        });
        await test('demo path: passing a lesson updates the stage bar and chips, and Next/Previous lesson work',async()=>{
            await load(origin+'/cpp-lesson.html?skill=cpp_variables');await evaluate(`localStorage.removeItem('skillbridge.cpp.learning.v1');localStorage.removeItem('skillbridge.cpp.tree.v1')`);
            await load(origin+'/cpp-roadmap.html');
            assert.match(await evaluate(`document.querySelector('.phase-card').textContent`),/0\/13 available lessons completed/);
            await load(origin+'/cpp-lesson.html?skill=cpp_variables&topic=cpp.variables#lesson');
            assert.equal(await evaluate(`document.querySelector('.lesson-sequence a[rel="prev"]')`),null);
            assert.match(await evaluate(`document.querySelector('.lesson-sequence a[rel="next"]').textContent`),/Next lesson: Control flow/);
            await click('#mark-studied');
            // Answer one question wrong first: honest "not passed yet" state, no completion.
            const answers=await evaluate(`cppLessonContent('cpp_variables').questions.map(q=>q.answer)`);
            await click(`input[name="check-0"][value="${(answers[0]+1)%3}"]`);await click(`input[name="check-1"][value="${answers[1]}"]`);
            await evaluate(`document.querySelector('#lesson-check-form').requestSubmit()`);
            assert.match(await text('#lesson-check-feedback'),/counts as completed on your roadmap once both answers are correct/);
            assert.match(await evaluate(`document.querySelector('#next-lesson').className`),/button-secondary/);
            await load(origin+'/cpp-roadmap.html#subject=cpp-language');
            const failedChips=await evaluate(`[...document.querySelector('a[href="#topic=cpp.variables"]').querySelectorAll('.node-badge')].map(b=>b.textContent)`);
            assert.deepEqual(failedChips,['Check not passed yet','Current position']);
            assert.match(await evaluate(`document.querySelector('.level-intro').textContent`),/0\/8 available lessons completed · 1 in progress/);
            // Retry and pass: the lesson now counts.
            await load(origin+'/cpp-lesson.html?skill=cpp_variables&topic=cpp.variables#check');
            await click('#retry-check');await click(`input[name="check-0"][value="${answers[0]}"]`);await click(`input[name="check-1"][value="${answers[1]}"]`);
            await evaluate(`document.querySelector('#lesson-check-form').requestSubmit()`);
            assert.match(await text('#lesson-check-feedback'),/2\/2 - Passed/);
            assert.match(await evaluate(`document.querySelector('#next-lesson').className`),/button-primary/);
            assert.equal(await evaluate(`document.querySelector('#next-lesson').getAttribute('href')`),'cpp-lesson.html?skill=cpp_flow&topic=cpp.flow#lesson');
            await load(origin+'/cpp-roadmap.html');
            assert.match(await evaluate(`document.querySelector('.phase-card').textContent`),/1\/13 available lessons completed/);
            assert.equal(await evaluate(`document.querySelector('.phase-card progress').value`),1);
            await load(origin+'/cpp-roadmap.html#subject=cpp-language');
            assert.deepEqual(await evaluate(`[...document.querySelector('a[href="#topic=cpp.variables"]').querySelectorAll('.node-badge')].map(b=>b.textContent)`),['Lesson completed','Current position']);
            // Next lesson, then back again with Previous lesson.
            await load(origin+'/cpp-lesson.html?skill=cpp_variables&topic=cpp.variables#check');
            await evaluate(`location.href=document.querySelector('#next-lesson').href`);
            await until(()=>evaluate(`location.search.includes('skill=cpp_flow')&&!!document.querySelector('.lesson-sequence')`),'Next lesson did not open');
            assert.match(await evaluate(`document.querySelector('.lesson-sequence a[rel="prev"]').textContent`),/Previous lesson: Variables and data types/);
            await load(origin+'/cpp-roadmap.html#subject=cpp-language');
            assert.deepEqual(await evaluate(`[...document.querySelector('a[href="#topic=cpp.flow"]').querySelectorAll('.node-badge')].map(b=>b.textContent)`),['Currently studying','Current position']);
            assert.deepEqual(await evaluate(`[...document.querySelector('a[href="#topic=cpp.variables"]').querySelectorAll('.node-badge')].map(b=>b.textContent)`),['Lesson completed']);
        });
        await test('tester problems: locked quiz, missing ratings, AI practice without results and empty answers all explain themselves and offer a way forward',async()=>{
            await load(origin+'/cpp.html#practice');await evaluate(`localStorage.clear()`);await load(origin+'/cpp.html#practice');
            assert.equal(await evaluate(`document.querySelector('#generate-cpp-ai-plan').offsetParent===null`),true);assert.match(await text('#practice-needs-check'),/finish your skills check/);
            await click('#practice-needs-check a');await until(()=>evaluate(`location.hash==='#assessment'`),'Practice did not lead to the check');
            const start=`[...document.querySelectorAll('#adaptive-assessment button')].find(b=>b.textContent==='Start the 16 questions').click()`;
            await evaluate(start);assert.match(await text('#cpp-rating-status'),/4 left/);assert.equal(await evaluate(`document.activeElement.name`),'cpp_basics');assert.equal(await evaluate(`document.querySelectorAll('.needs-rating').length`),4);
            for(const id of ['cpp_basics','dsa','debugging','git'])await click('input[name="'+id+'"][value="1"]');
            assert.deepEqual(await evaluate(`JSON.parse(localStorage.getItem('skillbridge.cpp.ratings.v1')).ratings`),{cpp_basics:1,dsa:1,debugging:1,git:1},'the last rating saves all four');
            await evaluate(start);assert.equal(await evaluate(`!!document.querySelector('#adaptive-form')&&document.querySelector('#skill-ratings').offsetParent===null`),true);
            for(const [language,locked,missing] of [['en',/locked/,/answer/],['bn',/এখনো খোলেনি/,/উত্তর দিন/]]){
                await evaluate(`localStorage.removeItem('skillbridge.cpp.learning.v1');localStorage.setItem('skillbridge.cpp.lessonLanguage.v1','${language}')`);
                await load(origin+'/cpp-lesson.html?skill=cpp_flow&topic=cpp.flow#check');
                assert.equal(await evaluate(`document.querySelector('#lesson-check-fields').disabled`),true);assert.match(await text('#check-locked'),locked);
                await click('#check-locked button');await pause(60);
                assert.equal(await evaluate(`document.querySelector('#lesson-check-fields').disabled`),false);assert.equal(await evaluate(`!!document.querySelector('#check-locked')`),false);
                await click('input[name="check-0"]');await evaluate(`document.querySelector('#lesson-check-form').requestSubmit()`);
                assert.match(await text('#answers-missing'),missing);assert.equal(await evaluate(`document.activeElement.name`),'check-1');
                await click('input[name="check-1"]');await evaluate(`document.querySelector('#lesson-check-form').requestSubmit()`);assert.equal(await text('#answers-missing'),'');
            }
            await evaluate(`localStorage.setItem('skillbridge.cpp.lessonLanguage.v1','en')`);await load(origin+'/cpp-lesson.html?skill=cpp_flow&topic=cpp.flow#practice');
            await click('#lesson-exercise-output .button');assert.match(await text('#lesson-exercise-output [role="status"]'),/Write your answer/);assert.equal(await evaluate(`localStorage.getItem('skillbridge.cpp.lessonWork.cpp_flow.v1')`),null);
            await evaluate(`document.querySelector('#lesson-exercise-output textarea').value='int main(){}'`);await click('#lesson-exercise-output .button');assert.match(await text('#lesson-exercise-output [role="status"]'),/saved successfully/);
            await load(origin+'/cpp-roadmap.html');assert.equal(await evaluate(`document.querySelectorAll('.next-step-bar').length`),1);assert.match(await text('.next-step-action'),/Next: /);
        });
        await test('expanded follow-up explains the missing fixed baseline, then submits and shows results',async()=>{
            await load(origin+'/cpp.html#followup');
            await evaluate(`localStorage.removeItem(CppAssessment.key)`);await load(origin+'/cpp.html#followup');
            assert.equal(await evaluate(`document.querySelector('#expanded-followup-gate').hidden`),false);
            assert.equal(await evaluate(`document.querySelector('#expanded-followup-form').hidden`),true);
            assert.match(await text('#expanded-followup-gate'),/Take the fixed diagnostic first/);
            await click('#expanded-followup-gate a');
            await until(()=>evaluate(`location.hash==='#fixed-diagnostic'&&document.querySelector('#fixed-diagnostic').open&&!!document.querySelector('#cpp-assessment-form').offsetParent`),'fixed diagnostic did not open');
            await evaluate(`CppAssessment.append(${JSON.stringify(baseline)})`);
            await load(origin+'/cpp.html#followup');
            assert.equal(await evaluate(`document.querySelector('#expanded-followup-gate').hidden`),true);
            assert.equal(await evaluate(`document.querySelector('#expanded-followup-form').hidden`),false);
            await evaluate(`CppAssessment.bank.followup.forEach(q=>document.querySelector('#expanded-followup-form input[name="'+q.id+'"][value="'+q.correctIndex+'"]').click())`);
            await evaluate(`document.querySelector('#expanded-followup-form').requestSubmit()`);
            await until(()=>evaluate(`location.hash==='#progress'`),'follow-up did not move to results');
            assert.match(await text('#expanded-comparison'),/Latest 16\/16/);
            assert.match(await text('#expanded-followup-result'),/Follow-up: 16\/16/);
        });
        assert.deepEqual(errors,[],'Unexpected page exceptions');
        console.log(groups+' browser UI test groups passed; '+requests+' mocked generation requests; no live AI requests.');
    } finally {if(ws)ws.close();chrome.kill();server.close(); /* Isolated temporary browser profile is retained for debugging. */}
})().catch(error=>{console.error(error);server.close();process.exitCode=1;});
