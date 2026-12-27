/* Career pages use the existing theme, language, assessment and evidence models. */
(() => {
    const root=document.getElementById('journey-content'),status=document.getElementById('journey-status');
    let lang=CppLessonEvidence.language(),profile,records=[],industryError='',guideMessages=[],guideDraft='',guidePending=false,guideError='',guideStorageInvalid=false;
    const t=(en,bn)=>lang==='bn'?bn:en,localized=v=>v?.[lang]||v?.en||'';
    const node=(tag,text,parent=root)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;parent.append(e);return e;};
    const link=(text,href,parent=root)=>{const a=node('a',text,parent);a.href=href;return a;};
    const button=(text,action,parent=root)=>{const b=node('button',text,parent);b.type='button';b.className='button button-secondary';b.addEventListener('click',()=>{try{action();}catch{status.textContent=t('Could not save or validate this action. Existing records were preserved.','এই কাজ যাচাই বা সংরক্ষণ হয়নি। আগের তথ্য অক্ষত আছে।');}});return b;};
    const title=(en,bn)=>{document.title=t(en,bn)+' — SkillBridge';node('h1',t(en,bn));};
    const career=()=>CareerRegistry.profiles.find(c=>c.id===profile.goal);
    const support=c=>c.support.assessment?t('A skills check, a personal roadmap and introductory lessons are ready. This is a starting point, not a full test of job readiness.','দক্ষতা যাচাই, ব্যক্তিগত roadmap ও প্রাথমিক পাঠ তৈরি আছে। এটি শুরু করার জায়গা, চাকরির প্রস্তুতির পূর্ণ পরীক্ষা নয়।'):t('A skills check, a personal roadmap, learning modules and hands-on labs are ready. The check is short, so it shows where to look, not whether you are ready for a job.','দক্ষতা যাচাই, ব্যক্তিগত রোডম্যাপ, শেখার মডিউল ও হাতে-কলমে ল্যাব তৈরি আছে। যাচাইটি ছোট, তাই এটি কোথায় নজর দিতে হবে দেখায়, চাকরির জন্য তৈরি কি না তা নয়।');
    const save=patch=>{profile=CareerJourney.save(patch);if(typeof SkillBridgeNav!=='undefined')SkillBridgeNav.paint();};
    function headingSection(name,parent=root){const section=node('section',undefined,parent);section.className='journey-card';node('h2',name,section);return section;}
    function selectControl(label,values,value,onChange,parent=root){const l=node('label',label,parent),s=node('select',undefined,l);for(const [id,text] of values){const o=node('option',text,s);o.value=id;}s.value=value;s.addEventListener('change',()=>{try{onChange(s.value);}catch{status.textContent=t('Could not save preferences.','পছন্দ সংরক্ষণ হয়নি।');}});return s;}
    function home(){
        title('Where are you in your career journey?','ক্যারিয়ার যাত্রার কোন পর্যায়ে আছেন?');
        node('p',t('Pick a tech career, find out what you already know, and learn the rest step by step, in English or Bangla.','প্রযুক্তির একটি ক্যারিয়ার বাছুন, কী জানেন তা যাচাই করুন, আর বাকিটা ধাপে ধাপে বাংলা বা ইংরেজিতে শিখুন।')).className='home-lead';
        const choices=node('div');choices.className='home-choices';
        const icons={explore:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm3.5 5.5-2 5-5 2 2-5 5-2Z',develop:'M4 20v-4m5 4v-8m5 8v-6m5 6V6m-15 4 5-4 4 3 6-6',industry:'M4 8h16v11H4zM9 8V5h6v3M4 13h16'};
        const actions={explore:['See all careers','সব ক্যারিয়ার দেখুন'],develop:['Start learning','শেখা শুরু করুন'],industry:['See my skill gaps','দক্ষতার ঘাটতি দেখুন']};
        for(const [id,en,bn,description,bnDescription,target] of [
            ['explore','Explore Careers','ক্যারিয়ার অন্বেষণ',"I haven't decided which career to pursue.",'কোন ক্যারিয়ার বেছে নেব এখনো ঠিক করিনি।','explore'],
            ['develop','Develop My Skills','আমার দক্ষতা গড়ি','I know my target career and want to learn the skills for it.','লক্ষ্য জানি; তার জন্য দক্ষতা শিখতে চাই।','plan'],
            ['industry','Prepare for Industry','পেশাগত প্রস্তুতি','I have some experience and want to know what I am missing.','কিছু অভিজ্ঞতা আছে; কী শেখা বাকি তা জানতে চাই।','gaps']]){
            const s=headingSection(t(en,bn),choices);
            const icon=document.createElementNS('http://www.w3.org/2000/svg','svg'),line=document.createElementNS('http://www.w3.org/2000/svg','path');icon.setAttribute('viewBox','0 0 24 24');icon.setAttribute('class','home-icon');icon.setAttribute('aria-hidden','true');line.setAttribute('d',icons[id]);icon.append(line);s.prepend(icon);
            node('p',t(description,bnDescription),s);
            // With a goal already chosen, go straight on instead of back to the career list.
            button(t(...actions[id]),()=>{save({journey:id});if(id==='develop'&&profile.goal==='software-engineer')location.href='cpp-roadmap.html';else location.hash=id!=='explore'&&profile.goal?target:'explore';},s);
        }
        // The other pages of the menu, with the names of the menu.
        const more=node('nav');more.className='home-more';more.setAttribute('aria-label',t('More pages','আরও পাতা'));
        for(const [id,art,en,bn] of [
            ['sectors','ai-automation','25 career sectors, each with modules and hands-on labs.','২৫টি ক্যারিয়ার সেক্টর, প্রতিটিতে মডিউল ও হাতে-কলমে ল্যাব।'],
            ['sectorplan','cybersecurity','Check the essential skills of a career and get a dated roadmap.','একটি ক্যারিয়ারের মূল দক্ষতা যাচাই করুন, তারিখসহ রোডম্যাপ পান।'],
            ['industry','product','See job adverts and what they ask for.','চাকরির বিজ্ঞাপন ও তাতে কী চাওয়া হয় দেখুন।'],
            ['gaps','qa','See which skills your goal still needs.','লক্ষ্যের জন্য কোন দক্ষতা এখনো বাকি তা দেখুন।'],
            ['plan','ui-ux','Plan your learning by the hours you have each week.','সপ্তাহে যত ঘণ্টা সময় আছে, সেই অনুযায়ী শেখার পরিকল্পনা করুন।'],
            ['impact','data-science','See what you have learned so far.','এ পর্যন্ত কী শিখেছেন দেখুন।']]){
            const item=SkillBridgeNav.groups[0].items.find(x=>x[0]===id),a=link('',item[1],more);a.className='page-card';a.dataset.art=art;
            node('strong',t(item[2],item[3]),a);node('span',t(en,bn),a);
        }
        if(career())node('p',t('Saved goal: ','সংরক্ষিত লক্ষ্য: ')+localized(career().name));
    }
    function explore(){
        title('Explore technology careers','প্রযুক্তির ক্যারিয়ার অন্বেষণ');
        node('p',t('Open a career to see what the work is like, then choose it as your goal. The order here is not a ranking.','কাজ কেমন তা দেখতে একটি ক্যারিয়ার খুলুন, তারপর সেটিকে লক্ষ্য হিসেবে বাছুন। এখানকার ক্রম কোনো ranking নয়।'));
        const controls=node('div');controls.className='journey-controls';const label=node('label',t('Search careers','ক্যারিয়ার খুঁজুন'),controls),search=node('input',undefined,label);search.type='search';search.id='career-search';
        const filter=selectControl(t('Category','বিভাগ'),[['all',t('All','সব')],['applications',t('Applications','অ্যাপ্লিকেশন')],['systems',t('Systems','সিস্টেম')],['data',t('Data and AI','ডেটা ও এআই')],['quality',t('Quality','গুণমান')]],'all',()=>cards(),controls);filter.id='career-category';
        const help=node('div');help.className='explore-help';link(t('Compare shortlisted careers','shortlist-এর ক্যারিয়ার তুলনা'),'#compare',help);link(t('Optional discovery questions','ঐচ্ছিক আগ্রহের প্রশ্ন'),'#discover',help);link(t('Ask the Career Guide','ক্যারিয়ার গাইডকে জিজ্ঞাসা করুন'),'#guide',help);
        link(t('See all 25 sectors with labs','ল্যাবসহ সব ২৫টি সেক্টর দেখুন'),'sectors.html',help);
        const list=node('div');list.id='career-results';
        function cards(){
            list.replaceChildren();const results=CareerJourney.search(search.value,filter.value);
            if(!results.length)node('p',t('No matching careers.','মেলা ক্যারিয়ার পাওয়া যায়নি।'),list);
            for(const c of results){
                const s=headingSection(localized(c.name),list);s.classList.add('career-card');node('p',localized(c.overview),s);
                const more=typeof CAREER_CARD_DETAILS!=='undefined'?CAREER_CARD_DETAILS[c.id]?.[lang]:null;
                if(more){const dl=node('dl',undefined,s);dl.className='career-facts';for(const [key,en,bn] of [['day','A typical day','একটি সাধারণ দিন'],['tools','Common tools','সাধারণ সরঞ্জাম'],['suits','Who it tends to suit','কাদের জন্য মানানসই'],['differs','How it differs','অন্য ক্যারিয়ার থেকে পার্থক্য']]){node('dt',t(en,bn),dl);node('dd',more[key],dl);}}
                const covers=node('p',undefined,s);covers.className='support-label';node('strong',t('What SkillBridge covers today: ','আজ SkillBridge যা দেয়: '),covers);covers.append(support(c));
                const actions=node('div',undefined,s);actions.className='card-actions';
                link(t('Explore this career','এই ক্যারিয়ার দেখুন'),'#career='+c.id,actions).className='card-link';
                button(profile.shortlist.includes(c.id)?t('Remove from shortlist','shortlist থেকে সরান'):t('Shortlist','shortlist-এ রাখুন'),()=>{save({shortlist:profile.shortlist.includes(c.id)?profile.shortlist.filter(id=>id!==c.id):[...profile.shortlist,c.id]});cards();},actions);
            }
        }
        search.addEventListener('input',cards);cards();
    }
    function detail(c){
        link(t('← Back to careers','← ক্যারিয়ারে ফিরুন'),'#explore');title(c.name.en,c.name.bn);node('p',support(c)).className='journey-note';
        // Main action first: 4 of 9 testers could not find the assessment when it sat below all the facts.
        const actions=node('div');actions.className='career-actions';
        const supported=!!c.support.assessment;
        if(supported){const check=button(t('Check my skills and get a personal plan','আমার দক্ষতা যাচাই করে ব্যক্তিগত পরিকল্পনা নিন'),()=>{save({goal:c.id});skillsCheckPrompt(c);},actions);check.id='skills-check-button';check.className='button button-primary';}
        else{const check=button(t('Check my skills and get a personal roadmap','আমার দক্ষতা যাচাই করে ব্যক্তিগত রোডম্যাপ নিন'),()=>{save({goal:c.id});location.href='sector-plan.html#'+c.id+'/check';},actions);check.id='skills-check-button';check.className='button button-primary';}
        const select=button(t('Select this career goal','এই ক্যারিয়ারকে লক্ষ্য করুন'),()=>{save({goal:c.id});skillsCheckPrompt(c);},actions);
        if(!supported){const learn=link(t('Learn it: modules and labs','শিখুন: মডিউল ও ল্যাব'),'sectors.html#'+c.id,actions);learn.id='career-sector';learn.className='button button-secondary';}
        const factGrid=node('div');factGrid.className='career-fact-grid';
        for(const [field,en,bn] of [['overview','Overview','পরিচিতি'],['purpose','Why this profession exists','পেশাটির উদ্দেশ্য'],['dailyWork','Daily work and responsibilities','দৈনন্দিন কাজ ও দায়িত্ব'],['supportingSkills','Supporting skills','সহায়ক দক্ষতা'],['mathematics','Mathematics','গণিত'],['design','Design responsibilities','নকশার দায়িত্ব'],['infrastructure','Infrastructure','অবকাঠামো'],['prerequisites','Before you start','শুরুর প্রস্তুতি'],['project','Example project','উদাহরণ project'],['activity','Try it — independent exploration activity','চেষ্টা করুন — নিজে করার exploration activity'],['progression','Career progression','ক্যারিয়ারের অগ্রগতি'],['effort','Indicative effort','আনুমানিক শ্রম'],['aiRole',"AI's role",'AI-এর ভূমিকা']]){const s=headingSection(t(en,bn),factGrid);node('p',localized(c[field]),s);}
        node('h2',t('Technical skills to explore','অন্বেষণের প্রযুক্তিগত দক্ষতা'));const ul=node('ul');c.technicalSkills.forEach(id=>node('li',localized(SkillRegistry.skills.find(s=>s.id===id).name),ul));
        node('p',t('Related careers: ','সম্পর্কিত ক্যারিয়ার: '));for(const id of c.related){const related=CareerRegistry.profiles.find(c=>c.id===id);link(localized(related.name),'#career='+id);node('span',' · ');}
        node('br');link(t('See what job adverts ask for','চাকরির বিজ্ঞাপনে কী চাওয়া হয় দেখুন'),'#industry');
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
        add('h2',t('Take a short skills check first?','আগে একটি ছোট দক্ষতা যাচাই করবেন?')).id='skills-check-title';
        if(supported){
            add('p',t('Your goal is saved. A skills check finds what you already know, so your learning plan and roadmap start at the right place instead of at the beginning.','আপনার লক্ষ্য সংরক্ষিত হয়েছে। দক্ষতা যাচাই দেখায় আপনি কী জানেন, তাই আপনার শেখার পরিকল্পনা ও roadmap শুরুর বদলে সঠিক জায়গা থেকে শুরু হয়।'));
            add('p',t('It has 16 questions, four in each of 4 areas: C++ basics, data structures and algorithms, debugging and testing, and Git. It takes about 15–20 minutes. It checks only these 4 areas, so it is a partial check, not a full exam.','এতে ১৬টি প্রশ্ন আছে, ৪টি ক্ষেত্রের প্রতিটিতে চারটি: C++ basics, data structures ও algorithms, debugging ও testing, এবং Git। সময় লাগে প্রায় ১৫–২০ মিনিট। এটি শুধু এই ৪টি ক্ষেত্র দেখে, তাই এটি আংশিক যাচাই, পূর্ণ পরীক্ষা নয়।'));
            add('p',t('Want your full level? The other check covers all 16 essential skills of a Software Engineer, from code to interviews.','পুরো স্তর জানতে চান? অন্য যাচাইটিতে code থেকে interview পর্যন্ত Software Engineer-এর ১৬টি মূল দক্ষতাই আছে।'));
        }else{
            add('p',t('Your goal is saved. First you say what you have done with each essential skill, then questions test exactly that, up to 25 to 30 minutes. You get your level and a roadmap with dates.','আপনার লক্ষ্য সংরক্ষিত হয়েছে। আগে মূল দক্ষতাগুলোর কোনটি নিয়ে কী করেছেন বলবেন, তারপর প্রশ্ন সেটিই যাচাই করবে, সর্বোচ্চ ২৫ থেকে ৩০ মিনিট। এরপর পাবেন আপনার স্তর ও তারিখসহ রোডম্যাপ।'));
        }
        const actions=document.createElement('div');actions.className='modal-actions';box.append(actions);
        if(supported){act(t('Yes, start the skills check','হ্যাঁ, দক্ষতা যাচাই শুরু করুন'),()=>{location.href='cpp.html#assessment';},true).id='skills-check-start';act(t('Check all 16 essential skills','১৬টি মূল দক্ষতাই যাচাই করুন'),()=>{location.href='sector-plan.html#'+c.id+'/check';}).id='full-check-start';act(t('Skip, show me the available lessons','এখন নয়, উপলব্ধ পাঠ দেখান'),()=>{location.hash='plan';}).id='skills-check-skip';}
        else{act(t('Yes, start the skills check','হ্যাঁ, দক্ষতা যাচাই শুরু করুন'),()=>{location.href='sector-plan.html#'+c.id+'/check';},true).id='skills-check-start';act(t('Skip, open the modules','এখন নয়, মডিউল খুলুন'),()=>{location.href='sectors.html#'+c.id;}).id='sector-start';act(t('Continue to my plan','আমার পরিকল্পনায় যান'),()=>{location.hash='plan';}).id='skills-check-skip';}
        overlay.addEventListener('click',e=>{if(e.target===overlay)close();});document.addEventListener('keydown',esc);
        document.body.append(overlay);actions.firstChild.focus();
    }
    function compare(){
        title('Compare careers','ক্যারিয়ার তুলনা');
        if(profile.shortlist.length<2){node('p',t('Shortlist at least two careers first.','আগে অন্তত দুটি ক্যারিয়ার shortlist করুন।'));link(t('Explore careers','ক্যারিয়ার দেখুন'),'#explore');return;}
        const selected=profile.shortlist.slice(0,3).map(id=>CareerRegistry.profiles.find(c=>c.id===id));node('p',t('Comparing the first three shortlisted careers. No objective difficulty or future-proof scores are assigned.','shortlist-এর প্রথম তিনটি তুলনা করা হচ্ছে। নিরপেক্ষ কঠিনতা বা future-proof score দেওয়া হয় না।'));
        const wrap=node('div');wrap.className='journey-table';const table=node('table',undefined,wrap);table.id='career-comparison';const tr=node('tr',undefined,node('thead',undefined,table));node('th',t('Dimension','বিষয়'),tr).scope='col';selected.forEach(c=>node('th',localized(c.name),tr).scope='col');const body=node('tbody',undefined,table);
        for(const [field,en,bn] of [['dailyWork','Daily work','দৈনন্দিন কাজ'],['mathematics','Math requirements','গণিত'],['design','Design','নকশা'],['infrastructure','Infrastructure','অবকাঠামো'],['project','Projects','project'],['prerequisites','Prerequisites','প্রস্তুতি'],['effort','Effort','শ্রম']]){const r=node('tr',undefined,body);node('th',t(en,bn),r).scope='row';selected.forEach(c=>node('td',localized(c[field]),r));}
        const skillsRow=node('tr',undefined,body);node('th',t('Technical skills','প্রযুক্তিগত দক্ষতা'),skillsRow).scope='row';selected.forEach(c=>node('td',c.technicalSkills.map(id=>localized(SkillRegistry.skills.find(s=>s.id===id).name)).join(', '),skillsRow));
        const evidenceRow=node('tr',undefined,body);node('th',t('Market evidence','বাজারের প্রমাণ'),evidenceRow).scope='row';selected.forEach(c=>node('td',t('No comparable current posting sample is available. Review sources in Industry evidence.','তুলনাযোগ্য বর্তমান posting sample নেই। শিল্প-প্রমাণে source দেখুন।'),evidenceRow));
        for(const c of selected)link(localized(c.name)+' →','#career='+c.id);
    }
    function discover(){
        title('Discover possibilities','সম্ভাবনা অন্বেষণ');node('p',t('Choose interests to explore several possibilities. This is not a validated aptitude test, and it does not choose your career.','আগ্রহ বেছে কয়েকটি সম্ভাবনা দেখুন। এটি যাচাইকৃত aptitude test নয়; আপনার ক্যারিয়ার নিজে বেছে দেয় না।'));
        const form=node('form');form.id='discovery-form';const field=node('fieldset',undefined,form);node('legend',t('What would you enjoy exploring?','কী অন্বেষণ করতে ভালো লাগবে?'),field);
        const names={applications:['Building apps','অ্যাপ তৈরি'],design:['Interfaces and design','interface ও নকশা'],systems:['Computer systems','কম্পিউটার system'],investigation:['Investigating problems','সমস্যা অনুসন্ধান'],math:['Mathematics','গণিত'],data:['Working with data','data নিয়ে কাজ']};
        for(const id of CareerJourney.interests){const label=node('label',undefined,field);const input=node('input',undefined,label);input.type='checkbox';input.name='interest';input.value=id;input.checked=profile.interests.includes(id);node('span',t(...names[id]),label);node('br',undefined,field);}
        const submit=node('button',t('Show careers to explore','অন্বেষণের ক্যারিয়ার দেখান'),form);submit.type='submit';submit.className='button button-primary';const results=node('div');
        form.addEventListener('submit',e=>{e.preventDefault();try{const interests=[...form.querySelectorAll('input:checked')].map(i=>i.value);save({interests});results.replaceChildren();const found=CareerJourney.discover(interests);if(!found.length)node('p',t('Choose at least one interest, or browse all careers.','অন্তত একটি আগ্রহ বাছুন, অথবা সব ক্যারিয়ার দেখুন।'),results);for(const r of found){const s=headingSection(localized(r.career.name),results);node('p',t('Suggested because you selected: ','আপনার বেছে নেওয়া আগ্রহের কারণে: ')+r.reasons.map(i=>t(...names[i])).join(', '),s);link(t('Explore','দেখুন'),'#career='+r.career.id,s);}}catch{status.textContent=t('Could not save interests.','আগ্রহ সংরক্ষণ হয়নি।');}});
    }
    function preferences(){
        const card=headingSection(t('Your planning preferences','পরিকল্পনার পছন্দ'));card.classList.add('preferences-card');const controls=node('div',undefined,card);controls.className='preferences-grid';
        const list=CareerRegistry.profiles.map(c=>[c.id,localized(c.name)]);selectControl(t('Target career','লক্ষ্য ক্যারিয়ার'),[['',t('Choose a career','ক্যারিয়ার বাছুন')],...list],profile.goal||'',value=>{save({goal:value||null});render();},controls);
        selectControl(t('Market','বাজার'),[['BD',t('Bangladesh','বাংলাদেশ')],['US','US'],['global',t('Global','বিশ্বব্যাপী')]],profile.market,value=>{save({market:value});render();},controls);
        if(location.hash!=='#plan')return;
        selectControl(t('University year (planning only)','বিশ্ববিদ্যালয়ের বর্ষ (শুধু পরিকল্পনা)'),[1,2,3,4].map(n=>[String(n),String(n)]),String(profile.year),v=>{save({year:Number(v)});render();},controls);
        selectControl(t('Prior experience (self-report)','আগের অভিজ্ঞতা (নিজের বক্তব্য)'),[['beginner',t('Beginner','শুরুর পর্যায়')],['developing',t('Developing','শিখছি')],['experienced',t('Experienced','অভিজ্ঞ')]],profile.experience,v=>{save({experience:v});render();},controls);
        selectControl(t('Planning mode','পরিকল্পনার ধরন'),[['flexible',t('Flexible','নমনীয়')],['university',t('University years','বিশ্ববিদ্যালয়ের বর্ষ')]],profile.mode,v=>{save({mode:v});render();},controls);
        for(const [name,en,bn,min,max] of [['hours','Study hours per week','প্রতি সপ্তাহে পড়ার ঘণ্টা',1,40],['months','Target preparation months','প্রস্তুতির লক্ষ্য মাস',1,60]]){const label=node('label',t(en,bn),controls),input=node('input',undefined,label);input.type='number';input.min=min;input.max=max;input.value=profile[name];input.id='preference-'+name;input.addEventListener('change',()=>{try{save({[name]:Number(input.value)});render();}catch{status.textContent=t('Enter a value within the displayed limits.','দেওয়া সীমার মধ্যে মান লিখুন।');}});}
    }
    function industryProfile(){return career()?IndustryEngine.aggregate(records,{role:career().id,market:profile.market,seniority:'entry'}):null;}
    // The jobs page and the impact page live in journey-jobs.js and journey-impact.js.
    const ui=()=>({t,lang,profile,records,industryError,node,link,button,title,headingSection,selectControl,save,learningData,rerender:()=>render()});
    function industry(){JobsPage.render(ui());}
    function learningData(){
        const warnings=[];const safe=(fn,fallback)=>{try{return fn();}catch{warnings.push(t('Some stored learning evidence could not be validated; it was preserved and excluded.','কিছু শেখার প্রমাণ যাচাই হয়নি; অক্ষত রেখে বাদ দেওয়া হয়েছে।'));return fallback;}};
        const adaptive=safe(()=>CppAdaptive.read(),[]),fixed=safe(()=>CppAssessment.read(),[]),lessons=safe(()=>readCppLearning(),{}),evidence=safe(()=>CppLessonEvidence.read(),null);
        return {adaptive,fixed,lessons,evidence,warnings};
    }
    const stateName=s=>({strength:t('Strong in the questions you answered','উত্তর দেওয়া প্রশ্নগুলোতে ভালো'),partial:t('Mixed: some right, or only a little evidence','মিশ্র: কিছু সঠিক, অথবা প্রমাণ অল্প'),gap:t('Gap: learn this','ঘাটতি: এটি শিখুন'),unassessed:t('Not yet assessed','এখনো মূল্যায়িত নয়')})[s];
    const nextAction=r=>r.deprioritized?t('Foundational revision may be deprioritized based on several advanced successes; this is not a completion or mastery claim.','একাধিক উন্নত সাফল্যের কারণে প্রাথমিক revision-এর অগ্রাধিকার কমানো যেতে পারে; এটি সম্পন্ন বা পূর্ণ দক্ষতার দাবি নয়।'):r.evidence.state==='gap'?t('Target the observed mistake.','দেখা ভুলটি নিয়ে কাজ করুন।'):r.evidence.state==='unassessed'?t('Gather evidence with an introductory project or role-specific assessment.','প্রাথমিক project বা ভূমিকা-নির্দিষ্ট মূল্যায়ন দিয়ে প্রমাণ সংগ্রহ করুন।'):r.evidence.state==='strength'?t('Deprioritize elementary revision; seek more challenging evidence.','প্রাথমিক revision-এর অগ্রাধিকার কমিয়ে আরও কঠিন কাজে প্রমাণ খুঁজুন।'):t('Targeted practice and additional evidence.','নির্দিষ্ট অনুশীলন ও আরও প্রমাণ দরকার।');
    function gapRows(){const d=learningData();d.warnings.forEach(w=>node('p',w));return CareerJourney.gaps(profile,d.adaptive.at(-1)||CppAssessment.latestBaseline(d.fixed),industryProfile(),d.evidence?.lessons.cpp_basics?.challenges||{},d.lessons);}
    function noCareer(){const p=node('p',t('Choose a target career above first. Then this page fills in. ','আগে ওপরে একটি লক্ষ্য ক্যারিয়ার বাছুন। তখন এই পাতা ভরে যাবে। '));p.id='no-career';link(t('Not sure? See all careers','নিশ্চিত নন? সব ক্যারিয়ার দেখুন'),'#explore',p);}
    // Careers other than Software Engineer have their own check and dated roadmap; these two pages only add the shared skills.
    function sectorPlanCard(){const s=headingSection(t('Your own check and roadmap','আপনার নিজস্ব যাচাই ও রোডম্যাপ'));node('p',career().support.assessment?t('Check all 16 essential skills of a Software Engineer, get your level and a roadmap with dates. The list below comes from the shorter 16-question C++ diagnostic and your lessons.','Software Engineer-এর ১৬টি মূল দক্ষতা যাচাই করুন, নিজের স্তর ও তারিখসহ রোডম্যাপ পান। নিচের তালিকা আসে ১৬ প্রশ্নের ছোট C++ যাচাই ও আপনার lesson থেকে।'):t('The skills check and dated roadmap for this career are on their own page. The list below only shows skills that several careers share.','এই ক্যারিয়ারের দক্ষতা যাচাই ও তারিখসহ রোডম্যাপ আলাদা পাতায় আছে। নিচের তালিকায় শুধু একাধিক ক্যারিয়ারে লাগে এমন দক্ষতা দেখানো হয়।'),s);const a=link(t('Open my roadmap','আমার রোডম্যাপ খুলুন'),'sector-plan.html#'+career().id,s);a.id='sector-plan-link';a.className='button button-primary';}
    function gaps(){
        title('Your skill gaps','আপনার দক্ষতার ঘাটতি');preferences();if(!career()){noCareer();return;}sectorPlanCard();
        node('p',support(career())).className='journey-note';node('p',t('This page only shows what your own answers prove. Skills we have not asked about, such as Java, APIs or databases, are marked “Not yet assessed”. Your university year and self-ratings do not count as proof.','এই পাতা শুধু আপনার নিজের উত্তর যা প্রমাণ করে তা দেখায়। যেসব দক্ষতা নিয়ে প্রশ্ন করা হয়নি, যেমন Java, API বা database, সেগুলো “এখনো মূল্যায়িত নয়” লেখা থাকে। বিশ্ববিদ্যালয়ের বর্ষ ও নিজের দেওয়া রেটিং প্রমাণ হিসেবে ধরা হয় না।'));
        for(const r of gapRows()){const s=headingSection(localized(r.name));node('p',stateName(r.evidence.state),s);node('p',t(`${r.evidence.correct}/${r.evidence.attempted} sampled answers correct; ${r.evidence.independentChallenges} independent challenge successes; ${r.evidence.assistedChallenges} assisted completions.`,`${r.evidence.correct}/${r.evidence.attempted} নমুনা উত্তর সঠিক; ${r.evidence.independentChallenges} স্বাধীন challenge সাফল্য; ${r.evidence.assistedChallenges} সাহায্য নিয়ে সম্পন্ন।`),s);if(r.evidence.derivedFrom?.length){const parts=r.evidence.derivedFrom.map(id=>localized(SkillRegistry.skills.find(k=>k.id===id).name)).join(', ');node('p',t('Combined from: '+parts,'যেসব অংশ থেকে মিলিত: '+parts),s);}node('p',nextAction(r),s);node('p',t('Relevance: career-profile curriculum suggestion. Sources shown below only where available.','প্রাসঙ্গিকতা: career profile-এর শিক্ষাক্রমের পরামর্শ। source থাকলেই নিচে দেখানো হয়।'),s);for(const source of r.sources)link(source.id+' ('+source.kind+')',source.url,s);}
        link(t('Build my personalised plan','ব্যক্তিগত পরিকল্পনা দেখুন'),'#plan').className='button button-primary';if(career().support.assessment)link(t('Take or resume diagnostic','মূল্যায়ন দিন বা চালিয়ে যান'),'cpp.html#assessment');
    }
    function plan(){
        title('Your personalised learning plan','আপনার ব্যক্তিগত শেখার পরিকল্পনা');preferences();if(!career()){noCareer();return;}sectorPlanCard();
        node('p',t('Follow the list from top to bottom: what you need first comes first. The weeks are estimates based on the study hours you set above. Topics without a lesson yet are suggestions for studying on your own.','ওপর থেকে নিচে তালিকা অনুসরণ করুন: যা আগে দরকার তা আগে আছে। সপ্তাহগুলো ওপরে দেওয়া পড়ার ঘণ্টা থেকে করা অনুমান। যে বিষয়ের পাঠ এখনো নেই, সেগুলো নিজে পড়ার পরামর্শ।'));
        node('p',support(career())).className='journey-note';
        for(const r of CareerJourney.plan(profile,gapRows())){const s=headingSection(localized(r.name));node('p',stateName(r.evidence.state)+' · '+t(`Weeks ${r.startWeek}–${r.endWeek}`,`সপ্তাহ ${r.startWeek}–${r.endWeek}`)+(r.planningYear?' · '+t('Suggested university year ','প্রস্তাবিত বর্ষ ')+r.planningYear:''),s);node('p',r.resource?t('Available introductory lesson'+(r.resource.partial?' (partial coverage)':''),'প্রাথমিক পাঠ আছে'+(r.resource.partial?' (আংশিক বিষয়বস্তু)':'')):t('Suggested independent study/project; no SkillBridge lesson yet','নিজের পড়া বা project-এর পরামর্শ; SkillBridge পাঠ এখনো নেই'),s);node('p',nextAction(r),s);if(r.outsideTarget)node('p',t('Beyond your target timeframe; adjust scope or study availability.','লক্ষ্য সময়ের বাইরে; কাজের পরিধি বা সময় বদলান।'),s);if(r.resource){link(t('Open available introductory lesson','বিদ্যমান প্রাথমিক পাঠ খুলুন'),'cpp-lesson.html?skill='+r.resource.lessonId+'&topic='+r.resource.topicId,s).className='button button-secondary';}else node('p',t('Suggested activity: build a small example, document edge cases and explain trade-offs. No SkillBridge lesson is available for this skill yet.','পরামর্শ: ছোট example তৈরি, edge case লেখা ও trade-off ব্যাখ্যা। এই skill-এর SkillBridge পাঠ এখনো নেই।'),s);}
        link(t('Explore the complete Software Engineer learning tree','পূর্ণ সফটওয়্যার ইঞ্জিনিয়ারিং learning tree দেখুন'),'cpp-roadmap.html');node('span',' · ');link(t('University subjects and professional work','বিশ্ববিদ্যালয়ের বিষয় ও পেশার কাজ'),'#academic');
    }
    function academic(){title('Connect university learning to practice','বিশ্ববিদ্যালয়ের শেখা বাস্তব কাজে লাগান');const rows=[['Discrete mathematics → graphs and logic','discrete mathematics → graph ও যুক্তি','Model prerequisites as a directed graph.','prerequisite-কে directed graph হিসেবে আঁকুন।'],['Algorithms → efficiency','algorithm → দক্ষতা','Compare linear and binary search with their assumptions.','শর্তসহ linear ও binary search তুলনা করুন।'],['Databases → reliable data','database → নির্ভরযোগ্য data','Design a task schema and a duplicate constraint.','task schema ও duplicate আটকানোর constraint নকশা করুন।'],['Operating systems → process and resource management','operating system → process ও resource','Describe file lifetime and cleanup in a small tool.','ছোট tool-এ file-এর জীবনকাল ও cleanup বোঝান।'],['Networks → HTTP and services','network → HTTP ও service','Trace a request, response and failure.','request, response ও ব্যর্থতার ধাপ লিখুন।'],['Linear algebra → graphics and machine learning','linear algebra → graphics ও machine learning','Move a point with a vector transformation.','vector transformation দিয়ে point সরান।'],['Statistics → analysis and uncertainty','statistics → বিশ্লেষণ ও অনিশ্চয়তা','Explain why a small sample does not prove causation.','ছোট sample কেন কারণ প্রমাণ করে না ব্যাখ্যা করুন।'],['Software engineering → testing and collaboration','software engineering → testing ও সহযোগিতা','Write a change proposal with tests and a review checklist.','test ও review checklist-সহ পরিবর্তনের প্রস্তাব লিখুন।']];for(const [en,bn,task,taskBn] of rows){const s=headingSection(t(en,bn));node('p',t(task,taskBn),s);}node('p',t('General connections, not a claim about your university’s exact curriculum.','সাধারণ সম্পর্ক; আপনার বিশ্ববিদ্যালয়ের নির্দিষ্ট curriculum-এর দাবি নয়।'));}
    function impact(){ImpactPage.render(ui());}
    function guide(){
        title('Optional AI Career Guide','ঐচ্ছিক AI ক্যারিয়ার গাইড');node('p',t('Discuss a few careers. Suggestions are not aptitude scores or employment promises. Do not send personal information. Profiles remain available if AI cannot respond.','কয়েকটি ক্যারিয়ার নিয়ে আলোচনা করুন। পরামর্শ aptitude score বা চাকরির প্রতিশ্রুতি নয়। ব্যক্তিগত তথ্য দেবেন না। AI না চললেও profile দেখা যায়।'));
        const selected=[...new Set([...(profile.goal?[profile.goal]:[]),...profile.shortlist,'software-engineer'])].slice(0,3);node('p',t('Conversation context: ','কথোপকথনের বিষয়: ')+selected.map(id=>localized(CareerRegistry.profiles.find(c=>c.id===id).name)).join(', '));link(t('Change careers through your shortlist','shortlist থেকে ক্যারিয়ার বদলান'),'#explore');
        const messages=node('div');messages.className='guide-messages';messages.setAttribute('role','log');messages.setAttribute('aria-live','polite');
        for(const m of guideMessages){const card=node('article',undefined,messages);node('strong',m.role==='user'?t('You','আপনি'):t('Career Guide','ক্যারিয়ার গাইড'),card);CppTutorMarkdown.render(m.content,card);}
        const error=node('p',guideError);error.setAttribute('role','status');
        const form=node('form');form.id='career-guide-form';const label=node('label',t('Your question','আপনার প্রশ্ন'),form),input=node('textarea',undefined,label);input.maxLength=2000;input.rows=2;input.value=guideDraft;
        input.addEventListener('input',()=>{guideDraft=input.value;});const submit=node('button',guidePending?t('Thinking…','ভাবছি…'):t('Send','পাঠান'),form);submit.type='submit';submit.className='button button-primary';submit.disabled=guidePending;
        form.addEventListener('submit',async e=>{e.preventDefault();if(guidePending||!input.value.trim())return;guidePending=true;submit.disabled=true;submit.textContent=t('Thinking…','ভাবছি…');guideError='';
            const question=input.value.trim(),history=guideMessages.slice(-6).map(m=>({role:m.role,content:m.content.slice(0,1200)}));
            try{const response=await fetch('/api/career/guide',{method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(25000),body:JSON.stringify({version:1,language:lang,question,careerIds:selected,interests:profile.interests,history})});const json=await response.json();if(!response.ok||typeof json.guide?.reply!=='string')throw Error();guideMessages=[...guideMessages,{role:'user',content:question},{role:'assistant',content:json.guide.reply}].slice(-8);guideDraft='';try{if(guideStorageInvalid)throw Error();sessionStorage.setItem('skillbridge.careerGuide.v1',JSON.stringify(guideMessages));}catch{guideError=t('Reply shown, but conversation could not be saved in this tab.','উত্তর দেখানো হয়েছে, কিন্তু এই tab-এ কথোপকথন সংরক্ষণ হয়নি।');}}
            catch{guideError=t('The guide could not respond. The request limit, budget or provider may be unavailable. Please use the career profiles and try later.','গাইড উত্তর দিতে পারেনি। request limit, budget বা provider অনুপলব্ধ হতে পারে। profile দেখুন, পরে চেষ্টা করুন।');}
            finally{guidePending=false;if(location.hash==='#guide')render();}
        });
        button(t('Clear this guide conversation','গাইডের কথোপকথন মুছুন'),()=>{if(guidePending)return;sessionStorage.removeItem('skillbridge.careerGuide.v1');guideMessages=[];guideError='';guideStorageInvalid=false;render();});
    }
    function render(focus=false){
        root.replaceChildren();status.textContent='';document.documentElement.lang=lang;
        document.querySelectorAll('[data-language]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.language===lang)));
        if(typeof SkillBridgeNav!=='undefined')SkillBridgeNav.setLanguage(lang);
        try{profile=CareerJourney.read();const hash=location.hash.slice(1),c=CareerRegistry.profiles.find(c=>hash==='career='+c.id);if(c)detail(c);else{const routes={home,explore,compare,discover,guide,industry,gaps,plan,impact,academic};(Object.hasOwn(routes,hash)?routes[hash]:home)();}}
        catch{status.textContent=t('Saved preferences could not be validated. Existing records were preserved. Existing learning pages remain available.','সংরক্ষিত পছন্দ যাচাই হয়নি। আগের record অক্ষত আছে; আগের শেখার page ব্যবহার করা যাবে।');link(t('Existing learning roadmap','আগের শেখার roadmap'),'cpp-roadmap.html');}
        if(focus){document.querySelector('main').focus();window.scrollTo(0,0);}
    }
    document.querySelectorAll('[data-language]').forEach(b=>b.addEventListener('click',()=>{try{CppLessonEvidence.setLanguage(b.dataset.language);lang=b.dataset.language;render();document.querySelector(`[data-language="${lang}"]`).focus();}catch{status.textContent='Language preference could not be saved.';}}));
    try{const stored=sessionStorage.getItem('skillbridge.careerGuide.v1');if(stored){const messages=JSON.parse(stored);if(!Array.isArray(messages)||messages.length>8||messages.some(m=>!m||!['user','assistant'].includes(m.role)||typeof m.content!=='string'||m.content.length>6000))throw Error();guideMessages=messages;}}catch{guideStorageInvalid=true;guideError=t('Saved guide conversation could not be read; it was preserved.','গাইডের সংরক্ষিত কথোপকথন পড়া যায়নি; অক্ষত আছে।');}
    window.addEventListener('hashchange',()=>{ImpactPage.leave();render(true);});window.addEventListener('pageshow',()=>render());render();
    // Studying in another tab, or coming back to this one, updates the impact page and the live jobs at once.
    window.addEventListener('storage',e=>{if(location.hash==='#impact'&&(e.key===null||e.key.startsWith('skillbridge.')))render();});
    document.addEventListener('visibilitychange',()=>{if(!document.hidden&&(location.hash==='#impact'||location.hash==='#industry'))render();});
    // Reviewed job records used by the gaps, the plan and the jobs page. No AI request on page load.
    fetch('/data/industry-evidence.v1.json').then(r=>{if(!r.ok)throw Error();return r.json();}).then(data=>{if(data.version!==1)throw Error();records=IndustryEngine.ingest(data.records);if(['#industry','#gaps','#plan'].includes(location.hash))render();}).catch(()=>{industryError=t('The industry snapshot is unavailable. No demand data is inferred.','শিল্প-প্রমাণের snapshot অনুপলব্ধ। কোনো চাহিদার data ধরে নেওয়া হচ্ছে না।');if(['#industry','#gaps','#plan'].includes(location.hash))render();});
})();
