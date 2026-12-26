// Sector: cloud and DevOps. The clouds, clusters and prices here are made up; no account is needed and nothing costs money.
{
    const sed = (a, ctx) => {
        if (a[0] !== '-i' || a.length < 3) return "This lab supports: sed -i 's/old/new/' FILE";
        const text = ctx.read(a[2]), sub = a[1].match(/^s([/|#])(.*?)\1(.*?)\1g?$/);
        if (text === null) return `sed: ${a[2]}: No such file or directory`;
        if (!sub) return 'sed: check the quotes and the three / marks';
        ctx.write(a[2], text.split(sub[2]).join(sub[3])); return '';
    };
    // Visitors (requests per second) in each hour of one made-up day.
    const DEMAND = [60, 50, 40, 40, 50, 80, 140, 240, 320, 360, 380, 400, 420, 400, 380, 380, 420, 500, 640, 820, 900, 760, 420, 160];
    const SIZE = { small: [100, 1], medium: [200, 2], large: [400, 4] };
    const day = v => {
        const [cap, price] = SIZE[v.size], min = v.min, max = Math.max(v.min, v.max);
        const hours = DEMAND.map((d, h) => { const n = Math.min(max, Math.max(min, Math.ceil(DEMAND[(h + 23) % 24] / (cap * v.target / 100)))); return { d, n, cap: n * cap, lost: Math.max(0, d - n * cap), risk: Math.max(0, d - (n - 1) * cap) }; });
        return { hours, cost: hours.reduce((s, x) => s + x.n * price, 0), lost: hours.filter(x => x.lost).length, risk: hours.filter(x => x.risk).length };
    };
    const image = v => {
        const deps = v.order === 'deps', multi = v.stages === 'multi', slim = v.base === 'slim';
        return { size: (slim ? 180 : 1050) + (multi ? 60 : 420) + 5, install: deps ? 0 : 90, build: 20, time: (deps ? 0 : 90) + 21, secret: !v.ignore };
    };
    // One bad release: a share of users is hurt until it is noticed and undone.
    const DETECT = { call: 45, check: 15, alert: 5 }, UNDO = { hand: 40, redeploy: 15, switch: 2 };
    const release = v => {
        const share = v.canary / 100, d = DETECT[v.detect], u = UNDO[v.undo], bad = Math.round(v.count / 10), early = d <= v.bake || share === 1;
        const each = share === 1 ? d + u : early ? share * (d + u) : share * v.bake + (d - v.bake + u);
        const budget = 43200 * (100 - Number(v.slo)) / 100;
        return { share, d, u, bad, each, spent: bad * each, budget, early };
    };
    // A very small copy of an infrastructure-as-code tool.
    const blocks = text => { const out = {}; for (const m of text.matchAll(/resource\s+"([^"]+)"\s+"([^"]+)"\s*\{([^}]*)\}/g)) out[m[1] + '.' + m[2]] = Object.fromEntries([...m[3].matchAll(/(\w+)\s*=\s*"([^"]*)"/g)].map(x => [x[1], x[2]])); return out; };
    const diff = ctx => {
        const want = blocks(ctx.read('main.tf') || ''), have = ctx.state.real, lines = [], n = { add: 0, change: 0, destroy: 0 };
        for (const [k, w] of Object.entries(want)) {
            const h = have[k]; if (!h) { n.add++; lines.push(`  + ${k} will be created`, ...Object.entries(w).map(([a, b]) => `      + ${a} = "${b}"`)); continue; }
            const ch = Object.keys({ ...w, ...h }).filter(a => w[a] !== h[a]); if (!ch.length) continue;
            const replace = ch.includes('name'); if (replace) { n.add++; n.destroy++; } else n.change++;
            lines.push(`  ${replace ? '-/+' : '~'} ${k} ${replace ? 'must be REPLACED: the old one is destroyed with its data' : 'will be updated in place'}`, ...ch.map(a => `      ~ ${a} = "${h[a]}" -> "${w[a]}"${a === 'name' ? '  # forces replacement' : ''}`));
        }
        for (const k of Object.keys(have)) if (!want[k]) { n.destroy++; lines.push(`  - ${k} will be DESTROYED`); }
        return { want, n, none: !lines.length, text: lines.length ? lines.join('\n') + `\n\nPlan: ${n.add} to add, ${n.change} to change, ${n.destroy} to destroy.` : 'No changes. The real cloud matches your files.' };
    };

    SkillSectors.add({
        id: 'cloud', checkedOn: '2026-12-23',
        intro: ['Take a program from a laptop to thousands of users: rent machines, pack the program, release it safely many times a week, and know at once when something breaks.', 'একটি program-কে laptop থেকে হাজারো ব্যবহারকারীর কাছে নিয়ে যান: machine ভাড়া নিন, program প্যাক করুন, সপ্তাহে বহুবার নিরাপদে release করুন, আর কিছু ভাঙলে সঙ্গে সঙ্গে জানুন।'],
        jobs: ['Junior DevOps engineer, cloud support associate, cloud engineer trainee, site reliability engineer (usually after some experience).', 'জুনিয়র DevOps engineer, cloud support associate, cloud engineer trainee, site reliability engineer (সাধারণত কিছু অভিজ্ঞতার পর)।'],
        start: ['The Linux command line, Git, and basic networking. The Networking sector prepares you well. One small program of your own is useful to practise with.', 'Linux command line, Git ও network-এর ভিত্তি। Networking সেক্টর ভালো প্রস্তুতি দেয়। চর্চার জন্য নিজের বানানো ছোট একটি program থাকলে সুবিধা।'],
        rules: [
            ['Real cloud accounts can charge real money. Set a budget alarm on the first day, and delete everything after each exercise.', 'আসল cloud account-এ আসল টাকা কাটতে পারে। প্রথম দিনই budget alarm দিন, আর প্রতিটি অনুশীলনের পর সব মুছে ফেলুন।'],
            ['Never put a password or access key in code, an image or a public repository. If it happens, cancel the key at once; deleting the file is not enough.', 'Password বা access key কখনো code, image বা public repository-তে রাখবেন না। ভুলে গেলে সঙ্গে সঙ্গে key-টি বাতিল করুন, শুধু file মুছলে হবে না।']
        ],
        university: { buet: ['CSE477 Cloud Computing', 'CSE313 Operating System', 'CSE321 Computer Networks', 'CSE423 Fault Tolerant Systems'], du: ['CSE 4223 Cloud Computing', 'CSE 4201 Parallel and Distributed Systems', 'CSE 3109 Operating System', 'CSE 3201 Computer Network'] },
        resources: {
            road: { name: 'DevOps Beginner roadmap', by: 'roadmap.sh', kind: 'docs', access: 'free', url: 'https://roadmap.sh/devops-beginner' },
            azure: { name: 'Azure Fundamentals: Describe cloud concepts', by: 'Microsoft Learn', kind: 'course', access: 'free', url: 'https://learn.microsoft.com/en-us/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/' },
            awsfree: { name: 'AWS Free Tier', by: 'Amazon Web Services', kind: 'tool', access: 'mixed', url: 'https://aws.amazon.com/free/', note: ['Credits and a free plan for new accounts, for a limited time. Read what happens at the end before you sign up', 'নতুন account-এর জন্য সীমিত সময়ের credit ও free plan। শেষে কী হয় তা পড়ে তবেই account খুলুন'] },
            awscert: { name: 'Certified Cloud Practitioner', by: 'Amazon Web Services', kind: 'cert', access: 'paid', url: 'https://aws.amazon.com/certification/certified-cloud-practitioner/', note: ['A paid first certificate. The exam guide on the site is open to all', 'প্রথম ধাপের paid certificate। সাইটের exam guide সবার জন্য খোলা'] },
            gcp: { name: 'Google Cloud training and labs', by: 'Google Cloud', kind: 'lab', access: 'mixed', url: 'https://cloud.google.com/training/free-labs/', note: ['Some labs cost nothing, others need credits. Check the label before you begin', 'কিছু ল্যাব বিনামূল্যে, কিছুতে credit লাগে। শুরুর আগে লেখা দেখে নিন'] },
            thmcloud: { name: 'Room: Cloud Security Pitfalls', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/cloudsecuritypitfalls' },
            flaws: { name: 'flAWS challenge', by: 'Scott Piper', kind: 'lab', access: 'free', url: 'http://flaws.cloud/', note: ['Find common AWS mistakes, level by level', 'AWS-এর প্রচলিত ভুলগুলো এক এক level-এ খুঁজুন'] },
            dockstart: { name: 'Lab: Getting Started with Docker', by: 'Docker', kind: 'lab', access: 'free', url: 'https://docs.docker.com/guides/lab-container-getting-started/', note: ['Runs in Docker on your own computer', 'নিজের কম্পিউটারের Docker-এ চলে'] },
            dockbuild: { name: 'Lab: Building Container Images', by: 'Docker', kind: 'lab', access: 'free', url: 'https://docs.docker.com/guides/lab-building-images/', note: ['Runs in Docker on your own computer', 'নিজের কম্পিউটারের Docker-এ চলে'] },
            kode: { name: 'Free courses', by: 'KodeKloud', kind: 'course', access: 'mixed', url: 'https://kodekloud.com/free-courses', note: ['Only the courses on this page are free. The full library is paid', 'শুধু এই পেজের কোর্সগুলো ফ্রি। পুরো library paid'] },
            ghskills: { name: 'GitHub Skills', by: 'GitHub', kind: 'lab', access: 'account', url: 'https://skills.github.com/', note: ['Lessons run inside your own repository. Start with “Hello GitHub Actions”', 'Lesson আপনার নিজের repository-তেই চলে। “Hello GitHub Actions” দিয়ে শুরু করুন'] },
            thmdso: { name: 'Room: Introduction to DevSecOps', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/introductiontodevsecops' },
            tfdocker: { name: 'Get started: Terraform with Docker', by: 'HashiCorp', kind: 'course', access: 'free', url: 'https://developer.hashicorp.com/terraform/tutorials/docker-get-started', note: ['Uses Docker on your computer, so no cloud bill', 'নিজের কম্পিউটারের Docker ব্যবহার করে, তাই cloud-এর bill নেই'] },
            thmiac: { name: 'Room: Intro to IaC', by: 'TryHackMe', kind: 'lab', access: 'account', url: 'https://tryhackme.com/room/introtoiac' },
            kbasics: { name: 'Learn Kubernetes Basics', by: 'Kubernetes', kind: 'course', access: 'free', url: 'https://kubernetes.io/docs/tutorials/kubernetes-basics/' },
            kplay: { name: 'Kubernetes playgrounds', by: 'SadServers', kind: 'lab', access: 'mixed', url: 'https://sadservers.com/kubernetes/playgrounds', note: ['The page says which ones need a Pro account', 'কোনগুলোতে Pro account লাগে তা পেজে লেখা থাকে'] },
            cka: { name: 'Certified Kubernetes Administrator (CKA)', by: 'CNCF and Linux Foundation', kind: 'cert', access: 'paid', url: 'https://www.cncf.io/training/certification/cka/', note: ['Paid, hands-on exam. For later, after real practice', 'Paid, হাতে-কলমে পরীক্ষা। আসল চর্চার পরে'] },
            sre: { name: 'Site Reliability Engineering: Embracing Risk', by: 'Google', kind: 'book', access: 'free', url: 'https://sre.google/sre-book/embracing-risk/' },
            slo: { name: 'SRE Workbook: Implementing SLOs', by: 'Google', kind: 'book', access: 'free', url: 'https://sre.google/workbook/implementing-slos/' },
            grafana: { name: 'Grafana fundamentals tutorial', by: 'Grafana Labs', kind: 'course', access: 'free', url: 'https://grafana.com/tutorials/grafana-fundamentals/' },
            projects: { name: 'DevOps project ideas', by: 'roadmap.sh', kind: 'docs', access: 'free', url: 'https://roadmap.sh/devops/projects' }
        },
        modules: [
            { id: 'cloud-basics', level: 1, title: ['Cloud basics, scaling and cost', 'Cloud-এর ভিত্তি, scaling ও খরচ'],
                why: ['The cloud gives you any number of machines in a minute, and a bill for each one. Good engineers balance the two.', 'Cloud এক মিনিটে যত খুশি machine দেয়, আর প্রতিটির bill-ও দেয়। ভালো engineer দুটির ভারসাম্য রাখেন।'],
                plan: [
                { days: 3, text: ['Refresh Linux and Git: 60 commands, permissions, SSH, a shell script that installs and starts a web server on a virtual machine.', 'Linux ও Git ঝালিয়ে নিন: ৬০টি command, permission, SSH, আর virtual machine-এ web server বসিয়ে চালু করার shell script।'] },
                { days: 3, text: ['Take the free beginner course of one provider. For ten services write what each replaces on your own computer.', 'একটি provider-এর বিনামূল্যের শুরুর কোর্স করুন। দশটি service-এর প্রতিটি আপনার নিজের computer-এর কোন জিনিসের বদলে আসে লিখুন।'] },
                { days: 2, text: ['Do the lab. Then use a price calculator for a small shop: one server, a database, storage and traffic. Set a budget alarm before you create anything.', 'ল্যাবটি করুন। তারপর price calculator দিয়ে ছোট দোকানের হিসাব করুন: server, database, storage, traffic। কিছু বানানোর আগে budget alarm দিন।'] }],
            build: ['A page on your own Linux virtual machine, started by a script you can run twice without harm, with a monthly cost estimate for the same in the cloud.', 'নিজের Linux virtual machine-এ একটি পেজ, এমন script দিয়ে চালু যা দুবার চালালেও ক্ষতি নেই, সঙ্গে cloud-এ একই জিনিসের মাসিক খরচের হিসাব।'],
            done: [
                ['Explain who protects what: you or the provider', 'কোনটি আপনি আর কোনটি provider রক্ষা করে বলতে পারেন'],
                ['Find the three biggest lines of a cloud bill', 'Cloud bill-এর সবচেয়ে বড় তিনটি খরচ খুঁজে পান'],
                ['Delete everything you created', 'যা বানিয়েছেন সব মুছতে পারেন']],
            concepts: [
                    { name: ['IaaS, PaaS, SaaS', 'IaaS, PaaS, SaaS'], text: ['Rent a machine, rent a place to run your code, or rent the finished program. Each step gives you less work and less control.', 'Machine ভাড়া, code চালানোর জায়গা ভাড়া, অথবা তৈরি program ভাড়া। প্রতি ধাপে কাজ কমে, নিয়ন্ত্রণও কমে।'] },
                    { name: ['Region and zone', 'Region ও zone'], text: ['A region is a part of the world, a zone is a separate data centre in it. Two zones survive a fire in one.', 'Region হলো পৃথিবীর একটি এলাকা, zone তার ভেতরের আলাদা data centre। দুটি zone থাকলে একটিতে আগুন লাগলেও চলে।'] },
                    { name: ['Shared responsibility', 'ভাগ করা দায়িত্ব'], text: ['The provider protects buildings and hardware. You protect your data, accounts and settings.', 'Provider দেখে ভবন ও hardware। আপনি দেখবেন নিজের data, account ও setting।'] },
                    { name: ['Autoscaling', 'Autoscaling'], text: ['Machines are added when load rises and removed when it falls. New ones need time to start, so leave some headroom.', 'চাপ বাড়লে machine যোগ হয়, কমলে সরে যায়। নতুনগুলো চালু হতে সময় লাগে, তাই কিছু বাড়তি জায়গা রাখুন।'] }],
                labs: ['scale-cost'],
                practice: [{ key: 'azure', do: ['Learn the ideas shared by every cloud.', 'সব cloud-এ একই যে ধারণাগুলো, সেগুলো শিখুন।'] }, { key: 'road', do: ['See the whole path before you walk it.', 'পথে নামার আগে পুরো পথটি দেখুন।'] }, { key: 'awsfree', do: ['Open an account only when you can set a budget alarm.', 'Budget alarm দিতে পারলে তবেই account খুলুন।'] }, { key: 'gcp', do: ['Try one no-cost lab in a temporary account.', 'অস্থায়ী account-এ বিনামূল্যের একটি ল্যাব করুন।'] }, { key: 'awscert', do: ['Read the open exam guide as a list of topics.', 'খোলা exam guide-টি বিষয়ের তালিকা হিসেবে পড়ুন।'] }] },
            { id: 'identity-storage', level: 1, title: ['Identity, storage and safe settings', 'Identity, storage ও নিরাপদ setting'],
                why: ['Many cloud leaks need no hacker. One wide-open setting is enough.', 'Cloud-এর অনেক তথ্য ফাঁসে hacker-ও লাগে না। বেশি খোলা একটি setting-ই যথেষ্ট।'],
                plan: [
                { days: 2, text: ['Write ten access rules on paper, then as policy files. Test each with one allowed and one refused action.', 'কাগজে দশটি access rule লিখুন, তারপর policy file-এ। প্রতিটিতে একটি অনুমোদিত ও একটি নিষিদ্ধ কাজ test করুন।'] },
                { days: 3, text: ['Do the lab, then the flaws.cloud challenge, which was made for practice. For each level write the fix.', 'ল্যাবটি করুন, তারপর অনুশীলনের জন্য বানানো flaws.cloud। প্রতিটি level-এর সমাধান লিখুন।'] },
                { days: 2, text: ['Compare object, block and file storage. Turn on versions, a lifecycle rule and encryption for one bucket.', 'Object, block ও file storage তুলনা করুন। একটি bucket-এ version, lifecycle rule ও encryption চালু করুন।'] }],
            build: ['A checklist for a safe bucket and account, used on your own setup with screenshots of each check.', 'নিরাপদ bucket ও account-এর checklist, নিজের setup-এ প্রতিটি যাচাইয়ের screenshot-সহ।'],
            done: [
                ['Read a policy and say who can do what', 'Policy পড়ে কে কী করতে পারে বলতে পারেন'],
                ['Replace a stored key with a role', 'রেখে দেওয়া key-এর বদলে role ব্যবহার করতে পারেন'],
                ['Find a public bucket in your own account', 'নিজের account-এ public bucket খুঁজে পান']],
            concepts: [
                    { name: ['Principal, action, resource', 'Principal, action, resource'], text: ['Every policy answers: who, may do what, to which thing. If you cannot say all three, it is too broad.', 'প্রতিটি policy বলে: কে, কী করতে পারবে, কোন জিনিসে। তিনটিই বলতে না পারলে policy বেশি খোলা।'] },
                    { name: ['Least privilege', 'Least privilege'], text: ['Begin with nothing and add only what the program really uses.', 'শূন্য থেকে শুরু করুন, program-এর সত্যিই যা লাগে শুধু তা যোগ করুন।'] },
                    { name: ['Roles instead of keys', 'Key-র বদলে role'], text: ['A role gives a machine short-lived access. There is no key to lose.', 'Role একটি machine-কে অল্প সময়ের অনুমতি দেয়। হারানোর মতো কোনো key থাকে না।'] },
                    { name: ['Three kinds of storage', 'তিন ধরনের storage'], text: ['Object storage for files, block storage as a disk, and databases for records. Choose by how the data is read.', 'File-এর জন্য object storage, disk হিসেবে block storage, আর record-এর জন্য database। Data কীভাবে পড়া হবে তা দেখে বাছুন।'] }],
                labs: ['leaky-bucket'],
                practice: [{ key: 'flaws', do: ['Do level 1 and 2 after this lab, they use the same mistake.', 'এই ল্যাবের পর level 1 ও 2 করুন, একই ভুল নিয়ে।'] }, { key: 'thmcloud', do: ['Learn the common mistakes in cloud settings.', 'Cloud setting-এর প্রচলিত ভুলগুলো শিখুন।'] }] },
            { id: 'containers', level: 1, title: ['Containers with Docker', 'Docker ও container'],
                why: ['“It works on my computer” stops being a problem when you ship the computer’s setup with the program.', 'Program-এর সঙ্গে তার পুরো পরিবেশ পাঠালে “আমার কম্পিউটারে তো চলে” কথাটি আর সমস্যা থাকে না।'],
                plan: [
                { days: 3, text: ['Docker basics: run, build, volume, network. Pack three small programs in different languages.', 'Docker-এর ভিত্তি: run, build, volume, network। তিন ভাষার তিনটি ছোট program pack করুন।'] },
                { days: 3, text: ['Do the lab. Cut your own image to a third with a multi-stage build and a non-root user. Scan it for known holes.', 'ল্যাবটি করুন। Multi-stage build ও non-root user দিয়ে নিজের image এক-তৃতীয়াংশে নামান। পরিচিত দুর্বলতা scan করুন।'] },
                { days: 2, text: ['Compose: app, database, cache. Stop the database while the app is running and make the app recover.', 'Compose: app, database, cache। App চলার সময় database বন্ধ করুন, app যেন নিজে সামলায়।'] }],
            build: ['Your web app with database in one compose file: image under 300 MB, health checks, data that survives a restart.', 'এক compose file-এ database-সহ web app: ৩০০ MB-র কম image, health check, restart-এর পরও থাকা data।'],
            done: [
                ['Explain each line of your Dockerfile', 'Dockerfile-এর প্রতিটি লাইন বোঝাতে পারেন'],
                ['Find out why a container stops at once', 'Container কেন সঙ্গে সঙ্গে থামে খুঁজে পান'],
                ['Make rebuilds fast with layer order', 'Layer-এর ক্রম দিয়ে rebuild দ্রুত করতে পারেন']],
            concepts: [
                    { name: ['Image and container', 'Image ও container'], text: ['The image is the recipe with its ingredients, packed. A container is one running copy of it.', 'Image হলো উপকরণসহ প্যাক করা রেসিপি। Container তার একটি চলন্ত কপি।'] },
                    { name: ['Layers and cache', 'Layer ও cache'], text: ['Each line makes a layer. When one changes, it and all lines after it are built again.', 'প্রতিটি লাইন একটি layer বানায়। একটি বদলালে সেটি ও তার পরের সব লাইন আবার তৈরি হয়।'] },
                    { name: ['Volumes', 'Volume'], text: ['A container’s own files vanish with it. Keep data in a volume or a database.', 'Container মুছলে তার ভেতরের file-ও যায়। Data রাখুন volume বা database-এ।'] },
                    { name: ['Small and unprivileged', 'ছোট ও কম ক্ষমতার'], text: ['A small image starts faster and has fewer weak parts. Do not run the program as root.', 'ছোট image দ্রুত চালু হয়, দুর্বল অংশও কম থাকে। Program root হিসেবে চালাবেন না।'] }],
                labs: ['docker-image'],
                practice: [{ key: 'dockstart', do: ['Run your first containers on your own computer.', 'নিজের কম্পিউটারে প্রথম container চালান।'] }, { key: 'dockbuild', do: ['Build images and watch the cache at work.', 'Image বানিয়ে cache কীভাবে কাজ করে দেখুন।'] }, { key: 'kode', do: ['Pick a free Linux or Docker course with labs.', 'ল্যাবসহ একটি ফ্রি Linux বা Docker কোর্স বাছুন।'] }] },
            { id: 'cicd', level: 2, title: ['CI/CD: release often, safely', 'CI/CD: বারবার, নিরাপদে release'],
                why: ['Small releases are easy to check and easy to undo. A pipeline makes them boring, which is the goal.', 'ছোট release পরীক্ষা করা সহজ, ফেরানোও সহজ। Pipeline এগুলোকে একঘেয়ে রুটিন বানায়, সেটিই লক্ষ্য।'],
                plan: [
                { days: 3, text: ['GitHub Actions: test on every push, build an image, scan it. Make a red build block a merge.', 'GitHub Actions: প্রতি push-এ test, image build, scan। Build লাল হলে merge যেন আটকায়।'] },
                { days: 2, text: ['Do the lab. Then cut your pipeline time in half with parallel jobs and a cache.', 'ল্যাবটি করুন। তারপর parallel job ও cache দিয়ে pipeline-এর সময় অর্ধেক করুন।'] },
                { days: 3, text: ['Release one image to a test place, then to the real one with an approval. Practise a canary and a rollback. Move every secret out of the code.', 'একই image আগে test জায়গায়, পরে অনুমোদন নিয়ে আসল জায়গায় ছাড়ুন। Canary ও rollback অনুশীলন করুন। সব secret code থেকে সরান।'] }],
            build: ['A pipeline that takes your app from push to a running release in under ten minutes, and back in under two.', 'এমন pipeline যা দশ মিনিটের কম সময়ে push থেকে চলমান release দেয়, আর দুই মিনিটের কম সময়ে ফেরে।'],
            done: [
                ['Draw your pipeline and say why each step is where it is', 'Pipeline এঁকে প্রতিটি ধাপ কেন সেখানে বলতে পারেন'],
                ['Roll back without panic', 'ঘাবড়ে না গিয়ে rollback করতে পারেন'],
                ['Rotate a leaked secret', 'ফাঁস হওয়া secret বদলাতে পারেন']],
            concepts: [
                    { name: ['Continuous integration', 'Continuous integration'], text: ['Every push is built and tested by a clean machine within minutes.', 'প্রতিটি push কয়েক মিনিটের মধ্যে একটি পরিষ্কার machine build ও test করে।'] },
                    { name: ['Build once', 'একবারই build'], text: ['The same package that passed the tests goes to every environment. Only the settings differ.', 'যে package test পাস করেছে সেটিই সব জায়গায় যায়। শুধু setting আলাদা হয়।'] },
                    { name: ['Secrets', 'গোপন তথ্য'], text: ['The pipeline gets passwords from a secret store at run time. They never appear in the file or the log.', 'Pipeline চলার সময় secret store থেকে password নেয়। File বা log-এ তা কখনো থাকে না।'] },
                    { name: ['Canary and blue-green', 'Canary ও blue-green'], text: ['Show the new version to a few users first, or keep the old one ready so you can switch back.', 'নতুন version আগে অল্প ব্যবহারকারীকে দেখান, অথবা পুরোনোটি তৈরি রাখুন যাতে দ্রুত ফেরা যায়।'] }],
                labs: ['pipeline-planner'],
                practice: [{ key: 'ghskills', do: ['Write a workflow that tests your own project.', 'নিজের project test করে এমন workflow লিখুন।'] }, { key: 'thmdso', do: ['See where security checks fit in a pipeline.', 'Pipeline-এর কোথায় security পরীক্ষা বসে দেখুন।'] }] },
            { id: 'iac', level: 2, title: ['Infrastructure as code', 'Infrastructure as code: কোড দিয়ে server বানানো'],
                why: ['Settings made by clicking are forgotten. Settings in a file can be reviewed, repeated and undone.', 'Click করে দেওয়া setting মানুষ ভুলে যায়। File-এ লেখা setting পর্যালোচনা করা, আবার বসানো ও ফেরানো যায়।'],
                plan: [
                { days: 3, text: ['Terraform with the Docker provider, free on your own computer: variables, outputs, state. Destroy and create everything three times.', 'নিজের computer-এ বিনামূল্যে Docker provider দিয়ে Terraform: variable, output, state। তিনবার সব মুছে আবার বানান।'] },
                { days: 2, text: ['Do the lab, then cause drift by hand and repair it with a plan you have read line by line.', 'ল্যাবটি করুন, তারপর হাতে drift তৈরি করে লাইন ধরে পড়া plan দিয়ে ঠিক করুন।'] },
                { days: 3, text: ['Write a module and use it for test and production. Add a policy check to the pipeline.', 'একটি module লিখে test ও production-এ ব্যবহার করুন। Pipeline-এ policy check যোগ করুন।'] }],
            build: ['Your whole environment as code: one command creates it, one command removes it.', 'পুরো environment code হিসেবে: এক command-এ তৈরি, এক command-এ মোছা।'],
            done: [
                ['Spot “must be replaced” in a plan before it hurts', 'ক্ষতির আগেই plan-এ “must be replaced” ধরতে পারেন'],
                ['Explain what is in the state file and why it is secret', 'State file-এ কী থাকে, কেন গোপন, বলতে পারেন'],
                ['Bring a hand-made resource under control', 'হাতে বানানো resource-কে code-এর আওতায় আনতে পারেন']],
            concepts: [
                    { name: ['Describe the result', 'ফলাফল লিখুন'], text: ['You write what should exist. The tool compares it with reality and works out the steps.', 'কী থাকা উচিত আপনি তা লেখেন। Tool বাস্তবের সঙ্গে মিলিয়ে ধাপগুলো নিজে বের করে।'] },
                    { name: ['Plan before apply', 'Apply-এর আগে plan'], text: ['The plan is your last chance to notice the word “destroy”.', '“destroy” শব্দটি চোখে পড়ার শেষ সুযোগ হলো plan।'] },
                    { name: ['State', 'State'], text: ['The tool’s memory of what it made. Keep it in a shared, locked and private place, since it can contain secrets.', 'Tool কী কী বানিয়েছে তার হিসাব। সবার জন্য এক জায়গায়, lock করে ও গোপন রাখুন, কারণ এতে গোপন তথ্যও থাকতে পারে।'] },
                    { name: ['Drift', 'Drift'], text: ['Someone changes the cloud by hand and the files no longer tell the truth.', 'কেউ হাতে cloud বদলালে file আর সত্যি কথা বলে না।'] }],
                labs: ['terraform-plan'],
                practice: [{ key: 'tfdocker', do: ['Do init, plan, apply and destroy for real, at no cost.', 'init, plan, apply ও destroy সত্যিই করুন, খরচ ছাড়া।'] }, { key: 'thmiac', do: ['Learn the ideas and the security side.', 'মূল ধারণা ও নিরাপত্তার দিক শিখুন।'] }] },
            { id: 'kubernetes', level: 3, title: ['Run many containers with Kubernetes', 'Kubernetes দিয়ে অনেক container চালানো'],
                why: ['When there are fifty containers, something has to restart, place and connect them. Learn it after Docker, not before.', 'পঞ্চাশটি container থাকলে কাউকে সেগুলো আবার চালু করতে, বসাতে ও যুক্ত করতে হয়। Docker-এর পরে শিখুন, আগে নয়।'],
                plan: [
                { days: 4, text: ['Run a local cluster. Pods, deployments, services, config, secrets, volumes: create each from a file you wrote.', 'Local cluster চালান। Pod, deployment, service, config, secret, volume: প্রতিটি নিজের লেখা file থেকে বানান।'] },
                { days: 3, text: ['Do the lab. Then break your cluster in eight ways and find each cause with get, describe, logs and events only.', 'ল্যাবটি করুন। তারপর আট ভাবে cluster ভাঙুন, শুধু get, describe, logs ও events দিয়ে কারণ খুঁজুন।'] },
                { days: 4, text: ['Probes, requests and limits, autoscaling, network policy, ingress, Helm. Move your app into the cluster.', 'Probe, request ও limit, autoscaling, network policy, ingress, Helm। নিজের app cluster-এ নিন।'] }],
            build: ['Your app in a local cluster with two copies, a release with no lost request, and a written repair log of eight failures.', 'Local cluster-এ দুই কপির app, কোনো request না হারিয়ে release, আর আটটি ব্যর্থতা ঠিক করার লিখিত log।'],
            done: [
                ['Name the first command for each of five pod states', 'পাঁচ রকম pod অবস্থার প্রথম command বলতে পারেন'],
                ['Explain readiness and liveness with an accident', 'একটি দুর্ঘটনা দিয়ে readiness ও liveness বোঝাতে পারেন'],
                ['Say when Kubernetes is too much', 'কখন Kubernetes বেশি হয়ে যায় বলতে পারেন']],
            concepts: [
                    { name: ['Pod, deployment, service', 'Pod, deployment, service'], text: ['A pod runs the container, a deployment keeps the wanted number alive, a service gives them one steady address.', 'Pod container চালায়, deployment যত কপি চাই তত বাঁচিয়ে রাখে, service সবগুলোর জন্য একটি স্থির ঠিকানা দেয়।'] },
                    { name: ['Wanted and actual', 'যা চাই ও যা আছে'], text: ['You declare “three copies”. Kubernetes keeps comparing and repairing until it is true.', 'আপনি বলেন “তিন কপি”। Kubernetes মিলিয়ে দেখতে ও ঠিক করতে থাকে, যতক্ষণ না তা সত্যি হয়।'] },
                    { name: ['Reading failures', 'সমস্যা পড়া'], text: ['ImagePullBackOff: the image was not found. CrashLoopBackOff: the program starts and dies. describe explains the first, logs the second.', 'ImagePullBackOff: image পাওয়া যায়নি। CrashLoopBackOff: program চালু হয়ে মারা যাচ্ছে। প্রথমটি বোঝায় describe, দ্বিতীয়টি logs।'] },
                    { name: ['Probes', 'Probe'], text: ['Readiness decides whether a pod gets visitors. Liveness decides whether it is restarted.', 'Readiness ঠিক করে pod-এ ব্যবহারকারী পাঠানো হবে কি না। Liveness ঠিক করে সেটি আবার চালু করতে হবে কি না।'] }],
                labs: ['k8s-rescue'],
                practice: [{ key: 'kbasics', do: ['Deploy, scale and update a small app.', 'ছোট একটি অ্যাপ deploy, scale ও update করুন।'] }, { key: 'kplay', do: ['Try the same commands on a real cluster.', 'আসল cluster-এ একই command চালান।'] }, { key: 'cka', do: ['Look at the topics; take the exam only when your job needs it.', 'বিষয়গুলো দেখুন, চাকরিতে দরকার হলে তবেই পরীক্ষা দিন।'] }] },
            { id: 'reliability', level: 3, title: ['Monitoring, SLOs and incidents', 'Monitoring, SLO ও incident'],
                why: ['Nothing is up 100% of the time. Decide how much failure is acceptable, measure it, and spend it wisely.', 'কোনো কিছুই ১০০% সময় চালু থাকে না। কতটা ব্যর্থতা মানা যায় ঠিক করুন, মাপুন, বুঝে খরচ করুন।'],
                plan: [
                { days: 3, text: ['Prometheus and Grafana: record requests, errors and response time for your app. Draw one dashboard that answers “is it healthy?” in five seconds.', 'Prometheus ও Grafana: app-এর request, error ও response time রাখুন। এমন একটি dashboard আঁকুন যা পাঁচ সেকেন্ডে বলে সব ঠিক আছে কি না।'] },
                { days: 2, text: ['Do both labs. Write one SLO and an alert that wakes a person only when the budget is burning fast.', 'দুটি ল্যাবই করুন। একটি SLO লিখুন, আর এমন alert যা budget দ্রুত ফুরালেই শুধু মানুষকে জাগায়।'] },
                { days: 3, text: ['Hold an incident day with a friend: they break something, you find it, fix it and write the review without blame.', 'বন্ধুর সঙ্গে incident দিন করুন: তিনি কিছু ভাঙবেন, আপনি খুঁজে ঠিক করবেন, কাউকে দোষ না দিয়ে review লিখবেন।'] },
                { days: 4, text: ['Finish the final project and practise explaining it. Choose one certificate outline and mark what you still lack.', 'চূড়ান্ত project শেষ করে বোঝানোর অনুশীলন করুন। একটি certificate-এর বিষয়সূচিতে কী বাকি চিহ্নিত করুন।'] }],
            build: ['The full sector project with a dashboard, one alert that fired for a real reason, and a public incident review.', 'সেক্টরের পুরো project: dashboard, সত্যিকার কারণে বাজা একটি alert, আর প্রকাশ করা incident review।'],
            done: [
                ['Turn “99.9%” into minutes per month', '“৯৯.৯%” মাসে কত মিনিট বলতে পারেন'],
                ['Delete an alert nobody acts on', 'যে alert-এ কেউ কিছু করে না তা মুছতে পারেন'],
                ['Lead a small incident with a timeline', 'সময়রেখা রেখে ছোট incident সামলাতে পারেন']],
            concepts: [
                    { name: ['Metrics, logs, traces', 'Metric, log, trace'], text: ['Metrics say that something is wrong, traces show where, logs explain why.', 'Metric বলে কিছু একটা সমস্যা, trace দেখায় কোথায়, log বোঝায় কেন।'] },
                    { name: ['SLO and error budget', 'SLO ও error budget'], text: ['If the promise is 99.9% of a 30-day month, the budget is 43.2 minutes of failure. Used up? Then repair before adding features.', '৩০ দিনের মাসে ৯৯.৯% কথা দিলে ব্যর্থতার budget ৪৩.২ মিনিট। শেষ হয়ে গেলে নতুন feature নয়, আগে মেরামত।'] },
                    { name: ['Four golden signals', 'চারটি মূল সংকেত'], text: ['Latency, traffic, errors and saturation. Begin every dashboard with these.', 'Latency, traffic, error ও saturation। প্রতিটি dashboard এগুলো দিয়ে শুরু করুন।'] },
                    { name: ['Blameless review', 'দোষ না দিয়ে পর্যালোচনা'], text: ['Ask how the system allowed the mistake. People hide errors when they expect punishment.', 'প্রশ্ন করুন system কীভাবে ভুলটি হতে দিল। শাস্তির ভয় থাকলে মানুষ ভুল লুকায়।'] }],
                labs: ['error-budget', 'burn-alert'],
                practice: [{ key: 'sre', do: ['Read why 100% is the wrong target.', '১০০% কেন ভুল লক্ষ্য তা পড়ুন।'] }, { key: 'slo', do: ['Write one SLO for a site you use every day.', 'প্রতিদিন ব্যবহার করেন এমন একটি সাইটের জন্য একটি SLO লিখুন।'] }, { key: 'grafana', do: ['Build a dashboard and an alert on your computer.', 'নিজের কম্পিউটারে একটি dashboard ও alert বানান।'] }, { key: 'projects', do: ['Choose your next project from this list.', 'এই তালিকা থেকে পরের project বাছুন।'] }] }
        ],
        project: ['Take a small web app of your own. Pack it in an image under 300 MB, test and build it with a pipeline on every push, describe its server or containers in Terraform, and show requests, errors and response time on one dashboard. Break it on purpose, roll back, and publish the timeline with what you improved. Everything can run on your own computer.', 'নিজের ছোট একটি web অ্যাপ নিন। ৩০০ MB-র কম image-এ প্যাক করুন, প্রতি push-এ pipeline দিয়ে test ও build করুন, server বা container Terraform-এ লিখুন, আর এক dashboard-এ request, error ও সাড়ার সময় দেখান। ইচ্ছা করে ভাঙুন, আগের version-এ ফিরুন, আর কী উন্নত করলেন timeline-সহ প্রকাশ করুন। সবকিছু নিজের কম্পিউটারেই চলতে পারে।'],
        questions: [
            { q: ['What is the difference between an image and a container?', 'Image ও container-এর পার্থক্য কী?'], a: ['An image is a read-only package of the program and everything it needs. A container is a running instance of it with its own thin writable layer. Ten containers can run from one image.', 'Image হলো program ও তার দরকারি সবকিছুর read-only প্যাকেট। Container তার একটি চলন্ত রূপ, যার নিজের পাতলা একটি writable layer থাকে। এক image থেকে দশটি container চলতে পারে।'] },
            { q: ['A pod is in CrashLoopBackOff. How do you begin?', 'একটি pod CrashLoopBackOff-এ আছে। কীভাবে শুরু করবেন?'], a: ['kubectl logs, with --previous to see the copy that died, and then kubectl describe for the exit code and events. Usual causes are a missing setting, a wrong command, too little memory or a dependency that is down.', 'kubectl logs, মারা যাওয়া কপির জন্য --previous-সহ, তারপর exit code ও event-এর জন্য kubectl describe। সাধারণ কারণ: setting নেই, ভুল command, কম memory, বা নির্ভরশীল কোনো service বন্ধ।'] },
            { q: ['An access key was pushed to a public repository. What now?', 'একটি access key public repository-তে push হয়ে গেছে। এখন কী?'], a: ['Cancel the key first, because bots find it within minutes. Then check the logs for its use, give the program a new way in, preferably a role, clean the history, and add a secret scan to the pipeline.', 'আগে key বাতিল করব, কারণ bot কয়েক মিনিটেই তা খুঁজে পায়। তারপর log-এ দেখব কেউ ব্যবহার করেছে কি না, program-কে নতুন অনুমতি দেব, সম্ভব হলে role দিয়ে, history পরিষ্কার করব, আর pipeline-এ secret scan যোগ করব।'] },
            { q: ['When would you choose not to use Kubernetes?', 'কখন Kubernetes ব্যবহার করবেন না?'], a: ['For one or two services and a small team. A single server, a managed container service or a platform service costs less to run and to understand. I would move when many services need independent scaling and releases.', 'এক-দুটি service ও ছোট দল হলে। একটি server, managed container service বা platform service চালানো ও বোঝা দুটিই সহজ। অনেক service আলাদাভাবে scale ও release করতে হলে তখন যাব।'] },
            { q: ['Your terraform plan says “1 to destroy” and you expected none. What do you do?', 'terraform plan বলছে “1 to destroy”, অথচ আপনি তা আশা করেননি। কী করবেন?'], a: ['I do not apply. I read which resource and which attribute forces it, check whether it holds data, and compare my change with the main branch. If replacement is really needed, I plan a backup and a migration first.', 'Apply করব না। কোন resource আর কোন attribute-এর কারণে হচ্ছে পড়ব, এতে data আছে কি না দেখব, main branch-এর সঙ্গে নিজের বদল মেলাব। সত্যিই replace করতে হলে আগে backup ও migration-এর পরিকল্পনা করব।'] }
        ],
        labs: [
        { id: 'scale-cost', type: 'studio', minutes: 10, sticky: true, title: ['Enough machines, not too many', 'যথেষ্ট machine, কিন্তু বেশি নয়'],
                goal: ['A made-up food-delivery app is quiet at 4 in the morning and very busy at 8 in the evening. Choose machines and scaling limits for one day. Prices are practice points: a small machine costs 1 point an hour.', 'কাল্পনিক একটি খাবার delivery অ্যাপ ভোর ৪টায় ফাঁকা, রাত ৮টায় খুব ব্যস্ত। একদিনের জন্য machine ও scaling-এর সীমা ঠিক করুন। দাম অনুশীলনের point-এ: ছোট machine ঘণ্টায় ১ point।'],
                learn: ['Autoscaling looks at the hour that just passed. If you fill machines to 90%, the next jump in visitors has nowhere to go. A lower target leaves room.', 'Autoscaling দেখে একটু আগের ঘণ্টা। Machine ৯০% ভরে রাখলে হঠাৎ বাড়া ব্যবহারকারীদের জায়গা থাকে না। Target কম রাখলে জায়গা থাকে।'],
                controls: [
                    { id: 'size', label: ['Machine size', 'Machine-এর আকার'], type: 'select', value: 'small', options: [{ id: 'small', text: ['Small: 100 req/s, 1 point', 'ছোট: 100 req/s, ১ point'] }, { id: 'medium', text: ['Medium: 200 req/s, 2 points', 'মাঝারি: 200 req/s, ২ point'] }, { id: 'large', text: ['Large: 400 req/s, 4 points', 'বড়: 400 req/s, ৪ point'] }] },
                    { id: 'target', label: ['Fill each machine to', 'প্রতি machine কতটা ভরবে'], type: 'range', min: 50, max: 90, step: 10, value: 90, unit: '%' },
                    { id: 'min', label: ['Fewest machines', 'সবচেয়ে কম machine'], type: 'range', min: 1, max: 12, step: 1, value: 2 }, { id: 'max', label: ['Most machines', 'সবচেয়ে বেশি machine'], type: 'range', min: 1, max: 16, step: 1, value: 4 }],
                view: (v, p) => {
                    const r = day(v), top = 1200, y = n => 190 - Math.min(top, n) / top * 170, w = 16; let s = '';
                    r.hours.forEach((x, h) => { const X = 30 + h * w; s += `<rect x="${X}" y="${y(x.cap)}" width="${w - 2}" height="${190 - y(x.cap)}" fill="var(--accent)" opacity=".28"/><rect x="${X + 3}" y="${y(Math.min(x.d, x.cap))}" width="${w - 8}" height="${190 - y(Math.min(x.d, x.cap))}" fill="var(--accent)"/>${x.lost ? `<rect x="${X + 3}" y="${y(x.d)}" width="${w - 8}" height="${y(x.cap) - y(x.d)}" fill="#cf4f40"/>` : ''}`; });
                    [0, 6, 12, 18, 23].forEach(h => { s += `<text x="${37 + h * w}" y="207" text-anchor="middle" font-size="12" fill="var(--ink-soft)">${h}:00</text>`; });
                    [400, 800, 1200].forEach(n => { s += `<path d="M30 ${y(n)}H414" stroke="var(--line)" stroke-dasharray="3 4"/><text x="26" y="${y(n) + 4}" text-anchor="end" font-size="11" fill="var(--ink-soft)">${n}</text>`; });
                    const box = (label, value, bad) => `<div style="flex:1 1 120px;border-top:3px solid ${bad ? '#cf4f40' : 'var(--accent)'};padding-top:.3rem"><b style="font-size:1.3rem">${value}</b><br><span style="font-size:.88rem">${p(label)}</span></div>`;
                    return `<svg viewBox="0 0 420 212" width="100%" role="img" aria-label="${p(['Visitors and machines in 24 hours', '২৪ ঘণ্টার ব্যবহারকারী ও machine'])}">${s}</svg><p style="margin:.2rem 0 .7rem;font-size:.85rem;color:var(--ink-soft)">${p(['Dark: requests served. Pale: room to spare. Red: visitors turned away.', 'গাঢ়: যাঁরা সেবা পেয়েছেন। হালকা: বাড়তি জায়গা। লাল: যাঁরা ফিরে গেছেন।'])}</p><div style="display:flex;flex-wrap:wrap;gap:.8rem">${box(['points for the day', 'সারাদিনের point'], r.cost, r.cost > 165)}${box(['hours with lost visitors', 'ব্যবহারকারী হারানো ঘণ্টা'], r.lost, r.lost)}${box(['hours that fail if one machine dies', 'এক machine গেলে সমস্যা হবে এমন ঘণ্টা'], r.risk, r.risk)}</div>`;
                },
                tasks: [
                    { text: ['Turn nobody away', 'কাউকে ফিরিয়ে দেবেন না'], hint: ['The peak is 900 requests a second. Raise the most machines, and leave headroom for the climb after 17:00.', 'সবচেয়ে ব্যস্ত সময়ে সেকেন্ডে ৯০০ request। সবচেয়ে বেশি machine-এর সীমা বাড়ান, আর বিকেল ৫টার পরের চাপের জন্য জায়গা রাখুন।'], check: v => day(v).lost === 0 },
                    { text: ['Do the same for 150 points or less', 'একই কাজ ১৫০ point বা কমে করুন'], hint: ['At night few machines are needed. Small ones follow the curve more closely than large ones.', 'রাতে অল্প machine লাগে। বড়গুলোর চেয়ে ছোটগুলো চাহিদার রেখা ভালোভাবে মেনে চলে।'], check: v => { const r = day(v); return r.lost === 0 && r.cost <= 150; } },
                    { text: ['Now one machine may die in any hour. Nobody may notice, for 165 points or less', 'এবার যেকোনো ঘণ্টায় একটি machine নষ্ট হতে পারে। কেউ যেন টের না পান, ১৬৫ point বা কমে'], hint: ['Raise the fewest machines one step at a time and watch the third number.', 'সবচেয়ে কম machine-এর সংখ্যা এক এক করে বাড়িয়ে তৃতীয় সংখ্যাটি দেখুন।'], check: v => { const r = day(v); return r.lost === 0 && r.risk === 0 && r.cost <= 165; } }],
                solution: [{ size: 'small', target: 60, min: 2, max: 14 }, { size: 'small', target: 70, min: 3, max: 10 }, { size: 'small', target: 70, min: 5, max: 10 }],
                after: ['Keeping 10 small machines on all day would cost 240 points. You did it for about 150 and can lose one machine. This model scales once an hour; real systems react in minutes, and also have to spread machines over two zones.', 'সারাদিন ১০টি ছোট machine চালালে লাগত ২৪০ point। আপনি প্রায় ১৫০-তেই পারলেন, একটি machine নষ্ট হলেও চলবে। এই model ঘণ্টায় একবার scale করে, আসল system কয়েক মিনিটেই সাড়া দেয়, আর machine দুটি zone-এ ছড়িয়ে রাখতে হয়।'] },
        { id: 'leaky-bucket', type: 'request', minutes: 15, title: ['Close a leaking storage bucket', 'ফাঁস হতে থাকা storage bucket বন্ধ করা'],
                goal: ['A made-up college keeps files in a cloud bucket called college-files. Notices should be public, exam results should not. Test what a stranger can see, write a better policy, and test again.', 'কাল্পনিক একটি কলেজ college-files নামের cloud bucket-এ file রাখে। Notice সবার জন্য, পরীক্ষার ফল নয়। অচেনা কেউ কী দেখতে পায় পরীক্ষা করুন, ভালো policy লিখুন, আবার পরীক্ষা করুন।'],
                learn: ['A statement says who (Principal), what (Action) and which files (Resource). A star means everything. Whatever no statement allows is refused.', 'একটি statement বলে কে (Principal), কী (Action) আর কোন file (Resource)। তারা চিহ্ন মানে সবকিছু। যা কোনো statement অনুমতি দেয় না, তা বন্ধ।'],
                state: { policy: [{ Effect: 'Allow', Principal: '*', Action: '*', Resource: 'college-files/*' }], log: ['02:14 stranger 203.0.113.8 read private/results.csv'], deleted: [] },
                saved: [
                    { name: ['Stranger reads a notice', 'অচেনা কেউ notice পড়ছে'], raw: 'GET /college-files/public/notice.txt HTTP/1.1\nHost: storage.example' }, { name: ['Stranger reads the results', 'অচেনা কেউ ফল পড়ছে'], raw: 'GET /college-files/private/results.csv HTTP/1.1\nHost: storage.example' },
                    { name: ['Write a new policy', 'নতুন policy লেখা'], raw: 'PUT /college-files?policy HTTP/1.1\nHost: storage.example\nX-Role: owner\nContent-Type: application/json\n\n[\n  {\n    "Effect": "Allow",\n    "Principal": "*",\n    "Action": "*",\n    "Resource": "college-files/*"\n  }\n]' },
                    { name: ['The results app reads', 'ফলাফল অ্যাপ পড়ছে'], raw: 'GET /college-files/private/results.csv HTTP/1.1\nHost: storage.example\nX-Role: results-app' }, { name: ['The results app deletes', 'ফলাফল অ্যাপ মুছছে'], raw: 'DELETE /college-files/private/results.csv HTTP/1.1\nHost: storage.example\nX-Role: results-app' },
                    { name: ['Access log', 'Access log'], raw: 'GET /college-files?log HTTP/1.1\nHost: storage.example\nX-Role: owner' }],
                server(req, s) {
                    const files = { 'public/notice.txt': 'Classes start on 4 January. (practice notice)', 'private/results.csv': 'roll,grade\n1001,A\n1002,B+\n(practice data)' }, role = req.headers['x-role'] || 'stranger';
                    const list = x => (Array.isArray(x) ? x : [x]).map(String), like = (pat, t) => new RegExp('^' + pat.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$').test(t);
                    if (req.path === '/') return { body: 'Storage practice service. Bucket: /college-files' };
                    if (!req.path.startsWith('/college-files')) return { status: 404, body: 'NoSuchBucket' };
                    if ('policy' in req.query || 'log' in req.query) {
                        if (role !== 'owner') return { status: 403, body: 'AccessDenied: only the owner manages this bucket' };
                        if ('log' in req.query) return { body: s.log.join('\n') };
                        if (req.method === 'GET') return { body: s.policy };
                        if (req.method !== 'PUT') return { status: 405, body: 'Use GET or PUT' };
                        const p = Array.isArray(req.json) ? req.json : req.json?.Statement;
                        if (!Array.isArray(p)) return { status: 400, body: 'MalformedPolicy: send a JSON list of statements, and check commas and quotes' };
                        for (const [i, st] of p.entries()) for (const k of ['Effect', 'Principal', 'Action', 'Resource']) if (!st || !st[k]) return { status: 400, body: `MalformedPolicy: statement ${i + 1} has no ${k}` };
                        s.policy = p; return { body: { saved: true, statements: p.length } };
                    }
                    const name = req.path.slice('/college-files/'.length), action = { GET: 'GetObject', DELETE: 'DeleteObject', PUT: 'PutObject' }[req.method] || 'Other';
                    const fits = st => list(st.Principal).some(x => like(x, role)) && list(st.Action).some(x => like(x.replace(/^s3:/, ''), action)) && list(st.Resource).some(x => like(x.replace(/^arn:aws:s3:::/, ''), 'college-files/' + name));
                    const hit = s.policy.filter(fits), allowed = role === 'owner' || (hit.some(x => x.Effect === 'Allow') && !hit.some(x => x.Effect === 'Deny'));
                    s.log.push(`now   ${role} ${req.method} ${name || '(bucket)'} ${allowed ? 'allowed' : 'refused'}`); if (s.log.length > 30) s.log.splice(1, 1);
                    if (!allowed) return { status: 403, body: `AccessDenied: ${role} may not ${action} ${name}` };
                    if (!files[name] || s.deleted.includes(name)) return { status: 404, body: 'NoSuchKey: ' + name };
                    if (req.method === 'DELETE') return { status: 200, body: `The policy would allow ${role} to delete ${name}. (The lab kept the file.)` };
                    return { body: files[name] };
                },
                tasks: [
                    { text: ['As a stranger, prove that the results are open to everyone', 'অচেনা কেউ হয়ে প্রমাণ করুন যে ফল সবার জন্য খোলা'], hint: ['Send the second saved request. It has no X-Role, so the service sees a stranger.', 'দ্বিতীয় সংরক্ষিত request পাঠান। এতে X-Role নেই, তাই service আপনাকে অচেনা ভাবে।'], check: c => !c.req.headers['x-role'] && c.req.path.endsWith('results.csv') && c.res.status === 200 },
                    { text: ['Write a policy so that strangers can only read, and only what is under public/', 'এমন policy লিখুন যেন অচেনা কেউ শুধু পড়তে পারে, তাও শুধু public/-এর ভেতরে'], hint: ['Use “Write a new policy”. Change Action to "GetObject" and Resource to "college-files/public/*".', '“নতুন policy লেখা” নিন। Action দিন "GetObject", Resource দিন "college-files/public/*"।'], check: c => c.req.method === 'PUT' && c.res.status === 200 && c.state.policy.some(p => p.Effect === 'Allow' && [p.Principal].flat().includes('*')) && c.state.policy.filter(p => p.Effect === 'Allow' && [p.Principal].flat().includes('*')).every(p => [p.Action].flat().every(a => a.replace(/^s3:/, '') === 'GetObject') && [p.Resource].flat().every(r => /college-files\/public\//.test(r))) },
                    { text: ['Test both sides: a stranger still reads the notice, and is refused the results', 'দুই দিকই পরীক্ষা করুন: অচেনা কেউ notice পড়তে পারে, কিন্তু ফল পায় না'], hint: ['Send the first two saved requests again.', 'প্রথম দুটি সংরক্ষিত request আবার পাঠান।'], check: c => { const last = n => c.log.filter(x => x.req.method === 'GET' && x.req.path.endsWith(n) && !x.req.headers['x-role']).at(-1)?.res.status; return last('notice.txt') === 200 && last('results.csv') === 403; } },
                    { text: ['The results app now fails too. Let results-app read private/, but not delete', 'ফলাফল অ্যাপও এখন আটকে গেছে। results-app যেন private/ পড়তে পারে, কিন্তু মুছতে না পারে'], hint: ['Send two statements in one list, with a comma between them. The second has Principal "results-app", Action "GetObject" and Resource "college-files/private/*". Then send both app requests.', 'এক তালিকায় দুটি statement দিন, মাঝে comma। দ্বিতীয়টির Principal "results-app", Action "GetObject", Resource "college-files/private/*"। তারপর অ্যাপের দুটি request পাঠান।'], check: c => { const last = m => c.log.filter(x => x.req.method === m && x.req.path.endsWith('results.csv') && x.req.headers['x-role'] === 'results-app').at(-1)?.res.status, s = c.log.filter(x => x.req.path.endsWith('results.csv') && !x.req.headers['x-role']).at(-1)?.res.status; return last('GET') === 200 && last('DELETE') === 403 && s === 403; } },
                    { text: ['Closing the door does not undo the past. Read the access log', 'দরজা বন্ধ করলে আগের ঘটনা মুছে যায় না। Access log পড়ুন'], hint: ['Use the last saved request. Who came at 02:14?', 'শেষ সংরক্ষিত request নিন। 02:14-এ কে এসেছিল?'], check: c => 'log' in c.req.query && c.res.status === 200 && c.res.text.includes('02:14') }],
                solution: ['GET /college-files/private/results.csv HTTP/1.1\nHost: storage.example', 'PUT /college-files?policy HTTP/1.1\nX-Role: owner\nContent-Type: application/json\n\n[{"Effect":"Allow","Principal":"*","Action":"GetObject","Resource":"college-files/public/*"}]', 'GET /college-files/public/notice.txt HTTP/1.1', 'GET /college-files/private/results.csv HTTP/1.1',
                    'PUT /college-files?policy HTTP/1.1\nX-Role: owner\nContent-Type: application/json\n\n[{"Effect":"Allow","Principal":"*","Action":"GetObject","Resource":"college-files/public/*"},{"Effect":"Allow","Principal":"results-app","Action":"GetObject","Resource":"college-files/private/*"}]', 'GET /college-files/private/results.csv HTTP/1.1\nX-Role: results-app', 'DELETE /college-files/private/results.csv HTTP/1.1\nX-Role: results-app', 'GET /college-files?log HTTP/1.1\nX-Role: owner'],
                after: ['Someone had already downloaded the results, so the college must be told. In a real cloud, switch on “block public access” for the whole account, and prove identity with signed requests. The X-Role header here is only a stand-in.', 'কেউ আগেই ফল নামিয়ে নিয়েছে, তাই কলেজকে জানাতে হবে। আসল cloud-এ পুরো account-এ “block public access” চালু রাখুন, পরিচয় প্রমাণ হয় signed request দিয়ে। এখানকার X-Role header শুধু তার বিকল্প।'] },
        { id: 'docker-image', type: 'studio', minutes: 8, title: ['Shrink and speed up a Docker image', 'Docker image ছোট ও দ্রুত করা'],
                goal: ['A made-up team waits two minutes for every small code change and ships an image of 1.5 GB. Choose better lines for their Dockerfile. Sizes and times are round practice numbers.', 'কাল্পনিক একটি দল code-এ সামান্য বদলের জন্যও দুই মিনিট অপেক্ষা করে, আর দেড় GB-র image পাঠায়। তাদের Dockerfile-এর জন্য ভালো লাইন বাছুন। আকার ও সময় অনুশীলনের মোটামুটি সংখ্যা।'],
                learn: ['Docker reuses layers until the first one that changed, and rebuilds everything below it. Your code changes every hour, your list of packages changes rarely.', 'প্রথম যে layer বদলায় তার আগ পর্যন্ত Docker পুরোনোগুলোই নেয়, নিচের সব আবার বানায়। আপনার code বদলায় প্রতি ঘণ্টায়, package-এর তালিকা কদাচিৎ।'],
                controls: [
                    { id: 'base', label: ['Base image', 'Base image'], type: 'select', value: 'full', options: [{ id: 'full', text: ['node:24 (everything)', 'node:24 (সবকিছুসহ)'] }, { id: 'slim', text: ['node:24-slim', 'node:24-slim'] }] },
                    { id: 'order', label: ['Order of lines', 'লাইনের ক্রম'], type: 'select', value: 'code', options: [{ id: 'code', text: ['Copy all code, then install', 'আগে সব code, পরে install'] }, { id: 'deps', text: ['Copy package list, install, then code', 'আগে package তালিকা, install, পরে code'] }] },
                    { id: 'stages', label: ['Build stages', 'Build-এর ধাপ'], type: 'select', value: 'one', options: [{ id: 'one', text: ['One stage', 'এক ধাপ'] }, { id: 'multi', text: ['Two: build, then copy the result', 'দুই ধাপ: build, তারপর শুধু ফল'] }] },
                    { id: 'ignore', label: ['Add .env to .dockerignore', '.env-কে .dockerignore-এ রাখা'], type: 'check' }, { id: 'user', label: ['Run as a normal user', 'সাধারণ user হিসেবে চালানো'], type: 'check' }],
                view: (v, p) => {
                    const r = image(v), from = v.base === 'slim' ? 'node:24-slim' : 'node:24', multi = v.stages === 'multi', hot = 'hot', cold = 'cold';
                    const L = [[`FROM ${from}${multi ? ' AS build' : ''}`, cold], ['WORKDIR /app', cold]];
                    if (v.order === 'deps') L.push(['COPY package*.json ./', cold], ['RUN npm ci', cold], ['COPY . .', hot]); else L.push(['COPY . .', hot], ['RUN npm ci', hot]);
                    L.push(['RUN npm run build', hot]); if (multi) L.push([`FROM ${from}`, cold], ['WORKDIR /app', cold], ['COPY --from=build /app/dist ./dist', hot]); if (v.user) L.push(['USER node', hot]); L.push([multi ? 'CMD ["node", "dist/server.js"]' : 'CMD ["npm", "start"]', hot]);
                    const time = { 'RUN npm ci': 90, 'RUN npm run build': 20, 'COPY . .': 1 };
                    const lines = L.map(([t, k]) => `<div style="display:flex;justify-content:space-between;gap:.6rem;padding:.22rem .5rem;border-left:5px solid ${k === hot ? '#d98324' : '#4fa777'};margin:2px 0;background:var(--surface)"><code style="overflow-wrap:anywhere;background:none;border:0;padding:0">${t.replace(/</g, '&lt;')}</code><span style="white-space:nowrap;font-size:.85rem">${k === hot ? (time[t] ? time[t] + ' s' : '↻') : p(['cached', 'cache থেকে'])}</span></div>`).join('');
                    const bar = (label, val, max, unit, limit) => `<p style="margin:.7rem 0 .2rem"><b>${p(label)}: ${val} ${unit}</b></p><div style="position:relative;height:14px;border-radius:7px;background:var(--line);overflow:hidden"><div style="height:100%;width:${Math.min(100, val / max * 100)}%;background:${val <= limit ? 'var(--accent)' : '#cf4f40'}"></div></div>`;
                    return `<p style="margin:0 0 .3rem;font-size:.9rem">${p(['After you change one line of code:', 'Code-এর একটি লাইন বদলানোর পর:'])}</p>${lines}${bar(['Wait after a small change', 'সামান্য বদলের পর অপেক্ষা'], r.time, 120, p(['s', 'সেকেন্ড']), 30)}${bar(['Image size', 'Image-এর আকার'], r.size, 1500, 'MB', 300)}<p style="margin:.7rem 0 0">${r.secret ? `<b style="color:var(--lab-bad)">✗ ${p(['COPY . . also packs .env, with the database password inside', 'COPY . . সঙ্গে .env-ও প্যাক করছে, ভেতরে database-এর password'])}</b>` : `✓ ${p(['No secret in the image', 'Image-এ গোপন কিছু নেই'])}`}<br>${v.user ? `✓ ${p(['Runs as the user node', 'node user হিসেবে চলে'])}` : `<b style="color:var(--lab-bad)">✗ ${p(['The program runs as root', 'Program root হিসেবে চলছে'])}</b>`}</p>`;
                },
                tasks: [
                    { text: ['A small code change must be ready in under 30 seconds', 'Code-এ সামান্য বদল ৩০ সেকেন্ডের মধ্যে তৈরি হতে হবে'], hint: ['npm ci takes 90 seconds. What must stay above it, so that it can come from the cache?', 'npm ci-তে ৯০ সেকেন্ড লাগে। এটি cache থেকে আসতে হলে এর ওপরে কী থাকা উচিত?'], check: v => image(v).time < 30 },
                    { text: ['Bring the image under 300 MB', 'Image ৩০০ MB-র নিচে আনুন'], hint: ['You need a smaller base and a way to leave the build tools behind.', 'ছোট base লাগবে, আর build-এর যন্ত্রপাতি পেছনে ফেলে আসার উপায়।'], check: v => image(v).size < 300 },
                    { text: ['Keep the password out, and do not run as root', 'Password বাইরে রাখুন, আর root হিসেবে চালাবেন না'], hint: ['Two boxes. An image is easy to open, so everyone who can download it can read what is inside.', 'দুটি টিক। Image খুলে দেখা সহজ, তাই যিনি নামাতে পারেন তিনিই ভেতরের সব পড়তে পারেন।'], check: v => v.ignore && v.user }],
                solution: { base: 'slim', order: 'deps', stages: 'multi', ignore: true, user: true },
                after: ['The two-stage version still builds everything, but only the last stage is shipped. If a secret was ever in a pushed image, change the secret: older layers keep it even if a later line deletes the file.', 'দুই ধাপের version-এও সবকিছু build হয়, কিন্তু পাঠানো হয় শুধু শেষ ধাপটি। গোপন তথ্য কখনো push করা image-এ থাকলে সেটি বদলে ফেলুন: পরের লাইনে file মুছলেও পুরোনো layer-এ থেকে যায়।'] },
        { id: 'terraform-plan', type: 'terminal', minutes: 15, title: ['Read the plan before you apply', 'Apply-এর আগে plan পড়ুন'],
                goal: ['A made-up shop describes its cloud in the file main.tf. Create it, repair a change someone made by hand, and catch a small edit that would delete the database. This terraform is a small copy that touches nothing real.', 'কাল্পনিক একটি দোকান তাদের cloud main.tf file-এ লিখে রাখে। সেটি তৈরি করুন, কারও হাতে করা বদল ঠিক করুন, আর ছোট একটি বদল ধরুন যা database মুছে দিত। এখানকার terraform ছোট একটি অনুকরণ, আসল কিছুতে হাত দেয় না।'],
                learn: ['plan compares your files with the real cloud. + creates, ~ changes, - destroys, and -/+ means destroy and create again.', 'plan আপনার file আর আসল cloud মেলায়। + মানে নতুন, ~ মানে বদল, - মানে মুছে ফেলা, আর -/+ মানে মুছে আবার বানানো।'],
                files: { 'main.tf': 'resource "cloud_server" "web" {\n  size = "small"\n}\n\nresource "cloud_firewall" "web" {\n  ssh_from = "10.0.5.0/24"\n}\n\nresource "cloud_database" "main" {\n  name       = "shop"\n  storage_gb = "20"\n}\n' },
                state: { init: false, real: {}, applied: 0, night: false },
                commands: {
                    sed,
                    terraform: (a, ctx) => {
                        const s = ctx.state, act = a[0];
                        if (act === 'init') { s.init = true; return 'Terraform has been successfully initialized! (practice copy)'; }
                        if (!['plan', 'apply', 'validate', 'destroy', 'show'].includes(act)) return 'Use: terraform init, plan, apply or show';
                        if (!s.init) return 'Error: run "terraform init" first.';
                        const d = diff(ctx); if (act === 'validate') return 'Success! The configuration is valid.';
                        if (act === 'show') return Object.entries(s.real).map(([k, v]) => k + ' ' + JSON.stringify(v)).join('\n') || 'The state is empty.';
                        if (act === 'destroy') return 'The lab refuses: destroy would delete everything, including the database.';
                        if (act === 'plan') { s.plan = d.n; return d.text; }
                        if (d.none) return d.text + '\nApply complete! 0 added, 0 changed, 0 destroyed.';
                        if (d.n.destroy) s.lost = true;
                        s.real = JSON.parse(JSON.stringify(d.want)); s.applied++; return d.text + `\n\nApply complete! ${d.n.add} added, ${d.n.change} changed, ${d.n.destroy} destroyed.${d.n.destroy ? '\nWARNING: the old database and all its orders are gone (in this lab only). In real work you would now need the backup.' : ''}`;
                    },
                    'next-morning': (a, ctx) => { const f = ctx.state.real['cloud_firewall.web']; if (!f) return 'Create the cloud first: terraform apply'; f.ssh_from = '0.0.0.0/0'; ctx.state.night = true; return 'It is 9 in the morning. Last night a colleague fixed something in the web console and “opened SSH for a moment”.\nRun terraform plan to see what differs from your files.'; }
                },
                tasks: [
                    { text: ['Prepare the folder and see what would be created', 'Folder প্রস্তুত করে দেখুন কী কী তৈরি হবে'], hint: ['terraform init, then terraform plan', 'terraform init, তারপর terraform plan'], check: c => /terraform plan/.test(c.cmd) && /3 to add/.test(c.out) },
                    { text: ['Create it', 'তৈরি করুন'], hint: ['terraform apply', 'terraform apply'], check: c => /terraform apply/.test(c.cmd) && /Apply complete! 3 added/.test(c.out) },
                    { text: ['Type next-morning, then find out what was changed by hand', 'next-morning লিখুন, তারপর হাতে কী বদলানো হয়েছে বের করুন'], hint: ['terraform plan. The arrow shows the real value on the left and your file on the right.', 'terraform plan। তীরের বাঁয়ে আসল মান, ডানে আপনার file-এর মান।'], check: c => c.state.night && /terraform plan/.test(c.cmd) && /"0\.0\.0\.0\/0" -> "10\.0\.5\.0\/24"/.test(c.out) },
                    { text: ['Put the firewall back', 'Firewall আগের অবস্থায় ফেরান'], hint: ['Your file is already right. Apply it.', 'আপনার file আগেই ঠিক আছে। Apply করুন।'], check: c => c.state.night && c.state.real['cloud_firewall.web']?.ssh_from === '10.0.5.0/24' },
                    { text: ['A colleague wants the database renamed from shop to store. Edit the file, plan it, and submit how many things would be destroyed', 'একজন সহকর্মী database-এর নাম shop থেকে store করতে চান। File বদলে plan করুন, আর কয়টি জিনিস মুছে যাবে submit করুন'], hint: ["sed -i 's/\"shop\"/\"store\"/' main.tf, then terraform plan. Do not apply!", "sed -i 's/\"shop\"/\"store\"/' main.tf, তারপর terraform plan। Apply করবেন না!"], check: c => c.answer === '1' && c.state.plan?.destroy === 1 },
                    { text: ['Undo the rename and see a plan with no changes, your database unharmed', 'নামটি ফিরিয়ে দিন, plan-এ যেন কোনো বদল না থাকে, database যেন অক্ষত থাকে'], hint: ["The same sed with the two names swapped. If you applied by mistake, the button to start again is your friend.", "একই sed, দুটি নাম উল্টে দিয়ে। ভুল করে apply করে ফেললে ল্যাবটি আবার শুরু করুন।"], check: c => /terraform plan/.test(c.cmd) && c.out.startsWith('No changes') && !c.state.lost && c.state.night && c.history.some(h => /store/.test(h)) }],
                solution: ['terraform init', 'terraform plan', 'terraform apply', 'next-morning', 'terraform plan', 'terraform apply', "sed -i 's/\"shop\"/\"store\"/' main.tf", 'terraform plan', 'submit 1', "sed -i 's/\"store\"/\"shop\"/' main.tf", 'terraform plan'],
                after: ['A one-word edit would have deleted every order. Protect data with prevent_destroy, let a second person read each plan, and stop hand-made changes by giving people read-only access to the console.', 'এক শব্দের বদলে সব order মুছে যেত। Data রক্ষা করুন prevent_destroy দিয়ে, প্রতিটি plan আরেকজনকে পড়তে দিন, আর হাতে বদল ঠেকাতে console-এ শুধু দেখার অনুমতি দিন।'] },
        { id: 'k8s-rescue', type: 'terminal', minutes: 15, title: ['Rescue a deployment in Kubernetes', 'Kubernetes-এ একটি deployment উদ্ধার'],
                goal: ['Someone released a new version of a made-up shop, and it does not start. Work with a practice cluster: read, repair, scale, and then see it heal itself.', 'কেউ কাল্পনিক একটি দোকানের নতুন version ছেড়েছেন, কিন্তু তা চালু হচ্ছে না। অনুশীলনের cluster-এ কাজ করুন: পড়ুন, ঠিক করুন, কপি বাড়ান, তারপর দেখুন সে কীভাবে নিজেকে সারায়।'],
                learn: ['Three commands in this order: get pods shows the state, describe pod shows the events, logs shows what the program said.', 'এই ক্রমে তিনটি command: get pods অবস্থা দেখায়, describe pod ঘটনাগুলো দেখায়, logs দেখায় program কী বলেছে।'],
                files: { 'README': 'Practice cluster\nImages that exist: registry.example/shop:2.0  registry.example/shop:2.1\nThe database is reachable at: shop-db\nExamples:\n  kubectl set image deployment/shop shop=IMAGE\n  kubectl set env deployment/shop NAME=VALUE\n  kubectl scale deployment/shop --replicas=NUMBER\n' },
                state: { image: 'registry.example/shop:2.l', env: {}, replicas: 1, n: 1, ids: ['x7k2p'], deleted: null, healed: false },
                commands: (() => {
                    const POOL = ['x7k2p', 'm4tqd', 'c9wzn', 'r2hvj', 'k8bfs', 't5gnl', 'w3pxc', 'd6ymq', 'h1rkz', 'b7svt'], EXISTS = ['registry.example/shop:2.0', 'registry.example/shop:2.1'];
                    const status = s => !EXISTS.includes(s.image) ? 'ImagePullBackOff' : !s.env.DB_HOST || s.env.DB_HOST !== 'shop-db' ? 'CrashLoopBackOff' : 'Running';
                    const renew = (s, all) => { if (all) s.ids = []; while (s.ids.length < s.replicas) s.ids.push(POOL[s.n++ % POOL.length] + (s.n > POOL.length ? s.n : '')); s.ids.length = s.replicas; };
                    const pod = id => 'shop-6d9f-' + id;
                    return {
                        kubectl: (a, ctx) => {
                            const s = ctx.state, [act, kind, name] = a, st = status(s), ready = st === 'Running', q = a.join(' ');
                            const find = x => s.ids.find(id => x && (x === pod(id) || x === 'pod/' + pod(id)));
                            if (act === 'get' && /^(pods?|po)$/.test(kind || '')) return 'NAME               READY  STATUS             RESTARTS\n' + s.ids.map(id => `${pod(id).padEnd(18)} ${ready ? '1/1' : '0/1'}    ${st.padEnd(18)} ${st === 'CrashLoopBackOff' ? 5 : 0}`).join('\n');
                            if (act === 'get' && /^deploy/.test(kind || '')) return `NAME  READY  IMAGE\nshop  ${ready ? s.replicas : 0}/${s.replicas}    ${s.image}`;
                            if (act === 'describe') { const id = kind === 'pod' || kind === 'pods' ? (name ? find(name) : s.ids[0]) : find(kind); if (!id) return 'Error: no such pod. Copy the name from: kubectl get pods'; return `Name:   ${pod(id)}\nImage:  ${s.image}\nEnv:    ${Object.entries(s.env).map(x => x.join('=')).join(' ') || '<none>'}\nState:  ${st}\nEvents:\n  ${st === 'ImagePullBackOff' ? `Failed to pull image "${s.image}": not found` : st === 'CrashLoopBackOff' ? 'Back-off restarting failed container shop (exit code 1). See: kubectl logs' : 'Started container shop'}`; }
                            if (act === 'logs') { const x = a.find((v, i) => i && !v.startsWith('-')), id = /^deploy.*\/shop$/.test(x || '') ? s.ids[0] : find(x); if (!id) return 'Error: no such pod. Copy the name from: kubectl get pods'; return st === 'ImagePullBackOff' ? `Error: container "shop" in pod "${pod(id)}" is waiting to start: image can't be pulled` : st === 'CrashLoopBackOff' ? `shop 2.1 starting\nFATAL: ${s.env.DB_HOST ? `cannot find a database at "${s.env.DB_HOST}"` : 'the setting DB_HOST is missing'}` : 'shop 2.1 starting\nconnected to shop-db\nlistening on 8080'; }
                            if (act === 'set' && kind === 'image') { const m = q.match(/deploy\w*[/ ]shop shop=(\S+)/); if (!m) return 'Use: kubectl set image deployment/shop shop=IMAGE'; s.image = m[1]; renew(s, true); return 'deployment.apps/shop image updated'; }
                            if (act === 'set' && kind === 'env') { const m = q.match(/deploy\w*[/ ]shop (\w+)=(\S+)/); if (!m) return 'Use: kubectl set env deployment/shop NAME=VALUE'; s.env[m[1]] = m[2]; renew(s, true); return 'deployment.apps/shop env updated'; }
                            if (act === 'scale') { const m = q.match(/--replicas[= ](\d+)/); if (!m || !/shop/.test(q)) return 'Use: kubectl scale deployment/shop --replicas=NUMBER'; if (Number(m[1]) > 6) return 'The practice cluster has room for 6 pods.'; s.replicas = Number(m[1]); renew(s); return 'deployment.apps/shop scaled'; }
                            if (act === 'delete') { const id = find(kind === 'pod' ? name : kind); if (!id) return 'Use: kubectl delete pod NAME'; s.ids = s.ids.filter(x => x !== id); renew(s); s.deleted = id; s.healed = ready && s.replicas >= 3; return `pod "${pod(id)}" deleted`; }
                            return 'This lab knows: get pods, get deployments, describe pod, logs, set image, set env, scale, delete pod';
                        }
                    };
                })(),
                tasks: [
                    { text: ['See the state of the pods', 'Pod-এর অবস্থা দেখুন'], hint: ['kubectl get pods', 'kubectl get pods'], check: c => /get po/.test(c.cmd) && /ImagePullBackOff/.test(c.out) },
                    { text: ['Find out which image could not be downloaded', 'কোন image নামানো যায়নি বের করুন'], hint: ['kubectl describe pod NAME. Read the event at the bottom, letter by letter.', 'kubectl describe pod NAME। নিচের event-টি অক্ষর ধরে পড়ুন।'], check: c => /Failed to pull image/.test(c.out) },
                    { text: ['Set the right image, version 2.1', 'সঠিক image দিন, version 2.1'], hint: ['The tag ends in the letter l instead of the number 1. kubectl set image deployment/shop shop=registry.example/shop:2.1', 'Tag-এর শেষে 1 সংখ্যার বদলে l অক্ষর। kubectl set image deployment/shop shop=registry.example/shop:2.1'], check: c => c.state.image === 'registry.example/shop:2.1' },
                    { text: ['Now it starts and dies. Read its last words, then give it the missing setting', 'এবার চালু হয়েই মারা যাচ্ছে। শেষ কথা পড়ে যে setting নেই তা দিন'], hint: ['kubectl get pods, kubectl logs NAME. README tells you where the database is.', 'kubectl get pods, kubectl logs NAME। Database কোথায় তা README-তে আছে।'], check: c => c.state.env.DB_HOST === 'shop-db' && c.state.image === 'registry.example/shop:2.1' && c.history.some(h => /logs/.test(h)) },
                    { text: ['Run three copies and see all of them Running', 'তিনটি কপি চালান, সবগুলো Running দেখুন'], hint: ['kubectl scale deployment/shop --replicas=3, then get pods', 'kubectl scale deployment/shop --replicas=3, তারপর get pods'], check: c => /get po/.test(c.cmd) && (c.out.match(/ Running/g) || []).length >= 3 },
                    { text: ['Delete one pod, then count again', 'একটি pod মুছে আবার গুনুন'], hint: ['kubectl delete pod NAME, then kubectl get pods. Look at the names.', 'kubectl delete pod NAME, তারপর kubectl get pods। নামগুলো খেয়াল করুন।'], check: c => c.state.healed && /get po/.test(c.cmd) && (c.out.match(/ Running/g) || []).length >= 3 }],
                solution: ['kubectl get pods', 'kubectl describe pod shop-6d9f-x7k2p', 'kubectl set image deployment/shop shop=registry.example/shop:2.1', 'kubectl get pods', 'kubectl logs shop-6d9f-m4tqd', 'kubectl set env deployment/shop DB_HOST=shop-db', 'kubectl scale deployment/shop --replicas=3', 'kubectl get pods', 'kubectl delete pod shop-6d9f-r2hvj', 'kubectl get pods'],
                after: ['A new pod appeared by itself, because you asked for three and Kubernetes keeps the promise. In real work, write these settings in YAML files under Git, or the next release will bring the mistakes back. A real rolling update would also have kept the old version running.', 'নতুন একটি pod নিজেই এসেছে, কারণ আপনি তিনটি চেয়েছেন আর Kubernetes সেই কথা রাখে। আসল কাজে এই setting-গুলো Git-এ YAML file-এ লিখুন, নইলে পরের release-এ ভুলগুলো ফিরে আসবে। আসল rolling update পুরোনো version-ও চালু রাখত।'] },
        { id: 'error-budget', type: 'studio', minutes: 10, sticky: true, title: ['Spend your error budget wisely', 'Error budget বুঝে খরচ করুন'],
                goal: ['A made-up payment site promises 99.9% for a 30-day month. One release in ten is bad (an assumption for practice). Change how you release, so that bad ones hurt less, without releasing less often.', 'কাল্পনিক একটি payment সাইট ৩০ দিনের মাসে ৯৯.৯% চালু থাকার কথা দেয়। প্রতি দশটি release-এর একটি খারাপ (অনুশীলনের জন্য ধরা)। Release কমাবেন না, বরং এমনভাবে করুন যেন খারাপটির ক্ষতি কম হয়।'],
                learn: ['Damage = share of users hurt × minutes until it is undone. A canary makes the share small, but only if you wait long enough to notice the problem.', 'ক্ষতি = কত ভাগ ব্যবহারকারী ভুগলেন × ফেরাতে কত মিনিট। Canary ভাগটিকে ছোট রাখে, তবে সমস্যা চোখে পড়া পর্যন্ত অপেক্ষা করতে হবে।'],
                controls: [
                    { id: 'slo', label: ['Promise (SLO)', 'প্রতিশ্রুতি (SLO)'], type: 'select', value: '99.9', options: ['99.5', '99.9', '99.95'].map(x => ({ id: x, text: [x + '%', x + '%'] })) }, { id: 'count', label: ['Releases a month', 'মাসে release'], type: 'range', min: 10, max: 60, step: 10, value: 20 },
                    { id: 'canary', label: ['First show it to', 'প্রথমে দেখবেন'], type: 'range', min: 5, max: 100, step: 5, value: 100, unit: '%' }, { id: 'bake', label: ['Wait before showing everyone', 'সবাইকে দেখানোর আগে অপেক্ষা'], type: 'range', min: 0, max: 60, step: 5, value: 0, unit: ' min' },
                    { id: 'detect', label: ['How you notice a problem', 'সমস্যা কীভাবে জানবেন'], type: 'select', value: 'call', options: [{ id: 'call', text: ['Customers phone (45 min)', 'গ্রাহক ফোন করেন (৪৫ মিনিট)'] }, { id: 'check', text: ['Someone checks (15 min)', 'কেউ দেখেন (১৫ মিনিট)'] }, { id: 'alert', text: ['Alert on errors (5 min)', 'Error-এর alert (৫ মিনিট)'] }] },
                    { id: 'undo', label: ['How you undo it', 'কীভাবে ফেরাবেন'], type: 'select', value: 'hand', options: [{ id: 'hand', text: ['Repair by hand (40 min)', 'হাতে মেরামত (৪০ মিনিট)'] }, { id: 'redeploy', text: ['Deploy the old version (15 min)', 'পুরোনো version deploy (১৫ মিনিট)'] }, { id: 'switch', text: ['Switch traffic back (2 min)', 'Traffic ফেরানো (২ মিনিট)'] }] }],
                view: (v, p) => {
                    const r = release(v), T = 90, x = t => 40 + Math.min(T, t) / T * 370, y = s => 118 - s * 100, end = r.d + r.u, step = r.share < 1 && !r.early ? v.bake : end;
                    const shape = `M${x(0)} ${y(0)}V${y(r.share)}H${x(step)}${step < end ? `V${y(1)}H${x(end)}` : ''}V${y(0)}Z`, left = r.budget - r.spent, over = left < 0, pct = Math.min(100, r.spent / r.budget * 100);
                    const s = `<path d="M40 18V118H410" fill="none" stroke="var(--ink-soft)"/><path d="${shape}" fill="#cf4f40" opacity=".55"/><path d="M${x(r.d)} 12V118" stroke="var(--ink)" stroke-dasharray="4 4"/><text x="${x(r.d) + 4}" y="14" font-size="12" fill="var(--ink)">${p(['noticed', 'চোখে পড়ল'])} ${r.d}</text><text x="${x(end)}" y="134" text-anchor="${end > 60 ? 'end' : 'middle'}" font-size="12" fill="var(--ink)">${p(['undone', 'ফেরানো হলো'])} ${end} min</text><text x="35" y="24" text-anchor="end" font-size="11" fill="var(--ink-soft)">100%</text><text x="35" y="121" text-anchor="end" font-size="11" fill="var(--ink-soft)">0%</text>`;
                    return `<p style="margin:0"><b>${p(['One bad release: share of users hurt over time', 'একটি খারাপ release: কত ভাগ ব্যবহারকারী কতক্ষণ ভুগলেন'])}</b></p><svg viewBox="0 0 420 140" width="100%" role="img" aria-label="${p(['Users hurt over time', 'সময়ের সঙ্গে ক্ষতিগ্রস্ত ব্যবহারকারী'])}">${s}</svg>${v.canary < 100 && !r.early ? `<p style="margin:.2rem 0;color:var(--lab-bad)"><b>${p(['You showed it to everyone before the problem was noticed.', 'সমস্যা চোখে পড়ার আগেই সবাইকে দেখিয়ে ফেলেছেন।'])}</b></p>` : ''}<p style="margin:.5rem 0 .2rem"><b>${p(['Budget used', 'Budget খরচ'])}: ${r.spent.toFixed(1)} / ${r.budget.toFixed(1)} min${over ? ' · ' + p(['promise broken', 'কথা রাখা গেল না']) : ''}</b></p><div style="height:18px;border-radius:9px;background:var(--line);overflow:hidden"><div style="height:100%;width:${pct}%;background:${over ? '#cf4f40' : 'var(--accent)'}"></div></div><p style="margin:.4rem 0 0;font-size:.88rem;color:var(--ink-soft)">${r.bad} ${p(['bad releases', 'টি খারাপ release'])} × ${r.each.toFixed(1)} ${p(['full-outage minutes each. Simplified: other failures are not counted.', 'মিনিট পূর্ণ বিভ্রাটের সমান। সরল হিসাব: অন্য সমস্যা ধরা হয়নি।'])}</p>`;
                },
                tasks: [
                    { text: ['Customers still phone you (45 min) and there are at least 20 releases. Keep the 99.9% promise anyway', 'এখনো গ্রাহকই ফোন করেন (৪৫ মিনিট), মাসে অন্তত ২০টি release। তবু ৯৯.৯% কথা রাখুন'], hint: ['Show it to a small group first, and wait at least as long as it takes to notice.', 'আগে ছোট একটি দলকে দেখান, আর চোখে পড়তে যত সময় লাগে অন্তত তত অপেক্ষা করুন।'], check: v => { const r = release(v); return v.slo === '99.9' && v.detect === 'call' && v.count >= 20 && r.spent <= r.budget; } },
                    { text: ['Nobody wants to wait 45 minutes. With a wait of 10 minutes or less, use at most a quarter of the budget', 'কেউ ৪৫ মিনিট অপেক্ষা করতে চান না। ১০ মিনিট বা কম অপেক্ষায় budget-এর সর্বোচ্চ চার ভাগের এক ভাগ খরচ করুন'], hint: ['The wait must still be longer than the time to notice. So notice faster.', 'অপেক্ষা তবু চোখে পড়ার সময়ের চেয়ে বেশি হতে হবে। তাই আরও দ্রুত জানতে হবে।'], check: v => { const r = release(v); return v.slo !== '99.5' && v.count >= 20 && v.bake <= 10 && r.spent <= r.budget / 4; } },
                    { text: ['Now release 60 times a month and promise 99.95%', 'এবার মাসে ৬০টি release, আর কথা দিন ৯৯.৯৫%'], hint: ['The budget is 21.6 minutes. Small group, fast alert, fast way back.', 'Budget ২১.৬ মিনিট। ছোট দল, দ্রুত alert, দ্রুত ফেরার পথ।'], check: v => { const r = release(v); return v.slo === '99.95' && v.count === 60 && r.spent <= r.budget; } }],
                solution: [{ canary: 10, bake: 45 }, { canary: 10, bake: 10, detect: 'alert', undo: 'switch' }, { slo: '99.95', count: 60, canary: 10, bake: 10, detect: 'alert', undo: 'switch' }],
                after: ['Three times as many releases with a stricter promise, and still money in the bank. Fewer releases would have been the wrong cure, since each one becomes larger and harder to undo. A very small canary has a limit too: with few visitors, errors take longer to show.', 'তিন গুণ release, আরও কড়া প্রতিশ্রুতি, তবু budget বাকি। Release কমানো ভুল চিকিৎসা হতো, কারণ তখন প্রতিটি বড় হয়, ফেরানোও কঠিন হয়। খুব ছোট canary-রও সীমা আছে: ব্যবহারকারী কম হলে error দেখা দিতে সময় বেশি লাগে।'] },
        { id: 'pipeline-planner', type: 'code', minutes: 45, title: ['Write the planner inside a CI/CD tool', 'CI/CD tool-এর ভেতরের planner লিখুন'],
 goal: ['A practice pipeline has jobs that need other jobs. Work out when each job starts, how long the whole run takes, and which jobs are skipped after a failure.', 'অনুশীলনের pipeline-এ কিছু job অন্য job-এর ওপর নির্ভর করে। কোন job কখন শুরু হয়, পুরো run কত সময় নেয়, আর ব্যর্থতার পর কোনগুলো বাদ যায় বের করুন।'],
 learn: ['A job starts when the last job it needs has ended. Jobs that do not wait for each other run at the same time. If a needed job failed or was skipped, the job is skipped. A circle of needs can never start.', 'যে job-গুলো দরকার তার শেষটি শেষ হলে job শুরু হয়। যারা একে অন্যের অপেক্ষা করে না তারা একসঙ্গে চলে। দরকারি job ব্যর্থ বা বাদ হলে এটিও বাদ। নির্ভরতার বৃত্ত কখনো শুরু হতে পারে না।'],
 after: ['The total time is the longest chain, not the sum. To speed up a pipeline, shorten a job on that chain; other jobs do not matter.', 'মোট সময় হলো সবচেয়ে লম্বা chain, যোগফল নয়। Pipeline দ্রুত করতে ওই chain-এর job ছোট করুন, অন্যগুলোতে লাভ নেই।'],
 fn: 'plan', starter: `// jobs: { name: { needs: [names], minutes, fails: true? } }
// Return { start: { name: minute }, skipped: [names, A to Z], minutes: end of the last job that ran }
// or { error: 'circle' } when jobs wait for each other.
function plan(jobs) {
  return { start: {}, skipped: [], minutes: 0 };
}`,
 solution: `function plan(jobs) {
  const start = {}, end = {}, skipped = [], bad = new Set();
  let left = Object.keys(jobs);
  while (left.length) {
    const ready = left.filter(n => jobs[n].needs.every(x => !left.includes(x)));
    if (!ready.length) return { error: 'circle' };
    for (const n of ready) {
      if (jobs[n].needs.some(x => bad.has(x))) { skipped.push(n); bad.add(n); continue; }
      start[n] = Math.max(0, ...jobs[n].needs.map(x => end[x]));
      end[n] = start[n] + jobs[n].minutes;
      if (jobs[n].fails) bad.add(n);
    }
    left = left.filter(n => !ready.includes(n));
  }
  return { start, skipped: skipped.sort(), minutes: Math.max(0, ...Object.values(end)) };
}`,
 tests: [
 { args: [{ lint: { needs: [], minutes: 1 }, test: { needs: [], minutes: 4 }, build: { needs: ['lint', 'test'], minutes: 3 }, deploy: { needs: ['build'], minutes: 2 } }], want: { start: { lint: 0, test: 0, build: 4, deploy: 7 }, skipped: [], minutes: 9 }, label: ['Lint and test run together: 9 minutes, not 10', 'Lint ও test একসঙ্গে: ৯ মিনিট, ১০ নয়'] },
 { args: [{ deploy: { needs: ['build'], minutes: 2 }, build: { needs: ['test'], minutes: 3 }, test: { needs: [], minutes: 4 } }], want: { start: { test: 0, build: 4, deploy: 7 }, skipped: [], minutes: 9 }, label: ['The order in the file does not matter', 'File-এ লেখার ক্রমে কিছু যায় আসে না'] },
 { args: [{ test: { needs: [], minutes: 4, fails: true }, docs: { needs: [], minutes: 6 }, build: { needs: ['test'], minutes: 3 }, deploy: { needs: ['build', 'docs'], minutes: 2 } }], want: { start: { test: 0, docs: 0 }, skipped: ['build', 'deploy'], minutes: 6 }, label: ['A failed test stops build and deploy, not docs', 'Test ব্যর্থ হলে build ও deploy থামে, docs নয়'] },
 { args: [{ a: { needs: ['b'], minutes: 1 }, b: { needs: ['a'], minutes: 1 }, c: { needs: [], minutes: 1 } }], want: { error: 'circle' }, label: ['Two jobs wait for each other', 'দুটি job একে অন্যের অপেক্ষায়'] }] },
        { id: 'burn-alert', type: 'code', minutes: 45, title: ['An alert that does not cry wolf', 'অকারণে চিৎকার করে না এমন alert'],
 goal: ['A made-up shop promises that 99.9% of requests succeed in 30 days. The old alert woke people for every small spike. Write a better one.', 'কাল্পনিক দোকান কথা দেয় ৩০ দিনে ৯৯.৯% request সফল হবে। পুরোনো alert ছোট ঝামেলাতেও মানুষকে জাগাত। ভালো একটি লিখুন।'],
 learn: ['Burn rate = share of failed requests ÷ allowed share. At rate 1 the budget lasts exactly 30 days. Page a person only when a long window and a short window both burn fast: the long one shows it matters, the short one shows it is still happening.', 'Burn rate = ব্যর্থ request-এর অংশ ÷ অনুমোদিত অংশ। Rate 1 হলে budget ঠিক ৩০ দিন চলে। লম্বা ও ছোট দুটি window-ই দ্রুত পুড়লে তবেই মানুষকে ডাকুন: লম্বাটি বলে এটি গুরুত্বপূর্ণ, ছোটটি বলে এখনো চলছে।'],
 after: ['Google’s SRE workbook recommends this multi-window idea. The exact numbers are a choice for your team.', 'Google-এর SRE workbook এই একাধিক window-এর ধারণা দেয়। ঠিক সংখ্যা কত হবে তা আপনার দলের সিদ্ধান্ত।'],
 fn: 'alarm', starter: `// minutes: one entry per minute, oldest first: { ok, bad }
// slo: 0.999
// long window: last 60 minutes, short window: last 5 minutes
// Return { long, short, action } with burn rates rounded to 1 decimal.
//  action 'page'   if both rates (before rounding) are at least 14.4
//         'ticket' if both are at least 3
//         'none'   otherwise. No traffic in a window means rate 0.
function alarm(minutes, slo) {
  return { long: 0, short: 0, action: 'none' };
}`,
 solution: `function alarm(minutes, slo) {
  const rate = n => {
    const part = minutes.slice(-n), bad = part.reduce((s, m) => s + m.bad, 0), all = bad + part.reduce((s, m) => s + m.ok, 0);
    return all ? bad / all / (1 - slo) : 0;
  };
  const long = rate(60), short = rate(5), both = Math.min(long, short) + 1e-9;
  const round = x => Math.round(x * 10) / 10;
  return { long: round(long), short: round(short), action: both >= 14.4 ? 'page' : both >= 3 ? 'ticket' : 'none' };
}`,
 tests: [
 { args: [[{ok:1000,bad:1},{ok:1000,bad:1},{ok:1000,bad:1},{ok:1000,bad:1},{ok:1000,bad:1},{ok:1000,bad:1}], 0.999], want: { long: 1, short: 1, action: 'none' }, label: ['One bad request in a thousand: the budget lasts the month', 'হাজারে একটি ব্যর্থ: budget মাসজুড়ে চলে'] },
 { args: [[{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:980,bad:20},{ok:980,bad:20},{ok:980,bad:20},{ok:980,bad:20},{ok:980,bad:20}], 0.999], want: { long: 10, short: 20, action: 'ticket' }, label: ['It started five minutes ago: make a ticket first', 'পাঁচ মিনিট আগে শুরু: আগে ticket'] },
 { args: [[{ok:970,bad:30},{ok:970,bad:30},{ok:970,bad:30},{ok:970,bad:30},{ok:970,bad:30},{ok:970,bad:30},{ok:970,bad:30},{ok:970,bad:30},{ok:970,bad:30},{ok:970,bad:30},{ok:970,bad:30},{ok:970,bad:30}], 0.999], want: { long: 30, short: 30, action: 'page' }, label: ['Fast for long enough: wake someone', 'যথেষ্ট সময় ধরে দ্রুত: কাউকে জাগান'] },
 { args: [[{ok:950,bad:50},{ok:950,bad:50},{ok:950,bad:50},{ok:950,bad:50},{ok:950,bad:50},{ok:950,bad:50},{ok:950,bad:50},{ok:950,bad:50},{ok:950,bad:50},{ok:950,bad:50},{ok:950,bad:50},{ok:950,bad:50},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0}], 0.999], want: { long: 35.3, short: 0, action: 'none' }, label: ['Already over: let people sleep', 'শেষ হয়ে গেছে: মানুষ ঘুমাক'] },
 { args: [[{ok:0,bad:1000},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0},{ok:1000,bad:0}], 0.999], want: { long: 0, short: 0, action: 'none' }, label: ['Trouble older than an hour is not in the window', 'এক ঘণ্টার বেশি পুরোনো ঝামেলা window-এর বাইরে'] },
 { args: [[{ok:0,bad:0},{ok:0,bad:0},{ok:0,bad:0},{ok:0,bad:0},{ok:0,bad:0}], 0.999], want: { long: 0, short: 0, action: 'none' }, label: ['No traffic must not give NaN', 'Request না থাকলে NaN আসবে না'] }] }
    ]
    });
}
