// Lessons of the frontend sector. Format: careers/sector-lessons.js.
SectorLessons.add('frontend', {
    html: [
        { id: 'semantic-tags', title: ['Tags that say what they mean', 'যে tag নিজের কাজ বলে দেয়'], min: 15,
            idea: [['HTML is not about looks. Each tag tells the browser what a part of the page is for: nav is the menu, main is the main content, button does something, a goes somewhere. The browser, search engines and screen readers all use this meaning.', 'HTML দিয়ে সাজানো হয় না, বলা হয় কোন অংশের কাজ কী। nav হলো মেনু, main হলো মূল লেখা, button কিছু একটা করে, আর a অন্য কোথাও নিয়ে যায়। ব্রাউজার, সার্চ ইঞ্জিন আর screen reader, সবাই এই অর্থটুকুই কাজে লাগায়।'],
                ['A div has no meaning. If you build a button from a div, you lose keyboard use, focus and the word "button" that a screen reader says. With a real button you get all three free.', 'div-এর নিজের কোনো অর্থ নেই। div দিয়ে বোতাম বানালে কিবোর্ড দিয়ে আর চাপা যায় না, focus আসে না, আর screen reader-ও “button” বলে না। আসল button ব্যবহার করলে এই তিনটিই এমনিতে পাওয়া যায়।']],
            example: { code: `<header><a href="/">Boi Ghor</a></header>
<nav aria-label="Main">
  <a href="/books">Books</a>
</nav>
<main>
  <h1>New books</h1>
  <button type="button">Show filters</button>
</main>
<footer>Open 9 am to 8 pm</footer>`, note: ['Read only the tag names. You already know what every part does, and so does a screen reader.', 'শুধু tag-এর নামগুলো পড়ুন। কোন অংশের কী কাজ, তাতেই বোঝা যাচ্ছে। Screen reader-ও ঠিক এভাবেই বোঝে।'] },
            mistakes: [['Using <div onclick> for a button.', 'বোতামের জায়গায় <div onclick> লেখা।'], ['Using a button to open another page. Use a link when the address changes.', 'অন্য পেজ খুলতে button ব্যবহার করা। চাপলে যদি ঠিকানা বদলায়, তাহলে লিংক (a) ব্যবহার করুন।']],
            task: ['Open any news site and write its page again with only header, nav, main, article, aside and footer. No CSS.', 'যেকোনো একটি খবরের সাইট খুলুন। তারপর শুধু header, nav, main, article, aside আর footer দিয়ে ওই পেজটি নিজে লিখুন। CSS লাগবে না।'], link: 'webhtml',
            quiz: [{ q: ['Which tag is right for "Delete" on the same page?', 'একই পেজে কিছু মুছে ফেলার জন্য “Delete” লাগবে। কোন tag ঠিক হবে?'], right: '<button type="button">', wrong: ['<a href="#">', '<div class="button">'], why: ['It does something here and does not go anywhere.', 'এটি এখানেই একটি কাজ করে, মানুষকে অন্য কোথাও নিয়ে যায় না।'] },
                { q: ['What do you lose with a clickable div?', 'div-কে বোতাম বানালে কী হারান?'], right: ['Keyboard use, focus and its name as a button', 'কিবোর্ড দিয়ে চাপা, focus পাওয়া, আর “button” বলে পরিচয়'], wrong: [['The colour', 'রং'], ['The page speed', 'পেজের গতি']], why: ['A div has no built-in behaviour.', 'div-এর নিজের কোনো আচরণ নেই।'] }] },
        { id: 'headings-text', title: ['Headings, lists and links', 'Heading, list ও লিংক'], min: 15,
            idea: [['Headings are the table of contents of your page. Use one h1 for the subject, h2 for each part and h3 inside a part. Do not skip a level because a smaller one looks nicer. Size is a job for CSS.', 'Heading হলো আপনার পেজের সূচিপত্র। পুরো বিষয়টির জন্য একটি h1, প্রতিটি অংশের জন্য h2, আর তার ভেতরের ছোট অংশের জন্য h3 দিন। ছোট অক্ষর সুন্দর লাগে বলে মাঝের একটি ধাপ বাদ দেবেন না। অক্ষর কত বড় হবে, সেটি CSS-এর কাজ।'],
                ['Use ul when the order does not matter and ol when it does. Link text must make sense alone, because many people jump from link to link. "Read the fee list" is clear. "Click here" is not.', 'ক্রমের গুরুত্ব না থাকলে ul, আর থাকলে ol ব্যবহার করুন। লিংকের লেখা একা পড়লেও যেন অর্থ বোঝা যায়, কারণ অনেকে এক লিংক থেকে আরেক লিংকে লাফিয়ে লাফিয়ে যান। “ফি-র তালিকা দেখুন” পরিষ্কার, “এখানে ক্লিক করুন” নয়।']],
            example: { code: `<h1>Admission 2027</h1>
<h2>How to apply</h2>
<ol>
  <li>Fill in the form</li>
  <li>Pay the fee</li>
</ol>
<h2>Fees</h2>
<p><a href="/fees">Read the fee list</a></p>`, note: ['The steps are in an ol because paying comes after the form.', 'আগে form, পরে ফি। ক্রম জরুরি, তাই ol।'] },
            mistakes: [['Choosing h4 because it is small.', 'ছোট দেখায় বলে h4 বেছে নেওয়া।'], ['Several links with the same words "Read more".', 'একই পেজে অনেকগুলো লিংকে শুধু “আরও পড়ুন” লেখা।']],
            task: ['Take a long Wikipedia article. Write down only its headings. Can a friend say what the article covers?', 'Wikipedia থেকে লম্বা একটি লেখা নিন। শুধু heading-গুলো কাগজে তুলুন। সেগুলো দেখে আপনার একজন বন্ধু কি বলতে পারেন লেখাটি কী নিয়ে?'], link: 'webhtml',
            quiz: [{ q: ['After an h2, which heading may come for a part inside it?', 'একটি h2-এর ভেতরের ছোট অংশে কোন heading দেবেন?'], right: 'h3', wrong: ['h4', 'h1'], why: ['Go down one level at a time.', 'এক ধাপ করে নিচে নামতে হয়।'] },
                { q: ['Which link text is best?', 'কোন লিংকের লেখা সবচেয়ে ভালো?'], right: ['Download the class routine (PDF)', 'ক্লাস রুটিন নামান (PDF)'], wrong: [['Click here', 'এখানে ক্লিক করুন'], ['Link', 'লিংক']], why: ['It makes sense even when read alone.', 'একা পড়লেও বোঝা যায় কী পাওয়া যাবে।'] }] },
        { id: 'images-tables', title: ['Images and tables that everyone can read', 'সবার বোঝার মতো ছবি ও table'], min: 20,
            idea: [['alt is the text people get when they cannot see the image. Say what the image tells, not "photo of". If it is only decoration, write alt="" so it is skipped. Also give width and height, so the page does not jump while the image loads.', 'ছবি দেখতে না পেলে মানুষ যে লেখাটি পান, সেটিই alt। ছবিটি কী বলছে তা লিখুন, “অমুকের ছবি” লেখার দরকার নেই। ছবি শুধু সাজানোর জন্য হলে alt="" দিন, তাহলে সেটি বাদ দিয়ে যাওয়া হয়। আর width ও height-ও দিন, যেন ছবি আসার সময় পেজ লাফিয়ে না ওঠে।'],
                ['A table is for data with rows and columns, never for layout. caption names it, th marks a heading cell, and scope says if that heading is for a column or a row.', 'Table ব্যবহার করুন সারি আর কলামে সাজানো তথ্যের জন্য, পেজ সাজানোর জন্য কখনো নয়। caption টেবিলের নাম দেয়, th বলে এটি শিরোনামের ঘর, আর scope বলে শিরোনামটি কলামের নাকি সারির।']],
            example: { code: `<img src="gate.webp" width="800" height="500"
     alt="College gate with the new ramp on the left">

<table>
  <caption>Bus times from Mirpur</caption>
  <tr><th scope="col">Bus</th><th scope="col">Leaves</th></tr>
  <tr><th scope="row">A</th><td>7:30</td></tr>
</table>`, note: ['A screen reader can now say "Bus A, Leaves, 7:30".', 'এখন screen reader পড়ে শোনাতে পারে, “Bus A, Leaves, 7:30”।'] },
            mistakes: [['alt="image123.jpg", or no alt at all.', 'alt="image123.jpg" লেখা, অথবা alt একেবারেই না দেওয়া।'], ['Building the page layout with a table.', 'Table দিয়ে পেজের layout বানানো।']],
            task: ['Write alt text for five photos on your phone. Read them to someone who cannot see the screen. Do they understand?', 'আপনার ফোনের পাঁচটি ছবির জন্য alt লিখুন। এমন কাউকে পড়ে শোনান, যিনি স্ক্রিনটি দেখছেন না। তিনি কি বুঝতে পারলেন?'], link: 'mdn',
            quiz: [{ q: ['A thin line picture only decorates the page. Its alt is', 'একটি রেখার ছবি, যা শুধু সাজানোর জন্য। তার alt কী হবে?'], right: 'alt=""', wrong: ['alt="line"', ['No alt attribute', 'কোনো alt থাকবে না']], why: ['An empty alt tells the screen reader to skip it.', 'alt খালি থাকলে screen reader ছবিটি বাদ দিয়ে এগিয়ে যায়।'] },
                { q: ['Why give width and height?', 'width ও height কেন দেবেন?'], right: ['The browser keeps the space, so nothing jumps', 'ব্রাউজার আগেই জায়গা রেখে দেয়, তাই পেজ লাফায় না'], wrong: [['The file becomes smaller', 'ফাইল ছোট হয়'], ['The picture becomes sharper', 'ছবি পরিষ্কার হয়']], why: ['A jumping page makes people tap the wrong thing.', 'পেজ হঠাৎ লাফালে মানুষ ভুল জায়গায় চাপ দিয়ে ফেলেন।'] }] },
        { id: 'forms-labels', title: ['Forms: labels and groups', 'Form: label ও group'], min: 20,
            idea: [['Every field needs a label. Join them with the same word in for and id. Then a tap on the label moves you into the field, and a screen reader says the name. A placeholder is not a label: it disappears when you type.', 'প্রতিটি ঘরের একটি label লাগে। label-এর for আর ঘরের id-তে একই শব্দ দিয়ে দুটিকে জুড়ে দিন। তাহলে label-এ চাপ দিলেই ঘরটিতে লেখা যায়, আর screen reader ঘরের নামটি পড়ে শোনায়। Placeholder দিয়ে label-এর কাজ হয় না, কারণ লিখতে শুরু করলেই সেটি মিলিয়ে যায়।'],
                ['Radio buttons that belong together go in a fieldset, and legend asks the question. Give each field a name, because only fields with a name are sent.', 'একই প্রশ্নের radio button-গুলো একটি fieldset-এ রাখুন, আর legend-এ প্রশ্নটি লিখুন। প্রতিটি ঘরে name দিন। name না থাকলে ওই ঘরের তথ্য পাঠানোই হয় না।']],
            example: { code: `<form method="post" action="/visit">
  <label for="phone">Phone number</label>
  <input id="phone" name="phone" type="tel" required>

  <fieldset>
    <legend>When will you come?</legend>
    <label><input type="radio" name="time" value="am"> Morning</label>
    <label><input type="radio" name="time" value="pm"> Evening</label>
  </fieldset>
  <button>Book a visit</button>
</form>`, note: ['Both radios share name="time", so only one can be chosen.', 'দুটি radio-র name একই, "time"। তাই দুটির মধ্যে একটিই বেছে নেওয়া যায়।'] },
            mistakes: [['Only a placeholder and no label.', 'label না দিয়ে শুধু placeholder দেওয়া।'], ['Two fields with the same id. The label then opens the wrong one.', 'দুটি ঘরে একই id দেওয়া। তখন label-এ চাপ দিলে ভুল ঘরে চলে যায়।']],
            task: ['Build a form for a blood donor list: name, phone, blood group, last donation date. Fill it in without a mouse.', 'রক্তদাতাদের জন্য একটি ফর্ম বানান: নাম, ফোন, রক্তের গ্রুপ আর শেষ রক্তদানের তারিখ। তারপর মাউস ছাড়াই সেটি পূরণ করে দেখুন।'], link: 'webforms',
            quiz: [{ q: ['How is a label joined to an input?', 'label আর input জোড়া লাগে কীভাবে?'], right: ['label for = input id', 'label-এর for = input-এর id'], wrong: [['label name = input name', 'label-এর name = input-এর name'], ['They must have the same class', 'দুটির class এক হতে হবে']], why: ['for looks for a matching id.', 'for একই নামের id খোঁজে।'] },
                { q: ['A field has an id but no name. What happens on send?', 'একটি ঘরে id আছে, কিন্তু name নেই। ফর্ম পাঠালে কী হবে?'], right: ['Its value is not sent', 'তার তথ্য যাবে না'], wrong: [['It is sent under its id', 'id-র নামে যাবে'], ['The form shows an error', 'form error দেখাবে']], why: ['The browser sends name and value pairs.', 'ব্রাউজার প্রতিটি ঘরের name আর value জোড়া করে পাঠায়।'] }] },
        { id: 'input-types-errors', title: ['Input types, autofill and clear errors', 'Input-এর ধরন, autofill ও পরিষ্কার এরর'], min: 20,
            idea: [['The right type does work for you. type="tel" opens a number keyboard, type="email" checks the shape, and autocomplete="name" lets the browser fill in what it knows. Less typing means fewer mistakes.', 'ঠিক type দিলে অনেক কাজ এমনিতেই হয়ে যায়। type="tel" দিলে সংখ্যার কিবোর্ড আসে, type="email" লেখার গঠনটি দেখে নেয়, আর autocomplete="name" থাকলে ব্রাউজার জানা তথ্য নিজেই বসিয়ে দেয়। কম টাইপ করতে হলে ভুলও কম হয়।'],
                ['An error must say three things: which field, what is wrong, and how to fix it. Put it beside the field and join it with aria-describedby. Checks in the page are only help. The server must check again.', 'ভালো একটি এরর মেসেজ তিনটি কথা বলে: কোন ঘরে সমস্যা, কী ভুল, আর কীভাবে ঠিক করবেন। মেসেজটি ঘরের পাশেই রাখুন, আর aria-describedby দিয়ে জুড়ে দিন। তবে পেজের যাচাই শুধু মানুষকে সাহায্য করার জন্য। সার্ভারে আবার যাচাই করতেই হবে।']],
            example: { code: `<label for="mail">Email</label>
<input id="mail" name="mail" type="email"
       autocomplete="email" required
       aria-invalid="true" aria-describedby="mail-error">
<p id="mail-error">Email needs an @ sign, for example mina@mail.example</p>`, note: ['The message gives an example, so the person knows what to type.', 'মেসেজে একটি উদাহরণও আছে, তাই কী লিখতে হবে তা সহজে বোঝা যায়।'] },
            mistakes: [['type="number" for a phone number. It can drop the first 0.', 'ফোন নম্বরের জন্য type="number" দেওয়া। এতে শুরুর 0 হারিয়ে যেতে পারে।'], ['One red message on top: "Invalid input".', 'পেজের ওপরে লাল অক্ষরে শুধু “ভুল তথ্য” লিখে দেওয়া।']],
            task: ['Take your donor form. Add the right type and autocomplete to every field, and write one helpful error for each.', 'আপনার রক্তদাতার ফর্মটি নিন। প্রতিটি ঘরে ঠিক type আর autocomplete দিন, আর প্রতিটির জন্য কাজের একটি এরর মেসেজ লিখুন।'], link: 'webforms',
            quiz: [{ q: ['Best type for a Bangladeshi mobile number?', 'বাংলাদেশের মোবাইল নম্বর লেখার ঘরে কোন type ভালো?'], right: 'tel', wrong: ['number', 'text'], why: ['It opens the number keyboard and keeps the first 0.', 'এতে সংখ্যার কিবোর্ড আসে, আবার শুরুর 0-ও ঠিক থাকে।'] },
                { q: ['The page checks every field. Must the server check too?', 'পেজেই সব যাচাই করা হচ্ছে। সার্ভারেও কি আবার করতে হবে?'], right: ['Yes, anyone can send a request without your page', 'হ্যাঁ, কারণ আপনার পেজ না খুলেও যে কেউ তথ্য পাঠাতে পারেন'], wrong: [['No, the browser is enough', 'না, ব্রাউজারই যথেষ্ট'], ['Only for passwords', 'শুধু পাসওয়ার্ডের জন্য']], why: ['Checks in the page can be skipped.', 'পেজের যাচাই এড়িয়ে যাওয়া যায়।'] }] }
    ],
    css: [
        { id: 'selectors-cascade', title: ['Selectors and which rule wins', 'Selector, আর কোন নিয়ম জেতে'], min: 20,
            idea: [['A CSS rule has a selector and some declarations. When two rules set the same property, the browser compares how exact the selectors are. An id beats a class, a class beats a tag. If they are equal, the later rule wins.', 'একটি CSS নিয়মে থাকে একটি selector আর কয়েকটি ঘোষণা। দুটি নিয়ম একই জিনিস বদলাতে চাইলে ব্রাউজার দেখে কোন selector বেশি নির্দিষ্ট। id জেতে class-এর সঙ্গে, class জেতে tag-এর সঙ্গে। দুটি সমান হলে যেটি পরে লেখা, সেটিই জেতে।'],
                ['Some values pass from parent to child, such as colour and font. Others, such as border and margin, do not. When a rule "does not work", open DevTools. The losing rules are crossed out, and you can see why.', 'কিছু মান বাইরের element থেকে ভেতরে চলে যায়, যেমন রং আর font। আবার border বা margin যায় না। কোনো নিয়ম “কাজ করছে না” মনে হলে DevTools খুলুন। যে নিয়মগুলো হেরে গেছে, সেগুলো কাটা দাগ দিয়ে দেখানো থাকে, আর কেন হারল তা-ও বোঝা যায়।']],
            example: { code: `p { color: gray; }
.note { color: navy; }
#exam { color: crimson; }

<p class="note" id="exam">Exam on Sunday</p>`, note: ['The text is crimson. Without the id it would be navy.', 'লেখাটির রং হবে crimson। id-র নিয়মটি না থাকলে হতো navy।'] },
            mistakes: [['Adding !important again and again until it works.', 'কাজ না হওয়া পর্যন্ত একের পর এক !important বসিয়ে যাওয়া।'], ['Styling with ids. Later it is hard to override them.', 'id দিয়ে style লেখা। পরে সেটি বদলানো কঠিন হয়ে যায়।']],
            task: ['Open DevTools on any site. Find a crossed out rule and explain in one sentence why it lost.', 'যেকোনো একটি সাইটে DevTools খুলুন। কাটা দাগ দেওয়া একটি নিয়ম খুঁজে এক বাক্যে লিখুন, সেটি কেন হারল।'], link: 'webcss',
            quiz: [{ q: ['.a { color: red } comes first, .b { color: blue } later. The element has both classes. Colour?', 'প্রথমে লেখা .a { color: red }, পরে .b { color: blue }। একটি element-এ দুটি class-ই আছে। তার রং কী হবে?'], right: 'blue', wrong: ['red', ['A mix', 'দুটির মিশ্রণ']], why: ['Both are one class, so the later one wins.', 'দুটি selector সমান নির্দিষ্ট, তাই যেটি পরে লেখা সেটি জিতেছে।'] },
                { q: ['Which value passes to child elements?', 'কোন মানটি ভেতরের element-এও চলে যায়?'], right: 'color', wrong: ['border', 'margin'], why: ['Text values are inherited, box values are not.', 'লেখার মানগুলো ভেতরে চলে যায়, বাক্সের মানগুলো যায় না।'] }] },
        { id: 'box-units', title: ['The box model and units', 'Box model ও মাপের একক'], min: 20,
            idea: [['Every element is a box: content, then padding, border and margin. By default width means only the content, so padding makes the box wider than you asked. With box-sizing: border-box the width includes padding and border.', 'প্রতিটি element আসলে একটি বাক্স। ভেতরে থাকে লেখা, তার বাইরে padding, তারপর border, সবার বাইরে margin। এমনিতে width মানে শুধু ভেতরের অংশটুকু, তাই padding দিলে বাক্সটি আপনার চাওয়া মাপের চেয়ে চওড়া হয়ে যায়। box-sizing: border-box দিলে width-এর মধ্যেই padding আর border ধরা থাকে।'],
                ['px is fixed. rem follows the text size the person chose, so use it for text and spacing. % follows the parent, and ch is about one letter wide, good for line length: max-width: 65ch.', 'px-এর মাপ বাঁধা। rem বাড়ে-কমে মানুষ নিজে অক্ষর যত বড় করে রেখেছেন সেই অনুযায়ী, তাই লেখা আর ফাঁকা জায়গার জন্য এটি নিন। % হিসাব হয় বাইরের বাক্স দেখে। আর ch প্রায় একটি অক্ষরের সমান চওড়া, তাই লাইন কত লম্বা হবে তা ঠিক করতে ভালো: max-width: 65ch।']],
            example: { code: `* { box-sizing: border-box; }
.card {
  width: 300px;
  padding: 1.25rem;
  border: 2px solid;
}
/* The card is 300 px wide. Without the first line: 344 px. */`, note: ['300 + 20 + 20 + 2 + 2 = 344. That is why cards suddenly do not fit.', '300 + 20 + 20 + 2 + 2 = 344। এ কারণেই একটি কার্ড হঠাৎ আর জায়গায় আঁটে না।'] },
            mistakes: [['Setting font-size in px everywhere, so the text does not grow for people who need it.', 'সব font-size px-এ দেওয়া। যাঁদের বড় অক্ষর দরকার, তাঁরা সেটিং বদলালেও তখন লেখা বড় হয় না।'], ['Fixed heights. Longer text then runs out of the box.', 'বাক্সের height বেঁধে দেওয়া। লেখা একটু বড় হলেই তখন বাক্সের বাইরে বেরিয়ে যায়।']],
            task: ['Set the browser text size to very large. Which part of your page breaks? Change those px to rem.', 'ব্রাউজারে অক্ষরের মাপ সবচেয়ে বড় করে দিন। আপনার পেজের কোথায় কোথায় ভেঙে যায়? সেই জায়গার px-গুলো বদলে rem করুন।'], link: 'webcss',
            quiz: [{ q: ['width: 200px, padding: 10px, border-box. How wide is the box?', 'width: 200px, padding: 10px, আর border-box দেওয়া আছে। বাক্সটি কত চওড়া হবে?'], right: '200 px', wrong: ['220 px', '180 px'], why: ['With border-box the padding is inside.', 'border-box হলে padding ভেতরেই থাকে।'] },
                { q: ['Best unit for text size?', 'লেখার আকারের জন্য কোন একক ভালো?'], right: 'rem', wrong: ['px', 'vh'], why: ['It respects the size the reader chose.', 'এটি পাঠকের বেছে নেওয়া মাপ মেনে চলে।'] }] },
        { id: 'flexbox', title: ['Flexbox: one direction', 'Flexbox: এক দিকে সাজানো'], min: 20,
            idea: [['Flexbox puts children in one row or one column. justify-content spreads them along that line, align-items lines them up across it, and gap makes the space. Learn these three first.', 'Flexbox ভেতরের জিনিসগুলোকে এক সারিতে বা এক কলামে সাজায়। justify-content সেই সারি বরাবর জায়গা ভাগ করে, align-items আড়াআড়ি দিকে সমান করে, আর gap মাঝখানে ফাঁকা রাখে। আগে এই তিনটি শিখে নিন।'],
                ['flex: 1 lets a child take the space that is left. flex-wrap: wrap lets children go to a new line on a small screen. margin-top: auto pushes one child to the end.', 'flex: 1 দিলে element-টি বাকি সব জায়গা নিয়ে নেয়। flex-wrap: wrap দিলে ছোট স্ক্রিনে জিনিসগুলো পরের লাইনে নেমে যায়। আর margin-top: auto একটি জিনিসকে একেবারে নিচে ঠেলে দেয়।']],
            example: { code: `.card { display: flex; flex-direction: column; gap: 12px; }
.card .buy { margin-top: auto; }

.menu { display: flex; justify-content: space-between;
        align-items: center; flex-wrap: wrap; }`, note: ['Cards of equal height now have their button on the same line at the bottom, with short or long text.', 'কার্ডগুলোর উচ্চতা সমান। তাই লেখা ছোট হোক বা বড়, সব বোতাম এখন নিচে এক লাইনে থাকে।'] },
            mistakes: [['Forgetting that flex-direction: column also turns the two align properties around.', 'flex-direction: column দিলে justify আর align-এর দিকও যে ঘুরে যায়, তা ভুলে যাওয়া।'], ['Making gaps with margins and then removing the last one.', 'margin দিয়ে মাঝখানে ফাঁকা বানানো, তারপর শেষেরটির margin আলাদা করে মোছা। gap দিলেই কাজ হয়ে যায়।']],
            task: ['Finish the first 12 levels of Flexbox Froggy. Then build a header with a logo left and three links right.', 'Flexbox Froggy-র প্রথম ১২টি ধাপ শেষ করুন। তারপর এমন একটি header বানান, যার বাঁয়ে লোগো আর ডানে তিনটি লিংক।'], link: 'froggy',
            quiz: [{ q: ['In a row, which property centres items from top to bottom?', 'এক সারির জিনিসগুলোকে ওপর-নিচের ঠিক মাঝখানে আনে কোনটি?'], right: 'align-items: center', wrong: ['justify-content: center', 'text-align: center'], why: ['align-items works across the line.', 'align-items আড়াআড়ি দিকে কাজ করে।'] },
                { q: ['How do you push a button to the bottom of a column card?', 'কার্ডটি flex column। বোতামটিকে একেবারে নিচে নেবেন কীভাবে?'], right: 'margin-top: auto', wrong: ['position: fixed', 'padding-top: 100px'], why: ['auto takes all the free space above it.', 'auto ওপরের সব ফাঁকা জায়গা টেনে নেয়, তাই বোতামটি নিচে নেমে যায়।'] }] },
        { id: 'grid', title: ['Grid: rows and columns together', 'Grid: সারি ও কলাম একসঙ্গে'], min: 20,
            idea: [['Grid is for two directions at once. You describe the columns, and the children fill the cells. fr is a share of the free space: 2fr 1fr gives two parts to the first column and one to the second.', 'Grid একসঙ্গে দুই দিকে সাজায়, সারি আর কলাম। আপনি কলামগুলো বলে দেন, আর জিনিসগুলো একে একে ঘরে বসে যায়। fr মানে ফাঁকা জায়গার একটি ভাগ: 2fr 1fr দিলে প্রথম কলাম পায় দুই ভাগ, দ্বিতীয়টি এক ভাগ।'],
                ['repeat(auto-fit, minmax(220px, 1fr)) is worth remembering. It makes as many columns as fit, each at least 220 px. The layout changes by itself, with no media query.', 'repeat(auto-fit, minmax(220px, 1fr)) লাইনটি মনে রাখার মতো। এটি প্রতিটি কলাম অন্তত ২২০ px চওড়া রেখে যতগুলো আঁটে ততগুলো বসায়। তাই media query ছাড়াই ছোট-বড় স্ক্রিনে layout নিজে থেকে বদলে যায়।']],
            example: { code: `.shop {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr));
  gap: 16px;
}`, note: ['One column on a phone, three on a tablet, five on a wide screen. min(220px, 100%) stops overflow in a very narrow box.', 'ফোনে একটি, ট্যাবলেটে তিনটি, আর বড় স্ক্রিনে পাঁচটির মতো কলাম হয়। min(220px, 100%) থাকায় খুব সরু জায়গাতেও কিছু বাইরে বেরিয়ে যায় না।'] },
            mistakes: [['Using grid for a simple row of buttons, where flex is easier.', 'মাত্র এক সারি বোতামের জন্য grid নেওয়া, যেখানে flex দিয়েই সহজে হয়।'], ['Changing the visual order so much that the Tab key jumps around.', 'চোখে দেখার ক্রম এতটাই বদলে ফেলা যে Tab চাপলে এলোমেলো জায়গায় চলে যায়।']],
            task: ['Finish Grid Garden to level 15. Build a photo gallery that works at 320 px and 1400 px without a media query.', 'Grid Garden-এর ১৫টি ধাপ শেষ করুন। তারপর media query ছাড়াই ছবির একটি গ্যালারি বানান, যা ৩২০ px আর ১৪০০ px, দুই জায়গাতেই সুন্দর দেখায়।'], link: 'garden',
            quiz: [{ q: ['grid-template-columns: 1fr 3fr in a 400 px box without gap. First column?', '৪০০ px চওড়া একটি বাক্সে grid-template-columns: 1fr 3fr, কোনো gap নেই। প্রথম কলামটি কত চওড়া?'], right: '100 px', wrong: ['133 px', '300 px'], why: ['Four shares of 100 px each.', 'মোট চার ভাগ, প্রতি ভাগ ১০০ px।'] },
                { q: ['When is flex the better choice?', 'কখন flex বেশি ভালো?'], right: ['One row of menu links', 'মেনুর এক সারি লিংক'], wrong: [['A photo wall in rows and columns', 'সারি-কলামে সাজানো ছবির দেয়াল'], ['A page with side bar, main and footer', 'Sidebar, main ও footer-সহ পুরো পেজ']], why: ['Flex is for one direction.', 'এক দিকের কাজের জন্য flex।'] }] },
        { id: 'responsive', title: ['Phone first, then wider', 'আগে ফোন, তারপর বড় স্ক্রিন'], min: 25,
            idea: [['Write the phone layout first, with no media query. It is usually one column. Then add rules for wider screens with @media (min-width: ...). Choose the width where your content starts to look bad, not the width of a certain phone.', 'আগে ফোনের layout লিখুন, কোনো media query ছাড়া। সাধারণত সেটি একটিমাত্র কলাম। তারপর চওড়া স্ক্রিনের জন্য @media (min-width: ...) দিয়ে নিয়ম যোগ করুন। কোন মাপে নিয়ম বদলাবে, তা ঠিক করুন আপনার লেখা কোথায় খারাপ দেখাতে শুরু করে তা দেখে, কোনো একটি ফোনের মাপ ধরে নয়।'],
                ['Three things break phones most: fixed widths, wide images and long words. max-width: 100% for images and the viewport meta tag solve much of it. Test at 320 px. The page must not scroll sideways.', 'ফোনে পেজ সবচেয়ে বেশি ভাঙে তিনটি কারণে: বাঁধা width, চওড়া ছবি আর লম্বা শব্দ। ছবিতে max-width: 100% আর viewport meta tag দিলেই অনেকটা ঠিক হয়ে যায়। ৩২০ px চওড়া করে পরীক্ষা করুন। পেজ যেন পাশের দিকে না সরে।']],
            example: { code: `<meta name="viewport" content="width=device-width, initial-scale=1">

img { max-width: 100%; height: auto; }
.page { display: grid; gap: 20px; }
@media (min-width: 700px) {
  .page { grid-template-columns: 220px 1fr; }
}`, note: ['The side bar moves beside the content only when there is room.', 'জায়গা থাকলে তবেই sidebar পাশে যায়।'] },
            mistakes: [['Leaving out the viewport tag. The phone then shows a tiny desktop page.', 'viewport tag না দেওয়া। তখন ফোনে পুরো পেজটি খুব ছোট হয়ে দেখা যায়।'], ['Hiding important content on phones.', 'ফোনে জরুরি অংশ লুকিয়ে ফেলা।']],
            task: ['Slowly drag your browser from 1200 px to 320 px on your own page. Write down every width where something breaks and fix it.', 'নিজের পেজটি ১২০০ px থেকে আস্তে আস্তে ৩২০ px পর্যন্ত সরু করুন। কোথায় কোথায় ভেঙে যায়, লিখে রাখুন, তারপর ঠিক করুন।'], link: 'fccweb',
            quiz: [{ q: ['Which media query fits phone first work?', '“আগে ফোন” নিয়মে কাজ করলে কোন media query মানায়?'], right: '@media (min-width: 700px)', wrong: ['@media (max-width: 700px)', '@media print'], why: ['You start small and add for wider screens.', 'ছোট স্ক্রিন দিয়ে শুরু, তারপর বড় স্ক্রিনের জন্য যোগ করা।'] },
                { q: ['A page scrolls sideways on a phone. First suspect?', 'ফোনে পেজটি পাশের দিকে সরে যাচ্ছে। আগে কী দেখবেন?'], right: ['An element with a fixed width, or a wide image', 'বেঁধে দেওয়া width বা বড় ছবি'], wrong: [['The font', 'Font'], ['Too many headings', 'বেশি heading']], why: ['Something is wider than the screen.', 'কিছু একটা স্ক্রিনের চেয়ে চওড়া।'] }] }
    ],
    'accessible-design': [
        { id: 'contrast', title: ['Contrast: text people can read', 'Contrast: যে লেখা পড়া যায়'], min: 15,
            idea: [['Contrast compares the brightness of the text and its background, from 1:1 to 21:1. The WCAG standard, level AA, asks for at least 4.5:1 for normal text and 3:1 for large text. Icons and field borders that matter need 3:1.', 'Contrast মানে লেখা আর তার পেছনের রঙের উজ্জ্বলতার তফাত, ১:১ থেকে ২১:১ পর্যন্ত। WCAG-র AA মান অনুযায়ী সাধারণ লেখায় লাগে অন্তত ৪.৫:১, আর বড় লেখায় ৩:১। যে icon বা ঘরের দাগ না দেখলে কাজ আটকায়, সেগুলোতেও লাগে ৩:১।'],
                ['Light grey text looks elegant on a designer screen and disappears on a cheap phone in the sun. Check every pair of colours with DevTools, also in dark mode and on hover.', 'হালকা ধূসর লেখা ডিজাইনারের স্ক্রিনে সুন্দর লাগে, কিন্তু রোদে দাঁড়িয়ে সস্তা ফোনে আর দেখাই যায় না। DevTools দিয়ে প্রতিটি রঙের জোড়া মেপে নিন। Dark mode-এ আর মাউস রাখলে যে রং হয়, সেগুলোও দেখুন।']],
            example: { code: `#999999 on #ffffff   2.8:1   too weak
#767676 on #ffffff   4.5:1   just enough
#4a4a4a on #ffffff   8.9:1   comfortable`, note: ['A small change of grey decides whether many people can read it.', 'ধূসর রংটি সামান্য গাঢ় করলেই আরও অনেক মানুষ লেখাটি পড়তে পারেন।'] },
            mistakes: [['Text on a photo without a dark layer behind it.', 'ছবির ওপর লেখা বসানো, কিন্তু মাঝখানে গাঢ় কোনো স্তর না রাখা।'], ['Checking only the main text and not buttons.', 'শুধু মূল লেখার রং মেপে দেখা, বোতামের লেখারটা না দেখা।']],
            task: ['Check five colour pairs on a site you use every day. Note the ones below 4.5:1 and suggest a better colour.', 'রোজ ব্যবহার করেন এমন একটি সাইট থেকে পাঁচটি রঙের জোড়া মাপুন। যেগুলো ৪.৫:১-এর কম, সেগুলোর জন্য ভালো একটি রং বলুন।'], link: 'weba11y',
            quiz: [{ q: ['Minimum contrast for normal text at level AA?', 'AA মান অনুযায়ী সাধারণ লেখায় অন্তত কত contrast লাগে?'], right: '4.5:1', wrong: ['3:1', '2:1'], why: ['3:1 is only for large text.', '৩:১ শুধু বড় লেখার জন্য।'] },
                { q: ['White text sits on a busy photo. Best fix?', 'পেছনে একেক সময় একেক ছবি, তার ওপর সাদা লেখা। ভালো সমাধান কোনটি?'], right: ['A dark layer between photo and text', 'ছবি ও লেখার মাঝে গাঢ় স্তর'], wrong: [['Make the text italic', 'লেখা বাঁকা করা'], ['Make the photo larger', 'ছবি বড় করা']], why: ['The background is then dark everywhere.', 'তখন ছবি যেমনই হোক, লেখার পেছনে সব সময় গাঢ় রং থাকে।'] }] },
        { id: 'keyboard-focus', title: ['Use it with the keyboard alone', 'শুধু কিবোর্ড দিয়ে চালানো'], min: 20,
            idea: [['Many people do not use a mouse. Tab moves forward, Shift+Tab goes back, Enter opens a link, Space presses a button. The focus outline shows where you are. If you remove it, those people are lost.', 'অনেক মানুষ মাউস ব্যবহার করেন না। Tab চাপলে সামনে যাওয়া যায়, Shift+Tab চাপলে পেছনে, Enter লিংক খোলে, আর Space বোতাম চাপে। Focus-এর দাগটি দেখায় আপনি এখন কোথায় আছেন। দাগটি তুলে দিলে তাঁরা পথ হারিয়ে ফেলেন।'],
                ['Style it with :focus-visible, so it appears for the keyboard and not for every mouse click. The Tab order follows the HTML order. Fix the HTML instead of writing tabindex="5".', 'দাগটি সাজান :focus-visible দিয়ে। তাহলে কিবোর্ড ব্যবহার করলে দেখা যায়, মাউসের প্রতিটি ক্লিকে নয়। Tab চাপলে কোনটির পরে কোনটিতে যাবে, তা ঠিক হয় HTML-এর ক্রম থেকে। তাই tabindex="5" না লিখে HTML-এর ক্রমটাই ঠিক করুন।']],
            example: { code: `:focus-visible {
  outline: 3px solid #1a5fd0;
  outline-offset: 3px;
}
.skip { position: absolute; left: -999px; }
.skip:focus { left: 16px; }

<a class="skip" href="#main">Skip to the content</a>`, note: ['The first Tab shows a link that jumps over the long menu.', 'প্রথমবার Tab চাপতেই একটি লিংক দেখা যায়, যেটি দিয়ে লম্বা মেনুটি এক লাফে পার হওয়া যায়।'] },
            mistakes: [['Writing *:focus { outline: none }.', '*:focus { outline: none } লেখা।'], ['A menu that opens only on hover.', 'এমন মেনু, যা শুধু মাউস রাখলেই খোলে।']],
            task: ['Put your mouse away for ten minutes. Try to book a bus ticket on a real site and stop before you pay. Where did you get stuck?', 'দশ মিনিট মাউসে হাত দেবেন না। আসল একটি সাইটে বাসের টিকিট কাটার চেষ্টা করুন, তবে টাকা দেওয়ার আগে থামুন। কোথায় আটকে গেলেন?'], link: 'weba11y',
            quiz: [{ q: ['Which rule keeps the outline for keyboard users?', 'কোনটি দিলে কিবোর্ড ব্যবহারকারীরা দাগটি দেখতে পান?'], right: ':focus-visible { outline: 3px solid }', wrong: ['*:focus { outline: none }', ':hover { outline: 3px solid }'], why: ['focus-visible matches keyboard focus.', 'focus-visible keyboard-এর focus ধরে।'] },
                { q: ['The Tab order is wrong. Best fix?', 'Tab-এর ক্রম ভুল। ভালো সমাধান?'], right: ['Put the HTML in the right order', 'HTML-এর ক্রম ঠিক করা'], wrong: [['Give every element a tabindex number', 'সব element-এ tabindex নম্বর দেওয়া'], ['Tell people to use a mouse', 'মানুষকে মাউস ব্যবহার করতে বলা']], why: ['Numbers soon get out of step with the page.', 'নিজে নম্বর বসালে পেজ বদলানোর পরে সেগুলো আর ঠিক থাকে না।'] }] },
        { id: 'targets-colour', title: ['Big enough to tap, clear without colour', 'চাপার মতো বড়, রং ছাড়াও পরিষ্কার'], min: 15,
            idea: [['WCAG 2.2 at level AA asks for tap targets of at least 24 by 24 px, or enough space around them. About 44 px is far easier for a thumb. You can keep the icon small and make the area around it larger with padding.', 'WCAG 2.2-এর AA মান অনুযায়ী চাপার জায়গা হতে হবে অন্তত ২৪ × ২৪ px, অথবা চারপাশে যথেষ্ট ফাঁকা। বুড়ো আঙুলের জন্য ৪৪ px-এর মতো হলে অনেক আরাম। Icon ছোট রেখেও padding দিয়ে চারপাশের চাপার জায়গা বড় করা যায়।'],
                ['Never use colour alone. Some people cannot tell red from green. Add a word, an icon or a line. The same goes for charts and for links inside text: underline them.', 'শুধু রং দিয়ে কিছু বোঝাবেন না, কারণ অনেকে লাল আর সবুজ আলাদা করতে পারেন না। রঙের সঙ্গে লেখা, icon বা দাগ দিন। চার্টের বেলাতেও তা-ই। আর লেখার ভেতরে লিংক থাকলে তার নিচে দাগ দিন।']],
            example: { code: `.icon-button { padding: 12px; }      /* 20 px icon, 44 px target */

<p class="error">✕ Phone: write 11 digits</p>
<p class="ok">✓ Email saved</p>`, note: ['Print the page in black and white. The two messages are still different.', 'পেজটি সাদা-কালোয় ছাপলেও দুটি মেসেজ আলাদা করে চেনা যায়।'] },
            mistakes: [['A red border as the only sign of an error.', 'এরর বোঝাতে শুধু লাল দাগ দেওয়া।'], ['A tiny × close button in the corner.', 'কোণায় একদম ছোট × বোতাম রাখা।']],
            task: ['Turn on greyscale on your phone for an hour. Which apps become hard to use, and why?', 'ফোনে এক ঘণ্টার জন্য greyscale চালু রাখুন। কোন অ্যাপটি ব্যবহার করা কঠিন হয়ে গেল, আর কেন?'], link: 'bad',
            quiz: [{ q: ['A 20 px icon needs a 44 px target. What do you do?', 'Icon-টি ২০ px, কিন্তু চাপার জায়গা চাই ৪৪ px। কী করবেন?'], right: ['Add 12 px padding', '১২ px padding দেব'], wrong: [['Make the icon 44 px', 'আইকনটি ৪৪ px করব'], ['Add margin', 'Margin দেব']], why: ['Padding belongs to the clickable area, margin does not.', 'Padding চাপার জায়গার মধ্যে পড়ে, margin পড়ে না।'] },
                { q: ['Which status can everyone understand?', 'কোনটি সবাই বুঝবে?'], right: ['✕ Payment failed, in red', 'লাল রঙে “✕ টাকা দেওয়া হয়নি”'], wrong: [['A red dot', 'একটি লাল ফোঁটা'], ['A red card border', 'কার্ডের লাল দাগ']], why: ['Word and icon work without colour.', 'লেখা আর আইকন রং ছাড়াও কাজ করে।'] }] },
        { id: 'screen-reader', title: ['Hear your page: screen readers and ARIA', 'পেজ কানে শুনুন: screen reader ও ARIA'], min: 25,
            idea: [['A screen reader speaks the name, the role and the state of each part: "Notifications, switch, on". Good HTML gives all three. Windows has Narrator, Android has TalkBack, iPhone and Mac have VoiceOver. Try one today.', 'Screen reader প্রতিটি অংশের নাম, কাজ আর অবস্থা পড়ে শোনায়: “Notifications, switch, on”। ভালো HTML লিখলে তিনটিই এমনিতে পাওয়া যায়। Windows-এ আছে Narrator, Android-এ TalkBack, iPhone আর Mac-এ VoiceOver। আজই একটি চালিয়ে দেখুন।'],
                ['ARIA adds information that HTML cannot give, such as aria-expanded for an open menu or role="status" for a message that appears. It adds words only. It does not add behaviour. The first rule of ARIA: use a real HTML element if there is one.', 'HTML যা বলতে পারে না, ARIA সেটুকু জানায়। যেমন মেনু খোলা আছে কি না তা বলে aria-expanded, আর হঠাৎ আসা মেসেজের জন্য role="status"। তবে ARIA শুধু কথা যোগ করে, কোনো কাজ যোগ করে না। তাই এর প্রথম নিয়ম হলো, আসল HTML element থাকলে সেটিই ব্যবহার করুন।']],
            example: { code: `<button aria-expanded="false" aria-controls="menu">Menu</button>
<ul id="menu" hidden>...</ul>

<button aria-label="Close">×</button>
<p role="status">3 books found</p>`, note: ['× alone may be read as "times". The label says what the button does.', 'শুধু × থাকলে screen reader “times” পড়ে শোনাতে পারে। label দিলে বোঝা যায় বোতামটি আসলে কী করে।'] },
            mistakes: [['role="button" on a div and thinking it now works with the keyboard.', 'div-এ role="button" লিখে দিলেই কিবোর্ড দিয়ে চাপা যাবে, এমন ভাবা।'], ['Forgetting to change aria-expanded when the menu opens.', 'মেনু খোলার পরেও aria-expanded আগের মতোই রেখে দেওয়া।']],
            task: ['Turn off the screen and use your page with TalkBack or Narrator only. Fix the first three confusing things you hear.', 'স্ক্রিনের দিকে না তাকিয়ে শুধু TalkBack বা Narrator দিয়ে আপনার পেজটি ব্যবহার করুন। প্রথম যে তিনটি জায়গায় গুলিয়ে গেলেন, সেগুলো ঠিক করুন।'], link: 'weba11y',
            quiz: [{ q: ['What does ARIA add to a div?', 'ARIA একটি div-এ কী যোগ করে?'], right: ['Only information for assistive tools', 'শুধু সহায়ক টুলের জন্য তথ্য'], wrong: [['Keyboard behaviour', 'কিবোর্ডের কাজ'], ['A nicer look', 'সুন্দর চেহারা']], why: ['Behaviour you must write yourself.', 'কাজটি আপনাকেই লিখতে হয়।'] },
                { q: ['A search shows "5 results" without reloading. How will a screen reader know?', 'পেজ না বদলেই “৫টি ফল” লেখাটি এল। Screen reader তা কীভাবে জানবে?'], right: 'role="status"', wrong: ['class="big"', 'title="results"'], why: ['Changes inside a status region are read aloud.', 'status দেওয়া অংশে কিছু বদলালেই সেটি পড়ে শোনানো হয়।'] }] }
    ],
    javascript: [
        { id: 'values-functions', title: ['Values, conditions and functions', 'মান, শর্ত ও ফাংশন'], min: 25,
            idea: [['Use const for a name that will not get a new value, and let when it will. Text is a string, numbers are numbers, and "5" + 1 is "51" because + joins text. Compare with ===, which does not change types behind your back.', 'যে নামের মান আর বদলাবে না তার জন্য const, আর বদলালে let ব্যবহার করুন। লেখা হলো string, সংখ্যা হলো number, আর "5" + 1 হয় "51", কারণ + লেখা জুড়ে দেয়। মেলানোর সময় === ব্যবহার করুন, এটি আপনাকে না জানিয়ে ধরন বদলে ফেলে না।'],
                ['A function takes input, does one job and returns an answer. If a function returns a value instead of writing to the page, you can test it and use it anywhere. An if with an early return keeps the code flat and easy to read.', 'একটি function ইনপুট নেয়, একটি কাজ করে, আর উত্তর ফেরত দেয়। সরাসরি পেজে না লিখে মানটি ফেরত দিলে সেটি পরীক্ষা করা যায়, আর যেকোনো জায়গায় ব্যবহারও করা যায়। শুরুতেই if দিয়ে return করে ফেললে কোড সোজা থাকে, পড়তেও সহজ হয়।']],
            example: { code: `function fare(km, isStudent) {
  if (km <= 0) return 0;
  const full = 10 + km * 3;
  return isStudent ? full / 2 : full;
}
fare(10, false);  // 40
fare(10, true);   // 20`, note: ['The first line handles the odd case. The rest can be simple.', 'প্রথম লাইনটি অদ্ভুত ইনপুটগুলো সামলে নেয়, তাই বাকি কোড সহজ থাকে।'] },
            mistakes: [['Adding form values without Number(): "2" + "3" is "23".', 'Number() না দিয়েই ফর্মের মান যোগ করা। তখন "2" + "3" হয়ে যায় "23"।'], ['Using == and being surprised that 0 == "" is true.', '== ব্যবহার করা, আর তারপর 0 == "" সত্য হতে দেখে অবাক হওয়া।']],
            task: ['Write a function grade(marks) that gives "A+", "A", "Pass" or "Fail". Test 0, 39, 40, 79, 80 and 100.', 'grade(marks) নামে একটি function লিখুন, যা "A+", "A", "Pass" বা "Fail" ফেরত দেয়। ০, ৩৯, ৪০, ৭৯, ৮০ আর ১০০ দিয়ে পরীক্ষা করুন।'], link: 'mdnjs',
            quiz: [{ q: ['"5" + 1 gives', '"5" + 1 এর ফল'], right: '"51"', wrong: ['6', ['An error', 'একটি এরর']], why: ['+ with text joins.', 'লেখার সঙ্গে + দিলে জোড়া লাগে।'] },
                { q: ['Why return a value instead of printing it?', 'Print না করে মান ফেরত দেবেন কেন?'], right: ['You can test it and reuse it', 'পরীক্ষা করা ও আবার ব্যবহার করা যায়'], wrong: [['It is shorter', 'কোড ছোট হয়'], ['Printing is not allowed', 'Print করা নিষেধ']], why: ['The caller decides what to do with the answer.', 'উত্তরটি দিয়ে কী করা হবে, তা ঠিক করে যে কোড function-টি ডেকেছে।'] }] },
        { id: 'arrays-objects', title: ['Lists of things: arrays and objects', 'জিনিসের তালিকা: array ও object'], min: 25,
            idea: [['An object describes one thing with names and values. An array is a list. Most screens show an array of objects: products, messages, students.', 'Object একটি জিনিসের বর্ণনা দেয়, নাম আর মান দিয়ে। Array হলো তালিকা। বেশির ভাগ স্ক্রিনের পেছনেই থাকে object-এর একটি array: পণ্য, মেসেজ বা শিক্ষার্থীদের তালিকা।'],
                ['Four methods do most of the work. map changes every item, filter keeps some, find gives the first match, and reduce turns the list into one value. None of them changes the original list.', 'চারটি method দিয়েই বেশির ভাগ কাজ হয়ে যায়। map প্রতিটি জিনিস বদলে দেয়, filter বেছে কয়েকটি রাখে, find প্রথম যেটি মেলে সেটি দেয়, আর reduce পুরো তালিকা থেকে একটি মান বের করে। কোনোটিই আসল তালিকাটি বদলায় না।']],
            example: { code: `const books = [
  { title: 'Himu', price: 200, stock: 3 },
  { title: 'Misir Ali', price: 250, stock: 0 }
];
const ready = books.filter(b => b.stock > 0);
const names = ready.map(b => b.title);           // ['Himu']
const total = books.reduce((sum, b) => sum + b.price * b.stock, 0);  // 600`, note: ['Each line reads like a sentence: keep those in stock, take the titles.', 'প্রতিটি লাইন একটি বাক্যের মতো পড়া যায়: যেগুলো আছে সেগুলো রাখো, তারপর তাদের নাম নাও।'] },
            mistakes: [['Forgetting the start value 0 in reduce.', 'reduce-এ শুরুর মান 0 দিতে ভুলে যাওয়া।'], ['Using map only to loop, and ignoring the new list.', 'শুধু একে একে ঘোরার জন্য map ব্যবহার করা, আর নতুন তালিকাটি কোনো কাজে না লাগানো।']],
            task: ['Make an array of ten students with name, dept and cgpa. Print the names of CSE students above 3.5, sorted.', 'নাম, dept আর cgpa দিয়ে দশজন শিক্ষার্থীর একটি array বানান। CSE-র যাঁদের cgpa ৩.৫-এর বেশি, তাঁদের নাম সাজিয়ে দেখান।'], link: 'exjs',
            quiz: [{ q: ['Which method gives a list of only the titles?', 'শুধু নামের তালিকা দেয় কোনটি?'], right: 'map', wrong: ['filter', 'find'], why: ['map makes one new value from each item.', 'map প্রতিটি জিনিস থেকে একটি করে নতুন মান বানায়।'] },
                { q: ['[1,2,3].filter(n => n > 1) gives', '[1,2,3].filter(n => n > 1) দেয়'], right: '[2, 3]', wrong: ['[false, true, true]', '2'], why: ['filter keeps the items where the test is true.', 'যেগুলোর বেলায় শর্তটি সত্য, filter শুধু সেগুলো রাখে।'] }] },
        { id: 'dom-events', title: ['Change the page: DOM and events', 'পেজ বদলানো: DOM ও event'], min: 25,
            idea: [['The browser turns HTML into a tree of objects, the DOM. querySelector finds a part, textContent changes its text, classList changes its look. addEventListener runs your function when something happens.', 'ব্রাউজার HTML থেকে object-এর একটি গাছ বানায়, যার নাম DOM। querySelector দিয়ে একটি অংশ খুঁজে নেওয়া যায়, textContent দিয়ে তার লেখা আর classList দিয়ে তার চেহারা বদলানো যায়। আর addEventListener কিছু একটা ঘটলে আপনার function চালায়।'],
                ['An event travels up from the clicked element to its parents. So one listener on the list can serve a hundred rows, also rows added later. For a form, listen to submit and call preventDefault if you handle it yourself.', 'ক্লিক হলে খবরটি ওই element থেকে তার বাইরের element-গুলোর দিকে উঠতে থাকে। তাই পুরো তালিকায় একটি listener দিলেই একশোটি সারির কাজ হয়, পরে যোগ হওয়া সারিরও। ফর্মের বেলায় submit শুনুন, আর কাজটি নিজে করলে preventDefault ডাকুন।']],
            example: { code: `const list = document.querySelector('#cart');
list.addEventListener('click', event => {
  const button = event.target.closest('button[data-id]');
  if (!button) return;
  removeItem(button.dataset.id);
});`, note: ['closest finds the button even if the click landed on the icon inside it.', 'চাপটি ভেতরের icon-এ পড়লেও closest ঠিক বোতামটি খুঁজে নেয়।'] },
            mistakes: [['addEventListener("click", save()) runs save at once. Pass save without brackets.', 'addEventListener("click", save()) লেখা। তখন save সঙ্গে সঙ্গেই চলে যায়। Bracket ছাড়া শুধু save লিখুন।'], ['Listening only to the click on the button and not to submit of the form.', 'ফর্মের submit না শুনে শুধু বোতামের ক্লিক শোনা। তখন Enter চাপলে কিছু হয় না।']],
            task: ['Build a counter with +, − and Reset. Then add a list where every item has a Delete button, using only one listener.', '+, − আর Reset বোতাম দিয়ে একটি counter বানান। তারপর এমন একটি তালিকা বানান, যার প্রতিটি সারিতে Delete আছে, কিন্তু listener মাত্র একটি।'], link: 'mdnjs',
            quiz: [{ q: ['Which line is right?', 'কোন লাইনটি ঠিক?'], right: "button.addEventListener('click', save)", wrong: ["button.addEventListener('click', save())", "button.click = 'save'"], why: ['You give the function itself. The browser calls it later.', 'আপনি function-টিই হাতে তুলে দিচ্ছেন। ব্রাউজার সেটি পরে, ক্লিক হলে চালাবে।'] },
                { q: ['Why put one listener on the list?', 'পুরো তালিকায় একটি listener কেন?'], right: ['It also works for rows added later', 'পরে যোগ হওয়া সারিতেও কাজ করে'], wrong: [['It looks better', 'দেখতে ভালো'], ['Buttons cannot have listeners', 'বোতামে listener দেওয়া যায় না']], why: ['The click travels up to the list.', 'ক্লিকটি ওপরে তালিকা পর্যন্ত যায়।'] }] },
        { id: 'no-mutation', title: ['State: make a new copy, do not edit', 'State: পুরোনোটা না বদলে নতুন কপি'], min: 20,
            idea: [['State is the data behind the screen. When it changes, the screen must be drawn again. If you edit the old array in place, React cannot see that it changed, because it is still the same array.', 'স্ক্রিনে যা দেখা যায়, তার পেছনের তথ্যকে বলে state। এটি বদলালে স্ক্রিন নতুন করে আঁকতে হয়। কিন্তু পুরোনো array-টির ভেতরেই বদল করলে React টের পায় না, কারণ তার কাছে array তো সেই একটাই।'],
                ['So make a new one. Spread copies: [...list, item] adds, filter removes, and map with { ...item, done: true } changes one. The old version stays, which makes undo easy.', 'তাই নতুন একটি বানান। Spread দিয়ে কপি হয়: [...list, item] নতুন একটি যোগ করে, filter একটি বাদ দেয়, আর { ...item, done: true } দিয়ে map একটিকে বদলায়। পুরোনো তালিকাটি থেকেই যায়, তাই undo বানানোও সহজ।']],
            example: { code: `const old = [{ id: 1, done: false }, { id: 2, done: false }];

const added   = [...old, { id: 3, done: false }];
const removed = old.filter(t => t.id !== 1);
const ticked  = old.map(t => t.id === 2 ? { ...t, done: true } : t);

old === ticked;   // false, so the screen knows it must update`, note: ['old still has two open tasks after all of this.', 'এত কিছুর পরেও old-এর ভেতরে দুটি কাজ আগের মতোই আছে।'] },
            mistakes: [['list.push(item) and list.sort() change the old array.', 'list.push(item) বা list.sort() লেখা। এগুলো পুরোনো array-টিই বদলে দেয়।'], ['Thinking spread copies everything. Inner objects are still shared.', 'Spread দিলে ভেতরের সবকিছুও কপি হয়ে যায়, এমন ভাবা। ভেতরের object-গুলো আগেরটিই থাকে।']],
            task: ['Write add, remove and toggle for a to-do list without push, splice or sort. Then add an undo button.', 'push, splice বা sort ছাড়া একটি to-do তালিকার যোগ করা, মোছা আর টিক দেওয়ার কোড লিখুন। তারপর একটি undo বোতাম দিন।'], link: 'exjs',
            quiz: [{ q: ['Which one leaves the old list unchanged?', 'কোনটি পুরোনো তালিকা বদলায় না?'], right: '[...list, item]', wrong: ['list.push(item)', 'list.sort()'], why: ['It builds a new array.', 'এটি নতুন array বানায়।'] },
                { q: ['const b = { ...a }; b.address.city = "Khulna". What about a?', 'const b = { ...a }; b.address.city = "Khulna"। তাহলে a-এর কী হবে?'], right: ['a.address.city changes too', 'a.address.city-ও বদলাবে'], wrong: [['a stays the same', 'a আগের মতোই থাকবে'], ['It is an error', 'এরর হবে']], why: ['Spread copies one level. address is the same object.', 'Spread শুধু ওপরের এক স্তর কপি করে। ভেতরের address দুজনের একই object।'] }] },
        { id: 'async-fetch', title: ['Wait for the network: async, await and fetch', 'নেটওয়ার্কের জন্য অপেক্ষা: async, await আর fetch'], min: 25,
            idea: [['An answer from a server takes time. fetch gives you a promise: a note that says the answer will come. await waits for it, and the page stays usable meanwhile. You use await inside an async function.', 'সার্ভার থেকে উত্তর আসতে সময় লাগে। তাই fetch আপনাকে একটি promise দেয়, মানে একটি কথা যে উত্তর পরে আসবে। await সেই উত্তরের জন্য অপেক্ষা করে, আর এর মধ্যে পেজটি আগের মতোই ব্যবহার করা যায়। await লেখা হয় async function-এর ভেতরে।'],
                ['Plan for failure. fetch throws an error only when the network fails. For 404 or 500 it still "works", so check response.ok. And show something while people wait.', 'ব্যর্থ হলে কী হবে, তা আগেই ভাবুন। fetch এরর দেয় শুধু নেটওয়ার্ক কাজ না করলে। 404 বা 500 এলে তার কাছে সব “ঠিকই আছে”, তাই response.ok দেখে নিন। আর অপেক্ষার সময়টুকুতে মানুষকে কিছু একটা দেখান।']],
            example: { code: `async function loadBooks() {
  say('Loading...');
  try {
    const response = await fetch('/api/books');
    if (!response.ok) throw new Error('Status ' + response.status);
    show(await response.json());
  } catch {
    say('The books did not load. Try again.');
  }
}`, note: ['Both kinds of failure end in the same place, the catch.', 'দুই রকম ব্যর্থতাই শেষে একই জায়গায় আসে, catch-এ।'] },
            mistakes: [['Forgetting await and getting a Promise instead of data.', 'await লিখতে ভুলে যাওয়া। তখন তথ্যের বদলে হাতে আসে একটি Promise।'], ['Ten awaits in a row for things that could load together. Use Promise.all.', 'যে দশটি জিনিস একসঙ্গে আনা যেত, সেগুলো একটির পরে একটি await করা। তার বদলে Promise.all ব্যবহার করুন।']],
            task: ['Load posts from jsonplaceholder.typicode.com/posts and show ten titles, with loading and error messages. Turn off the network and test.', 'jsonplaceholder.typicode.com/posts থেকে পোস্ট এনে দশটি শিরোনাম দেখান। লোড হওয়ার আর এররের মেসেজও রাখুন। ইন্টারনেট বন্ধ করেও একবার দেখুন।'], link: 'mdnjs',
            quiz: [{ q: ['The server answers 500. What does fetch do?', 'সার্ভার 500 দিল। fetch কী করে?'], right: ['Gives a response with ok = false', 'ok = false সহ একটি response দেয়'], wrong: [['Throws an error', 'এরর দেয়'], ['Tries again', 'আবার চেষ্টা করে']], why: ['It reached the server, so for fetch it worked.', 'রিকোয়েস্ট সার্ভারে পৌঁছেছে, উত্তরও এসেছে। তাই fetch ধরে নেয় কাজ হয়েছে।'] },
                { q: ['Three independent requests of 1 second each. Fastest way?', 'আলাদা তিনটি রিকোয়েস্ট, প্রতিটিতে ১ সেকেন্ড লাগে। সবচেয়ে দ্রুত উপায় কোনটি?'], right: 'await Promise.all([a(), b(), c()])', wrong: ['await a(); await b(); await c();', 'await a(b(c()))'], why: ['They run together, about 1 second in total.', 'একসঙ্গে চলে, মোট প্রায় ১ সেকেন্ড।'] }] }
    ],
    react: [
        { id: 'components-props', title: ['Components and props', 'Component ও props'], min: 25,
            idea: [['A component is a function that returns a piece of the screen. You write it once and use it many times. Its name starts with a capital letter, so React can tell it from an HTML tag.', 'Component হলো একটি function, যা স্ক্রিনের একটি টুকরো ফেরত দেয়। একবার লিখে বহু জায়গায় ব্যবহার করা যায়। এর নাম বড় হাতের অক্ষর দিয়ে শুরু হয়, তাতে React বোঝে এটি সাধারণ HTML tag নয়।'],
                ['Props are the inputs. The parent gives them, the component reads them and never changes them. Curly brackets in JSX mean "put a JavaScript value here".', 'Props হলো component-এর ইনপুট। বাইরের component এগুলো পাঠায়, আর ভেতরেরটি শুধু পড়ে, কখনো বদলায় না। JSX-এ { } লেখার মানে, “এখানে JavaScript-এর একটি মান বসাও”।']],
            example: { code: `function BookCard({ title, price, onBuy }) {
  return (
    <article>
      <h3>{title}</h3>
      <p>{price} taka</p>
      <button onClick={onBuy}>Buy</button>
    </article>
  );
}
<BookCard title="Himu" price={200} onBuy={() => add(7)} />`, note: ['The card does not know what buying means. It only tells its parent.', 'কেনার পরে কী হবে, কার্ডটি তা জানে না। সে শুধু বাইরের component-কে খবরটি জানায়।'] },
            mistakes: [['One component of 400 lines. Split where you would give a part its own name.', '৪০০ লাইনের একটি component লেখা। যে অংশের আলাদা একটি নাম দেওয়া যায়, সেটি আলাদা করে ফেলুন।'], ['price="200" sends text. Use price={200} for a number.', 'price="200" লেখা। এতে সংখ্যা নয়, লেখা যায়। সংখ্যা পাঠাতে লিখুন price={200}।']],
            task: ['Draw boxes around the parts of a Facebook post and name each one. Then build three of them as components.', 'Facebook-এর একটি পোস্টের ছবি তুলে তার অংশগুলোর চারপাশে বাক্স আঁকুন, আর নাম দিন। তারপর তার তিনটি component বানান।'], link: 'thinking',
            quiz: [{ q: ['May a component change its own props?', 'Component কি নিজের props বদলাতে পারে?'], right: ['No, it only reads them', 'না, শুধু পড়ে'], wrong: [['Yes, always', 'হ্যাঁ, সবসময়'], ['Only numbers', 'শুধু সংখ্যা']], why: ['Props belong to the parent.', 'Props বাইরের component-এর জিনিস।'] },
                { q: ['How do you pass the number 5?', '৫ সংখ্যাটি কীভাবে পাঠাবেন?'], right: 'count={5}', wrong: ['count="5"', 'count=5'], why: ['Curly brackets hold a JavaScript value.', '{ }-এর ভেতরে JavaScript-এর মান থাকে।'] }] },
        { id: 'state-events', title: ['State: the memory of a component', 'State: component-এর মনে রাখা'], min: 25,
            idea: [['useState gives a value and a function to change it. When you call that function, React runs the component again and updates the screen. A normal variable would be forgotten each time.', 'useState আপনাকে দুটি জিনিস দেয়: একটি মান, আর সেটি বদলানোর একটি function। Function-টি ডাকলে React component-টি আবার চালায়, আর স্ক্রিন নতুন করে আঁকে। সাধারণ variable হলে প্রতিবার মান মুছে শুরু থেকে শুরু হতো।'],
                ['The new value arrives with the next run, not on the next line. If the new value depends on the old, pass a function: setCount(c => c + 1).', 'নতুন মানটি পরের লাইনেই পাওয়া যায় না, পাওয়া যায় component পরের বার চললে। নতুন মান যদি পুরোনোটির ওপর নির্ভর করে, তাহলে একটি function দিন: setCount(c => c + 1)।']],
            example: { code: `function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(c => c + 1)}>
      Clicked {count} times
    </button>
  );
}`, note: ['You never touch the text of the button. You change the state and the text follows.', 'বোতামের লেখায় আলাদা করে হাত দিতে হয় না। State বদলালেই লেখা বদলে যায়।'] },
            mistakes: [['count++ or list.push() without the set function. The screen does not change.', 'set function না ডেকে count++ বা list.push() লেখা। তখন স্ক্রিনে কিছুই বদলায় না।'], ['onClick={save()} runs at once. Write onClick={save}.', 'onClick={save()} লেখা। তখন ক্লিকের আগেই সেটি চলে যায়। লিখুন onClick={save}।']],
            task: ['Build a letter counter for a text box with a limit of 160, like an SMS. Turn the number red and add a word when it is too long.', 'SMS-এর মতো ১৬০ অক্ষরের সীমা দিয়ে একটি লেখার ঘর বানান। সীমা পার হলে সংখ্যাটি লাল হবে, আর পাশে একটি শব্দেও তা জানাবে।'], link: 'ttt',
            quiz: [{ q: ['count is 0. After setCount(count + 1), the next line prints count. What do you see?', 'count এখন 0। setCount(count + 1) লিখে ঠিক পরের লাইনে count print করলেন। কী দেখবেন?'], right: '0', wrong: ['1', 'undefined'], why: ['The new value comes in the next run.', 'নতুন মান পরের বারে আসে।'] },
                { q: ['Why not a normal let variable?', 'সাধারণ let variable নয় কেন?'], right: ['It is reset on each run and does not update the screen', 'মান প্রতিবার শুরু থেকে শুরু হয়, আর স্ক্রিনও বদলায় না'], wrong: [['let is slower', 'let ধীর'], ['let is not allowed in functions', 'ফাংশনে let চলে না']], why: ['State is kept by React between runs.', 'State React নিজে মনে রাখে।'] }] },
        { id: 'derived-lists', title: ['Lists, keys and values you can work out', 'তালিকা, key আর হিসাব করে পাওয়া মান'], min: 20,
            idea: [['Keep as little state as possible. If a value can be worked out from other state, work it out while drawing. A filtered list, a total or a count of unread messages is not state.', 'State যত কম, ঝামেলা তত কম। অন্য state থেকে যে মান বের করা যায়, সেটি আঁকার সময়ই হিসাব করে নিন। বাছাই করা তালিকা, মোট দাম বা কয়টি মেসেজ পড়া হয়নি, এগুলো আলাদা state নয়।'],
                ['When you draw a list with map, each item needs a key. A key tells React which row is which when the order changes. Use an id from your data, not the position in the list.', 'map দিয়ে তালিকা আঁকলে প্রতিটি জিনিসের একটি key লাগে। ক্রম বদলে গেলেও key দেখে React বোঝে কোন সারি কোনটি। Key হিসেবে তথ্যের id দিন, তালিকায় কত নম্বরে আছে তা নয়।']],
            example: { code: `const [word, setWord] = useState('');
const found = books.filter(b => b.title.toLowerCase().includes(word.toLowerCase()));

<input value={word} onChange={e => setWord(e.target.value)} />
<ul>{found.map(b => <li key={b.id}>{b.title}</li>)}</ul>
<p>{found.length} books</p>`, note: ['One state, three things on screen that always agree.', 'State মাত্র একটি, তবু স্ক্রিনের তিনটি জিনিস সব সময় মিলে থাকে।'] },
            mistakes: [['Keeping both books and foundBooks in state. One day they disagree.', 'books আর foundBooks, দুটিই state-এ রাখা। একদিন না একদিন দুটি আর মিলবে না।'], ['key={index} in a list that can be sorted or deleted from.', 'যে তালিকা সাজানো বা মোছা যায়, সেখানে key={index} দেওয়া।']],
            task: ['Build a phone book with search and a "favourites only" box. Keep the list, the search word and the box in state, and nothing else.', 'খোঁজার একটি ঘর আর “শুধু প্রিয়” লেখা একটি টিকবাক্সসহ ফোন নম্বরের তালিকা বানান। State-এ রাখবেন শুধু তালিকা, খোঁজার শব্দ আর টিকবাক্সটি।'], link: 'thinking',
            quiz: [{ q: ['Which one should NOT be state?', 'কোনটি state হওয়া উচিত নয়?'], right: ['The total price of the cart', 'Cart-এর মোট দাম'], wrong: [['The search word', 'খোঁজার শব্দ'], ['The items in the cart', 'Cart-এর জিনিসগুলো']], why: ['It can be worked out from the items.', 'জিনিসগুলো থেকেই হিসাব করা যায়।'] },
                { q: ['Best key for a list of students?', 'শিক্ষার্থীর তালিকার জন্য ভালো key?'], right: 'student.id', wrong: ['index', 'Math.random()'], why: ['It stays the same when the order changes.', 'ক্রম বদলালেও id একই থাকে।'] }] },
        { id: 'effects-data', title: ['Load data without fighting React', 'React-এ ডেটা আনা'], min: 30,
            idea: [['useEffect connects a component with something outside React, such as a server or a timer. It runs after the screen is drawn. The list at the end says when to run again. The function you return cleans up.', 'useEffect একটি component-কে React-এর বাইরের কিছুর সঙ্গে যুক্ত করে, যেমন সার্ভার বা timer। এটি চলে স্ক্রিন আঁকা হয়ে গেলে। শেষের তালিকাটি বলে দেয় কখন আবার চলতে হবে। আর আপনি যে function ফেরত দেন, সেটি শেষে সব গুছিয়ে দেয়।'],
                ['When people type fast, an old answer can arrive after a new one. Cancel the old request in the cleanup. In real projects a framework or a library such as TanStack Query does this for you. You do not need an effect for clicks or for values you can work out.', 'মানুষ দ্রুত টাইপ করলে পুরোনো প্রশ্নের উত্তর নতুনটির পরেও আসতে পারে। তাই গুছানোর function-এ পুরোনো রিকোয়েস্টটি বাতিল করুন। বড় প্রজেক্টে framework বা TanStack Query-র মতো লাইব্রেরিই এটি করে দেয়। ক্লিকের কাজে, বা হিসাব করেই পাওয়া যায় এমন মানের জন্য effect লাগে না।']],
            example: { code: `useEffect(() => {
  const stop = new AbortController();
  fetch('/api/books?q=' + encodeURIComponent(word), { signal: stop.signal })
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(setBooks)
    .catch(() => { if (!stop.signal.aborted) setFailed(true); });
  return () => stop.abort();
}, [word]);`, note: ['A new word first aborts the old request, then starts the next one.', 'নতুন শব্দ লিখলে আগে পুরোনো রিকোয়েস্ট বাতিল হয়, তারপর নতুনটি যায়।'] },
            mistakes: [['Leaving out the list, so the effect runs after every drawing and may loop for ever.', 'শেষের তালিকাটি না দেওয়া। তখন প্রতিবার আঁকার পরে effect চলে, আর কখনো কখনো থামেই না।'], ['Using an effect to calculate a total.', 'মোট হিসাব করতে effect ব্যবহার করা।']],
            task: ['Build a live search with a public API. Type very fast and check that the last word always wins.', 'সবার জন্য খোলা একটি API দিয়ে এমন search বানান, যা লিখতে লিখতেই ফল দেখায়। খুব দ্রুত টাইপ করে দেখুন, শেষ শব্দটির ফলই থাকে কি না।'], link: 'reactstate',
            quiz: [{ q: ['When does useEffect(fn, [word]) run again?', 'useEffect(fn, [word]) আবার কখন চলে?'], right: ['When word has changed', 'word বদলালে'], wrong: [['Every second', 'প্রতি সেকেন্ডে'], ['Never', 'কখনো না']], why: ['The list names what it depends on.', 'Effect কোন কোন মানের ওপর নির্ভর করে, এই তালিকায় সেটিই লেখা থাকে।'] },
                { q: ['What is the returned function for?', 'ফেরত দেওয়া ফাংশনের কাজ কী?'], right: ['Clean up before the next run or when it leaves', 'পরের বার চলার আগে, বা component চলে যাওয়ার সময়, সব গুছিয়ে দেওয়া'], wrong: [['Show the result', 'ফল দেখানো'], ['Start the component', 'Component শুরু করা']], why: ['It stops timers and old requests.', 'এটি timer ও পুরোনো রিকোয়েস্ট থামায়।'] }] },
        { id: 'typescript', title: ['TypeScript: mistakes found while typing', 'TypeScript: লেখার সময়ই ভুল ধরা'], min: 25,
            idea: [['TypeScript is JavaScript with types. You say what shape a value has, and the editor warns you before you run anything. A wrong field name or a missing value shows up as a red line.', 'TypeScript হলো JavaScript, সঙ্গে type। আপনি বলে দেন একটি মান দেখতে কেমন হবে, আর কিছু চালানোর আগেই editor আপনাকে সাবধান করে। ঘরের নাম ভুল হলে বা কোনো মান বাদ গেলে লাল দাগ দেখা যায়।'],
                ['Types disappear when the code is built, so they do not check data from a server. Start small: give types to props and to the data you load. Avoid any, because it turns the help off.', 'কোড build হওয়ার সময় type-গুলো বাদ পড়ে যায়, তাই সার্ভারের পাঠানো তথ্য এগুলো যাচাই করে না। অল্প দিয়ে শুরু করুন: props আর যে তথ্য আনছেন, তার type লিখুন। any লিখবেন না, কারণ তাতে এই সাহায্যটাই বন্ধ হয়ে যায়।']],
            example: { code: `type Book = { id: number; title: string; price: number; cover?: string };

function BookCard({ book }: { book: Book }) {
  return <h3>{book.titel}</h3>;
  // Error: Property 'titel' does not exist on type 'Book'.
}`, note: ['The ? means cover may be missing, so TypeScript asks you to handle that.', '? মানে cover না-ও থাকতে পারে। না থাকলে কী দেখাবেন, TypeScript আপনাকে সেটি ভাবতে বাধ্য করে।'] },
            mistakes: [['Writing any to silence an error.', 'এরর চুপ করাতে any লেখা।'], ['Believing that a type checks the answer of an API.', 'Type লিখে দিলেই API-র উত্তর যাচাই হয়ে যায়, এমন ভাবা।']],
            task: ['Change one of your React projects to TypeScript. Write down every real mistake it finds.', 'আপনার একটি React প্রজেক্ট TypeScript-এ বদলান। এতে সত্যিকারের কোন কোন ভুল ধরা পড়ল, লিখে রাখুন।'], link: 'roadmap',
            quiz: [{ q: ['When does TypeScript find the mistake?', 'TypeScript কখন ভুল ধরে?'], right: ['Before the code runs', 'কোড চালানোর আগে'], wrong: [['When a user clicks', 'কেউ ক্লিক করলে'], ['On the server', 'সার্ভারে']], why: ['It checks while you write and build.', 'লেখা ও build করার সময়ই যাচাই করে।'] },
                { q: ['price?: number means', 'price?: number মানে'], right: ['price may be missing', 'price না-ও থাকতে পারে'], wrong: [['price is a question', 'price একটি প্রশ্ন'], ['price is always 0', 'price সবসময় 0']], why: ['? marks an optional field.', '? দিলে সেটি থাকা বাধ্যতামূলক নয়।'] }] }
    ],
    quality: [
        { id: 'web-vitals', title: ['Core Web Vitals: is it fast for people?', 'Core Web Vitals: মানুষের কাছে পেজটি কি দ্রুত মনে হয়?'], min: 20,
            idea: [['Google uses three measures. LCP: when the main content appears, good up to 2.5 seconds. INP: how soon a tap gets an answer, good up to 200 ms. CLS: how much the page jumps, good up to 0.1.', 'Google তিনটি মাপ দেখে। LCP: মূল জিনিসটি দেখা যেতে কত সময় লাগে, ২.৫ সেকেন্ডের মধ্যে হলে ভালো। INP: চাপ দেওয়ার কতক্ষণ পরে সাড়া আসে, ২০০ ms-এর মধ্যে হলে ভালো। CLS: পেজ কতটা লাফায়, ০.১-এর মধ্যে থাকলে ভালো।'],
                ['Your laptop and your wifi are not your users. In DevTools choose a slow phone and a slow network. Lighthouse gives a test in the lab. Numbers from real visitors matter more.', 'আপনার ল্যাপটপ আর wifi দিয়ে সবার অবস্থা বোঝা যায় না। DevTools-এ ধীর একটি ফোন আর ধীর ইন্টারনেট বেছে নিন। Lighthouse শুধু পরীক্ষাগারের একটি মাপ দেয়। আসল দর্শকদের কাছ থেকে পাওয়া সংখ্যার দাম বেশি।']],
            example: { code: `Made-up example of a shop page

Before: LCP 5.1 s   INP 340 ms   CLS 0.31
1. Hero photo 2400 px -> 800 px WebP       LCP 2.9 s
2. preload the hero, defer the chat widget LCP 2.2 s, INP 160 ms
3. width and height on images              CLS 0.02`, note: ['One change, one measurement. Otherwise you do not know what helped.', 'একবারে একটি জিনিস বদলান, তারপর মাপুন। নইলে কোনটিতে কাজ হলো, তা বোঝা যায় না।'] },
            mistakes: [['Optimising before measuring.', 'না মেপেই দ্রুত করতে যাওয়া।'], ['Being happy with 100 in Lighthouse on a fast laptop.', 'নিজের দ্রুত ল্যাপটপে Lighthouse-এ ১০০ পেয়েই খুশি হয়ে যাওয়া।']],
            task: ['Test a Bangladeshi shop site with Lighthouse on the mobile setting. Write the numbers and your first fix.', 'বাংলাদেশের একটি দোকানের সাইট Lighthouse-এর mobile সেটিংয়ে মাপুন। সংখ্যাগুলো লিখুন, আর সবার আগে কী ঠিক করতেন তা-ও লিখুন।'], link: 'webperf',
            quiz: [{ q: ['The buy button jumps while people tap. Which measure is bad?', 'চাপ দেওয়ার ঠিক আগে “কিনুন” বোতামটি সরে যায়। কোন মাপটি এখানে খারাপ?'], right: 'CLS', wrong: ['LCP', 'INP'], why: ['CLS measures how much the layout shifts.', 'CLS মাপে পেজ কতটা সরে।'] },
                { q: ['Good LCP is up to', 'ভালো LCP কত পর্যন্ত?'], right: ['2.5 seconds', '২.৫ সেকেন্ড'], wrong: [['10 seconds', '১০ সেকেন্ড'], ['0.1', '০.১']], why: ['Above 4 seconds counts as poor.', '৪ সেকেন্ডের বেশি হলে খারাপ ধরা হয়।'] }] },
        { id: 'images-speed', title: ['Send the right image', 'ঠিক মাপের ছবি পাঠান'], min: 20,
            idea: [['Images are often the heaviest part of a page. Three choices help most: the right width, a modern format such as WebP or AVIF, and loading later what is far below.', 'একটি পেজে সাধারণত ছবিই সবচেয়ে ভারী। তিনটি কাজে সবচেয়ে বেশি লাভ হয়: যত চওড়া দরকার ঠিক তত চওড়া ছবি, WebP বা AVIF-এর মতো নতুন format, আর নিচের দিকের ছবিগুলো পরে আনা।'],
                ['srcset lists the same picture in several widths, and sizes says how wide it will be shown. The browser then chooses. Never put loading="lazy" on the main image at the top, because it would come later.', 'srcset-এ একই ছবির কয়েকটি মাপ লেখা থাকে, আর sizes বলে দেয় ছবিটি কত চওড়া দেখানো হবে। কোনটি আনবে, ব্রাউজার নিজেই তা বেছে নেয়। ওপরের মূল ছবিতে কখনো loading="lazy" দেবেন না, দিলে সেটি আসতে দেরি হবে।']],
            example: { code: `<img src="tea-800.webp" width="800" height="500"
     srcset="tea-400.webp 400w, tea-800.webp 800w, tea-1600.webp 1600w"
     sizes="(max-width: 700px) 100vw, 50vw"
     alt="Tea garden in Sylhet" fetchpriority="high">

<img src="map-400.webp" loading="lazy" width="400" height="300" alt="Map">`, note: ['A small phone can take the 400 or 800 px file instead of 1600.', 'ছোট একটি ফোন ১৬০০ px-এর বদলে ৪০০ বা ৮০০ px-এর ফাইলটি নিতে পারে।'] },
            mistakes: [['Making a large photo small with CSS only. The full file is still downloaded.', 'বড় ছবি শুধু CSS দিয়ে ছোট করে দেখানো। পুরো ফাইলটিই তবু ডাউনলোড হয়।'], ['loading="lazy" on the hero image.', 'পেজের ওপরের বড় ছবিটিতে loading="lazy" দেওয়া।']],
            task: ['Take one photo from your phone. Export it at 400, 800 and 1600 px in WebP. Compare the sizes in KB with the original.', 'ফোনে তোলা একটি ছবি নিন। ৪০০, ৮০০ আর ১৬০০ px চওড়া করে WebP বানান। আসল ছবির সঙ্গে কার কত KB, মিলিয়ে দেখুন।'], link: 'webperf',
            quiz: [{ q: ['A 3000 px photo is shown at 300 px with CSS. How much is downloaded?', '৩০০০ px-এর একটি ছবি CSS দিয়ে ৩০০ px করে দেখানো হচ্ছে। কতটুকু ডাউনলোড হবে?'], right: ['The whole 3000 px file', 'পুরো ৩০০০ px-এর ফাইল'], wrong: [['A tenth of it', 'দশ ভাগের এক ভাগ'], ['Nothing', 'কিছুই না']], why: ['CSS changes the look, not the file.', 'CSS চেহারা বদলায়, ফাইল নয়।'] },
                { q: ['Which image should NOT be lazy?', 'কোন ছবি lazy হবে না?'], right: ['The main image at the top', 'ওপরের মূল ছবি'], wrong: [['A photo in the footer', 'Footer-এর ছবি'], ['The 20th product', '২০ নম্বর পণ্যের ছবি']], why: ['People wait for it first.', 'মানুষ আগে সেটির জন্যই অপেক্ষা করে।'] }] },
        { id: 'less-js', title: ['Less JavaScript, later JavaScript', 'কম JavaScript, পরে JavaScript'], min: 20,
            idea: [['100 KB of JavaScript costs more than 100 KB of image. It must be downloaded, read and run, and while it runs, taps wait. On a cheap phone this can take seconds.', '১০০ KB ছবির চেয়ে ১০০ KB JavaScript-এর খরচ বেশি। JavaScript ডাউনলোড করতে হয়, পড়তে হয়, আবার চালাতেও হয়, আর চলার সময় আঙুলের চাপ অপেক্ষা করে। সস্তা ফোনে এতে কয়েক সেকেন্ডও লেগে যেতে পারে।'],
                ['defer loads a script beside the page and runs it after the HTML is ready. import() loads a part only when someone needs it. And before you add a package, ask whether ten lines would do.', 'defer দিলে স্ক্রিপ্ট পেজের পাশাপাশি আসে, আর HTML তৈরি হয়ে গেলে চলে। import() একটি অংশ তখনই আনে, যখন কারও সেটি লাগে। আর নতুন কোনো package যোগ করার আগে ভাবুন, নিজে দশ লাইন লিখলেই কি হয়ে যেত?']],
            example: { code: `<script src="app.js" defer></script>

chartButton.addEventListener('click', async () => {
  const { drawChart } = await import('./chart.js');  // 180 KB, only now
  drawChart(data);
});`, note: ['People who never open the chart never pay for it.', 'যিনি চার্টটি কখনো খোলেন না, তাঁকে এই ১৮০ KB নামাতেও হয় না।'] },
            mistakes: [['A script in <head> without defer. It stops the page from appearing.', 'defer না দিয়ে <head>-এর ভেতরে স্ক্রিপ্ট রাখা। এতে পেজ দেখা যেতে দেরি হয়।'], ['A whole library for one date.', 'শুধু একটি তারিখ দেখানোর জন্য আস্ত একটি লাইব্রেরি আনা।']],
            task: ['Open the Coverage tab in DevTools on your page. How much of the JavaScript is unused? Load one part later.', 'আপনার পেজে DevTools-এর Coverage খুলুন। কতটা JavaScript কোনো কাজেই লাগেনি? তার একটি অংশ পরে আনার ব্যবস্থা করুন।'], link: 'webperf',
            quiz: [{ q: ['What does defer do?', 'defer কী করে?'], right: ['Runs the script after the HTML is read', 'HTML পড়া শেষে স্ক্রিপ্ট চালায়'], wrong: [['Makes the file smaller', 'ফাইল ছোট করে'], ['Runs it only once a day', 'দিনে একবার চালায়']], why: ['The page can appear without waiting.', 'পেজ অপেক্ষা না করেই দেখা দেয়।'] },
                { q: ['Why does JavaScript cost more than an image of the same size?', 'একই মাপের ছবির চেয়ে JavaScript-এর খরচ বেশি হয় কেন?'], right: ['It must also be read and run', 'পড়তে আর চালাতেও হয়'], wrong: [['It is a longer file', 'ফাইল লম্বা'], ['Servers are slow', 'সার্ভার ধীর']], why: ['The processor of the phone does that work.', 'ফোনের processor-কে সেই কাজ করতে হয়।'] }] },
        { id: 'testing-ui', title: ['Test like a user', 'ব্যবহারকারীর মতো পরীক্ষা'], min: 25,
            idea: [['A useful test does what a person does: find the button by its name, click it, look for the result. It does not check which function was called. Then you can rebuild the inside and the test still helps.', 'ভালো test মানুষের মতোই কাজ করে: নাম দেখে বোতাম খোঁজে, চাপ দেয়, আর ফল দেখে। ভেতরে কোন function চলল, তা নিয়ে সে মাথা ঘামায় না। তাই ভেতরের কোড বদলালেও test-টি কাজে লাগে।'],
                ['Have many small tests for rules, such as a price calculation, some for components, and a few in a real browser for the most important paths, such as paying. If you find elements by role and label, you test part of the accessibility as well.', 'দাম হিসাবের মতো নিয়মগুলোর জন্য ছোট ছোট অনেক test রাখুন, component-এর জন্য কিছু, আর টাকা দেওয়ার মতো সবচেয়ে জরুরি পথের জন্য আসল ব্রাউজারে অল্প কয়েকটি। role আর label দিয়ে জিনিস খুঁজলে accessibility-রও একটি অংশ পরীক্ষা হয়ে যায়।']],
            example: { code: `test('shows an error when the phone number is too short', async () => {
  const user = userEvent.setup();
  render(<BookingForm />);
  await user.type(screen.getByLabelText('Phone number'), '0171');
  await user.click(screen.getByRole('button', { name: 'Book' }));
  expect(await screen.findByText(/11 digits/)).toBeVisible();
});`, note: ['The name of the test says the rule. When it fails, you know what broke.', 'নিয়মটি test-এর নামেই লেখা আছে। তাই ব্যর্থ হলে সঙ্গে সঙ্গে বোঝা যায় কী ভেঙেছে।'] },
            mistakes: [['Finding elements by CSS class. A new design breaks every test.', 'CSS class দিয়ে জিনিস খোঁজা। ডিজাইন বদলালেই তখন সব test ভেঙে যায়।'], ['Testing only the case where everything goes well.', 'শুধু সব ঠিক চলার ঘটনা পরীক্ষা করা।']],
            task: ['Write three tests for your phone book: search finds one, search finds nothing, a favourite stays after a new search.', 'ফোন নম্বরের তালিকার জন্য তিনটি test লিখুন: খুঁজে একজনকে পাওয়া, কাউকে না পাওয়া, আর নতুন করে খোঁজার পরেও প্রিয় চিহ্নটি থাকা।'], link: 'webtest',
            quiz: [{ q: ['Best way to find a button in a test?', 'টেস্টে বোতাম খোঁজার ভালো উপায়?'], right: ['By role and name', 'Role ও নাম দিয়ে'], wrong: [['By its CSS class', 'CSS class দিয়ে'], ['By its position', 'অবস্থান দিয়ে']], why: ['That is how people and screen readers find it.', 'মানুষ ও screen reader এভাবেই খোঁজে।'] },
                { q: ['You change the code inside but the page works the same. A good test', 'ভেতরের কোড বদলালেন, কিন্তু পেজ আগের মতোই চলছে। ভালো test-গুলোর কী হওয়ার কথা?'], right: ['still passes', 'তবু পাস করে'], wrong: [['must fail', 'ব্যর্থ হবে'], ['must be deleted', 'মুছে ফেলতে হবে']], why: ['It checks what people see.', 'মানুষ যা দেখে, এটি সেটাই যাচাই করে।'] }] },
        { id: 'debugging-ui', title: ['Find the bug instead of guessing', 'আন্দাজ না করে বাগ খুঁজুন'], min: 20,
            idea: [['Make the bug happen again first, with the smallest steps. Then ask: is the data wrong, or is the drawing wrong? The Network tab shows the data that came, the Console shows errors, Elements shows the final HTML and CSS.', 'আগে সবচেয়ে কম ধাপে বাগটি আবার ঘটান। তারপর ভাবুন, তথ্যটাই ভুল, নাকি দেখানোটা ভুল? কোন তথ্য এসেছে তা দেখায় Network, এরর দেখায় Console, আর শেষ পর্যন্ত কী HTML আর CSS দাঁড়াল তা দেখায় Elements।'],
                ['Read the error from the top: message first, then the first line that is your own file. A breakpoint stops the code there, and you can look at every value.', 'এরর পড়ুন ওপর থেকে: আগে মেসেজটি, তারপর আপনার নিজের ফাইলের নাম আছে এমন প্রথম লাইন। Breakpoint দিলে কোড ঠিক সেখানে থেমে যায়, আর প্রতিটি মান তখন কত তা দেখা যায়।']],
            example: { code: `TypeError: Cannot read properties of undefined (reading 'name')
    at StudentRow (StudentRow.jsx:8)

1. Line 8: student.name, so student is undefined
2. Network tab: the answer is { items: [...] }, not [...]
3. Fix: setStudents(data.items)`, note: ['The error was in StudentRow, but the cause was where the data was saved.', 'এরর দেখা গেছে StudentRow-এ, কিন্তু আসল কারণ যেখানে তথ্যটি রাখা হয়েছিল সেখানে।'] },
            mistakes: [['Changing five things at once.', 'একসঙ্গে পাঁচ জায়গায় বদল করা।'], ['Hiding the error with ?. without asking why the value is missing.', 'মানটি কেন নেই তা না খুঁজে শুধু ?. দিয়ে এররটি আড়াল করা।']],
            task: ['Break your own project in one place and give it to a friend. Swap. Time how long each of you needs with DevTools.', 'নিজের প্রজেক্টে ইচ্ছা করে একটি বাগ ঢুকিয়ে বন্ধুকে দিন, আর তাঁর বাগটি আপনি নিন। DevTools দিয়ে খুঁজে পেতে কার কত সময় লাগল, দেখুন।'], link: 'mdnjs',
            quiz: [{ q: ['The list is empty. Where do you look first to see what the server sent?', 'তালিকাটি খালি দেখাচ্ছে। সার্ভার কী পাঠিয়েছে, তা আগে কোথায় দেখবেন?'], right: 'Network', wrong: ['Elements', 'Lighthouse'], why: ['It shows every request and answer.', 'সেখানে প্রতিটি রিকোয়েস্ট আর তার উত্তর দেখা যায়।'] },
                { q: ['First step with any bug?', 'যেকোনো বাগে প্রথম কাজ?'], right: ['Make it happen again', 'আবার ঘটানো'], wrong: [['Rewrite the file', 'ফাইল নতুন করে লেখা'], ['Install a new library', 'নতুন লাইব্রেরি বসানো']], why: ['Without that you cannot know that it is fixed.', 'নইলে বাগটি সত্যিই সারল কি না, তা বোঝার উপায় থাকে না।'] }] }
    ],
    'hard-interfaces': [
        { id: 'dialogs', title: ['Dialogs that do not trap people', 'যে dialog মানুষকে আটকে রাখে না'], min: 25,
            idea: [['When a dialog opens, the focus must move into it. Tab must stay inside, Escape must close it, and the focus must return to the button that opened it. Otherwise a keyboard user walks around behind the dialog.', 'Dialog খুললে focus তার ভেতরে চলে যেতে হবে। Tab চাপলে ভেতরেই ঘুরবে, Escape চাপলে বন্ধ হবে, আর বন্ধ হলে focus ফিরে যাবে যে বোতাম থেকে খোলা হয়েছিল সেখানে। তা না হলে কিবোর্ড ব্যবহারকারী dialog-এর পেছনের পেজে ঘুরে বেড়াবেন।'],
                ['The HTML dialog element with showModal() does most of this for you: the page behind cannot be used, Escape works, and focus goes in. You still give it a name and decide where focus starts.', 'HTML-এর dialog element আর showModal() এর বেশির ভাগ কাজ নিজেই করে দেয়: পেছনের পেজ আর চাপা যায় না, Escape কাজ করে, focus-ও ভেতরে আসে। আপনার কাজ শুধু একটি নাম দেওয়া, আর focus কোথায় শুরু হবে তা ঠিক করা।']],
            example: { code: `<button id="open">Delete account</button>
<dialog id="box" aria-labelledby="title">
  <h2 id="title">Delete your account?</h2>
  <form method="dialog">
    <button autofocus value="no">Keep it</button>
    <button value="yes">Delete</button>
  </form>
</dialog>

open.onclick = () => box.showModal();`, note: ['Focus starts on the safe button, so a quick Enter deletes nothing.', 'Focus শুরু হয় নিরাপদ বোতামটিতে। তাই তাড়াহুড়ো করে Enter চেপে ফেললেও কিছু মুছে যায় না।'] },
            mistakes: [['A div with a high z-index and nothing else.', 'শুধু উঁচু z-index দেওয়া একটি div।'], ['show() instead of showModal(). The page behind stays active.', 'showModal()-এর বদলে show() লেখা। তখন পেছনের পেজেও ক্লিক করা যায়।']],
            task: ['Test the dialogs of three apps you use: Tab, Shift+Tab, Escape, and where the focus lands after closing.', 'রোজ ব্যবহার করেন এমন তিনটি অ্যাপের dialog পরীক্ষা করুন: Tab, Shift+Tab, Escape চাপলে কী হয়, আর বন্ধ হলে focus কোথায় যায়।'], link: 'weba11y',
            quiz: [{ q: ['A dialog closes. Where should the focus go?', 'Dialog বন্ধ হলো। Focus কোথায় যাবে?'], right: ['To the button that opened it', 'যে বোতাম এটি খুলেছিল'], wrong: [['To the top of the page', 'পেজের ওপরে'], ['Nowhere', 'কোথাও না']], why: ['The person goes on where they were.', 'মানুষ যেখানে ছিলেন সেখান থেকেই চলবেন।'] },
                { q: ['Which call also blocks the page behind?', 'কোনটি পেছনের পেজও বন্ধ রাখে?'], right: 'dialog.showModal()', wrong: ['dialog.show()', 'dialog.open = true'], why: ['Only a modal dialog makes the rest inert.', 'শুধু modal dialog-ই বাকিটা বন্ধ রাখে।'] }] },
        { id: 'long-lists', title: ['Ten thousand rows', 'দশ হাজার সারি'], min: 25,
            idea: [['Every element costs memory and time. Ten thousand rows can make a phone freeze. But only about fifteen fit on the screen. Windowing draws just those, plus a few above and below.', 'প্রতিটি element মেমোরি আর সময় নেয়। দশ হাজার সারি আঁকলে ফোন আটকে যেতে পারে। অথচ স্ক্রিনে একবারে আঁটে মাত্র পনেরোটির মতো। Windowing শুধু সেগুলোই আঁকে, সঙ্গে ওপরে-নিচে আরও কয়েকটি।'],
                ['A tall empty box keeps the scrollbar right. From the scroll position you work out the first visible row. Often there is a simpler answer: pages, a search box or a better filter. Ask why anyone would scroll through ten thousand rows.', 'লম্বা একটি খালি বাক্স থাকায় scrollbar ঠিকই থাকে। কতটা scroll হয়েছে তা থেকে হিসাব করা যায় প্রথমে কোন সারি দেখা যাবে। তবে প্রায়ই আরও সহজ সমাধান থাকে: পেজে ভাগ করা, খোঁজার ঘর, বা ভালো ফিল্টার। ভাবুন, দশ হাজার সারি scroll করে কেউ আসলে কী খুঁজছেন?']],
            example: { code: `const rowHeight = 40, visible = 15, extra = 5;
const first = Math.max(0, Math.floor(scrollTop / rowHeight) - extra);
const last  = Math.min(rows.length, first + visible + extra * 2);

// container: height = rows.length * 40
// drawn part: translateY(first * 40)`, note: ['Scrolled 4000 px: row 100 is on top, so drawing starts at row 95.', '৪০০০ px scroll করলে সবার ওপরে থাকে ১০০ নম্বর সারি। তাই আঁকা শুরু হয় ৯৫ থেকে।'] },
            mistakes: [['No extra rows, so fast scrolling shows white gaps.', 'ওপরে-নিচে বাড়তি কয়েকটি সারি না রাখা। দ্রুত scroll করলে তখন সাদা ফাঁকা দেখা যায়।'], ['Forgetting that Ctrl+F finds only drawn rows. Offer your own search.', 'Ctrl+F যে শুধু আঁকা সারিগুলোতেই খোঁজে, তা ভুলে যাওয়া। তাই নিজের একটি খোঁজার ঘর দিন।']],
            task: ['Draw 10,000 rows the simple way and measure the time in the Performance tab. Then draw a window and compare.', 'প্রথমে সোজাসুজি ১০,০০০টি সারি এঁকে Performance-এ সময় মাপুন। তারপর windowing করে আবার মাপুন, আর মিলিয়ে দেখুন।'], link: 'webperf',
            quiz: [{ q: ['Rows are 50 px high, scrollTop is 1000. First visible row, counting from 0?', 'প্রতিটি সারি ৫০ px উঁচু, আর scrollTop এখন 1000। 0 থেকে গুনলে প্রথমে কোন সারি দেখা যাবে?'], right: '20', wrong: ['50', '1000'], why: ['1000 / 50 = 20.', '১০০০ / ৫০ = ২০।'] },
                { q: ['Why a tall empty box?', 'লম্বা খালি বাক্সটি কেন?'], right: ['The scrollbar shows the true length', 'Scrollbar-এ আসল দৈর্ঘ্য বোঝা যায়'], wrong: [['It looks nice', 'দেখতে ভালো'], ['It saves memory', 'মেমোরি বাঁচে']], why: ['Otherwise the list would seem to be 25 rows long.', 'তা না থাকলে scrollbar দেখে মনে হতো তালিকায় মাত্র ২৫টি সারি আছে।'] }] },
        { id: 'untrusted-text', title: ['Never trust text from people: XSS', 'মানুষের দেওয়া লেখায় ভরসা নয়: XSS'], min: 20,
            idea: [['If you put text from a person into the page as HTML, it can bring code with it. That code runs as your site and can read data or act for the user. This attack is called cross-site scripting, XSS.', 'মানুষের লেখা কিছু HTML হিসেবে পেজে বসালে তার সঙ্গে কোডও চলে আসতে পারে। সেই কোড চলে আপনার সাইটের হয়ে, আর ব্যবহারকারীর তথ্য পড়তে বা তাঁর নামে কাজ করতে পারে। এই আক্রমণের নাম cross-site scripting, সংক্ষেপে XSS।'],
                ['textContent shows text as text. innerHTML turns it into HTML. React escapes values in { } for you, but dangerouslySetInnerHTML does not. If you really need formatted text, clean it with a trusted library such as DOMPurify.', 'textContent লেখাকে লেখা হিসেবেই দেখায়, আর innerHTML সেটিকে HTML বানিয়ে ফেলে। React-এ { }-এর ভেতরের মান এমনিতেই নিরাপদ করে নেওয়া হয়, কিন্তু dangerouslySetInnerHTML-এ হয় না। সাজানো লেখা দেখাতেই হলে DOMPurify-এর মতো বিশ্বস্ত লাইব্রেরি দিয়ে আগে পরিষ্কার করে নিন।']],
            example: { code: `const comment = '<img src=x onerror="alert(1)">';

box.innerHTML = comment;     // the code runs
box.textContent = comment;   // people see the text, nothing runs`, note: ['Try both lines on your own test page and watch the difference.', 'নিজের বানানো পরীক্ষার পেজে দুটি লাইনই চালান, আর তফাতটা দেখুন।'] },
            mistakes: [['Removing only <script>. There are many other ways, such as onerror.', 'শুধু <script> বাদ দিয়েই নিশ্চিন্ত হওয়া। onerror-এর মতো আরও অনেক পথ আছে।'], ['Trusting a link from a user. It may start with javascript:.', 'কারও দেওয়া লিংক না দেখেই বিশ্বাস করা। সেটি javascript: দিয়েও শুরু হতে পারে।']],
            task: ['Search your project for innerHTML and dangerouslySetInnerHTML. For each one, write where the text comes from.', 'আপনার প্রজেক্টে innerHTML আর dangerouslySetInnerHTML খুঁজুন। প্রতিটির লেখা কোথা থেকে আসছে, লিখুন।'], link: 'mdnjs',
            quiz: [{ q: ['Safe way to show a user name?', 'কারও নাম দেখানোর নিরাপদ উপায়?'], right: 'el.textContent = name', wrong: ['el.innerHTML = name', 'document.write(name)'], why: ['It is never read as HTML.', 'এটি কখনো HTML হিসেবে পড়া হয় না।'] },
                { q: ['In React, <p>{comment}</p> is', 'React-এ <p>{comment}</p>'], right: ['safe, React escapes the text', 'নিরাপদ, React লেখাটি নিরাপদ করে দেয়'], wrong: [['always dangerous', 'সবসময় বিপজ্জনক'], ['not allowed', 'লেখা যায় না']], why: ['Only dangerouslySetInnerHTML skips this.', 'এই সুরক্ষা বাদ পড়ে শুধু dangerouslySetInnerHTML ব্যবহার করলে।'] }] }
    ],
    'git-portfolio': [
        { id: 'commits', title: ['Commits that tell a story', 'যে commit গল্প বলে'], min: 20,
            idea: [['A commit is a saved step of your work. Keep it small: one idea, one commit. Then you can find the step that broke something and undo only that.', 'Commit হলো কাজের একটি সেভ করা ধাপ। ছোট রাখুন, একটি বিষয়ের জন্য একটি commit। তাহলে কোন ধাপে ভেঙেছে তা খুঁজে পাওয়া যায়, আর শুধু সেই ধাপটিই ফিরিয়ে নেওয়া যায়।'],
                ['Write the message as an order: "Fix price for zero items". If the reason is not clear, add a line that explains why. The code already shows what changed.', 'মেসেজ লিখুন নির্দেশের মতো করে: "Fix price for zero items"। কারণটি পরিষ্কার না হলে আরেক লাইনে লিখুন কেন করলেন। কী বদলেছে, তা তো কোড দেখলেই বোঝা যায়।']],
            example: { code: `git status
git add src/price.js
git commit -m "Fix total when the cart is empty"
git log --oneline
# 3f1c2aa Fix total when the cart is empty
# 9b0d7e1 Add delete button to cart rows`, note: ['git add takes only the files of this one idea.', 'git add এখানে শুধু এই একটি বিষয়ের ফাইলগুলোই নিচ্ছে।'] },
            mistakes: [['"update", "final", "final2" as messages.', 'মেসেজে শুধু “update”, “final”, “final2” লেখা।'], ['Committing .env or node_modules. Put them in .gitignore first.', '.env বা node_modules commit করে ফেলা। আগেই এগুলো .gitignore-এ লিখে রাখুন।']],
            task: ['Look at your last ten commit messages. Rewrite three of them on paper so a stranger would understand.', 'আপনার শেষ দশটি commit-এর মেসেজ পড়ুন। তিনটি কাগজে নতুন করে লিখুন, যেন অচেনা কেউ পড়েও বুঝতে পারেন।'], link: 'gitgame',
            quiz: [{ q: ['Best commit message?', 'সবচেয়ে ভালো বার্তা কোনটি?'], right: 'Show an error when the phone number is short', wrong: ['update', 'fixed some things'], why: ['It says what the change does.', 'বদলটি কী করে, তা বলে দেয়।'] },
                { q: ['Where do you name files that Git must ignore?', 'Git যেসব ফাইল নেবে না, সেগুলোর নাম কোথায় লেখা থাকে?'], right: '.gitignore', wrong: ['README.md', 'package.json'], why: ['For example .env and node_modules.', 'যেমন .env ও node_modules।'] }] },
        { id: 'branches-pr', title: ['Branches and pull requests', 'Branch ও pull request'], min: 20,
            idea: [['A branch is your own line of work. main stays healthy while you try things. When you are done, you open a pull request: please look at this and merge it.', 'Branch হলো আপনার নিজের কাজ করার আলাদা পথ। আপনি সেখানে চেষ্টা করেন, আর main ভালোই থাকে। কাজ শেষ হলে pull request খোলেন, যার মানে: “দেখে দিন, ঠিক থাকলে merge করুন”।'],
                ['A good pull request is small and says what, why and how you tested it. For screens, add a picture. A review is about the code, not about you. Answer every comment.', 'ভালো pull request ছোট হয়, আর তাতে লেখা থাকে কী করেছেন, কেন করেছেন আর কীভাবে পরীক্ষা করেছেন। স্ক্রিনে কিছু বদলালে একটি ছবিও দিন। রিভিউতে কথা হয় কোড নিয়ে, আপনাকে নিয়ে নয়। প্রতিটি মন্তব্যের উত্তর দিন।']],
            example: { code: `git switch -c fix-empty-cart
# work, commit
git push -u origin fix-empty-cart

Title: Fix total when the cart is empty
What:  total() returns 0 for an empty list
Why:   people saw "NaN taka"
Test:  new test, and tried by hand on a phone`, note: ['The reviewer can start without asking you anything.', 'যিনি দেখবেন, তিনি কিছু জিজ্ঞেস না করেই কাজ শুরু করতে পারেন।'] },
            mistakes: [['Working on main directly in a team.', 'দলের কাজে সরাসরি main-এ লেখা।'], ['A pull request with 60 files. Nobody reads it properly.', '৬০টি ফাইল বদলেছে এমন একটি pull request দেওয়া। কেউ সেটি ঠিকমতো পড়েন না।']],
            task: ['Finish the first two parts of Learn Git Branching. Then open a pull request to your own project and review it yourself the next day.', 'Learn Git Branching-এর প্রথম দুই ভাগ শেষ করুন। তারপর নিজের প্রজেক্টে একটি pull request খুলুন, আর পরদিন নিজেই সেটি রিভিউ করুন।'], link: 'gitgame',
            quiz: [{ q: ['Why work on a branch?', 'Branch-এ কাজ করবেন কেন?'], right: ['main stays working while you try', 'আপনি চেষ্টা করার সময়ও main ঠিক থাকে'], wrong: [['It is faster to type', 'টাইপ কম লাগে'], ['Git does not allow commits on main', 'main-এ commit করা যায় না']], why: ['Unfinished work does not reach others.', 'অসমাপ্ত কাজ অন্যদের কাছে যায় না।'] },
                { q: ['What should the description say?', 'বিবরণে কী থাকবে?'], right: ['What, why and how it was tested', 'কী, কেন আর কীভাবে পরীক্ষা হয়েছে'], wrong: [['Only "please merge"', 'শুধু “merge করুন”'], ['Your CV', 'আপনার CV']], why: ['It saves the reviewer time.', 'এতে reviewer-এর সময় বাঁচে।'] }] },
        { id: 'readme-portfolio', title: ['README and a portfolio that gets read', 'README আর পড়ার মতো পোর্টফোলিও'], min: 25,
            idea: [['Someone who hires often has only a minute or two for your project. The README must say at once: what it is, a link to the live page, a picture, and how to run it. Then what was hard and what you would improve.', 'যিনি চাকরি দেবেন, আপনার প্রজেক্টের জন্য তাঁর হাতে থাকে হয়তো এক-দুই মিনিট। README-তে তাই শুরুতেই লিখুন এটি কী, চালু সাইটের লিংক, একটি ছবি, আর কীভাবে চালাতে হয়। এরপর লিখুন কোন অংশটি কঠিন ছিল, আর সামনে কী আরও ভালো করবেন।'],
                ['Three finished projects beat ten started ones. Choose problems you know, for example your college, your family shop or your area. You can then explain every choice in an interview.', 'শুরু করে ফেলে রাখা দশটি প্রজেক্টের চেয়ে শেষ করা তিনটি অনেক ভালো। এমন সমস্যা বেছে নিন যা আপনি কাছ থেকে চেনেন, যেমন আপনার কলেজ, পারিবারিক দোকান বা এলাকা। তাহলে ইন্টারভিউতে প্রতিটি সিদ্ধান্ত বুঝিয়ে বলতে পারবেন।']],
            example: { code: `# Clinic queue
Patients see their place in the queue on their phone.
Live: https://queue.example   (picture below)

Run it: npm install, then npm run dev
Hard part: two people pressing "Next" at the same time
Next: SMS for people without a smartphone`, note: ['Honest limits make you look more experienced, not less.', 'কী কী পারে না তা খোলাখুলি লিখলে বরং আপনাকে বেশি অভিজ্ঞই মনে হয়।'] },
            mistakes: [['A tutorial project without any change of your own.', 'Tutorial দেখে বানানো প্রজেক্টটি একদম যেমন ছিল তেমনই রেখে দেওয়া।'], ['A dead live link. Test it every month.', 'চালু সাইটের লিংকটি আর কাজ না করা। প্রতি মাসে একবার দেখে নিন।']],
            task: ['Give your README to a friend with a stopwatch. After 30 seconds, ask what the project does and who it is for.', 'একজন বন্ধুকে README দেখিয়ে ৩০ সেকেন্ড সময় দিন। তারপর জিজ্ঞেস করুন, প্রজেক্টটি কী করে আর কাদের জন্য।'], link: 'roadmap',
            quiz: [{ q: ['What comes first in a README?', 'README-র শুরুতে কী থাকবে?'], right: ['What the project does', 'প্রজেক্টটি কী করে'], wrong: [['The licence', 'Licence'], ['A list of all packages', 'সব package-এর তালিকা']], why: ['Readers decide in seconds whether to go on.', 'আরও পড়বেন কি না, পাঠক তা কয়েক সেকেন্ডেই ঠিক করে ফেলেন।'] },
                { q: ['Which portfolio is stronger?', 'কোন পোর্টফোলিও বেশি ভালো?'], right: ['Three finished projects you can explain', 'শেষ করা তিনটি প্রজেক্ট, যেগুলো আপনি বুঝিয়ে বলতে পারেন'], wrong: [['Ten copied tutorials', 'দশটি নকল করা tutorial'], ['Twenty empty repositories', 'বিশটি খালি repository']], why: ['Interviews are about your decisions.', 'ইন্টারভিউতে আপনার নেওয়া সিদ্ধান্তগুলো নিয়েই কথা হয়।'] }] }
    ]
});
