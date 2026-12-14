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
    { id: 'sp27', name: 'Semester 2', term: 'Spring 2027', color: '#B48CFF', ends: '2027-05-10' /* add starts: 'YYYY-MM-DD' from the syllabus: the Semester 1 Refresher counts down to it and pauses after it */ },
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
    { id: 'python',   name: 'Python',  code: 'COP 1047C · Intro to Python', semester: 'fa26', color: '#FF4FB0', status: 'active', engine: 'ct',
      trainer: 'cop1047c.html',
      units: [
        { id: "start", name: "Unit 1 \u00b7 Start here: variables, text and numbers" },
        { id: "flow", name: "Unit 2 \u00b7 Decisions, loops and debugging" },
        { id: "funcs", name: "Unit 3 \u00b7 Functions and exceptions" },
        { id: "data", name: "Unit 4 \u00b7 Lists, dictionaries and libraries" },
        { id: "files", name: "Unit 5 \u00b7 Files, CSV, JSON and patterns" },
        { id: "dev", name: "Unit 6 \u00b7 Testing, the terminal, Git and a clean setup" },
        { id: "bp", name: "Unit 7 \u00b7 Bachelor\u0027s+: classes, APIs and AI evals" },
        { id: "cap", name: "Unit 8 \u00b7 Capstone: the tested, documented Gradebook on GitHub" }
      ] },
    { id: 'math',     name: 'Math Placement', code: 'Placement test prep',          semester: 'fa26', color: '#FF9E45', status: 'active', engine: 'ct',
      trainer: 'accuplacer.html',
      units: [
        { id: "rn", name: "Unit 1 · Rational numbers, ratios and percents" },
        { id: "ex", name: "Unit 2 · Exponents, radicals and scientific notation" },
        { id: "le", name: "Unit 3 · Expressions, equations and inequalities" },
        { id: "la", name: "Unit 4 · Linear applications and graphs" },
        { id: "ps", name: "Unit 5 · Sets, probability and statistics" },
        { id: "ge", name: "Unit 6 · Geometry for the placement test" },
        { id: "bp", name: "Unit 7 · Bachelor's+: College Algebra and the math behind AI" },
        { id: "cap", name: "Unit 8 · Capstone: the placement mock and score plan" }
      ] },
    { id: 'business', name: 'AI Business',    code: 'GEB 1432',                     semester: 'fa26', color: '#2FE6C8', status: 'active', engine: 'ct',
      trainer: 'geb1432.html',
      units: [
        { id: "found", name: "Unit 1 · Foundations: Industry 4.0, what AI is and why businesses use it" },
        { id: "mgmt", name: "Unit 2 · Management, strategy and decisions" },
        { id: "resp", name: "Unit 3 · Responsible AI and the NIST framework" },
        { id: "people", name: "Unit 4 · People and customers: HR and marketing" },
        { id: "ops", name: "Unit 5 · Operations and finance" },
        { id: "work", name: "Unit 6 · Working with AI: prompts, checking and the two big ideas" },
        { id: "plus", name: "Unit 7 · Bachelor\u0027s+: building and judging AI for a client" },
        { id: "cap", name: "Unit 8 · Capstone: client discovery template and case files" }
      ] },
    { id: 'ethics',   name: 'Ethics Octagon', code: 'PHI 2680 · AI Ethics',         semester: 'fa26', color: '#6FC3FF', status: 'active', engine: 'ct',
      trainer: 'phi2680.html',
      units: [
        { id: "think", name: "Unit 1 · Think straight: arguments, facts and AI help" },
        { id: "tools", name: "Unit 2 · Four ways to judge right and wrong" },
        { id: "rights", name: "Unit 3 · Rights, consent and who is responsible" },
        { id: "power", name: "Unit 4 · Technology, power and freedom" },
        { id: "world", name: "Unit 5 · AI problems in the real world" },
        { id: "frame", name: "Unit 6 · Bachelor\u0027s+: frameworks and standards" },
        { id: "client", name: "Unit 7 · Ethics in client work" },
        { id: "cap", name: "Unit 8 · Capstone: the Responsible-AI checklist for clients" }
      ] },
    { id: 'english',  name: 'Writing Room',   code: 'ENC 1101 · English Comp',      semester: 'fa26', color: '#B48CFF', status: 'active', engine: 'ct',
      trainer: 'enc1101.html',
      units: [
        { id: "rhet", name: "Unit 1 \u00b7 Rhetoric and careful reading" },
        { id: "arg", name: "Unit 2 \u00b7 Plan and build the argument" },
        { id: "res", name: "Unit 3 \u00b7 Sources, notes, summaries and MLA" },
        { id: "sent", name: "Unit 4 \u00b7 Sentences and polish" },
        { id: "tw", name: "Unit 5 \u00b7 Technical writing (Google Technical Writing One)" },
        { id: "client", name: "Unit 6 \u00b7 Client writing: the FDE unit" },
        { id: "bplus", name: "Unit 7 \u00b7 Bachelor\u0027s+: Technical Writing Two" },
        { id: "cap", name: "Unit 8 \u00b7 Capstone: the one-page scope doc for David\u0027s gallery" }
      ] },

    /* Semesters 2–6: built on ct-engine.js. Each trainer's content is ct-data/<id>.js (swap in the syllabus there). */
    /* Spring 2027 */
    { id: 'cai1001c', name: "AI Thinking", code: 'CAI 1001C', semester: 'sp27', color: '#E84BFF', status: 'active', engine: 'ct',
      trainer: 'cai1001c.html',
      units: [
        { id: "what", name: "Unit 1 \u00b7 What AI is and where it came from" },
        { id: "data", name: "Unit 2 \u00b7 Data" },
        { id: "classify", name: "Unit 3 \u00b7 How machines learn and classify" },
        { id: "perceive", name: "Unit 4 \u00b7 Vision, language and speech" },
        { id: "robots", name: "Unit 5 \u00b7 Robots, planning and self-driving" },
        { id: "ethics", name: "Unit 6 \u00b7 Ethics, law and enterprise AI" },
        { id: "claude", name: "Unit 7 \u00b7 Bachelor\u0027s+: Working with Claude" },
        { id: "cap", name: "Unit 8 \u00b7 Capstone: M3 tool-using agent" }
      ] },
    { id: 'cgs1540c', name: "Database Concepts & Design", code: 'CGS 1540C', semester: 'sp27', color: '#4F7BFF', status: 'active', engine: 'ct',
      trainer: 'cgs1540c.html',
      units: [
        { id: "data", name: "Unit 1 \u00b7 Data basics" },
        { id: "design", name: "Unit 2 \u00b7 Design: from the client to the diagram" },
        { id: "sql", name: "Unit 3 \u00b7 SQL from zero" },
        { id: "speed", name: "Unit 4 \u00b7 Speed, trust and security" },
        { id: "engine", name: "Unit 5 \u00b7 Bachelor\u0027s+: inside the engine" },
        { id: "analytics", name: "Unit 6 \u00b7 Analytics, AI data and the cloud" },
        { id: "cap", name: "Unit 7 \u00b7 Capstone: Mr. Wood\u0027s database and Claude" }
      ] },
    { id: 'cts1145', name: "Cloud Essentials", code: 'CTS 1145', semester: 'sp27', color: '#9DF7FF', status: 'active', engine: 'ct',
      trainer: 'cts1145.html',
      units: [
        { id: "cloud", name: "Unit 1 \u00b7 Cloud basics" },
        { id: "business", name: "Unit 2 \u00b7 The business case and getting there" },
        { id: "vendors", name: "Unit 3 \u00b7 Vendors, core services, SLAs and AI" },
        { id: "security", name: "Unit 4 \u00b7 Security and shared responsibility" },
        { id: "ops", name: "Unit 5 \u00b7 Data centers, networks and operations" },
        { id: "pro", name: "Unit 6 \u00b7 Professional skills" },
        { id: "cap", name: "Unit 7 \u00b7 Capstone: deploy one real app, safely" }
      ] },
    { id: 'pos2041', name: "American Federal Government", code: 'POS 2041', semester: 'sp27', color: '#FF6B6B', status: 'active', engine: 'ct',
      trainer: 'pos2041.html',
      units: [
        { id: "roots", name: "Unit 1 \u00b7 Roots of American government" },
        { id: "founding", name: "Unit 2 \u00b7 The founding documents" },
        { id: "constitution", name: "Unit 3 \u00b7 The Constitution and federalism" },
        { id: "congress", name: "Unit 4 \u00b7 Congress" },
        { id: "president", name: "Unit 5 \u00b7 The Presidency and the bureaucracy" },
        { id: "courts", name: "Unit 6 \u00b7 The courts" },
        { id: "politics", name: "Unit 7 \u00b7 People, parties and elections" },
        { id: "rights", name: "Unit 8 \u00b7 Rights and public policy" },
        { id: "fcle", name: "Unit 9 \u00b7 Florida Civic Literacy Exam prep" },
        { id: "cap", name: "Unit 10 \u00b7 Capstone: AI Rules Brief" }
      ] },
    { id: 'ios', name: "iPhone Apps", code: 'COP 2664 / COP 2658', semester: 'sp27', color: '#D4A34B', status: 'active', engine: 'ct',
      trainer: 'cop2664.html',
      units: [
        { id: "swift", name: "Unit 1 \u00b7 The Swift language" },
        { id: "ui", name: "Unit 2 \u00b7 SwiftUI basics" },
        { id: "app", name: "Unit 3 \u00b7 App structure" },
        { id: "data", name: "Unit 4 \u00b7 Data and the network" },
        { id: "plus", name: "Unit 5 \u00b7 Bachelor\u0027s+: school-sheet topics in Swift (check syllabus)" },
        { id: "cap", name: "Unit 6 \u00b7 Capstone: an iPhone app for a client tool" }
      ] },
    /* Summer 2027 */
    { id: 'cai2100c', name: "Machine Learning Foundations", code: 'CAI 2100C', semester: 'su27', color: '#FF4FB0', status: 'active', engine: 'ct',
      trainer: 'cai2100c.html',
      units: [
        { id: "tools", name: "Unit 1 \u00b7 Python data toolkit" },
        { id: "big", name: "Unit 2 \u00b7 ML big picture" },
        { id: "regress", name: "Unit 3 \u00b7 Regression" },
        { id: "classify", name: "Unit 4 \u00b7 Classification" },
        { id: "right", name: "Unit 5 \u00b7 Doing it right" },
        { id: "beyond", name: "Unit 6 \u00b7 Beyond supervised" },
        { id: "people", name: "Unit 7 \u00b7 Ethics and people" },
        { id: "deploy", name: "Unit 8 \u00b7 Deploy and Bachelor's+" },
        { id: "cap", name: "Unit 9 \u00b7 Capstone: lead-scoring model" }
      ] },
    { id: 'mac1105', name: "College Algebra", code: 'MAC 1105', semester: 'su27', color: '#FF9E45', status: 'active', engine: 'ct',
      trainer: 'mac1105.html',
      units: [
        { id: "br", name: "Unit 1 \u00b7 Warm-up bridge: absolute value" },
        { id: "cx", name: "Unit 2 \u00b7 Complex numbers" },
        { id: "fn", name: "Unit 3 \u00b7 Functions" },
        { id: "qd", name: "Unit 4 \u00b7 Quadratics" },
        { id: "sy", name: "Unit 5 \u00b7 Systems of equations and inequalities" },
        { id: "el", name: "Unit 6 \u00b7 Exponentials and logarithms" },
        { id: "pr", name: "Unit 7 \u00b7 Polynomial and rational functions" },
        { id: "ci", name: "Unit 8 \u00b7 Circles, distance and midpoint" },
        { id: "ml", name: "Unit 9 \u00b7 Bachelor's+: the math behind machine learning" },
        { id: "cap", name: "Unit 10 \u00b7 Capstone: the Math-for-ML cheat sheet and checker" }
      ] },
    { id: 'cgs1060c', name: "Intro to Computer Technology", code: 'CGS 1060C', semester: 'su27', color: '#6FC3FF', status: 'active', engine: 'ct',
      trainer: 'cgs1060c.html',
      units: [
        { id: "hw", name: "Unit 1 \u00b7 How computers work" },
        { id: "web", name: "Unit 2 \u00b7 Web and cloud" },
        { id: "mobile", name: "Unit 3 \u00b7 Mobile and communication" },
        { id: "security", name: "Unit 4 \u00b7 Security" },
        { id: "data", name: "Unit 5 \u00b7 Data and programming" },
        { id: "office", name: "Unit 6 \u00b7 Office skills" },
        { id: "ai", name: "Unit 7 \u00b7 AI and ethics" },
        { id: "dev", name: "Unit 8 \u00b7 Bachelor's+: developer tools" },
        { id: "cap", name: "Unit 9 \u00b7 Capstone: FDE dev setup" }
      ] },
    /* Fall 2027 */
    { id: 'cai2300c', name: "Natural Language Processing", code: 'CAI 2300C', semester: 'fa27', color: '#B48CFF', status: 'active', engine: 'ct',
      trainer: 'cai2300c.html',
      units: [
        { id: "text", name: "Unit 1 \u00b7 Text basics" },
        { id: "sim", name: "Unit 2 \u00b7 Similarity and data" },
        { id: "classic", name: "Unit 3 \u00b7 Classic models" },
        { id: "neural", name: "Unit 4 \u00b7 Neural language" },
        { id: "xformer", name: "Unit 5 \u00b7 Transformers" },
        { id: "llm", name: "Unit 6 \u00b7 Using LLMs" },
        { id: "chat", name: "Unit 7 \u00b7 Chatbots and ethics" },
        { id: "cap", name: "Unit 8 \u00b7 Capstone" }
      ] },
    { id: 'cai2840c', name: "Computer Vision", code: 'CAI 2840C', semester: 'fa27', color: '#2FE6C8', status: 'active', engine: 'ct',
      trainer: 'cai2840c.html',
      units: [
        { id: "u1", name: "Unit 1 \u00b7 Seeing as math" },
        { id: "u2", name: "Unit 2 \u00b7 Data" },
        { id: "u3", name: "Unit 3 \u00b7 CNNs" },
        { id: "u4", name: "Unit 4 \u00b7 Transfer learning" },
        { id: "u5", name: "Unit 5 \u00b7 Tools" },
        { id: "u6", name: "Unit 6 \u00b7 Generative and edge" },
        { id: "u7", name: "Unit 7 \u00b7 Ethics and future" },
        { id: "u8", name: "Unit 8 \u00b7 Capstone: image tagger" }
      ] },
    { id: 'sta2023', name: "Statistical Methods", code: 'STA 2023', semester: 'fa27', color: '#FFD25A', status: 'active', engine: 'ct',
      trainer: 'sta2023.html',
      units: [
        { id: "data", name: "Unit 1 \u00b7 Data" },
        { id: "desc", name: "Unit 2 \u00b7 Describing Data" },
        { id: "prob", name: "Unit 3 \u00b7 Counting and Probability" },
        { id: "dist", name: "Unit 4 \u00b7 Distributions" },
        { id: "ci", name: "Unit 5 \u00b7 Estimating" },
        { id: "tests", name: "Unit 6 \u00b7 Testing" },
        { id: "rel", name: "Unit 7 \u00b7 Relationships (Bachelor's+)" },
        { id: "cap", name: "Unit 8 \u00b7 Capstone: Is the Pass Rate Real?" }
      ] },
    { id: 'cts1800', name: "Web Page Development", code: 'CTS 1800', semester: 'fa27', color: '#FF4FB0', status: 'active', engine: 'ct',
      trainer: 'cts1800.html',
      units: [
        { id: "web", name: "Unit 1 \u00b7 Web basics" },
        { id: "html", name: "Unit 2 \u00b7 HTML" },
        { id: "css", name: "Unit 3 \u00b7 CSS" },
        { id: "js", name: "Unit 4 \u00b7 JavaScript" },
        { id: "run", name: "Unit 5 \u00b7 Running a site" },
        { id: "craft", name: "Unit 6 \u00b7 Craft and tooling" },
        { id: "pro", name: "Unit 7 \u00b7 Professional" },
        { id: "plus", name: "Unit 8 \u00b7 Bachelor's+: React, servers and Next.js" },
        { id: "cap", name: "Unit 9 \u00b7 Capstone: rebuild one client site in Next.js" }
      ] },
    /* Spring 2028 */
    { id: 'cai2820c', name: "AI Application Solutions", code: 'CAI 2820C', semester: 'sp28', color: '#FFD25A', status: 'active', engine: 'ct',
      trainer: 'cai2820c.html',
      units: [
        { id: "team", name: "Unit 1 \u00b7 Team Setup & Requirements" },
        { id: "scope", name: "Unit 2 \u00b7 Client Discovery & Scoping" },
        { id: "life", name: "Unit 3 \u00b7 The AI Lifecycle in Practice" },
        { id: "evals", name: "Unit 4 \u00b7 Evals & Reliability" },
        { id: "ship", name: "Unit 5 \u00b7 Deploy & Run" },
        { id: "risk", name: "Unit 6 \u00b7 Responsibility & Risk" },
        { id: "comm", name: "Unit 7 \u00b7 Report, Handoff & Presentation" },
        { id: "cap", name: "Unit 8 \u00b7 Capstone: One Real Client System" }
      ] },
    { id: 'mad2104', name: "Discrete Mathematics", code: 'MAD 2104', semester: 'sp28', color: '#6FC3FF', status: 'active', engine: 'ct',
      trainer: 'mad2104.html',
      units: [
        { id: "logic", name: "Unit 1 \u00b7 Logic" },
        { id: "sets", name: "Unit 2 \u00b7 Sets, functions and relations" },
        { id: "proofs", name: "Unit 3 \u00b7 Proofs" },
        { id: "counting", name: "Unit 4 \u00b7 Counting" },
        { id: "numprob", name: "Unit 5 \u00b7 Number theory and probability" },
        { id: "matrix", name: "Unit 6 \u00b7 Vectors & Matrices" },
        { id: "graphs", name: "Unit 7 \u00b7 Graphs and state machines" },
        { id: "capstone", name: "Unit 8 \u00b7 Capstone: agent workflow model" }
      ] },
    { id: 'phi2010', name: "Intro to Philosophy", code: 'PHI 2010', semester: 'sp28', color: '#B48CFF', status: 'active', engine: 'ct',
      trainer: 'phi2010.html',
      units: [
        { id: "tools", name: "Unit 1 \u00b7 Thinking tools" },
        { id: "knowledge", name: "Unit 2 \u00b7 Knowledge" },
        { id: "reality", name: "Unit 3 \u00b7 Reality and mind" },
        { id: "ethics", name: "Unit 4 \u00b7 Ethics" },
        { id: "society", name: "Unit 5 \u00b7 Society and beyond" },
        { id: "writing", name: "Unit 6 \u00b7 Writing philosophy" },
        { id: "fde", name: "Unit 7 \u00b7 Philosophy for the FDE" },
        { id: "capstone", name: "Unit 8 \u00b7 Capstone (FDE)" }
      ] },
    { id: 'phy1020', name: "General Education Physics", code: 'PHY 1020', semester: 'sp28', color: '#FF9E45', status: 'active', engine: 'ct',
      trainer: 'phy1020.html',
      units: [
        { id: "method", name: "Unit 1 \u00b7 Doing science" },
        { id: "motion", name: "Unit 2 \u00b7 Motion and forces" },
        { id: "conserve", name: "Unit 3 \u00b7 Conservation laws" },
        { id: "fluids", name: "Unit 4 \u00b7 Fluids and heat" },
        { id: "em", name: "Unit 5 \u00b7 Electricity and magnetism" },
        { id: "light", name: "Unit 6 \u00b7 Light" },
        { id: "modern", name: "Unit 7 \u00b7 Modern physics" },
        { id: "fde", name: "Unit 8 \u00b7 The physics behind devices" }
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
      { id: 'vscode-github', name: 'VS Code + GitHub', note: 'Tools trainer · move around VS Code and GitHub, Practice Lab in Python, SQL, JS, Bash and Swift', file: 'vscode-github.html', color: '#4DA3FF' },
      { id: 'pulse',  name: 'Pulse app',                note: 'Placeholder' }
    ]
  },

  /* UNDISCOVERED: removed 12/6/2026, since everything has its own book. Add goals back here if you ever want it. */
  future: []
};
