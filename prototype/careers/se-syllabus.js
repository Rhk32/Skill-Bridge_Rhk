// Software Engineer learning syllabus: 16 modules in 4 stages, built from four kinds of public source.
//   1. BUET and University of Dhaka CSE courses        2. Online courses, compared module by module, and CS2023
//   3. 26 public job postings (collected 10 Dec 2026)  4. 10 public interview stories from Bangladesh
// Rules: link to sources, never copy their text. Say "aligned to public course outlines", never "certified",
// "accredited" or "endorsed". Posting and story counts are small samples, not "the market".
// Counts shown in the app are calculated from the rows below (SE_SYLLABUS.jobCount / interviewCount).
// Practice questions are original SkillBridge questions, not questions leaked from any company.
// The first course of each module is SkillBridge's own pick; "pick" gives the reason. Text pairs are [English, Bangla].
const SE_SYLLABUS = {
    version: 2,
    checkedOn: '2026-12-23',
    bdSources: {
        buet: { name: 'BUET', programme: 'B.Sc. in CSE', note: ['Course contents, 2023 version (Level 4 Term 2: 2016 version)', 'কোর্সের বিষয়বস্তু, ২০২৩ সংস্করণ (Level 4 Term 2: ২০১৬ সংস্করণ)'], url: 'https://cse.buet.ac.bd/academics/ug_courses' },
        du: { name: 'University of Dhaka', programme: 'B.Sc. (Hons) in CSE', note: ['Curriculum from 2023-2024; the public list gives course titles only', '২০২৩-২০২৪ থেকে কারিকুলাম; প্রকাশিত তালিকায় শুধু কোর্সের নাম আছে'], url: 'https://ssl.du.ac.bd/fontView/images/syllabus/1726402653CSEDU_UG_Curriculum_Web_VERSION_26Pages.pdf' }
    },
    guidelines: { cs2023: { name: 'CS2023 (ACM, IEEE-CS, AAAI)', note: ['International computer science curriculum guidelines', 'আন্তর্জাতিক কম্পিউটার বিজ্ঞান কারিকুলাম নির্দেশিকা'], url: 'https://csed.acm.org/knowledge-areas/' } },
    // access: free = the page says the course or its material is free; open = we could read it online without an account
    // (the page states no price); signin = needs an account; paid = the page says payment is needed for full access.
    courses: {
        learncpp: { name: 'LearnCpp', by: 'learncpp.com', access: 'free', url: 'https://www.learncpp.com/' },
        cs50: { name: 'CS50 (Fall 2026)', by: 'Harvard', access: 'open', url: 'https://cs50.harvard.edu/college/2026/fall/syllabus/' },
        cs50p: { name: 'CS50 Python', by: 'Harvard', access: 'open', url: 'https://cs50.harvard.edu/python/weeks/' },
        pymooc: { name: 'Python Programming MOOC 2026', by: 'University of Helsinki', access: 'open', url: 'https://programming-26.mooc.fi/' },
        missing: { name: 'Missing Semester 2026', by: 'MIT', access: 'free', url: 'https://missing.csail.mit.edu/2026' },
        progit: { name: 'Pro Git book', by: 'git-scm.com', access: 'open', url: 'https://git-scm.com/book/en/v2' },
        mit61200: { name: '6.1200J Mathematics for Computer Science', by: 'MIT OpenCourseWare', access: 'free', url: 'https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/lists/lecture-notes/' },
        mit6005: { name: '6.005 Software Construction', by: 'MIT OpenCourseWare', access: 'free', url: 'https://ocw.mit.edu/courses/6-005-software-construction-spring-2016/pages/readings/' },
        mit6006: { name: '6.006 Introduction to Algorithms', by: 'MIT OpenCourseWare', access: 'free', url: 'https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/calendar' },
        algs1: { name: 'Algorithms, Part I', by: 'Princeton, on Coursera', access: 'free', url: 'https://www.coursera.org/learn/algorithms-part1' },
        algs2: { name: 'Algorithms, Part II', by: 'Princeton, on Coursera', access: 'free', url: 'https://www.coursera.org/learn/algorithms-part2' },
        testing: { name: 'Introduction to Software Testing', by: 'University of Minnesota, on Coursera', access: 'paid', url: 'https://www.coursera.org/learn/introduction-software-testing' },
        ostep: { name: 'Operating Systems: Three Easy Pieces', by: 'University of Wisconsin-Madison', access: 'free', url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/' },
        mit61810: { name: '6.1810 Operating System Engineering (Fall 2026)', by: 'MIT', access: 'open', url: 'https://pdos.csail.mit.edu/6.828/2026/schedule.html' },
        kurose: { name: 'Computer Networking: a Top-Down Approach, video lectures', by: 'Jim Kurose, UMass Amherst', access: 'open', url: 'https://gaia.cs.umass.edu/kurose_ross/online_lectures.htm' },
        cs50sql: { name: 'CS50 SQL', by: 'Harvard', access: 'free', url: 'https://cs50.harvard.edu/sql' },
        cmudb: { name: '15-445 Database Systems (Fall 2025)', by: 'Carnegie Mellon University', access: 'open', url: 'https://15445.courses.cs.cmu.edu/fall2025/schedule.html' },
        odin: { name: 'Full Stack JavaScript path', by: 'The Odin Project', access: 'free', url: 'https://theodinproject.com/paths/2' },
        mdn: { name: 'Learn web development, core modules', by: 'MDN Web Docs', access: 'open', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core' },
        react: { name: 'Learn React', by: 'react.dev', access: 'open', url: 'https://react.dev/learn' },
        cs50web: { name: 'CS50 Web', by: 'Harvard', access: 'free', url: 'https://cs50.harvard.edu/web/' },
        fso: { name: 'Full Stack Open', by: 'University of Helsinki', access: 'free', url: 'https://fullstackopen.com/en/about/' },
        portswigger: { name: 'Web Security Academy', by: 'PortSwigger', access: 'open', url: 'https://portswigger.net/web-security/all-topics/index.html' },
        cs50cyber: { name: 'CS50 Cybersecurity', by: 'Harvard', access: 'free', url: 'https://cs50.harvard.edu/cybersecurity' },
        owasp: { name: 'OWASP Top 10 (2025)', by: 'OWASP', access: 'open', url: 'https://top10.owasp.org/2025/0x00_2025-Introduction/' },
        alberta: { name: 'Software Design and Architecture', by: 'University of Alberta, on Coursera', access: 'paid', url: 'https://www.coursera.org/specializations/software-design-architecture' },
        primer: { name: 'System Design Primer', by: 'Donne Martin, on GitHub', access: 'open', url: 'https://github.com/donnemartin/system-design-primer/blob/master/README.md' },
        docker: { name: 'DevOps with Docker 2026', by: 'University of Helsinki', access: 'free', url: 'https://courses.mooc.fi/org/uh-cs/courses/devops-with-docker-spring-2026' },
        aws: { name: 'AWS Cloud Practitioner Essentials', by: 'Amazon Web Services', access: 'signin', url: 'https://aws.amazon.com/blogs/training-and-certification/new-aws-cloud-practitioner-essentials' },
        scrum: { name: 'The Scrum Guide (2020)', by: 'Ken Schwaber and Jeff Sutherland', access: 'free', url: 'https://www.scrum.org/resources/scrum-guide' },
        genai: { name: 'Generative AI for Beginners', by: 'Microsoft', access: 'open', url: 'https://microsoft.github.io/generative-ai-for-beginners/README.md' },
        mlcc: { name: 'Machine Learning Crash Course', by: 'Google', access: 'open', url: 'https://developers.google.com/machine-learning/crash-course' },
        tih: { name: 'Tech Interview Handbook', by: 'Yangshun Tay', access: 'open', url: 'https://techinterviewhandbook.org/algorithms/introduction' },
        star: { name: 'STAR answers and behavioural questions', by: 'Tech Interview Handbook', access: 'open', url: 'https://techinterviewhandbook.org/star-format/' }
    },
    // topics = module ids that the writer says were tested or discussed. "year" is when the story was published.
    interviews: [
        { id: 'therap-2025', company: 'Therap (BD)', role: 'Associate Software Engineer', year: 2025, url: 'https://tahanima.github.io/recruitment-stories-experience-of-taufiq-at-therap', topics: ['dsa', 'oop', 'databases', 'operating-systems', 'career'] },
        { id: 'therap-2024', company: 'Therap (BD)', role: 'Associate Software Engineer', year: 2024, url: 'https://tahanima.github.io/recruitment-stories-experience-of-sohan-at-therap', topics: ['dsa', 'oop', 'databases', 'networking', 'career'] },
        { id: 'therap-2022', company: 'Therap (BD)', role: 'Associate Software Engineer', year: 2022, url: 'https://tahanima.github.io/recruitment-stories-experience-of-raian-at-therap', topics: ['programming', 'dsa', 'databases', 'career'] },
        { id: 'therap-2021', company: 'Therap (BD)', role: 'Associate Software Engineer', year: 2021, url: 'https://tahanima.github.io/recruitment-stories-experience-of-soumik-at-therap', topics: ['programming', 'dsa', 'oop', 'networking', 'design', 'career'] },
        { id: 'srbd-2026', company: 'Samsung R&D Institute Bangladesh', role: 'Intern', year: 2026, url: 'https://tahanima.github.io/recruitment-stories-experience-of-farhan-at-srbd/', topics: ['dsa', 'oop', 'tools', 'career'] },
        { id: 'srbd-2020', company: 'Samsung R&D Institute Bangladesh', role: 'Software Engineer', year: 2020, url: 'https://tahanima.github.io/recruitment-stories-experience-of-anika-at-srbd', topics: ['programming', 'dsa', 'oop', 'career'] },
        { id: 'selise-2025', company: 'SELISE Digital Platforms', role: 'Software Engineer', year: 2025, url: 'https://tahanima.github.io/recruitment-stories-experience-of-tanvir-at-selise', topics: ['programming', 'oop', 'databases', 'design', 'career'] },
        { id: 'technonext-2025', company: 'TechnoNext', role: 'Junior Software Engineer', year: 2025, url: 'https://tahanima.github.io/recruitment-stories-experience-of-redwanur-at-technonext', topics: ['dsa', 'oop', 'databases', 'design', 'delivery', 'career'] },
        { id: 'cefalo-2025', company: 'Cefalo Bangladesh', role: 'Intern', year: 2025, url: 'https://tahanima.github.io/recruitment-stories-experience-of-sumonta-at-cefalo', topics: ['dsa', 'oop', 'databases', 'career'] },
        { id: 'fsmb-2024', company: 'Frontier Semiconductor Bangladesh', role: 'Software Engineer (R&D)', year: 2024, url: 'https://medium.com/@rokonuzzamanreza/software-engineer-r-d-interview-experience-in-frontier-semiconductor-bangladesh-fsmb-334f90577c03', topics: ['programming', 'dsa', 'oop', 'networking', 'operating-systems', 'career'] }
    ],
    // Public postings. Skill tags were made with AI help; reviewed = the project lead checked it against the original (12 Dec 2026).
    postings: [
        {"id": "bd.gigatech.jse", "market": "BD", "employer": "Giga Tech Limited", "title": "Junior Software Engineer", "url": "https://gigatechltd.com/jobs/junior-software-engineer/", "reviewed": false, "skills": ["cs-degree", "software-design", "python", "linux", "javascript", "problem-solving", "communication", "teamwork", "learning", "sql-relational", "postgresql", "git", "django-flask", "typescript", "node", "angular-vue", "ai-ml", "agile"]},
        {"id": "bd.bdtask.jr-python", "market": "BD", "employer": "Bdtask Limited", "title": "Junior Software Engineer (Python/Django)", "url": "https://www.bdtask.com/career/jr-python-developer.php", "reviewed": true, "skills": ["cs-degree", "python", "django-flask", "rest-api", "ci-cd", "cloud", "git", "nosql", "debugging-performance"]},
        {"id": "bd.bssoln.ai-eng-junior", "market": "BD", "employer": "Bangladesh Software Solution", "title": "AI Engineer (Junior/Trainee)", "url": "https://bssoln.com/career/ai-engineer-junior-trainee/", "reviewed": true, "skills": ["oop", "problem-solving", "learning", "python", "php", "csharp-dotnet", "sql-relational", "html-css", "javascript", "communication", "ai-ml"]},
        {"id": "bd.therap.se", "market": "BD", "employer": "Therap (BD) Ltd.", "title": "Software Engineer", "url": "https://therap.hire.trakstar.com/jobs/fk0hw8r/", "reviewed": true, "skills": ["cs-degree", "any-language", "c-cpp", "csharp-dotnet", "java", "go", "python", "rust-scala-other", "dsa", "sql-relational", "communication"]},
        {"id": "bd.chaldal.jse-freshgrad", "market": "BD", "employer": "Chaldal", "title": "Junior Software Engineer (Fresh Graduate)", "url": "https://chaldal.tech/freshgrad.html", "reviewed": false, "skills": ["cs-degree", "any-language", "learning"]},
        {"id": "bd.gotipath.se", "market": "BD", "employer": "Gotipath", "title": "Software Engineer", "url": "https://jobs.smartrecruiters.com/gotipath/743999861783851", "reviewed": true, "skills": ["laravel", "php", "go", "mysql", "sql-relational", "oop", "rest-api", "microservices-distributed", "linux", "debugging-performance", "problem-solving", "react", "cloud"]},
        {"id": "bd.bracit.se-java", "market": "BD", "employer": "BRAC IT", "title": "Software Engineer / Sr. Software Engineer (Java/Spring/PostgreSQL)", "url": "https://www.iitjobs.com/job/software-engineer-sr-software-engineer-javaspringpostgresql-dhaka-bangladesh-243701", "reviewed": true, "skills": ["java", "spring", "sql-relational", "postgresql", "mysql", "oop", "dsa", "agile", "cs-degree", "message-broker"]},
        {"id": "bd.walton.sse", "market": "BD", "employer": "Walton Hi-tech Industries PLC", "title": "Senior Software Engineer", "url": "https://nextjobz.com.bd/jobs/senior-software-engineer-dhaka-IJOB202673887", "reviewed": false, "skills": ["cs-degree", "rest-api", "sql-relational", "security", "agile", "testing", "debugging-performance"]},
        {"id": "bd.pathao.entry-se", "market": "BD", "employer": "Pathao", "title": "Entry Level Software Engineer", "url": "https://thefinancialexpress.com.bd/jobs-and-opportunities/start-your-career-at-pathao-as-entry-level-software-engineer-1662026372", "reviewed": false, "skills": ["teamwork", "debugging-performance", "testing", "docker", "kubernetes"]},
        {"id": "bd.markopolo.se2", "market": "BD", "employer": "Markopolo AI INC", "title": "Software Engineer II", "url": "https://dhakacareers.com/jobs/software-engineer-ii-dhaka-markopolo-ai-inc/", "reviewed": true, "skills": ["cs-degree", "node", "typescript", "postgresql", "nosql", "message-broker", "react", "rest-api", "sql-relational", "ci-cd", "security", "llm-genai", "cloud", "ai-ml"]},
        {"id": "bd.diu.ai-se", "market": "BD", "employer": "Dhaka International University", "title": "AI Software Engineer", "url": "https://dhakacareers.com/jobs/ai-software-engineer-badda-dhaka-international-university/", "reviewed": false, "skills": ["cs-degree", "python", "ai-ml", "llm-genai", "documentation", "problem-solving", "teamwork", "communication", "learning"]},
        {"id": "bd.selise.fe-react", "market": "BD", "employer": "SELISE Group", "title": "Front End Software Engineer (React)", "url": "https://dhakacareers.com/jobs/front-end-software-engineer-react-dhaka-selise-group/", "reviewed": true, "skills": ["cs-degree", "react", "javascript", "typescript", "html-css", "microservices-distributed", "rest-api", "state-mgmt", "testing", "ci-cd", "docker", "software-design"]},
        {"id": "bd.eduzen.intern-java", "market": "BD", "employer": "Eduzen IT bd", "title": "Software Engineer Intern (Java Full-Stack)", "url": "https://dhakacareers.com/jobs/software-engineer-intern-mirpur-eduzen-it-bd/", "reviewed": false, "skills": ["cs-degree", "java", "spring", "html-css", "javascript", "react", "state-mgmt", "mysql", "postgresql", "sql-relational", "git", "rest-api", "linux", "problem-solving", "teamwork"]},
        {"id": "bd.dream71.se-laravel", "market": "BD", "employer": "Dream71 Bangladesh Limited", "title": "Software Engineer (Laravel)", "url": "https://dhakacareers.com/jobs/software-engineer-laravel-basundhara-ra-dream71-bangladesh-limited-dhaka/", "reviewed": false, "skills": ["cs-degree", "laravel", "php", "sql-relational", "mysql", "rest-api", "angular-vue", "react", "microservices-distributed"]},
        {"id": "bd.niftycoders.se-dotnet", "market": "BD", "employer": "Nifty Coders Pvt. Ltd.", "title": "Software Engineer (.NET)", "url": "https://dhakacareers.com/jobs/software-engineer-net-dhaka-nifty-coders/", "reviewed": false, "skills": ["cs-degree", "csharp-dotnet", "rest-api", "software-design", "sql-relational", "nosql", "git", "ci-cd", "agile", "docker", "kubernetes", "cloud"]},
        {"id": "us.airtable.newgrad", "market": "INT", "employer": "Airtable", "title": "Software Engineer, New Grad (2026)", "url": "https://job-boards.greenhouse.io/airtable/jobs/8409376002", "reviewed": false, "skills": ["cs-degree", "dsa", "software-design", "any-language", "ai-ml"]},
        {"id": "us.glean.univgrad", "market": "INT", "employer": "Glean", "title": "Software Engineer, University Grad", "url": "https://job-boards.greenhouse.io/gleanwork/jobs/4592324005", "reviewed": true, "skills": ["cs-degree", "go", "python", "java", "javascript", "c-cpp", "dsa", "software-design", "microservices-distributed", "cloud", "ai-ml", "teamwork", "learning"]},
        {"id": "us.palantir.newgrad-qe", "market": "INT", "employer": "Palantir Technologies", "title": "Software Engineer, New Grad - Query Engines", "url": "https://jobs.lever.co/palantir/90329118-d9b7-4b96-acdf-13377e3196ac", "reviewed": true, "skills": ["java", "rust-scala-other", "c-cpp", "dsa", "microservices-distributed", "communication", "cs-degree"]},
        {"id": "ca.policyme.jse", "market": "INT", "employer": "PolicyMe", "title": "Junior Software Engineer (Remote)", "url": "https://jobs.lever.co/policyme/2ad3fd98-21fc-4bbd-aa91-868befe5f699", "reviewed": true, "skills": ["python", "react", "state-mgmt", "postgresql", "sql-relational", "cloud", "ai-ml", "llm-genai", "learning", "teamwork", "problem-solving"]},
        {"id": "uk.clearscore.grad", "market": "INT", "employer": "ClearScore", "title": "Graduate Software Engineer", "url": "https://job-boards.eu.greenhouse.io/clearscoretechnologylimited/jobs/4974869101", "reviewed": false, "skills": ["cs-degree", "any-language", "testing", "software-design", "security", "communication"]},
        {"id": "uk.theodo.grad", "market": "INT", "employer": "Theodo UK", "title": "Graduate Software Engineer", "url": "https://jobs.lever.co/theodo/50719697-c4ea-4936-afad-aa887da576d0", "reviewed": true, "skills": ["any-language", "javascript", "python", "java", "csharp-dotnet", "dsa", "git", "cloud", "sql-relational", "cs-degree", "communication", "teamwork", "learning", "problem-solving"]},
        {"id": "uk.encord.assoc", "market": "INT", "employer": "Encord", "title": "Associate Software Engineer (Graduate)", "url": "https://jobs.lever.co/CordTechnologies/8c1f2a94-c28a-4ecd-8051-eb6f8fdb5fcb", "reviewed": true, "skills": ["cs-degree", "any-language", "python", "go", "csharp-dotnet", "c-cpp", "java", "rust-scala-other", "javascript"]},
        {"id": "de.cresta.jse", "market": "INT", "employer": "Cresta", "title": "Junior Software Engineer (or Internship)", "url": "https://job-boards.greenhouse.io/cresta/jobs/5221766008", "reviewed": true, "skills": ["cs-degree", "problem-solving", "python", "go", "node", "rest-api", "learning", "communication", "teamwork", "postgresql", "sql-relational", "microservices-distributed", "cloud", "react", "llm-genai"]},
        {"id": "de.grover.jse-fe", "market": "INT", "employer": "Grover", "title": "(Junior) Software Engineer (Frontend)", "url": "https://job-boards.greenhouse.io/grover/jobs/7478359003", "reviewed": true, "skills": ["react", "html-css", "typescript", "software-design", "git", "agile", "testing", "communication", "node", "cloud", "ci-cd", "docker", "kubernetes", "security", "message-broker"]},
        {"id": "in.apna.se1", "market": "INT", "employer": "Apna", "title": "Software Engineer 1", "url": "https://jobs.insightpartners.com/companies/apna/jobs/73152713-software-engineer-1", "reviewed": false, "skills": ["dsa", "software-design", "go", "java", "python", "react", "node", "problem-solving", "cs-degree", "git", "cloud"]},
        {"id": "sg.simplifynext.fs-grad", "market": "INT", "employer": "SimplifyNext", "title": "Full Stack Developer (Graduate)", "url": "https://job-boards.greenhouse.io/simplifynext/jobs/5026256007", "reviewed": true, "skills": ["javascript", "react", "typescript", "html-css", "node", "java", "python", "rest-api", "sql-relational", "nosql", "git", "cloud", "learning", "problem-solving", "cs-degree"]},
    ],
    stages: [
        { id: 'start', title: ['Start coding', 'কোড শুরু করুন'], modules: ['programming', 'tools', 'oop', 'quality'] },
        { id: 'solve', title: ['Solve problems', 'সমস্যা সমাধান করুন'], modules: ['maths', 'dsa', 'operating-systems', 'networking'] },
        { id: 'build', title: ['Build real products', 'আসল product বানান'], modules: ['databases', 'web', 'rest-api', 'security'] },
        { id: 'work', title: ['Work like an engineer', 'Engineer-এর মতো কাজ করুন'], modules: ['design', 'delivery', 'ai', 'career'] }
    ],
    // interviewsChecked: false = we did not look for this topic when we read the interview stories.
    modules: [
        {
            id: 'programming', weeks: 4, title: ['Programming basics', 'প্রোগ্রামিংয়ের ভিত্তি'],
            why: ['Every other module needs you to read and write simple programs without fear.', 'বাকি সব মডিউলের আগে ছোট প্রোগ্রাম সহজে পড়তে ও লিখতে পারা দরকার।'],
            outcomes: [
                ['Use variables, conditions, loops and functions to solve a small problem.', 'variable, condition, loop ও function দিয়ে ছোট সমস্যা সমাধান করা।'],
                ['Explain what changes when a value is passed by copy, reference or pointer.', 'copy, reference বা pointer দিয়ে মান পাঠালে কী বদলায় তা ব্যাখ্যা করা।'],
                ['Predict the output of a short program before running it.', 'ছোট প্রোগ্রাম চালানোর আগেই তার output বলতে পারা।']],
            lessons: ['cpp_variables', 'cpp_flow', 'cpp_functions', 'cpp_recursion', 'cpp_basics', 'cpp_pointers'],
            deeper: ['File input and output, and a second language such as Python.', 'ফাইল input ও output, এবং Python-এর মতো দ্বিতীয় একটি ভাষা।'],
            bd: { buet: ['CSE101 Structured Programming Language'], du: ['CSE 1103 Computational Problem Solving', 'CSE 1201 Structured Programming'] },
            buetTopics: ['control flow, functions, arrays, strings, pointers, recursion and file input/output', 'control flow, function, array, string, pointer, recursion ও ফাইল input/output'],
            cs2023: 'Software Development Fundamentals (SDF)',
            pick: ['It follows the same C++ order as our lessons and has a quiz after each chapter.', 'এটি আমাদের lesson-এর মতোই C++-এর ক্রম মেনে চলে এবং অধ্যায় শেষে quiz আছে।'],
            courses: [
                { key: 'learncpp', part: ['Chapters 0 to 12 and 20', 'অধ্যায় ০ থেকে ১২ এবং ২০'] },
                { key: 'cs50', part: ['Weeks 1, 2 and 4: C, Arrays, Memory', 'সপ্তাহ ১, ২ ও ৪: C, Arrays, Memory'] },
                { key: 'cs50p', part: ['Weeks 0 to 4, if you want Python', 'সপ্তাহ ০ থেকে ৪, Python শিখতে চাইলে'] },
                { key: 'pymooc', part: ['Parts 1 to 7, with many exercises in Python', 'Part ১ থেকে ৭, Python-এ অনেক অনুশীলনসহ'] }],
            jobSkills: ['any-language', 'c-cpp', 'java', 'python', 'javascript', 'typescript', 'csharp-dotnet', 'php', 'go', 'rust-scala-other'], interviewsChecked: true,
            questions: [
                { q: ['A function takes an int by value and doubles it. Why does the caller not see the change?', 'একটি function একটি int-কে by value নিয়ে দ্বিগুণ করে। যে call করেছে সে পরিবর্তনটি দেখে না কেন?'],
                  a: ['The function works on its own copy. To change the original, pass a reference or pointer, or return the new value.', 'function নিজের কপিতে কাজ করে। আসলটি বদলাতে reference বা pointer পাঠান, অথবা নতুন মান return করুন।'] },
                { q: ['In C++, what is 7 / 2 when both are int, and how do you get 3.5?', 'C++-এ দুটিই int হলে 7 / 2 কত, আর 3.5 কীভাবে পাবেন?'],
                  a: ['It is 3, because integer division drops the fraction. Convert one side first: static_cast<double>(7) / 2.', 'ফল 3, কারণ integer division ভগ্নাংশ বাদ দেয়। আগে এক পাশ বদলান: static_cast<double>(7) / 2।'] },
                { q: ['What must every recursive function have, and what happens without it?', 'প্রতিটি recursive function-এ কী থাকতেই হবে, আর না থাকলে কী হয়?'],
                  a: ['A base case that stops it, and calls that move toward that case. Otherwise it keeps calling itself and usually overflows the stack.', 'থামার জন্য একটি base case, আর এমন call যা সেই case-এর দিকে এগোয়। না হলে এটি নিজেকে ডাকতেই থাকে এবং সাধারণত stack overflow হয়।'] }]
        },
        {
            id: 'tools', weeks: 1, title: ['Git and Linux tools', 'Git ও Linux টুল'],
            why: ['Teams share code with Git and often run it on Linux. We found no course title for this in the BUET or Dhaka University lists, so many students must learn it alone.', 'টিম Git দিয়ে কোড ভাগ করে এবং প্রায়ই Linux-এ চালায়। BUET বা ঢাকা বিশ্ববিদ্যালয়ের তালিকায় এই নামে কোর্স পাইনি, তাই অনেক শিক্ষার্থীকে নিজে শিখতে হয়।'],
            outcomes: [
                ['Save work in clear commits and use a branch for each change.', 'স্পষ্ট commit-এ কাজ রাখা এবং প্রতিটি পরিবর্তনের জন্য branch ব্যবহার করা।'],
                ['Open a pull request and answer review comments.', 'pull request খোলা এবং review মন্তব্যের উত্তর দেওয়া।'],
                ['Move around, read files and run a small script in a terminal.', 'terminal-এ চলাফেরা, ফাইল পড়া ও ছোট script চালানো।']],
            lessons: ['git', 'career_contribute', 'linux_shell', 'linux_bash'],
            deeper: ['Rewriting history with rebase, and working over SSH.', 'rebase দিয়ে history গোছানো, এবং SSH দিয়ে কাজ করা।'],
            bd: {  },
            buetTopics: null,
            cs2023: 'Software Engineering (SE)',
            pick: ['Updated in 2026, and it teaches exactly the tools that degree courses often leave out.', '২০২৬ সালে হালনাগাদ করা, আর ডিগ্রির কোর্সে প্রায়ই বাদ পড়া টুলগুলোই এটি শেখায়।'],
            courses: [
                { key: 'missing', part: ['Shell, Command-line Environment, Version Control and Git', 'Shell, Command-line Environment, Version Control and Git'] },
                { key: 'progit', part: ['Git Branching and Distributed Git', 'Git Branching ও Distributed Git'] },
                { key: 'cs50web', part: ['Week 1: Git', 'সপ্তাহ ১: Git'] }],
            jobSkills: ['git', 'linux'], interviewsChecked: true,
            questions: [
                { q: ['What is the difference between Git and GitHub?', 'Git আর GitHub-এর পার্থক্য কী?'],
                  a: ['Git is the version control tool on your computer. GitHub is an online service that hosts Git repositories and adds pull requests and reviews.', 'Git আপনার কম্পিউটারের version control টুল। GitHub একটি অনলাইন সেবা, যা Git repository রাখে এবং pull request ও review যোগ করে।'] },
                { q: ['You and a teammate changed the same line. What happens on merge, and what do you do?', 'আপনি ও আপনার সহকর্মী একই লাইন বদলেছেন। merge করলে কী হবে, আর আপনি কী করবেন?'],
                  a: ['Git reports a conflict. Read both versions, choose or combine them, run the tests, then commit the result.', 'Git conflict দেখাবে। দুটি সংস্করণ পড়ুন, একটি বাছুন বা মেলান, test চালান, তারপর commit করুন।'] },
                { q: ['A script says "Permission denied". What do you check first?', 'একটি script "Permission denied" দেখাচ্ছে। আগে কী দেখবেন?'],
                  a: ['Check the permissions with ls -l. If you own and trust the script, add execute permission with chmod u+x.', 'ls -l দিয়ে permission দেখুন। script আপনার ও বিশ্বস্ত হলে chmod u+x দিয়ে চালানোর অনুমতি দিন।'] }]
        },
        {
            id: 'oop', weeks: 3, title: ['Object-oriented programming', 'Object-oriented programming'],
            why: ['Both universities teach it as a full course, and most of the interview stories we read mention it.', 'দুই বিশ্ববিদ্যালয়ই এটি পূর্ণ কোর্স হিসেবে পড়ায়, আর আমাদের পড়া বেশিরভাগ interview অভিজ্ঞতায় এর কথা এসেছে।'],
            outcomes: [
                ['Design a class that protects its own data.', 'নিজের data সুরক্ষিত রাখে এমন class নকশা করা।'],
                ['Explain encapsulation, inheritance, polymorphism and abstraction with your own example.', 'নিজের উদাহরণ দিয়ে encapsulation, inheritance, polymorphism ও abstraction ব্যাখ্যা করা।'],
                ['Choose between composition and inheritance and give a reason.', 'কারণসহ composition ও inheritance-এর মধ্যে বেছে নেওয়া।']],
            lessons: ['cpp_oop', 'cpp_inheritance', 'java_objects', 'java_collections'],
            deeper: ['Templates, operator overloading and Java threads.', 'template, operator overloading ও Java thread।'],
            bd: { buet: ['CSE107 Object Oriented Programming Language'], du: ['CSE 2103 Object Oriented Design and Programming'] },
            buetTopics: ['C++ classes, inheritance, polymorphism, templates and STL, then Java interfaces, exceptions, threads and generics', 'C++ class, inheritance, polymorphism, template ও STL, তারপর Java interface, exception, thread ও generics'],
            cs2023: 'Foundations of Programming Languages (FPL)',
            pick: ['Two full chapters on inheritance and virtual functions, with small programs you can run.', 'inheritance ও virtual function নিয়ে পুরো দুটি অধ্যায়, চালানো যায় এমন ছোট প্রোগ্রামসহ।'],
            courses: [
                { key: 'learncpp', part: ['Chapters 14, 15 and 21 to 26: classes to templates', 'অধ্যায় ১৪, ১৫ এবং ২১ থেকে ২৬: class থেকে template'] },
                { key: 'mit6005', part: ['Readings 12 to 14: Abstract Data Types, Rep Invariants, Interfaces', 'Reading ১২ থেকে ১৪: Abstract Data Types, Rep Invariants, Interfaces'] },
                { key: 'alberta', part: ['Course 1: Object-Oriented Design', 'কোর্স ১: Object-Oriented Design'] },
                { key: 'cs50p', part: ['Week 8: Object-Oriented Programming', 'সপ্তাহ ৮: Object-Oriented Programming'] }],
            jobSkills: ['oop'], interviewsChecked: true,
            questions: [
                { q: ['Explain polymorphism with an example from a payment system.', 'payment system-এর উদাহরণ দিয়ে polymorphism ব্যাখ্যা করুন।'],
                  a: ['Code calls pay() on a Payment type. Card and mobile-wallet classes each do it their own way, so adding a new method does not change the calling code.', 'কোড Payment type-এর pay() call করে। Card ও mobile wallet class নিজের মতো করে কাজটি করে, তাই নতুন পদ্ধতি যোগ করলে call করার কোড বদলায় না।'] },
                { q: ['What is the difference between an abstract class and an interface in Java?', 'Java-তে abstract class ও interface-এর পার্থক্য কী?'],
                  a: ['An abstract class can hold instance fields and shared code, and a class can extend only one. An interface describes what a class can do, and a class can implement many.', 'abstract class-এ instance field ও ভাগ করা কোড থাকতে পারে, আর একটি class কেবল একটিই extend করতে পারে। interface বলে class কী করতে পারে, আর একটি class অনেকগুলো implement করতে পারে।'] },
                { q: ['Should Car inherit from Engine?', 'Car কি Engine থেকে inherit করা উচিত?'],
                  a: ['No. A car has an engine, it is not an engine, so use composition. Inheritance fits a true "is a" relation.', 'না। গাড়ির engine আছে, গাড়ি নিজে engine নয়, তাই composition ব্যবহার করুন। প্রকৃত "is a" সম্পর্ক হলে inheritance মানায়।'] }]
        },
        {
            id: 'quality', weeks: 1, title: ['Debugging and testing', 'Debugging ও testing'],
            why: ['Finding and preventing bugs is daily work, and it also helps you check your own answer in a coding test.', 'bug খোঁজা ও ঠেকানো প্রতিদিনের কাজ, আর এটি coding test-এ নিজের উত্তর যাচাই করতেও সাহায্য করে।'],
            outcomes: [
                ['Reproduce a bug and find its cause step by step.', 'bug আবার ঘটানো এবং ধাপে ধাপে কারণ খোঁজা।'],
                ['Choose edge cases such as empty, one item and very large input.', 'খালি, একটি item ও খুব বড় input-এর মতো edge case বেছে নেওয়া।'],
                ['Write a test that stops a fixed bug from coming back.', 'ঠিক করা bug যেন ফিরে না আসে এমন test লেখা।']],
            lessons: ['debugging', 'testing_general'],
            deeper: ['Browser tests, load tests and measuring test coverage.', 'browser test, load test ও test coverage মাপা।'],
            bd: { buet: ['CSE469 Software Testing and Quality Assurance'] },
            buetTopics: ['the testing life cycle, unit to acceptance tests, GUI, API and performance testing, and automation', 'testing life cycle, unit থেকে acceptance test, GUI, API ও performance testing এবং automation'],
            cs2023: 'Software Engineering (SE)',
            pick: ['Short, clear readings on choosing tests and finding bugs step by step.', 'test বাছা ও ধাপে ধাপে bug খোঁজা নিয়ে ছোট, স্পষ্ট পাঠ।'],
            courses: [
                { key: 'mit6005', part: ['Readings 3, 8 and 11: Testing, Avoiding Debugging, Debugging', 'Reading ৩, ৮ ও ১১: Testing, Avoiding Debugging, Debugging'] },
                { key: 'missing', part: ['Debugging and Profiling', 'Debugging and Profiling'] },
                { key: 'cs50p', part: ['Week 5: Unit Tests', 'সপ্তাহ ৫: Unit Tests'] },
                { key: 'testing', part: ['4 modules, from testing basics to good unit tests', '৪টি module, testing-এর ভিত্তি থেকে ভালো unit test'] }],
            jobSkills: ['testing', 'debugging-performance'], interviewsChecked: true,
            questions: [
                { q: ['Which inputs would you test for a function that returns the largest number in a list?', 'তালিকার সবচেয়ে বড় সংখ্যা ফেরত দেয় এমন function-এর জন্য কোন input পরীক্ষা করবেন?'],
                  a: ['An empty list, one item, all negative numbers, repeated largest values, and the largest value at the start and at the end.', 'খালি তালিকা, একটি item, সব ঋণাত্মক সংখ্যা, একাধিকবার থাকা সর্বোচ্চ মান, এবং শুরুতে ও শেষে থাকা সর্বোচ্চ মান।'] },
                { q: ['A user says "the page is broken". What are your first steps?', 'একজন ব্যবহারকারী বললেন "পাতা কাজ করছে না"। আপনার প্রথম ধাপগুলো কী?'],
                  a: ['Ask for exact steps and the error, reproduce it, narrow it to the smallest failing case, then fix it and add a test.', 'সঠিক ধাপ ও error জেনে নিন, সমস্যাটি আবার ঘটান, সবচেয়ে ছোট ব্যর্থ case-এ নামান, তারপর ঠিক করে test যোগ করুন।'] },
                { q: ['What is a regression test?', 'regression test কী?'],
                  a: ['A test that checks that something that worked before, or a bug that was fixed, still works after new changes.', 'এমন test যা দেখে আগে কাজ করা কিছু, বা ঠিক করা bug, নতুন পরিবর্তনের পরও ঠিক আছে কি না।'] }]
        },
        {
            id: 'maths', weeks: 2, title: ['Maths for programmers', 'Programmer-দের জন্য maths'],
            why: ['Both universities teach discrete mathematics early. It helps you write correct conditions and see why an algorithm is slow.', 'দুই বিশ্ববিদ্যালয়ই শুরুর দিকে discrete mathematics পড়ায়। এটি সঠিক শর্ত লিখতে এবং algorithm কেন ধীর তা বুঝতে সাহায্য করে।'],
            outcomes: [
                ['Simplify a condition with logic and check it with a table.', 'logic দিয়ে শর্ত সহজ করা এবং ছক দিয়ে যাচাই করা।'],
                ['Count pairs, orders and subsets before writing code.', 'কোড লেখার আগে জোড়া, ক্রম ও subset গোনা।'],
                ['Use remainders for turns, clocks and hash tables.', 'পালা, ঘড়ি ও hash table-এ remainder ব্যবহার করা।']],
            lessons: ['math_basics'],
            deeper: ['Proof by induction and basic probability.', 'induction দিয়ে প্রমাণ ও সাধারণ probability।'],
            bd: { buet: ['CSE103 Discrete Mathematics'], du: ['CSE 1101 Discrete Mathematics'] },
            buetTopics: ['logic, proofs, counting, graphs and number theory', 'logic, প্রমাণ, গণনা, graph ও number theory'],
            cs2023: 'Mathematical and Statistical Foundations (MSF)',
            pick: ['Videos and notes from 2024 that cover most of the topics in the BUET course.', '২০২৪ সালের video ও নোট, যাতে BUET-এর কোর্সের বেশিরভাগ বিষয় আছে।'],
            courses: [
                { key: 'mit61200', part: ['Lectures 1 to 3, 5 to 9 and 11 to 17: proofs, sums, growth, remainders, graphs, counting', 'Lecture ১ থেকে ৩, ৫ থেকে ৯ এবং ১১ থেকে ১৭: প্রমাণ, যোগফল, বৃদ্ধি, remainder, graph, গণনা'] }],
            jobSkills: [], interviewsChecked: false,
            questions: [
                { q: ['There are 20 people in a room and everyone shakes hands once with everyone else. How many handshakes?', 'একটি ঘরে ২০ জন আছেন এবং প্রত্যেকে অন্য সবার সঙ্গে একবার হাত মেলান। মোট কতবার?'],
                  a: ['20 × 19 / 2 = 190. Each person meets 19 others, and dividing by 2 stops us from counting every pair twice.', '20 × 19 / 2 = 190। প্রত্যেকে ১৯ জনের সঙ্গে হাত মেলান, আর ২ দিয়ে ভাগ করলে প্রতিটি জোড়া দুবার গোনা হয় না।'] },
                { q: ['How do you check whether a number is a power of two?', 'একটি সংখ্যা 2-এর power কি না কীভাবে দেখবেন?'],
                  a: ['Keep dividing by 2 while it is even and see whether you reach 1. A quicker way for a positive n: (n & (n - 1)) == 0, because a power of two has exactly one bit set.', 'জোড় থাকা পর্যন্ত 2 দিয়ে ভাগ করুন এবং 1-এ পৌঁছান কি না দেখুন। ধনাত্মক n-এর জন্য দ্রুত উপায়: (n & (n - 1)) == 0, কারণ 2-এর power-এ ঠিক একটি bit 1 থাকে।'] },
                { q: ['Why can a program not try every subset of 60 items?', 'একটি প্রোগ্রাম 60টি item-এর সব subset দেখতে পারে না কেন?'],
                  a: ['There are 2 to the power 60 subsets, more than a billion billion. Even a billion each second would take over 36 years, so a better idea is needed.', 'subset-এর সংখ্যা 2-এর power 60, অর্থাৎ একশ কোটি গুণ একশ কোটিরও বেশি। সেকেন্ডে একশ কোটি দেখলেও ৩৬ বছরের বেশি লাগবে, তাই আরও ভালো ধারণা দরকার।'] }]
        },
        {
            id: 'dsa', weeks: 6, title: ['Data structures and algorithms', 'Data structure ও algorithm'],
            why: ['Most of the interview stories we read had a problem-solving round, sometimes on paper.', 'আমাদের পড়া বেশিরভাগ interview অভিজ্ঞতায় problem-solving round ছিল, কখনো কাগজে।'],
            outcomes: [
                ['Pick a suitable structure: array, hash map, stack, queue, tree or graph.', 'উপযুক্ত structure বাছা: array, hash map, stack, queue, tree বা graph।'],
                ['State the time and memory cost of your solution.', 'নিজের সমাধানের সময় ও memory খরচ বলা।'],
                ['Solve easy problems aloud, first on paper and then in code.', 'সহজ সমস্যা মুখে বুঝিয়ে সমাধান করা, আগে কাগজে, পরে কোডে।']],
            lessons: ['dsa', 'dsa_collections', 'dsa_graphs', 'dsa_stack_dfs', 'dsa_dynamic'],
            deeper: ['Heaps, Dijkstra, minimum spanning trees and string matching.', 'heap, Dijkstra, minimum spanning tree ও string matching।'],
            bd: { buet: ['CSE105 Data Structures and Algorithms I', 'CSE207 Data Structures and Algorithms II'], du: ['CSE 2101 Data Structures and Algorithms', 'CSE 2203 Design and Analysis of Algorithms', 'CSE 3105 Algorithm Engineering'] },
            buetTopics: ['complexity, sorting, divide and conquer, dynamic programming, BFS and DFS, then shortest paths, balanced trees, heaps, hashing and string matching', 'complexity, sorting, divide and conquer, dynamic programming, BFS ও DFS, তারপর shortest path, balanced tree, heap, hashing ও string matching'],
            cs2023: 'Algorithmic Foundations (AL)',
            pick: ['Free, rated 4.9 of 5 on Coursera, and close to the BUET course topics. It uses Java.', 'বিনামূল্যে, Coursera-তে ৫-এর মধ্যে ৪.৯ রেটিং, আর BUET-এর কোর্সের বিষয়ের কাছাকাছি। ভাষা Java।'],
            courses: [
                { key: 'algs1', part: ['All 13 modules: union-find, stacks and queues, sorting, priority queues, search trees, hash tables', 'সব ১৩টি module: union-find, stack ও queue, sorting, priority queue, search tree, hash table'] },
                { key: 'algs2', part: ['Graphs, minimum spanning trees, shortest paths, tries and substring search', 'graph, minimum spanning tree, shortest path, trie ও substring search'] },
                { key: 'mit6006', part: ['Lectures 2 to 18, with four lectures on dynamic programming', 'Lecture ২ থেকে ১৮, dynamic programming নিয়ে চারটি lecture-সহ'] },
                { key: 'tih', part: ['Study guide by topic, with practice problems', 'বিষয় ধরে পড়ার গাইড, অনুশীলনের সমস্যাসহ'] }],
            jobSkills: ['dsa', 'problem-solving'], interviewsChecked: true,
            questions: [
                { q: ['Find two numbers in a list that add up to a target. How fast can you do it?', 'তালিকায় এমন দুটি সংখ্যা খুঁজুন যাদের যোগফল একটি target। কত দ্রুত পারবেন?'],
                  a: ['Checking every pair is O(n²). With a hash set, look for target minus the current number before adding it: O(n) time on average, O(n) memory.', 'সব জোড়া দেখলে O(n²)। hash set-এ বর্তমান সংখ্যা যোগ করার আগে target বিয়োগ সেই সংখ্যা খুঁজুন: গড়ে O(n) সময়, O(n) memory।'] },
                { q: ['When can you not use binary search on an array?', 'কখন array-তে binary search ব্যবহার করা যায় না?'],
                  a: ['When the array is not ordered by what you search for. Sort it first, or use a linear scan for a single search.', 'যা খুঁজছেন সেই অনুযায়ী array সাজানো না থাকলে। আগে সাজান, অথবা একবার খোঁজার জন্য linear scan করুন।'] },
                { q: ['Which search finds the fewest steps between two people in a friend network, and why?', 'বন্ধুদের network-এ দুজনের মধ্যে সবচেয়ে কম ধাপ কোন search খুঁজে পায়, কেন?'],
                  a: ['Breadth-first search. It visits everyone at distance 1, then 2, and so on, so the first time it reaches the person is the shortest path.', 'Breadth-first search। এটি আগে ১ ধাপ দূরের সবাইকে, তারপর ২ ধাপ দূরের সবাইকে দেখে, তাই প্রথম পৌঁছানোটাই সবচেয়ে ছোট পথ।'] }]
        },
        {
            id: 'operating-systems', weeks: 2, title: ['Operating system basics', 'Operating system-এর ভিত্তি'],
            why: ['Both universities teach it as a full course, and two of the ten interview stories mention it.', 'দুই বিশ্ববিদ্যালয়ই এটি পূর্ণ কোর্স হিসেবে পড়ায়, আর দশটি interview অভিজ্ঞতার দুটিতে এর কথা এসেছে।'],
            outcomes: [
                ['Compare a process with a thread.', 'process ও thread তুলনা করা।'],
                ['Explain race conditions and deadlock with a simple story.', 'সহজ গল্প দিয়ে race condition ও deadlock ব্যাখ্যা করা।'],
                ['Describe stack, heap and virtual memory.', 'stack, heap ও virtual memory বর্ণনা করা।']],
            lessons: ['os_basics', 'os_scheduling'],
            deeper: ['Semaphores, page replacement methods and crash recovery.', 'semaphore, page replacement পদ্ধতি ও crash recovery।'],
            bd: { buet: ['CSE313 Operating System'], du: ['CSE 3109 Operating System'] },
            buetTopics: ['processes and threads, scheduling, synchronization, deadlock, memory, input/output and file systems', 'process ও thread, scheduling, synchronization, deadlock, memory, input/output ও file system'],
            cs2023: 'Operating Systems (OS)',
            pick: ['The chapters are free and easy to read. The OSSU open computer science curriculum also chose this book.', 'অধ্যায়গুলো বিনামূল্যে ও সহজে পড়া যায়। OSSU-র উন্মুক্ত computer science কারিকুলামও এই বই বেছেছে।'],
            courses: [
                { key: 'ostep', part: ['Chapters 4 to 7, 13 to 22, 26 to 32 and 39 to 42', 'অধ্যায় ৪ থেকে ৭, ১৩ থেকে ২২, ২৬ থেকে ৩২ এবং ৩৯ থেকে ৪২'] },
                { key: 'mit6005', part: ['Readings 19, 20 and 23: Concurrency, Thread Safety, Locks', 'Reading ১৯, ২০ ও ২৩: Concurrency, Thread Safety, Locks'] },
                { key: 'mit61810', part: ['Advanced: 9 labs in which you change a small real system', 'উচ্চতর: ৯টি lab, যেখানে ছোট একটি আসল system বদলাতে হয়'] }],
            jobSkills: [], interviewsChecked: true,
            questions: [
                { q: ['What is the difference between a process and a thread?', 'process ও thread-এর পার্থক্য কী?'],
                  a: ['A process has its own memory. Threads live inside one process and share its memory, so they are lighter but can damage each other\'s data.', 'process-এর নিজের memory থাকে। thread একই process-এর ভেতরে থেকে memory ভাগ করে, তাই হালকা, কিন্তু একে অন্যের data নষ্ট করতে পারে।'] },
                { q: ['Two threads both add 1 to a counter of 5, and the result is 6. Why?', 'দুটি thread-ই ৫ মানের counter-এ ১ যোগ করল, ফল হলো ৬। কেন?'],
                  a: ['Both read 5 before either wrote, so one update was lost. This is a race condition. Use a lock or an atomic counter.', 'কেউ লেখার আগেই দুজন ৫ পড়েছে, তাই একটি update হারিয়ে গেছে। এটি race condition। lock বা atomic counter ব্যবহার করুন।'] },
                { q: ['How can two threads that use two locks get stuck, and how do you prevent it?', 'দুটি lock ব্যবহার করা দুটি thread কীভাবে আটকে যেতে পারে, আর তা কীভাবে ঠেকাবেন?'],
                  a: ['Each holds one lock and waits for the other: a deadlock. Always take the locks in the same order.', 'প্রত্যেকে একটি lock ধরে অন্যটির অপেক্ষা করে: এটি deadlock। সবসময় একই ক্রমে lock নিন।'] }]
        },
        {
            id: 'networking', weeks: 1, title: ['How the internet works', 'Internet কীভাবে কাজ করে'],
            why: ['Web and mobile apps talk over networks, so you need this before building APIs.', 'web ও mobile app network দিয়ে কথা বলে, তাই API বানানোর আগে এটি জানা দরকার।'],
            outcomes: [
                ['Describe what happens after you type a web address.', 'web address লেখার পর কী কী ঘটে তা বলা।'],
                ['Read an HTTP request and its status code.', 'HTTP request ও তার status code পড়া।'],
                ['Compare TCP with UDP and HTTP with HTTPS.', 'TCP ও UDP এবং HTTP ও HTTPS তুলনা করা।']],
            lessons: ['http_basics', 'net_transport'],
            deeper: ['Routing, IP address ranges (subnets) and the link layer.', 'routing, IP address-এর ভাগ (subnet) ও link layer।'],
            bd: { buet: ['CSE321 Computer Networks'], du: ['CSE 2109 Data and Telecommunication', 'CSE 3201 Computer Network'] },
            buetTopics: ['network layers, routing, IP, TCP and UDP, HTTP and DNS', 'network-এর স্তর, routing, IP, TCP ও UDP, HTTP ও DNS'],
            cs2023: 'Networking and Communication (NC)',
            pick: ['Video lectures by an author of the textbook. The OSSU curriculum also chose this material.', 'পাঠ্যবইয়ের একজন লেখকের নিজের video lecture। OSSU কারিকুলামও এটি বেছেছে।'],
            courses: [
                { key: 'kurose', part: ['Chapters 1 to 4: overview, application, transport and network layers', 'অধ্যায় ১ থেকে ৪: পরিচিতি, application, transport ও network layer'] },
                { key: 'mit6005', part: ['Reading 21: Sockets and Networking', 'Reading ২১: Sockets and Networking'] }],
            jobSkills: [], interviewsChecked: true,
            questions: [
                { q: ['Would you use TCP or UDP for a file download? For a live voice call?', 'ফাইল download-এর জন্য TCP না UDP? সরাসরি voice call-এর জন্য?'],
                  a: ['TCP for the file, because every byte must arrive in order. UDP often suits voice, because a late packet is worse than a lost one.', 'ফাইলের জন্য TCP, কারণ প্রতিটি byte ক্রমানুসারে পৌঁছাতে হবে। voice-এ প্রায়ই UDP মানায়, কারণ দেরিতে আসা packet হারানো packet-এর চেয়েও খারাপ।'] },
                { q: ['What is the difference between status codes 401 and 403?', 'status code 401 ও 403-এর পার্থক্য কী?'],
                  a: ['401 means the server does not know who you are, so sign in. 403 means it knows you, but you are not allowed.', '401 মানে server জানে না আপনি কে, তাই sign in করুন। 403 মানে সে আপনাকে চেনে, কিন্তু আপনার অনুমতি নেই।'] },
                { q: ['What does HTTPS add to HTTP?', 'HTTPS, HTTP-তে কী যোগ করে?'],
                  a: ['TLS. It encrypts the traffic, detects changes to it, and checks the server\'s certificate so you know which site you reached.', 'TLS। এটি তথ্য encrypt করে, তথ্য বদলালে ধরে ফেলে, এবং server-এর certificate যাচাই করে, যাতে বোঝা যায় কোন site-এ পৌঁছেছেন।'] }]
        },
        {
            id: 'databases', weeks: 3, title: ['Databases and SQL', 'Database ও SQL'],
            why: ['Relational databases are the technical skill named most often in the 15 Bangladeshi job posts we collected.', 'আমাদের সংগ্রহ করা ১৫টি বাংলাদেশি চাকরির বিজ্ঞাপনে relational database সবচেয়ে বেশিবার উল্লেখ করা কারিগরি দক্ষতা।'],
            outcomes: [
                ['Write queries with filters, JOIN and GROUP BY.', 'filter, JOIN ও GROUP BY দিয়ে query লেখা।'],
                ['Design tables with primary keys, foreign keys and no repeated data.', 'primary key ও foreign key দিয়ে, পুনরাবৃত্তি ছাড়া table নকশা করা।'],
                ['Explain when an index helps and what it costs.', 'index কখন সাহায্য করে ও তার খরচ কী তা ব্যাখ্যা করা।']],
            lessons: ['sql_basics', 'sql_transactions', 'db_schema'],
            deeper: ['Isolation levels, query plans and NoSQL databases.', 'isolation level, query plan ও NoSQL database।'],
            bd: { buet: ['CSE215 Database'], du: ['CSE 2201 Database Management System'] },
            buetTopics: ['the relational model, ER diagrams, SQL, normalization, indexing, transactions, recovery and NoSQL', 'relational model, ER diagram, SQL, normalization, indexing, transaction, recovery ও NoSQL'],
            cs2023: 'Data Management (DM)',
            pick: ['Seven weeks only on SQL and design, free, and made for beginners.', 'শুধু SQL ও নকশা নিয়ে সাত সপ্তাহ, বিনামূল্যে, নতুনদের জন্য।'],
            courses: [
                { key: 'cs50sql', part: ['Weeks 0 to 6: Querying, Relating, Designing, Writing, Viewing, Optimizing, Scaling', 'সপ্তাহ ০ থেকে ৬: Querying, Relating, Designing, Writing, Viewing, Optimizing, Scaling'] },
                { key: 'cmudb', part: ['Advanced: how a database works inside, from indexes to recovery', 'উচ্চতর: index থেকে recovery, database ভেতরে কীভাবে কাজ করে'] },
                { key: 'cs50', part: ['Week 7: SQL', 'সপ্তাহ ৭: SQL'] }],
            jobSkills: ['sql-relational', 'mysql', 'postgresql', 'nosql'], interviewsChecked: true,
            questions: [
                { q: ['How do you list customers who have never placed an order?', 'যেসব customer কখনো order করেননি তাদের তালিকা কীভাবে পাবেন?'],
                  a: ['LEFT JOIN customers to orders and keep the rows where the order id IS NULL, or use NOT EXISTS.', 'customers-এর সঙ্গে orders LEFT JOIN করুন এবং যেখানে order id IS NULL সেই row রাখুন, অথবা NOT EXISTS ব্যবহার করুন।'] },
                { q: ['Money leaves account A but the system crashes before it reaches account B. What prevents this?', 'A account থেকে টাকা কাটা গেল, কিন্তু B account-এ পৌঁছানোর আগে system crash করল। কী এটি ঠেকায়?'],
                  a: ['A transaction. Both updates succeed together or neither is kept. This property is called atomicity.', 'একটি transaction। দুটি update একসঙ্গে সফল হয়, না হলে কোনোটিই থাকে না। এই বৈশিষ্ট্যের নাম atomicity।'] },
                { q: ['Why not add an index to every column?', 'প্রতিটি column-এ index দেওয়া হয় না কেন?'],
                  a: ['An index speeds up some reads but takes space, and it must be updated on inserts, deletes and changes to that column. Add it for the queries you really run.', 'index কিছু পড়া দ্রুত করে, কিন্তু জায়গা নেয় এবং insert, delete ও ওই column বদলালে এটিও হালনাগাদ করতে হয়। যে query সত্যিই চালান তার জন্য দিন।'] }]
        },
        {
            id: 'web', weeks: 4, title: ['Web pages and React', 'Web page ও React'],
            why: ['Seven of the 15 Bangladeshi job posts we collected name web page skills such as JavaScript or React. Dhaka University has a web engineering course.', 'আমাদের সংগ্রহ করা ১৫টি বাংলাদেশি বিজ্ঞাপনের সাতটিতে JavaScript বা React-এর মতো web page-এর দক্ষতার কথা আছে। ঢাকা বিশ্ববিদ্যালয়ে web engineering কোর্স আছে।'],
            outcomes: [
                ['Build a page that works on a phone and with a keyboard.', 'ফোনে ও keyboard দিয়ে চলে এমন পাতা বানানো।'],
                ['Make a page react to the user with JavaScript.', 'JavaScript দিয়ে ব্যবহারকারীর কাজে পাতাকে সাড়া দেওয়ানো।'],
                ['Show data from an API with loading and error messages.', 'loading ও error বার্তাসহ API-র data দেখানো।']],
            lessons: ['web_basics', 'web_react'],
            deeper: ['TypeScript, routing between pages and front-end tests.', 'TypeScript, পাতার মধ্যে routing ও front-end test।'],
            bd: { du: ['CSE 3103 Web Engineering and Technology'] },
            buetTopics: null,
            cs2023: 'Specialized Platform Development (SPD)',
            pick: ['Free, and you build many projects of your own instead of only watching.', 'বিনামূল্যে, আর শুধু দেখা নয়, নিজে অনেকগুলো project বানাতে হয়।'],
            courses: [
                { key: 'odin', part: ['Intermediate and Advanced HTML and CSS, JavaScript, React', 'Intermediate ও Advanced HTML and CSS, JavaScript, React'] },
                { key: 'mdn', part: ['All 9 core modules, including accessibility', 'সব ৯টি core module, accessibility-সহ'] },
                { key: 'cs50web', part: ['Weeks 0, 5 and 6: HTML and CSS, JavaScript, User Interfaces', 'সপ্তাহ ০, ৫ ও ৬: HTML ও CSS, JavaScript, User Interfaces'] },
                { key: 'react', part: ['The official guide, from quick start to managing state', 'Official গাইড, quick start থেকে state সামলানো'] }],
            jobSkills: ['html-css', 'javascript', 'typescript', 'react', 'angular-vue', 'state-mgmt'], interviewsChecked: false,
            questions: [
                { q: ['A page looks good on a laptop, but the text runs off the side on a phone. What do you check?', 'একটি পাতা laptop-এ ঠিক দেখায়, কিন্তু ফোনে লেখা পাশে বেরিয়ে যায়। কী কী দেখবেন?'],
                  a: ['The viewport meta tag, fixed widths in pixels, wide images or tables, and long words. Use max-width and a layout that can wrap.', 'viewport meta tag, pixel-এ লেখা নির্দিষ্ট প্রস্থ, চওড়া ছবি বা table, এবং লম্বা শব্দ। max-width ও ভাঁজ হতে পারে এমন layout ব্যবহার করুন।'] },
                { q: ['What is the difference between props and state in React?', 'React-এ props ও state-এর পার্থক্য কী?'],
                  a: ['Props come from the parent and the component does not change them. State belongs to the component, and changing it with its setter updates the page.', 'Props আসে parent থেকে এবং component তা বদলায় না। State component-এর নিজের, আর setter দিয়ে বদলালে পাতা হালনাগাদ হয়।'] },
                { q: ['What is the difference between == and === in JavaScript?', 'JavaScript-এ == ও ===-এর পার্থক্য কী?'],
                  a: ['== may convert the two values to the same type first, so 0 == "" is true. === compares the type and the value, so it is the safer normal choice.', '== আগে দুই মানকে একই type-এ বদলাতে পারে, তাই 0 == "" সত্য। === type ও মান দুটিই মেলায়, তাই সাধারণত এটিই নিরাপদ।'] }]
        },
        {
            id: 'rest-api', weeks: 4, title: ['Building a REST API', 'REST API তৈরি'],
            why: ['More than half of the 15 Bangladeshi job posts we collected mention REST or web APIs.', 'আমাদের সংগ্রহ করা ১৫টি বাংলাদেশি বিজ্ঞাপনের অর্ধেকের বেশি REST বা web API-র কথা বলে।'],
            outcomes: [
                ['Design clear URLs and methods for a small app.', 'ছোট app-এর জন্য স্পষ্ট URL ও method নকশা করা।'],
                ['Check input and return the right status code.', 'input যাচাই করা এবং সঠিক status code ফেরত দেওয়া।'],
                ['Connect the API to a database and test it.', 'API-কে database-এর সঙ্গে যুক্ত করা ও পরীক্ষা করা।']],
            lessons: ['rest_api_basics', 'rest_auth_testing'],
            deeper: ['One framework in depth: Spring Boot, Django, Laravel, .NET or Express. Look at job posts and choose one.', 'একটি framework গভীরভাবে: Spring Boot, Django, Laravel, .NET বা Express। চাকরির বিজ্ঞাপন দেখে একটি বাছুন।'],
            bd: { du: ['CSE 3103 Web Engineering and Technology'] },
            buetTopics: null,
            cs2023: 'Specialized Platform Development (SPD)',
            pick: ['Free, and you build one complete app step by step, with tests and login.', 'বিনামূল্যে, আর test ও login-সহ একটি সম্পূর্ণ app ধাপে ধাপে বানাতে হয়।'],
            courses: [
                { key: 'fso', part: ['Parts 3, 4 and 13: Node.js and Express, testing and login, relational databases', 'Part ৩, ৪ ও ১৩: Node.js ও Express, testing ও login, relational database'] },
                { key: 'odin', part: ['NodeJS course: Express and PostgreSQL, 9 projects', 'NodeJS কোর্স: Express ও PostgreSQL, ৯টি project'] },
                { key: 'cs50web', part: ['Weeks 3 and 4: Django, SQL, Models, and Migrations', 'সপ্তাহ ৩ ও ৪: Django, SQL, Models, and Migrations'] },
                { key: 'cs50', part: ['Week 9: Flask', 'সপ্তাহ ৯: Flask'] }],
            jobSkills: ['rest-api', 'spring', 'django-flask', 'laravel', 'node'], interviewsChecked: true,
            questions: [
                { q: ['Design the endpoints for a simple to-do app.', 'একটি সহজ to-do app-এর endpoint নকশা করুন।'],
                  a: ['GET /todos, POST /todos, GET /todos/{id}, PATCH /todos/{id} and DELETE /todos/{id}. Use nouns in the URL and let the method say the action.', 'GET /todos, POST /todos, GET /todos/{id}, PATCH /todos/{id} ও DELETE /todos/{id}। URL-এ বিশেষ্য রাখুন, কাজটি method বলুক।'] },
                { q: ['A client sends an order with a negative quantity. What should the API do?', 'client ঋণাত্মক পরিমাণসহ order পাঠাল। API-র কী করা উচিত?'],
                  a: ['Reject it on the server with a 400 or 422 response and a clear message, and save nothing. Never trust checks done only in the browser.', 'server-এ 400 বা 422 ও স্পষ্ট বার্তা দিয়ে ফিরিয়ে দিন, কিছু সংরক্ষণ করবেন না। শুধু browser-এর যাচাইয়ের ওপর ভরসা করবেন না।'] },
                { q: ['The network fails and the app sends the same payment request twice. How do you avoid charging twice?', 'network বিঘ্নে app একই payment request দুবার পাঠাল। দুবার টাকা কাটা কীভাবে এড়াবেন?'],
                  a: ['Send a unique key with each payment. The server stores it and returns the first result when the same key comes again.', 'প্রতিটি payment-এর সঙ্গে একটি অনন্য key পাঠান। server সেটি রাখে এবং একই key আবার এলে প্রথম ফলটিই ফেরত দেয়।'] }]
        },
        {
            id: 'security', weeks: 1, title: ['Web security', 'Web নিরাপত্তা'],
            why: ['Both universities teach security, and one careless line can expose every user\'s data.', 'দুই বিশ্ববিদ্যালয়ই security পড়ায়, আর অসাবধানে লেখা একটি লাইন সব ব্যবহারকারীর data ফাঁস করতে পারে।'],
            outcomes: [
                ['Find injection, cross-site scripting and access control mistakes in code.', 'কোডে injection, cross-site scripting ও access control-এর ভুল খুঁজে পাওয়া।'],
                ['Store passwords and keys safely.', 'password ও key নিরাপদে রাখা।'],
                ['Check an app with a short list before release.', 'প্রকাশের আগে ছোট তালিকা দিয়ে app যাচাই করা।']],
            lessons: ['security_basics'],
            deeper: ['How encryption works, network attacks and firewalls.', 'encryption কীভাবে কাজ করে, network আক্রমণ ও firewall।'],
            bd: { buet: ['CSE405 Cyber Security'], du: ['CSE 3205 Information Security'] },
            buetTopics: ['security basics, cryptography such as AES and RSA, common attacks, firewalls and intrusion detection', 'security-র ভিত্তি, AES ও RSA-র মতো cryptography, পরিচিত আক্রমণ, firewall ও intrusion detection'],
            cs2023: 'Security (SEC)',
            pick: ['Made by a well-known security company, with topics that match real web bugs one by one.', 'পরিচিত একটি security কোম্পানির তৈরি, আর বিষয়গুলো আসল web bug-এর সঙ্গে একে একে মেলে।'],
            courses: [
                { key: 'portswigger', part: ['SQL injection, Authentication, Access control, Cross-site scripting, API testing', 'SQL injection, Authentication, Access control, Cross-site scripting, API testing'] },
                { key: 'cs50cyber', part: ['Weeks 0 to 4: accounts, data, systems, software, privacy', 'সপ্তাহ ০ থেকে ৪: account, data, system, software, privacy'] },
                { key: 'owasp', part: ['The ten risks, starting with Broken Access Control', 'দশটি ঝুঁকি, শুরু Broken Access Control দিয়ে'] },
                { key: 'ostep', part: ['Chapters 53 to 57: authentication, access control, cryptography', 'অধ্যায় ৫৩ থেকে ৫৭: authentication, access control, cryptography'] }],
            jobSkills: ['security'], interviewsChecked: false,
            questions: [
                { q: ['What is the difference between hashing and encryption?', 'hashing ও encryption-এর পার্থক্য কী?'],
                  a: ['Encryption can be reversed with a key, so use it for data you must read again. A hash cannot be reversed, so use a slow, salted hash for passwords.', 'encryption key দিয়ে ফেরানো যায়, তাই আবার পড়তে হবে এমন data-তে ব্যবহার করুন। hash ফেরানো যায় না, তাই password-এ salt-সহ ধীর hash ব্যবহার করুন।'] },
                { q: ['A user changes ?id=10 to ?id=11 and sees another person\'s invoice. What is this called, and how do you fix it?', 'একজন ব্যবহারকারী ?id=10 বদলে ?id=11 করে অন্যের invoice দেখলেন। একে কী বলে, আর কীভাবে ঠিক করবেন?'],
                  a: ['Broken access control. On the server, check for every request that the invoice belongs to the logged-in user or that their role allows it.', 'Broken access control। Server-এ প্রতিটি request-এ দেখুন invoice-টি login করা ব্যবহারকারীর কি না, অথবা তাঁর role অনুমতি দেয় কি না।'] },
                { q: ['Where would you keep the password of the live database?', 'Live database-এর password কোথায় রাখবেন?'],
                  a: ['In a secret setting of the server or a secret manager, never in the code or in Git. Only the app and a few people should be able to read it.', 'Server-এর secret setting বা secret manager-এ, কখনো কোডে বা Git-এ নয়। শুধু app ও অল্প কয়েকজন তা পড়তে পারবেন।'] }]
        },
        {
            id: 'design', weeks: 3, title: ['Software design', 'Software নকশা'],
            why: ['Real projects change often. Good design makes the next change cheap.', 'বাস্তব প্রকল্প প্রায়ই বদলায়। ভালো নকশা পরের পরিবর্তনকে সহজ করে।'],
            outcomes: [
                ['Split a program into parts with one clear job each.', 'প্রোগ্রামকে এমন অংশে ভাগ করা যার প্রতিটির একটি স্পষ্ট কাজ।'],
                ['Explain the SOLID principles in simple words.', 'সহজ ভাষায় SOLID নীতি ব্যাখ্যা করা।'],
                ['Sketch a small system and name its weak point.', 'ছোট system-এর নকশা আঁকা এবং তার দুর্বল জায়গা বলা।']],
            lessons: ['engineering_modularity', 'design_solid', 'design_system'],
            deeper: ['UML diagrams, microservices and message queues.', 'UML diagram, microservice ও message queue।'],
            bd: { buet: ['CSE213 Software Engineering', 'CSE467 Software Architecture'], du: ['CSE 3101 Software Engineering', 'CSE 3102 Software Design and Development Project'] },
            buetTopics: ['requirements, UML, design patterns, code review and refactoring, then architecture patterns and quality', 'requirement, UML, design pattern, code review ও refactoring, তারপর architecture pattern ও quality'],
            cs2023: 'Software Engineering (SE)',
            pick: ['The closest match to both university courses, but it needs payment. The other three cost nothing to read.', 'দুই বিশ্ববিদ্যালয়ের কোর্সের সবচেয়ে কাছাকাছি, তবে টাকা লাগে। বাকি তিনটি পড়তে টাকা লাগে না।'],
            courses: [
                { key: 'alberta', part: ['All 4 courses: object-oriented design, patterns, architecture, services', 'সব ৪টি কোর্স: object-oriented design, pattern, architecture, service'] },
                { key: 'primer', part: ['Load balancers, caches, databases, queues and worked examples', 'load balancer, cache, database, queue ও সমাধান করা উদাহরণ'] },
                { key: 'mit6005', part: ['Readings 4, 6 and 7: Code Review, Specifications, Designing Specifications', 'Reading ৪, ৬ ও ৭: Code Review, Specifications, Designing Specifications'] },
                { key: 'missing', part: ['Code Quality', 'Code Quality'] }],
            jobSkills: ['software-design', 'microservices-distributed'], interviewsChecked: true,
            questions: [
                { q: ['One class reads a file, calculates tax and sends email. What is wrong?', 'একটি class ফাইল পড়ে, কর হিসাব করে এবং email পাঠায়। সমস্যা কী?'],
                  a: ['It has three reasons to change and is hard to test. Split it into three parts. This is the single responsibility principle.', 'এটি বদলানোর তিনটি কারণ আছে এবং পরীক্ষা করা কঠিন। তিন ভাগে ভাগ করুন। এটি single responsibility principle।'] },
                { q: ['How would you design a simple URL shortener?', 'একটি সহজ URL shortener কীভাবে নকশা করবেন?'],
                  a: ['Store a unique short code with the long URL, redirect on lookup, and cache popular codes. Mention duplicates, expiry and what happens when traffic grows.', 'অনন্য ছোট code-এর সঙ্গে দীর্ঘ URL রাখুন, খুঁজে redirect করুন, জনপ্রিয় code cache করুন। একই URL, মেয়াদ ও traffic বাড়লে কী হবে তা বলুন।'] },
                { q: ['Why does code often depend on an interface instead of a specific database class?', 'কোড প্রায়ই নির্দিষ্ট database class-এর বদলে interface-এর ওপর নির্ভর করে কেন?'],
                  a: ['You can change the database, or use a fake one in tests, without changing the business code.', 'business কোড না বদলেই database বদলানো যায়, বা test-এ নকল database ব্যবহার করা যায়।'] }]
        },
        {
            id: 'delivery', weeks: 3, title: ['Teamwork and releases', 'টিমে কাজ ও software প্রকাশ'],
            why: ['Code helps people only after a team releases it safely. Job posts ask for Agile, CI/CD, Docker and cloud.', 'টিম নিরাপদে প্রকাশ করার পরেই কোড মানুষের কাজে লাগে। চাকরির বিজ্ঞাপনে Agile, CI/CD, Docker ও cloud চাওয়া হয়।'],
            outcomes: [
                ['Write a clear task and plan a short sprint.', 'স্পষ্ট কাজ লেখা এবং ছোট sprint পরিকল্পনা করা।'],
                ['Test every change automatically and package the app.', 'প্রতিটি পরিবর্তন স্বয়ংক্রিয়ভাবে পরীক্ষা করা এবং app-কে package করা।'],
                ['Release an app with a backup, a cost limit and a way back.', 'backup, খরচের সীমা ও ফেরার পথসহ app প্রকাশ করা।']],
            lessons: ['team_agile', 'delivery_releases', 'delivery_docker_ci', 'delivery_cloud'],
            deeper: ['Kubernetes, monitoring tools and infrastructure as code.', 'Kubernetes, monitoring টুল ও infrastructure as code।'],
            bd: { buet: ['CSE325 Information Systems Development and Management', 'CSE477 Cloud Computing'], du: ['CSE 4223 Cloud Computing (elective)'] },
            buetTopics: ['project management, Agile and Waterfall, quality, microservices, CI/CD and deployment', 'project management, Agile ও Waterfall, quality, microservice, CI/CD ও deployment'],
            cs2023: 'Software Engineering (SE)',
            pick: ['A 2026 university course in which you package and run real projects yourself.', '২০২৬ সালের বিশ্ববিদ্যালয়ের কোর্স, যেখানে আসল project নিজে package করে চালাতে হয়।'],
            courses: [
                { key: 'docker', part: ['Chapters 1 to 4: getting started, Docker basics, Docker Compose, security and optimization', 'অধ্যায় ১ থেকে ৪: শুরু, Docker-এর ভিত্তি, Docker Compose, security ও optimization'] },
                { key: 'fso', part: ['Parts 11 and 12: CI/CD, Containers', 'Part ১১ ও ১২: CI/CD, Containers'] },
                { key: 'aws', part: ['13 modules, from compute and storage to security and pricing', '১৩টি module, compute ও storage থেকে security ও দাম'] },
                { key: 'scrum', part: ['The short official guide to Scrum', 'Scrum-এর ছোট official গাইড'] }],
            jobSkills: ['ci-cd', 'docker', 'cloud', 'kubernetes', 'agile'], interviewsChecked: true,
            questions: [
                { q: ['What problem does Docker solve?', 'Docker কোন সমস্যা সমাধান করে?'],
                  a: ['"It works on my machine." An image packs the app with what it needs, so it runs in the same way on another computer.', '"আমার কম্পিউটারে তো চলে।" image app-কে তার প্রয়োজনীয় সবকিছুসহ রাখে, তাই অন্য কম্পিউটারেও একইভাবে চলে।'] },
                { q: ['What is the difference between an image and a container?', 'image ও container-এর পার্থক্য কী?'],
                  a: ['An image is the saved package. A container is a running copy of it. One image can start many containers.', 'image হলো সংরক্ষিত package। container তার চলমান রূপ। একটি image থেকে অনেক container চালু করা যায়।'] },
                { q: ['A release breaks the live site. What do you do first?', 'একটি release live site ভেঙে দিল। আগে কী করবেন?'],
                  a: ['Go back to the last working version, tell the team, then find the cause calmly and add a test for it.', 'আগের কাজ করা version-এ ফিরে যান, টিমকে জানান, তারপর শান্তভাবে কারণ খুঁজে তার জন্য test যোগ করুন।'] }]
        },
        {
            id: 'ai', weeks: 2, title: ['AI for software engineers', 'Software engineer-এর জন্য AI'],
            why: ['Both universities teach AI and machine learning, and some junior job posts already ask for it.', 'দুই বিশ্ববিদ্যালয়ই AI ও machine learning পড়ায়, আর কিছু junior চাকরির বিজ্ঞাপনে ইতিমধ্যে এটি চাওয়া হচ্ছে।'],
            outcomes: [
                ['Explain what a language model does and why it can be wrong.', 'language model কী করে এবং কেন ভুল হতে পারে তা বলা।'],
                ['Use AI help without sharing secrets or losing your own skill.', 'গোপন তথ্য না দিয়ে ও নিজের দক্ষতা না হারিয়ে AI-এর সাহায্য নেওয়া।'],
                ['Check a model\'s answer before a program uses it.', 'প্রোগ্রামে ব্যবহারের আগে model-এর উত্তর যাচাই করা।']],
            lessons: ['ai_engineering'],
            deeper: ['Training your own model, neural networks and the maths behind them.', 'নিজের model train করা, neural network ও তার পেছনের maths।'],
            bd: { buet: ['CSE317 Artificial Intelligence', 'CSE329 Machine Learning'], du: ['CSE 3203 Artificial Intelligence', 'CSE 4101 Machine Learning'] },
            buetTopics: null,
            cs2023: 'Artificial Intelligence (AI)',
            pick: ['21 short lessons that teach you to build with AI, not only to talk about it.', '২১টি ছোট lesson, যা শুধু AI নিয়ে কথা নয়, AI দিয়ে বানানো শেখায়।'],
            courses: [
                { key: 'genai', part: ['Lessons 1, 3 to 7, 11, 13, 15 and 17: prompts, chat apps, function calling, security, RAG, agents', 'Lesson ১, ৩ থেকে ৭, ১১, ১৩, ১৫ ও ১৭: prompt, chat app, function calling, security, RAG, agent'] },
                { key: 'mlcc', part: ['12 modules, from linear regression to large language models and fairness', '১২টি module, linear regression থেকে large language model ও fairness'] }],
            jobSkills: ['ai-ml', 'llm-genai'], interviewsChecked: false,
            questions: [
                { q: ['What does it mean when people say a language model "hallucinates"?', 'language model "hallucinate" করে বললে কী বোঝায়?'],
                  a: ['It gives a confident answer that is not true, because it predicts likely text and does not look up facts by itself. Check important answers against a source.', 'এটি নিশ্চিত ভঙ্গিতে ভুল উত্তর দেয়, কারণ এটি সম্ভাব্য লেখা অনুমান করে, নিজে থেকে তথ্য খুঁজে দেখে না। জরুরি উত্তর উৎসের সঙ্গে মিলিয়ে নিন।'] },
                { q: ['How would you build a chatbot that answers only from your company\'s documents?', 'শুধু কোম্পানির document থেকে উত্তর দেয় এমন chatbot কীভাবে বানাবেন?'],
                  a: ['Search the documents for the parts that match the question, give them to the model with the question, show the sources, and let it say "I don\'t know". This is called RAG.', 'প্রশ্নের সঙ্গে মেলে এমন অংশ document থেকে খুঁজুন, প্রশ্নসহ model-কে দিন, উৎস দেখান, আর তাকে "জানি না" বলতে দিন। একে RAG বলে।'] },
                { q: ['Your model is right on 99% of its training examples but only 70% of new ones. What happened?', 'আপনার model training-এর উদাহরণে ৯৯% ঠিক, কিন্তু নতুনগুলোতে মাত্র ৭০%। কী হয়েছে?'],
                  a: ['It learned the training examples too closely. This is overfitting. Try more varied data, a simpler model, and always measure on data it has not seen.', 'এটি training-এর উদাহরণ প্রায় মুখস্থ করেছে। একে overfitting বলে। আরও বৈচিত্র্যময় data বা সহজ model নিন, আর সবসময় না দেখা data-তে মাপুন।'] }]
        },
        {
            id: 'career', weeks: 2, title: ['Projects and interviews', 'প্রকল্প ও interview'],
            why: ['All ten interview stories include talk about the person: their background, projects or goals.', 'দশটি interview অভিজ্ঞতার সবগুলোতে ব্যক্তিকে নিয়ে আলোচনা ছিল: পটভূমি, প্রকল্প বা লক্ষ্য।'],
            outcomes: [
                ['Finish one project and explain your choices.', 'একটি প্রকল্প শেষ করা এবং নিজের সিদ্ধান্ত ব্যাখ্যা করা।'],
                ['Solve a problem while speaking your thinking.', 'চিন্তা মুখে বলতে বলতে সমস্যা সমাধান করা।'],
                ['Answer personal questions honestly, in simple English.', 'সহজ ইংরেজিতে ব্যক্তিগত প্রশ্নের সৎ উত্তর দেওয়া।']],
            lessons: ['career_portfolio', 'career_interviews', 'career_hr'],
            deeper: ['Practise with a real person: a friend, a senior student or a university club.', 'আসল মানুষের সঙ্গে অনুশীলন করুন: বন্ধু, সিনিয়র বা বিশ্ববিদ্যালয়ের club।'],
            bd: { buet: ['CSE200 Technical Writing and Presentation', 'CSE450 Capstone Project'], du: ['CSE 4100 Internship', 'CSE 4110 and 4210 Project', 'HUM 4105 Professional Ethics and Environment'] },
            buetTopics: null,
            cs2023: 'Society, Ethics, and the Profession (SEP)',
            pick: ['Short pages for each kind of interview question.', 'প্রতিটি ধরনের interview প্রশ্নের জন্য ছোট পাতা।'],
            courses: [
                { key: 'star', part: ['STAR answers, common questions, self introduction, questions to ask', 'STAR উত্তর, সাধারণ প্রশ্ন, নিজের পরিচয়, জিজ্ঞেস করার প্রশ্ন'] },
                { key: 'odin', part: ['Getting Hired: 12 lessons and 2 projects', 'Getting Hired: ১২টি lesson ও ২টি project'] },
                { key: 'missing', part: ['Beyond the Code', 'Beyond the Code'] }],
            jobSkills: ['communication', 'teamwork', 'learning', 'documentation'], interviewsChecked: true,
            questions: [
                { q: ['Tell me about the hardest bug in your project.', 'আপনার প্রকল্পের সবচেয়ে কঠিন bug সম্পর্কে বলুন।'],
                  a: ['Say what the situation was, what you did, and what you learned. Use a real example and say which part was yours.', 'পরিস্থিতি, আপনি কী করেছেন এবং কী শিখেছেন তা বলুন। সত্যিকারের উদাহরণ দিন এবং কোন অংশ আপনার তা বলুন।'] },
                { q: ['You do not know the answer to a technical question. What do you say?', 'একটি কারিগরি প্রশ্নের উত্তর জানেন না। কী বলবেন?'],
                  a: ['Say so honestly, share what you do know that is close, and explain how you would find out. Do not guess with confidence.', 'সৎভাবে তা বলুন, কাছাকাছি যা জানেন তা বলুন, আর কীভাবে জানবেন তা ব্যাখ্যা করুন। আত্মবিশ্বাসের ভান করে অনুমান করবেন না।'] },
                { q: ['Why did you choose this technology for your project?', 'প্রকল্পের জন্য এই প্রযুক্তি কেন বেছে নিলেন?'],
                  a: ['Compare it with one other option, name a benefit and a drawback for your case, and say what you would change now.', 'আরেকটি বিকল্পের সঙ্গে তুলনা করুন, আপনার ক্ষেত্রে একটি সুবিধা ও একটি অসুবিধা বলুন, এবং এখন কী বদলাতেন তা বলুন।'] }]
        }
    ]
};
// Postings that name at least one of the module's skills, split by market. Null when postings have no tag for the module.
SE_SYLLABUS.jobCount = function (module) {
    if (!module.jobSkills.length) return null;
    const count = market => SE_SYLLABUS.postings.filter(p => p.market === market && p.skills.some(s => module.jobSkills.includes(s))).length;
    return { bd: count('BD'), intl: count('INT') };
};
SE_SYLLABUS.interviewCount = module => module.interviewsChecked ? SE_SYLLABUS.interviews.filter(i => i.topics.includes(module.id)).length : null;
if (typeof module !== 'undefined' && module.exports) module.exports = SE_SYLLABUS;
