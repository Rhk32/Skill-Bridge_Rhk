// Lessons of the game sector. Format: careers/sector-lessons.js.
SectorLessons.add('game', {
    'first-game': [
        { id: 'choose-engine', title: ['Choose an engine and stay with it', 'একটি ইঞ্জিন বেছে তাতেই থাকুন'], min: 15,
            idea: [['An engine already does drawing, input, sound and physics, so you can work on the game itself. Godot is free and open source, light, and good for 2D. Unity uses C# and is strong on phones and in jobs. Unreal shows the most realistic 3D and wants a strong computer.', 'ছবি আঁকা, বোতাম পড়া, শব্দ আর physics, এসব কাজ ইঞ্জিন আগে থেকেই পারে, তাই আপনি গেমটি নিয়েই ভাবতে পারেন। Godot ফ্রি আর open source, হালকা, 2D-র জন্য ভালো। Unity-তে C# লাগে, ফোনের গেম আর চাকরির বাজারে এটি শক্ত। Unreal সবচেয়ে বাস্তব 3D দেখাতে পারে, তবে তার জন্য শক্তিশালী কম্পিউটার লাগে।'],
                ['The ideas in this sector are the same in all three. So take the one that runs well on your computer and has jobs or friends near you, and finish three small games with it. Changing the engine feels like progress, but it is a way of not finishing.', 'এখানে যা শিখবেন, তা তিনটি ইঞ্জিনেই একই রকম। তাই যেটি আপনার কম্পিউটারে ভালো চলে, আর যেটি জানেন এমন বন্ধু বা চাকরি কাছে আছে, সেটিই নিন। তারপর সেটি দিয়ে ছোট তিনটি গেম শেষ করুন। বারবার ইঞ্জিন বদলালে মনে হয় এগোচ্ছি, আসলে কিছুই শেষ হয় না।']],
            example: { code: `You have / want                       Sensible first choice
old laptop, 2D game                   Godot 4 (GDScript)
job in a mobile game studio           Unity (C#)
strong PC, realistic 3D               Unreal (Blueprints, C++)

Week 1: follow the official first game, change three things in it`, note: ['This is our advice. Look at the licence terms of the engine before you sell a game.', 'এটি আমাদের পরামর্শ মাত্র। গেম বিক্রির আগে ইঞ্জিনের লাইসেন্সের শর্তগুলো পড়ে নিন।'] },
            mistakes: [['Writing an own engine first.', 'আগে নিজের ইঞ্জিন বানাতে বসা।'], ['Watching forty tutorials without changing anything.', 'কিছু না বদলে চল্লিশটি tutorial দেখা।']],
            task: ['Install one engine and finish its official first game. Then change the speed, the picture and one rule.', 'একটি ইঞ্জিন ইনস্টল করে তাদের নিজেদের দেওয়া প্রথম গেমটি শেষ করুন। তারপর সেখানে গতি, ছবি আর একটি নিয়ম বদলে দিন।'], link: 'godot2d',
            quiz: [{ q: ['What does an engine do for you?', 'ইঞ্জিন আপনার জন্য কী করে?'], right: ['Drawing, input, sound and physics', 'আঁকা, ইনপুট, শব্দ ও physics'], wrong: [['It invents the game', 'গেমের ভাবনা দেয়'], ['It finds players', 'প্লেয়ার খোঁজে']], why: ['The idea and the fun stay your work.', 'ভাবনা আর মজা আনা আপনারই কাজ।'] },
                { q: ['Which language does Unity use?', 'Unity-তে কোন ভাষা?'], right: 'C#', wrong: ['GDScript', 'PHP'], why: ['GDScript belongs to Godot.', 'GDScript হলো Godot-এর।'] }] },
        { id: 'scenes-objects', title: ['Scenes, objects and scripts', 'Scene, object ও স্ক্রিপ্ট'], min: 25,
            idea: [['A scene is a tree of objects. In Godot they are nodes, in Unity GameObjects with components. A player is a body, with a picture, a collision shape and a script below it. You build it once and use it many times.', 'একটি scene হলো গাছের মতো সাজানো অনেকগুলো জিনিস। Godot-এ এদের বলে node, আর Unity-তে GameObject, যার সঙ্গে component লাগানো থাকে। যেমন প্লেয়ার হলো একটি body, তার নিচে একটি ছবি, ধাক্কা বোঝার একটি আকার আর একটি স্ক্রিপ্ট। একবার বানালে বারবার ব্যবহার করা যায়।'],
                ['Make each thing its own small scene (Unity: prefab): player, coin, enemy. Then the level only places them. If you change the coin scene, all fifty coins change. Values that a designer wants to try, such as speed, are shown in the editor.', 'প্রতিটি জিনিসের জন্য ছোট আলাদা scene বানান (Unity-তে prefab): প্লেয়ার, কয়েন, enemy। Level শুধু ঠিক করবে কোনটি কোথায় বসবে। তাহলে কয়েনের scene একবার বদলালেই পঞ্চাশটি কয়েন বদলে যায়। আর গতির মতো যে মানগুলো বারবার বদলে দেখতে হয়, সেগুলো editor-এ দেখান।']],
            example: { code: `Player (CharacterBody2D)
  Sprite2D
  CollisionShape2D
  player.gd

extends CharacterBody2D
@export var speed := 220.0          # changeable in the editor

func _physics_process(_delta):
    var way := Input.get_axis("left", "right")
    velocity.x = way * speed
    move_and_slide()`, note: ['get_axis gives -1, 0 or 1. With a controller also values between them.', 'get_axis দেয় -1, 0 বা 1। Controller থাকলে মাঝামাঝি মানও আসে।'] },
            mistakes: [['One giant script for the whole game.', 'পুরো গেমের জন্য একটি বিশাল স্ক্রিপ্ট।'], ['Copying the coin fifty times instead of using one scene.', 'একটি scene বারবার ব্যবহার না করে কয়েনটি পঞ্চাশবার কপি করা।']],
            task: ['Build a player and a coin as own scenes. Place ten coins and change them all with one edit.', 'প্লেয়ার আর কয়েনকে আলাদা scene হিসেবে বানান। দশটি কয়েন বসান, তারপর এক জায়গায় বদলে সবগুলো একসঙ্গে বদলে দিন।'], link: 'gdscript',
            quiz: [{ q: ['Fifty coins should turn blue. Best case?', 'পঞ্চাশটি কয়েন নীল করতে হবে। কাজটি ভালোভাবে সাজানো থাকলে কী করতে হয়?'], right: ['Change the coin scene once', 'Coin scene একবার বদলানো'], wrong: [['Change fifty coins', 'পঞ্চাশটি বদলানো'], ['Make a new level', 'নতুন level বানানো']], why: ['They all come from the same scene.', 'সবগুলো একই scene থেকে আসা।'] },
                { q: ['What is @export for?', '@export কেন?'], right: ['To change the value in the editor', 'Editor থেকেই মান বদলাতে'], wrong: [['To sell the game', 'গেম বিক্রি করতে'], ['To save the game', 'গেম সেভ করতে']], why: ['You can try speeds without touching the code.', 'কোড না ছুঁয়ে গতি বদলে দেখা যায়।'] }] },
        { id: 'core-loop', title: ['The core loop, first with grey boxes', 'Core loop, আগে ধূসর বাক্স দিয়ে'], min: 20,
            idea: [['The core loop is what the player does every few seconds: see, decide, act, get something, again. Test it with grey boxes. If moving and catching is not nice there, no picture will save it.', 'কয়েক সেকেন্ড পরপর প্লেয়ার যা করেন, সেটিই core loop: দেখা, ঠিক করা, কিছু করা, কিছু পাওয়া, আবার শুরু। ধূসর কয়েকটি বাক্স দিয়েই এটি পরীক্ষা করুন। সেখানে নড়াচড়া আর ধরাধরি করে মজা না পেলে, সুন্দর ছবি দিয়ে গেমটি বাঁচানো যাবে না।'],
                ['A good loop has a small choice with a price: go for the far coin or stay safe? Without a choice it is a film, without a price it is work. Say your loop in one sentence with verbs. If you need three sentences, it is still too much.', 'ভালো loop-এ ছোট একটি সিদ্ধান্ত থাকে, আর তার একটি দাম থাকে: দূরের কয়েনটি আনতে যাব, নাকি নিরাপদে থাকব? সিদ্ধান্ত না থাকলে সেটি সিনেমা, আর দাম না থাকলে শুধু খাটুনি। নিজের loop-টি এক বাক্যে বলুন। তিন বাক্য লাগলে বুঝবেন, এখনো অনেক কিছু বেশি আছে।']],
            example: { code: `Rickshaw Rush
Loop     Pick up a passenger, choose a street, avoid holes, get paid
Choice   short street with holes, or long smooth street
Price    each hole costs comfort, the clock is running
Reward   coins, then a faster rickshaw
Test     4 grey boxes, 1 hour of work, 3 friends`, note: ['One hour later you know whether the idea is worth a month.', 'ভাবনাটির পেছনে এক মাস দেওয়া উচিত কি না, এক ঘণ্টা পরেই তা বোঝা যায়।'] },
            mistakes: [['Beginning with the story, the menu and the logo.', 'গল্প, মেনু আর logo দিয়ে শুরু করা।'], ['Rewards for doing nothing.', 'কিছু না করেই পুরস্কার দেওয়া।']],
            task: ['Write the loop of three games you like in one sentence each. Then write your own and build it with boxes.', 'পছন্দের তিনটি গেমের loop এক বাক্য করে লিখুন। তারপর নিজেরটি লিখুন, আর শুধু বাক্স দিয়ে বানিয়ে ফেলুন।'], link: 'jams',
            quiz: [{ q: ['Which is a core loop?', 'কোনটি core loop?'], right: ['Aim, shoot, collect, again', 'তাক করা, ছোড়া, কুড়ানো, আবার'], wrong: [['The main menu', 'Main menu'], ['The story of the king', 'রাজার গল্প']], why: ['It is repeated every few seconds.', 'কয়েক সেকেন্ড পরপর এটিই হয়।'] },
                { q: ['It is boring with grey boxes. What now?', 'ধূসর বাক্সে মজা নেই। এখন?'], right: ['Change the loop', 'Loop বদলানো'], wrong: [['Draw better pictures', 'আরও ভালো ছবি আঁকা'], ['Add fifty levels', 'পঞ্চাশটি level যোগ']], why: ['Pictures do not repair the core.', 'ছবি দিয়ে মূল জিনিস ঠিক হয় না।'] }] },
        { id: 'scope', title: ['Scope: a game you can finish', 'Scope: শেষ করা যায় এমন গেম'], min: 15,
            idea: [['Most first games die because they are too large. Write the smallest version that is a game: a start, one level, a way to lose, a way to win, sound, restart. All other ideas go on a list called "later". Nothing is lost, it only waits.', 'প্রথম গেমের বেশির ভাগই শেষ হয় না, কারণ সেগুলো বেশি বড় করে ভাবা হয়। তাই লিখুন সবচেয়ে ছোট কোন জিনিসটি তবু একটি গেম: শুরু, একটি level, হারার উপায়, জেতার উপায়, শব্দ, আর আবার খেলার বোতাম। বাকি সব ভাবনা রাখুন “পরে” নামের একটি তালিকায়। কিছুই হারাচ্ছে না, শুধু অপেক্ষা করছে।'],
                ['Then guess the time for each part and double it. In a jam of 48 hours, let the game be playable after 12, and stop adding things after 36. The rest is for testing, sound and the page. Finished and small teaches more than great and half.', 'এরপর প্রতিটি অংশে কত সময় লাগবে আন্দাজ করুন, তারপর সেটি দ্বিগুণ করুন। ৪৮ ঘণ্টার jam হলে ১২ ঘণ্টার মধ্যেই গেমটি খেলার মতো হওয়া চাই, আর ৩৬ ঘণ্টার পরে নতুন কিছু যোগ করবেন না। বাকি সময় থাকবে পরীক্ষা, শব্দ আর গেমের পেজের জন্য। অর্ধেক হয়ে পড়ে থাকা বিশাল গেমের চেয়ে শেষ করা ছোট একটি গেম থেকে অনেক বেশি শেখা যায়।']],
            example: { code: `Smallest version            hours   x2
move and catch                 3     6
falling fruit, 3 lives         2     4
score, lose, restart           2     4
sound and 5 pictures           3     6
test, page, clip               2     4
                                    24 of 48 hours

Later: boss, shop, online scores, second player`, note: ['24 free hours for sleep, food and surprises. All three will come.', 'বাকি ২৪ ঘণ্টা রাখা হয়েছে ঘুম, খাওয়া আর হঠাৎ আসা ঝামেলার জন্য। তিনটিই লাগবে।'] },
            mistakes: [['An online world as the first project.', 'প্রথম প্রজেক্টই online world।'], ['Adding a feature in the last hour.', 'শেষ ঘণ্টায় নতুন ফিচার যোগ করা।']],
            task: ['Write this table for your idea. Cut until it fits into two weekends.', 'আপনার ভাবনাটির জন্য এমন একটি ছক লিখুন। দুই সপ্তাহের ছুটিতে শেষ করা যায়, ততটুকু হওয়া পর্যন্ত ছাঁটতে থাকুন।'], link: 'gmtk',
            quiz: [{ q: ['What belongs in the smallest version?', 'সবচেয়ে ছোট ভার্সনে কী থাকবে?'], right: ['A way to lose and restart', 'হারা আর আবার শুরুর উপায়'], wrong: [['A shop with 40 things', '৪০টি জিনিসের দোকান'], ['Online play', 'অনলাইন খেলা']], why: ['Without it, it is not yet a game.', 'এটি ছাড়া এখনো গেম হয়নি।'] },
                { q: ['When do you stop adding in a 48 hour jam?', '৪৮ ঘণ্টার jam-এ কখন যোগ করা থামাবেন?'], right: ['After about 36 hours', 'প্রায় ৩৬ ঘণ্টায়'], wrong: [['Never', 'কখনো না'], ['In the last minute', 'শেষ মিনিটে']], why: ['New things bring new bugs.', 'নতুন জিনিস মানে নতুন বাগ।'] }] }
    ],
    'loop-and-time': [
        { id: 'game-loop', title: ['The heartbeat: the game loop', 'হৃৎস্পন্দন: game loop'], min: 15,
            idea: [['Under every engine runs the same loop: read input, update the world, draw. Then again, often 60 times a second. A frame at 60 has 16.7 ms for everything. If you need longer, the game stutters.', 'সব ইঞ্জিনের ভেতরে একই চক্র ঘোরে: বোতাম পড়া, গেমের অবস্থা বদলানো, ছবি আঁকা, তারপর আবার, প্রায়ই সেকেন্ডে ৬০ বার। সেকেন্ডে ৬০ হলে একটি frame-এর সব কাজের জন্য সময় থাকে মাত্র ১৬.৭ ms। এর বেশি লাগলেই গেম আটকে আটকে চলে।'],
                ['So nothing may wait inside: no sleep, no loop that runs until something happens. "Wait two seconds" means a timer that you make smaller in each frame, or a timer object of the engine.', 'তাই ভেতরে কোনো কিছুর জন্য বসে থাকা যাবে না। sleep নয়, কিছু হওয়া পর্যন্ত ঘুরতে থাকা loop-ও নয়। “দুই সেকেন্ড অপেক্ষা” করতে হলে একটি timer রাখুন, যা প্রতি frame-এ একটু একটু কমে, অথবা ইঞ্জিনের নিজের timer ব্যবহার করুন।']],
            example: { code: `while running:
    read_input()
    update(delta)
    draw()

# wrong: the whole game stands still
sleep(2); spawn_enemy()

# right
wait -= delta
if wait <= 0.0:
    spawn_enemy()
    wait = 2.0`, note: ['In Godot and Unity you write only the update part. The engine owns the loop.', 'Godot আর Unity-তে আপনি শুধু অবস্থা বদলানোর অংশটুকু লেখেন। চক্রটি চালায় ইঞ্জিন নিজে।'] },
            mistakes: [['Loading a large file in the middle of play.', 'খেলার মাঝখানে বড় ফাইল লোড করা।'], ['Searching all objects in every frame.', 'প্রতি frame-এ সব object খোঁজা।']],
            task: ['Build a counter that adds one each second, without sleep. Then an enemy every three seconds.', 'sleep ব্যবহার না করে এমন একটি counter বানান, যা প্রতি সেকেন্ডে এক করে বাড়ে। তারপর তিন সেকেন্ড পরপর একটি করে enemy আনুন।'], link: 'loop',
            quiz: [{ q: ['How many ms per frame at 60 frames per second?', 'সেকেন্ডে ৬০ frame হলে একটি frame-এর জন্য কত ms থাকে?'], right: '16.7', wrong: ['60', '6'], why: ['1000 / 60.', '১০০০ / ৬০।'] },
                { q: ['Why no sleep(2) in the game loop?', 'Game loop-এ sleep(2) নয় কেন?'], right: ['Everything stops for two seconds', 'দুই সেকেন্ড সব থেমে যায়'], wrong: [['It is too exact', 'এটি বেশি নিখুঁত'], ['It costs money', 'টাকা লাগে']], why: ['Drawing and input wait too.', 'আঁকা আর ইনপুটও অপেক্ষা করে।'] }] },
        { id: 'delta', title: ['Delta time: the same speed everywhere', 'Delta time: সবখানে একই গতি'], min: 20,
            idea: [['If you add 5 pixels in each frame, a fast computer moves twice as far as a slow one. So think in "per second" and multiply by delta, the seconds since the last frame: 300 pixels per second × 0.0167 = 5 pixels.', 'প্রতি frame-এ ৫ pixel করে সরালে দ্রুত কম্পিউটারে প্লেয়ার ধীর কম্পিউটারের দ্বিগুণ দূরে চলে যাবে। তাই হিসাব করুন “প্রতি সেকেন্ডে কতটুকু”, আর তাকে delta দিয়ে গুণ করুন। Delta হলো আগের frame-এর পর কত সেকেন্ড কেটেছে। যেমন সেকেন্ডে ৩০০ pixel × 0.0167 = ৫ pixel।'],
                ['Multiply all that grows with time: movement, timers, healing. Not a jump that sets a speed once. And careful: move_and_slide in Godot already uses delta, so velocity stays "per second" without multiplying.', 'সময়ের সঙ্গে যা যা বাড়ে, সবকিছুকেই delta দিয়ে গুণ করুন: চলা, timer, আস্তে আস্তে সুস্থ হওয়া। কিন্তু jump-এর গতি একবারেই দেওয়া হয়, তাই সেটিকে নয়। Godot-এর move_and_slide নিজেই delta ব্যবহার করে, তাই velocity-কে আর গুণ করতে হয় না, “প্রতি সেকেন্ডে” হিসাবেই রাখুন।']],
            example: { code: `position.x += 5            30 fps: 150/s    144 fps: 720/s   unfair
position.x += 300 * delta  30 fps: 300/s    144 fps: 300/s   same

energy += 10 * delta       10 per second
velocity.y = -420          one jump, no delta`, note: ['Test it: limit your game to 30 and to 144 frames.', 'মিলিয়ে দেখুন: গেমটি একবার সেকেন্ডে ৩০ frame-এ, আরেকবার ১৪৪ frame-এ বেঁধে চালান।'] },
            mistakes: [['Multiplying by delta twice.', 'Delta দিয়ে দুবার গুণ করা।'], ['Counting frames: "after 60 frames".', 'Frame গোনা: “৬০ frame পরে”।']],
            task: ['Move a box over the screen in exactly four seconds, at 30 and at 120 frames per second.', 'একটি বাক্সকে ঠিক চার সেকেন্ডে স্ক্রিন পার করান। সেকেন্ডে ৩০ আর ১২০, দুই frame rate-এই সময়টা যেন একই থাকে।'], link: 'loop',
            quiz: [{ q: ['Speed 200 per second, delta 0.02. How far in this frame?', 'গতি সেকেন্ডে ২০০, delta ০.০২। এই frame-এ কতটুকু এগোবে?'], right: '4', wrong: ['200', '0.02'], why: ['200 × 0.02.', '২০০ × ০.০২।'] },
                { q: ['What needs delta?', 'কোনটিতে delta লাগে?'], right: ['Losing 5 health per second', 'সেকেন্ডে ৫ health কমা'], wrong: [['One hit of 5 health', 'এক আঘাতে ৫ health কমা'], ['Setting the start position', 'শুরুর জায়গা বসানো']], why: ['It goes on over time.', 'এটি সময় ধরে চলে।'] }] },
        { id: 'fixed-step', title: ['Fixed steps for physics', 'Physics-এর জন্য বাঁধা ধাপ'], min: 20,
            idea: [['With uneven frames, physics becomes uneven: jumps differ a little, boxes shake. So engines run physics in equal steps, usually 60 a second in Godot and 50 in Unity, however fast the screen draws.', 'Frame কখনো দ্রুত, কখনো ধীর হয়। Physics-ও সেভাবে চললে একেকবার jump একেক রকম হতো, বাক্সগুলো কাঁপত। তাই স্ক্রিন যত দ্রুতই আঁকুক, ইঞ্জিন physics চালায় সমান ধাপে। Godot-এ সাধারণত সেকেন্ডে ৬০ বার, Unity-তে ৫০ বার।'],
                ['Put movement with collisions into _physics_process or FixedUpdate. Read quick taps in the normal update or in the input event and remember them, because a tap can fall between two physics steps. Between the steps the engine can smooth the picture (interpolation).', 'ধাক্কা খেতে পারে এমন সব নড়াচড়া রাখুন _physics_process বা FixedUpdate-এর ভেতরে। কিন্তু হঠাৎ চাপা বোতাম পড়ুন সাধারণ আপডেটে বা input event-এ, আর মনে রাখুন। কারণ চাপটি physics-এর দুই ধাপের মাঝখানেও পড়তে পারে। ধাপগুলোর মাঝের ছবি মসৃণ করার কাজ ইঞ্জিনই করতে পারে, একে বলে interpolation।']],
            example: { code: `// Unity
bool jumpWanted;
void Update() {
    if (jumpAction.WasPressedThisFrame()) jumpWanted = true;
}
void FixedUpdate() {
    if (jumpWanted && onGround) body.linearVelocity = new Vector2(vx, 9f);
    jumpWanted = false;
}`, note: ['If you read the tap in FixedUpdate, some jumps are simply lost.', 'বোতাম FixedUpdate-এর ভেতরে পড়লে মাঝেমধ্যে jump হারিয়ে যায়।'] },
            mistakes: [['Moving a physics body by changing its position directly.', 'Physics body-কে সরাসরি position বদলে সরানো।'], ['Making the step tiny to repair a bug. The computer then has much more work.', 'বাগ ঢাকতে physics-এর ধাপ খুব ছোট করে দেওয়া। এতে কম্পিউটারের কাজ অনেক বেড়ে যায়।']],
            task: ['Drop a stack of ten boxes in both kinds of update with the screen limited to 20 frames. Compare.', 'স্ক্রিন সেকেন্ডে ২০ frame-এ বেঁধে দিন। দশটি বাক্সের একটি স্তূপ দুই ধরনের আপডেটে ফেলে দেখুন, কী তফাত হয়।'], link: 'loop',
            quiz: [{ q: ['Where does a moving body with collisions belong?', 'ধাক্কা লাগে এমন চলা কোথায় থাকবে?'], right: ['In the physics update', 'Physics update-এ'], wrong: [['In the menu', 'মেনুতে'], ['In the draw step', 'আঁকার ধাপে']], why: ['Equal steps make it steady.', 'সমান ধাপে এটি স্থির থাকে।'] },
                { q: ['Some jumps are lost. Likely reason?', 'কিছু jump হারায়। সম্ভাব্য কারণ?'], right: ['The tap is read only in the physics step', 'চাপ শুধু physics ধাপে পড়া হচ্ছে'], wrong: [['The key is dirty', 'Key ময়লা'], ['Gravity is too small', 'Gravity কম']], why: ['The tap came between two steps.', 'চাপটি দুই ধাপের মাঝে এসেছিল।'] }] }
    ],
    'maths-and-feel': [
        { id: 'vectors', title: ['Vectors: direction and distance', 'Vector: দিক ও দূরত্ব'], min: 25,
            idea: [['A vector is an arrow. (3, 4) means 3 to the right and 4 down on most 2D screens. Its length is 5, by Pythagoras. Target minus me gives the arrow from me to the target. This one line is behind bullets, enemies and cameras.', 'Vector হলো একটি তীর। বেশির ভাগ 2D স্ক্রিনে (3, 4) মানে ৩ ঘর ডানে আর ৪ ঘর নিচে। Pythagoras দিয়ে হিসাব করলে এর দৈর্ঘ্য ৫। লক্ষ্যের জায়গা থেকে আমার জায়গা বিয়োগ করলে পাওয়া যায় আমার কাছ থেকে লক্ষ্যের দিকে একটি তীর। গুলি, enemy, ক্যামেরা, সবকিছুর পেছনে এই একটি লাইন।'],
                ['Normalise makes the length 1 and keeps the direction. Then direction × speed is always the same speed. Without it a player who presses right and down is 1.41 times faster. In Unity, y points up in 2D: check that first when something flies the wrong way.', 'Normalise করলে তীরের দিক একই থাকে, শুধু দৈর্ঘ্য হয়ে যায় ১। তখন দিক × গতি সব সময় একই গতি দেয়। এটি না করলে ডান আর নিচের বোতাম একসঙ্গে চাপা প্লেয়ার ১.৪১ গুণ দ্রুত ছোটে। আরেকটি কথা, Unity-র 2D-তে y বাড়ে ওপরের দিকে। কিছু উল্টো দিকে উড়ে গেলে আগে এটাই দেখুন।']],
            example: { code: `me = (100, 100)   target = (400, 500)

target - me      = (300, 400)
length           = sqrt(300*300 + 400*400) = 500
normalised       = (0.6, 0.8)
velocity at 250  = (150, 200)

var way := (target.position - position).normalized()
velocity = way * 250.0`, note: ['The dot product tells more: above 0 the target is in front, below 0 behind.', 'Dot product থেকে আরও জানা যায় কে কোন দিকে: ০-এর বেশি হলে সামনে, কম হলে পেছনে।'] },
            mistakes: [['me - target. The enemy runs away.', 'me - target লেখা। Enemy উল্টো পালায়।'], ['Normalising a vector of length 0 in your own code.', 'নিজের কোডে দৈর্ঘ্য শূন্য এমন vector normalise করা।']],
            task: ['Make a turret that looks at the player and shoots at 300 per second, equally fast in all directions.', 'একটি turret বানান, যা প্লেয়ারের দিকে ঘুরে তাকায় আর যেদিকেই হোক সমান ৩০০ গতিতে গুলি ছোড়ে।'], link: 'gdquest',
            quiz: [{ q: ['Length of (6, 8)?', '(6, 8)-এর দৈর্ঘ্য?'], right: '10', wrong: ['14', '48'], why: ['sqrt(36 + 64).', '৩৬ + ৬৪ = ১০০, তার বর্গমূল ১০।'] },
                { q: ['Why normalise the input?', 'Input normalise করবেন কেন?'], right: ['Diagonal walking would be faster', 'না হলে কোনাকুনি হাঁটা দ্রুত হয়'], wrong: [['To save memory', 'মেমোরি বাঁচাতে'], ['To turn the picture', 'ছবি ঘোরাতে']], why: ['(1, 1) has the length 1.41.', '(1, 1)-এর দৈর্ঘ্য ১.৪১।'] }] },
        { id: 'jump-maths', title: ['Design a jump instead of guessing', 'আন্দাজ নয়, jump হিসাব করুন'], min: 25,
            idea: [['You do not want "gravity 980". You want "three blocks high, up in 0.4 seconds". From these two the maths gives you the rest: gravity = 2 × height ÷ time², start speed = 2 × height ÷ time.', 'আপনি আসলে “gravity 980” চান না। চান “তিন ব্লক উঁচু লাফ, ০.৪ সেকেন্ডে ওপরে”। এই দুটি জানা থাকলে বাকিটা হিসাব করেই বের হয়: gravity = 2 × উচ্চতা ÷ সময়², আর শুরুর গতি = 2 × উচ্চতা ÷ সময়।'],
                ['Many good platform games fall faster than they rise: more gravity on the way down. It feels firm and less like the moon. And if the player lets go early, cut the upward speed, so a short tap gives a small hop.', 'অনেক ভালো platform গেমে ওঠার চেয়ে নামার গতি বেশি, মানে নামার সময় gravity বাড়িয়ে দেওয়া হয়। এতে লাফটা শক্তপোক্ত লাগে, চাঁদে ভাসার মতো নয়। আর প্লেয়ার বোতাম আগেই ছেড়ে দিলে ওপরের গতি কমিয়ে দিন। তাহলে ছোট চাপে ছোট লাফ হবে।']],
            example: { code: `height 96 px (3 blocks), time to top 0.4 s
gravity = 2 * 96 / (0.4 * 0.4) = 1200
start   = 2 * 96 / 0.4         = 480

if velocity.y > 0: velocity.y += 1200 * 1.6 * delta    # falling
else:              velocity.y += 1200 * delta
if Input.is_action_just_released("jump") and velocity.y < 0:
    velocity.y *= 0.5`, note: ['Now a designer can say "a bit higher" and you change one clear number.', 'এখন কেউ “আরেকটু উঁচু” বললে পরিষ্কার একটি সংখ্যা বদলালেই হয়।'] },
            mistakes: [['Turning gravity and jump speed by feeling for two hours.', 'দুই ঘণ্টা ধরে আন্দাজে gravity আর গতি বদলাতে থাকা।'], ['Building levels before the jump is final.', 'Jump ঠিক হওয়ার আগেই level বানানো।']],
            task: ['Work out the values for 4 blocks of 32 px in 0.5 s. Build it and measure the height.', '৩২ px-এর ৪টি ব্লক, সময় ০.৫ সেকেন্ড। মানগুলো হিসাব করে বানান, তারপর লাফের উচ্চতা মেপে মিলিয়ে নিন।'], link: 'gdquest',
            quiz: [{ q: ['Height 50, time 0.5 s. Start speed?', 'উচ্চতা ৫০, সময় ০.৫ সেকেন্ড। শুরুর গতি কত?'], right: '200', wrong: ['25', '100'], why: ['2 × 50 ÷ 0.5.', '২ × ৫০ ÷ ০.৫।'] },
                { q: ['The jump feels like on the moon. What helps?', 'Jump চাঁদের মতো ভাসছে। কী করবেন?'], right: ['More gravity while falling', 'নামার সময় বেশি gravity'], wrong: [['A larger picture', 'বড় ছবি'], ['Less gravity', 'কম gravity']], why: ['The way down becomes short.', 'নামার সময় কমে যায়।'] }] },
        { id: 'game-feel', title: ['Game feel: small kindnesses', 'Game feel: ছোট ছোট যত্ন'], min: 25,
            idea: [['Two tricks make a jump fair. Coyote time: you may still jump for about 0.1 second after leaving the edge. Jump buffer: a tap shortly before landing counts too. Players do not notice them. They only say that it feels good.', 'দুটি কৌশলে লাফ দেওয়াটা ন্যায্য মনে হয়। Coyote time: কিনারা ছেড়ে যাওয়ার পরও প্রায় ০.১ সেকেন্ড পর্যন্ত লাফ দেওয়া যায়। Jump buffer: মাটিতে নামার একটু আগে বোতাম চাপলেও সেটি ধরা হয়। প্লেয়ার এগুলো টের পান না, শুধু বলেন, “খেলতে ভালো লাগছে।”'],
                ['Then answer every action: a sound, some dust, a short stop of 0.05 seconds at a hit, a tiny shake. Two or three of these are enough. Shaking and flashing can hurt people, so let them turn it off.', 'এরপর প্রতিটি কাজের একটি সাড়া দিন: একটি শব্দ, একটু ধুলা, আঘাতের সময় ০.০৫ সেকেন্ডের থমকে যাওয়া, সামান্য কাঁপুনি। এর দুই-তিনটিই যথেষ্ট। কাঁপুনি আর ঝলকানিতে কারও কারও শারীরিক কষ্ট হয়, তাই বন্ধ করার সুযোগ রাখুন।']],
            example: { code: `if is_on_floor(): coyote = 0.10
else:             coyote -= delta

if Input.is_action_just_pressed("jump"): buffer = 0.12
else:                                    buffer -= delta

if coyote > 0.0 and buffer > 0.0:
    velocity.y = -480
    coyote = 0.0
    buffer = 0.0`, note: ['Set both to 0 after the jump, or the player jumps twice.', 'লাফ দেওয়ার পরে দুটিকেই ০ করে দিন, না হলে একবারে দুটি লাফ হয়ে যাবে।'] },
            mistakes: [['So much shaking that nobody sees the enemy.', 'এত কাঁপুনি যে enemy-ই দেখা যায় না।'], ['Adding feel before the rules are right.', 'খেলার নিয়ম ঠিক হওয়ার আগেই সাজগোজ শুরু করে দেওয়া।']],
            task: ['Give the same level to three people, with and without the two tricks. Do not tell them. Which do they like?', 'তিনজনকে একই level খেলতে দিন, একবার কৌশল দুটিসহ, আরেকবার ছাড়া। কী বদলেছে বলবেন না। তাঁদের কোনটি বেশি পছন্দ?'], link: 'pixar',
            quiz: [{ q: ['What is coyote time?', 'Coyote time কী?'], right: ['A short time to jump after leaving the edge', 'কিনারা ছাড়ার পরেও লাফানোর অল্প সময়'], wrong: [['A night level', 'রাতের level'], ['A slow enemy', 'ধীর enemy']], why: ['It forgives a tap that came a little late.', 'একটু দেরিতে চাপ দেওয়াকে মাফ করে।'] },
                { q: ['Why an option to turn shaking off?', 'কাঁপুনি বন্ধ করার উপায় কেন?'], right: ['It makes some people ill', 'কারও কারও শরীর খারাপ লাগে'], wrong: [['It uses the internet', 'ইন্টারনেট খরচ হয়'], ['It is the law of physics', 'Physics-এর নিয়ম']], why: ['The game stays playable for them.', 'তাঁরাও তখন খেলতে পারেন।'] }] },
        { id: 'tween-camera', title: ['Smooth movement and the camera', 'মসৃণ নড়াচড়া ও ক্যামেরা'], min: 20,
            idea: [['Things that start and stop at once look like machines. Lerp goes a part of the way in each step, a tween moves a value along a curve. Ease out, quick and then slow, fits things that arrive. Ease in fits things that leave.', 'যে জিনিস হঠাৎ চলতে শুরু করে আর হঠাৎ থামে, তাকে যন্ত্র মনে হয়। Lerp প্রতি ধাপে বাকি পথের একটি অংশ এগোয়, আর tween একটি মানকে বাঁকা রেখা ধরে বদলায়। Ease out শুরুতে দ্রুত, শেষে ধীর, তাই কিছু এসে পৌঁছানোর জন্য মানানসই। আর কিছু চলে যাওয়ার সময় মানায় ease in।'],
                ['A good camera follows gently, looks a little ahead in the direction of walking and stops at the borders of the level. It should not copy every jump. Try it: the player should never think about the camera.', 'ভালো ক্যামেরা আলতো করে পেছনে পেছনে চলে, যেদিকে হাঁটছেন সেদিকে একটু আগে থেকেই তাকায়, আর level-এর কিনারায় এসে থেমে যায়। প্রতিটি লাফের সঙ্গে তার লাফানোর দরকার নেই। চেষ্টা করুন, প্লেয়ার যেন ক্যামেরার কথা একবারও না ভাবেন।']],
            example: { code: `# the same on every computer
var part := 1.0 - exp(-6.0 * delta)
camera.position = camera.position.lerp(player.position + look, part)

# a coin flies to the score
var t := create_tween()
t.tween_property(coin, "position", score_pos, 0.4) \\
 .set_trans(Tween.TRANS_QUAD).set_ease(Tween.EASE_IN)
t.tween_callback(coin.queue_free)`, note: ['lerp(a, b, 0.1) in each frame would be faster at 144 frames. exp repairs that.', 'প্রতি frame-এ lerp(a, b, 0.1) দিলে ১৪৪ frame-এর স্ক্রিনে সব বেশি দ্রুত চলে। exp ব্যবহার করলে সেটি ঠিক হয়ে যায়।'] },
            mistakes: [['Making every button wait for a long animation.', 'লম্বা animation শেষ না হওয়া পর্যন্ত বোতামে সাড়া না দেওয়া।'], ['A camera that is glued to the player.', 'ক্যামেরাকে প্লেয়ারের গায়ে আঠার মতো লাগিয়ে রাখা।']],
            task: ['Build a camera with soft following, look ahead and borders. Let two people play and ask whether they noticed it.', 'এমন একটি ক্যামেরা বানান, যা আলতো করে অনুসরণ করে, সামনে তাকায় আর কিনারায় থামে। দুজনকে খেলতে দিন, পরে জিজ্ঞেস করুন ক্যামেরা চোখে পড়েছে কি না।'], link: 'pixar',
            quiz: [{ q: ['A panel slides in and stops softly. Which easing?', 'একটি panel এসে আলতো থামে। কোন easing?'], right: 'Ease out', wrong: ['Ease in', 'Linear'], why: ['Quick at first, slow at the end.', 'শুরুতে দ্রুত, শেষে ধীর।'] },
                { q: ['lerp(0, 100, 0.25) is', 'lerp(0, 100, 0.25) কত?'], right: '25', wrong: ['0.25', '75'], why: ['A quarter of the way.', 'পথের চার ভাগের এক ভাগ।'] }] }
    ],
    collision: [
        { id: 'hitboxes', title: ['Hitboxes that feel fair', 'ন্যায্য লাগে এমন hitbox'], min: 15,
            idea: [['A picture has a thousand corners, a hitbox is a box, circle or capsule. It is quick to test and easy to understand. Make the danger a little smaller than its picture and the prize a little bigger. Then the player says "lucky!" and never "that did not touch me!"', 'একটি ছবির হাজারটা কোনা থাকে, কিন্তু hitbox হলো সাধারণ একটি বাক্স, গোল বা ক্যাপসুল। এতে হিসাব দ্রুত হয়, বোঝাও সহজ। বিপজ্জনক জিনিসের hitbox তার ছবির চেয়ে একটু ছোট রাখুন, আর পুরস্কারেরটি একটু বড়। তাহলে প্লেয়ার বলবেন “বেঁচে গেলাম!”, কখনো বলবেন না “ওটা তো আমার গায়ে লাগেইনি!”'],
                ['Often you need two: a body box for walls and a hurt box for hits. Use layers to say who can touch whom: the player\'s bullet hits enemies but not the player. That is fewer tests and fewer strange bugs. Draw the shapes on the screen while you build.', 'প্রায়ই দুটি আকার লাগে: একটি দেয়ালে ধাক্কা খাওয়ার জন্য, আরেকটি আঘাত লাগার জন্য। কে কাকে ছুঁতে পারবে, তা layer দিয়ে ঠিক করুন। যেমন প্লেয়ারের গুলি enemy-কে লাগবে, প্লেয়ারকে নয়। এতে হিসাবও কমে, অদ্ভুত বাগও কমে। আর বানানোর সময় আকারগুলো স্ক্রিনে এঁকে দেখুন।']],
            example: { code: `spike picture    32 x 32     hitbox  20 x 18
coin picture     16 x 16     hitbox  24 x 24
player picture   32 x 48     body    18 x 44, hurt 12 x 36

Layers       touches
1 player     2 walls, 3 enemies, 5 coins
4 bullet     2 walls, 3 enemies
5 coin       1 player`, note: ['In Godot: Debug, Visible Collision Shapes. In Unity turn on the Gizmos.', 'Godot-এ এটি আছে Debug মেনুতে, নাম Visible Collision Shapes। Unity-তে Gizmos চালু করুন।'] },
            mistakes: [['A shape that follows every hair of the picture.', 'ছবির প্রতিটি চুল মেনে বানানো shape।'], ['Everything on one layer.', 'সবকিছু এক layer-এ রাখা।']],
            task: ['Set up layers for player, enemy, both kinds of bullets, wall and coin. Write the table first.', 'প্লেয়ার, enemy, দুই ধরনের গুলি, দেয়াল আর কয়েনের জন্য layer ঠিক করুন। আগে কাগজে ছকটি লিখে নিন।'], link: 'godot2d',
            quiz: [{ q: ['The hitbox of a spike should be', 'কাঁটার hitbox হবে'], right: ['a little smaller than the picture', 'ছবির চেয়ে একটু ছোট'], wrong: [['much bigger', 'অনেক বড়'], ['as big as the screen', 'স্ক্রিনের সমান']], why: ['Close misses then feel fair.', 'তখন অল্পের জন্য বেঁচে যাওয়াটা ন্যায্য মনে হয়।'] },
                { q: ['The bullet hits the player who shot it. Repair?', 'গুলি যে ছুড়ল তাকেই লাগছে। উপায়?'], right: ['Layers', 'Layer'], wrong: [['A faster bullet', 'দ্রুত গুলি'], ['A new picture', 'নতুন ছবি']], why: ['They say who can touch whom.', 'কে কাকে ছুঁতে পারে তা layer-এ থাকে।'] }] },
        { id: 'aabb', title: ['The box test by hand', 'হাতে বাক্সের পরীক্ষা'], min: 20,
            idea: [['Two boxes touch if they overlap on x and on y. It is easier to ask the opposite: is one completely left, right, above or below the other? If none of the four is true, they touch. Circles are even simpler: the distance is less than both radii together.', 'দুটি বাক্স একে অন্যকে ছুঁয়ে আছে, যদি x আর y দুই দিকেই তারা একে অন্যের ওপর পড়ে। উল্টো করে ভাবা বেশি সহজ: একটি কি আরেকটির পুরোপুরি বাঁয়ে, ডানে, ওপরে বা নিচে? চারটির একটিও সত্যি না হলে তারা ছুঁয়ে আছে। গোলের বেলায় আরও সোজা: দুই কেন্দ্রের দূরত্ব যদি দুই ব্যাসার্ধের যোগফলের চেয়ে কম হয়।'],
                ['After "yes" comes "what now?". For a wall, push out along the smaller overlap. For a coin, only collect. An engine does this for you, but you will need the idea for menus, tile games and interviews.', 'ছোঁয়া লেগেছে, এখন কী হবে? দেয়াল হলে যেদিকে কম ঢুকেছে, সেদিক দিয়ে ঠেলে বের করে দিন। কয়েন হলে শুধু তুলে নিন। এ কাজ ইঞ্জিনই করে দেয়, তবু ভাবনাটি মেনু, ঘর-কাটা গেম আর ইন্টারভিউতে কাজে লাগবে।']],
            example: { code: `func touch(a, b):
    return a.x < b.x + b.w and b.x < a.x + a.w \\
       and a.y < b.y + b.h and b.y < a.y + a.h

A x 10 y 10 w 20 h 20     B x 25 y 28 w 10 h 10
x: 10 < 35 and 25 < 30    yes, overlap 5
y: 10 < 38 and 28 < 30    yes, overlap 2
-> touching, push out on y by 2`, note: ['The smaller overlap is on y, so A lands on B and does not slip sideways.', 'y-এর দিকে কম ঢুকেছে, তাই A ওপরে উঠে বসে, পাশে সরে যায় না।'] },
            mistakes: [['Testing only x.', 'শুধু x দেখা।'], ['Using the middle of one box and the corner of the other.', 'একটি বাক্সের হিসাব মাঝখান থেকে, আর অন্যটির কোণ থেকে করা।']],
            task: ['Write touch() in any language with five tests: overlap, left, above, just at the edge, one inside the other.', 'যেকোনো ভাষায় touch() লিখুন, সঙ্গে পাঁচটি টেস্ট: ছুঁয়ে আছে, বাঁয়ে আছে, ওপরে আছে, ঠিক কিনারায় লেগেছে, আর একটি আরেকটির ভেতরে।'], link: 'patterns',
            quiz: [{ q: ['Overlap on x, but not on y. Do they touch?', 'x-এ মেলে, y-তে নয়। লেগে আছে?'], right: ['No', 'না'], wrong: [['Yes', 'হ্যাঁ'], ['Only a little', 'একটু']], why: ['One is above the other.', 'একটি আরেকটির ওপরে।'] },
                { q: ['Circles with radius 5 and 8, distance 12.', 'ব্যাসার্ধ ৫ ও ৮, দূরত্ব ১২।'], right: ['They touch', 'লেগে আছে'], wrong: [['They do not', 'লেগে নেই'], ['Impossible to say', 'বলা যায় না']], why: ['12 is less than 13.', '১২ হলো ১৩-র কম।'] }] },
        { id: 'tunnelling', title: ['Bullets that fly through walls', 'দেয়াল ভেদ করা গুলি'], min: 20,
            idea: [['A bullet with 3,000 pixels per second moves 50 pixels in one step at 60 per second. A wall of 16 pixels lies between two positions and is never seen. This is tunnelling. It looks like a rare bug, but it is simple arithmetic.', 'সেকেন্ডে ৩,০০০ pixel গতির একটি গুলি সেকেন্ডে ৬০ ধাপ হলে এক ধাপেই ৫০ pixel এগিয়ে যায়। ১৬ pixel পুরু দেয়ালটি তখন দুই জায়গার মাঝখানে পড়ে যায়, আর গুলি সেটি দেখতেই পায় না। একে বলে tunnelling। দেখে মনে হয় বিরল কোনো বাগ, আসলে সাধারণ যোগ-বিয়োগ।'],
                ['Cures: test the whole path with a ray or a shape cast, turn on continuous collision for this one object, or make the wall thicker. For very quick guns take no bullet at all: a ray says at once what was hit, and a line is drawn for the eye.', 'সমাধান কয়েকটি: ray বা shape cast দিয়ে পুরো পথটাই পরীক্ষা করুন, শুধু এই জিনিসটির জন্য continuous collision চালু করুন, বা দেয়াল পুরু করুন। আর বন্দুকের গুলি খুব দ্রুত হলে গুলি বানানোরই দরকার নেই। একটি ray সঙ্গে সঙ্গে বলে দেয় কোথায় লেগেছে, আর চোখের জন্য শুধু একটি রেখা এঁকে দিন।']],
            example: { code: `speed 3000, step 1/60    ->  50 px per step
wall 16 px, bullet 4 px  ->  safe up to about 20 px per step
largest safe speed       ->  20 * 60 = 1200

var hit := move_and_collide(velocity * delta)   # tests the way
if hit:
    hit.get_collider().take_damage(1)
    queue_free()`, note: ['move_and_collide moves only as far as the first hit.', 'move_and_collide প্রথম যেখানে ধাক্কা লাগে, সেখানেই থেমে যায়।'] },
            mistakes: [['Continuous collision for every leaf in the game.', 'গেমের প্রতিটি গাছের পাতায় continuous collision চালু করে রাখা।'], ['Setting the position of the bullet by hand.', 'গুলির position নিজে হাতে বসানো।']],
            task: ['Shoot at a thin wall with rising speed. Find the speed at which it fails and compare it with your calculation.', 'পাতলা একটি দেয়ালে গতি বাড়াতে বাড়াতে গুলি ছুড়ুন। কোন গতিতে দেয়াল পার হয়ে যায়, দেখুন আর হিসাবের সঙ্গে মেলান।'], link: 'loop',
            quiz: [{ q: ['1,800 px per second at 60 steps. How far per step?', 'গতি সেকেন্ডে ১,৮০০ px, সেকেন্ডে ৬০ ধাপ। প্রতি ধাপে কত px?'], right: '30 px', wrong: ['3 px', '108 px'], why: ['1800 / 60.', '১৮০০ / ৬০।'] },
                { q: ['Best for a laser gun?', 'Laser বন্দুকের জন্য ভালো?'], right: ['A ray', 'Ray'], wrong: [['A very quick bullet', 'খুব দ্রুত গুলি'], ['A thicker player', 'মোটা প্লেয়ার']], why: ['It hits at once.', 'এটি সঙ্গে সঙ্গে লাগে।'] }] }
    ],
    'enemy-ai': [
        { id: 'state-machine', title: ['A brain made of states', 'অবস্থা দিয়ে বানানো মগজ'], min: 25,
            idea: [['An enemy with ten ifs soon does two things at once. A state machine is in exactly one state: patrol, chase, attack, return. For each you write what it does and what makes it change. Draw it first: circles and arrows.', 'Enemy-র কোডে দশটি if থাকলে সে শিগগিরই একসঙ্গে দুটি কাজ করতে শুরু করে। State machine-এ সে এক সময়ে একটিই অবস্থায় থাকে: পাহারা, তাড়া, আক্রমণ, বা ফিরে যাওয়া। প্রতিটির জন্য লিখুন সেখানে সে কী করে, আর কী হলে অন্য অবস্থায় যায়। আগে গোল আর তীর দিয়ে এঁকে নিন।'],
                ['What happens only once on entering, such as a cry or a new animation, goes into the change itself and not into every frame. The same pattern works for the player, a door, a menu and the whole game. For large enemies there are behaviour trees.', 'যা শুধু ঢোকার সময় একবার হওয়ার কথা, যেমন চিৎকার বা নতুন animation, সেটি রাখুন অবস্থা বদলের ভেতরে, প্রতি frame-এ নয়। একই ছাঁচ প্লেয়ার, দরজা, মেনু, এমনকি পুরো গেমের জন্যও চলে। আর অনেক জটিল enemy হলে আছে behaviour tree।']],
            example: { code: `enum State { PATROL, CHASE, RETURN }
var state := State.PATROL

func _physics_process(delta):
    match state:
        State.PATROL:
            walk_to(next_point)
            if sees_player(): change(State.CHASE)
        State.CHASE:
            walk_to(player.position)
            if far_away(): change(State.RETURN)
        State.RETURN:
            walk_to(home)
            if at_home(): change(State.PATROL)

func change(new_state):
    state = new_state
    if state == State.CHASE: $Shout.play()`, note: ['The shout plays once per chase, because it stands in change.', 'প্রতিবার তাড়া শুরু হলে চিৎকার একবারই হয়, কারণ সেটি change-এর ভেতরে লেখা।'] },
            mistakes: [['is_chasing and is_patrolling both true.', 'is_chasing আর is_patrolling একসঙ্গে সত্যি হয়ে যাওয়া।'], ['A state without a way out.', 'বের হওয়ার পথ নেই এমন অবস্থা।']],
            task: ['Draw and build a guard with four states. Add "search for 3 seconds at the last seen place".', 'চারটি অবস্থার একজন প্রহরী আগে এঁকে নিন, তারপর বানান। সঙ্গে রাখুন “শেষ যেখানে দেখেছে সেখানে ৩ সেকেন্ড খোঁজা”।'], link: 'state',
            quiz: [{ q: ['How many states can the machine be in at once?', 'একসঙ্গে কয়টি অবস্থায় থাকতে পারে?'], right: ['One', 'একটি'], wrong: [['Two', 'দুটি'], ['All', 'সবগুলো']], why: ['That is exactly its strength.', 'এটিই এর শক্তি।'] },
                { q: ['The shout plays 60 times a second. Why?', 'চিৎকার সেকেন্ডে ৬০ বার হচ্ছে। কেন?'], right: ['It is in the state and not in the change', 'এটি বদলে নয়, অবস্থার ভেতরে লেখা'], wrong: [['The sound file is broken', 'শব্দের ফাইল নষ্ট'], ['The player is too near', 'প্লেয়ার বেশি কাছে']], why: ['The state runs in every frame.', 'অবস্থার কোড প্রতি frame-এ চলে।'] }] },
        { id: 'senses', title: ['Seeing, hearing and two distances', 'দেখা, শোনা আর দুই দূরত্ব'], min: 20,
            idea: [['A guard sees you when three things are true: near enough, inside the view angle, and no wall between. Test them in this order, the cheap ones first. Give it a short time to react, about 0.3 seconds, or it feels like cheating.', 'প্রহরী আপনাকে দেখে ফেলে তিনটি কথা একসঙ্গে সত্যি হলে: আপনি যথেষ্ট কাছে, তার চোখের সামনে, আর মাঝখানে কোনো দেয়াল নেই। এই ক্রমেই যাচাই করুন, কারণ আগেরগুলোর হিসাব সস্তা। দেখার পর সাড়া দিতে তাকে একটু সময় দিন, প্রায় ০.৩ সেকেন্ড। না হলে মনে হবে সে চুরি করছে।'],
                ['With one distance for start and stop the guard flickers at the border. So begin the chase at 5 tiles and give up at 8. This gap is called hysteresis and also helps with heaters and lifts. Show the player the sight, for example as a cone or "!", so that they can plan.', 'তাড়া শুরু আর বন্ধের দূরত্ব একই হলে প্রহরী সীমানায় দাঁড়িয়ে একবার তাড়া করে, একবার থামে। তাই শুরু হোক ৫ ঘর দূরত্বে, আর থামুক ৮ ঘরে গিয়ে। এই ফাঁকের নাম hysteresis, হিটার আর লিফটেও এটি কাজে লাগে। আর প্রহরী কত দূর দেখে, তা প্লেয়ারকেও দেখান, আলোর মতো একটি কোণ এঁকে বা “!” দিয়ে, যেন তিনি পরিকল্পনা করতে পারেন।']],
            example: { code: `func sees_player() -> bool:
    var to := player.position - position
    if to.length() > 160: return false                    # 5 tiles
    if facing.dot(to.normalized()) < 0.7: return false    # about 45 degrees
    ray.target_position = to
    ray.force_raycast_update()
    return ray.get_collider() == player

func far_away() -> bool:
    return position.distance_to(player.position) > 256    # 8 tiles`, note: ['cos 45° is 0.707. So the guard sees about 90 degrees in all.', 'cos ৪৫° = ০.৭০৭। তাই প্রহরী দুই পাশ মিলিয়ে প্রায় ৯০ ডিগ্রি দেখতে পায়।'] },
            mistakes: [['An enemy that knows where you are through walls.', 'এমন enemy বানানো, যে দেয়ালের ওপার থেকেও জানে আপনি কোথায়।'], ['Perfect aim from the first shot.', 'প্রথম গুলি থেকেই নিখুঁত নিশানা।']],
            task: ['Add sight, a reaction time and the two distances to your guard. Let a friend sneak past.', 'আপনার প্রহরীকে চোখ, সাড়া দেওয়ার সময় আর দুটি আলাদা দূরত্ব দিন। তারপর বন্ধুকে বলুন লুকিয়ে পার হতে।'], link: 'gdquest',
            quiz: [{ q: ['The guard flickers between chase and patrol. Repair?', 'প্রহরী বারবার তাড়া আর পাহারার মধ্যে লাফাচ্ছে। কী করলে ঠিক হবে?'], right: ['A larger distance for giving up', 'ছেড়ে দেওয়ার দূরত্ব বেশি রাখা'], wrong: [['A faster guard', 'দ্রুত প্রহরী'], ['A smaller screen', 'ছোট স্ক্রিন']], why: ['Between the two nothing changes.', 'দুইয়ের মাঝে কিছু বদলায় না।'] },
                { q: ['Which test comes last?', 'কোন পরীক্ষা শেষে?'], right: ['The ray for walls', 'দেয়ালের জন্য ray'], wrong: [['The distance', 'দূরত্ব'], ['The angle', 'কোণ']], why: ['It costs most.', 'এতে খরচ সবচেয়ে বেশি।'] }] },
        { id: 'pathfinding', title: ['Find the way: A*', 'পথ খোঁজা: A*'], min: 25,
            idea: [['Walking straight at the player ends at the first wall. A* searches a grid or a net of points: cost so far plus a guess of the rest. It always looks at the most promising place next, so it finds a shortest way without looking everywhere.', 'সোজা প্লেয়ারের দিকে হাঁটলে প্রথম দেয়ালেই আটকে যেতে হয়। A* ঘর বা বিন্দুর একটি জালের মধ্যে পথ খোঁজে। প্রতিটি জায়গার জন্য সে যোগ করে এ পর্যন্ত কত পথ এসেছে আর আন্দাজে কত বাকি। সব সময় যেটি সবচেয়ে সম্ভাবনাময়, সেটিই আগে দেখে। তাই সব জায়গা না ঘেঁটেও সে সবচেয়ে ছোট পথ খুঁজে পায়।'],
                ['The guess must never be too large, then the way is really shortest. On a grid with four directions take |dx| + |dy|. Engines have it ready: NavigationAgent in Godot, NavMesh in Unity. Ask for a new way a few times a second, not in every frame.', 'আন্দাজটি কখনো আসল দূরত্বের চেয়ে বেশি হওয়া যাবে না, তবেই পাওয়া পথটি সত্যিই সবচেয়ে ছোট হয়। চার দিকে চলা যায় এমন মাঠে নিন |dx| + |dy|। ইঞ্জিনে এটি তৈরিই আছে: Godot-এ NavigationAgent, Unity-তে NavMesh। নতুন পথ চান সেকেন্ডে কয়েকবার, প্রতি frame-এ নয়।']],
            example: { code: `S . # .        S start, G goal, # wall
. . # G        f = cost so far + |dx| + |dy|
. . . .

place (1,1): cost 2 + guess 2 = 4
place (0,2): cost 2 + guess 4 = 6
-> look at (1,1) first

way: S (0,0) (0,1) (1,1) (1,2) (2,2) (3,2) G (3,1)   6 steps`, note: ['x is the column, y the row, both from 0. Do it once on paper.', 'x হলো কলাম, y হলো সারি, আর দুটিরই গোনা শুরু ০ থেকে। একবার কাগজে করে দেখুন।'] },
            mistakes: [['200 enemies that all search in the same frame.', 'একই frame-এ ২০০ enemy-র পথ খোঁজা।'], ['Forgetting what to do when there is no way.', 'কোনো পথই না থাকলে কী হবে, সেটি না ভাবা।']],
            task: ['Do A* on paper on a grid of 5 by 5. Then let the engine do it and draw the way on the screen.', '৫ × ৫ ঘরের একটি মাঠে কাগজে A* করুন। তারপর ইঞ্জিনকে দিয়ে করিয়ে পথটি স্ক্রিনে এঁকে দেখান।'], link: 'astar',
            quiz: [{ q: ['Cost so far 4, guess 3. The f value?', 'এ পর্যন্ত খরচ ৪, আন্দাজ ৩। f কত?'], right: '7', wrong: ['1', '12'], why: ['f = cost + guess.', 'f = খরচ + আন্দাজ।'] },
                { q: ['How often should an enemy search a new way?', 'Enemy কতবার নতুন পথ খুঁজবে?'], right: ['A few times a second', 'সেকেন্ডে কয়েকবার'], wrong: [['In each frame', 'প্রতি frame-এ'], ['Once per game', 'পুরো গেমে একবার']], why: ['Nobody sees the difference, the computer does.', 'প্লেয়ার তফাতটা টের পান না, কিন্তু কম্পিউটারের কাজ অনেক কমে।'] }] }
    ],
    balance: [
        { id: 'curves', title: ['Numbers that grow', 'যে সংখ্যা বাড়তে থাকে'], min: 20,
            idea: [['Prices often grow by a factor: each level costs 1.15 times more. That looks harmless and becomes huge: after 20 levels 16 times, after 50 over 1,000 times. If the income grows more slowly, the player waits for ever.', 'গেমে জিনিসের দাম প্রায়ই গুণ হয়ে বাড়ে, যেমন প্রতি level-এ আগের ১.১৫ গুণ। শুনতে নিরীহ, কিন্তু ২০ level পরে দাম হয় ১৬ গুণ, আর ৫০ level পরে ১,০০০ গুণেরও বেশি। আয় সেই হারে না বাড়লে প্লেয়ারকে অপেক্ষা করতে করতে বসে থাকতে হবে।'],
                ['So make a table before the code: level, price, income, minutes to the next one. Look at the first, the middle and the last line. A good curve has early quick wins, then longer ways, and now and then a gift.', 'তাই কোড লেখার আগে একটি ছক বানান: level, দাম, আয়, আর পরেরটিতে যেতে কত মিনিট। প্রথম, মাঝের আর শেষ লাইনটি মিলিয়ে দেখুন। ভালো গেমে শুরুতে দ্রুত কয়েকটি জয় আসে, তারপর পথ একটু একটু লম্বা হয়, আর মাঝেমধ্যে মেলে একটি উপহার।']],
            example: { code: `price = 100 * 1.15 ^ level      income = 20 + 10 * level  per minute

level   price     income   minutes
  1       115        30        4
 10       405       120        3
 20      1637       220        7
 40     26786       420       64
 60    438400       620      707   <- 12 hours for one level`, note: ['A factor always overtakes a line. The only question is when.', 'যা গুণ হয়ে বাড়ে, তা একসময় সমান হারে বাড়া জিনিসকে ছাড়িয়ে যাবেই। প্রশ্ন শুধু কবে।'] },
            mistakes: [['Testing only the first five levels.', 'শুধু প্রথম পাঁচটি level দেখা।'], ['Making waiting long on purpose so that people pay.', 'মানুষ যেন টাকা খরচ করেন, সে জন্য ইচ্ছা করে অপেক্ষা লম্বা করা।']],
            task: ['Build this table in a spreadsheet. Change one number until level 60 takes about 30 minutes.', 'এই ছকটি spreadsheet-এ বানান। একটিমাত্র সংখ্যা বদলাতে থাকুন, যতক্ষণ না level ৬০-এ প্রায় ৩০ মিনিট লাগে।'], link: 'patterns',
            quiz: [{ q: ['Something grows by 1.1 each level. After 2 levels, from 100?', 'প্রতি level-এ দাম ১.১ গুণ হয়। শুরুতে ১০০ হলে ২ level পরে কত?'], right: '121', wrong: ['120', '110'], why: ['100 × 1.1 × 1.1.', '১০০ × ১.১ × ১.১।'] },
                { q: ['Which line of the table shows the trouble?', 'ছকের কোন লাইনে সমস্যা ধরা পড়ে?'], right: ['The last', 'শেষ লাইনে'], wrong: [['The first', 'প্রথম লাইনে'], ['The title', 'শিরোনামে']], why: ['Growth shows itself late.', 'বাড়াটা দেরিতে চোখে পড়ে।'] }] },
        { id: 'hits-to-win', title: ['Think in hits and seconds', 'আঘাত আর সেকেন্ডে ভাবুন'], min: 20,
            idea: [['"Health 340, damage 85" says nothing. "Four hits" says everything. So divide: enemy health ÷ your damage = hits to win. The same for you: your health ÷ enemy damage = mistakes you may make. These two decide how hard it is.', '“Health 340, damage 85” শুনে কিছু বোঝা যায় না। “চারবার মারলে শেষ” শুনলে সব বোঝা যায়। তাই ভাগ করুন: enemy-র health ÷ আপনার damage = কয়বার মারতে হবে। আবার আপনার health ÷ enemy-র damage = কয়বার ভুল করা যাবে। গেম কতটা কঠিন, তা ঠিক করে এই দুটি সংখ্যা।'],
                ['Damage per second is good for weapons: damage × shots per second. If one weapon is best at everything, all others are decoration. Give each a price: slow, loud, short range. And change one number at a time, by a lot, then you can see what it does.', 'অস্ত্র মেলাতে damage per second কাজে লাগে: এক গুলির damage × সেকেন্ডে কয়টি গুলি। একটি অস্ত্র সবকিছুতে সেরা হলে বাকিগুলো শুধু সাজানোর জিনিস। তাই প্রতিটির একটি দুর্বলতা রাখুন: ধীর, আওয়াজ বেশি, বা কাছে যেতে হয়। আর একবারে একটি সংখ্যাই বদলান, বেশ খানিকটা করে, তাহলে প্রভাবটা চোখে পড়বে।']],
            example: { code: `Enemy 120 health             damage  shots/s   per second   hits   seconds
pistol                          20      3.0        60         6       1.7
shotgun (near only)             60      1.0        60         2       1.0
sniper (one second to aim)     120      0.5        60         1       0

seconds = (hits - 1) / shots per second
Same damage per second, three different feelings`, note: ['The shotgun asks you to go near, the sniper asks for patience. That is the choice.', 'Shotgun নিলে কাছে যেতে হয়, sniper নিলে ধৈর্য ধরতে হয়। প্লেয়ারের সিদ্ধান্তটা এখানেই।'] },
            mistakes: [['Making enemies harder only with more health.', 'Enemy কঠিন করতে শুধু health বাড়ানো।'], ['Changing five numbers and not knowing which helped.', 'একসঙ্গে পাঁচটি সংখ্যা বদলানো, তারপর কোনটিতে কাজ হলো তা না জানা।']],
            task: ['Write a table for three enemies and three weapons: hits and seconds. Is there one best weapon? Give it a price.', 'তিনটি enemy আর তিনটি অস্ত্র নিয়ে ছক বানান: কয়বার মারতে হয় আর কত সেকেন্ড লাগে। কোনো একটি কি সবখানেই সেরা? তাহলে তার একটি দুর্বলতা ঠিক করুন।'], link: 'patterns',
            quiz: [{ q: ['Health 90, damage 40. Hits to win?', 'Health ৯০, damage ৪০। জিততে কয় আঘাত?'], right: '3', wrong: ['2', '2.25'], why: ['After two hits 10 are left.', 'দুই আঘাতের পরে ১০ বাকি থাকে।'] },
                { q: ['One weapon is best everywhere. The problem?', 'একটি অস্ত্র সবখানে সেরা। সমস্যা?'], right: ['There is no choice left', 'আর কিছু বাছার থাকে না'], wrong: [['It is too loud', 'শব্দ বেশি'], ['The file is larger', 'ফাইল বড়']], why: ['Choices make the game interesting.', 'বাছাই করতে হয় বলেই গেম মজার।'] }] },
        { id: 'level-teaching', title: ['Levels that teach without words', 'কথা ছাড়াই শেখায় এমন level'], min: 20,
            idea: [['A good level teaches one thing in four steps. Show it where nothing can go wrong. Let the player use it with a small danger. Mix it with something known. Then a surprise. So nobody needs a page of text at the start.', 'ভালো level একটি জিনিস শেখায় চার ধাপে। প্রথমে এমন জায়গায় দেখায়, যেখানে ভুল হলেও ক্ষতি নেই। তারপর সামান্য বিপদের মধ্যে ব্যবহার করতে দেয়। এরপর আগে শেখা কিছুর সঙ্গে মেশায়। শেষে একটি চমক। এভাবে করলে শুরুতে এক পাতা নিয়ম পড়াতে হয় না।'],
                ['Lead the eye: light, a line of coins, a moving thing. After a hard part give rest. And put the restart point just before the hard place: practice is fun, a long walk back is not.', 'প্লেয়ারের চোখকে পথ দেখান আলো, সারি দিয়ে রাখা কয়েন বা নড়ছে এমন কিছু দিয়ে। কঠিন অংশের পরে একটু বিশ্রাম দিন। আর আবার শুরুর জায়গাটি রাখুন কঠিন অংশের ঠিক আগে। বারবার চেষ্টা করতে মজা লাগে, কিন্তু প্রতিবার লম্বা পথ হেঁটে ফিরতে নয়।']],
            example: { code: `Lesson: the moving platform
1 show      platform over solid ground, coin above it
2 use       small gap, falling costs one second
3 mix       gap plus the bird from level 1
4 surprise  two platforms, one breaks
rest        quiet room, gift, checkpoint`, note: ['The coin in step 1 says "jump on it" without a single word.', 'প্রথম ধাপের কয়েনগুলো একটি শব্দও না লিখে বলে দেয়, “এটির ওপর ওঠো।”'] },
            mistakes: [['Three new things at the same time.', 'একসঙ্গে তিনটি নতুন জিনিস।'], ['A trap that nobody could have seen.', 'আগে দেখার উপায় নেই এমন ফাঁদ।']],
            task: ['Draw a level on paper that teaches your main action in four steps. Build it with boxes and test it with someone new.', 'আপনার গেমের মূল কাজটি চার ধাপে শেখায়, এমন একটি level কাগজে আঁকুন। বাক্স দিয়ে বানিয়ে এমন কাউকে খেলতে দিন, যিনি আগে দেখেননি।'], link: 'gdquest',
            quiz: [{ q: ['Where does a new trap appear first?', 'নতুন ফাঁদ প্রথম কোথায় আসবে?'], right: ['Where it can hardly hurt', 'যেখানে ক্ষতি প্রায় নেই'], wrong: [['Before the final boss', 'শেষ boss-এর আগে'], ['In the dark', 'অন্ধকারে']], why: ['First understanding, then danger.', 'আগে বোঝা, পরে বিপদ।'] },
                { q: ['Where does the checkpoint go?', 'Checkpoint কোথায়?'], right: ['Just before the hard place', 'কঠিন জায়গার ঠিক আগে'], wrong: [['At the start of the game', 'গেমের শুরুতে'], ['After the end', 'শেষের পরে']], why: ['The player repeats what matters.', 'প্লেয়ার জরুরি অংশটাই আবার করে।'] }] },
        { id: 'playtest', title: ['Playtests: be quiet and watch', 'Playtest: চুপ থাকুন, দেখুন'], min: 20,
            idea: [['Put someone new in front of your game and say nothing except "please speak out what you think". It hurts, and it is the best hour of the week. Where do they stop, look lost, smile, put the phone down?', 'গেমটি একদম নতুন কারও হাতে দিন, আর শুধু বলুন, “যা মনে আসছে, মুখে বলতে থাকুন।” এরপর চুপ করে থাকুন। কষ্ট হবে, কিন্তু এটাই সপ্তাহের সবচেয়ে কাজের ঘণ্টা। তিনি কোথায় থামেন, কোথায় হারিয়ে যান, কোথায় হাসেন, আর কখন ফোনটি নামিয়ে রাখেন?'],
                ['Five people find most of the big problems. Write what they did, not only what they say: friends are polite. Listen to the problem and be careful with the solution. "Give me more life" often means "I did not see the enemy".', 'বড় সমস্যাগুলোর বেশির ভাগই পাঁচজনকে খেলতে দিলে ধরা পড়ে। তাঁরা কী বলেন শুধু তা নয়, কী করেন তা-ও লিখুন, কারণ বন্ধুরা ভদ্রতা করে ভালো বলেন। সমস্যাটা মন দিয়ে শুনুন, কিন্তু তাঁদের দেওয়া সমাধান যাচাই করে নিন। “আমাকে আরও life দিন” কথার মানে অনেক সময় “আমি enemy-টাকে দেখতেই পাইনি”।']],
            example: { code: `          P1     P2     P3     P4     P5
starts    8 s    40 s   12 s   9 s    55 s     button not found: 2
hole 1    ok     3x     5x     ok     4x       jump unclear:      3
smiles    boss   coin   -      coin   coin     coin is good
stops     6 min  3 min  2 min  9 min  3 min    after hole 1

Next: 1. teach the jump  2. larger start button`, note: ['Two tasks for next week, and neither came from your own list.', 'আগামী সপ্তাহের কাজ দুটি ঠিক হয়ে গেল। এর একটিও আপনার নিজের তালিকায় ছিল না।'] },
            mistakes: [['Explaining the game while they play.', 'তাঁরা খেলার সময় পাশ থেকে বুঝিয়ে দেওয়া।'], ['Testing only with people who also make games.', 'শুধু এমন মানুষকে দিয়ে পরীক্ষা করানো, যাঁরা নিজেরাই গেম বানান।']],
            task: ['Do three playtests of ten minutes this week and fill in the table. Change only the two largest problems.', 'এ সপ্তাহে দশ মিনিটের তিনটি playtest করে ছকটি পূরণ করুন। তারপর শুধু সবচেয়ে বড় দুটি সমস্যা ঠিক করুন।'], link: 'gmtk',
            quiz: [{ q: ['The player is stuck. What do you say?', 'প্লেয়ার আটকে গেছেন। কী বলবেন?'], right: ['Nothing, I take notes', 'কিছু না, নোট নেব'], wrong: [['Press space!', 'Space চাপুন!'], ['You play badly', 'আপনি খারাপ খেলছেন']], why: ['At home nobody helps them either.', 'বাড়িতেও কেউ সাহায্য করবে না।'] },
                { q: ['They say "very nice" but stop after two minutes. What counts?', 'মুখে বললেন “খুব সুন্দর”, অথচ দুই মিনিট পরেই খেলা থামিয়ে দিলেন। কোনটি ধরবেন?'], right: ['That they stopped', 'থেমে গেছেন, সেটি'], wrong: [['The nice words', 'সুন্দর কথা'], ['Nothing', 'কিছুই না']], why: ['Actions are more honest than words.', 'কথার চেয়ে কাজ বেশি সত্যি বলে।'] }] }
    ],
    'systems-and-saves': [
        { id: 'events', title: ['Events: shout, do not call', 'Event: ডাকবেন না, ঘোষণা দিন'], min: 25,
            idea: [['When an enemy dies, the score, a sound, a door and a quest want to know. If the enemy calls each of them, it knows the whole game and nothing can be changed alone. So it only says "I died". Who is interested listens.', 'একজন enemy মারা গেলে স্কোর, শব্দ, দরজা আর quest, সবারই জানা দরকার। Enemy যদি নিজে সবাইকে ডাকে, তাহলে তাকে পুরো গেমটাই চিনতে হয়, আর কোনো কিছু আলাদা করে বদলানো যায় না। তাই সে শুধু বলবে, “আমি মারা গেছি।” যার দরকার, সে শুনে নেবে।'],
                ['Godot calls these signals, C# events. They are good for things that happened. For a direct wish to a known part, such as "door, open", a normal call is clearer. Disconnect what disappears, or a ghost is still listening.', 'Godot-এ একে বলে signal, C#-এ event। কিছু একটা ঘটে গেছে, এমন খবরের জন্য এটি ভালো। আর চেনা কাউকে সরাসরি কিছু বলতে হলে, যেমন “দরজা, খোলো”, সাধারণ কলই বেশি পরিষ্কার। কোনো কিছু মুছে গেলে তার শোনাও বন্ধ করুন, না হলে এমন কেউ শুনতে থাকবে যে আর নেই।']],
            example: { code: `# enemy.gd
signal died(points: int)
func take_damage(n):
    health -= n
    if health <= 0:
        died.emit(10)
        queue_free()

# level.gd
enemy.died.connect(score.add)
enemy.died.connect(func(_points): $Boom.play())`, note: ['The enemy works in an empty test scene too, because it needs nobody.', 'Enemy খালি একটি পরীক্ষার scene-এও চলে, কারণ তার অন্য কাউকে লাগে না।'] },
            mistakes: [['Events for everything, until nobody can follow the order.', 'সবকিছুতেই event ব্যবহার করা। শেষে কোনটির পরে কোনটি হচ্ছে, তা-ই আর বোঝা যায় না।'], ['The score kept in the enemy.', 'Score enemy-র ভেতরে রাখা।']],
            task: ['Take a coin that calls the score directly. Change it to a signal and add a sound without touching the coin.', 'সরাসরি স্কোরকে ডাকে এমন একটি কয়েন নিন। সেটি signal দিয়ে বদলান। তারপর কয়েনের কোডে হাত না দিয়েই একটি শব্দ যোগ করুন।'], link: 'patterns',
            quiz: [{ q: ['What does the enemy know after "died"?', '“died” বলার সময় enemy কাকে চেনে?'], right: ['Nobody who listens', 'যারা শুনছে তাদের কাউকে না'], wrong: [['The whole game', 'পুরো গেম'], ['Only the score', 'শুধু স্কোর']], why: ['It only announces.', 'সে শুধু ঘোষণা দেয়।'] },
                { q: ['What is won?', 'লাভ কী?'], right: ['You add a listener without changing the enemy', 'Enemy না বদলে নতুন শ্রোতা যোগ হয়'], wrong: [['The game gets sound', 'গেমে শব্দ আসে'], ['Enemies live longer', 'Enemy বেশি বাঁচে']], why: ['The parts stay independent.', 'অংশগুলো স্বাধীন থাকে।'] }] },
        { id: 'pooling', title: ['Reuse: object pools', 'আবার ব্যবহার: object pool'], min: 20,
            idea: [['A machine gun makes and deletes 20 bullets a second. Making costs time, and in C# the cleaning up of memory can stop the game for a moment. A pool makes 50 at the start, hides them, and gives them out again and again.', 'একটি machine gun সেকেন্ডে ২০টি গুলি বানায় আর মোছে। বানাতে সময় লাগে, আর C#-এ মেমোরি পরিষ্কারের সময় গেম এক মুহূর্ত থেমেও যেতে পারে। Pool-এ শুরুতেই ৫০টি গুলি বানিয়ে লুকিয়ে রাখা হয়। দরকার হলে একটি বের হয়, কাজ শেষে আবার ফিরে যায়।'],
                ['Resetting is the hard part: position, speed, health, timers, colour. A forgotten value gives strange bugs, such as a bullet that dies at once. And first measure with the profiler. For ten objects you need no pool.', 'কঠিন অংশ হলো ফিরে আসা গুলিকে একেবারে নতুনের মতো করা: জায়গা, গতি, health, timer, রং। একটি মান বাদ পড়লে অদ্ভুত বাগ হয়, যেমন গুলি বের হওয়ামাত্র উধাও। আর আগে profiler দিয়ে মেপে দেখুন। মাত্র দশটি জিনিসের জন্য pool লাগে না।']],
            example: { code: `var pool: Array[Bullet] = []

func shoot(from, way):
    var b: Bullet = pool.pop_back() if not pool.is_empty() else make_bullet()
    b.position = from
    b.velocity = way * 600
    b.time_left = 2.0          # forget this and the old 0.0 stays
    b.show(); b.set_physics_process(true)

func give_back(b):
    b.hide(); b.set_physics_process(false)
    pool.append(b)`, note: ['Unity has ObjectPool<T> ready for this.', 'Unity-তে এ কাজের জন্য ObjectPool<T> তৈরিই আছে।'] },
            mistakes: [['Giving the same bullet back twice.', 'একই গুলি দুবার ফেরত দেওয়া।'], ['Pools everywhere without measuring.', 'না মেপেই সব জায়গায় pool।']],
            task: ['Shoot 100 bullets a second with and without a pool. Compare the longest frame in the profiler.', 'সেকেন্ডে ১০০টি গুলি ছুড়ুন, একবার pool দিয়ে, আরেকবার ছাড়া। Profiler-এ দেখুন কোনটিতে সবচেয়ে লম্বা frame কতটা।'], link: 'patterns',
            quiz: [{ q: ['A reused bullet disappears at once. Why?', 'আবার ব্যবহার করা গুলি বের হয়েই উধাও হয়ে যাচ্ছে। কেন?'], right: ['An old value was not reset', 'আগের একটি মান রয়ে গেছে'], wrong: [['The pool is too large', 'Pool বেশি বড়'], ['The gun is empty', 'বন্দুক খালি']], why: ['Its timer was still at 0.', 'তার timer তখনো ০।'] },
                { q: ['When is a pool worth it?', 'Pool কখন কাজে লাগে?'], right: ['When many things are made all the time', 'সারাক্ষণ অনেক জিনিস তৈরি হলে'], wrong: [['For the main menu', 'Main menu-তে'], ['For one boss', 'একটি boss-এ']], why: ['Then making and cleaning cost most.', 'তখনই বানানো আর পরিষ্কারে বেশি খরচ।'] }] },
        { id: 'random-fair', title: ['Random, but fair', 'এলোমেলো, তবু ন্যায্য'], min: 20,
            idea: [['Computer chance starts from a seed. The same seed gives the same row of numbers: useful to repeat a bug, to share a level or to give everybody the same daily puzzle. Use one source for the level and another for sparks, or a new spark changes your map.', 'কম্পিউটারের “এলোমেলো” সংখ্যা শুরু হয় একটি seed থেকে। একই seed দিলে একই সংখ্যাগুলো একই ক্রমে আসে। এতে কোনো বাগ আবার ঘটিয়ে দেখা যায়, level বন্ধুকে পাঠানো যায়, বা সবাইকে দিনের একই puzzle দেওয়া যায়। Level বানাতে একটি উৎস আর আগুনের ফুলকির মতো সাজসজ্জায় আরেকটি রাখুন, না হলে নতুন একটি ফুলকি যোগ করলেই ম্যাপ বদলে যাবে।'],
                ['Pure chance is cruel: with 10 percent, one of three players has nothing after ten tries. Raise the chance after each miss, or draw from a bag without putting back. And if real money is involved, show the chances and look at the rules, or better leave it out.', 'পুরোপুরি কপালের ওপর ছাড়লে ব্যাপারটা নিষ্ঠুর হয়: ১০ শতাংশ সম্ভাবনায় দশবার চেষ্টার পরও প্রতি তিনজনে একজন কিছুই পান না। তাই প্রতিবার না পেলে সম্ভাবনা একটু বাড়ান, বা থলে থেকে তোলার মতো করে দিন, একবার উঠলে আর ফেরত যাবে না। আর সত্যিকারের টাকা জড়ানো থাকলে সম্ভাবনাগুলো দেখান আর নিয়ম জেনে নিন। তার চেয়ে ভালো, এটি বাদই দিন।']],
            example: { code: `var level_random := RandomNumberGenerator.new()
level_random.seed = 20270105            # puzzle of the day

nothing after 10 tries at 10 %:   0.9 ^ 10 = 35 %

var chance := 0.10
func open_chest() -> bool:
    if randf() < chance:
        chance = 0.10
        return true
    chance += 0.05                      # after 18 misses it is certain
    return false`, note: ['Players do not see the rule. They only stop writing angry reviews.', 'প্লেয়ার এই নিয়মের কথা জানতেও পারেন না। শুধু রেগে গিয়ে খারাপ রিভিউ লেখা কমে যায়।'] },
            mistakes: [['A level that can be impossible by chance.', 'কপাল খারাপ হলে পার হওয়াই যায় না, এমন level বানানো।'], ['Loot boxes for children.', 'শিশুদের জন্য টাকার loot box।']],
            task: ['Simulate 10,000 players with and without the rising chance. What is the longest row of bad luck?', 'কোড দিয়ে ১০,০০০ জন প্লেয়ারের খেলা চালান, একবার সম্ভাবনা বাড়িয়ে, আরেকবার না বাড়িয়ে। পরপর সবচেয়ে বেশি কতবার কেউ কিছু পাননি?'], link: 'patterns',
            quiz: [{ q: ['Same seed, same code. What do you get?', 'একই seed, একই কোড। কী পাবেন?'], right: ['The same numbers', 'একই সংখ্যা'], wrong: [['New numbers', 'নতুন সংখ্যা'], ['Only zeros', 'শুধু শূন্য']], why: ['Computer chance is calculated.', 'কম্পিউটারের ভাগ্য হিসাব করা।'] },
                { q: ['Chance 50 percent. Nothing after two tries?', 'সম্ভাবনা ৫০ শতাংশ। পরপর দুবার কিছু না পাওয়ার সম্ভাবনা কত?'], right: '25 %', wrong: ['0 %', '50 %'], why: ['0.5 × 0.5.', '০.৫ × ০.৫।'] }] },
        { id: 'save-games', title: ['Save games that survive an update', 'আপডেটের পরেও চলে এমন সেভ'], min: 25,
            idea: [['Save the facts, not the objects: level 4, 320 coins, these three doors open. Everything else can be built again from that. Put a version number in from the first day, because next month there will be a new value and old saves must still open.', 'সেভ করুন শুধু তথ্যটুকু, পুরো জিনিসগুলো নয়: level ৪, ৩২০টি কয়েন, এই তিনটি দরজা খোলা। বাকি সব এখান থেকেই আবার বানানো যায়। প্রথম দিন থেকেই একটি version নম্বর রাখুন, কারণ আগামী মাসে নতুন মান যোগ হবে, আর তখনও পুরোনো সেভ খুলতে হবে।'],
                ['Write to a new file first and then rename it. If the battery dies in the middle, the old one is still whole. Never trust the file: it can be broken or changed. For a game alone at home cheating is no disaster, for online scores the server must decide.', 'আগে নতুন একটি ফাইলে লিখুন, তারপর নাম বদলে পুরোনোটির জায়গায় বসান। তাহলে মাঝপথে চার্জ শেষ হয়ে গেলেও পুরোনো সেভটি ঠিক থাকে। ফাইলটিকে কখনো চোখ বুজে বিশ্বাস করবেন না, সেটি ভাঙা বা বদলানো হতে পারে। ঘরে একা খেলার গেমে কেউ চুরি করলে তেমন ক্ষতি নেই, কিন্তু অনলাইন স্কোরের বেলায় সিদ্ধান্ত নেবে সার্ভার।']],
            example: { code: `func save_game():
    var data := { "version": 2, "level": 4, "coins": 320, "doors": ["a", "c"] }
    var f := FileAccess.open("user://save.tmp", FileAccess.WRITE)
    f.store_string(JSON.stringify(data)); f.close()
    DirAccess.rename_absolute("user://save.tmp", "user://save.json")

func upgrade(data):
    if data.version == 1:
        data["doors"] = []        # doors are new in version 2
        data.version = 2
    return data`, note: ['Godot loads "user://" from a folder of the player, on every system.', 'Godot-এ "user://" লিখলে সব সিস্টেমেই প্লেয়ারের নিজের ফোল্ডারটি বোঝায়।'] },
            mistakes: [['Saving only at the end of a level of 40 minutes.', 'শুধু ৪০ মিনিটের level শেষ হলেই সেভ করা।'], ['Crashing when the file is broken. Start new and keep the old file.', 'সেভ ফাইল ভাঙা পেলে গেম crash করা। বরং নতুন করে শুরু করুন, আর পুরোনো ফাইলটি রেখে দিন।']],
            task: ['Build save and load. Then add a value, open an old save, and at last open a file with nonsense in it.', 'সেভ আর লোড বানান। তারপর নতুন একটি মান যোগ করে পুরোনো সেভ খুলে দেখুন। শেষে এলোমেলো লেখা ভরা একটি ফাইল খুলে দেখুন কী হয়।'], link: 'gdscript',
            quiz: [{ q: ['Why a version number in the save?', 'সেভে ভার্সন নম্বর কেন?'], right: ['To open old saves after an update', 'আপডেটের পরেও পুরোনো সেভ খুলতে'], wrong: [['To make it larger', 'বড় করতে'], ['For the shop', 'দোকানের জন্য']], why: ['The code knows what is missing.', 'কোড জানতে পারে কী নেই।'] },
                { q: ['Why write to save.tmp first?', 'আগে save.tmp-এ লেখেন কেন?'], right: ['A crash cannot break the old save', 'ক্র্যাশ হলেও পুরোনো সেভ ঠিক থাকে'], wrong: [['It is faster', 'দ্রুত হয়'], ['To hide it', 'লুকাতে']], why: ['The rename happens only when all is written.', 'পুরো লেখা হলে তবেই নাম বদলায়।'] }] }
    ],
    'vr-and-release': [
        { id: 'vr-comfort', title: ['VR without feeling sick', 'শরীর খারাপ না করা VR'], min: 20,
            idea: [['In VR the eyes say "I am moving" and the ear says "I am sitting". This conflict makes people ill, some within a minute. The first rule: the head of the player moves the camera, and nothing else does. No shaking, no camera ride, no sudden drop in frames.', 'VR-এ চোখ বলে “আমি চলছি”, অথচ কান বলে “আমি তো বসে আছি”। এই দুইয়ের গরমিলে মানুষের বমি বমি লাগে, কারও কারও এক মিনিটের মধ্যেই। তাই প্রথম নিয়ম: ক্যামেরা নড়বে শুধু প্লেয়ারের মাথার সঙ্গে, আর কিছুতে নয়। কোনো কাঁপুনি নয়, ক্যামেরা নিজে নিজে ঘুরবে না, আর frame হঠাৎ কমে যাবে না।'],
                ['For moving around offer choices: teleport, turning in steps of 30 or 45 degrees, a darker edge while walking, playing seated. Keep a steady frame rate, 72 or 90 depending on the headset. Test with new people, because you have got used to it.', 'চলাফেরার জন্য কয়েকটি উপায় রাখুন: এক জায়গা থেকে আরেক জায়গায় সরাসরি চলে যাওয়া, ৩০ বা ৪৫ ডিগ্রি করে ঘোরা, হাঁটার সময় চারপাশ একটু অন্ধকার করা, আর বসে খেলার সুযোগ। Frame rate স্থির রাখুন, headset অনুযায়ী ৭২ বা ৯০। আর নতুন মানুষ দিয়ে পরীক্ষা করান, কারণ আপনার নিজের অভ্যাস হয়ে গেছে।']],
            example: { code: `Comfort menu
Move       ( ) smooth   (x) teleport
Turn       ( ) smooth   (x) steps of 30 degrees
Edge       (x) darker while moving
Posture    ( ) standing (x) seated

Frame budget at 72 per second: 1000 / 72 = 13.9 ms, for both eyes`, note: ['The gentle choices are the default. Who wants more can change it.', 'শুরুতে আরামের সেটিংগুলোই চালু থাকে। যিনি আরও গতি চান, তিনি নিজে বদলে নেবেন।'] },
            mistakes: [['Screen shake at each explosion.', 'প্রতিটি বিস্ফোরণে স্ক্রিন কাঁপানো।'], ['Text fixed to the face.', 'মুখের সামনে আটকানো লেখা।']],
            task: ['Watch three VR games on video and list their comfort choices. Which is missing in each?', 'তিনটি VR গেমের ভিডিও দেখে আরামের জন্য কী কী সেটিং আছে লিখুন। কোনটিতে কী নেই?'], link: 'comfort',
            quiz: [{ q: ['Who may move the camera in VR?', 'VR-এ ক্যামেরা কে নড়াবে?'], right: ['The head of the player', 'প্লেয়ারের মাথা'], wrong: [['An explosion', 'বিস্ফোরণ'], ['The story', 'গল্প']], why: ['Then eyes and balance agree.', 'তখন চোখ আর শরীরের ভারসাম্য মেলে।'] },
                { q: ['Gentlest way to move?', 'চলার সবচেয়ে আরামের উপায়?'], right: 'Teleport', wrong: [['Quick flying', 'দ্রুত ওড়া'], ['A roller coaster', 'Roller coaster']], why: ['There is no movement to see.', 'চোখে কোনো চলা দেখা যায় না।'] }] },
        { id: 'ar-basics', title: ['AR: things in the real room', 'AR: আসল ঘরে নতুন জিনিস'], min: 20,
            idea: [['AR adds objects to the camera picture. The phone finds flat places and remembers points in the room, so a chair stays where you put it. ARCore on Android and ARKit on iPhone do this, and engines offer one interface for both.', 'AR ক্যামেরার ছবির ওপর বানানো জিনিস বসিয়ে দেয়। ফোন সমান জায়গা খুঁজে বের করে আর ঘরের কিছু বিন্দু মনে রাখে, তাই চেয়ারটি যেখানে রাখেন সেখানেই থাকে। Android-এ এ কাজ করে ARCore, আর iPhone-এ ARKit। ইঞ্জিনগুলো দুটির জন্য একই নিয়মে কাজ করতে দেয়।'],
                ['It fails on a white wall, glass and in the dark, so help the person: "Move the phone slowly over the floor". Use real sizes and a shadow, or the object seems to float. And remind people of stairs and streets. The camera shows a private home, so keep the picture on the phone.', 'সাদা দেয়াল, কাচ বা অন্ধকারে AR জায়গা খুঁজে পায় না। তাই মানুষকে সাহায্য করুন, যেমন “ফোনটি আস্তে আস্তে মেঝের ওপর ঘোরান”। জিনিসের মাপ আসলের মতো রাখুন, ছায়াও দিন, না হলে সেটি শূন্যে ভাসছে মনে হবে। সিঁড়ি আর রাস্তার কথা মনে করিয়ে দিন। আর ক্যামেরায় মানুষের ঘর দেখা যায়, তাই ছবি ফোনের বাইরে পাঠাবেন না।']],
            example: { code: `1  "Move the phone slowly over the floor"      (moving hand picture)
2  a flat place is found                       (soft dots appear)
3  tap                                         (chair, 85 cm high, shadow)
4  "Look around you before you walk"
5  tracking lost  ->  "Too dark. Switch a light on?"`, note: ['Step 5 is the one that beginners forget.', 'পাঁচ নম্বর ধাপটিই নতুনরা ভুলে যান।'] },
            mistakes: [['No help when no floor is found.', 'মেঝে না পেলে কোনো সাহায্য না দেওয়া।'], ['A game that makes people walk backwards.', 'মানুষকে পেছনে হাঁটায় এমন গেম।']],
            task: ['Try an AR app on a floor, a white table and in half darkness. Note when it loses the place.', 'একটি AR অ্যাপ মেঝেতে, সাদা টেবিলে আর আধো অন্ধকারে চালিয়ে দেখুন। কখন সেটি জায়গা হারিয়ে ফেলে, লিখুন।'], link: 'unityvr',
            quiz: [{ q: ['Where does AR tracking work badly?', 'AR কোথায় ভালো কাজ করে না?'], right: ['On a plain white wall', 'সাদা, কিছু নেই এমন দেয়ালে'], wrong: [['On a wooden floor', 'কাঠের মেঝেতে'], ['On a carpet with a pattern', 'নকশা করা কার্পেটে']], why: ['It needs points it can recognise.', 'চিনতে পারার মতো বিন্দু লাগে।'] },
                { q: ['What makes an object stand on the floor?', 'কীসে মনে হয় জিনিসটি মেঝেতেই আছে?'], right: ['A shadow and the right size', 'ছায়া আর ঠিক মাপ'], wrong: [['A loud sound', 'জোরে শব্দ'], ['A bright red colour', 'টকটকে লাল রং']], why: ['The eye looks for both.', 'চোখ এ দুটিই খোঁজে।'] }] },
        { id: 'optimise', title: ['Fast enough: find the real brake', 'যথেষ্ট দ্রুত: আসল বাধা খুঁজুন'], min: 25,
            idea: [['Open the profiler before you change anything. Is it the processor (scripts, physics, too many draw calls) or the graphics chip (too many pixels, large shadows)? Quick test: make the window very small. If it gets faster, the graphics chip was the brake.', 'কিছু বদলানোর আগে profiler খুলুন। সময় কোথায় যাচ্ছে? Processor-এ, মানে স্ক্রিপ্ট, physics বা বেশি draw call? নাকি graphics chip-এ, মানে বেশি pixel বা বড় ছায়া? দ্রুত বোঝার উপায় হলো গেমের জানালাটি খুব ছোট করে দেওয়া। তাতে গতি বাড়লে বুঝবেন graphics chip-ই আটকে রাখছিল।'],
                ['The usual gains: join small pictures into an atlas, do not draw what is not seen, simpler models far away (LOD), fewer lights with shadows, smaller textures on phones. Measure on the weakest machine you promise. A phone also gets hot and slows down after ten minutes.', 'সাধারণত যা করলে লাভ হয়: ছোট ছবিগুলো জুড়ে একটি atlas বানানো, যা দেখা যাচ্ছে না তা না আঁকা, দূরের জিনিসের জন্য সরল মডেল (LOD), ছায়া দেয় এমন আলো কমানো, আর ফোনে ছোট texture। মাপুন সবচেয়ে দুর্বল সেই যন্ত্রে, যেখানে চলবে বলে কথা দিয়েছেন। আর মনে রাখুন, ফোন দশ মিনিট পরে গরম হয়ে ধীর হয়ে যায়।']],
            example: { code: `Frame 24 ms, wanted 16.7
scripts      4.1 ms
physics      2.0 ms
draw calls  14.6 ms    1900 calls    <- here
other        3.3 ms

all tree pictures in one atlas, trees behind the hill off
draw calls   5.2 ms     310 calls
frame       14.6 ms`, note: ['Two days of faster scripts would have saved at most 4 ms.', 'দুই দিন খেটে স্ক্রিপ্ট দ্রুত করলেও বাঁচত বড়জোর ৪ ms।'] },
            mistakes: [['Optimising before the game is fun.', 'গেমটি মজার হওয়ার আগেই গতি বাড়ানো নিয়ে পড়ে থাকা।'], ['Measuring only in the editor.', 'শুধু editor-এ মাপা।']],
            task: ['Profile your game on the weakest computer you can find. Write the three largest parts and improve only the first.', 'হাতের কাছের সবচেয়ে দুর্বল কম্পিউটারে গেমটি মেপে দেখুন। সবচেয়ে বেশি সময় নেওয়া তিনটি অংশ লিখুন, আর শুধু প্রথমটি ঠিক করুন।'], link: 'pathways',
            quiz: [{ q: ['A small window is much faster. The brake was', 'ছোট window-তে অনেক দ্রুত। বাধা ছিল'], right: ['the graphics chip', 'graphics chip'], wrong: [['the keyboard', 'keyboard'], ['the save file', 'সেভ ফাইল']], why: ['Fewer pixels, less work for it.', 'পিক্সেল কম, তাই তার কাজও কম।'] },
                { q: ['What do you improve first?', 'আগে কী ঠিক করবেন?'], right: ['The largest part in the profiler', 'Profiler-এর সবচেয়ে বড় অংশ'], wrong: [['What is easiest', 'যেটি সহজ'], ['Everything a little', 'সব একটু একটু']], why: ['There is most to win.', 'সেখানেই লাভ সবচেয়ে বেশি।'] }] },
        { id: 'release-page', title: ['A release page that makes people play', 'দেখেই খেলতে ইচ্ছা করে এমন পেজ'], min: 25,
            idea: [['People decide in a few seconds. First comes a clip of real play, 10 to 20 seconds, starting with the best moment and no logo. Then one sentence: who you are, what you do, what is special. Then the controls and the download.', 'মানুষ কয়েক সেকেন্ডেই ঠিক করে ফেলেন খেলবেন কি না। তাই সবার আগে দিন আসল খেলার ১০ থেকে ২০ সেকেন্ডের একটি ভিডিও, যা শুরু হবে সেরা মুহূর্ত দিয়ে, logo দিয়ে নয়। তারপর এক বাক্য: আপনি কে, কী করেন, আর কী এটিকে আলাদা করে। এরপর কোন বোতামে কী হয়, আর ডাউনলোড।'],
                ['Test the build on another computer, best one without your engine. A browser version is played far more often in jams. Credit every sound, font and picture, and read its licence: "free" does not always mean "in a game you sell".', 'গেমটি অন্য কম্পিউটারে চালিয়ে দেখুন, ভালো হয় যদি সেখানে আপনার ইঞ্জিন না থাকে। Jam-এ ব্রাউজারে চলে এমন গেম অনেক বেশি মানুষ খেলেন। প্রতিটি শব্দ, font আর ছবি কার, তা লিখে দিন, আর লাইসেন্স পড়ুন। “ফ্রি” লেখা থাকলেই যে বিক্রির গেমে ব্যবহার করা যাবে, তা নয়।']],
            example: { code: `Rickshaw Rush
[clip: passenger flies over a hole, coins, laughter]

You drive the last rickshaw home before the storm.
Short street or safe street? Your passenger is watching.

Arrows  steer     Space  bell     5 minutes, 1 player, in the browser
Credits  bell sound: (name), CC BY 4.0     font: (name), OFL
Known problem: no sound in the first second`, note: ['An honest known problem brings kinder comments than silence.', 'জানা সমস্যাগুলো সৎভাবে লিখে দিলে চুপ থাকার চেয়ে ভালো মন্তব্য পাওয়া যায়।'] },
            mistakes: [['Uploading in the last five minutes.', 'শেষ পাঁচ মিনিটে upload করা।'], ['Music from a film.', 'সিনেমার গান বসিয়ে দেওয়া।']],
            task: ['Write the page for your game and show it to three people for ten seconds. What do they think the game is?', 'আপনার গেমের পেজটি লিখে তিনজনকে দশ সেকেন্ড করে দেখান। তাঁরা কী বুঝলেন?'], link: 'jams',
            quiz: [{ q: ['How does the clip begin?', 'Clip কী দিয়ে শুরু হবে?'], right: ['With the best moment of play', 'খেলার সেরা মুহূর্ত দিয়ে'], wrong: [['With your logo', 'আপনার logo দিয়ে'], ['With the menu', 'মেনু দিয়ে']], why: ['After three seconds many are gone.', 'তিন সেকেন্ড পরে অনেকেই চলে যান।'] },
                { q: ['A sound is "CC BY". What must you do?', 'একটি শব্দ “CC BY”। কী করতে হবে?'], right: ['Name the maker', 'নির্মাতার নাম দিতে হবে'], wrong: [['Nothing', 'কিছু না'], ['Pay each player', 'প্রতি প্লেয়ারকে টাকা']], why: ['BY means: with the name.', 'BY মানে নামসহ।'] }] }
    ]
});
