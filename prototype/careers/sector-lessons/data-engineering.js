// Lessons of the data-engineering sector. Format: careers/sector-lessons.js.
SectorLessons.add('data-engineering', {
    'sql-and-profiling': [
        { id: 'profiling', title: ['Meet the data before you trust it', 'বিশ্বাসের আগে ডেটাকে চিনুন'], min: 20,
            idea: [['A new table is a stranger. Ask it five questions: how many rows, which columns have gaps, is the key really unique, what are the smallest and largest values, how many rows per day? Ten minutes now save a wrong report later.', 'নতুন একটি টেবিল হাতে পেলে তাকে অচেনা মানুষের মতো ভাবুন, আগে আলাপ করে নিন। পাঁচটি প্রশ্ন করুন: কয়টি সারি, কোন কোন কলামে খালি ঘর আছে, key কি সত্যিই একবার করে এসেছে, সবচেয়ে ছোট আর বড় মান কত, আর দিনে কয়টি সারি আসে? এখন দশ মিনিট দিলে পরে ভুল রিপোর্ট দিয়ে বিপদে পড়তে হবে না।'],
                ['Write the answers down, because next month they are your comparison. If there were always 40,000 rows a day and today there are 900, something is broken before you, not in your code. And ask the people who fill in the data: they know why 9999 stands there.', 'উত্তরগুলো লিখে রাখুন, আগামী মাসে এগুলোর সঙ্গেই মেলাবেন। রোজ যেখানে ৪০,০০০ সারি আসত, সেখানে আজ যদি আসে ৯০০, তাহলে সমস্যা আপনার কোডে নয়, তার আগেই কোথাও কিছু ভেঙেছে। আর যাঁরা তথ্যগুলো লেখেন তাঁদের সঙ্গেও কথা বলুন। ওই ঘরে 9999 কেন লেখা, তা তাঁরাই জানেন।']],
            example: { code: `SELECT count(*)                                  AS rows,
       count(DISTINCT trip_id)                   AS trips,
       count(*) FILTER (WHERE fare IS NULL)      AS no_fare,
       min(fare), max(fare), min(started_at), max(started_at)
FROM raw_trips;

rows   trips  no_fare  min    max    min date     max date
41200  41050      320  -50   99999   1970-01-01   2031-05-02`, note: ['Five warnings in one line: doubles, gaps, a negative fare, 99999 and two impossible dates.', 'একটি লাইনেই পাঁচটি সতর্কতা পাওয়া গেল: একই জিনিস দুবার, খালি ঘর, ঋণাত্মক ভাড়া, 99999, আর দুটি অসম্ভব তারিখ।'] },
            mistakes: [['Beginning with the pipeline before looking at a single row.', 'একটি সারিও না দেখে পাইপলাইন শুরু করা।'], ['Correcting strange values silently.', 'অদ্ভুত মান চুপচাপ ঠিক করে দেওয়া।']],
            task: ['Profile a public table with these five questions. Write three questions for the people who made it.', 'সবার জন্য খোলা একটি টেবিল নিয়ে এই পাঁচটি প্রশ্নের উত্তর বের করুন। তারপর যাঁরা টেবিলটি বানিয়েছেন, তাঁদের জন্য তিনটি প্রশ্ন লিখুন।'], link: 'tlc',
            quiz: [{ q: ['41,200 rows, 41,050 different ids. What does it mean?', 'সারি ৪১,২০০টি, কিন্তু আলাদা id ৪১,০৫০টি। এর মানে কী?'], right: ['Some ids appear more than once', 'কিছু id একাধিকবার আছে'], wrong: [['150 rows are lost', '১৫০ সারি হারিয়েছে'], ['All is fine', 'সব ঠিক']], why: ['The id is not a safe key yet.', 'Id এখনো নিরাপদ key নয়।'] },
                { q: ['Date 1970-01-01 usually means', '1970-01-01 তারিখ মানে সাধারণত'], right: ['an empty time turned into 0', 'ফাঁকা সময় ০ হয়ে গেছে'], wrong: [['a very old trip', 'খুব পুরোনো trip'], ['a holiday', 'ছুটির দিন']], why: ['Computers count time from there.', 'কম্পিউটার সময় গোনে সেখান থেকে।'] }] },
        { id: 'sql-for-engineers', title: ['SQL patterns of a data engineer', 'Data engineer-এর SQL ছাঁচ'], min: 30,
            idea: [['Three patterns come back every week. Keep the newest version of each key: ROW_NUMBER and take 1. Find what changed since the time before: LAG. Compare two tables: a FULL JOIN that shows what is missing on each side.', 'তিনটি ছাঁচ প্রায় প্রতি সপ্তাহেই কাজে লাগে। প্রতিটি key-র সবচেয়ে নতুন সারিটি রাখতে ROW_NUMBER দিয়ে নম্বর দিন, আর ১ নম্বরটি নিন। আগেরবারের পর কী বদলেছে জানতে LAG ব্যবহার করুন। আর দুটি টেবিল মেলাতে FULL JOIN, সেটি দেখিয়ে দেয় কোন দিকে কী নেই।'],
                ['Write long queries as steps with WITH. Each step has a name and can be looked at alone. Always give a full order: if two rows have the same time, add the id, otherwise the result changes from run to run.', 'লম্বা query-কে WITH দিয়ে ধাপে ধাপে লিখুন। তাহলে প্রতিটি ধাপের একটি নাম থাকে, আর আলাদা করে দেখা যায়। সাজানোর নিয়মটাও সব সময় পুরো করে দিন। দুটি সারির সময় একই হলে id দিয়েও সাজান, না হলে একেকবার চালালে একেক রকম ফল আসবে।']],
            example: { code: `WITH numbered AS (
    SELECT *, ROW_NUMBER() OVER (
        PARTITION BY trip_id ORDER BY saved_at DESC, file_line DESC) AS n
    FROM raw_trips
), newest AS (
    SELECT * FROM numbered WHERE n = 1
)
SELECT coalesce(a.trip_id, b.trip_id) AS trip_id,
       CASE WHEN b.trip_id IS NULL THEN 'only in ours'
            ELSE 'missing in ours' END AS problem
FROM newest a FULL JOIN partner b ON a.trip_id = b.trip_id
WHERE a.trip_id IS NULL OR b.trip_id IS NULL;`, note: ['An empty result means: both sides have the same trips.', 'ফল খালি মানে দুই পাশে একই trip আছে।'] },
            mistakes: [['SELECT DISTINCT as a cure for all doubles. It hides the reason.', 'কোনো কিছু দুবার এলেই SELECT DISTINCT বসিয়ে দেওয়া। এতে সমস্যাটি ঢাকা পড়ে, কারণটা জানা হয় না।'], ['ORDER BY only the day when there are many rows per day.', 'দিনে অনেকগুলো সারি থাকলেও ORDER BY-তে শুধু দিন দেওয়া।']],
            task: ['Make two tables with ten rows, change three things in one, and find all three with one query.', 'দশ সারির দুটি টেবিল বানান, আর একটিতে তিনটি জিনিস বদলে দিন। তারপর একটিমাত্র query দিয়ে তিনটি বদলই খুঁজে বের করুন।'], link: 'pgagg',
            quiz: [{ q: ['How do you keep only the newest row per key?', 'প্রতিটি key-র সবচেয়ে নতুন সারিটি রাখবেন কীভাবে?'], right: ['ROW_NUMBER by time, take 1', 'সময় ধরে ROW_NUMBER, ১ নেওয়া'], wrong: ['SELECT DISTINCT', 'LIMIT 1'], why: ['LIMIT 1 gives one row in all, not per key.', 'LIMIT 1 সব মিলিয়ে একটি সারি দেয়, প্রতিটি key-র জন্য একটি নয়।'] },
                { q: ['Which join shows gaps on both sides?', 'কোন join দুই পাশের ফাঁক দেখায়?'], right: 'FULL JOIN', wrong: ['INNER JOIN', 'CROSS JOIN'], why: ['It keeps rows without a partner from both.', 'দুই পাশেরই জোড়াহীন সারি রাখে।'] }] },
        { id: 'python-for-data', title: ['Python that fails loudly', 'জোরে জানিয়ে থামে এমন Python'], min: 25,
            idea: [['Your scripts fetch from an API, turn text into types and write a file. The most important quality: when something is wrong, they stop with a clear message. A script that ends with "ok" and wrote nothing is worse than one that crashes.', 'আপনার স্ক্রিপ্ট API থেকে ডেটা আনে, লেখাকে ঠিক ধরনে বদলায়, আর একটি ফাইল লেখে। এর সবচেয়ে বড় গুণ হলো, কিছু ভুল হলে সে পরিষ্কার একটি মেসেজ দিয়ে থেমে যায়। যে স্ক্রিপ্ট মাঝপথে ভেঙে পড়ে, তার চেয়েও খারাপ সেটি, যেটি “ok” লিখে শেষ করে অথচ কিছুই লেখেনি।'],
                ['With an API: always a timeout, follow the pages until the end, wait when 429 comes, and save the raw answer before you change it. Read large files piece by piece. Settings and passwords come from environment variables.', 'API নিয়ে কাজ করলে সব সময় timeout দিন, শেষ পাতা পর্যন্ত যান, 429 এলে অপেক্ষা করুন, আর উত্তরে কোনো কিছু বদলানোর আগে যেমন এসেছে তেমনটাই জমা রাখুন। বড় ফাইল একবারে না পড়ে অংশ অংশ করে পড়ুন। সেটিং আর পাসওয়ার্ড রাখুন environment variable-এ, কোডের ভেতরে নয়।']],
            example: { code: `def fetch_all(url):
    page, rows = 1, []
    while True:
        r = requests.get(url, params={"page": page}, timeout=20)
        r.raise_for_status()                    # 4xx and 5xx stop here
        data = r.json()["items"]
        if not data:
            return rows
        rows += data
        page += 1

rows = fetch_all(os.environ["TRIPS_URL"])
if len(rows) < 1000:
    raise RuntimeError(f"only {len(rows)} rows, expected about 40000")`, note: ['The last check would have found the day with 900 rows.', 'শেষের যাচাইটি থাকলে সেই ৯০০ সারির দিনটি ধরা পড়ে যেত।'] },
            mistakes: [['except: pass.', 'except: pass লেখা।'], ['Reading only the first page and not noticing it.', 'শুধু প্রথম পাতাটি পড়া, আর সেটা টেরও না পাওয়া।']],
            task: ['Write a script for a public API that saves the raw answer and a clean CSV. Switch the internet off in the middle.', 'সবার জন্য খোলা একটি API থেকে ডেটা আনার স্ক্রিপ্ট লিখুন, যা মূল উত্তর আর পরিষ্কার CSV দুটোই রাখে। তারপর মাঝপথে ইন্টারনেট বন্ধ করে দেখুন কী হয়।'], link: 'dezc',
            quiz: [{ q: ['What does raise_for_status() do with a 500?', '500 এলে raise_for_status() কী করে?'], right: ['It stops with an error', 'এরর দিয়ে থামে'], wrong: [['It tries again', 'আবার চেষ্টা করে'], ['Nothing', 'কিছু না']], why: ['So no error page is saved as data.', 'তাই এরর পাতা ডেটা হিসেবে জমা হয় না।'] },
                { q: ['Which script is most dangerous?', 'কোন স্ক্রিপ্ট সবচেয়ে বিপজ্জনক?'], right: ['Says ok and wrote nothing', '“ok” বলে, কিছুই লেখেনি'], wrong: [['Crashes with a message', 'বার্তা দিয়ে ক্র্যাশ করে'], ['Runs for two minutes', 'দুই মিনিট চলে']], why: ['Nobody looks for the mistake.', 'কেউ ভুল খুঁজতে যায় না।'] }] },
        { id: 'docker-git-linux', title: ['Linux, Git and Docker for pipelines', 'পাইপলাইনের Linux, Git ও Docker'], min: 25,
            idea: [['Pipelines run on servers, at night, without you. So you should move safely in a Linux shell: look at a log, find a process, check the disk. Git keeps every version of code and SQL. Docker packs the program with its libraries, so it runs there as it does here.', 'পাইপলাইন চলে সার্ভারে, রাতে, আপনি যখন ঘুমিয়ে। তাই Linux shell-এ সহজে কাজ করতে জানা চাই: লগ দেখা, কোন প্রোগ্রাম চলছে খুঁজে বের করা, ডিস্কে জায়গা আছে কি না দেখা। কোড আর SQL-এর সব ভার্সন রাখে Git। আর Docker প্রোগ্রামটিকে তার সব library-সহ একসঙ্গে মুড়ে দেয়, তাই এখানে যেমন চলে, সার্ভারেও তেমনই চলে।'],
                ['Data does not belong in the image and not in Git, but in a volume or a store. With compose you start a database and your job together, and a newcomer needs one command. Many companies write the cloud parts down as code too, with Terraform.', 'ডেটা রাখবেন volume বা store-এ, image-এর ভেতরে বা Git-এ নয়। Compose দিয়ে ডেটাবেস আর আপনার কাজ একসঙ্গে চালু করা যায়, তাই দলে নতুন কেউ এলে একটি কমান্ডেই শুরু করতে পারেন। অনেক কোম্পানি ক্লাউডের অংশগুলোও Terraform দিয়ে কোড হিসেবে লিখে রাখে।']],
            example: { code: `services:
  db:
    image: postgres:17
    environment: { POSTGRES_PASSWORD: \${DB_PASSWORD} }
    volumes: ["dbdata:/var/lib/postgresql/data"]
    healthcheck: { test: ["CMD-SHELL", "pg_isready -U postgres"], interval: 5s }
  load:
    build: .
    depends_on: { db: { condition: service_healthy } }
volumes: { dbdata: {} }

df -h        tail -f load.log        ps aux | grep load`, note: ['Without the healthcheck, load starts before the database can answer.', 'healthcheck না থাকলে ডেটাবেস তৈরি হওয়ার আগেই ডেটা ঢোকানো শুরু হয়ে যায়।'] },
            mistakes: [['A 2 GB CSV in Git.', 'Git-এ ২ GB-র CSV।'], ['docker compose down -v. The -v deletes the data too.', 'docker compose down -v চালিয়ে দেওয়া। -v দিলে ডেটাও মুছে যায়।']],
            task: ['Write the compose file for a database and your script. Delete the containers and start again. Is the data still there?', 'ডেটাবেস আর আপনার স্ক্রিপ্টের জন্য একটি compose ফাইল লিখুন। Container মুছে আবার চালু করুন। ডেটা কি এখনো আছে?'], link: 'dockerpg',
            quiz: [{ q: ['Where does database data live with Docker?', 'Docker-এ ডেটাবেসের ডেটা কোথায় থাকে?'], right: ['In a volume', 'Volume-এ'], wrong: [['In the image', 'Image-এ'], ['In Git', 'Git-এ']], why: ['It stays when the container is replaced.', 'Container বদলালেও থাকে।'] },
                { q: ['Which command shows free disk space?', 'ডিস্কে কত জায়গা খালি আছে, কোন কমান্ড দেখায়?'], right: 'df -h', wrong: ['tail -f', 'git log'], why: ['A full disk stops many pipelines.', 'অনেক পাইপলাইন থেমে যায় শুধু ডিস্ক ভরে গেছে বলে।'] }] }
    ],
    loading: [
        { id: 'etl-elt', title: ['ETL, ELT and three layers', 'ETL, ELT ও তিনটি স্তর'], min: 20,
            idea: [['ETL cleans first and loads then. ELT loads raw and cleans inside the warehouse. Today ELT is common, because storage is cheap, and above all because you can start again from raw when a rule was wrong.', 'ETL-এ আগে পরিষ্কার করা হয়, তারপর ঢোকানো হয়। ELT-তে যেমন আছে তেমনই ঢুকিয়ে পরে warehouse-এর ভেতরে পরিষ্কার করা হয়। আজকাল ELT-ই বেশি চলে, কারণ জায়গার দাম কম। আরও বড় কারণ হলো, কোনো নিয়ম ভুল ছিল বুঝলে মূল ডেটা থেকে আবার শুরু করা যায়।'],
                ['Three layers keep order. Raw: as it came, nobody changes it, with time and source. Clean: right types, no doubles, one name for each thing. Mart: tables made for one use, such as the sales report. People read only from the last.', 'তিনটি স্তরে রাখলে সব গোছানো থাকে। Raw হলো যেমন এসেছে তেমন, সঙ্গে সময় আর উৎস লেখা, এতে কেউ হাত দেয় না। Clean-এ সব ঠিক ধরনে, কিছু দুবার নেই, আর একই জিনিসের একটিই নাম। Mart হলো নির্দিষ্ট একটি কাজের জন্য বানানো টেবিল, যেমন বিক্রির রিপোর্ট। মানুষ শুধু শেষ স্তরটি থেকেই পড়বেন।']],
            example: { code: `raw_trips      "700 tk" | " sylhet" | 05/01/2027 | file=a.csv | loaded_at
clean_trips    700      | Sylhet    | 2027-01-05 | trip_id unique
mart_daily     2027-01-05 | Sylhet | 212 trips | 148,400 taka

March: "tk" was once dollars!
-> correct the rule, build clean and mart again from raw`, note: ['Without raw the wrong numbers of three months could not be repaired.', 'Raw না থাকলে তিন মাসের ভুল সংখ্যা ঠিক করার কোনো উপায়ই থাকত না।'] },
            mistakes: [['Reports that read directly from raw.', 'সরাসরি raw থেকে পড়া রিপোর্ট।'], ['Keeping personal data in raw for ever.', 'Raw-তে মানুষের তথ্য চিরকাল রাখা।']],
            task: ['Draw the three layers for a school: marks, attendance, fees. Which table does the head teacher read?', 'একটি স্কুলের নম্বর, হাজিরা আর বেতনের ডেটা নিয়ে তিনটি স্তর আঁকুন। প্রধান শিক্ষক কোন টেবিলটি পড়বেন?'], link: 'dezc',
            quiz: [{ q: ['The greatest advantage of keeping raw?', 'Raw রাখার সবচেয়ে বড় লাভ?'], right: ['You can build everything again', 'সবকিছু আবার বানানো যায়'], wrong: [['It is prettier', 'দেখতে সুন্দর'], ['Reports are faster', 'রিপোর্ট দ্রুত']], why: ['Rules turn out to be wrong later.', 'নিয়ম যে ভুল, তা পরে ধরা পড়ে।'] },
                { q: ['Where does the sales report read?', 'বিক্রির রিপোর্ট কোথা থেকে পড়ে?'], right: 'Mart', wrong: ['Raw', ['From the CSV', 'CSV থেকে']], why: ['It was made for exactly that.', 'এটি ঠিক সে জন্যই বানানো।'] }] },
        { id: 'full-incremental', title: ['Copy all, or only what is new?', 'সব কপি, না শুধু নতুনটুকু?'], min: 25,
            idea: [['Full: replace the whole table each time. Simple, always right, good for small tables. Incremental: only rows changed since the last saved point, the watermark. Quick, but with traps: deleted rows are not seen, and late rows can slip through.', 'Full load মানে প্রতিবার পুরো টেবিলটাই নতুন করে আনা। এটি সহজ, সব সময় ঠিক, ছোট টেবিলের জন্য ভালো। Incremental load-এ শুধু শেষবারের পর যা বদলেছে তা-ই আনা হয়। কোথায় থেমেছিলেন সেই চিহ্নটির নাম watermark। এটি দ্রুত, কিন্তু ফাঁদ আছে: উৎসে কিছু মোছা হলে চোখে পড়ে না, আর দেরিতে আসা সারি বাদ পড়ে যেতে পারে।'],
                ['So go back a little each time, for example one hour before the last point, and let the upsert take care of the doubles. Save the new point only after the data is safely stored. For all changes, deletions too, there is CDC, which reads the log of the database.', 'তাই প্রতিবার একটু পেছন থেকে শুরু করুন, যেমন শেষ চিহ্নের এক ঘণ্টা আগে থেকে। কিছু সারি দুবার এলেও upsert সেটি সামলে নেবে। ডেটা ঠিকমতো জমা হওয়ার পরেই নতুন চিহ্নটি লিখুন, তার আগে নয়। মোছাসহ সব বদল ধরতে চাইলে আছে CDC, যা সরাসরি ডেটাবেসের লগ পড়ে।']],
            example: { code: `last point: 2027-01-05 02:00

SELECT * FROM trips
WHERE updated_at >= timestamp '2027-01-05 02:00' - interval '1 hour'
ORDER BY updated_at;

1  read      3,120 rows
2  upsert    3,120 rows   (118 already known)
3  only now  last point = max(updated_at) of these rows

Every Sunday: full copy, compare the counts`, note: ['If step 2 fails, the point stays and the next run repeats everything.', 'দ্বিতীয় ধাপ ব্যর্থ হলে চিহ্নটি আগের জায়গাতেই থাকে, তাই পরেরবার সবটা আবার আনা হয়।'] },
            mistakes: [['Saving the point before the data.', 'ডেটার আগেই জায়গা সেভ করা।'], ['Taking "now" as the new point instead of the newest row.', 'সবচেয়ে নতুন সারির সময় না নিয়ে “এখন”-কেই নতুন চিহ্ন ধরে নেওয়া।']],
            task: ['Write an incremental load with overlap. Then stop it between step 1 and 3 and start again.', 'একটু পেছন থেকে শুরু করে এমন একটি incremental load লিখুন। তারপর ১ আর ৩ নম্বর ধাপের মাঝখানে থামিয়ে আবার চালান।'], link: 'pgupd',
            quiz: [{ q: ['A row is deleted in the source. The incremental load by updated_at', 'উৎসে একটি সারি মুছে ফেলা হলো। updated_at দেখে চলা incremental load কী করবে?'], right: ['does not notice it', 'তা টের পায় না'], wrong: [['deletes it too', 'সেটিও মোছে'], ['stops', 'থেমে যায়']], why: ['A row that is gone cannot be read.', 'যে সারি নেই তা পড়া যায় না।'] },
                { q: ['When do you save the new point?', 'নতুন জায়গা কখন সেভ করবেন?'], right: ['After the data is stored', 'ডেটা জমা হওয়ার পরে'], wrong: [['At the start', 'শুরুতে'], ['Once a year', 'বছরে একবার']], why: ['Otherwise a crash leaves a hole.', 'না হলে ক্র্যাশে ফাঁক থেকে যায়।'] }] },
        { id: 'idempotent-upsert', title: ['Run twice, same result', 'দুবার চালালেও একই ফল'], min: 25,
            idea: [['Every job will one day run twice: a restart, a double click, a network break. Idempotent means that the second run changes nothing. INSERT alone is not, it makes doubles. An upsert is: update if the key exists, insert if not.', 'প্রতিটি কাজই কোনো না কোনো দিন দুবার চলবে। হয়তো সার্ভার restart হলো, কেউ দুবার ক্লিক করলেন, বা নেটওয়ার্ক কেটে গেল। Idempotent মানে দ্বিতীয়বার চললেও ফল একই থাকবে। শুধু INSERT তা নয়, এতে একই সারি দুবার ঢুকে যায়। Upsert নিরাপদ: key আগে থেকে থাকলে সারিটি বদলায়, না থাকলে নতুন করে ঢোকায়।'],
                ['The other way for daily data: delete the day and write it again, both in one transaction. Never use "add 5 to the total". And make the file name follow from the day, not from the time of the run, so that a second run overwrites and does not add.', 'প্রতিদিনের ডেটার জন্য আরেকটি উপায় আছে: ওই দিনের সব মুছে আবার লেখা, দুটোই এক transaction-এ। “মোটের সঙ্গে ৫ যোগ করো” ধরনের কাজ কখনো করবেন না। আর ফাইলের নাম দিন কোন দিনের ডেটা তা দেখে, কখন চালালেন তা দেখে নয়। তাহলে দ্বিতীয়বার চালালে পুরোনো ফাইলের ওপরেই লেখা হবে, নতুন আরেকটি জমবে না।']],
            example: { code: `INSERT INTO clean_trips (trip_id, fare, updated_at)
SELECT trip_id, fare, updated_at FROM batch
ON CONFLICT (trip_id) DO UPDATE
SET fare = EXCLUDED.fare, updated_at = EXCLUDED.updated_at
WHERE clean_trips.updated_at < EXCLUDED.updated_at;

BEGIN;
DELETE FROM mart_daily WHERE day = '2027-01-05';
INSERT INTO mart_daily SELECT ... WHERE day = '2027-01-05';
COMMIT;`, note: ['The last WHERE stops an old file from overwriting newer data.', 'শেষের WHERE-টি থাকায় পুরোনো একটি ফাইল এসে নতুন ডেটা মুছে দিতে পারে না।'] },
            mistakes: [['Two rows with the same key in one batch. PostgreSQL then refuses the upsert.', 'একসঙ্গে পাঠানো ডেটায় একই key-র দুটি সারি থাকা। PostgreSQL তখন upsert করতে রাজি হয় না।'], ['DELETE and INSERT without a transaction.', 'Transaction ছাড়া DELETE আর INSERT।']],
            task: ['Run your load three times and compare the count and the sum after each run.', 'আপনার লোডটি পরপর তিনবার চালান। প্রতিবার সারির সংখ্যা আর যোগফল মিলিয়ে দেখুন।'], link: 'pgupd',
            quiz: [{ q: ['Which one is idempotent?', 'কোনটি idempotent?'], right: ['Set the total to 500', 'মোট = ৫০০ বসাও'], wrong: [['Add 500 to the total', 'মোটে ৫০০ যোগ করো'], ['Insert another row', 'আরেকটি সারি ঢোকাও']], why: ['Twice 500 is still 500.', 'দুবার ৫০০ বসালেও ৫০০।'] },
                { q: ['Good file name for the day\'s export?', 'দিনের export-এর ভালো নাম?'], right: 'trips_2027-01-05.parquet', wrong: ['trips_new_final2.parquet', 'trips_run_14h32.parquet'], why: ['The second run writes the same file.', 'দ্বিতীয়বারও একই ফাইলে লেখে।'] }] }
    ],
    warehouse: [
        { id: 'facts-dimensions', title: ['Facts, dimensions and the grain', 'Fact, dimension ও grain'], min: 25,
            idea: [['A warehouse is built for questions, not for orders. In the middle stands the fact table with events and numbers. Around it stand dimensions that describe: date, product, shop, customer. It looks like a star, and every question is a join and a sum.', 'দোকানের ডেটাবেস বানানো হয় অর্ডার নেওয়ার জন্য, আর warehouse বানানো হয় প্রশ্নের উত্তর দেওয়ার জন্য। মাঝখানে থাকে fact table, যেখানে ঘটনা আর সংখ্যা থাকে। চারপাশে থাকে dimension, যা ঘটনাটির বর্ণনা দেয়: তারিখ, পণ্য, দোকান, গ্রাহক। আঁকলে তারার মতো দেখায়। বেশির ভাগ প্রশ্নের উত্তর মেলে একটি join আর একটি যোগফলে।'],
                ['Decide the grain first, in one sentence: "one row is one product on one receipt". Never mix grains in one table. Choose the finest you have, from it you can always sum up. A date table sounds silly and is gold: weekend, Eid, school holidays, financial year.', 'সবার আগে এক বাক্যে ঠিক করুন এক সারি মানে কী, যেমন “এক রসিদের একটি পণ্য”। একে বলে grain। এক টেবিলে দুই রকম grain কখনো মেশাবেন না। যত সূক্ষ্ম grain পাওয়া যায় সেটিই নিন, কারণ যোগ করে ওপরে ওঠা যায়, কিন্তু ভেঙে নিচে নামা যায় না। তারিখের আলাদা টেবিল শুনতে অদ্ভুত লাগে, কিন্তু খুব কাজের: ছুটির দিন, ঈদ, স্কুল বন্ধ, অর্থবছর সব সেখানে লেখা থাকে।']],
            example: { code: `        dim_date          dim_product
              \\            /
               fact_sales          one row = one product on one receipt
              /   quantity \\
        dim_shop  amount   dim_customer

SELECT d.is_ramadan, p.category, SUM(f.amount)
FROM fact_sales f
JOIN dim_date d    ON d.date_key = f.date_key
JOIN dim_product p ON p.product_key = f.product_key
GROUP BY 1, 2;`, note: ['A new question usually needs another column in GROUP BY and no new table.', 'নতুন প্রশ্ন এলে সাধারণত GROUP BY-তে আরেকটি কলাম যোগ করলেই হয়, নতুন টেবিল লাগে না।'] },
            mistakes: [['Delivery fee per receipt in a table per product. It is counted several times.', 'প্রতি পণ্যে এক সারি, এমন টেবিলে পুরো রসিদের ডেলিভারি ফি রাখা। তখন ফি কয়েকবার গোনা হয়ে যায়।'], ['A percentage as a fact. Store both numbers.', 'Fact হিসেবে শতাংশ রাখা। বরং যে দুটি সংখ্যা থেকে শতাংশ আসে, সে দুটিই রাখুন।']],
            task: ['Draw a star for a hospital, a bus company or a school. Write the grain first.', 'হাসপাতাল, বাস কোম্পানি বা স্কুলের জন্য একটি star আঁকুন। আগে এক বাক্যে grain লিখে নিন।'], link: 'kimball',
            quiz: [{ q: ['Which column belongs in the fact table?', 'কোন কলাম fact table-এ থাকবে?'], right: ['Amount paid', 'কত টাকা দেওয়া হলো'], wrong: [['Colour of the product', 'পণ্যের রং'], ['Name of the shop', 'দোকানের নাম']], why: ['It is a number of the event.', 'এটি ঘটনার সংখ্যা।'] },
                { q: ['What is decided first?', 'সবার আগে কী ঠিক হয়?'], right: ['What one row means', 'এক সারি মানে কী'], wrong: [['The colours of the report', 'রিপোর্টের রং'], ['The server', 'Server']], why: ['Everything else depends on it.', 'বাকি সব এর ওপর নির্ভর করে।'] }] },
        { id: 'history-scd', title: ['Keep the history: type 2', 'ইতিহাস রাখা: টাইপ 2'], min: 25,
            idea: [['Rina moves from Dhaka to Sylhet. If you overwrite the city, last year\'s sales move to Sylhet as well, and the old report no longer fits. Type 1 overwrites, good for spelling mistakes. Type 2 closes the old row and adds a new one.', 'রিনা ঢাকা ছেড়ে সিলেটে চলে গেলেন। শহরের ঘরটি বদলে দিলে গত বছরের কেনাকাটাও সিলেটের হয়ে যাবে, আর পুরোনো রিপোর্টের সঙ্গে কিছু মিলবে না। Type 1 পুরোনো মান মুছে নতুনটি বসায়, বানান ভুল ঠিক করার জন্য এটি ভালো। Type 2 পুরোনো সারিটি বন্ধ করে নতুন একটি সারি যোগ করে, তাই ইতিহাস থেকে যায়।'],
                ['Each version has a time from and to and its own key. The sale takes the key that was valid on its day. Let one interval end exactly where the next begins, and compare with >= from and < to, or there are gaps and doubles at midnight.', 'প্রতিটি সারিতে লেখা থাকে কবে থেকে কবে পর্যন্ত সেটি সত্যি ছিল, আর থাকে নিজের একটি key। বিক্রির সারি সেই key-টি নেয়, যেটি বিক্রির দিনে সত্যি ছিল। একটির শেষ যেখানে, পরেরটির শুরু ঠিক সেখানেই রাখুন, আর মেলানোর সময় from-এর জন্য >= ও to-এর জন্য < ব্যবহার করুন। না হলে মাঝরাতে ফাঁক থেকে যায়, বা একই জিনিস দুবার আসে।']],
            example: { code: `key  customer  city     valid_from   valid_to     current
 1   Rina      Dhaka    2025-01-01   2027-01-10   no
 2   Rina      Sylhet   2027-01-10   9999-12-31   yes

SELECT f.*, c.key
FROM sales f JOIN dim_customer c
  ON c.customer = f.customer
 AND f.sold_at >= c.valid_from AND f.sold_at < c.valid_to;

sale of 2026-12-24 -> key 1, Dhaka      sale of 2027-01-10 -> key 2, Sylhet`, note: ['The year 9999 stands for "until further notice" and keeps the query simple.', '৯৯৯৯ সাল লেখা মানে “আবার বদলানো পর্যন্ত”। এতে query সহজ থাকে।'] },
            mistakes: [['BETWEEN from AND to. On the day of the move both rows fit.', 'BETWEEN from AND to ব্যবহার করা। তাহলে বদলের দিনটিতে দুটি সারিই মিলে যায়।'], ['History for each column, also for the last login.', 'সব কলামের ইতিহাস রাখা, শেষ লগইনেরও।']],
            task: ['Do the lab. Then write the SQL that closes the old row and adds the new one in one transaction.', 'ল্যাবটি করুন। তারপর এমন SQL লিখুন, যা একই transaction-এ পুরোনো সারিটি বন্ধ করে আর নতুনটি যোগ করে।'], link: 'kimball',
            quiz: [{ q: ['A name was misspelt. Which type?', 'নামের বানান ভুল ছিল। কোন টাইপ?'], right: ['Type 1, overwrite', 'টাইপ 1, ওপরে লেখা'], wrong: [['Type 2, keep both', 'টাইপ 2, দুটিই রাখা'], ['Delete the customer', 'গ্রাহক মোছা']], why: ['The wrong spelling was never true.', 'ভুল বানানটি কখনোই সত্যি ছিল না।'] },
                { q: ['Why does the sale store key 1 and not "Rina"?', 'বিক্রির টেবিলে “রিনা” না লিখে key 1 রাখা হয় কেন?'], right: ['It points to Rina as she was then', 'সেটি তখনকার রিনাকে দেখায়'], wrong: [['It is shorter to say', 'বলতে ছোট'], ['Names are secret', 'নাম গোপন']], why: ['So old reports stay the same.', 'তাই পুরোনো রিপোর্ট বদলায় না।'] }] },
        { id: 'fan-out', title: ['The join that doubles money', 'যে join টাকা দ্বিগুণ করে'], min: 20,
            idea: [['A receipt has 3 products and 2 payments. Join both to the receipt and you get 3 × 2 = 6 rows. Now each product counts twice and each payment three times. No error, no warning, only wrong money. This is fan-out.', 'একটি রসিদে ৩টি পণ্য, আর টাকা দেওয়া হয়েছে ২ বারে। দুটোকেই রসিদের সঙ্গে join করলে আসে ৩ × ২ = ৬টি সারি। তখন প্রতিটি পণ্য গোনা হয় দুবার, আর প্রতিটি পেমেন্ট তিনবার। কোনো এরর আসে না, কেউ সতর্কও করে না, শুধু টাকার অঙ্কটা ভুল হয়। একে বলে fan-out।'],
                ['The rule: never join two "many" sides directly. Sum each one first to one row per receipt, then join. And build a check: the total in the mart must be equal to the total in the source, to the last taka.', 'নিয়মটা হলো, যে দুই দিকে একটির বিপরীতে অনেক সারি থাকতে পারে, তাদের কখনো সরাসরি জুড়বেন না। আগে প্রতিটিকে যোগ করে রসিদপ্রতি এক সারিতে আনুন, তারপর join করুন। আর একটি যাচাই রাখুন: mart-এর মোট আর উৎসের মোট শেষ টাকা পর্যন্ত মিলতে হবে।']],
            example: { code: `items: 100, 200, 300 = 600        payments: 400, 200 = 600

WRONG   receipt JOIN items JOIN payments    6 rows
        SUM(item) = 1200    SUM(payment) = 1800

RIGHT
WITH i AS (SELECT receipt_id, SUM(amount) AS sold FROM items GROUP BY 1),
     p AS (SELECT receipt_id, SUM(amount) AS paid FROM payments GROUP BY 1)
SELECT receipt_id, sold, paid, sold - paid AS open
FROM i FULL JOIN p USING (receipt_id);       600   600   0`, note: ['SUM(DISTINCT amount) is no cure: two real payments of 200 would become one.', 'SUM(DISTINCT amount) দিয়ে এর সমাধান হয় না। সত্যিই ২০০ টাকার দুটি পেমেন্ট থাকলে সেটি একটি হিসেবে গোনা হতো।'] },
            mistakes: [['Repairing it with DISTINCT.', 'DISTINCT দিয়ে সারানো।'], ['Not comparing the total with the source.', 'উৎসের সঙ্গে মোট না মেলানো।']],
            task: ['Build the example with your own numbers and cause the error on purpose. Then write the check.', 'নিজের সংখ্যা দিয়ে উদাহরণটি আবার বানান, আর ইচ্ছা করে ভুলটি করুন। তারপর এমন একটি যাচাই লিখুন, যা ভুলটি ধরে ফেলে।'], link: 'duck',
            quiz: [{ q: ['4 items and 3 payments of one receipt, joined directly. Rows?', 'এক রসিদের ৪টি পণ্য আর ৩টি পেমেন্ট সরাসরি join করলেন। কয়টি সারি আসবে?'], right: '12', wrong: ['7', '4'], why: ['Each with each.', 'প্রতিটির সঙ্গে প্রতিটি।'] },
                { q: ['The safe way?', 'নিরাপদ উপায়?'], right: ['Sum first, then join', 'আগে যোগ, পরে join'], wrong: [['Join first, then DISTINCT', 'আগে join, পরে DISTINCT'], ['Take the average', 'গড় নেওয়া']], why: ['Then there is one row per receipt.', 'তখন রসিদপ্রতি এক সারি থাকে।'] }] }
    ],
    orchestration: [
        { id: 'dags', title: ['Tasks that wait for each other', 'একে অন্যের অপেক্ষায় থাকা কাজ'], min: 25,
            idea: [['A pipeline is a plan: fetch, then clean, then two reports. As a drawing this is a DAG: arrows in one direction, no circles. A tool such as Airflow or Kestra starts it on time, tries again after an error, tells you, and shows which step failed.', 'পাইপলাইন আসলে একটি পরিকল্পনা: আগে ডেটা আনা, তারপর পরিষ্কার করা, তারপর দুটি রিপোর্ট। এঁকে ফেললে তীরগুলো এক দিকেই যায়, ঘুরে ফিরে আসে না। একে বলে DAG। Airflow বা Kestra-র মতো টুল এটি ঠিক সময়ে চালু করে, ব্যর্থ হলে আবার চেষ্টা করে, আপনাকে জানায়, আর দেখিয়ে দেয় কোন ধাপে আটকেছে।'],
                ['Cut tasks so that each can be repeated alone. Retry helps against a short network break, not against wrong code. Do not heavy work inside the tool, let it start the work elsewhere. For one small job a simple cron with a message on failure is enough.', 'কাজগুলো এমনভাবে ভাগ করুন, যেন প্রতিটি আলাদা করে আবার চালানো যায়। একটু পরে আবার চেষ্টা করলে নেটওয়ার্কের সমস্যা কাটে, কিন্তু কোডের ভুল ঠিক হয় না। ভারী কাজ এই টুলের ভেতরে করবেন না, সে শুধু অন্য জায়গায় কাজটি চালু করবে। আর ছোট একটিমাত্র কাজ হলে সাধারণ cron-ই যথেষ্ট, সঙ্গে ব্যর্থ হলে একটি মেসেজ।']],
            example: { code: `@dag(schedule="0 3 * * *", start_date=datetime(2027, 1, 1), catchup=False,
     default_args={"retries": 3, "retry_delay": timedelta(minutes=5)})
def trips():
    @task
    def fetch(ds=None): ...            # ds = the day, "2027-01-05"
    @task
    def clean(path): ...
    @task
    def report(table): ...
    report(clean(fetch()))
trips()

fetch ok -> clean FAILED (3 tries) -> report not started`, note: ['The report of yesterday stays. Better old than wrong.', 'গতকালের রিপোর্টটিই থেকে যায়। ভুল রিপোর্টের চেয়ে একদিনের পুরোনো রিপোর্ট ভালো।'] },
            mistakes: [['One giant task that does everything.', 'সব করে এমন একটি বিশাল কাজ।'], ['Using now() inside instead of the day of the run.', 'কোন দিনের জন্য কাজটি চলছে তা না নিয়ে ভেতরে now() ব্যবহার করা।']],
            task: ['Write a DAG with three steps for your script. Let the middle one fail and look at what happens.', 'আপনার স্ক্রিপ্টকে তিন ধাপের একটি DAG হিসেবে লিখুন। তারপর মাঝের ধাপটি ইচ্ছা করে ব্যর্থ করিয়ে দেখুন কী হয়।'], link: 'afbase',
            quiz: [{ q: ['Clean fails. What should the report do?', 'Clean ব্যর্থ। রিপোর্ট কী করবে?'], right: ['Not start', 'শুরুই হবে না'], wrong: [['Run with half of the data', 'অর্ধেক ডেটা দিয়ে চলবে'], ['Delete the old one', 'পুরোনোটি মুছবে']], why: ['It waits for clean.', 'এটি clean-এর অপেক্ষায় থাকে।'] },
                { q: ['What may a DAG never have?', 'DAG-এ কী থাকতে পারে না?'], right: ['A circle', 'চক্র'], wrong: [['Two arrows', 'দুটি তীর'], ['A name', 'নাম']], why: ['Otherwise each waits for the other for ever.', 'না হলে তারা একে অন্যের জন্য চিরকাল অপেক্ষা করতে থাকে।'] }] },
        { id: 'data-tests', title: ['Tests for data', 'ডেটার টেস্ট'], min: 25,
            idea: [['Code can be right and the data wrong: a partner sends an empty file, a column has a new name. So test the data in each run. The basic five: key unique, important columns not empty, values from the allowed list, the partner row exists, the row count is normal.', 'কোড ঠিক থাকলেও ডেটা ভুল হতে পারে: কেউ হয়তো খালি ফাইল পাঠাল, বা একটি কলামের নাম বদলে গেল। তাই প্রতিবার চলার সময় ডেটাও পরীক্ষা করুন। পাঁচটি মূল যাচাই হলো: key একবারই আছে, জরুরি কলামে খালি ঘর নেই, মানগুলো অনুমোদিত তালিকার, অন্য টেবিলে যে সারির কথা বলা হচ্ছে সেটি আছে, আর সারির সংখ্যা স্বাভাবিক।'],
                ['Decide for each: stop or only warn? A double key stops, because money would be counted twice. 3 percent without a phone is a warning. Test before people see the table: write to a side table, check, then swap.', 'প্রতিটির জন্য ঠিক করুন, ভুল পেলে থামবে নাকি শুধু জানাবে। Key দুবার এলে থামতে হবে, কারণ টাকা দুবার গোনা হয়ে যাবে। ৩ শতাংশের ফোন নম্বর না থাকলে শুধু জানালেই চলে। আর মানুষ টেবিলটি দেখার আগেই পরীক্ষা করুন: আগে পাশের একটি টেবিলে লিখুন, যাচাই করুন, তারপর বদলে দিন।']],
            example: { code: `# dbt: models/clean/clean_trips.yml
models:
  - name: clean_trips
    columns:
      - name: trip_id
        data_tests: [unique, not_null]
      - name: status
        data_tests:
          - accepted_values:
              arguments: { values: [paid, cancelled] }

-- tests/normal_count.sql : any row in the result is a failure
SELECT count(*) AS n FROM {{ ref('clean_trips') }}
WHERE day = current_date - 1
HAVING count(*) NOT BETWEEN 20000 AND 80000`, note: ['Older dbt versions write "tests" and put the values without "arguments".', 'dbt-র পুরোনো ভার্সনে “tests” লেখা হতো, আর মানগুলো “arguments” ছাড়াই সরাসরি বসত।'] },
            mistakes: [['200 tests that warn every day. Nobody reads them.', 'রোজ সতর্ক করতে থাকে এমন ২০০টি টেস্ট রাখা। শেষে কেউই আর পড়েন না।'], ['Testing after the report was sent.', 'রিপোর্ট পাঠানোর পরে পরীক্ষা করা।']],
            task: ['Write five tests for a table of yours. Put in a wrong row for each and see whether it is caught.', 'আপনার একটি টেবিলের জন্য পাঁচটি টেস্ট লিখুন। প্রতিটির জন্য একটি করে ভুল সারি ঢুকিয়ে দেখুন ধরা পড়ে কি না।'], link: 'gx',
            quiz: [{ q: ['The key appears twice in the sales table. What should happen?', 'বিক্রির টেবিলে একই key দুবার পাওয়া গেল। কী হওয়া উচিত?'], right: ['Stop the pipeline', 'পাইপলাইন থামা'], wrong: [['Nothing', 'কিছু না'], ['Send the report quickly', 'রিপোর্ট দ্রুত পাঠানো']], why: ['The money would be wrong.', 'টাকার হিসাব ভুল হতো।'] },
                { q: ['0 rows today, normally 40,000. Which test sees it?', 'সাধারণত ৪০,০০০ সারি আসে, আজ এসেছে ০। কোন টেস্ট এটি ধরবে?'], right: ['Row count is normal', 'সারির সংখ্যা স্বাভাবিক কি না'], wrong: [['Key is unique', 'Key একবার করে'], ['Not empty', 'খালি নয়']], why: ['An empty table passes the other two.', 'খালি টেবিল বাকি দুটিতে pass করে।'] }] },
        { id: 'dbt-models', title: ['Tables as code: dbt', 'কোড হিসেবে টেবিল: dbt'], min: 25,
            idea: [['In dbt each table is a file with a SELECT. You write ref(\'clean_trips\') and not the name of the table, and dbt knows the order and draws the map. All files are in Git: who changed the rule for "late", when, and why?', 'dbt-তে প্রতিটি টেবিল হলো একটি ফাইল, যার ভেতরে একটি SELECT। টেবিলের নাম সরাসরি না লিখে লেখেন ref(\'clean_trips\')। তাতেই dbt বুঝে যায় কোনটির পরে কোনটি বানাতে হবে, আর পুরো ম্যাপটিও এঁকে দেয়। সব ফাইল Git-এ থাকে, তাই “দেরি”-র নিয়মটি কে, কবে, কেন বদলেছেন, সব জানা যায়।'],
                ['Build in small steps: staging cleans one source and only renames and converts, intermediate joins, marts are for people. A view costs nothing until it is read, a table is quick to read, an incremental model processes only the new part. Begin with views.', 'ছোট ছোট ধাপে বানান। Staging একটি উৎস নিয়ে শুধু নাম আর ধরন ঠিক করে, intermediate জোড়া লাগায়, আর mart বানানো হয় মানুষের জন্য। View-তে না পড়া পর্যন্ত কোনো খরচ নেই, table দ্রুত পড়া যায়, আর incremental মডেল শুধু নতুন অংশ নিয়ে কাজ করে। শুরু করুন view দিয়ে।']],
            example: { code: `models/
  staging/stg_trips.sql          one source, names and types
  intermediate/int_trips_shop.sql
  marts/daily_sales.sql

-- marts/daily_sales.sql
{{ config(materialized='table') }}
SELECT day, city, SUM(fare) AS taka
FROM {{ ref('int_trips_shop') }}
GROUP BY day, city

dbt build --select stg_trips+      # this model and all after it`, note: ['dbt build runs the models and their tests in the right order.', 'dbt build ঠিক ক্রমে প্রতিটি মডেল বানায় আর তার টেস্টগুলো চালায়।'] },
            mistakes: [['The same rule for "late" in five files.', '“দেরি”-র একই নিয়ম পাঁচ ফাইলে লেখা।'], ['Writing the table name directly instead of ref.', 'ref-এর বদলে সরাসরি টেবিলের নাম লেখা।']],
            task: ['Turn one of your long queries into three models with ref. Draw the map before you let dbt draw it.', 'আপনার লম্বা একটি query-কে ref দিয়ে তিনটি মডেলে ভাগ করুন। dbt ম্যাপ আঁকার আগে নিজে একবার এঁকে দেখুন।'], link: 'dbtfund',
            quiz: [{ q: ['How does dbt know the order?', 'dbt ক্রম জানে কীভাবে?'], right: 'ref()', wrong: [['By the alphabet', 'বর্ণক্রমে'], ['You type numbers', 'নম্বর লিখে দেন']], why: ['Each ref is an arrow in the map.', 'প্রতিটি ref map-এর একটি তীর।'] },
                { q: ['What belongs in staging?', 'Staging-এ কী থাকবে?'], right: ['Names and types of one source', 'এক উৎসের নাম ও টাইপ ঠিক করা'], wrong: [['The final report', 'শেষ রিপোর্ট'], ['Passwords', 'Password']], why: ['Joins and sums come later.', 'Join আর যোগ আসে পরে।'] }] },
        { id: 'backfill', title: ['Backfill: run the past again', 'Backfill: অতীত আবার চালানো'], min: 20,
            idea: [['You found an error in the rule of November. Now all days since then must be calculated again. This is easy if your tasks take the day as input and are idempotent. It is a nightmare if they use "today".', 'দেখলেন, নভেম্বরে লেখা একটি নিয়ম ভুল ছিল। এখন সেদিনের পর থেকে সব দিনের হিসাব আবার করতে হবে। কাজগুলো যদি দিনকে ইনপুট হিসেবে নেয় আর idempotent হয়, তাহলে ব্যাপারটা সহজ। আর ভেতরে যদি “আজ” লেখা থাকে, তাহলে দুঃস্বপ্ন।'],
                ['Plan it like an operation: one day as a trial, compare old and new, then a few days at a time, not 60 at once, or the source and your bill suffer. Tell the readers that numbers will change. Is the old raw data still there, and did it have the same columns then?', 'বড় কাজের মতো করে পরিকল্পনা করুন। আগে একটি দিন দিয়ে পরীক্ষা করুন, পুরোনো আর নতুন ফল মেলান, তারপর একবারে কয়েক দিন করে এগোন। একসঙ্গে ৬০ দিন চালালে উৎসের ওপর চাপ পড়ে, বিলও বাড়ে। যাঁরা রিপোর্ট পড়েন তাঁদের জানিয়ে দিন যে সংখ্যা বদলাবে। আর দেখে নিন পুরোনো raw ডেটা এখনো আছে কি না, আর তখন কলামগুলো একই ছিল কি না।']],
            example: { code: `def build_day(day):                      # not: today()
    rows = read(f"raw/trips/{day}.parquet")
    replace_day("mart_daily", day, summarise(rows))

Plan
1  build_day("2026-11-03") into a test table   old 148,400  new 151,200  explained
2  message to the readers
3  5 days at a time, at night                  60 days = 12 nights
4  compare the sum of each month, write it down`, note: ['Let the everyday run go on meanwhile, with its own place in the queue.', 'এর মধ্যে রোজকার কাজটিও চলতে দিন, তার জন্য আলাদা জায়গা রাখুন।'] },
            mistakes: [['Starting with all days and then finding a second error.', 'সব দিন একসঙ্গে চালিয়ে দেওয়া, আর তারপর আরেকটি ভুল খুঁজে পাওয়া।'], ['Changing past numbers without a word.', 'কিছু না বলে পুরোনো সংখ্যা বদলানো।']],
            task: ['Do the lab. Then change your script so that the day is an input, and build three past days.', 'ল্যাবটি করুন। তারপর আপনার স্ক্রিপ্টে দিনকে ইনপুট হিসেবে নিন, আর আগের তিন দিনের ডেটা আবার বানান।'], link: 'afpipe',
            quiz: [{ q: ['What makes a backfill easy?', 'কীসে backfill সহজ হয়?'], right: ['The day is an input', 'দিন একটি ইনপুট'], wrong: [['The code uses today()', 'কোডে today()'], ['There is no raw data', 'Raw data নেই']], why: ['The same code runs for each day.', 'একই কোড যেকোনো দিনের জন্য চলে।'] },
                { q: ['First step?', 'প্রথম ধাপ?'], right: ['One day, compared with the old result', 'এক দিন, আগের ফলের সঙ্গে মিলিয়ে'], wrong: [['All 60 days', '৬০ দিনই'], ['Delete the old reports', 'পুরোনো রিপোর্ট মোছা']], why: ['A mistake is still cheap then.', 'তখন ভুলের দাম কম।'] }] }
    ],
    'big-data': [
        { id: 'columnar-files', title: ['Parquet: read only what you need', 'Parquet: যা দরকার শুধু তা-ই পড়া'], min: 20,
            idea: [['A CSV stores row after row. For the sum of one column the computer must read all fifty. Parquet stores each column apart, compressed, with its type and the smallest and largest value of each block. So a query reads only the needed columns and jumps over blocks that cannot fit.', 'CSV-তে তথ্য থাকে সারির পর সারি। তাই পঞ্চাশটি কলামের মধ্যে একটির যোগফল চাইলেও কম্পিউটারকে সবটা পড়তে হয়। Parquet প্রতিটি কলাম আলাদা করে, ছোট করে চেপে রাখে। সঙ্গে লেখা থাকে ধরন, আর প্রতিটি অংশের সবচেয়ে ছোট ও বড় মান। তাই query শুধু দরকারি কলামগুলো পড়ে, আর যে অংশে উত্তর থাকতেই পারে না, সেটি বাদ দিয়ে যায়।'],
                ['For single rows that change all the time, a normal database is better. CSV stays useful for exchange with people. On top of Parquet, table formats such as Iceberg or Delta add transactions and history: several can write, and you can look at yesterday.', 'একটি একটি করে সারি সারাক্ষণ বদলাতে হলে সাধারণ ডেটাবেসই ভালো। আর মানুষের সঙ্গে ফাইল আদান-প্রদানে CSV এখনো কাজের। Parquet-এর ওপর Iceberg বা Delta-র মতো ব্যবস্থা বসালে transaction আর ইতিহাস পাওয়া যায়। তখন একসঙ্গে কয়েকজন লিখতে পারেন, আবার গতকাল কেমন ছিল তা-ও দেখা যায়।']],
            example: { code: `SELECT avg(fare) FROM 'trips.csv';        reads 2.0 GB
SELECT avg(fare) FROM 'trips.parquet';    reads 0.02 GB   (1 of 20 columns)

-- DuckDB, on your own laptop
COPY (SELECT * FROM 'trips.csv')
TO 'trips.parquet' (FORMAT parquet, COMPRESSION zstd);

Cloud price per TB read: the difference is your bill`, note: ['Sizes are an example. Measure with your own file.', 'এই মাপগুলো শুধু উদাহরণ। নিজের ফাইল দিয়ে মেপে দেখুন।'] },
            mistakes: [['SELECT * out of habit.', 'অভ্যাসে SELECT * লেখা।'], ['Opening Parquet in a text editor and calling it broken.', 'Text editor-এ Parquet খুলে নষ্ট ভাবা।']],
            task: ['Turn a large CSV into Parquet with DuckDB. Compare size and time of one query.', 'DuckDB দিয়ে বড় একটি CSV-কে Parquet বানান। তারপর দুটির মাপ আর একই query-তে কত সময় লাগে, মিলিয়ে দেখুন।'], link: 'duck',
            quiz: [{ q: ['Why is Parquet quick for sums?', 'যোগফলে Parquet দ্রুত কেন?'], right: ['Only the needed column is read', 'শুধু দরকারি কলাম পড়া হয়'], wrong: [['It has no types', 'এতে টাইপ নেই'], ['It is sorted by name', 'নাম ধরে সাজানো']], why: ['The other columns stay untouched.', 'বাকি কলাম ছোঁয়াই হয় না।'] },
                { q: ['What is better in a normal database?', 'সাধারণ ডেটাবেসে কোনটি ভালো?'], right: ['Changing single rows all the time', 'বারবার এক সারি বদলানো'], wrong: [['Reading one column of a billion rows', 'শতকোটি সারির এক কলাম পড়া'], ['Nothing', 'কিছু না']], why: ['Parquet files are written as a whole.', 'Parquet ফাইল পুরোটা একবারে লেখা হয়।'] }] },
        { id: 'partitions-small-files', title: ['Folders that save work, and too many files', 'যে ফোল্ডার কাজ বাঁচায়, আর বেশি ফাইলের বিপদ'], min: 25,
            idea: [['Partitioning puts the rows of one day into one folder. A query for yesterday opens only this one. Choose a column that people filter by and that has few values: the day is good, the customer id terrible, because it makes a million folders.', 'Partition করা মানে প্রতিটি দিনের সারি আলাদা ফোল্ডারে রাখা। কেউ গতকালের তথ্য চাইলে শুধু ওই ফোল্ডারটিই খুলতে হয়। এমন কলাম বাছুন, যেটি দিয়ে মানুষ সত্যিই খোঁজেন আর যার আলাদা মান কম। দিন দারুণ একটি বাছাই। গ্রাহকের id খুব খারাপ, কারণ তাতে লাখ লাখ ফোল্ডার হয়ে যাবে।'],
                ['A million tiny files are slow: opening costs more than reading. Aim at files of roughly 100 MB to 1 GB and join small ones regularly (compaction). For columns with many values, sort or cluster inside the partition, then the block statistics help.', 'লাখ লাখ ছোট ফাইল থাকলে সব ধীর হয়ে যায়, কারণ পড়ার চেয়ে ফাইল খুলতেই বেশি সময় লাগে। মোটামুটি ১০০ MB থেকে ১ GB মাপের ফাইল রাখার চেষ্টা করুন, আর ছোটগুলো নিয়মিত জুড়ে দিন। একে বলে compaction। যে কলামে আলাদা মান অনেক, সেটি দিয়ে partition-এর ভেতরে সাজিয়ে রাখুন। তাহলে অদরকারি অংশ বাদ দিয়ে পড়া যায়।']],
            example: { code: `trips/day=2027-01-04/part-0.parquet   240 MB
trips/day=2027-01-05/part-0.parquet   251 MB

WHERE day = '2027-01-05'            opens 1 folder of 730
WHERE to_char(day,'MM') = '01'      may open all: the column is hidden

By day        730 folders x 240 MB                    good
By day, hour  17,520 folders x 10 MB                  small
By customer   900,000 folders x 0.2 MB                terrible`, note: ['Calculate before you decide: total size ÷ number of folders.', 'ঠিক করার আগে হিসাব করে নিন: মোট মাপকে ফোল্ডারের সংখ্যা দিয়ে ভাগ করলে কত হয়।'] },
            mistakes: [['Partitioning by three columns at once.', 'একসঙ্গে তিন কলামে partition।'], ['A stream that writes a file every second and nobody joins them.', 'স্ট্রিম থেকে প্রতি সেকেন্ডে ফাইল লেখা, অথচ কেউ সেগুলো জুড়ে দেয় না।']],
            task: ['Do the lab. Then plan the partitions for a table of 500 GB over two years that is read by day and city.', 'ল্যাবটি করুন। তারপর ভাবুন, দুই বছরের ৫০০ GB-র একটি টেবিল দিন আর শহর ধরে পড়া হয়। কীভাবে partition করবেন?'], link: 'spark',
            quiz: [{ q: ['Best partition column?', 'Partition-এর ভালো কলাম?'], right: ['Day', 'দিন'], wrong: [['Phone number', 'ফোন নম্বর'], ['Receipt number', 'রসিদ নম্বর']], why: ['Few values, and people filter by it.', 'মান কম, আর মানুষ এটি দিয়েই বাছেন।'] },
                { q: ['73 GB in 730 days. Size per folder?', '৭৩০ দিনে ৭৩ GB। প্রতি ফোল্ডারে?'], right: '100 MB', wrong: ['10 MB', '1 GB'], why: ['73,000 MB / 730.', '৭৩,০০০ MB / ৭৩০।'] }] },
        { id: 'spark-shuffle', title: ['Spark and the expensive shuffle', 'Spark ও দামি shuffle'], min: 30,
            idea: [['Spark cuts data into parts and lets many machines work. Filtering and converting happen on each machine alone. Joins and groupings need equal keys in one place, so data travels through the network. This is the shuffle, and it is nearly always the slow part.', 'Spark ডেটা ভাগ করে অনেকগুলো মেশিনকে একসঙ্গে কাজে লাগায়। বাছাই আর ধরন বদলানোর কাজ প্রতিটি মেশিন একাই করতে পারে। কিন্তু join আর group করতে হলে একই key-র সব সারি এক জায়গায় আনতে হয়, তাই ডেটা নেটওয়ার্ক দিয়ে এক মেশিন থেকে অন্য মেশিনে যায়। একে বলে shuffle, আর প্রায় সব সময় এটিই সবচেয়ে ধীর অংশ।'],
                ['Spark is lazy: it only plans until you ask for a result. So filter early and take few columns. If one table is small, send it to all machines (broadcast) and the large one stays where it is. One key with half of all rows makes one machine work while the others wait: skew.', 'Spark একটু অলস। ফল না চাওয়া পর্যন্ত সে শুধু পরিকল্পনা করে। তাই আগেভাগে ফিল্টার করুন, আর কম কলাম নিন। একটি টেবিল ছোট হলে সেটি সব মেশিনে পাঠিয়ে দিন (broadcast), তাহলে বড়টিকে আর নড়তে হয় না। আর একটি key-তেই যদি অর্ধেক সারি থাকে, তাহলে একটি মেশিন খাটে আর বাকিরা বসে থাকে। একে বলে skew।']],
            example: { code: `from pyspark.sql import functions as F

result = (spark.read.parquet("trips/")
    .where("day >= '2027-01-01'")                 # folders skipped
    .select("shop_id", "fare")                    # 2 of 20 columns
    .join(F.broadcast(shops), "shop_id")          # no shuffle for trips
    .groupBy("city").agg(F.sum("fare").alias("taka")))   # small shuffle

result.explain()     # look for "Exchange": each one is a shuffle
result.show()        # only now the work begins`, note: ['Try it with 100 GB. For 5 GB, DuckDB on one laptop is often quicker.', 'এটি ১০০ GB ডেটার জন্য। ৫ GB হলে একটি ল্যাপটপে DuckDB-ই প্রায়ই বেশি দ্রুত।'] },
            mistakes: [['collect() on a billion rows. All of it lands on one machine.', 'শতকোটি সারিতে collect() চালানো। সব ডেটা তখন একটি মেশিনে এসে পড়ে।'], ['A cluster for a file that fits into Excel.', 'Excel-এ ধরে এমন ফাইলের জন্য cluster।']],
            task: ['Run the job with and without broadcast and count "Exchange" in the plan.', 'একই কাজ broadcast দিয়ে আর ছাড়া চালান। Plan-এ কয়টি “Exchange” আছে, গুনে মেলান।'], link: 'spark',
            quiz: [{ q: ['What causes a shuffle?', 'কীসে shuffle হয়?'], right: 'groupBy', wrong: ['select', 'where'], why: ['Equal keys must come together.', 'একই key-কে এক জায়গায় আসতে হয়।'] },
                { q: ['One task runs 40 minutes, 199 others 1 minute. Likely?', 'একটি কাজে লাগছে ৪০ মিনিট, বাকি ১৯৯টিতে ১ মিনিট করে। সম্ভাব্য কারণ কী?'], right: ['Skew: one key has far too many rows', 'Skew: এক key-তে সারি অনেক বেশি'], wrong: [['The network is off', 'নেটওয়ার্ক বন্ধ'], ['The file is empty', 'ফাইল খালি']], why: ['One machine got most of the work.', 'বেশির ভাগ কাজ এক মেশিন পেয়েছে।'] }] }
    ],
    streaming: [
        { id: 'kafka-topics', title: ['Kafka: a log that many can read', 'Kafka: অনেকে পড়তে পারে এমন লগ'], min: 25,
            idea: [['Batch asks once an hour "what is new?". A stream hands on each event at once. Kafka keeps events in a topic, a log that only grows at the end. Readers do not take them away: each group remembers its own position, the offset.', 'Batch ঘণ্টায় একবার জিজ্ঞেস করে, “নতুন কী এসেছে?” স্ট্রিম প্রতিটি ঘটনা সঙ্গে সঙ্গে পৌঁছে দেয়। Kafka ঘটনাগুলো রাখে একটি topic-এ, যা এমন একটি লগ, যেখানে শুধু শেষে যোগ হয়। কেউ পড়লে ঘটনা মুছে যায় না। প্রতিটি দল শুধু মনে রাখে সে কত দূর পড়েছে, আর এই জায়গাটির নাম offset।'],
                ['So the invoice and the statistics read the same topic without disturbing each other. A topic has partitions, and order is kept only inside one. The key decides: with the order id as key, all events of an order stay in the right order. More readers than partitions sit idle.', 'তাই ইনভয়েস আর পরিসংখ্যান, দুই দলই একই topic পড়তে পারে, কারও কাজে কারও বাধা হয় না। একটি topic কয়েকটি partition-এ ভাগ করা থাকে, আর ক্রম ঠিক থাকে শুধু একটি partition-এর ভেতরে। কোনটি কোথায় যাবে, তা ঠিক করে key। তাই অর্ডারের id-কে key করলে এক অর্ডারের সব ঘটনা ঠিক ক্রমেই থাকে। Partition-এর চেয়ে পাঠক বেশি হলে বাড়তিরা বসে থাকে।']],
            example: { code: `topic orders, key = order_id
partition 0   [7 new] [7 paid] [12 new] [7 sent]
partition 1   [9 new] [15 new] [9 cancelled]

group invoices      p0 at 3   p1 at 3
group statistics    p0 at 1   p1 at 0      behind, but nothing is lost

6 partitions, 8 readers in one group -> 2 have nothing to do`, note: ['Do you need it at all? If a report once an hour is enough, take batch. It is simpler.', 'আসলেই কি স্ট্রিম লাগবে? ঘণ্টায় একবার রিপোর্ট পেলেই চললে batch নিন, সেটি অনেক সহজ।'] },
            mistakes: [['A random key and then wondering about the order.', 'এলোমেলো key দিয়ে পরে অবাক হওয়া যে ঘটনাগুলো ঠিক ক্রমে আসছে না।'], ['Streaming because it sounds modern.', 'আধুনিক শোনায় বলে streaming নেওয়া।']],
            task: ['Start Kafka in Docker, write ten events, read them with two groups. Then stop one reader and start it again.', 'Docker-এ Kafka চালু করে দশটি ঘটনা লিখুন, আর দুটি আলাদা দল দিয়ে পড়ুন। তারপর একটি পাঠক থামিয়ে আবার চালু করে দেখুন।'], link: 'kafka',
            quiz: [{ q: ['Group A has read an event. Can group B still read it?', 'A দল একটি ঘটনা পড়ে ফেলেছে। B দল কি সেটি আর পড়তে পারবে?'], right: ['Yes', 'হ্যাঁ'], wrong: [['No, it is gone', 'না, আর নেই'], ['Only at night', 'শুধু রাতে']], why: ['Each group has its own position.', 'প্রতি দলের নিজের জায়গা আছে।'] },
                { q: ['Where is order guaranteed?', 'ক্রম কোথায় নিশ্চিত?'], right: ['Inside one partition', 'এক partition-এর ভেতরে'], wrong: [['In the whole topic', 'পুরো topic-এ'], ['Nowhere', 'কোথাও না']], why: ['So the key matters.', 'তাই key এত জরুরি।'] }] },
        { id: 'event-time', title: ['When it happened, not when it arrived', 'কখন ঘটেছে, কখন এসেছে নয়'], min: 25,
            idea: [['A bus driver sells a ticket at 10:02 without signal, and the phone sends it at 10:40. In which hour or minute does it count? In the one when it happened. So take the time of the event and not that of the arrival.', 'বাসের চালক ১০:০২-এ টিকিট বিক্রি করলেন, কিন্তু তখন সিগন্যাল ছিল না। ফোন সেটি পাঠাল ১০:৪০-এ। টিকিটটি কোন সময়ের হিসাবে যাবে? যখন বিক্রি হয়েছে, তখনকার। তাই হিসাব করুন ঘটনার সময় ধরে, পৌঁছানোর সময় ধরে নয়।'],
                ['Streams are cut into windows: each 10 minutes, or sliding, or a session with a pause at the end. But when is a window ready, if something late can always come? The watermark answers: "newest event minus 15 minutes, older ones I no longer expect". What is later still goes to a side place and is counted, not lost.', 'স্ট্রিমকে ছোট ছোট সময়ে ভাগ করা হয়, যাকে বলে window: প্রতি ১০ মিনিট, বা সরতে থাকা একটি সময়, বা একটানা ব্যবহারের পর বিরতি পর্যন্ত। কিন্তু দেরিতে কিছু না কিছু আসতেই পারে, তাহলে একটি window শেষ ধরা হবে কখন? উত্তর দেয় watermark: “সবচেয়ে নতুন ঘটনার ১৫ মিনিট আগের কিছু আর আসবে না ধরে নিলাম।” তারপরও কিছু এলে সেটি আলাদা জায়গায় রেখে গুনে রাখা হয়, হারিয়ে যায় না।']],
            example: { code: `window 10:00 to 10:10, allowed lateness 15 minutes

arrives  happened   watermark   what happens
10:05    10:04      09:49       counted
10:12    10:11      09:56       next window
10:20    10:08      09:56       late, but counted
10:26    10:26      10:11       window 10:00 is closed: result 2
10:40    10:02      10:11       too late -> side table`, note: ['Longer waiting gives better numbers later. This is a decision of the business, not of the tool.', 'বেশি অপেক্ষা করলে ফল আসে দেরিতে, কিন্তু ঠিক আসে। কতটা অপেক্ষা করবেন, তা টুল নয়, যাঁরা ফল ব্যবহার করবেন তাঁরাই ঠিক করবেন।'] },
            mistakes: [['Trusting the clocks of all phones. Some are a year off.', 'সব ফোনের ঘড়ি ঠিক আছে ধরে নেওয়া। কোনোটির সময় এক বছরও ভুল থাকে।'], ['Throwing late events away silently.', 'দেরির ঘটনা চুপচাপ ফেলে দেওয়া।']],
            task: ['Do the lab. Then choose the lateness for: fraud alarm, daily sales, a live bus map. Give reasons.', 'ল্যাবটি করুন। তারপর ঠিক করুন কতটা দেরি মেনে নেবেন: প্রতারণার অ্যালার্মে, দিনের বিক্রির হিসাবে, আর বাসের লাইভ ম্যাপে। কারণও লিখুন।'], link: 'stream101',
            quiz: [{ q: ['Newest event 12:30, lateness 10 minutes. The watermark?', 'সবচেয়ে নতুন ঘটনা ১২:৩০-এর, আর ১০ মিনিট দেরি মানা হয়। Watermark কত?'], right: '12:20', wrong: ['12:40', '12:30'], why: ['Newest minus lateness.', 'নতুনতম বিয়োগ দেরি।'] },
                { q: ['A ticket sold at 10:02 arrives at 10:40. It belongs to', '১০:০২-এর টিকিট এল ১০:৪০-এ। এটি'], right: ['10:02', '১০:০২-এর'], wrong: [['10:40', '১০:৪০-এর'], ['the next day', 'পরের দিনের']], why: ['The time of the event counts.', 'ঘটনার সময়টাই ধরা হয়।'] }] },
        { id: 'delivery-doubles', title: ['At least once means sometimes twice', 'অন্তত একবার মানে কখনো দুবার'], min: 25,
            idea: [['A reader works on an event and crashes before it saves its position. After the restart the event comes again. Kafka and most queues work like this: at least once. The other way round, saving first, would lose events: at most once.', 'একজন পাঠক একটি ঘটনা নিয়ে কাজ করল, কিন্তু কত দূর পড়েছে তা লেখার আগেই crash করল। আবার চালু হলে ঘটনাটি আবার আসবে। Kafka আর বেশির ভাগ queue এভাবেই চলে। একে বলে at least once, মানে অন্তত একবার আসবেই। উল্টোটা করলে, মানে আগে জায়গা লিখে পরে কাজ করলে, ঘটনা হারিয়ে যেতে পারে। সেটি at most once।'],
                ['So build your part so that twice does no harm: every event has an id, and you note the id and the result in the same transaction. An event that always fails must not block the rest. After some tries it goes to a dead letter topic, and somebody looks at it.', 'তাই এমনভাবে বানান, যেন দুবার এলেও ক্ষতি না হয়। প্রতিটি ঘটনার একটি id থাকবে, আর সেই id আর কাজের ফল একই transaction-এ লিখবেন। যে ঘটনা বারবার ব্যর্থ হয়, সেটি যেন বাকিগুলো আটকে না রাখে। কয়েকবার চেষ্টার পরে সেটি dead letter topic-এ যাবে, আর একজন মানুষ দেখবেন।']],
            example: { code: `BEGIN;
INSERT INTO done (event_id) VALUES ('e-771')
ON CONFLICT DO NOTHING;                 -- 0 rows? then already done
UPDATE account SET points = points + 5 WHERE id = 7;   -- only if 1 row
COMMIT;
-- after that: save the offset

first time    1 row   points 5
again         0 rows  points stay 5

5 tries failed -> topic orders.dead, alarm if more than 10 per hour`, note: ['The database decides whether it is new, not the memory of the program.', 'ঘটনাটি নতুন কি না, তা ঠিক করে ডেটাবেস, প্রোগ্রামের মেমোরি নয়।'] },
            mistakes: [['Remembering ids only in memory. After a restart they are gone.', 'Id শুধু মেমোরিতে রাখা। প্রোগ্রাম আবার চালু হলেই সব হারিয়ে যায়।'], ['Trying a broken event for ever.', 'ভাঙা একটি ঘটনা চিরকাল চেষ্টা করা।']],
            task: ['Write a reader that stops itself at random. After 1,000 events the sum must still be exactly right.', 'এমন একটি পাঠক লিখুন, যেটি মাঝেমধ্যে নিজে থেকেই থেমে যায়। ১,০০০টি ঘটনার পরেও যেন যোগফল ঠিক থাকে।'], link: 'flink',
            quiz: [{ q: ['Position saved first, then a crash before the work. The event is', 'আগে জায়গাটি লেখা হলো, তারপর কাজ করার আগেই crash। ঘটনাটির কী হবে?'], right: ['lost', 'হারিয়ে যায়'], wrong: [['done twice', 'দুবার হয়'], ['done once', 'একবার হয়']], why: ['Nobody reads it again.', 'কেউ আর সেটি পড়ে না।'] },
                { q: ['What makes doubles harmless?', 'কীসে দুবার আসায় ক্ষতি হয় না?'], right: ['An id that you remember', 'মনে রাখা একটি id'], wrong: [['A faster server', 'দ্রুত সার্ভার'], ['Larger events', 'বড় ঘটনা']], why: ['You see that it was done.', 'দেখা যায় কাজটি হয়ে গেছে।'] }] }
    ],
    'cloud-and-care': [
        { id: 'cloud-shapes', title: ['The same four shapes in each cloud', 'সব ক্লাউডে একই চার জিনিস'], min: 20,
            idea: [['The names are many, the shapes are few. File storage for raw data, a warehouse for questions, a scheduler for pipelines, a stream for events. Learn one provider well and you can read the others.', 'নাম অনেক, কিন্তু জিনিস কয়েকটিই: raw ডেটা রাখার জায়গা, প্রশ্নের জন্য warehouse, পাইপলাইন চালানোর ঘড়ি, আর ঘটনার জন্য স্ট্রিম। একটি ক্লাউড ভালো করে শিখলে বাকিগুলোও সহজে বুঝতে পারবেন।'],
                ['Many warehouses separate storage from computing: the data lies cheaply, and you pay for the machines only while they work, or for the bytes that are read. That is good for you if you filter well and switch off, and dear if a dashboard asks for everything each minute.', 'অনেক warehouse-এ ডেটা রাখা আর হিসাব করা আলাদা। ডেটা সস্তায় পড়ে থাকে, আর মেশিনের টাকা দিতে হয় শুধু যখন সেটি চলে, অথবা যত byte পড়া হয় তার হিসাবে। ভালো করে ফিল্টার করলে আর কাজ শেষে বন্ধ করলে এতে আপনারই লাভ। কিন্তু কোনো ড্যাশবোর্ড যদি প্রতি মিনিটে সব ডেটা চায়, খরচ অনেক বেড়ে যাবে।']],
            example: { code: `Shape          AWS          Google Cloud     Azure
files          S3           Cloud Storage    Data Lake Storage
warehouse      Redshift     BigQuery         Fabric / Synapse
scheduler      MWAA         Composer         Data Factory
stream         Kinesis      Pub/Sub          Event Hubs

On your laptop for 0 taka:
folder         DuckDB       cron or Kestra   Kafka in Docker`, note: ['With the last line you can learn nearly everything before you need a card.', 'শেষ লাইনের টুলগুলো দিয়েই প্রায় সব শেখা যায়, কোনো কার্ড লাগার আগেই।'] },
            mistakes: [['Learning three clouds at the same time.', 'একসঙ্গে তিনটি ক্লাউড শেখা।'], ['Moving data between regions again and again. It costs.', 'বারবার এক region থেকে আরেক region-এ ডেটা নেওয়া। এতে আলাদা খরচ হয়।']],
            task: ['Build a small pipeline with the last line of the table. Then write which cloud part would replace each piece.', 'ছকের শেষ লাইনের টুল দিয়ে ছোট একটি পাইপলাইন বানান। তারপর লিখুন, ক্লাউডে গেলে কোনটির জায়গায় কী আসবে।'], link: 'dp700',
            quiz: [{ q: ['BigQuery is a', 'BigQuery হলো'], right: ['warehouse', 'warehouse'], wrong: [['stream', 'stream'], ['scheduler', 'scheduler']], why: ['You ask it questions in SQL.', 'SQL দিয়ে এতে প্রশ্ন করা হয়।'] },
                { q: ['You pay for bytes read. What helps?', 'যত byte পড়া হয়, তত টাকা দিতে হয়। খরচ কমাতে কী কাজে লাগে?'], right: ['Few columns and a filter by day', 'কম কলাম আর দিন দিয়ে বাছা'], wrong: ['SELECT *', ['A larger screen', 'বড় স্ক্রিন']], why: ['Less is read.', 'কম পড়তে হয়।'] }] },
        { id: 'cost-care', title: ['Do not wake up with a bill', 'সকালে উঠে বিশাল bill নয়'], min: 20,
            idea: [['Students have received bills of hundreds of dollars for a cluster they forgot. So before your first job: a budget with an alarm at 50 and 90 percent, a daily limit where there is one, and an end time on each cluster. An alarm only tells you. It does not switch anything off.', 'চালু রেখে ভুলে যাওয়া একটি cluster-এর জন্য শিক্ষার্থীরা কয়েকশ ডলারের বিলও পেয়েছেন। তাই প্রথম কাজের আগেই এগুলো ঠিক করুন: একটি বাজেট, যা ৫০ আর ৯০ শতাংশে সতর্ক করবে, সুযোগ থাকলে দিনে খরচের সীমা, আর প্রতিটি cluster কখন নিজে থেকে বন্ধ হবে তার সময়। মনে রাখুন, সতর্কবার্তা শুধু জানায়, কিছু বন্ধ করে না।'],
                ['Then think in cost per run. A query that reads 1 TB for 6 dollars, every 5 minutes, costs over 50,000 a month. The same as a table built once an hour costs a few dollars. Label everything with project and owner, and delete old test data by a rule.', 'এরপর ভাবুন, একবার চালাতে কত খরচ। যে query ১ TB পড়ে আর একবারে ৬ ডলার নেয়, সেটি প্রতি ৫ মিনিটে চালালে মাসে ৫০,০০০ ডলারের বেশি লাগে। ঘণ্টায় একবার একটি ছোট টেবিল বানিয়ে রেখে একই কাজ করলে লাগে কয়েক ডলার। সব কিছুতে প্রজেক্ট আর দায়িত্বে থাকা মানুষের নাম লিখে রাখুন, আর পুরোনো পরীক্ষার ডেটা নিয়ম করে মুছুন।']],
            example: { code: `dashboard query    1 TB x 6 USD
every 5 minutes    12 x 24 x 30 = 8,640 times
                   51,840 USD a month

better: partition by day      0.002 TB per run
        built once an hour    720 times
        720 x 0.002 x 6     = 8.64 USD a month`, note: ['The price is an example. Look at the present price list.', 'এই দাম শুধু উদাহরণ। এখনকার দাম তালিকা থেকে দেখে নিন।'] },
            mistakes: [['Trusting that "free" covers everything.', '“ফ্রি” মানে সবকিছু ফ্রি ভাবা।'], ['An access key in a public repository. Strangers will use it within minutes.', 'সবার জন্য খোলা repository-তে access key রেখে দেওয়া। কয়েক মিনিটের মধ্যেই অচেনা কেউ সেটি ব্যবহার শুরু করেন।']],
            task: ['Calculate the monthly cost of one of your queries for: each minute, each hour, each day.', 'আপনার একটি query-র মাসের খরচ হিসাব করুন, যদি সেটি প্রতি মিনিটে, প্রতি ঘণ্টায়, আর দিনে একবার চলে।'], link: 'gcp',
            quiz: [{ q: ['A budget alarm at 90 percent', '৯০ শতাংশে budget alarm'], right: ['only sends a message', 'শুধু বার্তা পাঠায়'], wrong: [['stops all machines', 'সব মেশিন থামায়'], ['pays the rest', 'বাকিটা দিয়ে দেয়']], why: ['You must act yourself.', 'কাজটা আপনাকেই করতে হয়।'] },
                { q: ['0.5 dollars per run, each hour. Per month of 30 days?', 'একবার চালাতে ০.৫ ডলার, চলে ঘণ্টায় একবার। ৩০ দিনে কত?'], right: '360', wrong: ['15', '12'], why: ['0.5 × 24 × 30.', '০.৫ × ২৪ × ৩০।'] }] },
        { id: 'privacy-pipelines', title: ['Personal data in a pipeline', 'পাইপলাইনে মানুষের তথ্য'], min: 25,
            idea: [['The best protection is not to have it. Ask for each column: who needs it, and for what? Phone and name are needed for delivery, not for statistics. Remove or replace them as early as possible, not in the last report.', 'তথ্য রক্ষার সবচেয়ে ভালো উপায় হলো সেটি না রাখা। প্রতিটি কলামের জন্য জিজ্ঞেস করুন, এটি কার লাগবে, কী কাজে? নাম আর ফোন নম্বর ডেলিভারির জন্য লাগে, পরিসংখ্যানের জন্য নয়। তাই যত আগে সম্ভব সেগুলো সরান বা বদলে দিন, শেষের রিপোর্টে গিয়ে নয়।'],
                ['A plain hash of a phone number is no protection, because all numbers can be tried. Use a keyed hash (HMAC) and keep the key elsewhere. Then the same person still gives the same code and joins work. And plan deletion: if somebody wants to be forgotten, in which tables, files and backups are they?', 'ফোন নম্বরের সাধারণ hash করলে কোনো লাভ নেই, কারণ সব নম্বর একে একে চেষ্টা করে মিলিয়ে ফেলা যায়। তাই গোপন চাবি দিয়ে hash করুন (HMAC), আর চাবিটি অন্য জায়গায় রাখুন। তখনও একই মানুষের জন্য একই কোড আসে, তাই join চলে। মুছে ফেলার কথাও আগেই ভাবুন: কেউ যদি চান তাঁর তথ্য মুছে দেওয়া হোক, সেটি কোন কোন টেবিল, ফাইল আর backup-এ আছে?']],
            example: { code: `import hmac, hashlib, os
KEY = os.environ["ID_KEY"].encode()

def code(phone: str) -> str:
    return hmac.new(KEY, phone.encode(), hashlib.sha256).hexdigest()[:20]

raw      (locked, 30 days)     name, phone, birthday, district, fare
clean    (analysts)            code, age group, district, fare
mart     (everybody)           district, age group, trips   (groups under 10 hidden)`, note: ['Who has the key can find the person again. So this is pseudonymous, not anonymous.', 'যাঁর কাছে চাবি আছে, তিনি মানুষটিকে আবার খুঁজে বের করতে পারেন। তাই এটি ছদ্মনাম, পুরোপুরি নামহীন নয়।'] },
            mistakes: [['Real customer data on the test server.', 'টেস্ট সার্ভারে গ্রাহকের আসল ডেটা।'], ['Names in log files.', 'লগ ফাইলে মানুষের নাম।']],
            task: ['Do the lab. Then write for one table: column, who needs it, until when it is kept.', 'ল্যাবটি করুন। তারপর একটি টেবিলের প্রতিটি কলামের জন্য লিখুন কার লাগে আর কত দিন রাখা হবে।'], link: 'aws',
            quiz: [{ q: ['Why is a plain hash of a phone number weak?', 'ফোন নম্বরের সাধারণ hash দুর্বল কেন?'], right: ['All numbers can be tried', 'সব নম্বর চেষ্টা করে দেখা যায়'], wrong: [['Hashes are long', 'Hash লম্বা'], ['It changes every day', 'রোজ বদলায়']], why: ['There are only so many numbers.', 'নম্বর তো সীমিত।'] },
                { q: ['Where do you remove names?', 'নাম কোথায় সরাবেন?'], right: ['As early as possible', 'যত আগে সম্ভব'], wrong: [['In the last chart', 'শেষ চার্টে'], ['Never', 'কখনো না']], why: ['What is not there cannot leak.', 'যা নেই তা ফাঁসও হয় না।'] }] },
        { id: 'lineage-portfolio', title: ['Where does this number come from?', 'এই সংখ্যা এল কোথা থেকে?'], min: 25,
            idea: [['The manager says: "151,200 looks wrong." With lineage you answer in five minutes: this chart, from this mart, from these two tables, from this file, loaded at 03:04, by this version of the code. Without it you search for two days. dbt draws a good part of this map by itself.', 'ম্যানেজার বললেন, “১,৫১,২০০ সংখ্যাটা ঠিক মনে হচ্ছে না।” Lineage থাকলে পাঁচ মিনিটেই উত্তর দিতে পারবেন: এই চার্ট এসেছে এই mart থেকে, সেটি এই দুই টেবিল থেকে, সেগুলো এই ফাইল থেকে, যা ঢুকেছে ০৩:০৪-এ, কোডের এই ভার্সন দিয়ে। না থাকলে দুই দিন ধরে খুঁজতে হবে। এই ম্যাপের বড় একটি অংশ dbt নিজেই এঁকে দেয়।'],
                ['It also works forwards: "we remove this column, what breaks?" Every table has an owner, one sentence and a promise, such as "ready by 6 am". For your portfolio one complete pipeline is enough: source, layers, tests, schedule, dashboard, README with a drawing, and what happens when it fails.', 'এটি সামনের দিকেও কাজে লাগে: “এই কলামটি বাদ দিলে কী কী ভাঙবে?” প্রতিটি টেবিলের একজন দায়িত্বে থাকবেন, এক বাক্যের বর্ণনা থাকবে, আর একটি কথা দেওয়া থাকবে, যেমন “সকাল ৬টার মধ্যে তৈরি”। পোর্টফোলিওর জন্য পুরো একটি পাইপলাইনই যথেষ্ট: উৎস, স্তর, টেস্ট, সময়সূচি, ড্যাশবোর্ড, ছবিসহ README, আর ব্যর্থ হলে কী হয়।']],
            example: { code: `chart "taka per day"
  <- mart_daily.taka         = SUM(fare) WHERE status = 'paid'
     <- clean_trips.fare     = "700 tk" to 700
        <- raw_trips         file trips_2027-01-05.csv, loaded 03:04, 41,200 rows
           <- bus company, nightly export, contact: data team

README of your project
  drawing | how to start (one command) | tests | what it costs
  "What if the file is missing?"  -> job waits 2 h, then alarm, report shows the old date`, note: ['The last line is what an interviewer asks first.', 'ইন্টারভিউতে প্রায়ই প্রথম প্রশ্নটি আসে শেষ লাইনটি নিয়ে।'] },
            mistakes: [['A portfolio that only works on your computer.', 'এমন পোর্টফোলিও, যা শুধু নিজের কম্পিউটারেই চলে।'], ['Numbers in a dashboard that nobody owns.', 'ড্যাশবোর্ডে এমন সংখ্যা রাখা, যার দায়িত্বে কেউ নেই।']],
            task: ['Take one number from your dashboard and write its way back to the source. Then let a friend start your project with the README only.', 'ড্যাশবোর্ডের একটি সংখ্যা নিয়ে সেটি কোথা থেকে এল, উৎস পর্যন্ত পুরো পথ লিখুন। তারপর বন্ধুকে শুধু README দেখে প্রজেক্টটি চালাতে দিন।'], link: 'dlai',
            quiz: [{ q: ['What does lineage answer?', 'Lineage কোন প্রশ্নের উত্তর দেয়?'], right: ['Where a number comes from', 'সংখ্যাটি কোথা থেকে এল'], wrong: [['Who is the best analyst', 'সেরা analyst কে'], ['How to draw a pie', 'Pie কীভাবে আঁকে']], why: ['And also what depends on it.', 'আর কী কী এর ওপর নির্ভর করে, তা-ও।'] },
                { q: ['The nightly file is missing. A good pipeline', 'রাতের ফাইল আসেনি। ভালো পাইপলাইন'], right: ['raises an alarm and shows the old date', 'অ্যালার্ম দেয়, পুরোনো তারিখটি দেখায়'], wrong: [['shows 0 as sales', 'বিক্রি ০ দেখায়'], ['says nothing', 'কিছু বলে না']], why: ['Readers see how old the number is.', 'পাঠক বোঝেন সংখ্যাটি কত পুরোনো।'] }] }
    ]
});
