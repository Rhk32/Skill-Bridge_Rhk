// Lessons of the mobile sector. Format: careers/sector-lessons.js.
SectorLessons.add('mobile', {
    'choose-path': [
        { id: 'native-or-cross', title: ['Native or cross-platform?', 'Native, না cross-platform?'], min: 15,
            idea: [['Native means one app for each system: Kotlin with Jetpack Compose for Android, Swift with SwiftUI for iPhone. New features arrive there first. Cross-platform means mostly one code for both: Flutter uses Dart, React Native uses JavaScript.', 'Native মানে প্রতিটি system-এর জন্য আলাদা অ্যাপ: Android-এ Kotlin ও Jetpack Compose, iPhone-এ Swift ও SwiftUI। নতুন সুবিধা আগে এখানেই আসে। Cross-platform মানে মোটামুটি এক কোডে দুটি অ্যাপ: Flutter-এ Dart, React Native-এ JavaScript।'],
                ['Look at what you have. A Windows laptop can build Android apps, but an iPhone app needs a Mac in the end. Do you know React? Then React Native is close. Choose one and stay for six months. The ideas, such as state and lifecycle, are the same everywhere.', 'আপনার হাতে কী আছে দেখুন। Windows ল্যাপটপে Android অ্যাপ হয়, কিন্তু iPhone অ্যাপ শেষ পর্যন্ত বানাতে Mac লাগে। React জানেন? তাহলে React Native কাছাকাছি। একটি বেছে ছয় মাস সেটিতেই থাকুন। State বা lifecycle-এর মতো মূল ধারণা সবখানে একই।']],
            example: { code: `You have                         A sensible first choice
Windows laptop, Android phone    Kotlin + Compose
Mac and iPhone                   Swift + SwiftUI
React experience                 React Native
Two apps, a team of two          Flutter or React Native`, note: ['This is our advice, not a rule. Look at the job adverts near you too.', 'এটি আমাদের পরামর্শ, নিয়ম নয়। আপনার এলাকার চাকরির বিজ্ঞাপনও দেখুন।'] },
            mistakes: [['Learning three frameworks in three months.', 'তিন মাসে তিনটি framework ধরতে যাওয়া।'], ['Thinking cross-platform means no work for each system. Permissions and stores stay different.', 'ভাবা যে cross-platform হলে আলাদা কিছু করতে হয় না। Permission ও store আলাদাই থাকে।']],
            task: ['Choose your path and write three reasons. Then install the tools and run the sample app today.', 'আপনার পথ বেছে তিনটি কারণ লিখুন। তারপর টুল বসিয়ে আজই নমুনা অ্যাপটি চালান।'], link: 'compose',
            quiz: [{ q: ['Which tools build a native Android app?', 'Native Android অ্যাপ কী দিয়ে হয়?'], right: 'Kotlin + Jetpack Compose', wrong: ['Swift + SwiftUI', 'Dart + Flutter'], why: ['Swift is for Apple, Flutter is cross-platform.', 'Swift Apple-এর জন্য, Flutter cross-platform।'] },
                { q: ['What do you need in the end for an iPhone app?', 'iPhone অ্যাপের জন্য শেষে কী লাগে?'], right: ['A Mac, your own or in the cloud', 'Mac, নিজের বা cloud-এর'], wrong: [['An Android phone', 'Android ফোন'], ['A web server', 'Web server']], why: ['Apple\'s build tools run on macOS.', 'Apple-এর build টুল macOS-এ চলে।'] }] },
        { id: 'kotlin-basics', title: ['The language in one hour', 'এক ঘণ্টায় ভাষাটা'], min: 30,
            idea: [['Kotlin reads almost like a sentence. val is a name that stays, var one that changes. A function says what goes in and what comes out. A data class holds the facts of one thing, and you get printing, comparing and copying free.', 'Kotlin পড়তে প্রায় বাক্যের মতো। val-এর মান বদলায় না, var-এর বদলায়। Function বলে কী ঢোকে আর কী বের হয়। data class একটি জিনিসের তথ্য রাখে, সঙ্গে ছাপা, মেলানো ও কপি করার কাজ এমনিতেই পাওয়া যায়।'],
                ['when is a stronger if: it checks each case and can give back a value. Lists have map and filter, as in JavaScript. Swift and Dart look different, but have the same tools: let and var, struct or class, switch, map.', 'when হলো আরও শক্তিশালী if: প্রতিটি ঘটনা দেখে, মানও ফেরত দেয়। List-এ JavaScript-এর মতোই map ও filter আছে। Swift আর Dart দেখতে আলাদা, তবে একই জিনিস আছে: let ও var, struct বা class, switch, map।']],
            example: { code: `data class Trip(val to: String, val fare: Int, val seats: Int)

fun label(trip: Trip): String = when {
    trip.seats == 0 -> "Full"
    trip.seats < 5  -> "Only \${trip.seats} left"
    else            -> "\${trip.fare} taka"
}
val cheap = trips.filter { it.fare < 500 }.map { it.to }`, note: ['when gives back a text here, so you need no extra variable.', 'এখানে when নিজেই লেখা ফেরত দেয়, আলাদা variable লাগে না।'] },
            mistakes: [['Using var everywhere. Start with val.', 'সব জায়গায় var লেখা। শুরু করুন val দিয়ে।'], ['Copying code from a video without typing it yourself.', 'নিজে না লিখে ভিডিও থেকে কোড কপি করা।']],
            task: ['Do ten Kotlin Koans, or the same exercises in your language. Then write label() for a cinema seat.', 'Kotlin Koans-এর দশটি করুন, বা আপনার ভাষার একই রকম অনুশীলন। তারপর সিনেমার সিটের জন্য label() লিখুন।'], link: 'koans',
            quiz: [{ q: ['Which one cannot get a new value later?', 'কোনটিতে পরে নতুন মান বসে না?'], right: 'val', wrong: ['var', 'when'], why: ['val is set once.', 'val একবারই বসে।'] },
                { q: ['Trip("Sylhet", 700, 3): what does label give?', 'Trip("Sylhet", 700, 3) দিলে label কী দেয়?'], right: 'Only 3 left', wrong: ['700 taka', 'Full'], why: ['The first true case wins.', 'প্রথম যে শর্ত মেলে সেটিই নেয়।'] }] },
        { id: 'null-safety', title: ['Null safety: the value that may be missing', 'Null safety: যে মান না-ও থাকতে পারে'], min: 20,
            idea: [['Many crashes come from using something that is not there. Kotlin, Swift and Dart make you say it: String always has a text, String? may be null. The compiler does not let you use a String? before you have thought about null.', 'যা নেই তা ব্যবহার করতে গিয়েই অনেক অ্যাপ বন্ধ হয়ে যায়। Kotlin, Swift ও Dart আপনাকে আগেই বলতে বলে: String মানে লেখা আছেই, String? মানে না-ও থাকতে পারে। null-এর কথা না ভাবা পর্যন্ত compiler String? ব্যবহার করতে দেয় না।'],
                ['Three tools are enough. ?. goes on only if there is a value. ?: gives a replacement. if (x != null) opens a safe part. !! says "trust me", and if you are wrong, the app closes.', 'তিনটি জিনিসই যথেষ্ট। ?. মান থাকলে তবেই এগোয়। ?: বদলি মান দেয়। if (x != null) একটি নিরাপদ অংশ খোলে। !! মানে “আমাকে বিশ্বাস করো”, আর ভুল হলে অ্যাপ বন্ধ হয়ে যায়।']],
            example: { code: `val nickname: String? = user.nickname

Text(nickname?.trim()?.ifEmpty { null } ?: "Guest")

nickname!!.length   // crash when there is no nickname`, note: ['An empty name and a missing name both become Guest.', 'খালি নাম আর না থাকা নাম, দুটিই Guest হয়।'] },
            mistakes: [['Adding !! until the red line is gone.', 'লাল দাগ না যাওয়া পর্যন্ত !! বসানো।'], ['Showing "null" to people on the screen.', 'স্ক্রিনে মানুষকে “null” দেখানো।']],
            task: ['Take a JSON answer with a missing field. Write the class for it and decide for every field: required or not?', 'একটি ঘর নেই এমন JSON উত্তর নিন। তার class লিখুন আর প্রতিটি ঘরের জন্য ঠিক করুন: থাকতেই হবে, না হলেও চলবে?'], link: 'koans',
            quiz: [{ q: ['val city: String? = null. What is city ?: "Dhaka"?', 'val city: String? = null। city ?: "Dhaka" কত?'], right: '"Dhaka"', wrong: ['null', ['A crash', 'অ্যাপ বন্ধ']], why: ['?: gives the replacement when there is null.', 'null হলে ?: বদলি মানটি দেয়।'] },
                { q: ['What is the danger of !!?', '!!-এর বিপদ কী?'], right: ['The app closes when the value is missing', 'মান না থাকলে অ্যাপ বন্ধ হয়'], wrong: [['It is slow', 'এটি ধীর'], ['It changes the value', 'মান বদলে দেয়']], why: ['You turned the protection off.', 'আপনি সুরক্ষাটা বন্ধ করে দিয়েছেন।'] }] },
        { id: 'emulator-phone', title: ['Emulator, real phone and Logcat', 'Emulator, আসল ফোন ও Logcat'], min: 20,
            idea: [['The emulator is good for trying sizes, languages and system versions quickly. But it runs on your fast computer. A real cheap phone shows the truth about speed, battery, camera and your own thumb.', 'Emulator দিয়ে নানা মাপ, ভাষা ও version দ্রুত দেখা যায়। কিন্তু এটি চলে আপনার দ্রুত কম্পিউটারে। গতি, ব্যাটারি, ক্যামেরা আর নিজের আঙুলের আসল অবস্থা বোঝা যায় সস্তা একটি আসল ফোনে।'],
                ['To use your phone, open the developer options, turn on USB debugging and connect it. When something goes wrong, Logcat shows what the phone says. Filter by your app and look for the red lines marked E.', 'নিজের ফোনে চালাতে developer options খুলে USB debugging চালু করুন, তারপর জোড়া দিন। কিছু ভুল হলে Logcat-এ দেখা যায় ফোন কী বলছে। নিজের অ্যাপ বেছে নিন, তারপর E লেখা লাল লাইন খুঁজুন।']],
            example: { code: `Log.d("Ticket", "seats loaded: \${seats.size}")

Logcat filter:  package:mine level:error
E  FATAL EXCEPTION: main
   java.lang.NumberFormatException: For input string: ""
   at com.example.ticket.FareKt.fare(Fare.kt:14)`, note: ['The last line names your file and the line: Fare.kt, 14.', 'শেষ লাইনে আপনার ফাইল আর লাইন নম্বর আছে: Fare.kt, ১৪।'] },
            mistakes: [['Testing only on one emulator with perfect internet.', 'শুধু একটি emulator-এ, ভালো internet দিয়ে পরীক্ষা করা।'], ['Leaving logs with phone numbers or tokens in the released app.', 'ছাড়া অ্যাপের log-এ ফোন নম্বর বা token রেখে দেওয়া।']],
            task: ['Run the same app on an emulator and on the slowest phone in your home. Write down three differences.', 'একই অ্যাপ emulator-এ আর বাড়ির সবচেয়ে ধীর ফোনে চালান। তিনটি তফাত লিখুন।'], link: 'compose',
            quiz: [{ q: ['Where do you see why the app closed?', 'অ্যাপ কেন বন্ধ হলো, কোথায় দেখবেন?'], right: 'Logcat', wrong: ['Gradle', ['The app icon', 'অ্যাপের icon']], why: ['It holds the error and the stack trace.', 'সেখানে error আর stack trace থাকে।'] },
                { q: ['What can only a real phone show you well?', 'কোনটি আসল ফোনেই ভালো বোঝা যায়?'], right: ['Real speed and battery use', 'আসল গতি আর ব্যাটারি খরচ'], wrong: [['A different language', 'অন্য ভাষা'], ['A larger screen', 'বড় স্ক্রিন']], why: ['The emulator borrows the power of your computer.', 'Emulator আপনার কম্পিউটারের শক্তি ধার নেয়।'] }] }
    ],
    ui: [
        { id: 'declarative-ui', title: ['Describe the screen, do not push it around', 'স্ক্রিনের বর্ণনা দিন, নিজে ঠেলবেন না'], min: 25,
            idea: [['In Compose, SwiftUI, Flutter and React Native you write a function: for this state the screen looks like this. When the state changes, the framework runs the function again and changes only what is different.', 'Compose, SwiftUI, Flutter ও React Native-এ আপনি একটি function লেখেন: এই অবস্থায় স্ক্রিন এমন। অবস্থা বদলালে framework function-টি আবার চালায়, আর যা আলাদা শুধু তাই বদলায়।'],
                ['So the function must be calm: no network calls, no changes to other things, because it can run many times. Let state come down as input and let events go up as functions. Then every part can be shown in a preview.', 'তাই function শান্ত হতে হবে: ভেতরে network call নয়, অন্য কিছু বদলানো নয়, কারণ এটি অনেকবার চলতে পারে। অবস্থা নিচে আসুক input হয়ে, ঘটনা ওপরে যাক function হয়ে। তাহলে প্রতিটি অংশ preview-তেও দেখা যায়।']],
            example: { code: `@Composable
fun SeatPicker(count: Int, onChange: (Int) -> Unit) {
    Row {
        Button(onClick = { onChange(count - 1) }, enabled = count > 1) { Text("-") }
        Text("$count seats")
        Button(onClick = { onChange(count + 1) }) { Text("+") }
    }
}`, note: ['SeatPicker owns nothing. It shows count and reports taps.', 'SeatPicker নিজে কিছু রাখে না। count দেখায় আর চাপের খবর দেয়।'] },
            mistakes: [['Loading data directly in the drawing function.', 'আঁকার function-এই data আনা।'], ['A normal variable instead of remembered state. It starts again on every run.', 'State-এর বদলে সাধারণ variable। প্রতিবার চলার সময় আবার শুরু হয়।']],
            task: ['Build SeatPicker and use it twice on one screen: adults and children. Show the total fare below.', 'SeatPicker বানিয়ে এক স্ক্রিনে দুবার ব্যবহার করুন: বড় ও শিশু। নিচে মোট ভাড়া দেখান।'], link: 'flutter',
            quiz: [{ q: ['The number of seats changes. What do you do to the text on the screen?', 'সিটের সংখ্যা বদলাল। স্ক্রিনের লেখায় কী করবেন?'], right: ['Nothing, it follows the state', 'কিছু না, state বদলালেই লেখা বদলায়'], wrong: [['Find it and set new text', 'খুঁজে নতুন লেখা বসাব'], ['Open the screen again', 'স্ক্রিন আবার খুলব']], why: ['The function describes the screen for every state.', 'Function-এ প্রতিটি অবস্থার স্ক্রিন লেখা আছে।'] },
                { q: ['Why no network call in the drawing function?', 'আঁকার function-এ network call নয় কেন?'], right: ['It may run many times', 'এটি অনেকবার চলতে পারে'], wrong: [['It has no internet', 'এর internet নেই'], ['It is too short', 'এটি খুব ছোট']], why: ['You would load the data again and again.', 'বারবার data আনা হতে থাকবে।'] }] },
        { id: 'layout-modifiers', title: ['Rows, columns and sizes that adapt', 'Row, column আর মানিয়ে নেওয়া মাপ'], min: 20,
            idea: [['Almost every screen is a mix of three boxes: Column stacks, Row puts side by side, Box lays on top. weight shares the free space, padding makes room. The order of modifiers matters: padding before background is not the same as after.', 'প্রায় সব স্ক্রিন তিন ধরনের বাক্সের মিশ্রণ: Column ওপর-নিচে, Row পাশাপাশি, Box একটির ওপর আরেকটি। weight ফাঁকা জায়গা ভাগ করে, padding ফাঁক দেয়। Modifier-এর ক্রম জরুরি: background-এর আগে আর পরে padding এক নয়।'],
                ['dp keeps the same size on every screen density. sp also grows with the text size that the person chose. So sp for text, dp for the rest, and no fixed heights around text. Bangla letters need a bit more line height.', 'dp সব স্ক্রিনে প্রায় একই মাপ রাখে। sp মানুষের বেছে নেওয়া লেখার মাপের সঙ্গেও বাড়ে। তাই লেখায় sp, বাকিতে dp, আর লেখার চারপাশে বাঁধা height নয়। বাংলা অক্ষরের জন্য লাইনের উচ্চতা একটু বেশি লাগে।']],
            example: { code: `Row(Modifier.fillMaxWidth().padding(16.dp)) {
    Column(Modifier.weight(1f)) {
        Text(trip.to, fontSize = 18.sp)
        Text(trip.time, fontSize = 14.sp)
    }
    Text("\${trip.fare} taka", fontSize = 18.sp)
}`, note: ['The left part takes what is left. A long name wraps and the price stays visible.', 'বাঁ দিক বাকি জায়গা নেয়। লম্বা নাম পরের লাইনে যায়, দাম দেখাই যায়।'] },
            mistakes: [['Text in dp, so it ignores the settings of the person.', 'লেখার মাপ dp-তে দেওয়া। মানুষের setting তখন কাজ করে না।'], ['Testing only with short English words.', 'শুধু ছোট ইংরেজি শব্দ দিয়ে দেখা।']],
            task: ['Build a bus ticket card. Test it with the largest text setting, a very long name, and in Bangla.', 'বাসের টিকিটের একটি card বানান। সবচেয়ে বড় লেখা, খুব লম্বা নাম আর বাংলা দিয়ে পরীক্ষা করুন।'], link: 'composeadapt',
            quiz: [{ q: ['Which unit for text?', 'লেখার জন্য কোন একক?'], right: 'sp', wrong: ['dp', 'px'], why: ['It follows the text size setting of the person.', 'মানুষের লেখার মাপের setting মেনে চলে।'] },
                { q: ['Two children with weight 1 and 3 in 400 dp. The second gets', '৪০০ dp-তে weight 1 ও 3। দ্বিতীয়টি পায়'], right: '300 dp', wrong: ['100 dp', '133 dp'], why: ['Three of four shares.', 'চার ভাগের তিন ভাগ।'] }] },
        { id: 'touch-safe', title: ['Thumbs, notches and everyone', 'আঙুল, notch আর সব মানুষ'], min: 20,
            idea: [['Android advises tap areas of at least 48 by 48 dp, Apple 44 by 44 points. The icon may be small, the area around it not. Keep buttons away from the camera cut-out and the gesture bar with safe area padding.', 'Android চাপার জায়গা অন্তত ৪৮ × ৪৮ dp রাখতে বলে, Apple বলে ৪৪ × ৪৪ point। Icon ছোট হতে পারে, চারপাশের চাপার জায়গা নয়। Safe area padding দিয়ে ক্যামেরার কাটা অংশ আর নিচের gesture bar থেকে বোতাম দূরে রাখুন।'],
                ['People also use TalkBack and VoiceOver. Give every icon button a description that says what it does: "Delete trip", not "bin icon". Let a decoration have none. Read the row as one sentence by joining its parts.', 'অনেকে TalkBack ও VoiceOver ব্যবহার করেন। প্রতিটি icon বোতামে কাজটি লিখুন: “Trip মুছুন”, “ঝুড়ির icon” নয়। শুধু সাজানোর ছবিতে কিছু লাগে না। এক সারির অংশগুলো জুড়ে এক বাক্যে শোনান।']],
            example: { code: `IconButton(onClick = onDelete) {          // 48 dp by itself
    Icon(Icons.Default.Delete, contentDescription = "Delete trip to $to")
}

Column(Modifier.safeDrawingPadding()) { ... }

Row(Modifier.semantics(mergeDescendants = true) {}) { ... }`, note: ['With the name of the place, ten delete buttons no longer sound the same.', 'জায়গার নাম থাকলে দশটি Delete বোতাম আর একই রকম শোনায় না।'] },
            mistakes: [['A 24 dp heart that people miss three times.', '২৪ dp-র ছোট হৃদয়, তিনবার চাপলেও লাগে না।'], ['contentDescription = "image".', 'contentDescription = "image" লেখা।']],
            task: ['Turn on TalkBack and book a trip in your own app with closed eyes. Note every place where you are lost.', 'TalkBack চালু করে চোখ বন্ধ রেখে নিজের অ্যাপে একটি trip book করুন। যেখানে হারিয়ে যান, লিখে রাখুন।'], link: 'a11y',
            quiz: [{ q: ['Smallest advised tap area on Android?', 'Android-এ চাপার জায়গা কমপক্ষে কত?'], right: '48 × 48 dp', wrong: ['24 × 24 dp', '12 × 12 dp'], why: ['Smaller areas are easy to miss.', 'ছোট হলে আঙুল সহজে ফসকে যায়।'] },
                { q: ['Best description for a trash button?', 'ঝুড়ির বোতামের ভালো বর্ণনা?'], right: ['Delete trip to Sylhet', 'সিলেটের trip মুছুন'], wrong: [['Trash icon', 'ঝুড়ির icon'], ['Button', 'বোতাম']], why: ['It says what will happen.', 'চাপলে কী হবে তা বলে।'] }] },
        { id: 'navigation', title: ['Moving between screens', 'এক স্ক্রিন থেকে আরেক স্ক্রিন'], min: 25,
            idea: [['Screens lie on a stack, like plates. Opening a detail puts one on top, Back takes it away. The main areas, three to five of them, go in a bar at the bottom, and each remembers where it was.', 'স্ক্রিনগুলো থালার মতো একটির ওপর একটি থাকে। বিস্তারিত খুললে ওপরে একটি বসে, Back চাপলে সরে যায়। মূল তিন থেকে পাঁচটি জায়গা থাকে নিচের bar-এ, আর প্রতিটি মনে রাখে আপনি কোথায় ছিলেন।'],
                ['Send only an id to the next screen, not the whole object. The next screen loads the newest data itself. After a login or a payment, take that screen off the stack, so Back does not lead there again.', 'পরের স্ক্রিনে শুধু id পাঠান, পুরো object নয়। সেখানে নতুন data নিজেই আসবে। Login বা টাকা দেওয়ার পরে সেই স্ক্রিন সরিয়ে দিন, যেন Back চাপলে আবার সেখানে না যায়।']],
            example: { code: `NavHost(nav, startDestination = "trips") {
    composable("trips") {
        TripList(onOpen = { id -> nav.navigate("trip/$id") })
    }
    composable("trip/{id}") { entry ->
        TripScreen(id = entry.arguments!!.getString("id")!!)
    }
}
nav.navigate("ticket") { popUpTo("pay") { inclusive = true } }`, note: ['The last line opens the ticket and removes the pay screen below it.', 'শেষ লাইনটি টিকিট খোলে আর নিচের pay স্ক্রিন সরিয়ে দেয়।'] },
            mistakes: [['Breaking the Back button with your own ideas.', 'নিজের মতো করে Back বোতামের কাজ বদলে দেওয়া।'], ['A menu behind three lines for only three places.', 'মাত্র তিনটি জায়গার জন্য লুকানো menu রাখা।']],
            task: ['Draw the stack of a shopping app after: home, product, cart, pay, done. What should Back show at the end?', 'দোকানের অ্যাপের stack আঁকুন: home, product, cart, pay, done। শেষে Back চাপলে কী দেখানো উচিত?'], link: 'compose',
            quiz: [{ q: ['What do you pass to the detail screen?', 'বিস্তারিত স্ক্রিনে কী পাঠাবেন?'], right: ['The id', 'Id'], wrong: [['The whole list', 'পুরো তালিকা'], ['A picture of the row', 'সারির ছবি']], why: ['The screen can load the fresh data.', 'স্ক্রিন নিজেই তাজা data আনতে পারে।'] },
                { q: ['After paying, Back should not open the pay screen. You', 'টাকা দেওয়ার পরে Back যেন pay স্ক্রিন না খোলে। আপনি'], right: ['take it off the stack', 'সেটি stack থেকে সরাবেন'], wrong: [['turn off Back', 'Back বন্ধ করবেন'], ['close the app', 'অ্যাপ বন্ধ করবেন']], why: ['Then Back goes to a useful place.', 'তখন Back কাজের জায়গায় নেয়।'] }] }
    ],
    lifecycle: [
        { id: 'lifecycle-callbacks', title: ['The life of a screen', 'একটি স্ক্রিনের জীবন'], min: 20,
            idea: [['Your app is a guest on the phone. A call comes in, the person looks at a message, the system needs memory. Each time your screen is told: created, started, resumed, then paused, stopped, destroyed.', 'আপনার অ্যাপ ফোনে একজন অতিথি। কল আসে, মানুষ বার্তা দেখেন, system-এর memory লাগে। প্রতিবার আপনার স্ক্রিন খবর পায়: created, started, resumed, তারপর paused, stopped, destroyed।'],
                ['Resumed means in front and usable. Stopped means nobody sees it. After that the system may close your app without another word. So save drafts at the latest in stopped, and start the camera only when you are seen.', 'Resumed মানে সামনে আছে, ব্যবহার করা যাচ্ছে। Stopped মানে কেউ দেখছে না। এর পরে system কিছু না বলেই অ্যাপ বন্ধ করতে পারে। তাই draft সেভ করুন stopped-এর মধ্যেই, আর ক্যামেরা চালু করুন শুধু দেখা গেলে।']],
            example: { code: `open the app          onCreate  onStart  onResume
a call covers it      onPause   onStop
back again            onStart   onResume
turn the phone        onPause onStop onDestroy  onCreate onStart onResume

LifecycleEventEffect(Lifecycle.Event.ON_STOP) { saveDraft() }`, note: ['Turning the phone builds a new screen. That is why typed text can disappear.', 'ফোন ঘোরালে স্ক্রিন নতুন করে তৈরি হয়। তাই লেখা হারিয়ে যেতে পারে।'] },
            mistakes: [['Saving only in onDestroy. It may never be called.', 'শুধু onDestroy-তে সেভ করা। সেটি কখনো না-ও ডাকা হতে পারে।'], ['Testing without ever turning the phone or getting a call.', 'ফোন না ঘুরিয়ে, কল না এনে পরীক্ষা শেষ করা।']],
            task: ['Write a log line in each callback. Then lock the phone, turn it, open another app. Write down the order you see.', 'প্রতিটি callback-এ একটি log লিখুন। তারপর ফোন lock করুন, ঘোরান, অন্য অ্যাপ খুলুন। কোন ক্রমে আসে লিখুন।'], link: 'lifecycle',
            quiz: [{ q: ['The latest safe moment to save a draft?', 'Draft সেভের শেষ নিরাপদ সময়?'], right: 'onStop', wrong: ['onDestroy', ['When the phone restarts', 'ফোন আবার চালু হলে']], why: ['After onStop the system may end the app silently.', 'onStop-এর পরে system চুপচাপ অ্যাপ বন্ধ করতে পারে।'] },
                { q: ['The phone is turned. What happens by default on Android?', 'ফোন ঘোরালে Android-এ সাধারণত কী হয়?'], right: ['The screen is built again', 'স্ক্রিন আবার তৈরি হয়'], wrong: [['Nothing', 'কিছুই না'], ['The app is deleted', 'অ্যাপ মুছে যায়']], why: ['It may need a different layout.', 'তখন অন্য layout লাগতে পারে।'] }] },
        { id: 'where-state-lives', title: ['Where should this value live?', 'এই মান কোথায় থাকবে?'], min: 25,
            idea: [['Ask: what must it survive? A drawing: remember. Turning the phone: ViewModel or rememberSaveable. The system closing the app in the background: saved state, small things only. A restart of the phone: the database.', 'ভাবুন: কী হলেও এটি থাকতে হবে? শুধু আবার আঁকা: remember। ফোন ঘোরানো: ViewModel বা rememberSaveable। পেছনে থাকা অ্যাপ system বন্ধ করলে: saved state, শুধু ছোট জিনিস। ফোন আবার চালু: database।'],
                ['Put business values such as the cart into a ViewModel, and show them on the screen as read-only. The screen sends events, the ViewModel decides. So one place knows the truth, and you can test it without a phone.', 'Cart-এর মতো কাজের মান রাখুন ViewModel-এ, স্ক্রিনে শুধু পড়ার জন্য দিন। স্ক্রিন ঘটনা জানায়, ViewModel সিদ্ধান্ত নেয়। তাহলে সত্যিটা এক জায়গায় থাকে, আর ফোন ছাড়াই পরীক্ষা করা যায়।']],
            example: { code: `class CartViewModel(private val saved: SavedStateHandle) : ViewModel() {
    val seats = saved.getStateFlow("seats", 1)
    fun add() { if (seats.value < 4) saved["seats"] = seats.value + 1 }
}

val seats by model.seats.collectAsStateWithLifecycle()
SeatPicker(seats, onAdd = model::add)`, note: ['The rule "at most 4" lives in the ViewModel and not in a button.', '“সর্বোচ্চ ৪” নিয়মটি আছে ViewModel-এ, বোতামে নয়।'] },
            mistakes: [['Putting a big photo into saved state.', 'Saved state-এ বড় ছবি রাখা।'], ['The same value in the ViewModel and in the screen.', 'একই মান ViewModel আর স্ক্রিন, দুই জায়গায় রাখা।']],
            task: ['Turn on "Don\'t keep activities" in the developer options. Use your app for five minutes. What is lost?', 'Developer options-এ “Don\'t keep activities” চালু করুন। পাঁচ মিনিট নিজের অ্যাপ ব্যবহার করুন। কী হারায়?'], link: 'lifecycle',
            quiz: [{ q: ['A half written message must survive a restart of the phone. Where?', 'আধা লেখা বার্তা ফোন আবার চালু হলেও থাকতে হবে। কোথায় রাখবেন?'], right: ['In the database', 'Database-এ'], wrong: ['ViewModel', 'remember'], why: ['The others live in memory.', 'বাকিগুলো থাকে memory-তে।'] },
                { q: ['Which value may be only in remember?', 'কোনটি শুধু remember-এ রাখলেও চলে?'], right: ['Is this small card open?', 'ছোট card-টি খোলা কি না'], wrong: [['The cart', 'Cart'], ['The login', 'Login']], why: ['Nobody is hurt when it closes.', 'বন্ধ হয়ে গেলেও কারও ক্ষতি নেই।'] }] },
        { id: 'release-resources', title: ['Give back what you borrowed', 'যা নিয়েছেন, ফেরত দিন'], min: 20,
            idea: [['Camera, location, timers and sensors cost battery, and only one app can hold the camera. Start them when the screen is seen, stop them when it is not. Tie them to the lifecycle, so you cannot forget.', 'ক্যামেরা, location, timer আর sensor ব্যাটারি খায়। ক্যামেরা একসঙ্গে একটি অ্যাপই ধরে রাখতে পারে। স্ক্রিন দেখা গেলে চালু করুন, না গেলে বন্ধ। Lifecycle-এর সঙ্গে বেঁধে দিন, তাহলে ভুল হবে না।'],
                ['Work that must finish later, such as sending photos, goes to WorkManager. The system runs it when there is network and battery, even after a restart. On iPhone, background time is short and the system decides.', 'যে কাজ পরে শেষ হলেও চলে, যেমন ছবি পাঠানো, সেটি দিন WorkManager-কে। নেটওয়ার্ক আর ব্যাটারি থাকলে system সেটি চালায়, ফোন আবার চালু হওয়ার পরেও। iPhone-এ পেছনে কাজের সময় কম, আর কখন হবে তা system ঠিক করে।']],
            example: { code: `DisposableEffect(Unit) {
    val listener = LocationListener { place = it }
    manager.requestLocationUpdates(GPS_PROVIDER, 5_000L, 10f, listener)
    onDispose { manager.removeUpdates(listener) }
}

val upload = OneTimeWorkRequestBuilder<UploadWorker>()
    .setConstraints(Constraints(requiredNetworkType = NetworkType.CONNECTED))
    .build()`, note: ['Each start has its stop in the same block. That is easy to check. The location permission must be there first.', 'প্রতিটি শুরুর সঙ্গে একই জায়গায় শেষ আছে। তাই সহজে মেলানো যায়। আগে location-এর permission লাগবে।'] },
            mistakes: [['GPS every second for a weather app.', 'আবহাওয়ার অ্যাপে প্রতি সেকেন্ডে GPS।'], ['A service that runs for ever to check for news.', 'নতুন খবর দেখতে অনন্তকাল চলা service।']],
            task: ['Look at the battery page of your phone. Which app uses most in the background, and does it need to?', 'ফোনের ব্যাটারির পাতা দেখুন। পেছনে কোন অ্যাপ সবচেয়ে বেশি খায়? তার কি সত্যিই দরকার?'], link: 'lifecycle',
            quiz: [{ q: ['Photos must be sent even if the person closes the app. Use', 'অ্যাপ বন্ধ করলেও ছবি পাঠাতে হবে। ব্যবহার করবেন'], right: 'WorkManager', wrong: [['A timer on the screen', 'স্ক্রিনের timer'], ['An endless loop', 'অনন্ত loop']], why: ['The system runs it when it can.', 'সুযোগ হলে system এটি চালায়।'] },
                { q: ['When do you stop location updates?', 'Location নেওয়া কখন থামাবেন?'], right: ['When the screen is no longer seen', 'স্ক্রিন আর দেখা না গেলে'], wrong: [['Never', 'কখনো না'], ['When the battery is empty', 'ব্যাটারি শেষ হলে']], why: ['Nobody needs it then.', 'তখন কারও এটি লাগে না।'] }] }
    ],
    'data-offline': [
        { id: 'coroutines-network', title: ['Get data from the internet', 'Internet থেকে data আনা'], min: 30,
            idea: [['Network work must not block the main thread. A coroutine can pause and go on later, so the code still reads from top to bottom. Start it in the scope of the ViewModel: when the screen is gone for good, the work ends too.', 'Network-এর কাজ যেন main thread আটকে না রাখে। Coroutine থেমে পরে আবার চলতে পারে, তাই কোড ওপর থেকে নিচে পড়া যায়। ViewModel-এর scope-এ শুরু করুন: স্ক্রিন একেবারে চলে গেলে কাজও থামে।'],
                ['Think in states: loading, data, empty, error. A sealed type makes the compiler remind you of each one. On a phone, errors are normal: a lift, a tunnel, an empty data pack. Say what happened and offer another try.', 'অবস্থা দিয়ে ভাবুন: আসছে, data, খালি, error। sealed type দিলে compiler প্রতিটির কথা মনে করিয়ে দেয়। ফোনে error স্বাভাবিক: লিফট, সুড়ঙ্গ, data শেষ। কী হয়েছে বলুন, আবার চেষ্টার সুযোগ দিন।']],
            example: { code: `sealed interface Trips {
    data object Loading : Trips
    data class Ready(val items: List<Trip>) : Trips
    data object Failed : Trips
}

fun load() = viewModelScope.launch {
    _state.value = Trips.Loading
    _state.value = try { Trips.Ready(api.trips()) }
                   catch (e: IOException) { Trips.Failed }
}`, note: ['IOException means the network. An HTTP 500 needs its own catch.', 'IOException মানে নেটওয়ার্কের সমস্যা। HTTP 500-এর জন্য আলাদা catch লাগে।'] },
            mistakes: [['GlobalScope.launch. It lives longer than the screen.', 'GlobalScope.launch। এটি স্ক্রিনের চেয়েও বেশি সময় চলে।'], ['catch (e: Exception) {} with nothing inside.', 'ভেতরে কিছু না লিখে catch (e: Exception) {} দেওয়া।']],
            task: ['Show a list from a public API with all four states. Switch to flight mode in the middle of loading.', 'খোলা কোনো API থেকে চার অবস্থাসহ একটি তালিকা দেখান। আসার মাঝখানে flight mode চালু করুন।'], link: 'composenet',
            quiz: [{ q: ['Where do you start work that belongs to a screen?', 'স্ক্রিনের কাজ কোথায় শুরু করবেন?'], right: 'viewModelScope', wrong: ['GlobalScope', ['On the main thread with a loop', 'Main thread-এ loop দিয়ে']], why: ['It ends together with the ViewModel.', 'ViewModel শেষ হলে এটিও থামে।'] },
                { q: ['Why a sealed type for the state?', 'State-এর জন্য sealed type কেন?'], right: ['The compiler reminds you of every case', 'Compiler প্রতিটি অবস্থার কথা মনে করায়'], wrong: [['It is faster', 'দ্রুত চলে'], ['It saves data', 'Data বাঁচায়']], why: ['A when without the error case does not compile.', 'Error বাদ দিলে when compile হয় না।'] }] },
        { id: 'local-database', title: ['A database in the phone', 'ফোনের ভেতরে database'], min: 25,
            idea: [['Room puts a safe layer over SQLite, which every phone has. An entity is a table, a DAO holds the queries, and wrong SQL is found when you build. On iPhone there is SwiftData, in Flutter for example Drift.', 'প্রতিটি ফোনে SQLite আছে, Room তার ওপর নিরাপদ একটি স্তর। Entity হলো table, DAO-তে থাকে query, আর ভুল SQL ধরা পড়ে build করার সময়ই। iPhone-এ আছে SwiftData, Flutter-এ যেমন Drift।'],
                ['A query that returns a Flow keeps speaking: when a row changes, the screen gets the new list by itself. When you change the table, write a migration. Without it, the update of your app crashes or loses the data of people.', 'যে query Flow দেয়, সেটি খবর দিতেই থাকে: row বদলালে স্ক্রিন নিজেই নতুন তালিকা পায়। Table বদলালে migration লিখুন। না লিখলে নতুন version-এ অ্যাপ বন্ধ হয়, বা মানুষের data হারায়।']],
            example: { code: `@Entity data class Note(@PrimaryKey val id: String, val text: String,
                        val sent: Boolean = false)

@Dao interface NoteDao {
    @Query("SELECT * FROM Note ORDER BY text") fun all(): Flow<List<Note>>
    @Upsert suspend fun save(note: Note)
}

val V1_V2 = Migration(1, 2) {
    it.execSQL("ALTER TABLE Note ADD COLUMN sent INTEGER NOT NULL DEFAULT 0")
}`, note: ['save writes, and every screen that watches all() is updated.', 'save লেখে, আর all() দেখছে এমন সব স্ক্রিন নতুন হয়ে যায়।'] },
            mistakes: [['fallbackToDestructiveMigration in a released app. It deletes everything.', 'ছাড়া অ্যাপে fallbackToDestructiveMigration রাখা। এতে সব মুছে যায়।'], ['Keeping 10,000 rows in a settings file.', 'Setting-এর ফাইলে ১০,০০০ row রাখা।']],
            task: ['Build a small notes app with Room. Then add a column "colour" with a migration, without losing your notes.', 'Room দিয়ে ছোট একটি নোটের অ্যাপ বানান। তারপর নোট না হারিয়ে migration দিয়ে "colour" কলাম যোগ করুন।'], link: 'composeroom',
            quiz: [{ q: ['You add a column to a released app. What is needed?', 'ছাড়া অ্যাপে কলাম যোগ করবেন। কী লাগবে?'], right: ['A migration', 'Migration'], wrong: [['A new app name', 'অ্যাপের নতুন নাম'], ['Nothing', 'কিছু না']], why: ['Phones still have the old table.', 'মানুষের ফোনে এখনো পুরোনো table।'] },
                { q: ['What does a Flow query do when a row changes?', 'Row বদলালে Flow query কী করে?'], right: ['It sends the new list', 'নতুন তালিকা পাঠায়'], wrong: [['It stops', 'থেমে যায়'], ['It locks the table', 'Table আটকায়']], why: ['The screen stays correct without extra code.', 'বাড়তি কোড ছাড়াই স্ক্রিন ঠিক থাকে।'] }] },
        { id: 'offline-first', title: ['Local first, network second', 'আগে ফোন, পরে network'], min: 30,
            idea: [['Let the screen read only from the local database. A repository brings news from the network and writes it into the database. So the app opens at once, also in a village without signal, and there is one truth.', 'স্ক্রিন শুধু ফোনের database থেকেই পড়ুক। Repository network থেকে নতুন data এনে database-এ লেখে। তাই signal না থাকলেও অ্যাপ সঙ্গে সঙ্গে খোলে, আর সত্যি থাকে এক জায়গায়।'],
                ['For writing: save on the phone with sent = false, show it, and send it later. Give each note an id on the phone, so sending twice makes no second note. Try again after a network error or 5xx, wait longer each time. Do not repeat a 400.', 'লেখার সময়: sent = false দিয়ে ফোনে রাখুন, দেখান, পরে পাঠান। প্রতিটি নোটের id ফোনেই বানান, তাহলে দুবার গেলেও দুটি নোট হয় না। Network error বা 5xx হলে আবার চেষ্টা, প্রতিবার বেশি অপেক্ষা। 400 এলে আবার পাঠাবেন না।']],
            example: { code: `class NoteRepository(private val dao: NoteDao, private val api: Api) {
    val notes = dao.all()                       // the screen reads only this

    suspend fun refresh() = api.notes().forEach { dao.save(it) }

    suspend fun add(text: String) {
        dao.save(Note(id = UUID.randomUUID().toString(), text = text))
        startUploadWork()
    }
}`, note: ['add is finished in a blink, with or without network.', 'Network থাকুক বা না থাকুক, add চোখের পলকে শেষ।'] },
            mistakes: [['Showing "Saved" when it is only on this phone. Show "waiting to send".', 'শুধু ফোনে আছে, অথচ “Saved” দেখানো। “পাঠানো বাকি” দেখান।'], ['A refresh that overwrites changes that are not sent yet.', 'এখনো না পাঠানো বদলের ওপর নতুন data লিখে ফেলা।']],
            task: ['In flight mode add three notes and close the app. Open it, turn the network on. Are there exactly three on the server?', 'Flight mode-এ তিনটি নোট লিখে অ্যাপ বন্ধ করুন। আবার খুলে network চালু করুন। Server-এ কি ঠিক তিনটিই আছে?'], link: 'offline',
            quiz: [{ q: ['The server answers 400 to a note. What do you do?', 'একটি নোটে server 400 দিল। কী করবেন?'], right: ['Stop and show the problem', 'থেমে সমস্যাটি দেখাব'], wrong: [['Send it again for ever', 'বারবার পাঠাতে থাকব'], ['Delete all notes', 'সব নোট মুছব']], why: ['The same note will be refused again.', 'একই নোট আবারও ফেরত আসবে।'] },
                { q: ['Why make the id on the phone?', 'Id ফোনেই বানাবেন কেন?'], right: ['Sending twice does not make two notes', 'দুবার গেলেও দুটি নোট হয় না'], wrong: [['It is shorter', 'ছোট হয়'], ['The server cannot make ids', 'Server id বানাতে পারে না']], why: ['The server sees that it already has this id.', 'Server দেখে এই id তার কাছে আগেই আছে।'] }] },
        { id: 'secrets-phone', title: ['There are no secrets in an app', 'অ্যাপের ভেতরে কিছুই গোপন নয়'], min: 20,
            idea: [['Anyone can download your app, open the package and read its texts. So an API key with power never belongs in it. The app talks to your server, and the server knows the key.', 'যে কেউ আপনার অ্যাপ নামিয়ে খুলে ভেতরের লেখা পড়তে পারে। তাই ক্ষমতা আছে এমন API key অ্যাপে রাখা যায় না। অ্যাপ কথা বলবে আপনার server-এর সঙ্গে, key জানবে শুধু server।'],
                ['The login token of a person does live on the phone. Protect it with a key from the Android Keystore or the iPhone Keychain, not in a plain file. Use HTTPS always, and keep tokens and numbers out of logs, backups and screenshots.', 'মানুষের login token অবশ্য ফোনেই থাকে। সাধারণ ফাইলে নয়, Android Keystore-এর key বা iPhone-এর Keychain দিয়ে রক্ষা করুন। সবসময় HTTPS নিন, আর token ও নম্বর log, backup বা screenshot-এ যেতে দেবেন না।']],
            example: { code: `Bad    val SMS_KEY = "live_9f3k..."          in the app
Good   app -> your server -> SMS service     key on the server

Look yourself:
  unzip app.apk -d out
  strings out/classes*.dex | grep -i "key"`, note: ['Do this only with your own app. It takes about a minute.', 'এটি শুধু নিজের অ্যাপ দিয়েই করুন। এক মিনিটের মতো লাগে।'] },
            mistakes: [['"We hide the key by splitting it into three parts."', '“Key তিন টুকরো করে লুকিয়েছি” ভাবা।'], ['A password in SharedPreferences.', 'SharedPreferences-এ password রাখা।']],
            task: ['Open your own app package as above. Which texts did you not expect to find?', 'ওপরের মতো নিজের অ্যাপের package খুলুন। কোন লেখাগুলো পাবেন বলে ভাবেননি?'], link: 'mas',
            quiz: [{ q: ['Your app needs an SMS service with a secret key. Where is the key?', 'গোপন key-সহ SMS service লাগবে। Key কোথায় থাকবে?'], right: ['On your server', 'আপনার server-এ'], wrong: [['In the app code', 'অ্যাপের কোডে'], ['In a picture in the app', 'অ্যাপের একটি ছবিতে']], why: ['Everything in the app can be read.', 'অ্যাপের সবকিছু পড়া যায়।'] },
                { q: ['Where does a login token belong on an iPhone?', 'iPhone-এ login token কোথায় রাখবেন?'], right: 'Keychain', wrong: [['A text file', 'Text ফাইল'], ['The log', 'Log']], why: ['It is the protected storage of the system.', 'এটি system-এর সুরক্ষিত জায়গা।'] }] }
    ],
    permissions: [
        { id: 'ask-in-context', title: ['Ask at the right moment', 'ঠিক সময়ে অনুমতি চান'], min: 20,
            idea: [['An app that asks for camera, contacts and location on the first screen looks like a thief. Ask when the person taps "Scan ticket". Then the reason is clear without a word.', 'প্রথম স্ক্রিনেই ক্যামেরা, contact আর location চাইলে অ্যাপকে চোর মনে হয়। চান যখন মানুষ “টিকিট scan” চাপেন। তখন কারণ এমনিতেই বোঝা যায়।'],
                ['Some permissions need words: explain in one honest sentence before the system asks. After repeated refusals Android stops showing the question. Then explain, and offer a button to the settings, once.', 'কিছু অনুমতির আগে কথা লাগে: system জিজ্ঞেস করার আগে এক বাক্যে সত্যি কারণটা বলুন। বারবার “না” বললে Android আর প্রশ্নটি দেখায় না। তখন বুঝিয়ে বলুন, আর একবার settings-এ যাওয়ার বোতাম দিন।']],
            example: { code: `val ask = rememberLauncherForActivityResult(RequestPermission()) { ok ->
    if (ok) openCamera() else showTypeCodeByHand = true
}

Button(onClick = {
    if (hasCamera()) openCamera() else ask.launch(Manifest.permission.CAMERA)
}) { Text("Scan ticket") }`, note: ['A no leads to another way: type the code by hand.', '“না” বললেও পথ আছে: code হাতে লেখা।'] },
            mistakes: [['Asking for everything at the start.', 'শুরুতেই সব অনুমতি চাওয়া।'], ['A false reason, such as "to make the app better".', '“অ্যাপ ভালো করতে”, এমন মিথ্যা কারণ দেওয়া।']],
            task: ['Install three popular apps. When does each ask for its first permission, and do you know why?', 'তিনটি জনপ্রিয় অ্যাপ বসান। প্রতিটি প্রথম অনুমতি কখন চায়? কারণ কি বোঝা যায়?'], link: 'ask',
            quiz: [{ q: ['Best moment to ask for the camera?', 'ক্যামেরা চাওয়ার ঠিক সময়?'], right: ['When the person taps "Scan"', 'মানুষ “Scan” চাপলে'], wrong: [['When the app opens first', 'প্রথমবার অ্যাপ খুললে'], ['During the night', 'রাতে']], why: ['The reason is then clear.', 'তখন কারণ পরিষ্কার।'] },
                { q: ['The person said no twice. What now?', 'মানুষ দুবার “না” বললেন। এখন?'], right: ['Go on without it and offer the settings once', 'এটি ছাড়াই চলুন, একবার settings দেখান'], wrong: [['Close the app', 'অ্যাপ বন্ধ করুন'], ['Ask every minute', 'প্রতি মিনিটে চান']], why: ['A no must be respected.', '“না”-কে সম্মান করতে হয়।'] }] },
        { id: 'smaller-ways', title: ['Do you need the permission at all?', 'অনুমতিটা কি আদৌ লাগে?'], min: 15,
            idea: [['The best permission is the one you do not ask for. The photo picker gives your app only the chosen photos, without access to the gallery. An intent can open the phone app or the camera app for you. A city is enough for the weather, no exact place needed.', 'সবচেয়ে ভালো অনুমতি সেটিই, যা চাইতে হয় না। Photo picker শুধু বেছে নেওয়া ছবি দেয়, পুরো gallery নয়। Intent দিয়ে ফোন বা ক্যামেরার অ্যাপ খোলা যায়। আবহাওয়ার জন্য শহরই যথেষ্ট, ঠিক জায়গা লাগে না।'],
                ['Fewer permissions also mean fewer questions from the store, less to protect and fewer people who leave. Check the merged manifest too: a library may have added a permission that you never wanted.', 'অনুমতি কম হলে store-এর প্রশ্ন কম, রক্ষা করার জিনিসও কম, আর মানুষ কম চলে যান। শেষের manifest-ও দেখুন: কোনো library হয়তো এমন অনুমতি যোগ করেছে, যা আপনি চাননি।']],
            example: { code: `val pick = rememberLauncherForActivityResult(PickVisualMedia()) { uri ->
    if (uri != null) photo = uri
}
Button(onClick = { pick.launch(PickVisualMediaRequest(ImageOnly)) }) {
    Text("Choose a photo")
}
// no permission in the manifest`, note: ['The person sees all photos, your app sees one.', 'মানুষ সব ছবি দেখেন, আপনার অ্যাপ দেখে একটি।'] },
            mistakes: [['Reading all contacts to fill in one phone number.', 'একটি নম্বর বসাতে সব contact পড়া।'], ['Exact location "in case we need it later".', '“পরে লাগতে পারে” ভেবে ঠিক জায়গা নেওয়া।']],
            task: ['Open the app info page of five apps on your phone. Which permission would you take away, and why?', 'ফোনের পাঁচটি অ্যাপের App info দেখুন। কোন অনুমতি তুলে নিতেন, কেন?'], link: 'fewer',
            quiz: [{ q: ['One profile photo is needed. Best way?', 'একটি profile ছবি লাগবে। ভালো উপায়?'], right: ['The photo picker', 'Photo picker'], wrong: [['Access to all photos', 'সব ছবির অনুমতি'], ['Access to all files', 'সব ফাইলের অনুমতি']], why: ['It needs no permission.', 'এতে কোনো অনুমতি লাগে না।'] },
                { q: ['A permission appears that you did not write. Where from?', 'আপনি লেখেননি এমন অনুমতি দেখা গেল। কোথা থেকে?'], right: ['A library', 'কোনো library থেকে'], wrong: [['The person', 'যিনি ব্যবহার করেন'], ['The emulator', 'Emulator']], why: ['The manifests are merged at build time.', 'Build-এর সময় সব manifest এক হয়।'] }] },
        { id: 'accept-no', title: ['Privacy that people can feel', 'যে গোপনীয়তা মানুষ টের পায়'], min: 20,
            idea: [['Plan the no first. Without location, let people choose their area from a list. Without notifications, show the news inside the app. If every no has a way, your app is also ready for old phones and for tablets without a camera.', 'আগে “না”-র কথা ভাবুন। Location না দিলে তালিকা থেকে এলাকা বাছতে দিন। Notification না দিলে খবর অ্যাপের ভেতরে দেখান। প্রতিটি “না”-র পথ থাকলে ক্যামেরা ছাড়া tablet বা পুরোনো ফোনেও অ্যাপ চলে।'],
                ['Collect little and say it simply. Both stores ask which data you collect, why, and who gets it, and libraries for ads or statistics count too. Offer a way to delete the account. Google Play asks for that when accounts can be made in the app.', 'কম তথ্য নিন, সহজ করে বলুন। দুই store-ই জানতে চায় কী তথ্য নেন, কেন, আর কে পায়। বিজ্ঞাপন বা হিসাবের library-ও এর মধ্যে পড়ে। Account মোছার উপায় রাখুন। অ্যাপে account বানানো গেলে Google Play এটি চায়।']],
            example: { code: `Permission      if yes                 if no
location        buses near you         choose your stop from a list
notifications   "bus in 5 minutes"     a line on the first screen
camera          scan the ticket        type the 6 numbers`, note: ['The third column is a feature, not an error message.', 'তৃতীয় কলামটি একটি feature, error বার্তা নয়।'] },
            mistakes: [['An empty white screen after a no.', '“না” বলার পরে সাদা খালি স্ক্রিন।'], ['Writing "we collect nothing" while an advert library does.', 'বিজ্ঞাপনের library তথ্য নেয়, অথচ “আমরা কিছু নিই না” লেখা।']],
            task: ['Make this table for your app. Then refuse everything and try to finish the main task.', 'আপনার অ্যাপের জন্য এই ছক বানান। তারপর সব অনুমতিতে “না” বলে মূল কাজটি শেষ করার চেষ্টা করুন।'], link: 'fewer',
            quiz: [{ q: ['No location allowed in a bus app. The app should', 'বাসের অ্যাপে location দেওয়া হয়নি। অ্যাপ'], right: ['offer a list of stops', 'stop-এর তালিকা দেবে'], wrong: [['stop working', 'কাজ বন্ধ করবে'], ['find the place secretly', 'গোপনে জায়গা বের করবে']], why: ['The main task still works.', 'মূল কাজ তবু চলে।'] },
                { q: ['An advert library in your app collects data. Must you declare it?', 'বিজ্ঞাপনের library তথ্য নেয়। Store-কে কি জানাতে হবে?'], right: ['Yes', 'হ্যাঁ'], wrong: [['No, it is not my code', 'না, আমার কোড নয়'], ['Only on iPhone', 'শুধু iPhone-এ']], why: ['You are responsible for the whole app.', 'পুরো অ্যাপের দায় আপনার।'] }] }
    ],
    smooth: [
        { id: 'frame-budget', title: ['16 milliseconds', '১৬ মিলিসেকেন্ড'], min: 20,
            idea: [['A screen with 60 frames a second gives you about 16.7 ms for each picture, one with 120 about 8.3 ms. If you need longer, a frame is missed and the finger feels it. This is called jank.', '৬০ frame-এর স্ক্রিনে প্রতি ছবির জন্য সময় প্রায় ১৬.৭ ms, ১২০ হলে প্রায় ৮.৩ ms। এর বেশি লাগলে একটি frame বাদ যায়, আঙুল সেটি টের পায়। একে jank বলে।'],
                ['One thread, the main thread, draws and answers taps. Give it nothing heavy: no files, no network, no big photos, no long loops. Measure in a release build on a slow phone, because debug builds are much slower.', 'আঁকা আর চাপের সাড়া, দুটিই করে একটি thread: main thread। তাকে ভারী কিছু দেবেন না: ফাইল, network, বড় ছবি বা লম্বা loop নয়। মাপুন release build-এ, ধীর ফোনে। Debug build অনেক ধীর।']],
            example: { code: `// Bad: reads a file while drawing
Text(File(path).readText())

// Good
val text by produceState("Loading...") {
    value = withContext(Dispatchers.IO) { File(path).readText() }
}
Text(text)`, note: ['The main thread draws "Loading..." and goes on answering the finger.', 'Main thread “Loading...” এঁকে আঙুলের সাড়া দিতে থাকে।'] },
            mistakes: [['Judging speed in the emulator with a debug build.', 'Emulator-এ debug build দিয়ে গতি বিচার করা।'], ['Making things faster that nobody measured.', 'না মেপেই দ্রুত করতে যাওয়া।']],
            task: ['Turn on "Profile HWUI rendering" in the developer options and scroll in five apps. Which bars pass the line?', 'Developer options-এ “Profile HWUI rendering” চালু করে পাঁচটি অ্যাপে scroll করুন। কোন দাগ সীমা পার হয়?'], link: 'slow',
            quiz: [{ q: ['About how long do you have for a frame at 60 per second?', 'সেকেন্ডে ৬০ frame হলে এক frame-এ সময় কত?'], right: '16.7 ms', wrong: ['60 ms', '167 ms'], why: ['1000 / 60 = 16.7.', '১০০০ / ৬০ = ১৬.৭।'] },
                { q: ['What belongs on the main thread?', 'Main thread-এ কী থাকবে?'], right: ['Drawing and answering taps', 'আঁকা আর চাপের সাড়া'], wrong: [['Reading files', 'ফাইল পড়া'], ['Shrinking photos', 'ছবি ছোট করা']], why: ['Everything else makes the finger wait.', 'বাকি সব আঙুলকে অপেক্ষা করায়।'] }] },
        { id: 'lazy-lists', title: ['Lists that stay fast', 'যে তালিকা দ্রুতই থাকে'], min: 20,
            idea: [['A Column with 5,000 rows builds all 5,000. LazyColumn, ListView.builder, List in SwiftUI and FlatList build only what is seen. Give every row a stable key, so the list knows which row moved.', 'Column-এ ৫,০০০ সারি দিলে সবগুলোই তৈরি হয়। LazyColumn, ListView.builder, SwiftUI-এর List আর FlatList শুধু যা দেখা যায় তাই বানায়। প্রতিটি সারিতে একটি স্থায়ী key দিন, তাহলে কোন সারি সরল বোঝা যায়।'],
                ['Keep the row light. Work out prices and dates before, not in the row. Load photos in the size you show: a 4000 px photo in a 60 dp circle wastes memory. Libraries such as Coil do that for you.', 'সারি হালকা রাখুন। দাম আর তারিখের হিসাব আগেই করুন, সারির ভেতরে নয়। ছবি আনুন দেখানোর মাপে: ৬০ dp-র গোল ঘরে ৪০০০ px-এর ছবি memory নষ্ট করে। Coil-এর মতো library কাজটি করে দেয়।']],
            example: { code: `LazyColumn {
    items(trips, key = { it.id }) { trip ->
        TripRow(trip)
    }
}

AsyncImage(model = trip.photoUrl, contentDescription = null,
           modifier = Modifier.size(60.dp).clip(CircleShape))`, note: ['AsyncImage loads in the background and makes the photo fit the size.', 'AsyncImage পেছনে ছবি আনে আর মাপমতো ছোট করে।'] },
            mistakes: [['A LazyColumn inside a scrolling Column.', 'Scroll করা Column-এর ভেতরে LazyColumn।'], ['Sorting the whole list in every row.', 'প্রতিটি সারিতে পুরো তালিকা সাজানো।']],
            task: ['Show 5,000 made-up trips with Column, then with LazyColumn. Compare the time to open and the memory.', '৫,০০০ বানানো trip একবার Column, একবার LazyColumn দিয়ে দেখান। খোলার সময় ও memory মেলান।'], link: 'perf',
            quiz: [{ q: ['2,000 messages. Which one?', '২,০০০ বার্তা। কোনটি নেবেন?'], right: 'LazyColumn', wrong: ['Column', 'Row'], why: ['It builds only the rows that are seen.', 'শুধু দেখা যাওয়া সারি বানায়।'] },
                { q: ['What is a good key for a row?', 'সারির জন্য ভালো key কোনটি?'], right: ['The id of the trip', 'Trip-এর id'], wrong: [['The position', 'অবস্থান'], ['The present time', 'এখনকার সময়']], why: ['It stays the same when rows move.', 'সারি সরলেও id একই থাকে।'] }] },
        { id: 'app-size-data', title: ['Small app, small data', 'ছোট অ্যাপ, কম data'], min: 20,
            idea: [['Many people have a phone with little free space and buy data by the megabyte. A small app is installed more easily and is not the first to be deleted. An app bundle (AAB) gives each phone only the parts it needs.', 'অনেকের ফোনে জায়গা কম, data কিনতে হয় মেগাবাইট হিসেবে। ছোট অ্যাপ সহজে বসানো হয়, জায়গা কমলে আগে মোছাও হয় না। App bundle (AAB) প্রতিটি ফোনকে শুধু তার দরকারি অংশ দেয়।'],
                ['Shrink the code with R8, use WebP and vector pictures, and remove libraries you no longer use. For data: ask for less, keep what you have, load large photos only on wifi if the person wants that.', 'R8 দিয়ে কোড ছোট করুন, WebP ও vector ছবি নিন, আর অকাজের library সরান। Data বাঁচাতে: কম চান, যা আছে রেখে দিন, আর মানুষ চাইলে বড় ছবি শুধু wifi-তে আনুন।']],
            example: { code: `android { buildTypes { release {
    isMinifyEnabled = true
    isShrinkResources = true
} } }

Build > Analyze APK:   res 41 %   dex 33 %   lib 20 %
-> one PNG background of 3 MB becomes a 90 KB WebP`, note: ['The numbers are an example. Look at the largest part of your own app first.', 'সংখ্যাগুলো উদাহরণ। আগে নিজের অ্যাপের সবচেয়ে বড় অংশটি দেখুন।'] },
            mistakes: [['Turning on R8 and not testing the release build.', 'R8 চালু করে release build পরীক্ষা না করা।'], ['Asking the server for the full list every ten seconds.', 'প্রতি দশ সেকেন্ডে পুরো তালিকা চাওয়া।']],
            task: ['Open Analyze APK on your app. Make the largest file smaller and note the size before and after.', 'আপনার অ্যাপে Analyze APK খুলুন। সবচেয়ে বড় ফাইলটি ছোট করে আগের ও পরের মাপ লিখুন।'], link: 'perf',
            quiz: [{ q: ['What does an app bundle do?', 'App bundle কী করে?'], right: ['Each phone gets only the parts it needs', 'প্রতি ফোন শুধু দরকারি অংশ পায়'], wrong: [['It joins two apps', 'দুটি অ্যাপ জোড়ে'], ['It hides the code', 'কোড লুকায়']], why: ['The store builds a fitting package.', 'Store মানানসই package বানিয়ে দেয়।'] },
                { q: ['First step to a smaller app?', 'অ্যাপ ছোট করার প্রথম কাজ?'], right: ['Look at what is largest', 'কোনটি সবচেয়ে বড় দেখা'], wrong: [['Shorten the names', 'নাম ছোট করা'], ['Remove the tests', 'Test সরানো']], why: ['Tests and names are not the weight.', 'Test বা নামের কারণে অ্যাপ ভারী হয় না।'] }] }
    ],
    'test-release': [
        { id: 'test-mobile', title: ['Test the rules, then the screens', 'আগে নিয়ম, পরে স্ক্রিন পরীক্ষা'], min: 25,
            idea: [['Rules such as fares and limits live in plain functions and ViewModels. Test these on your computer: hundreds in seconds. Then a few tests that tap through the app on an emulator, for the paths that matter most.', 'ভাড়া বা সীমার মতো নিয়ম থাকে সাধারণ function আর ViewModel-এ। এগুলো কম্পিউটারেই পরীক্ষা করুন: কয়েক সেকেন্ডে শত শত। তারপর সবচেয়ে জরুরি পথের জন্য কয়েকটি test emulator-এ চাপ দিয়ে দেখুক।'],
                ['In tests use a fake repository that you control: it can answer, be empty or fail. That is how you see the error screen on purpose. Then check by hand what no test sees: turning, large text, dark mode, a call.', 'Test-এ নিজের বানানো নকল repository দিন: সে উত্তর দিতে পারে, খালি থাকতে পারে, ব্যর্থও হতে পারে। এভাবে ইচ্ছা করে error স্ক্রিন দেখা যায়। তারপর হাতে দেখুন যা test দেখে না: ফোন ঘোরানো, বড় লেখা, dark mode, কল আসা।']],
            example: { code: `@Test fun noMoreThanFourSeats() {
    val model = CartViewModel(SavedStateHandle())
    repeat(10) { model.add() }
    assertEquals(4, model.seats.value)
}

@Test fun showsRetryWhenOffline() {
    rule.setContent { TripScreen(repo = FailingRepo()) }
    rule.onNodeWithText("Try again").assertIsDisplayed()
}`, note: ['The first runs on your computer, the second on a phone or emulator.', 'প্রথমটি চলে কম্পিউটারে, দ্বিতীয়টি ফোন বা emulator-এ।'] },
            mistakes: [['Tests that need the real server.', 'আসল server ছাড়া চলে না, এমন test।'], ['No test for the error screen.', 'Error স্ক্রিনের কোনো test না থাকা।']],
            task: ['Write three tests for your most important rule and one for the error screen. Break the rule. Do they notice?', 'আপনার সবচেয়ে জরুরি নিয়মের তিনটি আর error স্ক্রিনের একটি test লিখুন। নিয়মটি ভাঙুন। Test কি ধরে?'], link: 'compose',
            quiz: [{ q: ['Which test is fastest?', 'কোন test সবচেয়ে দ্রুত?'], right: ['A plain function on the computer', 'কম্পিউটারে সাধারণ function-এর'], wrong: [['A tap test on an emulator', 'Emulator-এ চাপ দেওয়ার'], ['A test with the real server', 'আসল server-সহ']], why: ['No phone has to start.', 'কোনো ফোন চালু করতে হয় না।'] },
                { q: ['How do you see the error screen in a test?', 'Test-এ error স্ক্রিন দেখবেন কীভাবে?'], right: ['With a fake repository that fails', 'ব্যর্থ হয় এমন নকল repository দিয়ে'], wrong: [['Wait for bad internet', 'খারাপ internet-এর অপেক্ষায়'], ['It is impossible', 'সম্ভব নয়']], why: ['You decide when it fails.', 'কখন ব্যর্থ হবে, আপনি ঠিক করেন।'] }] },
        { id: 'read-stack-trace', title: ['Read a crash', 'Crash পড়তে শিখুন'], min: 20,
            idea: [['A stack trace is a list of calls at the moment of the crash. The first line names the error. Go down to the first line with your own package: that is where to look. "Caused by" further down is often the real reason.', 'Stack trace হলো crash-এর মুহূর্তের call-এর তালিকা। প্রথম লাইনে error-এর নাম। নিচে নেমে নিজের package-এর প্রথম লাইনটি খুঁজুন: দেখতে হবে সেখানেই। আরও নিচে “Caused by” থাকলে আসল কারণ প্রায়ই সেটি।'],
                ['A tool such as Crashlytics collects crashes of real people: how many, which phone, which version. Repair first what hits most people. Upload the mapping file from R8, or the names are only a, b and c.', 'Crashlytics-এর মতো টুল আসল মানুষের crash জমায়: কতজন, কোন ফোন, কোন version। যেটিতে বেশি মানুষ ভোগেন, আগে সেটি সারান। R8-এর mapping ফাইল তুলে দিন, না হলে নামগুলো শুধু a, b, c দেখায়।']],
            example: { code: `java.lang.IndexOutOfBoundsException: Index 3, Size 3
    at java.util.ArrayList.get(ArrayList.java:437)
    at com.example.ticket.SeatMap.label(SeatMap.kt:28)   <- start here
    at com.example.ticket.SeatScreenKt.SeatScreen(SeatScreen.kt:54)

Size 3 has the places 0, 1, 2. Someone asked for place 3.`, note: ['ArrayList is not broken. It was asked for something that does not exist.', 'ArrayList-এ ভুল নেই। তার কাছে এমন কিছু চাওয়া হয়েছে যা নেই।'] },
            mistakes: [['Wrapping everything in try and catch to hide it.', 'লুকাতে সবকিছু try-catch-এ মুড়ে দেওয়া।'], ['Repairing the crash you saw instead of the one most people have.', 'বেশি মানুষের crash রেখে নিজের দেখা crash আগে সারানো।']],
            task: ['Cause three different crashes in a test app. For each, write the error, your line and the real reason.', 'পরীক্ষার অ্যাপে তিন ধরনের crash ঘটান। প্রতিটির error, নিজের লাইন আর আসল কারণ লিখুন।'], link: 'lifecycle',
            quiz: [{ q: ['Where do you start reading?', 'কোথা থেকে দেখা শুরু করবেন?'], right: ['The first line with my own package', 'নিজের package-এর প্রথম লাইন'], wrong: [['The last line', 'শেষ লাইন'], ['The code of ArrayList', 'ArrayList-এর কোড']], why: ['There your code made the call.', 'সেখানেই আপনার কোড call করেছে।'] },
                { q: ['Crash A: 2 people. Crash B: 900 people. First?', 'Crash A: ২ জন। Crash B: ৯০০ জন। আগে কোনটি?'], right: 'B', wrong: ['A', ['The newest one', 'যেটি নতুন']], why: ['It helps most people.', 'এতে বেশি মানুষের উপকার।'] }] },
        { id: 'sign-publish', title: ['Sign it and put it in the store', 'Sign করে store-এ দেওয়া'], min: 25,
            idea: [['Your signing key proves that an update comes from you. Lose it or publish it and you have a serious problem. With Play App Signing, Google keeps the app key and you keep an upload key, which can be replaced.', 'Signing key প্রমাণ করে update-টি আপনার। এটি হারালে বা ফাঁস হলে বড় সমস্যা। Play App Signing-এ অ্যাপের key রাখে Google, আপনার কাছে থাকে upload key, যা বদলানো যায়।'],
                ['A personal Google Play account made after 13 November 2023 must run a closed test first: at least 12 testers, for 14 days without a break. Then you ask for production access. So find your testers early. Checked on 27 December 2026; look at the page before you plan.', '১৩ নভেম্বর ২০২৩-এর পরে খোলা personal Google Play account-এ আগে closed test লাগে: অন্তত ১২ জন tester, টানা ১৪ দিন। তারপর production-এর অনুমতি চাওয়া যায়। তাই আগেই tester খুঁজুন। তথ্যটি ২৭ ডিসেম্বর ২০২৬-এ দেখা, পরিকল্পনার আগে পাতাটি আবার দেখে নিন।']],
            example: { code: `Before you press "Send for review"
[ ] versionCode is higher than the last one
[ ] tested as a release build on a real phone
[ ] privacy policy address works
[ ] data safety form matches what the app does
[ ] a test login for the reviewers
[ ] pictures and texts in English and Bangla
[ ] the key is backed up in two safe places`, note: ['A missing test login is a common and silly reason for a rejection.', 'Test login না দেওয়া খুব সাধারণ, অথচ এড়ানোর মতো একটি ভুল।'] },
            mistakes: [['The keystore or its password in Git.', 'Keystore বা তার password Git-এ রাখা।'], ['Planning the launch for tomorrow with a new account.', 'নতুন account দিয়ে কালই launch করার পরিকল্পনা।']],
            task: ['Fill in the list above for your app. Write the names of 15 people who could test for two weeks.', 'আপনার অ্যাপের জন্য ওপরের তালিকা পূরণ করুন। দুই সপ্তাহ পরীক্ষা করতে পারবেন এমন ১৫ জনের নাম লিখুন।'], link: 'testers',
            quiz: [{ q: ['New personal account: how many testers and days?', 'নতুন personal account: কত tester, কত দিন?'], right: ['12 testers, 14 days', '১২ জন, ১৪ দিন'], wrong: [['2 testers, 1 day', '২ জন, ১ দিন'], ['100 testers, 1 year', '১০০ জন, ১ বছর']], why: ['They must stay in the test without a break.', 'মাঝে বাদ না দিয়ে থাকতে হয়।'] },
                { q: ['What does the signing key prove?', 'Signing key কী প্রমাণ করে?'], right: ['That the update comes from the same maker', 'Update একই নির্মাতার'], wrong: [['That the app has no bugs', 'অ্যাপে bug নেই'], ['That the app is free', 'অ্যাপ ফ্রি']], why: ['Phones refuse an update with another key.', 'অন্য key হলে ফোন update নেয় না।'] }] },
        { id: 'staged-rollout', title: ['Roll out slowly and listen', 'ধীরে ছাড়ুন, শুনুন'], min: 20,
            idea: [['You cannot take an update back from a phone. So give it to 5 percent first and watch for a day or two: crashes, freezes, reviews. If it gets worse, stop the rollout and repair it with a higher version number.', 'ফোনে চলে যাওয়া update ফেরত নেওয়া যায় না। তাই আগে ৫ শতাংশকে দিন, এক-দুই দিন দেখুন: crash, আটকে যাওয়া, review। খারাপ হলে ছাড়া থামান, আর বেশি version নম্বর দিয়ে ঠিক করে দিন।'],
                ['Some people never update. Your server must understand old versions for months. Keep a small, polite "please update" for the day when an old one really cannot go on. Answer reviews kindly: a repaired one-star review often becomes four.', 'কেউ কেউ কখনো update করেন না। তাই server-কে কয়েক মাস পুরোনো version বুঝতে হয়। পুরোনোটি সত্যিই আর না চললে তার জন্য ভদ্র একটি “update করুন” রাখুন। Review-এর উত্তর সুন্দর করে দিন: সমস্যা সারালে মানুষ অনেক সময় রেটিং বদলান।']],
            example: { code: `Day 1   5 %   crash-free people 99.6 %   (before 99.5 %)   go on
Day 2  20 %   crash-free people 98.1 %                       STOP
        cause: Android 9, camera
Day 3   5 %   version 42, fixed          99.6 %             go on
Day 6 100 %`, note: ['Made-up numbers. With 20 percent instead of all, four of five people never saw the bug.', 'বানানো সংখ্যা। সবার বদলে ২০ শতাংশে থাকায় পাঁচজনের চারজন bug-টি দেখেননি।'] },
            mistakes: [['100 percent on Thursday evening.', 'বৃহস্পতিবার সন্ধ্যায় ১০০ শতাংশ ছাড়া।'], ['Changing the API so that last month\'s app stops working.', 'API এমন বদলানো যে গত মাসের অ্যাপ আর চলে না।']],
            task: ['Write your rollout plan: steps, how long to wait, and the exact number at which you stop.', 'আপনার ছাড়ার পরিকল্পনা লিখুন: কোন ধাপে কত শতাংশ, কতক্ষণ অপেক্ষা, আর ঠিক কোন সংখ্যায় থামবেন।'], link: 'play',
            quiz: [{ q: ['Crashes rise at 20 percent. First step?', '২০ শতাংশে crash বাড়ল। প্রথম কাজ?'], right: ['Stop the rollout', 'ছাড়া থামানো'], wrong: [['Go to 100 percent', '১০০ শতাংশে যাওয়া'], ['Delete the app from phones', 'ফোন থেকে অ্যাপ মোছা']], why: ['No more people get the bad version.', 'আর কেউ খারাপ version পান না।'] },
                { q: ['Why must the server know old versions?', 'Server-কে পুরোনো version বুঝতে হয় কেন?'], right: ['Many people update late or never', 'অনেকে দেরিতে update করেন, কেউ করেনই না'], wrong: [['The store demands it', 'Store এটি চায়'], ['Old versions are faster', 'পুরোনো version দ্রুত']], why: ['You cannot force every phone.', 'সব ফোনে জোর করা যায় না।'] }] }
    ]
});
