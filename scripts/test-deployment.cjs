const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {spawn,execFileSync} = require('node:child_process');
const root = path.resolve(__dirname,'..');
const A = require('../prototype/cpp-assessment.js');
const ratings={cpp_basics:1,dsa:1,debugging:1,git:1};
const legacy={ratings,results:Object.keys(ratings).map(skillId=>({skillId,isCorrect:false}))};
const expanded={ratings,assessment:A.score('baseline',Object.fromEntries(A.bank.baseline.map(q=>[q.id,q.correctIndex])),ratings)};
const review={exercise:{skill_id:'cpp_basics',title:'Example',detail:'Explain a reference'},code:'int value = 1;'};
const analyst={ratings:{business:1,statistics:1,programming:1,prepare:1}};
let groups=0;
async function test(name,fn){await fn();groups++;console.log('PASS',name);}
async function start(env={}) {
    const mock = `global.fetch=async(url,options)=>{console.log('MOCK_UPSTREAM_CALL');const body=JSON.parse(options.body);await new Promise(r=>setTimeout(r,120));if(body.messages?.some(m=>m.content.includes('network-fail')))throw Error('DO_NOT_EXPOSE_mock_credential');const review=body.response_format?.json_schema?.name==='cpp_code_review';return {ok:true,json:async()=>url.includes('groq')?({choices:[{message:{content:JSON.stringify(review?{requirements:[{requirement:"Reads input",result:"wrong"}],lines:[{from:1,to:1,does:"Prints the value.",mark:"mistake"}],mistakes:[{line:1,wrong:"Empty input is not checked",why:"It reads past the end",hint:"What if there is nothing?",fix:"if (v.empty()) return 0;"}],weaknesses:["No test"],summary:"Empty input breaks it.",test:{input:"an empty vector",expected:"0"},next:"Practise empty inputs",verdict:"has_mistakes"}:{summary:'Mock plan',tasks:['cpp_basics','dsa','git'].map(skill_id=>({skill_id,title:'Task',detail:'Example',proof:'Work'}))})}}]}):({status:'completed',output:[{type:'message',content:[{type:'output_text',text:JSON.stringify({summary:'Analyst mock',tasks:[{skill_id:'business',title:'Task',detail:'Example',proof:'Work'}]})}]}]})}};import('./server.mjs');`;
    const child=spawn(process.execPath,['--input-type=module','-e',mock],{cwd:root,env:{...process.env,HOST:'',NODE_ENV:'development',RENDER:'false',PORT:'0',GROQ_API_KEY:'mock-only',OPENAI_API_KEY:'mock-only',AI_REQUEST_BUDGET:'100',AI_RATE_LIMIT_MAX_REQUESTS:'10',AI_RATE_LIMIT_WINDOW_MS:'60000',AI_MAX_CONCURRENT_REQUESTS:'2',...env},stdio:['ignore','pipe','pipe'],windowsHide:true});
    let logs='',errors='';child.stderr.on('data',b=>errors+=b);
    const address=await new Promise((resolve,reject)=>{
        const timer=setTimeout(()=>reject(Error('Startup timeout: '+errors)),6000);
        child.once('error',reject);child.once('exit',()=>{clearTimeout(timer);reject(Error('Server exited: '+errors));});
        child.stdout.on('data',b=>{logs+=b;const match=logs.match(/http:\/\/([\d.]+):(\d+)/);if(match){clearTimeout(timer);resolve({host:match[1],port:match[2]});}});
    });
    return {
        ...address,
        logs:()=>logs+errors,
        calls:()=>logs.split('MOCK_UPSTREAM_CALL').length-1,
        get:(route,options)=>fetch(`http://127.0.0.1:${address.port}${route}`,options),
        post:(route,body)=>fetch(`http://127.0.0.1:${address.port}${route}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}),
        close:()=>new Promise(resolve=>{child.once('exit',resolve);child.kill();})
    };
}
(async()=>{
    const {createAiLimits}=await import('../services/ai-limits.mjs');
    await test('atomic reservations, idempotent release, sliding window, lifetime budget and invalid config',()=>{
        let clock=0;
        const limits=createAiLimits({AI_REQUEST_BUDGET:'3',AI_RATE_LIMIT_MAX_REQUESTS:'2',AI_RATE_LIMIT_WINDOW_MS:'1000',AI_MAX_CONCURRENT_REQUESTS:'1'},()=>clock);
        const release=limits.reserve();assert.throws(()=>limits.reserve(),e=>e.statusCode===429);release();release();limits.reserve()();assert.throws(()=>limits.reserve(),e=>e.retryAfter===1);
        clock=1000;limits.reserve()();clock=9000;assert.throws(()=>limits.reserve(),e=>e.statusCode===503&&/budget/.test(e.message));
        assert.throws(()=>createAiLimits({AI_REQUEST_BUDGET:'0'}).reserve(),e=>e.statusCode===503);
        for(const [name,value] of [['AI_REQUEST_BUDGET','-1'],['AI_RATE_LIMIT_MAX_REQUESTS','0'],['AI_MAX_CONCURRENT_REQUESTS','NaN'],['AI_RATE_LIMIT_WINDOW_MS','Infinity']]) assert.throws(()=>createAiLimits({[name]:value}));
    });
    await test('local, Render, production and explicit HOST bindings honor injected PORT',async()=>{
        for(const [env,host] of [[{},'127.0.0.1'],[{RENDER:'true'},'0.0.0.0'],[{NODE_ENV:'production'},'0.0.0.0'],[{NODE_ENV:'production',HOST:'127.0.0.1'},'127.0.0.1']]){
            const s=await start(env);try{assert.equal(s.host,host);assert.ok(Number(s.port)>0);assert.equal((await s.get('/api/status')).status,200);assert.equal(s.calls(),0);}finally{await s.close();}
        }
    });
    await test('shared rate limit protects generation, review and legacy AI; rejects spend no upstream calls',async()=>{
        const s=await start({AI_RATE_LIMIT_MAX_REQUESTS:'2'});try{
            assert.equal((await s.post('/api/cpp/plan',legacy)).status,200);
            assert.equal((await s.post('/api/cpp/review',review)).status,200);
            for(const route of ['/api/cpp/plan','/api/cpp/review','/api/plan']){
                const response=await s.post(route,route==='/api/plan'?analyst:route.includes('review')?review:expanded);
                assert.equal(response.status,429);assert.ok(Number(response.headers.get('retry-after'))>=1);assert.match((await response.json()).error,/wait/);
            }
            assert.equal(s.calls(),2);
        }finally{await s.close();}
    });
    await test('simultaneous requests cannot bypass concurrency or budget; blocked calls do not reach provider',async()=>{
        const s=await start({AI_REQUEST_BUDGET:'2',AI_RATE_LIMIT_MAX_REQUESTS:'100',AI_MAX_CONCURRENT_REQUESTS:'2'});try{
            const responses=await Promise.all(Array.from({length:12},(_,i)=>s.post(i%2?'/api/cpp/plan':'/api/cpp/review',i%2?expanded:review)));
            assert.equal(responses.filter(r=>r.status===200).length,2);assert.ok(responses.every(r=>[200,503].includes(r.status)));assert.equal(s.calls(),2);
            const blocked=await s.post('/api/plan',analyst);assert.equal(blocked.status,503);assert.match((await blocked.json()).error,/budget/);assert.equal(s.calls(),2);
        }finally{await s.close();}
        const busy=await start({AI_MAX_CONCURRENT_REQUESTS:'1'});try{
            const results=await Promise.all([busy.post('/api/cpp/plan',legacy),busy.post('/api/cpp/review',review)]);
            assert.deepEqual(results.map(r=>r.status).sort(),[200,429]);assert.equal(busy.calls(),1);
            assert.equal((await busy.post('/api/cpp/review',review)).status,200);
        }finally{await busy.close();}
    });
    await test('all three endpoints succeed within allowance and share the same lifetime budget',async()=>{
        const s=await start({AI_REQUEST_BUDGET:'3'});try{
            for(const [route,body,key] of [['/api/cpp/plan',expanded,'plan'],['/api/cpp/review',review,'review'],['/api/plan',analyst,'plan']]){
                const response=await s.post(route,body);assert.equal(response.status,200);assert.ok((await response.json())[key]);
            }
            assert.equal(s.calls(),3);const response=await s.post('/api/cpp/plan',legacy);assert.equal(response.status,503);assert.equal(s.calls(),3);
        }finally{await s.close();}
    });
    await test('invalid inputs spend no budget; failed upstream attempts count and raw errors never leak',async()=>{
        const s=await start({AI_REQUEST_BUDGET:'1'});try{
            for(const route of ['/api/cpp/plan','/api/cpp/review','/api/plan'])assert.equal((await s.post(route,{})).status,400);
            assert.equal(s.calls(),0);
            const failure=await s.post('/api/cpp/review',{...review,code:'network-fail'});assert.equal(failure.status,502);assert.doesNotMatch(JSON.stringify(await failure.json()),/DO_NOT_EXPOSE/);assert.doesNotMatch(s.logs(),/DO_NOT_EXPOSE/);
            assert.equal((await s.post('/api/cpp/plan',legacy)).status,503);assert.equal(s.calls(),2,'one budget slot: the main model, then the smaller backup model');
        }finally{await s.close();}
    });
    await test('budget zero blocks AI only; hosted-origin navigation, Data Analyst assets and private-file denial',async()=>{
        const s=await start({NODE_ENV:'production',AI_REQUEST_BUDGET:'0'});try{
            for(const route of ['/','/cpp.html','/cpp-roadmap.html','/cpp-lesson.html?skill=git','/cpp-assessment.js','/cpp-theme.js','/lesson.html?skill=business','/app.js','/data/sample_orders.csv','/data/sample_orders_followup.csv','/data/sample_orders_practice.csv','/data/industry-evidence.v1.json']){
                const response=await s.get(route);assert.equal(response.status,200,route);
            }
            const home=await (await s.get('/index.html')).text();assert.match(home,/href="cpp.html#assessment"/);assert.match(home,/href="cpp-roadmap.html"/);assert.match(home,/Entry-level data analyst/);
            for(const route of ['/.env','/.git/config','/services/cpp-ai.mjs','/server.mjs','/data/../.env','/data/assessment_rubric.md','/data/pilot_plan.md','/data/applied_task_rubric.md','/data/README.md'])assert.equal((await s.get(route)).status,404,route);
            assert.equal((await s.post('/api/cpp/plan',expanded)).status,503);assert.equal(s.calls(),0);
        }finally{await s.close();}
    });
    await test('root opens the career journey first screen while explicit Data Analyst and C++ pages remain accessible',async()=>{
        const s=await start();try{
            for(const route of ['/','/?judge=demo']){
                const response=await s.get(route,{redirect:'manual'});
                assert.equal(response.status,302);
                assert.equal(response.headers.get('location'),'/journey.html?start=1');
                assert.equal(response.headers.get('cache-control'),'no-store');
            }
            const redirected=await s.get('/');assert.equal(redirected.status,200);assert.ok(redirected.url.endsWith('/journey.html?start=1'));
            const journey=await redirected.text();assert.match(journey,/<script src="landing\.js\?v=[0-9a-f]{16}"><\/script>/);assert.equal((await s.get('/landing.js')).status,200);
            const analystPage=await s.get('/index.html',{redirect:'manual'});assert.equal(analystPage.status,200);assert.match(await analystPage.text(),/Entry-level data analyst/);
            for(const route of ['/cpp.html','/cpp-roadmap.html','/cpp-lesson.html?skill=git'])assert.equal((await s.get(route,{redirect:'manual'})).status,200);
            assert.equal(s.calls(),0);
        }finally{await s.close();}
    });
    await test('unchanged files are reused by the browser, changed files get a new address, and private files stay private',async()=>{
        const s=await start();try{
            const page=await s.get('/cpp.html'),html=await page.text(),tag=page.headers.get('etag');
            assert.equal(page.headers.get('cache-control'),'no-cache','pages are always re-checked');
            const links=[...html.matchAll(/(?:src|href)="([\w./-]+\.(?:js|css))(\?v=[0-9a-f]{16})?"/g)];
            assert.ok(links.length>20);assert.ok(links.every(m=>m[2]),'every script and style has a version');
            const file=await s.get('/'+links[0][1]+links[0][2]);assert.equal(file.status,200);assert.match(file.headers.get('cache-control'),/immutable/);
            for(const path of ['/'+links[0][1],'/'+links[0][1]+'?v=0000000000000000'])assert.equal((await s.get(path)).headers.get('cache-control'),'no-cache',path);
            for(const value of [tag,'W/'+tag])assert.equal((await s.get('/cpp.html',{headers:{'If-None-Match':value}})).status,304);
            assert.equal((await s.get('/cpp.html',{headers:{'If-None-Match':'"old"'}})).status,200);
            const font=await s.get('/fonts/funnel-display-latin.woff2');assert.equal(font.status,200);assert.equal(font.headers.get('content-type'),'font/woff2');
            assert.doesNotMatch(await (await s.get('/styles.css')).text(),/fonts\.googleapis/);
            assert.equal((await s.get('/server.mjs?v=0000000000000000')).status,404);
            // An old picture kept by a browser must never meet newer code (27 Dec 2026: turning objects were cut in the wrong places).
            const art=html.match(/<html data-art="([0-9a-f]{16})"/)?.[1];assert.ok(art,'pages carry the version of the pictures');
            assert.match((await s.get('/art/steps-turn.webp?v='+art)).headers.get('cache-control'),/immutable/);
            for(const path of ['/art/steps-turn.webp','/art/steps-turn.webp?v=0000000000000000','/art/bridge-wide.bin','/art/intro-wide.mp4'])assert.equal((await s.get(path)).headers.get('cache-control'),'no-cache',path);
            const home=await (await s.get('/journey.html')).text();assert.ok(home.includes('href="art/bridge-wide.webp?v='+art+'"'),'the picture asked for early has the same address as the one shown');
            for(const file of fs.readdirSync(path.join(root,'prototype')).filter(f=>f.endsWith('.js')))assert.doesNotMatch(fs.readFileSync(path.join(root,'prototype',file),'utf8').replace(/\/\*[\s\S]*?\*\//g,''),/['"`]art\/(?!\$\{name\}\?v=)/,file+' asks for pictures through artFile()');
        }finally{await s.close();}
    });
    await test('on Vercel the same handler answers without opening a port, private files stay private, and only pictures are plain files',async()=>{
        const config=JSON.parse(fs.readFileSync(path.join(root,'vercel.json'),'utf8'));
        assert.equal(config.outputDirectory,'.site');assert.match(config.buildCommand,/^rm -rf \.site && mkdir -p \.site && cp -r prototype\/art \.site\/art$/);assert.equal(config.functions['api/index.mjs'].includeFiles,'{prototype,data}/**');
        const code=`process.env.VERCEL='1';process.env.NODE_ENV='production';delete process.env.GROQ_API_KEY;const http=await import('node:http'),{default:handle}=await import('./api/index.mjs');
            const s=http.createServer(handle).listen(0,'127.0.0.1',async()=>{const out={};for(const p of ['/','/journey.html','/api/status','/data/assessment_rubric.md','/server.mjs','/vercel.json','/.env']){const r=await fetch('http://127.0.0.1:'+s.address().port+p,{redirect:'manual'});out[p]=[r.status,!!r.headers.get('content-security-policy')];}console.log(JSON.stringify(out));process.exit(0);});`;
        const out=execFileSync(process.execPath,['--input-type=module','-e',code],{cwd:root,encoding:'utf8',env:{...process.env,PORT:''}});assert.doesNotMatch(out,/is running at/);
        assert.deepEqual(JSON.parse(out.trim().split('\n').at(-1)),{'/':[302,true],'/journey.html':[200,true],'/api/status':[200,true],'/data/assessment_rubric.md':[404,true],'/server.mjs':[404,true],'/vercel.json':[404,true],'/.env':[404,true]});
    });
    await test('tracked files and publishable frontend contain no credentials or hardcoded local request URLs',()=>{
        const tracked=execFileSync('git',['ls-files','-z'],{cwd:root,encoding:'utf8'}).split('\0').filter(Boolean);
        assert.ok(!tracked.some(f=>/(^|\/)\.env($|\.)/.test(f)&&!f.endsWith('.env.example')));
        const credentials=[];
        const rawEnv=fs.existsSync(path.join(root,'.env')) ? fs.readFileSync(path.join(root,'.env'),'utf8') : '';
        for(const match of rawEnv.matchAll(/^\s*(?:GROQ|OPENAI)_API_KEY\s*=\s*(.*?)\s*$/gm)) {const value=match[1].replace(/^['"]|['"]$/g,'');if(value.length>=12)credentials.push(value);}
        const walk=folder=>fs.readdirSync(folder,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(folder,e.name)):[path.join(folder,e.name)]);
        const frontend=walk(path.join(root,'prototype')).filter(f=>/\.(js|html|css)$/.test(f));
        for(const filename of new Set([...tracked.map(f=>path.join(root,f)),...frontend])){
            const content=fs.readFileSync(filename,'utf8');assert.ok(!credentials.some(k=>content.includes(k)),'Credential found in '+path.relative(root,filename));assert.ok(!/\b(?:gsk_[A-Za-z0-9]{20,}|sk-proj-[A-Za-z0-9_-]{20,})/.test(content),'Credential-shaped text in '+path.relative(root,filename));
        }
        for(const filename of frontend){const content=fs.readFileSync(filename,'utf8');assert.ok(!/https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?/.test(content),'Localhost URL in '+path.relative(root,filename));}
    });
    console.log(groups+' deployment test groups passed; mocked providers only.');
})().catch(e=>{console.error(e);process.exitCode=1;});
