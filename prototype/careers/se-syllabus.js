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
        buet: { name: 'BUET', programme: 'B.Sc. in CSE', note: ['Course contents, 2023 version (Level 4 Term 2: 2016 version)', 'কোর্সে যা পড়ানো হয়, ২০২৩ সালের version (Level 4 Term 2: ২০১৬ সালের version)'], url: 'https://cse.buet.ac.bd/academics/ug_courses' },
        du: { name: 'University of Dhaka', programme: 'B.Sc. (Hons) in CSE', note: ['Curriculum from 2023-2024; the public list gives course titles only', '২০২৩-২০২৪ থেকে চালু সিলেবাস। সবার জন্য খোলা তালিকায় শুধু কোর্সের নাম আছে'], url: 'https://ssl.du.ac.bd/fontView/images/syllabus/1726402653CSEDU_UG_Curriculum_Web_VERSION_26Pages.pdf' }
    },
    guidelines: { cs2023: { name: 'CS2023 (ACM, IEEE-CS, AAAI)', note: ['International computer science curriculum guidelines', 'কম্পিউটার সায়েন্স কী কী পড়ানো উচিত, তার আন্তর্জাতিক গাইডলাইন'], url: 'https://csed.acm.org/knowledge-areas/' } },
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
        { id: 'start', title: ['Start coding', 'কোড লেখা শুরু করুন'], modules: ['programming', 'tools', 'oop', 'quality'] },
        { id: 'solve', title: ['Solve problems', 'সমস্যা সমাধান করুন'], modules: ['maths', 'dsa', 'operating-systems', 'networking'] },
        { id: 'build', title: ['Build real products', 'আসল প্রোডাক্ট বানান'], modules: ['databases', 'web', 'rest-api', 'security'] },
        { id: 'work', title: ['Work like an engineer', 'ইঞ্জিনিয়ারের মতো কাজ করুন'], modules: ['design', 'delivery', 'ai', 'career'] }
    ],
    // interviewsChecked: false = we did not look for this topic when we read the interview stories.
    modules: [
        {
            id: 'programming', weeks: 4, title: ['Programming basics', 'প্রোগ্রামিংয়ের শুরু'],
            why: ['Every other module needs you to read and write simple programs without fear.', 'সহজ প্রোগ্রাম নিশ্চিন্তে পড়তে ও লিখতে পারলে তবেই বাকি মডিউলগুলো ধরা যায়।'],
            outcomes: [
                ['Use variables, conditions, loops and functions to solve a small problem.', 'variable, condition, loop ও function দিয়ে ছোট একটি সমস্যা সমাধান করতে।'],
                ['Explain what changes when a value is passed by copy, reference or pointer.', 'copy, reference বা pointer দিয়ে মান পাঠালে কী বদলায়, তা বুঝিয়ে বলতে।'],
                ['Predict the output of a short program before running it.', 'ছোট প্রোগ্রাম চালানোর আগেই কী দেখাবে তা বলতে।']],
            lessons: ['cpp_variables', 'cpp_flow', 'cpp_functions', 'cpp_recursion', 'cpp_basics', 'cpp_pointers'],
            deeper: ['File input and output, and a second language such as Python.', 'ফাইল থেকে পড়া ও ফাইলে লেখা, আর Python-এর মতো আরেকটি ভাষা।'],
            bd: { buet: ['CSE101 Structured Programming Language'], du: ['CSE 1103 Computational Problem Solving', 'CSE 1201 Structured Programming'] },
            buetTopics: ['control flow, functions, arrays, strings, pointers, recursion and file input/output', 'control flow, function, array, string, pointer, recursion আর ফাইলে পড়া-লেখা'],
            cs2023: 'Software Development Fundamentals (SDF)',
            pick: ['It follows the same C++ order as our lessons and has a quiz after each chapter.', 'আমাদের পাঠ যে ক্রমে C++ শেখায়, এটিও সেভাবেই শেখায়। প্রতিটি অধ্যায়ের শেষে কুইজ আছে।'],
            courses: [
                { key: 'learncpp', part: ['Chapters 0 to 12 and 20', 'অধ্যায় ০ থেকে ১২, আর ২০'] },
                { key: 'cs50', part: ['Weeks 1, 2 and 4: C, Arrays, Memory', 'সপ্তাহ ১, ২ ও ৪: C, Arrays, Memory'] },
                { key: 'cs50p', part: ['Weeks 0 to 4, if you want Python', 'সপ্তাহ ০ থেকে ৪, Python শিখতে চাইলে'] },
                { key: 'pymooc', part: ['Parts 1 to 7, with many exercises in Python', 'Part ১ থেকে ৭, Python-এ অনেক অনুশীলন আছে'] }],
            jobSkills: ['any-language', 'c-cpp', 'java', 'python', 'javascript', 'typescript', 'csharp-dotnet', 'php', 'go', 'rust-scala-other'], interviewsChecked: true,
            questions: [
                { q: ['A function takes an int by value and doubles it. Why does the caller not see the change?', 'একটি function একটি int-কে by value নিয়ে দ্বিগুণ করল। যে function-টিকে ডেকেছে, সে বদলটি দেখতে পায় না কেন?'],
                  a: ['The function works on its own copy. To change the original, pass a reference or pointer, or return the new value.', 'Function নিজের copy নিয়ে কাজ করে। আসলটি বদলাতে চাইলে reference বা pointer পাঠান, অথবা নতুন মানটি return করুন।'] },
                { q: ['In C++, what is 7 / 2 when both are int, and how do you get 3.5?', 'C++-এ দুটিই int হলে 7 / 2 কত হয়? 3.5 পেতে হলে কী করবেন?'],
                  a: ['It is 3, because integer division drops the fraction. Convert one side first: static_cast<double>(7) / 2.', 'ফল হয় 3, কারণ পূর্ণসংখ্যার ভাগে দশমিকের পরের অংশ বাদ যায়। 3.5 পেতে আগে একটিকে double করে নিন: static_cast<double>(7) / 2।'] },
                { q: ['What must every recursive function have, and what happens without it?', 'প্রতিটি recursive function-এ কী থাকতেই হবে? না থাকলে কী হয়?'],
                  a: ['A base case that stops it, and calls that move toward that case. Otherwise it keeps calling itself and usually overflows the stack.', 'থামার জন্য একটি base case, আর এমন call, যা প্রতিবার সেই base case-এর দিকে এগোয়। না থাকলে function নিজেকে ডাকতেই থাকে, আর সাধারণত stack overflow হয়।'] }]
        },
        {
            id: 'tools', weeks: 1, title: ['Git and Linux tools', 'Git ও Linux টুল'],
            why: ['Teams share code with Git and often run it on Linux. We found no course title for this in the BUET or Dhaka University lists, so many students must learn it alone.', 'অফিসে সবাই Git দিয়ে কোড ভাগাভাগি করে, আর অনেক সময় Linux-এ চালায়। BUET বা ঢাকা বিশ্ববিদ্যালয়ের তালিকায় আমরা এ নিয়ে কোনো কোর্সের নাম পাইনি। তাই অনেককেই এটি নিজে শিখতে হয়।'],
            outcomes: [
                ['Save work in clear commits and use a branch for each change.', 'পরিষ্কার commit করে কাজ রাখতে, আর প্রতিটি বদলের জন্য আলাদা branch ব্যবহার করতে।'],
                ['Open a pull request and answer review comments.', 'pull request খুলতে, আর review-তে আসা মন্তব্যের উত্তর দিতে।'],
                ['Move around, read files and run a small script in a terminal.', 'terminal-এ এক ফোল্ডার থেকে আরেক ফোল্ডারে যেতে, ফাইল পড়তে আর ছোট script চালাতে।']],
            lessons: ['git', 'career_contribute', 'linux_shell', 'linux_bash'],
            deeper: ['Rewriting history with rebase, and working over SSH.', 'rebase দিয়ে history গোছানো, আর SSH দিয়ে কাজ করা।'],
            bd: {  },
            buetTopics: null,
            cs2023: 'Software Engineering (SE)',
            pick: ['Updated in 2026, and it teaches exactly the tools that degree courses often leave out.', '২০২৬ সালে নতুন করে সাজানো। ডিগ্রির কোর্সে যে টুলগুলো প্রায়ই বাদ পড়ে, এখানে ঠিক সেগুলোই শেখানো হয়।'],
            courses: [
                { key: 'missing', part: ['Shell, Command-line Environment, Version Control and Git', 'Shell, Command-line Environment, Version Control and Git'] },
                { key: 'progit', part: ['Git Branching and Distributed Git', 'Git Branching ও Distributed Git'] },
                { key: 'cs50web', part: ['Week 1: Git', 'সপ্তাহ ১: Git'] }],
            jobSkills: ['git', 'linux'], interviewsChecked: true,
            questions: [
                { q: ['What is the difference between Git and GitHub?', 'Git আর GitHub-এর তফাত কী?'],
                  a: ['Git is the version control tool on your computer. GitHub is an online service that hosts Git repositories and adds pull requests and reviews.', 'Git আপনার কম্পিউটারে থাকা একটি টুল, যা কোডের প্রতিটি version মনে রাখে। GitHub একটি অনলাইন সেবা, যেখানে Git repository রাখা যায়। সেখানে pull request ও review-ও করা যায়।'] },
                { q: ['You and a teammate changed the same line. What happens on merge, and what do you do?', 'আপনি আর আপনার সহকর্মী একই লাইন বদলেছেন। Merge করলে কী হবে? আপনি কী করবেন?'],
                  a: ['Git reports a conflict. Read both versions, choose or combine them, run the tests, then commit the result.', 'Git জানাবে conflict হয়েছে। দুজনের লেখাই পড়ুন, একটি বেছে নিন বা দুটি মিলিয়ে নিন, test চালান, তারপর commit করুন।'] },
                { q: ['A script says "Permission denied". What do you check first?', 'একটি script চালাতে গেলে লেখা আসছে "Permission denied"। আগে কী দেখবেন?'],
                  a: ['Check the permissions with ls -l. If you own and trust the script, add execute permission with chmod u+x.', 'ls -l দিয়ে অনুমতি দেখুন। Script-টি আপনার আর বিশ্বাস করার মতো হলে chmod u+x দিয়ে চালানোর অনুমতি দিন।'] }]
        },
        {
            id: 'oop', weeks: 3, title: ['Object-oriented programming', 'Object-oriented programming'],
            why: ['Both universities teach it as a full course, and most of the interview stories we read mention it.', 'দুই বিশ্ববিদ্যালয়েই এটি পুরো একটি কোর্স। আমরা যেসব ইন্টারভিউয়ের অভিজ্ঞতা পড়েছি, তার বেশির ভাগেই এর কথা আছে।'],
            outcomes: [
                ['Design a class that protects its own data.', 'এমন class বানাতে, যা নিজের data বাইরে থেকে নষ্ট হতে দেয় না।'],
                ['Explain encapsulation, inheritance, polymorphism and abstraction with your own example.', 'নিজের উদাহরণ দিয়ে encapsulation, inheritance, polymorphism ও abstraction বুঝিয়ে বলতে।'],
                ['Choose between composition and inheritance and give a reason.', 'composition আর inheritance-এর মধ্যে একটি বেছে নিতে, আর কেন তা বলতে।']],
            lessons: ['cpp_oop', 'cpp_inheritance', 'java_objects', 'java_collections'],
            deeper: ['Templates, operator overloading and Java threads.', 'template, operator overloading ও Java thread।'],
            bd: { buet: ['CSE107 Object Oriented Programming Language'], du: ['CSE 2103 Object Oriented Design and Programming'] },
            buetTopics: ['C++ classes, inheritance, polymorphism, templates and STL, then Java interfaces, exceptions, threads and generics', 'C++ class, inheritance, polymorphism, template ও STL, তারপর Java interface, exception, thread ও generics'],
            cs2023: 'Foundations of Programming Languages (FPL)',
            pick: ['Two full chapters on inheritance and virtual functions, with small programs you can run.', 'inheritance ও virtual function নিয়ে পুরো দুটি অধ্যায়। সঙ্গে ছোট প্রোগ্রাম আছে, যা চালিয়ে দেখা যায়।'],
            courses: [
                { key: 'learncpp', part: ['Chapters 14, 15 and 21 to 26: classes to templates', 'অধ্যায় ১৪, ১৫ আর ২১ থেকে ২৬: class থেকে template'] },
                { key: 'mit6005', part: ['Readings 12 to 14: Abstract Data Types, Rep Invariants, Interfaces', 'Reading ১২ থেকে ১৪: Abstract Data Types, Rep Invariants, Interfaces'] },
                { key: 'alberta', part: ['Course 1: Object-Oriented Design', 'কোর্স ১: Object-Oriented Design'] },
                { key: 'cs50p', part: ['Week 8: Object-Oriented Programming', 'সপ্তাহ ৮: Object-Oriented Programming'] }],
            jobSkills: ['oop'], interviewsChecked: true,
            questions: [
                { q: ['Explain polymorphism with an example from a payment system.', 'টাকা দেওয়ার (payment) সিস্টেমের উদাহরণ দিয়ে polymorphism বুঝিয়ে বলুন।'],
                  a: ['Code calls pay() on a Payment type. Card and mobile-wallet classes each do it their own way, so adding a new method does not change the calling code.', 'কোড শুধু Payment type-এর pay() চালায়। Card আর mobile wallet-এর class কাজটি যে যার মতো করে। তাই টাকা দেওয়ার নতুন উপায় যোগ করলেও আগের কোড বদলাতে হয় না।'] },
                { q: ['What is the difference between an abstract class and an interface in Java?', 'Java-তে abstract class আর interface-এর তফাত কী?'],
                  a: ['An abstract class can hold instance fields and shared code, and a class can extend only one. An interface describes what a class can do, and a class can implement many.', 'abstract class-এ নিজের field আর সবার কাজে লাগে এমন কোড রাখা যায়, আর একটি class শুধু একটিই extend করতে পারে। interface শুধু বলে class-টি কী কী করতে পারে, আর একটি class অনেকগুলো interface implement করতে পারে।'] },
                { q: ['Should Car inherit from Engine?', 'Car কি Engine থেকে inherit করবে?'],
                  a: ['No. A car has an engine, it is not an engine, so use composition. Inheritance fits a true "is a" relation.', 'না। গাড়ির engine আছে, গাড়ি নিজে engine নয়। তাই composition ব্যবহার করুন। "is a" সম্পর্ক সত্যি হলে তবেই inheritance মানায়।'] }]
        },
        {
            id: 'quality', weeks: 1, title: ['Debugging and testing', 'Debugging ও testing'],
            why: ['Finding and preventing bugs is daily work, and it also helps you check your own answer in a coding test.', 'bug খোঁজা আর ঠেকানো প্রতিদিনের কাজ। coding test-এ নিজের উত্তর ঠিক কি না দেখতেও এটি কাজে লাগে।'],
            outcomes: [
                ['Reproduce a bug and find its cause step by step.', 'একটি bug আবার ঘটিয়ে দেখতে, আর ধাপে ধাপে তার কারণ খুঁজে বের করতে।'],
                ['Choose edge cases such as empty, one item and very large input.', 'edge case ভেবে বের করতে, যেমন খালি input, মাত্র একটি মান, বা খুব বড় input।'],
                ['Write a test that stops a fixed bug from coming back.', 'এমন test লিখতে, যাতে ঠিক করা bug আর ফিরে না আসে।']],
            lessons: ['debugging', 'testing_general'],
            deeper: ['Browser tests, load tests and measuring test coverage.', 'browser test, load test, আর test কতটা কোড ছুঁয়েছে (coverage) তা মাপা।'],
            bd: { buet: ['CSE469 Software Testing and Quality Assurance'] },
            buetTopics: ['the testing life cycle, unit to acceptance tests, GUI, API and performance testing, and automation', 'testing-এর ধাপগুলো, unit থেকে acceptance test, GUI, API ও performance testing, আর automation'],
            cs2023: 'Software Engineering (SE)',
            pick: ['Short, clear readings on choosing tests and finding bugs step by step.', 'কোন test লিখবেন আর ধাপে ধাপে bug কীভাবে খুঁজবেন, তা নিয়ে ছোট ও পরিষ্কার লেখা।'],
            courses: [
                { key: 'mit6005', part: ['Readings 3, 8 and 11: Testing, Avoiding Debugging, Debugging', 'Reading ৩, ৮ ও ১১: Testing, Avoiding Debugging, Debugging'] },
                { key: 'missing', part: ['Debugging and Profiling', 'Debugging and Profiling'] },
                { key: 'cs50p', part: ['Week 5: Unit Tests', 'সপ্তাহ ৫: Unit Tests'] },
                { key: 'testing', part: ['4 modules, from testing basics to good unit tests', '৪টি মডিউল, testing-এর শুরু থেকে ভালো unit test পর্যন্ত'] }],
            jobSkills: ['testing', 'debugging-performance'], interviewsChecked: true,
            questions: [
                { q: ['Which inputs would you test for a function that returns the largest number in a list?', 'একটি function তালিকার সবচেয়ে বড় সংখ্যাটি দেয়। কোন কোন input দিয়ে এটি পরীক্ষা করবেন?'],
                  a: ['An empty list, one item, all negative numbers, repeated largest values, and the largest value at the start and at the end.', 'খালি তালিকা, মাত্র একটি সংখ্যা, সব ঋণাত্মক সংখ্যা, সবচেয়ে বড় সংখ্যা একাধিকবার, আর সেটি একদম শুরুতে বা একদম শেষে।'] },
                { q: ['A user says "the page is broken". What are your first steps?', 'একজন ব্যবহারকারী বললেন, "পেজটা কাজ করছে না"। আপনি প্রথমে কী কী করবেন?'],
                  a: ['Ask for exact steps and the error, reproduce it, narrow it to the smallest failing case, then fix it and add a test.', 'ঠিক কী কী করেছিলেন আর কী error এসেছে, জিজ্ঞেস করুন। নিজে একই সমস্যা ঘটিয়ে দেখুন। সবচেয়ে ছোট যে উদাহরণে ভুল হয়, সেটি বের করুন। তারপর ঠিক করুন আর একটি test যোগ করুন।'] },
                { q: ['What is a regression test?', 'regression test কাকে বলে?'],
                  a: ['A test that checks that something that worked before, or a bug that was fixed, still works after new changes.', 'আগে যা ঠিক চলত, বা যে bug ঠিক করা হয়েছে, নতুন বদলের পরেও তা ঠিক আছে কি না, এই test তা দেখে।'] }]
        },
        {
            id: 'maths', weeks: 2, title: ['Maths for programmers', 'প্রোগ্রামারদের জন্য গণিত'],
            why: ['Both universities teach discrete mathematics early. It helps you write correct conditions and see why an algorithm is slow.', 'দুই বিশ্ববিদ্যালয়েই শুরুর দিকে discrete mathematics পড়ানো হয়। এটি জানলে ঠিক শর্ত লেখা যায়, আর একটি algorithm কেন ধীর তা বোঝা যায়।'],
            outcomes: [
                ['Simplify a condition with logic and check it with a table.', 'logic দিয়ে একটি শর্ত সহজ করতে, আর ছক এঁকে মিলিয়ে দেখতে।'],
                ['Count pairs, orders and subsets before writing code.', 'কোড লেখার আগেই কতগুলো জোড়া, ক্রম বা subset হতে পারে তা গুনতে।'],
                ['Use remainders for turns, clocks and hash tables.', 'পালা ঠিক করা, ঘড়ির হিসাব আর hash table-এ ভাগশেষ কাজে লাগাতে।']],
            lessons: ['math_basics'],
            deeper: ['Proof by induction and basic probability.', 'induction দিয়ে প্রমাণ, আর probability-র শুরুর বিষয়।'],
            bd: { buet: ['CSE103 Discrete Mathematics'], du: ['CSE 1101 Discrete Mathematics'] },
            buetTopics: ['logic, proofs, counting, graphs and number theory', 'logic, প্রমাণ, গোনার নিয়ম, graph ও number theory'],
            cs2023: 'Mathematical and Statistical Foundations (MSF)',
            pick: ['Videos and notes from 2024 that cover most of the topics in the BUET course.', '২০২৪ সালের ভিডিও ও নোট। BUET-এর কোর্সের বেশির ভাগ বিষয় এতে আছে।'],
            courses: [
                { key: 'mit61200', part: ['Lectures 1 to 3, 5 to 9 and 11 to 17: proofs, sums, growth, remainders, graphs, counting', 'Lecture ১ থেকে ৩, ৫ থেকে ৯ আর ১১ থেকে ১৭: প্রমাণ, যোগফল, কত দ্রুত বাড়ে, ভাগশেষ, graph, গোনার নিয়ম'] }],
            jobSkills: [], interviewsChecked: false,
            questions: [
                { q: ['There are 20 people in a room and everyone shakes hands once with everyone else. How many handshakes?', 'একটি ঘরে ২০ জন আছেন। প্রত্যেকে বাকি সবার সঙ্গে একবার করে হাত মেলালেন। মোট কতবার হাত মেলানো হলো?'],
                  a: ['20 × 19 / 2 = 190. Each person meets 19 others, and dividing by 2 stops us from counting every pair twice.', '20 × 19 / 2 = 190। প্রত্যেকে বাকি ১৯ জনের সঙ্গে হাত মেলান। একই জোড়া যেন দুবার গোনা না হয়, তাই ২ দিয়ে ভাগ।'] },
                { q: ['How do you check whether a number is a power of two?', 'একটি সংখ্যা 2-এর power কি না, কীভাবে দেখবেন?'],
                  a: ['Keep dividing by 2 while it is even and see whether you reach 1. A quicker way for a positive n: (n & (n - 1)) == 0, because a power of two has exactly one bit set.', 'সংখ্যাটি জোড় থাকা পর্যন্ত 2 দিয়ে ভাগ করতে থাকুন। শেষে 1 পেলে সেটি 2-এর power। n ধনাত্মক হলে আরও দ্রুত উপায় আছে: (n & (n - 1)) == 0, কারণ 2-এর power-এ মাত্র একটি bit 1 থাকে।'] },
                { q: ['Why can a program not try every subset of 60 items?', '60টি জিনিসের সব subset একটি প্রোগ্রাম এক এক করে দেখতে পারে না কেন?'],
                  a: ['There are 2 to the power 60 subsets, more than a billion billion. Even a billion each second would take over 36 years, so a better idea is needed.', 'এত subset আছে যে গুনে শেষ করা যায় না: 2-এর power 60, মানে একশ কোটি গুণ একশ কোটিরও বেশি। সেকেন্ডে একশ কোটি দেখলেও ৩৬ বছরের বেশি লাগবে। তাই আরও ভালো উপায় ভাবতে হয়।'] }]
        },
        {
            id: 'dsa', weeks: 6, title: ['Data structures and algorithms', 'Data structure ও algorithm'],
            why: ['Most of the interview stories we read had a problem-solving round, sometimes on paper.', 'আমরা যেসব ইন্টারভিউয়ের অভিজ্ঞতা পড়েছি, তার বেশির ভাগেই সমস্যা সমাধানের একটি ধাপ ছিল। কখনো তা কাগজে করতে হয়েছে।'],
            outcomes: [
                ['Pick a suitable structure: array, hash map, stack, queue, tree or graph.', 'কোন কাজে কোন structure ভালো, বেছে নিতে: array, hash map, stack, queue, tree বা graph।'],
                ['State the time and memory cost of your solution.', 'আপনার সমাধানে কত সময় ও memory লাগে, বলতে।'],
                ['Solve easy problems aloud, first on paper and then in code.', 'সহজ সমস্যা মুখে বুঝিয়ে বলতে বলতে সমাধান করতে, আগে কাগজে, পরে কোডে।']],
            lessons: ['dsa', 'dsa_collections', 'dsa_graphs', 'dsa_stack_dfs', 'dsa_dynamic'],
            deeper: ['Heaps, Dijkstra, minimum spanning trees and string matching.', 'heap, Dijkstra, minimum spanning tree ও string matching।'],
            bd: { buet: ['CSE105 Data Structures and Algorithms I', 'CSE207 Data Structures and Algorithms II'], du: ['CSE 2101 Data Structures and Algorithms', 'CSE 2203 Design and Analysis of Algorithms', 'CSE 3105 Algorithm Engineering'] },
            buetTopics: ['complexity, sorting, divide and conquer, dynamic programming, BFS and DFS, then shortest paths, balanced trees, heaps, hashing and string matching', 'complexity, sorting, divide and conquer, dynamic programming, BFS ও DFS, তারপর shortest path, balanced tree, heap, hashing ও string matching'],
            cs2023: 'Algorithmic Foundations (AL)',
            pick: ['Free, rated 4.9 of 5 on Coursera, and close to the BUET course topics. It uses Java.', 'ফ্রি, Coursera-তে ৫-এর মধ্যে ৪.৯ রেটিং, আর BUET-এর কোর্সের সঙ্গে অনেকটাই মেলে। এতে Java ব্যবহার হয়।'],
            courses: [
                { key: 'algs1', part: ['All 13 modules: union-find, stacks and queues, sorting, priority queues, search trees, hash tables', '১৩টি মডিউলের সব: union-find, stack ও queue, sorting, priority queue, search tree, hash table'] },
                { key: 'algs2', part: ['Graphs, minimum spanning trees, shortest paths, tries and substring search', 'graph, minimum spanning tree, shortest path, trie ও substring search'] },
                { key: 'mit6006', part: ['Lectures 2 to 18, with four lectures on dynamic programming', 'Lecture ২ থেকে ১৮, এর চারটি dynamic programming নিয়ে'] },
                { key: 'tih', part: ['Study guide by topic, with practice problems', 'বিষয় ধরে সাজানো গাইড, সঙ্গে অনুশীলনের সমস্যা'] }],
            jobSkills: ['dsa', 'problem-solving'], interviewsChecked: true,
            questions: [
                { q: ['Find two numbers in a list that add up to a target. How fast can you do it?', 'একটি তালিকায় এমন দুটি সংখ্যা খুঁজুন, যাদের যোগফল আগে থেকে বলা একটি সংখ্যার (target) সমান। কত দ্রুত পারবেন?'],
                  a: ['Checking every pair is O(n²). With a hash set, look for target minus the current number before adding it: O(n) time on average, O(n) memory.', 'সব জোড়া দেখলে লাগে O(n²)। তার চেয়ে একটি hash set রাখুন। প্রতিটি সংখ্যা set-এ রাখার আগে দেখুন, target থেকে সেটি বাদ দিলে যা থাকে তা set-এ আছে কি না। গড়ে O(n) সময় আর O(n) memory লাগবে।'] },
                { q: ['When can you not use binary search on an array?', 'কখন একটি array-তে binary search ব্যবহার করা যায় না?'],
                  a: ['When the array is not ordered by what you search for. Sort it first, or use a linear scan for a single search.', 'যা খুঁজছেন, array যদি সেই অনুযায়ী সাজানো না থাকে। তখন আগে সাজিয়ে নিন। মাত্র একবার খুঁজতে হলে শুরু থেকে এক এক করে দেখুন।'] },
                { q: ['Which search finds the fewest steps between two people in a friend network, and why?', 'বন্ধুদের network-এ একজন থেকে আরেকজনের কাছে সবচেয়ে কম ধাপে যেতে কোন search লাগে? কেন?'],
                  a: ['Breadth-first search. It visits everyone at distance 1, then 2, and so on, so the first time it reaches the person is the shortest path.', 'Breadth-first search। এটি আগে ১ ধাপ দূরের সবাইকে দেখে, তারপর ২ ধাপ দূরের সবাইকে। তাই মানুষটিকে প্রথম যে পথে পাওয়া যায়, সেটিই সবচেয়ে ছোট।'] }]
        },
        {
            id: 'operating-systems', weeks: 2, title: ['Operating system basics', 'Operating system-এর শুরু'],
            why: ['Both universities teach it as a full course, and two of the ten interview stories mention it.', 'দুই বিশ্ববিদ্যালয়েই এটি পুরো একটি কোর্স। আমাদের পড়া দশটি ইন্টারভিউয়ের অভিজ্ঞতার দুটিতে এর কথা আছে।'],
            outcomes: [
                ['Compare a process with a thread.', 'process আর thread-এর তফাত বলতে।'],
                ['Explain race conditions and deadlock with a simple story.', 'সহজ একটি গল্প দিয়ে race condition ও deadlock বুঝিয়ে বলতে।'],
                ['Describe stack, heap and virtual memory.', 'stack, heap ও virtual memory কী, তা বলতে।']],
            lessons: ['os_basics', 'os_scheduling'],
            deeper: ['Semaphores, page replacement methods and crash recovery.', 'semaphore, page বদলানোর নিয়ম (page replacement) আর crash-এর পর ঠিক হওয়া।'],
            bd: { buet: ['CSE313 Operating System'], du: ['CSE 3109 Operating System'] },
            buetTopics: ['processes and threads, scheduling, synchronization, deadlock, memory, input/output and file systems', 'process ও thread, scheduling, synchronization, deadlock, memory, input/output ও file system'],
            cs2023: 'Operating Systems (OS)',
            pick: ['The chapters are free and easy to read. The OSSU open computer science curriculum also chose this book.', 'অধ্যায়গুলো ফ্রি আর পড়তে সহজ। সবার জন্য খোলা কম্পিউটার সায়েন্স সিলেবাস OSSU-ও এই বইটি বেছে নিয়েছে।'],
            courses: [
                { key: 'ostep', part: ['Chapters 4 to 7, 13 to 22, 26 to 32 and 39 to 42', 'অধ্যায় ৪ থেকে ৭, ১৩ থেকে ২২, ২৬ থেকে ৩২ আর ৩৯ থেকে ৪২'] },
                { key: 'mit6005', part: ['Readings 19, 20 and 23: Concurrency, Thread Safety, Locks', 'Reading ১৯, ২০ ও ২৩: Concurrency, Thread Safety, Locks'] },
                { key: 'mit61810', part: ['Advanced: 9 labs in which you change a small real system', 'কঠিন: ৯টি ল্যাব, যেখানে ছোট একটি আসল সিস্টেম নিজে বদলাতে হয়'] }],
            jobSkills: [], interviewsChecked: true,
            questions: [
                { q: ['What is the difference between a process and a thread?', 'process আর thread-এর তফাত কী?'],
                  a: ['A process has its own memory. Threads live inside one process and share its memory, so they are lighter but can damage each other\'s data.', 'প্রতিটি process-এর নিজের আলাদা memory থাকে। Thread থাকে একটি process-এর ভেতরে, আর সবাই একই memory ব্যবহার করে। তাই thread হালকা, কিন্তু একটি আরেকটির data নষ্ট করে ফেলতে পারে।'] },
                { q: ['Two threads both add 1 to a counter of 5, and the result is 6. Why?', 'একটি counter-এ 5 আছে। দুটি thread-ই তাতে 1 যোগ করল, কিন্তু ফল হলো 6। কেন?'],
                  a: ['Both read 5 before either wrote, so one update was lost. This is a race condition. Use a lock or an atomic counter.', 'কেউ লেখার আগেই দুজনই 5 পড়ে ফেলেছে, তাই একটি যোগ হারিয়ে গেছে। একে বলে race condition। lock বা atomic counter ব্যবহার করুন।'] },
                { q: ['How can two threads that use two locks get stuck, and how do you prevent it?', 'দুটি thread দুটি lock ব্যবহার করে। কীভাবে দুজনই আটকে যেতে পারে? কীভাবে তা ঠেকাবেন?'],
                  a: ['Each holds one lock and waits for the other: a deadlock. Always take the locks in the same order.', 'প্রত্যেকে একটি lock ধরে রেখে অন্যটির জন্য অপেক্ষা করে। একে বলে deadlock। সব সময় একই ক্রমে lock নিলে এমন হয় না।'] }]
        },
        {
            id: 'networking', weeks: 1, title: ['How the internet works', 'ইন্টারনেট কীভাবে কাজ করে'],
            why: ['Web and mobile apps talk over networks, so you need this before building APIs.', 'ওয়েব ও মোবাইল অ্যাপ নেটওয়ার্ক দিয়ে কথা বলে। তাই API বানানোর আগে এটি জানতে হয়।'],
            outcomes: [
                ['Describe what happens after you type a web address.', 'ব্রাউজারে ওয়েব ঠিকানা লেখার পর কী কী হয়, বলতে।'],
                ['Read an HTTP request and its status code.', 'একটি HTTP request আর তার status code পড়তে।'],
                ['Compare TCP with UDP and HTTP with HTTPS.', 'TCP আর UDP, HTTP আর HTTPS-এর তফাত বলতে।']],
            lessons: ['http_basics', 'net_transport'],
            deeper: ['Routing, IP address ranges (subnets) and the link layer.', 'routing, IP ঠিকানার ভাগ (subnet) ও link layer।'],
            bd: { buet: ['CSE321 Computer Networks'], du: ['CSE 2109 Data and Telecommunication', 'CSE 3201 Computer Network'] },
            buetTopics: ['network layers, routing, IP, TCP and UDP, HTTP and DNS', 'নেটওয়ার্কের স্তরগুলো, routing, IP, TCP ও UDP, HTTP ও DNS'],
            cs2023: 'Networking and Communication (NC)',
            pick: ['Video lectures by an author of the textbook. The OSSU curriculum also chose this material.', 'বইটির একজন লেখক নিজেই ভিডিওতে পড়িয়েছেন। OSSU সিলেবাসও এটি বেছে নিয়েছে।'],
            courses: [
                { key: 'kurose', part: ['Chapters 1 to 4: overview, application, transport and network layers', 'অধ্যায় ১ থেকে ৪: শুরুর কথা, application, transport ও network layer'] },
                { key: 'mit6005', part: ['Reading 21: Sockets and Networking', 'Reading ২১: Sockets and Networking'] }],
            jobSkills: [], interviewsChecked: true,
            questions: [
                { q: ['Would you use TCP or UDP for a file download? For a live voice call?', 'ফাইল ডাউনলোডে TCP নেবেন নাকি UDP? আর সরাসরি ভয়েস কলে?'],
                  a: ['TCP for the file, because every byte must arrive in order. UDP often suits voice, because a late packet is worse than a lost one.', 'ফাইলে TCP, কারণ প্রতিটি byte ঠিক ক্রমে পৌঁছাতে হবে। ভয়েসে অনেক সময় UDP ভালো, কারণ একটি packet হারানোর চেয়ে দেরিতে আসা বেশি সমস্যা করে।'] },
                { q: ['What is the difference between status codes 401 and 403?', 'status code 401 আর 403-এর তফাত কী?'],
                  a: ['401 means the server does not know who you are, so sign in. 403 means it knows you, but you are not allowed.', '401 মানে server জানে না আপনি কে, তাই sign in করতে হবে। 403 মানে সে আপনাকে চেনে, কিন্তু আপনার অনুমতি নেই।'] },
                { q: ['What does HTTPS add to HTTP?', 'HTTP-র সঙ্গে HTTPS বাড়তি কী দেয়?'],
                  a: ['TLS. It encrypts the traffic, detects changes to it, and checks the server\'s certificate so you know which site you reached.', 'TLS দেয়। এটি তথ্য গোপন রাখে (encrypt), পথে কেউ তথ্য বদলালে ধরে ফেলে, আর server-এর certificate দেখে নিশ্চিত করে আপনি ঠিক সাইটেই গেছেন।'] }]
        },
        {
            id: 'databases', weeks: 3, title: ['Databases and SQL', 'Database ও SQL'],
            why: ['Relational databases are the technical skill named most often in the 15 Bangladeshi job posts we collected.', 'আমরা বাংলাদেশের ১৫টি চাকরির বিজ্ঞাপন জোগাড় করেছি। সেখানে কারিগরি দক্ষতার মধ্যে relational database-এর কথাই সবচেয়ে বেশিবার আছে।'],
            outcomes: [
                ['Write queries with filters, JOIN and GROUP BY.', 'filter, JOIN ও GROUP BY দিয়ে query লিখতে।'],
                ['Design tables with primary keys, foreign keys and no repeated data.', 'primary key ও foreign key দিয়ে table সাজাতে, যেন একই তথ্য বারবার না থাকে।'],
                ['Explain when an index helps and what it costs.', 'index কখন কাজে লাগে, আর তার জন্য কী ছাড়তে হয়, বলতে।']],
            lessons: ['sql_basics', 'sql_transactions', 'db_schema'],
            deeper: ['Isolation levels, query plans and NoSQL databases.', 'isolation level, query plan ও NoSQL database।'],
            bd: { buet: ['CSE215 Database'], du: ['CSE 2201 Database Management System'] },
            buetTopics: ['the relational model, ER diagrams, SQL, normalization, indexing, transactions, recovery and NoSQL', 'relational model, ER diagram, SQL, normalization, indexing, transaction, recovery ও NoSQL'],
            cs2023: 'Data Management (DM)',
            pick: ['Seven weeks only on SQL and design, free, and made for beginners.', 'সাত সপ্তাহ শুধু SQL আর database সাজানো নিয়ে। ফ্রি, আর নতুনদের জন্যই বানানো।'],
            courses: [
                { key: 'cs50sql', part: ['Weeks 0 to 6: Querying, Relating, Designing, Writing, Viewing, Optimizing, Scaling', 'সপ্তাহ ০ থেকে ৬: Querying, Relating, Designing, Writing, Viewing, Optimizing, Scaling'] },
                { key: 'cmudb', part: ['Advanced: how a database works inside, from indexes to recovery', 'কঠিন: database-এর ভেতরে কী হয়, index থেকে recovery পর্যন্ত'] },
                { key: 'cs50', part: ['Week 7: SQL', 'সপ্তাহ ৭: SQL'] }],
            jobSkills: ['sql-relational', 'mysql', 'postgresql', 'nosql'], interviewsChecked: true,
            questions: [
                { q: ['How do you list customers who have never placed an order?', 'যেসব customer কখনো কিছু order করেননি, তাঁদের তালিকা কীভাবে বের করবেন?'],
                  a: ['LEFT JOIN customers to orders and keep the rows where the order id IS NULL, or use NOT EXISTS.', 'customers-এর সঙ্গে orders-এর LEFT JOIN করুন, আর যেসব সারিতে order id IS NULL, শুধু সেগুলো রাখুন। অথবা NOT EXISTS ব্যবহার করুন।'] },
                { q: ['Money leaves account A but the system crashes before it reaches account B. What prevents this?', 'A account থেকে টাকা কাটা হলো, কিন্তু B account-এ পৌঁছানোর আগেই সিস্টেম crash করল। কী থাকলে এমন হয় না?'],
                  a: ['A transaction. Both updates succeed together or neither is kept. This property is called atomicity.', 'transaction। হয় দুটি বদলই একসঙ্গে হয়, না হয় একটিও থাকে না। এই গুণটির নাম atomicity।'] },
                { q: ['Why not add an index to every column?', 'প্রতিটি column-এ index দিয়ে রাখি না কেন?'],
                  a: ['An index speeds up some reads but takes space, and it must be updated on inserts, deletes and changes to that column. Add it for the queries you really run.', 'index কিছু খোঁজা দ্রুত করে, কিন্তু জায়গা নেয়। আর নতুন সারি ঢোকালে, মুছলে বা ওই column বদলালে index-ও বদলাতে হয়। তাই যে query সত্যিই চালান, শুধু তার জন্য দিন।'] }]
        },
        {
            id: 'web', weeks: 4, title: ['Web pages and React', 'ওয়েবপেজ ও React'],
            why: ['Seven of the 15 Bangladeshi job posts we collected name web page skills such as JavaScript or React. Dhaka University has a web engineering course.', 'আমাদের জোগাড় করা বাংলাদেশের ১৫টি বিজ্ঞাপনের সাতটিতে JavaScript বা React-এর মতো ওয়েবপেজ বানানোর দক্ষতা চাওয়া হয়েছে। ঢাকা বিশ্ববিদ্যালয়ে web engineering নামে একটি কোর্সও আছে।'],
            outcomes: [
                ['Build a page that works on a phone and with a keyboard.', 'এমন পেজ বানাতে, যা ফোনেও চলে, শুধু কিবোর্ড দিয়েও চলে।'],
                ['Make a page react to the user with JavaScript.', 'JavaScript দিয়ে এমন পেজ বানাতে, যা ব্যবহারকারী কিছু করলে সাড়া দেয়।'],
                ['Show data from an API with loading and error messages.', 'API থেকে data এনে দেখাতে, আর লোড হওয়ার সময় বা ভুল হলে ঠিক বার্তা দেখাতে।']],
            lessons: ['web_basics', 'web_react'],
            deeper: ['TypeScript, routing between pages and front-end tests.', 'TypeScript, এক পেজ থেকে আরেক পেজে যাওয়া (routing) আর front-end test।'],
            bd: { du: ['CSE 3103 Web Engineering and Technology'] },
            buetTopics: null,
            cs2023: 'Specialized Platform Development (SPD)',
            pick: ['Free, and you build many projects of your own instead of only watching.', 'ফ্রি। শুধু ভিডিও দেখা নয়, নিজে অনেকগুলো প্রজেক্ট বানাতে হয়।'],
            courses: [
                { key: 'odin', part: ['Intermediate and Advanced HTML and CSS, JavaScript, React', 'Intermediate ও Advanced HTML and CSS, JavaScript, React'] },
                { key: 'mdn', part: ['All 9 core modules, including accessibility', 'মূল ৯টি মডিউলের সব, accessibility-সহ'] },
                { key: 'cs50web', part: ['Weeks 0, 5 and 6: HTML and CSS, JavaScript, User Interfaces', 'সপ্তাহ ০, ৫ ও ৬: HTML ও CSS, JavaScript, User Interfaces'] },
                { key: 'react', part: ['The official guide, from quick start to managing state', 'React-এর নিজস্ব গাইড, শুরু থেকে state সামলানো পর্যন্ত'] }],
            jobSkills: ['html-css', 'javascript', 'typescript', 'react', 'angular-vue', 'state-mgmt'], interviewsChecked: false,
            questions: [
                { q: ['A page looks good on a laptop, but the text runs off the side on a phone. What do you check?', 'একটি পেজ ল্যাপটপে ভালো দেখায়, কিন্তু ফোনে লেখা পাশ দিয়ে বেরিয়ে যায়। কী কী দেখবেন?'],
                  a: ['The viewport meta tag, fixed widths in pixels, wide images or tables, and long words. Use max-width and a layout that can wrap.', 'viewport meta tag আছে কি না, pixel দিয়ে চওড়া ঠিক করে দেওয়া আছে কি না, চওড়া ছবি বা table আছে কি না, আর খুব লম্বা শব্দ আছে কি না। max-width দিন, আর এমন layout নিন যা জায়গা না পেলে নিচে নেমে যায়।'] },
                { q: ['What is the difference between props and state in React?', 'React-এ props আর state-এর তফাত কী?'],
                  a: ['Props come from the parent and the component does not change them. State belongs to the component, and changing it with its setter updates the page.', 'props আসে parent থেকে, component তা বদলায় না। state component-এর নিজের। setter দিয়ে state বদলালে পেজেও বদলে যায়।'] },
                { q: ['What is the difference between == and === in JavaScript?', 'JavaScript-এ == আর ===-এর তফাত কী?'],
                  a: ['== may convert the two values to the same type first, so 0 == "" is true. === compares the type and the value, so it is the safer normal choice.', '== তুলনার আগে দুটি মানকে একই type-এ বদলে নিতে পারে, তাই 0 == "" সত্যি হয়। === type আর মান দুটিই মেলায়। তাই সাধারণত === ব্যবহার করাই নিরাপদ।'] }]
        },
        {
            id: 'rest-api', weeks: 4, title: ['Building a REST API', 'REST API বানানো'],
            why: ['More than half of the 15 Bangladeshi job posts we collected mention REST or web APIs.', 'আমাদের জোগাড় করা বাংলাদেশের ১৫টি বিজ্ঞাপনের অর্ধেকের বেশিতে REST বা web API-র কথা আছে।'],
            outcomes: [
                ['Design clear URLs and methods for a small app.', 'ছোট একটি অ্যাপের জন্য পরিষ্কার URL ও method ঠিক করতে।'],
                ['Check input and return the right status code.', 'input ঠিক কি না দেখতে, আর ঠিক status code ফেরত দিতে।'],
                ['Connect the API to a database and test it.', 'API-কে database-এর সঙ্গে জুড়তে ও পরীক্ষা করতে।']],
            lessons: ['rest_api_basics', 'rest_auth_testing'],
            deeper: ['One framework in depth: Spring Boot, Django, Laravel, .NET or Express. Look at job posts and choose one.', 'একটি framework ভালো করে শেখা: Spring Boot, Django, Laravel, .NET বা Express। চাকরির বিজ্ঞাপন দেখে একটি বেছে নিন।'],
            bd: { du: ['CSE 3103 Web Engineering and Technology'] },
            buetTopics: null,
            cs2023: 'Specialized Platform Development (SPD)',
            pick: ['Free, and you build one complete app step by step, with tests and login.', 'ফ্রি। ধাপে ধাপে পুরো একটি অ্যাপ বানাতে হয়, test আর login-সহ।'],
            courses: [
                { key: 'fso', part: ['Parts 3, 4 and 13: Node.js and Express, testing and login, relational databases', 'Part ৩, ৪ ও ১৩: Node.js ও Express, testing ও login, relational database'] },
                { key: 'odin', part: ['NodeJS course: Express and PostgreSQL, 9 projects', 'NodeJS কোর্স: Express ও PostgreSQL, ৯টি প্রজেক্ট'] },
                { key: 'cs50web', part: ['Weeks 3 and 4: Django, SQL, Models, and Migrations', 'সপ্তাহ ৩ ও ৪: Django, SQL, Models, and Migrations'] },
                { key: 'cs50', part: ['Week 9: Flask', 'সপ্তাহ ৯: Flask'] }],
            jobSkills: ['rest-api', 'spring', 'django-flask', 'laravel', 'node'], interviewsChecked: true,
            questions: [
                { q: ['Design the endpoints for a simple to-do app.', 'সহজ একটি to-do অ্যাপের endpoint-গুলো কেমন হবে, লিখুন।'],
                  a: ['GET /todos, POST /todos, GET /todos/{id}, PATCH /todos/{id} and DELETE /todos/{id}. Use nouns in the URL and let the method say the action.', 'GET /todos, POST /todos, GET /todos/{id}, PATCH /todos/{id} ও DELETE /todos/{id}। URL-এ শুধু জিনিসের নাম লিখুন। কী করতে হবে, তা method থেকেই বোঝা যাবে।'] },
                { q: ['A client sends an order with a negative quantity. What should the API do?', 'একটি client এমন order পাঠাল, যাতে পরিমাণ ঋণাত্মক। API-র কী করা উচিত?'],
                  a: ['Reject it on the server with a 400 or 422 response and a clear message, and save nothing. Never trust checks done only in the browser.', 'Server-ই এটি ফিরিয়ে দেবে, 400 বা 422 আর পরিষ্কার একটি বার্তাসহ। কিছুই সেভ হবে না। শুধু ব্রাউজারে পরীক্ষা করা হয়েছে, এই ভরসায় থাকবেন না।'] },
                { q: ['The network fails and the app sends the same payment request twice. How do you avoid charging twice?', 'নেটওয়ার্ক কেটে যাওয়ায় অ্যাপ একই টাকা দেওয়ার request দুবার পাঠাল। টাকা যেন দুবার না কাটে, কী করবেন?'],
                  a: ['Send a unique key with each payment. The server stores it and returns the first result when the same key comes again.', 'প্রতিবার টাকা দেওয়ার সঙ্গে একটি আলাদা key পাঠান, যা আর কোথাও নেই। Server সেটি মনে রাখে। একই key আবার এলে নতুন করে টাকা না কেটে আগের ফলটিই ফেরত দেয়।'] }]
        },
        {
            id: 'security', weeks: 1, title: ['Web security', 'ওয়েবের নিরাপত্তা'],
            why: ['Both universities teach security, and one careless line can expose every user\'s data.', 'দুই বিশ্ববিদ্যালয়েই security পড়ানো হয়। অসাবধানে লেখা মাত্র একটি লাইনেই সব ব্যবহারকারীর তথ্য ফাঁস হয়ে যেতে পারে।'],
            outcomes: [
                ['Find injection, cross-site scripting and access control mistakes in code.', 'কোডে injection, cross-site scripting আর access control-এর ভুল খুঁজে বের করতে।'],
                ['Store passwords and keys safely.', 'password ও key নিরাপদে রাখতে।'],
                ['Check an app with a short list before release.', 'প্রকাশ করার আগে ছোট একটি তালিকা ধরে অ্যাপ মিলিয়ে দেখতে।']],
            lessons: ['security_basics'],
            deeper: ['How encryption works, network attacks and firewalls.', 'encryption কীভাবে কাজ করে, নেটওয়ার্কে হামলা আর firewall।'],
            bd: { buet: ['CSE405 Cyber Security'], du: ['CSE 3205 Information Security'] },
            buetTopics: ['security basics, cryptography such as AES and RSA, common attacks, firewalls and intrusion detection', 'security-র শুরুর বিষয়, AES ও RSA-র মতো cryptography, পরিচিত হামলা, firewall আর হামলা ধরা (intrusion detection)'],
            cs2023: 'Security (SEC)',
            pick: ['Made by a well-known security company, with topics that match real web bugs one by one.', 'নামকরা একটি security কোম্পানির বানানো। এখানকার বিষয়গুলো ওয়েবের আসল bug-এর সঙ্গে একটি একটি করে মেলে।'],
            courses: [
                { key: 'portswigger', part: ['SQL injection, Authentication, Access control, Cross-site scripting, API testing', 'SQL injection, Authentication, Access control, Cross-site scripting, API testing'] },
                { key: 'cs50cyber', part: ['Weeks 0 to 4: accounts, data, systems, software, privacy', 'সপ্তাহ ০ থেকে ৪: account, data, system, software, privacy'] },
                { key: 'owasp', part: ['The ten risks, starting with Broken Access Control', 'দশটি ঝুঁকি, প্রথমটি Broken Access Control'] },
                { key: 'ostep', part: ['Chapters 53 to 57: authentication, access control, cryptography', 'অধ্যায় ৫৩ থেকে ৫৭: authentication, access control, cryptography'] }],
            jobSkills: ['security'], interviewsChecked: false,
            questions: [
                { q: ['What is the difference between hashing and encryption?', 'hashing আর encryption-এর তফাত কী?'],
                  a: ['Encryption can be reversed with a key, so use it for data you must read again. A hash cannot be reversed, so use a slow, salted hash for passwords.', 'encryption করা তথ্য key দিয়ে আবার আগের মতো করা যায়। তাই যে তথ্য আবার পড়তে হবে, তাতে এটি ব্যবহার করুন। hash করা তথ্য আর ফেরানো যায় না। তাই password-এর জন্য salt-সহ ধীর hash ব্যবহার করুন।'] },
                { q: ['A user changes ?id=10 to ?id=11 and sees another person\'s invoice. What is this called, and how do you fix it?', 'একজন ব্যবহারকারী ?id=10 বদলে ?id=11 লিখে আরেকজনের invoice দেখে ফেললেন। একে কী বলে? কীভাবে ঠিক করবেন?'],
                  a: ['Broken access control. On the server, check for every request that the invoice belongs to the logged-in user or that their role allows it.', 'Broken access control। প্রতিটি request-এ server-কে দেখতে হবে, invoice-টি যিনি login করেছেন তাঁরই কি না, অথবা তাঁর role-এ এটি দেখার অনুমতি আছে কি না।'] },
                { q: ['Where would you keep the password of the live database?', 'চালু থাকা আসল database-এর password কোথায় রাখবেন?'],
                  a: ['In a secret setting of the server or a secret manager, never in the code or in Git. Only the app and a few people should be able to read it.', 'Server-এর গোপন setting-এ বা secret manager-এ। কোডে বা Git-এ কখনোই নয়। শুধু অ্যাপ আর অল্প কয়েকজন মানুষ যেন তা পড়তে পারে।'] }]
        },
        {
            id: 'design', weeks: 3, title: ['Software design', 'সফটওয়্যার ডিজাইন'],
            why: ['Real projects change often. Good design makes the next change cheap.', 'আসল প্রজেক্ট বারবার বদলায়। ডিজাইন ভালো হলে পরের বদলটি অল্প খরচে করা যায়।'],
            outcomes: [
                ['Split a program into parts with one clear job each.', 'একটি প্রোগ্রামকে এমনভাবে ভাগ করতে, যেন প্রতিটি অংশের কাজ একটিই হয়।'],
                ['Explain the SOLID principles in simple words.', 'SOLID-এর নিয়মগুলো সহজ কথায় বুঝিয়ে বলতে।'],
                ['Sketch a small system and name its weak point.', 'ছোট একটি সিস্টেম এঁকে দেখাতে, আর তার দুর্বল জায়গাটি বলতে।']],
            lessons: ['engineering_modularity', 'design_solid', 'design_system'],
            deeper: ['UML diagrams, microservices and message queues.', 'UML diagram, microservice ও message queue।'],
            bd: { buet: ['CSE213 Software Engineering', 'CSE467 Software Architecture'], du: ['CSE 3101 Software Engineering', 'CSE 3102 Software Design and Development Project'] },
            buetTopics: ['requirements, UML, design patterns, code review and refactoring, then architecture patterns and quality', 'requirement, UML, design pattern, code review ও refactoring, তারপর architecture pattern ও quality'],
            cs2023: 'Software Engineering (SE)',
            pick: ['The closest match to both university courses, but it needs payment. The other three cost nothing to read.', 'দুই বিশ্ববিদ্যালয়ের কোর্সের সঙ্গে এটিই সবচেয়ে বেশি মেলে, তবে টাকা লাগে। বাকি তিনটি ফ্রি পড়া যায়।'],
            courses: [
                { key: 'alberta', part: ['All 4 courses: object-oriented design, patterns, architecture, services', '৪টি কোর্সের সব: object-oriented design, pattern, architecture, service'] },
                { key: 'primer', part: ['Load balancers, caches, databases, queues and worked examples', 'load balancer, cache, database, queue আর সমাধান করা উদাহরণ'] },
                { key: 'mit6005', part: ['Readings 4, 6 and 7: Code Review, Specifications, Designing Specifications', 'Reading ৪, ৬ ও ৭: Code Review, Specifications, Designing Specifications'] },
                { key: 'missing', part: ['Code Quality', 'Code Quality'] }],
            jobSkills: ['software-design', 'microservices-distributed'], interviewsChecked: true,
            questions: [
                { q: ['One class reads a file, calculates tax and sends email. What is wrong?', 'একটি class ফাইল পড়ে, ট্যাক্স হিসাব করে, আবার ইমেইলও পাঠায়। সমস্যা কোথায়?'],
                  a: ['It has three reasons to change and is hard to test. Split it into three parts. This is the single responsibility principle.', 'তিনটি আলাদা কারণে এটি বদলাতে হতে পারে, আর পরীক্ষা করাও কঠিন। তিনটি আলাদা অংশে ভাগ করুন। এই নিয়মের নাম single responsibility principle।'] },
                { q: ['How would you design a simple URL shortener?', 'লম্বা লিংক ছোট করার একটি সহজ সেবা (URL shortener) কীভাবে বানাবেন?'],
                  a: ['Store a unique short code with the long URL, redirect on lookup, and cache popular codes. Mention duplicates, expiry and what happens when traffic grows.', 'লম্বা URL-এর সঙ্গে একটি আলাদা ছোট code রাখুন। কেউ ছোট লিংকে এলে code খুঁজে তাকে আসল ঠিকানায় পাঠিয়ে দিন। যেগুলো বেশি খোলা হয়, সেগুলো cache-এ রাখুন। একই URL দুবার এলে, মেয়াদ শেষ হলে আর অনেক মানুষ এলে কী হবে, তা-ও বলুন।'] },
                { q: ['Why does code often depend on an interface instead of a specific database class?', 'কোড কেন নির্দিষ্ট একটি database class-এর বদলে প্রায়ই একটি interface-এর ওপর নির্ভর করে?'],
                  a: ['You can change the database, or use a fake one in tests, without changing the business code.', 'তাহলে মূল কোডে হাত না দিয়েই database বদলানো যায়, আর test-এ নকল একটি database ব্যবহার করা যায়।'] }]
        },
        {
            id: 'delivery', weeks: 3, title: ['Teamwork and releases', 'দলে কাজ করা ও সফটওয়্যার প্রকাশ করা'],
            why: ['Code helps people only after a team releases it safely. Job posts ask for Agile, CI/CD, Docker and cloud.', 'দল নিরাপদে প্রকাশ করলে তবেই কোড মানুষের কাজে লাগে। চাকরির বিজ্ঞাপনে Agile, CI/CD, Docker ও cloud চাওয়া হয়।'],
            outcomes: [
                ['Write a clear task and plan a short sprint.', 'একটি কাজ পরিষ্কার করে লিখতে, আর ছোট একটি sprint-এর পরিকল্পনা করতে।'],
                ['Test every change automatically and package the app.', 'প্রতিটি বদল নিজে নিজে পরীক্ষা হওয়ার ব্যবস্থা করতে, আর অ্যাপ package করতে।'],
                ['Release an app with a backup, a cost limit and a way back.', 'backup, খরচের সীমা আর আগের অবস্থায় ফেরার উপায় রেখে অ্যাপ প্রকাশ করতে।']],
            lessons: ['team_agile', 'delivery_releases', 'delivery_docker_ci', 'delivery_cloud'],
            deeper: ['Kubernetes, monitoring tools and infrastructure as code.', 'Kubernetes, নজরে রাখার টুল (monitoring) আর infrastructure as code।'],
            bd: { buet: ['CSE325 Information Systems Development and Management', 'CSE477 Cloud Computing'], du: ['CSE 4223 Cloud Computing (elective)'] },
            buetTopics: ['project management, Agile and Waterfall, quality, microservices, CI/CD and deployment', 'project management, Agile ও Waterfall, quality, microservice, CI/CD ও deployment'],
            cs2023: 'Software Engineering (SE)',
            pick: ['A 2026 university course in which you package and run real projects yourself.', '২০২৬ সালের বিশ্ববিদ্যালয়ের একটি কোর্স, যেখানে আসল প্রজেক্ট নিজে package করে চালাতে হয়।'],
            courses: [
                { key: 'docker', part: ['Chapters 1 to 4: getting started, Docker basics, Docker Compose, security and optimization', 'অধ্যায় ১ থেকে ৪: শুরু করা, Docker-এর শুরুর বিষয়, Docker Compose, security আর আরও হালকা করা'] },
                { key: 'fso', part: ['Parts 11 and 12: CI/CD, Containers', 'Part ১১ ও ১২: CI/CD, Containers'] },
                { key: 'aws', part: ['13 modules, from compute and storage to security and pricing', '১৩টি মডিউল, compute ও storage থেকে security ও দাম পর্যন্ত'] },
                { key: 'scrum', part: ['The short official guide to Scrum', 'Scrum-এর নিজস্ব ছোট গাইড'] }],
            jobSkills: ['ci-cd', 'docker', 'cloud', 'kubernetes', 'agile'], interviewsChecked: true,
            questions: [
                { q: ['What problem does Docker solve?', 'Docker কোন সমস্যা মেটায়?'],
                  a: ['"It works on my machine." An image packs the app with what it needs, so it runs in the same way on another computer.', '"আমার কম্পিউটারে তো চলে।" image-এ অ্যাপের সঙ্গে তার যা যা লাগে সব থাকে। তাই অন্য কম্পিউটারেও একইভাবে চলে।'] },
                { q: ['What is the difference between an image and a container?', 'image আর container-এর তফাত কী?'],
                  a: ['An image is the saved package. A container is a running copy of it. One image can start many containers.', 'image হলো তৈরি করে রাখা package। container হলো সেটি যখন চলছে। একটি image থেকে অনেকগুলো container চালানো যায়।'] },
                { q: ['A release breaks the live site. What do you do first?', 'নতুন ভার্সন প্রকাশ করতেই চালু সাইটটি নষ্ট হয়ে গেল। আগে কী করবেন?'],
                  a: ['Go back to the last working version, tell the team, then find the cause calmly and add a test for it.', 'আগের যে ভার্সন ঠিক চলত, তাতে ফিরে যান আর দলকে জানান। তারপর মাথা ঠান্ডা রেখে কারণ খুঁজুন, আর তার জন্য একটি test যোগ করুন।'] }]
        },
        {
            id: 'ai', weeks: 2, title: ['AI for software engineers', 'সফটওয়্যার ইঞ্জিনিয়ারদের জন্য AI'],
            why: ['Both universities teach AI and machine learning, and some junior job posts already ask for it.', 'দুই বিশ্ববিদ্যালয়েই AI ও machine learning পড়ানো হয়। নতুনদের কিছু চাকরির বিজ্ঞাপনেও এখন এটি চাওয়া হচ্ছে।'],
            outcomes: [
                ['Explain what a language model does and why it can be wrong.', 'একটি language model কী করে, আর কেন ভুল করতে পারে, বুঝিয়ে বলতে।'],
                ['Use AI help without sharing secrets or losing your own skill.', 'গোপন তথ্য না দিয়ে, আর নিজের দক্ষতা না হারিয়ে AI-এর সাহায্য নিতে।'],
                ['Check a model\'s answer before a program uses it.', 'প্রোগ্রামে ব্যবহার করার আগে model-এর উত্তর মিলিয়ে দেখতে।']],
            lessons: ['ai_engineering'],
            deeper: ['Training your own model, neural networks and the maths behind them.', 'নিজের model শেখানো, neural network আর তার পেছনের গণিত।'],
            bd: { buet: ['CSE317 Artificial Intelligence', 'CSE329 Machine Learning'], du: ['CSE 3203 Artificial Intelligence', 'CSE 4101 Machine Learning'] },
            buetTopics: null,
            cs2023: 'Artificial Intelligence (AI)',
            pick: ['21 short lessons that teach you to build with AI, not only to talk about it.', '২১টি ছোট পাঠ। AI নিয়ে শুধু কথা নয়, AI দিয়ে কিছু বানাতে শেখায়।'],
            courses: [
                { key: 'genai', part: ['Lessons 1, 3 to 7, 11, 13, 15 and 17: prompts, chat apps, function calling, security, RAG, agents', 'Lesson ১, ৩ থেকে ৭, ১১, ১৩, ১৫ ও ১৭: prompt, chat app, function calling, security, RAG, agent'] },
                { key: 'mlcc', part: ['12 modules, from linear regression to large language models and fairness', '১২টি মডিউল, linear regression থেকে large language model ও fairness পর্যন্ত'] }],
            jobSkills: ['ai-ml', 'llm-genai'], interviewsChecked: false,
            questions: [
                { q: ['What does it mean when people say a language model "hallucinates"?', 'language model "hallucinate" করেছে, এ কথার মানে কী?'],
                  a: ['It gives a confident answer that is not true, because it predicts likely text and does not look up facts by itself. Check important answers against a source.', 'এটি খুব নিশ্চিত হয়ে ভুল উত্তর দিয়েছে। কারণ এটি শুধু আন্দাজ করে এরপর কোন শব্দ আসতে পারে, নিজে থেকে তথ্য খুঁজে দেখে না। জরুরি উত্তর অন্য জায়গায় মিলিয়ে নিন।'] },
                { q: ['How would you build a chatbot that answers only from your company\'s documents?', 'শুধু কোম্পানির নিজের কাগজপত্র থেকে উত্তর দেয়, এমন chatbot কীভাবে বানাবেন?'],
                  a: ['Search the documents for the parts that match the question, give them to the model with the question, show the sources, and let it say "I don\'t know". This is called RAG.', 'কাগজপত্রের যে অংশ প্রশ্নের সঙ্গে মেলে, আগে তা খুঁজে বের করুন। সেগুলো প্রশ্নের সঙ্গে model-কে দিন। উত্তর কোথা থেকে এল তা দেখান, আর না জানলে তাকে "জানি না" বলতে দিন। একে বলে RAG।'] },
                { q: ['Your model is right on 99% of its training examples but only 70% of new ones. What happened?', 'আপনার model শেখার উদাহরণগুলোতে 99% ঠিক বলে, কিন্তু নতুন উদাহরণে মাত্র 70%। কী হয়েছে?'],
                  a: ['It learned the training examples too closely. This is overfitting. Try more varied data, a simpler model, and always measure on data it has not seen.', 'শেখার উদাহরণগুলো সে প্রায় মুখস্থ করে ফেলেছে। একে বলে overfitting। আরও নানা রকম data দিন, বা সহজ model নিন। আর সব সময় এমন data দিয়ে মাপুন, যা সে আগে দেখেনি।'] }]
        },
        {
            id: 'career', weeks: 2, title: ['Projects and interviews', 'প্রজেক্ট ও ইন্টারভিউ'],
            why: ['All ten interview stories include talk about the person: their background, projects or goals.', 'দশটি ইন্টারভিউয়ের অভিজ্ঞতার সবগুলোতেই মানুষটিকে নিয়ে কথা হয়েছে: আগে কী করেছেন, কী প্রজেক্ট করেছেন, বা কী হতে চান।'],
            outcomes: [
                ['Finish one project and explain your choices.', 'একটি প্রজেক্ট শেষ করতে, আর কেন এভাবে করেছেন তা বুঝিয়ে বলতে।'],
                ['Solve a problem while speaking your thinking.', 'কী ভাবছেন তা মুখে বলতে বলতে একটি সমস্যা সমাধান করতে।'],
                ['Answer personal questions honestly, in simple English.', 'নিজেকে নিয়ে প্রশ্নের সত্যি উত্তর সহজ ইংরেজিতে দিতে।']],
            lessons: ['career_portfolio', 'career_interviews', 'career_hr'],
            deeper: ['Practise with a real person: a friend, a senior student or a university club.', 'আসল কোনো মানুষের সঙ্গে অনুশীলন করুন: বন্ধু, সিনিয়র ছাত্র বা বিশ্ববিদ্যালয়ের কোনো ক্লাব।'],
            bd: { buet: ['CSE200 Technical Writing and Presentation', 'CSE450 Capstone Project'], du: ['CSE 4100 Internship', 'CSE 4110 and 4210 Project', 'HUM 4105 Professional Ethics and Environment'] },
            buetTopics: null,
            cs2023: 'Society, Ethics, and the Profession (SEP)',
            pick: ['Short pages for each kind of interview question.', 'ইন্টারভিউয়ের প্রতিটি ধরনের প্রশ্ন নিয়ে ছোট ছোট পেজ।'],
            courses: [
                { key: 'star', part: ['STAR answers, common questions, self introduction, questions to ask', 'STAR নিয়মে উত্তর, যেসব প্রশ্ন প্রায়ই আসে, নিজের পরিচয় দেওয়া, আর আপনি যা জিজ্ঞেস করতে পারেন'] },
                { key: 'odin', part: ['Getting Hired: 12 lessons and 2 projects', 'Getting Hired: ১২টি পাঠ ও ২টি প্রজেক্ট'] },
                { key: 'missing', part: ['Beyond the Code', 'Beyond the Code'] }],
            jobSkills: ['communication', 'teamwork', 'learning', 'documentation'], interviewsChecked: true,
            questions: [
                { q: ['Tell me about the hardest bug in your project.', 'আপনার প্রজেক্টের সবচেয়ে কঠিন bug-টি নিয়ে বলুন।'],
                  a: ['Say what the situation was, what you did, and what you learned. Use a real example and say which part was yours.', 'কী অবস্থা ছিল, আপনি কী করলেন আর কী শিখলেন, বলুন। সত্যি একটি উদাহরণ দিন, আর কোন অংশটি আপনার করা তা জানান।'] },
                { q: ['You do not know the answer to a technical question. What do you say?', 'কারিগরি একটি প্রশ্নের উত্তর আপনি জানেন না। কী বলবেন?'],
                  a: ['Say so honestly, share what you do know that is close, and explain how you would find out. Do not guess with confidence.', 'সোজা বলে দিন যে জানেন না। কাছাকাছি যা জানেন তা বলুন, আর কীভাবে উত্তরটি খুঁজে বের করবেন তা জানান। আন্দাজে বলে জানার ভান করবেন না।'] },
                { q: ['Why did you choose this technology for your project?', 'আপনার প্রজেক্টে এই প্রযুক্তি কেন বেছে নিলেন?'],
                  a: ['Compare it with one other option, name a benefit and a drawback for your case, and say what you would change now.', 'আরেকটির সঙ্গে মিলিয়ে দেখুন। আপনার প্রজেক্টে এর একটি সুবিধা আর একটি অসুবিধা বলুন। আর এখন হলে কী বদলাতেন, তা-ও বলুন।'] }]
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
