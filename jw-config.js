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
    { id: 'fa26', name: 'Semester 1', term: 'Fall 2026',   color: '#6FC3FF' },
    { id: 'sp27', name: 'Semester 2', term: 'Spring 2027', color: '#B48CFF' }
  ],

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
        { id: "level-34", name: "Level 34 · Test First, Build Deep" }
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
        { id: "thesis", name: "Claim, Evidence, So What" },
        { id: "sources", name: "Source Detective" },
        { id: "summary", name: "Summary Sprint" },
        { id: "surgery", name: "Sentence Surgery" },
        { id: "audience", name: "Audience Switch" },
        { id: "mla", name: "MLA + Annotated Bib" }
      ] },

    { id: 'cai1001c', name: 'AI Thinking',                 code: 'CAI 1001C', semester: 'sp27', color: '#E84BFF', status: 'soon',
      trainer: '', units: ['Unit 1', 'Unit 2', 'Unit 3'] },
    { id: 'cgs1540c', name: 'Database Concepts & Design', code: 'CGS 1540C', semester: 'sp27', color: '#4F7BFF', status: 'soon',
      trainer: '',  units: ['Unit 1', 'Unit 2', 'Unit 3'] },
    { id: 'cts1145',  name: 'Cloud Essentials',            code: 'CTS 1145',  semester: 'sp27', color: '#9DF7FF', status: 'soon',
      trainer: '', units: ['Unit 1', 'Unit 2', 'Unit 3'] },
    { id: 'pos2041',  name: 'American Federal Government', code: 'POS 2041',  semester: 'sp27', color: '#FF6B6B', status: 'soon',
      trainer: '', units: ['Unit 1', 'Unit 2', 'Unit 3'] }
  ],

  /* BUSINESS: the Business book on the desk */
  business: {
    name: 'Business Sector', phase: 'Phase 3',
    projects: [
      { id: 'pcm',    name: 'Perez Capital Management', note: 'Placeholder' },
      { id: 'ai-svc', name: 'AI Services · Miami',      note: 'Placeholder' },
      { id: 'david',  name: 'David Banegas · Art Gallery', note: 'First client · Banegas Gallery 2050, 3D site + AI David', file: 'david/index.html', color: '#E8B949' },
      { id: 'pulse',  name: 'Pulse app',                note: 'Placeholder' }
    ]
  },

  /* UNDISCOVERED: the locked book, goals you haven't started yet */
  future: [
    { id: 'bachelors', name: "Bachelor's degree" },
    { id: 'certs',     name: 'Certifications' },
    { id: 'next',      name: 'Next endeavor' }
  ]
};
