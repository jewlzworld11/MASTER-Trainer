/* MAC 1105 · College Algebra · full trainer (2026-12-13). Built by /mnt/project-files/mac1105-build/build.js from master-trainer-drafts/MAC1105. Edit here after the build. */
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
 "lede": "The math behind every model. <b>29 lessons in 10 units</b>, every formula in plain English first, with type-in answers, quizzes that explain themselves, and an AI-math unit that goes past the syllabus.",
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
   "b": "How it counts",
   "s": "Quizzes and Your turn progress save on this device. A missed question comes back in a later lesson."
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
    "Ask the testing center and your advisor. The MDC competency sheet does not list prerequisites."
   ],
   [
    "Calculator",
    "Unknown until the syllabus"
   ]
  ]
 },
 "path": [
  {
   "t": "MDC · MAC 1105 competency sheet (official)",
   "u": "https://www.mdc.edu/asa/documents/competencies/pdf/MAC1105%20College%20Algebra.pdf",
   "s": "The college's own topic list. This trainer follows it.",
   "tag": "Official"
  },
  {
   "t": "OpenStax · College Algebra 2e (free textbook)",
   "u": "https://openstax.org/books/college-algebra-2e/pages/1-introduction-to-prerequisites",
   "s": "Opened and checked 2026-12-12. Every lesson links to its matching section.",
   "tag": "Free textbook"
  },
  {
   "t": "3Blue1Brown · Vectors",
   "u": "https://www.3blue1brown.com/lessons/vectors",
   "s": "Opened and checked. Used in the AI-math unit.",
   "tag": "Free video"
  },
  {
   "t": "Khan Academy (home)",
   "u": "https://www.khanacademy.org/",
   "s": "Home page only. Exact course pages were not verifiable, so none are linked.",
   "tag": "Free"
  },
  {
   "t": "Placement trainer (in this app)",
   "u": "accuplacer.html",
   "s": "Re-do the matching placement lesson first when a bridge note tells you to.",
   "tag": "In app"
  }
 ],
 "units": [
  {
   "id": "br",
   "title": "Warm-up bridge: absolute value",
   "lanes": [
    "A"
   ],
   "sum": "What you already own from the placement trainer, then absolute value equations and inequalities.",
   "lessons": [
    {
     "id": "1-1",
     "t": "Placement refresher: what you already own",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Algebra",
     "lanes": [
      "A"
     ],
     "mins": 20,
     "why": "A client sends you a spreadsheet where revenue is 3x + 5 dollars for x units, and asks how many units make $29. Before functions, quadratics and logs, you need the base: solve for x, read a slope, and use exponent rules without freezing. This lesson checks that you own them.",
     "learn": [
      {
       "h": "Solve a linear equation",
       "p": [
        "Undo operations in reverse order. To solve 3x + 5 = 29, subtract 5 from both sides, then divide both sides by 3. Whatever you do to one side, do to the other."
       ],
       "ex": "3x + 5 = 29 → 3x = 24 → x = 8."
      },
      {
       "h": "Slope is a rate of change",
       "p": [
        "<b>Slope</b> is rise over run: (y2 − y1) ÷ (x2 − x1). It tells you how much the output changes when the input goes up by 1."
       ],
       "ex": "From (1, 2) to (3, 8): (8 − 2) ÷ (3 − 1) = 3."
      },
      {
       "h": "Exponent rules",
       "p": [
        "Same base, multiply: add the exponents. Same base, divide: subtract. A negative exponent means flip: x^−2 = 1/x²."
       ],
       "ex": "x² · x³ = x⁵, and 2^−3 = 1/8."
      }
     ],
     "worked": {
      "setup": "Solve 2x − 7 = 11.",
      "steps": [
       {
        "do": "Add 7 to both sides.",
        "why": "This undoes the −7."
       },
       {
        "do": "You get 2x = 18.",
        "why": "Now x is only multiplied by 2."
       },
       {
        "do": "Divide both sides by 2.",
        "why": "This undoes the multiplication."
       }
      ],
      "result": "Answer: x = 9."
     },
     "turn": {
      "q": "Solve <b>4x + 3 = 27</b>. Type just the number.",
      "a": [
       "6",
       "x=6"
      ],
      "hint": "Subtract 3 from both sides first, then divide by 4.",
      "sol": "4x = 24, so x = 6."
     },
     "field": {
      "client": "Revenue model for a small client",
      "ask": "Revenue = 3x + 5 is a linear function. Slope 3 means each unit adds $3. You will see this shape again as f(x) = mx + b."
     },
     "explain": "In your own words: what does the slope of a line tell a client about their data?",
     "quiz": [
      {
       "q": "Solve 5x − 4 = 21.",
       "o": [
        "x = 5",
        "x = 4",
        "x = 25/5 − 4",
        "x = 3.4"
       ],
       "a": 0,
       "why": "Add 4 to get 5x = 25, then divide by 5."
      },
      {
       "q": "What is the slope through (0, 1) and (4, 9)?",
       "o": [
        "1/2",
        "2",
        "8",
        "4"
       ],
       "a": 1,
       "why": "Rise is 9 − 1 = 8, run is 4 − 0 = 4, and 8 ÷ 4 = 2."
      },
      {
       "q": "Simplify x⁴ · x⁵.",
       "o": [
        "x¹",
        "2x⁹",
        "x⁹",
        "x²⁰"
       ],
       "a": 2,
       "why": "Same base multiplied: add exponents, 4 + 5 = 9."
      },
      {
       "q": "What is 2^−3?",
       "o": [
        "−8",
        "−6",
        "8",
        "1/8"
       ],
       "a": 3,
       "why": "A negative exponent flips the base: 1/2³ = 1/8."
      },
      {
       "q": "What is 15% of 200?",
       "o": [
        "30",
        "15",
        "3",
        "300"
       ],
       "a": 0,
       "why": "0.15 × 200 = 30."
      }
     ],
     "cards": [
      [
       "Slope",
       "Rise over run. How much the output changes when the input goes up by 1."
      ],
      [
       "Linear equation",
       "An equation where the variable is only multiplied and added, like 3x + 5 = 29."
      ]
     ],
     "best": {
      "t": "OpenStax College Algebra 2e · 1.1 Real Numbers: Algebra Essentials",
      "u": "https://openstax.org/books/college-algebra-2e/pages/1-1-real-numbers-algebra-essentials",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems."
     },
     "bridge": {
      "t": "Placement trainer: Solving linear equations, Slope and graphing lines",
      "u": "accuplacer.html",
      "s": "Re-do lessons 3-2 and 4-1 there first if any quiz question above felt shaky."
     },
     "exam": {
      "cert": "MAC 1105 College Algebra",
      "tip": "MDC lists a placement route into MAC 1105. Ask the testing center and your advisor for the current rule."
     },
     "img": "media/lesson-mac1105-1-1.jpg",
     "imgAlt": "Picture for this lesson: a worn leather toolbox open on a desk, brass wrench and ruler inside",
     "refresh": "mac1105.1_1"
    },
    {
     "id": "1-2",
     "t": "Absolute value equations",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Algebra",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "A forecasting model predicted 120 sales and the client says the real number was \"within 15 of that\". That is an absolute value statement: |actual − 120| = 15. Quality checks on model error use exactly this idea.",
     "learn": [
      {
       "h": "What absolute value means",
       "p": [
        "<b>Absolute value</b> |x| is the distance from 0, so it is never negative. |x − 3| is the distance from x to 3."
       ],
       "ex": "|−7| = 7 and |7| = 7."
      },
      {
       "h": "The two-case rule",
       "p": [
        "If |A| = k and k is positive, then A = k or A = −k. You split into two equations and solve each. Always isolate the absolute value first."
       ],
       "ex": "|2x − 1| = 7 → 2x − 1 = 7 or 2x − 1 = −7 → x = 4 or x = −3."
      },
      {
       "h": "No solution",
       "p": [
        "If the absolute value is set equal to a negative number, there is no solution, because a distance cannot be negative."
       ],
       "ex": "|x + 2| = −5 has no solution."
      }
     ],
     "worked": {
      "setup": "Solve |2x − 1| = 7.",
      "steps": [
       {
        "do": "Split into two cases: 2x − 1 = 7 and 2x − 1 = −7.",
        "why": "A distance of 7 can be on either side."
       },
       {
        "do": "Case 1: 2x = 8, so x = 4.",
        "why": "Add 1, then divide by 2."
       },
       {
        "do": "Case 2: 2x = −6, so x = −3.",
        "why": "Same steps with −7."
       },
       {
        "do": "Check both in the original.",
        "why": "|8 − 1| = 7 and |−6 − 1| = 7. Both work."
       }
      ],
      "result": "Answer: x = 4 or x = −3."
     },
     "turn": {
      "q": "Solve <b>|x + 2| = 5</b>. Type both answers separated by a comma, like 1,2.",
      "a": [
       "3,-7",
       "-7,3",
       "x=3orx=-7",
       "x=-7orx=3",
       "3or-7",
       "-7or3"
      ],
      "hint": "Write x + 2 = 5 and x + 2 = −5.",
      "sol": "x + 2 = 5 gives x = 3. x + 2 = −5 gives x = −7."
     },
     "field": {
      "client": "Forecast error check",
      "ask": "\"Within 15 of the forecast\" means |actual − forecast| ≤ 15. Solving |actual − 120| = 15 gives the edges: 105 and 135."
     },
     "explain": "In your own words: why does an absolute value equation usually have two answers?",
     "quiz": [
      {
       "q": "Solve |x − 4| = 6.",
       "o": [
        "No solution",
        "x = 10 or x = −2",
        "x = 10 only",
        "x = 2 or x = −10"
       ],
       "a": 1,
       "why": "x − 4 = 6 gives 10, and x − 4 = −6 gives −2."
      },
      {
       "q": "Solve |3x| = 12.",
       "o": [
        "x = 36 or x = −36",
        "No solution",
        "x = 4 or x = −4",
        "x = 4 only"
       ],
       "a": 2,
       "why": "3x = 12 or 3x = −12, so x = ±4."
      },
      {
       "q": "Solve |x + 1| = −3.",
       "o": [
        "x = 2 or x = −4",
        "x = −3",
        "x = 2",
        "No solution"
       ],
       "a": 3,
       "why": "An absolute value cannot equal a negative number."
      },
      {
       "q": "Solve |2x + 3| − 4 = 5. What do you do first?",
       "o": [
        "Add 4 to isolate the absolute value",
        "Split into two cases right away",
        "Divide by 2",
        "Subtract 3"
       ],
       "a": 0,
       "why": "Isolate |2x + 3| = 9 first. Then split: 2x + 3 = 9 or −9, so x = 3 or x = −6."
      },
      {
       "q": "How many solutions does |x| = 0 have?",
       "o": [
        "Infinitely many",
        "One: x = 0",
        "Two",
        "None"
       ],
       "a": 1,
       "why": "0 and −0 are the same number, so there is only one."
      }
     ],
     "cards": [
      [
       "Absolute value",
       "Distance from zero, never negative."
      ],
      [
       "Isolate",
       "Get the absolute value alone on one side before splitting into cases."
      ]
     ],
     "best": {
      "t": "OpenStax College Algebra 2e · 2.7 Linear Inequalities and Absolute Value Inequalities",
      "u": "https://openstax.org/books/college-algebra-2e/pages/2-7-linear-inequalities-and-absolute-value-inequalities",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "_cHbhzQVd7Y",
       "t": "How To Solve Absolute Value Equations, Basic Introduction",
       "by": "The Organic Chemistry Tutor"
      }
     },
     "bridge": {
      "t": "Placement trainer: Absolute value",
      "u": "accuplacer.html",
      "s": "Lesson 1-2 there covers the distance idea first."
     },
     "img": "media/lesson-mac1105-1-2.jpg",
     "imgAlt": "Picture for this lesson: a brass pocket compass beside two small brass pins on a map, equal distance each side",
     "refresh": "mac1105.1_2"
    },
    {
     "id": "1-3",
     "t": "Absolute value inequalities",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Algebra",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "A client sets an alert: flag any day when the model's error is more than 10 away from zero. That is |error| > 10. Inequalities describe an acceptable range, which is how real monitoring works.",
     "learn": [
      {
       "h": "Less than means between",
       "p": [
        "|x| < a means −a < x < a. The values are within a of zero. The picture is one connected interval."
       ],
       "ex": "|x| < 4 → −4 < x < 4."
      },
      {
       "h": "Greater than means outside",
       "p": [
        "|x| > a means x < −a or x > a. The values are far from zero, so the picture is two pieces going outward."
       ],
       "ex": "|x| > 4 → x < −4 or x > 4."
      },
      {
       "h": "Shifted center",
       "p": [
        "|x − c| < a means x is within a of c: c − a < x < c + a."
       ],
       "ex": "|x − 5| ≤ 2 → 3 ≤ x ≤ 7."
      }
     ],
     "worked": {
      "setup": "Solve |2x − 3| < 5.",
      "steps": [
       {
        "do": "Rewrite as −5 < 2x − 3 < 5.",
        "why": "Less than means between."
       },
       {
        "do": "Add 3 to all three parts: −2 < 2x < 8.",
        "why": "Do the same thing to every part."
       },
       {
        "do": "Divide all parts by 2: −1 < x < 4.",
        "why": "Dividing by a positive keeps the direction."
       }
      ],
      "result": "Answer: −1 < x < 4."
     },
     "turn": {
      "q": "Solve <b>|x − 1| ≤ 3</b>. Type the interval as two numbers, like -5,5 (smallest first, endpoints included).",
      "a": [
       "-2,4",
       "-2≤x≤4",
       "[-2,4]",
       "-2<=x<=4"
      ],
      "hint": "Rewrite as −3 ≤ x − 1 ≤ 3 and add 1 to every part.",
      "sol": "−3 ≤ x − 1 ≤ 3 gives −2 ≤ x ≤ 4."
     },
     "field": {
      "client": "Model monitoring alert",
      "ask": "\"Alert when |error| > 10\" splits the number line into two alarm zones: error below −10 or above 10. Anything between is fine."
     },
     "explain": "In your own words: how do you decide between \"and\" (between) and \"or\" (outside) for an absolute value inequality?",
     "quiz": [
      {
       "q": "Solve |x| < 6.",
       "o": [
        "x < 6",
        "x > −6",
        "−6 < x < 6",
        "x < −6 or x > 6"
       ],
       "a": 2,
       "why": "Less than means between the negative and the positive."
      },
      {
       "q": "Solve |x| ≥ 2.",
       "o": [
        "−2 ≤ x ≤ 2",
        "x ≥ 2",
        "x ≤ −2",
        "x ≤ −2 or x ≥ 2"
       ],
       "a": 3,
       "why": "Greater than means outside: far from zero on either side."
      },
      {
       "q": "Solve |x − 2| < 3.",
       "o": [
        "−1 < x < 5",
        "x < −1 or x > 5",
        "−5 < x < 1",
        "1 < x < 5"
       ],
       "a": 0,
       "why": "−3 < x − 2 < 3, then add 2: −1 < x < 5."
      },
      {
       "q": "Solve |2x + 1| > 7.",
       "o": [
        "x < 3",
        "x < −4 or x > 3",
        "−4 < x < 3",
        "x > 3"
       ],
       "a": 1,
       "why": "2x + 1 > 7 gives x > 3, or 2x + 1 < −7 gives x < −4."
      },
      {
       "q": "Solve |x + 4| < −2.",
       "o": [
        "x < −6",
        "x = −4",
        "No solution",
        "All real numbers"
       ],
       "a": 2,
       "why": "A distance can never be less than a negative number."
      }
     ],
     "cards": [
      [
       "Interval",
       "A connected stretch of the number line, like −1 < x < 4."
      ],
      [
       "Compound inequality",
       "Two inequalities joined by \"and\" or \"or\"."
      ]
     ],
     "best": {
      "t": "OpenStax College Algebra 2e · 2.7 Linear Inequalities and Absolute Value Inequalities",
      "u": "https://openstax.org/books/college-algebra-2e/pages/2-7-linear-inequalities-and-absolute-value-inequalities",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "3LN0IDooaIE",
       "t": "Solving Absolute Value Equations and Inequalities",
       "by": "The Organic Chemistry Tutor"
      }
     },
     "bridge": {
      "t": "Placement trainer: Linear inequalities",
      "u": "accuplacer.html",
      "s": "Lesson 3-3 there covers flipping the sign when dividing by a negative."
     },
     "img": "media/lesson-mac1105-1-3.jpg",
     "imgAlt": "Picture for this lesson: a wooden corridor-shaped slot between two brass bookends, a marble resting inside",
     "refresh": "mac1105.1_3"
    }
   ],
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "What you already own from the placement trainer, then absolute value equations and inequalities."
     ]
    }
   ],
   "terms": [
    [
     "Slope",
     "Rise over run. How much the output changes when the input goes up by 1."
    ],
    [
     "Linear equation",
     "An equation where the variable is only multiplied and added, like 3x + 5 = 29."
    ],
    [
     "Absolute value",
     "Distance from zero, never negative."
    ],
    [
     "Isolate",
     "Get the absolute value alone on one side before splitting into cases."
    ],
    [
     "Interval",
     "A connected stretch of the number line, like −1 < x < 4."
    ],
    [
     "Compound inequality",
     "Two inequalities joined by \"and\" or \"or\"."
    ]
   ],
   "fde": "Revenue = 3x + 5 is a linear function. Slope 3 means each unit adds $3. You will see this shape again as f(x) = mx + b.",
   "res": [
    {
     "t": "OpenStax College Algebra 2e · 1.1 Real Numbers: Algebra Essentials",
     "u": "https://openstax.org/books/college-algebra-2e/pages/1-1-real-numbers-algebra-essentials",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    },
    {
     "t": "OpenStax College Algebra 2e · 2.7 Linear Inequalities and Absolute Value Inequalities",
     "u": "https://openstax.org/books/college-algebra-2e/pages/2-7-linear-inequalities-and-absolute-value-inequalities",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    },
    {
     "t": "OpenStax College Algebra 2e · 2.7 Linear Inequalities and Absolute Value Inequalities",
     "u": "https://openstax.org/books/college-algebra-2e/pages/2-7-linear-inequalities-and-absolute-value-inequalities",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    }
   ],
   "quiz": [
    {
     "q": "Solve 5x − 4 = 21.",
     "o": [
      "x = 5",
      "x = 4",
      "x = 25/5 − 4",
      "x = 3.4"
     ],
     "a": 0,
     "why": "Add 4 to get 5x = 25, then divide by 5."
    },
    {
     "q": "Solve |x − 4| = 6.",
     "o": [
      "No solution",
      "x = 10 or x = −2",
      "x = 10 only",
      "x = 2 or x = −10"
     ],
     "a": 1,
     "why": "x − 4 = 6 gives 10, and x − 4 = −6 gives −2."
    },
    {
     "q": "Solve |x| < 6.",
     "o": [
      "x < 6",
      "x > −6",
      "−6 < x < 6",
      "x < −6 or x > 6"
     ],
     "a": 2,
     "why": "Less than means between the negative and the positive."
    }
   ],
   "teach": "In your own words: what does the slope of a line tell a client about their data?"
  },
  {
   "id": "cx",
   "title": "Complex numbers",
   "lanes": [
    "A"
   ],
   "sum": "Square roots of negatives, powers of i, and arithmetic with complex numbers.",
   "lessons": [
    {
     "id": "2-1",
     "t": "Square roots of negatives, i and its powers",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Algebra",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "Signal processing and some ML libraries return complex numbers. If you have never met i, an error message like \"complex result\" looks like a bug. It is not. It is a number with two parts, and you need to read it.",
     "learn": [
      {
       "h": "Defining i",
       "p": [
        "Real numbers cannot square to a negative. So mathematicians define <b>i</b> as the number with i² = −1, which means i = √−1."
       ],
       "ex": "√−9 = √9 · √−1 = 3i."
      },
      {
       "h": "Powers of i repeat",
       "p": [
        "The powers of i cycle every 4 steps: i¹ = i, i² = −1, i³ = −i, i⁴ = 1, and then it starts over. To find a big power, divide the exponent by 4 and use the remainder."
       ],
       "ex": "i^10: 10 ÷ 4 leaves remainder 2, so i^10 = i² = −1."
      },
      {
       "h": "Complex numbers",
       "p": [
        "A <b>complex number</b> is written a + bi, where a and b are real. The a is the real part and b is the imaginary part."
       ],
       "ex": "3 + 4i has real part 3 and imaginary part 4."
      }
     ],
     "worked": {
      "setup": "Simplify i^27.",
      "steps": [
       {
        "do": "Divide 27 by 4: 27 = 4 × 6 + 3.",
        "why": "Only the remainder matters because every 4 powers returns to 1."
       },
       {
        "do": "Remainder is 3, so i^27 = i³.",
        "why": "Reduce to the cycle."
       },
       {
        "do": "i³ = i² · i = −1 · i = −i.",
        "why": "Use the definition i² = −1."
       }
      ],
      "result": "Answer: −i."
     },
     "turn": {
      "q": "Simplify <b>i^10</b>. Type the answer, like -i or 1.",
      "a": [
       "-1"
      ],
      "hint": "10 ÷ 4 leaves remainder 2. What is i²?",
      "sol": "i^10 = i² = −1."
     },
     "field": {
      "client": "Reading a \"complex result\" error",
      "ask": "A library returns 2 + 3i from a function you expected to be real. The real part is 2 and the imaginary part is 3. That usually means a square root or log of a negative got in somewhere."
     },
     "explain": "In your own words: why do the powers of i repeat every 4 steps?",
     "quiz": [
      {
       "q": "√−25 = ?",
       "o": [
        "−5i",
        "5i",
        "−5",
        "5"
       ],
       "a": 1,
       "why": "√25 = 5 and √−1 = i, so √−25 = 5i."
      },
      {
       "q": "What is i²?",
       "o": [
        "i",
        "−i",
        "−1",
        "1"
       ],
       "a": 2,
       "why": "This is the definition of i."
      },
      {
       "q": "What is i^4?",
       "o": [
        "−1",
        "i",
        "0",
        "1"
       ],
       "a": 3,
       "why": "i⁴ = (i²)² = (−1)² = 1."
      },
      {
       "q": "What is i^15?",
       "o": [
        "−i",
        "i",
        "1",
        "−1"
       ],
       "a": 0,
       "why": "15 ÷ 4 leaves remainder 3, and i³ = −i."
      },
      {
       "q": "In 7 − 2i, what is the imaginary part?",
       "o": [
        "−2i",
        "−2",
        "7",
        "2i"
       ],
       "a": 1,
       "why": "The imaginary part is the number multiplying i, which is −2."
      }
     ],
     "cards": [
      [
       "Imaginary unit i",
       "The number with i² = −1."
      ],
      [
       "Complex number",
       "A number of the form a + bi."
      ]
     ],
     "best": {
      "t": "OpenStax College Algebra 2e · 2.4 Complex Numbers",
      "u": "https://openstax.org/books/college-algebra-2e/pages/2-4-complex-numbers",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "vRJqPo_zcnQ",
       "t": "Imaginary Numbers - Basic Introduction",
       "by": "The Organic Chemistry Tutor"
      }
     },
     "img": "media/lesson-mac1105-2-1.jpg",
     "imgAlt": "Picture for this lesson: a curled brass spiral spring standing on end beside an antique mirror",
     "refresh": "mac1105.2_1"
    },
    {
     "id": "2-2",
     "t": "Operating on complex numbers",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Algebra",
     "lanes": [
      "A"
     ],
     "mins": 30,
     "why": "A complex number is two numbers traveling together: a real part and an imaginary part. Adding or multiplying them is just careful bookkeeping, and the same bookkeeping habit helps when you join two data tables.",
     "learn": [
      {
       "h": "Add and subtract",
       "p": [
        "Combine real parts together and imaginary parts together, like combining like terms."
       ],
       "ex": "(3 + 4i) + (1 − 6i) = 4 − 2i."
      },
      {
       "h": "Multiply",
       "p": [
        "Use FOIL (First, Outer, Inner, Last) like normal binomials, then replace i² with −1."
       ],
       "ex": "(2 + i)(3 + 4i) = 6 + 8i + 3i + 4i² = 6 + 11i − 4 = 2 + 11i."
      },
      {
       "h": "Divide using the conjugate",
       "p": [
        "The <b>conjugate</b> of a + bi is a − bi. Multiply the top and bottom by the conjugate of the bottom, so the bottom becomes a real number. The product (a + bi)(a − bi) = a² + b²."
       ],
       "ex": "1/(2 + i) = (2 − i)/((2 + i)(2 − i)) = (2 − i)/5."
      }
     ],
     "worked": {
      "setup": "Multiply (2 + i)(3 + 4i).",
      "steps": [
       {
        "do": "FOIL: 2·3 = 6, 2·4i = 8i, i·3 = 3i, i·4i = 4i².",
        "why": "Four products from two binomials."
       },
       {
        "do": "Combine the i terms: 8i + 3i = 11i.",
        "why": "Like terms."
       },
       {
        "do": "Replace 4i² with −4.",
        "why": "Because i² = −1."
       },
       {
        "do": "6 − 4 = 2, so the result is 2 + 11i.",
        "why": "Real part plus imaginary part."
       }
      ],
      "result": "Answer: 2 + 11i."
     },
     "turn": {
      "q": "Compute <b>(3 + 2i)(1 + i)</b>. Type it as a + bi, like 2+5i.",
      "a": [
       "1+5i"
      ],
      "hint": "FOIL gives 3 + 3i + 2i + 2i². Remember i² = −1.",
      "sol": "3 + 3i + 2i + 2i² = 3 + 5i − 2 = 1 + 5i."
     },
     "field": {
      "client": "Check a signal calculation",
      "ask": "If a script returns (2 + 11i), you can verify it by hand with FOIL. A habit of checking one result by hand catches wrong library settings early."
     },
     "explain": "In your own words: why does multiplying by the conjugate make the bottom of a fraction a real number?",
     "quiz": [
      {
       "q": "(4 + 3i) + (2 − 5i) = ?",
       "o": [
        "2 + 2i",
        "6 − 2",
        "6 − 2i",
        "6 + 8i"
       ],
       "a": 2,
       "why": "Add real parts: 4 + 2 = 6. Add imaginary parts: 3 − 5 = −2."
      },
      {
       "q": "(5 − i) − (2 + 3i) = ?",
       "o": [
        "3 + 2i",
        "7 + 2i",
        "3 − 2i",
        "3 − 4i"
       ],
       "a": 3,
       "why": "Real: 5 − 2 = 3. Imaginary: −1 − 3 = −4."
      },
      {
       "q": "(1 + i)(1 − i) = ?",
       "o": [
        "2",
        "0",
        "1 − i²",
        "2i"
       ],
       "a": 0,
       "why": "1 − i² = 1 − (−1) = 2."
      },
      {
       "q": "What is the conjugate of 3 − 4i?",
       "o": [
        "4 − 3i",
        "3 + 4i",
        "−3 + 4i",
        "−3 − 4i"
       ],
       "a": 1,
       "why": "Flip the sign of the imaginary part only."
      },
      {
       "q": "(2 + 3i)² = ?",
       "o": [
        "4 − 9",
        "13 + 12i",
        "−5 + 12i",
        "4 + 9i"
       ],
       "a": 2,
       "why": "4 + 12i + 9i² = 4 + 12i − 9 = −5 + 12i."
      }
     ],
     "cards": [
      [
       "Conjugate",
       "Same real part, opposite imaginary part. The conjugate of a + bi is a − bi."
      ],
      [
       "FOIL",
       "First, Outer, Inner, Last: the four products when multiplying two binomials."
      ]
     ],
     "best": {
      "t": "OpenStax College Algebra 2e · 2.4 Complex Numbers",
      "u": "https://openstax.org/books/college-algebra-2e/pages/2-4-complex-numbers",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "fPtyZKuDUV4",
       "t": "Learn the basic operations of complex numbers",
       "by": "Brian McLogan"
      }
     },
     "img": "media/lesson-mac1105-2-2.jpg",
     "imgAlt": "Picture for this lesson: two interlocking brass gears with a leather strap, one gear a mirror image",
     "refresh": "mac1105.2_2"
    }
   ],
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "Square roots of negatives, powers of i, and arithmetic with complex numbers."
     ]
    }
   ],
   "terms": [
    [
     "Imaginary unit i",
     "The number with i² = −1."
    ],
    [
     "Complex number",
     "A number of the form a + bi."
    ],
    [
     "Conjugate",
     "Same real part, opposite imaginary part. The conjugate of a + bi is a − bi."
    ],
    [
     "FOIL",
     "First, Outer, Inner, Last: the four products when multiplying two binomials."
    ]
   ],
   "fde": "A library returns 2 + 3i from a function you expected to be real. The real part is 2 and the imaginary part is 3. That usually means a square root or log of a negative got in somewhere.",
   "res": [
    {
     "t": "OpenStax College Algebra 2e · 2.4 Complex Numbers",
     "u": "https://openstax.org/books/college-algebra-2e/pages/2-4-complex-numbers",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    },
    {
     "t": "OpenStax College Algebra 2e · 2.4 Complex Numbers",
     "u": "https://openstax.org/books/college-algebra-2e/pages/2-4-complex-numbers",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    }
   ],
   "quiz": [
    {
     "q": "√−25 = ?",
     "o": [
      "−5i",
      "5i",
      "−5",
      "5"
     ],
     "a": 1,
     "why": "√25 = 5 and √−1 = i, so √−25 = 5i."
    },
    {
     "q": "(4 + 3i) + (2 − 5i) = ?",
     "o": [
      "2 + 2i",
      "6 − 2",
      "6 − 2i",
      "6 + 8i"
     ],
     "a": 2,
     "why": "Add real parts: 4 + 2 = 6. Add imaginary parts: 3 − 5 = −2."
    }
   ],
   "teach": "In your own words: why do the powers of i repeat every 4 steps?"
  },
  {
   "id": "fn",
   "title": "Functions",
   "lanes": [
    "A"
   ],
   "sum": "Notation, domain and range, combining, inverses, transformations, symmetry and piecewise functions.",
   "lessons": [
    {
     "id": "3-1",
     "t": "What a function is, and f(x) notation",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Functions",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "An API takes a customer ID and returns one balance. Give it the same ID twice and you expect the same balance. That \"one input, one output\" rule is exactly what a function is in math, and f(x) is how you write the call.",
     "learn": [
      {
       "h": "The definition",
       "p": [
        "A <b>function</b> is a rule that gives exactly one output for each input. The input is x (the domain value) and the output is f(x), read \"f of x\"."
       ],
       "ex": "If f(x) = 2x + 1 then f(3) = 7."
      },
      {
       "h": "Evaluating",
       "p": [
        "To evaluate f at a number, replace every x with that number (use parentheses) and simplify."
       ],
       "ex": "f(x) = x² − 3x. f(−2) = (−2)² − 3(−2) = 4 + 6 = 10."
      },
      {
       "h": "Evaluating with expressions",
       "p": [
        "You can plug in an expression, not just a number. Replace x with the whole expression in parentheses."
       ],
       "ex": "f(a + 1) = (a + 1)² − 3(a + 1)."
      }
     ],
     "worked": {
      "setup": "If f(x) = x² − 3x, find f(−2).",
      "steps": [
       {
        "do": "Replace x with (−2).",
        "why": "f(−2) = (−2)² − 3(−2)."
       },
       {
        "do": "Square: (−2)² = 4.",
        "why": "A negative squared is positive."
       },
       {
        "do": "−3 · (−2) = +6.",
        "why": "Negative times negative."
       },
       {
        "do": "4 + 6 = 10.",
        "why": "Add."
       }
      ],
      "result": "Answer: f(−2) = 10."
     },
     "turn": {
      "q": "If <b>g(x) = 2x² + 1</b>, find g(3). Type the number.",
      "a": [
       "19"
      ],
      "hint": "Square first: 3² = 9, then multiply by 2 and add 1.",
      "sol": "2(9) + 1 = 19."
     },
     "field": {
      "client": "Price API",
      "ask": "price(quantity) = 4·quantity + 10. Calling price(5) returns 30. Writing it as p(q) = 4q + 10 is the math version of the same call."
     },
     "explain": "In your own words: why can one input never have two outputs in a function?",
     "quiz": [
      {
       "q": "If f(x) = 3x − 2, find f(4).",
       "o": [
        "14",
        "−2",
        "10",
        "12"
       ],
       "a": 2,
       "why": "3(4) − 2 = 12 − 2 = 10."
      },
      {
       "q": "If f(x) = x² + 1, find f(−3).",
       "o": [
        "−8",
        "−10",
        "8",
        "10"
       ],
       "a": 3,
       "why": "(−3)² + 1 = 9 + 1 = 10."
      },
      {
       "q": "Which relation is a function? Inputs to outputs.",
       "o": [
        "1→2, 2→3, 3→2",
        "1→2, 1→3, 2→4",
        "5→1, 5→2, 6→3",
        "0→1, 0→0, 1→1"
       ],
       "a": 0,
       "why": "Each input has exactly one output. Outputs may repeat; inputs may not give two outputs."
      },
      {
       "q": "If f(x) = 2x, what is f(a + 1)?",
       "o": [
        "a + 2",
        "2a + 2",
        "2a + 1",
        "2a"
       ],
       "a": 1,
       "why": "Replace x with (a + 1): 2(a + 1) = 2a + 2."
      },
      {
       "q": "In f(x) = 5x, what is the input when the output is 20?",
       "o": [
        "15",
        "25",
        "4",
        "100"
       ],
       "a": 2,
       "why": "5x = 20 gives x = 4."
      }
     ],
     "cards": [
      [
       "Function",
       "A rule that gives exactly one output for each input."
      ],
      [
       "f(x)",
       "The output of f when the input is x."
      ]
     ],
     "best": {
      "t": "OpenStax College Algebra 2e · 3.1 Functions and Function Notation",
      "u": "https://openstax.org/books/college-algebra-2e/pages/3-1-functions-and-function-notation",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems."
     },
     "bridge": {
      "t": "Placement trainer: Functions and function notation",
      "u": "accuplacer.html",
      "s": "Lesson 7-2 there is the short version of this lesson."
     },
     "exam": {
      "cert": "MAC 1105 College Algebra",
      "tip": "Know how to read f(x) notation aloud and by hand. Calculator rules for MAC 1105 are unknown until the syllabus."
     },
     "img": "media/lesson-mac1105-3-1.jpg",
     "imgAlt": "Picture for this lesson: a brass vending-style slot machine mechanism on a desk, a single coin entering one slot",
     "refresh": "mac1105.3_1"
    },
    {
     "id": "3-2",
     "t": "Vertical line test, domain and range",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Functions",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "A dashboard chart can have a gap: no data between 2 and 3, or a metric that can never go below 0. The set of allowed inputs (domain) and possible outputs (range) is how you describe those limits to a client.",
     "learn": [
      {
       "h": "Vertical line test",
       "p": [
        "If any vertical line crosses a graph in more than one point, it is NOT a function, since one x would have two y values."
       ],
       "ex": "A circle fails the test. A straight non-vertical line passes it."
      },
      {
       "h": "Domain",
       "p": [
        "The <b>domain</b> is every input value that works. Two common limits: you cannot divide by 0, and you cannot take the square root of a negative (in real numbers)."
       ],
       "ex": "f(x) = 1/(x − 2): x cannot be 2, so the domain is all real numbers except 2."
      },
      {
       "h": "Range",
       "p": [
        "The <b>range</b> is every output the function actually produces. Look at the graph's lowest and highest points, or think about what values are possible."
       ],
       "ex": "f(x) = x² has range y ≥ 0, since squares are never negative."
      }
     ],
     "worked": {
      "setup": "Find the domain of f(x) = √(x − 3).",
      "steps": [
       {
        "do": "The inside of a square root cannot be negative.",
        "why": "Real-number rule."
       },
       {
        "do": "Set x − 3 ≥ 0.",
        "why": "Inside must be zero or positive."
       },
       {
        "do": "Solve: x ≥ 3.",
        "why": "Add 3 to both sides."
       }
      ],
      "result": "Answer: x ≥ 3 (written [3, ∞))."
     },
     "turn": {
      "q": "Find the domain of <b>f(x) = 1/(x + 5)</b>. Which single number is NOT allowed? Type the number.",
      "a": [
       "-5"
      ],
      "hint": "The bottom of a fraction cannot be 0. Solve x + 5 = 0.",
      "sol": "x + 5 = 0 when x = −5, so −5 is excluded."
     },
     "field": {
      "client": "Metric validity",
      "ask": "A conversion rate cannot be below 0 or above 1. That is a range, and it lets you spot a bug when a model returns 1.4."
     },
     "explain": "In your own words: what is the difference between domain and range?",
     "quiz": [
      {
       "q": "A circle on a graph is…",
       "o": [
        "a function",
        "a function if centered at 0",
        "undefined",
        "not a function"
       ],
       "a": 3,
       "why": "A vertical line through it hits two points, so it fails the test."
      },
      {
       "q": "Domain of f(x) = 1/(x − 4)?",
       "o": [
        "all real numbers except 4",
        "all real numbers",
        "x > 4",
        "x ≠ −4"
       ],
       "a": 0,
       "why": "x = 4 makes the bottom zero."
      },
      {
       "q": "Domain of f(x) = √(x + 2)?",
       "o": [
        "all real numbers",
        "x ≥ −2",
        "x ≥ 2",
        "x ≤ −2"
       ],
       "a": 1,
       "why": "x + 2 ≥ 0 gives x ≥ −2."
      },
      {
       "q": "Range of f(x) = x² + 1?",
       "o": [
        "all reals",
        "y ≤ 1",
        "y ≥ 1",
        "y ≥ 0"
       ],
       "a": 2,
       "why": "x² is at least 0, so x² + 1 is at least 1."
      },
      {
       "q": "Domain of f(x) = 3x + 7?",
       "o": [
        "x ≥ 0",
        "x ≠ 0",
        "x > −7/3",
        "all real numbers"
       ],
       "a": 3,
       "why": "A line has no restrictions."
      }
     ],
     "cards": [
      [
       "Domain",
       "All allowed inputs."
      ],
      [
       "Range",
       "All outputs the function actually produces."
      ],
      [
       "Vertical line test",
       "A graph is a function only if no vertical line touches it twice."
      ]
     ],
     "best": {
      "t": "OpenStax College Algebra 2e · 3.2 Domain and Range",
      "u": "https://openstax.org/books/college-algebra-2e/pages/3-2-domain-and-range",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "KirGQOwjBVI",
       "t": "Domain and Range of a Function From a Graph",
       "by": "The Organic Chemistry Tutor"
      }
     },
     "img": "media/lesson-mac1105-3-2.jpg",
     "imgAlt": "Picture for this lesson: a wooden stage-light frame with a narrow brass window and a ray of lamp light through it",
     "refresh": "mac1105.3_2"
    },
    {
     "id": "3-3",
     "t": "Combining and composing functions",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Functions",
     "lanes": [
      "A"
     ],
     "mins": 30,
     "why": "A pipeline cleans data, then a model scores it. The score is a function of a function: score(clean(x)). That nesting is called composition, and it is how every ML pipeline and every chained API call works.",
     "learn": [
      {
       "h": "Combining",
       "p": [
        "You can add, subtract, multiply or divide functions: (f + g)(x) = f(x) + g(x), and so on. For division, the bottom function cannot be 0."
       ],
       "ex": "f(x) = x², g(x) = 3x: (f + g)(x) = x² + 3x."
      },
      {
       "h": "Composition",
       "p": [
        "(f ∘ g)(x) = f(g(x)). Do g first, then feed its output into f. The order matters."
       ],
       "ex": "f(x) = x + 1, g(x) = 2x: f(g(x)) = 2x + 1, but g(f(x)) = 2x + 2."
      },
      {
       "h": "Domain of a composition",
       "p": [
        "The input must work in g, and g's output must work in f. Check both."
       ]
      }
     ],
     "worked": {
      "setup": "Let f(x) = x + 1 and g(x) = 2x. Find f(g(3)) and g(f(3)).",
      "steps": [
       {
        "do": "g(3) = 6.",
        "why": "Inside first."
       },
       {
        "do": "f(6) = 7.",
        "why": "Feed 6 into f."
       },
       {
        "do": "f(3) = 4, then g(4) = 8.",
        "why": "Other order."
       }
      ],
      "result": "Answers: f(g(3)) = 7 and g(f(3)) = 8. The order changes the result."
     },
     "turn": {
      "q": "If <b>f(x) = x² and g(x) = x + 3</b>, find f(g(2)). Type the number.",
      "a": [
       "25"
      ],
      "hint": "Do g(2) first, then square it.",
      "sol": "g(2) = 5, and f(5) = 25."
     },
     "field": {
      "client": "Pipeline order",
      "ask": "Cleaning then scoring is not the same as scoring then cleaning. Composition order is a real design decision."
     },
     "explain": "In your own words: why does f(g(x)) usually differ from g(f(x))?",
     "quiz": [
      {
       "q": "f(x) = 2x, g(x) = x − 1. Find f(g(5)).",
       "o": [
        "8",
        "9",
        "10",
        "4"
       ],
       "a": 0,
       "why": "g(5) = 4, then f(4) = 8."
      },
      {
       "q": "f(x) = 2x, g(x) = x − 1. Find g(f(5)).",
       "o": [
        "4",
        "9",
        "8",
        "10"
       ],
       "a": 1,
       "why": "f(5) = 10, then g(10) = 9."
      },
      {
       "q": "f(x) = x², g(x) = 3x. (f + g)(2) = ?",
       "o": [
        "36",
        "5",
        "10",
        "12"
       ],
       "a": 2,
       "why": "f(2) = 4, g(2) = 6, and 4 + 6 = 10."
      },
      {
       "q": "f(x) = x + 4, g(x) = x². Find f(g(x)).",
       "o": [
        "(x + 4)²",
        "x² + 16",
        "x + 16",
        "x² + 4"
       ],
       "a": 3,
       "why": "Put g(x) = x² into f: x² + 4."
      },
      {
       "q": "f(x) = x², g(x) = x − 2. (f · g)(3) = ?",
       "o": [
        "9",
        "1",
        "7",
        "3"
       ],
       "a": 0,
       "why": "f(3) = 9, g(3) = 1, product 9."
      }
     ],
     "cards": [
      [
       "Composition",
       "Feeding the output of one function into another: f(g(x))."
      ],
      [
       "(f + g)(x)",
       "f(x) + g(x)."
      ]
     ],
     "best": {
      "t": "OpenStax College Algebra 2e · 3.4 Composition of Functions",
      "u": "https://openstax.org/books/college-algebra-2e/pages/3-4-composition-of-functions",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "ZFPkQkURSxk",
       "t": "Composite Functions",
       "by": "The Organic Chemistry Tutor"
      }
     },
     "img": "media/lesson-mac1105-3-3.jpg",
     "imgAlt": "Picture for this lesson: two brass funnels connected end to end, a marble rolling through both",
     "refresh": "mac1105.3_3"
    },
    {
     "id": "3-4",
     "t": "Inverse functions",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Functions",
     "lanes": [
      "A"
     ],
     "mins": 30,
     "why": "Encrypt a message, decrypt it. Convert Celsius to Fahrenheit, convert it back. An inverse undoes a function. In ML, you often scale data going in and must undo the scaling on the predictions coming out.",
     "learn": [
      {
       "h": "What an inverse does",
       "p": [
        "The inverse f⁻¹ undoes f: f⁻¹(f(x)) = x. If f sends 3 to 7, then f⁻¹ sends 7 back to 3. (The −1 is a label, not an exponent.)"
       ],
       "ex": "f(x) = 2x + 1, f⁻¹(x) = (x − 1)/2."
      },
      {
       "h": "Finding it",
       "p": [
        "Write y = f(x). Swap x and y. Solve for y. That y is f⁻¹(x)."
       ],
       "ex": "y = 2x + 1 → x = 2y + 1 → y = (x − 1)/2."
      },
      {
       "h": "One-to-one",
       "p": [
        "Only a function that passes the <b>horizontal line test</b> (each output comes from exactly one input) has an inverse that is also a function. The graph of f⁻¹ is the graph of f reflected over the line y = x."
       ]
      }
     ],
     "worked": {
      "setup": "Find the inverse of f(x) = 3x − 6.",
      "steps": [
       {
        "do": "Write y = 3x − 6.",
        "why": "Rename f(x) as y."
       },
       {
        "do": "Swap: x = 3y − 6.",
        "why": "Inputs and outputs trade places."
       },
       {
        "do": "Add 6: x + 6 = 3y.",
        "why": "Start isolating y."
       },
       {
        "do": "Divide by 3: y = (x + 6)/3.",
        "why": "Done."
       }
      ],
      "result": "Answer: f⁻¹(x) = (x + 6)/3."
     },
     "turn": {
      "q": "Find the inverse of <b>f(x) = x + 9</b>. Type the rule, like x+1.",
      "a": [
       "x-9",
       "f(x)=x-9",
       "y=x-9"
      ],
      "hint": "Swap x and y, then solve for y.",
      "sol": "x = y + 9, so y = x − 9."
     },
     "field": {
      "client": "Undoing scaling",
      "ask": "If you scale a price with p = (price − 10)/5, the inverse is price = 5p + 10. Without it, your model predicts in the wrong units."
     },
     "explain": "In your own words: how can you check that two functions are inverses of each other?",
     "quiz": [
      {
       "q": "Inverse of f(x) = x − 4?",
       "o": [
        "4 − x",
        "x + 4",
        "−x + 4",
        "x/4"
       ],
       "a": 1,
       "why": "Swap and solve: y = x + 4."
      },
      {
       "q": "Inverse of f(x) = 2x?",
       "o": [
        "−2x",
        "x − 2",
        "x/2",
        "2/x"
       ],
       "a": 2,
       "why": "Undo multiplying by 2 by dividing by 2."
      },
      {
       "q": "Inverse of f(x) = (x + 1)/3?",
       "o": [
        "3x + 1",
        "(x − 1)/3",
        "3/(x + 1)",
        "3x − 1"
       ],
       "a": 3,
       "why": "x = (y + 1)/3 → 3x = y + 1 → y = 3x − 1."
      },
      {
       "q": "If f(2) = 7, what is f⁻¹(7)?",
       "o": [
        "2",
        "7",
        "1/7",
        "9"
       ],
       "a": 0,
       "why": "The inverse undoes f."
      },
      {
       "q": "Which function has no inverse that is a function over all reals?",
       "o": [
        "f(x) = x − 5",
        "f(x) = x²",
        "f(x) = 2x + 1",
        "f(x) = x³"
       ],
       "a": 1,
       "why": "x² fails the horizontal line test: 2 and −2 both give 4."
      }
     ],
     "cards": [
      [
       "Inverse function",
       "A function that undoes another: f⁻¹(f(x)) = x."
      ],
      [
       "Horizontal line test",
       "A function has an inverse function only if no horizontal line crosses its graph twice."
      ]
     ],
     "best": {
      "t": "OpenStax College Algebra 2e · 3.7 Inverse Functions",
      "u": "https://openstax.org/books/college-algebra-2e/pages/3-7-inverse-functions",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "TN4ybFiuV3k",
       "t": "Introduction to Inverse Functions",
       "by": "The Organic Chemistry Tutor"
      }
     },
     "img": "media/lesson-mac1105-3-4.jpg",
     "imgAlt": "Picture for this lesson: an antique key and its matching lock side by side on leather, brass chain between",
     "refresh": "mac1105.3_4"
    },
    {
     "id": "3-5",
     "t": "Graph transformations",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Functions",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "A chart legend reads \"baseline\", then a second line is the same shape shifted up by 5 and stretched. Knowing how shifts, flips and stretches change a graph lets you describe one curve from another in one sentence.",
     "learn": [
      {
       "h": "Shifts",
       "p": [
        "f(x) + k moves the graph up k. f(x − h) moves it right h (the sign feels backwards, but it is x − h). Outside changes move vertically; inside changes move horizontally."
       ],
       "ex": "f(x − 3) shifts right 3."
      },
      {
       "h": "Reflections",
       "p": [
        "−f(x) flips the graph over the x-axis (up becomes down). f(−x) flips it over the y-axis (left becomes right)."
       ]
      },
      {
       "h": "Stretches",
       "p": [
        "a·f(x) stretches vertically by a (if a is between 0 and 1 it compresses). Inside, f(bx) squeezes horizontally when b is bigger than 1."
       ]
      }
     ],
     "worked": {
      "setup": "Describe how g(x) = (x − 2)² + 3 comes from f(x) = x².",
      "steps": [
       {
        "do": "(x − 2): inside, shift right 2.",
        "why": "Inside changes move horizontally, opposite sign."
       },
       {
        "do": "+ 3: outside, shift up 3.",
        "why": "Outside changes move vertically."
       }
      ],
      "result": "Answer: Right 2, up 3."
     },
     "turn": {
      "q": "g(x) = −x² + 4 comes from f(x) = x². Type \"flip\" if it is reflected over the x-axis or \"none\" if not.",
      "a": [
       "flip",
       "reflectedoverthex-axis",
       "reflection"
      ],
      "hint": "The minus sign is outside, in front of the function.",
      "sol": "−f(x) reflects over the x-axis, then +4 moves it up 4."
     },
     "field": {
      "client": "Comparing two forecast lines",
      "ask": "\"Scenario B is the baseline shifted up 5 and compressed to half the swing\" is a precise one-line description from this lesson."
     },
     "explain": "In your own words: why does f(x − 3) move the graph right instead of left?",
     "quiz": [
      {
       "q": "f(x) + 5 does what to the graph?",
       "o": [
        "moves down 5",
        "moves left 5",
        "moves up 5",
        "moves right 5"
       ],
       "a": 2,
       "why": "Adding outside the function raises every output by 5."
      },
      {
       "q": "f(x + 2) does what?",
       "o": [
        "moves right 2",
        "moves up 2",
        "moves down 2",
        "moves left 2"
       ],
       "a": 3,
       "why": "x + 2 = x − (−2), so shift left 2."
      },
      {
       "q": "−f(x) does what?",
       "o": [
        "reflects over x-axis",
        "reflects over y-axis",
        "moves down",
        "moves left"
       ],
       "a": 0,
       "why": "Outputs change sign."
      },
      {
       "q": "f(−x) does what?",
       "o": [
        "shrinks",
        "reflects over y-axis",
        "reflects over x-axis",
        "shifts left"
       ],
       "a": 1,
       "why": "Inputs change sign, flipping left and right."
      },
      {
       "q": "2f(x) does what?",
       "o": [
        "stretches horizontally by 2",
        "moves right 2",
        "stretches vertically by 2",
        "moves up 2"
       ],
       "a": 2,
       "why": "Every output doubles."
      }
     ],
     "cards": [
      [
       "Transformation",
       "A shift, flip or stretch of a graph."
      ],
      [
       "Vertical shift",
       "Adding a number outside the function."
      ]
     ],
     "best": {
      "t": "OpenStax College Algebra 2e · 3.5 Transformation of Functions",
      "u": "https://openstax.org/books/college-algebra-2e/pages/3-5-transformation-of-functions",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "H8OQtxSRe_k",
       "t": "Graphing Quadratic Functions Using Transformations",
       "by": "The Organic Chemistry Tutor"
      }
     },
     "img": "media/lesson-mac1105-3-5.jpg",
     "imgAlt": "Picture for this lesson: a brass sliding ruler mechanism on a walnut rail, a small arch-shaped template at three positions",
     "refresh": "mac1105.3_5"
    },
    {
     "id": "3-6",
     "t": "Symmetry and piecewise functions",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Functions",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "A tax bill has brackets. A shipping fee is $5 up to 1 kg and $9 after that. Pricing rules like these are piecewise functions: different formulas for different input ranges.",
     "learn": [
      {
       "h": "Even and odd",
       "p": [
        "f is <b>even</b> if f(−x) = f(x): symmetric about the y-axis (like x²). f is <b>odd</b> if f(−x) = −f(x): symmetric about the origin (like x³)."
       ],
       "ex": "f(x) = x⁴ is even. f(x) = x³ is odd."
      },
      {
       "h": "Piecewise",
       "p": [
        "A <b>piecewise function</b> uses different formulas on different intervals. To evaluate, first find which interval the input is in, then use that formula only."
       ],
       "ex": "f(x) = x + 1 if x < 0; x² if x ≥ 0. f(−2) = −1, f(3) = 9."
      },
      {
       "h": "Absolute value as piecewise",
       "p": [
        "|x| = x if x ≥ 0 and −x if x < 0. That is why its graph is a V."
       ]
      }
     ],
     "worked": {
      "setup": "Evaluate f(−2) and f(3) for f(x) = x + 1 if x < 0, and x² if x ≥ 0.",
      "steps": [
       {
        "do": "−2 is less than 0, so use x + 1.",
        "why": "Pick the interval first."
       },
       {
        "do": "f(−2) = −2 + 1 = −1.",
        "why": "Plug in."
       },
       {
        "do": "3 is at least 0, so use x².",
        "why": "Other interval."
       },
       {
        "do": "f(3) = 9.",
        "why": "Plug in."
       }
      ],
      "result": "Answers: f(−2) = −1, f(3) = 9."
     },
     "turn": {
      "q": "Shipping: cost = 5 if weight ≤ 1, and 9 if weight > 1. Find the cost for weight 2.5. Type the number.",
      "a": [
       "9"
      ],
      "hint": "Which condition does 2.5 meet?",
      "sol": "2.5 > 1, so the cost is 9."
     },
     "field": {
      "client": "Shipping and tax brackets",
      "ask": "Fees and brackets are piecewise rules. Writing them as a piecewise function is how you turn a client's policy into code."
     },
     "explain": "In your own words: what is the difference between an even and an odd function?",
     "quiz": [
      {
       "q": "Is f(x) = x² even, odd or neither?",
       "o": [
        "odd",
        "neither",
        "both",
        "even"
       ],
       "a": 3,
       "why": "f(−x) = x² = f(x)."
      },
      {
       "q": "Is f(x) = x³ even, odd or neither?",
       "o": [
        "odd",
        "even",
        "neither",
        "both"
       ],
       "a": 0,
       "why": "f(−x) = −x³ = −f(x)."
      },
      {
       "q": "f(x) = 2x if x < 1; 5 if x ≥ 1. f(1) = ?",
       "o": [
        "7",
        "5",
        "2",
        "1"
       ],
       "a": 1,
       "why": "x = 1 is in the second piece (x ≥ 1)."
      },
      {
       "q": "f(x) = 2x if x < 1; 5 if x ≥ 1. f(0) = ?",
       "o": [
        "2",
        "1",
        "0",
        "5"
       ],
       "a": 2,
       "why": "0 < 1, so 2(0) = 0."
      },
      {
       "q": "Which graph is symmetric about the y-axis?",
       "o": [
        "an odd function",
        "any piecewise function",
        "any inverse",
        "an even function"
       ],
       "a": 3,
       "why": "Even functions mirror across the y-axis."
      }
     ],
     "cards": [
      [
       "Even function",
       "f(−x) = f(x): mirror image across the y-axis."
      ],
      [
       "Piecewise function",
       "A function with a different formula on each interval."
      ]
     ],
     "best": {
      "t": "OpenStax College Algebra 2e · 3.2 Domain and Range (includes piecewise functions)",
      "u": "https://openstax.org/books/college-algebra-2e/pages/3-2-domain-and-range",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "Uzw9tsGq2Pw",
       "t": "Graphing Piecewise Functions",
       "by": "The Organic Chemistry Tutor"
      }
     },
     "img": "media/lesson-mac1105-3-6.jpg",
     "imgAlt": "Picture for this lesson: a hinged wooden folding screen with two panels, one smooth and one angled",
     "refresh": "mac1105.3_6"
    }
   ],
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "Notation, domain and range, combining, inverses, transformations, symmetry and piecewise functions."
     ]
    }
   ],
   "terms": [
    [
     "Function",
     "A rule that gives exactly one output for each input."
    ],
    [
     "f(x)",
     "The output of f when the input is x."
    ],
    [
     "Domain",
     "All allowed inputs."
    ],
    [
     "Range",
     "All outputs the function actually produces."
    ],
    [
     "Vertical line test",
     "A graph is a function only if no vertical line touches it twice."
    ],
    [
     "Composition",
     "Feeding the output of one function into another: f(g(x))."
    ],
    [
     "(f + g)(x)",
     "f(x) + g(x)."
    ],
    [
     "Inverse function",
     "A function that undoes another: f⁻¹(f(x)) = x."
    ]
   ],
   "fde": "price(quantity) = 4·quantity + 10. Calling price(5) returns 30. Writing it as p(q) = 4q + 10 is the math version of the same call.",
   "res": [
    {
     "t": "OpenStax College Algebra 2e · 3.1 Functions and Function Notation",
     "u": "https://openstax.org/books/college-algebra-2e/pages/3-1-functions-and-function-notation",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    },
    {
     "t": "OpenStax College Algebra 2e · 3.2 Domain and Range",
     "u": "https://openstax.org/books/college-algebra-2e/pages/3-2-domain-and-range",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    },
    {
     "t": "OpenStax College Algebra 2e · 3.4 Composition of Functions",
     "u": "https://openstax.org/books/college-algebra-2e/pages/3-4-composition-of-functions",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    }
   ],
   "quiz": [
    {
     "q": "If f(x) = 3x − 2, find f(4).",
     "o": [
      "14",
      "−2",
      "10",
      "12"
     ],
     "a": 2,
     "why": "3(4) − 2 = 12 − 2 = 10."
    },
    {
     "q": "A circle on a graph is…",
     "o": [
      "a function",
      "a function if centered at 0",
      "undefined",
      "not a function"
     ],
     "a": 3,
     "why": "A vertical line through it hits two points, so it fails the test."
    },
    {
     "q": "f(x) = 2x, g(x) = x − 1. Find f(g(5)).",
     "o": [
      "8",
      "9",
      "10",
      "4"
     ],
     "a": 0,
     "why": "g(5) = 4, then f(4) = 8."
    }
   ],
   "teach": "In your own words: why can one input never have two outputs in a function?"
  },
  {
   "id": "qd",
   "title": "Quadratics",
   "lanes": [
    "A",
    "L"
   ],
   "sum": "Solve quadratics three ways, use the discriminant, graph parabolas and model with maximums and minimums.",
   "lessons": [
    {
     "id": "4-1",
     "t": "Solving quadratics: factor, complete the square, formula",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Algebra",
     "lanes": [
      "A"
     ],
     "mins": 35,
     "why": "A client's profit model is P(x) = −x² + 10x − 16, and they want to know the break-even points, where profit is 0. That is a quadratic equation, and you have three tools to solve it.",
     "learn": [
      {
       "h": "Standard form and factoring",
       "p": [
        "A <b>quadratic</b> is ax² + bx + c = 0. If it factors, set each factor to 0. This works because if A·B = 0, then A = 0 or B = 0."
       ],
       "ex": "x² − 5x + 6 = 0 → (x − 2)(x − 3) = 0 → x = 2 or x = 3."
      },
      {
       "h": "Completing the square",
       "p": [
        "Move the constant, add (b/2)² to both sides, then write the left side as a perfect square and take square roots (use ±)."
       ],
       "ex": "x² + 6x = 7 → x² + 6x + 9 = 16 → (x + 3)² = 16 → x = −3 ± 4."
      },
      {
       "h": "Quadratic formula",
       "p": [
        "It works for every quadratic: x = (−b ± √(b² − 4ac)) ÷ 2a. Identify a, b and c with their signs first."
       ],
       "ex": "x² + 2x − 3 = 0: a = 1, b = 2, c = −3."
      }
     ],
     "worked": {
      "setup": "Solve x² + 2x − 3 = 0 with the formula.",
      "steps": [
       {
        "do": "a = 1, b = 2, c = −3.",
        "why": "Read from standard form."
       },
       {
        "do": "b² − 4ac = 4 + 12 = 16.",
        "why": "−4(1)(−3) = +12."
       },
       {
        "do": "x = (−2 ± 4) ÷ 2.",
        "why": "√16 = 4."
       },
       {
        "do": "x = 1 or x = −3.",
        "why": "(−2 + 4)/2 = 1 and (−2 − 4)/2 = −3."
       }
      ],
      "result": "Answer: x = 1 or x = −3."
     },
     "turn": {
      "q": "Solve <b>x² − 7x + 12 = 0</b>. Type both answers separated by a comma, smallest first.",
      "a": [
       "3,4",
       "4,3"
      ],
      "hint": "Find two numbers that multiply to 12 and add to −7.",
      "sol": "(x − 3)(x − 4) = 0, so x = 3 or x = 4."
     },
     "field": {
      "client": "Break-even points",
      "ask": "Setting profit to 0 and solving gives the two break-even volumes. The quadratic formula always finds them, even when factoring fails."
     },
     "explain": "In your own words: why does the zero product property let you solve by factoring?",
     "quiz": [
      {
       "q": "Solve x² − 9 = 0.",
       "o": [
        "x = 9",
        "x = 3",
        "x = 0",
        "x = 3 or x = −3"
       ],
       "a": 3,
       "why": "x² = 9, so x = ±3."
      },
      {
       "q": "Solve x² − 5x + 6 = 0.",
       "o": [
        "x = 2 or x = 3",
        "x = −2 or x = −3",
        "x = 1 or x = 6",
        "x = 5 or x = 1"
       ],
       "a": 0,
       "why": "(x − 2)(x − 3) = 0."
      },
      {
       "q": "Solve x² + 4x = 5.",
       "o": [
        "x = 4",
        "x = 1 or x = −5",
        "x = −1 or x = 5",
        "x = 5"
       ],
       "a": 1,
       "why": "x² + 4x − 5 = 0 → (x + 5)(x − 1) = 0."
      },
      {
       "q": "In 2x² − 3x + 7 = 0, what is b?",
       "o": [
        "2",
        "7",
        "−3",
        "3"
       ],
       "a": 2,
       "why": "b is the coefficient of x, with its sign: −3."
      },
      {
       "q": "Complete the square: x² + 8x + ? is a perfect square. ? = ",
       "o": [
        "8",
        "64",
        "4",
        "16"
       ],
       "a": 3,
       "why": "(8/2)² = 16."
      }
     ],
     "cards": [
      [
       "Quadratic formula",
       "x = (−b ± √(b² − 4ac)) ÷ 2a."
      ],
      [
       "Zero product property",
       "If A·B = 0 then A = 0 or B = 0."
      ]
     ],
     "best": {
      "t": "OpenStax College Algebra 2e · 2.5 Quadratic Equations",
      "u": "https://openstax.org/books/college-algebra-2e/pages/2-5-quadratic-equations",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "D6NYI41jnes",
       "t": "Factoring vs Completing the Square vs Quadratic Formula",
       "by": "Brian McLogan"
      }
     },
     "bridge": {
      "t": "Placement trainer: Factoring and quadratics",
      "u": "accuplacer.html",
      "s": "Lesson 7-1 there covers factoring first."
     },
     "img": "media/lesson-mac1105-4-1.jpg",
     "imgAlt": "Picture for this lesson: a brass toolkit with three different-sized brass keys fanned out on a leather mat",
     "refresh": "mac1105.4_1"
    },
    {
     "id": "4-2",
     "t": "The discriminant",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Algebra",
     "lanes": [
      "A"
     ],
     "mins": 20,
     "why": "Before you promise a client that break-even points exist, you can check in one line whether the equation has real solutions at all. The discriminant is that one line.",
     "learn": [
      {
       "h": "Definition",
       "p": [
        "The <b>discriminant</b> is D = b² − 4ac, the part under the square root in the quadratic formula."
       ],
       "ex": "x² + 2x − 3: D = 4 + 12 = 16."
      },
      {
       "h": "What the sign means",
       "p": [
        "D > 0: two different real solutions. D = 0: exactly one real solution (repeated). D < 0: no real solutions, but two complex ones."
       ]
      },
      {
       "h": "Link to the graph",
       "p": [
        "The solutions are where the parabola crosses the x-axis. D > 0 means two crossings, D = 0 means it just touches, D < 0 means it never reaches the axis."
       ]
      }
     ],
     "worked": {
      "setup": "How many real solutions does x² + 2x + 5 = 0 have?",
      "steps": [
       {
        "do": "a = 1, b = 2, c = 5.",
        "why": "Read the coefficients."
       },
       {
        "do": "D = 4 − 20 = −16.",
        "why": "b² − 4ac."
       },
       {
        "do": "D is negative.",
        "why": "No real square root."
       }
      ],
      "result": "Answer: none. It has two complex solutions."
     },
     "turn": {
      "q": "Find the discriminant of <b>x² − 6x + 9</b>. Type the number.",
      "a": [
       "0"
      ],
      "hint": "b² − 4ac = 36 − 4(1)(9).",
      "sol": "36 − 36 = 0, so there is one repeated real solution."
     },
     "field": {
      "client": "Feasibility check",
      "ask": "Profit = −x² + 4x − 7 has D = 16 − 28 = −12 < 0. It never reaches 0, so there is no break-even and you can tell the client right away."
     },
     "explain": "In your own words: what does a negative discriminant tell you about the graph?",
     "quiz": [
      {
       "q": "D for x² + 4x + 1?",
       "o": [
        "12",
        "20",
        "0",
        "−12"
       ],
       "a": 0,
       "why": "16 − 4 = 12."
      },
      {
       "q": "D = 25. How many real solutions?",
       "o": [
        "three",
        "two",
        "one",
        "none"
       ],
       "a": 1,
       "why": "Positive D gives two."
      },
      {
       "q": "D = 0. How many real solutions?",
       "o": [
        "none",
        "infinitely many",
        "one",
        "two"
       ],
       "a": 2,
       "why": "The parabola touches the axis once."
      },
      {
       "q": "D = −3. The solutions are…",
       "o": [
        "real and equal",
        "real and different",
        "undefined",
        "complex"
       ],
       "a": 3,
       "why": "Negative D means complex solutions."
      },
      {
       "q": "For x² + kx + 9 = 0 to have one real solution, k could be…",
       "o": [
        "6",
        "3",
        "9",
        "0"
       ],
       "a": 0,
       "why": "D = k² − 36 = 0 gives k = ±6."
      }
     ],
     "cards": [
      [
       "Discriminant",
       "b² − 4ac. Its sign says how many real solutions."
      ]
     ],
     "best": {
      "t": "OpenStax College Algebra 2e · 2.5 Quadratic Equations",
      "u": "https://openstax.org/books/college-algebra-2e/pages/2-5-quadratic-equations",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "6fU9ZgwbU74",
       "t": "How To Determine The Discriminant of a Quadratic Equation",
       "by": "The Organic Chemistry Tutor"
      }
     },
     "img": "media/lesson-mac1105-4-2.jpg",
     "imgAlt": "Picture for this lesson: a brass balance with one empty pan and one weighted pan, a plumb line hanging",
     "refresh": "mac1105.4_2"
    },
    {
     "id": "4-3",
     "t": "Graphing quadratics and key features",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Algebra",
     "lanes": [
      "A"
     ],
     "mins": 30,
     "why": "A pricing curve peaks and then falls. The top of that curve is the best price. For a parabola, you can find the vertex and the intercepts from the equation without plotting a single point.",
     "learn": [
      {
       "h": "The parabola",
       "p": [
        "y = ax² + bx + c graphs as a <b>parabola</b>. If a > 0 it opens up (a valley), if a < 0 it opens down (a hill)."
       ]
      },
      {
       "h": "Vertex",
       "p": [
        "The vertex is the turning point. Its x-coordinate is −b ÷ 2a. Plug that x back into the function for the y-coordinate. The axis of symmetry is the vertical line through it."
       ],
       "ex": "y = x² − 4x + 3: x = 4/2 = 2, y = 4 − 8 + 3 = −1, vertex (2, −1)."
      },
      {
       "h": "Intercepts",
       "p": [
        "The y-intercept is c (set x = 0). The x-intercepts are the solutions of ax² + bx + c = 0."
       ]
      }
     ],
     "worked": {
      "setup": "Find the vertex of y = x² − 4x + 3.",
      "steps": [
       {
        "do": "a = 1, b = −4.",
        "why": "From standard form."
       },
       {
        "do": "x = −b ÷ 2a = 4 ÷ 2 = 2.",
        "why": "Use the vertex formula."
       },
       {
        "do": "y = 2² − 4(2) + 3 = −1.",
        "why": "Plug x back in."
       }
      ],
      "result": "Answer: vertex (2, −1)."
     },
     "turn": {
      "q": "Find the <b>x-coordinate of the vertex of y = x² + 6x + 5</b>. Type the number.",
      "a": [
       "-3"
      ],
      "hint": "x = −b ÷ 2a with b = 6 and a = 1.",
      "sol": "x = −6 ÷ 2 = −3."
     },
     "field": {
      "client": "Best price point",
      "ask": "If revenue is a downward parabola in price, its vertex is the revenue-maximizing price. You can find it with one formula."
     },
     "explain": "In your own words: why is the vertex halfway between the two x-intercepts?",
     "quiz": [
      {
       "q": "y = −x² + 2 opens…",
       "o": [
        "right",
        "down",
        "up",
        "left"
       ],
       "a": 1,
       "why": "a = −1 is negative."
      },
      {
       "q": "Vertex x of y = 2x² − 8x + 1?",
       "o": [
        "−2",
        "−4",
        "2",
        "4"
       ],
       "a": 2,
       "why": "−(−8) ÷ 4 = 2."
      },
      {
       "q": "y-intercept of y = x² − 5x + 7?",
       "o": [
        "−5",
        "1",
        "0",
        "7"
       ],
       "a": 3,
       "why": "Set x = 0."
      },
      {
       "q": "Axis of symmetry of y = x² − 6x?",
       "o": [
        "x = 3",
        "x = −3",
        "x = 6",
        "y = 3"
       ],
       "a": 0,
       "why": "−b ÷ 2a = 6/2 = 3."
      },
      {
       "q": "Vertex of y = x² − 4x + 3?",
       "o": [
        "(4, 3)",
        "(2, −1)",
        "(−2, −1)",
        "(2, 1)"
       ],
       "a": 1,
       "why": "x = 2, y = 4 − 8 + 3 = −1."
      }
     ],
     "cards": [
      [
       "Vertex",
       "The turning point of a parabola."
      ],
      [
       "Axis of symmetry",
       "The vertical line through the vertex."
      ]
     ],
     "best": {
      "t": "OpenStax College Algebra 2e · 5.1 Quadratic Functions",
      "u": "https://openstax.org/books/college-algebra-2e/pages/5-1-quadratic-functions",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "OHH7fX_M8Ns",
       "t": "Graphing Quadratic Functions In Vertex Form",
       "by": "The Organic Chemistry Tutor"
      }
     },
     "img": "media/lesson-mac1105-4-3.jpg",
     "imgAlt": "Picture for this lesson: an arched stone bridge model made of small wooden blocks on a desk",
     "refresh": "mac1105.4_3"
    },
    {
     "id": "4-4",
     "t": "Maximums, minimums and word problems",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Algebra",
     "lanes": [
      "A"
     ],
     "mins": 30,
     "why": "You run a service where each $1 price increase loses 10 customers. What price makes the most money? Optimization questions like this turn into quadratics, and the vertex is the answer.",
     "learn": [
      {
       "h": "Max or min",
       "p": [
        "If a > 0, the vertex is the minimum value. If a < 0, it is the maximum. The value is the y-coordinate of the vertex, and the input that produces it is the x-coordinate."
       ]
      },
      {
       "h": "Set up the model",
       "p": [
        "Define a variable, write each part (price, count) in terms of it, multiply to get revenue, expand, then use the vertex formula."
       ]
      },
      {
       "h": "Answer the question asked",
       "p": [
        "After finding x and y, say what they mean: the best price and the best revenue. Check the answer makes sense (no negative quantities)."
       ]
      }
     ],
     "worked": {
      "setup": "A service has 100 customers at $30. Each $1 increase loses 2 customers. What price maximizes revenue?",
      "steps": [
       {
        "do": "Let x = number of $1 increases.",
        "why": "Price = 30 + x and customers = 100 − 2x."
       },
       {
        "do": "Revenue R = (30 + x)(100 − 2x) = 3000 + 40x − 2x².",
        "why": "Expand: 3000 − 60x + 100x − 2x²."
       },
       {
        "do": "Vertex: x = −40 ÷ (2 · −2) = 10.",
        "why": "a = −2, b = 40."
       },
       {
        "do": "Price = 30 + 10 = $40, customers = 80, revenue = 40 × 80 = $3,200.",
        "why": "Translate x back into the real question."
       }
      ],
      "result": "Answer: charge $40 for a maximum revenue of $3,200."
     },
     "turn": {
      "q": "A ball height is h(t) = −5t² + 20t. Find the time of maximum height. Type the number of seconds.",
      "a": [
       "2"
      ],
      "hint": "t = −b ÷ 2a with a = −5 and b = 20.",
      "sol": "t = −20 ÷ (−10) = 2 seconds."
     },
     "field": {
      "client": "Pricing study",
      "ask": "Demand curves often make revenue a downward parabola in price. The vertex gives the best price, but always check that the model fits real data before telling a client."
     },
     "explain": "In your own words: how do you decide whether the vertex is a maximum or a minimum?",
     "quiz": [
      {
       "q": "h(t) = −4t² + 16t. Time of max height?",
       "o": [
        "−2",
        "16",
        "2",
        "4"
       ],
       "a": 2,
       "why": "t = −16 ÷ (−8) = 2."
      },
      {
       "q": "Max value of h(t) = −4t² + 16t?",
       "o": [
        "2",
        "32",
        "64",
        "16"
       ],
       "a": 3,
       "why": "h(2) = −16 + 32 = 16."
      },
      {
       "q": "y = x² − 6x + 10 has a minimum of…",
       "o": [
        "1",
        "10",
        "3",
        "−1"
       ],
       "a": 0,
       "why": "Vertex x = 3, y = 9 − 18 + 10 = 1."
      },
      {
       "q": "A quadratic with a > 0 has a vertex that is a…",
       "o": [
        "intercept",
        "minimum",
        "maximum",
        "zero"
       ],
       "a": 1,
       "why": "It opens up."
      },
      {
       "q": "Two numbers add to 10. What is the largest their product can be?",
       "o": [
        "20",
        "30",
        "25",
        "24"
       ],
       "a": 2,
       "why": "x(10 − x) = −x² + 10x, vertex x = 5, product 25."
      }
     ],
     "cards": [
      [
       "Maximum",
       "The highest output of a function."
      ],
      [
       "Optimization",
       "Finding the best input, such as a price that maximizes revenue."
      ]
     ],
     "best": {
      "t": "OpenStax College Algebra 2e · 5.1 Quadratic Functions",
      "u": "https://openstax.org/books/college-algebra-2e/pages/5-1-quadratic-functions",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "d5YktqR-4FU",
       "t": "Maximum and Minimum Value Word Problems - Quadratic Functions",
       "by": "The Organic Chemistry Tutor"
      }
     },
     "img": "media/lesson-mac1105-4-4.jpg",
     "imgAlt": "Picture for this lesson: a brass cannon-shaped desk toy launching a small ball in an arc, motion blur trail, no text",
     "refresh": "mac1105.4_4"
    }
   ],
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "Solve quadratics three ways, use the discriminant, graph parabolas and model with maximums and minimums."
     ]
    }
   ],
   "terms": [
    [
     "Quadratic formula",
     "x = (−b ± √(b² − 4ac)) ÷ 2a."
    ],
    [
     "Zero product property",
     "If A·B = 0 then A = 0 or B = 0."
    ],
    [
     "Discriminant",
     "b² − 4ac. Its sign says how many real solutions."
    ],
    [
     "Vertex",
     "The turning point of a parabola."
    ],
    [
     "Axis of symmetry",
     "The vertical line through the vertex."
    ],
    [
     "Maximum",
     "The highest output of a function."
    ],
    [
     "Optimization",
     "Finding the best input, such as a price that maximizes revenue."
    ]
   ],
   "fde": "Setting profit to 0 and solving gives the two break-even volumes. The quadratic formula always finds them, even when factoring fails.",
   "res": [
    {
     "t": "OpenStax College Algebra 2e · 2.5 Quadratic Equations",
     "u": "https://openstax.org/books/college-algebra-2e/pages/2-5-quadratic-equations",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    },
    {
     "t": "OpenStax College Algebra 2e · 2.5 Quadratic Equations",
     "u": "https://openstax.org/books/college-algebra-2e/pages/2-5-quadratic-equations",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    },
    {
     "t": "OpenStax College Algebra 2e · 5.1 Quadratic Functions",
     "u": "https://openstax.org/books/college-algebra-2e/pages/5-1-quadratic-functions",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    }
   ],
   "quiz": [
    {
     "q": "Solve x² − 9 = 0.",
     "o": [
      "x = 9",
      "x = 3",
      "x = 0",
      "x = 3 or x = −3"
     ],
     "a": 3,
     "why": "x² = 9, so x = ±3."
    },
    {
     "q": "D for x² + 4x + 1?",
     "o": [
      "12",
      "20",
      "0",
      "−12"
     ],
     "a": 0,
     "why": "16 − 4 = 12."
    },
    {
     "q": "y = −x² + 2 opens…",
     "o": [
      "right",
      "down",
      "up",
      "left"
     ],
     "a": 1,
     "why": "a = −1 is negative."
    }
   ],
   "teach": "In your own words: why does the zero product property let you solve by factoring?"
  },
  {
   "id": "sy",
   "title": "Systems of equations and inequalities",
   "lanes": [
    "A",
    "L"
   ],
   "sum": "Two-variable and three-variable linear systems, and systems of inequalities.",
   "lessons": [
    {
     "id": "5-1",
     "t": "Systems of two equations",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Algebra",
     "lanes": [
      "A"
     ],
     "mins": 30,
     "why": "A client sells two plans. Together they have 10 customers, and plan A has 2 more than plan B. Two facts, two unknowns. A system of equations is how you pin down both numbers at once.",
     "learn": [
      {
       "h": "What a system is",
       "p": [
        "A <b>system</b> is two or more equations that share variables. A solution is a set of values that makes all equations true at once. On a graph, it is where the lines cross."
       ]
      },
      {
       "h": "Substitution",
       "p": [
        "Solve one equation for one variable, then substitute that expression into the other."
       ],
       "ex": "y = 2x and x + y = 9 → x + 2x = 9 → x = 3, y = 6."
      },
      {
       "h": "Elimination",
       "p": [
        "Add or subtract the equations (after multiplying if needed) so one variable cancels. Then solve and back-substitute."
       ],
       "ex": "x + y = 10 and x − y = 2: add them → 2x = 12 → x = 6, y = 4."
      },
      {
       "h": "Special cases",
       "p": [
        "If you get something false like 0 = 5, the lines are parallel and there is <b>no solution</b>. If you get something always true like 0 = 0, the lines are the same and there are <b>infinitely many solutions</b>."
       ]
      }
     ],
     "worked": {
      "setup": "Solve x + y = 10 and x − y = 2.",
      "steps": [
       {
        "do": "Add the equations: 2x = 12.",
        "why": "y cancels."
       },
       {
        "do": "x = 6.",
        "why": "Divide by 2."
       },
       {
        "do": "Substitute: 6 + y = 10, so y = 4.",
        "why": "Back-substitute."
       },
       {
        "do": "Check: 6 − 4 = 2 ✓.",
        "why": "Test the other equation."
       }
      ],
      "result": "Answer: x = 6, y = 4."
     },
     "turn": {
      "q": "Solve <b>2x + y = 7</b> and <b>x − y = 2</b>. Type x,y like 1,2.",
      "a": [
       "3,1",
       "(3,1)",
       "x=3,y=1"
      ],
      "hint": "Add the equations so y cancels.",
      "sol": "3x = 9, so x = 3. Then 3 − y = 2, so y = 1."
     },
     "field": {
      "client": "Two plans, two unknowns",
      "ask": "\"Total 10 and A has 2 more\" gives A + B = 10 and A − B = 2, so A = 6 and B = 4. Setting up the system is the real skill."
     },
     "explain": "In your own words: when should you pick elimination over substitution?",
     "quiz": [
      {
       "q": "Solve y = 2x and x + y = 9.",
       "o": [
        "x = 3, y = 6",
        "x = 6, y = 3",
        "x = 9, y = 0",
        "x = 2, y = 4"
       ],
       "a": 0,
       "why": "x + 2x = 9 gives x = 3, so y = 6."
      },
      {
       "q": "x + y = 2 and x + y = 5 has…",
       "o": [
        "infinitely many",
        "no solution",
        "one solution",
        "two solutions"
       ],
       "a": 1,
       "why": "The same sum cannot be 2 and 5."
      },
      {
       "q": "x + y = 2 and 2x + 2y = 4 has…",
       "o": [
        "one solution",
        "two solutions",
        "infinitely many solutions",
        "no solution"
       ],
       "a": 2,
       "why": "The second equation is the first doubled: the same line."
      },
      {
       "q": "Solve 3x + 2y = 12 and x − 2y = 4. What is x?",
       "o": [
        "3",
        "2",
        "8",
        "4"
       ],
       "a": 3,
       "why": "Add: 4x = 16, so x = 4."
      },
      {
       "q": "3 coffees and 2 bagels cost $13. 1 coffee and 1 bagel cost $5. Price of a coffee?",
       "o": [
        "$3",
        "$2",
        "$4",
        "$5"
       ],
       "a": 0,
       "why": "Let c + b = 5 and 3c + 2b = 13. Then 3c + 2(5 − c) = 13, so c = 3."
      }
     ],
     "cards": [
      [
       "System of equations",
       "Two or more equations solved together."
      ],
      [
       "Elimination",
       "Add or subtract equations to cancel a variable."
      ],
      [
       "Substitution",
       "Replace a variable with an expression from another equation."
      ]
     ],
     "best": {
      "t": "OpenStax College Algebra 2e · 7.1 Systems of Linear Equations: Two Variables",
      "u": "https://openstax.org/books/college-algebra-2e/pages/7-1-systems-of-linear-equations-two-variables",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "oKqtgz2eo-Y",
       "t": "Solving Systems of Equations By Elimination & Substitution",
       "by": "The Organic Chemistry Tutor"
      }
     },
     "bridge": {
      "t": "Placement trainer: Systems of two equations",
      "u": "accuplacer.html",
      "s": "Lesson 3-4 there covers the basics first."
     },
     "img": "media/lesson-mac1105-5-1.jpg",
     "imgAlt": "Picture for this lesson: two brass rulers crossing on a green leather blotter, lamp glint at the crossing",
     "refresh": "mac1105.5_1"
    },
    {
     "id": "5-2",
     "t": "Systems of three equations",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Algebra",
     "lanes": [
      "A"
     ],
     "mins": 30,
     "why": "Three plans, three unknown prices, three totals from three invoices. Three variables need three equations, and the method is the same as two: eliminate one variable at a time.",
     "learn": [
      {
       "h": "Plan",
       "p": [
        "Use two pairs of equations to eliminate the same variable, which leaves a 2-variable system. Solve that, then back-substitute for the third variable."
       ]
      },
      {
       "h": "Example setup",
       "p": [
        "x + y + z = 6, x − y + z = 2, 2x + y − z = 1. Subtracting the second from the first gives 2y = 4, so y = 2. Then the others become x + z = 4 and 2x − z = −1."
       ],
       "ex": "Add them: 3x = 3, so x = 1, and z = 3."
      },
      {
       "h": "Always check",
       "p": [
        "Substitute your answer into all three original equations. Three unknowns are easy to slip on."
       ],
       "ex": "1 + 2 + 3 = 6 ✓, 1 − 2 + 3 = 2 ✓, 2 + 2 − 3 = 1 ✓."
      }
     ],
     "worked": {
      "setup": "Solve x + y = 5, y + z = 7, x + z = 6.",
      "steps": [
       {
        "do": "Add all three: 2x + 2y + 2z = 18, so x + y + z = 9.",
        "why": "Every variable appears twice."
       },
       {
        "do": "Subtract each original: z = 9 − 5 = 4.",
        "why": "x + y = 5 removes x and y."
       },
       {
        "do": "x = 9 − 7 = 2.",
        "why": "y + z = 7 removes y and z."
       },
       {
        "do": "y = 9 − 6 = 3.",
        "why": "x + z = 6 removes x and z."
       }
      ],
      "result": "Answer: x = 2, y = 3, z = 4."
     },
     "turn": {
      "q": "Solve <b>x + y = 4, y + z = 6, x + z = 8</b>. Type x,y,z.",
      "a": [
       "3,1,5",
       "(3,1,5)"
      ],
      "hint": "Add all three equations first.",
      "sol": "Sum = 9, so z = 5, x = 3, y = 1."
     },
     "field": {
      "client": "Three-invoice puzzle",
      "ask": "Three invoices with different mixes of three items let you recover each unit price. This is the same algebra a small analytics tool uses behind the scenes."
     },
     "explain": "In your own words: why do you need three equations to solve for three unknowns?",
     "quiz": [
      {
       "q": "If x = 1 and y = 2 in x + y + z = 6, then z = ?",
       "o": [
        "9",
        "3",
        "4",
        "5"
       ],
       "a": 1,
       "why": "1 + 2 + z = 6."
      },
      {
       "q": "How many equations do you need for a single solution with 3 unknowns?",
       "o": [
        "1",
        "4",
        "3",
        "2"
       ],
       "a": 2,
       "why": "Usually one for each unknown."
      },
      {
       "q": "Solve x + y = 4, y + z = 6, x + z = 8. What is y?",
       "o": [
        "3",
        "5",
        "4",
        "1"
       ],
       "a": 3,
       "why": "Sum = 9, y = 9 − 8 = 1."
      },
      {
       "q": "After elimination you get 0 = 7. This means…",
       "o": [
        "no solution",
        "one solution",
        "infinitely many solutions",
        "x = 7"
       ],
       "a": 0,
       "why": "A false statement means the system is inconsistent."
      },
      {
       "q": "Best first step in a 3-variable system?",
       "o": [
        "multiply all equations by 0",
        "eliminate one variable from two pairs",
        "guess a value",
        "graph all three"
       ],
       "a": 1,
       "why": "Reduce it to a 2-variable system."
      }
     ],
     "cards": [
      [
       "Back-substitution",
       "Using a solved variable to find the next one."
      ],
      [
       "Inconsistent system",
       "A system with no solution."
      ]
     ],
     "best": {
      "t": "OpenStax College Algebra 2e · 7.2 Systems of Linear Equations: Three Variables",
      "u": "https://openstax.org/books/college-algebra-2e/pages/7-2-systems-of-linear-equations-three-variables",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "0JQeo0yC9OQ",
       "t": "Solving Systems of Equations With 3 Variables",
       "by": "The Organic Chemistry Tutor"
      }
     },
     "img": "media/lesson-mac1105-5-2.jpg",
     "imgAlt": "Picture for this lesson: three brass rods meeting at one point above a walnut board, thin chains attached",
     "refresh": "mac1105.5_2"
    },
    {
     "id": "5-3",
     "t": "Systems of inequalities",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Algebra",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "A client has a budget limit and a staffing minimum at the same time. The set of plans that satisfy every limit is the overlap of regions on a graph. That overlap is called the feasible region.",
     "learn": [
      {
       "h": "One inequality",
       "p": [
        "Graph the boundary line (dashed if < or >, solid if ≤ or ≥). Test a point, such as (0, 0), to decide which side to shade."
       ],
       "ex": "y > x: test (0, 0): 0 > 0 is false, so shade the other side."
      },
      {
       "h": "A system",
       "p": [
        "Graph each inequality. The solution is where all the shadings overlap. A point is in the solution if it satisfies every inequality."
       ]
      },
      {
       "h": "Test a point",
       "p": [
        "To check a point, plug it into each inequality. All must be true."
       ],
       "ex": "(2, 1) in x + y ≤ 3 and y < x: 3 ≤ 3 ✓ and 1 < 2 ✓."
      }
     ],
     "worked": {
      "setup": "Is (3, 1) a solution of x + y ≤ 5 and y ≥ x − 3?",
      "steps": [
       {
        "do": "x + y = 4, and 4 ≤ 5.",
        "why": "First inequality is true."
       },
       {
        "do": "x − 3 = 0, and 1 ≥ 0.",
        "why": "Second inequality is true."
       }
      ],
      "result": "Answer: yes, because both are true."
     },
     "turn": {
      "q": "Is <b>(4, 3)</b> a solution of x + y ≤ 6? Type yes or no.",
      "a": [
       "no"
      ],
      "hint": "Compute 4 + 3.",
      "sol": "7 is not ≤ 6, so no."
     },
     "field": {
      "client": "Feasible region",
      "ask": "Limits on budget and hours, drawn as inequalities, give the plans a client can actually run. Linear programming starts from this picture."
     },
     "explain": "In your own words: how do you know whether to use a dashed or solid boundary line?",
     "quiz": [
      {
       "q": "Is (0, 0) a solution of y > x?",
       "o": [
        "Only if y = 0",
        "Cannot tell",
        "No",
        "Yes"
       ],
       "a": 2,
       "why": "0 > 0 is false."
      },
      {
       "q": "A boundary line for x + y < 4 is…",
       "o": [
        "solid",
        "vertical",
        "curved",
        "dashed"
       ],
       "a": 3,
       "why": "Strict inequality means points on the line are not included."
      },
      {
       "q": "Is (2, 1) a solution of x + y ≤ 3 and y < x?",
       "o": [
        "Yes",
        "No",
        "Only the first",
        "Only the second"
       ],
       "a": 0,
       "why": "3 ≤ 3 and 1 < 2."
      },
      {
       "q": "For 2x + y ≥ 4, which test point is NOT in the shaded region?",
       "o": [
        "(0, 5)",
        "(0, 0)",
        "(2, 2)",
        "(3, 0)"
       ],
       "a": 1,
       "why": "0 ≥ 4 is false."
      },
      {
       "q": "The solution of a system of inequalities is…",
       "o": [
        "the union of the shadings",
        "always one point",
        "where all the shadings overlap",
        "the line where they cross"
       ],
       "a": 2,
       "why": "Every inequality must hold at once."
      }
     ],
     "cards": [
      [
       "Feasible region",
       "The overlap of all the constraint regions."
      ],
      [
       "Test point",
       "A point you plug in to decide which side to shade."
      ]
     ],
     "best": {
      "t": "OpenStax College Algebra 2e · 7.3 Systems of Nonlinear Equations and Inequalities: Two Variables",
      "u": "https://openstax.org/books/college-algebra-2e/pages/7-3-systems-of-nonlinear-equations-and-inequalities-two-variables",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "TqsRlc02rtc",
       "t": "Graphing systems of inequalities",
       "by": "Khan Academy"
      }
     },
     "bridge": {
      "t": "Placement trainer: Graphing inequalities and systems",
      "u": "accuplacer.html",
      "s": "Lesson 4-4 there covers one-variable shading first."
     },
     "img": "media/lesson-mac1105-5-3.jpg",
     "imgAlt": "Picture for this lesson: three translucent amber glass panes overlapping on a desk, shared overlap glowing softly",
     "refresh": "mac1105.5_3"
    }
   ],
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "Two-variable and three-variable linear systems, and systems of inequalities."
     ]
    }
   ],
   "terms": [
    [
     "System of equations",
     "Two or more equations solved together."
    ],
    [
     "Elimination",
     "Add or subtract equations to cancel a variable."
    ],
    [
     "Substitution",
     "Replace a variable with an expression from another equation."
    ],
    [
     "Back-substitution",
     "Using a solved variable to find the next one."
    ],
    [
     "Inconsistent system",
     "A system with no solution."
    ],
    [
     "Feasible region",
     "The overlap of all the constraint regions."
    ],
    [
     "Test point",
     "A point you plug in to decide which side to shade."
    ]
   ],
   "fde": "\"Total 10 and A has 2 more\" gives A + B = 10 and A − B = 2, so A = 6 and B = 4. Setting up the system is the real skill.",
   "res": [
    {
     "t": "OpenStax College Algebra 2e · 7.1 Systems of Linear Equations: Two Variables",
     "u": "https://openstax.org/books/college-algebra-2e/pages/7-1-systems-of-linear-equations-two-variables",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    },
    {
     "t": "OpenStax College Algebra 2e · 7.2 Systems of Linear Equations: Three Variables",
     "u": "https://openstax.org/books/college-algebra-2e/pages/7-2-systems-of-linear-equations-three-variables",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    },
    {
     "t": "OpenStax College Algebra 2e · 7.3 Systems of Nonlinear Equations and Inequalities: Two Variables",
     "u": "https://openstax.org/books/college-algebra-2e/pages/7-3-systems-of-nonlinear-equations-and-inequalities-two-variables",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    }
   ],
   "quiz": [
    {
     "q": "Solve y = 2x and x + y = 9.",
     "o": [
      "x = 3, y = 6",
      "x = 6, y = 3",
      "x = 9, y = 0",
      "x = 2, y = 4"
     ],
     "a": 0,
     "why": "x + 2x = 9 gives x = 3, so y = 6."
    },
    {
     "q": "If x = 1 and y = 2 in x + y + z = 6, then z = ?",
     "o": [
      "9",
      "3",
      "4",
      "5"
     ],
     "a": 1,
     "why": "1 + 2 + z = 6."
    },
    {
     "q": "Is (0, 0) a solution of y > x?",
     "o": [
      "Only if y = 0",
      "Cannot tell",
      "No",
      "Yes"
     ],
     "a": 2,
     "why": "0 > 0 is false."
    }
   ],
   "teach": "In your own words: when should you pick elimination over substitution?"
  },
  {
   "id": "el",
   "title": "Exponentials and logarithms",
   "lanes": [
    "A",
    "L"
   ],
   "sum": "Exponential functions, logarithms and their properties, solving equations, and growth and decay models.",
   "lessons": [
    {
     "id": "6-1",
     "t": "Exponential functions and graphs",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Functions",
     "lanes": [
      "A"
     ],
     "mins": 25,
     "why": "API usage doubles every month. That is not a straight line, it is an exponential curve, and it is why a \"small\" cost today becomes a big bill later. Exponential functions are how you describe doubling, compounding and decay.",
     "learn": [
      {
       "h": "The form",
       "p": [
        "An <b>exponential function</b> is f(x) = a · b^x, where a is the starting value, b is the base (the growth factor), and x is in the exponent. The variable is up high, which makes it different from x²."
       ],
       "ex": "f(x) = 3 · 2^x. f(0) = 3, f(1) = 6, f(2) = 12."
      },
      {
       "h": "Growth or decay",
       "p": [
        "If b > 1 the function grows. If 0 < b < 1 it decays toward zero. The y-intercept is a. The x-axis (y = 0) is a horizontal asymptote, which the graph approaches but never touches."
       ],
       "ex": "(1/2)^x halves every step."
      },
      {
       "h": "Shifts still work",
       "p": [
        "The transformations from the functions unit apply: 2^x + 3 moves the asymptote up to y = 3; 2^(x−1) shifts right 1."
       ]
      }
     ],
     "worked": {
      "setup": "Evaluate f(x) = 5 · 2^x at x = 3.",
      "steps": [
       {
        "do": "2^3 = 8.",
        "why": "Do the exponent first."
       },
       {
        "do": "5 · 8 = 40.",
        "why": "Then multiply."
       }
      ],
      "result": "Answer: f(3) = 40."
     },
     "turn": {
      "q": "If <b>f(x) = 100 · (0.5)^x</b>, find f(2). Type the number.",
      "a": [
       "25"
      ],
      "hint": "(0.5)² = 0.25. Then multiply by 100.",
      "sol": "100 × 0.25 = 25."
     },
     "field": {
      "client": "Usage that doubles",
      "ask": "If usage starts at 1,000 requests and doubles each month, requests = 1000 · 2^t. After 10 months that is 1,024,000. Linear thinking misses that completely."
     },
     "explain": "In your own words: how is f(x) = 2^x different from f(x) = x²?",
     "quiz": [
      {
       "q": "f(x) = 2^x. What is f(0)?",
       "o": [
        "undefined",
        "1",
        "0",
        "2"
       ],
       "a": 1,
       "why": "Anything (not 0) to the power 0 is 1."
      },
      {
       "q": "Which of these shows exponential growth?",
       "o": [
        "f(x) = x²",
        "f(x) = 5x",
        "f(x) = 1.05^x",
        "f(x) = 0.9^x"
       ],
       "a": 2,
       "why": "The base is greater than 1."
      },
      {
       "q": "What is the y-intercept of f(x) = 4 · 3^x?",
       "o": [
        "3",
        "12",
        "1",
        "4"
       ],
       "a": 3,
       "why": "Set x = 0: 4 · 1 = 4."
      },
      {
       "q": "f(x) = 3 · 2^x. Find f(4).",
       "o": [
        "48",
        "24",
        "96",
        "12"
       ],
       "a": 0,
       "why": "2⁴ = 16 and 3 · 16 = 48."
      },
      {
       "q": "The horizontal asymptote of y = 2^x is…",
       "o": [
        "y = 2",
        "y = 0",
        "y = 1",
        "x = 0"
       ],
       "a": 1,
       "why": "The graph approaches the x-axis but never touches it."
      }
     ],
     "cards": [
      [
       "Exponential function",
       "f(x) = a · b^x, where b > 0 and b ≠ 1."
      ],
      [
       "Asymptote",
       "A line a graph approaches but never touches."
      ]
     ],
     "best": {
      "t": "OpenStax College Algebra 2e · 6.2 Graphs of Exponential Functions",
      "u": "https://openstax.org/books/college-algebra-2e/pages/6-2-graphs-of-exponential-functions",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "3G5WluJ7LFA",
       "t": "Graphing Exponential Functions",
       "by": "The Organic Chemistry Tutor"
      }
     },
     "bridge": {
      "t": "Placement trainer: Exponential growth and logarithms",
      "u": "accuplacer.html",
      "s": "Lesson 7-3 there is the short intro."
     },
     "img": "media/lesson-mac1105-6-1.jpg",
     "imgAlt": "Picture for this lesson: a stack of brass coins doubling in height left to right, five stacks, lamp light",
     "refresh": "mac1105.6_1"
    },
    {
     "id": "6-2",
     "t": "Logarithms and their properties",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Functions",
     "lanes": [
      "A"
     ],
     "mins": 35,
     "why": "When a chart axis jumps 1, 10, 100, 1,000, the axis is logarithmic. ML loss curves, model sizes and costs are plotted this way because the numbers span many sizes. A <b>logarithm</b> answers \"what power gives this number?\"",
     "learn": [
      {
       "h": "Definition",
       "p": [
        "log_b(x) = y means b^y = x. It asks: b to what power equals x? So log_2(8) = 3, because 2³ = 8. The base is b, and x must be positive."
       ],
       "ex": "log_10(1000) = 3. log_5(1) = 0. log_b(b) = 1."
      },
      {
       "h": "Natural log",
       "p": [
        "ln(x) means log base e, where e ≈ 2.718 is a special constant. The natural log is the inverse of e^x."
       ],
       "ex": "ln(e) = 1."
      },
      {
       "h": "Three properties",
       "p": [
        "Product: log(MN) = log M + log N. Quotient: log(M/N) = log M − log N. Power: log(M^p) = p · log M. These turn multiplying into adding, which is why logs were invented."
       ],
       "ex": "log_2(4) + log_2(8) = log_2(32) = 5."
      }
     ],
     "worked": {
      "setup": "Simplify log_2(4) + log_2(8).",
      "steps": [
       {
        "do": "Use the product rule in reverse.",
        "why": "log M + log N = log(MN)."
       },
       {
        "do": "log_2(4 · 8) = log_2(32).",
        "why": "Multiply inside."
       },
       {
        "do": "2⁵ = 32, so the answer is 5.",
        "why": "Ask: 2 to what power is 32?"
       }
      ],
      "result": "Answer: 5. (Check: 2 + 3 = 5.)"
     },
     "turn": {
      "q": "Find <b>log_3(81)</b>. Type the number.",
      "a": [
       "4"
      ],
      "hint": "3 to what power is 81?",
      "sol": "3⁴ = 81, so log_3(81) = 4."
     },
     "field": {
      "client": "Reading a log chart",
      "ask": "On a log axis, equal steps mean equal ratios, not equal differences. A straight line on a log chart means constant percent growth."
     },
     "explain": "In your own words: what question does log_b(x) answer?",
     "quiz": [
      {
       "q": "log_2(32) = ?",
       "o": [
        "2",
        "64",
        "5",
        "16"
       ],
       "a": 2,
       "why": "2⁵ = 32."
      },
      {
       "q": "log_10(1000) = ?",
       "o": [
        "10",
        "100",
        "1000",
        "3"
       ],
       "a": 3,
       "why": "10³ = 1000."
      },
      {
       "q": "log_7(1) = ?",
       "o": [
        "0",
        "1",
        "7",
        "undefined"
       ],
       "a": 0,
       "why": "7⁰ = 1."
      },
      {
       "q": "log_2(4) + log_2(8) = ?",
       "o": [
        "2",
        "5",
        "12",
        "32"
       ],
       "a": 1,
       "why": "Add the logs, or combine to log_2(32) = 5."
      },
      {
       "q": "log_2(2³) = ?",
       "o": [
        "8",
        "6",
        "3",
        "2"
       ],
       "a": 2,
       "why": "log of a power: 3 · log_2(2) = 3."
      }
     ],
     "cards": [
      [
       "Logarithm",
       "log_b(x) = y means b^y = x."
      ],
      [
       "Natural log (ln)",
       "Log base e, with e ≈ 2.718."
      ],
      [
       "Product rule",
       "log(MN) = log M + log N."
      ]
     ],
     "best": {
      "t": "OpenStax College Algebra 2e · 6.5 Logarithmic Properties",
      "u": "https://openstax.org/books/college-algebra-2e/pages/6-5-logarithmic-properties",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "Jtv9Lnf7Zw8",
       "t": "Properties of Logarithms",
       "by": "The Organic Chemistry Tutor"
      }
     },
     "img": "media/lesson-mac1105-6-2.jpg",
     "imgAlt": "Picture for this lesson: a brass slide rule resting on a leather book, tick marks unreadable",
     "refresh": "mac1105.6_2"
    },
    {
     "id": "6-3",
     "t": "Solving exponential and logarithmic equations",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Algebra",
     "lanes": [
      "A"
     ],
     "mins": 35,
     "why": "A client asks, \"when will we hit 1 million users?\" That means solving 1000 · 2^t = 1,000,000 for t. You solve for an exponent with logs, which are the tool built to bring an exponent down.",
     "learn": [
      {
       "h": "Same base",
       "p": [
        "If you can write both sides with the same base, set the exponents equal."
       ],
       "ex": "2^x = 32 → 2^x = 2^5 → x = 5."
      },
      {
       "h": "Use logs",
       "p": [
        "If the bases do not match, take the log of both sides and use the power rule to bring the exponent down."
       ],
       "ex": "5^x = 20 → x · ln 5 = ln 20 → x = ln 20 ÷ ln 5 ≈ 1.86."
      },
      {
       "h": "Log equations",
       "p": [
        "Turn a log equation into an exponential one: log_2(x) = 4 means x = 2⁴ = 16. If there are several logs, combine them first. <b>Always check your answers</b>: the number inside a log must be positive."
       ],
       "ex": "log(x) + log(x − 3) = 1 → x(x − 3) = 10 → x = 5 or x = −2. Only x = 5 is allowed."
      }
     ],
     "worked": {
      "setup": "Solve 5^x = 20.",
      "steps": [
       {
        "do": "Take ln of both sides: ln(5^x) = ln(20).",
        "why": "The bases do not match."
       },
       {
        "do": "Power rule: x · ln 5 = ln 20.",
        "why": "Bring the exponent down."
       },
       {
        "do": "x = ln 20 ÷ ln 5 ≈ 2.9957 ÷ 1.6094 ≈ 1.86.",
        "why": "Divide."
       }
      ],
      "result": "Answer: x ≈ 1.86."
     },
     "turn": {
      "q": "Solve <b>3^x = 81</b>. Type the number.",
      "a": [
       "4"
      ],
      "hint": "Write 81 as a power of 3.",
      "sol": "81 = 3⁴, so x = 4."
     },
     "field": {
      "client": "When do we hit a million?",
      "ask": "Solve 1000 · 2^t = 1,000,000: 2^t = 1000, t = ln 1000 ÷ ln 2 ≈ 9.97 months. That is the answer to the client's question."
     },
     "explain": "In your own words: why must you check answers when solving log equations?",
     "quiz": [
      {
       "q": "Solve 4^x = 64.",
       "o": [
        "x = 4",
        "x = 16",
        "x = 2",
        "x = 3"
       ],
       "a": 3,
       "why": "64 = 4³."
      },
      {
       "q": "Solve log_3(x) = 2.",
       "o": [
        "x = 9",
        "x = 6",
        "x = 5",
        "x = 8"
       ],
       "a": 0,
       "why": "x = 3² = 9."
      },
      {
       "q": "Solve 2^(x − 1) = 16.",
       "o": [
        "x = 17",
        "x = 5",
        "x = 4",
        "x = 3"
       ],
       "a": 1,
       "why": "x − 1 = 4."
      },
      {
       "q": "Solve ln(x) = 0.",
       "o": [
        "x = e",
        "no solution",
        "x = 1",
        "x = 0"
       ],
       "a": 2,
       "why": "e⁰ = 1."
      },
      {
       "q": "Solve log(x) + log(x − 3) = 1 (base 10). The valid answer is…",
       "o": [
        "x = −2",
        "x = 5 and x = −2",
        "x = 10",
        "x = 5"
       ],
       "a": 3,
       "why": "x(x − 3) = 10 → x = 5 or −2, but −2 puts a negative inside a log."
      }
     ],
     "cards": [
      [
       "Extraneous solution",
       "An answer that comes out of the algebra but does not work in the original equation."
      ],
      [
       "Change of base",
       "log_b(x) = ln(x) ÷ ln(b)."
      ]
     ],
     "best": {
      "t": "OpenStax College Algebra 2e · 6.6 Exponential and Logarithmic Equations",
      "u": "https://openstax.org/books/college-algebra-2e/pages/6-6-exponential-and-logarithmic-equations",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "oVUJMVR1JpA",
       "t": "Solving Exponential Equations With Different Bases",
       "by": "The Organic Chemistry Tutor"
      }
     },
     "img": "media/lesson-mac1105-6-3.jpg",
     "imgAlt": "Picture for this lesson: a brass hourglass beside a pocket watch, sand halfway through",
     "refresh": "mac1105.6_3"
    },
    {
     "id": "6-4",
     "t": "Growth and decay models",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Functions",
     "lanes": [
      "A"
     ],
     "mins": 35,
     "why": "Compound interest, a viral post, drug half-life and cost per token over time all use the same formula shape. Learn one model, read many problems.",
     "learn": [
      {
       "h": "Compound interest",
       "p": [
        "A = P(1 + r/n)^(nt): P is the starting amount, r the yearly rate as a decimal, n the compounds per year, and t the years. For yearly compounding, n = 1."
       ],
       "ex": "$1,000 at 5% for 10 years: 1000 · 1.05^10 ≈ $1,628.89."
      },
      {
       "h": "Continuous growth",
       "p": [
        "A = P e^(rt) is the version for growth that happens constantly. Use it when the problem says \"continuously\"."
       ]
      },
      {
       "h": "Half-life and doubling",
       "p": [
        "For decay by half every h years: A = A0 · (1/2)^(t/h). For doubling every d years: A = A0 · 2^(t/d)."
       ],
       "ex": "80 g with half-life 5 years: after 10 years, 80 · (1/2)² = 20 g."
      }
     ],
     "worked": {
      "setup": "A sample of 80 g has a half-life of 5 years. How much is left after 10 years?",
      "steps": [
       {
        "do": "t/h = 10/5 = 2 half-lives.",
        "why": "How many halvings happen."
       },
       {
        "do": "80 · (1/2)² = 80 · 1/4.",
        "why": "Halve twice."
       },
       {
        "do": "= 20.",
        "why": "Multiply."
       }
      ],
      "result": "Answer: 20 g."
     },
     "turn": {
      "q": "A 100 g sample has a half-life of 3 years. How many grams remain after 6 years? Type the number.",
      "a": [
       "25"
      ],
      "hint": "6 years is 2 half-lives.",
      "sol": "100 · (1/2)² = 25."
     },
     "field": {
      "client": "Forecasting usage",
      "ask": "If a client's monthly usage doubles every 3 months and starts at 50, in 9 months it is 50 · 2³ = 400. Showing the exponent makes the forecast easy to defend."
     },
     "explain": "In your own words: how can you tell from a word problem whether to use growth or decay?",
     "quiz": [
      {
       "q": "$2,000 at 4% compounded yearly for 2 years =",
       "o": [
        "$2,163.20",
        "$2,160.00",
        "$2,080.00",
        "$2,320.00"
       ],
       "a": 0,
       "why": "2000 · 1.04² = 2000 · 1.0816 = 2163.20."
      },
      {
       "q": "A population of 50 doubles every 3 years. After 9 years it is…",
       "o": [
        "450",
        "400",
        "150",
        "200"
       ],
       "a": 1,
       "why": "9/3 = 3 doublings, 50 · 8 = 400."
      },
      {
       "q": "A 160 g sample with half-life 10 years. After 30 years?",
       "o": [
        "40 g",
        "10 g",
        "20 g",
        "80 g"
       ],
       "a": 2,
       "why": "3 half-lives: 160 → 80 → 40 → 20."
      },
      {
       "q": "In A = P e^(rt), what is A when t = 0?",
       "o": [
        "0",
        "1",
        "e",
        "P"
       ],
       "a": 3,
       "why": "e⁰ = 1, so A = P."
      },
      {
       "q": "Which is decay?",
       "o": [
        "A = 500 · 0.8^t",
        "A = 500 · 1.8^t",
        "A = 500 · 2^t",
        "A = 500 + 5t"
       ],
       "a": 0,
       "why": "The base 0.8 is between 0 and 1."
      }
     ],
     "cards": [
      [
       "Half-life",
       "The time for a quantity to drop to half."
      ],
      [
       "Compounding",
       "Interest added to the amount, so it earns interest too."
      ]
     ],
     "best": {
      "t": "OpenStax College Algebra 2e · 6.7 Exponential and Logarithmic Models",
      "u": "https://openstax.org/books/college-algebra-2e/pages/6-7-exponential-and-logarithmic-models",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "e5nwJKUc3bA",
       "t": "Exponential Growth and Decay Word Problems & Functions",
       "by": "The Organic Chemistry Tutor"
      }
     },
     "exam": {
      "cert": "MAC 1105 College Algebra",
      "tip": "Calculator policy for MAC 1105 is unknown until the syllabus. Practice leaving answers in exact form (like ln 20 ÷ ln 5) and then estimating."
     },
     "img": "media/lesson-mac1105-6-4.jpg",
     "imgAlt": "Picture for this lesson: a row of candles in brass holders, each shorter than the one before, wax pooled",
     "refresh": "mac1105.6_4"
    }
   ],
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "Exponential functions, logarithms and their properties, solving equations, and growth and decay models."
     ]
    }
   ],
   "terms": [
    [
     "Exponential function",
     "f(x) = a · b^x, where b > 0 and b ≠ 1."
    ],
    [
     "Asymptote",
     "A line a graph approaches but never touches."
    ],
    [
     "Logarithm",
     "log_b(x) = y means b^y = x."
    ],
    [
     "Natural log (ln)",
     "Log base e, with e ≈ 2.718."
    ],
    [
     "Product rule",
     "log(MN) = log M + log N."
    ],
    [
     "Extraneous solution",
     "An answer that comes out of the algebra but does not work in the original equation."
    ],
    [
     "Change of base",
     "log_b(x) = ln(x) ÷ ln(b)."
    ],
    [
     "Half-life",
     "The time for a quantity to drop to half."
    ]
   ],
   "fde": "If usage starts at 1,000 requests and doubles each month, requests = 1000 · 2^t. After 10 months that is 1,024,000. Linear thinking misses that completely.",
   "res": [
    {
     "t": "OpenStax College Algebra 2e · 6.2 Graphs of Exponential Functions",
     "u": "https://openstax.org/books/college-algebra-2e/pages/6-2-graphs-of-exponential-functions",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    },
    {
     "t": "OpenStax College Algebra 2e · 6.5 Logarithmic Properties",
     "u": "https://openstax.org/books/college-algebra-2e/pages/6-5-logarithmic-properties",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    },
    {
     "t": "OpenStax College Algebra 2e · 6.6 Exponential and Logarithmic Equations",
     "u": "https://openstax.org/books/college-algebra-2e/pages/6-6-exponential-and-logarithmic-equations",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    }
   ],
   "quiz": [
    {
     "q": "f(x) = 2^x. What is f(0)?",
     "o": [
      "undefined",
      "1",
      "0",
      "2"
     ],
     "a": 1,
     "why": "Anything (not 0) to the power 0 is 1."
    },
    {
     "q": "log_2(32) = ?",
     "o": [
      "2",
      "64",
      "5",
      "16"
     ],
     "a": 2,
     "why": "2⁵ = 32."
    },
    {
     "q": "Solve 4^x = 64.",
     "o": [
      "x = 4",
      "x = 16",
      "x = 2",
      "x = 3"
     ],
     "a": 3,
     "why": "64 = 4³."
    }
   ],
   "teach": "In your own words: how is f(x) = 2^x different from f(x) = x²?"
  },
  {
   "id": "pr",
   "title": "Polynomial and rational functions",
   "lanes": [
    "A"
   ],
   "sum": "Polynomial graphs and zeros, rational functions and their asymptotes, and polynomial and rational inequalities.",
   "lessons": [
    {
     "id": "7-1",
     "t": "Polynomial graphs and zeros",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Functions",
     "lanes": [
      "A"
     ],
     "mins": 30,
     "why": "A cost curve dips, rises and dips again. A polynomial can bend like that, and its zeros tell you where it crosses zero. Finding zeros is the same job as finding break-even points, for curves with more bends.",
     "learn": [
      {
       "h": "Degree and end behavior",
       "p": [
        "The <b>degree</b> is the highest exponent. Far left and far right, only the leading term matters. Even degree: both ends go the same way (up if the leading coefficient is positive). Odd degree: ends go opposite ways."
       ],
       "ex": "x⁴ opens up on both sides. −x³ is up on the left and down on the right."
      },
      {
       "h": "Zeros from factors",
       "p": [
        "A <b>zero</b> is an x where f(x) = 0, so it is an x-intercept. Factor and set each factor to 0. A degree-n polynomial has at most n real zeros."
       ],
       "ex": "f(x) = x³ − 4x = x(x − 2)(x + 2): zeros 0, 2 and −2."
      },
      {
       "h": "Multiplicity",
       "p": [
        "If a factor appears twice, like (x − 2)², the graph touches the axis there and turns back. Appearing once, the graph crosses."
       ],
       "ex": "f(x) = (x + 1)(x − 2)²: crosses at −1, touches at 2."
      }
     ],
     "worked": {
      "setup": "Find the zeros of f(x) = x³ − 4x.",
      "steps": [
       {
        "do": "Factor out x: x(x² − 4).",
        "why": "Common factor."
       },
       {
        "do": "Factor x² − 4 = (x − 2)(x + 2).",
        "why": "Difference of squares."
       },
       {
        "do": "Set each factor to 0.",
        "why": "x = 0, x = 2, x = −2."
       }
      ],
      "result": "Answer: x = 0, 2, −2."
     },
     "turn": {
      "q": "Find the zeros of <b>x²(x − 3)</b>. Type them separated by commas, smallest first.",
      "a": [
       "0,3"
      ],
      "hint": "Set each factor to 0. x² = 0 gives 0.",
      "sol": "x² = 0 gives x = 0 (it touches the axis), and x − 3 = 0 gives x = 3."
     },
     "field": {
      "client": "Break-even for a curved cost",
      "ask": "If a cost model has the form (x − 1)(x − 4)(x − 9), the zeros 1, 4 and 9 are the three volumes where profit is exactly 0."
     },
     "explain": "In your own words: how can you tell from a factor whether the graph crosses or touches the x-axis?",
     "quiz": [
      {
       "q": "End behavior of f(x) = x⁴?",
       "o": [
        "left up, right down",
        "left down, right up",
        "both ends up",
        "both ends down"
       ],
       "a": 2,
       "why": "Even degree with positive leading coefficient."
      },
      {
       "q": "End behavior of f(x) = −x³?",
       "o": [
        "both ends up",
        "left down, right up",
        "both ends down",
        "left up, right down"
       ],
       "a": 3,
       "why": "Odd degree with negative leading coefficient."
      },
      {
       "q": "Zeros of (x − 1)(x + 4)?",
       "o": [
        "1 and −4",
        "−1 and 4",
        "1 and 4",
        "−1 and −4"
       ],
       "a": 0,
       "why": "x − 1 = 0 and x + 4 = 0."
      },
      {
       "q": "How many real zeros can x⁵ + … have at most?",
       "o": [
        "1",
        "5",
        "4",
        "6"
       ],
       "a": 1,
       "why": "At most as many as the degree."
      },
      {
       "q": "(x − 2)² at x = 2 does what?",
       "o": [
        "has a hole",
        "goes off to infinity",
        "touches the axis and turns",
        "crosses the axis"
       ],
       "a": 2,
       "why": "An even power means the sign does not change."
      }
     ],
     "cards": [
      [
       "Zero (root)",
       "An input where the function equals 0."
      ],
      [
       "Multiplicity",
       "How many times a factor appears."
      ]
     ],
     "best": {
      "t": "OpenStax College Algebra 2e · 5.3 Graphs of Polynomial Functions",
      "u": "https://openstax.org/books/college-algebra-2e/pages/5-3-graphs-of-polynomial-functions",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "a5x4lwnvHM0",
       "t": "How To Graph Polynomial Functions Using End Behavior, Multiplicity and Zeros",
       "by": "The Organic Chemistry Tutor"
      }
     },
     "img": "media/lesson-mac1105-7-1.jpg",
     "imgAlt": "Picture for this lesson: a long flexible brass wire bent into a wavy curve over a walnut board",
     "refresh": "mac1105.7_1"
    },
    {
     "id": "7-2",
     "t": "Rational functions: domain and asymptotes",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Functions",
     "lanes": [
      "A"
     ],
     "mins": 30,
     "why": "Cost per unit = total cost ÷ units. That is a rational function: one polynomial over another. As units get huge, cost per unit levels off, and that flat level is a horizontal asymptote.",
     "learn": [
      {
       "h": "Rational function",
       "p": [
        "A <b>rational function</b> is a polynomial divided by a polynomial. The domain excludes every x that makes the bottom zero."
       ],
       "ex": "f(x) = (2x + 1) ÷ (x − 3) cannot use x = 3."
      },
      {
       "h": "Vertical asymptotes and holes",
       "p": [
        "If the bottom is 0 and the factor does not cancel, the graph shoots up or down along a <b>vertical asymptote</b>. If a factor cancels with the top, there is a <b>hole</b> instead."
       ],
       "ex": "(x² − 1) ÷ (x − 1) = (x + 1) with a hole at x = 1."
      },
      {
       "h": "Horizontal asymptotes",
       "p": [
        "Compare degrees. Top degree smaller: y = 0. Equal degrees: y = (leading coefficient of top) ÷ (leading coefficient of bottom). Top degree bigger: no horizontal asymptote."
       ],
       "ex": "(3x² + 1) ÷ (x² − 5) levels at y = 3."
      }
     ],
     "worked": {
      "setup": "Find the asymptotes of f(x) = (2x + 1) ÷ (x − 3).",
      "steps": [
       {
        "do": "Bottom is 0 at x = 3, and the top is 7 there, not 0.",
        "why": "So x = 3 is a vertical asymptote."
       },
       {
        "do": "Degrees are equal (1 and 1).",
        "why": "Use the ratio of leading coefficients."
       },
       {
        "do": "Horizontal asymptote: y = 2 ÷ 1 = 2.",
        "why": "Done."
       }
      ],
      "result": "Answer: vertical x = 3, horizontal y = 2."
     },
     "turn": {
      "q": "Find the vertical asymptote of <b>f(x) = 1/(x + 4)</b>. Type the x value.",
      "a": [
       "-4"
      ],
      "hint": "Where is the bottom zero?",
      "sol": "x + 4 = 0 at x = −4."
     },
     "field": {
      "client": "Cost per unit",
      "ask": "If average cost = (500 + 2x) ÷ x, then as x gets large the average cost levels toward 2. The asymptote is the floor price per unit."
     },
     "explain": "In your own words: what is the difference between a hole and a vertical asymptote?",
     "quiz": [
      {
       "q": "Domain of f(x) = x ÷ (x² − 9)?",
       "o": [
        "all reals except 3",
        "all reals except 0",
        "all reals",
        "all reals except 3 and −3"
       ],
       "a": 3,
       "why": "x² − 9 = 0 at x = ±3."
      },
      {
       "q": "Horizontal asymptote of (3x² + 1) ÷ (x² − 5)?",
       "o": [
        "y = 3",
        "y = 0",
        "y = 1",
        "none"
       ],
       "a": 0,
       "why": "Equal degrees: 3 ÷ 1."
      },
      {
       "q": "Horizontal asymptote of (x + 1) ÷ (x² + 1)?",
       "o": [
        "none",
        "y = 0",
        "y = 1",
        "y = 2"
       ],
       "a": 1,
       "why": "Top degree is smaller."
      },
      {
       "q": "(x² − 1) ÷ (x − 1) has at x = 1…",
       "o": [
        "a zero",
        "a horizontal asymptote",
        "a hole",
        "a vertical asymptote"
       ],
       "a": 2,
       "why": "(x − 1) cancels, so there is a hole at x = 1."
      },
      {
       "q": "x-intercept of (x − 2) ÷ (x + 5)?",
       "o": [
        "−5",
        "5",
        "−2",
        "2"
       ],
       "a": 3,
       "why": "The top is 0 at x = 2 and the bottom is not."
      }
     ],
     "cards": [
      [
       "Vertical asymptote",
       "A vertical line a graph approaches without touching."
      ],
      [
       "Hole",
       "A single missing point where a common factor cancelled."
      ]
     ],
     "best": {
      "t": "OpenStax College Algebra 2e · 5.6 Rational Functions",
      "u": "https://openstax.org/books/college-algebra-2e/pages/5-6-rational-functions",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "kvhpu1TkSjI",
       "t": "Horizontal Asymptotes and Slant Asymptotes of Rational Functions",
       "by": "The Organic Chemistry Tutor"
      }
     },
     "img": "media/lesson-mac1105-7-2.jpg",
     "imgAlt": "Picture for this lesson: a brass wire curve rising toward a thin brass rail it never touches",
     "refresh": "mac1105.7_2"
    },
    {
     "id": "7-3",
     "t": "Polynomial and rational inequalities",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Algebra",
     "lanes": [
      "A"
     ],
     "mins": 30,
     "why": "A client wants to know when profit is positive, not just when it equals zero. That means solving an inequality, and a sign chart is the cleanest way.",
     "learn": [
      {
       "h": "Sign chart steps",
       "p": [
        "1) Move everything to one side so it compares to 0. 2) Find the zeros (and where a bottom is 0). 3) Mark them on a number line. 4) Test one number in each interval. 5) Write the intervals where the sign is what you want."
       ]
      },
      {
       "h": "Polynomial example",
       "p": [
        "x² − x − 6 > 0 factors to (x − 3)(x + 2) > 0. The critical points are −2 and 3. Testing 0 gives −6, which is negative. So the positive intervals are outside: x < −2 or x > 3."
       ]
      },
      {
       "h": "Rational example",
       "p": [
        "(x − 1) ÷ (x + 2) ≤ 0. Critical points: 1 (top zero, allowed) and −2 (bottom zero, never allowed). Answer: −2 < x ≤ 1."
       ]
      }
     ],
     "worked": {
      "setup": "Solve x² − x − 6 > 0.",
      "steps": [
       {
        "do": "Factor: (x − 3)(x + 2) > 0.",
        "why": "Find where it equals 0: x = 3 and x = −2."
       },
       {
        "do": "Intervals: x < −2, −2 < x < 3, x > 3.",
        "why": "The zeros cut the line into three."
       },
       {
        "do": "Test x = 0: (−3)(2) = −6 < 0.",
        "why": "The middle interval is negative."
       },
       {
        "do": "So the outer intervals are positive.",
        "why": "Test x = −3: (−6)(−1) = 6 > 0. Test x = 4: (1)(6) = 6 > 0."
       }
      ],
      "result": "Answer: x < −2 or x > 3."
     },
     "turn": {
      "q": "Solve <b>x² − 4 < 0</b>. Type the interval as two numbers, smallest first (endpoints not included).",
      "a": [
       "-2,2",
       "-2<x<2"
      ],
      "hint": "Factor as (x − 2)(x + 2) and test the middle.",
      "sol": "Between −2 and 2 the product is negative, so −2 < x < 2."
     },
     "field": {
      "client": "When is profit positive?",
      "ask": "If profit = −(x − 2)(x − 8), it is positive between the break-evens 2 and 8. A sign chart turns that into one clear sentence for the client."
     },
     "explain": "In your own words: why is a bottom-zero point never part of the answer for a rational inequality?",
     "quiz": [
      {
       "q": "Solve (x − 1)(x + 3) < 0.",
       "o": [
        "−3 < x < 1",
        "x < −3 or x > 1",
        "x < 1",
        "x > −3"
       ],
       "a": 0,
       "why": "The product is negative between the zeros."
      },
      {
       "q": "Solve x² ≥ 9.",
       "o": [
        "x ≤ −3",
        "x ≤ −3 or x ≥ 3",
        "−3 ≤ x ≤ 3",
        "x ≥ 3"
       ],
       "a": 1,
       "why": "(x − 3)(x + 3) ≥ 0 outside the zeros, endpoints included."
      },
      {
       "q": "Solve x ÷ (x − 2) > 0.",
       "o": [
        "x > 2",
        "x < 0",
        "x < 0 or x > 2",
        "0 < x < 2"
       ],
       "a": 2,
       "why": "Critical points 0 and 2. Test −1: positive. Test 1: negative. Test 3: positive."
      },
      {
       "q": "Solve x² + 1 > 0.",
       "o": [
        "no solution",
        "x > 1",
        "x > 0",
        "all real numbers"
       ],
       "a": 3,
       "why": "x² + 1 is at least 1."
      },
      {
       "q": "Solve (x + 1)(x − 4) ≤ 0.",
       "o": [
        "−1 ≤ x ≤ 4",
        "x ≤ −1 or x ≥ 4",
        "x ≤ 4",
        "−1 < x < 4"
       ],
       "a": 0,
       "why": "Between the zeros, with endpoints included."
      }
     ],
     "cards": [
      [
       "Critical point",
       "A zero of the top or bottom, where the sign can change."
      ],
      [
       "Sign chart",
       "A number line with test points that shows where an expression is positive or negative."
      ]
     ],
     "best": {
      "t": "OpenStax College Algebra 2e · 5.5 Zeros of Polynomial Functions (finding the critical points)",
      "u": "https://openstax.org/books/college-algebra-2e/pages/5-5-zeros-of-polynomial-functions",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "Fd5ys4PQ-aM",
       "t": "Solving Polynomial Inequalities",
       "by": "The Organic Chemistry Tutor"
      }
     },
     "img": "media/lesson-mac1105-7-3.jpg",
     "imgAlt": "Picture for this lesson: a leather ruler divided into three sections with brass tabs, one section tinted",
     "refresh": "mac1105.7_3"
    }
   ],
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "Polynomial graphs and zeros, rational functions and their asymptotes, and polynomial and rational inequalities."
     ]
    }
   ],
   "terms": [
    [
     "Zero (root)",
     "An input where the function equals 0."
    ],
    [
     "Multiplicity",
     "How many times a factor appears."
    ],
    [
     "Vertical asymptote",
     "A vertical line a graph approaches without touching."
    ],
    [
     "Hole",
     "A single missing point where a common factor cancelled."
    ],
    [
     "Critical point",
     "A zero of the top or bottom, where the sign can change."
    ],
    [
     "Sign chart",
     "A number line with test points that shows where an expression is positive or negative."
    ]
   ],
   "fde": "If a cost model has the form (x − 1)(x − 4)(x − 9), the zeros 1, 4 and 9 are the three volumes where profit is exactly 0.",
   "res": [
    {
     "t": "OpenStax College Algebra 2e · 5.3 Graphs of Polynomial Functions",
     "u": "https://openstax.org/books/college-algebra-2e/pages/5-3-graphs-of-polynomial-functions",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    },
    {
     "t": "OpenStax College Algebra 2e · 5.6 Rational Functions",
     "u": "https://openstax.org/books/college-algebra-2e/pages/5-6-rational-functions",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    },
    {
     "t": "OpenStax College Algebra 2e · 5.5 Zeros of Polynomial Functions (finding the critical points)",
     "u": "https://openstax.org/books/college-algebra-2e/pages/5-5-zeros-of-polynomial-functions",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    }
   ],
   "quiz": [
    {
     "q": "End behavior of f(x) = x⁴?",
     "o": [
      "left up, right down",
      "left down, right up",
      "both ends up",
      "both ends down"
     ],
     "a": 2,
     "why": "Even degree with positive leading coefficient."
    },
    {
     "q": "Domain of f(x) = x ÷ (x² − 9)?",
     "o": [
      "all reals except 3",
      "all reals except 0",
      "all reals",
      "all reals except 3 and −3"
     ],
     "a": 3,
     "why": "x² − 9 = 0 at x = ±3."
    },
    {
     "q": "Solve (x − 1)(x + 3) < 0.",
     "o": [
      "−3 < x < 1",
      "x < −3 or x > 1",
      "x < 1",
      "x > −3"
     ],
     "a": 0,
     "why": "The product is negative between the zeros."
    }
   ],
   "teach": "In your own words: how can you tell from a factor whether the graph crosses or touches the x-axis?"
  },
  {
   "id": "ci",
   "title": "Circles, distance and midpoint",
   "lanes": [
    "A"
   ],
   "sum": "Distance, midpoint and the equation of a circle.",
   "lessons": [
    {
     "id": "8-1",
     "t": "Distance, midpoint and circle equations",
     "tags": [
      "SCHOOL",
      "BACHELOR'S"
     ],
     "skill": "Geometry",
     "lanes": [
      "A"
     ],
     "mins": 30,
     "why": "A delivery client wants every customer within 5 km of a warehouse. That is a circle on a map. Distance and the circle equation turn \"within 5 km\" into something a program can check.",
     "learn": [
      {
       "h": "Distance",
       "p": [
        "The distance between (x1, y1) and (x2, y2) is √((x2 − x1)² + (y2 − y1)²). It is the Pythagorean theorem on the horizontal and vertical gaps."
       ],
       "ex": "(1, 2) to (4, 6): √(9 + 16) = 5."
      },
      {
       "h": "Midpoint",
       "p": [
        "Average the x values and the y values: ((x1 + x2) ÷ 2, (y1 + y2) ÷ 2)."
       ],
       "ex": "(1, 2) and (5, 6): midpoint (3, 4)."
      },
      {
       "h": "Circle equation",
       "p": [
        "A circle with center (h, k) and radius r is (x − h)² + (y − k)² = r². If it is given expanded, complete the square in x and in y to find h, k and r."
       ],
       "ex": "Center (2, −3), radius 4: (x − 2)² + (y + 3)² = 16."
      }
     ],
     "worked": {
      "setup": "Find the center and radius of x² + y² − 4x + 6y − 3 = 0.",
      "steps": [
       {
        "do": "Group: (x² − 4x) + (y² + 6y) = 3.",
        "why": "Move the constant right."
       },
       {
        "do": "Add (4/2)² = 4 and (6/2)² = 9 to both sides.",
        "why": "Complete each square."
       },
       {
        "do": "(x − 2)² + (y + 3)² = 16.",
        "why": "3 + 4 + 9 = 16."
       }
      ],
      "result": "Answer: center (2, −3), radius 4."
     },
     "turn": {
      "q": "Find the distance from <b>(0, 0) to (6, 8)</b>. Type the number.",
      "a": [
       "10"
      ],
      "hint": "√(6² + 8²).",
      "sol": "√(36 + 64) = √100 = 10."
     },
     "field": {
      "client": "Delivery radius",
      "ask": "To test whether a customer at (x, y) is within 5 km of a warehouse at (0, 0), check x² + y² ≤ 25. That is the circle equation used as a rule."
     },
     "explain": "In your own words: how is the distance formula related to the Pythagorean theorem?",
     "quiz": [
      {
       "q": "Midpoint of (−2, 4) and (4, −2)?",
       "o": [
        "(2, 2)",
        "(−1, −1)",
        "(3, 3)",
        "(1, 1)"
       ],
       "a": 3,
       "why": "Averages: (−2 + 4) ÷ 2 = 1 and (4 − 2) ÷ 2 = 1."
      },
      {
       "q": "Radius of x² + y² = 49?",
       "o": [
        "7",
        "49",
        "14",
        "24.5"
       ],
       "a": 0,
       "why": "r² = 49, so r = 7."
      },
      {
       "q": "Center of (x + 1)² + (y − 5)² = 9?",
       "o": [
        "(−1, −5)",
        "(−1, 5)",
        "(1, −5)",
        "(1, 5)"
       ],
       "a": 1,
       "why": "Flip the signs inside the brackets."
      },
      {
       "q": "Distance from (−1, −1) to (2, 3)?",
       "o": [
        "25",
        "√7",
        "5",
        "7"
       ],
       "a": 2,
       "why": "√(9 + 16) = 5."
      },
      {
       "q": "Is (3, 4) on the circle x² + y² = 25?",
       "o": [
        "No",
        "Only inside",
        "Cannot tell",
        "Yes"
       ],
       "a": 3,
       "why": "9 + 16 = 25."
      }
     ],
     "cards": [
      [
       "Midpoint",
       "The point exactly halfway between two points."
      ],
      [
       "Radius",
       "The distance from the center of a circle to its edge."
      ]
     ],
     "best": {
      "t": "OpenStax College Algebra 2e · 2.1 The Rectangular Coordinate Systems and Graphs",
      "u": "https://openstax.org/books/college-algebra-2e/pages/2-1-the-rectangular-coordinate-systems-and-graphs",
      "by": "OpenStax",
      "tag": "Free textbook",
      "s": "Official free textbook section. Read it after the lesson and try its practice problems.",
      "yt": {
       "id": "YDvUy5VYm9E",
       "t": "Distance Formula",
       "by": "The Organic Chemistry Tutor"
      }
     },
     "bridge": {
      "t": "Placement trainer: Pythagorean theorem and distance",
      "u": "accuplacer.html",
      "s": "Lesson 6-2 there covers the distance idea first."
     },
     "img": "media/lesson-mac1105-8-1.jpg",
     "imgAlt": "Picture for this lesson: a large brass drafting compass drawing a circle on parchment, small brass pins marking two points",
     "refresh": "mac1105.8_1"
    }
   ],
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "Distance, midpoint and the equation of a circle."
     ]
    }
   ],
   "terms": [
    [
     "Midpoint",
     "The point exactly halfway between two points."
    ],
    [
     "Radius",
     "The distance from the center of a circle to its edge."
    ]
   ],
   "fde": "To test whether a customer at (x, y) is within 5 km of a warehouse at (0, 0), check x² + y² ≤ 25. That is the circle equation used as a rule.",
   "res": [
    {
     "t": "OpenStax College Algebra 2e · 2.1 The Rectangular Coordinate Systems and Graphs",
     "u": "https://openstax.org/books/college-algebra-2e/pages/2-1-the-rectangular-coordinate-systems-and-graphs",
     "by": "OpenStax",
     "tag": "Free textbook",
     "s": "Official free textbook section. Read it after the lesson and try its practice problems."
    }
   ],
   "quiz": [
    {
     "q": "Midpoint of (−2, 4) and (4, −2)?",
     "o": [
      "(2, 2)",
      "(−1, −1)",
      "(3, 3)",
      "(1, 1)"
     ],
     "a": 3,
     "why": "Averages: (−2 + 4) ÷ 2 = 1 and (4 − 2) ÷ 2 = 1."
    }
   ],
   "teach": "In your own words: how is the distance formula related to the Pythagorean theorem?"
  },
  {
   "id": "ml",
   "title": "Bachelor's+: the math behind machine learning",
   "lanes": [
    "A"
   ],
   "sum": "Past the syllabus: vectors, dot products and matrices, then functions as models and how gradient descent uses slope.",
   "lessons": [
    {
     "id": "9-1",
     "t": "Vectors, dot products and matrices: a first look",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "AI math",
     "lanes": [
      "A"
     ],
     "mins": 35,
     "why": "When a model turns a sentence into a list of numbers, that list is a vector. When two sentences have similar meaning, their vectors point in similar directions. The dot product is how a program measures that, and a matrix is how a model transforms one vector into another.",
     "learn": [
      {
       "h": "Vectors",
       "p": [
        "A <b>vector</b> is an ordered list of numbers, like (3, 4). You can add vectors by adding matching parts, and scale one by multiplying every part. The <b>length</b> of (3, 4) is √(9 + 16) = 5."
       ],
       "ex": "(1, 2) + (3, −1) = (4, 1). 2 · (1, 2) = (2, 4)."
      },
      {
       "h": "Dot product",
       "p": [
        "Multiply matching parts and add: (a, b) · (c, d) = ac + bd. A big positive result means \"pointing the same way\". Zero means perpendicular. Negative means opposite."
       ],
       "ex": "(1, 2) · (3, 4) = 3 + 8 = 11. (2, 3) · (−3, 2) = −6 + 6 = 0."
      },
      {
       "h": "Matrices",
       "p": [
        "A <b>matrix</b> is a grid of numbers. Multiplying a matrix by a vector gives a new vector: each output is a dot product of one matrix row with the vector. A neural network layer is this, followed by a function."
       ],
       "ex": "[[1, 2], [3, 4]] times (1, 1) = (1 + 2, 3 + 4) = (3, 7)."
      }
     ],
     "worked": {
      "setup": "Compute the dot product (1, 2, 3) · (4, 5, 6).",
      "steps": [
       {
        "do": "Multiply matching parts: 1·4, 2·5, 3·6.",
        "why": "4, 10, 18."
       },
       {
        "do": "Add: 4 + 10 + 18.",
        "why": "Sum of products."
       }
      ],
      "result": "Answer: 32."
     },
     "turn": {
      "q": "Compute <b>(2, 1) · (3, 5)</b>. Type the number.",
      "a": [
       "11"
      ],
      "hint": "2·3 + 1·5.",
      "sol": "6 + 5 = 11."
     },
     "field": {
      "client": "Embedding similarity",
      "ask": "Search tools turn text into long vectors and rank documents by dot product (or cosine similarity, which divides by the lengths). The math you just did is the core of that."
     },
     "explain": "In your own words: what does a dot product of 0 tell you about two vectors?",
     "quiz": [
      {
       "q": "Length of (6, 8)?",
       "o": [
        "10",
        "14",
        "48",
        "100"
       ],
       "a": 0,
       "why": "√(36 + 64) = 10."
      },
      {
       "q": "(1, 0) · (0, 1) = ?",
       "o": [
        "−1",
        "0",
        "1",
        "2"
       ],
       "a": 1,
       "why": "0 + 0 = 0: perpendicular."
      },
      {
       "q": "3 · (1, −2) = ?",
       "o": [
        "(4, 1)",
        "(1, −6)",
        "(3, −6)",
        "(3, −2)"
       ],
       "a": 2,
       "why": "Scale every part by 3."
      },
      {
       "q": "(1, 2, 3) · (4, 5, 6) = ?",
       "o": [
        "15",
        "21",
        "120",
        "32"
       ],
       "a": 3,
       "why": "4 + 10 + 18."
      },
      {
       "q": "[[2, 0], [0, 3]] times (1, 1) = ?",
       "o": [
        "(2, 3)",
        "(3, 2)",
        "(5, 5)",
        "(2, 0)"
       ],
       "a": 0,
       "why": "Row one: 2·1 + 0·1 = 2. Row two: 0·1 + 3·1 = 3."
      }
     ],
     "cards": [
      [
       "Vector",
       "An ordered list of numbers."
      ],
      [
       "Dot product",
       "Multiply matching parts and add. Zero means perpendicular."
      ],
      [
       "Matrix",
       "A grid of numbers that transforms vectors."
      ]
     ],
     "best": {
      "t": "3Blue1Brown · Vectors (Essence of linear algebra)",
      "u": "https://www.3blue1brown.com/lessons/vectors",
      "by": "3Blue1Brown",
      "tag": "Free video",
      "s": "Opened and checked: title \"Vectors\". Then try the lesson \"Dot products and duality\" on the same site (also checked).",
      "yt": {
       "id": "fNk_zzaMoSs",
       "t": "Vectors, chapter 1, Essence of linear algebra",
       "by": "3Blue1Brown"
      }
     },
     "img": "media/lesson-mac1105-9-1.jpg",
     "imgAlt": "Picture for this lesson: three brass arrows of different lengths resting on a leather mat, arranged in a fan",
     "refresh": "mac1105.9_1"
    },
    {
     "id": "9-2",
     "t": "Functions as models: slope and gradient descent",
     "tags": [
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "AI math",
     "lanes": [
      "A"
     ],
     "mins": 35,
     "why": "A model learns by changing a number to make its error smaller. The error depends on that number like a function, and the slope of the error tells it which way to move. That idea is gradient descent, the engine under most AI training.",
     "learn": [
      {
       "h": "Loss is a function",
       "p": [
        "A <b>loss</b> measures how wrong a model is. Make it a function of one adjustable number w. For example L(w) = (w − 3)², which is smallest at w = 3."
       ],
       "ex": "L(1) = 4, L(2) = 1, L(3) = 0."
      },
      {
       "h": "Slope says which way",
       "p": [
        "Slope is the rate of change. At w = 1 the loss falls as w rises (slope negative), so move right. At w = 5 it rises as w rises (slope positive), so move left. For this loss, calculus (a later course) gives slope = 2(w − 3)."
       ],
       "ex": "At w = 1, slope = 2(1 − 3) = −4."
      },
      {
       "h": "The update rule",
       "p": [
        "New w = old w − (learning rate) × slope. The learning rate is a small positive number that sets the step size. Too big and you overshoot. Too small and training crawls."
       ],
       "ex": "w = 1, slope −4, rate 0.1: new w = 1 − 0.1(−4) = 1.4."
      }
     ],
     "worked": {
      "setup": "With L(w) = (w − 3)², w = 1 and rate 0.1, find the new w.",
      "steps": [
       {
        "do": "slope = 2(1 − 3) = −4.",
        "why": "Read the slope at w = 1."
       },
       {
        "do": "Step = rate × slope = 0.1 × (−4) = −0.4.",
        "why": "Compute the step."
       },
       {
        "do": "New w = 1 − (−0.4) = 1.4.",
        "why": "Subtract the step. Subtracting a negative moves right."
       }
      ],
      "result": "Answer: w = 1.4, which is closer to the best value 3."
     },
     "turn": {
      "q": "Slope at w = 2 is −2 and the learning rate is 0.5. Find the new w. Type the number.",
      "a": [
       "3"
      ],
      "hint": "New w = 2 − 0.5 × (−2).",
      "sol": "2 − (−1) = 3."
     },
     "field": {
      "client": "Why loss curves matter",
      "ask": "When you read a loss curve in a client report, you are watching this loop run. A curve that bounces up and down often means the learning rate is too high."
     },
     "explain": "In your own words: why does the update subtract the slope instead of adding it?",
     "quiz": [
      {
       "q": "At a point the slope is positive. You should move w…",
       "o": [
        "to zero",
        "down (decrease it)",
        "up (increase it)",
        "nowhere"
       ],
       "a": 1,
       "why": "Positive slope means the loss rises as w rises, so go the other way."
      },
      {
       "q": "w = 5, slope 4, rate 0.25. New w?",
       "o": [
        "6",
        "1",
        "4",
        "5.25"
       ],
       "a": 2,
       "why": "5 − 0.25 × 4 = 4."
      },
      {
       "q": "w = 0, slope −6, rate 0.1. New w?",
       "o": [
        "−0.6",
        "6",
        "0",
        "0.6"
       ],
       "a": 3,
       "why": "0 − 0.1(−6) = 0.6."
      },
      {
       "q": "A learning rate that is too large may…",
       "o": [
        "overshoot the minimum",
        "never move",
        "always find 0",
        "make slope zero"
       ],
       "a": 0,
       "why": "Big steps can jump past the bottom."
      },
      {
       "q": "L(w) = (w − 3)² is smallest at…",
       "o": [
        "w = 9",
        "w = 3",
        "w = 0",
        "w = −3"
       ],
       "a": 1,
       "why": "The square is 0 when w = 3."
      }
     ],
     "cards": [
      [
       "Loss",
       "A number measuring how wrong a model is."
      ],
      [
       "Learning rate",
       "The step size scale in gradient descent."
      ],
      [
       "Gradient descent",
       "Repeatedly stepping against the slope to lower the loss."
      ]
     ],
     "best": {
      "t": "3Blue1Brown · Gradient descent, how neural networks learn",
      "u": "https://www.3blue1brown.com/lessons/gradient-descent",
      "by": "3Blue1Brown",
      "tag": "Free video",
      "s": "Opened and checked: title \"Gradient descent, how neural networks learn\".",
      "yt": {
       "id": "i62czvwDlsw",
       "t": "Gradient Descent Explained",
       "by": "IBM Technology"
      }
     },
     "img": "media/lesson-mac1105-9-2.jpg",
     "imgAlt": "Picture for this lesson: a small brass marble rolling down a smooth curved wooden valley toward its lowest point",
     "refresh": "mac1105.9_2"
    }
   ],
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "Past the syllabus: vectors, dot products and matrices, then functions as models and how gradient descent uses slope."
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
     "Multiply matching parts and add. Zero means perpendicular."
    ],
    [
     "Matrix",
     "A grid of numbers that transforms vectors."
    ],
    [
     "Loss",
     "A number measuring how wrong a model is."
    ],
    [
     "Learning rate",
     "The step size scale in gradient descent."
    ],
    [
     "Gradient descent",
     "Repeatedly stepping against the slope to lower the loss."
    ]
   ],
   "fde": "Search tools turn text into long vectors and rank documents by dot product (or cosine similarity, which divides by the lengths). The math you just did is the core of that.",
   "res": [
    {
     "t": "3Blue1Brown · Vectors (Essence of linear algebra)",
     "u": "https://www.3blue1brown.com/lessons/vectors",
     "by": "3Blue1Brown",
     "tag": "Free video",
     "s": "Opened and checked: title \"Vectors\". Then try the lesson \"Dot products and duality\" on the same site (also checked)."
    },
    {
     "t": "3Blue1Brown · Gradient descent, how neural networks learn",
     "u": "https://www.3blue1brown.com/lessons/gradient-descent",
     "by": "3Blue1Brown",
     "tag": "Free video",
     "s": "Opened and checked: title \"Gradient descent, how neural networks learn\"."
    }
   ],
   "quiz": [
    {
     "q": "Length of (6, 8)?",
     "o": [
      "10",
      "14",
      "48",
      "100"
     ],
     "a": 0,
     "why": "√(36 + 64) = 10."
    },
    {
     "q": "At a point the slope is positive. You should move w…",
     "o": [
      "to zero",
      "down (decrease it)",
      "up (increase it)",
      "nowhere"
     ],
     "a": 1,
     "why": "Positive slope means the loss rises as w rises, so go the other way."
    }
   ],
   "teach": "In your own words: what does a dot product of 0 tell you about two vectors?"
  },
  {
   "id": "cap",
   "title": "Capstone: the Math-for-ML cheat sheet and checker",
   "lanes": [
    "A",
    "L"
   ],
   "sum": "Pass the class with an A or B, and build a one-page cheat sheet plus a small Python checker.",
   "lessons": [
    {
     "id": "10-1",
     "t": "Capstone: your Math-for-ML cheat sheet and checker",
     "tags": [
      "SCHOOL",
      "BACHELOR'S",
      "FDE"
     ],
     "skill": "Build",
     "lanes": [
      "A"
     ],
     "mins": 45,
     "why": "A client's analyst says \"the curve is exponential, the break-even is at two points, and the loss is still falling\". You want to say back what each of those means and check the numbers. This capstone is the sheet and the script that make you able to.",
     "learn": [
      {
       "h": "What you build",
       "p": [
        "A one-page <b>cheat sheet</b> in your own words, and a short Python script that checks your own answers: it solves a quadratic, finds a vertex, solves an exponential equation, and does one gradient descent step."
       ]
      },
      {
       "h": "How it is graded",
       "p": [
        "Class grade: aim for an A or B on the real MAC 1105 course. The build: the script runs, prints its answers, and the sheet fits on one page. See CAPSTONE.md for the full spec."
       ]
      }
     ],
     "worked": {
      "setup": "Plan the script: what does it need to print for x² − 5x + 6 = 0?",
      "steps": [
       {
        "do": "a = 1, b = −5, c = 6.",
        "why": "Read the coefficients."
       },
       {
        "do": "Discriminant D = 25 − 24 = 1.",
        "why": "Positive, so two real solutions."
       },
       {
        "do": "x = (5 ± 1) ÷ 2 = 3 or 2.",
        "why": "Quadratic formula."
       }
      ],
      "result": "Answer: your script should print 2 and 3."
     },
     "turn": {
      "q": "Type the vertex x-coordinate your script should print for y = x² − 4x + 3.",
      "a": [
       "2"
      ],
      "hint": "−b ÷ 2a.",
      "sol": "−(−4) ÷ 2 = 2."
     },
     "field": {
      "client": "Client-ready explanation",
      "ask": "A cheat sheet written in plain words is a client handout. Writing \"exponential means doubling, not adding\" in your own voice is the same skill as explaining a model."
     },
     "explain": "In your own words: write the three-sentence explanation you would give a client who asks what \"exponential growth\" means.",
     "quiz": [
      {
       "q": "Which tool solves every quadratic?",
       "o": [
        "guessing",
        "quadratic formula",
        "factoring only",
        "completing the square only"
       ],
       "a": 1,
       "why": "The formula always works."
      },
      {
       "q": "Which function bends back toward the x-axis forever?",
       "o": [
        "f(x) = 2x",
        "f(x) = |x|",
        "f(x) = 2 · (0.5)^x",
        "f(x) = x²"
       ],
       "a": 2,
       "why": "Decay approaches the asymptote y = 0."
      },
      {
       "q": "Solve 2^x = 8.",
       "o": [
        "x = 4",
        "x = 2",
        "x = 16",
        "x = 3"
       ],
       "a": 3,
       "why": "2³ = 8."
      },
      {
       "q": "(2, 3) · (−3, 2) = ?",
       "o": [
        "0",
        "12",
        "−12",
        "13"
       ],
       "a": 0,
       "why": "−6 + 6 = 0."
      },
      {
       "q": "What does a learning rate that is too big risk?",
       "o": [
        "a negative loss",
        "overshooting",
        "never changing",
        "dividing by zero"
       ],
       "a": 1,
       "why": "Large steps can jump past the minimum."
      }
     ],
     "cards": [
      [
       "Capstone",
       "The final build that proves you can use the skills, not just recite them."
      ]
     ],
     "best": {
      "t": "Class syllabus and MDC competency sheet",
      "u": "https://www.mdc.edu/asa/documents/competencies/pdf/MAC1105%20College%20Algebra.pdf",
      "by": "Miami Dade College",
      "tag": "Official",
      "s": "MDC competency list for MAC 1105. Opened during topic mapping on 2026-12-12; re-check each term."
     },
     "img": "media/lesson-mac1105-10-1.jpg",
     "imgAlt": "Picture for this lesson: an open leather portfolio with loose parchment sheets and a brass pen, tidy stack beside it",
     "refresh": "mac1105.10_1"
    }
   ],
   "learn": [
    {
     "h": "What this unit covers",
     "p": [
      "Pass the class with an A or B, and build a one-page cheat sheet plus a small Python checker."
     ]
    }
   ],
   "terms": [
    [
     "Capstone",
     "The final build that proves you can use the skills, not just recite them."
    ]
   ],
   "fde": "A cheat sheet written in plain words is a client handout. Writing \"exponential means doubling, not adding\" in your own voice is the same skill as explaining a model.",
   "res": [
    {
     "t": "Class syllabus and MDC competency sheet",
     "u": "https://www.mdc.edu/asa/documents/competencies/pdf/MAC1105%20College%20Algebra.pdf",
     "by": "Miami Dade College",
     "tag": "Official",
     "s": "MDC competency list for MAC 1105. Opened during topic mapping on 2026-12-12; re-check each term."
    }
   ],
   "quiz": [
    {
     "q": "Which tool solves every quadratic?",
     "o": [
      "guessing",
      "quadratic formula",
      "factoring only",
      "completing the square only"
     ],
     "a": 1,
     "why": "The formula always works."
    }
   ],
   "teach": "In your own words: write the three-sentence explanation you would give a client who asks what \"exponential growth\" means."
  }
 ],
 "mission": {
  "title": "Math-for-ML cheat sheet and checker",
  "why": "Turn the course into something you can use on a client call and reuse in later AI classes.",
  "steps": [
   "Write a one-page cheat sheet in your own words: function notation, the quadratic formula and discriminant, log and exponent rules, dot product, one gradient step.",
   "In Python, write solve_quadratic(a, b, c) that prints real or complex roots using the formula.",
   "Write vertex(a, b, c) and solve_exp(base, target) using the math module (math.log).",
   "Write one gradient_step(w, slope, rate) function and test it against the lesson 9-2 examples.",
   "Add 5 asserts that check your answers against ones you solved by hand.",
   "Write 3 plain sentences explaining the sheet to a non-technical client."
  ],
  "deliver": "The cheat sheet (PDF or one page), your Python file with the asserts passing, and the 3-sentence explanation, saved on GitHub.",
  "stretch": "Add a plot of f(x) = a·b^x and its inverse log curve using a free plotting library, labeled in plain words."
 },
 "learner": "Juelz"
};
