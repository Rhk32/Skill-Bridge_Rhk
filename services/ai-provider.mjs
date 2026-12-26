// One place that calls the AI. The main model is GroqCloud's gpt-oss-120b. If it is out of its free
// limit, down or too slow, the same request goes to the next free option, so learners still get help:
//   1. Groq      openai/gpt-oss-120b      GROQ_API_KEY
//   2. Gemini    gemini-3.5-flash-lite    GEMINI_API_KEY (optional backup, separate free limit)
//   3. Groq      openai/gpt-oss-20b       same Groq key, smaller model with its own listed limit
// Only failed calls move on. For a reply that failed our own checks the caller may ask once more with
// `second: true`, which starts at the backup, because the main model has just used its minute.
import {diagnosticFetch,tagAiFailure} from './ai-diagnostics.mjs';

const GROQ_URL='https://api.groq.com/openai/v1/chat/completions';
const GEMINI_URL='https://generativelanguage.googleapis.com/v1beta/openai/chat/completions';
const value=(env,key)=>env[key]?.trim()||'';

export function aiProviders(env=process.env){
    const groq=value(env,'GROQ_API_KEY'),gemini=value(env,'GEMINI_API_KEY'),list=[];
    const main=value(env,'GROQ_MODEL')||'openai/gpt-oss-120b',small=value(env,'GROQ_BACKUP_MODEL')||'openai/gpt-oss-20b';
    if(groq)list.push({id:'groq',account:'groq',url:GROQ_URL,key:groq,model:main});
    if(gemini)list.push({id:'gemini',account:'gemini',url:GEMINI_URL,key:gemini,model:value(env,'GEMINI_MODEL')||'gemini-3.5-flash-lite'});
    if(groq&&small!==main&&small!=='none')list.push({id:'groq-small',account:'groq',url:GROQ_URL,key:groq,model:small});
    return list;
}
export const aiConfigured=(env=process.env)=>aiProviders(env).length>0;

// After a 429 a provider is skipped until its limit should be open again (its own Retry-After, or 20 s).
const resting=new Map();
function rest(provider,response,now){
    const seconds=Number(response.headers?.get?.('retry-after'));
    resting.set(provider.id,now()+Math.min(Number.isFinite(seconds)&&seconds>0?seconds:20,3600)*1000);
}
// Seconds until the first provider may be asked again; 0 when one is open now.
export function limitWait(env=process.env,now=Date.now()){
    const waits=aiProviders(env).map(p=>(resting.get(p.id)||0)-now);
    return waits.length&&waits.every(ms=>ms>0)?Math.ceil(Math.min(...waits)/1000):0;
}
// `request` is a Chat Completions body without `model`. Resolves to the first OK response. If every
// provider fails, resolves to the last HTTP error response or throws the last network/timeout error.
export async function chatCompletion(request,{env=process.env,timeoutMs=20000,now=Date.now,second=false}={}){
    const every=aiProviders(env),all=second&&every.length>1?[...every.slice(1),every[0]]:every;
    if(!all.length)throw tagAiFailure(Object.assign(new Error('AI unavailable.'),{statusCode:503}),'missing_api_key');
    const awake=all.filter(p=>!(resting.get(p.id)>now()));
    const queue=awake.length?awake:all;
    const deadline=now()+timeoutMs,refused=new Set();
    let last=null;
    for(const [index,provider] of queue.entries()){
        if(refused.has(provider.account))continue;
        const left=deadline-now();
        if(index&&left<Math.min(1500,timeoutMs*0.2))break;
        // Leave time for a backup when there is one.
        const wait=index===0&&queue.length>1?Math.ceil(left*0.6):Math.max(1,left);
        try{
            const response=await diagnosticFetch(provider.url,{method:'POST',headers:{'Content-Type':'application/json',Authorization:`Bearer ${provider.key}`},signal:AbortSignal.timeout(wait),body:JSON.stringify({model:provider.model,...request})});
            if(response.ok){
                // Provider name only: never the question, the reply or a key.
                if(provider!==every[0])console.log(JSON.stringify({event:'ai_backup_used',provider:provider.id}));
                return response;
            }
            if(response.status===429)rest(provider,response,now);
            if([401,403].includes(response.status))refused.add(provider.account);
            last={response};
        }catch(error){last={error};}
    }
    if(last.response)return last.response;
    throw last.error;
}
