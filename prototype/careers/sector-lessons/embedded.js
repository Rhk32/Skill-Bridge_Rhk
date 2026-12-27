// Lessons of the embedded, IoT and robotics sector. Format: careers/sector-lessons.js.
SectorLessons.add('embedded', {
    circuits: [
        { id: 'ohms-law', title: ['Ohm\'s law saves your LED', 'Ohm-এর সূত্র আপনার LED বাঁচায়'], min: 20,
            idea: [
                ['Think of water in a pipe. Voltage is the pressure, current is how much flows, resistance is how narrow the pipe is. V = I x R ties them together: more pressure, more flow; a narrower pipe, less flow. With two of the three you always know the third.', 'পাইপের ভেতরে পানির কথা ভাবুন। Voltage হলো চাপ, current হলো কতটা বইছে, আর resistance হলো পাইপটি কতটা সরু। V = I × R এদের বেঁধে রাখে: চাপ বাড়লে বেশি বয়, পাইপ সরু হলে কম বয়। তিনটির দুটি জানলে তৃতীয়টি সব সময় বের করা যায়।'],
                ['An LED does not limit itself. Once it conducts, it takes whatever it gets and burns. So a resistor comes before or behind it. The LED keeps about 2 volts for itself, and the rest falls on the resistor. Divide this rest by the current you want, and you have the value.', 'LED নিজেকে থামাতে জানে না। একবার চালু হলে যত current পায় তত নেয়, আর পুড়ে যায়। তাই তার আগে বা পরে একটি resistor বসাতে হয়। LED নিজের জন্য রাখে প্রায় ২ volt, বাকিটা পড়ে resistor-এর ওপর। এই বাকি voltage-কে যত current চান তা দিয়ে ভাগ করলেই মান পেয়ে যান।'],
            ],
            example: { code: `Pin 3.3 V, red LED needs 2.0 V, wanted 5 mA

rest on the resistor   3.3 - 2.0 = 1.3 V
R = V / I              1.3 / 0.005 = 260 ohm
next usual value       270 ohm
real current           1.3 / 270 = 4.8 mA

Pin ---[270]---|>|--- GND
               LED, long leg to the resistor`,
                note: ['mA must become A first: 5 mA is 0.005 A. This is where most wrong answers are born.', 'আগে mA-কে A করতে হবে: 5 mA মানে 0.005 A। বেশির ভাগ ভুল উত্তরের জন্ম এখানেই।'] },
            mistakes: [['Connecting an LED directly to the pin "only for a moment".', '“এক মুহূর্তের জন্য” বলে LED সরাসরি pin-এ লাগানো।'], ['Forgetting the common ground between two boards. Then nothing makes sense.', 'দুটি board-এর GND এক না করা। তখন কোনো মানেরই ঠিক থাকে না।']],
            task: ['Calculate the resistor for a blue LED (3.0 V) at 5 V and 10 mA. Build it in the simulator and measure the current.', '৫ V আর ১০ mA-এ একটি নীল LED-এর (৩.০ V) জন্য resistor-এর মান বের করুন। Simulator-এ বানিয়ে current মাপুন।'], link: 'tinker',
            quiz: [
                { q: ['1.5 V over 300 ohm. What current flows?', '৩০০ ohm-এর ওপর ১.৫ V। কত current বইছে?'], right: '5 mA', wrong: ['50 mA', '450 mA'], why: ['1.5 / 300 is 0.005 A.', '1.5 ভাগ 300 করলে 0.005 A, মানে 5 mA।'] },
                { q: ['What does the resistor do for the LED?', 'Resistor LED-এর জন্য কী করে?'], right: ['It limits the current', 'Current সীমার মধ্যে রাখে'], wrong: [['It makes the LED blue', 'LED নীল করে'], ['It stores energy', 'শক্তি জমা রাখে']], why: ['Without it the LED takes too much and burns.', 'এটি না থাকলে LED বেশি current নিয়ে পুড়ে যায়।'] },
            ] },
        { id: 'pins', title: ['What a pin may and may not do', 'একটি pin কী পারে, কী পারে না'], min: 20,
            idea: [
                ['A digital pin knows only two words: high and low. As an output it says one of them, as an input it listens. An input with nothing connected hears noise and reports nonsense. So give it a resting place: a pull-up resistor holds it high until the button pulls it to ground. Most chips have one built in.', 'Digital pin জানে মাত্র দুটি শব্দ: high আর low। Output হলে একটি বলে, input হলে শোনে। কিছু লাগানো না থাকলে input শুধু গোলমাল শোনে আর আবোলতাবোল জানায়। তাই তাকে একটি বিশ্রামের জায়গা দিন: pull-up resistor তাকে high ধরে রাখে, যতক্ষণ না বোতাম তাকে GND-তে টেনে নামায়। বেশির ভাগ chip-এ এটি ভেতরেই থাকে।'],
                ['A pin is a signal, not a power supply. It gives a few milliamperes, enough for an LED, never for a motor. And it has a voltage limit: many modern chips take at most 3.3 V. A sensor that answers with 5 V can destroy the pin, perhaps not today but next week. The datasheet has both numbers.', 'Pin সংকেত দেয়, শক্তির উৎস নয়। এটি দেয় কয়েক milliampere, LED-এর জন্য যথেষ্ট, মোটরের জন্য কখনো নয়। Voltage-এরও সীমা আছে: এখনকার অনেক chip সর্বোচ্চ 3.3 V নেয়। যে সেন্সর 5 V-তে উত্তর দেয়, সেটি pin নষ্ট করতে পারে, হয়তো আজ নয়, পরের সপ্তাহে। দুটি সংখ্যাই datasheet-এ আছে।'],
            ],
            example: { code: `const int BUTTON = 4;

void setup() {
  Serial.begin(115200);
  pinMode(BUTTON, INPUT_PULLUP);   // rests at HIGH
}

void loop() {
  if (digitalRead(BUTTON) == LOW) { // pressed = LOW
    Serial.println("pressed");
  }
  delay(200);
}`,
                note: ['With a pull-up everything is upside down: pressed means LOW. That is normal.', 'Pull-up থাকলে সব উল্টো: চাপলে LOW হয়। এটিই স্বাভাবিক।'] },
            mistakes: [['Leaving an input floating and searching the error in the code.', 'Input-এ কিছু না বেঁধে রেখে কোডে ভুল খোঁজা।'], ['Feeding a servo or motor from the pin or from the small regulator of the board.', 'Servo বা মোটরের বিদ্যুৎ pin থেকে বা board-এর ছোট regulator থেকে নেওয়া।']],
            task: ['Read a button with and without the pull-up in the simulator or on a board. Write down 20 values of both and explain the difference.', 'Simulator বা board-এ pull-up সহ আর ছাড়া একটি বোতাম পড়ুন। দুটির ২০টি করে মান লিখুন, আর তফাতটি বুঝিয়ে দিন।'], link: 'examples',
            quiz: [
                { q: ['A button with INPUT_PULLUP is pressed. What do you read?', 'INPUT_PULLUP দেওয়া একটি বোতাম চাপা হলো। কী পড়বেন?'], right: 'LOW', wrong: ['HIGH', ['Always both', 'সব সময় দুটিই']], why: ['The button connects the pin to ground.', 'বোতামটি pin-কে GND-র সঙ্গে জুড়ে দেয়।'] },
                { q: ['Can a pin drive a motor directly?', 'Pin কি সরাসরি মোটর চালাতে পারে?'], right: ['No, it needs a driver', 'না, একটি driver লাগে'], wrong: [['Yes, always', 'হ্যাঁ, সব সময়'], ['Only backwards', 'শুধু উল্টো দিকে']], why: ['A pin gives only a few milliamperes.', 'Pin দেয় মাত্র কয়েক milliampere।'] },
            ] },
        { id: 'adc-divider', title: ['From voltage to number: the ADC', 'Voltage থেকে সংখ্যা: ADC'], min: 25,
            idea: [
                ['The world is not only on and off. An analogue pin measures how high the voltage is and turns it into a whole number. With 12 bits there are 4,096 steps, from 0 to 4095. At 3.3 V one step is about 0.8 millivolts. More bits mean finer steps, not automatically a truer value.', 'পৃথিবী শুধু চালু আর বন্ধ নয়। Analogue pin মাপে voltage কতটা, আর সেটিকে একটি পূর্ণ সংখ্যা বানায়। ১২ bit হলে ধাপ ৪,০৯৬টি, 0 থেকে 4095। ৩.৩ V-তে এক ধাপ প্রায় ০.৮ millivolt। বেশি bit মানে ছোট ছোট ধাপ, তাই বলে মান বেশি নির্ভুল হবেই, তা নয়।'],
                ['Many sensors change their resistance: light, heat, bending. A pin cannot see resistance. So build a divider: two resistors in a row, and measure in the middle. The voltage is shared in proportion to the resistors. The measured value trembles, so take ten readings and use the average or the middle one.', 'অনেক সেন্সরে বদলায় resistance: আলো, তাপ বা বাঁকলে। Pin resistance দেখতে পায় না। তাই একটি divider বানান: পরপর দুটি resistor, আর মাপুন মাঝখানে। Voltage ভাগ হয় resistor-এর অনুপাতে। মাপা মান একটু কাঁপে, তাই দশবার পড়ে গড় বা মাঝের মানটি নিন।'],
            ],
            example: { code: `3.3 V ---[ sensor 10k ]---+---[ fixed 10k ]--- GND
                          |
                        pin

V = 3.3 x 10 / (10 + 10)      = 1.65 V
number = 1.65 / 3.3 x 4095    = 2047

Brighter, sensor falls to 2k:
V = 3.3 x 10 / (2 + 10)       = 2.75 V
number                        = 3412`,
                note: ['More light, smaller resistance above, more voltage at the pin. Swap the two resistors, and it turns round.', 'আলো বাড়লে ওপরের resistance কমে, আর pin-এ voltage বাড়ে। দুটি resistor জায়গা বদলালে ফলও উল্টে যায়।'] },
            mistakes: [['Dividing whole numbers in C: 1650 / 3300 is 0.', 'C-তে পূর্ণ সংখ্যা ভাগ করা: 1650 / 3300 দিলে হয় 0।'], ['Trusting a single reading.', 'একবার মাপা মানেই ভরসা করা।']],
            task: ['Calculate the voltage and the number for sensor values of 1k, 5k and 50k with a fixed 10k. Check them in the simulator.', '১০k স্থির রেখে সেন্সরের মান ১k, ৫k আর ৫০k হলে voltage আর সংখ্যা কত হয় হিসাব করুন। Simulator-এ মেলান।'], link: 'divider',
            quiz: [
                { q: ['A 10-bit ADC: what is the biggest number?', '১০ bit ADC-তে সবচেয়ে বড় সংখ্যা কত?'], right: '1023', wrong: ['1024', '10'], why: ['1,024 steps, counted from 0.', 'ধাপ ১,০২৪টি, গোনা শুরু 0 থেকে।'] },
                { q: ['Two equal resistors at 5 V. What do you measure in the middle?', '৫ V-তে সমান দুটি resistor। মাঝখানে কত মাপবেন?'], right: '2.5 V', wrong: ['5 V', '0 V'], why: ['Equal resistors share equally.', 'সমান resistor সমান ভাগ করে।'] },
            ] },
    ],
    firmware: [
        { id: 'c-small-chip', title: ['C where every byte is counted', 'যেখানে প্রতিটি byte গুনতে হয়, সেখানে C'], min: 30,
            idea: [
                ['A small chip may have 2 kilobytes of memory for everything. So you choose types by size: uint8_t holds 0 to 255, uint16_t up to 65,535. The name tells the size, and it is the same on every chip, while int may have 16 or 32 bits. Add 1 to a full uint8_t, and it jumps back to 0.', 'ছোট একটি chip-এ সবকিছুর জন্য মেমোরি থাকতে পারে মাত্র ২ kilobyte। তাই type বাছতে হয় মাপ দেখে: uint8_t-তে ধরে 0 থেকে 255, uint16_t-তে 65,535 পর্যন্ত। নামেই মাপ লেখা, আর সব chip-এ একই। কিন্তু int কোথাও ১৬ bit, কোথাও ৩২। ভরা একটি uint8_t-তে 1 যোগ করলে সেটি আবার 0 হয়ে যায়।'],
                ['Registers are switches in a row, one bit for each. With masks you touch one and leave the others: OR sets, AND with NOT clears, XOR toggles. And volatile tells the compiler: this value can change behind your back, by hardware or an interrupt, so read it each time. It does not make access safe by itself.', 'Register হলো পাশাপাশি কয়েকটি সুইচ, প্রতিটির জন্য একটি bit। Mask দিয়ে একটিকে ছোঁয়া যায়, বাকিগুলো যেমন আছে তেমনই থাকে: OR চালু করে, NOT-সহ AND বন্ধ করে, XOR উল্টে দেয়। আর volatile compiler-কে বলে: এই মান তোমার অজান্তেও বদলাতে পারে, hardware বা interrupt থেকে, তাই প্রতিবার নতুন করে পড়ো। তবে শুধু এতেই সবকিছু নিরাপদ হয় না।'],
            ],
            example: { code: `#include <stdint.h>

uint8_t reg = 0x12;              // 0001 0010

reg |=  (1u << 3);               // 0001 1010   bit 3 on
reg &= (uint8_t)~(1u << 1);      // 0001 1000   bit 1 off
reg ^=  (1u << 4);               // 0000 1000   bit 4 toggled

if (reg & (1u << 3)) { /* bit 3 is on */ }

volatile uint8_t pressed = 0;    // changed by an interrupt
uint8_t full = 255;  full++;     // 0`,
                note: ['Read the comments bit by bit and count from the right, starting with 0.', 'মন্তব্যগুলো bit ধরে ধরে পড়ুন, আর ডান দিক থেকে 0 দিয়ে গুনুন।'] },
            mistakes: [['Writing reg = (1 << 3) and so turning all other switches off.', 'reg = (1 << 3) লিখে বাকি সব সুইচ বন্ধ করে ফেলা।'], ['Creating big arrays inside a function. The small stack overflows without a message.', 'Function-এর ভেতরে বড় array বানানো। ছোট stack কোনো বার্তা ছাড়াই উপচে যায়।']],
            task: ['Write four small functions: set, clear, toggle and test a bit. Test them on your computer with ten cases, including bit 0 and bit 7.', 'ছোট চারটি function লিখুন: bit চালু, বন্ধ, উল্টানো আর দেখা। নিজের কম্পিউটারে দশটি উদাহরণে পরীক্ষা করুন, bit 0 আর bit 7-ও যেন থাকে।'], link: 'samek',
            quiz: [
                { q: ['uint8_t x = 250; x += 10; What is x?', 'uint8_t x = 250; x += 10; এখন x কত?'], right: '4', wrong: ['260', '255'], why: ['After 255 it starts again at 0: 260 - 256 = 4.', '255-এর পরে আবার 0 থেকে শুরু: 260 - 256 = 4।'] },
                { q: ['How do you turn on only bit 2?', 'শুধু bit 2 চালু করবেন কীভাবে?'], right: 'reg |= (1u << 2)', wrong: ['reg = (1u << 2)', 'reg &= (1u << 2)'], why: ['OR leaves the other bits as they are.', 'OR করলে বাকি bit যেমন ছিল তেমনই থাকে।'] },
            ] },
        { id: 'no-delay', title: ['Do two things at once without delay()', 'delay() ছাড়াই একসঙ্গে দুটি কাজ'], min: 25,
            idea: [
                ['delay(1000) makes the chip stand still for a second. It sees no button and no sensor. Better: look at the clock and ask, "Is it time yet?" If not, go on at once. The loop then runs thousands of times a second and has time for everything.', 'delay(1000) দিলে chip এক সেকেন্ড দাঁড়িয়ে থাকে। তখন সে বোতামও দেখে না, সেন্সরও না। তার চেয়ে ঘড়ি দেখে জিজ্ঞেস করুন, “সময় কি হয়েছে?” না হলে সঙ্গে সঙ্গে এগিয়ে যান। তখন loop সেকেন্ডে হাজার হাজার বার ঘোরে, আর সবকিছুর জন্যই সময় থাকে।'],
                ['Always write it as a difference: now - last >= interval. The clock millis() starts again from 0 after about 49.7 days. With unsigned numbers the difference is still right at that moment. The other form, now >= last + interval, fails then, seven weeks after you delivered the device.', 'সব সময় বিয়োগ হিসেবে লিখুন: now - last >= interval। millis() ঘড়িটি প্রায় ৪৯.৭ দিন পরে আবার 0 থেকে শুরু হয়। Unsigned সংখ্যা হলে ঠিক সেই মুহূর্তেও বিয়োগফল ঠিক থাকে। অন্যভাবে লিখলে, মানে now >= last + interval, তখন ভুল হয়, আর সেটি ঘটে যন্ত্র হাতে দেওয়ার সাত সপ্তাহ পরে।'],
            ],
            example: { code: `uint32_t lastBlink = 0, lastRead = 0;
bool on = false;

void loop() {
  uint32_t now = millis();

  if (now - lastBlink >= 500) {      // twice a second
    lastBlink = now;
    on = !on;
    digitalWrite(LED, on);
  }
  if (now - lastRead >= 2000) {      // every 2 seconds
    lastRead = now;
    readSensor();
  }
  checkButton();                     // always
}`,
                note: ['Three jobs with three rhythms, and none waits for the other.', 'তিনটি কাজ, তিনটি আলাদা তাল, আর কেউ কারও জন্য বসে থাকে না।'] },
            mistakes: [['Storing millis() in an int. On small chips it overflows after 32 seconds.', 'millis()-এর মান int-এ রাখা। ছোট chip-এ ৩২ সেকেন্ড পরেই তা উপচে যায়।'], ['Hiding a long wait in a library call and wondering about a lazy button.', 'কোনো library-র ভেতরে লম্বা অপেক্ষা রেখে বোতাম দেরিতে কাজ করছে কেন তা ভাবা।']],
            task: ['Blink one LED every 300 ms and another every 1,000 ms, and print a line at once when a button is pressed. Do not use delay.', 'একটি LED ৩০০ ms পরপর, আরেকটি ১,০০০ ms পরপর জ্বালান-নেভান, আর বোতাম চাপলেই একটি লাইন ছাপান। delay ব্যবহার করবেন না।'], link: 'examples',
            quiz: [
                { q: ['What is wrong with delay(5000) in the loop?', 'loop-এর ভেতরে delay(5000) রাখলে সমস্যা কী?'], right: ['Nothing else happens for 5 seconds', '৫ সেকেন্ড আর কোনো কাজ হয় না'], wrong: [['The chip gets hot', 'Chip গরম হয়ে যায়'], ['It uses all memory', 'সব মেমোরি শেষ হয়']], why: ['Buttons and sensors go unnoticed.', 'তখন বোতাম বা সেন্সর কেউ খেয়াল করে না।'] },
                { q: ['Which form survives the restart of the clock?', 'ঘড়ি আবার 0 থেকে শুরু হলেও কোনটি ঠিক কাজ করে?'], right: 'now - last >= 500', wrong: ['now >= last + 500', 'now == last + 500'], why: ['The unsigned difference stays correct.', 'Unsigned বিয়োগফল তখনও ঠিক থাকে।'] },
            ] },
        { id: 'state-machine', title: ['Give each state a name', 'প্রতিটি অবস্থার একটি নাম দিন'], min: 25,
            idea: [
                ['A device with five flags such as isHeating and doorOpen has 32 combinations, and most of them make no sense. A state machine has a few named states, and the device is always in exactly one: idle, heating, done, error. For each you write what happens there and what leads to the next.', 'isHeating, doorOpen, এমন পাঁচটি flag থাকলে ৩২ রকম মিশ্রণ হয়, যার বেশির ভাগেরই মানে নেই। State machine-এ থাকে নাম দেওয়া কয়েকটি অবস্থা, আর যন্ত্রটি সব সময় ঠিক একটিতেই থাকে: idle, heating, done, error। প্রতিটির জন্য লিখুন সেখানে কী হয়, আর কী ঘটলে পরেরটিতে যায়।'],
                ['Draw it first: circles and arrows. The drawing asks good questions before the code does. What if the sensor fails while heating? What if the door is opened? Each state that uses power needs an arrow to a safe one, also when nobody presses anything. A time limit is the simplest guard.', 'আগে এঁকে ফেলুন: গোল আর তীর। কোডের আগেই ছবিটি ভালো প্রশ্ন তোলে। গরম করার সময় সেন্সর নষ্ট হলে কী হবে? দরজা খুললে? যেসব অবস্থায় শক্তি খরচ হয়, তার প্রতিটি থেকে নিরাপদ একটি অবস্থায় যাওয়ার তীর থাকতে হবে, কেউ কিছু না চাপলেও। সবচেয়ে সহজ পাহারাদার হলো সময়ের সীমা।'],
            ],
            example: { code: `enum State { IDLE, HEATING, DONE, ERROR };
State state = IDLE;
uint32_t since = 0;

void go(State next) { state = next; since = millis(); }

void step(float temp, bool start) {
  bool sensorOk = temp > -20 && temp < 120;
  if (!sensorOk) go(ERROR);

  switch (state) {
    case IDLE:    heater(false); if (start) go(HEATING); break;
    case HEATING: heater(true);
                  if (temp >= 60) go(DONE);
                  else if (millis() - since > 600000) go(ERROR);
                  break;
    case DONE:    heater(false); break;
    case ERROR:   heater(false); break;   // needs a person
  }
}`,
                note: ['600,000 ms are ten minutes. If the water is still cold then, something is broken.', '600,000 ms মানে দশ মিনিট। তখনো পানি ঠান্ডা থাকলে কিছু একটা নষ্ট।'] },
            mistakes: [['Leaving the heater on when the sensor cable falls off.', 'সেন্সরের তার খুলে গেলেও heater চালু থাকা।'], ['Changing the state in ten different places of the code.', 'কোডের দশ জায়গা থেকে অবস্থা বদলানো।']],
            task: ['Draw a state machine for a traffic light with a pedestrian button. Then write it, and test what happens if the button is held down for ever.', 'পথচারীর বোতামসহ একটি ট্রাফিক লাইটের state machine আঁকুন। তারপর লিখুন, আর বোতাম অনেকক্ষণ চেপে ধরে রাখলে কী হয় পরীক্ষা করুন।'], link: 'utaustin',
            quiz: [
                { q: ['In how many states is a state machine at one time?', 'State machine একসময়ে কয়টি অবস্থায় থাকে?'], right: ['Exactly one', 'ঠিক একটিতে'], wrong: [['All', 'সবগুলোতে'], ['Two', 'দুটিতে']], why: ['That is why impossible mixtures cannot occur.', 'তাই অসম্ভব কোনো মিশ্রণ হতেই পারে না।'] },
                { q: ['The sensor gives -127 while heating. What should happen?', 'গরম করার সময় সেন্সর দিচ্ছে -127। কী হওয়া উচিত?'], right: ['Heater off, state error', 'Heater বন্ধ, অবস্থা error'], wrong: [['Heat more, it is cold', 'আরও গরম করা, ঠান্ডা তো'], ['Nothing', 'কিছুই না']], why: ['The value is impossible, so the sensor is broken.', 'এমন মান অসম্ভব, মানে সেন্সরটিই নষ্ট।'] },
            ] },
        { id: 'debounce-idea', title: ['Why one press counts as seven', 'একবার চাপলে সাতবার গোনে কেন'], min: 20,
            idea: [
                ['Two pieces of metal hit each other and bounce, like a dropped ball. For some milliseconds the button says on, off, on, off. A human sees one press, a chip that looks ten thousand times a second sees seven. This is not a fault of the button. All of them do it.', 'দুটি ধাতুর টুকরো ধাক্কা খেয়ে লাফায়, হাত থেকে পড়া বলের মতো। কয়েক millisecond ধরে বোতামটি বলে চালু, বন্ধ, চালু, বন্ধ। মানুষ দেখে একবার চাপা, আর সেকেন্ডে দশ হাজার বার তাকানো chip দেখে সাতবার। এটি বোতামের দোষ নয়। সব বোতামই এমন করে।'],
                ['The cure: believe a change only when it has held still for 20 to 50 milliseconds. Each time the value jumps, start the wait again. And react to the change, not to the state: "was up, is now down" happens once, "is down" is true a thousand times.', 'সমাধান হলো, মান ২০ থেকে ৫০ millisecond স্থির থাকলে তবেই বদলটি বিশ্বাস করা। মান লাফালেই আবার নতুন করে অপেক্ষা শুরু। আর কাজ করুন বদল দেখে, অবস্থা দেখে নয়: “ওপরে ছিল, এখন নিচে” একবারই ঘটে, কিন্তু “নিচে আছে” হাজারবার সত্যি হয়।'],
            ],
            example: { code: `bool stable = HIGH, last = HIGH;
uint32_t changedAt = 0;

bool pressedNow() {                 // true once per press
  bool raw = digitalRead(BUTTON);
  if (raw != last) { last = raw; changedAt = millis(); }

  if (raw != stable && millis() - changedAt >= 30) {
    stable = raw;
    return stable == LOW;
  }
  return false;
}

raw:     1 0 1 0 0 1 0 0 0 0 0 0 0 0
stable:  1 1 1 1 1 1 1 1 1 1 0 0 0 0`,
                note: ['The lower line changes only once, some moments after the last jump.', 'নিচের লাইনটি বদলায় মাত্র একবার, শেষ লাফের একটু পরে।'] },
            mistakes: [['Curing it with delay(200). Quick presses are then lost.', 'delay(200) দিয়ে সমাধান করা। তাতে তাড়াতাড়ি চাপা বোতাম হারিয়ে যায়।'], ['Waiting only after the press and not after the release. It bounces too.', 'শুধু চাপার পরে অপেক্ষা করা, ছাড়ার পরে নয়। ছাড়ার সময়ও তো লাফায়।']],
            task: ['Count 20 presses of a button without and with this function. How many does the chip see in each case?', 'এই function ছাড়া আর সহ, দুভাবে বোতামটি ২০ বার চাপুন। Chip কোনবার কয়টি গুনল?'], link: 'wokwi',
            quiz: [
                { q: ['Why does a button bounce?', 'বোতাম লাফায় কেন?'], right: ['The metal contacts spring apart for a moment', 'ধাতুর দুই অংশ ধাক্কা খেয়ে মুহূর্তের জন্য আলাদা হয়'], wrong: [['The code is too slow', 'কোড খুব ধীর'], ['The battery is empty', 'ব্যাটারি শেষ']], why: ['It is mechanics, not electronics.', 'এটি যান্ত্রিক ব্যাপার, ইলেকট্রনিক্সের নয়।'] },
                { q: ['The value jumps again after 10 ms. The limit is 30 ms. What do you do?', '১০ ms পরে মান আবার লাফাল। সীমা ৩০ ms। কী করবেন?'], right: ['Start waiting again', 'আবার নতুন করে অপেক্ষা শুরু করব'], wrong: [['Accept the change', 'বদলটি মেনে নেব'], ['Restart the chip', 'Chip আবার চালু করব']], why: ['It has not held still for 30 ms yet.', 'এখনো টানা ৩০ ms স্থির থাকেনি।'] },
            ] },
    ],
    'buses-rtos': [
        { id: 'uart-i2c-spi', title: ['UART, I2C, SPI: three ways to talk', 'UART, I2C, SPI: কথা বলার তিন উপায়'], min: 25,
            idea: [
                ['UART is a telephone between two: one wire to speak, one to listen, and both must agree on the speed. I2C is a classroom: two shared wires, and the teacher calls a pupil by number. SPI is a fast conveyor belt with a clock and an own select wire for each partner. Choose by the number of parts and by speed.', 'UART হলো দুজনের টেলিফোন: একটি তার বলার, একটি শোনার, আর দুজনকেই গতি আগে থেকে ঠিক করতে হয়। I2C একটি শ্রেণিকক্ষ: দুটি তার সবার, আর শিক্ষক নম্বর ধরে একজনকে ডাকেন। SPI হলো ঘড়িসহ দ্রুত একটি চলন্ত ফিতা, আর প্রতিটি সঙ্গীর জন্য আলাদা একটি select তার। কয়টি যন্ত্র আর কত গতি লাগবে, তা দেখে বেছে নিন।'],
                ['Typical faults are simple. UART: TX must go to RX, crossed; strange signs mean the wrong speed. I2C: both wires need pull-up resistors, and two sensors with the same address disturb each other. Run an I2C scanner first: if the device does not appear, look at the wires, not at the code.', 'চেনা সমস্যাগুলো সহজ। UART: TX যাবে RX-এ, মানে আড়াআড়ি। অদ্ভুত চিহ্ন দেখা গেলে গতি মেলেনি। I2C: দুটি তারেই pull-up resistor লাগে, আর একই ঠিকানার দুটি সেন্সর একে অন্যকে জ্বালায়। আগে একটি I2C scanner চালান। যন্ত্রটি তাতে না এলে কোড নয়, তার দেখুন।'],
            ],
            example: { code: `         wires        speed (usual)     good for
UART     2            9,600-115,200     GPS, debug text
I2C      2 for all    100-400 kHz       many slow sensors
SPI      3 + 1 each   1-40 MHz          display, SD card

I2C scanner
found 0x3C    small display
found 0x76    temperature and pressure
expected 0x68: missing -> check wire, power, address pin`,
                note: ['The numbers with 0x are the addresses. The datasheet tells which one your part has.', '0x দিয়ে শুরু সংখ্যাগুলো ঠিকানা। আপনার যন্ত্রের কোনটি, datasheet-এ লেখা আছে।'] },
            mistakes: [['Connecting TX to TX and RX to RX.', 'TX-এর সঙ্গে TX আর RX-এর সঙ্গে RX লাগানো।'], ['Running I2C over three metres of cable and wondering about errors.', 'তিন মিটার তার দিয়ে I2C চালিয়ে ভুল আসছে কেন তা ভাবা।']],
            task: ['For a weather station with display, GPS, SD card and two sensors, choose a bus for each part. Draw all wires.', 'একটি আবহাওয়া কেন্দ্রে থাকবে display, GPS, SD card আর দুটি সেন্সর। প্রতিটির জন্য একটি bus বাছুন, আর সব তার এঁকে দেখান।'], link: 'i2c',
            quiz: [
                { q: ['Which one lets many devices share two wires?', 'কোনটিতে দুটি তারে অনেক যন্ত্র লাগানো যায়?'], right: 'I2C', wrong: ['UART', 'SPI'], why: ['Each device has its own address.', 'প্রতিটি যন্ত্রের নিজের ঠিকানা থাকে।'] },
                { q: ['UART shows strange signs. What is the first suspicion?', 'UART-এ অদ্ভুত চিহ্ন আসছে। প্রথম সন্দেহ কী?'], right: ['The speeds differ', 'দুই দিকের গতি মেলে না'], wrong: [['The LED is broken', 'LED নষ্ট'], ['The address is wrong', 'ঠিকানা ভুল']], why: ['UART has no clock wire, both sides must agree.', 'UART-এ ঘড়ির তার নেই, দুই পক্ষকেই আগে গতি ঠিক করতে হয়।'] },
            ] },
        { id: 'datasheet-bytes', title: ['Read a datasheet, turn bytes into degrees', 'Datasheet পড়ুন, byte থেকে তাপমাত্রা বানান'], min: 30,
            idea: [
                ['Nobody reads 80 pages. Look for five things: the voltage limits, the wires, the address, the table of registers, and the formula for the value. The rest you read when you need it. Mark these pages; you will come back to them ten times.', '৮০ পাতা কেউ পড়েন না। পাঁচটি জিনিস খুঁজুন: voltage-এর সীমা, কোন তার কোথায়, ঠিকানা, register-এর টেবিল, আর মান বের করার সূত্র। বাকিটা দরকার হলে পড়বেন। এই পাতাগুলোতে দাগ দিয়ে রাখুন, দশবার ফিরে আসতে হবে।'],
                ['A temperature often arrives in two bytes. Shift the first by eight places and add the second. Check which one comes first, the high or the low byte. If the value can be negative, it must be read as a signed number, or minus 2 degrees becomes 254. A checksum at the end tells if the bytes arrived unharmed.', 'তাপমাত্রা প্রায়ই আসে দুটি byte-এ। প্রথমটিকে আট ঘর সরিয়ে দ্বিতীয়টি যোগ করুন। কোনটি আগে আসে দেখে নিন, বড় দিকেরটি নাকি ছোট দিকের। মান ঋণাত্মক হতে পারলে signed হিসেবে পড়তে হবে, নইলে মাইনাস ২ ডিগ্রি হয়ে যায় ২৫৪। শেষের checksum বলে দেয় byte-গুলো ঠিকঠাক এসেছে কি না।'],
            ],
            example: { code: `Datasheet: 16 bits, signed, high byte first, 1/256 degree

bytes 0x19 0x80
raw  = 0x19 * 256 + 0x80 = 6528
temp = 6528 / 256.0      = 25.5 degrees

bytes 0xFE 0x00
int16_t raw = (int16_t)((0xFE << 8) | 0x00);   // -512
temp = -512 / 256.0      = -2.0 degrees
as unsigned: 65024 / 256 = 254 degrees   (wrong)`,
                note: ['Test the code with the example of the datasheet and with one negative value.', 'Datasheet-এর উদাহরণটি আর একটি ঋণাত্মক মান দিয়ে কোড পরীক্ষা করুন।'] },
            mistakes: [['Mixing up high and low byte. The value then jumps wildly.', 'দুটি byte উল্টে ফেলা। তখন মান এলোমেলো লাফায়।'], ['Ignoring a wrong checksum and using the value anyway.', 'Checksum না মিললেও মানটি ব্যবহার করা।']],
            task: ['Take the datasheet of any temperature sensor. Find the five things in ten minutes and calculate two values by hand.', 'যেকোনো একটি তাপমাত্রা সেন্সরের datasheet নিন। দশ মিনিটে পাঁচটি জিনিস খুঁজুন, আর হাতে দুটি মান হিসাব করুন।'], link: 'i2c',
            quiz: [
                { q: ['High byte 0x01, low byte 0x10. What number is it?', 'বড় দিকের byte 0x01, ছোট দিকের 0x10। সংখ্যাটি কত?'], right: '272', wrong: ['17', '110'], why: ['1 x 256 + 16 = 272.', 'হিসাবটি হলো 1 × 256 + 16 = 272।'] },
                { q: ['It is freezing, and your program shows 254 degrees. What is wrong?', 'বাইরে বরফ জমছে, আপনার প্রোগ্রাম দেখাচ্ছে ২৫৪ ডিগ্রি। ভুল কোথায়?'], right: ['A signed value was read as unsigned', 'Signed মান unsigned হিসেবে পড়া হয়েছে'], wrong: [['The sensor is on fire', 'সেন্সরে আগুন লেগেছে'], ['The cable is too short', 'তার খুব ছোট']], why: ['Minus 2 then turns into a large number.', 'তখন মাইনাস ২ বড় একটি সংখ্যা হয়ে যায়।'] },
            ] },
        { id: 'interrupts', title: ['Interrupts: the doorbell of the chip', 'Interrupt: chip-এর কলিং বেল'], min: 25,
            idea: [
                ['You can open the door every minute to see if somebody is there, or you can have a bell. An interrupt is the bell: the chip leaves its work, runs a short function, and goes on exactly where it was. So even a pulse of a few microseconds is not missed.', 'প্রতি মিনিটে দরজা খুলে দেখা যায় কেউ এসেছেন কি না, আবার একটি কলিং বেলও লাগানো যায়। Interrupt হলো সেই বেল: chip হাতের কাজ রেখে ছোট একটি function চালায়, তারপর ঠিক যেখানে ছিল সেখান থেকেই এগোয়। তাই কয়েক microsecond-এর সংকেতও হারায় না।'],
                ['Keep this function very short: note something, set a flag, leave. No printing, no waiting, no long calculation. The work is done later in the loop. If both sides use a value of several bytes, the interrupt can come in the middle of reading. So copy it quickly while interrupts are off.', 'এই function-টি খুব ছোট রাখুন: কিছু টুকে নিন, একটি flag বসান, বেরিয়ে যান। ছাপানো নয়, অপেক্ষা নয়, লম্বা হিসাবও নয়। আসল কাজ পরে loop-এ হবে। কয়েক byte-এর একটি মান দুই দিকই ব্যবহার করলে পড়ার মাঝখানেই interrupt চলে আসতে পারে। তাই interrupt একটু বন্ধ রেখে দ্রুত কপি করে নিন।'],
            ],
            example: { code: `volatile uint32_t pulses = 0;

void IRAM_ATTR onPulse() { pulses++; }     // short!  (ESP32)

void setup() {
  Serial.begin(115200);
  pinMode(FLOW, INPUT_PULLUP);
  attachInterrupt(digitalPinToInterrupt(FLOW), onPulse, FALLING);
}

void loop() {
  static uint32_t last = 0;
  if (millis() - last >= 1000) {
    last = millis();
    noInterrupts();
    uint32_t n = pulses;  pulses = 0;      // quick copy
    interrupts();
    Serial.println(n / 7.5);               // litres per minute
  }
}`,
                note: ['7.5 pulses a second for each litre a minute is the value of this made-up sensor. Yours is in the datasheet.', 'প্রতি মিনিটে এক লিটারের জন্য সেকেন্ডে ৭.৫টি সংকেত, এটি এই বানানো সেন্সরের মান। আপনারটির মান datasheet-এ আছে।'] },
            mistakes: [['Calling Serial.print or delay inside the interrupt.', 'Interrupt-এর ভেতরে Serial.print বা delay ডাকা।'], ['Forgetting volatile. The loop may then never see the new value.', 'volatile লিখতে ভুলে যাওয়া। তখন loop হয়তো নতুন মান কখনোই দেখে না।']],
            task: ['Count the pulses of a signal once by asking in the loop and once by interrupt. Put a delay of 50 ms into the loop and compare.', 'একটি সংকেতের pulse দুভাবে গুনুন: loop-এ বারবার দেখে, আর interrupt দিয়ে। loop-এ ৫০ ms delay বসিয়ে দুটি ফল মেলান।'], link: 'samek',
            quiz: [
                { q: ['What belongs in an interrupt function?', 'Interrupt function-এ কী থাকা উচিত?'], right: ['A short note, such as a counter', 'ছোট একটি কাজ, যেমন গুনে রাখা'], wrong: [['A long calculation', 'লম্বা হিসাব'], ['A wait of a second', 'এক সেকেন্ড অপেক্ষা']], why: ['Everything else stands still meanwhile.', 'ততক্ষণ বাকি সবকিছু থেমে থাকে।'] },
                { q: ['Why is the counter volatile?', 'গণনার variable-টি volatile কেন?'], right: ['It changes outside the normal flow', 'এটি স্বাভাবিক ধারার বাইরে বদলায়'], wrong: [['It saves memory', 'মেমোরি বাঁচে'], ['It makes it faster', 'দ্রুত হয়']], why: ['The compiler must read it again each time.', 'Compiler-কে প্রতিবার নতুন করে পড়তে হয়।'] },
            ] },
        { id: 'rtos-tasks', title: ['Many workers, one kitchen: RTOS', 'এক রান্নাঘর, অনেক কর্মী: RTOS'], min: 30,
            idea: [
                ['With an RTOS such as FreeRTOS you write several small programs, called tasks, each with its own endless loop. The system switches between them so quickly that they seem to run together. Who is more urgent gets the chip first. A task that waits costs nothing, so waiting is good here.', 'FreeRTOS-এর মতো RTOS-এ আপনি লেখেন ছোট ছোট কয়েকটি প্রোগ্রাম, যাদের বলে task, প্রতিটির নিজের অশেষ loop। সিস্টেম এত দ্রুত একটি থেকে আরেকটিতে যায় যে মনে হয় সব একসঙ্গে চলছে। যেটি বেশি জরুরি, chip আগে সেটিই পায়। যে task অপেক্ষা করছে, তার কোনো খরচ নেই, তাই এখানে অপেক্ষা করা ভালো।'],
                ['Tasks should not reach into the same variable. Let them pass notes instead: a queue. One puts a measured value in, the other takes it out and sleeps while the queue is empty. For a shared thing such as the I2C bus use a mutex, the key to the only bathroom. Give it back quickly.', 'একাধিক task একই variable-এ হাত দেবে না। তার বদলে চিরকুট চালাচালি করুক, মানে queue। একজন মাপা মান রাখে, আরেকজন তুলে নেয়, আর খালি থাকলে ঘুমায়। I2C-র মতো সবার একটি জিনিসের জন্য mutex ব্যবহার করুন, একমাত্র বাথরুমের চাবির মতো। কাজ শেষে তাড়াতাড়ি ফেরত দিন।'],
            ],
            example: { code: `QueueHandle_t q;

void readTask(void*) {
  for (;;) {
    float t = readTemperature();
    xQueueSend(q, &t, 0);
    vTaskDelay(pdMS_TO_TICKS(1000));      // sleeps, others work
  }
}
void sendTask(void*) {
  float t;
  for (;;)
    if (xQueueReceive(q, &t, portMAX_DELAY)) publish(t);
}
void setup() {
  q = xQueueCreate(10, sizeof(float));
  xTaskCreate(readTask, "read", 4096, NULL, 2, NULL);
  xTaskCreate(sendTask, "send", 4096, NULL, 1, NULL);
}`,
                note: ['If sending takes 5 seconds, 5 values wait in the queue and nothing is lost. After 10 it is full.', 'পাঠাতে ৫ সেকেন্ড লাগলে ৫টি মান queue-তে অপেক্ষা করে, কিছুই হারায় না। ১০টির পরে সেটি ভরে যায়।'] },
            mistakes: [['Writing an urgent task without any waiting. All others starve.', 'কোনো অপেক্ষা ছাড়া জরুরি একটি task লেখা। তখন বাকিরা কিছুই পায় না।'], ['Giving each task a tiny stack and being surprised by random restarts.', 'প্রতিটি task-কে খুব ছোট stack দেওয়া, আর হঠাৎ হঠাৎ restart হচ্ছে দেখে অবাক হওয়া।']],
            task: ['In the simulator write two tasks and a queue: one reads a button, the other blinks as often as it was pressed. Slow the second one and watch the queue.', 'Simulator-এ দুটি task আর একটি queue লিখুন: একটি বোতাম পড়ে, অন্যটি যতবার চাপা হয়েছে ততবার আলো জ্বালায়। দ্বিতীয়টি ধীর করে দিন, আর queue-র অবস্থা দেখুন।'], link: 'rtos',
            quiz: [
                { q: ['How should two tasks exchange values?', 'দুটি task একে অন্যকে মান দেবে কীভাবে?'], right: ['Through a queue', 'Queue দিয়ে'], wrong: [['Through any global variable', 'যেকোনো global variable দিয়ে'], ['By restarting', 'আবার চালু হয়ে']], why: ['The queue hands over whole values, one at a time.', 'Queue একবারে একটি করে পুরো মান হাতবদল করে।'] },
                { q: ['An urgent task never waits. What happens to the others?', 'জরুরি একটি task কখনো অপেক্ষা করে না। বাকিদের কী হয়?'], right: ['They get no time', 'তারা সময়ই পায় না'], wrong: [['They run faster', 'তারা দ্রুত চলে'], ['Nothing changes', 'কিছু বদলায় না']], why: ['The higher priority always goes first.', 'যার priority বেশি, সে-ই সব সময় আগে।'] },
            ] },
    ],
    power: [
        { id: 'average-current', title: ['How long will the battery last?', 'ব্যাটারি কত দিন চলবে?'], min: 25,
            idea: [
                ['A device that wakes for two seconds and sleeps for ten minutes uses very different currents. What counts is the average. Multiply each current by its time, add up, and divide by the whole cycle. Then divide the capacity of the battery by this average, and you have hours.', 'যে যন্ত্র দুই সেকেন্ড জেগে দশ মিনিট ঘুমায়, তার current একেক সময় একেক রকম। আসল হলো গড়। প্রতিটি current-কে তার সময় দিয়ে গুণ করুন, যোগ করুন, আর পুরো চক্রের সময় দিয়ে ভাগ করুন। তারপর ব্যাটারির ক্ষমতাকে এই গড় দিয়ে ভাগ করলে পাবেন কত ঘণ্টা চলবে।'],
                ['The result tells you where to save. If the short waking time eats most, send less often or be quicker. If sleeping eats most, look for hidden consumers. And do not believe the label completely: cold, age and the regulator take their part. Count with about 70 percent.', 'ফলটিই বলে দেয় কোথায় বাঁচাতে হবে। জেগে থাকার অল্প সময়টুকুই বেশি খেলে কম কম পাঠান, বা তাড়াতাড়ি কাজ সারুন। ঘুমের সময় বেশি খেলে লুকানো খরচ খুঁজুন। আর ব্যাটারির গায়ের লেখা পুরো বিশ্বাস করবেন না: ঠান্ডা, বয়স আর regulator তাদের ভাগ নিয়ে নেয়। প্রায় ৭০ শতাংশ ধরে হিসাব করুন।'],
            ],
            example: { code: `Every 10 minutes (600 s)
awake     2 s   at 120 mA         2 x 120     = 240.0
asleep  598 s   at 0.02 mA      598 x 0.02    =  12.0
                                 sum          = 252.0 mAs
average                          252 / 600    = 0.42 mA

battery 2,000 mAh, 70 %          1,400 / 0.42 = 3,333 h
                                              = 139 days

Every 30 minutes instead: average 0.153 mA -> 381 days`,
                note: ['95 percent goes into two seconds. Sending three times less often gives almost three times the life.', '৯৫ শতাংশ খরচ হয় ওই দুই সেকেন্ডেই। তিন ভাগের এক ভাগ বার পাঠালে ব্যাটারি চলে প্রায় তিন গুণ।'] },
            mistakes: [['Taking the middle of the two currents, (120 + 0.02) / 2.', 'দুটি current যোগ করে দুই দিয়ে ভাগ করা, (120 + 0.02) / 2।'], ['Mixing seconds, minutes and hours in one line.', 'এক হিসাবে সেকেন্ড, মিনিট আর ঘণ্টা মিশিয়ে ফেলা।']],
            task: ['A door sensor wakes 40 times a day for 3 seconds at 90 mA and sleeps at 0.01 mA. Calculate the life with 1,000 mAh and 70 percent.', 'দরজার একটি সেন্সর দিনে ৪০ বার ৩ সেকেন্ড করে জাগে, তখন নেয় ৯০ mA, আর ঘুমে ০.০১ mA। ১,০০০ mAh আর ৭০ শতাংশ ধরে কত দিন চলবে, হিসাব করুন।'], link: 'lowpower',
            quiz: [
                { q: ['1 s at 100 mA, 99 s at 0 mA. What is the average?', '১ সেকেন্ড ১০০ mA, ৯৯ সেকেন্ড ০ mA। গড় কত?'], right: '1 mA', wrong: ['50 mA', '100 mA'], why: ['100 mAs divided by 100 s.', '100 mAs ভাগ 100 সেকেন্ড।'] },
                { q: ['Capacity 1,000 mAh, average 2 mA. How long in theory?', 'ক্ষমতা ১,০০০ mAh, গড় ২ mA। হিসাবে কতক্ষণ চলবে?'], right: ['500 hours', '৫০০ ঘণ্টা'], wrong: [['2,000 hours', '২,০০০ ঘণ্টা'], ['50 hours', '৫০ ঘণ্টা']], why: ['1,000 / 2 = 500.', '1,000-কে 2 দিয়ে ভাগ করলে 500।'] },
            ] },
        { id: 'deep-sleep', title: ['Sleep deeply, wake up for a reason', 'গভীর ঘুম, আর কারণ থাকলে জাগা'], min: 25,
            idea: [
                ['In deep sleep nearly the whole chip is off, and an ESP32 falls from about 100 milliamperes to some hundredths. The price: it forgets. After waking, the program begins again at the top, as after switching on. What must survive goes into the small RTC memory or into flash.', 'Deep sleep-এ প্রায় পুরো chip-ই বন্ধ থাকে, আর একটি ESP32-এর খরচ প্রায় ১০০ milliampere থেকে নেমে আসে এক milliampere-এর শত ভাগের কয়েক ভাগে। এর দাম হলো ভুলে যাওয়া। জাগার পরে প্রোগ্রাম আবার শুরু থেকেই চলে, যেন নতুন করে চালু হলো। যা মনে রাখতে হবে তা রাখুন ছোট RTC memory-তে, বা flash-এ।'],
                ['It can be woken by a timer, a pin or a touch. Ask on waking what the reason was, and do only what fits. Set a limit for the Wi-Fi too: if the router is off, a device that keeps trying empties the battery in a day. Better give up after ten seconds, keep the value, and try next time.', 'একে জাগাতে পারে timer, একটি pin বা ছোঁয়া। জাগার পরে কারণটি জিজ্ঞেস করুন, আর শুধু সেই কাজটুকুই করুন। Wi-Fi-এর জন্যও সময় বেঁধে দিন: router বন্ধ থাকলে যে যন্ত্র চেষ্টা করেই যায়, সে এক দিনেই ব্যাটারি শেষ করে। দশ সেকেন্ড পরে হাল ছাড়ুন, মানটি রেখে দিন, পরের বার আবার চেষ্টা করুন।'],
            ],
            example: { code: `RTC_DATA_ATTR int count = 0;        // survives deep sleep

void setup() {
  count++;
  float t = readTemperature();

  uint32_t start = millis();
  WiFi.begin(SSID, PASS);
  while (WiFi.status() != WL_CONNECTED && millis() - start < 10000)
    delay(50);
  if (WiFi.status() == WL_CONNECTED) publish(t, count);

  esp_sleep_enable_timer_wakeup(600ULL * 1000000ULL);  // 600 s
  esp_deep_sleep_start();
}
void loop() {}                      // never reached`,
                note: ['The time is given in microseconds. ULL keeps the big number from overflowing.', 'সময় দিতে হয় microsecond-এ। বড় সংখ্যাটি যেন উপচে না যায়, তাই ULL।'] },
            mistakes: [['Keeping a counter in a normal variable. After waking it is 0 again.', 'গণনা সাধারণ variable-এ রাখা। জাগার পরে সেটি আবার 0।'], ['Trying the Wi-Fi without any time limit.', 'সময়ের কোনো সীমা ছাড়া Wi-Fi-এর চেষ্টা করা।']],
            task: ['Write a program that wakes each 20 seconds, counts, and prints the reason for waking. Add a button that wakes it as well.', 'এমন প্রোগ্রাম লিখুন যা প্রতি ২০ সেকেন্ডে জাগে, গোনে, আর জাগার কারণ ছাপায়। একটি বোতামও যোগ করুন, যা চাপলেও জাগে।'], link: 'sleep',
            quiz: [
                { q: ['Where does the program continue after deep sleep?', 'Deep sleep-এর পরে প্রোগ্রাম কোথা থেকে চলে?'], right: ['At the beginning, in setup()', 'শুরু থেকে, setup()-এ'], wrong: [['In the next line', 'পরের লাইন থেকে'], ['Nowhere', 'আর চলেই না']], why: ['The chip starts again like after switching on.', 'Chip নতুন করে চালু হওয়ার মতোই শুরু করে।'] },
                { q: ['The router is off. What should a battery device do?', 'Router বন্ধ। ব্যাটারির যন্ত্র কী করবে?'], right: ['Give up soon and sleep', 'অল্প পরে হাল ছেড়ে ঘুমাবে'], wrong: [['Try until it works', 'না হওয়া পর্যন্ত চেষ্টা করবে'], ['Turn the LED on', 'LED জ্বালিয়ে রাখবে']], why: ['The radio is the most expensive part.', 'সবচেয়ে বেশি খরচ হয় বেতার অংশেই।'] },
            ] },
        { id: 'radio-drains', title: ['The right radio, and thieves in the circuit', 'ঠিক বেতার বাছুন, আর circuit-এর চোর ধরুন'], min: 20,
            idea: [
                ['Wi-Fi is quick, reaches the internet directly, and is thirsty. Bluetooth LE sends small values to a phone nearby and lives for months on a coin cell. LoRa reaches kilometres with very few bytes. Ask three things: how far, how much, how often? Then the choice nearly makes itself.', 'Wi-Fi দ্রুত, সরাসরি ইন্টারনেটে যায়, আর খুব পিপাসু। Bluetooth LE কাছের ফোনে ছোট ছোট মান পাঠায়, আর একটি ছোট গোল ব্যাটারিতেই কয়েক মাস চলে। LoRa কয়েক কিলোমিটার যায়, তবে মাত্র কয়েক byte নিয়ে। তিনটি প্রশ্ন করুন: কত দূর, কতটুকু, কত ঘন ঘন? তাহলে উত্তর প্রায় নিজেই চলে আসে।'],
                ['Then search for thieves. The chip sleeps at 0.01 mA, and beside it a power LED burns 2 mA day and night. An old regulator takes 5 mA for itself. A divider for measuring the battery flows all the time. Measure the current in sleep with an instrument: calculated and measured rarely agree at first.', 'এরপর চোর খুঁজুন। Chip ঘুমাচ্ছে ০.০১ mA-তে, আর পাশেই একটি power LED দিনরাত ২ mA পোড়াচ্ছে। পুরোনো একটি regulator নিজের জন্যই নেয় ৫ mA। ব্যাটারি মাপার divider দিয়ে সারাক্ষণ current বইছে। ঘুমের সময় যন্ত্র দিয়ে current মাপুন। হিসাব আর মাপ প্রথমবারে খুব কমই মেলে।'],
            ],
            example: { code: `               range        data        power
Wi-Fi          house        much        high
Bluetooth LE   room         little      very low
LoRa           kilometres   very little low
Mobile (LTE-M) country      medium      medium

Asleep, on paper            Measured
chip          0.01 mA       7.0 mA  !
                            power LED off   -> 5.0 mA
                            better regulator -> 0.02 mA`,
                note: ['2,000 mAh last 12 days at 7 mA. At 0.02 mA the battery dies of old age first.', '৭ mA-এ ২,০০০ mAh চলে ১২ দিন। আর ০.০২ mA হলে ব্যাটারি আগে বয়সের কারণেই শেষ হয়।'] },
            mistakes: [['Buying a development board for a battery product and never measuring it.', 'ব্যাটারির যন্ত্রে development board বসিয়ে একবারও না মাপা।'], ['Sending the full history each time instead of one value.', 'একটি মানের বদলে প্রতিবার পুরো ইতিহাস পাঠানো।']],
            task: ['Choose a radio for: a fish pond 3 km away, a fitness band, a camera at the door. Give the reason in one sentence each.', 'কোন বেতার নেবেন: ৩ কিলোমিটার দূরের মাছের পুকুর, হাতের fitness band, দরজার ক্যামেরা? প্রতিটির কারণ এক বাক্যে লিখুন।'], link: 'nordic',
            quiz: [
                { q: ['A field sensor is 5 km away and sends 10 bytes an hour. Which radio?', 'মাঠের সেন্সর ৫ কিমি দূরে, ঘণ্টায় ১০ byte পাঠায়। কোন বেতার?'], right: 'LoRa', wrong: ['Wi-Fi', 'Bluetooth LE'], why: ['Far, little and seldom.', 'দূর, কম আর মাঝে মাঝে।'] },
                { q: ['The chip sleeps, yet 2 mA flow. What do you suspect?', 'Chip ঘুমাচ্ছে, তবু ২ mA বইছে। কাকে সন্দেহ করবেন?'], right: ['A power LED or the regulator', 'Power LED বা regulator-কে'], wrong: [['The colour of the wire', 'তারের রংকে'], ['The code comments', 'কোডের মন্তব্যকে']], why: ['They work also while the chip is asleep.', 'Chip ঘুমালেও এরা কাজ করে যায়।'] },
            ] },
    ],
    iot: [
        { id: 'mqtt-topics', title: ['MQTT: the notice board for devices', 'MQTT: যন্ত্রদের নোটিশ বোর্ড'], min: 25,
            idea: [
                ['Devices do not talk to each other but to a broker, like a notice board. A sensor pins a message under a title, the topic. Whoever subscribed to this title gets it. The sensor need not know who reads, and tomorrow you can add a second reader without touching it.', 'যন্ত্রগুলো একে অন্যের সঙ্গে নয়, কথা বলে একটি broker-এর সঙ্গে, যেন নোটিশ বোর্ড। সেন্সর একটি শিরোনামের নিচে বার্তা সেঁটে দেয়, শিরোনামটিকে বলে topic। যারা সেই topic চেয়ে রেখেছে, তারা বার্তাটি পায়। কে পড়ছে, সেন্সরের জানার দরকার নেই। তাই কাল আরেকজন পাঠক যোগ করলেও সেন্সরে হাত দিতে হয় না।'],
                ['Topics are built like folders: farm/house1/temp. When subscribing, + stands for exactly one level and # for everything below, only at the end. Three helpers: "retain" keeps the last value for newcomers, QoS says how surely a message must arrive, and the "last will" is sent by the broker when a device suddenly disappears.', 'Topic সাজানো হয় folder-এর মতো: farm/house1/temp। চাওয়ার সময় + মানে ঠিক একটি ধাপ, আর # মানে নিচের সবকিছু, সেটি বসে শুধু শেষে। তিনটি সাহায্যকারী আছে: “retain” নতুনদের জন্য শেষ মানটি রেখে দেয়, QoS বলে বার্তা পৌঁছানো কতটা নিশ্চিত হতে হবে, আর “last will” হলো সেই বার্তা, যা কোনো যন্ত্র হঠাৎ হারিয়ে গেলে broker নিজে পাঠায়।'],
            ],
            example: { code: `farm/house1/temp     24.5
farm/house1/hum      61
farm/house2/temp     27.0
farm/house1/state    online   (retained)

farm/+/temp          both temperatures
farm/house1/#        everything of house 1
farm/#               all

last will of house1:  farm/house1/state = "offline"`,
                note: ['farm/+ would find nothing here, because the values lie one level deeper.', 'এখানে farm/+ চাইলে কিছুই পাওয়া যাবে না, কারণ মানগুলো আছে আরও এক ধাপ নিচে।'] },
            mistakes: [['Retaining commands such as "open the door". After a restart the door opens again.', '“দরজা খোলো” জাতীয় আদেশে retain দেওয়া। আবার চালু হলে দরজা আবার খুলে যায়।'], ['Using the same client id for two devices. They throw each other out.', 'দুটি যন্ত্রে একই client id দেওয়া। তখন একটি আরেকটিকে বের করে দেয়।']],
            task: ['Design the topics for a house with four rooms, three kinds of sensors and lamps. Write the subscription for "all temperatures" and "everything in the kitchen".', 'চার ঘর, তিন রকম সেন্সর আর বাতি আছে এমন একটি বাসার topic সাজান। “সব তাপমাত্রা” আর “রান্নাঘরের সবকিছু” চাইতে কী লিখবেন?'], link: 'mqtt',
            quiz: [
                { q: ['What does farm/+/temp match?', 'farm/+/temp-এর সঙ্গে কোনটি মেলে?'], right: 'farm/house7/temp', wrong: ['farm/temp', 'farm/a/b/temp'], why: ['+ stands for exactly one level.', '+ মানে ঠিক একটি ধাপ।'] },
                { q: ['A device loses power. How do others learn of it?', 'একটি যন্ত্রের বিদ্যুৎ চলে গেল। অন্যরা জানবে কীভাবে?'], right: ['The broker sends its last will', 'Broker তার last will পাঠায়'], wrong: [['It writes a goodbye', 'সে নিজেই বিদায় লেখে'], ['They cannot', 'জানার উপায় নেই']], why: ['The text was left with the broker beforehand.', 'বার্তাটি আগেই broker-এর কাছে রেখে দেওয়া ছিল।'] },
            ] },
        { id: 'offline-first', title: ['The network will fail. Plan for it.', 'নেটওয়ার্ক যাবেই, তাই আগে ভাবুন'], min: 25,
            idea: [
                ['On your desk the Wi-Fi is always there. In a field it is gone for hours. So a device must do its main job alone: the pump in the greenhouse decides by its own sensor, and the cloud only watches and changes settings. Otherwise a broken router kills the tomatoes.', 'আপনার টেবিলে Wi-Fi সব সময় থাকে। মাঠে কয়েক ঘণ্টা থাকে না। তাই যন্ত্রকে তার আসল কাজ একাই করতে হবে: গ্রিনহাউসের পাম্প সিদ্ধান্ত নেয় নিজের সেন্সর দেখে, আর cloud শুধু নজর রাখে আর সেটিংস বদলায়। নইলে একটি নষ্ট router-ই টমেটোগুলো মেরে ফেলবে।'],
                ['Keep the values in a buffer with their time, and send them later. When it is full, drop the oldest. On errors wait longer each time: 1, 2, 4, 8 seconds, up to a limit, plus a small random part. Otherwise a thousand devices knock at the same second when the power returns.', 'মানগুলো সময়সহ একটি buffer-এ রাখুন, পরে পাঠান। ভরে গেলে সবচেয়ে পুরোনোটি ফেলে দিন। ভুল হলে প্রতিবার বেশি অপেক্ষা করুন: ১, ২, ৪, ৮ সেকেন্ড, একটি সীমা পর্যন্ত, সঙ্গে একটু এলোমেলো সময়। নইলে বিদ্যুৎ ফেরার সঙ্গে সঙ্গে হাজার যন্ত্র একই সেকেন্ডে দরজায় কড়া নাড়ে।'],
            ],
            example: { code: `14:00  24.1  sent
14:10  24.6  no network -> buffer [14:10]
14:20  25.2  no network -> buffer [14:10, 14:20]
14:30  25.9  network    -> send 14:10, 14:20, 14:30

wait = min(300, 2^tries) + random(0..3) seconds
tries  1  2  3  4  5   6   7    8    9
base   2  4  8 16 32  64 128  256  300

The pump:  if (soil < 30) on;  if (soil > 45) off;   // no cloud`,
                note: ['The time belongs to the measurement, not to the sending. Otherwise three values seem to be from 14:30.', 'সময়টি মাপার সময়, পাঠানোর নয়। নইলে তিনটি মানই ১৪:৩০-এর মনে হবে।'] },
            mistakes: [['Letting the whole program hang while it waits for the server.', 'সার্ভারের অপেক্ষায় পুরো প্রোগ্রাম থামিয়ে রাখা।'], ['Switching a pump on and off at the same value. It then flutters.', 'একই মানে পাম্প চালু আর বন্ধ করা। তখন সেটি বারবার চালু-বন্ধ হতে থাকে।']],
            task: ['Take your MQTT program, turn the Wi-Fi off for five minutes and on again. What was lost? Repair it with a buffer of 20 values.', 'নিজের MQTT প্রোগ্রাম চালিয়ে পাঁচ মিনিট Wi-Fi বন্ধ রাখুন, তারপর চালু করুন। কী হারাল? ২০টি মানের buffer দিয়ে ঠিক করুন।'], link: 'espmqtt',
            quiz: [
                { q: ['Where should the decision "water now" be made?', '“এখন পানি দাও” সিদ্ধান্তটি কোথায় হওয়া উচিত?'], right: ['On the device', 'যন্ত্রেই'], wrong: [['Only in the cloud', 'শুধু cloud-এ'], ['In an email', 'ইমেইলে']], why: ['Plants need water also without internet.', 'ইন্টারনেট না থাকলেও গাছের পানি লাগে।'] },
                { q: ['Why is a random part added to the waiting time?', 'অপেক্ষার সঙ্গে এলোমেলো একটু সময় যোগ করা হয় কেন?'], right: ['So that not all devices come back at once', 'যেন সব যন্ত্র একসঙ্গে ফিরে না আসে'], wrong: [['For better taste', 'দেখতে ভালো লাগে বলে'], ['To save memory', 'মেমোরি বাঁচাতে']], why: ['A thousand at the same second would bring the server down.', 'একই সেকেন্ডে হাজারটি এলে সার্ভার বসে যাবে।'] },
            ] },
        { id: 'iot-security', title: ['A lamp that nobody can take over', 'যে বাতি কেউ দখল করতে পারে না'], min: 25,
            idea: [
                ['Cheap cameras with the password "admin" have been collected by the hundred thousand and used for attacks. So each device gets its own secret at the factory, talks only over TLS, and may use only its own topics. If one is opened with a screwdriver, the others stay safe.', '“admin” পাসওয়ার্ডের সস্তা ক্যামেরা লাখে লাখে দখল করে আক্রমণে ব্যবহার করা হয়েছে। তাই কারখানাতেই প্রতিটি যন্ত্র নিজের আলাদা গোপন key পাবে, কথা বলবে শুধু TLS দিয়ে, আর শুধু নিজের topic ব্যবহার করতে পারবে। কেউ একটি যন্ত্র স্ক্রু খুলে দেখে নিলেও বাকিগুলো নিরাপদ থাকে।'],
                ['Every device will need repairs of its software. An update must be signed, so that only yours is accepted. It goes into a second place in memory, is started once on trial, and if it does not report "I am well", the old one returns. In the EU the Cyber Resilience Act makes such things a duty for most products with software from December 2027.', 'প্রতিটি যন্ত্রের সফটওয়্যার একদিন না একদিন সারাতে হবে। আপডেটে সই থাকতে হবে, যেন শুধু আপনারটিই গ্রহণ করা হয়। সেটি বসে মেমোরির দ্বিতীয় একটি জায়গায়, পরীক্ষা হিসেবে একবার চালু হয়, আর “আমি ঠিক আছি” না জানালে পুরোনোটি ফিরে আসে। ইউরোপে সফটওয়্যার আছে এমন বেশির ভাগ পণ্যের জন্য Cyber Resilience Act ২০২৭ সালের ডিসেম্বর থেকে এসব বাধ্যতামূলক করছে।'],
            ],
            example: { code: `memory:   [ boot ] [ slot A: v1.4 ] [ slot B: empty ]

1  download v1.5 into slot B
2  signature right?       no -> throw away
3  newer than v1.4?       no -> throw away
4  start B on trial
5  within 60 s: sensor ok, server reached?
      yes -> B is now the normal one
      no  -> restart with A, report the error

rights of device 0042:   only farm/0042/#`,
                note: ['Step 5 is what lets you sleep when 5,000 devices hang on roofs that you will never climb.', 'পাঁচ হাজার যন্ত্র এমন সব ছাদে ঝুলছে যেখানে আপনি কখনো উঠবেন না। তবু শান্তিতে ঘুমাতে পারেন ৫ নম্বর ধাপের জন্যই।'] },
            mistakes: [['Turning the certificate check off "for testing" and shipping it like that.', '“পরীক্ষার জন্য” certificate যাচাই বন্ধ করে সেভাবেই পণ্য পাঠিয়ে দেওয়া।'], ['Putting Wi-Fi password and keys into public code.', 'Wi-Fi-এর পাসওয়ার্ড আর key সবার দেখা কোডে রাখা।']],
            task: ['Go through your own project with the OWASP IoT list. Name the three biggest gaps and close the easiest one today.', 'OWASP-এর IoT তালিকা ধরে নিজের প্রজেক্টটি দেখুন। সবচেয়ে বড় তিনটি ফাঁক লিখুন, আর সহজটি আজই বন্ধ করুন।'], link: 'owaspiot',
            quiz: [
                { q: ['Why does each device need its own secret?', 'প্রতিটি যন্ত্রের আলাদা গোপন key লাগে কেন?'], right: ['If one is opened, the others stay safe', 'একটি খুলে ফেললেও বাকিগুলো নিরাপদ থাকে'], wrong: [['It is easier to remember', 'মনে রাখা সহজ'], ['It saves power', 'বিদ্যুৎ বাঁচে']], why: ['One shared secret would open all of them.', 'সবার একই key হলে একটিতেই সব খুলে যেত।'] },
                { q: ['A new version does not start properly. What should happen?', 'নতুন ভার্সন ঠিকমতো চালু হলো না। কী হওয়া উচিত?'], right: ['The device goes back to the old one', 'যন্ত্র আগের ভার্সনে ফিরে যাবে'], wrong: [['It stays dead', 'অচল হয়ে পড়ে থাকবে'], ['It tries for ever', 'চিরকাল চেষ্টা করবে']], why: ['The old version is still in the other slot.', 'পুরোনো ভার্সনটি তো অন্য জায়গায় রয়েই গেছে।'] },
            ] },
    ],
    control: [
        { id: 'pwm-drivers', title: ['Speed by blinking: PWM and the driver', 'জ্বলা-নেভার গতিতে নিয়ন্ত্রণ: PWM আর driver'], min: 25,
            idea: [
                ['A pin can only be on or off. But if you switch it a thousand times a second and leave it on for a quarter of the time, a motor behaves as if it got a quarter of the voltage. This share is the duty cycle. An LED seems dim in the same way, because the eye is too slow to see the blinking.', 'Pin হয় চালু, নয় বন্ধ। কিন্তু সেকেন্ডে হাজার বার চালু-বন্ধ করে সিকি ভাগ সময় চালু রাখলে মোটর এমন আচরণ করে, যেন সিকি voltage পেয়েছে। এই অংশটিকে বলে duty cycle। LED-ও এভাবেই কম আলো দেয়, কারণ চোখ এত দ্রুত জ্বলা-নেভা ধরতে পারে না।'],
                ['A motor needs hundreds of milliamperes, a pin gives a few. Between them sits a driver: the pin gives the command, the battery gives the power. An H-bridge can also turn the direction. When a motor is switched off, it pushes a voltage back, so a diode is needed, which most driver chips have inside. And connect the grounds.', 'মোটরের লাগে কয়েকশো milliampere, pin দেয় মাত্র কয়েকটি। মাঝখানে বসে একটি driver: আদেশ দেয় pin, শক্তি দেয় ব্যাটারি। H-bridge দিয়ে ঘোরার দিকও উল্টানো যায়। মোটর বন্ধ করলে সে উল্টো দিকে একটি voltage ঠেলে দেয়, তাই একটি diode লাগে, বেশির ভাগ driver chip-এ সেটি ভেতরেই থাকে। আর GND-গুলো এক করতে ভুলবেন না।'],
            ],
            example: { code: `duty 25 %   |#___|#___|#___|      about 1/4 of the power line
duty 75 %   |###_|###_|###_|

8 bits: 0 to 255     25 % -> 64     50 % -> 128     75 % -> 191

pin 5 (PWM) ---> driver ---> motor
pin 6 (dir) --->   |
battery 7.4 V -----+         GND of board = GND of battery

Servo: 50 times a second, 1.0 ms = left, 1.5 = middle, 2.0 = right`,
                note: ['A servo also gets pulses, but there the length of the pulse is the position, not the speed.', 'Servo-ও pulse পায়, তবে সেখানে pulse-এর দৈর্ঘ্য মানে অবস্থান, গতি নয়।'] },
            mistakes: [['Feeding the motor and the chip from the same weak supply. The chip restarts when the motor starts.', 'মোটর আর chip একই দুর্বল উৎস থেকে চালানো। মোটর চালু হলেই chip আবার চালু হয়ে যায়।'], ['Turning a motor from full forward to full backward at once.', 'পুরো গতিতে সামনে চলা মোটর হঠাৎ পুরো গতিতে উল্টো ঘোরানো।']],
            task: ['In the simulator let a motor become faster over three seconds, hold, and slow down. At which duty does it only just begin to turn?', 'Simulator-এ মোটরের গতি তিন সেকেন্ড ধরে বাড়ান, কিছুক্ষণ ধরে রাখুন, তারপর কমান। কত duty-তে এটি প্রথম ঘুরতে শুরু করে?'], link: 'tinker',
            quiz: [
                { q: ['8-bit PWM, value 128. What is the duty cycle?', '৮ bit PWM, মান 128। Duty cycle কত?'], right: ['About 50 percent', 'প্রায় ৫০ শতাংশ'], wrong: [['About 12 percent', 'প্রায় ১২ শতাংশ'], ['100 percent', '১০০ শতাংশ']], why: ['128 of 255 is about half.', '255-এর মধ্যে 128 প্রায় অর্ধেক।'] },
                { q: ['Where does the power for the motor come from?', 'মোটরের শক্তি আসে কোথা থেকে?'], right: ['From the battery through the driver', 'ব্যাটারি থেকে, driver হয়ে'], wrong: [['From the pin', 'Pin থেকে'], ['From the code', 'কোড থেকে']], why: ['The pin only gives the command.', 'Pin শুধু আদেশ দেয়।'] },
            ] },
        { id: 'p-control', title: ['P: push harder when you are further away', 'P: যত দূরে, তত জোরে ঠেলা'], min: 25,
            idea: [
                ['You ride a bicycle and want to stay on the line. The further you are from it, the more you steer. That is P control: output = Kp x error, where error is target minus measured value. It is one line of code and solves many tasks well enough.', 'আপনি সাইকেল চালাচ্ছেন, আর দাগের ওপরেই থাকতে চান। দাগ থেকে যত দূরে সরেন, তত বেশি ঘোরান। এটিই P control: output = Kp × error, যেখানে error হলো লক্ষ্য থেকে মাপা মান বাদ। এক লাইনের কোড, আর অনেক কাজ এতেই ভালো চলে।'],
                ['Choose Kp too small, and it crawls. Too big, and it shoots past the target, comes back, shoots past again. And there is a natural weakness: when the error is tiny, the push is tiny too. An arm that is pulled down by its weight stops a little below the target, and stays there.', 'Kp খুব ছোট হলে নড়ে শামুকের মতো। খুব বড় হলে লক্ষ্য পার হয়ে যায়, ফেরে, আবার পার হয়। আর একটি স্বাভাবিক দুর্বলতাও আছে: error খুব ছোট হলে ঠেলাও খুব ছোট। তাই নিজের ওজনে নিচে নামতে চায় এমন একটি হাত লক্ষ্যের একটু নিচেই থেমে যায়, আর সেখানেই থাকে।'],
            ],
            example: { code: `target 90 degrees, Kp = 2, holding the weight needs 20 %

measured   error    output = 2 x error
   0         90      180 -> limited to 100 %
  60         30       60 %
  80         10       20 %   <- just enough to hold: it stops here

It rests 10 degrees too low.
Kp = 4:   20 / 4 = 5 degrees too low, but it swings more`,
                note: ['The remaining gap is load divided by Kp. More Kp makes it smaller, never zero.', 'বাকি থাকা ফাঁক = ভার ভাগ Kp। Kp বাড়ালে ফাঁক কমে, কিন্তু কখনো শূন্য হয় না।'] },
            mistakes: [['Mixing up the sign. The arm then runs away from the target at full power.', 'চিহ্ন উল্টে ফেলা। তখন হাতটি পুরো শক্তিতে লক্ষ্য থেকে দূরে পালায়।'], ['Not limiting the output to what the motor can take.', 'মোটর যতটুকু নিতে পারে, output-কে সেই সীমায় না রাখা।']],
            task: ['Program a simple simulation in any language: a tank, a heater and P control. Plot three values of Kp and describe the curves.', 'যেকোনো ভাষায় ছোট একটি simulation লিখুন: একটি পানির ট্যাংক, একটি heater আর P control। তিনটি Kp-র জন্য রেখা আঁকুন, আর কোনটি কেমন বর্ণনা করুন।'], link: 'ctms',
            quiz: [
                { q: ['Target 50, measured 42, Kp 3. What is the output?', 'লক্ষ্য 50, মাপা মান 42, Kp 3। Output কত?'], right: '24', wrong: ['8', '-24'], why: ['The error is 8, times 3.', 'Error হলো 8, তার 3 গুণ।'] },
                { q: ['Why does P alone stop short under a load?', 'ভার থাকলে শুধু P দিয়ে একটু আগেই থেমে যায় কেন?'], right: ['A small error gives only a small push', 'ছোট error-এ ঠেলাও ছোট'], wrong: [['The sensor sleeps', 'সেন্সর ঘুমায়'], ['Kp is negative', 'Kp ঋণাত্মক']], why: ['At some point it just balances the load.', 'এক জায়গায় এসে সেটি শুধু ভারের সমান হয়ে যায়।'] },
            ] },
        { id: 'i-and-d', title: ['I remembers, D brakes', 'I মনে রাখে, D ব্রেক ধরে'], min: 30,
            idea: [
                ['I adds up the error over time. As long as a small gap remains, the sum grows, until the push is enough and the gap closes. The danger: if the arm is held fast, the sum grows enormously, and when it is let go, it shoots away. So limit the sum. This is called anti-windup.', 'I সময়ের সঙ্গে error যোগ করতে থাকে। ছোট একটি ফাঁক থাকলেও যোগফল বাড়ে, যতক্ষণ না ঠেলা যথেষ্ট হয় আর ফাঁকটি ঘোচে। বিপদ হলো, হাতটি আটকে রাখলে যোগফল বিশাল হয়ে যায়, আর ছাড়া পেলেই ছিটকে যায়। তাই যোগফলের একটি সীমা দিন। একে বলে anti-windup।'],
                ['D looks at the speed of the change and brakes before the target, like a driver who sees the red light. It also makes each tremble of the sensor bigger, so filter a little. Tune in this order: P until it is quick and swings a little, D until it calms, then only as much I as closes the gap.', 'D দেখে মান কত দ্রুত বদলাচ্ছে, আর লক্ষ্যের আগেই ব্রেক ধরে, লাল বাতি দেখা চালকের মতো। তবে সেন্সরের প্রতিটি কাঁপুনিও এটি বড় করে তোলে, তাই একটু filter করুন। ঠিক করুন এই ক্রমে: আগে P, যতক্ষণ না দ্রুত হয় আর একটু দোলে। তারপর D, যতক্ষণ না শান্ত হয়। শেষে ঠিক ততটুকু I, যতটুকুতে ফাঁকটি ঘোচে।'],
            ],
            example: { code: `float sum = 0, before = 0;

float pid(float target, float now, float dt) {   // dt in seconds
  float error = target - now;

  sum += error * dt;
  sum = constrain(sum, -50, 50);                 // anti-windup

  float speed = (now - before) / dt;
  before = now;

  float out = KP * error + KI * sum - KD * speed;
  return constrain(out, -100, 100);
}

swings for ever     -> less P or more D
stops short         -> a little I
nervous, noisy      -> less D, more filter`,
                note: ['D uses the measured value, not the error. So a new target does not cause a sudden kick.', 'এখানে D error নয়, মাপা মান দেখে। তাই নতুন লক্ষ্য দিলেও হঠাৎ ঝাঁকুনি লাগে না।'] },
            mistakes: [['Calling the function at irregular times and using a fixed dt.', 'এলোমেলো সময়ে function ডাকা, অথচ dt স্থির রাখা।'], ['Turning all three knobs at the same time.', 'তিনটি মানই একসঙ্গে বদলানো।']],
            task: ['Add I and D to your simulation. Hold the arm for five seconds, let it go, and compare with and without the limit of the sum.', 'নিজের simulation-এ I আর D যোগ করুন। হাতটি পাঁচ সেকেন্ড আটকে রেখে ছাড়ুন, আর যোগফলের সীমা থাকলে ও না থাকলে কী হয় মিলিয়ে দেখুন।'], link: 'ctms',
            quiz: [
                { q: ['Which part removes the last small gap?', 'শেষের ছোট ফাঁকটি ঘোচায় কোনটি?'], right: 'I', wrong: ['P', 'D'], why: ['It adds up even a small error until the push is enough.', 'ছোট error-ও যোগ হতে হতে ঠেলা যথেষ্ট হয়ে যায়।'] },
                { q: ['The motor buzzes nervously. What do you reduce first?', 'মোটরটি অস্থিরভাবে কাঁপছে। আগে কোনটি কমাবেন?'], right: 'D', wrong: ['I', ['The target', 'লক্ষ্য']], why: ['D makes the noise of the sensor bigger.', 'D সেন্সরের কাঁপুনি বড় করে তোলে।'] },
            ] },
    ],
    robotics: [
        { id: 'sense-plan-act', title: ['Sense, plan, act, fifty times a second', 'দেখো, ভাবো, করো, সেকেন্ডে পঞ্চাশবার'], min: 25,
            idea: [
                ['A vacuum robot does the same three things again and again: look, decide, move a little. It never finishes a big plan blindly, because the cat may stand there now. Many small rounds beat one clever long calculation. The motors need perhaps 100 rounds a second, the map only one.', 'ঘর পরিষ্কারের রোবট বারবার একই তিনটি কাজ করে: দেখে, ঠিক করে, একটু নড়ে। বড় পরিকল্পনা চোখ বুজে শেষ করে না, কারণ বিড়ালটি হয়তো এখন সামনে দাঁড়িয়ে। একবারের লম্বা চালাক হিসাবের চেয়ে ছোট ছোট অনেক পাক ভালো। মোটরের জন্য সেকেন্ডে হয়তো ১০০ পাক লাগে, ম্যাপের জন্য একটিই যথেষ্ট।'],
                ['No sensor tells the whole truth. Wheels count turns but slip. A gyroscope feels rotation quickly but drifts away. A laser sees walls but not glass. So robots mix them: the quick one for the moment, the steady one for the long run. When two disagree strongly, slow down.', 'কোনো সেন্সরই পুরো সত্যি বলে না। চাকা পাক গোনে, কিন্তু পিছলায়। Gyroscope ঘোরা দ্রুত টের পায়, কিন্তু আস্তে আস্তে সরে যায়। Laser দেয়াল দেখে, কাচ দেখে না। তাই রোবট এগুলো মিশিয়ে নেয়: এই মুহূর্তের জন্য দ্রুতটি, লম্বা সময়ের জন্য স্থিরটি। দুটির মধ্যে বড় অমিল হলে গতি কমান।'],
            ],
            example: { code: `Wheel 6.5 cm, 20 pulses a turn, counted 200 pulses
turns     200 / 20                 = 10
way       10 x 3.1416 x 6.5 cm     = 204 cm

Angle by mixing two sensors, each 0.01 s
angle = 0.98 * (angle + gyro * 0.01) + 0.02 * accel
         quick, but drifts            slow, but steady

Too close to a wall:  stop first, think afterwards`,
                note: ['0.98 and 0.02 add up to 1. This small line keeps many self-built robots upright.', '0.98 আর 0.02 মিলে 1 হয়। এই ছোট লাইনটিই অনেক হাতে বানানো রোবটকে সোজা রাখে।'] },
            mistakes: [['Driving by the wheels alone. After ten metres the robot is somewhere else.', 'শুধু চাকার হিসাবে চলা। দশ মিটার পরে রোবট থাকে অন্য কোথাও।'], ['Checking for obstacles only once at the start.', 'শুধু শুরুতে একবার সামনে কিছু আছে কি না দেখা।']],
            task: ['Write the loop for a line follower on paper: three sensors, two motors, what happens in each case, and what if all three see nothing?', 'দাগ ধরে চলা রোবটের loop কাগজে লিখুন: তিনটি সেন্সর, দুটি মোটর, কোন অবস্থায় কী হবে, আর তিনটিই কিছু না দেখলে?'], link: 'modrob',
            quiz: [
                { q: ['Wheel round 20 cm, 5 turns. How far did the robot go?', 'চাকার পরিধি ২০ cm, ৫ পাক ঘুরেছে। রোবট কত দূর গেল?'], right: ['100 cm, if nothing slipped', '১০০ cm, যদি না পিছলায়'], wrong: [['25 cm', '২৫ cm'], ['400 cm', '৪০০ cm']], why: ['5 x 20 = 100.', '5-কে 20 দিয়ে গুণ করলে 100।'] },
                { q: ['Why mix a gyroscope with another sensor?', 'Gyroscope-এর সঙ্গে আরেকটি সেন্সর মেশানো হয় কেন?'], right: ['It is quick, but drifts away over time', 'এটি দ্রুত, কিন্তু সময়ের সঙ্গে সরে যায়'], wrong: [['It is too heavy', 'এটি খুব ভারী'], ['It measures only light', 'এটি শুধু আলো মাপে']], why: ['The second one pulls it back to the truth.', 'দ্বিতীয়টি তাকে আবার সত্যি মানের কাছে টেনে আনে।'] },
            ] },
        { id: 'ros-nodes', title: ['ROS 2: a robot as a team of small programs', 'ROS 2: ছোট ছোট প্রোগ্রামের একটি দল'], min: 30,
            idea: [
                ['In ROS 2 a robot is not one big program. One node reads the camera, one plans, one drives the wheels. They send messages over topics, much like MQTT but without a central broker. So you can test the planner with recorded data, and replace the camera without touching the rest.', 'ROS 2-এ রোবট একটি বড় প্রোগ্রাম নয়। একটি node ক্যামেরা পড়ে, একটি পথ ঠিক করে, একটি চাকা চালায়। তারা topic দিয়ে বার্তা পাঠায়, অনেকটা MQTT-র মতো, তবে মাঝখানে কোনো broker নেই। তাই রেকর্ড করা তথ্য দিয়েই পথ ঠিক করার অংশটি পরীক্ষা করা যায়, আর বাকি কিছু না ছুঁয়েই ক্যামেরা বদলানো যায়।'],
                ['Three ways to talk: a topic is a stream ("here is the speed"), a service is a question with an answer ("reset the map"), an action is a long job with progress ("drive to the kitchen"). Every message has a fixed type. When nothing arrives, ask first: does the topic exist, and is the type the same?', 'কথা বলার তিনটি উপায় আছে: topic হলো টানা স্রোত (“এই নাও গতি”), service হলো প্রশ্ন আর উত্তর (“ম্যাপ মুছে নতুন করে শুরু করো”), আর action হলো অগ্রগতিসহ লম্বা কাজ (“রান্নাঘরে যাও”)। প্রতিটি বার্তার নির্দিষ্ট একটি type থাকে। কিছু না এলে আগে দেখুন: topic-টি আছে কি, আর type মেলে কি?'],
            ],
            example: { code: `/scan  (LaserScan)  ->  [planner]  ->  /cmd_vel (Twist)  ->  [wheels]

$ ros2 run turtlesim turtlesim_node
$ ros2 topic list
/turtle1/cmd_vel
/turtle1/pose
$ ros2 topic echo /turtle1/pose
$ ros2 topic pub --once /turtle1/cmd_vel geometry_msgs/msg/Twist \\
    "{linear: {x: 2.0}, angular: {z: 1.8}}"`,
                note: ['The same message that moves the turtle on the screen moves a real robot with wheels.', 'যে বার্তায় পর্দার কচ্ছপটি নড়ে, ঠিক সেই বার্তাতেই চাকাওয়ালা আসল রোবটও নড়ে।'] },
            mistakes: [['Writing everything into one node, because it is quicker today.', 'আজ তাড়াতাড়ি হবে বলে সবকিছু এক node-এ লেখা।'], ['Forgetting to stop the wheels when no new command arrives.', 'নতুন আদেশ না এলে চাকা থামানোর ব্যবস্থা না রাখা।']],
            task: ['Do the turtlesim tutorial. Then write a node that lets the turtle draw a square, and draw all nodes and topics on paper.', 'Turtlesim টিউটোরিয়ালটি করুন। তারপর এমন একটি node লিখুন যাতে কচ্ছপটি একটি বর্গ আঁকে, আর সব node ও topic কাগজে এঁকে দেখান।'], link: 'turtle',
            quiz: [
                { q: ['"Drive to the kitchen and report progress." What fits?', '“রান্নাঘরে যাও আর পথে জানাতে থাকো।” কোনটি মানায়?'], right: 'Action', wrong: ['Topic', ['A comment in the code', 'কোডের মন্তব্য']], why: ['It is a long job with progress and a result.', 'এটি লম্বা কাজ, যেখানে অগ্রগতি আর ফল দুটিই থাকে।'] },
                { q: ['No new speed command arrives for a second. What should the wheels do?', 'এক সেকেন্ড ধরে গতির নতুন আদেশ আসেনি। চাকা কী করবে?'], right: ['Stop', 'থামবে'], wrong: [['Go on', 'চলতে থাকবে'], ['Speed up', 'গতি বাড়াবে']], why: ['Perhaps the planner has crashed.', 'হয়তো পথ ঠিক করার প্রোগ্রামটি থেমে গেছে।'] },
            ] },
        { id: 'path-planning', title: ['Find the way through the room', 'ঘরের ভেতর দিয়ে পথ খোঁজা'], min: 30,
            idea: [
                ['Cut the room into squares, free or blocked. Breadth-first search spreads like water: first all squares one step away, then two, then three. When the water reaches the goal, the way is the shortest in steps. It is simple and sure, but it wets half the room.', 'ঘরটিকে ছোট ছোট ঘরে ভাগ করুন, কোনোটি ফাঁকা, কোনোটি আটকানো। Breadth-first search পানির মতো ছড়ায়: আগে এক ধাপ দূরের সব ঘর, তারপর দুই ধাপ, তারপর তিন। পানি লক্ষ্যে পৌঁছালে যে পথ পাওয়া যায়, ধাপের হিসাবে সেটিই সবচেয়ে ছোট। সহজ আর নিশ্চিত, তবে অর্ধেক ঘর ভিজিয়ে ফেলে।'],
                ['A* adds a guess: steps so far plus the estimated distance to the goal. It looks first where the sum is smallest, so it leans towards the goal and visits far fewer squares. The guess must never be too big, or the shortest way may be missed. And make obstacles fatter by half the robot, or it scrapes along the corner.', 'A* এর সঙ্গে একটি আন্দাজ যোগ করে: এ পর্যন্ত কত ধাপ, আর লক্ষ্য আনুমানিক কত দূর। যোগফল যেখানে সবচেয়ে কম, আগে সেখানেই দেখে। তাই লক্ষ্যের দিকে ঝুঁকে থাকে, আর অনেক কম ঘর ঘোরে। আন্দাজটি কখনো বেশি হওয়া চলবে না, নইলে সবচেয়ে ছোট পথ হাতছাড়া হতে পারে। আর বাধাগুলোকে রোবটের অর্ধেক পরিমাণ মোটা ধরুন, নইলে কোনায় ঘষা খাবে।'],
            ],
            example: { code: `S . . #      S start, G goal, # wall
. # . .      guess = rows + columns to the goal
. # . G

way:  right, right, down, right, down
S(0,0) (0,1) (0,2) (1,2) (1,3) G(2,3)   = 5 steps

guess from S:   2 rows + 3 columns      = 5   (never too big)

near people: slow, and a real stop button that cuts the power`,
                note: ['Here the guess is exactly right. With a wall in between it would be smaller than the truth, and that is allowed.', 'এখানে আন্দাজ একদম ঠিক। মাঝে দেয়াল থাকলে আন্দাজ আসলের চেয়ে কম হতো, আর তাতে সমস্যা নেই।'] },
            mistakes: [['Planning once and following the old way although a chair was moved.', 'একবার পথ ঠিক করে চেয়ার সরলেও সেই পুরোনো পথে চলা।'], ['Testing the first time on the real robot, at full speed.', 'প্রথম পরীক্ষাটিই আসল রোবটে, পুরো গতিতে করা।']],
            task: ['Write breadth-first search for a small grid and print the way. Then add the guess and compare how many squares each visited.', 'ছোট একটি ঘরকাটা ম্যাপের জন্য breadth-first search লিখুন, আর পথটি ছাপান। তারপর আন্দাজ যোগ করে দেখুন কোনটি কয়টি ঘর ঘুরেছে।'], link: 'astar',
            quiz: [
                { q: ['What does A* do better than breadth-first search?', 'Breadth-first search-এর চেয়ে A* কী ভালো পারে?'], right: ['It visits fewer squares', 'কম ঘর ঘুরতে হয়'], wrong: [['It finds a shorter way', 'আরও ছোট পথ পায়'], ['It needs no map', 'ম্যাপ লাগে না']], why: ['On such a grid both find a shortest way.', 'এমন ম্যাপে দুটিই সবচেয়ে ছোট পথ পায়।'] },
                { q: ['From (0,0) to (3,4), moves only along rows and columns. What is the guess?', '(0,0) থেকে (3,4), শুধু সোজা আর পাশে চলা যায়। আন্দাজ কত?'], right: '7', wrong: ['5', '12'], why: ['3 rows and 4 columns.', '3 সারি আর 4 কলাম।'] },
            ] },
    ],
});
