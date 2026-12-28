// What a learner does in a roadmap topic that has no page of its own under cpp-lesson.html: a short explanation, the matching
// lessons of the other careers (same platform, same progress) and one small task. Text pairs are [English, Bangla].
// `lessons` are '<sector>/<lesson>' ids; PATH_LESSON_TITLES holds their titles. scripts/test-path-content.cjs checks both.
const PATH_TOPICS = {
    'backend.rest': { idea: [['A REST API gives every thing an address, such as /books/7, and uses a few fixed verbs on it: GET reads, POST creates, PUT or PATCH changes, DELETE removes. Because everybody follows the same shape, a stranger can guess half of your API.', 'REST API-তে প্রতিটি জিনিসের একটি ঠিকানা থাকে, যেমন /books/7। আর সেখানে কয়েকটি নির্দিষ্ট কাজ করা যায়: GET পড়ে, POST নতুন বানায়, PUT বা PATCH বদলায়, DELETE মুছে দেয়। সবাই একই নিয়ম মানেন বলে অচেনা কেউও আপনার API-র অনেকটা আন্দাজ করতে পারেন।'], ['The server must check every input itself. The page in the browser can be skipped by anyone who sends a request by hand.', 'বাইরে থেকে আসা সব তথ্য সার্ভারকে নিজেই যাচাই করতে হয়। কারণ যে কেউ ব্রাউজারের পেজ বাদ দিয়ে সরাসরি রিকোয়েস্ট পাঠাতে পারেন।']],
        lessons: ['backend/resources-methods', 'backend/status-codes', 'backend/safe-idempotent', 'backend/allow-list', 'backend/helpful-errors', 'backend/pagination'],
        task: ['Write the contract of an API for a small bus company: five endpoints, each with an example answer and one error.', 'ছোট একটি বাস কোম্পানির API-র নিয়ম লিখুন: পাঁচটি endpoint, প্রতিটির একটি উত্তরের উদাহরণ আর একটি error।'] },
    'backend.auth': { idea: [['Authentication answers “who are you?”, for example with a password. The server never keeps the password itself, only a slow, salted hash of it, so that a stolen database does not give the passwords away.', 'Authentication মানে আপনি কে, তা প্রমাণ করা, যেমন পাসওয়ার্ড দিয়ে। সার্ভার আসল পাসওয়ার্ড কখনো রাখে না। রাখে তার salt দেওয়া ধীর একটি hash। তাই ডেটাবেস চুরি হলেও পাসওয়ার্ড সরাসরি বেরিয়ে আসে না।'], ['Knowing who somebody is does not yet mean they may do everything. Check the owner on the server for every single record.', 'কেউ কে তা জানা মানেই তিনি সব করতে পারবেন, তা নয়। প্রতিটি তথ্যের মালিক কে, সার্ভারে প্রতিবার যাচাই করতে হয়।']],
        lessons: ['backend/who-may', 'backend/password-hashing', 'backend/check-owner', 'fullstack/page-helps-server-decides'],
        task: ['Take one page you use that needs sign in. List three requests it sends, and write for each what the server has to check.', 'Sign in লাগে এমন একটি সাইট বেছে নিন। সেটি পাঠায় এমন তিনটি রিকোয়েস্ট লিখুন। প্রতিটিতে সার্ভারের কী যাচাই করা দরকার, তা-ও লিখুন।'] },
    'backend.delivery': { idea: [['A service is finished when it runs for other people, not when it runs on your laptop. For that it needs tests from the outside, settings outside the code, and a way back when a release goes wrong.', 'আপনার ল্যাপটপে চললেই একটি সেবা শেষ হয় না, অন্যদের জন্য চললে তবেই শেষ। তার জন্য লাগে বাইরে থেকে করা test, কোডের বাইরে রাখা settings, আর নতুন version-এ সমস্যা হলে আগেরটিতে ফেরার উপায়।']],
        lessons: ['backend/api-tests', 'backend/config-secrets', 'backend/migrations', 'backend/logs-health', 'cloud/release-safely'],
        task: ['Write the ten lines you would follow to release a change on a Thursday evening, with the way back as line ten.', 'বৃহস্পতিবার সন্ধ্যায় একটি পরিবর্তন অনলাইনে দিতে কী কী করবেন, দশ লাইনে লিখুন। শেষ লাইনে থাকবে সমস্যা হলে কীভাবে ফিরবেন।'] },
    'spring.services': { idea: [['Spring Boot starts a web server for you and connects the parts of your program. You write three kinds of class: a controller that receives requests, a service that holds the rules, and a repository that talks to the database.', 'Spring Boot আপনার হয়ে ওয়েব সার্ভার চালু করে আর প্রোগ্রামের অংশগুলো জুড়ে দেয়। আপনি মূলত তিন ধরনের class লেখেন: controller রিকোয়েস্ট নেয়, service নিয়মগুলো রাখে, আর repository ডেটাবেসের সঙ্গে কথা বলে।'], ['You do not write new BookService() yourself. The controller asks for it in its constructor and Spring hands it over. This is dependency injection. In a test you can hand over a false one, so the rule can be tested without a database.', 'new BookService() আপনাকে লিখতে হয় না। Controller তার constructor-এ জিনিসটি চায়, আর Spring সেটি দিয়ে দেয়। এর নাম dependency injection। Test করার সময় আসলটির জায়গায় বানানো একটি দেওয়া যায়, তাই ডেটাবেস ছাড়াই নিয়মটি পরীক্ষা করা যায়।']],
        code: `@RestController
@RequestMapping("/books")
class BookController {
    private final BookService service;
    BookController(BookService service) { this.service = service; }

    @GetMapping("/{id}")
    ResponseEntity<Book> one(@PathVariable long id) {
        return service.find(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
}

@Service
class BookService {
    private final BookRepository books;
    BookService(BookRepository books) { this.books = books; }
    Optional<Book> find(long id) { return books.findById(id); }
}`, note: ['GET /books/7 gives the book with status 200, or 404 when there is none. The controller holds no rule and the service knows nothing about HTTP.', 'GET /books/7 চাইলে বইটি আসবে, সঙ্গে 200। বইটি না থাকলে আসবে 404। খেয়াল করুন, controller-এ কোনো নিয়ম নেই, আর service HTTP নিয়ে কিছুই জানে না।'],
        lessons: ['backend/request-response', 'backend/handlers-middleware', 'backend/helpful-errors', 'backend/config-secrets'], links: [['Spring: Building a RESTful Web Service', 'https://spring.io/guides/gs/rest-service']],
        task: ['Follow the official guide until the first address answers. Then move the logic out of the controller into a service class.', 'Spring-এর নিজের গাইড দেখে প্রথম ঠিকানাটি চালু করুন। তারপর controller-এর ভেতরের কাজটুকু একটি service class-এ সরিয়ে নিন।'] },
    'auth.identity': { idea: [['HTTP forgets you after each request. So after sign in the server gives the browser something to show next time: a session id that the server looks up, or a signed token that carries the facts in itself.', 'প্রতিটি রিকোয়েস্টের পরে HTTP আপনাকে ভুলে যায়। তাই sign in-এর পরে সার্ভার ব্রাউজারকে কিছু একটা দেয়, যা পরেরবার দেখাতে হয়। সেটি হতে পারে একটি session id, যা সার্ভার নিজের খাতায় মিলিয়ে দেখে। অথবা সই করা একটি token, যার ভেতরেই তথ্য থাকে।'], ['A session can be ended at once. A token stays valid until its time is over, so it should be short-lived. Permissions come after that: a role says what kind of user you are, ownership says which records are yours.', 'Session চাইলে সঙ্গে সঙ্গে বন্ধ করা যায়। Token তার মেয়াদ শেষ না হওয়া পর্যন্ত চলে, তাই মেয়াদ কম রাখতে হয়। এরপর আসে অনুমতি: role বলে আপনি কী ধরনের ব্যবহারকারী, আর মালিকানা বলে কোন তথ্যগুলো আপনার।']],
        lessons: ['backend/sessions-tokens', 'fullstack/cookies', 'backend/who-may', 'database/least-privilege'],
        task: ['Open the browser tools on a site where you are signed in and find its cookie. Which of HttpOnly, Secure and SameSite are set, and what does each prevent?', 'আপনি sign in করা আছেন এমন একটি সাইটে ব্রাউজারের developer tools খুলে cookie-টি খুঁজুন। HttpOnly, Secure আর SameSite, এর কোনগুলো দেওয়া আছে? প্রতিটি কী ঠেকায়?'] },
    'orm.mapping': { idea: [['An ORM turns table rows into objects and back, so that you write book.getAuthor() in place of a JOIN. That saves a lot of repeated code.', 'ORM table-এর row-কে object বানায়, আবার object-কে row বানায়। তাই JOIN না লিখে book.getAuthor() লিখলেই চলে। এতে বারবার একই কোড লিখতে হয় না।'], ['The price is that SQL becomes invisible. A loop over 100 books that asks each one for its author may send 101 queries. Switch on the SQL log and look.', 'এর বদলে SQL চোখের আড়ালে চলে যায়। ১০০টি বইয়ের loop-এ প্রতিটির লেখকের নাম চাইলে ১০১টি query চলে যেতে পারে। তাই SQL log চালু করে নিজের চোখে দেখুন।']],
        code: `// 1 query for the books, then 1 more for every author: 101 queries
for (Book b : bookRepository.findAll())
    System.out.println(b.getTitle() + " " + b.getAuthor().getName());

// 1 query in total
@Query("select b from Book b join fetch b.author")
List<Book> findAllWithAuthor();`, note: ['This is the N+1 problem. The second version asks for the authors together with the books.', 'এর নাম N+1 সমস্যা। দ্বিতীয় কোডে বইয়ের সঙ্গেই লেখকদের নাম একবারে চলে আসে।'],
        lessons: ['backend/constraints-n1', 'backend/joins', 'fullstack/row-to-response', 'backend/migrations'],
        task: ['Take any query from your last database project and write the class that would hold its result. What happens to a missing value?', 'আপনার আগের ডেটাবেস প্রজেক্ট থেকে একটি query নিন। তার ফল রাখার জন্য একটি class লিখুন। কোনো ঘর খালি (NULL) থাকলে কী হবে?'] },
    'testing.integration': { idea: [['A unit test checks one rule alone and runs in milliseconds. An integration test checks that parts fit together: your code, the real database, the real web layer.', 'Unit test একটি নিয়মকে আলাদা করে পরীক্ষা করে, আর খুব দ্রুত চলে। Integration test দেখে অংশগুলো একসঙ্গে ঠিকমতো কাজ করে কি না: আপনার কোড, আসল ডেটাবেস আর ওয়েবের অংশ।'], ['Write many of the first kind and fewer of the second. Unit tests cannot see a wrong column name; integration tests are too slow for every small case.', 'প্রথম ধরনের test বেশি লিখুন, দ্বিতীয়টি কম। Column-এর নাম ভুল হলে unit test তা ধরতে পারে না। আবার ছোট ছোট সব কিছুর জন্য integration test লিখলে অনেক সময় লাগে।']],
        lessons: ['qa/test-levels', 'backend/api-tests', 'qa/negative-api-tests', 'qa/api-state-data', 'fullstack/e2e-tests'],
        task: ['Choose one rule of a project of yours. Write one unit test for it and one integration test, and note what only the second one could find.', 'নিজের প্রজেক্টের একটি নিয়ম বেছে নিন। তার জন্য একটি unit test আর একটি integration test লিখুন। কোন ভুলটি শুধু দ্বিতীয়টি ধরতে পারে, লিখে রাখুন।'] },
    'docker.containers': { idea: [['An image is a packed box: your program, its language and its libraries. A container is that box while it runs. So “it works on my computer” becomes “it works wherever the box runs”.', 'Image হলো প্যাক করা একটি বাক্স: ভেতরে আপনার প্রোগ্রাম, তার ভাষা আর library। সেই বাক্স যখন চলে, তখন তাকে বলে container। তাই “আমার কম্পিউটারে তো চলে” কথাটি হয়ে যায় “যেখানেই চালাও, একইভাবে চলবে”।'], ['A container forgets everything when it is removed. Data that must stay belongs in a volume or in a database outside.', 'Container মুছে দিলে তার ভেতরের সব তথ্যও চলে যায়। যে তথ্য থাকা দরকার, তা রাখতে হয় volume-এ বা বাইরের ডেটাবেসে।']],
        lessons: ['cloud/image-container', 'cloud/layers-cache', 'cloud/volumes-compose', 'cloud/small-safe-image'],
        task: ['Pack a small program of yours in an image. Then change one line of code and see which layers are built again.', 'নিজের ছোট একটি প্রোগ্রাম image-এ প্যাক করুন। তারপর কোডের একটি লাইন বদলে দেখুন কোন layer-গুলো আবার তৈরি হয়।'] },
    'cloud.aws': { idea: [['Cloud means renting computers, storage and networks by the hour in place of buying them. In AWS, EC2 is a computer, S3 keeps files, RDS runs a database, and IAM decides who may touch what.', 'Cloud মানে কম্পিউটার, storage আর network না কিনে ঘণ্টা হিসেবে ভাড়া নেওয়া। AWS-এ EC2 হলো কম্পিউটার, S3 ফাইল রাখে, RDS ডেটাবেস চালায়, আর কে কোথায় হাত দিতে পারবে তা ঠিক করে IAM।'], ['The bill follows what you leave switched on. Set a budget alert on the first day, before you create anything.', 'যা চালু রেখে দেবেন, তার বিল আসতেই থাকবে। তাই কিছু বানানোর আগে, প্রথম দিনেই budget alert দিয়ে রাখুন।']],
        lessons: ['cloud/service-models', 'cloud/regions-zones', 'cloud/shared-duty', 'cloud/scale-and-cost', 'cloud/read-policy', 'cloud/storage-kinds'],
        task: ['Draw where the parts of your last project would run in the cloud. Write next to each who repairs it at night: you or the provider.', 'আপনার শেষ প্রজেক্টের কোন অংশ cloud-এর কোথায় চলবে, এঁকে দেখান। প্রতিটির পাশে লিখুন, রাতে নষ্ট হলে কে ঠিক করবেন: আপনি, নাকি cloud কোম্পানি।'] },
    'delivery.pipelines': { idea: [['A pipeline is a list of steps that a clean machine runs for every change: build, test, package, release. People forget steps, the pipeline does not.', 'Pipeline হলো কাজের একটি তালিকা, যা প্রতিটি পরিবর্তনের পরে পরিষ্কার একটি কম্পিউটার নিজে নিজে করে: build, test, প্যাক, release। মানুষ ধাপ ভুলে যায়, pipeline ভোলে না।'], ['CI means that every change is built and tested at once. CD means that a change that passed can go out safely at any time.', 'CI মানে প্রতিটি পরিবর্তন সঙ্গে সঙ্গে build আর test হয়। CD মানে যেটি পাস করেছে, সেটি যেকোনো সময় নিরাপদে অনলাইনে দেওয়া যায়।']],
        lessons: ['cloud/ci-first', 'cloud/build-once', 'cloud/release-safely', 'fullstack/ci-cd', 'qa/ci-gate'],
        task: ['Add a pipeline to one repository that runs your tests on every push. Break a test on purpose and watch it stop.', 'একটি repository-তে pipeline যোগ করুন, যা প্রতিটি push-এ আপনার test চালাবে। তারপর ইচ্ছা করে একটি test ভেঙে দেখুন, সেটি আটকায় কি না।'] },
    'scaling.cache': { idea: [['A cache keeps an answer that was slow to work out, so that the next person gets it at once. Redis is a common place for it, because it keeps data in memory.', 'যে উত্তর বের করতে সময় লাগে, cache সেটি জমা রাখে, যাতে পরের জন সঙ্গে সঙ্গে পান। এর জন্য Redis খুব চলে, কারণ এটি তথ্য মেমোরিতে রাখে।'], ['Before you add one, ask three questions: what is the key, how long may the answer be old, and what deletes it when the data changes?', 'Cache বসানোর আগে তিনটি প্রশ্ন করুন: key কী হবে, উত্তরটি কতক্ষণ পুরোনো হলেও চলবে, আর তথ্য বদলালে কে এটি মুছবে?']],
        lessons: ['backend/caching', 'backend/bottleneck', 'backend/rate-limits'],
        task: ['Find one slow answer in a project of yours. Measure it, cache it for a minute, and measure again.', 'নিজের প্রজেক্টে ধীর একটি উত্তর খুঁজুন। সময় মাপুন, এক মিনিটের জন্য cache করুন, তারপর আবার মাপুন।'] },
    'operations.logs': { idea: [['Three things tell you what a running program does. Metrics say how much and how fast. Logs say what happened. Traces follow one request through all the parts.', 'চালু প্রোগ্রামের ভেতরে কী হচ্ছে, তা তিনটি জিনিস থেকে জানা যায়। Metric বলে কত আর কত দ্রুত। Log বলে কী ঘটেছে। Trace একটি রিকোয়েস্ট কোন কোন অংশ ঘুরে গেল, তা দেখায়।'], ['An alarm should ring only when a person must do something now. If everything rings, nobody listens.', 'Alarm তখনই বাজা উচিত, যখন কাউকে এখনই কিছু করতে হবে। সব সময় বাজলে কেউ আর কান দেন না।']],
        lessons: ['cloud/three-signals', 'cloud/golden-alerts', 'cloud/slo-budget', 'backend/logs-health', 'fullstack/request-id'],
        task: ['Add one line of log to a project for every request: time, address, status and duration. Then answer from it: which address is slowest?', 'প্রজেক্টে প্রতিটি রিকোয়েস্টের জন্য এক লাইন log রাখুন: সময়, ঠিকানা, status আর কতক্ষণ লাগল। তারপর log দেখে বলুন, কোন ঠিকানাটি সবচেয়ে ধীর।'] },
    'design.systems': { idea: [['System design means choosing parts and saying what each choice costs. Start with numbers: how many people, how many requests a second, how much data in a year. One server is often enough.', 'System design মানে কোন কোন অংশ নেবেন তা ঠিক করা, আর প্রতিটির বিনিময়ে কী ছাড়তে হচ্ছে তা জানা। শুরু করুন সংখ্যা দিয়ে: কতজন ব্যবহার করবেন, সেকেন্ডে কত রিকোয়েস্ট, বছরে কত তথ্য। অনেক সময় একটি সার্ভারই যথেষ্ট।'], ['Every extra part can fail. So ask of each box in your drawing: what happens to the user when this one is gone?', 'বাড়তি প্রতিটি অংশই নষ্ট হতে পারে। তাই ছবির প্রতিটি ঘর নিয়ে ভাবুন: এটি না থাকলে ব্যবহারকারীর কী হবে?']],
        lessons: ['backend/monolith-services', 'backend/bottleneck', 'backend/job-queues', 'backend/outbox', 'database/replication-failover', 'database/partition-shard'],
        task: ['Design a result website that 200,000 students open in the same ten minutes. What do you prepare the day before?', 'একই দশ মিনিটে ২ লাখ শিক্ষার্থী ফল দেখবেন, এমন একটি ওয়েবসাইটের নকশা করুন। আগের দিনই কী কী তৈরি রাখবেন?'] },
    'python.basics': { idea: [['Python reads almost like English and has no braces: the spaces at the start of a line show what belongs together. You need no type names, but the types are still there, and "5" + 5 is an error.', 'Python পড়তে অনেকটা ইংরেজির মতো। এতে {} নেই, লাইনের শুরুর ফাঁকা জায়গা দেখেই বোঝা যায় কোনটি কার ভেতরে। Type-এর নাম লিখতে হয় না, তবে type ঠিকই থাকে। তাই "5" + 5 লিখলে error আসে।'], ['Four collections cover most work: a list keeps an order, a dict finds a value by its key, a set holds each thing once, a tuple does not change.', 'চারটি collection দিয়েই বেশির ভাগ কাজ হয়ে যায়: list ক্রম ধরে রাখে, dict-এ key দিয়ে মান খোঁজা যায়, set-এ একই জিনিস দুবার থাকে না, আর tuple বদলানো যায় না।']],
        code: `def count_words(text):
    counts = {}
    for word in text.lower().split():
        counts[word] = counts.get(word, 0) + 1
    return counts

result = count_words("Tea milk tea sugar milk tea")
for word, n in sorted(result.items(), key=lambda pair: -pair[1]):
    print(word, n)
# tea 3
# milk 2
# sugar 1`, note: ['counts.get(word, 0) gives 0 the first time a word appears, so there is no error for a new word.', 'কোনো শব্দ প্রথমবার এলে counts.get(word, 0) থেকে 0 পাওয়া যায়। তাই নতুন শব্দেও error আসে না।'],
        lessons: ['data-engineering/python-for-data', 'data-science/pandas-start', 'data-science/types-missing'], links: [['The Python Tutorial', 'https://docs.python.org/3/tutorial/']],
        task: ['Write a script that reads a text file and prints its ten most frequent words. What should happen when the file does not exist?', 'একটি script লিখুন, যা একটি লেখার ফাইল পড়ে সবচেয়ে বেশি আসা দশটি শব্দ দেখাবে। ফাইলটি না থাকলে কী হওয়া উচিত?'] },
    'ai.apis': { idea: [['A model API is an ordinary web request: you send text and rules, you get text back, and you pay by tokens. A program cannot use loose text, so ask for JSON with a fixed shape.', 'Model-এর API একটি সাধারণ ওয়েব রিকোয়েস্ট: আপনি লেখা আর নিয়ম পাঠান, উত্তরে লেখা পান, আর token হিসেবে টাকা দেন। এলোমেলো লেখা প্রোগ্রামের কাজে লাগে না। তাই নির্দিষ্ট গঠনের JSON চাইতে হয়।'], ['Even then, check the answer before you use it. The shape can be right and the content wrong.', 'তারপরও ব্যবহারের আগে উত্তরটি যাচাই করুন। গঠন ঠিক থেকেও ভেতরের তথ্য ভুল হতে পারে।']],
        lessons: ['ai-automation/api-calls', 'llm-engineering/tokens-money', 'llm-engineering/json-output', 'llm-engineering/tool-calling', 'llm-engineering/fallbacks-limits'],
        task: ['Design the JSON for sorting support messages: which fields, which allowed values? Then write what your program does with a value that is not on the list.', 'সাহায্য চেয়ে আসা বার্তা ভাগ করার জন্য JSON-এর গঠন ঠিক করুন: কোন কোন ঘর, আর কী কী মান হতে পারে? তালিকায় নেই এমন মান এলে প্রোগ্রাম কী করবে, তা-ও লিখুন।'] },
    'ai.prompts': { idea: [['A good prompt is a good work order: the goal, the material, the limits and an example of a good result. What you leave open, the model guesses.', 'ভালো prompt মানে কাজের ভালো একটি নির্দেশ: কী চান, কী নিয়ে কাজ করবে, সীমা কোথায়, আর ভালো ফলের একটি উদাহরণ। যা বলে দেবেন না, model তা আন্দাজ করে নেবে।'], ['You cannot judge a prompt by one lucky answer. Keep a small set of real questions and run every new version on all of them.', 'একটি ভালো উত্তর দেখেই prompt ভালো বলা যায় না। আসল কিছু প্রশ্ন জমা রাখুন, আর prompt বদলালে সবগুলোতে আবার চালান।']],
        lessons: ['llm-engineering/clear-prompt', 'llm-engineering/few-shot', 'llm-engineering/data-and-rules', 'llm-engineering/test-set'],
        task: ['Write one prompt twice, once in one line and once with goal, limits and an example. Try both on five inputs and count the useful answers.', 'একই prompt দুইভাবে লিখুন: একবার এক লাইনে, আরেকবার লক্ষ্য, সীমা আর উদাহরণসহ। পাঁচটি লেখায় দুটিই চালান। কোনটিতে কয়টি কাজের উত্তর এল, গুনুন।'] },
    'ai.rag': { idea: [['A model knows nothing about your own documents. RAG looks for the matching passages first and gives them to the model with the question, like an exam with open books.', 'আপনার নিজের কাগজপত্র নিয়ে model কিছুই জানে না। RAG আগে মিল আছে এমন অংশগুলো খুঁজে বের করে, তারপর প্রশ্নের সঙ্গে সেগুলো model-কে দেয়। অনেকটা বই খুলে পরীক্ষা দেওয়ার মতো।'], ['When an answer is wrong, look at the search first. If the right passage was not found, no prompt can save the answer.', 'উত্তর ভুল হলে আগে খোঁজার অংশটি দেখুন। ঠিক অংশটি খুঁজেই না পেলে prompt বদলে লাভ নেই।']],
        lessons: ['llm-engineering/embedding-search', 'llm-engineering/rag-pipeline', 'llm-engineering/chunking', 'llm-engineering/hybrid-rerank', 'llm-engineering/cite-refuse', 'llm-engineering/where-it-broke'],
        task: ['Take a five-page document. Cut it into parts by hand, write five questions, and note for each question which part holds the answer.', 'পাঁচ পাতার একটি লেখা নিন। নিজের হাতে ভাগ ভাগ করুন, পাঁচটি প্রশ্ন লিখুন, আর কোন প্রশ্নের উত্তর কোন ভাগে আছে, তা লিখে রাখুন।'] },
    'ai.responsibility': { idea: [['Code from an AI is code from a stranger: read it, test it, and answer for it yourself. It can look tidy and still open a security hole.', 'AI-এর লেখা কোড মানে অচেনা কারও লেখা কোড। নিজে পড়ুন, পরীক্ষা করুন, কারণ দায় আপনারই। দেখতে গোছানো হলেও তাতে নিরাপত্তার ফাঁক থাকতে পারে।'], ['Send no names, passwords or private documents to a service unless you may. And let a person decide before anything that cannot be undone.', 'অনুমতি না থাকলে কোনো সেবায় মানুষের নাম, পাসওয়ার্ড বা ব্যক্তিগত কাগজ পাঠাবেন না। আর যে কাজ ফেরানো যায় না, তার আগে একজন মানুষের সম্মতি রাখুন।']],
        lessons: ['llm-engineering/untrusted-output', 'llm-engineering/injection-kinds', 'llm-engineering/least-agency', 'llm-engineering/human-approval', 'ai-automation/check-ai-output', 'data-science/privacy-ethics'],
        task: ['Ask an AI for a small function. Find one thing that is wrong, unsafe or untested in it, and repair it with a test.', 'AI-কে ছোট একটি function লিখতে বলুন। তাতে ভুল, অনিরাপদ বা পরীক্ষা করা হয়নি এমন একটি জায়গা খুঁজুন, আর test লিখে ঠিক করুন।'] }
};
// Titles and minutes of those lessons, copied from careers/sector-lessons/ so that the roadmap need not download whole careers.
const PATH_LESSON_TITLES = {
    "backend/resources-methods": ["Name things, then act on them","আগে জিনিসের নাম, তারপর কাজ",20],
    "backend/status-codes": ["Status codes tell the truth","Status code সত্যি কথা বলে",20],
    "backend/safe-idempotent": ["Can I send it again?","আবার পাঠালে সমস্যা হবে?",20],
    "backend/allow-list": ["Accept what you know, refuse the rest","যা চেনেন তা নিন, বাকি ফেরান",20],
    "backend/helpful-errors": ["400 or 422, and errors that help","400 না 422, আর কাজের এরর",15],
    "backend/pagination": ["Send a page, not the whole table","পুরো টেবিল নয়, এক পেজ পাঠান",20],
    "backend/who-may": ["Who are you, and may you do this?","আপনি কে, আর এটি কি আপনার করার কথা?",15],
    "backend/password-hashing": ["Store passwords so that nobody can read them","পাসওয়ার্ড এমনভাবে রাখুন, যেন কেউ পড়তে না পারে",20],
    "backend/check-owner": ["Check the owner every time","প্রতিবার দেখুন জিনিসটি কার",20],
    "fullstack/page-helps-server-decides": ["The page helps, the server decides","পেজ সাহায্য করে, সিদ্ধান্ত নেয় সার্ভার",15],
    "backend/api-tests": ["Test the API from outside","বাইরে থেকে API পরীক্ষা",25],
    "backend/config-secrets": ["Settings and secrets outside the code","সেটিং ও গোপন তথ্য কোডের বাইরে",15],
    "backend/migrations": ["Change the database step by step","ধাপে ধাপে ডেটাবেস বদলানো",20],
    "backend/logs-health": ["Logs, health checks and containers","লগ, health check ও container",25],
    "cloud/release-safely": ["Show it to five in a hundred first","আগে একশোজনে পাঁচজনকে দেখান",25],
    "backend/request-response": ["What happens when you open a page","একটি পেজ খুললে কী ঘটে",20],
    "backend/handlers-middleware": ["Router, handler and middleware","Router, handler ও middleware",25],
    "backend/sessions-tokens": ["Staying logged in: sessions and tokens","লগইন ধরে রাখা: session ও টোকেন",25],
    "fullstack/cookies": ["The login cookie and its three words","Login cookie আর তার তিনটি শব্দ",20],
    "database/least-privilege": ["Only what is needed: roles","যতটুকু দরকার: role",25],
    "backend/constraints-n1": ["Rules in the database, and the N+1 trap","ডেটাবেসের নিয়ম, আর N+1 ফাঁদ",25],
    "backend/joins": ["JOIN: put the tables together again","JOIN: টেবিলগুলো আবার জোড়া দিন",25],
    "fullstack/row-to-response": ["A row is not an answer","ডেটাবেসের row সরাসরি উত্তর নয়",20],
    "qa/test-levels": ["Levels: from one function to the whole system","স্তর: একটি ফাংশন থেকে পুরো সিস্টেম",20],
    "qa/negative-api-tests": ["Negative tests: what must not work","Negative test: যা চলা উচিত নয়",25],
    "qa/api-state-data": ["State, order and test data","অবস্থা, ক্রম আর টেস্ট ডেটা",20],
    "fullstack/e2e-tests": ["End-to-end tests for the paths that matter","জরুরি পথের end-to-end test",25],
    "cloud/image-container": ["The packed lunch: image and container","Image আর container: টিফিন বাক্সের গল্প",20],
    "cloud/layers-cache": ["A Dockerfile that builds in seconds","যে Dockerfile কয়েক সেকেন্ডেই build হয়",25],
    "cloud/volumes-compose": ["Keep the data, connect the parts","তথ্য বাঁচান, অংশগুলো জুড়ুন",25],
    "cloud/small-safe-image": ["Small, not root, and checked","ছোট, root ছাড়া, আর যাচাই করা",20],
    "cloud/service-models": ["How much do you want to do yourself?","কতটুকু কাজ নিজে করতে চান?",15],
    "cloud/regions-zones": ["Where does the cloud stand?","Cloud আসলে কোথায় দাঁড়িয়ে আছে?",20],
    "cloud/shared-duty": ["The lock is theirs, the key is yours","তালা তাদের, চাবি আপনার",15],
    "cloud/scale-and-cost": ["Grow by day, shrink at night","দিনে বাড়ুক, রাতে কমুক",20],
    "cloud/read-policy": ["Read a policy like a sentence","Policy পড়ুন একটি বাক্যের মতো",20],
    "cloud/storage-kinds": ["Shelf, disk or cabinet: three kinds of storage","তিন রকম storage, কোনটি কখন",20],
    "cloud/ci-first": ["A clean machine checks every push","প্রতিটি push পরীক্ষা করে পরিষ্কার একটি মেশিন",25],
    "cloud/build-once": ["Build once, deliver the same box everywhere","একবার build, সবখানে একই বাক্স",20],
    "fullstack/ci-cd": ["CI and CD: a robot that checks every change","CI ও CD: প্রতিটি বদল যাচাই করে দেয় যে রোবট",25],
    "qa/ci-gate": ["Tests that run by themselves","নিজে নিজে চলা টেস্ট",25],
    "backend/caching": ["Cache: remember the answer for a while","Cache: উত্তরটি কিছুক্ষণ মনে রাখা",25],
    "backend/bottleneck": ["Find the one thing that is slow","আসল ধীর জায়গাটি খুঁজুন",25],
    "backend/rate-limits": ["Rate limits: enough for people, not for robots","Rate limit: মানুষের জন্য যথেষ্ট, bot-এর জন্য নয়",20],
    "cloud/three-signals": ["Metrics, logs and traces","Metrics, logs আর traces",20],
    "cloud/golden-alerts": ["Four signals, and alarms worth waking for","চারটি সংকেত, আর ঘুম ভাঙানোর মতো সতর্কতা",20],
    "cloud/slo-budget": ["How much failure may you spend?","কতটুকু ব্যর্থতা খরচ করা যাবে?",25],
    "fullstack/request-id": ["One id through all layers","সব স্তরে একটি id",20],
    "backend/monolith-services": ["One app or many services?","একটি অ্যাপ, না অনেক সার্ভিস?",20],
    "backend/job-queues": ["Do it later: job queues","পরে করুন: job queue",25],
    "backend/outbox": ["The outbox: save and tell, together","Outbox: সেভ আর খবর দেওয়া একসঙ্গে",25],
    "database/replication-failover": ["Replication and failover","Replication ও failover",25],
    "database/partition-shard": ["Partitioning and sharding","Partitioning ও sharding",25],
    "data-engineering/python-for-data": ["Python that fails loudly","জোরে জানিয়ে থামে এমন Python",25],
    "data-science/pandas-start": ["pandas: tables in Python","pandas: Python-এ টেবিল",30],
    "data-science/types-missing": ["Types, dates and gaps","টাইপ, তারিখ ও ফাঁক",25],
    "ai-automation/api-calls": ["Talk to an API and read the answer","API-কে প্রশ্ন করা আর উত্তর বোঝা",25],
    "llm-engineering/tokens-money": ["Tokens: how a model reads and bills","টোকেন: মডেল কীভাবে পড়ে আর টাকা গোনে",20],
    "llm-engineering/json-output": ["Answers that a program can read","প্রোগ্রাম পড়তে পারে এমন উত্তর",25],
    "llm-engineering/tool-calling": ["The model asks, your program acts","মডেল চায়, কাজ করে আপনার প্রোগ্রাম",25],
    "llm-engineering/fallbacks-limits": ["When the model is slow, down or too dear","মডেল ধীর, বন্ধ বা বেশি দামি হলে",25],
    "llm-engineering/clear-prompt": ["A prompt like a good work order","ভালো কাজের নির্দেশের মতো প্রম্পট",20],
    "llm-engineering/few-shot": ["Show it: a few examples","দেখিয়ে দিন: কয়েকটি উদাহরণ",20],
    "llm-engineering/data-and-rules": ["Keep rules and material apart","নিয়ম আর উপকরণ আলাদা রাখুন",20],
    "llm-engineering/test-set": ["Thirty real questions","ত্রিশটি আসল প্রশ্ন",25],
    "llm-engineering/embedding-search": ["Embeddings: meaning as numbers","Embedding: সংখ্যায় মানে",20],
    "llm-engineering/rag-pipeline": ["RAG: an exam with open books","RAG: বই খুলে পরীক্ষা",25],
    "llm-engineering/chunking": ["Cut the text where the meaning ends","মানে যেখানে শেষ, সেখানেই কাটুন",20],
    "llm-engineering/hybrid-rerank": ["Two searches and a careful second look","দুই রকম খোঁজা, তারপর মন দিয়ে দেখা",25],
    "llm-engineering/cite-refuse": ["Show the source or say no","উৎস দেখান, না হলে “জানি না”",20],
    "llm-engineering/where-it-broke": ["Was it the search or the writing?","ভুল কোথায়: খোঁজায়, না লেখায়?",25],
    "llm-engineering/untrusted-output": ["Treat the answer like a stranger's input","উত্তরকে অচেনা মানুষের ইনপুট ভাবুন",20],
    "llm-engineering/injection-kinds": ["Orders hidden in the text","লেখার ভেতরে লুকানো আদেশ",25],
    "llm-engineering/least-agency": ["Give it the smallest power","সবচেয়ে কম ক্ষমতা দিন",20],
    "llm-engineering/human-approval": ["A person before the red button","লাল বোতামের আগে একজন মানুষ",20],
    "ai-automation/check-ai-output": ["Only known answers pass","শুধু চেনা উত্তরকেই যেতে দিন",20],
    "data-science/privacy-ethics": ["Data are people","ডেটা মানে মানুষ",20]
};
if (typeof module !== 'undefined') module.exports = { PATH_TOPICS, PATH_LESSON_TITLES };
