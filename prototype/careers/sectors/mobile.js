// Sector: mobile app development. Apps, people, logs and measurements in the labs are made up; the drawing and timing models are simplified and say so.
{
    // screen-fit: does the practice list fit? Sizes in dp. The title and price widths are estimates for the drawing.
    const DEVICES = [{ id: 'small', w: 320, h: 420, name: ['Small phone', 'ছোট ফোন'] }, { id: 'phone', w: 411, h: 420, name: ['Phone', 'সাধারণ ফোন'] }, { id: 'tablet', w: 840, h: 330, name: ['Tablet', 'Tablet'] }];
    const fit = (v, d) => {
        const pad = 16, gap = 12, room = d.w - pad * 2, cols = v.layout === 'fixed' ? 1 : Math.max(1, Math.floor((room + gap) / (v.min + gap))), card = v.layout === 'fixed' ? 360 : (room - gap * (cols - 1)) / cols;
        const text = 44 * v.font / 100, height = v.row === 'fixed' ? 72 : Math.max(48, text, v.touch) + 24, wide = 72 * v.font / 100, space = card - 12 - 48 - 10 - 10 - v.touch - 12;
        return { cols, card, height, space, wide, pad, gap, inside: card <= room + 0.5, tall: text <= height - 8, words: wide <= space };
    };
    // smooth-list: milliseconds of work on the main thread for 14 frames of a scroll. Made-up but steady costs.
    const frames = v => {
        const photo = (v.photo / 1000) ** 2 * 9, out = [];
        for (let i = 0; i < 14; i++) out.push(1.6 + (v.list === 'all' ? (i ? 0.8 : 240) : 1.1) + (i % 3 === 1 && v.where === 'main' ? photo : 0) + (i % 4 === 2 && v.save === 'main' ? 14 : 0));
        return out;
    };
    const budget = v => 1000 / Number(v.hz), late = v => frames(v).filter(ms => ms > budget(v)).length;

    SkillSectors.add({
        id: 'mobile', checkedOn: '2026-12-23',
        intro: ['Build apps that work in a crowded bus, on a cheap phone, with a weak signal. That is where people really use them.', 'এমন অ্যাপ বানান, যা ভিড়ের বাসে, কম দামের ফোনে আর দুর্বল signal-এও চলে। মানুষ তো আসলে এমন জায়গাতেই অ্যাপ ব্যবহার করেন।'],
        jobs: ['Junior Android developer, iOS developer, Flutter or React Native developer.', 'জুনিয়র Android developer, iOS developer, আর Flutter বা React Native developer।'],
        start: ['Basic programming: variables, functions, lists and classes. Android Studio runs on Windows, Mac and Linux. Building for iPhone needs a Mac.', 'Programming-এর শুরুটা জানা থাকতে হবে: variable, function, list আর class। Android Studio Windows, Mac আর Linux, তিনটিতেই চলে। iPhone-এর অ্যাপ build করতে Mac লাগে।'],
        university: { buet: ['CSE441 Mobile Computing', 'CSE107 Object Oriented Programming Language', 'CSE425 Human Computer Interaction'], du: ['CSE 3215 Mobile Application Development', 'CSE 4251 Human Computer Interaction', 'CSE 3102 Software Design and Development Project'] },
        resources: {
            compose: { name: 'Android Basics with Compose', by: 'Google', kind: 'course', access: 'free', url: 'https://developer.android.com/courses/android-basics-compose/course' },
            composeadapt: { name: 'Pathway: adapt for different screen sizes', by: 'Google', kind: 'lab', access: 'free', url: 'https://developer.android.com/courses/pathways/android-basics-compose-unit-4-pathway-3' },
            composenet: { name: 'Pathway: get data from the internet', by: 'Google', kind: 'lab', access: 'free', url: 'https://developer.android.com/courses/pathways/android-basics-compose-unit-5-pathway-1' },
            composeroom: { name: 'Pathway: use Room for data persistence', by: 'Google', kind: 'lab', access: 'free', url: 'https://developer.android.com/courses/pathways/android-basics-compose-unit-6-pathway-2' },
            koans: { name: 'Kotlin Koans', by: 'JetBrains', kind: 'lab', access: 'free', url: 'https://play.kotlinlang.org/koans' },
            flutter: { name: 'Codelab: your first Flutter app', by: 'Google', kind: 'lab', access: 'free', url: 'https://codelabs.developers.google.com/codelabs/first-flutter-app-pt1' },
            flutterlearn: { name: 'Learn Flutter', by: 'Flutter', kind: 'course', access: 'free', url: 'https://docs.flutter.dev/learn' },
            rn: { name: 'Learn the Basics', by: 'React Native', kind: 'docs', access: 'free', url: 'https://reactnative.dev/docs/tutorial' },
            swiftui: { name: 'SwiftUI Pathway', by: 'Apple', kind: 'course', access: 'free', url: 'https://developer.apple.com/swiftui/get-started', note: ['The tutorials are done in Xcode on a Mac', 'Tutorial-গুলো করতে Mac আর Xcode লাগে'] },
            hws: { name: '100 Days of SwiftUI', by: 'Hacking with Swift', kind: 'course', access: 'free', url: 'https://www.hackingwithswift.com/100/swiftui' },
            a11y: { name: 'Codelab: accessibility in Jetpack Compose', by: 'Google', kind: 'lab', access: 'free', url: 'https://developer.android.com/codelabs/jetpack-compose-accessibility' },
            lifecycle: { name: 'Codelab: activity lifecycle and state', by: 'Google', kind: 'lab', access: 'free', url: 'https://developer.android.com/codelabs/android-fundamentals-02-2-activity-lifecycle-and-state', note: ['Written for the older Views system. The lifecycle itself is the same', 'পুরোনো Views পদ্ধতিতে লেখা, তবে lifecycle একই'] },
            offline: { name: 'Guide: the data layer', by: 'Google', kind: 'docs', access: 'free', url: 'https://developer.android.com/topic/architecture/data-layer' },
            ask: { name: 'Request runtime permissions', by: 'Google', kind: 'docs', access: 'free', url: 'https://developer.android.com/training/permissions/requesting' },
            fewer: { name: 'Minimize your permission requests', by: 'Google', kind: 'docs', access: 'free', url: 'https://developer.android.com/privacy-and-security/minimize-permission-requests' },
            mas: { name: 'MASVS-STORAGE checklist', by: 'OWASP', kind: 'docs', access: 'free', url: 'https://mas.owasp.org/checklists/MASVS-STORAGE/' },
            perf: { name: 'Codelab: performance problems in Compose', by: 'Google', kind: 'lab', access: 'free', url: 'https://developer.android.com/codelabs/jetpack-compose-performance' },
            slow: { name: 'Slow rendering', by: 'Google', kind: 'docs', access: 'free', url: 'https://developer.android.com/topic/performance/vitals/render.html' },
            testers: { name: 'Testing rules for new personal Play accounts', by: 'Google', kind: 'docs', access: 'free', url: 'https://support.google.com/googleplay/android-developer/answer/14151465?hl=en' },
            play: { name: 'Google Play developer account', by: 'Google', kind: 'tool', access: 'paid', url: 'https://support.google.com/googleplay/android-developer/answer/6112435?hl=en', note: ['25 US dollars, paid once, on 23 December 2026', 'একবারই দিতে হয়, ২৫ US dollar (২৩ ডিসেম্বর ২০২৬-এর দাম)'] },
            appleprog: { name: 'Apple Developer Program', by: 'Apple', kind: 'tool', access: 'paid', url: 'https://developer.apple.com/programs/whats-included/', note: ['99 US dollars a year, on 23 December 2026. Needed only to publish', 'বছরে ৯৯ US dollar (২৩ ডিসেম্বর ২০২৬-এর দাম)। শুধু অ্যাপ প্রকাশ করতে লাগে'] },
            meta: { name: 'Meta Android Developer Professional Certificate', by: 'Meta on Coursera', kind: 'cert', access: 'paid', url: 'https://www.coursera.org/professional-certificates/meta-android-developer', note: ['The certificate needs a paid Coursera subscription', 'Certificate নিতে হলে Coursera-র subscription কিনতে হয়'] }
        },
        modules: [
            { id: 'choose-path', level: 1, title: ['Choose one path and run your first app', 'একটি পথ বেছে নিন, আর প্রথম অ্যাপ চালান'],
                why: ['One path finished teaches more than four paths started. The ideas move with you when you switch later.', 'চারটি পথ শুরু করে ফেলে রাখার চেয়ে একটি শেষ করলে বেশি শেখা যায়। পরে পথ বদলালেও ধারণাগুলো আপনার সঙ্গেই থাকে।'],
                plan: [
                { days: 2, text: ['Compare native Android, Flutter and React Native: build the same one-screen app in two of them. Choose one and stay with it.', 'Native Android, Flutter আর React Native মিলিয়ে দেখুন: দুটিতে একই এক-screen-এর অ্যাপ বানান। তারপর একটি বেছে নিয়ে সেটিতেই থাকুন।'] },
                { days: 4, text: ['Learn its language: types, null safety, functions, classes, lists, async. Solve 40 small exercises.', 'সেই পথের ভাষাটি শিখুন: type, null safety, function, class, list আর async। ৪০টি ছোট অনুশীলন করুন।'] },
                { days: 4, text: ['Do the lab. Follow the official course until you have a list with details on a real phone. Learn the debugger and logs.', 'ল্যাবটি করুন। তারপর official কোর্সটি ততক্ষণ করুন, যতক্ষণ না আসল ফোনে একটি তালিকা আর তার বিস্তারিত পেজ চলে। Debugger আর log-ও শিখুন।'] }],
            build: ['A tip calculator and a unit converter on your phone, written without copying.', 'আপনার নিজের ফোনে বকশিশ হিসাব করার আর একক বদলানোর একটি অ্যাপ। কোথাও থেকে কপি না করে লেখা।'],
            done: [
                ['Create, run and debug an app without a video', 'Video না দেখেই অ্যাপ বানাতে, চালাতে আর debug করতে পারেন'],
                ['Handle a value that may be missing', 'মান না থাকলে কী হবে, সেটি সামলাতে পারেন'],
                ['Explain why you chose this path', 'কেন এই পথটি বেছেছেন, বলতে পারেন']],
            concepts: [
                    { name: ['Native', 'Native'], text: ['Kotlin with Jetpack Compose for Android, Swift with SwiftUI for iPhone. You get every new feature first.', 'Android-এর জন্য Kotlin আর Jetpack Compose, iPhone-এর জন্য Swift আর SwiftUI। নতুন সুবিধাগুলো এখানেই আগে আসে।'] },
                    { name: ['Cross-platform', 'Cross-platform'], text: ['Flutter (Dart) and React Native (JavaScript) build both apps from mostly one code base.', 'Flutter (Dart) আর React Native (JavaScript) দিয়ে প্রায় একই code থেকে দুই ধরনের ফোনের অ্যাপ বানানো যায়।'] },
                    { name: ['Null safety', 'Null safety'], text: ['Kotlin, Swift and Dart make you say when a value may be missing, so fewer apps crash.', 'কোনো মান না-ও থাকতে পারে। Kotlin, Swift আর Dart-এ তা পরিষ্কার করে লিখতে হয়, তাই অ্যাপ কম crash করে।'] },
                    { name: ['Emulator and real phone', 'Emulator আর আসল ফোন'], text: ['Use the emulator for many sizes and a real cheap phone for truth.', 'নানা মাপের screen দেখতে emulator চালান, আর সত্যিকারের অবস্থা বুঝতে কম দামের একটি ফোন ব্যবহার করুন।'] }],
                labs: ['read-safely'],
                practice: [{ key: 'compose', do: ['The Android route: do units 1 and 2.', 'Android-এর পথ: unit ১ আর ২ করুন।'] }, { key: 'koans', do: ['Solve the Introduction and Classes sets in your browser.', 'Introduction আর Classes-এর সমস্যাগুলো browser-এই করুন।'] }, { key: 'flutter', do: ['The Flutter route: build this first app.', 'Flutter-এর পথ: প্রথমে এই app-টি বানান।'] }, { key: 'flutterlearn', do: ['Then follow the learning pathway.', 'তারপর learning pathway ধরে একে একে এগোন।'] }, { key: 'rn', do: ['The React Native route, if you already know React.', 'React জানা থাকলে React Native-এর পথ নিতে পারেন।'] }, { key: 'swiftui', do: ['The iPhone route, if you have a Mac.', 'Mac থাকলে iPhone-এর পথ নিতে পারেন।'] }] },
            { id: 'ui', level: 1, title: ['Screens for every size and every hand', 'সব মাপের screen, সবার হাতের জন্য'],
                why: ['Your phone is one of thousands of models, and many people make the system text bigger.', 'আপনার ফোনের মতো আরও হাজার রকম ফোন আছে। আর অনেকেই ফোনের লেখা বড় করে রাখেন।'],
                plan: [
                { days: 4, text: ['Layouts, themes, lists, navigation. Rebuild five screens from apps you use, by eye.', 'Layout, theme, list আর navigation শিখুন। প্রতিদিন ব্যবহার করেন এমন অ্যাপ থেকে পাঁচটি screen দেখে দেখে বানান।'] },
                { days: 2, text: ['Do the lab. Test each screen on a small phone, a tablet, with text at 200% and in dark mode.', 'ল্যাবটি করুন। তারপর প্রতিটি screen ছোট ফোন, tablet, ২০০% লেখা আর dark mode-এ দেখুন।'] },
                { days: 3, text: ['Forms, keyboard, errors, animation, screen reader labels, English and Bangla text.', 'Form, keyboard, error, animation, screen reader-এর label, আর ইংরেজি ও বাংলা লেখা নিয়ে কাজ করুন।'] }],
            build: ['A five-screen expense app with fake data, in two languages, that passes an accessibility scanner.', 'পাঁচ screen-এর একটি খরচের অ্যাপ, নকল data দিয়ে। দুই ভাষায় চলে, আর accessibility scanner-এ পাস করে।'],
            done: [
                ['Build a screen from a picture in two hours', 'ছবি দেখে দুই ঘণ্টায় একটি screen বানাতে পারেন'],
                ['Keep every button easy to touch', 'প্রতিটি বোতাম এত বড় রাখেন, যাতে সহজে চাপা যায়'],
                ['Fix text that is cut at large sizes', 'লেখা বড় করলে কেটে যাচ্ছে, এমন সমস্যা ঠিক করতে পারেন']],
            concepts: [
                    { name: ['Declarative UI', 'Declarative UI'], text: ['You describe the screen for the current state. The framework changes what is different.', 'এই মুহূর্তের state-এ screen কেমন দেখাবে, আপনি শুধু তা-ই লেখেন। কী কী বদলাতে হবে, তা framework বের করে নেয়।'] },
                    { name: ['dp and sp', 'dp আর sp'], text: ['dp keeps the same physical size on every screen density. sp also follows the person’s text size setting.', 'সব ধরনের screen-এ dp প্রায় একই মাপ দেখায়। sp-ও তা-ই, তবে ব্যবহারকারী লেখা বড় করলে সেটিও বড় হয়।'] },
                    { name: ['Touch target', 'চাপ দেওয়ার জায়গা'], text: ['Android advises at least 48 by 48 dp. Apple’s guidance for iPhone is 44 by 44 points.', 'Android বলে অন্তত ৪৮ × ৪৮ dp রাখতে। iPhone-এর জন্য Apple বলে ৪৪ × ৪৪ point।'] },
                    { name: ['Safe area', 'Safe area'], text: ['Keep buttons away from the camera cut-out and the gesture bar.', 'Camera-র কাটা জায়গা আর নিচের gesture bar থেকে বোতাম দূরে রাখুন।'] }],
                labs: ['screen-fit'],
                practice: [{ key: 'composeadapt', do: ['Make one app fit phone, foldable and tablet.', 'একটি অ্যাপকে ফোন, foldable আর tablet, তিনটিতেই মানানসই করুন।'] }, { key: 'a11y', do: ['Fix a real app for a screen reader and for touch.', 'একটি অ্যাপ এমনভাবে ঠিক করুন, যাতে screen reader দিয়ে চলে আর বোতামে সহজে চাপা যায়।'] }, { key: 'hws', do: ['For SwiftUI, begin here and do one short lesson a day.', 'SwiftUI শিখতে এখান থেকে শুরু করুন, দিনে ছোট একটি lesson।'] }] },
            { id: 'lifecycle', level: 2, title: ['State and lifecycle', 'State আর lifecycle'],
                why: ['A call arrives, the phone rotates, the system closes your app to free memory. People expect their half-written text to be there.', 'কল আসে, ফোন ঘোরে, memory খালি করতে system অ্যাপ বন্ধ করে দেয়। তবু মানুষ চান, অর্ধেক লেখা যেন যেমন ছিল তেমনই থাকে।'],
                plan: [
                { days: 3, text: ['Log every lifecycle step: open, home button, call, rotation, killed by the system. Draw what you saw.', 'Lifecycle-এর প্রতিটি ধাপে log লিখুন: অ্যাপ খোলা, home বোতাম চাপা, কল আসা, ফোন ঘোরানো, system বন্ধ করে দেওয়া। যা দেখলেন, এঁকে ফেলুন।'] },
                { days: 4, text: ['Do the lab. Move state out of the screen, use one-way data flow, and write tests for it.', 'ল্যাবটি করুন। State screen-এর বাইরে নিয়ে যান, data যেন একদিকেই চলে, আর এর জন্য test লিখুন।'] }],
            build: ['A long form that survives rotation, a phone call and a killed process without losing a letter.', 'লম্বা একটি form। ফোন ঘোরালে, কল এলে বা system অ্যাপ বন্ধ করে দিলেও একটি অক্ষরও হারায় না।'],
            done: [
                ['Say what is lost at each lifecycle step', 'Lifecycle-এর কোন ধাপে কী হারিয়ে যায়, বলতে পারেন'],
                ['Release the camera at the right moment', 'ঠিক সময়ে camera ছেড়ে দিতে পারেন'],
                ['Test a screen without a phone', 'ফোন ছাড়াই একটি screen test করতে পারেন']],
            concepts: [
                    { name: ['Lifecycle callbacks', 'Lifecycle callback'], text: ['The system tells your screen when it is created, seen, in front, behind and gone.', 'Screen কখন তৈরি হলো, দেখা গেল, সামনে এল, পেছনে গেল বা শেষ হয়ে গেল, system তা জানিয়ে দেয়।'] },
                    { name: ['Where state lives', 'State কোথায় থাকে'], text: ['A ViewModel survives rotation. Saved state survives when the system closes the app. A database survives a restart.', 'ViewModel ফোন ঘোরালেও থাকে। Saved state থাকে system অ্যাপ বন্ধ করে দিলেও। আর database থাকে ফোন restart দিলেও।'] },
                    { name: ['Release what you use', 'যা নিয়েছেন, ছেড়ে দিন'], text: ['Stop the camera, location and timers when nobody sees the screen. It saves battery.', 'Screen-টি কেউ না দেখলে camera, location আর timer বন্ধ করে দিন। এতে battery বাঁচে।'] }],
                labs: ['screen-survives'],
                practice: [{ key: 'lifecycle', do: ['Add log lines and watch the callbacks on your own phone.', 'Log-এর লাইন যোগ করুন, আর নিজের ফোনে দেখুন কোন callback কখন চলে।'] }, { key: 'compose', do: ['Do unit 4, on ViewModel and navigation.', 'Unit ৪ করুন, এতে ViewModel আর navigation আছে।'] }] },
            { id: 'data-offline', level: 2, title: ['Data, network and offline', 'Data, network আর offline'],
                why: ['The signal disappears in lifts, buses and villages. A good app keeps working and catches up later.', 'Lift-এ, বাসে বা গ্রামে signal চলে যায়। ভালো অ্যাপ তখনও চলে, আর signal ফিরলে সব মিলিয়ে নেয়।'],
                plan: [
                { days: 3, text: ['Call an API with loading, empty, error and success. Add time-outs and cancel old requests.', 'API call করুন, আর loading, ফাঁকা, error ও সফল, চারটি অবস্থাই দেখান। Time-out দিন, আর পুরোনো request বাতিল করুন।'] },
                { days: 4, text: ['A local database with migrations. Show local data first, then refresh from the network.', 'ফোনের ভেতরে একটি database বানান, migration-সহ। আগে ফোনের data দেখান, তারপর network থেকে নতুনটি আনুন।'] },
                { days: 3, text: ['Do the queue lab. Sync in the background and settle conflicts. Use the app for a day in flight mode.', 'Queue-র ল্যাবটি করুন। Sync চলুক পেছনে পেছনে, আর conflict হলে মিটিয়ে নিন। এক দিন flight mode-এ রেখে অ্যাপটি ব্যবহার করুন।'] }],
            build: ['Your expense app with a real database and sync that loses nothing when the signal dies.', 'খরচের অ্যাপে এবার আসল database আর sync আছে। Signal চলে গেলেও কিছু হারায় না।'],
            done: [
                ['Open the app with no internet and work', 'Internet ছাড়াই অ্যাপ খুলে কাজ করা যায়'],
                ['Change the database without deleting user data', 'ব্যবহারকারীর data না মুছেই database বদলাতে পারেন'],
                ['Keep secrets out of the app package', 'অ্যাপের package-এর ভেতরে কোনো secret রাখেন না']],
            concepts: [
                    { name: ['Local first', 'আগে ফোনে'], text: ['Save on the phone, show it at once, then send it. The screen reads only from the local database.', 'আগে ফোনে জমা রাখুন, সঙ্গে সঙ্গে দেখিয়ে দিন, তারপর server-এ পাঠান। Screen শুধু ফোনের database থেকেই পড়বে।'] },
                    { name: ['Repository', 'Repository'], text: ['One class decides whether data comes from the network or the phone. Screens do not need to know.', 'Data network থেকে আসবে না ফোন থেকে, একটি class তা ঠিক করে। Screen-এর তা জানার দরকার নেই।'] },
                    { name: ['Retry with care', 'বুঝে আবার চেষ্টা করা'], text: ['Try again after a network error. Do not repeat a request that the server has refused.', 'Network-এর সমস্যা হলে আবার চেষ্টা করুন। কিন্তু server যা ফিরিয়ে দিয়েছে, তা বারবার পাঠাবেন না।'] },
                    { name: ['Secrets on a phone', 'ফোনে গোপন তথ্য'], text: ['Anyone can open an app package. Keep no secret key inside, and store login tokens in the system’s protected storage.', 'অ্যাপের package যে কেউ খুলে দেখতে পারেন। তাই ভেতরে গোপন key রাখবেন না। Login token রাখুন system-এর সুরক্ষিত storage-এ।'] }],
                labs: ['offline-queue'],
                practice: [{ key: 'composenet', do: ['Load a list from an API, with loading and error screens.', 'API থেকে একটি তালিকা আনুন, সঙ্গে loading আর error-এর screen রাখুন।'] }, { key: 'composeroom', do: ['Store data in a local database.', 'ফোনের database-এ data জমা রাখুন।'] }, { key: 'offline', do: ['Read about the source of truth and offline-first.', 'Source of truth আর offline-first-এর অংশ পড়ুন।'] }, { key: 'mas', do: ['Check what your app leaves on the phone.', 'আপনার অ্যাপ ফোনে কী কী রেখে যায়, দেখে নিন।'] }] },
            { id: 'permissions', level: 2, title: ['Permissions and trust', 'অনুমতি আর ভরসা'],
                why: ['A question at the wrong moment gets “Don’t allow”, and then the feature is lost.', 'ভুল সময়ে অনুমতি চাইলে উত্তর আসে “Don’t allow”। তখন সেই feature-টিও আর চলে না।'],
                plan: [
                { days: 2, text: ['Do the lab. List every permission your app wants and remove those with a smaller way.', 'ল্যাবটি করুন। তারপর আপনার অ্যাপ কী কী permission চায় লিখুন। Permission ছাড়াও কাজ চললে সেটি বাদ দিন।'] },
                { days: 3, text: ['Camera, location and notifications: ask in context, live with a no, explain the setting. Write a privacy page.', 'Camera, location আর notification: দরকারের মুহূর্তে চান। না বললে মেনে নিন, আর পরে setting থেকে কীভাবে চালু করা যায় বুঝিয়ে দিন। একটি privacy পেজও লিখুন।'] }],
            build: ['Photo receipts in your expense app that also work when the camera is refused.', 'খরচের অ্যাপে রসিদের ছবি যোগ করা যায়। Camera-র অনুমতি না দিলেও কাজ চলে।'],
            done: [
                ['Ask only when the person needs it', 'মানুষের দরকার হলে তবেই অনুমতি চান'],
                ['Keep the app useful after a no', 'না বললেও অ্যাপটি কাজে লাগে'],
                ['Say in plain words what data leaves the phone', 'কোন data ফোনের বাইরে যায়, সহজ ভাষায় বলতে পারেন']],
            concepts: [
                    { name: ['Ask in context', 'কাজের মুহূর্তে চান'], text: ['Ask when the person taps the feature, so the reason is clear.', 'কেউ যখন feature-টিতে চাপ দেন, তখনই অনুমতি চান। তাহলে কেন লাগছে, তা তিনি নিজেই বুঝতে পারেন।'] },
                    { name: ['Smaller ways', 'অনুমতি কম লাগে এমন উপায়'], text: ['The system photo picker gives your app only the chosen photos, with no permission for the whole gallery.', 'System-এর photo picker শুধু বেছে নেওয়া ছবিগুলোই দেয়। তাই পুরো gallery দেখার অনুমতি লাগে না।'] },
                    { name: ['Accept no', '“না” বললে মেনে নিন'], text: ['The app must still work without the permission, with less comfort.', 'অনুমতি না দিলেও অ্যাপ চলতে হবে, সুবিধা একটু কম হলেও।'] }],
                labs: ['permission-flow'],
                practice: [{ key: 'ask', do: ['Learn the steps, including what to do after a refusal.', 'ধাপগুলো শিখুন। কেউ না বললে কী করতে হয়, সেটিও আছে।'] }, { key: 'fewer', do: ['Find a way to do your feature without a permission.', 'অনুমতি না নিয়েই আপনার feature-টি করা যায় কি না, খুঁজে দেখুন।'] }] },
            { id: 'smooth', level: 3, title: ['Smooth and light', 'মসৃণ আর হালকা'],
                why: ['People forgive a plain screen. They delete one that stutters and eats battery.', 'Screen সাদামাটা হলে মানুষ মেনে নেন। কিন্তু অ্যাপ আটকে গেলে বা battery খেয়ে ফেললে মুছে ফেলেন।'],
                plan: [
                { days: 2, text: ['Do the lab. Profile your list on a cheap phone and find the three slowest things.', 'ল্যাবটি করুন। তারপর কম দামের একটি ফোনে তালিকাটি profile করুন, আর সবচেয়ে ধীর তিনটি জিনিস খুঁজে বের করুন।'] },
                { days: 4, text: ['Fix them: smaller pictures, less work on the main thread, fewer redraws, faster start. Measure battery and data use.', 'এবার ঠিক করুন: ছবি ছোট করুন, main thread-এ কাজ কমান, বারবার আঁকা কমান, আর অ্যাপ তাড়াতাড়ি চালু করুন। Battery আর data কত খরচ হয়, তা-ও মাপুন।'] }],
            build: ['A performance page: start time, slow frames, app size, before and after.', 'গতি নিয়ে একটি পেজ: চালু হতে কত সময় লাগে, কয়টি frame ধীর, অ্যাপ কত বড়। সব আগের আর পরের হিসাবসহ।'],
            done: [
                ['Read a profiler and name the cause', 'Profiler দেখে কেন ধীর, বলতে পারেন'],
                ['Scroll 1,000 items smoothly on a cheap phone', 'কম দামের ফোনেও ১,০০০টি জিনিসের তালিকা মসৃণভাবে scroll হয়'],
                ['Start the app in under two seconds', 'অ্যাপ দুই সেকেন্ডের কম সময়ে চালু হয়']],
            concepts: [
                    { name: ['Frame budget', 'একটি frame-এর সময়'], text: ['At 60 frames a second each frame has about 16.7 ms. At 120 it has about 8.3 ms.', 'সেকেন্ডে ৬০টি frame হলে প্রতিটির জন্য সময় থাকে প্রায় ১৬.৭ ms। ১২০টি হলে প্রায় ৮.৩ ms।'] },
                    { name: ['Main thread', 'Main thread'], text: ['It draws and answers taps. Files, network and big photos belong on a background thread.', 'Main thread screen আঁকে, আর কেউ চাপ দিলে সাড়া দেয়। File, network আর বড় ছবির কাজ দিন background thread-এ।'] },
                    { name: ['Lazy lists', 'Lazy list'], text: ['Build only the rows that are visible. Compose calls it LazyColumn, Flutter ListView.builder.', 'যেসব সারি দেখা যাচ্ছে, শুধু সেগুলোই বানান। Compose-এ এর জন্য আছে LazyColumn, Flutter-এ ListView.builder।'] }],
                labs: ['smooth-list'],
                practice: [{ key: 'perf', do: ['Find and fix the slow parts with the profiler.', 'Profiler দিয়ে ধীর অংশটি খুঁজে ঠিক করুন।'] }, { key: 'slow', do: ['Learn what Google Play counts as a slow frame.', 'Google Play কেমন frame-কে ধীর বলে, জেনে নিন।'] }] },
            { id: 'test-release', level: 3, title: ['Test, publish and look after it', 'Test, প্রকাশ আর দেখাশোনা'],
                why: ['You cannot take back an installed app. You find problems early, release slowly and watch.', 'মানুষ install করে ফেললে অ্যাপটি আর ফেরত আনা যায় না। তাই সমস্যা আগে খুঁজুন, অল্প অল্প করে ছাড়ুন, আর নজর রাখুন।'],
                plan: [
                { days: 3, text: ['Tests at three levels and one full user journey. Do the crash lab and set up crash reports without private data.', 'তিন ধরনের test লিখুন, আর শুরু থেকে শেষ পর্যন্ত একটি পুরো কাজের test লিখুন। Crash-এর ল্যাবটি করুন। Crash report চালু করুন, তবে তাতে যেন ব্যক্তিগত তথ্য না যায়।'] },
                { days: 3, text: ['Do the rollout lab. Signing, versions, store page, content rating, target API rules. Build in CI.', 'Rollout-এর ল্যাবটি করুন। Signing, version, store-এর পেজ, content rating আর target API-র নিয়ম শিখুন। Build করুন CI-তে।'] },
                { days: 5, text: ['Finish the final app. Give it to five classmates for a week, collect problems and publish version 2.', 'শেষ অ্যাপটি শেষ করুন। পাঁচজন সহপাঠীকে এক সপ্তাহ ব্যবহার করতে দিন, কী কী সমস্যা হলো শুনুন, তারপর version 2 দিন।'] },
                { days: 2, text: ['Interview practice: lifecycle, threads, offline design, and one live screen in 60 minutes.', 'Interview-এর অনুশীলন: lifecycle, thread, offline design, আর ৬০ মিনিটে সামনে বসে একটি screen বানানো।'] }],
            build: ['The full project as a signed test release with a store page draft and a list of fixed crashes.', 'Sign করা একটি test release হিসেবে পুরো project। সঙ্গে store-এর পেজের খসড়া আর ঠিক করা crash-এর তালিকা।'],
            done: [
                ['Go from a stack trace to the line and the cause', 'Stack trace দেখে কোন লাইনে আর কেন সমস্যা, বের করতে পারেন'],
                ['Stop a bad release before everyone has it', 'খারাপ release সবার কাছে যাওয়ার আগেই থামাতে পারেন'],
                ['Keep the signing key safe', 'Signing key নিরাপদে রাখেন']],
            concepts: [
                    { name: ['Stack trace', 'Stack trace'], text: ['The list of calls at the moment of a crash. Look for the first line that is your own code.', 'Crash-এর মুহূর্তে কোন function কাকে call করেছিল, তার তালিকা। এর মধ্যে নিজের code-এর প্রথম লাইনটি খুঁজুন।'] },
                    { name: ['Signing', 'Signing'], text: ['Your key proves that an update comes from you. Keep a backup and never put it in Git.', 'এই key দিয়ে প্রমাণ হয় update-টি আপনিই দিয়েছেন। Backup রাখুন, আর কখনো Git-এ দেবেন না।'] },
                    { name: ['Staged rollout', 'Staged rollout'], text: ['Give the new version to a small share first. Stop if crashes rise.', 'নতুন version আগে অল্প কয়েকজনকে দিন। Crash বাড়লে থামিয়ে দিন।'] },
                    { name: ['Store rules', 'Store-এর নিয়ম'], text: ['Both stores ask what data you collect and check your app. New personal accounts on Google Play must also run a closed test first.', 'আপনি কী কী data নেন, দুটি store-ই তা জানতে চায়, আর অ্যাপটি যাচাই করে দেখে। Google Play-তে নতুন personal account হলে আগে closed test-ও করতে হয়।'] }],
                labs: ['read-crash', 'rollout-brake'],
                practice: [{ key: 'testers', do: ['Read this before you plan a launch date.', 'প্রকাশের তারিখ ঠিক করার আগে এটি পড়ে নিন।'] }, { key: 'play', do: ['You need this account only when you publish on Android.', 'Android-এ অ্যাপ প্রকাশ করতে গেলে তবেই এই account লাগবে।'] }, { key: 'appleprog', do: ['The same for the App Store.', 'App Store-এর বেলাতেও একই কথা।'] }, { key: 'meta', do: ['A paid certificate route. The free Google course already covers the core of Android.', 'টাকা দিয়ে certificate নেওয়ার পথ। Android-এর মূল বিষয়গুলো Google-এর ফ্রি course-এই আছে।'] }] }
        ],
        project: ['Build a class notes or expense app that works fully without internet and syncs when the signal returns. Test it on a cheap phone, with text at 200%, in dark mode and after a rotation. Give it to five classmates for a week, collect crashes and complaints, and publish version 2.', 'ক্লাসের নোট বা খরচের হিসাব রাখার এমন একটি অ্যাপ বানান, যা internet ছাড়াই পুরো চলে, আর signal ফিরলে sync হয়। কম দামের ফোনে, ২০০% লেখায়, dark mode-এ আর ফোন ঘুরিয়ে দেখুন। পাঁচজন সহপাঠীকে এক সপ্তাহ ব্যবহার করতে দিন। তারপর crash আর অভিযোগগুলো দেখে ঠিক করুন, আর version 2 প্রকাশ করুন।'],
        questions: [
            { q: ['Native or cross-platform: how do you choose?', 'Native বানাবেন, নাকি cross-platform? কীভাবে ঠিক করবেন?'], a: ['I look at the team, the time and the features. One small team with ordinary screens can use Flutter or React Native. Heavy use of the camera, sensors or new system features, or a single platform, points to native.', 'Team, সময় আর feature দেখে ঠিক করি। Team ছোট আর screen সাধারণ হলে Flutter বা React Native নিই। Camera, sensor বা system-এর নতুন feature বেশি লাগলে, কিংবা শুধু এক ধরনের ফোনের জন্য হলে native নিই।'] },
            { q: ['What happens to a screen when an Android phone is rotated?', 'Android ফোন ঘোরালে screen-এর কী হয়?'], a: ['By default the activity is destroyed and created again with the new size. Data in a ViewModel stays. Plain variables in the activity are lost, so typed text must be saved.', 'সাধারণত activity-টি বন্ধ হয়ে নতুন মাপে আবার তৈরি হয়। ViewModel-এর data থেকে যায়। কিন্তু activity-র সাধারণ variable হারিয়ে যায়, তাই যা লেখা হয়েছে তা জমা রাখতে হয়।'] },
            { q: ['Your list stutters while scrolling. What do you check?', 'তালিকা scroll করলে আটকে যায়। কী কী দেখবেন?'], a: ['I record it with the profiler and look at the main thread. Usual causes are full-size photos decoded there, a list that builds every row, and database or file work during the scroll.', 'Profiler দিয়ে record করে main thread দেখি। সাধারণত তিনটি কারণ থাকে: সেখানে বড় ছবি decode করা হচ্ছে, সব সারি একবারে বানানো হচ্ছে, বা scroll-এর সময় database বা file-এর কাজ চলছে।'] },
            { q: ['How would you let people add notes without internet?', 'Internet না থাকলেও যেন নোট যোগ করা যায়, তার জন্য কী করবেন?'], a: ['Save to the local database first with an id made on the phone, mark it as waiting, and show it. A background job sends waiting items in order, keeps them after a network error, and the server uses the id to ignore a repeat.', 'ফোনেই একটি id বানিয়ে নোটটি আগে ফোনের database-এ রাখি, waiting লিখে দিই, আর দেখিয়ে দিই। পরে background job একে একে পাঠায়, network না থাকলে রেখে দেয়। একই id আবার এলে server বুঝে যায় এটি আগেই পেয়েছে, তাই বাদ দেয়।'] },
            { q: ['The person refused the location permission. What now?', 'ব্যবহারকারী location-এর অনুমতি দেননি। এখন কী করবেন?'], a: ['The app keeps working. I let them type or choose an area, explain in one line what the permission would add, and do not ask again and again.', 'অ্যাপ চলতে থাকবে। তাঁকে এলাকার নাম লিখতে বা বেছে নিতে দিই। অনুমতি দিলে বাড়তি কী পাবেন, এক লাইনে বলি। বারবার চাই না।'] }
        ],
        labs: [
        { id: 'screen-fit', type: 'studio', minutes: 12, title: ['One list, three screens', 'একটি তালিকা, তিনটি screen'],
                goal: ['A practice fish-market app was designed on one phone. Make the same list work on a small phone, a normal phone and a tablet, even for someone who needs very large text.', 'মাছের বাজারের একটি অনুশীলনী অ্যাপ শুধু একটি ফোন দেখে বানানো হয়েছে। একই তালিকা ছোট ফোন, সাধারণ ফোন আর tablet-এ ঠিক করুন। যাঁর খুব বড় লেখা লাগে, তাঁর জন্যও যেন চলে।'],
                learn: ['Do not fix the width of a card or the height of a row. Say the smallest useful width, let the screen decide the number of columns, and let rows grow with the text.', 'Card কত চওড়া বা সারি কত উঁচু, তা বেঁধে দেবেন না। শুধু বলুন অন্তত কতটুকু চওড়া হলে কাজ চলে। কয়টি column হবে তা screen ঠিক করুক, আর লেখা বাড়লে সারিও বাড়ুক।'],
                controls: [
                    { id: 'layout', label: ['Card width', 'Card কত চওড়া'], type: 'select', value: 'fixed', options: [{ id: 'fixed', text: ['Always 360 dp', 'সব সময় ৩৬০ dp'] }, { id: 'adaptive', text: ['As many columns as fit', 'যত column আঁটে ততগুলো'] }] },
                    { id: 'min', label: ['Smallest card width for a column', 'এক column-এ card অন্তত কতটা চওড়া'], type: 'range', min: 120, max: 420, step: 20, value: 140, unit: ['dp', 'dp'] },
                    { id: 'row', label: ['Row height', 'সারি কত উঁচু'], type: 'select', value: 'fixed', options: [{ id: 'fixed', text: ['Always 72 dp', 'সব সময় ৭২ dp'] }, { id: 'grow', text: ['Grows with the text', 'লেখা বাড়লে সারিও বাড়ে'] }] },
                    { id: 'touch', label: ['Size of the + button', '+ বোতাম কত বড়'], type: 'range', min: 20, max: 64, step: 4, value: 24, unit: ['dp', 'dp'] },
                    { id: 'font', label: ['The person’s text size setting', 'ব্যবহারকারী কত বড় লেখা চান'], type: 'range', min: 100, max: 200, step: 10, value: 100, unit: ['%', '%'] },
                    { id: 'inset', label: ['Keep the Pay button above the gesture bar', 'Pay বোতামটি gesture bar-এর ওপরে রাখুন'], type: 'check', value: false }],
                view(v, pick) {
                    const items = [['Rui', 'রুই', 320, '#4f8fb8'], ['Hilsa', 'ইলিশ', 900, '#7a9e4e'], ['Koi', 'কই', 450, '#c98a3a'], ['Magur', 'মাগুর', 600, '#8a6fb0'], ['Pabda', 'পাবদা', 550, '#b8616b'], ['Tengra', 'টেংরা', 480, '#4a9b8e'], ['Boal', 'বোয়াল', 700, '#6d7f8b'], ['Katla', 'কাতলা', 380, '#a77b52'], ['Shing', 'শিং', 650, '#5676a8']], bn = pick(['e', 'b']) === 'b', n = x => bn ? x.toLocaleString('bn-BD') : String(x);
                    const draw = (d, x0, y0, s) => {
                        const m = fit(v, d), top = 44, bar = 56, parts = [];
                        items.slice(0, 9).forEach((item, i) => {
                            const x = m.pad + (i % m.cols) * (m.card + m.gap), y = top + Math.floor(i / m.cols) * (m.height + 10); if (y > d.h - 20) return;
                            const f = v.font / 100, mid = y + m.height / 2, tx = x + 70, id = `c-${d.id}-${i}`;
                            parts.push(`<clipPath id="${id}"><rect x="${tx}" y="${y}" width="${Math.max(0, m.space + 10).toFixed(1)}" height="${m.height.toFixed(1)}"/></clipPath><rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${m.card.toFixed(1)}" height="${m.height.toFixed(1)}" rx="10" fill="#fff" stroke="#c5d2cd"/><rect x="${(x + 12).toFixed(1)}" y="${(mid - 24).toFixed(1)}" width="48" height="48" rx="8" fill="${item[3]}"/><g clip-path="url(#${id})"><text x="${tx.toFixed(1)}" y="${(mid - 3 * f).toFixed(1)}" font-size="${(19 * f).toFixed(1)}" font-weight="700" fill="#17332b">${pick([item[0], item[1]])}</text><text x="${tx.toFixed(1)}" y="${(mid + 17 * f).toFixed(1)}" font-size="${(16 * f).toFixed(1)}" fill="#3e5a51">${pick(['Tk ', '৳ '])}${n(item[2])}</text></g><rect x="${(x + m.card - 12 - v.touch).toFixed(1)}" y="${(mid - v.touch / 2).toFixed(1)}" width="${v.touch}" height="${v.touch}" rx="${Math.min(12, v.touch / 3).toFixed(1)}" fill="${v.touch >= 48 ? '#0b6b57' : '#c0452f'}"/><text x="${(x + m.card - 12 - v.touch / 2).toFixed(1)}" y="${(mid + 7).toFixed(1)}" text-anchor="middle" font-size="20" fill="#fff">+</text>`);
                        });
                        const pay = d.h - bar - (v.inset ? 24 : 0), id = 's-' + d.id;
                        return `<g transform="translate(${x0} ${y0})"><text x="0" y="-7" font-size="13" fill="var(--ink)">${pick(d.name)}, ${n(d.w)} dp ${m.inside && m.tall && m.words ? '✓' : '✗'}</text><clipPath id="${id}"><rect width="${(d.w * s).toFixed(1)}" height="${(d.h * s).toFixed(1)}" rx="12"/></clipPath><g clip-path="url(#${id})"><g transform="scale(${s})"><rect width="${d.w}" height="${d.h}" fill="#eef4f1"/><text x="16" y="30" font-size="19" font-weight="700" fill="#17332b">${pick(['Fish today', 'আজকের মাছ'])}</text>${parts.join('')}<rect y="${pay - 10}" width="${d.w}" height="${d.h - pay + 10}" fill="#dfe9e5"/><rect x="16" y="${pay}" width="${d.w - 32}" height="48" rx="12" fill="#0b6b57"/><text x="${d.w / 2}" y="${pay + 31}" text-anchor="middle" font-size="19" font-weight="700" fill="#fff">${pick(['Pay', 'টাকা দিন'])}</text><rect x="${d.w / 2 - 60}" y="${d.h - 14}" width="120" height="6" rx="3" fill="${v.inset ? '#17332b' : '#ff6b4a'}"/></g></g><rect width="${(d.w * s).toFixed(1)}" height="${(d.h * s).toFixed(1)}" rx="12" fill="none" stroke="var(--ink)" stroke-width="2"/></g>`;
                    };
                    const [a, b, c] = DEVICES, y2 = 24 + 420 * 0.6 + 32;
                    return `<svg viewBox="0 0 460 ${y2 + 330 * 0.54 + 6}" width="100%" role="img" aria-label="${pick(['The app on three screens', 'তিন screen-এ অ্যাপটি'])}">${draw(a, 2, 24, 0.6)}${draw(b, 208, 24, 0.6)}${draw(c, 2, y2, 0.54)}</svg><p style="font-size:13px;color:var(--ink-soft)">${pick(['A drawing, not a real phone. Red shows a button that is too small or a gesture bar that is covered.', 'এটি আঁকা ছবি, আসল ফোন নয়। লাল মানে বোতাম খুব ছোট, বা বোতামটি gesture bar-এর নিচে পড়ে গেছে।'])}</p>`;
                },
                tasks: [
                    { text: ['Nothing is cut off at the edge of the small phone', 'ছোট ফোনের কিনারায় যেন কিছু কেটে না যায়'], hint: ['A card of 360 dp cannot fit in 320 dp. Let the screen decide.', '৩২০ dp-এর screen-এ ৩৬০ dp-এর card আঁটে না। কয়টি column হবে, screen-কে ঠিক করতে দিন।'], check: v => fit(v, DEVICES[0]).inside },
                    { text: ['The tablet uses its space: two or more columns, with all words visible', 'Tablet-এর জায়গা কাজে লাগান: অন্তত দুটি column, আর সব লেখা যেন দেখা যায়'], hint: ['If the cards become too narrow, raise the smallest width.', 'Card খুব সরু হয়ে গেলে অন্তত কতটা চওড়া হবে, সেই সংখ্যাটি বাড়ান।'], check: v => { const m = fit(v, DEVICES[2]); return m.cols >= 2 && m.words; } },
                    { text: ['The + button is at least 48 dp', '+ বোতাম অন্তত ৪৮ dp করুন'], hint: ['It turns green when it is large enough.', 'যথেষ্ট বড় হলে বোতামটি সবুজ হয়ে যাবে।'], check: v => v.touch >= 48 },
                    { text: ['Set the text to 200%. Every name and price is still complete on all three screens', 'লেখা ২০০% করুন। তিনটি screen-এই যেন প্রতিটি নাম আর দাম পুরো দেখা যায়'], hint: ['Two things can cut the text: a row that does not grow, and a card that is too narrow.', 'লেখা কেটে যায় দুই কারণে: সারি লেখার সঙ্গে না বাড়লে, আর card খুব সরু হলে।'], check: v => v.font === 200 && DEVICES.every(d => { const m = fit(v, d); return m.inside && m.tall && m.words; }) },
                    { text: ['A swipe up does not press Pay by mistake', 'নিচ থেকে swipe করলে যেন ভুল করে Pay-তে চাপ না পড়ে'], hint: ['The gesture bar needs its own space.', 'Gesture bar-এর জন্য আলাদা জায়গা রাখতে হয়।'], check: v => v.inset }],
                solution: { layout: 'adaptive', min: 300, row: 'grow', touch: 48, font: 200, inset: true },
                after: ['In Compose this is GridCells.Adaptive, in Flutter a max-extent grid, in SwiftUI an adaptive GridItem. Open your own app with 200% text today.', 'Compose-এ এর নাম GridCells.Adaptive, Flutter-এ max-extent grid, আর SwiftUI-তে adaptive GridItem। আজই লেখা ২০০% করে নিজের অ্যাপটি খুলে দেখুন।'] },
        { id: 'offline-queue', type: 'code', minutes: 20, title: ['Send it when the signal returns', 'Signal ফিরলে পাঠান'], fn: 'syncQueue',
                goal: ['A practice class notes app keeps changes in a queue while the phone is offline. The bus leaves the tunnel and the signal returns. Decide what to send, what to keep and what to give up.', 'ক্লাসের নোটের একটি অনুশীলনী অ্যাপ ফোন offline থাকলে বদলগুলো queue-তে রেখে দেয়। বাস সুড়ঙ্গ থেকে বের হলো, signal ফিরল। এখন কোনটি পাঠাবেন, কোনটি রাখবেন আর কোনটি ছেড়ে দেবেন, ঠিক করুন।'],
                learn: ['Sort the answers by one question: could the same request succeed later? No network or a 5xx: yes, so stop and wait. A 4xx: no, so set it aside and go on.', 'প্রতিটি উত্তর দেখে একটাই প্রশ্ন করুন: একই request পরে পাঠালে কি কাজ হতে পারে? Network নেই বা 5xx এলে হ্যাঁ, তাই থামুন আর অপেক্ষা করুন। 4xx এলে না, তাই সেটি আলাদা রেখে পরেরটিতে যান।'],
                starter: `// queue:   [{ id: 'n1', op: 'add' }, { id: 'n1', op: 'delete' }, ...]  oldest first
// answers: what the pretend server says for each id, for example { n1: 200, n2: 0 }
//   200 saved     409 the server already has this change (an earlier try did arrive)
//   422 refused   0 no network     500 server trouble
// Return { sent: [...], refused: [...], waiting: [...] }, lists of ids.
//   - a note that was added and deleted while offline is never sent and appears nowhere
//   - 200 and 409 both count as sent
//   - after 0 or 500, stop: this item and everything after it stays in waiting
function syncQueue(queue, answers) {
  const sent = [], refused = [], waiting = [];
  for (const item of queue) {
    if (answers[item.id] === 200) sent.push(item.id);
    else waiting.push(item.id);
  }
  return { sent, refused, waiting };
}`,
                solution: `function syncQueue(queue, answers) {
  const sent = [], refused = [], waiting = [];
  const has = (id, op) => queue.some(item => item.id === id && item.op === op);
  const work = queue.filter(item => !(has(item.id, 'add') && has(item.id, 'delete')));
  let stopped = false;
  for (const { id } of work) {
    const answer = stopped ? 0 : answers[id];
    if (answer === 200 || answer === 409) sent.push(id);
    else if (answer === 422) refused.push(id);
    else { stopped = true; waiting.push(id); }
  }
  return { sent, refused, waiting };
}`,
                tests: [
                    { label: ['Everything goes when the network is good', 'Network ভালো থাকলে সবগুলো যায়'], args: [[{ id: 'n1', op: 'add' }, { id: 'n2', op: 'add' }], { n1: 200, n2: 200 }], want: { sent: ['n1', 'n2'], refused: [], waiting: [] } },
                    { label: ['When the signal drops, the rest waits in order', 'Signal চলে গেলে বাকিগুলো একই ক্রমে অপেক্ষা করে'], args: [[{ id: 'n1', op: 'add' }, { id: 'n2', op: 'add' }, { id: 'n3', op: 'add' }], { n1: 200, n2: 0, n3: 200 }], want: { sent: ['n1'], refused: [], waiting: ['n2', 'n3'] } },
                    { label: ['One bad item does not block the queue for ever', 'একটি ভুল item-এর জন্য পুরো queue আটকে থাকে না'], args: [[{ id: 'n1', op: 'add' }, { id: 'n2', op: 'add' }], { n1: 422, n2: 200 }], want: { sent: ['n2'], refused: ['n1'], waiting: [] } },
                    { label: ['409 means an earlier try had arrived', '409 মানে আগেরবারই এটি পৌঁছে গিয়েছিল'], args: [[{ id: 'n1', op: 'add' }, { id: 'n2', op: 'delete' }], { n1: 409, n2: 200 }], want: { sent: ['n1', 'n2'], refused: [], waiting: [] } },
                    { label: ['Added and deleted offline: nothing to send', 'Offline-এ যোগ করে আবার মুছে ফেললে পাঠানোর কিছু থাকে না'], args: [[{ id: 'n1', op: 'add' }, { id: 'n2', op: 'add' }, { id: 'n1', op: 'delete' }], { n1: 200, n2: 200 }], want: { sent: ['n2'], refused: [], waiting: [] } },
                    { label: ['Server trouble is treated like no network', 'Server-এর সমস্যা হলে network না থাকার মতোই ধরুন'], args: [[{ id: 'n1', op: 'delete' }, { id: 'n2', op: 'add' }], { n1: 500, n2: 200 }], want: { sent: [], refused: [], waiting: ['n1', 'n2'] } }],
                after: ['The person must see all three groups: sent, waiting and refused. On Android, WorkManager runs such a job when the network is back, even if the app was closed.', 'তিনটি দলই ব্যবহারকারীকে দেখান: কোনটি গেছে, কোনটি অপেক্ষায়, আর কোনটি ফেরত এসেছে। Android-এ network ফিরলে WorkManager এই কাজটি চালিয়ে দেয়, অ্যাপ বন্ধ থাকলেও।'] },
        { id: 'smooth-list', type: 'studio', minutes: 10, title: ['Hit every frame', 'প্রতিটি frame সময়মতো আনুন'],
                goal: ['A practice photo list stutters when people scroll. Each bar is the work the phone does for one frame. Get every bar under the line. The costs are made-up, steady numbers for learning.', 'ছবির একটি অনুশীলনী তালিকা scroll করলে আটকে যায়। একটি frame বানাতে ফোনের যত কাজ লাগে, একটি bar তা-ই দেখায়। সব bar দাগের নিচে আনুন। সংখ্যাগুলো শেখার জন্য বানানো, আর সব সময় একই থাকে।'],
                learn: ['The main thread has 1000 ÷ frames-per-second milliseconds for each frame. Work above that line means a late frame, and the eye sees a stutter.', 'প্রতিটি frame-এর জন্য main thread পায় ১০০০ ÷ (সেকেন্ডে frame) millisecond। কাজ সেই দাগ পার হলে frame দেরিতে আসে, আর চোখে আটকানো ধরা পড়ে।'],
                controls: [
                    { id: 'hz', label: ['Screen speed', 'Screen-এর গতি'], type: 'select', value: '60', options: [{ id: '60', text: ['60 frames a second', 'সেকেন্ডে ৬০টি frame'] }, { id: '90', text: ['90 frames a second', 'সেকেন্ডে ৯০টি frame'] }, { id: '120', text: ['120 frames a second', 'সেকেন্ডে ১২০টি frame'] }] },
                    { id: 'list', label: ['Rows to build', 'কোন সারিগুলো বানাবে'], type: 'select', value: 'all', options: [{ id: 'all', text: ['All 300 rows at the start', 'শুরুতেই ৩০০টি সারি'] }, { id: 'lazy', text: ['Only the visible rows', 'শুধু যেগুলো দেখা যাচ্ছে'] }] },
                    { id: 'photo', label: ['Photo size after loading', 'আনার পর ছবি কত বড়'], type: 'range', min: 100, max: 3000, step: 50, value: 2400, unit: ['px', 'px'] },
                    { id: 'where', label: ['Where photos are decoded', 'ছবি কোথায় decode হয়'], type: 'select', value: 'main', options: [{ id: 'main', text: ['On the main thread', 'Main thread-এ'] }, { id: 'back', text: ['In the background', 'Background-এ'] }] },
                    { id: 'save', label: ['Where the scroll position is saved', 'Scroll কত দূর গেছে, তা কোথায় জমা হয়'], type: 'select', value: 'main', options: [{ id: 'main', text: ['To a file, on the main thread', 'Main thread-এ, একটি file-এ'] }, { id: 'back', text: ['To a file, in the background', 'Background-এ, একটি file-এ'] }] }],
                view(v, pick) {
                    const list = frames(v), limit = budget(v), W = 460, H = 230, base = 190, top = Math.max(limit * 2, 34), y = ms => base - Math.min(ms, top) / top * 160, bn = pick(['e', 'b']) === 'b', n = (x, d = 0) => bn ? x.toLocaleString('bn-BD', { minimumFractionDigits: d, maximumFractionDigits: d }) : x.toFixed(d), bad = late(v), mem = v.photo * v.photo * 4 / 1048576;
                    const bars = list.map((ms, i) => { const x = 44 + i * 29, h = base - y(ms), over = ms > limit; return `<rect x="${x}" y="${y(ms).toFixed(1)}" width="20" height="${h.toFixed(1)}" rx="3" fill="${over ? '#c0452f' : 'var(--accent)'}"/>${ms > top ? `<text x="${x + 10}" y="${(y(ms) - 6).toFixed(1)}" font-size="12" text-anchor="middle" fill="var(--ink)">${n(ms)}↑</text>` : ''}<text x="${x + 10}" y="${base + 16}" font-size="12" text-anchor="middle" fill="var(--ink)">${over ? '✗' : '✓'}</text>`; }).join('');
                    const px = 168, blur = Math.max(0, (px - v.photo) / 40);
                    return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${pick(['Work per frame', 'প্রতিটি frame-এর কাজ'])}"><line x1="36" x2="${W}" y1="${base}" y2="${base}" stroke="var(--line)"/>${bars}<line x1="36" x2="${W}" y1="${y(limit).toFixed(1)}" y2="${y(limit).toFixed(1)}" stroke="var(--ink)" stroke-width="2" stroke-dasharray="6 4"/><text x="0" y="${(y(limit) + 4).toFixed(1)}" font-size="12" fill="var(--ink)">${n(limit, 1)}</text><text x="0" y="16" font-size="12" fill="var(--ink)">ms</text><text x="44" y="${base + 34}" font-size="12" fill="var(--ink)">${pick(['frame 1', 'frame ১'])}</text><text x="${W - 4}" y="${base + 34}" font-size="12" text-anchor="end" fill="var(--ink)">${pick(['frame 14', 'frame ১৪'])}</text></svg><div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap"><svg viewBox="0 0 56 56" style="width:84px;border-radius:12px;flex:none"><g style="filter:blur(${blur.toFixed(2)}px)"><rect width="56" height="56" fill="#8fc7e0"/><circle cx="28" cy="22" r="10" fill="#8a5a3c"/><path d="M8 56c2-16 10-22 20-22s18 6 20 22z" fill="#0b6b57"/><circle cx="24" cy="21" r="1.4" fill="#fff"/><circle cx="32" cy="21" r="1.4" fill="#fff"/></g></svg><p style="margin:0"><b>${n(bad)} ${pick(['late frames out of 14', 'টি frame দেরিতে এসেছে, ১৪টির মধ্যে'])}</b><br>${pick(['One photo in memory', 'Memory-তে একটি ছবি কত জায়গা নেয়'])}: ${n(mem, 1)} MB<br>${pick(['The photo is shown at 56 dp, which is 168 px on a 3x screen.', 'ছবিটি দেখানো হয় ৫৬ dp-এ, মানে 3x screen-এ ১৬৮ px।'])}</p></div>`;
                },
                tasks: [
                    { text: ['The first frame no longer builds the whole list', 'প্রথম frame-এ যেন আর পুরো তালিকা বানানো না হয়'], hint: ['Look at the tallest bar. What is done only once, at the start?', 'সবচেয়ে উঁচু bar-টি দেখুন। কোন কাজটি শুধু শুরুতে একবার হয়?'], check: v => frames(v)[0] <= budget(v) },
                    { text: ['No late frame while scrolling at any speed you choose', 'আপনি যে গতি বেছেছেন, তাতে scroll করলে যেন একটি frame-ও দেরি না করে'], hint: ['Two kinds of work still repeat: every third and every fourth frame. Neither belongs on the main thread.', 'দুটি কাজ বারবার আসে: একটি প্রতি তৃতীয় frame-এ, আরেকটি প্রতি চতুর্থ frame-এ। কোনোটিই main thread-এ থাকা উচিত নয়।'], check: v => late(v) === 0 },
                    { text: ['The photos stay sharp but small: 168 to 400 px', 'ছবি পরিষ্কার থাকুক, কিন্তু ছোট হোক: ১৬৮ থেকে ৪০০ px'], hint: ['Watch the memory number fall. Below 168 px the face gets blurry.', 'Memory-র সংখ্যাটি কীভাবে কমে, দেখুন। ১৬৮ px-এর নিচে গেলে মুখটি ঝাপসা হয়ে যায়।'], check: v => v.photo >= 168 && v.photo <= 400 },
                    { text: ['It also holds at 120 frames a second', 'সেকেন্ডে ১২০টি frame হলেও যেন ঠিক থাকে'], hint: ['Change the screen speed. The line drops to 8.3 ms.', 'Screen-এর গতি বদলে দেখুন। দাগটি নেমে আসবে ৮.৩ ms-এ।'], check: v => v.hz === '120' && late(v) === 0 }],
                solution: { hz: '120', list: 'lazy', photo: 200, where: 'back', save: 'back' },
                after: ['Moving the photo work away fixes the stutter, and the smaller size saves memory, so the system closes your app less often. Always measure a release build on a real phone.', 'ছবির কাজ main thread থেকে সরালে আটকানো কমে। আর ছবি ছোট করলে memory বাঁচে, তাই system আপনার অ্যাপ কম বন্ধ করে। মাপার সময় সব সময় release build নিন, আর আসল ফোনে চালান।'] },
        { id: 'read-crash', type: 'terminal', minutes: 12, title: ['Stop a bad release', 'খারাপ release থামিয়ে দিন'],
                goal: ['A practice clinic app, version 2.4.0, went to a tenth of its users this morning. Complaints arrive. Read the crash, find the cause and stop the rollout. The phone and the store are pretend.', 'একটি অনুশীলনী ক্লিনিকের অ্যাপের version 2.4.0 আজ সকালে দশ ভাগের এক ভাগ ব্যবহারকারী পেয়েছেন। এখন অভিযোগ আসছে। Crash-এর লেখা পড়ুন, কারণ খুঁজুন, আর rollout থামান। ফোন আর store দুটিই কাল্পনিক।'],
                learn: ['In a stack trace, skip the lines of the system and stop at the first line from your own package. Commands here: adb logcat -d prints the phone’s log, rollout status and rollout halt talk to the store.', 'Stack trace-এ system-এর লাইনগুলো বাদ দিন, আর নিজের package-এর প্রথম লাইনে থামুন। এখানকার command: adb logcat -d ফোনের log দেখায়, আর rollout status ও rollout halt দিয়ে store-এ কাজ হয়।'],
                state: { halted: false },
                files: {
                    'crashes.csv': 'time,version,android,phone_model\n09:10,2.4.0,14,Model A\n09:12,2.4.0,11,Model B\n09:31,2.3.9,13,Model C\n09:40,2.4.0,13,Model A\n09:44,2.4.0,14,Model D\n10:02,2.4.0,12,Model B\n10:05,2.4.0,14,Model E\n10:20,2.4.0,11,Model F\n',
                    'src/ProfileScreen.kt': 'package example.clinic\n\n@Composable\nfun ProfileScreen(user: User) {\n    Column {\n        Text(user.name)\n        val last = user.phone!!.takeLast(4)\n        Text("Phone ending in " + last)\n    }\n}\n',
                    'api/user_ok.json': '{ "name": "Rima", "phone": "01700000000" }\n',
                    'api/user_crash.json': '{ "name": "Karim", "phone": null }\n'
                },
                commands: {
                    adb(args) { if (args[0] === 'devices') return 'List of devices attached\npractice-phone  device'; if (args[0] === 'logcat') return '10:20:01 I ActivityManager: Start example.clinic/.MainActivity\n10:20:03 I ClinicApp: profile loaded\n10:20:03 E AndroidRuntime: FATAL EXCEPTION: main\n10:20:03 E AndroidRuntime: java.lang.NullPointerException\n10:20:03 E AndroidRuntime:     at androidx.compose.runtime.Composer.start(Composer.kt:812)\n10:20:03 E AndroidRuntime:     at example.clinic.ProfileScreenKt.ProfileScreen(ProfileScreen.kt:7)\n10:20:03 E AndroidRuntime:     at example.clinic.MainActivity.onCreate(MainActivity.kt:21)\n10:20:03 I ActivityManager: Process example.clinic has died\n10:20:05 I WifiService: scan finished'; return 'Use: adb devices   or   adb logcat -d'; },
                    rollout(args, ctx) { if (args[0] === 'halt') { ctx.state.halted = true; return 'Rollout of 2.4.0 halted at 10%. New installs get 2.3.9.\nPeople who already have 2.4.0 keep it until you publish a fixed version.'; } if (args[0] === 'status') return ctx.state.halted ? '2.4.0: halted at 10%' : '2.4.0: rolling out, 10% now, 50% tomorrow'; return 'Use: rollout status   or   rollout halt'; }
                },
                tasks: [
                    { text: ['Print the phone’s log, but only the lines of the crash (AndroidRuntime)', 'ফোনের log থেকে শুধু crash-এর লাইনগুলো (AndroidRuntime) দেখান'], hint: ['Join two commands: adb logcat -d | grep AndroidRuntime', 'দুটি command জুড়ে দিন: adb logcat -d | grep AndroidRuntime'], check: c => /FATAL/.test(c.out) && c.out.split('\n').every(l => /AndroidRuntime/.test(l)) },
                    { text: ['Submit the first place in our own code (example.clinic), such as File.kt:12', 'আমাদের নিজের code-এ (example.clinic) crash প্রথম কোথায় দেখা যায়? সেটি submit করুন, যেমন File.kt:12'], hint: ['androidx is not ours. Read the next line, then: submit File.kt:NUMBER', 'androidx আমাদের code নয়। তার পরের লাইনটি পড়ুন, তারপর লিখুন: submit File.kt:সংখ্যা'], check: c => c.answer === 'ProfileScreen.kt:7' },
                    { text: ['Count the crashes for each app version', 'কোন version-এ কয়টি crash হয়েছে, গুনুন'], hint: ['cut -d, -f2 crashes.csv | sort | uniq -c', 'cut -d, -f2 crashes.csv | sort | uniq -c'], check: c => /\b7 2\.4\.0/.test(c.out) && /\b1 2\.3\.9/.test(c.out) },
                    { text: ['Compare the two answers in api/ with line 7. Submit the field that is null', 'api/-এর দুটি উত্তর ৭ নম্বর লাইনের সঙ্গে মিলিয়ে দেখুন। কোন field-টি null? নামটি submit করুন'], hint: ['cat api/*.json and cat src/ProfileScreen.kt. In Kotlin, !! means “crash if this is missing”.', 'cat api/*.json আর cat src/ProfileScreen.kt লিখে দেখুন। Kotlin-এ !! মানে “না থাকলে crash করো”।'], check: c => c.answer === 'phone' },
                    { text: ['Stop the rollout before tomorrow’s 50%, and confirm it', 'কাল এটি ৫০% মানুষের কাছে যাবে। তার আগেই rollout থামান, আর থেমেছে কি না দেখে নিন'], hint: ['rollout halt, then rollout status', 'আগে rollout halt, তারপর rollout status'], check: c => c.state.halted && /status/.test(c.cmd) && /halted/.test(c.out) }],
                solution: ['adb logcat -d | grep AndroidRuntime', 'submit ProfileScreen.kt:7', 'cut -d, -f2 crashes.csv | sort | uniq -c', 'cat src/ProfileScreen.kt', 'cat api/*.json', 'submit phone', 'rollout status', 'rollout halt', 'rollout status'],
                after: ['The fix is small: user.phone?.takeLast(4) ?: "not given". Add a test with a missing phone, publish 2.4.1, and let it grow slowly. Halting does not repair phones that already updated.', 'সমাধানটি ছোট: user.phone?.takeLast(4) ?: "not given"। Phone নেই এমন একজনের জন্য একটি test যোগ করুন, 2.4.1 প্রকাশ করুন, আর ধীরে ধীরে বাড়ান। Halt করলেও যাঁদের ফোনে update হয়ে গেছে, তাঁদেরটা ঠিক হয় না।'] },
        { id: 'read-safely', type: 'code', minutes: 25, title: ['Survive bad data without a crash', 'Data খারাপ হলেও যেন crash না হয়'],
 goal: ['A made-up bus app gets answers from an old server: missing names, text in place of numbers, empty lists. Turn each answer into clean rows.', 'একটি কাল্পনিক বাসের অ্যাপ পুরোনো server থেকে উত্তর পায়। কোথাও নাম নেই, কোথাও সংখ্যার জায়গায় লেখা, কোথাও তালিকা ফাঁকা। প্রতিটি উত্তর থেকে পরিষ্কার সারি বানান।'],
 learn: ['Null safety means asking “what if it is not there?” before you use a value. Decide for each field: use a default, or drop the row. The free operators ?. and ?? do most of the work.', 'Null safety মানে কোনো মান ব্যবহারের আগে ভাবা, “এটি না থাকলে কী হবে?” প্রতিটি field-এর জন্য ঠিক করুন: একটি default মান দেবেন, নাকি সারিটিই বাদ দেবেন। বেশির ভাগ কাজ ?. আর ?? দিয়েই হয়ে যায়।'],
 after: ['Kotlin, Swift and Dart make the compiler ask this question for you. The network never promises anything, so check at the edge of your app.', 'Kotlin, Swift আর Dart-এ compiler নিজেই এই প্রশ্নটি করে। Network থেকে কী আসবে তার কোনো ঠিক নেই, তাই data অ্যাপে ঢোকার জায়গাতেই যাচাই করুন।'],
 fn: 'clean', starter: `// answer: { buses: [{ id, name, seats: { free }, minutes }] } but anything may be missing or null
// Keep a bus only if id is a text that is not empty.
// name: the text without spaces at the ends, or 'Unknown bus' if it is missing or empty
// free: whole number >= 0, also from text like '12'; otherwise 0
// late: true when minutes is a number above 10, otherwise false
// Return a list of { id, name, free, late }. Never crash.
function clean(answer) {
  return answer.buses.map(b => ({ id: b.id, name: b.name.trim(), free: b.seats.free, late: b.minutes > 10 }));
}`,
 solution: `function clean(answer) {
  const list = Array.isArray(answer?.buses) ? answer.buses : [];
  return list.filter(b => typeof b?.id === 'string' && b.id !== '').map(b => {
    const free = typeof b.seats?.free === 'string' && b.seats.free.trim() !== '' ? Number(b.seats.free) : b.seats?.free;
    return {
      id: b.id,
      name: (typeof b.name === 'string' && b.name.trim()) || 'Unknown bus',
      free: Number.isInteger(free) && free >= 0 ? free : 0,
      late: typeof b.minutes === 'number' && b.minutes > 10
    };
  });
}`,
 tests: [
 { args: [{ buses: [{ id: 'b1', name: ' Mirpur Link ', seats: { free: 4 }, minutes: 12 }] }], want: [{ id: 'b1', name: 'Mirpur Link', free: 4, late: true }], label: ['A good answer', 'সব ঠিক আছে এমন উত্তর'] },
 { args: [{ buses: [{ id: 'b2', seats: null }, { id: 'b3', name: '', seats: { free: '12' }, minutes: 10 }] }], want: [{ id: 'b2', name: 'Unknown bus', free: 0, late: false }, { id: 'b3', name: 'Unknown bus', free: 12, late: false }], label: ['Missing name, no seats, number as text', 'নাম নেই, আসন নেই, সংখ্যা এসেছে লেখা হয়ে'] },
 { args: [{ buses: [{ name: 'No id' }, null, { id: '' }, { id: 'b4', name: 'Uttara', seats: { free: -3 }, minutes: '20' }] }], want: [{ id: 'b4', name: 'Uttara', free: 0, late: false }], label: ['Rows without an id are dropped', 'id না থাকলে সারিটি বাদ'] },
 { args: [null], want: [], label: ['The server sent nothing at all', 'Server কিছুই পাঠায়নি'] },
 { args: [{ buses: 'error' }], want: [], label: ['An error text where a list should be', 'তালিকার জায়গায় error-এর লেখা'] }] },
        { id: 'screen-survives', type: 'code', minutes: 45, title: ['Make a form survive a phone call', 'কল এলেও যেন form-এর লেখা থাকে'],
 goal: ['In a made-up clinic app, patients lose a half-filled form when the phone rings or turns. Write what the screen does at each lifecycle event.', 'একটি কাল্পনিক ক্লিনিকের অ্যাপে কল এলে বা ফোন ঘোরালে অর্ধেক পূরণ করা form হারিয়ে যায়। Lifecycle-এর প্রতিটি event-এ screen কী করবে, লিখুন।'],
 learn: ['Rotation rebuilds the screen but the app keeps running, so memory outside the screen survives. When the system kills the app, only what was saved survives. When the user leaves on purpose, start fresh next time. The camera may be held only while the screen is in front.', 'ফোন ঘোরালে screen আবার তৈরি হয়, কিন্তু অ্যাপ চলতে থাকে। তাই screen-এর বাইরে memory-তে যা আছে, তা থেকে যায়। System অ্যাপ বন্ধ করে দিলে শুধু save করা অংশ থাকে। ব্যবহারকারী নিজে বের হয়ে গেলে পরেরবার সব নতুন করে শুরু হয়। আর camera শুধু তখনই ধরে রাখা যাবে, যখন screen সামনে আছে।'],
 after: ['In Android this is ViewModel plus saved state; other toolkits have the same two levels. Test it with “Don’t keep activities” in the developer options.', 'Android-এ এগুলোর নাম ViewModel আর saved state। অন্য toolkit-এও এমন দুটি জিনিস আছে। Developer options-এর “Don’t keep activities” চালু করে পরীক্ষা করুন।'],
 fn: 'run', starter: `// events: 'open', 'type:TEXT' (adds text), 'photo' (turns the camera on), 'rotate',
//         'hide' (another app comes in front), 'show', 'kill' (system ends the hidden app), 'leave' (user closes it)
// Rules:
//  hide: turn the camera off and save the text.  show: camera stays off until 'photo'
//  rotate: text stays, camera stays on or off as it was, but it is released and taken again
//  kill: memory is lost.  The next 'open' restores the saved text.
//  leave: camera off, text and saved text are cleared
// Return { text, camera: true|false, taken: times the camera was taken, released: times it was released }
function run(events) {
  let text = '', camera = false, taken = 0, released = 0;
  return { text, camera, taken, released };
}`,
 solution: `function run(events) {
  let text = '', saved = '', camera = false, taken = 0, released = 0;
  const off = () => { if (camera) { camera = false; released += 1; } };
  const on = () => { if (!camera) { camera = true; taken += 1; } };
  for (const e of events) {
    if (e.startsWith('type:')) text += e.slice(5);
    if (e === 'photo') on();
    if (e === 'rotate' && camera) { off(); on(); }
    if (e === 'hide') { off(); saved = text; }
    if (e === 'kill') text = '';
    if (e === 'open') text = saved;
    if (e === 'leave') { off(); text = ''; saved = ''; }
  }
  return { text, camera, taken, released };
}`,
 tests: [
 { args: [['open', 'type:Rima', 'rotate', 'type: 24']], want: { text: 'Rima 24', camera: false, taken: 0, released: 0 }, label: ['Turning the phone keeps the text', 'ফোন ঘোরালেও লেখা থাকে'] },
 { args: [['open', 'photo', 'rotate', 'photo']], want: { text: '', camera: true, taken: 2, released: 1 }, label: ['The camera is given back and taken again', 'Camera ছেড়ে দিয়ে আবার নেওয়া হয়'] },
 { args: [['open', 'type:fever', 'photo', 'hide', 'show']], want: { text: 'fever', camera: false, taken: 1, released: 1 }, label: ['A phone call: other apps may need the camera', 'কল এলে অন্য অ্যাপের camera লাগতে পারে'] },
 { args: [['open', 'type:fever', 'hide', 'kill', 'open', 'type: 3 days']], want: { text: 'fever 3 days', camera: false, taken: 0, released: 0 }, label: ['The system killed the app, the patient did not notice', 'System অ্যাপ বন্ধ করে দিয়েছে, রোগী টেরই পাননি'] },
 { args: [['open', 'type:secret', 'hide', 'show', 'photo', 'leave', 'open']], want: { text: '', camera: false, taken: 1, released: 1 }, label: ['The next person must not see old data', 'পরের মানুষটি যেন আগের data না দেখেন'] }] },
        { id: 'permission-flow', type: 'code', minutes: 35, title: ['Ask well, accept no', 'ঠিকভাবে চান, আর না বললে মেনে নিন'],
 goal: ['A made-up receipt app asked for the camera on its first screen and many people refused for ever. Write a better decision for the moment someone taps “Add photo”.', 'রসিদ রাখার একটি কাল্পনিক অ্যাপ প্রথম screen-এই camera চেয়েছিল। অনেকে তাই সারা জীবনের জন্য না করে দিয়েছেন। কেউ “ছবি যোগ” চাপলে কী করা উচিত, লিখুন।'],
 learn: ['Ask at the moment of use. After one no, explain the reason before asking again. After a second no the system stops showing the question, so offer the setting and always a way without the permission.', 'যখন লাগবে, তখনই চান। একবার না বললে আবার চাওয়ার আগে কেন লাগবে বুঝিয়ে বলুন। দ্বিতীয়বার না বললে system আর প্রশ্নই দেখায় না। তখন setting থেকে কীভাবে চালু করা যায় দেখান, আর permission ছাড়া আরেকটি উপায় দিন।'],
 after: ['For photos the system photo picker needs no permission at all. The best permission is the one you never ask for.', 'ছবির জন্য system-এর photo picker ব্যবহার করলে কোনো permission-ই লাগে না। যে permission চাইতেই হয় না, সেটিই সবচেয়ে ভালো।'],
 fn: 'taps', starter: `// phone: { camera: true|false }     does the phone have a camera at all
// story: list of things the user does, in order:
//   'tap'                      taps "Add photo"
//   'yes' or 'no'              answers the question that is open (ask or explain)
//   'grant' or 'remove'        changes it in the phone settings
// For every 'tap' return one of:
//   'picker'     no camera on this phone: let them choose a picture
//   'camera'     permission is there
//   'ask'        never refused before
//   'explain'    refused once: explain, then the system asks again
//   'settings'   refused twice: show the settings path and the picker
// A 'yes' gives the permission and forgets old refusals. 'remove' takes it away and counts as one refusal
// if there is none yet. An answer without an open question changes nothing.
function taps(phone, story) {
  return story.filter(s => s === 'tap').map(() => 'ask');
}`,
 solution: `function taps(phone, story) {
  let allowed = false, refused = 0, open = false;
  const out = [];
  for (const s of story) {
    if (s === 'tap') {
      const show = !phone.camera ? 'picker' : allowed ? 'camera' : ['ask', 'explain'][refused] || 'settings';
      open = show === 'ask' || show === 'explain';
      out.push(show);
    }
    if (s === 'yes' && open) { allowed = true; refused = 0; open = false; }
    if (s === 'no' && open) { refused += 1; open = false; }
    if (s === 'grant') { allowed = true; refused = 0; }
    if (s === 'remove') { allowed = false; refused = Math.max(1, refused); }
  }
  return out;
}`,
 tests: [
 { args: [{ camera: true }, ['tap', 'yes', 'tap']], want: ['ask', 'camera'], label: ['Asked in context, a yes', 'দরকারের মুহূর্তে চাওয়া হলো, উত্তর হ্যাঁ'] },
 { args: [{ camera: true }, ['tap', 'no', 'tap', 'no', 'tap', 'tap']], want: ['ask', 'explain', 'settings', 'settings'], label: ['Two refusals: stop asking', 'দুবার না বলেছেন: আর চাইবেন না'] },
 { args: [{ camera: false }, ['tap', 'yes', 'tap']], want: ['picker', 'picker'], label: ['A tablet without a camera', 'Tablet-এ camera নেই'] },
 { args: [{ camera: true }, ['tap', 'no', 'no', 'tap', 'yes', 'remove', 'tap']], want: ['ask', 'explain', 'explain'], label: ['A stray answer is ignored; a removed right counts as one no', 'বাড়তি উত্তর বাদ যায়, আর দেওয়া অনুমতি ফিরিয়ে নিলে একবার না ধরা হয়'] },
 { args: [{ camera: true }, ['tap', 'no', 'tap', 'no', 'tap', 'grant', 'tap']], want: ['ask', 'explain', 'settings', 'camera'], label: ['Turned on in the settings', 'Setting থেকে চালু করেছেন'] }] },
        { id: 'rollout-brake', type: 'code', minutes: 40, title: ['Stop a bad release at 5 percent', '৫ শতাংশ মানুষের কাছে থাকতেই খারাপ release থামান'],
 goal: ['A made-up app releases to 1%, 5%, 20% and then everybody. Decide after each day: go on, wait or stop.', 'একটি কাল্পনিক অ্যাপ আগে ১%, তারপর ৫%, তারপর ২০%, শেষে সবার কাছে যায়। প্রতিদিন শেষে ঠিক করুন: এগোবেন, অপেক্ষা করবেন, নাকি থামবেন।'],
 learn: ['Compare the new version with the old one on the same day, because a bad day hits both. With few sessions the number jumps by luck, so wait until there are enough. A halt must stay a halt until a new version is built.', 'নতুন version-কে একই দিনের পুরোনো version-এর সঙ্গে মেলান। কারণ দিনটাই খারাপ হলে দুটিতেই crash বাড়ে। Session কম হলে সংখ্যা এমনিতেই ওঠানামা করে, তাই যথেষ্ট না হওয়া পর্যন্ত অপেক্ষা করুন। একবার থামালে নতুন version না আসা পর্যন্ত থামাই থাকবে।'],
 after: ['You cannot call an app back from a phone, so slow starts are the only brake. Turning a feature off from the server is faster still.', 'মানুষের ফোন থেকে অ্যাপ ফিরিয়ে আনা যায় না। তাই অল্প অল্প করে ছাড়াই একমাত্র brake। আরও তাড়াতাড়ি থামাতে চাইলে server থেকে feature-টি বন্ধ করার ব্যবস্থা রাখুন।'],
 fn: 'rollout', starter: `// days: [{ neu: { sessions, crashes }, old: { sessions, crashes } }]   steps: [1, 5, 20, 100]
// Start at steps[0]. After each day:
//  fewer than 500 new sessions              -> 'wait'
//  new crash rate > 2 * old rate and more than 0.5% of sessions -> 'halt', and every later day is 'halt'
//  new crash rate > 1.2 * old rate          -> 'wait'
//  otherwise                                -> 'go': move to the next step (stay at 100 when there)
// Return { log: ['wait' | 'go' | 'halt', ...], share: percent at the end }
function rollout(days, steps) {
  return { log: days.map(() => 'go'), share: 100 };
}`,
 solution: `function rollout(days, steps) {
  const log = [];
  let at = 0, halted = false;
  for (const { neu, old } of days) {
    const a = neu.crashes / neu.sessions, b = old.crashes / old.sessions;
    if (halted) { log.push('halt'); continue; }
    if (neu.sessions < 500) log.push('wait');
    else if (a > 2 * b && a > 0.005) { halted = true; log.push('halt'); }
    else if (a > 1.2 * b) log.push('wait');
    else { at = Math.min(at + 1, steps.length - 1); log.push('go'); }
  }
  return { log, share: steps[at] };
}`,
 tests: [
 { args: [[{ neu: { sessions: 1000, crashes: 5 }, old: { sessions: 90000, crashes: 450 } }, { neu: { sessions: 5000, crashes: 20 }, old: { sessions: 90000, crashes: 450 } }], [1, 5, 20, 100]], want: { log: ['go', 'go'], share: 20 }, label: ['As good as before: go on', 'আগের মতোই ভালো: এগোন'] },
 { args: [[{ neu: { sessions: 100, crashes: 4 }, old: { sessions: 90000, crashes: 450 } }], [1, 5, 20, 100]], want: { log: ['wait'], share: 1 }, label: ['Four crashes in 100 sessions could be luck', '১০০ session-এ চারটি crash এমনিতেও হতে পারে'] },
 { args: [[{ neu: { sessions: 1000, crashes: 5 }, old: { sessions: 1000, crashes: 5 } }, { neu: { sessions: 5000, crashes: 150 }, old: { sessions: 90000, crashes: 450 } }, { neu: { sessions: 5000, crashes: 0 }, old: { sessions: 90000, crashes: 450 } }], [1, 5, 20, 100]], want: { log: ['go', 'halt', 'halt'], share: 5 }, label: ['Halted at 5%, and a quiet day does not restart it', '৫%-এ থামানো হয়েছে, পরে দিন ভালো গেলেও আবার শুরু হয় না'] },
 { args: [[{ neu: { sessions: 2000, crashes: 60 }, old: { sessions: 90000, crashes: 2600 } }], [1, 5, 20, 100]], want: { log: ['go'], share: 5 }, label: ['A bad day for both versions is not the fault of the new one', 'দুটিরই খারাপ দিন, দোষ নতুনটির নয়'] },
 { args: [[{ neu: { sessions: 10000, crashes: 30 }, old: { sessions: 90000, crashes: 90 } }], [1, 5, 20, 100]], want: { log: ['wait'], share: 1 }, label: ['Three times worse but very rare: look first', 'তিন গুণ খারাপ, কিন্তু সংখ্যাটি খুব ছোট: আগে খুঁজে দেখুন'] }] }
    ]
    });
}
