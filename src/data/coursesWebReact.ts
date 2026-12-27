import type { CourseItem } from '../utils/academy';

export const COURSES_WEB_REACT: CourseItem[] = [
  {
    id: 'web-design',
    discipline: 'web-react',
    disciplineLabel: 'Web & React',
    level: 'Foundations',
    title: 'Web Design & Accessibility',
    subtitle: 'Design legible, balanced interfaces using relative luminance math, WCAG contrast thresholds, spacing grids, and typography.',
    overview: 'Good web design is not guesswork—it rests on human visual perception, accessible contrast math, disciplined color allocation, and fluid typographic rhythm. Explore live sRGB relative luminance calculations in the Contrast Lab, then apply the 60-30-10 color rule, spatial grids, and touch-friendly responsive ergonomics.',
    prerequisites: 'None. Ideal foundation before Web Development and React JS.',
    toolsCovered: ['WCAG 2.2 AA/AAA', 'sRGB Luminance', 'Typography Scale', '60-30-10 Palette', 'Responsive Grids'],
    instructor: 'Martin Okafor',
    instructorRole: 'Principal Interaction Designer',
    coverUrl: '/src/assets/images/course_color_design_1798304085303.jpg',
    lessons: [
      {
        id: 'wd-contrast-1',
        courseId: 'web-design',
        moduleTitle: 'Section 1 · Optics & Legibility',
        title: 'Relative Luminance & WCAG Contrast',
        durationMin: 16,
        summary: 'Measure foreground-to-background contrast mathematically so prose stays comfortable and accessible across lighting conditions and vision profiles.',
        learningObjectives: [
          'Explain why green light dominates perceived brightness inside sRGB screens.',
          'Apply WCAG AA (4.5:1 normal, 3.0:1 large) and AAA (7.0:1) contrast thresholds reliably.',
          'Ensure status feedback never relies on color hue alone.',
        ],
        paragraphs: [
          'Human eyes do not perceive red, green, and blue light equally. Two colors that share the exact same lightness number in HSL—such as bright yellow and deep royal blue—can produce wildly different legibility when placed beneath text.',
          'The Web Content Accessibility Guidelines (**WCAG**) measure **relative luminance** by linearizing RGB channels and weighting them `21.26%` red, `71.52%` green, and `7.22%` blue. Comparing lighter and darker luminance yields a single objective ratio from `1:1` (invisible) to `21:1` (black on white).',
        ],
        sections: [
          {
            heading: 'Color-Blind Safety & Dual Signaling',
            body: [
              'Roughly 8% of men and 0.5% of women experience red-green color vision deficiency. A form that highlights errors solely with a faint red outline becomes indistinguishable from normal inputs.',
              'Always pair color shifts with a second signal: explicit status text (`"Incorrect"`, `"Passed"`, `"Saved"`), distinct border weight, or clear icons.',
            ],
          },
        ],
        comparisonTable: {
          caption: 'WCAG contrast targets by text role',
          headers: ['Standard', 'Normal Text (<18pt)', 'Large Text (≥18pt / 14pt bold)', 'Best Use Case'],
          rows: [
            ['Fail', '< 3.0 : 1', '< 3.0 : 1', 'Never use for readable content'],
            ['AA Large', '3.0 : 1 – 4.49 : 1', 'Pass (≥ 3.0 : 1)', 'Large hero headlines & UI icons only'],
            ['AA Normal', '≥ 4.5 : 1', 'Pass', 'Minimum standard for web apps & body text'],
            ['AAA Normal', '≥ 7.0 : 1', 'Pass (≥ 4.5 : 1)', 'Long-form reading portals & high-accessibility apps'],
          ],
        },
        realWorldExamples: [
          {
            title: 'Outdoor Mobile Readability',
            description: 'Passing WCAG 4.5:1 or 7:1 isn’t just for low-vision users—it keeps buttons and maps legible on dim phone screens in direct sunlight.',
          },
          {
            title: 'Dual-Coded Quiz Feedback',
            description: 'Notice how Cairn Academy’s question sessions pair green/red tints with bold text prefixes (`"Correct:"` / `"Not quite:"`) so everyone interprets outcomes immediately.',
          },
        ],
        glossary: [
          { term: 'Relative Luminance', definition: 'Normalized brightness of a color accounting for human retinal sensitivity to green, red, and blue.' },
          { term: 'WCAG AA / AAA', definition: 'International accessibility contrast conformance levels (4.5:1 AA and 7.0:1 AAA for body text).' },
          { term: 'Dual Signaling', definition: 'Conveying state with both color and an explicit label, icon, or shape.' },
        ],
        keyTakeaways: [
          'Green accounts for over 71% of perceived brightness in sRGB displays.',
          'Body copy requires ≥ 4.5:1 contrast; AAA long-form reading targets ≥ 7.0:1.',
          'Never convey errors, warnings, or success states using hue alone.',
        ],
        formula: 'Contrast = (L₁ + 0.05) / (L₂ + 0.05)   |   L = 0.2126R + 0.7152G + 0.0722B',
        labKind: 'contrast-lab',
        quiz: [
          {
            id: 'wd1-q1',
            prompt: 'Which sRGB channel carries the largest weight in perceived relative luminance?',
            options: ['Red (21%)', 'Green (72%)', 'Blue (7%)', 'All equal'],
            correctIndex: 1,
            explanation: 'Human cones peak near green wavelengths, so green contributes ~71.5% of sRGB luminance.',
          },
          {
            id: 'wd1-q2',
            prompt: 'What is the minimum WCAG AA contrast ratio for normal body text?',
            options: ['2.5:1', '3.0:1', '4.5:1', '7.0:1'],
            correctIndex: 2,
            explanation: 'WCAG AA requires 4.5:1 for normal text and 3.0:1 for large display headings.',
          },
          {
            id: 'wd1-q3',
            prompt: 'Why should error alerts combine text or icons with red borders instead of using color alone?',
            options: [
              'Color uses more RAM',
              'So color-blind users and bright-light readers understand the state immediately',
              'CSS forbids red without borders',
              'Icons decrease font contrast',
            ],
            correctIndex: 1,
            explanation: 'Dual signaling ensures critical status information stays accessible regardless of color perception.',
          },
        ],
      },
      {
        id: 'wd-layout-2',
        courseId: 'web-design',
        moduleTitle: 'Section 2 · Structure',
        title: 'Typography, Grids & Responsive Flow',
        durationMin: 16,
        summary: 'Combine disciplined 60-30-10 color budgeting, comfortable reading measure, and fluid CSS layouts so interfaces look intentional from phones to wide desktops.',
        learningObjectives: [
          'Allocate visual weight using the 60-30-10 color rule.',
          'Constrain paragraph line length (60–75 characters) for effortless long-form reading.',
          'Apply spatial padding math and mobile touch-target minimums (≥44px).',
        ],
        paragraphs: [
          'Interfaces feel cluttered not because they contain too much data, but because every element shouts at the same volume. Visual hierarchy whispers the background, structures the middle layer cleanly, and saves boldness strictly for the single primary action.',
          'The **60-30-10 rule** enforces that restraint naturally: dedicate ~60% of the screen to calm neutral canvas, ~30% to structural panels, rules, and readable typography, and at most **10%** to your focal accent color on active tabs, focus rings, and main buttons.',
        ],
        sections: [
          {
            heading: 'Spatial Rhythm & Comfortable Reading Measure',
            body: [
              'Long lines stretching across a 1440px monitor force the eye to scan sideways and frequently lose track of the next line. Setting `max-w-[68ch]` (60–75 characters per line) with `1.5–1.7` line height dramatically improves comprehension and reading endurance.',
              'Apply nested spacing discipline: outer container padding should equal or exceed the inner gap between sibling children so cards read as cohesive groups without requiring heavy nested boxes.',
            ],
          },
        ],
        comparisonTable: {
          caption: 'Responsive layout & typography targets',
          headers: ['Design Dimension', 'Mobile (~390px)', 'Desktop (~1440px)', 'Why It Matters'],
          rows: [
            ['Body line measure', '100% container width', '60–75 characters (`65ch`)', 'Prevents eye fatigue scanning across wide screens'],
            ['Touch / Click target', '≥ 44px height', '≥ 36–40px height', 'Eliminates frustrating mis-taps on thumbs'],
            ['Grid columns', '1 column stack', '2–3 balanced columns', 'Prevents horizontal scrolling & cramped text'],
            ['Active font families', '2 + 1 mono max', '2 + 1 mono max', 'Keeps voice unified and speeds page loading'],
          ],
        },
        realWorldExamples: [
          {
            title: 'Editorial Reading Portals',
            description: 'Publications pair a distinctive serif display face for headings with a clean sans-serif body face and monospace tabular figures for metrics and code.',
          },
          {
            title: 'Single-Line Sticky Headers',
            description: 'Keeping navigation items concise and single-line (`whitespace-nowrap`) prevents headers from doubling in height and stealing reading room on phones.',
          },
        ],
        glossary: [
          { term: 'Measure', definition: 'Horizontal width of a line of text, ideally 60–75 characters for body prose.' },
          { term: '60-30-10 Rule', definition: 'Color budget dividing 60% neutral canvas, 30% structural surfaces/type, and 10% accent.' },
          { term: 'Tabular Numerals', definition: 'Fixed-width digit glyphs (`tabular-nums`) so numbers in KPI rows and tables align vertically.' },
        ],
        keyTakeaways: [
          'Keep 60% canvas neutral so focal content and primary actions draw attention effortlessly.',
          'Constrain long-form reading width to ~65 characters per line.',
          'Pair whitespace and subtle hairline dividers instead of deeply nested bordered boxes.',
        ],
        quiz: [
          {
            id: 'wd2-q1',
            prompt: 'What line length range is most comfortable for reading body paragraphs?',
            options: ['20–30 characters', '60–75 characters', '130–160 characters', 'Unlimited width'],
            correctIndex: 1,
            explanation: 'Lines around 60–75 characters minimize eye strain when tracking from one line to the next.',
          },
          {
            id: 'wd2-q2',
            prompt: 'Where should the 10% accent color mainly appear in a 60-30-10 palette?',
            options: ['Every background panel', 'Primary actions and active states', 'Long body text blocks', 'Disabled borders'],
            correctIndex: 1,
            explanation: 'Reserving accent color for primary actions preserves a calm, scannable focal hierarchy.',
          },
          {
            id: 'wd2-q3',
            prompt: 'What is the recommended minimum touch-target height for mobile buttons?',
            options: ['16px', '24px', '44px', '120px'],
            correctIndex: 2,
            explanation: 'Roughly 44px gives thumbs a reliable tap area without accidental adjacent clicks.',
          },
        ],
      },
    ],
  },
  {
    id: 'web-development',
    discipline: 'web-react',
    disciplineLabel: 'Web & React',
    level: 'Foundations',
    title: 'Modern Web Development',
    subtitle: 'Master semantic HTML structure, modern CSS layout, DOM events, fetch requests, and asynchronous JavaScript flows.',
    overview: 'Understand the complete architecture of modern web pages from HTML parsing and the live DOM tree to Flexbox/Grid layouts and non-blocking JavaScript API calls. This course prepares you directly for frontend frameworks like React JS and full-stack Node/Express development.',
    prerequisites: 'Basic computer fundamentals and file management habits.',
    toolsCovered: ['Semantic HTML5', 'CSS Grid & Flexbox', 'DOM Events', 'Fetch API', 'Promises & async/await'],
    instructor: 'Samira Patel',
    instructorRole: 'Staff Frontend Engineer',
    coverPlate: 'web-dev',
    lessons: [
      {
        id: 'wdev-html-1',
        courseId: 'web-development',
        moduleTitle: 'Section 1 · Markup & Styling',
        title: 'Semantic HTML, CSS & The DOM',
        durationMin: 17,
        summary: 'Structure accessible pages with meaningful HTML5 elements, pair Flexbox and Grid deliberately, and understand how browsers render the live DOM tree.',
        learningObjectives: [
          'Choose semantic landmarks (`<header>`, `<nav>`, `<main>`, `<button>`) over generic `<div>` tags.',
          'Differentiate when CSS Flexbox vs. CSS Grid is the cleanest layout tool.',
          'Explain how browsers build and mutate the Document Object Model (DOM).',
        ],
        paragraphs: [
          'HTML is far more than boxes on a screen—it defines **meaning and behavior**. Native tags like `<header>`, `<nav>`, `<main>`, `<article>`, `<button>`, and `<label>` tell keyboards, screen readers, and search engines exactly what each element does without fragile workarounds.',
          'When a browser downloads an HTML file, it parses tags into a live tree structure called the **Document Object Model (DOM)**. CSS attaches visual rules (layout, typography, color) to DOM nodes, and JavaScript listens for events like clicks or form submissions to update nodes dynamically.',
        ],
        sections: [
          {
            heading: 'Flexbox vs. CSS Grid',
            body: [
              '**Flexbox** handles **one-dimensional** flow—either a horizontal row (like a navigation bar or button toolbar) or a single vertical column. **CSS Grid** handles **two-dimensional** layouts where items align across both rows and columns simultaneously (like a course catalog or dashboard grid).',
              'Combining both is standard practice: Grid defines the outer responsive columns (`grid-cols-1 md:grid-cols-2 xl:grid-cols-3`), while Flexbox arranges metadata and buttons cleanly inside each card.',
            ],
            code: {
              label: 'Semantic accessible card structure',
              snippet: `<article>
  <header>
    <h3>Modern Web Development</h3>
  </header>
  <p>Semantic structure keeps sites keyboard and screen-reader ready.</p>
  <button type="button" aria-label="Open Modern Web Development">
    Start course
  </button>
</article>`,
            },
          },
        ],
        comparisonTable: {
          caption: 'Native semantic elements vs. generic divs',
          headers: ['Task', 'Use Semantic HTML', 'Avoid', 'Built-In Benefit'],
          rows: [
            ['Clickable action', '<button type="button">', '<div onClick={...}>', 'Keyboard focus, Enter/Space trigger, ARIA role'],
            ['Navigation link', '<a href="/courses">', '<span onClick={...}>', 'Middle-click new tab, copy URL, SEO'],
            ['Form input caption', '<label htmlFor="u">', '<p>Username</p>', 'Larger click area & screen-reader association'],
            ['Primary content', '<main>', '<div class="main">', 'Skip-to-content landmark navigation'],
          ],
        },
        realWorldExamples: [
          {
            title: 'Keyboard-Only Navigation',
            description: 'Power users and assistive technology rely on `Tab`, `Enter`, and `Escape` working smoothly—something native `<button>` and `<input>` elements give you automatically.',
          },
          {
            title: 'Dynamic Single-Page Views',
            description: 'Every time you filter courses or open a quiz tab, JavaScript updates DOM nodes in milliseconds without downloading a fresh HTML document.',
          },
        ],
        glossary: [
          { term: 'Semantic HTML', definition: 'Markup using tags that convey structural meaning rather than purely visual styling.' },
          { term: 'DOM', definition: 'Document Object Model — live object tree representing HTML inside browser memory.' },
          { term: 'Flexbox', definition: 'One-dimensional CSS layout system arranging items cleanly along a row or column.' },
          { term: 'CSS Grid', definition: 'Two-dimensional CSS layout system controlling both columns and rows together.' },
        ],
        keyTakeaways: [
          'Native HTML controls deliver keyboard focus and screen-reader semantics automatically.',
          'Use Flexbox for 1D toolbars/rows and CSS Grid for 2D page and card layouts.',
          'The DOM is the live bridge connecting HTML structure, CSS rules, and JavaScript interactivity.',
        ],
        quiz: [
          {
            id: 'wdev1-q1',
            prompt: 'Why should interactive actions use `<button>` instead of a clickable `<div>`?',
            options: [
              'Buttons render faster on GPUs',
              'Buttons provide built-in keyboard focus, Enter/Space activation, and screen-reader roles',
              'Div tags cannot hold text',
              'CSS forbids styling div tags',
            ],
            correctIndex: 1,
            explanation: 'Native buttons automatically support keyboard navigation, focus states, and accessibility semantics.',
          },
          {
            id: 'wdev1-q2',
            prompt: 'What does DOM stand for?',
            options: ['Data Output Module', 'Document Object Model', 'Digital Origin Map', 'Direct Object Memory'],
            correctIndex: 1,
            explanation: 'The Document Object Model is the live tree of scriptable objects parsed from HTML.',
          },
          {
            id: 'wdev1-q3',
            prompt: 'Which CSS layout system excels at arranging items across both rows and columns simultaneously?',
            options: ['CSS Grid', 'Inline text float', 'HTML table borders', 'Static z-index'],
            correctIndex: 0,
            explanation: 'CSS Grid is explicitly built for two-dimensional layouts spanning both rows and columns.',
          },
        ],
      },
      {
        id: 'wdev-js-2',
        courseId: 'web-development',
        moduleTitle: 'Section 2 · Client Logic',
        title: 'JavaScript, APIs & Async/Await',
        durationMin: 18,
        summary: 'Keep interfaces responsive while communicating with REST APIs using Promises, `async/await`, JSON serialization, and defensive error handling.',
        learningObjectives: [
          'Explain why asynchronous non-blocking I/O is essential on JavaScript’s single main thread.',
          'Handle HTTP error codes properly because `fetch()` only rejects on network failures.',
          'Use `try / catch` and clear loading/error UI states for every API request.',
        ],
        paragraphs: [
          'JavaScript executes user interface code on a single main thread. If asking a server for course progress paused that thread for 300 milliseconds, scrolling, typing, and clicking would visibly freeze during every request.',
          '**Promises** represent values that will finish later (pending → fulfilled or rejected). Modern **`async / await`** syntax lets you write asynchronous network calls top-to-bottom like readable prose while still keeping the browser smoothly responsive.',
        ],
        sections: [
          {
            heading: 'Defensive `fetch()` Patterns',
            body: [
              'A classic JavaScript surprise: `fetch()` does **not** throw an exception when a server returns HTTP `401 Unauthorized`, `404 Not Found`, or `500 Server Error`. It considers any completed HTTP reply a fulfilled promise—so code must inspect **`res.ok`** explicitly.',
              'Always serialize request bodies cleanly with `JSON.stringify()`, set `Content-Type: application/json`, and display actionable error messages instead of silently failing.',
            ],
            code: {
              label: 'Production-safe async fetch helper',
              snippet: `async function saveProgress(token, payload) {
  const res = await fetch("/api/progress", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: \`Bearer \${token}\`,
    },
    body: JSON.stringify({ progress: payload }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || "Could not save progress.");
  }
  return data.progress;
}`,
            },
          },
        ],
        comparisonTable: {
          caption: 'Common HTTP status codes frontend code must handle',
          headers: ['Status', 'Meaning', '`res.ok`', 'Typical Frontend Action'],
          rows: [
            ['200 / 201', 'OK / Created', 'true', 'Render updated data & confirm save'],
            ['400', 'Bad Request', 'false', 'Show inline field validation message'],
            ['401', 'Unauthorized', 'false', 'Prompt learner to sign in again'],
            ['409', 'Conflict', 'false', 'Inform user username already exists'],
            ['500', 'Server Error', 'false', 'Display safe retry message (no raw stack traces)'],
          ],
        },
        realWorldExamples: [
          {
            title: 'Debounced Auto-Save',
            description: 'Apps wait 300ms after the user stops typing notes before sending a single `PUT` request—saving bandwidth and keeping typing silky smooth.',
          },
          {
            title: 'Concurrent Data Loading',
            description: 'Using `Promise.all()` fires independent API requests simultaneously instead of forcing users to wait for each call sequentially.',
          },
        ],
        glossary: [
          { term: 'Promise', definition: 'JavaScript object representing the eventual completion or failure of an async operation.' },
          { term: 'async / await', definition: 'Syntax pausing inside an async function until a Promise settles without freezing the main UI thread.' },
          { term: 'JSON', definition: 'Lightweight text format representing objects, arrays, strings, numbers, and booleans over HTTP.' },
          { term: 'Debouncing', definition: 'Delaying an action until a burst of rapid events (like keystrokes) pauses briefly.' },
        ],
        keyTakeaways: [
          'Non-blocking async I/O keeps the browser responsive during API requests.',
          'Always check `res.ok` explicitly when using `fetch()`.',
          'Surface honest loading, empty, and error states for every asynchronous request.',
        ],
        quiz: [
          {
            id: 'wdev2-q1',
            prompt: 'What happens if a `fetch()` call receives an HTTP 404 response?',
            options: [
              'It automatically retries five times',
              'The promise resolves with `res.ok === false`, so code must check status explicitly',
              'It crashes the browser tab',
              'It converts HTML to JSON automatically',
            ],
            correctIndex: 1,
            explanation: '`fetch()` rejects only on network-level failures; HTTP error codes must be checked via `res.ok` or `res.status`.',
          },
          {
            id: 'wdev2-q2',
            prompt: 'Why does JavaScript rely on Promises and `async/await` for network calls?',
            options: [
              'To avoid blocking the main UI thread while waiting for server responses',
              'To compress images locally',
              'To bypass browser security',
              'To store passwords in CSS',
            ],
            correctIndex: 0,
            explanation: 'Non-blocking async flows keep scrolling, clicks, and typing responsive during network I/O.',
          },
          {
            id: 'wdev2-q3',
            prompt: 'Why do apps debounce auto-save requests while a user types notes?',
            options: [
              'To wait until typing pauses briefly so fewer redundant network requests are sent',
              'To make passwords stronger',
              'To encrypt JSON strings',
              'To turn HTML into SVG',
            ],
            correctIndex: 0,
            explanation: 'Debouncing collapses rapid keystrokes into one clean save request shortly after typing stops.',
          },
        ],
      },
    ],
  },
  {
    id: 'react-js',
    discipline: 'web-react',
    disciplineLabel: 'Web & React',
    level: 'Intermediate',
    title: 'React JS Fundamentals',
    subtitle: 'Think declaratively in reusable components, unidirectional props, local state hooks, and predictable rendering.',
    overview: 'React simplifies complex interactive interfaces by expressing the screen as a pure function of data (`UI = f(props, state)`). Experiment directly inside the interactive React State & Props preview lab, learn immutable updates and list keys, and master when to derive values during render versus reaching for `useEffect`.',
    prerequisites: 'Solid grasp of HTML, CSS, JavaScript functions, arrays, and objects.',
    toolsCovered: ['JSX Components', 'Props & Composition', 'useState', 'useEffect Cleanup', 'Derived State'],
    instructor: 'Samira Patel',
    instructorRole: 'Staff Frontend Engineer',
    coverUrl: '/src/assets/images/course_react_webdev_1798304823098.jpg',
    lessons: [
      {
        id: 'react-state-1',
        courseId: 'react-js',
        moduleTitle: 'Section 1 · Components & State',
        title: 'Components, Props & useState',
        durationMin: 18,
        summary: 'Decompose complex screens into focused function components, pass immutable props downward, and trigger clean re-renders with `useState`.',
        learningObjectives: [
          'Explain React’s declarative rendering model (`UI = f(props, state)`).',
          'Distinguish read-only parent `props` from component-owned `state`.',
          'Update state objects and arrays immutably and choose stable `key` props for lists.',
        ],
        paragraphs: [
          'With vanilla DOM manipulation, developers write imperative step-by-step instructions to find nodes and mutate text manually—a pattern that quickly falls out of sync as features grow. **React flips the model**: you describe *what* the UI should look like for any given state, and React efficiently updates the DOM whenever data changes.',
          'Interfaces break into small, focused **components** receiving read-only inputs called **props** from their parent. Interactive values owned by a component—like search text, selected tabs, or quiz picks—live in **state** managed by the `useState` hook.',
        ],
        sections: [
          {
            heading: 'Immutability & Why React Cares About References',
            body: [
              'If you call `items.push("new")` directly on an existing state array, the array reference in memory stays identical—so React assumes nothing changed and skips re-rendering! Always return a **new** array or object (for example, `[...items, "new"]` or `{ ...prev, count: prev.count + 1 }`).',
              'When rendering lists with `.map()`, give every sibling a stable unique `key` (such as `course.id`) rather than an array index whenever items can be filtered, sorted, or deleted.',
            ],
            noteTitle: 'Lifting State Up',
            noteText: 'When two sibling components need the same data—such as a sidebar checklist and a top progress bar—move that state to their closest shared parent and pass values down as props.',
          },
        ],
        comparisonTable: {
          caption: 'Props vs. State in React',
          headers: ['Characteristic', 'Props', 'State (`useState`)'],
          rows: [
            ['Owner', 'Passed in by parent component', 'Owned & managed inside the component'],
            ['Mutability', 'Strictly read-only (immutable)', 'Updated via setter function (`setState`)'],
            ['Triggers re-render?', 'Yes, when parent passes new values', 'Yes, when setter receives a new value/reference'],
            ['Typical example', '`<CourseCard title={...} />`', 'Search input text, modal open/closed boolean'],
          ],
        },
        realWorldExamples: [
          {
            title: 'Cairn Academy’s Lesson Progress Sync',
            description: 'This portal stores `completedLessonIds` at the `App` level so clicking "Mark section complete" immediately updates the syllabus, KPI counters, course cards, and certificate unlocks together.',
          },
          {
            title: 'Interactive Filterable Catalogs',
            description: 'Switching track tabs updates a single `discipline` state value; React declaratively re-computes and displays the matching IT course cards.',
          },
        ],
        glossary: [
          { term: 'Component', definition: 'Reusable JavaScript function returning JSX markup describing part of a UI.' },
          { term: 'Props', definition: 'Read-only configuration inputs passed downward from parent to child components.' },
          { term: 'State', definition: 'Reactive memory managed inside a component that triggers re-renders when replaced.' },
          { term: 'Key Prop', definition: 'Stable unique identifier helping React reconcile list additions, removals, and reorders accurately.' },
        ],
        keyTakeaways: [
          'Data flows strictly downward through immutable props.',
          'Always replace state arrays/objects immutably so React detects changes reliably.',
          'Use stable unique IDs (not array indices) as `key` props on dynamic lists.',
        ],
        formula: 'UI = f(props, state)',
        labKind: 'react-state-lab',
        quiz: [
          {
            id: 'r1-q1',
            prompt: 'Which direction does data normally flow between React components?',
            options: ['Randomly sideways', 'Downward from parent to child via props', 'Only from CSS to HTML', 'From database directly to DOM'],
            correctIndex: 1,
            explanation: 'Unidirectional data flow makes state transitions predictable and far easier to debug.',
          },
          {
            id: 'r1-q2',
            prompt: 'Why should you pass a new array/object when updating React state instead of mutating in place?',
            options: [
              'Mutating variables is illegal in browsers',
              'React compares references to know when to re-render',
              'It makes CSS files smaller',
              'It prevents TypeScript compilation',
            ],
            correctIndex: 1,
            explanation: 'Replacing state immutably changes the object reference so React immediately schedules a re-render.',
          },
          {
            id: 'r1-q3',
            prompt: 'When two sibling components need to read and update the same value, what is the standard React pattern?',
            options: [
              'Duplicate the value inside two separate globals',
              'Lift the state up to their closest common parent and pass props down',
              'Store it inside a CSS variable',
              'Reload the entire page on every click',
            ],
            correctIndex: 1,
            explanation: 'Lifting state up maintains a single source of truth shared cleanly via props and callbacks.',
          },
        ],
      },
      {
        id: 'react-hooks-2',
        courseId: 'react-js',
        moduleTitle: 'Section 2 · Side Effects',
        title: 'useEffect, Derived Values & Data Flow',
        durationMin: 17,
        summary: 'Keep components lean by deriving computed values directly during render, and synchronize cleanly with external APIs and timers using `useEffect` cleanup.',
        learningObjectives: [
          'Distinguish pure derived calculations from true external side effects.',
          'Write accurate dependency arrays and cleanup functions inside `useEffect`.',
          'Follow the Rules of Hooks to prevent silent state ordering bugs.',
        ],
        paragraphs: [
          'One of the most common beginner mistakes in React is reaching for `useEffect` to copy or compute data that can already be calculated during render. For example, `filteredCourses` or `completionPercent` should **never** live inside a second `useState` synchronized by an effect—compute them straight from existing state during render.',
          'Reserve `useEffect` strictly for synchronizing React with **external systems** outside its tree: timers (`setTimeout`), browser event listeners, WebSocket streams, or debounced server saves.',
        ],
        sections: [
          {
            heading: 'Dependencies & Mandatory Cleanup',
            body: [
              'Every reactive value read inside `useEffect` belongs inside its dependency array (`[draft, userId]`). Omitting dependencies causes **stale closures** where an effect reads outdated values from an earlier render.',
              'Whenever an effect starts a subscription, listener, or timer, return a **cleanup function**. React runs that cleanup before re-executing the effect and when the component unmounts—preventing duplicate listeners, stray API calls, and memory leaks.',
            ],
            code: {
              label: 'Debounced auto-save effect with cleanup',
              snippet: `useEffect(() => {
  if (!authToken) return;
  const timer = window.setTimeout(() => {
    saveProgressToServer(authToken, progress);
  }, 300);
  // Runs before next effect or unmount:
  return () => window.clearTimeout(timer);
}, [authToken, progress]);`,
            },
          },
        ],
        comparisonTable: {
          caption: 'Should this logic live during render or inside `useEffect`?',
          headers: ['Scenario', 'Where It Belongs', 'Reason'],
          rows: [
            ['Filtering a list by search query', 'Directly during render (`useMemo` if heavy)', 'Pure calculation from existing state'],
            ['Computing quiz accuracy percentage', 'Directly during render', 'Zero extra state or flicker'],
            ['Saving progress after 300ms pause', '`useEffect` with `clearTimeout` cleanup', 'Synchronizes with external timer & server API'],
            ['Listening for `Escape` key press', '`useEffect` with `removeEventListener`', 'Attaches to external `window` object'],
          ],
        },
        realWorldExamples: [
          {
            title: 'Preventing Out-of-Order Auto-Save Overwrites',
            description: 'Clearing the previous `setTimeout` inside cleanup ensures rapid quiz clicks trigger just one clean `PUT /api/progress` request reflecting the latest answers.',
          },
          {
            title: 'Single Source of Truth Dashboards',
            description: 'Computing KPI totals directly from `completedLessonIds` guarantees header counts, progress bars, and certificate locks can never contradict each other.',
          },
        ],
        glossary: [
          { term: 'Derived Value', definition: 'A value computed directly from existing props or state during render rather than duplicated in state.' },
          { term: 'Side Effect', definition: 'Interaction touching anything outside React’s pure render function (APIs, timers, DOM events).' },
          { term: 'Cleanup Function', definition: 'Function returned from `useEffect` canceling timers or listeners before re-run or unmount.' },
          { term: 'Rules of Hooks', definition: 'Call hooks strictly at the top level of React components—never inside loops or conditions.' },
        ],
        keyTakeaways: [
          'Derive filtered lists and totals during render instead of syncing duplicate state with `useEffect`.',
          'Reserve `useEffect` for external systems (APIs, timers, event listeners).',
          'Always return a cleanup function for active timers or subscriptions.',
        ],
        quiz: [
          {
            id: 'r2-q1',
            prompt: 'When is `useEffect` the right tool in React?',
            options: [
              'Adding two numbers together',
              'Synchronizing with external systems like APIs, timers, or subscriptions',
              'Renaming a prop',
              'Styling a heading tag',
            ],
            correctIndex: 1,
            explanation: 'Pure calculations happen right during render; `useEffect` handles side effects outside React.',
          },
          {
            id: 'r2-q2',
            prompt: 'Why should an effect return a cleanup function when registering a timer?',
            options: [
              'To speed up CSS transitions',
              'To cancel stale timers before re-running or unmounting',
              'To convert JSX to HTML',
              'To encrypt local storage',
            ],
            correctIndex: 1,
            explanation: 'Cleanup prevents duplicate or stale callbacks from firing after dependencies change or unmount.',
          },
          {
            id: 'r2-q3',
            prompt: 'Where should a filtered list derived from `courses` and `searchQuery` be calculated?',
            options: [
              'Inside a separate database table',
              'Directly during render (optionally memoized with `useMemo`)',
              'Inside a hidden `<input>` tag',
              'Inside `index.html`',
            ],
            correctIndex: 1,
            explanation: 'Computing derived data during render eliminates redundant state and keeps views strictly in sync.',
          },
        ],
      },
    ],
  },
];
