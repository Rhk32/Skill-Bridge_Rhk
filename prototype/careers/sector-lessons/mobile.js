// Lessons of the mobile sector. Format: careers/sector-lessons.js.
SectorLessons.add('mobile', {
    'choose-path': [
        { id: 'native-or-cross', title: ['Native or cross-platform?', 'Native, না cross-platform?'], min: 15,
            idea: [['Native means one app for each system: Kotlin with Jetpack Compose for Android, Swift with SwiftUI for iPhone. New features arrive there first. Cross-platform means mostly one code for both: Flutter uses Dart, React Native uses JavaScript.', 'Native মানে প্রতিটি সিস্টেমের জন্য আলাদা অ্যাপ। Android-এ লাগে Kotlin আর Jetpack Compose, iPhone-এ Swift আর SwiftUI। নতুন সুবিধাগুলো আগে সেখানেই আসে। Cross-platform মানে দুটির জন্য প্রায় একই কোড। Flutter-এ লিখতে হয় Dart, আর React Native-এ JavaScript।'],
                ['Look at what you have. A Windows laptop can build Android apps, but an iPhone app needs a Mac in the end. Do you know React? Then React Native is close. Choose one and stay for six months. The ideas, such as state and lifecycle, are the same everywhere.', 'আগে দেখুন আপনার কাছে কী আছে। Windows ল্যাপটপে Android অ্যাপ বানানো যায়, কিন্তু iPhone-এর অ্যাপ বানাতে শেষ পর্যন্ত একটি Mac লাগবেই। React জানা থাকলে React Native আপনার জন্য সহজ হবে। একটি বেছে নিয়ে অন্তত ছয় মাস লেগে থাকুন। State বা lifecycle-এর মতো মূল ধারণাগুলো সবখানেই এক।']],
            example: { code: `You have                         A sensible first choice
Windows laptop, Android phone    Kotlin + Compose
Mac and iPhone                   Swift + SwiftUI
React experience                 React Native
Two apps, a team of two          Flutter or React Native`, note: ['This is our advice, not a rule. Look at the job adverts near you too.', 'এগুলো আমাদের পরামর্শ, কোনো নিয়ম নয়। আপনার এলাকার চাকরির বিজ্ঞাপনে কী চাওয়া হয়, সেটিও দেখে নিন।'] },
            mistakes: [['Learning three frameworks in three months.', 'তিন মাসে তিনটি framework ধরতে যাওয়া।'], ['Thinking cross-platform means no work for each system. Permissions and stores stay different.', 'Cross-platform হলে প্রতিটি সিস্টেমের জন্য আলাদা কিছুই করতে হয় না, এমন ভাবা। Permission আর store-এর কাজ আলাদাই থাকে।']],
            task: ['Choose your path and write three reasons. Then install the tools and run the sample app today.', 'আপনি কোন পথে যাবেন ঠিক করুন, আর তার তিনটি কারণ লিখুন। তারপর টুলগুলো ইনস্টল করে আজই নমুনা অ্যাপটি চালিয়ে দেখুন।'], link: 'compose',
            quiz: [{ q: ['Which tools build a native Android app?', 'Native Android অ্যাপ কী দিয়ে হয়?'], right: 'Kotlin + Jetpack Compose', wrong: ['Swift + SwiftUI', 'Dart + Flutter'], why: ['Swift is for Apple, Flutter is cross-platform.', 'Swift মূলত Apple-এর জন্য, আর Flutter দুই দিকেই চলে।'] },
                { q: ['What do you need in the end for an iPhone app?', 'iPhone অ্যাপের জন্য শেষে কী লাগে?'], right: ['A Mac, your own or in the cloud', 'Mac, নিজের বা ক্লাউডের'], wrong: [['An Android phone', 'Android ফোন'], ['A web server', 'Web server']], why: ['Apple\'s build tools run on macOS.', 'Apple-এর build টুল macOS-এ চলে।'] }] },
        { id: 'kotlin-basics', title: ['The language in one hour', 'এক ঘণ্টায় ভাষাটা'], min: 30,
            idea: [['Kotlin reads almost like a sentence. val is a name that stays, var one that changes. A function says what goes in and what comes out. A data class holds the facts of one thing, and you get printing, comparing and copying free.', 'Kotlin পড়তে প্রায় সাধারণ বাক্যের মতো লাগে। val দিয়ে রাখা মান আর বদলায় না, var দিয়ে রাখা মান বদলানো যায়। একটি function বলে দেয় কী ঢুকবে আর কী বের হবে। আর data class একটি জিনিসের সব তথ্য একসঙ্গে রাখে। তাতে print করা, তুলনা করা আর কপি করার সুবিধা এমনিতেই পাওয়া যায়।'],
                ['when is a stronger if: it checks each case and can give back a value. Lists have map and filter, as in JavaScript. Swift and Dart look different, but have the same tools: let and var, struct or class, switch, map.', 'when হলো আরও শক্তিশালী একটি if। এটি একে একে প্রতিটি শর্ত দেখে, আর চাইলে একটি মানও ফেরত দিতে পারে। তালিকায় map আর filter আছে, ঠিক JavaScript-এর মতো। Swift আর Dart দেখতে আলাদা হলেও হাতিয়ারগুলো একই: let আর var, struct বা class, switch, map।']],
            example: { code: `data class Trip(val to: String, val fare: Int, val seats: Int)

fun label(trip: Trip): String = when {
    trip.seats == 0 -> "Full"
    trip.seats < 5  -> "Only \${trip.seats} left"
    else            -> "\${trip.fare} taka"
}
val cheap = trips.filter { it.fare < 500 }.map { it.to }`, note: ['when gives back a text here, so you need no extra variable.', 'এখানে when নিজেই লেখাটি ফেরত দিচ্ছে, তাই আলাদা কোনো variable লাগছে না।'] },
            mistakes: [['Using var everywhere. Start with val.', 'সব জায়গায় var লেখা। শুরু করুন val দিয়ে, দরকার হলে তবেই var করুন।'], ['Copying code from a video without typing it yourself.', 'নিজে না লিখে ভিডিও থেকে কোড কপি করা।']],
            task: ['Do ten Kotlin Koans, or the same exercises in your language. Then write label() for a cinema seat.', 'Kotlin Koans থেকে দশটি অনুশীলন করুন, অথবা আপনার ভাষায় এমন কিছু থাকলে সেটি। তারপর সিনেমার সিটের জন্য label() লিখুন।'], link: 'koans',
            quiz: [{ q: ['Which one cannot get a new value later?', 'কোনটিতে পরে নতুন মান বসে না?'], right: 'val', wrong: ['var', 'when'], why: ['val is set once.', 'val একবারই বসে।'] },
                { q: ['Trip("Sylhet", 700, 3): what does label give?', 'Trip("Sylhet", 700, 3) দিলে label কোন লেখাটি দেয়?'], right: 'Only 3 left', wrong: ['700 taka', 'Full'], why: ['The first true case wins.', 'প্রথম যে শর্ত মেলে সেটিই নেয়।'] }] },
        { id: 'null-safety', title: ['Null safety: the value that may be missing', 'Null safety: যে মান না-ও থাকতে পারে'], min: 20,
            idea: [['Many crashes come from using something that is not there. Kotlin, Swift and Dart make you say it: String always has a text, String? may be null. The compiler does not let you use a String? before you have thought about null.', 'অনেক অ্যাপ ক্র্যাশ করে এমন কিছু ব্যবহার করতে গিয়ে, যা আসলে নেই। Kotlin, Swift আর Dart তাই আগেই কথাটি বলিয়ে নেয়: String মানে লেখা থাকবেই, আর String? মানে null-ও হতে পারে। null হলে কী হবে তা না ভাবা পর্যন্ত compiler আপনাকে String? ব্যবহারই করতে দেয় না।'],
                ['Three tools are enough. ?. goes on only if there is a value. ?: gives a replacement. if (x != null) opens a safe part. !! says "trust me", and if you are wrong, the app closes.', 'তিনটি হাতিয়ারেই কাজ চলে যায়। ?. শুধু মান থাকলে তবেই সামনে এগোয়। ?: মান না থাকলে তার বদলে কী হবে, তা দেয়। আর if (x != null) লিখলে তার ভেতরে নিশ্চিন্তে ব্যবহার করা যায়। !! মানে “আমার ওপর ভরসা রাখো”, আর আপনার ভুল হলে অ্যাপটি বন্ধ হয়ে যায়।']],
            example: { code: `val nickname: String? = user.nickname

Text(nickname?.trim()?.ifEmpty { null } ?: "Guest")

nickname!!.length   // crash when there is no nickname`, note: ['An empty name and a missing name both become Guest.', 'নাম খালি থাকলেও Guest হয়, আবার নাম একেবারে না থাকলেও Guest হয়।'] },
            mistakes: [['Adding !! until the red line is gone.', 'লাল দাগ না যাওয়া পর্যন্ত !! বসানো।'], ['Showing "null" to people on the screen.', 'স্ক্রিনে মানুষকে “null” দেখানো।']],
            task: ['Take a JSON answer with a missing field. Write the class for it and decide for every field: required or not?', 'এমন একটি JSON উত্তর নিন, যেখানে একটি ঘর নেই। তার জন্য class লিখুন, আর প্রতিটি ঘর নিয়ে ভাবুন: এটি থাকতেই হবে, নাকি না থাকলেও চলবে?'], link: 'koans',
            quiz: [{ q: ['val city: String? = null. What is city ?: "Dhaka"?', 'val city: String? = null হলে city ?: "Dhaka"-এর মান কত?'], right: '"Dhaka"', wrong: ['null', ['A crash', 'অ্যাপ বন্ধ']], why: ['?: gives the replacement when there is null.', 'null হলে ?: বদলি মানটি দেয়।'] },
                { q: ['What is the danger of !!?', '!!-এর বিপদ কী?'], right: ['The app closes when the value is missing', 'মান না থাকলে অ্যাপ বন্ধ হয়'], wrong: [['It is slow', 'এটি ধীর'], ['It changes the value', 'মান বদলে দেয়']], why: ['You turned the protection off.', 'আপনি সুরক্ষাটা বন্ধ করে দিয়েছেন।'] }] },
        { id: 'emulator-phone', title: ['Emulator, real phone and Logcat', 'Emulator, আসল ফোন ও Logcat'], min: 20,
            idea: [['The emulator is good for trying sizes, languages and system versions quickly. But it runs on your fast computer. A real cheap phone shows the truth about speed, battery, camera and your own thumb.', 'Emulator দিয়ে নানা মাপের স্ক্রিন, ভাষা আর সিস্টেমের ভার্সন তাড়াতাড়ি পরীক্ষা করা যায়। কিন্তু সেটি চলে আপনার দ্রুত কম্পিউটারে। গতি, ব্যাটারি, ক্যামেরা আর আঙুল দিয়ে চাপতে কেমন লাগে, এসবের আসল ছবি পাওয়া যায় সত্যিকারের একটি সস্তা ফোনে।'],
                ['To use your phone, open the developer options, turn on USB debugging and connect it. When something goes wrong, Logcat shows what the phone says. Filter by your app and look for the red lines marked E.', 'নিজের ফোনে চালাতে হলে developer options খুলে USB debugging চালু করুন, তারপর ফোনটি তার দিয়ে লাগান। কিছু ভুল হলে ফোন কী বলছে, তা Logcat-এ দেখা যায়। নিজের অ্যাপের নাম দিয়ে ছেঁকে নিন, আর E লেখা লাল লাইনগুলো খুঁজুন।']],
            example: { code: `Log.d("Ticket", "seats loaded: \${seats.size}")

Logcat filter:  package:mine level:error
E  FATAL EXCEPTION: main
   java.lang.NumberFormatException: For input string: ""
   at com.example.ticket.FareKt.fare(Fare.kt:14)`, note: ['The last line names your file and the line: Fare.kt, 14.', 'শেষ লাইনেই আছে আপনার নিজের ফাইল আর লাইনের নম্বর: Fare.kt-এর ১৪ নম্বর লাইন।'] },
            mistakes: [['Testing only on one emulator with perfect internet.', 'শুধু একটি emulator-এ আর শুধু ভালো ইন্টারনেট দিয়ে পরীক্ষা করা।'], ['Leaving logs with phone numbers or tokens in the released app.', 'সবার জন্য ছাড়া অ্যাপের লগে ফোন নম্বর বা টোকেন রেখে দেওয়া।']],
            task: ['Run the same app on an emulator and on the slowest phone in your home. Write down three differences.', 'একই অ্যাপ একবার emulator-এ, আরেকবার বাড়ির সবচেয়ে ধীর ফোনটিতে চালান। কোন তিনটি তফাত চোখে পড়ল, লিখুন।'], link: 'compose',
            quiz: [{ q: ['Where do you see why the app closed?', 'অ্যাপ কেন বন্ধ হলো, কোথায় দেখবেন?'], right: 'Logcat', wrong: ['Gradle', ['The app icon', 'অ্যাপের আইকন']], why: ['It holds the error and the stack trace.', 'সেখানে এরর আর stack trace থাকে।'] },
                { q: ['What can only a real phone show you well?', 'কোনটি আসল ফোনেই ভালো বোঝা যায়?'], right: ['Real speed and battery use', 'আসল গতি আর ব্যাটারি খরচ'], wrong: [['A different language', 'অন্য ভাষা'], ['A larger screen', 'বড় স্ক্রিন']], why: ['The emulator borrows the power of your computer.', 'Emulator চলে আপনার কম্পিউটারের শক্তিতে, তাই ফোনের ধীরগতি সেখানে বোঝা যায় না।'] }] }
    ],
    ui: [
        { id: 'declarative-ui', title: ['Describe the screen, do not push it around', 'স্ক্রিনের বর্ণনা দিন, নিজে ঠেলবেন না'], min: 25,
            idea: [['In Compose, SwiftUI, Flutter and React Native you write a function: for this state the screen looks like this. When the state changes, the framework runs the function again and changes only what is different.', 'Compose, SwiftUI, Flutter আর React Native-এ আপনি একটি function লেখেন, যা বলে: state এমন হলে স্ক্রিন দেখতে এমন হবে। State বদলালে framework ওই function আবার চালায়, আর স্ক্রিনের শুধু যেটুকু আলাদা, সেটুকুই বদলায়।'],
                ['So the function must be calm: no network calls, no changes to other things, because it can run many times. Let state come down as input and let events go up as functions. Then every part can be shown in a preview.', 'তাই এই function-কে শান্ত থাকতে হয়। এর ভেতরে নেটওয়ার্কের কাজ বা বাইরের কিছু বদলানো চলবে না, কারণ এটি বহুবার চলতে পারে। State ওপর থেকে ইনপুট হয়ে নামুক, আর কিছু ঘটলে সেই খবর function দিয়ে ওপরে যাক। তাহলে প্রতিটি অংশ preview-তে আলাদা করে দেখা যায়।']],
            example: { code: `@Composable
fun SeatPicker(count: Int, onChange: (Int) -> Unit) {
    Row {
        Button(onClick = { onChange(count - 1) }, enabled = count > 1) { Text("-") }
        Text("$count seats")
        Button(onClick = { onChange(count + 1) }) { Text("+") }
    }
}`, note: ['SeatPicker owns nothing. It shows count and reports taps.', 'SeatPicker নিজের কাছে কিছুই জমা রাখে না। সে শুধু count দেখায়, আর কেউ বোতাম চাপলে সেই খবর দেয়।'] },
            mistakes: [['Loading data directly in the drawing function.', 'আঁকার ফাংশনেই ডেটা আনা।'], ['A normal variable instead of remembered state. It starts again on every run.', 'State-এর বদলে সাধারণ variable ব্যবহার করা। Function যতবার চলে, সেটি ততবার শুরু থেকে শুরু হয়।']],
            task: ['Build SeatPicker and use it twice on one screen: adults and children. Show the total fare below.', 'SeatPicker বানিয়ে একই স্ক্রিনে দুবার ব্যবহার করুন, একটি বড়দের আর একটি শিশুদের জন্য। নিচে মোট ভাড়া দেখান।'], link: 'flutter',
            quiz: [{ q: ['The number of seats changes. What do you do to the text on the screen?', 'সিটের সংখ্যা বদলে গেল। এখন স্ক্রিনের লেখাটির জন্য আপনাকে কী করতে হবে?'], right: ['Nothing, it follows the state', 'কিছু না, state বদলালেই লেখা বদলায়'], wrong: [['Find it and set new text', 'খুঁজে নতুন লেখা বসাব'], ['Open the screen again', 'স্ক্রিন আবার খুলব']], why: ['The function describes the screen for every state.', 'কোন অবস্থায় স্ক্রিন কেমন হবে, function-এ তা আগেই লেখা আছে।'] },
                { q: ['Why no network call in the drawing function?', 'আঁকার ফাংশনে নেটওয়ার্ক কল নয় কেন?'], right: ['It may run many times', 'এটি অনেকবার চলতে পারে'], wrong: [['It has no internet', 'এর ইন্টারনেট নেই'], ['It is too short', 'এটি খুব ছোট']], why: ['You would load the data again and again.', 'বারবার ডেটা আনা হতে থাকবে।'] }] },
        { id: 'layout-modifiers', title: ['Rows, columns and sizes that adapt', 'Row, column আর মানিয়ে নেওয়া মাপ'], min: 20,
            idea: [['Almost every screen is a mix of three boxes: Column stacks, Row puts side by side, Box lays on top. weight shares the free space, padding makes room. The order of modifiers matters: padding before background is not the same as after.', 'প্রায় সব স্ক্রিনই তিন রকম বাক্স দিয়ে তৈরি। Column জিনিসগুলো ওপর-নিচে সাজায়, Row পাশাপাশি রাখে, আর Box একটির ওপর আরেকটি রাখে। weight দিয়ে বাকি জায়গা ভাগ করা হয়, padding দিয়ে ফাঁকা জায়গা রাখা হয়। Modifier-এর ক্রমেরও গুরুত্ব আছে: background-এর আগে padding দিলে এক রকম, পরে দিলে আরেক রকম দেখায়।'],
                ['dp keeps the same size on every screen density. sp also grows with the text size that the person chose. So sp for text, dp for the rest, and no fixed heights around text. Bangla letters need a bit more line height.', 'dp-তে দেওয়া মাপ সব ঘনত্বের স্ক্রিনে প্রায় একই থাকে। sp-ও তা-ই, তবে মানুষ ফোনে অক্ষর বড় করলে সেটিও বড় হয়। তাই লেখার জন্য sp, আর বাকি সবকিছুর জন্য dp ব্যবহার করুন। লেখার চারপাশে উচ্চতা বেঁধে দেবেন না। আর বাংলা অক্ষরের জন্য লাইনের মাঝে একটু বেশি জায়গা লাগে।']],
            example: { code: `Row(Modifier.fillMaxWidth().padding(16.dp)) {
    Column(Modifier.weight(1f)) {
        Text(trip.to, fontSize = 18.sp)
        Text(trip.time, fontSize = 14.sp)
    }
    Text("\${trip.fare} taka", fontSize = 18.sp)
}`, note: ['The left part takes what is left. A long name wraps and the price stays visible.', 'বাঁ দিকের অংশ বাকি জায়গাটুকু নেয়। তাই নাম লম্বা হলে পরের লাইনে চলে যায়, কিন্তু দাম ঠিকই দেখা যায়।'] },
            mistakes: [['Text in dp, so it ignores the settings of the person.', 'লেখার মাপ dp-তে দেওয়া। তখন মানুষ ফোনে অক্ষর বড় করলেও আপনার অ্যাপে কিছু বদলায় না।'], ['Testing only with short English words.', 'শুধু ছোট ইংরেজি শব্দ দিয়ে দেখা।']],
            task: ['Build a bus ticket card. Test it with the largest text setting, a very long name, and in Bangla.', 'বাসের টিকিটের একটি কার্ড বানান। সবচেয়ে বড় অক্ষর, খুব লম্বা একটি নাম, আর বাংলা লেখা দিয়ে পরীক্ষা করুন।'], link: 'composeadapt',
            quiz: [{ q: ['Which unit for text?', 'লেখার জন্য কোন একক?'], right: 'sp', wrong: ['dp', 'px'], why: ['It follows the text size setting of the person.', 'মানুষের লেখার মাপের সেটিং মেনে চলে।'] },
                { q: ['Two children with weight 1 and 3 in 400 dp. The second gets', '৪০০ dp জায়গায় দুটি অংশের weight ১ আর ৩। দ্বিতীয়টি কতটুকু পাবে?'], right: '300 dp', wrong: ['100 dp', '133 dp'], why: ['Three of four shares.', 'চার ভাগের তিন ভাগ।'] }] },
        { id: 'touch-safe', title: ['Thumbs, notches and everyone', 'আঙুল, notch আর সব মানুষ'], min: 20,
            idea: [['Android advises tap areas of at least 48 by 48 dp, Apple 44 by 44 points. The icon may be small, the area around it not. Keep buttons away from the camera cut-out and the gesture bar with safe area padding.', 'চাপার জায়গা Android অন্তত ৪৮ × ৪৮ dp রাখতে বলে, আর Apple বলে ৪৪ × ৪৪ point। Icon ছোট হতে পারে, কিন্তু তার চারপাশে চাপার জায়গাটি যেন ছোট না হয়। Safe area padding দিয়ে বোতামগুলো ক্যামেরার কাটা অংশ আর নিচের gesture bar থেকে দূরে রাখুন।'],
                ['People also use TalkBack and VoiceOver. Give every icon button a description that says what it does: "Delete trip", not "bin icon". Let a decoration have none. Read the row as one sentence by joining its parts.', 'অনেকে TalkBack বা VoiceOver দিয়ে শুনে শুনে ফোন চালান। তাই শুধু icon আছে এমন প্রতিটি বোতামে লিখে দিন সেটি কী করে: “ট্রিপটি মুছুন”, “ময়লার ঝুড়ির ছবি” নয়। যে ছবি শুধু সাজানোর জন্য, তাতে কোনো বর্ণনা দেবেন না। আর একটি সারির সব অংশ জুড়ে দিন, যেন পুরোটা এক বাক্যে শোনা যায়।']],
            example: { code: `IconButton(onClick = onDelete) {          // 48 dp by itself
    Icon(Icons.Default.Delete, contentDescription = "Delete trip to $to")
}

Column(Modifier.safeDrawingPadding()) { ... }

Row(Modifier.semantics(mergeDescendants = true) {}) { ... }`, note: ['With the name of the place, ten delete buttons no longer sound the same.', 'জায়গার নাম বলা থাকলে দশটি Delete বোতাম আর একই রকম শোনায় না। তখন বোঝা যায় কোনটি কিসের।'] },
            mistakes: [['A 24 dp heart that people miss three times.', '২৪ dp-র ছোট একটি হৃদয় রাখা, যেটিতে তিনবার চেষ্টা করেও চাপ লাগে না।'], ['contentDescription = "image".', 'contentDescription = "image" লেখা।']],
            task: ['Turn on TalkBack and book a trip in your own app with closed eyes. Note every place where you are lost.', 'TalkBack চালু করে, চোখ বন্ধ রেখে নিজের অ্যাপে একটি ট্রিপ book করার চেষ্টা করুন। কোথায় কোথায় আটকে গেলেন, লিখে রাখুন।'], link: 'a11y',
            quiz: [{ q: ['Smallest advised tap area on Android?', 'Android-এ চাপার জায়গা কমপক্ষে কত?'], right: '48 × 48 dp', wrong: ['24 × 24 dp', '12 × 12 dp'], why: ['Smaller areas are easy to miss.', 'ছোট হলে আঙুল সহজে ফসকে যায়।'] },
                { q: ['Best description for a trash button?', 'ঝুড়ির বোতামের ভালো বর্ণনা?'], right: ['Delete trip to Sylhet', 'সিলেটের trip মুছুন'], wrong: [['Trash icon', 'ঝুড়ির আইকন'], ['Button', 'বোতাম']], why: ['It says what will happen.', 'চাপলে কী হবে তা বলে।'] }] },
        { id: 'navigation', title: ['Moving between screens', 'এক স্ক্রিন থেকে আরেক স্ক্রিন'], min: 25,
            idea: [['Screens lie on a stack, like plates. Opening a detail puts one on top, Back takes it away. The main areas, three to five of them, go in a bar at the bottom, and each remembers where it was.', 'স্ক্রিনগুলো থালার মতো একটির ওপর আরেকটি জমা হয়। একে বলে stack। বিস্তারিত পেজ খুললে ওপরে একটি থালা বসে, Back চাপলে সেটি সরে যায়। অ্যাপের মূল তিন থেকে পাঁচটি জায়গা রাখুন নিচের বারে। প্রতিটি যেন মনে রাখে, মানুষ সেখানে কোথায় ছিলেন।'],
                ['Send only an id to the next screen, not the whole object. The next screen loads the newest data itself. After a login or a payment, take that screen off the stack, so Back does not lead there again.', 'পরের স্ক্রিনে পুরো জিনিসটি নয়, শুধু তার id পাঠান। তাহলে সেই স্ক্রিন নিজেই সবচেয়ে নতুন তথ্যটি এনে নেয়। আর লগইন বা পেমেন্ট হয়ে গেলে ওই স্ক্রিনটি stack থেকে সরিয়ে দিন, যেন Back চাপলে মানুষ আবার সেখানে ফিরে না যান।']],
            example: { code: `NavHost(nav, startDestination = "trips") {
    composable("trips") {
        TripList(onOpen = { id -> nav.navigate("trip/$id") })
    }
    composable("trip/{id}") { entry ->
        TripScreen(id = entry.arguments!!.getString("id")!!)
    }
}
nav.navigate("ticket") { popUpTo("pay") { inclusive = true } }`, note: ['The last line opens the ticket and removes the pay screen below it.', 'শেষ লাইনটি টিকিটের স্ক্রিন খোলে, আর তার নিচে থাকা pay স্ক্রিনটি সরিয়ে দেয়।'] },
            mistakes: [['Breaking the Back button with your own ideas.', 'Back বোতাম চাপলে মানুষ যা আশা করেন, তার বদলে নিজের মতো অন্য কিছু করানো।'], ['A menu behind three lines for only three places.', 'মূল জায়গা মাত্র তিনটি, তবু সেগুলো একটি লুকানো মেনুর ভেতরে রাখা।']],
            task: ['Draw the stack of a shopping app after: home, product, cart, pay, done. What should Back show at the end?', 'একটি দোকানের অ্যাপের stack আঁকুন: home, প্রোডাক্ট, cart, pay, done। শেষ স্ক্রিনে Back চাপলে কোথায় যাওয়া উচিত?'], link: 'compose',
            quiz: [{ q: ['What do you pass to the detail screen?', 'বিস্তারিত স্ক্রিনে কী পাঠাবেন?'], right: ['The id', 'Id'], wrong: [['The whole list', 'পুরো তালিকা'], ['A picture of the row', 'সারির ছবি']], why: ['The screen can load the fresh data.', 'স্ক্রিন নিজেই তাজা ডেটা আনতে পারে।'] },
                { q: ['After paying, Back should not open the pay screen. You', 'টাকা দেওয়ার পরে Back চাপলে pay স্ক্রিন যেন আবার না আসে। আপনি কী করবেন?'], right: ['take it off the stack', 'সেটি stack থেকে সরাবেন'], wrong: [['turn off Back', 'Back বন্ধ করবেন'], ['close the app', 'অ্যাপ বন্ধ করবেন']], why: ['Then Back goes to a useful place.', 'তখন Back কাজের জায়গায় নেয়।'] }] }
    ],
    lifecycle: [
        { id: 'lifecycle-callbacks', title: ['The life of a screen', 'একটি স্ক্রিনের জীবন'], min: 20,
            idea: [['Your app is a guest on the phone. A call comes in, the person looks at a message, the system needs memory. Each time your screen is told: created, started, resumed, then paused, stopped, destroyed.', 'আপনার অ্যাপ ফোনে অতিথির মতো। হঠাৎ কল আসে, মানুষ একটি মেসেজ দেখতে যান, কিংবা সিস্টেমের মেমোরি দরকার হয়। প্রতিবারই আপনার স্ক্রিনকে জানানো হয়: created, started, resumed, আবার যাওয়ার সময় paused, stopped, destroyed।'],
                ['Resumed means in front and usable. Stopped means nobody sees it. After that the system may close your app without another word. So save drafts at the latest in stopped, and start the camera only when you are seen.', 'Resumed মানে স্ক্রিনটি সামনে আছে, ব্যবহার করা যাচ্ছে। Stopped মানে কেউ আর সেটি দেখছেন না। এরপর সিস্টেম কিছু না জানিয়েই অ্যাপটি বন্ধ করে দিতে পারে। তাই অর্ধেক লেখা জিনিস stopped-এর মধ্যেই সেভ করুন, আর ক্যামেরা চালু করুন শুধু যখন স্ক্রিন দেখা যাচ্ছে।']],
            example: { code: `open the app          onCreate  onStart  onResume
a call covers it      onPause   onStop
back again            onStart   onResume
turn the phone        onPause onStop onDestroy  onCreate onStart onResume

LifecycleEventEffect(Lifecycle.Event.ON_STOP) { saveDraft() }`, note: ['Turning the phone builds a new screen. That is why typed text can disappear.', 'ফোন ঘোরালে স্ক্রিনটি নতুন করে তৈরি হয়। তাই যত্ন না নিলে লেখা হারিয়ে যেতে পারে।'] },
            mistakes: [['Saving only in onDestroy. It may never be called.', 'শুধু onDestroy-তে সেভ করা। সেটি কখনো কখনো একেবারেই চলে না।'], ['Testing without ever turning the phone or getting a call.', 'ফোন একবারও না ঘুরিয়ে, মাঝখানে কল না এনেই পরীক্ষা শেষ করা।']],
            task: ['Write a log line in each callback. Then lock the phone, turn it, open another app. Write down the order you see.', 'প্রতিটি callback-এ একটি করে লগ লিখুন। তারপর ফোন lock করুন, ঘোরান, অন্য অ্যাপে যান। কোনটির পরে কোনটি আসে, লিখে রাখুন।'], link: 'lifecycle',
            quiz: [{ q: ['The latest safe moment to save a draft?', 'Draft সেভের শেষ নিরাপদ সময়?'], right: 'onStop', wrong: ['onDestroy', ['When the phone restarts', 'ফোন আবার চালু হলে']], why: ['After onStop the system may end the app silently.', 'onStop-এর পরে সিস্টেম কিছু না বলেই অ্যাপটি বন্ধ করে দিতে পারে।'] },
                { q: ['The phone is turned. What happens by default on Android?', 'ফোন ঘোরালে Android-এ সাধারণত কী হয়?'], right: ['The screen is built again', 'স্ক্রিন আবার তৈরি হয়'], wrong: [['Nothing', 'কিছুই না'], ['The app is deleted', 'অ্যাপ মুছে যায়']], why: ['It may need a different layout.', 'তখন অন্য layout লাগতে পারে।'] }] },
        { id: 'where-state-lives', title: ['Where should this value live?', 'এই মান কোথায় থাকবে?'], min: 25,
            idea: [['Ask: what must it survive? A drawing: remember. Turning the phone: ViewModel or rememberSaveable. The system closing the app in the background: saved state, small things only. A restart of the phone: the database.', 'নিজেকে জিজ্ঞেস করুন, তথ্যটি কী কী ঘটার পরেও থাকতে হবে? শুধু আবার আঁকার পরে থাকলেই চলে: remember। ফোন ঘোরালেও থাকতে হবে: ViewModel বা rememberSaveable। সিস্টেম পেছনে অ্যাপ বন্ধ করলেও থাকতে হবে: saved state, তবে শুধু ছোট জিনিস। ফোন বন্ধ করে চালু করলেও থাকতে হবে: ডেটাবেস।'],
                ['Put business values such as the cart into a ViewModel, and show them on the screen as read-only. The screen sends events, the ViewModel decides. So one place knows the truth, and you can test it without a phone.', 'Cart-এর মতো জরুরি তথ্য রাখুন ViewModel-এ, আর স্ক্রিনকে দিন শুধু পড়ার জন্য। স্ক্রিন জানায় কী ঘটেছে, আর কী হবে তা ঠিক করে ViewModel। এভাবে সত্যটা এক জায়গাতেই থাকে, আর ফোন ছাড়াই সেটি পরীক্ষা করা যায়।']],
            example: { code: `class CartViewModel(private val saved: SavedStateHandle) : ViewModel() {
    val seats = saved.getStateFlow("seats", 1)
    fun add() { if (seats.value < 4) saved["seats"] = seats.value + 1 }
}

val seats by model.seats.collectAsStateWithLifecycle()
SeatPicker(seats, onAdd = model::add)`, note: ['The rule "at most 4" lives in the ViewModel and not in a button.', '“সর্বোচ্চ ৪টি” নিয়মটি লেখা আছে ViewModel-এ, বোতামের ভেতরে নয়।'] },
            mistakes: [['Putting a big photo into saved state.', 'Saved state-এ বড় ছবি রাখা।'], ['The same value in the ViewModel and in the screen.', 'একই মান ViewModel-এ একবার, আবার স্ক্রিনেও একবার রাখা।']],
            task: ['Turn on "Don\'t keep activities" in the developer options. Use your app for five minutes. What is lost?', 'Developer options-এ “Don\'t keep activities” চালু করুন। তারপর পাঁচ মিনিট নিজের অ্যাপটি ব্যবহার করুন। কী কী হারিয়ে গেল?'], link: 'lifecycle',
            quiz: [{ q: ['A half written message must survive a restart of the phone. Where?', 'অর্ধেক লেখা একটি মেসেজ, ফোন বন্ধ করে চালু করলেও থাকতে হবে। কোথায় রাখবেন?'], right: ['In the database', 'ডেটাবেসে'], wrong: ['ViewModel', 'remember'], why: ['The others live in memory.', 'বাকিগুলো থাকে মেমোরিতে।'] },
                { q: ['Which value may be only in remember?', 'কোনটি শুধু remember-এ রাখলেও চলে?'], right: ['Is this small card open?', 'ছোট কার্ডটি খোলা কি না'], wrong: [['The cart', 'Cart'], ['The login', 'Login']], why: ['Nobody is hurt when it closes.', 'বন্ধ হয়ে গেলেও কারও ক্ষতি নেই।'] }] },
        { id: 'release-resources', title: ['Give back what you borrowed', 'যা নিয়েছেন, ফেরত দিন'], min: 20,
            idea: [['Camera, location, timers and sensors cost battery, and only one app can hold the camera. Start them when the screen is seen, stop them when it is not. Tie them to the lifecycle, so you cannot forget.', 'ক্যামেরা, location, timer আর sensor ব্যাটারি খায়। তা ছাড়া ক্যামেরা একসঙ্গে একটি অ্যাপই ব্যবহার করতে পারে। তাই স্ক্রিন দেখা গেলে এগুলো চালু করুন, দেখা না গেলে বন্ধ করুন। Lifecycle-এর সঙ্গে বেঁধে দিলে বন্ধ করতে আর ভুল হবে না।'],
                ['Work that must finish later, such as sending photos, goes to WorkManager. The system runs it when there is network and battery, even after a restart. On iPhone, background time is short and the system decides.', 'যে কাজ পরে হলেও শেষ হতেই হবে, যেমন ছবি পাঠানো, সেটি দিন WorkManager-কে। ইন্টারনেট আর চার্জ থাকলে সিস্টেম নিজেই কাজটি করে নেয়, ফোন বন্ধ হয়ে চালু হলেও। iPhone-এ পেছনে কাজ করার সময় অনেক কম, আর কখন হবে তা সিস্টেমই ঠিক করে।']],
            example: { code: `DisposableEffect(Unit) {
    val listener = LocationListener { place = it }
    manager.requestLocationUpdates(GPS_PROVIDER, 5_000L, 10f, listener)
    onDispose { manager.removeUpdates(listener) }
}

val upload = OneTimeWorkRequestBuilder<UploadWorker>()
    .setConstraints(Constraints(requiredNetworkType = NetworkType.CONNECTED))
    .build()`, note: ['Each start has its stop in the same block. That is easy to check. The location permission must be there first.', 'যেখানে শুরু, তার পাশেই শেষ লেখা আছে। তাই দুটি মিলিয়ে দেখা সহজ। এর আগে অবশ্য location-এর permission লাগবে।'] },
            mistakes: [['GPS every second for a weather app.', 'আবহাওয়ার অ্যাপে প্রতি সেকেন্ডে GPS।'], ['A service that runs for ever to check for news.', 'নতুন খবর দেখতে অনন্তকাল চলা সার্ভিস।']],
            task: ['Look at the battery page of your phone. Which app uses most in the background, and does it need to?', 'ফোনের ব্যাটারির পেজটি খুলুন। পেছনে থেকে কোন অ্যাপ সবচেয়ে বেশি চার্জ খাচ্ছে? সেটির কি আসলেই দরকার আছে?'], link: 'lifecycle',
            quiz: [{ q: ['Photos must be sent even if the person closes the app. Use', 'মানুষ অ্যাপ বন্ধ করে দিলেও ছবিগুলো পাঠাতে হবে। কী ব্যবহার করবেন?'], right: 'WorkManager', wrong: [['A timer on the screen', 'স্ক্রিনের timer'], ['An endless loop', 'অনন্ত loop']], why: ['The system runs it when it can.', 'সুযোগ হলে সিস্টেম এটি চালায়।'] },
                { q: ['When do you stop location updates?', 'Location নেওয়া কখন থামাবেন?'], right: ['When the screen is no longer seen', 'স্ক্রিন আর দেখা না গেলে'], wrong: [['Never', 'কখনো না'], ['When the battery is empty', 'ব্যাটারি শেষ হলে']], why: ['Nobody needs it then.', 'তখন কারও এটি লাগে না।'] }] }
    ],
    'data-offline': [
        { id: 'coroutines-network', title: ['Get data from the internet', 'ইন্টারনেট থেকে ডেটা আনা'], min: 30,
            idea: [['Network work must not block the main thread. A coroutine can pause and go on later, so the code still reads from top to bottom. Start it in the scope of the ViewModel: when the screen is gone for good, the work ends too.', 'নেটওয়ার্কের কাজ করতে গিয়ে main thread আটকে রাখা চলবে না। Coroutine মাঝপথে থেমে পরে আবার চলতে পারে, অথচ কোড পড়া যায় ওপর থেকে নিচে, সাধারণ কোডের মতোই। এটি চালু করুন ViewModel-এর scope-এ, তাহলে স্ক্রিনটি একেবারে চলে গেলে কাজটিও থেমে যায়।'],
                ['Think in states: loading, data, empty, error. A sealed type makes the compiler remind you of each one. On a phone, errors are normal: a lift, a tunnel, an empty data pack. Say what happened and offer another try.', 'চারটি অবস্থার কথা ভাবুন: লোড হচ্ছে, ডেটা এসেছে, কিছুই নেই, এরর। Sealed type ব্যবহার করলে compiler আপনাকে প্রতিটির কথা মনে করিয়ে দেয়। ফোনে এরর খুব স্বাভাবিক, যেমন লিফটে ঢুকলে, টানেলে গেলে বা ডেটা প্যাক শেষ হলে। কী হয়েছে তা বলুন, আর আবার চেষ্টা করার সুযোগ দিন।']],
            example: { code: `sealed interface Trips {
    data object Loading : Trips
    data class Ready(val items: List<Trip>) : Trips
    data object Failed : Trips
}

fun load() = viewModelScope.launch {
    _state.value = Trips.Loading
    _state.value = try { Trips.Ready(api.trips()) }
                   catch (e: IOException) { Trips.Failed }
}`, note: ['IOException means the network. An HTTP 500 needs its own catch.', 'IOException মানে নেটওয়ার্কে সমস্যা হয়েছে। সার্ভার HTTP 500 দিলে তার জন্য আলাদা catch লাগবে।'] },
            mistakes: [['GlobalScope.launch. It lives longer than the screen.', 'GlobalScope.launch ব্যবহার করা। স্ক্রিন চলে যাওয়ার পরেও এটি চলতেই থাকে।'], ['catch (e: Exception) {} with nothing inside.', 'catch (e: Exception) {} লিখে ভেতরটা খালি রাখা। তখন ভুল হলেও কেউ জানতে পারে না।']],
            task: ['Show a list from a public API with all four states. Switch to flight mode in the middle of loading.', 'সবার জন্য খোলা একটি API থেকে তালিকা এনে দেখান, চারটি অবস্থাসহ। লোড হওয়ার মাঝখানে flight mode চালু করে দেখুন কী হয়।'], link: 'composenet',
            quiz: [{ q: ['Where do you start work that belongs to a screen?', 'স্ক্রিনের কাজ কোথায় শুরু করবেন?'], right: 'viewModelScope', wrong: ['GlobalScope', ['On the main thread with a loop', 'Main thread-এ loop দিয়ে']], why: ['It ends together with the ViewModel.', 'ViewModel শেষ হলে এটিও থামে।'] },
                { q: ['Why a sealed type for the state?', 'State-এর জন্য sealed type কেন?'], right: ['The compiler reminds you of every case', 'কোনো অবস্থা বাদ গেলে compiler তা মনে করিয়ে দেয়'], wrong: [['It is faster', 'দ্রুত চলে'], ['It saves data', 'ডেটা বাঁচায়']], why: ['A when without the error case does not compile.', 'এরর বাদ দিলে when compile হয় না।'] }] },
        { id: 'local-database', title: ['A database in the phone', 'ফোনের ভেতরে ডেটাবেস'], min: 25,
            idea: [['Room puts a safe layer over SQLite, which every phone has. An entity is a table, a DAO holds the queries, and wrong SQL is found when you build. On iPhone there is SwiftData, in Flutter for example Drift.', 'SQLite প্রতিটি ফোনেই থাকে, আর Room তার ওপর একটি নিরাপদ স্তর বসায়। Entity মানে একটি টেবিল, আর DAO-তে থাকে query-গুলো। SQL-এ ভুল থাকলে অ্যাপ build করার সময়ই ধরা পড়ে। iPhone-এ এর জায়গায় আছে SwiftData, আর Flutter-এ যেমন Drift।'],
                ['A query that returns a Flow keeps speaking: when a row changes, the screen gets the new list by itself. When you change the table, write a migration. Without it, the update of your app crashes or loses the data of people.', 'যে query একটি Flow ফেরত দেয়, সেটি একবার উত্তর দিয়েই থামে না। টেবিলের কোনো সারি বদলালে স্ক্রিন নিজে থেকেই নতুন তালিকা পেয়ে যায়। আর টেবিলের গঠন বদলালে একটি migration লিখুন। না লিখলে আপডেটের পরে অ্যাপ ক্র্যাশ করবে, অথবা মানুষের তথ্য মুছে যাবে।']],
            example: { code: `@Entity data class Note(@PrimaryKey val id: String, val text: String,
                        val sent: Boolean = false)

@Dao interface NoteDao {
    @Query("SELECT * FROM Note ORDER BY text") fun all(): Flow<List<Note>>
    @Upsert suspend fun save(note: Note)
}

val V1_V2 = Migration(1, 2) {
    it.execSQL("ALTER TABLE Note ADD COLUMN sent INTEGER NOT NULL DEFAULT 0")
}`, note: ['save writes, and every screen that watches all() is updated.', 'সেভ করলে টেবিলে লেখা হয়, আর যেসব স্ক্রিন all() দেখছে সেগুলো নিজে থেকেই বদলে যায়।'] },
            mistakes: [['fallbackToDestructiveMigration in a released app. It deletes everything.', 'সবার জন্য ছাড়া অ্যাপে fallbackToDestructiveMigration রেখে দেওয়া। এতে মানুষের সব তথ্য মুছে যেতে পারে।'], ['Keeping 10,000 rows in a settings file.', 'সেটিংের ফাইলে ১০,০০০ row রাখা।']],
            task: ['Build a small notes app with Room. Then add a column "colour" with a migration, without losing your notes.', 'Room দিয়ে ছোট একটি নোটের অ্যাপ বানান। তারপর migration লিখে "colour" নামে একটি কলাম যোগ করুন, যেন পুরোনো কোনো নোট না হারায়।'], link: 'composeroom',
            quiz: [{ q: ['You add a column to a released app. What is needed?', 'মানুষ ব্যবহার করছেন এমন একটি অ্যাপের টেবিলে নতুন কলাম লাগবে। এর জন্য কী করতে হবে?'], right: ['A migration', 'Migration'], wrong: [['A new app name', 'অ্যাপের নতুন নাম'], ['Nothing', 'কিছু না']], why: ['Phones still have the old table.', 'মানুষের ফোনে এখনো পুরোনো table।'] },
                { q: ['What does a Flow query do when a row changes?', 'Row বদলালে Flow query কী করে?'], right: ['It sends the new list', 'নতুন তালিকা পাঠায়'], wrong: [['It stops', 'থেমে যায়'], ['It locks the table', 'Table আটকায়']], why: ['The screen stays correct without extra code.', 'বাড়তি কোড ছাড়াই স্ক্রিন ঠিক থাকে।'] }] },
        { id: 'offline-first', title: ['Local first, network second', 'আগে ফোন, পরে নেটওয়ার্ক'], min: 30,
            idea: [['Let the screen read only from the local database. A repository brings news from the network and writes it into the database. So the app opens at once, also in a village without signal, and there is one truth.', 'স্ক্রিন সব সময় শুধু ফোনের ডেটাবেস থেকে পড়ুক। নেটওয়ার্ক থেকে নতুন খবর এনে ডেটাবেসে লেখার কাজ করবে একটি repository। তাহলে অ্যাপ সঙ্গে সঙ্গে খোলে, এমনকি সিগন্যাল নেই এমন গ্রামেও, আর সত্যটা এক জায়গাতেই থাকে।'],
                ['For writing: save on the phone with sent = false, show it, and send it later. Give each note an id on the phone, so sending twice makes no second note. Try again after a network error or 5xx, wait longer each time. Do not repeat a 400.', 'লেখার সময়: sent = false দিয়ে আগে ফোনে সেভ করুন, স্ক্রিনে দেখান, আর পরে পাঠান। নোটের id ফোনেই দিন, তাহলে দুবার পাঠানো হলেও দুটি নোট হবে না। নেটওয়ার্কের সমস্যা বা 5xx এলে আবার চেষ্টা করুন, প্রতিবার একটু বেশি অপেক্ষা করে। 400 এলে একই জিনিস আর পাঠাবেন না।']],
            example: { code: `class NoteRepository(private val dao: NoteDao, private val api: Api) {
    val notes = dao.all()                       // the screen reads only this

    suspend fun refresh() = api.notes().forEach { dao.save(it) }

    suspend fun add(text: String) {
        dao.save(Note(id = UUID.randomUUID().toString(), text = text))
        startUploadWork()
    }
}`, note: ['add is finished in a blink, with or without network.', 'নেটওয়ার্ক থাকুক বা না থাকুক, add-এর কাজ শেষ হয়ে যায় চোখের পলকে।'] },
            mistakes: [['Showing "Saved" when it is only on this phone. Show "waiting to send".', 'নোটটি শুধু ফোনে আছে, অথচ “Saved” দেখানো। তার বদলে দেখান “পাঠানো বাকি”।'], ['A refresh that overwrites changes that are not sent yet.', 'এখনো পাঠানো হয়নি এমন বদলের ওপর সার্ভারের নতুন ডেটা লিখে ফেলা।']],
            task: ['In flight mode add three notes and close the app. Open it, turn the network on. Are there exactly three on the server?', 'Flight mode-এ তিনটি নোট লিখে অ্যাপ বন্ধ করুন। আবার খুলে ইন্টারনেট চালু করুন। সার্ভারে কি ঠিক তিনটি নোটই গেছে?'], link: 'offline',
            quiz: [{ q: ['The server answers 400 to a note. What do you do?', 'একটি নোটে সার্ভার 400 দিল। কী করবেন?'], right: ['Stop and show the problem', 'থেমে সমস্যাটি দেখাব'], wrong: [['Send it again for ever', 'বারবার পাঠাতে থাকব'], ['Delete all notes', 'সব নোট মুছব']], why: ['The same note will be refused again.', 'একই নোট আবারও ফেরত আসবে।'] },
                { q: ['Why make the id on the phone?', 'Id ফোনেই বানাবেন কেন?'], right: ['Sending twice does not make two notes', 'দুবার গেলেও দুটি নোট হয় না'], wrong: [['It is shorter', 'ছোট হয়'], ['The server cannot make ids', 'Server id বানাতে পারে না']], why: ['The server sees that it already has this id.', 'সার্ভার দেখে এই id তার কাছে আগেই আছে।'] }] },
        { id: 'secrets-phone', title: ['There are no secrets in an app', 'অ্যাপের ভেতরে কিছুই গোপন নয়'], min: 20,
            idea: [['Anyone can download your app, open the package and read its texts. So an API key with power never belongs in it. The app talks to your server, and the server knows the key.', 'আপনার অ্যাপ যে কেউ ডাউনলোড করতে পারেন, তার package খুলে ভেতরের লেখাও পড়তে পারেন। তাই যে API key দিয়ে বড় কিছু করা যায়, সেটি কখনো অ্যাপে রাখবেন না। অ্যাপ কথা বলবে আপনার সার্ভারের সঙ্গে, আর key জানবে শুধু সার্ভার।'],
                ['The login token of a person does live on the phone. Protect it with a key from the Android Keystore or the iPhone Keychain, not in a plain file. Use HTTPS always, and keep tokens and numbers out of logs, backups and screenshots.', 'তবে মানুষের লগইন টোকেনটি ফোনেই রাখতে হয়। সেটি সাধারণ ফাইলে নয়, Android Keystore বা iPhone Keychain-এর key দিয়ে সুরক্ষিত করে রাখুন। সব সময় HTTPS ব্যবহার করুন। আর টোকেন বা কার্ডের নম্বর যেন লগ, backup বা screenshot-এ চলে না যায়।']],
            example: { code: `Bad    val SMS_KEY = "live_9f3k..."          in the app
Good   app -> your server -> SMS service     key on the server

Look yourself:
  unzip app.apk -d out
  strings out/classes*.dex | grep -i "key"`, note: ['Do this only with your own app. It takes about a minute.', 'এটি শুধু নিজের বানানো অ্যাপ দিয়েই করুন। এক মিনিটের মতো সময় লাগে।'] },
            mistakes: [['"We hide the key by splitting it into three parts."', '“Key তিন টুকরো করে লুকিয়েছি” ভাবা।'], ['A password in SharedPreferences.', 'SharedPreferences-এ পাসওয়ার্ড রাখা।']],
            task: ['Open your own app package as above. Which texts did you not expect to find?', 'ওপরে যেমন দেখানো হলো, সেভাবে নিজের অ্যাপের package খুলুন। এমন কোন লেখা পেলেন, যা থাকবে বলে ভাবেননি?'], link: 'mas',
            quiz: [{ q: ['Your app needs an SMS service with a secret key. Where is the key?', 'SMS পাঠানোর একটি service ব্যবহার করবেন, তার একটি গোপন key আছে। Key-টি কোথায় থাকবে?'], right: ['On your server', 'আপনার সার্ভারে'], wrong: [['In the app code', 'অ্যাপের কোডে'], ['In a picture in the app', 'অ্যাপের একটি ছবিতে']], why: ['Everything in the app can be read.', 'অ্যাপের সবকিছু পড়া যায়।'] },
                { q: ['Where does a login token belong on an iPhone?', 'iPhone-এ লগইন টোকেন কোথায় রাখবেন?'], right: 'Keychain', wrong: [['A text file', 'Text ফাইল'], ['The log', 'Log']], why: ['It is the protected storage of the system.', 'এটি সিস্টেমের সুরক্ষিত জায়গা।'] }] }
    ],
    permissions: [
        { id: 'ask-in-context', title: ['Ask at the right moment', 'ঠিক সময়ে অনুমতি চান'], min: 20,
            idea: [['An app that asks for camera, contacts and location on the first screen looks like a thief. Ask when the person taps "Scan ticket". Then the reason is clear without a word.', 'অ্যাপ খুলতেই যদি ক্যামেরা, contact আর location চেয়ে বসে, মানুষের সন্দেহ হয়। অনুমতি চান ঠিক তখন, যখন মানুষ “টিকিট scan” চাপেন। তাহলে কেন চাইছেন, তা আর বলে দিতে হয় না।'],
                ['Some permissions need words: explain in one honest sentence before the system asks. After repeated refusals Android stops showing the question. Then explain, and offer a button to the settings, once.', 'কিছু অনুমতির বেলায় আগে একটু বুঝিয়ে বলতে হয়। সিস্টেমের প্রশ্নটি আসার আগে সৎভাবে এক বাক্যে কারণটি বলুন। মানুষ বারবার “না” বললে Android আর প্রশ্নটি দেখায় না। তখন একবার বুঝিয়ে বলুন, আর সেটিংসে যাওয়ার একটি বোতাম দিন।']],
            example: { code: `val ask = rememberLauncherForActivityResult(RequestPermission()) { ok ->
    if (ok) openCamera() else showTypeCodeByHand = true
}

Button(onClick = {
    if (hasCamera()) openCamera() else ask.launch(Manifest.permission.CAMERA)
}) { Text("Scan ticket") }`, note: ['A no leads to another way: type the code by hand.', '“না” বললেও পথ আছে: কোড হাতে লেখা।'] },
            mistakes: [['Asking for everything at the start.', 'শুরুতেই সব অনুমতি চাওয়া।'], ['A false reason, such as "to make the app better".', '“অ্যাপ আরও ভালো করতে”, এমন মিথ্যা কারণ দেখানো।']],
            task: ['Install three popular apps. When does each ask for its first permission, and do you know why?', 'জনপ্রিয় তিনটি অ্যাপ ইনস্টল করুন। কোনটি প্রথম অনুমতি কখন চাইল? কেন চাইল, তা কি বোঝা গেল?'], link: 'ask',
            quiz: [{ q: ['Best moment to ask for the camera?', 'ক্যামেরা চাওয়ার ঠিক সময়?'], right: ['When the person taps "Scan"', 'মানুষ “Scan” চাপলে'], wrong: [['When the app opens first', 'প্রথমবার অ্যাপ খুললে'], ['During the night', 'রাতে']], why: ['The reason is then clear.', 'তখন কারণ পরিষ্কার।'] },
                { q: ['The person said no twice. What now?', 'মানুষ দুবার “না” বললেন। এখন?'], right: ['Go on without it and offer the settings once', 'এটি ছাড়াই চলুন, একবার settings দেখান'], wrong: [['Close the app', 'অ্যাপ বন্ধ করুন'], ['Ask every minute', 'প্রতি মিনিটে চান']], why: ['A no must be respected.', '“না”-কে সম্মান করতে হয়।'] }] },
        { id: 'smaller-ways', title: ['Do you need the permission at all?', 'অনুমতিটা কি আদৌ লাগে?'], min: 15,
            idea: [['The best permission is the one you do not ask for. The photo picker gives your app only the chosen photos, without access to the gallery. An intent can open the phone app or the camera app for you. A city is enough for the weather, no exact place needed.', 'যে অনুমতি চাইতেই হয় না, সেটিই সবচেয়ে ভালো। Photo picker দিয়ে অ্যাপ শুধু মানুষের বেছে দেওয়া ছবিগুলো পায়, পুরো gallery নয়। Intent দিয়ে আপনার হয়ে ফোন বা ক্যামেরার অ্যাপটিই খুলে নেওয়া যায়। আর আবহাওয়া দেখাতে শহরের নামই যথেষ্ট, ঠিক কোথায় আছেন তা লাগে না।'],
                ['Fewer permissions also mean fewer questions from the store, less to protect and fewer people who leave. Check the merged manifest too: a library may have added a permission that you never wanted.', 'অনুমতি কম হলে store-ও কম প্রশ্ন করে, আপনাকেও কম জিনিস পাহারা দিতে হয়, আর ভয় পেয়ে কম মানুষ চলে যান। সব মিলে তৈরি হওয়া merged manifest-ও দেখে নিন। কোনো লাইব্রেরি হয়তো এমন অনুমতি যোগ করেছে, যা আপনি কখনো চাননি।']],
            example: { code: `val pick = rememberLauncherForActivityResult(PickVisualMedia()) { uri ->
    if (uri != null) photo = uri
}
Button(onClick = { pick.launch(PickVisualMediaRequest(ImageOnly)) }) {
    Text("Choose a photo")
}
// no permission in the manifest`, note: ['The person sees all photos, your app sees one.', 'মানুষ নিজের সব ছবি দেখতে পান, কিন্তু আপনার অ্যাপ পায় শুধু একটি।'] },
            mistakes: [['Reading all contacts to fill in one phone number.', 'একটি নম্বর বসাতে সব contact পড়া।'], ['Exact location "in case we need it later".', '“পরে কাজে লাগতে পারে” ভেবে মানুষের একদম ঠিক জায়গাটি জেনে রাখা।']],
            task: ['Open the app info page of five apps on your phone. Which permission would you take away, and why?', 'ফোনের পাঁচটি অ্যাপের App info দেখুন। কোন কোন অনুমতি আপনি তুলে নিতেন, আর কেন?'], link: 'fewer',
            quiz: [{ q: ['One profile photo is needed. Best way?', 'একটি profile ছবি লাগবে। ভালো উপায়?'], right: ['The photo picker', 'Photo picker'], wrong: [['Access to all photos', 'সব ছবির অনুমতি'], ['Access to all files', 'সব ফাইলের অনুমতি']], why: ['It needs no permission.', 'এতে কোনো অনুমতি লাগে না।'] },
                { q: ['A permission appears that you did not write. Where from?', 'আপনি লেখেননি, তবু অ্যাপে একটি অনুমতি দেখা যাচ্ছে। সেটি কোথা থেকে আসতে পারে?'], right: ['A library', 'কোনো লাইব্রেরি থেকে'], wrong: [['The person', 'যিনি ব্যবহার করেন'], ['The emulator', 'Emulator']], why: ['The manifests are merged at build time.', 'Build-এর সময় সব manifest এক হয়।'] }] },
        { id: 'accept-no', title: ['Privacy that people can feel', 'যে গোপনীয়তা মানুষ টের পায়'], min: 20,
            idea: [['Plan the no first. Without location, let people choose their area from a list. Without notifications, show the news inside the app. If every no has a way, your app is also ready for old phones and for tablets without a camera.', 'মানুষ “না” বললে কী হবে, সেটি আগে ভাবুন। Location না দিলে তালিকা থেকে এলাকা বেছে নিতে দিন। Notification না দিলে খবরটি অ্যাপের ভেতরেই দেখান। প্রতিটি “না”-এর পরেও পথ খোলা থাকলে আপনার অ্যাপ পুরোনো ফোনে, কিংবা ক্যামেরা ছাড়া ট্যাবলেটেও চলবে।'],
                ['Collect little and say it simply. Both stores ask which data you collect, why, and who gets it, and libraries for ads or statistics count too. Offer a way to delete the account. Google Play asks for that when accounts can be made in the app.', 'তথ্য কম নিন, আর কী নিচ্ছেন তা সহজ ভাষায় বলুন। দুই store-ই জানতে চায় কোন তথ্য নেন, কেন নেন আর কাকে দেন। বিজ্ঞাপন বা পরিসংখ্যানের লাইব্রেরি যা নেয়, তা-ও এর মধ্যে পড়ে। অ্যাকাউন্ট মুছে ফেলার ব্যবস্থাও রাখুন। অ্যাপে অ্যাকাউন্ট খোলা গেলে Google Play এটি চায়।']],
            example: { code: `Permission      if yes                 if no
location        buses near you         choose your stop from a list
notifications   "bus in 5 minutes"     a line on the first screen
camera          scan the ticket        type the 6 numbers`, note: ['The third column is a feature, not an error message.', 'তৃতীয় কলামে যা আছে, সেগুলো এরর মেসেজ নয়, কাজ চালিয়ে যাওয়ার আরেকটি পথ।'] },
            mistakes: [['An empty white screen after a no.', '“না” বলার পরে সাদা খালি স্ক্রিন।'], ['Writing "we collect nothing" while an advert library does.', 'বিজ্ঞাপনের লাইব্রেরি তথ্য নিচ্ছে, অথচ “আমরা কোনো তথ্য নিই না” লিখে রাখা।']],
            task: ['Make this table for your app. Then refuse everything and try to finish the main task.', 'আপনার অ্যাপের জন্য এমন একটি টেবিল বানান। তারপর সব অনুমতিতে “না” বলে দেখুন, মূল কাজটি শেষ করা যায় কি না।'], link: 'fewer',
            quiz: [{ q: ['No location allowed in a bus app. The app should', 'বাসের একটি অ্যাপকে কেউ location দেননি। অ্যাপটির কী করা উচিত?'], right: ['offer a list of stops', 'stop-এর তালিকা দেবে'], wrong: [['stop working', 'কাজ বন্ধ করবে'], ['find the place secretly', 'গোপনে জায়গা বের করবে']], why: ['The main task still works.', 'মূল কাজ তবু চলে।'] },
                { q: ['An advert library in your app collects data. Must you declare it?', 'অ্যাপে থাকা বিজ্ঞাপনের লাইব্রেরি তথ্য নেয়। Store-কে কি সেটি জানাতে হবে?'], right: ['Yes', 'হ্যাঁ'], wrong: [['No, it is not my code', 'না, আমার কোড নয়'], ['Only on iPhone', 'শুধু iPhone-এ']], why: ['You are responsible for the whole app.', 'পুরো অ্যাপের দায় আপনার।'] }] }
    ],
    smooth: [
        { id: 'frame-budget', title: ['16 milliseconds', '১৬ মিলিসেকেন্ড'], min: 20,
            idea: [['A screen with 60 frames a second gives you about 16.7 ms for each picture, one with 120 about 8.3 ms. If you need longer, a frame is missed and the finger feels it. This is called jank.', 'স্ক্রিনে সেকেন্ডে ৬০টি frame দেখালে প্রতিটির জন্য সময় থাকে প্রায় ১৬.৭ ms, আর ১২০টি হলে প্রায় ৮.৩ ms। এর চেয়ে বেশি সময় লাগলে একটি frame বাদ পড়ে, আর আঙুল দিয়ে scroll করতে গেলে সেটি আটকে আটকে যায়। একেই বলে jank।'],
                ['One thread, the main thread, draws and answers taps. Give it nothing heavy: no files, no network, no big photos, no long loops. Measure in a release build on a slow phone, because debug builds are much slower.', 'স্ক্রিন আঁকা আর আঙুলের চাপে সাড়া দেওয়া, দুটিই করে একটিমাত্র thread, যার নাম main thread। তাকে ভারী কোনো কাজ দেবেন না: ফাইল, নেটওয়ার্ক, বড় ছবি বা লম্বা loop নয়। গতি মাপুন ধীর একটি ফোনে, release build দিয়ে। কারণ debug build এমনিতেই অনেক ধীর।']],
            example: { code: `// Bad: reads a file while drawing
Text(File(path).readText())

// Good
val text by produceState("Loading...") {
    value = withContext(Dispatchers.IO) { File(path).readText() }
}
Text(text)`, note: ['The main thread draws "Loading..." and goes on answering the finger.', 'Main thread “Loading...” দেখাতে থাকে, আর সেই সময়েও আঙুলের চাপে সাড়া দেয়।'] },
            mistakes: [['Judging speed in the emulator with a debug build.', 'Emulator-এ debug build চালিয়ে অ্যাপের গতি বিচার করা।'], ['Making things faster that nobody measured.', 'না মেপেই দ্রুত করতে যাওয়া।']],
            task: ['Turn on "Profile HWUI rendering" in the developer options and scroll in five apps. Which bars pass the line?', 'Developer options-এ “Profile HWUI rendering” চালু করে পাঁচটি অ্যাপে scroll করুন। কোন অ্যাপের দাগগুলো সীমা ছাড়িয়ে যায়?'], link: 'slow',
            quiz: [{ q: ['About how long do you have for a frame at 60 per second?', 'সেকেন্ডে ৬০টি frame দেখালে প্রতিটির জন্য কত সময় পাওয়া যায়?'], right: '16.7 ms', wrong: ['60 ms', '167 ms'], why: ['1000 / 60 = 16.7.', '১০০০ / ৬০ = ১৬.৭।'] },
                { q: ['What belongs on the main thread?', 'Main thread-এ কী থাকবে?'], right: ['Drawing and answering taps', 'আঁকা আর চাপের সাড়া'], wrong: [['Reading files', 'ফাইল পড়া'], ['Shrinking photos', 'ছবি ছোট করা']], why: ['Everything else makes the finger wait.', 'বাকি সব আঙুলকে অপেক্ষা করায়।'] }] },
        { id: 'lazy-lists', title: ['Lists that stay fast', 'যে তালিকা দ্রুতই থাকে'], min: 20,
            idea: [['A Column with 5,000 rows builds all 5,000. LazyColumn, ListView.builder, List in SwiftUI and FlatList build only what is seen. Give every row a stable key, so the list knows which row moved.', '৫,০০০ সারির একটি Column একবারেই ৫,০০০টি সারি বানিয়ে ফেলে। LazyColumn, ListView.builder, SwiftUI-এর List আর FlatList বানায় শুধু যেগুলো চোখে দেখা যাচ্ছে। প্রতিটি সারিকে এমন একটি key দিন যা বদলায় না, তাহলে কোন সারিটি সরেছে, তালিকা তা বুঝতে পারে।'],
                ['Keep the row light. Work out prices and dates before, not in the row. Load photos in the size you show: a 4000 px photo in a 60 dp circle wastes memory. Libraries such as Coil do that for you.', 'সারিগুলো হালকা রাখুন। দাম আর তারিখের হিসাব আগেই করে রাখুন, সারির ভেতরে নয়। ছবি যে মাপে দেখাবেন, সে মাপেই আনুন। ৬০ dp-র ছোট একটি গোলে ৪০০০ px-এর ছবি রাখলে মেমোরি নষ্ট হয়। Coil-এর মতো লাইব্রেরি এই কাজটি নিজেই করে দেয়।']],
            example: { code: `LazyColumn {
    items(trips, key = { it.id }) { trip ->
        TripRow(trip)
    }
}

AsyncImage(model = trip.photoUrl, contentDescription = null,
           modifier = Modifier.size(60.dp).clip(CircleShape))`, note: ['AsyncImage loads in the background and makes the photo fit the size.', 'AsyncImage মূল কাজ না আটকে ছবি আনে, আর দরকারমতো ছোট করে নেয়।'] },
            mistakes: [['A LazyColumn inside a scrolling Column.', 'Scroll করা যায় এমন একটি Column-এর ভেতরে LazyColumn রাখা।'], ['Sorting the whole list in every row.', 'প্রতিটি সারিতে পুরো তালিকা সাজানো।']],
            task: ['Show 5,000 made-up trips with Column, then with LazyColumn. Compare the time to open and the memory.', 'বানানো ৫,০০০টি ট্রিপ একবার Column দিয়ে, আরেকবার LazyColumn দিয়ে দেখান। খুলতে কত সময় আর কত মেমোরি লাগে, মিলিয়ে দেখুন।'], link: 'perf',
            quiz: [{ q: ['2,000 messages. Which one?', '২,০০০ বার্তা। কোনটি নেবেন?'], right: 'LazyColumn', wrong: ['Column', 'Row'], why: ['It builds only the rows that are seen.', 'শুধু দেখা যাওয়া সারি বানায়।'] },
                { q: ['What is a good key for a row?', 'সারির জন্য ভালো key কোনটি?'], right: ['The id of the trip', 'Trip-এর id'], wrong: [['The position', 'অবস্থান'], ['The present time', 'এখনকার সময়']], why: ['It stays the same when rows move.', 'সারি সরলেও id একই থাকে।'] }] },
        { id: 'app-size-data', title: ['Small app, small data', 'ছোট অ্যাপ, কম ডেটা'], min: 20,
            idea: [['Many people have a phone with little free space and buy data by the megabyte. A small app is installed more easily and is not the first to be deleted. An app bundle (AAB) gives each phone only the parts it needs.', 'অনেকের ফোনে জায়গা কম, আর ইন্টারনেট কেনেন মেগাবাইট হিসাবে। অ্যাপ ছোট হলে মানুষ সহজে ইনস্টল করেন, আর জায়গা খালি করার সময় সবার আগে সেটি মুছে ফেলেন না। App bundle (AAB) দিলে প্রতিটি ফোন শুধু নিজের দরকারি অংশটুকু পায়।'],
                ['Shrink the code with R8, use WebP and vector pictures, and remove libraries you no longer use. For data: ask for less, keep what you have, load large photos only on wifi if the person wants that.', 'R8 দিয়ে কোড ছোট করুন, ছবির জন্য WebP আর vector ব্যবহার করুন, আর যেসব লাইব্রেরি আর লাগে না সেগুলো বাদ দিন। মানুষের ডেটাও বাঁচান: কম আনুন, যা আছে তা রেখে দিন, আর কেউ চাইলে বড় ছবি শুধু wifi-তে আনুন।']],
            example: { code: `android { buildTypes { release {
    isMinifyEnabled = true
    isShrinkResources = true
} } }

Build > Analyze APK:   res 41 %   dex 33 %   lib 20 %
-> one PNG background of 3 MB becomes a 90 KB WebP`, note: ['The numbers are an example. Look at the largest part of your own app first.', 'সংখ্যাগুলো শুধু উদাহরণ। আপনার অ্যাপে সবচেয়ে বড় অংশ কোনটি, আগে সেটি দেখুন।'] },
            mistakes: [['Turning on R8 and not testing the release build.', 'R8 চালু করার পরে release build-টি আর পরীক্ষা করে না দেখা।'], ['Asking the server for the full list every ten seconds.', 'প্রতি দশ সেকেন্ডে পুরো তালিকা চাওয়া।']],
            task: ['Open Analyze APK on your app. Make the largest file smaller and note the size before and after.', 'আপনার অ্যাপে Analyze APK খুলুন। সবচেয়ে বড় ফাইলটি ছোট করুন, আর আগে কত ছিল, পরে কত হলো তা লিখুন।'], link: 'perf',
            quiz: [{ q: ['What does an app bundle do?', 'App bundle কী করে?'], right: ['Each phone gets only the parts it needs', 'প্রতি ফোন শুধু দরকারি অংশ পায়'], wrong: [['It joins two apps', 'দুটি অ্যাপ জোড়ে'], ['It hides the code', 'কোড লুকায়']], why: ['The store builds a fitting package.', 'Store মানানসই package বানিয়ে দেয়।'] },
                { q: ['First step to a smaller app?', 'অ্যাপ ছোট করার প্রথম কাজ?'], right: ['Look at what is largest', 'কোনটি সবচেয়ে বড় দেখা'], wrong: [['Shorten the names', 'নাম ছোট করা'], ['Remove the tests', 'টেস্ট সরানো']], why: ['Tests and names are not the weight.', 'টেস্ট বা নামের কারণে অ্যাপের মাপ বাড়ে না।'] }] }
    ],
    'test-release': [
        { id: 'test-mobile', title: ['Test the rules, then the screens', 'আগে নিয়ম, পরে স্ক্রিন পরীক্ষা'], min: 25,
            idea: [['Rules such as fares and limits live in plain functions and ViewModels. Test these on your computer: hundreds in seconds. Then a few tests that tap through the app on an emulator, for the paths that matter most.', 'ভাড়া বা সীমার মতো নিয়মগুলো থাকে সাধারণ function আর ViewModel-এ। এগুলোর test চালান নিজের কম্পিউটারে, কয়েক সেকেন্ডেই শত শত হয়ে যায়। এরপর সবচেয়ে জরুরি পথগুলোর জন্য অল্প কয়েকটি test রাখুন, যেগুলো emulator-এ অ্যাপটি চেপে চেপে দেখে।'],
                ['In tests use a fake repository that you control: it can answer, be empty or fail. That is how you see the error screen on purpose. Then check by hand what no test sees: turning, large text, dark mode, a call.', 'Test-এ একটি নকল repository ব্যবহার করুন, যেটি আপনার কথায় চলে। সে উত্তর দিতে পারে, খালি থাকতে পারে, আবার ব্যর্থও হতে পারে। এভাবেই ইচ্ছামতো এরর স্ক্রিনটি আনা যায়। আর test যা দেখে না, তা নিজের হাতে দেখুন: ফোন ঘোরানো, বড় অক্ষর, dark mode, মাঝখানে কল।']],
            example: { code: `@Test fun noMoreThanFourSeats() {
    val model = CartViewModel(SavedStateHandle())
    repeat(10) { model.add() }
    assertEquals(4, model.seats.value)
}

@Test fun showsRetryWhenOffline() {
    rule.setContent { TripScreen(repo = FailingRepo()) }
    rule.onNodeWithText("Try again").assertIsDisplayed()
}`, note: ['The first runs on your computer, the second on a phone or emulator.', 'প্রথমটি চলে কম্পিউটারেই, আর দ্বিতীয়টি চালাতে ফোন বা emulator লাগে।'] },
            mistakes: [['Tests that need the real server.', 'আসল সার্ভার ছাড়া চলে না, এমন টেস্ট।'], ['No test for the error screen.', 'এরর স্ক্রিনের কোনো টেস্ট না থাকা।']],
            task: ['Write three tests for your most important rule and one for the error screen. Break the rule. Do they notice?', 'আপনার সবচেয়ে জরুরি নিয়মটির জন্য তিনটি test, আর এরর স্ক্রিনের জন্য একটি test লিখুন। এবার নিয়মটি ইচ্ছা করে ভেঙে দেখুন, test কি তা ধরতে পারে?'], link: 'compose',
            quiz: [{ q: ['Which test is fastest?', 'কোন টেস্ট সবচেয়ে দ্রুত?'], right: ['A plain function on the computer', 'কম্পিউটারে সাধারণ ফাংশনের'], wrong: [['A tap test on an emulator', 'Emulator-এ চাপ দেওয়ার'], ['A test with the real server', 'আসল সার্ভারসহ']], why: ['No phone has to start.', 'কোনো ফোন চালু করতে হয় না।'] },
                { q: ['How do you see the error screen in a test?', 'টেস্টে এরর স্ক্রিন দেখবেন কীভাবে?'], right: ['With a fake repository that fails', 'ব্যর্থ হয় এমন নকল repository দিয়ে'], wrong: [['Wait for bad internet', 'খারাপ ইন্টারনেটের অপেক্ষায়'], ['It is impossible', 'সম্ভব নয়']], why: ['You decide when it fails.', 'কখন ব্যর্থ হবে, আপনি ঠিক করেন।'] }] },
        { id: 'read-stack-trace', title: ['Read a crash', 'ক্র্যাশ পড়তে শিখুন'], min: 20,
            idea: [['A stack trace is a list of calls at the moment of the crash. The first line names the error. Go down to the first line with your own package: that is where to look. "Caused by" further down is often the real reason.', 'ক্র্যাশের মুহূর্তে কোন function কাকে ডেকেছিল, stack trace হলো তার তালিকা। প্রথম লাইনে থাকে এররের নাম। এরপর নিচে নামতে নামতে প্রথম যে লাইনে আপনার নিজের package-এর নাম আছে, সেখানেই খুঁজুন। আরও নিচে “Caused by” থাকলে, আসল কারণটি প্রায়ই সেখানে।'],
                ['A tool such as Crashlytics collects crashes of real people: how many, which phone, which version. Repair first what hits most people. Upload the mapping file from R8, or the names are only a, b and c.', 'Crashlytics-এর মতো টুল আসল মানুষের ফোনে হওয়া ক্র্যাশগুলো জমা করে: কতজনের, কোন ফোনে, কোন ভার্সনে। যেটিতে সবচেয়ে বেশি মানুষ ভুগছেন, সেটি আগে সারান। R8-এর mapping ফাইলটিও আপলোড করুন, নইলে নামের জায়গায় শুধু a, b আর c দেখবেন।']],
            example: { code: `java.lang.IndexOutOfBoundsException: Index 3, Size 3
    at java.util.ArrayList.get(ArrayList.java:437)
    at com.example.ticket.SeatMap.label(SeatMap.kt:28)   <- start here
    at com.example.ticket.SeatScreenKt.SeatScreen(SeatScreen.kt:54)

Size 3 has the places 0, 1, 2. Someone asked for place 3.`, note: ['ArrayList is not broken. It was asked for something that does not exist.', 'ArrayList-এর কোনো দোষ নেই। তার কাছে এমন কিছু চাওয়া হয়েছে, যা তার ভেতরে নেই।'] },
            mistakes: [['Wrapping everything in try and catch to hide it.', 'ক্র্যাশ লুকানোর জন্য সবকিছু try-catch-এর ভেতরে ঢুকিয়ে দেওয়া।'], ['Repairing the crash you saw instead of the one most people have.', 'বেশি মানুষ যে ক্র্যাশে ভুগছেন তা ফেলে রেখে, নিজের চোখে পড়া ক্র্যাশটি আগে সারানো।']],
            task: ['Cause three different crashes in a test app. For each, write the error, your line and the real reason.', 'পরীক্ষার একটি অ্যাপে ইচ্ছা করে তিন রকম ক্র্যাশ ঘটান। প্রতিটির এররের নাম, নিজের কোডের লাইন আর আসল কারণ লিখুন।'], link: 'lifecycle',
            quiz: [{ q: ['Where do you start reading?', 'কোথা থেকে দেখা শুরু করবেন?'], right: ['The first line with my own package', 'নিজের package-এর প্রথম লাইন'], wrong: [['The last line', 'শেষ লাইন'], ['The code of ArrayList', 'ArrayList-এর কোড']], why: ['There your code made the call.', 'সেখানেই আপনার কোড কল করেছে।'] },
                { q: ['Crash A: 2 people. Crash B: 900 people. First?', 'Crash A হয়েছে ২ জনের, Crash B হয়েছে ৯০০ জনের। কোনটি আগে সারাবেন?'], right: 'B', wrong: ['A', ['The newest one', 'যেটি নতুন']], why: ['It helps most people.', 'এতে বেশি মানুষের উপকার।'] }] },
        { id: 'sign-publish', title: ['Sign it and put it in the store', 'Sign করে store-এ দেওয়া'], min: 25,
            idea: [['Your signing key proves that an update comes from you. Lose it or publish it and you have a serious problem. With Play App Signing, Google keeps the app key and you keep an upload key, which can be replaced.', 'আপডেটটি যে সত্যিই আপনার কাছ থেকে এসেছে, আপনার signing key সেটি প্রমাণ করে। Key হারালে বা অন্যের হাতে গেলে বড় বিপদ। Play App Signing-এ মূল key রাখে Google, আর আপনার কাছে থাকে একটি upload key, যেটি হারালে বদলানো যায়।'],
                ['A personal Google Play account made after 13 November 2023 must run a closed test first: at least 12 testers, for 14 days without a break. Then you ask for production access. So find your testers early. Checked on 27 December 2026; look at the page before you plan.', '১৩ নভেম্বর ২০২৩-এর পরে খোলা personal Google Play অ্যাকাউন্টে আগে একটি closed test চালাতে হয়: অন্তত ১২ জন টেস্টার, টানা ১৪ দিন। তারপর production access চাওয়া যায়। তাই টেস্টার আগেভাগেই খুঁজে রাখুন। তথ্যটি ২৭ ডিসেম্বর ২০২৬-এ দেখা হয়েছে, পরিকল্পনার আগে পেজটি আবার দেখে নিন।']],
            example: { code: `Before you press "Send for review"
[ ] versionCode is higher than the last one
[ ] tested as a release build on a real phone
[ ] privacy policy address works
[ ] data safety form matches what the app does
[ ] a test login for the reviewers
[ ] pictures and texts in English and Bangla
[ ] the key is backed up in two safe places`, note: ['A missing test login is a common and silly reason for a rejection.', 'পরীক্ষা করার জন্য একটি লগইন না দেওয়া খুব সাধারণ ভুল, অথচ সহজেই এড়ানো যায়।'] },
            mistakes: [['The keystore or its password in Git.', 'Keystore বা তার password Git-এ রাখা।'], ['Planning the launch for tomorrow with a new account.', 'নতুন অ্যাকাউন্ট খুলে কালই অ্যাপ ছাড়ার পরিকল্পনা করা।']],
            task: ['Fill in the list above for your app. Write the names of 15 people who could test for two weeks.', 'আপনার অ্যাপের জন্য ওপরের তালিকাটি পূরণ করুন। আর এমন ১৫ জনের নাম লিখুন, যাঁরা দুই সপ্তাহ অ্যাপটি পরীক্ষা করতে পারবেন।'], link: 'testers',
            quiz: [{ q: ['New personal account: how many testers and days?', 'নতুন personal অ্যাকাউন্টে কতজন টেস্টার লাগে, আর কত দিন?'], right: ['12 testers, 14 days', '১২ জন, ১৪ দিন'], wrong: [['2 testers, 1 day', '২ জন, ১ দিন'], ['100 testers, 1 year', '১০০ জন, ১ বছর']], why: ['They must stay in the test without a break.', 'মাঝে বাদ না দিয়ে থাকতে হয়।'] },
                { q: ['What does the signing key prove?', 'Signing key কী প্রমাণ করে?'], right: ['That the update comes from the same maker', 'আপডেট একই নির্মাতার'], wrong: [['That the app has no bugs', 'অ্যাপে বাগ নেই'], ['That the app is free', 'অ্যাপ ফ্রি']], why: ['Phones refuse an update with another key.', 'অন্য key হলে ফোন আপডেট নেয় না।'] }] },
        { id: 'staged-rollout', title: ['Roll out slowly and listen', 'ধীরে ছাড়ুন, শুনুন'], min: 20,
            idea: [['You cannot take an update back from a phone. So give it to 5 percent first and watch for a day or two: crashes, freezes, reviews. If it gets worse, stop the rollout and repair it with a higher version number.', 'আপডেট একবার ফোনে চলে গেলে আর ফিরিয়ে আনা যায় না। তাই আগে ৫ শতাংশ মানুষকে দিন, আর এক-দুই দিন দেখুন: ক্র্যাশ হচ্ছে কি না, আটকে যাচ্ছে কি না, রিভিউতে কী লিখছেন। অবস্থা খারাপ হলে ছাড়া থামান, তারপর সারিয়ে আরও বড় ভার্সন নম্বর দিয়ে দিন।'],
                ['Some people never update. Your server must understand old versions for months. Keep a small, polite "please update" for the day when an old one really cannot go on. Answer reviews kindly: a repaired one-star review often becomes four.', 'কেউ কেউ কখনোই আপডেট করেন না। তাই আপনার সার্ভারকে মাসের পর মাস পুরোনো ভার্সনের কথাও বুঝতে হবে। যেদিন পুরোনোটি সত্যিই আর চলবে না, সেদিনের জন্য ছোট, ভদ্র একটি “আপডেট করুন” বার্তা রাখুন। রিভিউয়ের উত্তর দিন সুন্দরভাবে। সমস্যা সারালে এক তারা প্রায়ই চার তারা হয়ে যায়।']],
            example: { code: `Day 1   5 %   crash-free people 99.6 %   (before 99.5 %)   go on
Day 2  20 %   crash-free people 98.1 %                       STOP
        cause: Android 9, camera
Day 3   5 %   version 42, fixed          99.6 %             go on
Day 6 100 %`, note: ['Made-up numbers. With 20 percent instead of all, four of five people never saw the bug.', 'সংখ্যাগুলো বানানো। সবাইকে না দিয়ে ২০ শতাংশে থেমে থাকায় প্রতি পাঁচজনের চারজন বাগটির মুখেই পড়েননি।'] },
            mistakes: [['100 percent on Thursday evening.', 'বৃহস্পতিবার সন্ধ্যায়, ছুটির ঠিক আগে, একবারে ১০০ শতাংশ মানুষকে আপডেট দিয়ে দেওয়া।'], ['Changing the API so that last month\'s app stops working.', 'API এমনভাবে বদলানো যে গত মাসের অ্যাপটিও আর চলে না।']],
            task: ['Write your rollout plan: steps, how long to wait, and the exact number at which you stop.', 'আপনার অ্যাপ ছাড়ার পরিকল্পনা লিখুন: কোন ধাপে কত শতাংশ, কতক্ষণ অপেক্ষা করবেন, আর ঠিক কোন সংখ্যা দেখলে থামবেন।'], link: 'play',
            quiz: [{ q: ['Crashes rise at 20 percent. First step?', '২০ শতাংশে ক্র্যাশ বাড়ল। প্রথম কাজ?'], right: ['Stop the rollout', 'ছাড়া থামানো'], wrong: [['Go to 100 percent', '১০০ শতাংশে যাওয়া'], ['Delete the app from phones', 'ফোন থেকে অ্যাপ মোছা']], why: ['No more people get the bad version.', 'আর কেউ খারাপ ভার্সন পান না।'] },
                { q: ['Why must the server know old versions?', 'সার্ভারকে কেন অ্যাপের পুরোনো ভার্সনগুলোও বুঝতে হয়?'], right: ['Many people update late or never', 'অনেকে দেরিতে আপডেট করেন, কেউ করেনই না'], wrong: [['The store demands it', 'Store এটি চায়'], ['Old versions are faster', 'পুরোনো ভার্সন দ্রুত']], why: ['You cannot force every phone.', 'সব ফোনে জোর করা যায় না।'] }] }
    ]
});
