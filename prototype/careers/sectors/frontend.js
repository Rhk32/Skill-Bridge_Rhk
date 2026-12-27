// Sector: frontend development. The web labs run the learner's own page in a sealed frame; every shop, club and number is made up.
{
// The simple loading model of the page-speed lab: sizes in KB, times in seconds.
const speed = v => {
    const bits = { jpeg: 1.2, webp: 0.9, avif: 0.7 }[v.format], photo = v.width * (v.width / 1.5) * bits / 8 / 1000, rate = 200;
    const steps = [{ name: ['Connect', 'Connect হওয়া'], time: 0.45 }, { name: ['HTML and CSS (40 KB)', 'HTML আর CSS (৪০ KB)'], time: 40 / rate }];
    if (!v.defer) steps.push({ name: ['JavaScript, download and run', 'JavaScript নামানো আর চালানো'], time: v.js / rate + v.js / 1000 });
    steps.push({ name: ['Main photo', 'মূল ছবি'], time: photo / rate, main: true });
    return { steps, photo, lcp: steps.reduce((a, s) => a + s.time, 0), total: 40 + v.js + photo * (v.lazy ? 1 : 7) };
};
SkillSectors.add({
    id: 'frontend', checkedOn: '2026-12-23',
    intro: ['Turn a design into a page that works on every phone, for every person. You learn HTML, CSS and JavaScript first, then a framework.', 'একটি design-কে এমন ওয়েব পেজে রূপ দিন, যা সব ফোনে চলে আর সবাই ব্যবহার করতে পারেন। আগে শিখবেন HTML, CSS আর JavaScript, তারপর framework।'],
    jobs: ['Junior frontend developer, React developer, web developer, UI developer.', 'জুনিয়র frontend developer, React developer, web developer, UI developer, এই ধরনের চাকরি।'],
    start: ['No coding experience is needed. A laptop and a browser are enough.', 'আগে থেকে code জানা লাগবে না। একটি ল্যাপটপ আর browser থাকলেই শুরু করতে পারবেন।'],
    university: { buet: ['CSE425 Human Computer Interaction', 'CSE213 Software Engineering', 'CSE107 Object Oriented Programming Language'], du: ['CSE 3103 Web Engineering and Technology', 'CSE 4251 Human Computer Interaction', 'CSE 3102 Software Design and Development Project'] },
    resources: {
        mdn: { name: 'Learn web development: core modules', by: 'MDN', kind: 'course', access: 'free', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core' },
        mdnjs: { name: 'Dynamic scripting with JavaScript', by: 'MDN', kind: 'course', access: 'free', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting' },
        fccweb: { name: 'Responsive Web Design certification', by: 'freeCodeCamp', kind: 'course', access: 'account', url: 'https://www.freecodecamp.org/learn/responsive-web-design-v9/', note: ['Free, including the certificate. An account keeps your progress', 'ফ্রি, certificate-ও আছে। Account খুললে আপনার অগ্রগতি জমা থাকে'] },
        webhtml: { name: 'Learn HTML', by: 'web.dev (Google)', kind: 'course', access: 'free', url: 'https://web.dev/learn/html' },
        webforms: { name: 'Learn Forms', by: 'web.dev (Google)', kind: 'course', access: 'free', url: 'https://web.dev/learn/forms' },
        webcss: { name: 'Learn CSS', by: 'web.dev (Google)', kind: 'course', access: 'free', url: 'https://web.dev/learn/css' },
        froggy: { name: 'Flexbox Froggy', by: 'Codepip', kind: 'lab', access: 'free', url: 'https://codepip.com/games/flexbox-froggy/' },
        garden: { name: 'Grid Garden', by: 'Codepip', kind: 'lab', access: 'free', url: 'https://cssgridgarden.com/' },
        mentor: { name: 'Frontend Mentor challenges', by: 'Frontend Mentor', kind: 'lab', access: 'mixed', url: 'https://www.frontendmentor.io/guides/free-vs-premium-challenges', note: ['Free challenges come with JPEG designs. Premium challenges and Figma files need a paid Pro plan', 'ফ্রি challenge-এ design পাবেন JPEG ছবি হিসেবে। Premium challenge আর Figma file নিতে টাকা দিয়ে Pro কিনতে হয়'] },
        weba11y: { name: 'Learn Accessibility', by: 'web.dev (Google)', kind: 'course', access: 'free', url: 'https://web.dev/learn/accessibility' },
        bad: { name: 'Before and After Demonstration', by: 'W3C Web Accessibility Initiative', kind: 'lab', access: 'free', url: 'https://www.w3.org/WAI/demos/bad/', note: ['The same site twice: once with barriers, once repaired', 'একই সাইট দুবার: একবার সমস্যাসহ, আরেকবার সব ঠিক করার পরে'] },
        exjs: { name: 'JavaScript track', by: 'Exercism', kind: 'lab', access: 'account', url: 'https://exercism.org/tracks/javascript' },
        ttt: { name: 'Tutorial: Tic-Tac-Toe', by: 'React', kind: 'lab', access: 'free', url: 'https://react.dev/learn/tutorial-tic-tac-toe' },
        thinking: { name: 'Thinking in React', by: 'React', kind: 'docs', access: 'free', url: 'https://react.dev/learn/thinking-in-react' },
        reactstate: { name: 'Reacting to Input with State', by: 'React', kind: 'lab', access: 'free', url: 'https://react.dev/learn/reacting-to-input-with-state' },
        webperf: { name: 'Learn Performance', by: 'web.dev (Google)', kind: 'course', access: 'free', url: 'https://web.dev/learn/performance' },
        webtest: { name: 'Learn Testing', by: 'web.dev (Google)', kind: 'course', access: 'free', url: 'https://web.dev/learn/testing' },
        gitgame: { name: 'Learn Git Branching', by: 'Peter Cottle and contributors', kind: 'lab', access: 'free', url: 'https://pcottle.github.io/learnGitBranching/' },
        odin: { name: 'Full Stack JavaScript path', by: 'The Odin Project', kind: 'course', access: 'free', url: 'https://www.theodinproject.com/paths/full-stack-javascript' },
        roadmap: { name: 'Frontend beginner roadmap', by: 'roadmap.sh', kind: 'docs', access: 'free', url: 'https://roadmap.sh/frontend-beginner' },
        meta: { name: 'Meta Front-End Developer Professional Certificate', by: 'Meta on Coursera', kind: 'cert', access: 'paid', url: 'https://www.coursera.org/professional-certificates/meta-front-end-developer', note: ['The certificate needs a paid Coursera subscription after a 7-day trial', 'Certificate নিতে হলে ৭ দিনের ফ্রি trial-এর পর Coursera-র subscription কিনতে হয়'] }
    },
    modules: [
        { id: 'html', level: 1, title: ['HTML that says what it means', 'HTML: প্রতিটি অংশের ঠিক মানে'],
            why: ['Good HTML gives you keyboard use, screen reader support and mobile keyboards without extra work.', 'HTML ভালো হলে keyboard আর screen reader দিয়ে পেজ চালানো যায়, ফোনেও ঠিক keyboard খোলে। এর জন্য বাড়তি কিছু করতে হয় না।'],
            plan: [
                { days: 3, text: ['Tags with meaning: headings, lists, links, images, tables, main, nav. Rebuild three news pages without any CSS.', 'যেসব tag-এর মানে আছে সেগুলো শিখুন: heading, list, link, ছবি, table, main, nav। তারপর CSS ছাড়া তিনটি খবরের পেজ নিজে বানিয়ে দেখুন।'] },
                { days: 3, text: ['Forms: labels, types, groups, errors, autofill. Do the lab, then use your form with the keyboard only and with a screen reader.', 'Form শিখুন: label, type, group, error আর autofill। ল্যাবটি করুন, তারপর শুধু keyboard আর screen reader দিয়ে form-টি পূরণ করে দেখুন।'] },
                { days: 1, text: ['Check all your pages with the official HTML checker until there are no errors. Learn what each error meant.', 'HTML-এর official checker দিয়ে সব পেজ দেখুন, আর একটি error-ও না থাকা পর্যন্ত ঠিক করুন। কোন error কেন আসছে, সেটিও বুঝে নিন।'] }],
            build: ['A three-page site for a school club: valid HTML, a real contact form, sensible headings.', 'স্কুলের একটি ক্লাবের জন্য তিন পেজের সাইট: HTML ঠিকঠাক, যোগাযোগের form সত্যিই কাজ করে, heading-গুলো গোছানো।'],
            done: [
                ['Write a form from memory with correct labels', 'কিছু না দেখেই label-সহ একটি form লিখতে পারেন'],
                ['Choose the right tag without asking', 'কোথায় কোন tag বসবে, কাউকে জিজ্ঞেস না করেই ঠিক করতে পারেন'],
                ['Read a page aloud from its headings alone', 'শুধু heading-গুলো দেখে বলতে পারেন পেজে কী আছে']],
            concepts: [
                { name: ['Semantic tags', 'Semantic tag'], text: ['main, nav, h1, button and form name the job of each part. A div names nothing.', 'main, nav, h1, button আর form দেখলেই বোঝা যায় কোন অংশের কী কাজ। div দেখে কিছুই বোঝা যায় না।'] },
                { name: ['Labels', 'Label'], text: ['A label joined to a field with for and id is read aloud, and tapping it moves you into the field.', 'for আর id দিয়ে label-কে field-এর সঙ্গে জুড়ে দিন। তাহলে screen reader label-টি পড়ে শোনায়, আর label-এ চাপ দিলেই field-এ লেখা যায়।'] },
                { name: ['Input types', 'Input-এর ধরন'], text: ['type="tel" opens the number keyboard on a phone. autocomplete lets the browser fill in known details.', 'type="tel" দিলে ফোনে সংখ্যার keyboard খোলে। autocomplete দিলে browser আগে থেকে জানা তথ্য নিজেই বসিয়ে দিতে পারে।'] },
                { name: ['Headings', 'Heading'], text: ['One h1 for the page, then h2 and h3 in order, like the chapters of a book.', 'একটি পেজে h1 থাকে একটি, তারপর একে একে h2 আর h3। বইয়ের অধ্যায় যেভাবে সাজানো থাকে, ঠিক তেমন।'] }],
            labs: ['accessible-form'],
            practice: [{ key: 'webhtml', do: ['Read the chapters on document structure and headings, and copy the examples by hand.', 'Document structure আর heading-এর অধ্যায় পড়ুন, আর উদাহরণগুলো নিজে হাতে লিখে দেখুন।'] }, { key: 'webforms', do: ['Learn labels, validation and autofill, one short chapter at a time.', 'Label, validation আর autofill শিখুন, একবারে একটি ছোট অধ্যায় করে।'] }, { key: 'fccweb', do: ['Start this certification. It covers this module and the next two.', 'এই certification শুরু করুন। এই মডিউল আর পরের দুটি মডিউলের বিষয় এতে আছে।'] }] },
        { id: 'css', level: 1, title: ['CSS and layouts that fit every screen', 'CSS: সব মাপের screen-এ মানায় এমন layout'],
            why: ['Many visitors arrive on a small phone. A layout that breaks there loses them.', 'অনেকেই ছোট ফোন থেকে সাইটে ঢোকেন। সেখানে পেজ এলোমেলো দেখালে তাঁরা চলে যান।'],
            plan: [
                { days: 3, text: ['Selectors, cascade, box model, units, variables. Copy five small components from sites you like, by eye.', 'Selector, cascade, box model, unit আর variable শিখুন। পছন্দের কোনো সাইট দেখে পাঁচটি ছোট component বানান।'] },
                { days: 3, text: ['Finish Flexbox Froggy and Grid Garden. Build ten layouts, each at 320, 768 and 1200 px.', 'Flexbox Froggy আর Grid Garden শেষ করুন। তারপর দশটি layout বানান, প্রতিটি ৩২০, ৭৬৮ আর ১২০০ px-এ দেখুন।'] },
                { days: 3, text: ['Do the lab, then two Frontend Mentor pages. Add dark mode and a print style.', 'ল্যাবটি করুন, তারপর Frontend Mentor থেকে দুটি পেজ বানান। সঙ্গে dark mode আর print-এর style যোগ করুন।'] }],
            build: ['Your club site with full design: phone first, dark mode, no sideways scroll at 320 px.', 'পুরো design-সহ ক্লাবের সাইট: আগে ফোনের জন্য বানানো, dark mode আছে, আর ৩২০ px-এ পাশে scroll করতে হয় না।'],
            done: [
                ['Explain why a rule does not apply', 'কোনো CSS নিয়ম কাজ না করলে কেন করছে না, তা বলতে পারেন'],
                ['Choose flex or grid in a second', 'Flex লাগবে না grid, এক সেকেন্ডেই ঠিক করতে পারেন'],
                ['Build a layout from a picture without a framework', 'ছবি দেখে framework ছাড়াই layout বানাতে পারেন']],
            concepts: [
                { name: ['Box model', 'Box model'], text: ['Every element is a box: content, padding, border, margin. box-sizing: border-box keeps padding inside the width.', 'প্রতিটি element আসলে একটি বাক্স: ভেতরে content, তারপর padding, border আর margin। box-sizing: border-box দিলে padding-ও width-এর ভেতরেই ধরা হয়।'] },
                { name: ['Flexbox', 'Flexbox'], text: ['For one direction: a menu, a row of buttons, or a card whose button stays at the bottom.', 'জিনিসগুলো এক দিকে সাজাতে flexbox নিন: যেমন menu, এক সারি বোতাম, বা এমন card যার বোতাম সব সময় নিচে থাকে।'] },
                { name: ['Grid', 'Grid'], text: ['For rows and columns together. auto-fit with minmax makes as many columns as fit.', 'সারি আর column একসঙ্গে সাজাতে grid নিন। auto-fit আর minmax দিলে যতগুলো column আঁটে, ততগুলোই হয়।'] },
                { name: ['Mobile first', 'Mobile first'], text: ['Write the small screen first, then add space for larger ones. Avoid fixed widths in px.', 'আগে ছোট screen-এর জন্য লিখুন, তারপর বড় screen-এর জন্য বাড়ান। px দিয়ে চওড়া বেঁধে দেবেন না।'] }],
            labs: ['responsive-cards'],
            practice: [{ key: 'froggy', do: ['Play every level to learn flexbox.', 'Flexbox শেখার জন্য সব level খেলুন।'] }, { key: 'garden', do: ['Do the same for grid.', 'Grid শেখার জন্যও সব level খেলুন।'] }, { key: 'webcss', do: ['Read box model, flexbox, grid and spacing.', 'Box model, flexbox, grid আর spacing-এর অংশ পড়ুন।'] }, { key: 'mentor', do: ['Build one free “newbie” challenge from its picture.', 'ছবি দেখে একটি ফ্রি “newbie” challenge বানান।'] }] },
        { id: 'accessible-design', level: 1, title: ['Design for every eye and hand', 'এমন design, যা সবাই দেখতে আর ব্যবহার করতে পারেন'],
            why: ['Grey text, tiny buttons and hidden focus make a page impossible for some people and tiring for everyone.', 'লেখা হালকা, বোতাম ছোট, focus দেখা যায় না, এমন পেজ কেউ কেউ একদমই ব্যবহার করতে পারেন না। বাকিরাও ক্লান্ত হয়ে যান।'],
            plan: [
                { days: 2, text: ['Do the lab. Check contrast, focus, target size and zoom at 200% on three public sites and write what you found.', 'ল্যাবটি করুন। তারপর তিনটি পরিচিত সাইটে contrast, focus, বোতামের মাপ আর ২০০% zoom দেখুন। কী পেলেন লিখে রাখুন।'] },
                { days: 2, text: ['Fix the W3C “before” demo page, then compare with their “after” page.', 'W3C-এর “before” demo পেজটি নিজে ঠিক করুন, তারপর তাদের “after” পেজের সঙ্গে মিলিয়ে দেখুন।'] }],
            build: ['An accessibility report on your own site with ten checks and the fixes you made.', 'নিজের সাইটের একটি accessibility report: দশটি জিনিস দেখেছেন, আর কোনটি কীভাবে ঠিক করেছেন।'],
            done: [
                ['Use your site without a mouse', 'Mouse ছাড়াই নিজের সাইট চালাতে পারেন'],
                ['Pick colours that pass, first try', 'প্রথমবারেই এমন রং বাছেন, যা contrast-এর নিয়মে পাস করে'],
                ['Name three people your page would shut out', 'আপনার পেজ কোন তিন ধরনের মানুষ ব্যবহার করতে পারবেন না, তা বলতে পারেন']],
            concepts: [
                { name: ['Contrast', 'Contrast'], text: ['WCAG asks for at least 4.5:1 between normal text and its background, and 3:1 for large text.', 'WCAG বলে, সাধারণ লেখা আর background-এর contrast অন্তত ৪.৫:১ হতে হবে, আর বড় লেখার অন্তত ৩:১।'] },
                { name: ['Keyboard focus', 'Keyboard focus'], text: ['Someone who presses Tab must see where they are. Never remove the outline without a better one.', 'যিনি Tab চাপছেন, তিনি এখন কোথায় আছেন তা দেখা দরকার। তাই আরও ভালো কিছু না দিয়ে outline সরাবেন না।'] },
                { name: ['Target size', 'চাপ দেওয়ার জায়গা'], text: ['WCAG 2.2 sets 24 by 24 px as the minimum at level AA. About 44 px is far easier for a thumb.', 'WCAG 2.2-এর level AA অনুযায়ী অন্তত ২৪ × ২৪ px লাগে। তবে বুড়ো আঙুলে চাপতে প্রায় ৪৪ px হলে অনেক সহজ।'] },
                { name: ['Colour is not enough', 'শুধু রং দিয়ে বোঝাবেন না'], text: ['Show an error with words or an icon too, because some people cannot tell red from green.', 'ভুল দেখাতে রঙের সঙ্গে লেখা বা চিহ্নও দিন। অনেকে লাল আর সবুজ আলাদা করতে পারেন না।'] }],
            labs: ['contrast-focus'],
            practice: [{ key: 'bad', do: ['Use only the Tab key on the “before” pages, then on the “after” pages.', 'শুধু Tab key চেপে আগে “before” পেজটি ঘুরে দেখুন, তারপর “after” পেজটি।'] }, { key: 'weba11y', do: ['Read colour and contrast, keyboard focus, and forms.', 'Colour and contrast, keyboard focus আর forms-এর অংশ পড়ুন।'] }] },
        { id: 'javascript', level: 1, title: ['JavaScript: data that changes', 'JavaScript: data বদলালে যা যা হয়'],
            why: ['Every framework is JavaScript underneath. Time spent here pays back in all of them.', 'সব framework-এর ভেতরে আছে JavaScript। তাই এখানে সময় দিলে পরে যা-ই শিখুন, কাজে লাগবে।'],
            plan: [
                { days: 4, text: ['Values, functions, arrays, objects, loops: 40 Exercism problems. Explain each solution in one line.', 'Value, function, array, object আর loop শিখুন, আর Exercism-এ ৪০টি সমস্যা করুন। প্রতিটি সমাধান এক লাইনে বুঝিয়ে লিখুন।'] },
                { days: 4, text: ['The page: select, create, events, forms, storage. Build a quiz, a budget list and a picture viewer without a library.', 'পেজ নিয়ে কাজ: select, create, event, form আর storage। Library ছাড়া একটি quiz, একটি খরচের খাতা আর ছবি দেখার একটি অ্যাপ বানান।'] },
                { days: 4, text: ['Do the lab. Promises, async and await, fetch, errors, modules. Load data from one public API and handle every failure.', 'ল্যাবটি করুন। Promise, async আর await, fetch, error আর module শিখুন। তারপর একটি public API থেকে data আনুন, আর যত রকমভাবে কাজটি আটকাতে পারে সব সামলান।'] }],
            build: ['A weather or prayer-time page from a public API: loading, empty, error and offline states included.', 'Public API থেকে আবহাওয়া বা নামাজের সময় দেখানোর পেজ। Loading, ফাঁকা, error আর offline, সব অবস্থাতেই ঠিকমতো দেখায়।'],
            done: [
                ['Follow a value through ten lines without running them', 'Code না চালিয়েই দশ লাইন ধরে একটি মান কীভাবে বদলায় বলতে পারেন'],
                ['Use map, filter and reduce naturally', 'map, filter আর reduce সহজেই ব্যবহার করতে পারেন'],
                ['Explain what await waits for', 'await কিসের জন্য অপেক্ষা করে, বলতে পারেন']],
            concepts: [
                { name: ['Arrays and objects', 'Array আর object'], text: ['Most screens are a list of objects. map changes each item, filter keeps some of them.', 'বেশির ভাগ screen আসলে অনেকগুলো object-এর একটি তালিকা। map প্রতিটিকে বদলে দেয়, filter শুধু কয়েকটি রেখে দেয়।'] },
                { name: ['Events', 'Event'], text: ['addEventListener runs your function when someone clicks, types or submits.', 'কেউ click করলে, কিছু লিখলে বা form পাঠালে addEventListener আপনার function চালায়।'] },
                { name: ['Do not change the old state', 'পুরোনো state বদলাবেন না'], text: ['Return a new array instead of editing the old one. Then undo works, and React can see the change.', 'পুরোনো array না বদলে নতুন একটি array ফেরত দিন। তাহলে undo কাজ করে, আর React-ও বুঝতে পারে কিছু বদলেছে।'] },
                { name: ['async and await', 'async আর await'], text: ['Network answers come later. await waits for them without freezing the page.', 'Network থেকে উত্তর আসতে সময় লাগে। await সেই উত্তরের জন্য অপেক্ষা করে, কিন্তু পেজ আটকে রাখে না।'] }],
            labs: ['todo-state'],
            practice: [{ key: 'mdnjs', do: ['Work through the module and its “Test your skills” pages.', 'মডিউলটি আর এর “Test your skills” পেজগুলো করুন।'] }, { key: 'exjs', do: ['Solve one exercise a day, starting with Lucian’s Luscious Lasagna.', 'দিনে একটি করে exercise করুন। শুরু করুন Lucian’s Luscious Lasagna দিয়ে।'] }] },
        { id: 'react', level: 2, title: ['React: the screen follows the state', 'React: state বদলালে screen-ও বদলায়'],
            why: ['React appears again and again in frontend job adverts. Its main idea also helps you learn Vue or Angular.', 'Frontend চাকরির বিজ্ঞাপনে React-এর নাম বারবার আসে। এর মূল ধারণাগুলো জানলে Vue বা Angular শেখাও সহজ হয়।'],
            plan: [
                { days: 4, text: ['The official tutorial, then Thinking in React. Break three designs into components on paper before coding.', 'আগে official tutorial করুন, তারপর Thinking in React। Code লেখার আগে তিনটি design কাগজে এঁকে component-এ ভাগ করে নিন।'] },
                { days: 4, text: ['State, forms, lists, effects, context, reducers. Rebuild your three JavaScript projects.', 'State, form, list, effect, context আর reducer শিখুন। JavaScript দিয়ে যে তিনটি project বানিয়েছিলেন, সেগুলো React দিয়ে আবার বানান।'] },
                { days: 4, text: ['Do the lab. Add routing, data loading with cache, and TypeScript types for all props.', 'ল্যাবটি করুন। Routing যোগ করুন, cache-সহ data আনুন, আর সব prop-এ TypeScript-এর type দিন।'] }],
            build: ['A searchable, filterable catalogue with details pages, typed props and a shareable address for each search.', 'এমন একটি catalogue, যেখানে খোঁজা আর filter করা যায়। প্রতিটি জিনিসের আলাদা পেজ আছে, prop-এ type দেওয়া, আর প্রতিটি search-এর link অন্যকে পাঠানো যায়।'],
            done: [
                ['Say where each piece of state should live', 'কোন state কোথায় থাকবে, বলতে পারেন'],
                ['Remove an effect that is not needed', 'যে effect লাগে না, তা সরিয়ে ফেলতে পারেন'],
                ['Find why a component renders again', 'একটি component কেন আবার render হলো, খুঁজে বের করতে পারেন']],
            concepts: [
                { name: ['Component', 'Component'], text: ['A function that returns a piece of the screen. Small ones join to make a page.', 'Component হলো একটি function, যা screen-এর একটি অংশ ফেরত দেয়। ছোট ছোট component মিলেই একটি পেজ হয়।'] },
                { name: ['Props and state', 'Props আর state'], text: ['Props come from the parent. State belongs to the component and can change.', 'Props আসে parent থেকে। State থাকে component-এর নিজের কাছে, আর সে তা বদলাতে পারে।'] },
                { name: ['Derived data', 'হিসাব করে পাওয়া যায় এমন data'], text: ['Keep the search word in state. Work out the filtered list from it each time, and do not store it.', 'State-এ শুধু খোঁজার শব্দটি রাখুন। বাছাই করা তালিকা আলাদা জমা রাখবেন না, প্রতিবার হিসাব করে নিন।'] },
                { name: ['Keys', 'Key'], text: ['Give each list item a steady id as its key, so React knows which row is which.', 'তালিকার প্রতিটি জিনিসে এমন id দিয়ে key দিন, যা কখনো বদলায় না। তাহলে React বুঝতে পারে কোনটি কোন সারি।'] }],
            labs: ['live-search'],
            practice: [{ key: 'ttt', do: ['Build the game in the browser, then add your own feature.', 'Browser-এই গেমটি বানান, তারপর নিজের মতো একটি feature যোগ করুন।'] }, { key: 'thinking', do: ['Follow the five steps with a design of your own.', 'নিজের একটি design নিয়ে পাঁচটি ধাপ একে একে করুন।'] }, { key: 'reactstate', do: ['Do the challenges at the bottom of the page.', 'পেজের নিচে যে challenge-গুলো আছে, সেগুলো করুন।'] }] },
        { id: 'quality', level: 2, title: ['Speed and testing', 'গতি আর testing'],
            why: ['A page can look finished on your laptop and still be slow and broken on a cheap phone.', 'আপনার ল্যাপটপে যে পেজ সুন্দর চলে, কম দামের একটি ফোনে সেটিই ধীর বা এলোমেলো হতে পারে।'],
            plan: [
                { days: 3, text: ['Do the lab. Measure your catalogue on a slow phone profile. Halve its weight and write each step.', 'ল্যাবটি করুন। ধীর ফোনের profile দিয়ে আপনার catalogue মাপুন। তারপর পেজের ওজন অর্ধেকে নামান, আর কোন ধাপে কত কমল লিখে রাখুন।'] },
                { days: 4, text: ['Tests that act like a user: unit, component, end to end. Break the code and see that a test turns red.', 'ব্যবহারকারী যেভাবে কাজ করেন, সেভাবে test লিখুন: unit, component আর end to end। Code ইচ্ছা করে ভেঙে দেখুন, test লাল হয় কি না।'] }],
            build: ['A quality page for your catalogue: scores before and after, ten tests, and one bug the tests caught.', 'আপনার catalogue কতটা ভালো, তা দেখানো একটি পেজ: আগের আর পরের score, দশটি test, আর test যে bug ধরেছে।'],
            done: [
                ['Name the biggest file on a slow page', 'ধীর পেজে সবচেয়ে বড় file কোনটি, বলতে পারেন'],
                ['Write a test that does not break with every small change', 'এমন test লিখতে পারেন, যা ছোটখাটো বদলে ভেঙে যায় না'],
                ['Explain LCP, INP and CLS to a shop owner', 'একজন দোকানদারকে LCP, INP আর CLS বুঝিয়ে বলতে পারেন']],
            concepts: [
                { name: ['Core Web Vitals', 'Core Web Vitals'], text: ['Google’s three measures: how soon the main content appears (LCP), how fast a tap is answered (INP), and how much the page jumps (CLS).', 'Google তিনটি জিনিস মাপে: মূল অংশ কত তাড়াতাড়ি আসে (LCP), চাপ দিলে কত তাড়াতাড়ি সাড়া দেয় (INP), আর পেজ কতটা নড়ে যায় (CLS)।'] },
                { name: ['Right-sized images', 'ঠিক মাপের ছবি'], text: ['Do not send a 3000 px photo to a 360 px screen. srcset lets the browser choose.', '৩৬০ px-এর screen-এ ৩০০০ px-এর ছবি পাঠাবেন না। srcset দিলে browser নিজেই ঠিক মাপের ছবিটি বেছে নেয়।'] },
                { name: ['Less JavaScript', 'কম JavaScript'], text: ['Every KB must be downloaded, read and run. defer lets the page appear first.', 'প্রতিটি KB আগে নামাতে হয়, তারপর পড়তে হয়, তারপর চালাতে হয়। defer দিলে পেজটি আগে দেখা যায়।'] },
                { name: ['Tests', 'Test'], text: ['A test does what a user does: type, click, and check what appears.', 'Test একজন ব্যবহারকারীর মতোই কাজ করে: লেখে, click করে, তারপর দেখে ঠিক জিনিসটি এল কি না।'] }],
            labs: ['page-speed'],
            practice: [{ key: 'webperf', do: ['Read the chapters on images and on JavaScript, then measure your own page.', 'ছবি আর JavaScript-এর অধ্যায় পড়ুন, তারপর নিজের পেজ মেপে দেখুন।'] }, { key: 'webtest', do: ['Write your first automated test.', 'আপনার প্রথম automated test লিখুন।'] }] },
        { id: 'hard-interfaces', level: 3, title: ['Hard interfaces: dialogs, long lists, safe pages', 'কঠিন অংশ: dialog, লম্বা তালিকা আর নিরাপদ পেজ'],
            why: ['Menus, dialogs and lists of thousands are where many apps fail. Doing them well is what separates a junior from someone a team trusts.', 'Menu, dialog আর হাজার সারির তালিকায় এসে অনেক অ্যাপ আটকে যায়। এগুলো ভালোভাবে বানাতে পারলে team আপনার ওপর ভরসা করে।'],
            plan: [
                { days: 3, text: ['Do the dialog lab. Then build tabs, a menu and a date field that work with the keyboard and a screen reader.', 'Dialog-এর ল্যাবটি করুন। তারপর এমন tab, menu আর তারিখ বাছার ঘর বানান, যা keyboard আর screen reader দিয়েও চলে।'] },
                { days: 3, text: ['Do the long-list lab, then show 20,000 rows smoothly in the browser and measure the frames.', 'লম্বা তালিকার ল্যাবটি করুন। তারপর browser-এ ২০,০০০ সারি দেখান, আর scroll করার সময় frame মেপে দেখুন আটকায় কি না।'] },
                { days: 3, text: ['Front-end security: XSS, safe HTML, content security policy, where tokens may live. Attack your own page.', 'Frontend-এর নিরাপত্তা শিখুন: XSS, নিরাপদ HTML, content security policy আর token কোথায় রাখতে হয়। তারপর নিজের পেজে নিজেই আক্রমণ করে দেখুন।'] }],
            build: ['Four components for your own small library, each with a demo, keyboard table and tests.', 'আপনার নিজের ছোট একটি library, যাতে চারটি component আছে। প্রতিটির সঙ্গে demo, কোন key-তে কী হয় তার টেবিল আর test।'],
            done: [
                ['Move focus on purpose, and give it back', 'দরকার বুঝে focus সরান, আবার আগের জায়গায় ফিরিয়ে দেন'],
                ['Show huge lists without freezing', 'বিশাল তালিকা দেখালেও পেজ আটকে যায় না'],
                ['Put user text on a page safely', 'ব্যবহারকারীর লেখা নিরাপদে পেজে দেখাতে পারেন']],
            concepts: [
 { name: ['Focus management', 'Focus সামলানো'], text: ['When a dialog opens, focus goes in. It stays in until the dialog closes, then returns to the button that opened it.', 'Dialog খুললে focus তার ভেতরে যায়, আর বন্ধ না হওয়া পর্যন্ত সেখানেই থাকে। বন্ধ হলে focus ফেরে সেই বোতামে, যেটি চেপে dialog খোলা হয়েছিল।'] },
 { name: ['Windowing', 'Windowing'], text: ['Draw only the rows that can be seen, plus a few more. Empty space above and below keeps the scrollbar honest.', 'যেসব সারি চোখে পড়ে শুধু সেগুলো আঁকুন, সঙ্গে আর কয়েকটি। ওপরে আর নিচে ফাঁকা জায়গা রাখলে scrollbar ঠিক থাকে।'] },
 { name: ['Untrusted text', 'যে লেখায় ভরসা করা যায় না'], text: ['Text from people is data. Put it in with textContent, never as HTML, unless a trusted cleaner has checked it.', 'মানুষ যা লেখেন তা শুধুই data। তাই textContent দিয়ে বসান, HTML হিসেবে নয়। HTML বসাতেই হলে আগে ভরসা করার মতো cleaner দিয়ে পরিষ্কার করুন।'] }],
            labs: ['dialog-focus', 'long-list'],
            practice: [{ key: 'mdnjs', do: ['Read about events, focus and scrolling.', 'Event, focus আর scroll নিয়ে পড়ুন।'] }, { key: 'weba11y', do: ['Study keyboard and dialog patterns.', 'Keyboard আর dialog-এর নিয়মগুলো পড়ুন।'] }, { key: 'webtest', do: ['Learn how to test these components.', 'এই component-গুলো কীভাবে test করতে হয় শিখুন।'] }] },
        { id: 'git-portfolio', level: 3, title: ['Git, portfolio and the first job', 'Git, portfolio আর প্রথম চাকরি'],
            why: ['A team works through Git, and working links are the easiest proof of your skill for an employer.', 'Team-এ সবাই Git দিয়ে কাজ করেন। আর চাকরিদাতাকে নিজের কাজ দেখানোর সবচেয়ে সহজ উপায় হলো online-এ চালু একটি link।'],
            plan: [
                { days: 3, text: ['Branches, rebase, conflicts, reviews. Open a small pull request in a public project that welcomes beginners.', 'Branch, rebase, conflict আর review শিখুন। নতুনদের স্বাগত জানায় এমন কোনো public project-এ ছোট ছোট pull request পাঠান।'] },
                { days: 5, text: ['Finish the final project for a real club or shop, put it online, and write what you measured and fixed.', 'সত্যিকারের কোনো ক্লাব বা দোকানের জন্য শেষ project-টি বানিয়ে online-এ দিন। কী মেপেছেন আর কী ঠিক করেছেন, লিখে রাখুন।'] },
                { days: 3, text: ['Interviews: 20 JavaScript questions, two live builds of 60 minutes, and one story about a hard bug.', 'Interview-এর প্রস্তুতি: JavaScript-এর ২০টি প্রশ্ন, ৬০ মিনিট ধরে কিছু একটা বানানো (দুবার), আর কঠিন একটি bug ঠিক করার গল্প।'] }],
            build: ['A portfolio with three finished projects, each with a link, code, and what you would do better.', 'শেষ করা তিনটি project-এর portfolio। প্রতিটির সঙ্গে link, code আর এখন করলে কী আরও ভালো করতেন।'],
            done: [
                ['Solve a merge conflict calmly', 'মাথা ঠান্ডা রেখে merge conflict মেটাতে পারেন'],
                ['Build a small component while someone watches', 'কেউ তাকিয়ে থাকলেও ছোট একটি component বানাতে পারেন'],
                ['Explain every line in your portfolio', 'Portfolio-র প্রতিটি লাইন বুঝিয়ে বলতে পারেন']],
            concepts: [
                { name: ['Commit', 'Commit'], text: ['A small saved step with a message that explains why.', 'আপনার কাজের জমা করে রাখা ছোট একটি ধাপ। সঙ্গে থাকে একটি বার্তা, কেন কাজটি করলেন।'] },
                { name: ['Branch and pull request', 'Branch আর pull request'], text: ['Work on your own branch, then ask a teammate to review before merging.', 'নিজের branch-এ কাজ করুন, তারপর merge করার আগে একজন সহকর্মীকে দেখতে দিন।'] },
                { name: ['README', 'README'], text: ['Say what the project does, how to run it, and what you would improve.', 'Project-টি কী করে, কীভাবে চালাতে হয় আর আপনি আর কী ভালো করতে চান, তা লিখুন।'] }],
            labs: [],
            practice: [{ key: 'gitgame', do: ['Finish the “Introduction Sequence” and the first remote levels.', '“Introduction Sequence” আর remote-এর প্রথম level-গুলো শেষ করুন।'] }, { key: 'odin', do: ['Use its projects as portfolio work.', 'এখানকার project-গুলো portfolio-র কাজ হিসেবে করুন।'] }, { key: 'mdn', do: ['Check your gaps against the full list of core modules.', 'Core module-এর পুরো তালিকার সঙ্গে মিলিয়ে দেখুন আপনার কোথায় ঘাটতি আছে।'] }, { key: 'roadmap', do: ['See what to learn next.', 'এরপর কী শিখবেন, এখান থেকে দেখুন।'] }, { key: 'meta', do: ['Consider it only if you want a certificate. The free links here cover the same basics.', 'Certificate দরকার হলে তবেই ভাবুন। একই বিষয় এখানকার ফ্রি link থেকেও শেখা যায়।'] }] }
    ],
    project: ['Build a small site for a real club or shop you know, with their permission: a home page, a searchable list and a contact form. It must work at 320 px wide, with the keyboard only, and with a slow connection. Put it online, and write in the README what you measured and what you fixed.', 'আপনার চেনা কোনো ক্লাব বা দোকানের জন্য, তাঁদের অনুমতি নিয়ে, ছোট একটি সাইট বানান। তাতে থাকবে home page, খোঁজা যায় এমন একটি তালিকা আর যোগাযোগের form। সাইটটি ৩২০ px-এর screen-এ, শুধু keyboard দিয়ে আর ধীর connection-এও চলতে হবে। Online-এ দিন, আর README-তে লিখুন কী মেপেছেন আর কী ঠিক করেছেন।'],
    questions: [
        { q: ['Why use a button tag instead of a div with a click event?', 'div-এ click event না দিয়ে button tag ব্যবহার করবেন কেন?'], a: ['A button can be reached with Tab, works with Enter and Space, and is announced as a button. With a div you must build all of that yourself.', 'Button-এ Tab দিয়ে যাওয়া যায়, Enter আর Space চাপলে কাজ করে, আর screen reader বলে দেয় এটি একটি button। div নিলে এই সবকিছু নিজেকে বানাতে হয়।'] },
        { q: ['When do you choose flexbox, and when grid?', 'কখন flexbox নেবেন, আর কখন grid?'], a: ['Flexbox for items in one direction, such as a menu. Grid when rows and columns must line up together, such as a page or a gallery. They are often used together.', 'এক দিকে সাজাতে হলে flexbox, যেমন menu। সারি আর column একসঙ্গে মেলাতে হলে grid, যেমন পুরো পেজ বা ছবির gallery। অনেক সময় দুটি একসঙ্গেই ব্যবহার করা হয়।'] },
        { q: ['Why should you not change React state directly?', 'React-এর state সরাসরি বদলানো ঠিক নয় কেন?'], a: ['React compares the old state with the new one. If you edit the same array, both are the same object, so React may not update the screen, and you lose the old value.', 'React পুরোনো আর নতুন state মিলিয়ে দেখে। একই array বদলে দিলে দুটিই আসলে একই object, তাই screen না-ও বদলাতে পারে। পুরোনো মানটিও হারিয়ে যায়।'] },
        { q: ['A page is slow on a phone. What do you check first?', 'ফোনে একটি পেজ ধীর। প্রথমে কী দেখবেন?'], a: ['Measure before changing anything: open Lighthouse and the network panel with a slow connection. Then look at the largest image, JavaScript that blocks the page, and unused code. Measure again after each change.', 'কিছু বদলানোর আগে মেপে নিই। ধীর connection দিয়ে Lighthouse চালাই, network panel-ও দেখি। তারপর খুঁজি সবচেয়ে বড় ছবি, পেজ আটকে রাখা JavaScript আর কাজে না লাগা code। প্রতিটি বদলের পর আবার মাপি।'] },
        { q: ['How do you make a custom error message accessible?', 'নিজের বানানো error বার্তা সবাই যাতে বুঝতে পারেন, তার জন্য কী করবেন?'], a: ['Put it in text next to the field, join it with aria-describedby, set aria-invalid, and do not depend on red alone.', 'বার্তাটি field-এর পাশে লেখায় দিই, aria-describedby দিয়ে field-এর সঙ্গে জুড়ি, আর aria-invalid দিই। শুধু লাল রং দিয়ে ভুল বোঝাই না।'] }
    ],
    labs: [
        { id: 'accessible-form', type: 'web', minutes: 15, title: ['Repair a form nobody can use', 'একটি অচল form ঠিক করুন'],
            goal: ['A made-up club, Meghna Coders, has a sign-up form built only from div tags. A screen reader reads “edit text, edit text”. Rebuild it with real HTML.', 'Meghna Coders নামে একটি কাল্পনিক ক্লাবের নাম লেখানোর form শুধু div দিয়ে বানানো। Screen reader তাই শুধু পড়ে “edit text, edit text”। ঠিক HTML দিয়ে form-টি আবার বানান।'],
            learn: ['Join a label to its field like this: <label for="name">Name</label> <input id="name">. A group of radio buttons sits in a fieldset, and its question goes in a legend.', 'Label আর field এভাবে জুড়তে হয়: <label for="name">Name</label> <input id="name">। একদল radio button থাকে fieldset-এর ভেতরে, আর প্রশ্নটি লেখা হয় legend-এ।'],
            starter: `<!doctype html>
<html>
<head>
<style>
  body { font: 16px system-ui, sans-serif; padding: 20px; color: #1d2b28; }
  input:not([type=radio]) { display: block; width: 260px; padding: 10px; margin: 4px 0 14px; font: inherit; }
  .send { display: inline-block; padding: 12px 20px; background: #0b6b57; color: #fff; border: 0; border-radius: 8px; font: inherit; margin-top: 14px; }
</style>
</head>
<body>
  <div class="title">Join the coding club</div>
  <div>
    <div>Full name</div>
    <input>
    <div>Email</div>
    <input>
    <div>Phone</div>
    <input>
    <div>11 digits, for example 01XXXXXXXXX</div>

    <div>Which day suits you?</div>
    <input type="radio"> Friday
    <input type="radio"> Saturday

    <div class="send">Join</div>
  </div>
</body>
</html>`,
            solution: `<!doctype html>
<html lang="en">
<head>
<title>Join the coding club</title>
<style>
  body { font: 16px system-ui, sans-serif; padding: 20px; color: #1d2b28; }
  input:not([type=radio]) { display: block; width: 260px; padding: 10px; margin: 4px 0 14px; font: inherit; }
  fieldset { border: 1px solid #9ab; border-radius: 8px; max-width: 260px; margin-top: 14px; }
  .send { display: inline-block; padding: 12px 20px; background: #0b6b57; color: #fff; border: 0; border-radius: 8px; font: inherit; margin-top: 14px; }
</style>
</head>
<body>
<main>
  <h1>Join the coding club</h1>
  <form>
    <label for="name">Full name</label>
    <input id="name" name="name" autocomplete="name" required>
    <label for="email">Email</label>
    <input id="email" name="email" type="email" autocomplete="email" required>
    <label for="phone">Phone</label>
    <input id="phone" name="phone" type="tel" autocomplete="tel" aria-describedby="phone-help">
    <div id="phone-help">11 digits, for example 01XXXXXXXXX</div>

    <fieldset>
      <legend>Which day suits you?</legend>
      <label><input type="radio" name="day" value="fri"> Friday</label>
      <label><input type="radio" name="day" value="sat"> Saturday</label>
    </fieldset>

    <button class="send">Join</button>
  </form>
</main>
</body>
</html>`,
            tasks: [
                { text: ['Give the page a language, one h1, and a main area', 'পেজের ভাষা বলে দিন, আর একটি h1 আর একটি main অংশ রাখুন'], hint: ['<html lang="en">, then <main> around everything and <h1> for the title.', 'শুরুতে <html lang="en"> লিখুন। সবকিছু <main>-এর ভেতরে রাখুন, আর শিরোনামটি দিন <h1>-এ।'], check: d => Boolean(d.documentElement.lang) && d.querySelectorAll('h1').length === 1 && d.querySelector('h1').textContent.trim().length > 3 && Boolean(d.querySelector('main')) },
                { text: ['Join a label to the name, email and phone fields', 'নাম, email আর phone field-এর সঙ্গে label জুড়ে দিন'], hint: ['Each input needs its own id. The label’s for must be the same word.', 'প্রতিটি input-এর আলাদা একটি id লাগবে। Label-এর for-এ সেই একই শব্দ লিখুন।'], check: d => { const f = [...d.querySelectorAll('input:not([type=radio])')]; return f.length >= 3 && new Set(f.map(x => x.id || x)).size === f.length && f.every(x => x.labels && x.labels.length && x.labels[0].textContent.trim()); } },
                { text: ['Open the right phone keyboard and allow autofill for email and phone', 'Email আর phone-এ যেন ঠিক keyboard খোলে আর autofill কাজ করে'], hint: ['Use type="email" and type="tel". Add autocomplete with the values email and tel.', 'type="email" আর type="tel" দিন। সঙ্গে autocomplete দিন, মান হবে email আর tel।'], check: d => { const e = d.querySelector('input[type=email]'), p = d.querySelector('input[type=tel]'); return e.autocomplete === 'email' && /^tel/.test(p.autocomplete); } },
                { text: ['Make the phone hint part of the phone field for screen readers', 'Phone-এর নিচের নির্দেশনাটি field-এর সঙ্গে জুড়ে দিন, যাতে screen reader তা পড়ে শোনায়'], hint: ['Give the hint an id, then put that id in aria-describedby on the input.', 'নির্দেশনার লেখাটিতে একটি id দিন, তারপর input-এর aria-describedby-তে সেই id লিখুন।'], check: d => { const p = d.querySelector('input[type=tel]'), h = d.getElementById(p.getAttribute('aria-describedby')); return /digits/i.test(h.textContent); } },
                { text: ['Put the two days in a named group where only one can be chosen', 'দুটি দিন একটি দলে রাখুন, দলের একটি নাম দিন, আর যেন একটিই বাছা যায়'], hint: ['A fieldset with a legend, and the same name on both radio buttons. They need labels too.', 'fieldset-এর ভেতরে একটি legend দিন, আর দুটি radio-তে একই name দিন। দুটিরই label লাগবে।'], check: d => { const r = [...d.querySelectorAll('fieldset input[type=radio]')], g = d.querySelector('fieldset legend'); return r.length === 2 && r[0].name && r[0].name === r[1].name && g.textContent.trim() && r.every(x => x.labels.length); } },
                { text: ['Use a real form with a real button, so that Enter works', 'ঠিক form আর ঠিক button ব্যবহার করুন, যাতে Enter চাপলেও কাজ হয়'], hint: ['Change the outer div to <form> and the last div to <button>.', 'বাইরের div-কে <form> বানান, আর শেষের div-কে <button>।'], check: d => { const b = d.querySelector('form button, form input[type=submit]'); return b && b.type === 'submit' && b.form.contains(d.querySelector('input[type=email]')); } }],
            after: ['The page looks almost the same, yet it now works with a keyboard, a screen reader and autofill. Try your own forms with only the Tab key.', 'দেখতে প্রায় আগের মতোই, কিন্তু এখন keyboard, screen reader আর autofill সব কাজ করে। নিজের বানানো form-ও শুধু Tab key দিয়ে চালিয়ে দেখুন।'] },
        { id: 'responsive-cards', type: 'web', minutes: 15, title: ['One layout, two screens', 'এক layout, দুই screen'],
            goal: ['A practice book fair page breaks on a phone. The preview shows the same page in a 320 px phone box and in a 760 px wide box, drawn at about half size. Fix both by changing only the CSS.', 'অনুশীলনের জন্য বানানো একটি বইমেলার পেজ ফোনে এলোমেলো হয়ে যায়। Preview-তে একই পেজ দুবার দেখানো আছে: ৩২০ px-এর ফোনের বাক্সে, আর ৭৬০ px-এর চওড়া বাক্সে (এটি প্রায় অর্ধেক আকারে)। শুধু CSS বদলে দুটিই ঠিক করুন।'],
            learn: ['repeat(auto-fit, minmax(180px, 1fr)) means: make as many equal columns as fit, but never narrower than 180 px.', 'repeat(auto-fit, minmax(180px, 1fr)) মানে: যতগুলো আঁটে ততগুলো সমান column বানাও, কিন্তু কোনোটি যেন ১৮০ px-এর কম না হয়।'],
            starter: `<!doctype html>
<html lang="en">
<head>
<style>
  * { box-sizing: border-box; }
  body { font: 16px system-ui, sans-serif; margin: 12px; color: #1d2b28; }

  .banner { width: 560px; background: #0b6b57; color: #fff; padding: 16px; }
  .menu { list-style: none; padding: 0; white-space: nowrap; }
  .menu li { display: inline-block; margin-right: 30px; }
  .cards { display: grid; grid-template-columns: 220px 220px 220px; gap: 12px; }
  .card { border: 1px solid #9ab; border-radius: 10px; padding: 12px; }
  .card p { font-size: 12px; }
  .card button { font: inherit; padding: 10px; }

  /* The two boxes of the preview. Leave these three lines alone. */
  .box { border: 2px dashed #888; margin-bottom: 20px; overflow-x: auto; }
  .box.phone { width: 320px; }
  .box.wide { width: 760px; zoom: .55; }
</style>
</head>
<body>
<div class="box phone">
  <div class="banner">Practice book fair, Friday 10 am</div>
  <ul class="menu"><li>Home</li><li>All books</li><li>Writers</li><li>Find us</li></ul>
  <div class="cards">
    <div class="card"><h3>River stories</h3><p>Short tales.</p><button>Add</button></div>
    <div class="card"><h3>First steps in C</h3><p>For a first programming course. It has worked examples and small tasks after each chapter.</p><button>Add</button></div>
    <div class="card"><h3>Tea garden maths</h3><p>Puzzles for a rainy day.</p><button>Add</button></div>
  </div>
</div>
<script>
  // Shows the same page again in a wide box. No need to change this.
  const wide = document.querySelector('.phone').cloneNode(true);
  wide.className = 'box wide';
  document.body.append(wide);
</script>
</body>
</html>`,
            solution: `<!doctype html>
<html lang="en">
<head>
<style>
  * { box-sizing: border-box; }
  body { font: 16px system-ui, sans-serif; margin: 12px; color: #1d2b28; }

  .banner { max-width: 560px; background: #0b6b57; color: #fff; padding: 16px; }
  .menu { list-style: none; padding: 0; display: flex; flex-wrap: wrap; gap: 8px 24px; }
  .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; }
  .card { border: 1px solid #9ab; border-radius: 10px; padding: 12px; display: flex; flex-direction: column; }
  .card p { font-size: 16px; line-height: 1.5; }
  .card button { font: inherit; padding: 10px; margin-top: auto; }

  /* The two boxes of the preview. Leave these three lines alone. */
  .box { border: 2px dashed #888; margin-bottom: 20px; overflow-x: auto; }
  .box.phone { width: 320px; }
  .box.wide { width: 760px; zoom: .55; }
</style>
</head>
<body>
<div class="box phone">
  <div class="banner">Practice book fair, Friday 10 am</div>
  <ul class="menu"><li>Home</li><li>All books</li><li>Writers</li><li>Find us</li></ul>
  <div class="cards">
    <div class="card"><h3>River stories</h3><p>Short tales.</p><button>Add</button></div>
    <div class="card"><h3>First steps in C</h3><p>For a first programming course. It has worked examples and small tasks after each chapter.</p><button>Add</button></div>
    <div class="card"><h3>Tea garden maths</h3><p>Puzzles for a rainy day.</p><button>Add</button></div>
  </div>
</div>
<script>
  // Shows the same page again in a wide box. No need to change this.
  const wide = document.querySelector('.phone').cloneNode(true);
  wide.className = 'box wide';
  document.body.append(wide);
</script>
</body>
</html>`,
            tasks: [
                { text: ['Let the banner shrink with the screen', 'Screen ছোট হলে banner-ও যেন ছোট হয়'], hint: ['width forces a size. max-width only sets a limit.', 'width দিলে মাপটি বাঁধা হয়ে যায়। max-width দিলে শুধু বলা হয় এর বেশি হবে না।'], check: d => { const b = d.querySelector('.phone .banner'), p = d.querySelector('.phone'); return p.offsetWidth === 320 && b.offsetWidth > 200 && b.offsetWidth <= p.clientWidth; } },
                { text: ['Let the menu wrap to a second line, with a gap of at least 8 px', 'Menu যেন দরকার হলে দ্বিতীয় লাইনে নামে, আর মাঝে অন্তত ৮ px ফাঁকা থাকে'], hint: ['On .menu: display: flex; flex-wrap: wrap; gap: 8px 24px. Remove nowrap.', '.menu-তে লিখুন: display: flex; flex-wrap: wrap; gap: 8px 24px। nowrap সরিয়ে দিন।'], check: (d, w) => { const m = d.querySelector('.phone .menu'), s = w.getComputedStyle(m); return s.display === 'flex' && s.flexWrap === 'wrap' && parseFloat(s.columnGap) >= 8 && m.scrollWidth <= m.clientWidth + 1; } },
                { text: ['Show one column in the phone box and three in the 760 px box', 'ফোনের বাক্সে একটি column আর ৭৬০ px-এর বাক্সে তিনটি column দেখান'], hint: ['Use the auto-fit rule from the idea above. The same line works for both boxes.', 'ওপরের auto-fit-এর নিয়মটি ব্যবহার করুন। একই লাইন দুটি বাক্সেই কাজ করবে।'], check: (d, w) => { const n = q => { const e = [...d.querySelectorAll(q + ' .card')].map(x => Math.round(x.getBoundingClientRect().left)); return new Set(e).size; }, wide = d.querySelector('.wide'), old = wide.style.width; wide.style.width = '760px'; const b = n('.wide'); wide.style.width = old; const p = d.querySelector('.phone'); return n('.phone') === 1 && b === 3 && p.scrollWidth <= p.clientWidth + 1; } },
                { text: ['Make the card text easy to read: 16 px or more, line height 1.4 or more', 'Card-এর লেখা সহজে পড়া যায় এমন করুন: অন্তত ১৬ px, line height অন্তত ১.৪'], hint: ['Change .card p.', '.card p বদলান।'], check: (d, w) => { const s = w.getComputedStyle(d.querySelector('.phone .card p')), z = parseFloat(s.fontSize); return z >= 16 && parseFloat(s.lineHeight) / z >= 1.39; } },
                { text: ['In the wide box, line up all three buttons at the bottom', 'চওড়া বাক্সে তিনটি বোতামই নিচে এক সারিতে আনুন'], hint: ['Make .card a flex column, then give its button margin-top: auto.', '.card-কে flex column বানান, তারপর বোতামে margin-top: auto দিন।'], check: d => { const wide = d.querySelector('.wide'), old = wide.style.width; wide.style.width = '760px'; const b = [...wide.querySelectorAll('.card button')].map(x => Math.round(x.getBoundingClientRect().bottom)), c = [...wide.querySelectorAll('.card')].map(x => x.getBoundingClientRect().left); wide.style.width = old; return b.length === 3 && new Set(c).size === 3 && Math.max(...b) - Math.min(...b) <= 1; } }],
            after: ['You wrote no media query. The cards follow the space they get, so the same component also works inside a sidebar.', 'একটিও media query লাগেনি। Card যতটুকু জায়গা পায় সেভাবেই সেজে নেয়, তাই একই component sidebar-এর ভেতরেও চলবে।'] },
        { id: 'contrast-focus', type: 'studio', minutes: 8, title: ['Make it readable and reachable', 'এমন করুন যাতে পড়া যায়, চাপাও যায়'],
            goal: ['A practice bus-ticket form looks “elegant” but people in the sun cannot read it, and keyboard users get lost. Tune it until every number passes.', 'বাসের টিকিট কাটার একটি অনুশীলনী form দেখতে “সুন্দর”। কিন্তু রোদে লেখা পড়া যায় না, আর keyboard ব্যবহার করলে কোথায় আছেন বোঝা যায় না। সব মাপ ঠিক না হওয়া পর্যন্ত বদলান।'],
            learn: ['Contrast compares how light two colours are, from 1:1 (the same) to 21:1 (black on white). It is calculated here with the WCAG formula.', 'দুটি রঙের উজ্জ্বলতার তফাতই contrast। একই রং হলে ১:১, আর সাদার ওপর কালো হলে ২১:১। এখানে WCAG-এর সূত্র দিয়েই হিসাব হচ্ছে।'],
            controls: [
                { id: 'ink', label: ['Text colour', 'লেখার রং'], type: 'color', value: '#a9b5b1' },
                { id: 'button', label: ['Button colour (its text is white)', 'বোতামের রং (ওপরের লেখা সাদা)'], type: 'color', value: '#8fd6bf' },
                { id: 'height', label: ['Button height', 'বোতামের উচ্চতা'], type: 'range', min: 18, max: 64, value: 22, unit: ['px', 'px'] },
                { id: 'ring', label: ['Focus ring width', 'Focus ring কত মোটা'], type: 'range', min: 0, max: 5, value: 0, unit: ['px', 'px'] },
                { id: 'ringcolor', label: ['Focus ring colour', 'Focus ring-এর রং'], type: 'color', value: '#e6efec' },
                { id: 'error', label: ['How is the error shown?', 'ভুল হলে কীভাবে দেখাবেন?'], type: 'select', value: 'border', options: [{ id: 'border', text: ['Red border only', 'শুধু লাল border'] }, { id: 'words', text: ['Red border, icon and words', 'লাল border, সঙ্গে চিহ্ন আর লেখা'] }] }],
            view(v, pick) {
                const c = (a, b) => LabCore.contrast(a, b), n = x => (Math.floor(x * 100) / 100).toFixed(2), a = c(v.ink, '#ffffff'), b = c('#ffffff', v.button), r = c(v.ringcolor, '#ffffff');
                const row = (name, value, need, good) => `<tr><td>${pick(name)}</td><td>${value}</td><td>${need}</td><td>${good ? '✓' : '✗'}</td></tr>`, words = v.error === 'words';
                const page = grey => `<div style="background:#fff;color:${v.ink};padding:14px;border-radius:12px;border:1px solid #d5dedb;flex:1 1 200px;max-width:330px;box-sizing:border-box;${grey ? 'filter:grayscale(1)' : ''}"><b style="font-size:18px">${pick(['Dhaka to Sylhet', 'ঢাকা থেকে সিলেট'])}</b><p style="margin:6px 0 14px;font-size:15px">${pick(['Choose a seat, then pay on the bus.', 'আসন বেছে নিন, টাকা বাসে দেবেন।'])}</p><div style="font-size:14px">${pick(['Phone', 'ফোন'])}</div><div style="border:2px solid #c62828;border-radius:6px;padding:8px;margin:4px 0;font-size:15px">01712</div>${words ? `<div style="color:#b3261e;font-size:14px">⚠ ${pick(['The number needs 11 digits.', 'ফোন নম্বরে ১১টি সংখ্যা লাগবে।'])}</div>` : ''}<div style="margin:16px 6px 6px;display:inline-flex;align-items:center;height:${v.height}px;padding:0 18px;border-radius:8px;background:${v.button};color:#fff;font-weight:700;font-size:15px;outline:${v.ring}px solid ${v.ringcolor};outline-offset:3px">${pick(['Book seat', 'আসন নিন'])}</div></div>`;
                return `<div style="display:flex;flex-wrap:wrap;gap:12px">${page(false)}${page(true)}</div><p style="font-size:13px;color:var(--ink-soft)">${pick(['First: the form with keyboard focus on the button. Second: the same form without colour.', 'প্রথমটি: form-টি যেমন দেখায়, keyboard focus আছে বোতামে। দ্বিতীয়টি: একই form, কিন্তু রং ছাড়া।'])}</p><table><tr><th>${pick(['Check', 'যাচাই'])}</th><th>${pick(['Now', 'এখন'])}</th><th>${pick(['Goal', 'লক্ষ্য'])}</th><th></th></tr>${row(['Text on white', 'সাদার ওপর লেখা'], n(a) + ':1', '4.5:1', a >= 4.5)}${row(['White on button', 'বোতামের ওপর সাদা লেখা'], n(b) + ':1', '4.5:1', b >= 4.5)}${row(['Focus ring on white', 'সাদার ওপর focus ring'], v.ring + ' px, ' + n(r) + ':1', '2 px, 3:1', v.ring >= 2 && r >= 3)}${row(['Button height', 'বোতামের উচ্চতা'], v.height + ' px', '44 px', v.height >= 44)}</table>`;
            },
            tasks: [
                { text: ['Text reaches 4.5:1 on white', 'সাদার ওপর লেখার contrast অন্তত ৪.৫:১ করুন'], hint: ['Keep the colour, make it darker.', 'রং একই রাখুন, শুধু আরও গাঢ় করুন।'], check: v => LabCore.contrast(v.ink, '#ffffff') >= 4.5 },
                { text: ['White text on the button reaches 4.5:1', 'বোতামের সাদা লেখার contrast অন্তত ৪.৫:১ করুন'], hint: ['Light green with white text always fails. Go darker.', 'হালকা সবুজের ওপর সাদা লেখা পড়া যায় না। আরও গাঢ় রং নিন।'], check: v => LabCore.contrast('#ffffff', v.button) >= 4.5 },
                { text: ['The button is easy for a thumb: 44 px or taller', 'বোতামটি এত বড় করুন যাতে আঙুলে সহজে চাপা যায়: অন্তত ৪৪ px উঁচু'], hint: ['Move the height slider.', 'উচ্চতার slider-টি সরান।'], check: v => v.height >= 44 },
                { text: ['A keyboard user can see the focus: 2 px or more, 3:1 or more', 'Keyboard দিয়ে চালালে যেন focus চোখে পড়ে: ring অন্তত ২ px মোটা, contrast অন্তত ৩:১'], hint: ['Both the width and the colour of the ring matter.', 'Ring কত মোটা আর কী রঙের, দুটিই ঠিক করতে হবে।'], check: v => v.ring >= 2 && LabCore.contrast(v.ringcolor, '#ffffff') >= 3 },
                { text: ['The error is clear in the picture without colour', 'রং ছাড়া ছবিতেও যেন ভুলটি বোঝা যায়'], hint: ['Look at the second picture. What still tells you that something is wrong?', 'দ্বিতীয় ছবিটি দেখুন। কোথাও ভুল হয়েছে, তা কী দেখে বুঝবেন?'], check: v => v.error === 'words' }],
            solution: { ink: '#2b3a36', button: '#0b6b57', height: 48, ring: 3, ringcolor: '#0b3d91', error: 'words' },
            after: ['24 px is the smallest target WCAG 2.2 accepts at level AA, and 44 px is a comfortable aim. In a real project, run an automatic check, then use the page with the keyboard yourself.', 'WCAG 2.2-এর level AA-তে অন্তত ২৪ px লাগে, তবে ৪৪ px হলে আরাম। আসল project-এ আগে automatic checker চালান, তারপর নিজে keyboard দিয়ে পেজটি ব্যবহার করে দেখুন।'] },
        { id: 'todo-state', type: 'code', minutes: 15, title: ['A task list with working undo', 'কাজের তালিকা, যেখানে Undo কাজ করে'], fn: 'play',
            goal: ['A practice task app keeps every past version of its list so that Undo can go back. The code changes the old list by mistake, so Undo shows nothing. Write update correctly.', 'অনুশীলনের একটি কাজের তালিকার অ্যাপ Undo-র জন্য আগের প্রতিটি তালিকা রেখে দেয়। কিন্তু code ভুল করে পুরোনো তালিকাটিই বদলে ফেলে, তাই Undo কাজ করে না। update ঠিক করে লিখুন।'],
            learn: ['[...tasks, item] makes a new list with one more item. tasks.map(t => t.id === id ? { ...t, done: !t.done } : t) makes a new list with one item changed.', '[...tasks, item] নতুন একটি তালিকা বানায়, যাতে একটি জিনিস বেশি। tasks.map(t => t.id === id ? { ...t, done: !t.done } : t) নতুন একটি তালিকা বানায়, যাতে একটি জিনিস বদলানো।'],
            starter: `// actions: { type: 'add', id, text }  { type: 'toggle', id }  { type: 'remove', id }  { type: 'clearDone' }
function update(tasks, action) {
  if (action.type === 'add') {
    tasks.push({ id: action.id, text: action.text, done: false }); // changes the old list!
  }
  // TODO: toggle, remove, clearDone
  return tasks;
}

// Keeps every version of the list. No need to change this part.
function play(start, actions) {
  const history = [start];
  for (const action of actions) history.push(update(history[history.length - 1], action));
  return history;
}`,
            solution: `function update(tasks, action) {
  if (action.type === 'add') {
    const text = action.text.trim();
    return text ? [...tasks, { id: action.id, text, done: false }] : tasks;
  }
  if (action.type === 'toggle') return tasks.map(t => t.id === action.id ? { ...t, done: !t.done } : t);
  if (action.type === 'remove') return tasks.filter(t => t.id !== action.id);
  if (action.type === 'clearDone') return tasks.filter(t => !t.done);
  return tasks;
}

function play(start, actions) {
  const history = [start];
  for (const action of actions) history.push(update(history[history.length - 1], action));
  return history;
}`,
            tests: [
                { label: ['Adding a task leaves the old list alone', 'নতুন কাজ যোগ করলে পুরোনো তালিকা আগের মতোই থাকে'], args: [[], [{ type: 'add', id: 1, text: 'Buy rice' }]], want: [[], [{ id: 1, text: 'Buy rice', done: false }]] },
                { label: ['Toggle changes one task, and the old version stays', 'Toggle করলে একটি কাজ বদলায়, আর পুরোনো তালিকা ঠিক থাকে'], args: [[{ id: 1, text: 'Read', done: false }, { id: 2, text: 'Cook', done: false }], [{ type: 'toggle', id: 2 }]], want: [[{ id: 1, text: 'Read', done: false }, { id: 2, text: 'Cook', done: false }], [{ id: 1, text: 'Read', done: false }, { id: 2, text: 'Cook', done: true }]] },
                { label: ['Remove works by id', 'id দিয়ে একটি কাজ মোছা যায়'], args: [[{ id: 1, text: 'Read', done: false }, { id: 2, text: 'Cook', done: true }], [{ type: 'remove', id: 1 }]], want: [[{ id: 1, text: 'Read', done: false }, { id: 2, text: 'Cook', done: true }], [{ id: 2, text: 'Cook', done: true }]] },
                { label: ['Clear done keeps the unfinished ones', 'clearDone চালালে শুধু বাকি কাজগুলো থাকে'], args: [[{ id: 1, text: 'Read', done: true }, { id: 2, text: 'Cook', done: false }, { id: 3, text: 'Run', done: true }], [{ type: 'clearDone' }]], want: [[{ id: 1, text: 'Read', done: true }, { id: 2, text: 'Cook', done: false }, { id: 3, text: 'Run', done: true }], [{ id: 2, text: 'Cook', done: false }]] },
                { label: ['Spaces are trimmed, and an empty task is not added', 'বাড়তি space বাদ যায়, আর ফাঁকা কাজ যোগ হয় না'], args: [[], [{ type: 'add', id: 1, text: '   ' }, { type: 'add', id: 2, text: '  Call home ' }]], want: [[], [], [{ id: 2, text: 'Call home', done: false }]] },
                { label: ['An unknown action changes nothing', 'অচেনা action দিলে কিছুই বদলায় না'], args: [[{ id: 1, text: 'Read', done: false }], [{ type: 'dance' }, { type: 'toggle', id: 9 }]], want: [[{ id: 1, text: 'Read', done: false }], [{ id: 1, text: 'Read', done: false }], [{ id: 1, text: 'Read', done: false }]] }],
            after: ['This function is a reducer. React’s useReducer and libraries such as Redux use the same idea: old state and action in, new state out.', 'এমন function-কে বলে reducer। React-এর useReducer আর Redux-এর মতো library এভাবেই চলে: পুরোনো state আর action ঢোকে, নতুন state বের হয়।'] },
        { id: 'live-search', type: 'web', minutes: 20, title: ['A search that updates as you type', 'লিখতে লিখতেই ফল বদলে যায় এমন search'],
            goal: ['A made-up workshop list has a search box that does nothing. Keep two things in state, and draw the list from them again after every change. This is what React does for you.', 'একটি কাল্পনিক workshop-এর তালিকায় search box আছে, কিন্তু তা কিছুই করে না। State-এ দুটি জিনিস রাখুন, আর কিছু বদলালেই তা থেকে তালিকাটি আবার আঁকুন। React আপনার হয়ে ঠিক এই কাজটিই করে।'],
            learn: ['Event → change state → render(). Never edit the list in three different places. textContent shows text exactly; innerHTML reads it as tags.', 'Event → state বদল → render()। তিন জায়গা থেকে তালিকা বদলাবেন না। textContent লেখাটি যেমন আছে তেমনই দেখায়, কিন্তু innerHTML তা tag ভেবে পড়ে।'],
            starter: `<!doctype html>
<html lang="en">
<style>
  body { font: 16px system-ui, sans-serif; padding: 16px; color: #1d2b28; }
  input[type=search] { font: inherit; padding: 10px; width: min(100%, 300px); }
  li { padding: 6px 0; }
</style>
<body>
<h1>Workshops</h1>
<label for="q">Search</label><br>
<input id="q" type="search">
<label><input id="free" type="checkbox"> Only free ones</label>
<p id="count" role="status"></p>
<ul id="list"></ul>

<script>
const workshops = [
  { title: 'CSS layout for beginners', free: true },
  { title: 'Fix a broken <table>', free: true },
  { title: 'Modern CSS animation', free: false },
  { title: 'JavaScript events', free: true },
  { title: 'React for teams', free: false }
];
const state = { query: '', onlyFree: false };

function render() {
  const list = document.getElementById('list');
  list.innerHTML = workshops.map(w => '<li>' + w.title + '</li>').join('');
  // TODO: use state.query and state.onlyFree
  // TODO: show the count, for example "3 workshops"
}

// TODO: listen to #q and #free, change state, then call render()
render();
</script>
</body>
</html>`,
            solution: `<!doctype html>
<html lang="en">
<style>
  body { font: 16px system-ui, sans-serif; padding: 16px; color: #1d2b28; }
  input[type=search] { font: inherit; padding: 10px; width: min(100%, 300px); }
  li { padding: 6px 0; }
</style>
<body>
<h1>Workshops</h1>
<label for="q">Search</label><br>
<input id="q" type="search">
<label><input id="free" type="checkbox"> Only free ones</label>
<p id="count" role="status"></p>
<ul id="list"></ul>

<script>
const workshops = [
  { title: 'CSS layout for beginners', free: true },
  { title: 'Fix a broken <table>', free: true },
  { title: 'Modern CSS animation', free: false },
  { title: 'JavaScript events', free: true },
  { title: 'React for teams', free: false }
];
const state = { query: '', onlyFree: false };

function render() {
  const word = state.query.trim().toLowerCase();
  const shown = workshops.filter(w => w.title.toLowerCase().includes(word) && (!state.onlyFree || w.free));
  document.getElementById('list').replaceChildren(...shown.map(w => {
    const li = document.createElement('li');
    li.textContent = w.title;
    return li;
  }));
  document.getElementById('count').textContent = shown.length ? shown.length + ' workshops' : 'No workshop found. Try a shorter word.';
}

document.getElementById('q').addEventListener('input', e => { state.query = e.target.value; render(); });
document.getElementById('free').addEventListener('change', e => { state.onlyFree = e.target.checked; render(); });
render();
</script>
</body>
</html>`,
            tasks: [
                { text: ['Show every title exactly, including “<table>”', 'প্রতিটি শিরোনাম যেমন লেখা তেমনই দেখান, “<table>”-সহ'], hint: ['The browser reads <table> as a tag. Create each li and set its textContent.', 'Browser <table>-কে tag ভাবছে। একটি করে li বানান, আর তার textContent বসান।'], check: d => { const l = [...d.querySelectorAll('#list li')].map(x => x.textContent.trim()); return l.length === 5 && l.some(x => x.includes('Fix a broken <table>')) && !d.querySelector('#list table'); } },
                { text: ['Typing “CSS” or “css” leaves two workshops', '“CSS” বা “css” লিখলে দুটি workshop থাকে'], hint: ['Listen for the input event. Compare both texts in lower case.', 'input event শুনুন। মেলানোর আগে দুটি লেখাই ছোট হাতের অক্ষরে আনুন।'], check: d => { const q = d.getElementById('q'), type = x => { q.value = x; q.dispatchEvent(new Event('input', { bubbles: true })); return d.querySelectorAll('#list li').length; }; const a = type('CSS'), b = type('css'), c = type(''); return a === 2 && b === 2 && c === 5; } },
                { text: ['The free filter works together with the search', 'Free filter আর search একসঙ্গে কাজ করে'], hint: ['One filter with both conditions, joined by &&.', 'একটি filter-এই দুটি শর্ত দিন, মাঝে &&।'], check: d => { const q = d.getElementById('q'), f = d.getElementById('free'), set = (x, on) => { q.value = x; q.dispatchEvent(new Event('input', { bubbles: true })); f.checked = on; f.dispatchEvent(new Event('change', { bubbles: true })); return d.querySelectorAll('#list li').length; }; const a = set('css', true), b = set('', true), c = set('', false); return a === 1 && b === 3 && c === 5; } },
                { text: ['Tell the visitor how many were found', 'কয়টি পাওয়া গেল, তা জানান'], hint: ['Put shown.length into #count inside render. role="status" makes screen readers announce it.', 'render-এর ভেতরে shown.length-এর মান #count-এ বসান। role="status" থাকায় screen reader তা পড়ে শোনায়।'], check: d => { const q = d.getElementById('q'), type = x => { q.value = x; q.dispatchEvent(new Event('input', { bubbles: true })); return d.getElementById('count').textContent; }; const a = type('css'), b = type(''); return /\b2\b/.test(a) && /\b5\b/.test(b); } },
                { text: ['When nothing matches, say so in words', 'কিছু না মিললে কথাটি লিখে জানান'], hint: ['An empty screen looks broken. Write a short sentence in #count when the list is empty.', 'ফাঁকা screen দেখলে মনে হয় কিছু নষ্ট হয়েছে। তালিকা ফাঁকা হলে #count-এ ছোট একটি বাক্য লিখুন।'], check: d => { const q = d.getElementById('q'); q.value = 'zzz'; q.dispatchEvent(new Event('input', { bubbles: true })); const n = d.querySelectorAll('#list li').length, t = d.getElementById('count').textContent; q.value = ''; q.dispatchEvent(new Event('input', { bubbles: true })); return n === 0 && t.replace(/[^\p{L}]/gu, '').length >= 8; } }],
            after: ['The filtered list was never stored. It was worked out from the state each time, so the box, the filter and the count can never disagree.', 'বাছাই করা তালিকা আপনি কোথাও জমা রাখেননি, প্রতিবার state থেকে হিসাব করেছেন। তাই search box, filter আর সংখ্যা, তিনটি সব সময় মিলে যাবে।'] },
        { id: 'page-speed', type: 'studio', minutes: 10, title: ['Make a slow page fast', 'ধীর পেজকে দ্রুত করুন'],
            goal: ['A practice travel page takes many seconds on a slow phone connection. Decide what to send, and in which order. The numbers come from a simple model, not from a real site.', 'অনুশীলনের একটি ভ্রমণের পেজ ধীর মোবাইল connection-এ খুলতে অনেক সেকেন্ড লাগে। কী কী পাঠাবেন আর কোনটি আগে পাঠাবেন, ঠিক করুন। সংখ্যাগুলো কোনো আসল সাইটের নয়, সহজ একটি model থেকে নেওয়া।'],
            learn: ['Time is about size divided by speed. Anything the browser must finish first pushes the main picture later. A good LCP is 2.5 seconds or less.', 'File-এর আকারকে গতি দিয়ে ভাগ করলে মোটামুটি সময়টা পাওয়া যায়। Browser-কে যা আগে শেষ করতে হয়, তার জন্যই মূল ছবি দেরিতে আসে। LCP ২.৫ সেকেন্ড বা তার কম হলে ভালো।'],
            controls: [
                { id: 'width', label: ['Width of the photos you send', 'পাঠানো ছবি কত চওড়া'], type: 'range', min: 200, max: 3200, step: 100, value: 2800, unit: ['px', 'px'] },
                { id: 'format', label: ['Photo format', 'ছবির format'], type: 'select', value: 'jpeg', options: [{ id: 'jpeg', text: ['JPEG', 'JPEG'] }, { id: 'webp', text: ['WebP', 'WebP'] }, { id: 'avif', text: ['AVIF', 'AVIF'] }] },
                { id: 'js', label: ['JavaScript sent', 'কত JavaScript পাঠানো হচ্ছে'], type: 'range', min: 80, max: 1200, step: 20, value: 700, unit: ['KB', 'KB'] },
                { id: 'defer', label: ['Load JavaScript with defer', 'JavaScript-এ defer দিন'], type: 'check', value: false },
                { id: 'lazy', label: ['Load the 6 lower photos only when needed', 'নিচের ৬টি ছবি শুধু দরকার হলেই আনুন'], type: 'check', value: false }],
            view(v, pick) {
                const m = speed(v), W = 460, end = Math.max(4, Math.ceil(m.lcp + 0.5)), x = s => 20 + s / end * (W - 40), bn = pick(['e', 'b']) === 'b', num = (n, d = 1) => bn ? n.toLocaleString('bn-BD', { minimumFractionDigits: d, maximumFractionDigits: d }) : n.toFixed(d);
                let at = 0; const bars = m.steps.map((s, i) => { const from = at; at += s.time; const y = 30 + i * 40, wide = Math.max(2, x(at) - x(from)); return `<text x="20" y="${y}" font-size="14" fill="var(--ink)" stroke="var(--card)" stroke-width="4" paint-order="stroke">${pick(s.name)}: ${num(s.time)} ${pick(['s', 'সে.'])}</text><rect x="${x(from).toFixed(1)}" y="${y + 6}" width="${wide.toFixed(1)}" height="14" rx="4" fill="${s.main ? 'var(--accent)' : 'var(--ink-soft)'}"/>`; }).join('');
                const h = 30 + m.steps.length * 40 + 34, limit = x(2.5), blur = Math.max(0, (720 - v.width) / 130);
                return `<svg viewBox="0 0 ${W} ${h}" width="100%" role="img" aria-label="${pick(['Loading timeline', 'কখন কী load হচ্ছে'])}"><rect x="${limit.toFixed(1)}" y="0" width="${(W - limit).toFixed(1)}" height="${h - 24}" fill="#c62828" opacity=".08"/><line x1="${limit.toFixed(1)}" x2="${limit.toFixed(1)}" y1="0" y2="${h - 24}" stroke="#c62828" stroke-dasharray="4 4" stroke-width="2"/><text x="${limit.toFixed(1)}" y="${h - 6}" font-size="14" fill="var(--ink)" text-anchor="middle">${pick(['2.5 s', '২.৫ সে.'])}</text>${bars}</svg><div style="display:flex;gap:18px;flex-wrap:wrap;align-items:center;margin-top:10px"><svg viewBox="0 0 180 120" style="width:180px;border-radius:10px"><g style="filter:blur(${blur.toFixed(1)}px)"><rect width="180" height="120" fill="#9fd3ec"/><circle cx="140" cy="28" r="13" fill="#ffd45e"/><path d="M0 80 L45 40 L85 78 L120 48 L180 90 V120 H0z" fill="#2f7d5b"/><path d="M0 98 q45 -14 90 0 t90 0 V120 H0z" fill="#2a6f9e"/></g></svg><p style="margin:0"><b>${pick(['Main photo appears after', 'মূল ছবি আসে'])} ${num(m.lcp)} ${pick(['seconds', 'সেকেন্ড পরে'])}</b><br>${pick(['One photo', 'একটি ছবি'])}: ${num(m.photo, 0)} KB<br>${pick(['Whole first load', 'প্রথমবারে মোট নামে'])}: ${num(m.total, 0)} KB</p></div><p style="font-size:13px;color:var(--ink-soft)">${pick(['Model: 200 KB per second, 0.45 s to connect, one file at a time, made-up average photo sizes. Real browsers load several files together.', 'এই model-এ ধরা হয়েছে: সেকেন্ডে ২০০ KB নামে, connect হতে ০.৪৫ সেকেন্ড লাগে, একবারে একটি file আসে, আর ছবির আকার কাল্পনিক গড়। আসল browser একসঙ্গে কয়েকটি file আনে।'])}</p>`;
            },
            tasks: [
                { text: ['Stop JavaScript from blocking the first view', 'JavaScript-এর জন্য যেন পেজের প্রথম অংশ আটকে না থাকে'], hint: ['One checkbox moves the JavaScript bar out of the way.', 'একটি checkbox-এ টিক দিলেই JavaScript-এর bar সরে যায়।'], check: v => v.defer },
                { text: ['Keep the photo sharp: at least 720 px, for a 360 px space on a 2x screen', 'ছবি যেন পরিষ্কার থাকে: অন্তত ৭২০ px, কারণ জায়গাটি ৩৬০ px আর screen 2x'], hint: ['Go down from 2800, but watch the small picture get blurry below 720.', '২৮০০ থেকে কমাতে থাকুন। ৭২০-এর নিচে গেলে ছোট ছবিটি কীভাবে ঝাপসা হয়, দেখুন।'], check: v => v.width >= 720 && v.width <= 1100 },
                { text: ['The main photo appears within 2.5 seconds', 'মূল ছবি ২.৫ সেকেন্ডের মধ্যে আনুন'], hint: ['Look for the longest bar and shorten that one first.', 'সবচেয়ে লম্বা bar খুঁজে বের করুন, আর সেটিই আগে ছোট করুন।'], check: v => speed(v).lcp <= 2.5 },
                { text: ['The whole first load is 400 KB or less', 'প্রথমবারে মোট ৪০০ KB-র বেশি নামবে না'], hint: ['Photos below the screen can wait. Then look at the format and at the JavaScript.', 'Screen-এর নিচের ছবিগুলো পরে আনলেও চলে। তারপর format আর JavaScript দেখুন।'], check: v => speed(v).total <= 400 }],
            solution: { width: 800, format: 'webp', js: 220, defer: true, lazy: true },
            after: ['Always start with the longest bar. On a real page, Lighthouse in Chrome shows the same kind of picture, and you should test on a real cheap phone too.', 'সব সময় সবচেয়ে লম্বা bar থেকে শুরু করুন। আসল পেজে Chrome-এর Lighthouse এমন ছবিই দেখায়। সঙ্গে কম দামের একটি আসল ফোনেও চালিয়ে দেখুন।'] },
        { id: 'dialog-focus', type: 'web', minutes: 45, title: ['A dialog that nobody gets lost in', 'এমন dialog, যেখানে কেউ আটকে যান না'],
 goal: ['A made-up library asks “Return this book?” in a box that keyboard users cannot reach or leave. Make it work for everyone.', 'একটি কাল্পনিক library একটি বাক্সে জিজ্ঞেস করে “বইটি ফেরত দেবেন?”। কিন্তু keyboard দিয়ে সেখানে ঢোকা যায় না, বের হওয়াও যায় না। সবার জন্য এটি ঠিক করুন।'],
 learn: ['The native dialog element does most of the work: showModal() moves focus in, closes on Escape and blocks the page behind. When it closes, the browser puts focus back on the opener. You still give it a name and choose where focus starts.', 'Browser-এর নিজের dialog element বেশির ভাগ কাজ করে দেয়। showModal() দিলে focus ভেতরে যায়, Escape চাপলে বন্ধ হয়, আর পেছনের পেজে কিছু করা যায় না। বন্ধ হলে focus আগের বোতামে ফেরে। আপনাকে শুধু dialog-এর নাম দিতে হবে, আর ঠিক করতে হবে focus কোথায় শুরু হবে।'],
 after: ['Use what the browser gives before you write your own. Then test with Tab, Shift+Tab and Escape, every time.', 'নিজে লেখার আগে browser-এ যা আছে তা-ই ব্যবহার করুন। তারপর প্রতিবার Tab, Shift+Tab আর Escape চেপে দেখুন।'],
 starter: `<style>
  body { font: 16px sans-serif; padding: 16px; }
  #box { display: none; border: 2px solid #246; padding: 16px; margin-top: 12px; }
</style>
<h1>My books</h1>
<div id="open" onclick="document.getElementById('box').style.display='block'">Return book</div>
<div id="box">
  <h2 id="title">Return this book?</h2>
  <p>You can borrow it again tomorrow.</p>
  <span id="yes">Yes, return it</span>
  <span id="no" onclick="document.getElementById('box').style.display='none'">Cancel</span>
</div>
<p id="status"></p>`,
 solution: `<style>
  body { font: 16px sans-serif; padding: 16px; }
  dialog { border: 2px solid #246; padding: 16px; }
</style>
<h1>My books</h1>
<button id="open" type="button">Return book</button>
<dialog id="box" aria-labelledby="title">
  <h2 id="title">Return this book?</h2>
  <p>You can borrow it again tomorrow.</p>
  <button id="yes" type="button">Yes, return it</button>
  <button id="no" type="button" autofocus>Cancel</button>
</dialog>
<p id="status" role="status"></p>
<script>
  const box = document.getElementById('box');
  document.getElementById('open').addEventListener('click', () => box.showModal());
  document.getElementById('no').addEventListener('click', () => box.close());
  document.getElementById('yes').addEventListener('click', () => {
    document.getElementById('status').textContent = 'Book returned.';
    box.close();
  });
</script>`,
 tasks: [
 { text: ['Make #open, #yes and #no real buttons.', '#open, #yes আর #no-কে সত্যিকারের button বানান।'], hint: ['A clickable div cannot be reached with Tab.', 'div-এ click করা গেলেও Tab দিয়ে সেখানে যাওয়া যায় না।'], check: doc => ['open', 'yes', 'no'].every(id => doc.getElementById(id)?.tagName === 'BUTTON') },
 { text: ['#box opens as a modal dialog when the button is pressed.', 'বোতাম চাপলে #box একটি modal dialog হিসেবে খোলে।'], hint: ['Use a dialog element and showModal().', 'dialog element আর showModal() ব্যবহার করুন।'], check: doc => { const box = doc.getElementById('box'); if (box?.tagName !== 'DIALOG') return false; if (box.open) box.close(); doc.getElementById('open').click(); const ok = box.open && box.matches(':modal'); box.close(); return ok; } },
 { text: ['The dialog has a name, taken from its heading.', 'Dialog-এর একটি নাম আছে, আর তা এসেছে ভেতরের heading থেকে।'], hint: ['aria-labelledby points to the id of the heading.', 'aria-labelledby-তে heading-এর id লিখতে হয়।'], check: doc => { const box = doc.getElementById('box'), id = box?.getAttribute('aria-labelledby'); return Boolean(id && /return/i.test(doc.getElementById(id)?.textContent || '')); } },
 { text: ['When it opens, focus lands on Cancel, so a careless Enter does not return the book.', 'খুললে focus থাকে Cancel-এ, যাতে ভুল করে Enter চাপলে বই ফেরত না হয়ে যায়।'], hint: ['The autofocus attribute works inside a dialog.', 'Dialog-এর ভেতরে autofocus attribute কাজ করে।'], check: doc => doc.getElementById('box')?.tagName === 'DIALOG' && doc.getElementById('no')?.autofocus === true && !doc.getElementById('yes')?.autofocus && !doc.querySelector('[tabindex]:not([tabindex="0"]):not([tabindex="-1"])') },
 { text: ['Cancel closes the dialog and changes nothing. Escape must also be allowed to close it.', 'Cancel চাপলে dialog বন্ধ হয়, কিছুই বদলায় না। Escape চাপলেও যেন বন্ধ হয়।'], hint: ['box.close() closes it. Do not stop the cancel event.', 'box.close() দিলে বন্ধ হয়। cancel event আটকাবেন না।'], check: (doc, win) => { const box = doc.getElementById('box'), s = doc.getElementById('status'); if (box?.tagName !== 'DIALOG' || !s) return false; const old = s.textContent; doc.getElementById('open').click(); if (!box.open) return false; const free = box.dispatchEvent(new win.Event('cancel', { cancelable: true })); if (!box.open) doc.getElementById('open').click(); doc.getElementById('no').click(); return free && !box.open && s.textContent === old; } },
 { text: ['Yes closes the dialog and #status says that the book was returned. A screen reader must hear it.', 'Yes চাপলে dialog বন্ধ হয়, আর #status-এ লেখা আসে যে বই ফেরত হয়েছে। Screen reader-ও যেন তা পড়ে শোনায়।'], hint: ['Give #status role="status" before the text changes.', 'লেখা বদলানোর আগেই #status-এ role="status" দিয়ে রাখুন।'], check: async (doc, win) => { const box = doc.getElementById('box'), s = doc.getElementById('status'); if (box?.tagName !== 'DIALOG' || !s) return false; doc.getElementById('open').click(); doc.getElementById('yes').click(); await new Promise(r => win.setTimeout(r, 60)); return !box.open && /return/i.test(s.textContent) && (s.getAttribute('role') === 'status' || s.getAttribute('aria-live') === 'polite'); } }] },
        { id: 'long-list', type: 'code', minutes: 40, title: ['Scroll 50,000 rows without freezing', '৫০,০০০ সারি scroll করুন, পেজ যেন না আটকায়'],
 goal: ['A made-up exam site shows 50,000 results and phones freeze. Work out which rows to draw for a scroll position, when rows have different heights.', 'একটি কাল্পনিক পরীক্ষার সাইটে ৫০,০০০ জনের ফল আছে, খুললেই ফোন আটকে যায়। সব সারির উচ্চতা সমান নয়। কতটুকু scroll করলে কোন কোন সারি আঁকতে হবে, তা বের করুন।'],
 learn: ['Keep a list of where every row starts (running total). A binary search finds the first visible row in about 16 steps for 50,000 rows. Draw from there to the bottom of the window, plus a few extra rows on both sides.', 'কোন সারি কোথায় শুরু, তার একটি তালিকা রাখুন (উচ্চতাগুলো একে একে যোগ করে)। Binary search দিয়ে ৫০,০০০ সারির মধ্যে চোখে পড়া প্রথম সারিটি প্রায় ১৬ ধাপেই পাওয়া যায়। সেখান থেকে window-এর নিচ পর্যন্ত আঁকুন, আর দুই পাশে বাড়তি কয়েকটি রাখুন।'],
 after: ['List libraries do this for you. Knowing the maths helps when rows jump or the scrollbar lies. If you can show pages instead, that is simpler still.', 'তৈরি library-ও এই কাজ করে দেয়। তবে হিসাবটি জানা থাকলে সারি লাফালে বা scrollbar ভুল দেখালে কারণ খুঁজে পাবেন। তালিকাটি কয়েক পেজে ভাগ করা গেলে তা আরও সহজ।'],
 fn: 'visible', starter: `// heights: height of each row in px. top: px scrolled. view: window height in px. extra: spare rows
// Return { first, last, before, after }
//  first, last: row numbers to draw, extra rows included, inside the list
//  before, after: px of empty space above the first and below the last drawn row
// A row is visible when some part of it lies strictly inside the window. For an empty list first and last are -1.
// If top is past the end, behave as if scrolled to the very end.
function visible(heights, top, view, extra) {
  return { first: 0, last: heights.length - 1, before: 0, after: 0 };
}`,
 solution: `function visible(heights, top, view, extra) {
  const n = heights.length;
  if (!n) return { first: -1, last: -1, before: 0, after: 0 };
  const start = [0];
  for (const h of heights) start.push(start[start.length - 1] + h);
  const total = start[n], y = Math.max(0, Math.min(top, total - view));
  const find = px => { // last row whose start is <= px
    let lo = 0, hi = n - 1;
    while (lo < hi) { const mid = Math.ceil((lo + hi) / 2); if (start[mid] <= px) lo = mid; else hi = mid - 1; }
    return lo;
  };
  let first = find(y), last = find(y + view);
  if (start[last] >= y + view && last > first) last -= 1;
  first = Math.max(0, first - extra); last = Math.min(n - 1, last + extra);
  return { first, last, before: start[first], after: total - start[last + 1] };
}`,
 tests: [
 { args: [[10, 10, 10, 10, 10], 0, 20, 0], want: { first: 0, last: 1, before: 0, after: 30 }, label: ['At the top: two rows fit exactly', 'একদম শুরুতে: ঠিক দুটি সারি ধরে'] },
 { args: [[10, 10, 10, 10, 10], 15, 20, 0], want: { first: 1, last: 3, before: 10, after: 10 }, label: ['Half a row at both ends still counts', 'দুই পাশে আধা দেখা যাওয়া সারিও গুনতে হয়'] },
 { args: [[10, 50, 10, 10, 100, 10], 60, 20, 1], want: { first: 1, last: 4, before: 10, after: 10 }, label: ['Different heights and one extra row', 'আলাদা আলাদা উচ্চতা, আর বাড়তি একটি সারি'] },
 { args: [[10, 10, 10], 999, 20, 0], want: { first: 1, last: 2, before: 10, after: 0 }, label: ['Scrolled past the end after a filter', 'Filter করার পর scroll শেষ সারিরও নিচে চলে গেছে'] },
 { args: [[10, 10], 0, 500, 5], want: { first: 0, last: 1, before: 0, after: 0 }, label: ['A short list in a tall window', 'লম্বা window-তে ছোট তালিকা'] },
 { args: [[], 0, 100, 2], want: { first: -1, last: -1, before: 0, after: 0 }, label: ['An empty list', 'ফাঁকা তালিকা'] }] }
    ]
});
}
