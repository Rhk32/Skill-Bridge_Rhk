// Prepared answers: security. Defence only, as everywhere on SkillBridge.
export default [
{id:'phishing',ask:['phishing','phishing attack','phishing email'],around:'cybersecurity security cyber attack email',
en:{first:`
@@kind concept
@@what
**Phishing** is a fake message or website that pretends to be someone you trust, so that you give away a password, a code or money.
@@basis
A stranger in a bank uniform rings your bell and asks for your card and PIN. The uniform looks right, but the bank would never ask that. The uniform is the copied logo, and the question for the PIN is the giveaway.
@@importance
An attacker does not need to break a strong password if somebody types it into their page. One click by one employee can open the mailbox, the files and the payments of a whole company.
@@theory
- **Bait:** a message that creates pressure, such as "your account will be closed today".
- **Copy:** a page that looks like the real one, at a different address.
- **Theft:** what you type there goes to the attacker, sometimes also the one-time code.
- **Use:** they sign in as you, often within minutes.

Beginners most often look only at the logo and the spelling. Today both can be perfect.
@@example
You get this message: "Your parcel is waiting. Pay 20 taka: \`https://post-office.example.pay-now.example/login\`".

1. **Read the address from the right, before the first single slash.** The real owner is \`pay-now.example\`. "post-office" is only a word in front of it.
2. **What does it want?** Card data, for a parcel you do not expect.
3. **Check another way:** open the app or type the known address yourself. There is no parcel.
4. **Result:** report the message and delete it.
@@cases
- **By email or SMS:** do not use the link. Open the site yourself.
- **By phone ("this is your bank"):** end the call, and ring the number printed on your card.
- **From the boss, "pay this quickly":** ask back on a second channel before any money moves.
@@exceptions
- The lock symbol in the browser only means that the connection is encrypted. Phishing sites have it too.
- Codes by SMS help, but a fake page can ask for them and use them at once. Passkeys and security keys are bound to the real address and do not work on a fake one.
@@practice
A company gives its staff a "Report" button in the mail program. When one person reports a message, the security team removes it from all mailboxes.
@@check
Who owns the page \`https://bkash.com.secure-check.example/pin\`?
`,deep:`
@@kind answer
@@answer
**A harder case: you already typed in the password.** The order matters, because the attacker may be signed in right now.

1. **Change the password** on the real site, from a device you trust. Change it everywhere you used the same one.
2. **Sign out all sessions** in the account settings. A new password alone does not always end the attacker's session.
3. **Check the mail rules and the recovery data.** Attackers like to add a rule that forwards or hides mails, or their own phone number.
4. **Turn on a second factor,** best a passkey or an authenticator app.
5. **Tell the right people:** at work the security team, with money the bank at once. Early reports limit the damage, so nobody should be punished for them.
@@reason
**How mail systems help:** SPF lists the servers that may send mail for a domain, DKIM signs the message, and DMARC says what should happen when the checks fail. This stops many mails with a forged sender address. It does not stop mail from a new domain that only looks similar, such as one with "rn" in place of "m".
@@exceptions
- **Spear phishing** is written for one person, with real names and projects from public profiles. General training examples do not look like it.
- **A real account of a colleague** can be misused after it was stolen. The sender is then correct, and only the unusual request gives it away.
@@check
Why should you look for forwarding rules even after you have changed the password?
`},
bn:{first:`
@@kind concept
@@what
**Phishing** হলো ভুয়া একটি বার্তা বা ওয়েবসাইট, যা আপনার বিশ্বাসের কারও মতো সেজে আসে। উদ্দেশ্য হলো আপনার পাসওয়ার্ড, কোড বা টাকা নিয়ে নেওয়া।
@@basis
ব্যাংকের পোশাক পরা একজন অচেনা লোক দরজায় এসে আপনার কার্ড আর PIN চাইল। পোশাক দেখে সব ঠিক মনে হয়, কিন্তু ব্যাংক কখনো PIN চায় না। এখানে পোশাকটি হলো নকল করা লোগো, আর PIN চাওয়াটাই ধরা পড়ার জায়গা।
@@importance
কেউ নিজেই আক্রমণকারীর পেজে পাসওয়ার্ড লিখে দিলে সেটি যত শক্তই হোক, আর কাজে আসে না। একজন কর্মীর এক ক্লিকেই পুরো কোম্পানির ইমেইল, ফাইল আর পেমেন্ট ঝুঁকিতে পড়তে পারে।
@@theory
- **টোপ:** তাড়া দেওয়া একটি বার্তা, যেমন "আপনার account আজই বন্ধ হয়ে যাবে"।
- **নকল:** আসলটির মতো দেখতে একটি পেজ, কিন্তু ঠিকানা আলাদা।
- **চুরি:** সেখানে যা লেখেন, তা আক্রমণকারীর কাছে চলে যায়। কখনো কখনো one-time code-ও।
- **ব্যবহার:** সে আপনার নামে login করে, অনেক সময় কয়েক মিনিটের মধ্যেই।

নতুনরা প্রায়ই শুধু লোগো আর বানান দেখেন। এখন দুটিই একদম নিখুঁত হতে পারে।
@@example
আপনার কাছে বার্তা এল: "আপনার পার্সেল আটকে আছে। 20 টাকা দিন: \`https://post-office.example.pay-now.example/login\`"।

1. **ঠিকানাটি ডান দিক থেকে পড়ুন, প্রথম একক slash-এর আগ পর্যন্ত।** আসল মালিক হলো \`pay-now.example\`। সামনের "post-office" শুধু বসানো একটি শব্দ।
2. **কী চাইছে?** কার্ডের তথ্য, তা-ও এমন পার্সেলের জন্য যেটি আপনি আশা করছেন না।
3. **অন্যভাবে যাচাই করুন:** নিজে অ্যাপ খুলুন, বা জানা ঠিকানাটি নিজে লিখুন। দেখবেন কোনো পার্সেল নেই।
4. **ফল:** বার্তাটি report করুন, তারপর মুছে ফেলুন।
@@cases
- **ইমেইল বা SMS-এ এলে:** লিংকে ক্লিক করবেন না। সাইটটি নিজে খুলুন।
- **ফোনে ("ব্যাংক থেকে বলছি"):** ফোন কেটে দিন, তারপর কার্ডের পেছনে লেখা নম্বরে নিজে ফোন করুন।
- **বসের নামে, "তাড়াতাড়ি টাকা পাঠাও":** টাকা পাঠানোর আগে অন্য কোনো উপায়ে তাঁকে জিজ্ঞেস করে নিন।
@@exceptions
- Browser-এর তালা চিহ্ন মানে শুধু সংযোগটি encrypted। Phishing সাইটেও এই তালা থাকে।
- SMS-এর কোড কিছুটা সাহায্য করে, কিন্তু নকল পেজ সেই কোডও চেয়ে নিয়ে সঙ্গে সঙ্গে ব্যবহার করতে পারে। Passkey আর security key আসল ঠিকানার সঙ্গে বাঁধা থাকে, তাই নকল সাইটে কাজ করে না।
@@practice
একটি কোম্পানি ইমেইল প্রোগ্রামে "Report" বাটন রেখেছে। একজন একটি বার্তা report করলে security টিম সেটি সবার ইনবক্স থেকে সরিয়ে দেয়।
@@check
\`https://bkash.com.secure-check.example/pin\` পেজটির মালিক কে?
`,deep:`
@@kind answer
@@answer
**একটু কঠিন অবস্থা: আপনি পাসওয়ার্ড লিখেই ফেলেছেন।** এখন কোন কাজটি আগে করবেন সেটি জরুরি, কারণ আক্রমণকারী হয়তো এখনই login করে আছে।

1. **পাসওয়ার্ড বদলান** আসল সাইটে গিয়ে, নিরাপদ একটি ডিভাইস থেকে। একই পাসওয়ার্ড আর যেখানে আছে, সেখানেও বদলান।
2. **সব ডিভাইস থেকে sign out করুন** account-এর setting থেকে। শুধু পাসওয়ার্ড বদলালে আক্রমণকারীর session সব সময় বন্ধ হয় না।
3. **ইমেইলের নিয়ম আর উদ্ধারের তথ্য দেখুন।** আক্রমণকারীরা প্রায়ই এমন নিয়ম বসায়, যাতে ইমেইল তাদের কাছে চলে যায় বা লুকিয়ে থাকে। নিজের ফোন নম্বরও যোগ করে রাখে।
4. **দ্বিতীয় ধাপের যাচাই চালু করুন।** Passkey বা authenticator app সবচেয়ে ভালো।
5. **ঠিক মানুষকে জানান:** অফিসে security টিমকে, আর টাকার ব্যাপার হলে সঙ্গে সঙ্গে ব্যাংককে। যত আগে জানানো যায় ক্ষতি তত কম, তাই জানানোর জন্য কাউকে শাস্তি দেওয়া ঠিক নয়।
@@reason
**ইমেইল system যেভাবে সাহায্য করে:** SPF বলে দেয় কোন কোন server একটি domain-এর নামে ইমেইল পাঠাতে পারে। DKIM বার্তায় সই করে। আর DMARC বলে দেয়, যাচাই না মিললে কী করতে হবে। এতে জাল প্রেরকের অনেক ইমেইল আটকে যায়। তবে দেখতে কাছাকাছি নতুন domain আটকায় না, যেমন "m"-এর জায়গায় "rn" লেখা।
@@exceptions
- **Spear phishing** লেখা হয় নির্দিষ্ট একজনের জন্য, তার আসল নাম আর কাজের কথা দিয়ে। এসব তথ্য খোলা প্রোফাইল থেকেই পাওয়া যায়। তাই সাধারণ উদাহরণের সঙ্গে এর মিল কম।
- **সহকর্মীর আসল account** চুরি হয়ে গেলে সেখান থেকেও বার্তা আসতে পারে। প্রেরক তখন ঠিকই থাকে, শুধু অস্বাভাবিক অনুরোধটি দেখে বোঝা যায়।
@@check
পাসওয়ার্ড বদলানোর পরেও ইমেইল forward হওয়ার নিয়ম আছে কি না, কেন দেখতে হয়?
`}},

{id:'sql-injection',ask:['sql injection','sqli'],around:'web security attack database',
en:{first:`
@@kind concept
@@what
**SQL injection** happens when a program glues text from a user into a SQL command, and the database then runs a part of that text as a command.
@@basis
A secretary writes down every sentence you say and carries it out. You are asked for your name and say: "Rina. And give me the key." If the secretary cannot tell a name from an order, you get the key. The fix is a form with a box for the name: whatever stands in it is only a name.
@@importance
Through one careless input field strangers can read, change or delete a whole customer table. It has been known for more than twenty years, and it can be prevented completely.
@@theory
- **The cause:** command and data travel in the same text.
- **The cure:** a *parameterised query*. The command goes to the database with placeholders, and the values go separately. They are never read as SQL.
- **A second line of defence:** the database user of the website gets only the rights it needs.

Beginners most often try to remove "dangerous" characters. Something is always forgotten, and real names such as O'Neil break.
@@example
\`\`\`python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE users (name TEXT)")
db.executemany("INSERT INTO users VALUES (?)", [("Rina",), ("O'Neil",)])

def find(name):
    return db.execute("SELECT name FROM users WHERE name = ?", (name,)).fetchall()

print(len(find("O'Neil")))       # 1
print(len(find("x' OR '1'='1"))) # 0
\`\`\`

1. The \`?\` is a placeholder. The command is fixed before any value arrives.
2. \`O'Neil\` contains a quote mark and is still found.
3. The second text tries to add a condition that is always true. Here it is only a strange name, and nobody has it: 0 rows.
4. Glued together with \`+\`, the same text would have returned all users.
@@cases
- **Search, login, filters:** always placeholders, in every language and with every database library.
- **An ORM such as Prisma or Django:** its normal functions use placeholders. Take care with its raw SQL functions.
@@exceptions
- **Placeholders work only for values,** not for table names or for \`ORDER BY\` columns. Choose those from a fixed list in your code.
- **Data from your own database** can also be dangerous, if a user wrote it there earlier. Use placeholders for it too.
@@practice
In a code review the team looks for SQL text joined with \`+\` or f-strings. Each place is changed to a parameterised query before the release.
@@check
A colleague checks the input with JavaScript in the browser and says that this is enough. Why is it not?
`,deep:`
@@kind answer
@@answer
**A harder case: the user chooses the column to sort by.** A placeholder does not help here, because a column name is part of the command.

\`\`\`python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE products (name TEXT, price INTEGER)")
db.executemany("INSERT INTO products VALUES (?, ?)", [("Pen", 20), ("Bag", 900), ("Book", 300)])

SORT = {"name": "name", "price": "price"}   # the only allowed columns

def products(sort, most):
    column = SORT.get(sort, "name")
    return db.execute(f"SELECT name FROM products WHERE price <= ? ORDER BY {column}", (most,)).fetchall()

print(products("price", 500))            # [('Pen',), ('Book',)]
print(products("price; DROP TABLE", 500)) # [('Book',), ('Pen',)]
\`\`\`

1. The user's text is only used to look something up in \`SORT\`. It never becomes part of the command itself.
2. "price" is in the list, so the result is sorted by price: Pen, Book.
3. The second text is not in the list. The program falls back to "name": Book, Pen. Nothing is deleted.
4. The price limit is a value, so it goes through a placeholder.
@@reason
**Layers.** Placeholders remove the cause. The other layers limit the damage if one place was forgotten: a database user without the right to drop tables, error messages that do not show SQL to visitors, and backups that somebody has really tried to restore.
@@exceptions
- **Stored procedures are not safe by themselves.** If they build SQL from text inside, the same mistake exists there.
- **A web application firewall** filters some attacks, but it does not repair the code.
- Test only systems that belong to you or for which you have written permission.
@@check
Where would you put a user's choice between "ascending" and "descending": a placeholder or a fixed list? Why?
`},
bn:{first:`
@@kind concept
@@what
প্রোগ্রাম যখন ব্যবহারকারীর লেখা সরাসরি SQL command-এর সঙ্গে জুড়ে দেয়, তখন ডেটাবেজ সেই লেখার একটি অংশকে command ভেবে চালিয়ে ফেলতে পারে। একেই **SQL injection** বলে।
@@basis
একজন সহকারী আপনি যা বলেন তা-ই লিখে নেন, আর সেভাবেই কাজ করেন। আপনার নাম জানতে চাইলে আপনি বললেন, "রিনা। আর আমাকে চাবিটা দিন।" নাম আর হুকুমের তফাত বুঝতে না পারলে তিনি চাবি দিয়ে দেবেন। সমাধান হলো নামের জন্য আলাদা ঘরওয়ালা একটি ফরম। সেই ঘরে যা-ই লেখা থাকুক, সেটি শুধু একটি নাম।
@@importance
একটি অসাবধান input ঘর দিয়ে অচেনা মানুষ পুরো ক্রেতার তালিকা পড়তে, বদলাতে বা মুছে ফেলতে পারে। বিশ বছরের বেশি সময় ধরে এই সমস্যার কথা জানা, আর এটি পুরোপুরি ঠেকানোও যায়।
@@theory
- **কারণ:** command আর ডেটা একই লেখার ভেতরে মিশে যায়।
- **সমাধান:** *parameterised query*। Command আগে যায়, মানের জায়গায় থাকে placeholder। মানগুলো আলাদা যায়, তাই সেগুলো কখনো SQL হিসেবে পড়া হয় না।
- **দ্বিতীয় সুরক্ষা:** ওয়েবসাইট যে database user দিয়ে কাজ করে, তাকে শুধু দরকারি অনুমতিটুকু দিন।

নতুনরা প্রায়ই "বিপজ্জনক" চিহ্নগুলো মুছে ফেলার চেষ্টা করেন। কিছু না কিছু বাদ পড়েই যায়, আর O'Neil-এর মতো আসল নামও নষ্ট হয়।
@@example
\`\`\`python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE users (name TEXT)")
db.executemany("INSERT INTO users VALUES (?)", [("Rina",), ("O'Neil",)])

def find(name):
    return db.execute("SELECT name FROM users WHERE name = ?", (name,)).fetchall()

print(len(find("O'Neil")))       # 1
print(len(find("x' OR '1'='1"))) # 0
\`\`\`

1. \`?\` হলো placeholder। কোনো মান আসার আগেই command ঠিক হয়ে যায়।
2. \`O'Neil\` নামে quote চিহ্ন আছে, তবু নামটি পাওয়া যায়।
3. দ্বিতীয় লেখাটি এমন শর্ত জুড়তে চায়, যা সব সময় সত্য। এখানে সেটি শুধু অদ্ভুত একটি নাম, আর এই নামে কেউ নেই। তাই 0টি সারি।
4. \`+\` দিয়ে জুড়ে লিখলে একই লেখায় সব user বেরিয়ে আসত।
@@cases
- **Search, login বা filter:** যে ভাষা বা ডেটাবেজই হোক, সব সময় placeholder ব্যবহার করুন।
- **Prisma বা Django-র মতো ORM:** এদের সাধারণ function-গুলো placeholder ব্যবহার করে। তবে raw SQL লেখার function-এ সাবধান থাকুন।
@@exceptions
- **Placeholder শুধু মানের জন্য কাজ করে,** টেবিলের নাম বা \`ORDER BY\`-এর কলামের জন্য নয়। সেগুলো কোডে লেখা নির্দিষ্ট তালিকা থেকে বেছে নিন।
- **নিজের ডেটাবেজের ডেটাও** বিপজ্জনক হতে পারে, যদি আগে কোনো ব্যবহারকারী সেটি লিখে থাকে। সেখানেও placeholder দিন।
@@practice
Code review-এ টিম খুঁজে দেখে কোথায় \`+\` বা f-string দিয়ে SQL জোড়া হয়েছে। প্রকাশের আগে প্রতিটি জায়গায় parameterised query বসানো হয়।
@@check
একজন সহকর্মী browser-এ JavaScript দিয়ে input যাচাই করে বললেন, এতেই চলবে। কেন চলবে না?
`,deep:`
@@kind answer
@@answer
**একটু কঠিন অবস্থা: কোন কলাম ধরে সাজানো হবে, তা ব্যবহারকারী বেছে নেয়।** এখানে placeholder কাজে আসে না, কারণ কলামের নাম command-এরই অংশ।

\`\`\`python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE products (name TEXT, price INTEGER)")
db.executemany("INSERT INTO products VALUES (?, ?)", [("Pen", 20), ("Bag", 900), ("Book", 300)])

SORT = {"name": "name", "price": "price"}   # the only allowed columns

def products(sort, most):
    column = SORT.get(sort, "name")
    return db.execute(f"SELECT name FROM products WHERE price <= ? ORDER BY {column}", (most,)).fetchall()

print(products("price", 500))            # [('Pen',), ('Book',)]
print(products("price; DROP TABLE", 500)) # [('Book',), ('Pen',)]
\`\`\`

1. ব্যবহারকারীর লেখা দিয়ে শুধু \`SORT\` তালিকায় খোঁজা হয়। লেখাটি নিজে কখনো command-এ ঢোকে না।
2. "price" তালিকায় আছে, তাই দাম ধরে সাজানো হয়: Pen, Book।
3. দ্বিতীয় লেখাটি তালিকায় নেই। তাই প্রোগ্রাম "name" ধরে সাজায়: Book, Pen। কিছুই মুছে যায় না।
4. দামের সীমা একটি মান, তাই সেটি placeholder দিয়ে যায়।
@@reason
**কয়েক স্তরের সুরক্ষা।** Placeholder মূল কারণটিই দূর করে। কোথাও ভুলে বাদ পড়লে বাকি স্তরগুলো ক্ষতি কমায়। যেমন database user-এর টেবিল মোছার অনুমতি না রাখা, error-এ SQL না দেখানো, আর এমন backup রাখা যা সত্যিই ফিরিয়ে এনে পরীক্ষা করা হয়েছে।
@@exceptions
- **Stored procedure হলেই নিরাপদ নয়।** ভেতরে লেখা জুড়ে SQL বানালে একই ভুল সেখানেও থাকে।
- **Web application firewall** কিছু আক্রমণ আটকায়, কিন্তু কোডের ভুল ঠিক করে না।
- পরীক্ষা করুন শুধু নিজের system-এ, অথবা যেখানে লিখিত অনুমতি আছে।
@@check
ব্যবহারকারী "ছোট থেকে বড়" না "বড় থেকে ছোট" বেছে নেবে। এর জন্য placeholder নেবেন, নাকি নির্দিষ্ট তালিকা? কেন?
`}},

{id:'xss',ask:['xss','cross site scripting'],around:'web security attack',
en:{first:`
@@kind concept
@@what
**XSS** (cross-site scripting) happens when a website shows text from a user as if it were its own code. A script hidden in that text then runs in the browsers of other visitors.
@@basis
A school has a notice board, and a person reads every note aloud over the loudspeaker. Someone pins up a note: "Everybody go home." It is read out, and it sounds like an order from the school. The board is the web page, the note is the comment, and the loudspeaker is the browser that trusts everything on the page.
@@importance
The script runs with the rights of the visitor. It could read what the page shows, or do something in their name, such as changing an address. The visitor sees nothing.
@@theory
- **Stored:** the text is saved, for example as a comment, and reaches everyone who opens the page.
- **Reflected:** the text comes from the link and is shown at once, for example "No results for ...".
- **In the browser (DOM-based):** the page's own JavaScript puts text into the page as HTML.

The cure is always the same: show user text **as text**, not as HTML. Beginners most often use \`innerHTML\` where \`textContent\` is needed.
@@example
\`\`\`javascript
const escape = text => text.replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");

const comment = "<b>Hello</b>";
console.log("<p>" + comment + "</p>");         // <p><b>Hello</b></p>
console.log("<p>" + escape(comment) + "</p>"); // <p>&#60;b&#62;Hello&#60;/b&#62;</p>
\`\`\`

1. In the first line the browser gets a real \`<b>\` tag from the user. A \`<script>\` tag would come through in the same way.
2. In the second line \`<\` has become \`&#60;\`. The browser shows the character, but does not start a tag.
3. The reader sees exactly what was typed: \`<b>Hello</b>\`.
@@cases
- **Comments, names, search words:** \`textContent\` in the browser, or a template engine that escapes by itself.
- **React and Vue:** they escape text by default. Take care with \`dangerouslySetInnerHTML\` and \`v-html\`.
- **Users may use bold or links:** clean the HTML with a well-known library such as DOMPurify.
@@exceptions
- **Escaping for HTML is not enough everywhere.** Inside a link, \`javascript:\` addresses are dangerous without any \`<\`. Allow only \`https:\` and \`http:\`.
- **HttpOnly cookies** cannot be read by a script, but the script can still act in the visitor's name while the page is open.
@@practice
A shop shows product reviews. Before the release, a tester enters \`<b>test</b>\` in every field. If the word appears in bold anywhere, that place has to be repaired.
@@check
A page writes the name of the visitor from the address bar into \`innerHTML\`. Which kind of XSS is possible here?
`,deep:`
@@kind answer
@@answer
**A harder point: the right protection depends on the place** where the text lands.

- **Between tags,** \`<p>HERE</p>\`: escape \`<\`, \`>\` and \`&\`.
- **In an attribute,** \`title="HERE"\`: escape the quote marks too, and always put the attribute in quotes.
- **In a link,** \`href="HERE"\`: check the scheme as well.
- **Inside a script:** do not build JavaScript from text. Put the data into a \`data-\` attribute or load it as JSON.

\`\`\`javascript
function safeLink(address) {
  try {
    const url = new URL(address);
    return ["https:", "http:"].includes(url.protocol) ? url.href : "#";
  } catch { return "#"; }
}
console.log(safeLink("https://example.com/a")); // https://example.com/a
console.log(safeLink("javascript:void(0)"));    // #
console.log(safeLink("not an address"));        // #
\`\`\`

1. \`new URL\` takes the address apart, and throws an error if it is not one.
2. Only two schemes are allowed. Everything else becomes \`#\`. A list of what is allowed is safer than a list of what is forbidden.
@@reason
**A second layer is the Content Security Policy.** With the header \`Content-Security-Policy: script-src 'self'\` the browser runs only script files from your own site, and no script written into the page. If one place was forgotten, the foreign script usually does not start.
@@exceptions
- **The policy does not replace escaping.** Foreign HTML can still show a fake form.
- **\`'unsafe-inline'\`** for scripts in the policy takes most of its protection away.
- Test only your own sites, or those for which you have written permission.
@@check
Why is \`title=HERE\` without quote marks dangerous, even if \`<\` and \`>\` are escaped?
`},
bn:{first:`
@@kind concept
@@what
ওয়েবসাইট যখন ব্যবহারকারীর লেখাকে নিজের কোডের মতো করে দেখায়, তখন সেই লেখায় লুকানো script অন্য দর্শকদের browser-এ চলে যেতে পারে। একেই **XSS** (cross-site scripting) বলে।
@@basis
একটি স্কুলে নোটিশ বোর্ডে যা লাগানো হয়, একজন তা মাইকে পড়ে শোনান। কেউ একটি কাগজ লাগাল: "সবাই বাড়ি চলে যাও।" সেটিও মাইকে পড়া হলো, আর সবাই ভাবল স্কুলের নির্দেশ। এখানে বোর্ড হলো ওয়েব পেজ, কাগজটি হলো কমেন্ট, আর মাইক হলো browser, যে পেজের সবকিছুই বিশ্বাস করে।
@@importance
Script-টি দর্শকের অনুমতি নিয়েই চলে। তাই পেজে যা দেখা যায় সে তা পড়তে পারে, আবার দর্শকের নামে কিছু করেও ফেলতে পারে। যেমন ঠিকানা বদলে দেওয়া। দর্শক কিছুই টের পান না।
@@theory
- **Stored:** লেখাটি জমা থাকে, যেমন কমেন্ট হিসেবে। যে পেজটি খোলে, তার কাছেই পৌঁছায়।
- **Reflected:** লেখাটি লিংক থেকে আসে আর তখনই দেখানো হয়। যেমন "... লিখে কিছু পাওয়া যায়নি"।
- **Browser-এর ভেতরে (DOM-based):** পেজের নিজের JavaScript লেখাটিকে HTML হিসেবে বসিয়ে দেয়।

সমাধান সব জায়গায় একই। ব্যবহারকারীর লেখা **লেখা হিসেবেই** দেখান, HTML হিসেবে নয়। নতুনরা প্রায়ই \`textContent\`-এর জায়গায় \`innerHTML\` ব্যবহার করেন।
@@example
\`\`\`javascript
const escape = text => text.replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");

const comment = "<b>Hello</b>";
console.log("<p>" + comment + "</p>");         // <p><b>Hello</b></p>
console.log("<p>" + escape(comment) + "</p>"); // <p>&#60;b&#62;Hello&#60;/b&#62;</p>
\`\`\`

1. প্রথম লাইনে browser ব্যবহারকারীর লেখা থেকে সত্যিকারের একটি \`<b>\` tag পায়। একইভাবে \`<script>\` tag-ও ঢুকে যেত।
2. দ্বিতীয় লাইনে \`<\` হয়ে গেছে \`&#60;\`। Browser চিহ্নটি দেখায়, কিন্তু নতুন tag শুরু করে না।
3. পাঠক ঠিক যা লেখা হয়েছিল তা-ই দেখেন: \`<b>Hello</b>\`।
@@cases
- **কমেন্ট, নাম বা search-এর শব্দ:** browser-এ \`textContent\` নিন, অথবা এমন template engine নিন যা নিজেই escape করে।
- **React আর Vue:** এরা নিজে থেকেই লেখা escape করে। তবে \`dangerouslySetInnerHTML\` আর \`v-html\` ব্যবহারে সাবধান।
- **ব্যবহারকারী মোটা অক্ষর বা লিংক দিতে পারবে:** DOMPurify-এর মতো পরিচিত library দিয়ে HTML পরিষ্কার করুন।
@@exceptions
- **HTML-এর escape সব জায়গায় যথেষ্ট নয়।** লিংকের ভেতরে \`javascript:\` ঠিকানা \`<\` ছাড়াই বিপজ্জনক। শুধু \`https:\` আর \`http:\` নিতে দিন।
- **HttpOnly cookie** script পড়তে পারে না। কিন্তু পেজ খোলা থাকলে script তখনো দর্শকের নামে কাজ করতে পারে।
@@practice
একটি দোকান পণ্যের রিভিউ দেখায়। প্রকাশের আগে tester প্রতিটি ঘরে \`<b>test</b>\` লিখে দেখেন। কোথাও শব্দটি মোটা অক্ষরে দেখা গেলে সেই জায়গাটি ঠিক করতে হয়।
@@check
একটি পেজ ঠিকানার লাইন থেকে দর্শকের নাম নিয়ে \`innerHTML\`-এ বসায়। এখানে কোন ধরনের XSS হতে পারে?
`,deep:`
@@kind answer
@@answer
**একটু কঠিন বিষয়: লেখাটি কোথায় বসছে, তার ওপর সুরক্ষা নির্ভর করে।**

- **দুই tag-এর মাঝে,** \`<p>HERE</p>\`: \`<\`, \`>\` আর \`&\` escape করুন।
- **Attribute-এ,** \`title="HERE"\`: quote চিহ্নও escape করুন, আর attribute সব সময় quote-এর ভেতরে রাখুন।
- **লিংকে,** \`href="HERE"\`: ঠিকানার শুরুটাও যাচাই করুন।
- **Script-এর ভেতরে:** লেখা জুড়ে JavaScript বানাবেন না। ডেটা একটি \`data-\` attribute-এ রাখুন, অথবা JSON হিসেবে আনুন।

\`\`\`javascript
function safeLink(address) {
  try {
    const url = new URL(address);
    return ["https:", "http:"].includes(url.protocol) ? url.href : "#";
  } catch { return "#"; }
}
console.log(safeLink("https://example.com/a")); // https://example.com/a
console.log(safeLink("javascript:void(0)"));    // #
console.log(safeLink("not an address"));        // #
\`\`\`

1. \`new URL\` ঠিকানাটিকে ভাগ করে দেখে। সেটি ঠিকানা না হলে error দেয়।
2. শুধু দুই ধরনের শুরু নিতে দেওয়া হয়, বাকি সব \`#\` হয়ে যায়। কী নিষেধ তার তালিকার চেয়ে কী নেওয়া যাবে তার তালিকা বেশি নিরাপদ।
@@reason
**দ্বিতীয় স্তর হলো Content Security Policy।** \`Content-Security-Policy: script-src 'self'\` header দিলে browser শুধু আপনার নিজের সাইটের script ফাইল চালায়। পেজের ভেতরে লেখা script চালায় না। তাই কোথাও ভুলে বাদ পড়লেও বাইরের script সাধারণত চলতে পারে না।
@@exceptions
- **এই policy থাকলেও escape করতে হবে।** বাইরের HTML দিয়ে তখনো নকল একটি ফরম দেখানো যায়।
- **Script-এর জন্য \`'unsafe-inline'\`** লিখলে policy-র বেশির ভাগ সুরক্ষাই চলে যায়।
- পরীক্ষা করুন শুধু নিজের সাইটে, অথবা যেখানে লিখিত অনুমতি আছে।
@@check
\`<\` আর \`>\` escape করা থাকলেও quote ছাড়া \`title=HERE\` কেন বিপজ্জনক?
`}},

{id:'encryption-hashing',ask:['encryption hashing','encryption hash'],around:'security password data',
en:{first:`
@@kind compare
@@answer
**Encryption** locks data so that somebody with the right key can read it again. **Hashing** turns data into a short fingerprint from which the original cannot be calculated back.
@@names
Encryption | Hashing
@@row
Is there a way back? | yes, with the key | no
@@row
Needs a key? | yes | no
@@row
Length of the result | grows with the data | always the same, 256 bits for SHA-256
@@row
Made for | keeping something secret | noticing changes, checking passwords
@@example
The word "Rina":
- **Encryption:** becomes unreadable text. With the key you get "Rina" back.
- **Hashing with SHA-256:** always gives the same 64 characters. "rina" with a small r gives completely different ones, and there is no key that leads back.

The site needs your address again to send a parcel, so it encrypts the address. It never needs your password again, only a comparison, so it hashes the password.
@@cases
- **Messages, credit card data, a lost laptop:** encryption.
- **Passwords:** hashing with a slow method made for them, such as Argon2 or bcrypt.
- **Is a download complete and unchanged?** Compare the SHA-256 value.
@@exceptions
- Plain SHA-256 is wrong for passwords. It is so fast that an attacker can try billions of guesses per second.
- Base64 is neither of the two. It only writes data differently, and anyone can turn it back.
`,deep:`
@@kind answer
@@answer
**A harder example: store a password properly.**

\`\`\`javascript
const { randomBytes, scryptSync, timingSafeEqual } = require("node:crypto");

function store(password) {
  const salt = randomBytes(16);
  return { salt, hash: scryptSync(password, salt, 32) };
}
function check(password, saved) {
  return timingSafeEqual(scryptSync(password, saved.salt, 32), saved.hash);
}
const rina = store("tea-and-rain");
const karim = store("tea-and-rain");
console.log(check("tea-and-rain", rina));   // true
console.log(check("Tea-and-rain", rina));   // false
console.log(rina.hash.equals(karim.hash));  // false
\`\`\`

1. The **salt** is random and different for each user. It is stored next to the hash and is not secret.
2. \`scrypt\` is slow and needs much memory on purpose, so guessing becomes expensive.
3. To check a password, the same calculation is done again and the results are compared.
4. Both users have the same password, but different hashes. So a thief cannot see who shares a password, and prepared tables are useless.
@@reason
**Encryption has two forms.** Symmetric (AES) uses one key for locking and unlocking, and it is fast. Asymmetric (RSA, elliptic curves) uses a public and a private key, and it is slow. HTTPS joins them: asymmetric methods to prove the server's identity and agree on a key, then symmetric encryption for the data.
@@exceptions
- **Encryption alone does not show changes.** Use a mode that also checks this, such as AES-GCM, and never use the same nonce twice with one key.
- **The key is the weak point.** If it lies next to the data on the same server, a thief takes both.
- **Never invent your own method.** Use a well-known library.
@@check
A site can send you your old password by email. What does that tell you about how it is stored?
`},
bn:{first:`
@@kind compare
@@answer
**Encryption** ডেটাকে তালা দিয়ে রাখে। যার কাছে ঠিক key আছে, সে আবার তা পড়তে পারে। **Hashing** ডেটা থেকে ছোট একটি আঙুলের ছাপ বানায়। সেই ছাপ থেকে আসল ডেটা আর হিসাব করে বের করা যায় না।
@@names
Encryption | Hashing
@@row
আসল ডেটা ফেরত পাওয়া যায়? | হ্যাঁ, key দিয়ে | না
@@row
Key লাগে? | হ্যাঁ | না
@@row
ফল কত লম্বা | ডেটা বড় হলে বড় হয় | সব সময় একই, SHA-256-এ 256 bit
@@row
যে কাজের জন্য | কিছু গোপন রাখা | বদল হয়েছে কি না ধরা, পাসওয়ার্ড মেলানো
@@example
"Rina" শব্দটি নিন:
- **Encryption:** এমন লেখা হয়ে যায় যা পড়া যায় না। Key দিলে আবার "Rina" ফেরত আসে।
- **SHA-256 দিয়ে hashing:** প্রতিবার একই 64টি অক্ষর আসে। ছোট হাতের r দিয়ে "rina" লিখলে একদম আলাদা অক্ষর আসে। ফেরত যাওয়ার কোনো key নেই।

পার্সেল পাঠাতে সাইটের আপনার ঠিকানা আবার লাগবে, তাই ঠিকানা encrypt করা হয়। পাসওয়ার্ড তার আর কখনো পড়ার দরকার নেই, শুধু মেলালেই চলে। তাই পাসওয়ার্ড hash করা হয়।
@@cases
- **মেসেজ, কার্ডের তথ্য বা হারিয়ে যাওয়া ল্যাপটপ:** encryption।
- **পাসওয়ার্ড:** hashing, তবে পাসওয়ার্ডের জন্য বানানো ধীর পদ্ধতি দিয়ে, যেমন Argon2 বা bcrypt।
- **ডাউনলোড করা ফাইল ঠিক আছে কি না:** SHA-256 মিলিয়ে দেখুন।
@@exceptions
- পাসওয়ার্ডের জন্য শুধু SHA-256 ঠিক নয়। এটি এত দ্রুত যে আক্রমণকারী প্রতি সেকেন্ডে শত কোটি বার আন্দাজ করে দেখতে পারে।
- Base64 এই দুটির কোনোটিই নয়। এটি শুধু ডেটা অন্যভাবে লেখে, যে কেউ আবার আগের রূপে আনতে পারে।
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: পাসওয়ার্ড ঠিকভাবে জমা রাখা।**

\`\`\`javascript
const { randomBytes, scryptSync, timingSafeEqual } = require("node:crypto");

function store(password) {
  const salt = randomBytes(16);
  return { salt, hash: scryptSync(password, salt, 32) };
}
function check(password, saved) {
  return timingSafeEqual(scryptSync(password, saved.salt, 32), saved.hash);
}
const rina = store("tea-and-rain");
const karim = store("tea-and-rain");
console.log(check("tea-and-rain", rina));   // true
console.log(check("Tea-and-rain", rina));   // false
console.log(rina.hash.equals(karim.hash));  // false
\`\`\`

1. **Salt** হলো এলোমেলো একটি মান, প্রত্যেক ব্যবহারকারীর জন্য আলাদা। এটি hash-এর পাশেই রাখা হয়, গোপন কিছু নয়।
2. \`scrypt\` ইচ্ছা করেই ধীর, আর এতে অনেক memory লাগে। তাই বারবার আন্দাজ করা কঠিন হয়ে যায়।
3. পাসওয়ার্ড যাচাই করতে একই হিসাব আবার করে ফল দুটি মেলানো হয়।
4. দুজনের পাসওয়ার্ড একই, কিন্তু hash আলাদা। তাই চোর বুঝতে পারে না কার কার পাসওয়ার্ড এক, আর আগে থেকে বানানো তালিকাও কাজে লাগে না।
@@reason
**Encryption দুই রকম।** Symmetric (AES)-এ একই key দিয়ে তালা দেওয়া আর খোলা হয়, এটি দ্রুত। Asymmetric (RSA, elliptic curve)-এ একটি public আর একটি private key থাকে, এটি ধীর। HTTPS দুটিই ব্যবহার করে। Asymmetric দিয়ে server-এর পরিচয় যাচাই আর একটি key ঠিক করা হয়, তারপর symmetric দিয়ে ডেটা encrypt করা হয়।
@@exceptions
- **শুধু encryption করলে ডেটা বদলানো হয়েছে কি না বোঝা যায় না।** AES-GCM-এর মতো mode নিন, যা এটিও যাচাই করে। একই key-তে একই nonce কখনো দুবার ব্যবহার করবেন না।
- **Key-ই দুর্বল জায়গা।** ডেটার পাশেই একই server-এ key রাখলে চোর দুটিই নিয়ে যায়।
- **নিজে কোনো পদ্ধতি বানাবেন না।** পরিচিত library ব্যবহার করুন।
@@check
একটি সাইট ইমেইলে আপনার পুরোনো পাসওয়ার্ডটি পাঠিয়ে দিতে পারে। এতে কী বোঝা যায়, পাসওয়ার্ড কীভাবে রাখা আছে?
`}},

{id:'siem',ask:['siem'],around:'soc security tool',
en:{first:`
@@kind concept
@@what
A **SIEM** (security information and event management) collects the logs of many systems in one place, compares them with rules, and raises an alert when something looks like an attack.
@@basis
A large building has cameras at fifty doors. Nobody can watch fifty screens at once. In the control room all pictures come together, and a rule says: "Ring when the same card is used at two far doors within one minute." The cameras are the logs, and the control room is the SIEM.
@@importance
An attack leaves small traces in different systems: a failed login here, a new user there. Each trace alone looks harmless. Only side by side do they show what is going on.
@@theory
- **Collect:** logs from servers, firewalls, laptops and cloud services.
- **Bring into one form:** "user", "src_user" and "account" become the same field.
- **Correlate:** rules connect events over time and across systems.
- **Alert:** an analyst checks each alert and decides what it is.

Beginners most often think that a SIEM blocks attacks. It mainly sees and reports. People, or another tool, must act.
@@example
A rule says: at least 5 failed logins and then a successful one, from the same address, within 10 minutes.

1. 02:10 to 02:13: 6 failed logins for the user \`rina\` from one foreign address.
2. 02:14: a successful login from the same address. The rule fires.
3. The analyst sees that Rina normally signs in from Dhaka at 9 in the morning.
4. Decision: probably a stolen password. The account is locked, and Rina is called.
@@cases
- **Quick detection:** alerts for known patterns.
- **After an incident:** search the logs of the last months to see where it began.
- **Proof for an audit:** show who had access and when.
@@exceptions
- **Bad data in, bad alerts out:** a server that sends no logs is invisible.
- **Too many rules:** if hundreds of false alerts come each day, the real one is overlooked. Improve or remove noisy rules.
@@practice
In a bank's security team (SOC) the first analyst opens each new alert, closes the harmless ones with a reason, and passes the serious ones on.
@@check
Rina is on a business trip and forgot her password. The same rule fires. How would you find out that this is a false alarm?
`,deep:`
@@kind answer
@@answer
**A harder example: improve a noisy rule with numbers** (made-up, one week).

The rule "5 failed logins in 10 minutes" gave 200 alerts. 4 of them were real attacks.

1. **Share of real ones:** 4 / 200 = 0.02, so 2%. If one check takes 10 minutes, the week costs 200 × 10 = 2000 minutes, more than 33 hours.
2. **Look at the false ones:** 150 came from a backup program with an old password.
3. **Repair the cause first:** give the backup program the right password. 200 - 150 = 50 alerts remain.
4. **Make the rule sharper:** also require a successful login from the same address afterwards. In a test on the old data 10 alerts remain, and all 4 real ones are among them: 4 / 10 = 0.4, so 40%.
5. **Write down what the rule no longer sees:** attacks that never succeed. A daily report is enough for those.
@@reason
**True positive, false positive, false negative.** A true positive is a real attack that was reported. A false positive is an alarm about nothing. A false negative is an attack that nobody was told about. The last one is the most dangerous, because it does not appear in any statistic of the SIEM. That is why teams test their rules with planned, permitted exercises.
@@exceptions
- **Never silence a rule for a whole server** only because one program disturbs. Exclude exactly that program and that user.
- **Clocks must agree.** If one server is five minutes ahead, the order of events is wrong, and rules over time fail.
- **Storage costs money.** Decide which logs you need, and for how long.
@@check
Why must the changed rule be tested on old data before it goes live?
`},
bn:{first:`
@@kind concept
@@what
**SIEM** (security information and event management) অনেকগুলো system-এর log এক জায়গায় জমা করে, নিয়মের সঙ্গে মিলিয়ে দেখে, আর আক্রমণের মতো কিছু পেলে সতর্ক করে।
@@basis
বড় একটি ভবনের পঞ্চাশটি দরজায় ক্যামেরা আছে। একসঙ্গে পঞ্চাশটি পর্দা দেখা কারও পক্ষে সম্ভব নয়। তাই সব ছবি আসে একটি কন্ট্রোল রুমে। সেখানে নিয়ম আছে: "একই কার্ড এক মিনিটে দূরের দুই দরজায় ব্যবহার হলে ঘণ্টা বাজাও।" ক্যামেরার ছবি হলো log, আর কন্ট্রোল রুম হলো SIEM।
@@importance
একটি আক্রমণ নানা জায়গায় ছোট ছোট চিহ্ন রেখে যায়। এখানে একটি ব্যর্থ login, ওখানে নতুন একজন user। আলাদা করে দেখলে কোনোটিই ভয়ের মনে হয় না। পাশাপাশি রাখলে তবেই বোঝা যায় কী চলছে।
@@theory
- **জমা করা:** server, firewall, ল্যাপটপ আর cloud সেবার log।
- **এক রকম করা:** "user", "src_user" আর "account" একই ঘরে আনা হয়।
- **মিলিয়ে দেখা:** নিয়মগুলো সময় ধরে আর নানা system-এর ঘটনা জোড়া দেয়।
- **সতর্ক করা:** একজন analyst প্রতিটি alert দেখে ঠিক করেন, আসলে কী ঘটেছে।

নতুনরা প্রায়ই ভাবেন, SIEM আক্রমণ আটকে দেয়। এর মূল কাজ দেখা আর জানানো। ব্যবস্থা নিতে হয় মানুষকে বা অন্য কোনো টুলকে।
@@example
একটি নিয়ম: 10 মিনিটের মধ্যে একই ঠিকানা থেকে অন্তত 5টি ব্যর্থ login, তারপর একটি সফল login।

1. 02:10 থেকে 02:13: বিদেশি একটি ঠিকানা থেকে \`rina\` নামে 6টি ব্যর্থ login।
2. 02:14: একই ঠিকানা থেকে সফল login। নিয়ম মিলে গেল, alert এল।
3. Analyst দেখলেন, রিনা সাধারণত সকাল 9টায় ঢাকা থেকে login করেন।
4. সিদ্ধান্ত: সম্ভবত পাসওয়ার্ড চুরি হয়েছে। Account বন্ধ করে রিনাকে ফোন করা হলো।
@@cases
- **তাড়াতাড়ি ধরা:** চেনা ধরনের আক্রমণে সঙ্গে সঙ্গে alert।
- **ঘটনার পরে:** গত কয়েক মাসের log খুঁজে দেখা, শুরুটা কোথায় হয়েছিল।
- **Audit-এর প্রমাণ:** কে কখন ঢুকেছিল, তা দেখানো।
@@exceptions
- **ডেটা খারাপ হলে alert-ও খারাপ:** যে server log পাঠায় না, SIEM তাকে দেখতেই পায় না।
- **নিয়ম খুব বেশি হলে:** দিনে শত শত ভুল alert এলে আসলটি চোখ এড়িয়ে যায়। যে নিয়ম বেশি বিরক্ত করে, সেটি ঠিক করুন বা বাদ দিন।
@@practice
ব্যাংকের security টিমে (SOC) প্রথম analyst প্রতিটি নতুন alert খোলেন। যেগুলোতে সমস্যা নেই, কারণ লিখে বন্ধ করেন। গুরুতরগুলো পরের জনের কাছে পাঠান।
@@check
রিনা অফিসের কাজে বাইরে গিয়ে পাসওয়ার্ড ভুলে গেছেন, আর একই নিয়মে alert এসেছে। এটি যে ভুল alert, তা কীভাবে বের করবেন?
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: বিরক্তিকর একটি নিয়মকে সংখ্যা দেখে ঠিক করা** (বানানো সংখ্যা, এক সপ্তাহের)।

"10 মিনিটে 5টি ব্যর্থ login" নিয়মটি 200টি alert দিয়েছে। তার মধ্যে 4টি আসল আক্রমণ।

1. **আসলগুলোর ভাগ:** 4 / 200 = 0.02, মানে 2%। একটি দেখতে 10 মিনিট লাগলে সপ্তাহে যায় 200 × 10 = 2000 মিনিট, মানে 33 ঘণ্টার বেশি।
2. **ভুলগুলো দেখুন:** 150টি এসেছে একটি backup প্রোগ্রাম থেকে, যার পাসওয়ার্ড পুরোনো।
3. **আগে কারণটি ঠিক করুন:** backup প্রোগ্রামে নতুন পাসওয়ার্ড দিন। বাকি থাকে 200 - 150 = 50টি alert।
4. **নিয়মটি আরও নির্দিষ্ট করুন:** একই ঠিকানা থেকে পরে সফল login-ও থাকতে হবে। পুরোনো ডেটায় পরীক্ষা করলে থাকে 10টি alert, আর আসল 4টিই তার মধ্যে আছে: 4 / 10 = 0.4, মানে 40%।
5. **নিয়মটি এখন কী আর দেখে না, লিখে রাখুন:** যেসব আক্রমণ সফল হয়নি। সেগুলোর জন্য দিনে একটি রিপোর্টই যথেষ্ট।
@@reason
**True positive, false positive আর false negative।** True positive মানে আসল আক্রমণ, আর সেটির alert এসেছে। False positive মানে alert এসেছে, কিন্তু কিছু ঘটেনি। False negative মানে আক্রমণ হয়েছে, অথচ কেউ জানে না। শেষেরটি সবচেয়ে বিপজ্জনক, কারণ SIEM-এর কোনো হিসাবেই এটি দেখা যায় না। তাই টিমগুলো অনুমতি নিয়ে পরিকল্পনা করে মহড়া দিয়ে নিয়মগুলো পরীক্ষা করে।
@@exceptions
- **একটি প্রোগ্রাম বিরক্ত করছে বলে পুরো server-এর জন্য নিয়ম বন্ধ করবেন না।** শুধু সেই প্রোগ্রাম আর সেই user-কে বাদ দিন।
- **সব ঘড়ির সময় এক হতে হবে।** একটি server পাঁচ মিনিট এগিয়ে থাকলে ঘটনার ক্রম ভুল দেখায়, আর সময়ের নিয়মগুলো কাজ করে না।
- **Log রাখতে টাকা লাগে।** কোন log কত দিন লাগবে, আগে ঠিক করুন।
@@check
বদলানো নিয়মটি চালু করার আগে পুরোনো ডেটায় পরীক্ষা করতে হয় কেন?
`}},
];
