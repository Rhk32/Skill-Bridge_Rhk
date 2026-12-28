// Career sectors on the server: the AI tutor and the code review look up the module, lab or skills-check
// question here by ID. The browser sends only IDs and the learner's own words, and a lab's solution is
// never put into anything that is sent to the AI.
import {createRequire} from 'node:module';
import {existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url);
const {SECTORS,SkillSectors}=require('../prototype/careers/sectors.js');
const file=(folder,id)=>fileURLToPath(new URL(`../prototype/careers/${folder}/${id}.js`,import.meta.url));
const known=id=>typeof id==='string'&&SECTORS.some(s=>s.id===id&&!s.page);

export function sector(id){
    if(!known(id))return null;
    if(!SkillSectors.loaded[id]){globalThis.SkillSectors=SkillSectors;require(file('sectors',id));}
    return SkillSectors.loaded[id]||null;
}
// Every career in the list may have a skills check, also Software Engineer, which has its own lessons instead of modules here.
const listed=id=>typeof id==='string'&&SECTORS.some(s=>s.id===id);
// The skills-check questions of a sector, read with the same loader as the page. Null when there are none.
const checker=fileURLToPath(new URL('../prototype/sector-plan-core.js',import.meta.url));
export function sectorChecks(id){
    if(!listed(id)||!existsSync(checker)||!existsSync(file('sector-checks',id)))return null;
    const {SectorChecks}=require(checker);
    if(!SectorChecks.loaded[id]){globalThis.SectorChecks=SectorChecks;require(file('sector-checks',id));}
    return SectorChecks.loaded[id]||null;
}
export const pick=(pair,language)=>typeof pair==='string'?pair:pair[language==='bn'?1:0];
export const sectorName=(id,language)=>pick(SECTORS.find(s=>s.id===id).name,language);

const LAB_TYPE={code:'JavaScript function, checked by running tests',web:'HTML and CSS page',sql:'SQL (SQLite)',terminal:'commands in a small practice terminal inside the page; it supports only a few commands',request:'raw HTTP requests to a practice server inside the page',triage:'choosing the right label for every row',studio:'setting controls and seeing the result'};
// What the learner is asked to do. Solutions, answers and check functions are left out on purpose.
export function labTask(lab,language){
    const p=x=>pick(x,language);
    return {
        title:p(lab.title),kind:LAB_TYPE[lab.type]||lab.type,goal:p(lab.goal),idea:p(lab.learn),
        tasks:lab.type==='code'?lab.tests.map(x=>`${lab.fn}(${x.args.map(a=>JSON.stringify(a)).join(', ')}) must return ${JSON.stringify(x.want)}`.slice(0,400))
            :lab.type==='triage'?[`Labels: ${lab.labels.map(l=>p(l.text)).join(' / ')}`]
            :lab.tasks.map(t=>p(t.text)),
        ...(['code','web','sql'].includes(lab.type)&&typeof lab.starter==='string'?{starter:lab.starter.slice(0,1500)}:{}),
        ...(lab.type==='sql'&&typeof lab.seed==='string'?{tables:(lab.seed.match(/create\s+table[\s\S]*?\)\s*;/gi)||[]).join('\n').slice(0,1500)}:{}),
        ...(lab.type==='studio'?{controls:lab.controls.map(c=>p(c.label))}:{})
    };
}
export function moduleContext(m,language){
    const p=x=>pick(x,language);
    return {title:p(m.title),level:pick(SkillSectors.LEVELS[m.level-1],language),why:p(m.why),ideas:m.concepts.map(c=>({name:p(c.name),text:p(c.text)})),plan:m.plan.map(s=>p(s.text)),build:p(m.build),doneWhen:m.done.map(p)};
}
// The language a career's own lessons and labs use, so that the tutor's examples look like them. On 28 Dec 2026
// the live tutor explained recursion to a backend learner in C++.
const CODE={'ai-ml':'Python','llm-engineering':'Python','data-science':'Python or SQL','data-engineering':'Python or SQL',database:'SQL',mobile:'Kotlin',embedded:'C++',game:'GDScript (Godot)',blockchain:'Solidity for contracts, otherwise JavaScript',
    cloud:'shell commands or YAML',networking:'shell commands',cybersecurity:'shell commands or Python','soc-forensics':'shell commands or Python'};
const NO_CODE=['ui-ux','graphic-design','video-editing','digital-marketing','product'];
export const codeLanguage=id=>NO_CODE.includes(id)?'none; use a real case from this job with its numbers or a before and after':CODE[id]||'JavaScript';
