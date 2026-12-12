/* Jewlz World master config, read by the Study (index.html).
   Add a semester / class / unit / project here and the desk updates. */
window.JW_CONFIG = {
  brand: 'Jewlz World',
  journey: 'Associate in Applied AI · Miami Dade College',

  /* FDE LAB: the end goal (the brain on the desk) */
  sun: { id: 'fde', name: 'FDE Lab', code: 'Forward Deployed Engineer', color: '#FFD25A',
         trainer: 'fde-lab.html', note: 'The end goal. Every class feeds it and trains you for it.' },

  /* SEMESTERS: one book per semester */
  semesters: [
    { id: 'fa26', name: 'Semester 1', term: 'Fall 2026',   color: '#6FC3FF', ends: '2026-12-11' },
    { id: 'sp27', name: 'Semester 2', term: 'Spring 2027', color: '#B48CFF', ends: '2027-05-10' },
    { id: 'su27', name: 'Semester 3', term: 'Summer 2027', color: '#F0995A', ends: '2027-08-06' },
    { id: 'fa27', name: 'Semester 4', term: 'Fall 2027',   color: '#3FCDB3', ends: '2027-12-17' },
    { id: 'sp28', name: 'Semester 5', term: 'Spring 2028', color: '#E8606A', ends: '2028-05-08', note: 'Graduation semester' }
    /* Summer 2028 extras (SPC 2608, CTS 1120) are built but parked: spc2608.html and cts1120.html.
       To add them back: a semester here, their two class entries below, and a book on the desk. */
  ],
  /* every semester is its own book on the desk. 'ends' dates are estimates: fix them from MDC's calendar. */

  /* CLASSES: one per class. status: 'active' (trainer ready) or 'soon' (coming soon).
     trainer: the class trainer page. units: the class's lessons; for live trainers the
     trainer keeps this list fresh by itself (localStorage 'mt.units').
     Plain text = placeholder unit name; or { id: 'u1', name: 'Real unit name' }.
     Pop-up picture on the desk: add media/pop-<id>.jpg and list it in index.html (POP). */
  classes: [
    { id: 'python',   name: 'Python Output',  code: 'COP 1047C · Intro to Python', semester: 'fa26', color: '#FF4FB0', status: 'active',
      trainer: 'python-output.html',
      units: [
        { id: "level-1", name: "Level 1 · print and strings" },
        { id: "level-2", name: "Level 2 · Variables" },
        { id: "level-3", name: "Level 3 · Math operators" },
        { id: "level-4", name: "Level 4 · F-strings and constants" },
        { id: "level-5", name: "Level 5 · if and else" },
        { id: "level-6", name: "Level 6 · elif chains, and, or, not" },
        { id: "level-7", name: "Level 7 · for loops and range" },
        { id: "level-8", name: "Level 8 · while loops" },
        { id: "level-9", name: "Level 9 · Running totals, counters, break, continue" },
        { id: "level-10", name: "Level 10 · Nested loops" },
        { id: "level-11", name: "Level 11 · Functions: def, call, return" },
        { id: "level-12", name: "Level 12 · Local vs. global variables" },
        { id: "level-13", name: "Level 13 · Exam mix: Monday's format" },
        { id: "level-14", name: "Level 14 · Parameter rules: defaults, / and *" },
        { id: "level-15", name: "Level 15 · Lists and indexing" },
        { id: "level-16", name: "Level 16 · Looping over a list" },
        { id: "level-17", name: "Level 17 · Changing and joining lists" },
        { id: "level-18", name: "Level 18 · List slicing" },
        { id: "level-19", name: "Level 19 · Finding items with in" },
        { id: "level-20", name: "Level 20 · List methods and built-in functions" },
        { id: "level-21", name: "Level 21 · Copying lists" },
        { id: "level-22", name: "Level 22 · Processing lists" },
        { id: "level-23", name: "Level 23 · List comprehensions" },
        { id: "level-24", name: "Level 24 · Two-dimensional lists" },
        { id: "level-25", name: "Level 25 · Tuples" },
        { id: "level-26", name: "Level 26 · Dictionaries: make and read" },
        { id: "level-27", name: "Level 27 · Changing a dictionary" },
        { id: "level-28", name: "Level 28 · Looping and dictionary methods" },
        { id: "level-29", name: "Level 29 · Sets: unique items" },
        { id: "level-30", name: "Level 30 · Set math: union, intersection, difference" },
        { id: "level-31", name: "Level 31 · Lists, tuples, dicts, and sets together" },
        { id: "level-32", name: "Level 32 · Mission: Trade Journal" },
        { id: "level-33", name: "Level 33 · Mission: Session Stats" },
        { id: "level-34", name: "Level 34 · Test First, Build Deep" },
        { id: "level-35", name: "Level 35 · Test an AI Like a Client Would (M2 eval)" }
      ] },
    { id: 'math',     name: 'Math Placement', code: 'Placement test prep',          semester: 'fa26', color: '#FF9E45', status: 'active',
      trainer: 'math-placement.html',
      units: [
        { id: "ops", name: "Unit 1 · Numbers and order of operations" },
        { id: "pct", name: "Unit 2 · Percents, ratios and proportions" },
        { id: "data", name: "Unit 3 · Stats, probability and shapes" },
        { id: "expr", name: "Unit 4 · Expressions" },
        { id: "exp", name: "Unit 5 · Exponents" },
        { id: "lin", name: "Unit 6 · Linear equations" },
        { id: "ineq", name: "Unit 7 · Inequalities" },
        { id: "word", name: "Unit 8 · Word problems" },
        { id: "poly", name: "Unit 9 · Polynomials" },
        { id: "fact", name: "Unit 10 · Factoring" },
        { id: "quad", name: "Unit 11 · Quadratic equations" },
        { id: "line", name: "Unit 12 · Lines and graphs" },
        { id: "sys", name: "Unit 13 · Systems of equations" },
        { id: "stretch", name: "Unit 14 · College Algebra preview" }
      ] },
    { id: 'business', name: 'AI Business',    code: 'GEB 1432',                     semester: 'fa26', color: '#2FE6C8', status: 'active',
      trainer: 'ai-business.html',
      units: [
        { id: "ch1", name: "Ch 1 · Foundations" },
        { id: "ch2", name: "Ch 2 · Management" },
        { id: "ch3", name: "Ch 3 · Decision Making" },
        { id: "ch4", name: "Ch 4 · Ethics" },
        { id: "ch5", name: "Ch 5 · HR" },
        { id: "ch6", name: "Ch 6 · Marketing" },
        { id: "ch7", name: "Ch 7 · Operations" },
        { id: "ch8", name: "Ch 8 · Finance" }
      ] },
    { id: 'ethics',   name: 'Ethics Octagon', code: 'PHI 2680 · AI Ethics',         semester: 'fa26', color: '#6FC3FF', status: 'active',
      trainer: 'ethics-octagon.html',
      units: [
        { id: "rand", name: "Ayn Rand" },
        { id: "aristotle", name: "Aristotle" },
        { id: "bentham", name: "Jeremy Bentham" },
        { id: "mill", name: "John Stuart Mill" },
        { id: "kant", name: "Immanuel Kant" },
        { id: "ross", name: "W. D. Ross" },
        { id: "hobbes", name: "Thomas Hobbes" },
        { id: "locke", name: "John Locke" },
        { id: "rousseau", name: "Jean-Jacques Rousseau" },
        { id: "smith", name: "Adam Smith" },
        { id: "care", name: "Care Ethics" },
        { id: "beauvoir", name: "Simone de Beauvoir" },
        { id: "sartre", name: "Jean-Paul Sartre" },
        { id: "han", name: "Byung-Chul Han" },
        { id: "foucault", name: "Michel Foucault" },
        { id: "gramsci", name: "Antonio Gramsci" },
        { id: "latour", name: "Bruno Latour" },
        { id: "lanierweyl", name: "The WIRED Article: AI Is an Ideology" },
        { id: "partovi", name: "The Podcast: AI Is Not Above the Law" },
        { id: "ortega", name: "José Ortega y Gasset" },
        { id: "bates", name: "The Bates Reading: A Crisis of Decision" },
        { id: "nietzsche", name: "Friedrich Nietzsche" }
      ] },
    { id: 'english',  name: 'Writing Room',   code: 'ENC 1101 · English Comp',      semester: 'fa26', color: '#B48CFF', status: 'active',
      trainer: 'english-writing.html',
      units: [
        { id: "rhetoric", name: "Rhetoric 101" },
        { id: "plan", name: "Pick and Plan" },
        { id: "thesis", name: "Claim, Evidence, So What" },
        { id: "frame", name: "Open, Close, Connect" },
        { id: "patterns", name: "Shapes of an Essay" },
        { id: "reading", name: "Read Like an Investigator" },
        { id: "sources", name: "Source Detective" },
        { id: "notes", name: "Notes and Quote Sandwich" },
        { id: "summary", name: "Summary Sprint" },
        { id: "surgery", name: "Sentence Surgery" },
        { id: "surgery2", name: "Sentence Surgery 2" },
        { id: "punct", name: "Punctuation and Word Choice" },
        { id: "revise", name: "Revise, Edit, Peer-Review" },
        { id: "audience", name: "Audience Switch" },
        { id: "mla", name: "MLA + Annotated Bib" }
      ] },

    /* Semesters 2–6: built on ct-engine.js. Each trainer's content is ct-data/<id>.js (swap in the syllabus there). */
    /* Spring 2027 */
    { id: 'cai1001c', name: "AI Thinking", code: 'CAI 1001C', semester: 'sp27', color: '#E84BFF', status: 'active', engine: 'ct',
      trainer: 'cai1001c.html',
      units: [
        { id: "found", name: "Unit 1 \u00b7 What AI Is & Where It Came From" },
        { id: "learn", name: "Unit 2 \u00b7 How Machines Learn" },
        { id: "data", name: "Unit 3 \u00b7 Data Sets" },
        { id: "classify", name: "Unit 4 \u00b7 Classification in Python" },
        { id: "vision", name: "Unit 5 \u00b7 Computer Vision" },
        { id: "nlp", name: "Unit 6 \u00b7 Language AI & Chatbots" },
        { id: "robots", name: "Unit 7 \u00b7 Robots, RL & Self-Driving" },
        { id: "ethics", name: "Unit 8 \u00b7 AI Ethics & Law" },
        { id: "projects", name: "Unit 9 \u00b7 AI Projects (the FDE unit)" }
      ] },
    { id: 'cgs1540c', name: "Database Concepts & Design", code: 'CGS 1540C', semester: 'sp27', color: '#4F7BFF', status: 'active', engine: 'ct',
      trainer: 'cgs1540c.html',
      units: [
        { id: "bridge", name: "Unit 1 \u00b7 Bridge: Computer Basics for Databases" },
        { id: "basics", name: "Unit 2 \u00b7 Database Fundamentals" },
        { id: "concept", name: "Unit 3 \u00b7 Requirements & Conceptual Design" },
        { id: "design", name: "Unit 4 \u00b7 ER Diagrams & Normalization" },
        { id: "sql1", name: "Unit 5 \u00b7 SQL Basics" },
        { id: "sql2", name: "Unit 6 \u00b7 Joins, Subqueries & Indexes" },
        { id: "bi", name: "Unit 7 \u00b7 Business Intelligence & Warehouses" }
      ] },
    { id: 'cts1145', name: "Cloud Essentials", code: 'CTS 1145', semester: 'sp27', color: '#9DF7FF', status: 'active', engine: 'ct',
      trainer: 'cts1145.html',
      units: [
        { id: "concepts", name: "Unit 1 \u00b7 Cloud Fundamentals" },
        { id: "business", name: "Unit 2 \u00b7 The Business Case" },
        { id: "vendors", name: "Unit 3 \u00b7 Vendors & Shared Responsibility" },
        { id: "datacenter", name: "Unit 4 \u00b7 Data Center Fundamentals" },
        { id: "arch", name: "Unit 5 \u00b7 Cloud Architecture & Migration" },
        { id: "itsm", name: "Unit 6 \u00b7 IT Service Management & Ops" },
        { id: "workplace", name: "Unit 7 \u00b7 Workplace Skills" }
      ] },
    { id: 'pos2041', name: "American Federal Government", code: 'POS 2041', semester: 'sp27', color: '#FF6B6B', status: 'active', engine: 'ct',
      trainer: 'pos2041.html',
      units: [
        { id: "founding", name: "Unit 1 \u00b7 Founding & the Constitution" },
        { id: "federalism", name: "Unit 2 \u00b7 Federalism" },
        { id: "congress", name: "Unit 3 \u00b7 Congress" },
        { id: "president", name: "Unit 4 \u00b7 The Presidency & the Bureaucracy" },
        { id: "courts", name: "Unit 5 \u00b7 The Courts" },
        { id: "rights", name: "Unit 6 \u00b7 Civil Liberties & Civil Rights" },
        { id: "politics", name: "Unit 7 \u00b7 Elections, Parties, Media & Policy" },
        { id: "fcle", name: "Unit 8 \u00b7 Florida Civic Literacy Exam Prep" }
      ] },
    /* Summer 2027 */
    { id: 'cai2100c', name: "Machine Learning Foundations", code: 'CAI 2100C', semester: 'su27', color: '#FF4FB0', status: 'active', engine: 'ct',
      trainer: 'cai2100c.html',
      units: [
        { id: "tools", name: "Unit 1 \u00b7 Python Data Tools" },
        { id: "paradigms", name: "Unit 2 \u00b7 Learning Paradigms" },
        { id: "prep", name: "Unit 3 \u00b7 Data Prep & Exploration" },
        { id: "models", name: "Unit 4 \u00b7 Classification Models" },
        { id: "eval", name: "Unit 5 \u00b7 Evaluation & Deployment" },
        { id: "design", name: "Unit 6 \u00b7 Design Thinking & Ethics" }
      ] },
    { id: 'mac1105', name: "College Algebra", code: 'MAC 1105', semester: 'su27', color: '#FF9E45', status: 'active', engine: 'ct',
      trainer: 'mac1105.html',
      units: [
        { id: "eqs", name: "Unit 1 \u00b7 Equations, Absolute Value & Complex Numbers" },
        { id: "functions", name: "Unit 2 \u00b7 Functions & Graphs" },
        { id: "quad", name: "Unit 3 \u00b7 Quadratics" },
        { id: "poly", name: "Unit 4 \u00b7 Polynomials, Rationals & Systems" },
        { id: "explog", name: "Unit 5 \u00b7 Exponentials & Logarithms" },
        { id: "geo", name: "Unit 6 \u00b7 Circles, Distance & Midpoints" }
      ] },
    { id: 'cgs1060c', name: "Intro to Computer Technology", code: 'CGS 1060C', semester: 'su27', color: '#6FC3FF', status: 'active', engine: 'ct',
      trainer: 'cgs1060c.html',
      units: [
        { id: "hw", name: "Unit 1 \u00b7 Hardware, Software & the Web" },
        { id: "cloudmobile", name: "Unit 2 \u00b7 Cloud, Mobile & Networks" },
        { id: "security", name: "Unit 3 \u00b7 Cybersecurity & Ethics" },
        { id: "data", name: "Unit 4 \u00b7 Data, Databases & AI" },
        { id: "code", name: "Unit 5 \u00b7 Programming Concepts" },
        { id: "office", name: "Unit 6 \u00b7 Office, Email & Social Media" }
      ] },
    /* Fall 2027 */
    { id: 'cai2300c', name: "Natural Language Processing", code: 'CAI 2300C', semester: 'fa27', color: '#B48CFF', status: 'active', engine: 'ct',
      trainer: 'cai2300c.html',
      units: [
        { id: "found", name: "Unit 1 \u00b7 NLP Foundations" },
        { id: "prep", name: "Unit 2 \u00b7 Text Preprocessing" },
        { id: "vectors", name: "Unit 3 \u00b7 Word Vectors & Similarity" },
        { id: "data", name: "Unit 4 \u00b7 NLP Data & Visualization" },
        { id: "models", name: "Unit 5 \u00b7 NLP Models" },
        { id: "llm", name: "Unit 6 \u00b7 Transformers, BERT & GPT" },
        { id: "deploy", name: "Unit 7 \u00b7 Chatbots & Deployment" }
      ] },
    { id: 'cai2840c', name: "Computer Vision", code: 'CAI 2840C', semester: 'fa27', color: '#2FE6C8', status: 'active', engine: 'ct',
      trainer: 'cai2840c.html',
      units: [
        { id: "found", name: "Unit 1 \u00b7 Vision Foundations" },
        { id: "data", name: "Unit 2 \u00b7 Image Data & Preprocessing" },
        { id: "cnn", name: "Unit 3 \u00b7 Convolutional Neural Networks" },
        { id: "transfer", name: "Unit 4 \u00b7 Transfer Learning & Libraries" },
        { id: "gan", name: "Unit 5 \u00b7 Generative Models (GANs)" },
        { id: "vendor", name: "Unit 6 \u00b7 Vendor Tools, Edge AI & the Future" }
      ] },
    { id: 'sta2023', name: "Statistical Methods", code: 'STA 2023', semester: 'fa27', color: '#FFD25A', status: 'active', engine: 'ct',
      trainer: 'sta2023.html',
      units: [
        { id: "desc", name: "Unit 1 \u00b7 Describing Data" },
        { id: "z", name: "Unit 2 \u00b7 Z-Scores & the Normal Curve" },
        { id: "prob", name: "Unit 3 \u00b7 Probability & Counting" },
        { id: "dist", name: "Unit 4 \u00b7 Random Variables & the CLT" },
        { id: "ci", name: "Unit 5 \u00b7 Confidence Intervals" },
        { id: "tests", name: "Unit 6 \u00b7 Hypothesis Testing" },
        { id: "reg", name: "Unit 7 \u00b7 Correlation & Regression" }
      ] },
    { id: 'cts1800', name: "Web Page Development", code: 'CTS 1800', semester: 'fa27', color: '#FF4FB0', status: 'active', engine: 'ct',
      trainer: 'cts1800.html',
      units: [
        { id: "web", name: "Unit 1 \u00b7 How the Web Works" },
        { id: "html", name: "Unit 2 \u00b7 HTML Structure" },
        { id: "css", name: "Unit 3 \u00b7 CSS & Responsive Design" },
        { id: "js", name: "Unit 4 \u00b7 JavaScript Basics" },
        { id: "ship", name: "Unit 5 \u00b7 Publish & Maintain a Site" }
      ] },
    /* Spring 2028 */
    { id: 'cai2820c', name: "AI Application Solutions", code: 'CAI 2820C', semester: 'sp28', color: '#FFD25A', status: 'active', engine: 'ct',
      trainer: 'cai2820c.html',
      units: [
        { id: "team", name: "Unit 1 \u00b7 Team Setup & Communication" },
        { id: "scope", name: "Unit 2 \u00b7 Scoping & Acceptance Criteria" },
        { id: "lifecycle", name: "Unit 3 \u00b7 The AI Lifecycle in Practice" },
        { id: "ship", name: "Unit 4 \u00b7 Dashboards, Deployment & Security" },
        { id: "report", name: "Unit 5 \u00b7 Formal Report & Presentation" },
        { id: "issues", name: "Unit 6 \u00b7 Issues in AI" }
      ] },
    { id: 'mad2104', name: "Discrete Mathematics", code: 'MAD 2104', semester: 'sp28', color: '#6FC3FF', status: 'active', engine: 'ct',
      trainer: 'mad2104.html',
      units: [
        { id: "logic", name: "Unit 1 \u00b7 Logic & Boolean Algebra" },
        { id: "sets", name: "Unit 2 \u00b7 Sets, Relations & Functions" },
        { id: "count", name: "Unit 3 \u00b7 Combinatorics & Probability" },
        { id: "number", name: "Unit 4 \u00b7 Number Theory" },
        { id: "matrix", name: "Unit 5 \u00b7 Vectors & Matrices" },
        { id: "graphs", name: "Unit 6 \u00b7 Graph Theory" }
      ] },
    { id: 'phi2010', name: "Intro to Philosophy", code: 'PHI 2010', semester: 'sp28', color: '#B48CFF', status: 'active', engine: 'ct',
      trainer: 'phi2010.html',
      units: [
        { id: "skills", name: "Unit 1 \u00b7 Doing Philosophy" },
        { id: "logic", name: "Unit 2 \u00b7 Critical Thinking & Logic" },
        { id: "ethics", name: "Unit 3 \u00b7 Ethics" },
        { id: "know", name: "Unit 4 \u00b7 Epistemology" },
        { id: "meta", name: "Unit 5 \u00b7 Metaphysics & Mind" }
      ] },
    { id: 'phy1020', name: "General Education Physics", code: 'PHY 1020', semester: 'sp28', color: '#FF9E45', status: 'active', engine: 'ct',
      trainer: 'phy1020.html',
      units: [
        { id: "method", name: "Unit 1 \u00b7 Science, Units & Measurement" },
        { id: "motion", name: "Unit 2 \u00b7 Motion & Newton's Laws" },
        { id: "energy", name: "Unit 3 \u00b7 Energy, Momentum & Fluids" },
        { id: "heat", name: "Unit 4 \u00b7 Heat & Thermodynamics" },
        { id: "elec", name: "Unit 5 \u00b7 Electricity & Magnetism" },
        { id: "light", name: "Unit 6 \u00b7 Light, Relativity & the Atom" }
      ] }
  ],

  /* BUSINESS: the Business book on the desk */
  business: {
    name: 'Business Sector', phase: 'Phase 3',
    projects: [
      { id: 'pcm',    name: 'Perez Capital Management', note: 'Placeholder' },
      { id: 'ai-svc', name: 'AI Services · Miami',      note: 'Placeholder' },
      { id: 'david',  name: 'David Banegas · Art Gallery', note: 'First client · walk-through gallery tour + talking AI David', file: 'david/index.html', color: '#E8B949' },
      { id: 'twin',   name: 'Twin Capture Kit', note: 'My AI-twin capture app · clients, consent, photo/voice/video checks, client packs', color: '#FF6A55', planet: 'media/holo-twin.webp',
        links: [ { t: 'Open in Claude', u: 'https://claude.ai/artifact/2mwDnK3vTQNrqNyw2WfUEa' },
                 { t: 'Live camera', u: 'https://twin-capture-kit.higgsfield.app/kit/index.html' } ] },
      { id: 'pulse',  name: 'Pulse app',                note: 'Placeholder' }
    ]
  },

  /* UNDISCOVERED: removed 12/6/2026, since everything has its own book. Add goals back here if you ever want it. */
  future: []
};
