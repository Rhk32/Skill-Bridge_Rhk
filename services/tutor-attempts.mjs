// "Explain my mistake": the learner already answered, so the tutor may show the right form.
// Quiz questions, options and explanations are looked up here by ID; the browser sends only which
// question and which wrong option. Progress lives in the browser, so the server cannot prove that an
// attempt happened, but the page shows the same explanation right after submitting.
import {createRequire} from 'node:module';
import {lessonFor,localized,historySize} from './cpp-tutor-pages.mjs';
const require=createRequire(import.meta.url);
const topicsBn=require('../prototype/careers/cpp-topic-lessons-bn.js').bn;
const activities=require('../prototype/careers/cpp-lesson-activities.js');
const bank=require('../prototype/careers/cpp-adaptive-bank.js').items;
const CORE=['cpp_basics','dsa','debugging','git'];
// Practice about the learner's own experience: nothing may be made up for them.
export const PERSONAL=['career_hr','career_portfolio'];
const index=(value,length)=>Number.isInteger(value)&&value>=0&&value<length;
const short=(value,max)=>typeof value==='string'&&!!value.trim()&&value.length<=max;

export const isAttempt=data=>!!data&&typeof data==='object'&&['check','work'].includes(data.interaction?.type);

function checkQuestion(lessonId,i){
    const en=lessonFor(lessonId)?.questions[i];if(!en)return null;
    const bn={...en,...(topicsBn[lessonId]?.questions[i]||activities[lessonId]?.bn?.legacy?.[i]||{})};
    return {en:{prompt:en.prompt,options:en.options,explanation:en.explanation},bn:{prompt:bn.prompt,options:bn.options,explanation:bn.explanation},answer:en.answer};
}
function skillsQuestion(lessonId,id){
    const q=bank.find(q=>q.id===id&&q.competencyId===lessonId);if(!q)return null;
    const side=l=>({prompt:q[l].question,options:q[l].options,explanation:q[l].explanation});
    return {en:side('en'),bn:side('bn'),answer:q.correctIndex,code:q.code};
}
export function resolveAttempt(data,policy,{invalid,keys}){
    const i=data.interaction,l=data.language;
    if(!keys(data,['version','lessonId','activityId','language','question','history','interaction'])||data.version!==2||!['en','bn'].includes(l)||!lessonFor(data.lessonId)||typeof i.followUp!=='boolean')throw invalid();
    if(!short(data.question,policy.inputChars)||historySize(data.history,policy)>policy.historyChars)throw invalid();
    const lesson=localized(data.lessonId,l);
    const context={career:'Software Engineer',lessonId:data.lessonId,activityId:data.activityId,activityType:'attempt',lesson:lesson.title,language:l};
    let attempt;
    if(i.type==='check'){
        const skills=data.activityId==='skills-check';
        if(!keys(i,skills?['type','questionId','answer','followUp']:['type','question','answer','followUp'])||!skills&&data.activityId!=='knowledge-check')throw invalid();
        const q=skills?skillsQuestion(data.lessonId,i.questionId):Number.isInteger(i.question)?checkQuestion(data.lessonId,i.question):null;
        if(!q||!index(i.answer,q.en.options.length)||i.answer===q.answer)throw invalid();
        const pick=(side,n)=>q[side].options[n]??q.en.options[n],both=f=>({en:f('en'),bn:f('bn')});
        attempt={type:'check',chosen:both(s=>pick(s,i.answer)),correct:both(s=>pick(s,q.answer)),explanation:both(s=>q[s].explanation)};
        Object.assign(context,{question:q[l].prompt,...(q.code?{code:q.code}:{}),options:q[l].options,learnerAnswer:attempt.chosen[l],correctAnswer:attempt.correct[l],reviewedExplanation:attempt.explanation[l]});
    }else{
        const generated=data.activityId==='ai-practice';
        if(!keys(i,generated?['type','exercise','submission','followUp']:['type','submission','followUp'])||!generated&&data.activityId!=='practice'||!short(i.submission,6000))throw invalid();
        if(generated&&(!CORE.includes(data.lessonId)||!keys(i.exercise,['title','detail'])||!short(i.exercise.title,200)||!short(i.exercise.detail,1200)))throw invalid();
        attempt={type:'work',personal:PERSONAL.includes(data.lessonId)};
        context.exercise=generated?{title:i.exercise.title,detail:i.exercise.detail}:lesson.exercise;
        // The lesson's own code, so that corrections use its real table, column and function names.
        // Not for personal tasks: the AI handed the lesson's sample story to the learner as their own.
        if(!generated&&!attempt.personal)context.lessonCode=lesson.sections.map(b=>b.code).filter(Boolean).join('\n\n').slice(0,2500);
        context.learnerWork=i.submission;
    }
    return {context,challenge:null,page:true,mode:'attempt',protectedTask:false,checkAnswers:[],attempt,followUp:i.followUp,question:data.question,history:data.history.map(m=>({role:m.role,content:m.content}))};
}
