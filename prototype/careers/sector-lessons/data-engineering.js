// Lessons of the data-engineering sector. Format: careers/sector-lessons.js.
SectorLessons.add('data-engineering', {
    'sql-and-profiling': [
        { id: 'profiling', title: ['Meet the data before you trust it', 'বিশ্বাসের আগে data-কে চিনুন'], min: 20,
            idea: [['A new table is a stranger. Ask it five questions: how many rows, which columns have gaps, is the key really unique, what are the smallest and largest values, how many rows per day? Ten minutes now save a wrong report later.', 'নতুন table অচেনা মানুষের মতো। পাঁচটি প্রশ্ন করুন: কত সারি, কোন কলামে ফাঁক, key কি সত্যিই একবার করে, সবচেয়ে ছোট আর বড় মান কত, দিনে কত সারি? এখনকার দশ মিনিট পরের ভুল report বাঁচায়।'],
                ['Write the answers down, because next month they are your comparison. If there were always 40,000 rows a day and today there are 900, something is broken before you, not in your code. And ask the people who fill in the data: they know why 9999 stands there.', 'উত্তরগুলো লিখে রাখুন, আগামী মাসে এগুলোর সঙ্গেই মেলাবেন। রোজ ৪০,০০০ সারি আসত, আজ ৯০০, মানে সমস্যা আপনার আগের ধাপে, আপনার code-এ নয়। আর যাঁরা data লেখেন তাঁদের জিজ্ঞেস করুন: 9999 কেন লেখা, তাঁরা জানেন।']],
            example: { code: `SELECT count(*)                                  AS rows,
       count(DISTINCT trip_id)                   AS trips,
       count(*) FILTER (WHERE fare IS NULL)      AS no_fare,
       min(fare), max(fare), min(started_at), max(started_at)
FROM raw_trips;

rows   trips  no_fare  min    max    min date     max date
41200  41050      320  -50   99999   1970-01-01   2031-05-02`, note: ['Five warnings in one line: doubles, gaps, a negative fare, 99999 and two impossible dates.', 'এক লাইনে পাঁচ সতর্কতা: দুবার থাকা, ফাঁক, ঋণাত্মক ভাড়া, 99999 আর দুটি অসম্ভব তারিখ।'] },
            mistakes: [['Beginning with the pipeline before looking at a single row.', 'একটি সারিও না দেখে pipeline শুরু করা।'], ['Correcting strange values silently.', 'অদ্ভুত মান চুপচাপ ঠিক করে দেওয়া।']],
            task: ['Profile a public table with these five questions. Write three questions for the people who made it.', 'খোলা একটি table-কে এই পাঁচ প্রশ্ন করুন। যাঁরা বানিয়েছেন তাঁদের জন্য তিনটি প্রশ্ন লিখুন।'], link: 'tlc',
            quiz: [{ q: ['41,200 rows, 41,050 different ids. What does it mean?', '৪১,২০০ সারি, আলাদা id ৪১,০৫০। মানে কী?'], right: ['Some ids appear more than once', 'কিছু id একাধিকবার আছে'], wrong: [['150 rows are lost', '১৫০ সারি হারিয়েছে'], ['All is fine', 'সব ঠিক']], why: ['The id is not a safe key yet.', 'Id এখনো নিরাপদ key নয়।'] },
                { q: ['Date 1970-01-01 usually means', '1970-01-01 তারিখ মানে সাধারণত'], right: ['an empty time turned into 0', 'ফাঁকা সময় ০ হয়ে গেছে'], wrong: [['a very old trip', 'খুব পুরোনো trip'], ['a holiday', 'ছুটির দিন']], why: ['Computers count time from there.', 'কম্পিউটার সময় গোনে সেখান থেকে।'] }] },
        { id: 'sql-for-engineers', title: ['SQL patterns of a data engineer', 'Data engineer-এর SQL ছাঁচ'], min: 30,
            idea: [['Three patterns come back every week. Keep the newest version of each key: ROW_NUMBER and take 1. Find what changed since the time before: LAG. Compare two tables: a FULL JOIN that shows what is missing on each side.', 'তিনটি ছাঁচ প্রতি সপ্তাহেই লাগে। প্রতি key-র নতুনটি রাখা: ROW_NUMBER, তারপর ১ নেওয়া। আগেরবারের তুলনায় কী বদলেছে: LAG। দুটি table মেলানো: FULL JOIN, কোন পাশে কী নেই দেখায়।'],
                ['Write long queries as steps with WITH. Each step has a name and can be looked at alone. Always give a full order: if two rows have the same time, add the id, otherwise the result changes from run to run.', 'লম্বা query WITH দিয়ে ধাপে ধাপে লিখুন। প্রতি ধাপের নাম থাকে, আলাদা করে দেখা যায়। সব সময় পুরো ক্রম দিন: দুটি সারির সময় এক হলে id-ও যোগ করুন, না হলে প্রতিবার ফল বদলাবে।']],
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
            mistakes: [['SELECT DISTINCT as a cure for all doubles. It hides the reason.', 'সব দ্বিগুণের ওষুধ হিসেবে SELECT DISTINCT। এতে কারণ ঢাকা পড়ে।'], ['ORDER BY only the day when there are many rows per day.', 'দিনে অনেক সারি, অথচ ORDER BY শুধু দিন দিয়ে।']],
            task: ['Make two tables with ten rows, change three things in one, and find all three with one query.', 'দশ সারির দুটি table বানান, একটিতে তিনটি জিনিস বদলান, এক query-তে তিনটিই খুঁজুন।'], link: 'pgagg',
            quiz: [{ q: ['How do you keep only the newest row per key?', 'প্রতি key-র নতুন সারিটি কীভাবে রাখবেন?'], right: ['ROW_NUMBER by time, take 1', 'সময় ধরে ROW_NUMBER, ১ নেওয়া'], wrong: ['SELECT DISTINCT', 'LIMIT 1'], why: ['LIMIT 1 gives one row in all, not per key.', 'LIMIT 1 মোট একটি দেয়, প্রতি key-তে নয়।'] },
                { q: ['Which join shows gaps on both sides?', 'কোন join দুই পাশের ফাঁক দেখায়?'], right: 'FULL JOIN', wrong: ['INNER JOIN', 'CROSS JOIN'], why: ['It keeps rows without a partner from both.', 'দুই পাশেরই জোড়াহীন সারি রাখে।'] }] },
        { id: 'python-for-data', title: ['Python that fails loudly', 'জোরে জানিয়ে থামে এমন Python'], min: 25,
            idea: [['Your scripts fetch from an API, turn text into types and write a file. The most important quality: when something is wrong, they stop with a clear message. A script that ends with "ok" and wrote nothing is worse than one that crashes.', 'আপনার script API থেকে আনে, লেখাকে ঠিক type-এ বদলায়, ফাইল লেখে। সবচেয়ে জরুরি গুণ: ভুল হলে পরিষ্কার বার্তা দিয়ে থামা। “ok” বলে শেষ হয়েছে, অথচ কিছুই লেখেনি, এমন script crash-এর চেয়েও খারাপ।'],
                ['With an API: always a timeout, follow the pages until the end, wait when 429 comes, and save the raw answer before you change it. Read large files piece by piece. Settings and passwords come from environment variables.', 'API-এর বেলায়: সব সময় timeout, শেষ পর্যন্ত সব পাতা, 429 এলে অপেক্ষা, আর বদলানোর আগে raw উত্তর সেভ। বড় ফাইল টুকরো টুকরো করে পড়ুন। Setting আর password আসে environment variable থেকে।']],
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
    raise RuntimeError(f"only {len(rows)} rows, expected about 40000")`, note: ['The last check would have found the day with 900 rows.', 'শেষ পরীক্ষাটি ৯০০ সারির দিনটি ধরে ফেলত।'] },
            mistakes: [['except: pass.', 'except: pass লেখা।'], ['Reading only the first page and not noticing it.', 'শুধু প্রথম পাতা পড়া, আর টের না পাওয়া।']],
            task: ['Write a script for a public API that saves the raw answer and a clean CSV. Switch the internet off in the middle.', 'খোলা একটি API-র script লিখুন, raw উত্তর আর পরিষ্কার CSV দুটিই রাখে। মাঝখানে internet বন্ধ করুন।'], link: 'dezc',
            quiz: [{ q: ['What does raise_for_status() do with a 500?', '500 এলে raise_for_status() কী করে?'], right: ['It stops with an error', 'Error দিয়ে থামে'], wrong: [['It tries again', 'আবার চেষ্টা করে'], ['Nothing', 'কিছু না']], why: ['So no error page is saved as data.', 'তাই error পাতা data হিসেবে জমা হয় না।'] },
                { q: ['Which script is most dangerous?', 'কোন script সবচেয়ে বিপজ্জনক?'], right: ['Says ok and wrote nothing', '“ok” বলে, কিছুই লেখেনি'], wrong: [['Crashes with a message', 'বার্তা দিয়ে crash করে'], ['Runs for two minutes', 'দুই মিনিট চলে']], why: ['Nobody looks for the mistake.', 'কেউ ভুল খুঁজতে যায় না।'] }] },
        { id: 'docker-git-linux', title: ['Linux, Git and Docker for pipelines', 'Pipeline-এর Linux, Git ও Docker'], min: 25,
            idea: [['Pipelines run on servers, at night, without you. So you should move safely in a Linux shell: look at a log, find a process, check the disk. Git keeps every version of code and SQL. Docker packs the program with its libraries, so it runs there as it does here.', 'Pipeline চলে server-এ, রাতে, আপনাকে ছাড়া। তাই Linux shell-এ সহজে চলতে শিখুন: log দেখা, process খোঁজা, disk দেখা। Git code আর SQL-এর প্রতিটি version রাখে। Docker প্রোগ্রামকে library-সহ বেঁধে দেয়, তাই এখানে যেমন, সেখানেও তেমন চলে।'],
                ['Data does not belong in the image and not in Git, but in a volume or a store. With compose you start a database and your job together, and a newcomer needs one command. Many companies write the cloud parts down as code too, with Terraform.', 'Data image বা Git-এ নয়, থাকবে volume বা store-এ। Compose দিয়ে database আর কাজটি একসঙ্গে চালু হয়, নতুন কারও লাগে এক command। অনেক কোম্পানি cloud-এর অংশগুলোও code হিসেবে লেখে, Terraform দিয়ে।']],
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

df -h        tail -f load.log        ps aux | grep load`, note: ['Without the healthcheck, load starts before the database can answer.', 'healthcheck না থাকলে database সাড়া দেওয়ার আগেই load শুরু হয়ে যায়।'] },
            mistakes: [['A 2 GB CSV in Git.', 'Git-এ ২ GB-র CSV।'], ['docker compose down -v. The -v deletes the data too.', 'docker compose down -v চালানো। -v data-ও মুছে দেয়।']],
            task: ['Write the compose file for a database and your script. Delete the containers and start again. Is the data still there?', 'Database আর script-এর compose ফাইল লিখুন। Container মুছে আবার চালান। Data কি আছে?'], link: 'dockerpg',
            quiz: [{ q: ['Where does database data live with Docker?', 'Docker-এ database-এর data কোথায় থাকে?'], right: ['In a volume', 'Volume-এ'], wrong: [['In the image', 'Image-এ'], ['In Git', 'Git-এ']], why: ['It stays when the container is replaced.', 'Container বদলালেও থাকে।'] },
                { q: ['Which command shows free disk space?', 'Disk-এর খালি জায়গা কোন command দেখায়?'], right: 'df -h', wrong: ['tail -f', 'git log'], why: ['A full disk stops many pipelines.', 'Disk ভরে গেলে অনেক pipeline থেমে যায়।'] }] }
    ],
    loading: [
        { id: 'etl-elt', title: ['ETL, ELT and three layers', 'ETL, ELT ও তিনটি স্তর'], min: 20,
            idea: [['ETL cleans first and loads then. ELT loads raw and cleans inside the warehouse. Today ELT is common, because storage is cheap, and above all because you can start again from raw when a rule was wrong.', 'ETL আগে পরিষ্কার করে, পরে জমা দেয়। ELT raw জমা দেয়, পরিষ্কার করে warehouse-এর ভেতরে। এখন ELT বেশি চলে, কারণ জায়গা সস্তা, আর সবচেয়ে বড় কথা, নিয়ম ভুল হলে raw থেকে আবার শুরু করা যায়।'],
                ['Three layers keep order. Raw: as it came, nobody changes it, with time and source. Clean: right types, no doubles, one name for each thing. Mart: tables made for one use, such as the sales report. People read only from the last.', 'তিনটি স্তরে সব গোছানো থাকে। Raw: যেমন এসেছে তেমন, কেউ বদলায় না, সঙ্গে সময় ও উৎস। Clean: ঠিক type, দুবার নেই, প্রতি জিনিসের এক নাম। Mart: এক কাজের জন্য বানানো table, যেমন বিক্রির report। মানুষ পড়ে শুধু শেষেরটি থেকে।']],
            example: { code: `raw_trips      "700 tk" | " sylhet" | 05/01/2027 | file=a.csv | loaded_at
clean_trips    700      | Sylhet    | 2027-01-05 | trip_id unique
mart_daily     2027-01-05 | Sylhet | 212 trips | 148,400 taka

March: "tk" was once dollars!
-> correct the rule, build clean and mart again from raw`, note: ['Without raw the wrong numbers of three months could not be repaired.', 'Raw না থাকলে তিন মাসের ভুল সংখ্যা ঠিক করাই যেত না।'] },
            mistakes: [['Reports that read directly from raw.', 'সরাসরি raw থেকে পড়া report।'], ['Keeping personal data in raw for ever.', 'Raw-তে মানুষের তথ্য চিরকাল রাখা।']],
            task: ['Draw the three layers for a school: marks, attendance, fees. Which table does the head teacher read?', 'একটি স্কুলের তিন স্তর আঁকুন: নম্বর, হাজিরা, বেতন। প্রধান শিক্ষক কোন table পড়েন?'], link: 'dezc',
            quiz: [{ q: ['The greatest advantage of keeping raw?', 'Raw রাখার সবচেয়ে বড় লাভ?'], right: ['You can build everything again', 'সবকিছু আবার বানানো যায়'], wrong: [['It is prettier', 'দেখতে সুন্দর'], ['Reports are faster', 'Report দ্রুত']], why: ['Rules turn out to be wrong later.', 'নিয়ম যে ভুল, তা পরে ধরা পড়ে।'] },
                { q: ['Where does the sales report read?', 'বিক্রির report কোথা থেকে পড়ে?'], right: 'Mart', wrong: ['Raw', ['From the CSV', 'CSV থেকে']], why: ['It was made for exactly that.', 'এটি ঠিক সে জন্যই বানানো।'] }] },
        { id: 'full-incremental', title: ['Copy all, or only what is new?', 'সব কপি, না শুধু নতুনটুকু?'], min: 25,
            idea: [['Full: replace the whole table each time. Simple, always right, good for small tables. Incremental: only rows changed since the last saved point, the watermark. Quick, but with traps: deleted rows are not seen, and late rows can slip through.', 'Full: প্রতিবার পুরো table বদলে দেওয়া। সহজ, সব সময় ঠিক, ছোট table-এ ভালো। Incremental: শুধু শেষ সেভ করা জায়গার পরের বদল। দ্রুত, তবে ফাঁদ আছে: মোছা সারি চোখে পড়ে না, দেরিতে আসা সারি বাদ পড়তে পারে।'],
                ['So go back a little each time, for example one hour before the last point, and let the upsert take care of the doubles. Save the new point only after the data is safely stored. For all changes, deletions too, there is CDC, which reads the log of the database.', 'তাই প্রতিবার একটু পেছন থেকে শুরু করুন, যেমন শেষ জায়গার এক ঘণ্টা আগে, দুবার আসা সারি upsert সামলাবে। Data নিরাপদে জমার পরেই নতুন জায়গা সেভ করুন। মোছাসহ সব বদলের জন্য আছে CDC, যা database-এর log পড়ে।']],
            example: { code: `last point: 2027-01-05 02:00

SELECT * FROM trips
WHERE updated_at >= timestamp '2027-01-05 02:00' - interval '1 hour'
ORDER BY updated_at;

1  read      3,120 rows
2  upsert    3,120 rows   (118 already known)
3  only now  last point = max(updated_at) of these rows

Every Sunday: full copy, compare the counts`, note: ['If step 2 fails, the point stays and the next run repeats everything.', 'দ্বিতীয় ধাপ ব্যর্থ হলে জায়গাটি আগেরটিই থাকে, পরেরবার সব আবার হয়।'] },
            mistakes: [['Saving the point before the data.', 'Data-র আগেই জায়গা সেভ করা।'], ['Taking "now" as the new point instead of the newest row.', 'নতুনতম সারির বদলে “এখন”-কে নতুন জায়গা ধরা।']],
            task: ['Write an incremental load with overlap. Then stop it between step 1 and 3 and start again.', 'একটু পেছন থেকে নেওয়া incremental load লিখুন। তারপর ১ আর ৩ নম্বর ধাপের মাঝে থামিয়ে আবার চালান।'], link: 'pgupd',
            quiz: [{ q: ['A row is deleted in the source. The incremental load by updated_at', 'উৎসে একটি সারি মোছা হলো। updated_at ধরে incremental load'], right: ['does not notice it', 'তা টের পায় না'], wrong: [['deletes it too', 'সেটিও মোছে'], ['stops', 'থেমে যায়']], why: ['A row that is gone cannot be read.', 'যে সারি নেই তা পড়া যায় না।'] },
                { q: ['When do you save the new point?', 'নতুন জায়গা কখন সেভ করবেন?'], right: ['After the data is stored', 'Data জমা হওয়ার পরে'], wrong: [['At the start', 'শুরুতে'], ['Once a year', 'বছরে একবার']], why: ['Otherwise a crash leaves a hole.', 'না হলে crash-এ ফাঁক থেকে যায়।'] }] },
        { id: 'idempotent-upsert', title: ['Run twice, same result', 'দুবার চালালেও একই ফল'], min: 25,
            idea: [['Every job will one day run twice: a restart, a double click, a network break. Idempotent means that the second run changes nothing. INSERT alone is not, it makes doubles. An upsert is: update if the key exists, insert if not.', 'একদিন না একদিন প্রতিটি কাজ দুবার চলবে: restart, দুবার click, network কাটা। Idempotent মানে দ্বিতীয়বার চললেও কিছু বদলায় না। শুধু INSERT তা নয়, দুবার হয়ে যায়। Upsert তা-ই: key থাকলে বদলাও, না থাকলে ঢোকাও।'],
                ['The other way for daily data: delete the day and write it again, both in one transaction. Never use "add 5 to the total". And make the file name follow from the day, not from the time of the run, so that a second run overwrites and does not add.', 'দিনের data-র আরেক উপায়: সেই দিন মুছে আবার লেখা, দুটিই এক transaction-এ। “মোটে ৫ যোগ করো” কখনো নয়। ফাইলের নাম হোক দিন থেকে, চালানোর সময় থেকে নয়। তাহলে দ্বিতীয়বার আগেরটির ওপর লেখে, নতুন যোগ হয় না।']],
            example: { code: `INSERT INTO clean_trips (trip_id, fare, updated_at)
SELECT trip_id, fare, updated_at FROM batch
ON CONFLICT (trip_id) DO UPDATE
SET fare = EXCLUDED.fare, updated_at = EXCLUDED.updated_at
WHERE clean_trips.updated_at < EXCLUDED.updated_at;

BEGIN;
DELETE FROM mart_daily WHERE day = '2027-01-05';
INSERT INTO mart_daily SELECT ... WHERE day = '2027-01-05';
COMMIT;`, note: ['The last WHERE stops an old file from overwriting newer data.', 'শেষের WHERE পুরোনো ফাইলকে নতুন data-র ওপর লিখতে দেয় না।'] },
            mistakes: [['Two rows with the same key in one batch. PostgreSQL then refuses the upsert.', 'এক batch-এ একই key-র দুটি সারি। PostgreSQL তখন upsert নেয় না।'], ['DELETE and INSERT without a transaction.', 'Transaction ছাড়া DELETE আর INSERT।']],
            task: ['Run your load three times and compare the count and the sum after each run.', 'আপনার load তিনবার চালান, প্রতিবার সারির সংখ্যা আর যোগফল মেলান।'], link: 'pgupd',
            quiz: [{ q: ['Which one is idempotent?', 'কোনটি idempotent?'], right: ['Set the total to 500', 'মোট = ৫০০ বসাও'], wrong: [['Add 500 to the total', 'মোটে ৫০০ যোগ করো'], ['Insert another row', 'আরেকটি সারি ঢোকাও']], why: ['Twice 500 is still 500.', 'দুবার ৫০০ বসালেও ৫০০।'] },
                { q: ['Good file name for the day\'s export?', 'দিনের export-এর ভালো নাম?'], right: 'trips_2027-01-05.parquet', wrong: ['trips_new_final2.parquet', 'trips_run_14h32.parquet'], why: ['The second run writes the same file.', 'দ্বিতীয়বারও একই ফাইলে লেখে।'] }] }
    ],
    warehouse: [
        { id: 'facts-dimensions', title: ['Facts, dimensions and the grain', 'Fact, dimension ও grain'], min: 25,
            idea: [['A warehouse is built for questions, not for orders. In the middle stands the fact table with events and numbers. Around it stand dimensions that describe: date, product, shop, customer. It looks like a star, and every question is a join and a sum.', 'Warehouse বানানো হয় প্রশ্নের জন্য, order নেওয়ার জন্য নয়। মাঝে fact table, তাতে ঘটনা আর সংখ্যা। চারপাশে dimension, যা বর্ণনা দেয়: তারিখ, পণ্য, দোকান, গ্রাহক। দেখতে তারার মতো, আর প্রতিটি প্রশ্ন মানে একটি join আর একটি যোগফল।'],
                ['Decide the grain first, in one sentence: "one row is one product on one receipt". Never mix grains in one table. Choose the finest you have, from it you can always sum up. A date table sounds silly and is gold: weekend, Eid, school holidays, financial year.', 'সবার আগে grain ঠিক করুন, এক বাক্যে: “এক সারি মানে এক রসিদের এক পণ্য”। এক table-এ দুই রকম grain মেশাবেন না। যত সূক্ষ্ম পান তত নিন, সেখান থেকে যোগ করা যায়ই। তারিখের table শুনতে অদ্ভুত, কাজে সোনা: ছুটির দিন, ঈদ, স্কুল বন্ধ, অর্থবছর।']],
            example: { code: `        dim_date          dim_product
              \\            /
               fact_sales          one row = one product on one receipt
              /   quantity \\
        dim_shop  amount   dim_customer

SELECT d.is_ramadan, p.category, SUM(f.amount)
FROM fact_sales f
JOIN dim_date d    ON d.date_key = f.date_key
JOIN dim_product p ON p.product_key = f.product_key
GROUP BY 1, 2;`, note: ['A new question usually needs another column in GROUP BY and no new table.', 'নতুন প্রশ্নে সাধারণত GROUP BY-তে আরেকটি কলামই লাগে, নতুন table নয়।'] },
            mistakes: [['Delivery fee per receipt in a table per product. It is counted several times.', 'পণ্যপ্রতি সারির table-এ রসিদপ্রতি delivery fee। কয়েকবার গোনা হয়।'], ['A percentage as a fact. Store both numbers.', 'শতাংশকে fact হিসেবে রাখা। দুটি সংখ্যাই রাখুন।']],
            task: ['Draw a star for a hospital, a bus company or a school. Write the grain first.', 'হাসপাতাল, বাস কোম্পানি বা স্কুলের জন্য star আঁকুন। আগে grain লিখুন।'], link: 'kimball',
            quiz: [{ q: ['Which column belongs in the fact table?', 'কোন কলাম fact table-এ থাকবে?'], right: ['Amount paid', 'কত টাকা দেওয়া হলো'], wrong: [['Colour of the product', 'পণ্যের রং'], ['Name of the shop', 'দোকানের নাম']], why: ['It is a number of the event.', 'এটি ঘটনার সংখ্যা।'] },
                { q: ['What is decided first?', 'সবার আগে কী ঠিক হয়?'], right: ['What one row means', 'এক সারি মানে কী'], wrong: [['The colours of the report', 'Report-এর রং'], ['The server', 'Server']], why: ['Everything else depends on it.', 'বাকি সব এর ওপর নির্ভর করে।'] }] },
        { id: 'history-scd', title: ['Keep the history: type 2', 'ইতিহাস রাখা: type 2'], min: 25,
            idea: [['Rina moves from Dhaka to Sylhet. If you overwrite the city, last year\'s sales move to Sylhet as well, and the old report no longer fits. Type 1 overwrites, good for spelling mistakes. Type 2 closes the old row and adds a new one.', 'রিনা ঢাকা থেকে সিলেটে গেলেন। শহরটি বদলে লিখলে গত বছরের বিক্রিও সিলেটে চলে যায়, পুরোনো report আর মেলে না। Type 1 মানে ওপরে লেখা, বানান ভুলের জন্য ভালো। Type 2 পুরোনো সারি বন্ধ করে নতুন একটি যোগ করে।'],
                ['Each version has a time from and to and its own key. The sale takes the key that was valid on its day. Let one interval end exactly where the next begins, and compare with >= from and < to, or there are gaps and doubles at midnight.', 'প্রতি version-এর শুরু ও শেষ সময় আর নিজের key থাকে। বিক্রি নেয় সেদিন চালু থাকা key। একটির শেষ যেখানে, পরেরটির শুরু ঠিক সেখানে রাখুন, আর >= শুরু ও < শেষ দিয়ে মেলান, না হলে মধ্যরাতে ফাঁক বা দ্বিগুণ হয়।']],
            example: { code: `key  customer  city     valid_from   valid_to     current
 1   Rina      Dhaka    2025-01-01   2027-01-10   no
 2   Rina      Sylhet   2027-01-10   9999-12-31   yes

SELECT f.*, c.key
FROM sales f JOIN dim_customer c
  ON c.customer = f.customer
 AND f.sold_at >= c.valid_from AND f.sold_at < c.valid_to;

sale of 2026-12-24 -> key 1, Dhaka      sale of 2027-01-10 -> key 2, Sylhet`, note: ['The year 9999 stands for "until further notice" and keeps the query simple.', '৯৯৯৯ সাল মানে “পরবর্তী বদল পর্যন্ত”, এতে query সহজ থাকে।'] },
            mistakes: [['BETWEEN from AND to. On the day of the move both rows fit.', 'BETWEEN from AND to। বদলের দিনে দুটি সারিই মেলে।'], ['History for each column, also for the last login.', 'সব কলামের ইতিহাস রাখা, শেষ login-এরও।']],
            task: ['Do the lab. Then write the SQL that closes the old row and adds the new one in one transaction.', 'Lab-টি করুন। তারপর এক transaction-এ পুরোনো সারি বন্ধ আর নতুনটি যোগ করার SQL লিখুন।'], link: 'kimball',
            quiz: [{ q: ['A name was misspelt. Which type?', 'নামের বানান ভুল ছিল। কোন type?'], right: ['Type 1, overwrite', 'Type 1, ওপরে লেখা'], wrong: [['Type 2, keep both', 'Type 2, দুটিই রাখা'], ['Delete the customer', 'গ্রাহক মোছা']], why: ['The wrong spelling was never true.', 'ভুল বানানটি কখনোই সত্যি ছিল না।'] },
                { q: ['Why does the sale store key 1 and not "Rina"?', 'বিক্রিতে “রিনা” নয়, key 1 রাখা হয় কেন?'], right: ['It points to Rina as she was then', 'সেটি তখনকার রিনাকে দেখায়'], wrong: [['It is shorter to say', 'বলতে ছোট'], ['Names are secret', 'নাম গোপন']], why: ['So old reports stay the same.', 'তাই পুরোনো report বদলায় না।'] }] },
        { id: 'fan-out', title: ['The join that doubles money', 'যে join টাকা দ্বিগুণ করে'], min: 20,
            idea: [['A receipt has 3 products and 2 payments. Join both to the receipt and you get 3 × 2 = 6 rows. Now each product counts twice and each payment three times. No error, no warning, only wrong money. This is fan-out.', 'এক রসিদে ৩টি পণ্য আর ২টি payment। দুটিই রসিদের সঙ্গে join করলে ৩ × ২ = ৬ সারি। এখন প্রতিটি পণ্য দুবার, প্রতিটি payment তিনবার গোনা হয়। Error নেই, সতর্কতা নেই, শুধু টাকার হিসাব ভুল। এর নাম fan-out।'],
                ['The rule: never join two "many" sides directly. Sum each one first to one row per receipt, then join. And build a check: the total in the mart must be equal to the total in the source, to the last taka.', 'নিয়ম: দুটি “অনেক” পাশ সরাসরি join নয়। প্রতিটিকে আগে রসিদপ্রতি এক সারিতে যোগ করুন, তারপর join। আর একটি পরীক্ষা রাখুন: mart-এর মোট আর উৎসের মোট শেষ টাকা পর্যন্ত মিলতে হবে।']],
            example: { code: `items: 100, 200, 300 = 600        payments: 400, 200 = 600

WRONG   receipt JOIN items JOIN payments    6 rows
        SUM(item) = 1200    SUM(payment) = 1800

RIGHT
WITH i AS (SELECT receipt_id, SUM(amount) AS sold FROM items GROUP BY 1),
     p AS (SELECT receipt_id, SUM(amount) AS paid FROM payments GROUP BY 1)
SELECT receipt_id, sold, paid, sold - paid AS open
FROM i FULL JOIN p USING (receipt_id);       600   600   0`, note: ['SUM(DISTINCT amount) is no cure: two real payments of 200 would become one.', 'SUM(DISTINCT amount) সমাধান নয়: ২০০ টাকার সত্যিকারের দুটি payment একটি হয়ে যেত।'] },
            mistakes: [['Repairing it with DISTINCT.', 'DISTINCT দিয়ে সারানো।'], ['Not comparing the total with the source.', 'উৎসের সঙ্গে মোট না মেলানো।']],
            task: ['Build the example with your own numbers and cause the error on purpose. Then write the check.', 'নিজের সংখ্যায় উদাহরণটি বানিয়ে ইচ্ছা করে ভুলটি করুন। তারপর পরীক্ষাটি লিখুন।'], link: 'duck',
            quiz: [{ q: ['4 items and 3 payments of one receipt, joined directly. Rows?', 'এক রসিদের ৪ পণ্য ও ৩ payment সরাসরি join। কয় সারি?'], right: '12', wrong: ['7', '4'], why: ['Each with each.', 'প্রতিটির সঙ্গে প্রতিটি।'] },
                { q: ['The safe way?', 'নিরাপদ উপায়?'], right: ['Sum first, then join', 'আগে যোগ, পরে join'], wrong: [['Join first, then DISTINCT', 'আগে join, পরে DISTINCT'], ['Take the average', 'গড় নেওয়া']], why: ['Then there is one row per receipt.', 'তখন রসিদপ্রতি এক সারি থাকে।'] }] }
    ],
    orchestration: [
        { id: 'dags', title: ['Tasks that wait for each other', 'একে অন্যের অপেক্ষায় থাকা কাজ'], min: 25,
            idea: [['A pipeline is a plan: fetch, then clean, then two reports. As a drawing this is a DAG: arrows in one direction, no circles. A tool such as Airflow or Kestra starts it on time, tries again after an error, tells you, and shows which step failed.', 'Pipeline হলো একটি পরিকল্পনা: আনো, তারপর পরিষ্কার, তারপর দুটি report। আঁকলে এটি DAG: তীর একদিকে, চক্র নেই। Airflow বা Kestra-র মতো টুল সময়মতো চালায়, ভুল হলে আবার চেষ্টা করে, আপনাকে জানায়, কোন ধাপে ভুল তা দেখায়।'],
                ['Cut tasks so that each can be repeated alone. Retry helps against a short network break, not against wrong code. Do not heavy work inside the tool, let it start the work elsewhere. For one small job a simple cron with a message on failure is enough.', 'কাজ এমনভাবে ভাগ করুন যেন প্রতিটি আলাদা করে আবার চালানো যায়। Retry ছোট network-সমস্যায় কাজ দেয়, ভুল code-এ নয়। টুলের ভেতরে ভারী কাজ নয়, সে শুধু অন্য জায়গায় কাজ শুরু করাবে। ছোট একটি কাজে cron আর ব্যর্থ হলে বার্তা, এটুকুই যথেষ্ট।']],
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

fetch ok -> clean FAILED (3 tries) -> report not started`, note: ['The report of yesterday stays. Better old than wrong.', 'গতকালের report থেকে যায়। ভুলের চেয়ে পুরোনো ভালো।'] },
            mistakes: [['One giant task that does everything.', 'সব করে এমন একটি বিশাল কাজ।'], ['Using now() inside instead of the day of the run.', 'ভেতরে run-এর দিনের বদলে now() ব্যবহার করা।']],
            task: ['Write a DAG with three steps for your script. Let the middle one fail and look at what happens.', 'আপনার script-এর তিন ধাপের DAG লিখুন। মাঝেরটি ব্যর্থ করিয়ে দেখুন কী হয়।'], link: 'afbase',
            quiz: [{ q: ['Clean fails. What should the report do?', 'Clean ব্যর্থ। Report কী করবে?'], right: ['Not start', 'শুরুই হবে না'], wrong: [['Run with half of the data', 'অর্ধেক data দিয়ে চলবে'], ['Delete the old one', 'পুরোনোটি মুছবে']], why: ['It waits for clean.', 'এটি clean-এর অপেক্ষায় থাকে।'] },
                { q: ['What may a DAG never have?', 'DAG-এ কী থাকতে পারে না?'], right: ['A circle', 'চক্র'], wrong: [['Two arrows', 'দুটি তীর'], ['A name', 'নাম']], why: ['Otherwise each waits for the other for ever.', 'না হলে একে অন্যের অপেক্ষায় চিরকাল বসে থাকে।'] }] },
        { id: 'data-tests', title: ['Tests for data', 'Data-র test'], min: 25,
            idea: [['Code can be right and the data wrong: a partner sends an empty file, a column has a new name. So test the data in each run. The basic five: key unique, important columns not empty, values from the allowed list, the partner row exists, the row count is normal.', 'Code ঠিক, তবু data ভুল হতে পারে: কেউ খালি ফাইল পাঠাল, কলামের নাম বদলে গেল। তাই প্রতিবার data-ও পরীক্ষা করুন। মূল পাঁচটি: key একবার করে, জরুরি কলাম খালি নয়, মান অনুমোদিত তালিকার, জোড়ার সারি আছে, সারির সংখ্যা স্বাভাবিক।'],
                ['Decide for each: stop or only warn? A double key stops, because money would be counted twice. 3 percent without a phone is a warning. Test before people see the table: write to a side table, check, then swap.', 'প্রতিটির জন্য ঠিক করুন: থামবে, না শুধু সতর্ক করবে? Key দুবার হলে থামুন, না হলে টাকা দুবার গোনা হবে। ৩ শতাংশের ফোন নেই, এটি সতর্কতা। মানুষ দেখার আগেই পরীক্ষা করুন: পাশের table-এ লিখুন, দেখুন, তারপর বদলে দিন।']],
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
HAVING count(*) NOT BETWEEN 20000 AND 80000`, note: ['Older dbt versions write "tests" and put the values without "arguments".', 'পুরোনো dbt-তে “tests” লেখা হয়, আর মানগুলো “arguments” ছাড়াই বসে।'] },
            mistakes: [['200 tests that warn every day. Nobody reads them.', 'রোজ সতর্ক করা ২০০টি test। কেউ পড়ে না।'], ['Testing after the report was sent.', 'Report পাঠানোর পরে পরীক্ষা করা।']],
            task: ['Write five tests for a table of yours. Put in a wrong row for each and see whether it is caught.', 'আপনার একটি table-এর পাঁচটি test লিখুন। প্রতিটির জন্য একটি ভুল সারি ঢুকিয়ে দেখুন ধরে কি না।'], link: 'gx',
            quiz: [{ q: ['The key appears twice in the sales table. What should happen?', 'বিক্রির table-এ key দুবার। কী হওয়া উচিত?'], right: ['Stop the pipeline', 'Pipeline থামা'], wrong: [['Nothing', 'কিছু না'], ['Send the report quickly', 'Report দ্রুত পাঠানো']], why: ['The money would be wrong.', 'টাকার হিসাব ভুল হতো।'] },
                { q: ['0 rows today, normally 40,000. Which test sees it?', 'আজ ০ সারি, সাধারণত ৪০,০০০। কোন test ধরবে?'], right: ['Row count is normal', 'সারির সংখ্যা স্বাভাবিক কি না'], wrong: [['Key is unique', 'Key একবার করে'], ['Not empty', 'খালি নয়']], why: ['An empty table passes the other two.', 'খালি table বাকি দুটিতে pass করে।'] }] },
        { id: 'dbt-models', title: ['Tables as code: dbt', 'Code হিসেবে table: dbt'], min: 25,
            idea: [['In dbt each table is a file with a SELECT. You write ref(\'clean_trips\') and not the name of the table, and dbt knows the order and draws the map. All files are in Git: who changed the rule for "late", when, and why?', 'dbt-তে প্রতিটি table মানে SELECT লেখা একটি ফাইল। Table-এর নামের বদলে লেখেন ref(\'clean_trips\'), তাই dbt ক্রম জানে, map-ও আঁকে। সব ফাইল থাকে Git-এ: “দেরি”-র নিয়ম কে, কবে, কেন বদলেছে?'],
                ['Build in small steps: staging cleans one source and only renames and converts, intermediate joins, marts are for people. A view costs nothing until it is read, a table is quick to read, an incremental model processes only the new part. Begin with views.', 'ছোট ধাপে বানান: staging একটি উৎস পরিষ্কার করে, শুধু নাম আর type ঠিক করে। intermediate join করে। mart মানুষের জন্য। view পড়ার আগে পর্যন্ত খরচ নেই, table পড়তে দ্রুত, incremental শুধু নতুন অংশ চালায়। শুরু করুন view দিয়ে।']],
            example: { code: `models/
  staging/stg_trips.sql          one source, names and types
  intermediate/int_trips_shop.sql
  marts/daily_sales.sql

-- marts/daily_sales.sql
{{ config(materialized='table') }}
SELECT day, city, SUM(fare) AS taka
FROM {{ ref('int_trips_shop') }}
GROUP BY day, city

dbt build --select stg_trips+      # this model and all after it`, note: ['dbt build runs the models and their tests in the right order.', 'dbt build ঠিক ক্রমে model আর তার test চালায়।'] },
            mistakes: [['The same rule for "late" in five files.', '“দেরি”-র একই নিয়ম পাঁচ ফাইলে লেখা।'], ['Writing the table name directly instead of ref.', 'ref-এর বদলে সরাসরি table-এর নাম লেখা।']],
            task: ['Turn one of your long queries into three models with ref. Draw the map before you let dbt draw it.', 'আপনার একটি লম্বা query-কে ref দিয়ে তিনটি model-এ ভাগ করুন। dbt আঁকার আগে নিজে map আঁকুন।'], link: 'dbtfund',
            quiz: [{ q: ['How does dbt know the order?', 'dbt ক্রম জানে কীভাবে?'], right: 'ref()', wrong: [['By the alphabet', 'বর্ণক্রমে'], ['You type numbers', 'নম্বর লিখে দেন']], why: ['Each ref is an arrow in the map.', 'প্রতিটি ref map-এর একটি তীর।'] },
                { q: ['What belongs in staging?', 'Staging-এ কী থাকবে?'], right: ['Names and types of one source', 'এক উৎসের নাম ও type ঠিক করা'], wrong: [['The final report', 'শেষ report'], ['Passwords', 'Password']], why: ['Joins and sums come later.', 'Join আর যোগ আসে পরে।'] }] },
        { id: 'backfill', title: ['Backfill: run the past again', 'Backfill: অতীত আবার চালানো'], min: 20,
            idea: [['You found an error in the rule of November. Now all days since then must be calculated again. This is easy if your tasks take the day as input and are idempotent. It is a nightmare if they use "today".', 'নভেম্বরের নিয়মে ভুল পেলেন। এখন তখন থেকে সব দিন আবার হিসাব করতে হবে। কাজগুলো দিনকে input হিসেবে নিলে আর idempotent হলে এটি সহজ। “আজ” ব্যবহার করলে দুঃস্বপ্ন।'],
                ['Plan it like an operation: one day as a trial, compare old and new, then a few days at a time, not 60 at once, or the source and your bill suffer. Tell the readers that numbers will change. Is the old raw data still there, and did it have the same columns then?', 'অপারেশনের মতো পরিকল্পনা করুন: আগে এক দিন, পুরোনো-নতুন মেলানো, তারপর একসঙ্গে কয়েক দিন। একবারে ৬০ দিন নয়, উৎস আর bill দুটিই কষ্ট পাবে। পাঠকদের বলুন সংখ্যা বদলাবে। পুরোনো raw data কি আছে? তখন কি একই কলাম ছিল?']],
            example: { code: `def build_day(day):                      # not: today()
    rows = read(f"raw/trips/{day}.parquet")
    replace_day("mart_daily", day, summarise(rows))

Plan
1  build_day("2026-11-03") into a test table   old 148,400  new 151,200  explained
2  message to the readers
3  5 days at a time, at night                  60 days = 12 nights
4  compare the sum of each month, write it down`, note: ['Let the everyday run go on meanwhile, with its own place in the queue.', 'এর মধ্যে রোজকার কাজটিও চলতে দিন, তার আলাদা জায়গায়।'] },
            mistakes: [['Starting with all days and then finding a second error.', 'সব দিন একসঙ্গে শুরু করে তারপর দ্বিতীয় ভুল পাওয়া।'], ['Changing past numbers without a word.', 'কিছু না বলে পুরোনো সংখ্যা বদলানো।']],
            task: ['Do the lab. Then change your script so that the day is an input, and build three past days.', 'Lab-টি করুন। তারপর script-এ দিনকে input করুন, আর আগের তিন দিন বানান।'], link: 'afpipe',
            quiz: [{ q: ['What makes a backfill easy?', 'কীসে backfill সহজ হয়?'], right: ['The day is an input', 'দিন একটি input'], wrong: [['The code uses today()', 'Code-এ today()'], ['There is no raw data', 'Raw data নেই']], why: ['The same code runs for each day.', 'একই code যেকোনো দিনের জন্য চলে।'] },
                { q: ['First step?', 'প্রথম ধাপ?'], right: ['One day, compared with the old result', 'এক দিন, আগের ফলের সঙ্গে মিলিয়ে'], wrong: [['All 60 days', '৬০ দিনই'], ['Delete the old reports', 'পুরোনো report মোছা']], why: ['A mistake is still cheap then.', 'তখন ভুলের দাম কম।'] }] }
    ],
    'big-data': [
        { id: 'columnar-files', title: ['Parquet: read only what you need', 'Parquet: যা দরকার শুধু তা-ই পড়া'], min: 20,
            idea: [['A CSV stores row after row. For the sum of one column the computer must read all fifty. Parquet stores each column apart, compressed, with its type and the smallest and largest value of each block. So a query reads only the needed columns and jumps over blocks that cannot fit.', 'CSV সারির পর সারি রাখে। এক কলামের যোগফলের জন্য পঞ্চাশটিই পড়তে হয়। Parquet প্রতিটি কলাম আলাদা রাখে, ছোট করে, type-সহ, আর প্রতি block-এর সবচেয়ে ছোট ও বড় মান লিখে। তাই query শুধু দরকারি কলাম পড়ে, মেলে না এমন block টপকে যায়।'],
                ['For single rows that change all the time, a normal database is better. CSV stays useful for exchange with people. On top of Parquet, table formats such as Iceberg or Delta add transactions and history: several can write, and you can look at yesterday.', 'এক এক করে বদলাতে থাকা সারির জন্য সাধারণ database ভালো। মানুষের সঙ্গে আদান-প্রদানে CSV এখনো কাজের। Parquet-এর ওপর Iceberg বা Delta-র মতো table format transaction আর ইতিহাস যোগ করে: কয়েকজন একসঙ্গে লেখেন, গতকালের অবস্থাও দেখা যায়।']],
            example: { code: `SELECT avg(fare) FROM 'trips.csv';        reads 2.0 GB
SELECT avg(fare) FROM 'trips.parquet';    reads 0.02 GB   (1 of 20 columns)

-- DuckDB, on your own laptop
COPY (SELECT * FROM 'trips.csv')
TO 'trips.parquet' (FORMAT parquet, COMPRESSION zstd);

Cloud price per TB read: the difference is your bill`, note: ['Sizes are an example. Measure with your own file.', 'মাপগুলো উদাহরণ। নিজের ফাইল দিয়ে মাপুন।'] },
            mistakes: [['SELECT * out of habit.', 'অভ্যাসে SELECT * লেখা।'], ['Opening Parquet in a text editor and calling it broken.', 'Text editor-এ Parquet খুলে নষ্ট ভাবা।']],
            task: ['Turn a large CSV into Parquet with DuckDB. Compare size and time of one query.', 'DuckDB দিয়ে বড় একটি CSV Parquet করুন। মাপ আর এক query-র সময় মেলান।'], link: 'duck',
            quiz: [{ q: ['Why is Parquet quick for sums?', 'যোগফলে Parquet দ্রুত কেন?'], right: ['Only the needed column is read', 'শুধু দরকারি কলাম পড়া হয়'], wrong: [['It has no types', 'এতে type নেই'], ['It is sorted by name', 'নাম ধরে সাজানো']], why: ['The other columns stay untouched.', 'বাকি কলাম ছোঁয়াই হয় না।'] },
                { q: ['What is better in a normal database?', 'সাধারণ database-এ কোনটি ভালো?'], right: ['Changing single rows all the time', 'বারবার এক সারি বদলানো'], wrong: [['Reading one column of a billion rows', 'শতকোটি সারির এক কলাম পড়া'], ['Nothing', 'কিছু না']], why: ['Parquet files are written as a whole.', 'Parquet ফাইল পুরোটা একবারে লেখা হয়।'] }] },
        { id: 'partitions-small-files', title: ['Folders that save work, and too many files', 'কাজ বাঁচানো folder, আর বেশি ফাইলের বিপদ'], min: 25,
            idea: [['Partitioning puts the rows of one day into one folder. A query for yesterday opens only this one. Choose a column that people filter by and that has few values: the day is good, the customer id terrible, because it makes a million folders.', 'Partition মানে এক দিনের সারি এক folder-এ। গতকালের query শুধু সেটিই খোলে। এমন কলাম বাছুন যা দিয়ে মানুষ বাছেন আর যার মান অল্প: দিন ভালো, গ্রাহকের id ভয়ানক, লাখ লাখ folder হয়ে যায়।'],
                ['A million tiny files are slow: opening costs more than reading. Aim at files of roughly 100 MB to 1 GB and join small ones regularly (compaction). For columns with many values, sort or cluster inside the partition, then the block statistics help.', 'লাখ লাখ ছোট ফাইল ধীর: পড়ার চেয়ে খুলতেই বেশি সময়। ফাইল মোটামুটি ১০০ MB থেকে ১ GB রাখুন, ছোটগুলো নিয়মিত জুড়ুন (compaction)। বেশি মানের কলাম partition-এর ভেতরে সাজান বা cluster করুন, তখন block-এর হিসাব কাজে লাগে।']],
            example: { code: `trips/day=2027-01-04/part-0.parquet   240 MB
trips/day=2027-01-05/part-0.parquet   251 MB

WHERE day = '2027-01-05'            opens 1 folder of 730
WHERE to_char(day,'MM') = '01'      may open all: the column is hidden

By day        730 folders x 240 MB                    good
By day, hour  17,520 folders x 10 MB                  small
By customer   900,000 folders x 0.2 MB                terrible`, note: ['Calculate before you decide: total size ÷ number of folders.', 'ঠিক করার আগে হিসাব করুন: মোট মাপ ÷ folder-এর সংখ্যা।'] },
            mistakes: [['Partitioning by three columns at once.', 'একসঙ্গে তিন কলামে partition।'], ['A stream that writes a file every second and nobody joins them.', 'প্রতি সেকেন্ডে ফাইল লেখা stream, আর কেউ সেগুলো জোড়ে না।']],
            task: ['Do the lab. Then plan the partitions for a table of 500 GB over two years that is read by day and city.', 'Lab-টি করুন। তারপর দুই বছরের ৫০০ GB-র table-এর partition ভাবুন, যা দিন ও শহর ধরে পড়া হয়।'], link: 'spark',
            quiz: [{ q: ['Best partition column?', 'Partition-এর ভালো কলাম?'], right: ['Day', 'দিন'], wrong: [['Phone number', 'ফোন নম্বর'], ['Receipt number', 'রসিদ নম্বর']], why: ['Few values, and people filter by it.', 'মান কম, আর মানুষ এটি দিয়েই বাছেন।'] },
                { q: ['73 GB in 730 days. Size per folder?', '৭৩০ দিনে ৭৩ GB। প্রতি folder-এ?'], right: '100 MB', wrong: ['10 MB', '1 GB'], why: ['73,000 MB / 730.', '৭৩,০০০ MB / ৭৩০।'] }] },
        { id: 'spark-shuffle', title: ['Spark and the expensive shuffle', 'Spark ও দামি shuffle'], min: 30,
            idea: [['Spark cuts data into parts and lets many machines work. Filtering and converting happen on each machine alone. Joins and groupings need equal keys in one place, so data travels through the network. This is the shuffle, and it is nearly always the slow part.', 'Spark data টুকরো করে অনেক machine-কে কাজ দেয়। বাছা আর বদলানো প্রতি machine একাই করে। Join আর group-এ একই key এক জায়গায় লাগে, তাই data network দিয়ে ঘোরে। এটিই shuffle, আর প্রায় সব সময় ধীর অংশ এটিই।'],
                ['Spark is lazy: it only plans until you ask for a result. So filter early and take few columns. If one table is small, send it to all machines (broadcast) and the large one stays where it is. One key with half of all rows makes one machine work while the others wait: skew.', 'Spark অলস: ফল না চাওয়া পর্যন্ত শুধু পরিকল্পনা করে। তাই আগেই বাছুন, কম কলাম নিন। একটি table ছোট হলে সবার কাছে পাঠান (broadcast), বড়টি নিজের জায়গায় থাকে। এক key-তে অর্ধেক সারি থাকলে এক machine খাটে, বাকিরা বসে থাকে: এর নাম skew।']],
            example: { code: `from pyspark.sql import functions as F

result = (spark.read.parquet("trips/")
    .where("day >= '2027-01-01'")                 # folders skipped
    .select("shop_id", "fare")                    # 2 of 20 columns
    .join(F.broadcast(shops), "shop_id")          # no shuffle for trips
    .groupBy("city").agg(F.sum("fare").alias("taka")))   # small shuffle

result.explain()     # look for "Exchange": each one is a shuffle
result.show()        # only now the work begins`, note: ['Try it with 100 GB. For 5 GB, DuckDB on one laptop is often quicker.', 'এটি ১০০ GB-র জন্য। ৫ GB হলে এক ল্যাপটপে DuckDB প্রায়ই দ্রুত।'] },
            mistakes: [['collect() on a billion rows. All of it lands on one machine.', 'শতকোটি সারিতে collect()। সব এসে পড়ে এক machine-এ।'], ['A cluster for a file that fits into Excel.', 'Excel-এ ধরে এমন ফাইলের জন্য cluster।']],
            task: ['Run the job with and without broadcast and count "Exchange" in the plan.', 'কাজটি broadcast-সহ ও ছাড়া চালান, plan-এ কয়টি “Exchange” গুনুন।'], link: 'spark',
            quiz: [{ q: ['What causes a shuffle?', 'কীসে shuffle হয়?'], right: 'groupBy', wrong: ['select', 'where'], why: ['Equal keys must come together.', 'একই key-কে এক জায়গায় আসতে হয়।'] },
                { q: ['One task runs 40 minutes, 199 others 1 minute. Likely?', 'একটি কাজ ৪০ মিনিট, বাকি ১৯৯টি ১ মিনিট। সম্ভাব্য কারণ?'], right: ['Skew: one key has far too many rows', 'Skew: এক key-তে সারি অনেক বেশি'], wrong: [['The network is off', 'Network বন্ধ'], ['The file is empty', 'ফাইল খালি']], why: ['One machine got most of the work.', 'বেশির ভাগ কাজ এক machine পেয়েছে।'] }] }
    ],
    streaming: [
        { id: 'kafka-topics', title: ['Kafka: a log that many can read', 'Kafka: অনেকে পড়তে পারে এমন log'], min: 25,
            idea: [['Batch asks once an hour "what is new?". A stream hands on each event at once. Kafka keeps events in a topic, a log that only grows at the end. Readers do not take them away: each group remembers its own position, the offset.', 'Batch ঘণ্টায় একবার জিজ্ঞেস করে “নতুন কী?”। Stream প্রতিটি ঘটনা সঙ্গে সঙ্গে এগিয়ে দেয়। Kafka ঘটনাগুলো রাখে topic-এ, যা একটি log, শুধু শেষে বাড়ে। পাঠক সেগুলো তুলে নেয় না: প্রতিটি দল নিজের জায়গা, মানে offset, মনে রাখে।'],
                ['So the invoice and the statistics read the same topic without disturbing each other. A topic has partitions, and order is kept only inside one. The key decides: with the order id as key, all events of an order stay in the right order. More readers than partitions sit idle.', 'তাই invoice আর হিসাব একই topic পড়ে, কেউ কাউকে বিরক্ত করে না। Topic-এ থাকে partition, আর ক্রম ঠিক থাকে শুধু একটির ভেতরে। Key ঠিক করে কোনটিতে: order-এর id key হলে সেই order-এর সব ঘটনা ঠিক ক্রমে থাকে। Partition-এর চেয়ে পাঠক বেশি হলে বাকিরা বসে থাকে।']],
            example: { code: `topic orders, key = order_id
partition 0   [7 new] [7 paid] [12 new] [7 sent]
partition 1   [9 new] [15 new] [9 cancelled]

group invoices      p0 at 3   p1 at 3
group statistics    p0 at 1   p1 at 0      behind, but nothing is lost

6 partitions, 8 readers in one group -> 2 have nothing to do`, note: ['Do you need it at all? If a report once an hour is enough, take batch. It is simpler.', 'আদৌ লাগবে? ঘণ্টায় একবার report হলেই চললে batch নিন। সেটি সহজ।'] },
            mistakes: [['A random key and then wondering about the order.', 'এলোমেলো key দিয়ে পরে ক্রম নিয়ে অবাক হওয়া।'], ['Streaming because it sounds modern.', 'আধুনিক শোনায় বলে streaming নেওয়া।']],
            task: ['Start Kafka in Docker, write ten events, read them with two groups. Then stop one reader and start it again.', 'Docker-এ Kafka চালিয়ে দশটি ঘটনা লিখুন, দুই দল দিয়ে পড়ুন। তারপর একটি পাঠক থামিয়ে আবার চালান।'], link: 'kafka',
            quiz: [{ q: ['Group A has read an event. Can group B still read it?', 'দল A একটি ঘটনা পড়েছে। দল B কি পড়তে পারবে?'], right: ['Yes', 'হ্যাঁ'], wrong: [['No, it is gone', 'না, আর নেই'], ['Only at night', 'শুধু রাতে']], why: ['Each group has its own position.', 'প্রতি দলের নিজের জায়গা আছে।'] },
                { q: ['Where is order guaranteed?', 'ক্রম কোথায় নিশ্চিত?'], right: ['Inside one partition', 'এক partition-এর ভেতরে'], wrong: [['In the whole topic', 'পুরো topic-এ'], ['Nowhere', 'কোথাও না']], why: ['So the key matters.', 'তাই key এত জরুরি।'] }] },
        { id: 'event-time', title: ['When it happened, not when it arrived', 'কখন ঘটেছে, কখন এসেছে নয়'], min: 25,
            idea: [['A bus driver sells a ticket at 10:02 without signal, and the phone sends it at 10:40. In which hour or minute does it count? In the one when it happened. So take the time of the event and not that of the arrival.', 'বাসের চালক ১০:০২-এ signal ছাড়া টিকিট বিক্রি করলেন, ফোন পাঠাল ১০:৪০-এ। কোন সময়ে গোনা হবে? যখন ঘটেছে তখন। তাই নিন ঘটনার সময়, পৌঁছানোর সময় নয়।'],
                ['Streams are cut into windows: each 10 minutes, or sliding, or a session with a pause at the end. But when is a window ready, if something late can always come? The watermark answers: "newest event minus 15 minutes, older ones I no longer expect". What is later still goes to a side place and is counted, not lost.', 'Stream-কে window-তে ভাগ করা হয়: প্রতি ১০ মিনিট, বা সরতে থাকা, বা বিরতি পর্যন্ত session। কিন্তু দেরির কিছু তো আসতেই পারে, তাহলে window কখন শেষ? উত্তর watermark: “সবচেয়ে নতুন ঘটনা থেকে ১৫ মিনিট পেছনে, তার পুরোনো আর আশা করি না”। তারও পরে এলে আলাদা জায়গায় রেখে গোনা হয়, হারায় না।']],
            example: { code: `window 10:00 to 10:10, allowed lateness 15 minutes

arrives  happened   watermark   what happens
10:05    10:04      09:49       counted
10:12    10:11      09:56       next window
10:20    10:08      09:56       late, but counted
10:26    10:26      10:11       window 10:00 is closed: result 2
10:40    10:02      10:11       too late -> side table`, note: ['Longer waiting gives better numbers later. This is a decision of the business, not of the tool.', 'বেশি অপেক্ষা মানে পরে, কিন্তু ঠিক সংখ্যা। এ সিদ্ধান্ত ব্যবসার, টুলের নয়।'] },
            mistakes: [['Trusting the clocks of all phones. Some are a year off.', 'সব ফোনের ঘড়ি বিশ্বাস করা। কোনোটি এক বছর ভুল।'], ['Throwing late events away silently.', 'দেরির ঘটনা চুপচাপ ফেলে দেওয়া।']],
            task: ['Do the lab. Then choose the lateness for: fraud alarm, daily sales, a live bus map. Give reasons.', 'Lab-টি করুন। তারপর কতটা দেরি মানবেন ঠিক করুন: প্রতারণার alarm, দিনের বিক্রি, বাসের live map। কারণ লিখুন।'], link: 'stream101',
            quiz: [{ q: ['Newest event 12:30, lateness 10 minutes. The watermark?', 'সবচেয়ে নতুন ঘটনা ১২:৩০, দেরি ১০ মিনিট। Watermark?'], right: '12:20', wrong: ['12:40', '12:30'], why: ['Newest minus lateness.', 'নতুনতম বিয়োগ দেরি।'] },
                { q: ['A ticket sold at 10:02 arrives at 10:40. It belongs to', '১০:০২-এর টিকিট এল ১০:৪০-এ। এটি'], right: ['10:02', '১০:০২-এর'], wrong: [['10:40', '১০:৪০-এর'], ['the next day', 'পরের দিনের']], why: ['The time of the event counts.', 'ঘটনার সময়টাই ধরা হয়।'] }] },
        { id: 'delivery-doubles', title: ['At least once means sometimes twice', 'অন্তত একবার মানে কখনো দুবার'], min: 25,
            idea: [['A reader works on an event and crashes before it saves its position. After the restart the event comes again. Kafka and most queues work like this: at least once. The other way round, saving first, would lose events: at most once.', 'পাঠক একটি ঘটনার কাজ করল, জায়গা সেভ করার আগেই crash। আবার চালু হলে ঘটনাটি আবার আসে। Kafka আর বেশির ভাগ queue এমন: অন্তত একবার। উল্টোটা, মানে আগে সেভ করলে, ঘটনা হারায়: বড়জোর একবার।'],
                ['So build your part so that twice does no harm: every event has an id, and you note the id and the result in the same transaction. An event that always fails must not block the rest. After some tries it goes to a dead letter topic, and somebody looks at it.', 'তাই আপনার অংশ এমন বানান যেন দুবারে ক্ষতি না হয়: প্রতি ঘটনার id থাকে, আর id ও ফল একই transaction-এ লেখেন। বারবার ব্যর্থ একটি ঘটনা যেন বাকিদের না আটকায়। কয়েকবার চেষ্টার পরে সেটি যায় dead letter topic-এ, পরে কেউ দেখেন।']],
            example: { code: `BEGIN;
INSERT INTO done (event_id) VALUES ('e-771')
ON CONFLICT DO NOTHING;                 -- 0 rows? then already done
UPDATE account SET points = points + 5 WHERE id = 7;   -- only if 1 row
COMMIT;
-- after that: save the offset

first time    1 row   points 5
again         0 rows  points stay 5

5 tries failed -> topic orders.dead, alarm if more than 10 per hour`, note: ['The database decides whether it is new, not the memory of the program.', 'নতুন কি না ঠিক করে database, প্রোগ্রামের memory নয়।'] },
            mistakes: [['Remembering ids only in memory. After a restart they are gone.', 'Id শুধু memory-তে রাখা। Restart-এ হারিয়ে যায়।'], ['Trying a broken event for ever.', 'ভাঙা একটি ঘটনা চিরকাল চেষ্টা করা।']],
            task: ['Write a reader that stops itself at random. After 1,000 events the sum must still be exactly right.', 'এলোমেলোভাবে নিজেই থেমে যায় এমন পাঠক লিখুন। ১,০০০ ঘটনার পরেও যোগফল ঠিক থাকতে হবে।'], link: 'flink',
            quiz: [{ q: ['Position saved first, then a crash before the work. The event is', 'আগে জায়গা সেভ, কাজের আগে crash। ঘটনাটি'], right: ['lost', 'হারিয়ে যায়'], wrong: [['done twice', 'দুবার হয়'], ['done once', 'একবার হয়']], why: ['Nobody reads it again.', 'কেউ আর সেটি পড়ে না।'] },
                { q: ['What makes doubles harmless?', 'কীসে দুবার আসায় ক্ষতি হয় না?'], right: ['An id that you remember', 'মনে রাখা একটি id'], wrong: [['A faster server', 'দ্রুত server'], ['Larger events', 'বড় ঘটনা']], why: ['You see that it was done.', 'দেখা যায় কাজটি হয়ে গেছে।'] }] }
    ],
    'cloud-and-care': [
        { id: 'cloud-shapes', title: ['The same four shapes in each cloud', 'সব cloud-এ একই চার জিনিস'], min: 20,
            idea: [['The names are many, the shapes are few. File storage for raw data, a warehouse for questions, a scheduler for pipelines, a stream for events. Learn one provider well and you can read the others.', 'নাম অনেক, জিনিস অল্প। Raw data-র জন্য ফাইল রাখার জায়গা, প্রশ্নের জন্য warehouse, pipeline-এর জন্য scheduler, ঘটনার জন্য stream। একটি provider ভালো করে শিখলে বাকিগুলোও বুঝতে পারবেন।'],
                ['Many warehouses separate storage from computing: the data lies cheaply, and you pay for the machines only while they work, or for the bytes that are read. That is good for you if you filter well and switch off, and dear if a dashboard asks for everything each minute.', 'অনেক warehouse জমা আর হিসাব আলাদা রাখে: data সস্তায় পড়ে থাকে, টাকা লাগে শুধু machine চলার সময়ে, বা যত byte পড়া হয় তাতে। ভালো করে বাছলে আর বন্ধ রাখলে এতে লাভ, dashboard প্রতি মিনিটে সব চাইলে লোকসান।']],
            example: { code: `Shape          AWS          Google Cloud     Azure
files          S3           Cloud Storage    Data Lake Storage
warehouse      Redshift     BigQuery         Fabric / Synapse
scheduler      MWAA         Composer         Data Factory
stream         Kinesis      Pub/Sub          Event Hubs

On your laptop for 0 taka:
folder         DuckDB       cron or Kestra   Kafka in Docker`, note: ['With the last line you can learn nearly everything before you need a card.', 'শেষ লাইন দিয়েই প্রায় সব শেখা যায়, card লাগার আগে।'] },
            mistakes: [['Learning three clouds at the same time.', 'একসঙ্গে তিনটি cloud শেখা।'], ['Moving data between regions again and again. It costs.', 'বারবার এক region থেকে অন্যটিতে data নেওয়া। খরচ হয়।']],
            task: ['Build a small pipeline with the last line of the table. Then write which cloud part would replace each piece.', 'ছকের শেষ লাইন দিয়ে ছোট একটি pipeline বানান। তারপর লিখুন cloud-এ কোন অংশ কোনটির জায়গা নেবে।'], link: 'dp700',
            quiz: [{ q: ['BigQuery is a', 'BigQuery হলো'], right: ['warehouse', 'warehouse'], wrong: [['stream', 'stream'], ['scheduler', 'scheduler']], why: ['You ask it questions in SQL.', 'SQL দিয়ে এতে প্রশ্ন করা হয়।'] },
                { q: ['You pay for bytes read. What helps?', 'যত byte পড়া হয় তত টাকা। কী কাজে লাগে?'], right: ['Few columns and a filter by day', 'কম কলাম আর দিন দিয়ে বাছা'], wrong: ['SELECT *', ['A larger screen', 'বড় স্ক্রিন']], why: ['Less is read.', 'কম পড়তে হয়।'] }] },
        { id: 'cost-care', title: ['Do not wake up with a bill', 'সকালে উঠে বিশাল bill নয়'], min: 20,
            idea: [['Students have received bills of hundreds of dollars for a cluster they forgot. So before your first job: a budget with an alarm at 50 and 90 percent, a daily limit where there is one, and an end time on each cluster. An alarm only tells you. It does not switch anything off.', 'ভুলে চালু রাখা cluster-এর জন্য ছাত্ররা শত শত ডলারের bill পেয়েছেন। তাই প্রথম কাজের আগেই: ৫০ আর ৯০ শতাংশে alarm-সহ budget, যেখানে আছে দৈনিক সীমা, আর প্রতি cluster-এ বন্ধ হওয়ার সময়। Alarm শুধু জানায়, কিছু বন্ধ করে না।'],
                ['Then think in cost per run. A query that reads 1 TB for 6 dollars, every 5 minutes, costs over 50,000 a month. The same as a table built once an hour costs a few dollars. Label everything with project and owner, and delete old test data by a rule.', 'তারপর প্রতিবার চালানোর খরচ ভাবুন। ৬ ডলারে ১ TB পড়া query, প্রতি ৫ মিনিটে, মাসে ৫০,০০০ ডলারের বেশি। একই জিনিস ঘণ্টায় একবার বানানো ছোট table হলে কয়েক ডলার। সবকিছুতে project আর দায়িত্বের নাম দিন, পুরোনো test data নিয়ম করে মুছুন।']],
            example: { code: `dashboard query    1 TB x 6 USD
every 5 minutes    12 x 24 x 30 = 8,640 times
                   51,840 USD a month

better: partition by day      0.002 TB per run
        built once an hour    720 times
        720 x 0.002 x 6     = 8.64 USD a month`, note: ['The price is an example. Look at the present price list.', 'দামটি উদাহরণ। এখনকার দামের তালিকা দেখুন।'] },
            mistakes: [['Trusting that "free" covers everything.', '“ফ্রি” মানে সবকিছু ফ্রি ভাবা।'], ['An access key in a public repository. Strangers will use it within minutes.', 'খোলা repository-তে access key। কয়েক মিনিটেই অচেনা মানুষ ব্যবহার শুরু করে।']],
            task: ['Calculate the monthly cost of one of your queries for: each minute, each hour, each day.', 'আপনার একটি query-র মাসের খরচ বের করুন: প্রতি মিনিটে, প্রতি ঘণ্টায়, দিনে একবার চললে।'], link: 'gcp',
            quiz: [{ q: ['A budget alarm at 90 percent', '৯০ শতাংশে budget alarm'], right: ['only sends a message', 'শুধু বার্তা পাঠায়'], wrong: [['stops all machines', 'সব machine থামায়'], ['pays the rest', 'বাকিটা দিয়ে দেয়']], why: ['You must act yourself.', 'কাজটা আপনাকেই করতে হয়।'] },
                { q: ['0.5 dollars per run, each hour. Per month of 30 days?', 'প্রতিবার ০.৫ ডলার, ঘণ্টায় একবার। ৩০ দিনে?'], right: '360', wrong: ['15', '12'], why: ['0.5 × 24 × 30.', '০.৫ × ২৪ × ৩০।'] }] },
        { id: 'privacy-pipelines', title: ['Personal data in a pipeline', 'Pipeline-এ মানুষের তথ্য'], min: 25,
            idea: [['The best protection is not to have it. Ask for each column: who needs it, and for what? Phone and name are needed for delivery, not for statistics. Remove or replace them as early as possible, not in the last report.', 'সবচেয়ে ভালো সুরক্ষা হলো তথ্যটা না রাখা। প্রতি কলাম নিয়ে ভাবুন: কার লাগে, কেন? ফোন আর নাম delivery-তে লাগে, হিসাবে নয়। যত আগে পারেন সরান বা বদলে দিন, শেষ report-এ নয়।'],
                ['A plain hash of a phone number is no protection, because all numbers can be tried. Use a keyed hash (HMAC) and keep the key elsewhere. Then the same person still gives the same code and joins work. And plan deletion: if somebody wants to be forgotten, in which tables, files and backups are they?', 'ফোন নম্বরের সাধারণ hash কোনো সুরক্ষা নয়, সব নম্বরই চেষ্টা করে দেখা যায়। চাবিসহ hash (HMAC) নিন, চাবি রাখুন অন্য জায়গায়। তবু একই মানুষ একই code পান, join-ও চলে। আর মোছার কথা ভাবুন: কেউ মুছে দিতে বললে তিনি কোন কোন table, ফাইল আর backup-এ আছেন?']],
            example: { code: `import hmac, hashlib, os
KEY = os.environ["ID_KEY"].encode()

def code(phone: str) -> str:
    return hmac.new(KEY, phone.encode(), hashlib.sha256).hexdigest()[:20]

raw      (locked, 30 days)     name, phone, birthday, district, fare
clean    (analysts)            code, age group, district, fare
mart     (everybody)           district, age group, trips   (groups under 10 hidden)`, note: ['Who has the key can find the person again. So this is pseudonymous, not anonymous.', 'যার কাছে চাবি, সে মানুষটিকে আবার খুঁজে পায়। তাই এটি ছদ্মনাম, পুরো নামহীন নয়।'] },
            mistakes: [['Real customer data on the test server.', 'Test server-এ গ্রাহকের আসল data।'], ['Names in log files.', 'Log ফাইলে মানুষের নাম।']],
            task: ['Do the lab. Then write for one table: column, who needs it, until when it is kept.', 'Lab-টি করুন। তারপর একটি table-এর জন্য লিখুন: কলাম, কার লাগে, কত দিন রাখা হবে।'], link: 'aws',
            quiz: [{ q: ['Why is a plain hash of a phone number weak?', 'ফোন নম্বরের সাধারণ hash দুর্বল কেন?'], right: ['All numbers can be tried', 'সব নম্বর চেষ্টা করে দেখা যায়'], wrong: [['Hashes are long', 'Hash লম্বা'], ['It changes every day', 'রোজ বদলায়']], why: ['There are only so many numbers.', 'নম্বর তো সীমিত।'] },
                { q: ['Where do you remove names?', 'নাম কোথায় সরাবেন?'], right: ['As early as possible', 'যত আগে সম্ভব'], wrong: [['In the last chart', 'শেষ chart-এ'], ['Never', 'কখনো না']], why: ['What is not there cannot leak.', 'যা নেই তা ফাঁসও হয় না।'] }] },
        { id: 'lineage-portfolio', title: ['Where does this number come from?', 'এই সংখ্যা এল কোথা থেকে?'], min: 25,
            idea: [['The manager says: "151,200 looks wrong." With lineage you answer in five minutes: this chart, from this mart, from these two tables, from this file, loaded at 03:04, by this version of the code. Without it you search for two days. dbt draws a good part of this map by itself.', 'ম্যানেজার বললেন: “১,৫১,২০০ ভুল লাগছে।” Lineage থাকলে পাঁচ মিনিটে উত্তর: এই chart, এই mart থেকে, এই দুই table থেকে, এই ফাইল থেকে, ০৩:০৪-এ আসা, code-এর এই version-এ। না থাকলে দুই দিন খোঁজা। dbt এই map-এর অনেকটাই নিজে আঁকে।'],
                ['It also works forwards: "we remove this column, what breaks?" Every table has an owner, one sentence and a promise, such as "ready by 6 am". For your portfolio one complete pipeline is enough: source, layers, tests, schedule, dashboard, README with a drawing, and what happens when it fails.', 'সামনের দিকেও কাজ করে: “এই কলাম সরালে কী ভাঙবে?” প্রতি table-এর একজন দায়িত্বে থাকেন, এক বাক্যে বর্ণনা থাকে, আর একটি কথা, যেমন “সকাল ৬টার মধ্যে তৈরি”। Portfolio-তে একটি পুরো pipeline-ই যথেষ্ট: উৎস, স্তর, test, সময়সূচি, dashboard, ছবিসহ README, আর ব্যর্থ হলে কী হয়।']],
            example: { code: `chart "taka per day"
  <- mart_daily.taka         = SUM(fare) WHERE status = 'paid'
     <- clean_trips.fare     = "700 tk" to 700
        <- raw_trips         file trips_2027-01-05.csv, loaded 03:04, 41,200 rows
           <- bus company, nightly export, contact: data team

README of your project
  drawing | how to start (one command) | tests | what it costs
  "What if the file is missing?"  -> job waits 2 h, then alarm, report shows the old date`, note: ['The last line is what an interviewer asks first.', 'Interview-তে প্রথম প্রশ্নটি প্রায়ই শেষ লাইনটি নিয়ে।'] },
            mistakes: [['A portfolio that only works on your computer.', 'শুধু নিজের কম্পিউটারে চলে এমন portfolio।'], ['Numbers in a dashboard that nobody owns.', 'Dashboard-এ এমন সংখ্যা, যার দায়িত্বে কেউ নেই।']],
            task: ['Take one number from your dashboard and write its way back to the source. Then let a friend start your project with the README only.', 'Dashboard-এর একটি সংখ্যা নিয়ে উৎস পর্যন্ত পথ লিখুন। তারপর বন্ধুকে শুধু README দেখে project চালাতে দিন।'], link: 'dlai',
            quiz: [{ q: ['What does lineage answer?', 'Lineage কোন প্রশ্নের উত্তর দেয়?'], right: ['Where a number comes from', 'সংখ্যাটি কোথা থেকে এল'], wrong: [['Who is the best analyst', 'সেরা analyst কে'], ['How to draw a pie', 'Pie কীভাবে আঁকে']], why: ['And also what depends on it.', 'আর কী কী এর ওপর নির্ভর করে, তা-ও।'] },
                { q: ['The nightly file is missing. A good pipeline', 'রাতের ফাইল আসেনি। ভালো pipeline'], right: ['raises an alarm and shows the old date', 'alarm দেয়, পুরোনো তারিখটি দেখায়'], wrong: [['shows 0 as sales', 'বিক্রি ০ দেখায়'], ['says nothing', 'কিছু বলে না']], why: ['Readers see how old the number is.', 'পাঠক বোঝেন সংখ্যাটি কত পুরোনো।'] }] }
    ]
});
