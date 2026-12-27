// Lessons of the frontend sector. Format: careers/sector-lessons.js.
SectorLessons.add('frontend', {
    html: [
        { id: 'semantic-tags', title: ['Tags that say what they mean', 'যে tag নিজের কাজ বলে দেয়'], min: 15,
            idea: [['HTML is not about looks. Each tag tells the browser what a part of the page is for: nav is the menu, main is the main content, button does something, a goes somewhere. The browser, search engines and screen readers all use this meaning.', 'HTML দেখতে কেমন হবে তা ঠিক করে না। প্রতিটি tag বলে দেয় পাতার কোন অংশের কী কাজ। nav হলো menu, main হলো মূল অংশ, button কিছু একটা করে, আর a অন্য পাতায় নিয়ে যায়। ব্রাউজার, সার্চ ইঞ্জিন ও screen reader, সবাই এই মানে ধরে কাজ করে।'],
                ['A div has no meaning. If you build a button from a div, you lose keyboard use, focus and the word "button" that a screen reader says. With a real button you get all three free.', 'div-এর নিজের কোনো মানে নেই। div দিয়ে বোতাম বানালে keyboard দিয়ে চাপা যায় না, focus আসে না, আর screen reader-ও “button” বলে না। আসল button ব্যবহার করলে এই তিনটিই এমনিতে পাওয়া যায়।']],
            example: { code: `<header><a href="/">Boi Ghor</a></header>
<nav aria-label="Main">
  <a href="/books">Books</a>
</nav>
<main>
  <h1>New books</h1>
  <button type="button">Show filters</button>
</main>
<footer>Open 9 am to 8 pm</footer>`, note: ['Read only the tag names. You already know what every part does, and so does a screen reader.', 'শুধু tag-এর নামগুলো পড়ুন। কোন অংশের কী কাজ, তা এতেই বোঝা যায়। Screen reader-ও এভাবেই বোঝে।'] },
            mistakes: [['Using <div onclick> for a button.', 'বোতামের জায়গায় <div onclick> লেখা।'], ['Using a button to open another page. Use a link when the address changes.', 'অন্য পাতা খুলতে button ব্যবহার করা। ঠিকানা বদলালে link (a) ব্যবহার করুন।']],
            task: ['Open any news site and write its page again with only header, nav, main, article, aside and footer. No CSS.', 'যেকোনো খবরের সাইট খুলুন। শুধু header, nav, main, article, aside ও footer দিয়ে সেই পাতাটি নিজে লিখুন। CSS লাগবে না।'], link: 'webhtml',
            quiz: [{ q: ['Which tag is right for "Delete" on the same page?', 'একই পাতায় “Delete” করার জন্য কোন tag ঠিক?'], right: '<button type="button">', wrong: ['<a href="#">', '<div class="button">'], why: ['It does something here and does not go anywhere.', 'এটি এখানেই কিছু করে, অন্য কোথাও নিয়ে যায় না।'] },
                { q: ['What do you lose with a clickable div?', 'div-কে বোতাম বানালে কী হারান?'], right: ['Keyboard use, focus and its name as a button', 'Keyboard-এর ব্যবহার, focus আর “button” পরিচয়'], wrong: [['The colour', 'রং'], ['The page speed', 'পাতার গতি']], why: ['A div has no built-in behaviour.', 'div-এর নিজের কোনো আচরণ নেই।'] }] },
        { id: 'headings-text', title: ['Headings, lists and links', 'Heading, list ও link'], min: 15,
            idea: [['Headings are the table of contents of your page. Use one h1 for the subject, h2 for each part and h3 inside a part. Do not skip a level because a smaller one looks nicer. Size is a job for CSS.', 'Heading হলো পাতার সূচিপত্র। মূল বিষয়ের জন্য একটি h1, প্রতিটি অংশের জন্য h2, আর তার ভেতরে h3 দিন। দেখতে ভালো লাগে বলে মাঝের ধাপ বাদ দেবেন না। লেখার আকার ঠিক করা CSS-এর কাজ।'],
                ['Use ul when the order does not matter and ol when it does. Link text must make sense alone, because many people jump from link to link. "Read the fee list" is clear. "Click here" is not.', 'ক্রম জরুরি না হলে ul, জরুরি হলে ol নিন। Link-এর লেখা একা পড়লেও যেন বোঝা যায়, কারণ অনেকে এক link থেকে আরেক link-এ লাফিয়ে যান। “ফি-এর তালিকা দেখুন” পরিষ্কার। “এখানে ক্লিক করুন” পরিষ্কার নয়।']],
            example: { code: `<h1>Admission 2027</h1>
<h2>How to apply</h2>
<ol>
  <li>Fill in the form</li>
  <li>Pay the fee</li>
</ol>
<h2>Fees</h2>
<p><a href="/fees">Read the fee list</a></p>`, note: ['The steps are in an ol because paying comes after the form.', 'আগে form, পরে ফি। ক্রম জরুরি, তাই ol।'] },
            mistakes: [['Choosing h4 because it is small.', 'ছোট দেখায় বলে h4 বেছে নেওয়া।'], ['Several links with the same words "Read more".', 'একই পাতায় অনেকগুলো “আরও পড়ুন” link রাখা।']],
            task: ['Take a long Wikipedia article. Write down only its headings. Can a friend say what the article covers?', 'Wikipedia-র একটি বড় লেখা নিন। শুধু heading-গুলো লিখুন। সেগুলো দেখে বন্ধু কি বলতে পারে লেখাটি কী নিয়ে?'], link: 'webhtml',
            quiz: [{ q: ['After an h2, which heading may come for a part inside it?', 'h2-এর ভেতরের অংশের জন্য কোন heading হবে?'], right: 'h3', wrong: ['h4', 'h1'], why: ['Go down one level at a time.', 'এক ধাপ করে নিচে নামতে হয়।'] },
                { q: ['Which link text is best?', 'কোন link-এর লেখা সবচেয়ে ভালো?'], right: ['Download the class routine (PDF)', 'ক্লাস রুটিন নামান (PDF)'], wrong: [['Click here', 'এখানে ক্লিক করুন'], ['Link', 'লিংক']], why: ['It makes sense even when read alone.', 'একা পড়লেও বোঝা যায় কী পাওয়া যাবে।'] }] },
        { id: 'images-tables', title: ['Images and tables that everyone can read', 'সবার বোঝার মতো ছবি ও table'], min: 20,
            idea: [['alt is the text people get when they cannot see the image. Say what the image tells, not "photo of". If it is only decoration, write alt="" so it is skipped. Also give width and height, so the page does not jump while the image loads.', 'ছবি দেখতে না পেলে মানুষ alt-এর লেখাটি পায়। ছবিটি কী বোঝাচ্ছে সেটিই লিখুন, “একটি ছবি” লিখবেন না। শুধু সাজানোর ছবি হলে alt="" দিন, তাহলে সেটি বাদ যাবে। width ও height-ও দিন, তাহলে ছবি আসার সময় পাতা লাফাবে না।'],
                ['A table is for data with rows and columns, never for layout. caption names it, th marks a heading cell, and scope says if that heading is for a column or a row.', 'সারি ও কলামে সাজানো তথ্যের জন্যই table, পাতা সাজানোর জন্য নয়। caption দেয় table-এর নাম, th দেয় heading-এর ঘর, আর scope বলে সেটি কলামের না সারির heading।']],
            example: { code: `<img src="gate.webp" width="800" height="500"
     alt="College gate with the new ramp on the left">

<table>
  <caption>Bus times from Mirpur</caption>
  <tr><th scope="col">Bus</th><th scope="col">Leaves</th></tr>
  <tr><th scope="row">A</th><td>7:30</td></tr>
</table>`, note: ['A screen reader can now say "Bus A, Leaves, 7:30".', 'এখন screen reader বলতে পারে “Bus A, Leaves, 7:30”।'] },
            mistakes: [['alt="image123.jpg", or no alt at all.', 'alt="image123.jpg" লেখা, বা alt একেবারেই না দেওয়া।'], ['Building the page layout with a table.', 'Table দিয়ে পাতার layout বানানো।']],
            task: ['Write alt text for five photos on your phone. Read them to someone who cannot see the screen. Do they understand?', 'ফোনের পাঁচটি ছবির alt লিখুন। স্ক্রিন দেখছে না এমন কাউকে পড়ে শোনান। বুঝতে পারে?'], link: 'mdn',
            quiz: [{ q: ['A thin line picture only decorates the page. Its alt is', 'শুধু সাজানোর জন্য একটি রেখার ছবি। তার alt হবে'], right: 'alt=""', wrong: ['alt="line"', ['No alt attribute', 'কোনো alt থাকবে না']], why: ['An empty alt tells the screen reader to skip it.', 'খালি alt দেখলে screen reader ছবিটি বাদ দেয়।'] },
                { q: ['Why give width and height?', 'width ও height কেন দেবেন?'], right: ['The browser keeps the space, so nothing jumps', 'ব্রাউজার আগেই জায়গা রেখে দেয়, তাই পাতা লাফায় না'], wrong: [['The file becomes smaller', 'ফাইল ছোট হয়'], ['The picture becomes sharper', 'ছবি পরিষ্কার হয়']], why: ['A jumping page makes people tap the wrong thing.', 'পাতা লাফালে মানুষ ভুল জায়গায় চাপ দেয়।'] }] },
        { id: 'forms-labels', title: ['Forms: labels and groups', 'Form: label ও group'], min: 20,
            idea: [['Every field needs a label. Join them with the same word in for and id. Then a tap on the label moves you into the field, and a screen reader says the name. A placeholder is not a label: it disappears when you type.', 'প্রতিটি ঘরের একটি label লাগে। label-এর for আর input-এর id একই রাখুন। তাহলে label-এ চাপ দিলেই ঘরে লেখা যায়, আর screen reader ঘরের নাম বলে। placeholder দিয়ে label-এর কাজ হয় না, কারণ লেখা শুরু করলেই সেটি মুছে যায়।'],
                ['Radio buttons that belong together go in a fieldset, and legend asks the question. Give each field a name, because only fields with a name are sent.', 'একই প্রশ্নের radio button-গুলো fieldset-এ রাখুন, আর legend-এ প্রশ্নটি লিখুন। প্রতিটি ঘরে name দিন। name না থাকলে সেই ঘরের তথ্য পাঠানো হয় না।']],
            example: { code: `<form method="post" action="/visit">
  <label for="phone">Phone number</label>
  <input id="phone" name="phone" type="tel" required>

  <fieldset>
    <legend>When will you come?</legend>
    <label><input type="radio" name="time" value="am"> Morning</label>
    <label><input type="radio" name="time" value="pm"> Evening</label>
  </fieldset>
  <button>Book a visit</button>
</form>`, note: ['Both radios share name="time", so only one can be chosen.', 'দুটি radio-রই name="time", তাই একটিই বেছে নেওয়া যায়।'] },
            mistakes: [['Only a placeholder and no label.', 'শুধু placeholder দেওয়া, label না দেওয়া।'], ['Two fields with the same id. The label then opens the wrong one.', 'দুটি ঘরে একই id দেওয়া। তখন label ভুল ঘর খোলে।']],
            task: ['Build a form for a blood donor list: name, phone, blood group, last donation date. Fill it in without a mouse.', 'রক্তদাতার তালিকার একটি form বানান: নাম, ফোন, রক্তের গ্রুপ, শেষ রক্তদানের তারিখ। Mouse ছাড়া পূরণ করুন।'], link: 'webforms',
            quiz: [{ q: ['How is a label joined to an input?', 'label আর input জোড়া লাগে কীভাবে?'], right: ['label for = input id', 'label-এর for = input-এর id'], wrong: [['label name = input name', 'label-এর name = input-এর name'], ['They must have the same class', 'দুটির class এক হতে হবে']], why: ['for looks for a matching id.', 'for একই নামের id খোঁজে।'] },
                { q: ['A field has an id but no name. What happens on send?', 'একটি ঘরে id আছে, name নেই। পাঠালে কী হবে?'], right: ['Its value is not sent', 'তার তথ্য যাবে না'], wrong: [['It is sent under its id', 'id-র নামে যাবে'], ['The form shows an error', 'form error দেখাবে']], why: ['The browser sends name and value pairs.', 'ব্রাউজার name আর value জোড়া করে পাঠায়।'] }] },
        { id: 'input-types-errors', title: ['Input types, autofill and clear errors', 'Input-এর ধরন, autofill ও পরিষ্কার error'], min: 20,
            idea: [['The right type does work for you. type="tel" opens a number keyboard, type="email" checks the shape, and autocomplete="name" lets the browser fill in what it knows. Less typing means fewer mistakes.', 'ঠিক type দিলে অর্ধেক কাজ ব্রাউজারই করে। type="tel" দিলে সংখ্যার keyboard আসে, type="email" ঠিকানার ধরন দেখে নেয়, আর autocomplete="name" দিলে ব্রাউজার জানা তথ্য বসিয়ে দেয়। কম টাইপ, কম ভুল।'],
                ['An error must say three things: which field, what is wrong, and how to fix it. Put it beside the field and join it with aria-describedby. Checks in the page are only help. The server must check again.', 'Error-এ তিনটি কথা থাকবে: কোন ঘর, কী ভুল, আর কীভাবে ঠিক করবেন। ঘরের পাশেই লিখুন আর aria-describedby দিয়ে জুড়ে দিন। পাতার যাচাই শুধু সাহায্যের জন্য। সার্ভারে আবার যাচাই করতেই হবে।']],
            example: { code: `<label for="mail">Email</label>
<input id="mail" name="mail" type="email"
       autocomplete="email" required
       aria-invalid="true" aria-describedby="mail-error">
<p id="mail-error">Email needs an @ sign, for example mina@mail.example</p>`, note: ['The message gives an example, so the person knows what to type.', 'বার্তায় একটি উদাহরণ আছে, তাই মানুষ বোঝে কী লিখতে হবে।'] },
            mistakes: [['type="number" for a phone number. It can drop the first 0.', 'ফোন নম্বরে type="number" দেওয়া। এতে শুরুর 0 হারাতে পারে।'], ['One red message on top: "Invalid input".', 'ওপরে শুধু লাল অক্ষরে “ভুল তথ্য” লিখে দেওয়া।']],
            task: ['Take your donor form. Add the right type and autocomplete to every field, and write one helpful error for each.', 'আপনার রক্তদাতার form-টি নিন। প্রতিটি ঘরে ঠিক type ও autocomplete দিন, আর কাজের একটি করে error লিখুন।'], link: 'webforms',
            quiz: [{ q: ['Best type for a Bangladeshi mobile number?', 'বাংলাদেশের মোবাইল নম্বরের জন্য কোন type ভালো?'], right: 'tel', wrong: ['number', 'text'], why: ['It opens the number keyboard and keeps the first 0.', 'এতে সংখ্যার keyboard আসে, শুরুর 0-ও থাকে।'] },
                { q: ['The page checks every field. Must the server check too?', 'পাতায় সব যাচাই হয়। সার্ভারেও কি করতে হবে?'], right: ['Yes, anyone can send a request without your page', 'হ্যাঁ, আপনার পাতা ছাড়াও যে কেউ তথ্য পাঠাতে পারে'], wrong: [['No, the browser is enough', 'না, ব্রাউজারই যথেষ্ট'], ['Only for passwords', 'শুধু password-এর জন্য']], why: ['Checks in the page can be skipped.', 'পাতার যাচাই এড়িয়ে যাওয়া যায়।'] }] }
    ],
    css: [
        { id: 'selectors-cascade', title: ['Selectors and which rule wins', 'Selector, আর কোন নিয়ম জেতে'], min: 20,
            idea: [['A CSS rule has a selector and some declarations. When two rules set the same property, the browser compares how exact the selectors are. An id beats a class, a class beats a tag. If they are equal, the later rule wins.', 'CSS-এর নিয়মে একটি selector আর কিছু declaration থাকে। দুটি নিয়ম একই জিনিস বদলাতে চাইলে ব্রাউজার দেখে কোন selector বেশি নির্দিষ্ট। id জেতে class-এর ওপর, class জেতে tag-এর ওপর। সমান হলে পরে লেখা নিয়মটি জেতে।'],
                ['Some values pass from parent to child, such as colour and font. Others, such as border and margin, do not. When a rule "does not work", open DevTools. The losing rules are crossed out, and you can see why.', 'রং ও font-এর মতো কিছু মান বাইরের element থেকে ভেতরের element-এ চলে যায়। border ও margin যায় না। নিয়ম কাজ না করলে DevTools খুলুন। যেটি হেরেছে, সেটি কাটা দেখাবে, আর কারণটিও বোঝা যাবে।']],
            example: { code: `p { color: gray; }
.note { color: navy; }
#exam { color: crimson; }

<p class="note" id="exam">Exam on Sunday</p>`, note: ['The text is crimson. Without the id it would be navy.', 'লেখাটি crimson হবে। id না থাকলে হতো navy।'] },
            mistakes: [['Adding !important again and again until it works.', 'কাজ না করা পর্যন্ত !important বসিয়ে যাওয়া।'], ['Styling with ids. Later it is hard to override them.', 'id দিয়ে style লেখা। পরে আর সহজে বদলানো যায় না।']],
            task: ['Open DevTools on any site. Find a crossed out rule and explain in one sentence why it lost.', 'যেকোনো সাইটে DevTools খুলুন। কাটা একটি নিয়ম খুঁজে এক বাক্যে বলুন সেটি কেন হারল।'], link: 'webcss',
            quiz: [{ q: ['.a { color: red } comes first, .b { color: blue } later. The element has both classes. Colour?', 'আগে .a { color: red }, পরে .b { color: blue }। Element-এ দুটি class-ই আছে। রং কী?'], right: 'blue', wrong: ['red', ['A mix', 'দুটির মিশ্রণ']], why: ['Both are one class, so the later one wins.', 'দুটিই সমান নির্দিষ্ট, তাই পরেরটি জেতে।'] },
                { q: ['Which value passes to child elements?', 'কোন মানটি ভেতরের element-এও চলে যায়?'], right: 'color', wrong: ['border', 'margin'], why: ['Text values are inherited, box values are not.', 'লেখার মান চলে যায়, বাক্সের মান যায় না।'] }] },
        { id: 'box-units', title: ['The box model and units', 'Box model ও মাপের একক'], min: 20,
            idea: [['Every element is a box: content, then padding, border and margin. By default width means only the content, so padding makes the box wider than you asked. With box-sizing: border-box the width includes padding and border.', 'প্রতিটি element একটি বাক্স: ভেতরে content, তারপর padding, border ও margin। এমনিতে width মানে শুধু content, তাই padding দিলে বাক্স বড় হয়ে যায়। box-sizing: border-box দিলে padding ও border-ও width-এর ভেতরেই থাকে।'],
                ['px is fixed. rem follows the text size the person chose, so use it for text and spacing. % follows the parent, and ch is about one letter wide, good for line length: max-width: 65ch.', 'px সবসময় একই। rem চলে মানুষের বেছে নেওয়া লেখার মাপে, তাই লেখা ও ফাঁকা জায়গার জন্য rem নিন। % চলে বাইরের বাক্সের মাপে। ch প্রায় এক অক্ষরের সমান, তাই লাইনের দৈর্ঘ্যের জন্য ভালো: max-width: 65ch।']],
            example: { code: `* { box-sizing: border-box; }
.card {
  width: 300px;
  padding: 1.25rem;
  border: 2px solid;
}
/* The card is 300 px wide. Without the first line: 344 px. */`, note: ['300 + 20 + 20 + 2 + 2 = 344. That is why cards suddenly do not fit.', '300 + 20 + 20 + 2 + 2 = 344। এ কারণেই card হঠাৎ জায়গায় আঁটে না।'] },
            mistakes: [['Setting font-size in px everywhere, so the text does not grow for people who need it.', 'সব font-size px-এ দেওয়া। যাদের বড় লেখা দরকার, তাদের জন্য তখন লেখা বড় হয় না।'], ['Fixed heights. Longer text then runs out of the box.', 'বাক্সের height বেঁধে দেওয়া। লেখা বড় হলে তখন বাক্সের বাইরে চলে যায়।']],
            task: ['Set the browser text size to very large. Which part of your page breaks? Change those px to rem.', 'ব্রাউজারের লেখার আকার সবচেয়ে বড় করুন। পাতার কোথায় ভাঙে? সেই px-গুলো rem করুন।'], link: 'webcss',
            quiz: [{ q: ['width: 200px, padding: 10px, border-box. How wide is the box?', 'width: 200px, padding: 10px, border-box। বাক্স কত চওড়া?'], right: '200 px', wrong: ['220 px', '180 px'], why: ['With border-box the padding is inside.', 'border-box হলে padding ভেতরেই থাকে।'] },
                { q: ['Best unit for text size?', 'লেখার আকারের জন্য কোন একক ভালো?'], right: 'rem', wrong: ['px', 'vh'], why: ['It respects the size the reader chose.', 'এটি পাঠকের বেছে নেওয়া মাপ মেনে চলে।'] }] },
        { id: 'flexbox', title: ['Flexbox: one direction', 'Flexbox: এক দিকে সাজানো'], min: 20,
            idea: [['Flexbox puts children in one row or one column. justify-content spreads them along that line, align-items lines them up across it, and gap makes the space. Learn these three first.', 'Flexbox ভেতরের জিনিসগুলো এক সারিতে বা এক কলামে সাজায়। justify-content সেই দিক বরাবর ছড়ায়, align-items আড়াআড়ি মেলায়, আর gap ফাঁকা জায়গা দেয়। আগে এই তিনটি শিখুন।'],
                ['flex: 1 lets a child take the space that is left. flex-wrap: wrap lets children go to a new line on a small screen. margin-top: auto pushes one child to the end.', 'flex: 1 দিলে বাকি জায়গাটুকু সেই element নেয়। flex-wrap: wrap দিলে ছোট স্ক্রিনে পরের লাইনে চলে যায়। margin-top: auto একটিকে একদম শেষে ঠেলে দেয়।']],
            example: { code: `.card { display: flex; flex-direction: column; gap: 12px; }
.card .buy { margin-top: auto; }

.menu { display: flex; justify-content: space-between;
        align-items: center; flex-wrap: wrap; }`, note: ['Cards of equal height now have their button on the same line at the bottom, with short or long text.', 'সমান উঁচু card-গুলোতে লেখা ছোট হোক বা বড়, বোতাম এখন নিচে এক লাইনে থাকে।'] },
            mistakes: [['Forgetting that flex-direction: column also turns the two align properties around.', 'ভুলে যাওয়া যে flex-direction: column দিলে justify ও align-এর দিকও ঘুরে যায়।'], ['Making gaps with margins and then removing the last one.', 'margin দিয়ে ফাঁকা বানানো, তারপর শেষেরটি মুছতে যাওয়া। gap নিলেই হয়।']],
            task: ['Finish the first 12 levels of Flexbox Froggy. Then build a header with a logo left and three links right.', 'Flexbox Froggy-র প্রথম ১২টি ধাপ শেষ করুন। তারপর বাঁয়ে লোগো, ডানে তিনটি link দিয়ে একটি header বানান।'], link: 'froggy',
            quiz: [{ q: ['In a row, which property centres items from top to bottom?', 'সারিতে জিনিসগুলো ওপর-নিচে মাঝখানে আনে কোনটি?'], right: 'align-items: center', wrong: ['justify-content: center', 'text-align: center'], why: ['align-items works across the line.', 'align-items আড়াআড়ি দিকে কাজ করে।'] },
                { q: ['How do you push a button to the bottom of a column card?', 'কলাম করা card-এ বোতাম নিচে ঠেলবেন কীভাবে?'], right: 'margin-top: auto', wrong: ['position: fixed', 'padding-top: 100px'], why: ['auto takes all the free space above it.', 'auto ওপরের সব ফাঁকা জায়গা নিয়ে নেয়।'] }] },
        { id: 'grid', title: ['Grid: rows and columns together', 'Grid: সারি ও কলাম একসঙ্গে'], min: 20,
            idea: [['Grid is for two directions at once. You describe the columns, and the children fill the cells. fr is a share of the free space: 2fr 1fr gives two parts to the first column and one to the second.', 'দুই দিকে একসঙ্গে সাজাতে grid। আপনি কলামগুলো বলে দেন, ভেতরের জিনিসগুলো ঘরে বসে যায়। fr মানে ফাঁকা জায়গার ভাগ: 2fr 1fr দিলে প্রথম কলাম দুই ভাগ, দ্বিতীয়টি এক ভাগ পায়।'],
                ['repeat(auto-fit, minmax(220px, 1fr)) is worth remembering. It makes as many columns as fit, each at least 220 px. The layout changes by itself, with no media query.', 'repeat(auto-fit, minmax(220px, 1fr)) মনে রাখার মতো। প্রতিটি কলাম অন্তত ২২০ px রেখে যতগুলো আঁটে ততগুলো হয়। media query ছাড়াই layout নিজে বদলে যায়।']],
            example: { code: `.shop {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr));
  gap: 16px;
}`, note: ['One column on a phone, three on a tablet, five on a wide screen. min(220px, 100%) stops overflow in a very narrow box.', 'ফোনে একটি, tablet-এ তিনটি, বড় স্ক্রিনে পাঁচটির মতো কলাম হয়। min(220px, 100%) থাকায় খুব সরু জায়গাতেও উপচে পড়ে না।'] },
            mistakes: [['Using grid for a simple row of buttons, where flex is easier.', 'সাধারণ এক সারি বোতামে grid নেওয়া, যেখানে flex-ই সহজ।'], ['Changing the visual order so much that the Tab key jumps around.', 'দেখার ক্রম এত বদলানো যে Tab চাপলে এলোমেলো জায়গায় যায়।']],
            task: ['Finish Grid Garden to level 15. Build a photo gallery that works at 320 px and 1400 px without a media query.', 'Grid Garden-এর ১৫টি ধাপ শেষ করুন। media query ছাড়া এমন ছবির গ্যালারি বানান যা ৩২০ ও ১৪০০ px, দুটিতেই ঠিক থাকে।'], link: 'garden',
            quiz: [{ q: ['grid-template-columns: 1fr 3fr in a 400 px box without gap. First column?', '৪০০ px বাক্সে grid-template-columns: 1fr 3fr, gap নেই। প্রথম কলাম কত?'], right: '100 px', wrong: ['133 px', '300 px'], why: ['Four shares of 100 px each.', 'মোট চার ভাগ, প্রতি ভাগ ১০০ px।'] },
                { q: ['When is flex the better choice?', 'কখন flex বেশি ভালো?'], right: ['One row of menu links', 'Menu-র এক সারি link'], wrong: [['A photo wall in rows and columns', 'সারি-কলামে সাজানো ছবির দেয়াল'], ['A page with side bar, main and footer', 'Sidebar, main ও footer-সহ পুরো পাতা']], why: ['Flex is for one direction.', 'এক দিকের কাজের জন্য flex।'] }] },
        { id: 'responsive', title: ['Phone first, then wider', 'আগে ফোন, তারপর বড় স্ক্রিন'], min: 25,
            idea: [['Write the phone layout first, with no media query. It is usually one column. Then add rules for wider screens with @media (min-width: ...). Choose the width where your content starts to look bad, not the width of a certain phone.', 'আগে ফোনের layout লিখুন, media query ছাড়া। সাধারণত এটি এক কলামের হয়। তারপর @media (min-width: ...) দিয়ে বড় স্ক্রিনের নিয়ম যোগ করুন। কোনো ফোনের মাপ দেখে নয়, যে চওড়ায় আপনার পাতা খারাপ দেখাতে শুরু করে, সেখানেই মাপটি দিন।'],
                ['Three things break phones most: fixed widths, wide images and long words. max-width: 100% for images and the viewport meta tag solve much of it. Test at 320 px. The page must not scroll sideways.', 'ফোনে সবচেয়ে বেশি ভাঙে তিনটি কারণে: বেঁধে দেওয়া width, বড় ছবি আর লম্বা শব্দ। ছবিতে max-width: 100% আর viewport meta tag দিলে অনেকটাই ঠিক হয়। ৩২০ px-এ দেখুন। পাতা যেন পাশে না সরে।']],
            example: { code: `<meta name="viewport" content="width=device-width, initial-scale=1">

img { max-width: 100%; height: auto; }
.page { display: grid; gap: 20px; }
@media (min-width: 700px) {
  .page { grid-template-columns: 220px 1fr; }
}`, note: ['The side bar moves beside the content only when there is room.', 'জায়গা থাকলে তবেই sidebar পাশে যায়।'] },
            mistakes: [['Leaving out the viewport tag. The phone then shows a tiny desktop page.', 'viewport tag না দেওয়া। তখন ফোনে পুরো পাতা খুব ছোট দেখায়।'], ['Hiding important content on phones.', 'ফোনে জরুরি অংশ লুকিয়ে ফেলা।']],
            task: ['Slowly drag your browser from 1200 px to 320 px on your own page. Write down every width where something breaks and fix it.', 'নিজের পাতাটি ১২০০ থেকে ৩২০ px পর্যন্ত ধীরে ছোট করুন। কোথায় কোথায় ভাঙে লিখে রাখুন, তারপর ঠিক করুন।'], link: 'fccweb',
            quiz: [{ q: ['Which media query fits phone first work?', 'আগে ফোন, এই নিয়মে কোন media query মানায়?'], right: '@media (min-width: 700px)', wrong: ['@media (max-width: 700px)', '@media print'], why: ['You start small and add for wider screens.', 'ছোট দিয়ে শুরু, বড় স্ক্রিনের জন্য যোগ।'] },
                { q: ['A page scrolls sideways on a phone. First suspect?', 'ফোনে পাতা পাশে সরে যায়। আগে কী দেখবেন?'], right: ['An element with a fixed width, or a wide image', 'বেঁধে দেওয়া width বা বড় ছবি'], wrong: [['The font', 'Font'], ['Too many headings', 'বেশি heading']], why: ['Something is wider than the screen.', 'কিছু একটা স্ক্রিনের চেয়ে চওড়া।'] }] }
    ],
    'accessible-design': [
        { id: 'contrast', title: ['Contrast: text people can read', 'Contrast: যে লেখা পড়া যায়'], min: 15,
            idea: [['Contrast compares the brightness of the text and its background, from 1:1 to 21:1. The WCAG standard, level AA, asks for at least 4.5:1 for normal text and 3:1 for large text. Icons and field borders that matter need 3:1.', 'লেখা আর পেছনের রঙের উজ্জ্বলতার তফাতকে contrast বলে। এটি ১:১ থেকে ২১:১ পর্যন্ত হয়। WCAG-এর AA মানে সাধারণ লেখার জন্য অন্তত ৪.৫:১ আর বড় লেখার জন্য ৩:১ লাগে। জরুরি icon ও ঘরের দাগের জন্যও ৩:১।'],
                ['Light grey text looks elegant on a designer screen and disappears on a cheap phone in the sun. Check every pair of colours with DevTools, also in dark mode and on hover.', 'হালকা ধূসর লেখা ডিজাইনারের স্ক্রিনে সুন্দর লাগে, কিন্তু রোদে সস্তা ফোনে হারিয়ে যায়। DevTools দিয়ে প্রতিটি রঙের জোড়া দেখুন। dark mode আর hover-এর রংও দেখুন।']],
            example: { code: `#999999 on #ffffff   2.8:1   too weak
#767676 on #ffffff   4.5:1   just enough
#4a4a4a on #ffffff   8.9:1   comfortable`, note: ['A small change of grey decides whether many people can read it.', 'ধূসর রঙের সামান্য বদলেই অনেক মানুষ পড়তে পারেন, বা পারেন না।'] },
            mistakes: [['Text on a photo without a dark layer behind it.', 'ছবির ওপর লেখা, কিন্তু পেছনে গাঢ় স্তর নেই।'], ['Checking only the main text and not buttons.', 'শুধু মূল লেখা দেখা, বোতামের লেখা না দেখা।']],
            task: ['Check five colour pairs on a site you use every day. Note the ones below 4.5:1 and suggest a better colour.', 'রোজ ব্যবহার করেন এমন সাইটের পাঁচটি রঙের জোড়া মাপুন। ৪.৫:১-এর কমগুলোর জন্য ভালো রং বলুন।'], link: 'weba11y',
            quiz: [{ q: ['Minimum contrast for normal text at level AA?', 'AA মানে সাধারণ লেখার জন্য কমপক্ষে কত contrast?'], right: '4.5:1', wrong: ['3:1', '2:1'], why: ['3:1 is only for large text.', '৩:১ শুধু বড় লেখার জন্য।'] },
                { q: ['White text sits on a busy photo. Best fix?', 'এলোমেলো ছবির ওপর সাদা লেখা। ভালো সমাধান?'], right: ['A dark layer between photo and text', 'ছবি ও লেখার মাঝে গাঢ় স্তর'], wrong: [['Make the text italic', 'লেখা বাঁকা করা'], ['Make the photo larger', 'ছবি বড় করা']], why: ['The background is then dark everywhere.', 'তখন লেখার পেছনে সব জায়গায় গাঢ় রং থাকে।'] }] },
        { id: 'keyboard-focus', title: ['Use it with the keyboard alone', 'শুধু keyboard দিয়ে চালানো'], min: 20,
            idea: [['Many people do not use a mouse. Tab moves forward, Shift+Tab goes back, Enter opens a link, Space presses a button. The focus outline shows where you are. If you remove it, those people are lost.', 'অনেকে mouse ব্যবহার করেন না। Tab সামনে যায়, Shift+Tab পেছনে, Enter link খোলে, Space বোতাম চাপে। Focus-এর দাগ দেখায় আপনি কোথায় আছেন। দাগটি তুলে দিলে তাঁরা হারিয়ে যান।'],
                ['Style it with :focus-visible, so it appears for the keyboard and not for every mouse click. The Tab order follows the HTML order. Fix the HTML instead of writing tabindex="5".', ':focus-visible দিয়ে দাগটি সাজান। তাহলে keyboard-এ দেখা যায়, প্রতিটি mouse ক্লিকে নয়। Tab-এর ক্রম HTML-এর ক্রম মেনে চলে। tabindex="5" না লিখে HTML-টাই ঠিক করুন।']],
            example: { code: `:focus-visible {
  outline: 3px solid #1a5fd0;
  outline-offset: 3px;
}
.skip { position: absolute; left: -999px; }
.skip:focus { left: 16px; }

<a class="skip" href="#main">Skip to the content</a>`, note: ['The first Tab shows a link that jumps over the long menu.', 'প্রথমবার Tab চাপলেই একটি link আসে, যা লম্বা menu পার করে দেয়।'] },
            mistakes: [['Writing *:focus { outline: none }.', '*:focus { outline: none } লেখা।'], ['A menu that opens only on hover.', 'এমন menu, যা শুধু mouse রাখলেই খোলে।']],
            task: ['Put your mouse away for ten minutes. Try to book a bus ticket on a real site and stop before you pay. Where did you get stuck?', 'দশ মিনিট mouse সরিয়ে রাখুন। কোনো আসল সাইটে বাসের টিকিট কাটার চেষ্টা করুন, টাকা দেওয়ার আগে থামুন। কোথায় আটকালেন?'], link: 'weba11y',
            quiz: [{ q: ['Which rule keeps the outline for keyboard users?', 'Keyboard ব্যবহারকারীর জন্য দাগ রাখে কোনটি?'], right: ':focus-visible { outline: 3px solid }', wrong: ['*:focus { outline: none }', ':hover { outline: 3px solid }'], why: ['focus-visible matches keyboard focus.', 'focus-visible keyboard-এর focus ধরে।'] },
                { q: ['The Tab order is wrong. Best fix?', 'Tab-এর ক্রম ভুল। ভালো সমাধান?'], right: ['Put the HTML in the right order', 'HTML-এর ক্রম ঠিক করা'], wrong: [['Give every element a tabindex number', 'সব element-এ tabindex নম্বর দেওয়া'], ['Tell people to use a mouse', 'মানুষকে mouse ব্যবহার করতে বলা']], why: ['Numbers soon get out of step with the page.', 'নম্বর দিলে পরে পাতার সঙ্গে আর মেলে না।'] }] },
        { id: 'targets-colour', title: ['Big enough to tap, clear without colour', 'চাপার মতো বড়, রং ছাড়াও পরিষ্কার'], min: 15,
            idea: [['WCAG 2.2 at level AA asks for tap targets of at least 24 by 24 px, or enough space around them. About 44 px is far easier for a thumb. You can keep the icon small and make the area around it larger with padding.', 'WCAG 2.2-এর AA মানে চাপার জায়গা অন্তত ২৪ × ২৪ px হতে হয়, না হলে চারপাশে যথেষ্ট ফাঁকা লাগে। বুড়ো আঙুলের জন্য ৪৪ px-এর মতো অনেক সহজ। Icon ছোট রেখেও padding দিয়ে চাপার জায়গা বড় করা যায়।'],
                ['Never use colour alone. Some people cannot tell red from green. Add a word, an icon or a line. The same goes for charts and for links inside text: underline them.', 'শুধু রং দিয়ে কিছু বোঝাবেন না। অনেকে লাল আর সবুজ আলাদা করতে পারেন না। সঙ্গে লেখা, icon বা দাগ দিন। Chart-এও তাই। লেখার ভেতরের link-এ দাগ দিন।']],
            example: { code: `.icon-button { padding: 12px; }      /* 20 px icon, 44 px target */

<p class="error">✕ Phone: write 11 digits</p>
<p class="ok">✓ Email saved</p>`, note: ['Print the page in black and white. The two messages are still different.', 'পাতাটি সাদা-কালোতে ছাপুন। দুটি বার্তা তখনো আলাদা বোঝা যায়।'] },
            mistakes: [['A red border as the only sign of an error.', 'Error বোঝাতে শুধু লাল দাগ দেওয়া।'], ['A tiny × close button in the corner.', 'কোণায় একদম ছোট × বোতাম রাখা।']],
            task: ['Turn on greyscale on your phone for an hour. Which apps become hard to use, and why?', 'ফোনে এক ঘণ্টা greyscale চালু রাখুন। কোন অ্যাপ ব্যবহার কঠিন হলো, কেন?'], link: 'bad',
            quiz: [{ q: ['A 20 px icon needs a 44 px target. What do you do?', '২০ px icon-এর চাপার জায়গা ৪৪ px চাই। কী করবেন?'], right: ['Add 12 px padding', '১২ px padding দেব'], wrong: [['Make the icon 44 px', 'Icon-টি ৪৪ px করব'], ['Add margin', 'Margin দেব']], why: ['Padding belongs to the clickable area, margin does not.', 'Padding চাপার জায়গার অংশ, margin নয়।'] },
                { q: ['Which status can everyone understand?', 'কোনটি সবাই বুঝবে?'], right: ['✕ Payment failed, in red', 'লাল রঙে “✕ টাকা দেওয়া হয়নি”'], wrong: [['A red dot', 'একটি লাল ফোঁটা'], ['A red card border', 'Card-এর লাল দাগ']], why: ['Word and icon work without colour.', 'লেখা আর icon রং ছাড়াও কাজ করে।'] }] },
        { id: 'screen-reader', title: ['Hear your page: screen readers and ARIA', 'পাতা কানে শুনুন: screen reader ও ARIA'], min: 25,
            idea: [['A screen reader speaks the name, the role and the state of each part: "Notifications, switch, on". Good HTML gives all three. Windows has Narrator, Android has TalkBack, iPhone and Mac have VoiceOver. Try one today.', 'Screen reader প্রতিটি অংশের নাম, কাজ ও অবস্থা পড়ে শোনায়: “Notifications, switch, on”। ভালো HTML লিখলে তিনটিই থাকে। Windows-এ Narrator, Android-এ TalkBack, iPhone ও Mac-এ VoiceOver আছে। আজই একটি চালিয়ে দেখুন।'],
                ['ARIA adds information that HTML cannot give, such as aria-expanded for an open menu or role="status" for a message that appears. It adds words only. It does not add behaviour. The first rule of ARIA: use a real HTML element if there is one.', 'HTML যা বলতে পারে না, ARIA তা যোগ করে। যেমন menu খোলা কি না বোঝাতে aria-expanded, হঠাৎ আসা বার্তার জন্য role="status"। ARIA শুধু কথা যোগ করে, কাজ যোগ করে না। প্রথম নিয়ম: আসল HTML element থাকলে সেটিই নিন।']],
            example: { code: `<button aria-expanded="false" aria-controls="menu">Menu</button>
<ul id="menu" hidden>...</ul>

<button aria-label="Close">×</button>
<p role="status">3 books found</p>`, note: ['× alone may be read as "times". The label says what the button does.', 'শুধু × থাকলে “times” পড়ে শোনাতে পারে। label বলে দেয় বোতামের কাজ কী।'] },
            mistakes: [['role="button" on a div and thinking it now works with the keyboard.', 'div-এ role="button" দিয়ে ভাবা যে keyboard-এ কাজ করবে।'], ['Forgetting to change aria-expanded when the menu opens.', 'Menu খোলার পরে aria-expanded না বদলানো।']],
            task: ['Turn off the screen and use your page with TalkBack or Narrator only. Fix the first three confusing things you hear.', 'স্ক্রিন না দেখে শুধু TalkBack বা Narrator দিয়ে আপনার পাতা চালান। প্রথম তিনটি বিভ্রান্তিকর জায়গা ঠিক করুন।'], link: 'weba11y',
            quiz: [{ q: ['What does ARIA add to a div?', 'ARIA একটি div-এ কী যোগ করে?'], right: ['Only information for assistive tools', 'শুধু সহায়ক টুলের জন্য তথ্য'], wrong: [['Keyboard behaviour', 'Keyboard-এর কাজ'], ['A nicer look', 'সুন্দর চেহারা']], why: ['Behaviour you must write yourself.', 'কাজটি আপনাকেই লিখতে হয়।'] },
                { q: ['A search shows "5 results" without reloading. How will a screen reader know?', 'পাতা না বদলেই “৫টি ফল” এল। Screen reader জানবে কীভাবে?'], right: 'role="status"', wrong: ['class="big"', 'title="results"'], why: ['Changes inside a status region are read aloud.', 'status অংশে কিছু বদলালে পড়ে শোনানো হয়।'] }] }
    ],
    javascript: [
        { id: 'values-functions', title: ['Values, conditions and functions', 'মান, শর্ত ও function'], min: 25,
            idea: [['Use const for a name that will not get a new value, and let when it will. Text is a string, numbers are numbers, and "5" + 1 is "51" because + joins text. Compare with ===, which does not change types behind your back.', 'যে নামে আর নতুন মান বসবে না তার জন্য const, বসলে let নিন। লেখা হলো string, সংখ্যা হলো number। "5" + 1 হয় "51", কারণ লেখার সঙ্গে + দিলে জোড়া লাগে। মেলাতে === ব্যবহার করুন। এটি চুপচাপ type বদলে ফেলে না।'],
                ['A function takes input, does one job and returns an answer. If a function returns a value instead of writing to the page, you can test it and use it anywhere. An if with an early return keeps the code flat and easy to read.', 'Function কিছু নেয়, একটি কাজ করে আর উত্তর ফেরত দেয়। পাতায় না লিখে মান ফেরত দিলে সেটি পরীক্ষা করা যায়, সব জায়গায় ব্যবহারও করা যায়। শুরুতেই if দিয়ে return করলে কোড সহজে পড়া যায়।']],
            example: { code: `function fare(km, isStudent) {
  if (km <= 0) return 0;
  const full = 10 + km * 3;
  return isStudent ? full / 2 : full;
}
fare(10, false);  // 40
fare(10, true);   // 20`, note: ['The first line handles the odd case. The rest can be simple.', 'প্রথম লাইনটি অদ্ভুত input সামলায়। তাই বাকিটা সহজ থাকে।'] },
            mistakes: [['Adding form values without Number(): "2" + "3" is "23".', 'Number() ছাড়া form-এর মান যোগ করা: "2" + "3" হয় "23"।'], ['Using == and being surprised that 0 == "" is true.', '== ব্যবহার করে অবাক হওয়া যে 0 == "" সত্য।']],
            task: ['Write a function grade(marks) that gives "A+", "A", "Pass" or "Fail". Test 0, 39, 40, 79, 80 and 100.', 'grade(marks) নামে একটি function লিখুন, যা "A+", "A", "Pass" বা "Fail" দেয়। ০, ৩৯, ৪০, ৭৯, ৮০ ও ১০০ দিয়ে পরীক্ষা করুন।'], link: 'mdnjs',
            quiz: [{ q: ['"5" + 1 gives', '"5" + 1 এর ফল'], right: '"51"', wrong: ['6', ['An error', 'একটি error']], why: ['+ with text joins.', 'লেখার সঙ্গে + দিলে জোড়া লাগে।'] },
                { q: ['Why return a value instead of printing it?', 'Print না করে মান ফেরত দেবেন কেন?'], right: ['You can test it and reuse it', 'পরীক্ষা করা ও আবার ব্যবহার করা যায়'], wrong: [['It is shorter', 'কোড ছোট হয়'], ['Printing is not allowed', 'Print করা নিষেধ']], why: ['The caller decides what to do with the answer.', 'উত্তর দিয়ে কী হবে, তা যে call করছে সে ঠিক করে।'] }] },
        { id: 'arrays-objects', title: ['Lists of things: arrays and objects', 'জিনিসের তালিকা: array ও object'], min: 25,
            idea: [['An object describes one thing with names and values. An array is a list. Most screens show an array of objects: products, messages, students.', 'Object একটি জিনিসের বর্ণনা দেয়, নাম আর মান দিয়ে। Array হলো তালিকা। বেশির ভাগ স্ক্রিনেই থাকে object-এর একটি array: পণ্য, বার্তা, শিক্ষার্থী।'],
                ['Four methods do most of the work. map changes every item, filter keeps some, find gives the first match, and reduce turns the list into one value. None of them changes the original list.', 'চারটি method দিয়েই বেশির ভাগ কাজ হয়। map প্রতিটিকে বদলায়, filter কিছু রাখে, find প্রথম মিলটি দেয়, আর reduce পুরো তালিকা থেকে একটি মান বানায়। কোনোটিই আসল তালিকা বদলায় না।']],
            example: { code: `const books = [
  { title: 'Himu', price: 200, stock: 3 },
  { title: 'Misir Ali', price: 250, stock: 0 }
];
const ready = books.filter(b => b.stock > 0);
const names = ready.map(b => b.title);           // ['Himu']
const total = books.reduce((sum, b) => sum + b.price * b.stock, 0);  // 600`, note: ['Each line reads like a sentence: keep those in stock, take the titles.', 'প্রতিটি লাইন যেন একটি বাক্য: যেগুলো আছে সেগুলো রাখো, তারপর নামগুলো নাও।'] },
            mistakes: [['Forgetting the start value 0 in reduce.', 'reduce-এ শুরুর মান 0 দিতে ভুলে যাওয়া।'], ['Using map only to loop, and ignoring the new list.', 'শুধু ঘোরার জন্য map ব্যবহার করা, নতুন তালিকাটি কাজে না লাগানো।']],
            task: ['Make an array of ten students with name, dept and cgpa. Print the names of CSE students above 3.5, sorted.', 'নাম, dept ও cgpa-সহ দশজন শিক্ষার্থীর array বানান। CSE-র যাদের cgpa ৩.৫-এর বেশি, তাদের নাম সাজিয়ে দেখান।'], link: 'exjs',
            quiz: [{ q: ['Which method gives a list of only the titles?', 'শুধু নামের তালিকা দেয় কোনটি?'], right: 'map', wrong: ['filter', 'find'], why: ['map makes one new value from each item.', 'map প্রতিটি থেকে একটি নতুন মান বানায়।'] },
                { q: ['[1,2,3].filter(n => n > 1) gives', '[1,2,3].filter(n => n > 1) দেয়'], right: '[2, 3]', wrong: ['[false, true, true]', '2'], why: ['filter keeps the items where the test is true.', 'যেগুলোর শর্ত সত্য, filter সেগুলো রাখে।'] }] },
        { id: 'dom-events', title: ['Change the page: DOM and events', 'পাতা বদলানো: DOM ও event'], min: 25,
            idea: [['The browser turns HTML into a tree of objects, the DOM. querySelector finds a part, textContent changes its text, classList changes its look. addEventListener runs your function when something happens.', 'ব্রাউজার HTML থেকে object-এর একটি গাছ বানায়। এটিই DOM। querySelector একটি অংশ খুঁজে দেয়, textContent লেখা বদলায়, classList চেহারা বদলায়। কিছু ঘটলে addEventListener আপনার function চালায়।'],
                ['An event travels up from the clicked element to its parents. So one listener on the list can serve a hundred rows, also rows added later. For a form, listen to submit and call preventDefault if you handle it yourself.', 'Event ক্লিক করা element থেকে ওপরের দিকে যায়। তাই তালিকায় একটি listener দিলেই একশো সারির কাজ চলে, পরে যোগ হওয়া সারিরও। Form-এর জন্য submit শুনুন। নিজে সামলালে preventDefault দিন।']],
            example: { code: `const list = document.querySelector('#cart');
list.addEventListener('click', event => {
  const button = event.target.closest('button[data-id]');
  if (!button) return;
  removeItem(button.dataset.id);
});`, note: ['closest finds the button even if the click landed on the icon inside it.', 'ভেতরের icon-এ চাপ পড়লেও closest বোতামটি খুঁজে নেয়।'] },
            mistakes: [['addEventListener("click", save()) runs save at once. Pass save without brackets.', 'addEventListener("click", save()) লিখলে save তখনই চলে। Bracket ছাড়া save দিন।'], ['Listening only to the click on the button and not to submit of the form.', 'Form-এর submit না শুনে শুধু বোতামের click শোনা।']],
            task: ['Build a counter with +, − and Reset. Then add a list where every item has a Delete button, using only one listener.', '+, − ও Reset-সহ একটি counter বানান। তারপর এমন তালিকা বানান, যার প্রতিটিতে Delete আছে, কিন্তু listener মাত্র একটি।'], link: 'mdnjs',
            quiz: [{ q: ['Which line is right?', 'কোন লাইনটি ঠিক?'], right: "button.addEventListener('click', save)", wrong: ["button.addEventListener('click', save())", "button.click = 'save'"], why: ['You give the function itself. The browser calls it later.', 'আপনি function-টাই দেন। ব্রাউজার পরে তা চালায়।'] },
                { q: ['Why put one listener on the list?', 'পুরো তালিকায় একটি listener কেন?'], right: ['It also works for rows added later', 'পরে যোগ হওয়া সারিতেও কাজ করে'], wrong: [['It looks better', 'দেখতে ভালো'], ['Buttons cannot have listeners', 'বোতামে listener দেওয়া যায় না']], why: ['The click travels up to the list.', 'ক্লিকটি ওপরে তালিকা পর্যন্ত যায়।'] }] },
        { id: 'no-mutation', title: ['State: make a new copy, do not edit', 'State: পুরোনোটা না বদলে নতুন কপি'], min: 20,
            idea: [['State is the data behind the screen. When it changes, the screen must be drawn again. If you edit the old array in place, React cannot see that it changed, because it is still the same array.', 'স্ক্রিনের পেছনে যে data থাকে সেটিই state। এটি বদলালে স্ক্রিন আবার আঁকতে হয়। পুরোনো array-টাই বদলে ফেললে React টের পায় না, কারণ array তো একই আছে।'],
                ['So make a new one. Spread copies: [...list, item] adds, filter removes, and map with { ...item, done: true } changes one. The old version stays, which makes undo easy.', 'তাই নতুন একটি বানান। Spread দিয়ে কপি হয়: [...list, item] যোগ করে, filter বাদ দেয়, আর map-এর সঙ্গে { ...item, done: true } একটিকে বদলায়। পুরোনোটা থেকে যায়, তাই undo করাও সহজ।']],
            example: { code: `const old = [{ id: 1, done: false }, { id: 2, done: false }];

const added   = [...old, { id: 3, done: false }];
const removed = old.filter(t => t.id !== 1);
const ticked  = old.map(t => t.id === 2 ? { ...t, done: true } : t);

old === ticked;   // false, so the screen knows it must update`, note: ['old still has two open tasks after all of this.', 'এত কিছুর পরেও old-এ দুটি কাজ আগের মতোই আছে।'] },
            mistakes: [['list.push(item) and list.sort() change the old array.', 'list.push(item) ও list.sort() পুরোনো array-টাই বদলে দেয়।'], ['Thinking spread copies everything. Inner objects are still shared.', 'ভাবা যে spread সবকিছু কপি করে। ভেতরের object আগেরটাই থাকে।']],
            task: ['Write add, remove and toggle for a to-do list without push, splice or sort. Then add an undo button.', 'push, splice বা sort ছাড়া to-do তালিকার add, remove ও toggle লিখুন। তারপর একটি undo বোতাম দিন।'], link: 'exjs',
            quiz: [{ q: ['Which one leaves the old list unchanged?', 'কোনটি পুরোনো তালিকা বদলায় না?'], right: '[...list, item]', wrong: ['list.push(item)', 'list.sort()'], why: ['It builds a new array.', 'এটি নতুন array বানায়।'] },
                { q: ['const b = { ...a }; b.address.city = "Khulna". What about a?', 'const b = { ...a }; b.address.city = "Khulna"। a-এর কী হবে?'], right: ['a.address.city changes too', 'a.address.city-ও বদলাবে'], wrong: [['a stays the same', 'a আগের মতোই থাকবে'], ['It is an error', 'error হবে']], why: ['Spread copies one level. address is the same object.', 'Spread এক স্তর কপি করে। address একই object।'] }] },
        { id: 'async-fetch', title: ['Wait for the network: async, await and fetch', 'নেটওয়ার্কের জন্য অপেক্ষা: async, await ও fetch'], min: 25,
            idea: [['An answer from a server takes time. fetch gives you a promise: a note that says the answer will come. await waits for it, and the page stays usable meanwhile. You use await inside an async function.', 'সার্ভারের উত্তর আসতে সময় লাগে। fetch একটি promise দেয়, মানে “উত্তর পরে আসবে”। await সেটির জন্য অপেক্ষা করে, আর পাতা তখনো চালু থাকে। await লিখতে হয় async function-এর ভেতরে।'],
                ['Plan for failure. fetch throws an error only when the network fails. For 404 or 500 it still "works", so check response.ok. And show something while people wait.', 'ব্যর্থ হলে কী হবে, আগেই ভাবুন। শুধু নেটওয়ার্ক কাজ না করলে fetch error দেয়। 404 বা 500 এলে fetch-এর কাছে সব ঠিক, তাই response.ok দেখুন। অপেক্ষার সময়ও কিছু একটা দেখান।']],
            example: { code: `async function loadBooks() {
  say('Loading...');
  try {
    const response = await fetch('/api/books');
    if (!response.ok) throw new Error('Status ' + response.status);
    show(await response.json());
  } catch {
    say('The books did not load. Try again.');
  }
}`, note: ['Both kinds of failure end in the same place, the catch.', 'দুই ধরনের ব্যর্থতাই একই জায়গায়, catch-এ আসে।'] },
            mistakes: [['Forgetting await and getting a Promise instead of data.', 'await ভুলে যাওয়া। তখন data-র বদলে Promise আসে।'], ['Ten awaits in a row for things that could load together. Use Promise.all.', 'একসঙ্গে আনা যেত এমন দশটি জিনিস একটির পর একটি await করা। Promise.all নিন।']],
            task: ['Load posts from jsonplaceholder.typicode.com/posts and show ten titles, with loading and error messages. Turn off the network and test.', 'jsonplaceholder.typicode.com/posts থেকে post এনে দশটি শিরোনাম দেখান, সঙ্গে অপেক্ষা ও error-এর বার্তা। নেটওয়ার্ক বন্ধ করেও দেখুন।'], link: 'mdnjs',
            quiz: [{ q: ['The server answers 500. What does fetch do?', 'সার্ভার 500 দিল। fetch কী করে?'], right: ['Gives a response with ok = false', 'ok = false সহ একটি response দেয়'], wrong: [['Throws an error', 'Error দেয়'], ['Tries again', 'আবার চেষ্টা করে']], why: ['It reached the server, so for fetch it worked.', 'সার্ভার পর্যন্ত পৌঁছেছে, তাই fetch-এর কাছে কাজ হয়েছে।'] },
                { q: ['Three independent requests of 1 second each. Fastest way?', 'আলাদা তিনটি request, প্রতিটি ১ সেকেন্ড। দ্রুত উপায়?'], right: 'await Promise.all([a(), b(), c()])', wrong: ['await a(); await b(); await c();', 'await a(b(c()))'], why: ['They run together, about 1 second in total.', 'একসঙ্গে চলে, মোট প্রায় ১ সেকেন্ড।'] }] }
    ],
    react: [
        { id: 'components-props', title: ['Components and props', 'Component ও props'], min: 25,
            idea: [['A component is a function that returns a piece of the screen. You write it once and use it many times. Its name starts with a capital letter, so React can tell it from an HTML tag.', 'Component হলো একটি function, যা স্ক্রিনের একটি অংশ ফেরত দেয়। একবার লিখে বারবার ব্যবহার করা যায়। নাম বড় হাতের অক্ষরে শুরু হয়, তাই React একে HTML tag থেকে আলাদা করতে পারে।'],
                ['Props are the inputs. The parent gives them, the component reads them and never changes them. Curly brackets in JSX mean "put a JavaScript value here".', 'Props হলো component-এর input। বাইরের component তা দেয়, ভেতরেরটি শুধু পড়ে, কখনো বদলায় না। JSX-এ { } মানে “এখানে JavaScript-এর মান বসাও”।']],
            example: { code: `function BookCard({ title, price, onBuy }) {
  return (
    <article>
      <h3>{title}</h3>
      <p>{price} taka</p>
      <button onClick={onBuy}>Buy</button>
    </article>
  );
}
<BookCard title="Himu" price={200} onBuy={() => add(7)} />`, note: ['The card does not know what buying means. It only tells its parent.', 'কেনা মানে কী, card তা জানে না। সে শুধু বাইরের component-কে জানায়।'] },
            mistakes: [['One component of 400 lines. Split where you would give a part its own name.', '৪০০ লাইনের একটি component। যেখানে আলাদা নাম দেওয়া যায়, সেখানে ভাগ করুন।'], ['price="200" sends text. Use price={200} for a number.', 'price="200" দিলে লেখা যায়। সংখ্যার জন্য price={200} দিন।']],
            task: ['Draw boxes around the parts of a Facebook post and name each one. Then build three of them as components.', 'Facebook-এর একটি post-এর অংশগুলোতে বাক্স এঁকে নাম দিন। তারপর তিনটি component বানান।'], link: 'thinking',
            quiz: [{ q: ['May a component change its own props?', 'Component কি নিজের props বদলাতে পারে?'], right: ['No, it only reads them', 'না, শুধু পড়ে'], wrong: [['Yes, always', 'হ্যাঁ, সবসময়'], ['Only numbers', 'শুধু সংখ্যা']], why: ['Props belong to the parent.', 'Props বাইরের component-এর জিনিস।'] },
                { q: ['How do you pass the number 5?', '৫ সংখ্যাটি কীভাবে পাঠাবেন?'], right: 'count={5}', wrong: ['count="5"', 'count=5'], why: ['Curly brackets hold a JavaScript value.', '{ }-এর ভেতরে JavaScript-এর মান থাকে।'] }] },
        { id: 'state-events', title: ['State: the memory of a component', 'State: component-এর মনে রাখা'], min: 25,
            idea: [['useState gives a value and a function to change it. When you call that function, React runs the component again and updates the screen. A normal variable would be forgotten each time.', 'useState একটি মান আর সেটি বদলানোর function দেয়। function-টি call করলে React component আবার চালায় আর স্ক্রিন নতুন করে। সাধারণ variable হলে প্রতিবার মুছে যেত।'],
                ['The new value arrives with the next run, not on the next line. If the new value depends on the old, pass a function: setCount(c => c + 1).', 'নতুন মান পরের লাইনে নয়, পরের বার চলার সময় আসে। নতুন মান পুরোনোটার ওপর নির্ভর করলে function দিন: setCount(c => c + 1)।']],
            example: { code: `function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(c => c + 1)}>
      Clicked {count} times
    </button>
  );
}`, note: ['You never touch the text of the button. You change the state and the text follows.', 'বোতামের লেখায় হাত দিতে হয় না। State বদলালেই লেখা বদলে যায়।'] },
            mistakes: [['count++ or list.push() without the set function. The screen does not change.', 'set function ছাড়া count++ বা list.push() করা। স্ক্রিন বদলায় না।'], ['onClick={save()} runs at once. Write onClick={save}.', 'onClick={save()} লিখলে তখনই চলে। onClick={save} লিখুন।']],
            task: ['Build a letter counter for a text box with a limit of 160, like an SMS. Turn the number red and add a word when it is too long.', 'SMS-এর মতো ১৬০ অক্ষরের সীমাসহ একটি লেখার ঘর বানান। বেশি হলে সংখ্যা লাল করুন, সঙ্গে একটি শব্দও দেখান।'], link: 'ttt',
            quiz: [{ q: ['count is 0. After setCount(count + 1), the next line prints count. What do you see?', 'count এখন 0। setCount(count + 1)-এর পরের লাইনে count print করলে কী দেখবেন?'], right: '0', wrong: ['1', 'undefined'], why: ['The new value comes in the next run.', 'নতুন মান পরের বারে আসে।'] },
                { q: ['Why not a normal let variable?', 'সাধারণ let variable নয় কেন?'], right: ['It is reset on each run and does not update the screen', 'প্রতিবার আবার শুরু হয়, স্ক্রিনও বদলায় না'], wrong: [['let is slower', 'let ধীর'], ['let is not allowed in functions', 'Function-এ let চলে না']], why: ['State is kept by React between runs.', 'State React নিজে মনে রাখে।'] }] },
        { id: 'derived-lists', title: ['Lists, keys and values you can work out', 'তালিকা, key আর হিসাব করে পাওয়া মান'], min: 20,
            idea: [['Keep as little state as possible. If a value can be worked out from other state, work it out while drawing. A filtered list, a total or a count of unread messages is not state.', 'যত কম state, তত ভালো। অন্য state থেকে যে মান বের করা যায়, আঁকার সময় হিসাব করে নিন। বাছাই করা তালিকা, মোট দাম বা না পড়া বার্তার সংখ্যা state নয়।'],
                ['When you draw a list with map, each item needs a key. A key tells React which row is which when the order changes. Use an id from your data, not the position in the list.', 'map দিয়ে তালিকা আঁকলে প্রতিটির একটি key লাগে। ক্রম বদলালে key দেখে React বোঝে কোন সারি কোনটি। Data-র id দিন, তালিকার অবস্থান নয়।']],
            example: { code: `const [word, setWord] = useState('');
const found = books.filter(b => b.title.toLowerCase().includes(word.toLowerCase()));

<input value={word} onChange={e => setWord(e.target.value)} />
<ul>{found.map(b => <li key={b.id}>{b.title}</li>)}</ul>
<p>{found.length} books</p>`, note: ['One state, three things on screen that always agree.', 'State একটাই, কিন্তু স্ক্রিনের তিনটি জিনিস সবসময় মেলে।'] },
            mistakes: [['Keeping both books and foundBooks in state. One day they disagree.', 'books আর foundBooks দুটোই state-এ রাখা। একদিন দুটি মিলবে না।'], ['key={index} in a list that can be sorted or deleted from.', 'সাজানো বা মোছা যায় এমন তালিকায় key={index} দেওয়া।']],
            task: ['Build a phone book with search and a "favourites only" box. Keep the list, the search word and the box in state, and nothing else.', 'খোঁজার ঘর আর “শুধু প্রিয়” বাক্সসহ একটি ফোন বই বানান। State-এ থাকবে শুধু তালিকা, খোঁজার শব্দ আর বাক্সটি।'], link: 'thinking',
            quiz: [{ q: ['Which one should NOT be state?', 'কোনটি state হওয়া উচিত নয়?'], right: ['The total price of the cart', 'Cart-এর মোট দাম'], wrong: [['The search word', 'খোঁজার শব্দ'], ['The items in the cart', 'Cart-এর জিনিসগুলো']], why: ['It can be worked out from the items.', 'জিনিসগুলো থেকেই হিসাব করা যায়।'] },
                { q: ['Best key for a list of students?', 'শিক্ষার্থীর তালিকার জন্য ভালো key?'], right: 'student.id', wrong: ['index', 'Math.random()'], why: ['It stays the same when the order changes.', 'ক্রম বদলালেও id একই থাকে।'] }] },
        { id: 'effects-data', title: ['Load data without fighting React', 'React-এ data আনা'], min: 30,
            idea: [['useEffect connects a component with something outside React, such as a server or a timer. It runs after the screen is drawn. The list at the end says when to run again. The function you return cleans up.', 'React-এর বাইরের কিছুর সঙ্গে জুড়তে useEffect লাগে, যেমন সার্ভার বা timer। স্ক্রিন আঁকার পরে এটি চলে। শেষের তালিকা বলে দেয় কখন আবার চলবে। যে function ফেরত দেন, সেটি পরিষ্কার করার কাজ করে।'],
                ['When people type fast, an old answer can arrive after a new one. Cancel the old request in the cleanup. In real projects a framework or a library such as TanStack Query does this for you. You do not need an effect for clicks or for values you can work out.', 'দ্রুত টাইপ করলে পুরোনো উত্তর নতুনটির পরে আসতে পারে। তাই cleanup-এ পুরোনো request বাতিল করুন। আসল প্রজেক্টে framework বা TanStack Query-র মতো library এ কাজ করে দেয়। ক্লিক বা হিসাব করে পাওয়া মানের জন্য effect লাগে না।']],
            example: { code: `useEffect(() => {
  const stop = new AbortController();
  fetch('/api/books?q=' + encodeURIComponent(word), { signal: stop.signal })
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(setBooks)
    .catch(() => { if (!stop.signal.aborted) setFailed(true); });
  return () => stop.abort();
}, [word]);`, note: ['A new word first aborts the old request, then starts the next one.', 'নতুন শব্দ লিখলে আগে পুরোনো request বাতিল হয়, তারপর নতুনটি শুরু হয়।'] },
            mistakes: [['Leaving out the list, so the effect runs after every drawing and may loop for ever.', 'শেষের তালিকা না দেওয়া। তখন প্রতিবার আঁকার পরে effect চলে, কখনো থামেও না।'], ['Using an effect to calculate a total.', 'মোট হিসাব করতে effect ব্যবহার করা।']],
            task: ['Build a live search with a public API. Type very fast and check that the last word always wins.', 'কোনো খোলা API দিয়ে live search বানান। খুব দ্রুত টাইপ করে দেখুন শেষের শব্দের ফলটাই থাকে কি না।'], link: 'reactstate',
            quiz: [{ q: ['When does useEffect(fn, [word]) run again?', 'useEffect(fn, [word]) আবার কখন চলে?'], right: ['When word has changed', 'word বদলালে'], wrong: [['Every second', 'প্রতি সেকেন্ডে'], ['Never', 'কখনো না']], why: ['The list names what it depends on.', 'তালিকায় লেখা থাকে সে কিসের ওপর নির্ভর করে।'] },
                { q: ['What is the returned function for?', 'ফেরত দেওয়া function-এর কাজ কী?'], right: ['Clean up before the next run or when it leaves', 'পরের বারের আগে বা চলে যাওয়ার সময় পরিষ্কার করা'], wrong: [['Show the result', 'ফল দেখানো'], ['Start the component', 'Component শুরু করা']], why: ['It stops timers and old requests.', 'এটি timer ও পুরোনো request থামায়।'] }] },
        { id: 'typescript', title: ['TypeScript: mistakes found while typing', 'TypeScript: লেখার সময়ই ভুল ধরা'], min: 25,
            idea: [['TypeScript is JavaScript with types. You say what shape a value has, and the editor warns you before you run anything. A wrong field name or a missing value shows up as a red line.', 'TypeScript হলো type-সহ JavaScript। কোন মান দেখতে কেমন, তা আপনি বলে দেন। চালানোর আগেই editor সাবধান করে। ভুল নাম বা না থাকা মান সঙ্গে সঙ্গে লাল দাগে দেখা যায়।'],
                ['Types disappear when the code is built, so they do not check data from a server. Start small: give types to props and to the data you load. Avoid any, because it turns the help off.', 'Build করার সময় type মুছে যায়। তাই সার্ভার থেকে আসা data type দিয়ে যাচাই হয় না। ছোট করে শুরু করুন: props আর আনা data-র type দিন। any এড়িয়ে চলুন, এতে সাহায্যটাই বন্ধ হয়ে যায়।']],
            example: { code: `type Book = { id: number; title: string; price: number; cover?: string };

function BookCard({ book }: { book: Book }) {
  return <h3>{book.titel}</h3>;
  // Error: Property 'titel' does not exist on type 'Book'.
}`, note: ['The ? means cover may be missing, so TypeScript asks you to handle that.', '? মানে cover না-ও থাকতে পারে। তখন কী হবে, TypeScript তা ভাবতে বলে।'] },
            mistakes: [['Writing any to silence an error.', 'Error চুপ করাতে any লেখা।'], ['Believing that a type checks the answer of an API.', 'ভাবা যে type দিলেই API-র উত্তর যাচাই হয়ে যায়।']],
            task: ['Change one of your React projects to TypeScript. Write down every real mistake it finds.', 'আপনার একটি React প্রজেক্ট TypeScript-এ বদলান। এটি যত আসল ভুল ধরল, লিখে রাখুন।'], link: 'roadmap',
            quiz: [{ q: ['When does TypeScript find the mistake?', 'TypeScript কখন ভুল ধরে?'], right: ['Before the code runs', 'কোড চালানোর আগে'], wrong: [['When a user clicks', 'কেউ ক্লিক করলে'], ['On the server', 'সার্ভারে']], why: ['It checks while you write and build.', 'লেখা ও build করার সময়ই যাচাই করে।'] },
                { q: ['price?: number means', 'price?: number মানে'], right: ['price may be missing', 'price না-ও থাকতে পারে'], wrong: [['price is a question', 'price একটি প্রশ্ন'], ['price is always 0', 'price সবসময় 0']], why: ['? marks an optional field.', '? দিলে সেটি থাকা বাধ্যতামূলক নয়।'] }] }
    ],
    quality: [
        { id: 'web-vitals', title: ['Core Web Vitals: is it fast for people?', 'Core Web Vitals: মানুষের কাছে দ্রুত তো?'], min: 20,
            idea: [['Google uses three measures. LCP: when the main content appears, good up to 2.5 seconds. INP: how soon a tap gets an answer, good up to 200 ms. CLS: how much the page jumps, good up to 0.1.', 'Google তিনটি জিনিস মাপে। LCP: মূল অংশ কখন দেখা যায়, ২.৫ সেকেন্ডের মধ্যে ভালো। INP: চাপ দিলে কত দ্রুত সাড়া আসে, ২০০ ms-এর মধ্যে ভালো। CLS: পাতা কতটা লাফায়, ০.১-এর মধ্যে ভালো।'],
                ['Your laptop and your wifi are not your users. In DevTools choose a slow phone and a slow network. Lighthouse gives a test in the lab. Numbers from real visitors matter more.', 'আপনার ল্যাপটপ আর wifi দিয়ে ব্যবহারকারীকে বোঝা যায় না। DevTools-এ ধীর ফোন ও ধীর নেটওয়ার্ক বেছে নিন। Lighthouse একটি পরীক্ষার ফল দেয়। আসল মানুষের কাছ থেকে পাওয়া সংখ্যা বেশি জরুরি।']],
            example: { code: `Made-up example of a shop page

Before: LCP 5.1 s   INP 340 ms   CLS 0.31
1. Hero photo 2400 px -> 800 px WebP       LCP 2.9 s
2. preload the hero, defer the chat widget LCP 2.2 s, INP 160 ms
3. width and height on images              CLS 0.02`, note: ['One change, one measurement. Otherwise you do not know what helped.', 'একবারে একটি বদল, তারপর মাপা। না হলে কোনটায় কাজ হলো বোঝা যায় না।'] },
            mistakes: [['Optimising before measuring.', 'না মেপেই দ্রুত করতে যাওয়া।'], ['Being happy with 100 in Lighthouse on a fast laptop.', 'দ্রুত ল্যাপটপে Lighthouse-এ ১০০ পেয়েই খুশি হওয়া।']],
            task: ['Test a Bangladeshi shop site with Lighthouse on the mobile setting. Write the numbers and your first fix.', 'বাংলাদেশের একটি দোকানের সাইট Lighthouse-এর mobile setting-এ মাপুন। সংখ্যাগুলো আর আপনার প্রথম সমাধান লিখুন।'], link: 'webperf',
            quiz: [{ q: ['The buy button jumps while people tap. Which measure is bad?', 'চাপ দেওয়ার সময় “কিনুন” বোতাম সরে যায়। কোনটি খারাপ?'], right: 'CLS', wrong: ['LCP', 'INP'], why: ['CLS measures how much the layout shifts.', 'CLS মাপে পাতা কতটা সরে।'] },
                { q: ['Good LCP is up to', 'ভালো LCP কত পর্যন্ত?'], right: ['2.5 seconds', '২.৫ সেকেন্ড'], wrong: [['10 seconds', '১০ সেকেন্ড'], ['0.1', '০.১']], why: ['Above 4 seconds counts as poor.', '৪ সেকেন্ডের বেশি হলে খারাপ ধরা হয়।'] }] },
        { id: 'images-speed', title: ['Send the right image', 'ঠিক মাপের ছবি পাঠান'], min: 20,
            idea: [['Images are often the heaviest part of a page. Three choices help most: the right width, a modern format such as WebP or AVIF, and loading later what is far below.', 'পাতায় সাধারণত ছবিই সবচেয়ে ভারী। তিনটি কাজে সবচেয়ে বেশি লাভ: ঠিক চওড়া, WebP বা AVIF-এর মতো নতুন format, আর নিচের ছবিগুলো পরে আনা।'],
                ['srcset lists the same picture in several widths, and sizes says how wide it will be shown. The browser then chooses. Never put loading="lazy" on the main image at the top, because it would come later.', 'srcset-এ একই ছবি কয়েক মাপে দেওয়া থাকে, আর sizes বলে ছবিটি কত চওড়া দেখাবে। ব্রাউজার নিজে বেছে নেয়। ওপরের মূল ছবিতে loading="lazy" দেবেন না, তাহলে সেটি দেরিতে আসবে।']],
            example: { code: `<img src="tea-800.webp" width="800" height="500"
     srcset="tea-400.webp 400w, tea-800.webp 800w, tea-1600.webp 1600w"
     sizes="(max-width: 700px) 100vw, 50vw"
     alt="Tea garden in Sylhet" fetchpriority="high">

<img src="map-400.webp" loading="lazy" width="400" height="300" alt="Map">`, note: ['A small phone can take the 400 or 800 px file instead of 1600.', 'ছোট ফোন ১৬০০-র বদলে ৪০০ বা ৮০০ px-এর ফাইল নিতে পারে।'] },
            mistakes: [['Making a large photo small with CSS only. The full file is still downloaded.', 'শুধু CSS দিয়ে বড় ছবি ছোট করা। পুরো ফাইলই তবু নামে।'], ['loading="lazy" on the hero image.', 'প্রথম বড় ছবিতে loading="lazy" দেওয়া।']],
            task: ['Take one photo from your phone. Export it at 400, 800 and 1600 px in WebP. Compare the sizes in KB with the original.', 'ফোনের একটি ছবি নিন। ৪০০, ৮০০ ও ১৬০০ px-এ WebP বানান। আসলটির সঙ্গে KB মিলিয়ে দেখুন।'], link: 'webperf',
            quiz: [{ q: ['A 3000 px photo is shown at 300 px with CSS. How much is downloaded?', '৩০০০ px-এর ছবি CSS দিয়ে ৩০০ px দেখানো হলো। কতটা নামবে?'], right: ['The whole 3000 px file', 'পুরো ৩০০০ px-এর ফাইল'], wrong: [['A tenth of it', 'দশ ভাগের এক ভাগ'], ['Nothing', 'কিছুই না']], why: ['CSS changes the look, not the file.', 'CSS চেহারা বদলায়, ফাইল নয়।'] },
                { q: ['Which image should NOT be lazy?', 'কোন ছবি lazy হবে না?'], right: ['The main image at the top', 'ওপরের মূল ছবি'], wrong: [['A photo in the footer', 'Footer-এর ছবি'], ['The 20th product', '২০ নম্বর পণ্যের ছবি']], why: ['People wait for it first.', 'মানুষ আগে সেটির জন্যই অপেক্ষা করে।'] }] },
        { id: 'less-js', title: ['Less JavaScript, later JavaScript', 'কম JavaScript, পরে JavaScript'], min: 20,
            idea: [['100 KB of JavaScript costs more than 100 KB of image. It must be downloaded, read and run, and while it runs, taps wait. On a cheap phone this can take seconds.', '১০০ KB JavaScript-এর খরচ ১০০ KB ছবির চেয়ে বেশি। নামানো, পড়া আর চালানো, তিনটিই লাগে। চলার সময় চাপ দিলে সাড়া আসে না। সস্তা ফোনে এতে কয়েক সেকেন্ডও লাগতে পারে।'],
                ['defer loads a script beside the page and runs it after the HTML is ready. import() loads a part only when someone needs it. And before you add a package, ask whether ten lines would do.', 'defer দিলে script পাতার পাশাপাশি নামে, আর HTML তৈরি হলে চলে। import() একটি অংশ আনে শুধু যখন দরকার হয়। নতুন package যোগ করার আগে ভাবুন, দশ লাইন নিজে লিখলেই কি হতো?']],
            example: { code: `<script src="app.js" defer></script>

chartButton.addEventListener('click', async () => {
  const { drawChart } = await import('./chart.js');  // 180 KB, only now
  drawChart(data);
});`, note: ['People who never open the chart never pay for it.', 'যিনি chart খোলেন না, তাঁর ১৮০ KB-ও লাগে না।'] },
            mistakes: [['A script in <head> without defer. It stops the page from appearing.', 'defer ছাড়া <head>-এ script দেওয়া। পাতা দেখা যেতে দেরি হয়।'], ['A whole library for one date.', 'একটি তারিখ দেখাতে পুরো একটি library আনা।']],
            task: ['Open the Coverage tab in DevTools on your page. How much of the JavaScript is unused? Load one part later.', 'আপনার পাতায় DevTools-এর Coverage খুলুন। কতটা JavaScript কাজেই লাগেনি? একটি অংশ পরে আনার ব্যবস্থা করুন।'], link: 'webperf',
            quiz: [{ q: ['What does defer do?', 'defer কী করে?'], right: ['Runs the script after the HTML is read', 'HTML পড়া শেষে script চালায়'], wrong: [['Makes the file smaller', 'ফাইল ছোট করে'], ['Runs it only once a day', 'দিনে একবার চালায়']], why: ['The page can appear without waiting.', 'পাতা অপেক্ষা না করেই দেখা দেয়।'] },
                { q: ['Why does JavaScript cost more than an image of the same size?', 'একই মাপের ছবির চেয়ে JavaScript-এর খরচ বেশি কেন?'], right: ['It must also be read and run', 'পড়তে আর চালাতেও হয়'], wrong: [['It is a longer file', 'ফাইল লম্বা'], ['Servers are slow', 'সার্ভার ধীর']], why: ['The processor of the phone does that work.', 'ফোনের processor-কে সেই কাজ করতে হয়।'] }] },
        { id: 'testing-ui', title: ['Test like a user', 'ব্যবহারকারীর মতো পরীক্ষা'], min: 25,
            idea: [['A useful test does what a person does: find the button by its name, click it, look for the result. It does not check which function was called. Then you can rebuild the inside and the test still helps.', 'কাজের test মানুষ যা করে তাই করে: নাম দেখে বোতাম খোঁজে, চাপ দেয়, ফল দেখে। ভেতরে কোন function চলল, তা দেখে না। তাই ভেতরটা বদলালেও test কাজে লাগে।'],
                ['Have many small tests for rules, such as a price calculation, some for components, and a few in a real browser for the most important paths, such as paying. If you find elements by role and label, you test part of the accessibility as well.', 'দামের হিসাবের মতো নিয়মের জন্য অনেক ছোট test রাখুন, component-এর জন্য কিছু, আর টাকা দেওয়ার মতো জরুরি পথের জন্য আসল ব্রাউজারে কয়েকটি। Role ও label দিয়ে element খুঁজলে accessibility-রও কিছুটা পরীক্ষা হয়ে যায়।']],
            example: { code: `test('shows an error when the phone number is too short', async () => {
  const user = userEvent.setup();
  render(<BookingForm />);
  await user.type(screen.getByLabelText('Phone number'), '0171');
  await user.click(screen.getByRole('button', { name: 'Book' }));
  expect(await screen.findByText(/11 digits/)).toBeVisible();
});`, note: ['The name of the test says the rule. When it fails, you know what broke.', 'Test-এর নামেই নিয়মটি লেখা। ব্যর্থ হলে বোঝা যায় কী ভেঙেছে।'] },
            mistakes: [['Finding elements by CSS class. A new design breaks every test.', 'CSS class দিয়ে element খোঁজা। ডিজাইন বদলালে সব test ভাঙে।'], ['Testing only the case where everything goes well.', 'শুধু সব ঠিক চলার ঘটনা পরীক্ষা করা।']],
            task: ['Write three tests for your phone book: search finds one, search finds nothing, a favourite stays after a new search.', 'ফোন বইয়ের জন্য তিনটি test লিখুন: খুঁজে একজন পাওয়া, কাউকে না পাওয়া, আর নতুন খোঁজার পরেও প্রিয় চিহ্ন থাকা।'], link: 'webtest',
            quiz: [{ q: ['Best way to find a button in a test?', 'Test-এ বোতাম খোঁজার ভালো উপায়?'], right: ['By role and name', 'Role ও নাম দিয়ে'], wrong: [['By its CSS class', 'CSS class দিয়ে'], ['By its position', 'অবস্থান দিয়ে']], why: ['That is how people and screen readers find it.', 'মানুষ ও screen reader এভাবেই খোঁজে।'] },
                { q: ['You change the code inside but the page works the same. A good test', 'ভেতরের কোড বদলালেন, পাতা আগের মতোই চলে। ভালো test'], right: ['still passes', 'তবু পাস করে'], wrong: [['must fail', 'ব্যর্থ হবে'], ['must be deleted', 'মুছে ফেলতে হবে']], why: ['It checks what people see.', 'মানুষ যা দেখে, এটি সেটাই যাচাই করে।'] }] },
        { id: 'debugging-ui', title: ['Find the bug instead of guessing', 'আন্দাজ না করে bug খুঁজুন'], min: 20,
            idea: [['Make the bug happen again first, with the smallest steps. Then ask: is the data wrong, or is the drawing wrong? The Network tab shows the data that came, the Console shows errors, Elements shows the final HTML and CSS.', 'আগে ছোট ছোট ধাপে bug-টি আবার ঘটান। তারপর ভাবুন: data ভুল, না দেখানোটা ভুল? Network-এ দেখা যায় কী data এল, Console-এ error, আর Elements-এ শেষ HTML ও CSS।'],
                ['Read the error from the top: message first, then the first line that is your own file. A breakpoint stops the code there, and you can look at every value.', 'Error ওপর থেকে পড়ুন: আগে বার্তা, তারপর আপনার নিজের ফাইলের প্রথম লাইন। Breakpoint দিলে কোড সেখানে থামে, আর প্রতিটি মান দেখা যায়।']],
            example: { code: `TypeError: Cannot read properties of undefined (reading 'name')
    at StudentRow (StudentRow.jsx:8)

1. Line 8: student.name, so student is undefined
2. Network tab: the answer is { items: [...] }, not [...]
3. Fix: setStudents(data.items)`, note: ['The error was in StudentRow, but the cause was where the data was saved.', 'Error দেখা গেল StudentRow-এ, কিন্তু আসল কারণ data রাখার জায়গায়।'] },
            mistakes: [['Changing five things at once.', 'একসঙ্গে পাঁচ জায়গায় বদল করা।'], ['Hiding the error with ?. without asking why the value is missing.', 'মান কেন নেই তা না ভেবে ?. দিয়ে error লুকানো।']],
            task: ['Break your own project in one place and give it to a friend. Swap. Time how long each of you needs with DevTools.', 'নিজের প্রজেক্টে এক জায়গায় ভুল ঢুকিয়ে বন্ধুকে দিন, তারটি আপনি নিন। DevTools দিয়ে কার কত সময় লাগে দেখুন।'], link: 'mdnjs',
            quiz: [{ q: ['The list is empty. Where do you look first to see what the server sent?', 'তালিকা খালি। সার্ভার কী পাঠাল, আগে কোথায় দেখবেন?'], right: 'Network', wrong: ['Elements', 'Lighthouse'], why: ['It shows every request and answer.', 'সেখানে প্রতিটি request ও উত্তর দেখা যায়।'] },
                { q: ['First step with any bug?', 'যেকোনো bug-এ প্রথম কাজ?'], right: ['Make it happen again', 'আবার ঘটানো'], wrong: [['Rewrite the file', 'ফাইল নতুন করে লেখা'], ['Install a new library', 'নতুন library বসানো']], why: ['Without that you cannot know that it is fixed.', 'না হলে ঠিক হলো কি না বোঝার উপায় থাকে না।'] }] }
    ],
    'hard-interfaces': [
        { id: 'dialogs', title: ['Dialogs that do not trap people', 'যে dialog মানুষকে আটকে রাখে না'], min: 25,
            idea: [['When a dialog opens, the focus must move into it. Tab must stay inside, Escape must close it, and the focus must return to the button that opened it. Otherwise a keyboard user walks around behind the dialog.', 'Dialog খুললে focus তার ভেতরে যাবে। Tab ভেতরেই ঘুরবে, Escape চাপলে বন্ধ হবে, আর focus ফিরবে সেই বোতামে যেটি এটি খুলেছিল। না হলে keyboard ব্যবহারকারী dialog-এর পেছনে ঘুরতে থাকেন।'],
                ['The HTML dialog element with showModal() does most of this for you: the page behind cannot be used, Escape works, and focus goes in. You still give it a name and decide where focus starts.', 'HTML-এর dialog element আর showModal() এর বেশির ভাগই করে দেয়: পেছনের পাতা বন্ধ থাকে, Escape কাজ করে, focus ভেতরে যায়। আপনাকে শুধু নাম দিতে হয়, আর focus কোথায় শুরু হবে তা ভাবতে হয়।']],
            example: { code: `<button id="open">Delete account</button>
<dialog id="box" aria-labelledby="title">
  <h2 id="title">Delete your account?</h2>
  <form method="dialog">
    <button autofocus value="no">Keep it</button>
    <button value="yes">Delete</button>
  </form>
</dialog>

open.onclick = () => box.showModal();`, note: ['Focus starts on the safe button, so a quick Enter deletes nothing.', 'Focus শুরু হয় নিরাপদ বোতামে। তাই তাড়াহুড়ায় Enter চাপলেও কিছু মোছে না।'] },
            mistakes: [['A div with a high z-index and nothing else.', 'শুধু উঁচু z-index দেওয়া একটি div।'], ['show() instead of showModal(). The page behind stays active.', 'showModal()-এর বদলে show()। তখন পেছনের পাতা চালু থাকে।']],
            task: ['Test the dialogs of three apps you use: Tab, Shift+Tab, Escape, and where the focus lands after closing.', 'আপনার ব্যবহার করা তিনটি অ্যাপের dialog পরীক্ষা করুন: Tab, Shift+Tab, Escape, আর বন্ধ হলে focus কোথায় যায়।'], link: 'weba11y',
            quiz: [{ q: ['A dialog closes. Where should the focus go?', 'Dialog বন্ধ হলো। Focus কোথায় যাবে?'], right: ['To the button that opened it', 'যে বোতাম এটি খুলেছিল'], wrong: [['To the top of the page', 'পাতার ওপরে'], ['Nowhere', 'কোথাও না']], why: ['The person goes on where they were.', 'মানুষ যেখানে ছিলেন সেখান থেকেই চলবেন।'] },
                { q: ['Which call also blocks the page behind?', 'কোনটি পেছনের পাতাও বন্ধ রাখে?'], right: 'dialog.showModal()', wrong: ['dialog.show()', 'dialog.open = true'], why: ['Only a modal dialog makes the rest inert.', 'শুধু modal dialog-ই বাকিটা বন্ধ রাখে।'] }] },
        { id: 'long-lists', title: ['Ten thousand rows', 'দশ হাজার সারি'], min: 25,
            idea: [['Every element costs memory and time. Ten thousand rows can make a phone freeze. But only about fifteen fit on the screen. Windowing draws just those, plus a few above and below.', 'প্রতিটি element-এর জন্য memory ও সময় লাগে। দশ হাজার সারি আঁকলে ফোন আটকে যেতে পারে। কিন্তু স্ক্রিনে আঁটে পনেরোটির মতো। Windowing শুধু সেগুলো আঁকে, আর ওপরে-নিচে কয়েকটি।'],
                ['A tall empty box keeps the scrollbar right. From the scroll position you work out the first visible row. Often there is a simpler answer: pages, a search box or a better filter. Ask why anyone would scroll through ten thousand rows.', 'একটি লম্বা খালি বাক্স scrollbar ঠিক রাখে। কতটা scroll হয়েছে, তা থেকে প্রথম সারি হিসাব করা যায়। অনেক সময় আরও সহজ উপায় আছে: পাতা ভাগ, খোঁজার ঘর বা ভালো filter। দশ হাজার সারি কেউ কেন scroll করবে, সেটিও ভাবুন।']],
            example: { code: `const rowHeight = 40, visible = 15, extra = 5;
const first = Math.max(0, Math.floor(scrollTop / rowHeight) - extra);
const last  = Math.min(rows.length, first + visible + extra * 2);

// container: height = rows.length * 40
// drawn part: translateY(first * 40)`, note: ['Scrolled 4000 px: row 100 is on top, so drawing starts at row 95.', '৪০০০ px scroll হলে ওপরে ১০০ নম্বর সারি। তাই আঁকা শুরু হয় ৯৫ থেকে।'] },
            mistakes: [['No extra rows, so fast scrolling shows white gaps.', 'বাড়তি সারি না রাখা। দ্রুত scroll করলে সাদা ফাঁকা দেখা যায়।'], ['Forgetting that Ctrl+F finds only drawn rows. Offer your own search.', 'ভুলে যাওয়া যে Ctrl+F শুধু আঁকা সারিতেই খোঁজে। তাই নিজের একটি খোঁজার ঘর দিন।']],
            task: ['Draw 10,000 rows the simple way and measure the time in the Performance tab. Then draw a window and compare.', 'সোজাসুজি ১০,০০০ সারি এঁকে Performance-এ সময় মাপুন। তারপর windowing করে মিলিয়ে দেখুন।'], link: 'webperf',
            quiz: [{ q: ['Rows are 50 px high, scrollTop is 1000. First visible row, counting from 0?', 'সারি ৫০ px উঁচু, scrollTop 1000। 0 থেকে গুনলে প্রথম সারি কত?'], right: '20', wrong: ['50', '1000'], why: ['1000 / 50 = 20.', '১০০০ / ৫০ = ২০।'] },
                { q: ['Why a tall empty box?', 'লম্বা খালি বাক্সটি কেন?'], right: ['The scrollbar shows the true length', 'Scrollbar-এ আসল দৈর্ঘ্য বোঝা যায়'], wrong: [['It looks nice', 'দেখতে ভালো'], ['It saves memory', 'Memory বাঁচে']], why: ['Otherwise the list would seem to be 25 rows long.', 'না হলে মনে হতো তালিকায় মাত্র ২৫টি সারি।'] }] },
        { id: 'untrusted-text', title: ['Never trust text from people: XSS', 'মানুষের দেওয়া লেখায় ভরসা নয়: XSS'], min: 20,
            idea: [['If you put text from a person into the page as HTML, it can bring code with it. That code runs as your site and can read data or act for the user. This attack is called cross-site scripting, XSS.', 'কারও দেওয়া লেখা HTML হিসেবে পাতায় বসালে সঙ্গে কোডও ঢুকতে পারে। সেই কোড আপনার সাইটের নামে চলে, তথ্য পড়তে পারে, ব্যবহারকারীর হয়ে কাজও করতে পারে। এই হামলার নাম cross-site scripting বা XSS।'],
                ['textContent shows text as text. innerHTML turns it into HTML. React escapes values in { } for you, but dangerouslySetInnerHTML does not. If you really need formatted text, clean it with a trusted library such as DOMPurify.', 'textContent লেখাকে লেখা হিসেবেই দেখায়। innerHTML তাকে HTML বানিয়ে ফেলে। React { }-এর মান নিরাপদ করে দেয়, কিন্তু dangerouslySetInnerHTML করে না। সাজানো লেখা সত্যিই দরকার হলে DOMPurify-এর মতো ভরসার library দিয়ে পরিষ্কার করুন।']],
            example: { code: `const comment = '<img src=x onerror="alert(1)">';

box.innerHTML = comment;     // the code runs
box.textContent = comment;   // people see the text, nothing runs`, note: ['Try both lines on your own test page and watch the difference.', 'নিজের পরীক্ষার পাতায় দুটি লাইনই চালিয়ে তফাতটা দেখুন।'] },
            mistakes: [['Removing only <script>. There are many other ways, such as onerror.', 'শুধু <script> বাদ দেওয়া। onerror-এর মতো আরও অনেক পথ আছে।'], ['Trusting a link from a user. It may start with javascript:.', 'কারও দেওয়া link বিশ্বাস করা। সেটি javascript: দিয়ে শুরু হতে পারে।']],
            task: ['Search your project for innerHTML and dangerouslySetInnerHTML. For each one, write where the text comes from.', 'আপনার প্রজেক্টে innerHTML ও dangerouslySetInnerHTML খুঁজুন। প্রতিটির লেখা কোথা থেকে আসে, লিখুন।'], link: 'mdnjs',
            quiz: [{ q: ['Safe way to show a user name?', 'কারও নাম দেখানোর নিরাপদ উপায়?'], right: 'el.textContent = name', wrong: ['el.innerHTML = name', 'document.write(name)'], why: ['It is never read as HTML.', 'এটি কখনো HTML হিসেবে পড়া হয় না।'] },
                { q: ['In React, <p>{comment}</p> is', 'React-এ <p>{comment}</p>'], right: ['safe, React escapes the text', 'নিরাপদ, React লেখাটি নিরাপদ করে দেয়'], wrong: [['always dangerous', 'সবসময় বিপজ্জনক'], ['not allowed', 'লেখা যায় না']], why: ['Only dangerouslySetInnerHTML skips this.', 'শুধু dangerouslySetInnerHTML এই সুরক্ষা বাদ দেয়।'] }] }
    ],
    'git-portfolio': [
        { id: 'commits', title: ['Commits that tell a story', 'যে commit গল্প বলে'], min: 20,
            idea: [['A commit is a saved step of your work. Keep it small: one idea, one commit. Then you can find the step that broke something and undo only that.', 'Commit হলো কাজের একটি সেভ করা ধাপ। ছোট রাখুন: একটি বিষয়, একটি commit। তাহলে কোন ধাপে ভেঙেছে খুঁজে পাওয়া যায়, শুধু সেটি ফেরানোও যায়।'],
                ['Write the message as an order: "Fix price for zero items". If the reason is not clear, add a line that explains why. The code already shows what changed.', 'বার্তা লিখুন আদেশের মতো: "Fix price for zero items"। কারণ পরিষ্কার না হলে আরেক লাইনে কেন তা লিখুন। কী বদলেছে, তা কোডেই দেখা যায়।']],
            example: { code: `git status
git add src/price.js
git commit -m "Fix total when the cart is empty"
git log --oneline
# 3f1c2aa Fix total when the cart is empty
# 9b0d7e1 Add delete button to cart rows`, note: ['git add takes only the files of this one idea.', 'git add শুধু এই একটি বিষয়ের ফাইল নেয়।'] },
            mistakes: [['"update", "final", "final2" as messages.', 'বার্তায় “update”, “final”, “final2” লেখা।'], ['Committing .env or node_modules. Put them in .gitignore first.', '.env বা node_modules commit করা। আগে .gitignore-এ দিন।']],
            task: ['Look at your last ten commit messages. Rewrite three of them on paper so a stranger would understand.', 'আপনার শেষ দশটি commit-এর বার্তা দেখুন। তিনটি কাগজে এমনভাবে আবার লিখুন, যেন অচেনা কেউ বোঝে।'], link: 'gitgame',
            quiz: [{ q: ['Best commit message?', 'সবচেয়ে ভালো বার্তা কোনটি?'], right: 'Show an error when the phone number is short', wrong: ['update', 'fixed some things'], why: ['It says what the change does.', 'বদলটি কী করে, তা বলে দেয়।'] },
                { q: ['Where do you name files that Git must ignore?', 'Git যেসব ফাইল নেবে না, সেগুলো কোথায় লেখে?'], right: '.gitignore', wrong: ['README.md', 'package.json'], why: ['For example .env and node_modules.', 'যেমন .env ও node_modules।'] }] },
        { id: 'branches-pr', title: ['Branches and pull requests', 'Branch ও pull request'], min: 20,
            idea: [['A branch is your own line of work. main stays healthy while you try things. When you are done, you open a pull request: please look at this and merge it.', 'Branch হলো আপনার নিজের কাজের পথ। আপনি পরীক্ষা করেন, main ভালো থাকে। কাজ শেষ হলে pull request খোলেন: “দেখুন, ঠিক থাকলে merge করুন”।'],
                ['A good pull request is small and says what, why and how you tested it. For screens, add a picture. A review is about the code, not about you. Answer every comment.', 'ভালো pull request ছোট হয়। লেখা থাকে কী, কেন আর কীভাবে পরীক্ষা করেছেন। স্ক্রিনের কাজ হলে ছবি দিন। Review কোড নিয়ে, আপনাকে নিয়ে নয়। প্রতিটি মন্তব্যের উত্তর দিন।']],
            example: { code: `git switch -c fix-empty-cart
# work, commit
git push -u origin fix-empty-cart

Title: Fix total when the cart is empty
What:  total() returns 0 for an empty list
Why:   people saw "NaN taka"
Test:  new test, and tried by hand on a phone`, note: ['The reviewer can start without asking you anything.', 'Reviewer কিছু না জিজ্ঞেস করেই দেখা শুরু করতে পারেন।'] },
            mistakes: [['Working on main directly in a team.', 'দলের কাজে সরাসরি main-এ লেখা।'], ['A pull request with 60 files. Nobody reads it properly.', '৬০টি ফাইলের pull request। কেউ ঠিকমতো পড়ে না।']],
            task: ['Finish the first two parts of Learn Git Branching. Then open a pull request to your own project and review it yourself the next day.', 'Learn Git Branching-এর প্রথম দুই ভাগ শেষ করুন। তারপর নিজের প্রজেক্টে একটি pull request খুলে পরদিন নিজেই review করুন।'], link: 'gitgame',
            quiz: [{ q: ['Why work on a branch?', 'Branch-এ কাজ করবেন কেন?'], right: ['main stays working while you try', 'আপনি চেষ্টা করার সময়ও main ঠিক থাকে'], wrong: [['It is faster to type', 'টাইপ কম লাগে'], ['Git does not allow commits on main', 'main-এ commit করা যায় না']], why: ['Unfinished work does not reach others.', 'অসমাপ্ত কাজ অন্যদের কাছে যায় না।'] },
                { q: ['What should the description say?', 'বিবরণে কী থাকবে?'], right: ['What, why and how it was tested', 'কী, কেন আর কীভাবে পরীক্ষা হয়েছে'], wrong: [['Only "please merge"', 'শুধু “merge করুন”'], ['Your CV', 'আপনার CV']], why: ['It saves the reviewer time.', 'এতে reviewer-এর সময় বাঁচে।'] }] },
        { id: 'readme-portfolio', title: ['README and a portfolio that gets read', 'README আর পড়ার মতো portfolio'], min: 25,
            idea: [['Someone who hires often has only a minute or two for your project. The README must say at once: what it is, a link to the live page, a picture, and how to run it. Then what was hard and what you would improve.', 'যিনি চাকরি দেবেন, আপনার প্রজেক্ট দেখার জন্য প্রায়ই তাঁর হাতে এক-দুই মিনিট থাকে। README-তে শুরুতেই থাকবে: এটি কী, চালু পাতার link, একটি ছবি, আর চালানোর নিয়ম। তারপর কী কঠিন ছিল, কী আরও ভালো করতেন।'],
                ['Three finished projects beat ten started ones. Choose problems you know, for example your college, your family shop or your area. You can then explain every choice in an interview.', 'শুরু করা দশটি প্রজেক্টের চেয়ে শেষ করা তিনটি ভালো। চেনা সমস্যা বেছে নিন: কলেজ, বাড়ির দোকান বা আপনার এলাকা। তাহলে ইন্টারভিউতে প্রতিটি সিদ্ধান্ত বুঝিয়ে বলতে পারবেন।']],
            example: { code: `# Clinic queue
Patients see their place in the queue on their phone.
Live: https://queue.example   (picture below)

Run it: npm install, then npm run dev
Hard part: two people pressing "Next" at the same time
Next: SMS for people without a smartphone`, note: ['Honest limits make you look more experienced, not less.', 'সীমাবদ্ধতা খোলাখুলি বললে আপনাকে বেশি অভিজ্ঞই মনে হয়।'] },
            mistakes: [['A tutorial project without any change of your own.', 'Tutorial-এর প্রজেক্ট হুবহু রেখে দেওয়া।'], ['A dead live link. Test it every month.', 'Live link কাজ না করা। প্রতি মাসে দেখে নিন।']],
            task: ['Give your README to a friend with a stopwatch. After 30 seconds, ask what the project does and who it is for.', 'বন্ধুকে README দিয়ে ৩০ সেকেন্ড সময় দিন। তারপর জিজ্ঞেস করুন প্রজেক্টটি কী করে, কার জন্য।'], link: 'roadmap',
            quiz: [{ q: ['What comes first in a README?', 'README-র শুরুতে কী থাকবে?'], right: ['What the project does', 'প্রজেক্টটি কী করে'], wrong: [['The licence', 'Licence'], ['A list of all packages', 'সব package-এর তালিকা']], why: ['Readers decide in seconds whether to go on.', 'পাঠক কয়েক সেকেন্ডেই ঠিক করেন পড়বেন কি না।'] },
                { q: ['Which portfolio is stronger?', 'কোন portfolio বেশি ভালো?'], right: ['Three finished projects you can explain', 'তিনটি শেষ করা প্রজেক্ট, যা বুঝিয়ে বলতে পারেন'], wrong: [['Ten copied tutorials', 'দশটি নকল করা tutorial'], ['Twenty empty repositories', 'বিশটি খালি repository']], why: ['Interviews are about your decisions.', 'ইন্টারভিউতে আপনার সিদ্ধান্ত নিয়েই কথা হয়।'] }] }
    ]
});
