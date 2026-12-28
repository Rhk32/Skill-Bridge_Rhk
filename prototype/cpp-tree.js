(() => {
    const catalog = CPP_CURRICULUM;
    const root = document.querySelector('#tree-content');
    const all = CppTree.topics(catalog);
    const warning = document.querySelector('#tree-warning');
    const esc = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const link = (href, text, cls='') => `<a class="${cls}" href="${esc(href)}">${esc(text)}</a>`;
    const topicLink = t => '#topic=' + encodeURIComponent(t.id);
    const topicTitle = id => all.find(t=>t.id===id)?.title || id;
    const lessonURL = (t, view='lesson') => `cpp-lesson.html?skill=${encodeURIComponent(t.lessonId)}&topic=${encodeURIComponent(t.id)}#${view}`;
    const minutes = t => Object.values(t.estimateMinutes || {}).reduce((n,v)=>n+v,0);
    const badges = values => `<div class="node-badges">${values.map(v=>`<span class="node-badge ${v==='Recommended'?'priority':v.includes('completed')?'complete':''}">${esc(v)}</span>`).join('')}</div>`;
    let progress={}, state={}, recommendations=[], baseline=null, passed={};
    // Own texts of this page come in pairs [English, Bangla]; everything else is translated by career-bangla.js.
    const bangla = () => {try{return localStorage.getItem('skillbridge.cpp.lessonLanguage.v1')==='bn';}catch{return false;}};
    const pick = pair => esc(pair[bangla()?1:0]);
    const t2 = (en,bn) => bangla()?bn:en;
    const num = n => bangla()?n.toLocaleString('bn-BD'):String(n);
    // Topics without a page of their own are taught by lessons of the other careers (careers/path-topics.js).
    const guided = topic => PATH_TOPICS[topic.id];
    const pathMinutes = topic => {const g=guided(topic);return g&&!topic.lessonId?g.lessons.reduce((n,id)=>n+PATH_LESSON_TITLES[id][2],0)+30:minutes(topic);};
    // Lessons of these subjects: the ones with a page here plus the ones in other careers, each counted once.
    function lessonsOf(subjectIds) {
        const own=CppTree.subjectProgress(catalog,progress,subjectIds);
        const other=[...new Set(subjectIds.flatMap(id=>CppTree.subjectTopics(catalog,id)).filter(t=>!t.lessonId&&guided(t)).flatMap(t=>guided(t).lessons))];
        return {completed:own.completed+other.filter(id=>passed[id]).length,inProgress:own.inProgress,total:own.total+other.length};
    }
    function load() {
        const issues=[];
        try {progress=readCppLearning();} catch {progress={};issues.push('Saved lesson progress could not be read. Existing records were kept.');}
        try {passed=JSON.parse(localStorage.getItem('skillbridge.sectors.v1'))?.lessons||{};} catch {passed={};}
        try {state=CppTree.readState(localStorage);} catch {state={};issues.push('Roadmap preferences could not be read.');}
        try {baseline=CppAssessment.latestBaseline(CppAssessment.read());recommendations=baseline?CppAssessment.recommendations(baseline):[];}
        catch {baseline=null;recommendations=[];issues.push('Saved diagnostic could not be read. Showing the general journey.');}
        try {if(typeof CppAdaptive!=='undefined'){const adaptive=CppAdaptive.latest();if(adaptive){baseline=adaptive;recommendations=CppAdaptive.recommendations(adaptive);}}}
        catch {issues.push('Adaptive records could not be validated. Existing records were preserved.');}
        warning.textContent=issues.join(' ');
    }
    function save(patch) {try {state=CppTree.saveState(localStorage,patch);}catch {warning.textContent='Roadmap preferences could not be saved. Existing records were kept.';}}
    const rec = topic => recommendations.find(r=>r.id===topic.id);
    function stateBadges(topic) {
        const badges=CppTree.topicState(topic,progress,rec(topic),state.currentTopic),g=guided(topic);
        if(topic.lessonId||!g)return badges;
        const done=g.lessons.filter(id=>passed[id]).length;
        return badges.filter(b=>b!=='Future content').map(b=>b!=='Not started'||!done?b:done===g.lessons.length?'Lessons completed':'Currently studying');
    }
    function practice(topic) {try{return CppTree.practiceSaved(topic,localStorage);}catch{return false;}}
    function summary(stageId) {const s=CppTree.lessonSummary(catalog,progress,stageId);return `${s.completed}/${s.total} available lessons completed`;}
    function currentTopic() {
        const explicit=all.find(t=>t.id===state.currentTopic && t.lessonId);
        if(explicit) return explicit;
        return catalog.topics.filter(t=>t.lessonId && progress[t.lessonId]?.openedAt).sort((a,b)=>Date.parse(progress[b.lessonId].openedAt)-Date.parse(progress[a.lessonId].openedAt))[0];
    }
    const phases=catalog.careerPath.phases;
    const optionalPaths=catalog.careerPath.optionalPaths;
    const phaseRoutes=[...phases,...optionalPaths];
    const phaseForSubject=id=>phaseRoutes.find(p=>p.subjectIds.includes(id));
    const subjectURL=id=>'#subject='+encodeURIComponent(id);
    const phaseURL=id=>'#stage='+encodeURIComponent(id);
    // "In progress" = opened, studied or check tried but not yet passed. Only passed lessons count as completed.
    const progressText=sum=>sum.total?sum.completed+'/'+sum.total+' available lessons completed'+(sum.inProgress?' · '+sum.inProgress+' in progress':''):'No lessons in this part';
    function meter(sum,label) {return '<progress max="'+(sum.total||1)+'" value="'+sum.completed+'" aria-label="'+esc(label)+'"></progress>';}
    // Only call this "your" path after the learner picked Software Engineer on the journey page.
    function chosenPath() {try {return JSON.parse(localStorage.getItem('skillbridge.careerJourney.v1'))?.goal==='software-engineer';} catch {return false;}}
    function overview() {
        document.title=catalog.careerPath.title+' roadmap - SkillBridge';
        const current=currentTopic();
        const next=recommendations.find(t=>t.lessonId&&t.status!=='deprioritized'&&!progress[t.lessonId]?.check?.passed)||(baseline?.assessmentVersion===3?recommendations.find(t=>!t.lessonId):catalog.topics.find(t=>t.lessonId));
        const position=current||next;
        root.innerHTML=`<section class="career-intro">${chosenPath()?'<p class="eyebrow">YOUR CAREER LEARNING PATH</p>':'<p class="eyebrow">CAREER LEARNING PATH</p><p class="path-not-chosen">You have not chosen a career yet. This is the path of one career, Software Engineer. Every other career has its own lessons, labs and roadmap too. '+link('journey.html#explore','Explore careers')+'</p>'}<h1>Software <em>Engineer</em></h1><p class="career-specialization">Programming, Problem Solving &amp; Software Development</p><p class="hero-copy">Build strong foundations, create useful software projects, and grow one focused step at a time.</p><p class="current-position">Current position: <strong>${esc(position?.title||'Explore your foundations')}</strong></p>${link(position?topicLink(position):phaseURL('foundations'),'Continue Learning','button button-primary')}<p class="overview-progress">${progressText(lessonsOf(phases.flatMap(p=>p.subjectIds)))}</p><p class="assessment-note">${baseline?'Personalised from your 16-question diagnostic.':link('cpp.html#assessment','Take the diagnostic to personalise your priorities.')}</p></section>
        <section aria-labelledby="journey-title"><div class="journey-heading"><p class="eyebrow">YOUR DIRECTION, AT A GLANCE</p><h2 id="journey-title">Five stages. One clear journey.</h2><p class="muted">Study periods are approximate educational estimates, not guarantees of completion or employment.</p></div><div class="learning-timeline career-timeline">${phases.map((phase,i)=>{
            const sum=lessonsOf(phase.subjectIds);
            return `<article class="phase-card"><span class="stage-number">${String(i+1).padStart(2,'0')}</span><div><p class="stage-kicker">${phase.id==='ai-integration'?'PARALLEL TRACK':'CAREER STAGE '+(i+1)}</p><h3>${esc(phase.title)}</h3><p>${esc(phase.description)}</p><span class="phase-period">${esc(phase.period)}</span><p class="node-time">${progressText(sum)}</p>${meter(sum,phase.title+' available lesson progress')}${link(phaseURL(phase.id),'Explore Stage','button button-secondary')}</div></article>`;
        }).join('')}</div></section><section class="optional-paths" aria-labelledby="optional-paths-title"><p class="eyebrow">CHOOSE YOUR DIRECTION LATER</p><h2 id="optional-paths-title">Optional specializations</h2><p class="muted">Choose one of these after the common foundations, if it fits the work you want to do. You do not need any of them for the five stages above.</p>${optionalPaths.map(path=>`<a class="optional-path-card" href="${phaseURL(path.id)}"><strong>${esc(path.title)}</strong><span>${lessonsOf(path.subjectIds).total} lessons · Explore path →</span></a>`).join('')}</section>`;
    }
    function stageView(phase) {
        document.title=phase.title+' - SkillBridge';
        root.innerHTML=`<nav class="breadcrumbs" aria-label="Breadcrumb">${link('#','Career Roadmap')}<span>/</span><span>${esc(phase.title)}</span></nav><section class="level-intro"><p class="eyebrow">${phase.optional?'OPTIONAL SPECIALIZATION':'SUBJECT ROADMAP'}</p><h1>${esc(phase.title)}</h1><p>${esc(phase.description)}</p><p class="muted">${esc(phase.period)}. Estimates vary with experience and practice.</p></section><div class="learning-timeline subject-timeline">${phase.subjectIds.map((id,i)=>{
            const subject=catalog.subjects.find(s=>s.id===id),topics=CppTree.subjectTopics(catalog,id);
            const sum=lessonsOf([id]);
            const priorities=topics.filter(t=>rec(t)?.status?rec(t).priority:rec(t)?.correct<2).length;
            const assessed=topics.filter(t=>rec(t)).length;
            const time=topics.reduce((n,t)=>n+pathMinutes(t),0);
            return `<article class="subject-card"><p class="stage-kicker">SUBJECT ${i+1}</p><h2>${esc(subject.title)}</h2><p class="node-time">${progressText(sum)}</p>${meter(sum,subject.title+' available lesson progress')}<div class="node-badges"><span class="node-badge">${sum.total} lessons</span><span class="node-badge ${priorities?'priority':''}">${priorities?priorities+' recommended topic(s)':assessed?'Optional revision':'Not assessed'}</span></div><p class="muted">Approx. ${Math.max(1,Math.round(time/60))} hours of study, checks and practice in this path.</p>${link(subjectURL(id),'Explore Subject','button button-secondary')}</article>`;
        }).join('')}</div>`;
    }
    function orderedTopics(subjectId) {
        const pending=CppTree.subjectTopics(catalog,subjectId),result=[],seen=new Set();
        function visit(t){if(seen.has(t.id))return;seen.add(t.id);t.prerequisites.forEach(id=>{const dependency=pending.find(x=>x.id===id);if(dependency)visit(dependency);});result.push(t);}
        pending.forEach(visit);return result;
    }
    function subjectView(subject) {
        const phase=phaseForSubject(subject.id);
        const topics=orderedTopics(subject.id),sum=lessonsOf([subject.id]);
        document.title=subject.title+' learning path - SkillBridge';
        function nodes(items,offset=0){return items.map((t,i)=>`<li class="path-step"><span class="path-circle" aria-hidden="true">${progress[t.lessonId]?.check?.passed?'✓':offset+i+1}</span><a class="path-node" href="${topicLink(t)}"><strong>${esc(t.title)}</strong>${badges(stateBadges(t))}<span class="node-time">Approx. ${pathMinutes(t)} min · ${t.lessonId?'Lesson + check + practice':guided(t).lessons.length+' lessons + a task'}</span>${practice(t)?'<span class="practice-note">Practical exercise attempted (saved, unverified)</span>':''}<span class="node-action">${t.lessonId?'View lesson node':'Open topic'} →</span></a></li>`).join('');}
        const chapters=[];for(let i=0;i<topics.length;i+=4)chapters.push(topics.slice(i,i+4));
        root.innerHTML=`<nav class="breadcrumbs" aria-label="Breadcrumb">${link('#','Career Roadmap')}<span>/</span>${phase?link(phaseURL(phase.id),phase.title):''}<span>/</span><span>${esc(subject.title)}</span></nav><section class="level-intro"><p class="eyebrow">SUBJECT LEARNING PATH</p><h1>${esc(subject.title)}</h1><p>Follow the connected nodes, or revisit any available lesson.</p><strong>${progressText(sum)}</strong>${meter(sum,subject.title+' available lesson progress')}<p class="muted">A lesson counts when you have studied it and passed its knowledge check. This does not prove that you have mastered the subject.</p></section><section aria-label="Topic progression" class="subject-path">${chapters.length>1?chapters.map((items,i)=>`<details class="path-chapter" name="subject-chapters" ${i===0?'open':''}><summary>Chapter ${i+1} · ${i===0?'Core concepts':'Next concepts'}</summary><ol class="connected-path">${nodes(items,i*4)}</ol></details>`).join(''):'<ol class="connected-path">'+nodes(topics)+'</ol>'}
        ${catalog.milestones.filter(p=>catalog.projectSubjects[p.id]===subject.id).map(p=>`<a class="project-node" href="#project=${p.id}"><span class="project-symbol" aria-hidden="true">◇</span><span><span class="stage-kicker">PROJECT</span><strong>${esc(p.title)}</strong><span>Approx. ${p.estimateHours.join('–')} hours · Open the project →</span></span></a>`).join('')}</section>`;
        root.querySelectorAll('.path-chapter').forEach(chapter=>chapter.addEventListener('toggle',()=>{if(chapter.open)root.querySelectorAll('.path-chapter').forEach(other=>{if(other!==chapter)other.open=false;});}));
    }
    function detail(topic) {
        document.title=topic.title+' — SkillBridge';
        const subject=CppTree.subjectForTopic(catalog,topic);
        const stage=phaseForSubject(subject.id);
        const recommendation=rec(topic);
        const lesson=topic.lessonId?cppLessonContent(topic.lessonId):null;
        const p=topic.lessonId?progress[topic.lessonId]:null;
        const ready=!!(p?.studiedAt && p?.check);
        const next=topic.lessonId?(p?.check?.passed?'practice':p?.studiedAt?'check':'lesson'):null;
        root.innerHTML=`<nav class="breadcrumbs" aria-label="Breadcrumb">${link('#','Career Roadmap')}<span>/</span>${stage?link(phaseURL(stage.id),stage.title):''}<span>/</span>${link(subjectURL(subject.id),subject.title)}</nav><section class="topic-detail"><p class="eyebrow">${esc(subject.title)}</p><h1>${esc(topic.title)}</h1>${badges(stateBadges(topic))}<p class="detail-lead">${esc(topic.summary || (lesson?lesson.objectives.join(' '):''))}</p>
            <section class="recommendation-box"><h2>Why this topic?</h2><p>${esc(recommendation?.reason || 'Not assessed at topic level. Explore this topic as part of your general career journey.')}</p>${topic.coverage==='partial'?`<p><strong>Partial coverage:</strong> ${esc(topic.coverageNote)}</p>${catalog.relatedTopics?.[topic.id]?`<p>Continue with the full lesson: ${link('#topic='+catalog.relatedTopics[topic.id],topicTitle(catalog.relatedTopics[topic.id]))}</p>`:''}`:''}</section>
            <h2>Before you begin</h2><p>${topic.prerequisites.length?topic.prerequisites.map(id=>link('#topic='+id,topicTitle(id))).join(' · '):'No prerequisites in this introductory catalog.'}</p><p class="muted">Prerequisites guide the sequence. Available introductory lessons remain accessible.</p>
            <h2>Approximate effort</h2><p>${topic.lessonId?`${topic.estimateMinutes.study} min study · ${topic.estimateMinutes.check} min knowledge check · ${topic.estimateMinutes.practice} min practice. Estimates are guidance, not a guarantee.`:`Approx. ${pathMinutes(topic)} min for the lessons and the task. Estimates are guidance, not a guarantee.`}</p>
            ${lesson?`<h2>Available activities</h2><ul class="activity-list"><li>Guided lesson — ${esc(p?.studiedAt?'Studied':p?.openedAt?'Opened':'Not started')}</li><li>Two-question check — ${esc(p?.check?(p.check.passed?'Passed':'Completed; not passed'):'Not completed')}</li><li>Practical exercise — ${practice(topic)?'Saved attempt (not verified)':'No saved attempt found'}</li><li>AI feedback — advisory; code and commands are not executed</li></ul>${link(lessonURL(topic,next),next==='practice'?'Continue to practical exercise':next==='check'?'Check your understanding':'Open guided lesson','button button-primary')}${ready?link(lessonURL(topic,'practice'),'Open practice','button button-secondary'):''}${p?.check&&!p.check.passed?`<p class="check-not-passed-note">Your last knowledge check was ${p.check.score}/${p.check.total}. Answer both questions correctly to count this lesson as completed on your roadmap.</p>`:''}<p class="muted">${topic.coverage==='partial'?'Completing this related lesson does not complete all content in this topic.':'Lesson completion means studied and check passed; it does not prove mastery.'}</p>`:guidedTopic(guided(topic))}
            <p>${link(subjectURL(subject.id),'Back to '+subject.title+' learning path')}</p></section>`;
    }
    // The idea, an example where one helps, the lessons in order and a task.
    function guidedTopic(g) {
        return `<div class="path-topic" data-own-language lang="${t2('en','bn')}"><h2>${t2('The idea','মূল কথা')}</h2>${g.idea.map(p=>`<p>${pick(p)}</p>`).join('')}
            ${g.code?`<h2>${t2('See it in an example','উদাহরণ দিয়ে দেখুন')}</h2><pre tabindex="0"><code>${esc(g.code)}</code></pre><p>${pick(g.note)}</p>`:''}
            <h2>${t2('Learn it in these lessons','এই পাঠগুলো পড়ুন')}</h2><p class="muted">${t2('Read them from top to bottom. Each one ends with two quick questions, and a passed lesson gets a tick here.','ওপর থেকে একে একে পড়ুন। প্রতিটির শেষে দুটি ছোট প্রশ্ন আছে। পাস করলে এখানে টিক চিহ্ন দেখাবে।')}</p>
            <ol class="path-lessons">${g.lessons.map((id,i)=>`<li><a class="path-lesson${passed[id]?' is-done':''}" href="sector-lesson.html#${id}"><span aria-hidden="true">${passed[id]?'✓':num(i+1)}</span><strong>${pick(PATH_LESSON_TITLES[id])}</strong><small>${passed[id]?t2('Passed','পাস করেছেন'):t2(`About ${PATH_LESSON_TITLES[id][2]} minutes`,`প্রায় ${num(PATH_LESSON_TITLES[id][2])} মিনিট`)}</small></a></li>`).join('')}</ol>
            <h2>${t2('Try it yourself','এবার নিজে করুন')}</h2><p>${pick(g.task)}</p>${(g.links||[]).map(([name,url])=>`<p>${t2('Read more: ','আরও পড়ুন: ')}<a href="${esc(url)}" target="_blank" rel="noopener">${esc(name)}</a></p>`).join('')}</div>`;
    }
    // Ticks in a project are the learner's own notes. They never count as a passed lesson.
    const projectKey='skillbridge.cpp.projectSteps.v1';
    function projectTicks() {try{const all=JSON.parse(localStorage.getItem(projectKey));return all&&typeof all==='object'&&!Array.isArray(all)?all:{};}catch{return {};}}
    function projectDetail(project) {
        const projectSubject=catalog.subjects.find(s=>s.id===catalog.projectSubjects[project.id]),brief=PATH_PROJECTS[project.id],stage=projectSubject&&phaseForSubject(projectSubject.id);
        const ticks=projectTicks()[project.id]||{},total=brief.steps.length+brief.test.length;
        const list=(name,rows)=>rows.map((row,i)=>`<li><label><input type="checkbox" data-step="${name}${i}" ${ticks[name+i]?'checked':''}><span>${pick(row)}</span></label></li>`).join('');
        const says=n=>t2(`${n} of ${total} done`,`${num(total)}টির মধ্যে ${num(n)}টি শেষ`);
        document.title=project.title+' — SkillBridge';
        root.innerHTML=`<nav class="breadcrumbs" aria-label="Breadcrumb">${link('#','Career Roadmap')}<span>/</span>${stage?link(phaseURL(stage.id),stage.title)+'<span>/</span>':''}${projectSubject?link(subjectURL(projectSubject.id),projectSubject.title):''}</nav><section class="topic-detail path-project"><p class="eyebrow">◇ PROJECT</p><h1>${esc(project.title)}</h1>
            <div data-own-language lang="${t2('en','bn')}"><p class="detail-lead">${pick(brief.build)}</p>
            <p class="project-progress"><progress max="${total}" value="0" aria-label="${t2('Your progress in this project','এই প্রজেক্টে আপনার অগ্রগতি')}"></progress><span role="status"></span></p>
            <h2>${t2('Why build this','কেন এটি বানাবেন')}</h2><p>${pick(brief.why)}</p></div>
            <h2>Before you begin</h2><p>${project.prerequisites.length?project.prerequisites.map(id=>link('#topic='+id,topicTitle(id))).join(' · '):project.requiredSubjectIds?.map(id=>link(subjectURL(id),catalog.subjects.find(s=>s.id===id).title)).join(' · ')||''}</p><p>Approximate project effort: ${project.estimateHours.join('–')} hours.</p>
            <div data-own-language lang="${t2('en','bn')}"><h2>${t2('Step by step','ধাপে ধাপে')}</h2><p class="muted">${t2('Tick a step when it works. The ticks are for you alone and do not count as a passed lesson.','একটি ধাপ ঠিকমতো কাজ করলে টিক দিন। এই টিক শুধু আপনার নিজের জন্য, এতে কোনো পাঠ পাস হয় না।')}</p><ol class="project-list">${list('s',brief.steps)}</ol>
            <h2>${t2('It is finished when','কখন বুঝবেন কাজ শেষ')}</h2><p class="muted">${t2('Try each of these on your program.','প্রতিটি নিজের প্রোগ্রামে চালিয়ে দেখুন।')}</p><ul class="project-list">${list('t',brief.test)}</ul>
            <h2>${t2('What to show','কী দেখাবেন')}</h2><p>${pick(brief.show)}</p><h2>${t2('If you want more','আরও এগোতে চাইলে')}</h2><p>${pick(brief.more)}</p></div>
            ${projectSubject?link(subjectURL(projectSubject.id),'Back to '+projectSubject.title+' learning path','button button-secondary'):''}</section>`;
        const boxes=[...(root.querySelectorAll('[data-step]')||[])],paint=()=>{const n=boxes.filter(b=>b.checked).length;root.querySelector('.project-progress progress').value=n;root.querySelector('.project-progress span').textContent=says(n);};
        boxes.forEach(box=>box.addEventListener('change',()=>{
            paint();try{const all=projectTicks();all[project.id]=Object.fromEntries(boxes.filter(b=>b.checked).map(b=>[b.dataset.step,true]));localStorage.setItem(projectKey,JSON.stringify(all));}catch{warning.textContent='Roadmap preferences could not be saved. Existing records were kept.';}
        }));
        if(boxes.length)paint();
    }
    function route(focus=false) {
        load();
        const params=new URLSearchParams(location.hash.slice(1));
        const topic=all.find(t=>t.id===params.get('topic'));
        const project=catalog.milestones.find(p=>p.id===params.get('project'));
        const phase=phaseRoutes.find(p=>p.id===params.get('stage'));
        const subject=catalog.subjects.find(s=>s.id===params.get('subject')&&phaseForSubject(s.id));
        if(topic)detail(topic);else if(project)projectDetail(project);else if(subject)subjectView(subject);else if(phase)stageView(phase);else {
            overview();
            if(params.has('topic')||params.has('project')||params.has('stage')||params.has('subject'))warning.textContent='That roadmap item was not found. Choose an item below.';
        }
        if(focus){document.querySelector('#tree-main').focus();window.scrollTo({top:0,behavior:'instant'});}
    }
    window.addEventListener('hashchange',()=>route(true));
    document.addEventListener('skillbridge-language',()=>route());
    window.addEventListener('pageshow',()=>route());
    window.addEventListener('storage',()=>route());
    route();
})();
