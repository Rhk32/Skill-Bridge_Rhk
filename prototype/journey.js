/* Career pages use the existing theme, language, assessment and evidence models. */
(() => {
    const root=document.getElementById('journey-content'),status=document.getElementById('journey-status');
    let lang=CppLessonEvidence.language(),profile,records=[],industryError='',guideMessages=[],guideDraft='',guidePending=false,guideError='',guideStorageInvalid=false;
    const t=(en,bn)=>lang==='bn'?bn:en,localized=v=>v?.[lang]||v?.en||'';
    const node=(tag,text,parent=root)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;parent.append(e);return e;};
    const link=(text,href,parent=root)=>{const a=node('a',text,parent);a.href=href;return a;};
    const button=(text,action,parent=root)=>{const b=node('button',text,parent);b.type='button';b.className='button button-secondary';b.addEventListener('click',()=>{try{action();}catch{status.textContent=t('Could not save or validate this action. Existing records were preserved.','কাজটি সেভ করা যায়নি। আপনার আগের তথ্য ঠিক আছে।');}});return b;};
    const title=(en,bn)=>{document.title=t(en,bn)+' — SkillBridge';node('h1',t(en,bn));};
    const career=()=>CareerRegistry.profiles.find(c=>c.id===profile.goal);
    const support=c=>c.support.assessment?t('A skills check, a personal roadmap and introductory lessons are ready. This is a starting point, not a full test of job readiness.','দক্ষতা যাচাই, আপনার নিজের রোডম্যাপ ও শুরুর পাঠগুলো তৈরি আছে। এখান থেকে শুরু করতে পারেন। তবে এটি চাকরির জন্য আপনি তৈরি কি না, তার পুরো পরীক্ষা নয়।'):t('A skills check, a personal roadmap, learning modules and hands-on labs are ready. The check is short, so it shows where to look, not whether you are ready for a job.','দক্ষতা যাচাই, আপনার নিজের রোডম্যাপ, শেখার মডিউল ও হাতে-কলমে ল্যাব তৈরি আছে। যাচাইটি ছোট। তাই এটি দেখায় কোথায় মন দিতে হবে, আপনি চাকরির জন্য তৈরি কি না তা নয়।');
    const save=patch=>{profile=CareerJourney.save(patch);if(typeof SkillBridgeNav!=='undefined')SkillBridgeNav.paint();};
    function headingSection(name,parent=root){const section=node('section',undefined,parent);section.className='journey-card';node('h2',name,section);return section;}
    function selectControl(label,values,value,onChange,parent=root){const l=node('label',label,parent),s=node('select',undefined,l);for(const [id,text] of values){const o=node('option',text,s);o.value=id;}s.value=value;s.addEventListener('change',()=>{try{onChange(s.value);}catch{status.textContent=t('Could not save preferences.','আপনার পছন্দ সেভ করা যায়নি।');}});return s;}
    function home(){
        title('Where are you in your career journey?','ক্যারিয়ারের পথে আপনি এখন কোথায়?');
        node('p',t('Pick a tech career, find out what you already know, and learn the rest step by step, in English or Bangla.','একটি টেক ক্যারিয়ার বেছে নিন, কতটুকু জানেন তা দেখে নিন, আর বাকিটা ধাপে ধাপে বাংলা বা ইংরেজিতে শিখুন।')).className='home-lead';
        const choices=node('div');choices.className='home-choices';
        const icons={explore:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm3.5 5.5-2 5-5 2 2-5 5-2Z',develop:'M4 20v-4m5 4v-8m5 8v-6m5 6V6m-15 4 5-4 4 3 6-6',industry:'M4 8h16v11H4zM9 8V5h6v3M4 13h16'};
        const actions={explore:['See all careers','সব ক্যারিয়ার দেখুন'],develop:['Start learning','শেখা শুরু করুন'],industry:['See my skill gaps','কী শেখা বাকি দেখুন']};
        for(const [id,en,bn,description,bnDescription,target] of [
            ['explore','Explore Careers','ক্যারিয়ার খুঁজুন',"I haven't decided which career to pursue.",'কোন ক্যারিয়ারে যাব, এখনো ঠিক করিনি।','explore'],
            ['develop','Develop My Skills','দক্ষতা বাড়ান','I know my target career and want to learn the skills for it.','কোন ক্যারিয়ার চাই তা জানি। এখন তার দক্ষতা শিখতে চাই।','plan'],
            ['industry','Prepare for Industry','চাকরির জন্য তৈরি হোন','I have some experience and want to know what I am missing.','আমার কিছু অভিজ্ঞতা আছে। কী শেখা বাকি, তা জানতে চাই।','gaps']]){
            const s=headingSection(t(en,bn),choices);
            const icon=document.createElementNS('http://www.w3.org/2000/svg','svg'),line=document.createElementNS('http://www.w3.org/2000/svg','path');icon.setAttribute('viewBox','0 0 24 24');icon.setAttribute('class','home-icon');icon.setAttribute('aria-hidden','true');line.setAttribute('d',icons[id]);icon.append(line);s.prepend(icon);
            node('p',t(description,bnDescription),s);
            // With a goal already chosen, go straight on instead of back to the career list.
            button(t(...actions[id]),()=>{save({journey:id});if(id==='develop'&&profile.goal==='software-engineer')location.href='cpp-roadmap.html';else location.hash=id!=='explore'&&profile.goal?target:'explore';},s);
        }
        // The other pages of the menu, with the names of the menu.
        const more=node('nav');more.className='home-more';more.setAttribute('aria-label',t('More pages','আরও পাতা'));
        for(const [id,art,en,bn] of [
            ['sectors','ai-automation','25 career sectors with lessons and hands-on labs.','২৫টি ক্যারিয়ার সেক্টর। সঙ্গে পাঠ ও হাতে-কলমে ল্যাব।'],
            ['sectorplan','cybersecurity','Check the essential skills of a career and get a dated roadmap.','একটি ক্যারিয়ারের দরকারি দক্ষতা যাচাই করুন, আর তারিখসহ রোডম্যাপ নিন।'],
            ['industry','product','See job adverts and what they ask for.','চাকরির বিজ্ঞাপন দেখুন, আর তারা কী কী চায় জানুন।'],
            ['gaps','qa','See which skills your goal still needs.','আপনার লক্ষ্যের জন্য কোন কোন দক্ষতা এখনো বাকি, দেখুন।'],
            ['plan','ui-ux','Plan your learning by the hours you have each week.','সপ্তাহে কত ঘণ্টা সময় আছে, সেই হিসাবে পড়ার পরিকল্পনা করুন।'],
            ['impact','data-science','See what you have learned so far.','এখন পর্যন্ত কী কী শিখেছেন, দেখুন।']]){
            const item=SkillBridgeNav.groups[0].items.find(x=>x[0]===id),a=link('',item[1],more);a.className='page-card';a.dataset.art=art;
            node('strong',t(item[2],item[3]),a);node('span',t(en,bn),a);
        }
        if(career())node('p',t('Saved goal: ','আপনার বেছে নেওয়া লক্ষ্য: ')+localized(career().name));
    }
    function explore(){
        title('Explore technology careers','টেক ক্যারিয়ারগুলো দেখুন');
        node('p',t('Open a career to see what the work is like, then choose it as your goal. The order here is not a ranking.','কাজটি কেমন, তা জানতে একটি ক্যারিয়ার খুলুন। পছন্দ হলে সেটিকে লক্ষ্য হিসেবে বেছে নিন। কোনটি আগে বা পরে আছে, তাতে ভালো-মন্দ বোঝায় না।'));
        const controls=node('div');controls.className='journey-controls';const label=node('label',t('Search careers','ক্যারিয়ার খুঁজুন'),controls),search=node('input',undefined,label);search.type='search';search.id='career-search';
        const filter=selectControl(t('Category','ধরন'),[['all',t('All','সব')],['applications',t('Applications','অ্যাপ')],['systems',t('Systems','সিস্টেম')],['data',t('Data and AI','ডেটা ও AI')],['quality',t('Quality','মান যাচাই')]],'all',()=>cards(),controls);filter.id='career-category';
        const help=node('div');help.className='explore-help';link(t('Compare shortlisted careers','পছন্দের ক্যারিয়ার মিলিয়ে দেখুন'),'#compare',help);link(t('Optional discovery questions','আগ্রহ নিয়ে কিছু প্রশ্ন (না দিলেও চলবে)'),'#discover',help);link(t('Ask the Career Guide','ক্যারিয়ার গাইডকে প্রশ্ন করুন'),'#guide',help);
        link(t('See all 25 sectors: lessons and labs','২৫টি সেক্টরের পাঠ ও ল্যাব দেখুন'),'sectors.html',help);
        const list=node('div');list.id='career-results';
        function cards(){
            list.replaceChildren();const results=CareerJourney.search(search.value,filter.value);
            if(!results.length)node('p',t('No matching careers.','এই নামে কোনো ক্যারিয়ার পাওয়া যায়নি।'),list);
            for(const c of results){
                const s=headingSection(localized(c.name),list);s.classList.add('career-card');node('p',localized(c.overview),s);
                const more=typeof CAREER_CARD_DETAILS!=='undefined'?CAREER_CARD_DETAILS[c.id]?.[lang]:null;
                if(more){const dl=node('dl',undefined,s);dl.className='career-facts';for(const [key,en,bn] of [['day','A typical day','সাধারণ একটি দিন কেমন'],['tools','Common tools','কী কী টুল লাগে'],['suits','Who it tends to suit','কাদের জন্য ভালো'],['differs','How it differs','অন্যগুলো থেকে কোথায় আলাদা']]){node('dt',t(en,bn),dl);node('dd',more[key],dl);}}
                const covers=node('p',undefined,s);covers.className='support-label';node('strong',t('What SkillBridge covers today: ','SkillBridge-এ এখন যা আছে: '),covers);covers.append(support(c));
                const actions=node('div',undefined,s);actions.className='card-actions';
                link(t('Explore this career','এই ক্যারিয়ারটি দেখুন'),'#career='+c.id,actions).className='card-link';
                button(profile.shortlist.includes(c.id)?t('Remove from shortlist','পছন্দের তালিকা থেকে সরান'):t('Shortlist','পছন্দের তালিকায় রাখুন'),()=>{save({shortlist:profile.shortlist.includes(c.id)?profile.shortlist.filter(id=>id!==c.id):[...profile.shortlist,c.id]});cards();},actions);
            }
        }
        search.addEventListener('input',cards);cards();
    }
    function detail(c){
        link(t('← Back to careers','← সব ক্যারিয়ারে ফিরুন'),'#explore');title(c.name.en,c.name.bn);node('p',support(c)).className='journey-note';
        // Main action first: 4 of 9 testers could not find the assessment when it sat below all the facts.
        const actions=node('div');actions.className='career-actions';
        const supported=!!c.support.assessment;
        if(supported){const check=button(t('Check my skills and get a personal plan','দক্ষতা যাচাই করে আমার পরিকল্পনা নিন'),()=>{save({goal:c.id});skillsCheckPrompt(c);},actions);check.id='skills-check-button';check.className='button button-primary';}
        else{const check=button(t('Check my skills and get a personal roadmap','দক্ষতা যাচাই করে আমার রোডম্যাপ নিন'),()=>{save({goal:c.id});location.href='sector-plan.html#'+c.id+'/check';},actions);check.id='skills-check-button';check.className='button button-primary';}
        const select=button(t('Select this career goal','এটিকে আমার লক্ষ্য করুন'),()=>{save({goal:c.id});skillsCheckPrompt(c);},actions);
        if(!supported){const learn=link(t('Learn it: lessons and labs','শিখতে শুরু করুন: পাঠ ও ল্যাব'),'sectors.html#'+c.id,actions);learn.id='career-sector';learn.className='button button-secondary';}
        const factGrid=node('div');factGrid.className='career-fact-grid';
        for(const [field,en,bn] of [['overview','Overview','এক নজরে'],['purpose','Why this profession exists','এই পেশার দরকার কেন'],['dailyWork','Daily work and responsibilities','প্রতিদিনের কাজ ও দায়িত্ব'],['supportingSkills','Supporting skills','আরও যেসব দক্ষতা কাজে লাগে'],['mathematics','Mathematics','গণিত'],['design','Design responsibilities','ডিজাইনের কাজ'],['infrastructure','Infrastructure','সার্ভার ও অবকাঠামো'],['prerequisites','Before you start','শুরু করার আগে'],['project','Example project','একটি প্রজেক্টের উদাহরণ'],['activity','Try it — independent exploration activity','নিজে করে দেখুন'],['progression','Career progression','ক্যারিয়ারে কীভাবে এগোবেন'],['effort','Indicative effort','কতটা সময় ও পরিশ্রম লাগে'],['aiRole',"AI's role",'এখানে AI কী কাজে লাগে']]){const s=headingSection(t(en,bn),factGrid);node('p',localized(c[field]),s);}
        node('h2',t('Technical skills to explore','যেসব টেকনিক্যাল দক্ষতা শিখবেন'));const ul=node('ul');c.technicalSkills.forEach(id=>node('li',localized(SkillRegistry.skills.find(s=>s.id===id).name),ul));
        node('p',t('Related careers: ','কাছাকাছি ক্যারিয়ার: '));for(const id of c.related){const related=CareerRegistry.profiles.find(c=>c.id===id);link(localized(related.name),'#career='+id);node('span',' · ');}
        node('br');link(t('See what job adverts ask for','চাকরির বিজ্ঞাপনে কী চায়, দেখুন'),'#industry');
    }
    function skillsCheckPrompt(c){
        document.getElementById('skills-check-dialog')?.remove();const opener=document.activeElement;
        const overlay=document.createElement('div');overlay.id='skills-check-dialog';overlay.className='modal-overlay';
        const box=document.createElement('div');box.className='modal-box';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-labelledby','skills-check-title');overlay.append(box);
        const add=(tag,text,parent=box)=>{const e=document.createElement(tag);e.textContent=text;parent.append(e);return e;};
        const close=()=>{overlay.remove();document.removeEventListener('keydown',esc);if(opener&&opener.focus)opener.focus();};
        const esc=e=>{if(e.key==='Escape')close();};
        const act=(text,run,primary)=>{const b=add('button',text,actions);b.type='button';b.className='button '+(primary?'button-primary':'button-secondary');b.addEventListener('click',()=>{close();run();});return b;};
        const supported=!!c.support.assessment;
        add('h2',t('Take a short skills check first?','আগে ছোট একটি দক্ষতা যাচাই দেবেন?')).id='skills-check-title';
        if(supported){
            add('p',t('Your goal is saved. A skills check finds what you already know, so your learning plan and roadmap start at the right place instead of at the beginning.','আপনার লক্ষ্য সেভ হয়েছে। দক্ষতা যাচাই দিলে বোঝা যাবে আপনি কী কী আগে থেকেই জানেন। তাই একদম শুরু থেকে নয়, ঠিক জায়গা থেকে শেখা শুরু হবে।'));
            add('p',t('It has 16 questions, four in each of 4 areas: C++ basics, data structures and algorithms, debugging and testing, and Git. It takes about 15–20 minutes. It checks only these 4 areas, so it is a partial check, not a full exam.','এতে ১৬টি প্রশ্ন আছে। ৪টি বিষয়ের প্রতিটি থেকে চারটি করে: C++-এর শুরুর বিষয়, data structure ও algorithm, debugging ও testing, আর Git। সময় লাগে ১৫–২০ মিনিটের মতো। শুধু এই ৪টি বিষয় দেখা হয়, তাই এটি পুরো পরীক্ষা নয়।'));
            add('p',t('Want your full level? The other check covers all 16 essential skills of a Software Engineer, from code to interviews.','আপনার পুরো লেভেল জানতে চান? অন্য যাচাইটিতে কোড লেখা থেকে ইন্টারভিউ পর্যন্ত সফটওয়্যার ইঞ্জিনিয়ারের ১৬টি দরকারি দক্ষতাই আছে।'));
        }else{
            add('p',t('Your goal is saved. First you say what you have done with each essential skill, then questions test exactly that, up to 25 to 30 minutes. You get your level and a roadmap with dates.','আপনার লক্ষ্য সেভ হয়েছে। আগে বলবেন কোন দক্ষতা নিয়ে কতটা কাজ করেছেন। তারপর ঠিক সেগুলো নিয়েই প্রশ্ন আসবে। সময় লাগবে সর্বোচ্চ ২৫ থেকে ৩০ মিনিট। শেষে আপনার লেভেল ও তারিখসহ রোডম্যাপ পাবেন।'));
        }
        const actions=document.createElement('div');actions.className='modal-actions';box.append(actions);
        if(supported){act(t('Yes, start the skills check','হ্যাঁ, দক্ষতা যাচাই শুরু করুন'),()=>{location.href='cpp.html#assessment';},true).id='skills-check-start';act(t('Check all 16 essential skills','১৬টি দক্ষতাই যাচাই করুন'),()=>{location.href='sector-plan.html#'+c.id+'/check';}).id='full-check-start';act(t('Skip, show me the available lessons','এখন না, পাঠগুলো দেখান'),()=>{location.hash='plan';}).id='skills-check-skip';}
        else{act(t('Yes, start the skills check','হ্যাঁ, দক্ষতা যাচাই শুরু করুন'),()=>{location.href='sector-plan.html#'+c.id+'/check';},true).id='skills-check-start';act(t('Skip, open the modules','এখন না, মডিউল খুলুন'),()=>{location.href='sectors.html#'+c.id;}).id='sector-start';act(t('Continue to my plan','আমার পরিকল্পনায় যান'),()=>{location.hash='plan';}).id='skills-check-skip';}
        overlay.addEventListener('click',e=>{if(e.target===overlay)close();});document.addEventListener('keydown',esc);
        document.body.append(overlay);actions.firstChild.focus();
    }
    function compare(){
        title('Compare careers','ক্যারিয়ার মিলিয়ে দেখুন');
        if(profile.shortlist.length<2){node('p',t('Shortlist at least two careers first.','আগে অন্তত দুটি ক্যারিয়ার পছন্দের তালিকায় রাখুন।'));link(t('Explore careers','ক্যারিয়ার দেখুন'),'#explore');return;}
        const selected=profile.shortlist.slice(0,3).map(id=>CareerRegistry.profiles.find(c=>c.id===id));node('p',t('Comparing the first three shortlisted careers. No objective difficulty or future-proof scores are assigned.','আপনার তালিকার প্রথম তিনটি ক্যারিয়ার পাশাপাশি দেখানো হচ্ছে। কোনটি বেশি কঠিন বা কোনটির ভবিষ্যৎ ভালো, তার কোনো নম্বর আমরা দিই না।'));
        const wrap=node('div');wrap.className='journey-table';const table=node('table',undefined,wrap);table.id='career-comparison';const tr=node('tr',undefined,node('thead',undefined,table));node('th',t('Dimension','বিষয়'),tr).scope='col';selected.forEach(c=>node('th',localized(c.name),tr).scope='col');const body=node('tbody',undefined,table);
        for(const [field,en,bn] of [['dailyWork','Daily work','প্রতিদিনের কাজ'],['mathematics','Math requirements','গণিত'],['design','Design','ডিজাইন'],['infrastructure','Infrastructure','সার্ভার ও অবকাঠামো'],['project','Projects','project'],['prerequisites','Prerequisites','আগে যা জানা দরকার'],['effort','Effort','সময় ও পরিশ্রম']]){const r=node('tr',undefined,body);node('th',t(en,bn),r).scope='row';selected.forEach(c=>node('td',localized(c[field]),r));}
        const skillsRow=node('tr',undefined,body);node('th',t('Technical skills','টেকনিক্যাল দক্ষতা'),skillsRow).scope='row';selected.forEach(c=>node('td',c.technicalSkills.map(id=>localized(SkillRegistry.skills.find(s=>s.id===id).name)).join(', '),skillsRow));
        const evidenceRow=node('tr',undefined,body);node('th',t('Market evidence','চাকরির বাজারের তথ্য'),evidenceRow).scope='row';selected.forEach(c=>node('td',t('No comparable current posting sample is available. Review sources in Industry evidence.','তুলনা করার মতো নতুন চাকরির বিজ্ঞাপন এখন আমাদের কাছে নেই। "চাকরির বাজার" পাতায় উৎসগুলো দেখুন।'),evidenceRow));
        for(const c of selected)link(localized(c.name)+' →','#career='+c.id);
    }
    function discover(){
        title('Discover possibilities','কোন ক্যারিয়ার ভালো লাগতে পারে');node('p',t('Choose interests to explore several possibilities. This is not a validated aptitude test, and it does not choose your career.','কী কী ভালো লাগে বেছে নিন, আমরা কয়েকটি ক্যারিয়ার দেখাব। এটি আপনার যোগ্যতার পরীক্ষা নয়, আর ক্যারিয়ারটি শেষ পর্যন্ত আপনিই বেছে নেবেন।'));
        const form=node('form');form.id='discovery-form';const field=node('fieldset',undefined,form);node('legend',t('What would you enjoy exploring?','কোন কাজগুলো করতে আপনার ভালো লাগবে?'),field);
        const names={applications:['Building apps','অ্যাপ বানানো'],design:['Interfaces and design','স্ক্রিন ও ডিজাইন'],systems:['Computer systems','কম্পিউটার সিস্টেম'],investigation:['Investigating problems','সমস্যার কারণ খোঁজা'],math:['Mathematics','গণিত'],data:['Working with data','ডেটা নিয়ে কাজ']};
        for(const id of CareerJourney.interests){const label=node('label',undefined,field);const input=node('input',undefined,label);input.type='checkbox';input.name='interest';input.value=id;input.checked=profile.interests.includes(id);node('span',t(...names[id]),label);node('br',undefined,field);}
        const submit=node('button',t('Show careers to explore','ক্যারিয়ার দেখান'),form);submit.type='submit';submit.className='button button-primary';const results=node('div');
        form.addEventListener('submit',e=>{e.preventDefault();try{const interests=[...form.querySelectorAll('input:checked')].map(i=>i.value);save({interests});results.replaceChildren();const found=CareerJourney.discover(interests);if(!found.length)node('p',t('Choose at least one interest, or browse all careers.','অন্তত একটি আগ্রহ বেছে নিন, অথবা সব ক্যারিয়ার দেখুন।'),results);for(const r of found){const s=headingSection(localized(r.career.name),results);node('p',t('Suggested because you selected: ','এটি দেখাচ্ছি, কারণ আপনি বেছে নিয়েছেন: ')+r.reasons.map(i=>t(...names[i])).join(', '),s);link(t('Explore','দেখুন'),'#career='+r.career.id,s);}}catch{status.textContent=t('Could not save interests.','আপনার আগ্রহ সেভ করা যায়নি।');}});
    }
    function preferences(){
        const card=headingSection(t('Your planning preferences','আপনার পরিকল্পনার তথ্য'));card.classList.add('preferences-card');const controls=node('div',undefined,card);controls.className='preferences-grid';
        const list=CareerRegistry.profiles.map(c=>[c.id,localized(c.name)]);selectControl(t('Target career','ক্যারিয়ার লক্ষ্য'),[['',t('Choose a career','ক্যারিয়ার বেছে নিন')],...list],profile.goal||'',value=>{save({goal:value||null});render();},controls);
        selectControl(t('Market','কোন দেশের বাজার'),[['BD',t('Bangladesh','বাংলাদেশ')],['US','US'],['global',t('Global','সারা বিশ্ব')]],profile.market,value=>{save({market:value});render();},controls);
        if(location.hash!=='#plan')return;
        selectControl(t('University year (planning only)','বিশ্ববিদ্যালয়ের কোন বর্ষ (শুধু পরিকল্পনার জন্য)'),[1,2,3,4].map(n=>[String(n),String(n)]),String(profile.year),v=>{save({year:Number(v)});render();},controls);
        selectControl(t('Prior experience (self-report)','আগের অভিজ্ঞতা (নিজের হিসাবে)'),[['beginner',t('Beginner','একদম নতুন')],['developing',t('Developing','শিখছি')],['experienced',t('Experienced','অভিজ্ঞ')]],profile.experience,v=>{save({experience:v});render();},controls);
        selectControl(t('Planning mode','কীভাবে পরিকল্পনা করবেন'),[['flexible',t('Flexible','নিজের সুবিধামতো')],['university',t('University years','বিশ্ববিদ্যালয়ের বর্ষ ধরে')]],profile.mode,v=>{save({mode:v});render();},controls);
        for(const [name,en,bn,min,max] of [['hours','Study hours per week','সপ্তাহে কত ঘণ্টা পড়বেন',1,40],['months','Target preparation months','কত মাসে তৈরি হতে চান',1,60]]){const label=node('label',t(en,bn),controls),input=node('input',undefined,label);input.type='number';input.min=min;input.max=max;input.value=profile[name];input.id='preference-'+name;input.addEventListener('change',()=>{try{save({[name]:Number(input.value)});render();}catch{status.textContent=t('Enter a value within the displayed limits.','দেখানো সীমার মধ্যে একটি সংখ্যা লিখুন।');}});}
    }
    function industryProfile(){return career()?IndustryEngine.aggregate(records,{role:career().id,market:profile.market,seniority:'entry'}):null;}
    // The jobs page and the impact page live in journey-jobs.js and journey-impact.js.
    const ui=()=>({t,lang,profile,records,industryError,node,link,button,title,headingSection,selectControl,save,learningData,rerender:()=>render()});
    function industry(){JobsPage.render(ui());}
    function learningData(){
        const warnings=[];const safe=(fn,fallback)=>{try{return fn();}catch{warnings.push(t('Some stored learning evidence could not be validated; it was preserved and excluded.','আপনার শেখার কিছু তথ্য পড়া যায়নি। সেগুলো মুছিনি, তবে এই হিসাবে ধরিনি।'));return fallback;}};
        const adaptive=safe(()=>CppAdaptive.read(),[]),fixed=safe(()=>CppAssessment.read(),[]),lessons=safe(()=>readCppLearning(),{}),evidence=safe(()=>CppLessonEvidence.read(),null);
        return {adaptive,fixed,lessons,evidence,warnings};
    }
    const stateName=s=>({strength:t('Strong in the questions you answered','যেসব প্রশ্নের উত্তর দিয়েছেন, তাতে ভালো করেছেন'),partial:t('Mixed: some right, or only a little evidence','মাঝামাঝি: কিছু ঠিক হয়েছে, অথবা এখনো খুব কম প্রশ্ন দিয়েছেন'),gap:t('Gap: learn this','বাকি: এটি শিখতে হবে'),unassessed:t('Not yet assessed','এখনো যাচাই হয়নি')})[s];
    const nextAction=r=>r.deprioritized?t('Foundational revision may be deprioritized based on several advanced successes; this is not a completion or mastery claim.','কঠিন কয়েকটি প্রশ্ন আপনি পেরেছেন, তাই শুরুর বিষয়গুলো পরে দেখলেও চলবে। এর মানে এই নয় যে বিষয়টি পুরো শেখা হয়ে গেছে।'):r.evidence.state==='gap'?t('Target the observed mistake.','যে ভুলটি করেছেন, আগে সেটি ঠিক করুন।'):r.evidence.state==='unassessed'?t('Gather evidence with an introductory project or role-specific assessment.','ছোট একটি প্রজেক্ট করুন, অথবা এই কাজের একটি দক্ষতা যাচাই দিন। তাহলে আপনার দক্ষতার প্রমাণ তৈরি হবে।'):r.evidence.state==='strength'?t('Deprioritize elementary revision; seek more challenging evidence.','সহজ বিষয়গুলো পরে দেখলেও চলবে। এবার আরও কঠিন কাজ করে দেখান।'):t('Targeted practice and additional evidence.','এই বিষয়ে আরও অনুশীলন করুন এবং আরও প্রশ্নের উত্তর দিন।');
    function gapRows(){const d=learningData();d.warnings.forEach(w=>node('p',w));return CareerJourney.gaps(profile,d.adaptive.at(-1)||CppAssessment.latestBaseline(d.fixed),industryProfile(),d.evidence?.lessons.cpp_basics?.challenges||{},d.lessons);}
    function noCareer(){const p=node('p',t('Choose a target career above first. Then this page fills in. ','আগে ওপরে একটি ক্যারিয়ার লক্ষ্য বেছে নিন। তাহলেই এখানে সব দেখা যাবে। '));p.id='no-career';link(t('Not sure? See all careers','ঠিক করতে পারছেন না? সব ক্যারিয়ার দেখুন'),'#explore',p);}
    // Careers other than Software Engineer have their own check and dated roadmap; these two pages only add the shared skills.
    function sectorPlanCard(){const s=headingSection(t('Your own check and roadmap','আপনার দক্ষতা যাচাই ও রোডম্যাপ'));node('p',career().support.assessment?t('Check all 16 essential skills of a Software Engineer, get your level and a roadmap with dates. The list below comes from the shorter 16-question C++ diagnostic and your lessons.','সফটওয়্যার ইঞ্জিনিয়ারের ১৬টি দরকারি দক্ষতাই যাচাই করুন, আর নিজের লেভেল ও তারিখসহ রোডম্যাপ নিন। নিচের তালিকাটি তৈরি হয়েছে ১৬ প্রশ্নের ছোট C++ যাচাই ও আপনার পাঠ থেকে।'):t('The skills check and dated roadmap for this career are on their own page. The list below only shows skills that several careers share.','এই ক্যারিয়ারের দক্ষতা যাচাই ও তারিখসহ রোডম্যাপ আলাদা পাতায় আছে। নিচে শুধু সেই দক্ষতাগুলো আছে, যা অনেক ক্যারিয়ারেই লাগে।'),s);const a=link(t('Open my roadmap','আমার রোডম্যাপ খুলুন'),'sector-plan.html#'+career().id,s);a.id='sector-plan-link';a.className='button button-primary';}
    function gaps(){
        title('Your skill gaps','আপনার কী শেখা বাকি');preferences();if(!career()){noCareer();return;}sectorPlanCard();
        node('p',support(career())).className='journey-note';node('p',t('This page only shows what your own answers prove. Skills we have not asked about, such as Java, APIs or databases, are marked “Not yet assessed”. Your university year and self-ratings do not count as proof.','আপনার নিজের উত্তর থেকে যা বোঝা যায়, এই পাতায় শুধু তা-ই দেখানো হয়। যে দক্ষতা নিয়ে আমরা এখনো প্রশ্ন করিনি, যেমন Java, API বা database, তার পাশে “এখনো যাচাই হয়নি” লেখা থাকে। আপনি কোন বর্ষে পড়েন বা নিজেকে কত নম্বর দিয়েছেন, তা প্রমাণ হিসেবে ধরা হয় না।'));
        for(const r of gapRows()){const s=headingSection(localized(r.name));node('p',stateName(r.evidence.state),s);node('p',t(`${r.evidence.correct}/${r.evidence.attempted} sampled answers correct; ${r.evidence.independentChallenges} independent challenge successes; ${r.evidence.assistedChallenges} assisted completions.`,`${r.evidence.attempted}টি উত্তরের মধ্যে ${r.evidence.correct}টি ঠিক; ${r.evidence.independentChallenges}টি challenge একা করেছেন; ${r.evidence.assistedChallenges}টি সাহায্য নিয়ে করেছেন।`),s);if(r.evidence.derivedFrom?.length){const parts=r.evidence.derivedFrom.map(id=>localized(SkillRegistry.skills.find(k=>k.id===id).name)).join(', ');node('p',t('Combined from: '+parts,'এই অংশগুলো মিলিয়ে: '+parts),s);}node('p',nextAction(r),s);node('p',t('Relevance: career-profile curriculum suggestion. Sources shown below only where available.','এই ক্যারিয়ারের জন্য দক্ষতাটি শেখার পরামর্শ আমরা দিই। কোথা থেকে জেনেছি, তা থাকলে নিচে দেখানো হয়।'),s);for(const source of r.sources)link(source.id+' ('+source.kind+')',source.url,s);}
        link(t('Build my personalised plan','আমার পরিকল্পনা তৈরি করুন'),'#plan').className='button button-primary';if(career().support.assessment)link(t('Take or resume diagnostic','দক্ষতা যাচাই দিন বা চালিয়ে যান'),'cpp.html#assessment');
    }
    function plan(){
        title('Your personalised learning plan','আপনার শেখার পরিকল্পনা');preferences();if(!career()){noCareer();return;}sectorPlanCard();
        node('p',t('Follow the list from top to bottom: what you need first comes first. The weeks are estimates based on the study hours you set above. Every topic opens on the roadmap, with what to read and a task to do.','তালিকাটি ওপর থেকে নিচে ধরে এগোন। যা আগে জানা দরকার, তা আগে আছে। ওপরে পড়ার যত ঘণ্টা দিয়েছেন, সেই হিসাবে কোন সপ্তাহে কী পড়বেন তা আন্দাজ করা হয়েছে। প্রতিটি বিষয় রোডম্যাপে খোলা যায়। কী পড়বেন আর কোন কাজটি করবেন, সেখানে লেখা আছে।'));
        node('p',support(career())).className='journey-note';
        for(const r of CareerJourney.plan(profile,gapRows())){const s=headingSection(localized(r.name));node('p',stateName(r.evidence.state)+' · '+t(`Weeks ${r.startWeek}–${r.endWeek}`,`${r.startWeek}–${r.endWeek} নম্বর সপ্তাহ`)+(r.planningYear?' · '+t('Suggested university year ','যে বর্ষে পড়লে ভালো: ')+r.planningYear:''),s);node('p',r.resource?t('Available introductory lesson'+(r.resource.partial?' (partial coverage)':''),'শুরুর পাঠ আছে'+(r.resource.partial?' (পুরো বিষয় নয়)':'')):t('Suggested independent study/project; no SkillBridge lesson yet','নিজে পড়ুন বা ছোট প্রজেক্ট করুন; SkillBridge-এ এর পাঠ এখনো নেই'),s);node('p',nextAction(r),s);if(r.outsideTarget)node('p',t('Beyond your target timeframe; adjust scope or study availability.','আপনার ঠিক করা সময়ের মধ্যে এটি শেষ হবে না। কিছু বিষয় কমান, অথবা পড়ার সময় বাড়ান।'),s);if(r.resource){link(t('Open available introductory lesson','শুরুর পাঠটি খুলুন'),'cpp-lesson.html?skill='+r.resource.lessonId+'&topic='+r.resource.topicId,s).className='button button-secondary';}else node('p',t('Suggested activity: build a small example, document edge cases and explain trade-offs. No SkillBridge lesson is available for this skill yet.','যা করতে পারেন: ছোট একটি উদাহরণ বানান, কোথায় কোথায় সমস্যা হতে পারে লিখুন, আর কেন এভাবে করলেন তা বুঝিয়ে বলুন। এই দক্ষতার পাঠ SkillBridge-এ এখনো নেই।'),s);}
        if(career().support.assessment){link(t('Explore the complete learning tree','শেখার সব বিষয় একসঙ্গে দেখুন'),'cpp-roadmap.html');node('span',' · ');}link(t('University subjects and professional work','বিশ্ববিদ্যালয়ের বিষয় চাকরিতে কীভাবে কাজে লাগে'),'#academic');
    }
    function academic(){title('Connect university learning to practice','বিশ্ববিদ্যালয়ের পড়া বাস্তব কাজে লাগান');const rows=[['Discrete mathematics → graphs and logic','Discrete mathematics → graph ও logic','Model prerequisites as a directed graph.','কোন বিষয়ের আগে কোনটি শিখতে হয়, তা directed graph দিয়ে আঁকুন।'],['Algorithms → efficiency','Algorithm → দ্রুত কাজ করা প্রোগ্রাম','Compare linear and binary search with their assumptions.','Linear search ও binary search মিলিয়ে দেখুন, আর কোনটি কখন চলে তা লিখুন।'],['Databases → reliable data','Database → নির্ভরযোগ্য ডেটা','Design a task schema and a duplicate constraint.','কাজের তালিকার জন্য একটি database schema বানান, যেখানে একই তথ্য দুবার ঢুকতে পারবে না।'],['Operating systems → process and resource management','Operating system → process ও resource সামলানো','Describe file lifetime and cleanup in a small tool.','ছোট একটি টুলে file কখন খোলা ও কখন বন্ধ হয়, তা বুঝিয়ে লিখুন।'],['Networks → HTTP and services','Network → HTTP ও service','Trace a request, response and failure.','একটি request গেলে কী হয়, response কীভাবে আসে, আর কোথায় সমস্যা হতে পারে, ধাপে ধাপে লিখুন।'],['Linear algebra → graphics and machine learning','Linear algebra → graphics ও machine learning','Move a point with a vector transformation.','Vector transformation দিয়ে একটি বিন্দু সরান।'],['Statistics → analysis and uncertainty','Statistics → বিশ্লেষণ ও অনিশ্চয়তা','Explain why a small sample does not prove causation.','অল্প কিছু তথ্য দেখে কেন বলা যায় না যে একটির কারণেই অন্যটি হয়েছে, তা বুঝিয়ে লিখুন।'],['Software engineering → testing and collaboration','Software engineering → testing ও দলে কাজ','Write a change proposal with tests and a review checklist.','কোডে কী বদলাবেন, তার একটি প্রস্তাব লিখুন। সঙ্গে test ও review-এর তালিকা দিন।']];for(const [en,bn,task,taskBn] of rows){const s=headingSection(t(en,bn));node('p',t(task,taskBn),s);}node('p',t('General connections, not a claim about your university’s exact curriculum.','এগুলো সাধারণ ধারণা। আপনার বিশ্ববিদ্যালয়ের সিলেবাস হুবহু এমন না-ও হতে পারে।'));}
    function impact(){ImpactPage.render(ui());}
    function guide(){
        title('Optional AI Career Guide','AI ক্যারিয়ার গাইড (চাইলে ব্যবহার করুন)');node('p',t('Discuss a few careers. Suggestions are not aptitude scores or employment promises. Do not send personal information. Profiles remain available if AI cannot respond.','কয়েকটি ক্যারিয়ার নিয়ে কথা বলুন। গাইডের পরামর্শ আপনার যোগ্যতার নম্বর নয়, চাকরির নিশ্চয়তাও নয়। ব্যক্তিগত তথ্য দেবেন না। AI উত্তর না দিলেও ক্যারিয়ারের পাতাগুলো দেখতে পারবেন।'));
        // Nothing chosen yet: three very different careers to start the talk.
        const picked=[...(profile.goal?[profile.goal]:[]),...profile.shortlist],selected=[...new Set(picked.length?picked:['frontend','data-science','cybersecurity'])].slice(0,3);node('p',t('Conversation context: ','যা নিয়ে কথা হচ্ছে: ')+selected.map(id=>localized(CareerRegistry.profiles.find(c=>c.id===id).name)).join(', '));link(t('Change careers through your shortlist','পছন্দের তালিকা থেকে ক্যারিয়ার বদলান'),'#explore');
        // The same note as under the tutor's answers. There is no lesson here, so it names the career pages.
        const GUIDE_LIVE={en:'The AI wrote this just now. It can contain mistakes, so check important points in the career pages.',bn:'এই উত্তরটি AI এইমাত্র লিখেছে। এতে ভুল থাকতে পারে, তাই জরুরি কথাগুলো ক্যারিয়ারের পাতার সঙ্গে মিলিয়ে নিন।'};
        const messages=node('div');messages.className='guide-messages';messages.setAttribute('role','log');messages.setAttribute('aria-live','polite');
        for(const m of guideMessages){const card=node('article',undefined,messages);node('strong',m.role==='user'?t('You','আপনি'):t('Career Guide','ক্যারিয়ার গাইড'),card);CppTutorMarkdown.render(m.content,card);if(m.role==='assistant')TutorChat.note(card,lang,GUIDE_LIVE);}
        const error=node('p',guideError);error.setAttribute('role','status');
        const form=node('form');form.id='career-guide-form';const label=node('label',t('Your question','আপনার প্রশ্ন'),form),input=node('textarea',undefined,label);input.maxLength=2000;input.rows=2;input.value=guideDraft;
        input.addEventListener('input',()=>{guideDraft=input.value;});const submit=node('button',guidePending?t('Thinking…','ভাবছি…'):t('Send','পাঠান'),form);submit.type='submit';submit.className='button button-primary';submit.disabled=guidePending;
        form.addEventListener('submit',async e=>{e.preventDefault();if(guidePending||!input.value.trim())return;guidePending=true;submit.disabled=true;submit.textContent=t('Thinking…','ভাবছি…');guideError='';
            const question=input.value.trim(),history=guideMessages.slice(-6).map(m=>({role:m.role,content:m.content.slice(0,1200)}));
            try{const response=await fetch('/api/career/guide',{method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(25000),body:JSON.stringify({version:1,language:lang,question,careerIds:selected,interests:profile.interests,history})});const json=await response.json();if(!response.ok||typeof json.guide?.reply!=='string')throw Error();guideMessages=[...guideMessages,{role:'user',content:question},{role:'assistant',content:json.guide.reply}].slice(-8);guideDraft='';try{if(guideStorageInvalid)throw Error();sessionStorage.setItem('skillbridge.careerGuide.v1',JSON.stringify(guideMessages));}catch{guideError=t('Reply shown, but conversation could not be saved in this tab.','উত্তর দেখানো হয়েছে, কিন্তু এই ট্যাবে কথাগুলো সেভ করা যায়নি।');}}
            catch{guideError=t('The guide could not respond. The request limit, budget or provider may be unavailable. Please use the career profiles and try later.','গাইড এখন উত্তর দিতে পারছে না। হয়তো আজকের প্রশ্নের সীমা শেষ, অথবা AI সেবা বন্ধ আছে। এখন ক্যারিয়ারের পাতাগুলো দেখুন, পরে আবার চেষ্টা করুন।');}
            finally{guidePending=false;if(location.hash==='#guide')render();}
        });
        button(t('Clear this guide conversation','গাইডের সঙ্গে সব কথা মুছে ফেলুন'),()=>{if(guidePending)return;sessionStorage.removeItem('skillbridge.careerGuide.v1');guideMessages=[];guideError='';guideStorageInvalid=false;render();});
    }
    function render(focus=false){
        root.replaceChildren();status.textContent='';document.documentElement.lang=lang;
        document.querySelectorAll('[data-language]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.language===lang)));
        if(typeof SkillBridgeNav!=='undefined')SkillBridgeNav.setLanguage(lang);
        try{profile=CareerJourney.read();const hash=location.hash.slice(1),c=CareerRegistry.profiles.find(c=>hash==='career='+c.id);if(c)detail(c);else{const routes={home,explore,compare,discover,guide,industry,gaps,plan,impact,academic};(Object.hasOwn(routes,hash)?routes[hash]:home)();}}
        catch{status.textContent=t('Saved preferences could not be validated. Existing records were preserved. Existing learning pages remain available.','আপনার সেভ করা পছন্দগুলো পড়া যায়নি। আগের তথ্য মুছে যায়নি। শেখার পাতাগুলো আগের মতোই খুলতে পারবেন।');link(t('Existing learning roadmap','শেখার আগের রোডম্যাপ'),'cpp-roadmap.html');}
        if(focus){document.querySelector('main').focus();window.scrollTo(0,0);}
    }
    document.querySelectorAll('[data-language]').forEach(b=>b.addEventListener('click',()=>{try{CppLessonEvidence.setLanguage(b.dataset.language);lang=b.dataset.language;render();document.querySelector(`[data-language="${lang}"]`).focus();}catch{status.textContent='Language preference could not be saved.';}}));
    try{const stored=sessionStorage.getItem('skillbridge.careerGuide.v1');if(stored){const messages=JSON.parse(stored);if(!Array.isArray(messages)||messages.length>8||messages.some(m=>!m||!['user','assistant'].includes(m.role)||typeof m.content!=='string'||m.content.length>6000))throw Error();guideMessages=messages;}}catch{guideStorageInvalid=true;guideError=t('Saved guide conversation could not be read; it was preserved.','গাইডের সঙ্গে আগের কথাগুলো পড়া যায়নি, তবে মুছে যায়নি।');}
    window.addEventListener('hashchange',()=>{ImpactPage.leave();render(true);});window.addEventListener('pageshow',()=>render());render();
    // Studying in another tab, or coming back to this one, updates the impact page and the live jobs at once.
    window.addEventListener('storage',e=>{if(location.hash==='#impact'&&(e.key===null||e.key.startsWith('skillbridge.')))render();});
    document.addEventListener('visibilitychange',()=>{if(!document.hidden&&(location.hash==='#impact'||location.hash==='#industry'))render();});
    // Reviewed job records used by the gaps, the plan and the jobs page. No AI request on page load.
    fetch('/data/industry-evidence.v1.json').then(r=>{if(!r.ok)throw Error();return r.json();}).then(data=>{if(data.version!==1)throw Error();records=IndustryEngine.ingest(data.records);if(['#industry','#gaps','#plan'].includes(location.hash))render();}).catch(()=>{industryError=t('The industry snapshot is unavailable. No demand data is inferred.','চাকরির বাজারের তথ্য এখন পাওয়া যাচ্ছে না। তাই চাহিদা নিয়ে আমরা কিছু আন্দাজ করছি না।');if(['#industry','#gaps','#plan'].includes(location.hash))render();});
})();
