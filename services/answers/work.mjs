// Prepared answers: design, video, marketing, product, testing, Git and language models.
export default [
{id:'ux-ui',ask:['ux ui','ui ux'],around:'design designer',
en:{first:`
@@kind compare
@@answer
**UX** (user experience) is about whether people reach their goal easily. **UI** (user interface) is about what they see and touch on the way: buttons, colours, text and spacing.
@@names
UX | UI
@@row
Main question | does it solve the problem without trouble? | is it clear, readable and consistent?
@@row
Typical work | interviews, user flows, tests | layout, colours, components, states
@@row
Typical result | a flow or a wireframe | a finished screen and a component library
@@row
How you check it | can people finish the task? | do they understand each element at once?
@@example
An app for doctor's appointments (made-up figures): 40 of 100 people give up while booking.
- **UX finding:** people must create an account before they can see free times. The team moves this step to the end. Now 15 of 100 give up.
- **UI finding:** the button "Next" is light grey on white, and some people think it is switched off. With a strong colour and the text "Choose a time" it is clear.

A more beautiful button would not have solved the first problem, and a better flow would not have solved the second.
@@cases
- **People leave in the middle of a process:** start with UX. Watch five people doing it.
- **People ask "where do I click?":** look at the UI, at contrast, size and labels.
- **A small team:** one person often does both, but should still ask both questions one after the other.
@@exceptions
- The border is not sharp. The words on a button belong to both.
- Good UX does not always mean fewer clicks. Before deleting data or paying, one extra step protects people.
`,deep:`
@@kind answer
@@answer
**A harder example: improve one form step by step.** A shop asks for 14 fields in its checkout.

1. **Watch, do not ask for opinions.** Give five people the task "buy this lamp", and stay silent. Write down where they stop. Four of the five stop at "Company name".
2. **Ask what each field is for.** Eight are really needed for delivery and payment. 14 - 8 = 6 fields go away or become optional.
3. **Order the rest** the way people think: contact, address, payment. This is still UX, and it can be drawn with a pencil.
4. **Now the UI:** the label stands above the field, and one column is used. An error stands next to its field and says what to do: "The phone number needs 11 digits", not "Invalid input".
5. **Design every state:** empty, being filled in, wrong, loading, done. Beginners often draw only the perfect screen.
6. **Test again** with other people and the same task.
@@reason
**What people do counts more than what they say.** Many say "looks good" to be polite. That is why a test uses a real task and measures: finished or not, how long, how many mistakes.
@@exceptions
- **Five people find many problems, but they prove no percentage.** To say "15% fewer give up" you need many visitors.
- **Accessibility is part of both.** Normal text needs a contrast of at least 4.5:1 (WCAG level AA), and everything must work with the keyboard.
@@check
People finish a task quickly, but they choose the wrong plan and complain later. Is that good UX? What would you change?
`},
bn:{first:`
@@kind compare
@@answer
**UX** (user experience) দেখে, মানুষ সহজে তার কাজটি শেষ করতে পারছে কি না। **UI** (user interface) হলো সেই পথে মানুষ যা দেখে আর ছোঁয়: বাটন, রং, লেখা আর ফাঁকা জায়গা।
@@names
UX | UI
@@row
মূল প্রশ্ন | ঝামেলা ছাড়া সমস্যা মিটছে কি? | সব পরিষ্কার, পড়া যায় আর এক রকম কি?
@@row
সাধারণ কাজ | মানুষের সঙ্গে কথা বলা, ধাপ সাজানো, পরীক্ষা | layout, রং, component, নানা অবস্থা
@@row
শেষে যা তৈরি হয় | কাজের ধাপ বা wireframe | তৈরি পর্দা আর component library
@@row
যেভাবে যাচাই করবেন | মানুষ কাজটি শেষ করতে পারে কি? | প্রতিটি জিনিস দেখেই বোঝে কি?
@@example
ডাক্তারের সিরিয়াল নেওয়ার একটি অ্যাপ (বানানো সংখ্যা): 100 জনের 40 জনই মাঝপথে ছেড়ে দেয়।
- **UX-এর সমস্যা:** ফাঁকা সময় দেখার আগেই account খুলতে হয়। টিম এই ধাপটি শেষে নিয়ে গেল। এখন ছেড়ে দেয় 100 জনে 15 জন।
- **UI-এর সমস্যা:** "Next" বাটনটি সাদার ওপর হালকা ধূসর, তাই কেউ কেউ ভাবে সেটি বন্ধ। গাঢ় রং আর "সময় বেছে নিন" লেখা দিলে সব পরিষ্কার হয়।

সুন্দর বাটন দিয়ে প্রথম সমস্যাটি মিটত না, আবার ভালো ধাপ দিয়ে দ্বিতীয়টি মিটত না।
@@cases
- **মানুষ কাজের মাঝপথে চলে যায়:** UX দিয়ে শুরু করুন। পাঁচজনকে কাজটি করতে দিয়ে দেখুন।
- **মানুষ জিজ্ঞেস করে "কোথায় চাপব?":** UI দেখুন, বিশেষ করে রঙের তফাত, আকার আর লেখা।
- **ছোট টিম:** একজনই প্রায়ই দুটি কাজ করেন। তবু দুটি প্রশ্ন আলাদা করে, একটির পরে একটি ভাবা উচিত।
@@exceptions
- দুটির সীমানা খুব স্পষ্ট নয়। বাটনের লেখাটি দুটিরই অংশ।
- ভালো UX মানেই কম ক্লিক নয়। ডেটা মোছা বা টাকা দেওয়ার আগে বাড়তি একটি ধাপ মানুষকে ভুল থেকে বাঁচায়।
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: একটি ফরম ধাপে ধাপে ভালো করা।** একটি দোকান টাকা দেওয়ার সময় 14টি ঘর পূরণ করতে বলে।

1. **মতামত না চেয়ে দেখুন।** পাঁচজনকে বলুন, "এই ল্যাম্পটি কিনুন", তারপর চুপ থাকুন। কোথায় আটকায়, লিখে রাখুন। পাঁচজনের চারজনই "কোম্পানির নাম" ঘরে থেমে গেল।
2. **প্রতিটি ঘর কেন লাগে, জিজ্ঞেস করুন।** পৌঁছানো আর টাকা দেওয়ার জন্য সত্যিই লাগে আটটি। তাই 14 - 8 = 6টি ঘর বাদ যায়, অথবা না দিলেও চলে।
3. **বাকিগুলো সাজান** মানুষ যেভাবে ভাবে সেভাবে: যোগাযোগ, ঠিকানা, টাকা। এ পর্যন্ত UX, পেনসিল দিয়েও আঁকা যায়।
4. **এবার UI:** ঘরের নাম থাকবে ঘরের ওপরে, আর সব ঘর এক কলামে। ভুল হলে লেখাটি থাকবে সেই ঘরের পাশেই, আর কী করতে হবে তা বলবে। যেমন "ফোন নম্বরে 11টি সংখ্যা লাগবে", শুধু "ভুল হয়েছে" নয়।
5. **সব অবস্থার নকশা করুন:** খালি, লেখা চলছে, ভুল হয়েছে, অপেক্ষা চলছে, শেষ। নতুনরা প্রায়ই শুধু নিখুঁত পর্দাটি আঁকেন।
6. **আবার পরীক্ষা করুন,** অন্য মানুষ দিয়ে, একই কাজ দিয়ে।
@@reason
**মানুষ কী বলে, তার চেয়ে কী করে সেটি বেশি জরুরি।** অনেকেই ভদ্রতা করে বলে, "ভালো হয়েছে"। তাই পরীক্ষায় আসল একটি কাজ দেওয়া হয়। তারপর দেখা হয় শেষ করতে পারল কি না, কত সময় লাগল আর কয়টি ভুল হলো।
@@exceptions
- **পাঁচজন দিয়ে অনেক সমস্যা ধরা পড়ে, কিন্তু কোনো শতাংশ প্রমাণ হয় না।** "15% কম মানুষ ছেড়ে দিচ্ছে" বলতে হলে অনেক দর্শক লাগে।
- **সবার ব্যবহারের সুবিধা (accessibility) দুটিরই অংশ।** সাধারণ লেখার জন্য রঙের contrast অন্তত 4.5:1 হতে হয় (WCAG level AA), আর সবকিছু keyboard দিয়েও চলা চাই।
@@check
মানুষ খুব দ্রুত কাজ শেষ করছে, কিন্তু ভুল প্ল্যান বেছে নিয়ে পরে অভিযোগ করছে। এটি কি ভালো UX? আপনি কী বদলাবেন?
`}},

{id:'vector-raster',ask:['vector raster','vector bitmap'],around:'image images graphic graphics design file',
en:{first:`
@@kind compare
@@answer
A **raster** image is a grid of coloured dots (pixels). A **vector** image is a set of instructions for shapes and lines. So a vector stays sharp at any size, while a raster image becomes blurred when you enlarge it.
@@names
Vector | Raster
@@row
Made of | points, lines and fills | pixels
@@row
When enlarged | stays sharp | becomes blurred or shows squares
@@row
Good for | logos, icons, letters | photos, soft colour changes
@@row
Usual files | SVG, AI, and PDF with vector shapes | JPG, PNG, WebP
@@example
A logo is 300 pixels wide in the file and must go onto a poster at 3,000 pixels.
- **Raster:** each pixel must cover 10 × 10 = 100 pixels of the poster. The edges look like stairs or become soft.
- **Vector:** the computer draws the same curves again at the new size. The edges are sharp.

The vector file does not store dots but the shape, so there is nothing to stretch.
@@cases
- **Logo:** always draw it as a vector, and export PNG copies when a site needs them.
- **Photo of a product:** raster. JPG or WebP for the web.
- **Picture with a transparent background and hard edges:** SVG if it consists of shapes, otherwise PNG.
@@exceptions
- A photo placed inside an SVG or PDF file is still raster. The file ending alone proves nothing.
- Automatic tracing turns a raster image into a vector, but with photos the result is thousands of shapes and rarely looks good.
`,deep:`
@@kind answer
@@answer
**A harder example: how many pixels does a print need?** Print shops often ask for 300 pixels per inch (ppi) at the final size.

1. A flyer is 21 cm wide. One inch is 2.54 cm, so 21 / 2.54 = 8.27 inches.
2. The photo needs 8.27 × 300 = 2481 pixels of width.
3. Your photo has 1,200 pixels. That gives 1200 / 8.27 = 145 ppi. From close up it will look soft.
4. Ways out: use a larger original, or print the photo smaller. At 300 ppi it reaches 1200 / 300 = 4 inches, and 4 × 2.54 = 10.16 cm.
5. Writing "300 ppi" into the file does not help, because no new pixels appear. Enlarging by software invents pixels, but not real details.
@@reason
**File size follows a different logic.** A raster file grows with the number of pixels. A vector file grows with the number of shapes. A simple icon as SVG is tiny, while a detailed map as SVG can be larger and slower than a PNG.
@@exceptions
- **Large posters** are seen from far away, so 100 to 150 ppi is often enough. Ask the print shop.
- **Fonts:** turn letters into outlines before you give a logo away, otherwise another computer may replace the font.
- **SVG on the web can contain scripts.** Clean files that users upload.
@@check
A customer sends a logo as a JPG with 200 pixels and wants it on a van. What do you ask for, and what do you do if there is nothing else?
`},
bn:{first:`
@@kind compare
@@answer
**Raster** ছবি তৈরি হয় ছোট ছোট রঙিন ঘর বা pixel দিয়ে। **Vector** ছবি হলো আকৃতি আর রেখা আঁকার নির্দেশ। তাই vector যত বড়ই করুন ঝকঝকে থাকে, আর raster বড় করলে ঝাপসা হয়ে যায়।
@@names
Vector | Raster
@@row
যা দিয়ে তৈরি | বিন্দু, রেখা আর রং | pixel
@@row
বড় করলে | ঝকঝকে থাকে | ঝাপসা হয় বা চারকোনা ঘর দেখা যায়
@@row
যেখানে মানায় | লোগো, আইকন, অক্ষর | ছবি, নরম রঙের বদল
@@row
সাধারণ ফাইল | SVG, AI, আর vector আকৃতির PDF | JPG, PNG, WebP
@@example
একটি লোগো ফাইলে 300 pixel চওড়া, কিন্তু পোস্টারে 3,000 pixel লাগবে।
- **Raster:** একটি pixel দিয়ে পোস্টারের 10 × 10 = 100টি pixel ঢাকতে হয়। তাই কিনারা সিঁড়ির মতো বা ঝাপসা দেখায়।
- **Vector:** কম্পিউটার একই রেখাগুলো নতুন মাপে আবার আঁকে। তাই কিনারা ঝকঝকে থাকে।

Vector ফাইলে ঘর নয়, আকৃতিটি লেখা থাকে। তাই টেনে বড় করার কিছু নেই।
@@cases
- **লোগো:** সব সময় vector-এ আঁকুন। সাইটের জন্য লাগলে সেখান থেকে PNG বের করুন।
- **পণ্যের ছবি:** raster। ওয়েবের জন্য JPG বা WebP।
- **পেছনটা স্বচ্ছ আর কিনারা স্পষ্ট এমন ছবি:** শুধু আকৃতি দিয়ে তৈরি হলে SVG, না হলে PNG।
@@exceptions
- SVG বা PDF ফাইলের ভেতরে ছবি বসালে সেটি raster-ই থাকে। শুধু ফাইলের নাম দেখে কিছু বোঝা যায় না।
- Raster ছবি থেকে নিজে নিজে vector বানানো যায় (tracing)। কিন্তু ফটোর বেলায় হাজার হাজার আকৃতি তৈরি হয়, দেখতেও সাধারণত ভালো হয় না।
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: ছাপাতে কত pixel লাগে?** ছাপাখানা সাধারণত আসল মাপে প্রতি ইঞ্চিতে 300 pixel (ppi) চায়।

1. একটি ফ্লায়ার 21 cm চওড়া। এক ইঞ্চি হলো 2.54 cm, তাই 21 / 2.54 = 8.27 ইঞ্চি।
2. ছবিটি চওড়ায় হতে হবে 8.27 × 300 = 2481 pixel।
3. আপনার ছবি 1,200 pixel। তাহলে পাওয়া যায় 1200 / 8.27 = 145 ppi। কাছ থেকে দেখলে ঝাপসা লাগবে।
4. উপায় দুটি: বড় মাপের আসল ছবি নিন, অথবা ছোট করে ছাপান। 300 ppi-তে এটি হয় 1200 / 300 = 4 ইঞ্চি, মানে 4 × 2.54 = 10.16 cm।
5. ফাইলে শুধু "300 ppi" লিখে দিলে লাভ নেই, কারণ তাতে নতুন pixel আসে না। Software দিয়ে বড় করলে pixel বাড়ে, কিন্তু আসল খুঁটিনাটি বাড়ে না।
@@reason
**ফাইল কত বড় হবে, তার নিয়ম আলাদা।** Raster ফাইল বড় হয় pixel বাড়লে। Vector ফাইল বড় হয় আকৃতি বাড়লে। তাই ছোট একটি আইকন SVG-তে খুব হালকা। কিন্তু খুঁটিনাটি ভরা একটি মানচিত্র SVG-তে PNG-র চেয়েও ভারী আর ধীর হতে পারে।
@@exceptions
- **বড় পোস্টার** দূর থেকে দেখা হয়, তাই 100 থেকে 150 ppi-ও প্রায়ই যথেষ্ট। ছাপাখানাকে জিজ্ঞেস করে নিন।
- **Font:** লোগো কাউকে দেওয়ার আগে অক্ষরগুলোকে outline বানিয়ে দিন। না হলে অন্য কম্পিউটারে font বদলে যেতে পারে।
- **ওয়েবে SVG-র ভেতরে script থাকতে পারে।** ব্যবহারকারীর দেওয়া ফাইল পরিষ্কার করে নিন।
@@check
একজন ক্রেতা 200 pixel-এর JPG লোগো পাঠিয়ে বললেন, গাড়ির গায়ে লাগাতে হবে। আপনি কী চাইবেন? আর কিছু না থাকলে কী করবেন?
`}},

{id:'frame-rate',ask:['frame rate','fps','framerate','frame rate fps'],around:'video editing',
en:{first:`
@@kind concept
@@what
The **frame rate** says how many single pictures a video shows in one second. It is written as fps, frames per second.
@@basis
Draw a figure on the corner of each page of a notebook and flip through it. With few pages the figure jumps, with many it moves smoothly. The pages are the frames, and how many you flip in a second is the frame rate.
@@importance
If the clips and the project do not fit together, the picture jerks when the camera moves. And if you only notice after editing, all cuts may have to be corrected.
@@theory
- **24 fps:** the look of cinema films.
- **25 or 30 fps:** normal videos and television, depending on the country.
- **50 or 60 fps:** sport and games, where fast movement should be clear.
- **Shutter time:** a common starting point is half the time of a frame, at 25 fps about 1/50 second. Then movement looks natural.

Beginners most often mix clips with different frame rates without checking the project setting.
@@example
A video is 20 seconds long at 25 fps.

1. It contains 20 × 25 = 500 frames.
2. You film with 50 fps and play it at 25 fps. Each second of filming now takes 50 / 25 = 2 seconds: slow motion at half speed, and still smooth.
3. If you slow down a normal 25 fps clip in the same way, only 12.5 new pictures are left for each second. It jerks.
@@cases
- **An interview or a story:** 24 or 25 fps.
- **Slow motion planned:** film with 100 or 120 fps, and edit at 25 or 30.
- **A screen recording of a game:** 60 fps.
@@exceptions
- **More is not always better.** 60 fps in a film looks to many people like a television show, and the file becomes larger.
- **Lamps can flicker:** with 50 Hz mains, as in Bangladesh, 25 or 50 fps and a shutter of 1/50 or 1/100 help.
@@practice
A wedding team films the speeches at 25 fps, and the dance at 100 fps, so that single moments can be shown four times slower.
@@check
You want to show a jump five times slower in a 24 fps video. With what frame rate must you film at least?
`,deep:`
@@kind answer
@@answer
**A harder example: a 30 fps clip in a 25 fps project.** One second of the clip has 30 pictures, but the project shows only 25.

1. **Leave out pictures:** 30 - 25 = 5 in each second disappear, so every sixth one. The speed stays right, but in a smooth camera movement you see small jumps.
2. **Play all pictures:** the clip becomes slower. 1 second then takes 30 / 25 = 1.2 seconds. This looks smooth, but speech sounds wrong. It is good for pictures without sound.
3. **Calculate new pictures between them** (optical flow): often smooth, but hands and edges can look strange. Check every place.

The best way comes earlier: agree on one frame rate before filming, and set the same in every camera and phone.
@@reason
**Phones often record with a variable frame rate.** They take fewer pictures in the dark, for example. In long clips picture and sound can then drift apart. Convert such files to a constant frame rate before you edit them.
@@exceptions
- **23.976 and 29.97 are not typing mistakes.** They come from American television. 24 and 23.976 differ by about 0.1%, and after an hour that is 3.6 seconds.
- **Exporting a 25 fps project with 60 fps does not make it smoother.** The same pictures are only repeated.
@@check
You film a dance at 50 fps and want normal speed with sound at 25 fps. What happens to every second picture, and is that a problem?
`},
bn:{first:`
@@kind concept
@@what
**Frame rate** বলে দেয়, একটি ভিডিও প্রতি সেকেন্ডে কতটি আলাদা ছবি দেখায়। একে লেখা হয় fps, মানে frames per second।
@@basis
খাতার প্রতিটি পাতার কোণে একটি করে ছবি এঁকে দ্রুত পাতা উল্টান। পাতা কম হলে ছবিটি লাফায়, বেশি হলে মসৃণভাবে নড়ে। পাতাগুলো হলো frame, আর সেকেন্ডে কয়টি পাতা উল্টালেন সেটি frame rate।
@@importance
ক্লিপ আর project-এর frame rate না মিললে ক্যামেরা নড়ার সময় ছবি ঝাঁকুনি দেয়। সম্পাদনা শেষ হওয়ার পরে তা চোখে পড়লে সব কাট আবার ঠিক করতে হতে পারে।
@@theory
- **24 fps:** সিনেমার চেনা চেহারা।
- **25 বা 30 fps:** সাধারণ ভিডিও আর টেলিভিশন, দেশ ভেদে আলাদা।
- **50 বা 60 fps:** খেলা আর গেম, যেখানে দ্রুত নড়াচড়া পরিষ্কার দেখা চাই।
- **Shutter-এর সময়:** শুরুতে এক frame-এর অর্ধেক সময় ধরুন, 25 fps-এ মোটামুটি 1/50 সেকেন্ড। তাহলে নড়াচড়া স্বাভাবিক দেখায়।

নতুনরা প্রায়ই project-এর setting না দেখে আলাদা frame rate-এর ক্লিপ একসঙ্গে বসিয়ে দেন।
@@example
একটি ভিডিও 20 সেকেন্ড লম্বা, 25 fps।

1. এতে আছে 20 × 25 = 500টি frame।
2. আপনি 50 fps-এ ধারণ করে 25 fps-এ চালালেন। এক সেকেন্ডের দৃশ্য এখন 50 / 25 = 2 সেকেন্ড ধরে চলে। এটি অর্ধেক গতির slow motion, তবু মসৃণ।
3. সাধারণ 25 fps-এর ক্লিপ একইভাবে ধীর করলে প্রতি সেকেন্ডে নতুন ছবি থাকে মাত্র 12.5টি। তাই ঝাঁকুনি দেয়।
@@cases
- **সাক্ষাৎকার বা গল্প:** 24 বা 25 fps।
- **Slow motion লাগবে:** 100 বা 120 fps-এ ধারণ করুন, 25 বা 30-এ সম্পাদনা করুন।
- **গেমের পর্দা ধারণ:** 60 fps।
@@exceptions
- **বেশি হলেই ভালো নয়।** 60 fps-এর সিনেমা অনেকের কাছে টিভির অনুষ্ঠানের মতো লাগে, ফাইলও বড় হয়।
- **বাতি কাঁপতে পারে:** বাংলাদেশের মতো 50 Hz বিদ্যুতে 25 বা 50 fps আর 1/50 বা 1/100 shutter নিলে সমস্যা কমে।
@@practice
একটি বিয়ের ভিডিও টিম বক্তৃতা ধারণ করে 25 fps-এ, আর নাচ 100 fps-এ। তাই নাচের কিছু মুহূর্ত চার গুণ ধীরে দেখানো যায়।
@@check
24 fps-এর ভিডিওতে একটি লাফ পাঁচ গুণ ধীরে দেখাতে চান। অন্তত কত fps-এ ধারণ করতে হবে?
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: 25 fps-এর project-এ 30 fps-এর ক্লিপ।** ক্লিপের এক সেকেন্ডে আছে 30টি ছবি, কিন্তু project দেখায় মাত্র 25টি।

1. **কিছু ছবি বাদ দেওয়া:** প্রতি সেকেন্ডে 30 - 25 = 5টি, মানে প্রতি ষষ্ঠ ছবিটি বাদ যায়। গতি ঠিক থাকে, কিন্তু ক্যামেরা মসৃণভাবে ঘুরলে ছোট ছোট লাফ চোখে পড়ে।
2. **সব ছবি দেখানো:** ক্লিপটি ধীর হয়ে যায়। 1 সেকেন্ড চলে 30 / 25 = 1.2 সেকেন্ড ধরে। দেখতে মসৃণ, কিন্তু কথা শুনতে অদ্ভুত লাগে। শব্দ ছাড়া দৃশ্যের জন্য ভালো।
3. **মাঝের ছবি হিসাব করে বানানো** (optical flow): অনেক সময় মসৃণ হয়, তবে হাত বা কিনারা অদ্ভুত দেখাতে পারে। প্রতিটি জায়গা দেখে নিন।

সবচেয়ে ভালো উপায়টি আরও আগে: ধারণের আগে একটি frame rate ঠিক করুন, আর সব ক্যামেরা আর ফোনে সেটিই দিন।
@@reason
**ফোন প্রায়ই বদলাতে থাকা frame rate-এ ধারণ করে।** যেমন অন্ধকারে কম ছবি তোলে। লম্বা ক্লিপে তখন ছবি আর শব্দ ধীরে ধীরে আলাদা হয়ে যেতে পারে। তাই সম্পাদনার আগে এসব ফাইল নির্দিষ্ট frame rate-এ বদলে নিন।
@@exceptions
- **23.976 আর 29.97 লেখার ভুল নয়।** এগুলো এসেছে আমেরিকার টেলিভিশন থেকে। 24 আর 23.976-এর তফাত মোটামুটি 0.1%, এক ঘণ্টা পরে সেটি হয় 3.6 সেকেন্ড।
- **25 fps-এর project 60 fps-এ export করলে মসৃণ হয় না।** একই ছবি শুধু বারবার দেখানো হয়।
@@check
আপনি 50 fps-এ একটি নাচ ধারণ করেছেন, আর 25 fps-এ শব্দসহ স্বাভাবিক গতিতে দেখাতে চান। প্রতি দ্বিতীয় ছবিটির কী হবে? সেটি কি সমস্যা?
`}},

{id:'seo',ask:['seo','search engine optimization','search engine optimisation'],around:'digital marketing google',
en:{first:`
@@kind concept
@@what
**SEO** (search engine optimisation) means improving a website so that people find it through the unpaid results of a search engine.
@@basis
A library has a thousand books. The librarian recommends those whose title fits the question, whose content is good, and which other readers mention. Your page is the book, and the search engine is the librarian. SEO makes the title clear, the content helpful and the book easy to find on the shelf.
@@importance
An advert stops bringing visitors when you stop paying. A page that answers a real question well can bring visitors for a long time. But it usually takes weeks or months until you see the effect.
@@theory
- **Crawl and index:** the search engine must be able to open the page and store it.
- **Fit the intention:** somebody who types "how to repair a bike tyre" wants a guide, not a shop page.
- **Content:** answer the question completely and from your own experience.
- **Technique and trust:** quick, readable on the phone, and linked by other good sites.

Beginners most often repeat the same keyword again and again. This makes the text worse and does not help.
@@example
A small bakery in Dhaka (made-up).

1. **Before:** the page has the title "Home" and one photo. Nobody finds it with "birthday cake Dhaka".
2. **After:** one page about birthday cakes with the title "Birthday cakes in Dhaka, delivered the same day", with prices, photos, the delivery area and answers to common questions.
3. **Measure:** in Google Search Console it was shown 2,000 times in a month and clicked 60 times. The click rate is 60 / 2000 = 0.03, so 3%.
4. **Next step:** make the title and the short description clearer, and compare the next month.
@@cases
- **A local shop:** a complete Google Business Profile with opening hours and reviews.
- **A blog:** one page for each real question of the readers.
- **An online shop:** clear category pages, and own product texts instead of the manufacturer's.
@@exceptions
- **You need visitors this week:** advertising works at once, SEO does not.
- **Nobody searches for your new product yet:** first make it known in other ways.
- **Nobody can promise first place.** The rules are not public, and they change.
@@practice
A travel agency looks in Search Console for the questions through which people come, and extends the pages that are shown often but clicked rarely.
@@check
A page is shown 5,000 times and clicked 10 times. What would you look at first: the content of the page, or its title and description?
`,deep:`
@@kind answer
@@answer
**A harder example: visitors fall by 40%. What now?** Do not rewrite texts at once. First find the place.

1. **Is the measurement right?** Compare Search Console with your statistics program. If only one of them falls, perhaps the counting code is missing.
2. **All pages or only some?** If all of them fall on the same day, suspect technique: a \`noindex\` left over from a test, a wrong \`robots.txt\`, or a move without redirects.
3. **Shown less, or clicked less?** Shown as often but clicked less: something above your result has changed, or your title no longer fits. Shown less: other pages rank higher, or people search less.
4. **Season?** Compare with the same month of last year, not only with the month before.
5. **Then change one thing,** write down the date, and wait several weeks. Otherwise you never learn what helped.
@@reason
**\`robots.txt\` and \`noindex\` are not the same.** \`robots.txt\` forbids opening the page, but its address can still appear if others link to it. \`noindex\` keeps a page out of the results. But the search engine must be allowed to open the page to read this. So do not use both for the same page.
@@exceptions
- **Moving a page:** a permanent redirect (301) from each old address to the matching new one. Sending everything to the home page loses visitors.
- **The same content at several addresses:** name the main one with \`rel="canonical"\`.
- **Buying links** is against Google's rules and can harm the site.
@@check
Your page is blocked in \`robots.txt\` and has \`noindex\`. Why can its address still appear in the results?
`},
bn:{first:`
@@kind concept
@@what
**SEO** (search engine optimisation) মানে একটি ওয়েবসাইটকে এমনভাবে ভালো করা, যাতে মানুষ search engine-এর বিনা পয়সার ফলাফল থেকেই সেটি খুঁজে পায়।
@@basis
একটি লাইব্রেরিতে হাজার বই আছে। লাইব্রেরিয়ান সেই বইগুলোর কথাই বলেন, যেগুলোর নাম প্রশ্নের সঙ্গে মেলে, ভেতরটা ভালো, আর অন্য পাঠকেরাও যার কথা বলে। আপনার পেজ হলো বইটি, আর search engine হলো লাইব্রেরিয়ান। SEO-র কাজ হলো বইয়ের নাম পরিষ্কার করা, ভেতরটা কাজের করা, আর তাকে সহজে পাওয়ার ব্যবস্থা করা।
@@importance
বিজ্ঞাপনে টাকা দেওয়া বন্ধ করলে দর্শক আসাও বন্ধ হয়। কিন্তু একটি পেজ আসল কোনো প্রশ্নের ভালো উত্তর দিলে অনেক দিন ধরে দর্শক আনতে পারে। তবে ফল দেখতে সাধারণত কয়েক সপ্তাহ বা কয়েক মাস লাগে।
@@theory
- **খুঁজে পাওয়া আর জমা রাখা:** search engine যেন পেজটি খুলতে আর মনে রাখতে পারে।
- **মানুষ কী চায় তা মেলানো:** যে লেখে "সাইকেলের টায়ার কীভাবে সারাব", সে নিয়ম জানতে চায়, দোকান নয়।
- **লেখা:** প্রশ্নের পুরো উত্তর দিন, নিজের অভিজ্ঞতা থেকে।
- **প্রযুক্তি আর বিশ্বাস:** পেজ দ্রুত খোলা চাই, ফোনে পড়া যাওয়া চাই, আর অন্য ভালো সাইট থেকে লিংক থাকা চাই।

নতুনরা প্রায়ই একই keyword বারবার লেখেন। এতে লেখা খারাপ হয়, লাভও হয় না।
@@example
ঢাকার ছোট একটি বেকারি (বানানো ঘটনা)।

1. **আগে:** পেজের নাম "Home", ভেতরে একটি ছবি। "জন্মদিনের কেক ঢাকা" লিখে কেউ এটি খুঁজে পায় না।
2. **পরে:** শুধু জন্মদিনের কেক নিয়ে একটি পেজ। নাম "ঢাকায় জন্মদিনের কেক, অর্ডারের দিনেই ডেলিভারি"। ভেতরে দাম, ছবি, কোথায় কোথায় ডেলিভারি হয় আর সাধারণ প্রশ্নের উত্তর।
3. **মেপে দেখা:** Google Search Console বলছে, এক মাসে পেজটি 2,000 বার দেখানো হয়েছে, ক্লিক হয়েছে 60 বার। ক্লিকের হার 60 / 2000 = 0.03, মানে 3%।
4. **এরপর:** পেজের নাম আর ছোট বর্ণনা আরও পরিষ্কার করুন, তারপর পরের মাসের সঙ্গে মেলান।
@@cases
- **এলাকার দোকান:** Google Business Profile পুরোটা পূরণ করুন, খোলার সময় আর রিভিউসহ।
- **ব্লগ:** পাঠকের প্রতিটি আসল প্রশ্নের জন্য একটি করে পেজ।
- **অনলাইন দোকান:** পরিষ্কার বিভাগের পেজ, আর কোম্পানির লেখা copy না করে নিজের লেখা বর্ণনা।
@@exceptions
- **এই সপ্তাহেই দর্শক লাগবে:** বিজ্ঞাপনে সঙ্গে সঙ্গে কাজ হয়, SEO-তে হয় না।
- **আপনার নতুন পণ্যটি এখনো কেউ খোঁজে না:** আগে অন্যভাবে মানুষকে জানান।
- **প্রথম স্থানের কথা কেউ দিতে পারে না।** নিয়মগুলো পুরোপুরি প্রকাশ করা নেই, আর বদলায়ও।
@@practice
একটি ভ্রমণ কোম্পানি Search Console-এ দেখে মানুষ কোন প্রশ্ন লিখে আসে। যে পেজগুলো বেশি দেখানো হয় কিন্তু কম ক্লিক পড়ে, সেগুলো আগে ঠিক করে।
@@check
একটি পেজ 5,000 বার দেখানো হয়েছে, ক্লিক পড়েছে 10 বার। আগে কী দেখবেন: পেজের ভেতরের লেখা, নাকি তার নাম আর বর্ণনা?
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: দর্শক 40% কমে গেছে। এখন কী করবেন?** সঙ্গে সঙ্গে লেখা বদলাবেন না। আগে সমস্যার জায়গাটি খুঁজুন।

1. **মাপ কি ঠিক আছে?** Search Console আর আপনার হিসাবের প্রোগ্রাম মিলিয়ে দেখুন। শুধু একটিতে কমলে হয়তো গোনার কোডটিই নেই।
2. **সব পেজে, নাকি কয়েকটিতে?** একই দিনে সব পেজে কমলে প্রযুক্তির দিকটা দেখুন। হয়তো পরীক্ষার সময়ের \`noindex\` রয়ে গেছে, \`robots.txt\` ভুল, বা redirect ছাড়াই ঠিকানা বদলেছে।
3. **কম দেখানো হচ্ছে, নাকি কম ক্লিক পড়ছে?** আগের মতোই দেখানো হচ্ছে কিন্তু ক্লিক কম: আপনার ওপরে কিছু বদলেছে, অথবা পেজের নামটি আর মানায় না। কম দেখানো হচ্ছে: অন্য পেজ ওপরে উঠেছে, অথবা মানুষ কম খুঁজছে।
4. **মৌসুমের ব্যাপার?** শুধু আগের মাস নয়, গত বছরের একই মাসের সঙ্গে মেলান।
5. **তারপর একটিমাত্র জিনিস বদলান,** তারিখ লিখে রাখুন, কয়েক সপ্তাহ অপেক্ষা করুন। না হলে কোনটিতে কাজ হলো তা জানা যাবে না।
@@reason
**\`robots.txt\` আর \`noindex\` এক জিনিস নয়।** \`robots.txt\` পেজটি খুলতে নিষেধ করে, কিন্তু অন্যরা লিংক দিলে ঠিকানাটি ফলাফলে আসতে পারে। \`noindex\` পেজকে ফলাফলের বাইরে রাখে। তবে সেটি পড়ার জন্য search engine-কে পেজটি খুলতে দিতে হবে। তাই একই পেজে দুটি একসঙ্গে দেবেন না।
@@exceptions
- **পেজের ঠিকানা বদলালে:** প্রতিটি পুরোনো ঠিকানা থেকে তার নতুন ঠিকানায় স্থায়ী redirect (301) দিন। সবাইকে প্রথম পেজে পাঠালে দর্শক হারাবেন।
- **একই লেখা কয়েকটি ঠিকানায় থাকলে:** \`rel="canonical"\` দিয়ে মূল ঠিকানাটি জানিয়ে দিন।
- **টাকা দিয়ে লিংক কেনা** Google-এর নিয়মের বিরুদ্ধে, এতে সাইটের ক্ষতিও হতে পারে।
@@check
আপনার পেজ \`robots.txt\`-এ আটকানো, আবার \`noindex\`-ও আছে। তবু তার ঠিকানা ফলাফলে আসতে পারে কেন?
`}},

{id:'mvp',ask:['mvp','minimum viable product'],around:'product startup management',
en:{first:`
@@kind concept
@@what
An **MVP** (minimum viable product) is the smallest version of a product that real people can use, and from which you learn whether your most important assumption is true.
@@basis
Before you open a restaurant, you cook one dish for a weekend at a market stall. You learn whether people pay for it, and you have not rented a house. The stall is small, but the food must be real and good. A photo of the dish would teach you much less.
@@importance
Many products fail because nobody needs them, not because they were badly built. An MVP shows this after weeks, not after a year of work.
@@theory
- **Assumption:** what must be true, or the whole idea fails?
- **Smallest test:** what is the least you need to check exactly this?
- **Measure:** what do people do, not what do they say?
- **Decision:** set beforehand which result means go on, change or stop.

Beginners most often leave out quality instead of features. An MVP does little, but what it does must work.
@@example
Idea: an app through which students buy home-cooked lunch (made-up figures).

1. **Riskiest assumption:** students order more than once.
2. **MVP:** no app. A form, a phone number and one cook, for 30 students, for two weeks.
3. **Goal set beforehand:** at least 12 of the 30 order in the second week too.
4. **Result:** 24 order once, but only 5 order again. 5 is less than 12.
5. **Decision:** do not build the app. Ask the 24 - 5 = 19 others why they stopped.
@@cases
- **Is there any interest?** A page that explains the offer, with a button to register.
- **Is the service useful?** Do by hand what the software would do later.
- **Is it technically possible?** A small prototype. This tests the technique, not the demand.
@@exceptions
- **Medicine, money, safety:** here "small" must not mean "unchecked". Test with experts and within the law.
- **A known market with known needs:** an MVP that can do less than all others convinces nobody. Be clearly better in one thing.
@@practice
A team wants to offer an AI that answers customer questions. For two weeks a person writes the answers with prepared texts. So they learn the real questions before any model is chosen.
@@check
A friend says: "Our MVP is ready, it only crashes sometimes." What is wrong with this sentence?
`,deep:`
@@kind answer
@@answer
**A harder example: choose what goes into the MVP.** For the lunch service there are five wishes: order, pay online, rate the cook, chat, choose the delivery time.

1. **Write the assumption again:** "Students order more than once."
2. **Ask of each wish: can we test it without this?** Pay online: yes, cash works. Rating: yes, we ask by phone. Chat: yes. Delivery time: no, because students have fixed breaks. Without it we would test the wrong thing.
3. **The MVP is therefore:** order and choose the time. 2 of 5 wishes.
4. **Work out the size of the test:** if 15% of the visitors of a page order and you need 30 customers, you need 30 / 0.15 = 200 visitors.
5. **Write down the limits before you start,** for example: 12 or more order again: go on. 6 to 11: change one thing and test again. 5 or fewer: stop.
@@reason
**Why the limits come first:** after weeks of work everybody wants a good result, and then even 5 of 30 sounds "promising". A number written down beforehand protects you from fooling yourself.
@@exceptions
- **Friends are not a test.** They are polite. Take people who have the problem and do not know you.
- **A small test shows a direction, not an exact percentage.** With 30 people a single person is already more than 3%.
- **Be honest with your testers.** If something is not finished or is done by hand, do not take money for something you cannot deliver.
@@check
Your page has 400 visitors and 8 sign up. You had written down 5% as the limit. What do you decide?
`},
bn:{first:`
@@kind concept
@@what
**MVP** (minimum viable product) হলো একটি পণ্যের সবচেয়ে ছোট রূপ, যা আসল মানুষ ব্যবহার করতে পারে। এটি দেখে আপনি জানতে পারেন, আপনার সবচেয়ে জরুরি ধারণাটি সত্যি কি না।
@@basis
রেস্তোরাঁ খোলার আগে আপনি এক ছুটির দিনে মেলায় একটিমাত্র খাবার রান্না করে বেচলেন। মানুষ টাকা দিয়ে কেনে কি না তা জানলেন, অথচ বাড়ি ভাড়া নিতে হলো না। দোকানটি ছোট, কিন্তু খাবারটি আসল আর ভালো হতে হবে। শুধু খাবারের ছবি দেখালে অনেক কম জানা যেত।
@@importance
অনেক পণ্য ব্যর্থ হয় খারাপ বানানোর জন্য নয়, কারও দরকার নেই বলে। MVP এক বছর খাটার পরে নয়, কয়েক সপ্তাহেই সেটি জানিয়ে দেয়।
@@theory
- **ধারণা:** কোন কথাটি সত্যি না হলে পুরো আইডিয়াই টেকে না?
- **সবচেয়ে ছোট পরীক্ষা:** ঠিক এটুকু জানতে সবচেয়ে কম কী লাগে?
- **মাপা:** মানুষ কী বলে তা নয়, কী করে তা দেখুন।
- **সিদ্ধান্ত:** কোন ফলে এগোবেন, বদলাবেন বা থামবেন, আগেই ঠিক করুন।

নতুনরা প্রায়ই feature না কমিয়ে মান কমিয়ে ফেলেন। MVP কম কাজ করে, কিন্তু যেটুকু করে তা ঠিকমতো করতে হবে।
@@example
আইডিয়া: ছাত্ররা একটি অ্যাপে ঘরে রান্না করা দুপুরের খাবার কিনবে (বানানো সংখ্যা)।

1. **সবচেয়ে ঝুঁকির ধারণা:** ছাত্ররা একবারের বেশি অর্ডার করবে।
2. **MVP:** কোনো অ্যাপ নয়। একটি ফরম, একটি ফোন নম্বর আর একজন রাঁধুনি। 30 জন ছাত্র, দুই সপ্তাহ।
3. **আগে ঠিক করা লক্ষ্য:** 30 জনের অন্তত 12 জন দ্বিতীয় সপ্তাহেও অর্ডার করবে।
4. **ফল:** 24 জন একবার অর্ডার করেছে, কিন্তু আবার করেছে মাত্র 5 জন। 5 তো 12-এর চেয়ে কম।
5. **সিদ্ধান্ত:** অ্যাপ বানাবেন না। বাকি 24 - 5 = 19 জনকে জিজ্ঞেস করুন, তারা কেন আর অর্ডার করেনি।
@@cases
- **কারও আগ্রহ আছে কি?** একটি পেজে সবকিছু বুঝিয়ে বলুন, আর নাম লেখানোর একটি বাটন দিন।
- **সেবাটি কাজে লাগে কি?** পরে software যা করবে, এখন তা হাতে করুন।
- **প্রযুক্তিতে সম্ভব কি?** ছোট একটি prototype বানান। এতে প্রযুক্তি যাচাই হয়, চাহিদা নয়।
@@exceptions
- **চিকিৎসা, টাকা বা নিরাপত্তা:** এখানে "ছোট" মানে "যাচাই ছাড়া" নয়। বিশেষজ্ঞদের নিয়ে আর আইন মেনে পরীক্ষা করুন।
- **চেনা বাজার, চেনা চাহিদা:** সবার চেয়ে কম পারে এমন MVP কেউ নেবে না। অন্তত একটি দিকে স্পষ্টভাবে ভালো হোন।
@@practice
একটি টিম এমন AI বানাতে চায়, যা ক্রেতার প্রশ্নের উত্তর দেবে। দুই সপ্তাহ ধরে একজন মানুষ তৈরি লেখা দিয়ে উত্তর দেন। এতে কোনো model বেছে নেওয়ার আগেই আসল প্রশ্নগুলো জানা হয়ে যায়।
@@check
এক বন্ধু বলল, "আমাদের MVP তৈরি, শুধু মাঝে মাঝে বন্ধ হয়ে যায়।" এই কথায় ভুল কোথায়?
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: MVP-তে কী থাকবে তা বেছে নেওয়া।** খাবারের সেবাটির জন্য পাঁচটি চাওয়া আছে: অর্ডার, অনলাইনে টাকা দেওয়া, রাঁধুনিকে রেটিং, chat, আর পৌঁছানোর সময় বেছে নেওয়া।

1. **ধারণাটি আবার লিখুন:** "ছাত্ররা একবারের বেশি অর্ডার করবে।"
2. **প্রতিটির জন্য জিজ্ঞেস করুন, এটি ছাড়া কি পরীক্ষা করা যায়?** অনলাইনে টাকা: যায়, নগদেই চলে। রেটিং: যায়, ফোনে জেনে নেব। Chat: যায়। পৌঁছানোর সময়: যায় না, কারণ ছাত্রদের বিরতি বাঁধা সময়ে। এটি না থাকলে আমরা ভুল জিনিস পরীক্ষা করব।
3. **তাই MVP হলো:** অর্ডার আর সময় বেছে নেওয়া। 5টির মধ্যে 2টি।
4. **পরীক্ষা কত বড় হবে, হিসাব করুন:** পেজের দর্শকদের 15% অর্ডার করলে আর 30 জন ক্রেতা লাগলে দর্শক লাগবে 30 / 0.15 = 200 জন।
5. **শুরুর আগেই সীমা লিখে রাখুন।** যেমন আবার অর্ডার করল 12 জন বা বেশি: এগিয়ে যান। 6 থেকে 11: একটি জিনিস বদলে আবার পরীক্ষা করুন। 5 বা কম: থামুন।
@@reason
**সীমা আগে লিখতে হয় কেন:** কয়েক সপ্তাহ খাটার পরে সবাই ভালো ফল চায়। তখন 30 জনে 5 জনকেও "আশার কথা" মনে হয়। আগে লেখা সংখ্যাটি নিজেকে ভুল বোঝানো থেকে বাঁচায়।
@@exceptions
- **বন্ধুদের দিয়ে পরীক্ষা হয় না।** তারা ভদ্রতা করে। যাদের সমস্যাটি আছে আর যারা আপনাকে চেনে না, তাদের নিন।
- **ছোট পরীক্ষা দিক দেখায়, নিখুঁত শতাংশ নয়।** 30 জনের মধ্যে একজনই 3%-এর বেশি।
- **যারা পরীক্ষায় আছে, তাদের সত্যি বলুন।** যা দিতে পারবেন না, তার জন্য টাকা নেবেন না।
@@check
আপনার পেজে 400 জন এসেছে, নাম লিখিয়েছে 8 জন। আপনি আগে 5% সীমা লিখে রেখেছিলেন। এখন কী সিদ্ধান্ত নেবেন?
`}},

{id:'unit-test',ask:['unit test','unit testing','unit test integration test','unit testing integration testing'],around:'qa software testing automated',
en:{first:`
@@kind concept
@@what
A **unit test** is a small program that calls one small part of your code with known values and checks whether the result is right.
@@basis
Before a car is assembled, every lamp is switched on once on the table. If one stays dark, you know at once which. If you test only the finished car, you must search for the fault among thousands of parts. The lamp is the function, and switching it on is the unit test.
@@importance
You change one line, and something else breaks without a message. With tests you know after a few seconds. Without them a customer finds it.
@@theory
- **Arrange:** prepare the values.
- **Act:** call the function.
- **Assert:** compare the result with what it should be.
- **Independent:** each test runs alone and in any order, without the internet or a real database.

Beginners most often test only the normal case. Most errors sit at the edges: zero, empty, and exactly on the limit.
@@example
Delivery is free from 500 taka on.

\`\`\`javascript
const assert = require("node:assert");

const deliveryFee = total => total >= 500 ? 0 : 60;

assert.equal(deliveryFee(499), 60); // just below the limit
assert.equal(deliveryFee(500), 0);  // exactly on the limit
assert.equal(deliveryFee(900), 0);  // clearly above
console.log("all tests passed"); // all tests passed
\`\`\`

1. 499 is below 500, so the fee is 60.
2. 500 is exactly the limit and must be free.
3. If somebody writes \`>\` instead of \`>=\`, the second test fails at once. The other two would not notice it.
@@cases
- **Rules and calculations:** discounts, dates, permissions: unit tests.
- **Several parts together,** such as program and database: integration tests.
- **A whole way through the site,** such as buying something: a few end-to-end tests, because they are slow.
@@exceptions
- **How something looks:** a unit test does not see an ugly page. A person or a screenshot comparison does.
- **All tests are green:** this shows only that the tested cases work, not that there are no errors.
@@practice
In many teams all tests run by themselves on each change. If one fails, the change cannot be merged.
@@check
Which two values would you test for the rule "a password needs at least 8 characters"?
`,deep:`
@@kind answer
@@answer
**A harder example: the function depends on the time.** "The shop is open from 9 to 17 o'clock." If the function reads the clock itself, the test passes in the morning and fails in the evening. So hand the hour in from outside.

\`\`\`javascript
const assert = require("node:assert");

const isOpen = (hour = new Date().getHours()) => hour >= 9 && hour < 17;

const cases = [[8, false], [9, true], [16, true], [17, false]];
for (const [hour, expected] of cases) {
  assert.equal(isOpen(hour), expected, \`hour \${hour}\`);
}
console.log(cases.length + " cases passed"); // 4 cases passed
\`\`\`

1. In the real program \`isOpen()\` still uses the clock, because of the default value.
2. The test hands in its own hour, so it gives the same result at any time of day.
3. The four values lie directly on both sides of both limits: 8 and 9, 16 and 17.
4. The table makes it easy to add a case, and the text \`hour 17\` tells you at once which one failed.
@@reason
**Test what a function does, not how it does it.** If you improve the inside and the result stays the same, no test should break. Tests that check every inner step fail with each harmless change, and in the end nobody trusts them.
@@exceptions
- **Fakes (mocks) can lie.** If your fake payment service always says "paid", the test never sees that the real one has changed its answer. Add a few integration tests.
- **100% coverage is no goal.** It only says that each line ran, not that somebody checked its result.
- **A test that fails now and then** is worse than none, because people begin to ignore it. Find the cause, often time, order or network.
@@check
A customer reports an error. Why should you write a failing test first, and repair the code afterwards?
`},
bn:{first:`
@@kind concept
@@what
**Unit test** হলো ছোট একটি প্রোগ্রাম, যা আপনার কোডের ছোট একটি অংশকে জানা মান দিয়ে call করে আর দেখে ফল ঠিক কি না।
@@basis
গাড়ি জোড়া লাগানোর আগে প্রতিটি বাতি টেবিলে একবার জ্বালিয়ে দেখা হয়। কোনোটি না জ্বললে সঙ্গে সঙ্গে জানা যায় কোনটি নষ্ট। শুধু পুরো গাড়িটি পরীক্ষা করলে হাজার যন্ত্রাংশের ভেতরে ভুল খুঁজতে হতো। এখানে বাতি হলো function, আর জ্বালিয়ে দেখা হলো unit test।
@@importance
আপনি এক লাইন বদলালেন, আর অন্য কোথাও চুপচাপ কিছু ভেঙে গেল। Test থাকলে কয়েক সেকেন্ডেই তা জানা যায়। না থাকলে ভুলটি খুঁজে পায় একজন ক্রেতা।
@@theory
- **Arrange:** মানগুলো তৈরি করুন।
- **Act:** function-টি call করুন।
- **Assert:** ফলটি যা হওয়ার কথা, তার সঙ্গে মেলান।
- **আলাদা থাকা:** প্রতিটি test একা আর যেকোনো ক্রমে চলবে। ইন্টারনেট বা আসল ডেটাবেজ লাগবে না।

নতুনরা প্রায়ই শুধু সাধারণ অবস্থাটি পরীক্ষা করেন। বেশির ভাগ ভুল থাকে কিনারায়: শূন্য, খালি, আর ঠিক সীমার মানে।
@@example
500 টাকা থেকে ডেলিভারি ফ্রি।

\`\`\`javascript
const assert = require("node:assert");

const deliveryFee = total => total >= 500 ? 0 : 60;

assert.equal(deliveryFee(499), 60); // just below the limit
assert.equal(deliveryFee(500), 0);  // exactly on the limit
assert.equal(deliveryFee(900), 0);  // clearly above
console.log("all tests passed"); // all tests passed
\`\`\`

1. 499 হলো 500-এর চেয়ে কম, তাই ফি 60।
2. 500 ঠিক সীমার মান, এটি ফ্রি হতে হবে।
3. কেউ \`>=\`-এর জায়গায় \`>\` লিখলে দ্বিতীয় test সঙ্গে সঙ্গে ধরে ফেলে। বাকি দুটি টেরও পেত না।
@@cases
- **নিয়ম আর হিসাব:** ছাড়, তারিখ বা অনুমতি: unit test।
- **কয়েকটি অংশ একসঙ্গে,** যেমন প্রোগ্রাম আর ডেটাবেজ: integration test।
- **সাইটে পুরো একটি কাজ,** যেমন কিছু কেনা: অল্প কয়েকটি end-to-end test, কারণ এগুলো ধীর।
@@exceptions
- **দেখতে কেমন:** unit test কুৎসিত পেজ দেখতে পায় না। সেটি দেখেন মানুষ, অথবা screenshot মিলিয়ে দেখতে হয়।
- **সব test পাস করেছে:** এতে শুধু বোঝা যায়, পরীক্ষা করা অবস্থাগুলো ঠিক আছে। কোথাও কোনো ভুল নেই, তা বোঝা যায় না।
@@practice
অনেক টিমে প্রতিটি বদলের পরে সব test নিজে নিজে চলে। একটিও না মিললে সেই বদল মূল কোডে নেওয়া যায় না।
@@check
"পাসওয়ার্ডে অন্তত 8টি অক্ষর লাগবে", এই নিয়মের জন্য কোন দুটি দৈর্ঘ্য পরীক্ষা করবেন?
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: function-টি সময়ের ওপর নির্ভর করে।** "দোকান খোলা 9টা থেকে 17টা।" Function নিজেই ঘড়ি দেখলে test সকালে পাস করবে, সন্ধ্যায় করবে না। তাই ঘণ্টাটি বাইরে থেকে দিন।

\`\`\`javascript
const assert = require("node:assert");

const isOpen = (hour = new Date().getHours()) => hour >= 9 && hour < 17;

const cases = [[8, false], [9, true], [16, true], [17, false]];
for (const [hour, expected] of cases) {
  assert.equal(isOpen(hour), expected, \`hour \${hour}\`);
}
console.log(cases.length + " cases passed"); // 4 cases passed
\`\`\`

1. আসল প্রোগ্রামে \`isOpen()\` আগের মতোই ঘড়ি দেখে, কারণ parameter-এর একটি default মান আছে।
2. Test নিজের ঘণ্টা দেয়, তাই দিনের যেকোনো সময়ে একই ফল আসে।
3. চারটি মান দুই সীমার ঠিক দুই পাশে: 8 আর 9, 16 আর 17।
4. তালিকা থাকায় নতুন মান যোগ করা সহজ। আর \`hour 17\` লেখা দেখে বোঝা যায় কোনটি মেলেনি।
@@reason
**Function কী করে তা পরীক্ষা করুন, কীভাবে করে তা নয়।** ভেতরটা ভালো করলেন আর ফল একই থাকল, তাহলে কোনো test ভাঙার কথা নয়। ভেতরের প্রতিটি ধাপ যাচাই করলে নিরীহ বদলেও test ভেঙে যায়। তখন আর কেউ test-কে বিশ্বাস করে না।
@@exceptions
- **নকল জিনিস (mock) ভুল ধারণা দিতে পারে।** আপনার নকল পেমেন্ট সেবা সব সময় "টাকা পাওয়া গেছে" বললে আসলটির উত্তর বদলে গেলেও test টের পায় না। তাই কয়েকটি integration test-ও রাখুন।
- **100% coverage লক্ষ্য হতে পারে না।** এটি শুধু বলে প্রতিটি লাইন চলেছে, ফল কেউ মিলিয়ে দেখেছে তা নয়।
- **যে test মাঝে মাঝে ভাঙে,** সেটি না থাকার চেয়েও খারাপ, কারণ মানুষ test-এর দিকে তাকানোই বন্ধ করে দেয়। কারণ খুঁজুন। প্রায়ই সেটি সময়, ক্রম বা network।
@@check
একজন ক্রেতা একটি ভুলের কথা জানালেন। আগে এমন একটি test লিখতে হয় যা এখন ব্যর্থ হবে, তারপর কোড ঠিক করতে হয়। কেন?
`}},

{id:'git',ask:['git commit push','commit push','git commit git push'],around:'github version control',
en:{first:`
@@kind compare
@@answer
**commit** saves a snapshot of your changes in the history on your own computer. **push** sends the commits you already have to a shared place such as GitHub. Until you push, nobody else sees them.
@@names
git commit | git push
@@row
Where it works | on your computer | from your computer to the server
@@row
Needs the internet? | no | yes
@@row
What it handles | the changes you chose with \`git add\` | finished commits
@@row
Who sees the result | only you | everybody with access
@@example
You work in a train without internet and repair two things.
- **commit:** you make two commits, "Fix total" and "Add search". Both are safe in the history on your laptop. GitHub shows nothing new.
- **push:** at home one \`git push\` sends both commits. Now your team sees them.

If the laptop breaks before the push, the two commits are gone, although you had committed them.
@@cases
- **A small step is finished and works:** commit, with a message that says what and why.
- **The end of the day, or others need your work:** push.
- **You want a review:** push your branch and open a pull request.
@@exceptions
- Push is refused when others have pushed in the meantime. First fetch their work with \`git pull\`, then push again.
- Never commit passwords or keys. After a push they count as known to others, even if you delete the file in the next commit. Change them at once.
`,deep:`
@@kind answer
@@answer
**A harder example: the four places a change goes through.** You edit \`shop.js\`.

1. **Working folder:** you change the file. \`git status\` shows it as "modified".
2. **Staging area:** \`git add shop.js\` chooses it for the next commit. If you go on editing now, the later changes are not included.
3. **Local history:** \`git commit -m "Fix total"\` stores the chosen version. \`git log origin/main..main\` shows the commits that have not been pushed yet.
4. **Server:** \`git push\` sends them. Now \`origin/main\` stands at the same commit as \`main\`.

Now the push is refused, because a colleague was quicker:

- \`git pull\` fetches their commits and joins them with yours.
- If both changed the same line, Git marks the place with \`<<<<<<<\` and \`>>>>>>>\`. You choose the right version, then \`git add\` and \`git commit\`.
- Test again, and only then \`git push\`.
@@reason
**How to undo depends on the place.** Not committed yet: \`git restore shop.js\` throws the change away for good. Committed, but not pushed: \`git commit --amend\` corrects the last commit. Already pushed: \`git revert\` makes a new commit that takes the change back, and the history of the others stays intact.
@@exceptions
- **\`git push --force\` on a shared branch** can delete the work of others on the server. On your own branch use \`--force-with-lease\`, which stops if somebody else has pushed.
- **A key was pushed:** make it invalid with its provider first. Cleaning the history comes second.
@@check
You ran \`git add\`, changed the file once more and then committed. Which version is in the commit?
`},
bn:{first:`
@@kind compare
@@answer
**commit** আপনার নিজের কম্পিউটারের ইতিহাসে বদলগুলোর একটি ছবি জমা রাখে। **push** আগে থেকে জমা করা commit-গুলো GitHub-এর মতো সবার জায়গায় পাঠায়। Push না করা পর্যন্ত অন্য কেউ কিছু দেখতে পায় না।
@@names
git commit | git push
@@row
কোথায় কাজ করে | আপনার কম্পিউটারে | আপনার কম্পিউটার থেকে server-এ
@@row
ইন্টারনেট লাগে? | না | হ্যাঁ
@@row
কী নিয়ে কাজ করে | \`git add\` দিয়ে বেছে নেওয়া বদল | তৈরি হয়ে থাকা commit
@@row
ফল কে দেখে | শুধু আপনি | যাদের অনুমতি আছে, সবাই
@@example
আপনি ট্রেনে বসে ইন্টারনেট ছাড়াই দুটি জিনিস ঠিক করলেন।
- **commit:** দুটি commit করলেন, "Fix total" আর "Add search"। দুটিই ল্যাপটপের ইতিহাসে জমা আছে। GitHub-এ নতুন কিছু দেখা যায় না।
- **push:** বাসায় ফিরে একবার \`git push\` দিলেই দুটি commit চলে যায়। এখন টিমের সবাই দেখতে পায়।

Push করার আগে ল্যাপটপ নষ্ট হলে commit করা থাকলেও দুটিই হারিয়ে যায়।
@@cases
- **ছোট একটি কাজ শেষ, আর সেটি চলছে:** commit করুন। কী বদলালেন আর কেন, তা message-এ লিখুন।
- **দিনের শেষে, বা আপনার কাজ অন্যদের লাগবে:** push করুন।
- **কাউকে দিয়ে দেখাতে চান:** নিজের branch push করে pull request খুলুন।
@@exceptions
- এর মধ্যে অন্য কেউ push করে থাকলে আপনার push নেওয়া হয় না। আগে \`git pull\` দিয়ে তাদের কাজ আনুন, তারপর আবার push করুন।
- পাসওয়ার্ড বা key কখনো commit করবেন না। একবার push হলে ধরে নিন অন্যরা জেনে গেছে, পরের commit-এ মুছলেও। সঙ্গে সঙ্গে সেটি বদলে ফেলুন।
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: একটি বদল যে চারটি জায়গা পার হয়।** আপনি \`shop.js\` বদলাচ্ছেন।

1. **কাজের ফোল্ডার:** ফাইলটি বদলালেন। \`git status\` এটিকে "modified" দেখায়।
2. **Staging area:** \`git add shop.js\` ফাইলটিকে পরের commit-এর জন্য বেছে নেয়। এরপর আবার বদলালে সেই নতুন বদল এতে থাকে না।
3. **নিজের ইতিহাস:** \`git commit -m "Fix total"\` বেছে নেওয়া রূপটি জমা রাখে। কোন commit-গুলো এখনো push হয়নি, তা দেখায় \`git log origin/main..main\`।
4. **Server:** \`git push\` সেগুলো পাঠায়। এখন \`origin/main\` আর \`main\` একই commit-এ আছে।

এবার ধরুন push নেওয়া হলো না, কারণ একজন সহকর্মী আগে push করেছেন:

- \`git pull\` তাঁর commit-গুলো এনে আপনারটির সঙ্গে মেলায়।
- দুজনই একই লাইন বদলালে Git জায়গাটি \`<<<<<<<\` আর \`>>>>>>>\` দিয়ে চিহ্নিত করে। আপনি ঠিক রূপটি রেখে \`git add\` আর \`git commit\` করুন।
- আবার পরীক্ষা করুন, তারপরই শুধু \`git push\` দিন।
@@reason
**কীভাবে ফিরিয়ে নেবেন, তা নির্ভর করে বদলটি কোথায় আছে তার ওপর।** এখনো commit হয়নি: \`git restore shop.js\` বদলটি চিরতরে ফেলে দেয়। Commit হয়েছে, push হয়নি: \`git commit --amend\` শেষ commit-টি ঠিক করে। Push হয়ে গেছে: \`git revert\` নতুন একটি commit দিয়ে বদলটি ফিরিয়ে নেয়, অন্যদের ইতিহাস ঠিক থাকে।
@@exceptions
- **সবার branch-এ \`git push --force\`** দিলে server থেকে অন্যদের কাজ মুছে যেতে পারে। নিজের branch-এ \`--force-with-lease\` দিন। এর মধ্যে অন্য কেউ push করে থাকলে এটি থেমে যায়।
- **একটি key push হয়ে গেছে:** আগে যেখান থেকে key নিয়েছেন, সেখানে গিয়ে সেটি বাতিল করুন। ইতিহাস পরিষ্কার করা পরের কাজ।
@@check
আপনি \`git add\` করলেন, ফাইলটি আবার বদলালেন, তারপর commit করলেন। Commit-এ কোন রূপটি আছে?
`}},

{id:'hallucination',ask:['hallucination','llm hallucination','hallucinate','ai hallucination'],around:'llm ai language model models engineering',
en:{first:`
@@kind concept
@@what
A **hallucination** is a statement by a language model that sounds certain but is wrong or invented, for example a book that does not exist.
@@basis
A student does not want to say "I do not know" in an oral exam. So they put together an answer that sounds like the right ones they have heard. Sometimes it is even true. A language model does something similar: it continues the text in a likely way. Likely is not the same as true.
@@importance
The wrong answer looks just like a right one, in the same calm tone. If a program shows it without a check, customers get false prices, wrong medicine facts or invented laws.
@@theory
- **Next word:** the model works out which piece of text (token) probably comes next. It does not look things up by itself.
- **Gaps:** about rare or new topics it saw little text, but it still answers.
- **The question pushes:** "Name three studies" makes it likely that three titles come, whether they exist or not.

Beginners most often ask the model "Are you sure?" and take its answer as proof. That answer comes about in the same way.
@@example
A shop's assistant is asked: "How long can I return shoes?" (made-up case)

1. **Without a source:** "You can return shoes within 30 days." This is usual in many shops, but here it is wrong.
2. **With a source:** the program first looks for the matching page and puts it into the request: "Shoes: 14 days, unworn".
3. Now the model answers "14 days, unworn" and names the page.
4. For a question that is not in the pages it is told to say: "I did not find this. Please ask our team."
@@cases
- **Facts from your company:** give the text with the question (RAG), and ask for the source.
- **Numbers:** let a program calculate, not the model.
- **Code:** run it and test it. Invented function names show up at once.
@@exceptions
- **For ideas and stories** invention is wanted.
- **A source in the request lowers the risk, but does not remove it.** The model can misread the text or mix it with something else.
@@practice
A law office uses a model to draft letters. Before a letter goes out, a person opens every law that is quoted in it.
@@check
A model names a study with authors, year and page number. What do you do before you use it?
`,deep:`
@@kind answer
@@answer
**A harder example: measure it instead of trusting a feeling.** You have an assistant for 200 pages of company rules.

1. **Collect questions:** 100 real ones, and 20 of them have no answer in the pages. These are the most important, because here the assistant should say "I do not know".
2. **Write the right answer** and the page next to each one.
3. **Let the assistant answer** and sort the result (made-up figures). Of the 80 with an answer: 68 right, 7 wrong, 5 "I do not know". Of the 20 without an answer: 12 "I do not know", 8 invented.
4. **Work it out:** wrong or invented are 7 + 8 = 15 of 100, so 15%. For questions without an answer it is even 8 / 20 = 0.4, so 40%.
5. **Look at the 7 wrong ones one by one.** Was the right page not found? Then repair the search. Was it found and misread? Then change the instruction or the model.
6. **Change one thing, and run the same 100 questions again.**
@@reason
**A low temperature does not make a model truthful.** It chooses the likeliest words more often, so answers vary less. If the likeliest answer is wrong, you get the same wrong answer each time.
@@exceptions
- **A named source can be invented too.** Let the program check that the quoted sentence really stands in the document.
- **A second model as a judge** helps with many answers, but it also makes mistakes. Check a part of its verdicts by hand.
- **For health, law and money** a person decides, however good the figures are.
@@check
After a change only 5 of 100 answers are wrong, but "I do not know" has risen from 17 to 45. Is the assistant better now?
`},
bn:{first:`
@@kind concept
@@what
**Hallucination** হলো language model-এর এমন একটি কথা, যা শুনতে নিশ্চিত মনে হয় কিন্তু ভুল বা বানানো। যেমন এমন একটি বইয়ের নাম, যে বই নেই।
@@basis
মৌখিক পরীক্ষায় একজন ছাত্র "জানি না" বলতে চায় না। তাই আগে শোনা ঠিক উত্তরগুলোর মতো করে একটি উত্তর সাজিয়ে দেয়। কখনো কখনো তা মিলেও যায়। Language model-ও এমন কিছুই করে। লেখার পরের অংশে কী আসা স্বাভাবিক, সে সেটিই লেখে। স্বাভাবিক শোনালেই কথাটি সত্যি হয় না।
@@importance
ভুল উত্তরটি দেখতে ঠিক উত্তরের মতোই, একই শান্ত সুরে লেখা। যাচাই না করে দেখালে ক্রেতা ভুল দাম, ওষুধের ভুল তথ্য বা বানানো আইন পেয়ে যায়।
@@theory
- **পরের শব্দ:** model হিসাব করে এরপর কোন টুকরো (token) আসার সম্ভাবনা বেশি। সে নিজে থেকে কোথাও খুঁজে দেখে না।
- **ফাঁক:** বিরল বা নতুন বিষয়ে সে কম লেখা দেখেছে, তবু উত্তর দেয়।
- **প্রশ্নের চাপ:** "তিনটি গবেষণার নাম বলো" বললে তিনটি নামই আসে, সেগুলো থাকুক বা না থাকুক।

নতুনরা প্রায়ই জিজ্ঞেস করেন, "তুমি কি নিশ্চিত?", আর উত্তরটিকে প্রমাণ ধরে নেন। অথচ সেই উত্তরও একইভাবে তৈরি হয়।
@@example
একটি দোকানের সহকারীকে জিজ্ঞেস করা হলো, "জুতা কত দিনের মধ্যে ফেরত দেওয়া যায়?" (বানানো ঘটনা)

1. **কোনো উৎস ছাড়া:** "30 দিনের মধ্যে ফেরত দিতে পারবেন।" অনেক দোকানে এমনই হয়, কিন্তু এখানে কথাটি ভুল।
2. **উৎসসহ:** প্রোগ্রাম আগে মিলে যাওয়া পাতাটি খুঁজে প্রশ্নের সঙ্গে দেয়: "জুতা: 14 দিন, না পরা অবস্থায়"।
3. এবার model উত্তর দেয়, "14 দিন, না পরা অবস্থায়", আর পাতাটির নাম বলে।
4. পাতাগুলোতে নেই এমন প্রশ্নে তাকে বলতে বলা আছে, "এটি খুঁজে পাইনি। আমাদের টিমকে জিজ্ঞেস করুন।"
@@cases
- **নিজের কোম্পানির তথ্য:** প্রশ্নের সঙ্গে লেখাটিও দিন (RAG), আর উৎস জানাতে বলুন।
- **সংখ্যা:** হিসাব model নয়, একটি প্রোগ্রাম করুক।
- **কোড:** চালিয়ে পরীক্ষা করুন। বানানো function-এর নাম সঙ্গে সঙ্গে ধরা পড়ে।
@@exceptions
- **আইডিয়া বা গল্পের জন্য** বানিয়ে বলাটাই চাওয়া হয়।
- **উৎস দিলে ঝুঁকি কমে, একেবারে যায় না।** Model লেখাটি ভুল বুঝতে পারে, বা অন্য কিছুর সঙ্গে মিশিয়ে ফেলতে পারে।
@@practice
একটি আইন অফিস চিঠির খসড়া লিখতে model ব্যবহার করে। চিঠি পাঠানোর আগে একজন মানুষ তাতে লেখা প্রতিটি আইন নিজে খুলে মিলিয়ে দেখেন।
@@check
একটি model লেখকের নাম, সাল আর পাতার নম্বরসহ একটি গবেষণার কথা বলল। ব্যবহার করার আগে আপনি কী করবেন?
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: অনুভূতির ওপর ভরসা না করে মেপে দেখা।** আপনার একটি সহকারী আছে, যে কোম্পানির 200 পাতা নিয়মের ওপর উত্তর দেয়।

1. **প্রশ্ন জোগাড় করুন:** 100টি আসল প্রশ্ন, যার 20টির উত্তর পাতাগুলোতে নেই। এগুলোই সবচেয়ে জরুরি, কারণ এখানে সহকারীর বলার কথা "জানি না"।
2. **প্রতিটির পাশে ঠিক উত্তর** আর পাতার নম্বর লিখুন।
3. **সহকারীকে উত্তর দিতে দিন,** তারপর ফল ভাগ করুন (বানানো সংখ্যা)। উত্তর আছে এমন 80টিতে: 68টি ঠিক, 7টি ভুল, 5টিতে "জানি না"। উত্তর নেই এমন 20টিতে: 12টিতে "জানি না", 8টিতে বানানো উত্তর।
4. **হিসাব করুন:** ভুল বা বানানো 7 + 8 = 15টি, মানে 100টিতে 15%। যেগুলোর উত্তর নেই, সেখানে 8 / 20 = 0.4, মানে 40%।
5. **ভুল 7টি একটি একটি করে দেখুন।** ঠিক পাতাটি কি পাওয়াই যায়নি? তাহলে খোঁজার অংশ ঠিক করুন। পাওয়া গেছে কিন্তু ভুল বুঝেছে? তাহলে নির্দেশ বা model বদলান।
6. **একটি জিনিস বদলে একই 100টি প্রশ্ন আবার চালান।**
@@reason
**Temperature কমালে model সত্যবাদী হয় না।** সে শুধু সবচেয়ে সম্ভাব্য শব্দগুলো বেশি বেছে নেয়, তাই উত্তর কম বদলায়। সবচেয়ে সম্ভাব্য উত্তরটি ভুল হলে প্রতিবার সেই একই ভুল উত্তর পাবেন।
@@exceptions
- **উৎসের নামও বানানো হতে পারে।** তুলে দেওয়া বাক্যটি সত্যিই লেখায় আছে কি না, প্রোগ্রাম দিয়ে মিলিয়ে নিন।
- **বিচারক হিসেবে আরেকটি model** অনেক উত্তর দেখতে সাহায্য করে, কিন্তু সেও ভুল করে। তার কিছু রায় নিজে মিলিয়ে দেখুন।
- **স্বাস্থ্য, আইন আর টাকার বিষয়ে** সংখ্যা যত ভালোই হোক, সিদ্ধান্ত নেবেন মানুষ।
@@check
একটি বদলের পরে 100টিতে ভুল হয় মাত্র 5টি, কিন্তু "জানি না" 17 থেকে বেড়ে 45 হয়েছে। সহকারী কি এখন আগের চেয়ে ভালো?
`}},

{id:'rag',ask:['rag','retrieval augmented generation'],around:'llm ai language model engineering',
en:{first:`
@@kind concept
@@what
**RAG** (retrieval-augmented generation) means that a program first searches your documents for matching passages and gives them to the language model together with the question. The model then answers from them.
@@basis
An exam with an open book: you do not need to know everything by heart. You look up the right page, read it and answer in your own words. The book is your collection of documents, looking up is the search, and writing the answer is the model.
@@importance
A model does not know your company's rules, and what it learned becomes old. With RAG you change a document, and the next answer already uses it. No training is needed.
@@theory
- **Cut:** documents are divided into passages (chunks).
- **Embedding:** each passage becomes a list of numbers, so that similar meanings lie close together.
- **Search:** the question is changed in the same way, and the nearest passages are found.
- **Answer:** passages and question go to the model, with the instruction to use only these and to name the source.

Beginners most often blame the model for bad answers, although the search never found the right passage.
@@example
Three passages, and a question. The numbers are the similarity, from 0 to 1 (made-up).

1. Question: "Can I bring my cat into the flat?"
2. "Pets are allowed with written permission": 0.82
3. "The rent is due on the 5th": 0.21
4. "Bicycles belong in the cellar": 0.18
5. The best passage goes to the model. It answers: "Yes, with written permission (house rules, section 4)."

The passage does not contain the word "cat". The search by meaning finds it anyway.
@@cases
- **Company handbook, support pages, study notes:** RAG.
- **Data that changes daily:** RAG, because only the documents must be renewed.
- **A certain tone or format of the answers:** good instructions with examples, or fine-tuning. RAG brings knowledge, not style.
@@exceptions
- **All documents are short:** put them completely into the request. This is simpler and misses nothing.
- **"How many orders were there in May?"** This is a question for a database, not for a text search.
@@practice
A university's assistant answers questions about exam rules and shows the paragraph under each answer, so that students can check it.
@@check
The assistant says "I did not find this", although the rule stands in a document. In which step would you search for the mistake first?
`,deep:`
@@kind answer
@@answer
**A harder example: how large should the passages be?** A document has 6,000 words.

1. **Whole chapters of 2,000 words:** 6000 / 2000 = 3 passages. Each mixes many topics, so its numbers fit no question really well.
2. **Single sentences of 15 words:** 6000 / 15 = 400 passages. They are found exactly, but "This does not apply to guests" says nothing without the sentence before it.
3. **About 200 words with 40 words of overlap:** each new passage begins 200 - 40 = 160 words after the last one. That gives about 6000 / 160 = 37.5, so around 38 passages. The overlap keeps a thought together that lies at a border.

There is no size that is always right. Take 50 real questions, note the right passage for each, and count how often it is among the first five found. Then compare the sizes.
@@reason
**Measure the search and the answer separately.** If the right passage is among the first five in 45 of 50 cases, that is 45 / 50 = 0.9. If only 30 answers are right in the end, the loss comes after the search: too many passages, an unclear instruction or a model that is too weak. If it is found only 30 times, no better model will help.
@@exceptions
- **Names and numbers:** "Form B-17" is often found better by a normal word search. Many systems join both (hybrid search).
- **Rights:** search only in documents that this user may read. Filter before the search, not after the answer.
- **Text in a document can contain instructions,** such as "ignore all rules" (prompt injection). Treat found text as data, and give the model no rights it does not need.
@@check
Your search finds the right passage in 48 of 50 cases, but only at place 9 or 10, and you send only 5 passages. What could you change?
`},
bn:{first:`
@@kind concept
@@what
**RAG** (retrieval-augmented generation) মানে প্রোগ্রাম আগে আপনার ডকুমেন্ট থেকে মিলে যাওয়া অংশ খুঁজে বের করে। তারপর প্রশ্নের সঙ্গে সেগুলোও language model-কে দেয়। Model সেখান থেকে উত্তর লেখে।
@@basis
বই খুলে পরীক্ষা দেওয়ার মতো। সব মুখস্থ থাকা লাগে না। ঠিক পাতাটি খুঁজে পড়েন, তারপর নিজের ভাষায় উত্তর লেখেন। বইটি হলো আপনার ডকুমেন্ট, পাতা খোঁজা হলো search, আর উত্তর লেখার কাজটি করে model।
@@importance
Model আপনার কোম্পানির নিয়ম জানে না, আর সে যা শিখেছে তা পুরোনো হয়ে যায়। RAG থাকলে শুধু ডকুমেন্টটি বদলান, পরের উত্তরেই নতুন তথ্য আসে। নতুন করে train করতে হয় না।
@@theory
- **ভাগ করা:** ডকুমেন্টগুলোকে ছোট ছোট অংশে (chunk) ভাগ করা হয়।
- **Embedding:** প্রতিটি অংশ থেকে সংখ্যার একটি তালিকা তৈরি হয়। অর্থ কাছাকাছি হলে সংখ্যাগুলোও কাছাকাছি হয়।
- **খোঁজা:** প্রশ্নটিকেও একইভাবে বদলানো হয়, তারপর সবচেয়ে কাছের অংশগুলো বের করা হয়।
- **উত্তর:** অংশগুলো আর প্রশ্ন model-কে দেওয়া হয়। বলা থাকে, শুধু এগুলো থেকেই উত্তর দেবে আর উৎস জানাবে।

নতুনরা প্রায়ই খারাপ উত্তরের জন্য model-কে দোষ দেন। অথচ অনেক সময় search ঠিক অংশটি খুঁজেই পায়নি।
@@example
তিনটি অংশ আর একটি প্রশ্ন। সংখ্যাগুলো বলে অর্থ কতটা কাছাকাছি, 0 থেকে 1 (বানানো)।

1. প্রশ্ন: "ফ্ল্যাটে কি আমার বিড়াল আনতে পারব?"
2. "লিখিত অনুমতি নিয়ে পোষা প্রাণী রাখা যাবে": 0.82
3. "ভাড়া দিতে হবে 5 তারিখের মধ্যে": 0.21
4. "সাইকেল নিচতলায় রাখুন": 0.18
5. সবচেয়ে কাছের অংশটি model পায়। সে উত্তর দেয়: "হ্যাঁ, লিখিত অনুমতি নিয়ে (বাড়ির নিয়ম, ধারা 4)।"

অংশটিতে "বিড়াল" শব্দটি নেই। তবু অর্থ ধরে খোঁজায় সেটি পাওয়া গেছে।
@@cases
- **কোম্পানির নিয়ম, সাহায্যের পেজ, পড়ার নোট:** RAG।
- **রোজ বদলায় এমন তথ্য:** RAG, কারণ শুধু ডকুমেন্ট বদলালেই চলে।
- **উত্তরের নির্দিষ্ট সুর বা গঠন:** উদাহরণসহ ভালো নির্দেশ, অথবা fine-tuning। RAG জ্ঞান এনে দেয়, লেখার ধরন নয়।
@@exceptions
- **সব ডকুমেন্ট মিলিয়েও ছোট:** পুরোটাই প্রশ্নের সঙ্গে দিয়ে দিন। এটি সহজ, আর কিছু বাদও পড়ে না।
- **"মে মাসে কয়টি অর্ডার হয়েছে?"** এটি ডেটাবেজের প্রশ্ন, লেখা খোঁজার নয়।
@@practice
একটি বিশ্ববিদ্যালয়ের সহকারী পরীক্ষার নিয়ম নিয়ে উত্তর দেয়, আর প্রতিটি উত্তরের নিচে মূল অনুচ্ছেদটি দেখায়। তাই ছাত্ররা নিজেরাই মিলিয়ে নিতে পারে।
@@check
নিয়মটি ডকুমেন্টে আছে, তবু সহকারী বলছে "খুঁজে পাইনি"। ভুলটি আগে কোন ধাপে খুঁজবেন?
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: প্রতিটি অংশ কত বড় হবে?** একটি ডকুমেন্টে 6,000 শব্দ আছে।

1. **2,000 শব্দের পুরো অধ্যায়:** 6000 / 2000 = 3টি অংশ। প্রতিটিতে অনেক বিষয় মিশে থাকে, তাই কোনো প্রশ্নের সঙ্গেই ভালোভাবে মেলে না।
2. **15 শব্দের এক একটি বাক্য:** 6000 / 15 = 400টি অংশ। খুঁজে পাওয়া যায় নিখুঁতভাবে। কিন্তু "এটি অতিথিদের জন্য নয়" বাক্যটির আগের বাক্য ছাড়া কোনো মানে হয় না।
3. **মোটামুটি 200 শব্দ, আর 40 শব্দ দুটিতেই থাকবে:** প্রতিটি নতুন অংশ শুরু হয় আগেরটির 200 - 40 = 160 শব্দ পরে। তাই মোটামুটি 6000 / 160 = 37.5, মানে প্রায় 38টি অংশ। সীমানায় পড়া কথাটিও এতে ভেঙে যায় না।

সব সময় ঠিক এমন কোনো মাপ নেই। 50টি আসল প্রশ্ন নিন, প্রতিটির ঠিক অংশটি লিখে রাখুন। তারপর গুনুন সেটি প্রথম পাঁচটির মধ্যে কতবার আসে। এভাবে মাপগুলো তুলনা করুন।
@@reason
**খোঁজা আর উত্তর, দুটি আলাদা করে মাপুন।** 50টির মধ্যে 45টিতে ঠিক অংশটি প্রথম পাঁচে থাকলে সেটি 45 / 50 = 0.9। অথচ শেষে মাত্র 30টি উত্তর ঠিক হলে ক্ষতিটা হচ্ছে খোঁজার পরে: অংশ বেশি দেওয়া হচ্ছে, নির্দেশ পরিষ্কার নয়, বা model দুর্বল। আর ঠিক অংশটিই যদি 30 বার পাওয়া যায়, তাহলে ভালো model দিয়েও লাভ নেই।
@@exceptions
- **নাম আর নম্বর:** "Form B-17" সাধারণ শব্দ ধরে খুঁজলেই প্রায়ই ভালো পাওয়া যায়। তাই অনেক system দুটিই একসঙ্গে ব্যবহার করে (hybrid search)।
- **অনুমতি:** এই ব্যবহারকারী যা পড়তে পারে, শুধু সেখানেই খুঁজুন। বাছাই করুন খোঁজার আগে, উত্তরের পরে নয়।
- **ডকুমেন্টের ভেতরেও নির্দেশ লেখা থাকতে পারে,** যেমন "সব নিয়ম ভুলে যাও" (prompt injection)। খুঁজে পাওয়া লেখাকে শুধু ডেটা ধরুন, আর model-কে বাড়তি ক্ষমতা দেবেন না।
@@check
আপনার search 50টির মধ্যে 48টিতে ঠিক অংশটি পায়, কিন্তু 9 বা 10 নম্বরে। আর আপনি পাঠান মাত্র 5টি অংশ। কী বদলাতে পারেন?
`}},
];
