// Sector: data engineering. All shops, people and numbers in the labs are made up; the SQL labs use a real SQLite in the page.
SkillSectors.add({
    id: 'data-engineering', checkedOn: '2026-12-23',
    intro: ['Learn to move data from where it is born to where people need it: on time, without loss, and without counting anything twice.', 'Data যেখানে তৈরি হয় সেখান থেকে যেখানে দরকার সেখানে পৌঁছে দিতে শিখুন: সময়মতো, কিছু না হারিয়ে, কোনো কিছু দুবার না গুনে।'],
    jobs: ['Junior data engineer, ETL developer, analytics engineer, data warehouse developer. Many people arrive here from a data analyst or backend job.', 'জুনিয়র data engineer, ETL developer, analytics engineer, data warehouse developer। অনেকে data analyst বা backend-এর কাজ থেকে এখানে আসেন।'],
    start: ['Basic Python and simple SQL: SELECT, WHERE, JOIN and GROUP BY. The first module strengthens both.', 'Python-এর ভিত্তি ও সহজ SQL: SELECT, WHERE, JOIN ও GROUP BY। প্রথম মডিউলে দুটিই আরও পাকা হবে।'],
    university: { buet: ['CSE215 Database', 'CSE437 Data Science and Big Data Analytics', 'CSE453 High Performance Database System', 'CSE477 Cloud Computing'], du: ['CSE 2201 Database Management System', 'CSE 4225 Big Data Analytics', 'CSE 4237 Parallel and Distributed Database Systems', 'CSE 4223 Cloud Computing'] },
    resources: {
        dezc: { name: 'Data Engineering Zoomcamp', by: 'DataTalks.Club', kind: 'course', access: 'free', url: 'https://github.com/datatalksclub/data-engineering-zoomcamp', note: ['Free to follow at your own pace; a certificate needs a live group', 'নিজের গতিতে বিনা খরচে করা যায়; certificate পেতে live দলে যোগ দিতে হয়'] },
        pgagg: { name: 'PostgreSQL Exercises: aggregates', by: 'pgexercises.com', kind: 'lab', access: 'free', url: 'https://pgexercises.com/questions/aggregates/' },
        pgupd: { name: 'PostgreSQL Exercises: modifying data', by: 'pgexercises.com', kind: 'lab', access: 'free', url: 'https://pgexercises.com/questions/updates/' },
        dockerpg: { name: 'PostgreSQL in Docker: setup and lasting data', by: 'Docker', kind: 'docs', access: 'free', url: 'https://docs.docker.com/guides/postgresql/immediate-setup-and-data-persistence' },
        tlc: { name: 'TLC Trip Record Data', by: 'City of New York', kind: 'tool', access: 'free', url: 'https://www.nyc.gov/site/tlc/about/tlc-trip-record-data.page', note: ['Real taxi trips, one file a month; files are large, so start with one', 'আসল taxi যাত্রার data, প্রতি মাসে একটি file; file বড়, তাই একটি দিয়ে শুরু করুন'] },
        duck: { name: 'DuckDB in the browser', by: 'DuckDB', kind: 'tool', access: 'free', url: 'https://www.duckdb.org/docs/current/clients/wasm/overview' },
        kimball: { name: 'Dimensional modelling techniques', by: 'Kimball Group', kind: 'docs', access: 'free', url: 'https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling/' },
        dbtfund: { name: 'dbt Fundamentals', by: 'dbt Labs', kind: 'course', access: 'account', url: 'https://learn.getdbt.com/courses/dbt-fundamentals' },
        afbase: { name: 'Airflow 101: your first workflow', by: 'Apache Airflow', kind: 'docs', access: 'free', url: 'https://airflow.apache.org/docs/apache-airflow/3.4.1/tutorial/fundamentals.html' },
        afpipe: { name: 'Building a simple data pipeline', by: 'Apache Airflow', kind: 'docs', access: 'free', url: 'https://airflow.apache.org/docs/stable/tutorial/pipeline.html' },
        gx: { name: 'Try GX Core', by: 'Great Expectations', kind: 'docs', access: 'free', url: 'https://docs.greatexpectations.io/docs/core/introduction/try_gx/' },
        spark: { name: 'PySpark getting started, with live notebooks', by: 'Apache Spark', kind: 'lab', access: 'free', url: 'https://spark.apache.org/docs/latest/api/python/getting_started/', note: ['The live notebooks open on Binder in the browser and can take a while to start', 'Live notebook browser-এ Binder-এ খোলে, চালু হতে একটু সময় লাগতে পারে'] },
        kafka: { name: 'Apache Kafka 101', by: 'Confluent Developer', kind: 'course', access: 'account', url: 'https://developer.confluent.io/courses/apache-kafka/', note: ['Lessons open freely; the exercises use a Confluent Cloud account with limited free credit', 'Lesson সরাসরি খোলে; exercise-এ Confluent Cloud account লাগে, যার free credit সীমিত'] },
        flink: { name: 'Streaming analytics: event time and watermarks', by: 'Apache Flink', kind: 'docs', access: 'free', url: 'https://ci.apache.org/projects/flink/flink-docs-master/docs/learn-flink/streaming_analytics/' },
        stream101: { name: 'Streaming 101: the world beyond batch', by: 'O’Reilly Radar', kind: 'docs', access: 'free', url: 'https://oreilly.com/radar/the-world-beyond-batch-streaming-101' },
        dp700: { name: 'Study guide: data engineering on Microsoft Fabric (DP-700)', by: 'Microsoft Learn', kind: 'docs', access: 'free', url: 'https://learn.microsoft.com/credentials/certifications/resources/study-guides/dp-700', note: ['The study guide is free to read; the exam itself is paid', 'Study guide বিনা খরচে পড়া যায়; পরীক্ষাটি দিতে টাকা লাগে'] },
        dlai: { name: 'Data Engineering Professional Certificate', by: 'DeepLearning.AI and AWS, on Coursera', kind: 'course', access: 'paid', url: 'https://www.coursera.org/professional-certificates/data-engineering' },
        gcp: { name: 'Professional Data Engineer', by: 'Google Cloud', kind: 'cert', access: 'paid', url: 'https://cloud.google.com/certification/data-engineer', note: ['200 US dollars plus tax on 23 December 2026. Google suggests 3 or more years of work first', '২৩ ডিসেম্বর ২০২৬-এ ২০০ ডলার ও কর। Google আগে ৩ বছর বা বেশি কাজের অভিজ্ঞতার পরামর্শ দেয়'] },
        aws: { name: 'Certified Data Engineer, Associate', by: 'AWS', kind: 'cert', access: 'paid', url: 'https://aws.amazon.com/en/certification/certified-data-engineer-associate', note: ['150 US dollars on 23 December 2026. AWS describes 2 to 3 years of experience', '২৩ ডিসেম্বর ২০২৬-এ ১৫০ ডলার। AWS ২ থেকে ৩ বছরের অভিজ্ঞতার কথা বলে'] }
    },
    modules: [
        { id: 'sql-and-profiling', level: 1, title: ['SQL, Python and the first look at data', 'SQL, Python ও data-র সঙ্গে প্রথম পরিচয়'],
            why: ['Every data engineering job asks for SQL and usually Python. And before you move data, you must know what is wrong with it.', 'সব data engineering কাজে SQL লাগে, সঙ্গে সাধারণত Python। আর data সরানোর আগে জানতে হবে তাতে কী কী সমস্যা আছে।'],
            plan: [
                { days: 4, text: ['SQL every day: 50 queries on joins, groups, CTEs and window functions. Explain ten of them aloud.', 'প্রতিদিন SQL: join, group, CTE ও window function দিয়ে ৫০টি query। দশটি মুখে ব্যাখ্যা করুন।'] },
                { days: 3, text: ['Python for data: files, CSV, JSON, dates, errors, functions, tests. Write a script that profiles any CSV.', 'Data-র জন্য Python: file, CSV, JSON, তারিখ, error, function, test। যেকোনো CSV-র profile বানায় এমন script লিখুন।'] },
                { days: 3, text: ['Do the lab. Then Linux, Git and Docker: run PostgreSQL in a container and load your first public dataset.', 'ল্যাবটি করুন। তারপর Linux, Git ও Docker: container-এ PostgreSQL চালিয়ে প্রথম public dataset ঢোকান।'] }],
            build: ['A profiling report of one public dataset: rows, types, missing, doubles, strange values, and five questions for its owner.', 'একটি public dataset-এর profile report: সারি, ধরন, না থাকা ও দ্বিগুণ মান, অদ্ভুত মান, আর মালিকের জন্য পাঁচটি প্রশ্ন।'],
            done: [
                ['Write a running total and a latest-row-per-customer query', 'চলমান যোগফল ও প্রতি গ্রাহকের সবশেষ সারির query লিখতে পারেন'],
                ['Find bad rows before anyone complains', 'কেউ অভিযোগ করার আগেই খারাপ সারি খুঁজে পান'],
                ['Start your whole setup with one command', 'এক command-এ পুরো setup চালু করতে পারেন']],
            concepts: [
                { name: ['Profiling', 'Profiling'], text: ['Count rows, empty values, repeated keys and strange numbers before you trust a table.', 'কোনো table বিশ্বাস করার আগে সারি, ফাঁকা মান, একই key-র পুনরাবৃত্তি ও অদ্ভুত সংখ্যা গুনে দেখুন।'] },
                { name: ['Window functions', 'Window function'], text: ['ROW_NUMBER, SUM and LAG look across related rows without merging them into one.', 'ROW_NUMBER, SUM ও LAG সম্পর্কিত সারিগুলো একসঙ্গে দেখে, কিন্তু এক সারিতে মিশিয়ে ফেলে না।'] },
                { name: ['Python for data', 'Data-র জন্য Python'], text: ['Read a file or an API, turn text into proper types, and write the result with clear errors.', 'File বা API থেকে পড়ুন, লেখাকে সঠিক type-এ বদলান, আর স্পষ্ট error-সহ ফল লিখুন।'] },
                { name: ['Linux, Git and Docker', 'Linux, Git ও Docker'], text: ['Pipelines run on servers. Docker lets the same code run the same way on your laptop and there.', 'Pipeline চলে server-এ। Docker থাকলে একই code আপনার laptop ও server-এ একইভাবে চলে।'] }],
            labs: ['find-bad-rows'],
            practice: [{ key: 'pgagg', do: ['Solve the aggregate questions, then the window function ones at the end.', 'Aggregate-এর প্রশ্নগুলো করুন, তারপর শেষের window function-গুলো।'] }, { key: 'dockerpg', do: ['Run a real PostgreSQL on your computer in a container.', 'নিজের কম্পিউটারে container-এ আসল PostgreSQL চালান।'] }, { key: 'dezc', do: ['Do module 1: Docker, PostgreSQL and Terraform.', 'মডিউল ১ করুন: Docker, PostgreSQL ও Terraform।'] }] },
        { id: 'loading', level: 1, title: ['Load data safely', 'নিরাপদে data load করা'],
            why: ['Jobs fail in the middle and get run again. A good load gives the same result however many times it runs.', 'Job মাঝপথে থেমে যায়, আবার চালাতে হয়। ভালো load যতবারই চলুক, ফল একই থাকে।'],
            plan: [
                { days: 3, text: ['Load a file fully, then only new rows. Keep a watermark and prove a second run changes nothing.', 'পুরো file ঢোকান, তারপর শুধু নতুন সারি। Watermark রাখুন, দ্বিতীয়বার চালালে কিছু বদলায় না প্রমাণ করুন।'] },
                { days: 2, text: ['Do the lab. Then load data from an API with pages, limits and failures.', 'ল্যাবটি করুন। তারপর page, limit ও ব্যর্থতা আছে এমন API থেকে data আনুন।'] },
                { days: 3, text: ['Handle deleted rows, late rows and a changed column. Keep the raw file for ever and load again from it.', 'মোছা সারি, দেরিতে আসা সারি ও বদলানো column সামলান। Raw file রেখে দিন, সেখান থেকে আবার ঢোকান।'] }],
            build: ['A loader for one public dataset that can be stopped and restarted at any point without wrong totals.', 'এমন loader, যা যেকোনো জায়গায় থামিয়ে আবার চালালেও যোগফল ভুল হয় না।'],
            done: [
                ['Explain idempotent with your own code', 'নিজের code দিয়ে idempotent বোঝাতে পারেন'],
                ['Choose full or incremental and defend it', 'Full নাকি incremental, বেছে কারণ বলতে পারেন'],
                ['Recover from a half-finished load', 'মাঝপথে থামা load ঠিক করতে পারেন']],
            concepts: [
                { name: ['ETL and ELT', 'ETL ও ELT'], text: ['ETL cleans before loading. ELT loads the raw data first and cleans it inside the warehouse, so you can always start again from raw.', 'ETL আগে পরিষ্কার করে, পরে load করে। ELT আগে কাঁচা data load করে, warehouse-এর ভেতরে পরিষ্কার করে, তাই কাঁচা data থেকে আবার শুরু করা যায়।'] },
                { name: ['Full or incremental', 'পুরোটা না শুধু নতুনটুকু'], text: ['Small tables can be copied whole. Large ones are loaded from the last saved point.', 'ছোট table পুরোটা copy করা যায়। বড় table-এ শেষ যেখানে থেমেছিল সেখান থেকে load হয়।'] },
                { name: ['Upsert', 'Upsert'], text: ['Update the row if its key exists, insert it if not.', 'Key আগে থেকে থাকলে সারিটি বদলায়, না থাকলে নতুন সারি বসায়।'] },
                { name: ['Idempotent', 'Idempotent'], text: ['Running the job twice leaves the same data as running it once.', 'Job দুবার চালালেও data ঠিক একবার চালানোর মতোই থাকে।'] }],
            labs: ['safe-load'],
            practice: [{ key: 'pgupd', do: ['Practise INSERT, UPDATE and DELETE with instant answers.', 'INSERT, UPDATE ও DELETE অনুশীলন করুন, সঙ্গে সঙ্গে উত্তর মিলবে।'] }, { key: 'tlc', do: ['Download one month and load it into your own PostgreSQL. Then run the load again and compare the counts.', 'এক মাসের file নামিয়ে নিজের PostgreSQL-এ load করুন। আবার চালিয়ে সারির সংখ্যা মেলান।'] }] },
        { id: 'warehouse', level: 1, title: ['Warehouse and star schema', 'Warehouse ও star schema'],
            why: ['People ask “how much, by month, by city?” A good model makes such questions short and the answers right.', 'মানুষ জানতে চান “কোন মাসে, কোন শহরে কত?” ভালো model থাকলে এমন প্রশ্ন ছোট হয়, উত্তরও ঠিক হয়।'],
            plan: [
                { days: 3, text: ['Read the Kimball basics. For three businesses write the grain, facts and dimensions on paper.', 'Kimball-এর ভিত্তি পড়ুন। তিনটি ব্যবসার grain, fact ও dimension কাগজে লিখুন।'] },
                { days: 2, text: ['Do the star-schema lab, then answer 15 business questions on it.', 'Star-schema ল্যাবটি করুন, তারপর ১৫টি ব্যবসার প্রশ্নের উত্তর দিন।'] },
                { days: 4, text: ['Do the history lab. Build slowly changing dimensions for a customer who moves house twice, and check old reports still agree.', 'ইতিহাসের ল্যাবটি করুন। দুবার বাসা বদলানো গ্রাহকের slowly changing dimension বানান, পুরোনো report ঠিক থাকে কি না দেখুন।'] }],
            build: ['A small warehouse: one fact, three dimensions, one with history, and a page that explains the grain.', 'ছোট warehouse: একটি fact, তিনটি dimension, একটিতে ইতিহাস, আর grain বোঝানো এক পাতা।'],
            done: [
                ['State the grain in one sentence', 'এক বাক্যে grain বলতে পারেন'],
                ['Spot a join that doubles money', 'টাকা দ্বিগুণ করে এমন join ধরতে পারেন'],
                ['Answer “what was true on 1 March?”', '“১ মার্চে কী সত্য ছিল?” উত্তর দিতে পারেন']],
            concepts: [
                { name: ['Fact and dimension', 'Fact ও dimension'], text: ['A fact table holds events and numbers, such as sales. Dimensions describe them: date, product, shop.', 'Fact table-এ থাকে ঘটনা ও সংখ্যা, যেমন বিক্রি। Dimension তার বর্ণনা দেয়: তারিখ, পণ্য, দোকান।'] },
                { name: ['Grain', 'Grain'], text: ['Say in one sentence what one row means, for example “one product on one receipt”. Decide this first.', 'একটি সারি মানে কী, এক বাক্যে বলুন, যেমন “এক রসিদের একটি পণ্য”। সবার আগে এটি ঠিক করুন।'] },
                { name: ['Slowly changing dimension', 'ধীরে বদলানো dimension'], text: ['When a product changes price group, keep the old version as its own row, so old sales still tell the truth.', 'পণ্যের দামের group বদলালে পুরোনো রূপটি আলাদা সারিতে রাখুন, যাতে আগের বিক্রির হিসাব সত্যি থাকে।'] },
                { name: ['Fan-out', 'Fan-out'], text: ['Joining two fact tables directly can repeat rows and double the totals. Sum each one first, then join.', 'দুটি fact table সরাসরি join করলে সারি বারবার আসে, যোগফল দ্বিগুণ হতে পারে। আগে আলাদা যোগ করুন, পরে join।'] }],
            labs: ['star-schema', 'customer-history'],
            practice: [{ key: 'kimball', do: ['Read the four-step design process, grain and type 2 changes.', 'চার ধাপের design, grain ও type 2 পরিবর্তন পড়ুন।'] }, { key: 'duck', do: ['Query Parquet and CSV files in the browser, with no server.', 'Server ছাড়াই browser-এ Parquet ও CSV file-এ query চালান।'] }, { key: 'dezc', do: ['Do the data warehouse module.', 'Data warehouse মডিউলটি করুন।'] }] },
        { id: 'orchestration', level: 2, title: ['Pipelines, tests and schedules', 'Pipeline, পরীক্ষা ও সময়সূচি'],
            why: ['A script on your laptop is not a pipeline. A pipeline knows its order, tries again, tests its output and tells someone when it fails.', 'Laptop-এর একটি script pipeline নয়। Pipeline নিজের ক্রম জানে, আবার চেষ্টা করে, ফল পরীক্ষা করে, ব্যর্থ হলে কাউকে জানায়।'],
            plan: [
                { days: 3, text: ['Airflow locally: a daily DAG with retries, a sensor and an alert. Make it fail in five ways.', 'নিজের computer-এ Airflow: retry, sensor ও alert-সহ দৈনিক DAG। পাঁচ ভাবে ব্যর্থ করান।'] },
                { days: 3, text: ['dbt or plain SQL models: staging, core, report. Add tests for unique, not null, allowed values and totals.', 'dbt বা সাধারণ SQL model: staging, core, report। Unique, not null, অনুমোদিত মান ও যোগফলের test দিন।'] },
                { days: 3, text: ['Do the backfill lab. Then fix a bug from last month in your own pipeline and rerun only what is needed.', 'Backfill ল্যাবটি করুন। তারপর নিজের pipeline-এ গত মাসের একটি ভুল ঠিক করে শুধু যতটুকু দরকার আবার চালান।'] }],
            build: ['A scheduled pipeline with at least five data tests that ran alone for five days, with its run history.', 'অন্তত পাঁচটি data test-সহ scheduled pipeline, যা পাঁচ দিন নিজে চলেছে, run-এর ইতিহাসসহ।'],
            done: [
                ['Say which tasks must rerun after a change', 'বদলের পর কোন কাজ আবার চালাতে হবে বলতে পারেন'],
                ['Stop bad data before it reaches the report', 'খারাপ data report-এ যাওয়ার আগেই থামাতে পারেন'],
                ['Read a failed run and fix the cause, not the symptom', 'ব্যর্থ run পড়ে লক্ষণ নয়, কারণ ঠিক করতে পারেন']],
            concepts: [
                { name: ['DAG', 'DAG'], text: ['A map of tasks and what each one waits for. Airflow, Kestra and similar tools run it on a schedule.', 'কোন কাজ কার জন্য অপেক্ষা করবে তার মানচিত্র। Airflow, Kestra-র মতো টুল সময়মতো এটি চালায়।'] },
                { name: ['Data tests', 'Data test'], text: ['Check that keys are unique, nothing important is empty, and today’s row count looks normal.', 'Key একটিই আছে কি না, জরুরি কিছু ফাঁকা কি না, আজকের সারির সংখ্যা স্বাভাবিক কি না দেখুন।'] },
                { name: ['Models as code', 'Code হিসেবে model'], text: ['dbt keeps each table as a SQL file in Git, with tests and documentation beside it.', 'dbt প্রতিটি table-কে Git-এ একটি SQL file হিসেবে রাখে, পাশে থাকে test ও documentation।'] },
                { name: ['Backfill', 'Backfill'], text: ['Running the same pipeline again for past days, after a bug or a new column.', 'Bug সারানোর পর বা নতুন column এলে আগের দিনগুলোর জন্য একই pipeline আবার চালানো।'] }],
            labs: ['backfill-plan'],
            practice: [{ key: 'afbase', do: ['Write your first DAG and read what every line does.', 'প্রথম DAG লিখুন, প্রতিটি লাইন কী করে পড়ুন।'] }, { key: 'afpipe', do: ['Load a file into PostgreSQL with an Airflow pipeline.', 'Airflow pipeline দিয়ে একটি file PostgreSQL-এ load করুন।'] }, { key: 'dbtfund', do: ['Build models and tests with dbt.', 'dbt দিয়ে model ও test বানান।'] }, { key: 'gx', do: ['Write your first data checks in Python.', 'Python-এ প্রথম data যাচাই লিখুন।'] }] },
        { id: 'big-data', level: 2, title: ['Big files, columns and Spark', 'বড় file, column ও Spark'],
            why: ['When data stops fitting on one computer, how you store it decides how much you wait and pay.', 'Data যখন এক কম্পিউটারে আর ধরে না, তখন কীভাবে রাখলেন তার ওপর নির্ভর করে কত অপেক্ষা ও কত খরচ।'],
            plan: [
                { days: 2, text: ['Write the same million rows as CSV and Parquet. Compare size, full read and one-column read.', 'একই দশ লাখ সারি CSV ও Parquet-এ লিখুন। আকার, পুরো পড়া ও এক column পড়া তুলনা করুন।'] },
                { days: 3, text: ['Do the lab. Partition by date, then by a bad column, and count files and seconds.', 'ল্যাবটি করুন। তারিখ দিয়ে partition করুন, তারপর একটি খারাপ column দিয়ে, file ও সেকেন্ড গুনুন।'] },
                { days: 4, text: ['Spark on your computer: transformations, joins, shuffle, skew. Read the plan of a slow join and speed it up.', 'নিজের computer-এ Spark: transformation, join, shuffle, skew। ধীর join-এর plan পড়ে দ্রুত করুন।'] }],
            build: ['One year of a public trip or weather dataset as partitioned Parquet, with a before-and-after speed table.', 'এক বছরের public trip বা weather data partition করা Parquet-এ, আগে ও পরের গতির টেবিলসহ।'],
            done: [
                ['Explain why columns beat rows for reports', 'Report-এ row-এর চেয়ে column কেন ভালো বলতে পারেন'],
                ['Choose a partition column and a file size', 'Partition column ও file-এর আকার বাছতে পারেন'],
                ['Point to the shuffle in a Spark plan', 'Spark plan-এ shuffle দেখাতে পারেন']],
            concepts: [
                { name: ['Row or column files', 'সারি না column'], text: ['CSV must be read whole. Parquet keeps each column apart, so a query reads only the ones it needs.', 'CSV পুরোটা পড়তে হয়। Parquet প্রতিটি column আলাদা রাখে, তাই query শুধু দরকারিগুলো পড়ে।'] },
                { name: ['Partitions', 'Partition'], text: ['Folders by date or city let the engine skip whole folders. Choose what people filter by, with few different values.', 'তারিখ বা শহর ধরে folder করলে engine পুরো folder বাদ দিতে পারে। মানুষ যা দিয়ে filter করেন এবং যার আলাদা মান কম, তা বাছুন।'] },
                { name: ['Small files problem', 'ছোট file-এর সমস্যা'], text: ['Opening a million tiny files costs more time than reading them.', 'লাখ লাখ ছোট file খুলতেই পড়ার চেয়ে বেশি সময় যায়।'] },
                { name: ['Spark and shuffle', 'Spark ও shuffle'], text: ['Spark splits work across many machines. Joins and groupings move data between them, and that movement is the slow part.', 'Spark কাজ অনেক মেশিনে ভাগ করে। Join ও group করতে মেশিনের মধ্যে data সরে, আর সেটিই ধীর অংশ।'] }],
            labs: ['partition-plan'],
            practice: [{ key: 'spark', do: ['Open the DataFrame live notebook and run it cell by cell.', 'DataFrame-এর live notebook খুলে এক এক cell চালান।'] }, { key: 'dezc', do: ['Do the batch processing module with Spark.', 'Spark দিয়ে batch processing মডিউল করুন।'] }, { key: 'dlai', do: ['A paid path with cloud labs, if you want a guided one.', 'গোছানো পথ চাইলে cloud ল্যাবসহ একটি paid কোর্স।'] }] },
        { id: 'streaming', level: 3, title: ['Streaming and late events', 'Streaming ও দেরিতে আসা event'],
            why: ['Phones go offline and messages arrive late. A live count is only right if you decide how long to wait.', 'ফোন offline হয়, বার্তা দেরিতে আসে। কতক্ষণ অপেক্ষা করবেন ঠিক না করলে live হিসাব সঠিক হয় না।'],
            plan: [
                { days: 3, text: ['Kafka locally: topics, partitions, consumer groups. Kill a consumer and watch the others take over.', 'নিজের computer-এ Kafka: topic, partition, consumer group। একটি consumer বন্ধ করে দেখুন অন্যরা কীভাবে নেয়।'] },
                { days: 3, text: ['Do the lab. Then count events per minute with late arrivals, in code you wrote and in one stream tool.', 'ল্যাবটি করুন। তারপর দেরিতে আসা event-সহ প্রতি মিনিটে গুনুন, নিজের code-এ ও একটি stream tool-এ।'] },
                { days: 3, text: ['Repeats and order: make a consumer that gives the right total even when every message comes twice.', 'পুনরাবৃত্তি ও ক্রম: এমন consumer বানান, প্রতিটি message দুবার এলেও যার যোগফল ঠিক।'] }],
            build: ['A live counter for made-up bus tickets that agrees with the daily batch total, and a note on every difference.', 'কাল্পনিক bus টিকিটের live গণনা, যা দৈনিক batch-এর যোগফলের সঙ্গে মেলে, প্রতিটি পার্থক্যের নোটসহ।'],
            done: [
                ['Explain watermark to a non-engineer', 'সাধারণ মানুষকে watermark বোঝাতে পারেন'],
                ['Say when a daily batch is enough', 'কখন দৈনিক batch-ই যথেষ্ট বলতে পারেন'],
                ['Prove your total is right after a crash', 'Crash-এর পরও যোগফল ঠিক প্রমাণ করতে পারেন']],
            concepts: [
                { name: ['Topic and consumer group', 'Topic ও consumer group'], text: ['Kafka keeps events in a topic. Each group of readers remembers how far it has read.', 'Kafka event রাখে topic-এ। পাঠকদের প্রতিটি group কতদূর পড়েছে মনে রাখে।'] },
                { name: ['Event time and arrival time', 'ঘটার সময় ও পৌঁছানোর সময়'], text: ['Count an event in the minute it happened, even if it arrived later.', 'Event যে মিনিটে ঘটেছে সেই মিনিটে গুনুন, পরে পৌঁছালেও।'] },
                { name: ['Watermark', 'Watermark'], text: ['A moving line that says: “I do not expect anything older than this now.” Windows behind it are closed.', 'এগিয়ে চলা একটি দাগ, যা বলে: “এর চেয়ে পুরোনো কিছু আর আশা করছি না।” পেছনের window বন্ধ হয়ে যায়।'] },
                { name: ['At least once', 'অন্তত একবার'], text: ['Most systems may deliver an event twice. Use an id to ignore the repeat.', 'বেশির ভাগ system একই event দুবার দিতে পারে। id দেখে দ্বিতীয়টি বাদ দিন।'] }],
            labs: ['late-events'],
            practice: [{ key: 'kafka', do: ['Watch topics, partitions and consumers, then do the producer exercise.', 'Topic, partition ও consumer দেখুন, তারপর producer-এর exercise করুন।'] }, { key: 'flink', do: ['Read watermarks and lateness, then compare with your lab code.', 'Watermark ও lateness পড়ুন, তারপর ল্যাবের code-এর সঙ্গে মেলান।'] }, { key: 'stream101', do: ['Read the classic explanation of event time.', 'ঘটার সময় নিয়ে বিখ্যাত ব্যাখ্যাটি পড়ুন।'] }] },
        { id: 'cloud-and-care', level: 3, title: ['Cloud, cost, privacy and your portfolio', 'Cloud, খরচ, গোপনীয়তা ও portfolio'],
            why: ['You will hold other people’s data and someone’s cloud bill. Teams trust engineers who protect both.', 'অন্যের data আর কারও cloud বিল আপনার হাতে থাকবে। যাঁরা দুটিই সামলে রাখেন, দল তাঁদের বিশ্বাস করে।'],
            plan: [
                { days: 3, text: ['Map your pipeline to one cloud: storage, warehouse, scheduler. Use free limits, a budget alarm and delete everything after.', 'আপনার pipeline একটি cloud-এ মেলান: storage, warehouse, scheduler। Free limit ও budget alarm রাখুন, শেষে সব মুছুন।'] },
                { days: 3, text: ['Do the privacy lab. Then mark personal columns in your project, mask them, and write who may see what and for how long.', 'Privacy ল্যাবটি করুন। তারপর project-এর ব্যক্তিগত column চিহ্নিত করে ঢাকুন, কে কী কত দিন দেখবে লিখুন।'] },
                { days: 5, text: ['Finish the final project, break it on purpose, and show in the README how your tests caught it.', 'চূড়ান্ত project শেষ করুন, ইচ্ছা করে ভাঙুন, README-তে দেখান test কীভাবে ধরল।'] },
                { days: 2, text: ['Practise 30 SQL interview questions and one design question: “a daily sales report for 200 shops”.', '৩০টি SQL interview প্রশ্ন আর একটি design প্রশ্ন অনুশীলন করুন: “২০০ দোকানের দৈনিক বিক্রির report”।'] }],
            build: ['The full sector project with a diagram, run history, tests, costs and a privacy note.', 'সেক্টরের পুরো project: diagram, run-এর ইতিহাস, test, খরচ ও privacy নোট।'],
            done: [
                ['Trace one number in a report back to its raw row', 'Report-এর একটি সংখ্যা থেকে raw সারি পর্যন্ত যেতে পারেন'],
                ['Name every place where a phone number is stored', 'ফোন নম্বর কোথায় কোথায় আছে বলতে পারেন'],
                ['Estimate the monthly cost of your design', 'আপনার design-এর মাসিক খরচ হিসাব করতে পারেন']],
            concepts: [
                { name: ['The cloud pieces', 'Cloud-এর অংশগুলো'], text: ['Every provider sells the same shapes: file storage, a warehouse, a scheduler and a stream. Learn one well.', 'সব provider প্রায় একই জিনিস দেয়: file storage, warehouse, scheduler ও stream। একটি ভালো করে শিখুন।'] },
                { name: ['Cost limits', 'খরচের সীমা'], text: ['Set a budget alert before your first job, and delete what you do not use.', 'প্রথম job-এর আগেই budget alert দিন, যা লাগে না মুছে ফেলুন।'] },
                { name: ['Personal data', 'ব্যক্তিগত তথ্য'], text: ['Collect only what is needed, hide names and phone numbers, and write down who may see what.', 'শুধু দরকারি তথ্য নিন, নাম ও ফোন নম্বর আড়াল করুন, কে কী দেখতে পারবে লিখে রাখুন।'] },
                { name: ['Lineage', 'Lineage'], text: ['A record of where each number came from. It turns “this looks wrong” into a quick answer.', 'কোন সংখ্যা কোথা থেকে এসেছে তার হিসাব। “এটা ভুল মনে হচ্ছে” শুনলে দ্রুত উত্তর দেওয়া যায়।'] }],
            labs: ['private-lineage'],
            practice: [{ key: 'dezc', do: ['Follow the final project instructions and build your own pipeline.', 'Final project-এর নির্দেশ মেনে নিজের pipeline বানান।'] }, { key: 'dp700', do: ['Use the skills list to check what you still miss.', 'দক্ষতার তালিকা দেখে বুঝুন কী বাকি আছে।'] }, { key: 'aws', do: ['Read the exam topics; pay for the exam only when a job asks for it.', 'পরীক্ষার বিষয়গুলো পড়ুন; কোনো কাজে চাইলে তবেই পরীক্ষার টাকা দিন।'] }, { key: 'gcp', do: ['Look at it later, after real work experience.', 'আসল কাজের অভিজ্ঞতার পরে এটি দেখুন।'] }] }
    ],
    project: ['Build a daily pipeline for one public dataset. Land the raw file in a dated folder, load it so that a second run changes nothing, build one fact and two dimension tables, add five data tests, and schedule it. Then break it on purpose, and show in the README how your tests caught it.', 'একটি প্রকাশ্য dataset নিয়ে দৈনিক pipeline বানান। কাঁচা file তারিখ দেওয়া folder-এ রাখুন, এমনভাবে load করুন যেন দ্বিতীয়বার চালালে কিছু না বদলায়, একটি fact ও দুটি dimension table বানান, পাঁচটি data test দিন, সময়সূচিতে চালান। তারপর ইচ্ছা করে ভাঙুন, আর README-তে দেখান আপনার test কীভাবে তা ধরেছে।'],
    questions: [
        { q: ['What does idempotent mean, and how do you make a load idempotent?', 'Idempotent মানে কী, আর load-কে কীভাবে idempotent করবেন?'], a: ['Running it twice gives the same data as running it once. Use an upsert on a stable key, or delete one day and insert that day again inside a single transaction.', 'দুবার চালালেও একবার চালানোর মতো একই data থাকে। স্থায়ী key ধরে upsert করি, অথবা এক transaction-এর ভেতরে এক দিনের data মুছে সেই দিনটি আবার বসাই।'] },
        { q: ['Why store data in Parquet and not in CSV?', 'Data CSV-তে না রেখে Parquet-এ কেন রাখব?'], a: ['Parquet keeps columns apart, compresses well and stores the types. A query that needs 3 columns of 20 reads only those 3. CSV is still useful for small files that people open by hand.', 'Parquet column আলাদা রাখে, ভালো চাপে ছোট হয়, type-ও মনে রাখে। ২০টির মধ্যে ৩টি column লাগলে শুধু সেই ৩টি পড়ে। মানুষ হাতে খোলেন এমন ছোট file-এ CSV এখনো কাজে লাগে।'] },
        { q: ['A dashboard total doubled last night. How do you investigate?', 'গতরাতে dashboard-এর যোগফল দ্বিগুণ হয়ে গেছে। কীভাবে খুঁজবেন?'], a: ['First I tell the users. Then I compare row counts layer by layer from raw to dashboard, look for repeated keys, and check whether a job ran twice or a join repeats rows. I fix it, rebuild that day, and add a test for it.', 'আগে ব্যবহারকারীদের জানাব। তারপর কাঁচা data থেকে dashboard পর্যন্ত প্রতি ধাপে সারির সংখ্যা মেলাব, একই key বারবার আছে কি না দেখব, job দুবার চলেছে কি না বা join সারি বাড়াচ্ছে কি না দেখব। ঠিক করে সেই দিন আবার বানাব, আর এর জন্য একটি test যোগ করব।'] },
        { q: ['What is a watermark in stream processing?', 'Stream processing-এ watermark কী?'], a: ['It is the system’s guess of how far event time has moved. A window closes when the watermark passes its end. Waiting longer catches more late events, but the answer comes later.', 'Event-এর সময় কতদূর এগিয়েছে, তার একটি অনুমান। Watermark window-এর শেষ পার হলে window বন্ধ হয়। বেশি অপেক্ষা করলে দেরির event বেশি ধরা পড়ে, কিন্তু উত্তর আসে দেরিতে।'] },
        { q: ['What is a slowly changing dimension of type 2?', 'Type 2 slowly changing dimension কী?'], a: ['Each change makes a new row with its own key and dates, and the old row stays. Old facts keep pointing to the old version, so past reports do not change.', 'প্রতিটি পরিবর্তনে নিজের key ও তারিখসহ নতুন সারি হয়, পুরোনো সারিও থাকে। আগের fact পুরোনো রূপকেই দেখায়, তাই পুরোনো রিপোর্ট বদলে যায় না।'] }
    ],
    labs: [
        { id: 'find-bad-rows', type: 'sql', minutes: 12, title: ['Find what is wrong with the data', 'Data-তে কী সমস্যা আছে খুঁজুন'],
            goal: ['A made-up online shop sent you yesterday’s orders. Someone wants the total sales today. Look before you trust: find the bad rows, then build a clean table.', 'কাল্পনিক একটি online দোকান গতকালের order পাঠিয়েছে। কেউ একজন আজই মোট বিক্রি চান। বিশ্বাস করার আগে দেখুন: খারাপ সারি খুঁজুন, তারপর পরিষ্কার একটি table বানান।'],
            learn: ['A wrong table still gives an answer, only a wrong one. GROUP BY with HAVING finds repeats. LEFT JOIN with IS NULL finds rows whose partner is missing.', 'ভুল table-ও উত্তর দেয়, শুধু উত্তরটি ভুল। GROUP BY ও HAVING দিয়ে পুনরাবৃত্তি ধরা পড়ে। LEFT JOIN ও IS NULL দিয়ে ধরা পড়ে সেই সারি, যার জোড়া নেই।'],
            seed: "CREATE TABLE customers(id INTEGER PRIMARY KEY, name TEXT); INSERT INTO customers VALUES(1,'Rima'),(2,'Karim'),(3,'Joya'),(4,'Tanvir'); CREATE TABLE raw_orders(order_id INT, customer_id INT, amount INT, status TEXT); INSERT INTO raw_orders VALUES(101,1,850,'paid'),(102,2,1200,'paid'),(103,3,-400,'paid'),(104,1,300,'paid'),(102,2,1200,'paid'),(105,9,700,'paid'),(106,4,NULL,'paid'),(107,4,2500,'cancelled'),(108,3,640,'paid'),(108,3,640,'paid'),(108,3,640,'paid');",
            starter: 'SELECT * FROM raw_orders;',
            tasks: [
                { text: ['Show in one row: how many rows there are, and how many different order ids', 'এক সারিতে দেখান: মোট কত সারি, আর কত রকম আলাদা order id'], hint: ['COUNT(*) counts rows. COUNT(DISTINCT order_id) counts different ids.', 'COUNT(*) সারি গোনে। COUNT(DISTINCT order_id) আলাদা id গোনে।'], want: 'SELECT COUNT(*), COUNT(DISTINCT order_id) FROM raw_orders' },
                { text: ['List each repeated order id and how many times it appears', 'যে order id একাধিকবার আছে সেগুলো ও কতবার আছে দেখান'], hint: ['GROUP BY order_id, then keep the groups with HAVING COUNT(*) > 1.', 'GROUP BY order_id দিন, তারপর HAVING COUNT(*) > 1 দিয়ে বাছুন।'], want: 'SELECT order_id, COUNT(*) FROM raw_orders GROUP BY order_id HAVING COUNT(*) > 1' },
                { text: ['Show the order_id of every order whose customer does not exist', 'যেসব order-এর customer নেই, সেগুলোর order_id দেখান'], hint: ['LEFT JOIN customers and keep rows where customers.id IS NULL.', 'LEFT JOIN customers করে customers.id IS NULL সারিগুলো রাখুন।'], want: 'SELECT o.order_id FROM raw_orders o LEFT JOIN customers c ON c.id = o.customer_id WHERE c.id IS NULL' },
                { text: ['Create a table clean_orders (order_id, customer_id, amount): paid orders only, each once, amount above 0, real customers', 'clean_orders (order_id, customer_id, amount) table বানান: শুধু paid order, প্রতিটি একবার, amount শূন্যের বেশি, customer আসল'], hint: ['CREATE TABLE clean_orders AS SELECT DISTINCT … with a JOIN and a WHERE. To try again, first run DROP TABLE clean_orders.', 'CREATE TABLE clean_orders AS SELECT DISTINCT … সঙ্গে JOIN ও WHERE। আবার চেষ্টা করতে আগে DROP TABLE clean_orders চালান।'],
                    check: ({ run }) => JSON.stringify(run('SELECT order_id, customer_id, amount FROM clean_orders ORDER BY order_id')) === '[[101,1,850],[102,2,1200],[104,1,300],[108,3,640]]',
                    solution: "CREATE TABLE clean_orders AS SELECT DISTINCT o.order_id, o.customer_id, o.amount FROM raw_orders o JOIN customers c ON c.id = o.customer_id WHERE o.status = 'paid' AND o.amount > 0" },
                { text: ['See the damage: show the paid total from raw_orders and the total from clean_orders in one row', 'ক্ষতিটা দেখুন: এক সারিতে raw_orders-এর paid যোগফল ও clean_orders-এর যোগফল দেখান'], hint: ['Two small queries in brackets: SELECT (SELECT SUM(amount) FROM …), (SELECT SUM(amount) FROM …)', 'Bracket-এ দুটি ছোট query: SELECT (SELECT SUM(amount) FROM …), (SELECT SUM(amount) FROM …)'],
                    check: ({ rows }) => rows.length === 1 && rows[0].length === 2 && rows[0].includes(5770) && rows[0].includes(2990),
                    solution: "SELECT (SELECT SUM(amount) FROM raw_orders WHERE status = 'paid'), (SELECT SUM(amount) FROM clean_orders)" }],
            after: ['The raw table said 5,770. The clean one says 2,990. Do not throw the bad rows away: save them in their own table with a reason, and send the list to the team that made them.', 'কাঁচা table বলেছিল ৫,৭৭০। পরিষ্কার table বলছে ২,৯৯০। খারাপ সারি ফেলে দেবেন না: কারণ লিখে আলাদা table-এ রাখুন, আর যে দল থেকে এসেছে তাদের তালিকা পাঠান।'] },
        { id: 'safe-load', type: 'sql', minutes: 15, title: ['A load you can run twice', 'যে load দুবার চালালেও ক্ষতি নেই'],
            goal: ['A made-up shop chain sends a small batch every night. Some rows are repeated, some arrive late, and last night’s job died halfway. Load the batch so that nothing is lost or doubled.', 'কাল্পনিক একটি দোকান-chain প্রতি রাতে ছোট একটি batch পাঠায়। কিছু সারি দুবার আসে, কিছু দেরিতে, আর গতরাতের job মাঝপথে থেমে গেছে। এমনভাবে load করুন যেন কিছু না হারায়, কিছু দ্বিগুণ না হয়।'],
            learn: ['INSERT … ON CONFLICT(id) DO UPDATE SET city = excluded.city updates a row that already exists. “excluded” is the new row that could not be inserted.', 'INSERT … ON CONFLICT(id) DO UPDATE SET city = excluded.city আগে থেকে থাকা সারি বদলায়। “excluded” হলো সেই নতুন সারি, যা বসানো যায়নি।'],
            seed: "CREATE TABLE customers(id INTEGER PRIMARY KEY, name TEXT, city TEXT, updated_at TEXT); INSERT INTO customers VALUES(1,'Rima','Dhaka','2026-03-01'),(2,'Karim','Khulna','2026-02-10'),(3,'Joya','Sylhet','2026-03-02'); CREATE TABLE batch(id INT, name TEXT, city TEXT, updated_at TEXT); INSERT INTO batch VALUES(2,'Karim','Rajshahi','2026-02-20'),(2,'Karim','Dhaka','2026-03-02'),(3,'Joya','Barishal','2026-01-15'),(4,'Tanvir','Cumilla','2026-03-02'),(4,'Tanvir','Cumilla','2026-03-02'),(5,'Mitu','Bogura','2026-03-01'); CREATE TABLE raw_sales(day TEXT, shop TEXT, amount INT); INSERT INTO raw_sales VALUES('2026-03-01','Mirpur',900),('2026-03-02','Mirpur',500),('2026-03-02','Mirpur',700),('2026-03-02','Uttara',400); CREATE TABLE daily_sales(day TEXT, shop TEXT, total INT); INSERT INTO daily_sales VALUES('2026-03-01','Mirpur',900),('2026-03-02','Mirpur',500);",
            starter: 'SELECT * FROM batch ORDER BY id, updated_at;',
            tasks: [
                { text: ['Show only the newest batch row for each id, once (id, name, city, updated_at)', 'প্রতিটি id-র শুধু সবচেয়ে নতুন batch সারি একবার দেখান (id, name, city, updated_at)'], hint: ['Number the rows with ROW_NUMBER() OVER (PARTITION BY id ORDER BY updated_at DESC), then keep number 1.', 'ROW_NUMBER() OVER (PARTITION BY id ORDER BY updated_at DESC) দিয়ে নম্বর দিন, তারপর ১ নম্বর রাখুন।'], want: 'SELECT id, name, city, updated_at FROM (SELECT *, ROW_NUMBER() OVER (PARTITION BY id ORDER BY updated_at DESC) n FROM batch) WHERE n = 1' },
                { text: ['Upsert those rows into customers, so there are 5 customers and Karim lives in Dhaka', 'সেই সারিগুলো customers-এ upsert করুন, যেন ৫ জন customer থাকে আর Karim-এর শহর হয় Dhaka'], hint: ['INSERT INTO customers SELECT … WHERE n = 1 ON CONFLICT(id) DO UPDATE SET …', 'INSERT INTO customers SELECT … WHERE n = 1 ON CONFLICT(id) DO UPDATE SET …'],
                    check: ({ run }) => run('SELECT COUNT(*) FROM customers')[0][0] === 5 && run('SELECT city FROM customers WHERE id = 2')[0][0] === 'Dhaka',
                    solution: 'INSERT INTO customers SELECT id, name, city, updated_at FROM (SELECT *, ROW_NUMBER() OVER (PARTITION BY id ORDER BY updated_at DESC) n FROM batch) WHERE n = 1 ON CONFLICT(id) DO UPDATE SET name = excluded.name, city = excluded.city, updated_at = excluded.updated_at WHERE excluded.updated_at > customers.updated_at' },
                { text: ['Joya’s batch row is old, from January. Load all 5 again without letting it replace her newer city, Sylhet', 'Joya-র batch সারিটি পুরোনো, জানুয়ারির। এমনভাবে ৫ জনকে load করুন যেন তাঁর নতুন শহর Sylhet মুছে না যায়'], hint: ['If you already overwrote it, reset the database. A WHERE at the end of DO UPDATE can compare excluded.updated_at with customers.updated_at.', 'আগেই মুছে গেলে database reset করুন। DO UPDATE-এর শেষে WHERE দিয়ে excluded.updated_at ও customers.updated_at তুলনা করা যায়।'],
                    check: ({ run }) => JSON.stringify(run('SELECT id, city FROM customers ORDER BY id')) === '[[1,"Dhaka"],[2,"Dhaka"],[3,"Sylhet"],[4,"Cumilla"],[5,"Bogura"]]',
                    solution: 'INSERT INTO customers SELECT id, name, city, updated_at FROM (SELECT *, ROW_NUMBER() OVER (PARTITION BY id ORDER BY updated_at DESC) n FROM batch) WHERE n = 1 ON CONFLICT(id) DO UPDATE SET name = excluded.name, city = excluded.city, updated_at = excluded.updated_at WHERE excluded.updated_at > customers.updated_at' },
                { text: ['daily_sales for 2 March is half loaded. Rebuild that day from raw_sales. We run your commands a second time to check that nothing doubles', 'daily_sales-এ ২ মার্চ অর্ধেক load হয়েছে। raw_sales থেকে দিনটি আবার বানান। কিছু দ্বিগুণ হয় কি না দেখতে আপনার command আমরা দ্বিতীয়বার চালাব'], hint: ["Two commands, one after the other: DELETE FROM daily_sales WHERE day = '2026-03-02'; then INSERT … SELECT day, shop, SUM(amount) … GROUP BY day, shop", "পরপর দুটি command: DELETE FROM daily_sales WHERE day = '2026-03-02'; তারপর INSERT … SELECT day, shop, SUM(amount) … GROUP BY day, shop"],
                    check: ({ run, query }) => {
                        const good = '[["2026-03-01","Mirpur",900],["2026-03-02","Mirpur",1200],["2026-03-02","Uttara",400]]', see = () => JSON.stringify(run('SELECT day, shop, total FROM daily_sales ORDER BY day, shop'));
                        if (!/insert/i.test(query) || /\b(begin|commit)\b/i.test(query) || see() !== good) return false;
                        run('SAVEPOINT again'); try { run(query); return see() === good; } finally { run('ROLLBACK TO again; RELEASE again'); }
                    },
                    solution: "DELETE FROM daily_sales WHERE day = '2026-03-02'; INSERT INTO daily_sales SELECT day, shop, SUM(amount) FROM raw_sales WHERE day = '2026-03-02' GROUP BY day, shop" }],
            after: ['Two safe patterns: upsert on a key, and replace one whole day. In a real database, put the DELETE and the INSERT inside one transaction, so nobody ever sees the day empty.', 'নিরাপদ দুটি উপায়: key ধরে upsert, আর পুরো এক দিন বদলে দেওয়া। আসল database-এ DELETE ও INSERT এক transaction-এর ভেতরে রাখুন, যেন কেউ দিনটি ফাঁকা না দেখেন।'] },
        { id: 'star-schema', type: 'sql', minutes: 15, title: ['Ask a star schema', 'Star schema-কে প্রশ্ন করুন'],
            goal: ['A made-up grocery chain keeps its sales in a small warehouse. The manager has four questions. The third one has a trap that has fooled many dashboards.', 'কাল্পনিক একটি মুদি দোকান-chain ছোট warehouse-এ বিক্রির হিসাব রাখে। Manager-এর চারটি প্রশ্ন আছে। তৃতীয়টিতে একটি ফাঁদ আছে, যাতে অনেক dashboard ভুল করে।'],
            learn: ['Start from the fact table, join only the dimensions you need, then group. One row in fact_sales means one product sold in one shop on one day.', 'Fact table থেকে শুরু করুন, শুধু দরকারি dimension join করুন, তারপর group করুন। fact_sales-এর এক সারি মানে এক দিনে এক দোকানে একটি পণ্যের বিক্রি।'],
            seed: "CREATE TABLE dim_date(date_key INT PRIMARY KEY, day TEXT, month TEXT); INSERT INTO dim_date VALUES(1,'2026-01-10','2026-01'),(2,'2026-01-25','2026-01'),(3,'2026-02-05','2026-02'),(4,'2026-02-20','2026-02'); CREATE TABLE dim_shop(shop_key INT PRIMARY KEY, shop TEXT, city TEXT); INSERT INTO dim_shop VALUES(1,'Mirpur','Dhaka'),(2,'Uttara','Dhaka'),(3,'Agrabad','Chattogram'); CREATE TABLE dim_product(product_key INT PRIMARY KEY, product TEXT, category TEXT, valid_from TEXT, valid_to TEXT); INSERT INTO dim_product VALUES(1,'Rice 5kg','Staples','2025-01-01',NULL),(2,'Mango juice','Drinks','2025-01-01','2026-01-31'),(3,'Mango juice','Fruit','2026-02-01',NULL),(4,'Tea 200g','Drinks','2025-01-01',NULL); CREATE TABLE fact_sales(date_key INT, shop_key INT, product_key INT, units INT, amount INT); INSERT INTO fact_sales VALUES(1,1,1,4,1600),(1,3,2,10,500),(2,2,4,3,450),(2,1,2,6,300),(3,1,1,2,800),(3,3,3,8,400),(4,2,3,4,200),(4,3,4,2,300); CREATE TABLE fact_returns(date_key INT, product_key INT, amount INT); INSERT INTO fact_returns VALUES(2,1,400),(4,1,400),(4,4,150);",
            starter: 'SELECT * FROM fact_sales;',
            tasks: [
                { text: ['Sales amount for each month (month, total)', 'প্রতি মাসের বিক্রি (month, total)'], hint: ['Join dim_date on date_key and group by month.', 'date_key দিয়ে dim_date join করে month ধরে group করুন।'], want: 'SELECT d.month, SUM(f.amount) FROM fact_sales f JOIN dim_date d USING(date_key) GROUP BY d.month' },
                { text: ['Sales amount by city and category (city, category, total)', 'শহর ও category অনুযায়ী বিক্রি (city, category, total)'], hint: ['Two dimensions this time: dim_shop and dim_product.', 'এবার দুটি dimension লাগবে: dim_shop ও dim_product।'], want: 'SELECT s.city, p.category, SUM(f.amount) FROM fact_sales f JOIN dim_shop s USING(shop_key) JOIN dim_product p USING(product_key) GROUP BY s.city, p.category' },
                { text: ['The trap: for product_key 1 and 4, show product_key, total sales and total returns. Rice has 2 sales and 2 returns, so a direct join counts each twice', 'ফাঁদ: product_key 1 ও 4-এর জন্য product_key, মোট বিক্রি ও মোট ফেরত দেখান। চালের ২টি বিক্রি ও ২টি ফেরত আছে, তাই সরাসরি join করলে প্রতিটি দুবার গোনা হয়'], hint: ['Sum the returns by product_key in a subquery first. Then join that small result to the summed sales.', 'আগে subquery-তে product_key ধরে ফেরত যোগ করুন। তারপর সেই ছোট ফল বিক্রির যোগফলের সঙ্গে join করুন।'], want: 'SELECT s.product_key, s.sold, r.back FROM (SELECT product_key, SUM(amount) sold FROM fact_sales GROUP BY product_key) s JOIN (SELECT product_key, SUM(amount) back FROM fact_returns GROUP BY product_key) r USING(product_key) WHERE s.product_key IN (1,4)' },
                { text: ['Mango juice changed category in February. Show how much of it was sold under each category (category, total)', 'ফেব্রুয়ারিতে Mango juice-এর category বদলেছে। কোন category-তে কত বিক্রি হয়েছে দেখান (category, total)'], hint: ['The two versions have different product_key values, so a normal join already keeps history right.', 'দুটি রূপের product_key আলাদা, তাই সাধারণ join-ই ইতিহাস ঠিক রাখে।'], want: "SELECT p.category, SUM(f.amount) FROM fact_sales f JOIN dim_product p USING(product_key) WHERE p.product = 'Mango juice' GROUP BY p.category" }],
            after: ['The wrong version of question 3 shows 4,800 taka of rice sales. The truth is 2,400. Whenever you join two fact tables, sum first.', '৩ নম্বর প্রশ্নের ভুল উত্তরে চালের বিক্রি দেখায় ৪,৮০০ টাকা। আসলে ২,৪০০। দুটি fact table join করার আগে সবসময় আলাদা যোগ করে নিন।'] },
        { id: 'partition-plan', type: 'studio', minutes: 10, title: ['Make a slow query cheap', 'ধীর query-কে সস্তা করুন'],
            goal: ['A made-up company has 240 GB of sales in CSV: 24 months, 10 cities, 2 million customers, 20 columns. Every morning one query asks for last month’s sales in Dhaka and uses 3 columns. Store the data so this query reads very little.', 'কাল্পনিক একটি কোম্পানির ২৪০ GB বিক্রির data CSV-তে আছে: ২৪ মাস, ১০ শহর, ২০ লাখ customer, ২০টি column। প্রতিদিন সকালে একটি query ঢাকার গত মাসের বিক্রি চায়, লাগে ৩টি column। এমনভাবে data রাখুন যেন query খুব কম পড়ে।'],
            learn: ['The engine can skip data in two ways: whole folders (partitions) and whole columns (Parquet). Very small files bring back the wait, because each one must be opened.', 'Engine দুভাবে data বাদ দিতে পারে: পুরো folder (partition) ও পুরো column (Parquet)। File খুব ছোট হলে অপেক্ষা আবার বাড়ে, কারণ প্রতিটি খুলতে হয়।'],
            controls: [
                { id: 'format', label: ['File format', 'File format'], type: 'select', value: 'csv', options: [{ id: 'csv', text: ['CSV', 'CSV'] }, { id: 'parquet', text: ['Parquet', 'Parquet'] }] },
                { id: 'cols', label: ['The query asks for', 'Query যা চায়'], type: 'select', value: 'all', options: [{ id: 'all', text: ['SELECT * (20 columns)', 'SELECT * (২০টি column)'] }, { id: 'need', text: ['Only the 3 columns it needs', 'শুধু দরকারি ৩টি column'] }] },
                { id: 'part', label: ['One folder for each', 'প্রতিটির জন্য এক folder'], type: 'select', value: 'none', options: [{ id: 'none', text: ['No folders', 'Folder নেই'] }, { id: 'customer', text: ['Customer', 'Customer'] }, { id: 'month', text: ['Month', 'মাস'] }, { id: 'monthcity', text: ['Month and city', 'মাস ও শহর'] }] },
                { id: 'mb', label: ['Target file size', 'File-এর লক্ষ্য আকার'], type: 'range', min: 4, max: 512, step: 4, unit: 'MB', value: 4 }],
            view(v, pick) {
                const total = v.format === 'parquet' ? 60 : 240, parts = { none: 1, customer: 2e6, month: 24, monthcity: 240 }[v.part], share = { none: 1, customer: 1, month: 1 / 24, monthcity: 1 / 240 }[v.part];
                const scan = total * share * (v.format === 'parquet' && v.cols === 'need' ? 3 / 20 : 1), perPart = Math.max(1, Math.ceil(total * 1024 / parts / v.mb)), all = perPart * parts, open = Math.round(all * share);
                const say = n => pick([n.toLocaleString('en-US', { maximumFractionDigits: n < 1 ? 3 : 1 }), n.toLocaleString('bn-BD', { maximumFractionDigits: n < 1 ? 3 : 1 })]);
                let cells = '';
                for (let c = 0; c < 10; c++) for (let m = 0; m < 24; m++) { const read = v.part === 'month' ? m === 23 : v.part === 'monthcity' ? m === 23 && c === 0 : true, need = m === 23 && c === 0; cells += `<rect x="${70 + m * 17}" y="${30 + c * 16}" width="14" height="13" rx="2" fill="${read ? 'var(--accent)' : 'var(--line)'}" opacity="${read ? 0.85 : 0.6}"${need ? ' stroke="var(--ink)" stroke-width="2.5"' : ''}/>`; }
                const w = Math.max(2, Math.log10(Math.max(scan, 0.01) * 100) / Math.log10(24000) * 480);
                return `<svg viewBox="0 0 490 316" width="100%" role="img" aria-label="${pick(['Parts of the data that the query reads', 'Query data-র যে অংশ পড়ে'])}" font-family="inherit" fill="var(--ink)">
<text x="4" y="16" font-size="14">${pick(['24 months →  coloured = read, thick border = needed', '২৪ মাস →  রঙিন = পড়া হচ্ছে, মোটা দাগ = আসলে দরকার'])}</text><text x="4" y="42" font-size="14">${pick(['Dhaka', 'ঢাকা'])}</text><text x="4" y="104" font-size="14">${pick(['9 other', 'আরও ৯টি'])}</text><text x="4" y="121" font-size="14">${pick(['cities', 'শহর'])}</text>${cells}
<text x="4" y="218" font-size="16" font-weight="700">${pick(['Read from storage', 'Storage থেকে পড়ে'])}: ${say(scan)} GB</text><rect x="4" y="227" width="480" height="12" rx="6" fill="var(--line)"/><rect x="4" y="227" width="${w}" height="12" rx="6" fill="var(--accent)"/>
<text x="4" y="272" font-size="16" font-weight="700">${pick(['Files opened by the query', 'Query যত file খোলে'])}: ${say(open)}</text><text x="4" y="300" font-size="16">${pick(['Files stored in total', 'মোট file'])}: ${say(all)}</text></svg>
<p style="font-size:13px;color:var(--ink-soft)">${pick(['Simplified: we assume Parquet makes this data 4 times smaller, all columns are equal in size, and folders are equal. Real data varies. The bar uses a log scale: a little shorter means many times less.', 'সহজ হিসাব: ধরা হয়েছে Parquet-এ এই data ৪ গুণ ছোট হয়, সব column সমান, সব folder সমান। আসল data-তে কমবেশি হয়। দাগটি log scale-এ আঁকা: একটু ছোট মানে বহুগুণ কম।'])}</p>`;
            },
            tasks: [
                { text: ['Read less than 1 GB', '১ GB-র কম পড়ুন'], hint: ['You need all three: a format that can skip columns, a query that asks for few, and folders that match the question.', 'তিনটিই লাগবে: column বাদ দিতে পারে এমন format, অল্প column চাওয়া query, আর প্রশ্নের সঙ্গে মেলে এমন folder।'], check: v => v.format === 'parquet' && v.cols === 'need' && (v.part === 'month' || v.part === 'monthcity') },
                { text: ['Open 25 files or fewer', '২৫টি বা কম file খুলুন'], hint: ['Make each file bigger and watch the count fall.', 'File বড় করুন, সংখ্যা কমতে দেখুন।'], check: v => { const total = v.format === 'parquet' ? 60 : 240, parts = { none: 1, customer: 2e6, month: 24, monthcity: 240 }[v.part], share = { none: 1, customer: 1, month: 1 / 24, monthcity: 1 / 240 }[v.part]; return Math.round(Math.max(1, Math.ceil(total * 1024 / parts / v.mb)) * parts * share) <= 25; } },
                { text: ['Keep the whole store under 1,000 files, so cleaning up stays easy', 'গুছিয়ে রাখা সহজ হয় যেন, মোট file ১,০০০-এর নিচে রাখুন'], hint: ['Try the Customer folders once to see what goes wrong. Then go back to a choice with few different values.', 'একবার Customer folder বেছে দেখুন কী হয়। তারপর আলাদা মান কম এমন কিছুতে ফিরুন।'], check: v => { const total = v.format === 'parquet' ? 60 : 240, parts = { none: 1, customer: 2e6, month: 24, monthcity: 240 }[v.part]; return Math.max(1, Math.ceil(total * 1024 / parts / v.mb)) * parts < 1000; } }],
            solution: { format: 'parquet', cols: 'need', part: 'month', mb: 128 },
            after: ['From 240 GB to under 1 GB, with the same answer. Partition by what people filter on, keep the number of folders small, and never use SELECT * in a daily job.', '২৪০ GB থেকে ১ GB-র নিচে, উত্তর একই। মানুষ যা দিয়ে filter করেন তা ধরে partition করুন, folder কম রাখুন, আর প্রতিদিনের job-এ কখনো SELECT * দেবেন না।'] },
        { id: 'late-events', type: 'code', minutes: 20, title: ['Count events that arrive late', 'দেরিতে আসা event গোনা'],
            goal: ['A made-up bus app sends a small event for each ticket. Phones lose signal, so events arrive out of order and sometimes twice. Count tickets for each time window, and decide which events are too late.', 'কাল্পনিক একটি বাসের app প্রতি টিকিটে ছোট একটি event পাঠায়। ফোনের signal চলে যায়, তাই event এলোমেলো ক্রমে আসে, কখনো দুবার। প্রতি window-তে টিকিট গুনুন, আর কোন event বেশি দেরি করেছে ঠিক করুন।'],
            learn: ['Watermark = the newest event time seen so far, minus the allowed delay. A window from start to start + size is closed once the watermark reaches its end. Check an event against the watermark as it was before that event arrived.', 'Watermark = এ পর্যন্ত দেখা সবচেয়ে নতুন event-এর সময়, বিয়োগ অনুমোদিত দেরি। Watermark কোনো window-র শেষে পৌঁছালে window-টি বন্ধ। Event-টি আসার আগের watermark দিয়ে যাচাই করুন।'],
            fn: 'countWindows',
            starter: `// events: [{ id, t }] in the order they ARRIVED. t = second when the ticket was sold.
// size: length of a window in seconds. delay: how many seconds we wait for late events.
// Return { counts: { "0": 2, "10": 1 }, late: ["id", ...] }  (the key is the start of the window)
function countWindows(events, size, delay) {
  const counts = {}, late = [];
  for (const e of events) {
    const start = Math.floor(e.t / size) * size;
    // 1. Skip an id you have already seen.
    // 2. If the window is already closed, put the id in late.
    // 3. Otherwise count it, then move the watermark.
    counts[start] = (counts[start] || 0) + 1;
  }
  return { counts, late };
}`,
            solution: `function countWindows(events, size, delay) {
  const counts = {}, late = [], seen = new Set();
  let newest = -Infinity;
  for (const e of events) {
    if (seen.has(e.id)) continue;
    seen.add(e.id);
    const start = Math.floor(e.t / size) * size;
    if (start + size <= newest - delay) { late.push(e.id); continue; }
    counts[start] = (counts[start] || 0) + 1;
    newest = Math.max(newest, e.t);
  }
  return { counts, late };
}`,
            tests: [
                { label: ['Events in order', 'ঠিক ক্রমে আসা event'], args: [[{ id: 'a', t: 1 }, { id: 'b', t: 9 }, { id: 'c', t: 12 }], 10, 5], want: { counts: { 0: 2, 10: 1 }, late: [] } },
                { label: ['The same event twice', 'একই event দুবার'], args: [[{ id: 'a', t: 3 }, { id: 'a', t: 3 }, { id: 'b', t: 4 }], 10, 5], want: { counts: { 0: 2 }, late: [] } },
                { label: ['A little late, still counted', 'সামান্য দেরি, তবু গোনা হবে'], args: [[{ id: 'a', t: 2 }, { id: 'b', t: 13 }, { id: 'c', t: 8 }], 10, 5], want: { counts: { 0: 2, 10: 1 }, late: [] } },
                { label: ['Too late: the window is closed', 'বেশি দেরি: window বন্ধ'], args: [[{ id: 'a', t: 2 }, { id: 'b', t: 15 }, { id: 'c', t: 8 }], 10, 5], want: { counts: { 0: 1, 10: 1 }, late: ['c'] } },
                { label: ['Wait longer and the same event counts', 'বেশি অপেক্ষা করলে একই event গোনা যায়'], args: [[{ id: 'a', t: 2 }, { id: 'b', t: 15 }, { id: 'c', t: 8 }], 10, 20], want: { counts: { 0: 2, 10: 1 }, late: [] } },
                { label: ['A busy minute', 'ব্যস্ত এক মিনিট'], args: [[{ id: 'a', t: 58 }, { id: 'b', t: 61 }, { id: 'c', t: 125 }, { id: 'b', t: 61 }, { id: 'd', t: 59 }, { id: 'e', t: 119 }], 60, 10], want: { counts: { 0: 1, 60: 2, 120: 1 }, late: ['d'] } }],
            after: ['Compare checks 4 and 5: the same events, but a longer wait gives a fuller count and a later answer. That choice belongs to the business. Late events are not thrown away; they go to their own list and are added in a nightly repair.', '৪ ও ৫ নম্বর যাচাই মিলিয়ে দেখুন: event একই, কিন্তু বেশি অপেক্ষায় হিসাব পূর্ণ হয়, উত্তর আসে দেরিতে। কতটা অপেক্ষা করবেন তা ব্যবসার প্রয়োজন ঠিক করে। দেরির event ফেলে দেওয়া হয় না; আলাদা তালিকায় থাকে, রাতের সংশোধনে যোগ হয়।'] },
        { id: 'customer-history', type: 'sql', minutes: 40, title: ['Remember where the customer lived', 'গ্রাহক তখন কোথায় থাকতেন, মনে রাখুন'],
 goal: ['A made-up shop overwrote customer addresses, so last year’s sales moved to the wrong city. Its new table keeps history. Use it, and record a move correctly.', 'কাল্পনিক দোকান গ্রাহকের ঠিকানা মুছে নতুনটি লিখত, তাই গত বছরের বিক্রি ভুল শহরে চলে গেছে। নতুন টেবিল ইতিহাস রাখে। সেটি ব্যবহার করুন, একটি বাসা বদল ঠিকভাবে লিখুন।'],
 learn: ['Each version has valid_from and valid_to. The current one has valid_to = 9999-12-31. A sale belongs to the version where valid_from <= sale date < valid_to. This is a type 2 slowly changing dimension.', 'প্রতিটি version-এ valid_from ও valid_to থাকে। বর্তমানটির valid_to = 9999-12-31। যে version-এ valid_from <= বিক্রির তারিখ < valid_to, বিক্রি সেটির। এটাই type 2 slowly changing dimension।'],
 after: ['History costs a little space and saves arguments: the report for March gives the same answer in May and in December.', 'ইতিহাস রাখতে সামান্য জায়গা লাগে, কিন্তু তর্ক বাঁচে: মার্চের report মে আর ডিসেম্বরে একই উত্তর দেয়।'],
 seed: `CREATE TABLE dim_customer(row_id INTEGER PRIMARY KEY, customer_id INTEGER, name TEXT, city TEXT, valid_from TEXT, valid_to TEXT);
INSERT INTO dim_customer VALUES (1,10,'Rima','Khulna','2025-01-01','2025-07-01'),(2,10,'Rima','Dhaka','2025-07-01','9999-12-31'),(3,11,'Tareq','Sylhet','2025-01-01','9999-12-31'),(4,12,'Mitu','Dhaka','2025-03-01','9999-12-31');
CREATE TABLE fact_sale(sale_id INTEGER PRIMARY KEY, customer_id INTEGER, sold_on TEXT, taka INTEGER);
INSERT INTO fact_sale VALUES (1,10,'2025-02-10',500),(2,10,'2025-07-01',800),(3,11,'2025-05-05',300),(4,12,'2025-08-09',200),(5,10,'2025-06-30',100),(6,11,'2025-11-20',700);`,
 starter: 'SELECT * FROM dim_customer;',
 tasks: [
 { text: ['List the current customers: customer_id, name and city.', 'বর্তমান গ্রাহকদের তালিকা: customer_id, name ও city।'], hint: ['The current version has a far-away valid_to.', 'বর্তমান version-এর valid_to অনেক দূরের তারিখ।'], want: `SELECT customer_id, name, city FROM dim_customer WHERE valid_to='9999-12-31'` },
 { text: ['Total taka per city, using the city at the time of the sale.', 'বিক্রির সময়ের শহর ধরে প্রতি শহরে মোট taka।'], hint: ['Join on the id and on the dates. Watch 1 July: it belongs to one version only.', 'id ও তারিখ দুটিতেই join করুন। ১ জুলাই খেয়াল করুন: এটি শুধু একটি version-এর।'], want: `SELECT c.city, SUM(s.taka) FROM fact_sale s JOIN dim_customer c ON c.customer_id=s.customer_id AND s.sold_on>=c.valid_from AND s.sold_on<c.valid_to GROUP BY c.city` },
 { text: ['Show how wrong the old report was: per city, total by today’s city minus total by the city at sale time. Only cities where it is not 0.', 'পুরোনো report কত ভুল ছিল দেখান: প্রতি শহরে আজকের শহর ধরে মোট বিয়োগ বিক্রির সময়ের শহর ধরে মোট। শুধু যেখানে ০ নয়।'], hint: ['Join the dimension twice, or build two totals and combine them with UNION ALL.', 'Dimension দুবার join করুন, অথবা দুটি যোগফল UNION ALL দিয়ে জুড়ুন।'], want: `SELECT city, SUM(t) AS diff FROM (SELECT c.city AS city, s.taka AS t FROM fact_sale s JOIN dim_customer c ON c.customer_id=s.customer_id AND c.valid_to='9999-12-31' UNION ALL SELECT c.city, -s.taka FROM fact_sale s JOIN dim_customer c ON c.customer_id=s.customer_id AND s.sold_on>=c.valid_from AND s.sold_on<c.valid_to) GROUP BY city HAVING SUM(t)<>0` },
 { text: ['Tareq moves to Barishal on 2026-01-15. Close his old version and add the new one. Do not change any other row.', 'তারেক 2026-01-15-এ Barishal-এ যান। পুরোনো version বন্ধ করে নতুনটি যোগ করুন। অন্য সারি বদলাবেন না।'], hint: ['One UPDATE of the current row, then one INSERT. The end of one is the start of the next.', 'বর্তমান সারিতে একটি UPDATE, তারপর একটি INSERT। একটির শেষ হলো পরেরটির শুরু।'], check: ({ run }) => { const r = run('SELECT customer_id, name, city, valid_from, valid_to FROM dim_customer ORDER BY customer_id, valid_from').map(x => x.join('|')).join('\n'); return r === ['10|Rima|Khulna|2025-01-01|2025-07-01', '10|Rima|Dhaka|2025-07-01|9999-12-31', '11|Tareq|Sylhet|2025-01-01|2026-01-15', '11|Tareq|Barishal|2026-01-15|9999-12-31', '12|Mitu|Dhaka|2025-03-01|9999-12-31'].join('\n'); }, solution: `UPDATE dim_customer SET valid_to='2026-01-15' WHERE customer_id=11 AND valid_to='9999-12-31'; INSERT INTO dim_customer(customer_id,name,city,valid_from,valid_to) VALUES (11,'Tareq','Barishal','2026-01-15','9999-12-31');` },
 { text: ['Write a data test: list customer_id values that do not have exactly one current version, or whose versions overlap. After your change it must return no rows, so also return the text ok when there are none.', 'একটি data test লিখুন: যেসব customer_id-র ঠিক একটি বর্তমান version নেই বা version একটির ওপর আরেকটি পড়েছে। কিছু না পেলে ok লেখা একটি সারি দিন।'], hint: ['COUNT with a condition finds the first problem, a self join with a.valid_from < b.valid_to finds the second. Then: SELECT CASE WHEN COUNT(*)=0 THEN …', 'শর্তসহ COUNT প্রথম সমস্যা, আর a.valid_from < b.valid_to দিয়ে self join দ্বিতীয়টি ধরে। তারপর: SELECT CASE WHEN COUNT(*)=0 THEN …'], check: ({ rows, query }) => rows.length === 1 && String(rows[0][0]).toLowerCase() === 'ok' && /dim_customer/i.test(query) && /valid_to/i.test(query) && /count|exists/i.test(query), solution: `SELECT CASE WHEN COUNT(*)=0 THEN 'ok' ELSE 'broken' END FROM (SELECT customer_id FROM dim_customer GROUP BY customer_id HAVING SUM(valid_to='9999-12-31')<>1 UNION SELECT a.customer_id FROM dim_customer a JOIN dim_customer b ON a.customer_id=b.customer_id AND a.row_id<b.row_id AND a.valid_from<b.valid_to AND b.valid_from<a.valid_to)` }] },
        { id: 'backfill-plan', type: 'code', minutes: 45, title: ['Rerun only what is wrong', 'যা ভুল শুধু তাই আবার চালান'],
 goal: ['A made-up sales pipeline had a bug for a few days. Work out which tasks to rerun, for which days, and in what order.', 'কাল্পনিক বিক্রির pipeline-এ কয়েক দিন একটি ভুল ছিল। কোন কাজ, কোন কোন দিনের জন্য, কোন ক্রমে আবার চালাতে হবে বের করুন।'],
 learn: ['A changed task spoils everything that reads from it, and everything that reads from those. A task with a window of 7 days uses the last 7 days, so one bad day spoils the 6 days after it too.', 'বদলানো কাজ থেকে যারা পড়ে তারা সবাই নষ্ট, আর তাদের থেকে যারা পড়ে তারাও। ৭ দিনের window-এর কাজ শেষ ৭ দিন ব্যবহার করে, তাই একটি খারাপ দিন পরের ৬ দিনও নষ্ট করে।'],
 after: ['Backfills go wrong when people forget rolling windows. Idempotent tasks make the rerun safe; a plan makes it small.', 'Rolling window ভুলে গেলে backfill ভুল হয়। Idempotent কাজ আবার চালানো নিরাপদ করে, পরিকল্পনা সেটিকে ছোট রাখে।'],
 fn: 'backfill', starter: `// tasks: { name: { reads: [names], window: days } }  window 1 = only the same day
// fixed: the task whose code was wrong. from, to: first and last bad day (numbers). today: last day that exists
// Return the reruns as 'day:task', sorted by day, and inside a day every task after the ones it reads
// (when both could run, A to Z).
function backfill(tasks, fixed, from, to, today) {
  return [];
}`,
 solution: `function backfill(tasks, fixed, from, to, today) {
  const order = [], names = Object.keys(tasks).sort();
  while (order.length < names.length) order.push(names.find(n => !order.includes(n) && tasks[n].reads.every(r => order.includes(r))));
  const bad = { [fixed]: new Set() };
  for (let d = from; d <= to; d++) bad[fixed].add(d);
  for (const n of order) {
    if (n === fixed) continue;
    const days = new Set();
    for (const r of tasks[n].reads) for (const d of bad[r] || []) for (let k = 0; k < tasks[n].window; k++) if (d + k <= today) days.add(d + k);
    if (days.size) bad[n] = days;
  }
  const out = [];
  for (let d = from; d <= today; d++) for (const n of order) if (bad[n]?.has(d)) out.push(d + ':' + n);
  return out;
}`,
 tests: [
 { args: [{ load: { reads: [], window: 1 }, clean: { reads: ['load'], window: 1 }, report: { reads: ['clean'], window: 1 }, users: { reads: ['load'], window: 1 } }, 'clean', 3, 4, 9], want: ['3:clean', '3:report', '4:clean', '4:report'], label: ['Load and users were right, so leave them', 'Load ও users ঠিক ছিল, তাই থাক'] },
 { args: [{ clean: { reads: [], window: 1 }, weekly: { reads: ['clean'], window: 3 } }, 'clean', 5, 5, 9], want: ['5:clean', '5:weekly', '6:weekly', '7:weekly'], label: ['A 3-day window spreads one bad day', '৩ দিনের window একটি খারাপ দিন ছড়িয়ে দেয়'] },
 { args: [{ clean: { reads: [], window: 1 }, weekly: { reads: ['clean'], window: 3 } }, 'clean', 8, 9, 9], want: ['8:clean', '8:weekly', '9:clean', '9:weekly'], label: ['Do not rerun tomorrow', 'আগামীকাল চালাবেন না'] },
 { args: [{ alarm: { reads: ['sum'], window: 1 }, sum: { reads: ['clean', 'users'], window: 1 }, users: { reads: ['clean'], window: 1 }, clean: { reads: [], window: 1 } }, 'clean', 2, 2, 5], want: ['2:clean', '2:users', '2:sum', '2:alarm'], label: ['The order follows what each task reads, not the alphabet', 'ক্রম নির্ভর করে কে কী পড়ে তার ওপর, বর্ণমালায় নয়'] },
 { args: [{ clean: { reads: [], window: 1 }, week: { reads: ['clean'], window: 2 }, trend: { reads: ['week'], window: 2 } }, 'clean', 1, 1, 9], want: ['1:clean', '1:week', '1:trend', '2:week', '2:trend', '3:trend'], label: ['Two windows in a row add up', 'পরপর দুটি window যোগ হয়'] }] },
        { id: 'private-lineage', type: 'code', minutes: 45, title: ['Follow a phone number through the pipeline', 'Pipeline ধরে একটি ফোন নম্বর অনুসরণ করুন'],
 goal: ['A made-up clinic wants to publish its report tables. Find every published column that still carries personal data, and show where it came from.', 'কাল্পনিক ক্লিনিক তার report টেবিল প্রকাশ করতে চায়। প্রকাশিত যেসব column-এ এখনো ব্যক্তিগত data আছে খুঁজে বের করুন, কোথা থেকে এসেছে দেখান।'],
 learn: ['A column made from a personal column is personal too, unless the step really removes the person. Here count and sum remove it when the group has at least 10 people. A hash does not: the same phone still gives the same code.', 'ব্যক্তিগত column থেকে বানানো column-ও ব্যক্তিগত, যদি না ধাপটি সত্যিই মানুষটিকে মুছে দেয়। এখানে অন্তত ১০ জনের দলে count ও sum তা মুছে দেয়। Hash মোছে না: একই ফোন একই code দেয়।'],
 after: ['Lineage answers two hard questions fast: where did this number come from, and where must we delete this person?', 'Lineage দুটি কঠিন প্রশ্নের দ্রুত উত্তর দেয়: সংখ্যাটি কোথা থেকে এল, আর এই মানুষটির data কোথায় কোথায় মুছতে হবে?'],
 fn: 'leaks', starter: `// personal: source columns, e.g. ['patients.phone']
// steps: { to: 'report.x', from: ['a.b', ...], how: 'copy' | 'hash' | 'join' | 'count' | 'sum', group: people per group (count and sum) }
//        steps may be listed in any order
// published: list of columns
// Return [{ column, sources: [personal source columns, A to Z] }] for unsafe published columns, in the order of published.
function leaks(personal, steps, published) {
  return [];
}`,
 solution: `function leaks(personal, steps, published) {
  const trace = (column, seen = []) => {
    if (seen.includes(column)) return [];
    if (personal.includes(column)) return [column];
    return steps.filter(s => s.to === column && !(['count', 'sum'].includes(s.how) && s.group >= 10)).flatMap(s => s.from.flatMap(f => trace(f, [...seen, column])));
  };
  return published.map(column => ({ column, sources: [...new Set(trace(column))].sort() })).filter(x => x.sources.length);
}`,
 tests: [
 { args: [['patients.phone'], [{ to: 'clean.phone', from: ['patients.phone'], how: 'copy' }, { to: 'report.contact', from: ['clean.phone'], how: 'copy' }], ['report.contact']], want: [{ column: 'report.contact', sources: ['patients.phone'] }], label: ['Two copies later it is still a phone number', 'দুবার copy-র পরও এটি ফোন নম্বর'] },
 { args: [['patients.phone'], [{ to: 'report.code', from: ['patients.phone'], how: 'hash' }, { to: 'report.visits', from: ['patients.phone'], how: 'count', group: 40 }], ['report.visits', 'report.code']], want: [{ column: 'report.code', sources: ['patients.phone'] }], label: ['A hash leaks, a big count does not', 'Hash ফাঁস করে, বড় দলের গণনা করে না'] },
 { args: [['patients.age', 'patients.illness'], [{ to: 'report.sick', from: ['patients.illness'], how: 'count', group: 2 }], ['report.sick']], want: [{ column: 'report.sick', sources: ['patients.illness'] }], label: ['A group of two people is not a crowd', 'দুজনের দল ভিড় নয়'] },
 { args: [['p.name', 'p.phone'], [{ to: 'r.label', from: ['m.a', 'm.b'], how: 'join' }, { to: 'm.b', from: ['p.phone', 's.city'], how: 'join' }, { to: 'm.a', from: ['p.name'], how: 'copy' }], ['r.label', 's.city']], want: [{ column: 'r.label', sources: ['p.name', 'p.phone'] }], label: ['Two people columns meet in one label', 'দুটি ব্যক্তিগত column এক label-এ মিলেছে'] },
 { args: [['p.phone'], [{ to: 'a.x', from: ['b.y'], how: 'copy' }, { to: 'b.y', from: ['a.x', 'p.phone'], how: 'copy' }], ['a.x', 'p.phone']], want: [{ column: 'a.x', sources: ['p.phone'] }, { column: 'p.phone', sources: ['p.phone'] }], label: ['A loop between tables, and a raw column published by mistake', 'দুই টেবিলের loop, আর ভুলে প্রকাশ করা raw column'] }] }
    ]
});
