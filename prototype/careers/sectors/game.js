// Sector: game development and AR/VR. All games, players and numbers in the labs are made up.
(() => {
    // Jump maths used by the jump-feel lab. Units: tiles and seconds.
    const jump = v => {
        const up = 2 * v.height / v.rise, g = up / v.rise, down = g * v.fall, fallTime = Math.sqrt(2 * v.height / down), air = v.rise + fallTime;
        return { up, g, down, fallTime, air, reach: v.speed * air, y: t => t <= v.rise ? up * t - g * t * t / 2 : v.height - down * (t - v.rise) ** 2 / 2 };
    };
    // Level balance: damage needed against damage the player can deal, level by level.
    const levels = v => Array.from({ length: 10 }, (_, i) => { const enemy = 40 * (1 + v.enemy / 100) ** i, player = 10 * (1 + v.player / 100) ** i; return enemy / player; });
    SkillSectors.add({
        id: 'game', checkedOn: '2026-12-23',
        intro: ['A game is code, maths, art and sound that react to a player many times a second. Start tiny, finish it, let people play it, then make the next one better.', 'গেম মানে code, গণিত, ছবি আর শব্দ একসঙ্গে, যা সেকেন্ডে অনেকবার খেলোয়াড়ের সঙ্গে সাড়া দেয়। খুব ছোট একটি গেম দিয়ে শুরু করুন, শেষ করুন, মানুষকে খেলতে দিন, তারপর পরেরটি আরও ভালো বানান।'],
        jobs: ['Junior gameplay programmer, Unity or Unreal developer, technical designer, AR/VR developer, solo or small-team indie developer.', 'জুনিয়র gameplay programmer, Unity বা Unreal developer, technical designer, AR/VR developer, একা বা ছোট team-এর indie developer।'],
        start: ['Basic programming (variables, if, loops, functions). School-level algebra is enough to begin.', 'Programming-এর শুরুটা জানা থাকতে হবে (variable, if, loop, function)। আর শুরু করতে স্কুলের বীজগণিতই যথেষ্ট।'],
        university: { buet: ['CSE107 Object Oriented Programming Language', 'CSE409 Computer Graphics', 'MATH143 Linear Algebra'], du: ['CSE 3219 Computer Graphics', 'MATH 1207 Linear Algebra'] },
        resources: {
            godot2d: { name: 'Your first 2D game', by: 'Godot documentation', kind: 'course', access: 'free', url: 'https://docs.godotengine.org/en/stable/getting_started/first_2d_game/index.html' },
            gdscript: { name: 'Learn GDScript From Zero', by: 'GDQuest', kind: 'course', access: 'free', url: 'https://gdquest.itch.io/learn-godot-gdscript' },
            gdquest: { name: 'Godot tutorials', by: 'GDQuest', kind: 'course', access: 'mixed', url: 'https://www.gdquest.com', note: ['Many free tutorials, and paid courses beside them', 'অনেক ফ্রি tutorial আছে, পাশে টাকার কোর্সও আছে'] },
            pathways: { name: 'Unity Learn pathways', by: 'Unity', kind: 'course', access: 'account', url: 'https://learn.unity.com/pathways' },
            unityvr: { name: 'VR Development pathway', by: 'Unity', kind: 'course', access: 'account', url: 'https://learn.unity.com/pathway/vr-development?version=6.3' },
            personal: { name: 'Unity Personal', by: 'Unity', kind: 'tool', access: 'account', url: 'https://unity.com/products/unity-personal', note: ['Free only below a yearly income limit that Unity sets, so read the page before you sell a game', 'বছরে আয় Unity-র ঠিক করা সীমার নিচে হলে ফ্রি। গেম বিক্রি করার আগে পেজটি পড়ে নিন'] },
            patterns: { name: 'Game Programming Patterns', by: 'Robert Nystrom', kind: 'book', access: 'free', url: 'https://gameprogrammingpatterns.com/contents.html' },
            loop: { name: 'Chapter: Game Loop', by: 'Robert Nystrom', kind: 'book', access: 'free', url: 'https://gameprogrammingpatterns.com/game-loop.html' },
            state: { name: 'Chapter: State', by: 'Robert Nystrom', kind: 'book', access: 'free', url: 'https://gameprogrammingpatterns.com/state.html' },
            astar: { name: 'Introduction to A*', by: 'Red Blob Games', kind: 'docs', access: 'free', url: 'https://www.redblobgames.com/pathfinding/a-star/introduction.html' },
            pixar: { name: 'Pixar in a Box', by: 'Khan Academy and Pixar', kind: 'course', access: 'free', url: 'https://www.khanacademy.org/computing/pixar' },
            comfort: { name: 'Locomotion comfort and usability', by: 'Meta for Developers', kind: 'docs', access: 'free', url: 'https://developers.meta.com/horizon/design/locomotion-comfort-usability/' },
            jams: { name: 'Upcoming game jams', by: 'itch.io', kind: 'lab', access: 'account', url: 'https://itch.io/jams/upcoming', note: ['You can look without an account, but need one to submit a game', 'দেখতে account লাগে না, তবে গেম জমা দিতে account লাগে'] },
            gmtk: { name: 'GMTK Game Jam 2027', by: 'Game Maker’s Toolkit, on itch.io', kind: 'lab', access: 'account', url: 'https://itch.io/jam/gmtk-2027' }
        },
        modules: [
            { id: 'first-game', level: 1, title: ['Your first small game', 'আপনার প্রথম ছোট গেম'],
                why: ['Finishing one tiny game teaches more than starting five large ones.', 'পাঁচটি বড় গেম শুরু করে ফেলে রাখার চেয়ে একটি ছোট গেম শেষ করলে বেশি শেখা যায়।'],
                plan: [
                { days: 4, text: ['Pick one engine and finish its official first game. Write down what every node or component does.', 'একটি engine বেছে নিন, আর তার official প্রথম গেমটি শেষ করুন। প্রতিটি node বা component কী কাজ করে, লিখে রাখুন।'] },
                { days: 3, text: ['Change that game in ten small ways without a tutorial: speed, sound, score, a new enemy, a pause.', 'এবার tutorial না দেখে গেমটিতে দশটি জিনিস বদলান: গতি, শব্দ, score, নতুন শত্রু, pause, এমন কিছু।'] },
                { days: 3, text: ['Do the lab. Then remake a very old game such as Pong or Snake from an empty project.', 'ল্যাবটি করুন। তারপর একদম খালি project থেকে Pong বা Snake-এর মতো পুরোনো একটি গেম বানান।'] },
                { days: 2, text: ['Plan three jam games on half a page each. Cut each plan until it fits two days.', 'তিনটি jam গেমের পরিকল্পনা করুন, প্রতিটি আধা পেজে। দুই দিনে শেষ করা যায় এমন না হওয়া পর্যন্ত ছোট করতে থাকুন।'] }],
            build: ['A remake of Pong, Snake or Breakout with start, win, lose and restart.', 'নিজের মতো করে বানানো Pong, Snake বা Breakout। তাতে শুরু, জেতা, হারা আর আবার শুরু করা, সব আছে।'],
            done: [
                ['Start a new project and move something in ten minutes', 'দশ মিনিটে নতুন একটি project খুলে কিছু একটা নড়াতে পারেন'],
                ['Describe your core loop in one sentence', 'গেমে বারবার কী করতে হয়, এক বাক্যে বলতে পারেন'],
                ['Cut a feature without regret', 'মন খারাপ না করেই feature বাদ দিতে পারেন']],
            concepts: [
                    { name: ['Engine', 'Engine'], text: ['Software that already does drawing, input, sound and physics. Godot is free and open source. Unity uses C#, Unreal uses C++ and visual blocks.', 'এমন software, যাতে ছবি আঁকা, input, শব্দ আর physics আগে থেকেই করা আছে। Godot ফ্রি আর open source। Unity-তে লেখে C# দিয়ে, আর Unreal-এ C++ বা block জুড়ে।'] },
                    { name: ['Scene and object', 'Scene আর object'], text: ['A scene is one screen or level. Everything in it is an object with a position, a picture and behaviour.', 'Scene হলো একটি screen বা একটি level। তার ভেতরে যা আছে সবই object। প্রতিটির একটি জায়গা, একটি ছবি আর কিছু কাজ থাকে।'] },
                    { name: ['Core loop', 'যা বারবার করতে হয়'], text: ['What the player does again and again, such as aim, shoot, collect. If this is not fun with grey boxes, art will not save it.', 'খেলোয়াড় যা বারবার করেন, যেমন তাক করা, ছোড়া, কুড়ানো। ধূসর box দিয়েই যদি মজা না লাগে, সুন্দর ছবি দিলেও লাগবে না।'] },
                    { name: ['Scope', 'কতটুকু বানাবেন'], text: ['Write what the smallest playable version needs. Move everything else to a “later” list.', 'সবচেয়ে ছোট যে version-টি খেলা যায়, তাতে কী কী লাগবে লিখুন। বাকি সব রাখুন “পরে” তালিকায়।'] }],
                labs: ['catch-fruit'],
                practice: [{ key: 'gdscript', do: ['Learn your first programming steps for games in the browser.', 'গেমের জন্য programming-এর প্রথম ধাপগুলো browser-এই শিখুন।'] }, { key: 'godot2d', do: ['Build a complete small 2D game, step by step.', 'একটু একটু করে পুরো একটি ছোট 2D গেম বানান।'] }, { key: 'pathways', do: ['Choose the Unity Essentials pathway if you prefer Unity.', 'Unity ভালো লাগলে Unity Essentials pathway-টি নিন।'] }, { key: 'personal', do: ['Check who may use Unity for free.', 'কারা Unity ফ্রিতে ব্যবহার করতে পারেন, দেখে নিন।'] }] },
            { id: 'loop-and-time', level: 1, title: ['The game loop and time', 'Game loop আর সময়'],
                why: ['The same game must run at the same speed on a slow laptop and a fast one.', 'ধীর laptop হোক বা দ্রুত, গেমটি একই গতিতে চলতে হবে।'],
                plan: [
                { days: 2, text: ['Do the lab. Run your game at 30 and 144 frames and find everything that changes speed.', 'ল্যাবটি করুন। তারপর গেমটি সেকেন্ডে ৩০ আর ১৪৪ frame-এ চালিয়ে দেখুন কোন কোন জিনিসের গতি বদলে যায়।'] },
                { days: 3, text: ['Write a fixed-step loop with smooth drawing between steps. Add slow motion and pause.', 'এমন একটি loop লিখুন, যার প্রতিটি ধাপ সমান, আর দুই ধাপের মাঝেও আঁকা মসৃণ থাকে। Slow motion আর pause-ও যোগ করুন।'] }],
            build: ['A test scene that proves your game plays the same at three frame rates.', 'একটি scene, যা দেখায় তিন রকম frame rate-এও গেমটি একইভাবে চলে।'],
            done: [
                ['Explain delta time to a friend', 'একজন বন্ধুকে delta time বুঝিয়ে বলতে পারেন'],
                ['Say what belongs in the fixed step', 'সমান ধাপের loop-এ কোন কাজগুলো থাকবে, বলতে পারেন'],
                ['Find a hidden frame-rate bug', 'Frame rate-এর জন্য হওয়া লুকানো bug খুঁজে পান']],
            concepts: [
                    { name: ['Game loop', 'Game loop'], text: ['Read input, update the world, draw. Then again, often 60 times a second.', 'Input পড়া, গেমের দুনিয়া বদলানো, তারপর আঁকা। এরপর আবার একই কাজ, সাধারণত সেকেন্ডে ৬০ বার।'] },
                    { name: ['Delta time', 'Delta time'], text: ['The seconds since the last frame. Speed × delta time gives the same distance on every computer.', 'আগের frame-এর পর কত সেকেন্ড গেল, সেটিই delta time। গতি × delta time দিলে সব কম্পিউটারে জিনিসটি একই দূরত্ব যায়।'] },
                    { name: ['Fixed step', 'সমান মাপের ধাপ'], text: ['Physics is steadier in equal small steps. Engines give you a separate physics update for this.', 'ধাপগুলো ছোট আর সমান হলে physics ঠিকঠাক চলে। Engine-এ এর জন্য আলাদা একটি physics update থাকে।'] }],
                labs: ['delta-time'],
                practice: [{ key: 'loop', do: ['Read why each kind of loop exists.', 'কোন loop কেন লাগে, পড়ুন।'] }, { key: 'godot2d', do: ['Find where the tutorial multiplies by delta.', 'Tutorial-এ কোথায় কোথায় delta দিয়ে গুণ করা হয়েছে, খুঁজুন।'] }] },
            { id: 'maths-and-feel', level: 1, title: ['Movement, maths and game feel', 'নড়াচড়া, গণিত আর খেলতে কেমন লাগে'],
                why: ['Players feel a bad jump in one second. A little maths lets you fix it on purpose.', 'লাফটা ভালো না হলে খেলোয়াড় এক সেকেন্ডেই টের পান। একটু গণিত জানলে আন্দাজে না করে হিসাব করে ঠিক করা যায়।'],
                plan: [
                { days: 3, text: ['Vectors on paper and in code: length, normalise, dot, angle. Make an enemy face and chase the player.', 'Vector শিখুন, কাগজেও, code-এও: দৈর্ঘ্য, normalise, dot আর কোণ। এমন করুন, যাতে শত্রু খেলোয়াড়ের দিকে ঘুরে তাড়া করে।'] },
                { days: 3, text: ['Do the jump lab. Build a player with run, variable jump, coyote time and jump buffer. Tune it for an hour.', 'লাফের ল্যাবটি করুন। তারপর এমন একটি চরিত্র বানান, যে দৌড়ায়, ছোট বা বড় লাফ দেয়, আর যার coyote time ও jump buffer আছে। এক ঘণ্টা ধরে মানগুলো বদলে বদলে ঠিক করুন।'] },
                { days: 3, text: ['Feedback: sound, particles, screen shake, squash, short freeze. Record the same action before and after.', 'খেলায় সাড়া যোগ করুন: শব্দ, particle, screen কাঁপা, চ্যাপ্টা হওয়া আর ছোট্ট থামা। একই কাজের আগের আর পরের video রেখে দিন।'] }],
            build: ['A player controller that five friends say feels good, with all values in one place.', 'এমন একটি player controller, যা পাঁচজন বন্ধু খেলে ভালো বলেন। সব মান এক জায়গায় রাখা।'],
            done: [
                ['Set jump height and time from numbers', 'লাফ কত উঁচু হবে আর কত সময় লাগবে, হিসাব করে ঠিক করতে পারেন'],
                ['Explain why diagonal movement was too fast', 'কোনাকুনি চললে কেন বেশি জোরে যাচ্ছিল, বলতে পারেন'],
                ['Improve feel without new art', 'নতুন কোনো ছবি না দিয়েও খেলাটি আরও ভালো লাগাতে পারেন']],
            concepts: [
                    { name: ['Vector', 'Vector'], text: ['Direction and size together, such as (3, 4). Its length is 5.', 'দিক আর পরিমাণ, দুটি একসঙ্গে, যেমন (3, 4)। এর দৈর্ঘ্য 5।'] },
                    { name: ['Normalise', 'Normalise'], text: ['Make the length 1, so walking diagonally is not faster than walking straight.', 'Vector-এর দৈর্ঘ্য 1 করে নেওয়া, যাতে কোনাকুনি হাঁটলে সোজা হাঁটার চেয়ে জোরে না যায়।'] },
                    { name: ['Gravity and jump', 'Gravity আর লাফ'], text: ['Choose the height and the time to the top. Gravity = 2 × height ÷ time². Start speed = 2 × height ÷ time.', 'আগে ঠিক করুন কত উঁচু হবে আর উঠতে কত সময় লাগবে। তাহলে Gravity = ২ × উচ্চতা ÷ সময়², আর শুরুর গতি = ২ × উচ্চতা ÷ সময়।'] },
                    { name: ['Coyote time', 'Coyote time'], text: ['Let the player still jump a few frames after leaving an edge. It feels fair, and few people notice it.', 'কিনারা থেকে পা সরে যাওয়ার পরও কয়েক frame লাফ দিতে দিন। এতে খেলোয়াড়ের মনে হয় না যে তাঁকে ঠকানো হলো, আর খুব কম মানুষই তা টের পান।'] }],
                labs: ['jump-feel'],
                practice: [{ key: 'pixar', do: ['Learn the maths and motion behind animation.', 'Animation-এর পেছনে গণিত আর গতি কীভাবে কাজ করে, শিখুন।'] }, { key: 'pathways', do: ['Practise movement in the Junior Programmer pathway.', 'Junior Programmer pathway-তে নড়াচড়ার অংশ অনুশীলন করুন।'] }] },
            { id: 'collision', level: 2, title: ['Collision and physics', 'ধাক্কা লাগা আর physics'],
                why: ['Walls, coins and bullets all ask one question: do these two shapes touch?', 'দেয়াল, কয়েন, গুলি, সব জায়গায় প্রশ্ন একটাই: এই দুটি আকার কি একে অন্যকে ছুঁয়েছে?'],
                plan: [
                { days: 3, text: ['Do the lab. Use layers, triggers and one-way platforms. Stop a fast bullet from passing through a wall.', 'ল্যাবটি করুন। তারপর layer, trigger আর একমুখী platform ব্যবহার করুন। দ্রুত গুলি যেন দেয়াল ভেদ করে না যায়।'] },
                { days: 3, text: ['Physics: forces, friction, joints. Build a small puzzle that works the same ten times in a row.', 'Physics শিখুন: বল, ঘর্ষণ আর joint। এমন একটি ছোট puzzle বানান, যা পরপর দশবার খেললেও একইভাবে চলে।'] }],
            build: ['A one-room puzzle with moving platforms, a fast danger and no way to get stuck.', 'এক ঘরের একটি puzzle: নড়তে থাকা platform আর দ্রুত ছুটে আসা বিপদ আছে, কিন্তু কোথাও আটকে যাওয়ার ভয় নেই।'],
            done: [
                ['Draw and debug every hitbox', 'প্রতিটি hitbox এঁকে দেখে ঠিক করতে পারেন'],
                ['Choose a body type for each object', 'কোন জিনিসের জন্য কোন body type লাগবে, বেছে নিতে পারেন'],
                ['Fix tunnelling in two ways', 'দ্রুত জিনিস দেয়াল ভেদ করলে দুইভাবে ঠিক করতে পারেন']],
            concepts: [
                    { name: ['Hitbox', 'Hitbox'], text: ['A simple shape around a detailed picture. It is fast to test, and often a little smaller than the picture so it feels fair.', 'জটিল ছবির চারপাশে একটি সহজ আকার। এতে তাড়াতাড়ি পরীক্ষা করা যায়। অনেক সময় ছবির চেয়ে একটু ছোট রাখা হয়, যাতে খেলোয়াড়ের মনে না হয় অকারণে আঘাত লেগেছে।'] },
                    { name: ['Box test', 'দুটি box ছুঁয়েছে কি না দেখা'], text: ['Two boxes overlap only if they overlap on x and also on y.', 'দুটি box তখনই ছোঁয়, যখন x আর y দুই দিকেই একটি আরেকটির ওপর পড়ে।'] },
                    { name: ['Tunnelling', 'Tunnelling'], text: ['A fast bullet can jump over a thin wall between two frames. Test the path, or use smaller steps.', 'গুলি খুব দ্রুত হলে দুই frame-এর মাঝেই পাতলা দেয়াল পার হয়ে যেতে পারে। তাই পুরো পথটি পরীক্ষা করুন, বা ধাপ ছোট করুন।'] }],
                labs: ['hitbox'],
                practice: [{ key: 'gdquest', do: ['Follow a free tutorial on physics bodies and areas.', 'Physics body আর area নিয়ে একটি ফ্রি tutorial করুন।'] }, { key: 'godot2d', do: ['See how the player detects a hit.', 'খেলোয়াড়ের গায়ে আঘাত লেগেছে কি না কীভাবে ধরা হয়, দেখুন।'] }] },
            { id: 'enemy-ai', level: 2, title: ['Enemies that behave', 'শত্রু কীভাবে চলবে'],
                why: ['Players enjoy enemies they can read and outsmart. Simple rules are often enough.', 'যে শত্রুকে বুঝে নিয়ে হারানো যায়, তার সঙ্গে খেলতেই মজা। এর জন্য সাধারণত সহজ নিয়মই যথেষ্ট।'],
                plan: [
                { days: 3, text: ['Do the guard lab. Draw the states of three enemies, then code one of them with sight and hearing.', 'পাহারাদারের ল্যাবটি করুন। তিনটি শত্রুর state এঁকে নিন, তারপর একটির code লিখুন, যে দেখতে আর শুনতে পায়।'] },
                { days: 4, text: ['Pathfinding on a grid and with the engine’s navigation. Make a group that does not stand in one line.', 'Pathfinding শিখুন, আগে ছক কাটা মাঠে, তারপর engine-এর navigation দিয়ে। এমন একদল শত্রু বানান, যারা সবাই এক লাইনে দাঁড়িয়ে যায় না।'] },
                { days: 2, text: ['Make enemies fair: a warning before each attack, and a mistake the player can use.', 'শত্রুকে এমন করুন যাতে খেলোয়াড়ের সুযোগ থাকে: আক্রমণের আগে একটি সংকেত দিক, আর মাঝে মাঝে এমন ভুল করুক যা খেলোয়াড় কাজে লাগাতে পারেন।'] }],
            build: ['A small arena with three enemy types that need three different answers.', 'ছোট একটি মাঠ, তিন রকম শত্রু। প্রতিটিকে আলাদা কৌশলে হারাতে হয়।'],
            done: [
                ['Add a state without breaking the others', 'আগের state না ভেঙে নতুন state যোগ করতে পারেন'],
                ['Show the player what an enemy will do', 'শত্রু এখন কী করতে যাচ্ছে, খেলোয়াড়কে তা বোঝাতে পারেন'],
                ['Explain A* with a drawing', 'ছবি এঁকে A* বুঝিয়ে বলতে পারেন']],
            concepts: [
                    { name: ['State machine', 'State machine'], text: ['The enemy is in one state at a time, such as patrol, chase or return. Clear rules move it from one to another.', 'শত্রু এক সময়ে একটি অবস্থাতেই থাকে, যেমন পাহারা, তাড়া বা ফেরা। কখন এক অবস্থা থেকে আরেকটিতে যাবে, তার পরিষ্কার নিয়ম থাকে।'] },
                    { name: ['Two distances', 'দুটি আলাদা দূরত্ব'], text: ['Start chasing at 5 tiles, but give up only at 8. With one number the enemy flickers between states.', '৫ ঘরের মধ্যে এলে তাড়া শুরু, কিন্তু ছেড়ে দেয় ৮ ঘর দূরে গেলে। দুটির জন্য একই সংখ্যা দিলে শত্রু বারবার মন বদলাতে থাকে।'] },
                    { name: ['Pathfinding', 'পথ খুঁজে বের করা'], text: ['A* finds a short route around walls. Most engines include it.', 'A* দেয়াল এড়িয়ে ছোট পথ খুঁজে বের করে। বেশির ভাগ engine-এ এটি আগে থেকেই আছে।'] }],
                labs: ['guard-brain'],
                practice: [{ key: 'state', do: ['Read how messy ifs become clean states.', 'এলোমেলো if থেকে কীভাবে পরিষ্কার state বানানো যায়, পড়ুন।'] }, { key: 'astar', do: ['Move the walls and watch the search spread.', 'দেয়াল সরিয়ে সরিয়ে দেখুন খোঁজাটা কীভাবে ছড়ায়।'] }] },
            { id: 'balance', level: 2, title: ['Balance, levels and playtests', 'ভারসাম্য, level আর playtest'],
                why: ['Too easy is boring and too hard is unfair. You find the middle with numbers and with real players.', 'বেশি সহজ হলে একঘেয়ে লাগে, বেশি কঠিন হলে মনে হয় ঠকানো হচ্ছে। মাঝামাঝি জায়গাটা পাওয়া যায় হিসাব করে আর সত্যিকারের মানুষকে খেলতে দিয়ে।'],
                plan: [
                { days: 2, text: ['Do the level-curve lab. Move all numbers of your game to one table and change them without touching code.', 'Level-curve-এর ল্যাবটি করুন। গেমের সব সংখ্যা একটি টেবিলে নিয়ে আসুন, যাতে code না ছুঁয়েই বদলানো যায়।'] },
                { days: 4, text: ['Design five levels: teach, test, twist. Watch five players in silence and count where they fail.', 'পাঁচটি level বানান: আগে শেখানো, তারপর পরীক্ষা, তারপর নতুন কিছু যোগ করা। পাঁচজনকে খেলতে দিয়ে চুপচাপ দেখুন, আর কে কোথায় হারেন গুনুন।'] }],
            build: ['Five levels with a table of playtest failures before and after your changes.', 'পাঁচটি level, সঙ্গে একটি টেবিল: মানুষ কোথায় কতবার হেরেছেন, বদলানোর আগে আর পরে।'],
            done: [
                ['Teach a rule without text', 'কিছু না লিখেই খেলোয়াড়কে একটি নিয়ম শেখাতে পারেন'],
                ['Change balance from data, not mood', 'মন যা চায় তা দেখে নয়, data দেখে ভারসাম্য বদলান'],
                ['Stay silent during a playtest', 'কেউ খেলার সময় চুপ করে থাকতে পারেন']],
            concepts: [
                    { name: ['Growth', 'বেড়ে চলা'], text: ['A small yearly-interest style growth becomes huge after many levels. Check the last level, not just the first.', 'প্রতিবার একটু একটু করে বাড়লেও অনেক level পরে তা বিশাল হয়ে যায়, ঠিক সুদের মতো। তাই শুধু প্রথম level নয়, শেষটিও দেখুন।'] },
                    { name: ['Hits to win', 'হারাতে কত আঘাত লাগে'], text: ['Enemy health ÷ player damage. It is easier to judge than either number alone.', 'শত্রুর health ÷ খেলোয়াড়ের damage। দুটি সংখ্যা আলাদা দেখার চেয়ে এটি দেখলে সহজে বোঝা যায়।'] },
                    { name: ['Playtest', 'Playtest'], text: ['Watch someone play and stay silent. Where they stop or sigh is your next task.', 'কাউকে খেলতে দিয়ে চুপ করে দেখুন। যেখানে তিনি থেমে যান বা বিরক্ত হন, এরপর সেখানেই কাজ করুন।'] }],
                labs: ['level-curve'],
                practice: [{ key: 'patterns', do: ['Read the chapters on design patterns for growing games.', 'গেম বড় হতে থাকলে যে design pattern-গুলো লাগে, সেই অধ্যায়গুলো পড়ুন।'] }, { key: 'jams', do: ['Join a small jam and read every comment on your game.', 'ছোট একটি jam-এ যোগ দিন, আর আপনার গেম নিয়ে লেখা প্রতিটি মন্তব্য পড়ুন।'] }] },
        { id: 'systems-and-saves', level: 3, title: ['Systems, saves and clean game code', 'System, save আর পরিষ্কার code'],
            why: ['Small games grow into a mess when every object knows every other. Good structure lets you add an item or a level in minutes.', 'গেমের সব object একে অন্যকে চিনলে গেম বড় হতে হতে code জট পাকিয়ে যায়। ভালো করে সাজালে কয়েক মিনিটেই নতুন item বা level যোগ করা যায়।'],
            plan: [
                { days: 3, text: ['Learn events, components, object pools and data files. Clean up your arena game with them.', 'Event, component, object pool আর data file শিখুন। তারপর এগুলো দিয়ে আপনার মাঠের গেমের code গুছিয়ে নিন।'] },
                { days: 3, text: ['Do the loot lab. Build an inventory with stacking, limits and a shop, all driven by data.', 'Loot-এর ল্যাবটি করুন। একটি inventory বানান, যাতে একই জিনিস এক ঘরে জমে, কয়টি রাখা যায় তার সীমা আছে, আর একটি দোকান আছে। সবকিছু চলবে data file থেকে।'] },
                { days: 3, text: ['Save and load with a version number. Open an old save in a new version without losing progress.', 'Save আর load যোগ করুন, আর save-এ version number রাখুন। নতুন version-এ পুরোনো save খুলে দেখুন, খেলোয়াড় যেন কিছু না হারান।'] }],
            build: ['An item and save system that you can move into your next game without changes.', 'Item আর save-এর এমন একটি system, যা না বদলিয়েই পরের গেমে নিয়ে যাওয়া যায়।'],
            done: [
                ['Add an enemy or item without new code', 'নতুন code না লিখেই শত্রু বা item যোগ করতে পারেন'],
                ['Load a save from last month', 'গত মাসের save এখনো খুলতে পারেন'],
                ['Repeat a random run exactly with a seed', 'Seed দিয়ে random খেলাও হুবহু আবার চালাতে পারেন']],
            concepts: [
 { name: ['Event', 'Event'], text: ['The enemy says “I died”. Score, sound and door each listen. The enemy knows none of them.', 'শত্রু শুধু বলে “আমি মরেছি”। Score, শব্দ আর দরজা তা শুনে নিজের কাজ করে। শত্রুকে এদের কাউকেই চিনতে হয় না।'] },
 { name: ['Object pool', 'Object pool'], text: ['Reuse old bullets in place of making new ones. This avoids pauses while the engine cleans memory.', 'প্রতিবার নতুন গুলি না বানিয়ে পুরোনোটিই আবার ব্যবহার করুন। তাহলে memory পরিষ্কার করতে গিয়ে গেম আটকে যায় না।'] },
 { name: ['Seeded random', 'Seed দিয়ে random'], text: ['The same seed gives the same “random” numbers, so you can repeat a bug or share a level.', 'একই seed দিলে প্রতিবার একই “random” সংখ্যাগুলো আসে। তাই একটি bug আবার ঘটানো যায়, বা level-টি অন্য কাউকে পাঠানো যায়।'] },
 { name: ['Bad-luck protection', 'ভাগ্য খুব খারাপ হলে বাঁচানো'], text: ['Pure chance can be cruel for hours. Many games raise the chance after each miss.', 'শুধু ভাগ্যের ওপর ছাড়লে কেউ কেউ ঘণ্টার পর ঘণ্টা কিছুই পান না। তাই অনেক গেমে প্রতিবার না পেলে পরেরবার পাওয়ার সম্ভাবনা একটু বাড়ে।'] }],
            labs: ['loot-table'],
            practice: [{ key: 'patterns', do: ['Read the chapters on observer, object pool and component.', 'Observer, object pool আর component-এর অধ্যায় পড়ুন।'] }, { key: 'godot2d', do: ['See how signals and resources do this in one engine.', 'একটি engine-এ signal আর resource দিয়ে এই কাজ কীভাবে হয়, দেখুন।'] }] },
            { id: 'vr-and-release', level: 3, title: ['AR/VR comfort and releasing your game', 'AR/VR-এ আরাম, আর গেম প্রকাশ'],
                why: ['In VR a careless camera makes people feel sick. And a game nobody can download does not help your portfolio.', 'VR-এ camera অসাবধানে নড়ালে মানুষের শরীর খারাপ লাগে। আর যে গেম কেউ নামাতেই পারেন না, তা portfolio-তে কাজে আসে না।'],
                plan: [
                { days: 3, text: ['Study comfort rules. Do the frame-budget lab, then profile your own game and halve its worst frame.', 'আরামের নিয়মগুলো পড়ুন। Frame-budget-এর ল্যাবটি করুন, তারপর নিজের গেম profile করে সবচেয়ে ধীর frame-এর সময় অর্ধেকে নামান।'] },
                { days: 4, text: ['Build a small VR or AR scene in a simulator or on a phone: look, pick up, teleport. Test it for five minutes at a time.', 'Simulator বা ফোনে ছোট একটি VR বা AR scene বানান, যেখানে তাকানো, হাতে তোলা আর teleport করা যায়। একবারে পাঁচ মিনিটের বেশি পরীক্ষা করবেন না।'] },
                { days: 5, text: ['Finish the final game: two minutes of play, start, win, lose, sound, credits. Watch three people and fix the worst problem.', 'শেষ গেমটি শেষ করুন: দুই মিনিটের খেলা, তাতে শুরু, জেতা, হারা, শব্দ আর credit আছে। তিনজনকে খেলতে দেখুন, আর সবচেয়ে বড় সমস্যাটি ঠিক করুন।'] },
                { days: 2, text: ['Release page: three pictures, a ten-second clip, controls, age note. Join one jam and finish it.', 'প্রকাশের পেজ বানান: তিনটি ছবি, দশ সেকেন্ডের clip, কোন বোতামে কী হয়, আর কোন বয়সের জন্য। একটি jam-এ যোগ দিন, আর গেমটি শেষ করে জমা দিন।'] }],
            build: ['A published game page with at least ten players who were not your friends.', 'আপনার প্রকাশ করা গেমের পেজ। অন্তত দশজন খেলেছেন, যাঁরা আপনার বন্ধু নন।'],
            done: [
                ['Keep a steady frame rate on a weak machine', 'দুর্বল device-এও frame rate ঠিক রাখতে পারেন'],
                ['Offer comfort settings from the start', 'শুরু থেকেই আরামের setting রাখেন'],
                ['Finish and publish, even if small', 'গেম ছোট হলেও শেষ করে প্রকাশ করেন']],
            concepts: [
                    { name: ['Why VR makes people sick', 'VR-এ শরীর খারাপ লাগে কেন'], text: ['The eyes see movement that the body does not feel. Moving the camera without the player causes most of it.', 'চোখ দেখে নড়ছেন, কিন্তু শরীর তা টের পায় না। তাই খেলোয়াড় না নড়লেও camera নড়ালে আরও খারাপ লাগে।'] },
                    { name: ['Comfort options', 'আরামের setting'], text: ['Offer teleport, turning in steps, a seated mode and a darker edge while moving. Let the player choose.', 'Teleport করা, ধাপে ধাপে ঘোরা, বসে খেলা আর চলার সময় চারপাশ অন্ধকার করা, এসব setting রাখুন। কোনটি নেবেন, খেলোয়াড় ঠিক করবেন।'] },
                    { name: ['AR', 'AR'], text: ['AR adds objects to the real room through a phone or glasses. Remind people to look around them.', 'AR ফোন বা চশমার ভেতর দিয়ে আসল ঘরের মধ্যেই জিনিস দেখায়। তাই মানুষকে আশপাশে খেয়াল রাখতে বলুন।'] },
                    { name: ['Release page', 'প্রকাশের পেজ'], text: ['A short clip of real play, one clear sentence, the controls, and credit for every asset you used.', 'সত্যিকারের খেলার ছোট একটি video, পরিষ্কার একটি বাক্য, কোন বোতামে কী হয়, আর যেসব asset ব্যবহার করেছেন তার প্রতিটির credit।'] }],
                labs: ['frame-budget'],
                practice: [{ key: 'comfort', do: ['Read this before your first VR scene.', 'আপনার প্রথম VR scene বানানোর আগে এটি পড়ুন।'] }, { key: 'unityvr', do: ['Build VR scenes step by step. A headset helps for testing.', 'একটু একটু করে একটি VR scene বানান। পরীক্ষা করতে headset থাকলে ভালো হয়।'] }, { key: 'gmtk', do: ['Plan for this large yearly jam in August 2027.', 'আগস্ট ২০২৭-এ এই বড় jam-টি হবে, প্রতি বছরই হয়। এর জন্য তৈরি হোন।'] }] }
        ],
        project: ['Make a game that takes two minutes to play: one screen, one main action, a start, a win and a lose. Use free assets and credit them. Put it on itch.io, watch three people play, fix the biggest problem, and write down what you changed.', 'দুই মিনিটে খেলে শেষ করা যায় এমন একটি গেম বানান: একটি screen, একটি মূল কাজ, আর শুরু, জেতা ও হারা। ফ্রি asset নিন, আর credit দিন। itch.io-তে প্রকাশ করুন, তিনজনকে খেলতে দেখুন, সবচেয়ে বড় সমস্যাটি ঠিক করুন, আর কী বদলালেন লিখে রাখুন।'],
        questions: [
            { q: ['Why do we multiply movement by delta time?', 'নড়াচড়ার হিসাবে delta time দিয়ে গুণ করি কেন?'], a: ['Frames do not take equal time. Speed × seconds since the last frame gives the same distance per second on every computer.', 'সব frame-এ সমান সময় লাগে না। তাই গতিকে আগের frame-এর পর যত সেকেন্ড গেছে তা দিয়ে গুণ করি। তাহলে সব কম্পিউটারে জিনিসটি সেকেন্ডে একই দূরত্ব যায়।'] },
            { q: ['A bullet sometimes passes through a wall. What happened, and how do you fix it?', 'গুলি মাঝে মাঝে দেয়াল ভেদ করে চলে যায়। কেন এমন হয়, আর কীভাবে ঠিক করবেন?'], a: ['It moved further than the wall is thick in one frame, so no frame saw them touch. Test the whole path with a ray or sweep, or use smaller physics steps.', 'এক frame-এ গুলিটি দেয়াল যত পুরু তার চেয়েও বেশি দূর চলে গেছে। তাই কোনো frame-এই ছোঁয়া ধরা পড়েনি। Ray বা sweep দিয়ে পুরো পথটি পরীক্ষা করব, অথবা physics-এর ধাপ ছোট করব।'] },
            { q: ['When would you use a state machine?', 'State machine কখন ব্যবহার করবেন?'], a: ['When something has a few clear modes with different rules, such as a guard or a menu. It avoids many true/false variables that contradict each other.', 'যখন কোনো কিছুর কয়েকটি পরিষ্কার অবস্থা থাকে, আর একেক অবস্থায় একেক নিয়ম চলে, যেমন পাহারাদার বা menu। না হলে অনেকগুলো true/false variable রাখতে হয়, আর সেগুলোর একটির সঙ্গে আরেকটি মেলে না।'] },
            { q: ['Your game is not finished two days before the deadline. What do you do?', 'সময় শেষ হতে দুই দিন বাকি, কিন্তু গেম শেষ হয়নি। কী করবেন?'], a: ['Protect the core loop, the start and the end. Cut extra levels and features, fix bugs that stop play, and test the final build on another computer.', 'মূল খেলা, শুরু আর শেষ ঠিক রাখব। বাড়তি level আর feature বাদ দেব। যে bug-এ খেলা থেমে যায়, আগে সেটি ঠিক করব। তারপর শেষ build-টি অন্য একটি কম্পিউটারে চালিয়ে দেখব।'] }
        ],
        labs: [
        { id: 'delta-time', type: 'code', minutes: 10, title: ['Same speed on every computer', 'সব কম্পিউটারে একই গতি'],
                goal: ['A practice game moves the player 5 pixels every frame, so a faster computer moves them faster. Change it to use time. The player must also stop at the wall.', 'অনুশীলনের গেমে খেলোয়াড় প্রতি frame-এ ৫ pixel যায়, তাই দ্রুত কম্পিউটারে জোরে চলে। হিসাবটি সময় ধরে করুন। আর দেয়ালে গিয়ে যেন থামে।'],
                learn: ['frames is a list of delta times in seconds. New position = old position + speed × delta. The lab uses JavaScript; the idea is the same in C# and GDScript.', 'frames হলো কোন frame-এ কত সেকেন্ড গেল তার তালিকা, মানে delta time। নতুন জায়গা = আগের জায়গা + গতি × delta। এখানে JavaScript, তবে C# আর GDScript-এও হিসাব একই।'],
                fn: 'run', starter: '// x: start position, speed: pixels per second, frames: seconds of each frame, wall: last allowed x\nfunction run(x, speed, frames, wall) {\n  for (const dt of frames) {\n    x = x + 5;\n  }\n  return x;\n}',
                solution: 'function run(x, speed, frames, wall) {\n  for (const dt of frames) {\n    x = Math.min(x + speed * dt, wall);\n  }\n  return x;\n}',
                tests: [
                    { args: [0, 100, [0.5, 0.5], 1000], want: 100, label: ['A slow computer, 2 frames in one second: moves 100', 'ধীর কম্পিউটার, সেকেন্ডে ২ frame: যায় ১০০'] },
                    { args: [0, 100, [0.25, 0.25, 0.25, 0.25], 1000], want: 100, label: ['A faster computer, 4 frames in one second: also moves 100', 'দ্রুত কম্পিউটার, সেকেন্ডে ৪ frame: এখানেও যায় ১০০'] },
                    { args: [40, 60, [], 1000], want: 40, label: ['No frame has passed: stays at 40', 'কোনো frame না গেলে: ৪০-এই থাকে'] },
                    { args: [90, 200, [0.1, 0.1], 100], want: 100, label: ['Stops at the wall at 100', '১০০-তে এসে দেয়ালে থামে'] }],
                after: ['In Godot the value is called delta, in Unity Time.deltaTime. If something runs faster on a better computer, look for a missing delta.', 'Godot-এ এর নাম delta, Unity-তে Time.deltaTime। ভালো কম্পিউটারে কিছু বেশি জোরে চললে আগে দেখুন delta দিয়ে গুণ করা বাদ পড়েছে কি না।'] },
        { id: 'jump-feel', type: 'studio', minutes: 10, title: ['Tune a jump that feels good', 'লাফটি ঠিকঠাক করুন'],
                goal: ['A practice platform game has a floaty jump. The player must reach a ledge 3 tiles high and clear a gap of 5 tiles, and still feel quick.', 'অনুশীলনের একটি platform গেমে লাফ দিলে মনে হয় ভেসে আছে। খেলোয়াড়কে ৩ ঘর উঁচু একটি তাকে উঠতে হবে, ৫ ঘরের একটি ফাঁক পার হতে হবে, আবার লাফটি চটপটেও লাগতে হবে।'],
                learn: ['You choose height and time; the maths gives gravity. Many platform games pull the player down harder than they go up, which feels less floaty.', 'কত উঁচু আর কত সময়, আপনি ঠিক করুন। Gravity হিসাব করে বের হয়ে আসবে। অনেক platform গেমে ওঠার চেয়ে নামার সময় টান বেশি রাখা হয়, তাতে ভেসে থাকার ভাব কমে।'],
                controls: [
                    { id: 'height', label: ['Jump height', 'লাফ কত উঁচু'], type: 'range', min: 1, max: 5, step: 0.25, value: 2, unit: ['tiles', 'ঘর'] },
                    { id: 'rise', label: ['Time to the top', 'ওপরে উঠতে সময়'], type: 'range', min: 0.2, max: 0.9, step: 0.05, value: 0.8, unit: ['s', 'সেকেন্ড'] },
                    { id: 'fall', label: ['Pull on the way down', 'নামার সময় টান কত গুণ'], type: 'range', min: 1, max: 3, step: 0.25, value: 1, unit: ['times', 'গুণ'] },
                    { id: 'speed', label: ['Running speed', 'দৌড়ের গতি'], type: 'range', min: 3, max: 12, step: 0.5, value: 4, unit: ['tiles/s', 'ঘর/সেকেন্ড'] }],
                view(v, pick) {
                    const j = jump(v), S = 36, x0 = 60, ground = 250, X = x => x0 + x * S, Y = y => ground - y * S, dots = [], bn = pick(['e', 'b']) === 'b', n = x => bn ? Number(x.toFixed(2)).toLocaleString('bn-BD') : String(Number(x.toFixed(2)));
                    let path = ''; for (let i = 0; i <= 40; i++) { const t = j.air * i / 40; path += (i ? 'L' : 'M') + X(v.speed * t).toFixed(1) + ' ' + Y(j.y(t)).toFixed(1); }
                    for (let t = 0; t <= j.air; t += 0.1) dots.push(`<circle cx="${X(v.speed * t).toFixed(1)}" cy="${Y(j.y(t)).toFixed(1)}" r="4" fill="var(--accent)"/>`);
                    const ok = j.reach >= 5.5;
                    return `<svg viewBox="0 0 520 300" width="100%" role="img" aria-label="${pick(['The path of the jump', 'লাফের পথ'])}"><rect width="520" height="300" rx="12" fill="var(--surface)"/>${[1, 2, 3, 4, 5].map(h => `<line x1="30" x2="510" y1="${Y(h)}" y2="${Y(h)}" stroke="var(--line)"/><text x="10" y="${Y(h) + 5}" font-size="13" fill="var(--ink-soft)">${n(h)}</text>`).join('')}<rect x="0" y="${ground}" width="${X(0.25)}" height="50" fill="var(--ink-soft)"/><rect x="${X(5.25)}" y="${ground}" width="${520 - X(5.25)}" height="50" fill="var(--ink-soft)"/><rect x="${X(9)}" y="${Y(3)}" width="${520 - X(9)}" height="10" fill="var(--ink-soft)"/><text x="${X(1.6)}" y="282" font-size="14" fill="var(--ink)">${pick(['gap: 5 tiles', 'ফাঁক: ৫ ঘর'])}</text><path d="${path}" fill="none" stroke="var(--accent)" stroke-width="3"/>${dots.join('')}<circle cx="${X(0)}" cy="${Y(0) - 9}" r="9" fill="var(--ink)"/><text x="${Math.min(430, X(j.reach) - 6).toFixed(1)}" y="${ground - 10}" font-size="18" fill="var(--ink)">${ok ? '✓' : '✗'}</text></svg><p style="font-size:14px;color:var(--ink-soft)">${pick([`In the air ${n(j.air)} s, distance ${n(j.reach)} tiles, gravity up ${n(j.g)}, down ${n(j.down)}, start speed ${n(j.up)}. One dot is 0.1 s.`, `বাতাসে থাকে ${n(j.air)} সেকেন্ড, যায় ${n(j.reach)} ঘর, ওঠার gravity ${n(j.g)}, নামার ${n(j.down)}, শুরুর গতি ${n(j.up)}। এক ফোঁটা মানে ০.১ সেকেন্ড।`])}</p>`;
                },
                tasks: [
                    { text: ['Rise a little over 3 tiles, but not more than 3.5', '৩ ঘরের একটু ওপরে উঠুন, তবে ৩.৫-এর বেশি নয়'], hint: ['The ledge is at 3. Leave a little room for error.', 'তাকটি ৩ ঘর উঁচুতে। একটু বাড়তি রাখুন।'], check: v => v.height > 3 && v.height <= 3.5 },
                    { text: ['The whole jump takes 0.75 seconds or less', 'পুরো লাফ যেন ০.৭৫ সেকেন্ড বা তার কমে শেষ হয়'], hint: ['Shorten the time to the top, then pull harder on the way down.', 'ওপরে ওঠার সময় কমান, তারপর নামার টান বাড়ান।'], check: v => jump(v).air <= 0.75 },
                    { text: ['Fall faster than you rise', 'ওঠার চেয়ে নামা যেন দ্রুত হয়'], hint: ['Use a pull above 1.', 'টান ১-এর বেশি দিন।'], check: v => v.fall > 1 },
                    { text: ['Clear the gap: travel at least 5.5 tiles', 'ফাঁক পার হোন: অন্তত ৫.৫ ঘর যান'], hint: ['Distance = running speed × time in the air.', 'দূরত্ব = দৌড়ের গতি × বাতাসে থাকার সময়।'], check: v => jump(v).reach >= 5.5 }],
                solution: { height: 3.25, rise: 0.4, fall: 2, speed: 8.5 },
                after: ['A quicker jump covers less ground, so running speed had to rise. In games every number pulls on another one. Change one at a time and play again.', 'লাফ তাড়াতাড়ি শেষ হলে কম দূর যাওয়া যায়, তাই দৌড়ের গতি বাড়াতে হলো। গেমে একটি সংখ্যা বদলালে আরেকটিও বদলাতে হয়। তাই একবারে একটি বদলান, তারপর আবার খেলে দেখুন।'] },
        { id: 'hitbox', type: 'code', minutes: 12, title: ['Do these two boxes touch?', 'এই দুটি box কি ছুঁয়েছে?'],
                goal: ['Write the collision test for a small practice game. A box is { x, y, w, h }, and x, y is its top left corner. Boxes that only share an edge do not count as a hit.', 'ছোট একটি অনুশীলনের গেমের জন্য এই পরীক্ষাটি লিখুন। একটি box হলো { x, y, w, h }, আর x, y হলো তার ওপরের বাঁ কোণ। শুধু কিনারা ছুঁলে আঘাত ধরা হবে না।'],
                learn: ['Two ranges overlap when each one starts before the other ends. Check this for x and for y.', 'দুটি অংশ তখনই একটির ওপর আরেকটি পড়ে, যখন প্রতিটি শুরু হয় অন্যটি শেষ হওয়ার আগে। x আর y, দুটির জন্যই দেখুন।'],
                fn: 'hit', starter: 'function hit(a, b) {\n  // This checks only x. What is missing?\n  return a.x < b.x + b.w && b.x < a.x + a.w;\n}',
                solution: 'function hit(a, b) {\n  return a.x < b.x + b.w && b.x < a.x + a.w &&\n         a.y < b.y + b.h && b.y < a.y + a.h;\n}',
                tests: [
                    { args: [{ x: 0, y: 0, w: 10, h: 10 }, { x: 5, y: 5, w: 10, h: 10 }], want: true, label: ['Overlapping boxes: hit', 'একটির ওপর আরেকটি পড়েছে: আঘাত'] },
                    { args: [{ x: 0, y: 0, w: 10, h: 10 }, { x: 5, y: 50, w: 10, h: 10 }], want: false, label: ['One far below the other: no hit', 'একটি অনেক নিচে: আঘাত নয়'] },
                    { args: [{ x: 0, y: 0, w: 10, h: 10 }, { x: 0, y: 10, w: 10, h: 10 }], want: false, label: ['Standing exactly on top: no hit', 'ঠিক ওপরে দাঁড়িয়ে আছে: আঘাত নয়'] },
                    { args: [{ x: 0, y: 0, w: 100, h: 100 }, { x: 40, y: 40, w: 5, h: 5 }], want: true, label: ['A small box inside a large one: hit', 'বড়টির ভেতরে ছোটটি: আঘাত'] },
                    { args: [{ x: 30, y: 0, w: 10, h: 10 }, { x: 0, y: 0, w: 10, h: 10 }], want: false, label: ['Side by side with a gap: no hit', 'পাশাপাশি, মাঝে ফাঁক: আঘাত নয়'] }],
                after: ['This is called an AABB test, and engines use it as a first quick check. Your tests covered touching edges and one box inside another, where most mistakes hide.', 'একে বলে AABB পরীক্ষা। Engine-ও প্রথমে তাড়াতাড়ি দেখে নিতে এটিই ব্যবহার করে। কিনারা ছোঁয়া আর একটি আরেকটির ভেতরে থাকা, এই দুই জায়গায় সবচেয়ে বেশি ভুল হয়। আপনার code দুটিতেই পাস করেছে।'] },
        { id: 'guard-brain', type: 'code', minutes: 14, title: ['Give a guard a brain', 'পাহারাদারকে একটু বুদ্ধি দিন'],
                goal: ['A practice guard has three states: patrol, chase and return. Write next(state, distance, atPost), which gives the next state.', 'অনুশীলনের পাহারাদারের তিনটি অবস্থা: patrol, chase আর return। next(state, distance, atPost) লিখুন, যা পরের অবস্থাটি বলে দেয়।'],
                learn: ['Rules: within 5 tiles the guard always chases. A chasing guard gives up when the player is more than 8 tiles away and returns. A returning guard patrols again once it is at its post.', 'নিয়ম: খেলোয়াড় ৫ ঘরের মধ্যে এলে পাহারাদার সব সময় তাড়া করে। তাড়ার সময় খেলোয়াড় ৮ ঘরের বেশি দূরে গেলে ছেড়ে দিয়ে return করে। নিজের জায়গায় ফিরলে আবার patrol।'],
                fn: 'next', starter: 'function next(state, distance, atPost) {\n  if (distance <= 5) return "chase";\n  return "patrol";\n}',
                solution: 'function next(state, distance, atPost) {\n  if (distance <= 5) return "chase";\n  if (state === "chase") return distance > 8 ? "return" : "chase";\n  if (state === "return") return atPost ? "patrol" : "return";\n  return "patrol";\n}',
                tests: [
                    { args: ['patrol', 20, true], want: 'patrol', label: ['Nobody near: keep patrolling', 'কাছে কেউ নেই: পাহারা চলতে থাকে'] },
                    { args: ['patrol', 5, true], want: 'chase', label: ['Player at 5 tiles: chase', 'খেলোয়াড় ৫ ঘরের মধ্যে: তাড়া'] },
                    { args: ['chase', 7, false], want: 'chase', label: ['Player at 7 while chasing: do not give up yet', 'তাড়া করছে, খেলোয়াড় ৭ ঘর দূরে: এখনই ছাড়বে না'] },
                    { args: ['chase', 9, false], want: 'return', label: ['Player at 9 while chasing: go back', 'তাড়া করছে, খেলোয়াড় ৯ ঘর দূরে: ফিরে যাও'] },
                    { args: ['return', 12, false], want: 'return', label: ['Still walking back', 'এখনো ফিরছে'] },
                    { args: ['return', 12, true], want: 'patrol', label: ['Back at the post: patrol', 'নিজের জায়গায় ফিরেছে: আবার পাহারা'] },
                    { args: ['return', 4, false], want: 'chase', label: ['Sees the player on the way back: chase again', 'ফেরার পথে খেলোয়াড়কে দেখে ফেলল: আবার তাড়া'] }],
                after: ['The space between 5 and 8 stops the guard from changing its mind every frame. This trick is called hysteresis, and thermostats use it too.', '৫ আর ৮-এর মাঝে ফাঁক আছে বলেই পাহারাদার প্রতি frame-এ মন বদলায় না। একে বলে hysteresis। ঘরের তাপ ঠিক রাখার thermostat-ও এভাবে চলে।'] },
        { id: 'level-curve', type: 'studio', minutes: 10, title: ['Balance ten levels', 'দশটি level-এ ভারসাম্য রাখুন'],
                goal: ['In a practice game a level 1 enemy needs 4 hits. Enemies and the player both grow stronger every level. Right now level 10 is unfair.', 'অনুশীলনের গেমে level 1-এর শত্রু ৪ আঘাতে হারে। প্রতি level-এ শত্রু আর খেলোয়াড় দুজনেরই শক্তি বাড়ে। কিন্তু এখন level 10-এ গিয়ে আর জেতার উপায় থাকে না।'],
                learn: ['Hits to win = enemy health ÷ player damage. If enemies grow faster than the player, the number climbs level after level.', 'হারাতে কত আঘাত লাগে = শত্রুর health ÷ খেলোয়াড়ের damage। শত্রু বেশি হারে বাড়লে প্রতি level-এ সংখ্যাটি বাড়তেই থাকে।'],
                controls: [
                    { id: 'enemy', label: ['Enemy health grows each level by', 'প্রতি level-এ শত্রুর health কত বাড়ে'], type: 'range', min: 0, max: 60, step: 5, value: 50, unit: ['%', '%'] },
                    { id: 'player', label: ['Player damage grows each level by', 'প্রতি level-এ খেলোয়াড়ের damage কত বাড়ে'], type: 'range', min: 0, max: 60, step: 5, value: 10, unit: ['%', '%'] }],
                view(v, pick) {
                    const h = levels(v), top = Math.max(12, ...h), bn = pick(['e', 'b']) === 'b', n = x => bn ? Number(x.toFixed(1)).toLocaleString('bn-BD') : String(Number(x.toFixed(1))), Y = x => 230 - 190 * x / top;
                    return `<svg viewBox="0 0 520 270" width="100%" role="img" aria-label="${pick(['Hits needed on each level', 'কোন level-এ কত আঘাত লাগে'])}"><rect width="520" height="270" rx="12" fill="var(--surface)"/><rect x="34" y="${Y(8).toFixed(1)}" width="476" height="${(Y(5) - Y(8)).toFixed(1)}" fill="var(--mint)"/><text x="40" y="22" font-size="13" fill="var(--ink-soft)">${pick(['Green band: the goal for level 10, 5 to 8 hits', 'সবুজ অংশ: level 10-এর লক্ষ্য, ৫ থেকে ৮ আঘাত'])}</text>${h.map((x, i) => `<rect x="${42 + i * 47}" y="${Y(x).toFixed(1)}" width="32" height="${(230 - Y(x)).toFixed(1)}" rx="4" fill="var(--accent)"/><text x="${58 + i * 47}" y="${(Y(x) - 5).toFixed(1)}" font-size="13" text-anchor="middle" fill="var(--ink)">${n(x)}</text><text x="${58 + i * 47}" y="250" font-size="13" text-anchor="middle" fill="var(--ink-soft)">${n(i + 1)}</text>`).join('')}</svg><p style="font-size:14px;color:var(--ink-soft)">${pick(['Bars: hits needed to beat one enemy, levels 1 to 10.', 'দাগটি দেখায় একটি শত্রুকে হারাতে কত আঘাত লাগে, level ১ থেকে ১০।'])}</p>`;
                },
                tasks: [
                    { text: ['Level 10 needs between 5 and 8 hits', 'Level 10-এ যেন ৫ থেকে ৮ আঘাত লাগে'], hint: ['Bring the two growth numbers closer together.', 'বাড়ার দুটি সংখ্যা কাছাকাছি আনুন।'], check: v => levels(v)[9] >= 5 && levels(v)[9] <= 8 },
                    { text: ['The game gets a little harder on every level', 'প্রতি level-এ গেম যেন একটু করে কঠিন হয়'], hint: ['Enemies must grow slightly faster than the player.', 'শত্রুকে খেলোয়াড়ের চেয়ে সামান্য বেশি হারে বাড়তে হবে।'], check: v => levels(v).every((x, i, a) => !i || x > a[i - 1]) },
                    { text: ['The player still feels stronger: damage grows by 20% or more', 'খেলোয়াড়ের যেন মনে হয় তাঁর শক্তি বাড়ছে: damage বাড়ে অন্তত ২০%'], hint: ['Raise the player first, then set the enemy just above.', 'আগে খেলোয়াড়ের সংখ্যাটি বাড়ান, তারপর শত্রুরটি তার একটু ওপরে রাখুন।'], check: v => v.player >= 20 }],
                solution: { enemy: 25, player: 20 },
                after: ['A 40-point gap in growth looked harmless on level 2 and was impossible by level 10. Always draw the whole curve, then check it with real players.', 'বাড়ার হারে ৪০ পয়েন্টের তফাত level 2-তে তেমন কিছু মনে হয়নি, কিন্তু level 10-এ গিয়ে জেতাই যাচ্ছিল না। তাই সব সময় পুরো দাগটি এঁকে দেখুন, তারপর সত্যিকারের খেলোয়াড় দিয়ে মিলিয়ে নিন।'] },
        { id: 'catch-fruit', type: 'code', minutes: 30, title: ['Write the rules of a whole small game', 'ছোট একটি গেমের সব নিয়ম লিখুন'],
 goal: ['A basket catches mangoes that fall down five lanes. Write the update that runs once per tick: move, fall, catch, miss, game over.', 'পাঁচটি সারিতে আম পড়ে, আর একটি ঝুড়ি তা ধরে। প্রতি tick-এ যে update চলে, সেটি লিখুন: নড়া, পড়া, ধরা, হাতছাড়া হওয়া আর শেষ।'],
 learn: ['A game is a state and a rule that makes the next state. Order matters: first the player moves, then things fall, then you check what was caught.', 'একটি গেম মানে এখনকার অবস্থা, আর তা থেকে পরের অবস্থা বানানোর নিয়ম। কোনটি আগে হবে তা জরুরি: আগে খেলোয়াড় নড়েন, তারপর আম পড়ে, তারপর দেখা হয় কী ধরা পড়ল।'],
 after: ['You wrote a complete game without any graphics. Keeping rules apart from drawing makes a game easy to test and to change.', 'একটিও ছবি ছাড়াই পুরো একটি গেম লিখে ফেললেন। নিয়ম আর আঁকা আলাদা রাখলে গেম পরীক্ষা করা আর বদলানো সহজ হয়।'],
 fn: 'play', starter: `// moves: one per tick: 'left', 'right' or 'stay'. fruits: [{ tick, lane }] appear at height 3
// The basket starts in lane 2 and stays in lanes 0 to 4.
// In each tick, in this order:
//  1. the basket moves   2. every fruit falls by 1   3. a fruit at height 0 is caught
//     (same lane: score + 1) or missed (lives - 1) and disappears
//  4. fruits with this tick number appear at height 3
// The first tick is 0. Start with 3 lives. The game ends at once when lives reach 0.
// Return { score, lives, basket, ticks: number of ticks that were played }
function play(moves, fruits) {
  let basket = 2, score = 0, lives = 3, ticks = 0;
  return { score, lives, basket, ticks };
}`,
 solution: `function play(moves, fruits) {
  let basket = 2, score = 0, lives = 3, ticks = 0, air = [];
  for (const [t, move] of moves.entries()) {
    if (move === 'left') basket = Math.max(0, basket - 1);
    if (move === 'right') basket = Math.min(4, basket + 1);
    air.forEach(f => { f.height -= 1; });
    for (const f of air.filter(f => f.height === 0)) { if (f.lane === basket) score += 1; else lives -= 1; }
    air = air.filter(f => f.height > 0);
    ticks += 1;
    if (lives <= 0) break;
    for (const f of fruits) if (f.tick === t) air.push({ lane: f.lane, height: 3 });
  }
  return { score, lives, basket, ticks };
}`,
 tests: [
 { args: [['stay', 'stay', 'stay', 'stay'], [{ tick: 0, lane: 2 }]], want: { score: 1, lives: 3, basket: 2, ticks: 4 }, label: ['One mango falls into the waiting basket', 'ঝুড়ি নিচে অপেক্ষা করছে, একটি আম এসে পড়ল'] },
 { args: [['left', 'left', 'left', 'left'], []], want: { score: 0, lives: 3, basket: 0, ticks: 4 }, label: ['The basket stops at the wall', 'ঝুড়ি দেয়ালে এসে থামে'] },
 { args: [['stay', 'stay', 'stay', 'right'], [{ tick: 0, lane: 3 }]], want: { score: 1, lives: 3, basket: 3, ticks: 4 }, label: ['A last-moment move still catches', 'শেষ মুহূর্তে সরলেও আম ধরা যায়'] },
 { args: [['stay', 'stay', 'stay', 'stay', 'stay', 'stay'], [{ tick: 0, lane: 0 }, { tick: 0, lane: 1 }, { tick: 0, lane: 4 }, { tick: 1, lane: 2 }]], want: { score: 0, lives: 0, basket: 2, ticks: 4 }, label: ['Three misses end the game at once', 'তিনটি আম হাতছাড়া হলে সঙ্গে সঙ্গে শেষ'] },
 { args: [['stay', 'stay', 'stay'], [{ tick: 0, lane: 2 }]], want: { score: 0, lives: 3, basket: 2, ticks: 3 }, label: ['The mango is still in the air', 'আম এখনো বাতাসে'] }] },
        { id: 'loot-table', type: 'code', minutes: 45, title: ['Fair luck: loot with a seed and a safety net', 'সবার জন্য সমান ভাগ্য: seed আর বাঁচানোর নিয়মসহ loot'],
 goal: ['Players of a practice game say the rare sword never drops. Build a loot table that is random, can be repeated exactly, and protects against terrible luck.', 'অনুশীলনের গেমে খেলোয়াড়রা বলছেন, দুর্লভ তলোয়ারটি কখনোই পাওয়া যায় না। এমন একটি loot table বানান, যা random, কিন্তু একই seed দিলে হুবহু আবার চলে, আর ভাগ্য খুব খারাপ হলেও খেলোয়াড়কে বাঁচায়।'],
 learn: ['Add up all weights, take a random number below the sum, and walk through the list until you pass it. The next random number comes from the last one: seed = (seed × 1103515245 + 12345) mod 2147483648.', 'সব weight যোগ করুন, তার চেয়ে ছোট একটি random সংখ্যা নিন, তারপর সংখ্যাটি পার না হওয়া পর্যন্ত তালিকা ধরে এগোন। পরের random সংখ্যা আসে আগেরটি থেকে: seed = (seed × 1103515245 + 12345) mod 2147483648।'],
 after: ['Tell players the real chances, and never sell this kind of luck to children for money. Many places have rules about paid loot boxes.', 'কোনটি পাওয়ার সম্ভাবনা কত, খেলোয়াড়কে সত্যি কথা জানান। আর শিশুদের কাছে টাকা নিয়ে এমন ভাগ্যের খেলা বিক্রি করবেন না। টাকার loot box নিয়ে অনেক দেশে নিয়ম আছে।'],
 fn: 'drops', starter: `// table: [{ item, weight }]   times: how many chests   seed: whole number
// rare: name of the rare item. pity: after this many chests in a row without it, the next is the rare item.
//       A pity chest also uses up one random number, so the later chests stay the same.
// For every chest: make the next seed first, then roll = seed % (sum of weights).
// roll 0 .. weight1 - 1 is the first item, and so on.
// Return the list of items.
function next(seed) { return Number((BigInt(seed) * 1103515245n + 12345n) % 2147483648n); }

function drops(table, times, seed, rare, pity) {
  return [];
}`,
 solution: `function next(seed) { return Number((BigInt(seed) * 1103515245n + 12345n) % 2147483648n); }

function drops(table, times, seed, rare, pity) {
  const sum = table.reduce((s, x) => s + x.weight, 0), out = [];
  let dry = 0;
  for (let i = 0; i < times; i++) {
    seed = next(seed);
    let roll = seed % sum, item = null;
    for (const x of table) { if (roll < x.weight) { item = x.item; break; } roll -= x.weight; }
    if (dry >= pity) item = rare;
    dry = item === rare ? 0 : dry + 1;
    out.push(item);
  }
  return out;
}`,
 tests: [
 { args: [[{item: 'herb', weight: 70}, {item: 'coin', weight: 25}, {item: 'sword', weight: 5}], 6, 1, 'sword', 99], want: ['coin', 'coin', 'coin', 'coin', 'coin', 'sword'], label: ['Six chests with one seed', 'একটি seed দিয়ে ছয়টি বাক্স'] },
 { args: [[{item: 'herb', weight: 70}, {item: 'coin', weight: 25}, {item: 'sword', weight: 5}], 8, 7, 'sword', 3], want: ['herb', 'herb', 'herb', 'sword', 'herb', 'herb', 'herb', 'sword'], label: ['After three misses the fourth is the sword', 'তিনবার না পেলে চতুর্থ বাক্সে তলোয়ার'] },
 { args: [[{item: 'only', weight: 1}], 3, 5, 'only', 10], want: ['only', 'only', 'only'], label: ['One item in the table', 'টেবিলে মাত্র একটি item'] },
 { args: [[{item: 'a', weight: 1}, {item: 'b', weight: 1}], 0, 5, 'b', 1], want: [], label: ['No chest, no drop', 'বাক্স নেই, তাই item-ও নেই'] }] },
        { id: 'frame-budget', type: 'studio', minutes: 25, title: ['Fit a VR scene into 13.9 milliseconds', 'VR scene-টি ১৩.৯ মিলিসেকেন্ডে আঁটান'],
 goal: ['Your made-up village scene must run on a small headset at 72 frames a second. It is too slow now. Choose what to give up so that it still looks good.', 'আপনার কাল্পনিক গ্রামের scene ছোট একটি headset-এ সেকেন্ডে ৭২ frame-এ চলতে হবে। এখন তা ধীর। দেখতে ভালো রেখেই কোনটি ছাড়বেন, বেছে নিন।'],
 learn: ['At 72 frames a second you have 1000 ÷ 72 = 13.9 ms for everything. In this simplified model, time = script + draw calls + triangles + live lights and shadows. The numbers are invented; a real profiler gives yours.', 'সেকেন্ডে ৭২ frame হলে প্রতিটি frame-এর জন্য সময় ১০০০ ÷ ৭২ = ১৩.৯ ms। এই সহজ model-এ সময় = script + draw call + triangle + জীবন্ত আলো আর ছায়া। সংখ্যাগুলো বানানো। আসল সংখ্যা পাবেন profiler থেকে।'],
 after: ['Batching and baked light saved most of the time and cost almost no beauty. Measure first, then cut the largest bar. In VR a missed frame can make people feel sick.', 'Batching আর baked আলোতে সবচেয়ে বেশি সময় বেঁচেছে, আর দেখতে প্রায় আগের মতোই আছে। আগে মাপুন, তারপর সবচেয়ে বড় bar-টি ছোট করুন। VR-এ frame বাদ পড়লে মানুষের শরীর খারাপ লাগতে পারে।'],
 controls: [{ id: 'houses', type: 'range', label: ['Houses in view', 'চোখের সামনে কয়টি ঘর'], min: 10, max: 60, step: 5, value: 60 }, { id: 'detail', type: 'range', label: ['Triangles per house, thousands', 'প্রতি ঘরে কত হাজার triangle'], min: 1, max: 20, step: 1, value: 14 }, { id: 'batch', type: 'check', label: ['Draw equal houses together (batching)', 'একই রকম ঘরগুলো একসঙ্গে আঁকুন (batching)'], value: false }, { id: 'light', type: 'select', label: ['Light', 'আলো'], options: [{ id: 'live', text: ['4 live lights with shadows', 'ছায়াসহ ৪টি জীবন্ত আলো'] }, { id: 'one', text: ['1 live light', '১টি জীবন্ত আলো'] }, { id: 'baked', text: ['Baked light', 'Baked আলো'] }], value: 'live' }],
 ...(() => {
  const cost = v => ({ script: 2, calls: (v.batch ? 4 + v.houses * 0.1 : v.houses * 6) * 0.03, tris: v.houses * v.detail * 0.012, light: { live: 7, one: 2.5, baked: 0.4 }[v.light] });
  const total = v => Object.values(cost(v)).reduce((a, b) => a + b, 0);
  return { view: (v, pick) => {
   const c = cost(v), t = total(v), names = { script: ['Script', 'Script'], calls: ['Draw calls', 'Draw call'], tris: ['Triangles', 'Triangle'], light: ['Light', 'আলো'] }, w = ms => Math.min(500, ms * 18);
   return '<svg viewBox="0 0 640 250" width="100%" role="img" aria-label="' + pick(['Time used by each part of a frame', 'এক frame-এ কোন কাজে কত সময় লাগছে']) + '">' + Object.entries(c).map(([k, ms], i) => '<text x="8" y="' + (32 + i * 44) + '" font-size="15" fill="var(--ink)">' + pick(names[k]) + '</text><rect x="110" y="' + (14 + i * 44) + '" width="' + w(ms).toFixed(1) + '" height="26" rx="5" fill="var(--accent)"/><text x="' + (118 + w(ms)).toFixed(1) + '" y="' + (32 + i * 44) + '" font-size="14" fill="var(--ink-soft)">' + ms.toFixed(1) + ' ms</text>').join('') + '<text x="8" y="' + 214 + '" font-size="15" font-weight="700" fill="var(--ink)">' + pick(['Total', 'মোট']) + '</text><rect x="110" y="196" width="' + w(t).toFixed(1) + '" height="26" rx="5" fill="' + (t <= 13.9 ? 'var(--green)' : '#b3402e') + '"/><line x1="' + (110 + 13.9 * 18) + '" x2="' + (110 + 13.9 * 18) + '" y1="4" y2="230" stroke="var(--ink)" stroke-dasharray="5 4"/><text x="' + (116 + 13.9 * 18) + '" y="243" font-size="13" fill="var(--ink-soft)">13.9 ms</text></svg><p><strong>' + t.toFixed(1) + ' ms</strong> · ' + pick(['about ', 'প্রায় ']) + Math.min(72, Math.floor(1000 / t)) + pick([' frames a second', ' frame, প্রতি সেকেন্ডে']) + '</p>'; },
  tasks: [
  { text: ['Fit everything into 13.9 ms.', 'সব কাজ ১৩.৯ ms-এর মধ্যে শেষ করুন।'], hint: ['Look for the longest bar first.', 'আগে দেখুন কোন দাগটি সবচেয়ে লম্বা।'], check: v => total(v) <= 13.9 },
  { text: ['Keep a real village: at least 50 houses.', 'গ্রামটি যেন গ্রামই মনে হয়: অন্তত ৫০টি ঘর রাখুন।'], hint: ['Drawing equal houses together is almost free.', 'একই রকম ঘর একসঙ্গে আঁকলে প্রায় কোনো সময়ই লাগে না।'], check: v => v.houses >= 50 },
  { text: ['Keep at least 10,000 triangles per house, because people walk up to them.', 'প্রতিটি ঘরে অন্তত ১০,০০০ triangle রাখুন, কারণ খেলোয়াড় ঘরের একদম কাছে যান।'], hint: ['Then the time must come from the light and the draw calls.', 'তাহলে সময় বাঁচাতে হবে আলো আর draw call কমিয়ে।'], check: v => v.detail >= 10 },
  { text: ['Leave 3 ms free for bad moments.', 'হঠাৎ চাপ বাড়তে পারে, তাই ৩ ms ফাঁকা রাখুন।'], hint: ['13.9 − 3 = 10.9 ms.', '13.9 − 3 = 10.9 ms।'], check: v => total(v) <= 10.9 }] };
 })(), solution: { houses: 50, detail: 10, batch: true, light: 'baked' } }
    ]
    });
})();
