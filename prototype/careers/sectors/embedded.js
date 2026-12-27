// Sector: embedded systems, IoT and robotics. No hardware is needed for the labs; every device, network and reading is made up.
SkillSectors.add({
    id: 'embedded', checkedOn: '2026-12-23',
    intro: ['Learn to give small devices senses, decisions and movement: read a sensor, run for a year on a battery, talk to a network and drive a robot.', 'ছোট একটি device-কে টের পেতে, সিদ্ধান্ত নিতে আর নড়তে শেখান। Sensor পড়ুন, এক battery-তে এক বছর চালান, network দিয়ে কথা বলান, আর robot চালান।'],
    jobs: ['Junior embedded or firmware engineer, IoT developer, hardware test engineer, robotics technician or junior robotics software engineer.', 'জুনিয়র embedded বা firmware engineer, IoT developer, hardware test engineer, robotics technician বা জুনিয়র robotics software engineer।'],
    start: ['School physics (voltage and current) and the basics of any programming language. You can do the whole first half in free simulators, without buying a board.', 'স্কুলের পদার্থবিজ্ঞান (voltage আর current) আর যেকোনো একটি programming ভাষার শুরুটা জানা থাকতে হবে। প্রথম অর্ধেক ফ্রি simulator-এই করা যায়, board কিনতে হয় না।'],
    rules: [
        ['Stay with 3.3 V and 5 V from USB or a battery. Mains electricity (220 V) can kill: leave it to a trained electrician.', 'USB বা battery-র 3.3 V আর 5 V নিয়েই কাজ করুন। বাসার লাইনের বিদ্যুতে (২২০ V) মানুষ মারা যেতে পারেন। সেটি প্রশিক্ষণ পাওয়া electrician-এর কাজ।'],
        ['Never short, pierce or overcharge a lithium battery. Use a proper charger and do not leave it alone while charging.', 'Lithium battery কখনো short, ফুটো বা overcharge করবেন না। ঠিক charger ব্যবহার করুন, আর charge দিয়ে রেখে দূরে যাবেন না।'],
        ['Test only devices and networks that are yours. A camera or a radio also touches other people’s privacy and the law.', 'শুধু নিজের device আর network পরীক্ষা করুন। Camera বা radio ব্যবহার করলে অন্যের গোপনীয়তা আর আইনের কথাও ভাবতে হয়।']
    ],
    university: { buet: ['CSE315 Microprocessors, Microcontrollers, and Embedded Systems', 'CSE415 Real-time Embedded Systems', 'CSE419 Internet of Things (IoT)', 'CSE475 Robotics'], du: ['CSE 2205 Microcontroller and Embedded System', 'CSE 4103 Internet of Things', 'CSE 4229 Human Robot Interaction'] },
    resources: {
        tinker: { name: 'Circuits basics', by: 'Tinkercad (Autodesk)', kind: 'lab', access: 'account', url: 'https://www.tinkercad.com/learn/circuits/collection/circuits-basics', note: ['Build and run circuits in the browser, no hardware needed', 'Browser-এই circuit বানিয়ে চালান, কোনো hardware লাগে না'] },
        divider: { name: 'Voltage dividers', by: 'SparkFun', kind: 'docs', access: 'free', url: 'https://learn.sparkfun.com/tutorials/voltage-dividers/all' },
        examples: { name: 'Built-in examples', by: 'Arduino', kind: 'docs', access: 'free', url: 'https://docs.arduino.cc/built-in-examples/' },
        wokwi: { name: 'ESP32 simulation guide', by: 'Wokwi', kind: 'lab', access: 'free', url: 'https://docs.wokwi.com/guides/esp32', note: ['Free for personal use; companies and some extra tools need a paid plan', 'নিজের জন্য ব্যবহার করলে ফ্রি। কোম্পানির জন্য আর কিছু বাড়তি tool পেতে টাকা লাগে'] },
        samek: { name: 'Modern Embedded Systems Programming', by: 'Quantum Leaps', kind: 'video', access: 'free', url: 'https://www.state-machine.com/video-course' },
        i2c: { name: 'I2C explained', by: 'SparkFun', kind: 'docs', access: 'free', url: 'https://learn.sparkfun.com/tutorials/i2c/all' },
        rtos: { name: 'Mastering the FreeRTOS Real Time Kernel', by: 'FreeRTOS', kind: 'book', access: 'free', url: 'https://en.freertos.org/Documentation/02-Kernel/07-Books-and-manual/01-RTOS_book' },
        lowpower: { name: 'The Arduino guide to low power design', by: 'Arduino', kind: 'docs', access: 'free', url: 'https://docs.arduino.cc/learn/electronics/low-power/' },
        sleep: { name: 'ESP32 sleep modes', by: 'Espressif', kind: 'docs', access: 'free', url: 'https://docs.espressif.com/projects/esp-idf/en/stable/esp32/api-reference/system/sleep_modes.html' },
        nordic: { name: 'nRF Connect SDK Fundamentals', by: 'Nordic Developer Academy', kind: 'course', access: 'account', url: 'https://academy.nordicsemi.com/courses/nrf-connect-sdk-fundamentals/', note: ['The lessons are free; the exercises need a Nordic board', 'Lesson ফ্রি, তবে exercise করতে একটি Nordic board লাগে'] },
        mqtt: { name: 'MQTT topics and wildcards', by: 'HiveMQ', kind: 'docs', access: 'free', url: 'https://hivemq.com/blog/mqtt-essentials-part-5-mqtt-topics-best-practices' },
        espmqtt: { name: 'ESP32 with MQTT, step by step', by: 'Random Nerd Tutorials', kind: 'docs', access: 'free', url: 'https://randomnerdtutorials.com/esp32-mqtt-publish-subscribe/', note: ['The tutorial is free; the same site also sells books', 'Tutorial ফ্রি। একই সাইটে বইও বিক্রি হয়'] },
        owaspiot: { name: 'Internet of Things project', by: 'OWASP', kind: 'docs', access: 'free', url: 'https://owasp.org/www-project-internet-of-things/' },
        ctms: { name: 'PID controller design', by: 'University of Michigan', kind: 'docs', access: 'free', url: 'https://ctms.engin.umich.edu/CTMS/index.php?example=Introduction&section=ControlPID', note: ['Reading is free. The examples use MATLAB, which is paid software', 'পড়তে টাকা লাগে না। উদাহরণগুলো MATLAB-এ, আর সেটি কিনতে হয়'] },
        astar: { name: 'Introduction to A*, interactive', by: 'Red Blob Games', kind: 'docs', access: 'free', url: 'https://www.redblobgames.com/pathfinding/a-star/introduction.html' },
        turtle: { name: 'ROS 2 tutorial: Turtlesim', by: 'Open Robotics', kind: 'docs', access: 'free', url: 'https://docs.ros.org/en/jazzy/Tutorials/Beginner-CLI-Tools/Introducing-Turtlesim/Introducing-Turtlesim.html' },
        modrob: { name: 'Modern Robotics: book, videos and software', by: 'Northwestern University', kind: 'book', access: 'free', url: 'https://hades.mech.northwestern.edu/index.php/Modern_Robotics', note: ['The book and videos are free; the matching Coursera certificate is paid', 'বই আর ভিডিও ফ্রি। Coursera-র certificate নিতে টাকা লাগে'] },
        utaustin: { name: 'Embedded Systems: Shape the World', by: 'UT Austin, on edX', kind: 'course', access: 'mixed', url: 'https://www.edx.org/learn/embedded-systems/the-university-of-texas-at-austin-embedded-systems-shape-the-world-microcontroller-input-output', note: ['edX lists this course as archived, so some parts may be closed. The labs need a board that you buy', 'edX-এ কোর্সটি archived লেখা, তাই কিছু অংশ বন্ধ থাকতে পারে। ল্যাব করতে একটি board কিনতে হয়'] },
        arduinocert: { name: 'Arduino Certification: kit and exam', by: 'Arduino', kind: 'cert', access: 'paid', url: 'https://store.arduino.cc/products/arduino-fundamentals-bundle' }
    },
    modules: [
        { id: 'circuits', level: 1, title: ['Circuits, pins and sensors', 'Circuit, pin আর sensor'],
            why: ['A chip understands only voltage. Every sensor project begins by turning the world into a safe voltage.', 'Chip শুধু voltage বোঝে। তাই প্রতিটি sensor project-এর প্রথম কাজ হলো আলো বা তাপের মতো জিনিসকে নিরাপদ একটি voltage-এ বদলানো।'],
            plan: [
                { days: 3, text: ['Voltage, current, resistance and power: 30 small calculations. Build ten circuits in a simulator and check each number.', 'Voltage, current, resistance আর power নিয়ে ৩০টি ছোট হিসাব করুন। Simulator-এ দশটি circuit বানান, আর প্রতিটি সংখ্যা মিলিয়ে দেখুন।'] },
                { days: 2, text: ['Do the lab. Read five sensors in the simulator: button, light, heat, distance, potentiometer. Draw each circuit by hand.', 'ল্যাবটি করুন। তারপর simulator-এ পাঁচটি জিনিস পড়ুন: button, আলো, তাপ, দূরত্ব আর potentiometer। প্রতিটির circuit হাতে আঁকুন।'] },
                { days: 3, text: ['ADC resolution, noise, averaging, pull-ups, pin current limits. Calibrate one sensor against a real thermometer or ruler.', 'ADC কত সূক্ষ্মভাবে মাপে, noise, গড় নেওয়া, pull-up আর একটি pin কত current নিতে পারে, শিখুন। আসল thermometer বা দাঁড়িপাল্লার সঙ্গে মিলিয়ে একটি sensor ঠিক করুন।'] }],
            build: ['A room light and heat meter with a calibration table and an error estimate.', 'ঘরের আলো আর তাপ মাপার একটি যন্ত্র। সঙ্গে আসল মানের সঙ্গে মিলিয়ে দেখার টেবিল, আর কতটা ভুল হতে পারে তার হিসাব।'],
            done: [
                ['Choose a resistor from a calculation', 'হিসাব করে resistor বেছে নিতে পারেন'],
                ['Say how exact your reading is', 'আপনার মাপ কতটা নির্ভুল, বলতে পারেন'],
                ['Protect a pin from too much current', 'Pin-এ বেশি current যাওয়া ঠেকাতে পারেন']],
            concepts: [
                { name: ['Voltage, current, resistance', 'Voltage, current, resistance'], text: ['V = I × R. An LED without a resistor takes too much current and burns.', 'V = I × R। Resistor ছাড়া লাগালে LED বেশি current টানে আর পুড়ে যায়।'] },
                { name: ['Digital and analogue', 'Digital আর analog'], text: ['A digital pin knows only high and low. An analogue pin measures how high.', 'Digital pin শুধু high আর low বোঝে। Analog pin মেপে দেখে কতটা high।'] },
                { name: ['ADC', 'ADC'], text: ['It turns a voltage into a whole number. 10 bits give 1,024 steps, 12 bits give 4,096.', 'Voltage-কে একটি পূর্ণ সংখ্যায় বদলায়। ১০ bit-এ ১,০২৪টি ধাপ, ১২ bit-এ ৪,০৯৬টি।'] },
                { name: ['Pin limits', 'Pin কতটুকু নিতে পারে'], text: ['Many modern chips accept at most 3.3 V on a pin. The datasheet has the exact limit.', 'এখনকার অনেক chip-এর pin 3.3 V-এর বেশি নিতে পারে না। ঠিক সীমাটি datasheet-এ লেখা থাকে।'] }],
            labs: ['sensor-divider'],
            practice: [{ key: 'tinker', do: ['Light an LED, then read a button.', 'একটি LED জ্বালান, তারপর একটি button পড়ুন।'] }, { key: 'divider', do: ['Read the formula and try the calculator.', 'সূত্রটি পড়ুন, আর calculator দিয়ে হিসাব করে দেখুন।'] }, { key: 'arduinocert', do: ['A paid kit with an exam. Learn with a simulator first and decide later.', 'পরীক্ষাসহ একটি kit, কিনতে হয়। আগে simulator-এ শিখুন, তারপর ভেবে দেখুন কিনবেন কি না।'] }] },
        { id: 'firmware', level: 1, title: ['C, time and clean input', 'C, সময় আর পরিষ্কার input'],
            why: ['Firmware runs for months without help. It must never stop to wait, and it must not believe every flicker on a wire.', 'Firmware মাসের পর মাস একা একা চলে। তাই অপেক্ষা করতে গিয়ে সব থামিয়ে রাখা যাবে না, আর তারে যা আসে তার সবটা বিশ্বাস করাও যাবে না।'],
            plan: [
                { days: 4, text: ['C for small chips: types and sizes, bits and masks, pointers, arrays, structs. Write 25 short programs.', 'ছোট chip-এর জন্য C শিখুন: type আর তার মাপ, bit আর mask, pointer, array, struct। ছোট ২৫টি program লিখুন।'] },
                { days: 3, text: ['Do the debounce lab. Rewrite three delay programs with timers so that two things happen at once.', 'Debounce-এর ল্যাবটি করুন। তারপর delay আছে এমন তিনটি program timer দিয়ে আবার লিখুন, যাতে দুটি কাজ একসঙ্গে চলে।'] },
                { days: 3, text: ['State machines: a traffic light with a walk button, then a door lock with wrong tries. Draw first, code after.', 'State machine শিখুন: আগে রাস্তা পার হওয়ার button-সহ একটি traffic light, তারপর একটি door lock যা কতবার ভুল হলো গোনে। আগে আঁকুন, পরে code লিখুন।'] },
                { days: 2, text: ['Toolchain, serial debugging, memory map, tests on your computer for code that will run on the chip.', 'Toolchain, serial দিয়ে debug করা, memory map, আর chip-এর code নিজের কম্পিউটারে test করা শিখুন।'] }],
            build: ['A door lock with a state drawing, no delay calls, and tests for ten user stories.', 'একটি door lock, সঙ্গে তার state-এর ছবি। কোথাও delay নেই, আর ব্যবহারের দশটি অবস্থা test করা।'],
            done: [
                ['Set, clear and read one bit without looking', 'না দেখেই একটি bit set, clear আর read করতে পারেন'],
                ['Run three jobs at once without delay', 'delay ছাড়াই একসঙ্গে তিনটি কাজ চালাতে পারেন'],
                ['Find where memory goes', 'Memory কোথায় কোথায় খরচ হচ্ছে, খুঁজে পান']],
            concepts: [
                { name: ['C on a small chip', 'ছোট chip-এর জন্য C'], text: ['Learn pointers, fixed-size types such as uint16_t, bit masks and volatile. Memory is counted in kilobytes.', 'Pointer, uint16_t-এর মতো মাপ ঠিক করা type, bit mask আর volatile শিখুন। এখানে memory হাতে থাকে মাত্র কয়েক kilobyte।'] },
                { name: ['Do not use delay', 'delay ব্যবহার করবেন না'], text: ['Compare the clock with the last time you acted. The loop stays free for other work.', 'প্রতিবার ঘড়ি দেখে মিলিয়ে নিন, শেষবার কাজটি কখন করেছিলেন। তাহলে loop অন্য কাজের জন্য ফাঁকা থাকে।'] },
                { name: ['State machine', 'State machine'], text: ['Name each state, such as idle, heating, error, and write what moves the device from one to the next.', 'প্রতিটি অবস্থার একটি নাম দিন, যেমন idle, heating, error। আর লিখুন কী ঘটলে একটি থেকে আরেকটিতে যাবে।'] },
                { name: ['Debounce', 'Debounce'], text: ['A pressed button bounces for some milliseconds. Accept a change only when it holds still.', 'Button চাপলে তার signal কয়েক millisecond ধরে ওঠানামা করে। স্থির হওয়ার পরেই ধরে নিন চাপ পড়েছে।'] }],
            labs: ['debounce'],
            practice: [{ key: 'examples', do: ['Run Blink Without Delay and Debounce, and read every line.', 'Blink Without Delay আর Debounce চালান, আর প্রতিটি লাইন পড়ুন।'] }, { key: 'wokwi', do: ['Rebuild your lab with a simulated ESP32 and a button.', 'Simulator-এর ESP32 আর একটি button দিয়ে ল্যাবটি আবার বানান।'] }, { key: 'samek', do: ['Watch the first ten lessons to see what C becomes on a real chip.', 'প্রথম দশটি lesson দেখুন: আসল chip-এ গিয়ে C code কী রূপ নেয়।'] }] },
        { id: 'buses-rtos', level: 2, title: ['Datasheets, buses and RTOS', 'Datasheet, bus আর RTOS'],
            why: ['Job adverts for firmware keep naming the same things: C, I2C, SPI, UART and an RTOS.', 'Firmware-এর চাকরির বিজ্ঞাপনে একই নাম বারবার দেখবেন: C, I2C, SPI, UART আর একটি RTOS।'],
            plan: [
                { days: 3, text: ['Read a whole datasheet of one sensor. Talk to it over I2C, then SPI, and draw the signals.', 'একটি sensor-এর পুরো datasheet পড়ুন। আগে I2C, তারপর SPI দিয়ে তার সঙ্গে কথা বলুন, আর signal-টি এঁকে দেখুন।'] },
                { days: 3, text: ['Do both labs. Then write a serial protocol with length, checksum and recovery after noise.', 'দুটি ল্যাবই করুন। তারপর নিজের একটি serial protocol লিখুন, যাতে বার্তা কত বড় আর checksum থাকে, আর মাঝে noise এলেও আবার ঠিক হয়ে যায়।'] },
                { days: 4, text: ['Interrupts and FreeRTOS: tasks, queues, mutexes. Create a priority inversion and a race on purpose, then fix them.', 'Interrupt আর FreeRTOS শিখুন: task, queue আর mutex। ইচ্ছা করে priority inversion আর race ঘটান, তারপর ঠিক করুন।'] }],
            build: ['A logger with three tasks: read, process, send. It must lose no sample for an hour.', 'তিনটি task দিয়ে একটি logger: একটি পড়ে, একটি হিসাব করে, একটি পাঠায়। এক ঘণ্টায় একটি মাপও হারায় না।'],
            done: [
                ['Turn two register bytes into a real value', 'Register-এর দুটি byte জুড়ে আসল মান বের করতে পারেন'],
                ['Share data between an interrupt and the main loop safely', 'Interrupt থেকে main loop-এ নিরাপদে data দিতে পারেন'],
                ['Choose a queue or a mutex and say why', 'Queue নেবেন নাকি mutex, কারণসহ ঠিক করতে পারেন']],
            concepts: [
                { name: ['UART, I2C, SPI', 'UART, I2C, SPI'], text: ['UART is a simple two-wire talk. I2C puts many devices on two wires, each with an address. SPI is faster and uses more wires.', 'UART হলো দুটি তারে সহজ কথাবার্তা। I2C-তে দুই তারেই অনেক device বসানো যায়, প্রতিটির একটি ঠিকানা থাকে। SPI আরও দ্রুত, তবে তার বেশি লাগে।'] },
                { name: ['Checksum', 'Checksum'], text: ['An extra byte that shows whether the others arrived unharmed.', 'বাড়তি একটি byte, যা দেখে বোঝা যায় বাকিগুলো ঠিকমতো এসেছে কি না।'] },
                { name: ['Interrupts', 'Interrupt'], text: ['The chip drops its work for a moment to answer an event. Keep that code very short.', 'কিছু একটা ঘটলে chip হাতের কাজ একটু থামিয়ে আগে সেটি দেখে। এই সময়ের code খুব ছোট রাখুন।'] },
                { name: ['RTOS tasks', 'RTOS task'], text: ['A small system that shares the chip between tasks by priority. Tasks talk through queues, not shared variables.', 'ছোট একটি system, যা কোন কাজ বেশি জরুরি দেখে chip-এর সময় ভাগ করে দেয়। Task-গুলো একই variable না ধরে queue দিয়ে একে অন্যকে data দেয়।'] }],
            labs: ['read-bytes', 'ring-buffer'],
            practice: [{ key: 'i2c', do: ['Learn addresses, start, stop and pull-up resistors.', 'Address, start, stop আর pull-up resistor শিখুন।'] }, { key: 'rtos', do: ['Read the chapters on tasks and queues.', 'Task আর queue-এর অধ্যায়গুলো পড়ুন।'] }, { key: 'nordic', do: ['Follow a professional SDK used in real products.', 'আসল পণ্যে ব্যবহার হয় এমন একটি SDK শিখুন।'] }, { key: 'utaustin', do: ['Take a full university course with a board on your desk.', 'সামনে একটি board রেখে বিশ্ববিদ্যালয়ের পুরো একটি কোর্স করুন।'] }] },
        { id: 'power', level: 2, title: ['Power and battery life', 'বিদ্যুৎ খরচ আর battery কত দিন চলে'],
            why: ['A field sensor that needs a new battery every week will be thrown away. Most of the saving is in sleeping well.', 'প্রতি সপ্তাহে battery বদলাতে হলে মাঠের sensor কেউ রাখতে চাইবেন না। খরচ সবচেয়ে বেশি বাঁচে ঠিকমতো ঘুম পাড়িয়ে রাখলে।'],
            plan: [
                { days: 2, text: ['Do the lab. List every part of your device with its current when awake and asleep.', 'ল্যাবটি করুন। তারপর আপনার যন্ত্রের প্রতিটি অংশ জেগে থাকলে আর ঘুমালে কত current নেয়, লিখুন।'] },
                { days: 3, text: ['Deep sleep, wake sources, radio time. Make the same device last ten times longer and prove it by calculation or meter.', 'Deep sleep, কী দিয়ে জাগবে আর radio কতক্ষণ চলবে, শিখুন। একই যন্ত্র দশ গুণ বেশি দিন চালান, আর হিসাব বা meter দিয়ে তা দেখান।'] },
                { days: 2, text: ['Batteries in real life: capacity, temperature, self-discharge, safe charging of lithium cells.', 'আসল battery নিয়ে জানুন: কত mAh, ঠান্ডা-গরমে কী হয়, পড়ে থাকলেও কেন কমে, আর lithium cell কীভাবে নিরাপদে charge দিতে হয়।'] }],
            build: ['A power budget sheet for your project with a promise in months and the biggest three drains.', 'আপনার project-এ বিদ্যুৎ খরচের হিসাবের একটি sheet: কত মাস চলবে, আর সবচেয়ে বেশি খরচ হয় কোন তিনটি জায়গায়।'],
            done: [
                ['Calculate average current from a duty cycle', 'কতক্ষণ জেগে আর কতক্ষণ ঘুমিয়ে, তা থেকে গড় current বের করতে পারেন'],
                ['Find the part that never sleeps', 'কোন অংশ কখনো ঘুমায় না, খুঁজে পান'],
                ['Handle lithium cells safely', 'Lithium cell নিরাপদে ব্যবহার করতে পারেন']],
            concepts: [
                { name: ['Average current', 'গড়ে কত current'], text: ['Add up each part’s current times its time, then divide by the whole cycle.', 'প্রতিটি অংশের current-এর সঙ্গে তার সময় গুণ করুন, সব যোগ করুন, তারপর পুরো চক্রের সময় দিয়ে ভাগ করুন।'] },
                { name: ['Sleep modes', 'Sleep mode'], text: ['In deep sleep most of the chip is off and memory may be lost. A timer or a pin wakes it.', 'Deep sleep-এ chip-এর বেশির ভাগই বন্ধ থাকে, আর memory মুছে যেতে পারে। Timer বা একটি pin তাকে আবার জাগায়।'] },
                { name: ['Hidden drains', 'চোখে পড়ে না এমন খরচ'], text: ['A power LED or a poor regulator can use more than the sleeping chip.', 'ছোট একটি power LED বা খারাপ একটি regulator, ঘুমন্ত chip-এর চেয়েও বেশি বিদ্যুৎ খরচ করতে পারে।'] },
                { name: ['Radio choice', 'কোন radio নেবেন'], text: ['Wi-Fi is quick but hungry. Bluetooth LE and LoRa send less and use much less.', 'Wi-Fi দ্রুত, তবে খরচ বেশি। Bluetooth LE আর LoRa কম data পাঠায়, কিন্তু খরচও অনেক কম।'] }],
            labs: ['battery-year'],
            practice: [{ key: 'lowpower', do: ['Read how to measure and lower the current of a board.', 'Board কত current নেয় তা কীভাবে মাপে আর কমায়, পড়ুন।'] }, { key: 'sleep', do: ['Compare light sleep and deep sleep on the ESP32.', 'ESP32-এর light sleep আর deep sleep মিলিয়ে দেখুন।'] }] },
        { id: 'iot', level: 2, title: ['IoT: networks, MQTT and security', 'IoT: network, MQTT আর নিরাপত্তা'],
            why: ['A connected pump that anyone can switch on is worse than no pump. Connection and protection are learned together.', 'যে pump যে কেউ চালু করে দিতে পারেন, সেটি না থাকাই ভালো। তাই network-এ জোড়া আর নিরাপদ রাখা একসঙ্গেই শিখতে হয়।'],
            plan: [
                { days: 3, text: ['MQTT: topics, wildcards, quality levels, last will. Do the greenhouse lab, then run your own broker.', 'MQTT শিখুন: topic, wildcard, quality level আর last will। Greenhouse-এর ল্যাবটি করুন, তারপর নিজের একটি broker চালান।'] },
                { days: 3, text: ['Send data when Wi-Fi is weak: store, retry, time stamps. Unplug the router for ten minutes and lose nothing.', 'দুর্বল Wi-Fi দিয়েও data পাঠান: জমিয়ে রাখুন, আবার চেষ্টা করুন, আর সময় লিখে রাখুন। দশ মিনিট router বন্ধ করে দেখুন, কিছুই যেন না হারায়।'] },
                { days: 3, text: ['Unique passwords, encrypted links, signed updates, a way back after a bad update. Check your device against the OWASP list.', 'প্রতিটি device-এর আলাদা password, encrypt করা সংযোগ, sign করা update, আর update খারাপ হলে ফেরার পথ, এগুলো শিখুন। OWASP-এর তালিকার সঙ্গে আপনার যন্ত্রটি মিলিয়ে দেখুন।'] }],
            build: ['A connected device with login, offline storage, an alarm when it goes silent, and one update over the air.', 'Network-এ জোড়া একটি যন্ত্র: login আছে, network না থাকলে data জমিয়ে রাখে, চুপ হয়ে গেলে alarm দেয়, আর দূর থেকে একটি update নিয়েছে।'],
            done: [
                ['Design topics for 100 devices', '১০০টি যন্ত্রের জন্য topic সাজাতে পারেন'],
                ['Survive ten minutes without a network', 'দশ মিনিট network না থাকলেও যন্ত্রটি ঠিক থাকে'],
                ['List five ways your device could be attacked', 'আপনার যন্ত্রে কোন পাঁচ পথে আক্রমণ হতে পারে, বলতে পারেন']],
            concepts: [
                { name: ['Publish and subscribe', 'Publish আর subscribe'], text: ['Devices send to a broker, and the broker passes messages to everyone who asked for that topic.', 'Device বার্তা পাঠায় broker-কে। যারা ওই topic শুনতে চেয়েছে, broker তাদের কাছে তা পৌঁছে দেয়।'] },
                { name: ['Topics and wildcards', 'Topic আর wildcard'], text: ['farm/house1/temp is a topic. + stands for one level and # for everything below.', 'farm/house1/temp একটি topic। + মানে যেকোনো একটি স্তর, আর # মানে তার নিচের সবকিছু।'] },
                { name: ['Secure by default', 'শুরু থেকেই নিরাপদ রাখুন'], text: ['No shared default password, encrypted messages, and rights only for the topics a device needs.', 'সব device-এ একই password দেবেন না, বার্তা encrypt করুন, আর প্রতিটি device-কে শুধু তার দরকারি topic-এর অধিকার দিন।'] },
                { name: ['Safe updates', 'নিরাপদে update দেওয়া'], text: ['Signed updates over the air, with a way back if the new version does not start.', 'Sign করা update দূর থেকে পাঠান, আর নতুন version চালু না হলে যেন আগেরটিতে ফেরা যায়।'] }],
            labs: ['greenhouse-mqtt'],
            practice: [{ key: 'mqtt', do: ['Read the topic rules and design topics for your own home.', 'Topic-এর নিয়মগুলো পড়ুন, তারপর নিজের বাসার জন্য topic সাজান।'] }, { key: 'espmqtt', do: ['Send a sensor value from an ESP32 to a broker.', 'ESP32 থেকে sensor-এর মান broker-এ পাঠান।'] }, { key: 'owaspiot', do: ['Check your project against the OWASP list of common IoT mistakes.', 'IoT-তে মানুষ যেসব ভুল করেন, OWASP-এর সেই তালিকার সঙ্গে নিজের project মিলিয়ে দেখুন।'] }] },
        { id: 'control', level: 3, title: ['Motors and feedback control', 'Motor চালানো আর feedback control'],
            why: ['Without feedback a robot arm falls short, overshoots or shakes. PID is the first tool almost every control engineer reaches for.', 'Feedback না থাকলে robot-এর হাত কখনো আগে থেমে যায়, কখনো বেশি চলে যায়, কখনো কাঁপতে থাকে। প্রায় সব control engineer আগে PID দিয়েই চেষ্টা করেন।'],
            plan: [
                { days: 3, text: ['PWM, drivers, encoders, servos. Measure how speed follows voltage and draw the curve.', 'PWM, driver, encoder আর servo শিখুন। Voltage বদলালে গতি কীভাবে বদলায় মাপুন, আর তার রেখা আঁকুন।'] },
                { days: 3, text: ['Do the PID lab. Write PID in code with a limit on the integral, and tune it on a simulated motor.', 'PID-র ল্যাবটি করুন। তারপর code-এ নিজে PID লিখুন, integral-এর একটি সীমা দিন, আর simulator-এর একটি motor-এ মান ঠিক করুন।'] },
                { days: 3, text: ['Do the tilt lab. Then compare a noisy sensor, a drifting one, and the two together on a plot.', 'কাত মাপার ল্যাবটি করুন। তারপর একটি graph-এ তিনটি পাশাপাশি দেখুন: যে sensor কাঁপে, যে sensor ধীরে সরে যায়, আর দুটি মিলিয়ে পাওয়া ফল।'] }],
            build: ['A line follower or a self-levelling platform, real or simulated, with a tuning log of ten runs.', 'দাগ ধরে চলে এমন একটি robot, বা নিজে নিজে সোজা থাকে এমন একটি platform। আসল হোক বা simulator-এর। সঙ্গে দশবার মান বদলানোর নোট।'],
            done: [
                ['Tune P, I and D in a sensible order', 'P, I আর D কোনটির পর কোনটি ঠিক করতে হয়, জানেন'],
                ['Explain integral wind-up with a story', 'একটি গল্প বলে integral wind-up বোঝাতে পারেন'],
                ['Stop a motor safely when a sensor fails', 'Sensor নষ্ট হলেও motor নিরাপদে থামাতে পারেন']],
            concepts: [
                { name: ['PWM and drivers', 'PWM আর driver'], text: ['Fast on and off switching sets motor power. The pin controls a driver chip; it cannot feed the motor itself.', 'বিদ্যুৎ খুব তাড়াতাড়ি on-off করে motor-এর শক্তি কমানো-বাড়ানো হয়। Pin সরাসরি motor-কে বিদ্যুৎ দিতে পারে না, সে শুধু একটি driver chip-কে চালায়।'] },
                { name: ['P, the present error', 'P: এখন কতটা বাকি'], text: ['Push harder when you are further away. Alone it often stops a little short.', 'লক্ষ্য যত দূরে, তত জোরে ঠেলুন। তবে শুধু P দিলে অনেক সময় একটু আগেই থেমে যায়।'] },
                { name: ['I, the past error', 'I: এতক্ষণ কতটা বাকি ছিল'], text: ['It adds up what is left over time and removes the last gap. Too much brings swinging.', 'একটু একটু করে যেটুকু বাকি থাকে তা জমা করে শেষ ফাঁকটুকু মেটায়। বেশি দিলে দুলতে থাকে।'] },
                { name: ['D, the speed', 'D: কত তাড়াতাড়ি এগোচ্ছে'], text: ['It brakes as you approach. It also makes sensor noise louder.', 'লক্ষ্যের কাছে এলে brake-এর কাজ করে। তবে sensor-এর noise-ও বাড়িয়ে দেয়।'] }],
            labs: ['pid-arm', 'tilt-fusion'],
            practice: [{ key: 'ctms', do: ['Read what each of the three terms does, then compare with your lab.', 'তিনটি অংশ কী কাজ করে পড়ুন, তারপর ল্যাবের সঙ্গে মিলিয়ে দেখুন।'] }, { key: 'wokwi', do: ['Drive a servo in the simulator and make it move smoothly.', 'Simulator-এ একটি servo চালান, আর ঝাঁকি ছাড়া নড়ান।'] }] },
        { id: 'robotics', level: 3, title: ['Robots, maps and ROS 2', 'Robot, map আর ROS 2'],
            why: ['A useful robot must know where it is, choose a way and avoid what is in front of it.', 'কাজের একটি robot-কে জানতে হয় সে কোথায় আছে, কোন পথে যাবে, আর সামনে কিছু এসে পড়লে কীভাবে এড়াবে।'],
            plan: [
                { days: 4, text: ['ROS 2 with turtlesim: nodes, topics, services, launch files. Write a node that draws a square and one that follows.', 'turtlesim দিয়ে ROS 2 শিখুন: node, topic, service আর launch file। একটি node চারকোনা ঘর আঁকবে, আরেকটি তার পেছনে পেছনে যাবে।'] },
                { days: 3, text: ['Do the route lab. Add costs for walls and turns, then compare A* with a plain search on ten maps.', 'পথ খোঁজার ল্যাবটি করুন। তারপর দেয়ালের পাশ দিয়ে যাওয়া আর মোড় নেওয়ার খরচ যোগ করুন। দশটি map-এ A* আর সাধারণ search চালিয়ে মিলিয়ে দেখুন।'] },
                { days: 4, text: ['A simulated robot that maps a room, plans and avoids a moving box. Record what fails.', 'Simulator-এর একটি robot, যা ঘরের map বানায়, পথ ঠিক করে, আর সামনে বাক্স এসে পড়লে এড়িয়ে যায়। কোথায় কোথায় সে পারে না, তা-ও লিখুন।'] },
                { days: 5, text: ['Finish the final project: monitor, code, wiring drawing, battery life and a short video.', 'শেষ project-টি শেষ করুন: যন্ত্রটি, code, তার জোড়ার ছবি, battery কত দিন চলে আর ছোট একটি video।'] }],
            build: ['The full sector project, documented so that another student can rebuild it.', 'এই career-এর পুরো project। এমনভাবে লেখা, যাতে আরেকজন শিক্ষার্থীও দেখে বানাতে পারেন।'],
            done: [
                ['Draw the nodes and topics of your robot', 'আপনার robot-এর node আর topic এঁকে দেখাতে পারেন'],
                ['Explain why simulation and reality differ', 'Simulator-এ চললেও আসল জায়গায় কেন আলাদা হয়, বলতে পারেন'],
                ['Test the dangerous case first, with the wheels in the air', 'বিপদ হতে পারে এমন পরীক্ষা আগে চাকা শূন্যে তুলে করেন']],
            concepts: [
                { name: ['Sense, plan, act', 'দেখা, ভাবা, কাজ করা'], text: ['Every robot repeats this loop many times a second.', 'প্রতিটি robot সেকেন্ডে অনেকবার এই তিনটি কাজ ঘুরেফিরে করে।'] },
                { name: ['Nodes and topics in ROS 2', 'ROS 2-এর node আর topic'], text: ['A robot is many small programs that send messages to each other, much like MQTT.', 'একটি robot আসলে অনেকগুলো ছোট program, যারা একে অন্যকে বার্তা পাঠায়। অনেকটা MQTT-র মতোই।'] },
                { name: ['Path planning', 'পথ খোঁজা'], text: ['Breadth-first search finds the fewest steps on a grid. A* finds it faster by leaning towards the goal.', 'Breadth-first search ঘর কাটা মেঝেতে সবচেয়ে কম ধাপের পথ বের করে। A* লক্ষ্যের দিকটা আগে দেখে, তাই আরও তাড়াতাড়ি পায়।'] },
                { name: ['Simulate first', 'আগে simulator-এ'], text: ['A crash in a simulator costs nothing. Near people, a robot also needs a real stop button.', 'Simulator-এ ধাক্কা লাগলে কোনো ক্ষতি নেই। আর যে robot মানুষের কাছাকাছি চলে, তাতে সত্যিকারের একটি stop button থাকতেই হবে।'] }],
            labs: ['robot-route'],
            practice: [{ key: 'turtle', do: ['Install ROS 2 and drive a turtle with commands.', 'ROS 2 install করুন, আর command দিয়ে কচ্ছপটিকে চালান।'] }, { key: 'astar', do: ['Draw your own walls and watch each search spread.', 'নিজে দেয়াল আঁকুন, আর দেখুন প্রতিটি search কীভাবে ছড়িয়ে পড়ে।'] }, { key: 'modrob', do: ['Study robot motion properly, one chapter at a time.', 'Robot কীভাবে নড়ে তা ভালো করে শিখুন, একবারে একটি অধ্যায়।'] }] }
    ],
    project: ['Build a small weather or plant monitor, on a board or fully in a simulator. Read two sensors, sleep between readings, send values with MQTT and a password, show them on a page, and raise an alert when a sensor goes silent. Publish the code, a wiring drawing, a measured or calculated battery life, and a short video.', 'ছোট একটি আবহাওয়া বা গাছের যন্ত্র বানান, আসল board-এ বা পুরোটাই simulator-এ। দুটি sensor পড়ুন, মাঝের সময়টা ঘুম পাড়িয়ে রাখুন, password-সহ MQTT দিয়ে মান পাঠান, একটি পেজে দেখান, আর কোনো sensor চুপ হয়ে গেলে জানান। তারপর code, তার জোড়ার ছবি, battery কত দিন চলে তার মাপ বা হিসাব, আর ছোট একটি video প্রকাশ করুন।'],
    questions: [
        { q: ['What does volatile mean in C, and when do you need it?', 'C-তে volatile মানে কী, আর কখন লাগে?'], a: ['It tells the compiler that the value can change outside the normal code, so it must be read from memory every time. I use it for hardware registers and for variables changed in an interrupt. It does not make a longer operation safe by itself.', 'এটি compiler-কে বলে দেয়, এই মান আপনার সাধারণ code ছাড়াও অন্য কেউ বদলাতে পারে, তাই প্রতিবার memory থেকে পড়তে হবে। আমি এটি দিই hardware register-এ, আর interrupt যে variable বদলায় তাতে। তবে শুধু volatile দিলেই কয়েক ধাপের একটি কাজ নিরাপদ হয়ে যায় না।'] },
        { q: ['When would you choose SPI over I2C?', 'I2C না নিয়ে SPI কখন নেবেন?'], a: ['For speed, such as a display or a memory card. I2C needs only two wires for many slow sensors, but its shared lines are slower and need pull-up resistors.', 'যখন গতি লাগে, যেমন display বা memory card-এ। I2C-তে মাত্র দুটি তারে অনেকগুলো ধীর sensor চলে, কিন্তু তারটি সবাই মিলে ব্যবহার করে বলে গতি কম, আর pull-up resistor লাগে।'] },
        { q: ['Why should an interrupt routine be short?', 'Interrupt-এর code কেন ছোট রাখতে হয়?'], a: ['While it runs, other work and often other interrupts wait. I save the data or set a flag, leave, and do the slow part in the main loop or in a task.', 'কারণ এটি চলার সময় বাকি সব কাজ থেমে থাকে, অনেক সময় অন্য interrupt-ও। তাই আমি শুধু data রেখে বা একটি flag দিয়ে বেরিয়ে আসি। যে কাজে সময় লাগে, তা করি main loop-এ বা একটি task-এ।'] },
        { q: ['A device in the field freezes about once a month. What do you do?', 'মাঠে বসানো একটি device মাসে একবার আটকে যায়। কী করবেন?'], a: ['First a watchdog, so it restarts by itself. Then I find the cause: save the reset reason and the last events in memory that survives a restart, check power dips, memory use over time and waits without a limit, and try to repeat it on the bench.', 'আগে watchdog দেব, যাতে নিজেই আবার চালু হয়। তারপর কারণ খুঁজব। এমন memory-তে reset-এর কারণ আর শেষ কয়েকটি ঘটনা রাখব, যা restart-এর পরও থাকে। দেখব voltage কমে যায় কি না, দিন দিন memory বেশি লাগছে কি না, আর কোথাও এমন অপেক্ষা আছে কি না যার শেষ নেই। শেষে টেবিলে বসে একই সমস্যা ঘটানোর চেষ্টা করব।'] },
        { q: ['Your PID robot shakes around the target. What do you change first?', 'PID দিয়ে চলা robot লক্ষ্যের আশপাশে কাঁপছে। আগে কী বদলাবেন?'], a: ['I check the sensor and the loop time first. Then I lower I and P until it is calm, add a little D if the signal is clean, and bring I back slowly to remove the last gap.', 'আগে sensor আর loop-এর সময় ঠিক আছে কি না দেখব। তারপর কাঁপা না থামা পর্যন্ত I আর P কমাব। Signal পরিষ্কার হলে একটু D দেব। শেষে বাকি ফাঁকটুকু মেটাতে I একটু একটু করে বাড়াব।'] }
    ],
    labs: [
        { id: 'sensor-divider', type: 'studio', minutes: 12, title: ['Read temperature with one resistor', 'একটি resistor দিয়ে তাপমাত্রা মাপুন'],
            goal: ['A made-up incubator must stay near 37 °C. You have a thermistor, a part whose resistance falls as it warms. Choose the circuit so that the chip is safe and small changes are visible.', 'একটি কাল্পনিক incubator-এর ভেতর ৩৭ °C-এর কাছে রাখতে হবে। আপনার আছে একটি thermistor, গরম হলে যার resistance কমে। এমন circuit বেছে নিন, যাতে chip নষ্ট না হয় আর অল্প বদলও ধরা পড়ে।'],
            learn: ['Two resistors in a row share the voltage. Pin voltage = supply × Rt ÷ (R + Rt), where Rt is the thermistor. The ADC then turns 0 to 3.3 V into a whole number.', 'পরপর দুটি resistor voltage নিজেদের মধ্যে ভাগ করে নেয়। Pin-এর voltage = supply × Rt ÷ (R + Rt), এখানে Rt হলো thermistor। তারপর ADC 0 থেকে 3.3 V-কে একটি পূর্ণ সংখ্যায় বদলায়।'],
            controls: [
                { id: 'temp', label: ['Temperature', 'তাপমাত্রা'], type: 'range', min: 0, max: 60, step: 1, unit: '°C', value: 37 },
                { id: 'r', label: ['Fixed resistor R', 'যে resistor বদলায় না, R'], type: 'select', value: '1000', options: [{ id: '1000', text: ['1 kΩ', '1 kΩ'] }, { id: '10000', text: ['10 kΩ', '10 kΩ'] }, { id: '100000', text: ['100 kΩ', '100 kΩ'] }] },
                { id: 'supply', label: ['Supply', 'Supply'], type: 'select', value: '5', options: [{ id: '5', text: ['5 V', '5 V'] }, { id: '3.3', text: ['3.3 V', '3.3 V'] }] },
                { id: 'bits', label: ['ADC', 'ADC'], type: 'select', value: '10', options: [{ id: '10', text: ['10 bits (0 to 1023)', '10 bit (0 থেকে 1023)'] }, { id: '12', text: ['12 bits (0 to 4095)', '12 bit (0 থেকে 4095)'] }] }],
            view(v, pick) {
                const R = Number(v.r), S = Number(v.supply), max = 2 ** Number(v.bits) - 1, rt = t => 10000 * Math.exp(3950 * (1 / (t + 273.15) - 1 / 298.15)), volt = t => S * rt(t) / (R + rt(t)), count = t => Math.min(max, Math.round(volt(t) / 3.3 * max));
                const V = volt(v.temp), burn = volt(0) > 3.3, step = 1 / Math.abs((volt(37.5) - volt(36.5)) / 3.3 * max), ok = 'var(--accent)', bad = '#c2572b';
                const X = t => 214 + t / 60 * 262, Y = u => 226 - Math.min(u, 5) / 5 * 190, line = Array.from({ length: 61 }, (_, t) => `${t ? 'L' : 'M'}${X(t).toFixed(1)} ${Y(volt(t)).toFixed(1)}`).join('');
                const kilo = x => x >= 1000 ? (x / 1000).toFixed(1) + ' kΩ' : x.toFixed(0) + ' Ω';
                return `<svg viewBox="0 0 490 328" width="100%" role="img" aria-label="${pick(['Circuit and voltage curve', 'Circuit আর voltage-এর রেখা'])}" font-family="inherit" font-size="14" fill="var(--ink)">
<g stroke="var(--ink)" stroke-width="2.5" fill="none"><path d="M50 34v26M50 106v52M50 204v26M36 230h28M41 236h18M46 242h8M50 132h66"/><rect x="38" y="60" width="24" height="46" rx="3" fill="var(--card)"/><rect x="38" y="158" width="24" height="46" rx="3" fill="${V > 0 ? 'var(--surface)' : 'none'}"/><path d="M28 206l44-50"/><rect x="116" y="112" width="56" height="42" rx="6" fill="var(--card)" stroke="${V > 3.3 ? bad : ok}"/></g><circle cx="50" cy="132" r="4.5"/>
<text x="34" y="26" font-weight="700">${S} V</text><text x="70" y="88">R = ${R / 1000} kΩ</text><text x="76" y="186">Rt = ${kilo(rt(v.temp))}</text><text x="125" y="138" font-weight="700">ADC</text>
<rect x="214" y="36" width="262" height="190" fill="none" stroke="var(--line)"/><rect x="214" y="36" width="262" height="${(Y(3.3) - 36).toFixed(1)}" fill="${bad}" opacity="0.16"/><path d="M214 ${Y(3.3).toFixed(1)}h262" stroke="${bad}" stroke-width="2" stroke-dasharray="6 4"/><text x="220" y="${(Y(3.3) - 7).toFixed(1)}" font-size="13">${pick(['above 3.3 V: the pin can be damaged', '3.3 V-এর বেশি: pin নষ্ট হতে পারে'])}</text>
<path d="${line}" fill="none" stroke="${ok}" stroke-width="3.5"/><circle cx="${X(v.temp).toFixed(1)}" cy="${Y(V).toFixed(1)}" r="7" fill="${V > 3.3 ? bad : ok}" stroke="var(--card)" stroke-width="2"/><text x="214" y="244" font-size="13">0 °C</text><text x="476" y="244" font-size="13" text-anchor="end">60 °C</text><text x="214" y="28" font-size="13">${pick(['Voltage at the pin', 'Pin-এ কত voltage'])}</text>
<text x="4" y="272" font-size="16" font-weight="700">${pick(['Pin', 'Pin'])}: ${V.toFixed(2)} V   →   ${pick(['the chip reads', 'Chip যা পড়ে'])} ${count(v.temp)}</text><text x="4" y="296">${burn ? '✗ ' + pick(['On a cold day this pin goes above 3.3 V', 'ঠান্ডা দিনে এই pin-এ 3.3 V-এর বেশি চলে আসে']) : '✓ ' + pick(['The pin is safe from 0 to 60 °C', '0 থেকে 60 °C পর্যন্ত pin নিরাপদ'])}</text><text x="4" y="314">${step <= 0.05 ? '✓' : '✗'} ${pick(['Near 37 °C, one step of the ADC is', '37 °C-এর কাছে ADC-র এক ধাপ মানে'])} ${step.toFixed(3)} °C</text></svg>
<p style="font-size:13px;color:var(--ink-soft)">${pick(['Real formula for a common 10 kΩ thermistor (B = 3950). A real ADC also has noise and small errors, so engineers average several readings.', '১০ kΩ-এর চেনা একটি thermistor-এর আসল সূত্র (B = 3950)। আসল ADC-তে noise আর ছোটখাটো ভুল থাকে, তাই কয়েকবার পড়ে গড় নেওয়া হয়।'])}</p>`;
            },
            tasks: [
                { text: ['Make the pin safe at every temperature from 0 to 60 °C', '0 থেকে 60 °C পর্যন্ত যেকোনো তাপমাত্রায় pin যেন নিরাপদ থাকে'], hint: ['The pin can never go above the supply voltage.', 'Pin-এর voltage কখনো supply-এর চেয়ে বেশি হতে পারে না।'], check: v => { const rt = 10000 * Math.exp(3950 * (1 / 273.15 - 1 / 298.15)); return Number(v.supply) * rt / (Number(v.r) + rt) <= 3.3; } },
                { text: ['Make one ADC step 0.05 °C or smaller near 37 °C', '৩৭ °C-এর কাছে ADC-র এক ধাপ যেন ০.০৫ °C বা তার কম হয়'], hint: ['The curve should be steep where you care. It is steepest when R is close to Rt. More bits also help.', 'যেখানে মাপবেন সেখানে রেখাটি খাড়া হতে হবে। R আর Rt কাছাকাছি হলে সবচেয়ে খাড়া হয়। Bit বেশি হলেও লাভ হয়।'], check: v => { const rt = t => 10000 * Math.exp(3950 * (1 / (t + 273.15) - 1 / 298.15)), u = t => Number(v.supply) * rt(t) / (Number(v.r) + rt(t)); return 1 / Math.abs((u(37.5) - u(36.5)) / 3.3 * (2 ** Number(v.bits) - 1)) <= 0.05; } },
                { text: ['Find the temperature where the pin shows exactly half of the supply', 'কোন তাপমাত্রায় pin-এ ঠিক supply-এর অর্ধেক voltage থাকে, খুঁজুন'], hint: ['Half means R and Rt are equal. Move the temperature until Rt reads 10.0 kΩ.', 'অর্ধেক মানে R আর Rt সমান। Rt যখন 10.0 kΩ হয়, ততক্ষণ তাপমাত্রা সরান।'], check: v => { const rt = 10000 * Math.exp(3950 * (1 / (v.temp + 273.15) - 1 / 298.15)); return Math.abs(rt / (Number(v.r) + rt) - 0.5) < 0.005; } }],
            solution: { supply: '3.3', r: '10000', bits: '12', temp: 25 },
            after: ['The same small circuit reads light, bending and moisture. Choose R near the sensor’s value in the middle of the range you care about.', 'এই ছোট circuit দিয়ে আলো, বাঁকা হওয়া আর মাটি বা বাতাস কতটা ভেজা, তা-ও মাপা যায়। যতটুকু মাপতে চান তার মাঝামাঝি sensor-এর যে মান হয়, R তার কাছাকাছি নিন।'] },
        { id: 'debounce', type: 'code', minutes: 15, title: ['Count one press as one press', 'একবার চাপলে একবারই গুনুন'],
            goal: ['A made-up ticket machine counts button presses, but one press sometimes counts as four. The metal inside the button bounces. Your code gets the pin readings, one every 5 milliseconds.', 'একটি কাল্পনিক ticket machine গোনে button কতবার চাপা হলো। কিন্তু কখনো একবার চাপলে চারবার গোনে। কারণ button-এর ভেতরের ধাতু কাঁপে। আপনার code প্রতি ৫ millisecond-এ একবার করে pin-এর মান পায়।'],
            learn: ['Keep the accepted state. Accept a new one only after it has been read several times in a row. Any different reading in between starts the count again. We use JavaScript here; the same logic works in C.', 'এখন কোন অবস্থা ধরে নিয়েছেন মনে রাখুন। নতুন মান পরপর কয়েকবার পেলে তবেই সেটি মেনে নিন। মাঝে অন্য মান এলে আবার শুরু থেকে গুনুন। এখানে লেখা JavaScript-এ, তবে C-তেও ঠিক একইভাবে হয়।'],
            fn: 'countPresses',
            starter: `// readings: 1 = released, 0 = pressed (the usual pull-up wiring). One reading every 5 ms.
// need: how many equal readings in a row we want before we believe a change.
// Return how many real presses happened. The button starts released.
function countPresses(readings, need) {
  let presses = 0, last = 1;
  for (const r of readings) {
    if (last === 1 && r === 0) presses++;   // counts every bounce!
    last = r;
  }
  return presses;
}`,
            solution: `function countPresses(readings, need) {
  let presses = 0, state = 1, run = 0;
  for (const r of readings) {
    if (r === state) { run = 0; continue; }
    run++;
    if (run >= need) {
      state = r;
      run = 0;
      if (state === 0) presses++;
    }
  }
  return presses;
}`,
            tests: [
                { label: ['One clean press', 'পরিষ্কার একটি চাপ'], args: [[1, 1, 0, 0, 0, 0, 1, 1, 1, 1], 3], want: 1 },
                { label: ['One press with bouncing at the start', 'একবার চাপ, শুরুতে কাঁপছে'], args: [[1, 0, 1, 0, 1, 0, 0, 0, 0, 1, 1, 1], 3], want: 1 },
                { label: ['Bouncing when released must not count again', 'ছাড়ার সময় কাঁপলে যেন আবার না গোনে'], args: [[1, 0, 0, 0, 0, 1, 0, 1, 0, 1, 1, 1, 1], 3], want: 1 },
                { label: ['A spark of noise is not a press', 'এক মুহূর্তের noise-কে চাপ ধরা যাবে না'], args: [[1, 1, 0, 1, 1, 0, 0, 1, 1], 3], want: 0 },
                { label: ['Two real presses', 'সত্যিই দুবার চাপ'], args: [[1, 0, 1, 0, 0, 0, 1, 1, 1, 0, 0, 1, 0, 0, 0, 1, 1, 1], 3], want: 2 },
                { label: ['Too strict: a quick press is lost', 'বেশি কড়া হলে দ্রুত চাপ বাদ পড়ে যায়'], args: [[1, 0, 0, 0, 0, 1, 1, 1, 1], 6], want: 0 }],
            after: ['The last check shows the price: wait too long and quick fingers are ignored. 3 readings at 5 ms is a wait of about 15 ms. Many buttons need between 5 and 50 ms, so test yours.', 'শেষ পরীক্ষাটি দেখায় এর একটি খারাপ দিক: বেশি অপেক্ষা করলে যাঁরা দ্রুত চাপেন, তাঁদের চাপ বাদ পড়ে। ৫ ms পরপর ৩ বার মানে প্রায় ১৫ ms অপেক্ষা। অনেক button-এ ৫ থেকে ৫০ ms লাগে, তাই নিজেরটি পরীক্ষা করে দেখুন।'] },
        { id: 'read-bytes', type: 'code', minutes: 18, title: ['Turn sensor bytes into degrees', 'Sensor-এর byte থেকে তাপমাত্রা বের করুন'],
            goal: ['A cold-storage sensor answers over I2C with three bytes: high byte, low byte, check byte. The readings are invented, but the format and formula are those of a real and popular sensor family (Sensirion SHT3x). Decode them, and refuse damaged ones.', 'একটি হিমাগারের sensor I2C দিয়ে তিনটি byte পাঠায়: high byte, low byte আর check byte। মানগুলো বানানো, তবে সাজানোর নিয়ম আর সূত্র সত্যিকারের একটি চেনা sensor-এর (Sensirion SHT3x)। তাপমাত্রা বের করুন, আর যেগুলো পথে নষ্ট হয়েছে সেগুলো বাদ দিন।'],
            learn: ['raw = high × 256 + low. Then temperature = −45 + 175 × raw ÷ 65535. The check byte must equal crc8 of the first two bytes. If not, the wire changed something on the way.', 'raw = high × 256 + low। তারপর temperature = −45 + 175 × raw ÷ 65535। প্রথম দুই byte-এর crc8 যা হয়, check byte-ও তা-ই হতে হবে। না হলে বুঝবেন পথে কিছু বদলে গেছে।'],
            fn: 'readTemperature',
            starter: `// Given: the check used by this sensor. You do not need to change it.
function crc8(bytes) {
  let crc = 0xFF;
  for (const b of bytes) {
    crc ^= b;
    for (let i = 0; i < 8; i++) crc = crc & 0x80 ? ((crc << 1) ^ 0x31) & 0xFF : (crc << 1) & 0xFF;
  }
  return crc;
}

// bytes: [high, low, check]
// Return the temperature with one decimal, or null when the bytes cannot be trusted.
function readTemperature(bytes) {
  const [high, low, check] = bytes;
  const raw = high;
  return raw;
}`,
            solution: `function crc8(bytes) {
  let crc = 0xFF;
  for (const b of bytes) {
    crc ^= b;
    for (let i = 0; i < 8; i++) crc = crc & 0x80 ? ((crc << 1) ^ 0x31) & 0xFF : (crc << 1) & 0xFF;
  }
  return crc;
}
function readTemperature(bytes) {
  if (bytes.length !== 3) return null;
  const [high, low, check] = bytes;
  if (crc8([high, low]) !== check) return null;
  const raw = (high << 8) | low;
  return Math.round((-45 + 175 * raw / 65535) * 10) / 10;
}`,
            tests: [
                { label: ['A warm room', 'গরম একটি ঘর'], args: [[102, 102, 147]], want: 25 },
                { label: ['Inside the cold store', 'হিমাগারের ভেতরে'], args: [[48, 0, 51]], want: -12.2 },
                { label: ['The low byte matters', 'Low byte-ও লাগে'], args: [[90, 90, 45]], want: 16.8 },
                { label: ['One bit changed on the wire', 'তারে আসার সময় একটি bit বদলে গেছে'], args: [[48, 64, 51]], want: null },
                { label: ['The message was cut short', 'বার্তাটি মাঝপথে কেটে গেছে'], args: [[102, 102]], want: null }],
            after: ['In C you would write raw = (uint16_t)(high << 8) | low. When a reading is refused, try again, and after several failures raise an alarm. Showing the last good number as if it were new hides a broken freezer.', 'C-তে লিখবেন raw = (uint16_t)(high << 8) | low। মান বাদ দিতে হলে আবার পড়ুন, আর কয়েকবার না পেলে alarm দিন। শেষ ভালো মানটিকেই নতুন বলে দেখালে কেউ জানতেই পারবেন না যে freezer নষ্ট।'] },
        { id: 'battery-year', type: 'studio', minutes: 10, title: ['One year on one battery', 'এক battery-তে এক বছর চালান'],
            goal: ['A made-up river sensor sits on a pole, two hours away by boat. It has a 2,500 mAh battery and must report at least every 30 minutes. Make it last a full year.', 'একটি কাল্পনিক নদীর sensor খুঁটিতে বসানো, নৌকায় যেতে দুই ঘণ্টা লাগে। Battery ২,৫০০ mAh, আর অন্তত ৩০ মিনিটে একবার খবর পাঠাতে হবে। পুরো এক বছর চালিয়ে দেখান।'],
            learn: ['Average current = (awake current × awake time + sleep current × sleep time) ÷ whole cycle, plus anything that is always on. Battery life = usable capacity ÷ average current.', 'গড় current = (জেগে থাকার current × সময় + ঘুমের current × সময়) ÷ পুরো চক্রের সময়, সঙ্গে যা সব সময় চালু থাকে। কত দিন চলবে = battery-র যতটুকু কাজে লাগে ÷ গড় current।'],
            controls: [
                { id: 'every', label: ['Report every', 'কত মিনিট পরপর পাঠাবে'], type: 'range', min: 1, max: 60, step: 1, unit: ['min', 'মিনিট'], value: 2 },
                { id: 'awake', label: ['Awake each time', 'প্রতিবার কতক্ষণ জেগে থাকে'], type: 'range', min: 2, max: 20, step: 1, unit: ['s', 'সেকেন্ড'], value: 12 },
                { id: 'sleep', label: ['Between reports', 'মাঝের সময়টায়'], type: 'select', value: 'none', options: [{ id: 'none', text: ['Stay on: 40 mA', 'জেগেই থাকে: 40 mA'] }, { id: 'light', text: ['Light sleep: 0.8 mA', 'Light sleep: 0.8 mA'] }, { id: 'deep', text: ['Deep sleep: 0.01 mA', 'Deep sleep: 0.01 mA'] }] },
                { id: 'led', label: ['Leave the 2 mA power LED on', '2 mA-র power LED জ্বলে থাকুক'], type: 'check', value: true }],
            view(v, pick) {
                const T = v.every * 60, s = { none: 40, light: 0.8, deep: 0.01 }[v.sleep], awake = 120 * v.awake / T, sleep = s * (T - v.awake) / T, led = v.led ? 2 : 0, avg = awake + sleep + led, days = 2500 * 0.8 / avg / 24;
                const bn = (x, d) => pick([x.toLocaleString('en-US', { maximumFractionDigits: d }), x.toLocaleString('bn-BD', { maximumFractionDigits: d })]), W = 478, wave = [];
                for (let t = 0; t < 3600; t += T) wave.push(`<rect x="${(6 + t / 3600 * W).toFixed(1)}" y="34" width="${Math.max(1.2, v.awake / 3600 * W).toFixed(1)}" height="76" fill="var(--accent)"/>`);
                const low = Math.max(1.5, Math.sqrt((s + led) / 120) * 76), parts = [[awake, 'var(--accent)', ['awake', 'জেগে']], [sleep, '#c98a2b', ['between', 'মাঝে']], [led, '#c2572b', ['LED', 'LED']]]; let x = 6;
                const share = parts.map(([p, c]) => { const w = p / avg * W, r = `<rect x="${x.toFixed(1)}" y="152" width="${w.toFixed(1)}" height="24" fill="${c}"/>`; x += w; return r; }).join(''), legend = parts.map(([p, c, l], i) => `<rect x="${6 + i * 160}" y="186" width="12" height="12" fill="${c}"/><text x="${24 + i * 160}" y="197" font-size="13">${pick(l)} ${bn(p, 3)} mA</text>`).join('');
                return `<svg viewBox="0 0 490 280" width="100%" role="img" aria-label="${pick(['One hour of current and the battery life', 'এক ঘণ্টার current, আর battery কত দিন চলবে'])}" font-family="inherit" font-size="14" fill="var(--ink)">
<text x="6" y="20">${pick(['One hour: tall = awake at 120 mA', 'এক ঘণ্টা: উঁচু দাগ মানে জেগে আছে, 120 mA'])}</text><rect x="6" y="34" width="${W}" height="76" fill="var(--surface)" stroke="var(--line)"/><rect x="6" y="${(110 - low).toFixed(1)}" width="${W}" height="${low.toFixed(1)}" fill="#c98a2b" opacity="0.7"/>${wave.join('')}
<text x="6" y="142">${pick(['Who empties the battery?', 'Battery কিসে শেষ হয়?'])}</text>${share}${legend}
<text x="6" y="230" font-size="18" font-weight="700">${days >= 365 ? '✓' : '✗'} ${pick(['Battery life', 'Battery কত দিন চলবে'])}: ${bn(days, days < 10 ? 1 : 0)} ${pick(['days', 'দিন'])}</text><rect x="6" y="242" width="${W}" height="14" rx="5" fill="var(--line)"/><rect x="6" y="242" width="${Math.min(W, days / 500 * W).toFixed(1)}" height="14" rx="5" fill="var(--accent)"/><path d="M${(6 + 365 / 500 * W).toFixed(1)} 236v26" stroke="var(--ink)" stroke-width="3"/><text x="${(6 + 365 / 500 * W).toFixed(1)}" y="276" font-size="13" text-anchor="middle">${pick(['1 year', '১ বছর'])}</text></svg>
<p style="font-size:13px;color:var(--ink-soft)">${pick(['Practice numbers, rounded. We count 80% of the battery as usable. The height of the low line is stretched so you can see it. Cold weather and ageing shorten real life.', 'সংখ্যাগুলো অনুশীলনের জন্য মোটামুটি ধরা। Battery-র ৮০% কাজে লাগবে ধরা হয়েছে। নিচু দাগটি দেখা যায় বলে একটু বড় করে আঁকা। ঠান্ডায় আর পুরোনো হলে আসলে আরও কম দিন চলে।'])}</p>`;
            },
            tasks: [
                { text: ['Pass 30 days', '৩০ দিনের বেশি চালান'], hint: ['Look at the coloured bar. Which colour is the largest? Attack that one first.', 'রঙিন দাগটি দেখুন। কোন রং সবচেয়ে বেশি জায়গা নিয়েছে? আগে সেটি কমান।'], check: v => { const T = v.every * 60; return 2000 / ((120 * v.awake + { none: 40, light: 0.8, deep: 0.01 }[v.sleep] * (T - v.awake)) / T + (v.led ? 2 : 0)) / 24 >= 30; } },
                { text: ['Pass a full year', 'পুরো এক বছরের বেশি চালান'], hint: ['After deep sleep and the LED, the radio time is all that is left. A fixed IP address and one short message keep it brief.', 'Deep sleep দিলে আর LED বন্ধ করলে বাকি থাকে শুধু radio-র সময়। Fixed IP নিলে আর বার্তা ছোট হলে সেটিও কমে।'], check: v => { const T = v.every * 60; return 2000 / ((120 * v.awake + { none: 40, light: 0.8, deep: 0.01 }[v.sleep] * (T - v.awake)) / T + (v.led ? 2 : 0)) / 24 >= 365; } },
                { text: ['Still report at least every 30 minutes, with 3 seconds or more to connect', 'তবু অন্তত ৩০ মিনিটে একবার পাঠান, আর network-এ জুড়তে ৩ সেকেন্ড বা তার বেশি সময় রাখুন'], hint: ['Reporting less often would be easier, but a flood does not wait. Stay at 30 minutes or less.', 'আরও কম পাঠালে সহজ হতো, কিন্তু বন্যা তো অপেক্ষা করে না। ৩০ মিনিট বা তার কমেই থাকুন।'], check: v => v.every <= 30 && v.awake >= 3 && v.sleep !== 'none' }],
            solution: { every: 30, awake: 3, sleep: 'deep', led: false },
            after: ['A forgotten LED used far more than the sleeping chip. On a real board, measure the current: the datasheet describes the chip, and your board has more parts than that.', 'ভুলে জ্বলে থাকা একটি LED ঘুমন্ত chip-এর চেয়ে অনেক বেশি বিদ্যুৎ খেয়েছে। আসল board-এ current মেপে দেখুন। Datasheet-এ শুধু chip-এর কথা থাকে, কিন্তু board-এ আরও অনেক কিছু আছে।'] },
        { id: 'greenhouse-mqtt', type: 'terminal', minutes: 12, title: ['Run a greenhouse over MQTT', 'MQTT দিয়ে greenhouse চালান'],
            goal: ['A made-up farm has three greenhouses with sensors and pumps. You are at the practice broker. Find the hot house, start its pump, then see why anyone could have done the same, and close that door.', 'একটি কাল্পনিক খামারে তিনটি greenhouse আছে, সেখানে sensor আর pump বসানো। আপনি একটি অনুশীলনের broker-এ আছেন। কোন ঘরটি গরম খুঁজে তার pump চালু করুন। তারপর দেখুন কেন যে কেউই এটি করতে পারতেন, আর সেই পথ বন্ধ করুন।'],
            learn: ['mosquitto_sub -t TOPIC shows messages. mosquitto_pub -t TOPIC -m MESSAGE sends one. In a topic, + stands for any one level. These are real tool names; here they talk to a pretend broker that shows the latest message of each topic.', 'mosquitto_sub -t TOPIC দিলে বার্তা দেখা যায়। mosquitto_pub -t TOPIC -m MESSAGE দিলে বার্তা পাঠানো যায়। Topic-এ + মানে যেকোনো একটি স্তর। Tool-এর নামগুলো আসল। তবে এখানে তারা কাল্পনিক একটি broker-এর সঙ্গে কথা বলে, যা প্রতিটি topic-এর শেষ বার্তাটি দেখায়।'],
            user: 'nadia', home: '/home/nadia', state: { topics: { 'farm/house1/temp': '24.5', 'farm/house1/soil': '41', 'farm/house1/status': 'online', 'farm/house1/pump/state': 'off', 'farm/house2/temp': '33.8', 'farm/house2/soil': '16', 'farm/house2/status': 'online', 'farm/house2/pump/state': 'off', 'farm/house3/temp': '24.9', 'farm/house3/soil': '39', 'farm/house3/status': 'offline', 'farm/house3/pump/state': 'off' } },
            files: {
                'topics.txt': 'farm/HOUSE/temp         degrees C, from the sensor\nfarm/HOUSE/soil         soil moisture, percent\nfarm/HOUSE/status       online or offline\nfarm/HOUSE/pump/state   on or off, reported by the pump\nfarm/HOUSE/pump/set     send on or off here to control the pump\nHOUSE is house1, house2 or house3\n',
                'login.txt': 'Practice login for the broker (never keep a real one in a plain file)\nuser: grower\npassword: practice-55\n',
                '/etc/mosquitto/mosquitto.conf': 'listener 1883\nallow_anonymous true\npassword_file /etc/mosquitto/passwd\n'
            },
            commands: (() => {
                const parse = a => { const o = {}; for (let i = 0; i < a.length; i++) if (/^-[tmuP]$/.test(a[i])) o[a[i][1]] = a[++i] ?? ''; return o; };
                const allowed = (o, c) => !/^\s*allow_anonymous\s+false\s*$/m.test(c.read('/etc/mosquitto/mosquitto.conf') || '') && !o.u || (o.u === 'grower' && o.P === 'practice-55');
                const no = 'Connection error: Connection Refused: not authorised.';
                const match = (want, topic) => { const w = want.split('/'), t = topic.split('/'); for (let i = 0; i < w.length; i++) { if (w[i] === '#') return true; if (t[i] === undefined || (w[i] !== '+' && w[i] !== t[i])) return false; } return w.length === t.length; };
                return {
                    mosquitto_sub: (a, c) => { const o = parse(a); if (!o.t) return 'Use: mosquitto_sub -t TOPIC   (add -u USER -P PASSWORD to log in)'; if (!allowed(o, c)) return no; const hit = Object.entries(c.state.topics).filter(([t]) => match(o.t, t)); return hit.length ? hit.map(([t, m]) => t + ' ' + m).join('\n') : '(no messages on this topic)'; },
                    mosquitto_pub: (a, c) => { const o = parse(a); if (!o.t || o.m === undefined) return 'Use: mosquitto_pub -t TOPIC -m MESSAGE   (add -u USER -P PASSWORD to log in)'; if (/[+#]/.test(o.t)) return 'Error: wildcards + and # are not allowed when publishing.'; if (!allowed(o, c)) return no; const m = o.t.match(/^(farm\/house[123]\/pump)\/set$/); if (m) { if (!/^(on|off)$/.test(o.m)) return 'Sent. The pump ignored it: only on or off is understood.'; c.state.topics[m[1] + '/state'] = o.m; return `Sent. ${m[1]}/state is now ${o.m}`; } return 'Sent. (Nothing in this lab listens to that topic.)'; }
                };
            })(),
            tasks: [
                { text: ['Read the temperature of house1', 'house1-এর তাপমাত্রা পড়ুন'], hint: ['mosquitto_sub -t farm/house1/temp', 'mosquitto_sub -t farm/house1/temp'], check: c => /^mosquitto_sub/.test(c.cmd) && c.out === 'farm/house1/temp 24.5' },
                { text: ['With one command, show the temperature of all houses and nothing else', 'এক command-এ সব ঘরের তাপমাত্রা দেখান, অন্য কিছু যেন না আসে'], hint: ['Put + where the house name goes.', 'ঘরের নামের জায়গায় + দিন।'], check: c => /^mosquitto_sub/.test(c.cmd) && !c.cmd.includes('|') && c.out.split('\n').length === 3 && c.out.split('\n').every(l => /\/temp /.test(l)) },
                { text: ['One house has stopped reporting, so its numbers are old. Submit its name', 'একটি ঘর থেকে আর খবর আসছে না, তার সংখ্যাগুলো পুরোনো। কোন ঘর, submit করুন'], hint: ['Look at the status of every house. Then: submit house…', 'সব ঘরের status দেখুন। তারপর লিখুন: submit house…'], check: c => c.answer === 'house3' },
                { text: ['Turn on the pump in the hot, dry house', 'যে ঘরটি গরম আর শুকনো, তার pump চালু করুন'], hint: ['topics.txt says where to send “on”. Use mosquitto_pub with -t and -m.', '“on” কোথায় পাঠাতে হবে topics.txt-এ লেখা আছে। mosquitto_pub-এর সঙ্গে -t আর -m দিন।'], check: c => c.state.topics['farm/house2/pump/state'] === 'on' && c.state.topics['farm/house1/pump/state'] === 'off' },
                { text: ['You were never asked for a password. Turn anonymous access off, then try again without a login and get refused', 'আপনার কাছে কেউ password চায়নি। Anonymous access বন্ধ করুন, তারপর login ছাড়া আবার চেষ্টা করে দেখুন ঢুকতে দেয় না'], hint: ['The setting is in /etc/mosquitto/mosquitto.conf. Add a line to replace it: echo "allow_anonymous false" > /etc/mosquitto/mosquitto.conf', 'Setting-টি আছে /etc/mosquitto/mosquitto.conf-এ। বদলাতে লিখুন: echo "allow_anonymous false" > /etc/mosquitto/mosquitto.conf'], check: c => /^mosquitto_(sub|pub)/.test(c.cmd) && !/ -u /.test(c.cmd) && /Refused/.test(c.out) },
                { text: ['Log in properly and check that the pump is on', 'এবার ঠিকমতো login করুন, আর দেখুন pump চালু আছে'], hint: ['Read login.txt, then add -u USER -P PASSWORD to your command.', 'login.txt পড়ুন, তারপর command-এ -u USER -P PASSWORD যোগ করুন।'], check: c => / -u grower/.test(c.cmd) && /farm\/house2\/pump\/state on/.test(c.out) }],
            solution: ['cat topics.txt', 'mosquitto_sub -t farm/house1/temp', 'mosquitto_sub -t farm/+/temp', 'mosquitto_sub -t farm/+/status', 'submit house3', 'mosquitto_pub -t farm/house2/pump/set -m on', 'echo "allow_anonymous false" > /etc/mosquitto/mosquitto.conf', 'mosquitto_sub -t farm/+/temp', 'cat login.txt', 'mosquitto_sub -t farm/house2/pump/state -u grower -P practice-55'],
            after: ['On a real broker you would also restart it after the change, keep the password file line, turn on TLS so the password is not readable on the network, and let each device use only its own topics.', 'আসল broker-এ setting বদলালে restart দিতে হয়, আর password file-এর লাইনটিও রাখতে হয়। TLS চালু করুন, যাতে network থেকে কেউ password পড়তে না পারেন। আর প্রতিটি device-কে শুধু তার নিজের topic-এর অধিকার দিন।'] },
        { id: 'pid-arm', type: 'studio', minutes: 12, title: ['Tune a robot arm', 'Robot-এর হাতের মান ঠিক করুন'],
            goal: ['A simulated robot arm must lift a box to a mark and stay there. The box pulls it down. Choose P, I and D so the arm is quick, does not swing far past the mark, and ends exactly on it.', 'Simulator-এর একটি robot-এর হাত একটি বাক্স তুলে দাগ পর্যন্ত নেবে, আর সেখানেই থামবে। বাক্সের ভার তাকে নিচে টানে। P, I আর D এমনভাবে ঠিক করুন, যাতে হাত তাড়াতাড়ি ওঠে, দাগ ছাড়িয়ে বেশি দূর না যায়, আর ঠিক দাগেই থামে।'],
            learn: ['Motor power = P × error + I × sum of past errors − D × speed. Start with P. Add D to calm the swing. Add a little I to close the last gap.', 'Motor-এর শক্তি = P × এখন যতটা বাকি + I × আগের সব বাকির যোগফল − D × গতি। P দিয়ে শুরু করুন। দুললে D দিন। শেষ ফাঁকটুকু মেটাতে অল্প I দিন।'],
            controls: [
                { id: 'p', label: ['P: push', 'P: ঠেলে দেওয়া'], type: 'range', min: 0, max: 12, step: 0.5, value: 1.5 },
                { id: 'i', label: ['I: close the gap', 'I: ফাঁক মেটানো'], type: 'range', min: 0, max: 10, step: 0.5, value: 0 },
                { id: 'd', label: ['D: brake', 'D: brake'], type: 'range', min: 0, max: 3, step: 0.1, value: 0 }],
            view(v, pick) {
                let x = 0, s = 0, sum = 0; const path = [0];
                for (let k = 0; k < 600; k++) { const e = 1 - x, u = v.p * e + v.i * sum - v.d * s, m = Math.max(-6, Math.min(6, u)); if (m === u) sum += e * 0.01; s += (4 * m - 2 * s - 2) * 0.01; x += s * 0.01; path.push(x); }
                const reach = path.findIndex(y => y >= 0.9) / 100, over = Math.max(0, Math.max(...path) - 1) * 100, gap = Math.max(...path.slice(500).map(y => Math.abs(1 - y))) * 100, X = k => 34 + k / 600 * 446, Y = y => 190 - Math.max(-0.25, Math.min(1.65, y)) * 100;
                const n = (z, d = 1) => pick([z.toLocaleString('en-US', { maximumFractionDigits: d }), z.toLocaleString('bn-BD', { maximumFractionDigits: d })]), row = (y, ok, text) => `<text x="6" y="${y}" font-size="15" font-weight="700">${ok ? '✓' : '✗'} ${text}</text>`;
                return `<svg viewBox="0 0 490 322" width="100%" role="img" aria-label="${pick(['Height of the arm over 6 seconds', '৬ সেকেন্ডে হাত কত উঁচুতে'])}" font-family="inherit" font-size="13" fill="var(--ink)">
<rect x="34" y="25" width="446" height="190" fill="var(--surface)" stroke="var(--line)"/><rect x="34" y="${Y(1.02)}" width="446" height="4" fill="var(--ink)" opacity="0.18"/><path d="M34 ${Y(1)}H480" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="6 5"/><path d="M34 ${Y(0)}H480" stroke="var(--line)" stroke-width="1.5"/><path d="M${X(100).toFixed(1)} 25V215" stroke="var(--line)" stroke-width="1.5"/>
<path d="${path.filter((_, k) => k % 4 === 0).map((y, k) => `${k ? 'L' : 'M'}${X(k * 4).toFixed(1)} ${Y(y).toFixed(1)}`).join('')}" fill="none" stroke="var(--accent)" stroke-width="4" stroke-linejoin="round"/>
<text x="6" y="17">${pick(['Height of the arm (dashed line = the mark)', 'হাত কত উঁচুতে (কাটা দাগ = লক্ষ্য)'])}</text><text x="14" y="${Y(1) + 5}">1</text><text x="14" y="${Y(0) + 5}">0</text><text x="${X(100).toFixed(1)}" y="231" text-anchor="middle">${pick(['1 s', '১ সে.'])}</text><text x="480" y="231" text-anchor="end">${pick(['6 s', '৬ সে.'])}</text>
${row(258, reach > 0 && reach <= 1, reach > 0 ? `${pick(['Reaches 90% after', '৯০%-এ পৌঁছায়'])} ${n(reach, 2)} ${pick(['seconds', 'সেকেন্ডে'])}` : pick(['Never reaches 90%', '৯০%-এ পৌঁছাতেই পারে না']))}${row(282, over <= 10, `${pick(['Goes past the mark by', 'দাগ ছাড়িয়ে যায়'])} ${n(over)}%`)}${row(306, gap <= 2, `${pick(['Gap in the last second:', 'শেষ সেকেন্ডে যত বাকি:'])} ${n(gap)}%`)}</svg>
<p style="font-size:13px;color:var(--ink-soft)">${pick(['A real step-by-step simulation (100 steps a second) of a simplified arm: mass, friction, a constant load and a motor with a power limit.', 'সহজ একটি হাতের সত্যিকারের হিসাব, সেকেন্ডে ১০০ ধাপে করা: হাতের ভর, ঘষা, বাক্সের ভার, আর এমন motor যার শক্তির একটি সীমা আছে।'])}</p>`;
            },
            tasks: (() => {
                const run = v => { let x = 0, s = 0, sum = 0; const path = [0]; for (let k = 0; k < 600; k++) { const e = 1 - x, u = v.p * e + v.i * sum - v.d * s, m = Math.max(-6, Math.min(6, u)); if (m === u) sum += e * 0.01; s += (4 * m - 2 * s - 2) * 0.01; x += s * 0.01; path.push(x); } return path; };
                return [
                    { text: ['Reach 90% of the height within 1 second', '১ সেকেন্ডের মধ্যে ৯০% উঁচুতে পৌঁছান'], hint: ['Raise P and watch the curve climb faster.', 'P বাড়ান, আর দেখুন রেখাটি তাড়াতাড়ি উঠছে।'], check: v => { const t = run(v).findIndex(y => y >= 0.9); return t > 0 && t <= 100; } },
                    { text: ['Go past the mark by 10% at most, while still being that quick', 'একই গতি রাখুন, কিন্তু দাগ ছাড়িয়ে যেন ১০%-এর বেশি না যায়'], hint: ['More P brings more swing. D is the brake; try a value near 1.', 'P বাড়লে দোলাও বাড়ে। D হলো brake, ১-এর কাছাকাছি দিয়ে দেখুন।'], check: v => { const p = run(v), t = p.findIndex(y => y >= 0.9); return t > 0 && t <= 100 && Math.max(...p) <= 1.1; } },
                    { text: ['End within 2% of the mark, although the box pulls down', 'বাক্স নিচে টানলেও শেষে যেন দাগের ২%-এর মধ্যে থামে'], hint: ['With P and D alone a small gap always stays. Set I to 0 once and look, then add a little.', 'শুধু P আর D দিলে ছোট একটি ফাঁক থেকেই যায়। একবার I শূন্য করে দেখুন, তারপর অল্প একটু দিন।'], check: v => Math.max(...run(v).slice(500).map(y => Math.abs(1 - y))) <= 0.02 }];
            })(),
            solution: { p: 8, i: 4, d: 1.5 },
            after: ['Now push I to 10 with D at 0, and see the arm swing. On a real arm, start with low power, keep a hand on the stop button and change one number at a time.', 'এবার D শূন্য রেখে I ১০ করুন, আর দেখুন হাত কেমন দোলে। আসল হাতে কম শক্তি দিয়ে শুরু করুন, stop button-এ হাত রাখুন, আর একবারে একটিই সংখ্যা বদলান।'] },
        { id: 'robot-route', type: 'code', minutes: 20, title: ['Find a way through a warehouse', 'গুদামের ভেতর পথ খুঁজুন'],
            goal: ['A made-up warehouse robot sees its floor as a grid. A dot is free floor and # is a shelf. It can move up, down, left or right. Tell it how many steps the shortest way takes.', 'একটি কাল্পনিক গুদামের robot মেঝেটিকে ছোট ছোট ঘরে ভাগ করে দেখে। Dot মানে ফাঁকা মেঝে, # মানে তাক। সে ওপরে, নিচে, বাঁয়ে বা ডানে যেতে পারে। সবচেয়ে ছোট পথে কত ধাপ লাগবে, তাকে বলে দিন।'],
            learn: ['Breadth-first search: from the start, visit every square one step away, then two steps away, and so on. The first time you touch the goal, you have the shortest way. A queue keeps the order, and a set of visited squares stops you from going round in circles.', 'Breadth-first search এভাবে করে: শুরু থেকে আগে এক ধাপ দূরের সব ঘর, তারপর দুই ধাপ দূরের সব, এভাবে এগোয়। প্রথমবার যখন লক্ষ্যে পৌঁছায়, সেটিই সবচেয়ে ছোট পথ। Queue ক্রম ঠিক রাখে। আর কোন ঘর দেখা হয়েছে লিখে রাখলে একই জায়গায় ঘুরতে হয় না।'],
            fn: 'steps',
            starter: `// grid: rows of text, for example ["..#", ".#.", "..."]
// start and goal: [row, column]. Return the fewest steps, or -1 if there is no way.
function steps(grid, start, goal) {
  // This guess ignores the shelves. The robot would drive into them!
  return Math.abs(start[0] - goal[0]) + Math.abs(start[1] - goal[1]);
}`,
            solution: `function steps(grid, start, goal) {
  const queue = [[start[0], start[1], 0]], seen = new Set([start.join()]);
  while (queue.length) {
    const [r, c, n] = queue.shift();
    if (r === goal[0] && c === goal[1]) return n;
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const y = r + dr, x = c + dc, key = y + ',' + x;
      if (grid[y] === undefined || grid[y][x] !== '.' || seen.has(key)) continue;
      seen.add(key);
      queue.push([y, x, n + 1]);
    }
  }
  return -1;
}`,
            tests: [
                { label: ['Empty floor', 'ফাঁকা মেঝে'], args: [['...', '...', '...'], [0, 0], [2, 2]], want: 4 },
                { label: ['Around a shelf', 'তাক ঘুরে যেতে হয়'], args: [['.....', '.###.', '.....'], [0, 2], [2, 2]], want: 6 },
                { label: ['Already there', 'আগে থেকেই সেখানে আছে'], args: [['..', '..'], [1, 1], [1, 1]], want: 0 },
                { label: ['A larger warehouse', 'বড় একটি গুদাম'], args: [['.#......', '.#.####.', '.#.#..#.', '...#.##.', '.###....', '........'], [0, 0], [2, 4]], want: 12 },
                { label: ['A box falls and blocks the short way', 'একটি বাক্স পড়ে ছোট পথটি বন্ধ'], args: [['.....', '.###.', '..#..'], [0, 2], [2, 1]], want: 5 },
                { label: ['No way through', 'কোনো পথই নেই'], args: [['..#.', '..#.', '..#.'], [0, 0], [0, 3]], want: -1 }],
            after: ['The answer −1 matters: a safe robot stops and calls for help when no way exists. Real planners also keep a distance from shelves, because a robot is wider than a point, and plan again whenever the sensors see something new.', '−1 উত্তরটিও দরকারি: পথ না থাকলে নিরাপদ robot থেমে যায় আর সাহায্য চায়। আসল robot তাক থেকে একটু দূরেও থাকে, কারণ সে তো একটি বিন্দু নয়, চওড়া। আর sensor নতুন কিছু দেখলে পথ আবার হিসাব করে।'] },
        { id: 'ring-buffer', type: 'code', minutes: 35, title: ['A buffer between the interrupt and the loop', 'Interrupt আর loop-এর মাঝে একটি buffer'],
 goal: ['Bytes from a GPS module arrive in an interrupt while the main loop is busy. Store them in a fixed array, never grow it, and count what is lost.', 'Main loop অন্য কাজে ব্যস্ত, আর এদিকে GPS module থেকে interrupt দিয়ে byte আসছে। মাপ ঠিক করা একটি array-তে সেগুলো রাখুন। Array বড় করা যাবে না, আর যা হারায় তা গুনুন।'],
 learn: ['A ring buffer has a head where new bytes go and a tail where old ones leave. Both move round with % size. If head equals tail it is empty, so one place always stays free to tell full from empty.', 'Ring buffer-এ নতুন byte ঢোকে head-এ, আর পুরোনোটি বের হয় tail থেকে। দুটিই % size দিয়ে ঘুরে শুরুতে ফেরে। head আর tail সমান মানে ফাঁকা। তাই ভরা আর ফাঁকা আলাদা করতে একটি ঘর সব সময় খালি রাখতে হয়।'],
 after: ['The interrupt only writes head and the loop only writes tail, so with one writer and one reader no lock is needed. In C both must be volatile. Counting lost bytes tells you when the buffer is too small.', 'head বদলায় শুধু interrupt, আর tail বদলায় শুধু loop। তাই একজন লেখে আর একজন পড়ে এমন হলে lock লাগে না। C-তে দুটিকেই volatile লিখতে হয়। কত byte হারাল গুনলে বোঝা যায় buffer ছোট হয়ে গেছে কি না।'],
 fn: 'ring', starter: `// ops: numbers are bytes that arrive; 'r' means the main loop reads one byte
// size: places in the array (it can hold size - 1 bytes)
// A byte that arrives when the buffer is full is lost.
// Return { read: [bytes, or null when empty], lost, head, tail, memory: the final array, 0 at start }
function ring(ops, size) {
  const memory = Array(size).fill(0);
  let head = 0, tail = 0, lost = 0;
  const read = [];
  return { read, lost, head, tail, memory };
}`,
 solution: `function ring(ops, size) {
  const memory = Array(size).fill(0);
  let head = 0, tail = 0, lost = 0;
  const read = [];
  for (const op of ops) {
    if (op === 'r') {
      if (head === tail) { read.push(null); continue; }
      read.push(memory[tail]);
      tail = (tail + 1) % size;
    } else {
      const next = (head + 1) % size;
      if (next === tail) { lost += 1; continue; }
      memory[head] = op;
      head = next;
    }
  }
  return { read, lost, head, tail, memory };
}`,
 tests: [
 { args: [[71, 80, 'r', 'r'], 4], want: { read: [71, 80], lost: 0, head: 2, tail: 2, memory: [71, 80, 0, 0] }, label: ['In and out in the same order', 'যেটি আগে ঢোকে সেটিই আগে বের হয়'] },
 { args: [['r', 5, 'r', 'r'], 4], want: { read: [null, 5, null], lost: 0, head: 1, tail: 1, memory: [5, 0, 0, 0] }, label: ['Reading an empty buffer', 'ফাঁকা buffer থেকে পড়া'] },
 { args: [[1, 2, 3, 4, 5], 4], want: { read: [], lost: 2, head: 3, tail: 0, memory: [1, 2, 3, 0] }, label: ['Four places hold three bytes; two are lost', 'চার ঘরে ধরে তিনটি byte, দুটি হারিয়ে যায়'] },
 { args: [[1, 2, 3, 'r', 'r', 4, 5, 'r', 'r', 'r'], 4], want: { read: [1, 2, 3, 4, 5], lost: 0, head: 1, tail: 1, memory: [5, 2, 3, 4] }, label: ['Going round the corner', 'ঘুরে আবার শুরুতে আসা'] }] },
        { id: 'tilt-fusion', type: 'code', minutes: 45, title: ['Two bad sensors make one good angle', 'দুটি দুর্বল sensor মিলিয়ে একটি ভালো কোণ'],
 goal: ['A practice drone must know its tilt. The gyroscope is smooth but slowly drifts away. The accelerometer is right on average but shakes. Combine them.', 'অনুশীলনের একটি drone-কে জানতে হবে সে কতটা কাত। Gyroscope-এর মান মসৃণ, কিন্তু ধীরে ধীরে সরে যায়। Accelerometer-এর মান গড়ে ঠিক, কিন্তু কাঁপে। দুটি মিলিয়ে নিন।'],
 learn: ['Complementary filter: angle = a × (angle + gyro × dt) + (1 − a) × accAngle. With a near 1 you trust the gyro for quick moves and let the accelerometer pull the drift back slowly. Skip the accelerometer when its total force is far from 1 g.', 'Complementary filter: angle = a × (angle + gyro × dt) + (1 − a) × accAngle। a যখন 1-এর কাছে, দ্রুত নড়াচড়ায় gyro-কে বিশ্বাস করা হয়, আর accelerometer ধীরে ধীরে সরে যাওয়াটুকু ঠিক করে। মোট বল 1 g থেকে অনেক আলাদা হলে accelerometer-এর মান নেবেন না।'],
 after: ['Kalman filters do the same job and choose the trust by themselves. Many small flying toys work well with these few lines.', 'Kalman filter-ও একই কাজ করে, তবে কোনটিকে কতটা বিশ্বাস করবে তা নিজেই ঠিক করে। উড়তে পারে এমন অনেক ছোট খেলনা এই কয়েক লাইনেই ভালো চলে।'],
 fn: 'tilt', starter: `// samples: [{ gyro: degrees per second, ax, az: force in g }]
// accAngle = atan2(ax, az) in degrees. total force = sqrt(ax*ax + az*az)
// Use the accelerometer only when the total force is from 0.8 to 1.2 g.
// The first angle is the accelerometer angle of the first sample (always trusted).
// Return the angle after every sample, rounded to 2 decimals. Keep full precision inside.
function tilt(samples, dt, a) {
  return samples.map(s => 0);
}`,
 solution: `function tilt(samples, dt, a) {
  let angle = null;
  return samples.map(({ gyro, ax, az }) => {
    const acc = Math.atan2(ax, az) * 180 / Math.PI, force = Math.hypot(ax, az);
    if (angle === null) angle = acc;
    else {
      const turned = angle + gyro * dt;
      angle = force >= 0.8 && force <= 1.2 ? a * turned + (1 - a) * acc : turned;
    }
    return Math.round(angle * 100) / 100;
  });
}`,
 tests: [
 { args: [[{ gyro: 0, ax: 0, az: 1 }, { gyro: 100, ax: 0, az: 1 }], 0.1, 1], want: [0, 10], label: ['Gyro only: 100 degrees a second for 0.1 seconds', 'শুধু gyro: ০.১ সেকেন্ড ধরে, সেকেন্ডে ১০০ ডিগ্রি'] },
 { args: [[{ gyro: 0, ax: 1, az: 0 }, { gyro: 50, ax: 0, az: 1 }], 0.1, 0], want: [90, 0], label: ['Accelerometer only', 'শুধু accelerometer'] },
 { args: [[{ gyro: 0, ax: 0, az: 1 }, { gyro: 100, ax: 0, az: 1 }, { gyro: 0, ax: 0, az: 1 }, { gyro: 0, ax: 0, az: 1 }], 0.1, 0.9], want: [0, 9, 8.1, 7.29], label: ['The drift is pulled back a little each time', 'প্রতিবার একটু একটু করে ঠিক মানে ফেরে'] },
 { args: [[{ gyro: 0, ax: 0, az: 1 }, { gyro: 20, ax: 3, az: 1 }, { gyro: 20, ax: 0, az: 0.2 }], 0.5, 0.5], want: [0, 10, 20], label: ['A hard push and a fall: do not trust the accelerometer', 'জোরে ধাক্কা বা পড়ে যাওয়ার সময় accelerometer-কে বিশ্বাস করবেন না'] }] }
    ]
});
