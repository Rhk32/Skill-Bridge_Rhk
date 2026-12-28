// Our own exercises: every program is compiled and really prints what the exercise says, and the AI's exercises with a
// known kind of mistake are replaced.
const assert=require('node:assert/strict'),{execFileSync,spawnSync}=require('node:child_process'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const Adaptive=require('../prototype/cpp-adaptive.js');
(async()=>{
    const {debuggingTasks,ownTasks,debuggingTask,taskProblem,finishPlan}=await import('../services/plan-exercises.mjs');
    const {spokenBangla}=await import('../services/tutor-format.mjs');
    const dir=fs.mkdtempSync(path.join(os.tmpdir(),'exercise-')),compiler=spawnSync('g++',['--version'],{stdio:'ignore'}).status===0;
    // Not every compiler on Windows brings the sanitizers.
    let extra=['-fsanitize=address,undefined'];
    const run=code=>{const file=path.join(dir,'x.cpp'),exe=path.join(dir,'x.exe');fs.writeFileSync(file,code);execFileSync('g++',['-std=c++17','-Wall','-Wextra','-Werror',...extra,file,'-o',exe]);return execFileSync(exe,{encoding:'utf8'}).trim();};
    const corrected=[c=>c.replace('return sum / marks','return static_cast<double>(sum) / marks'),c=>c.replace('best = 0','best = values.at(0)'),c=>c.replace('++i)',')').replace('v.erase(v.begin() + i);','v.erase(v.begin() + i); else ++i;')];
    if(compiler){
        try{run('int main(){}');}catch{extra=[];}
        debuggingTasks.forEach((t,i)=>{assert.equal(run(t.code),t.shows,'exercise '+i);assert.equal(run(corrected[i](t.code)),t.wanted,'corrected exercise '+i);});
        assert.equal(run('#include <iostream>\n#include <string>\nstd::string grade(int m){ if(m<0||m>100) return "invalid"; if(m>=80) return "A"; if(m>=60) return "B"; if(m>=40) return "C"; return "F"; }\nint main(){ std::cout << grade(79); }'),'B');
        assert.equal(run('#include <iostream>\n#include <stack>\n#include <string>\nbool balanced(const std::string& s){ std::stack<char> k; for(char c:s){ if(c==\'(\'||c==\'[\'||c==\'{\') k.push(c); else if(c==\')\'||c==\']\'||c==\'}\'){ if(k.empty()) return false; char o=k.top(); k.pop(); if((c==\')\'&&o!=\'(\')||(c==\']\'&&o!=\'[\')||(c==\'}\'&&o!=\'{\')) return false; } } return k.empty(); }\nint main(){ for(auto s:{"()","([])","([)]","(",")",""}) std::cout << balanced(s); }'),'110001');
    }
    if(!spawnSync('git',['--version'],{stdio:'ignore'}).error){
        const git=(...a)=>execFileSync('git',['-c','user.name=t','-c','user.email=t@example.com','-c','commit.gpgsign=false',...a],{cwd:dir,encoding:'utf8',stdio:['ignore','pipe','ignore']});
        git('init');const notes=path.join(dir,'notes.txt');fs.writeFileSync(notes,'one\n');git('add','notes.txt');git('commit','-m','one');fs.writeFileSync(notes,'one\ntwo\n');git('add','notes.txt');git('commit','-m','two');git('revert','--no-edit','HEAD');
        assert.equal(git('log','--oneline').trim().split('\n').length,3);assert.equal(fs.readFileSync(notes,'utf8').replace(/\r/g,''),'one\n');
    }
    fs.rmSync(dir,{recursive:true,force:true});
    const all=[];
    for(const l of ['en','bn'])all.push(...[0,1,2].map(i=>[l,debuggingTask(i,l)]),...Object.entries(ownTasks).map(([skill_id,t])=>[l,{skill_id,...t[l]}]));
    for(const [l,t] of all){
        assert(t.title.length<=160&&t.detail.length<=700&&t.proof.length<=300,t.title+' '+t.detail.length);assert.equal(taskProblem(t),null,t.title);
        if(l==='bn'){const prose=[t.title,t.detail,t.proof].join('\n');assert(!/[০-৯]/.test(prose));assert.equal(spokenBangla(prose),prose);}
    }
    // The live exercise of 28 Dec 2026, and the other mistakes.
    const live={skill_id:'cpp_basics',title:'অ্যারে',detail:'কিন্তু প্রোগ্রাম ক্র্যাশ করে। সঠিক কোডে লুপটি i < 5 শর্ত ব্যবহার করবে।\n\nint main(){\n    int arr[5];\n    cout<<arr[0];\n}',proof:'কোড'};
    assert.equal(taskProblem(live),'code without std::');
    assert.equal(taskProblem({detail:'int main() {\n  std::cout << 1;\n}',proof:''}),'program without #include');
    assert.equal(taskProblem({detail:'Reading v[5] crashes the program.',proof:''}),'promises a crash');
    assert.equal(taskProblem({detail:'Reading v[5] may crash or seem to work.',proof:''}),null);
    assert.equal(taskProblem({detail:'Repair the loop. The correct code will use i < 5.',proof:''}),'gives the correction away');
    assert.equal(taskProblem({detail:'Write int calculate(int a, int b, char op). Test 10+5 and 9/0.',proof:'Paste the code.'}),null);
    assert.equal(taskProblem({detail:'Print the average of 6, 7 and 8. Expected: 7.0',proof:''}),'wrong form of a whole number');assert.equal(taskProblem({detail:'Print 7.05 and 7.5.',proof:''}),null);
    const plan=finishPlan({summary:'৩টি কাজ ও সঠিক ধাপ',tasks:[live,{skill_id:'debugging',title:'x',detail:'y',proof:'z'},{skill_id:'dsa',title:'stack দিয়ে ১টি কাজ',detail:'একটি function ইম্প্লিমেন্ট করুন এবং চালান।',proof:'কোড দিন।'}]},{level:9,language:'bn'});
    assert.equal(plan.summary,'3টি কাজ আর ঠিক ধাপ');assert.equal(plan.tasks[0].title,ownTasks.cpp_basics.bn.title);assert.equal(plan.tasks[1].title,debuggingTasks[2].bn.title);assert.equal(plan.tasks[2].detail,'একটি function তৈরি করুন আর চালান।');assert.equal(plan.tasks[2].title,'stack দিয়ে 1টি কাজ');
    // Through the service, with an easier exercise after a wrong answer about debugging.
    const old=[global.fetch,process.env.GROQ_API_KEY];process.env.GROQ_API_KEY='mock';
    global.fetch=async()=>({ok:true,status:200,json:async()=>({choices:[{message:{content:JSON.stringify({summary:'Plan',tasks:['debugging','dsa','git'].map(skill_id=>({skill_id,title:'T',detail:'Do it.',proof:'Text'}))})}}]})});
    const {generateCppPlan}=await import('../services/cpp-ai.mjs'),ratings={cpp_basics:2,dsa:2,debugging:2,git:2},ask=isCorrect=>generateCppPlan({ratings,results:Object.keys(ratings).map(skillId=>({skillId,isCorrect}))});
    assert.equal((await ask(true)).tasks[0].title,debuggingTasks[2].en.title);assert.equal((await ask(false)).tasks[0].title,debuggingTasks[1].en.title);
    let a=Adaptive.create(ratings);while(Adaptive.next(a)){const q=Adaptive.next(a);a=Adaptive.answer(a,(q.correctIndex+1)%q.en.options.length);}
    assert.equal((await generateCppPlan({ratings,assessment:a})).tasks[0].title,debuggingTasks[1].en.title);
    [global.fetch]=old;if(old[1]===undefined)delete process.env.GROQ_API_KEY;else process.env.GROQ_API_KEY=old[1];
    console.log('plan exercises ok: '+all.length+' own exercises'+(compiler?', all programs compiled and run':' (no g++ here, programs not run)')+', mistakes in AI exercises are replaced');
})().catch(e=>{console.error(e);process.exit(1);});
