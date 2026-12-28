// What makes the tutor more than a general AI: before it answers, it reads what SkillBridge's own lesson says about
// the question, with facts, an example and Bangla that were written and checked for the lessons. The learner is
// then shown which lesson goes on from there. Nothing is searched outside our own files, and no quiz is sent.
import {createRequire} from 'node:module';
import {existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {pick} from './sector-content.mjs';
const require=createRequire(import.meta.url);
const topics=require('../prototype/careers/cpp-topic-lessons.js').lessons,topicsBn=require('../prototype/careers/cpp-topic-lessons-bn.js').bn;
const SectorLessons=require('../prototype/careers/sector-lessons.js');

// Bangla words of a question and the term that the lessons use.
const SAME=[[/গড়|গড়/g,' mean '],[/মধ্যক|মধ্যমা/g,' median '],[/লুপ/g,' loop '],[/ফাংশন/g,' function '],[/পয়েন্টার|পয়েন্টার/g,' pointer '],[/অ্যারে/g,' array '],[/ডেটাবেজ|ডাটাবেজ/g,' database '],[/রিকার্শন|রিকারশন|রিকর্শন/g,' recursion '],[/ক্লাস/g,' class '],[/ফিশিং/g,' phishing ']];
const COMMON=new Set('the and for with what when where which why how does did are was were this that these those from into your you can use used using should would could not one two between difference different compare example examples short give explain mean means meaning teach tell show about please learn understand work works better than have has its it is an a of in to do i me my or be on code data write make get'.split(' '));
const words=text=>[...new Set((SAME.reduce((t,[from,to])=>t.replace(from,to),String(text)).toLowerCase().match(/[a-z][a-z0-9+#]*/g)||[]).map(w=>w.length>4&&/[^s]s$/.test(w)?w.slice(0,-1):w))];
const plural=s=>words(s).join(' ');
function library(sectorId){
    const own=[];
    const path=fileURLToPath(new URL(`../prototype/careers/sector-lessons/${sectorId}.js`,import.meta.url));
    if(/^[a-z-]+$/.test(sectorId||'')&&existsSync(path)){
        if(!SectorLessons.loaded[sectorId]){globalThis.SectorLessons=SectorLessons;require(path);}
        for(const l of Object.values(SectorLessons.loaded[sectorId]||{}).flat())own.push({title:l.title,own:true,text:x=>l.idea.map(i=>pick(i,x)).join('\n'),code:l.example?.code||'',note:x=>l.example?.note?pick(l.example.note,x):'',mistakes:x=>(l.mistakes||[]).map(m=>pick(m,x))});
    }
    for(const [id,l] of Object.entries(topics)){const bn=topicsBn[id];own.push({title:[l.title,bn?.title||l.title],own:false,text:x=>(x==='bn'&&bn?.blocks||l.blocks).map(b=>b.text).join('\n'),code:'',note:()=>'',mistakes:x=>(x==='bn'&&bn?.mistakes||l.mistakes||[])});}
    return own.map(l=>({...l,inTitle:new Set(words(l.title.join(' '))),inText:new Set(words([l.title.join(' '),l.text('en'),l.text('bn'),l.code].join(' ')))}));
}
const built=new Map();
// The lesson that fits the question, or null. It fits when it holds every special word of the question and one of
// them is in its title, or when it is the only place where two of them meet.
export function findNote(question,sectorId){
    if(!built.has(sectorId))built.set(sectorId,library(sectorId));
    const all=built.get(sectorId),raw=words(question);
    // "mean" is a statistics word only next to another one: "what does static mean" is not about averages.
    const asked=raw.filter(w=>!COMMON.has(w)||w==='mean'&&(raw.includes('median')||raw.includes('average')||/গড়|গড়/.test(question))).filter(w=>w.length>1);
    if(!asked.length||asked.length>12)return null;
    let best=null;
    for(const l of all){
        let score=0,held=0,title=0;
        for(const w of asked){const seen=all.filter(x=>x.inText.has(w)).length;if(!seen||!l.inText.has(w))continue;held++;const rare=Math.log(1+all.length/seen);score+=rare*(l.inTitle.has(w)?3:1);if(l.inTitle.has(w))title++;}
        if(!held||!(title&&held>=Math.ceil(asked.length*0.6)||held>=2&&held===asked.length))continue;
        if(l.own)score*=1.2;
        if(!best||score>best.score)best={lesson:l,score,strong:title>0||held>1};
    }
    return best;
}
const cut=(s,max)=>{if(s.length<=max)return s;const part=s.slice(0,max),end=Math.max(part.lastIndexOf('. '),part.lastIndexOf('।'),part.lastIndexOf('\n'));return end>max/2?part.slice(0,end+1):'';};
export function tutorNote(question,sectorId,language){
    const found=findNote(question,sectorId);if(!found)return null;
    const {lesson}=found,text=cut(lesson.text(language),language==='bn'?1100:1300),mistake=lesson.mistakes(language)[0];
    if(!text)return null;
    return {title:pick(lesson.title,language),strong:found.strong,
        material:JSON.stringify({lesson:pick(lesson.title,language),text,...(lesson.code&&lesson.code.length<=500?{example:lesson.code,...(lesson.note(language)?{note:lesson.note(language)}:{})}:{}),...(mistake?{commonMistake:mistake}:{})})};
}
