// Every number a learner reads should be right. A language model guesses sums: on 28 Dec 2026 the live tutor
// said that the mean of 1, 2, 3 and 100 is 25.5 (it is 26.5). So the server does the arithmetic:
//   fillSums   the AI writes [[= mean(1, 2, 3, 100)]] and the learner sees 26.5
//   checkSums  sums and averages the AI still wrote itself are calculated again, and a wrong result is replaced
// No eval: a small parser that knows only numbers, + - * / % ^, brackets and the functions below.
const sum=v=>v.reduce((a,b)=>a+b,0),mean=v=>sum(v)/v.length;
const median=v=>{const s=[...v].sort((a,b)=>a-b),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2;};
const spread=(v,n)=>Math.sqrt(sum(v.map(x=>(x-mean(v))**2))/n);
const one=f=>v=>v.length===1?f(v[0]):NaN;
const FUNCTIONS={
    sum,mean,median,average:mean,avg:mean,min:v=>Math.min(...v),max:v=>Math.max(...v),count:v=>v.length,
    pstdev:v=>spread(v,v.length),stdev:v=>spread(v,v.length-1),
    sqrt:one(Math.sqrt),abs:one(Math.abs),floor:one(Math.floor),ceil:one(Math.ceil),log2:one(Math.log2),log10:one(Math.log10),
    round:v=>v.length===1?Math.round(v[0]):v.length===2&&v[1]>=0&&v[1]<=6?Number(v[0].toFixed(v[1])):NaN
};
const plain=s=>s.replace(/[\u00A0\u2009\u202F]/g,' ').replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d)).replace(/[−–‑]/g,'-').replace(/[×·]/g,'*').replace(/÷/g,'/').replace(/\*\*/g,'^');
// The value of an expression, or null when it is anything else than plain arithmetic.
export function calculate(source){
    const text=plain(String(source));
    if(text.length>300)return null;
    const tokens=text.match(/\d+(?:\.\d+)?|[a-z][a-z0-9]*|[-+*/%^(),]|\S/gi)||[];
    let at=0,depth=0;
    const take=t=>tokens[at]===t&&(at++,true),fail=()=>{throw new Error('not arithmetic');};
    const atom=()=>{
        if(++depth>200)fail();
        const t=tokens[at++];
        if(t==='('){const v=add();return take(')')?v:fail();}
        if(t==='-')return -power();
        if(/^\d/.test(t||''))return Number(t);
        const f=Object.hasOwn(FUNCTIONS,(t||'').toLowerCase())?FUNCTIONS[t.toLowerCase()]:fail();
        if(!take('('))fail();
        const list=[];do list.push(add());while(take(','));
        return take(')')?f(list):fail();
    };
    const power=()=>{const base=atom();return take('^')?base**power():base;};
    const multiply=()=>{let v=power();for(;;){if(take('*'))v*=power();else if(take('/'))v/=power();else if(take('%'))v%=power();else return v;}};
    const add=()=>{let v=multiply();for(;;){if(take('+'))v+=multiply();else if(take('-'))v-=multiply();else return v;}};
    try{const v=add();return at===tokens.length&&Number.isFinite(v)?v:null;}catch{return null;}
}
const show=v=>String(Number(Math.abs(v)>=1?v.toFixed(2):v.toPrecision(3)));
// `bad` is true when a marker could not be calculated; the learner then sees the sum itself, never the marker.
// The AI likes to write one result twice: [[= 1 * 1]] = [[= 1]], or [[= 121/4]] ≈ 30.25. It becomes "1 * 1 = 1", or
// only the result when the sum already stands in front of it.
const TWICE=/\[\[=([^\[\]]{1,300})\]\]((?:[ \t]*[=≈][ \t]*(?:\[\[=[^\[\]]{1,300}\]\]|\d[\d,]*(?:\.\d+)?(?![\d.,]*\d|[ \t]*[-+*/×÷^%(])))+)/g;
const oneResult=text=>text.replace(TWICE,(all,first,rest,at)=>{
    const value=calculate(first);if(value===null)return all;
    const others=rest.split(/[=≈]/).length>1?[...rest.matchAll(/\[\[=([^\[\]]+)\]\]|(\d[\d,]*(?:\.\d+)?)/g)].map(m=>calculate(m[1]??m[2].replace(/,/g,''))):[];
    if(!others.every(v=>v!==null&&show(v)===show(value)))return all;
    const last=/(\d[\d,]*(?:\.\d+)?)$/.exec(rest)?.[1]||`[[= ${first.trim()}]]`,known=/[=≈:][ \t]*$/.test(text.slice(0,at))&&/[=≈][ \t]*$/.test(text.slice(0,at));
    return !known&&/[-+*/^%]/.test(first)&&!/[a-z]/i.test(first)&&first.length<=60?`${first.trim()} ${/≈/.test(rest)?'≈':'='} ${last}`:last;
});
export function fillSums(source){
    const text=oneResult(source);let bad=false;
    // The end of a marker is found by counting brackets: a list such as [[= [1,2,3]]] was shown raw on 28 Dec 2026.
    let out='',at=0,code=false;
    for(let i;(i=text.indexOf('[[=',at))>=0;){
        const before=text.slice(at,i);out+=before;code=(before.split('```').length%2===0)!==code;
        let depth=0,end=-1;
        for(let k=i;k<text.length&&k<i+400;k++){if(text[k]==='[')depth++;else if(text[k]===']'&&--depth===0){end=k+1;break;}}
        if(end<0){bad=true;at=i+3;continue;}
        const inner=text.slice(i+3,end-2).trim(),v=calculate(inner),bare=inner.replace(/`/g,'');
        if(v===null)bad=true;
        out+=v===null?(code||/^[[{"']/.test(bare)?bare:'`'+bare+'`'):show(v);at=end;
    }
    return {text:out+text.slice(at),get bad(){return bad;}};
}

const NUM='\\d+(?:\\.\\d+)?',BN='০-৯';
const near=(said,right,rough)=>{const places=(said.split('.')[1]||'').length;return Math.abs(Number(said)-right)<=Math.max(1.001*10**-places*(places?1:0.5),rough?Math.abs(right)*0.01:0,1e-9);};
// Lines where a "wrong" result is the point: overflow, text joining, binary, clocks, or a mistake that is being shown.
const SPECIAL=/overflow|wrap|\bmod(?:ulo|ulus)?\b|uint|\bbyte|binary|\bhex|0b|0x|concat|string|clock|wrong|incorrect|mistake|\bnot\b|instead|ওভারফ্লো|বাইনারি|ভুল|নয়|নয়/i;
// The list a sentence talks about is no longer the list above it.
const CHANGED=/without|remov|drop|exclud|ignor|\bif\b|instead|becom|chang|\badd|replac|\bnew\b|group|weight|বাদ|ছাড়া|ছাড়া|বদল|যোগ কর|নতুন/i;
const STAT={mean:mean,average:mean,avg:mean,'গড়':mean,'গড়':mean,median,'মধ্যক':median,'মধ্যমা':median};
const WORD='(mean|average|avg|গড়|গড়|median|মধ্যক|মধ্যমা)',GAP='[\\s*_`]*(?:=|≈|~|:|is|of|হলো|হবে|হয়|হয়)?[\\s*_`]*(?:about|roughly|around|approximately|প্রায়|প্রায়|≈|~)?[\\s*_`$৳]*';
function readList(raw){
    const tokens=raw.split(/\s*(?:[,;]|\band\b|আর|ও|এবং)\s*/).filter(Boolean),spaced=/[,;]\s/.test(raw);
    // "1,200,300" may be one number or three, so nothing is claimed about it.
    if(!spaced&&tokens.slice(1).every(t=>/^\d{3}$/.test(t)))return null;
    const values=tokens.map(t=>Number(t.replace(/[^\d.]/g,'')));
    return values.length>2&&values.every(Number.isFinite)?values:null;
}
// "106/4 = [[= 106/4]] = 26.5" gives the learner the same result twice.
const twice=text=>text.replace(new RegExp(`([=≈]\\s*)(${NUM})(?:[ \\t]*[=≈][ \\t]*\\2)+(?![\\d.]*\\d|,\\d|[ \\t]*[-+*/×÷^%])`,'g'),'$1$2');
// "346666.67 ≈ 346 667" is one result, exact and then rounded with a space; "`3 * 2 = 6` = 6" says it behind the code mark.
const ROUNDED=new RegExp(`(${NUM})[ \\t]*[=≈][ \\t]*(\\d{1,3}(?:[ ,\\u00A0\\u2009\\u202F]\\d{3})+)(?![\\d.,]*\\d)`,'g');
const BEHIND=new RegExp(`([=≈][ \\t]*(${NUM})[ \\t]*\`)[ \\t]*[=≈][ \\t]*\\2(?![\\d.]*\\d|,\\d|[ \\t]*[-+*/×÷^%])`,'g');
export const onceEach=text=>twice(text).replace(ROUNDED,(all,exact,rounded)=>Math.round(Number(exact))===Number(rounded.replace(/\D/g,''))?exact:all).replace(BEHIND,'$1');
// Returns the text with wrong results replaced, and what was wrong. `known` is what the learner or the lesson
// wrote: a sum quoted from there is left alone.
export function checkSums(text,known=''){
    let claimed=false;const wrong=[],fixes=[],source=plain(known).replace(/\s/g,'');
    // Same length as the text, so that positions stay true.
    const s=text.replace(/[\u00A0\u2009\u202F]/g,' ').replace(new RegExp(`[${BN}]`,'g'),d=>'০১২৩৪৫৬৭৮৯'.indexOf(d)).replace(/[−–‑]/g,'-');
    const lineAt=i=>s.slice(s.lastIndexOf('\n',i-1)+1,(s.indexOf('\n',i)+1||s.length+1)-1);
    const fix=(start,said,right,what)=>{if(fixes.some(f=>f.start===start))return;fixes.push({start,end:start+said.length,right:show(right)});wrong.push({said,right:show(right),what});};
    const equation=new RegExp(`(?<![\\d.,\\w)\\]])((?:-(?=\\d))?${NUM}(?:\\s*(?:\\*\\*|[-+*/×÷·%^])\\s*${NUM})+)\\s*(=|≈)\\s*(-?${NUM})(?![\\d.]*\\d|,\\d|\\s*[-+*/×÷·^(]\\s*[\\d(]|\\s*(?:[kKmMbB]\\b|million|thousand|হাজার|লাখ|কোটি))(\\s*(?:%|percent|শতাংশ))?`,'g');
    for(const m of s.matchAll(equation)){
        const before=s.slice(Math.max(0,m.index-3),m.index),line=lineAt(m.index),right=calculate(m[1]);
        // Part of a longer sum such as "x + 3 * 2 = 10": the beginning is unknown.
        if(right===null||SPECIAL.test(line)||/[-+*/×÷·%^x][ ]*$/.test(before)&&!/(?:^|\n)[ ]*[-*+] $/.test(s.slice(Math.max(0,m.index-6),m.index)))continue;
        const numbers=m[1].match(new RegExp(NUM,'g'));
        if(numbers.every(n=>/^[01]+$/.test(n))||numbers.some(n=>Number(n)>=2147483647)||source.includes(plain(m[0]).replace(/\s/g,'')))continue;
        const ok=[right,...(m[1].includes('/')||m[1].includes('÷')?[Math.trunc(right)]:[]),...(m[4]?[right*100]:[])];
        // 1.3 / 270 = 4.8 mA: a thousand times more or less is a change of unit.
        ok.push(...[1e3,1e6,1e-3,1e-6].map(k=>right*k));
        if(!ok.some(v=>near(m[3],v,m[2]==='≈')))fix(m.index+m[0].length-(m[4]||'').length-m[3].length,m[3],m[4]&&Math.abs(right)<=1&&/[/÷]/.test(m[1])?right*100:right,m[1].trim());
    }
    const item=`[$৳]?${NUM}[kK]?`,list=new RegExp(`(?<![\\d.\\w])${item}(?:\\s*[,;]\\s*(?:and\\s+|আর\\s+)?${item}|\\s+(?:and|আর|ও|এবং)\\s+${item}){2,}(?![\\d.]*\\d)`,'g');
    const lists=[...s.matchAll(list)];
    lists.forEach((m,i)=>{
        const values=readList(m[0]);if(!values)return;
        const end=m.index+m[0].length,low=Math.min(...values),high=Math.max(...values);
        const judge=(name,said,start,rough)=>{
            const right=STAT[name.toLowerCase()](values),line=lineAt(start);
            // A value outside the list is about something else.
            if(Number(said)<low||Number(said)>high||SPECIAL.test(line)||near(said,right,rough))return;
            fix(start,said,right,`the ${STAT[name.toLowerCase()]===median?'median':'mean'} of ${m[0]}`);
        };
        const limit=Math.min(lists[i+1]?.index??s.length,(s.indexOf('\n\n',end)+1||s.length+1)-1,end+220),after=s.slice(end,limit);
        for(const x of after.matchAll(new RegExp(WORD+GAP+`(${NUM})(?![\\d.]*\\d|,\\d|\\s*[-+*/×÷^]\\s*[\\d(]|\\s*(?:%|times|rows|গুণ))`,'gi')))
            if(!CHANGED.test(after.slice(0,x.index)))judge(x[1],x[2],end+x.index+x[0].length-x[2].length,/≈|~|about|roughly|around|approx|প্রায়|প্রায়/i.test(x[0]));
        // "The mean of 1, 2, 3 is 2"
        const head=new RegExp(WORD+'[\\s*_`]*(?:of|for)[\\s*_`]*$','i').exec(s.slice(Math.max(0,m.index-30),m.index)),tail=new RegExp(`^[\\s*_\`]*(?:=|≈|is)[\\s*_\`$৳]*(${NUM})(?![\\d.]*\\d|,\\d)`).exec(s.slice(end));
        if(head&&tail)judge(head[1],tail[1],end+tail[0].length-tail[1].length,tail[0].includes('≈'));
    });
    // "Mean < median, e.g. 0, 1, 2, 3": the example does not show what it should (both are 1.5), so it goes.
    const claims=new RegExp(`(mean|average|গড়|গড়)[\\s*_\`]*([<>=])[\\s*_\`]*(median|মধ্যক|মধ্যমা)`,'gi');
    for(const c of s.matchAll(claims)){
        const start=s.lastIndexOf('\n',c.index)+1,line=lineAt(c.index),here=lists.filter(m=>m.index>=start&&m.index<start+line.length);
        const values=here.length===1&&!SPECIAL.test(line)&&readList(here[0][0]);if(!values)continue;
        const a=mean(values),b=median(values),real=Math.abs(a-b)<1e-9?'=':a>b?'>':'<';if(real===c[2])continue;
        const lead=/[\s,;:–-]*\(?\s*(?:e\.g\.,?|for example,?|for instance,?|such as|like|যেমন)?[\s:`\[({*]*$/i.exec(s.slice(start,here[0].index))[0].length,after=/^[\s`\])}*]*/.exec(s.slice(here[0].index+here[0][0].length))[0].length;
        fixes.push({start:here[0].index-lead,end:here[0].index+here[0][0].length+after,right:''});claimed=true;
        wrong.push({said:c[2],right:real,what:`the mean compared with the median of ${here[0][0]}`});
    }
    let out=text;
    for(const f of fixes.sort((a,b)=>b.start-a.start))out=out.slice(0,f.start)+f.right+out.slice(f.end);
    // The same wrong number once more in the text means that sentences were built on it.
    return {text:onceEach(out),wrong,spread:claimed||wrong.some(w=>w.said.length>1&&new RegExp(`(?<![\\d.])${w.said.replace('.','\\.')}(?![\\d.]*\\d)`).test(plain(out)))};
}
