// Focused assessment UI. All model-provided content is inserted as text nodes.
(() => {
    const legacy=document.querySelector('#cpp-assessment-form').closest('section');
    const details=document.createElement('details');details.id='fixed-diagnostic';
    const summary=document.createElement('summary');summary.textContent='Optional: the fixed check, for measuring before and after';
    details.append(summary);while(legacy.firstChild)details.append(legacy.firstChild);
    legacy.append(details);
    const root=document.createElement('div');root.id='adaptive-assessment';legacy.prepend(root);
    const languageKey='skillbridge.cpp.lessonLanguage.v1';
    let lang='en',state=null,warning='';
    const t=(en,bn)=>lang==='bn'?bn.replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]):en;
    const labelTier=tier=>({beginner:t('Beginner','শুরুর লেভেল'),intermediate:t('Intermediate','মাঝারি লেভেল'),advanced:t('Advanced','উঁচু লেভেল')})[tier]||t('None observed','এখনো দেখা যায়নি');
    const el=(tag,text,parent=root)=>{const node=document.createElement(tag);if(text!==undefined)node.textContent=text;parent.append(node);return node;};
    const button=(text,action,parent=root)=>{const node=el('button',text,parent);node.type='button';node.className='button button-secondary';node.addEventListener('click',action);return node;};
    function language(){try{lang=localStorage.getItem(languageKey)==='bn'?'bn':'en';}catch{lang='en';}}
    function persist(next){CppAdaptive.saveDraft(next);state=next;document.dispatchEvent(new CustomEvent('cpp-adaptive-answer-saved'));}
    function finish(){
        const history=CppAdaptive.read();
        if(!history.some(r=>r.id===state.id))CppAdaptive.append(state);
        document.dispatchEvent(new CustomEvent('cpp-adaptive-saved'));
    }
    function result(record){
        const evidence=CppAdaptive.evidence(record),box=el('div',undefined);box.id='adaptive-results';
        el('h3',t(`You answered ${record.score} of 16 correctly`,`১৬টির মধ্যে ${record.score}টি উত্তর ঠিক হয়েছে`),box);
        el('p',t('The questions get harder or easier as you answer, so this score is not comparable with an earlier attempt. Four questions per skill give a first idea, not proof of mastery or job readiness.','আপনার উত্তর দেখে প্রশ্ন সহজ বা কঠিন হয়। তাই আগের বারের স্কোরের সঙ্গে এই স্কোর তুলনা করা যায় না। প্রতিটি দক্ষতায় চারটি প্রশ্ন থেকে শুধু একটা প্রাথমিক ধারণা পাওয়া যায়। এতে প্রমাণ হয় না যে বিষয়টি পুরো শিখে ফেলেছেন বা চাকরির জন্য তৈরি।'),box);
        const go=el('a',t('Open my roadmap','আমার রোডম্যাপ খুলুন'),box);go.href='cpp-roadmap.html';go.className='button button-primary';
        const words=tag=>tag.replace(/-/g,' ');
        el('h3',t('Skill by skill','কোন দক্ষতায় কেমন করলেন'),box);
        const grid=el('div',undefined,box);grid.className='result-grid';
        for(const c of evidence.competencies){
            const card=el('article',undefined,grid);card.className='skill-card';
            el('h4',CppAdaptive.catalog.competencies.find(s=>s.id===c.id).title,card);
            el('p',t(`${c.correct} of 4 correct`,`৪টির মধ্যে ${c.correct}টি ঠিক`),card).className='result-score';
            const meter=el('progress',undefined,card);meter.max=4;meter.value=c.correct;meter.setAttribute('aria-label',t('Correct answers','ঠিক উত্তর'));
            const line=(label,text)=>{const p=el('p',undefined,card);el('strong',label,p);[].concat(text).forEach((part,i)=>{if(i)p.append(', ');el('span',part,p);});};
            if(c.strengths.length)line(t('You got right: ','যা পেরেছেন: '),c.strengths.map(words));
            if(c.gaps.length)line(t('To learn: ','যা শিখবেন: '),c.gaps.map(g=>words(g.tag)));
            line(t('Suggested starting level: ','যে লেভেল থেকে শুরু করলে ভালো: '),labelTier(c.recommendedLevel));
            if(c.confidence===3&&c.correct<2)el('p',t('You rated yourself high here, but these answers suggest a quick revision. Four questions cannot show everything you know.','এখানে আপনি নিজেকে বেশি নম্বর দিয়েছিলেন। তবে উত্তর দেখে মনে হচ্ছে একবার ঝালিয়ে নিলে ভালো হবে। চারটি প্রশ্নে আপনার সব জানা ধরা পড়ে না।'),card);
            const more=el('details',undefined,card);el('summary',t('Results by difficulty','সহজ থেকে কঠিন, কোথায় কেমন করলেন'),more);const list=el('ul',undefined,more);
            for(const tier of CppAdaptive.tiers){const count=c.byTier[tier];if(count.attempted)el('li',t(`${labelTier(tier)}: ${count.correct} of ${count.attempted} correct`,`${labelTier(tier)}: ${count.attempted}টির মধ্যে ${count.correct}টি ঠিক`),list);}
        }
        el('h3',t('Study these first','আগে এগুলো শিখুন'),box);
        const ranked=CppAdaptive.recommendations(record);
        const priorities=ranked.filter(r=>r.priority);
        const shown=priorities.length?priorities:ranked.filter(r=>!r.lessonId);
        const topics=el('ol',undefined,box);topics.className='result-topics';
        for(const r of shown){const li=el('li',undefined,topics);
            if(r.lessonId){const link=el('a',r.title,li);link.href='cpp-lesson.html?skill='+encodeURIComponent(r.lessonId)+'&topic='+encodeURIComponent(r.id);}else{const link=el('a',r.title,li);link.href='cpp-roadmap.html#topic='+encodeURIComponent(r.id);}
            el('span',priorities.length?t(` (you missed ${r.total-r.correct} of ${r.total})`,` (${r.total}টির মধ্যে ${r.total-r.correct}টি ভুল)`):'',li);}
        if(!priorities.length)el('p',t('You made no mistakes in these questions. The topics above are ideas for going further; each one opens on your roadmap.','এই প্রশ্নগুলোতে আপনার কোনো ভুল হয়নি। আরও এগোতে চাইলে ওপরের বিষয়গুলো রোডম্যাপ থেকে শিখতে পারেন।'),box);
        const feedback=el('details',undefined,box);el('summary',t('Review answers after completion','শেষ হলো, এবার উত্তরগুলো দেখে নিন'),feedback);
        for(const r of record.results){const q=CppAdaptive.bank.items.find(q=>q.id===r.questionId);el('h4',q[lang].question,feedback);el('p',t('Your answer: ','আপনার উত্তর: ')+q[lang].options[r.answerIndex],feedback);el('p',t('Correct answer: ','ঠিক উত্তর: ')+q[lang].options[q.correctIndex],feedback);el('p',q[lang].explanation,feedback);
            if(r.answerIndex!==q.correctIndex&&typeof CppMistakeHelp!=='undefined')CppMistakeHelp.mount(feedback,{key:'skills:'+q.id+':'+r.answerIndex,language:()=>lang,request:()=>({lessonId:q.competencyId,activityId:'skills-check',interaction:{type:'check',questionId:q.id,answer:r.answerIndex}})});}
    }
    // Point at the first skill without a rating instead of only saying "save your ratings".
    function showMissingRatings(){
        const cards=[...document.querySelectorAll('#cpp-skills-list .skill-card')],missing=cards.filter(c=>!c.querySelector('input:checked'));
        cards.forEach(c=>c.classList.toggle('needs-rating',missing.includes(c)));
        if(!missing.length)return false;
        document.querySelector('#cpp-rating-status').textContent=t(`Choose one box for each skill first. ${missing.length} left.`,`আগে প্রতিটি দক্ষতায় একটি ঘর বেছে নিন। আরও ${missing.length}টি বাকি।`);
        missing[0].scrollIntoView({block:'center'});missing[0].querySelector('input').focus({preventScroll:true});return true;
    }
    document.querySelector('#cpp-skills-list').addEventListener('change',event=>event.target.closest('.skill-card')?.classList.remove('needs-rating'));
    // Part 1 follows the same language switch as Part 2.
    const levels=[['Not tried','yet','চেষ্টা করিনি','এখনো'],['Learning','the basics','শিখছি','মূল বিষয়গুলো'],['Can do','with help','পারি','সাহায্য নিয়ে'],['Can show','my own work','করে দেখাতে পারি','নিজের কাজ']];
    function localizeRatings(){
        const set=(node,text)=>{if(node)node.textContent=text;};
        set(document.querySelector('#skill-check-title'),t('Check your skills','আপনার দক্ষতা যাচাই করুন'));
        set(document.querySelector('#skill-check-help'),t('First rate yourself, then answer 16 questions. At the end you get a roadmap that starts at the right place for you.','আগে বলুন নিজে কতটা পারেন, তারপর ১৬টি প্রশ্নের উত্তর দিন। শেষে একটি রোডম্যাপ পাবেন, যা আপনার জন্য ঠিক জায়গা থেকে শুরু হবে।'));
        set(document.querySelector('#save-cpp-ratings'),t('Save my ratings','আমার উত্তর সেভ করুন'));
        set(document.querySelector('#skill-ratings-title'),state?.status==='completed'?t('Change your ratings before another try','আবার যাচাই দেওয়ার আগে ঠিক করুন কোনটা কতটা পারেন'):t('Part 1: Rate yourself','অংশ ১: নিজে কতটা পারেন বলুন'));
        set(document.querySelector('#skill-ratings-help'),t('Choose what is true for you today. There is no wrong answer: it only decides how hard your first questions are.','আজ আপনার জন্য যেটি সত্যি, সেটি বেছে নিন। এখানে ভুল উত্তর বলে কিছু নেই। প্রথম প্রশ্নগুলো কতটা কঠিন হবে, শুধু সেটিই এখান থেকে ঠিক হয়।'));
        document.querySelectorAll('#cpp-skills-list .rating-option').forEach(option=>{const l=levels[option.querySelector('input').value];set(option.querySelector('strong'),t(l[0],l[2]));set(option.querySelector('small'),t(l[1],l[3]));});
    }
    // What the check is for comes before the first box to fill in, and what the fixed one is for at the top of it.
    const whyPlace=document.createElement('div'),fixedPlace=document.createElement('div');summary.after(fixedPlace);
    function why(){
        if(state?.status==='completed')whyPlace.remove();else{document.querySelector('#skill-ratings').before(whyPlace);whyPlace.replaceChildren();SkillCheckWhy.draw(whyPlace,lang,'cpp','cpp-roadmap.html');}
        fixedPlace.replaceChildren();SkillCheckWhy.fixed(fixedPlace,lang);
    }
    function render(focus=false){
        document.body.dataset.assessment=!state?'idle':state.status==='completed'?'done':'running';
        // After the check, results come first and the ratings move below them.
        const ratings=document.querySelector('#skill-ratings');
        if(state?.status==='completed')legacy.after(ratings);else legacy.before(ratings);
        localizeRatings();why();
        const selectedBefore=root.querySelector('input:checked')?.value;
        root.replaceChildren();
        el('h2',state?.status==='completed'?t('Your results','আপনার ফল'):t('Part 2: Answer 16 questions','অংশ ২: ১৬টি প্রশ্নের উত্তর দিন'));
        const status=el('p',warning);status.id='adaptive-status';status.setAttribute('role','status');
        if(warning)return;
        if(!state){
            el('p',t('It takes about 15–20 minutes: four questions for each skill you rated above. Questions get harder or easier as you answer. You cannot change an answer after you submit it, but you can close the page and continue later.','প্রায় ১৫–২০ মিনিট লাগবে। ওপরের প্রতিটি দক্ষতা নিয়ে চারটি করে প্রশ্ন আসবে। আপনার উত্তর দেখে প্রশ্ন সহজ বা কঠিন হবে। একবার জমা দিলে উত্তর আর বদলানো যায় না। তবে পেজ বন্ধ করে পরে বাকিটা দিতে পারবেন।'));
            const start=button(t('Start the 16 questions','১৬টি প্রশ্ন শুরু করুন'),()=>{try{const r=JSON.parse(localStorage.getItem('skillbridge.cpp.ratings.v1'));persist(CppAdaptive.create(r?.ratings));render(true);}catch{if(!showMissingRatings())status.textContent=t('Your ratings could not be saved in this browser. Turn off private mode or allow site storage, then try again.','এই ব্রাউজারে আপনার উত্তর সেভ করা যায়নি। ব্রাউজারের private mode বন্ধ করুন, বা সাইটকে তথ্য রাখার অনুমতি (site storage) দিন। তারপর আবার চেষ্টা করুন।');}});start.classList.replace('button-secondary','button-primary');
            const latest=CppAdaptive.latest();if(latest)result(latest);
            return;
        }
        if(state.status==='completed'){
            status.textContent=t('Assessment completed and saved.','যাচাই শেষ, ফল সেভ হয়েছে।');
            result(state);
            if(focus){const heading=root.querySelector('#adaptive-results h3');heading.tabIndex=-1;heading.focus();}
            button(t('Take the check again','আবার যাচাই দিন'),()=>{try{const r=JSON.parse(localStorage.getItem('skillbridge.cpp.ratings.v1'));persist(CppAdaptive.create(r?.ratings));render(true);}catch{status.textContent=t('Save all four ratings before starting again. History was preserved.','আবার শুরু করার আগে চারটি দক্ষতাতেই বলুন কতটা পারেন, তারপর সেভ করুন। আগের ফলগুলো রয়ে গেছে।');}});
            return;
        }
        const q=CppAdaptive.next(state),number=state.results.length+1;
        el('p',t(`Question ${number} of 16 · `,`১৬টির মধ্যে ${number} নম্বর প্রশ্ন · `)).append(Object.assign(document.createElement('span'),{textContent:CppAdaptive.catalog.competencies.find(c=>c.id===q.competencyId).title}));
        const progress=el('progress');progress.max=16;progress.value=state.results.length;progress.setAttribute('aria-label',t('Submitted answers','যেসব উত্তর জমা দিয়েছেন'));
        const form=el('form');form.id='adaptive-form';form.noValidate=true;
        const field=el('fieldset',undefined,form);field.className='skill-card';field.dataset.questionId=q.id;
        const legend=el('legend',t(`Question ${number}: `,`প্রশ্ন ${number}: `)+q[lang].question,field);legend.tabIndex=-1;
        if(q.code){const pre=el('pre',undefined,field);pre.className='diagnostic-code';el('code',q.code,pre);}
        const options=el('div',undefined,field);options.className='lesson-options';
        CppAdaptive.optionOrder(q,state.id).forEach(index=>{const label=el('label',undefined,options),input=el('input',undefined,label);input.type='radio';input.name='adaptive-answer';input.value=index;input.required=true;el('span',q[lang].options[index],label);});
        if(!focus&&selectedBefore!==undefined)form.querySelector(`input[value="${selectedBefore}"]`).checked=true;
        const submit=el('button',t('Submit answer and continue','উত্তর জমা দিয়ে পরেরটিতে যান'),form);submit.type='submit';submit.className='button button-primary';
        form.addEventListener('submit',event=>{event.preventDefault();const selected=form.querySelector('input:checked');if(!selected){status.textContent=t('Choose one answer before continuing.','আগে একটি উত্তর বেছে নিন।');field.querySelector('input').focus();return;}
            try{persist(CppAdaptive.answer(state,Number(selected.value)));if(state.status==='completed')finish();render(true);}catch{status.textContent=t('Could not save this answer. Existing records were preserved. Please retry.','এই উত্তর সেভ করা যায়নি। আগের সব তথ্য ঠিকই আছে। আবার চেষ্টা করুন।');}});
        if(focus)legend.focus();
    }
    language();
    try{state=CppAdaptive.readDraft();CppAdaptive.read();if(state?.status==='completed')finish();}catch{warning=t('Saved adaptive data could not be validated. It was preserved; assessment is paused.','আপনার সেভ করা যাচাইয়ের তথ্যে কোনো সমস্যা আছে। আমরা তা মুছিনি, যেমন ছিল তেমনই আছে। যাচাই আপাতত বন্ধ।');}
    render();
    // The language buttons at the top of the page (career-bangla.js), here or in another tab.
    document.addEventListener('skillbridge-language',()=>{language();render();});
})();
