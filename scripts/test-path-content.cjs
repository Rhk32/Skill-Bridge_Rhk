// The learning path has no empty part, and its pages have Bangla for every text they show.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'../prototype'),use=f=>require(path.join(root,f));
const C=use('careers/cpp-curriculum.js'),{translate}=use('career-bangla.js'),WHY=use('skill-check-why.js');
const load=(file,name)=>{const c=vm.createContext({});return vm.runInContext(fs.readFileSync(path.join(root,file),'utf8')+';'+name,c);};
const PROJECTS=load('careers/path-projects.js','PATH_PROJECTS'),TOPICS=load('careers/path-topics.js','PATH_TOPICS'),TITLES=load('careers/path-topics.js','PATH_LESSON_TITLES');
const LESSONS=load('careers/cpp-lessons.js','CPP_LESSONS'),BANK=use('cpp-assessment.js').bank,ADAPTIVE=use('cpp-adaptive.js');
const BANGLA=/[\u0980-\u09ff]/;let passed=0;const test=(name,fn)=>{fn();passed++;console.log('PASS',name);};
// Every [English, Bangla] pair inside a value.
function pairs(value,out=[]){
    if(Array.isArray(value)&&value.length===2&&value.every(v=>typeof v==='string')&&BANGLA.test(value[1])&&!BANGLA.test(value[0]))out.push(value);
    else if(value&&typeof value==='object')for(const v of Object.values(value))pairs(v,out);
    return out;
}
const topics=[...C.topics,...C.futureTopics];
test('every project has a full guide and every topic a lesson or a guide, in both languages',()=>{
    for(const m of C.milestones){const p=PROJECTS[m.id];assert.ok(p,m.id);for(const k of ['build','why','steps','test','show','more'])assert.ok(p[k]?.length,m.id+' '+k);assert.ok(pairs(p).length>=12,m.id);}
    for(const t of topics)if(!t.lessonId){const g=TOPICS[t.id];assert.ok(g,t.id);assert.ok(g.lessons.length&&pairs(g).length>=2,t.id);for(const id of g.lessons)assert.equal(TITLES[id]?.length,3,id);}
    for(const [en,bn] of [...pairs(PROJECTS),...pairs(TOPICS),...pairs(WHY.TEXT)])assert.ok(en&&bn&&!/এবং|সঠিক/.test(bn),bn);
});
test('the lesson names on the path are the names of the lessons themselves',()=>{
    for(const [id,[en,bn]] of Object.entries(TITLES)){const [sector,lesson]=id.split('/'),text=fs.readFileSync(path.join(root,'careers/sector-lessons',sector+'.js'),'utf8');assert.ok(text.includes(lesson)&&[en,bn].every(t=>text.includes(t)||text.includes(t.replace(/'/g,"\\'"))),id);}
});
const term=text=>!/[a-z]{3,} [a-z]{2,} [a-z]{2,}/i.test(text)||/^(git|std::|int |const |students|enrollments)/.test(text);
const need=(text,where)=>{const bn=translate(text);if(bn===null)assert.ok(term(text),`no Bangla (${where}): ${text}`);else assert.ok(BANGLA.test(bn)||term(text)||text.split(' ').length<4,text);};
test('subjects, topics, projects, older lessons and the check before and after have Bangla',()=>{
    for(const x of [...C.subjects,...topics,...C.milestones,...C.competencies,...C.careerPath.phases,...C.careerPath.specializations??[]])for(const k of ['title','name','summary','objective','coverageNote'])if(typeof x[k]==='string'&&x[k])need(x[k],x.id);
    for(const id of ['dsa','debugging','git']){const l=LESSONS[id];need(l.title,id);const walk=(v,k)=>{if(typeof v==='string'){if(!/code|id|answer/i.test(k))need(v,id);}else if(v&&typeof v==='object')for(const [n,x] of Object.entries(v))walk(x,/^\d+$/.test(n)?k:n);};walk(l,'');}
    for(const form of ['baseline','followup'])for(const q of BANK[form])for(const text of [q.question,q.explanation,...q.options])need(text,q.id);
});
test('texts with numbers and names are translated, and unknown text is left alone',()=>{
    assert.equal(translate('1/45 available lessons completed'),'৪৫টি পাঠের মধ্যে ১টি শেষ');assert.match(translate('Next lesson: Recursion →'),/^পরের পাঠ/);
    assert.match(translate('0/2 correct: prioritise introductory study. Your confidence is high, but these answers suggest reviewing this topic. Two answers do not establish mastery.'),/২টির মধ্যে ০টি/);
    assert.equal(translate('A text we do not know at all.'),null);assert.equal(translate('  '),null);
    // Every reason that the adaptive check can give.
    const ratings={cpp_basics:3,dsa:1,debugging:0,git:2};
    for(const right of [0,1,2]){let s=ADAPTIVE.create(ratings);while(s.status!=='completed'){const q=ADAPTIVE.next(s),n=s.results.length;s=ADAPTIVE.answer(s,right===1||right===2&&n%2?q.correctIndex:(q.correctIndex+1)%q.en.options.length);}
        for(const r of ADAPTIVE.recommendations(s)){const bn=translate(r.reason);assert.ok(bn&&!/[A-Za-z]{4,}/.test(bn),r.reason+' -> '+bn);}}
});
test('the three career pages load the Bangla, and every check explains why it comes first',()=>{
    for(const f of ['cpp.html','cpp-roadmap.html','cpp-lesson.html']){const html=fs.readFileSync(path.join(root,f),'utf8');for(const s of ['careers/career-bangla-text.js','careers/career-bangla-lessons.js','career-bangla.js'])assert.ok(html.includes(`src="${s}"`),f+s);}
    for(const f of ['cpp.html','sector-plan.html'])assert.ok(fs.readFileSync(path.join(root,f),'utf8').includes('skill-check-why.js'));
    assert.match(fs.readFileSync(path.join(root,'sector-plan.js'),'utf8'),/step === 'claims'\) \{\s+SkillCheckWhy\.draw/);
});
console.log(passed+' path content tests passed.');
