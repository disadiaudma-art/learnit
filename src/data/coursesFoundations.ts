import type { CourseItem } from '../utils/academy';

export const COURSES_FOUNDATIONS: CourseItem[] = [
  {
    id: 'computer-fundamentals',
    discipline: 'foundations',
    disciplineLabel: 'Foundations',
    level: 'Foundations',
    title: 'Introducing Computer Fundamentals',
    subtitle: 'Build durable intuition for hardware components, the fetch-decode-execute cycle, binary encoding, and memory hierarchy.',
    overview: 'Every software system ultimately runs on electrical switches moving binary data between processors, memory, and persistent storage. This course demystifies how bits encode numbers and characters (including signed two’s complement), walks step-by-step through the CPU instruction cycle and memory hierarchy, and compares how classic sorting algorithms organize arrays inside RAM.',
    prerequisites: 'None. Ideal starting point for anyone entering IT, software engineering, or cybersecurity.',
    toolsCovered: ['Binary & Hexadecimal', 'Two’s Complement', 'CPU & ALU', 'RAM vs. NVMe/SSD', 'Sorting Algorithms'],
    instructor: 'Dr. Hannah Sato',
    instructorRole: 'Systems Architecture Fellow',
    coverUrl: '/src/assets/images/course_cs_foundations_1798304082177.jpg',
    lessons: [
      {
        id: 'cf-binary-1',
        courseId: 'computer-fundamentals',
        moduleTitle: 'Section 1 · Encoding Data',
        title: 'Bits, Bytes & Two’s Complement',
        durationMin: 18,
        summary: 'Understand how digital hardware encodes integers, negative numbers, hexadecimal bytes, and text characters using sequences of 0s and 1s.',
        learningObjectives: [
          'Convert between 8-bit binary, decimal, hexadecimal, and printable ASCII characters.',
          'Explain why computers represent signed negative integers using two’s complement.',
          'Recognize integer overflow and why choosing the right bit width matters in real systems.',
        ],
        paragraphs: [
          'Inside a silicon microchip, billions of microscopic transistors act as reliable electrical switches: low voltage represents **0**, and high voltage represents **1**. A single binary digit (a **bit**) encodes only two possibilities, so computers bundle eight bits into a **byte**, unlocking `2⁸ = 256` distinct bit patterns.',
          'Humans find long strings of zeros and ones tiring to read, so engineers group every four bits into a single **hexadecimal (base-16)** digit (`0–9`, `A–F`). One byte always renders cleanly as exactly two hex digits—for example, `0100 0001` compresses directly to `0x41`, decimal `65`, and uppercase ASCII letter `A`.',
        ],
        sections: [
          {
            heading: 'Representing Negative Numbers Without Two Zeros',
            body: [
              'If you simply reserve the leftmost bit as a plus/minus sign (`0` = positive, `1` = negative), you end up with both `+0` (`00000000`) and `−0` (`10000000`), and addition circuits need extra special-case logic.',
              '**Two’s complement** solves both problems elegantly: the most significant bit carries a negative place value (`−128` in an 8-bit signed byte) instead of `+128`. As a result, `11111111` equals `−128 + 127 = −1`, zero has one unique pattern (`00000000`), and the exact same hardware adder works seamlessly for positive and negative values.',
            ],
            noteTitle: 'Beyond ASCII: Why UTF-8 Powers the Web',
            noteText: 'Original 7-bit ASCII covered only 128 English letters and control symbols. Modern web pages and databases use **UTF-8**, a variable-length encoding that stays 100% compatible with ASCII for single bytes while encoding over a million international scripts, accents, and emojis.',
          },
        ],
        comparisonTable: {
          caption: 'Common 8-bit byte interpretations',
          headers: ['Binary Pattern', 'Unsigned Decimal', 'Signed (2’s Comp)', 'Hexadecimal', 'ASCII / Meaning'],
          rows: [
            ['00000000', '0', '0', '0x00', 'Null control character'],
            ['00100000', '32', '32', '0x20', 'Space character'],
            ['01000001', '65', '65', '0x41', 'Uppercase "A"'],
            ['01111111', '127', '127', '0x7F', 'Max signed 8-bit integer (DEL)'],
            ['10000000', '128', '−128', '0x80', 'Min signed 8-bit integer'],
            ['11111111', '255', '−1', '0xFF', 'Max unsigned byte / −1 signed'],
          ],
        },
        realWorldExamples: [
          {
            title: 'Web Hex Color Codes',
            description: 'CSS colors like `#1E4D3B` pack three 8-bit bytes side by side: Red (`0x1E` = 30), Green (`0x4D` = 77), and Blue (`0x3B` = 59).',
          },
          {
            title: 'IPv4 Network Addresses',
            description: 'Every dotted IPv4 address such as `192.168.1.10` is simply four 8-bit bytes (32 bits total) displayed in decimal for human readability.',
          },
        ],
        glossary: [
          { term: 'Bit / Byte', definition: 'A bit is a single 0 or 1; a byte groups 8 bits (256 possible states).' },
          { term: 'Hexadecimal', definition: 'Base-16 notation using digits 0–9 and A–F where one digit represents 4 bits exactly.' },
          { term: 'Two’s Complement', definition: 'Standard signed integer encoding giving the leftmost bit a negative positional weight.' },
          { term: 'Overflow', definition: 'Arithmetic wraparound that occurs when a result exceeds the maximum range of its fixed bit width.' },
        ],
        keyTakeaways: [
          'Each bit position left doubles in weight (1, 2, 4, 8, 16, 32, 64, 128).',
          'Hexadecimal compresses 4 bits per digit, making raw bytes concise for debugging.',
          'In 8-bit two’s complement, `11111111` equals `−1`, enabling unified addition hardware.',
        ],
        formula: 'Unsigned value = Σ bᵢ · 2ⁱ   (range: 0 … 255)   |   Signed 8-bit: −128 … +127',
        labKind: 'binary-logic',
        quiz: [
          {
            id: 'cf1-q1',
            prompt: 'Which hexadecimal value represents the 8-bit binary number `01000001` (decimal 65)?',
            options: ['0x31', '0x41', '0x65', '0x2A'],
            correctIndex: 1,
            explanation: '`0100` equals 4 and `0001` equals 1, giving `0x41`—the ASCII code for uppercase "A".',
          },
          {
            id: 'cf1-q2',
            prompt: 'In an 8-bit signed two’s complement integer, what decimal value is `11111111`?',
            options: ['255', '−128', '−1', '−127'],
            correctIndex: 2,
            explanation: 'Subtracting 256 from unsigned 255 gives `−1`, eliminating duplicate representations of zero.',
          },
          {
            id: 'cf1-q3',
            prompt: 'Why do developers commonly inspect raw binary bytes in hexadecimal instead of base-10?',
            options: [
              'Hexadecimal uses fewer electrical wires',
              'Each hex digit aligns cleanly with exactly 4 bits (two digits per byte)',
              'Decimal cannot express numbers above 100',
              'CSS forbids decimal integers',
            ],
            correctIndex: 1,
            explanation: 'Because 16 = 2⁴, every hex character maps cleanly onto a 4-bit nibble without awkward remainders.',
          },
        ],
      },
      {
        id: 'cf-hardware-2',
        courseId: 'computer-fundamentals',
        moduleTitle: 'Section 2 · Hardware & Algorithms',
        title: 'CPU, Memory Hierarchy & Sorting',
        durationMin: 20,
        summary: 'Connect CPU registers, caches, RAM, and SSD storage with how computers execute instructions and sort arrays efficiently inside memory.',
        learningObjectives: [
          'Trace the Fetch → Decode → Execute instruction cycle inside a modern CPU.',
          'Contrast volatile memory (registers, cache, RAM) against persistent SSD/HDD storage.',
          'Compare Bubble, Selection, and Insertion sort by both comparisons and memory swaps.',
        ],
        paragraphs: [
          'A computer’s central processing unit (**CPU**) repeats a relentless rhythm billions of times per second: **fetch** the next instruction from memory, **decode** what operation it specifies, **execute** it inside the Arithmetic Logic Unit (ALU), and store the result back into a register or RAM.',
          'Because reading directly from an SSD is thousands of times slower than CPU arithmetic, hardware architects layer a **memory hierarchy**: tiny, lightning-fast CPU registers and L1/L2/L3 caches sit beside the processor, larger **RAM** holds active programs and browser tabs, and non-volatile **SSD/NVMe** drives keep files intact when power shuts off.',
        ],
        sections: [
          {
            heading: 'Why Algorithmic Choice Matters Even on Fast CPUs',
            body: [
              'Fast hardware hides sloppy algorithms on 10 items—but collapses when data scales to millions. Quadratic sorting algorithms (Bubble, Selection, Insertion) share `O(n²)` worst-case time, meaning doubling input size roughly quadruples work.',
              'Yet even among quadratic sorts, memory behavior differs sharply: **Bubble sort** swaps adjacent neighbors repeatedly, **Selection sort** scans the remaining array to make at most one swap per pass, and **Insertion sort** glides through nearly sorted data in near-linear time. Use the interactive stepper below to count every comparison and swap live.',
            ],
          },
        ],
        comparisonTable: {
          caption: 'Computer memory hierarchy — speed vs. capacity vs. persistence',
          headers: ['Tier', 'Typical Size', 'Relative Latency', 'Volatile?', 'Primary Role'],
          rows: [
            ['CPU Registers & L1/L2 Cache', 'Bytes to MBs', '< 1–5 ns (fastest)', 'Yes', 'Feed active CPU instructions & operands'],
            ['Main Memory (RAM)', '8–64 GB', '~50–100 ns', 'Yes', 'Hold running OS, apps, and active variables'],
            ['NVMe SSD Storage', '256 GB – 4 TB', '~50–150 µs', 'No', 'Persist OS, documents, databases & media'],
            ['Cloud / Archival Storage', 'Unlimited', 'Tens of ms – sec', 'No', 'Backups, cold logs, shared distribution'],
          ],
        },
        realWorldExamples: [
          {
            title: 'Database Indexing & Cache Warmth',
            description: 'Databases keep frequently queried indexes inside RAM so lookups avoid slow disk reads—turning 50 ms queries into sub-millisecond responses.',
          },
          {
            title: 'Embedded Flash Write Endurance',
            description: 'Minimizing unnecessary write/swap operations matters on flash storage and sensors where write cycles are finite—the exact trade-off illustrated by Selection sort vs. Bubble sort.',
          },
        ],
        glossary: [
          { term: 'CPU / ALU', definition: 'Central Processing Unit; its Arithmetic Logic Unit performs math and logical comparisons.' },
          { term: 'Volatile Memory', definition: 'Memory (like RAM and cache) that loses all stored contents instantly when power is removed.' },
          { term: 'Fetch-Decode-Execute', definition: 'The core cycle a processor repeats for every single machine instruction.' },
          { term: 'Time Complexity O(n²)', definition: 'Growth rate where work scales proportionally to the square of input size.' },
        ],
        keyTakeaways: [
          'The CPU relies on layered caches and RAM to avoid waiting on far slower persistent storage.',
          'Selection sort guarantees at most `n − 1` swaps; Insertion sort excels on nearly sorted input.',
          'Counting both comparisons and swaps exposes real efficiency differences hidden inside Big-O labels.',
        ],
        formula: 'Worst-case quadratic comparisons = n(n − 1) / 2',
        labKind: 'sorting-stepper',
        quiz: [
          {
            id: 'cf2-q1',
            prompt: 'Which component keeps active program data temporarily at high speed while a computer is powered on?',
            options: ['RAM', 'Optical disc', 'Power supply', 'Ethernet jack'],
            correctIndex: 0,
            explanation: 'RAM offers fast volatile working memory for running programs and active data.',
          },
          {
            id: 'cf2-q2',
            prompt: 'Which elementary sorting algorithm guarantees at most `n − 1` swaps even on reverse-ordered input?',
            options: ['Bubble Sort', 'Selection Sort', 'Insertion Sort', 'None of them'],
            correctIndex: 1,
            explanation: 'Selection sort finds the minimum item per pass and performs at most one swap into place.',
          },
          {
            id: 'cf2-q3',
            prompt: 'Why do CPUs include small L1/L2 caches right next to the processor cores?',
            options: [
              'To replace the monitor',
              'To keep frequently used data close by and avoid stalling on slower RAM or SSD reads',
              'To store permanent backups during power outages',
              'To generate Wi-Fi signals',
            ],
            correctIndex: 1,
            explanation: 'Caches bridge the wide speed gap between fast CPU cycles and slower main memory.',
          },
        ],
      },
    ],
  },
  {
    id: 'history-of-computer',
    discipline: 'foundations',
    disciplineLabel: 'Foundations',
    level: 'Foundations',
    title: 'History of Computing',
    subtitle: 'Journey from mechanical gear calculators and Ada Lovelace’s notes to transistors, integrated circuits, and personal laptops.',
    overview: 'Every modern laptop, phone, and cloud rack descends from nearly two centuries of engineering leaps. This course traces the evolution from Babbage’s Analytical Engine and Lovelace’s first algorithm through wartime vacuum-tube machines, the stored-program breakthrough, solid-state transistors, silicon integrated circuits, and the personal computer era.',
    prerequisites: 'No prerequisites. Pairs seamlessly with Introducing Computer Fundamentals and History of AI.',
    toolsCovered: ['Analytical Engine', 'Stored-Program Concept', 'Vacuum Tubes', 'Transistors', 'Microprocessors'],
    instructor: 'Dr. Arthur Halvorsen',
    instructorRole: 'Historian of Computing',
    coverUrl: '/src/assets/images/course_computer_history_1798304819844.jpg',
    lessons: [
      {
        id: 'hc-mech-1',
        courseId: 'history-of-computer',
        moduleTitle: 'Section 1 · Early Machines',
        title: 'Analytical Engines to Vacuum Tubes',
        durationMin: 16,
        summary: 'Trace how mechanical calculation gears and punched cards gave way to programmable electronic computing machines.',
        learningObjectives: [
          'Connect Charles Babbage’s "store" and "mill" to modern RAM and CPU.',
          'Explain Ada Lovelace’s unique contribution beyond simple numerical calculation.',
          'Describe why the stored-program architecture transformed electronic computing.',
        ],
        paragraphs: [
          'Before "computer" meant a machine, it was a job title for humans who spent hours calculating navigation, astronomy, and engineering tables by hand—inevitably introducing printing and arithmetic mistakes. In the 1830s, **Charles Babbage** drafted the **Analytical Engine**, a steam-powered mechanical blueprint featuring a separate **"store"** (memory) and **"mill"** (processor).',
          'Working alongside Babbage in 1843, **Ada Lovelace** published the first algorithm designed for a computing machine (computing Bernoulli numbers) and foresaw something far bolder: if machines could encode rules for manipulating symbols, they could compose music or weave algebraic patterns just as Jacquard looms wove cloth.',
        ],
        sections: [
          {
            heading: 'From Rewired Vacuum Tubes to Stored Programs',
            body: [
              'By the 1940s, **vacuum tubes** replaced heavy brass gears with electronic switches, propelling machines like **ENIAC** (1945) to perform thousands of additions per second. Yet ENIAC required engineers to physically unplug and re-patch cables for days whenever switching tasks—and thousands of glowing glass tubes burned out frequently.',
              'The **stored-program concept** (commonly known as the **von Neumann architecture**) solved that bottleneck by holding both program instructions and working data inside the same electronic memory. Loading a new program became as simple as reading fresh input data instead of rewiring hardware.',
            ],
          },
        ],
        comparisonTable: {
          caption: 'Generations of early calculating devices',
          headers: ['Era / Machine', 'Switching Medium', 'Programming Method', 'Key Limitation'],
          rows: [
            ['Analytical Engine (1830s)', 'Brass gears & shafts', 'Punched cards', 'Never fully built due to machining tolerances'],
            ['Tabulating Machines (1890s)', 'Electromechanical relays', 'Hardwired plugboards', 'Fixed statistical counting tasks'],
            ['ENIAC (1945)', '17,000+ vacuum tubes', 'Manual cable rewiring', 'Enormous heat, power draw & frequent tube failures'],
            ['EDVAC / IAS (Late 1940s)', 'Vacuum tubes + memory', 'Stored programs in RAM', 'Still bulky, fragile, and expensive'],
          ],
        },
        realWorldExamples: [
          {
            title: 'The von Neumann Model in Modern Laptops',
            description: 'Every mainstream desktop, server, and smartphone still fetches both executable instructions and user data from unified main memory.',
          },
          {
            title: 'Software Reusability',
            description: 'Because software lives in memory rather than soldered wires, one identical piece of hardware can act as a spreadsheet, video editor, or web browser seconds apart.',
          },
        ],
        glossary: [
          { term: 'Analytical Engine', definition: 'Babbage’s 1830s mechanical design introducing separate memory, processor, and conditional branching.' },
          { term: 'Vacuum Tube', definition: 'Sealed glass electronic switch used in first-generation digital computers before transistors.' },
          { term: 'Stored-Program Concept', definition: 'Architecture placing both instructions and data inside the same addressable memory.' },
        ],
        keyTakeaways: [
          'Ada Lovelace recognized in 1843 that computers manipulate symbols broadly, not just numbers.',
          'Vacuum tubes delivered electronic speed at the cost of intense heat and short lifespans.',
          'Stored-program memory turned fixed calculators into flexible general-purpose computers.',
        ],
        quiz: [
          {
            id: 'hc1-q1',
            prompt: 'Who published the first algorithm designed for Charles Babbage’s Analytical Engine?',
            options: ['Grace Hopper', 'Ada Lovelace', 'Margaret Hamilton', 'Katherine Johnson'],
            correctIndex: 1,
            explanation: 'Ada Lovelace’s 1843 notes included the Bernoulli number algorithm and foresaw general symbolic computing.',
          },
          {
            id: 'hc1-q2',
            prompt: 'What breakthrough allowed computers to switch programs without physically rewiring cables?',
            options: ['Vacuum cooling', 'The stored-program architecture', 'Mechanical punch cards', 'CRT monitors'],
            correctIndex: 1,
            explanation: 'Storing instructions alongside data in electronic memory enabled rapid software loading.',
          },
          {
            id: 'hc1-q3',
            prompt: 'Which two parts of Babbage’s Analytical Engine correspond directly to modern RAM and CPU?',
            options: ['The gears and boiler', 'The store and the mill', 'The tape and keyboard', 'The lens and relay'],
            correctIndex: 1,
            explanation: 'Babbage’s "store" held numeric values (memory), while the "mill" executed arithmetic operations (CPU).',
          },
        ],
      },
      {
        id: 'hc-silicon-2',
        courseId: 'history-of-computer',
        moduleTitle: 'Section 2 · Silicon Age',
        title: 'Transistors, Microchips & Personal Computing',
        durationMin: 17,
        summary: 'Discover how solid-state physics, integrated circuits, graphical interfaces, and networking moved computing from basements into every pocket.',
        learningObjectives: [
          'Explain why transistors surpassed vacuum tubes in reliability, size, and energy efficiency.',
          'Describe the leap from individual transistors to silicon integrated circuits and single-chip microprocessors.',
          'Trace how GUIs and high-level languages expanded computing to non-specialists.',
        ],
        paragraphs: [
          'In December 1947, Bell Labs physicists unveiled the **transistor**—a solid-state semiconductor switch requiring no fragile glass filament or warm-up time. Transistors slashed size, heat, and power draw while switching millions of times more reliably.',
          'By the late 1950s, Jack Kilby and Robert Noyce realized engineers could etch entire circuits of transistors, resistors, and pathways onto one flat wafer of silicon—creating the **integrated circuit (microchip)**.',
        ],
        sections: [
          {
            heading: 'The Microprocessor & Personal Computers',
            body: [
              'In 1971, the **Intel 4004** placed an entire central processing unit on a single fingernail-sized silicon chip. Shrinking CPUs made home computers affordable for schools, small businesses, and hobbyists—while **Grace Hopper** and contemporaries pioneered human-readable programming languages and compilers so developers no longer wrote raw binary.',
              'Meanwhile, Douglas Engelbart’s mouse, Xerox PARC’s graphical user interface (windows, icons, pointers), and the rise of packet-switched networks transformed computers from cryptic command terminals into everyday creative instruments.',
            ],
          },
        ],
        comparisonTable: {
          caption: 'Hardware miniaturization milestones',
          headers: ['Decade', 'Breakthrough', 'Scale', 'Impact on Users'],
          rows: [
            ['1947', 'Transistor', '1 switch / pea-sized package', 'Reliable solid-state mainframes'],
            ['1959', 'Integrated Circuit', 'Dozens to thousands on 1 wafer', 'Apollo guidance & minicomputers'],
            ['1971', 'Microprocessor (4004)', 'Entire CPU on 1 chip (2,300 transistors)', 'Affordable desktops & embedded electronics'],
            ['2020s', 'Modern SoC', 'Tens of billions of transistors', 'Pocket smartphones, laptops & cloud AI'],
          ],
        },
        realWorldExamples: [
          {
            title: 'High-Level Compilers & Developer Productivity',
            description: 'Modern languages like TypeScript, Python, and Rust translate readable human intent into billions of transistor switches—a direct legacy of early compiler pioneers like Grace Hopper.',
          },
          {
            title: 'Mobile System-on-Chip (SoC)',
            description: 'A single phone chip today integrates CPU, GPU, memory controllers, neural accelerators, and wireless modems onto less silicon than a postage stamp.',
          },
        ],
        glossary: [
          { term: 'Transistor', definition: 'Microscopic solid-state semiconductor switch that forms the building block of modern CPUs and memory.' },
          { term: 'Integrated Circuit', definition: 'Complete electronic circuit etched photographically onto a single silicon wafer.' },
          { term: 'Microprocessor', definition: 'A complete programmable CPU integrated onto one microchip.' },
          { term: 'Compiler', definition: 'Program translating human-readable source code into machine instructions.' },
        ],
        keyTakeaways: [
          'Solid-state transistors replaced fragile vacuum tubes and unlocked miniaturization.',
          'Integrated circuits placed complete networks of switches onto silicon wafers.',
          'Microprocessors, high-level languages, and GUIs brought computing to billions of everyday users.',
        ],
        quiz: [
          {
            id: 'hc2-q1',
            prompt: 'Which electronic component replaced fragile, hot vacuum tubes starting in the late 1940s?',
            options: ['The transistor', 'The magnetic drum', 'The cathode lens', 'The punched tape'],
            correctIndex: 0,
            explanation: 'Solid-state transistors switched faster, lasted dramatically longer, and used a fraction of the power.',
          },
          {
            id: 'hc2-q2',
            prompt: 'Why was placing an entire CPU onto a single microprocessor chip so transformative?',
            options: [
              'It eliminated electricity completely',
              'It enabled compact, affordable personal computers and embedded devices',
              'It banned networking protocols',
              'It required manual gear cranks',
            ],
            correctIndex: 1,
            explanation: 'Single-chip CPUs lowered size and manufacturing costs enough for homes, classrooms, and pockets.',
          },
          {
            id: 'hc2-q3',
            prompt: 'What problem did early compilers pioneered by Grace Hopper solve?',
            options: [
              'Translating readable source code into raw machine instructions',
              'Cooling glass vacuum tubes',
              'Manufacturing Ethernet cables',
              'Replacing monitor pixels',
            ],
            correctIndex: 0,
            explanation: 'Compilers let programmers write expressive languages rather than hand-coding fragile numeric opcodes.',
          },
        ],
      },
    ],
  },
  {
    id: 'file-management',
    discipline: 'foundations',
    disciplineLabel: 'Foundations',
    level: 'Foundations',
    title: 'File Systems & Management',
    subtitle: 'Master directory trees, relative vs. absolute paths, naming conventions, POSIX permissions, and resilient backup strategies.',
    overview: 'Disorganized folders, broken relative paths, and overly permissive file modes cause countless everyday IT failures. This practical course covers directory tree structures across macOS, Linux, and Windows, reliable naming and archiving habits, interactive POSIX permission modeling (`chmod`), and the 3-2-1 backup framework.',
    prerequisites: 'Basic comfort navigating folders on Windows, macOS, or Linux.',
    toolsCovered: ['Directory Trees', 'Relative/Absolute Paths', 'ISO Naming', 'POSIX chmod', '3-2-1 Backups'],
    instructor: 'Nadia Benali',
    instructorRole: 'Systems Administration Lead',
    coverPlate: 'file-systems',
    lessons: [
      {
        id: 'fm-paths-1',
        courseId: 'file-management',
        moduleTitle: 'Section 1 · Organization',
        title: 'Directories, Paths & Naming Standards',
        durationMin: 15,
        summary: 'Design predictable project folder trees, master absolute vs. relative paths, and adopt cross-platform naming conventions that never break automation.',
        learningObjectives: [
          'Distinguish absolute paths from relative paths using `.` and `..` cleanly.',
          'Organize technical projects using scalable, searchable directory hierarchies.',
          'Apply ISO 8601 date prefixes and safe characters to prevent script failures.',
        ],
        paragraphs: [
          'Operating systems store files inside a hierarchical **tree** of folders (directories). On Linux and macOS, every path starts at the single root directory `/`; on Windows, separate roots use drive letters such as `C:\\`. Every file has both an **absolute path** starting from the root and a **relative path** calculated from your current working directory.',
          'Thoughtful naming habits save hours later. Replacing spaces with hyphens (`annual-report.pdf`), keeping lowercase letters consistently for web servers (Linux filesystems are case-sensitive!), and prefixing archives with ISO dates (`2026-12-26-audit.csv`) ensure files sort chronologically and behave safely in scripts.',
        ],
        sections: [
          {
            heading: 'Cross-Platform Path Discipline',
            body: [
              'A subtle IT pitfall happens when developers build projects on case-insensitive macOS or Windows laptops and deploy to case-sensitive Linux servers: importing `Header.tsx` when the file is named `header.tsx` succeeds locally and crashes in production.',
              'Similarly, using relative paths inside repositories (`./assets/logo.svg` rather than `/Users/alex/Desktop/logo.svg`) guarantees that anyone cloning your project onto another machine gets working links immediately.',
            ],
            code: {
              label: 'Recommended project tree & safe path navigation',
              snippet: `projects/
├── 2026-cairn-portal/
│   ├── src/
│   │   ├── components/
│   │   └── utils/
│   ├── docs/
│   │   └── 2026-12-26-architecture.md
│   └── README.md
└── archives/

cd ./2026-cairn-portal/src   # relative into child
cd ../docs                   # relative up one level, then into docs`,
            },
          },
        ],
        comparisonTable: {
          caption: 'Absolute vs. relative paths in everyday IT work',
          headers: ['Path Type', 'Example', 'Starting Point', 'Best Used For'],
          rows: [
            ['Absolute (POSIX)', '/home/nadia/docs/report.pdf', 'Filesystem root (/)', 'System configs, cron jobs, server logs'],
            ['Absolute (Windows)', 'C:\\Users\\Nadia\\report.pdf', 'Drive root (C:\\)', 'Local system shortcuts & installers'],
            ['Relative (same dir)', './styles.css', 'Current directory (.)', 'Code imports, web project assets'],
            ['Relative (parent)', '../shared/utils.ts', 'One level up (..)', 'Cross-folder module links inside repos'],
          ],
        },
        realWorldExamples: [
          {
            title: 'Web Server Case-Sensitivity Bugs',
            description: 'Countless broken hero images in production trace back to writing `Banner.JPG` in HTML when the uploaded file is `banner.jpg` on Linux.',
          },
          {
            title: 'Automated Invoice Archiving',
            description: 'Naming PDFs `2026-01-invoice-acme.pdf` lets accounting sort an entire decade chronologically using nothing more than standard filename order.',
          },
        ],
        glossary: [
          { term: 'Root Directory', definition: 'Topmost parent folder in a filesystem hierarchy (`/` on Unix-like systems, `C:\\` on Windows).' },
          { term: 'Absolute Path', definition: 'Complete location tracing from the filesystem root down to the target file.' },
          { term: 'Relative Path', definition: 'Location expressed relative to the current working directory using `.` and `..`.' },
          { term: 'Case Sensitivity', definition: 'Whether `Report.pdf` and `report.pdf` are treated as two distinct files (true on Linux).' },
        ],
        keyTakeaways: [
          '`.` means current folder; `..` moves one level up to the parent folder.',
          'Prefer lowercase letters, hyphens, and ISO dates (`YYYY-MM-DD`) in technical filenames.',
          'Use relative paths inside shared code projects so they work cleanly across machines.',
        ],
        quiz: [
          {
            id: 'fm1-q1',
            prompt: 'In a file path, what does `..` represent?',
            options: ['The root drive only', 'The parent directory one level up', 'A hidden deleted file', 'A compressed zip archive'],
            correctIndex: 1,
            explanation: 'A single dot refers to the current directory, while two dots move one level upward to the parent directory.',
          },
          {
            id: 'fm1-q2',
            prompt: 'Which date prefix ensures filenames sort reliably in true chronological order?',
            options: ['12-26-2026', 'Dec26_26', '2026-12-26', '26-12-2026'],
            correctIndex: 2,
            explanation: 'ISO 8601 (`YYYY-MM-DD`) puts the largest time unit first so alphabetical and chronological ordering match.',
          },
          {
            id: 'fm1-q3',
            prompt: 'Why might importing `Logo.png` when the file is named `logo.png` work on a laptop but fail on a Linux cloud server?',
            options: [
              'Linux removes images automatically',
              'Linux filesystems are typically case-sensitive while Windows/macOS often ignore case',
              'Relative paths fail on cloud servers',
              'PNG files cannot start with uppercase letters',
            ],
            correctIndex: 1,
            explanation: 'Case-sensitive Linux treats `Logo.png` and `logo.png` as completely separate filenames.',
          },
        ],
      },
      {
        id: 'fm-perms-2',
        courseId: 'file-management',
        moduleTitle: 'Section 2 · Access & Backups',
        title: 'Permissions, Archiving & The 3-2-1 Rule',
        durationMin: 18,
        summary: 'Protect files with least-privilege POSIX permissions (`chmod`), distinguish archiving from compression, and design failure-proof 3-2-1 backups.',
        learningObjectives: [
          'Decode and compute 3-digit octal `chmod` values (`600`, `644`, `755`) from `rwx` flags.',
          'Differentiate file archiving (`.tar`) from lossless compression (`.gz`, `.zip`).',
          'Design a realistic 3-2-1 backup plan protecting against hardware failure and ransomware.',
        ],
        paragraphs: [
          'On Linux and macOS servers, every file and folder stores three permission triplets: **Owner**, **Group**, and **Others**. Each triplet grants or denies **Read (`r` = 4)**, **Write (`w` = 2)**, and **Execute (`x` = 1)**. Adding active flags in each column produces compact octal codes like `755` for public directories or `600` for private SSH keys.',
          'Access rules alone cannot save data from dying SSDs, accidental `rm` commands, or ransomware. Reliable IT operations pair permissions with the **3-2-1 backup rule** and routine **restore tests**—an untested backup is only a wish.',
        ],
        sections: [
          {
            heading: 'Archiving vs. Compression',
            body: [
              '**Archiving** bundles many files and directory metadata together into a single container (such as `.tar`) without necessarily shrinking bytes. **Compression** shrinks file size using mathematical redundancy (such as `.gz` or `zstd`). Tools like `.tar.gz` and `.zip` combine both operations cleanly.',
              'Remember that already-compressed formats (`.jpg`, `.mp4`, `.pdf`) shrink very little when re-zipped—whereas text logs, JSON exports, and SQL dumps routinely compress by 70–90%.',
            ],
            noteTitle: 'The 3-2-1 Backup Strategy',
            noteText: 'Keep **3 total copies** of vital data, on **2 different storage media** (for example, laptop SSD + external drive), with **1 copy off-site** (encrypted cloud backup or remote vault) isolated from local theft, fire, or ransomware.',
          },
        ],
        comparisonTable: {
          caption: 'Standard POSIX permission modes in practice',
          headers: ['Octal', 'Symbolic', 'Owner / Group / Others', 'Typical Use Case'],
          rows: [
            ['600', '-rw-------', 'rw- / --- / ---', 'Private SSH keys, `.env` secrets files'],
            ['644', '-rw-r--r--', 'rw- / r-- / r--', 'Web assets, documents, source files'],
            ['755', 'drwxr-xr-x', 'rwx / r-x / r-x', 'Project directories & executable scripts'],
            ['700', 'drwx------', 'rwx / --- / ---', 'Private user folders & backup vaults'],
          ],
        },
        realWorldExamples: [
          {
            title: 'Protecting Environment Secret Files',
            description: 'Running `chmod 600 .env` prevents other local accounts on a shared server from reading database connection strings or tokens.',
          },
          {
            title: 'Ransomware Recovery via Off-Site Versioning',
            description: 'When malware encrypts a workstation and synced USB drive, an immutable versioned cloud backup lets teams roll back cleanly within hours.',
          },
        ],
        glossary: [
          { term: 'chmod', definition: 'Unix/Linux command updating read (4), write (2), and execute (1) permissions on files or directories.' },
          { term: 'Least Privilege', definition: 'Security rule granting each user or program only the minimum access required to do its job.' },
          { term: 'Lossless Compression', definition: 'Encoding that shrinks file size while allowing exact bit-for-bit restoration (e.g., `.gz`, `.zip`).' },
          { term: '3-2-1 Backup Rule', definition: 'Keep 3 copies of data on 2 different media types with 1 copy stored off-site.' },
        ],
        keyTakeaways: [
          'Read = 4, Write = 2, Execute = 1; sum each triplet to form a 3-digit `chmod` code.',
          'Never use overly broad `777` permissions on servers—apply least privilege (`644`, `600`, `755`).',
          'Test restoring from backups periodically so you know recovery actually works before an emergency.',
        ],
        labKind: 'permissions-lab',
        quiz: [
          {
            id: 'fm2-q1',
            prompt: 'What does the octal permission code `644` mean for a regular file?',
            options: [
              'Everyone has full read, write, and execute access',
              'Owner can read/write; group and others can only read',
              'Only group members can delete the file',
              'File is completely locked from everyone',
            ],
            correctIndex: 1,
            explanation: '`6` = 4+2 (`rw-`) for owner, `4` = `r--` for group, and `4` = `r--` for others.',
          },
          {
            id: 'fm2-q2',
            prompt: 'In the 3-2-1 backup rule, what does the "1" specify?',
            options: [
              'One password for all folders',
              'One copy stored off-site',
              'One monthly reboot',
              'One uncompressed folder',
            ],
            correctIndex: 1,
            explanation: 'An off-site copy protects records from local physical hazards such as fire, theft, or flooding.',
          },
          {
            id: 'fm2-q3',
            prompt: 'Which permission mode is safest for a private `.env` secrets file on a Linux server?',
            options: ['777', '644', '600', '755'],
            correctIndex: 2,
            explanation: '`600` (`rw-------`) allows only the file owner to read or modify sensitive configuration credentials.',
          },
        ],
      },
    ],
  },
];
