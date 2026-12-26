// Keeps one tutor request inside the free plan. Groq counts the question and the longest allowed reply
// together, 8,000 tokens a minute for this model, and refuses anything larger, however quiet the minute is.
// A long Bangla conversation used to pass that size, so its follow-up questions could never be answered.
const LIMIT=7600,FORMAT=250;
// Measured on 23 Dec 2026: about 4 English letters or 2 Bangla letters a token. Slightly high on purpose.
export const estimateTokens=text=>{const bangla=(text.match(/[\u0980-\u09FF]/g)||[]).length;return Math.ceil(bangla*0.5+(text.length-bangla)*0.26);};
const size=messages=>messages.reduce((n,m)=>n+estimateTokens(m.content)+6,FORMAT);
const shorten=(text,max)=>text.length<=max?text:text.slice(0,max).replace(/\s+\S*$/,'')+' […]';

// before + history + after are the messages in order. Older turns are shortened first, then dropped in
// pairs, oldest first. Only then may the reply become shorter.
export function fitRequest({before,history,after,outputTokens}){
    const fixed=size([...before,...after]);
    let kept=history,room=LIMIT-outputTokens-fixed;
    const fits=()=>size(kept)-FORMAT<=room;
    if(!fits())kept=kept.map((m,i)=>({...m,content:shorten(m.content,i>=kept.length-2?1800:500)}));
    while(kept.length>2&&!fits())kept=kept.slice(2);
    if(kept.length&&!fits())kept=kept.map(m=>({...m,content:shorten(m.content,700)}));
    const messages=[...before,...kept,...after];
    return {messages,outputTokens:Math.max(Math.min(outputTokens,1800),Math.min(outputTokens,LIMIT-size(messages)))};
}
