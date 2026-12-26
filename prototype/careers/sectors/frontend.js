// Sector: frontend development. The web labs run the learner's own page in a sealed frame; every shop, club and number is made up.
{
// The simple loading model of the page-speed lab: sizes in KB, times in seconds.
const speed = v => {
    const bits = { jpeg: 1.2, webp: 0.9, avif: 0.7 }[v.format], photo = v.width * (v.width / 1.5) * bits / 8 / 1000, rate = 200;
    const steps = [{ name: ['Connect', 'Connect হওয়া'], time: 0.45 }, { name: ['HTML and CSS (40 KB)', 'HTML ও CSS (৪০ KB)'], time: 40 / rate }];
    if (!v.defer) steps.push({ name: ['JavaScript, download and run', 'JavaScript নামানো ও চালানো'], time: v.js / rate + v.js / 1000 });
    steps.push({ name: ['Main photo', 'মূল ছবি'], time: photo / rate, main: true });
    return { steps, photo, lcp: steps.reduce((a, s) => a + s.time, 0), total: 40 + v.js + photo * (v.lazy ? 1 : 7) };
};
SkillSectors.add({
    id: 'frontend', checkedOn: '2026-12-23',
    intro: ['Turn a design into a page that works on every phone, for every person. You learn HTML, CSS and JavaScript first, then a framework.', 'একটি ডিজাইনকে এমন পেজে রূপ দিন, যা সব ফোনে ও সব মানুষের জন্য কাজ করে। আগে শিখবেন HTML, CSS ও JavaScript, তারপর framework।'],
    jobs: ['Junior frontend developer, React developer, web developer, UI developer.', 'জুনিয়র frontend developer, React developer, web developer, UI developer।'],
    start: ['No coding experience is needed. A laptop and a browser are enough.', 'আগে কোড লেখার অভিজ্ঞতা লাগবে না। একটি ল্যাপটপ ও browser থাকলেই হবে।'],
    university: { buet: ['CSE425 Human Computer Interaction', 'CSE213 Software Engineering', 'CSE107 Object Oriented Programming Language'], du: ['CSE 3103 Web Engineering and Technology', 'CSE 4251 Human Computer Interaction', 'CSE 3102 Software Design and Development Project'] },
    resources: {
        mdn: { name: 'Learn web development: core modules', by: 'MDN', kind: 'course', access: 'free', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core' },
        mdnjs: { name: 'Dynamic scripting with JavaScript', by: 'MDN', kind: 'course', access: 'free', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting' },
        fccweb: { name: 'Responsive Web Design certification', by: 'freeCodeCamp', kind: 'course', access: 'account', url: 'https://www.freecodecamp.org/learn/responsive-web-design-v9/', note: ['Free, including the certificate. An account keeps your progress', 'Certificate-সহ বিনামূল্যে। Account থাকলে অগ্রগতি জমা থাকে'] },
        webhtml: { name: 'Learn HTML', by: 'web.dev (Google)', kind: 'course', access: 'free', url: 'https://web.dev/learn/html' },
        webforms: { name: 'Learn Forms', by: 'web.dev (Google)', kind: 'course', access: 'free', url: 'https://web.dev/learn/forms' },
        webcss: { name: 'Learn CSS', by: 'web.dev (Google)', kind: 'course', access: 'free', url: 'https://web.dev/learn/css' },
        froggy: { name: 'Flexbox Froggy', by: 'Codepip', kind: 'lab', access: 'free', url: 'https://codepip.com/games/flexbox-froggy/' },
        garden: { name: 'Grid Garden', by: 'Codepip', kind: 'lab', access: 'free', url: 'https://cssgridgarden.com/' },
        mentor: { name: 'Frontend Mentor challenges', by: 'Frontend Mentor', kind: 'lab', access: 'mixed', url: 'https://www.frontendmentor.io/guides/free-vs-premium-challenges', note: ['Free challenges come with JPEG designs. Premium challenges and Figma files need a paid Pro plan', 'Free challenge-এ JPEG ডিজাইন থাকে। Premium challenge ও Figma file-এর জন্য টাকা দিয়ে Pro নিতে হয়'] },
        weba11y: { name: 'Learn Accessibility', by: 'web.dev (Google)', kind: 'course', access: 'free', url: 'https://web.dev/learn/accessibility' },
        bad: { name: 'Before and After Demonstration', by: 'W3C Web Accessibility Initiative', kind: 'lab', access: 'free', url: 'https://www.w3.org/WAI/demos/bad/', note: ['The same site twice: once with barriers, once repaired', 'একই সাইট দুইবার: একবার সমস্যাসহ, একবার ঠিক করা'] },
        exjs: { name: 'JavaScript track', by: 'Exercism', kind: 'lab', access: 'account', url: 'https://exercism.org/tracks/javascript' },
        ttt: { name: 'Tutorial: Tic-Tac-Toe', by: 'React', kind: 'lab', access: 'free', url: 'https://react.dev/learn/tutorial-tic-tac-toe' },
        thinking: { name: 'Thinking in React', by: 'React', kind: 'docs', access: 'free', url: 'https://react.dev/learn/thinking-in-react' },
        reactstate: { name: 'Reacting to Input with State', by: 'React', kind: 'lab', access: 'free', url: 'https://react.dev/learn/reacting-to-input-with-state' },
        webperf: { name: 'Learn Performance', by: 'web.dev (Google)', kind: 'course', access: 'free', url: 'https://web.dev/learn/performance' },
        webtest: { name: 'Learn Testing', by: 'web.dev (Google)', kind: 'course', access: 'free', url: 'https://web.dev/learn/testing' },
        gitgame: { name: 'Learn Git Branching', by: 'Peter Cottle and contributors', kind: 'lab', access: 'free', url: 'https://pcottle.github.io/learnGitBranching/' },
        odin: { name: 'Full Stack JavaScript path', by: 'The Odin Project', kind: 'course', access: 'free', url: 'https://www.theodinproject.com/paths/full-stack-javascript' },
        roadmap: { name: 'Frontend beginner roadmap', by: 'roadmap.sh', kind: 'docs', access: 'free', url: 'https://roadmap.sh/frontend-beginner' },
        meta: { name: 'Meta Front-End Developer Professional Certificate', by: 'Meta on Coursera', kind: 'cert', access: 'paid', url: 'https://www.coursera.org/professional-certificates/meta-front-end-developer', note: ['The certificate needs a paid Coursera subscription after a 7-day trial', 'Certificate-এর জন্য ৭ দিনের trial-এর পর Coursera-র টাকা দেওয়া subscription লাগে'] }
    },
    modules: [
        { id: 'html', level: 1, title: ['HTML that says what it means', 'HTML: প্রতিটি অংশের সঠিক অর্থ'],
            why: ['Good HTML gives you keyboard use, screen reader support and mobile keyboards without extra work.', 'ভালো HTML লিখলে keyboard, screen reader ও মোবাইলের সঠিক keyboard বাড়তি কাজ ছাড়াই পাওয়া যায়।'],
            plan: [
                { days: 3, text: ['Tags with meaning: headings, lists, links, images, tables, main, nav. Rebuild three news pages without any CSS.', 'মানে আছে এমন tag: heading, list, link, ছবি, table, main, nav। CSS ছাড়া তিনটি খবরের পাতা আবার বানান।'] },
                { days: 3, text: ['Forms: labels, types, groups, errors, autofill. Do the lab, then use your form with the keyboard only and with a screen reader.', 'Form: label, type, group, error, autofill। ল্যাবটি করুন, তারপর শুধু keyboard ও screen reader দিয়ে form ব্যবহার করুন।'] },
                { days: 1, text: ['Check all your pages with the official HTML checker until there are no errors. Learn what each error meant.', 'Official HTML checker দিয়ে সব পাতা error শূন্য করুন। প্রতিটি error-এর মানে জানুন।'] }],
            build: ['A three-page site for a school club: valid HTML, a real contact form, sensible headings.', 'স্কুল ক্লাবের তিন পাতার site: সঠিক HTML, আসল contact form, গোছানো heading।'],
            done: [
                ['Write a form from memory with correct labels', 'না দেখে সঠিক label-সহ form লিখতে পারেন'],
                ['Choose the right tag without asking', 'জিজ্ঞেস না করে সঠিক tag বাছেন'],
                ['Read a page aloud from its headings alone', 'শুধু heading দেখে পাতা বোঝাতে পারেন']],
            concepts: [
                { name: ['Semantic tags', 'Semantic tag'], text: ['main, nav, h1, button and form name the job of each part. A div names nothing.', 'main, nav, h1, button ও form বলে দেয় কোন অংশের কী কাজ। div কিছুই বলে না।'] },
                { name: ['Labels', 'Label'], text: ['A label joined to a field with for and id is read aloud, and tapping it moves you into the field.', 'for ও id দিয়ে field-এর সঙ্গে জোড়া label screen reader পড়ে শোনায়, আর label-এ চাপ দিলে field খুলে যায়।'] },
                { name: ['Input types', 'Input-এর ধরন'], text: ['type="tel" opens the number keyboard on a phone. autocomplete lets the browser fill in known details.', 'type="tel" দিলে ফোনে সংখ্যার keyboard আসে। autocomplete দিলে browser জানা তথ্য নিজে বসাতে পারে।'] },
                { name: ['Headings', 'Heading'], text: ['One h1 for the page, then h2 and h3 in order, like the chapters of a book.', 'পেজে একটি h1, তারপর ক্রমে h2 ও h3, ঠিক বইয়ের অধ্যায়ের মতো।'] }],
            labs: ['accessible-form'],
            practice: [{ key: 'webhtml', do: ['Read the chapters on document structure and headings, and copy the examples by hand.', 'Document structure ও heading-এর অধ্যায় পড়ুন, উদাহরণগুলো নিজে লিখে দেখুন।'] }, { key: 'webforms', do: ['Learn labels, validation and autofill, one short chapter at a time.', 'Label, validation ও autofill শিখুন, একবারে ছোট একটি অধ্যায়।'] }, { key: 'fccweb', do: ['Start this certification. It covers this module and the next two.', 'এই certification শুরু করুন। এই মডিউল ও পরের দুটির বিষয় এতে আছে।'] }] },
        { id: 'css', level: 1, title: ['CSS and layouts that fit every screen', 'CSS: সব স্ক্রিনে মানানসই layout'],
            why: ['Many visitors arrive on a small phone. A layout that breaks there loses them.', 'অনেক দর্শক ছোট ফোন থেকে আসেন। সেখানে layout ভেঙে গেলে তাঁরা চলে যান।'],
            plan: [
                { days: 3, text: ['Selectors, cascade, box model, units, variables. Copy five small components from sites you like, by eye.', 'Selector, cascade, box model, unit, variable। পছন্দের site থেকে দেখে দেখে পাঁচটি ছোট component বানান।'] },
                { days: 3, text: ['Finish Flexbox Froggy and Grid Garden. Build ten layouts, each at 320, 768 and 1200 px.', 'Flexbox Froggy ও Grid Garden শেষ করুন। দশটি layout বানান, প্রতিটি ৩২০, ৭৬৮ ও ১২০০ px-এ।'] },
                { days: 3, text: ['Do the lab, then two Frontend Mentor pages. Add dark mode and a print style.', 'ল্যাবটি করুন, তারপর Frontend Mentor-এর দুটি পাতা। Dark mode ও print style যোগ করুন।'] }],
            build: ['Your club site with full design: phone first, dark mode, no sideways scroll at 320 px.', 'পুরো design-সহ ক্লাবের site: আগে ফোন, dark mode, ৩২০ px-এ পাশে scroll নেই।'],
            done: [
                ['Explain why a rule does not apply', 'কোনো CSS নিয়ম কেন কাজ করছে না বলতে পারেন'],
                ['Choose flex or grid in a second', 'এক সেকেন্ডে flex নাকি grid বাছেন'],
                ['Build a layout from a picture without a framework', 'Framework ছাড়া ছবি দেখে layout বানাতে পারেন']],
            concepts: [
                { name: ['Box model', 'Box model'], text: ['Every element is a box: content, padding, border, margin. box-sizing: border-box keeps padding inside the width.', 'প্রতিটি element একটি বাক্স: content, padding, border, margin। box-sizing: border-box দিলে padding width-এর ভেতরেই থাকে।'] },
                { name: ['Flexbox', 'Flexbox'], text: ['For one direction: a menu, a row of buttons, or a card whose button stays at the bottom.', 'এক দিকের সাজানোর জন্য: menu, বোতামের সারি, বা এমন card যার বোতাম সবসময় নিচে থাকে।'] },
                { name: ['Grid', 'Grid'], text: ['For rows and columns together. auto-fit with minmax makes as many columns as fit.', 'সারি ও column একসঙ্গে সাজানোর জন্য। auto-fit ও minmax দিলে যতগুলো column আঁটে ততগুলোই হয়।'] },
                { name: ['Mobile first', 'Mobile first'], text: ['Write the small screen first, then add space for larger ones. Avoid fixed widths in px.', 'আগে ছোট স্ক্রিনের জন্য লিখুন, পরে বড় স্ক্রিনের জন্য বাড়ান। px-এ বাঁধা width এড়িয়ে চলুন।'] }],
            labs: ['responsive-cards'],
            practice: [{ key: 'froggy', do: ['Play every level to learn flexbox.', 'Flexbox শিখতে সব level খেলুন।'] }, { key: 'garden', do: ['Do the same for grid.', 'Grid-এর জন্যও একইভাবে খেলুন।'] }, { key: 'webcss', do: ['Read box model, flexbox, grid and spacing.', 'Box model, flexbox, grid ও spacing পড়ুন।'] }, { key: 'mentor', do: ['Build one free “newbie” challenge from its picture.', 'ছবি দেখে একটি free “newbie” challenge বানান।'] }] },
        { id: 'accessible-design', level: 1, title: ['Design for every eye and hand', 'সব চোখ ও সব হাতের জন্য ডিজাইন'],
            why: ['Grey text, tiny buttons and hidden focus make a page impossible for some people and tiring for everyone.', 'হালকা লেখা, ছোট বোতাম ও অদৃশ্য focus কারও জন্য পেজ অচল করে দেয়, আর সবাইকেই ক্লান্ত করে।'],
            plan: [
                { days: 2, text: ['Do the lab. Check contrast, focus, target size and zoom at 200% on three public sites and write what you found.', 'ল্যাবটি করুন। তিনটি public site-এ contrast, focus, target size ও ২০০% zoom দেখে কী পেলেন লিখুন।'] },
                { days: 2, text: ['Fix the W3C “before” demo page, then compare with their “after” page.', 'W3C-এর “before” demo পাতা ঠিক করুন, তারপর তাদের “after” পাতার সঙ্গে মেলান।'] }],
            build: ['An accessibility report on your own site with ten checks and the fixes you made.', 'নিজের site-এর accessibility report: দশটি যাচাই ও আপনার করা সমাধান।'],
            done: [
                ['Use your site without a mouse', 'Mouse ছাড়া নিজের site ব্যবহার করতে পারেন'],
                ['Pick colours that pass, first try', 'প্রথম চেষ্টায় পাস করা রং বাছেন'],
                ['Name three people your page would shut out', 'আপনার পাতা কোন তিনজনকে বাদ দেবে বলতে পারেন']],
            concepts: [
                { name: ['Contrast', 'Contrast'], text: ['WCAG asks for at least 4.5:1 between normal text and its background, and 3:1 for large text.', 'WCAG অনুযায়ী সাধারণ লেখা ও background-এর contrast অন্তত ৪.৫:১, বড় লেখায় ৩:১ হতে হবে।'] },
                { name: ['Keyboard focus', 'Keyboard focus'], text: ['Someone who presses Tab must see where they are. Never remove the outline without a better one.', 'যিনি Tab চাপেন তাঁকে দেখতে হবে তিনি কোথায়। ভালো বিকল্প না দিয়ে outline সরাবেন না।'] },
                { name: ['Target size', 'চাপার জায়গা'], text: ['WCAG 2.2 sets 24 by 24 px as the minimum at level AA. About 44 px is far easier for a thumb.', 'WCAG 2.2-এর level AA-তে ন্যূনতম ২৪ × ২৪ px। বুড়ো আঙুলের জন্য প্রায় ৪৪ px অনেক সহজ।'] },
                { name: ['Colour is not enough', 'শুধু রং যথেষ্ট নয়'], text: ['Show an error with words or an icon too, because some people cannot tell red from green.', 'ভুল দেখাতে রঙের সঙ্গে লেখা বা চিহ্নও দিন, কারণ অনেকে লাল ও সবুজ আলাদা করতে পারেন না।'] }],
            labs: ['contrast-focus'],
            practice: [{ key: 'bad', do: ['Use only the Tab key on the “before” pages, then on the “after” pages.', 'প্রথমে “before” পেজে, পরে “after” পেজে শুধু Tab key দিয়ে চলুন।'] }, { key: 'weba11y', do: ['Read colour and contrast, keyboard focus, and forms.', 'Colour and contrast, keyboard focus ও forms পড়ুন।'] }] },
        { id: 'javascript', level: 1, title: ['JavaScript: data that changes', 'JavaScript: বদলে যাওয়া data'],
            why: ['Every framework is JavaScript underneath. Time spent here pays back in all of them.', 'সব framework-এর ভেতরে আছে JavaScript। এখানে দেওয়া সময় প্রতিটিতে কাজে লাগে।'],
            plan: [
                { days: 4, text: ['Values, functions, arrays, objects, loops: 40 Exercism problems. Explain each solution in one line.', 'Value, function, array, object, loop: Exercism-এর ৪০টি সমস্যা। প্রতিটি সমাধান এক লাইনে বোঝান।'] },
                { days: 4, text: ['The page: select, create, events, forms, storage. Build a quiz, a budget list and a picture viewer without a library.', 'পাতা: select, create, event, form, storage। Library ছাড়া quiz, খরচের তালিকা ও ছবি দেখার app বানান।'] },
                { days: 4, text: ['Do the lab. Promises, async and await, fetch, errors, modules. Load data from one public API and handle every failure.', 'ল্যাবটি করুন। Promise, async ও await, fetch, error, module। একটি public API থেকে data এনে সব ব্যর্থতা সামলান।'] }],
            build: ['A weather or prayer-time page from a public API: loading, empty, error and offline states included.', 'Public API থেকে আবহাওয়া বা নামাজের সময়ের পাতা: loading, খালি, error ও offline অবস্থাসহ।'],
            done: [
                ['Follow a value through ten lines without running them', 'না চালিয়ে দশ লাইনে একটি মান অনুসরণ করতে পারেন'],
                ['Use map, filter and reduce naturally', 'স্বাভাবিকভাবে map, filter ও reduce ব্যবহার করেন'],
                ['Explain what await waits for', 'await কিসের অপেক্ষা করে বলতে পারেন']],
            concepts: [
                { name: ['Arrays and objects', 'Array ও object'], text: ['Most screens are a list of objects. map changes each item, filter keeps some of them.', 'বেশির ভাগ স্ক্রিন আসলে object-এর তালিকা। map প্রতিটি বদলায়, filter কিছু রেখে দেয়।'] },
                { name: ['Events', 'Event'], text: ['addEventListener runs your function when someone clicks, types or submits.', 'কেউ click করলে, লিখলে বা submit করলে addEventListener আপনার function চালায়।'] },
                { name: ['Do not change the old state', 'পুরোনো state বদলাবেন না'], text: ['Return a new array instead of editing the old one. Then undo works, and React can see the change.', 'পুরোনো array না বদলে নতুন array ফেরত দিন। তাহলে undo কাজ করে, আর React পরিবর্তন ধরতে পারে।'] },
                { name: ['async and await', 'async ও await'], text: ['Network answers come later. await waits for them without freezing the page.', 'Network-এর উত্তর পরে আসে। await পেজ আটকে না রেখে সেই উত্তরের অপেক্ষা করে।'] }],
            labs: ['todo-state'],
            practice: [{ key: 'mdnjs', do: ['Work through the module and its “Test your skills” pages.', 'মডিউলটি ও এর “Test your skills” পেজগুলো করুন।'] }, { key: 'exjs', do: ['Solve one exercise a day, starting with Lucian’s Luscious Lasagna.', 'দিনে একটি করে exercise করুন, শুরু Lucian’s Luscious Lasagna দিয়ে।'] }] },
        { id: 'react', level: 2, title: ['React: the screen follows the state', 'React: state বদলালে স্ক্রিন বদলায়'],
            why: ['React appears again and again in frontend job adverts. Its main idea also helps you learn Vue or Angular.', 'Frontend চাকরির বিজ্ঞাপনে React বারবার আসে। এর মূল ধারণা Vue বা Angular শিখতেও কাজে লাগে।'],
            plan: [
                { days: 4, text: ['The official tutorial, then Thinking in React. Break three designs into components on paper before coding.', 'Official tutorial, তারপর Thinking in React। Code-এর আগে তিনটি design কাগজে component-এ ভাগ করুন।'] },
                { days: 4, text: ['State, forms, lists, effects, context, reducers. Rebuild your three JavaScript projects.', 'State, form, list, effect, context, reducer। JavaScript-এর তিনটি project আবার বানান।'] },
                { days: 4, text: ['Do the lab. Add routing, data loading with cache, and TypeScript types for all props.', 'ল্যাবটি করুন। Routing, cache-সহ data loading আর সব prop-এ TypeScript type যোগ করুন।'] }],
            build: ['A searchable, filterable catalogue with details pages, typed props and a shareable address for each search.', 'খোঁজা ও filter করা যায় এমন catalogue: বিস্তারিত পাতা, typed prop, প্রতিটি search-এর share করার মতো address।'],
            done: [
                ['Say where each piece of state should live', 'প্রতিটি state কোথায় থাকবে বলতে পারেন'],
                ['Remove an effect that is not needed', 'অদরকারি effect সরাতে পারেন'],
                ['Find why a component renders again', 'Component কেন আবার render হয় খুঁজে পান']],
            concepts: [
                { name: ['Component', 'Component'], text: ['A function that returns a piece of the screen. Small ones join to make a page.', 'একটি function, যা স্ক্রিনের একটি অংশ ফেরত দেয়। ছোট ছোট component মিলে পেজ হয়।'] },
                { name: ['Props and state', 'Props ও state'], text: ['Props come from the parent. State belongs to the component and can change.', 'Props আসে parent থেকে। State component-এর নিজের, আর তা বদলাতে পারে।'] },
                { name: ['Derived data', 'হিসাব করে পাওয়া data'], text: ['Keep the search word in state. Work out the filtered list from it each time, and do not store it.', 'State-এ রাখুন শুধু খোঁজার শব্দ। বাছাই করা তালিকা প্রতিবার তা থেকে হিসাব করুন, আলাদা জমাবেন না।'] },
                { name: ['Keys', 'Key'], text: ['Give each list item a steady id as its key, so React knows which row is which.', 'তালিকার প্রতিটি item-কে স্থির id দিয়ে key দিন, যাতে React কোন সারি কোনটি চিনতে পারে।'] }],
            labs: ['live-search'],
            practice: [{ key: 'ttt', do: ['Build the game in the browser, then add your own feature.', 'Browser-এই গেমটি বানান, তারপর নিজের একটি feature যোগ করুন।'] }, { key: 'thinking', do: ['Follow the five steps with a design of your own.', 'নিজের একটি ডিজাইন নিয়ে পাঁচটি ধাপ মেনে কাজ করুন।'] }, { key: 'reactstate', do: ['Do the challenges at the bottom of the page.', 'পেজের নিচের challenge-গুলো করুন।'] }] },
        { id: 'quality', level: 2, title: ['Speed and testing', 'গতি ও testing'],
            why: ['A page can look finished on your laptop and still be slow and broken on a cheap phone.', 'আপনার ল্যাপটপে সুন্দর দেখানো পেজও কম দামের ফোনে ধীর ও ভাঙা হতে পারে।'],
            plan: [
                { days: 3, text: ['Do the lab. Measure your catalogue on a slow phone profile. Halve its weight and write each step.', 'ল্যাবটি করুন। ধীর ফোনের profile-এ catalogue মাপুন। ওজন অর্ধেক করুন, প্রতিটি ধাপ লিখুন।'] },
                { days: 4, text: ['Tests that act like a user: unit, component, end to end. Break the code and see that a test turns red.', 'ব্যবহারকারীর মতো test: unit, component, end to end। Code ভেঙে দেখুন test লাল হয় কি না।'] }],
            build: ['A quality page for your catalogue: scores before and after, ten tests, and one bug the tests caught.', 'Catalogue-এর মান নিয়ে পাতা: আগে ও পরের score, দশটি test, আর test যে bug ধরেছে।'],
            done: [
                ['Name the biggest file on a slow page', 'ধীর পাতার সবচেয়ে বড় file বলতে পারেন'],
                ['Write a test that does not break with every small change', 'ছোট বদলে ভাঙে না এমন test লিখতে পারেন'],
                ['Explain LCP, INP and CLS to a shop owner', 'দোকানের মালিককে LCP, INP ও CLS বোঝাতে পারেন']],
            concepts: [
                { name: ['Core Web Vitals', 'Core Web Vitals'], text: ['Google’s three measures: how soon the main content appears (LCP), how fast a tap is answered (INP), and how much the page jumps (CLS).', 'Google-এর তিনটি মাপ: মূল content কত দ্রুত আসে (LCP), চাপ দিলে কত দ্রুত সাড়া মেলে (INP), আর পেজ কতটা লাফায় (CLS)।'] },
                { name: ['Right-sized images', 'ঠিক মাপের ছবি'], text: ['Do not send a 3000 px photo to a 360 px screen. srcset lets the browser choose.', '৩৬০ px স্ক্রিনে ৩০০০ px ছবি পাঠাবেন না। srcset দিলে browser ঠিক মাপেরটি বেছে নেয়।'] },
                { name: ['Less JavaScript', 'কম JavaScript'], text: ['Every KB must be downloaded, read and run. defer lets the page appear first.', 'প্রতিটি KB নামাতে, পড়তে ও চালাতে হয়। defer দিলে আগে পেজ দেখা যায়।'] },
                { name: ['Tests', 'Test'], text: ['A test does what a user does: type, click, and check what appears.', 'Test ব্যবহারকারীর মতোই কাজ করে: লেখে, click করে, আর কী এল মিলিয়ে দেখে।'] }],
            labs: ['page-speed'],
            practice: [{ key: 'webperf', do: ['Read the chapters on images and on JavaScript, then measure your own page.', 'ছবি ও JavaScript-এর অধ্যায় পড়ুন, তারপর নিজের পেজ মাপুন।'] }, { key: 'webtest', do: ['Write your first automated test.', 'আপনার প্রথম automated test লিখুন।'] }] },
        { id: 'hard-interfaces', level: 3, title: ['Hard interfaces: dialogs, long lists, safe pages', 'কঠিন interface: dialog, লম্বা list, নিরাপদ পাতা'],
            why: ['Menus, dialogs and lists of thousands are where many apps fail. Doing them well is what separates a junior from someone a team trusts.', 'Menu, dialog আর হাজার সারির list-এ অনেক app ব্যর্থ হয়। এগুলো ভালো করতে পারলেই দল আপনার ওপর ভরসা করে।'],
            plan: [
                { days: 3, text: ['Do the dialog lab. Then build tabs, a menu and a date field that work with the keyboard and a screen reader.', 'Dialog ল্যাবটি করুন। তারপর keyboard ও screen reader-এ চলে এমন tab, menu ও তারিখের ঘর বানান।'] },
                { days: 3, text: ['Do the long-list lab, then show 20,000 rows smoothly in the browser and measure the frames.', 'লম্বা list ল্যাবটি করুন, তারপর browser-এ ২০,০০০ সারি মসৃণভাবে দেখিয়ে frame মাপুন।'] },
                { days: 3, text: ['Front-end security: XSS, safe HTML, content security policy, where tokens may live. Attack your own page.', 'Front-end নিরাপত্তা: XSS, নিরাপদ HTML, content security policy, token কোথায় থাকবে। নিজের পাতায় আক্রমণ করুন।'] }],
            build: ['Four components for your own small library, each with a demo, keyboard table and tests.', 'নিজের ছোট library-র চারটি component, প্রতিটির demo, keyboard-এর টেবিল ও test-সহ।'],
            done: [
                ['Move focus on purpose, and give it back', 'ভেবে focus সরান, আবার ফিরিয়ে দেন'],
                ['Show huge lists without freezing', 'আটকে না গিয়ে বিশাল list দেখাতে পারেন'],
                ['Put user text on a page safely', 'ব্যবহারকারীর লেখা নিরাপদে পাতায় দেখাতে পারেন']],
            concepts: [
 { name: ['Focus management', 'Focus সামলানো'], text: ['When a dialog opens, focus goes in. It stays in until the dialog closes, then returns to the button that opened it.', 'Dialog খুললে focus ভেতরে যায়। বন্ধ না হওয়া পর্যন্ত ভেতরেই থাকে, তারপর যে button খুলেছিল সেখানে ফেরে।'] },
 { name: ['Windowing', 'Windowing'], text: ['Draw only the rows that can be seen, plus a few more. Empty space above and below keeps the scrollbar honest.', 'শুধু যে সারি দেখা যায় সেগুলো, সঙ্গে আর কয়েকটি আঁকুন। ওপরে ও নিচের ফাঁকা জায়গা scrollbar ঠিক রাখে।'] },
 { name: ['Untrusted text', 'অবিশ্বস্ত লেখা'], text: ['Text from people is data. Put it in with textContent, never as HTML, unless a trusted cleaner has checked it.', 'মানুষের লেখা হলো data। textContent দিয়ে বসান, HTML হিসেবে নয়, যদি না বিশ্বস্ত cleaner পরিষ্কার করে।'] }],
            labs: ['dialog-focus', 'long-list'],
            practice: [{ key: 'mdnjs', do: ['Read about events, focus and scrolling.', 'Event, focus ও scroll নিয়ে পড়ুন।'] }, { key: 'weba11y', do: ['Study keyboard and dialog patterns.', 'Keyboard ও dialog-এর নিয়ম পড়ুন।'] }, { key: 'webtest', do: ['Learn how to test these components.', 'এসব component test করা শিখুন।'] }] },
        { id: 'git-portfolio', level: 3, title: ['Git, portfolio and the first job', 'Git, portfolio ও প্রথম চাকরি'],
            why: ['A team works through Git, and working links are the easiest proof of your skill for an employer.', 'দল কাজ করে Git দিয়ে, আর নিয়োগকর্তার কাছে চালু থাকা link আপনার কাজের সবচেয়ে সহজ প্রমাণ।'],
            plan: [
                { days: 3, text: ['Branches, rebase, conflicts, reviews. Open a small pull request in a public project that welcomes beginners.', 'Branch, rebase, conflict, review। নতুনদের স্বাগত জানায় এমন public project-এ ছোট pull request দিন।'] },
                { days: 5, text: ['Finish the final project for a real club or shop, put it online, and write what you measured and fixed.', 'আসল ক্লাব বা দোকানের জন্য চূড়ান্ত project শেষ করে online দিন, কী মেপেছেন ও ঠিক করেছেন লিখুন।'] },
                { days: 3, text: ['Interviews: 20 JavaScript questions, two live builds of 60 minutes, and one story about a hard bug.', 'Interview: ২০টি JavaScript প্রশ্ন, ৬০ মিনিটের দুটি live build, আর একটি কঠিন bug-এর গল্প।'] }],
            build: ['A portfolio with three finished projects, each with a link, code, and what you would do better.', 'তিনটি শেষ করা project-এর portfolio, প্রতিটির link, code আর কী আরও ভালো করতেন।'],
            done: [
                ['Solve a merge conflict calmly', 'শান্তভাবে merge conflict সমাধান করতে পারেন'],
                ['Build a small component while someone watches', 'কেউ দেখার সময় ছোট component বানাতে পারেন'],
                ['Explain every line in your portfolio', 'Portfolio-র প্রতিটি লাইন বোঝাতে পারেন']],
            concepts: [
                { name: ['Commit', 'Commit'], text: ['A small saved step with a message that explains why.', 'কাজের ছোট একটি জমা রাখা ধাপ, সঙ্গে কেন করলেন তার বার্তা।'] },
                { name: ['Branch and pull request', 'Branch ও pull request'], text: ['Work on your own branch, then ask a teammate to review before merging.', 'নিজের branch-এ কাজ করুন, তারপর merge-এর আগে সহকর্মীকে দেখতে দিন।'] },
                { name: ['README', 'README'], text: ['Say what the project does, how to run it, and what you would improve.', 'Project কী করে, কীভাবে চালাতে হয়, আর আপনি কী উন্নত করতেন লিখুন।'] }],
            labs: [],
            practice: [{ key: 'gitgame', do: ['Finish the “Introduction Sequence” and the first remote levels.', '“Introduction Sequence” ও remote-এর প্রথম level-গুলো শেষ করুন।'] }, { key: 'odin', do: ['Use its projects as portfolio work.', 'এর project-গুলো portfolio-র কাজ হিসেবে করুন।'] }, { key: 'mdn', do: ['Check your gaps against the full list of core modules.', 'Core module-এর পুরো তালিকার সঙ্গে মিলিয়ে নিজের ঘাটতি খুঁজুন।'] }, { key: 'roadmap', do: ['See what to learn next.', 'এরপর কী শিখবেন দেখুন।'] }, { key: 'meta', do: ['Consider it only if you want a certificate. The free links here cover the same basics.', 'Certificate চাইলে তবেই ভাবুন। একই ভিত্তি এখানকার free link-এও শেখা যায়।'] }] }
    ],
    project: ['Build a small site for a real club or shop you know, with their permission: a home page, a searchable list and a contact form. It must work at 320 px wide, with the keyboard only, and with a slow connection. Put it online, and write in the README what you measured and what you fixed.', 'পরিচিত কোনো ক্লাব বা দোকানের জন্য, তাঁদের অনুমতি নিয়ে, ছোট একটি সাইট বানান: home page, খোঁজা যায় এমন তালিকা ও যোগাযোগের form। এটি ৩২০ px চওড়া স্ক্রিনে, শুধু keyboard দিয়ে ও ধীর connection-এও চলতে হবে। Online-এ দিন, আর README-তে লিখুন কী মেপেছেন ও কী ঠিক করেছেন।'],
    questions: [
        { q: ['Why use a button tag instead of a div with a click event?', 'Click event দেওয়া div-এর বদলে button tag কেন?'], a: ['A button can be reached with Tab, works with Enter and Space, and is announced as a button. With a div you must build all of that yourself.', 'Button-এ Tab দিয়ে যাওয়া যায়, Enter ও Space-এ কাজ করে, আর screen reader একে button বলে জানায়। div নিলে সবকিছু নিজে বানাতে হয়।'] },
        { q: ['When do you choose flexbox, and when grid?', 'কখন flexbox, কখন grid?'], a: ['Flexbox for items in one direction, such as a menu. Grid when rows and columns must line up together, such as a page or a gallery. They are often used together.', 'এক দিকে সাজাতে flexbox, যেমন menu। সারি ও column একসঙ্গে মেলাতে grid, যেমন পুরো পেজ বা ছবির gallery। দুটি প্রায়ই একসঙ্গে ব্যবহার হয়।'] },
        { q: ['Why should you not change React state directly?', 'React-এর state সরাসরি বদলানো উচিত নয় কেন?'], a: ['React compares the old state with the new one. If you edit the same array, both are the same object, so React may not update the screen, and you lose the old value.', 'React পুরোনো ও নতুন state তুলনা করে। একই array বদলালে দুটিই এক object থাকে, তাই স্ক্রিন না-ও বদলাতে পারে, আর পুরোনো মানটিও হারিয়ে যায়।'] },
        { q: ['A page is slow on a phone. What do you check first?', 'ফোনে পেজ ধীর। প্রথমে কী দেখবেন?'], a: ['Measure before changing anything: open Lighthouse and the network panel with a slow connection. Then look at the largest image, JavaScript that blocks the page, and unused code. Measure again after each change.', 'কিছু বদলানোর আগে মাপি: ধীর connection দিয়ে Lighthouse ও network panel খুলি। তারপর দেখি সবচেয়ে বড় ছবি, পেজ আটকে রাখা JavaScript ও অব্যবহৃত কোড। প্রতিটি বদলের পর আবার মাপি।'] },
        { q: ['How do you make a custom error message accessible?', 'নিজের বানানো error বার্তা সবার জন্য ব্যবহারযোগ্য করবেন কীভাবে?'], a: ['Put it in text next to the field, join it with aria-describedby, set aria-invalid, and do not depend on red alone.', 'Field-এর পাশে লেখায় দিই, aria-describedby দিয়ে জুড়ি, aria-invalid দিই, আর শুধু লাল রঙের ওপর ভরসা করি না।'] }
    ],
    labs: [
        { id: 'accessible-form', type: 'web', minutes: 15, title: ['Repair a form nobody can use', 'অচল একটি form ঠিক করা'],
            goal: ['A made-up club, Meghna Coders, has a sign-up form built only from div tags. A screen reader reads “edit text, edit text”. Rebuild it with real HTML.', 'কাল্পনিক ক্লাব Meghna Coders-এর নাম লেখানোর form শুধু div দিয়ে বানানো। Screen reader শুধু পড়ে “edit text, edit text”। আসল HTML দিয়ে form-টি ঠিক করুন।'],
            learn: ['Join a label to its field like this: <label for="name">Name</label> <input id="name">. A group of radio buttons sits in a fieldset, and its question goes in a legend.', 'Label ও field এভাবে জুড়তে হয়: <label for="name">Name</label> <input id="name">। Radio button-এর দল থাকে fieldset-এর ভেতর, আর প্রশ্নটি যায় legend-এ।'],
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
                { text: ['Give the page a language, one h1, and a main area', 'পেজের ভাষা, একটি h1 ও main অংশ দিন'], hint: ['<html lang="en">, then <main> around everything and <h1> for the title.', '<html lang="en"> দিন, সবকিছুর চারপাশে <main> আর শিরোনামে <h1>।'], check: d => Boolean(d.documentElement.lang) && d.querySelectorAll('h1').length === 1 && d.querySelector('h1').textContent.trim().length > 3 && Boolean(d.querySelector('main')) },
                { text: ['Join a label to the name, email and phone fields', 'নাম, email ও phone field-এর সঙ্গে label জুড়ুন'], hint: ['Each input needs its own id. The label’s for must be the same word.', 'প্রতিটি input-এর আলাদা id লাগবে। Label-এর for-এ সেই একই শব্দ দিন।'], check: d => { const f = [...d.querySelectorAll('input:not([type=radio])')]; return f.length >= 3 && new Set(f.map(x => x.id || x)).size === f.length && f.every(x => x.labels && x.labels.length && x.labels[0].textContent.trim()); } },
                { text: ['Open the right phone keyboard and allow autofill for email and phone', 'Email ও phone-এ ঠিক keyboard খুলুন ও autofill চালু করুন'], hint: ['Use type="email" and type="tel". Add autocomplete with the values email and tel.', 'type="email" ও type="tel" দিন। সঙ্গে autocomplete, মান email ও tel।'], check: d => { const e = d.querySelector('input[type=email]'), p = d.querySelector('input[type=tel]'); return e.autocomplete === 'email' && /^tel/.test(p.autocomplete); } },
                { text: ['Make the phone hint part of the phone field for screen readers', 'Phone-এর নির্দেশনাটি screen reader-এর জন্য field-এর সঙ্গে জুড়ুন'], hint: ['Give the hint an id, then put that id in aria-describedby on the input.', 'নির্দেশনার লেখাটিকে একটি id দিন, তারপর input-এর aria-describedby-তে সেই id লিখুন।'], check: d => { const p = d.querySelector('input[type=tel]'), h = d.getElementById(p.getAttribute('aria-describedby')); return /digits/i.test(h.textContent); } },
                { text: ['Put the two days in a named group where only one can be chosen', 'দুটি দিনকে নাম দেওয়া একটি দলে রাখুন, যেখানে একটিই বাছা যায়'], hint: ['A fieldset with a legend, and the same name on both radio buttons. They need labels too.', 'fieldset-এর ভেতরে legend দিন, দুটি radio-তে একই name। এদেরও label লাগবে।'], check: d => { const r = [...d.querySelectorAll('fieldset input[type=radio]')], g = d.querySelector('fieldset legend'); return r.length === 2 && r[0].name && r[0].name === r[1].name && g.textContent.trim() && r.every(x => x.labels.length); } },
                { text: ['Use a real form with a real button, so that Enter works', 'আসল form ও আসল button দিন, যাতে Enter চাপলেও কাজ হয়'], hint: ['Change the outer div to <form> and the last div to <button>.', 'বাইরের div-কে <form> আর শেষের div-কে <button> করুন।'], check: d => { const b = d.querySelector('form button, form input[type=submit]'); return b && b.type === 'submit' && b.form.contains(d.querySelector('input[type=email]')); } }],
            after: ['The page looks almost the same, yet it now works with a keyboard, a screen reader and autofill. Try your own forms with only the Tab key.', 'দেখতে প্রায় একই, কিন্তু এখন keyboard, screen reader ও autofill সবকিছুতে কাজ করে। নিজের form-ও শুধু Tab key দিয়ে চালিয়ে দেখুন।'] },
        { id: 'responsive-cards', type: 'web', minutes: 15, title: ['One layout, two screens', 'এক layout, দুই স্ক্রিন'],
            goal: ['A practice book fair page breaks on a phone. The preview shows the same page in a 320 px phone box and in a 760 px wide box, drawn at about half size. Fix both by changing only the CSS.', 'অনুশীলনের একটি বইমেলার পেজ ফোনে ভেঙে যায়। Preview-তে একই পেজ ৩২০ px-এর ফোনের বাক্সে ও ৭৬০ px-এর চওড়া বাক্সে দেখা যায়, দ্বিতীয়টি প্রায় অর্ধেক আকারে। শুধু CSS বদলে দুটিই ঠিক করুন।'],
            learn: ['repeat(auto-fit, minmax(180px, 1fr)) means: make as many equal columns as fit, but never narrower than 180 px.', 'repeat(auto-fit, minmax(180px, 1fr)) মানে: যতগুলো আঁটে তত সমান column বানাও, তবে কোনোটি ১৮০ px-এর কম নয়।'],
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
                { text: ['Let the banner shrink with the screen', 'Banner যেন স্ক্রিনের সঙ্গে ছোট হয়'], hint: ['width forces a size. max-width only sets a limit.', 'width মাপ বেঁধে দেয়। max-width শুধু সর্বোচ্চ সীমা ঠিক করে।'], check: d => { const b = d.querySelector('.phone .banner'), p = d.querySelector('.phone'); return p.offsetWidth === 320 && b.offsetWidth > 200 && b.offsetWidth <= p.clientWidth; } },
                { text: ['Let the menu wrap to a second line, with a gap of at least 8 px', 'Menu যেন দ্বিতীয় লাইনে নামতে পারে, ফাঁক অন্তত ৮ px'], hint: ['On .menu: display: flex; flex-wrap: wrap; gap: 8px 24px. Remove nowrap.', '.menu-তে: display: flex; flex-wrap: wrap; gap: 8px 24px। nowrap সরান।'], check: (d, w) => { const m = d.querySelector('.phone .menu'), s = w.getComputedStyle(m); return s.display === 'flex' && s.flexWrap === 'wrap' && parseFloat(s.columnGap) >= 8 && m.scrollWidth <= m.clientWidth + 1; } },
                { text: ['Show one column in the phone box and three in the 760 px box', 'ফোনের বাক্সে এক column, আর ৭৬০ px-এর বাক্সে তিন column দেখান'], hint: ['Use the auto-fit rule from the idea above. The same line works for both boxes.', 'ওপরের auto-fit নিয়মটি নিন। একই লাইন দুটি বাক্সেই কাজ করবে।'], check: (d, w) => { const n = q => { const e = [...d.querySelectorAll(q + ' .card')].map(x => Math.round(x.getBoundingClientRect().left)); return new Set(e).size; }, wide = d.querySelector('.wide'), old = wide.style.width; wide.style.width = '760px'; const b = n('.wide'); wide.style.width = old; const p = d.querySelector('.phone'); return n('.phone') === 1 && b === 3 && p.scrollWidth <= p.clientWidth + 1; } },
                { text: ['Make the card text easy to read: 16 px or more, line height 1.4 or more', 'Card-এর লেখা সহজে পড়ার মতো করুন: অন্তত ১৬ px, line height অন্তত ১.৪'], hint: ['Change .card p.', '.card p বদলান।'], check: (d, w) => { const s = w.getComputedStyle(d.querySelector('.phone .card p')), z = parseFloat(s.fontSize); return z >= 16 && parseFloat(s.lineHeight) / z >= 1.39; } },
                { text: ['In the wide box, line up all three buttons at the bottom', 'চওড়া বাক্সে তিনটি বোতামই নিচে এক সারিতে আনুন'], hint: ['Make .card a flex column, then give its button margin-top: auto.', '.card-কে flex column করুন, তারপর বোতামে margin-top: auto দিন।'], check: d => { const wide = d.querySelector('.wide'), old = wide.style.width; wide.style.width = '760px'; const b = [...wide.querySelectorAll('.card button')].map(x => Math.round(x.getBoundingClientRect().bottom)), c = [...wide.querySelectorAll('.card')].map(x => x.getBoundingClientRect().left); wide.style.width = old; return b.length === 3 && new Set(c).size === 3 && Math.max(...b) - Math.min(...b) <= 1; } }],
            after: ['You wrote no media query. The cards follow the space they get, so the same component also works inside a sidebar.', 'কোনো media query লাগেনি। Card যতটা জায়গা পায় সে অনুযায়ী সাজে, তাই একই component sidebar-এর ভেতরেও চলবে।'] },
        { id: 'contrast-focus', type: 'studio', minutes: 8, title: ['Make it readable and reachable', 'পড়া যায়, চাপা যায় এমন করুন'],
            goal: ['A practice bus-ticket form looks “elegant” but people in the sun cannot read it, and keyboard users get lost. Tune it until every number passes.', 'অনুশীলনের একটি বাস টিকিট form দেখতে “সুন্দর”, কিন্তু রোদে পড়া যায় না, আর keyboard ব্যবহারকারী হারিয়ে যান। সব মাপ ঠিক না হওয়া পর্যন্ত বদলান।'],
            learn: ['Contrast compares how light two colours are, from 1:1 (the same) to 21:1 (black on white). It is calculated here with the WCAG formula.', 'Contrast দুটি রঙের উজ্জ্বলতা তুলনা করে, ১:১ (একই) থেকে ২১:১ (সাদার ওপর কালো)। এখানে WCAG-এর সূত্রেই হিসাব হচ্ছে।'],
            controls: [
                { id: 'ink', label: ['Text colour', 'লেখার রং'], type: 'color', value: '#a9b5b1' },
                { id: 'button', label: ['Button colour (its text is white)', 'বোতামের রং (ওপরের লেখা সাদা)'], type: 'color', value: '#8fd6bf' },
                { id: 'height', label: ['Button height', 'বোতামের উচ্চতা'], type: 'range', min: 18, max: 64, value: 22, unit: ['px', 'px'] },
                { id: 'ring', label: ['Focus ring width', 'Focus ring কত মোটা'], type: 'range', min: 0, max: 5, value: 0, unit: ['px', 'px'] },
                { id: 'ringcolor', label: ['Focus ring colour', 'Focus ring-এর রং'], type: 'color', value: '#e6efec' },
                { id: 'error', label: ['How is the error shown?', 'ভুল কীভাবে দেখানো হবে?'], type: 'select', value: 'border', options: [{ id: 'border', text: ['Red border only', 'শুধু লাল border'] }, { id: 'words', text: ['Red border, icon and words', 'লাল border, চিহ্ন ও লেখা'] }] }],
            view(v, pick) {
                const c = (a, b) => LabCore.contrast(a, b), n = x => (Math.floor(x * 100) / 100).toFixed(2), a = c(v.ink, '#ffffff'), b = c('#ffffff', v.button), r = c(v.ringcolor, '#ffffff');
                const row = (name, value, need, good) => `<tr><td>${pick(name)}</td><td>${value}</td><td>${need}</td><td>${good ? '✓' : '✗'}</td></tr>`, words = v.error === 'words';
                const page = grey => `<div style="background:#fff;color:${v.ink};padding:14px;border-radius:12px;border:1px solid #d5dedb;flex:1 1 200px;max-width:330px;box-sizing:border-box;${grey ? 'filter:grayscale(1)' : ''}"><b style="font-size:18px">${pick(['Dhaka to Sylhet', 'ঢাকা থেকে সিলেট'])}</b><p style="margin:6px 0 14px;font-size:15px">${pick(['Choose a seat, then pay on the bus.', 'আসন বাছুন, টাকা বাসে দেবেন।'])}</p><div style="font-size:14px">${pick(['Phone', 'ফোন'])}</div><div style="border:2px solid #c62828;border-radius:6px;padding:8px;margin:4px 0;font-size:15px">01712</div>${words ? `<div style="color:#b3261e;font-size:14px">⚠ ${pick(['The number needs 11 digits.', 'নম্বরে ১১টি সংখ্যা লাগবে।'])}</div>` : ''}<div style="margin:16px 6px 6px;display:inline-flex;align-items:center;height:${v.height}px;padding:0 18px;border-radius:8px;background:${v.button};color:#fff;font-weight:700;font-size:15px;outline:${v.ring}px solid ${v.ringcolor};outline-offset:3px">${pick(['Book seat', 'আসন নিন'])}</div></div>`;
                return `<div style="display:flex;flex-wrap:wrap;gap:12px">${page(false)}${page(true)}</div><p style="font-size:13px;color:var(--ink-soft)">${pick(['First: the form with keyboard focus on the button. Second: the same form without colour.', 'প্রথমটি: form, keyboard focus বোতামে। দ্বিতীয়টি: একই form, রং ছাড়া।'])}</p><table><tr><th>${pick(['Check', 'যাচাই'])}</th><th>${pick(['Now', 'এখন'])}</th><th>${pick(['Goal', 'লক্ষ্য'])}</th><th></th></tr>${row(['Text on white', 'সাদায় লেখা'], n(a) + ':1', '4.5:1', a >= 4.5)}${row(['White on button', 'বোতামে সাদা লেখা'], n(b) + ':1', '4.5:1', b >= 4.5)}${row(['Focus ring on white', 'সাদায় focus ring'], v.ring + ' px, ' + n(r) + ':1', '2 px, 3:1', v.ring >= 2 && r >= 3)}${row(['Button height', 'বোতামের উচ্চতা'], v.height + ' px', '44 px', v.height >= 44)}</table>`;
            },
            tasks: [
                { text: ['Text reaches 4.5:1 on white', 'সাদার ওপর লেখার contrast ৪.৫:১ করুন'], hint: ['Keep the colour, make it darker.', 'রং একই রেখে আরও গাঢ় করুন।'], check: v => LabCore.contrast(v.ink, '#ffffff') >= 4.5 },
                { text: ['White text on the button reaches 4.5:1', 'বোতামের সাদা লেখার contrast ৪.৫:১ করুন'], hint: ['Light green with white text always fails. Go darker.', 'হালকা সবুজে সাদা লেখা পড়া যায় না। আরও গাঢ় রং নিন।'], check: v => LabCore.contrast('#ffffff', v.button) >= 4.5 },
                { text: ['The button is easy for a thumb: 44 px or taller', 'বোতাম আঙুলের জন্য সহজ: অন্তত ৪৪ px উঁচু'], hint: ['Move the height slider.', 'উচ্চতার slider সরান।'], check: v => v.height >= 44 },
                { text: ['A keyboard user can see the focus: 2 px or more, 3:1 or more', 'Keyboard ব্যবহারকারী focus দেখতে পান: অন্তত ২ px, অন্তত ৩:১'], hint: ['Both the width and the colour of the ring matter.', 'Ring-এর পুরুত্ব ও রং, দুটিই লাগবে।'], check: v => v.ring >= 2 && LabCore.contrast(v.ringcolor, '#ffffff') >= 3 },
                { text: ['The error is clear in the picture without colour', 'রং ছাড়া ছবিতেও ভুলটি বোঝা যায়'], hint: ['Look at the second picture. What still tells you that something is wrong?', 'দ্বিতীয় ছবিটি দেখুন। ভুল যে হয়েছে, তা কী দেখে বুঝবেন?'], check: v => v.error === 'words' }],
            solution: { ink: '#2b3a36', button: '#0b6b57', height: 48, ring: 3, ringcolor: '#0b3d91', error: 'words' },
            after: ['24 px is the smallest target WCAG 2.2 accepts at level AA, and 44 px is a comfortable aim. In a real project, run an automatic check, then use the page with the keyboard yourself.', 'WCAG 2.2-এর level AA-তে ন্যূনতম ২৪ px, তবে ৪৪ px আরামদায়ক লক্ষ্য। আসল project-এ আগে automatic যাচাই চালান, তারপর নিজে keyboard দিয়ে পেজটি ব্যবহার করুন।'] },
        { id: 'todo-state', type: 'code', minutes: 15, title: ['A task list with working undo', 'Undo কাজ করে এমন কাজের তালিকা'], fn: 'play',
            goal: ['A practice task app keeps every past version of its list so that Undo can go back. The code changes the old list by mistake, so Undo shows nothing. Write update correctly.', 'অনুশীলনের একটি task app Undo-র জন্য তালিকার প্রতিটি পুরোনো সংস্করণ রাখে। কিন্তু কোড ভুল করে পুরোনো তালিকাই বদলে ফেলে, তাই Undo কাজ করে না। update ঠিক করে লিখুন।'],
            learn: ['[...tasks, item] makes a new list with one more item. tasks.map(t => t.id === id ? { ...t, done: !t.done } : t) makes a new list with one item changed.', '[...tasks, item] নতুন তালিকা বানায়, একটি item বেশি। tasks.map(t => t.id === id ? { ...t, done: !t.done } : t) নতুন তালিকা বানায়, যেখানে একটি item বদলানো।'],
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
                { label: ['Adding a task leaves the old list alone', 'নতুন কাজ যোগ করলে পুরোনো তালিকা একই থাকে'], args: [[], [{ type: 'add', id: 1, text: 'Buy rice' }]], want: [[], [{ id: 1, text: 'Buy rice', done: false }]] },
                { label: ['Toggle changes one task, and the old version stays', 'Toggle একটি কাজ বদলায়, পুরোনো সংস্করণ ঠিক থাকে'], args: [[{ id: 1, text: 'Read', done: false }, { id: 2, text: 'Cook', done: false }], [{ type: 'toggle', id: 2 }]], want: [[{ id: 1, text: 'Read', done: false }, { id: 2, text: 'Cook', done: false }], [{ id: 1, text: 'Read', done: false }, { id: 2, text: 'Cook', done: true }]] },
                { label: ['Remove works by id', 'id ধরে মুছে ফেলা যায়'], args: [[{ id: 1, text: 'Read', done: false }, { id: 2, text: 'Cook', done: true }], [{ type: 'remove', id: 1 }]], want: [[{ id: 1, text: 'Read', done: false }, { id: 2, text: 'Cook', done: true }], [{ id: 2, text: 'Cook', done: true }]] },
                { label: ['Clear done keeps the unfinished ones', 'clearDone শুধু শেষ না হওয়া কাজ রাখে'], args: [[{ id: 1, text: 'Read', done: true }, { id: 2, text: 'Cook', done: false }, { id: 3, text: 'Run', done: true }], [{ type: 'clearDone' }]], want: [[{ id: 1, text: 'Read', done: true }, { id: 2, text: 'Cook', done: false }, { id: 3, text: 'Run', done: true }], [{ id: 2, text: 'Cook', done: false }]] },
                { label: ['Spaces are trimmed, and an empty task is not added', 'বাড়তি space বাদ যায়, ফাঁকা কাজ যোগ হয় না'], args: [[], [{ type: 'add', id: 1, text: '   ' }, { type: 'add', id: 2, text: '  Call home ' }]], want: [[], [], [{ id: 2, text: 'Call home', done: false }]] },
                { label: ['An unknown action changes nothing', 'অচেনা action কিছুই বদলায় না'], args: [[{ id: 1, text: 'Read', done: false }], [{ type: 'dance' }, { type: 'toggle', id: 9 }]], want: [[{ id: 1, text: 'Read', done: false }], [{ id: 1, text: 'Read', done: false }], [{ id: 1, text: 'Read', done: false }]] }],
            after: ['This function is a reducer. React’s useReducer and libraries such as Redux use the same idea: old state and action in, new state out.', 'এই function-এর নাম reducer। React-এর useReducer ও Redux-এর মতো library একই ধারণায় চলে: পুরোনো state ও action ঢোকে, নতুন state বের হয়।'] },
        { id: 'live-search', type: 'web', minutes: 20, title: ['A search that updates as you type', 'লিখতে লিখতেই ফল বদলায় এমন search'],
            goal: ['A made-up workshop list has a search box that does nothing. Keep two things in state, and draw the list from them again after every change. This is what React does for you.', 'কাল্পনিক একটি workshop তালিকার search box কিছুই করে না। State-এ দুটি জিনিস রাখুন, আর প্রতিটি পরিবর্তনের পর তা থেকে তালিকা আবার আঁকুন। React আপনার হয়ে ঠিক এই কাজটিই করে।'],
            learn: ['Event → change state → render(). Never edit the list in three different places. textContent shows text exactly; innerHTML reads it as tags.', 'Event → state বদল → render()। তিন জায়গা থেকে তালিকা বদলাবেন না। textContent লেখাটি হুবহু দেখায়; innerHTML তা tag হিসেবে পড়ে।'],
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
                { text: ['Show every title exactly, including “<table>”', 'প্রতিটি শিরোনাম হুবহু দেখান, “<table>”-সহ'], hint: ['The browser reads <table> as a tag. Create each li and set its textContent.', 'Browser <table>-কে tag ভাবছে। প্রতিটি li বানিয়ে তার textContent বসান।'], check: d => { const l = [...d.querySelectorAll('#list li')].map(x => x.textContent.trim()); return l.length === 5 && l.some(x => x.includes('Fix a broken <table>')) && !d.querySelector('#list table'); } },
                { text: ['Typing “CSS” or “css” leaves two workshops', '“CSS” বা “css” লিখলে দুটি workshop থাকে'], hint: ['Listen for the input event. Compare both texts in lower case.', 'input event শুনুন। দুটি লেখাই ছোট হাতের অক্ষরে এনে তুলনা করুন।'], check: d => { const q = d.getElementById('q'), type = x => { q.value = x; q.dispatchEvent(new Event('input', { bubbles: true })); return d.querySelectorAll('#list li').length; }; const a = type('CSS'), b = type('css'), c = type(''); return a === 2 && b === 2 && c === 5; } },
                { text: ['The free filter works together with the search', 'Free filter ও search একসঙ্গে কাজ করে'], hint: ['One filter with both conditions, joined by &&.', 'একটি filter-এ দুটি শর্ত, && দিয়ে জোড়া।'], check: d => { const q = d.getElementById('q'), f = d.getElementById('free'), set = (x, on) => { q.value = x; q.dispatchEvent(new Event('input', { bubbles: true })); f.checked = on; f.dispatchEvent(new Event('change', { bubbles: true })); return d.querySelectorAll('#list li').length; }; const a = set('css', true), b = set('', true), c = set('', false); return a === 1 && b === 3 && c === 5; } },
                { text: ['Tell the visitor how many were found', 'কয়টি পাওয়া গেল জানান'], hint: ['Put shown.length into #count inside render. role="status" makes screen readers announce it.', 'render-এর ভেতরে shown.length #count-এ বসান। role="status" থাকায় screen reader তা পড়ে শোনায়।'], check: d => { const q = d.getElementById('q'), type = x => { q.value = x; q.dispatchEvent(new Event('input', { bubbles: true })); return d.getElementById('count').textContent; }; const a = type('css'), b = type(''); return /\b2\b/.test(a) && /\b5\b/.test(b); } },
                { text: ['When nothing matches, say so in words', 'কিছু না মিললে তা লেখায় জানান'], hint: ['An empty screen looks broken. Write a short sentence in #count when the list is empty.', 'ফাঁকা স্ক্রিন দেখলে ভাঙা মনে হয়। তালিকা ফাঁকা হলে #count-এ ছোট একটি বাক্য লিখুন।'], check: d => { const q = d.getElementById('q'); q.value = 'zzz'; q.dispatchEvent(new Event('input', { bubbles: true })); const n = d.querySelectorAll('#list li').length, t = d.getElementById('count').textContent; q.value = ''; q.dispatchEvent(new Event('input', { bubbles: true })); return n === 0 && t.replace(/[^\p{L}]/gu, '').length >= 8; } }],
            after: ['The filtered list was never stored. It was worked out from the state each time, so the box, the filter and the count can never disagree.', 'বাছাই করা তালিকা কোথাও জমা রাখেননি, প্রতিবার state থেকে হিসাব করেছেন। তাই search box, filter ও সংখ্যা কখনো অমিল হবে না।'] },
        { id: 'page-speed', type: 'studio', minutes: 10, title: ['Make a slow page fast', 'ধীর পেজকে দ্রুত করা'],
            goal: ['A practice travel page takes many seconds on a slow phone connection. Decide what to send, and in which order. The numbers come from a simple model, not from a real site.', 'অনুশীলনের একটি ভ্রমণের পেজ ধীর মোবাইল connection-এ খুলতে অনেক সেকেন্ড লাগে। কী পাঠাবেন, আর কোন ক্রমে, ঠিক করুন। সংখ্যাগুলো আসল সাইটের নয়, একটি সরল model-এর।'],
            learn: ['Time is about size divided by speed. Anything the browser must finish first pushes the main picture later. A good LCP is 2.5 seconds or less.', 'সময় মোটামুটি আকার ভাগ গতি। Browser-কে আগে যা শেষ করতে হয়, তা মূল ছবিকে পিছিয়ে দেয়। ভালো LCP মানে ২.৫ সেকেন্ড বা কম।'],
            controls: [
                { id: 'width', label: ['Width of the photos you send', 'পাঠানো ছবির চওড়া'], type: 'range', min: 200, max: 3200, step: 100, value: 2800, unit: ['px', 'px'] },
                { id: 'format', label: ['Photo format', 'ছবির format'], type: 'select', value: 'jpeg', options: [{ id: 'jpeg', text: ['JPEG', 'JPEG'] }, { id: 'webp', text: ['WebP', 'WebP'] }, { id: 'avif', text: ['AVIF', 'AVIF'] }] },
                { id: 'js', label: ['JavaScript sent', 'পাঠানো JavaScript'], type: 'range', min: 80, max: 1200, step: 20, value: 700, unit: ['KB', 'KB'] },
                { id: 'defer', label: ['Load JavaScript with defer', 'JavaScript defer দিয়ে আনুন'], type: 'check', value: false },
                { id: 'lazy', label: ['Load the 6 lower photos only when needed', 'নিচের ৬টি ছবি দরকার হলে তবেই আনুন'], type: 'check', value: false }],
            view(v, pick) {
                const m = speed(v), W = 460, end = Math.max(4, Math.ceil(m.lcp + 0.5)), x = s => 20 + s / end * (W - 40), bn = pick(['e', 'b']) === 'b', num = (n, d = 1) => bn ? n.toLocaleString('bn-BD', { minimumFractionDigits: d, maximumFractionDigits: d }) : n.toFixed(d);
                let at = 0; const bars = m.steps.map((s, i) => { const from = at; at += s.time; const y = 30 + i * 40, wide = Math.max(2, x(at) - x(from)); return `<text x="20" y="${y}" font-size="14" fill="var(--ink)" stroke="var(--card)" stroke-width="4" paint-order="stroke">${pick(s.name)}: ${num(s.time)} ${pick(['s', 'সে.'])}</text><rect x="${x(from).toFixed(1)}" y="${y + 6}" width="${wide.toFixed(1)}" height="14" rx="4" fill="${s.main ? 'var(--accent)' : 'var(--ink-soft)'}"/>`; }).join('');
                const h = 30 + m.steps.length * 40 + 34, limit = x(2.5), blur = Math.max(0, (720 - v.width) / 130);
                return `<svg viewBox="0 0 ${W} ${h}" width="100%" role="img" aria-label="${pick(['Loading timeline', 'Load হওয়ার সময়রেখা'])}"><rect x="${limit.toFixed(1)}" y="0" width="${(W - limit).toFixed(1)}" height="${h - 24}" fill="#c62828" opacity=".08"/><line x1="${limit.toFixed(1)}" x2="${limit.toFixed(1)}" y1="0" y2="${h - 24}" stroke="#c62828" stroke-dasharray="4 4" stroke-width="2"/><text x="${limit.toFixed(1)}" y="${h - 6}" font-size="14" fill="var(--ink)" text-anchor="middle">${pick(['2.5 s', '২.৫ সে.'])}</text>${bars}</svg><div style="display:flex;gap:18px;flex-wrap:wrap;align-items:center;margin-top:10px"><svg viewBox="0 0 180 120" style="width:180px;border-radius:10px"><g style="filter:blur(${blur.toFixed(1)}px)"><rect width="180" height="120" fill="#9fd3ec"/><circle cx="140" cy="28" r="13" fill="#ffd45e"/><path d="M0 80 L45 40 L85 78 L120 48 L180 90 V120 H0z" fill="#2f7d5b"/><path d="M0 98 q45 -14 90 0 t90 0 V120 H0z" fill="#2a6f9e"/></g></svg><p style="margin:0"><b>${pick(['Main photo appears after', 'মূল ছবি আসে'])} ${num(m.lcp)} ${pick(['seconds', 'সেকেন্ড পরে'])}</b><br>${pick(['One photo', 'একটি ছবি'])}: ${num(m.photo, 0)} KB<br>${pick(['Whole first load', 'প্রথমবারে মোট'])}: ${num(m.total, 0)} KB</p></div><p style="font-size:13px;color:var(--ink-soft)">${pick(['Model: 200 KB per second, 0.45 s to connect, one file at a time, made-up average photo sizes. Real browsers load several files together.', 'Model: সেকেন্ডে ২০০ KB, connect হতে ০.৪৫ সেকেন্ড, একবারে একটি file, ছবির আকার কাল্পনিক গড়। আসল browser একসঙ্গে কয়েকটি file আনে।'])}</p>`;
            },
            tasks: [
                { text: ['Stop JavaScript from blocking the first view', 'JavaScript যেন প্রথম দৃশ্য আটকে না রাখে'], hint: ['One checkbox moves the JavaScript bar out of the way.', 'একটি checkbox দিলেই JavaScript-এর bar সরে যায়।'], check: v => v.defer },
                { text: ['Keep the photo sharp: at least 720 px, for a 360 px space on a 2x screen', 'ছবি পরিষ্কার রাখুন: অন্তত ৭২০ px, কারণ ৩৬০ px জায়গা ও 2x স্ক্রিন'], hint: ['Go down from 2800, but watch the small picture get blurry below 720.', '২৮০০ থেকে কমান, তবে ৭২০-এর নিচে ছোট ছবিটি ঝাপসা হয়, খেয়াল করুন।'], check: v => v.width >= 720 && v.width <= 1100 },
                { text: ['The main photo appears within 2.5 seconds', 'মূল ছবি ২.৫ সেকেন্ডের মধ্যে আসে'], hint: ['Look for the longest bar and shorten that one first.', 'সবচেয়ে লম্বা bar খুঁজে সেটিই আগে ছোট করুন।'], check: v => speed(v).lcp <= 2.5 },
                { text: ['The whole first load is 400 KB or less', 'প্রথমবারে মোট ৪০০ KB বা কম'], hint: ['Photos below the screen can wait. Then look at the format and at the JavaScript.', 'স্ক্রিনের নিচের ছবি পরে আনা যায়। তারপর format ও JavaScript দেখুন।'], check: v => speed(v).total <= 400 }],
            solution: { width: 800, format: 'webp', js: 220, defer: true, lazy: true },
            after: ['Always start with the longest bar. On a real page, Lighthouse in Chrome shows the same kind of picture, and you should test on a real cheap phone too.', 'সবসময় সবচেয়ে লম্বা bar থেকে শুরু করুন। আসল পেজে Chrome-এর Lighthouse এমন ছবিই দেখায়। সঙ্গে কম দামের একটি আসল ফোনেও পরীক্ষা করুন।'] },
        { id: 'dialog-focus', type: 'web', minutes: 45, title: ['A dialog that nobody gets lost in', 'যে dialog-এ কেউ হারিয়ে যান না'],
 goal: ['A made-up library asks “Return this book?” in a box that keyboard users cannot reach or leave. Make it work for everyone.', 'কাল্পনিক library একটি box-এ জিজ্ঞেস করে “বইটি ফেরত দেবেন?”, কিন্তু keyboard দিয়ে সেখানে ঢোকা বা বের হওয়া যায় না। সবার জন্য ঠিক করুন।'],
 learn: ['The native dialog element does most of the work: showModal() moves focus in, closes on Escape and blocks the page behind. When it closes, the browser puts focus back on the opener. You still give it a name and choose where focus starts.', 'নিজস্ব dialog element বেশির ভাগ কাজ করে: showModal() focus ভেতরে নেয়, Escape-এ বন্ধ হয়, পেছনের পাতা আটকায়। বন্ধ হলে browser focus আগের button-এ ফেরায়। নাম দেওয়া ও focus কোথায় শুরু হবে তা আপনি ঠিক করবেন।'],
 after: ['Use what the browser gives before you write your own. Then test with Tab, Shift+Tab and Escape, every time.', 'নিজে লেখার আগে browser যা দেয় তা ব্যবহার করুন। তারপর প্রতিবার Tab, Shift+Tab ও Escape দিয়ে পরীক্ষা করুন।'],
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
 { text: ['Make #open, #yes and #no real buttons.', '#open, #yes ও #no-কে আসল button বানান।'], hint: ['A clickable div cannot be reached with Tab.', 'Click করা যায় এমন div-এ Tab দিয়ে যাওয়া যায় না।'], check: doc => ['open', 'yes', 'no'].every(id => doc.getElementById(id)?.tagName === 'BUTTON') },
 { text: ['#box opens as a modal dialog when the button is pressed.', 'Button চাপলে #box modal dialog হিসেবে খোলে।'], hint: ['Use a dialog element and showModal().', 'dialog element ও showModal() ব্যবহার করুন।'], check: doc => { const box = doc.getElementById('box'); if (box?.tagName !== 'DIALOG') return false; if (box.open) box.close(); doc.getElementById('open').click(); const ok = box.open && box.matches(':modal'); box.close(); return ok; } },
 { text: ['The dialog has a name, taken from its heading.', 'Dialog-এর নাম আছে, তার heading থেকে নেওয়া।'], hint: ['aria-labelledby points to the id of the heading.', 'aria-labelledby heading-এর id দেখায়।'], check: doc => { const box = doc.getElementById('box'), id = box?.getAttribute('aria-labelledby'); return Boolean(id && /return/i.test(doc.getElementById(id)?.textContent || '')); } },
 { text: ['When it opens, focus lands on Cancel, so a careless Enter does not return the book.', 'খুললে focus Cancel-এ যায়, যাতে অসাবধানে Enter চাপলে বই ফেরত না হয়।'], hint: ['The autofocus attribute works inside a dialog.', 'Dialog-এর ভেতরে autofocus attribute কাজ করে।'], check: doc => doc.getElementById('box')?.tagName === 'DIALOG' && doc.getElementById('no')?.autofocus === true && !doc.getElementById('yes')?.autofocus && !doc.querySelector('[tabindex]:not([tabindex="0"]):not([tabindex="-1"])') },
 { text: ['Cancel closes the dialog and changes nothing. Escape must also be allowed to close it.', 'Cancel চাপলে dialog বন্ধ হয়, আর কিছু বদলায় না। Escape দিয়েও যেন বন্ধ করা যায়।'], hint: ['box.close() closes it. Do not stop the cancel event.', 'box.close() দিয়ে বন্ধ হয়। cancel event আটকাবেন না।'], check: (doc, win) => { const box = doc.getElementById('box'), s = doc.getElementById('status'); if (box?.tagName !== 'DIALOG' || !s) return false; const old = s.textContent; doc.getElementById('open').click(); if (!box.open) return false; const free = box.dispatchEvent(new win.Event('cancel', { cancelable: true })); if (!box.open) doc.getElementById('open').click(); doc.getElementById('no').click(); return free && !box.open && s.textContent === old; } },
 { text: ['Yes closes the dialog and #status says that the book was returned. A screen reader must hear it.', 'Yes চাপলে dialog বন্ধ হয় ও #status জানায় বই ফেরত হয়েছে। Screen reader-ও যেন শোনায়।'], hint: ['Give #status role="status" before the text changes.', 'লেখা বদলানোর আগেই #status-এ role="status" দিন।'], check: async (doc, win) => { const box = doc.getElementById('box'), s = doc.getElementById('status'); if (box?.tagName !== 'DIALOG' || !s) return false; doc.getElementById('open').click(); doc.getElementById('yes').click(); await new Promise(r => win.setTimeout(r, 60)); return !box.open && /return/i.test(s.textContent) && (s.getAttribute('role') === 'status' || s.getAttribute('aria-live') === 'polite'); } }] },
        { id: 'long-list', type: 'code', minutes: 40, title: ['Scroll 50,000 rows without freezing', 'আটকে না গিয়ে ৫০,০০০ সারি scroll করুন'],
 goal: ['A made-up exam site shows 50,000 results and phones freeze. Work out which rows to draw for a scroll position, when rows have different heights.', 'কাল্পনিক পরীক্ষার site-এ ৫০,০০০ ফল, ফোন আটকে যায়। সারির উচ্চতা আলাদা হলে কোন scroll অবস্থানে কোন সারি আঁকতে হবে বের করুন।'],
 learn: ['Keep a list of where every row starts (running total). A binary search finds the first visible row in about 16 steps for 50,000 rows. Draw from there to the bottom of the window, plus a few extra rows on both sides.', 'প্রতিটি সারি কোথায় শুরু তার তালিকা রাখুন (চলমান যোগফল)। Binary search ৫০,০০০ সারিতে প্রায় ১৬ ধাপে প্রথম দেখা যাওয়া সারি খুঁজে পায়। সেখান থেকে window-এর নিচ পর্যন্ত আঁকুন, দুই পাশে কয়েকটি বাড়তি।'],
 after: ['List libraries do this for you. Knowing the maths helps when rows jump or the scrollbar lies. If you can show pages instead, that is simpler still.', 'List library এ কাজ করে দেয়। হিসাব জানা থাকলে সারি লাফালে বা scrollbar ভুল দেখালে কাজে লাগে। Page-এ ভাগ করা গেলে তা আরও সহজ।'],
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
 { args: [[10, 10, 10, 10, 10], 0, 20, 0], want: { first: 0, last: 1, before: 0, after: 30 }, label: ['At the top: two rows fit exactly', 'শুরুতে: ঠিক দুটি সারি ধরে'] },
 { args: [[10, 10, 10, 10, 10], 15, 20, 0], want: { first: 1, last: 3, before: 10, after: 10 }, label: ['Half a row at both ends still counts', 'দুই পাশের আধা সারিও গোনা হয়'] },
 { args: [[10, 50, 10, 10, 100, 10], 60, 20, 1], want: { first: 1, last: 4, before: 10, after: 10 }, label: ['Different heights and one extra row', 'আলাদা উচ্চতা ও একটি বাড়তি সারি'] },
 { args: [[10, 10, 10], 999, 20, 0], want: { first: 1, last: 2, before: 10, after: 0 }, label: ['Scrolled past the end after a filter', 'Filter-এর পর শেষের বাইরে scroll'] },
 { args: [[10, 10], 0, 500, 5], want: { first: 0, last: 1, before: 0, after: 0 }, label: ['A short list in a tall window', 'লম্বা window-তে ছোট list'] },
 { args: [[], 0, 100, 2], want: { first: -1, last: -1, before: 0, after: 0 }, label: ['An empty list', 'খালি list'] }] }
    ]
});
}
