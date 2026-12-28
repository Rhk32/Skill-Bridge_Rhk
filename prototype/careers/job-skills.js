// Skills and tools that job adverts name, and the words we look for. Used by the live job feed (server),
// and the Industry page (browser), so both count skills in the same way.
// [id, English, Bangla, skill id in skill-registry.js or null, words]. A word that starts with = keeps its capital letters.
const JobSkills = (() => {
    const rows = [
        ['python', 'Python', 'Python', 'programming.python', ['python']],
        ['java', 'Java', 'Java', 'programming.java', ['java(?!\\s*script)', 'j2ee']],
        ['javascript', 'JavaScript', 'JavaScript', 'programming.javascript', ['javascript', 'ecmascript', 'es6\\+?', '=JS']],
        ['typescript', 'TypeScript', 'TypeScript', null, ['typescript']],
        ['cpp', 'C++', 'C++', 'programming.cpp', ['c\\+\\+']],
        ['c-embedded', 'C programming', 'C programming', null, ['embedded c', '=C(?=\\s*[,/]\\s*C\\+\\+)', '=C(?= programming| language)']],
        ['csharp', 'C# and .NET', 'C# ও .NET', null, ['c#', 'asp\\.net', '\\.net']],
        ['php', 'PHP', 'PHP', null, ['php']],
        ['laravel', 'Laravel', 'Laravel', null, ['laravel']],
        ['golang', 'Go', 'Go', null, ['golang', '=Go(?=\\s*[,/)])']],
        ['django', 'Django or Flask', 'Django বা Flask', null, ['django', 'flask', 'fastapi']],
        ['spring', 'Spring Boot', 'Spring Boot', 'backend.spring-boot', ['spring boot', 'spring framework', '=Spring']],
        ['nodejs', 'Node.js', 'Node.js', null, ['node\\.?js', 'nestjs', 'express\\.?js']],
        ['html-css', 'HTML and CSS', 'HTML ও CSS', 'web.html-css', ['html5?', 'css3?', 'scss', 'sass']],
        ['react', 'React', 'React', null, ['react(?!\\s*native)(?:\\.?js)?', 'redux']],
        ['nextjs', 'Next.js', 'Next.js', null, ['next\\.?js']],
        ['angular-vue', 'Angular or Vue', 'Angular বা Vue', null, ['angular', 'vue(?:\\.?js)?']],
        ['responsive', 'Responsive layout', 'মোবাইল ও কম্পিউটার, সব স্ক্রিনে মানানসই পেজ', null, ['responsive(?= (?:web|website|design|layout|ui|user|page|site|interface|front|email|html))', 'cross-browser', 'mobile-first']],
        ['graphql', 'GraphQL', 'GraphQL', null, ['graphql']],
        ['rest-api', 'REST APIs', 'REST API', 'backend.rest-api', ['rest(?:ful)?[\\s-]*(?:web\\s*)?apis?', 'rest/grpc', '=REST', 'restful']],
        ['sql', 'SQL', 'SQL', 'database.sql', ['sql', 'mysql', 'relational databases?', 'ms sql']],
        ['postgresql', 'PostgreSQL', 'PostgreSQL', 'database.postgresql', ['postgres(?:ql)?']],
        ['oracle', 'Oracle Database', 'Oracle Database', null, ['oracle (?:database|dba|rac|db)']],
        ['nosql', 'MongoDB or NoSQL', 'MongoDB বা NoSQL', null, ['mongo\\s?db', 'nosql', 'redis', 'dynamodb']],
        ['query-tuning', 'Query tuning and indexes', 'Query দ্রুত করা ও index', null, ['query (?:tuning|optimi[sz]ation)', 'performance tuning', 'indexing', 'execution plans?']],
        ['backup', 'Backup and recovery', 'ব্যাকআপ রাখা ও ফিরিয়ে আনা', null, ['(?:data|database|server|system) backups?', 'backups? (?:and|&|or) (?:restore|recovery|replication|disaster)', 'backup/restore', 'backups?(?=, (?:restore|recovery|replication))', 'disaster recovery', 'rman', 'point-in-time recovery']],
        ['replication', 'Replication and failover', 'Replication ও failover', null, ['replication', 'failover', 'high availability', 'data guard']],
        ['git', 'Git', 'Git', 'version-control.git', ['git(?:hub|lab)?', 'bitbucket', 'version control']],
        ['dsa', 'Data structures and algorithms', 'Data structure ও algorithm', 'dsa.structures', ['data structures?', 'algorithms?']],
        ['testing', 'Testing', 'Testing', 'testing.unit-testing', ['unit test(?:s|ing)?', 'software testing', 'automated test(?:s|ing)?', 'test cases?', 'integration tests?']],
        ['test-automation', 'Test automation tools', 'Test automation tool', null, ['selenium', 'cypress', 'playwright', 'appium', 'webdriver(?:io)?']],
        ['api-testing', 'API testing', 'API testing', null, ['postman', 'rest assured', 'api testing', 'newman']],
        ['load-testing', 'Load testing', 'Load testing', null, ['jmeter', '=k6', 'load testing', 'performance testing']],
        ['linux', 'Linux', 'Linux', 'systems.linux', ['linux', 'ubuntu', 'rhel', 'unix']],
        ['shell', 'Shell scripting', 'Shell script লেখা', null, ['bash', 'shell script(?:s|ing)?', 'powershell']],
        ['docker', 'Docker', 'Docker', 'infrastructure.docker', ['docker', 'containers?', 'containeri[sz]ation']],
        ['kubernetes', 'Kubernetes', 'Kubernetes', null, ['kubernetes', 'k8s', 'container orchestration']],
        ['cicd', 'CI/CD', 'CI/CD', 'infrastructure.ci', ['ci\\s*/\\s*cd', 'continuous integration', 'jenkins', 'gitlab ci', 'github actions', 'circleci']],
        ['iac', 'Infrastructure as code', 'Infrastructure as code', null, ['terraform', 'ansible', 'cloudformation', 'infrastructure as code']],
        ['cloud', 'AWS, Azure or Google Cloud', 'AWS, Azure বা Google Cloud', null, ['=AWS', 'azure', 'gcp', 'google cloud', 'cloud platforms?']],
        ['monitoring', 'Monitoring tools', 'Monitoring tool', null, ['prometheus', 'grafana', 'datadog', 'zabbix', 'nagios', 'prtg', 'librenms', '=ELK']],
        ['networking', 'Networking basics (TCP/IP, DNS)', 'নেটওয়ার্কের শুরুর বিষয় (TCP/IP, DNS)', 'networking.http', ['tcp\\s*/\\s*ip', '=DNS', 'network protocols?', 'networking (?:basics|concepts|protocols)']],
        ['routing', 'Routing and switching', 'Routing ও switching', null, ['=BGP', '=OSPF', 'network routing', 'routing (?:and|&) switching', 'routing/switching', '(?:static|dynamic) routing', 'routing protocols?', 'network switch(?:es|ing)', '=VLAN', 'routers?']],
        ['mikrotik-cisco', 'MikroTik or Cisco', 'MikroTik বা Cisco', null, ['mikrotik', 'cisco', 'ccna', 'ccnp', 'mtcna']],
        ['firewall', 'Firewalls and VPN', 'Firewall ও VPN', null, ['firewalls?', '=VPN', 'forti(?:net|gate)', 'juniper']],
        ['windows-server', 'Windows Server and Active Directory', 'Windows Server ও Active Directory', null, ['windows server', 'active directory']],
        ['siem', 'SIEM and log analysis', 'SIEM ও log দেখে বোঝা', null, ['siem', 'splunk', 'wazuh', 'sentinel', 'log analysis']],
        ['incident-response', 'Incident response', 'হামলা বা বিপদ হলে ব্যবস্থা নেওয়া', null, ['incident (?:response|handling|management)', 'digital forensics', 'threat hunting']],
        ['pentest', 'Penetration testing', 'Penetration testing', null, ['penetration test(?:ing|er)?', 'vapt', 'ethical hack(?:ing|er)', 'pentest(?:ing)?']],
        ['burp', 'Burp Suite or OWASP ZAP', 'Burp Suite বা OWASP ZAP', null, ['burp(?: suite)?', 'owasp zap']],
        ['owasp', 'Common web weaknesses (OWASP)', 'ওয়েবের সাধারণ দুর্বলতা (OWASP)', null, ['owasp(?! zap)', '=XSS', 'sqli', 'sql injection', '=CSRF', '=SSRF']],
        ['scanners', 'Nmap, Nessus or Metasploit', 'Nmap, Nessus বা Metasploit', null, ['nmap', 'nessus', 'metasploit']],
        ['security-certs', 'Security certificate (CEH, OSCP...)', 'Security certificate (CEH, OSCP...)', null, ['=CEH', '=OSCP', 'security\\+', '=CISSP', '=GCIH']],
        ['auth', 'Login and access control', 'লগইন ও কে কী দেখতে পারবে তা ঠিক করা', 'security.authentication', ['authentication', 'oauth', 'access control', '=JWT', '=IAM']],
        ['flutter', 'Flutter and Dart', 'Flutter ও Dart', null, ['flutter', '=Dart']],
        ['native-mobile', 'Native Android or iOS', 'Native Android বা iOS', null, ['kotlin', '=Swift(?:UI)?', 'jetpack compose', 'android sdk', 'objective-c']],
        ['react-native', 'React Native', 'React Native', null, ['react native']],
        ['state-management', 'State management', 'State management', null, ['state management', 'riverpod', '=Bloc', 'provider pattern']],
        ['firebase', 'Firebase', 'Firebase', null, ['firebase', 'crashlytics', '=FCM']],
        ['app-store', 'App store release', 'অ্যাপ স্টোরে প্রকাশ করা', null, ['app store', 'play store', 'app deployment']],
        ['unity', 'Unity', 'Unity', null, ['=Unity']],
        ['unreal', 'Unreal Engine', 'Unreal Engine', null, ['unreal']],
        ['game-performance', 'Game performance (Profiler)', 'গেম কত দ্রুত চলে দেখা (Profiler)', null, ['profiler', 'draw calls', 'batching', 'frame rate']],
        ['shaders', 'Shaders', 'Shader', null, ['shaders?']],
        ['solidity', 'Solidity and smart contracts', 'Solidity ও smart contract', null, ['solidity', 'smart contracts?']],
        ['contract-security', 'Smart contract security', 'Smart contract-এর নিরাপত্তা', null, ['reentrancy', 'smart contract (?:security|audit(?:s|ing)?)', 'gas optimi[sz]ation']],
        ['excel', 'Excel or Google Sheets', 'Excel বা Google Sheets', null, ['excel', 'google sheets', 'spreadsheets?']],
        ['bi', 'Power BI or Tableau', 'Power BI বা Tableau', null, ['power\\s?bi', 'tableau', 'looker', 'metabase']],
        ['statistics', 'Statistics', 'Statistics', 'math.statistics', ['statistics', 'statistical', 'a/b test(?:s|ing)?', 'hypothesis test(?:s|ing)?']],
        ['data-cleaning', 'Data cleaning and quality', 'ডেটা পরিষ্কার করা ও মান ঠিক রাখা', null, ['data (?:cleaning|quality|validation)', 'pandas']],
        ['etl', 'ETL and data pipelines', 'ETL ও data pipeline', 'infrastructure.pipelines', ['etl', 'elt', 'data pipelines?', '=dbt', '=DBT']],
        ['airflow', 'Airflow or another scheduler', 'Airflow বা অন্য scheduler', null, ['airflow', 'prefect', 'dagster']],
        ['warehouse', 'Data warehouse', 'Data warehouse', null, ['bigquery', 'snowflake', 'redshift', 'data warehous(?:e|es|ing)']],
        ['data-modeling', 'Data modelling', 'Data modelling', null, ['data model(?:l)?ing', 'database design', 'schema design', 'normali[sz]ation']],
        ['streaming', 'Kafka or streaming data', 'Kafka বা streaming data', null, ['kafka', 'pub/sub', 'spark streaming']],
        ['ml', 'Machine learning basics', 'Machine learning-এর শুরুর বিষয়', null, ['machine learning', 'scikit-learn', '=ML', 'ai/ml']],
        ['deep-learning', 'PyTorch or TensorFlow', 'PyTorch বা TensorFlow', null, ['pytorch', 'tensorflow', 'keras', 'deep learning', 'hugging face']],
        ['mlops', 'Running models live (MLOps)', 'মডেল চালু রাখা (MLOps)', null, ['mlops', 'mlflow', 'model (?:deployment|monitoring)']],
        ['model-eval', 'Testing models', 'মডেল পরীক্ষা করা', 'data.evaluation', ['model evaluation', 'evaluation metrics?', '=evals']],
        ['llm', 'Large language models', 'Large language model', null, ['llms?', 'large language models?', 'generative ai', 'gen\\s?ai', 'openai', 'anthropic']],
        ['rag', 'RAG and vector databases', 'RAG ও vector database', null, ['=RAG', 'retrieval[- ]augmented', 'vector (?:db|databases?)', 'pinecone', 'faiss', 'embeddings']],
        ['prompting', 'Prompt writing', 'Prompt লেখা', null, ['prompt (?:engineering|writing|design)', 'prompting']],
        ['ai-agents', 'AI agents', 'AI agent', null, ['ai agents?', 'agentic', 'langchain', 'langgraph', 'llamaindex', 'tool calling']],
        ['ai-tools', 'Using AI tools at work', 'কাজে AI টুল ব্যবহার করা', null, ['ai tools?', 'chatgpt', 'ai[- ]assisted', 'copilot', 'claude code', 'midjourney']],
        ['automation-tools', 'n8n, Make or Zapier', 'n8n, Make বা Zapier', null, ['n8n', 'zapier', 'make\\.com', '=Make(?=\\s*[,/)])']],
        ['webhooks', 'Webhooks and JSON', 'Webhook ও JSON', null, ['webhooks?', 'json']],
        ['microcontrollers', 'Microcontrollers (STM32, ESP32)', 'Microcontroller (STM32, ESP32)', null, ['microcontrollers?', 'stm32', 'esp32', 'esp8266', 'arduino', '=AVR', 'firmware']],
        ['protocols', 'Device links (I2C, SPI, UART)', 'ডিভাইস জোড়া দেওয়া (I2C, SPI, UART)', null, ['=I2C', '=SPI', '=UART', '=CAN(?= bus|open|[,/])', 'modbus', 'rs-?485']],
        ['pcb', 'PCB and circuit design', 'PCB ও সার্কিট ডিজাইন', null, ['=PCB', 'altium', 'kicad', 'circuit design']],
        ['rtos', 'Real-time systems (RTOS)', 'Real-time system (RTOS)', null, ['rtos', 'freertos', 'real-time systems?']],
        ['mqtt', 'MQTT and IoT links', 'MQTT ও IoT ডিভাইসের সংযোগ', null, ['mqtt', 'lora', 'opc-?ua', 'iot']],
        ['figma', 'Figma', 'Figma', null, ['figma', 'adobe xd']],
        ['wireframes', 'Wireframes and prototypes', 'Wireframe ও prototype', null, ['wirefram(?:e|es|ing)', 'prototyp(?:e|es|ing)', 'mockups?', 'user flows?']],
        ['ux-research', 'User research and usability tests', 'ব্যবহারকারীর সঙ্গে কথা বলা ও ব্যবহার করিয়ে দেখা', null, ['ux research', 'user research', 'usability test(?:s|ing)?', 'user interviews?', 'user[- ]centered']],
        ['design-system', 'Design systems', 'Design system', null, ['design systems?', 'reusable components?', 'component library']],
        ['photoshop-illustrator', 'Photoshop and Illustrator', 'Photoshop ও Illustrator', null, ['photoshop', 'illustrator', 'indesign', 'adobe creative']],
        ['typography', 'Typography, colour and layout', 'লেখার ধরন, রং ও সাজানো', null, ['typography', 'colou?r theory', 'visual hierarchy']],
        ['canva', 'Canva', 'Canva', null, ['canva']],
        ['premiere', 'Video editing (Premiere Pro, DaVinci)', 'Video editing (Premiere Pro, DaVinci)', null, ['premiere(?: pro)?', 'davinci(?: resolve)?', 'final cut', 'capcut', 'video editing']],
        ['after-effects', 'Motion graphics (After Effects)', 'Motion graphics (After Effects)', null, ['after effects', 'motion graphics', 'motion design']],
        ['colour-audio', 'Colour grading and sound', 'ভিডিওর রং ঠিক করা ও শব্দ', null, ['colou?r grading', 'sound (?:design|effects)', 'audio editing']],
        ['three-d', '3D tools (Blender, Cinema 4D)', '3D tool (Blender, Cinema 4D)', null, ['blender', 'cinema\\s?4d', '3d (?:design|animation|modeling)']],
        ['storytelling', 'Storytelling', 'গল্প বলা', null, ['storytelling']],
        ['portfolio', 'A portfolio of real work', 'আসল কাজের পোর্টফোলিও', null, ['portfolio', 'showreel']],
        ['seo', 'SEO', 'SEO', null, ['=SEO', 'search engine optimi[sz]ation', 'ahrefs', 'semrush', 'search console']],
        ['analytics', 'Google Analytics', 'Google Analytics', null, ['google analytics', '=GA4']],
        ['paid-ads', 'Paid ads (Meta, Google)', 'Paid ads (Meta, Google)', null, ['google ads', 'meta ads', 'meta marketing', 'facebook ads', '=PPC', 'paid (?:social|media)', 'facebook business manager']],
        ['social-media', 'Social media marketing', 'Social media marketing', null, ['social media']],
        ['content', 'Content writing', 'কনটেন্ট লেখা', null, ['content (?:writing|creation|marketing)', 'copywriting']],
        ['wordpress', 'WordPress or Webflow', 'WordPress বা Webflow', null, ['wordpress', 'webflow']],
        ['crm', 'CRM or ERP software', 'CRM বা ERP সফটওয়্যার', null, ['=CRM', '=ERP', 'hubspot', 'salesforce']],
        ['requirements', 'Gathering requirements', 'কী চাই তা জেনে লিখে রাখা (requirements)', null, ['requirements? (?:gathering|analysis)', 'gather(?:ing)? requirements?', 'user stor(?:y|ies)']],
        ['process-modeling', 'Process and workflow mapping', 'কাজের ধাপগুলো ছবি এঁকে বোঝানো', null, ['process model(?:l)?ing', 'workflow analysis', '=BPMN']],
        ['agile', 'Agile or Scrum', 'Agile বা Scrum', null, ['agile', 'scrum', 'product backlogs?']],
        ['jira', 'Jira or ClickUp', 'Jira বা ClickUp', null, ['jira', 'clickup', 'trello', 'asana']],
        ['stakeholders', 'Working with stakeholders', 'কাজের সঙ্গে জড়িত সবাইকে নিয়ে চলা', null, ['stakeholders?', 'cross-functional']],
        ['communication', 'Clear communication', 'পরিষ্কার করে কথা বলা ও লেখা', null, ['communication skills?', 'written and (?:spoken|verbal)', 'verbal and written', 'communicate clearly']],
        ['english', 'Good English', 'ভালো ইংরেজি', null, ['fluen(?:t|cy) in english', 'english (?:fluency|proficiency|communication)', 'fluent english', 'written english', 'spoken english']],
        ['problem-solving', 'Problem solving', 'সমস্যা সমাধান', null, ['problem[- ]solv(?:ing|er)']],
        ['degree', 'A degree in the field', 'এই বিষয়ে ডিগ্রি', null, ["bachelor(?:'|’)?s?", 'b\\.?sc', 'degree in']]
    ];
    // These cannot be shown inside SkillBridge, so they never count for or against a learner's proof.
    const untested = new Set(['communication', 'english', 'degree', 'problem-solving', 'portfolio', 'stakeholders']);
    const skills = rows.map(([id, en, bn, registry, words]) => ({ id, name: [en, bn], registry, words, untested: untested.has(id) }));
    const byId = new Map(skills.map(s => [s.id, s]));
    const patterns = skills.map(s => ({ id: s.id, tests: s.words.map(w => {
        const exact = w[0] === '=', body = exact ? w.slice(1) : w;
        return new RegExp('(?<![A-Za-z0-9])(?:' + body + ')(?![A-Za-z0-9])', exact ? '' : 'i');
    }) }));
    function detect(text) {
        const value = String(text || '').slice(0, 60000);
        return patterns.filter(p => p.tests.some(r => r.test(value))).map(p => p.id);
    }
    // The first word in the text that made us count a skill, so a learner can check us.
    function quote(id, text) {
        const p = patterns.find(x => x.id === id);
        for (const r of p?.tests || []) { const m = r.exec(String(text || '')); if (m) return m[0]; }
        return null;
    }
    const fromRegistry = id => skills.find(s => s.registry === id) || null;
    // What kind of skill it is. The page gives each kind its own colour.
    const KINDS = {
        language: ['Programming languages', 'প্রোগ্রামিং ভাষা', 'python java javascript typescript cpp c-embedded csharp php golang html-css sql solidity shell'],
        ai: ['Data and AI', 'ডেটা আর AI', 'postgresql oracle nosql query-tuning excel bi statistics data-cleaning etl airflow warehouse data-modeling streaming ml deep-learning mlops model-eval llm rag prompting ai-agents ai-tools analytics'],
        systems: ['Systems and security', 'সিস্টেম আর নিরাপত্তা', 'backup replication linux docker kubernetes cicd iac cloud monitoring networking routing mikrotik-cisco firewall windows-server siem incident-response pentest burp owasp scanners security-certs auth contract-security microcontrollers protocols pcb rtos mqtt'],
        design: ['Design and media', 'ডিজাইন আর মিডিয়া', 'figma wireframes ux-research design-system photoshop-illustrator typography canva premiere after-effects colour-audio three-d shaders portfolio'],
        people: ['Business and people', 'ব্যবসা আর মানুষের সঙ্গে কাজ', 'storytelling seo paid-ads social-media content crm requirements process-modeling agile jira stakeholders communication english problem-solving degree'],
        tool: ['Tools and methods', 'টুল আর কাজের পদ্ধতি', '']
    };
    const kindOf = id => Object.keys(KINDS).find(k => KINDS[k][2].split(' ').includes(id)) || 'tool';
    // Where to learn a skill that has no lesson of its own: the module that teaches it best...
    const MODULE = {
        python: 'data-science/clean', javascript: 'frontend/javascript', 'c-embedded': 'embedded/firmware', react: 'frontend/react', nextjs: 'fullstack/connect', responsive: 'frontend/css', postgresql: 'database/design', nosql: 'database/beyond-one-server',
        'query-tuning': 'database/performance', backup: 'database/backup', replication: 'database/beyond-one-server', 'test-automation': 'qa/ui-automation', 'api-testing': 'qa/api-testing', 'load-testing': 'qa/speed-and-attack', shell: 'networking/linux-server',
        kubernetes: 'cloud/kubernetes', iac: 'cloud/iac', cloud: 'cloud/cloud-basics', monitoring: 'cloud/reliability', routing: 'networking/switching-routing', firewall: 'networking/firewalls', siem: 'soc-forensics/siem', 'incident-response': 'soc-forensics/response',
        pentest: 'cybersecurity/engagement', burp: 'web-pentesting/recon', owasp: 'web-pentesting/access-control', scanners: 'cybersecurity/scanning', flutter: 'mobile/choose-path', 'native-mobile': 'mobile/choose-path', 'react-native': 'mobile/choose-path',
        'state-management': 'mobile/lifecycle', 'app-store': 'mobile/test-release', unity: 'game/first-game', unreal: 'game/first-game', 'game-performance': 'game/vr-and-release', solidity: 'blockchain/solidity', 'contract-security': 'blockchain/security',
        excel: 'data-science/clean', bi: 'data-science/visualise', statistics: 'data-science/statistics', 'data-cleaning': 'data-science/clean', etl: 'data-engineering/loading', airflow: 'data-engineering/orchestration', warehouse: 'data-engineering/warehouse',
        'data-modeling': 'database/design', streaming: 'data-engineering/streaming', ml: 'ai-ml/linear-models', 'deep-learning': 'ai-ml/neural-networks', mlops: 'ai-ml/ship-and-care', 'model-eval': 'ai-ml/metrics', llm: 'llm-engineering/how-llms-work', rag: 'llm-engineering/rag',
        prompting: 'llm-engineering/prompting', 'ai-agents': 'llm-engineering/tools-and-agents', 'ai-tools': 'llm-engineering/prompting', 'automation-tools': 'ai-automation/build-workflows', webhooks: 'ai-automation/webhooks', microcontrollers: 'embedded/circuits',
        protocols: 'embedded/buses-rtos', rtos: 'embedded/buses-rtos', mqtt: 'embedded/iot', figma: 'ui-ux/interface', wireframes: 'ui-ux/interface', 'ux-research': 'ui-ux/research', 'design-system': 'ui-ux/systems', 'photoshop-illustrator': 'graphic-design/tools',
        typography: 'graphic-design/type', canva: 'graphic-design/tools', premiere: 'video-editing/cutting', 'after-effects': 'video-editing/motion', 'colour-audio': 'video-editing/colour', storytelling: 'video-editing/story', seo: 'digital-marketing/search-words',
        analytics: 'digital-marketing/measure', 'paid-ads': 'digital-marketing/paid-ads', 'social-media': 'digital-marketing/content-social-email', content: 'digital-marketing/audience-and-message', crm: 'digital-marketing/growth-plan',
        requirements: 'product/requirements', 'process-modeling': 'ai-automation/find-the-work', agile: 'product/agile', jira: 'product/agile'
    };
    // ...or, where SkillBridge has no lesson yet, the free guide by the makers.
    const GUIDE = {
        typescript: 'https://www.typescriptlang.org/docs/', csharp: 'https://learn.microsoft.com/dotnet/csharp/', php: 'https://www.php.net/manual/en/tutorial.php', laravel: 'https://laravel.com/docs', golang: 'https://go.dev/tour/', django: 'https://docs.djangoproject.com/en/stable/intro/',
        spring: 'https://spring.io/quickstart', nodejs: 'https://nodejs.org/en/learn', 'angular-vue': 'https://vuejs.org/guide/introduction.html', graphql: 'https://graphql.org/learn/', oracle: 'https://docs.oracle.com/en/database/', firebase: 'https://firebase.google.com/docs',
        'windows-server': 'https://learn.microsoft.com/windows-server/', 'mikrotik-cisco': 'https://manual.mikrotik.com/', 'security-certs': 'https://www.comptia.org/en-us/certifications/security/', shaders: 'https://thebookofshaders.com/', pcb: 'https://docs.kicad.org/',
        'three-d': 'https://docs.blender.org/manual/en/latest/', wordpress: 'https://learn.wordpress.org/'
    };
    return { skills, byId, detect, quote, fromRegistry, KINDS, kindOf, MODULE, GUIDE };
})();
if (typeof module !== 'undefined') module.exports = JobSkills;
