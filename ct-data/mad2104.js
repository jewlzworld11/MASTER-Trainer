/* MAD 2104 · Discrete Mathematics · Spring 2028 · built to LESSON_STANDARD.md (12/13/2026).
   34 lessons in 8 units: the 30 from master-trainer-drafts/MAD2104 (graphs and capstone renumbered 7-x, 8-x) plus a 4-lesson "Vectors & Matrices" unit (mad2104-build/matrix-lessons.js) that folds in vectors/matrices from the MDC sheet. Dropped from the old outline: searching/sorting algorithms, hashing, shortest paths (Dijkstra), knowledge graphs.
   Go deeper and Stuck? Refresh it links live in TOPIC_LINKS.json (keys mad2104.*). When the syllabus arrives: set syllabus.loaded = true, fill syllabus.info, add SCHOOL tags. */
window.CT = {
 "id": "mad2104",
 "name": "Discrete Mathematics",
 "code": "MAD 2104",
 "term": "Spring 2028",
 "color": "#6FC3FF",
 "bg": "math",
 "title": [
  "Discrete",
  "Math"
 ],
 "lede": "The logic and structure under all of computing and AI. <b>34 lessons in 8 units</b>: logic, sets, proofs, counting, number theory, vectors and matrices, graphs, and a capstone that models an agent workflow. Plain English first, type-in answers, quizzes that explain themselves.",
 "why": [
  {
   "b": "For class",
   "s": "Sets, logic, Boolean algebra, number theory, vectors and matrices, combinatorics, probability, relations, functions, graphs."
  },
  {
   "b": "For the FDE job",
   "s": "Software + AI engineering: cleaner logic, smarter algorithms, real ML math."
  },
  {
   "b": "How it counts",
   "s": "Quizzes and Your turn progress save on this device. A missed question comes back in a later lesson."
  }
 ],
 "fde": {
  "big": "Every if/else, SQL join and AI agent flowchart is discrete math. FDEs who think this way write fewer bugs and design systems that hold up.",
  "lanes": {
   "S": "Logic, sets and functions in everyday code.",
   "A": "Matrices, probability and graphs inside ML and agents."
  }
 },
 "syllabus": {
  "loaded": false,
  "source": "https://www.mdc.edu/asa/documents/competencies/pdf/MAD2104%20Discrete%20Mathematics.pdf",
  "info": [
   [
    "Professor",
    "TBA · add from syllabus"
   ],
   [
    "Prerequisite",
    "Not listed on the MDC competency sheet. Ask your advisor."
   ],
   [
    "Calculator",
    "Unknown until the syllabus"
   ]
  ]
 },
 "path": [
  {
   "t": "MIT OpenCourseWare · 6.1200J Mathematics for Computer Science",
   "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/",
   "s": "Free lectures, notes and readings. Opened and checked 2026-12-12.",
   "tag": "Free course",
   "start": {
    "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture01-2024feb06_mp4/",
    "t": "Start with Lecture 1 ›"
   }
  },
  {
   "t": "MIT 6.1200J · Readings (free textbook sections)",
   "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/pages/readings/",
   "s": "The readings page says the textbook is Lehman, Leighton and Meyer, CC BY-SA licensed.",
   "tag": "Free textbook"
  },
  {
   "t": "MIT 6.1200J · Lecture videos",
   "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/video_galleries/lecture-videos/",
   "s": "24 lectures. Each lesson links to the best match by title.",
   "tag": "Free video"
  },
  {
   "t": "MDC · MAD 2104 competency sheet (official)",
   "u": "https://www.mdc.edu/asa/documents/competencies/pdf/MAD2104%20Discrete%20Mathematics.pdf",
   "s": "The college topic list. Opened during topic mapping 2026-12-12; re-check each term.",
   "tag": "Official"
  },
  {
   "t": "3Blue1Brown · Essence of linear algebra (vectors lesson)",
   "u": "https://www.3blue1brown.com/lessons/vectors/",
   "s": "Free visual series for the vectors and matrices unit. Page opened 2026-12-12.",
   "tag": "Free video"
  }
 ],
 "units": [
  {
   "id": "logic",
   "title": "Logic",
   "lanes": [
    "S"
   ],
   "sum": "How to say exactly what you mean: statements that are true or false, how to combine them, and how to reason from them. This is the base of every if-statement, SQL filter and agent rule.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "How to say exactly what you mean: statements that are true or false, how to combine them, and how to reason from them. This is the base of every if-statement, SQL filter and agent rule."
     ]
    }
   ],
   "terms": [
    [
     "Proposition",
     "A statement that is either true or false."
    ],
    [
     "Truth table",
     "A table listing every true/false combination and the result of a rule."
    ],
    [
     "Logically equivalent",
     "Two statements that give the same result in every case."
    ],
    [
     "De Morgan's laws",
     "Rules for pushing NOT through AND and OR."
    ],
    [
     "Predicate",
     "A statement with a variable that becomes true or false when you fill it in."
    ],
    [
     "Quantifier",
     "A for-all or there-exists that says how many items the statement covers."
    ],
    [
     "Premise",
     "A statement you assume to be true in an argument."
    ],
    [
     "Modus ponens",
     "From p → q and p, conclude q."
    ],
    [
     "Boolean algebra",
     "Logic using 1 and 0 with AND, OR and NOT."
    ],
    [
     "Absorption law",
     "x OR (x AND y) equals x."
    ]
   ],
   "fde": "Writing a rule as a truth table is how you prove to a client that every combination of conditions has a defined result.",
   "res": [
    {
     "t": "MIT 6.1200J · Lecture 1: Predicates, Sets, and Proofs",
     "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture01-2024feb06_mp4/",
     "s": "MIT OpenCourseWare 6.1200J",
     "tag": "Free"
    },
    {
     "t": "MIT 6.1200J · Readings (matching textbook sections)",
     "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/pages/readings/",
     "s": "MIT OpenCourseWare 6.1200J",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "a": 0,
     "q": "How many rows does a truth table for 4 propositions have?",
     "o": [
      "16",
      "8",
      "12",
      "4"
     ],
     "why": "2 × 2 × 2 × 2 = 16."
    },
    {
     "a": 1,
     "q": "NOT (p AND q) equals",
     "o": [
      "NOT p AND q",
      "(NOT p) OR (NOT q)",
      "(NOT p) AND (NOT q)",
      "p OR q"
     ],
     "why": "De Morgan: inside the NOT, AND becomes OR and each part is negated."
    },
    {
     "a": 2,
     "q": "To disprove \"for all x, P(x)\" you need",
     "o": [
      "a proof by example",
      "every x checked",
      "one counterexample",
      "many examples"
     ],
     "why": "One failing x is enough."
    },
    {
     "a": 3,
     "q": "p → q and p. What follows?",
     "o": [
      "NOT q",
      "p → NOT q",
      "nothing",
      "q"
     ],
     "why": "Modus ponens."
    },
    {
     "a": 0,
     "q": "x OR 1 equals",
     "o": [
      "1",
      "x",
      "0",
      "NOT x"
     ],
     "why": "Domination: something OR true is always true."
    }
   ],
   "teach": "In your own words: why is \"if p then q\" counted as true when p is false?",
   "lessons": [
    {
     "id": "1-1",
     "t": "Propositions and truth tables",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Logic",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "A client's routing rule says: send the ticket to a human if it is urgent AND the customer is paying. Your agent sends too many tickets to humans. Before touching code, you write the rule as a truth table and see which cases fire it.",
     "learn": [
      {
       "h": "A proposition is a true-or-false statement",
       "p": [
        "A <b>proposition</b> is a sentence that is either true or false, never both. \"The invoice is paid\" is one. \"Pay the invoice\" is not, because it is an order."
       ]
      },
      {
       "h": "Connectives glue them together",
       "p": [
        "<b>AND</b> is true only when both parts are true. <b>OR</b> is true when at least one part is true. <b>NOT</b> flips true and false. <b>If p then q</b> (written p → q) is false in exactly one case: p is true and q is false."
       ],
       "ex": "p = urgent, q = paying. p AND q is true only in the one row where both are true."
      },
      {
       "h": "A truth table lists every case",
       "p": [
        "With n propositions there are 2^n rows, one for each way of assigning true or false. A truth table checks a rule against all of them, so no case is forgotten."
       ]
      }
     ],
     "worked": {
      "setup": "Fill in p AND q for p = true, q = false.",
      "steps": [
       {
        "do": "Look at p.",
        "why": "p is true."
       },
       {
        "do": "Look at q.",
        "why": "q is false."
       },
       {
        "do": "AND needs both true.",
        "why": "One part is false, so the whole thing is false."
       }
      ],
      "result": "Answer: false."
     },
     "turn": {
      "q": "A rule uses 3 propositions. How many rows does its full truth table have? Type the number.",
      "a": [
       "8"
      ],
      "hint": "Each proposition doubles the rows: 2 × 2 × 2.",
      "sol": "2³ = 8."
     },
     "field": {
      "client": "Routing rules for a support agent",
      "ask": "Writing a rule as a truth table is how you prove to a client that every combination of conditions has a defined result."
     },
     "explain": "In your own words: why is \"if p then q\" counted as true when p is false?",
     "quiz": [
      {
       "a": 0,
       "q": "How many rows does a truth table for 4 propositions have?",
       "o": [
        "16",
        "8",
        "12",
        "4"
       ],
       "why": "2 × 2 × 2 × 2 = 16."
      },
      {
       "a": 1,
       "q": "When is p OR q false?",
       "o": [
        "When both are true",
        "Only when both are false",
        "When p is false",
        "When either is false"
       ],
       "why": "OR needs just one true part, so it fails only when both fail."
      },
      {
       "a": 2,
       "q": "Which of these is a proposition?",
       "o": [
        "Is the server online?",
        "Please check.",
        "The server is online.",
        "Restart the server."
       ],
       "why": "Only the first can be true or false."
      },
      {
       "a": 3,
       "q": "When is p → q false?",
       "o": [
        "p false and q true",
        "Both false",
        "Both true",
        "p true and q false"
       ],
       "why": "A promise is broken only if the condition happened and the result did not."
      },
      {
       "a": 0,
       "q": "p is false, q is true. What is p AND q?",
       "o": [
        "false",
        "true",
        "unknown",
        "both"
       ],
       "why": "AND needs both parts true, and p is false."
      }
     ],
     "cards": [
      [
       "Proposition",
       "A statement that is either true or false."
      ],
      [
       "Truth table",
       "A table listing every true/false combination and the result of a rule."
      ]
     ],
     "best": {
      "t": "MIT 6.1200J · Lecture 1: Predicates, Sets, and Proofs",
      "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture01-2024feb06_mp4/",
      "by": "MIT OpenCourseWare 6.1200J",
      "tag": "Free",
      "s": "Exact lecture matched by title. Not watched in full.",
      "yt": {
       "id": "q2eyZZK-OIk",
       "t": "Intro to Logical Statements",
       "by": "Dr. Trefor Bazett"
      }
     },
     "refresh": "mad2104.1_1",
     "img": "media/lesson-mad2104-1-1.jpg",
     "imgAlt": "a brass three-way switch panel with two toggles up and one down on a walnut board"
    },
    {
     "id": "1-2",
     "t": "Logical equivalences and De Morgan",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Logic",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "Your agent has a guard: stop unless (the user is verified AND the file is small). A teammate rewrites it as stop if (not verified OR not small). Did they change the behavior? Equivalences let you prove they did not.",
     "learn": [
      {
       "h": "Two rules are equivalent when their tables match",
       "p": [
        "Two statements are <b>logically equivalent</b> if they are true and false in exactly the same cases. You can swap one for the other without changing what a program does."
       ]
      },
      {
       "h": "De Morgan's laws",
       "p": [
        "NOT (p AND q) is the same as (NOT p) OR (NOT q). NOT (p OR q) is the same as (NOT p) AND (NOT q). Pushing a NOT inward flips AND to OR and OR to AND."
       ],
       "ex": "Not (verified AND small) = not verified OR not small."
      },
      {
       "h": "Contrapositive",
       "p": [
        "p → q is equivalent to (NOT q) → (NOT p). Saying \"if paid then shipped\" is the same as \"if not shipped then not paid\". You will use this for proofs."
       ]
      }
     ],
     "worked": {
      "setup": "Rewrite NOT (a OR b) with De Morgan.",
      "steps": [
       {
        "do": "Push the NOT inside.",
        "why": "Each part gets a NOT."
       },
       {
        "do": "Flip OR to AND.",
        "why": "That is the law."
       }
      ],
      "result": "Answer: (NOT a) AND (NOT b)."
     },
     "turn": {
      "q": "NOT (p OR q) equals (NOT p) ___ (NOT q). Type the missing word.",
      "a": [
       "and"
      ],
      "hint": "De Morgan flips the connective.",
      "sol": "OR flips to AND."
     },
     "field": {
      "client": "Simplifying an agent's guard rules",
      "ask": "Equivalences let you tidy messy conditions in a client's code and prove the cleanup did not change behavior."
     },
     "explain": "In your own words: why does flipping AND to OR make sense when you negate a rule?",
     "quiz": [
      {
       "a": 1,
       "q": "NOT (p AND q) equals",
       "o": [
        "NOT p AND q",
        "(NOT p) OR (NOT q)",
        "(NOT p) AND (NOT q)",
        "p OR q"
       ],
       "why": "De Morgan: inside the NOT, AND becomes OR and each part is negated."
      },
      {
       "a": 2,
       "q": "The contrapositive of p → q is",
       "o": [
        "NOT p → NOT q",
        "p → NOT q",
        "NOT q → NOT p",
        "q → p"
       ],
       "why": "Flip and negate both. It is equivalent to the original."
      },
      {
       "a": 3,
       "q": "The converse q → p is equivalent to p → q.",
       "o": [
        "True",
        "Only if p is true",
        "Only for numbers",
        "False"
       ],
       "why": "Converse and original can differ: all dogs are animals, but not all animals are dogs."
      },
      {
       "a": 0,
       "q": "Two statements are logically equivalent when",
       "o": [
        "their truth tables match in every row",
        "they use the same letters",
        "both are true once",
        "one implies the other sometimes"
       ],
       "why": "Same result in every case."
      },
      {
       "a": 1,
       "q": "NOT (NOT p) equals",
       "o": [
        "false",
        "p",
        "NOT p",
        "true"
       ],
       "why": "A double negative cancels."
      }
     ],
     "cards": [
      [
       "Logically equivalent",
       "Two statements that give the same result in every case."
      ],
      [
       "De Morgan's laws",
       "Rules for pushing NOT through AND and OR."
      ]
     ],
     "best": {
      "t": "MIT 6.1200J · Lecture 1: Predicates, Sets, and Proofs",
      "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture01-2024feb06_mp4/",
      "by": "MIT OpenCourseWare 6.1200J",
      "tag": "Free",
      "s": "Exact lecture matched by title. Not watched in full."
     },
     "refresh": "mad2104.1_2",
     "img": "media/lesson-mad2104-1-2.jpg",
     "imgAlt": "two matching brass keys on a leather mat, one reflected in a small mirror"
    },
    {
     "id": "1-3",
     "t": "Predicates and quantifiers",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Logic",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "A client says \"every customer in the file has an email.\" You need to test that claim, and also know what the opposite looks like. Quantifiers are the words \"for all\" and \"there exists\", and they decide what a test must prove.",
     "learn": [
      {
       "h": "A predicate is a statement with a blank",
       "p": [
        "A <b>predicate</b> like P(x) = \"x has an email\" becomes true or false once you pick x. It is a proposition with a slot."
       ]
      },
      {
       "h": "For all and there exists",
       "p": [
        "<b>∀x P(x)</b> says it holds for every x. <b>∃x P(x)</b> says at least one x works. To disprove a \"for all\", find one counterexample. To prove a \"there exists\", show one example."
       ]
      },
      {
       "h": "Negating them",
       "p": [
        "NOT (∀x P(x)) is ∃x NOT P(x). NOT (∃x P(x)) is ∀x NOT P(x). \"Not every customer has an email\" means \"some customer has no email\"."
       ],
       "ex": "This is exactly a data check: look for a row that breaks the rule."
      }
     ],
     "worked": {
      "setup": "Negate: for all x, x is even.",
      "steps": [
       {
        "do": "Change the quantifier.",
        "why": "For all becomes there exists."
       },
       {
        "do": "Negate the predicate.",
        "why": "Even becomes not even."
       }
      ],
      "result": "Answer: there exists an x that is not even (an odd x)."
     },
     "turn": {
      "q": "The negation of \"for all x, P(x)\" starts with \"there ___ an x\". Type the missing word.",
      "a": [
       "exists"
      ],
      "hint": "One word, the other quantifier.",
      "sol": "It becomes \"there exists an x where P(x) is false\"."
     },
     "field": {
      "client": "Data validation and test design",
      "ask": "Every data check is a quantifier: a for-all is checked by hunting for one counterexample."
     },
     "explain": "In your own words: why does one counterexample break a \"for all\" but one example not prove it?",
     "quiz": [
      {
       "a": 2,
       "q": "To disprove \"for all x, P(x)\" you need",
       "o": [
        "a proof by example",
        "every x checked",
        "one counterexample",
        "many examples"
       ],
       "why": "One failing x is enough."
      },
      {
       "a": 3,
       "q": "To prove \"there exists x, P(x)\" it is enough to",
       "o": [
        "check every x",
        "find a counterexample",
        "show a pattern",
        "show one x that works"
       ],
       "why": "One witness proves an existence claim."
      },
      {
       "a": 0,
       "q": "NOT (there exists x, P(x)) equals",
       "o": [
        "for all x, NOT P(x)",
        "there exists x, NOT P(x)",
        "for all x, P(x)",
        "not for all x"
       ],
       "why": "If no x works, then every x fails."
      },
      {
       "a": 1,
       "q": "Which is a predicate?",
       "o": [
        "Send the email",
        "x has an email",
        "The sky is blue",
        "2 + 2 = 4"
       ],
       "why": "It depends on x until x is chosen."
      },
      {
       "a": 2,
       "q": "\"Some user is an admin\" uses which quantifier?",
       "o": [
        "neither",
        "both",
        "there exists",
        "for all"
       ],
       "why": "At least one is enough."
      }
     ],
     "cards": [
      [
       "Predicate",
       "A statement with a variable that becomes true or false when you fill it in."
      ],
      [
       "Quantifier",
       "A for-all or there-exists that says how many items the statement covers."
      ]
     ],
     "best": {
      "t": "MIT 6.1200J · Lecture 1: Predicates, Sets, and Proofs",
      "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture01-2024feb06_mp4/",
      "by": "MIT OpenCourseWare 6.1200J",
      "tag": "Free",
      "s": "Exact lecture matched by title. Not watched in full.",
      "yt": {
       "id": "GJpezCUMOxA",
       "t": "Universal and Existential Quantifiers",
       "by": "Dr. Trefor Bazett"
      }
     },
     "refresh": "mad2104.1_3",
     "img": "media/lesson-mad2104-1-3.jpg",
     "imgAlt": "a brass magnifying glass over a long row of identical brass tags on a rail, one tag tarnished"
    },
    {
     "id": "1-4",
     "t": "Rules of inference",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Logic",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "An agent explanation reads: \"The invoice is overdue, and overdue invoices get a reminder, so we send a reminder.\" That is a valid argument. Inference rules are how you check whether an argument holds, in a client report or in an agent's reasoning.",
     "learn": [
      {
       "h": "An argument is a list of premises and a conclusion",
       "p": [
        "An argument is <b>valid</b> if the conclusion must be true whenever all the premises are true. Valid is about form, not about whether the premises are really true."
       ]
      },
      {
       "h": "Common rules",
       "p": [
        "<b>Modus ponens</b>: from p → q and p, conclude q. <b>Modus tollens</b>: from p → q and NOT q, conclude NOT p. <b>Hypothetical syllogism</b>: from p → q and q → r, conclude p → r."
       ],
       "ex": "Overdue → reminder; overdue; so reminder."
      },
      {
       "h": "Spot the fakes",
       "p": [
        "Affirming the conclusion (p → q, q, so p) is not valid: the invoice may have been reminded for another reason."
       ]
      }
     ],
     "worked": {
      "setup": "Premises: if the test fails, we block the deploy. The deploy is not blocked. Conclusion?",
      "steps": [
       {
        "do": "Write p → q.",
        "why": "p = test fails, q = block."
       },
       {
        "do": "Notice NOT q.",
        "why": "The deploy is not blocked."
       },
       {
        "do": "Apply modus tollens.",
        "why": "NOT q gives NOT p."
       }
      ],
      "result": "Answer: the test did not fail."
     },
     "turn": {
      "q": "Name the rule: from p → q and p, conclude q. Type two words, no space needed.",
      "a": [
       "modusponens"
      ],
      "hint": "It is a Latin name that starts with modus.",
      "sol": "Modus ponens."
     },
     "field": {
      "client": "Explaining agent decisions",
      "ask": "A client who asks why the agent did something wants a valid chain from rules to action."
     },
     "explain": "In your own words: give one everyday argument that sounds fine but is not valid.",
     "quiz": [
      {
       "a": 3,
       "q": "p → q and p. What follows?",
       "o": [
        "NOT q",
        "p → NOT q",
        "nothing",
        "q"
       ],
       "why": "Modus ponens."
      },
      {
       "a": 0,
       "q": "p → q and NOT q. What follows?",
       "o": [
        "NOT p",
        "p",
        "q",
        "nothing"
       ],
       "why": "Modus tollens: if the result is missing, the cause did not happen."
      },
      {
       "a": 1,
       "q": "p → q, q. Is p guaranteed?",
       "o": [
        "Yes by modus ponens",
        "No",
        "Yes",
        "Only if q is false"
       ],
       "why": "Affirming the conclusion is a classic error."
      },
      {
       "a": 2,
       "q": "p → q and q → r. What follows?",
       "o": [
        "q → p",
        "r",
        "p → r",
        "r → p"
       ],
       "why": "Chain the two conditions."
      },
      {
       "a": 3,
       "q": "A valid argument means",
       "o": [
        "all premises are true",
        "the conclusion is true",
        "the argument is short",
        "true premises force a true conclusion"
       ],
       "why": "Validity is about the link between premises and conclusion."
      }
     ],
     "cards": [
      [
       "Premise",
       "A statement you assume to be true in an argument."
      ],
      [
       "Modus ponens",
       "From p → q and p, conclude q."
      ]
     ],
     "best": {
      "t": "MIT 6.1200J · Lecture 1: Predicates, Sets, and Proofs",
      "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture01-2024feb06_mp4/",
      "by": "MIT OpenCourseWare 6.1200J",
      "tag": "Free",
      "s": "Exact lecture matched by title. Not watched in full.",
      "yt": {
       "id": "NTSZMdGlo4g",
       "t": "Logical Arguments - Modus Ponens & Modus Tollens",
       "by": "Dr. Trefor Bazett"
      }
     },
     "refresh": "mad2104.1_4",
     "img": "media/lesson-mad2104-1-4.jpg",
     "imgAlt": "three brass dominoes standing in a line, the first tipping toward the second"
    },
    {
     "id": "1-5",
     "t": "Boolean algebra and circuits",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Logic",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "A client's rule engine has fifty yes/no switches. You need to simplify one long condition so it runs faster and reads clearly. Boolean algebra is the same logic with 1 and 0, and it is how hardware and code are built.",
     "learn": [
      {
       "h": "True is 1, false is 0",
       "p": [
        "In <b>Boolean algebra</b> AND is multiplication, OR is a capped addition, and NOT flips 0 and 1. So (1 AND 0) = 0, and (1 OR 0) = 1."
       ]
      },
      {
       "h": "Useful laws",
       "p": [
        "<b>Identity</b>: x AND 1 = x, x OR 0 = x. <b>Domination</b>: x AND 0 = 0, x OR 1 = 1. <b>Absorption</b>: x OR (x AND y) = x. <b>Distribution</b>: x AND (y OR z) = (x AND y) OR (x AND z)."
       ],
       "ex": "x OR (x AND y) = x, because if x is false the AND part is false too."
      },
      {
       "h": "Gates and code",
       "p": [
        "A circuit gate is just a connective: AND gate, OR gate, NOT gate. In code, <code>and</code>, <code>or</code> and <code>not</code> do the same job, and you can simplify them with these laws."
       ]
      }
     ],
     "worked": {
      "setup": "Simplify x AND (x OR y).",
      "steps": [
       {
        "do": "Use absorption.",
        "why": "x AND (x OR y) = x."
       },
       {
        "do": "Check x = 0.",
        "why": "The whole thing is 0."
       },
       {
        "do": "Check x = 1.",
        "why": "The whole thing is 1, which equals x."
       }
      ],
      "result": "Answer: x."
     },
     "turn": {
      "q": "Compute NOT (1 OR 0) AND 1. Type 0 or 1.",
      "a": [
       "0"
      ],
      "hint": "Evaluate the OR first, then the NOT.",
      "sol": "1 OR 0 = 1, NOT 1 = 0, 0 AND 1 = 0."
     },
     "field": {
      "client": "Simplifying business rules in code",
      "ask": "Fewer conditions mean fewer bugs. Proving an old rule equals a simpler one lets you refactor safely."
     },
     "explain": "In your own words: when would you rewrite a long condition using Boolean laws?",
     "quiz": [
      {
       "a": 0,
       "q": "x OR 1 equals",
       "o": [
        "1",
        "x",
        "0",
        "NOT x"
       ],
       "why": "Domination: something OR true is always true."
      },
      {
       "a": 1,
       "q": "x AND 0 equals",
       "o": [
        "NOT x",
        "0",
        "x",
        "1"
       ],
       "why": "Something AND false is always false."
      },
      {
       "a": 2,
       "q": "x OR (x AND y) equals",
       "o": [
        "x AND y",
        "1",
        "x",
        "y"
       ],
       "why": "Absorption."
      },
      {
       "a": 3,
       "q": "In Python, which operator matches an AND gate?",
       "o": [
        "or",
        "not",
        "in",
        "and"
       ],
       "why": "Python spells it out."
      },
      {
       "a": 0,
       "q": "NOT (x AND y) equals",
       "o": [
        "NOT x OR NOT y",
        "NOT x AND NOT y",
        "x OR y",
        "x AND y"
       ],
       "why": "De Morgan again."
      }
     ],
     "cards": [
      [
       "Boolean algebra",
       "Logic using 1 and 0 with AND, OR and NOT."
      ],
      [
       "Absorption law",
       "x OR (x AND y) equals x."
      ]
     ],
     "best": {
      "t": "MIT 6.1200J · Readings (matching textbook sections)",
      "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/pages/readings/",
      "by": "MIT OpenCourseWare 6.1200J",
      "tag": "Free",
      "s": "Official page for this topic (covers it partway).",
      "yt": {
       "id": "gI-qXk7XojA",
       "t": "Boolean Logic and Logic Gates: Crash Course Computer Science",
       "by": "CrashCourse"
      }
     },
     "refresh": "mad2104.1_5",
     "img": "media/lesson-mad2104-1-5.jpg",
     "imgAlt": "a small brass relay board with copper wires, two switches joined to one unlit lamp"
    }
   ]
  },
  {
   "id": "sets",
   "title": "Sets, functions and relations",
   "lanes": [
    "S",
    "A"
   ],
   "sum": "Collections of things, rules that map one collection to another, how fast those rules grow, and how things relate. This is the shape of every database table and every function you write.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Collections of things, rules that map one collection to another, how fast those rules grow, and how things relate. This is the shape of every database table and every function you write."
     ]
    }
   ],
   "terms": [
    [
     "Set",
     "An unordered collection of distinct items."
    ],
    [
     "Power set",
     "The set of all subsets. A set of size n has 2^n subsets."
    ],
    [
     "Injective (one-to-one)",
     "Different inputs always give different outputs."
    ],
    [
     "Bijection",
     "A one-to-one and onto function. It can be reversed."
    ],
    [
     "Summation",
     "Adding up terms of a sequence, written with Σ."
    ],
    [
     "Geometric sum",
     "A sum where each term is a multiple of the last, like 1 + 2 + 4 + 8."
    ],
    [
     "Big-O",
     "A way to describe how work grows as input size grows."
    ],
    [
     "Asymptotic",
     "About behavior for very large inputs."
    ],
    [
     "Relation",
     "A set of ordered pairs saying which items are related."
    ],
    [
     "Equivalence relation",
     "Reflexive, symmetric and transitive. It splits a set into groups."
    ],
    [
     "Digraph",
     "A directed graph: dots joined by one-way arrows."
    ],
    [
     "Adjacency matrix",
     "A grid of 1s and 0s showing which items are joined."
    ]
   ],
   "fde": "Unions, intersections and differences are SQL's UNION, INNER JOIN and EXCEPT. Reasoning with sets keeps your counts honest.",
   "res": [
    {
     "t": "MIT 6.1200J · Lecture 1: Predicates, Sets, and Proofs",
     "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture01-2024feb06_mp4/",
     "s": "MIT OpenCourseWare 6.1200J",
     "tag": "Free"
    },
    {
     "t": "MIT 6.1200J · Lecture 5: Sums",
     "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture05-2024feb22_mp4/",
     "s": "MIT OpenCourseWare 6.1200J",
     "tag": "Free"
    },
    {
     "t": "MIT 6.1200J · Lecture 6: Asymptotics",
     "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture06-2024feb27_mp4/",
     "s": "MIT OpenCourseWare 6.1200J",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "a": 1,
     "q": "|A| = 5, |B| = 4, |A ∩ B| = 2. What is |A ∪ B|?",
     "o": [
      "6",
      "7",
      "9",
      "11"
     ],
     "why": "5 + 4 − 2 = 7."
    },
    {
     "a": 2,
     "q": "A bijection is",
     "o": [
      "only onto",
      "any function",
      "both one-to-one and onto",
      "only one-to-one"
     ],
     "why": "It pairs every input with a unique output and misses nothing."
    },
    {
     "a": 3,
     "q": "1 + 2 + ... + 20 equals",
     "o": [
      "200",
      "190",
      "420",
      "210"
     ],
     "why": "20 × 21 / 2 = 210."
    },
    {
     "a": 0,
     "q": "5n + 20 is",
     "o": [
      "O(n)",
      "O(n²)",
      "O(1)",
      "O(5)"
     ],
     "why": "Linear growth."
    },
    {
     "a": 1,
     "q": "Same-birthday-month is",
     "o": [
      "only transitive",
      "an equivalence relation",
      "a partial order",
      "only reflexive"
     ],
     "why": "It is reflexive, symmetric and transitive."
    },
    {
     "a": 2,
     "q": "A relation on 4 items needs a matrix of size",
     "o": [
      "4 × 1",
      "8 × 8",
      "4 × 4",
      "2 × 2"
     ],
     "why": "One row and column per item."
    }
   ],
   "teach": "In your own words: why do we subtract |A ∩ B| when counting a union?",
   "lessons": [
    {
     "id": "2-1",
     "t": "Sets and set operations",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Sets",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "A client has two customer lists: newsletter subscribers and people who bought last month. They want to know who is in both, who is in either, and who is only in one. That is set operations, and it is also what a SQL join does.",
     "learn": [
      {
       "h": "A set is a collection with no repeats",
       "p": [
        "A <b>set</b> is an unordered collection of distinct things. {1, 2, 3} and {3, 2, 1, 1} are the same set. Write |A| for the number of items, called the <b>size</b> or cardinality."
       ]
      },
      {
       "h": "Union, intersection, difference",
       "p": [
        "<b>A ∪ B</b> (union) is everything in either. <b>A ∩ B</b> (intersection) is what is in both. <b>A − B</b> is what is in A but not B. The <b>complement</b> is everything outside A."
       ],
       "ex": "A = {1,2,3}, B = {3,4}: union {1,2,3,4}, intersection {3}, A − B = {1,2}."
      },
      {
       "h": "Counting a union",
       "p": [
        "|A ∪ B| = |A| + |B| − |A ∩ B|. You subtract the overlap because it was counted twice. A <b>power set</b> is the set of all subsets, and it has 2^n members when the set has n."
       ]
      }
     ],
     "worked": {
      "setup": "A = {1,2,3}, B = {3,4}. Find |A ∪ B|.",
      "steps": [
       {
        "do": "Count A and B.",
        "why": "3 and 2."
       },
       {
        "do": "Find the overlap.",
        "why": "Only 3, so 1."
       },
       {
        "do": "Subtract.",
        "why": "3 + 2 − 1 = 4."
       }
      ],
      "result": "Answer: 4."
     },
     "turn": {
      "q": "How many subsets does a 4-element set have? Type the number.",
      "a": [
       "16"
      ],
      "hint": "The power set has 2^n members.",
      "sol": "2^4 = 16."
     },
     "field": {
      "client": "Joining and deduplicating customer data",
      "ask": "Unions, intersections and differences are SQL's UNION, INNER JOIN and EXCEPT. Reasoning with sets keeps your counts honest."
     },
     "explain": "In your own words: why do we subtract |A ∩ B| when counting a union?",
     "quiz": [
      {
       "a": 1,
       "q": "|A| = 5, |B| = 4, |A ∩ B| = 2. What is |A ∪ B|?",
       "o": [
        "6",
        "7",
        "9",
        "11"
       ],
       "why": "5 + 4 − 2 = 7."
      },
      {
       "a": 2,
       "q": "{1,2,3} ∩ {2,3,4} is",
       "o": [
        "{1,4}",
        "{3}",
        "{2,3}",
        "{1,2,3,4}"
       ],
       "why": "Only what both contain."
      },
      {
       "a": 3,
       "q": "The size of the power set of a 3-element set is",
       "o": [
        "6",
        "9",
        "3",
        "8"
       ],
       "why": "2^3 = 8."
      },
      {
       "a": 0,
       "q": "Is {1,1,2} the same set as {1,2}?",
       "o": [
        "Yes",
        "No",
        "Only if ordered",
        "Only for numbers"
       ],
       "why": "Sets ignore repeats and order."
      },
      {
       "a": 1,
       "q": "A − B contains",
       "o": [
        "items in neither",
        "items in A not in B",
        "items in B not in A",
        "items in both"
       ],
       "why": "Subtract B's members from A."
      }
     ],
     "cards": [
      [
       "Set",
       "An unordered collection of distinct items."
      ],
      [
       "Power set",
       "The set of all subsets. A set of size n has 2^n subsets."
      ]
     ],
     "best": {
      "t": "MIT 6.1200J · Lecture 1: Predicates, Sets, and Proofs",
      "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture01-2024feb06_mp4/",
      "by": "MIT OpenCourseWare 6.1200J",
      "tag": "Free",
      "s": "Nearest lecture by title; the topic may start partway in.",
      "yt": {
       "id": "xZELQc11ACY",
       "t": "Intersection of Sets, Union of Sets and Venn Diagrams",
       "by": "The Organic Chemistry Tutor"
      }
     },
     "refresh": "mad2104.2_1",
     "img": "media/lesson-mad2104-2-1.jpg",
     "imgAlt": "two overlapping translucent amber glass discs on a desk, the overlap glowing"
    },
    {
     "id": "2-2",
     "t": "Functions: one-to-one, onto, bijection",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Functions",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "Your agent assigns each ticket a category. Can two tickets share one category? Can a category go unused? Those two questions are the difference between a one-to-one, an onto, and a bijection, and they decide whether you can undo a mapping.",
     "learn": [
      {
       "h": "A function maps each input to exactly one output",
       "p": [
        "A <b>function</b> f: A → B gives every item of A exactly one partner in B. A is the <b>domain</b>, B the <b>codomain</b>. Two inputs may share an output; one input never has two."
       ]
      },
      {
       "h": "One-to-one and onto",
       "p": [
        "<b>One-to-one</b> (injective): different inputs always give different outputs. <b>Onto</b> (surjective): every item of B is hit by something. A <b>bijection</b> is both, so it pairs the sets perfectly and can be reversed."
       ],
       "ex": "f(x) = x² on the integers is not one-to-one, since f(2) = f(−2)."
      },
      {
       "h": "Why it matters",
       "p": [
        "Only a bijection has an <b>inverse</b> function that undoes it. A hash is meant to be many-to-one, so you cannot reverse it. A lookup table of ids to names should be one-to-one."
       ]
      }
     ],
     "worked": {
      "setup": "Is f(x) = 2x one-to-one on the integers? Is it onto?",
      "steps": [
       {
        "do": "Different inputs, different outputs?",
        "why": "Yes: 2a = 2b means a = b."
       },
       {
        "do": "Is every integer hit?",
        "why": "No: 3 is not 2x for an integer x."
       }
      ],
      "result": "Answer: one-to-one, not onto."
     },
     "turn": {
      "q": "f(x) = x² on the integers. Is it one-to-one? Type yes or no.",
      "a": [
       "no"
      ],
      "hint": "Try x = 2 and x = −2.",
      "sol": "2² and (−2)² both give 4, so no."
     },
     "field": {
      "client": "Ids, hashes and reversible mappings",
      "ask": "A hash is many-to-one by design and an encoding is a bijection. Knowing which you have tells a client whether data can be recovered."
     },
     "explain": "In your own words: why can a bijection be reversed but a many-to-one function cannot?",
     "quiz": [
      {
       "a": 2,
       "q": "A bijection is",
       "o": [
        "only onto",
        "any function",
        "both one-to-one and onto",
        "only one-to-one"
       ],
       "why": "It pairs every input with a unique output and misses nothing."
      },
      {
       "a": 3,
       "q": "Which is not a valid function?",
       "o": [
        "Two inputs sharing one output",
        "A constant function",
        "f(x) = x + 1",
        "One input mapped to two outputs"
       ],
       "why": "A function gives each input exactly one output."
      },
      {
       "a": 0,
       "q": "f: {1,2,3} → {a,b,c}, 1→a, 2→b, 3→c. This is",
       "o": [
        "a bijection",
        "not one-to-one",
        "not onto",
        "not a function"
       ],
       "why": "Every input has its own output and every output is used."
      },
      {
       "a": 1,
       "q": "A function with an inverse must be",
       "o": [
        "a constant",
        "a bijection",
        "onto only",
        "one-to-one only"
       ],
       "why": "Both properties are needed."
      },
      {
       "a": 2,
       "q": "A hash function is typically",
       "o": [
        "onto the integers",
        "reversible",
        "many-to-one",
        "a bijection"
       ],
       "why": "Many inputs share outputs, which is why you cannot reverse it."
      }
     ],
     "cards": [
      [
       "Injective (one-to-one)",
       "Different inputs always give different outputs."
      ],
      [
       "Bijection",
       "A one-to-one and onto function. It can be reversed."
      ]
     ],
     "best": {
      "t": "MIT 6.1200J · Lecture 1: Predicates, Sets, and Proofs",
      "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture01-2024feb06_mp4/",
      "by": "MIT OpenCourseWare 6.1200J",
      "tag": "Free",
      "s": "Nearest lecture by title; the topic may start partway in.",
      "yt": {
       "id": "xKNX8BUWR0g",
       "t": "Surjective (onto) and injective (one-to-one) functions",
       "by": "Khan Academy"
      }
     },
     "refresh": "mad2104.2_2",
     "img": "media/lesson-mad2104-2-2.jpg",
     "imgAlt": "a brass sorting funnel sending marbles into blank brass cups, two marbles in one cup"
    },
    {
     "id": "2-3",
     "t": "Sequences and summation",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Functions",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "A client wants to estimate server cost: 1 request on day 1, then 2, 3, 4 and so on for 100 days. Adding them one by one is slow. Summation formulas let you answer in one line.",
     "learn": [
      {
       "h": "A sequence is an ordered list with a rule",
       "p": [
        "A <b>sequence</b> like a_n = 2n gives 2, 4, 6, 8... A <b>summation</b> Σ adds terms up. The notation Σ from i=1 to n of i means 1 + 2 + ... + n."
       ]
      },
      {
       "h": "Two formulas worth knowing",
       "p": [
        "The sum 1 + 2 + ... + n equals n(n+1)/2. The sum 1 + 2 + 4 + ... + 2^n equals 2^(n+1) − 1."
       ],
       "ex": "1 + ... + 100 = 100 × 101 / 2 = 5050."
      },
      {
       "h": "Why the first formula works",
       "p": [
        "Pair the first and last terms: 1 + n, 2 + (n−1), and so on. Each pair sums to n+1, and there are n/2 pairs."
       ]
      }
     ],
     "worked": {
      "setup": "Find 1 + 2 + ... + 10.",
      "steps": [
       {
        "do": "Use n(n+1)/2.",
        "why": "n = 10."
       },
       {
        "do": "Compute.",
        "why": "10 × 11 / 2 = 55."
       }
      ],
      "result": "Answer: 55."
     },
     "turn": {
      "q": "Compute 1 + 2 + ... + 100. Type the number.",
      "a": [
       "5050"
      ],
      "hint": "Use n(n+1)/2 with n = 100.",
      "sol": "100 × 101 / 2 = 5050."
     },
     "field": {
      "client": "Estimating cost and workload",
      "ask": "Quick sums turn a vague guess into a number you can put in a quote."
     },
     "explain": "In your own words: explain the pairing trick for adding 1 to n.",
     "quiz": [
      {
       "a": 3,
       "q": "1 + 2 + ... + 20 equals",
       "o": [
        "200",
        "190",
        "420",
        "210"
       ],
       "why": "20 × 21 / 2 = 210."
      },
      {
       "a": 0,
       "q": "1 + 2 + 4 + 8 equals",
       "o": [
        "15",
        "16",
        "14",
        "31"
       ],
       "why": "2^4 − 1 = 15."
      },
      {
       "a": 1,
       "q": "Σ from i=1 to 3 of i² equals",
       "o": [
        "12",
        "14",
        "9",
        "6"
       ],
       "why": "1 + 4 + 9 = 14."
      },
      {
       "a": 2,
       "q": "The sequence a_n = 3n starts",
       "o": [
        "3, 9, 27",
        "0, 3, 6",
        "3, 6, 9",
        "1, 3, 9"
       ],
       "why": "Plug in n = 1, 2, 3."
      },
      {
       "a": 3,
       "q": "Why divide by 2 in n(n+1)/2?",
       "o": [
        "Numbers are even",
        "To remove 1",
        "It is a rounding rule",
        "Each pair is counted twice"
       ],
       "why": "Adding the sum to itself reversed gives n copies of n+1, which is twice the sum."
      }
     ],
     "cards": [
      [
       "Summation",
       "Adding up terms of a sequence, written with Σ."
      ],
      [
       "Geometric sum",
       "A sum where each term is a multiple of the last, like 1 + 2 + 4 + 8."
      ]
     ],
     "best": {
      "t": "MIT 6.1200J · Lecture 5: Sums",
      "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture05-2024feb22_mp4/",
      "by": "MIT OpenCourseWare 6.1200J",
      "tag": "Free",
      "s": "Exact lecture matched by title. Not watched in full."
     },
     "refresh": "mad2104.2_3",
     "img": "media/lesson-mad2104-2-3.jpg",
     "imgAlt": "a staircase of stacked brass coins, each step one coin taller"
    },
    {
     "id": "2-4",
     "t": "Big-O: how fast things grow",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Algorithms",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "A client's script takes 1 second on 1,000 rows. They want to run it on 1,000,000 rows. Will it take 1,000 seconds or 1,000,000 years? Big-O tells you which, before you run anything.",
     "learn": [
      {
       "h": "Big-O is the growth class",
       "p": [
        "<b>Big-O</b> ignores small details and says how the work grows as the input size n grows. 5n + 20 is O(n). 3n² + 100n is O(n²). Only the fastest-growing part matters for large n."
       ]
      },
      {
       "h": "The usual ladder, slow to fast growth",
       "p": [
        "O(1) constant, O(log n), O(n), O(n log n), O(n²), O(2^n), O(n!). Doubling n doubles an O(n) job, quadruples an O(n²) job, and squares the work of O(2^n) jobs."
       ],
       "ex": "Searching an unsorted list is O(n). Looking up a key in a hash table is typically O(1)."
      },
      {
       "h": "What Big-O does not say",
       "p": [
        "It is an upper bound on growth, not a stopwatch. A O(n) job with a huge constant can be slower than an O(n²) job for small n."
       ]
      }
     ],
     "worked": {
      "setup": "What is the Big-O of 4n² + 7n + 2?",
      "steps": [
       {
        "do": "Find the fastest-growing term.",
        "why": "4n²."
       },
       {
        "do": "Drop constants.",
        "why": "The 4 is a constant factor."
       }
      ],
      "result": "Answer: O(n²)."
     },
     "turn": {
      "q": "Which grows faster for large n: n² or 2^n? Type it as 2^n or n^2.",
      "a": [
       "2^n",
       "2**n"
      ],
      "hint": "Compare n = 10 and n = 20.",
      "sol": "At n = 20, n² = 400 but 2^n is over a million."
     },
     "field": {
      "client": "Knowing if a solution will scale",
      "ask": "FDEs get asked \"will it still work at ten times the data?\" Big-O is the quick answer."
     },
     "explain": "In your own words: why do we drop constant factors in Big-O?",
     "quiz": [
      {
       "a": 0,
       "q": "5n + 20 is",
       "o": [
        "O(n)",
        "O(n²)",
        "O(1)",
        "O(5)"
       ],
       "why": "Linear growth."
      },
      {
       "a": 1,
       "q": "If n doubles, an O(n²) job takes about",
       "o": [
        "8 times as long",
        "4 times as long",
        "2 times as long",
        "the same"
       ],
       "why": "(2n)² = 4n²."
      },
      {
       "a": 2,
       "q": "Which is fastest growing?",
       "o": [
        "n log n",
        "n",
        "2^n",
        "n²"
       ],
       "why": "Exponential beats polynomial."
      },
      {
       "a": 3,
       "q": "Binary search on a sorted list is",
       "o": [
        "O(n)",
        "O(1)",
        "O(n²)",
        "O(log n)"
       ],
       "why": "Each step halves what is left."
      },
      {
       "a": 0,
       "q": "Big-O describes",
       "o": [
        "how work grows with input size",
        "exact run time",
        "memory only",
        "the best case only"
       ],
       "why": "It is about growth."
      }
     ],
     "cards": [
      [
       "Big-O",
       "A way to describe how work grows as input size grows."
      ],
      [
       "Asymptotic",
       "About behavior for very large inputs."
      ]
     ],
     "best": {
      "t": "MIT 6.1200J · Lecture 6: Asymptotics",
      "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture06-2024feb27_mp4/",
      "by": "MIT OpenCourseWare 6.1200J",
      "tag": "Free",
      "s": "Exact lecture matched by title. Not watched in full.",
      "yt": {
       "id": "g2o22C3CRfU",
       "t": "Big-O Notation in 100 Seconds",
       "by": "Fireship"
      }
     },
     "refresh": "mad2104.2_4",
     "img": "media/lesson-mad2104-2-4.jpg",
     "imgAlt": "three brass gears of increasing size on a rail, the largest barely fitting the frame"
    },
    {
     "id": "2-5",
     "t": "Binary relations and their properties",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Relations",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "A client's org chart says who reports to whom. Is \"reports to\" the same kind of relation as \"is a friend of\"? Properties of relations tell you what a rule allows, and whether you can safely sort, group or chain.",
     "learn": [
      {
       "h": "A relation is a set of pairs",
       "p": [
        "A <b>relation</b> R on a set is a set of ordered pairs (a, b). \"a ≤ b\" on numbers is a relation. So is \"a reports to b\"."
       ]
      },
      {
       "h": "Four properties",
       "p": [
        "<b>Reflexive</b>: every a relates to itself. <b>Symmetric</b>: a R b implies b R a. <b>Antisymmetric</b>: a R b and b R a only when a = b. <b>Transitive</b>: a R b and b R c imply a R c."
       ],
       "ex": "≤ is reflexive, antisymmetric and transitive, but not symmetric."
      },
      {
       "h": "Two special kinds",
       "p": [
        "An <b>equivalence relation</b> is reflexive, symmetric and transitive: it splits a set into groups. A <b>partial order</b> is reflexive, antisymmetric and transitive: it ranks things, possibly with ties left open."
       ],
       "ex": "Same-city is an equivalence relation. \"Is a dependency of\" is a partial order."
      }
     ],
     "worked": {
      "setup": "Check whether = on integers is symmetric.",
      "steps": [
       {
        "do": "Take a = b.",
        "why": "Then b = a also holds."
       },
       {
        "do": "Does it always work?",
        "why": "Yes."
       }
      ],
      "result": "Answer: yes, symmetric."
     },
     "turn": {
      "q": "On integers, ≤ fails one of reflexive, symmetric, antisymmetric, transitive. Which? Type the word.",
      "a": [
       "symmetric"
      ],
      "hint": "Try 1 ≤ 2 and then 2 ≤ 1.",
      "sol": "1 ≤ 2 is true but 2 ≤ 1 is false."
     },
     "field": {
      "client": "Org charts, permissions, dependencies",
      "ask": "Equivalence relations group records (deduplication). Partial orders sort tasks that depend on each other."
     },
     "explain": "In your own words: why is \"is a friend of\" usually not transitive?",
     "quiz": [
      {
       "a": 1,
       "q": "Same-birthday-month is",
       "o": [
        "only transitive",
        "an equivalence relation",
        "a partial order",
        "only reflexive"
       ],
       "why": "It is reflexive, symmetric and transitive."
      },
      {
       "a": 2,
       "q": "A partial order must be",
       "o": [
        "symmetric only",
        "transitive only",
        "reflexive, antisymmetric, transitive",
        "reflexive, symmetric, transitive"
       ],
       "why": "That defines a partial order."
      },
      {
       "a": 3,
       "q": "\"Is a parent of\" is",
       "o": [
        "reflexive",
        "symmetric",
        "an equivalence",
        "not reflexive"
       ],
       "why": "Nobody is their own parent."
      },
      {
       "a": 0,
       "q": "An equivalence relation",
       "o": [
        "splits a set into groups",
        "orders items",
        "has no pairs",
        "is never transitive"
       ],
       "why": "Each element lands in exactly one group."
      },
      {
       "a": 1,
       "q": "Is < on integers transitive?",
       "o": [
        "Only sometimes",
        "Yes",
        "No",
        "Only for positives"
       ],
       "why": "a < b and b < c force a < c."
      }
     ],
     "cards": [
      [
       "Relation",
       "A set of ordered pairs saying which items are related."
      ],
      [
       "Equivalence relation",
       "Reflexive, symmetric and transitive. It splits a set into groups."
      ]
     ],
     "best": {
      "t": "MIT 6.1200J · Lecture 15: Relations and Counting",
      "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture15-2024apr09_mp4/",
      "by": "MIT OpenCourseWare 6.1200J",
      "tag": "Free",
      "s": "Exact lecture matched by title. Not watched in full.",
      "yt": {
       "id": "q0xN_N7l_Kw",
       "t": "Reflexive, Symmetric, and Transitive Relations",
       "by": "Dr. Trefor Bazett"
      }
     },
     "refresh": "mad2104.2_5",
     "img": "media/lesson-mad2104-2-5.jpg",
     "imgAlt": "a wooden rack of brass tags joined by thin chains, link arrows pointing one way"
    },
    {
     "id": "2-6",
     "t": "Relations as matrices and digraphs",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Relations",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "A client shares a spreadsheet: rows are workers, columns are tools, a 1 means \"can use\". That table is a relation written as a matrix. You can also draw it as arrows, and both views answer questions fast.",
     "learn": [
      {
       "h": "The matrix view",
       "p": [
        "For a relation on n items, build an n × n grid. Put 1 in row a, column b if a R b, else 0. Reflexive means the diagonal is all 1s. Symmetric means the grid mirrors across the diagonal."
       ],
       "ex": "R = {(1,2),(2,3)} on {1,2,3}: row 1 is 010, row 2 is 001, row 3 is 000."
      },
      {
       "h": "The digraph view",
       "p": [
        "A <b>digraph</b> (directed graph) draws each item as a dot and each pair (a, b) as an arrow from a to b. Same relation, different picture."
       ]
      },
      {
       "h": "Combining relations",
       "p": [
        "Following two arrows in a row is <b>composition</b>. The matrix version is like matrix multiplication with 1s and 0s: it tells you where you land after two steps."
       ]
      }
     ],
     "worked": {
      "setup": "Write the matrix row for item 1 if R = {(1,2),(1,3)} on {1,2,3}.",
      "steps": [
       {
        "do": "Row 1 has arrows to 2 and 3.",
        "why": "So columns 2 and 3 get a 1."
       },
       {
        "do": "Column 1 has none.",
        "why": "So it gets a 0."
       }
      ],
      "result": "Answer: 011."
     },
     "turn": {
      "q": "R = {(1,2),(2,3)} on {1,2,3}. Type row 2 of the matrix as three digits.",
      "a": [
       "001"
      ],
      "hint": "Row 2 has arrows from item 2 only.",
      "sol": "2 relates only to 3, so 001."
     },
     "field": {
      "client": "Skills matrices and access tables",
      "ask": "A table of who can do what is a relation. Matrices let you compute reach, such as who can get to a system in two hops."
     },
     "explain": "In your own words: what does a 1 on the diagonal of a relation matrix mean?",
     "quiz": [
      {
       "a": 2,
       "q": "A relation on 4 items needs a matrix of size",
       "o": [
        "4 × 1",
        "8 × 8",
        "4 × 4",
        "2 × 2"
       ],
       "why": "One row and column per item."
      },
      {
       "a": 3,
       "q": "If the matrix equals its mirror image, the relation is",
       "o": [
        "reflexive",
        "transitive",
        "antisymmetric",
        "symmetric"
       ],
       "why": "Entry (a,b) equals entry (b,a)."
      },
      {
       "a": 0,
       "q": "The diagonal being all 1s means",
       "o": [
        "reflexive",
        "symmetric",
        "transitive",
        "empty"
       ],
       "why": "Each item relates to itself."
      },
      {
       "a": 1,
       "q": "An arrow from a to b in a digraph means",
       "o": [
        "no relation",
        "a R b",
        "b R a",
        "a = b"
       ],
       "why": "Arrows point from first to second."
      },
      {
       "a": 2,
       "q": "A relation with no pairs has a matrix of",
       "o": [
        "one 1",
        "the identity",
        "all 0s",
        "all 1s"
       ],
       "why": "Nothing is related."
      }
     ],
     "cards": [
      [
       "Digraph",
       "A directed graph: dots joined by one-way arrows."
      ],
      [
       "Adjacency matrix",
       "A grid of 1s and 0s showing which items are joined."
      ]
     ],
     "best": {
      "t": "MIT 6.1200J · Lecture 14: Digraphs and DAGs",
      "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture14-2024apr04_mp4/",
      "by": "MIT OpenCourseWare 6.1200J",
      "tag": "Free",
      "s": "Exact lecture matched by title. Not watched in full."
     },
     "refresh": "mad2104.2_6",
     "img": "media/lesson-mad2104-2-6.jpg",
     "imgAlt": "a grid of brass pegs on a walnut board with thin threads joining some pegs"
    }
   ]
  },
  {
   "id": "proofs",
   "title": "Proofs",
   "lanes": [
    "S"
   ],
   "sum": "How to be sure something is true for every case, not just the cases you tried. Proofs are how you move from \"my tests pass\" to \"this always works\".",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "How to be sure something is true for every case, not just the cases you tried. Proofs are how you move from \"my tests pass\" to \"this always works\"."
     ]
    }
   ],
   "terms": [
    [
     "Theorem",
     "A claim that has been proven."
    ],
    [
     "Counterexample",
     "One case that shows a \"for all\" claim is false."
    ],
    [
     "Direct proof",
     "Start from what you are given and reach the claim step by step."
    ],
    [
     "Contrapositive",
     "NOT q → NOT p, equivalent to p → q."
    ],
    [
     "Contradiction",
     "A statement that cannot be true, such as 1 = 2."
    ],
    [
     "Proof by contradiction",
     "Assume the opposite of the claim and show it leads to an impossibility."
    ],
    [
     "Base case",
     "The first case of an induction proof."
    ],
    [
     "Inductive step",
     "Show that if the claim holds for k, it holds for k + 1."
    ],
    [
     "Recurrence",
     "A rule that gives a value from smaller values."
    ],
    [
     "Base value",
     "The starting value that stops a recursion."
    ]
   ],
   "fde": "Distinguish \"tested\" from \"proven\" in reports. Clients make decisions on the difference.",
   "res": [
    {
     "t": "MIT 6.1200J · Lecture 1: Predicates, Sets, and Proofs",
     "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture01-2024feb06_mp4/",
     "s": "MIT OpenCourseWare 6.1200J",
     "tag": "Free"
    },
    {
     "t": "MIT 6.1200J · Lecture 2: Contradiction and Induction",
     "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture02-2024feb09_mp4/",
     "s": "MIT OpenCourseWare 6.1200J",
     "tag": "Free"
    },
    {
     "t": "MIT 6.1200J · Lecture 7: Recurrences",
     "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture07-2024feb29_mp4/",
     "s": "MIT OpenCourseWare 6.1200J",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "a": 2,
     "q": "To disprove a \"for all\" claim you need",
     "o": [
      "a long proof",
      "a test suite",
      "one counterexample",
      "many examples"
     ],
     "why": "One failure ends it."
    },
    {
     "a": 3,
     "q": "p → q is equivalent to",
     "o": [
      "q → p",
      "NOT p → NOT q",
      "p AND q",
      "NOT q → NOT p"
     ],
     "why": "Contrapositive."
    },
    {
     "a": 0,
     "q": "In proof by contradiction you first assume",
     "o": [
      "the claim is false",
      "the claim is true",
      "an example",
      "a lemma"
     ],
     "why": "Then show that leads to an impossibility."
    },
    {
     "a": 1,
     "q": "An induction proof needs",
     "o": [
      "a counterexample",
      "a base case and an inductive step",
      "only a base case",
      "only a step"
     ],
     "why": "Both."
    },
    {
     "a": 2,
     "q": "F(1)=1, F(2)=1, F(3) equals",
     "o": [
      "3",
      "0",
      "2",
      "1"
     ],
     "why": "1 + 1."
    }
   ],
   "teach": "In your own words: when is a test result enough, and when do you need a proof?",
   "lessons": [
    {
     "id": "3-1",
     "t": "What a proof is",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Proofs",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "A client asks, \"Will your agent ever send an email twice?\" Saying \"we tested a hundred times\" is evidence, not proof. A proof argues for every case at once, and learning its parts helps you tell the two apart.",
     "learn": [
      {
       "h": "Parts of a proof",
       "p": [
        "A <b>definition</b> says what a word means. A <b>theorem</b> is a claim to be proven. An <b>axiom</b> is something accepted without proof. A proof is a chain of steps, each justified by a definition, an axiom or an earlier result."
       ]
      },
      {
       "h": "Examples are not proofs",
       "p": [
        "Checking 10 cases shows a claim holds for 10 cases. To prove \"for all\" you need an argument that covers every case. To disprove it, one <b>counterexample</b> is enough."
       ],
       "ex": "\"n² + n + 41 is always prime\" works for n = 0 to 39 and fails at n = 40."
      },
      {
       "h": "Write for a reader",
       "p": [
        "A good proof states what is being proven, says which method it uses, and ends with why the claim follows. Short and clear beats clever."
       ]
      }
     ],
     "worked": {
      "setup": "Disprove: \"every number below 10 is prime\".",
      "steps": [
       {
        "do": "Look for a failure.",
        "why": "Try 4."
       },
       {
        "do": "4 = 2 × 2.",
        "why": "So 4 is not prime."
       }
      ],
      "result": "Answer: counterexample 4 (or 6, 8, 9)."
     },
     "turn": {
      "q": "Is checking 100 examples enough to prove a \"for all\" claim? Type yes or no.",
      "a": [
       "no"
      ],
      "hint": "Think about what could be hiding at case 101.",
      "sol": "No: only an argument for every case proves it."
     },
     "field": {
      "client": "Telling clients what you have proven",
      "ask": "Distinguish \"tested\" from \"proven\" in reports. Clients make decisions on the difference."
     },
     "explain": "In your own words: when is a test result enough, and when do you need a proof?",
     "quiz": [
      {
       "a": 2,
       "q": "To disprove a \"for all\" claim you need",
       "o": [
        "a long proof",
        "a test suite",
        "one counterexample",
        "many examples"
       ],
       "why": "One failure ends it."
      },
      {
       "a": 3,
       "q": "A theorem is",
       "o": [
        "an accepted assumption",
        "a definition",
        "an example",
        "a claim that has been proven"
       ],
       "why": "The proof is what makes it a theorem."
      },
      {
       "a": 0,
       "q": "An axiom is",
       "o": [
        "accepted without proof",
        "a counterexample",
        "a theorem",
        "a guess"
       ],
       "why": "It is a starting point."
      },
      {
       "a": 1,
       "q": "\"We tested 1,000 inputs\" shows",
       "o": [
        "it is a theorem",
        "it works on those inputs",
        "it works on all inputs",
        "it is proven"
       ],
       "why": "Evidence, not proof."
      },
      {
       "a": 2,
       "q": "A good proof's last step",
       "o": [
        "restates the question",
        "changes the claim",
        "shows why the claim follows",
        "adds more examples"
       ],
       "why": "It connects the chain back to the claim."
      }
     ],
     "cards": [
      [
       "Theorem",
       "A claim that has been proven."
      ],
      [
       "Counterexample",
       "One case that shows a \"for all\" claim is false."
      ]
     ],
     "best": {
      "t": "MIT 6.1200J · Lecture 1: Predicates, Sets, and Proofs",
      "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture01-2024feb06_mp4/",
      "by": "MIT OpenCourseWare 6.1200J",
      "tag": "Free",
      "s": "Exact lecture matched by title. Not watched in full."
     },
     "refresh": "mad2104.3_1",
     "img": "media/lesson-mad2104-3-1.jpg",
     "imgAlt": "an open leather ledger with a brass pen and a wax seal, pages blank"
    },
    {
     "id": "3-2",
     "t": "Direct and indirect proofs",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Proofs",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "To prove that a function never returns a negative number, you can start from the input and walk forward, or you can assume it does return one and show that is impossible. The first is direct, the second is indirect.",
     "learn": [
      {
       "h": "Direct proof",
       "p": [
        "Assume the starting condition, apply definitions step by step, and arrive at the claim. To show the sum of two even numbers is even: write them as 2a and 2b. Their sum is 2(a + b), which is even."
       ]
      },
      {
       "h": "Proof by contrapositive",
       "p": [
        "To prove p → q, you can prove NOT q → NOT p instead. They are equivalent. This helps when the second direction is easier."
       ],
       "ex": "To prove \"if n² is even then n is even\": show \"if n is odd then n² is odd\"."
      },
      {
       "h": "Which to choose",
       "p": [
        "Try direct first. If you cannot get started from p, try the contrapositive."
       ]
      }
     ],
     "worked": {
      "setup": "Prove: if n is odd, n² is odd.",
      "steps": [
       {
        "do": "Write n = 2k + 1.",
        "why": "That is what odd means."
       },
       {
        "do": "Square it.",
        "why": "4k² + 4k + 1."
       },
       {
        "do": "Factor.",
        "why": "2(2k² + 2k) + 1, which is odd."
       }
      ],
      "result": "Answer: n² is odd."
     },
     "turn": {
      "q": "The contrapositive of \"if n² is even then n is even\" ends \"then n² is ___\". Type the word.",
      "a": [
       "odd"
      ],
      "hint": "Flip and negate both parts.",
      "sol": "If n is odd then n² is odd."
     },
     "field": {
      "client": "Proving agent guarantees",
      "ask": "\"If the input passes validation then the output is safe\" is a p → q claim. Sometimes the easiest way to show it is the contrapositive."
     },
     "explain": "In your own words: why can proving the contrapositive prove the original?",
     "quiz": [
      {
       "a": 3,
       "q": "p → q is equivalent to",
       "o": [
        "q → p",
        "NOT p → NOT q",
        "p AND q",
        "NOT q → NOT p"
       ],
       "why": "Contrapositive."
      },
      {
       "a": 0,
       "q": "An even number can be written as",
       "o": [
        "2k",
        "2k + 1",
        "k²",
        "k + 2"
       ],
       "why": "Divisible by 2."
      },
      {
       "a": 1,
       "q": "The sum of two even numbers is",
       "o": [
        "prime",
        "even",
        "odd",
        "sometimes odd"
       ],
       "why": "2a + 2b = 2(a + b)."
      },
      {
       "a": 2,
       "q": "A direct proof starts by",
       "o": [
        "listing examples",
        "stating the answer",
        "assuming the hypothesis",
        "assuming the conclusion is false"
       ],
       "why": "Begin with what you are given."
      },
      {
       "a": 3,
       "q": "The product of two odd numbers is",
       "o": [
        "even",
        "zero",
        "prime",
        "odd"
       ],
       "why": "(2a+1)(2b+1) = 4ab + 2a + 2b + 1 = 2(…) + 1."
      }
     ],
     "cards": [
      [
       "Direct proof",
       "Start from what you are given and reach the claim step by step."
      ],
      [
       "Contrapositive",
       "NOT q → NOT p, equivalent to p → q."
      ]
     ],
     "best": {
      "t": "MIT 6.1200J · Lecture 1: Predicates, Sets, and Proofs",
      "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture01-2024feb06_mp4/",
      "by": "MIT OpenCourseWare 6.1200J",
      "tag": "Free",
      "s": "Exact lecture matched by title. Not watched in full."
     },
     "refresh": "mad2104.3_2",
     "img": "media/lesson-mad2104-3-2.jpg",
     "imgAlt": "a brass key beside a keyhole with a straight thread running from key to hole"
    },
    {
     "id": "3-3",
     "t": "Proof by contradiction",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Proofs",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "You claim \"no duplicate ids exist\". Instead of checking every pair, you suppose one does exist and show that breaks a rule you already know. If assuming the opposite leads to nonsense, the claim must be true.",
     "learn": [
      {
       "h": "The method",
       "p": [
        "To prove a claim, assume it is false, then reason until you reach something impossible, like 1 = 2 or a number that is both even and odd. The assumption must have been wrong, so the claim holds."
       ]
      },
      {
       "h": "Classic example: infinitely many primes",
       "p": [
        "Assume there are only finitely many primes p1, ..., pk. Build N = p1 × ... × pk + 1. N leaves remainder 1 when divided by any of them, so none divide it. So N has a prime factor not in the list, which contradicts the assumption."
       ],
       "ex": "With primes 2, 3, 5: N = 31, which is itself a new prime."
      },
      {
       "h": "When to use it",
       "p": [
        "It works well for \"there is no...\" and \"cannot be...\" claims, where a direct route is hard to see."
       ]
      }
     ],
     "worked": {
      "setup": "Primes 2, 3, 5 are assumed to be all of them. Build N.",
      "steps": [
       {
        "do": "Multiply them.",
        "why": "2 × 3 × 5 = 30."
       },
       {
        "do": "Add 1.",
        "why": "31."
       },
       {
        "do": "Check divisibility.",
        "why": "None of 2, 3, 5 divides 31."
       }
      ],
      "result": "Answer: N = 31, a prime not on the list."
     },
     "turn": {
      "q": "With primes 2, 3, 5 the constructed number is 2 × 3 × 5 + 1. Type it.",
      "a": [
       "31"
      ],
      "hint": "Multiply first, then add 1.",
      "sol": "30 + 1 = 31."
     },
     "field": {
      "client": "Showing something cannot happen",
      "ask": "\"This agent can never loop forever\" is easiest to defend by assuming it does and exposing the contradiction."
     },
     "explain": "In your own words: why does reaching a contradiction prove the original claim?",
     "quiz": [
      {
       "a": 0,
       "q": "In proof by contradiction you first assume",
       "o": [
        "the claim is false",
        "the claim is true",
        "an example",
        "a lemma"
       ],
       "why": "Then show that leads to an impossibility."
      },
      {
       "a": 1,
       "q": "A contradiction is",
       "o": [
        "an axiom",
        "a statement that cannot be true",
        "a hard theorem",
        "a missing step"
       ],
       "why": "For example 1 = 2."
      },
      {
       "a": 2,
       "q": "The Euclid number for primes 2, 3 is",
       "o": [
        "5",
        "8",
        "7",
        "6"
       ],
       "why": "2 × 3 + 1 = 7."
      },
      {
       "a": 3,
       "q": "Which claim suits contradiction best?",
       "o": [
        "\"2 + 2 = 4.\"",
        "\"n is even.\"",
        "\"The sum of 1..5 is 15.\"",
        "\"There is no largest prime.\""
       ],
       "why": "It is a \"no\" claim."
      },
      {
       "a": 0,
       "q": "After a contradiction we conclude",
       "o": [
        "the original assumption was wrong",
        "the theorem is false",
        "the proof is incomplete",
        "nothing"
       ],
       "why": "The only thing we assumed was the opposite of the claim."
      }
     ],
     "cards": [
      [
       "Contradiction",
       "A statement that cannot be true, such as 1 = 2."
      ],
      [
       "Proof by contradiction",
       "Assume the opposite of the claim and show it leads to an impossibility."
      ]
     ],
     "best": {
      "t": "MIT 6.1200J · Lecture 2: Contradiction and Induction",
      "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture02-2024feb09_mp4/",
      "by": "MIT OpenCourseWare 6.1200J",
      "tag": "Free",
      "s": "Exact lecture matched by title. Not watched in full.",
      "yt": {
       "id": "CpW0ZJ7i0oc",
       "t": "1.2.1 Proof by Contradiction",
       "by": "MIT OpenCourseWare"
      }
     },
     "refresh": "mad2104.3_3",
     "img": "media/lesson-mad2104-3-3.jpg",
     "imgAlt": "a brass balance tipped to one side, one pan empty and shadowed"
    },
    {
     "id": "3-4",
     "t": "Mathematical induction",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Proofs",
     "lanes": [
      "S"
     ],
     "mins": 30,
     "why": "A client's batch job processes records one after another. You want to prove that if each step leaves the data valid, then after any number of steps it is still valid. That is induction: prove the first step, then prove each step passes the baton.",
     "learn": [
      {
       "h": "Two parts",
       "p": [
        "<b>Base case</b>: show the claim for the first value, often n = 1. <b>Inductive step</b>: assume the claim for k (the inductive hypothesis), then show it for k + 1. The two together cover every n, like dominoes."
       ]
      },
      {
       "h": "Worked idea",
       "p": [
        "Claim: 1 + 2 + ... + n = n(n+1)/2. Base: n = 1 gives 1 = 1. Step: assume it for k, then 1 + ... + k + (k+1) = k(k+1)/2 + (k+1) = (k+1)(k+2)/2, which is the formula for k + 1."
       ],
       "ex": "The step uses the assumption exactly once."
      },
      {
       "h": "Common mistake",
       "p": [
        "Skipping the base case, or using the claim for k + 1 inside the step. The step may only use the claim for k."
       ]
      }
     ],
     "worked": {
      "setup": "Use the formula to check n = 5 against the step: S(4) = 10, add 5.",
      "steps": [
       {
        "do": "Previous sum.",
        "why": "S(4) = 10."
       },
       {
        "do": "Add the next term.",
        "why": "10 + 5 = 15."
       },
       {
        "do": "Formula.",
        "why": "5 × 6 / 2 = 15."
       }
      ],
      "result": "Answer: both give 15, the step matches."
     },
     "turn": {
      "q": "Assume S(4) = 10. By the step S(5) = S(4) + 5. Type S(5).",
      "a": [
       "15"
      ],
      "hint": "Add 5 to 10.",
      "sol": "10 + 5 = 15."
     },
     "field": {
      "client": "Proving loops and pipelines stay correct",
      "ask": "Loop invariants are induction. A loop is correct if the first pass is right and each pass keeps it right."
     },
     "explain": "In your own words: why does proving the base case and the step prove every n?",
     "quiz": [
      {
       "a": 1,
       "q": "An induction proof needs",
       "o": [
        "a counterexample",
        "a base case and an inductive step",
        "only a base case",
        "only a step"
       ],
       "why": "Both."
      },
      {
       "a": 2,
       "q": "The inductive hypothesis is",
       "o": [
        "the base case",
        "the conclusion",
        "the claim assumed for k",
        "the claim for k + 1"
       ],
       "why": "You assume it for k to prove k + 1."
      },
      {
       "a": 3,
       "q": "If the base case is missing",
       "o": [
        "the proof is fine",
        "the claim is false",
        "the step is wrong",
        "the proof is not valid"
       ],
       "why": "There is nothing to start the chain."
      },
      {
       "a": 0,
       "q": "1 + 2 + 3 + 4 + 5 equals",
       "o": [
        "15",
        "10",
        "20",
        "25"
       ],
       "why": "5 × 6 / 2 = 15."
      },
      {
       "a": 1,
       "q": "Induction is most like",
       "o": [
        "a guess",
        "dominoes falling",
        "a coin flip",
        "a random test"
       ],
       "why": "The first falls and each pushes the next."
      }
     ],
     "cards": [
      [
       "Base case",
       "The first case of an induction proof."
      ],
      [
       "Inductive step",
       "Show that if the claim holds for k, it holds for k + 1."
      ]
     ],
     "best": {
      "t": "MIT 6.1200J · Lecture 2: Contradiction and Induction",
      "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture02-2024feb09_mp4/",
      "by": "MIT OpenCourseWare 6.1200J",
      "tag": "Free",
      "s": "Exact lecture matched by title. Not watched in full.",
      "yt": {
       "id": "GdM_iA1Zek4",
       "t": "Intro to Mathematical Induction",
       "by": "Dr. Trefor Bazett"
      }
     },
     "refresh": "mad2104.3_4",
     "img": "media/lesson-mad2104-3-4.jpg",
     "imgAlt": "a long line of upright wooden dominoes fading into darkness"
    },
    {
     "id": "3-5",
     "t": "Recursive definitions and recurrences",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Proofs",
     "lanes": [
      "S"
     ],
     "mins": 30,
     "why": "A client's agent splits a big task into two smaller tasks, again and again. How many steps does it take for a size-n task? Describing the answer in terms of smaller versions of itself is a recurrence.",
     "learn": [
      {
       "h": "Recursive definition",
       "p": [
        "A <b>recursive definition</b> defines something using smaller copies of itself, plus a starting value. Factorial: 0! = 1 and n! = n × (n−1)!. Fibonacci: F(1) = F(2) = 1 and F(n) = F(n−1) + F(n−2)."
       ]
      },
      {
       "h": "Recurrences count work",
       "p": [
        "A <b>recurrence</b> says how much work a size-n job needs in terms of smaller jobs. Tower of Hanoi: T(1) = 1 and T(n) = 2T(n−1) + 1, giving 1, 3, 7, 15, 31, which is 2^n − 1."
       ],
       "ex": "T(3) = 2 × 3 + 1 = 7."
      },
      {
       "h": "Solving one",
       "p": [
        "Unroll the pattern, guess a formula, then prove it with induction. That links this lesson to lesson 3-4."
       ]
      }
     ],
     "worked": {
      "setup": "Use T(n) = 2T(n−1) + 1 with T(1) = 1 to find T(4).",
      "steps": [
       {
        "do": "T(2).",
        "why": "2 × 1 + 1 = 3."
       },
       {
        "do": "T(3).",
        "why": "2 × 3 + 1 = 7."
       },
       {
        "do": "T(4).",
        "why": "2 × 7 + 1 = 15."
       }
      ],
      "result": "Answer: 15."
     },
     "turn": {
      "q": "With T(1) = 1 and T(n) = 2T(n−1) + 1, find T(5). Type the number.",
      "a": [
       "31"
      ],
      "hint": "Keep going from T(4) = 15.",
      "sol": "2 × 15 + 1 = 31."
     },
     "field": {
      "client": "Estimating how work scales",
      "ask": "When an agent or script calls itself on smaller pieces, a recurrence tells you the cost, which feeds the Big-O answer."
     },
     "explain": "In your own words: why does a recursive definition need a starting value?",
     "quiz": [
      {
       "a": 2,
       "q": "F(1)=1, F(2)=1, F(3) equals",
       "o": [
        "3",
        "0",
        "2",
        "1"
       ],
       "why": "1 + 1."
      },
      {
       "a": 3,
       "q": "5! equals",
       "o": [
        "25",
        "60",
        "100",
        "120"
       ],
       "why": "5 × 4 × 3 × 2 × 1."
      },
      {
       "a": 0,
       "q": "T(n) = 2T(n−1) + 1, T(1) = 1. T(3) is",
       "o": [
        "7",
        "5",
        "6",
        "9"
       ],
       "why": "T(2) = 3, then 2 × 3 + 1 = 7."
      },
      {
       "a": 1,
       "q": "A recurrence",
       "o": [
        "is the same as a function",
        "describes a value using smaller versions of itself",
        "is always a loop",
        "has no starting value"
       ],
       "why": "It refers back to smaller cases."
      },
      {
       "a": 2,
       "q": "Without a base value a recursion",
       "o": [
        "is faster",
        "is invalid syntax",
        "never stops",
        "stops at once"
       ],
       "why": "There is no bottom."
      }
     ],
     "cards": [
      [
       "Recurrence",
       "A rule that gives a value from smaller values."
      ],
      [
       "Base value",
       "The starting value that stops a recursion."
      ]
     ],
     "best": {
      "t": "MIT 6.1200J · Lecture 7: Recurrences",
      "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture07-2024feb29_mp4/",
      "by": "MIT OpenCourseWare 6.1200J",
      "tag": "Free",
      "s": "Exact lecture matched by title. Not watched in full.",
      "yt": {
       "id": "IFHZQ6MaG6w",
       "t": "Recursive Formulas For Sequences",
       "by": "The Organic Chemistry Tutor"
      }
     },
     "refresh": "mad2104.3_5",
     "img": "media/lesson-mad2104-3-5.jpg",
     "imgAlt": "nested brass boxes each holding a smaller box, five visible"
    }
   ]
  },
  {
   "id": "counting",
   "title": "Counting",
   "lanes": [
    "S",
    "A"
   ],
   "sum": "How many ways can something happen? Counting tells you how many test cases you need, how many passwords are possible, and how likely things are.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "How many ways can something happen? Counting tells you how many test cases you need, how many passwords are possible, and how likely things are."
     ]
    }
   ],
   "terms": [
    [
     "Product rule",
     "Multiply the options of each independent choice."
    ],
    [
     "Sum rule",
     "Add the options of non-overlapping groups."
    ],
    [
     "Permutation",
     "An ordered arrangement."
    ],
    [
     "Combination",
     "A selection where order does not matter."
    ],
    [
     "Binomial coefficient",
     "C(n, k): the number of ways to choose k from n."
    ],
    [
     "Pascal's triangle",
     "A triangle where each number is the sum of two above."
    ],
    [
     "Inclusion-exclusion",
     "Count a union by adding sizes and correcting for overlaps."
    ],
    [
     "Overlap",
     "Items that belong to more than one set."
    ],
    [
     "Pigeonhole principle",
     "More items than boxes means some box has two."
    ],
    [
     "Collision",
     "Two different inputs giving the same hash."
    ]
   ],
   "fde": "Counting combinations tells you honestly how many cases exist, and why you need to choose which ones to test.",
   "res": [
    {
     "t": "MIT 6.1200J · Lecture 16: Counting Techniques",
     "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture16-2024apr11_mp4/",
     "s": "MIT OpenCourseWare 6.1200J",
     "tag": "Free"
    },
    {
     "t": "MIT 6.1200J · Lecture 17: More Counting Techniques",
     "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture17-2024apr16_mp4/",
     "s": "MIT OpenCourseWare 6.1200J",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "a": 3,
     "q": "5 shirts and 3 hats. How many outfits with one of each?",
     "o": [
      "8",
      "5",
      "3",
      "15"
     ],
     "why": "5 × 3."
    },
    {
     "a": 0,
     "q": "P(4, 2) is",
     "o": [
      "12",
      "6",
      "8",
      "16"
     ],
     "why": "4 × 3."
    },
    {
     "a": 1,
     "q": "C(5, 2) is",
     "o": [
      "25",
      "10",
      "20",
      "5"
     ],
     "why": "5 × 4 ÷ 2."
    },
    {
     "a": 2,
     "q": "|A| = 30, |B| = 20, |A ∩ B| = 10. |A ∪ B| is",
     "o": [
      "60",
      "20",
      "40",
      "50"
     ],
     "why": "30 + 20 − 10."
    },
    {
     "a": 3,
     "q": "13 people, 12 months. At least",
     "o": [
      "everyone is different",
      "none share",
      "3 share",
      "2 share a month"
     ],
     "why": "13 > 12."
    }
   ],
   "teach": "In your own words: when do you add counts and when do you multiply?",
   "lessons": [
    {
     "id": "4-1",
     "t": "Basic counting rules",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Counting",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "A client's agent has 3 greeting styles, 4 tones and 2 languages. How many different message setups must you test? Counting rules answer in one multiplication.",
     "learn": [
      {
       "h": "Product rule",
       "p": [
        "If one choice has m options and a second has n options, together there are m × n ways. It works for any number of independent choices."
       ],
       "ex": "3 styles × 4 tones × 2 languages = 24."
      },
      {
       "h": "Sum rule",
       "p": [
        "If you pick from one group or another, and they do not overlap, add the counts. 3 email templates or 4 chat templates gives 7 choices."
       ]
      },
      {
       "h": "Watch for overlaps and order",
       "p": [
        "If groups overlap, subtract the overlap (see lesson 4-4). If order matters, count each order. A 3-digit PIN has 10 × 10 × 10 = 1000 options."
       ]
      }
     ],
     "worked": {
      "setup": "A PIN has 3 digits, each 0 to 9. How many PINs?",
      "steps": [
       {
        "do": "Choices per digit.",
        "why": "10."
       },
       {
        "do": "Multiply.",
        "why": "10 × 10 × 10."
       }
      ],
      "result": "Answer: 1000."
     },
     "turn": {
      "q": "3 styles, 4 tones, 2 languages. How many combinations? Type the number.",
      "a": [
       "24"
      ],
      "hint": "Multiply them.",
      "sol": "3 × 4 × 2 = 24."
     },
     "field": {
      "client": "Sizing a test plan",
      "ask": "Counting combinations tells you honestly how many cases exist, and why you need to choose which ones to test."
     },
     "explain": "In your own words: when do you add counts and when do you multiply?",
     "quiz": [
      {
       "a": 3,
       "q": "5 shirts and 3 hats. How many outfits with one of each?",
       "o": [
        "8",
        "5",
        "3",
        "15"
       ],
       "why": "5 × 3."
      },
      {
       "a": 0,
       "q": "A lock has 4 digits (0–9). How many codes?",
       "o": [
        "10,000",
        "40",
        "1,000",
        "9,999"
       ],
       "why": "10^4."
      },
      {
       "a": 1,
       "q": "You can pick 4 red or 3 blue items (not both). Choices?",
       "o": [
        "43",
        "7",
        "12",
        "1"
       ],
       "why": "Sum rule."
      },
      {
       "a": 2,
       "q": "Binary strings of length 5",
       "o": [
        "25",
        "5",
        "32",
        "10"
       ],
       "why": "2^5."
      },
      {
       "a": 3,
       "q": "The product rule applies when",
       "o": [
        "groups overlap",
        "only one choice exists",
        "order is ignored",
        "choices are made one after another"
       ],
       "why": "Each stage has its own options."
      }
     ],
     "cards": [
      [
       "Product rule",
       "Multiply the options of each independent choice."
      ],
      [
       "Sum rule",
       "Add the options of non-overlapping groups."
      ]
     ],
     "best": {
      "t": "MIT 6.1200J · Lecture 16: Counting Techniques",
      "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture16-2024apr11_mp4/",
      "by": "MIT OpenCourseWare 6.1200J",
      "tag": "Free",
      "s": "Exact lecture matched by title. Not watched in full."
     },
     "refresh": "mad2104.4_1",
     "img": "media/lesson-mad2104-4-1.jpg",
     "imgAlt": "three brass combination dials on a walnut panel in a row"
    },
    {
     "id": "4-2",
     "t": "Permutations and combinations",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Counting",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "A client wants to pick 3 customers from 10 for a pilot. Does the order they are picked in matter? If not, you are counting combinations, and there are far fewer than permutations.",
     "learn": [
      {
       "h": "Permutations: order matters",
       "p": [
        "The number of ways to line up r items out of n is P(n, r) = n × (n−1) × ... × (n−r+1). P(5, 2) = 5 × 4 = 20. Lining up all n gives n!."
       ]
      },
      {
       "h": "Combinations: order does not matter",
       "p": [
        "C(n, r) = P(n, r) ÷ r!. C(5, 2) = 20 ÷ 2 = 10. Divide by r! because each group was counted in every order."
       ],
       "ex": "Picking a team of 3 from 10: C(10, 3) = 120."
      },
      {
       "h": "Ask one question",
       "p": [
        "Does swapping two picks create a different outcome? Yes means permutation. No means combination."
       ]
      }
     ],
     "worked": {
      "setup": "How many ways to choose 2 people from 5?",
      "steps": [
       {
        "do": "Order irrelevant.",
        "why": "So combinations."
       },
       {
        "do": "P(5,2).",
        "why": "20."
       },
       {
        "do": "Divide by 2!.",
        "why": "10."
       }
      ],
      "result": "Answer: 10."
     },
     "turn": {
      "q": "Compute C(6, 2). Type the number.",
      "a": [
       "15"
      ],
      "hint": "P(6,2) = 30, then divide by 2.",
      "sol": "30 ÷ 2 = 15."
     },
     "field": {
      "client": "Choosing samples and pilot groups",
      "ask": "Pilot groups and test samples are usually combinations. Quote how many are possible so clients see the real size."
     },
     "explain": "In your own words: why do we divide by r! when order does not matter?",
     "quiz": [
      {
       "a": 0,
       "q": "P(4, 2) is",
       "o": [
        "12",
        "6",
        "8",
        "16"
       ],
       "why": "4 × 3."
      },
      {
       "a": 1,
       "q": "C(4, 2) is",
       "o": [
        "4",
        "6",
        "12",
        "8"
       ],
       "why": "12 ÷ 2."
      },
      {
       "a": 2,
       "q": "The number of ways to arrange 3 books is",
       "o": [
        "9",
        "12",
        "6",
        "3"
       ],
       "why": "3! = 6."
      },
      {
       "a": 3,
       "q": "Choosing a committee of 3 from 8 is a",
       "o": [
        "permutation",
        "sum rule",
        "power set",
        "combination"
       ],
       "why": "Order does not matter."
      },
      {
       "a": 0,
       "q": "Assigning president, secretary, treasurer from 5 is a",
       "o": [
        "permutation",
        "combination",
        "subset",
        "sequence"
       ],
       "why": "Roles differ, so order matters."
      }
     ],
     "cards": [
      [
       "Permutation",
       "An ordered arrangement."
      ],
      [
       "Combination",
       "A selection where order does not matter."
      ]
     ],
     "best": {
      "t": "MIT 6.1200J · Lecture 16: Counting Techniques",
      "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture16-2024apr11_mp4/",
      "by": "MIT OpenCourseWare 6.1200J",
      "tag": "Free",
      "s": "Exact lecture matched by title. Not watched in full.",
      "yt": {
       "id": "XJnIdRXUi7A",
       "t": "Permutations and Combinations Tutorial",
       "by": "The Organic Chemistry Tutor"
      }
     },
     "refresh": "mad2104.4_2",
     "img": "media/lesson-mad2104-4-2.jpg",
     "imgAlt": "five brass tokens arranged on green felt, a second row nearby in a different order"
    },
    {
     "id": "4-3",
     "t": "Binomial coefficients and Pascal's triangle",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Counting",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "A model has 5 yes/no switches. How many setups have exactly 2 switches on? That is C(5, 2) = 10, a binomial coefficient, and it also shows up when you expand (x + y)^5.",
     "learn": [
      {
       "h": "What C(n, k) means",
       "p": [
        "C(n, k) counts the ways to pick k items from n. It is also called \"n choose k\" or a binomial coefficient."
       ]
      },
      {
       "h": "Pascal's triangle",
       "p": [
        "Each number is the sum of the two above it: 1; 1 1; 1 2 1; 1 3 3 1; 1 4 6 4 1. Row n holds C(n, 0), ..., C(n, n)."
       ],
       "ex": "Row 4: 1, 4, 6, 4, 1."
      },
      {
       "h": "Binomial theorem",
       "p": [
        "The coefficients in (x + y)^n are row n of the triangle. (x + y)^3 = x³ + 3x²y + 3xy² + y³. Each row sums to 2^n, the count of all subsets."
       ]
      }
     ],
     "worked": {
      "setup": "Expand (x + y)^2.",
      "steps": [
       {
        "do": "Use row 2.",
        "why": "1, 2, 1."
       },
       {
        "do": "Attach powers.",
        "why": "x², xy, y²."
       }
      ],
      "result": "Answer: x² + 2xy + y²."
     },
     "turn": {
      "q": "In (x + y)^3, what is the coefficient of x²y? Type the number.",
      "a": [
       "3"
      ],
      "hint": "Look at row 3 of the triangle.",
      "sol": "Row 3 is 1, 3, 3, 1."
     },
     "field": {
      "client": "Counting configurations",
      "ask": "How many setups have exactly k flags on is a binomial coefficient, a common size estimate for config testing."
     },
     "explain": "In your own words: why does row n of Pascal's triangle sum to 2^n?",
     "quiz": [
      {
       "a": 1,
       "q": "C(5, 2) is",
       "o": [
        "25",
        "10",
        "20",
        "5"
       ],
       "why": "5 × 4 ÷ 2."
      },
      {
       "a": 2,
       "q": "Row 4 of Pascal's triangle sums to",
       "o": [
        "10",
        "24",
        "16",
        "8"
       ],
       "why": "2^4."
      },
      {
       "a": 3,
       "q": "C(n, 0) always equals",
       "o": [
        "n",
        "0",
        "n!",
        "1"
       ],
       "why": "There is one way to choose nothing."
      },
      {
       "a": 0,
       "q": "C(6, 2) equals",
       "o": [
        "C(6, 4)",
        "C(6, 3)",
        "C(6, 1)",
        "C(6, 6)"
       ],
       "why": "Choosing 2 to take is choosing 4 to leave."
      },
      {
       "a": 1,
       "q": "The coefficient of xy² in (x + y)^3 is",
       "o": [
        "6",
        "3",
        "1",
        "2"
       ],
       "why": "Row 3: 1, 3, 3, 1."
      }
     ],
     "cards": [
      [
       "Binomial coefficient",
       "C(n, k): the number of ways to choose k from n."
      ],
      [
       "Pascal's triangle",
       "A triangle where each number is the sum of two above."
      ]
     ],
     "best": {
      "t": "MIT 6.1200J · Lecture 17: More Counting Techniques",
      "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture17-2024apr16_mp4/",
      "by": "MIT OpenCourseWare 6.1200J",
      "tag": "Free",
      "s": "Exact lecture matched by title. Not watched in full.",
      "yt": {
       "id": "XMriWTvPXHI",
       "t": "The mathematical secrets of Pascal's triangle",
       "by": "TED-Ed"
      }
     },
     "refresh": "mad2104.4_3",
     "img": "media/lesson-mad2104-4-3.jpg",
     "imgAlt": "a pyramid of brass coins in rows increasing by one, five rows"
    },
    {
     "id": "4-4",
     "t": "Inclusion-exclusion",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Counting",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "Of 100 users, 60 used feature A, 50 used feature B, and 20 used both. How many used neither? Adding 60 + 50 double-counts the 20. Inclusion-exclusion fixes the count.",
     "learn": [
      {
       "h": "Two sets",
       "p": [
        "|A ∪ B| = |A| + |B| − |A ∩ B|. Add both sizes, then remove the overlap that got counted twice."
       ],
       "ex": "60 + 50 − 20 = 90 users used at least one."
      },
      {
       "h": "Three sets",
       "p": [
        "|A ∪ B ∪ C| = |A| + |B| + |C| − |A∩B| − |A∩C| − |B∩C| + |A∩B∩C|. Subtract the pairs, then add back the triple that got subtracted too far."
       ]
      },
      {
       "h": "Use it for \"neither\"",
       "p": [
        "Count everyone in the union, then subtract from the total: 100 − 90 = 10 used neither."
       ]
      }
     ],
     "worked": {
      "setup": "A = 12, B = 8, both = 5. How many are in A or B?",
      "steps": [
       {
        "do": "Add.",
        "why": "12 + 8 = 20."
       },
       {
        "do": "Subtract the overlap.",
        "why": "20 − 5 = 15."
       }
      ],
      "result": "Answer: 15."
     },
     "turn": {
      "q": "100 users, 60 used A, 50 used B, 20 used both. How many used neither? Type the number.",
      "a": [
       "10"
      ],
      "hint": "Union first, then subtract from 100.",
      "sol": "Union is 90, so 100 − 90 = 10."
     },
     "field": {
      "client": "Honest user and segment counts",
      "ask": "Overlapping segments inflate reports. Inclusion-exclusion gives the true number of distinct people."
     },
     "explain": "In your own words: why do we add back the triple intersection with three sets?",
     "quiz": [
      {
       "a": 2,
       "q": "|A| = 30, |B| = 20, |A ∩ B| = 10. |A ∪ B| is",
       "o": [
        "60",
        "20",
        "40",
        "50"
       ],
       "why": "30 + 20 − 10."
      },
      {
       "a": 3,
       "q": "Why subtract the overlap?",
       "o": [
        "it is zero",
        "it is an error",
        "it is the total",
        "it was counted twice"
       ],
       "why": "Both sets counted it."
      },
      {
       "a": 0,
       "q": "With 3 sets, the triple overlap is",
       "o": [
        "added back",
        "ignored",
        "subtracted twice",
        "doubled"
       ],
       "why": "It was subtracted too many times."
      },
      {
       "a": 1,
       "q": "50 people, 30 in A, 25 in B, 10 in both. Neither?",
       "o": [
        "20",
        "5",
        "10",
        "15"
       ],
       "why": "Union is 45, neither is 5."
      },
      {
       "a": 2,
       "q": "When A and B do not overlap, |A ∪ B| is",
       "o": [
        "|A| × |B|",
        "0",
        "|A| + |B|",
        "|A| − |B|"
       ],
       "why": "The overlap is 0."
      }
     ],
     "cards": [
      [
       "Inclusion-exclusion",
       "Count a union by adding sizes and correcting for overlaps."
      ],
      [
       "Overlap",
       "Items that belong to more than one set."
      ]
     ],
     "best": {
      "t": "MIT 6.1200J · Lecture 17: More Counting Techniques",
      "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture17-2024apr16_mp4/",
      "by": "MIT OpenCourseWare 6.1200J",
      "tag": "Free",
      "s": "Nearest lecture by title; the topic may start partway in.",
      "yt": {
       "id": "51-b2mgZVNY",
       "t": "Inclusion-Exclusion Example",
       "by": "MIT OpenCourseWare"
      }
     },
     "refresh": "mad2104.4_4",
     "img": "media/lesson-mad2104-4-4.jpg",
     "imgAlt": "two overlapping brass rings on parchment with marbles in each ring and in the overlap"
    },
    {
     "id": "4-5",
     "t": "The pigeonhole principle",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Counting",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "A client's system makes 1,000,000 hash codes of 16 bits. There are only 65,536 possible codes. Without computing anything you know some codes must repeat. That certainty is the pigeonhole principle.",
     "learn": [
      {
       "h": "The idea",
       "p": [
        "If you put more than n items into n boxes, at least one box holds two or more. 13 people and 12 months means two share a birth month."
       ]
      },
      {
       "h": "The general form",
       "p": [
        "With N items and k boxes, some box holds at least ⌈N ÷ k⌉ items. 25 items in 8 boxes forces a box with at least 4."
       ],
       "ex": "25 ÷ 8 = 3.1, round up to 4."
      },
      {
       "h": "A trick for proofs",
       "p": [
        "Decide what the boxes and the items are, then count. The principle proves something must exist without finding it."
       ]
      }
     ],
     "worked": {
      "setup": "How many socks must you pull from a drawer with 3 colors to guarantee a matching pair?",
      "steps": [
       {
        "do": "Worst case.",
        "why": "One of each color, 3 socks."
       },
       {
        "do": "The next one.",
        "why": "Must match a color."
       }
      ],
      "result": "Answer: 4."
     },
     "turn": {
      "q": "Same drawer: 3 colors. Minimum socks pulled to guarantee a pair? Type the number.",
      "a": [
       "4"
      ],
      "hint": "Think of the worst luck.",
      "sol": "3 different, then the 4th must match."
     },
     "field": {
      "client": "Hash collisions and capacity",
      "ask": "Pigeonhole is why any hash or short id will eventually collide, which is why clients need collision handling."
     },
     "explain": "In your own words: why can the pigeonhole principle prove something exists without finding it?",
     "quiz": [
      {
       "a": 3,
       "q": "13 people, 12 months. At least",
       "o": [
        "everyone is different",
        "none share",
        "3 share",
        "2 share a month"
       ],
       "why": "13 > 12."
      },
      {
       "a": 0,
       "q": "20 items in 6 boxes. Some box has at least",
       "o": [
        "4",
        "3",
        "5",
        "6"
       ],
       "why": "20 ÷ 6 = 3.33, rounded up."
      },
      {
       "a": 1,
       "q": "A 16-bit hash has",
       "o": [
        "1,000 values",
        "65,536 values",
        "16 values",
        "256 values"
       ],
       "why": "2^16."
      },
      {
       "a": 2,
       "q": "Pigeonhole proves",
       "o": [
        "how often",
        "nothing",
        "something must repeat",
        "what repeats"
       ],
       "why": "Existence, not location."
      },
      {
       "a": 3,
       "q": "5 items in 5 boxes can all be in different boxes?",
       "o": [
        "No",
        "Never",
        "Only if ordered",
        "Yes"
       ],
       "why": "Not more than boxes, so no repeat is forced."
      }
     ],
     "cards": [
      [
       "Pigeonhole principle",
       "More items than boxes means some box has two."
      ],
      [
       "Collision",
       "Two different inputs giving the same hash."
      ]
     ],
     "best": {
      "t": "MIT 6.1200J · Lecture 17: More Counting Techniques",
      "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture17-2024apr16_mp4/",
      "by": "MIT OpenCourseWare 6.1200J",
      "tag": "Free",
      "s": "Nearest lecture by title; the topic may start partway in.",
      "yt": {
       "id": "4Dz4vNUxnZM",
       "t": "3.5.1 The Pigeonhole Principle: Video",
       "by": "MIT OpenCourseWare"
      }
     },
     "refresh": "mad2104.4_5",
     "img": "media/lesson-mad2104-4-5.jpg",
     "imgAlt": "a wooden pigeonhole cabinet with twelve slots and thirteen brass tokens, one slot holding two"
    }
   ]
  },
  {
   "id": "numprob",
   "title": "Number theory and probability",
   "lanes": [
    "S",
    "A"
   ],
   "sum": "Remainders, the idea behind encryption, and how to measure chance. Modular math is the clock arithmetic of computing, and probability is the base of every model's output.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Remainders, the idea behind encryption, and how to measure chance. Modular math is the clock arithmetic of computing, and probability is the base of every model's output."
     ]
    }
   ],
   "terms": [
    [
     "Modulo",
     "The remainder after division."
    ],
    [
     "gcd",
     "The greatest common divisor of two numbers."
    ],
    [
     "Public key",
     "Shared openly; used to lock a message."
    ],
    [
     "Private key",
     "Kept secret; used to unlock a message."
    ],
    [
     "Probability",
     "How likely an event is, from 0 to 1."
    ],
    [
     "Expected value",
     "The average result over many repetitions."
    ]
   ],
   "fde": "Checksums, hash buckets and round-robin scheduling all use remainders.",
   "res": [
    {
     "t": "MIT 6.1200J · Lecture 8: Divisibility",
     "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture08-2024mar05_mp4/",
     "s": "MIT OpenCourseWare 6.1200J",
     "tag": "Free"
    },
    {
     "t": "MIT 6.1200J · Lecture 10: Cryptography",
     "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture10-2024mar14_mp4/",
     "s": "MIT OpenCourseWare 6.1200J",
     "tag": "Free"
    },
    {
     "t": "MIT 6.1200J · Lecture 18: Probability",
     "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture18-2024apr23_mp4/",
     "s": "MIT OpenCourseWare 6.1200J",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "a": 0,
     "q": "17 mod 5 is",
     "o": [
      "2",
      "3",
      "1",
      "4"
     ],
     "why": "17 = 3 × 5 + 2."
    },
    {
     "a": 1,
     "q": "Public-key crypto relies on",
     "o": [
      "random luck",
      "a problem easy one way and hard the other",
      "secret algorithms",
      "long passwords only"
     ],
     "why": "That asymmetry is the whole idea."
    },
    {
     "a": 2,
     "q": "A fair coin lands heads. Probability?",
     "o": [
      "1",
      "2",
      "1/2",
      "1/4"
     ],
     "why": "One of two."
    }
   ],
   "teach": "In your own words: how is mod arithmetic like reading a clock?",
   "lessons": [
    {
     "id": "5-1",
     "t": "Divisibility and modular arithmetic",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Number theory",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "A client's invoice system needs a check digit so typos are caught. The trick is remainders: add up the digits, divide, keep what is left. That is modular arithmetic, the same logic as a 12-hour clock.",
     "learn": [
      {
       "h": "Divisibility",
       "p": [
        "a divides b (written a | b) if b = a × k for some whole number k. 3 | 12 but 5 does not divide 12. The <b>gcd</b> is the biggest number dividing both inputs: gcd(12, 18) = 6."
       ]
      },
      {
       "h": "Remainders",
       "p": [
        "a mod n is the remainder after dividing a by n. 17 mod 5 = 2 because 17 = 3 × 5 + 2. Two numbers are <b>congruent</b> mod n (a ≡ b) if they have the same remainder."
       ],
       "ex": "A clock: 15:00 is 3 o'clock, since 15 mod 12 = 3."
      },
      {
       "h": "Arithmetic still works",
       "p": [
        "(a + b) mod n = ((a mod n) + (b mod n)) mod n, and the same for multiplication. You can shrink numbers before you combine them."
       ]
      }
     ],
     "worked": {
      "setup": "What is 100 mod 7?",
      "steps": [
       {
        "do": "Largest multiple of 7 below 100.",
        "why": "98."
       },
       {
        "do": "Subtract.",
        "why": "100 − 98 = 2."
       }
      ],
      "result": "Answer: 2."
     },
     "turn": {
      "q": "Compute 100 mod 7. Type the number.",
      "a": [
       "2"
      ],
      "hint": "7 × 14 = 98.",
      "sol": "100 − 98 = 2."
     },
     "field": {
      "client": "Check digits and hashing",
      "ask": "Checksums, hash buckets and round-robin scheduling all use remainders."
     },
     "explain": "In your own words: how is mod arithmetic like reading a clock?",
     "quiz": [
      {
       "a": 0,
       "q": "17 mod 5 is",
       "o": [
        "2",
        "3",
        "1",
        "4"
       ],
       "why": "17 = 3 × 5 + 2."
      },
      {
       "a": 1,
       "q": "gcd(12, 18) is",
       "o": [
        "2",
        "6",
        "3",
        "12"
       ],
       "why": "Largest shared divisor."
      },
      {
       "a": 2,
       "q": "Is 7 ≡ 2 (mod 5)?",
       "o": [
        "Only if 7 > 2",
        "Undefined",
        "Yes",
        "No"
       ],
       "why": "Both leave remainder 2."
      },
      {
       "a": 3,
       "q": "(8 + 9) mod 5 is",
       "o": [
        "3",
        "1",
        "4",
        "2"
       ],
       "why": "17 mod 5 = 2."
      },
      {
       "a": 0,
       "q": "a | b means",
       "o": [
        "b is a multiple of a",
        "a is a multiple of b",
        "a = b",
        "a > b"
       ],
       "why": "a divides b."
      }
     ],
     "cards": [
      [
       "Modulo",
       "The remainder after division."
      ],
      [
       "gcd",
       "The greatest common divisor of two numbers."
      ]
     ],
     "best": {
      "t": "MIT 6.1200J · Lecture 8: Divisibility",
      "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture08-2024mar05_mp4/",
      "by": "MIT OpenCourseWare 6.1200J",
      "tag": "Free",
      "s": "Exact lecture matched by title. Not watched in full.",
      "yt": {
       "id": "jCUOhbk1O_o",
       "t": "Quotient-Remainder Theorem and Modular Arithmetic",
       "by": "Dr. Trefor Bazett"
      }
     },
     "refresh": "mad2104.5_1",
     "img": "media/lesson-mad2104-5-1.jpg",
     "imgAlt": "a numeral-free brass clock face beside a pocket watch, hands overlapping"
    },
    {
     "id": "5-2",
     "t": "The idea behind cryptography",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Number theory",
     "lanes": [
      "S"
     ],
     "mins": 30,
     "why": "A client asks whether you can encrypt data between your agent and their system. You will use a trusted library, but you should understand why a tiny change in the numbers makes it hard to break. This lesson explains the idea with a toy example, not real security.",
     "learn": [
      {
       "h": "Hard one way, easy the other",
       "p": [
        "Public-key cryptography relies on a math problem that is easy to do but hard to undo. Multiplying two big primes is easy; finding them from the product is very hard."
       ]
      },
      {
       "h": "A toy RSA",
       "p": [
        "Pick primes 3 and 5, so n = 15. The helper number is φ = (3−1)(5−1) = 8. Choose public e = 3 and private d = 3, because e × d = 9, and 9 mod 8 = 1. Encrypt: m^e mod n. Decrypt: c^d mod n."
       ],
       "ex": "Encrypt m = 2: 2³ = 8, 8 mod 15 = 8. Decrypt: 8³ = 512, 512 mod 15 = 2."
      },
      {
       "h": "Never roll your own",
       "p": [
        "Real systems use primes hundreds of digits long, careful padding and tested libraries. This toy only shows why the idea works."
       ]
      }
     ],
     "worked": {
      "setup": "Encrypt m = 2 with e = 3, n = 15.",
      "steps": [
       {
        "do": "Raise to e.",
        "why": "2³ = 8."
       },
       {
        "do": "Take mod n.",
        "why": "8 mod 15 = 8."
       }
      ],
      "result": "Answer: ciphertext 8."
     },
     "turn": {
      "q": "Encrypt m = 2 with e = 3 and n = 15. Type the ciphertext.",
      "a": [
       "8"
      ],
      "hint": "2³ first.",
      "sol": "2³ = 8 and 8 mod 15 = 8."
     },
     "field": {
      "client": "Explaining security choices to clients",
      "ask": "You will not invent crypto, but you will explain why key size and standard libraries matter."
     },
     "explain": "In your own words: why can you share the public key but not the private key?",
     "quiz": [
      {
       "a": 1,
       "q": "Public-key crypto relies on",
       "o": [
        "random luck",
        "a problem easy one way and hard the other",
        "secret algorithms",
        "long passwords only"
       ],
       "why": "That asymmetry is the whole idea."
      },
      {
       "a": 2,
       "q": "In the toy example n equals",
       "o": [
        "3",
        "5",
        "15",
        "8"
       ],
       "why": "3 × 5."
      },
      {
       "a": 3,
       "q": "Why not write your own encryption?",
       "o": [
        "It is illegal",
        "It is slower",
        "It uses mod",
        "Subtle mistakes break security"
       ],
       "why": "Experts review standard libraries for a reason."
      },
      {
       "a": 0,
       "q": "Decryption in toy RSA uses",
       "o": [
        "c^d mod n",
        "m^e mod n",
        "c × d",
        "n mod c"
       ],
       "why": "Raise the ciphertext to d."
      },
      {
       "a": 1,
       "q": "A real RSA modulus is",
       "o": [
        "zero",
        "hundreds of digits",
        "two digits",
        "one digit"
       ],
       "why": "Big numbers resist factoring."
      }
     ],
     "cards": [
      [
       "Public key",
       "Shared openly; used to lock a message."
      ],
      [
       "Private key",
       "Kept secret; used to unlock a message."
      ]
     ],
     "best": {
      "t": "MIT 6.1200J · Lecture 10: Cryptography",
      "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture10-2024mar14_mp4/",
      "by": "MIT OpenCourseWare 6.1200J",
      "tag": "Free",
      "s": "Exact lecture matched by title. Not watched in full."
     },
     "refresh": "mad2104.5_2",
     "img": "media/lesson-mad2104-5-2.jpg",
     "imgAlt": "an antique brass padlock with a matching key on velvet, keyhole glinting"
    },
    {
     "id": "5-3",
     "t": "Discrete probability",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Probability",
     "lanes": [
      "S"
     ],
     "mins": 30,
     "why": "A client asks how likely it is that your agent answers wrong twice in a row. You need to turn \"seems unlikely\" into a number. Discrete probability does that for finite, countable outcomes.",
     "learn": [
      {
       "h": "Probability as a ratio",
       "p": [
        "If all outcomes are equally likely, <b>probability</b> = favorable outcomes ÷ total outcomes. Rolling a 7 with two dice: 6 of 36 combos, so 1/6."
       ],
       "ex": "Two heads in two flips: 1 of 4 outcomes, so 1/4."
      },
      {
       "h": "Independent events multiply",
       "p": [
        "If events do not affect each other, P(A and B) = P(A) × P(B). Two wrong answers of 10% each in a row: 0.1 × 0.1 = 0.01."
       ]
      },
      {
       "h": "Expected value",
       "p": [
        "The <b>expected value</b> is the average over many tries: add each outcome times its probability. A fair die has expected value (1+2+3+4+5+6)/6 = 3.5."
       ]
      }
     ],
     "worked": {
      "setup": "What is the probability of two heads in two flips?",
      "steps": [
       {
        "do": "Count outcomes.",
        "why": "HH, HT, TH, TT = 4."
       },
       {
        "do": "Favorable.",
        "why": "Only HH."
       }
      ],
      "result": "Answer: 1/4."
     },
     "turn": {
      "q": "Probability of rolling a 7 with two dice, as a fraction. Type it like 1/6.",
      "a": [
       "1/6"
      ],
      "hint": "Count pairs that sum to 7.",
      "sol": "(1,6),(2,5),(3,4),(4,3),(5,2),(6,1) = 6 of 36."
     },
     "field": {
      "client": "Quantifying reliability",
      "ask": "\"The agent fails 2% of the time\" becomes a statement about how many failures to expect across 1,000 calls."
     },
     "explain": "In your own words: why do independent events multiply?",
     "quiz": [
      {
       "a": 2,
       "q": "A fair coin lands heads. Probability?",
       "o": [
        "1",
        "2",
        "1/2",
        "1/4"
       ],
       "why": "One of two."
      },
      {
       "a": 3,
       "q": "Two independent 10% failures in a row",
       "o": [
        "20%",
        "10%",
        "0.1%",
        "1%"
       ],
       "why": "0.1 × 0.1."
      },
      {
       "a": 0,
       "q": "Expected value of a fair die",
       "o": [
        "3.5",
        "3",
        "4",
        "6"
       ],
       "why": "Average of 1 to 6."
      },
      {
       "a": 1,
       "q": "A probability is always between",
       "o": [
        "1 and 10",
        "0 and 1",
        "−1 and 1",
        "0 and 100"
       ],
       "why": "Impossible is 0, certain is 1."
      },
      {
       "a": 2,
       "q": "P(not A) equals",
       "o": [
        "−P(A)",
        "P(A)²",
        "1 − P(A)",
        "P(A)"
       ],
       "why": "The two cases cover everything."
      }
     ],
     "cards": [
      [
       "Probability",
       "How likely an event is, from 0 to 1."
      ],
      [
       "Expected value",
       "The average result over many repetitions."
      ]
     ],
     "best": {
      "t": "MIT 6.1200J · Lecture 18: Probability",
      "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture18-2024apr23_mp4/",
      "by": "MIT OpenCourseWare 6.1200J",
      "tag": "Free",
      "s": "Exact lecture matched by title. Not watched in full.",
      "yt": {
       "id": "mrCxwEZ_22o",
       "t": "Introduction to discrete probability distributions",
       "by": "Khan Academy"
      }
     },
     "refresh": "mad2104.5_3",
     "img": "media/lesson-mad2104-5-3.jpg",
     "imgAlt": "two brass dice on green felt, soft lamp shadows"
    }
   ]
  },
  {
   "id": "matrix",
   "title": "Vectors & Matrices",
   "lanes": [
    "A"
   ],
   "sum": "Lists of numbers (vectors) and tables of numbers (matrices): how to add, scale and multiply them, and why every AI model and every graph can be stored and computed this way.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Lists of numbers (vectors) and tables of numbers (matrices): how to add, scale and multiply them, and why every AI model and every graph can be stored and computed this way."
     ]
    }
   ],
   "terms": [
    [
     "Vector",
     "An ordered list of numbers."
    ],
    [
     "Dot product",
     "Multiply matching positions and add the results into one number."
    ],
    [
     "Matrix",
     "A rectangular table of numbers."
    ],
    [
     "Shape",
     "Rows × columns, in that order."
    ],
    [
     "Transpose",
     "The matrix with rows and columns swapped."
    ],
    [
     "Matrix product",
     "Each cell is the dot product of a row of the first matrix with a column of the second."
    ],
    [
     "Identity matrix",
     "Ones on the diagonal and zeros elsewhere. It leaves a matrix unchanged."
    ],
    [
     "Adjacency matrix",
     "A table with a 1 where an arrow goes from the row state to the column state."
    ]
   ],
   "fde": "Embeddings are vectors, tables are matrices and a model layer is a matrix multiplication. Know the shapes and you can debug most model-code errors.",
   "res": [
    {
     "t": "3Blue1Brown · Lesson page: Vectors",
     "u": "https://www.3blue1brown.com/lessons/vectors/",
     "s": "3Blue1Brown",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "a": 1,
     "q": "(1, 2, 3) + (4, 0, −1) equals",
     "o": [
      "(4, 0, −3)",
      "(5, 2, 2)",
      "(5, 2, 4)",
      "(3, 2, 2)"
     ],
     "why": "Add matching positions: 1+4, 2+0, 3+(−1)."
    },
    {
     "a": 2,
     "q": "A table with 3 rows and 2 columns has shape",
     "o": [
      "3 + 2",
      "6 × 1",
      "3 × 2",
      "2 × 3"
     ],
     "why": "Shape is rows × columns."
    },
    {
     "a": 3,
     "q": "A (2 × 3) matrix times a (3 × 4) matrix has shape",
     "o": [
      "3 × 3",
      "2 × 3",
      "4 × 2",
      "2 × 4"
     ],
     "why": "Outer numbers stay, inner numbers match and vanish."
    },
    {
     "a": 0,
     "q": "A 1 in row i, column j of an adjacency matrix means",
     "o": [
      "an arrow from i to j",
      "an arrow from j to i",
      "i and j are the same state",
      "a state with no arrows"
     ],
     "why": "Rows are starting states, columns are ending states."
    }
   ],
   "teach": "Explain to a client how an AI finds a \"similar\" document, using the word vector and dot product, in 5 sentences.",
   "lessons": [
    {
     "id": "6-1",
     "t": "Vectors and the dot product",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Vectors",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "A client has 5,000 support tickets and wants \"find the ones most like this one.\" An AI turns each ticket into a list of numbers. Finding a similar ticket is then arithmetic on those lists, and the key operation is the dot product.",
     "learn": [
      {
       "h": "A vector is an ordered list of numbers",
       "p": [
        "A <b>vector</b> is an ordered list of numbers, like (2, 3). The order matters: (2, 3) is not (3, 2). The count of numbers is its <b>dimension</b>. An AI embedding is a vector with hundreds of numbers."
       ]
      },
      {
       "h": "Add and scale",
       "p": [
        "To <b>add</b> vectors, add matching positions: (1, 2) + (3, 4) = (4, 6). To <b>scale</b> a vector, multiply every position by one number: 3 · (1, 2) = (3, 6). You can only add vectors of the same dimension."
       ]
      },
      {
       "h": "The dot product",
       "p": [
        "The <b>dot product</b> multiplies matching positions and adds the results into one number: (1, 2, 3) · (4, 5, 6) = 4 + 10 + 18 = 32. A big result means the vectors point the same way. A result of 0 means they are perpendicular, with nothing in common."
       ],
       "ex": "Similarity search in AI is a dot product between a question vector and every stored vector. The biggest result wins."
      }
     ],
     "worked": {
      "setup": "Find (2, 1, 3) · (1, 4, 0).",
      "steps": [
       {
        "do": "Multiply matching positions.",
        "why": "2·1 = 2, 1·4 = 4, 3·0 = 0."
       },
       {
        "do": "Add the products.",
        "why": "2 + 4 + 0 = 6."
       }
      ],
      "result": "Answer: 6, a single number, not a vector."
     },
     "turn": {
      "q": "Find (2, 3) · (4, 5). Type the number.",
      "a": [
       "23"
      ],
      "hint": "Multiply matching positions, then add: 2·4 and 3·5.",
      "sol": "2·4 + 3·5 = 8 + 15 = 23."
     },
     "field": {
      "client": "Similar-ticket and document search",
      "ask": "Embeddings are vectors and search is a dot product. If you can explain that, you can explain how the client search works and why it sometimes misses."
     },
     "explain": "In your own words: why does the dot product of two vectors come out as one number and not a list?",
     "quiz": [
      {
       "a": 1,
       "q": "(1, 2, 3) + (4, 0, −1) equals",
       "o": [
        "(4, 0, −3)",
        "(5, 2, 2)",
        "(5, 2, 4)",
        "(3, 2, 2)"
       ],
       "why": "Add matching positions: 1+4, 2+0, 3+(−1)."
      },
      {
       "a": 2,
       "q": "3 · (2, −1) equals",
       "o": [
        "(6, −1)",
        "(−6, 3)",
        "(6, −3)",
        "(5, 2)"
       ],
       "why": "Multiply every position by 3."
      },
      {
       "a": 3,
       "q": "(1, 2, 3) · (4, 5, 6) equals",
       "o": [
        "(4, 10, 18)",
        "15",
        "21",
        "32"
       ],
       "why": "4 + 10 + 18 = 32. The dot product is one number."
      },
      {
       "a": 0,
       "q": "(1, 0) · (0, 1) equals 0. This means the vectors",
       "o": [
        "are perpendicular and share nothing",
        "are identical",
        "point the same way",
        "cannot be added"
       ],
       "why": "A dot product of 0 means no overlap in direction."
      },
      {
       "a": 1,
       "q": "Can you add (1, 2) and (1, 2, 3)?",
       "o": [
        "Only if scaled",
        "No, dimensions must match",
        "Yes, pad with zero automatically",
        "Yes, always"
       ],
       "why": "Matching positions must exist in both vectors."
      }
     ],
     "cards": [
      [
       "Vector",
       "An ordered list of numbers."
      ],
      [
       "Dot product",
       "Multiply matching positions and add the results into one number."
      ]
     ],
     "best": {
      "t": "3Blue1Brown · Lesson page: Vectors",
      "u": "https://www.3blue1brown.com/lessons/vectors/",
      "by": "3Blue1Brown",
      "tag": "Free",
      "s": "The matrix chapter page was not opened; this is the series start.",
      "yt": {
       "id": "fNk_zzaMoSs",
       "t": "Vectors, Chapter 1, Essence of linear algebra",
       "by": "3Blue1Brown"
      }
     },
     "refresh": "mad2104.6_1",
     "img": "media/lesson-mad2104-6-1.jpg",
     "imgAlt": "two brass arrows of different lengths lying on a walnut grid board, a small brass protractor between them"
    },
    {
     "id": "6-2",
     "t": "Matrices and basic arithmetic",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Matrices",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "A client sends a spreadsheet: 200 customers by 12 monthly totals. That is a matrix. Before any model touches it, you need to say how big it is and which operations are even allowed on it.",
     "learn": [
      {
       "h": "A matrix is a table of numbers",
       "p": [
        "A <b>matrix</b> is a rectangular table of numbers. Its <b>shape</b> is rows × columns, so a table with 3 rows and 2 columns is 3 × 2. Row first, column second, always."
       ]
      },
      {
       "h": "Add and scale again",
       "p": [
        "Add two matrices of the same shape by adding matching cells. Scale a matrix by multiplying every cell by one number. Matrices of different shapes cannot be added."
       ],
       "ex": "[[1,2],[3,4]] + [[5,6],[7,8]] = [[6,8],[10,12]]."
      },
      {
       "h": "The transpose",
       "p": [
        "The <b>transpose</b> swaps rows and columns: row 1 becomes column 1. A 2 × 3 matrix becomes 3 × 2. In data work you use it to turn \"one row per customer\" into \"one row per month.\""
       ]
      }
     ],
     "worked": {
      "setup": "A = [[1,2,3],[4,5,6]]. Find the shape of A and of its transpose.",
      "steps": [
       {
        "do": "Count rows then columns.",
        "why": "2 rows, 3 columns, so A is 2 × 3."
       },
       {
        "do": "Swap them for the transpose.",
        "why": "Rows become columns, so the transpose is 3 × 2."
       }
      ],
      "result": "A is 2 × 3 and its transpose is 3 × 2: [[1,4],[2,5],[3,6]]."
     },
     "turn": {
      "q": "A matrix has 4 rows and 5 columns. How many cells does it have? Type the number.",
      "a": [
       "20"
      ],
      "hint": "Rows times columns.",
      "sol": "4 × 5 = 20."
     },
     "field": {
      "client": "Spreadsheet and table data",
      "ask": "Every table you hand a model is a matrix. Checking shapes first catches the \"wrong number of columns\" bug before it costs a day."
     },
     "explain": "In your own words: why can you not add a 2 × 3 matrix to a 3 × 2 matrix?",
     "quiz": [
      {
       "a": 2,
       "q": "A table with 3 rows and 2 columns has shape",
       "o": [
        "3 + 2",
        "6 × 1",
        "3 × 2",
        "2 × 3"
       ],
       "why": "Shape is rows × columns."
      },
      {
       "a": 3,
       "q": "[[1,2],[3,4]] + [[5,6],[7,8]] equals",
       "o": [
        "[[5,12],[21,32]]",
        "[[6,8],[10,11]]",
        "[[1,2],[3,4],[5,6],[7,8]]",
        "[[6,8],[10,12]]"
       ],
       "why": "Add matching cells: 1+5, 2+6, 3+7, 4+8."
      },
      {
       "a": 0,
       "q": "The transpose of a 2 × 3 matrix has shape",
       "o": [
        "3 × 2",
        "2 × 3",
        "6 × 1",
        "2 × 2"
       ],
       "why": "Rows and columns swap."
      },
      {
       "a": 1,
       "q": "Can you add a 2 × 3 matrix to a 3 × 2 matrix?",
       "o": [
        "Only after scaling",
        "No, shapes must match",
        "Yes",
        "Only if all entries are positive"
       ],
       "why": "There is no matching cell for every cell."
      },
      {
       "a": 2,
       "q": "2 · [[1,0],[0,3]] equals",
       "o": [
        "[[2,0],[0,3]]",
        "[[1,0],[0,6]]",
        "[[2,0],[0,6]]",
        "[[3,0],[0,5]]"
       ],
       "why": "Scaling multiplies every cell, including the zeros."
      }
     ],
     "cards": [
      [
       "Matrix",
       "A rectangular table of numbers."
      ],
      [
       "Shape",
       "Rows × columns, in that order."
      ],
      [
       "Transpose",
       "The matrix with rows and columns swapped."
      ]
     ],
     "best": {
      "t": "3Blue1Brown · Lesson page: Vectors",
      "u": "https://www.3blue1brown.com/lessons/vectors/",
      "by": "3Blue1Brown",
      "tag": "Free",
      "s": "The matrix chapter page was not opened; this is the series start."
     },
     "refresh": "mad2104.6_2",
     "img": "media/lesson-mad2104-6-2.jpg",
     "imgAlt": "a wooden tray of small brass tiles laid out in a neat three-row, four-column grid"
    },
    {
     "id": "6-3",
     "t": "Matrix multiplication",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Matrix multiplication",
     "lanes": [
      "A"
     ],
     "mins": 30,
     "why": "A neural network layer is one matrix multiplication: inputs in, outputs out. If you cannot multiply matrices by hand once, the shape errors in real model code stay a mystery.",
     "learn": [
      {
       "h": "Row times column",
       "p": [
        "Each cell of the answer is the dot product of one <b>row</b> of the first matrix with one <b>column</b> of the second. Row i with column j gives the cell in row i, column j."
       ]
      },
      {
       "h": "The shape rule",
       "p": [
        "An (m × n) matrix times an (n × p) matrix gives an (m × p) matrix. The two inner numbers must match, and they disappear. A 2 × 3 times a 3 × 4 gives 2 × 4. A 2 × 3 times a 2 × 3 is not allowed."
       ]
      },
      {
       "h": "Order matters",
       "p": [
        "Unlike ordinary numbers, A·B is usually not B·A, and sometimes only one order is allowed. The <b>identity matrix</b> I (ones on the diagonal, zeros elsewhere) leaves a matrix unchanged: A·I = A."
       ]
      }
     ],
     "worked": {
      "setup": "Multiply [[1,2],[3,4]] by [[0,1],[1,0]].",
      "steps": [
       {
        "do": "Row 1 · column 1.",
        "why": "1·0 + 2·1 = 2."
       },
       {
        "do": "Row 1 · column 2.",
        "why": "1·1 + 2·0 = 1."
       },
       {
        "do": "Row 2 · column 1, then column 2.",
        "why": "3·0 + 4·1 = 4, and 3·1 + 4·0 = 3."
       }
      ],
      "result": "Answer: [[2,1],[4,3]]. The columns swapped."
     },
     "turn": {
      "q": "Multiply [[1,2],[3,4]] by [[0,1],[1,0]]. What is the cell in row 2, column 1? Type the number.",
      "a": [
       "4"
      ],
      "hint": "Row 2 is (3, 4). Column 1 of the second matrix is (0, 1). Take the dot product.",
      "sol": "3·0 + 4·1 = 4."
     },
     "field": {
      "client": "Debugging model shape errors",
      "ask": "\"Shapes (2,3) and (2,3) not aligned\" is this lesson. Check the inner numbers before anything else."
     },
     "explain": "In your own words: why do the inner numbers have to match, and what happens to them in the answer?",
     "quiz": [
      {
       "a": 3,
       "q": "A (2 × 3) matrix times a (3 × 4) matrix has shape",
       "o": [
        "3 × 3",
        "2 × 3",
        "4 × 2",
        "2 × 4"
       ],
       "why": "Outer numbers stay, inner numbers match and vanish."
      },
      {
       "a": 0,
       "q": "Can you multiply a (2 × 3) matrix by another (2 × 3) matrix?",
       "o": [
        "No, inner numbers 3 and 2 differ",
        "Yes, result 2 × 3",
        "Yes, result 4 × 6",
        "Only if transposed twice"
       ],
       "why": "The inner numbers must be equal."
      },
      {
       "a": 1,
       "q": "[[1,2],[3,4]] times [[1],[1]] equals",
       "o": [
        "[[10]]",
        "[[3],[7]]",
        "[[4],[6]]",
        "[[1],[1]]"
       ],
       "why": "Row 1: 1+2 = 3. Row 2: 3+4 = 7."
      },
      {
       "a": 2,
       "q": "Is A·B always equal to B·A?",
       "o": [
        "Only for 2 × 2 matrices",
        "Only for the identity",
        "No, order usually matters",
        "Yes"
       ],
       "why": "Matrix multiplication is not commutative."
      },
      {
       "a": 3,
       "q": "A·I, where I is the identity matrix, equals",
       "o": [
        "I",
        "the zero matrix",
        "the transpose of A",
        "A"
       ],
       "why": "The identity changes nothing, like multiplying a number by 1."
      }
     ],
     "cards": [
      [
       "Matrix product",
       "Each cell is the dot product of a row of the first matrix with a column of the second."
      ],
      [
       "Identity matrix",
       "Ones on the diagonal and zeros elsewhere. It leaves a matrix unchanged."
      ]
     ],
     "best": {
      "t": "3Blue1Brown · Lesson page: Vectors",
      "u": "https://www.3blue1brown.com/lessons/vectors/",
      "by": "3Blue1Brown",
      "tag": "Free",
      "s": "The matrix chapter page was not opened; this is the series start.",
      "yt": {
       "id": "XkY2DOUCWMU",
       "t": "Matrix multiplication as composition (Essence of linear algebra, chapter 4)",
       "by": "3Blue1Brown"
      }
     },
     "refresh": "mad2104.6_3",
     "img": "media/lesson-mad2104-6-3.jpg",
     "imgAlt": "two small brass grids side by side with a brass rod threaded through one row and one column of each"
    },
    {
     "id": "6-4",
     "t": "Matrices in AI and in graphs",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Matrix applications",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "Your capstone agent workflow is a set of states with arrows. Store it as a matrix and one multiplication answers \"how many two-step routes lead from here to there?\" The same idea runs a neural network layer.",
     "learn": [
      {
       "h": "A graph as a matrix",
       "p": [
        "An <b>adjacency matrix</b> has one row and one column per state. A 1 in row i, column j means an arrow from i to j. A 0 means no arrow."
       ],
       "ex": "States A, B, C with arrows A→B, A→C, B→C: rows A = (0,1,1), B = (0,0,1), C = (0,0,0)."
      },
      {
       "h": "Powers count routes",
       "p": [
        "Multiply the matrix by itself. In A·A, the cell (i, j) counts the <b>walks</b> of length 2 from i to j. A walk is a route that follows arrows and may revisit states. A·A·A counts length 3, and so on."
       ]
      },
      {
       "h": "A layer is a matrix times a vector",
       "p": [
        "A neural network layer takes an input vector, multiplies it by a <b>weight matrix</b>, and passes the result on. A layer from 3 inputs to 2 outputs uses a 2 × 3 weight matrix. Training means adjusting the numbers in that matrix."
       ]
      }
     ],
     "worked": {
      "setup": "Arrows A→B, A→C, B→C. How many 2-step walks go from A to C?",
      "steps": [
       {
        "do": "List the 2-step routes from A.",
        "why": "A→B then B→C is the only one that ends at C."
       },
       {
        "do": "Check with the matrix: row A (0,1,1) with column C (1,1,0).",
        "why": "0·1 + 1·1 + 1·0 = 1."
       }
      ],
      "result": "Answer: 1. The cell (A, C) of A·A is 1."
     },
     "turn": {
      "q": "Arrows A→B, A→C, B→C (same graph). How many 2-step walks go from A to B? Type the number.",
      "a": [
       "0"
      ],
      "hint": "You need an arrow A→X and then X→B. Does any state point to B besides A?",
      "sol": "Only A points to B, and A has no arrow to A. So 0."
     },
     "field": {
      "client": "Workflow audits and model math",
      "ask": "Counting routes through an agent workflow and reading a layer as a weight matrix are the same skill. It is how you explain both to a client."
     },
     "explain": "In your own words: what does a 1 in an adjacency matrix mean, and what does squaring the matrix count?",
     "quiz": [
      {
       "a": 0,
       "q": "A 1 in row i, column j of an adjacency matrix means",
       "o": [
        "an arrow from i to j",
        "an arrow from j to i",
        "i and j are the same state",
        "a state with no arrows"
       ],
       "why": "Rows are starting states, columns are ending states."
      },
      {
       "a": 1,
       "q": "In A·A, the cell (i, j) counts",
       "o": [
        "states that are not used",
        "walks of length 2 from i to j",
        "all walks of any length",
        "arrows from j to i"
       ],
       "why": "Each multiplication adds one step."
      },
      {
       "a": 2,
       "q": "A layer taking 3 inputs to 2 outputs uses a weight matrix of shape",
       "o": [
        "3 × 3",
        "5 × 1",
        "2 × 3",
        "3 × 2"
       ],
       "why": "Rows = outputs, columns = inputs, so (2 × 3)(3 × 1) = (2 × 1)."
      },
      {
       "a": 3,
       "q": "You store 100 document embeddings of 4 numbers each. The matrix shape is",
       "o": [
        "4 × 4",
        "400 × 1",
        "100 × 100",
        "100 × 4"
       ],
       "why": "One row per document, one column per number."
      },
      {
       "a": 0,
       "q": "Training a neural network layer mostly means",
       "o": [
        "adjusting the numbers in its weight matrix",
        "adding more rows to the input",
        "transposing the input",
        "deleting zeros"
       ],
       "why": "The weights are the learned part."
      }
     ],
     "cards": [
      [
       "Adjacency matrix",
       "A table with a 1 where an arrow goes from the row state to the column state."
      ],
      [
       "Walk",
       "A route that follows arrows and may revisit states."
      ],
      [
       "Weight matrix",
       "The table of numbers a layer multiplies its input by."
      ]
     ],
     "best": {
      "t": "3Blue1Brown · Lesson page: Vectors",
      "u": "https://www.3blue1brown.com/lessons/vectors/",
      "by": "3Blue1Brown",
      "tag": "Free",
      "s": "The matrix chapter page was not opened; this is the series start."
     },
     "refresh": "mad2104.6_4",
     "img": "media/lesson-mad2104-6-4.jpg",
     "imgAlt": "a brass peg-and-chain network on a walnut board beside a matching grid of small brass tiles"
    }
   ]
  },
  {
   "id": "graphs",
   "title": "Graphs and state machines",
   "lanes": [
    "S",
    "A"
   ],
   "sum": "Dots and lines for modeling networks, workflows and agents. Graphs are how you draw a system before you build it, and state machines show how it moves.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Dots and lines for modeling networks, workflows and agents. Graphs are how you draw a system before you build it, and state machines show how it moves."
     ]
    }
   ],
   "terms": [
    [
     "Vertex",
     "A dot in a graph."
    ],
    [
     "Edge",
     "A line (or arrow) joining two vertices."
    ],
    [
     "Isomorphic",
     "Having the same structure after renaming vertices."
    ],
    [
     "Degree sequence",
     "The list of vertex degrees."
    ],
    [
     "Tree",
     "A connected graph with no cycles."
    ],
    [
     "Leaf",
     "A tree vertex with no children."
    ],
    [
     "State machine",
     "A model of states and the allowed moves between them."
    ],
    [
     "Invariant",
     "A fact that stays true after every step."
    ]
   ],
   "fde": "Before building, FDEs draw systems as graphs: who calls what, what depends on what.",
   "res": [
    {
     "t": "MIT 6.1200J · Lecture 11: Graphs and Coloring",
     "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture11-2024mar19_mp4/",
     "s": "MIT OpenCourseWare 6.1200J",
     "tag": "Free"
    },
    {
     "t": "MIT 6.1200J · Lecture 13: Connectivity and Trees",
     "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture13-2024apr02_mp4/",
     "s": "MIT OpenCourseWare 6.1200J",
     "tag": "Free"
    },
    {
     "t": "MIT 6.1200J · Lecture 4: State Machines",
     "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture04-2024feb15_v4_mp4/",
     "s": "MIT OpenCourseWare 6.1200J",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "a": 2,
     "q": "Degree of a vertex is",
     "o": [
      "its color",
      "its label",
      "the number of edges touching it",
      "the number of vertices"
     ],
     "why": "Count edges at that vertex."
    },
    {
     "a": 3,
     "q": "Isomorphic graphs must have equal",
     "o": [
      "drawings",
      "labels",
      "colors",
      "degree sequences"
     ],
     "why": "Structure matches."
    },
    {
     "a": 0,
     "q": "A tree is",
     "o": [
      "connected with no cycles",
      "any graph",
      "a cycle",
      "a matrix"
     ],
     "why": "Both conditions."
    },
    {
     "a": 1,
     "q": "An invariant is true",
     "o": [
      "only in one state",
      "at the start and after every transition",
      "only at the end",
      "sometimes"
     ],
     "why": "It never breaks."
    }
   ],
   "teach": "In your own words: when would you pick a list over a matrix?",
   "lessons": [
    {
     "id": "7-1",
     "t": "Graph basics and representations",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Graphs",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "A client's company has teams, tools and who-talks-to-whom. You can draw it as dots and lines. That drawing is a graph, and it is the model behind networks, maps, social links and agent workflows.",
     "learn": [
      {
       "h": "Parts of a graph",
       "p": [
        "A <b>graph</b> has <b>vertices</b> (dots) and <b>edges</b> (lines between two dots). The <b>degree</b> of a vertex is how many edges touch it. In a <b>directed</b> graph edges are arrows."
       ]
      },
      {
       "h": "Handshake rule",
       "p": [
        "Adding all degrees counts each edge twice, so the sum of degrees = 2 × the number of edges. A graph with 5 edges has degrees adding to 10."
       ]
      },
      {
       "h": "Ways to store one",
       "p": [
        "An <b>adjacency list</b> stores each vertex's neighbors. An <b>adjacency matrix</b> is a grid of 1s and 0s. Lists suit sparse graphs, matrices suit quick lookup."
       ],
       "ex": "In Python: {'A': ['B','C'], 'B': ['A']} is a list-style dictionary."
      }
     ],
     "worked": {
      "setup": "A graph has 5 edges. What is the sum of all degrees?",
      "steps": [
       {
        "do": "Each edge touches two vertices.",
        "why": "So 2 per edge."
       },
       {
        "do": "Multiply.",
        "why": "5 × 2."
       }
      ],
      "result": "Answer: 10."
     },
     "turn": {
      "q": "A graph has 6 edges. Sum of all degrees? Type the number.",
      "a": [
       "12"
      ],
      "hint": "Each edge is counted twice.",
      "sol": "6 × 2 = 12."
     },
     "field": {
      "client": "Drawing a client's system",
      "ask": "Before building, FDEs draw systems as graphs: who calls what, what depends on what."
     },
     "explain": "In your own words: when would you pick a list over a matrix?",
     "quiz": [
      {
       "a": 2,
       "q": "Degree of a vertex is",
       "o": [
        "its color",
        "its label",
        "the number of edges touching it",
        "the number of vertices"
       ],
       "why": "Count edges at that vertex."
      },
      {
       "a": 3,
       "q": "Sum of degrees is always",
       "o": [
        "the edge count",
        "odd",
        "the vertex count",
        "twice the edge count"
       ],
       "why": "Each edge has two ends."
      },
      {
       "a": 0,
       "q": "A directed graph has",
       "o": [
        "arrows",
        "no edges",
        "only loops",
        "no vertices"
       ],
       "why": "Edges have direction."
      },
      {
       "a": 1,
       "q": "An adjacency list is good for",
       "o": [
        "sorting",
        "sparse graphs",
        "dense graphs only",
        "pictures"
       ],
       "why": "It stores only what exists."
      },
      {
       "a": 2,
       "q": "A graph with 4 vertices all joined to each other has how many edges?",
       "o": [
        "8",
        "12",
        "6",
        "4"
       ],
       "why": "C(4, 2) = 6."
      }
     ],
     "cards": [
      [
       "Vertex",
       "A dot in a graph."
      ],
      [
       "Edge",
       "A line (or arrow) joining two vertices."
      ]
     ],
     "best": {
      "t": "MIT 6.1200J · Lecture 11: Graphs and Coloring",
      "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture11-2024mar19_mp4/",
      "by": "MIT OpenCourseWare 6.1200J",
      "tag": "Free",
      "s": "Exact lecture matched by title. Not watched in full.",
      "yt": {
       "id": "DBRW8nwZV-g",
       "t": "Graph Data Structure Intro",
       "by": "freeCodeCamp.org"
      }
     },
     "refresh": "mad2104.7_1",
     "img": "media/lesson-mad2104-7-1.jpg",
     "imgAlt": "a brass network of small pegs joined by thin chains on a walnut board"
    },
    {
     "id": "7-2",
     "t": "Graph isomorphism",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Graphs",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "Two vendors send you network diagrams that look different. Are they the same network drawn two ways? Isomorphism is the question of whether two graphs have identical structure under renaming.",
     "learn": [
      {
       "h": "Same shape, different labels",
       "p": [
        "Two graphs are <b>isomorphic</b> if you can rename the vertices of one to match the other, keeping every edge. The drawing may differ; the structure is the same."
       ]
      },
      {
       "h": "Quick checks",
       "p": [
        "Isomorphic graphs must have the same number of vertices, the same number of edges and the same degree sequence. If any differs, they are not isomorphic."
       ],
       "ex": "One graph with degrees (2,2,2,2) and another with (3,1,2,2) cannot match."
      },
      {
       "h": "Matching degrees is not enough",
       "p": [
        "Two graphs can share degrees and still differ. You may need to build an explicit renaming to prove it."
       ]
      }
     ],
     "worked": {
      "setup": "Graph A has 4 vertices all of degree 2. Graph B has degrees 3, 1, 2, 2. Same?",
      "steps": [
       {
        "do": "Compare sequences.",
        "why": "(2,2,2,2) vs (3,2,2,1)."
       },
       {
        "do": "Different.",
        "why": "So not isomorphic."
       }
      ],
      "result": "Answer: not isomorphic."
     },
     "turn": {
      "q": "Degrees (2,2,2,2) versus (3,1,2,2): isomorphic? Type yes or no.",
      "a": [
       "no"
      ],
      "hint": "Compare the degree lists.",
      "sol": "Different degree sequences, so no."
     },
     "field": {
      "client": "Comparing system diagrams",
      "ask": "Equal structure under different names is how you spot duplicated architectures or merge two schemas."
     },
     "explain": "In your own words: why is matching degrees necessary but not sufficient?",
     "quiz": [
      {
       "a": 3,
       "q": "Isomorphic graphs must have equal",
       "o": [
        "drawings",
        "labels",
        "colors",
        "degree sequences"
       ],
       "why": "Structure matches."
      },
      {
       "a": 0,
       "q": "Different edge counts mean",
       "o": [
        "not isomorphic",
        "isomorphic",
        "unknown",
        "a tree"
       ],
       "why": "An easy first check."
      },
      {
       "a": 1,
       "q": "Isomorphism means",
       "o": [
        "one vertex",
        "same structure with renamed vertices",
        "same drawing",
        "same labels"
       ],
       "why": "Relabeling preserves edges."
      },
      {
       "a": 2,
       "q": "A triangle and a path of 3 vertices",
       "o": [
        "have the same edges",
        "are both cycles",
        "are not isomorphic",
        "are isomorphic"
       ],
       "why": "3 edges vs 2."
      },
      {
       "a": 3,
       "q": "Equal degree sequences guarantee isomorphism?",
       "o": [
        "Yes",
        "Only for trees",
        "Only for small graphs",
        "No"
       ],
       "why": "Counterexamples exist."
      }
     ],
     "cards": [
      [
       "Isomorphic",
       "Having the same structure after renaming vertices."
      ],
      [
       "Degree sequence",
       "The list of vertex degrees."
      ]
     ],
     "best": {
      "t": "MIT 6.1200J · Lecture 11: Graphs and Coloring",
      "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture11-2024mar19_mp4/",
      "by": "MIT OpenCourseWare 6.1200J",
      "tag": "Free",
      "s": "Nearest lecture by title; the topic may start partway in."
     },
     "refresh": "mad2104.7_2",
     "img": "media/lesson-mad2104-7-2.jpg",
     "imgAlt": "two identical chain-and-peg networks side by side, one rotated"
    },
    {
     "id": "7-3",
     "t": "Trees",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Graphs",
     "lanes": [
      "S"
     ],
     "mins": 25,
     "why": "A client's folders, org chart or decision flow forms a branching structure with no loops. That is a tree, and the lack of loops makes it easy to search and safe to follow.",
     "learn": [
      {
       "h": "What a tree is",
       "p": [
        "A <b>tree</b> is a connected graph with no cycles. Between any two vertices there is exactly one path."
       ]
      },
      {
       "h": "Edge count",
       "p": [
        "A tree with n vertices has exactly n − 1 edges. Add one more edge and you create a cycle; remove one and it falls apart."
       ],
       "ex": "A tree of 10 nodes has 9 edges."
      },
      {
       "h": "Rooted trees",
       "p": [
        "Pick a <b>root</b> and every other vertex has one <b>parent</b>. Vertices with no children are <b>leaves</b>. Folder systems and decision trees are rooted."
       ]
      }
     ],
     "worked": {
      "setup": "How many edges does a tree with 8 vertices have?",
      "steps": [
       {
        "do": "Use n − 1.",
        "why": "8 − 1."
       }
      ],
      "result": "Answer: 7."
     },
     "turn": {
      "q": "A tree has 10 vertices. How many edges? Type the number.",
      "a": [
       "9"
      ],
      "hint": "Use n − 1.",
      "sol": "10 − 1 = 9."
     },
     "field": {
      "client": "Folders, decision flows, parse trees",
      "ask": "FDEs meet trees in file structures, JSON, org charts and agent decision logic."
     },
     "explain": "In your own words: why does adding an edge to a tree always create a cycle?",
     "quiz": [
      {
       "a": 0,
       "q": "A tree is",
       "o": [
        "connected with no cycles",
        "any graph",
        "a cycle",
        "a matrix"
       ],
       "why": "Both conditions."
      },
      {
       "a": 1,
       "q": "Tree with 20 vertices has",
       "o": [
        "10 edges",
        "19 edges",
        "20 edges",
        "21 edges"
       ],
       "why": "n − 1."
      },
      {
       "a": 2,
       "q": "Leaves are",
       "o": [
        "edges",
        "paths",
        "vertices with no children",
        "the root"
       ],
       "why": "The ends of the branches."
      },
      {
       "a": 3,
       "q": "Number of paths between two vertices in a tree",
       "o": [
        "at least two",
        "none",
        "unlimited",
        "exactly one"
       ],
       "why": "That is why there are no loops."
      },
      {
       "a": 0,
       "q": "A JSON object with nested objects is",
       "o": [
        "a rooted tree",
        "a cycle",
        "a matrix",
        "a set"
       ],
       "why": "Each item has a parent."
      }
     ],
     "cards": [
      [
       "Tree",
       "A connected graph with no cycles."
      ],
      [
       "Leaf",
       "A tree vertex with no children."
      ]
     ],
     "best": {
      "t": "MIT 6.1200J · Lecture 13: Connectivity and Trees",
      "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture13-2024apr02_mp4/",
      "by": "MIT OpenCourseWare 6.1200J",
      "tag": "Free",
      "s": "Exact lecture matched by title. Not watched in full."
     },
     "refresh": "mad2104.7_3",
     "img": "media/lesson-mad2104-7-3.jpg",
     "imgAlt": "a small tabletop tree made of brass wire, branches splitting evenly"
    },
    {
     "id": "7-4",
     "t": "State machines and invariants",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Graphs",
     "lanes": [
      "S"
     ],
     "mins": 30,
     "why": "An agent moves through steps: waiting, thinking, calling a tool, answering. A <b>state machine</b> lists the states and the allowed moves, so you can prove the agent never ends up somewhere bad.",
     "learn": [
      {
       "h": "States and transitions",
       "p": [
        "A <b>state machine</b> has a set of <b>states</b>, a <b>start state</b> and <b>transitions</b> that move between states. It is a directed graph, with the current state as a dot that hops along arrows."
       ]
      },
      {
       "h": "Invariants",
       "p": [
        "An <b>invariant</b> is a fact that is true in the start state and stays true after every transition. If it holds at the start and each move preserves it, it is true forever. That is induction on steps."
       ],
       "ex": "A counter starts at 0 and adds 2 or 4 each step. \"The counter is even\" is an invariant."
      },
      {
       "h": "Using invariants",
       "p": [
        "To show a bad state is unreachable, find an invariant the bad state breaks. An odd counter can never appear in the machine above."
       ]
      }
     ],
     "worked": {
      "setup": "A counter starts at 0 and adds 2 or 4 each step. Can it ever be 7?",
      "steps": [
       {
        "do": "Start.",
        "why": "0 is even."
       },
       {
        "do": "Each step.",
        "why": "Adding 2 or 4 keeps it even."
       },
       {
        "do": "So.",
        "why": "It can never be odd."
       }
      ],
      "result": "Answer: no, 7 is unreachable."
     },
     "turn": {
      "q": "Counter starts at 0, adds 2 or 4 each step. Is it always odd or even? Type the word.",
      "a": [
       "even"
      ],
      "hint": "Check the start and each move.",
      "sol": "It starts even and stays even."
     },
     "field": {
      "client": "Designing agents that cannot go wrong",
      "ask": "Invariants let you prove an agent will never, for example, send an email before approval."
     },
     "explain": "In your own words: why is an invariant like an induction proof?",
     "quiz": [
      {
       "a": 1,
       "q": "An invariant is true",
       "o": [
        "only in one state",
        "at the start and after every transition",
        "only at the end",
        "sometimes"
       ],
       "why": "It never breaks."
      },
      {
       "a": 2,
       "q": "To show a bad state is unreachable, find",
       "o": [
        "a shorter path",
        "a loop",
        "an invariant it violates",
        "a bigger state set"
       ],
       "why": "The machine can never reach it."
      },
      {
       "a": 3,
       "q": "A state machine is a",
       "o": [
        "list of numbers",
        "matrix only",
        "tree only",
        "directed graph of states"
       ],
       "why": "Dots and arrows."
      },
      {
       "a": 0,
       "q": "A transition is",
       "o": [
        "a move from one state to another",
        "a state",
        "an invariant",
        "a graph"
       ],
       "why": "It is an arrow."
      },
      {
       "a": 1,
       "q": "Counter starts at 1, adds 2 each step. Always",
       "o": [
        "zero",
        "odd",
        "even",
        "prime"
       ],
       "why": "Odd plus even is odd."
      }
     ],
     "cards": [
      [
       "State machine",
       "A model of states and the allowed moves between them."
      ],
      [
       "Invariant",
       "A fact that stays true after every step."
      ]
     ],
     "best": {
      "t": "MIT 6.1200J · Lecture 4: State Machines",
      "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture04-2024feb15_v4_mp4/",
      "by": "MIT OpenCourseWare 6.1200J",
      "tag": "Free",
      "s": "Exact lecture matched by title. Not watched in full."
     },
     "refresh": "mad2104.7_4",
     "img": "media/lesson-mad2104-7-4.jpg",
     "imgAlt": "a brass marble on a miniature track with switches and gates, like a tiny railway layout"
    }
   ]
  },
  {
   "id": "capstone",
   "title": "Capstone: agent workflow model",
   "lanes": [
    "S",
    "A"
   ],
   "sum": "Take everything from the course and model a real agent workflow as a graph and state machine. Then check it with invariants and test it against your M3 agent from CAI 1001C.",
   "learn": [
    {
     "h": "The big idea",
     "p": [
      "Take everything from the course and model a real agent workflow as a graph and state machine. Then check it with invariants and test it against your M3 agent from CAI 1001C."
     ]
    }
   ],
   "terms": [
    [
     "Workflow",
     "A series of steps an agent follows."
    ],
    [
     "Transition rule",
     "The condition that lets an agent move from one state to another."
    ],
    [
     "Invariant",
     "A fact that must hold in every reachable state."
    ],
    [
     "Test path",
     "One start-to-end route you check."
    ]
   ],
   "fde": "Handing a client a state diagram before code is a core FDE move. It exposes missing cases early.",
   "res": [
    {
     "t": "MIT 6.1200J · Lecture 4: State Machines",
     "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture04-2024feb15_v4_mp4/",
     "s": "MIT OpenCourseWare 6.1200J",
     "tag": "Free"
    },
    {
     "t": "MIT 6.1200J · Readings (matching textbook sections)",
     "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/pages/readings/",
     "s": "MIT OpenCourseWare 6.1200J",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "a": 3,
     "q": "A state machine for an agent lists",
     "o": [
      "only functions",
      "only data",
      "only prompts",
      "states and allowed transitions"
     ],
     "why": "Dots and arrows."
    },
    {
     "a": 0,
     "q": "To check an invariant you verify",
     "o": [
      "it holds at the start and after each transition",
      "only the end state",
      "only one example",
      "nothing"
     ],
     "why": "That is induction on steps."
    }
   ],
   "teach": "In your own words: list your workflow's states and name the most dangerous transition.",
   "lessons": [
    {
     "id": "8-1",
     "t": "Capstone part 1: model the workflow",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Build",
     "lanes": [
      "S"
     ],
     "mins": 45,
     "why": "A client wants an agent that handles support tickets: receive, classify, draft a reply, get approval, send. Before writing code you draw it as states and arrows, so every move is visible and checkable.",
     "learn": [
      {
       "h": "Pick the workflow",
       "p": [
        "Choose one agent task with 5 to 8 steps. A support-ticket agent works well: <b>received → classified → drafted → approved → sent</b>, plus failure paths such as <b>needs human</b> and <b>rejected</b>."
       ]
      },
      {
       "h": "Draw it as a state machine",
       "p": [
        "Each step is a state. Each allowed move is an arrow with a label saying when it fires. Write the label as a logic rule using AND, OR, NOT (unit 1)."
       ],
       "ex": "classified → drafted fires when confidence ≥ 0.8 AND no private data is flagged."
      },
      {
       "h": "Store it as data",
       "p": [
        "Save the graph as a Python dictionary or adjacency list, and as a matrix (unit 6) and adjacency-matrix walks (lesson 6-4). Check the number of arrows and the degree of each state."
       ]
      }
     ],
     "worked": {
      "setup": "A workflow has 6 states. How many cells does its transition matrix have?",
      "steps": [
       {
        "do": "Rows and columns.",
        "why": "6 each."
       },
       {
        "do": "Cells.",
        "why": "6 × 6."
       }
      ],
      "result": "Answer: 36."
     },
     "turn": {
      "q": "Your workflow has 6 states. How many cells in its 6 × 6 transition matrix? Type the number.",
      "a": [
       "36"
      ],
      "hint": "Rows times columns.",
      "sol": "6 × 6 = 36."
     },
     "field": {
      "client": "Modeling before building",
      "ask": "Handing a client a state diagram before code is a core FDE move. It exposes missing cases early."
     },
     "explain": "In your own words: list your workflow's states and name the most dangerous transition.",
     "quiz": [
      {
       "a": 3,
       "q": "A state machine for an agent lists",
       "o": [
        "only functions",
        "only data",
        "only prompts",
        "states and allowed transitions"
       ],
       "why": "Dots and arrows."
      },
      {
       "a": 0,
       "q": "Each transition label should be",
       "o": [
        "a clear rule",
        "blank",
        "a guess",
        "a color"
       ],
       "why": "A rule can be tested."
      },
      {
       "a": 1,
       "q": "A 5-state workflow's matrix has",
       "o": [
        "20 cells",
        "25 cells",
        "10 cells",
        "5 cells"
       ],
       "why": "5 × 5."
      },
      {
       "a": 2,
       "q": "A failure path such as needs human is",
       "o": [
        "a bug",
        "an invariant",
        "a state in the model too",
        "not modeled"
       ],
       "why": "Plan for failure."
      },
      {
       "a": 3,
       "q": "Why draw before coding?",
       "o": [
        "it is required",
        "it is faster to type",
        "it hides risk",
        "it exposes missing cases early"
       ],
       "why": "Cheap to fix on paper."
      }
     ],
     "cards": [
      [
       "Workflow",
       "A series of steps an agent follows."
      ],
      [
       "Transition rule",
       "The condition that lets an agent move from one state to another."
      ]
     ],
     "best": {
      "t": "MIT 6.1200J · Lecture 4: State Machines",
      "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/resources/61200-sp24-lecture04-2024feb15_v4_mp4/",
      "by": "MIT OpenCourseWare 6.1200J",
      "tag": "Free",
      "s": "Exact lecture matched by title. Not watched in full."
     },
     "refresh": "mad2104.8_1",
     "img": "media/lesson-mad2104-8-1.jpg",
     "imgAlt": "a brass network of small pegs joined by thin chains on a walnut board"
    },
    {
     "id": "8-2",
     "t": "Capstone part 2: check and test it",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Build",
     "lanes": [
      "S"
     ],
     "mins": 45,
     "why": "Now you prove your agent is safe on paper, then run it. You write invariants that must always hold, count the paths so you know how many tests exist, and run your M3 agent against them.",
     "learn": [
      {
       "h": "Write invariants",
       "p": [
        "An <b>invariant</b> is something that must never break. Example: \"the agent never reaches sent unless it passed approved.\" Check that every arrow preserves each invariant, as in lesson 7-4."
       ],
       "ex": "Invariant: sent is reachable only through approved."
      },
      {
       "h": "Find bad states and loops",
       "p": [
        "Search the graph for states that cannot reach an end, and for cycles that could run forever. Add a stop rule (a maximum number of retries)."
       ]
      },
      {
       "h": "Count and test paths",
       "p": [
        "Count the distinct paths from start to end (lessons 4-1 and 4-5). Write one test per path. Run them against your M3 tool-using agent and record what fails."
       ],
       "ex": "If there are 3 branches with 2 options each, that is 2 × 2 × 2 = 8 paths."
      }
     ],
     "worked": {
      "setup": "A workflow has 3 independent yes/no decisions in a row. How many paths?",
      "steps": [
       {
        "do": "Each decision.",
        "why": "2 options."
       },
       {
        "do": "Multiply.",
        "why": "2 × 2 × 2."
       }
      ],
      "result": "Answer: 8."
     },
     "turn": {
      "q": "Three independent yes/no decisions in a row. How many paths? Type the number.",
      "a": [
       "8"
      ],
      "hint": "Use the product rule.",
      "sol": "2 × 2 × 2 = 8."
     },
     "field": {
      "client": "Proving and testing agents",
      "ask": "Clients trust an agent more when you can say which states are unreachable and which paths you tested."
     },
     "explain": "In your own words: name one invariant and one test that checks it.",
     "quiz": [
      {
       "a": 0,
       "q": "To check an invariant you verify",
       "o": [
        "it holds at the start and after each transition",
        "only the end state",
        "only one example",
        "nothing"
       ],
       "why": "That is induction on steps."
      },
      {
       "a": 1,
       "q": "A cycle with no exit can",
       "o": [
        "fix the graph",
        "loop forever",
        "never happen",
        "reduce paths"
       ],
       "why": "Add a stop rule."
      },
      {
       "a": 2,
       "q": "Number of paths helps decide",
       "o": [
        "the prompt",
        "the language",
        "how many tests you need",
        "the color of the diagram"
       ],
       "why": "One test per path."
      },
      {
       "a": 3,
       "q": "A stop rule might be",
       "o": [
        "a longer prompt",
        "more states",
        "a bigger model",
        "a maximum retry count"
       ],
       "why": "It guarantees an exit."
      },
      {
       "a": 0,
       "q": "If an invariant fails, you",
       "o": [
        "fix the graph or the rule",
        "ignore it",
        "delete the test",
        "add a state"
       ],
       "why": "The model has a bug."
      }
     ],
     "cards": [
      [
       "Invariant",
       "A fact that must hold in every reachable state."
      ],
      [
       "Test path",
       "One start-to-end route you check."
      ]
     ],
     "best": {
      "t": "MIT 6.1200J · Readings (matching textbook sections)",
      "u": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/pages/readings/",
      "by": "MIT OpenCourseWare 6.1200J",
      "tag": "Free",
      "s": "Official page for this topic (covers it partway)."
     },
     "refresh": "mad2104.8_2",
     "img": "media/lesson-mad2104-8-2.jpg",
     "imgAlt": "two identical chain-and-peg networks side by side, one rotated"
    }
   ]
  }
 ],
 "mission": {
  "title": "Agent Flow Blueprint",
  "why": "Model an agent workflow as a graph and state machine before writing code, the way senior FDEs plan builds.",
  "steps": [
   "Pick a client task with 5 to 8 steps (for example, a support-ticket agent).",
   "Draw it as a state machine: states are steps, arrows are allowed moves.",
   "Write every arrow as a logic rule using AND, OR, NOT and simplify it with De Morgan.",
   "Write 3 invariants and check that every arrow keeps them true.",
   "Find cycles and add stop rules; count the start-to-end paths.",
   "Run one test per path against your M3 agent from CAI 1001C and record what fails."
  ],
  "deliver": "A one-page blueprint (diagram, rules, invariants, path count, test results) plus your Python graph file, saved on GitHub.",
  "stretch": "Implement the state machine in Python and generate the tests from the graph automatically."
 },
 "learner": "Juelz",
 "crumb": "Discrete"
};
