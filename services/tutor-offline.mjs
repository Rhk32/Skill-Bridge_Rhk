// What the tutor shows when no AI can answer: our own lesson, module or lab material, in the learner's
// language, and a plain line that this is not an answer to their exact question. It costs no AI call.
const T={
    en:{note:'The AI cannot answer right now, because its free limit is used up or it is not reachable. This is what SkillBridge itself says about the topic. Ask again in a few minutes for an answer to your own question.',ideas:'The main ideas',mistakes:'Mistakes to avoid',remember:'Remember this',why:'Why it matters',plan:'Study it in this order',done:'Move on when you can',lab:'The idea behind this lab',goal:'What you should reach',next:'Start here',step:'Read the first task, make the smallest change that could work, and run it. Open its hint if you are stuck.',about:'About this sector',modules:'Learn these in order'},
    bn:{note:'AI এখন উত্তর দিতে পারছে না। হয় ফ্রি ব্যবহারের সীমা শেষ, না হয় সংযোগ নেই। বিষয়টি নিয়ে SkillBridge-এর নিজের লেখা নিচে দেওয়া হলো। আপনার নিজের প্রশ্নের উত্তর পেতে কয়েক মিনিট পরে আবার জিজ্ঞাসা করুন।',ideas:'মূল কথাগুলো',mistakes:'যেসব ভুল করবেন না',remember:'মনে রাখুন',why:'কেন দরকার',plan:'কোনটির পর কোনটি পড়বেন',done:'এগুলো পারলে সামনে এগোন',lab:'এই ল্যাবে যা শিখবেন',goal:'শেষে যা হতে হবে',next:'এখান থেকে শুরু করুন',step:'প্রথম কাজটি পড়ুন। সবচেয়ে ছোট একটি বদল করুন, তারপর চালিয়ে দেখুন। আটকে গেলে হিন্ট খুলুন।',about:'এই সেক্টর নিয়ে',modules:'এগুলো পরপর শিখুন'}
};
const list=items=>items.map(i=>'- '+i).join('\n'),numbered=items=>items.map((x,i)=>`${i+1}. ${x}`).join('\n');
export function ownMaterial(resolved,language){
    const t=T[language],c=resolved.context,parts=[],add=(title,body)=>{if(body)parts.push(`### ${title}\n\n${body}`);};
    if(resolved.mode==='lesson'){
        add(t.ideas,list(c.sections.map(s=>`**${s.title}:** ${s.text}`)));add(t.mistakes,list(c.commonMistakes));add(t.remember,list(c.takeaways));
    }else if(resolved.mode==='lab'){
        add(t.lab,c.lab.idea);add(t.goal,c.lab.goal);add(t.next,t.step);
    }else if(resolved.mode==='sector'&&c.module){
        const m=c.module;add(t.why,m.why);add(t.ideas,list(m.ideas.map(i=>`**${i.name}:** ${i.text}`)));add(t.plan,numbered(m.plan));add(t.done,list(m.doneWhen));
    }else if(resolved.mode==='sector'){
        add(t.about,c.about);add(t.modules,numbered(c.modules));
    }
    return parts.length?[t.note,...parts].join('\n\n'):null;
}
