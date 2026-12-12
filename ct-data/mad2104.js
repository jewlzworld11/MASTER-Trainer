/* MAD 2104 · Discrete Mathematics · engine v2 data (12/12/2026). Lesson map published; lessons fill in unit by unit (soon:true = being written). */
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
 "lede": "The logic and structure under all of computing and AI. <b>35 lessons in 6 units</b>, with Python labs and type-in answers.",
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
   "b": "Ask first",
   "s": "MAD 1100 covers nearly the same topics. Confirm which one your professor meant."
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
    "Prereq",
    "Not listed on the outline (may need College Algebra)"
   ],
   [
    "Alt course",
    "MAD 1100 · Discrete Math for CS"
   ]
  ]
 },
 "path": [
  {
   "t": "Discrete Mathematics: An Open Introduction (Oscar Levin)",
   "u": "https://discrete.openmathbooks.org/",
   "s": "Free, well-reviewed textbook. Logic, graphs, counting, sequences.",
   "tag": "Free"
  },
  {
   "t": "MIT 6.042J · Mathematics for Computer Science",
   "u": "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/",
   "s": "MIT's full course: videos, notes and problem sets. Go here for depth.",
   "tag": "Free"
  },
  {
   "t": "Dr. Trefor Bazett (YouTube)",
   "u": "https://www.youtube.com/@DrTrefor",
   "s": "Full discrete math playlist with clear short videos.",
   "tag": "Free video"
  },
  {
   "t": "Khan Academy · Computer science (algorithms)",
   "u": "https://www.khanacademy.org/computing/computer-science",
   "s": "Algorithms and cryptography that use these ideas.",
   "tag": "Free"
  }
 ],
 "units": [
  {
   "id": "logic",
   "title": "Logic & Boolean Algebra",
   "lanes": [
    "S"
   ],
   "sum": "Statements, truth tables, AND/OR/NOT, implications, quantifiers.",
   "learn": [
    {
     "h": "Statements and connectives",
     "list": [
      "<b>AND</b> (∧): true only if both are true.",
      "<b>OR</b> (∨): true if at least one is true.",
      "<b>NOT</b> (¬): flips it.",
      "<b>If P then Q</b> (P → Q): only false when P is true and Q is false."
     ],
     "ex": "Python: <code>if volume > avg and price > vwap:</code> is P ∧ Q."
    },
    {
     "h": "De Morgan's laws",
     "p": [
      "¬(P ∧ Q) = ¬P ∨ ¬Q, and ¬(P ∨ Q) = ¬P ∧ ¬Q. Super handy for simplifying conditions in code."
     ]
    },
    {
     "h": "Quantifiers",
     "p": [
      "∀ \"for all\" and ∃ \"there exists.\" \"Every trade has a stop\" = ∀ trades, has a stop."
     ]
    }
   ],
   "terms": [
    [
     "Truth table",
     "Lists the truth value for every input combination."
    ],
    [
     "Implication",
     "If P then Q."
    ],
    [
     "De Morgan's laws",
     "Rules for negating AND/OR."
    ],
    [
     "Boolean algebra",
     "Algebra of true/false values."
    ],
    [
     "Quantifier",
     "\"For all\" or \"there exists.\""
    ]
   ],
   "fde": "Messy nested if-statements in client code usually simplify with De Morgan. Cleaner logic = fewer bugs in production.",
   "res": [
    {
     "t": "Levin · Ch. 1 Logic and Proofs",
     "u": "https://discrete.openmathbooks.org/",
     "s": "Propositional logic and proofs.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "P → Q is false only when…",
     "o": [
      "P is true and Q is false",
      "Both are false",
      "P is false",
      "Q is true"
     ],
     "a": 0,
     "why": "A broken promise."
    },
    {
     "q": "¬(P ∧ Q) equals…",
     "o": [
      "¬P ∨ ¬Q",
      "¬P ∧ ¬Q",
      "P ∨ Q",
      "P ∧ ¬Q"
     ],
     "a": 0,
     "why": "De Morgan's law."
    },
    {
     "q": "True AND False is…",
     "o": [
      "False",
      "True",
      "Unknown",
      "Both"
     ],
     "a": 0,
     "why": "AND needs both true."
    }
   ],
   "teach": "Use De Morgan's law to simplify a \"don't take the trade if…\" rule from your own checklist.",
   "lessons": [
    {
     "id": "1-1",
     "t": "Propositions and truth values",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "1-2",
     "t": "Logical connectives and truth tables",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "1-3",
     "t": "Conditionals and equivalence",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "1-4",
     "t": "Boolean algebra",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "1-5",
     "t": "Logic gates and circuits",
     "skill": "Infrastructure",
     "soon": true
    },
    {
     "id": "1-6",
     "t": "Predicates and quantifiers",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "1-7",
     "t": "Proofs: direct, contrapositive, contradiction",
     "skill": "Building",
     "soon": true
    }
   ]
  },
  {
   "id": "sets",
   "title": "Sets, Relations & Functions",
   "lanes": [
    "S"
   ],
   "sum": "Set operations, Venn diagrams, relations and functions.",
   "learn": [
    {
     "h": "Sets",
     "list": [
      "A set is a collection of distinct items: {ES, NQ, CL}.",
      "<b>Union</b> A ∪ B: in either. <b>Intersection</b> A ∩ B: in both. <b>Difference</b> A − B: in A, not B."
     ],
     "ex": "You met these as Python sets in Level 29–30 of your Python trainer."
    },
    {
     "h": "Relations and functions",
     "p": [
      "A <b>relation</b> pairs items from two sets. A <b>function</b> is a relation where each input has exactly one output.",
      "Properties: one-to-one (no two inputs share an output), onto (every output is hit)."
     ]
    }
   ],
   "terms": [
    [
     "Set",
     "A collection of distinct items."
    ],
    [
     "Union",
     "Items in either set."
    ],
    [
     "Intersection",
     "Items in both sets."
    ],
    [
     "Relation",
     "A set of pairs linking two sets."
    ],
    [
     "One-to-one",
     "No two inputs share an output."
    ]
   ],
   "fde": "SQL joins are set operations: INNER JOIN ≈ intersection. Thinking in sets makes database work faster.",
   "res": [
    {
     "t": "Levin · Ch. 0 Preliminaries",
     "u": "https://discrete.openmathbooks.org/",
     "s": "Sets and functions.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "{1,2,3} ∩ {2,3,4} = ?",
     "o": [
      "{2,3}",
      "{1,2,3,4}",
      "{1,4}",
      "{}"
     ],
     "a": 0,
     "why": "Items in both."
    },
    {
     "q": "An INNER JOIN is most like a set…",
     "o": [
      "Intersection",
      "Union",
      "Complement",
      "Power set"
     ],
     "a": 0,
     "why": "Rows matching in both."
    },
    {
     "q": "A relation where each input has exactly one output is a…",
     "o": [
      "Function",
      "Set",
      "Graph cycle",
      "Permutation"
     ],
     "a": 0,
     "why": "Definition of function."
    }
   ],
   "teach": "Explain union, intersection and difference using two client customer lists.",
   "lessons": [
    {
     "id": "2-1",
     "t": "Sets and set operations",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "2-2",
     "t": "Venn diagrams",
     "skill": "Communication",
     "soon": true
    },
    {
     "id": "2-3",
     "t": "Relations",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "2-4",
     "t": "Functions",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "2-5",
     "t": "Sequences and sums",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "2-6",
     "t": "Induction",
     "skill": "Building",
     "soon": true
    }
   ]
  },
  {
   "id": "count",
   "title": "Combinatorics & Probability",
   "lanes": [
    "A"
   ],
   "sum": "Counting principles, permutations, combinations, and probability.",
   "learn": [
    {
     "h": "Counting",
     "list": [
      "<b>Multiplication rule</b>: 3 shirts × 4 pants = 12 outfits.",
      "<b>Permutations</b> (order matters): n! / (n−k)!.",
      "<b>Combinations</b> (order doesn't): n! / (k!(n−k)!)."
     ]
    },
    {
     "h": "Probability",
     "p": [
      "P = favorable / total, when outcomes are equally likely. Counting gives you both numbers."
     ],
     "ex": "How many 4-character PINs from 10 digits? 10⁴ = 10,000. That's why short PINs are weak."
    }
   ],
   "terms": [
    [
     "Factorial (n!)",
     "n × (n−1) × … × 1."
    ],
    [
     "Permutation",
     "Ordered arrangement."
    ],
    [
     "Combination",
     "Unordered selection."
    ],
    [
     "Pigeonhole principle",
     "More items than boxes means some box gets 2+."
    ]
   ],
   "fde": "Counting tells you how big a search space is, like how many feature combinations or prompt variations you'd have to test.",
   "res": [
    {
     "t": "Levin · Ch. 3 Counting",
     "u": "https://discrete.openmathbooks.org/",
     "s": "Permutations, combinations, pigeonhole.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Choosing 2 of 5 setups to focus on (order doesn't matter):",
     "o": [
      "10",
      "20",
      "25",
      "5"
     ],
     "a": 0,
     "why": "5!/(2!3!) = 10."
    },
    {
     "q": "5! = ?",
     "o": [
      "120",
      "25",
      "60",
      "5"
     ],
     "a": 0,
     "why": "5×4×3×2×1."
    },
    {
     "q": "Ranking 3 of 5 trades 1st, 2nd, 3rd is a…",
     "o": [
      "Permutation",
      "Combination",
      "Set union",
      "Graph"
     ],
     "a": 0,
     "why": "Order matters."
    }
   ],
   "teach": "Explain permutations vs. combinations with a trading or client example.",
   "lessons": [
    {
     "id": "3-1",
     "t": "Counting rules",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "3-2",
     "t": "Permutations and combinations",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "3-3",
     "t": "The pigeonhole principle",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "3-4",
     "t": "Discrete probability",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "3-5",
     "t": "Recursion",
     "skill": "Building",
     "soon": true
    }
   ]
  },
  {
   "id": "number",
   "title": "Number Theory",
   "lanes": [
    "S",
    "I"
   ],
   "sum": "Number bases, divisibility, primes, the Euclidean algorithm, recursive sequences.",
   "learn": [
    {
     "h": "Bases",
     "p": [
      "Computers count in <b>binary</b> (base 2): 1011 = 8 + 2 + 1 = 11. <b>Hexadecimal</b> (base 16) is how colors like #FF4FB0 are written."
     ]
    },
    {
     "h": "Divisibility and primes",
     "list": [
      "A <b>prime</b> has exactly two divisors: 1 and itself.",
      "The <b>Euclidean algorithm</b> finds the greatest common divisor fast.",
      "<b>Modular arithmetic</b> (remainders) powers encryption and hashing."
     ]
    }
   ],
   "terms": [
    [
     "Binary",
     "Base-2 numbers using 0 and 1."
    ],
    [
     "Hexadecimal",
     "Base-16 numbers (0–9, A–F)."
    ],
    [
     "Prime",
     "Divisible only by 1 and itself."
    ],
    [
     "GCD",
     "Greatest common divisor."
    ],
    [
     "Modulo (%)",
     "The remainder after division."
    ]
   ],
   "fde": "Primes and modular arithmetic are why HTTPS and encryption work. You'll see this again in CTS 1120.",
   "res": [
    {
     "t": "Khan · Cryptography",
     "u": "https://www.khanacademy.org/computing/computer-science/cryptography",
     "s": "Modular arithmetic and primes in encryption.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Binary 1011 equals…",
     "o": [
      "11",
      "1011",
      "13",
      "9"
     ],
     "a": 0,
     "why": "8+0+2+1."
    },
    {
     "q": "17 % 5 = ?",
     "o": [
      "2",
      "3",
      "5",
      "0"
     ],
     "a": 0,
     "why": "17 = 3×5 + 2."
    },
    {
     "q": "Which is prime?",
     "o": [
      "13",
      "15",
      "21",
      "27"
     ],
     "a": 0,
     "why": "Only divisible by 1 and 13."
    }
   ],
   "teach": "Explain binary and the modulo operator, and where each shows up in code you've written.",
   "lessons": [
    {
     "id": "4-1",
     "t": "Divisibility and primes",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "4-2",
     "t": "Modular arithmetic",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "4-3",
     "t": "GCD and the Euclidean algorithm",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "4-4",
     "t": "Cryptography: how RSA protects data",
     "skill": "Compliance",
     "soon": true
    },
    {
     "id": "4-5",
     "t": "Hashing",
     "skill": "Infrastructure",
     "soon": true
    }
   ]
  },
  {
   "id": "matrix",
   "title": "Vectors & Matrices",
   "lanes": [
    "A"
   ],
   "sum": "Vectors, matrices, and the operations behind ML.",
   "learn": [
    {
     "h": "Vectors",
     "p": [
      "A <b>vector</b> is a list of numbers: one trade = [entry, size, volume, VWAP distance]. Embeddings are vectors too."
     ]
    },
    {
     "h": "Matrices",
     "p": [
      "A <b>matrix</b> is a grid of numbers: a whole data set (rows = trades, columns = features).",
      "<b>Matrix multiplication</b> is what a neural network layer does: inputs × weights."
     ]
    }
   ],
   "terms": [
    [
     "Vector",
     "An ordered list of numbers."
    ],
    [
     "Matrix",
     "A grid of numbers."
    ],
    [
     "Dot product",
     "Multiply matching entries and add them up."
    ],
    [
     "Weights",
     "The numbers a model learns, stored in matrices."
    ]
   ],
   "fde": "The dot product is the heart of cosine similarity, the engine of RAG chatbots. This unit connects straight to CAI 2300C.",
   "res": [
    {
     "t": "3Blue1Brown · Essence of linear algebra",
     "u": "https://www.3blue1brown.com/topics/linear-algebra",
     "s": "The best visual intro to vectors and matrices.",
     "tag": "Free video"
    }
   ],
   "quiz": [
    {
     "q": "Dot product of [1,2] and [3,4]?",
     "o": [
      "11",
      "10",
      "[3,8]",
      "24"
     ],
     "a": 0,
     "why": "1·3 + 2·4."
    },
    {
     "q": "A data set with rows of trades and columns of features is a…",
     "o": [
      "Matrix",
      "Single number",
      "Prime",
      "Truth table"
     ],
     "a": 0,
     "why": "Grid of numbers."
    },
    {
     "q": "A neural network layer mainly computes…",
     "o": [
      "Inputs × weights (matrix multiplication)",
      "A truth table",
      "A union of sets",
      "A prime factorization"
     ],
     "a": 0,
     "why": "Linear algebra under the hood."
    }
   ],
   "teach": "Explain how a dot product measures similarity between two embeddings.",
   "lessons": [
    {
     "id": "5-1",
     "t": "Vectors",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "5-2",
     "t": "Matrices and matrix math",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "5-3",
     "t": "Matrix multiplication",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "5-4",
     "t": "Matrices in machine learning",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "5-5",
     "t": "Algorithms and Big-O",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "5-6",
     "t": "Searching and sorting algorithms",
     "skill": "Building",
     "soon": true
    }
   ]
  },
  {
   "id": "graphs",
   "title": "Graph Theory",
   "lanes": [
    "A",
    "S"
   ],
   "sum": "Graphs, paths, trees, binary search trees, and where graphs show up.",
   "learn": [
    {
     "h": "Graphs",
     "p": [
      "A <b>graph</b> is <b>nodes</b> (dots) connected by <b>edges</b> (lines). Directed graphs have arrows.",
      "Social networks, maps, the internet, and AI agent workflows are all graphs."
     ]
    },
    {
     "h": "Trees",
     "p": [
      "A <b>tree</b> is a connected graph with no cycles. A decision tree, a file system and a <b>binary search tree</b> (fast sorted lookups) are all trees."
     ],
     "ex": "An AI agent flow: Get question → Search docs → Enough info? → (no) search again / (yes) answer. That's a directed graph with a cycle."
    }
   ],
   "terms": [
    [
     "Node",
     "A point in a graph."
    ],
    [
     "Edge",
     "A link between nodes."
    ],
    [
     "Directed graph",
     "Edges have a direction."
    ],
    [
     "Tree",
     "A connected graph with no cycles."
    ],
    [
     "Binary search tree",
     "A tree that keeps data sorted for fast lookup."
    ]
   ],
   "fde": "Agent frameworks (like LangGraph) literally model workflows as graphs. Knowing graphs lets you design agent flows that don't loop forever.",
   "res": [
    {
     "t": "Levin · Ch. 2 Graph Theory",
     "u": "https://discrete.openmathbooks.org/",
     "s": "Graphs, trees, paths, coloring.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "A connected graph with no cycles is a…",
     "o": [
      "Tree",
      "Matrix",
      "Set",
      "Prime"
     ],
     "a": 0,
     "why": "Definition of a tree."
    },
    {
     "q": "An AI agent workflow with steps and arrows is best modeled as a…",
     "o": [
      "Directed graph",
      "Single number",
      "Truth table only",
      "Histogram"
     ],
     "a": 0,
     "why": "Steps = nodes, arrows = edges."
    },
    {
     "q": "A binary search tree is good for…",
     "o": [
      "Fast lookups in sorted data",
      "Drawing pictures",
      "Encrypting email",
      "Styling web pages"
     ],
     "a": 0,
     "why": "Halves the search each step."
    }
   ],
   "teach": "Draw (in words) an AI agent workflow for a client as a directed graph, and point out any cycle.",
   "lessons": [
    {
     "id": "6-1",
     "t": "Graphs: vertices and edges",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "6-2",
     "t": "Paths, circuits and connectivity",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "6-3",
     "t": "Trees",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "6-4",
     "t": "Shortest paths (Dijkstra)",
     "skill": "Building",
     "soon": true
    },
    {
     "id": "6-5",
     "t": "Graphs in AI: networks and knowledge graphs",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "6-6",
     "t": "Final review and practice exam",
     "skill": "Quality control",
     "soon": true
    }
   ]
  }
 ],
 "mission": {
  "title": "Agent Flow Blueprint",
  "why": "Use logic and graphs to design an AI agent workflow before writing code, the way senior FDEs plan builds.",
  "steps": [
   "Pick a client task (for example, qualify a lead and book a call).",
   "Draw it as a directed graph: nodes = steps, edges = decisions.",
   "Write each decision as a logic rule (AND/OR/NOT) and simplify with De Morgan.",
   "Check for cycles and add a stop condition so it can't loop forever.",
   "Count the paths through the graph so you know how many cases to test."
  ],
  "deliver": "A one-page agent blueprint (diagram + rules + test cases) you can hand to any builder.",
  "stretch": "Implement it in Python and run every path as a test."
 },
 "learner": "Juelz"
};
