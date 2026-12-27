import type { CourseItem } from '../utils/academy';

export const COURSES_SECURITY_NETWORK: CourseItem[] = [
  {
    id: 'cybersecurity',
    discipline: 'security-network',
    disciplineLabel: 'Security & Networks',
    level: 'Foundations',
    title: 'Cybersecurity Foundations',
    subtitle: 'Protect accounts and systems with salted password hashing, entropy estimation, encryption, and least-privilege access.',
    overview: 'Security is built directly into architecture from day one—not bolted on afterward. Learn how modern systems protect user passwords with slow salted hashing (`scrypt`/`Argon2`), measure password entropy in our interactive lab, apply the CIA triad, and prevent injection and broken-access bugs using defense in depth.',
    prerequisites: 'Basic computer fundamentals; helpful alongside Databases & Cloud Computing.',
    toolsCovered: ['CIA Triad', 'Salted scrypt/Argon2', 'Entropy Math', 'Injection Defense', 'Least Privilege'],
    instructor: 'Marcus Lind',
    instructorRole: 'Security Engineering Advisor',
    coverUrl: '/src/assets/images/course_cybersecurity_1798304823235.jpg',
    lessons: [
      {
        id: 'sec-auth-1',
        courseId: 'cybersecurity',
        moduleTitle: 'Section 1 · Identity & Hashing',
        title: 'Threats, Salted Hashing & Entropy',
        durationMin: 18,
        summary: 'See why plaintext and fast hashes fail, how unique per-user salts defeat precomputed tables, and why length beats clever character substitutions.',
        learningObjectives: [
          'Distinguish reversible encryption from one-way cryptographic hashing.',
          'Explain why password hashing requires both unique salts and slow work factors (`scrypt`, `Argon2`, `bcrypt`).',
          'Estimate password entropy in bits from length and character-pool size.',
        ],
        paragraphs: [
          'If a database storing plaintext passwords leaks, every user loses their account immediately—and attackers reuse those exact passwords across banking and email sites (**credential stuffing**). Instead, servers pass each password through a **one-way cryptographic hash** and verify logins by hashing the candidate and comparing digests in constant time.',
          'General-purpose hashes like SHA-256 are intentionally fast—meaning modern GPUs can guess billions of candidates per second. Password storage demands **intentionally slow, memory-hard algorithms** (`scrypt`, `bcrypt`, `Argon2`) combined with a unique random **salt** per user so identical passwords produce totally different stored hashes.',
        ],
        sections: [
          {
            heading: 'Why Length Beats Complexity Tricks',
            body: [
              'Swapping `a` for `@` or appending `!` to a short word (`"P@ssw0rd!"`) adds only a sliver of unpredictability while remaining easy for dictionary rules to guess. Adding random words into a longer **passphrase** multiplies the search space exponentially.',
              'Entropy measures that search space in bits: each additional bit **doubles** the guesses an attacker must try on average. Test short passwords versus long passphrases inside the interactive entropy calculator below.',
            ],
            noteTitle: 'Constant-Time Comparison',
            noteText: 'When verifying hashed secrets, standard `===` stops at the first mismatched byte—creating tiny timing clues. Servers use constant-time comparison (`crypto.timingSafeEqual`) so every check takes identical time.',
          },
        ],
        comparisonTable: {
          caption: 'Encoding vs. Encryption vs. Password Hashing',
          headers: ['Technique', 'Reversible?', 'Needs Secret Key?', 'Primary Purpose'],
          rows: [
            ['Encoding (Base64 / Hex)', 'Yes (trivial)', 'No', 'Safe text/binary transport format — zero security'],
            ['Encryption (AES / TLS)', 'Yes', 'Yes', 'Protect confidentiality in transit or at rest'],
            ['Fast Hash (SHA-256)', 'No', 'No', 'File checksums, session token digests'],
            ['Password Hash (scrypt/Argon2)', 'No', 'Random Salt', 'Protect stored user passwords against brute force'],
          ],
        },
        realWorldExamples: [
          {
            title: 'How Cairn Academy Protects Your Login',
            description: 'Every registered account generates a fresh 16-byte random salt, hashes the password via `scrypt`, and stores only a SHA-256 digest of active session tokens.',
          },
          {
            title: 'Multi-Factor Authentication (MFA)',
            description: 'Even if a password leaks via phishing, pairing passwords with a second factor (authenticator app or hardware passkey) blocks unauthorized sign-in.',
          },
        ],
        glossary: [
          { term: 'Salt', definition: 'Unique random bytes appended per password before hashing so identical passwords never share hashes.' },
          { term: 'Entropy', definition: 'Measure in bits describing how unpredictable a secret is against brute-force guessing.' },
          { term: 'Credential Stuffing', definition: 'Automated attack trying leaked username/password pairs across unrelated websites.' },
          { term: 'Constant-Time Check', definition: 'Comparison routine running in fixed duration to prevent leaking hints via response timing.' },
        ],
        keyTakeaways: [
          'Hashing is one-way; encryption is reversible with a key; Base64 encoding provides zero security.',
          'Always hash user passwords with salted, intentionally slow functions (`scrypt`, `bcrypt`, `Argon2`).',
          'Password length grows entropy exponentially faster than single-symbol substitutions.',
        ],
        formula: 'Entropy (bits) = length · log₂(character_pool_size)',
        labKind: 'password-entropy-lab',
        quiz: [
          {
            id: 'sec1-q1',
            prompt: 'What is the core purpose of adding a unique random salt before hashing each password?',
            options: [
              'To make passwords readable by administrators',
              'To ensure identical passwords produce distinct hashes and defeat lookup tables',
              'To shorten the password string',
              'To skip HTTPS encryption',
            ],
            correctIndex: 1,
            explanation: 'Per-user random salts prevent duplicate hashes and neutralize precomputed rainbow tables.',
          },
          {
            id: 'sec1-q2',
            prompt: 'What distinguishes cryptographic hashing from encryption?',
            options: [
              'Hashing is one-way; encryption can be decrypted with a valid key',
              'Encryption only works on images',
              'Hashing compresses videos',
              'They are identical algorithms',
            ],
            correctIndex: 0,
            explanation: 'Encryption protects readable confidentiality for later decryption; hashing verifies equality without retaining originals.',
          },
          {
            id: 'sec1-q3',
            prompt: 'Why should passwords be stored with `scrypt` or `Argon2` rather than raw SHA-256?',
            options: [
              'SHA-256 is too fast, allowing attackers to test billions of guesses per second',
              'SHA-256 only hashes numbers',
              '`scrypt` makes passwords shorter',
              'Browsers block SHA-256 logins',
            ],
            correctIndex: 0,
            explanation: 'Memory-hard, slow password hashes dramatically raise the cost of offline brute-force cracking.',
          },
        ],
      },
      {
        id: 'sec-def-2',
        courseId: 'cybersecurity',
        moduleTitle: 'Section 2 · Defense in Depth',
        title: 'CIA Triad, Injection Defense & Least Privilege',
        durationMin: 17,
        summary: 'Apply layered security controls—strict server-side input validation, injection defense, XSS escaping, and minimal permissions—to contain real-world threats.',
        learningObjectives: [
          'Map concrete IT failures to Confidentiality, Integrity, and Availability.',
          'Explain how SQL/NoSQL injection and XSS occur and how to neutralize both.',
          'Apply least privilege and server-side ownership checks across API routes.',
        ],
        paragraphs: [
          'Almost every security safeguard serves at least one pillar of the **CIA triad**: **Confidentiality** (preventing unauthorized reading), **Integrity** (preventing silent tampering), and **Availability** (keeping services reachable under failure or attack).',
          'Because no single lock is infallible, resilient teams practice **defense in depth**: validating input strictly on the server (never trusting client forms alone), separating query structure from typed data values, escaping untrusted output, and granting each user or process only the minimal permissions needed.',
        ],
        sections: [
          {
            heading: 'Stopping Injection & Cross-Site Scripting (XSS)',
            body: [
              '**Injection** occurs when untrusted input gets concatenated directly into a command or query. In MongoDB, accepting raw objects inside a login filter (`{ username: req.body.username }`) lets an attacker submit `{ "$gt": "" }` to bypass equality checks! Validating that `username` is strictly a string and wrapping typed filters neutralizes it completely.',
              '**XSS** happens when untrusted text is injected raw into HTML (`innerHTML` / `dangerouslySetInnerHTML`), letting attacker `<script>` tags steal sessions. Modern frameworks like React escape text bindings automatically.',
            ],
            code: {
              label: 'Validating types before querying MongoDB',
              snippet: `if (typeof req.body?.username !== "string") {
  return res.status(400).json({ error: "Username must be text." });
}
const normalized = req.body.username.trim().toLowerCase();
// Safe explicit typed lookup:
const user = await users.findOne({ usernameNormalized: String(normalized) });`,
            },
          },
        ],
        comparisonTable: {
          caption: 'High-impact web vulnerabilities and primary defenses',
          headers: ['Threat', 'What Goes Wrong', 'Primary Safeguard'],
          rows: [
            ['SQL / NoSQL Injection', 'Untrusted input alters database query logic', 'Parameterized / strictly typed queries + validation'],
            ['Cross-Site Scripting (XSS)', 'Attacker scripts execute in another user’s browser', 'Safe framework text bindings; avoid raw HTML sinks'],
            ['Broken Access Control', 'User reads or modifies another user’s record', 'Verify auth token & check record ownership server-side'],
            ['Leaked Secrets', 'Database URI or key committed to client code', 'Store strictly in server `process.env` / secrets'],
          ],
        },
        realWorldExamples: [
          {
            title: 'Scoped Progress Mutations',
            description: 'When saving quiz scores via `PUT /api/progress`, the backend reads `userId` strictly from the verified session token—never trusting a `userId` sent inside the request body.',
          },
          {
            title: 'Rate-Limiting Sign-In Endpoints',
            description: 'Throttling repeated failed login attempts slows automated password-guessing bots without interfering with normal learners.',
          },
        ],
        glossary: [
          { term: 'CIA Triad', definition: 'Core security goals: Confidentiality, Integrity, and Availability.' },
          { term: 'Injection', definition: 'Vulnerability where untrusted input is interpreted as executable SQL, NoSQL, or shell syntax.' },
          { term: 'XSS', definition: 'Cross-Site Scripting — injecting malicious scripts into web pages viewed by other users.' },
          { term: 'Defense in Depth', definition: 'Layering multiple independent safeguards so one mistake does not cause a full breach.' },
        ],
        keyTakeaways: [
          'Validate every untrusted input on the server regardless of client-side form checks.',
          'Always separate query templates from strictly typed user parameters.',
          'Derive user ownership from verified server-side session tokens, never client payloads.',
        ],
        quiz: [
          {
            id: 'sec2-q1',
            prompt: 'Which three pillars form the CIA triad in cybersecurity?',
            options: [
              'Cache, Index, Archive',
              'Confidentiality, Integrity, Availability',
              'Code, Interface, API',
              'Cloud, Internet, Access',
            ],
            correctIndex: 1,
            explanation: 'Security controls exist to protect confidentiality, integrity, and availability of systems and records.',
          },
          {
            id: 'sec2-q2',
            prompt: 'Which practice directly prevents SQL and NoSQL injection?',
            options: [
              'Hiding the form button in CSS',
              'Using parameterized or strictly typed queries with server-side validation',
              'Storing passwords in plain text',
              'Renaming database tables every hour',
            ],
            correctIndex: 1,
            explanation: 'Validating input types and parameterizing queries stops attackers from injecting executable operators.',
          },
          {
            id: 'sec2-q3',
            prompt: 'Why should `PUT /api/progress` read `userId` from the verified session token instead of `req.body.userId`?',
            options: [
              'JSON bodies cannot contain strings',
              'So an authenticated caller cannot overwrite another learner’s progress by forging a different ID',
              'It makes fonts load faster',
              'MongoDB requires numeric user IDs',
            ],
            correctIndex: 1,
            explanation: 'Server-derived ownership enforces access control regardless of what fields a client sends.',
          },
        ],
      },
    ],
  },
  {
    id: 'networking',
    discipline: 'security-network',
    disciplineLabel: 'Security & Networks',
    level: 'Foundations',
    title: 'Computer Networking',
    subtitle: 'Follow a browser request through DNS resolution, IP addressing, TCP handshakes, TLS encryption, and HTTP responses.',
    overview: 'Every click inside a web application crosses layers of invisible protocols. Follow an actual HTTPS request hop-by-hop inside the Packet Journey Lab, then learn how IPv4/IPv6 addressing, port numbers, and layered networking models let diverse hardware talk seamlessly across the globe.',
    prerequisites: 'Basic computer fundamentals; pairs closely with Cybersecurity and Databases.',
    toolsCovered: ['DNS Resolution', 'TCP Handshake', 'TLS / HTTPS', 'IPv4 vs. IPv6', 'Ports & OSI Model'],
    instructor: 'David Mensah',
    instructorRole: 'Infrastructure Architect',
    coverUrl: '/src/assets/images/course_networking_1798304822224.jpg',
    lessons: [
      {
        id: 'net-http-1',
        courseId: 'networking',
        moduleTitle: 'Section 1 · Packet Journey',
        title: 'DNS, TCP, TLS & HTTP Request Flow',
        durationMin: 18,
        summary: 'Trace every protocol layer executed in milliseconds between entering a web address and receiving encrypted JSON back in the browser.',
        learningObjectives: [
          'Trace the exact sequence: DNS lookup → TCP handshake → TLS negotiation → HTTP request/response.',
          'Explain how TCP guarantees reliable, ordered packet delivery.',
          'Describe what TLS certificates verify before sensitive credentials leave a browser.',
        ],
        paragraphs: [
          'Typing a URL such as `https://cairn.academy` triggers a carefully choreographed relay across multiple protocols in a fraction of a second. Routers cannot forward packets by friendly domain names—they need numeric IP addresses provided by **DNS (Domain Name System)**.',
          'Once your browser knows the destination IP, **TCP** establishes a reliable two-way connection (`SYN` → `SYN-ACK` → `ACK`) so lost or out-of-order packets get retransmitted seamlessly. For HTTPS, **TLS** then authenticates the server’s certificate and negotiates an encrypted tunnel before a single HTTP header or password travels across Wi-Fi.',
        ],
        sections: [
          {
            heading: 'Why DNS Caching Keeps the Internet Fast',
            body: [
              'Every DNS record carries a **TTL (Time To Live)** measured in seconds. Your browser, operating system, and ISP resolver cache recent answers until the TTL expires so repeat visits skip redundant lookups—explaining why switching a website to a new server IP propagates gradually worldwide.',
            ],
          },
        ],
        comparisonTable: {
          caption: 'Core protocols inside a modern HTTPS request',
          headers: ['Protocol', 'Primary Job', 'Default Port', 'Guarantee'],
          rows: [
            ['DNS', 'Maps domain names to numeric IP addresses', '53 (UDP/TCP)', 'Cached distributed lookup'],
            ['TCP', 'Orders, numbers & retransmits packets', 'Any', 'Reliable, in-order delivery'],
            ['TLS', 'Authenticates server & encrypts payloads', '443 (with HTTP)', 'Confidentiality & integrity in transit'],
            ['HTTP/2', 'Carries methods (`GET`, `POST`, `PUT`) & JSON', '80 (plain) / 443 (TLS)', 'Structured request/response semantics'],
          ],
        },
        realWorldExamples: [
          {
            title: 'Preventing Public Wi-Fi Eavesdropping',
            description: 'Without TLS/HTTPS, anyone sharing a coffee-shop hotspot could inspect raw passwords and session tokens in transit. HTTPS encrypts the entire HTTP message body and headers.',
          },
          {
            title: 'Diagnosing Slow First Page Loads',
            description: 'Browser DevTools break every network request into DNS time, TCP connect, TLS handshake, and Server Waiting (TTFB) so engineers pinpoint exactly which layer lagged.',
          },
        ],
        glossary: [
          { term: 'DNS', definition: 'Domain Name System — distributed directory translating domain names into IP addresses.' },
          { term: 'TCP Handshake', definition: 'Three-step exchange (`SYN`, `SYN-ACK`, `ACK`) initiating a reliable connection.' },
          { term: 'TLS', definition: 'Transport Layer Security — cryptographic protocol powering HTTPS encryption and certificates.' },
          { term: 'TTL', definition: 'Time To Live — duration a DNS record stays cached before refreshing.' },
        ],
        keyTakeaways: [
          'DNS translates human-friendly domain names into routable IP addresses.',
          'TCP ensures reliable, ordered arrival before application data flows.',
          'HTTPS layers TLS authentication and encryption cleanly over HTTP (port 443).',
        ],
        labKind: 'network-packet-lab',
        quiz: [
          {
            id: 'net1-q1',
            prompt: 'Which system translates a domain name like `example.com` into a numeric IP address?',
            options: ['DNS', 'HTML', 'CSS', 'USB'],
            correctIndex: 0,
            explanation: 'DNS resolves human-readable domains to routable numeric IP addresses.',
          },
          {
            id: 'net1-q2',
            prompt: 'Which protocol adds encryption and server identity checks to HTTP traffic?',
            options: ['FTP', 'TLS (forming HTTPS)', 'BMP', 'CSV'],
            correctIndex: 1,
            explanation: 'TLS authenticates certificates and encrypts HTTP payloads in transit.',
          },
          {
            id: 'net1-q3',
            prompt: 'What is the purpose of the TCP `SYN` → `SYN-ACK` → `ACK` handshake?',
            options: [
              'To pick website font sizes',
              'To establish a reliable, ordered connection between client and server before sending data',
              'To delete expired browser cookies',
              'To compress PNG images',
            ],
            correctIndex: 1,
            explanation: 'The three-way handshake confirms both peers are ready and synchronizes packet sequence numbers.',
          },
        ],
      },
      {
        id: 'net-ip-2',
        courseId: 'networking',
        moduleTitle: 'Section 2 · Addressing & Ports',
        title: 'IP Addresses, Ports & The OSI Model',
        durationMin: 16,
        summary: 'Understand IPv4 vs. IPv6 addressing, how port numbers multiplex services on one host, and why layered network design simplifies the internet.',
        learningObjectives: [
          'Contrast 32-bit IPv4 addresses with 128-bit IPv6 addresses.',
          'Recognize standard IT ports (`22` SSH, `80` HTTP, `443` HTTPS, `27017` MongoDB).',
          'Explain why separating OSI/TCP-IP layers lets Wi-Fi, fiber, and apps evolve independently.',
        ],
        paragraphs: [
          'Every networked device requires an **IP address** identifying where packets should travel. Classic **IPv4** uses 32 bits (`~4.3 billion` total addresses, like `192.168.1.10`)—so small for today’s connected planet that networks rely on NAT sharing and **IPv6** (128 bits, providing trillions upon trillions of unique addresses).',
          'Because a single server commonly hosts a website, SSH admin shell, and MongoDB database at the exact same IP, **port numbers** (0–65535) deliver each incoming packet to the specific listening program.',
        ],
        sections: [
          {
            heading: 'Why Layered Models Matter',
            body: [
              'Whether your phone connects over cellular 5G, home Wi-Fi, or an undersea fiber cable, your web browser speaks the exact same HTTP/JSON API. Layered design (**Application → Transport → Network → Link/Physical**) isolates changes so engineers never have to rewrite browsers when inventing faster Wi-Fi standards.',
            ],
          },
        ],
        comparisonTable: {
          caption: 'Essential ports every IT learner encounters',
          headers: ['Port', 'Protocol / Service', 'Encrypted?', 'Common Role'],
          rows: [
            ['22', 'SSH', 'Yes', 'Remote encrypted command-line server administration'],
            ['80', 'HTTP', 'No', 'Plain web traffic (usually redirects to 443)'],
            ['443', 'HTTPS', 'Yes (TLS)', 'Secure web portals & REST APIs'],
            ['5432', 'PostgreSQL', 'Configurable', 'Relational SQL database server'],
            ['27017', 'MongoDB', 'Configurable', 'Document database server'],
          ],
        },
        realWorldExamples: [
          {
            title: 'Firewall Hardening on Cloud Servers',
            description: 'Production firewalls allow public internet traffic strictly on ports `80/443`, keeping database ports like `27017` locked down to private internal networks only.',
          },
          {
            title: 'Local Full-Stack Development',
            description: 'During development, `localhost:3000` routes to the loopback interface (`127.0.0.1`) on your own computer without leaving your machine.',
          },
        ],
        glossary: [
          { term: 'IPv4 / IPv6', definition: '32-bit vs. 128-bit addressing schemes uniquely identifying network hosts.' },
          { term: 'Port Number', definition: '16-bit integer routing packets to a specific running service on a host IP.' },
          { term: 'Loopback (`localhost`)', definition: 'Special address (`127.0.0.1`) pointing a machine straight back to itself for local testing.' },
          { term: 'OSI Model', definition: 'Conceptual seven-layer framework separating physical links, routing, transport, and apps.' },
        ],
        keyTakeaways: [
          'IP addresses locate machines; port numbers locate specific programs inside those machines.',
          'IPv6 expands address capacity from 32 bits to 128 bits.',
          'Layered network abstractions let hardware links evolve independently of web software.',
        ],
        quiz: [
          {
            id: 'net2-q1',
            prompt: 'Why do servers use port numbers alongside IP addresses?',
            options: [
              'To pick screen brightness',
              'To route incoming packets to the specific service listening on that host',
              'To replace domain names',
              'To increase battery size',
            ],
            correctIndex: 1,
            explanation: 'Ports let multiple services (web, SSH, database) share a single IP address cleanly.',
          },
          {
            id: 'net2-q2',
            prompt: 'How many bits are in an IPv6 address?',
            options: ['32 bits', '64 bits', '128 bits', '16 bits'],
            correctIndex: 2,
            explanation: 'IPv6 expands addressing from 32 bits (IPv4) to 128 bits.',
          },
          {
            id: 'net2-q3',
            prompt: 'Which port is the default for secure HTTPS web traffic?',
            options: ['22', '80', '443', '27017'],
            correctIndex: 2,
            explanation: 'HTTPS runs over TLS on port `443`; port `22` is SSH and `27017` is MongoDB.',
          },
        ],
      },
    ],
  },
  {
    id: 'databases-cloud',
    discipline: 'security-network',
    disciplineLabel: 'Security & Networks',
    level: 'Intermediate',
    title: 'Databases & Cloud Computing',
    subtitle: 'Compare relational SQL tables against MongoDB document collections, design indexes, and ship reliable REST APIs.',
    overview: 'Modern full-stack IT portals rely on structured persistence and cleanly designed server APIs. Compare SQL relational modeling directly against MongoDB document collections (the exact database powering Cairn Academy), learn why unique indexes guarantee data integrity under concurrency, and master REST API conventions and cloud secret management.',
    prerequisites: 'Familiarity with JSON objects and basic HTTP requests.',
    toolsCovered: ['SQL vs. MongoDB', 'Collections & Documents', 'Unique Indexes', 'REST APIs', 'Cloud Env Secrets'],
    instructor: 'Nadia Benali',
    instructorRole: 'Systems Administration Lead',
    coverUrl: '/src/assets/images/course_economics_systems_1798304084905.jpg',
    lessons: [
      {
        id: 'db-mongo-1',
        courseId: 'databases-cloud',
        moduleTitle: 'Section 1 · Data Modeling',
        title: 'SQL Tables vs. MongoDB Document Stores',
        durationMin: 17,
        summary: 'Understand when flexible JSON-like MongoDB documents excel over normalized SQL tables, and see how unique indexes preserve speed and correctness.',
        learningObjectives: [
          'Map relational concepts (database, table, row) to MongoDB (database, collection, document).',
          'Decide when nested document storage simplifies application code versus relational joins.',
          'Explain how unique indexes accelerate reads and prevent duplicate usernames atomically.',
        ],
        paragraphs: [
          'Every persistent application chooses how to organize records on disk. **Relational databases (SQL)** like PostgreSQL normalize data into strict rows and linked tables, ideal for multi-table financial ledgers and strict foreign-key joins.',
          '**MongoDB**, a leading document database, stores self-contained JSON-like **BSON documents** inside **collections**. That maps naturally onto hierarchical data—for example, saving a learner’s entire `completedLessonIds`, nested `quizAnswers`, and `notes` inside one single progress document updated atomically.',
        ],
        sections: [
          {
            heading: 'Why Indexes Are Non-Negotiable in Production',
            body: [
              'Without an index, finding `@alex_dev` inside a million users forces a **collection scan** inspecting every single document sequentially. Adding an index builds a compact sorted B-tree so lookups finish in `O(log n)` steps—just a handful of comparisons even at massive scale.',
              'Marking that index `{ unique: true }` prevents a classic race condition: even if two people click "Register" with the exact same username at the same millisecond, MongoDB rejects the duplicate atomically with error code `11000`.',
            ],
            code: {
              label: 'MongoDB collections & unique indexes in Cairn Academy',
              snippet: `await db.collection("users").createIndex(
  { usernameNormalized: 1 },
  { unique: true }
);
await db.collection("progress").createIndex(
  { userId: 1 },
  { unique: true }
);`,
            },
          },
        ],
        comparisonTable: {
          caption: 'SQL relational terminology vs. MongoDB document terminology',
          headers: ['Concept', 'Relational SQL (PostgreSQL / MySQL)', 'Document Store (MongoDB)'],
          rows: [
            ['Container', 'Database', 'Database'],
            ['Group of records', 'Table (fixed columns)', 'Collection (flexible schema)'],
            ['Single record', 'Row', 'Document (BSON / JSON-like)'],
            ['Unique key', 'PRIMARY KEY / UNIQUE constraint', '`_id` + unique index'],
            ['Related nested data', 'Separate table + JOIN', 'Embedded sub-document or reference'],
          ],
        },
        realWorldExamples: [
          {
            title: 'Learner Progress Documents',
            description: 'Embedding `completedLessonIds`, `quizAnswers`, and `notes` inside one document keyed by `userId` lets Cairn Academy load a learner’s entire portal state in a single database query.',
          },
          {
            title: 'Case-Insensitive Unique Handles',
            description: 'Storing `usernameNormalized` (`"alex_dev"`) alongside original display casing prevents `"Alex_Dev"` and `"alex_dev"` from creating duplicate accounts.',
          },
        ],
        glossary: [
          { term: 'Collection', definition: 'MongoDB grouping of related documents (analogous to a SQL table).' },
          { term: 'BSON', definition: 'Binary JSON representation used internally by MongoDB supporting dates, ints, and nested docs.' },
          { term: 'Unique Index', definition: 'Sorted lookup structure that accelerates queries and atomically blocks duplicate values.' },
          { term: 'Collection Scan', definition: 'Slow unindexed search inspecting every document sequentially.' },
        ],
        keyTakeaways: [
          'In MongoDB: database → collection → document (mirroring database → table → row).',
          'Indexes turn slow full scans into logarithmic lookups and enforce uniqueness under concurrency.',
          'Keep `MONGODB_URI` strictly on the backend server inside environment variables or secrets.',
        ],
        quiz: [
          {
            id: 'db1-q1',
            prompt: 'In MongoDB terminology, what is the equivalent of a relational table?',
            options: ['A variable', 'A collection', 'A stylesheet', 'A port'],
            correctIndex: 1,
            explanation: 'MongoDB groups JSON-like BSON documents inside collections.',
          },
          {
            id: 'db1-q2',
            prompt: 'What two benefits does a unique index on `usernameNormalized` provide?',
            options: [
              'Larger fonts and automatic backups',
              'Fast indexed lookups and atomic prevention of duplicate usernames',
              'Passwordless sign-in and lower screen latency',
              'Image compression and DNS routing',
            ],
            correctIndex: 1,
            explanation: 'Unique indexes accelerate queries dramatically and stop duplicate accounts even under simultaneous sign-ups.',
          },
          {
            id: 'db1-q3',
            prompt: 'Why is embedding quiz answers and notes in one progress document convenient in MongoDB?',
            options: [
              'It fetches and updates a learner’s entire course state in one document operation',
              'It disables authentication',
              'It replaces HTTP status codes',
              'It removes the need for backups',
            ],
            correctIndex: 0,
            explanation: 'Document locality eliminates multi-table joins when reading a user’s cohesive profile/progress state.',
          },
        ],
      },
      {
        id: 'db-api-2',
        courseId: 'databases-cloud',
        moduleTitle: 'Section 2 · APIs & Deployment',
        title: 'REST APIs, Auth Tokens & Cloud Environments',
        durationMin: 16,
        summary: 'Architect clean separation between frontend browser clients, stateless Express REST APIs, authenticated bearer tokens, and secret-driven cloud deployments.',
        learningObjectives: [
          'Map HTTP verbs (`GET`, `POST`, `PUT`, `DELETE`) cleanly to CRUD resources.',
          'Separate frontend public bundles from private backend credentials and database URIs.',
          'Apply stateless health endpoints and graceful error handling for cloud readiness.',
        ],
        paragraphs: [
          'Browser code is public: anyone can open DevTools and inspect every JavaScript file, URL, and `VITE_*` constant shipped to the client. That is why production architectures always place a **backend API server** between the browser and MongoDB.',
          'The server reads secrets (`MONGODB_URI`) from `process.env`, verifies caller authentication tokens on every protected endpoint, validates JSON payloads, executes safe database queries, and replies with clean HTTP status codes (`200`, `201`, `400`, `401`, `409`).',
        ],
        sections: [
          {
            heading: 'Environment Separation: Dev vs. Production',
            body: [
              'Check in an `.env.example` template listing variable **names** (`MONGODB_URI=`, `MONGODB_DB_NAME=`) with empty placeholders—never real secrets. At runtime in AI Studio or cloud hosts, secrets are injected straight into server `process.env`, allowing the exact same source code to target a local database during development and a managed MongoDB Atlas cluster in production.',
            ],
          },
        ],
        comparisonTable: {
          caption: 'REST API verb & route conventions',
          headers: ['Verb', 'Route Example', 'Purpose', 'Success Status'],
          rows: [
            ['GET', '/api/health', 'Check server & database engine readiness', '200 OK'],
            ['POST', '/api/auth/register', 'Create a new account & return session token', '201 Created'],
            ['GET', '/api/progress', 'Read authenticated learner’s saved progress', '200 OK'],
            ['PUT', '/api/progress', 'Save/upsert validated learner progress', '200 OK'],
          ],
        },
        realWorldExamples: [
          {
            title: 'Zero-Secret Git Repositories',
            description: 'Committing only `.env.example` while adding `.env*` and `data/` to `.gitignore` guarantees credentials never leak inside version history.',
          },
          {
            title: 'In-Memory Bearer Auth Tokens',
            description: 'Sending `Authorization: Bearer <token>` from React memory protects against cross-site request forgery and keeps tokens out of persistent browser storage.',
          },
        ],
        glossary: [
          { term: 'REST API', definition: 'Web service pattern mapping standard HTTP verbs (`GET`, `POST`, `PUT`, `DELETE`) to resource endpoints.' },
          { term: 'Environment Variable', definition: 'Configuration value supplied externally at runtime via `process.env` rather than hardcoded in source.' },
          { term: 'Bearer Token', definition: 'Opaque authentication credential sent in the HTTP `Authorization` header.' },
          { term: 'Upsert', definition: 'Database write that updates an existing record or inserts a new one if none exists yet.' },
        ],
        keyTakeaways: [
          'Never place database URIs or private keys in frontend code or `VITE_*` variables.',
          'Return accurate HTTP status codes (`201`, `400`, `401`, `409`) with clean error messages.',
          'Always verify authentication and scope every read/write to the authenticated user ID.',
        ],
        quiz: [
          {
            id: 'db2-q1',
            prompt: 'Where should a MongoDB connection URI (`MONGODB_URI`) live in a web application?',
            options: [
              'Hardcoded in a React component',
              'Inside a server-side environment variable or secrets manager',
              'Inside `index.html` meta tags',
              'In a public CSS comment',
            ],
            correctIndex: 1,
            explanation: 'Database credentials must stay strictly on the server so browser visitors cannot extract them.',
          },
          {
            id: 'db2-q2',
            prompt: 'Which HTTP status code clearly reports a duplicate username conflict during registration?',
            options: ['200 OK', '404 Not Found', '409 Conflict', '302 Found'],
            correctIndex: 2,
            explanation: '`409 Conflict` communicates that the request clashes with an existing unique record.',
          },
          {
            id: 'db2-q3',
            prompt: 'Which file belongs safely inside version control (Git)?',
            options: [
              '`.env.example` containing empty placeholder variable names',
              '`.env` containing real production MongoDB passwords',
              'Private SSH `.pem` keys',
              'Database dumps of user hashes',
            ],
            correctIndex: 0,
            explanation: '`.env.example` documents required configuration names without exposing actual secrets.',
          },
        ],
      },
    ],
  },
];
