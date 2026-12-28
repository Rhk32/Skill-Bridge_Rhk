// "Ask AI Tutor" in the career sectors: same endpoint, answer shapes, limits and study filter as the
// Software Engineer lessons. This file only turns sector, module, lab and question IDs into context.
import {sector,sectorChecks,sectorName,labTask,moduleContext,pick} from './sector-content.mjs';
import {historySize,pastedPrompt} from './cpp-tutor-pages.mjs';

export const isSectorRequest=data=>!!data&&typeof data==='object'&&'sector' in data;
const NOT_KNOWN={en:'I do not know',bn:'আমি জানি না'};

export function resolveSectorTutor(data,policy,{invalid,keys}){
    if(!keys(data,['version','sector','module','lab','language','question','history','interaction'])||data.version!==2||!['en','bn'].includes(data.language))throw invalid();
    if(typeof data.question!=='string'||!data.question.trim()||data.question.length>policy.inputChars||historySize(data.history,policy)>policy.historyChars)throw invalid();
    const l=data.language,i=data.interaction,bank=sectorChecks(data.sector)?.questions||[];
    const s=sector(data.sector)||(i?.type==='check'&&bank.length?{intro:null,modules:[],labs:[]}:null);
    if(!s||![data.module,data.lab].every(x=>x===null||typeof x==='string'))throw invalid();
    const lab=data.lab===null?null:s.labs.find(x=>x.id===data.lab);
    const mod=data.module!==null?s.modules.find(m=>m.id===data.module):lab?s.modules.find(m=>m.labs.includes(lab.id)):null;
    if(data.lab!==null&&!lab||data.module!==null&&!mod)throw invalid();
    const context={sector:sectorName(data.sector,l),...(s.intro?{about:pick(s.intro,l)}:{}),language:l,...(s.rules?{legalRules:s.rules.map(r=>pick(r,l))}:{})};
    if(mod)context.module=moduleContext(mod,l);
    else context.modules=s.modules.map(m=>pick(m.title,l));
    const base={context,challenge:null,page:true,checkAnswers:[],sector:sectorName(data.sector,'en'),sectorId:data.sector,question:data.question,history:data.history.map(m=>({role:m.role,content:m.content}))};
    if(i===null){
        if(lab)context.lab=labTask(lab,l);
        return {...base,mode:lab?'lab':'sector',protectedTask:!!lab,pasted:bank.some(q=>[q.q].flat().some(text=>pastedPrompt(text,data.question)))};
    }
    if(!i||typeof i!=='object'||typeof i.followUp!=='boolean')throw invalid();
    if(i.type==='check'){
        const q=keys(i,['type','questionId','answer','followUp'])&&bank.find(q=>q.id===i.questionId);
        if(!q||!Number.isInteger(i.answer)||i.answer<-1||i.answer>=q.options.length||i.answer===q.answer)throw invalid();
        const both=f=>({en:f('en'),bn:f('bn')}),option=(n,x)=>n<0?NOT_KNOWN[x]:pick(q.options[n],x);
        const attempt={type:'check',unknown:i.answer<0,chosen:both(x=>option(i.answer,x)),correct:both(x=>option(q.answer,x)),explanation:both(x=>pick(q.why,x))};
        const about=s.modules.find(m=>m.id===q.module);
        delete context.modules;if(about)context.module={title:pick(about.title,l)};
        Object.assign(context,{question:pick(q.q,l),...(q.code?{code:q.code}:{}),options:q.options.map(o=>pick(o,l)),learnerAnswer:attempt.chosen[l],correctAnswer:attempt.correct[l],reviewedExplanation:attempt.explanation[l]});
        return {...base,mode:'attempt',protectedTask:false,attempt,followUp:i.followUp};
    }
    if(i.type!=='work'||!lab||!keys(i,['type','submission','followUp'])||typeof i.submission!=='string'||!i.submission.trim()||i.submission.length>6000)throw invalid();
    if(context.module)context.module={title:context.module.title};
    Object.assign(context,{exercise:labTask(lab,l),learnerWork:i.submission});
    return {...base,mode:'attempt',protectedTask:false,attempt:{type:'work',personal:false},followUp:i.followUp};
}
