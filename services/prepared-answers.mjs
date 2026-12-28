// Answers that were written and tested before anybody asks. In the live test of 28 Dec 2026 the AI still got one fact
// wrong in most answers about the very questions that every beginner asks ("What is recursion?"). So those questions have
// a first answer and a deeper one here, in English and Bangla. They come at once, cost none of the free AI limit, and
// scripts/test-prepared-answers.cjs runs every code example in them. When the question is a little different, the AI
// answers and gets the same text as its facts.
import data from './answers/data.mjs';
import programming from './answers/programming.mjs';
import web from './answers/web.mjs';
import security from './answers/security.mjs';
import systems from './answers/systems.mjs';
import work from './answers/work.mjs';
import more from './answers/more.mjs';
import checked from './answers/checked.mjs';
import {readMarked,readQuestionAnswer,preparedEnd} from './tutor-format.mjs';
import {codeLanguage} from './sector-content.mjs';

export const topics=[...programming,...data,...web,...security,...systems,...work,...more,...checked];

// Bangla spellings of the terms, and the words around a term that do not change what is asked.
const SAME=[[/পাসওয়ার্ড/g,' password '],[/ভিজিটর|দর্শক/g,' visitor '],[/ট্রাফিক/g,' traffic '],[/কনভার্সন রেট/g,' conversion rate '],[/কোরিলেশন/g,' correlation '],[/সাবনেট মাস্ক/g,' subnet mask '],[/সাবনেট/g,' subnet '],[/গড়/g,' mean '],[/মধ্যক|মধ্যমা/g,' median '],[/লুপ/g,' loop '],[/ফাংশন/g,' function '],[/পয়েন্টার/g,' pointer '],[/রেফারেন্স/g,' reference '],[/রিকার্শন|রিকারশন|রিকর্শন/g,' recursion '],[/ক্লাস/g,' class '],[/অবজেক্ট/g,' object '],[/ফিশিং/g,' phishing '],[/স্ট্যাক/g,' stack '],[/কিউ(?![\u0980-\u09FF])/g,' queue '],[/এনক্রিপশন/g,' encryption '],[/হ্যাশিং/g,' hashing '],[/ইনডেক্স/g,' index '],[/ওভারফিটিং/g,' overfitting '],[/স্মার্ট কন্ট্রাক্ট/g,' smart contract '],[/ডকার/g,' docker '],[/এপিআই/g,' api '],[/প্রচুরক|একই মান বারবার|একই মান বার বার/g,' mode '],[/ক্যাশিং|ক্যাশ/g,' caching '],[/রাউটার/g,' router '],[/সুইচ/g,' switch '],[/থ্রেড/g,' thread '],[/প্রসেস/g,' process '],[/ডেটা|ডাটা/g,' data '],[/ডেটাবেজ|ডাটাবেজ|ডেটাবেস|ডাটাবেস/g,' database ']];
const words=s=>new Set(s.split(/\s+/));
const FILL=words('the a an is are was do does did what whats which when where why how who and or vs versus between of in on to for with from into difference differences different differ compare comparison explain describe define definition meaning mean? tell me give show please can could you i we use used using should would work works it its them they one two short simple simply small quick example examples words term about basically exactly actually really understand want know need have has be concept idea beginner beginners detail details ki kake bole keno kivabe kibhabe kokhon konta kon bujhiye bolo bolun dao din ektu amake sohoj sohojbhabe bhasay er ar o moddhe parthokko partokko udahoron shoho mane kaj kore kora hoy lage bangla banglay');
const FILL_BN=words('কী কি কাকে বলে বলা মানে বোঝায় বুঝায় বুঝিয়ে বুঝান বোঝান দিন দাও বলুন বলো আর ও এবং এর র ের ে তে কে টি টা টির টার এ এই একটি একটা একটু ছোট সহজ সহজে ভাষায় ভাবে সহজভাবে করে মধ্যে মাঝে পার্থক্য পার্থক্যটা তফাত তফাৎ কখন কোনটি কোনটা কোন কেন কীভাবে কিভাবে কোথায় কাজ করব করবো করা করি হয় হয়ে লাগে দরকার ব্যবহার উদাহরণ উদাহরণসহ সহ দিয়ে আমাকে আমি হলো হল জিনিসটা বিষয়টি বিষয়টা সম্পর্কে জানতে চাই নিয়ে বাংলায় আসলে');
const nfc=s=>String(s).normalize('NFC');
const SAME_NFC=SAME.map(([from,to])=>[new RegExp(nfc(from.source),from.flags),to]),BN=new Set([...FILL_BN].map(nfc));
// The terms of a question, or null when it holds a word that asks for something more.
function terms(question,known){
    if(question.length>160||/[;{}`\n]/.test(question.trim()))return null;
    const text=SAME_NFC.reduce((t,[from,to])=>t.replace(from,to),nfc(question)).toLowerCase().replace(/c\+\+/g,' cpp ').replace(/one[- ]to[- ]many/g,' ').replace(/\bwhat (?:does|do) (.+?) mean\b/,' $1 ');
    const left=[];
    for(const w of text.match(/[a-z][a-z0-9]*|[\u0980-\u09FF]+|\d+/g)||[]){
        if(known.has(w)){left.push(w);continue;}
        const single=w.length>3&&/[^s]s$/.test(w)?w.slice(0,-1):w;
        if(known.has(single))left.push(single);
        else if(!FILL.has(w)&&!BN.has(w)&&w!=='s')return null;
    }
    return [...new Set(left)];
}
const LANGUAGES={cpp:'C++',javascript:'JavaScript',js:'JavaScript',python:'Python',java:'Java',kotlin:'Kotlin',go:'Go',php:'PHP',rust:'Rust',typescript:'TypeScript'};
const ready=topics.map(t=>{const asks=t.ask.map(a=>new Set(a.split(' '))),around=new Set((t.around||'').split(' ').filter(Boolean));return {...t,asks,around,known:new Set([...asks.flatMap(a=>[...a]),...around,...(t.code?Object.keys(LANGUAGES):[])])};});
function find(question){
    for(const t of ready){
        const found=terms(question,t.known);if(!found)continue;
        const languages=found.filter(w=>LANGUAGES[w]&&t.code),own=found.filter(w=>!languages.includes(w));
        const wanted=languages.length?LANGUAGES[languages[0]]:null;
        if(languages.length>1||wanted&&!t.code[wanted])continue;
        // "mean" alone is also an everyday word, so every ask must match completely, plus words that only name the field.
        if(t.asks.some(a=>[...a].every(w=>own.includes(w))&&own.every(w=>a.has(w)||t.around.has(w))))return {topic:t,wanted};
    }
    return null;
}
function render(topic,which,language,{wanted,sectorId}={}){
    const usual=sectorId?codeLanguage(sectorId):'C++',codes=topic.code||{};
    const name=wanted||Object.keys(codes).find(n=>usual.startsWith(n))||Object.keys(codes)[0];
    const text=topic[language][which].replace('{{code}}',()=>codes[name]?.[which]||codes[name]||'');
    return readQuestionAnswer(readMarked(text.trim()),false,/^@@kind compare/.test(text.trim())).reply(language);
}
export const prepared=(id,which,language,options)=>render(ready.find(t=>t.id===id),which,language,options);

const DEEPER=/^(?:Explain your last answer in more depth, step by step, with a harder example\.|আগের উত্তরটি আরও গভীরভাবে, ধাপে ধাপে বুঝিয়ে দিন। আগের চেয়ে একটু কঠিন একটি উদাহরণ দিন।)$/;
const DEEPER_NFC=new RegExp(nfc(DEEPER.source)),start=s=>nfc(s).replace(/\s+/g,' ').trim().slice(0,120);
// The prepared text for this turn, or null when the AI should answer.
export function preparedAnswer({question,history,sectorId},language){
    const last=history.at(-1),before=history.at(-2);
    if(DEEPER_NFC.test(nfc(question.trim()))){
        const hit=last?.role==='assistant'&&find(before?.content||'');
        return hit&&start(render(hit.topic,'first',language,{...hit,sectorId}))===start(last.content)?render(hit.topic,'deep',language,{...hit,sectorId})+'\n\n'+preparedEnd(language):null;
    }
    const hit=find(question);if(!hit)return null;
    const text=render(hit.topic,'first',language,{...hit,sectorId});
    // Asked again in the same conversation, the learner needs another explanation, not the same one.
    return history.some(m=>m.role==='assistant'&&start(m.content)===start(text))?null:text+'\n\n'+preparedEnd(language);
}
// The same checked facts for the AI: for a follow-up, and for a question that says a little more.
export function preparedNote({question,history,sectorId},language){
    const has=t=>{const w=new Set((SAME_NFC.reduce((x,[from,to])=>x.replace(from,to),nfc(question)).toLowerCase().match(/[a-z][a-z0-9]*/g)||[]).map(x=>t.known.has(x)?x:x.replace(/s$/,'')));return t.asks.some(a=>[...a].every(x=>w.has(x)));};
    const first=history.find(m=>m.role==='user'),hit=find(question)||first&&find(first.content)||(t=>t&&{topic:t})(ready.filter(has).sort((a,b)=>Math.max(...b.asks.map(s=>s.size))-Math.max(...a.asks.map(s=>s.size)))[0]);
    if(!hit)return null;
    const text=render(hit.topic,'first',language,{...hit,sectorId}).replace(/```[\s\S]*?```\n*/g,'').replace(/^\|?[ -|]*---.*\n/gm,''),max=language==='bn'?1300:1500;
    return text.length<=max?text:text.slice(0,max).replace(/[^\n]*$/,'').trim();
}
