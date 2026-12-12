/* MAC 1105 · College Algebra · engine v2 data (12/12/2026). Lesson map published; lessons fill in unit by unit (soon:true = being written). */
window.CT = {
 "id": "mac1105",
 "name": "College Algebra",
 "code": "MAC 1105",
 "term": "Summer 2027",
 "color": "#FF9E45",
 "bg": "math",
 "title": [
  "College",
  "Algebra"
 ],
 "lede": "The math behind every model. <b>40 lessons in 6 units</b>, every formula in plain English first, with type-in answers and step-by-step solutions.",
 "why": [
  {
   "b": "For class",
   "s": "Functions and graphs, quadratics, polynomials and rationals, systems, exponentials and logs."
  },
  {
   "b": "For the FDE job",
   "s": "AI engineering: reading model math (loss curves, log scales, growth) without freezing."
  },
  {
   "b": "Summer pace",
   "s": "Do the Khan practice daily. Math sticks through reps, not rereading."
  }
 ],
 "fde": {
  "big": "You won't hand-solve equations on a client call, but you will read charts on log scales, explain exponential growth, and understand what a model's formula is doing. This class is that foundation.",
  "lanes": {
   "A": "Functions, exponentials and logs inside ML models.",
   "L": "Explaining growth, rates and forecasts to clients."
  }
 },
 "syllabus": {
  "loaded": false,
  "source": "https://www.mdc.edu/asa/documents/competencies/pdf/MAC1105%20College%20Algebra.pdf",
  "info": [
   [
    "Professor",
    "TBA · add from syllabus"
   ],
   [
    "Placement",
    "Needs placement into MAC 1105, or MAT 1033 first"
   ],
   [
    "Calculator",
    "TBA (often TI-84)"
   ]
  ]
 },
 "path": [
  {
   "t": "OpenStax · College Algebra 2e",
   "u": "https://openstax.org/details/books/college-algebra-2e",
   "s": "Free textbook that matches the MAC 1105 outline. Use the worked examples.",
   "tag": "Free"
  },
  {
   "t": "Khan Academy · Algebra 2",
   "u": "https://www.khanacademy.org/math/algebra2",
   "s": "Practice sets with instant feedback for every unit here.",
   "tag": "Free"
  },
  {
   "t": "Paul's Online Math Notes · Algebra",
   "u": "https://tutorial.math.lamar.edu/Classes/Alg/Alg.aspx",
   "s": "Clear notes and practice problems with full solutions.",
   "tag": "Free"
  },
  {
   "t": "Professor Leonard (YouTube)",
   "u": "https://www.youtube.com/@ProfessorLeonard",
   "s": "Full-length college algebra lectures. Great when a topic won't click.",
   "tag": "Free video"
  },
  {
   "t": "Desmos graphing calculator",
   "u": "https://www.desmos.com/calculator",
   "s": "Graph any function instantly to see what the algebra means.",
   "tag": "Free"
  }
 ],
 "units": [
  {
   "id": "eqs",
   "title": "Equations, Absolute Value & Complex Numbers",
   "lanes": [
    "A"
   ],
   "sum": "Absolute value equations and inequalities, complex numbers, powers of i.",
   "learn": [
    {
     "h": "Absolute value",
     "p": [
      "|x| is the distance from 0, so it's never negative. |x − 3| = 5 means x is 5 away from 3: x = 8 or x = −2.",
      "Inequalities: |x| < 4 means −4 < x < 4. |x| > 4 means x < −4 or x > 4."
     ]
    },
    {
     "h": "Complex numbers",
     "p": [
      "i = √−1, so i² = −1. A complex number looks like a + bi.",
      "Powers of i repeat every 4: i, −1, −i, 1."
     ],
     "ex": "i^10: 10 ÷ 4 leaves remainder 2 → i² = −1."
    }
   ],
   "terms": [
    [
     "Absolute value",
     "Distance from zero; never negative."
    ],
    [
     "i",
     "The square root of −1."
    ],
    [
     "Complex number",
     "A number like a + bi."
    ],
    [
     "Compound inequality",
     "Two inequalities joined by \"and\" or \"or\"."
    ]
   ],
   "fde": "Absolute value is how ML measures error size: mean absolute error averages |actual − predicted|.",
   "res": [
    {
     "t": "OpenStax · Ch. 2 Equations and Inequalities",
     "u": "https://openstax.org/details/books/college-algebra-2e",
     "s": "Absolute value and complex numbers.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Solve |x − 3| = 5.",
     "o": [
      "x = 8 or x = −2",
      "x = 8 only",
      "x = 2 or x = −8",
      "No solution"
     ],
     "a": 0,
     "why": "5 away from 3 in either direction."
    },
    {
     "q": "i² equals…",
     "o": [
      "−1",
      "1",
      "i",
      "0"
     ],
     "a": 0,
     "why": "By definition."
    },
    {
     "q": "|x| < 4 means…",
     "o": [
      "−4 < x < 4",
      "x < −4 or x > 4",
      "x = 4",
      "x > 4 only"
     ],
     "a": 0,
     "why": "Within 4 of zero."
    }
   ],
   "teach": "Explain why |x| > 4 splits into two pieces but |x| < 4 stays one piece.",
   "lessons": [
    {
     "id": "1-1",
     "t": "Real numbers and order of operations, refreshed",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "1-2",
     "t": "Linear equations",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "1-3",
     "t": "Formulas and solving for a variable",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "1-4",
     "t": "Absolute value equations and inequalities",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "1-5",
     "t": "Linear and compound inequalities",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "1-6",
     "t": "Complex numbers",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "1-7",
     "t": "Word problems: from story to equation",
     "skill": "Discovery and scoping",
     "soon": true
    }
   ]
  },
  {
   "id": "functions",
   "title": "Functions & Graphs",
   "lanes": [
    "A"
   ],
   "sum": "Domain, range, notation, vertical line test, composition, inverses, transformations.",
   "learn": [
    {
     "h": "What a function is",
     "p": [
      "A <b>function</b> gives exactly one output for each input. f(x) = 2x + 1 means \"double it, add 1.\"",
      "<b>Domain</b> = allowed inputs. <b>Range</b> = possible outputs.",
      "<b>Vertical line test</b>: if any vertical line hits a graph twice, it's not a function."
     ]
    },
    {
     "h": "Combining and undoing",
     "list": [
      "<b>Composition</b> f(g(x)): do g first, then f.",
      "<b>Inverse</b> f⁻¹ undoes f. Swap x and y, then solve for y.",
      "<b>Transformations</b>: f(x) + 3 shifts up, f(x − 2) shifts right 2, −f(x) flips."
     ]
    }
   ],
   "terms": [
    [
     "Function",
     "One output for each input."
    ],
    [
     "Domain",
     "All allowed inputs."
    ],
    [
     "Range",
     "All possible outputs."
    ],
    [
     "Composition",
     "Plugging one function into another."
    ],
    [
     "Inverse function",
     "A function that undoes another."
    ]
   ],
   "fde": "A neural network is literally a composition of functions: layer after layer, f(g(h(x))).",
   "res": [
    {
     "t": "Khan · Functions",
     "u": "https://www.khanacademy.org/math/algebra2",
     "s": "Composition, inverses, transformations practice.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "If f(x) = 2x + 1, what is f(3)?",
     "o": [
      "7",
      "6",
      "5",
      "9"
     ],
     "a": 0,
     "why": "2·3 + 1 = 7."
    },
    {
     "q": "f(x − 2) moves the graph of f…",
     "o": [
      "Right 2",
      "Left 2",
      "Up 2",
      "Down 2"
     ],
     "a": 0,
     "why": "Inside subtraction shifts right."
    },
    {
     "q": "A graph fails the vertical line test. It is…",
     "o": [
      "Not a function",
      "A function",
      "Linear",
      "An inverse"
     ],
     "a": 0,
     "why": "Some input has two outputs."
    }
   ],
   "teach": "Explain function composition and connect it to how a neural network stacks layers.",
   "lessons": [
    {
     "id": "2-1",
     "t": "What a function is",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "2-2",
     "t": "Domain and range",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "2-3",
     "t": "Graphs of functions",
     "skill": "Communication",
     "soon": true
    },
    {
     "id": "2-4",
     "t": "Slope and rate of change",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "2-5",
     "t": "Transformations: shifts, stretches and flips",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "2-6",
     "t": "Combining and composing functions",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "2-7",
     "t": "Inverse functions",
     "skill": "Data",
     "soon": true
    }
   ]
  },
  {
   "id": "quad",
   "title": "Quadratics",
   "lanes": [
    "A"
   ],
   "sum": "Quadratic equations and functions, the discriminant, and optimization.",
   "learn": [
    {
     "h": "Solving",
     "p": [
      "ax² + bx + c = 0. Factor if you can; otherwise use the <b>quadratic formula</b>: x = (−b ± √(b² − 4ac)) / 2a.",
      "The <b>discriminant</b> b² − 4ac tells you how many real solutions: positive → 2, zero → 1, negative → 0 (two complex ones)."
     ]
    },
    {
     "h": "Optimization",
     "p": [
      "A parabola's <b>vertex</b> is its max or min, at x = −b / 2a."
     ],
     "ex": "Revenue = price × units sold. If units drop as price rises, revenue is a parabola and the vertex is the best price."
    }
   ],
   "terms": [
    [
     "Quadratic",
     "A polynomial with x² as the highest power."
    ],
    [
     "Quadratic formula",
     "Solves any ax² + bx + c = 0."
    ],
    [
     "Discriminant",
     "b² − 4ac: how many real solutions."
    ],
    [
     "Vertex",
     "The max or min point of a parabola."
    ]
   ],
   "fde": "Model training is optimization: finding the bottom of an error curve. A parabola's vertex is the simplest version of that idea.",
   "res": [
    {
     "t": "Paul's Notes · Quadratic equations",
     "u": "https://tutorial.math.lamar.edu/Classes/Alg/Alg.aspx",
     "s": "Factoring, formula, discriminant.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "The discriminant is negative. Real solutions?",
     "o": [
      "None (two complex)",
      "Two",
      "One",
      "Infinitely many"
     ],
     "a": 0,
     "why": "Negative under the root → complex."
    },
    {
     "q": "For y = x² − 4x + 1, the vertex x-value is…",
     "o": [
      "2",
      "−2",
      "4",
      "1"
     ],
     "a": 0,
     "why": "−b/2a = 4/2 = 2."
    },
    {
     "q": "Solve x² − 9 = 0.",
     "o": [
      "x = 3 or x = −3",
      "x = 9",
      "x = 3 only",
      "x = 81"
     ],
     "a": 0,
     "why": "x² = 9."
    }
   ],
   "teach": "Explain how a parabola's vertex can find the best price for a client's product.",
   "lessons": [
    {
     "id": "3-1",
     "t": "Quadratic functions and parabolas",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "3-2",
     "t": "Factoring quadratics",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "3-3",
     "t": "Completing the square",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "3-4",
     "t": "The quadratic formula",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "3-5",
     "t": "Max and min problems (optimization)",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "3-6",
     "t": "Quadratic word problems",
     "skill": "Discovery and scoping",
     "soon": true
    }
   ]
  },
  {
   "id": "poly",
   "title": "Polynomials, Rationals & Systems",
   "lanes": [
    "A"
   ],
   "sum": "Polynomial and rational functions and inequalities, plus systems of equations.",
   "learn": [
    {
     "h": "Polynomials and rationals",
     "p": [
      "<b>Polynomials</b>: sums of powers of x. The highest power (degree) sets the end behavior.",
      "<b>Rational functions</b>: one polynomial over another. Watch for <b>asymptotes</b> where the bottom is 0."
     ]
    },
    {
     "h": "Systems of equations",
     "p": [
      "Find values that satisfy several equations at once. Methods: substitution, elimination, matrices. Up to 3 variables in this class."
     ],
     "ex": "x + y = 10 and x − y = 2 → add them: 2x = 12, so x = 6, y = 4."
    }
   ],
   "terms": [
    [
     "Degree",
     "The highest power in a polynomial."
    ],
    [
     "Rational function",
     "A fraction of polynomials."
    ],
    [
     "Asymptote",
     "A line the graph approaches but doesn't touch."
    ],
    [
     "System of equations",
     "Several equations solved together."
    ],
    [
     "Elimination",
     "Adding equations to cancel a variable."
    ]
   ],
   "fde": "Systems of equations are the seed of linear algebra, the math behind every ML model's weights.",
   "res": [
    {
     "t": "Khan · Systems of equations",
     "u": "https://www.khanacademy.org/math/algebra2",
     "s": "Practice with 2 and 3 variables.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "x + y = 10 and x − y = 2. x = ?",
     "o": [
      "6",
      "4",
      "5",
      "8"
     ],
     "a": 0,
     "why": "Add: 2x = 12."
    },
    {
     "q": "f(x) = 1/(x − 3) has a vertical asymptote at…",
     "o": [
      "x = 3",
      "x = 0",
      "x = −3",
      "None"
     ],
     "a": 0,
     "why": "The bottom is zero at x = 3."
    },
    {
     "q": "The degree of 4x³ − x + 7 is…",
     "o": [
      "3",
      "4",
      "7",
      "1"
     ],
     "a": 0,
     "why": "Highest power is 3."
    }
   ],
   "teach": "Solve a 2-variable system from a real situation (like mixing two products to hit a budget).",
   "lessons": [
    {
     "id": "4-1",
     "t": "Polynomial functions and their graphs",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "4-2",
     "t": "Dividing polynomials",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "4-3",
     "t": "Zeros of polynomials",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "4-4",
     "t": "Rational functions and asymptotes",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "4-5",
     "t": "Systems of linear equations",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "4-6",
     "t": "Systems in three variables and matrices (preview)",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "4-7",
     "t": "Nonlinear systems",
     "skill": "Data",
     "soon": true
    }
   ]
  },
  {
   "id": "explog",
   "title": "Exponentials & Logarithms",
   "lanes": [
    "A",
    "L"
   ],
   "sum": "Exponential and log functions, log rules, growth and decay models.",
   "learn": [
    {
     "h": "Exponential growth",
     "p": [
      "y = a·b^x grows (b > 1) or decays (0 < b < 1) by the same % each step.",
      "Compound growth: A = P(1 + r)^t."
     ],
     "ex": "$1,000 growing 2% a month for 12 months: 1000 · 1.02^12 ≈ $1,268."
    },
    {
     "h": "Logs undo exponents",
     "p": [
      "log_b(y) = x means b^x = y. \"What power gives y?\"",
      "Rules: log(ab) = log a + log b; log(a/b) = log a − log b; log(a^n) = n·log a.",
      "<b>ln</b> is log base e (about 2.718)."
     ]
    }
   ],
   "terms": [
    [
     "Exponential function",
     "Grows by the same % each step."
    ],
    [
     "Logarithm",
     "The power you raise the base to."
    ],
    [
     "Natural log (ln)",
     "Log base e."
    ],
    [
     "Half-life",
     "Time for something to shrink by half."
    ],
    [
     "Compound growth",
     "Growth on top of growth."
    ]
   ],
   "fde": "Log scales show up in stock charts and ML (log loss, learning rates). Explaining exponential growth plainly is a big client skill.",
   "res": [
    {
     "t": "OpenStax · Ch. 6 Exponential & Logarithmic Functions",
     "u": "https://openstax.org/details/books/college-algebra-2e",
     "s": "Growth, decay, log rules.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "log₂(8) = ?",
     "o": [
      "3",
      "4",
      "2",
      "8"
     ],
     "a": 0,
     "why": "2³ = 8."
    },
    {
     "q": "log(ab) equals…",
     "o": [
      "log a + log b",
      "log a · log b",
      "log a − log b",
      "a · log b"
     ],
     "a": 0,
     "why": "Product rule."
    },
    {
     "q": "y = 500·(0.9)^t describes…",
     "o": [
      "Exponential decay",
      "Exponential growth",
      "A linear function",
      "A parabola"
     ],
     "a": 0,
     "why": "Base under 1 = decay."
    }
   ],
   "teach": "Explain compound growth with your own account balance, then explain what a log \"undoes.\"",
   "lessons": [
    {
     "id": "5-1",
     "t": "Exponential functions: growth and decay",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "5-2",
     "t": "Compound interest and the number e",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "5-3",
     "t": "Logarithms: the undo button for exponents",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "5-4",
     "t": "Log rules",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "5-5",
     "t": "Solving exponential and log equations",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "5-6",
     "t": "Log scales in data and AI (loss curves, decibels)",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "5-7",
     "t": "Modeling real data with exponentials",
     "skill": "Applied AI",
     "soon": true
    }
   ]
  },
  {
   "id": "geo",
   "title": "Circles, Distance & Midpoints",
   "lanes": [
    "A"
   ],
   "sum": "Distance and midpoint formulas and the equation of a circle.",
   "learn": [
    {
     "h": "Distance and midpoint",
     "p": [
      "<b>Distance</b> between (x₁, y₁) and (x₂, y₂): √((x₂ − x₁)² + (y₂ − y₁)²).",
      "<b>Midpoint</b>: ((x₁ + x₂)/2, (y₁ + y₂)/2)."
     ]
    },
    {
     "h": "Circles",
     "p": [
      "(x − h)² + (y − k)² = r² is a circle centered at (h, k) with radius r."
     ]
    }
   ],
   "terms": [
    [
     "Distance formula",
     "Straight-line distance between two points."
    ],
    [
     "Midpoint",
     "The point halfway between two points."
    ],
    [
     "Radius",
     "Distance from a circle's center to its edge."
    ]
   ],
   "fde": "The distance formula IS how k-nearest neighbor finds \"closest\" examples, and how AI search compares embeddings.",
   "res": [
    {
     "t": "Khan · Distance and midpoints",
     "u": "https://www.khanacademy.org/math/algebra2",
     "s": "Practice set.",
     "tag": "Free"
    }
   ],
   "quiz": [
    {
     "q": "Distance from (0,0) to (3,4)?",
     "o": [
      "5",
      "7",
      "25",
      "1"
     ],
     "a": 0,
     "why": "√(9 + 16) = 5."
    },
    {
     "q": "Midpoint of (2,4) and (6,8)?",
     "o": [
      "(4,6)",
      "(8,12)",
      "(2,2)",
      "(3,5)"
     ],
     "a": 0,
     "why": "Average each coordinate."
    },
    {
     "q": "(x − 1)² + (y + 2)² = 9 has radius…",
     "o": [
      "3",
      "9",
      "1",
      "2"
     ],
     "a": 0,
     "why": "r² = 9."
    }
   ],
   "teach": "Explain how the distance formula lets k-NN decide which examples are \"closest.\"",
   "lessons": [
    {
     "id": "6-1",
     "t": "The distance formula",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "6-2",
     "t": "The midpoint formula",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "6-3",
     "t": "Equations of circles",
     "skill": "Data",
     "soon": true
    },
    {
     "id": "6-4",
     "t": "Distance in machine learning (k-NN connection)",
     "skill": "Applied AI",
     "soon": true
    },
    {
     "id": "6-5",
     "t": "Final review and practice exam",
     "skill": "Quality control",
     "soon": true
    },
    {
     "id": "6-6",
     "t": "Math for your next AI classes: what carries forward",
     "skill": "Applied AI",
     "soon": true
    }
   ]
  }
 ],
 "mission": {
  "title": "Growth Calculator for Clients",
  "why": "Use exponential math in something a client can use, built in Python so it doubles as practice.",
  "steps": [
   "Write a Python function for compound growth A = P(1 + r)^t.",
   "Add the reverse: how long to reach a goal (uses logs).",
   "Chart monthly growth with matplotlib.",
   "Test it on a client scenario (members growing 5% a month).",
   "Explain the result in 3 plain sentences."
  ],
  "deliver": "A small calculator (Streamlit or HTML) plus a one-paragraph explanation for a non-math client.",
  "stretch": "Add a log-scale chart and explain why it turns exponential growth into a straight line."
 },
 "learner": "Juelz"
};
