// Prepared answers: web, mobile and app development.
export default [
{id:'api',ask:['api','apis','rest api','rest'],around:'web application programming interface backend',
en:{first:`
@@kind concept
@@what
An **API** (application programming interface) is a set of rules by which one program can ask another for data or for an action, without knowing how the other one works inside.
@@basis
In a restaurant you order from the menu, and the waiter brings the food. You do not go into the kitchen. The menu says what can be ordered, the waiter carries the order and the answer, and the kitchen may change its stove without you noticing. The menu is the API.
@@importance
A weather app does not measure the weather. It asks a weather service through its API. In the same way one backend can serve a website, an Android app and an iPhone app at once.
@@theory
On the web a program usually sends an HTTP request:

- **Address:** what it is about, such as \`/orders/42\`.
- **Method:** what should happen: \`GET\` reads, \`POST\` creates, \`PUT\` or \`PATCH\` changes, \`DELETE\` removes.
- **Data:** usually JSON.
- **Status code:** how it went. 200 means it worked, 404 means not found, 500 means an error in the server.

Beginners most often read the data without looking at the status code first.
@@example
\`\`\`javascript
// What the server sent back for GET /orders/42
const response = { status: 200, body: '{"id": 42, "items": 3, "total": 750}' };

if (response.status === 200) {
  const order = JSON.parse(response.body);
  console.log(order.total / order.items); // 250
} else {
  console.log("Order not found");
}
\`\`\`

1. The status is 200, so there is an order.
2. \`JSON.parse\` turns the text into an object.
3. 750 / 3 = 250 for each item.
@@cases
- **Your own frontend and backend:** the page asks your server for the orders of this user.
- **Another company's service:** payment, maps, sending SMS.
- **Inside one program:** the functions that a library offers are also called its API.
@@exceptions
- **The server must send news by itself,** for example in a chat: use WebSockets, or a webhook between servers.
- **Never put a secret API key into a web page.** Everyone can read it there. Your own server must make that call.
@@practice
When you pay in an online shop, its server calls the API of the payment company with the amount, and gets back "paid" or "refused".
@@check
An API answers with status 404. Is the server broken? What would you check first?
`,deep:`
@@kind answer
@@answer
**A harder example: plan the API of a small library, in the REST style.** The address names a thing, and the method says what happens to it.

- \`GET /books?author=Humayun\`: list of books, status 200, also when the list is empty
- \`GET /books/7\`: one book, or 404
- \`POST /books\`: create one, status 201 (created)
- \`PATCH /books/7\`: change single fields
- \`DELETE /books/7\`: remove it, often 204 (no content)

Now somebody sends \`POST /books\` without a title:

1. **Who is asking?** Not signed in: 401. Signed in but not allowed: 403.
2. **Is the data right?** The title is missing: 400 with a message such as \`{"error": "title is required"}\`.
3. **Only then** save the book and answer 201 with the new book.

So 4xx means that the request must be changed, and 5xx means that the server has a problem.
@@reason
**Sending twice.** The internet can lose an answer, and then the program sends its request again. \`GET\`, \`PUT\` and \`DELETE\` should be built so that a second identical request changes nothing more. \`POST\` would create a second book. Payment APIs therefore ask for an *idempotency key*, a number by which the server recognises the repeat.
@@exceptions
- **Do not change an API that others use.** Add new fields, but do not remove or rename old ones. For larger changes offer a new version, such as \`/v2/books\`.
- **Long lists:** send them in pages, otherwise one request loads 100,000 books.
- **Check on the server.** The checks in the web page help the user, but anyone can send a request without your page.
@@check
A user opens \`GET /orders/43\`, and order 43 belongs to somebody else. What should the server do?
`},
bn:{first:`
@@kind concept
@@what
**API** (application programming interface) হলো কিছু নিয়ম, যা মেনে একটি প্রোগ্রাম আরেকটি প্রোগ্রামের কাছে ডেটা চায় বা কোনো কাজ করতে বলে। অন্যটির ভেতরে কীভাবে কাজ হয়, তা জানতে হয় না।
@@basis
রেস্তোরাঁয় আপনি মেনু দেখে অর্ডার দেন, আর ওয়েটার খাবার এনে দেন। আপনি রান্নাঘরে যান না। কী কী চাওয়া যায় তা মেনুতে লেখা, আর রান্নাঘরে চুলা বদলালেও আপনি টের পান না। এখানে মেনুটিই API।
@@importance
আবহাওয়ার অ্যাপ নিজে আবহাওয়া মাপে না। সে একটি আবহাওয়া সেবার API-কে জিজ্ঞেস করে। একইভাবে একটি backend একসঙ্গে ওয়েবসাইট, Android অ্যাপ আর iPhone অ্যাপকে ডেটা দিতে পারে।
@@theory
ওয়েবে সাধারণত একটি HTTP request পাঠানো হয়। তাতে থাকে:

- **ঠিকানা:** কোন জিনিসটি নিয়ে কথা, যেমন \`/orders/42\`।
- **Method:** কী করতে হবে। \`GET\` পড়ে, \`POST\` নতুন বানায়, \`PUT\` বা \`PATCH\` বদলায়, \`DELETE\` মোছে।
- **ডেটা:** সাধারণত JSON।
- **Status code:** কাজটি কেমন হলো। 200 মানে হয়েছে, 404 মানে পাওয়া যায়নি, 500 মানে server-এ সমস্যা।

নতুনরা প্রায়ই status code না দেখেই ডেটা পড়তে শুরু করেন।
@@example
\`\`\`javascript
// What the server sent back for GET /orders/42
const response = { status: 200, body: '{"id": 42, "items": 3, "total": 750}' };

if (response.status === 200) {
  const order = JSON.parse(response.body);
  console.log(order.total / order.items); // 250
} else {
  console.log("Order not found");
}
\`\`\`

1. Status 200, মানে অর্ডারটি পাওয়া গেছে।
2. \`JSON.parse\` লেখাটিকে object বানিয়ে দেয়।
3. প্রতিটি জিনিসের দাম 750 / 3 = 250।
@@cases
- **নিজের frontend আর backend:** পেজটি server-এর কাছে এই ব্যবহারকারীর অর্ডারগুলো চায়।
- **অন্য কোম্পানির সেবা:** পেমেন্ট, ম্যাপ বা SMS পাঠানো।
- **একটি প্রোগ্রামের ভেতরেও:** একটি library যেসব function ব্যবহার করতে দেয়, সেগুলোকেও তার API বলে।
@@exceptions
- **Server নিজে থেকে খবর পাঠাবে,** যেমন chat-এ: তখন WebSocket লাগে, আর দুটি server-এর মধ্যে webhook।
- **গোপন API key কখনো ওয়েব পেজে রাখবেন না।** সেখানে যে কেউ তা পড়তে পারে। এই call আপনার নিজের server থেকে করুন।
@@practice
অনলাইন দোকানে টাকা দেওয়ার সময় দোকানের server পেমেন্ট কোম্পানির API-তে টাকার পরিমাণ পাঠায়। উত্তরে আসে টাকা দেওয়া হয়েছে, নাকি বাতিল হয়েছে।
@@check
একটি API 404 status পাঠাল। Server কি নষ্ট? আপনি আগে কী দেখবেন?
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: REST নিয়মে ছোট একটি লাইব্রেরির API সাজানো।** ঠিকানা বলে কোন জিনিস, আর method বলে সেটির কী হবে।

- \`GET /books?author=Humayun\`: বইয়ের তালিকা, status 200। তালিকা খালি হলেও 200।
- \`GET /books/7\`: একটি বই, না থাকলে 404
- \`POST /books\`: নতুন বই বানানো, status 201 (created)
- \`PATCH /books/7\`: দু-একটি ঘর বদলানো
- \`DELETE /books/7\`: বইটি মোছা, প্রায়ই 204 (no content)

এবার কেউ নাম ছাড়াই \`POST /books\` পাঠাল:

1. **কে চাইছে?** Login করা না থাকলে 401। Login আছে কিন্তু অনুমতি নেই, তাহলে 403।
2. **ডেটা ঠিক আছে?** বইয়ের নাম নেই, তাই 400, সঙ্গে একটি বার্তা, যেমন \`{"error": "title is required"}\`।
3. **এরপরই শুধু** বইটি জমা করে 201 আর নতুন বইটি ফেরত দিন।

তাই 4xx মানে request-টি বদলাতে হবে, আর 5xx মানে সমস্যা server-এর।
@@reason
**একই request দুবার আসা।** ইন্টারনেটে উত্তর হারিয়ে যেতে পারে, তখন প্রোগ্রাম আবার request পাঠায়। \`GET\`, \`PUT\` আর \`DELETE\` এমনভাবে বানাতে হয়, যাতে একই request আবার এলে বাড়তি কিছু না বদলায়। কিন্তু \`POST\` আরেকটি বই বানিয়ে ফেলবে। তাই পেমেন্টের API একটি *idempotency key* চায়। এটি দেখে server বোঝে, এই request আগেও এসেছিল।
@@exceptions
- **অন্যরা যে API ব্যবহার করে, সেটি হঠাৎ বদলাবেন না।** নতুন ঘর যোগ করতে পারেন, কিন্তু পুরোনো ঘর মুছবেন না বা নাম বদলাবেন না। বড় বদল হলে নতুন version দিন, যেমন \`/v2/books\`।
- **লম্বা তালিকা:** ভাগ ভাগ করে পাঠান। না হলে এক request-এই 100,000 বই চলে আসবে।
- **যাচাই server-এ করুন।** পেজের যাচাই ব্যবহারকারীকে সাহায্য করে, কিন্তু আপনার পেজ ছাড়াও যে কেউ request পাঠাতে পারে।
@@check
একজন ব্যবহারকারী \`GET /orders/43\` খুলল, কিন্তু 43 নম্বর অর্ডারটি অন্য কারও। Server-এর কী করা উচিত?
`}},

{id:'promise',ask:['async await','promise','promises','async','await','asynchronous'],around:'javascript programming function',
en:{first:`
@@kind concept
@@what
A **Promise** in JavaScript stands for a result that will come later, such as data from a server. **async/await** is the way to write code that waits for a Promise and still reads from top to bottom.
@@basis
You order tea and get a number. The tea is not there yet, but the number promises that it will come, or that somebody tells you it is sold out. Meanwhile you can talk to your friends. The number is the Promise, and going to the counter when it is called is \`await\`.
@@importance
Data from a server may take half a second. If the browser simply stood still, no button would work in that time. With Promises the page stays usable while it waits.
@@theory
- **Three states:** pending, then either fulfilled with a value or rejected with an error.
- **\`await\`** pauses only this one function until the result is there. The rest of the page goes on.
- **\`async\`** in front of a function allows \`await\` inside it. Such a function always returns a Promise.
- **\`try/catch\`** catches the error if the Promise is rejected.

Beginners most often forget \`await\` and then see \`Promise { <pending> }\` instead of the data.
@@example
\`\`\`javascript
const load = (name, ms) => new Promise(done => setTimeout(() => done(name), ms));

async function show() {
  console.log("start");       // start
  const user = await load("Rina", 50);
  console.log("got " + user); // got Rina
}
show();
console.log("page is free");  // page is free
\`\`\`

The real order on the screen is: start, page is free, got Rina.

1. \`show()\` prints "start" and then waits at \`await\`.
2. Meanwhile the line below the call runs: "page is free".
3. After 50 milliseconds the value arrives, and \`show\` goes on.
@@cases
- **One request after another, when the second needs the first:** two lines with \`await\`.
- **Several independent requests:** \`Promise.all([a, b])\`, so that they run at the same time.
@@exceptions
- **Heavy calculations:** \`await\` does not make them faster, and the page still freezes. Use a Web Worker.
- **\`forEach\` does not wait** for \`await\` inside it. Use \`for...of\`.
@@practice
A shop page shows its menu at once and loads the reviews in the background, so the customer can already click.
@@check
What would \`console.log(user)\` show if \`await\` were missing in the example?
`,deep:`
@@kind answer
@@answer
**A harder example: one after another, or at the same time?**

\`\`\`javascript
const load = (value, ms) => new Promise(done => setTimeout(() => done(value), ms));

async function oneByOne() {
  const a = await load(1, 100);
  const b = await load(2, 100);
  return a + b;
}
async function together() {
  const [a, b] = await Promise.all([load(1, 100), load(2, 100)]);
  return a + b;
}
async function main() {
  let start = Date.now();
  const x = await oneByOne(), slow = Date.now() - start;
  start = Date.now();
  const y = await together(), fast = Date.now() - start;
  console.log(x, y, slow > fast); // 3 3 true
}
main();
\`\`\`

1. \`oneByOne\` starts the second timer only when the first is finished: about 100 + 100 = 200 milliseconds.
2. \`together\` starts both at once: about 100 milliseconds.
3. The result is the same, only the waiting is shorter. Use this only when the second request does not need the result of the first.
@@reason
**Why the page does not freeze:** JavaScript in a page runs on one thread. At \`await\` the function gives this thread back. When the result is there, the rest of the function is put into a queue, and the *event loop* runs it as soon as the thread is free.
@@exceptions
- **\`Promise.all\` fails completely** when one request fails. \`Promise.allSettled\` gives you the result of each one.
- **\`fetch\` does not reject for status 404 or 500.** Check \`response.ok\` yourself.
- **An old answer can come last.** If the user types quickly, the answer for "ri" can arrive after the one for "rina". Ignore or cancel old requests.
@@check
You need a user, and then the orders of this user. Can you use \`Promise.all\` here? Why?
`},
bn:{first:`
@@kind concept
@@what
JavaScript-এ **Promise** হলো এমন একটি ফল, যা এখনো আসেনি, পরে আসবে। যেমন server থেকে আসা ডেটা। **async/await** দিয়ে সেই ফলের জন্য অপেক্ষা করা যায়, আর কোডটিও ওপর থেকে নিচে সহজে পড়া যায়।
@@basis
আপনি চায়ের অর্ডার দিয়ে একটি নম্বর পেলেন। চা এখনো আসেনি। কিন্তু নম্বরটি কথা দিচ্ছে, হয় চা আসবে, না হয় কেউ জানাবে যে চা শেষ। এর মধ্যে আপনি বন্ধুদের সঙ্গে গল্প করতে পারেন। নম্বরটি হলো Promise, আর ডাক এলে চা আনতে যাওয়া হলো \`await\`।
@@importance
Server থেকে ডেটা আসতে আধা সেকেন্ড লাগতে পারে। ততক্ষণ browser দাঁড়িয়ে থাকলে কোনো বাটনই কাজ করত না। Promise থাকায় অপেক্ষার সময়েও পেজটি ব্যবহার করা যায়।
@@theory
- **তিনটি অবস্থা:** প্রথমে pending। তারপর মান এলে fulfilled, আর সমস্যা হলে rejected।
- **\`await\`** শুধু ওই একটি function-কে থামিয়ে রাখে। পেজের বাকি সব চলতে থাকে।
- **\`async\`** লিখলে তবেই function-এর ভেতরে \`await\` লেখা যায়। এমন function সব সময় একটি Promise ফেরত দেয়।
- **\`try/catch\`** দিয়ে rejected হলে error-টি ধরা যায়।

নতুনরা প্রায়ই \`await\` লিখতে ভুলে যান। তখন ডেটার জায়গায় \`Promise { <pending> }\` দেখা যায়।
@@example
\`\`\`javascript
const load = (name, ms) => new Promise(done => setTimeout(() => done(name), ms));

async function show() {
  console.log("start");       // start
  const user = await load("Rina", 50);
  console.log("got " + user); // got Rina
}
show();
console.log("page is free");  // page is free
\`\`\`

পর্দায় আসল ক্রমটি হবে: start, page is free, got Rina।

1. \`show()\` প্রথমে "start" দেখায়, তারপর \`await\`-এ এসে অপেক্ষা করে।
2. এই সময়ে নিচের লাইনটি চলে: "page is free"।
3. 50 মিলিসেকেন্ড পরে মান আসে, আর \`show\` বাকি কাজ শেষ করে।
@@cases
- **দ্বিতীয় request-এ প্রথমটির ফল লাগবে:** পরপর দুটি লাইনে \`await\` লিখুন।
- **কয়েকটি request, একটির সঙ্গে আরেকটির সম্পর্ক নেই:** \`Promise.all([a, b])\` লিখুন, তাহলে সব একসঙ্গে চলে।
@@exceptions
- **ভারী হিসাব:** \`await\` লিখলে হিসাব দ্রুত হয় না, পেজ তখনো আটকে যায়। এর জন্য Web Worker লাগে।
- **\`forEach\` ভেতরের \`await\`-এর জন্য অপেক্ষা করে না।** \`for...of\` ব্যবহার করুন।
@@practice
দোকানের পেজ সঙ্গে সঙ্গে মেনু দেখায়, আর রিভিউগুলো পেছনে আনতে থাকে। তাই ক্রেতা তখনই ক্লিক করতে পারেন।
@@check
উদাহরণে \`await\` না লিখলে \`console.log(user)\` কী দেখাত?
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: একটির পরে একটি, নাকি একসঙ্গে?**

\`\`\`javascript
const load = (value, ms) => new Promise(done => setTimeout(() => done(value), ms));

async function oneByOne() {
  const a = await load(1, 100);
  const b = await load(2, 100);
  return a + b;
}
async function together() {
  const [a, b] = await Promise.all([load(1, 100), load(2, 100)]);
  return a + b;
}
async function main() {
  let start = Date.now();
  const x = await oneByOne(), slow = Date.now() - start;
  start = Date.now();
  const y = await together(), fast = Date.now() - start;
  console.log(x, y, slow > fast); // 3 3 true
}
main();
\`\`\`

1. \`oneByOne\` প্রথমটি শেষ হলে তবেই দ্বিতীয়টি শুরু করে। তাই লাগে মোটামুটি 100 + 100 = 200 মিলিসেকেন্ড।
2. \`together\` দুটি একসঙ্গে শুরু করে। তাই লাগে মোটামুটি 100 মিলিসেকেন্ড।
3. ফল একই, শুধু অপেক্ষা কম। তবে দ্বিতীয় request-এ প্রথমটির ফল লাগলে এভাবে করা যায় না।
@@reason
**পেজ কেন আটকে যায় না:** একটি পেজের JavaScript একটিমাত্র thread-এ চলে। \`await\`-এ এসে function সেই thread ছেড়ে দেয়। ফল এলে বাকি অংশটি একটি queue-তে জমা হয়, আর thread খালি হলেই *event loop* সেটি চালায়।
@@exceptions
- **\`Promise.all\`-এ একটি request ব্যর্থ হলে পুরোটাই ব্যর্থ হয়।** প্রতিটির ফল আলাদা করে চাইলে \`Promise.allSettled\` নিন।
- **Status 404 বা 500 এলে \`fetch\` reject করে না।** নিজে \`response.ok\` দেখে নিন।
- **পুরোনো উত্তর পরে আসতে পারে।** দ্রুত লিখলে "ri"-এর উত্তর "rina"-র উত্তরের পরে আসতে পারে। পুরোনো request-গুলো বাদ দিন।
@@check
আগে একজন user আনতে হবে, তারপর সেই user-এর অর্ডার। এখানে কি \`Promise.all\` ব্যবহার করা যায়? কেন?
`}},

{id:'flex-grid',ask:['flexbox grid','flex grid'],around:'css layout frontend',
en:{first:`
@@kind compare
@@answer
**Flexbox** arranges things in one direction, in a row or in a column, and lets their content decide the size. **Grid** arranges things in rows and columns at the same time, on a plan that you draw first.
@@names
Flexbox | Grid
@@row
Direction | one: a row or a column | two: rows and columns together
@@row
Who decides the sizes | mostly the content | mostly the plan of the container
@@row
Main line of CSS | \`display: flex; gap: 16px\` | \`display: grid; grid-template-columns: 200px 1fr\`
@@row
Typical use | menu bar, a row of buttons | page layout, photo gallery
@@example
Nine product cards on a page that is 1,000 pixels wide.
- **Flexbox with wrap:** each row fills itself. If the last row has only two cards and they may grow, they become wider than the others.
- **Grid with \`repeat(3, 1fr)\` and a 20 pixel gap:** three equal columns of (1000 - 40) / 3 = 320 pixels. All cards stay in line, also in the last row.

Flexbox handles each row alone, while Grid keeps the same columns for all rows.
@@cases
- **Logo on the left, menu on the right:** Flexbox with \`justify-content: space-between\`.
- **Cards that must line up:** Grid.
- **Centre one thing in a box:** Grid with \`place-items: center\`, or Flexbox with two lines.
@@exceptions
- You do not have to choose one for the whole site. A usual page is a Grid, and the menu bar inside it is a Flexbox.
- \`order\` and Grid positions change only what people see. Keyboard and screen readers still follow the order in the HTML.
`,deep:`
@@kind answer
@@answer
**A harder example: a gallery that fits phone and desktop without a media query.**

\`\`\`css
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}
\`\`\`

How many columns are there? Each needs at least 200 pixels, and between them are 20 pixels.

1. **Width 360 (phone):** two columns would need 200 + 20 + 200 = 420. Too much, so there is 1 column.
2. **Width 700:** three columns need 3 × 200 + 2 × 20 = 640. That fits. Four would need 860. So there are 3 columns.
3. The rest is shared by \`1fr\`: (700 - 40) / 3 = 220 pixels for each column.
@@reason
**How Flexbox shares space:** in \`flex: 1 1 200px\` the three values mean: may grow, may shrink, and starts at 200 pixels. Take a box of 700 pixels with two such items and no gap: 700 - 400 = 300 pixels are left. Each gets half, so each becomes 200 + 150 = 350 pixels wide.
@@exceptions
- **An item does not get smaller than its content:** a long word or a wide code block can break the layout. \`min-width: 0\` on the item helps.
- **On very narrow screens** \`minmax(200px, 1fr)\` can stick out of a box below 200 pixels. \`minmax(min(200px, 100%), 1fr)\` prevents this.
- **\`auto-fit\` or \`auto-fill\`:** with few items \`auto-fit\` stretches them over the whole width, and \`auto-fill\` keeps the empty columns.
@@check
How many columns does the gallery get at a width of 900 pixels?
`},
bn:{first:`
@@kind compare
@@answer
**Flexbox** জিনিসগুলোকে এক দিকে সাজায়, হয় পাশাপাশি না হয় ওপর-নিচে। কোনটি কত বড় হবে, তা বেশির ভাগ সময় ভেতরের জিনিস থেকেই ঠিক হয়। **Grid** একসঙ্গে সারি আর কলাম দুটিতেই সাজায়, আর নকশাটি আপনি আগে এঁকে দেন।
@@names
Flexbox | Grid
@@row
দিক | একটি: সারি বা কলাম | দুটি: সারি আর কলাম একসঙ্গে
@@row
মাপ ঠিক হয় | বেশির ভাগ সময় ভেতরের জিনিস দেখে | বেশির ভাগ সময় বাইরের বাক্সের নকশা দেখে
@@row
মূল CSS | \`display: flex; gap: 16px\` | \`display: grid; grid-template-columns: 200px 1fr\`
@@row
যেখানে লাগে | মেনু, এক সারি বাটন | পুরো পেজের layout, ছবির গ্যালারি
@@example
1,000 pixel চওড়া পেজে নয়টি পণ্যের কার্ড আছে।
- **Flexbox, সঙ্গে wrap:** প্রতিটি সারি আলাদাভাবে ভরে। শেষ সারিতে মাত্র দুটি কার্ড থাকলে আর সেগুলো বাড়তে পারলে, অন্যগুলোর চেয়ে চওড়া হয়ে যায়।
- **Grid, \`repeat(3, 1fr)\` আর 20 pixel ফাঁক:** সমান তিনটি কলাম, প্রতিটি (1000 - 40) / 3 = 320 pixel। শেষ সারিতেও সব কার্ড এক লাইনে থাকে।

Flexbox প্রতিটি সারি আলাদা করে দেখে, আর Grid সব সারির জন্য একই কলাম রাখে।
@@cases
- **বাঁয়ে লোগো, ডানে মেনু:** Flexbox, সঙ্গে \`justify-content: space-between\`।
- **কার্ডগুলো এক লাইনে মিলতে হবে:** Grid।
- **একটি জিনিস বাক্সের মাঝখানে বসানো:** Grid আর \`place-items: center\`, অথবা Flexbox-এর দুটি লাইন।
@@exceptions
- পুরো সাইটের জন্য একটিই বেছে নিতে হয় না। সাধারণত পেজটি হয় Grid, আর তার ভেতরের মেনুটি Flexbox।
- \`order\` বা Grid-এর জায়গা বদলালে শুধু চোখে দেখা ক্রম বদলায়। Keyboard আর screen reader তখনো HTML-এর ক্রম মেনে চলে।
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: এমন একটি গ্যালারি, যা media query ছাড়াই ফোন আর ডেস্কটপে মানিয়ে যায়।**

\`\`\`css
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}
\`\`\`

কয়টি কলাম হবে? প্রতিটির অন্তত 200 pixel লাগে, আর মাঝে থাকে 20 pixel ফাঁক।

1. **চওড়া 360 (ফোন):** দুটি কলামে লাগত 200 + 20 + 200 = 420। এত জায়গা নেই, তাই 1টি কলাম।
2. **চওড়া 700:** তিনটি কলামে লাগে 3 × 200 + 2 × 20 = 640। জায়গা হয়ে যায়। চারটিতে লাগত 860। তাই 3টি কলাম।
3. বাকি জায়গা \`1fr\` সমান ভাগ করে দেয়: প্রতিটি কলাম (700 - 40) / 3 = 220 pixel।
@@reason
**Flexbox যেভাবে জায়গা ভাগ করে:** \`flex: 1 1 200px\`-এর তিনটি মানের অর্থ হলো বাড়তে পারবে, কমতে পারবে, আর শুরু হবে 200 pixel থেকে। 700 pixel-এর বাক্সে এমন দুটি জিনিস থাকলে আর ফাঁক না থাকলে বাকি থাকে 700 - 400 = 300 pixel। প্রত্যেকে অর্ধেক পায়, তাই প্রতিটি হয় 200 + 150 = 350 pixel।
@@exceptions
- **ভেতরের জিনিসের চেয়ে ছোট হতে চায় না:** লম্বা একটি শব্দ বা চওড়া কোড layout ভেঙে দিতে পারে। তখন \`min-width: 0\` দিন।
- **খুব সরু পর্দায়** বাক্সটি 200 pixel-এর কম হলে \`minmax(200px, 1fr)\` বাইরে বেরিয়ে যায়। \`minmax(min(200px, 100%), 1fr)\` লিখলে তা হয় না।
- **\`auto-fit\` নাকি \`auto-fill\`:** জিনিস কম হলে \`auto-fit\` সেগুলোকে টেনে পুরো জায়গা ভরে দেয়, আর \`auto-fill\` খালি কলামগুলো রেখে দেয়।
@@check
900 pixel চওড়া হলে গ্যালারিতে কয়টি কলাম হবে?
`}},

{id:'webhook',ask:['webhook','webhooks','webhook api'],around:'automation web',
en:{first:`
@@kind concept
@@what
A **webhook** is a message that one program sends to the web address of another as soon as something happens, for example "a new order has come in".
@@basis
You wait for a parcel. You can call the shop every hour and ask, or you leave your number and they call you when it arrives. Asking again and again is called polling. Leaving your number is the webhook, and your number is its address.
@@importance
Automations should react at once, without asking a thousand times for nothing. A form is filled in, and seconds later the row is in the sheet and the welcome email is on its way.
@@theory
- **Address:** you give the sender a URL of your server or your automation tool.
- **Event:** something happens, such as a payment.
- **Message:** the sender makes an HTTP \`POST\` to your address, usually with JSON.
- **Answer:** you quickly reply with status 200. Without it most senders try again later.

Beginners most often do all the work before they answer. The sender then gives up waiting and sends the same message once more.
@@example
A payment service sends this message:

\`\`\`json
{ "id": "evt_81", "type": "payment.paid", "order": 42, "amount": 750 }
\`\`\`

1. Your address receives it and checks that it really comes from the payment service.
2. It looks up \`evt_81\`. This id is new, so it stores it.
3. It answers with 200 at once.
4. After that it marks order 42 as paid and sends the receipt.
@@cases
- **A form or a shop starts an automation:** webhook.
- **GitHub tells your server about a push:** webhook, for example to start the tests.
@@exceptions
- **The sender offers no webhooks:** ask its API on a schedule, for example every ten minutes.
- **Your program runs only on your own PC:** nobody can reach it from outside. You need a public address or an automation tool.
@@practice
A clinic uses an online form for appointments. The webhook writes each request into a calendar and sends an SMS, although nobody sits at the computer.
@@check
The same message arrives twice, because your first answer got lost. What in the example keeps the receipt from being sent twice?
`,deep:`
@@kind answer
@@answer
**A harder question: is the message real?** Your address is public, so anyone could send "order 42 is paid". That is why good senders sign their messages.

\`\`\`javascript
const crypto = require("node:crypto");
const secret = "shared-secret";
const sign = text => crypto.createHmac("sha256", secret).update(text).digest("hex");

const body = '{"order":42,"amount":750}';
const signature = sign(body);              // the sender adds this
const forged = '{"order":42,"amount":1}';  // changed on the way

console.log(sign(body) === signature);   // true
console.log(sign(forged) === signature); // false
\`\`\`

1. Sender and receiver know the same secret. It is never sent.
2. The sender works out a signature from the text and the secret.
3. The receiver works it out again. If one character of the text has changed, the signatures differ.
4. In a real program compare them with \`crypto.timingSafeEqual\`, and use the unchanged text of the message, before \`JSON.parse\`.
@@reason
**Most webhooks are delivered "at least once".** So the same message can come twice, and "shipped" can come before "paid". Store the id of each event and skip known ones. When the order matters, ask the API for the current state instead of trusting the sequence of messages.
@@exceptions
- **Your server was down:** find out how long the sender keeps trying. Compare both sides once a day, so that nothing is lost.
- **Secrets do not belong in the code.** Keep them in environment variables or in the safe store of your tool.
@@check
Why is it not enough to keep the address of the webhook secret?
`},
bn:{first:`
@@kind concept
@@what
**Webhook** হলো এমন একটি বার্তা, যা কিছু ঘটার সঙ্গে সঙ্গে একটি প্রোগ্রাম আরেকটি প্রোগ্রামের ওয়েব ঠিকানায় পাঠিয়ে দেয়। যেমন "নতুন একটি অর্ডার এসেছে"।
@@basis
আপনি একটি পার্সেলের অপেক্ষায় আছেন। প্রতি ঘণ্টায় দোকানে ফোন করে জিজ্ঞেস করতে পারেন। আবার নিজের নম্বর দিয়ে রাখতে পারেন, পার্সেল এলে তারাই ফোন করবে। বারবার জিজ্ঞেস করাকে বলে polling। নম্বর দিয়ে রাখাটা হলো webhook, আর আপনার নম্বর হলো তার ঠিকানা।
@@importance
Automation-এর কাজ হলো সঙ্গে সঙ্গে সাড়া দেওয়া, হাজারবার খালি হাতে জিজ্ঞেস করা নয়। কেউ একটি ফরম পূরণ করলে কয়েক সেকেন্ডেই তার তথ্য sheet-এ চলে যায়, আর তার কাছে ইমেইলও চলে যায়।
@@theory
- **ঠিকানা:** যে বার্তা পাঠাবে, তাকে আপনার server বা automation টুলের একটি URL দিয়ে রাখেন।
- **ঘটনা:** কিছু একটা ঘটে, যেমন টাকা জমা হলো।
- **বার্তা:** সে আপনার ঠিকানায় একটি HTTP \`POST\` পাঠায়, সাধারণত JSON-সহ।
- **উত্তর:** আপনি তাড়াতাড়ি status 200 ফেরত দেন। না দিলে বেশির ভাগ সেবা পরে আবার পাঠায়।

নতুনরা প্রায়ই সব কাজ শেষ করে তারপর উত্তর দেন। ততক্ষণে অন্য পক্ষ অপেক্ষা ছেড়ে দিয়ে একই বার্তা আবার পাঠায়।
@@example
একটি পেমেন্ট সেবা এই বার্তাটি পাঠাল:

\`\`\`json
{ "id": "evt_81", "type": "payment.paid", "order": 42, "amount": 750 }
\`\`\`

1. আপনার ঠিকানা বার্তাটি পায়, আর যাচাই করে এটি সত্যিই পেমেন্ট সেবা থেকে এসেছে কি না।
2. \`evt_81\` আগে এসেছে কি না দেখে। এটি নতুন, তাই মনে রাখে।
3. সঙ্গে সঙ্গে 200 উত্তর দেয়।
4. এরপর 42 নম্বর অর্ডারে টাকা পাওয়া গেছে বলে লেখে, আর রসিদ পাঠায়।
@@cases
- **একটি ফরম বা দোকান থেকে automation শুরু হবে:** webhook।
- **GitHub আপনার server-কে জানাবে যে push হয়েছে:** webhook। যেমন এরপর test শুরু হয়।
@@exceptions
- **যে সেবা থেকে খবর চান, তার webhook নেই:** তখন সময় ধরে তার API-কে জিজ্ঞেস করুন, যেমন প্রতি দশ মিনিটে একবার।
- **আপনার প্রোগ্রাম শুধু নিজের PC-তে চলে:** বাইরে থেকে কেউ সেখানে পৌঁছাতে পারে না। একটি public ঠিকানা বা automation টুল লাগবে।
@@practice
একটি ক্লিনিক অনলাইন ফরমে সিরিয়াল নেয়। Webhook প্রতিটি অনুরোধ ক্যালেন্ডারে লেখে আর SMS পাঠায়, অথচ কম্পিউটারের সামনে কেউ বসে নেই।
@@check
আপনার প্রথম উত্তরটি হারিয়ে যাওয়ায় একই বার্তা দুবার এল। উদাহরণের কোন ধাপটি রসিদ দুবার যাওয়া আটকায়?
`,deep:`
@@kind answer
@@answer
**একটু কঠিন প্রশ্ন: বার্তাটি কি আসল?** আপনার ঠিকানা সবার জন্য খোলা। তাই যে কেউ লিখে পাঠাতে পারে, "42 নম্বর অর্ডারের টাকা দেওয়া হয়েছে"। এজন্য ভালো সেবাগুলো বার্তায় সই করে দেয়।

\`\`\`javascript
const crypto = require("node:crypto");
const secret = "shared-secret";
const sign = text => crypto.createHmac("sha256", secret).update(text).digest("hex");

const body = '{"order":42,"amount":750}';
const signature = sign(body);              // the sender adds this
const forged = '{"order":42,"amount":1}';  // changed on the way

console.log(sign(body) === signature);   // true
console.log(sign(forged) === signature); // false
\`\`\`

1. দুই পক্ষই একটি গোপন secret জানে। এটি কখনো পাঠানো হয় না।
2. যে পাঠায়, সে বার্তা আর secret মিলিয়ে একটি signature বের করে।
3. যে পায়, সে আবার হিসাব করে মেলায়। বার্তার একটি অক্ষর বদলালেও signature মেলে না।
4. আসল প্রোগ্রামে মেলানোর জন্য \`crypto.timingSafeEqual\` ব্যবহার করুন। আর \`JSON.parse\` করার আগের হুবহু লেখাটি নিন।
@@reason
**বেশির ভাগ webhook "অন্তত একবার" পৌঁছায়।** মানে একই বার্তা দুবার আসতে পারে, আবার "পাঠানো হয়েছে" খবরটি "টাকা দেওয়া হয়েছে"-র আগেও আসতে পারে। তাই প্রতিটি ঘটনার id রেখে দিন, আর আগে দেখা হলে বাদ দিন। ক্রম জরুরি হলে বার্তার ওপর ভরসা না করে API থেকে এখনকার অবস্থা জেনে নিন।
@@exceptions
- **আপনার server বন্ধ ছিল:** সেবাটি কতক্ষণ ধরে আবার চেষ্টা করে, জেনে নিন। দিনে একবার দুই দিকের হিসাব মেলান, তাহলে কিছু হারাবে না।
- **Secret কোডের ভেতরে লিখবেন না।** Environment variable-এ বা টুলের নিরাপদ জায়গায় রাখুন।
@@check
Webhook-এর ঠিকানাটি গোপন রাখলেই কেন যথেষ্ট হয় না?
`}},
];
