// Prepared answers: cloud, networks, embedded devices, games and blockchain.
export default [
{id:'docker',ask:['docker','docker container','container','docker virtual machine','docker vm','container virtual machine','container vm'],around:'cloud devops',
en:{first:`
@@kind concept
@@what
**Docker** packs a program together with everything it needs, such as libraries and settings, into an *image*. From this image you start *containers* that run in the same way on every machine with Docker.
@@basis
A cook sends you a recipe, but you have other pans and spices, and it tastes different. Now they send a sealed box with the finished sauce and all spices inside. You only warm it up. The box is the image, and each warmed portion is a container.
@@importance
"It works on my computer" is an old problem: another version of Python, a missing library. With an image the tester, the server and your colleague all run exactly the same package.
@@theory
- **Dockerfile:** the list of steps that builds the image.
- **Image:** the finished package. It is not changed any more.
- **Container:** a running copy of the image, separated from other programs.
- **Shared kernel:** containers use the kernel of the host. A virtual machine brings its own complete operating system, so it is larger and starts more slowly.

Beginners most often store data inside the container. When the container is deleted, the data is gone.
@@example
\`\`\`dockerfile
FROM node:22-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
CMD ["node", "server.js"]
\`\`\`

1. Start from a small image that already contains Node.js 22.
2. Copy only the package list and install the libraries.
3. Then copy the program itself.
4. \`docker build -t shop .\` builds the image, and \`docker run -p 3000:3000 shop\` starts it.
5. If you change only your code, steps 1 and 2 come from the cache, so the next build is quick.
@@cases
- **A team with different computers:** everybody starts the same database with one command.
- **Cloud services:** the same image runs in the test and in production.
- **Several small services on one server:** each has its own versions, without conflicts.
@@exceptions
- **You need another operating system kernel,** for example Windows programs on a Linux server: use a virtual machine.
- **Strangers' programs must be strictly separated:** a virtual machine separates more strongly, because the kernel is not shared.
- **A single simple website:** a hosting service without Docker is less work.
@@practice
A shop expects many visitors on a sale day. The cloud starts ten containers from the same image instead of two, and stops them in the evening.
@@check
You delete a container and start a new one from the same image. Is a file that the old one had written still there?
`,deep:`
@@kind answer
@@answer
**A harder example: a program with a database, and data that survives.**

\`\`\`yaml
services:
  web:
    build: .
    ports: ["3000:3000"]
    environment:
      DATABASE_HOST: db
    depends_on: [db]
  db:
    image: postgres:17
    environment:
      POSTGRES_PASSWORD_FILE: /run/secrets/db_password
    volumes: ["shopdata:/var/lib/postgresql/data"]
    secrets: [db_password]
volumes:
  shopdata:
secrets:
  db_password:
    file: ./db_password.txt
\`\`\`

1. \`docker compose up\` starts both containers in one private network.
2. Inside it the web program reaches the database by the name \`db\`. \`localhost\` would be the web container itself.
3. Only port 3000 is open to the outside. The database has no \`ports\`, so nobody reaches it from there.
4. The **volume** \`shopdata\` lies outside the container. You can replace the database container, and the data stays.
5. \`depends_on\` in this short form waits only until the database container has started, not until it is ready. So the program should try the connection again, or you add a health check.
@@exceptions
- **Do not run as root.** Add \`USER node\` to the Dockerfile above, so that a break-in has fewer rights.
- **Secrets do not belong in the image.** Everyone who has the image can read them, even if a later step deletes the file.
- **Name the version:** \`postgres:17\`, not \`latest\`. Otherwise the next start may bring a new version that cannot read the old data.
@@check
The web program looks for the database at \`localhost:5432\` and finds nothing. Why, and what is the right address?
`},
bn:{first:`
@@kind concept
@@what
**Docker** একটি প্রোগ্রাম আর তার যা যা লাগে, যেমন library আর setting, সব মিলিয়ে একটি *image* বানায়। এই image থেকে *container* চালু করা হয়। Docker আছে এমন যেকোনো মেশিনে সেটি একইভাবে চলে।
@@basis
একজন রাঁধুনি আপনাকে রেসিপি পাঠালেন। কিন্তু আপনার হাঁড়ি আর মসলা আলাদা, তাই স্বাদও আলাদা হলো। এবার তিনি সব মসলাসহ রান্না করা ঝোল একটি বন্ধ বাক্সে পাঠালেন। আপনি শুধু গরম করলেন। বাক্সটি হলো image, আর গরম করা প্রতিটি অংশ হলো container।
@@importance
"আমার কম্পিউটারে তো চলে", এটি পুরোনো একটি সমস্যা। হয়তো Python-এর version আলাদা, হয়তো একটি library নেই। Image থাকলে tester, server আর সহকর্মী সবাই হুবহু একই জিনিস চালায়।
@@theory
- **Dockerfile:** image বানানোর ধাপগুলোর তালিকা।
- **Image:** তৈরি প্যাকেজ। এটি আর বদলায় না।
- **Container:** image-এর একটি চালু কপি, অন্য প্রোগ্রাম থেকে আলাদা করা।
- **একই kernel:** container মূল মেশিনের kernel ব্যবহার করে। Virtual machine নিজের পুরো অপারেটিং সিস্টেম সঙ্গে আনে, তাই সেটি বড় আর চালু হতেও বেশি সময় লাগে।

নতুনরা প্রায়ই container-এর ভেতরে ডেটা রাখেন। Container মুছলে সেই ডেটাও চলে যায়।
@@example
\`\`\`dockerfile
FROM node:22-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
CMD ["node", "server.js"]
\`\`\`

1. এমন একটি ছোট image দিয়ে শুরু, যাতে Node.js 22 আগে থেকেই আছে।
2. শুধু package-এর তালিকা copy করে library-গুলো install করা হয়।
3. তারপর আসল প্রোগ্রামটি copy করা হয়।
4. \`docker build -t shop .\` দিয়ে image তৈরি হয়, আর \`docker run -p 3000:3000 shop\` দিয়ে চালু হয়।
5. শুধু নিজের কোড বদলালে ধাপ 1 আর 2 cache থেকে আসে, তাই পরের build দ্রুত হয়।
@@cases
- **টিমে সবার কম্পিউটার আলাদা:** একটি command দিয়েই সবাই একই ডেটাবেজ চালু করে।
- **Cloud সেবা:** পরীক্ষায় আর আসল সাইটে একই image চলে।
- **এক server-এ কয়েকটি ছোট সেবা:** প্রতিটির নিজের version থাকে, একটির সঙ্গে আরেকটির ঝামেলা হয় না।
@@exceptions
- **অন্য অপারেটিং সিস্টেমের kernel লাগবে,** যেমন Linux server-এ Windows প্রোগ্রাম: তখন virtual machine নিন।
- **অচেনা মানুষের প্রোগ্রাম কঠোরভাবে আলাদা রাখতে হবে:** virtual machine বেশি আলাদা রাখে, কারণ kernel ভাগাভাগি হয় না।
- **একটি সাধারণ ওয়েবসাইট:** Docker ছাড়া hosting সেবা নিলে কাজ কম।
@@practice
ছাড়ের দিনে একটি দোকানে অনেক ক্রেতা আসবে। Cloud তখন একই image থেকে দুটির বদলে দশটি container চালু করে, আর রাতে বাড়তিগুলো বন্ধ করে দেয়।
@@check
একটি container মুছে একই image থেকে নতুন একটি চালু করলেন। আগের container যে ফাইলটি লিখেছিল, সেটি কি এখনো আছে?
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: সঙ্গে একটি ডেটাবেজ, আর ডেটা যেন হারিয়ে না যায়।**

\`\`\`yaml
services:
  web:
    build: .
    ports: ["3000:3000"]
    environment:
      DATABASE_HOST: db
    depends_on: [db]
  db:
    image: postgres:17
    environment:
      POSTGRES_PASSWORD_FILE: /run/secrets/db_password
    volumes: ["shopdata:/var/lib/postgresql/data"]
    secrets: [db_password]
volumes:
  shopdata:
secrets:
  db_password:
    file: ./db_password.txt
\`\`\`

1. \`docker compose up\` দুটি container-কে নিজেদের একটি network-এ চালু করে।
2. সেখানে web প্রোগ্রাম \`db\` নাম দিয়েই ডেটাবেজ খুঁজে পায়। \`localhost\` লিখলে web container নিজেকেই বোঝাত।
3. বাইরে থেকে শুধু 3000 port খোলা। ডেটাবেজে \`ports\` লেখা নেই, তাই বাইরে থেকে কেউ সেখানে পৌঁছায় না।
4. **Volume** \`shopdata\` container-এর বাইরে থাকে। তাই ডেটাবেজের container বদলালেও ডেটা থেকে যায়।
5. এভাবে লেখা \`depends_on\` শুধু ডেটাবেজের container চালু হওয়া পর্যন্ত অপেক্ষা করে, ডেটাবেজ তৈরি হওয়া পর্যন্ত নয়। তাই প্রোগ্রাম যেন সংযোগের জন্য আবার চেষ্টা করে, অথবা একটি health check যোগ করুন।
@@exceptions
- **Root হিসেবে চালাবেন না।** ওপরের Dockerfile-এ \`USER node\` যোগ করুন। তাহলে কেউ ঢুকে পড়লেও তার ক্ষমতা কম থাকে।
- **গোপন কিছু image-এ রাখবেন না।** Image যার কাছে আছে সে তা পড়তে পারে, পরের ধাপে ফাইলটি মুছে দিলেও।
- **Version লিখে দিন:** \`latest\` নয়, \`postgres:17\`। না হলে পরের বার এমন নতুন version আসতে পারে, যা পুরোনো ডেটা পড়তে পারে না।
@@check
Web প্রোগ্রাম \`localhost:5432\`-এ ডেটাবেজ খুঁজছে, কিন্তু পাচ্ছে না। কেন? ঠিক ঠিকানাটি কী হবে?
`}},

{id:'dns',ask:['dns','domain name system'],around:'network networking internet server',
en:{first:`
@@kind concept
@@what
**DNS** (domain name system) finds the number that belongs to a name. You type \`example.com\`, and DNS gives your computer the IP address of the server.
@@basis
In your phone you tap "Rina", and the phone dials her number. You do not need to know it. If she gets a new number, only the entry changes, not the name. The phone's contact list is DNS, but shared by the whole world.
@@importance
Without DNS you would have to remember numbers such as 192.0.2.10, and a site could never move to another server without telling everybody. When DNS fails, sites seem to be down although their servers are running.
@@theory
- **Resolver:** asks on your behalf, usually at your internet provider or a public service.
- **Root and TLD servers:** they do not know the address, but they know who is responsible next, for example for \`.com\`.
- **Authoritative server:** holds the real entries of the domain.
- **Cache and TTL:** the answer is remembered for a certain number of seconds, so the way is not repeated each time.

Beginners most often change an entry and wonder why some people still see the old site. The old answer is still in a cache.
@@example
You open \`shop.example.com\` for the first time today.

1. Your computer asks its resolver. It has nothing in its cache.
2. The resolver asks a root server: "Ask the servers for \`.com\`."
3. Those say: "Ask the server of \`example.com\`."
4. That one answers: \`192.0.2.10\`, TTL 3600.
5. For the next 3600 seconds, that is 3600 / 60 = 60 minutes, the resolver gives the answer from its cache.
@@cases
- **A name points to an address:** A record for IPv4, AAAA record for IPv6.
- **A name points to another name:** CNAME, for example \`www\` to a hosting service.
- **Where does the mail go?** MX record.
@@exceptions
- **DNS does not know whether the server works.** It only gives the address.
- **On the main name of a domain** (\`example.com\` without anything in front) a normal CNAME is not allowed. Many providers offer an ALIAS entry instead.
@@practice
When a site cannot be reached, an administrator first tests the name with \`nslookup example.com\`, and then the server itself. So they know which of the two has the problem.
@@check
A site opens with its IP address, but not with its name. Where do you look first?
`,deep:`
@@kind answer
@@answer
**A harder example: move a site to a new server without a break.** The entry has a TTL of 86400 seconds, which is 86400 / 3600 = 24 hours.

1. **Two days before:** lower the TTL to 300 seconds. The old, long answers can still sit in caches for up to 24 hours, so start early enough.
2. **Before the move:** copy the site to the new server and test it there.
3. **The move:** change the A record to the new address. Now caches need only about 300 / 60 = 5 minutes to forget the old one.
4. **After it:** leave the old server running for a while and watch its log. A few resolvers keep answers longer than they should.
5. **At the end:** raise the TTL again. Fewer questions make the site a little faster and more robust.
@@reason
**Look at one step at a time.** \`dig example.com\` shows the answer with the remaining TTL. \`dig @1.1.1.1 example.com\` asks another resolver. \`dig +trace example.com\` follows the way from the root servers. If the authoritative server gives the new address and your resolver the old one, it is only the cache.
@@exceptions
- **"Does not exist" is also remembered.** If you open a name before you create it, the empty answer stays in the cache for a while.
- **Normal DNS is not encrypted.** Others in the network can see which names you ask for. DNS over HTTPS hides the question on the way to the resolver.
- **DNSSEC** signs the answers, so that a forged one is noticed. It does not hide anything.
@@check
You forgot to lower the TTL and have already changed the address. For how long may visitors still land on the old server?
`},
bn:{first:`
@@kind concept
@@what
**DNS** (domain name system) একটি নামের সঙ্গে মেলানো সংখ্যাটি খুঁজে দেয়। আপনি লেখেন \`example.com\`, আর DNS আপনার কম্পিউটারকে সেই server-এর IP address জানিয়ে দেয়।
@@basis
ফোনে আপনি "রিনা" নামে চাপ দেন, আর ফোন তার নম্বরে কল করে। নম্বরটি মনে রাখতে হয় না। রিনা নম্বর বদলালে শুধু ভেতরের নম্বরটি বদলায়, নাম একই থাকে। DNS হলো ফোনের এই contact list-এর মতো, তবে পুরো দুনিয়ার জন্য একটিই।
@@importance
DNS না থাকলে 192.0.2.10-এর মতো সংখ্যা মনে রাখতে হতো। কোনো সাইট নতুন server-এ গেলে সবাইকে জানাতেও হতো। DNS-এ সমস্যা হলে server ঠিকঠাক চললেও মনে হয় সাইট বন্ধ।
@@theory
- **Resolver:** আপনার হয়ে জিজ্ঞেস করে। সাধারণত এটি ইন্টারনেট কোম্পানির, অথবা কোনো public সেবার।
- **Root আর TLD server:** এরা ঠিকানা জানে না, কিন্তু এরপর কাকে জিজ্ঞেস করতে হবে তা জানে। যেমন \`.com\`-এর দায়িত্বে কে।
- **Authoritative server:** domain-এর আসল তথ্য এর কাছে থাকে।
- **Cache আর TTL:** উত্তরটি নির্দিষ্ট কিছু সেকেন্ড মনে রাখা হয়, তাই প্রতিবার পুরো পথ ঘুরতে হয় না।

নতুনরা প্রায়ই ঠিকানা বদলে অবাক হন, কেউ কেউ এখনো পুরোনো সাইট দেখছে কেন। কারণ পুরোনো উত্তরটি তখনো cache-এ আছে।
@@example
আজ আপনি প্রথমবার \`shop.example.com\` খুললেন।

1. আপনার কম্পিউটার resolver-কে জিজ্ঞেস করে। তার cache-এ কিছু নেই।
2. Resolver একটি root server-কে জিজ্ঞেস করে। সে বলে, "\`.com\`-এর server-কে জিজ্ঞেস করো।"
3. তারা বলে, "\`example.com\`-এর server-কে জিজ্ঞেস করো।"
4. সেই server উত্তর দেয়: \`192.0.2.10\`, TTL 3600।
5. পরের 3600 সেকেন্ড, মানে 3600 / 60 = 60 মিনিট, resolver নিজের cache থেকেই উত্তর দেয়।
@@cases
- **নাম থেকে ঠিকানা:** IPv4-এর জন্য A record, IPv6-এর জন্য AAAA record।
- **নাম থেকে আরেকটি নাম:** CNAME। যেমন \`www\` থেকে কোনো hosting সেবার নাম।
- **ইমেইল কোথায় যাবে?** MX record।
@@exceptions
- **Server চলছে কি না, DNS তা জানে না।** সে শুধু ঠিকানা দেয়।
- **Domain-এর মূল নামে** (সামনে কিছু ছাড়া \`example.com\`) সাধারণ CNAME দেওয়া যায় না। অনেক কোম্পানি এর বদলে ALIAS দেয়।
@@practice
কোনো সাইট না খুললে administrator আগে \`nslookup example.com\` দিয়ে নামটি পরীক্ষা করেন, তারপর server-টি। এতে বোঝা যায় সমস্যা দুটির কোনটিতে।
@@check
একটি সাইট IP address দিয়ে খোলে, কিন্তু নাম দিয়ে খোলে না। আগে কোথায় দেখবেন?
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: সাইট বন্ধ না রেখে নতুন server-এ যাওয়া।** এখন TTL দেওয়া আছে 86400 সেকেন্ড, মানে 86400 / 3600 = 24 ঘণ্টা।

1. **দুই দিন আগে:** TTL কমিয়ে 300 সেকেন্ড করুন। পুরোনো উত্তর তখনো 24 ঘণ্টা পর্যন্ত cache-এ থাকতে পারে, তাই আগেভাগে শুরু করুন।
2. **যাওয়ার আগে:** সাইটটি নতুন server-এ copy করে সেখানেই পরীক্ষা করুন।
3. **যাওয়ার সময়:** A record-এ নতুন ঠিকানা দিন। এখন cache-এর পুরোনো ঠিকানা ভুলতে লাগে মোটামুটি 300 / 60 = 5 মিনিট।
4. **যাওয়ার পরে:** পুরোনো server কিছুদিন চালু রাখুন আর তার log দেখুন। কিছু resolver নিয়মের চেয়ে বেশি সময় উত্তর মনে রাখে।
5. **সবশেষে:** TTL আবার বাড়িয়ে দিন। বারবার জিজ্ঞেস করতে না হলে সাইট একটু দ্রুত খোলে।
@@reason
**একবারে একটি ধাপ দেখুন।** \`dig example.com\` দিলে উত্তর আর বাকি TTL দেখা যায়। \`dig @1.1.1.1 example.com\` অন্য একটি resolver-কে জিজ্ঞেস করে। \`dig +trace example.com\` root server থেকে পুরো পথটি দেখায়। Authoritative server নতুন ঠিকানা দিচ্ছে, অথচ আপনার resolver পুরোনোটি দিচ্ছে, তাহলে সমস্যা শুধু cache-এর।
@@exceptions
- **"এই নামে কিছু নেই" উত্তরটিও মনে রাখা হয়।** নাম তৈরি করার আগেই খুলে দেখলে খালি উত্তরটি কিছুক্ষণ cache-এ থেকে যায়।
- **সাধারণ DNS encrypted নয়।** একই network-এর অন্যরা দেখতে পারে আপনি কোন নাম খুঁজছেন। DNS over HTTPS resolver পর্যন্ত প্রশ্নটি লুকিয়ে রাখে।
- **DNSSEC** উত্তরে সই করে, তাই জাল উত্তর ধরা পড়ে। এটি কিছু লুকায় না।
@@check
আপনি TTL কমাতে ভুলে গিয়ে ঠিকানা বদলে ফেলেছেন। এরপর কতক্ষণ পর্যন্ত দর্শকেরা পুরোনো server-এ যেতে পারে?
`}},

{id:'tcp-udp',ask:['tcp udp'],around:'network networking protocol protocols',
en:{first:`
@@kind compare
@@answer
**TCP** makes sure that all data arrives, complete and in the right order, and sends lost parts again. **UDP** just sends the packets and does not wait, so it is quicker, but some may get lost.
@@names
TCP | UDP
@@row
Before sending | builds a connection first (handshake) | sends at once
@@row
A packet is lost | is sent again | stays lost, unless the program cares for it
@@row
Order | always right | can be mixed up
@@row
Size of the header | at least 20 bytes | 8 bytes
@@example
You send five packets, and number 3 gets lost.
- **TCP:** the receiver holds 4 and 5 back until 3 has arrived again. Then all five come in order, a little later.
- **UDP:** the receiver gets 1, 2, 4 and 5 at once. Number 3 never comes.

In a file one missing part destroys everything, so waiting is right. In a phone call the word from half a second ago is useless, so going on is right.
@@cases
- **Websites over HTTP/1.1 and HTTP/2, email, file transfer:** TCP.
- **Video calls and fast online games:** UDP, because the newest state counts.
- **Normal DNS questions:** mostly UDP, because question and answer each fit in one packet.
@@exceptions
- HTTP/3 also runs over UDP. The QUIC protocol on top of it takes care of lost packets by itself.
- Watching a film (streaming) usually runs over HTTP. A few seconds are loaded beforehand, so lost packets can be sent again in time.
`,deep:`
@@kind answer
@@answer
**A harder look: what happens before the first byte of data?**

1. **SYN:** the client says "I want to talk, my numbers start at 1000".
2. **SYN-ACK:** the server answers "agreed, mine start at 5000, and I expect 1001 from you".
3. **ACK:** the client confirms "I expect 5001 from you". Now data can flow.

This costs one full round trip. If a round trip to a far server takes 200 milliseconds, the first request can leave only after 200 milliseconds, and its answer comes after 200 + 200 = 400. With TLS 1.3 for HTTPS one more round trip is added: 600.

With the numbers the receiver sees gaps. If the client sends bytes 1001 to 1500 and then 1501 to 2000, and the first packet is lost, the server keeps saying "I expect 1001" until it arrives.
@@reason
**TCP also takes care of others.** It starts slowly and sends more as long as everything arrives. When packets get lost, it slows down (congestion control), and it never sends more than the receiver can store (flow control). With UDP the program has to do this itself, otherwise it can block the network.
@@exceptions
- **UDP is not "unsafe" in the sense of security.** It only does not promise delivery. Encryption is a separate question for both.
- **Some company networks block UDP.** Good video programs then change to TCP.
- **"Connected" with TCP does not mean that the program has handled your data.** For a payment you need an answer from the program itself.
@@check
A sensor sends the temperature every second. One value gets lost. Which protocol would you choose, and what if the sensor reports a fire alarm?
`},
bn:{first:`
@@kind compare
@@answer
**TCP** খেয়াল রাখে সব ডেটা যেন পুরোপুরি আর ঠিক ক্রমে পৌঁছায়। কিছু হারালে আবার পাঠায়। **UDP** শুধু packet পাঠিয়ে দেয়, অপেক্ষা করে না। তাই এটি দ্রুত, তবে কিছু packet হারিয়ে যেতে পারে।
@@names
TCP | UDP
@@row
পাঠানোর আগে | আগে সংযোগ তৈরি করে (handshake) | সরাসরি পাঠায়
@@row
Packet হারালে | আবার পাঠানো হয় | হারিয়েই যায়, যদি প্রোগ্রাম নিজে ব্যবস্থা না নেয়
@@row
ক্রম | সব সময় ঠিক থাকে | এলোমেলো হতে পারে
@@row
Header-এর আকার | অন্তত 20 byte | 8 byte
@@example
আপনি পাঁচটি packet পাঠালেন, 3 নম্বরটি হারিয়ে গেল।
- **TCP:** 3 আবার না আসা পর্যন্ত 4 আর 5 আটকে রাখা হয়। তারপর পাঁচটিই ঠিক ক্রমে আসে, একটু দেরিতে।
- **UDP:** 1, 2, 4, 5 সঙ্গে সঙ্গে পাওয়া যায়। 3 আর কখনো আসে না।

একটি ফাইলের একটি অংশ না থাকলে পুরোটাই নষ্ট, তাই অপেক্ষা করা ঠিক। ফোনে কথা বলার সময় আধা সেকেন্ড আগের শব্দ আর কাজে লাগে না, তাই এগিয়ে যাওয়া ঠিক।
@@cases
- **HTTP/1.1 আর HTTP/2-এর ওয়েবসাইট, ইমেইল, ফাইল পাঠানো:** TCP।
- **ভিডিও কল আর দ্রুত অনলাইন গেম:** UDP, কারণ সবচেয়ে নতুন অবস্থাটিই জরুরি।
- **সাধারণ DNS প্রশ্ন:** বেশির ভাগ সময় UDP, কারণ প্রশ্ন আর উত্তর একটি করে packet-এই হয়ে যায়।
@@exceptions
- HTTP/3 চলে UDP-র ওপর। তার সঙ্গে থাকা QUIC protocol নিজেই হারানো packet-এর ব্যবস্থা করে।
- অনলাইনে সিনেমা দেখা সাধারণত HTTP দিয়ে হয়। কয়েক সেকেন্ড আগে থেকেই আনা থাকে, তাই হারানো packet আবার পাঠানোর সময় পাওয়া যায়।
`,deep:`
@@kind answer
@@answer
**একটু গভীরে: প্রথম ডেটা যাওয়ার আগে কী ঘটে?**

1. **SYN:** client বলে, "কথা বলতে চাই, আমার নম্বর 1000 থেকে শুরু।"
2. **SYN-ACK:** server বলে, "ঠিক আছে, আমারটি 5000 থেকে শুরু। আপনার কাছ থেকে এখন 1001 চাই।"
3. **ACK:** client জানায়, "আমি আপনার কাছ থেকে 5001 চাই।" এখন ডেটা যেতে পারে।

এতে একবার পুরো যাওয়া-আসার সময় লাগে। দূরের server-এ যেতে আসতে 200 মিলিসেকেন্ড লাগলে প্রথম request-ই বের হয় 200 মিলিসেকেন্ড পরে, আর তার উত্তর আসে 200 + 200 = 400-তে। HTTPS-এর TLS 1.3 যোগ করলে আরও একবার যাওয়া-আসা লাগে: 600।

নম্বর দেখে বোঝা যায় মাঝখানে কিছু বাদ পড়েছে কি না। ধরুন client পাঠাল 1001 থেকে 1500, তারপর 1501 থেকে 2000, আর প্রথমটি হারিয়ে গেল। সেটি না আসা পর্যন্ত server বলতে থাকে, "আমার 1001 চাই।"
@@reason
**TCP অন্যদের কথাও ভাবে।** শুরুতে অল্প পাঠায়, সব ঠিকমতো পৌঁছালে বাড়াতে থাকে। Packet হারাতে শুরু করলে গতি কমায় (congestion control)। আর যে নিচ্ছে, তার জায়গার চেয়ে বেশি কখনো পাঠায় না (flow control)। UDP-তে প্রোগ্রামকে নিজেই এসব করতে হয়, না হলে network আটকে যেতে পারে।
@@exceptions
- **UDP "অনিরাপদ" নয়।** সে শুধু পৌঁছানোর কথা দেয় না। Encryption দুটির জন্যই আলাদা বিষয়।
- **কিছু অফিসের network UDP আটকে দেয়।** ভালো ভিডিও প্রোগ্রাম তখন TCP-তে চলে যায়।
- **TCP-তে ডেটা পৌঁছালেই প্রোগ্রাম কাজটি করেছে, এমন নয়।** পেমেন্টের মতো কাজে প্রোগ্রামের নিজের উত্তর লাগে।
@@check
একটি sensor প্রতি সেকেন্ডে তাপমাত্রা পাঠায়, আর একটি মান হারিয়ে গেল। কোন protocol নেবেন? আর sensor যদি আগুনের সংকেত পাঠায়, তাহলে?
`}},

{id:'interrupt',ask:['interrupt','interrupt polling','interrupts','polling interrupt'],around:'embedded microcontroller arduino',
en:{first:`
@@kind concept
@@what
An **interrupt** is a signal that makes the processor stop its current work for a moment, run a small function, and then go on where it was. The other way, asking again and again, is called **polling**.
@@basis
You cook and expect a guest. With polling you walk to the door every minute and look. With an interrupt there is a doorbell: you go on cooking, and when it rings you open the door and then return to the pot. The bell is the interrupt, and opening the door is its function.
@@importance
A button press can be shorter than one round of your program. With polling it may be missed. With an interrupt the chip notices it at once, and it can even sleep until then and save its battery.
@@theory
- **Source:** a pin, a timer, or data that has arrived.
- **Handler (ISR):** the small function that runs then.
- **Save and return:** the processor remembers where it was, and goes on there afterwards.
- **\`volatile\`:** tells the compiler that a variable can change outside the normal program flow, so it is read from memory each time.

Beginners most often put too much into the handler, such as \`delay()\` or printing.
@@example
\`\`\`arduino
// Arduino
const int BUTTON = 2;
volatile bool pressed = false;

void onPress() { pressed = true; }   // short: only remember it

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
  attachInterrupt(digitalPinToInterrupt(BUTTON), onPress, FALLING);
}
void loop() {
  if (pressed) {
    pressed = false;
    // do the longer work here
  }
}
\`\`\`

1. With \`INPUT_PULLUP\` the pin is HIGH, and LOW while the button is pressed.
2. Pressing changes HIGH to LOW. That is \`FALLING\`, so \`onPress\` runs.
3. It only sets \`pressed\` to true and ends.
4. The next round of \`loop\` sees this, resets it, and does the work.
@@cases
- **Rare or short events:** a button, an emergency stop, a sensor that reports "ready": interrupt.
- **Exact time steps:** a timer interrupt.
- **Slow values such as room temperature:** polling once a second is simple and good enough.
@@exceptions
- **Very frequent events:** if interrupts come faster than they are handled, the main program hardly runs any more.
- **Mechanical buttons bounce:** one press can cause several signals within a few milliseconds. Ignore new ones for about 20 to 50 milliseconds.
@@practice
A water meter runs for years on one battery. The chip sleeps, a magnet on the wheel wakes it by interrupt, it counts one step and sleeps again.
@@check
Why does \`onPress\` in the example not do the longer work itself?
`,deep:`
@@kind answer
@@answer
**A harder point: data that is changed in both places.** A handler counts pulses in an \`unsigned long\`, which has 4 bytes. An 8-bit chip such as the one on the Arduino Uno reads them one byte at a time.

1. The counter is 255, in bytes: 0, 0, 0, 255.
2. The main program has just read the lowest byte: 255.
3. Now the interrupt comes and adds 1: 256, in bytes: 0, 0, 1, 0.
4. The main program reads the other bytes: 0, 0, 1. Together it now has 0, 0, 1, 255, and that is 256 + 255 = 511. This value never existed.

The cure is to copy the value while interrupts are off:

\`\`\`arduino
noInterrupts();
unsigned long copy = pulses;
interrupts();
// use only copy from here on
\`\`\`
@@reason
**\`volatile\` does not solve this.** It only makes sure that the variable is really read from memory. Whether the reading can be interrupted in the middle is a different question. Reading a value in one piece is called *atomic*. On a 32-bit chip reading an aligned 32-bit value is atomic, but \`count++\` still consists of read, add and write.
@@exceptions
- **Keep the time without interrupts short.** Otherwise other signals wait or get lost.
- **On an Arduino Uno \`millis()\` does not advance inside a handler,** and \`delay()\` does not work there, because both need interrupts themselves.
- **Priorities:** on many chips a more important interrupt may interrupt a less important handler. Then two handlers can also share data by mistake.
@@check
Is the copy with \`noInterrupts()\` also needed if the counter is a single \`byte\` on an 8-bit chip and the main program only reads it?
`},
bn:{first:`
@@kind concept
@@what
**Interrupt** হলো এমন একটি সংকেত, যা পেলে processor হাতের কাজ একটু থামিয়ে ছোট একটি function চালায়, তারপর যেখানে ছিল সেখান থেকে আবার শুরু করে। এর বদলে বারবার নিজে গিয়ে দেখাকে বলে **polling**।
@@basis
আপনি রান্না করছেন, আর একজন মেহমান আসবেন। Polling মানে প্রতি মিনিটে দরজায় গিয়ে দেখে আসা। Interrupt মানে দরজায় বেল আছে। আপনি রান্না করতে থাকেন, বেল বাজলে দরজা খুলে আবার চুলার কাছে ফেরেন। বেলটি হলো interrupt, আর দরজা খোলা হলো তার function।
@@importance
একটি বাটন চাপার সময় আপনার প্রোগ্রামের এক চক্করের চেয়েও ছোট হতে পারে। Polling-এ সেটি চোখ এড়িয়ে যেতে পারে। Interrupt থাকলে chip সঙ্গে সঙ্গে টের পায়। তার আগ পর্যন্ত সে ঘুমিয়েও থাকতে পারে, তাতে ব্যাটারি বাঁচে।
@@theory
- **উৎস:** একটি pin, একটি timer, বা নতুন আসা ডেটা।
- **Handler (ISR):** তখন যে ছোট function-টি চলে।
- **মনে রাখা আর ফেরা:** processor কোথায় ছিল তা মনে রাখে, পরে সেখান থেকেই চলে।
- **\`volatile\`:** compiler-কে জানায়, এই variable সাধারণ প্রোগ্রামের বাইরে থেকেও বদলাতে পারে। তাই প্রতিবার memory থেকেই পড়া হয়।

নতুনরা প্রায়ই handler-এর ভেতরে বেশি কাজ রাখেন, যেমন \`delay()\` বা print করা।
@@example
\`\`\`arduino
// Arduino
const int BUTTON = 2;
volatile bool pressed = false;

void onPress() { pressed = true; }   // short: only remember it

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
  attachInterrupt(digitalPinToInterrupt(BUTTON), onPress, FALLING);
}
void loop() {
  if (pressed) {
    pressed = false;
    // do the longer work here
  }
}
\`\`\`

1. \`INPUT_PULLUP\` দিলে pin থাকে HIGH, আর বাটন চাপা থাকলে LOW।
2. বাটন চাপলে HIGH থেকে LOW হয়। এটিই \`FALLING\`, তাই \`onPress\` চলে।
3. সে শুধু \`pressed\`-কে true করে শেষ হয়ে যায়।
4. \`loop\`-এর পরের চক্করে সেটি দেখা যায়। তখন মানটি আবার false করে আসল কাজ করা হয়।
@@cases
- **কম ঘটে বা খুব ছোট ঘটনা:** বাটন, জরুরি বন্ধের সুইচ, বা "তৈরি" সংকেত দেওয়া sensor। এগুলোতে interrupt নিন।
- **ঠিক সময় ধরে কাজ:** timer interrupt নিন।
- **ধীরে বদলায় এমন মান, যেমন ঘরের তাপমাত্রা:** সেকেন্ডে একবার polling করলেই চলে, আর সেটি সহজ।
@@exceptions
- **খুব ঘন ঘন ঘটনা:** কাজ শেষ হওয়ার আগেই নতুন interrupt এলে মূল প্রোগ্রাম চলার সময়ই পায় না।
- **বাটনের কাঁপুনি:** একবার চাপলে কয়েক মিলিসেকেন্ডে একাধিক সংকেত আসতে পারে। তাই মোটামুটি 20 থেকে 50 মিলিসেকেন্ড নতুন সংকেত বাদ দিন।
@@practice
একটি পানির মিটার এক ব্যাটারিতে কয়েক বছর চলে। Chip ঘুমিয়ে থাকে, চাকার চুম্বক interrupt দিয়ে তাকে জাগায়। সে এক ধাপ গুনে আবার ঘুমায়।
@@check
উদাহরণে \`onPress\` নিজেই লম্বা কাজটি করে না কেন?
`,deep:`
@@kind answer
@@answer
**একটু কঠিন বিষয়: যে ডেটা দুই জায়গায় ব্যবহার হয়।** একটি handler \`unsigned long\`-এ pulse গোনে, যার আকার 4 byte। Arduino Uno-র মতো 8-bit chip এটি এক byte এক byte করে পড়ে।

1. গোনা হয়েছে 255। Byte হিসেবে: 0, 0, 0, 255।
2. মূল প্রোগ্রাম মাত্র সবচেয়ে ছোট byte-টি পড়েছে: 255।
3. ঠিক তখন interrupt এসে 1 যোগ করল: 256। Byte হিসেবে: 0, 0, 1, 0।
4. মূল প্রোগ্রাম বাকি byte-গুলো পড়ল: 0, 0, 1। এখন তার কাছে আছে 0, 0, 1, 255, মানে 256 + 255 = 511। এই মানটি কখনো ছিলই না।

সমাধান হলো, interrupt বন্ধ রেখে মানটি copy করে নেওয়া:

\`\`\`arduino
noInterrupts();
unsigned long copy = pulses;
interrupts();
// use only copy from here on
\`\`\`
@@reason
**\`volatile\` দিয়ে এই সমস্যা মেটে না।** সে শুধু দেখে, variable-টি যেন সত্যিই memory থেকে পড়া হয়। পড়ার মাঝখানে বাধা আসতে পারে কি না, সেটি আলাদা প্রশ্ন। একবারে পুরোটা পড়াকে বলে *atomic*। 32-bit chip-এ ঠিক জায়গায় রাখা 32-bit মান একবারেই পড়া যায়। কিন্তু \`count++\` তখনো তিনটি ধাপ: পড়া, যোগ করা, লেখা।
@@exceptions
- **Interrupt বন্ধ রাখার সময় ছোট রাখুন।** না হলে অন্য সংকেত অপেক্ষা করে বা হারিয়ে যায়।
- **Arduino Uno-তে handler-এর ভেতরে \`millis()\` এগোয় না,** আর \`delay()\` কাজ করে না। কারণ দুটিরই নিজের interrupt লাগে।
- **গুরুত্বের ক্রম:** অনেক chip-এ বেশি জরুরি interrupt কম জরুরি handler-কে থামাতে পারে। তখন দুটি handler-এর মধ্যেও ডেটা নিয়ে একই সমস্যা হতে পারে।
@@check
8-bit chip-এ গোনার মানটি যদি মাত্র এক \`byte\` হয় আর মূল প্রোগ্রাম শুধু পড়ে, তাহলেও কি \`noInterrupts()\` দিয়ে copy করতে হবে?
`}},

{id:'delta-time',ask:['delta time','delta','deltatime','game loop','game loop delta time'],around:'game godot unity development',
en:{first:`
@@kind concept
@@what
**Delta time** is the time that has passed since the last frame, in seconds. A game multiplies speed by it, so that things move equally fast on every computer.
@@basis
Two people walk to the shop. One takes many small steps, the other few large ones. They arrive together only if each step fits the time it took. The steps are the frames, and the length of a step is speed times delta time.
@@importance
Without it a character on a fast PC with 120 frames per second runs twice as fast as on one with 60. A jump that you can make on one computer is impossible on the other.
@@theory
- **Game loop:** read the input, update the world, draw the picture, and again.
- **Speed per second, not per frame:** you write "200 pixels per second".
- **Movement in this frame:** \`speed * delta\`.

Beginners most often multiply by delta twice. In Godot 4, \`move_and_slide()\` already uses the time itself, so \`velocity\` is given per second.
@@example
\`\`\`gdscript
extends Sprite2D

const SPEED = 200.0  # pixels per second

func _process(delta):
    position.x += SPEED * delta
\`\`\`

1. At 50 frames per second delta is 1 / 50 = 0.02 seconds. Each frame moves 200 × 0.02 = 4 pixels.
2. In one second that is 50 × 4 = 200 pixels.
3. At 100 frames per second delta is 0.01. Each frame moves 200 × 0.01 = 2 pixels.
4. In one second that is 100 × 2 = 200 pixels. Both computers show the same speed.
@@cases
- **Movement and rotation:** \`speed * delta\`.
- **A countdown:** \`time_left -= delta\`.
- **Physics:** use \`_physics_process\`. It runs in fixed steps, 60 times per second by default in Godot.
@@exceptions
- **Something that happens once,** such as a jump or a shot: do not multiply it by delta.
- **A long pause,** for example when the window is moved: delta becomes large and the figure can jump through a wall. Limit it, for example with \`min(delta, 0.05)\`.
@@practice
In a racing game the lap times of all players are compared. This is fair only if the cars drive equally fast at 30 and at 144 frames per second.
@@check
How far does the figure in the example move in one frame at 25 frames per second?
`,deep:`
@@kind answer
@@answer
**A harder example: gravity, where simple delta time is not exact.** A stone falls with 100 pixels per second², for one second, starting from rest. The exact way is 100 × 1 × 1 / 2 = 50 pixels.

Each frame does: \`speed += 100 * delta\`, then \`y += speed * delta\`.

1. **With 2 frames** (delta 0.5): the speed becomes 50, the way 50 × 0.5 = 25. Then the speed is 100, the way 25 + 100 × 0.5 = 75.
2. **With 4 frames** (delta 0.25): the speeds are 25, 50, 75, 100. The way is (25 + 50 + 75 + 100) × 0.25 = 62.5.
3. **With very many frames** the result comes close to 50.

So the height of a jump depends a little on the frame rate, although delta was used everywhere.
@@reason
**The cure is a fixed time step.** The physics always runs with the same delta, for example 1/60 of a second, however fast the picture is drawn. If the picture is slow, several physics steps are done one after the other. If it is fast, the picture is drawn between two steps. That is exactly what \`_physics_process\` in Godot and \`FixedUpdate\` in Unity are for.
@@exceptions
- **Soft following:** \`position = lerp(position, target, 0.1)\` in each frame depends on the frame rate. Use \`1 - exp(-speed * delta)\` as the factor.
- **Input for one moment,** such as "jump pressed", can be missed if you ask for it only in fixed steps. Remember it when it arrives, and use it in the next step.
- **Slow motion:** multiply the time, not every single speed.
@@check
Why is the result with 2 frames further away from 50 than the one with 4 frames?
`},
bn:{first:`
@@kind concept
@@what
**Delta time** হলো আগের frame-এর পর কত সময় গেছে, সেকেন্ডের হিসাবে। গেম গতির সঙ্গে এটি গুণ করে, তাই সব কম্পিউটারে জিনিসগুলো একই গতিতে চলে।
@@basis
দুজন হেঁটে দোকানে যাচ্ছে। একজন ছোট ছোট অনেক পা ফেলে, আরেকজন বড় বড় কয়েকটি। প্রতিটি পা যদি তার সময়ের সঙ্গে মেলে, তবেই দুজন একসঙ্গে পৌঁছায়। এখানে প্রতিটি পা হলো একটি frame, আর পায়ের মাপ হলো গতি গুণ delta time।
@@importance
এটি না থাকলে সেকেন্ডে 120 frame-এর দ্রুত PC-তে চরিত্রটি 60 frame-এর PC-র চেয়ে দ্বিগুণ জোরে দৌড়ায়। এক কম্পিউটারে যে লাফ দেওয়া যায়, অন্যটিতে তা অসম্ভব হয়ে যায়।
@@theory
- **Game loop:** input পড়া, দুনিয়া হালনাগাদ করা, ছবি আঁকা, তারপর আবার শুরু।
- **গতি প্রতি সেকেন্ডে, প্রতি frame-এ নয়:** যেমন "সেকেন্ডে 200 pixel"।
- **এই frame-এ কতটা সরবে:** \`speed * delta\`।

নতুনরা প্রায়ই delta দিয়ে দুবার গুণ করেন। Godot 4-এ \`move_and_slide()\` নিজেই সময়ের হিসাব করে, তাই \`velocity\` দিতে হয় প্রতি সেকেন্ডের হিসাবে।
@@example
\`\`\`gdscript
extends Sprite2D

const SPEED = 200.0  # pixels per second

func _process(delta):
    position.x += SPEED * delta
\`\`\`

1. সেকেন্ডে 50 frame হলে delta হলো 1 / 50 = 0.02 সেকেন্ড। প্রতি frame-এ সরে 200 × 0.02 = 4 pixel।
2. এক সেকেন্ডে মোট 50 × 4 = 200 pixel।
3. সেকেন্ডে 100 frame হলে delta হলো 0.01। প্রতি frame-এ সরে 200 × 0.01 = 2 pixel।
4. এক সেকেন্ডে মোট 100 × 2 = 200 pixel। দুই কম্পিউটারেই গতি একই।
@@cases
- **চলা আর ঘোরা:** \`speed * delta\`।
- **সময় কমতে থাকা:** \`time_left -= delta\`।
- **Physics:** \`_physics_process\` ব্যবহার করুন। এটি নির্দিষ্ট ধাপে চলে, Godot-এ সাধারণত সেকেন্ডে 60 বার।
@@exceptions
- **যা একবারই ঘটে,** যেমন লাফ বা গুলি: এটিকে delta দিয়ে গুণ করবেন না।
- **লম্বা বিরতি,** যেমন window সরানোর সময়: delta বড় হয়ে যায়, আর চরিত্রটি দেয়াল ভেদ করে চলে যেতে পারে। তাই সীমা দিন, যেমন \`min(delta, 0.05)\`।
@@practice
একটি রেসিং গেমে সব খেলোয়াড়ের সময় মেলানো হয়। সেকেন্ডে 30 frame হোক বা 144, গাড়ি একই গতিতে চললে তবেই তা ন্যায্য।
@@check
সেকেন্ডে 25 frame হলে উদাহরণের চরিত্রটি এক frame-এ কতটা সরে?
`,deep:`
@@kind answer
@@answer
**একটু কঠিন উদাহরণ: পড়ন্ত জিনিস, যেখানে শুধু delta time দিলেও হিসাব পুরো ঠিক হয় না।** একটি পাথর স্থির অবস্থা থেকে এক সেকেন্ড পড়ছে, ত্বরণ 100 pixel/সেকেন্ড²। ঠিক দূরত্ব হলো 100 × 1 × 1 / 2 = 50 pixel।

প্রতি frame-এ হয়: \`speed += 100 * delta\`, তারপর \`y += speed * delta\`।

1. **2টি frame হলে** (delta 0.5): গতি হয় 50, দূরত্ব 50 × 0.5 = 25। তারপর গতি 100, দূরত্ব 25 + 100 × 0.5 = 75।
2. **4টি frame হলে** (delta 0.25): গতিগুলো 25, 50, 75, 100। দূরত্ব (25 + 50 + 75 + 100) × 0.25 = 62.5।
3. **Frame অনেক বেশি হলে** ফল 50-এর কাছাকাছি চলে আসে।

তাই সব জায়গায় delta ব্যবহার করলেও লাফের উচ্চতা frame rate-এর ওপর একটু নির্ভর করে।
@@reason
**সমাধান হলো নির্দিষ্ট সময়ের ধাপ।** ছবি যত দ্রুতই আঁকা হোক, physics সব সময় একই delta দিয়ে চলে, যেমন 1/60 সেকেন্ড। ছবি ধীর হলে পরপর কয়েকটি physics ধাপ চলে। ছবি দ্রুত হলে দুই ধাপের মাঝেও ছবি আঁকা হয়। Godot-এর \`_physics_process\` আর Unity-র \`FixedUpdate\` ঠিক এই কাজের জন্যই।
@@exceptions
- **নরমভাবে পিছু নেওয়া:** প্রতি frame-এ \`position = lerp(position, target, 0.1)\` লিখলে ফল frame rate-এর ওপর নির্ভর করে। 0.1-এর জায়গায় \`1 - exp(-speed * delta)\` দিন।
- **এক মুহূর্তের input,** যেমন "লাফের বাটন চাপা হলো", শুধু নির্দিষ্ট ধাপে দেখলে বাদ পড়তে পারে। এলে সঙ্গে সঙ্গে মনে রাখুন, পরের ধাপে কাজে লাগান।
- **Slow motion:** আলাদা করে সব গতি না কমিয়ে সময়টিকে গুণ করুন।
@@check
4টি frame-এর চেয়ে 2টি frame-এর ফল 50 থেকে বেশি দূরে কেন?
`}},

{id:'smart-contract',ask:['smart contract'],around:'blockchain ethereum solidity',
en:{first:`
@@kind concept
@@what
A **smart contract** is a program that is stored on a blockchain. Many computers run it in the same way, and nobody can secretly change its rules or its result.
@@basis
A drinks machine has fixed rules: put in 30 taka, press a button, get the bottle. No seller has to agree, and the machine does not care who you are. The rules inside are the contract, and the coins are the money it holds.
@@importance
People who do not know each other can agree on something without a middleman, because the program itself holds the money and pays it out by the rules. But a mistake in the program is also carried out exactly as it is written.
@@theory
- **State:** data stored on the chain, such as who has paid what.
- **Functions:** a transaction calls one and changes the state.
- **\`require\`:** if a condition is not met, everything in this transaction is taken back.
- **Gas:** each step costs a fee, so endless loops stop by themselves.

Beginners most often think that private data in the contract is secret. \`private\` only stops other contracts. Everyone can read the chain.
@@example
\`\`\`solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Savings {
    mapping(address => uint256) public balance;

    function deposit() external payable {
        balance[msg.sender] += msg.value;
    }
    function withdraw(uint256 amount) external {
        require(balance[msg.sender] >= amount, "Not enough");
        balance[msg.sender] -= amount;
        (bool ok, ) = msg.sender.call{value: amount}("");
        require(ok, "Payment failed");
    }
}
\`\`\`

1. Rina sends 5 with \`deposit\`. Her balance is 5.
2. She asks for 8. 5 is less than 8, so \`require\` stops, and nothing changes.
3. She asks for 2. The balance becomes 5 - 2 = 3 first, and then she gets the money.
@@cases
- **Tokens:** a contract keeps the list of who owns how many.
- **Money held until delivery (escrow):** it is paid out only when the condition is met.
@@exceptions
- **It knows nothing about the outside world,** not even the weather or a price. An *oracle* must bring this data, and you have to trust it.
- **An ordinary database is better** when everybody trusts one company. It is quicker and cheaper, and mistakes can be corrected.
@@practice
A group collects money for a project. If the goal is not reached by the date, everybody can take their share back, and no organiser can keep the money.
@@check
Why does the contract lower the balance before it sends the money, and not afterwards?
`,deep:`
@@kind answer
@@answer
**A harder point: the order of the lines protects the money.** Suppose \`withdraw\` first sent the money and lowered the balance afterwards. The receiver can be a contract too, and its own code runs when money arrives.

1. The contract holds 10 in total, and 1 of it belongs to the attacker's contract.
2. It asks for 1. The check passes, because its balance is 1.
3. The money is sent. In that moment the receiver's code runs and calls \`withdraw(1)\` again.
4. The balance is still 1, because the line that lowers it has not run yet. The check passes again.
5. This repeats until the money of all others is gone.

This mistake is called **reentrancy**. In the example above it cannot happen. In step 4 the balance would already be 0, and \`require\` would stop.
@@reason
**The rule is "checks, effects, interactions".** First check all conditions, then change your own state, and only at the end call others. A lock such as \`nonReentrant\` from the OpenZeppelin library is a second protection, when several functions share the same money.
@@exceptions
- **You cannot simply repair a contract.** Its code stays as it was published. Upgradeable contracts exist, but then users must trust whoever may upgrade them.
- **Waiting transactions are visible.** Others can see yours and place their own in front of it, for example in a trade.
- **Test first on a test network,** and have the code checked by others before real money is in it.
@@check
Two functions pay out from the same balance, and only one of them has the lock. Is that enough?
`},
bn:{first:`
@@kind concept
@@what
**Smart contract** হলো blockchain-এ রাখা একটি প্রোগ্রাম। অনেকগুলো কম্পিউটার এটি একইভাবে চালায়। তাই কেউ গোপনে এর নিয়ম বা ফল বদলাতে পারে না।
@@basis
একটি পানীয়ের মেশিনে নিয়ম বাঁধা থাকে: 30 টাকা দিন, বাটন চাপুন, বোতল নিন। কোনো বিক্রেতার রাজি হওয়া লাগে না, আর আপনি কে তা-ও মেশিন দেখে না। ভেতরের নিয়মগুলো হলো contract, আর জমা কয়েনগুলো হলো তার হাতে থাকা টাকা।
@@importance
যারা একে অন্যকে চেনে না, তারাও মাঝখানে কাউকে না রেখে চুক্তি করতে পারে। কারণ প্রোগ্রাম নিজেই টাকা রাখে আর নিয়ম মেনে দেয়। তবে প্রোগ্রামে ভুল থাকলে সেই ভুলও ঠিক লেখা মতোই চলে।
@@theory
- **State:** chain-এ রাখা ডেটা, যেমন কে কত দিয়েছে।
- **Function:** একটি transaction এটি call করে, আর state বদলায়।
- **\`require\`:** শর্ত না মিললে ওই transaction-এর সবকিছু আগের অবস্থায় ফিরে যায়।
- **Gas:** প্রতিটি ধাপে ফি লাগে। তাই কখনো না থামা loop-ও নিজে থেকেই থেমে যায়।

নতুনরা প্রায়ই ভাবেন, contract-এর private ডেটা গোপন। \`private\` শুধু অন্য contract-কে আটকায়। Chain কিন্তু সবাই পড়তে পারে।
@@example
\`\`\`solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Savings {
    mapping(address => uint256) public balance;

    function deposit() external payable {
        balance[msg.sender] += msg.value;
    }
    function withdraw(uint256 amount) external {
        require(balance[msg.sender] >= amount, "Not enough");
        balance[msg.sender] -= amount;
        (bool ok, ) = msg.sender.call{value: amount}("");
        require(ok, "Payment failed");
    }
}
\`\`\`

1. রিনা \`deposit\` দিয়ে 5 জমা দিল। তার balance এখন 5।
2. সে 8 তুলতে চাইল। 5 তো 8-এর চেয়ে কম, তাই \`require\` থামিয়ে দিল। কিছুই বদলাল না।
3. এবার সে 2 চাইল। আগে balance হলো 5 - 2 = 3, তারপর সে টাকা পেল।
@@cases
- **Token:** কার কাছে কয়টি আছে, একটি contract সেই তালিকা রাখে।
- **পণ্য পৌঁছানো পর্যন্ত টাকা আটকে রাখা (escrow):** শর্ত মিললে তবেই টাকা দেওয়া হয়।
@@exceptions
- **বাইরের দুনিয়ার কিছুই সে জানে না,** আবহাওয়া বা কোনো জিনিসের দামও না। একটি *oracle* সেই তথ্য এনে দেয়, আর তাকে বিশ্বাস করতে হয়।
- **সবাই যদি একটি কোম্পানিকে বিশ্বাস করে, তাহলে সাধারণ ডেটাবেজই ভালো।** সেটি দ্রুত, খরচ কম, আর ভুল হলে ঠিকও করা যায়।
@@practice
একদল মানুষ একটি কাজের জন্য টাকা তুলছে। সময়ের মধ্যে লক্ষ্য পূরণ না হলে প্রত্যেকে নিজের টাকা ফেরত নিতে পারে। আয়োজক সেই টাকা রেখে দিতে পারে না।
@@check
Contract-টি টাকা পাঠানোর পরে নয়, আগে balance কমায় কেন?
`,deep:`
@@kind answer
@@answer
**একটু কঠিন বিষয়: লাইনগুলোর ক্রমই টাকা বাঁচায়।** ধরুন, \`withdraw\` আগে টাকা পাঠায়, তারপর balance কমায়। যে টাকা পাচ্ছে সেও একটি contract হতে পারে, আর টাকা পৌঁছালে তার নিজের কোড চলে।

1. Contract-এ মোট 10 আছে, তার মধ্যে 1 হলো আক্রমণকারীর contract-এর।
2. সে 1 চাইল। তার balance 1, তাই যাচাই পার হলো।
3. টাকা পাঠানো হলো। ঠিক তখন তার কোড চলে, আর সে আবার \`withdraw(1)\` call করে।
4. Balance তখনো 1, কারণ কমানোর লাইনটি এখনো চলেনি। তাই যাচাই আবার পার হয়।
5. এভাবে চলতে থাকে, যতক্ষণ না বাকি সবার টাকা শেষ হয়ে যায়।

এই ভুলের নাম **reentrancy**। ওপরের উদাহরণে এটি হতে পারে না। চতুর্থ ধাপে balance আগেই 0 হয়ে যেত, আর \`require\` থামিয়ে দিত।
@@reason
**নিয়মটি হলো "checks, effects, interactions"।** আগে সব শর্ত যাচাই করুন, তারপর নিজের state বদলান, আর সবার শেষে অন্যকে call করুন। কয়েকটি function একই টাকা নিয়ে কাজ করলে OpenZeppelin library-র \`nonReentrant\`-এর মতো তালা দ্বিতীয় সুরক্ষা দেয়।
@@exceptions
- **Contract পরে সহজে ঠিক করা যায় না।** যেমন প্রকাশ হয়েছে, কোড তেমনই থাকে। বদলানো যায় এমন contract-ও আছে, তবে যে বদলাতে পারে তাকে তখন বিশ্বাস করতে হয়।
- **অপেক্ষায় থাকা transaction সবাই দেখতে পায়।** অন্য কেউ আপনারটি দেখে নিজেরটি আগে বসিয়ে দিতে পারে, যেমন কেনাবেচার সময়।
- **আগে test network-এ চালিয়ে দেখুন,** আর আসল টাকা রাখার আগে অন্যদের দিয়ে কোড যাচাই করান।
@@check
দুটি function একই balance থেকে টাকা দেয়, কিন্তু তালা আছে শুধু একটিতে। এতে কি চলবে?
`}},
];
