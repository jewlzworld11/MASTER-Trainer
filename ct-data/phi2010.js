/* PHI 2010 · Introduction to Philosophy · Spring 2028 · built to LESSON_STANDARD.md (12/13/2026).
   29 lessons in 8 units: the 21 from master-trainer-drafts/PHI2010 plus 8 lessons (phi2010-build/new-lessons.js) that fold in old-outline topics the draft skipped: Socratic questioning, thought experiments, steelmanning, weighing evidence, science, testimony and misinformation, consciousness, personal identity.
   Ethics lessons link to phi2680.html (Ethics Octagon) rather than repeat it. Go deeper and Stuck? Refresh it links live in TOPIC_LINKS.json (keys phi2010.*). When the syllabus arrives: set syllabus.loaded = true, fill syllabus.info, add SCHOOL tags to match the schedule. */
window.CT = {
 "id": "phi2010",
 "name": "Intro to Philosophy",
 "code": "PHI 2010",
 "term": "Spring 2028",
 "color": "#B48CFF",
 "bg": "ethics",
 "title": [
  "Philosophy",
  "Hall"
 ],
 "lede": "How to think clearly about the hardest questions, including what minds and machines are. <b>29 lessons in 8 units</b>: thinking tools, knowledge, mind and reality, ethics, society, writing, and AI. It ends with a one-page audit of a real AI claim. Ethics goes deeper in your Ethics Octagon.",
 "why": [
  {
   "b": "For class",
   "s": "Philosophical skills, critical thinking and logic, ethics, epistemology and metaphysics, and other branches. Writing-intensive."
  },
  {
   "b": "For the FDE job",
   "s": "Liaison lane: arguing a position clearly and spotting weak reasoning in vendor claims and proposals."
  },
  {
   "b": "Head start",
   "s": "You already met Kant, Mill, Bentham and Aristotle in the Ethics Octagon. They come back here."
  }
 ],
 "fde": {
  "big": "Clients and AI vendors make claims all day. An FDE who can break an argument into premises and test them protects the client from hype and makes recommendations that hold up.",
  "lanes": {
   "L": "Clear arguments, persuasive writing, ethical judgment.",
   "A": "Thinking clearly about what AI \"knows\" and its limits."
  }
 },
 "syllabus": {
  "loaded": false,
  "source": "https://www.mdc.edu/asa/documents/competencies/pdf/PHI2010%20Introduction%20to%20Philosophy.pdf",
  "info": [
   [
    "Professor",
    "TBA · add from syllabus"
   ],
   [
    "Writing",
    "Gordon Rule (writing-intensive)"
   ],
   [
    "Alternatives",
    "HUM 1020, ARH 1000, MUL 1010, THE 2000, LIT 2000"
   ]
  ]
 },
 "path": [
  {
   "t": "OpenStax · Introduction to Philosophy",
   "u": "https://openstax.org/details/books/introduction-philosophy",
   "s": "Free textbook covering logic, epistemology, metaphysics and ethics.",
   "tag": "Free",
   "start": {
    "u": "https://openstax.org/books/introduction-philosophy/pages/1-introduction",
    "t": "Start with chapter 1 ›"
   }
  },
  {
   "t": "Stanford Encyclopedia of Philosophy",
   "u": "https://plato.stanford.edu/",
   "s": "Trusted, deep entries on every thinker and idea. Use it for papers.",
   "tag": "Free"
  },
  {
   "t": "Crash Course (YouTube)",
   "u": "https://www.youtube.com/@crashcourse",
   "s": "Search \"Crash Course Philosophy\": 46 short, lively episodes.",
   "tag": "Free video"
  },
  {
   "t": "Your Ethics Octagon",
   "u": "phi2680.html",
   "s": "Review the fighters you already studied. Many come back here.",
   "tag": "Your trainer"
  }
 ],
 "units": [
  {
   "id": "tools",
   "title": "Thinking tools",
   "lanes": [
    "L",
    "A"
   ],
   "sum": "What philosophy is, how arguments work, deduction and induction, fallacies, plus Socratic questions, thought experiments, steelmanning and weighing evidence.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "What philosophy is, how arguments work, deduction and induction, fallacies, plus Socratic questions, thought experiments, steelmanning and weighing evidence."
     ]
    }
   ],
   "terms": [
    [
     "Philosophy",
     "Careful thinking about questions facts alone cannot settle."
    ],
    [
     "Epistemology",
     "The study of knowledge and justification."
    ],
    [
     "Metaphysics",
     "The study of what exists and what it is like."
    ],
    [
     "Define your terms",
     "Say what a key word means before you argue with it."
    ],
    [
     "Argument",
     "Premises offered as reasons for a conclusion."
    ],
    [
     "Premise",
     "A statement used as a reason."
    ],
    [
     "Conclusion",
     "The statement the premises support."
    ],
    [
     "Unstated premise",
     "A needed assumption nobody says aloud."
    ]
   ],
   "fde": "Vague goals and hype are the first thing you fix on a client project. Ask clear questions, break claims into reasons, and test them.",
   "res": [
    {
     "t": "Stanford Encyclopedia of Philosophy: Socrates",
     "u": "https://plato.stanford.edu/entries/socrates/",
     "s": "Stanford Encyclopedia of Philosophy",
     "tag": "Free"
    },
    {
     "t": "Stanford Encyclopedia of Philosophy: Argument and Argumentation",
     "u": "https://plato.stanford.edu/entries/argument/",
     "s": "Stanford Encyclopedia of Philosophy",
     "tag": "Free"
    },
    {
     "t": "Stanford Encyclopedia of Philosophy: Inductive Logic",
     "u": "https://plato.stanford.edu/entries/logic-inductive/",
     "s": "Stanford Encyclopedia of Philosophy",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Which question is most clearly philosophical?",
     "o": [
      "What makes a belief count as knowledge?",
      "Which button is blue?",
      "How many users logged in today?",
      "What is the price of the cloud plan?"
     ],
     "a": 0,
     "why": "Facts can answer the first, third and fourth. The second asks what knowledge itself is."
    },
    {
     "q": "A premise is...",
     "o": [
      "A reason offered for a claim",
      "The claim being defended",
      "A definition of a word",
      "A fallacy"
     ],
     "a": 0,
     "why": "Premises are the supports. The conclusion is what they support."
    },
    {
     "q": "A valid deductive argument means...",
     "o": [
      "The premises are true",
      "The conclusion is probable",
      "The conclusion cannot be false if the premises are true",
      "The argument is short"
     ],
     "a": 2,
     "why": "Validity is about the link between premises and conclusion, not whether the premises are true."
    },
    {
     "q": "A straw man...",
     "o": [
      "Counts too few cases",
      "Offers two options only",
      "Attacks the speaker",
      "Attacks a weakened version of the view"
     ],
     "a": 3,
     "why": "You knock down a distorted version and ignore the real claim."
    },
    {
     "q": "What is the main goal of Socratic questioning?",
     "o": [
      "Finding out what someone means and why they believe it",
      "Proving the other person wrong",
      "Ending the conversation quickly",
      "Giving your own opinion"
     ],
     "a": 0,
     "why": "It is a tool for understanding, not for winning."
    },
    {
     "q": "What is a thought experiment?",
     "o": [
      "A guess",
      "An imagined situation built to test an idea",
      "A lab test with a small sample",
      "A survey"
     ],
     "a": 1,
     "why": "It is reasoning through a designed scenario."
    },
    {
     "q": "A steelman is...",
     "o": [
      "A personal attack",
      "A statistic",
      "The strongest fair version of a view",
      "A weak version of a view"
     ],
     "a": 2,
     "why": "It is the version the best supporter would accept."
    },
    {
     "q": "Which is usually stronger evidence?",
     "o": [
      "A testimonial the seller picked",
      "A confident tone",
      "A famous logo",
      "A controlled test with a comparison"
     ],
     "a": 3,
     "why": "A fair comparison limits bias."
    }
   ],
   "teach": "Explain to a client how you turn \"the AI is smart\" into a claim you can check, in 5 sentences.",
   "lessons": [
    {
     "id": "1-1",
     "t": "What philosophy is and does",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Philosophy",
     "lanes": [
      "L",
      "A"
     ],
     "mins": 20,
     "why": "A client's operations lead says, \"Our new AI assistant understands our customers.\" Everyone nods. You ask one question: \"What would count as proof that it understands?\" The room goes quiet. That question is philosophy at work, and it just saved the project from a vague promise.",
     "learn": [
      {
       "h": "What philosophy is",
       "p": [
        "<b>Philosophy</b> is careful thinking about questions that facts alone cannot settle, such as what counts as knowledge, what is right, and what a mind is.",
        "It works by asking for reasons. A philosopher does not only say what they believe. They say why, and they expect the reason to be tested."
       ]
      },
      {
       "h": "The main branches",
       "p": [
        "<b>Logic</b>: what makes reasoning good. <b>Epistemology</b>: what knowledge is and how we get it. <b>Metaphysics</b>: what exists and what it is like. <b>Ethics</b>: how we should act. <b>Political philosophy</b>: what a fair society looks like. <b>Aesthetics</b>: what beauty and art are.",
        "This class touches all of them, so you can see how they connect."
       ]
      },
      {
       "h": "Why it is a skill, not trivia",
       "p": [
        "Philosophy trains three habits you can use anywhere: define your terms, lay out your reasons, and look for the strongest objection to your own view.",
        "Those habits are the same ones a good engineer uses when a spec is unclear."
       ]
      }
     ],
     "worked": {
      "setup": "A manager says, \"Our chatbot is intelligent.\"",
      "steps": [
       {
        "do": "Spot the vague word.",
        "why": "\"Intelligent\" could mean passes tests, talks fluently, or really understands."
       },
       {
        "do": "Ask for the test.",
        "why": "\"What result would make you say it is not intelligent?\""
       },
       {
        "do": "Restate it as a claim you can check.",
        "why": "\"The chatbot answers 90% of billing questions correctly.\""
       }
      ],
      "result": "A fuzzy claim becomes a checkable one once you define the key word."
     },
     "turn": {
      "q": "Which branch of philosophy asks \"What is knowledge?\" Type one word.",
      "a": [
       "epistemology"
      ],
      "hint": "It starts with \"episteme\", a Greek word often translated as knowledge.",
      "sol": "Epistemology. Metaphysics asks what exists, and ethics asks how to act."
     },
     "field": {
      "client": "First meeting with a client",
      "ask": "You ask what each big word in the project goal means in numbers, so everyone agrees on what \"success\" is."
     },
     "explain": "In your own words: what is the difference between a belief and a belief with reasons?",
     "quiz": [
      {
       "q": "Which question is most clearly philosophical?",
       "o": [
        "What makes a belief count as knowledge?",
        "Which button is blue?",
        "How many users logged in today?",
        "What is the price of the cloud plan?"
       ],
       "a": 0,
       "why": "Facts can answer the first, third and fourth. The second asks what knowledge itself is."
      },
      {
       "q": "Ethics is the branch that asks...",
       "o": [
        "How we should act",
        "How to reason validly",
        "What beauty is",
        "What exists"
       ],
       "a": 0,
       "why": "Ethics deals with right and wrong action. Metaphysics asks what exists."
      },
      {
       "q": "A good first move on a vague claim is to...",
       "o": [
        "Define the key terms",
        "Ignore it",
        "Agree to keep the peace",
        "Repeat it louder"
       ],
       "a": 0,
       "why": "Defining terms turns a slogan into something you can test."
      },
      {
       "q": "Philosophy mainly works by...",
       "o": [
        "Memorizing names",
        "Giving and testing reasons",
        "Collecting votes",
        "Running lab experiments only"
       ],
       "a": 1,
       "why": "Reasons that can be tested are the core method."
      },
      {
       "q": "Which pair is correctly matched?",
       "o": [
        "Metaphysics and right action",
        "Logic and beauty",
        "Epistemology and knowledge",
        "Aesthetics and validity"
       ],
       "a": 2,
       "why": "Epistemology studies knowledge. The other pairs mix up branches."
      }
     ],
     "cards": [
      [
       "Philosophy",
       "Careful thinking about questions facts alone cannot settle."
      ],
      [
       "Epistemology",
       "The study of knowledge and justification."
      ],
      [
       "Metaphysics",
       "The study of what exists and what it is like."
      ],
      [
       "Define your terms",
       "Say what a key word means before you argue with it."
      ]
     ],
     "best": {
      "t": "Stanford Encyclopedia of Philosophy: Socrates",
      "u": "https://plato.stanford.edu/entries/socrates/",
      "by": "Stanford Encyclopedia of Philosophy",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "1A_CAkYt3GY",
       "t": "What is Philosophy?: Crash Course Philosophy #1",
       "by": "CrashCourse"
      }
     },
     "img": "media/lesson-phi2010-1-1.jpg",
     "imgAlt": "A pair of hands setting a brass compass on a map of unmarked islands",
     "refresh": "phi2010.1_1"
    },
    {
     "id": "1-2",
     "t": "Arguments: premises and conclusions",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Logic",
     "lanes": [
      "L",
      "A"
     ],
     "mins": 25,
     "why": "A vendor's slide says: \"Our model scored 98% on the demo, so it will work in your warehouse.\" It sounds convincing, but you cannot test a sentence until you see its parts. Splitting it into reasons and a conclusion shows exactly where it is weak.",
     "learn": [
      {
       "h": "What an argument is",
       "p": [
        "In logic, an <b>argument</b> is a set of statements where some, the <b>premises</b>, are offered as reasons to accept another, the <b>conclusion</b>.",
        "It does not mean a fight. A calm paragraph can be an argument, and a loud rant may contain none."
       ]
      },
      {
       "h": "Finding the parts",
       "p": [
        "Look for the claim being defended. That is the conclusion. Then ask what is given as support. Those are the premises.",
        "Clue words help. <b>Therefore</b>, <b>so</b> and <b>thus</b> often flag a conclusion. <b>Because</b>, <b>since</b> and <b>given that</b> often flag premises."
       ]
      },
      {
       "h": "Standard form",
       "p": [
        "Write each premise on its own line, then the conclusion. Fill in any hidden premise (an <b>unstated premise</b>) so the whole thing is visible.",
        "Example: P1 The demo scored 98%. P2 (hidden) The warehouse looks like the demo. C The model will work in the warehouse. Now P2 is open to challenge."
       ]
      }
     ],
     "worked": {
      "setup": "\"The model scored 98% on the demo, so it will work in your warehouse.\"",
      "steps": [
       {
        "do": "Find the conclusion.",
        "why": "\"It will work in your warehouse.\" The word \"so\" points to it."
       },
       {
        "do": "List the stated premise.",
        "why": "P1: The model scored 98% on the demo."
       },
       {
        "do": "Add the hidden premise.",
        "why": "P2: The warehouse data looks like the demo data."
       },
       {
        "do": "Challenge it.",
        "why": "Ask how the demo data was chosen and how it compares to the warehouse."
       }
      ],
      "result": "The argument hangs on a premise nobody said out loud."
     },
     "turn": {
      "q": "In \"The server crashed, therefore we must add a backup,\" what is the conclusion? Type its last three words.",
      "a": [
       "add a backup",
       "we must add a backup",
       "must add a backup"
      ],
      "hint": "The clue word \"therefore\" comes right before the conclusion.",
      "sol": "\"We must add a backup\" is the conclusion. \"The server crashed\" is the premise."
     },
     "field": {
      "client": "Reading a vendor pitch",
      "ask": "You write the pitch as premises and a conclusion, then mark each premise as checked, unchecked, or hidden."
     },
     "explain": "In your own words: why is a hidden premise risky?",
     "quiz": [
      {
       "q": "A premise is...",
       "o": [
        "A reason offered for a claim",
        "The claim being defended",
        "A definition of a word",
        "A fallacy"
       ],
       "a": 0,
       "why": "Premises are the supports. The conclusion is what they support."
      },
      {
       "q": "Which word often signals a conclusion?",
       "o": [
        "Since",
        "Because",
        "Therefore",
        "Given that"
       ],
       "a": 2,
       "why": "\"Therefore\" points forward to the conclusion."
      },
      {
       "q": "An unstated premise is...",
       "o": [
        "The conclusion",
        "A mistake in grammar",
        "A needed reason left unspoken",
        "An example"
       ],
       "a": 2,
       "why": "Arguments often rely on an assumption nobody says aloud, so you write it out."
      },
      {
       "q": "Which is an argument?",
       "o": [
        "Wow!",
        "What time is it?",
        "Close the door.",
        "It is raining, so bring an umbrella."
       ],
       "a": 3,
       "why": "It gives a reason (rain) for a claim (bring an umbrella). The others do not."
      },
      {
       "q": "Why put an argument in standard form?",
       "o": [
        "To make it longer",
        "To see each premise and test it",
        "To hide the conclusion",
        "To sound formal"
       ],
       "a": 1,
       "why": "Seeing every part lets you test each premise separately."
      }
     ],
     "cards": [
      [
       "Argument",
       "Premises offered as reasons for a conclusion."
      ],
      [
       "Premise",
       "A statement used as a reason."
      ],
      [
       "Conclusion",
       "The statement the premises support."
      ],
      [
       "Unstated premise",
       "A needed assumption nobody says aloud."
      ]
     ],
     "best": {
      "t": "Stanford Encyclopedia of Philosophy: Argument and Argumentation",
      "u": "https://plato.stanford.edu/entries/argument/",
      "by": "Stanford Encyclopedia of Philosophy",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "NKEhdsnKKHs",
       "t": "How to Argue - Philosophical Reasoning: Crash Course Philosophy",
       "by": "CrashCourse"
      }
     },
     "img": "media/lesson-phi2010-1-2.jpg",
     "imgAlt": "A ledger page with two columns of short brass-pinned notes feeding into one larger note",
     "refresh": "phi2010.1_2"
    },
    {
     "id": "1-3",
     "t": "Deductive vs inductive reasoning",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Logic",
     "lanes": [
      "L",
      "A"
     ],
     "mins": 25,
     "why": "Your team's model failed on 3 of 10 test photos. A teammate says, \"Every model fails sometimes, so this one is fine.\" Another says, \"It worked on all ten yesterday, so it will always work.\" Two different kinds of reasoning are being mixed, and each deserves a different kind of scrutiny.",
     "learn": [
      {
       "h": "Deductive arguments",
       "p": [
        "A <b>deductive</b> argument tries to make the conclusion certain if the premises are true. If it succeeds, it is <b>valid</b>: the conclusion cannot be false while the premises are true.",
        "Example: All invoices need approval. This is an invoice. So this needs approval."
       ]
      },
      {
       "h": "Inductive arguments",
       "p": [
        "An <b>inductive</b> argument tries to make the conclusion probable, not certain. It goes from observed cases to a wider claim.",
        "Example: The last 50 deployments went fine, so the next one will probably go fine. A strong inductive argument still allows the conclusion to be false."
       ]
      },
      {
       "h": "Validity and soundness",
       "p": [
        "<b>Valid</b> is about structure. <b>Sound</b> means valid and every premise is actually true. For induction we say <b>strong</b> or <b>weak</b>, and <b>cogent</b> when it is strong with true premises.",
        "A valid argument can have false premises. Example: All cats are robots. Milo is a cat. So Milo is a robot. Valid, but not sound."
       ]
      }
     ],
     "worked": {
      "setup": "Test results: 50 of 50 earlier deployments went fine. Claim: the next one will go fine.",
      "steps": [
       {
        "do": "Which kind is it?",
        "why": "Inductive. It generalizes from past cases."
       },
       {
        "do": "Can it be certain?",
        "why": "No. Case 51 could differ."
       },
       {
        "do": "Is it strong?",
        "why": "Fairly, if the new deployment is like the old ones. If the setup changed, it is weaker."
       }
      ],
      "result": "Induction gives degrees of support, so ask how similar the new case is to the old ones."
     },
     "turn": {
      "q": "\"All managers sign off. Rosa is a manager. So Rosa signs off.\" Is this deductive or inductive? Type one word.",
      "a": [
       "deductive"
      ],
      "hint": "Does the conclusion follow with certainty if the premises hold?",
      "sol": "Deductive. If both premises are true, the conclusion must be true."
     },
     "field": {
      "client": "Judging model test results",
      "ask": "You treat \"it passed our tests\" as inductive evidence and ask how close the tests are to real use."
     },
     "explain": "In your own words: why can a valid argument still be a bad one?",
     "quiz": [
      {
       "q": "A valid deductive argument means...",
       "o": [
        "The premises are true",
        "The conclusion is probable",
        "The conclusion cannot be false if the premises are true",
        "The argument is short"
       ],
       "a": 2,
       "why": "Validity is about the link between premises and conclusion, not whether the premises are true."
      },
      {
       "q": "Which is inductive?",
       "o": [
        "Every raven I have seen is black, so the next one will be black.",
        "All squares have four sides. This is a square, so it has four sides.",
        "If it rains, the road is wet. It rains, so the road is wet.",
        "2 + 2 = 4"
       ],
       "a": 0,
       "why": "It generalizes from seen cases to an unseen one."
      },
      {
       "q": "A sound argument is...",
       "o": [
        "Valid with all true premises",
        "Any argument with a clear conclusion",
        "Valid with at least one false premise",
        "Inductive and weak"
       ],
       "a": 0,
       "why": "Soundness needs validity plus true premises."
      },
      {
       "q": "An inductive argument can be...",
       "o": [
        "Valid or invalid only",
        "Neither",
        "Certain",
        "Strong or weak"
       ],
       "a": 3,
       "why": "Induction comes in degrees of strength."
      },
      {
       "q": "\"All cats are robots. Milo is a cat. So Milo is a robot.\" This is...",
       "o": [
        "Inductive",
        "Valid and sound",
        "Valid but unsound",
        "Invalid"
       ],
       "a": 2,
       "why": "The form guarantees the conclusion if the premises were true, but a premise is false."
      }
     ],
     "cards": [
      [
       "Deductive",
       "Aims to make the conclusion certain."
      ],
      [
       "Valid",
       "Conclusion cannot be false if premises are true."
      ],
      [
       "Sound",
       "Valid with true premises."
      ],
      [
       "Inductive",
       "Aims to make the conclusion probable."
      ],
      [
       "Strong",
       "An inductive argument that gives good support."
      ]
     ],
     "best": {
      "t": "Stanford Encyclopedia of Philosophy: Inductive Logic",
      "u": "https://plato.stanford.edu/entries/logic-inductive/",
      "by": "Stanford Encyclopedia of Philosophy",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "-wrCpLJ1XAw",
       "t": "How to Argue - Induction & Abduction: Crash Course Philosophy",
       "by": "CrashCourse"
      }
     },
     "img": "media/lesson-phi2010-1-3.jpg",
     "imgAlt": "A set of identical brass weights on a balance with one slightly different weight set apart",
     "refresh": "phi2010.1_3"
    },
    {
     "id": "1-4",
     "t": "Common fallacies and how to spot them",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Logic",
     "lanes": [
      "L",
      "A"
     ],
     "mins": 25,
     "why": "At a pitch meeting someone says, \"Everyone is adopting this AI tool, so we should too,\" and another says, \"You only doubt it because you are afraid of change.\" Neither gives a reason about the tool itself. Naming the fallacy lets you steer back to the evidence politely.",
     "learn": [
      {
       "h": "What a fallacy is",
       "p": [
        "A <b>fallacy</b> is a pattern of bad reasoning that often looks convincing. The conclusion may even be true, but the argument does not show it."
       ]
      },
      {
       "h": "Six to know",
       "p": [
        "<b>Ad hominem</b>: attacking the person instead of the argument. <b>Straw man</b>: twisting someone's view into a weaker one and attacking that. <b>Appeal to popularity</b>: it is true or good because many believe it or do it. <b>False dilemma</b>: pretending there are only two options. <b>Slippery slope</b>: claiming one step will inevitably lead to a disaster with no support. <b>Hasty generalization</b>: concluding from too few cases."
       ]
      },
      {
       "h": "How to respond",
       "p": [
        "Do not just shout the name. Say what is missing: \"That tells us what many companies do, but not whether it fits our data. What is the evidence for our case?\"",
        "Also check your own arguments. Fallacies are easiest to spot in other people and hardest in yourself."
       ]
      }
     ],
     "worked": {
      "setup": "\"Three users complained, so the whole product is broken.\"",
      "steps": [
       {
        "do": "Count the evidence.",
        "why": "Three complaints out of thousands of users."
       },
       {
        "do": "Name the pattern.",
        "why": "Hasty generalization: too few cases for such a large claim."
       },
       {
        "do": "Say what would help.",
        "why": "Ask for complaint rate, severity, and whether the three share a cause."
       }
      ],
      "result": "Naming the gap and asking for the missing evidence works better than labeling the person."
     },
     "turn": {
      "q": "\"You can't trust her security advice, she failed a test once.\" Which fallacy? Type two words.",
      "a": [
       "ad hominem",
       "adhominem",
       "adhominum"
      ],
      "hint": "It goes after the person, not the advice.",
      "sol": "Ad hominem. The advice should be judged on its reasons, not on the speaker."
     },
     "field": {
      "client": "Vendor demos and internal debates",
      "ask": "You listen for popularity, fear and false-choice arguments and ask for evidence about your own case."
     },
     "explain": "In your own words: why can a fallacious argument still have a true conclusion?",
     "quiz": [
      {
       "q": "A straw man...",
       "o": [
        "Counts too few cases",
        "Offers two options only",
        "Attacks the speaker",
        "Attacks a weakened version of the view"
       ],
       "a": 3,
       "why": "You knock down a distorted version and ignore the real claim."
      },
      {
       "q": "\"Everyone uses it, so it must be safe.\" This is...",
       "o": [
        "Appeal to popularity",
        "Ad hominem",
        "Straw man",
        "Slippery slope"
       ],
       "a": 0,
       "why": "Popularity is not evidence of safety."
      },
      {
       "q": "\"Either we buy this tool or we fail.\" This is a...",
       "o": [
        "Straw man",
        "False dilemma",
        "Hasty generalization",
        "Valid argument"
       ],
       "a": 1,
       "why": "It ignores other options."
      },
      {
       "q": "A fallacious argument's conclusion...",
       "o": [
        "Could still be true",
        "Is always valid",
        "Is always inductive",
        "Must be false"
       ],
       "a": 0,
       "why": "Bad support does not make a claim false. It just does not show it is true."
      },
      {
       "q": "A good reply to a fallacy is to...",
       "o": [
        "Insult the speaker",
        "Agree",
        "Name it and ask for missing evidence",
        "Leave the room"
       ],
       "a": 2,
       "why": "The goal is to bring the discussion back to reasons."
      }
     ],
     "cards": [
      [
       "Fallacy",
       "A pattern of reasoning that looks good but fails."
      ],
      [
       "Ad hominem",
       "Attacking the person, not the argument."
      ],
      [
       "Straw man",
       "Attacking a distorted version of a view."
      ],
      [
       "False dilemma",
       "Pretending only two options exist."
      ],
      [
       "Hasty generalization",
       "Drawing a broad claim from too few cases."
      ]
     ],
     "best": {
      "t": "Stanford Encyclopedia of Philosophy: Fallacies",
      "u": "https://plato.stanford.edu/entries/fallacies/",
      "by": "Stanford Encyclopedia of Philosophy",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "img": "media/lesson-phi2010-1-4.jpg",
     "imgAlt": "A cracked brass bridge section being tested with a small hammer, other planks intact",
     "refresh": "phi2010.1_4"
    },
    {
     "id": "1-5",
     "t": "Socratic questioning",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Philosophy",
     "lanes": [
      "L"
     ],
     "mins": 20,
     "why": "A founder says, \"We need AI for customer service.\" The easy move is to start building. The better move is five short questions: what does \"need\" mean here, what is happening today, and what would a good result look like? By question three, the real problem shows up, and it is not the one they first named.",
     "learn": [
      {
       "h": "What it is",
       "p": [
        "<b>Socratic questioning</b> is a way of finding out what someone means and why they believe it, by asking short, open questions instead of making statements.",
        "It is named after Socrates, who questioned people in public and often showed that confident beliefs rested on unclear ideas."
       ]
      },
      {
       "h": "Six useful question types",
       "p": [
        "<b>Clarify</b>: \"What do you mean by that?\" <b>Probe reasons</b>: \"Why do you think so?\" <b>Probe assumptions</b>: \"What are we taking for granted?\" <b>Test evidence</b>: \"How would we know?\" <b>Try other views</b>: \"Who would disagree, and why?\" <b>Follow consequences</b>: \"If that is true, what follows?\""
       ]
      },
      {
       "h": "Tone matters",
       "p": [
        "The goal is understanding, not a win. Ask like you are curious, not like you are catching someone out. People give better answers when they feel safe."
       ]
      }
     ],
     "worked": {
      "setup": "A client says, \"Our team wastes too much time on email.\"",
      "steps": [
       {
        "do": "Clarify.",
        "why": "\"What counts as wasted? Which emails?\""
       },
       {
        "do": "Probe the reason.",
        "why": "\"What makes you think it is email and not meetings?\""
       },
       {
        "do": "Test the evidence.",
        "why": "\"How would we measure it for one week?\""
       }
      ],
      "result": "A vague complaint became a measurable question you can actually work on."
     },
     "turn": {
      "q": "Which question type is \"What are we taking for granted here?\" Type one word: clarify, assumptions, evidence or consequences.",
      "a": [
       "assumptions",
       "assumption"
      ],
      "hint": "You are looking for the thing nobody said out loud.",
      "sol": "Assumptions. It probes the hidden beliefs under a claim."
     },
     "field": {
      "client": "Discovery call",
      "ask": "You ask three open questions before proposing any tool, and write down the client words, not yours."
     },
     "explain": "In your own words: why is a good question sometimes more useful than a good answer?",
     "quiz": [
      {
       "q": "What is the main goal of Socratic questioning?",
       "o": [
        "Finding out what someone means and why they believe it",
        "Proving the other person wrong",
        "Ending the conversation quickly",
        "Giving your own opinion"
       ],
       "a": 0,
       "why": "It is a tool for understanding, not for winning."
      },
      {
       "q": "\"What do you mean by wasted time?\" is which type?",
       "o": [
        "Other views",
        "Clarify",
        "Consequences",
        "Evidence"
       ],
       "a": 1,
       "why": "It asks for the meaning of a key word."
      },
      {
       "q": "\"If that is true, what follows?\" is which type?",
       "o": [
        "Assumptions",
        "Evidence",
        "Clarify",
        "Follow consequences"
       ],
       "a": 3,
       "why": "It traces what would be true if the claim holds."
      },
      {
       "q": "Which tone works best?",
       "o": [
        "Sarcastic",
        "Rushed",
        "Silent",
        "Curious and respectful"
       ],
       "a": 3,
       "why": "People answer honestly when they feel safe."
      },
      {
       "q": "Why use it in a client meeting?",
       "o": [
        "It exposes the real problem before you build",
        "It slows the project down on purpose",
        "It lets you avoid answering",
        "It replaces writing requirements"
       ],
       "a": 0,
       "why": "A clear problem saves rework later."
      }
     ],
     "cards": [
      [
       "Socratic questioning",
       "Asking short, open questions to find out what someone means and why they believe it."
      ],
      [
       "Clarify",
       "Ask what a word or claim means."
      ],
      [
       "Assumption",
       "A belief a claim depends on that nobody has said out loud."
      ],
      [
       "Probe reasons",
       "Ask why someone thinks a claim is true."
      ]
     ],
     "refresh": "phi2010.1_5",
     "img": "media/lesson-phi2010-1-5.jpg",
     "imgAlt": "Two empty leather chairs facing each other across a small walnut table, an open notebook between them with a brass pen"
    },
    {
     "id": "1-6",
     "t": "Thought experiments",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Philosophy",
     "lanes": [
      "L",
      "A"
     ],
     "mins": 20,
     "why": "Before a self-driving system ever meets a real crossing, designers ask: \"If it must choose between two bad outcomes, what should it do?\" Nobody can test that on a street, so they test it in the head first. That is a thought experiment.",
     "learn": [
      {
       "h": "What it is",
       "p": [
        "A <b>thought experiment</b> is an imagined situation, built on purpose, to test an idea. You cannot run it in a lab, so you reason through it.",
        "Famous ones include the Ship of Theseus, the trolley problem and the Chinese Room. Each isolates one question and removes the noise."
       ]
      },
      {
       "h": "How to use one",
       "p": [
        "1. State the setup in a few sentences. 2. Ask what you would say, and why. 3. Change one detail and see if your answer changes. 4. Write down the principle your answers share, or the point where they clash."
       ]
      },
      {
       "h": "Limits",
       "p": [
        "A thought experiment can mislead if the setup is unrealistic or has hidden assumptions. Treat your gut reaction as evidence to examine, not as proof."
       ]
      }
     ],
     "worked": {
      "setup": "Trolley case: a runaway trolley will hit five people unless you divert it to a side track with one person.",
      "steps": [
       {
        "do": "State your answer.",
        "why": "Many people say divert it."
       },
       {
        "do": "Change one detail.",
        "why": "Now you must push a large person off a bridge to stop it. Many people say no."
       },
       {
        "do": "Name the clash.",
        "why": "The numbers are the same, but the means differ: using someone as a tool feels different from redirecting harm."
       }
      ],
      "result": "Changing one detail showed that your answers rest on more than counting lives."
     },
     "turn": {
      "q": "In a good thought experiment you change one detail at a time. What do you check after each change? Type one word: answer, price or color.",
      "a": [
       "answer"
      ],
      "hint": "You are watching for what moves.",
      "sol": "Whether your answer changes. That shows which detail matters."
     },
     "field": {
      "client": "Edge-case planning",
      "ask": "You invent one hard \"what if\" for the AI feature and ask the client what it should do, before launch."
     },
     "explain": "In your own words: what can a thought experiment test that a real experiment cannot?",
     "quiz": [
      {
       "q": "What is a thought experiment?",
       "o": [
        "A guess",
        "An imagined situation built to test an idea",
        "A lab test with a small sample",
        "A survey"
       ],
       "a": 1,
       "why": "It is reasoning through a designed scenario."
      },
      {
       "q": "Why change one detail at a time?",
       "o": [
        "To confuse people",
        "To avoid answering",
        "To see which detail drives your answer",
        "To make it longer"
       ],
       "a": 2,
       "why": "Isolating one change shows what matters."
      },
      {
       "q": "A risk of thought experiments is...",
       "o": [
        "They cost money",
        "They need a lab",
        "They are always wrong",
        "Hidden assumptions in the setup"
       ],
       "a": 3,
       "why": "An unrealistic setup can produce a misleading answer."
      },
      {
       "q": "Which is a famous thought experiment?",
       "o": [
        "The Ship of Theseus",
        "A bar chart",
        "A spreadsheet",
        "A pop quiz"
       ],
       "a": 0,
       "why": "It asks whether a ship with every plank replaced is the same ship."
      },
      {
       "q": "Your gut reaction to a case is best treated as...",
       "o": [
        "A rule",
        "Evidence to examine",
        "Final proof",
        "Irrelevant"
       ],
       "a": 1,
       "why": "It is a data point, not a conclusion."
      }
     ],
     "cards": [
      [
       "Thought experiment",
       "An imagined situation built to test an idea."
      ],
      [
       "Trolley problem",
       "A case that asks whether it is right to harm one person to save several."
      ],
      [
       "Edge case",
       "A rare, hard situation that tests whether a rule really works."
      ],
      [
       "Hidden assumption",
       "A detail in a setup that quietly pushes the answer."
      ]
     ],
     "refresh": "phi2010.1_6",
     "img": "media/lesson-phi2010-1-6.jpg",
     "imgAlt": "A glass bell jar on a walnut desk holding a tiny paper ship and a miniature brass trolley on a short curved rail",
     "best": {
      "t": "Would you sacrifice one person to save five?",
      "u": "https://www.youtube.com/watch?v=yg16u_bzjPE",
      "by": "TED-Ed",
      "tag": "Free",
      "s": "",
      "yt": {
       "id": "yg16u_bzjPE",
       "t": "Would you sacrifice one person to save five?",
       "by": "TED-Ed"
      }
     }
    },
    {
     "id": "1-7",
     "t": "Steelmanning the other side",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Philosophy",
     "lanes": [
      "L"
     ],
     "mins": 20,
     "why": "A vendor says their model is safe. Your client says it is risky. Both are talking past each other because each is arguing against the weakest version of the other. The person who restates each side so well that both say \"yes, that is it\" is the one who gets decisions made.",
     "learn": [
      {
       "h": "Strawman and steelman",
       "p": [
        "A <b>strawman</b> is a weak or twisted version of a view that is easy to knock down. A <b>steelman</b> is the strongest, fairest version of a view, the one its best supporter would accept.",
        "Steelmanning does not mean you agree. It means you understand before you reply."
       ]
      },
      {
       "h": "How to steelman",
       "p": [
        "1. Restate the view in your own words until the other side says \"yes, exactly\". 2. List the best reasons for it. 3. Say what it gets right. 4. Only then give your objection."
       ]
      },
      {
       "h": "Why it works",
       "p": [
        "You find out if your own view survives the best opposition. If it does, it is stronger. If it does not, you just saved yourself from a mistake."
       ]
      }
     ],
     "worked": {
      "setup": "A client opposes using AI to screen resumes. You think it could help.",
      "steps": [
       {
        "do": "Restate their view fairly.",
        "why": "\"You worry the tool will copy past bias and nobody will be able to explain a rejection.\""
       },
       {
        "do": "List their best reasons.",
        "why": "Past data can carry bias, and a rejected person has a right to an explanation."
       },
       {
        "do": "Say what it gets right.",
        "why": "Those are real risks, not excuses."
       },
       {
        "do": "Then reply.",
        "why": "\"Here is how we could test for bias and keep a human review step.\""
       }
      ],
      "result": "Your reply now answers their real concern, not a weak version of it."
     },
     "turn": {
      "q": "The strongest, fairest version of a view is called a ___. Type the word.",
      "a": [
       "steelman",
       "steel man",
       "steel-man"
      ],
      "hint": "The weak, easy-to-knock-down version is a strawman. This is its opposite.",
      "sol": "Steelman."
     },
     "field": {
      "client": "Disagreement on a decision",
      "ask": "You write each side in one fair paragraph and ask each to confirm it before you recommend anything."
     },
     "explain": "In your own words: why does steelmanning make your own view stronger?",
     "quiz": [
      {
       "q": "A steelman is...",
       "o": [
        "A personal attack",
        "A statistic",
        "The strongest fair version of a view",
        "A weak version of a view"
       ],
       "a": 2,
       "why": "It is the version the best supporter would accept."
      },
      {
       "q": "A strawman is...",
       "o": [
        "A strong argument",
        "A kind of proof",
        "A polite question",
        "A distorted, easy-to-beat version of a view"
       ],
       "a": 3,
       "why": "It misrepresents the view to win cheaply."
      },
      {
       "q": "Steelmanning means you...",
       "o": [
        "Understand the view fairly before replying",
        "Must agree with it",
        "Must avoid disagreeing",
        "Skip the objection"
       ],
       "a": 0,
       "why": "It is about fairness, not agreement."
      },
      {
       "q": "What is the first step?",
       "o": [
        "Ask for a vote",
        "Restate their view until they say yes, that is it",
        "State your objection",
        "Change the subject"
       ],
       "a": 1,
       "why": "Their confirmation tells you that you got it right."
      },
      {
       "q": "Why does it help in a client meeting?",
       "o": [
        "It makes meetings longer",
        "It proves you are right",
        "People feel heard and you answer the real concern",
        "It lets you avoid hard topics"
       ],
       "a": 2,
       "why": "Answering the real concern moves decisions forward."
      }
     ],
     "cards": [
      [
       "Steelman",
       "The strongest, fairest version of a view."
      ],
      [
       "Strawman",
       "A weak or twisted version of a view that is easy to knock down."
      ],
      [
       "Restate",
       "Say their view back in your own words until they confirm it."
      ],
      [
       "Objection",
       "A reason against a view, given after you understand it."
      ]
     ],
     "best": {
      "t": "Critical Thinking",
      "u": "https://plato.stanford.edu/entries/critical-thinking/",
      "by": "Stanford Encyclopedia of Philosophy",
      "tag": "Free",
      "s": "Official page that covers the topic only partway."
     },
     "refresh": "phi2010.1_7",
     "img": "media/lesson-phi2010-1-7.jpg",
     "imgAlt": "Two brass chess kings facing each other on a leather board, one lamp lighting both equally"
    },
    {
     "id": "1-8",
     "t": "Weighing evidence",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Philosophy",
     "lanes": [
      "L",
      "A"
     ],
     "mins": 20,
     "why": "A vendor shows three happy customer quotes and a chart with no axis labels. A good FDE does not say \"that is nice\" or \"that is fake\". They ask what the evidence is, how strong it is, and what is missing.",
     "learn": [
      {
       "h": "What counts as evidence",
       "p": [
        "<b>Evidence</b> is something that makes a claim more or less likely to be true. A story, a measurement, an expert statement and a controlled test are all evidence, but they are not equally strong."
       ]
      },
      {
       "h": "Questions to ask",
       "p": [
        "<b>Source</b>: who says so, and what do they gain? <b>Method</b>: how was it measured? <b>Sample</b>: how many, and are they like my case? <b>Comparison</b>: compared with what? <b>Missing</b>: what would I expect to see if it were false, and is it absent?"
       ]
      },
      {
       "h": "Strong, weak, and absent",
       "p": [
        "A controlled test with a clear comparison is stronger than a testimonial. Three quotes chosen by the seller are weak. No evidence at all is not proof the claim is false; it only means you cannot rely on it yet."
       ]
      }
     ],
     "worked": {
      "setup": "A vendor says, \"Our tool saves 10 hours a week\", and shows two customer quotes.",
      "steps": [
       {
        "do": "Check the source.",
        "why": "The vendor chose the quotes."
       },
       {
        "do": "Check the method.",
        "why": "No measurement is shown, only opinions."
       },
       {
        "do": "Check the comparison.",
        "why": "Ten hours compared with what, and for which team size?"
       },
       {
        "do": "Decide.",
        "why": "The claim is possible but unsupported. Ask for a trial with a before-and-after measure."
       }
      ],
      "result": "You moved from \"sounds good\" to a specific test you can run."
     },
     "turn": {
      "q": "Three quotes picked by the seller are strong or weak evidence? Type one word.",
      "a": [
       "weak"
      ],
      "hint": "Who chose them, and are they a fair sample?",
      "sol": "Weak. The seller chose them, so they may not represent most customers."
     },
     "field": {
      "client": "Vendor claim review",
      "ask": "You list the claim, the evidence offered, and the one test that would settle it before the client signs."
     },
     "explain": "In your own words: what is the difference between \"no evidence yet\" and \"evidence it is false\"?",
     "quiz": [
      {
       "q": "Which is usually stronger evidence?",
       "o": [
        "A testimonial the seller picked",
        "A confident tone",
        "A famous logo",
        "A controlled test with a comparison"
       ],
       "a": 3,
       "why": "A fair comparison limits bias."
      },
      {
       "q": "\"Compared with what?\" checks the...",
       "o": [
        "Comparison",
        "Source",
        "Color",
        "Price"
       ],
       "a": 0,
       "why": "A number means little without a baseline."
      },
      {
       "q": "No evidence offered means the claim is...",
       "o": [
        "Official",
        "Unsupported so far, not proven false",
        "Proven false",
        "Proven true"
       ],
       "a": 1,
       "why": "Absence of support is not disproof."
      },
      {
       "q": "Why ask who benefits from a claim?",
       "o": [
        "It is impolite",
        "It is irrelevant",
        "A source with something to gain may show only the good news",
        "Money is always bad"
       ],
       "a": 2,
       "why": "It helps you spot selective evidence."
      },
      {
       "q": "A good next step after a weak claim is...",
       "o": [
        "Trust it anyway",
        "Ignore it forever",
        "Argue with the seller",
        "Design a small test to check it"
       ],
       "a": 3,
       "why": "A test turns a claim into evidence."
      }
     ],
     "cards": [
      [
       "Evidence",
       "Something that makes a claim more or less likely to be true."
      ],
      [
       "Baseline",
       "The \"compared with what\" number a result is measured against."
      ],
      [
       "Testimonial",
       "A personal statement of success, often chosen by the seller."
      ],
      [
       "Controlled test",
       "A test that compares a group with a change to a similar group without it."
      ]
     ],
     "best": {
      "t": "Critical Thinking",
      "u": "https://plato.stanford.edu/entries/critical-thinking/",
      "by": "Stanford Encyclopedia of Philosophy",
      "tag": "Free",
      "s": "Official page that covers the topic only partway."
     },
     "refresh": "phi2010.1_8",
     "img": "media/lesson-phi2010-1-8.jpg",
     "imgAlt": "A brass magnifying glass and a small set of brass scales on a stack of folded ledger pages"
    }
   ]
  },
  {
   "id": "knowledge",
   "title": "Knowledge",
   "lanes": [
    "A",
    "L"
   ],
   "sum": "What knowledge is, rationalism vs empiricism, skepticism and trusting AI, how science knows things, and testimony and misinformation.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "What knowledge is, rationalism vs empiricism, skepticism and trusting AI, how science knows things, and testimony and misinformation."
     ]
    }
   ],
   "terms": [
    [
     "Knowledge (classic view)",
     "Justified true belief."
    ],
    [
     "Justification",
     "Good reasons for a belief."
    ],
    [
     "Gettier case",
     "Justified true belief that seems like luck."
    ],
    [
     "Reliable method",
     "A way of forming beliefs that tends to give truth."
    ],
    [
     "Rationalism",
     "Reason is a key source of knowledge."
    ],
    [
     "Empiricism",
     "Experience is the main source of knowledge."
    ],
    [
     "A priori",
     "Known independent of particular experience."
    ],
    [
     "A posteriori",
     "Known through experience."
    ]
   ],
   "fde": "Clients ask \"how do we know it works?\" Knowing what counts as evidence, and how to check AI output, is your answer.",
   "res": [
    {
     "t": "Stanford Encyclopedia of Philosophy: The Analysis of Knowledge",
     "u": "https://plato.stanford.edu/entries/knowledge-analysis/",
     "s": "Stanford Encyclopedia of Philosophy",
     "tag": "Free"
    },
    {
     "t": "Stanford Encyclopedia of Philosophy: Rationalism vs. Empiricism",
     "u": "https://plato.stanford.edu/entries/rationalism-empiricism/",
     "s": "Stanford Encyclopedia of Philosophy",
     "tag": "Free"
    },
    {
     "t": "Stanford Encyclopedia of Philosophy: Skepticism",
     "u": "https://plato.stanford.edu/entries/skepticism/",
     "s": "Stanford Encyclopedia of Philosophy",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Justified true belief requires...",
     "o": [
      "Truth, belief and justification",
      "Only belief",
      "Only reasons",
      "Only truth"
     ],
     "a": 0,
     "why": "All three parts are needed on this traditional view."
    },
    {
     "q": "Rationalists emphasize...",
     "o": [
      "Sense experience",
      "Authority",
      "Reason",
      "Tradition"
     ],
     "a": 2,
     "why": "Rationalists think reason alone can yield knowledge."
    },
    {
     "q": "Global skepticism claims...",
     "o": [
      "We know everything",
      "We know almost nothing",
      "Doubt is bad",
      "Only experts know"
     ],
     "a": 1,
     "why": "It is a doubt about knowledge in general."
    },
    {
     "q": "A hypothesis is...",
     "o": [
      "A testable guess",
      "A proven fact",
      "A law",
      "An opinion nobody can test"
     ],
     "a": 0,
     "why": "It is a guess you can check."
    },
    {
     "q": "Is it irrational to believe things based on testimony?",
     "o": [
      "Only for children",
      "No, most knowledge depends on it",
      "Yes, always",
      "Only in science"
     ],
     "a": 1,
     "why": "We cannot check everything ourselves."
    }
   ],
   "teach": "Explain how you would verify an AI answer before it goes in a client report, in 5 sentences.",
   "lessons": [
    {
     "id": "2-1",
     "t": "What is knowledge?",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Epistemology",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 25,
     "why": "A model tells a client, \"Your best customer will leave next month.\" It turns out to be right, but only because of a data glitch. Did the model know it? Philosophers use cases like this to ask what separates knowing from lucky guessing.",
     "learn": [
      {
       "h": "The classic recipe",
       "p": [
        "A traditional view says you <b>know</b> something when three things hold: it is <b>true</b>, you <b>believe</b> it, and your belief is <b>justified</b> (you have good reasons). This is often called justified true belief."
       ]
      },
      {
       "h": "Why it is not enough",
       "p": [
        "Imagine you check a stopped clock that happens to show the right time. You believe the time, it is true, and you have a reason. Yet it feels like luck, not knowledge.",
        "Cases like this, called <b>Gettier cases</b> after the philosopher who published them in 1963, show that a fourth ingredient may be needed, such as a reliable connection between the belief and the fact."
       ]
      },
      {
       "h": "Why it matters for AI",
       "p": [
        "An AI answer can be true by luck. Asking \"how did it get there, and would the method work again?\" is the practical version of the philosophy question."
       ]
      }
     ],
     "worked": {
      "setup": "The model predicts churn correctly because of a data glitch.",
      "steps": [
       {
        "do": "Is the prediction true?",
        "why": "Yes, the customer left."
       },
       {
        "do": "Was there a reason?",
        "why": "Yes, the model had output, but the reason was a glitch."
       },
       {
        "do": "Is the method reliable?",
        "why": "No. It would not work next time, so it looks like luck, not knowledge."
       }
      ],
      "result": "True plus a poor connection to the fact is not knowledge."
     },
     "turn": {
      "q": "A stopped clock shows 3:00 and it happens to be 3:00. Does the viewer know the time? Type yes or no.",
      "a": [
       "no"
      ],
      "hint": "Would looking at that clock help tomorrow at 3:00?",
      "sol": "No. The belief is true but only by luck, so it is not knowledge on most views."
     },
     "field": {
      "client": "Judging AI answers",
      "ask": "You ask how an answer was produced and whether the same method works on new cases."
     },
     "explain": "In your own words: why is a lucky true guess different from knowing?",
     "quiz": [
      {
       "q": "Justified true belief requires...",
       "o": [
        "Truth, belief and justification",
        "Only belief",
        "Only reasons",
        "Only truth"
       ],
       "a": 0,
       "why": "All three parts are needed on this traditional view."
      },
      {
       "q": "A Gettier case shows that...",
       "o": [
        "Justified true belief may not be enough",
        "Beliefs are always false",
        "Truth does not matter",
        "Knowledge is impossible"
       ],
       "a": 0,
       "why": "These cases are justified, true beliefs that look like luck."
      },
      {
       "q": "A lucky guess is not knowledge because...",
       "o": [
        "The belief is not reliably connected to the truth",
        "It is false",
        "It has no conclusion",
        "Guessing is illegal"
       ],
       "a": 0,
       "why": "The method would not tend to give truth again."
      },
      {
       "q": "Which part of the recipe is about reasons?",
       "o": [
        "True",
        "Justified",
        "Believe",
        "All"
       ],
       "a": 1,
       "why": "Justification is the part about reasons and evidence."
      },
      {
       "q": "For an AI answer, a useful question is...",
       "o": [
        "Is it polite?",
        "Does it sound confident?",
        "Would the method work again on new cases?",
        "Is it long?"
       ],
       "a": 2,
       "why": "Reliability separates knowing from luck."
      }
     ],
     "cards": [
      [
       "Knowledge (classic view)",
       "Justified true belief."
      ],
      [
       "Justification",
       "Good reasons for a belief."
      ],
      [
       "Gettier case",
       "Justified true belief that seems like luck."
      ],
      [
       "Reliable method",
       "A way of forming beliefs that tends to give truth."
      ]
     ],
     "best": {
      "t": "Stanford Encyclopedia of Philosophy: The Analysis of Knowledge",
      "u": "https://plato.stanford.edu/entries/knowledge-analysis/",
      "by": "Stanford Encyclopedia of Philosophy",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "kXhJ3hHK9hQ",
       "t": "The Meaning of Knowledge: Crash Course Philosophy",
       "by": "CrashCourse"
      }
     },
     "img": "media/lesson-phi2010-2-1.jpg",
     "imgAlt": "A stopped brass pocket watch lying on an open leather notebook",
     "refresh": "phi2010.2_1"
    },
    {
     "id": "2-2",
     "t": "Rationalism vs empiricism",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Epistemology",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 25,
     "why": "Two engineers argue about a new system. One says, \"Just think it through; the math tells us it will work.\" The other says, \"Run it and measure.\" This is an old philosophical split in modern clothes, and good engineers use both.",
     "learn": [
      {
       "h": "Rationalism",
       "p": [
        "<b>Rationalists</b>, such as Descartes and Leibniz, hold that reason alone can give us important knowledge. Mathematics is their model: you do not need to measure triangles to know their angles add to 180 degrees on a flat surface."
       ]
      },
      {
       "h": "Empiricism",
       "p": [
        "<b>Empiricists</b>, such as Locke and Hume, hold that knowledge comes mainly from experience through the senses. Science is their model: you test claims by observation."
       ]
      },
      {
       "h": "A priori and a posteriori",
       "p": [
        "A claim known <b>a priori</b> is known without needing particular experiences to justify it, like \"a bachelor is unmarried.\" A claim known <b>a posteriori</b> depends on experience, like \"it rained in Miami yesterday.\"",
        "Kant later argued that both reason and experience are needed. That is the view many people find sensible."
       ]
      }
     ],
     "worked": {
      "setup": "Should we trust a model because the math is elegant, or because it tested well?",
      "steps": [
       {
        "do": "Rationalist move.",
        "why": "Check that the reasoning and assumptions are sound."
       },
       {
        "do": "Empiricist move.",
        "why": "Test it on real data and measure errors."
       },
       {
        "do": "Combine them.",
        "why": "Elegant math with bad tests is suspicious. Good tests with no explanation can break when conditions change."
       }
      ],
      "result": "Use reasoning to design the test and experience to check the reasoning."
     },
     "turn": {
      "q": "Is \"all bachelors are unmarried\" known a priori or a posteriori? Type a priori or a posteriori.",
      "a": [
       "apriori",
       "a priori"
      ],
      "hint": "Do you need to survey bachelors to know it?",
      "sol": "A priori. It follows from the meaning of the words."
     },
     "field": {
      "client": "Design reviews and A/B tests",
      "ask": "You ask for both the argument for why a design should work and the data on how it did."
     },
     "explain": "In your own words: when would you trust measurement over a clever argument?",
     "quiz": [
      {
       "q": "Rationalists emphasize...",
       "o": [
        "Sense experience",
        "Authority",
        "Reason",
        "Tradition"
       ],
       "a": 2,
       "why": "Rationalists think reason alone can yield knowledge."
      },
      {
       "q": "Empiricists emphasize...",
       "o": [
        "Revelation",
        "Intuition only",
        "Experience",
        "Pure reason"
       ],
       "a": 2,
       "why": "Empiricists put experience first."
      },
      {
       "q": "Which is a posteriori?",
       "o": [
        "A triangle has three sides",
        "All bachelors are unmarried",
        "This laptop weighs 1.4 kg",
        "2 + 2 = 4"
       ],
       "a": 2,
       "why": "You must weigh the laptop to know it."
      },
      {
       "q": "Kant's compromise says...",
       "o": [
        "Only reason matters",
        "Both are needed",
        "Neither matters",
        "Only experience matters"
       ],
       "a": 1,
       "why": "Kant held that knowledge needs both concepts and experience."
      },
      {
       "q": "In engineering, a sensible approach is...",
       "o": [
        "Rely on theory only",
        "Rely on tests only",
        "Avoid both",
        "Use both"
       ],
       "a": 3,
       "why": "Theory guides the test and tests check the theory."
      }
     ],
     "cards": [
      [
       "Rationalism",
       "Reason is a key source of knowledge."
      ],
      [
       "Empiricism",
       "Experience is the main source of knowledge."
      ],
      [
       "A priori",
       "Known independent of particular experience."
      ],
      [
       "A posteriori",
       "Known through experience."
      ]
     ],
     "best": {
      "t": "Stanford Encyclopedia of Philosophy: Rationalism vs. Empiricism",
      "u": "https://plato.stanford.edu/entries/rationalism-empiricism/",
      "by": "Stanford Encyclopedia of Philosophy",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "5C-s4JrymKM",
       "t": "Locke, Berkeley, & Empiricism: Crash Course Philosophy",
       "by": "CrashCourse"
      }
     },
     "img": "media/lesson-phi2010-2-2.jpg",
     "imgAlt": "A brass sextant and a drafting compass lying across a worn leather notebook",
     "refresh": "phi2010.2_2"
    },
    {
     "id": "2-3",
     "t": "Skepticism, and how to trust AI output",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Epistemology",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 25,
     "why": "A language model gives a client's analyst a polished answer with a source list. Two of the sources do not exist. The analyst had no reason to doubt it because it sounded sure. Philosophers have studied the question \"When is it reasonable to doubt?\" for over two thousand years.",
     "learn": [
      {
       "h": "What skepticism is",
       "p": [
        "<b>Skepticism</b> questions whether we can know certain things. <b>Global skepticism</b> says we know almost nothing, as in Descartes's thought experiment of an evil demon who deceives every sense. <b>Local skepticism</b> doubts a particular area, such as predictions about the future."
       ]
      },
      {
       "h": "A useful middle path",
       "p": [
        "Most people reject global skepticism for daily life, but a healthy local skepticism is a skill. You ask what makes a source reliable, whether it has been checked, and what would show it wrong."
       ]
      },
      {
       "h": "Applying it to AI",
       "p": [
        "Fluent text is not evidence of truth. Check claims that matter against a source you can open, ask for the model's uncertainty, and treat numbers, quotes and citations as unverified until you confirm them.",
        "This is a habit, not paranoia: verify more when the stakes are higher."
       ]
      }
     ],
     "worked": {
      "setup": "A model cites a 2021 study that supports its claim.",
      "steps": [
       {
        "do": "Treat the cite as a claim.",
        "why": "The model said it exists. That is not proof."
       },
       {
        "do": "Open the source.",
        "why": "Search the title and authors on a trusted site."
       },
       {
        "do": "Check it says what the model says.",
        "why": "Read the part that matters and compare."
       },
       {
        "do": "Decide.",
        "why": "If the source is missing or says something else, discard the claim."
       }
      ],
      "result": "Verification turns a confident sentence into a checked fact."
     },
     "turn": {
      "q": "A model gives a quote and a page number. Before using it in a client report, what should you do first? Type one word.",
      "a": [
       "verify",
       "check",
       "confirm"
      ],
      "hint": "Think about whether the model's confidence counts as proof.",
      "sol": "Verify the quote and page in the original source before use."
     },
     "field": {
      "client": "Every AI deliverable",
      "ask": "You build a verification step into the workflow and scale it with the risk of being wrong."
     },
     "explain": "In your own words: where is the line between healthy and unhelpful doubt?",
     "quiz": [
      {
       "q": "Global skepticism claims...",
       "o": [
        "We know everything",
        "We know almost nothing",
        "Doubt is bad",
        "Only experts know"
       ],
       "a": 1,
       "why": "It is a doubt about knowledge in general."
      },
      {
       "q": "A fluent, confident AI answer is...",
       "o": [
        "Not evidence of truth by itself",
        "Proof it is right",
        "Always false",
        "Always checked"
       ],
       "a": 0,
       "why": "Fluency is separate from accuracy."
      },
      {
       "q": "The best response to an unchecked citation is to...",
       "o": [
        "Quote it",
        "Open and read the source",
        "Ask the model to swear",
        "Delete the report"
       ],
       "a": 1,
       "why": "Check the source yourself."
      },
      {
       "q": "How much to verify should depend on...",
       "o": [
        "Mood",
        "The length of the answer",
        "The cost of being wrong",
        "The time of day"
       ],
       "a": 2,
       "why": "Higher stakes call for more checking."
      },
      {
       "q": "Descartes's evil demon is used to...",
       "o": [
        "Predict the weather",
        "Test how certain our beliefs are",
        "Show spirits exist",
        "Prove AI is conscious"
       ],
       "a": 1,
       "why": "It is a thought experiment asking what we can be sure of."
      }
     ],
     "cards": [
      [
       "Skepticism",
       "The view that knowledge claims should be doubted or tested."
      ],
      [
       "Global skepticism",
       "Doubt about almost all knowledge."
      ],
      [
       "Local skepticism",
       "Doubt about a specific area or source."
      ],
      [
       "Verify",
       "Check a claim against a source you can open."
      ]
     ],
     "best": {
      "t": "Stanford Encyclopedia of Philosophy: Skepticism",
      "u": "https://plato.stanford.edu/entries/skepticism/",
      "by": "Stanford Encyclopedia of Philosophy",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "MLKrmw906TM",
       "t": "Cartesian Skepticism - Neo, Meet Rene: Crash Course Philosophy",
       "by": "CrashCourse"
      }
     },
     "img": "media/lesson-phi2010-2-3.jpg",
     "imgAlt": "A magnifying glass resting over one line of an open leather ledger",
     "refresh": "phi2010.2_3"
    },
    {
     "id": "2-4",
     "t": "Science and how we know things",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Epistemology",
     "lanes": [
      "L",
      "A"
     ],
     "mins": 20,
     "why": "A team runs a new prompt and says, \"It works better.\" Better than what, on which cases, and how would we know if it did not? Science is the habit of building those questions into the method.",
     "learn": [
      {
       "h": "The scientific method, simply",
       "p": [
        "Science asks a question, forms a <b>hypothesis</b> (a testable guess), runs a test, and checks the result against what the hypothesis predicted. Other people can repeat it."
       ]
      },
      {
       "h": "Falsifiability",
       "p": [
        "A claim is <b>falsifiable</b> if some possible result would show it is wrong. \"This prompt scores above 80% on these 50 cases\" is falsifiable. \"This prompt is just better\" is not, because nothing could count against it.",
        "The philosopher Karl Popper made this idea famous."
       ]
      },
      {
       "h": "Limits of science",
       "p": [
        "Science works well on questions that can be tested. It does not decide questions of value, such as what we should do. It is also done by people, so it can be wrong, and good science corrects itself over time."
       ]
      }
     ],
     "worked": {
      "setup": "Claim: \"Our new prompt reduces wrong answers.\"",
      "steps": [
       {
        "do": "Make it testable.",
        "why": "\"On 50 saved questions, the new prompt gives fewer wrong answers than the old one.\""
       },
       {
        "do": "Say what would count against it.",
        "why": "If the wrong-answer count is the same or higher, the claim fails."
       },
       {
        "do": "Run it and record.",
        "why": "Same 50 questions, same scoring rule, both prompts."
       }
      ],
      "result": "A vague hope became a claim that a result could prove wrong."
     },
     "turn": {
      "q": "A claim that some possible result could prove wrong is called ___. Type one word.",
      "a": [
       "falsifiable",
       "testable"
      ],
      "hint": "It starts with \"false\".",
      "sol": "Falsifiable."
     },
     "field": {
      "client": "Evals",
      "ask": "You write each success claim so a specific result would prove it wrong, then run the eval."
     },
     "explain": "In your own words: why is a claim that nothing could disprove not very useful?",
     "quiz": [
      {
       "q": "A hypothesis is...",
       "o": [
        "A testable guess",
        "A proven fact",
        "A law",
        "An opinion nobody can test"
       ],
       "a": 0,
       "why": "It is a guess you can check."
      },
      {
       "q": "A falsifiable claim is one where...",
       "o": [
        "Everyone agrees",
        "Some result could show it is wrong",
        "It is false",
        "It cannot be tested"
       ],
       "a": 1,
       "why": "Being able to fail is what makes it testable."
      },
      {
       "q": "\"This prompt is just better\" is...",
       "o": [
        "A law",
        "A measurement",
        "Not falsifiable as stated",
        "Strongly supported"
       ],
       "a": 2,
       "why": "No result could count against it."
      },
      {
       "q": "Science is least able to decide...",
       "o": [
        "How fast a ball falls",
        "Boiling point of water",
        "A drug dose effect",
        "What we ought to value"
       ],
       "a": 3,
       "why": "Value questions are not settled by tests alone."
      },
      {
       "q": "Why repeat a test?",
       "o": [
        "Others can check the result",
        "To waste time",
        "To hide errors",
        "To change the question"
       ],
       "a": 0,
       "why": "Repeatability is how mistakes get caught."
      }
     ],
     "cards": [
      [
       "Hypothesis",
       "A testable guess about how something works."
      ],
      [
       "Falsifiable",
       "A claim that some possible result could show to be wrong."
      ],
      [
       "Replication",
       "Repeating a test to see whether the result holds."
      ],
      [
       "Karl Popper",
       "Philosopher who argued that good science makes claims that can be tested and shown wrong."
      ]
     ],
     "refresh": "phi2010.2_4",
     "img": "media/lesson-phi2010-2-4.jpg",
     "imgAlt": "A brass microscope beside an open lab notebook with hand-drawn charts and a leather satchel"
    },
    {
     "id": "2-5",
     "t": "Trust, testimony and misinformation",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Epistemology",
     "lanes": [
      "L",
      "A"
     ],
     "mins": 20,
     "why": "Most of what you know came from someone else: a teacher, a book, a search result, or now a chatbot. You cannot check everything yourself. So when is it reasonable to believe what you are told, and what do you owe the people you pass it on to?",
     "learn": [
      {
       "h": "Testimony",
       "p": [
        "<b>Testimony</b> means knowledge that comes from what others tell us. Almost all of what we know depends on it, so trusting some sources is not lazy, it is necessary.",
        "The skill is knowing which sources deserve trust."
       ]
      },
      {
       "h": "Reasons to trust a source",
       "p": [
        "Does the source have expertise on this topic? Do they have a track record? Can the claim be checked elsewhere? Do they have a reason to mislead? Do other independent sources agree?"
       ]
      },
      {
       "h": "Misinformation and your responsibility",
       "p": [
        "<b>Misinformation</b> is false or misleading information that spreads, sometimes without bad intent. You have an <b>epistemic responsibility</b>: a duty to check what you share, more carefully when the stakes are higher.",
        "AI tools make this sharper, because they write fluent text whether or not it is true."
       ]
      }
     ],
     "worked": {
      "setup": "A chatbot tells you a regulation requires 30 days of data retention, and you are about to put it in a client memo.",
      "steps": [
       {
        "do": "Notice the stakes.",
        "why": "A client may rely on this, so the check should be thorough."
       },
       {
        "do": "Find a primary source.",
        "why": "Search for the regulation text or the regulator page."
       },
       {
        "do": "Compare.",
        "why": "If they match, cite the primary source. If not, discard the chatbot claim."
       }
      ],
      "result": "The memo cites a checked source, not a confident sentence."
     },
     "turn": {
      "q": "Knowledge that comes from what other people tell us is called ___. Type one word.",
      "a": [
       "testimony"
      ],
      "hint": "It is also what a witness gives in court.",
      "sol": "Testimony."
     },
     "field": {
      "client": "Any AI-written deliverable",
      "ask": "You add a short \"sources checked\" line to the report and flag claims you could not confirm."
     },
     "explain": "In your own words: how careful should you be before sharing a claim, and what makes you more careful?",
     "quiz": [
      {
       "q": "Is it irrational to believe things based on testimony?",
       "o": [
        "Only for children",
        "No, most knowledge depends on it",
        "Yes, always",
        "Only in science"
       ],
       "a": 1,
       "why": "We cannot check everything ourselves."
      },
      {
       "q": "A good reason to trust a source is...",
       "o": [
        "A long answer",
        "Being popular online",
        "Expertise plus a track record",
        "A confident tone"
       ],
       "a": 2,
       "why": "Competence and reliability matter more than style."
      },
      {
       "q": "Misinformation is...",
       "o": [
        "Only deliberate lies",
        "Only news",
        "Always harmless",
        "False or misleading information that spreads"
       ],
       "a": 3,
       "why": "It can spread without anyone meaning harm."
      },
      {
       "q": "You should check more carefully when...",
       "o": [
        "The stakes are higher",
        "The text is longer",
        "The source is a friend",
        "It is Monday"
       ],
       "a": 0,
       "why": "A mistake costs more when more depends on it."
      },
      {
       "q": "Why are AI outputs a special case?",
       "o": [
        "They cannot be checked",
        "They sound fluent whether or not they are true",
        "They are always wrong",
        "They are always right"
       ],
       "a": 1,
       "why": "Fluency is not evidence of accuracy."
      }
     ],
     "cards": [
      [
       "Testimony",
       "Knowledge that comes from what others tell us."
      ],
      [
       "Misinformation",
       "False or misleading information that spreads."
      ],
      [
       "Epistemic responsibility",
       "A duty to check what you believe and share, more so when stakes are high."
      ],
      [
       "Primary source",
       "The original document or data a claim comes from."
      ]
     ],
     "refresh": "phi2010.2_5",
     "img": "media/lesson-phi2010-2-5.jpg",
     "imgAlt": "A row of old brass telephones on a walnut shelf with one receiver lifted off its hook"
    }
   ]
  },
  {
   "id": "reality",
   "title": "Reality and mind",
   "lanes": [
    "A",
    "L"
   ],
   "sum": "What exists, mind and body, free will, consciousness and thinking machines, and personal identity.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "What exists, mind and body, free will, consciousness and thinking machines, and personal identity."
     ]
    }
   ],
   "terms": [
    [
     "Metaphysics",
     "The study of what exists and its nature."
    ],
    [
     "Identity",
     "What makes something one and the same thing."
    ],
    [
     "Abstract object",
     "A thing like a number that is not in space or time."
    ],
    [
     "Causation",
     "The relation between a cause and its effect."
    ],
    [
     "Mind-body problem",
     "How consciousness relates to the physical brain."
    ],
    [
     "Dualism",
     "Mind and body are different kinds of things."
    ],
    [
     "Physicalism",
     "Everything is physical, including the mind."
    ],
    [
     "Functionalism",
     "A mind is defined by what it does."
    ]
   ],
   "fde": "Questions about minds, free will and identity come up when clients ask if AI \"understands\" or who is responsible. Keep claims you can support.",
   "res": [
    {
     "t": "Stanford Encyclopedia of Philosophy: Metaphysics",
     "u": "https://plato.stanford.edu/entries/metaphysics/",
     "s": "Stanford Encyclopedia of Philosophy",
     "tag": "Free"
    },
    {
     "t": "Stanford Encyclopedia of Philosophy: Dualism",
     "u": "https://plato.stanford.edu/entries/dualism/",
     "s": "Stanford Encyclopedia of Philosophy",
     "tag": "Free"
    },
    {
     "t": "Stanford Encyclopedia of Philosophy: Free Will",
     "u": "https://plato.stanford.edu/entries/freewill/",
     "s": "Stanford Encyclopedia of Philosophy",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Metaphysics studies...",
     "o": [
      "The basic nature of reality",
      "Beauty",
      "Valid arguments",
      "Right and wrong"
     ],
     "a": 0,
     "why": "It deals with what exists and its nature."
    },
    {
     "q": "Dualism says...",
     "o": [
      "Only matter exists",
      "Mind and body differ in kind",
      "Minds do not exist",
      "Mind is the brain"
     ],
     "a": 1,
     "why": "Dualists separate mental and physical."
    },
    {
     "q": "Determinism says...",
     "o": [
      "Humans are machines",
      "The future is unknowable",
      "All events are fixed by earlier events and laws",
      "Nothing is caused"
     ],
     "a": 2,
     "why": "Everything follows from prior conditions and laws."
    },
    {
     "q": "Consciousness refers to...",
     "o": [
      "Memory size",
      "There being something it is like to have an experience",
      "Being awake only",
      "Processing speed"
     ],
     "a": 1,
     "why": "It is about subjective experience."
    },
    {
     "q": "Personal identity asks...",
     "o": [
      "What your job is",
      "Where you live",
      "What makes you the same person over time",
      "What your name is"
     ],
     "a": 2,
     "why": "It is about sameness through change."
    }
   ],
   "teach": "Explain why a chatbot sounding natural does not show it understands, in 5 sentences.",
   "lessons": [
    {
     "id": "3-1",
     "t": "Metaphysics: what exists?",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Metaphysics",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 25,
     "why": "A client says, \"Our data science team and our app team keep disagreeing about what a customer is. Is it a person, an account, or a device?\" The argument is not about code. It is about what counts as one thing, which is a metaphysics question.",
     "learn": [
      {
       "h": "What metaphysics asks",
       "p": [
        "<b>Metaphysics</b> studies the basic nature of reality: what kinds of things exist, what makes something the same thing over time, and how causes work."
       ]
      },
      {
       "h": "Some classic questions",
       "p": [
        "<b>Do abstract things exist?</b> Numbers and rules do not sit in space. Some philosophers say they exist, others say they are useful ideas. <b>What is identity?</b> If you replace every part of a ship, is it the same ship? <b>What is a cause?</b> Does a cause make an effect happen, or do we only see one thing following another?"
       ]
      },
      {
       "h": "Why it shows up in engineering",
       "p": [
        "Every data model answers a metaphysical question. Deciding that a \"customer\" is a row with an ID is a choice about what counts as one entity. Messy answers cause messy data."
       ]
      }
     ],
     "worked": {
      "setup": "A shop customer buys on a phone, a laptop, and in person with one card.",
      "steps": [
       {
        "do": "List the candidate things.",
        "why": "Person, device, account, card."
       },
       {
        "do": "Pick the one the business cares about.",
        "why": "Often the person, since the goal is to know who buys."
       },
       {
        "do": "Define the link.",
        "why": "Many devices and cards belong to one person ID."
       }
      ],
      "result": "Deciding what counts as one thing is the first step of a good data model."
     },
     "turn": {
      "q": "If you replace every plank of a ship over time, philosophers ask whether it is the same ship. What is this puzzle about: identity or causation? Type one word.",
      "a": [
       "identity"
      ],
      "hint": "It asks what makes something remain one thing.",
      "sol": "Identity. It is called the Ship of Theseus."
     },
     "field": {
      "client": "Data modeling",
      "ask": "You get everyone to agree in writing on what counts as one customer, order or case before building."
     },
     "explain": "In your own words: why does the definition of \"one thing\" matter in a database?",
     "quiz": [
      {
       "q": "Metaphysics studies...",
       "o": [
        "The basic nature of reality",
        "Beauty",
        "Valid arguments",
        "Right and wrong"
       ],
       "a": 0,
       "why": "It deals with what exists and its nature."
      },
      {
       "q": "The Ship of Theseus is a puzzle about...",
       "o": [
        "Beauty",
        "Identity over time",
        "Knowledge",
        "Politics"
       ],
       "a": 1,
       "why": "It asks what keeps a changing thing the same."
      },
      {
       "q": "Defining \"customer\" in a database is...",
       "o": [
        "A metaphysical choice",
        "A moral rule",
        "Always obvious",
        "Irrelevant"
       ],
       "a": 0,
       "why": "You decide what counts as one entity."
      },
      {
       "q": "Abstract objects such as numbers raise the question...",
       "o": [
        "Are they cheap?",
        "Are they false?",
        "Are they in space?",
        "Do they exist?"
       ],
       "a": 3,
       "why": "Philosophers disagree whether such things exist or are useful ideas."
      },
      {
       "q": "A cause, in philosophy, is debated as...",
       "o": [
        "A premise",
        "Something that makes an effect happen or just a regular pattern",
        "A feeling",
        "A fallacy"
       ],
       "a": 1,
       "why": "Hume doubted we observe the making, only the pattern."
      }
     ],
     "cards": [
      [
       "Metaphysics",
       "The study of what exists and its nature."
      ],
      [
       "Identity",
       "What makes something one and the same thing."
      ],
      [
       "Abstract object",
       "A thing like a number that is not in space or time."
      ],
      [
       "Causation",
       "The relation between a cause and its effect."
      ]
     ],
     "best": {
      "t": "Stanford Encyclopedia of Philosophy: Metaphysics",
      "u": "https://plato.stanford.edu/entries/metaphysics/",
      "by": "Stanford Encyclopedia of Philosophy",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "img": "media/lesson-phi2010-3-1.jpg",
     "imgAlt": "A wooden ship model with several planks laid beside it on a workshop table",
     "refresh": "phi2010.3_1"
    },
    {
     "id": "3-2",
     "t": "Mind and body",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Mind",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 25,
     "why": "A client asks whether the chatbot \"has feelings\" because users say it comforted them. You do not want to overclaim, and you do not want to be dismissive. To answer well you need to know the main ways philosophers connect mind and body.",
     "learn": [
      {
       "h": "The mind-body problem",
       "p": [
        "How does conscious experience relate to the physical brain? The pain you feel is not a thing you can see in a brain scan, but brain activity seems linked to it."
       ]
      },
      {
       "h": "Main answers",
       "p": [
        "<b>Dualism</b>: mind and body are different kinds of things. Descartes defended a version. <b>Physicalism</b> (or materialism): everything, including mind, is physical. One form, the <b>identity theory</b>, says mental states are brain states. <b>Functionalism</b>: a mind is defined by what it does, not what it is made of."
       ]
      },
      {
       "h": "Why functionalism matters for AI",
       "p": [
        "If a mind is defined by function, then in principle a machine could have one. Critics reply that doing the job is not the same as feeling. This is still open, so say \"unsettled\" when you hear a confident answer."
       ]
      }
     ],
     "worked": {
      "setup": "A chatbot says, \"I understand how you feel.\"",
      "steps": [
       {
        "do": "What does it do?",
        "why": "It produces fitting words in response to yours."
       },
       {
        "do": "Dualist view.",
        "why": "It lacks any non-physical mind, so no."
       },
       {
        "do": "Functionalist view.",
        "why": "Maybe, if its inner workings do what a mind does."
       },
       {
        "do": "Your stance for a client.",
        "why": "Say it is built to respond helpfully, and that whether it feels anything is an unsettled question."
       }
      ],
      "result": "Match your claims to what is established, and mark the rest as open."
     },
     "turn": {
      "q": "The view that mind and body are two different kinds of thing is called... Type one word.",
      "a": [
       "dualism"
      ],
      "hint": "The prefix means two.",
      "sol": "Dualism."
     },
     "field": {
      "client": "Describing AI products",
      "ask": "You say what the system does and avoid claiming it feels or understands unless a client can support the claim."
     },
     "explain": "In your own words: which view of mind seems most natural to you, and what is the best objection to it?",
     "quiz": [
      {
       "q": "Dualism says...",
       "o": [
        "Only matter exists",
        "Mind and body differ in kind",
        "Minds do not exist",
        "Mind is the brain"
       ],
       "a": 1,
       "why": "Dualists separate mental and physical."
      },
      {
       "q": "The identity theory says mental states are...",
       "o": [
        "Souls",
        "Illusions",
        "Software only",
        "Brain states"
       ],
       "a": 3,
       "why": "It identifies mental states with brain states."
      },
      {
       "q": "Functionalism defines a mind by...",
       "o": [
        "What it does",
        "Where it is",
        "What it is made of",
        "Who owns it"
       ],
       "a": 0,
       "why": "It cares about the role, not the material."
      },
      {
       "q": "A common objection to functionalism is that...",
       "o": [
        "It is too simple to state",
        "It is old",
        "It needs magic",
        "Doing the job may not mean feeling"
       ],
       "a": 3,
       "why": "Critics ask whether function alone gives experience."
      },
      {
       "q": "When experts disagree and no test settles it, a careful claim is...",
       "o": [
        "It is unsettled",
        "It is proven",
        "It is a fallacy",
        "It is false"
       ],
       "a": 0,
       "why": "Honest labels protect your credibility."
      }
     ],
     "cards": [
      [
       "Mind-body problem",
       "How consciousness relates to the physical brain."
      ],
      [
       "Dualism",
       "Mind and body are different kinds of things."
      ],
      [
       "Physicalism",
       "Everything is physical, including the mind."
      ],
      [
       "Functionalism",
       "A mind is defined by what it does."
      ]
     ],
     "best": {
      "t": "Stanford Encyclopedia of Philosophy: Dualism",
      "u": "https://plato.stanford.edu/entries/dualism/",
      "by": "Stanford Encyclopedia of Philosophy",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "3SJROTXnmus",
       "t": "Where Does Your Mind Reside?: Crash Course Philosophy",
       "by": "CrashCourse"
      }
     },
     "img": "media/lesson-phi2010-3-2.jpg",
     "imgAlt": "An old anatomical brass model of a head beside a closed wooden music box",
     "refresh": "phi2010.3_2"
    },
    {
     "id": "3-3",
     "t": "Free will and determinism",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Metaphysics",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 25,
     "why": "A bank's model flags a customer as likely to default. A loan officer says, \"But he can still choose to pay.\" Does a prediction about someone's behavior mean they are not free? Philosophers have argued about this long before machine learning.",
     "learn": [
      {
       "h": "Determinism",
       "p": [
        "<b>Determinism</b> is the thesis that every event, including human choices, is fixed by earlier events and the laws of nature."
       ]
      },
      {
       "h": "Three positions",
       "p": [
        "<b>Hard determinism</b>: determinism is true, so free will is an illusion. <b>Libertarianism</b> (in this debate, not the political one): we have free will, so determinism must be false. <b>Compatibilism</b>: free will and determinism can both be true, because being free means acting on your own reasons and desires without being forced from outside."
       ]
      },
      {
       "h": "Why it matters in practice",
       "p": [
        "Free will questions sit behind blame, praise and responsibility. If a model predicts behavior, that does not by itself remove a person's responsibility on most compatibilist views. It does mean we should be careful using predictions to punish people before they act."
       ]
      }
     ],
     "worked": {
      "setup": "A model says Marcus has an 80% chance of missing a payment.",
      "steps": [
       {
        "do": "Does the prediction cancel his choice?",
        "why": "On a compatibilist view, no. Acting on your own reasons can still be free."
       },
       {
        "do": "What does the number actually claim?",
        "why": "A pattern in many past cases, not a fixed fate."
       },
       {
        "do": "What should the bank do?",
        "why": "Offer help earlier, and never treat the prediction as a verdict."
       }
      ],
      "result": "Predicting behavior is not the same as removing responsibility, and it should not be used as a punishment."
     },
     "turn": {
      "q": "The view that free will and determinism are compatible is called... Type one word.",
      "a": [
       "compatibilism"
      ],
      "hint": "Think of the word compatible.",
      "sol": "Compatibilism."
     },
     "field": {
      "client": "Scoring people with models",
      "ask": "You make sure scores trigger support or review and do not become a final judgment about a person."
     },
     "explain": "In your own words: does a good prediction of your choice mean you were not free?",
     "quiz": [
      {
       "q": "Determinism says...",
       "o": [
        "Humans are machines",
        "The future is unknowable",
        "All events are fixed by earlier events and laws",
        "Nothing is caused"
       ],
       "a": 2,
       "why": "Everything follows from prior conditions and laws."
      },
      {
       "q": "Compatibilists hold that...",
       "o": [
        "Determinism is false",
        "Free will is impossible",
        "Choices are random",
        "Freedom can exist even if determinism is true"
       ],
       "a": 3,
       "why": "They define freedom as acting on your own reasons without outside force."
      },
      {
       "q": "Libertarianism in this debate says...",
       "o": [
        "Everything is chance",
        "Free will is an illusion",
        "Government should be small",
        "Free will exists and determinism is false"
       ],
       "a": 3,
       "why": "It is a metaphysical position and not the political one."
      },
      {
       "q": "A prediction that someone will miss a payment...",
       "o": [
        "Removes all responsibility",
        "Is always right",
        "Proves they cannot choose",
        "Is a pattern, not a fixed fate"
       ],
       "a": 3,
       "why": "Predictions describe probabilities from past data."
      },
      {
       "q": "Free will questions matter because they affect...",
       "o": [
        "Spelling",
        "File formats",
        "Blame and responsibility",
        "Color choices"
       ],
       "a": 2,
       "why": "How we assign responsibility depends on how we understand freedom."
      }
     ],
     "cards": [
      [
       "Determinism",
       "All events are fixed by earlier events and laws."
      ],
      [
       "Hard determinism",
       "Determinism is true, so no free will."
      ],
      [
       "Libertarianism (free will)",
       "Free will exists, so determinism is false."
      ],
      [
       "Compatibilism",
       "Freedom and determinism can both hold."
      ]
     ],
     "best": {
      "t": "Stanford Encyclopedia of Philosophy: Free Will",
      "u": "https://plato.stanford.edu/entries/freewill/",
      "by": "Stanford Encyclopedia of Philosophy",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "vCGtkDzELAI",
       "t": "Determinism vs Free Will: Crash Course Philosophy",
       "by": "CrashCourse"
      }
     },
     "img": "media/lesson-phi2010-3-3.jpg",
     "imgAlt": "A brass clockwork mechanism with one gear lifted slightly out of place",
     "refresh": "phi2010.3_3"
    },
    {
     "id": "3-4",
     "t": "Consciousness and thinking machines",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Philosophy of mind",
     "lanes": [
      "L",
      "A"
     ],
     "mins": 25,
     "why": "A client asks, \"Does the chatbot actually understand my customers?\" You can answer what it does. Whether it understands, or feels anything, is a real open question in philosophy, and a clear answer on what is known and what is not builds trust.",
     "learn": [
      {
       "h": "What consciousness is",
       "p": [
        "<b>Consciousness</b> is the fact that there is something it is like to be you: you feel pain, see red, taste coffee. The puzzle of why physical brain activity comes with experience is sometimes called the \"hard problem\"."
       ]
      },
      {
       "h": "The Turing test",
       "p": [
        "Alan Turing proposed a practical test in 1950: if a machine can hold a conversation so well that a judge cannot tell it from a person, we should call it intelligent. The test looks only at behavior."
       ]
      },
      {
       "h": "The Chinese Room",
       "p": [
        "Philosopher John Searle imagined a person who does not know Chinese, locked in a room with a rulebook for matching symbols. They pass perfect answers out, yet understand nothing. His point: following rules to produce the right output is not the same as understanding.",
        "Critics reply that the whole system, not the person, might understand. The debate is still open."
       ]
      },
      {
       "h": "What this means for you",
       "p": [
        "A model can behave as if it understands without anyone knowing whether it does. As a client advisor, say what it does well, say what is unknown, and do not claim feelings or understanding you cannot support."
       ]
      }
     ],
     "worked": {
      "setup": "A client says, \"The assistant is so natural, it must understand us.\"",
      "steps": [
       {
        "do": "Separate behavior from understanding.",
        "why": "Natural output is behavior. Understanding is a claim about what is happening inside."
       },
       {
        "do": "Apply the Chinese Room.",
        "why": "Matching patterns well does not by itself show understanding."
       },
       {
        "do": "Say what you can support.",
        "why": "\"It answers 92% of billing questions correctly. Whether it understands is a question philosophers still argue about.\""
       }
      ],
      "result": "You gave the client a claim you can defend and an honest note on what is unknown."
     },
     "turn": {
      "q": "Which thought experiment imagines a person following a rulebook for Chinese symbols without understanding Chinese? Type two words.",
      "a": [
       "chineseroom",
       "thechineseroom"
      ],
      "hint": "It is named for a language and a place.",
      "sol": "The Chinese Room, by John Searle."
     },
     "field": {
      "client": "Expectations about the AI",
      "ask": "You describe what the system does in measurable terms and avoid saying it \"understands\" or \"feels\"."
     },
     "explain": "In your own words: why is passing a conversation test not the same as understanding?",
     "quiz": [
      {
       "q": "Consciousness refers to...",
       "o": [
        "Memory size",
        "There being something it is like to have an experience",
        "Being awake only",
        "Processing speed"
       ],
       "a": 1,
       "why": "It is about subjective experience."
      },
      {
       "q": "The Turing test judges a machine by its...",
       "o": [
        "Hardware",
        "Price",
        "Behavior in conversation",
        "Inner experience"
       ],
       "a": 2,
       "why": "It only looks at what a judge can observe."
      },
      {
       "q": "The Chinese Room argues that...",
       "o": [
        "Machines always understand",
        "Chinese is hard",
        "Rulebooks are useless",
        "Correct output does not guarantee understanding"
       ],
       "a": 3,
       "why": "Following rules is not the same as understanding."
      },
      {
       "q": "A common reply to the Chinese Room is that...",
       "o": [
        "The whole system might understand",
        "The room is too small",
        "Searle was a chemist",
        "Nobody has Chinese books"
       ],
       "a": 0,
       "why": "The systems reply says understanding may belong to the whole setup."
      },
      {
       "q": "As an FDE, a safe claim about a chatbot is...",
       "o": [
        "It is conscious",
        "It answers X% of questions correctly",
        "It understands you",
        "It feels happy"
       ],
       "a": 1,
       "why": "Measurable claims can be supported; inner states cannot."
      }
     ],
     "cards": [
      [
       "Consciousness",
       "Having experience: there is something it is like to be you."
      ],
      [
       "Turing test",
       "A test where a machine counts as intelligent if a judge cannot tell it from a person in conversation."
      ],
      [
       "Chinese Room",
       "Searle's thought experiment that rule-following is not the same as understanding."
      ],
      [
       "Hard problem",
       "The puzzle of why physical brain activity comes with experience at all."
      ]
     ],
     "refresh": "phi2010.3_4",
     "img": "media/lesson-phi2010-3-4.jpg",
     "imgAlt": "An old brass music box, closed, beside a small brass model of a human head with one lamp behind it",
     "best": {
      "t": "Neuroscience and Philosophy 2",
      "u": "https://www.youtube.com/watch?v=ocuYOawo_14",
      "by": "Wireless Philosophy",
      "tag": "Free",
      "s": "",
      "yt": {
       "id": "ocuYOawo_14",
       "t": "Neuroscience and Philosophy 2",
       "by": "Wireless Philosophy"
      }
     }
    },
    {
     "id": "3-5",
     "t": "Personal identity",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Metaphysics",
     "lanes": [
      "L"
     ],
     "mins": 20,
     "why": "You upgrade a client model, keep its name and its job, and swap every part inside. Is it the same system? Now ask the same about a person who is 5 years old and later 50. What makes something the same thing over time is a real question with real consequences, from contracts to AI versioning.",
     "learn": [
      {
       "h": "The question",
       "p": [
        "<b>Personal identity</b> asks what makes you the same person over time, even though your body, memories and beliefs change."
       ]
      },
      {
       "h": "Main answers",
       "p": [
        "<b>Body view</b>: you are the same person as long as you are the same living body. <b>Memory view</b>: you are the same person if your memories and experiences link up over time, an idea linked to John Locke. <b>Continuity view</b>: what matters is a chain of overlapping psychological links, not one perfect memory."
       ]
      },
      {
       "h": "Puzzles",
       "p": [
        "If your memories were copied into a new body, who is you? If a ship has every plank replaced, is it the same ship? Each view gives a different answer, and each has hard cases."
       ]
      },
      {
       "h": "Why it matters in practice",
       "p": [
        "Rules about responsibility and promises assume that the person who signed is the same person who is held to it. For AI, the same question comes up when a model is retrained or copied: which version is accountable?"
       ]
      }
     ],
     "worked": {
      "setup": "A model is retrained and keeps its name. A client asks if the old safety test still counts.",
      "steps": [
       {
        "do": "Ask what must stay the same.",
        "why": "Name, weights, training data or behavior?"
       },
       {
        "do": "Apply a view.",
        "why": "A behavior-continuity view says: re-test, because behavior may have changed."
       },
       {
        "do": "Decide the rule.",
        "why": "Any retrain counts as a new version and needs a new test."
       }
      ],
      "result": "A question about identity turned into a clear versioning rule."
     },
     "turn": {
      "q": "Which philosopher linked personal identity to continuity of memory? Type one word.",
      "a": [
       "locke",
       "johnlocke"
      ],
      "hint": "He also wrote about government and consent.",
      "sol": "John Locke."
     },
     "field": {
      "client": "Model updates",
      "ask": "You set a rule for when a changed model counts as a new version that needs new tests and sign-off."
     },
     "explain": "In your own words: what makes you the same person as your younger self?",
     "quiz": [
      {
       "q": "Personal identity asks...",
       "o": [
        "What your job is",
        "Where you live",
        "What makes you the same person over time",
        "What your name is"
       ],
       "a": 2,
       "why": "It is about sameness through change."
      },
      {
       "q": "The memory view says you are the same person if...",
       "o": [
        "You keep the same body only",
        "You keep the same name",
        "You live in one city",
        "Your memories and experiences link up"
       ],
       "a": 3,
       "why": "It ties identity to remembered experience."
      },
      {
       "q": "The Ship of Theseus is a puzzle about...",
       "o": [
        "Sameness after every part is replaced",
        "Sailing speed",
        "Wood types",
        "Ancient trade"
       ],
       "a": 0,
       "why": "It tests what keeps a thing the same over time."
      },
      {
       "q": "Why does identity matter for accountability?",
       "o": [
        "Only for lawyers",
        "The person who promised should be the one held to it",
        "It does not matter",
        "Only for ships"
       ],
       "a": 1,
       "why": "Responsibility assumes the same agent over time."
      },
      {
       "q": "A safe rule for AI versions is...",
       "o": [
        "Keep the old results forever",
        "Only rename it",
        "Treat a retrain as a new version and re-test",
        "Never test again"
       ],
       "a": 2,
       "why": "Changed behavior needs fresh evidence."
      }
     ],
     "cards": [
      [
       "Personal identity",
       "What makes you the same person over time."
      ],
      [
       "Memory view",
       "The view that you are the same person if your memories and experiences link up over time."
      ],
      [
       "Continuity",
       "A chain of overlapping links across time, not one single unchanged thing."
      ],
      [
       "Ship of Theseus",
       "A puzzle: is a ship the same ship after every plank is replaced?"
      ]
     ],
     "refresh": "phi2010.3_5",
     "img": "media/lesson-phi2010-3-5.jpg",
     "imgAlt": "Two portrait frames on a leather desk, one with a child photo-sized empty frame and one with an adult one, a brass pocket watch between them",
     "best": {
      "t": "Personal Identity: Crash Course Philosophy #19",
      "u": "https://www.youtube.com/watch?v=trqDnLNRuSc",
      "by": "CrashCourse",
      "tag": "Free",
      "s": "",
      "yt": {
       "id": "trqDnLNRuSc",
       "t": "Personal Identity: Crash Course Philosophy #19",
       "by": "CrashCourse"
      }
     }
    }
   ]
  },
  {
   "id": "ethics",
   "title": "Ethics",
   "lanes": [
    "L"
   ],
   "sum": "Utilitarianism, Kantian duty, virtue ethics and weighing the frameworks on a dilemma. Goes deeper in your Ethics Octagon trainer.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Utilitarianism, Kantian duty, virtue ethics and weighing the frameworks on a dilemma. Goes deeper in your Ethics Octagon trainer."
     ]
    }
   ],
   "terms": [
    [
     "Utilitarianism",
     "Do what produces the best overall outcome."
    ],
    [
     "Consequentialism",
     "Only the results of actions matter."
    ],
    [
     "Act utilitarianism",
     "Judge each action by its results."
    ],
    [
     "Rule utilitarianism",
     "Judge rules by the results of following them."
    ],
    [
     "Deontology",
     "Ethics based on duties and rules."
    ],
    [
     "Categorical imperative",
     "Kant's test: act on rules you could will for all."
    ],
    [
     "Means and ends",
     "Do not use people only as tools; respect their own aims."
    ],
    [
     "Universalizability",
     "Whether a rule could hold for everyone."
    ]
   ],
   "fde": "Every build has people affected by it. The big ethical frameworks give you different questions to ask before you ship.",
   "res": [
    {
     "t": "Stanford Encyclopedia of Philosophy: The History of Utilitarianism",
     "u": "https://plato.stanford.edu/entries/utilitarianism-history/",
     "s": "Stanford Encyclopedia of Philosophy",
     "tag": "Free"
    },
    {
     "t": "Stanford Encyclopedia of Philosophy: Kant's Moral Philosophy",
     "u": "https://plato.stanford.edu/entries/kant-moral/",
     "s": "Stanford Encyclopedia of Philosophy",
     "tag": "Free"
    },
    {
     "t": "Stanford Encyclopedia of Philosophy: Virtue Ethics",
     "u": "https://plato.stanford.edu/entries/ethics-virtue/",
     "s": "Stanford Encyclopedia of Philosophy",
     "tag": "Free"
    },
    {
     "t": "Your Ethics Octagon (PHI 2680)",
     "u": "phi2680.html",
     "s": "Goes much deeper on these frameworks",
     "tag": "Your trainer"
    }
   ],
   "quiz": [
    {
     "q": "Utilitarianism judges actions by...",
     "o": [
      "Intentions",
      "Tradition",
      "Consequences",
      "Rules alone"
     ],
     "a": 2,
     "why": "Results for everyone affected decide rightness."
    },
    {
     "q": "Deontology judges actions by...",
     "o": [
      "Duty or the nature of the act",
      "Popularity",
      "Results only",
      "Profit"
     ],
     "a": 0,
     "why": "Rightness does not depend only on outcomes."
    },
    {
     "q": "Virtue ethics focuses on...",
     "o": [
      "Profit",
      "Consequences only",
      "Character",
      "Contracts"
     ],
     "a": 2,
     "why": "It asks what kind of person to be."
    },
    {
     "q": "First step of the method is...",
     "o": [
      "Frameworks",
      "Comparison",
      "Facts",
      "Decision"
     ],
     "a": 2,
     "why": "Start with what is happening and who is affected."
    }
   ],
   "teach": "Pick one dilemma in a client project and weigh it with two frameworks, in 5 sentences.",
   "lessons": [
    {
     "id": "4-1",
     "t": "Utilitarianism",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Ethics",
     "lanes": [
      "L"
     ],
     "mins": 25,
     "why": "A hospital client wants an AI triage tool. It will speed care for most patients but make rare errors on an uncommon condition. Is it right to deploy it? One tradition of ethics answers by counting the good and bad results for everyone affected.",
     "learn": [
      {
       "h": "The core idea",
       "p": [
        "<b>Utilitarianism</b> says the right action is the one that produces the best overall outcome, usually the most well-being for the most people. It is a kind of <b>consequentialism</b>: only results matter."
       ]
      },
      {
       "h": "Two thinkers",
       "p": [
        "Jeremy Bentham measured well-being as pleasure minus pain. John Stuart Mill argued that some pleasures are higher in quality, such as learning and friendship, not only in amount."
       ]
      },
      {
       "h": "Strengths and worries",
       "p": [
        "Strength: it forces you to look at everyone affected and at real outcomes. Worry: it can seem to allow harming one person to help many, and results are hard to predict or measure.",
        "<b>Act utilitarianism</b> judges each action by its results. <b>Rule utilitarianism</b> asks which rules give the best results if everyone follows them."
       ]
      }
     ],
     "worked": {
      "setup": "Triage tool: faster care for 1,000 patients, rare serious errors for 5.",
      "steps": [
       {
        "do": "List who is affected.",
        "why": "1,000 patients helped, 5 patients harmed, staff and the hospital."
       },
       {
        "do": "Estimate the good and the bad.",
        "why": "Time saved, lives improved vs. serious harm."
       },
       {
        "do": "Look for a fix that raises the total.",
        "why": "A human review path for the rare condition cuts harm at small cost."
       }
      ],
      "result": "Counting consequences is useful, and it should push you to reduce the worst harms, not hide them in an average."
     },
     "turn": {
      "q": "Which philosopher said some pleasures are higher in quality than others? Type the last name.",
      "a": [
       "mill"
      ],
      "hint": "He wrote On Liberty and Utilitarianism.",
      "sol": "John Stuart Mill."
     },
     "field": {
      "client": "Impact assessments",
      "ask": "You list who is affected by a system and who bears the cost of its errors, not just the average benefit."
     },
     "explain": "In your own words: why can an average benefit hide serious harm to a few people?",
     "quiz": [
      {
       "q": "Utilitarianism judges actions by...",
       "o": [
        "Intentions",
        "Tradition",
        "Consequences",
        "Rules alone"
       ],
       "a": 2,
       "why": "Results for everyone affected decide rightness."
      },
      {
       "q": "Bentham counted well-being as...",
       "o": [
        "Duty",
        "Wealth",
        "Pleasure minus pain",
        "Honor"
       ],
       "a": 2,
       "why": "He treated pleasure and pain as the units."
      },
      {
       "q": "Mill added that...",
       "o": [
        "Rules are useless",
        "Pleasure does not matter",
        "Some pleasures are higher in quality",
        "Only the rich count"
       ],
       "a": 2,
       "why": "He distinguished quality as well as amount."
      },
      {
       "q": "A common objection is that utilitarianism can...",
       "o": [
        "Ignore results",
        "Justify harming a few to help many",
        "Require no thought",
        "Allow no rules"
       ],
       "a": 1,
       "why": "Critics fear it overrides individual rights."
      },
      {
       "q": "Rule utilitarianism asks...",
       "o": [
        "What do I feel?",
        "What does this single act give?",
        "What did the person intend?",
        "What rules give the best results if followed?"
       ],
       "a": 3,
       "why": "It moves the test from acts to rules."
      }
     ],
     "cards": [
      [
       "Utilitarianism",
       "Do what produces the best overall outcome."
      ],
      [
       "Consequentialism",
       "Only the results of actions matter."
      ],
      [
       "Act utilitarianism",
       "Judge each action by its results."
      ],
      [
       "Rule utilitarianism",
       "Judge rules by the results of following them."
      ]
     ],
     "best": {
      "t": "Stanford Encyclopedia of Philosophy: The History of Utilitarianism",
      "u": "https://plato.stanford.edu/entries/utilitarianism-history/",
      "by": "Stanford Encyclopedia of Philosophy",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "-a739VjqdSI",
       "t": "Utilitarianism: Crash Course Philosophy #36",
       "by": "CrashCourse"
      }
     },
     "img": "media/lesson-phi2010-4-1.jpg",
     "imgAlt": "A brass balance scale with two unequal piles of small wooden blocks",
     "refresh": "phi2010.4_1"
    },
    {
     "id": "4-2",
     "t": "Kantian duty",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Ethics",
     "lanes": [
      "L"
     ],
     "mins": 25,
     "why": "A client wants an assistant that quietly tells users \"only 2 left in stock\" even when there are plenty, because it raises sales. Even if profits rise, many people feel this is wrong. Immanuel Kant gives a way to explain why.",
     "learn": [
      {
       "h": "The core idea",
       "p": [
        "<b>Deontology</b> says some actions are right or wrong by their nature or by duty, whatever the results. Kant is its best-known figure."
       ]
      },
      {
       "h": "The categorical imperative",
       "p": [
        "Kant offers a test for duties. One form: act only on a rule you could want everyone to follow. If the rule would defeat itself when everyone follows it, it is not allowed. Lying to get your way fails: if everyone lied, nobody would believe anyone.",
        "Another form: treat people never only as a means to an end, but also as ends in themselves, meaning as beings with their own goals."
       ]
      },
      {
       "h": "Strengths and worries",
       "p": [
        "Strength: it protects individuals and explains why deception and manipulation are wrong even when they pay. Worry: strict rules can clash, and it is not always clear which rule applies."
       ]
      }
     ],
     "worked": {
      "setup": "A store bot says \"only 2 left\" when stock is high.",
      "steps": [
       {
        "do": "Turn it into a rule.",
        "why": "\"Say false scarcity to raise sales.\""
       },
       {
        "do": "Universalize it.",
        "why": "If every shop did this, shoppers would stop trusting scarcity messages."
       },
       {
        "do": "Check persons as ends.",
        "why": "It uses the customer as a tool for sales by feeding them a false belief."
       }
      ],
      "result": "The practice fails Kant's test, so a deontologist would reject it however much it earns."
     },
     "turn": {
      "q": "Which philosopher proposed the categorical imperative? Type the last name.",
      "a": [
       "kant"
      ],
      "hint": "He wrote the Groundwork of the Metaphysics of Morals.",
      "sol": "Immanuel Kant."
     },
     "field": {
      "client": "Persuasive design and dark patterns",
      "ask": "You ask whether a feature treats users as people with their own goals or as levers to pull."
     },
     "explain": "In your own words: when might following a strict rule give a worse result than breaking it?",
     "quiz": [
      {
       "q": "Deontology judges actions by...",
       "o": [
        "Duty or the nature of the act",
        "Popularity",
        "Results only",
        "Profit"
       ],
       "a": 0,
       "why": "Rightness does not depend only on outcomes."
      },
      {
       "q": "Kant's universalizing test asks...",
       "o": [
        "Is it legal?",
        "Could everyone follow this rule?",
        "Is it popular?",
        "Would it be profitable?"
       ],
       "a": 1,
       "why": "A rule that cannot be universal is not allowed."
      },
      {
       "q": "Treating people as ends means...",
       "o": [
        "Respecting their own goals and reasons",
        "Ignoring them",
        "Using them for goals",
        "Paying them"
       ],
       "a": 0,
       "why": "People are not only tools for your purposes."
      },
      {
       "q": "Which fits Kant's view?",
       "o": [
        "Results are all that matter",
        "Rules do not matter",
        "Deception that uses someone as a tool is wrong",
        "Lying is fine if it helps sales"
       ],
       "a": 2,
       "why": "Deception treats a person as a means."
      },
      {
       "q": "A worry about strict duty rules is that...",
       "o": [
        "They never conflict",
        "They are too flexible",
        "They ignore persons",
        "They can conflict or feel rigid"
       ],
       "a": 3,
       "why": "Rigid rules may clash in hard cases."
      }
     ],
     "cards": [
      [
       "Deontology",
       "Ethics based on duties and rules."
      ],
      [
       "Categorical imperative",
       "Kant's test: act on rules you could will for all."
      ],
      [
       "Means and ends",
       "Do not use people only as tools; respect their own aims."
      ],
      [
       "Universalizability",
       "Whether a rule could hold for everyone."
      ]
     ],
     "best": {
      "t": "Stanford Encyclopedia of Philosophy: Kant's Moral Philosophy",
      "u": "https://plato.stanford.edu/entries/kant-moral/",
      "by": "Stanford Encyclopedia of Philosophy",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "8bIys6JoEDw",
       "t": "Kant & Categorical Imperatives: Crash Course Philosophy",
       "by": "CrashCourse"
      }
     },
     "img": "media/lesson-phi2010-4-2.jpg",
     "imgAlt": "A brass key beside a matching lock plate on dark wood, nothing else",
     "refresh": "phi2010.4_2"
    },
    {
     "id": "4-3",
     "t": "Virtue ethics and hedonism",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Ethics",
     "lanes": [
      "L"
     ],
     "mins": 25,
     "why": "Two junior analysts both follow the checklist. One flags a risky shortcut because \"it just feels wrong to ship this.\" The other waits to be told. Virtue ethics is the tradition that cares about the kind of person you become by your habits, not only about single choices.",
     "learn": [
      {
       "h": "Virtue ethics",
       "p": [
        "<b>Virtue ethics</b>, going back to Aristotle, asks what a good person is like and how to become one. It focuses on <b>virtues</b>, stable habits of character such as honesty, courage, fairness and practical wisdom.",
        "Aristotle held that a virtue often sits between two extremes: courage is between recklessness and cowardice."
       ]
      },
      {
       "h": "Hedonism",
       "p": [
        "<b>Hedonism</b> says the good is pleasure and the absence of pain. Some versions say a person's own pleasure is what counts for them. Others, like utilitarianism, add up everyone's. Critics ask whether a life of pure pleasure, such as being plugged into a pleasure machine, would really be the best life."
       ]
      },
      {
       "h": "Comparing the two",
       "p": [
        "Virtue ethics asks \"What would a person of good character do?\" Hedonism asks \"What produces the most pleasure and least pain?\" They can disagree, and noticing that is the first step to deciding."
       ]
      }
     ],
     "worked": {
      "setup": "A teammate pressures you to hide a test failure to hit a deadline.",
      "steps": [
       {
        "do": "Virtue lens.",
        "why": "Honesty and courage point toward reporting it."
       },
       {
        "do": "Hedonist lens.",
        "why": "Hiding it avoids discomfort today but may cause more pain later."
       },
       {
        "do": "Combine.",
        "why": "Both point toward reporting, though for different reasons."
       }
      ],
      "result": "Different frameworks sometimes agree, and then your case is stronger."
     },
     "turn": {
      "q": "Aristotle said courage sits between recklessness and what? Type one word.",
      "a": [
       "cowardice"
      ],
      "hint": "The opposite fault to recklessness.",
      "sol": "Cowardice."
     },
     "field": {
      "client": "Team culture and code review",
      "ask": "You treat honesty and diligence as habits to build, not rules to enforce on others."
     },
     "explain": "In your own words: name one habit you want to build, and what the two extremes around it are.",
     "quiz": [
      {
       "q": "Virtue ethics focuses on...",
       "o": [
        "Profit",
        "Consequences only",
        "Character",
        "Contracts"
       ],
       "a": 2,
       "why": "It asks what kind of person to be."
      },
      {
       "q": "A virtue is...",
       "o": [
        "A prize",
        "A feeling only",
        "A rule",
        "A stable habit of good character"
       ],
       "a": 3,
       "why": "Virtues are settled dispositions."
      },
      {
       "q": "Hedonism says the good is...",
       "o": [
        "Duty",
        "Power",
        "Pleasure and the absence of pain",
        "Knowledge"
       ],
       "a": 2,
       "why": "Pleasure is the measure of good."
      },
      {
       "q": "The pleasure machine thought experiment questions...",
       "o": [
        "Whether machines exist",
        "Whether pleasure matters at all",
        "Whether Aristotle was right",
        "Whether pleasure alone is the whole good"
       ],
       "a": 3,
       "why": "It tests whether a purely pleasant life is the best life."
      },
      {
       "q": "Aristotle's doctrine of the mean says virtue is...",
       "o": [
        "Always cautious",
        "Between two extremes",
        "Only for leaders",
        "An extreme"
       ],
       "a": 1,
       "why": "The virtue lies between excess and deficiency."
      }
     ],
     "cards": [
      [
       "Virtue ethics",
       "Ethics focused on good character."
      ],
      [
       "Virtue",
       "A stable habit of good character."
      ],
      [
       "Hedonism",
       "The good is pleasure and absence of pain."
      ],
      [
       "Doctrine of the mean",
       "A virtue lies between two extremes."
      ]
     ],
     "best": {
      "t": "Stanford Encyclopedia of Philosophy: Virtue Ethics",
      "u": "https://plato.stanford.edu/entries/ethics-virtue/",
      "by": "Stanford Encyclopedia of Philosophy",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "PrvtOWEXDIQ",
       "t": "Aristotle & Virtue Theory: Crash Course Philosophy",
       "by": "CrashCourse"
      }
     },
     "img": "media/lesson-phi2010-4-3.jpg",
     "imgAlt": "An open leather notebook with a hand-drawn line between two ink marks and a brass pen",
     "refresh": "phi2010.4_3"
    },
    {
     "id": "4-4",
     "t": "Weighing frameworks on a dilemma",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Ethics",
     "lanes": [
      "L"
     ],
     "mins": 30,
     "why": "A client's hiring tool screens resumes. It saves hours, but it ranks women lower in a technical field because of past hiring data. Management asks, \"Is it ethical to keep using it while we fix it?\" You need more than a gut feeling. You need to run the case through several frameworks and explain the result.",
     "learn": [
      {
       "h": "A four-step method",
       "p": [
        "1. <b>Facts</b>: what is happening, who is affected. 2. <b>Frameworks</b>: look at it through utilitarian, Kantian and virtue lenses. 3. <b>Compare</b>: where do they agree and where do they clash? 4. <b>Decide and explain</b>: give your answer with reasons and what you would still want to know."
       ]
      },
      {
       "h": "Run the example",
       "p": [
        "Utilitarian lens: harm to many qualified applicants and to the company's talent pool outweighs time saved. Kantian lens: treating candidates by a pattern tied to sex fails to respect them as persons. Virtue lens: fairness and honesty would stop a person of good character from knowingly using it."
       ]
      },
      {
       "h": "Be honest about limits",
       "p": [
        "Frameworks give structure, not a calculator. Reasonable people can weigh them differently. Say what you assumed, and what facts would change your mind.",
        "This connects to your Ethics Octagon work, where you met these fighters one at a time."
       ]
      }
     ],
     "worked": {
      "setup": "The resume screener ranks women lower.",
      "steps": [
       {
        "do": "Facts.",
        "why": "Bias is found. Many applicants are affected. A fix is not ready."
       },
       {
        "do": "Frameworks.",
        "why": "All three lenses object to continued use as is."
       },
       {
        "do": "Decision.",
        "why": "Pause automated ranking, use human review, and fix the data. Say what you still need to know, such as how large the effect is."
       }
      ],
      "result": "Agreement across frameworks makes a recommendation robust."
     },
     "turn": {
      "q": "In the four-step method, what comes right after looking at frameworks? Type one word.",
      "a": [
       "compare"
      ],
      "hint": "You see where they agree and clash.",
      "sol": "Compare."
     },
     "field": {
      "client": "Ethical review of a build",
      "ask": "You write a short note running the case through three lenses and attach it to your recommendation."
     },
     "explain": "In your own words: if the frameworks disagree, how would you decide?",
     "quiz": [
      {
       "q": "First step of the method is...",
       "o": [
        "Frameworks",
        "Comparison",
        "Facts",
        "Decision"
       ],
       "a": 2,
       "why": "Start with what is happening and who is affected."
      },
      {
       "q": "If all three lenses reject the same action, that suggests...",
       "o": [
        "A tie",
        "No decision",
        "A weak case",
        "A robust case against it"
       ],
       "a": 3,
       "why": "Independent routes to one answer add confidence."
      },
      {
       "q": "Which lens looks at fairness as a habit of good character?",
       "o": [
        "Utilitarian",
        "Kantian",
        "Hedonist",
        "Virtue"
       ],
       "a": 3,
       "why": "Virtue ethics focuses on character traits."
      },
      {
       "q": "A good ethical write-up also states...",
       "o": [
        "What you assumed and could change your mind",
        "Who wins",
        "Only the answer",
        "Nothing about limits"
       ],
       "a": 0,
       "why": "Open assumptions let others test your reasoning."
      },
      {
       "q": "Frameworks are best seen as...",
       "o": [
        "Opinions with no value",
        "Laws",
        "Calculators",
        "Structured ways to look at a case"
       ],
       "a": 3,
       "why": "They give structure while leaving room for judgment."
      }
     ],
     "cards": [
      [
       "Dilemma",
       "A choice where values or duties conflict."
      ],
      [
       "Robust conclusion",
       "One reached by several independent routes."
      ],
      [
       "Four-step method",
       "Facts, frameworks, compare, decide and explain."
      ],
      [
       "Stated assumption",
       "A premise you name so others can test it."
      ]
     ],
     "best": {
      "t": "Stanford Encyclopedia of Philosophy: Moral Theory",
      "u": "https://plato.stanford.edu/entries/moral-theory/",
      "by": "Stanford Encyclopedia of Philosophy",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "img": "media/lesson-phi2010-4-4.jpg",
     "imgAlt": "Three brass lamps of different heights lighting one open book from three angles",
     "refresh": "phi2010.4_4"
    }
   ]
  },
  {
   "id": "society",
   "title": "Society and beyond",
   "lanes": [
    "L",
    "A"
   ],
   "sum": "Justice and political philosophy, aesthetics, and a neutral survey of philosophy of religion.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Justice and political philosophy, aesthetics, and a neutral survey of philosophy of religion."
     ]
    }
   ],
   "terms": [
    [
     "Justice",
     "What people are owed; fair shares of benefits and burdens."
    ],
    [
     "Veil of ignorance",
     "Choosing rules without knowing your place in society."
    ],
    [
     "Egalitarian",
     "Favors reducing unfair inequality."
    ],
    [
     "Legitimacy",
     "Whether power and rules are rightly authorized."
    ],
    [
     "Aesthetics",
     "The philosophy of beauty, art and taste."
    ],
    [
     "Representation",
     "Art as depicting the world."
    ],
    [
     "Expression",
     "Art as conveying feelings."
    ],
    [
     "Formalism",
     "Art judged by its form and structure."
    ]
   ],
   "fde": "Fairness, art and belief show up in client work as who is served, what counts as quality, and respect for different views.",
   "res": [
    {
     "t": "HarvardX: Justice (edX)",
     "u": "https://www.edx.org/learn/justice/harvard-university-justice",
     "s": "HarvardX (edX)",
     "tag": "Free"
    },
    {
     "t": "Stanford Encyclopedia of Philosophy: The Definition of Art",
     "u": "https://plato.stanford.edu/entries/art-definition/",
     "s": "Stanford Encyclopedia of Philosophy",
     "tag": "Free"
    },
    {
     "t": "Stanford Encyclopedia of Philosophy: The Problem of Evil",
     "u": "https://plato.stanford.edu/entries/evil/",
     "s": "Stanford Encyclopedia of Philosophy",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Justice is mainly about...",
     "o": [
      "Beauty",
      "What people are owed and how benefits are shared",
      "Profit",
      "Logic"
     ],
     "a": 1,
     "why": "It concerns fair shares of benefits and burdens."
    },
    {
     "q": "Aesthetics studies...",
     "o": [
      "Logic",
      "Beauty and art",
      "Mind",
      "Right action"
     ],
     "a": 1,
     "why": "It covers beauty, art and taste."
    },
    {
     "q": "Philosophy of religion mainly...",
     "o": [
      "Rejects reason",
      "Collects donations",
      "Examines arguments and concepts",
      "Tells people what to believe"
     ],
     "a": 2,
     "why": "It studies reasoning about religious claims."
    }
   ],
   "teach": "Explain how you would stay neutral when a client topic touches religion or politics, in 5 sentences.",
   "lessons": [
    {
     "id": "5-1",
     "t": "Justice and political philosophy",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Political philosophy",
     "lanes": [
      "L"
     ],
     "mins": 30,
     "why": "A city hires your client to build a tool that decides which neighborhoods get road repairs first. Someone says, \"Go by the number of complaints.\" Someone else says, \"Go by need.\" These are different ideas of fairness, and choosing without noticing the choice is how unfair systems get built.",
     "learn": [
      {
       "h": "What justice asks",
       "p": [
        "<b>Justice</b> is about what people are owed and how benefits and burdens should be shared. <b>Political philosophy</b> asks what makes power and rules legitimate."
       ]
      },
      {
       "h": "Some influential answers",
       "p": [
        "Utilitarian view: maximize total well-being. Libertarian view (political sense): protect individual rights and free exchange, with limited state. Egalitarian view: reduce unfair inequality. John Rawls proposed imagining you choose society's rules behind a <b>veil of ignorance</b>, not knowing your own place in it. He argued that people there would protect the worst off.",
        "Michael Sandel's Harvard course Justice walks through these views using real cases. Present each view fairly and say who holds it. Do not pick for the reader."
       ]
      },
      {
       "h": "Fairness in systems",
       "p": [
        "Fairness has more than one meaning. Equal treatment, equal outcomes and treatment by need can conflict. When you build a system, say which one you chose and why."
       ]
      }
     ],
     "worked": {
      "setup": "The repair tool: rank by complaints, or by need?",
      "steps": [
       {
        "do": "Name the principle behind each.",
        "why": "Complaints favor those who speak up. Need favors those with the worst roads or fewest alternatives."
       },
       {
        "do": "Apply the veil of ignorance.",
        "why": "If you did not know your neighborhood, which rule would you choose?"
       },
       {
        "do": "Decide and disclose.",
        "why": "Pick, document, and let residents challenge it."
       }
      ],
      "result": "The point is to see the choice, defend it, and let others challenge it."
     },
     "turn": {
      "q": "Rawls asked us to choose rules behind a veil of what? Type one word.",
      "a": [
       "ignorance"
      ],
      "hint": "We do not know our own place in society.",
      "sol": "Ignorance. The veil of ignorance."
     },
     "field": {
      "client": "Public-sector and fairness-sensitive builds",
      "ask": "You write down which meaning of fairness the system uses and who can appeal."
     },
     "explain": "In your own words: what does the veil of ignorance remove from your thinking, and why might that help?",
     "quiz": [
      {
       "q": "Justice is mainly about...",
       "o": [
        "Beauty",
        "What people are owed and how benefits are shared",
        "Profit",
        "Logic"
       ],
       "a": 1,
       "why": "It concerns fair shares of benefits and burdens."
      },
      {
       "q": "Rawls's veil of ignorance asks you to...",
       "o": [
        "Ignore rules",
        "Know your wealth",
        "Vote",
        "Choose rules without knowing your position"
       ],
       "a": 3,
       "why": "It removes self-interest from the choice."
      },
      {
       "q": "A neutral way to present political views is to...",
       "o": [
        "Skip them",
        "Say who holds each and why",
        "Pick the best",
        "Mock one"
       ],
       "a": 1,
       "why": "Attribute positions and give each fairly."
      },
      {
       "q": "Equal treatment and treatment by need...",
       "o": [
        "Never differ",
        "Are identical",
        "Are illegal",
        "Can conflict"
       ],
       "a": 3,
       "why": "Different meanings of fairness can pull apart."
      },
      {
       "q": "When building a fair system, you should...",
       "o": [
        "Avoid the question",
        "State which fairness meaning you use",
        "Copy a competitor",
        "Hide your choice"
       ],
       "a": 1,
       "why": "Naming the choice lets others test it."
      }
     ],
     "cards": [
      [
       "Justice",
       "What people are owed; fair shares of benefits and burdens."
      ],
      [
       "Veil of ignorance",
       "Choosing rules without knowing your place in society."
      ],
      [
       "Egalitarian",
       "Favors reducing unfair inequality."
      ],
      [
       "Legitimacy",
       "Whether power and rules are rightly authorized."
      ]
     ],
     "best": {
      "t": "HarvardX: Justice (edX)",
      "u": "https://www.edx.org/learn/justice/harvard-university-justice",
      "by": "HarvardX (edX)",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "H0CTHVCkm90",
       "t": "What Is Justice?: Crash Course Philosophy #40",
       "by": "CrashCourse"
      }
     },
     "img": "media/lesson-phi2010-5-1.jpg",
     "imgAlt": "A brass scale with a cloth draped over its central pillar, two small wooden figures on either side",
     "refresh": "phi2010.5_1"
    },
    {
     "id": "5-2",
     "t": "Aesthetics: what makes art and beauty?",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Aesthetics",
     "lanes": [
      "L",
      "A"
     ],
     "mins": 20,
     "why": "A client asks, \"Can our model make art?\" An artist on their team replies, \"Only people make art.\" Before anyone can argue usefully, they need to know what each means by art and by beauty. Philosophers have spent centuries on exactly those two words.",
     "learn": [
      {
       "h": "What aesthetics studies",
       "p": [
        "<b>Aesthetics</b> asks what beauty is, what art is, and how we judge them. Is beauty in the object or in the viewer? Can there be good and bad taste?"
       ]
      },
      {
       "h": "Three ideas about art",
       "p": [
        "Art as <b>representation</b>: it imitates or depicts the world. Art as <b>expression</b>: it conveys the maker's feelings. Art as <b>form</b>: what matters is how the work is built, such as balance and pattern. Each fits some cases and struggles with others."
       ]
      },
      {
       "h": "Kant on judgment of beauty",
       "p": [
        "Kant argued that when we call something beautiful we speak as though others should agree, yet it is not a fact we can prove. The judgment is personal but we want it to be shared."
       ]
      },
      {
       "h": "AI and art",
       "p": [
        "Whether AI output is art depends on which idea you hold. Representation or form might count it. Expression or intention might not. That is a useful way to see the disagreement is partly about definitions."
       ]
      }
     ],
     "worked": {
      "setup": "Is an AI-made image art?",
      "steps": [
       {
        "do": "Test it with representation.",
        "why": "It depicts things, so yes."
       },
       {
        "do": "Test it with expression.",
        "why": "If the system has no feelings to express, maybe not, unless the human prompter expresses theirs through it."
       },
       {
        "do": "Say what depends on what.",
        "why": "The answer follows your definition of art."
       }
      ],
      "result": "A definition is a choice; state it before you argue about cases."
     },
     "turn": {
      "q": "The view that art mainly conveys the artist's feelings is called... Type one word.",
      "a": [
       "expression"
      ],
      "hint": "It starts with the artist's inner life.",
      "sol": "Expression."
     },
     "field": {
      "client": "Creative AI clients",
      "ask": "You separate three questions: is it good, is it art, and who owns it, so the debate does not blur them."
     },
     "explain": "In your own words: which of the three ideas of art best fits a piece you love, and which fits it worst?",
     "quiz": [
      {
       "q": "Aesthetics studies...",
       "o": [
        "Logic",
        "Beauty and art",
        "Mind",
        "Right action"
       ],
       "a": 1,
       "why": "It covers beauty, art and taste."
      },
      {
       "q": "The representation theory says art...",
       "o": [
        "Depicts the world",
        "Cannot be defined",
        "Is only form",
        "Expresses feelings"
       ],
       "a": 0,
       "why": "Art imitates or depicts."
      },
      {
       "q": "Kant noted that a beauty judgment is...",
       "o": [
        "Random",
        "Impossible",
        "Personal yet speaks for others",
        "Pure fact"
       ],
       "a": 2,
       "why": "We claim others should agree but cannot prove it."
      },
      {
       "q": "Whether AI output is art depends on...",
       "o": [
        "Your definition of art",
        "The model size",
        "The file type",
        "The price"
       ],
       "a": 0,
       "why": "The answer follows from the theory you use."
      },
      {
       "q": "A good way to start a debate about art is to...",
       "o": [
        "Skip the word",
        "Define art",
        "Shout",
        "Vote"
       ],
       "a": 1,
       "why": "Agree on terms first."
      }
     ],
     "cards": [
      [
       "Aesthetics",
       "The philosophy of beauty, art and taste."
      ],
      [
       "Representation",
       "Art as depicting the world."
      ],
      [
       "Expression",
       "Art as conveying feelings."
      ],
      [
       "Formalism",
       "Art judged by its form and structure."
      ]
     ],
     "best": {
      "t": "Stanford Encyclopedia of Philosophy: The Definition of Art",
      "u": "https://plato.stanford.edu/entries/art-definition/",
      "by": "Stanford Encyclopedia of Philosophy",
      "tag": "Free",
      "s": "Exact page for this topic.",
      "yt": {
       "id": "gDL4Zf2yEa4",
       "t": "Aesthetics: Crash Course Philosophy #31",
       "by": "CrashCourse"
      }
     },
     "img": "media/lesson-phi2010-5-2.jpg",
     "imgAlt": "A drafting table with a blank canvas on an easel and several brass-handled brushes",
     "refresh": "phi2010.5_2"
    },
    {
     "id": "5-3",
     "t": "Philosophy of religion (a neutral survey)",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Philosophy of religion",
     "lanes": [
      "L"
     ],
     "mins": 20,
     "why": "Your client serves a global audience and asks whether the chatbot should answer questions about faith. The safest and fairest approach is to describe views accurately and attribute them. Philosophy of religion offers the tools: it studies the arguments, not which side is right.",
     "learn": [
      {
       "h": "What the field does",
       "p": [
        "<b>Philosophy of religion</b> examines religious claims using reason: what arguments exist for and against them, what religious language means, and how faith relates to evidence. It does not decide what any person should believe."
       ]
      },
      {
       "h": "Questions it asks",
       "p": [
        "Arguments about whether a god exists, such as the <b>cosmological argument</b> (the universe needs a first cause) and the <b>design argument</b> (order suggests a designer), and objections to them. The <b>problem of evil</b>: if a perfectly good, all-powerful god exists, why is there suffering? How faith and reason relate, and whether religious experience counts as evidence."
       ]
      },
      {
       "h": "Teaching it fairly",
       "p": [
        "Present each position as its holders would recognize it. Use \"some philosophers argue\" and name the view. Leave out what you personally believe unless asked, and respect that readers may hold faith deeply."
       ]
      }
     ],
     "worked": {
      "setup": "A user asks the bot, \"Does God exist?\"",
      "steps": [
       {
        "do": "Do not take a side.",
        "why": "The bot is not the place to settle this."
       },
       {
        "do": "Offer a map.",
        "why": "\"Philosophers have given arguments on several sides, such as...\""
       },
       {
        "do": "Point to sources.",
        "why": "Link to a neutral reference and invite the user to explore."
       }
      ],
      "result": "A fair summary respects users without pushing a view."
     },
     "turn": {
      "q": "The argument that the universe needs a first cause is called the ___ argument. Type one word.",
      "a": [
       "cosmological"
      ],
      "hint": "It is about the cosmos.",
      "sol": "Cosmological."
     },
     "field": {
      "client": "Chatbots and sensitive topics",
      "ask": "You set a neutral-survey policy: describe views, attribute them, and avoid telling users what to believe."
     },
     "explain": "In your own words: why is describing an argument fairly different from endorsing it?",
     "quiz": [
      {
       "q": "Philosophy of religion mainly...",
       "o": [
        "Rejects reason",
        "Collects donations",
        "Examines arguments and concepts",
        "Tells people what to believe"
       ],
       "a": 2,
       "why": "It studies reasoning about religious claims."
      },
      {
       "q": "The problem of evil asks...",
       "o": [
        "What is beauty?",
        "What is knowledge?",
        "What is justice?",
        "Why is there suffering if a perfectly good, all-powerful god exists?"
       ],
       "a": 3,
       "why": "It is a challenge to one idea of god."
      },
      {
       "q": "The design argument says...",
       "o": [
        "Matter is unreal",
        "Evil is good",
        "Order suggests a designer",
        "Reason is useless"
       ],
       "a": 2,
       "why": "It argues from order to a designer."
      },
      {
       "q": "A neutral teaching approach is to...",
       "o": [
        "Hide all views",
        "Vote",
        "Present views as holders would",
        "Mock views"
       ],
       "a": 2,
       "why": "Fair presentation respects readers."
      },
      {
       "q": "For a chatbot, a good response to a faith question is to...",
       "o": [
        "Describe views and attribute them",
        "Refuse to speak",
        "Pick a side",
        "Invent a view"
       ],
       "a": 0,
       "why": "Survey and attribute, do not push."
      }
     ],
     "cards": [
      [
       "Philosophy of religion",
       "Reasoned study of religious claims."
      ],
      [
       "Cosmological argument",
       "The universe needs a first cause."
      ],
      [
       "Design argument",
       "Order suggests a designer."
      ],
      [
       "Problem of evil",
       "How suffering fits with a perfectly good, all-powerful god."
      ]
     ],
     "best": {
      "t": "Stanford Encyclopedia of Philosophy: The Problem of Evil",
      "u": "https://plato.stanford.edu/entries/evil/",
      "by": "Stanford Encyclopedia of Philosophy",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "img": "media/lesson-phi2010-5-3.jpg",
     "imgAlt": "A candle, a closed old book and a pair of reading glasses on a stone windowsill",
     "refresh": "phi2010.5_3"
    }
   ]
  },
  {
   "id": "writing",
   "title": "Writing philosophy",
   "lanes": [
    "L"
   ],
   "sum": "How to write a philosophy paper: claim, objection and reply.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "How to write a philosophy paper: claim, objection and reply."
     ]
    }
   ],
   "terms": [
    [
     "Thesis",
     "The main claim a paper argues for."
    ],
    [
     "Objection",
     "The best reason against your thesis."
    ],
    [
     "Reply",
     "Your answer to the objection."
    ],
    [
     "Steelman",
     "The strongest version of an opposing view."
    ]
   ],
   "fde": "Claim, objection, reply is also how you write a clear client recommendation.",
   "res": [],
   "quiz": [
    {
     "q": "A thesis is...",
     "o": [
      "A title",
      "A quote",
      "A summary of facts",
      "The main claim you argue for"
     ],
     "a": 3,
     "why": "It is the single claim the paper defends."
    }
   ],
   "teach": "Write a claim, the strongest objection and your reply, in 5 sentences.",
   "lessons": [
    {
     "id": "6-1",
     "t": "Writing a philosophy paper: claim, objection, reply",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Writing",
     "lanes": [
      "L"
     ],
     "mins": 30,
     "why": "A client asks for a one-page recommendation on whether to use an AI tool. A weak memo lists pros and cons. A strong one states a clear position, admits the best objection, and answers it. That is exactly the structure of a good philosophy paper.",
     "learn": [
      {
       "h": "The shape of the paper",
       "p": [
        "A philosophy paper argues for <b>one claim</b>, called the <b>thesis</b>. It does not report everything you know. Your first paragraph should state the thesis and say how you will support it."
       ]
      },
      {
       "h": "Claim, objection, reply",
       "p": [
        "After your reasons, present the strongest <b>objection</b>: the best reason someone could give against your thesis. Then give your <b>reply</b>: why the objection does not defeat you, or how you adjust your claim. This shows you understand the issue and builds trust."
       ]
      },
      {
       "h": "Habits that help",
       "p": [
        "Define key terms once, early. Explain a view in your own words before you criticize it. Use one clear point per paragraph. Quote sparingly and cite your sources. Use <b>steelmanning</b>, giving the other side its best version, not a weak one."
       ]
      },
      {
       "h": "Your class rules come first",
       "p": [
        "MDC lists this course as writing-intensive. AI help on graded writing may be limited, so check the syllabus before using this trainer to draft anything you will submit. Use it to practice structure on your own topics."
       ]
      }
     ],
     "worked": {
      "setup": "Thesis: \"A hospital should keep a human reviewer on its AI triage tool.\"",
      "steps": [
       {
        "do": "Reasons.",
        "why": "Rare errors are serious, and humans catch patterns the model misses."
       },
       {
        "do": "Strongest objection.",
        "why": "A reviewer slows care and costs money."
       },
       {
        "do": "Reply.",
        "why": "Review only the cases the model is unsure about, so delay is small and the benefit is large."
       }
      ],
      "result": "The objection and reply are what make the paper convincing instead of one-sided."
     },
     "turn": {
      "q": "In a philosophy paper, the main claim you argue for is called the... Type one word.",
      "a": [
       "thesis"
      ],
      "hint": "It is also called your main claim.",
      "sol": "Thesis."
     },
     "field": {
      "client": "Client memos and recommendations",
      "ask": "You structure every recommendation as claim, strongest objection, and your reply."
     },
     "explain": "In your own words: write a thesis in one sentence about whether AI tools should be allowed in a class you take.",
     "quiz": [
      {
       "q": "A thesis is...",
       "o": [
        "A title",
        "A quote",
        "A summary of facts",
        "The main claim you argue for"
       ],
       "a": 3,
       "why": "It is the single claim the paper defends."
      },
      {
       "q": "An objection is...",
       "o": [
        "A typo",
        "The best reason against your claim",
        "A definition",
        "Your evidence"
       ],
       "a": 1,
       "why": "You face the strongest challenge honestly."
      },
      {
       "q": "Steelmanning means...",
       "o": [
        "Giving the other side its strongest form",
        "Weakening the other side",
        "Ignoring it",
        "Agreeing"
       ],
       "a": 0,
       "why": "The opposite of a straw man."
      },
      {
       "q": "Before using AI on graded writing you should...",
       "o": [
        "Ask the AI",
        "Assume it is allowed",
        "Check the syllabus",
        "Hide it"
       ],
       "a": 2,
       "why": "Class rules decide what help is permitted."
      },
      {
       "q": "A good paragraph has...",
       "o": [
        "No point",
        "Many points",
        "Only quotes",
        "One clear point"
       ],
       "a": 3,
       "why": "One clear point keeps the paper easy to follow."
      }
     ],
     "cards": [
      [
       "Thesis",
       "The main claim a paper argues for."
      ],
      [
       "Objection",
       "The best reason against your thesis."
      ],
      [
       "Reply",
       "Your answer to the objection."
      ],
      [
       "Steelman",
       "The strongest version of an opposing view."
      ]
     ],
     "img": "media/lesson-phi2010-6-1.jpg",
     "imgAlt": "A hand-corrected typed page with a brass paperweight and a fountain pen",
     "refresh": "phi2010.6_1"
    }
   ]
  },
  {
   "id": "fde",
   "title": "Philosophy for the FDE",
   "lanes": [
    "A",
    "L"
   ],
   "sum": "AI, moral status and accountability, and the client ethics checklist.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "AI, moral status and accountability, and the client ethics checklist."
     ]
    }
   ],
   "terms": [
    [
     "Moral status",
     "Whether a being's interests matter in their own right."
    ],
    [
     "Moral responsibility",
     "Being fairly open to praise or blame."
    ],
    [
     "Responsibility gap",
     "Unclear fault when a self-learning system harms."
    ],
    [
     "Accountability",
     "A named owner who must answer for outcomes."
    ],
    [
     "Claim check",
     "State what the system will do and list assumptions."
    ],
    [
     "Who is affected",
     "Everyone the system touches, including error bearers."
    ],
    [
     "Accountable owner",
     "A named person who answers for results."
    ],
    [
     "Appeal path",
     "A way for people to contest a decision."
    ]
   ],
   "fde": "Moral status, accountability and a three-question checklist turn philosophy into something a client can use before a build.",
   "res": [
    {
     "t": "Stanford Encyclopedia of Philosophy: Ethics of Artificial Intelligence and Robotics",
     "u": "https://plato.stanford.edu/entries/ethics-ai/",
     "s": "Stanford Encyclopedia of Philosophy",
     "tag": "Free"
    },
    {
     "t": "NIST AI Risk Management Framework",
     "u": "https://www.nist.gov/itl/ai-risk-management-framework",
     "s": "NIST",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Moral status means...",
     "o": [
      "A being is legal",
      "A being is rich",
      "A being has a job",
      "A being's interests matter for their own sake"
     ],
     "a": 3,
     "why": "It concerns whether a being's interests count morally."
    },
    {
     "q": "The checklist starts by asking for...",
     "o": [
      "A deadline",
      "A logo",
      "A plain-words claim and its assumptions",
      "The budget"
     ],
     "a": 2,
     "why": "Question 1 is about stating the claim."
    }
   ],
   "teach": "Walk a client through the three-question ethics checklist in 5 sentences.",
   "lessons": [
    {
     "id": "7-1",
     "t": "AI, moral status and accountability",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "AI ethics",
     "lanes": [
      "A",
      "L"
     ],
     "mins": 30,
     "why": "A delivery robot injures a pedestrian. Is the robot to blame, the company that built it, the developer who trained it, or the client who deployed it? You will be in the room when someone asks. Philosophy gives you words for the answer: moral status and moral responsibility.",
     "learn": [
      {
       "h": "Moral status",
       "p": [
        "A being has <b>moral status</b> if its interests matter morally for their own sake. Most people grant it to humans and many animals, often because they can suffer. Whether any AI has it depends on whether it can have experiences. That is unsettled, so state it as an open question."
       ]
      },
      {
       "h": "Moral responsibility",
       "p": [
        "<b>Moral responsibility</b> means being fairly open to praise or blame for an act. Typical conditions are control over the action and knowing what you are doing. Current AI systems do not meet these conditions in the way people do, so responsibility lands on the people and organizations who design, deploy and oversee them."
       ]
      },
      {
       "h": "The responsibility gap",
       "p": [
        "Some worry about a <b>responsibility gap</b>: when a system learns on its own and causes harm, it is hard to say who is at fault. A practical answer is to assign accountability in advance: who monitors, who can stop it, who answers to those harmed."
       ]
      },
      {
       "h": "Related puzzles",
       "p": [
        "The Turing test asks if a machine can pass as human in conversation. The Chinese Room argument claims that producing the right outputs may not be understanding. Read these as thought experiments that raise questions, not as final answers."
       ]
      }
     ],
     "worked": {
      "setup": "The delivery robot injures a pedestrian.",
      "steps": [
       {
        "do": "Does the robot have moral status or responsibility?",
        "why": "No evidence it can be blamed as a person is."
       },
       {
        "do": "Who made choices?",
        "why": "Designers, trainers, deployers, operators."
       },
       {
        "do": "Set accountability early.",
        "why": "A named owner, logs, a stop procedure, a way for victims to be heard."
       }
      ],
      "result": "Name accountable people before launch, not after an accident."
     },
     "turn": {
      "q": "Responsibility for an AI system's harm falls mainly on whom? Type one word: people or machines.",
      "a": [
       "people"
      ],
      "hint": "Think about who can be fairly blamed.",
      "sol": "People, meaning the humans and organizations who build, deploy and oversee it."
     },
     "field": {
      "client": "Contracts and oversight",
      "ask": "You write down who owns monitoring, who can shut the system off, and who handles complaints."
     },
     "explain": "In your own words: why does it matter who is accountable before something goes wrong?",
     "quiz": [
      {
       "q": "Moral status means...",
       "o": [
        "A being is legal",
        "A being is rich",
        "A being has a job",
        "A being's interests matter for their own sake"
       ],
       "a": 3,
       "why": "It concerns whether a being's interests count morally."
      },
      {
       "q": "Moral responsibility usually requires...",
       "o": [
        "Control and knowledge of the act",
        "Fame",
        "Luck",
        "Wealth"
       ],
       "a": 0,
       "why": "Control and awareness are standard conditions."
      },
      {
       "q": "The responsibility gap is the worry that...",
       "o": [
        "No one is clearly at fault when a learning system harms",
        "Laws are simple",
        "People are too responsible",
        "AI never fails"
       ],
       "a": 0,
       "why": "Harm may have no clear owner without planning."
      },
      {
       "q": "The Chinese Room argument claims...",
       "o": [
        "Translators are rare",
        "Math is false",
        "Machines are conscious",
        "Correct outputs may not equal understanding"
       ],
       "a": 3,
       "why": "It questions whether symbol handling is understanding."
      },
      {
       "q": "A practical safeguard is to...",
       "o": [
        "Assign accountability in advance",
        "Hide logs",
        "Blame the user",
        "Wait and see"
       ],
       "a": 0,
       "why": "Clear owners and logs fill the gap early."
      }
     ],
     "cards": [
      [
       "Moral status",
       "Whether a being's interests matter in their own right."
      ],
      [
       "Moral responsibility",
       "Being fairly open to praise or blame."
      ],
      [
       "Responsibility gap",
       "Unclear fault when a self-learning system harms."
      ],
      [
       "Accountability",
       "A named owner who must answer for outcomes."
      ]
     ],
     "best": {
      "t": "Stanford Encyclopedia of Philosophy: Ethics of Artificial Intelligence and Robotics",
      "u": "https://plato.stanford.edu/entries/ethics-ai/",
      "by": "Stanford Encyclopedia of Philosophy",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "img": "media/lesson-phi2010-7-1.jpg",
     "imgAlt": "A small brass automaton at a crossing beside empty wooden signposts",
     "refresh": "phi2010.7_1"
    },
    {
     "id": "7-2",
     "t": "Feed the client ethics checklist",
     "tags": [
      "FDE"
     ],
     "skill": "Ethics practice",
     "lanes": [
      "L",
      "A"
     ],
     "mins": 25,
     "why": "Before you write any code for a client, you will have a short conversation that takes five minutes and may save the project. Three questions, taken from this course, turn philosophy into a repeatable habit that the client can see on paper.",
     "learn": [
      {
       "h": "Three questions to ask before any build",
       "p": [
        "<b>1. What is the claim?</b> State what the system will do in plain words. List premises and hidden assumptions. Is it deductive, inductive, or a guess? (Unit 1.)",
        "<b>2. Who is affected, and how would we know it works?</b> List everyone touched, including the people who bear the errors. Say how you will measure the results, and verify, not just trust. (Units 2 and 4.)",
        "<b>3. Who is accountable, and how can people appeal?</b> Name an owner, a way to stop the system, and a way for affected people to contest a decision. (Units 4, 5 and 7.)"
       ]
      },
      {
       "h": "How to use it",
       "p": [
        "Write the answers on one page. If you cannot answer a question, that is your first finding. Share the page with the client and keep it with the project.",
        "This checklist is shared with your work in PHI 2680 (AI and Ethics) so both classes build one tool."
       ]
      },
      {
       "h": "What it is not",
       "p": [
        "It is not a legal opinion or a compliance certificate. It is a way to see problems early. For legal or regulatory issues, tell the client to consult a qualified professional."
       ]
      }
     ],
     "worked": {
      "setup": "Client wants an AI tool that sorts support tickets.",
      "steps": [
       {
        "do": "Q1 Claim.",
        "why": "\"It routes tickets to the right team at least 90% of the time.\" Hidden assumption: the test tickets look like real ones."
       },
       {
        "do": "Q2 Affected.",
        "why": "Customers (delays if misrouted), agents, the support manager. Measure: sample 100 routed tickets weekly."
       },
       {
        "do": "Q3 Accountable.",
        "why": "Support manager owns it. Agents can reroute. Customers can ask for a human."
       }
      ],
      "result": "A one-page record makes risks visible to everyone."
     },
     "turn": {
      "q": "What is Question 1 of the checklist about? Type one word: claim, harm, or owner.",
      "a": [
       "claim"
      ],
      "hint": "It is the first thing you state before any build.",
      "sol": "Claim. State what the system will do in plain words and list its assumptions."
     },
     "field": {
      "client": "Kickoff meetings",
      "ask": "You run the three questions and hand the client a one-page answer sheet."
     },
     "explain": "In your own words: which of the three questions is hardest for a typical client, and why?",
     "quiz": [
      {
       "q": "The checklist starts by asking for...",
       "o": [
        "A deadline",
        "A logo",
        "A plain-words claim and its assumptions",
        "The budget"
       ],
       "a": 2,
       "why": "Question 1 is about stating the claim."
      },
      {
       "q": "Question 2 asks you to list...",
       "o": [
        "Everyone affected and how success is measured",
        "Tools used",
        "Competitors",
        "Passwords"
       ],
       "a": 0,
       "why": "It covers affected people and verification."
      },
      {
       "q": "Question 3 is about...",
       "o": [
        "Colors",
        "Speed",
        "A named owner and a way to appeal",
        "Pricing"
       ],
       "a": 2,
       "why": "Accountability and appeal."
      },
      {
       "q": "If you cannot answer a question, you should...",
       "o": [
        "Treat that as a finding",
        "Skip it",
        "Cancel the client",
        "Guess"
       ],
       "a": 0,
       "why": "Gaps show where risk hides."
      },
      {
       "q": "The checklist is...",
       "o": [
        "Always complete",
        "A way to spot problems early",
        "A legal certificate",
        "Optional paperwork"
       ],
       "a": 1,
       "why": "It is a practical aid, not legal advice."
      }
     ],
     "cards": [
      [
       "Claim check",
       "State what the system will do and list assumptions."
      ],
      [
       "Who is affected",
       "Everyone the system touches, including error bearers."
      ],
      [
       "Accountable owner",
       "A named person who answers for results."
      ],
      [
       "Appeal path",
       "A way for people to contest a decision."
      ]
     ],
     "best": {
      "t": "NIST AI Risk Management Framework",
      "u": "https://www.nist.gov/itl/ai-risk-management-framework",
      "by": "NIST",
      "tag": "Free",
      "s": "Exact page for this topic."
     },
     "img": "media/lesson-phi2010-7-2.jpg",
     "imgAlt": "A single-page checklist on a clipboard with three brass-ringed circles drawn on it",
     "refresh": "phi2010.7_2"
    }
   ]
  },
  {
   "id": "capstone",
   "title": "Capstone (FDE)",
   "lanes": [
    "L",
    "A"
   ],
   "sum": "Capstone: audit one real AI claim and fill in a reusable three-question ethics checklist.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Capstone: audit one real AI claim and fill in a reusable three-question ethics checklist."
     ]
    }
   ],
   "terms": [
    [
     "Claim check",
     "A one-page audit of one real AI claim."
    ],
    [
     "Standard form",
     "Premises listed first, then the conclusion."
    ],
    [
     "Honest rewrite",
     "A specific, supported, testable version of the claim."
    ],
    [
     "Ethics checklist",
     "Three questions to ask before any build."
    ]
   ],
   "fde": "A one-page claim check plus a checklist is portfolio proof you can challenge AI hype with reasoning.",
   "res": [],
   "quiz": [
    {
     "q": "The audit starts by...",
     "o": [
      "Writing the claim in standard form",
      "Buying the product",
      "Ignoring hidden premises",
      "Posting online"
     ],
     "a": 0,
     "why": "Standard form shows the parts."
    }
   ],
   "teach": "Present your claim check to a client in 5 sentences, including the honest rewrite.",
   "lessons": [
    {
     "id": "8-1",
     "t": "Capstone: the argument audit and client ethics checklist",
     "tags": [
      "FDE"
     ],
     "skill": "Capstone",
     "lanes": [
      "L",
      "A"
     ],
     "mins": 45,
     "why": "A prospect forwards you a vendor's AI product page and asks, \"Is this worth buying?\" You have one afternoon. You will take one claim from that page, audit it like a philosopher, and hand back a one-page checklist the prospect can act on. This is the deliverable you can show in an interview.",
     "learn": [
      {
       "h": "What you build",
       "p": [
        "A one-page <b>claim check</b> for a real AI claim: a vendor sentence or a news headline. It has the claim in standard form, its type, a validity and strength check, any fallacies, an honest rewrite, and the three-question ethics checklist."
       ]
      },
      {
       "h": "Steps",
       "p": [
        "1. Pick a real claim and save the link and date. 2. Write premises and the conclusion, including hidden premises. 3. Label deductive or inductive; judge validity, soundness or strength. 4. Name any fallacies and what evidence is missing. 5. Rewrite it as a claim the evidence supports. 6. Fill in the three checklist questions. 7. Add one steelman: the strongest case for the vendor's claim, and your reply."
       ]
      },
      {
       "h": "Rules for a good result",
       "p": [
        "Use only real, public claims and link your sources. Do not paste private client data. Attribute opinions. Keep to one page. If this is for a class, follow the course's AI policy."
       ]
      }
     ],
     "worked": {
      "setup": "Claim: \"Our AI cuts support costs by 40%.\"",
      "steps": [
       {
        "do": "Standard form.",
        "why": "P1 Customers using the product saw 40% lower costs. P2 (hidden) Your company is like those customers. C It will cut your costs by 40%."
       },
       {
        "do": "Type and strength.",
        "why": "Inductive. Strength depends on sample size and similarity. Evidence missing."
       },
       {
        "do": "Rewrite.",
        "why": "\"In a vendor-reported study of N customers, costs fell by about 40% on average. We will test it on 200 of our tickets before deciding.\""
       }
      ],
      "result": "The rewrite turns a promise into a test."
     },
     "turn": {
      "q": "A hidden assumption in an argument is called an unstated ___. Type one word.",
      "a": [
       "premise"
      ],
      "hint": "It is one of the parts of an argument.",
      "sol": "Premise."
     },
     "field": {
      "client": "Pre-sales and discovery",
      "ask": "You give prospects a one-page claim check, so they can decide with eyes open and trust you as a clear thinker."
     },
     "explain": "In your own words: summarize your audit in three sentences for a non-technical manager.",
     "quiz": [
      {
       "q": "The audit starts by...",
       "o": [
        "Writing the claim in standard form",
        "Buying the product",
        "Ignoring hidden premises",
        "Posting online"
       ],
       "a": 0,
       "why": "Standard form shows the parts."
      },
      {
       "q": "An inductive claim's strength depends on...",
       "o": [
        "The vendor's logo",
        "Its length",
        "Its confidence",
        "Sample and similarity to your case"
       ],
       "a": 3,
       "why": "Enough similar cases make it strong."
      },
      {
       "q": "A steelman in the audit is...",
       "o": [
        "A weak version",
        "A joke",
        "A fallacy",
        "The strongest case for the claim"
       ],
       "a": 3,
       "why": "You give the vendor a fair hearing."
      },
      {
       "q": "The checklist's three questions cover...",
       "o": [
        "Legal, tax, HR",
        "Claim, affected people, accountability",
        "Price, speed, color",
        "Cost, length, name"
       ],
       "a": 1,
       "why": "They are the claim, who is affected, and who is accountable."
      },
      {
       "q": "A good rewrite of a hype claim is...",
       "o": [
        "Vaguer",
        "Louder",
        "Longer",
        "Specific, supported and testable"
       ],
       "a": 3,
       "why": "It names the evidence and how you will test it."
      }
     ],
     "cards": [
      [
       "Claim check",
       "A one-page audit of an AI claim."
      ],
      [
       "Steelman",
       "Strongest version of the other side."
      ],
      [
       "Hidden premise",
       "An unspoken assumption."
      ],
      [
       "Three-question checklist",
       "Claim, affected, accountable."
      ]
     ],
     "img": "media/lesson-phi2010-8-1.jpg",
     "imgAlt": "A finished one-page report with a brass seal beside a pen on dark wood",
     "refresh": "phi2010.8_1"
    }
   ]
  }
 ],
 "mission": {
  "title": "Argument Audit and client ethics checklist",
  "why": "Turn philosophy into a client skill: audit one real, public AI claim like a philosopher, then fill in a reusable three-question ethics checklist.",
  "steps": [
   "Pick one real, public AI claim (vendor sentence or headline). Save the exact words, link and date.",
   "Write it in standard form: premises, hidden premises, conclusion.",
   "Label it deductive or inductive. Test validity and soundness, or strength.",
   "Name any fallacies and the evidence that is missing.",
   "Rewrite it as a specific, supported, testable claim.",
   "Write a steelman: the strongest case for the claim, and your reply.",
   "Fill in the checklist: (1) What is the claim? (2) Who is affected, and how would we know it works? (3) Who is accountable, and how can people appeal?"
  ],
  "deliver": "A one-page claim check a non-technical reader can follow, with every premise marked checked, unchecked or hidden, and a filled-in checklist.",
  "stretch": "Turn the checklist into a reusable template in your AI services kit and share it with your PHI 2680 checklist."
 },
 "learner": "Juelz",
 "crumb": "Philosophy"
};
