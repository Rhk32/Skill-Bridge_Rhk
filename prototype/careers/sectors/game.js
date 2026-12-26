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
        intro: ['A game is code, maths, art and sound that react to a player many times a second. Start tiny, finish it, let people play it, then make the next one better.', 'গেম মানে কোড, গণিত, ছবি ও শব্দ, যা সেকেন্ডে বহুবার খেলোয়াড়ের সঙ্গে সাড়া দেয়। খুব ছোট দিয়ে শুরু করুন, শেষ করুন, মানুষকে খেলতে দিন, তারপর পরেরটি আরও ভালো করুন।'],
        jobs: ['Junior gameplay programmer, Unity or Unreal developer, technical designer, AR/VR developer, solo or small-team indie developer.', 'জুনিয়র gameplay programmer, Unity বা Unreal developer, technical designer, AR/VR developer, একক বা ছোট দলের indie developer।'],
        start: ['Basic programming (variables, if, loops, functions). School-level algebra is enough to begin.', 'Programming-এর ভিত্তি (variable, if, loop, function)। শুরুর জন্য স্কুলের বীজগণিতই যথেষ্ট।'],
        university: { buet: ['CSE107 Object Oriented Programming Language', 'CSE409 Computer Graphics', 'MATH143 Linear Algebra'], du: ['CSE 3219 Computer Graphics', 'MATH 1207 Linear Algebra'] },
        resources: {
            godot2d: { name: 'Your first 2D game', by: 'Godot documentation', kind: 'course', access: 'free', url: 'https://docs.godotengine.org/en/stable/getting_started/first_2d_game/index.html' },
            gdscript: { name: 'Learn GDScript From Zero', by: 'GDQuest', kind: 'course', access: 'free', url: 'https://gdquest.itch.io/learn-godot-gdscript' },
            gdquest: { name: 'Godot tutorials', by: 'GDQuest', kind: 'course', access: 'mixed', url: 'https://www.gdquest.com', note: ['Many free tutorials, and paid courses beside them', 'অনেক বিনামূল্যের tutorial, পাশে টাকার কোর্সও আছে'] },
            pathways: { name: 'Unity Learn pathways', by: 'Unity', kind: 'course', access: 'account', url: 'https://learn.unity.com/pathways' },
            unityvr: { name: 'VR Development pathway', by: 'Unity', kind: 'course', access: 'account', url: 'https://learn.unity.com/pathway/vr-development?version=6.3' },
            personal: { name: 'Unity Personal', by: 'Unity', kind: 'tool', access: 'account', url: 'https://unity.com/products/unity-personal', note: ['Free only below a yearly income limit that Unity sets, so read the page before you sell a game', 'Unity-র ঠিক করা বার্ষিক আয়ের সীমার নিচে থাকলে বিনামূল্যে, তাই গেম বিক্রির আগে পাতাটি পড়ুন'] },
            patterns: { name: 'Game Programming Patterns', by: 'Robert Nystrom', kind: 'book', access: 'free', url: 'https://gameprogrammingpatterns.com/contents.html' },
            loop: { name: 'Chapter: Game Loop', by: 'Robert Nystrom', kind: 'book', access: 'free', url: 'https://gameprogrammingpatterns.com/game-loop.html' },
            state: { name: 'Chapter: State', by: 'Robert Nystrom', kind: 'book', access: 'free', url: 'https://gameprogrammingpatterns.com/state.html' },
            astar: { name: 'Introduction to A*', by: 'Red Blob Games', kind: 'docs', access: 'free', url: 'https://www.redblobgames.com/pathfinding/a-star/introduction.html' },
            pixar: { name: 'Pixar in a Box', by: 'Khan Academy and Pixar', kind: 'course', access: 'free', url: 'https://www.khanacademy.org/computing/pixar' },
            comfort: { name: 'Locomotion comfort and usability', by: 'Meta for Developers', kind: 'docs', access: 'free', url: 'https://developers.meta.com/horizon/design/locomotion-comfort-usability/' },
            jams: { name: 'Upcoming game jams', by: 'itch.io', kind: 'lab', access: 'account', url: 'https://itch.io/jams/upcoming', note: ['You can look without an account, but need one to submit a game', 'Account ছাড়া দেখা যায়, গেম জমা দিতে account লাগে'] },
            gmtk: { name: 'GMTK Game Jam 2027', by: 'Game Maker’s Toolkit, on itch.io', kind: 'lab', access: 'account', url: 'https://itch.io/jam/gmtk-2027' }
        },
        modules: [
            { id: 'first-game', level: 1, title: ['Your first small game', 'আপনার প্রথম ছোট গেম'],
                why: ['Finishing one tiny game teaches more than starting five large ones.', 'বড় পাঁচটি শুরু করার চেয়ে ছোট একটি শেষ করলে বেশি শেখা যায়।'],
                plan: [
                { days: 4, text: ['Pick one engine and finish its official first game. Write down what every node or component does.', 'একটি engine বেছে তার official প্রথম game শেষ করুন। প্রতিটি node বা component কী করে লিখুন।'] },
                { days: 3, text: ['Change that game in ten small ways without a tutorial: speed, sound, score, a new enemy, a pause.', 'Tutorial ছাড়া game-টি দশ ভাবে একটু বদলান: গতি, শব্দ, score, নতুন শত্রু, pause।'] },
                { days: 3, text: ['Do the lab. Then remake a very old game such as Pong or Snake from an empty project.', 'ল্যাবটি করুন। তারপর খালি project থেকে Pong বা Snake-এর মতো পুরোনো game বানান।'] },
                { days: 2, text: ['Plan three jam games on half a page each. Cut each plan until it fits two days.', 'আধা পাতা করে তিনটি jam game সাজান। দুই দিনে হয় এমন পর্যন্ত প্রতিটি ছোট করুন।'] }],
            build: ['A remake of Pong, Snake or Breakout with start, win, lose and restart.', 'Pong, Snake বা Breakout-এর নিজের রূপ: শুরু, জয়, হার ও আবার শুরু।'],
            done: [
                ['Start a new project and move something in ten minutes', 'দশ মিনিটে নতুন project-এ কিছু নড়াতে পারেন'],
                ['Describe your core loop in one sentence', 'এক বাক্যে core loop বলতে পারেন'],
                ['Cut a feature without regret', 'আফসোস ছাড়া feature বাদ দিতে পারেন']],
            concepts: [
                    { name: ['Engine', 'Engine'], text: ['Software that already does drawing, input, sound and physics. Godot is free and open source. Unity uses C#, Unreal uses C++ and visual blocks.', 'যে software ছবি আঁকা, input, শব্দ ও physics আগে থেকেই করে দেয়। Godot বিনামূল্যে ও open source। Unity-তে C#, Unreal-এ C++ ও দৃশ্যমান block চলে।'] },
                    { name: ['Scene and object', 'Scene ও object'], text: ['A scene is one screen or level. Everything in it is an object with a position, a picture and behaviour.', 'Scene হলো একটি স্ক্রিন বা level। এর সবকিছুই object, যার অবস্থান, ছবি ও আচরণ আছে।'] },
                    { name: ['Core loop', 'মূল চক্র'], text: ['What the player does again and again, such as aim, shoot, collect. If this is not fun with grey boxes, art will not save it.', 'খেলোয়াড় বারবার যা করেন, যেমন তাক করা, ছোড়া, কুড়ানো। ধূসর box দিয়ে এটি মজার না হলে সুন্দর ছবি দিয়ে লাভ হবে না।'] },
                    { name: ['Scope', 'কাজের পরিধি'], text: ['Write what the smallest playable version needs. Move everything else to a “later” list.', 'সবচেয়ে ছোট খেলার যোগ্য সংস্করণে কী লাগবে লিখুন। বাকি সব “পরে” তালিকায় রাখুন।'] }],
                labs: ['catch-fruit'],
                practice: [{ key: 'gdscript', do: ['Learn your first programming steps for games in the browser.', 'Browser-এই গেমের জন্য programming-এর প্রথম ধাপ শিখুন।'] }, { key: 'godot2d', do: ['Build a complete small 2D game, step by step.', 'ধাপে ধাপে পুরো একটি ছোট 2D গেম বানান।'] }, { key: 'pathways', do: ['Choose the Unity Essentials pathway if you prefer Unity.', 'Unity পছন্দ হলে Unity Essentials pathway নিন।'] }, { key: 'personal', do: ['Check who may use Unity for free.', 'Unity কারা বিনামূল্যে ব্যবহার করতে পারেন দেখুন।'] }] },
            { id: 'loop-and-time', level: 1, title: ['The game loop and time', 'Game loop ও সময়'],
                why: ['The same game must run at the same speed on a slow laptop and a fast one.', 'ধীর ও দ্রুত দুই laptop-এই গেম একই গতিতে চলতে হবে।'],
                plan: [
                { days: 2, text: ['Do the lab. Run your game at 30 and 144 frames and find everything that changes speed.', 'ল্যাবটি করুন। ৩০ ও ১৪৪ frame-এ game চালিয়ে কী কী গতি বদলায় খুঁজুন।'] },
                { days: 3, text: ['Write a fixed-step loop with smooth drawing between steps. Add slow motion and pause.', 'Fixed-step loop লিখুন, ধাপের মাঝে মসৃণ আঁকাসহ। Slow motion ও pause যোগ করুন।'] }],
            build: ['A test scene that proves your game plays the same at three frame rates.', 'তিনটি frame rate-এ game একই চলে তার প্রমাণের scene।'],
            done: [
                ['Explain delta time to a friend', 'বন্ধুকে delta time বোঝাতে পারেন'],
                ['Say what belongs in the fixed step', 'Fixed step-এ কী থাকবে বলতে পারেন'],
                ['Find a hidden frame-rate bug', 'লুকানো frame-rate bug খুঁজে পান']],
            concepts: [
                    { name: ['Game loop', 'Game loop'], text: ['Read input, update the world, draw. Then again, often 60 times a second.', 'Input পড়া, দুনিয়া বদলানো, আঁকা। তারপর আবার, প্রায়ই সেকেন্ডে ৬০ বার।'] },
                    { name: ['Delta time', 'Delta time'], text: ['The seconds since the last frame. Speed × delta time gives the same distance on every computer.', 'আগের frame থেকে কত সেকেন্ড গেল। গতি × delta time দিলে সব কম্পিউটারে একই দূরত্ব হয়।'] },
                    { name: ['Fixed step', 'স্থির ধাপ'], text: ['Physics is steadier in equal small steps. Engines give you a separate physics update for this.', 'সমান ছোট ধাপে physics বেশি স্থির থাকে। Engine-এ এর জন্য আলাদা physics update আছে।'] }],
                labs: ['delta-time'],
                practice: [{ key: 'loop', do: ['Read why each kind of loop exists.', 'কোন loop কেন আছে পড়ুন।'] }, { key: 'godot2d', do: ['Find where the tutorial multiplies by delta.', 'Tutorial-এ কোথায় delta দিয়ে গুণ করা হয়েছে খুঁজুন।'] }] },
            { id: 'maths-and-feel', level: 1, title: ['Movement, maths and game feel', 'নড়াচড়া, গণিত ও খেলার অনুভূতি'],
                why: ['Players feel a bad jump in one second. A little maths lets you fix it on purpose.', 'খারাপ লাফ খেলোয়াড় এক সেকেন্ডেই টের পান। অল্প গণিত জানলে ভেবে-চিন্তে ঠিক করা যায়।'],
                plan: [
                { days: 3, text: ['Vectors on paper and in code: length, normalise, dot, angle. Make an enemy face and chase the player.', 'কাগজে ও code-এ vector: দৈর্ঘ্য, normalise, dot, কোণ। শত্রু যেন player-এর দিকে ঘুরে তাড়া করে।'] },
                { days: 3, text: ['Do the jump lab. Build a player with run, variable jump, coyote time and jump buffer. Tune it for an hour.', 'Jump ল্যাবটি করুন। দৌড়, কম-বেশি লাফ, coyote time ও jump buffer-সহ player বানান। এক ঘণ্টা ধরে tune করুন।'] },
                { days: 3, text: ['Feedback: sound, particles, screen shake, squash, short freeze. Record the same action before and after.', 'সাড়া: শব্দ, particle, screen shake, চ্যাপ্টা হওয়া, ছোট থামা। একই কাজের আগে ও পরের video রাখুন।'] }],
            build: ['A player controller that five friends say feels good, with all values in one place.', 'এমন player controller যা পাঁচ বন্ধু ভালো লাগে বলেন, সব মান এক জায়গায়।'],
            done: [
                ['Set jump height and time from numbers', 'সংখ্যা দিয়ে লাফের উচ্চতা ও সময় ঠিক করতে পারেন'],
                ['Explain why diagonal movement was too fast', 'কোনাকুনি চলা কেন বেশি দ্রুত ছিল বলতে পারেন'],
                ['Improve feel without new art', 'নতুন ছবি ছাড়াই অনুভূতি ভালো করতে পারেন']],
            concepts: [
                    { name: ['Vector', 'Vector'], text: ['Direction and size together, such as (3, 4). Its length is 5.', 'দিক ও পরিমাণ একসঙ্গে, যেমন (3, 4)। এর দৈর্ঘ্য 5।'] },
                    { name: ['Normalise', 'Normalise'], text: ['Make the length 1, so walking diagonally is not faster than walking straight.', 'দৈর্ঘ্য 1 করা, যাতে কোনাকুনি হাঁটা সোজা হাঁটার চেয়ে দ্রুত না হয়।'] },
                    { name: ['Gravity and jump', 'Gravity ও লাফ'], text: ['Choose the height and the time to the top. Gravity = 2 × height ÷ time². Start speed = 2 × height ÷ time.', 'উচ্চতা ও ওপরে ওঠার সময় ঠিক করুন। Gravity = ২ × উচ্চতা ÷ সময়²। শুরুর গতি = ২ × উচ্চতা ÷ সময়।'] },
                    { name: ['Coyote time', 'Coyote time'], text: ['Let the player still jump a few frames after leaving an edge. It feels fair, and few people notice it.', 'কিনারা ছাড়ার কয়েক frame পরেও লাফ দিতে দিন। এতে খেলা ন্যায্য লাগে, আর কম মানুষই টের পান।'] }],
                labs: ['jump-feel'],
                practice: [{ key: 'pixar', do: ['Learn the maths and motion behind animation.', 'Animation-এর পেছনের গণিত ও গতি শিখুন।'] }, { key: 'pathways', do: ['Practise movement in the Junior Programmer pathway.', 'Junior Programmer pathway-তে নড়াচড়া অনুশীলন করুন।'] }] },
            { id: 'collision', level: 2, title: ['Collision and physics', 'সংঘর্ষ ও physics'],
                why: ['Walls, coins and bullets all ask one question: do these two shapes touch?', 'দেয়াল, কয়েন, গুলি, সবার প্রশ্ন একটাই: এই দুটি আকার কি ছুঁয়েছে?'],
                plan: [
                { days: 3, text: ['Do the lab. Use layers, triggers and one-way platforms. Stop a fast bullet from passing through a wall.', 'ল্যাবটি করুন। Layer, trigger ও একমুখী platform ব্যবহার করুন। দ্রুত গুলি যেন দেয়াল ভেদ না করে।'] },
                { days: 3, text: ['Physics: forces, friction, joints. Build a small puzzle that works the same ten times in a row.', 'Physics: বল, ঘর্ষণ, joint। এমন ছোট puzzle বানান যা পরপর দশবার একইভাবে কাজ করে।'] }],
            build: ['A one-room puzzle with moving platforms, a fast danger and no way to get stuck.', 'এক ঘরের puzzle: নড়া platform, দ্রুত বিপদ, আটকে যাওয়ার পথ নেই।'],
            done: [
                ['Draw and debug every hitbox', 'প্রতিটি hitbox এঁকে ঠিক করতে পারেন'],
                ['Choose a body type for each object', 'প্রতিটি বস্তুর body type বাছতে পারেন'],
                ['Fix tunnelling in two ways', 'Tunnelling দুই ভাবে ঠিক করতে পারেন']],
            concepts: [
                    { name: ['Hitbox', 'Hitbox'], text: ['A simple shape around a detailed picture. It is fast to test, and often a little smaller than the picture so it feels fair.', 'জটিল ছবির চারপাশে সরল একটি আকার। পরীক্ষা দ্রুত হয়, আর ন্যায্য লাগার জন্য প্রায়ই ছবির চেয়ে একটু ছোট রাখা হয়।'] },
                    { name: ['Box test', 'Box পরীক্ষা'], text: ['Two boxes overlap only if they overlap on x and also on y.', 'দুটি box তখনই মেলে, যখন x ও y দুই দিকেই মেলে।'] },
                    { name: ['Tunnelling', 'Tunnelling'], text: ['A fast bullet can jump over a thin wall between two frames. Test the path, or use smaller steps.', 'দ্রুত গুলি দুই frame-এর মাঝে পাতলা দেয়াল পার হয়ে যেতে পারে। পুরো পথ পরীক্ষা করুন, বা ছোট ধাপ নিন।'] }],
                labs: ['hitbox'],
                practice: [{ key: 'gdquest', do: ['Follow a free tutorial on physics bodies and areas.', 'Physics body ও area নিয়ে বিনামূল্যের একটি tutorial করুন।'] }, { key: 'godot2d', do: ['See how the player detects a hit.', 'খেলোয়াড় কীভাবে আঘাত টের পায় দেখুন।'] }] },
            { id: 'enemy-ai', level: 2, title: ['Enemies that behave', 'শত্রুর আচরণ'],
                why: ['Players enjoy enemies they can read and outsmart. Simple rules are often enough.', 'যে শত্রুকে বুঝে হারানো যায়, খেলোয়াড় তাকেই উপভোগ করেন। সরল নিয়মই প্রায় যথেষ্ট।'],
                plan: [
                { days: 3, text: ['Do the guard lab. Draw the states of three enemies, then code one of them with sight and hearing.', 'Guard ল্যাবটি করুন। তিনটি শত্রুর state আঁকুন, তারপর দেখা ও শোনাসহ একটি code করুন।'] },
                { days: 4, text: ['Pathfinding on a grid and with the engine’s navigation. Make a group that does not stand in one line.', 'Grid-এ ও engine-এর navigation দিয়ে pathfinding। এমন দল বানান যারা এক লাইনে দাঁড়ায় না।'] },
                { days: 2, text: ['Make enemies fair: a warning before each attack, and a mistake the player can use.', 'শত্রুকে ন্যায্য করুন: আক্রমণের আগে সংকেত, আর player কাজে লাগাতে পারে এমন ভুল।'] }],
            build: ['A small arena with three enemy types that need three different answers.', 'ছোট arena, তিন রকম শত্রু, তিন রকম উত্তর লাগে।'],
            done: [
                ['Add a state without breaking the others', 'অন্যগুলো না ভেঙে state যোগ করতে পারেন'],
                ['Show the player what an enemy will do', 'শত্রু কী করবে player-কে বোঝাতে পারেন'],
                ['Explain A* with a drawing', 'এঁকে A* বোঝাতে পারেন']],
            concepts: [
                    { name: ['State machine', 'State machine'], text: ['The enemy is in one state at a time, such as patrol, chase or return. Clear rules move it from one to another.', 'শত্রু এক সময়ে একটি অবস্থায় থাকে, যেমন পাহারা, তাড়া বা ফেরা। স্পষ্ট নিয়মে এক অবস্থা থেকে অন্যটিতে যায়।'] },
                    { name: ['Two distances', 'দুটি দূরত্ব'], text: ['Start chasing at 5 tiles, but give up only at 8. With one number the enemy flickers between states.', '৫ ঘরে তাড়া শুরু, কিন্তু ৮ ঘরে গিয়ে ছাড়া। একটি সংখ্যা হলে শত্রু বারবার অবস্থা বদলাতে থাকে।'] },
                    { name: ['Pathfinding', 'পথ খোঁজা'], text: ['A* finds a short route around walls. Most engines include it.', 'A* দেয়াল এড়িয়ে ছোট পথ খোঁজে। বেশিরভাগ engine-এ এটি আছে।'] }],
                labs: ['guard-brain'],
                practice: [{ key: 'state', do: ['Read how messy ifs become clean states.', 'এলোমেলো if কীভাবে পরিষ্কার state হয় পড়ুন।'] }, { key: 'astar', do: ['Move the walls and watch the search spread.', 'দেয়াল সরিয়ে দেখুন খোঁজা কীভাবে ছড়ায়।'] }] },
            { id: 'balance', level: 2, title: ['Balance, levels and playtests', 'ভারসাম্য, level ও playtest'],
                why: ['Too easy is boring and too hard is unfair. You find the middle with numbers and with real players.', 'বেশি সহজ হলে একঘেয়ে, বেশি কঠিন হলে অন্যায্য। মাঝামাঝি জায়গা পাওয়া যায় সংখ্যা ও আসল খেলোয়াড় দিয়ে।'],
                plan: [
                { days: 2, text: ['Do the level-curve lab. Move all numbers of your game to one table and change them without touching code.', 'Level-curve ল্যাবটি করুন। Game-এর সব সংখ্যা এক টেবিলে নিন, code না ছুঁয়ে বদলান।'] },
                { days: 4, text: ['Design five levels: teach, test, twist. Watch five players in silence and count where they fail.', 'পাঁচটি level সাজান: শেখানো, পরীক্ষা, নতুন মোড়। চুপচাপ পাঁচজনকে খেলতে দেখুন, কোথায় হারেন গুনুন।'] }],
            build: ['Five levels with a table of playtest failures before and after your changes.', 'পাঁচটি level, বদলের আগে ও পরে playtest-এ হারার টেবিলসহ।'],
            done: [
                ['Teach a rule without text', 'লেখা ছাড়া একটি নিয়ম শেখাতে পারেন'],
                ['Change balance from data, not mood', 'মেজাজে নয়, data দেখে balance বদলান'],
                ['Stay silent during a playtest', 'Playtest-এ চুপ থাকতে পারেন']],
            concepts: [
                    { name: ['Growth', 'বৃদ্ধি'], text: ['A small yearly-interest style growth becomes huge after many levels. Check the last level, not just the first.', 'সুদের মতো অল্প অল্প বৃদ্ধিও অনেক level পরে বিশাল হয়। শুধু প্রথম নয়, শেষ level-ও দেখুন।'] },
                    { name: ['Hits to win', 'জিততে কত আঘাত'], text: ['Enemy health ÷ player damage. It is easier to judge than either number alone.', 'শত্রুর health ÷ খেলোয়াড়ের damage। আলাদা সংখ্যার চেয়ে এটি দেখে বোঝা সহজ।'] },
                    { name: ['Playtest', 'Playtest'], text: ['Watch someone play and stay silent. Where they stop or sigh is your next task.', 'কাউকে খেলতে দিয়ে চুপ করে দেখুন। যেখানে থামেন বা বিরক্ত হন, সেটিই পরের কাজ।'] }],
                labs: ['level-curve'],
                practice: [{ key: 'patterns', do: ['Read the chapters on design patterns for growing games.', 'গেম বড় হলে যে design pattern লাগে, সেই অধ্যায়গুলো পড়ুন।'] }, { key: 'jams', do: ['Join a small jam and read every comment on your game.', 'ছোট একটি jam-এ যোগ দিন, নিজের গেমের প্রতিটি মন্তব্য পড়ুন।'] }] },
        { id: 'systems-and-saves', level: 3, title: ['Systems, saves and clean game code', 'System, save ও পরিষ্কার game code'],
            why: ['Small games grow into a mess when every object knows every other. Good structure lets you add an item or a level in minutes.', 'সব object সবাইকে চিনলে ছোট game বড় হতে হতে জট পাকায়। ভালো গঠনে কয়েক মিনিটে নতুন item বা level যোগ করা যায়।'],
            plan: [
                { days: 3, text: ['Learn events, components, object pools and data files. Clean up your arena game with them.', 'Event, component, object pool ও data file শিখুন। এগুলো দিয়ে arena game পরিষ্কার করুন।'] },
                { days: 3, text: ['Do the loot lab. Build an inventory with stacking, limits and a shop, all driven by data.', 'Loot ল্যাবটি করুন। Stack, সীমা ও দোকানসহ inventory বানান, সব data থেকে চলবে।'] },
                { days: 3, text: ['Save and load with a version number. Open an old save in a new version without losing progress.', 'Version number-সহ save ও load। নতুন version-এ পুরোনো save খুলুন, অগ্রগতি না হারিয়ে।'] }],
            build: ['An item and save system that you can move into your next game without changes.', 'এমন item ও save system যা না বদলে পরের game-এ নেওয়া যায়।'],
            done: [
                ['Add an enemy or item without new code', 'নতুন code ছাড়া শত্রু বা item যোগ করতে পারেন'],
                ['Load a save from last month', 'গত মাসের save খুলতে পারেন'],
                ['Repeat a random run exactly with a seed', 'Seed দিয়ে random খেলা হুবহু আবার চালাতে পারেন']],
            concepts: [
 { name: ['Event', 'Event'], text: ['The enemy says “I died”. Score, sound and door each listen. The enemy knows none of them.', 'শত্রু বলে “আমি মরেছি”। Score, শব্দ ও দরজা শোনে। শত্রু কাউকে চেনে না।'] },
 { name: ['Object pool', 'Object pool'], text: ['Reuse old bullets in place of making new ones. This avoids pauses while the engine cleans memory.', 'নতুন গুলি না বানিয়ে পুরোনোটি আবার ব্যবহার করুন। Memory পরিষ্কারের সময়কার থামা এড়ানো যায়।'] },
 { name: ['Seeded random', 'Seed-সহ random'], text: ['The same seed gives the same “random” numbers, so you can repeat a bug or share a level.', 'একই seed একই “random” সংখ্যা দেয়, তাই bug আবার আনা বা level share করা যায়।'] },
 { name: ['Bad-luck protection', 'খারাপ ভাগ্যের সুরক্ষা'], text: ['Pure chance can be cruel for hours. Many games raise the chance after each miss.', 'শুধু ভাগ্য ঘণ্টার পর ঘণ্টা নিষ্ঠুর হতে পারে। অনেক game প্রতি ব্যর্থতার পর সম্ভাবনা বাড়ায়।'] }],
            labs: ['loot-table'],
            practice: [{ key: 'patterns', do: ['Read the chapters on observer, object pool and component.', 'Observer, object pool ও component-এর অধ্যায় পড়ুন।'] }, { key: 'godot2d', do: ['See how signals and resources do this in one engine.', 'একটি engine-এ signal ও resource কীভাবে এ কাজ করে দেখুন।'] }] },
            { id: 'vr-and-release', level: 3, title: ['AR/VR comfort and releasing your game', 'AR/VR-এ আরাম ও গেম প্রকাশ'],
                why: ['In VR a careless camera makes people feel sick. And a game nobody can download does not help your portfolio.', 'VR-এ অসাবধান camera মানুষকে অসুস্থ করে। আর যে গেম কেউ নামাতে পারেন না, তা portfolio-তে কাজে আসে না।'],
                plan: [
                { days: 3, text: ['Study comfort rules. Do the frame-budget lab, then profile your own game and halve its worst frame.', 'আরামের নিয়ম পড়ুন। Frame-budget ল্যাব করুন, তারপর নিজের game profile করে সবচেয়ে ধীর frame অর্ধেক করুন।'] },
                { days: 4, text: ['Build a small VR or AR scene in a simulator or on a phone: look, pick up, teleport. Test it for five minutes at a time.', 'Simulator বা ফোনে ছোট VR বা AR scene: তাকানো, তোলা, teleport। একবারে পাঁচ মিনিট করে পরীক্ষা করুন।'] },
                { days: 5, text: ['Finish the final game: two minutes of play, start, win, lose, sound, credits. Watch three people and fix the worst problem.', 'চূড়ান্ত game শেষ করুন: দুই মিনিটের খেলা, শুরু, জয়, হার, শব্দ, credit। তিনজনকে দেখে সবচেয়ে বড় সমস্যা ঠিক করুন।'] },
                { days: 2, text: ['Release page: three pictures, a ten-second clip, controls, age note. Join one jam and finish it.', 'Release page: তিনটি ছবি, দশ সেকেন্ডের clip, control, বয়সের নোট। একটি jam-এ যোগ দিয়ে শেষ করুন।'] }],
            build: ['A published game page with at least ten players who were not your friends.', 'প্রকাশিত game-এর পাতা, অন্তত দশজন player যারা আপনার বন্ধু নন।'],
            done: [
                ['Keep a steady frame rate on a weak machine', 'দুর্বল যন্ত্রেও frame rate স্থির রাখতে পারেন'],
                ['Offer comfort settings from the start', 'শুরু থেকেই আরামের setting দেন'],
                ['Finish and publish, even if small', 'ছোট হলেও শেষ করে প্রকাশ করেন']],
            concepts: [
                    { name: ['Why VR makes people sick', 'VR-এ কেন খারাপ লাগে'], text: ['The eyes see movement that the body does not feel. Moving the camera without the player causes most of it.', 'চোখ নড়াচড়া দেখে, শরীর তা টের পায় না। খেলোয়াড় না নড়লেও camera নড়ালে বেশি খারাপ লাগে।'] },
                    { name: ['Comfort options', 'আরামের option'], text: ['Offer teleport, turning in steps, a seated mode and a darker edge while moving. Let the player choose.', 'Teleport, ধাপে ধাপে ঘোরা, বসে খেলা ও চলার সময় কিনারা অন্ধকার করার option দিন। খেলোয়াড় বেছে নেবেন।'] },
                    { name: ['AR', 'AR'], text: ['AR adds objects to the real room through a phone or glasses. Remind people to look around them.', 'AR ফোন বা চশমার ভেতর দিয়ে আসল ঘরে বস্তু যোগ করে। আশপাশ দেখতে মনে করিয়ে দিন।'] },
                    { name: ['Release page', 'প্রকাশের পাতা'], text: ['A short clip of real play, one clear sentence, the controls, and credit for every asset you used.', 'আসল খেলার ছোট ভিডিও, একটি স্পষ্ট বাক্য, controls, আর ব্যবহার করা প্রতিটি asset-এর credit।'] }],
                labs: ['frame-budget'],
                practice: [{ key: 'comfort', do: ['Read this before your first VR scene.', 'প্রথম VR scene-এর আগে এটি পড়ুন।'] }, { key: 'unityvr', do: ['Build VR scenes step by step. A headset helps for testing.', 'ধাপে ধাপে VR scene বানান। পরীক্ষার জন্য headset থাকলে ভালো।'] }, { key: 'gmtk', do: ['Plan for this large yearly jam in August 2027.', 'আগস্ট ২০২৭-এর এই বড় বার্ষিক jam-এর জন্য তৈরি হন।'] }] }
        ],
        project: ['Make a game that takes two minutes to play: one screen, one main action, a start, a win and a lose. Use free assets and credit them. Put it on itch.io, watch three people play, fix the biggest problem, and write down what you changed.', 'দুই মিনিটে খেলা যায় এমন গেম বানান: একটি স্ক্রিন, একটি মূল কাজ, শুরু, জেতা ও হারা। বিনামূল্যের asset নিন ও credit দিন। itch.io-তে দিন, তিনজনকে খেলতে দেখুন, সবচেয়ে বড় সমস্যা ঠিক করুন, আর কী বদলালেন লিখে রাখুন।'],
        questions: [
            { q: ['Why do we multiply movement by delta time?', 'নড়াচড়াকে delta time দিয়ে গুণ করি কেন?'], a: ['Frames do not take equal time. Speed × seconds since the last frame gives the same distance per second on every computer.', 'সব frame সমান সময় নেয় না। গতি × আগের frame থেকে পার হওয়া সেকেন্ড দিলে সব কম্পিউটারে প্রতি সেকেন্ডে একই দূরত্ব হয়।'] },
            { q: ['A bullet sometimes passes through a wall. What happened, and how do you fix it?', 'গুলি মাঝে মাঝে দেয়াল পার হয়ে যায়। কী হয়েছে, কীভাবে ঠিক করবেন?'], a: ['It moved further than the wall is thick in one frame, so no frame saw them touch. Test the whole path with a ray or sweep, or use smaller physics steps.', 'এক frame-এ সে দেয়ালের পুরুত্বের চেয়ে বেশি গেছে, তাই কোনো frame-এ ছোঁয়া ধরা পড়েনি। Ray বা sweep দিয়ে পুরো পথ পরীক্ষা করব, অথবা physics-এর ধাপ ছোট করব।'] },
            { q: ['When would you use a state machine?', 'State machine কখন ব্যবহার করবেন?'], a: ['When something has a few clear modes with different rules, such as a guard or a menu. It avoids many true/false variables that contradict each other.', 'যখন কোনো কিছুর কয়েকটি স্পষ্ট অবস্থা ও আলাদা নিয়ম থাকে, যেমন প্রহরী বা menu। এতে পরস্পরবিরোধী অনেক true/false variable এড়ানো যায়।'] },
            { q: ['Your game is not finished two days before the deadline. What do you do?', 'সময় শেষের দুই দিন আগে গেম শেষ হয়নি। কী করবেন?'], a: ['Protect the core loop, the start and the end. Cut extra levels and features, fix bugs that stop play, and test the final build on another computer.', 'মূল চক্র, শুরু ও শেষ ঠিক রাখব। বাড়তি level ও feature বাদ দেব, খেলা থামিয়ে দেয় এমন bug সারাব, আর চূড়ান্ত build অন্য কম্পিউটারে পরীক্ষা করব।'] }
        ],
        labs: [
        { id: 'delta-time', type: 'code', minutes: 10, title: ['Same speed on every computer', 'সব কম্পিউটারে একই গতি'],
                goal: ['A practice game moves the player 5 pixels every frame, so a faster computer moves them faster. Change it to use time. The player must also stop at the wall.', 'অনুশীলনের গেমে খেলোয়াড় প্রতি frame-এ ৫ pixel যায়, তাই দ্রুত কম্পিউটারে বেশি জোরে চলে। এটি সময় দিয়ে হিসাব করুন। দেয়ালে এসে থামতেও হবে।'],
                learn: ['frames is a list of delta times in seconds. New position = old position + speed × delta. The lab uses JavaScript; the idea is the same in C# and GDScript.', 'frames হলো সেকেন্ডে delta time-এর তালিকা। নতুন অবস্থান = আগের অবস্থান + গতি × delta। ল্যাবে JavaScript, তবে C# ও GDScript-এ একই ধারণা।'],
                fn: 'run', starter: '// x: start position, speed: pixels per second, frames: seconds of each frame, wall: last allowed x\nfunction run(x, speed, frames, wall) {\n  for (const dt of frames) {\n    x = x + 5;\n  }\n  return x;\n}',
                solution: 'function run(x, speed, frames, wall) {\n  for (const dt of frames) {\n    x = Math.min(x + speed * dt, wall);\n  }\n  return x;\n}',
                tests: [
                    { args: [0, 100, [0.5, 0.5], 1000], want: 100, label: ['A slow computer, 2 frames in one second: moves 100', 'ধীর কম্পিউটার, এক সেকেন্ডে ২ frame: ১০০ যায়'] },
                    { args: [0, 100, [0.25, 0.25, 0.25, 0.25], 1000], want: 100, label: ['A faster computer, 4 frames in one second: also moves 100', 'দ্রুত কম্পিউটার, এক সেকেন্ডে ৪ frame: এখানেও ১০০'] },
                    { args: [40, 60, [], 1000], want: 40, label: ['No frame has passed: stays at 40', 'কোনো frame যায়নি: ৪০-এই থাকে'] },
                    { args: [90, 200, [0.1, 0.1], 100], want: 100, label: ['Stops at the wall at 100', '১০০-তে দেয়ালে থামে'] }],
                after: ['In Godot the value is called delta, in Unity Time.deltaTime. If something runs faster on a better computer, look for a missing delta.', 'Godot-এ এর নাম delta, Unity-তে Time.deltaTime। ভালো কম্পিউটারে কিছু দ্রুত চললে দেখুন delta বাদ পড়েছে কি না।'] },
        { id: 'jump-feel', type: 'studio', minutes: 10, title: ['Tune a jump that feels good', 'আরামদায়ক লাফ ঠিক করা'],
                goal: ['A practice platform game has a floaty jump. The player must reach a ledge 3 tiles high and clear a gap of 5 tiles, and still feel quick.', 'অনুশীলনের platform গেমে লাফটি ভাসা ভাসা। খেলোয়াড়কে ৩ ঘর উঁচু তাকে উঠতে আর ৫ ঘরের ফাঁক পার হতে হবে, আবার চটপটেও লাগতে হবে।'],
                learn: ['You choose height and time; the maths gives gravity. Many platform games pull the player down harder than they go up, which feels less floaty.', 'আপনি উচ্চতা ও সময় ঠিক করেন, গণিত gravity বের করে দেয়। অনেক platform গেমে ওঠার চেয়ে নামার টান বেশি, এতে ভাসা ভাব কমে।'],
                controls: [
                    { id: 'height', label: ['Jump height', 'লাফের উচ্চতা'], type: 'range', min: 1, max: 5, step: 0.25, value: 2, unit: ['tiles', 'ঘর'] },
                    { id: 'rise', label: ['Time to the top', 'ওপরে ওঠার সময়'], type: 'range', min: 0.2, max: 0.9, step: 0.05, value: 0.8, unit: ['s', 'সেকেন্ড'] },
                    { id: 'fall', label: ['Pull on the way down', 'নামার সময় টান'], type: 'range', min: 1, max: 3, step: 0.25, value: 1, unit: ['times', 'গুণ'] },
                    { id: 'speed', label: ['Running speed', 'দৌড়ের গতি'], type: 'range', min: 3, max: 12, step: 0.5, value: 4, unit: ['tiles/s', 'ঘর/সেকেন্ড'] }],
                view(v, pick) {
                    const j = jump(v), S = 36, x0 = 60, ground = 250, X = x => x0 + x * S, Y = y => ground - y * S, dots = [], bn = pick(['e', 'b']) === 'b', n = x => bn ? Number(x.toFixed(2)).toLocaleString('bn-BD') : String(Number(x.toFixed(2)));
                    let path = ''; for (let i = 0; i <= 40; i++) { const t = j.air * i / 40; path += (i ? 'L' : 'M') + X(v.speed * t).toFixed(1) + ' ' + Y(j.y(t)).toFixed(1); }
                    for (let t = 0; t <= j.air; t += 0.1) dots.push(`<circle cx="${X(v.speed * t).toFixed(1)}" cy="${Y(j.y(t)).toFixed(1)}" r="4" fill="var(--accent)"/>`);
                    const ok = j.reach >= 5.5;
                    return `<svg viewBox="0 0 520 300" width="100%" role="img" aria-label="${pick(['The path of the jump', 'লাফের পথ'])}"><rect width="520" height="300" rx="12" fill="var(--surface)"/>${[1, 2, 3, 4, 5].map(h => `<line x1="30" x2="510" y1="${Y(h)}" y2="${Y(h)}" stroke="var(--line)"/><text x="10" y="${Y(h) + 5}" font-size="13" fill="var(--ink-soft)">${n(h)}</text>`).join('')}<rect x="0" y="${ground}" width="${X(0.25)}" height="50" fill="var(--ink-soft)"/><rect x="${X(5.25)}" y="${ground}" width="${520 - X(5.25)}" height="50" fill="var(--ink-soft)"/><rect x="${X(9)}" y="${Y(3)}" width="${520 - X(9)}" height="10" fill="var(--ink-soft)"/><text x="${X(1.6)}" y="282" font-size="14" fill="var(--ink)">${pick(['gap: 5 tiles', 'ফাঁক: ৫ ঘর'])}</text><path d="${path}" fill="none" stroke="var(--accent)" stroke-width="3"/>${dots.join('')}<circle cx="${X(0)}" cy="${Y(0) - 9}" r="9" fill="var(--ink)"/><text x="${Math.min(430, X(j.reach) - 6).toFixed(1)}" y="${ground - 10}" font-size="18" fill="var(--ink)">${ok ? '✓' : '✗'}</text></svg><p style="font-size:14px;color:var(--ink-soft)">${pick([`In the air ${n(j.air)} s, distance ${n(j.reach)} tiles, gravity up ${n(j.g)}, down ${n(j.down)}, start speed ${n(j.up)}. One dot is 0.1 s.`, `বাতাসে ${n(j.air)} সেকেন্ড, দূরত্ব ${n(j.reach)} ঘর, ওঠার gravity ${n(j.g)}, নামার ${n(j.down)}, শুরুর গতি ${n(j.up)}। এক ফোঁটা মানে ০.১ সেকেন্ড।`])}</p>`;
                },
                tasks: [
                    { text: ['Rise a little over 3 tiles, but not more than 3.5', '৩ ঘরের একটু বেশি উঠুন, তবে ৩.৫-এর বেশি নয়'], hint: ['The ledge is at 3. Leave a little room for error.', 'তাকটি ৩-এ। একটু বাড়তি রাখুন।'], check: v => v.height > 3 && v.height <= 3.5 },
                    { text: ['The whole jump takes 0.75 seconds or less', 'পুরো লাফে ০.৭৫ সেকেন্ড বা কম লাগে'], hint: ['Shorten the time to the top, then pull harder on the way down.', 'ওপরে ওঠার সময় কমান, তারপর নামার টান বাড়ান।'], check: v => jump(v).air <= 0.75 },
                    { text: ['Fall faster than you rise', 'ওঠার চেয়ে দ্রুত নামুন'], hint: ['Use a pull above 1.', 'টান ১-এর বেশি দিন।'], check: v => v.fall > 1 },
                    { text: ['Clear the gap: travel at least 5.5 tiles', 'ফাঁক পার হন: অন্তত ৫.৫ ঘর যান'], hint: ['Distance = running speed × time in the air.', 'দূরত্ব = দৌড়ের গতি × বাতাসে থাকার সময়।'], check: v => jump(v).reach >= 5.5 }],
                solution: { height: 3.25, rise: 0.4, fall: 2, speed: 8.5 },
                after: ['A quicker jump covers less ground, so running speed had to rise. In games every number pulls on another one. Change one at a time and play again.', 'লাফ দ্রুত হলে দূরত্ব কমে, তাই দৌড়ের গতি বাড়াতে হলো। গেমে একটি সংখ্যা আরেকটিকে টানে। একবারে একটি বদলান, আবার খেলুন।'] },
        { id: 'hitbox', type: 'code', minutes: 12, title: ['Do these two boxes touch?', 'এই দুই box কি ছুঁয়েছে?'],
                goal: ['Write the collision test for a small practice game. A box is { x, y, w, h }, and x, y is its top left corner. Boxes that only share an edge do not count as a hit.', 'ছোট একটি অনুশীলনের গেমের collision পরীক্ষা লিখুন। Box হলো { x, y, w, h }, আর x, y তার ওপরের বাঁ কোণ। শুধু কিনারা ছুঁলে আঘাত ধরা হবে না।'],
                learn: ['Two ranges overlap when each one starts before the other ends. Check this for x and for y.', 'দুটি পরিসর তখনই মেলে, যখন প্রতিটি শুরু হয় অন্যটি শেষ হওয়ার আগে। x ও y দুটির জন্যই দেখুন।'],
                fn: 'hit', starter: 'function hit(a, b) {\n  // This checks only x. What is missing?\n  return a.x < b.x + b.w && b.x < a.x + a.w;\n}',
                solution: 'function hit(a, b) {\n  return a.x < b.x + b.w && b.x < a.x + a.w &&\n         a.y < b.y + b.h && b.y < a.y + a.h;\n}',
                tests: [
                    { args: [{ x: 0, y: 0, w: 10, h: 10 }, { x: 5, y: 5, w: 10, h: 10 }], want: true, label: ['Overlapping boxes: hit', 'একটির ওপর আরেকটি: আঘাত'] },
                    { args: [{ x: 0, y: 0, w: 10, h: 10 }, { x: 5, y: 50, w: 10, h: 10 }], want: false, label: ['One far below the other: no hit', 'একটি অনেক নিচে: আঘাত নয়'] },
                    { args: [{ x: 0, y: 0, w: 10, h: 10 }, { x: 0, y: 10, w: 10, h: 10 }], want: false, label: ['Standing exactly on top: no hit', 'ঠিক ওপরে দাঁড়ানো: আঘাত নয়'] },
                    { args: [{ x: 0, y: 0, w: 100, h: 100 }, { x: 40, y: 40, w: 5, h: 5 }], want: true, label: ['A small box inside a large one: hit', 'বড়টির ভেতরে ছোটটি: আঘাত'] },
                    { args: [{ x: 30, y: 0, w: 10, h: 10 }, { x: 0, y: 0, w: 10, h: 10 }], want: false, label: ['Side by side with a gap: no hit', 'পাশাপাশি, মাঝে ফাঁক: আঘাত নয়'] }],
                after: ['This is called an AABB test, and engines use it as a first quick check. Your tests covered touching edges and one box inside another, where most mistakes hide.', 'এর নাম AABB পরীক্ষা, engine প্রথম দ্রুত যাচাইয়ে এটি ব্যবহার করে। কিনারা ছোঁয়া ও ভেতরে থাকা, এই দুই জায়গাতেই বেশি ভুল লুকায়, আর সেগুলোও পরীক্ষা হলো।'] },
        { id: 'guard-brain', type: 'code', minutes: 14, title: ['Give a guard a brain', 'প্রহরীকে বুদ্ধি দেওয়া'],
                goal: ['A practice guard has three states: patrol, chase and return. Write next(state, distance, atPost), which gives the next state.', 'অনুশীলনের প্রহরীর তিন অবস্থা: patrol, chase ও return। next(state, distance, atPost) লিখুন, যা পরের অবস্থা দেয়।'],
                learn: ['Rules: within 5 tiles the guard always chases. A chasing guard gives up when the player is more than 8 tiles away and returns. A returning guard patrols again once it is at its post.', 'নিয়ম: ৫ ঘরের মধ্যে এলে প্রহরী সবসময় তাড়া করে। তাড়ার সময় খেলোয়াড় ৮ ঘরের বেশি দূরে গেলে ছেড়ে দিয়ে return করে। ফিরে জায়গায় পৌঁছালে আবার patrol।'],
                fn: 'next', starter: 'function next(state, distance, atPost) {\n  if (distance <= 5) return "chase";\n  return "patrol";\n}',
                solution: 'function next(state, distance, atPost) {\n  if (distance <= 5) return "chase";\n  if (state === "chase") return distance > 8 ? "return" : "chase";\n  if (state === "return") return atPost ? "patrol" : "return";\n  return "patrol";\n}',
                tests: [
                    { args: ['patrol', 20, true], want: 'patrol', label: ['Nobody near: keep patrolling', 'কাছে কেউ নেই: পাহারা চলবে'] },
                    { args: ['patrol', 5, true], want: 'chase', label: ['Player at 5 tiles: chase', 'খেলোয়াড় ৫ ঘরে: তাড়া'] },
                    { args: ['chase', 7, false], want: 'chase', label: ['Player at 7 while chasing: do not give up yet', 'তাড়ার সময় ৭ ঘরে: এখনই ছাড়বে না'] },
                    { args: ['chase', 9, false], want: 'return', label: ['Player at 9 while chasing: go back', 'তাড়ার সময় ৯ ঘরে: ফিরে যাও'] },
                    { args: ['return', 12, false], want: 'return', label: ['Still walking back', 'এখনো ফিরছে'] },
                    { args: ['return', 12, true], want: 'patrol', label: ['Back at the post: patrol', 'জায়গায় ফিরেছে: পাহারা'] },
                    { args: ['return', 4, false], want: 'chase', label: ['Sees the player on the way back: chase again', 'ফেরার পথে খেলোয়াড়কে দেখল: আবার তাড়া'] }],
                after: ['The space between 5 and 8 stops the guard from changing its mind every frame. This trick is called hysteresis, and thermostats use it too.', '৫ ও ৮-এর মাঝের জায়গাটুকু প্রহরীকে প্রতি frame-এ মন বদলানো থেকে থামায়। কৌশলটির নাম hysteresis, thermostat-ও এটি ব্যবহার করে।'] },
        { id: 'level-curve', type: 'studio', minutes: 10, title: ['Balance ten levels', 'দশটি level-এ ভারসাম্য'],
                goal: ['In a practice game a level 1 enemy needs 4 hits. Enemies and the player both grow stronger every level. Right now level 10 is unfair.', 'অনুশীলনের গেমে level 1-এর শত্রু ৪ আঘাতে হারে। প্রতি level-এ শত্রু ও খেলোয়াড় দুজনেই শক্তিশালী হয়। এখন level 10 অন্যায্য।'],
                learn: ['Hits to win = enemy health ÷ player damage. If enemies grow faster than the player, the number climbs level after level.', 'জিততে আঘাত = শত্রুর health ÷ খেলোয়াড়ের damage। শত্রু বেশি হারে বাড়লে প্রতি level-এ সংখ্যাটি বাড়তে থাকে।'],
                controls: [
                    { id: 'enemy', label: ['Enemy health grows each level by', 'প্রতি level-এ শত্রুর health বাড়ে'], type: 'range', min: 0, max: 60, step: 5, value: 50, unit: ['%', '%'] },
                    { id: 'player', label: ['Player damage grows each level by', 'প্রতি level-এ খেলোয়াড়ের damage বাড়ে'], type: 'range', min: 0, max: 60, step: 5, value: 10, unit: ['%', '%'] }],
                view(v, pick) {
                    const h = levels(v), top = Math.max(12, ...h), bn = pick(['e', 'b']) === 'b', n = x => bn ? Number(x.toFixed(1)).toLocaleString('bn-BD') : String(Number(x.toFixed(1))), Y = x => 230 - 190 * x / top;
                    return `<svg viewBox="0 0 520 270" width="100%" role="img" aria-label="${pick(['Hits needed on each level', 'প্রতি level-এ কত আঘাত লাগে'])}"><rect width="520" height="270" rx="12" fill="var(--surface)"/><rect x="34" y="${Y(8).toFixed(1)}" width="476" height="${(Y(5) - Y(8)).toFixed(1)}" fill="var(--mint)"/><text x="40" y="22" font-size="13" fill="var(--ink-soft)">${pick(['Green band: the goal for level 10, 5 to 8 hits', 'সবুজ অংশ: level 10-এর লক্ষ্য, ৫ থেকে ৮ আঘাত'])}</text>${h.map((x, i) => `<rect x="${42 + i * 47}" y="${Y(x).toFixed(1)}" width="32" height="${(230 - Y(x)).toFixed(1)}" rx="4" fill="var(--accent)"/><text x="${58 + i * 47}" y="${(Y(x) - 5).toFixed(1)}" font-size="13" text-anchor="middle" fill="var(--ink)">${n(x)}</text><text x="${58 + i * 47}" y="250" font-size="13" text-anchor="middle" fill="var(--ink-soft)">${n(i + 1)}</text>`).join('')}</svg><p style="font-size:14px;color:var(--ink-soft)">${pick(['Bars: hits needed to beat one enemy, levels 1 to 10.', 'দাগ: একটি শত্রুকে হারাতে কত আঘাত, level ১ থেকে ১০।'])}</p>`;
                },
                tasks: [
                    { text: ['Level 10 needs between 5 and 8 hits', 'Level 10-এ ৫ থেকে ৮ আঘাত লাগে'], hint: ['Bring the two growth numbers closer together.', 'দুটি বৃদ্ধির সংখ্যা কাছাকাছি আনুন।'], check: v => levels(v)[9] >= 5 && levels(v)[9] <= 8 },
                    { text: ['The game gets a little harder on every level', 'প্রতি level-এ গেম একটু কঠিন হয়'], hint: ['Enemies must grow slightly faster than the player.', 'শত্রুকে খেলোয়াড়ের চেয়ে সামান্য দ্রুত বাড়তে হবে।'], check: v => levels(v).every((x, i, a) => !i || x > a[i - 1]) },
                    { text: ['The player still feels stronger: damage grows by 20% or more', 'খেলোয়াড় নিজেকে শক্তিশালী মনে করেন: damage অন্তত ২০% বাড়ে'], hint: ['Raise the player first, then set the enemy just above.', 'আগে খেলোয়াড়েরটি বাড়ান, তারপর শত্রুরটি তার একটু ওপরে রাখুন।'], check: v => v.player >= 20 }],
                solution: { enemy: 25, player: 20 },
                after: ['A 40-point gap in growth looked harmless on level 2 and was impossible by level 10. Always draw the whole curve, then check it with real players.', 'বৃদ্ধির ৪০ পয়েন্টের ফারাক level 2-এ নিরীহ মনে হয়েছিল, level 10-এ তা অসম্ভব হয়ে গেল। সবসময় পুরো রেখাটি আঁকুন, তারপর আসল খেলোয়াড় দিয়ে মেলান।'] },
        { id: 'catch-fruit', type: 'code', minutes: 30, title: ['Write the rules of a whole small game', 'ছোট একটি game-এর সব নিয়ম লিখুন'],
 goal: ['A basket catches mangoes that fall down five lanes. Write the update that runs once per tick: move, fall, catch, miss, game over.', 'ঝুড়ি পাঁচটি সারিতে পড়া আম ধরে। প্রতি tick-এ চলা update লিখুন: নড়া, পড়া, ধরা, ফসকানো, শেষ।'],
 learn: ['A game is a state and a rule that makes the next state. Order matters: first the player moves, then things fall, then you check what was caught.', 'Game হলো একটি অবস্থা আর পরের অবস্থা বানানোর নিয়ম। ক্রম জরুরি: আগে player নড়ে, তারপর জিনিস পড়ে, তারপর কী ধরা পড়ল দেখা হয়।'],
 after: ['You wrote a complete game without any graphics. Keeping rules apart from drawing makes a game easy to test and to change.', 'কোনো ছবি ছাড়াই পুরো game লিখলেন। নিয়ম ও আঁকা আলাদা রাখলে game পরীক্ষা ও বদল সহজ।'],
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
 { args: [['stay', 'stay', 'stay', 'stay'], [{ tick: 0, lane: 2 }]], want: { score: 1, lives: 3, basket: 2, ticks: 4 }, label: ['One mango falls into the waiting basket', 'একটি আম অপেক্ষায় থাকা ঝুড়িতে পড়ে'] },
 { args: [['left', 'left', 'left', 'left'], []], want: { score: 0, lives: 3, basket: 0, ticks: 4 }, label: ['The basket stops at the wall', 'ঝুড়ি দেয়ালে থামে'] },
 { args: [['stay', 'stay', 'stay', 'right'], [{ tick: 0, lane: 3 }]], want: { score: 1, lives: 3, basket: 3, ticks: 4 }, label: ['A last-moment move still catches', 'শেষ মুহূর্তে নড়লেও ধরা পড়ে'] },
 { args: [['stay', 'stay', 'stay', 'stay', 'stay', 'stay'], [{ tick: 0, lane: 0 }, { tick: 0, lane: 1 }, { tick: 0, lane: 4 }, { tick: 1, lane: 2 }]], want: { score: 0, lives: 0, basket: 2, ticks: 4 }, label: ['Three misses end the game at once', 'তিনটি ফসকালে সঙ্গে সঙ্গে শেষ'] },
 { args: [['stay', 'stay', 'stay'], [{ tick: 0, lane: 2 }]], want: { score: 0, lives: 3, basket: 2, ticks: 3 }, label: ['The mango is still in the air', 'আম তখনও বাতাসে'] }] },
        { id: 'loot-table', type: 'code', minutes: 45, title: ['Fair luck: loot with a seed and a safety net', 'ন্যায্য ভাগ্য: seed ও সুরক্ষাসহ loot'],
 goal: ['Players of a practice game say the rare sword never drops. Build a loot table that is random, can be repeated exactly, and protects against terrible luck.', 'অনুশীলনের game-এ player-রা বলেন দুর্লভ তলোয়ার কখনো পড়ে না। এমন loot table বানান যা random, হুবহু আবার চালানো যায়, আর খুব খারাপ ভাগ্য থেকে বাঁচায়।'],
 learn: ['Add up all weights, take a random number below the sum, and walk through the list until you pass it. The next random number comes from the last one: seed = (seed × 1103515245 + 12345) mod 2147483648.', 'সব weight যোগ করুন, যোগফলের নিচে একটি random সংখ্যা নিন, পার না হওয়া পর্যন্ত তালিকা ধরে এগোন। পরের random সংখ্যা আগেরটি থেকে আসে: seed = (seed × 1103515245 + 12345) mod 2147483648।'],
 after: ['Tell players the real chances, and never sell this kind of luck to children for money. Many places have rules about paid loot boxes.', 'Player-কে আসল সম্ভাবনা জানান, আর শিশুদের কাছে টাকায় এই ভাগ্য বিক্রি করবেন না। টাকার loot box নিয়ে অনেক জায়গায় নিয়ম আছে।'],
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
 { args: [[{item: 'herb', weight: 70}, {item: 'coin', weight: 25}, {item: 'sword', weight: 5}], 6, 1, 'sword', 99], want: ['coin', 'coin', 'coin', 'coin', 'coin', 'sword'], label: ['Six chests with one seed', 'এক seed-এ ছয়টি বাক্স'] },
 { args: [[{item: 'herb', weight: 70}, {item: 'coin', weight: 25}, {item: 'sword', weight: 5}], 8, 7, 'sword', 3], want: ['herb', 'herb', 'herb', 'sword', 'herb', 'herb', 'herb', 'sword'], label: ['After three misses the fourth is the sword', 'তিনবার না পেলে চতুর্থটি তলোয়ার'] },
 { args: [[{item: 'only', weight: 1}], 3, 5, 'only', 10], want: ['only', 'only', 'only'], label: ['One item in the table', 'টেবিলে একটিই item'] },
 { args: [[{item: 'a', weight: 1}, {item: 'b', weight: 1}], 0, 5, 'b', 1], want: [], label: ['No chest, no drop', 'বাক্স নেই, item নেই'] }] },
        { id: 'frame-budget', type: 'studio', minutes: 25, title: ['Fit a VR scene into 13.9 milliseconds', 'VR scene ১৩.৯ মিলিসেকেন্ডে আঁটান'],
 goal: ['Your made-up village scene must run on a small headset at 72 frames a second. It is too slow now. Choose what to give up so that it still looks good.', 'আপনার কাল্পনিক গ্রামের scene ছোট headset-এ সেকেন্ডে ৭২ frame চলতে হবে। এখন ধীর। দেখতে ভালো রেখে কী ছাড়বেন বেছে নিন।'],
 learn: ['At 72 frames a second you have 1000 ÷ 72 = 13.9 ms for everything. In this simplified model, time = script + draw calls + triangles + live lights and shadows. The numbers are invented; a real profiler gives yours.', 'সেকেন্ডে ৭২ frame-এ সবকিছুর জন্য সময় ১০০০ ÷ ৭২ = ১৩.৯ ms। এই সহজ model-এ সময় = script + draw call + triangle + জীবন্ত আলো ও ছায়া। সংখ্যাগুলো বানানো, আসলটি profiler দেবে।'],
 after: ['Batching and baked light saved most of the time and cost almost no beauty. Measure first, then cut the largest bar. In VR a missed frame can make people feel sick.', 'Batching ও baked আলো সবচেয়ে বেশি সময় বাঁচাল, সৌন্দর্য প্রায় কমল না। আগে মাপুন, তারপর সবচেয়ে বড় দাগ কাটুন। VR-এ frame হারালে মানুষ অসুস্থ বোধ করতে পারেন।'],
 controls: [{ id: 'houses', type: 'range', label: ['Houses in view', 'চোখের সামনে ঘর'], min: 10, max: 60, step: 5, value: 60 }, { id: 'detail', type: 'range', label: ['Triangles per house, thousands', 'প্রতি ঘরে triangle, হাজার'], min: 1, max: 20, step: 1, value: 14 }, { id: 'batch', type: 'check', label: ['Draw equal houses together (batching)', 'একই রকম ঘর একসঙ্গে আঁকুন (batching)'], value: false }, { id: 'light', type: 'select', label: ['Light', 'আলো'], options: [{ id: 'live', text: ['4 live lights with shadows', 'ছায়াসহ ৪টি জীবন্ত আলো'] }, { id: 'one', text: ['1 live light', '১টি জীবন্ত আলো'] }, { id: 'baked', text: ['Baked light', 'Baked আলো'] }], value: 'live' }],
 ...(() => {
  const cost = v => ({ script: 2, calls: (v.batch ? 4 + v.houses * 0.1 : v.houses * 6) * 0.03, tris: v.houses * v.detail * 0.012, light: { live: 7, one: 2.5, baked: 0.4 }[v.light] });
  const total = v => Object.values(cost(v)).reduce((a, b) => a + b, 0);
  return { view: (v, pick) => {
   const c = cost(v), t = total(v), names = { script: ['Script', 'Script'], calls: ['Draw calls', 'Draw call'], tris: ['Triangles', 'Triangle'], light: ['Light', 'আলো'] }, w = ms => Math.min(500, ms * 18);
   return '<svg viewBox="0 0 640 250" width="100%" role="img" aria-label="' + pick(['Time used by each part of a frame', 'এক frame-এর প্রতিটি অংশের সময়']) + '">' + Object.entries(c).map(([k, ms], i) => '<text x="8" y="' + (32 + i * 44) + '" font-size="15" fill="var(--ink)">' + pick(names[k]) + '</text><rect x="110" y="' + (14 + i * 44) + '" width="' + w(ms).toFixed(1) + '" height="26" rx="5" fill="var(--accent)"/><text x="' + (118 + w(ms)).toFixed(1) + '" y="' + (32 + i * 44) + '" font-size="14" fill="var(--ink-soft)">' + ms.toFixed(1) + ' ms</text>').join('') + '<text x="8" y="' + 214 + '" font-size="15" font-weight="700" fill="var(--ink)">' + pick(['Total', 'মোট']) + '</text><rect x="110" y="196" width="' + w(t).toFixed(1) + '" height="26" rx="5" fill="' + (t <= 13.9 ? 'var(--green)' : '#b3402e') + '"/><line x1="' + (110 + 13.9 * 18) + '" x2="' + (110 + 13.9 * 18) + '" y1="4" y2="230" stroke="var(--ink)" stroke-dasharray="5 4"/><text x="' + (116 + 13.9 * 18) + '" y="243" font-size="13" fill="var(--ink-soft)">13.9 ms</text></svg><p><strong>' + t.toFixed(1) + ' ms</strong> · ' + pick(['about ', 'প্রায় ']) + Math.min(72, Math.floor(1000 / t)) + pick([' frames a second', ' frame প্রতি সেকেন্ডে']) + '</p>'; },
  tasks: [
  { text: ['Fit everything into 13.9 ms.', 'সবকিছু ১৩.৯ ms-এর মধ্যে আনুন।'], hint: ['Look for the longest bar first.', 'আগে সবচেয়ে লম্বা দাগ দেখুন।'], check: v => total(v) <= 13.9 },
  { text: ['Keep a real village: at least 50 houses.', 'গ্রাম যেন গ্রামই থাকে: অন্তত ৫০টি ঘর।'], hint: ['Drawing equal houses together is almost free.', 'একই রকম ঘর একসঙ্গে আঁকলে খরচ খুব কম।'], check: v => v.houses >= 50 },
  { text: ['Keep at least 10,000 triangles per house, because people walk up to them.', 'প্রতি ঘরে অন্তত ১০,০০০ triangle রাখুন, কারণ মানুষ কাছে যান।'], hint: ['Then the time must come from the light and the draw calls.', 'তাহলে সময় বাঁচাতে হবে আলো ও draw call থেকে।'], check: v => v.detail >= 10 },
  { text: ['Leave 3 ms free for bad moments.', 'খারাপ মুহূর্তের জন্য ৩ ms খালি রাখুন।'], hint: ['13.9 − 3 = 10.9 ms.', '13.9 − 3 = 10.9 ms।'], check: v => total(v) <= 10.9 }] };
 })(), solution: { houses: 50, detail: 10, batch: true, light: 'baked' } }
    ]
    });
})();
